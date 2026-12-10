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
  const prefix = installed ? `机身版本 ${installed}。` : '';
  if (release === undefined) return `${prefix}未能读取网站发布版本，请刷新后重试。`;
  if (release?.status !== 'released') return `${prefix}网站当前没有可安装的公开版本。`;
  const latest = release.to.version;
  const label = release.channel === 'preview' ? '已开放测试' : '已发布';
  if (!installed) return `网站${label} ${latest}。连接机器人后自动核对机身版本。`;
  if (installed === latest) return `${prefix}已是网站发布的版本。`;
  if (installed === release.from.version) return `${prefix}网站${label} ${latest}，可进入固件更新检查兼容性。`;
  if (firmwareChoices(release, 'released').some(path => path.from.version === installed)) {
    return `${prefix}有适用的历史版本，请在固件页选择。`;
  }
  return `${prefix}网站${label} ${latest}，当前机身版本不在这次更新的适用范围。`;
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
