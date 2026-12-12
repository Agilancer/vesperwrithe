// Shared hands for the area props of the later castle (menagerie to spire): a part map painted by modes under the
// castle's one light (upper right, as the tilesets in tools/art/tiles.mjs), a selective outline, chains, rope, cloth,
// barrels, sacks, bones and candles. Everything is drawn on the pixel grid from the master ramps (tools/art/palette.mjs).
//
//   prop(k, at, paint, o)  one entry for decoPack (tools/art/deco/_kit.mjs). paint() returns an Img, or { img, flame }
//   where flame is a list of [x, y] canvas pixels the game's flame stands on (the wick's top); prop() turns them into
//   offsets from the prop's anchor. o: weight, layer.
import { Img, lerp, clamp } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
import { idx, cylTone, shifter } from '../env.mjs';
import { LIGHT } from '../rig.mjs';
export { idx, bellDevice } from '../env.mjs';

const ALL = [...Object.values(E), ...Object.values(Z).filter(Array.isArray), ...Object.values(HP)];
export const SH = shifter(ALL);
export const up = (c, d = 1) => SH(c, d), dn = (c, d = 1) => SH(c, -d);

export function prop(k, at, paint, o = {}) {
  const r = paint(), img = r.img || r, ox = Math.floor(img.w / 2), oy = at === 'ceil' ? 0 : img.h;
  const flame = r.flame && r.flame.map(([x, y]) => [x - ox, y - oy]);
  return { k, at, paint: () => img, ...(flame && flame.length ? { flame } : {}), ...o };
}

// ---------------------------------------------------------------- the part map
// Draw silhouettes with part numbers, then render each part with its own ramp (R), base index (b) and mode:
// box (a bevel: lit top, lit east edge, shaded foot and west edge), cyl (round across its width), cylH (round top to
// bottom), ball (a sphere under the light), flat. tone(x, y, i, n) adds to the index (i, n: place in the run).
export class Shape {
  constructor(w, h) { this.w = w; this.h = h; this.m = new Uint8Array(w * h); }
  set(x, y, p) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.m[y * this.w + x] = p; return this; }
  get(x, y) { return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.m[y * this.w + x] : 0; }
  rect(x, y, w, h, p) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.set(x + i, y + j, p); return this; }
  poly(pts, p) { let y0 = Infinity, y1 = -Infinity; for (const q of pts) { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
    for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(this.h - 1, Math.ceil(y1)); y++) { const yc = y + 0.5, xs = [];
      for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, p); }
    return this; }
  ell(cx, cy, rx, ry, p) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v <= 1) this.set(x, y, p); } return this; }
  line(x0, y0, x1, y1, p, w = 1) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2)); for (let s = 0; s <= n; s++) { const x = lerp(x0, x1, s / n), y = lerp(y0, y1, s / n); for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) this.set(Math.floor(x - (w - 1) / 2 + i), Math.floor(y - (w - 1) / 2 + j), p); } return this; }
  ring(cx, cy, r0, r1, p, a0 = -Math.PI, a1 = Math.PI) { for (let y = Math.floor(cy - r1); y <= cy + r1; y++) for (let x = Math.floor(cx - r1); x <= cx + r1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx); if (d >= r0 && d < r1 && a >= a0 && a <= a1) this.set(x, y, p); } return this; }
  // a curve through control points (quadratic), w px thick
  curve(pts, p, w = 1) { for (let k = 0; k + 2 < pts.length + 1 && k + 1 < pts.length; k += 2) { const a = pts[k], b = pts[k + 1], c = pts[k + 2] || pts[k + 1]; const n = 40; for (let s = 0; s <= n; s++) { const t = s / n, x = (1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * b[0] + t * t * c[0], y = (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * b[1] + t * t * c[1]; for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) this.set(Math.floor(x - (w - 1) / 2 + i), Math.floor(y - (w - 1) / 2 + j), p); } } return this; }
}
export function render(img, sh, parts, dx = 0, dy = 0) {
  const W = sh.w, H = sh.h, bb = {};
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const p = sh.m[y * W + x]; if (!p) continue; const b = bb[p] || (bb[p] = [x, y, x, y]); if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; }
  for (let y = 0; y < H; y++) { let x = 0;
    while (x < W) { const p = sh.m[y * W + x]; if (!p) { x++; continue; } let e = x; while (e < W && sh.m[y * W + e] === p) e++;
      const P = parts[p]; if (P) for (let i = x; i < e; i++) {
        const same = (a, b) => sh.get(a, b) === p, top = !same(i, y - 1), bot = !same(i, y + 1), rt = !same(i + 1, y), lf = !same(i - 1, y); let t = P.b;
        if (P.mode === 'cyl') { t += cylTone((i - x + 0.5) / (e - x)); if (top) t += P.hi ?? 1; else if (bot) t -= P.lo ?? 1; }
        else if (P.mode === 'cylH') { let a = y, z = y; while (same(i, a - 1)) a--; while (same(i, z + 1)) z++; const v = (y - a + 0.5) / (z - a + 1); t += v < 0.12 ? 1 : v < 0.4 ? 2 : v < 0.62 ? 1 : v < 0.86 ? 0 : -1; if (rt) t += 1; else if (lf) t -= 1; t -= 1; }
        else if (P.mode === 'ball') { const b = bb[p], rx = (b[2] - b[0] + 1) / 2, ry = (b[3] - b[1] + 1) / 2, u = (i + 0.5 - b[0] - rx) / rx, v = (y + 0.5 - b[1] - ry) / ry, nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * LIGHT[0] + v * LIGHT[1] + nz * LIGHT[2]; t += l > 0.86 ? 2 : l > 0.6 ? 1 : l > 0.25 ? 0 : -1; }
        else if (P.mode === 'box') { if (top) t += P.hi ?? 2; else if (rt) t += 1; if (bot) t -= P.lo ?? 1; else if (lf) t -= 1; }
        if (P.tone) t += P.tone(i, y, i - x, e - x);
        img.px(i + dx, y + dy, P.R ? idx(P.R, t) : P.c);
      }
      x = e; } }
  return img;
}
// paint one part at once: paint(img, w, h, (sh) => {...}, parts)
export const part = (img, fn, parts) => { const sh = new Shape(img.w, img.h); fn(sh); return render(img, sh, parts); };

