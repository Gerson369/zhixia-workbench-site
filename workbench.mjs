import { parseDirectMcpImport, summarizeDirectConnector } from './direct-mcp.mjs';
import { loadFirmwareRelease, firmwareSummary } from './firmware-availability.mjs?v=site-nav-1';
import { openRobotUsb, UsbError } from './usb.mjs?v=unified-usb-1';

const byId = id => document.getElementById(id);
const filters = [{ usbVendorId: 0x303a, usbProductId: 0x1001 }];
const usbAvailable = Boolean(navigator.serial && isSecureContext);
const ui = {
  connect: byId('connect-button'), disconnect: byId('disconnect-button'),
  connection: byId('connection-status'), usbReselect: byId('usb-reselect'), facts: byId('device-facts'),
  next: byId('connection-next'), macPermission: byId('mac-usb-permission'),
  setupAccess: byId('setup-access'), setupAccessStatus: byId('setup-access-status'),
  setupAccessCheck: byId('setup-access-check'),
  version: byId('connected-version'), mode: byId('connected-mode'), firmware: byId('firmware-status'),
  capabilities: byId('connected-capabilities'),
  screen: byId('screen-status'), screenImage: byId('screen-image'), screenEmpty: byId('screen-empty'),
  screenRefresh: byId('screen-refresh'),
  screenExpand: byId('screen-expand'), screenClose: byId('screen-close'), screenDrawer: byId('screen-drawer'),
  screenInline: byId('screen-inline'), screenStage: byId('screen-stage'),
  connectorSection: byId('connectors'), deviceWorkspace: byId('device-workspace'),
  firmwarePanel: byId('firmware-workspace'), acceptancePanel: byId('acceptance-workspace'),
  workspaceStatus: byId('workspace-status'), workspaceMessage: byId('workspace-message'),
  workspaceDismiss: byId('workspace-dismiss'), toast: byId('operation-toast'),
  pendingPanel: byId('pending-panel'), pendingList: byId('pending-list'),
  pendingResizer: byId('pending-resizer'),
  pendingSync: byId('pending-sync'), pendingStatus: byId('pending-status'), pendingEmpty: byId('pending-empty'),
  headerUsb: byId('header-usb'), headerUsbText: byId('header-usb-text'), headerFirmware: byId('header-firmware'),
  headerBattery: byId('header-battery'), headerRefresh: byId('header-refresh'),
  deviceSidebar: byId('device-sidebar'), dashboardActions: byId('dashboard-actions'), wifiSection: byId('wifi'),
  connectionSection: byId('connect'), storageSection: byId('storage'), managementSection: byId('management'),
  tabNetwork: byId('tab-network'), tabMcp: byId('tab-mcp'), tabWecom: byId('tab-wecom'),
  homeLink: byId('home-link'), deviceViewLink: byId('device-view-link'),
  firmwareViewLink: byId('firmware-view-link'), acceptanceViewLink: byId('acceptance-view-link'),
  wifiScan: byId('wifi-scan'), wifiList: byId('wifi-list'), wifiSsid: byId('wifi-ssid'),
  wifiPassword: byId('wifi-password'), wifiConnect: byId('wifi-connect'),
  wifiClear: byId('wifi-clear'), wifiStatus: byId('wifi-status'),
  wifiCurrent: byId('wifi-current'), wifiEditor: byId('wifi-editor'), wifiResults: byId('wifi-results'),
  input: byId('connector-text'), draft: byId('connector-draft'),
  test: byId('test-button'), apply: byId('apply-button'), clear: byId('clear-button'),
  refresh: byId('refresh-button'), feedback: byId('connector-status'),
  list: byId('saved-connectors'), empty: byId('saved-empty'),
  connectorEditor: byId('connector-editor'), connectorCount: byId('connector-count'),
  connectorAdd: byId('connector-add'), connectorManagement: byId('connector-management'),
  connectorClose: byId('connector-close'), connectorManagementTitle: byId('connector-management-title'),
  connectorAccess: byId('connector-access'), connectorAccessStatus: byId('connector-access-status'),
  connectorUpgrade: byId('connector-upgrade'), connectorManual: byId('connector-manual'),
  mcpName: byId('mcp-name'), mcpUrl: byId('mcp-url'), mcpHeader: byId('mcp-header'),
  mcpSecret: byId('mcp-secret'), mcpPreview: byId('mcp-preview'),
  connectorDetail: byId('connector-detail'), connectorDetailName: byId('connector-detail-name'),
  connectorDetailText: byId('connector-detail-text'), connectorDelete: byId('connector-delete'),
  connectorConfirm: byId('connector-confirm'), connectorConfirmText: byId('connector-confirm-text'),
  connectorKeep: byId('connector-keep'), connectorRemove: byId('connector-remove'),
  connectorDeleteStatus: byId('connector-delete-status'),
  connectorTools: byId('connector-tools'), connectorToolsRead: byId('connector-tools-read'),
  connectorToolsStatus: byId('connector-tools-status'), connectorToolNames: byId('connector-tool-names'),
  connectorToolsMore: byId('connector-tools-more'),
  diagnosticsStatus: byId('diagnostics-status'), diagnosticsRead: byId('diagnostics-read'),
  diagnosticsFacts: byId('diagnostics-facts'), tfStatus: byId('tf-status'), tfRead: byId('tf-read'),
  tfCapacity: byId('tf-capacity'), tfAccess: byId('tf-access'),
  tfBrowser: byId('tf-browser'), tfPath: byId('tf-path'), tfEntries: byId('tf-entries'),
  tfUp: byId('tf-up'), tfMore: byId('tf-more'),
  wecomStatus: byId('wecom-status'), wecomControls: byId('wecom-controls'),
  wecomPanel: byId('wecom-panel'), wecomOpen: byId('wecom-open'), wecomClose: byId('wecom-close'),
  wecomAccess: byId('wecom-access'),
  wecomRefresh: byId('wecom-refresh'), wecomAccount: byId('wecom-account'),
  wecomName: byId('wecom-name'), wecomBotId: byId('wecom-bot-id'), wecomSecret: byId('wecom-secret'),
  wecomSave: byId('wecom-save'), wecomTargets: byId('wecom-targets'),
  wecomReadAloud: byId('wecom-read-aloud'), wecomProgress: byId('wecom-progress'),
  wecomDiscovered: byId('wecom-discovered'), wecomAlias: byId('wecom-alias'), wecomBind: byId('wecom-bind'),
  wecomSavedAccount: byId('wecom-saved-account'), wecomSavedName: byId('wecom-saved-name'),
  wecomCredentials: byId('wecom-credentials'), wecomNameEditor: byId('wecom-name-editor'),
  wecomEditName: byId('wecom-edit-name'), wecomNameSave: byId('wecom-name-save'),
  wecomAloudHelp: byId('wecom-aloud-help'), wecomTargetEditor: byId('wecom-target-editor'),
  wecomTargetName: byId('wecom-target-name'), wecomTargetSave: byId('wecom-target-save'),
};
const manualMcpFields = [ui.mcpName, ui.mcpUrl, ui.mcpHeader, ui.mcpSecret];
let activeControlTab = 'network';

function selectControlTab(tab) {
  if (activeDrawer) closeDrawer(false);
  activeControlTab = tab;
  for (const [key, button, panel] of [
    ['network', ui.tabNetwork, ui.wifiSection], ['mcp', ui.tabMcp, ui.connectorSection],
    ['wecom', ui.tabWecom, ui.wecomPanel],
  ]) {
    button.setAttribute('aria-selected', String(key === tab));
    panel.hidden = key !== tab;
  }
  if (tab === 'wecom' && wecomSupported && directSupported && usb && !busy) void updateWecom('wecom_status');
}

const messages = {
  locked: '请在机身上重新打开「设置 → 林知夏 → 屏幕镜像」。',
  invalid: '机器人无法处理这份配置。请检查连接器名称和服务地址。',
  conflict: '机身配置已在其他地方改变。请先重新读取。',
  unavailable: '机器人暂时无法访问服务。请检查机身 Wi‑Fi 和服务授权。',
  empty: '机器人连到了服务，服务没有提供工具。',
  test_required: '测试结果已失效。请重新测试，再写入机器人。',
  busy: '机器人正在处理其他操作，请稍等后重试。',
  disconnected: 'USB 连接已断开。请重新连接机器人。',
  timeout: '等待机器人回复超时。请在机身打开电脑配置页面后重试。',
};

let usb = null;
let session = '';
let state = null;
let inventory = null;
let selectedConnector = null;
let inventorySupported = false;
let connectorToolsSupported = false;
let connectorToolOffset = 0;
let inventoryFailed = false;
let diagnosticsSupported = false;
let storageSupported = false;
let wifiSignal = null;
let storagePath = '/';
let storageOffset = null;
let draft = null;
let tested = false;
let busy = false;
let writing = false;
let epoch = 0;
let draftTimer;
let screenSupported = false;
let screenRequiresChecksum = false;
let screenAutoConnect = false;
let usbBackground = null;
let setupAccessTimer = null;
let screenUrl = null;
let screenTimer = null;
let screenFailures = 0;
let wifiSupported = false;
let wifiScanSupported = false;
let wifiScanOffline = false;
let wifiConnected = null;
let directSupported = false;
let setupAccessSupported = false;
let setupUntilDisconnect = false;
let setupByUsbRequest = false;
let wecomSupported = false;
let wecomSnapshot;
let wecomPollTimer, wecomPollCount = 0;
let closingPromise = null;
let hiddenSince = null;
let manualDisconnect = false;
let manuallyClosedPort = null;
let canReselectUsb = false;
let currentWorkspace = 'device';
let switchingWorkspace = false;
let firmwareWorkspace;
let toastTimer;
let activeDrawer;
let pendingWrites = [], syncingWrites = false;
let selectedWecomTarget = null;
const mirrorReauthorize = '旧版镜像会话已结束。如果机身正常，打开「设置 → 林知夏 → 屏幕镜像」，开启一次后再连接。遇到白屏或返回主页，请停止反复开启。';
const mirrorReconnect = 'USB 画面已断开。请点「连接并配置机器人」重试。';
const usbLost = 'USB 已断开。如果机身刚回到主页，请等它稳定，再连接机器人。';
const allowSetup = 'USB 已连接。要修改设置，请在机身「设置 → 林知夏 → 屏幕镜像」打开「允许网页配置」，再点「检查网页配置授权」。';
const setupExpired = '机身授权已结束。' + allowSetup;
const setupUnverified = '未能确认机身授权，已清空待提交资料。请重新检查授权。';
const scanInterruption = '搜索附近网络时，机器人当前的 Wi‑Fi 可能短暂断开，搜索后会恢复。';
const setupAccessPollMs = 10000;
let appRelease;
let firmwareLoaded = false;

function renderFirmwareStatus() {
  if (!firmwareLoaded) return;
  ui.firmware.textContent = firmwareSummary(appRelease, ui.facts.hidden ? '' : ui.version.textContent);
}

function message(element, text, tone = '') {
  if (element.textContent === text && element.dataset.tone === tone) return;
  element.textContent = text;
  element.dataset.tone = tone;
}

function toast(text) {
  clearTimeout(toastTimer);
  ui.toast.textContent = text;
  if (text) toastTimer = setTimeout(() => { ui.toast.textContent = ''; }, 2000);
}

function renderPending() {
  renderWecomReadAloud();
  ui.pendingPanel.hidden = false;
  ui.pendingEmpty.hidden = pendingWrites.length > 0;
  ui.pendingSync.disabled = syncingWrites || busy || !usb || !directSupported || !pendingWrites.length;
  ui.pendingList.replaceChildren();
  for (const item of pendingWrites) {
    const row = document.createElement('li');
    const label = document.createElement('span');
    const remove = document.createElement('button');
    label.textContent = item.label;
    remove.type = 'button';
    remove.className = 'quiet';
    remove.textContent = '移除';
    remove.disabled = syncingWrites;
    remove.addEventListener('click', () => {
      pendingWrites = pendingWrites.filter(entry => entry !== item);
      renderPending();
    });
    row.append(label, remove);
    ui.pendingList.append(row);
  }
}

function stageWrite(key, label, execute, value) {
  pendingWrites = pendingWrites.filter(item => item.key !== key);
  pendingWrites.push({ key, label, execute, value });
  pendingWrites.sort((a, b) => Number(a.key === 'wifi') - Number(b.key === 'wifi'));
  message(ui.pendingStatus, '已加入待写入。拔线前请点「一键写入设备」。');
  renderPending();
}

