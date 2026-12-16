// Environment painters: three kinds of masonry, authored hero stones, baked light, arches, stairs, earth,
// trees, sky and the far castle. Everything is drawn on the pixel grid from the master ramps. Textures are
// laid by rule (courses, joints); everything a player looks AT is placed by hand: the lists and grids below.
import { Img, clamp, lerp, hash, vnoise, fbm, bayer, rng, grid } from './px.mjs';
import { ENV as E, ZOMBIE as Z } from './palette.mjs';

export const idx = (R, i) => R[clamp(Math.round(i), 0, R.length - 1)];
const mod = (a, n) => ((a % n) + n) % n;

// ---------------------------------------------------------------- baked light, shadow and stains
// A LightMap collects ramp-index shifts (+ light, - soot / damp / cast shadow) and a tint mask while a room is
// painted, then applies them once: every lit pixel moves along its OWN ramp, so nothing leaves the palette.
export const shifter = (ramps) => {
  const m = new Map(); for (const R of ramps) R.forEach((c, i) => { if (!m.has(c)) m.set(c, [R, i]); });
  return (c, d, tint) => { const e = m.get(c); if (!e) return c; const tt = tint && (Array.isArray(tint) ? tint.find((t) => t.from === e[0]) : tint.from === e[0] ? tint : null), R = tt ? tt.to : e[0]; return R[d > 0 ? Math.min(e[1] + d, Math.max(e[1], R.length - 2)) : clamp(e[1] + d, 0, R.length - 1)]; };
};
export class LightMap {
  constructor(w, h) { this.w = w; this.h = h; this.up = new Int8Array(w * h); this.dn = new Int8Array(w * h); this.tint = new Uint8Array(w * h); }
  add(x, y, d) { x |= 0; y |= 0; if (x < 0 || y < 0 || x >= this.w || y >= this.h) return; const i = y * this.w + x; if (d > 0) { if (d > this.up[i]) this.up[i] = d; } else if (d < this.dn[i]) this.dn[i] = d; }
  // concentric hard bands round a flame: bands = [[radius, shift], ...] smallest first. sy squashes the disc.
  // A pool is a clean stepped disc on a flat wall. form(x, y, cx, cy) lets it follow what it falls on: it may return
  // [px, py, reach]: the point to measure from (a surface bent like a drum tower's courses) and a reach added to every
  // radius (the flank of a column that faces the flame takes more light, the far flank and the wall behind it less).
  // tint marks the whole pool for the room's tint ramp as well (candle-warm stone out of doors).
  disc(cx, cy, bands, sy = 1, form = null, tint = false) { const rm = bands[bands.length - 1][0] + (form ? 16 : 0); for (let y = Math.floor(cy - rm * sy); y <= cy + rm * sy; y++) for (let x = Math.floor(cx - rm); x <= cx + rm; x++) { const p = form ? form(x, y, cx, cy) : null, d = p ? Math.hypot(p[0] - cx, (p[1] - cy) / sy) - (p[2] || 0) : Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) / sy); for (const [r, s] of bands) if (d <= r) { this.add(x, y, s); if (tint) this.cool(x, y); break; } } }
  region(x0, y0, x1, y1, fn) { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = fn(x, y); if (d) this.add(x, y, d); } }
  cool(x, y) { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.tint[y * this.w + x] = 1; }
  clone() { const o = new LightMap(this.w, this.h); o.up.set(this.up); o.dn.set(this.dn); o.tint.set(this.tint); return o; }
  apply(img, sh, tint) { for (let i = 0; i < img.d.length; i++) { const c = img.d[i]; if (!(c >>> 24)) continue; const d = this.up[i] + this.dn[i], t = this.tint[i]; if (d || t) img.d[i] = sh(c, d, t ? tint : null); } }
}
// Candles can be broken, so their light is NOT baked into the room. `lm` holds every other light, shadow and stain;
// candlePools applies it to the layers, then for each candle lights a copy of the unlit layers with that candle's
// pool added (pool(L, e) draws it into the LightMap L) and keeps only the pixels that changed: a patch the game lays
// over the room while that candle burns (src/world.js drawPools). Patches are { x, y, layers: { back, tiles } }.
export function candlePools(layers, lm, candles, pool, sh, tint) {
  const keys = Object.keys(layers), unlit = {}; for (const k of keys) { unlit[k] = Img.from(layers[k]); lm.apply(layers[k], sh, tint); }
  const W = lm.w, H = lm.h;
  return candles.map((e) => {
    const L = lm.clone(); pool(L, e); let x0 = W, y0 = H, x1 = -1, y1 = -1;
    for (let i = 0; i < W * H; i++) if (L.up[i] !== lm.up[i] || L.dn[i] !== lm.dn[i] || L.tint[i] !== lm.tint[i]) { const x = i % W, y = (i / W) | 0; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    const out = { x: x0, y: y0, layers: {} }; if (x1 < 0) return out;
    for (const k of keys) { const im = new Img(x1 - x0 + 1, y1 - y0 + 1), src = unlit[k], base = layers[k]; let any = false;
      for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const i = y * W + x, c = src.d[i]; if (!(c >>> 24)) continue; const d = L.up[i] + L.dn[i], t = L.tint[i], lit = d || t ? sh(c, d, t ? tint : null) : c; if (lit !== base.d[i]) { im.d[(y - y0) * im.w + x - x0] = lit; any = true; } }
      if (any) out.layers[k] = im; }
    return out;
  });
}
// damp that has run down a wall from a ledge: authored drip profiles (column heights)
const DRIPS = [[3, 5, 9, 14, 12, 7, 4, 2], [2, 4, 4, 6, 11, 18, 23, 17, 9, 5, 3, 2, 2], [4, 7, 5, 3], [2, 3, 6, 6, 10, 15, 13, 13, 8, 4, 6, 9, 5, 2], [5, 9, 12, 8, 3]];
export function damp(lm, x, y, kind = 0, flip = false) { const D = DRIPS[kind % DRIPS.length]; D.forEach((hh, i) => { for (let j = 0; j < hh; j++) lm.add(x + (flip ? D.length - 1 - i : i), y + j, -1); }); }
// soot licked up a wall above a flame: a leaning teardrop, half-widths from the bottom up
const SOOT = [2, 3, 4, 5, 5, 6, 6, 6, 5, 5, 5, 4, 4, 4, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1, 1, 1];
export function soot(lm, cx, yBottom, scale = 1) { for (let j = 0; j < SOOT.length * scale; j++) { const hw = SOOT[Math.floor(j / scale)], lean = j > 14 * scale ? 1 : 0; for (let i = -hw; i < hw; i++) lm.add(cx + i + lean, yBottom - j, -1); } }

