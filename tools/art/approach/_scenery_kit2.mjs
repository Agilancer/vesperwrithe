// The Castle Approach: kit for the wall, ceiling and front-layer scenery (parts _scenery_w / _x / _y / _z). Read-only for everyone else.
// The look (docs/briefs/art-approach.md): HEWN, PILED, BANNERED and GUARDED. Blue-violet columnar basalt (deep, stone 0..4, lit prism edges
// stone 5..6); warm-grey dressed and cyclopean stone (lampstone darks, limeH); blackened iron (iron 0..4) with rust in runs (Z.rust); blood-red
// cloth and paint (carpet, blood) carrying Velscour's black FLAME HORNS; wind-bent black thorn (bark, leaf); frost rime (marble 5..7) on whatever
// faces the sky. One light, the moon, upper right, cold: tops +2, east faces +1, west faces and feet -1. Warmth only at a lantern or a brazier
// (lampstone 4..7, flame), flagged with `flames`. Outline ink E.deep[0], selective (deco/_brush outline). Texture in 2..6 px clusters, never noise.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp };
export const OL = E.deep[0];
export const ST = E.stone, DP = E.deep, LS = E.lampstone, LH = E.limeH, CP = E.carpet, BL = E.blood, I = E.iron, BK = E.bark, LF = E.leaf, WD = E.wood,
  CL = E.cloud, MO = E.moon, FL = E.flame, MB = E.marble, IC = E.ice, WX = E.wax, CR = E.creamH, BZ = E.bronze, EA = E.earth, GR = E.grass, HL = E.hall;
export const BN = Z.bone, RG = Z.rag, RB = Z.ragB, RU = Z.rust, DT = Z.dirt;
// the warm grey of dressed and cyclopean stone (a warmer grey than the basalt, so the two read apart)
export const CY = [LS[0], LS[1], LS[2], LH[0], LH[1], LH[2], LH[3]];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const LX = 0.6, LY = -0.8;                       // the light, upper right (screen y down)
const litNormal = (tx, ty) => { let nx = -ty, ny = tx; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; } return [nx, ny]; };

// a prop: fn(img) paints (leave 1 px free round it for the outline) and may return flame points; after(img) paints over the outline
export function mk(w, h, fn, after, o = {}) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); if (after) after(img); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, at, paint, extra = {}) => ({ k, title, at, paint, ...extra });
// a wall item whose lowest edge sits `foot` px over the floor (the engine mounts wall pieces 48 px up): the baker crops, so the anchor carries the lift
export function lift(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)] }; }
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
// a view of img moved by (dx, dy), for painting a part of a piece in its own coordinates
export const shift = (img, dx, dy) => ({ w: img.w, h: img.h, d: img.d, px: (x, y, c) => img.px(x + dx, y + dy, c), a: (x, y) => img.a(x + dx, y + dy), get: (x, y) => img.get(x + dx, y + dy) });

