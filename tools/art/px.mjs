// Pixel toolkit for the bake scripts: RGBA images, primitives, ramps, outlines, a PNG writer. No dependencies.
import zlib from 'node:zlib';
import fs from 'node:fs';
import path from 'node:path';
// zlib.crc32 came in Node 22.2; on an older Node the PNG chunks are summed here (IEEE CRC-32, the same numbers)
const CRC = new Uint32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc32 = typeof zlib.crc32 === 'function' ? zlib.crc32 : (b) => { let c = ~0; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return ~c >>> 0; };

// colours are 0xAABBGGRR uint32 (little-endian RGBA bytes). C('#rrggbb') or C('#rrggbbaa').
export const C = (hex) => {
  const h = hex.replace('#', '');
  const r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const a = h.length >= 8 ? parseInt(h.slice(6, 8), 16) : 255;
  return ((a << 24) | (b << 16) | (g << 8) | r) >>> 0;
};
export const ramp = (...hexes) => hexes.map(C);
export const rgb = (c) => [c & 255, (c >> 8) & 255, (c >> 16) & 255, c >>> 24];
export const mix = (a, b, t) => {
  const A = rgb(a), B = rgb(b);
  const m = (i) => Math.round(A[i] + (B[i] - A[i]) * t);
  return ((m(3) << 24) | (m(2) << 16) | (m(1) << 8) | m(0)) >>> 0;
};
export const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v);
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);
export const rad = (d) => (d * Math.PI) / 180;

// deterministic hash / value noise
export const hash = (x, y = 0, s = 0) => {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(s | 0, 2147483647)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
};
export const vnoise = (x, y, s = 0) => {
  const xi = Math.floor(x), yi = Math.floor(y), fx = smooth(x - xi), fy = smooth(y - yi);
  return lerp(lerp(hash(xi, yi, s), hash(xi + 1, yi, s), fx), lerp(hash(xi, yi + 1, s), hash(xi + 1, yi + 1, s), fx), fy);
};
export const fbm = (x, y, s = 0, oct = 4) => { let a = 0.5, v = 0, n = 0; for (let i = 0; i < oct; i++) { v += a * vnoise(x, y, s + i * 17); n += a; x *= 2; y *= 2; a *= 0.5; } return v / n; };
export const rng = (seed) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
export const bayer = (x, y) => BAYER[((y & 3) << 2) | (x & 3)];
// pick a ramp entry for v in [0,1]; d = dither strength in ramp steps (0 = hard bands)
export const pick = (r, v, x = 0, y = 0, d = 0) => r[clamp(Math.floor(clamp(v) * (r.length - 0.001) + (d ? (bayer(x, y) - 0.5) * d : 0)), 0, r.length - 1)];