// ---------------------------------------------------------------- masonry
// Stone widths follow a fixed rhythm that is rotated from course to course, so joints never stack and never
// look hashed. `regular` gives dressed running bond instead.
// (exported for the town's own stone, tools/art/bm_mat.mjs, so its walls keep this rhythm)
const WID = [22, 14, 18, 26, 12, 20, 16, 24], LAY = new Map();
export function layout(bw, regular) {
  const key = bw + (regular ? 'r' : 'c'); if (LAY.has(key)) return LAY.get(key);
  const W = regular ? [bw, bw] : WID.map((v) => Math.max(6, Math.round((v * bw) / 19))), K = W.length, rows = [], n = regular ? 2 : 8;
  for (let r = 0; r < n; r++) { const ws = W.map((_, i) => W[(i + r * 3) % K]), P = ws.reduce((a, b) => a + b, 0), cell = new Int16Array(P), lx = new Int16Array(P), sw = new Int16Array(P); let p = 0; ws.forEach((wv, k) => { for (let i = 0; i < wv; i++, p++) { cell[p] = k; lx[p] = i; sw[p] = wv; } }); rows.push({ cell, lx, sw, P, K, off: regular ? (r ? bw >> 1 : 0) : (r * 31) % P }); }
  LAY.set(key, rows); return rows;
}
// weathering clusters of different sizes; a stone that weathers gets exactly one
const CL = ['.xx.|xxxx|.xxx', 'xx|xx', '..xxx...|.xxxxxx.|xxxxxxxx|.xxxx...', 'xxx.....|xxxxx...|.xxxxxxx|...xxxx.', 'x.|xx|xx|.x', '.xxxx.|xxxxxx', 'xx....|xxxx..|xxxxxx|.xxxxx|..xxx.', 'xxx|.xx'].map((s) => { const rows = s.split('|'); return { rows, w: rows[0].length, h: rows.length }; });
// o: base (ramp index of the stone face), bh, bw (mean width), regular, seed, gx, gy (global origin so separate calls
// line up), mask(x,y), shade(x,y) -> index offset, arris (0 none, 1 some top edges lit, 2 all), weather (share of stones),
// vary (0/1 stone-to-stone tone change). Mortar is always ONE tone under the stone.
export function masonry(img, x0, y0, w, h, R, o = {}) {
  const bh = o.bh || 10, base = o.base ?? 3, seed = o.seed || 1, sh = o.shade, mask = o.mask, gy = o.gy ?? y0, gx = o.gx ?? 0, rows = layout(o.bw || 19, !!o.regular), arris = o.arris ?? 0, wx = o.weather ?? 0.22, vary = o.vary ?? 1;
  for (let y = Math.max(0, y0); y < Math.min(img.h, y0 + h); y++) {
    const j = Math.floor((y - gy) / bh), ly = y - gy - j * bh, row = rows[mod(j, rows.length)], P = row.P;
    for (let x = Math.max(0, x0); x < Math.min(img.w, x0 + w); x++) {
      if (mask && !mask(x, y)) continue;
      const xx = x - gx + row.off, q = Math.floor(xx / P), m = xx - q * P, cell = q * row.K + row.cell[m], lx = row.lx[m], sw = row.sw[m]; let t;
      if (ly === bh - 1 || lx === sw - 1) t = base - 1;
      else {
        const hv = hash(cell, j, seed); t = base + (vary ? (hv < 0.13 ? -1 : hv > 0.9 ? 1 : 0) : 0);
        if (arris && ly === 0 && (arris > 1 || hash(cell, j, seed + 1) > 0.6)) t += 1;
        else if (hash(cell, j, seed + 3) < wx) {
          let cl = CL[Math.floor(hash(cell, j, seed + 4) * CL.length)]; if (sw - 3 < cl.w || bh - 3 < cl.h) cl = CL[1];
          if (sw - 3 >= cl.w && bh - 3 >= cl.h) { const ux = lx - 1 - Math.floor(hash(cell, j, seed + 5) * (sw - 2 - cl.w)), uy = ly - 1 - Math.floor(hash(cell, j, seed + 6) * (bh - 2 - cl.h)); if (ux >= 0 && uy >= 0 && ux < cl.w && uy < cl.h && cl.rows[uy][ux] === 'x') t += hash(cell, j, seed + 7) < 0.62 ? -1 : 1; }
        }
      }
      img.px(x, y, idx(R, t + (sh ? sh(x, y) : 0)));
    }
  }
}
// the coursed wall, the big dressed block of floors and plinths, and (below) the rubble that backs them
export const coursed = (img, x, y, w, h, R, o = {}) => masonry(img, x, y, w, h, R, { bh: 10, bw: 19, ...o });
export const dressed = (img, x, y, w, h, R, o = {}) => masonry(img, x, y, w, h, R, { bh: 16, bw: 32, regular: true, arris: 2, weather: 0.16, vary: 0, ...o });
// the face of the stone at (x, y) for the same options: used to seat hero stones exactly in the bond
export function stoneRect(x, y, o = {}) {
  const bh = o.bh || 10, gy = o.gy ?? 0, gx = o.gx ?? 0, rows = layout(o.bw || 19, !!o.regular), j = Math.floor((y - gy) / bh), row = rows[mod(j, rows.length)], xx = x - gx + row.off, m = mod(xx, row.P);
  return { x: x - row.lx[m], y: gy + j * bh, w: row.sw[m] - 1, h: bh - 1 };
}
// random rubble: small irregular stones, two tones and mortar, no lit edges, so it sits back
const rubNear = (x, y, cw, ch, seed) => { const k = ch / cw, gy = Math.floor(y / ch); let d1 = 1e9, d2 = 1e9, id = 0, px = 0, py = 0;
  for (let dj = -1; dj <= 1; dj++) { const cy = gy + dj, offx = cy & 1 ? cw >> 1 : 0, bx = Math.floor((x - offx) / cw); for (let di = -1; di <= 1; di++) { const cx = bx + di, sx = (cx + 0.25 + 0.5 * hash(cx, cy, seed)) * cw + offx, sy = (cy + 0.25 + 0.5 * hash(cx, cy, seed + 1)) * ch, ax = Math.abs(x + 0.5 - sx) * k, ay = Math.abs(y + 0.5 - sy), d = Math.max(ax, ay) * 0.75 + (ax + ay) * 0.25; if (d < d1) { d2 = d1; d1 = d; id = cx * 7919 + cy * 104729; px = sx; py = sy; } else if (d < d2) d2 = d; } }
  return [px, py, d2 - d1, id]; };
export const rubbleSite = (x, y, o = {}) => rubNear(x, y, o.cw || 11, o.ch || 8, o.seed || 1);
export function rubble(img, x0, y0, w, h, R, o = {}) {
  const cw = o.cw || 11, ch = o.ch || 8, base = o.base ?? 2, seed = o.seed || 1, sh = o.shade, mask = o.mask;
  for (let y = Math.max(0, y0); y < Math.min(img.h, y0 + h); y++) for (let x = Math.max(0, x0); x < Math.min(img.w, x0 + w); x++) {
    if (mask && !mask(x, y)) continue;
    const n = rubNear(x, y, cw, ch, seed), hv = hash(n[3], seed + 2); img.px(x, y, idx(R, (n[2] < 1.05 ? base - 1 : base + (!o.plain && hv > 0.84 ? 1 : 0)) + (sh ? sh(x, y) : 0)));
  }
}

// ---- hero stones: authored, placed by hand two or three to a screen. chars: d = two under, m = one under, l = one over,
// L = two over, o = the face tone; g/G/k = moss (grass ramp), i/I/j = iron.
const HG = {
  chipTR: ['lddddd', '.llddd', '...ldd', '....ld', '.....l'],
  chipBL: ['m....', 'dl...', 'ddl..', 'dddll', 'mdddd'],
  crack: ['d.........', 'dl........', '.d........', '.dl.......', '..d.......', '..d.......', '.d........', '.dl.......', '..d.......', '...d......', '...dl..dd.', '....d.d.l.', '....dd....', '....d.....', '.....d....', '.....dl...', '......d...', '......d...', '.......d..', '.......dl.', '........d.'],
  crackB: ['......d', '.....dl', '.....d.', '....d..', '....dl.', '...d...', '..dd...', '..d.l..', '.d.....', '.dl....', '.d.....', 'd......', 'dl.....', 'd......'],
  bell: ['..mmm..', '.ml..m.', '.m...ml', '.m...ml', 'm.....m', 'mmmmmmm', '.lldlll', '...m...'],
  arrow: ['m...m.', 'ml..ml', '.m.m.l', '..m.l.', '..ml..', 'mmmmm.', '.lllll'],
  ring: ['.jIj.', 'jI.Ij', '.iIi.', 'iI.ji', 'I...i', 'I...i', 'iI.ii', '.iij.', '..m..', '..m..', '..m..', '.mm..', '.m...', '.m...'],
  moss: ['...gG.......', '.GgGGg..gG..', 'GgggGGggGGg.', 'kggkgggkggg.', '.k.gk.k..kg.', '....k.....k.'],
  moss2: ['..Gg.', 'GgGGg', 'gkggk', '.k.k.', '.k...'],
};
export function heroStone(img, kind, x, y, R, o = {}) {
  const base = o.base ?? 3, ok = new Set(R), r = o.rect || stoneRect(x, y, o), I = E.iron, Gr = E.grass;
  const put = (xx, yy, c) => { if (ok.has(img.get(xx, yy)) || o.force) img.px(xx, yy, c); };
  const stamp = (g, sx, sy) => g.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; const c = ch === 'd' ? idx(R, base - 2) : ch === 'm' ? idx(R, base - 1) : ch === 'l' ? idx(R, base + 1) : ch === 'L' ? idx(R, base + 2) : ch === 'o' ? idx(R, base) : ch === 'g' ? Gr[3] : ch === 'G' ? Gr[4] : ch === 'k' ? Gr[2] : ch === 'i' ? I[2] : ch === 'I' ? I[4] : I[1]; put(sx + i, sy + j, c); } });
  if (kind === 'chipTR') stamp(HG.chipTR, r.x + r.w - 6, r.y);
  else if (kind === 'chipBL') stamp(HG.chipBL, r.x, r.y + r.h - 5);
  else if (kind === 'crack') stamp(HG.crack, r.x + (r.w >> 1) - 3, r.y + 1);
  else if (kind === 'crackB') stamp(HG.crackB, r.x + (r.w >> 1) - 2, r.y + 2);
  else if (kind === 'bell') stamp(HG.bell, r.x + (r.w >> 1) - 3, r.y + Math.max(0, (r.h - 8) >> 1));
  else if (kind === 'arrow') stamp(HG.arrow, r.x + (r.w >> 1) - 3, r.y + Math.max(0, (r.h - 7) >> 1));
  else if (kind === 'ring') stamp(HG.ring, r.x + (r.w >> 1) - 2, r.y + 1);
  else if (kind === 'moss') stamp(HG.moss, r.x + 1, r.y - 2);
  else if (kind === 'moss2') stamp(HG.moss2, r.x + r.w - 6, r.y - 2);
  else if (kind === 'patch') { // a repair in smaller, paler stones
    const sx = r.x + Math.round(r.w * 0.56), my = r.y + (r.h >> 1);
    for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) { const xx = r.x + i, yy = r.y + j, top = yy < my, joint = yy === my || (top ? xx === sx : xx === r.x + Math.round(r.w * 0.3)); put(xx, yy, idx(R, joint ? base - 1 : base + 1 + (top && xx > sx ? 1 : 0) - (!top && j === r.h - 1 ? 1 : 0))); }
  } else if (kind === 'hollow') { // a stone gone: the dark of the wall core, a lit sill, one fallen lump
    for (let j = 0; j < r.h; j++) for (let i = 0; i < r.w; i++) put(r.x + i, r.y + j, idx(R, j < 2 || i < 2 ? base - 3 : base - 2));
    for (let i = 0; i < r.w; i++) put(r.x + i, r.y + r.h, idx(R, base + 1));
    for (let j = 0; j < 3; j++) for (let i = 0; i < 5 - j; i++) put(r.x + r.w - 6 + i + (j ? 0 : 1), r.y + r.h - 3 + j, idx(R, j === 0 ? base : base - 1));
  }
}