// ---------------------------------------------------------------- outline and small things
// Selective outline: the shadow side (west, under) takes the area's line colour; where the light falls (over, east)
// the line is the darkest tone of the ramp it borders, so a lit edge is not ringed.
export function ol(img, OL, o = {}) {
  const src = new Uint32Array(img.d), w = img.w, h = img.h, A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? src[y * w + x] : 0);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (A(x, y) >>> 24) continue;
    const l = A(x - 1, y), r = A(x + 1, y), u = A(x, y - 1), d = A(x, y + 1);
    if (!(l >>> 24 || r >>> 24 || u >>> 24 || d >>> 24)) continue;
    if (o.skipBelow && y >= o.skipBelow) continue;
    let c = OL;
    if (!o.plain && (l >>> 24 || d >>> 24) && !(r >>> 24) && !(u >>> 24)) { const n = l >>> 24 ? l : d; c = dn(n, 4); if (c === n) c = OL; }
    img.d[y * w + x] = c;
  }
  return img;
}
export const stamp = (img, rows, pal, x, y) => { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch !== '.' && ch !== ' ' && pal[ch] !== undefined) img.px(x + i, y + j, pal[ch]); } }); return img; };
export const flipRows = (rows) => rows.map((r) => [...r].reverse().join(''));
export const box = (img, x, y, w, h, R, b, o = {}) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += 1; if (j === h - 1) t -= o.lo ?? 1; else if (i === 0) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; };
export const rivet = (img, x, y, R, b = 3) => { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); };

// a straight run of chain: alternating links, lit on the right
export function chainV(img, x, y0, y1, R = E.iron) { for (let y = y0, k = 0; y < y1; y += 3, k++) { if (k % 2) { img.px(x, y, R[3]); img.px(x, y + 1, R[2]); img.px(x, y + 2, R[1]); } else { img.px(x - 1, y, R[2]); img.px(x, y, R[4]); img.px(x + 1, y, R[3]); img.px(x - 1, y + 1, R[1]); img.px(x + 1, y + 1, R[2]); img.px(x - 1, y + 2, R[1]); img.px(x, y + 2, R[1]); img.px(x + 1, y + 2, R[2]); } } }
// a slack chain between two points, sagging by sag px
export function chainS(img, x0, y0, x1, y1, R = E.iron, sag = 0) { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 2.6)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); if (i % 2) { img.px(x, y, R[4]); img.px(x + 1, y, R[2]); } else { img.px(x, y, R[3]); img.px(x, y + 1, R[1]); } } }
// rope: a twisted line, two tones laid in short diagonal strands
export function rope(img, x0, y0, x1, y1, R, b = 3, sag = 0) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0))); let px = null, py = null;
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); if (x === px && y === py) continue; img.px(x, y, idx(R, b + ((i >> 1) % 2 ? 0 : 1) - (i % 4 === 3 ? 1 : 0))); px = x; py = y; } }
// a flame drawn into the art (embers, a baked fire): three nested tongues, hard bands
export function bakedFlame(img, cx, yb, h = 8, R = E.flame) { const w = Math.max(2, Math.round(h * 0.45));
  for (let j = 0; j < h; j++) { const v = j / h, hw = w * Math.sin(Math.min(1, (1 - v) * 1.25) * Math.PI * 0.62) * (v > 0.75 ? 0.6 : 1); for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) { if (Math.abs(i) > hw + 0.2) continue; const r = Math.abs(i) / Math.max(1, hw); img.px(cx + i, yb - 1 - j, R[r < 0.35 && v < 0.55 ? 4 : r < 0.7 && v < 0.8 ? 3 : v > 0.85 ? 1 : 2]); } } }