export class Img {
  constructor(w, h) { this.w = w; this.h = h; this.d = new Uint32Array(w * h); }
  static from(src) { const i = new Img(src.w, src.h); i.d.set(src.d); return i; }
  in(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h; }
  get(x, y) { return this.in(x, y) ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.in(x, y) ? this.d[y * this.w + x] >>> 24 : 0; }
  px(x, y, c) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  // alpha-aware plot (for translucent glows composited at bake time)
  blend(x, y, c) { x |= 0; y |= 0; if (!this.in(x, y)) return; const a = (c >>> 24) / 255; if (a >= 1) { this.d[y * this.w + x] = c; return; } const o = this.d[y * this.w + x]; if (!(o >>> 24)) { this.d[y * this.w + x] = c; return; } this.d[y * this.w + x] = (mix(o, (c | 0xff000000) >>> 0, a) | 0xff000000) >>> 0; }
  clear(c = 0) { this.d.fill(c); return this; }
  rect(x, y, w, h, c) { for (let j = Math.max(0, y | 0); j < Math.min(this.h, (y + h) | 0); j++) for (let i = Math.max(0, x | 0); i < Math.min(this.w, (x + w) | 0); i++) this.d[j * this.w + i] = c; return this; }
  hline(x0, x1, y, c) { if (x1 < x0) [x0, x1] = [x1, x0]; for (let x = x0; x <= x1; x++) this.px(x, y, c); return this; }
  vline(x, y0, y1, c) { if (y1 < y0) [y0, y1] = [y1, y0]; for (let y = y0; y <= y1; y++) this.px(x, y, c); return this; }
  line(x0, y0, x1, y1, c) {
    x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
    const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
    for (;;) { this.px(x0, y0, c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
    return this;
  }
  // fn(x,y) -> colour or 0 (skip)
  fill(x0, y0, x1, y1, fn) { for (let y = Math.max(0, y0 | 0); y <= Math.min(this.h - 1, y1 | 0); y++) for (let x = Math.max(0, x0 | 0); x <= Math.min(this.w - 1, x1 | 0); x++) { const c = fn(x, y); if (c) this.d[y * this.w + x] = c; } return this; }
  // polygon scanline fill at pixel centres; c is a colour or fn(x,y)
  poly(pts, c) {
    let y0 = Infinity, y1 = -Infinity; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    const f = typeof c === 'function' ? c : null;
    for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(this.h - 1, Math.ceil(y1)); y++) {
      const yc = y + 0.5, xs = [];
      for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q);
      for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.max(0, Math.round(xs[k])); x < Math.min(this.w, Math.round(xs[k + 1])); x++) { const col = f ? f(x, y) : c; if (col) this.d[y * this.w + x] = col; }
    }
    return this;
  }
  ellipse(cx, cy, rx, ry, c) { const f = typeof c === 'function' ? c : null; for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) { const col = f ? f(x, y, u, v) : c; if (col) this.px(x, y, col); } } return this; }
  blit(src, dx, dy, o = {}) {
    dx = Math.round(dx); dy = Math.round(dy);
    for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) {
      const c = src.d[y * src.w + (o.flip ? src.w - 1 - x : x)]; if (!(c >>> 24)) continue;
      const X = dx + x, Y = dy + y; if (!this.in(X, Y)) continue;
      if (o.under && this.d[Y * this.w + X] >>> 24) continue;
      if (o.map) { const m = o.map(c, X, Y); if (m) this.d[Y * this.w + X] = m; } else if ((c >>> 24) < 255) this.blend(X, Y, c); else this.d[Y * this.w + X] = c;
    }
    return this;
  }
  // tile src across a rect
  tile(src, x0, y0, w, h, ox = 0, oy = 0) { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const c = src.d[(((y + oy) % src.h + src.h) % src.h) * src.w + (((x + ox) % src.w + src.w) % src.w)]; if (c >>> 24) this.px(x0 + x, y0 + y, c); } return this; }
  // 1px outline around opaque pixels. only(x,y) can veto. diag adds corner pixels.
  outline(c, o = {}) {
    const src = new Uint32Array(this.d), w = this.w, h = this.h, A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? src[y * w + x] >>> 24 : 0);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      if (A(x, y)) continue;
      if (A(x - 1, y) || A(x + 1, y) || A(x, y - 1) || A(x, y + 1) || (o.diag && (A(x - 1, y - 1) || A(x + 1, y - 1) || A(x - 1, y + 1) || A(x + 1, y + 1)))) { if (!o.only || o.only(x, y)) this.d[y * w + x] = c; }
    }
    return this;
  }
  bounds() { let x0 = this.w, y0 = this.h, x1 = -1, y1 = -1; for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (this.d[y * this.w + x] >>> 24) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } return x1 < 0 ? null : { x: x0, y: y0, w: x1 - x0 + 1, h: y1 - y0 + 1 }; }
  crop(x, y, w, h) { const o = new Img(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) o.d[j * w + i] = this.get(x + i, y + j); return o; }
  scale(n) { const o = new Img(this.w * n, this.h * n); for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) o.d[y * o.w + x] = this.d[((y / n) | 0) * this.w + ((x / n) | 0)]; return o; }
  flipX() { const o = new Img(this.w, this.h); for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) o.d[y * this.w + x] = this.d[y * this.w + this.w - 1 - x]; return o; }
  recolor(fn) { for (let i = 0; i < this.d.length; i++) if (this.d[i] >>> 24) this.d[i] = fn(this.d[i], i % this.w, (i / this.w) | 0); return this; }
  png() {
    const raw = Buffer.alloc((this.w * 4 + 1) * this.h), bytes = Buffer.from(this.d.buffer, this.d.byteOffset, this.d.byteLength);
    for (let y = 0; y < this.h; y++) bytes.copy(raw, y * (this.w * 4 + 1) + 1, y * this.w * 4, (y + 1) * this.w * 4);
    const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td) >>> 0); return Buffer.concat([len, td, crc]); };
    const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(this.w, 0); ihdr.writeUInt32BE(this.h, 4); ihdr[8] = 8; ihdr[9] = 6;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
  }
  save(file, scale = 1) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, (scale > 1 ? this.scale(scale) : this).png()); return this; }
  // the same picture as an indexed PNG (a palette of at most 256 colours, their alpha in tRNS): pixel for pixel what png()
  // writes, a good deal smaller for a sheet of a few ramps. Clear pixels all take index 0. Throws past 256 colours.
  pngIndexed() {
    const idx = new Map([[0, 0]]), cols = [0];
    for (const v of this.d) { const k = v >>> 24 ? v >>> 0 : 0; if (!idx.has(k)) { if (cols.length === 256) throw new Error('pngIndexed: more than 256 colours'); idx.set(k, cols.length); cols.push(k); } }
    const order = cols.map((k, i) => i).sort((a, b) => (cols[a] >>> 24 === 255) - (cols[b] >>> 24 === 255) || a - b), at = new Map(order.map((i, j) => [cols[i], j]));   // the clear and see-through first: tRNS runs only as far as they do
    const plte = Buffer.alloc(cols.length * 3), trns = []; order.forEach((i, j) => { const v = cols[i]; plte[j * 3] = v & 255; plte[j * 3 + 1] = (v >>> 8) & 255; plte[j * 3 + 2] = (v >>> 16) & 255; if (v >>> 24 !== 255) trns.push(v >>> 24); });
    const raw = Buffer.alloc((this.w + 1) * this.h);
    for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) { const v = this.d[y * this.w + x]; raw[y * (this.w + 1) + 1 + x] = at.get(v >>> 24 ? v >>> 0 : 0); }
    const chunk = (type, data) => { const len = Buffer.alloc(4); len.writeUInt32BE(data.length); const td = Buffer.concat([Buffer.from(type), data]); const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td) >>> 0); return Buffer.concat([len, td, crc]); };
    const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(this.w, 0); ihdr.writeUInt32BE(this.h, 4); ihdr[8] = 8; ihdr[9] = 3;
    return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ihdr), chunk('PLTE', plte), ...(trns.length ? [chunk('tRNS', Buffer.from(trns))] : []), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
  }
  saveIndexed(file) { fs.mkdirSync(path.dirname(file), { recursive: true }); fs.writeFileSync(file, this.pngIndexed()); return this; }
}

