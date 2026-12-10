const appOffset = 0x20000;
const appSlotBytes = 0x4f0000;
const flashBytes = 0x1000000;
const sha256Pattern = /^[0-9a-f]{64}$/;
const versionPattern = /^(?:0|[1-9][0-9]*)(?:\.(?:0|[1-9][0-9]*)){2}$/;
const macPattern = /^(?:[0-9a-f]{12}|[0-9a-f]{2}(?::[0-9a-f]{2}){5})$/i;

function require(condition, message) {
  if (!condition) throw new Error(message);
}

function pinnedImage({ version, bytes, sha256 }) {
  require(typeof version === 'string' && versionPattern.test(version) && Number.isInteger(bytes) &&
    bytes >= 80 && Math.ceil(bytes / 4096) * 4096 <= appSlotBytes &&
    typeof sha256 === 'string' && sha256Pattern.test(sha256),
  '固件版本、分区容量或校验值不匹配。');
  return { version, bytes, sha256 };
}

function memoryBytes(value, length, message) {
  require(value instanceof Uint8Array && value.byteLength === length, message);
  return new Uint8Array(value);
}

async function verifyHash(data, expected, message) {
  const buffer = await globalThis.crypto.subtle.digest('SHA-256', data);
  const digest = Array.from(new Uint8Array(buffer), byte => byte.toString(16).padStart(2, '0')).join('');
  require(digest === expected, message);
}

async function verifyApp(data, { version, bytes, sha256 }, message) {
  const image = memoryBytes(data, bytes, message);
  const header = new DataView(image.buffer);
  const versionField = image.subarray(48, 80);
  const end = versionField.indexOf(0);
  require(image[0] === 0xe9 && header.getUint16(12, true) === 9 &&
    header.getUint32(32, true) === 0xabcd5432 && end === version.length &&
    versionField.subarray(0, end).every((byte, index) => byte === version.charCodeAt(index)),
  message);
  await verifyHash(image, sha256, message);
  return image;
}

export function verifyUpdateImage(image, target) {
  return verifyApp(image, pinnedImage(target), '下载的应用固件与发布清单不匹配。');
}

export async function readFirmwareDownload(response, target, onProgress) {
  if (!response.ok) {
    throw new Error(response.status === 404
      ? `官网暂未提供 ${target.version} 的固件文件。机器人尚未写入。`
      : `官网下载暂时失败（HTTP ${response.status}）。请再次点击该版本重试。`);
  }
  let body;
  try {
    if (onProgress && response.body) {
      body = new Uint8Array(target.bytes);
      let received = 0;
      for await (const chunk of response.body) {
        if (received + chunk.length > body.length) {
          throw new Error('固件文件超出发布清单中的大小。');
        }
        body.set(chunk, received);
        received += chunk.length;
        onProgress(received, body.length);
      }
      body = body.subarray(0, received);
    } else {
      body = new Uint8Array(await response.arrayBuffer());
    }
  } catch (cause) {
    throw new Error('固件下载中断。请确认电脑已联网，再点击该版本重试。', { cause });
  }
  // Fetch returns decoded bytes. Content-Length may describe the compressed transfer.
  require(body.byteLength === target.bytes, '固件下载不完整。请再次点击该版本重试。');
  return verifyUpdateImage(body, target);
}

function normalizeMac(mac) {
  return typeof mac === 'string' && macPattern.test(mac) ? mac.toLowerCase().replaceAll(':', '') : '';
}

// Call at module initialization with release-owned pins. Input from the browser
// or USB transport never supplies the permitted digests or write address.
export function createPinnedAppPreflight(release) {
  const from = pinnedImage(release.from);
  const to = pinnedImage(release.to);
  const { partitionSha256, bootSelectionSha256 } = release;
  require(from.version !== to.version && typeof partitionSha256 === 'string' &&
    sha256Pattern.test(partitionSha256) && typeof bootSelectionSha256 === 'string' &&
    sha256Pattern.test(bootSelectionSha256), '发布清单缺少兼容设备信息。');

  return async ({ image, expectedMac, probe, readFlash, onBackupProgress }) => {
    const paired = normalizeMac(expectedMac);
    require(paired && paired !== '000000000000', '请先在设备上确认要更新的机器人。');
    require(globalThis.crypto?.subtle, '请通过 HTTPS 打开设备工作台。');
    const target = await verifyApp(image, to, '下载的应用固件与发布清单不匹配。');
    const verifyIdentity = async liveProbe => {
      const info = await liveProbe();
      require(normalizeMac(info?.mac) === paired, 'USB 设备与已确认的机器人不一致。');
      require(info.chip === 'ESP32-S3' && info.flashBytes === flashBytes &&
        info.secureBoot === false && info.flashEncryption === false &&
        info.restrictedDownload === false, '当前设备或启动模式不支持此应用更新。');
    };
    const verifyRegion = async (liveRead, offset, size, digest, message) => {
      const data = memoryBytes(await liveRead(offset, size), size, message);
      await verifyHash(data, digest, message);
    };
    const verifyDevice = async ({ probe, readFlash }) => {
      await verifyIdentity(probe);
      await verifyRegion(readFlash, 0x8000, 3072, partitionSha256, '设备的分区布局与本次更新不匹配。');
      await verifyRegion(readFlash, 0xd000, 8192, bootSelectionSha256, '设备的启动分区与本次更新不匹配。');
    };
    await verifyDevice({ probe, readFlash });
    const previous = await verifyApp(await readFlash(appOffset, from.bytes, onBackupProgress), from,
      '此更新仅适用于已验证的旧版应用。请等待适用于原厂设备的安装包。');
    await verifyIdentity(probe);
    return Object.freeze({
      device: paired,
      fromVersion: from.version,
      version: to.version,
      address: appOffset,
      eraseAll: false,
      image: () => target.slice(),
      previousImage: () => previous.slice(),
      verifyDevice,
      async verifyReadback({ readFlash }, restoring = false) {
        const expected = restoring ? from : to;
        await verifyApp(await readFlash(appOffset, expected.bytes), expected, '固件回读校验失败。');
      },
    });
  };
}
