// The title screen's own pictures (assets/title/*.png, drawn by src/title.js before anything else has loaded):
// the owner's logo (tools/art/title/source.png: the name in gold blackletter under a cracked bell in black ironwork)
// brought down to the game's pixel and onto the master ramps; and what stands behind it (tools/art/title/drowned.mjs).
// The cold light and the banks of fog the name used to stand in are the night the ending's words are read in (src/ending.js).
//   node tools/art/title.mjs <out dir>   writes them alone, for a look
import fs from 'node:fs';
import { inflateSync } from 'node:zlib';
import { Img, C, clamp, smooth, hash, fbm, bayer, rgb } from './px.mjs';
import { ENV as E, HERO as H, INK } from './palette.mjs';
import { bakeDrowned } from './title/drowned.mjs';

// ---- a plain PNG reader (8-bit RGB or RGBA, not interlaced): enough for the source picture
function readPNG(file) {
  const b = fs.readFileSync(file), w = b.readUInt32BE(16), h = b.readUInt32BE(20), n = b[25] === 6 ? 4 : 3, parts = [];
  if (b[24] !== 8 || (b[25] !== 2 && b[25] !== 6) || b[28]) throw new Error(file + ': want an 8-bit RGB(A) PNG, not interlaced');
  for (let p = 8; p + 12 <= b.length;) { const len = b.readUInt32BE(p); if (b.toString('ascii', p + 4, p + 8) === 'IDAT') parts.push(b.subarray(p + 8, p + 8 + len)); p += 12 + len; }
  const raw = inflateSync(Buffer.concat(parts)), st = w * n, px = new Uint8Array(st * h);
  for (let y = 0; y < h; y++) { const f = raw[y * (st + 1)], o = y * st;
    for (let i = 0; i < st; i++) { const v = raw[y * (st + 1) + 1 + i], a = i >= n ? px[o + i - n] : 0, u = y ? px[o - st + i] : 0, c = i >= n && y ? px[o - st + i - n] : 0;
      let pr = 0; if (f === 1) pr = a; else if (f === 2) pr = u; else if (f === 3) pr = (a + u) >> 1; else if (f === 4) { const q = a + u - c, pa = Math.abs(q - a), pb = Math.abs(q - u), pc = Math.abs(q - c); pr = pa <= pb && pa <= pc ? a : pb <= pc ? u : c; }
      px[o + i] = (v + pr) & 255; } }
  return { w, h, n, px };
}

