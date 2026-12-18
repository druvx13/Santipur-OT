/**
 * Santipur OT — Dedicated Web Worker for Off-Main-Thread ZIP Compilation
 * Pure-JS CRC32 + Store-ZIP (zero external dependencies) with step progress.
 */
'use strict';

const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  let c = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) {
    c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
  }
  return (c ^ 0xFFFFFFFF) >>> 0;
}

function buildZipWithProgress(files, onProgress) {
  const enc = new TextEncoder();
  const locals = [];
  const centrals = [];
  let offset = 0;
  const total = files.length;

  for (let idx = 0; idx < total; idx++) {
    const f = files[idx];
    const nameBytes = enc.encode(f.name);
    const data = f.data instanceof Uint8Array ? f.data : enc.encode(f.data);
    const pct = Math.round(((idx + 0.4) / (total + 1)) * 100);
    onProgress(pct, 'Computing CRC32 for ' + f.name + '…');

    const crc = crc32(data);
    const size = data.length;

    const lh = new Uint8Array(30 + nameBytes.length);
    const ldv = new DataView(lh.buffer);
    ldv.setUint32(0, 0x04034b50, true);
    ldv.setUint16(4, 20, true);
    ldv.setUint16(6, 0x0800, true);
    ldv.setUint16(8, 0, true);
    ldv.setUint16(10, 0, true);
    ldv.setUint16(12, 0x5521, true);
    ldv.setUint32(14, crc, true);
    ldv.setUint32(18, size, true);
    ldv.setUint32(22, size, true);
    ldv.setUint16(26, nameBytes.length, true);
    ldv.setUint16(28, 0, true);
    lh.set(nameBytes, 30);
    locals.push(lh, data);

    const ch = new Uint8Array(46 + nameBytes.length);
    const cdv = new DataView(ch.buffer);
    cdv.setUint32(0, 0x02014b50, true);
    cdv.setUint16(4, 20, true);
    cdv.setUint16(6, 20, true);
    cdv.setUint16(8, 0x0800, true);
    cdv.setUint16(10, 0, true);
    cdv.setUint16(12, 0, true);
    cdv.setUint16(14, 0x5521, true);
    cdv.setUint32(16, crc, true);
    cdv.setUint32(20, size, true);
    cdv.setUint32(24, size, true);
    cdv.setUint16(28, nameBytes.length, true);
    cdv.setUint16(30, 0, true);
    cdv.setUint16(32, 0, true);
    cdv.setUint16(34, 0, true);
    cdv.setUint16(36, 0, true);
    cdv.setUint32(38, 0, true);
    cdv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);
    centrals.push(ch);

    offset += lh.length + data.length;
  }

  onProgress(92, 'Writing ZIP central directory…');
  let cdSize = 0;
  for (let i = 0; i < centrals.length; i++) cdSize += centrals[i].length;

  const eocd = new Uint8Array(22);
  const edv = new DataView(eocd.buffer);
  edv.setUint32(0, 0x06054b50, true);
  edv.setUint16(4, 0, true);
  edv.setUint16(6, 0, true);
  edv.setUint16(8, total, true);
  edv.setUint16(10, total, true);
  edv.setUint32(12, cdSize, true);
  edv.setUint32(16, offset, true);
  edv.setUint16(20, 0, true);

  let totalBytes = offset + cdSize + eocd.length;
  const output = new Uint8Array(totalBytes);
  let pos = 0;
  for (let i = 0; i < locals.length; i++) { output.set(locals[i], pos); pos += locals[i].length; }
  for (let i = 0; i < centrals.length; i++) { output.set(centrals[i], pos); pos += centrals[i].length; }
  output.set(eocd, pos);
  return output;
}

self.addEventListener('message', function (ev) {
  const msg = ev.data || {};
  if (msg.type !== 'compile') return;
  try {
    const files = msg.files || [];
    if (!files.length) {
      self.postMessage({ type: 'error', message: 'No files selected for compilation.' });
      return;
    }
    const zipBytes = buildZipWithProgress(files, function (percent, status) {
      self.postMessage({ type: 'progress', percent: percent, status: status });
    });
    self.postMessage(
      { type: 'done', buffer: zipBytes.buffer, fileCount: files.length, size: zipBytes.byteLength },
      [zipBytes.buffer]
    );
  } catch (err) {
    self.postMessage({ type: 'error', message: err && err.message ? err.message : 'ZIP compilation failed.' });
  }
});
