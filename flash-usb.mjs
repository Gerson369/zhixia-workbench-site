import { esptoolPreflightReads } from './flash-preflight.mjs?v=firmware-row-1';

export const robotUsbFilters = [{ usbVendorId: 0x303a, usbProductId: 0x1001 }];

// The bundle is packaged alongside the optional firmware release.
export async function openFlashUsb(port) {
  const { ESPLoader, Transport } = await import('./vendor/esptool-0.7.1.mjs');
  const transport = new Transport(port, false);
  const close = () => transport.disconnect().catch(() => {});
  const baud = 115200;
  const loader = new ESPLoader({
    transport,
    baudrate: baud,
    romBaudrate: baud,
    serialOptions: { bufferSize: 65536 },
    debugLogging: false,
    terminal: { clean() {}, write() {}, writeLine() {} },
  });
  try {
    await loader.main();
    return {
      ...esptoolPreflightReads(loader),
      async writeApp(address, data, onProgress) {
        if (address !== 0x20000 || data.length < 80 || data.length > 0x4f0000) {
          throw new Error('写入范围超出应用固件分区。');
        }
        await loader.writeFlash({
          fileArray: [{ address, data }],
          flashMode: 'keep',
          flashFreq: 'keep',
          flashSize: 'keep',
          eraseAll: false,
          compress: true,
          reportProgress: (_, written, total) => onProgress?.(written, total),
        });
      },
      reset: () => loader.after('custom_reset', undefined, 'D0|R1|W100|R0'),
      close,
    };
  } catch {
    await close();
    throw new Error('没有进入机器人下载模式。请确认数据线和机身状态后重试。');
  }
}
