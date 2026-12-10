import { createPinnedAppPreflight } from './verify-app-update.mjs?v=firmware-row-1';

export async function prepareAppUpdate(release, image, connection, expectedMac, onBackupProgress) {
  const plan = await createPinnedAppPreflight(release)({
    image, expectedMac, probe: connection.probe, readFlash: connection.readFlash, onBackupProgress,
  });
  let writing = false;
  let attempted = false;
  let result = '';
  let confirmed = false;

  async function write(live, restoring, onProgress) {
    if (writing || confirmed || (restoring ? !attempted || result === 'rollback' : attempted)) {
      throw new Error('此操作已执行。请先核对这次的结果。');
    }
    writing = true;
    try {
      await plan.verifyDevice(live);
      attempted = true;
      result = '';
      const bytes = restoring ? plan.previousImage() : plan.image();
      await live.writeApp(plan.address, bytes, onProgress);
      await plan.verifyReadback(live, restoring);
      await plan.verifyDevice(live);
      result = restoring ? 'rollback' : 'update';
    } finally {
      writing = false;
    }
  }

  return Object.freeze({
    device: plan.device,
    fromVersion: plan.fromVersion,
    version: plan.version,
    update: onProgress => write(connection, false, onProgress),
    restore: (live, onProgress) => write(live, true, onProgress),
    awaitsBoot: () => result === 'update' && !confirmed,
    recoveryAvailable: () => attempted && !confirmed && result !== 'rollback',
    confirmBoot(info) {
      const knownMode = info?.mode === 'direct' || (info?.mode === 'mirror' && info.screenMirror === true);
      if (writing || result !== 'update' || info?.protocol !== 1 || !knownMode ||
          info.firmware !== plan.version || info.device !== plan.device ||
          typeof info.session !== 'string' || !/^[0-9a-f]{16}$/.test(info.session)) {
        throw new Error('还未确认同一台机器人已启动新版。');
      }
      confirmed = true;
    },
  });
}
