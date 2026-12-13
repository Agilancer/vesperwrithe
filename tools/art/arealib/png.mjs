// A PNG reader for the atlases the bake wrote (8-bit RGBA, no interlace) and Straker's frame, for scale checks.
import fs from 'node:fs';
import zlib from 'node:zlib';
import { Img } from '../px.mjs';

export function readPng(file) {
  const b = fs.readFileSync(file); let p = 8, w = 0, h = 0; const idat = [];
  while (p < b.length) { const len = b.readUInt32BE(p), type = b.toString('latin1', p + 4, p + 8), d = b.subarray(p + 8, p + 8 + len);
    if (type === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); if (d[8] !== 8 || d[9] !== 6 || d[12]) throw new Error('want 8-bit RGBA, no interlace'); }
    else if (type === 'IDAT') idat.push(d); p += 12 + len; }
  const raw = zlib.inflateSync(Buffer.concat(idat)), img = new Img(w, h), px = new Uint8Array(img.d.buffer), st = w * 4; let prev = new Uint8Array(st);
  for (let y = 0; y < h; y++) { const f = raw[y * (st + 1)], row = raw.subarray(y * (st + 1) + 1, (y + 1) * (st + 1)), cur = new Uint8Array(st);
    for (let i = 0; i < st; i++) { const a = i >= 4 ? cur[i - 4] : 0, u = prev[i], c = i >= 4 ? prev[i - 4] : 0; let v = row[i];
      if (f === 1) v += a; else if (f === 2) v += u; else if (f === 3) v += (a + u) >> 1; else if (f === 4) { const q = a + u - c, pa = Math.abs(q - a), pb = Math.abs(q - u), pc = Math.abs(q - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? u : c; }
      cur[i] = v & 255; }
    px.set(cur, y * st); prev = cur; }
  return img;
}