// vertical cylinder shading for shafts: ramp offset for u in [0,1] across the width (lit from the right-front)
export const cylTone = (u) => (u < 0.1 ? -2 : u < 0.26 ? -1 : u < 0.56 ? 0 : u < 0.8 ? 1 : u < 0.92 ? 2 : 0);

export function column(img, cx, yTop, yBot, w, R, o = {}) {
  const base = o.base ?? 4, x0 = Math.round(cx - w / 2), fl = o.flutes ?? Math.max(3, Math.round(w / 4));
  for (let y = yTop; y < yBot; y++) for (let i = 0; i < w; i++) {
    const u = (i + 0.5) / w; let t = base + cylTone(u);
    const f = (i * fl / w) % 1; if (w >= 10 && f < 1 / (w / fl) && i > 1 && i < w - 2) t -= 1; // flute shadow
    if (o.shade) t += o.shade(x0 + i, y);
    img.px(x0 + i, y, idx(R, t));
  }
  for (let y = yTop + (o.drum || 40); y < yBot - 8; y += o.drum || 40) for (let i = 0; i < w; i++) { img.px(x0 + i, y, idx(R, base - 2 + (o.shade ? o.shade(x0 + i, y) : 0))); img.px(x0 + i, y + 1, idx(R, base + cylTone((i + 0.5) / w) + 1 + (o.shade ? o.shade(x0 + i, y) : 0))); }
  const mould = (y, ww, hh, lift) => { const xx = Math.round(cx - ww / 2); for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { const u = (i + 0.5) / ww; img.px(xx + i, y + j, idx(R, base + lift + cylTone(u) + (j === 0 ? 1 : j === hh - 1 ? -2 : 0) + (o.shade ? o.shade(xx + i, y + j) : 0))); } };
  // capital: abacus, echinus, necking; base: torus, plinth
  mould(yTop, w + 8, 3, 1); mould(yTop + 3, w + 5, 3, 0); mould(yTop + 6, w + 2, 2, -1); mould(yTop + 9, w + 2, 1, 1);
  mould(yBot - 9, w + 2, 2, 0); mould(yBot - 7, w + 5, 3, 0); mould(yBot - 4, w + 8, 4, 1);
}

// ---------------------------------------------------------------- arches
// Pointed arch of clear width w and height h on the base line yb, struck from two centres (k = radius / width).
// archD is the offset of the concentric arch through a pixel: <= 0 inside the opening, 0..t in a ring t thick.
// Every order, ring and reveal of one arch is cut from this one field, so the curves nest without jaggies.
const geom = (w, h, k) => { const hw = w / 2, r = w * k, ox = hw - r, spring = h - Math.sqrt(r * r - ox * ox); return { hw, r, ox, spring, tmax: Math.atan2(h - spring, -ox) }; };
export const archD = (x, y, cx, yb, w, h, k = 0.95) => { const g = geom(w, h, k), dx = Math.abs(x + 0.5 - cx), dy = yb - (y + 0.5); if (dy < 0) return 1e6; return dy <= g.spring ? dx - g.hw : Math.hypot(dx - g.ox, dy - g.spring) - g.r; };
export const inArch = (x, y, cx, yb, w, h, k = 0.95) => archD(x, y, cx, yb, w, h, k) <= 0;
// the ring of voussoirs: individual stones in two tones, radial joints one tone under, a lit extrados, a keystone;
// below the springing the jamb is built of alternating long and short quoins.
export function archRing(img, cx, yb, w, h, k, R, o = {}) {
  const t = o.t || 8, base = o.base ?? 4, g = geom(w, h, k), n = Math.max(3, Math.round((g.tmax * g.r) / (o.len || 11))), kw = o.key ?? 4, jh = o.jh || 10, q = o.quoin ?? 4, mask = o.mask, sh = o.shade;
  for (let y = Math.floor(yb - h - t - 4); y < yb; y++) for (let x = Math.floor(cx - w / 2 - t - q - 1); x <= cx + w / 2 + t + q + 1; x++) {
    if (mask && !mask(x, y)) continue;
    const dxs = x + 0.5 - cx, dx = Math.abs(dxs), dy = yb - (y + 0.5), side = dxs > 0 ? 0 : -1, s = sh ? sh(x, y) : 0; let d, tone;
    if (dy <= g.spring) { // jamb quoins
      d = dx - g.hw; const c = Math.floor(dy / jh), long = c % 2 === 0, tt = t + (long ? q : 0); if (d <= 0 || d > tt) continue;
      tone = base + (long ? 0 : 1) + side; if (Math.floor(dy) % jh === 0 || d > tt - 1) tone = base - 1 + side; else if (Math.floor(dy) % jh === jh - 1) tone += 1;
    } else {
      d = Math.hypot(dx - g.ox, dy - g.spring) - g.r;
      const inKey = kw && dx < kw + Math.max(0, d) * 0.3 && d > -2.5 && d <= t + 2.5;
      if (inKey) { const edge = dx >= kw + Math.max(0, d) * 0.3 - 1; tone = base + 2 + (edge ? -3 : 0) + (d > t + 1.5 ? 1 : 0) + (d <= -1.5 ? -2 : 0) + (dxs < 0 && !edge ? -1 : 0); }
      else {
        if (d <= 0 || d > t) continue;
        const f = (Math.atan2(dy - g.spring, dx - g.ox) / g.tmax) * n, i = Math.floor(f), arc = (f - i) * (g.tmax / n) * (g.r + d);
        tone = base + (i % 2 ? 1 : 0) + side; if (arc < 1) tone = base - 1 + side; else if (d > t - 1) tone += 1; else if (d <= 1) tone -= 1;
      }
    }
    img.px(x, y, idx(R, tone + s));
  }
}
// the reveal of an opening: `orders` receding steps, each ow px deep. The left reveal faces the light, the right is in shade.
export function archReveal(img, cx, yb, w, h, k, R, o = {}) {
  const ow = o.ow || 5, n = o.orders || 2, base = o.base ?? 3, mask = o.mask;
  for (let y = Math.floor(yb - h - 2); y < yb; y++) for (let x = Math.floor(cx - w / 2 - 1); x <= cx + w / 2 + 1; x++) {
    if (mask && !mask(x, y)) continue;
    const d = -archD(x, y, cx, yb, w, h, k); if (d < 0 || d >= ow * n) continue;
    const ord = Math.floor(d / ow), f = d - ord * ow, left = x + 0.5 < cx, dy = yb - y;
    let tone = base - ord - (left ? 0 : 2); if (f < 1) tone -= 1; else if (f >= ow - 1) tone += 1; else if (dy % 10 === 0) tone -= 1;
    img.px(x, y, idx(R, tone));
  }
}

// ---------------------------------------------------------------- stairs
// Collision is a 45-degree ramp from (x0, yF) climbing to the right. The art is n steps of 8 x 8: step k has its
// tread at yF - 8k over x0 + 8k - 4 .. x0 + 8k + 3, so the ramp passes through the middle of every tread.
export const stepTop = (x, x0, yF, n) => yF - 8 * clamp(Math.floor((x - x0 + 4) / 8), 0, n);
export function steps(img, x0, yF, n, R, o = {}) {
  const b = o.base ?? 4, CP = E.carpet, Gd = E.gold;
  for (let x = x0; x < x0 + 8 * n + 4; x++) { // step ends and the wedge down to the string, then the raking string
    const top = stepTop(x, x0, yF, n), ramp = yF - (x - x0);
    for (let y = top; y < Math.min(yF, ramp + (o.string === false ? 10 : 18)); y++) { const d = y - ramp; img.px(x, y, idx(R, d < 12 ? b - 1 : d === 12 ? b + 2 : d === 13 || d === 14 ? b : d === 15 ? b + 1 : d === 16 ? b - 1 : b - 3)); }
  }
  for (let k = 1; k <= n; k++) { const sx = x0 + 8 * k - 4, y = yF - 8 * k;
    for (let i = -1; i < 8; i++) for (let j = 0; j < 8; j++) {
      if (i === -1 && j > 2) continue; // the nosing overhangs one pixel
      let c;
      if (o.carpet) c = j === 0 ? CP[i <= 0 ? 5 : 4] : j === 1 ? CP[i === -1 ? 4 : 3] : j === 2 ? CP[i === -1 ? 2 : 1] : j === 7 ? Gd[i === 0 ? 4 : i % 3 === 0 ? 2 : 3] : CP[i === 0 ? 3 : 2];
      else c = idx(R, j === 0 ? b + 3 : j === 1 ? b + (i <= 0 ? 2 : 1) : j === 2 ? b - 2 : i === 0 ? b : j === 7 ? b - 2 : b - 1);
      if (i === -1 && j === 2 && !o.carpet) continue;
      img.px(sx + i, y + j, c);
    } }
}