function stageWecomAccount(field, value) {
  if (field === 'readAloud' && value === wecomSnapshot.readAloud) {
    pendingWrites = pendingWrites.filter(item => item.key !== 'wecom:readAloud');
    message(ui.pendingStatus, pendingWrites.length ? '其余变更仍待写入。' : '');
    renderPending();
    return;
  }
  const label = field === 'botName' ? `企微机器人 · 改名为「${value}」`
    : `企微机器人 · ${value ? '开启' : '关闭'}已绑定会话来信朗读`;
  stageWrite(`wecom:${field}`, label, () => updateWecom('wecom_save', {
    revision: wecomSnapshot.revision, botName: field === 'botName' ? value : wecomSnapshot.botName,
    botId: '', secret: '', readAloud: field === 'readAloud' ? value : wecomSnapshot.readAloud,
  }), value);
}

async function syncPending() {
  if (syncingWrites || busy || !usb) return;
  syncingWrites = true;
  renderPending();
  try {
    while (pendingWrites.length && usb) {
      const item = pendingWrites[0];
      message(ui.pendingStatus, `正在写入：${item.label}`);
      let confirmed = false;
      try { confirmed = await item.execute(); } catch { /* Keep the item for a verified retry. */ }
      if (!confirmed) {
        message(ui.pendingStatus, `未确认：${item.label}。请读取机身状态，再决定是否重试。`, 'warning');
        break;
      }
      if (pendingWrites[0] === item) pendingWrites.shift();
      renderPending();
    }
    if (!pendingWrites.length && usb) message(ui.pendingStatus, '全部已写入并回读确认。', 'ok');
  } finally {
    syncingWrites = false;
    renderPending();
  }
}

function closeDrawer(restoreFocus = true) {
  if (!activeDrawer) return;
  const { panel, trigger } = activeDrawer;
  activeDrawer = null;
  panel.hidden = true;
  document.documentElement?.style?.removeProperty('--drawer-width');
  if (trigger !== ui.connectorDelete) trigger.setAttribute('aria-expanded', 'false');
  if (panel === ui.screenDrawer) ui.screenInline.append(ui.screenStage);
  if (restoreFocus && !trigger.hidden && !trigger.disabled) trigger.focus?.();
}

function openDrawer(panel, trigger, close) {
  closeDrawer(false);
  activeDrawer = { panel, trigger };
  panel.hidden = false;
  document.documentElement?.style?.setProperty('--drawer-width', panel === ui.screenDrawer ? 'min(720px, 54vw)' : 'min(520px, 48vw)');
  if (trigger !== ui.connectorDelete) trigger.setAttribute('aria-expanded', 'true');
  close.focus?.();
}

function closeConnectorConfirm(restoreFocus = false) {
  ui.connectorConfirm.hidden = true;
  ui.connectorDelete.setAttribute('aria-expanded', 'false');
  if (restoreFocus && !ui.connectorDelete.hidden && !ui.connectorDelete.disabled) ui.connectorDelete.focus?.();
}

function workspaceFromHash() {
  const hash = window.location?.hash;
  if (['#firmware', '#update', '#factory-restore', '#factory-install'].includes(hash)) return 'firmware';
  if (hash === '#acceptance') return 'acceptance';
  return 'device';
}

function renderWorkspace() {
  ui.deviceWorkspace.hidden = currentWorkspace !== 'device';
  ui.headerRefresh.hidden = currentWorkspace !== 'device' || !usbAvailable;
  ui.firmwarePanel.hidden = currentWorkspace !== 'firmware';
  ui.acceptancePanel.hidden = currentWorkspace !== 'acceptance';
  const links = {device: ui.deviceViewLink,
    firmware: ui.firmwareViewLink, acceptance: ui.acceptanceViewLink};
  for (const [view, link] of Object.entries(links)) {
    if (view === currentWorkspace) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
}

async function showWorkspaceView() {
  if (switchingWorkspace) return;
  const next = workspaceFromHash();
  if (currentWorkspace === next) { renderWorkspace(); return; }
  const leavingFirmware = currentWorkspace === 'firmware';
  if ((next === 'firmware' && busy) || (leavingFirmware && firmwareWorkspace && !firmwareWorkspace.canLeave())) {
    const hash = currentWorkspace === 'device' ? '#home' : '#' + currentWorkspace;
    window.history.replaceState(null, '', hash);
    message(ui.workspaceMessage, leavingFirmware
      ? '请先完成或取消当前固件操作，再切换页面。'
      : '请等当前设备操作结束，再打开固件更新。', 'warning');
    ui.workspaceStatus.hidden = false;
    return;
  }
  ui.workspaceStatus.hidden = true;
  closeDrawer(false);
  closeConnectorConfirm();
  const previous = currentWorkspace;
  currentWorkspace = next;
  renderWorkspace();
  if (next === 'device' && window.location?.hash === '#connectors') ui.connectorSection.scrollIntoView?.();
  if (next !== 'firmware' && !leavingFirmware) return;
  switchingWorkspace = true;
  try {
    if (next === 'firmware') {
      await disconnect();
      if (!firmwareWorkspace) {
        const { initFirmwareWorkspace } = await import('./firmware.mjs?v=web-1.0.5');
        firmwareWorkspace = await initFirmwareWorkspace(ui.firmwarePanel);
      }
      await firmwareWorkspace.enter();
    } else {
      firmwareWorkspace?.leave();
      if (navigator.serial && isSecureContext && !manualDisconnect) await connect({ interactive: false });
    }
  } catch {
    currentWorkspace = previous;
    window.history.replaceState(null, '', previous === 'device' ? '#home' : '#' + previous);
    renderWorkspace();
    message(ui.workspaceMessage, '固件更新区暂时无法加载。请刷新网页后重试。', 'warning');
    ui.workspaceStatus.hidden = false;
    if (!usb && navigator.serial && isSecureContext && !manualDisconnect) void connect({ interactive: false });
  } finally {
    switchingWorkspace = false;
    if (workspaceFromHash() !== currentWorkspace) void showWorkspaceView();
  }
}

function errorMessage(error) {
  return messages[error?.message] || '配置操作未完成。请检查连接后重试。';
}

function setupHint() {
  return setupByUsbRequest ? '如需修改设置，点「开始配置」。' : allowSetup;
}

function restartSetupHint() {
  return setupByUsbRequest ? '请重新点「开始配置」。' : '请在机身重新授权。';
}

function clearDraft() {
  clearTimeout(draftTimer);
  if (draft) {
    draft.authValue = '';
    draft.url = '';
  }
  draft = null;
  tested = false;
  ui.input.value = '';
  for (const field of manualMcpFields) field.value = '';
  ui.draft.textContent = '';
  ui.draft.hidden = true;
}

function openConnectorManagement(intent) {
  ui.connectorManagement.dataset.intent = intent;
  ui.connectorManagementTitle.textContent = intent === 'delete' ? '管理 MCP 的授权' : '添加 MCP';
  openDrawer(ui.connectorManagement, intent === 'delete' ? ui.connectorDelete : ui.connectorAdd, ui.connectorClose);
  setControls();
}

function syncConnectorControls(ready) {
  const intent = ui.connectorManagement.dataset.intent;
  const needsAccess = Boolean(usb && setupAccessSupported && !directSupported);
  const needsReadback = Boolean(usb && directSupported && !state);
  ui.connectorAdd.setAttribute('aria-expanded', String(!ui.connectorManagement.hidden && intent === 'add'));
  ui.connectorAccess.hidden = !needsAccess && !needsReadback;
  ui.connectorAccess.disabled = busy || ui.connectorAccess.hidden;
  ui.connectorAccess.textContent = needsReadback ? '重新读取连接器' : setupByUsbRequest ? '开始配置' : '检查机身授权';
  ui.connectorUpgrade.hidden = !usb || needsAccess || directSupported;
  if (ui.connectorManagement.hidden) return;

  const status = !usb ? '请先连接机器人，再管理 MCP。'
    : needsAccess ? setupHint()
      : needsReadback ? '连接器配置还未读到，请重新读取后再操作。'
        : !ready ? '当前固件只允许查看配置。请更新到支持通过网页配置的版本。'
          : intent === 'delete' ? '已具备配置权限。关闭此面板后，可从连接器详情里删除。'
            : '可粘贴配置或手动填写。先测试直连，再保存到机器人。';
  message(ui.connectorAccessStatus, status, ready ? '' : 'warning');
}

function clearWecomSetup() {
  clearTimeout(wecomPollTimer);
  wecomPollCount = 0;
  wecomSnapshot = undefined;
  for (const field of [ui.wecomName, ui.wecomBotId, ui.wecomSecret, ui.wecomAlias]) field.value = '';
  ui.wecomDiscovered.replaceChildren();
  ui.wecomAccount.textContent = '';
  ui.wecomTargets.replaceChildren();
  selectedWecomTarget = null;
  ui.wecomTargetEditor.hidden = true;
  ui.wecomNameEditor.hidden = true;
  ui.wecomSavedAccount.hidden = true;
  ui.wecomCredentials.hidden = false;
  ui.wecomAloudHelp.textContent = '';
  ui.wecomReadAloud.checked = false;
  ui.wecomProgress.hidden = true;
  message(ui.wecomStatus, '');
}

function syncWecomControls() {
  const ready = Boolean(wecomSupported && directSupported && usb);
  ui.wecomControls.hidden = !ready;
  ui.wecomAccess.hidden = !usb || !wecomSupported || !setupByUsbRequest || ready;
  ui.wecomAccess.disabled = busy;
  for (const field of [ui.wecomRefresh, ui.wecomName, ui.wecomBotId, ui.wecomSecret, ui.wecomDiscovered, ui.wecomAlias]) {
    field.disabled = busy || !ready;
  }
  ui.wecomReadAloud.disabled = busy || !ready || typeof wecomSnapshot?.readAloud !== 'boolean';
  renderWecomReadAloud();
  ui.wecomSavedName.disabled = busy || !ready;
  ui.wecomNameSave.disabled = busy || !ready || !ui.wecomEditName.value.trim();
  ui.wecomTargetSave.disabled = busy || !ready || !ui.wecomTargetName.value.trim() || !supportsWecomRename();
  ui.wecomSave.textContent = '加入待写入';
  ui.wecomSave.hidden = Boolean(wecomSnapshot?.saved);
  ui.wecomSave.disabled = busy || !ready || !wecomSnapshot || !ui.wecomName.value.trim();
  ui.wecomBind.disabled = busy || !ready || !wecomSnapshot?.discovered.some(chat => chat.key === ui.wecomDiscovered.value) ||
    !ui.wecomAlias.value.trim();
  if (!ready) {
    const hint = !usb ? '连接机器人后检查网页配置能力。'
      : !wecomSupported ? '当前机身可查看已有企业微信连接器。新建或绑定需要支持网页企微配置的固件。'
        : setupHint();
    message(ui.wecomStatus, hint, usb ? 'warning' : '');
  } else if (!ui.wecomStatus.textContent) {
    message(ui.wecomStatus, '先读取企微配置，再连接账号或绑定会话。');
  }
}

function renderWecomReadAloud() {
  if (!wecomSupported || !directSupported || !usb) return;
  if (!wecomSnapshot) {
    message(ui.wecomAloudHelp, busy ? '正在读取朗读设置…' : '尚未读取朗读设置，请点「读取企微配置与最近会话」。');
  } else if (typeof wecomSnapshot.readAloud !== 'boolean') {
    message(ui.wecomAloudHelp, '当前固件未提供朗读设置。请在「固件更新」安装 1.1.6 或更新版本。');
  } else if (wecomSnapshot.saved) {
    const queued = pendingWrites.find(item => item.key === 'wecom:readAloud');
    ui.wecomReadAloud.checked = queued?.value ?? wecomSnapshot.readAloud;
    const desired = ui.wecomReadAloud.checked ? '开启' : '关闭';
    message(ui.wecomAloudHelp, queued && queued.value !== wecomSnapshot.readAloud
      ? `待${desired}。点「一键写入设备」后生效。`
      : `机身已${desired}朗读。`);
  } else {
    message(ui.wecomAloudHelp, '首次连接企微账号时，将随账号设置一起写入。');
  }
}

function supportsWecomRename() {
  const parts = ui.version.textContent.split('.').map(Number);
  return parts.length === 3 && parts.every(Number.isInteger) &&
    (parts[0] > 1 || parts[0] === 1 && (parts[1] > 1 || parts[1] === 1 && parts[2] >= 7));
}

function renderWecomStatus(result) {
  if (!plainText(result?.revision, 128) || typeof result.saved !== 'boolean' ||
      !Array.isArray(result.targets) || result.targets.length > 8 ||
      !Array.isArray(result.discovered) || result.discovered.length > 32 ||
      !result.targets.every(chat => plainText(chat?.alias, 96)) ||
      !result.discovered.every(chat => plainText(chat?.key, 128))) {
    throw new UsbError('invalid');
  }
  if (!result.saved && !wecomSnapshot) ui.wecomReadAloud.checked = true;
  wecomSnapshot = result;
  ui.wecomSavedAccount.hidden = !result.saved;
  ui.wecomCredentials.hidden = result.saved;
  ui.wecomSavedName.textContent = result.botName || '已绑定的企微机器人';
  if (!result.saved) ui.wecomNameEditor.hidden = true;
  renderWecomReadAloud();
  ui.wecomProgress.hidden = !result.pending && !result.listening;
  ui.wecomProgress.value = result.listening ? 3 : result.pending ? 2 : 0;
  ui.wecomAccount.textContent = [result.botName, result.saved ? '机身已保存' : '',
    result.listening ? '企微长连接已接通' : '等待企微长连接'].filter(Boolean).join(' · ');
  if (!ui.wecomName.value && plainText(result.botName, 96)) ui.wecomName.value = result.botName;
  ui.wecomTargets.replaceChildren();
  if (!result.targets.length) ui.wecomTargets.textContent = '尚未绑定会话。';
  for (const [index, chat] of result.targets.entries()) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiet target-button';
    button.textContent = chat.alias;
    button.setAttribute('aria-label', `编辑已绑定会话「${chat.alias}」的名称`);
    button.addEventListener('click', () => {
      selectedWecomTarget = Number.isInteger(chat.index) ? chat.index : index;
      ui.wecomTargetName.value = chat.alias;
      ui.wecomTargetEditor.hidden = false;
      message(ui.wecomStatus, supportsWecomRename() ? '修改名称后加入待写入。' : '改名需要固件 1.1.7 或更新版本。',
        supportsWecomRename() ? '' : 'warning');
      syncWecomControls();
    });
    ui.wecomTargets.append(button);
  }
  const selected = ui.wecomDiscovered.value;
  const hint = document.createElement('option');
  hint.value = '';
  hint.textContent = result.discovered.length ? '选择最近会话' : '暂未发现会话';
  ui.wecomDiscovered.replaceChildren(hint);
  for (const [index, chat] of result.discovered.entries()) {
    const option = document.createElement('option');
    option.value = chat.key;
    option.textContent = chat.kind === 'single' && plainText(chat.senderId, 256)
      ? `发信人 ${chat.senderId}` : (chat.kind === 'group' ? '群聊' : '待命名会话') + ' · ' +
        (Number.isSafeInteger(chat.seq) ? chat.seq : index + 1);
    ui.wecomDiscovered.append(option);
  }
  ui.wecomDiscovered.value = result.discovered.some(chat => chat.key === selected) ? selected : '';
}

