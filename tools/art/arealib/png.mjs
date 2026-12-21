// A PNG reader for the atlases the bake wrote (8-bit RGBA or indexed, no interlace) and Straker's frame, for scale checks.
import fs from 'node:fs';
import zlib from 'node:zlib';
import { Img } from '../px.mjs';

export function readPng(file) {
  const b = fs.readFileSync(file); let p = 8, w = 0, h = 0, type = 6, plte = null, trns = null; const idat = [];
  while (p < b.length) { const len = b.readUInt32BE(p), t = b.toString('latin1', p + 4, p + 8), d = b.subarray(p + 8, p + 8 + len);
    if (t === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); type = d[9]; if (d[8] !== 8 || (type !== 6 && type !== 3) || d[12]) throw new Error('want 8-bit RGBA or indexed, no interlace'); }
    else if (t === 'PLTE') plte = d; else if (t === 'tRNS') trns = d; else if (t === 'IDAT') idat.push(d); p += 12 + len; }
  // (an indexed sheet, src/px.mjs pngIndexed: one byte a pixel, looked up in PLTE, its alpha in tRNS or opaque)
  const bpp = type === 3 ? 1 : 4, raw = zlib.inflateSync(Buffer.concat(idat)), img = new Img(w, h), px = new Uint8Array(img.d.buffer), st = w * bpp; let prev = new Uint8Array(st);
  for (let y = 0; y < h; y++) { const f = raw[y * (st + 1)], row = raw.subarray(y * (st + 1) + 1, (y + 1) * (st + 1)), cur = new Uint8Array(st);
    for (let i = 0; i < st; i++) { const a = i >= bpp ? cur[i - bpp] : 0, u = prev[i], c = i >= bpp ? prev[i - bpp] : 0; let v = row[i];
      if (f === 1) v += a; else if (f === 2) v += u; else if (f === 3) v += (a + u) >> 1; else if (f === 4) { const q = a + u - c, pa = Math.abs(q - a), pb = Math.abs(q - u), pc = Math.abs(q - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? u : c; }
      cur[i] = v & 255; }
    if (bpp === 4) px.set(cur, y * st);
    else for (let x = 0; x < w; x++) { const k = cur[x], o = (y * w + x) * 4; px[o] = plte[k * 3]; px[o + 1] = plte[k * 3 + 1]; px[o + 2] = plte[k * 3 + 2]; px[o + 3] = trns && k < trns.length ? trns[k] : 255; }
    prev = cur; }
  return img;
}