// ---------------------------------------------------------------- chain: alternating 3x2 and 2x3 links along a sagging line
export function chain(img, x0, y0, x1, y1, R, sag = 9) {
  const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 3.4));
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag);
    if (i % 2) { img.px(x, y - 1, R[4]); img.px(x + 1, y - 1, R[3]); img.px(x, y, R[3]); img.px(x + 1, y, R[1]); img.px(x, y + 1, R[2]); img.px(x + 1, y + 1, R[1]); }
    else { img.px(x - 1, y, R[5]); img.px(x, y, R[4]); img.px(x + 1, y, R[3]); img.px(x - 1, y + 1, R[2]); img.px(x, y + 1, R[1]); img.px(x + 1, y + 1, R[1]); } }
}

// ---------------------------------------------------------------- ground
// Earth in section: three strata under the turf whose seams wander (authored step lists), ink below. Rocks and
// story props are stamped by the room painter.
const SEAM = [[0, 0, 1, 1, 2, 2, 1, 0, 0, -1, -1, 0, 1, 2, 3, 3, 2, 1, 1, 0, -1, -2, -1], [1, 0, 0, -1, -2, -2, -1, 0, 2, 3, 3, 2, 2, 1, 0, 0, 1, 1, 0, -1, -1, 0, 2, 2, 1, 0, -1, -1, 0], [0, 1, 3, 4, 4, 2, 1, 1, 0, -2, -3, -3, -1, 0, 0, 1, 2, 2, 0, -1, 0, 1, 1, 3, 2, 0, 0, -1, -2, -1, 0]];
const seam = (k, x) => SEAM[k][mod(Math.floor(x / (7 + k * 2)), SEAM[k].length)];
export function earth(img, x0, y0, w, h, o = {}) {
  const R = E.earth;
  for (let x = Math.max(0, x0); x < Math.min(img.w, x0 + w); x++) {
    const top = o.topAt ? o.topAt(x) : o.top ?? y0, s1 = 7 + seam(0, x), s2 = 15 + seam(1, x), s3 = 24 + seam(2, x);
    for (let y = Math.max(0, y0); y < Math.min(img.h, y0 + h); y++) {
      if (o.mask && !o.mask(x, y)) continue; const d = y - top;
      // each stratum has its own grain: flecks in the topsoil, long lenses in the clay, nothing in the dark
      let t = d < s1 ? 4 : d < s2 ? 3 : d < s3 ? 2 : d < s3 + 9 + seam(0, x + 40) ? 1 : 0;
      if (d === s1 - 1 || d === s2 - 1) t -= 1; // the seam itself: a dark line riding on the next bed
      else if (d < s1 && d > 1 && mod(x * 3 + d * 7, 23) < 2 && hash(x >> 2, d >> 1, 5) > 0.5) t += 1;
      else if (d > s1 && d < s2 - 2 && mod(x + d * 11, 37) < 9 && mod(d + seam(1, x), 4) === 0) t -= 1;
      else if (d > s2 && d < s3 - 2 && mod(x + d * 5, 53) < 14 && mod(d, 5) === 2) t += 1;
      img.px(x, y, idx(R, t));
    }
  }
}
// faceted rocks: flat lit top, shaded side, dark foot. dim lowers them for the deep beds.
const ROCKS = [['..llll...', '.lmmmmd..', 'lmmmmmdd.', 'mmmmmddd.', '.mdddk...'], ['.lll..', 'lmmmd.', 'mmmddd', '.mddk.'], ['...lll....', '.llmmmll..', 'lmmmmmmmd.', 'mmmmmmdddd', 'mmdmmddddk', '.mddddkk..'], ['.ll.', 'lmmd', 'mddk'], ['..lllll..', '.lmmmmmd.', '.mmmmddd.', '..mddk...']];
export function rock(img, x, y, kind, dim = 0, mask) { const g = ROCKS[kind % ROCKS.length], S = E.stone; g.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; if (mask && !mask(x + i, y + j)) continue; img.px(x + i, y + j, idx(S, (ch === 'l' ? 5 : ch === 'm' ? 4 : ch === 'd' ? 3 : 2) - dim)); } }); }
// things in the ground: a coffin end-on, a skull, long bones, a rib cage, roots
const BONE = Z.bone, WD = E.wood, BK = E.bark;
const BURIED = {
  coffin: { pal: { a: WD[1], b: WD[2], c: WD[4], d: WD[0], n: WD[0] }, g: ['....cccccc....', '...abbbbbbc...', '..abbbbbbbbc..', '.abbbbnnbbbbc.', 'abbbbbnnbbbbbc', 'abbbnnnnnnbbbc', 'abbbbbnnbbbbbc', '.abbbbnnbbbbc.', '.abbbbnnbbbbc.', '..abbbbbbbbc..', '..adbbbbbbdc..', '...dddddddd...'] },
  skull: { pal: { w: BONE[2], g: BONE[1], d: BONE[0], k: E.earth[0] }, g: ['..wwww..', '.wwwwwg.', 'wwwwwwgg', 'wkkwkkgg', 'wkkwkkgd', '.wwkwgg.', '.gwwwgd.', '..gkgk..', '..gggd..'] },
  femur: { pal: { w: BONE[2], g: BONE[1], d: BONE[0] }, g: ['gw.........g.', 'wwggggggggwwg', 'gd.........gd'] },
  femur2: { pal: { w: BONE[2], g: BONE[1], d: BONE[0] }, g: ['.......gw', '......gg.', '....ggd..', '..wgg....', 'wwgd.....', 'gd.......'] },
  ribs: { pal: { w: BONE[2], g: BONE[1], d: BONE[0] }, g: ['..gggggw..', '.g......g.', 'g.gggggw.g', 'g.g.....gd', '.g.ggggw.g', '.g.g....gd', '..g.gggw..', '..gd...gd.'] },
  rootA: { pal: { a: BK[1], b: BK[2], c: BK[3] }, g: ['..bbcb....', '..abbc....', '.abb.bc...', '.ab...bc..', 'ab.....bb.', 'ab......ab', 'a........b', 'a........a', '.a........'] },
  rootB: { pal: { a: BK[1], b: BK[2], c: BK[3] }, g: ['.bbc.', '.abc.', '..bb.', '..ab.', '.ab.b', '.a..b', 'a...a', 'a....'] },
  rootC: { pal: { a: BK[1], b: BK[2], c: BK[3] }, g: ['bbbcbb......', 'a..abbbc....', '.....a.bbc..', '.........bb.', '..........ab', '...........a'] },
};
export function buried(img, kind, x, y, flip = false) { const s = BURIED[kind], g = grid(s.g, s.pal); img.blit(flip ? g.flipX() : g, x, y); }
// tufts of grass that stand in front of the boots
const TUFTS = [['.b...b.', '.b.b.b.', 'bb.bbb.', '.bbbbbb'], ['b..', 'b.b', 'bbb'], ['..b....', '.b..b..', '.b.b...', 'bbbb.b.', '.bbbbb.'], ['.b.', 'bb.', '.bb'], ['...b.....b', '.b.b...b.b', '.bb.b.bb.b', 'bbbbbbbbb.']];
export function tuft(img, x, y, kind) { const g = TUFTS[kind % TUFTS.length], R = E.grass; g.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'b') img.px(x + i, y - g.length + 1 + j, R[j === 0 || (j > 0 && g[j - 1][i] !== 'b') ? 5 : j === g.length - 1 ? 3 : 4]); }); }