async function updateWecom(op, fields = {}) {
  if (!usb || busy || !wecomSupported || !directSupported) return false;
  const client = usb, run = epoch;
  busy = true;
  setControls();
  if (op === 'wecom_save') { ui.wecomProgress.hidden = false; ui.wecomProgress.value = 1; }
  message(ui.wecomStatus, op === 'wecom_save' ? '第 1 步：正在保存到机器人…' : '正在从机器人读取企微状态…');
  try {
    if (usbBackground) await usbBackground;
    if (run !== epoch || client !== usb || !directSupported) return false;
    const result = await client.request(op, { session, ...fields }, 12000);
    if (run !== epoch || client !== usb) return false;
    renderWecomStatus(result);
    if (op === 'wecom_save' && fields.readAloud !== undefined && result.readAloud !== fields.readAloud) throw new UsbError('unconfirmed');
    if (op === 'wecom_bind' && (!result.saved || !result.targets.some(chat => chat.alias === fields.alias))) throw new UsbError('unconfirmed');
    if (op === 'wecom_rename' && result.targets[fields.index]?.alias !== fields.alias) throw new UsbError('unconfirmed');
    if (op === 'wecom_bind' || op === 'wecom_rename' || (op === 'wecom_save' && result.saved)) {
      if (inventorySupported) await readInventory(client, run);
      if (run !== epoch || client !== usb) return;
    }
    message(ui.wecomStatus, result.setupFailed
      ? '企微长连接失败。请核对 Bot ID、Secret 及机器人 Wi‑Fi，再重试。'
      : result.pending && !result.listening ? '正在连接企业微信。稍等后点「读取企微配置与最近会话」。'
      : result.pending ? '企微长连接已接通。请发一条消息，再读取最近会话并完成绑定。'
      : op === 'wecom_rename' ? '会话名称已写入机身。'
      : op === 'wecom_bind' ? (result.listening ? '已保存到机身，企微长连接已接通。'
        : '会话已写入，企微正在恢复长连接。稍后再读取状态。')
        : result.saved ? '已读取机身企微配置。' : '机身尚未保存企微账号。', result.setupFailed ? 'warning' : '');
    if ((result.pending || wecomPollCount > 0) && !result.listening && !result.setupFailed && wecomPollCount < 15) {
      clearTimeout(wecomPollTimer);
      ++wecomPollCount;
      wecomPollTimer = setTimeout(() => void updateWecom('wecom_status'), 2000);
      wecomPollTimer.unref?.();
    } else {
      clearTimeout(wecomPollTimer);
      wecomPollCount = 0;
    }
    return op === 'wecom_bind' || op === 'wecom_rename' ? result.saved : op === 'wecom_save' ? result.saved || result.pending : true;
  } catch (error) {
    if (run !== epoch) return false;
    if (error?.message === 'locked') revokeSetup(setupExpired);
    else {
      const wecomErrors = { account_exists: '已有企微主账号。请保留当前 Bot ID，或留空凭据以沿用原账号。',
        roster_protected: '现有群成员名单需要保留。请在本机工作台新增群聊并同步名单。',
        name_protected: '这个名称正在用于已有称呼，请保留原名称。',
        route_protected: '此会话有姓名纠错规则，请先在高级管理中迁移该规则后改名。',
        invalid: '机器人未接受这份配置。请核对账号、所选会话或语音称呼。' };
      message(ui.wecomStatus, ['conflict', 'timeout', 'disconnected', 'unconfirmed'].includes(error?.message)
        ? '结果待机身确认。请重新读取企微配置后再操作。'
        : wecomErrors[error?.message] || errorMessage(error), 'warning');
    }
    return false;
  } finally {
    if (run === epoch) { busy = false; setControls(); if (screenSupported) scheduleScreen(0); }
  }
}

function canScanWifi() {
  return wifiScanSupported && (!setupAccessSupported || wifiSupported) &&
    (wifiScanOffline || (!setupAccessSupported && wifiSupported) || wifiConnected !== false);
}

function setControls() {
  const ready = Boolean(directSupported && state && usb);
  const operationBusy = busy;
  ui.headerUsbText.textContent = !usbAvailable ? '此浏览器不支持 USB' : session ? 'USB 已连接' : busy ? '正在连接 USB' : 'USB 未连接';
  ui.headerUsb.dataset.tone = session ? 'ok' : '';
  ui.headerFirmware.textContent = ui.facts.hidden ? '—' : ui.version.textContent;
  ui.headerRefresh.textContent = usb ? '重新读取设备' : '连接 USB';
  ui.headerRefresh.disabled = busy || Boolean(closingPromise) || (!usb && (!navigator.serial || !isSecureContext));
  ui.usbReselect.hidden = !canReselectUsb || Boolean(usb);
  ui.usbReselect.disabled = ui.headerRefresh.disabled;
  ui.connect.hidden = !usbAvailable || Boolean(session);
  ui.macPermission.hidden = ui.connect.hidden;
  ui.connect.disabled = Boolean(busy || usb || closingPromise || !navigator.serial || !isSecureContext);
  ui.disconnect.hidden = !usb;
  ui.setupAccess.hidden = !setupAccessSupported;
  ui.setupAccessCheck.hidden = setupByUsbRequest && wifiSupported && directSupported;
  ui.setupAccessCheck.textContent = setupByUsbRequest ? '开始配置' : '检查网页配置授权';
  ui.setupAccessCheck.disabled = operationBusy || !setupAccessSupported || !usb;
  // Screen reads are read-only and can be cancelled immediately by closing USB.
  ui.disconnect.disabled = busy;
  ui.input.disabled = operationBusy || !ready;
  ui.test.disabled = operationBusy || !ready || !draft;
  ui.apply.disabled = operationBusy || !ready || !tested;
  ui.apply.textContent = state?.servers.some(item => item.name === draft?.name)
    ? '加入待写入 · 更新' : '加入待写入 · 添加';
  ui.clear.hidden = !draft && !ui.input.value && !manualMcpFields.some(field => field.value);
  ui.clear.disabled = operationBusy;
  ui.refresh.hidden = !directSupported && !inventorySupported;
  ui.refresh.disabled = operationBusy || !usb || ui.refresh.hidden;
  ui.screenRefresh.disabled = operationBusy || !usb || !screenSupported || Boolean(usbBackground);
  ui.screenExpand.disabled = !screenSupported || ui.screenImage.hidden;
  ui.connectorEditor.hidden = !directSupported;
  ui.wifiEditor.hidden = !wifiSupported;
  ui.wifiScan.hidden = !wifiScanSupported || (setupAccessSupported && !wifiSupported);
  ui.wifiScan.disabled = operationBusy || !usb || !canScanWifi();
  for (const control of [ui.wifiList, ui.wifiSsid, ui.wifiPassword, ui.wifiClear]) {
    control.disabled = operationBusy || !usb || !wifiSupported;
  }
  ui.wifiConnect.disabled = operationBusy || !usb || !wifiSupported || !ui.wifiSsid.value;
  ui.connectorDelete.disabled = operationBusy;
  ui.connectorToolsRead.disabled = ui.connectorToolsMore.disabled = operationBusy;
  ui.connectorRemove.disabled = operationBusy || !ready;
  for (const control of [...manualMcpFields, ui.mcpPreview]) control.disabled = operationBusy || !ready;
  syncConnectorControls(ready);
  syncWecomControls();
  ui.diagnosticsRead.disabled = operationBusy || !usb;
  ui.tfRead.disabled = operationBusy || !canReadStorage();
  ui.tfAccess.hidden = !usb || !storageSupported || Boolean(canReadStorage());
  ui.tfAccess.textContent = setupByUsbRequest ? '开始配置' : '检查机身授权';
  ui.tfAccess.disabled = operationBusy || ui.tfAccess.hidden;
  ui.tfUp.disabled = operationBusy || !canReadStorage();
  ui.tfMore.disabled = operationBusy || !canReadStorage();
  renderPending();
}

const count = value => Number.isSafeInteger(value) && value >= 0 ? value : null;
const size = value => count(value) === null ? '' : value >= 1073741824 ? `${(value / 1073741824).toFixed(2)} GiB`
  : value >= 1048576 ? `${(value / 1048576).toFixed(1)} MiB`
    : value >= 1024 ? `${(value / 1024).toFixed(1)} KiB` : `${value} B`;

function showDiagnostics(data = {}) {
  const percent = count(data.batteryPercent);
  ui.headerBattery.textContent = percent !== null && percent <= 100 ? `${percent}%` : '—';
  const hardware = data.chip === 'ESP32-S3' ? [data.chip, count(data.cores) === 2 ? '双核' : ''].filter(Boolean).join(' · ') : '';
  const resets = { 1: '上电', 2: '外部复位', 3: '软件重启', 4: '程序异常', 5: '中断看门狗', 6: '任务看门狗', 7: '看门狗', 8: '深睡唤醒', 9: '电压过低', 10: 'SDIO 复位', 11: 'USB 复位' };
  function memory(label, group, fallback) {
    const total = count(group?.total), free = count(group?.free);
    if (total === null || free === null || free > total) {
      return [label, count(fallback) === null ? '' : '空闲 ' + size(fallback)];
    }
    const details = ['空闲 ' + size(free) + ' / ' + size(total)];
    if (count(group.minimum) !== null) details.push('最低空闲 ' + size(group.minimum));
    if (count(group.largest) !== null) details.push('最大连续块 ' + size(group.largest));
    return [label, details.join(' · '), total ? (total - free) / total : undefined];
  }
  const used = count(data.storageUsedBytes), limit = count(data.storageLimitBytes);
  const settingsRead = used !== null && limit > 0;
  const powerBits = value => Number.isInteger(value) && value >= 0 && value <= 255
    ? '0x' + value.toString(16).padStart(2, '0').toUpperCase() : '';
  const fields = [
    ['处理器', hardware], ['内置闪存', size(data.flashBytes)], ['外部内存', size(data.psramBytes)],
    ['机身设置空间', settingsRead ? used.toLocaleString('zh-CN') + ' / ' + limit.toLocaleString('zh-CN') + ' 字节' : '',
      settingsRead ? Math.min(1, used / limit) : undefined],
    memory('内部运行内存', data.internal, data.freeInternalBytes),
    memory('外部运行内存', data.psram, data.freePsramBytes),
    ['剩余电量', percent !== null && percent <= 100 ? `${percent}%${data.charging === true ? ' · 充电中' : ''}` : ''],
    ['Wi-Fi 信号', wifiSignal === null ? '' : `${wifiSignal} dBm`],
    ['本次启动', Object.hasOwn(resets, data.resetReason) ? resets[data.resetReason] : ''],
    ['最近上电记录', powerBits(data.bootPowerOn)],
    ['最近关机记录', powerBits(data.bootPowerOff)],
    ['开机时长', count(data.uptimeMs) === null ? '' : `${Math.floor(data.uptimeMs / 60000)} 分钟`],
  ];
  ui.diagnosticsFacts.replaceChildren();
  for (const [label, value, ratio] of fields) {
    if (!value) continue;
    const row = document.createElement('div'), term = document.createElement('dt'), detail = document.createElement('dd');
    term.textContent = label;
    detail.textContent = value;
    if (ratio !== undefined) {
      const bar = document.createElement('progress');
      bar.max = 1;
      bar.value = ratio;
      bar.setAttribute('aria-label', label + '已用比例');
      detail.append(bar);
    }
    row.append(term, detail);
    ui.diagnosticsFacts.append(row);
  }
  ui.diagnosticsFacts.hidden = !fields.some(([, value]) => value);
}