// ---- the logo. The source is a painting on white, drawn about twice as fine as it looks; each of the game's pixels
// takes the mean of the paint under it (the white paper counted out), and that colour is then read as one of three
// materials and set on that material's ramp by how light it is. Nothing of the source's own colours is kept.
const WARM = [E.bronze[0], E.gold[0], E.gold[1], E.gold[2], E.gold[3], E.gold[4], E.gold[5]];   // the gold of the name and the bell's bronze
const IRON = [E.iron[0], E.iron[1], E.iron[2], E.iron[3], E.iron[4], E.iron[5]];
const PLUM = [INK, H.lining[0], H.scarf[1], H.scarf[2], H.scarf[3], H.scarf[4]];                 // the line round the letters, and the amethysts
const lum = (r, g, b) => 0.3 * r + 0.59 * g + 0.11 * b;
const lumC = (c) => { const [r, g, b] = rgb(c); return lum(r, g, b); };
const CUT = { warm: [34, 74, 112, 150, 186, 222], iron: [30, 52, 76, 104, 136], plum: [22, 44, 78, 120, 176] };
const tone = (ramp, cuts, l) => { let i = 0; while (i < cuts.length && l >= cuts[i]) i++; return ramp[i]; };
let SRC = null;
export function logo(height) {
  SRC = SRC || readPNG(new URL('./title/source.png', import.meta.url));
  const { w: sw, h: sh, n, px } = SRC;
  // the paper: white, and the grey fringe a JPEG leaves between it and the paint
  const paper = (o) => { const r = px[o], g = px[o + 1], b = px[o + 2], m = Math.min(r, g, b); return Math.max(r, g, b) - m < 46 ? smooth(clamp((m - 196) / 48)) : 0; };
  let x0 = sw, y0 = sh, x1 = 0, y1 = 0;
  for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) if (paper((y * sw + x) * n) < 0.5) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const k = (y1 - y0 + 1) / height, w = Math.round((x1 - x0 + 1) / k), img = new Img(w + 2, height + 2), kind = new Uint8Array((w + 2) * (height + 2));
  for (let j = 0; j < height; j++) for (let i = 0; i < w; i++) {
    let A = 0, R = 0, G = 0, B = 0, N = 0;
    for (let y = Math.floor(y0 + j * k); y < Math.min(sh, Math.floor(y0 + (j + 1) * k) + 0); y++) for (let x = Math.floor(x0 + i * k); x < Math.min(sw, Math.floor(x0 + (i + 1) * k)); x++) {
      const o = (y * sw + x) * n, a = 1 - paper(o); N++; if (a < 0.06) continue;
      A += a; R += px[o] - (1 - a) * 255; G += px[o + 1] - (1 - a) * 255; B += px[o + 2] - (1 - a) * 255; }   // the paint alone: a * its colour
    if (!N || A / N < 0.46) continue;
    const r = clamp(R / A, 0, 255), g = clamp(G / A, 0, 255), b = clamp(B / A, 0, 255), l = lum(r, g, b);
    const m = b - g > 10 && r - g > 4 ? 'plum' : r - b > 26 && r >= g - 4 ? 'warm' : l < 40 && r - b > 8 ? 'warm' : 'iron';
    // only an amethyst is bright purple, and they sit in the rule: the line round the letters stays plum. The rule is
    // all gold. The ironwork is a silhouette: two dark tones here, its rim light set below.
    const rule = j > height * 0.845, bellBox = (a, b2) => { const X = x0 + (a + 0.5) * k, Y = y0 + (b2 + 0.5) * k; return X > 592 && X < 698 && Y > 100 && Y < 222; };   // the bell is all bronze, its shaded side too
    let c; if (m === 'plum') c = rule && b >= 112 ? tone(PLUM, CUT.plum, l) : l < 24 ? INK : H.lining[0];
    else if (m === 'warm' || rule || bellBox(i, j)) c = tone(WARM, CUT.warm, m === 'warm' ? l : l * 0.8);
    else c = l < 58 ? IRON[1] : IRON[2];
    img.px(i + 1, j + 1, c); kind[(j + 1) * (w + 2) + i + 1] = m === 'plum' ? 1 : m === 'warm' ? 2 : 3;
  }
  // no single-pixel noise: a pixel none of whose four neighbours shares its colour takes the commonest colour beside it
  for (let pass = 0; pass < 2; pass++) { const d = img.d.slice();
    for (let y = 1; y <= height; y++) for (let x = 1; x <= w; x++) { const c = d[y * img.w + x]; if (!(c >>> 24)) continue;
      const nb = [d[y * img.w + x - 1], d[y * img.w + x + 1], d[(y - 1) * img.w + x], d[(y + 1) * img.w + x]]; if (nb.includes(c)) continue;
      const solid = nb.filter((q) => q >>> 24); if (solid.length < 3) continue;
      const cnt = new Map(); for (const q of solid) cnt.set(q, (cnt.get(q) || 0) + 1);
      const best = [...cnt.entries()].sort((a, b2) => b2[1] - a[1] || Math.abs(lumC(a[0]) - lumC(c)) - Math.abs(lumC(b2[0]) - lumC(c)))[0];
      if (best[1] >= 2) img.d[y * img.w + x] = best[0]; } }
  const W = img.w, at = (x, y) => img.d[y * W + x], isIron = (c) => c === IRON[1] || c === IRON[2];
  // the iron's rim light: one cold line along the top of every bar and scroll (the light is above, behind the bell)
  { const d0 = img.d.slice(); for (let y = 1; y <= height; y++) for (let x = 1; x <= w; x++) if (isIron(d0[y * W + x]) && !(d0[(y - 1) * W + x] >>> 24)) img.d[y * W + x] = IRON[4]; }
  // three grains of the bell's brown that the keying left on the iron beside it
  if (height > 110) for (const [x, y] of [[186, 22], [187, 22], [187, 23], [187, 37], [188, 38], [189, 38]]) if (img.d[y * W + x] >>> 24) img.d[y * W + x] = IRON[1];
  // the crack in the bell, keyed by hand (source pixels): one kinked fissure right of centre from the shoulder to the
  // lip, a short branch leaving it on the big bell; dark, with the light on its right-hand edge
  const sx = (v) => Math.round((v - x0) / k) + 1, sy = (v) => Math.round((v - y0) / k) + 1, dark = WARM[0], edge = WARM[5];
  for (const line of [[[652, 134], [657, 147], [651, 159], [658, 171], [654, 182], [660, 194]], ...(height > 110 ? [[[651, 159], [642, 167]]] : [])]) {
    const pts = []; for (let q = 0; q + 1 < line.length; q++) { const [ax, ay] = line[q], [bx, by] = line[q + 1], n2 = Math.max(Math.abs(sy(by) - sy(ay)), Math.abs(sx(bx) - sx(ax)), 1); for (let e = 0; e <= n2; e++) pts.push([Math.round(sx(ax) + ((sx(bx) - sx(ax)) * e) / n2), Math.round(sy(ay) + ((sy(by) - sy(ay)) * e) / n2)]); }
    for (const [x, y] of pts) if (at(x, y) >>> 24 && at(x + 1, y) >>> 24) { img.px(x, y, dark); } }
  { const d0 = img.d.slice(); for (let y = 1; y <= height; y++) for (let x = 1; x < w; x++) if (d0[y * W + x] === dark && sy(120) <= y && y <= sy(196) && sx(606) <= x && x <= sx(684) && d0[y * W + x + 1] !== dark && WARM.indexOf(d0[y * W + x + 1]) >= 3 && WARM.indexOf(d0[y * W + x + 1]) < 5 && height > 110) img.d[y * W + x + 1] = edge; }
  // the stones of the rule, set by hand where the source has them: a diamond with one highlight
  { const seen = new Set(), bright = (c) => PLUM.indexOf(c) >= 2, d0 = img.d.slice(), big = height > 110;
    const G = big ? ['..4..', '.453.', '45332', '.332.', '..2..'] : ['.4.', '453', '.2.'], r = G.length >> 1;
    for (let y = 1; y <= height; y++) for (let x = 1; x <= w; x++) { if (!bright(d0[y * W + x]) || seen.has(y * W + x)) continue;
      const st = [[x, y]]; seen.add(y * W + x); let n2 = 0, mx = 0, my = 0;
      while (st.length) { const [a, b] = st.pop(); n2++; mx += a; my += b; img.d[b * W + a] = H.lining[0];
        for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) { const xx = a + u, yy = b + v, id = yy * W + xx; if (xx > 0 && yy > 0 && xx <= w && yy <= height && !seen.has(id) && bright(d0[id])) { seen.add(id); st.push([xx, yy]); } } }
      const gx = Math.round(mx / n2), gy = Math.round(my / n2), gold = (x2) => WARM.indexOf(d0[gy * W + x2]) >= 2 || WARM.indexOf(d0[(gy + 1) * W + x2]) >= 2 || WARM.indexOf(d0[(gy - 1) * W + x2]) >= 2;
      if (n2 < 3 || ![3, 4, 5, 6].some(gold.bind(null)) && false) continue;
      if (![4, 5, 6, 7].some((q) => gold(gx - q)) || ![4, 5, 6, 7].some((q) => gold(gx + q))) { continue; }   // a stone sits in the bar, gold on both sides of it
      G.forEach((row, v) => [...row].forEach((ch, u) => { if (ch !== '.') img.px(gx - r + u, gy - r + v, PLUM[+ch]); })); } }
  // the ink line outside: the ironwork has none of its own, and the fog behind it is as dark as it is
  const d = img.d.slice(); for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (!(d[y * img.w + x] >>> 24) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => { const xx = x + a, yy = y + b; return xx >= 0 && yy >= 0 && xx < img.w && yy < img.h && d[yy * img.w + xx] >>> 24; })) img.d[y * img.w + x] = INK;
  return img;
}
// the same logo with the light on it: every tone a step up its own ramp (the sheen that crosses the name is cut from this)
export function lit(img) { const up = new Map(); for (const R of [WARM, IRON, PLUM]) R.forEach((c, i) => { if (!up.has(c)) up.set(c, R[Math.min(R.length - 1, i + 1)]); }); up.set(INK, INK); up.set(H.lining[0], H.lining[0]);   // the line round the letters takes no light
  const o = Img.from(img); o.recolor((c) => up.get(c) ?? c); return o; }