// ---------------------------------------------------------------- dead trees
// Four authored skeletons. Each limb is a tapered polyline drawn at its own angle; the crown is composed, not grown.
// limb: [w0, w1, [x, y], ...] with y up-negative from the foot. twig: [x, y, kind, flip].
const TWIG = [['......x', '.....x.', 'x...x..', '.x..x..', '..x.x..', '...x...', '...x...'], ['x.....', 'x..x..', '.x.x..', '.x.x.x', '..xxx.', '...x..', '...x..'], ['....xx', '...x..', 'x..x..', '.x.x..', '..xx..', '...x..'], ['.x...', '.x..x', '..x.x', '..xx.', '...x.']];
export const TREES = {
  // the gallows oak: one great level limb, snapped short, and a crown pushed to the west
  oak: { limbs: [[11, 7, [0, 5], [-1, -10], [-3, -24], [-2, -38], [2, -50]], [6, 3.4, [1, -44], [10, -52], [24, -56], [38, -54], [47, -57]], [2.4, 1, [24, -56], [28, -66], [35, -73], [37, -83]], [5, 1.4, [-1, -46], [-8, -58], [-18, -66], [-24, -78], [-22, -90]], [2, 1, [-18, -66], [-30, -69], [-40, -75]], [1.6, 1, [-24, -78], [-32, -85]], [4.5, 1, [2, -50], [4, -62], [1, -74], [5, -85], [3, -95]], [2, 1, [4, -62], [12, -69], [14, -79]], [3.6, 3, [-3, -27], [-10, -31]]],
    twigs: [[37, -84, 0, 0], [-22, -91, 1, 0], [-41, -76, 3, 1], [-33, -86, 2, 1], [3, -96, 1, 1], [14, -80, 0, 0]], knots: [[-3, -19], [0, -35]], snaps: [[48, -58, 1], [-11, -32, -1]] },
  // the fork: two slender arms and the gap between them
  fork: { limbs: [[7, 5, [0, 5], [1, -12], [0, -26], [-1, -36]], [4, 1, [-1, -36], [-7, -48], [-9, -62], [-14, -74], [-13, -85]], [4, 1, [-1, -36], [6, -46], [12, -58], [13, -70], [18, -81]], [1.8, 1, [-9, -62], [-18, -66], [-24, -64]], [1.8, 1, [12, -58], [22, -62], [28, -69]], [1.4, 1, [13, -70], [8, -78]], [2, 1, [1, -20], [10, -26], [16, -24]]],
    twigs: [[-13, -86, 1, 1], [18, -82, 0, 0], [-25, -65, 3, 1], [28, -70, 2, 0], [16, -25, 3, 0]], knots: [[0, -14]], snaps: [] },
  // the snag: a trunk broken off at head height with one limb left
  snag: { limbs: [[10, 7, [0, 5], [-1, -10], [1, -24], [0, -37]], [3, 1, [1, -22], [10, -30], [18, -30], [24, -36]], [2.2, 2, [-2, -30], [-8, -35]]],
    twigs: [[24, -37, 0, 0]], knots: [[0, -15]], snaps: [[0, -39, 0], [-9, -36, -1]] },
  // the reacher: a tall leaning tree with one long arm thrown east. Its arm is the branch that crosses the moon.
  reacher: { limbs: [[15, 9, [0, 6], [3, -20], [9, -50], [20, -78], [26, -98]], [7, 1.5, [26, -98], [36, -124], [52, -146], [72, -159], [92, -163], [110, -158], [121, -161]], [2, 1, [72, -159], [78, -171], [76, -181]], [1.6, 1, [110, -158], [116, -150], [115, -143]], [6, 1, [26, -98], [22, -120], [28, -142], [24, -160], [30, -175]], [2.4, 1, [22, -120], [8, -134], [2, -150]], [2, 1, [28, -142], [40, -152], [44, -165]], [4, 3.4, [5, -36], [-8, -44]], [2.4, 1, [15, -66], [30, -72], [38, -68]]],
    twigs: [[76, -182, 1, 0], [121, -162, 0, 0], [30, -176, 1, 1], [2, -151, 3, 1], [44, -166, 0, 0], [38, -69, 3, 0]], knots: [[5, -28], [12, -58], [22, -88]], snaps: [[-9, -45, -1]] },
};
export function deadTree(img, x, y, name, o = {}) {
  const T = TREES[name], R = o.ramp || E.bark, fl = o.flip ? -1 : 1, sc = o.scale || 1, pad = 150, w = 320, h = 260, m = new Uint8Array(w * h), ox = pad, oy = h - 24;
  const set = (px, py) => { px = Math.round(px) + ox; py = Math.round(py) + oy; if (px >= 0 && py >= 0 && px < w && py < h) m[py * w + px] = 1; };
  for (const [w0, w1, ...pts] of T.limbs) { let len = 0; for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); let run = 0;
    for (let i = 1; i < pts.length; i++) { const [ax, ay] = pts[i - 1], [bx, by] = pts[i], sl = Math.hypot(bx - ax, by - ay), steep = Math.abs(by - ay) >= Math.abs(bx - ax);
      for (let s = 0; s <= sl; s += 0.5) { const t = s / sl, ww = lerp(w0, w1, (run + s) / len) * sc, cx = lerp(ax, bx, t) * fl * sc, cy = lerp(ay, by, t) * sc; if (ww < 1.5) set(cx, cy); else for (let k = 0; k < Math.round(ww); k++) { const off = k - (Math.round(ww) - 1) / 2; if (steep) set(cx + off, cy); else set(cx, cy + off); } }
      run += sl; } }
  for (const [tx, ty, k, f] of T.twigs) { const g = TWIG[k], flip = (f ? -1 : 1) * fl; g.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'x') set(tx * fl * sc + (i - (row.length >> 1)) * flip, ty * sc - g.length + 1 + j); }); }
  // snapped ends: splinters standing off the break
  for (const [sx, sy, dirn] of T.snaps) { const d = dirn * fl; if (dirn === 0) { for (const [i, hh] of [[-4, 3], [-3, 6], [-2, 2], [-1, 4], [0, 1], [1, 5], [2, 7], [3, 2]]) for (let j = 0; j < hh; j++) set(sx * fl * sc + i, sy * sc - j); } else { set(sx * fl * sc + d, sy * sc - 2); set(sx * fl * sc + d * 2, sy * sc - 2); set(sx * fl * sc + d, sy * sc + 1); set(sx * fl * sc + d * 3, sy * sc); set(sx * fl * sc + d, sy * sc); set(sx * fl * sc + d * 2, sy * sc); } }
  const M = (px, py) => (px >= 0 && py >= 0 && px < w && py < h ? m[py * w + px] : 0);
  for (let py = 0; py < h; py++) for (let px = 0; px < w; px++) { if (!m[py * w + px]) continue;
    const r = !M(px + 1, py), l = !M(px - 1, py), u = !M(px, py - 1), d = !M(px, py + 1); let span = 1; for (let k = 1; k < 9 && M(px + k, py); k++) span++; for (let k = 1; k < 9 && M(px - k, py); k++) span++;
    let t;
    if ((l && r) || (u && d)) t = 2;                                       // a twig one pixel thick
    else if (r || (u && !l)) t = span >= 6 ? 4 : 3;                         // the moon side
    else if (span >= 6 && !M(px + 2, py)) t = 3;                           // second lit band on a trunk
    else if (l || d || (span >= 8 && !M(px - 2, py))) t = 1;               // the dark side
    else t = 2;
    if (span >= 7 && t === 2 && mod(px * 3 + py, 11) === 0 && mod(py, 3) === 0) t = 1; // bark furrows, sparse
    img.px(x + px - ox, y + py - oy, R[clamp(t + (o.lift || 0), 0, R.length - 1)]); }
  // knots: a dark eye with a lit lower lip
  for (const [kx, ky] of T.knots) { const X = x + Math.round(kx * fl * sc), Y = y + Math.round(ky * sc); for (const [i, j, t] of [[0, 0, 0], [0, 1, 0], [1, 0, 1], [-1, 0, 1], [0, -1, 1], [0, 2, 3], [1, 1, 3]]) img.px(X + i, Y + j, R[t]); }
}
// a fir as stacked ragged tiers; used for silhouettes with a moon rim
export function fir(img, x, yb, h, R, o = {}) {
  const r = rng(o.seed || 1), tiers = Math.max(4, Math.round(h / 9)), w0 = h * (o.fat || 0.34);
  for (let t = 0; t < tiers; t++) { const ty = yb - h + (t / tiers) * h * 0.92, th = h / tiers * 1.7, tw = w0 * ((t + 1.2) / tiers); for (let j = 0; j < th; j++) { const ww = tw * (j / th) + 1, jag = Math.floor(r() * 3); for (let i = -ww - jag; i <= ww + jag; i++) { const edge = i > ww * 0.45, top = j < 2; img.px(x + i, ty + j, idx(R, (o.base ?? 1) + (edge && top ? 2 : edge || (top && i > -ww * 0.2) ? 1 : 0) - (i < -ww * 0.5 ? 1 : 0))); } } }
  img.rect(x - 1, yb - h * 0.12, 2, h * 0.12 + 1, idx(R, 0));
}

