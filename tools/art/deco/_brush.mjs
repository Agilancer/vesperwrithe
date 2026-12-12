// Brushes for area props (tools/art/deco/<theme>.mjs): the part-map renderer of the tilesets (tools/art/tiles.mjs),
// turned (lathe) shapes, planks with grain, glass, flames, chains, books, bones, leaves, and a selective outline.
// The light is the castle's: ONE light from the upper right (rig.mjs LIGHT). Tops take +2, east faces +1, west faces
// and feet -1; round things are banded across their width (cylTone), never smooth-graded. Master ramps only.
import { Img, grid, lerp, clamp, hash } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
import { idx, cylTone, shifter, archD } from '../env.mjs';
import { LIGHT } from '../rig.mjs';

export { Img, grid, lerp, clamp, hash, idx, cylTone, archD, E, Z, HP };
const ALL = [...Object.values(E), ...Object.values(Z).filter(Array.isArray), ...Object.values(HP).filter(Array.isArray)];
const SH = shifter(ALL);
export const up = (c, d = 1) => SH(c, d), dn = (c, d = 1) => SH(c, -d);
const RAMP = new Map(); for (const R of ALL) R.forEach((c, i) => { if (!RAMP.has(c)) RAMP.set(c, [R, i]); });
const lum = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255);

// ---------------------------------------------------------------- the part map
// Draw silhouettes with part numbers, then render each part with its own ramp and shading mode:
// box (bevel lit from the upper right), cyl (rounded across its width), cylH (rounded top to bottom), ball (a sphere
// under LIGHT), flat. P.tone(x, y, lx, w) adds to a part's tone (bands, grain, carving).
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
  // a turned (lathe) profile about the centre line cx: pts = [[y, halfWidth], ...] from the top down, straight between
  turn(cx, pts, p) { for (let k = 0; k + 1 < pts.length; k++) { const [ya, ha] = pts[k], [yb, hb] = pts[k + 1]; for (let y = ya; y < yb || (k === pts.length - 2 && y === yb); y++) { const hw = yb === ya ? hb : lerp(ha, hb, (y - ya) / (yb - ya)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) this.set(x, y, p); } } return this; }
  // a curved stroke through points (quadratic B-spline-ish via Catmull-Rom), width w
  curve(pts, p, w = 1, n = 40) { for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s <= n; s++) { const t = s / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.floor(x - (w - 1) / 2 + k), Math.floor(y - (w - 1) / 2 + j), p); } } return this; }
}
export function render(img, sh, parts, dx = 0, dy = 0) {
  const W = sh.w, H = sh.h, bb = {};
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const p = sh.m[y * W + x]; if (!p) continue; const b = bb[p] || (bb[p] = [x, y, x, y]); if (x < b[0]) b[0] = x; if (y < b[1]) b[1] = y; if (x > b[2]) b[2] = x; if (y > b[3]) b[3] = y; }
  for (let y = 0; y < H; y++) { let x = 0;
    while (x < W) { const p = sh.m[y * W + x]; if (!p) { x++; continue; } let e = x; while (e < W && sh.m[y * W + e] === p) e++;
      const P = parts[p]; if (P) for (let i = x; i < e; i++) {
        const same = (a, b) => sh.get(a, b) === p, top = !same(i, y - 1), bot = !same(i, y + 1), rt = !same(i + 1, y), lf = !same(i - 1, y); let t = P.b;
        if (P.mode === 'cyl') { t += cylTone((i - x + 0.5) / (e - x)); if (top) t += P.hi ?? 1; else if (bot) t -= P.lo ?? 1; }
        else if (P.mode === 'cylH') { let a = y, z = y; while (same(i, a - 1)) a--; while (same(i, z + 1)) z++; const v = (y - a + 0.5) / (z - a + 1); t += v < 0.12 ? 1 : v < 0.4 ? 2 : v < 0.62 ? 1 : v < 0.86 ? 0 : -1; if (rt) t += P.side ?? 1; else if (lf) t -= P.side ?? 1; }
        else if (P.mode === 'ball') { const b = bb[p], rx = (b[2] - b[0] + 1) / 2, ry = (b[3] - b[1] + 1) / 2, u = (i + 0.5 - b[0] - rx) / rx, v = (y + 0.5 - b[1] - ry) / ry, nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * LIGHT[0] + v * LIGHT[1] + nz * LIGHT[2]; t += l > 0.86 ? 2 : l > 0.6 ? 1 : l > 0.25 ? 0 : -1; }
        else if (P.mode === 'box') { if (top) t += P.hi ?? 2; else if (rt) t += P.rt ?? 1; if (bot) t -= P.lo ?? 1; else if (lf) t -= P.lf ?? 1; }
        if (P.tone) t += P.tone(i, y, i - x, e - x) || 0;
        img.px(i + dx, y + dy, P.R ? idx(P.R, t) : P.c);
      }
      x = e; } }
  return img;
}
// one call: a fresh image, a shape drawn by fn(sh), rendered with parts
export function part(w, h, fn, parts) { const img = new Img(w, h), sh = new Shape(w, h); fn(sh); return render(img, sh, parts); }