// ---------------------------------------------------------------- iron
// a lit block (top +hi, east +1, foot -1, west -1)
export function block(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += 1; if (j === h - 1 && h > 1) t -= 1; else if (i === 0 && w > 2) t -= 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a flat bar: lit on top (horizontal) or east (vertical)
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
// a bolt or nail head, 2 x 2, lit upper right
export function bolt(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 2)); img.px(x + 1, y + 1, idx(R, b - 1)); }
// a square spike head driven into the rock, 3 x 3 (a domed hammered head: lit corner, dark foot)
export function spikeHead(img, x, y, R = I, b = 2) { const T = [[0, 1, 2], [-1, 0, 1], [-1, -1, 0]]; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(x + i, y + j, idx(R, b + T[j][i])); }
// rust: a run 1..2 wide down a face from (x, y), over painted pixels only, drifting one px right as it goes
export function rustRun(img, x, y, len, w = 2) { for (let j = 0; j < len; j++) for (let i = 0; i < w; i++) { const X = x + i + (j > len * 0.6 ? 1 : 0), Y = y + j; if (img.a(X, Y)) over(img, X, Y, j > len - 3 ? RU[0] : i === 0 ? RU[1] : RU[1]); } }
export function rustSpot(img, x, y, big = false) { over(img, x, y, RU[1]); over(img, x + 1, y, RU[2]); over(img, x, y + 1, RU[0]); over(img, x + 1, y + 1, RU[1]); if (big) { over(img, x + 2, y + 1, RU[1]); over(img, x + 1, y + 2, RU[0]); } }
// a round-bar ring seen face-on (hanging flat against the wall): centre, inner and outer radius; shaded as a torus under the light
export function ring(img, cx, cy, r0, r1, R = I, b = 3, o = {}) { const rm = (r0 + r1) / 2, hw = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d < r0 || d > r1) continue;
    if (o.skip && o.skip(x, y)) continue; const across = (d - rm) / hw, nx = (dx / d) * across, ny = (dy / d) * across, nz = Math.sqrt(Math.max(0, 1 - across * across)), l = nx * LX + ny * LY + nz * 0.55;
    img.px(x, y, idx(R, b + (l > 0.75 ? 2 : l > 0.35 ? 1 : l > -0.1 ? 0 : -1))); }
  return img; }
// one chain link: face-on (an oval ring, W x s) or edge-on (a bar), lit on the right
export function link(img, cx, cy, face, s = 7, b = 3, R = I) { if (face) { const W = Math.max(4, Math.round(s * 0.62)), x0 = Math.round(cx - W / 2), y0 = Math.round(cy - s / 2);
    for (let j = 0; j < s; j++) for (let i = 0; i < W; i++) { const ed = j === 0 || j === s - 1 || i === 0 || i === W - 1; if (!ed) continue; if ((i === 0 || i === W - 1) && (j === 0 || j === s - 1)) continue; img.px(x0 + i, y0 + j, idx(R, b + (j === 0 || i === W - 1 ? 1 : i === 0 || j === s - 1 ? -1 : 0))); } }
  else { const y0 = Math.round(cy - (s - 1) / 2); for (let j = 0; j < s - 1; j++) { img.px(Math.round(cx), y0 + j, idx(R, b + 1)); img.px(Math.round(cx) - 1, y0 + j, idx(R, b - 1)); } img.px(Math.round(cx), y0, idx(R, b + 2)); } }
// a hanging chain from (x, y0) down to about y1, links alternately face and edge; returns the y of the last link's foot
export function chain(img, x, y0, y1, o = {}) { const s = o.s ?? 7, sp = o.sp ?? s - 2; let k = 0; for (let y = y0 + s / 2; y <= y1 - s / 2 + 0.01; y += sp, k++) link(img, x, y, (k + (o.ph ?? 0)) % 2 === 0, s, o.b ?? 3, o.R || I); return Math.round(y0 + s / 2 + (k - 1) * sp + s / 2); }
// a slanting chain between two points (links along it, alternately face and edge); sag bows it down
export function chainS(img, x0, y0, x1, y1, o = {}) { const s = o.s ?? 6, L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(2, Math.round(L / (s - 2))), sag = o.sag ?? 0, R = o.R || I, b = o.b ?? 3;
  for (let k = 0; k <= n; k++) { const t = k / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag;
    if (k % 2 === 0) { for (const [i, j, d] of [[-1, -1, 0], [0, -1, 1], [1, -1, 1], [-1, 0, -1], [1, 0, 1], [-1, 1, -1], [0, 1, -1], [1, 1, 0]]) img.px(Math.round(x) + i, Math.round(y) + j, idx(R, b + d)); }
    else { img.px(Math.round(x), Math.round(y), idx(R, b + 1)); img.px(Math.round(x) + 1, Math.round(y), idx(R, b)); } } }