// ---------------------------------------------------------------- sky
// Flat bands with hand-stepped edges. Only the two rows above each edge are dithered.
const BAND = [{ y: 34, c: 2, e: [0, 0, 1, 1, 1, 2, 3, 3, 2, 2, 1, 0, 0, -1, -1, -2, -2, -2, -1, 0, 1, 1, 0, 0, -1, -1, 0, 1, 2, 2, 1, 0] }, { y: 84, c: 3, e: [2, 2, 1, 0, 0, -1, -2, -2, -3, -3, -2, -1, 0, 0, 1, 2, 3, 3, 3, 2, 1, 1, 0, -1, -1, 0, 0, 1, 1, 2, 3, 2] }, { y: 152, c: 4, e: [-1, 0, 0, 1, 2, 2, 3, 2, 1, 1, 0, -1, -2, -2, -1, 0, 0, 0, 1, 2, 2, 1, 0, -1, -2, -3, -3, -2, -2, -1, -1, -1] }, { y: 214, c: 5, e: [0, 1, 1, 2, 2, 1, 0, -1, -1, -2, -1, 0, 1, 1, 0, 0, -1, -2, -2, -1, 0, 1, 2, 3, 3, 2, 1, 0, 0, -1, 0, 0] }];
// stars set by hand: [x, y, magnitude]. The seven of magnitude 3 to the upper left draw a bell.
const STARS = [[44, 30, 3], [56, 18, 3], [72, 14, 3], [88, 19, 3], [98, 31, 3], [36, 44, 3], [106, 45, 3], [71, 50, 2], [20, 12, 1], [128, 8, 1], [150, 26, 2], [171, 12, 1], [190, 40, 1], [213, 9, 2], [226, 30, 1], [248, 18, 1], [262, 48, 2], [283, 7, 1], [300, 28, 1], [318, 14, 2], [336, 41, 1], [470, 12, 1], [486, 34, 2], [502, 60, 1], [12, 70, 1], [60, 82, 1], [124, 62, 2], [160, 74, 1], [206, 66, 1], [240, 90, 1], [292, 72, 2], [322, 96, 1], [476, 88, 1], [28, 108, 1], [96, 112, 1], [180, 118, 1], [270, 124, 1], [140, 100, 1], [498, 118, 1], [8, 140, 1], [224, 146, 1]];
// the cloud that lies across the moon, as stacked wind-raked bars (see cloudMask); coordinates relative to the disc centre
const MOONCLOUD = [[-84, 20, 150, 6, 7, 3], [-40, 14, 84, 5, 5, 2], [-8, 9, 34, 4, 4, 2], [-112, 23, 60, 2, 10, 4], [40, 25, 70, 3, 8, 7], [-70, 11, 24, 2, 6, 2], [-128, 17, 36, 2, 8, 3]];
export function sky(w, h, o = {}) {
  const img = new Img(w, h), R = E.sky, M = E.moon, edge = (b, x) => { const f = x / 16, i = Math.floor(f), n = b.e.length; return Math.round(b.y + lerp(b.e[mod(i, n)], b.e[mod(i + 1, n)], f - i) * 2.2); };
  img.fill(0, 0, w - 1, h - 1, (x, y) => { let c = 1; for (const b of BAND) { const e = edge(b, x); if (y >= e) c = b.c; else if (y === e - 1 && (x + y) % 2 === 0) c = b.c; else if (y === e - 2 && x % 4 === (y % 2) * 2 && (y >> 1) % 2 === 0) c = b.c; } return R[c]; });
  const mx = o.moonX ?? 401, my = o.moonY ?? 55, mr = o.moonR ?? 27;
  for (const [x, y, mag] of STARS) { if (Math.hypot(x - mx, y - my) < mr + 16) continue; img.px(x, y, mag === 3 ? M[3] : mag === 2 ? M[1] : R[6]); if (mag === 3) for (const [i, j] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) img.px(x + i, y + j, R[6]); if (mag === 2) img.px(x + 1, y, R[5]); }
  // halo: two flat rings, hard edged
  img.ellipse(mx, my, mr + 11, mr + 11, (x, y) => { const d = Math.hypot(x + 0.5 - mx, y + 0.5 - my) - mr; return d > 5 ? (d > 10 && (x + y) % 2 ? 0 : R[3]) : R[4]; });
  img.blit(moon(mr), mx - mr, my - mr);
  // the designed cloud: dark where it crosses the disc, a bright upper lip where the moon catches it
  const cm = cloudMask(w, h, MOONCLOUD.map(([x, y, ...r]) => [mx + x, my + y, ...r]), false), C = E.cloud, A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? cm[y * w + x] : 0);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!cm[y * w + x]) continue; const dm = Math.hypot(x + 0.5 - mx, y + 0.5 - my), top = !A(x, y - 1), belly = !A(x, y + 1), near = dm < mr + 12;
    img.px(x, y, top ? (dm < mr + 2 ? M[1] : near ? C[5] : dm < mr + 46 ? C[4] : C[3]) : belly ? C[1] : dm < mr ? C[1] : !A(x, y - 2) && near ? C[3] : C[2]); }
  return img;
}
// the disc: hand-drawn seas, a soft-cornered terminator band on the lower left
const MARIA = [[-9, -10, 7, 5], [-14, -4, 5, 6], [-3, -2, 6, 4], [5, -12, 4, 3], [9, 3, 5, 4], [-6, 9, 6, 3], [2, 12, 3, 2], [13, -5, 2, 3]];
export function moon(r = 27) {
  const s = r * 2, img = new Img(s, s), c = r, M = E.moon;
  img.ellipse(c, c, r, r, (x, y, u, v) => { const lim = u * 0.55 - v * 0.6; let t = lim > -0.42 ? 3 : lim > -0.78 ? 2 : 1; for (const [mx, my, rx, ry] of MARIA) { const e = Math.hypot((x + 0.5 - c - mx) / rx, (y + 0.5 - c - my) / ry); if (e < 1) { t -= 1; break; } } return idx(M, t); });
  return img;
}
// Clouds are stacked bars: [x, y of the flat belly, length, thickness, left rake, right rake]. Each bar keeps a flat
// bottom; its top steps back in a long rake to the west (the wind) and a short one to the east (the moon side).
export function cloudMask(w, h, bars, wrap = true) {
  const m = new Uint8Array(w * h);
  for (const [x, yb, len, th, tl = 6, tr = 2] of bars) for (let k = 0; k < th; k++) { const a = x + Math.round(tl * Math.pow(k, 1.3)), b = x + len - Math.round(tr * Math.pow(k, 1.15)); for (let i = a; i < b; i++) { const X = wrap ? mod(i, w) : i, Y = yb - k; if (X >= 0 && X < w && Y >= 0 && Y < h) m[Y * w + X] = 1; } }
  return m;
}
export function clouds(w, h, bars, o = {}) {
  const img = new Img(w, h), R = E.cloud, m = cloudMask(w, h, bars), A = (x, y) => (y >= 0 && y < h ? m[y * w + mod(x, w)] : 0), lift = o.lift || 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!m[y * w + x]) continue;
    const top = !A(x, y - 1), east = !A(x + 1, y) || !A(x + 2, y), west = !A(x - 1, y) || !A(x - 3, y), belly = !A(x, y + 1) || !A(x, y + 2);
    // lit only where a top faces the moon (east); west tops stay in the body tone; the belly is one flat dark
    const t = top && east ? 4 : top && !west ? 3 : east && !belly ? 3 : belly ? 1 : !A(x, y - 2) && !west ? 3 : 2;
    img.px(x, y, idx(R, t + lift)); }
  return img;
}
export const CLOUDS = {
  // far layer (drawn at y = 4): two high streaks well above the moon and a long broken shelf under it. Nothing reaches the disc.
  far: [[30, 9, 92, 4, 9, 3], [58, 5, 40, 3, 6, 2], [300, 13, 110, 5, 8, 3], [336, 8, 50, 4, 5, 2], [452, 6, 44, 3, 7, 2],
    [0, 112, 150, 7, 7, 3], [44, 105, 84, 6, 5, 2], [84, 99, 34, 5, 4, 2], [128, 116, 74, 3, 10, 5], [-30, 117, 46, 2, 9, 4],
    [236, 122, 160, 8, 7, 3], [288, 114, 86, 7, 5, 2], [330, 107, 36, 5, 4, 2], [214, 126, 40, 2, 9, 4], [384, 127, 62, 3, 9, 6],
    [430, 108, 70, 5, 6, 3], [462, 103, 30, 4, 4, 2]],
  // near bank (drawn at y = 118): heavier heaps with flat bellies, their heads to the east
  near: [[6, 50, 190, 9, 6, 3], [58, 41, 118, 9, 5, 3], [110, 32, 56, 8, 4, 2], [-12, 55, 64, 3, 9, 4], [170, 56, 80, 4, 8, 6], [18, 38, 34, 3, 7, 3],
    [262, 46, 170, 10, 6, 3], [318, 36, 100, 10, 5, 3], [372, 26, 44, 8, 4, 2], [236, 52, 50, 3, 9, 4], [420, 54, 84, 4, 9, 6], [286, 30, 30, 3, 6, 3], [470, 40, 36, 4, 6, 3]],
};
// a ridge of firs for the parallax bands
export function treeline(w, h, seed, o = {}) {
  const img = new Img(w, h), r = rng(seed), R = o.ramp, hill = (x) => h - (o.ground ?? 30) - Math.sin((x / w) * Math.PI * 2 + seed) * (o.roll ?? 8) - Math.sin((x / w) * Math.PI * 6 + seed * 2) * (o.roll ?? 8) * 0.35;
  for (let x = 0; x < w; x++) for (let y = Math.round(hill(x)); y < h; y++) img.px(x, y, idx(R, (o.base ?? 1) - (y - hill(x) > 10 ? 1 : 0)));
  const n = Math.round(w / (o.gap || 14)); const list = [];
  for (let i = 0; i < n; i++) list.push([(i + r() * 0.8) * (w / n), (o.hMin ?? 26) + r() * (o.hVar ?? 26), r()]);
  list.sort((a, b) => a[1] - b[1]);
  for (const [x, th, k] of list) for (const dx of [-w, 0, w]) fir(img, Math.round(x + dx), Math.round(hill(((x % w) + w) % w)) + 3, th, R, { seed: seed + (x | 0), base: o.base ?? 1, fat: 0.26 + k * 0.1 });
  if (o.mist) img.fill(0, h - o.mist, w - 1, h - 1, (x, y) => { const v = (y - (h - o.mist)) / o.mist; return v > 0.72 ? E.mist[1] : v > 0.4 ? E.mist[0] : v > 0.32 && (x + y) % 2 ? E.mist[0] : 0; });
  return img;
}
// far mountains: flat faces. West faces fall in shadow, east faces carry a one-pixel moon rim.
export function mountains(w, h, seed) {
  const img = new Img(w, h), R = E.sky;
  const ridge = (x) => { const k = mod(x, w) / w, a = fbm(k * 6, 1, seed, 3), b = fbm((k - 1) * 6, 1, seed, 3); return Math.round((h * 0.2 + lerp(a, b, k * k * (3 - 2 * k)) * h * 0.75) / 2) * 2; };
  for (let x = 0; x < w; x++) { const top = ridge(x), east = ridge(x + 2) > ridge(x - 2), west = ridge(x + 3) < ridge(x - 3);
    for (let y = top; y < h; y++) { const d = y - top; img.px(x, y, d < 1 && east ? R[5] : west && d < 6 + mod(Math.floor(x / 5), 4) * 3 ? R[2] : R[3]); } }
  return img;
}