function canReadStorage() { return usb && storageSupported && (directSupported || wifiSupported); }

function clearStorage() {
  storagePath = '/';
  storageOffset = null;
  ui.tfPath.textContent = '';
  ui.tfCapacity.textContent = '';
  ui.tfEntries.replaceChildren();
  ui.tfBrowser.hidden = true;
  message(ui.tfStatus, !usb ? '连接机器人后检查存储卡。' : !storageSupported
    ? '当前固件未提供 USB 存储卡读数，可在本机工作台检测。'
    : canReadStorage() ? '点击「检测」查看容量和卡内文件。'
      : setupByUsbRequest ? '点「开始配置」即可检查存储卡。'
        : '在机身「设置 → 林知夏 → 屏幕镜像」开启「允许网页配置」，然后在这里检查授权。');
}

async function inspectDevice() {
  if (!usb || busy) return;
  const client = usb, run = epoch;
  busy = true;
  setControls();
  message(ui.diagnosticsStatus, '正在读取机身…');
  try {
    if (usbBackground) await usbBackground;
    if (run !== epoch || client !== usb) return;
    if (inventorySupported) await readInventory(client, run);
    if (run !== epoch || client !== usb) return;
    const data = diagnosticsSupported ? await client.request('diagnostics', { session }) : {};
    if (run !== epoch || client !== usb) return;
    if (!data || typeof data !== 'object') throw new UsbError('invalid');
    showDiagnostics(data);
    message(ui.diagnosticsStatus, diagnosticsSupported ? '已读取机身硬件和运行状态。'
      : '已核对 USB 连接。芯片、电量与内存读数可在本机工作台查看。', inventoryFailed ? 'warning' : 'ok');
  } catch {
    if (run === epoch) { showDiagnostics(); message(ui.diagnosticsStatus, '机身读数暂未收到，请重试。', 'warning'); }
  } finally {
    if (run === epoch) { busy = false; setControls(); if (screenSupported) scheduleScreen(0); }
  }
}

async function readStorage(path = '/', offset = 0, detect = false) {
  if (!canReadStorage() || busy) return;
  const client = usb, run = epoch;
  busy = true;
  setControls();
  message(ui.tfStatus, '正在读取 TF 卡…');
  try {
    if (usbBackground) await usbBackground;
    if (run !== epoch || !canReadStorage()) return;
    let capacity = '';
    if (detect) {
      const card = await client.request('tf_status', { session }, 8000);
      if (run !== epoch || !canReadStorage()) return;
      if (card?.mounted !== true) {
        clearStorage();
        return message(ui.tfStatus, '未能挂载 TF 卡。若已插卡，请检查卡槽后再检测。', 'warning');
      }
      const categories = [count(card.names), count(card.terms), count(card.principles)];
      capacity = `可用 ${size(card.freeBytes) || '待确认'} / ${size(card.totalBytes) || '待确认'}`;
      if (categories.every(value => value !== null)) capacity += ` · 姓名 ${categories[0]} · 定义 ${categories[1]} · 工作约定 ${categories[2]}`;
    }
    const result = await client.request('tf_files', { session, query: `&offset=${offset}&path=${encodeURIComponent(path)}` }, 8000);
    if (run !== epoch || !canReadStorage()) return;
    if (!Array.isArray(result?.entries) || result.entries.length > 8) throw new UsbError('invalid');
    if (!offset) ui.tfEntries.replaceChildren();
    for (const item of result.entries) {
      const row = document.createElement('li');
      if (!plainText(item?.name, 255) || /[\\/]/.test(item.name) || item.name === '.' || item.name === '..') {
        row.textContent = '文件名无法读取';
      } else if (item.type === 'directory') {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'quiet';
        button.textContent = item.name + ' ›';
        button.addEventListener('click', () => void readStorage(path === '/' ? path + item.name : path + '/' + item.name));
        row.append(button);
      } else {
        const file = document.createElement('span'), bytes = document.createElement('span');
        file.textContent = item.name;
        bytes.textContent = size(item.size);
        row.append(file, bytes);
      }
      ui.tfEntries.append(row);
    }
    storagePath = path;
    storageOffset = count(result.nextOffset);
    if (storageOffset !== null && (storageOffset <= offset || storageOffset > 65535)) storageOffset = null;
    ui.tfPath.textContent = path;
    ui.tfBrowser.hidden = false;
    ui.tfUp.hidden = path === '/';
    ui.tfMore.hidden = storageOffset === null;
    if (detect) ui.tfCapacity.textContent = capacity;
    message(ui.tfStatus, result.entries.length ? '已读取目录。' : offset ? '已显示此目录的全部文件。' : '此目录为空。', 'ok');
  } catch (error) {
    if (run !== epoch) return;
    if (error?.message === 'locked') revokeSetup(setupExpired);
    else if (detect) clearStorage();
    message(ui.tfStatus, error?.message === 'locked' ? '配置权限已结束。' + restartSetupHint()
      : detect ? '卡内文件暂未读取，请重新检测。' : '未能读取目标目录，请重试。', 'warning');
  } finally {
    if (run === epoch) { busy = false; setControls(); if (screenSupported) scheduleScreen(0); }
  }
}

function validScreenFrame(frame) {
  if (!(frame instanceof Uint8Array) || frame.byteLength !== 153666) return false;
  const view = new DataView(frame.buffer, frame.byteOffset, frame.byteLength);
  return frame[0] === 66 && frame[1] === 77 && view.getUint32(2, true) === 153666 &&
    view.getUint32(10, true) === 66 && view.getUint32(14, true) === 40 &&
    view.getInt32(18, true) === 320 && view.getInt32(22, true) === -240 &&
    view.getUint16(26, true) === 1 && view.getUint16(28, true) === 16 &&
    view.getUint32(30, true) === 3 && view.getUint32(34, true) === 153600 &&
    view.getUint32(54, true) === 0xf800 && view.getUint32(58, true) === 0x07e0 &&
    view.getUint32(62, true) === 0x001f;
}

function scheduleScreen(delay = 1000) {
  clearTimeout(screenTimer);
  screenTimer = null;
  if (!usb || !screenSupported || document.hidden) return;
  screenTimer = setTimeout(() => { screenTimer = null; void refreshScreen(); }, delay);
}

function discardScreenImage() {
  if (screenUrl) URL.revokeObjectURL(screenUrl);
  screenUrl = null;
  ui.screenImage.removeAttribute('src');
  ui.screenImage.hidden = true;
  ui.screenEmpty.hidden = false;
}

function clearScreen() {
  clearTimeout(screenTimer);
  screenTimer = null;
  screenSupported = false;
  screenRequiresChecksum = false;
  screenAutoConnect = false;
  screenFailures = 0;
  discardScreenImage();
  ui.screen.textContent = '尚未连接机器人。';
}

function showScreen(frame, run) {
  return new Promise((resolve, reject) => {
    const nextUrl = URL.createObjectURL(new Blob([frame], { type: 'image/bmp' }));
    const preview = new Image();
    const cleanup = () => { preview.onload = null; preview.onerror = null; };
    preview.onload = () => {
      cleanup();
      if (run !== epoch || !usb) { URL.revokeObjectURL(nextUrl); resolve(false); return; }
      const oldUrl = screenUrl;
      screenUrl = nextUrl;
      ui.screenImage.src = nextUrl;
      ui.screenImage.hidden = false;
      ui.screenEmpty.hidden = true;
      if (oldUrl) URL.revokeObjectURL(oldUrl);
      resolve(true);
    };
    preview.onerror = () => { cleanup(); URL.revokeObjectURL(nextUrl); reject(new UsbError('invalid')); };
    preview.src = nextUrl;
  });
}

async function refreshScreen(manual = false) {
  if (!usb || !screenSupported || document.hidden) return;
  if (busy || usbBackground) { scheduleScreen(250); return; }
  const client = usb;
  const run = epoch;
  let settle;
  const currentFrame = new Promise(resolve => { settle = resolve; });
  usbBackground = currentFrame;
  setControls();
  if (manual || !screenUrl) ui.screen.textContent = '正在读取机器人画面…';
  try {
    const data = await client.request('screen', { session }, 12000);
    if (run !== epoch || client !== usb) return;
    if (!validScreenFrame(data?.screenFrame) || (screenRequiresChecksum && data.screenVerified !== true)) throw new UsbError('invalid');
    if (await showScreen(data.screenFrame, run)) {
      screenFailures = 0;
      ui.screen.textContent = '画面实时更新中。';
    }
  } catch (error) {
    if (run !== epoch || client !== usb) return;
    screenFailures = Math.min(screenFailures + 1, 5);
    if (screenRequiresChecksum && (error?.message === 'invalid' || error?.message === 'locked' ||
        error?.message === 'disconnected' || (screenFailures >= 3 && error?.message !== 'screen_unavailable'))) {
      void disconnect(screenAutoConnect ? mirrorReconnect : mirrorReauthorize);
      return;
    }
    if (screenFailures >= 3) {
      discardScreenImage();
      ui.screen.textContent = '暂时无法读取实时画面，正在重试。';
      return;
    }
    ui.screen.textContent = error?.message === 'screen_unavailable'
      ? '屏幕画面暂未准备好，正在重试。'
      : error?.message === 'timeout' ? '读取画面超时，正在重试。'
        : '读取画面失败，正在重试。';
  } finally {
    if (usbBackground === currentFrame) usbBackground = null;
    settle();
    if (run === epoch && client === usb) {
      setControls();
      scheduleScreen(screenFailures ? Math.min(1000 * (2 ** (screenFailures - 1)), 16000) : 1000);
    }
  }
}

function connectorKind(connector) {
  if (connector.kind !== 'wecom') return 'MCP';
  return '企业微信' + (Number.isInteger(connector.chatCount) ? ` · ${connector.chatCount} 个聊天` : '');
}

function clearConnectorTools() {
  connectorToolOffset = 0;
  ui.connectorTools.hidden = true;
  ui.connectorToolsMore.hidden = true;
  ui.connectorToolNames.replaceChildren();
}

async function readConnectorTools(offset) {
  const key = selectedConnector?.key;
  if (!usb || busy || !connectorToolsSupported || !key) return;
  const client = usb, run = epoch;
  const current = () => run === epoch && client === usb && selectedConnector?.key === key;
  if (!offset) clearConnectorTools();
  busy = true;
  ui.connectorTools.hidden = false;
  setControls();
  message(ui.connectorToolsStatus, '机器人正在读取工具目录…');
  try {
    if (usbBackground) await usbBackground;
    if (!current()) return;
    const page = await client.request('connector_tools', { session, key, offset }, 24000);
    if (!current()) return;
    const total = count(page?.total), next = count(page?.nextOffset), bytes = count(page?.catalogBytes);
    if (!Array.isArray(page?.tools) || page.tools.length > 20 || total === null || total > 4096 ||
        next !== (offset + page.tools.length < total ? offset + page.tools.length : 0) ||
        offset + page.tools.length > total || (next && next <= offset) ||
        page.tools.some(tool => typeof tool !== 'string' || !/^[A-Za-z0-9_.-]{1,128}$/.test(tool))) throw new UsbError('invalid');
    for (const tool of page.tools) {
      const item = document.createElement('li');
      item.textContent = tool;
      ui.connectorToolNames.append(item);
    }
    connectorToolOffset = next;
    ui.connectorToolsMore.hidden = !next;
    const measured = bytes ? ' · 目录大小 ' + size(bytes) : '';
    message(ui.connectorToolsStatus, total ? `已显示 ${offset + page.tools.length} / ${total} 个工具${measured}` : '该连接器没有提供工具。');
  } catch {
    if (!current()) return;
    message(ui.connectorToolsStatus, '工具目录未读到。请检查机器人 Wi-Fi 和服务授权，再点「查看工具」。', 'warning');
  } finally {
    if (run === epoch && client === usb) { busy = false; setControls(); if (screenSupported) scheduleScreen(0); }
  }
}