// a candle standing on (x, yb): w wide, h tall, wax lit on the right; returns the wick's top for the game's flame
export function candle(img, x, yb, h = 6, R = E.wax, w = 2) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - 1 - j, R[i === w - 1 ? (j === h - 1 ? 2 : 2) : i === 0 ? 0 : 1]); img.px(x + (w >> 1), yb - h - 1, E.iron[1]); return [x + (w >> 1), yb - h]; }

// ---------------------------------------------------------------- cloth
// Cloth hangs in folds: a tone per column (a fixed run, so folds read as cloth, not noise). o.bottom: 'swallow',
// 'point', 'straight', 'tatter', 'scallop' (a bat's wing), o.trim: a selvedge ramp, o.fold: the run.
const FOLD = [-1, 0, 1, 1, 0, 0, -1, 0, 1, 1, 0, -1, -1, 0, 1, 0];
export function cloth(img, x, y, w, h, R, b = 2, o = {}) {
  const fold = o.fold || FOLD, bot = o.bottom || 'straight', T = o.trim;
  const len = (i) => { const u = (i + 0.5) / w, c = Math.abs(u - 0.5) * 2;
    if (bot === 'swallow') return h - Math.max(0, 9 - c * 9) * (h > 30 ? 1 : 0.6);
    if (bot === 'point') return h - c * Math.min(10, w * 0.5);
    if (bot === 'tatter') return h - [0, 3, 5, 1, 0, 6, 2, 0, 4, 7, 1, 3][Math.floor(u * 12) % 12];
    if (bot === 'scallop') { const k = 3, f = (u * k) % 1; return h - 6 + Math.round(Math.sqrt(Math.max(0, 1 - (f * 2 - 1) ** 2)) * 6) - (c > 0.9 ? 0 : 0); }
    return h; };
  for (let i = 0; i < w; i++) { const L = Math.round(len(i)), f = fold[Math.floor((i * fold.length) / w) % fold.length];
    for (let j = 0; j < L; j++) { let t = b + f - (i === 0 ? 1 : 0) + (i === w - 1 ? 0 : 0) - (j < 2 ? 1 : 0) - (j >= L - 2 ? 1 : 0) + (o.tone ? o.tone(i, j) : 0);
      let c = idx(R, t); if (T && (i === 1 || i === w - 2)) c = idx(T, (o.tb ?? 2) + (i > w / 2 ? 1 : 0)); if (T && o.hem && j >= L - 2) c = idx(T, (o.tb ?? 2) + (j === L - 2 ? 1 : 0) - (i < 2 ? 1 : 0));
      img.px(x + i, y + j, c); } }
  return img;
}

