// Custom minimalist balance-bar icon for br-clt-vs-pj (#f5f3ec & #d9a441 on #2f5746 sage).
import { deflateSync, crc32 } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';

function number(n) {
  const b = Buffer.alloc(4);
  b.writeUInt32BE(n);
  return b;
}

function chunk(type, data) {
  const input = Buffer.concat([Buffer.from(type), data]);
  return Buffer.concat([number(data.length), input, number(crc32(input))]);
}

function inRoundRect(x, y, rx, ry, rw, rh, r) {
  const cx = Math.max(rx + r, Math.min(rx + rw - r, x));
  const cy = Math.max(ry + r, Math.min(ry + rh - r, y));
  return x >= rx && x <= rx + rw && y >= ry && y <= ry + rh &&
    ((x >= rx + r && x <= rx + rw - r) || (y >= ry + r && y <= ry + rh - r) || Math.hypot(x - cx, y - cy) <= r);
}

mkdirSync('icons', { recursive: true });
for (const n of [180, 192, 512]) {
  const data = Buffer.alloc((n * 3 + 1) * n);
  const r = n * 0.04;
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const u = x + 0.5;
      const v = y + 0.5;
      // Left bar (CLT) + right taller bar (PJ) + baseline
      const cltBar = inRoundRect(u, v, n * 0.22, n * 0.42, n * 0.20, n * 0.34, r);
      const pjBar = inRoundRect(u, v, n * 0.58, n * 0.24, n * 0.20, n * 0.52, r);
      const baseLine = inRoundRect(u, v, n * 0.16, n * 0.78, n * 0.68, n * 0.055, r * 0.5);
      const color = pjBar ? 0xd9a441 : (cltBar || baseLine) ? 0xf5f3ec : 0x2f5746;
      data.writeUIntBE(color, y * (n * 3 + 1) + 1 + x * 3, 3);
    }
  }
  const png = Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', Buffer.concat([number(n), number(n), Buffer.from([8, 2, 0, 0, 0])])),
    chunk('IDAT', deflateSync(data)),
    chunk('IEND', Buffer.alloc(0))
  ]);
  writeFileSync('icons/app-' + n + '.png', png);
}