function showConnectorDetail(connector) {
  if (selectedConnector?.name !== connector?.name || !connector) closeConnectorConfirm();
  if (selectedConnector?.key !== connector?.key || !connector?.key) clearConnectorTools();
  selectedConnector = connector;
  ui.connectorDetail.hidden = !connector;
  ui.connectorDetailName.textContent = connector?.displayName || connector?.name || '';
  ui.connectorDetailText.textContent = connector
    ? [connectorKind(connector), connector.host, connector.authSet ? '已配置认证' : ''].filter(Boolean).join(' · ')
    : '';
  ui.connectorDelete.hidden = !connector || connector.kind === 'wecom';
  ui.connectorToolsRead.hidden = !connectorToolsSupported || !connector?.key;
}

function renderSaved() {
  const connectors = state
    ? [...state.servers, ...(inventory?.connectors.filter(item => item.kind === 'wecom') ?? [])]
    : inventory?.connectors;
  ui.list.replaceChildren();
  ui.empty.hidden = Boolean(connectors?.length);
  ui.connectorCount.hidden = !connectors;
  ui.connectorCount.textContent = connectors ? `已保存 ${connectors.length} 个` : '';
  if (connectors) {
    message(ui.empty, state ? '机器人上还没有 MCP 连接器。' : '机器人上还没有保存连接器。');
  } else if (inventoryFailed) {
    message(ui.empty, '读取失败。请点「重新读取设备」。', 'warning');
  } else if (directSupported) {
    message(ui.empty, '连接器状态待核对。请点「重新读取设备」。', 'warning');
  } else if (inventorySupported) {
    message(ui.empty, '正在读取机身连接器…');
  } else {
    message(ui.empty, usb ? '当前连接仅支持屏幕镜像，暂不能读取连接器。' : '连接机器人后读取已保存的连接器。');
  }
  const tiles = [];
  let selected = null;
  for (const connector of connectors ?? []) {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiet connector-button';
    button.setAttribute('aria-controls', 'connector-detail');
    const name = document.createElement('strong');
    name.textContent = connector.displayName || connector.name;
    const kind = document.createElement('span');
    kind.textContent = connectorKind(connector);
    const tools = document.createElement('span');
    tools.textContent = Number.isInteger(connector.toolsCount) ? String(connector.toolsCount) : '—';
    const status = document.createElement('span');
    status.textContent = '已保存';
    const action = document.createElement('span');
    action.textContent = '管理';
    const isSelected = !selected && (connector.key || connector.name) === (selectedConnector?.key || selectedConnector?.name) &&
      (connector.kind === 'wecom') === (selectedConnector.kind === 'wecom');
    if (isSelected) selected = connector;
    button.setAttribute('aria-expanded', String(isSelected));
    button.append(name, kind, tools, status, action);
    button.addEventListener('click', () => {
      if (connector.kind === 'wecom') {
        for (const tile of tiles) tile.setAttribute('aria-expanded', 'false');
        showConnectorDetail(null);
        selectControlTab(activeControlTab === 'wecom' ? 'mcp' : 'wecom');
        return;
      }
      const open = selectedConnector !== connector;
      for (const tile of tiles) tile.setAttribute('aria-expanded', String(open && tile === button));
      showConnectorDetail(open ? connector : null);
    });
    tiles.push(button);
    row.append(button);
    ui.list.append(row);
  }
  showConnectorDetail(selected);
}

function plainText(value, maxLength) {
  return typeof value === 'string' && value.length > 0 && value.length <= maxLength && !/[\u0000-\u001f\u007f\uFFFD]/.test(value);
}

function updateWifiCurrent(wifi) {
  wifiConnected = wifi.connected;
  if (!wifi.connected && !canScanWifi()) {
    ui.wifiResults.replaceChildren();
    ui.wifiResults.hidden = true;
    message(ui.wifiStatus, '');
  }
  message(ui.wifiCurrent, wifi.connected
    ? [wifi.ssid ? `已连接「${wifi.ssid}」` : 'Wi‑Fi 已连接', wifi.ip].filter(Boolean).join(' · ')
    : wifiSupported ? '机器人当前未连接 Wi‑Fi，可展开「更换 Wi-Fi」。'
      : setupByUsbRequest ? '机器人当前未连接 Wi‑Fi。点「开始配置」后可在这里连接。'
        : setupAccessSupported ? '机器人当前未连接 Wi‑Fi。允许网页配置后可在这里连接。'
      : '机器人当前未连接 Wi‑Fi，请先在机身「Wi-Fi 设置」配网。', wifi.connected ? 'ok' : 'warning');
}

async function readInventory(client, run) {
  try {
    const result = await client.request('inventory', { session });
    if (run !== epoch || client !== usb) return;
    if (!Array.isArray(result?.connectors) || result.connectors.length > 40 ||
        typeof result.wifi?.connected !== 'boolean') throw new UsbError('invalid');
    inventory = {
      runningMode: result.runningMode,
      connectors: result.connectors.map(connector => {
        if (!['mcp', 'wecom'].includes(connector?.kind) || !plainText(connector.name, 96)) throw new UsbError('invalid');
        return {
          kind: connector.kind,
          name: connector.name,
          key: connector.kind === 'mcp' && typeof connector.key === 'string' && /^[A-Za-z0-9_-]{1,24}$/.test(connector.key) ? connector.key : '',
          host: typeof connector.host === 'string' && /^[a-zA-Z0-9.:[\]-]{1,253}$/.test(connector.host) ? connector.host : '',
          chatCount: Number.isInteger(connector.chatCount) && connector.chatCount >= 0 && connector.chatCount <= 64 ? connector.chatCount : null,
        };
      }),
    };
    inventoryFailed = false;
    const wifi = result.wifi;
    wifiSignal = Number.isInteger(wifi.rssiDbm) && wifi.rssiDbm < 0 && wifi.rssiDbm >= -127 ? wifi.rssiDbm : null;
    updateWifiCurrent({ connected: wifi.connected, ssid: plainText(wifi.ssid, 32) ? wifi.ssid : '',
      ip: typeof wifi.ip === 'string' && /^\d{1,3}(?:\.\d{1,3}){3}$/.test(wifi.ip) ? wifi.ip : '' });
    ui.mode.textContent = result.runningMode === 'direct' ? '机器人直连' : result.runningMode === 'gateway' ? '电脑网关' : '尚未确认';
  } catch {
    if (run !== epoch || client !== usb) return;
    inventory = null;
    inventoryFailed = true;
    wifiConnected = null;
    wifiSignal = null;
    ui.mode.textContent = '尚未读取';
    message(ui.wifiCurrent, '当前 Wi‑Fi 状态未读到，可点击「重新读取设备」。', 'warning');
  }
  renderSaved();
}

function readSnapshot(data) {
  if (typeof data?.revision !== 'string' || !/^[a-f0-9]{64}$/.test(data.revision) ||
      typeof data.enabled !== 'boolean' ||
      !Array.isArray(data.servers) || data.servers.length > 64) throw new UsbError('invalid');
  const servers = data.servers.map(server => {
    if (typeof server?.name !== 'string' || !/^[a-zA-Z0-9_-]{1,24}$/.test(server.name) ||
        typeof server.host !== 'string' ||
        !/^[a-zA-Z0-9.:[\]-]{1,253}$/.test(server.host) || typeof server.authSet !== 'boolean') {
      throw new UsbError('invalid');
    }
    let host;
    try { host = new URL('https://' + server.host).host; } catch { throw new UsbError('invalid'); }
    return { name: server.name, key: server.name, host, authSet: server.authSet };
  });
  return { revision: data.revision, enabled: data.enabled, servers };
}

async function disconnect(text = 'USB 已断开。可重新插线或点击「连接并配置机器人」。', tone = '') {
  const client = usb;
  const closeSession = screenRequiresChecksum && session ? session : '';
  const unconfirmed = writing;
  ++epoch;
  usb = null;
  session = '';
  state = null;
  inventory = null;
  inventorySupported = false;
  connectorToolsSupported = false;
  inventoryFailed = false;
  diagnosticsSupported = false;
  storageSupported = false;
  wifiSignal = null;
  showDiagnostics();
  message(ui.diagnosticsStatus, '连接机器人后检查机身读数。');
  clearStorage();
  busy = false;
  writing = false;
  usbBackground = null;
  clearTimeout(setupAccessTimer);
  setupAccessTimer = null;
  wifiSupported = false;
  wifiScanSupported = false;
  wifiScanOffline = false;
  wifiConnected = null;
  directSupported = false;
  setupAccessSupported = false;
  setupUntilDisconnect = false;
  setupByUsbRequest = false;
  wecomSupported = false;
  clearWecomSetup();
  pendingWrites = [];
  syncingWrites = false;
  renderPending();
  hiddenSince = null;
  clearWifi();
  ui.connectorManual.open = false;
  closeDrawer(false);
  closeConnectorConfirm();
  toast('');
  ui.wifiEditor.open = false;
  ui.capabilities.textContent = '';
  ui.next.textContent = '';
  message(ui.setupAccessStatus, '');
  message(ui.wifiStatus, '');
  message(ui.wifiCurrent, '连接机器人后读取 Wi‑Fi 状态。');
  clearScreen();
  if (text === mirrorReauthorize || text === mirrorReconnect) ui.screen.textContent = text;
  clearDraft();
  ui.facts.hidden = true;
  ui.version.textContent = '—';
  ui.mode.textContent = '尚未读取';
  renderFirmwareStatus();
  renderSaved();
  message(ui.connection, text, tone);
  if (unconfirmed) {
    message(ui.connection, text + ' 本次写入待核对，请重新连接并读取机身配置。', 'warning');
  } else {
    message(ui.feedback, '');
    message(ui.connectorDeleteStatus, '');
  }
  if (client) {
    // Preserve the user's ability to reconnect only after the old port is released.
    closingPromise = (closeSession ? client.closeGracefully(closeSession) : client.close())
      .catch(() => {}).finally(() => { closingPromise = null; setControls(); });
  }
  setControls();
  await closingPromise;
}

async function readCurrent(client, run) {
  const snapshot = readSnapshot(await client.request('read', { session }));
  if (run !== epoch) return;
  useMcpSnapshot(snapshot);
  tested = false;
  renderSaved();
}

function useMcpSnapshot(snapshot) {
  if (state?.revision !== snapshot.revision) clearConnectorTools();
  if (inventory) for (const server of snapshot.servers) {
    const saved = inventory.connectors.find(item => item.kind === 'mcp' && item.key === server.key);
    if (saved) server.displayName = saved.displayName || saved.name;
  }
  state = snapshot;
  ui.mode.textContent = snapshot.enabled ? '机器人直连' : (inventory?.runningMode === 'gateway' ? '电脑网关' : '直连未启用');
  if (inventory) inventory.connectors = [...snapshot.servers.map(server => ({ ...server, kind: 'mcp' })),
    ...inventory.connectors.filter(item => item.kind === 'wecom')];
}

function updateCapabilities() {
  ui.capabilities.textContent = [screenSupported && '实时屏幕',
    directSupported ? '配置连接器' : inventorySupported && '查看连接器',
    wifiSupported ? '设置 Wi-Fi' : wifiScanSupported && !setupAccessSupported && '搜索 Wi-Fi'].filter(Boolean).join(' · ');
  ui.next.textContent = setupAccessSupported ? ''
    : directSupported ? '在连接器模块点「新增 MCP」，或选择已有的 MCP 进行管理。'
      : inventorySupported ? '可查看已保存的配置。换网请在机身操作，修改连接器请用本地工作台。'
        : '本次连接可看实时屏幕。查看机身配置需要支持设备读取的固件。';
}

function clearMcpSetup() {
  directSupported = false;
  state = null;
  clearDraft();
  clearWecomSetup();
  ui.connectorManual.open = false;
  message(ui.feedback, '');
}

function clearWifiSetup() {
  wifiSupported = false;
  ui.wifiPassword.value = '';
  ui.wifiEditor.open = false;
  message(ui.wifiStatus, '');
}