// ---------------------------------------------------------------- outline
// Selective outline (ART_BIBLE rule 5): the area's deep dark outside; on the top and east sides, where the light
// falls, the darkest tone of the ramp it borders (unless that dark is too light to read as a line).
export function outline(img, OL, o = {}) {
  const src = new Uint32Array(img.d), w = img.w, h = img.h, A = (x, y) => (x >= 0 && y >= 0 && x < w && y < h ? src[y * w + x] : 0), lo = lum(OL) + (o.lift ?? 34);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    if (A(x, y) >>> 24) continue;
    const l = A(x - 1, y), r = A(x + 1, y), u = A(x, y - 1), d = A(x, y + 1);
    if (!((l | r | u | d) >>> 24) && !(o.diag && ((A(x - 1, y - 1) | A(x + 1, y - 1) | A(x - 1, y + 1) | A(x + 1, y + 1)) >>> 24))) continue;
    if (o.only && !o.only(x, y)) continue;
    let c = OL; const lit = o.sel !== false && ((d >>> 24 && !(u >>> 24)) || (l >>> 24 && !(r >>> 24)));
    if (lit) { const n = d >>> 24 ? d : l, e = RAMP.get(n); if (e && lum(e[0][0]) <= lo) c = e[0][0]; }
    img.d[y * w + x] = c;
  }
  return img;
}

// ---------------------------------------------------------------- small brushes
export const stamp = (img, rows, pal, x, y) => { rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const ch = r[i]; if (ch !== '.' && ch !== ' ' && pal[ch] !== undefined) img.px(x + i, y + j, pal[ch]); } }); return img; };
export const flipRows = (rows) => rows.map((r) => [...r].reverse().join(''));
// only where something is already painted
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
// a lit block: top +2, east +1, foot -1, west -1
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += 1; if (j === h - 1) t -= 1; else if (i === 0) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a plank (or a stack of boards) with grain in short clusters along it, joints every `bh` rows
export function planks(img, x, y, w, h, R, b, o = {}) { const bh = o.bh ?? h, seed = o.seed ?? 1, vert = o.vert;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = vert ? i : j, along = vert ? j : i, lane = a % bh, board = Math.floor(a / bh); let t = b;
    if (lane === bh - 1 && bh < (vert ? w : h)) t = b - 2; else if (lane === 0) t += 1;
    else { const g = hash(Math.floor((along + board * 7) / 5), board * 13 + lane, seed); if (g < 0.16 && lane > 0) t -= 1; }
    if (!vert && i === w - 1) t += 1; if (!vert && i === 0) t -= 1; if (vert && j === 0) t += 1; if (vert && j === h - 1) t -= 1;
    img.px(x + i, y + j, idx(R, t)); } return img; }
// a sphere under LIGHT, banded
export function sphere(img, cx, cy, r, R, b, o = {}) { for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy) / (o.ry ? o.ry : r) * (o.ry ? 1 : 1); if (u * u + v * v > 1) continue; const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * LIGHT[0] + v * LIGHT[1] + nz * LIGHT[2]; img.px(x, y, idx(R, b + (l > 0.86 ? 2 : l > 0.6 ? 1 : l > 0.25 ? 0 : -1))); } return img; }
// a straight run of chain: alternating links, lit on the right
export function chainV(img, x, y0, y1, R = E.iron) { for (let y = y0, k = 0; y < y1; y += 3, k++) { if (k % 2) { img.px(x, y, R[3]); img.px(x, y + 1, R[2]); img.px(x, y + 2, R[1]); } else { img.px(x - 1, y, R[2]); img.px(x, y, R[4]); img.px(x + 1, y, R[3]); img.px(x - 1, y + 1, R[1]); img.px(x + 1, y + 1, R[2]); img.px(x - 1, y + 2, R[1]); img.px(x, y + 2, R[1]); img.px(x + 1, y + 2, R[2]); } } return img; }
export function chainS(img, x0, y0, x1, y1, R = E.iron, sag = 0) { const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 2.6)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); if (i % 2) { img.px(x, y, R[4]); img.px(x + 1, y, R[2]); } else { img.px(x, y, R[3]); img.px(x, y + 1, R[1]); } } return img; }
// a cord or rope: two tones, lit on the right
export function cord(img, x0, y0, x1, y1, R, b = 2, sag = 0) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); img.px(x, y, idx(R, b + ((i >> 1) % 2))); } return img; }
// a flame: three nested tongues, hard bands (the baked, still kind on a prop; the game adds its own live flame by `flame:`)
export function flame(img, cx, yb, h = 8, R = E.flame) { const w = Math.max(2, Math.round(h * 0.45));
  for (let j = 0; j < h; j++) { const v = j / h, hw = w * Math.sin(Math.min(1, (1 - v) * 1.25) * Math.PI * 0.62) * (v > 0.75 ? 0.6 : 1); for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) { if (Math.abs(i) > hw + 0.2) continue; const r = Math.abs(i) / Math.max(1, hw); img.px(cx + i, yb - 1 - j, R[r < 0.35 && v < 0.55 ? 4 : r < 0.7 && v < 0.8 ? 3 : v > 0.85 ? 1 : 2]); } } }