// a chain laid along any path (a loop, a swag): links every `sp` px along it, alternately a ring seen face-on and a link seen edge-on along the
// path; o.s the link size (5..8), o.b its base tone
export function chainPath(img, pts, o = {}) { const P = path(pts, 0.25), L = P[P.length - 1][2], s = o.s ?? 6, sp = o.sp ?? s - 2, b = o.b ?? 3, R = o.R || I, r1 = s * 0.42, r0 = Math.max(0.8, r1 - 1.45);
  for (let d = 0, k = 0; d <= L + 0.01; d += sp / 2, k++) { const q = P.find((p) => p[2] >= d) || P[P.length - 1], [x, y, , tx, ty] = q;
    if (k % 2 === 0) ring(img, x, y, r0, r1, R, b);
    else { const [nx, ny] = litNormal(tx, ty); for (let t = -s / 2 + 1; t <= s / 2 - 1; t++) { img.px(Math.round(x + tx * t), Math.round(y + ty * t), idx(R, b + 1)); img.px(Math.round(x + tx * t - nx), Math.round(y + ty * t - ny), idx(R, b - 1)); } } }
  return P; }
// a rock eye for a ceiling piece: a lead collar run into a drilled hole on the top row, an iron eye-bolt under it; x centre; returns the y under the eye
export function rockEye(img, x, w = 9) { for (let j = 0; j < 3; j++) for (let i = 0; i < w - j * 2; i++) { const X = x - (w >> 1) + j + i, t = j === 0 ? 4 : 3; img.px(X, j, MB[cl(t + (i > w - j * 2 - 3 ? 1 : 0) - (i < 2 ? 1 : 0), 0, 7)]); }
  for (let j = 3; j < 5; j++) { img.px(x, j, I[4]); img.px(x - 1, j, I[2]); } ring(img, x, 7, 1.4, 3.2, I, 3); return 10; }

// ---------------------------------------------------------------- lines: rope, twine, round bars, tapering strands
// a Catmull-Rom path through pts, sampled every `step` px: [[x, y, s(arc length), tx, ty]]
export function path(pts, step = 0.25) { const out = []; let s = 0, px = null, py = null;
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)], L = Math.hypot(p2[0] - p1[0], p2[1] - p1[1]), n = Math.max(2, Math.ceil(L / step));
    for (let k = 0; k <= n; k++) { if (i > 0 && k === 0) continue; const t = k / n, t2 = t * t, t3 = t2 * t, f = (a, b, c, d) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      const x = f(p0[0], p1[0], p2[0], p3[0]), y = f(p0[1], p1[1], p2[1], p3[1]); if (px !== null) s += Math.hypot(x - px, y - py); px = x; py = y; out.push([x, y, s]); } }
  for (let i = 0; i < out.length; i++) { const a = out[Math.max(0, i - 2)], b = out[Math.min(out.length - 1, i + 2)], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; out[i].push((b[0] - a[0]) / L, (b[1] - a[1]) / L); }
  return out; }
// laid rope along pts, w px thick: the strands show as diagonal dark notches every `lay` px, the lit side up-right
export function rope(img, pts, o = {}) { const w = o.w ?? 2, R = o.R || RG, b = o.b ?? 2, per = o.lay ?? 3, P = path(pts);
  for (const [x, y, s, tx, ty] of P) { if (o.from !== undefined && s < o.from) continue; if (o.to !== undefined && s > o.to) continue; const [nx, ny] = litNormal(tx, ty);
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, side = w === 1 ? 0 : (k === w - 1 ? 1 : k === 0 ? -1 : 0), notch = ((Math.floor(s + k) % per) + per) % per === per - 1;
      let t = b + side; if (notch && w > 1) t = b - 1 + (side > 0 ? 0 : side < 0 ? -1 : 0); img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, t)); } }
  return P; }