// ---------------------------------------------------------------- vessels and stores
// a barrel standing: staves round across, two iron hoops, a lid ellipse
export function barrel(img, cx, yb, w, h, Wd = E.wood, I = E.iron, o = {}) {
  const sh = new Shape(img.w, img.h), x0 = Math.round(cx - w / 2);
  for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, bulge = Math.round(Math.sin(v * Math.PI) * (w * 0.08)), hw = Math.floor(w / 2) - 1 + bulge; sh.rect(Math.round(cx - hw), yb - h + j, hw * 2, 1, 1); }
  render(img, sh, { 1: { R: Wd, b: o.b ?? 2, mode: 'cyl', hi: 0, tone: (x, y, i, n) => (i % 4 === 0 && i > 0 && i < n - 1 ? -1 : 0) } });
  for (const hy of o.hoops || [yb - h + 3, yb - Math.round(h * 0.42), yb - 3]) for (let x = x0 - 2; x < x0 + w + 2; x++) if (img.get(x, hy) >>> 24) { const u = (x - x0) / w; img.px(x, hy, I[u > 0.7 ? 4 : u > 0.3 ? 3 : 2]); img.px(x, hy + 1, I[1]); }
  for (let x = x0 + 1; x < x0 + w - 1; x++) img.px(x, yb - h, Wd[o.lid ?? 4]);
  return img;
}
// a sack slumped on the floor, its neck tied
export function sack(img, cx, yb, w, h, R = Z.ragB, o = {}) {
  const sh = new Shape(img.w, img.h); sh.ell(cx, yb - h * 0.42, w / 2, h * 0.44, 1); sh.rect(Math.round(cx - w / 2) + 1, yb - Math.round(h * 0.4), w - 2, Math.round(h * 0.4), 1); sh.poly([[cx - 3, yb - h * 0.78], [cx + 3, yb - h * 0.78], [cx + 2, yb - h], [cx - 2, yb - h]], 2);
  render(img, sh, { 1: { R, b: o.b ?? 2, mode: 'ball' }, 2: { R, b: (o.b ?? 2) - 1, mode: 'box', hi: 1 } });
  for (let x = Math.round(cx - 3); x <= cx + 3; x++) img.px(x, Math.round(yb - h * 0.78), idx(o.tie || E.wood, x > cx ? 3 : 2));
  if (o.seam !== false) for (let j = Math.round(h * 0.35); j < h - 2; j += 3) img.px(Math.round(cx + w * 0.18), yb - j, idx(R, (o.b ?? 2) - 1));
  return img;
}
// a crate: frame boards round, planks across, a brace
export function crate(img, x, y, w, h, Wd = E.wood, b = 3, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const fr = i < 2 || i >= w - 2 || j < 2 || j >= h - 2; let t = b - 1 + (fr ? 1 : 0); if (!fr && (j - 2) % 5 === 4) t = b - 2; const dd = Math.abs((i - 2) - ((j - 2) * (w - 4)) / (h - 4)); if (!fr && o.brace !== false && dd < 1.5) t = b + (dd < 0.7 ? 1 : 0);
  if (i === w - 1 || j === 0) t += 1; if (i === 0 || j === h - 1) t -= 1; img.px(x + i, y + j, idx(Wd, t)); }
  for (const [a, c] of [[1, 1], [w - 3, 1], [1, h - 3], [w - 3, h - 3]]) img.px(x + a, y + c, E.iron[3]); return img; }

// ---------------------------------------------------------------- bones
const SKULL = ['..aaaa..', '.abbbba.', 'abbbbbba', 'abddbdba', 'abddbdbc', '.abbcbc.', '..bebe..', '..cccc..'];
export function skull(img, x, y, B = Z.bone, flip = false) { stamp(img, flip ? flipRows(SKULL) : SKULL, { a: B[2], b: B[3], c: B[1], d: E.deep[0], e: B[0] }, x, y); return img; }
const SKULLS = ['.aab.', 'abbbc', 'bddbc', '.bcb.']; // a small one, seen far
export function skullS(img, x, y, B = Z.bone) { stamp(img, SKULLS, { a: B[3], b: B[2], c: B[1], d: E.deep[0] }, x, y); return img; }
// a long bone at any angle: a two-pixel shaft, knuckled ends, lit along its upper edge
export function bone(img, x0, y0, x1, y1, B = Z.bone) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0)));
  for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t)); img.px(x, y, B[3]); img.px(x, y + 1, B[1]); }
  for (const [x, y] of [[x0, y0], [x1, y1]]) { img.px(x - 1, y, B[2]); img.px(x + 1, y, B[3]); img.px(x - 1, y + 1, B[1]); img.px(x + 1, y + 1, B[2]); img.px(x, y - 1, B[3]); }
  return img; }

// ---------------------------------------------------------------- straw and loose heaps
// straw: a heap of short strands in hard bands, the crest lit, stalks raking out of its edge
export function straw(img, x0, x1, yb, h, G = E.gold) { const w = x1 - x0;
  for (let x = x0; x < x1; x++) { const k = (x - x0 + 0.5) / w, hh = Math.max(1, Math.round(h * Math.pow(Math.sin(k * Math.PI), 0.7))); for (let j = 0; j < hh; j++) { const top = j >= hh - 1, band = ((x * 2 + j * 3) % 7 < 2) ? -1 : 0; img.px(x, yb - j, idx(G, (top ? 3 : j > hh - 4 ? 2 : 1) + band + (k > 0.55 && j > hh - 3 ? 1 : 0))); } }
  for (let k = 0; k < w / 5; k++) { const x = x0 + 2 + k * 5 + (k % 2), kk = (x - x0) / w, y = yb - Math.round(h * Math.pow(Math.sin(kk * Math.PI), 0.7)); const dir = kk < 0.5 ? -1 : 1; img.px(x, y, G[3]); img.px(x + dir, y - 1, G[k % 2 ? 3 : 2]); }
  return img; }
// lumps (coal, slag, stone shot, rubble): rounded blocks heaped, each lit as a ball
export function lumps(img, list, R, b = 2, o = {}) { for (const [cx, cy, rx, ry] of list) { const sh = new Shape(img.w, img.h); sh.ell(cx, cy, rx, ry ?? rx, 1); render(img, sh, { 1: { R, b, mode: 'ball', ...(o.tone ? { tone: o.tone } : {}) } }); } return img; }