// the bell of the big name by itself, so that it can swing when it tolls (src/title.js): everything joined to its middle that is
// not iron, and what lies between its two sides on a row. Taken out and laid back it is the logo to the pixel
export function bellOf(img) { const W = img.w, O = new Img(W, img.h), cx = 172, X0 = 152, X1 = 194, Y0 = 17, Y1 = 60, on = new Set(), st = [[cx, 40]], iron = new Set(IRON);
  while (st.length) { const [x, y] = st.pop(), i = y * W + x; if (x < X0 || x > X1 || y < Y0 || y > Y1 || (y < 23 && Math.abs(x - cx) > 4) || (y < 41 && Math.abs(x - cx) > 14) || on.has(i) || !(img.d[i] >>> 24) || iron.has(img.d[i])) continue; on.add(i); st.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
  for (let y = Y0; y <= Y1; y++) { let a = 1e9, b = -1; for (let x = X0; x <= X1; x++) if (on.has(y * W + x)) { a = Math.min(a, x); b = Math.max(b, x); } if (b < 0) continue;
    const own = (e, d) => { let n = 0; while (n < 4 && img.d[y * W + e + d * (n + 1)] >>> 24) n++; return n < 4 ? n : 0; }; if (y > 23) { a -= own(a, -1); b += own(b, 1); }   // (its own dark edge goes with it, where there is air and not iron beyond)
    for (let x = a; x <= b; x++) O.d[y * W + x] = img.d[y * W + x]; }
  return O; }

// ---- the cold light: a moon-teal bloom in dithered bands whose hot core sits behind the bell (HOT, in the picture),
// its rim broken up into the night, and a few uneven beams falling from the bell down through the fog.
const GLOW = [E.sky[2], E.sky[3], E.sky[4], E.ice[2], E.ice[3], E.ice[4]];
export const HOT = [224, 78];
const BEAMS = [[-0.86, 0.085, 0.8], [-0.3, 0.05, 1], [0.2, 0.11, 0.9], [0.74, 0.06, 0.75]];   // angle from straight down, half-width, strength
export function glow(w, h) { const img = new Img(w, h), [cx, cy] = HOT;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx / (w * 0.5), dy / (dy < 0 ? cy * 1.05 : (h - cy) * 1.02));
    let ray = 0; if (dy > 4) { const a = Math.atan2(dx, dy); for (const [b, hw, st] of BEAMS) if (Math.abs(a - b) < hw) ray = Math.max(ray, st); }
    const n = fbm(x / 40, y / 22, 7, 3) - 0.5, t = (1 - r) * 0.98 + ray * 0.13 * clamp(1.25 - r) * clamp(Math.hypot(dx, dy) / 40) + n * (0.14 + 0.3 * clamp(r - 0.45)); if (t <= 0.02) continue;
    const f = clamp(t) * GLOW.length, i = Math.floor(f), fr = f - i, c = fr > 0.5 + (bayer(x, y) - 0.5) * 0.9 && i + 1 < GLOW.length ? GLOW[i + 1] : GLOW[Math.min(i, GLOW.length - 1)];
    if (i === 0 && fr < bayer(x, y) * 1.15 + 0.1) continue;   // the rim thins out into the night through two dither steps
    img.px(x, y, c); }
  return img; }

