export async function loadFirmwareRelease() {
  const url = new URL('./firmware-release.mjs', import.meta.url);
  url.searchParams.set('check', String(Date.now()));
  try {
    const release = (await import(url.href)).appRelease;
    if (release === null) return null;
    const version = /^\d+\.\d+\.\d+$/;
    if (version.test(release?.from?.version) && version.test(release?.to?.version)) return release;
    return undefined;
  } catch {
    return undefined;
  }
}

export function firmwareSummary(release, installed = '') {
  if (release === undefined) return '暂未获取官网固件版本，可打开「固件更新」重试。';
  if (release?.status !== 'released') return '网站当前没有可安装的公开版本。';
  const latest = release.to.version;
  const label = release.channel === 'preview' ? '已开放测试' : '已发布';
  if (!installed) return `官网${label} ${latest}。连接机器人后会显示可用的更新状态。`;
  if (installed === latest) return '机器人已安装官网最新版本。';
  const routes = firmwareChoices(release, 'released').filter(path => path.from.version === installed);
  if (routes.some(path => path.to.version === latest)) return `可更新至 ${latest}，请打开「固件更新」。`;
  if (routes.length) return '可切换至其他版本，请打开「固件更新」。';
  return `官网${label} ${latest}，当前机身版本需要先核对兼容性。`;
}

export function firmwareChoices(release, allowedStatus) {
  if (!release || release.status !== allowedStatus) return [];
  const included = new Set();
  const candidates = [release, ...(Array.isArray(release.history) ? release.history : [])];
  return candidates.filter(path => {
    const version = /^\d+\.\d+\.\d+$/;
    if (path?.status !== allowedStatus || !version.test(path.from?.version) ||
        !version.test(path.to?.version) || path.from.version === path.to.version) return false;
    const key = path.from.version + '→' + path.to.version;
    if (included.has(key)) return false;
    included.add(key);
    return true;
  });
}

export function firmwareVersions(choices) {
  const targets = new Map();
  for (const choice of choices) {
    const version = choice.to.version;
    if (!targets.has(version)) targets.set(version, []);
    targets.get(version).push(choice);
  }
  return Array.from(targets, ([version, paths]) => ({ version, paths }))
    .sort((a, b) => b.version.localeCompare(a.version, 'en', { numeric: true }));
}