function revokeSetup(status) {
  pendingWrites = [];
  renderPending();
  closeConnectorConfirm();
  clearTimeout(setupAccessTimer);
  setupAccessTimer = null;
  clearMcpSetup();
  clearWifiSetup();
  clearStorage();
  updateCapabilities();
  renderSaved();
  if (wifiConnected === false) updateWifiCurrent({ connected: false });
  const hint = setupByUsbRequest
    ? status.replace(allowSetup, setupHint()).replace('请重新检查授权。', '请重新点「开始配置」。')
    : status;
  message(ui.setupAccessStatus, hint, 'warning');
}

function validSetupGrant(grant) {
  return typeof grant?.wifiSetup === 'boolean' && typeof grant.mcpSetup === 'boolean';
}

function observeSetupGrant(grant) {
  const mcpEnded = directSupported && !grant.mcpSetup;
  const wifiEnded = wifiSupported && !grant.wifiSetup;
  if (!mcpEnded && !wifiEnded) return;
  if ((!directSupported || mcpEnded) && (!wifiSupported || wifiEnded)) {
    revokeSetup(setupExpired);
    return;
  }
  if (mcpEnded) clearMcpSetup();
  if (wifiEnded) clearWifiSetup();
  pendingWrites = pendingWrites.filter(item => !(mcpEnded && (item.key.startsWith('mcp:') || item.key.startsWith('wecom:'))) && !(wifiEnded && item.key === 'wifi'));
  renderPending();
  updateCapabilities();
  renderSaved();
  if (wifiConnected === false) updateWifiCurrent({ connected: false });
  message(ui.setupAccessStatus, (mcpEnded ? '连接器' : 'Wi‑Fi') + '配置授权已结束。' + setupHint(), 'warning');
}

function scheduleSetupAccess(delay = setupAccessPollMs) {
  clearTimeout(setupAccessTimer);
  setupAccessTimer = null;
  if (!usb || !session || !setupAccessSupported || (!directSupported && !wifiSupported)) return;
  const run = epoch;
  setupAccessTimer = setTimeout(() => {
    if (run !== epoch) return;
    setupAccessTimer = null;
    if (busy || usbBackground) { scheduleSetupAccess(1000); return; }
    void pollSetupAccess();
  }, delay);
}

async function pollSetupAccess() {
  const client = usb, run = epoch;
  const current = () => run === epoch && client === usb;
  const operation = client.request('access', { session }, 1500).then(grant => {
    if (!current()) return;
    if (validSetupGrant(grant)) observeSetupGrant(grant);
    else revokeSetup(setupUnverified);
  }, error => {
    if (current()) revokeSetup(error?.message === 'locked' ? setupExpired : setupUnverified);
  });
  usbBackground = operation;
  try {
    await operation;
  } finally {
    if (usbBackground === operation) usbBackground = null;
    if (current()) { setControls(); scheduleSetupAccess(); }
  }
}

async function checkSetupAccess() {
  if (!usb || !session || !setupAccessSupported || busy) return;
  const client = usb, run = epoch;
  busy = true;
  setControls();
  message(ui.setupAccessStatus, setupByUsbRequest ? '正在准备本次配置…' : '正在检查机身授权…');
  try {
    if (usbBackground) await usbBackground;
    if (run !== epoch || client !== usb) return;
    const grant = await client.request(setupByUsbRequest ? 'begin_setup' : 'access', { session });
    if (run !== epoch || client !== usb) return;
    if (!validSetupGrant(grant)) throw new UsbError('invalid');
    if (!grant.wifiSetup && !grant.mcpSetup) {
      revokeSetup('当前未授权。' + allowSetup);
      return;
    }
    if (!grant.wifiSetup) clearWifiSetup();
    if (!grant.mcpSetup) clearMcpSetup();
    wifiSupported = grant.wifiSetup;
    directSupported = grant.mcpSetup;
    if (ui.tfBrowser.hidden || !canReadStorage()) clearStorage();
    let mcpReadFailed = false;
    if (directSupported) {
      try { await readCurrent(client, run); }
      catch (error) {
        if (run !== epoch || client !== usb) return;
        if (error?.message === 'locked') throw error;
        state = null;
        mcpReadFailed = true;
      }
    }
    if (run !== epoch || client !== usb) return;
    updateCapabilities();
    renderSaved();
    if (wifiConnected === false) updateWifiCurrent({ connected: false });
    const available = [wifiSupported && '搜索或更换 Wi‑Fi', directSupported && '配置连接器'].filter(Boolean).join('，也可');
    const duration = setupUntilDisconnect ? '断开 USB 后自动撤销，也可在机身关闭。' : '当前固件的授权有效期为 3 分钟。';
    message(ui.setupAccessStatus, setupByUsbRequest
      ? '现在可以配置机器人。断开 USB 后自动结束。'
      : `机身已授权，可${available}。${duration}`, setupByUsbRequest ? '' : 'ok');
    message(ui.wifiStatus, wifiSupported && wifiScanSupported ? scanInterruption : '');
    message(ui.feedback, mcpReadFailed ? '连接器配置暂未读到，请点「重新读取设备」。' : '', mcpReadFailed ? 'warning' : '');
    scheduleSetupAccess();
  } catch (error) {
    if (run !== epoch || client !== usb) return;
    revokeSetup(error?.message === 'locked' ? setupExpired : setupUnverified);
  } finally {
    if (run === epoch && client === usb) {
      busy = false;
      setControls();
      if (activeControlTab === 'wecom' && wecomSupported && directSupported && !wecomSnapshot) {
        await updateWecom('wecom_status');
      }
      if (run === epoch && screenSupported) scheduleScreen(0);
    }
  }
}

async function readUsbInfo(client) {
  try {
    return await client.request('info', {});
  } catch (error) {
    if (error?.message !== 'timeout') throw error;
    return await client.request('info', {});
  }
}

async function connect({ interactive = true, firstLoad = false, choosePort = false } = {}) {
  if (currentWorkspace === 'firmware' || busy || usb || closingPromise || (!interactive && document.hidden)) return;
  const run = ++epoch;
  busy = true;
  setControls();
  if (interactive) message(ui.connection, '正在等待 USB 设备…');
  let client;
  let openingPort = false;
  let infoReceived = false;
  try {
    const known = choosePort ? [] : (await navigator.serial.getPorts()).filter(port => {
      const info = port.getInfo();
      return port.connected !== false && info.usbVendorId === filters[0].usbVendorId &&
        info.usbProductId === filters[0].usbProductId;
    });
    if (run !== epoch || (!interactive && (known.length !== 1 || document.hidden))) return;
    const port = known.length === 1 ? known[0] : await navigator.serial.requestPort({ filters });
    if (run !== epoch) return;
    message(ui.connection, '已找到 USB 设备，正在连接机器人…');
    openingPort = true;
    client = await openRobotUsb(port, () => {
      if (usb?.port === port) void disconnect(usbLost, 'warning');
    });
    if (run !== epoch) { await client.close(); return; }
    openingPort = false;
    canReselectUsb = false;
    usb = client;
    const info = await readUsbInfo(client);
    if (run !== epoch) return;
    const mirrorOnly = info?.mode === 'mirror' && info.screenMirror === true;
    if (info?.protocol !== 1 || (info.mode !== 'direct' && !mirrorOnly) || typeof info.session !== 'string' ||
        !/^[a-f0-9]{16}$/.test(info.session) || typeof info.firmware !== 'string' ||
        !/^[a-zA-Z0-9.+_-]{1,48}$/.test(info.firmware)) {
      throw new UsbError('unsupported');
    }
    infoReceived = true;
    session = info.session;
    directSupported = !mirrorOnly;
    if (!mirrorOnly) await readCurrent(client, run);
    if (run !== epoch) return;
    ui.version.textContent = info.firmware;
    if (mirrorOnly) ui.mode.textContent = '尚未读取';
    ui.facts.hidden = false;
    renderFirmwareStatus();
    screenSupported = info.screenMirror === true;
    screenRequiresChecksum = mirrorOnly;
    screenAutoConnect = mirrorOnly && info.autoMirror === true;
    wifiSupported = !mirrorOnly && info.wifiSetup === true;
    wifiScanSupported = info.wifiScan === true || wifiSupported;
    wifiScanOffline = wifiScanSupported && info.wifiScanOffline === true;
    setupAccessSupported = mirrorOnly && info.setupAccess === true;
    setupUntilDisconnect = setupAccessSupported && info.setupUntilDisconnect === true;
    setupByUsbRequest = setupUntilDisconnect && info.setupByUsbRequest === true;
    wecomSupported = setupAccessSupported && info.wecomSetup === true;
    inventorySupported = mirrorOnly && info.inventory === true;
    diagnosticsSupported = mirrorOnly && info.deviceDiagnostics === true;
    storageSupported = setupAccessSupported && info.tfInspection === true;
    clearStorage();
    connectorToolsSupported = inventorySupported && info.connectorTools === true;
    message(ui.diagnosticsStatus, diagnosticsSupported ? '点击「读取机身数据」查看内存、存储和电量。' : '可核对 USB 连接。更多机身读数可在本机工作台查看。');
    updateCapabilities();
    if (setupAccessSupported) message(ui.setupAccessStatus, setupHint());
    message(ui.wifiCurrent, inventorySupported ? '正在读取当前 Wi‑Fi…' : '当前连接暂不能读取机身 Wi‑Fi，可在机器人「Wi‑Fi 设置」查看。');
    message(ui.wifiStatus, wifiSupported ? '可以搜索附近网络，也可以手动填写。' : '');
    ui.screen.textContent = screenSupported
      ? '已连接，正在读取机器人画面…'
      : '当前固件尚不支持 USB 实时镜像。更新到支持版本后，这里会自动显示。';
    message(ui.connection, mirrorOnly && !inventorySupported ? '机器人已连接，屏幕镜像可用。' : '机器人已通过 USB 连接。', 'ok');
    message(ui.feedback, directSupported ? '粘贴服务方配置后，先测试直连。' : '');
    renderSaved();
    if (inventorySupported) await readInventory(client, run);
    if (screenSupported) scheduleScreen(0);
  } catch (error) {
    if (run !== epoch) return;
    if (error.name === 'NotFoundError' && !openingPort) {
      await disconnect('没有选择 USB 设备。', 'warning');
      return;
    }
    let hint = '未能建立 USB 会话。请重新连接机器人。';
    if (error.message === 'timeout') {
      hint = infoReceived
        ? '机器人已回应，但读取连接器配置超时。请重新连接后再读取。'
        : '电脑已打开 USB 端口，但机器人没有回应。请等机身主页稳定，关闭其他正在占用 USB 的页面或程序后重试。若点「开启镜像」会白屏或返回主页，请停止反复开启并检查固件。';
    } else if (error.message === 'locked') {
      hint = '机器人已回应，但当前 USB 会话不可用。请关闭其他设备连接页面后重试。若旧版机身开启镜像时白屏或返回主页，请先检查固件。';
    } else if (error.message === 'unsupported') {
      hint = 'USB 有回应，但当前固件的 USB 功能与工作台不兼容。请核对机身固件版本。';
    } else if (error.message === 'disconnected') {
      hint = usbLost;
    } else if (openingPort) {
      canReselectUsb = true;
      hint = '浏览器找到了机器人，但打不开 USB 端口。请关闭连接同一台机器人的其他工作台标签、串口工具或烧录工具，再点「重新选择 USB 设备」。仍连不上时，重新插拔数据线后再试。';
    } else if (error.name === 'SecurityError' || error.name === 'NotAllowedError') {
      hint = '浏览器未允许此页面访问 USB。请用电脑上的 Chrome 或 Edge 直接打开知夏工作台，再点「连接 USB」。';
    }
    await disconnect(hint, firstLoad ? '' : 'error');
  } finally {
    if (run === epoch) {
      busy = false;
      if (interactive && setupByUsbRequest && session) await checkSetupAccess();
      else {
        setControls();
        if (screenSupported) scheduleScreen(0);
      }
    }
  }
}

function clearWifi() {
  ui.wifiSsid.value = '';
  ui.wifiPassword.value = '';
  const option = document.createElement('option');
  option.value = '';
  option.textContent = '选择网络，或直接填写名称';
  ui.wifiList.replaceChildren(option);
  ui.wifiList.value = '';
  ui.wifiResults.replaceChildren();
  ui.wifiResults.hidden = true;
}