// ---- fog. Each layer is a density field (lattice noise that wraps across, stretched level, bent by a slower field
// so its skeins curl), and it is painted the way the art bible paints everything: hard-edged bands of tone, thin fog
// dark at the rim and deeper fog lighter inside, with the light catching its upper side. No screen, no dither: a
// screened fog over a dithered glow is static. Scraps too small to read as a cluster are dropped.
const lat = (x, y, s, px) => { const xi = Math.floor(x), yi = Math.floor(y), fx = smooth(x - xi), fy = smooth(y - yi), hv = (a, b) => hash(((a % px) + px) % px, b, s); return (hv(xi, yi) * (1 - fx) + hv(xi + 1, yi) * fx) * (1 - fy) + (hv(xi, yi + 1) * (1 - fx) + hv(xi + 1, yi + 1) * fx) * fy; };
function field(w, h, seed, o) { const sx = o.sx, sy = o.sy, P = Math.max(1, Math.round(w / sx)), d = new Float32Array(w * h), warp = o.warp ?? 0.9;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const u = (x / w) * P, v = y / sy;
    const bx = (lat(u * 0.5, v * 0.6, seed + 50, Math.max(1, P >> 1) || 1) - 0.5) * warp, bv = (lat(u, v * 0.8, seed + 60, P) - 0.5) * warp * 1.3;   // the bend: slow, and stronger up and down
    const n = lat(u + bx, v + bv, seed, P) * 0.58 + lat((u + bx) * 2, (v + bv) * 2.2, seed + 9, P * 2) * 0.3 + lat((u + bx * 1.5) * 4, (v + bv) * 4.6, seed + 21, P * 4) * 0.12;
    const t = (y + 0.5) / h, env = o.env === 'floor' ? clamp(t * 1.25) ** 1.5 * 1.25 : o.env === 'puff' ? Math.sin(t * Math.PI) ** 0.7 * (1 - Math.abs((x + 0.5) / w * 2 - 1) ** 2.2) : Math.sin(t * Math.PI) ** 0.75;
    d[y * w + x] = o.env === 'floor' ? n * 0.55 + env - (1 - o.dens) : (n - (1 - o.dens)) * 3.4 * env + (env - 1) * 0.25; }
  return d; }