// a thin line or thong (1 px), two tones alternating in 2 px runs
export function twine(img, pts, R = RG, b = 2) { const P = path(pts, 0.3); for (const [x, y, s] of P) img.px(Math.round(x), Math.round(y), idx(R, b + (Math.floor(s / 2) % 2 ? 0 : 1))); return P; }
// a frayed rope end at (x, y) spreading toward (dx, dy): short strands, 2..4 px
export function fray(img, x, y, dx, dy, R = RG, b = 2) { const L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  [[-1, 3], [0, 4], [1, 3], [2, 2]].forEach(([o, len], i) => { for (let s = 0; s < len; s++) img.px(Math.round(x + ux * s + nx * (o + s * o * 0.35)), Math.round(y + uy * s + ny * (o + s * o * 0.35)), idx(R, b + (i === 1 ? 1 : i === 3 ? -1 : 0))); }); }
// a whipping across a rope: two pale rows (vertical rope) or columns
export function whip(img, x, y, w, vert = true) { for (let k = 0; k < 2; k++) for (let i = 0; i < w; i++) img.px(vert ? x + i : x + k, vert ? y + k : y + i, k === 0 ? RB[3] : RB[2]); }
// a round bar or pole between two points, w thick, banded across its width, the lit side up-right
export function pole(img, x0, y0, x1, y1, w, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, [nx, ny] = litNormal(dx / L, dy / L);
  const n = Math.ceil(L * 3); for (let s = 0; s <= n; s++) { const px = x0 + dx * s / n, py = y0 + dy * s / n, al = L * s / n;
    for (let k = 0; k < w; k++) { const off = k - (w - 1) / 2, u = (k + 0.5) / w; let t = b + (w >= 3 ? cylTone(u) : (k === w - 1 ? 1 : 0)); if (o.grain && H(Math.floor(al / 5), k, o.seed ?? 2) > 0.8 && k > 0 && k < w - 1) t -= 1; img.px(Math.round(px + nx * off), Math.round(py + ny * off), idx(R, t)); } }
  return img; }
// a tapering strand along pts (a thorn stem, a root, a horn): w0 wide at the start to w1 at the end, lit edge up-right, dark edge down-left.
// o.tone(s, L) adds to the base tone along it; returns the sampled path
export function strand(img, pts, w0, w1, R, b, o = {}) { const P = path(pts, 0.2), L = P[P.length - 1][2] || 1;
  for (const [x, y, s, tx, ty] of P) { const w = lerp(w0, w1, Math.pow(s / L, o.pw ?? 1)), n = Math.max(1, Math.round(w)), [nx, ny] = litNormal(tx, ty), add = o.tone ? o.tone(s, L) : 0;
    for (let k = 0; k < n; k++) { const off = k - (n - 1) / 2, u = n === 1 ? 0.5 : k / (n - 1); let t = b + add + (n >= 2 ? (u > 0.6 ? (o.lit ?? 1) : u < 0.34 && n >= 3 ? -1 : 0) : 0);
      img.px(Math.round(x + nx * off), Math.round(y + ny * off), idx(R, t)); } }
  return P; }

// ---------------------------------------------------------------- weather
// frost rime: on the upward-facing edge of whatever is painted in [x0, x1], broken into 2..5 px runs (where it is sheltered there is none);
// o.deep adds a second row on wide flats, o.dens the share of the edge that carries rime
export function rime(img, x0, x1, o = {}) { const seed = o.seed ?? 3, dens = o.dens ?? 0.6;
  for (let x = x0; x <= x1; x++) { const run = Math.floor((x + H(seed, 1, 7) * 5) / (3 + Math.floor(H(Math.floor(x / 4), seed, 2) * 3))); if (H(run, seed, 5) > dens) continue;
    for (let y = o.y0 ?? 0; y < img.h; y++) { if (!img.a(x, y)) continue; if (o.only && !o.only(x, y)) break; const right = H(run, seed, 9) > 0.45;
      img.px(x, y, right ? MB[7] : MB[6]); if (o.deep && img.a(x, y + 1) && img.a(x - 1, y) && img.a(x + 1, y) && H(run, seed, 11) > 0.4) img.px(x, y + 1, MB[5]); break; } } }