// ---------------------------------------------------------------- the far castle
// Castle Velscour on its crag: the emblem. Three planes painted back to front (far spires, the great hall and its
// towers, then the keep and the Bell Tower). It is a moonlit thing seen through haze: every tone is a blue from the
// sky, cloud or mist ramps and none is darker than the sky behind it, so it can never step in front of the playfield.
// Each plane has a shade, a body and a lit tone, and the shade of one plane is the body of the plane behind it.
// The moon stands EAST of the castle for the whole road (see drawSky), so east faces are lit and east edges rimmed.
export function farCastle(w = 280, h = 190) {
  const img = new Img(w, h), S = E.sky, CL = E.cloud, P = new Uint8Array(w * h), L = new Int8Array(w * h), F = 1, M = 2, N = 3, G = 4;
  const set = (p, x, y, l = 0) => { x |= 0; y |= 0; if (x >= 0 && y >= 0 && x < w && y < h) { P[y * w + x] = p; L[y * w + x] = l; } };
  const rect = (p, x, y, ww, hh, l = 0) => { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) set(p, x + i, y + j, l); };
  const tone = (x, y, ww, hh, d) => { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) if (x + i >= 0 && x + i < w && y + j >= 0 && y + j < h && P[(y + j) * w + x + i]) L[(y + j) * w + x + i] = d; };
  const lit = (x, y, ww, hh) => tone(x, y, ww, hh, 1), shade = (x, y, ww, hh) => tone(x, y, ww, hh, -1);
  const clear = (x, y) => { if (x >= 0 && y >= 0 && x < w && y < h) P[y * w + x] = 0; };
  // roofs. cone: a spire on a tower x..x+ww, apex `hh` above y. Its west face is in shade, its east face in the body tone.
  const cone = (p, x, y, ww, hh) => { for (let j = 0; j < hh; j++) { const k = j / hh, half = (ww / 2 + 1) * (1 - k), c = x + ww / 2; for (let i = Math.round(c - half); i < Math.round(c + half) || i === Math.round(c - half); i++) set(p, i, y - 1 - j, i < c - 0.5 && half > 1 ? -1 : 0); } };
  const hat = (p, x, y, ww, hh) => { rect(p, x - 2, y - 1, ww + 4, 1); rect(p, x - 1, y - 2, ww + 2, 1); cone(p, x, y - 2, ww, hh - 2); };
  const crenel = (p, x, y, ww, m = 3, g = 2) => { for (let i = 0; i < ww; i += m + g) rect(p, x + i, y - 2, Math.min(m, ww - i), 2); };
  const tops = (p, x, list, yb) => list.forEach((ty, i) => rect(p, x + i, ty, 1, yb - ty)); // an authored broken skyline

  // ---- far plane: needle spires, the west curtain stepping down the ridge, the viaduct to the low east tower.
  // Nothing east of x = 195 rises above y = 90: that is the air the moon travels through as the castle slides west.
  rect(F, 66, 62, 6, 90); cone(F, 66, 62, 6, 21); rect(F, 149, 46, 7, 106); cone(F, 149, 46, 7, 23); rect(F, 161, 70, 5, 80); cone(F, 161, 70, 5, 12);
  rect(F, 198, 100, 6, 52); cone(F, 198, 100, 6, 9);
  rect(F, 60, 78, 3, 70); cone(F, 60, 78, 3, 7); rect(F, 156, 60, 5, 4);
  rect(F, 34, 124, 36, 52); crenel(F, 34, 124, 36); rect(F, 14, 132, 22, 56); crenel(F, 14, 132, 22); rect(F, 24, 116, 7, 40); cone(F, 24, 116, 7, 7);
  rect(F, 202, 108, 62, 3); for (const px of [214, 230, 246]) { rect(F, px, 111, 2, 60); set(F, px - 1, 111); set(F, px + 2, 111); set(F, px - 2, 111); set(F, px + 3, 111); set(F, px - 1, 112); set(F, px + 2, 112); }
  rect(F, 258, 104, 8, 70); rect(F, 257, 102, 10, 2); cone(F, 258, 102, 8, 11);
  // ---- middle plane: the round west tower, the great hall with its transept gable, the broken east tower.
  // Slate roofs are in the shade tone, walls in the body tone, east faces and buttress edges lit.
  rect(M, 72, 84, 16, 70); hat(M, 72, 84, 16, 27); shade(72, 84, 3, 70); lit(83, 84, 5, 70); shade(72, 84, 11, 2);
  rect(M, 52, 126, 22, 28); for (let j = 0; j < 12; j++) rect(M, 51 + j, 125 - j, 24 - j * 2 + (j > 9 ? 1 : 0), 1, -1);
  rect(M, 92, 106, 72, 46); shade(92, 106, 72, 2); for (let j = 0; j < 20; j++) rect(M, 90 + Math.round(j * 0.36), 105 - j, 76 - Math.round(j * 0.72), 1, -1); // the long steep roof
  for (const dx of [104, 150]) { rect(M, dx, 90, 3, 3); set(M, dx + 1, 89); } // dormers
  for (let j = 0; j < 30; j++) rect(M, 116 + Math.round(j * 0.43), 105 - j, 26 - Math.round(j * 0.86), 1); set(M, 128, 74); set(M, 128, 73); set(M, 127, 74); set(M, 129, 74); // transept gable and its finial
  for (const bx of [95, 110, 145, 159]) { rect(M, bx, 112, 3, 40); rect(M, bx - 1, 124, 5, 28); rect(M, bx - 2, 138, 7, 14); lit(bx + 2, 112, 1, 12); lit(bx + 3, 124, 1, 14); lit(bx + 4, 138, 1, 14); } // stepped buttresses
  tops(M, 170, [80, 78, 76, 74, 74, 75, 81, 84, 83, 80, 75, 73, 73, 76, 85, 87], 152); shade(170, 73, 3, 80); lit(182, 73, 4, 80);
  rect(M, 186, 128, 20, 24); crenel(M, 186, 128, 20);
  // ---- near plane: the keep and gate, the causeway, and the Bell Tower
  rect(N, 140, 120, 54, 36); crenel(N, 140, 120, 54); shade(140, 120, 3, 36); shade(143, 123, 41, 1); lit(184, 118, 10, 38);
  for (const bx of [136, 191]) { rect(N, bx, 110, 7, 17); rect(N, bx + 1, 127, 5, 2); rect(N, bx + 2, 129, 3, 2); cone(N, bx, 110, 7, 10); }
  shade(136, 110, 2, 21); lit(195, 110, 3, 17);
  for (let i = 0; i < 70; i++) { const y = 144 + Math.round(i * 0.3); rect(N, 194 + i, y, 1, 3); set(N, 194 + i, y + 2, -1); } for (const [px, py] of [[212, 150], [234, 157], [254, 163]]) { rect(N, px, py, 3, 34); set(N, px - 1, py); set(N, px + 3, py); set(N, px - 2, py - 1 + 1); set(N, px + 4, py); set(N, px, py + 1, -1); set(N, px, py + 2, -1); shade(px, py + 3, 1, 31); }
  // the Bell Tower: battered foot, a stair turret clinging to the west flank, a corbelled belfry open to the sky
  // with the great bell hanging in it, corner pinnacles, and a spire knocked askew with its tip gone
  rect(N, 100, 142, 28, 14); rect(N, 102, 122, 24, 20); rect(N, 104, 78, 20, 44);
  shade(104, 78, 3, 44); shade(102, 122, 3, 20); shade(100, 142, 3, 14); shade(107, 78, 11, 2); shade(107, 100, 11, 1);
  lit(118, 78, 6, 44); lit(120, 122, 6, 20); lit(122, 142, 6, 14);
  rect(N, 96, 40, 6, 66, -1); rect(N, 97, 106, 5, 3, -1); rect(N, 98, 109, 4, 2, -1); rect(N, 99, 111, 3, 2, -1); cone(N, 96, 40, 6, 13); // the turret stands in the tower's shadow
  rect(N, 102, 76, 24, 2); rect(N, 101, 74, 26, 2); rect(N, 101, 50, 26, 24); shade(101, 50, 2, 26); lit(121, 50, 6, 24); rect(N, 100, 48, 28, 2);
  rect(N, 100, 44, 2, 4); set(N, 100, 43); rect(N, 126, 44, 2, 4); set(N, 127, 43);
  // the spire leans east: the west flank climbs one pixel in two rows, the east flank one in four, so both run clean.
  // Its two faces meet on the line from the middle of the eave to the apex: west face body, east face lit.
  for (let j = 0; j < 36; j++) { const a = 101 + (j >> 1), b = 127 - (j >> 2), mid = 114 + Math.round(j / 8); for (let i = a; i <= b; i++) set(N, i, 47 - j, i > mid ? 1 : 0); }
  for (const [x, y] of [[118, 12], [119, 12], [119, 13]]) clear(x, y); set(N, 118, 11, 1); set(N, 118, 10, 1); // its broken tip
  for (let y = 53; y < 72; y++) for (let x = 107; x < 121; x++) if (inArch(x, y, 114, 72, 12, 18, 1.0)) clear(x, y);
  ['...x...', '..xxx..', '..xxx..', '.xxxxx.', '.xxxxx.', '.xxxxx.', 'xxxxxxx', 'xxxxxxx', '.......', '...x...'].forEach((row, j) => { for (let i = 0; i < 7; i++) if (row[i] === 'x') set(N, 111 + i, 54 + j, i > 3 ? 0 : -1); });
  rect(N, 127, 58, 12, 1); set(N, 127, 59); set(N, 128, 60); set(N, 129, 61); set(N, 127, 60); set(N, 127, 61); rect(N, 136, 59, 1, 2); rect(N, 135, 61, 3, 2); rect(N, 134, 63, 5, 1); set(N, 136, 65); // the outrigger and the passing bell
  // ---- the crag. Its skyline is authored: ledges, raking cliffs, and outcrops that rise in front of the wall feet so
  // the castle grows out of the rock. The face is built of buttresses (BUT: width, lean, depth of its ledge), each
  // with a shaded west flank and a lit east flank, broken by a ledge whose lip catches the moon; firs cling to the ledges.
  const CR = [[0, 186], [6, 186], [12, 180], [22, 180], [28, 172], [38, 172], [44, 166], [54, 166], [60, 158], [68, 158], [76, 152], [80, 148], [88, 148], [92, 152], [100, 152], [102, 156], [128, 156], [132, 150], [138, 150], [142, 154], [160, 154], [162, 156], [170, 156], [172, 154], [190, 154], [196, 150], [204, 150], [208, 156], [216, 156], [222, 162], [232, 162], [238, 170], [246, 170], [250, 174], [260, 174], [268, 182], [280, 184]];
  const BUT = [[13, 1, 7], [9, 0, 12], [15, -1, 5], [8, 1, 10], [12, 0, 15], [17, -1, 8], [10, 0, 4], [14, 1, 11], [9, -1, 6], [16, 0, 13], [11, 1, 9], [13, -1, 5], [8, 0, 14], [15, 1, 7], [12, -1, 11], [10, 0, 6], [17, 1, 9], [9, 0, 13], [14, -1, 5], [11, 0, 10], [16, 1, 8], [12, -1, 12], [10, 0, 6], [14, 0, 9]];
  const cragTop = (x) => { let i = 0; while (i < CR.length - 2 && CR[i + 1][0] <= x) i++; const [ax, ay] = CR[i], [bx, by] = CR[i + 1]; return Math.round(lerp(ay, by, (x - ax) / (bx - ax))); };
  for (let x = 0; x < w; x++) { const top = cragTop(x), rise = cragTop(x + 1) - top, fall = top - cragTop(x - 1);
    for (let y = top; y < h; y++) { const d = y - top, v = y - 150; let a = -4, l = 0;
      for (const [bw, lean, ledge] of BUT) { const a0 = a + lean * (v >> 2), a1 = a0 + bw; if (x < a1) { const lx = x - a0; l = v === ledge ? 1 : v === ledge + 1 || v === ledge + 2 ? -1 : lx < 2 ? -1 : lx >= bw - 3 && v < ledge + 12 ? 1 : 0; break; } a += bw; }
      if (d === 0 && rise >= 0 && fall >= 0) l = 2;                 // the lip of a ledge, and every slope that falls to the east
      else if (d < 3 && rise < 0) l = -1;                            // slopes that climb to the east turn from the moon
      else if (v > 26) l = Math.min(l, 0) - (v > 32 ? 1 : 0);       // the foot sinks into the firs
      set(G, x, y, Math.max(l, -1)); } }
  const FIR = [['..x..', '..x..', '.xx..', '.xxx.', '.xxx.', 'xxxxx', '..x..'], ['.x.', '.x.', 'xxx', 'xxx', '.x.'], ['..x..', '.xx..', '.xxx.', 'xxxx.', 'xxxxx', '..x..']];
  for (const [fx, k] of [[8, 1], [17, 0], [21, 2], [33, 1], [37, 0], [53, 2], [64, 1], [210, 1], [213, 0], [227, 2], [231, 0], [241, 1], [250, 0], [259, 2], [263, 1], [270, 0]]) { const g = FIR[k], yb = cragTop(fx + 2); g.forEach((row, j) => { for (let i = 0; i < row.length; i++) if (row[i] === 'x') set(G, fx + i, yb - g.length + 1 + j, i > 2 && j < g.length - 1 ? 0 : -1); }); }

  // ---- colour. tones per plane: shade, body, lit, rim
  const TN = [null, [S[4], S[4], CL[2], CL[2]], [S[4], CL[2], S[5], CL[3]], [CL[2], S[5], CL[3], E.mist[2]], [S[2], S[3], S[4], CL[2]]], A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? P[y * w + x] : 0);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const p = P[y * w + x]; if (!p) continue;
    const l = L[y * w + x], eastOpen = A(x + 1, y) < p, upOpen = A(x, y - 1) < p, westOpen = A(x - 1, y) < p;
    // the rim: east edges of everything west of the moon's path, and tops that do not also face west
    const isRim = p === G ? l === 2 : p === F && x >= 195 ? upOpen && !westOpen && !eastOpen : eastOpen || (p !== F && upOpen && !westOpen);
    img.px(x, y, TN[p][isRim ? 3 : l + 1]); }
  const AM = E.flame[3], DIM = E.gold[2], win = (x, y, ww = 1, hh = 2, c = AM) => img.rect(x, y, ww, hh, c);
  // Bell Tower: a stack of three lit slits and one low; the hall: two lit pairs and the rose; the keep: a cluster and the gate
  win(110, 88); win(110, 94); win(114, 91); win(108, 114, 1, 2, DIM); win(98, 62, 1, 2, DIM);
  win(100, 116, 1, 4); win(103, 116, 1, 4); win(151, 116, 1, 4); win(154, 116, 1, 4); win(137, 117, 1, 3, DIM);
  for (const [i, j] of [[-1, -2], [0, -2], [1, -2], [-2, -1], [2, -1], [-2, 0], [2, 0], [-2, 1], [2, 1], [-1, 2], [0, 2], [1, 2], [0, 0]]) img.px(128 + i, 92 + j, AM); img.px(127, 91, E.flame[2]); img.px(129, 91, E.flame[2]); img.px(127, 93, E.flame[2]); img.px(129, 93, E.flame[2]);
  win(150, 128); win(153, 128); win(152, 134); win(178, 130, 1, 2, DIM); win(165, 146, 3, 6, E.flame[2]); img.px(166, 145, E.flame[2]); win(166, 147, 1, 5, AM);
  win(79, 98); win(79, 104); win(82, 101, 1, 2, DIM); win(261, 112, 1, 2, DIM); win(152, 58, 1, 2, DIM); win(60, 134, 1, 2, DIM); win(64, 134, 1, 2, DIM);
  return img;
}