async function scanWifi() {
  if (!usb || !canScanWifi() || busy) return;
  const client = usb, run = epoch;
  busy = true;
  setControls();
  ui.wifiResults.replaceChildren();
  ui.wifiResults.hidden = true;
  message(ui.wifiStatus, setupAccessSupported ? '机器人正在搜索附近网络。' + scanInterruption : '机器人正在搜索附近网络…');
  try {
    if (usbBackground) await usbBackground;
    if (run !== epoch || client !== usb || !canScanWifi()) return;
    const result = await client.request('wifi_scan', { session }, 25000);
    if (run !== epoch || client !== usb) return;
    if (!Array.isArray(result?.networks) || result.networks.length > 100) throw new UsbError('invalid');
    const seen = new Set();
    const networks = [];
    for (const network of result.networks) {
      if (typeof network?.ssid !== 'string' || !network.ssid || new TextEncoder().encode(network.ssid).length > 32 ||
          /[\u0000-\u001f\u007f]/.test(network.ssid) || !Number.isInteger(network.rssi) ||
          network.rssi < -127 || network.rssi > 0 || typeof network.secured !== 'boolean') throw new UsbError('invalid');
      if (seen.has(network.ssid)) continue;
      seen.add(network.ssid);
      networks.push(network);
    }
    const label = network => `${network.ssid} · ${network.rssi} dBm · ${network.secured ? '需密码' : '开放'}`;
    if (wifiSupported) {
      const prompt = document.createElement('option');
      prompt.value = '';
      prompt.textContent = '选择网络，或直接填写名称';
      const options = networks.map(network => {
        const option = document.createElement('option');
        option.value = network.ssid;
        option.textContent = label(network);
        return option;
      });
      ui.wifiList.replaceChildren(prompt, ...options);
      ui.wifiList.value = '';
    } else {
      ui.wifiResults.replaceChildren(...networks.map(network => {
        const item = document.createElement('li');
        item.textContent = label(network);
        return item;
      }));
      ui.wifiResults.hidden = !networks.length;
    }
    message(ui.wifiStatus, networks.length
      ? `机器人找到 ${networks.length} 个 Wi‑Fi。${wifiSupported ? '请选择网络。' : '需要换网时，请在机身操作。'}`
      : '这次没有搜到附近网络。可重新搜索，也可在机身「Wi-Fi 设置」查看。', networks.length ? '' : 'warning');
  } catch (error) {
    if (run !== epoch || client !== usb) return;
    if (setupAccessSupported && error?.message === 'locked') revokeSetup(setupExpired);
    const hint = error?.message === 'locked' && setupAccessSupported ? '搜索未完成。' + restartSetupHint()
      : error?.message === 'busy' ? '机器人正在使用网络，请稍等再搜索。'
        : wifiSupported ? '搜索未完成，请重试或手动填写网络名称。'
          : '机器人暂时无法搜索。可稍后重试，或在机身「Wi‑Fi 设置」搜索。';
    message(ui.wifiStatus, hint, 'warning');
  } finally {
    if (run === epoch && client === usb) { busy = false; setControls(); if (screenSupported) scheduleScreen(0); }
  }
}

async function connectWifi(ssid, password) {
  if (!usb || !wifiSupported || busy) return false;
  const encoder = new TextEncoder();
  if (!ssid || encoder.encode(ssid).length > 32 || /[\u0000-\u001f\u007f]/.test(ssid) ||
      encoder.encode(password).length > 64 || /[\u0000-\u001f\u007f]/.test(password)) {
    message(ui.wifiStatus, '请检查网络名称和密码。网络名称最多 32 字节，密码最多 64 字节。', 'warning');
    return false;
  }
  const client = usb, run = epoch;
  busy = true;
  setControls();
  message(ui.wifiStatus, '机器人正在连接 Wi-Fi，请稍等…');
  try {
    if (usbBackground) await usbBackground;
    if (run !== epoch || client !== usb || !wifiSupported) return false;
    const reply = client.request('wifi_connect', { session, ssid, password }, 45000);
    password = '';
    const result = await reply;
    if (run !== epoch || client !== usb) return false;
    if (result?.connected !== true || result.ssid !== ssid || typeof result.ip !== 'string' || !/^\d{1,3}(?:\.\d{1,3}){3}$/.test(result.ip)) throw new UsbError('unconfirmed');
    updateWifiCurrent(result);
    message(ui.wifiStatus, '');
    toast('机器人已连接 Wi-Fi。');
    return true;
  } catch (error) {
    if (run !== epoch || client !== usb) return false;
    if (setupAccessSupported && error?.message === 'locked') revokeSetup(setupExpired);
    const hint = error?.message === 'locked' && setupAccessSupported
      ? '连接未完成。' + restartSetupHint() + '然后重新输入密码。'
      : ['timeout', 'unconfirmed'].includes(error?.message) ? (inventorySupported
        ? '连接结果暂未确认，请先重新读取设备状态。' : '连接结果暂未确认，请先在机身查看网络连接。')
        : error?.message === 'busy' ? '机器人正在使用网络，请稍等后重新输入密码。'
          : '连接未完成，请检查网络名称和密码后重试。';
    message(ui.wifiStatus, hint, 'warning');
    return false;
  } finally {
    password = '';
    if (run === epoch && client === usb) { busy = false; setControls(); if (screenSupported) scheduleScreen(0); }
  }
}

function preview(source = ui.input.value) {
  if (draft) {
    draft.authValue = '';
    draft.url = '';
  }
  draft = null;
  tested = false;
  ui.draft.textContent = '';
  ui.draft.hidden = true;
  if (source.trim()) {
    try {
      const imported = parseDirectMcpImport(source);
      if (new TextEncoder().encode(imported.url).length > 512 || /[?@#\\]/.test(imported.url)) {
        throw new Error('服务地址须在 512 字节以内，并使用服务方单独提供的认证字段。');
      }
      const preview = summarizeDirectConnector(imported);
      draft = imported;
      ui.input.value = '';
      ui.draft.textContent = preview.name + ' · ' + preview.host +
        (preview.headerCredentialPresent ? ' · 认证字段已隐藏' : '');
      ui.draft.hidden = false;
      message(ui.feedback, '已读取配置，可以用机器人测试。');
    } catch (error) {
      message(ui.feedback, error.message, 'warning');
    }
  } else {
    message(ui.feedback, '录入配置后，先测试直连。');
  }
  clearTimeout(draftTimer);
  if (draft || ui.input.value || manualMcpFields.some(field => field.value)) {
    draftTimer = setTimeout(() => {
      clearDraft();
      setControls();
      message(ui.feedback, '配置输入已超时清空，请重新录入。');
    }, 5 * 60 * 1000);
  }
  setControls();
}

function previewManualMcp() {
  if (busy || !directSupported || !state) return;
  const name = ui.mcpName.value.trim();
  const url = ui.mcpUrl.value.trim();
  const header = ui.mcpHeader.value.trim() || 'Authorization';
  const secret = ui.mcpSecret.value;
  if (ui.mcpHeader.value.trim() && !secret) {
    message(ui.feedback, '填写了认证请求头，请补充认证值，或清空请求头。', 'warning');
    return;
  }
  preview(JSON.stringify({ mcpServers: { [name]: { url, headers: secret ? { [header]: secret } : {} } } }));
  if (draft) {
    for (const field of manualMcpFields) field.value = '';
    ui.connectorManual.open = false;
  }
}

async function testConnection() {
  if (busy || !directSupported || !draft || !state) return;
  const run = epoch;
  const testedDraft = draft;
  busy = true;
  tested = false;
  setControls();
  message(ui.feedback, '机器人正在通过自己的 Wi‑Fi 测试连接…');
  try {
    if (usbBackground) await usbBackground;
    if (run !== epoch || !directSupported || draft !== testedDraft) return;
    const result = await usb.request('test', { session, connector: testedDraft }, 25000);
    if (run !== epoch || draft !== testedDraft) return;
    if (!Number.isInteger(result?.toolsCount) || result.toolsCount < 1 || result.toolsCount > 65535) {
      throw new UsbError('empty');
    }
    tested = true;
    message(ui.feedback, '机器人已找到 ' + result.toolsCount + ' 个工具，可以写入。', 'ok');
  } catch (error) {
    if (run !== epoch) return;
    if (setupAccessSupported && error?.message === 'locked') revokeSetup(setupExpired);
    message(ui.feedback, setupAccessSupported && error?.message === 'locked'
      ? restartSetupHint() + '然后重新粘贴并测试。' : errorMessage(error), 'warning');
  } finally {
    if (run === epoch) { busy = false; setControls(); if (screenSupported) scheduleScreen(0); }
  }
}

async function refresh() {
  if (busy || !usb || !session || (!directSupported && !inventorySupported)) return;
  const run = epoch;
  busy = true;
  setControls();
  message(ui.connection, '正在重新读取机身状态…');
  try {
    if (usbBackground) await usbBackground;
    if (run !== epoch) return;
    if (inventorySupported) await readInventory(usb, run);
    if (run !== epoch) return;
    if (directSupported) await readCurrent(usb, run);
    if (run === epoch) {
      message(ui.connection, inventoryFailed ? 'USB 已连接，部分设备状态未读到。' : '机器人已通过 USB 连接。', inventoryFailed ? 'warning' : 'ok');
      if (!inventoryFailed) toast('设备状态已更新。');
    }
  } catch (error) {
    if (run !== epoch) return;
    if (setupAccessSupported && error?.message === 'locked') {
      revokeSetup(setupExpired);
      message(ui.connection, '设备仍已连接，配置授权已结束。', 'warning');
    } else message(ui.connection, errorMessage(error), 'warning');
  } finally {
    if (run === epoch) { busy = false; setControls(); if (screenSupported) scheduleScreen(0); }
  }
}

async function mutate(op, fields, expectedName) {
  if (busy || !directSupported || !state || !usb) return false;
  const run = epoch;
  const expectedHost = op === 'apply' ? new URL(fields.connector.url).host : '';
  const expectedAuthSet = op === 'apply' && Boolean(fields.connector.authValue);
  busy = true;
  writing = true;
  tested = false;
  setControls();
  const status = op === 'remove' ? ui.connectorDeleteStatus : ui.feedback;
  message(status, '正在写入并等待机身回读…');
  try {
    if (usbBackground) await usbBackground;
    if (run !== epoch || !directSupported || !state) return false;
    const snapshot = readSnapshot(await usb.request(op, { session, revision: state.revision, ...fields }, 12000));
    if (run !== epoch) return false;
    const saved = snapshot.servers.find(connector => connector.name === expectedName);
    if (op === 'apply' ? !snapshot.enabled || saved?.host !== expectedHost || saved?.authSet !== expectedAuthSet : saved) {
      throw new UsbError('unconfirmed');
    }
    useMcpSnapshot(snapshot);
    if (op === 'apply' && draft?.name === expectedName) clearDraft();
    renderSaved();
    message(status, '');
    if (op === 'apply' && activeDrawer?.panel === ui.connectorManagement) closeDrawer();
    toast(op === 'apply' ? '连接器已同步，机器人可拔线直连。' : '已从机器人删除连接器。');
    return true;
  } catch (error) {
    if (run !== epoch) return false;
    if (setupAccessSupported && error?.message === 'locked') {
      revokeSetup(setupExpired);
      message(status, '本次未写入。' + restartSetupHint(), 'warning');
    } else if (['timeout', 'disconnected', 'unconfirmed', 'conflict'].includes(error?.message)) {
      state = null;
      ui.mode.textContent = '尚未读取';
      clearDraft();
      renderSaved();
      message(status, '本次写入待核对。请重新读取机身配置，再决定是否重试。', 'warning');
    } else {
      message(status, errorMessage(error), 'warning');
    }
    return false;
  } finally {
    if (run === epoch) { writing = false; busy = false; setControls(); if (screenSupported) scheduleScreen(0); }
  }
}

function connectFromButton(choosePort = false) {
  manualDisconnect = false;
  manuallyClosedPort = null;
  return connect({ choosePort });
}
ui.connect.addEventListener('click', () => void connectFromButton());
ui.usbReselect.addEventListener('click', () => void connectFromButton(true));
ui.disconnect.addEventListener('click', () => {
  if (busy || !usb) return;
  manualDisconnect = true;
  manuallyClosedPort = usb?.port ?? null;
  void disconnect().then(() => toast('已断开机器人 USB。'));
});
ui.setupAccessCheck.addEventListener('click', () => void checkSetupAccess());
ui.wecomAccess.addEventListener('click', () => void checkSetupAccess());
ui.wecomRefresh.addEventListener('click', () => void updateWecom('wecom_status'));
for (const field of [ui.wecomName, ui.wecomAlias, ui.wecomDiscovered, ui.wecomEditName, ui.wecomTargetName]) {
  field.addEventListener('input', setControls);
}
ui.wecomSavedName.addEventListener('click', () => {
  if (!wecomSnapshot?.saved) return;
  ui.wecomEditName.value = wecomSnapshot.botName;
  ui.wecomNameEditor.hidden = !ui.wecomNameEditor.hidden;
  setControls();
});
ui.wecomNameSave.addEventListener('click', () => {
  const name = ui.wecomEditName.value.trim();
  if (!wecomSnapshot?.saved || !name || ui.wecomNameSave.disabled) return;
  stageWecomAccount('botName', name);
  ui.wecomNameEditor.hidden = true;
});
ui.wecomReadAloud.addEventListener('change', () => {
  if (!wecomSnapshot?.saved || ui.wecomReadAloud.disabled) return;
  const enabled = ui.wecomReadAloud.checked;
  stageWecomAccount('readAloud', enabled);
});
ui.wecomTargetSave.addEventListener('click', () => {
  const index = selectedWecomTarget, alias = ui.wecomTargetName.value.trim();
  if (!supportsWecomRename() || ui.wecomTargetSave.disabled || !Number.isInteger(index) || !alias) return;
  stageWrite(`wecom:chat:${index}`, `企微会话 · 改名为「${alias}」`, () => updateWecom('wecom_rename', {
    revision: wecomSnapshot.revision, index, alias,
  }));
  ui.wecomTargetEditor.hidden = true;
});
ui.wecomSave.addEventListener('click', () => {
  if (ui.wecomSave.disabled) return;
  const botId = ui.wecomBotId.value.trim(), secret = ui.wecomSecret.value;
  if (Boolean(botId) !== Boolean(secret) || (!wecomSnapshot.saved && !botId)) {
    message(ui.wecomStatus, '新账号请同时填写 Bot ID 和 Secret。', 'warning');
    return;
  }
  const fields = { revision: wecomSnapshot.revision, botName: ui.wecomName.value.trim(), botId, secret,
    ...(typeof wecomSnapshot.readAloud === 'boolean' ? { readAloud: ui.wecomReadAloud.checked } : {}) };
  ui.wecomBotId.value = ui.wecomSecret.value = '';
  if (wecomSnapshot.saved) {
    stageWecomAccount('botName', fields.botName);
    if (typeof fields.readAloud === 'boolean') stageWecomAccount('readAloud', fields.readAloud);
  } else stageWrite('wecom:create', `企微账号 · 添加「${fields.botName}」并保存 Bot ID / Secret`,
    () => updateWecom('wecom_save', { ...fields, revision: wecomSnapshot.revision }));
});
ui.wecomBind.addEventListener('click', () => {
  if (ui.wecomBind.disabled) return;
  const key = ui.wecomDiscovered.value, alias = ui.wecomAlias.value.trim();
  stageWrite(`wecom:chat:${key}`, `企微会话 · 绑定为「${alias}」`,
    () => updateWecom('wecom_bind', { revision: wecomSnapshot.revision, key, alias }));
});
ui.pendingSync.addEventListener('click', () => void syncPending());
const resizePending = width => document.documentElement.style.setProperty('--pending-width',
  `${Math.max(240, Math.min(Math.min(560, innerWidth * .45), Math.round(width)))}px`);
let resizingPending = false;
ui.pendingResizer.addEventListener('pointerdown', event => {
  if (innerWidth <= 1100) return;
  resizingPending = true;
  ui.pendingResizer.setPointerCapture(event.pointerId);
});
window.addEventListener('pointermove', event => { if (resizingPending) resizePending(innerWidth - event.clientX - 10); });
window.addEventListener('pointerup', () => { resizingPending = false; });
window.addEventListener('pointercancel', () => { resizingPending = false; });
ui.pendingResizer.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  resizePending(ui.pendingPanel.getBoundingClientRect().width + (event.key === 'ArrowLeft' ? 16 : -16));
});
ui.connectorAdd.addEventListener('click', () => {
  selectControlTab('mcp');
  if (activeDrawer?.trigger === ui.connectorAdd) closeDrawer();
  else openConnectorManagement('add');
});
ui.connectorClose.addEventListener('click', () => closeDrawer());
ui.wecomOpen.addEventListener('click', () => selectControlTab('wecom'));
ui.wecomClose.addEventListener('click', () => { selectControlTab('mcp'); ui.wecomOpen.focus?.(); });
for (const [button, tab] of [[ui.tabNetwork, 'network'], [ui.tabMcp, 'mcp'], [ui.tabWecom, 'wecom']])
  button.addEventListener('click', () => selectControlTab(tab));
