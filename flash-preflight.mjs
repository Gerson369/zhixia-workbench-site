import { createPinnedAppPreflight } from './verify-app-update.mjs';

export const preflightAppUpdate = createPinnedAppPreflight({
  from: {
    version: '1.0.58',
    bytes: 5176416,
    sha256: 'f0bb48e872f7a9ddfb482f1341e6e85494295bc4743ed777c35c0a5fdd283c8c',
  },
  to: {
    version: '1.0.59',
    bytes: 5176704,
    sha256: '751cad50e2e7f4bc94605857f2b49acae2a864a182683bac8897d3fe36569884',
  },
  partitionSha256: '59eae8bdbe41ae9d25abc9c23d4eb26aef6994874cc57844cc458c5d438e2142',
  bootSelectionSha256: '8ba3b110139f45443d4f268d1a3373ef99a1718b71d51664531b83ee2d4b91a3',
});

// Use a fresh ESPLoader 0.7.1, with both baud rates equal, per exclusive USB
// connection. Chip detection caches ROM security info before the stub runs.
export function esptoolPreflightReads(loader) {
  return {
    async probe() {
      if (loader.IS_STUB !== true || loader.chip?.CHIP_NAME !== 'ESP32-S3') {
        throw new Error('无法在当前 USB 连接上确认受支持的 ESP32-S3 下载模式。');
      }
      const security = await loader.getSecurityInfo();
      if (security.chipId !== 9) {
        throw new Error('无法在当前 USB 连接上确认受支持的 ESP32-S3 下载模式。');
      }
      return {
        mac: await loader.chip.readMac(loader),
        chip: loader.chip.CHIP_NAME,
        flashBytes: (await loader.detectFlashSize()) === '16MB' ? 0x1000000 : 0,
        secureBoot: security.parsedFlags?.SECURE_BOOT_EN,
        flashEncryption: security.flashCryptCnt !== 0,
        restrictedDownload: security.parsedFlags?.SECURE_DOWNLOAD_ENABLE,
      };
    },
    async readFlash(offset, size, onProgress) {
      const data = new Uint8Array(size);
      // Bound the byte copies inside esptool-js's readFlash implementation.
      const chunkSize = 256 * 1024;
      for (let position = 0; position < size; position += chunkSize) {
        const length = Math.min(chunkSize, size - position);
        const chunk = await loader.readFlash(offset + position, length, null);
        // v0.7.1 leaves the stub's trailing MD5 unread. SHA-256 is checked separately.
        const trailer = await loader.transport.read(loader.DEFAULT_TIMEOUT);
        if (!(chunk instanceof Uint8Array) || chunk.length !== length ||
            !(trailer instanceof Uint8Array) || trailer.byteLength !== 16) {
          throw new Error('USB 回读未完整结束，请重新连接设备。');
        }
        data.set(chunk, position);
        onProgress?.(position + length, size);
      }
      return data;
    },
  };
}
