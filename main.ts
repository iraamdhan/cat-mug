// cat mug entry v2
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { deflateSync } from 'node:zlib';

const W = 1024;
const H = 1024;
const ell = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
const tri = (x, y, ax, ay, bx, by, cx, cy) => {
  const s = (x1, y1, x2, y2, x3, y3) => (x1 - x3) * (y2 - y3) - (x2 - x3) * (y1 - y3);
  const d1 = s(x, y, ax, ay, bx, by);
  const d2 = s(x, y, bx, by, cx, cy);
  const d3 = s(x, y, cx, cy, ax, ay);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
};
const seg = (x, y, ax, ay, bx, by, w) => {
  const dx = bx - ax;
  const dy = by - ay;
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(x - (ax + t * dx), y - (ay + t * dy)) <= w;
};

function colorAt(x, y) {
  const t = y / H;
  let c = [255 - 18 * t, 247 - 34 * t, 230 - 52 * t];
  if (ell(x, y, 150, 150, 105, 105)) c = [254, 240, 195];
  if (ell(x, y, 885, 190, 70, 70)) c = [254, 240, 195];
  if (y > 825) c = [242, 200, 148];
  if (ell(x, y, 500, 905, 380, 72)) c = [222, 170, 116];
  if (ell(x, y, 795, 915, 185, 40)) c = [107, 62, 35];
  if (ell(x, y, 735, 900, 120, 26)) c = [133, 82, 46];
  // Tail, behind the body.
  const tail = [[740, 770], [875, 705], [905, 555], [835, 465]];
  for (let i = 0; i < tail.length - 1; i++) {
    if (seg(x, y, tail[i][0], tail[i][1], tail[i + 1][0], tail[i + 1][1], 40)) c = [146, 64, 14];
  }
  for (let i = 0; i < tail.length - 1; i++) {
    if (seg(x, y, tail[i][0], tail[i][1], tail[i + 1][0], tail[i + 1][1], 31)) c = [245, 158, 11];
  }
  if (seg(x, y, 888, 610, 862, 585, 16)) c = [180, 83, 9];
  // Ears, body, head (dark outline pass, then orange).
  if (tri(x, y, 330, 335, 380, 118, 495, 258)) c = [146, 64, 14];
  if (tri(x, y, 510, 258, 630, 118, 675, 335)) c = [146, 64, 14];
  if (tri(x, y, 345, 320, 390, 145, 482, 258)) c = [245, 158, 11];
  if (tri(x, y, 525, 258, 620, 145, 660, 320)) c = [245, 158, 11];
  if (tri(x, y, 380, 285, 402, 190, 455, 255)) c = [249, 168, 212];
  if (tri(x, y, 555, 255, 610, 190, 628, 285)) c = [249, 168, 212];
  if (ell(x, y, 500, 725, 288, 228)) c = [146, 64, 14];
  if (ell(x, y, 500, 720, 278, 218)) c = [245, 158, 11];
  if (ell(x, y, 500, 765, 168, 158)) c = [255, 243, 214];
  if (seg(x, y, 285, 665, 350, 690, 13)) c = [180, 83, 9];
  if (seg(x, y, 282, 735, 348, 745, 13)) c = [180, 83, 9];
  if (seg(x, y, 715, 665, 652, 690, 13)) c = [180, 83, 9];
  if (seg(x, y, 718, 735, 654, 745, 13)) c = [180, 83, 9];
  if (ell(x, y, 500, 432, 223, 215)) c = [146, 64, 14];
  if (ell(x, y, 500, 428, 213, 205)) c = [245, 158, 11];
  if (seg(x, y, 445, 245, 452, 305, 11)) c = [180, 83, 9];
  if (seg(x, y, 500, 232, 500, 298, 11)) c = [180, 83, 9];
  if (seg(x, y, 555, 245, 548, 305, 11)) c = [180, 83, 9];
  if (ell(x, y, 500, 525, 140, 88)) c = [255, 243, 214];
  if (ell(x, y, 418, 432, 30, 40)) c = [31, 24, 18];
  if (ell(x, y, 582, 432, 30, 40)) c = [31, 24, 18];
  if (ell(x, y, 428, 416, 10, 13)) c = [255, 255, 255];
  if (ell(x, y, 592, 416, 10, 13)) c = [255, 255, 255];
  if (ell(x, y, 355, 510, 42, 24)) c = [253, 186, 116];
  if (ell(x, y, 645, 510, 42, 24)) c = [253, 186, 116];
  if (tri(x, y, 472, 498, 528, 498, 500, 532)) c = [219, 39, 119];
  if (seg(x, y, 500, 532, 500, 552, 5)) c = [120, 53, 15];
  if (seg(x, y, 500, 552, 462, 572, 5)) c = [120, 53, 15];
  if (seg(x, y, 500, 552, 538, 572, 5)) c = [120, 53, 15];
  if (seg(x, y, 390, 520, 255, 492, 4)) c = [120, 53, 15];
  if (seg(x, y, 390, 545, 262, 552, 4)) c = [120, 53, 15];
  if (seg(x, y, 610, 520, 745, 492, 4)) c = [120, 53, 15];
  if (seg(x, y, 610, 545, 738, 552, 4)) c = [120, 53, 15];
  // Paws.
  if (ell(x, y, 362, 910, 100, 48)) c = [146, 64, 14];
  if (ell(x, y, 638, 910, 100, 48)) c = [146, 64, 14];
  if (ell(x, y, 362, 905, 92, 41)) c = [245, 158, 11];
  if (ell(x, y, 638, 905, 92, 41)) c = [245, 158, 11];
  if (seg(x, y, 335, 878, 335, 912, 4)) c = [146, 64, 14];
  if (seg(x, y, 390, 878, 390, 912, 4)) c = [146, 64, 14];
  if (seg(x, y, 610, 878, 610, 912, 4)) c = [146, 64, 14];
  if (seg(x, y, 665, 878, 665, 912, 4)) c = [146, 64, 14];
  // Fallen mug in front, drawn in its own rotated frame.
  const dx = x - 812;
  const dy = y - 842;
  const cos = Math.cos(0.42);
  const sin = Math.sin(0.42);
  const u = dx * cos + dy * sin;
  const v = -dx * sin + dy * cos;
  if (ell(u, v, 18, -102, 58, 38) && !ell(u, v, 18, -102, 36, 19)) c = [13, 84, 78];
  if (Math.abs(u) <= 118 && Math.abs(v) <= 80) c = [13, 84, 78];
  if (Math.abs(u) <= 108 && Math.abs(v) <= 71) c = [15, 118, 110];
  if (Math.abs(u) <= 108 && Math.abs(v) <= 20) c = [204, 251, 241];
  if (ell(u, v, -108, 0, 30, 71)) c = [240, 253, 250];
  if (ell(u, v, -110, 0, 21, 58)) c = [107, 62, 35];
  if (ell(x, y, 672, 884, 16, 10)) c = [107, 62, 35];
  if (ell(x, y, 640, 906, 11, 7)) c = [107, 62, 35];
  return c;
}

const raw = Buffer.alloc(H * (1 + W * 3));
for (let y = 0; y < H; y++) {
  const row = y * (1 + W * 3);
  raw[row] = 0;
  for (let x = 0; x < W; x++) {
    const [r, g, b] = colorAt(x, y);
    const i = row + 1 + x * 3;
    raw[i] = r;
    raw[i + 1] = g;
    raw[i + 2] = b;
  }
}

const crcTable = new Int32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c;
}
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (const byte of buf) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunk = (type, data) => {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, 'ascii');
  data.copy(out, 8);
  out.writeUInt32BE(crc32(out.subarray(4, 8 + data.length)), 8 + data.length);
  return out;
};
const ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(W, 0);
ihdr.writeUInt32BE(H, 4);
ihdr[8] = 8;
ihdr[9] = 2;
const png = Buffer.concat([
  Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
  chunk('IHDR', ihdr),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
]);

const out = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.png'), png);
