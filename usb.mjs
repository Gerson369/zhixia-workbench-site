const marker = 'ZX1 ';
const maxFrame = 4096;
const screenChunkMarker = 'ZX1C ';
const screenEndMarker = 'ZX1E ';
const screenFrameSize = 66 + 320 * 240 * 2;
const screenChunkSize = 1024;
const faultNames = new Set([
  'locked', 'invalid', 'conflict', 'unavailable', 'empty', 'test_required', 'screen_unavailable',
  'busy', 'unconfirmed', 'card_unavailable', 'directory_missing', 'read_failed', 'scan_timeout',
  'stale_offset', 'account_exists', 'name_protected', 'roster_protected',
]);
const encoder = new TextEncoder();

export class UsbError extends Error {}

export function crc32(bytes) {
  let crc = 0xffffffff;
  for (const byte of bytes) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

export function encodeCommand(id, op, fields = {}) {
  const bytes = encoder.encode(marker + JSON.stringify({ ...fields, id, op }) + '\n');
  if (bytes.byteLength > maxFrame) throw new UsbError('invalid');
  return bytes;
}

export function replyStream(visit) {
  const decoder = new TextDecoder();
  let line = [];
  let overflow = false;
  let binary = null;
  let screenTransfer = null;
  const parseLine = bytes => {
    if (overflow) return;
    const text = decoder.decode(new Uint8Array(bytes));
    if (text.startsWith(screenChunkMarker)) {
      const match = /^ZX1C ([1-9]\d*) (\d+) (\d+) (\d+)\r?$/.exec(text);
      if (!match) return;
      const [, rawId, rawTotal, rawOffset, rawCount] = match;
      const id = Number(rawId), total = Number(rawTotal), offset = Number(rawOffset), count = Number(rawCount);
      if (!Number.isSafeInteger(id) || total !== screenFrameSize || !Number.isSafeInteger(offset) ||
          !Number.isInteger(count) || count < 1 || count > screenChunkSize || offset + count > total) return;
      if (offset === 0) screenTransfer = { id, frame: new Uint8Array(total), offset: 0 };
      if (!screenTransfer || screenTransfer.id !== id || screenTransfer.frame.length !== total ||
          screenTransfer.offset !== offset) { screenTransfer = null; return; }
      binary = { transfer: screenTransfer, count, received: 0 };
      return;
    }
    if (text.startsWith(screenEndMarker)) {
      const match = /^ZX1E ([1-9]\d*)(?: ([0-9a-f]{8}))?\r?$/.exec(text);
      const id = match && Number(match[1]);
      if (Number.isSafeInteger(id) && screenTransfer && id === screenTransfer.id &&
          screenTransfer.offset === screenTransfer.frame.length) {
        const checksum = match[2];
        if (checksum && crc32(screenTransfer.frame) !== Number.parseInt(checksum, 16)) {
          visit({ id, ok: false, error: 'invalid' });
        } else {
          visit({ id, ok: true, data: { screenFrame: screenTransfer.frame, screenVerified: Boolean(checksum) } });
        }
      }
      screenTransfer = null;
      return;
    }
    if (!text.startsWith(marker)) return;
    let reply;
    try { reply = JSON.parse(text.slice(marker.length)); } catch {}
    if (screenTransfer && reply?.id === screenTransfer.id && reply.ok === false) screenTransfer = null;
    if (Number.isInteger(reply?.id) && typeof reply.ok === 'boolean') visit(reply);
  };
  return chunk => {
    for (let offset = 0; offset < chunk.length;) {
      if (binary) {
        const count = Math.min(binary.count - binary.received, chunk.length - offset);
        binary.transfer.frame.set(chunk.subarray(offset, offset + count), binary.transfer.offset);
        binary.transfer.offset += count;
        binary.received += count;
        offset += count;
        if (binary.received === binary.count) binary = null;
        continue;
      }
      const byte = chunk[offset++];
      if (byte !== 10) {
        if (!overflow && line.length < maxFrame * 2) line.push(byte);
        else { overflow = true; line = []; }
        continue;
      }
      parseLine(line);
      overflow = false;
      line = [];
    }
  };
}

export async function openRobotUsb(port, onLost) {
  await port.open({ baudRate: 115200, bufferSize: 4096 });
  let reader;
  let writer;
  try {
    // Chromium on Windows asserts both lines on open. Release RTS first to
    // avoid the ESP32-S3 reset condition while deasserting DTR.
    await port.setSignals({ requestToSend: false });
    await port.setSignals({ dataTerminalReady: false });
    reader = port.readable.getReader();
    writer = port.writable.getWriter();
  } catch {
    reader?.releaseLock();
    await port.close().catch(() => {});
    throw new UsbError('disconnected');
  }
  let id = 0;
  let pending = null;
  let pendingSettled = Promise.resolve();
  let closed = false;
  let lost = false;
  let closePromise;

  function rejectPending(code) {
    if (!pending) return;
    const command = pending;
    pending = null;
    clearTimeout(command.timer);
    command.settle();
    command.reject(new UsbError(code));
  }

  const onReply = reply => {
    if (pending?.id !== reply.id) return;
    if (!reply.ok) {
      rejectPending(faultNames.has(reply.error) ? reply.error : 'invalid');
      return;
    }
    const command = pending;
    pending = null;
    clearTimeout(command.timer);
    command.settle();
    command.resolve(reply.data);
  };
  let readChunk = replyStream(onReply);

  const reading = (async () => {
    try {
      while (!closed) {
        const { done, value } = await reader.read();
        if (done) break;
        readChunk(value);
      }
    } catch {
      // A disconnect can appear as a stream error or an end-of-stream.
    }
    if (!closed) {
      lost = true;
      rejectPending('disconnected');
      onLost();
    }
  })();

  function request(op, fields, timeout = 4000) {
    if (lost) return Promise.reject(new UsbError('disconnected'));
    if (closed || pending) return Promise.reject(new UsbError('unavailable'));
    id = (id % 2147483647) + 1;
    const requestId = id;
    const bytes = encodeCommand(requestId, op, fields);
    return new Promise((resolve, reject) => {
      let settle;
      pendingSettled = new Promise(done => { settle = done; });
      const timer = setTimeout(() => {
        if (pending?.id === requestId) {
          rejectPending('timeout');
          readChunk = replyStream(onReply);
        }
      }, timeout);
      pending = { id: requestId, resolve, reject, timer, settle };
      writer.write(bytes).catch(() => {
        if (pending?.id === requestId) rejectPending('disconnected');
      }).finally(() => bytes.fill(0));
    });
  }

  async function closeGracefully(session, waitMs = 7000) {
    if (closed) return close();
    if (pending) {
      let timer;
      await Promise.race([pendingSettled, new Promise(resolve => { timer = setTimeout(resolve, waitMs); })]);
      clearTimeout(timer);
    }
    if (pending) {
      rejectPending('timeout');
      readChunk = replyStream(onReply);
    }
    if (!closed && session) {
      // Even if the reply is lost, sending close asks the robot to revoke access.
      await request('close', { session }, 400).catch(() => {});
    }
    return close();
  }

  function close() {
    if (closePromise) return closePromise;
    closed = true;
    rejectPending('disconnected');
    closePromise = (async () => {
      await Promise.allSettled([reader.cancel(), writer.abort(), reading]);
      reader.releaseLock();
      writer.releaseLock();
      await port.close().catch(() => {});
    })();
    return closePromise;
  }

  return { port, request, close, closeGracefully };
}