// ---------------------------------------------------------------- the house device and its banners
const BELL = ['....x....', '...xXx...', '..xxxXx..', '..xxxXx..', '..xxxXx..', '.xxxxXXx.', '.xxxxXXx.', 'xxxxxxXXx', '.........', '...xX....'];
// The back wall of a doorway's recess: the dark fill R[1] already laid there is cut into courses (a dark joint, a
// faintly lit arris under it), so the passage reads as masonry and not a void.
export function recessWall(img, x0, x1, y0, y1, R) {
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (img.get(x, y) !== R[1]) continue; const row = Math.floor((y - y0) / 13), k = (y - y0) % 13, u = (x + (row % 2) * 9) % 18;
    if (k === 12 || u === 0) img.px(x, y, R[0]); else if (k === 0 && u > 1) img.px(x, y, R[2]); }
}
export function bellDevice(img, cx, y, R = E.gold, b = 3) { BELL.forEach((row, j) => { for (let i = 0; i < 9; i++) { const ch = row[i]; if (ch !== '.') img.px(cx - 4 + i, y + j, idx(R, ch === 'X' ? b + 1 : b)); } }); }
// cloth hangs in fixed folds (a tone per column), with a gold selvedge, a swallowtail and the bell
const FOLD = [-1, 0, 1, 1, 0, 0, -1, 0, 1, 0, 0, 1, 1, 0, -1, 0, 1, 1, 0, 0];
export function banner(img, x, y, w, h, o = {}) {
  const R = o.ramp || E.carpet, Gd = E.gold;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const notch = j > h - 9 ? (j - (h - 9)) * 1.05 : 0; if (notch && Math.abs(i - w / 2 + 0.5) < notch) continue; const border = i === 1 || i === w - 2; img.px(x + i, y + j, border ? idx(Gd, 2 + (i > w / 2 ? 1 : 0)) : idx(R, 2 + FOLD[Math.floor((i * FOLD.length) / w)] - (i === 0 ? 1 : 0) - (j < 3 ? 1 : 0))); }
  for (let i = -2; i < w + 2; i++) { img.px(x + i, y - 2, Gd[4]); img.px(x + i, y - 1, Gd[2]); } img.px(x - 3, y - 2, Gd[3]); img.px(x + w + 2, y - 2, Gd[3]);
  bellDevice(img, x + (w >> 1), y + Math.round(h * 0.3), Gd, 3);
}