// text-grid sprite: rows of characters, pal maps char -> colour. '.' and ' ' are empty.
export const grid = (src, pal) => {
  const rows = (Array.isArray(src) ? src : src.split('\n').map((r) => r.trim()).filter(Boolean));
  const w = Math.max(...rows.map((r) => r.length)), img = new Img(w, rows.length);
  rows.forEach((r, y) => { for (let x = 0; x < r.length; x++) { const ch = r[x]; if (ch === '.' || ch === ' ') continue; if (pal[ch] === undefined) throw new Error(`grid: no colour for '${ch}'`); img.px(x, y, pal[ch]); } });
  return img;
};

// Atlas packer (shelves). add(name, img, {ox, oy, ...meta}) trims transparent borders and keeps the origin.
export class Atlas {
  constructor(maxW = 1024) { this.maxW = maxW; this.items = []; }
  add(name, img, meta = {}) {
    const b = img.bounds() || { x: 0, y: 0, w: 1, h: 1 };
    this.items.push({ name, img: img.crop(b.x, b.y, b.w, b.h), ox: (meta.ox ?? 0) - b.x, oy: (meta.oy ?? 0) - b.y, meta });
    return this;
  }
  build() {
    const order = [...this.items].sort((a, b) => b.img.h - a.img.h);
    let x = 0, y = 0, rowH = 0, W = 0; const pos = new Map();
    for (const it of order) { if (x + it.img.w + 1 > this.maxW) { x = 0; y += rowH + 1; rowH = 0; } pos.set(it, [x, y]); x += it.img.w + 1; rowH = Math.max(rowH, it.img.h); W = Math.max(W, x); }
    // Backfill earlier shelves on very tall packs. Keep the original layout
    // for any sheet which already fits in the mobile texture budget.
    if (y+rowH>2048) {
      const shelves=[];
      let height=0,width=0;
      for(const it of order){
        let row=shelves.find(r=>r.x+it.img.w+1<=this.maxW);
        if(!row){row={x:0,y:height};shelves.push(row);height+=it.img.h+1}
        pos.set(it,[row.x,row.y]);
        row.x+=it.img.w+1;width=Math.max(width,row.x)
      }
      W=width;y=height-1;rowH=0
    }
    const img = new Img(W, y + rowH), frames = {};
    for (const it of this.items) { const [px, py] = pos.get(it); img.blit(it.img, px, py); const m = { ...it.meta }; delete m.ox; delete m.oy; frames[it.name] = { x: px, y: py, w: it.img.w, h: it.img.h, ox: it.ox, oy: it.oy, ...m }; }
    return { img, frames };
  }
}

// contact sheet for eyeballing: frames laid out in rows with a checker backdrop
export const sheet = (frames, { cols = 8, cell = [64, 64], bg = ['#2b2840', '#34314c'], origin = null } = {}) => {
  const rows = Math.ceil(frames.length / cols), img = new Img(cols * cell[0], rows * cell[1]), b0 = C(bg[0]), b1 = C(bg[1]);
  frames.forEach((f, i) => {
    const cx = (i % cols) * cell[0], cy = ((i / cols) | 0) * cell[1];
    img.rect(cx, cy, cell[0], cell[1], ((i % cols) + ((i / cols) | 0)) & 1 ? b0 : b1);
    const ox = origin ? origin[0] : cell[0] >> 1, oy = origin ? origin[1] : cell[1] - 6;
    img.blit(f.img, cx + ox - (f.ox ?? 0), cy + oy - (f.oy ?? 0));
  });
  return img;
};