// the field as band numbers (0 = clear air): by depth, a step lighter where its upper side faces the light; then
// tidied, so no pixel stands alone and no scrap or pinhole smaller than a cluster is left
function bands(w, h, d, n, o) { const B = new Uint8Array(w * h), wrap = o.env !== 'puff', X = (x) => (wrap ? (x + w) % w : x), at = (x, y) => (y < 0 || y >= h || x < 0 || x >= w ? 0 : d[y * w + x]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const v = d[y * w + x]; if (v <= 0.12) continue; const up = clamp((v - Math.max(0, at(x, y - 3))) * 1.6, -0.12, 0.3);
    B[y * w + x] = 1 + Math.min(n - 1, Math.floor(clamp((v - 0.12) / 0.95 + up) * n)); }
  const nb = (x, y) => [[X(x - 1), y], [X(x + 1), y], [x, y - 1], [x, y + 1]].filter(([a, b]) => a >= 0 && a < w && b >= 0 && b < h);
  // patches of one band smaller than MIN take the band beside them (clear air included)
  const MIN = o.min ?? 14; for (let pass = 0; pass < 2; pass++) { const seen = new Uint8Array(w * h);
    for (let i = 0; i < w * h; i++) { if (seen[i]) continue; const c = B[i], st = [i], cells = [], cnt = new Map(); seen[i] = 1;
      while (st.length) { const q = st.pop(); cells.push(q); for (const [a, b] of nb(q % w, (q / w) | 0)) { const j = b * w + a; if (B[j] === c) { if (!seen[j]) { seen[j] = 1; st.push(j); } } else cnt.set(B[j], (cnt.get(B[j]) || 0) + 1); } }
      if (cells.length >= MIN || !cnt.size) continue; const to = [...cnt.entries()].sort((p, q) => q[1] - p[1])[0][0]; for (const q of cells) B[q] = to; } }
  return B; }
function mist(w, h, B, R) { const img = new Img(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const b = B[y * w + x]; if (b) img.px(x, y, R[b - 1]); } return img; }
const NIGHTFOG = { far: [E.sky[2], E.sky[3], E.sky[4]], mid: [E.sky[3], E.sky[4], E.sky[5]], near: [E.sky[4], E.sky[5], E.mist[1], E.sky[6]] };
function fogs() { const out = {}, add = (name, w, h, seed, tone, o) => { out[name] = mist(w, h, bands(w, h, field(w, h, seed, o), NIGHTFOG[tone].length, o), NIGHTFOG[tone]); };
  add('fog_far', 512, 150, 3, 'far', { sx: 170, sy: 30, dens: 0.52, env: 'band', min: 40 });
  add('fog_mid', 512, 120, 11, 'mid', { sx: 128, sy: 20, dens: 0.5, env: 'band', warp: 1.1, min: 30 });
  add('fog_near', 512, 96, 23, 'near', { sx: 128, sy: 22, dens: 0.62, env: 'floor', min: 30 });
  return out; }

// a four-point glint in three sizes, for the gold
export function glints() { const G = [E.ice[6], E.gold[5]], out = [];
  for (const r of [1, 2, 4]) { const s = r * 2 + 1, im = new Img(s, s); for (let k = -r; k <= r; k++) { im.px(r + k, r, G[Math.abs(k) > r / 2 ? 0 : 1]); im.px(r, r + k, G[Math.abs(k) > r / 2 ? 0 : 1]); } if (r > 2) for (const [a, b] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) im.px(r + a, r + b, G[0]); out.push(im); }
  return out; }

export const SIZES = { logo: 140, logo_s: 94 };   // the name alone before a button is pressed; smaller over the journeys
export function bakeTitle() {
  const big = logo(SIZES.logo), small = logo(SIZES.logo_s), name = logo(111), g = glints();
  return {
    name, name_lit: lit(name), logo: big, logo_lit: lit(big), logo_bell: bellOf(big), logo_s: small, logo_s_lit: lit(small),
    glow: glow(448, 250), ...fogs(), ...bakeDrowned(),
    glint0: g[0], glint1: g[1], glint2: g[2],
  };
}
if (import.meta.url === `file://${process.argv[1]}`) { const out = process.argv[2] || '/tmp/title'; for (const [k, im] of Object.entries(bakeTitle())) { im.save(`${out}/${k}.png`, 1); console.log(k, im.w, im.h); } }