// a darker band over painted pixels: step every painted pixel in a rect down its own ramp (damp, a stain, the shadow under a lap)
const RAMPS = [ST, DP, LS, LH, CP, BL, I, BK, LF, WD, CL, MB, CR, BZ, EA, GR, BN, RG, RB, RU, DT, WX, HL], LOOK = new Map(); for (const R of RAMPS) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export function shade(img, x, y, w, h, d = 1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; const e = LOOK.get(img.get(X, Y)); if (e) img.px(X, Y, idx(e[0], e[1] - d)); } }
// wind-streaked lichen: a thin pale streak down a stone face (1 px wide, broken), over painted pixels only
export function lichen(img, x, y, len, seed = 1) { for (let j = 0; j < len; j++) { if (H(j >> 1, seed, 3) > 0.78) continue; const X = x + (j > len * 0.55 ? 1 : 0); over(img, X, y + j, j < 2 ? RB[3] : RB[2]); } }

// ---------------------------------------------------------------- Velscour's mark: two FLAME HORNS
// drawn one way across the area (the floor kit's `horns`, the large kit's `flameHorns`): two horns sweep up and out from a boss, thin at the
// tips and thick at the root, a flame rising between them clear of both. x horn, X the moonlit ridge of the east horn, f flame, F its lit core.
// s and m are the floor kit's own grids (11 x 8, 15 x 11); l (19 x 15) and xl (25 x 18) are the same construction pixelled larger.
export const HORNS = {
  s: ['x.........x', 'x....f....x', 'x...fFf...x', 'xx..fFf..xx', '.xx..f..xX.', '..xxx.xXx..', '...xxxXx...', '....xXx....'],
  m: ['x.............x', 'x.............x', 'x......f......x', 'xx....fff....xx', '.x....fFf....X.', '.xx..ffFff..xX.', '..xx..fFf..xX..', '..xxx.....xXx..', '...xxxx.xxXx...', '....xxxxxXx....', '......xXx......'],
  l: ['x.................X', 'x.................X', 'x........f........X', 'xx.......f.......xX', '.xx.....fFf.....xX.', '.xx.....fFf.....xX.', '.xx....ffFff....xX.', '..xx...ffFff...xX..',
    '..xx...ffFff...xX..', '...xxx..fff..xXx...', '...xxx...f...xXx...', '....xxxx...xxXx....', '.....xxxx.xxXx.....', '......xxxxxXx......', '........xXx........'],
  xl: ['x.......................X', 'x.......................X', 'x...........f...........X', 'xx..........f..........xX', 'xx.........fFf.........xX', '.xx........fFf........xX.', '.xx.......ffFff.......xX.',
    '.xxx......ffFff......xXx.', '..xxx....fffFfff....xXx..', '..xxx....fffFfff....xXx..', '...xxx...fffFfff...xXx...', '...xxxx...ffFff...xxXx...', '....xxxx...fff...xxXx....', '.....xxxx...f...xxXx.....',
    '......xxxxx...xxxXx......', '.......xxxxx.xxxXx.......', '.........xxxxxXx.........', '...........xXx...........'],
};
// put(x, y, ch) for every cell of the mark at size sz (ch: x horn, X lit ridge, f flame, F flame core), centred on cx with its top at y
export function horns(cx, y, sz, put) { const g = HORNS[sz], w = g[0].length, x0 = cx - (w >> 1); g.forEach((row, j) => { for (let i = 0; i < w; i++) if (row[i] !== '.') put(x0 + i, y + j, row[i]); }); return { w, h: g.length }; }
export const hornsSize = (sz) => ({ w: HORNS[sz][0].length, h: HORNS[sz].length });