// a candle of wax, two pixels wide, lit on its east side; a wick on top. Its flame is the game's (flame: [[dx, dy]]).
export function candle(img, x, yb, h = 6, R = E.wax) { for (let j = 0; j < h; j++) { img.px(x, yb - 1 - j, R[1]); img.px(x + 1, yb - 1 - j, R[2]); } img.px(x, yb - h, R[2]); img.px(x + 1, yb - h - 1, E.iron[1]); return [x + 1, yb - h]; }
// leaves: little three-pixel-wide clusters, lit on the upper right
export const LEAF = [['.GG', 'gGg', 'kg.'], ['GG.', 'gGg', '.gk'], ['.G.', 'gGG', 'kg.'], ['GG', 'gG', 'k.']];
export function leaf(img, x, y, k = 0, R0 = E.grass, R1 = E.leaf, b = 3) { stamp(img, LEAF[k % LEAF.length], { G: idx(R0, b + 1), g: idx(R0, b), k: R1[2] }, x - 1, y - 1); }
// a skull from the front, lit from the upper right; s = 0 small (7 x 7), 1 large (9 x 9)
const SKULL = [['.xxxxx.', 'xxxxxXX', 'xkkxkkX', 'xkkxkkX', '.xxkxX.', '.xxxxx.', '..x.x..'], ['..xxxxx..', '.xxxxxxX.', 'xxxxxxxXX', 'xkkkxkkkX', 'xkkkxkkkX', '.xxxkxxX.', '..xxxxX..', '..xxxxx..', '..x.x.x..']];
export function skull(img, x, y, R, b, s = 0, eye = null) { const g = SKULL[s]; g.forEach((row, j) => { for (let i = 0; i < row.length; i++) { const ch = row[i]; if (ch === '.') continue; const c = ch === 'k' ? (eye || E.deep[0]) : idx(R, b + (ch === 'X' ? 1 : i === 0 || j === g.length - 1 ? -1 : 0)); img.px(x + i, y + j, c); } }); }
// a long bone between two points, knuckled at both ends
export function bone(img, x0, y0, x1, y1, R = Z.bone, b = 2) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2)), dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  for (let s = 0; s <= n; s++) { const t = s / n, x = x0 + dx * t, y = y0 + dy * t; img.px(Math.round(x), Math.round(y), idx(R, b + 1)); img.px(Math.round(x + nx * 0.9 + (ny > 0 ? 0 : 0)), Math.round(y + Math.abs(ny) * 0.9 + 0.4), idx(R, b)); }
  for (const [ex, ey] of [[x0, y0], [x1, y1]]) { const X = Math.round(ex), Y = Math.round(ey); img.px(X - 1, Y - 1, idx(R, b + 1)); img.px(X + 1, Y - 1, idx(R, b + 1)); img.px(X - 1, Y + 1, idx(R, b - 1)); img.px(X + 1, Y + 1, idx(R, b)); img.px(X, Y, idx(R, b + 1)); } }
