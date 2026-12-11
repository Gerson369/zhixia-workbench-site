import { firmwareChoices, firmwareVersions, loadFirmwareRelease } from './firmware-availability.mjs?v=site-nav-1';
import { prepareAppUpdate } from './flash-update.mjs?v=firmware-row-1';
import { openFlashUsb, robotUsbFilters } from './flash-usb.mjs?v=firmware-row-1';
import { openRobotUsb } from './usb.mjs';
import { readFirmwareDownload } from './verify-app-update.mjs?v=firmware-row-1';

export async function initFirmwareWorkspace(root, { embedded = true } = {}) {
  const byId = id => root.querySelector('#' + id);
  const details = byId('update-details');
  const deviceCheck = byId('device-check');
  const deviceInput = byId('update-device');
  const currentFirmware = byId('current-firmware');
  const identifyDevice = byId('identify-device');
  const versions = byId('update-versions');
  const operation = byId('update-operation');
  const status = byId('update-status');
  const progressGroup = byId('update-progress-group');
  const progress = byId('update-progress');
  const elapsed = byId('update-elapsed');
  const write = byId('write-button');
  const boot = byId('boot-button');
  const restore = byId('restore-button');
  const cancel = byId('cancel-button');
  const serial = navigator.serial;
  const appRelease = await loadFirmwareRelease();
  const supported = Boolean(isSecureContext && serial);
  const localPreview = appRelease?.status === 'hardware-test-only';
  const publicPreview = appRelease?.channel === 'preview';
  const loopback = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  const offered = appRelease?.status === 'released' || (localPreview && loopback);
  const available = supported && offered;
  if (!supported) {
    byId('firmware-connection-help').textContent = '当前浏览器可查看版本和更新说明。要更新或回退固件，请在电脑的 Chrome 或 Edge 打开知夏工作台，并用数据线连接机器人。';
    for (const id of ['firmware-usb-help', 'firmware-device-status', 'firmware-mac-usb-permission']) byId(id).hidden = true;
  }
  const choices = offered ? firmwareChoices(appRelease, localPreview ? 'hardware-test-only' : 'released') : [];
  const versionRows = firmwareVersions(choices);
  const versionButtons = [];
  const bootHint = '若设备未回应，请在机身开启屏幕镜像或电脑配置后再核对。';

  let connection;
  let romPort;
  let identifiedPort;
  let identifiedInfo;
  let transaction;
  let state = 'waiting';
  let active = false;
  let busy = false;
  let writeInProgress = false;
  let selectedItem;
  let progressTimer;
  let progressStart;
  let percent;

  function show(text, tone = '') {
    status.textContent = text;
    status.dataset.tone = tone;
  }

  function renderElapsed() {
    const seconds = Math.floor((performance.now() - progressStart) / 1000);
    const duration = seconds < 60 ? `${seconds} 秒` : `${Math.floor(seconds / 60)} 分 ${seconds % 60} 秒`;
    elapsed.textContent = (percent === undefined ? '' : `${percent}% · `) + `已用 ${duration}`;
  }

  function startProgress() {
    progressStart = performance.now();
    progressGroup.hidden = false;
    showActivity();
    progressTimer = setInterval(renderElapsed, 1000);
  }

  function showActivity() {
    percent = undefined;
    progress.removeAttribute('value');
    renderElapsed();
  }

  function stopProgress() {
    clearInterval(progressTimer);
    progressGroup.hidden = true;
  }

  function controls() {
    deviceCheck.hidden = !available || state !== 'waiting';
    write.hidden = cancel.hidden = state !== 'ready';
    boot.hidden = state !== 'boot';
    restore.hidden = !['boot', 'recovery'].includes(state) || !transaction?.recoveryAvailable();
    for (const button of [write, boot, restore, cancel]) button.disabled = !active || busy;
    for (const { button, row, label } of versionButtons) {
      const installed = identifiedInfo?.firmware;
      const same = installed === row.version;
      const compatible = !installed || row.paths.some(path => path.from.version === installed);
      const rollback = installed && row.version.localeCompare(installed, 'en', { numeric: true }) < 0;
      button.disabled = !available || !active || busy || state !== 'waiting' || same || !compatible;
      const action = rollback ? '回退固件' : label;
      button.textContent = same ? '已安装' : !compatible ? '当前版本不适用' : action;
      button.setAttribute('aria-label', `${button.textContent} ${row.version}`);
    }
    deviceInput.disabled = !active || busy;
    versions.hidden = !offered || !versionRows.length;
    identifyDevice.hidden = !supported;
    identifyDevice.disabled = !active || busy || state !== 'waiting';
  }

  function showCurrent(info, port, fallback = '当前机身版本 · 等待识别') {
    identifiedInfo = info;
    identifiedPort = port;
    currentFirmware.textContent = info ? '当前机身版本 · ' + info.firmware : fallback;
    currentFirmware.dataset.tone = info ? 'ok' : '';
  }

  async function readRobot(port) {
    let client, info;
    try {
      client = await openRobotUsb(port, () => {});
      info = await client.request('info', {});
      if (info?.protocol !== 1 || !['mirror', 'direct'].includes(info.mode) ||
          typeof info.device !== 'string' || !/^[a-f0-9]{12}$/i.test(info.device) ||
          info.device === '000000000000' || typeof info.firmware !== 'string' ||
          !/^[a-zA-Z0-9.+_-]{1,48}$/.test(info.firmware) || port.connected === false) {
        throw new Error('USB 回报缺少有效的设备编号或固件版本。');
      }
      return info;
    } finally {
      if (info?.mode === 'mirror' && /^[a-f0-9]{16}$/.test(info.session)) await client.closeGracefully(info.session);
      else await client?.close();
    }
  }

  async function authorizedRobot() {
    if (identifiedPort && identifiedPort.connected !== false) return identifiedPort;
    const ports = (await serial.getPorts()).filter(port => {
      const ids = port.getInfo();
      return port.connected !== false && robotUsbFilters.some(filter =>
        filter.usbVendorId === ids.usbVendorId && filter.usbProductId === ids.usbProductId);
    });
    return ports.length === 1 ? ports[0] : undefined;
  }

  async function identify(automatic) {
    if (!active || !supported || busy || state !== 'waiting') return;
    busy = true;
    controls();
    try {
      const port = await authorizedRobot() ??
        (automatic ? undefined : await serial.requestPort({ filters: robotUsbFilters }));
      if (!port) return;
      showCurrent(null, undefined, '正在读取机身版本…');
      const info = await readRobot(port);
      if (port.connected === false) throw new Error('USB 已断开。');
      showCurrent(info, port);
    } catch (error) {
      showCurrent(null, undefined, error.name === 'NotFoundError'
        ? '未选择机器人' : '暂未读取到机身版本，请关闭占用 USB 的页面后重试。');
    } finally {
      busy = false;
      controls();
    }
  }

  async function closeRom() {
    const live = connection;
    connection = undefined;
    romPort = undefined;
    await live?.close();
  }

  async function downloadImage(release) {
    let response;
    try {
      response = await fetch(new URL('./firmware/' + release.to.version + '/app.bin', import.meta.url),
        { credentials: 'omit', redirect: 'error', cache: 'no-store', signal: AbortSignal.timeout(120000) });
    } catch (cause) {
      throw new Error('无法从官网下载固件。请确认电脑已联网，再点击该版本重试。', { cause });
    }
    return readFirmwareDownload(response, release.to, progressUpdate);
  }

  function progressUpdate(written, total) {
    percent = Math.floor(written * 100 / total);
    progress.value = percent;
    renderElapsed();
  }

  if (offered) {
    for (const [index, row] of versionRows.entries()) {
      const item = document.createElement('li'), summary = document.createElement('div');
      const version = document.createElement('strong'), note = document.createElement('p');
      const button = document.createElement('button');
      version.textContent = `固件 ${row.version}${index === 0 ? (publicPreview ? ' · 最新测试版' : ' · 最新版') : ' · 历史版本'}`;
      note.className = 'secondary';
      note.textContent = supported ? `支持从 ${row.paths.map(path => path.from.version).join('、')} 切换` : '';
      note.hidden = !supported;
      button.type = 'button';
      button.className = index === 0 ? 'primary' : 'quiet';
      button.hidden = !supported;
      const label = index === 0 ? '更新固件' : '安装此版本';
      button.textContent = label;
      button.addEventListener('click', () => void checkRobot(row, item));
      versionButtons.push({ button, row, label });
      summary.append(version, note);
      item.append(summary, button);
      const changes = appRelease.notes?.[row.version];
      if (Array.isArray(changes) && changes.length) {
        const disclosure = document.createElement('details');
        const heading = document.createElement('summary');
        const list = document.createElement('ul');
        disclosure.className = 'firmware-changes';
        heading.textContent = '查看更新与修复';
        for (const change of changes) {
          const entry = document.createElement('li');
          entry.textContent = change;
          list.append(entry);
        }
        disclosure.append(heading, list);
        item.append(disclosure);
      }
      versions.append(item);
    }
    details.hidden = !supported;
    details.textContent = localPreview ? '本机验收版。请插好数据线，选择要验证的固件。'
      : publicPreview ? '官网公开测试。网页会自动核对兼容性并备份当前固件，等你确认后写入。更新时请保持网页和数据线连接。'
        : '选择要安装的版本。网页会准备固件，等你确认后写入。';
    show(supported ? '请选择要安装的固件版本。' : '');
  } else if (appRelease === undefined) {
    show('未能读取网站发布版本，请刷新后重试。', 'warning');
  } else {
    show('网站当前没有可安装的公开版本。');
  }
  controls();

  async function checkRobot(row, item) {
    if (!active || busy || !available || state !== 'waiting') return;
    const typed = deviceInput.value.replace(/[\s:-]/g, '').toLowerCase();
    if (typed && (!/^[0-9a-f]{12}$/.test(typed) || typed === '000000000000')) {
      show('请核对机身显示的 12 位设备编号。', 'warning');
      deviceInput.focus();
      return;
    }
    selectedItem?.removeAttribute('data-selected');
    selectedItem = item;
    item.setAttribute('data-selected', '');
    item.insertBefore(operation, item.querySelector('.firmware-changes'));
    busy = true;
    controls();
    startProgress();
    show('正在选择机器人…');
    try {
      const port = await authorizedRobot() ?? await serial.requestPort({ filters: robotUsbFilters });
      show('正在读取机器人编号和机身版本…');
      let info;
      try {
        info = await readRobot(port);
      } catch (error) {
        showCurrent(null, undefined);
        if (!typed) throw new Error('未能读取机身编号。请关闭占用 USB 的页面、确认机身开机后重试。必要时可手动填写编号。', { cause: error });
      }
      const readId = info?.protocol === 1 && typeof info.device === 'string' ? info.device.toLowerCase() : '';
      if (info && (!/^[a-f0-9]{12}$/.test(readId) || readId === '000000000000' || (typed && readId !== typed))) {
        throw new Error('USB 设备编号未通过核对，请重新选择机器人。');
      }
      if (info) showCurrent(info, port);
      if (info?.firmware === row.version) {
        show('机器人已经安装所选版本 ' + row.version + '。', 'ok');
        return;
      }
      let release = info ? row.paths.find(path => path.from.version === info.firmware) : null;
      if (!info) {
        show('正在从机器人读取当前固件版本…');
        connection = await openFlashUsb(port);
        romPort = port;
        const header = await connection.readFlash(0x20000, 80);
        const installed = new TextDecoder().decode(header.subarray(48, 80)).split('\0', 1)[0];
        release = row.paths.find(path => path.from.version === installed);
      }
      if (!release) throw new Error('机身版本与所选固件不匹配，请重新选择。');
      show(`正在下载并核对固件 ${release.to.version}…`);
      const image = await downloadImage(release);
      show('正在核对机器人并备份当前固件。请保持数据线连接。');
      showActivity();
      connection ??= await openFlashUsb(port);
      romPort = port;
      transaction = await prepareAppUpdate(release, image, connection, readId || typed, progressUpdate);
      state = 'ready';
      deviceInput.value = '';
      show('设备尾号 ' + transaction.device.slice(-6).toUpperCase() +
        '，将从 ' + transaction.fromVersion + ' 切换到 ' + transaction.version +
        '。当前固件已备份，请确认写入。', 'ok');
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
      stopProgress();
      controls();
    }
  }

  async function writeFirmware(restoring) {
    const expectedState = restoring ? ['boot', 'recovery'] : ['ready'];
    if (!active || busy || !expectedState.includes(state) || !transaction) return;
    busy = true;
    controls();
    show(restoring ? '正在准备恢复更新前的固件…' : '正在准备写入固件…');
    startProgress();
    try {
      if (restoring) {
        const port = await authorizedRobot() ?? await serial.requestPort({ filters: robotUsbFilters });
        connection = await openFlashUsb(port);
        romPort = port;
      }
      writeInProgress = true;
      show(restoring ? '正在恢复更新前的应用。请勿拔线。' : '正在更新应用固件。请勿拔线。');
      function report(written, total) {
        progressUpdate(written, total);
        if (written === total) {
          show('写入结束，正在从机身读回并核对固件。');
          showActivity();
        }
      }
      if (restoring) await transaction.restore(connection, report);
      else await transaction.update(report);
      let autoReset = true;
      try { await connection.reset(); } catch { autoReset = false; }
      if (restoring) {
        show('已写回并核对 ' + transaction.fromVersion +
          (autoReset ? '。请查看机身是否正常启动。' : '。请按机身电源键重新启动。'), 'ok');
        transaction = undefined;
        state = 'waiting';
        showCurrent(null, undefined, '恢复后请重新识别机器人。');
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
      stopProgress();
      controls();
    }
  }

  async function confirmBoot() {
    if (!active || busy || state !== 'boot') return;
    busy = true;
    controls();
    try {
      const port = await authorizedRobot() ?? await serial.requestPort({ filters: robotUsbFilters });
      const info = await readRobot(port);
      transaction.confirmBoot(info);
      showCurrent(info, port);
      show('已从同一台机器人确认 ' + transaction.version + ' 正常启动。', 'ok');
      transaction = undefined;
      state = 'waiting';
    } catch (error) {
      show(error.name === 'NotFoundError' ? '未选择 USB 设备。' :
        '还没有确认新版本启动。' + bootHint, 'warning');
    } finally {
      busy = false;
      controls();
    }
  }

  async function cancelUpdate() {
    if (!active || busy || state !== 'ready') return;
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

  write.addEventListener('click', () => void writeFirmware(false));
  identifyDevice.addEventListener('click', () => void identify(false));
  boot.addEventListener('click', () => void confirmBoot());
  restore.addEventListener('click', () => void writeFirmware(true));
  cancel.addEventListener('click', () => void cancelUpdate());
  function onDisconnect(event) {
    const port = event.port ?? event.target;
    if (port === identifiedPort) {
      showCurrent(null, undefined, 'USB 已断开，重新连接后读取版本。');
    }
    if (!busy && port === romPort) {
      busy = true;
      transaction = undefined;
      show('USB 已断开，请重新选择机器人。', 'warning');
      void closeRom().finally(() => {
        busy = false;
        state = 'waiting';
        controls();
      });
    }
    controls();
  }

  function onConnect() {
    if (!identifiedPort) void identify(true);
  }

  function warnBeforeUnload(event) {
    if (!writeInProgress && !connection && !transaction?.recoveryAvailable()) return;
    event.preventDefault();
    event.returnValue = '';
  }

  function canLeave() {
    return !busy && !writeInProgress && !connection && state !== 'ready';
  }

  function enter() {
    if (active) return;
    active = true;
    controls();
    if (supported) {
      serial.addEventListener('disconnect', onDisconnect);
      serial.addEventListener('connect', onConnect);
      void identify(true);
    }
  }

  function leave() {
    if (!canLeave()) return false;
    active = false;
    if (supported) {
      serial.removeEventListener('disconnect', onDisconnect);
      serial.removeEventListener('connect', onConnect);
    }
    showCurrent(null, undefined);
    deviceInput.value = '';
    controls();
    return true;
  }

  const workspace = Object.freeze({ enter, canLeave, leave });
  if (supported) window.addEventListener('beforeunload', warnBeforeUnload);
  if (!embedded) workspace.enter();
  return workspace;
}

const standalone = globalThis.document?.querySelector?.('[data-standalone-firmware]');
if (standalone) await initFirmwareWorkspace(standalone, { embedded: false });
