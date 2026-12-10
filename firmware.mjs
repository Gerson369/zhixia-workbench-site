import { firmwareChoices, loadFirmwareRelease } from './firmware-availability.mjs?v=firmware-versions-1';
import { prepareAppUpdate } from './flash-update.mjs?v=setup-guide-1';
import { openFlashUsb, robotUsbFilters } from './flash-usb.mjs';
import { openRobotUsb } from './usb.mjs';
import { verifyUpdateImage } from './verify-app-update.mjs';

const byId = id => document.getElementById(id);
const details = byId('update-details');
const deviceCheck = byId('device-check');
const deviceInput = byId('update-device');
const versions = byId('update-versions');
const target = byId('update-target');
const status = byId('update-status');
const progress = byId('update-progress');
const inspect = byId('inspect-button');
const write = byId('write-button');
const boot = byId('boot-button');
const restore = byId('restore-button');
const cancel = byId('cancel-button');
const serial = navigator.serial;
const appRelease = await loadFirmwareRelease();
const supported = Boolean(isSecureContext && serial);
const localPreview = appRelease?.status === 'hardware-test-only';
const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
const offered = appRelease?.status === 'released' || (localPreview && loopback);
const available = supported && offered;
const choices = offered ? firmwareChoices(appRelease, localPreview ? 'hardware-test-only' : 'released') : [];
const bootHint = '若设备未回应，请在机身开启屏幕镜像或电脑配置后再核对。';

let connection;
let romPort;
let transaction;
let state = 'waiting';
let busy = false;
let writeInProgress = false;

function show(text, tone = '') {
  status.textContent = text;
  status.dataset.tone = tone;
}

function controls() {
  inspect.hidden = !available || state !== 'waiting';
  deviceCheck.hidden = inspect.hidden;
  write.hidden = cancel.hidden = state !== 'ready';
  boot.hidden = state !== 'boot';
  restore.hidden = !['boot', 'recovery'].includes(state) || !transaction?.recoveryAvailable();
  for (const button of [inspect, write, boot, restore, cancel]) button.disabled = busy;
  deviceInput.disabled = busy;
  versions.hidden = !available || choices.length < 2 || state !== 'waiting';
  target.disabled = busy;
}

async function closeRom() {
  const live = connection;
  connection = undefined;
  romPort = undefined;
  await live?.close();
}

async function downloadImage(release) {
  const response = await fetch(new URL('./firmware/' + release.to.version + '/app.bin', import.meta.url),
    { credentials: 'omit', redirect: 'error', cache: 'no-store' });
  if (!response.ok || Number(response.headers.get('content-length') || release.to.bytes) !== release.to.bytes) {
    throw new Error('无法读取完整的固件包。请刷新页面后重试。');
  }
  return new Uint8Array(await response.arrayBuffer());
}

function progressUpdate(written, total) {
  progress.value = Math.floor(written * 100 / total);
}

if (available) {
  for (const [index, choice] of choices.entries()) {
    const option = document.createElement('option');
    option.value = String(index);
    option.textContent = `${choice.from.version} → ${choice.to.version}${index === 0 ? '（最新版）' : ''}`;
    target.append(option);
  }
  details.hidden = false;
  details.textContent = (localPreview ? '仅用于本机真机验收。' : '') +
    '适用版本 ' + appRelease.from.version + ' → ' + appRelease.to.version + '。请插好数据线。';
  show('连接后先检查机身，确认兼容才会开放更新。');
} else if (offered) {
  show('请使用桌面版 Chrome 或 Edge 打开 HTTPS 工作台。', 'warning');
} else if (appRelease === undefined) {
  show('未能读取网站发布版本，请刷新后重试。', 'warning');
} else {
  show('网站当前没有可安装的公开版本。发布后，重新打开本页便可检查并更新。');
}
controls();

async function checkRobot() {
  if (busy || !available || state !== 'waiting') return;
  const typed = deviceInput.value.replace(/[\s:-]/g, '').toLowerCase();
  if (typed && (!/^[0-9a-f]{12}$/.test(typed) || typed === '000000000000')) {
    show('请核对机身显示的 12 位设备编号。', 'warning');
    deviceInput.focus();
    return;
  }
  busy = true;
  const release = choices[Number(target.value)] ?? choices[0];
  controls();
  show('正在选择机器人…');
  try {
    const port = await serial.requestPort({ filters: robotUsbFilters });
    show('正在读取机器人编号和机身版本…');
    let client, info;
    try {
      client = await openRobotUsb(port, () => {});
      info = await client.request('info', {});
    } catch (error) {
      if (!typed || !client) throw new Error('未能读取机身编号。请关闭占用 USB 的页面、确认机身开机后重试。必要时可手动填写编号。', { cause: error });
    } finally {
      if (info?.mode === 'mirror' && /^[a-f0-9]{16}$/.test(info.session)) await client.closeGracefully(info.session);
      else await client?.close();
    }
    const readId = info?.protocol === 1 && typeof info.device === 'string' ? info.device.toLowerCase() : '';
    if (info && (!/^[a-f0-9]{12}$/.test(readId) || readId === '000000000000' || (typed && readId !== typed))) {
      throw new Error('USB 设备编号未通过核对，请重新选择机器人。');
    }
    if (!release) throw new Error('没有可用于这台机器人的发布版本。');
    if (info?.firmware === release.to.version) {
      show('机器人已经安装所选版本 ' + release.to.version + '。', 'ok');
      return;
    }
    if (info && info.firmware !== release.from.version) throw new Error('机身版本与所选路径不匹配，请重新选择。');
    const image = await verifyUpdateImage(await downloadImage(release), release.to);
    show('正在检查机身并读取当前固件。请保持数据线连接。');
    connection = await openFlashUsb(port);
    romPort = port;
    transaction = await prepareAppUpdate(release, image, connection, readId || typed);
    state = 'ready';
    deviceInput.value = '';
    show('设备尾号 ' + transaction.device.slice(-6).toUpperCase() +
      '，已核对 ' + transaction.fromVersion + '。可以更新到 ' + transaction.version +
      '。本页保留旧版用于恢复，请保持页面开启。', 'ok');
  } catch (error) {
    let resetFailed = false;
    if (connection) {
      try { await connection.reset(); } catch { resetFailed = true; }
    }
    await closeRom();
    show(error.name === 'NotFoundError' ? '未选择 USB 设备。' :
      (error.message || '检查设备失败。') + (resetFailed ? ' 请用机身按键重新启动。' : ''), 'warning');
  } finally {
    busy = false;
    controls();
  }
}