// books
export const BOOKS = [[E.carpet, 2], [E.sky, 5], [E.grass, 3], [E.earth, 4], [E.hall, 4], [Z.shroud, 1], [E.bronze, 4]];
// a book lying flat, its spine to us: w wide, 3 or 4 rows, gilt bands
export function flatBook(img, x, yb, w, set, h = 3) { const [R, b] = set; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - h + j, j === h - 1 ? idx(R, b - 1) : (i === 2 || i === w - 3) && j > 0 ? E.gold[2] : idx(R, b + (j === 0 ? 1 : 0) + (i === w - 1 ? 1 : 0))); for (let i = 1; i < w - 1; i++) if (h >= 4) img.px(x + i, yb - h + 1, i === 1 ? E.wax[1] : E.wax[2]); }
// one standing spine
export function spine(img, x, yb, w, h, set, band = 1) { const [R, b] = set; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = idx(R, b + (i === 0 ? -1 : w >= 3 && i === w - 1 ? 1 : 0)); if (band && w >= 3 && i > 0 && (j === 2 || j === h - 3)) c = E.gold[2]; img.px(x + i, yb - h + j, c); } }
// glass: a turned vessel of glass with a liquid in it, a highlight on its upper right, the rim lit
export function glassVessel(img, cx, pts, liq, fillTo, o = {}) { const sh = new Shape(img.w, img.h); sh.turn(cx, pts, 1); const GL = o.glass || E.glass;
  const b = sh; for (let y = 0; y < img.h; y++) { let x0 = -1, x1 = -1; for (let x = 0; x < img.w; x++) if (b.get(x, y) === 1) { if (x0 < 0) x0 = x; x1 = x; } if (x0 < 0) continue; const w = x1 - x0 + 1;
    for (let x = x0; x <= x1; x++) { const u = (x - x0 + 0.5) / w, edge = x === x0 || x === x1; let c;
      if (liq && y >= fillTo) c = edge ? idx(liq, (o.lb ?? 1) - 1) : idx(liq, (o.lb ?? 1) + (u > 0.62 && u < 0.86 ? 1 : u < 0.2 ? -1 : 0) + (y === fillTo ? 1 : 0));
      else c = edge ? GL[x === x1 ? 3 : 1] : u > 0.62 && u < 0.84 && y < (fillTo ?? img.h) - 1 ? GL[o.hb ?? 2] : GL[o.gb ?? 0];
      img.px(x, y, c); } }
  // the highlight: a short bright streak inside the east shoulder
  if (o.hl !== false) { const hy = o.hy ?? pts[0][0] + 3; for (let y = hy; y < hy + (o.hlen ?? 4); y++) { let x1 = -1; for (let x = 0; x < img.w; x++) if (b.get(x, y) === 1) x1 = x; if (x1 > 1) img.px(x1 - 1 - (o.hin ?? 1), y, GL[5]); } }
  return img; }
// a grain of noise-free dither for glows: only for light and smoke (ART_BIBLE rule 3)
export const bay = (x, y) => [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5][((y & 3) << 2) | (x & 3)] / 16;

// ---------------------------------------------------------------- the kit's prop helpers
// build a prop: w x h, painter(img) -> optional extra; then the selective outline
export function prop(w, h, fn, OL, o = {}) { const img = new Img(w, h); fn(img); if (OL) outline(img, OL, o); if (o.after) o.after(img); return img; }
// the castle's device, the bell (9 x 10), centred on cx; the X cells take the light
const BELLG = ['....x....', '...xXx...', '..xxxXx..', '..xxxXx..', '..xxxXx..', '.xxxxXXx.', '.xxxxXXx.', 'xxxxxxxXx', '.........', '...xX....'];
export function bellG(img, cx, y, R, b) { BELLG.forEach((row, j) => { for (let i = 0; i < 9; i++) { const ch = row[i]; if (ch !== '.') img.px(cx - 4 + i, y + j, idx(R, b + (ch === 'X' ? 1 : 0))); } }); }

// a hanging mass of ivy: leaves in 2 x 2 clusters of three tones (lit to the upper right, dark gaps drawn as shapes),
// never single pixels. It hangs from (cx, y0), `w` wide at the top, `len` long, tapering to a ragged tip.
export function ivyMass(img, cx, y0, w, len, seed = 1, R0 = E.grass, R1 = E.leaf) {
  for (let j = 0; j < len; j++) { const v = j / len, bj = j >> 1, hw = Math.max(1, (w / 2) * (1 - v * v * 0.85) + (hash(bj, seed, 4) - 0.5) * 2.4), off = Math.round((hash(j >> 3, seed, 8) - 0.5) * 3 * v);
    for (let i = Math.round(-hw); i < Math.round(hw); i++) { const x = cx + i + off, bx = (x + (bj % 2)) >> 1, h = hash(bx, bj, seed), u = (i + hw) / (2 * hw);
      if (h < 0.14 && j > 1) { img.px(x, y0 + j, R1[2]); continue; }                                   // a gap in the leaves, in the shade
      let t = 3; if (u > 0.55 && h > 0.5) t = 4; if (u > 0.7 && h > 0.86 && v < 0.7) t = 5; if (u < 0.22 || h < 0.3) t = 2; if (j >= len - 2) t = Math.min(t, 3);
      img.px(x, y0 + j, t === 2 ? R1[3] : R0[t]); } }
}