// ---------------------------------------------------------------- cloth
// paint a mask (a Shape whose cells are part ids) as hanging cloth: parts[id] = { R, b, max? }; fold(x, y) in -1..1 is how much the cloth there
// faces the light (+1 lit crest, -1 the back of a fold): five hard bands, never a gradient
export function cloth(img, sh, parts, fold) {
  for (let y = 0; y < sh.h; y++) for (let x = 0; x < sh.w; x++) { const p = sh.get(x, y); if (!p) continue; const P = parts[p]; if (!P) continue;
    const f = fold(x, y); let t = P.b + (f > 0.84 ? 2 : f > 0.38 ? 1 : f < -0.78 ? -2 : f < -0.3 ? -1 : 0); if (P.max !== undefined) t = Math.min(t, P.max); if (P.min !== undefined) t = Math.max(t, P.min);
    img.px(x, y, idx(P.R, t)); } }

// ---------------------------------------------------------------- thorn
// a black-thorn stem along pts, w0 thick at the root to 1 at the tip; short paired spurs (the thorns) every `every` px leaning toward the tip,
// alternately on each side. Returns the path, for sprigs and leaves to hang on.
export function thorn(img, pts, w0, o = {}) { const P = strand(img, pts, w0, o.w1 ?? 1, BK, o.b ?? 2, { lit: 1 }), L = P[P.length - 1][2], every = o.every ?? 5, seed = o.seed ?? 1;
  if (o.spurs !== false) for (let s = every * (0.6 + H(seed, 2, 3) * 0.6), side = H(seed, 4, 1) > 0.5 ? 1 : -1; s < L - 2; s += every * (0.75 + H(Math.floor(s), seed, 5) * 0.5), side = -side) {
    const q = P.find((p) => p[2] >= s); if (!q) break; const [x, y, , tx, ty] = q, w = lerp(w0, o.w1 ?? 1, s / L) / 2, nx = -ty * side, ny = tx * side, len = 2 + (H(Math.floor(s), seed, 9) > 0.55 ? 1 : 0);
    const dx = nx * 0.85 + tx * 0.55, dy = ny * 0.85 + ty * 0.55, lit = nx * LX + ny * LY > 0;
    for (let k = 1; k <= len; k++) img.px(Math.round(x + nx * w + dx * k), Math.round(y + ny * w + dy * k), k === len ? BK[lit ? 3 : 2] : BK[lit ? 4 : 2]); }
  return P; }
// a blackthorn leaf, side-on: a little lance 3..4 px, lit on its upper edge
export function leaf(img, x, y, dir = 1, big = false) { const c = [LF[3], GR[2], LF[2]]; img.px(x, y, c[0]); img.px(x + dir, y, c[1]); img.px(x + dir, y - 1, GR[3]); img.px(x + 2 * dir, y - 1, c[0]); if (big) { img.px(x + 2 * dir, y, LF[2]); img.px(x + 3 * dir, y - 1, LF[3]); } }

// ---------------------------------------------------------------- stone
// a short basalt prism seen side-on: facets in vertical bands (west in shade, a mid face, a lit east face), its top a domed joint lit by the moon
// and its foot a cupped joint in shade. x, y the top-left of the body, w x h.
export function basalt(img, x, y, w, h, o = {}) { const f1 = Math.round(w * 0.3), f2 = Math.round(w * 0.72), dome = o.dome ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let c = i < f1 ? DP[3] : i < f2 ? ST[3] : ST[4]; if (i === f1 || i === f2) c = i === f1 ? DP[4] : ST[5];
    if (j === 0) c = i < f1 ? ST[4] : i < f2 ? ST[5] : ST[6]; else if (j === 1 && dome) c = i < f1 ? DP[4] : ST[4];
    if (j === h - 1) c = i < f1 ? DP[1] : DP[2]; if (i === 0) c = DP[2]; img.px(x + i, y + j, c); }
  return img; }