async function writeFirmware(restoring) {
  const expectedState = restoring ? ['boot', 'recovery'] : ['ready'];
  if (busy || !expectedState.includes(state) || !transaction) return;
  busy = true;
  controls();
  try {
    if (restoring) {
      // Keep the browser's USB chooser inside the user's click.
      const port = await serial.requestPort({ filters: robotUsbFilters });
      connection = await openFlashUsb(port);
      romPort = port;
    }
    writeInProgress = true;
    progress.value = 0;
    progress.hidden = false;
    show(restoring ? '正在恢复更新前的应用。请勿拔线。' : '正在更新应用固件。请勿拔线。');
    function report(written, total) {
      progressUpdate(written, total);
      if (written === total) show('写入结束，正在从机身读回并核对固件。');
    }
    if (restoring) await transaction.restore(connection, report);
    else await transaction.update(report);
    let autoReset = true;
    try { await connection.reset(); } catch { autoReset = false; }
    if (restoring) {
      state = 'restored';
      show('已写回并核对 ' + transaction.fromVersion +
        (autoReset ? '。请查看机身是否正常启动。' : '。请按机身电源键重新启动。'), 'ok');
    } else {
      state = 'boot';
      show('固件写入并回读成功。' + (autoReset ? '重启后' : '请用机身按键重启，再') +
        '点击「核对启动后的版本」。' + bootHint);
    }
  } catch (error) {
    if (state === 'ready') state = transaction.recoveryAvailable() ? 'recovery' : 'waiting';
    else if (state === 'boot' && !transaction.awaitsBoot()) state = 'recovery';
    const suffix = state === 'recovery' ? ' 可用同一台机器人恢复更新前版本。' : '';
    show(error.name === 'NotFoundError' ? '未选择恢复设备。' :
      (error.message || '未完成固件操作。') + suffix, 'warning');
  } finally {
    await closeRom();
    busy = writeInProgress = false;
    progress.hidden = true;
    controls();
  }
}

async function confirmBoot() {
  if (busy || state !== 'boot') return;
  busy = true;
  controls();
  let client;
  let mirrorSession;
  try {
    const port = await serial.requestPort({ filters: robotUsbFilters });
    client = await openRobotUsb(port, () => {});
    const info = await client.request('info', {});
    transaction.confirmBoot(info);
    if (info.mode === 'mirror') mirrorSession = info.session;
    state = 'done';
    show('已从同一台机器人确认 ' + transaction.version + ' 正常启动。现在可以返回工作台查看机身支持的功能。', 'ok');
  } catch (error) {
    show(error.name === 'NotFoundError' ? '未选择 USB 设备。' :
      '还没有确认新版本启动。' + bootHint, 'warning');
  } finally {
    if (mirrorSession) await client.closeGracefully(mirrorSession);
    else await client?.close();
    busy = false;
    controls();
  }
}

async function cancelUpdate() {
  if (busy || state !== 'ready') return;
  busy = true;
  controls();
  try {
    await connection.reset();
    show('已取消更新并请求重启。');
  } catch {
    show('已取消更新。请用机身按键重新启动。');
  } finally {
    await closeRom();
    transaction = undefined;
    state = 'waiting';
    busy = false;
    controls();
  }
}

inspect.addEventListener('click', () => void checkRobot());
write.addEventListener('click', () => void writeFirmware(false));
boot.addEventListener('click', () => void confirmBoot());
restore.addEventListener('click', () => void writeFirmware(true));
cancel.addEventListener('click', () => void cancelUpdate());
serial?.addEventListener('disconnect', event => {
  if (busy || (event.port ?? event.target) !== romPort) return;
  void closeRom();
  transaction = undefined;
  state = 'waiting';
  show('USB 已断开，请重新选择机器人。', 'warning');
  controls();
});
window.addEventListener('beforeunload', event => {
  if (!writeInProgress) return;
  event.preventDefault();
  event.returnValue = '';
});