for (const id of ['screen-resizer', 'connector-resizer', 'wecom-resizer']) {
  const handle = byId(id);
  const resize = x => {
    if (!activeDrawer || window.innerWidth <= 900) return;
    const width = Math.max(360, Math.min(800, window.innerWidth - 520, window.innerWidth - x));
    document.documentElement?.style?.setProperty('--drawer-width', `${width}px`);
  };
  handle.addEventListener('pointerdown', event => {
    if (window.innerWidth <= 900) return;
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove', event => {
    if (handle.hasPointerCapture(event.pointerId)) resize(event.clientX);
  });
  handle.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    const current = activeDrawer?.panel?.getBoundingClientRect?.().width ?? 520;
    resize(window.innerWidth - current + (event.key === 'ArrowLeft' ? -24 : 24));
  });
}
ui.connectorAccess.addEventListener('click', () => {
  if (directSupported) void refresh();
  else void checkSetupAccess();
});
for (const field of manualMcpFields) {
  field.addEventListener('input', () => {
    preview('');
    message(ui.feedback, '手动配置填写完成后，点「读取手动配置」。');
  });
}
ui.mcpPreview.addEventListener('click', previewManualMcp);
ui.diagnosticsRead.addEventListener('click', () => void inspectDevice());
ui.tfRead.addEventListener('click', () => void readStorage('/', 0, true));
ui.tfAccess.addEventListener('click', () => void checkSetupAccess());
ui.tfUp.addEventListener('click', () => void readStorage(storagePath.slice(0, storagePath.lastIndexOf('/')) || '/'));
ui.tfMore.addEventListener('click', () => { if (storageOffset !== null) void readStorage(storagePath, storageOffset); });
ui.input.addEventListener('input', () => preview());
ui.input.addEventListener('paste', event => {
  if (!event.clipboardData) return;
  event.preventDefault();
  ui.input.value = '';
  preview(event.clipboardData.getData('text/plain'));
});
ui.test.addEventListener('click', () => void testConnection());
ui.apply.addEventListener('click', () => {
  if (!tested || !draft) return;
  const connector = { ...draft };
  const action = state?.servers.some(item => item.name === connector.name) ? '更新' : '添加';
  stageWrite(`mcp:${connector.name}`, `MCP · ${action}「${connector.name}」`,
    () => mutate('apply', { connector }, connector.name));
  clearDraft();
  setControls();
});
ui.connectorDelete.addEventListener('click', () => {
  const connector = selectedConnector;
  if (!connector || ui.connectorDelete.hidden || ui.connectorDelete.disabled) return;
  if (!directSupported || !state) {
    openConnectorManagement('delete');
    return;
  }
  if (!ui.connectorConfirm.hidden) { closeConnectorConfirm(true); return; }
  ui.connectorConfirmText.textContent = '删除「' + connector.name + '」后无法撤销。要恢复使用，请重新获取服务方配置并添加。';
  ui.connectorConfirm.hidden = false;
  ui.connectorDelete.setAttribute('aria-expanded', 'true');
  ui.connectorKeep.focus?.();
});
ui.connectorKeep.addEventListener('click', () => closeConnectorConfirm(true));
ui.connectorToolsRead.addEventListener('click', () => void readConnectorTools(0));
ui.connectorToolsMore.addEventListener('click', () => {
  if (connectorToolOffset) void readConnectorTools(connectorToolOffset);
});
ui.connectorRemove.addEventListener('click', () => {
  const connector = selectedConnector;
  if (!connector || ui.connectorConfirm.hidden || ui.connectorRemove.disabled) return;
  closeConnectorConfirm(true);
  stageWrite(`mcp:${connector.name}`, `MCP · 删除「${connector.name}」`,
    () => mutate('remove', { name: connector.name }, connector.name));
});
ui.refresh.addEventListener('click', () => void refresh());
ui.headerRefresh.addEventListener('click', () => void (usb ? refresh() : connectFromButton()));
ui.clear.addEventListener('click', () => {
  clearDraft();
  message(ui.feedback, '');
  setControls();
  toast('已清空 MCP 输入。');
});
ui.screenRefresh.addEventListener('click', () => void refreshScreen(true));
ui.screenExpand.addEventListener('click', () => {
  if (!screenSupported || ui.screenImage.hidden) return;
  if (activeDrawer?.panel === ui.screenDrawer) { closeDrawer(); return; }
  ui.screenDrawer.append(ui.screenStage);
  openDrawer(ui.screenDrawer, ui.screenExpand, ui.screenClose);
});
ui.screenClose.addEventListener('click', () => closeDrawer());
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape' || event.defaultPrevented || event.isComposing) return;
  if (!ui.connectorConfirm.hidden) closeConnectorConfirm(true);
  else if (activeDrawer) closeDrawer();
  else if (activeControlTab === 'wecom') { selectControlTab('mcp'); ui.wecomOpen.focus?.(); }
  else return;
  event.preventDefault();
});
window.addEventListener('hashchange', showWorkspaceView);
ui.homeLink.addEventListener('click', event => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || currentWorkspace !== 'device') return;
  closeDrawer(false);
  closeConnectorConfirm();
});
ui.workspaceDismiss.addEventListener('click', () => {
  ui.workspaceStatus.hidden = true;
  const link = currentWorkspace === 'firmware' ? ui.firmwareViewLink
    : currentWorkspace === 'acceptance' ? ui.acceptanceViewLink : ui.deviceViewLink;
  link.focus?.();
});
ui.wifiScan.addEventListener('click', () => void scanWifi());
ui.wifiList.addEventListener('change', () => { if (ui.wifiList.value) ui.wifiSsid.value = ui.wifiList.value; setControls(); });
ui.wifiSsid.addEventListener('input', setControls);
ui.wifiConnect.addEventListener('click', () => {
  const ssid = ui.wifiSsid.value, password = ui.wifiPassword.value;
  const bytes = new TextEncoder();
  if (!ssid || bytes.encode(ssid).length > 32 || bytes.encode(password).length > 64 ||
      /[\u0000-\u001f\u007f]/.test(ssid + password)) {
    message(ui.wifiStatus, '请检查网络名称和密码。', 'warning');
    return;
  }
  ui.wifiPassword.value = '';
  stageWrite('wifi', `Wi‑Fi · 切换到「${ssid}」`, () => connectWifi(ssid, password));
});
ui.wifiClear.addEventListener('click', () => {
  clearWifi();
  setControls();
  message(ui.wifiStatus, '');
  toast('已清空 Wi-Fi 输入。');
});
navigator.serial?.addEventListener('disconnect', event => {
  const port = event.port ?? event.target;
  if (port === manuallyClosedPort) {
    manualDisconnect = false;
    manuallyClosedPort = null;
  }
  if (port === usb?.port) void disconnect(usbLost, 'warning');
});
navigator.serial?.addEventListener('connect', async () => {
  await closingPromise;
  if (isSecureContext && !manualDisconnect) void connect({ interactive: false });
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    clearTimeout(screenTimer); screenTimer = null;
    if (screenRequiresChecksum && usb) hiddenSince = performance.now();
  } else {
    const expired = hiddenSince !== null && performance.now() - hiddenSince >= 120000;
    hiddenSince = null;
    if (expired && screenRequiresChecksum && usb && !setupUntilDisconnect) {
      if (screenAutoConnect) {
        void disconnect('正在重新连接 USB 镜像…').then(() => connect({ interactive: false }));
      } else {
        void disconnect(mirrorReauthorize);
      }
    }
    else if (screenSupported) scheduleScreen(0);
    else if (!usb && !manualDisconnect && navigator.serial && isSecureContext) void connect({ interactive: false });
  }
});
window.addEventListener('pagehide', () => void disconnect());

if (!usbAvailable) {
  ui.deviceWorkspace.dataset.usbUnavailable = '';
  byId('usb-view-links').hidden = false;
  message(ui.connection, '当前浏览器不支持 USB 配置或刷机。你可以查看固件版本和使用帮助。连接或更新机器人，请在电脑的 Chrome 或 Edge 中打开知夏工作台。', 'warning');
}
setControls();
ui.dashboardActions.append(ui.wecomPanel);
ui.deviceSidebar.append(ui.storageSection, ui.managementSection, ui.connectionSection);
ui.deviceWorkspace.append(ui.pendingPanel);
ui.pendingPanel.append(ui.pendingSync);
selectControlTab('network');
void showWorkspaceView();
if (usbAvailable) void connect({ interactive: false, firstLoad: true });
void loadFirmwareRelease().then(release => {
  appRelease = release;
  firmwareLoaded = true;
  renderFirmwareStatus();
});
