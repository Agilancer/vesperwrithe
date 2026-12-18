// The Gallery of Mirrors FLOOR-prop kit (the FLOOR builder's helpers for the sf_ pieces; the WALL builder keeps its own in _scenery_kit2.mjs).
// The look (docs/briefs/art-mirrors.md): SILVER, BLACK and GLASS. Silvered mirror glass foxed and clouded with age, black lacquer with
// silver-leaf mouldings gone grey-black in the hollows, violet-black velvet, matte black crape for a death no one mourned, the glaziers'
// and silverers' plain working gear (deal, straw, iron). The rule of the place: a mirror shows a DIM, INVERTED, COOLER ghost of the room (a
// darker band, the shapes flipped), never the hero and never a bright copy. Moonlight from the UPPER RIGHT: tops +2, right faces +1, left
// faces and feet -1, hard bands. Outline ink ENV.deep[0], selective (outline() in deco/_brush.mjs). Texture in 2..4 px clusters placed
// with a cause (foxing creeps in from a plate's edges, tarnish sits in the hollows a cloth cannot reach, dust lies on tops). A body keeps
// its mean <= 80 and p90 <= 130 (Straker 57 / 97): silver's bright steps only on lit edges and in thin glints. Master ramps only.
import { Img, Shape, render, outline, idx, hash, cylTone, lerp, clamp, E, Z, HP } from '../deco/_brush.mjs';
import { vnoise } from '../px.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, lerp, clamp, E, Z, HP, vnoise };

export const OL = E.deep[0];
export const DP = E.deep, GL = E.glass, MS = E.mist, SK = E.sky, ST = E.stone, MB = E.marble, IR = E.iron, WD = E.wood, BK = E.bark, VV = E.glassV,
  MO = E.moon, WT = E.water, PL = E.pool, EA = E.earth, FL = E.flame, GD = E.gold, CL = E.cloud;
export const HS = HP.steel, HI = HP.iron, ZH = Z.helm, HR = Z.hair, RB = Z.ragB, RG = Z.rag, FB = Z.fleshB, DT = Z.dirt, SH = Z.shroud, GB = Z.gambeson, RU = Z.rust;
// SILVER (leaf on carved wood, or solid plate), held down: tarnish black in the hollows, grey-blue helm body, a lit step, a steel glint
export const SV = [DP[1], ZH[0], ZH[1], ZH[2], ZH[3], HS[3]];
// BLACK LACQUER: near-black body (2), lit planes 3, a moon gloss 4..5 on arrises only
export const LQ = [DP[0], DP[1], DP[2], DP[3], DP[4], HS[1]];
// CRAPE: matte violet-black mourning silk crêpe, no sheen: folds in 1..3, the lit crest 4, a violet catch-light 5 on the highest crests
export const CR = [DP[0], HR[0], HR[1], SH[0], HR[2], SH[1]];
// MIRROR glass, cool and dim: a night ghost 0..2, the silvered body 3, the sheen 4, a moon glint 5..6
export const MR = [SK[1], GL[0], MS[0], MS[1], MS[2], MO[0], HS[3]];
// LINEN dust sheets and towels (fleshB greys), kept under the yardstick
export const LN = [FB[0], FB[1], FB[2], FB[3]];
// deal (the glaziers' and packers' plain pine) and oak
export const DL = [WD[1], WD[2], WD[3], WD[4], WD[5]];

export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));

// a floor prop: fn(img) paints (keep 1 px free at the left, right and top for the outline; the foot is the last row) and may return a
// list of flame points; the selective outline in ENV.deep[0] follows
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, paint) => ({ k, title, at: 'floor', paint });

// part-map styles for render()
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const fl = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
export function shape(img, fn, parts, dx = 0, dy = 0) { const sh = new Shape(img.w, img.h); fn(sh); render(img, sh, parts, dx, dy); return sh; }
export const on = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const off = (img, x, y, c) => { if (!img.a(x, y)) img.px(x, y, c); };
export const run = (img, x, y, n, c, vert = false) => { for (let k = 0; k < n; k++) img.px(vert ? x : x + k, vert ? y + k : y, c); };
export const grid = (img, x, y, rows, pal) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) img.px(x + i, y + j, c); } });
export const clear = (img, x, y) => img.px(x, y, 0);

// one step down / up the colour's own master ramp (for stains, dust and wear over what is painted)
const ALLR = [...Object.values(E), ...Object.values(Z).filter(Array.isArray), ...Object.values(HP).filter(Array.isArray)];
const LOOK = new Map(); for (const R of [SV, LQ, CR, MR, LN, DL, ...ALLR]) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export const down = (c, d = 1) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] - d) : c; };
export const upc = (c, d = 1) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };

// ---------------------------------------------------------------- blocks, timber, strokes
// a lit block: top +hi (2), right +1, foot -1, left -1
export function box(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0 && o.top !== false) t += o.hi ?? 2; else if (i === w - 1 && w > 2) t += o.rt ?? 1; if (j === h - 1 && h > 2) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= o.lf ?? 1; img.px(x + i, y + j, idx(R, t)); } return img; }
// a squared timber standing: right face lit, left arris dark, grain in runs of 3..7 px along it
export function post(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (i === 0 && w > 1) t -= 1; else if (i === w - 1 && w > 2) t += 1; if (j === 0 && o.top !== false) t += 1; if (j === h - 1 && o.foot) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (w >= 3 && o.grain !== false) for (let i = 1; i < w - 1; i++) { let j = 1 + Math.floor(H(i, seed, 3) * 6); while (j < h - 1) { const len = 3 + Math.floor(H(i, j, seed) * 5); if (H(j, i, seed + 1) > 0.5) for (let k = 0; k < len && j + k < h - 1; k++) img.px(x + i, y + j + k, idx(R, b - 1)); j += len + 4 + Math.floor(H(i, j, seed + 2) * 9); } }
  return img; }
// a squared timber lying: top lit, foot dark, ends +-1, grain in runs of 4..9 px along it
export function beam(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += h > 2 ? (o.hi ?? 2) : 1; else if (j === h - 1 && h > 2) t -= 1; if (i === w - 1 && j > 0 && o.end !== false) t += 1; else if (i === 0 && j > 0 && o.end !== false) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (h >= 3 && o.grain !== false) for (let j = 1; j < h - 1; j++) { let i = 1 + Math.floor(H(j, seed, 5) * 6); while (i < w - 1) { const len = 4 + Math.floor(H(i, j, seed) * 6); if (H(j, i, seed + 3) > 0.45) for (let k = 0; k < len && i + k < w - 1; k++) img.px(x + i + k, y + j, idx(R, b - 1)); i += len + 4 + Math.floor(H(i, j, seed + 4) * 9); } }
  return img; }
// a round rod or a turned leg between two points, w thick (1..3): lit on the side facing the upper right
export function rod(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, flat = Math.abs(x1 - x0) > Math.abs(y1 - y0);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n);
    for (let i = 0; i < w; i++) { const t = b + (w === 1 ? 0 : flat ? (i === 0 ? 1 : i === w - 1 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 ? -1 : 0)); img.px(flat ? x : x + i, flat ? y + i : y, idx(R, t)); } } return img; }
// a curved stroke through points (Catmull-Rom), w thick, banded across its width by its normal against the light
export function curve(img, pts, R, b, w = 2, o = {}) { const P = [];
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
    for (let s = 0; s < 24; s++) { const t = s / 24, t2 = t * t, t3 = t2 * t, f = (a, bb, c, d) => 0.5 * (2 * bb + (-a + c) * t + (2 * a - 5 * bb + 4 * c - d) * t2 + (-a + 3 * bb - 3 * c + d) * t3); P.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]); } }
  P.push(pts[pts.length - 1]);
  for (let k = 0; k < P.length; k++) { const a = P[Math.max(0, k - 1)], c = P[Math.min(P.length - 1, k + 1)], dx = c[0] - a[0], dy = c[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    for (let q = 0; q < w; q++) { const off = q - (w - 1) / 2, x = Math.round(P[k][0] + nx * off), y = Math.round(P[k][1] + ny * off), lit = (nx * 0.6 - ny * 0.8) * Math.sign(off || 0.0001);
      img.px(x, y, idx(R, b + (w === 1 ? 0 : lit > 0.3 ? 1 : lit < -0.3 ? -1 : 0) + (o.tone ? o.tone(k / P.length) : 0))); } }
  return img; }

// a cord: one px, twisted (two tones every 2 px), optional sag
export function cord(img, x0, y0, x1, y1, R = RB, b = 2, sag = 0) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); img.px(x, y, idx(R, b + ((i >> 1) % 2))); } return img; }
// a ring seen face-on (an oval frame, a hoop): rx, ry the outer radii, t the thickness; banded by the normal against the light, a bead
// of knops along its middle when t >= 3
export function ring(img, cx, cy, rx, ry, t, R, b, o = {}) { for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
  const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = Math.hypot(u, v), di = Math.hypot((x + 0.5 - cx) / (rx - t), (y + 0.5 - cy) / (ry - t)); if (d > 1 || di < 1) continue;
  const a = Math.atan2(v, u), lit = Math.cos(a) * 0.6 - Math.sin(a) * 0.8, depth = (1 - d) / (1 - (rx - t) / rx);
  let tt = b + (lit > 0.45 ? 1 : lit < -0.45 ? -1 : 0); if (depth < 0.3) tt += lit > 0 ? 1 : -1; else if (depth > 0.75) tt -= 1;
  if (t >= 3 && depth > 0.38 && depth < 0.7 && o.bead !== false) tt += (Math.floor((a + Math.PI) * (rx + ry) / 4) % 2) ? 1 : -1;
  img.px(x, y, idx(R, tt)); } return img; }

// ---------------------------------------------------------------- mirror glass
// A mirror's face: the silvered body (MR 3) holds a DIM, INVERTED, COOLER ghost of the room: a darker band high in the plate (the floor
// line, flipped) with the room's piers hanging from it as dim bars and, in a tall plate, an arch turned upside down between two of them;
// a bevel lit on the top and right inside the frame and dark on the left and foot; the moon's sheen in two thin raking diagonals in the
// upper right (one wide in MR 4, one fine with a moon core); foxing creeping in from the edges (helm clusters, 2..4 px, thickest at the
// foot and the corners where damp gets behind the silvering). o.mask(i, j) limits the face; o.seed; o.ghost false for no room;
// o.fox 0..1; o.glint false; o.lost [x, y, w, h] a patch where the silver is gone and the backing shows (DL); o.dim lowers it one step.
export function mirror(img, x, y, w, h, o = {}) { const inside = o.mask || (() => true), seed = o.seed ?? 3, d0 = o.dim ? -1 : 0, R = o.R || MR;
  const g0 = Math.round(h * (o.band ?? 0.2)), gh = Math.max(1, Math.round(h * 0.07)), pitch = o.pitch ?? Math.max(7, Math.round(w * 0.42)), ph = Math.floor(H(seed, 1, 9) * pitch);
  const edge = (i, j) => !inside(i - 1, j) || !inside(i + 1, j) || !inside(i, j - 1) || !inside(i, j + 1);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inside(i, j)) continue; let t = 3 + d0;
    if (o.ghost !== false && h >= 10) { const v = j - g0;
      if (v >= 0 && v < gh) t = 2 + d0;                                                                          // the flipped floor line
      else if (v >= gh && w >= 8) { const q = ((i + ph) % pitch + pitch) % pitch, len = Math.round(h * 0.55);   // piers hanging from it
        if (q < (o.pier ?? 1) && v < gh + len && (o.broken === false || (v + i) % 11 !== 5)) t = 2 + d0;
        if (h >= 36 && w >= 14) { const ax = (Math.floor((i + ph) / pitch) + 0.5) * pitch - ph, ar = pitch / 2 - 2, ay = g0 + gh + len - ar; const dd = Math.hypot(i + 0.5 - ax, (j + 0.5 - ay) * 1.1);
          if (j > ay && dd > ar - 1 && dd < ar + 0.6 && q >= 2) t = 2 + d0; } }
      if (v < 0 && j < g0 - 1) t = 3 + d0; }
    // the sheen: raking light across the upper right, in two diagonals (a wide one with a moon core near its top, a fine one beside it)
    if (o.glint !== false) { const s = (i + 0.5 - w * (o.gx ?? 0.7)) + (j + 0.5 - h * 0.08) * (o.slope ?? 0.7) - (o.gshift || 0), vv = (j + 0.5) / h, wide = Math.max(1.6, Math.min(3.2, w * 0.11));
      if (vv < (o.glen ?? 0.72)) { if (s > 0 && s < wide) t = Math.max(t, 4 + d0); else if (w >= 10 && s > wide + 1.4 && s < wide + 2.4 && vv < 0.55) t = Math.max(t, 4 + d0);
        if (s > wide * 0.3 && s < wide * 0.3 + 1 && vv < 0.3) t = 5 + d0; } }
    // the bevel
    if (o.bevel !== false && w >= 6 && h >= 6) { if (!inside(i, j - 1) || !inside(i + 1, j)) t = Math.max(t, 4 + d0); else if (!inside(i - 1, j) || !inside(i, j + 1)) t = Math.min(t, 2 + d0); }
    img.px(x + i, y + j, idx(R, t)); }
  // foxing: grey clusters seeded near the edges, thickest along the foot
  const fox = o.fox ?? 0.5;
  if (fox > 0) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!inside(i, j)) continue; let de = 99; for (let k = 1; k < 7; k++) if (!inside(i - k, j) || !inside(i + k, j) || !inside(i, j + k) || !inside(i, j - k)) { de = k; break; }
    const nearFoot = !inside(i, j + 3) || !inside(i, j + 5); const n = vnoise((x + i) / 2.3 + seed * 5.1, (y + j) / 2.1, seed + 77), lim = 1 - fox * (de < 3 ? 0.62 : de < 5 ? 0.42 : 0.18) - (nearFoot ? fox * 0.18 : 0);
    if (n > lim && de > 1) img.px(x + i, y + j, n > lim + 0.12 ? ZH[1] : ZH[2]); }
  if (o.lost) { const [lx, ly, lw, lh] = o.lost; for (let j = 0; j < lh; j++) for (let i = 0; i < lw; i++) { const u = (i + 0.5) / lw * 2 - 1, v = (j + 0.5) / lh * 2 - 1; if (u * u + v * v > 1 - 0.3 * H(i >> 1, j >> 1, seed)) continue; const X = lx + i, Y = ly + j; if (!inside(X - x, Y - y)) continue;
    img.px(X, Y, idx(DL, 1 + ((Math.floor((X - x) / 3) + seed) % 2 ? 0 : 1) - (j === 0 ? 1 : 0))); } }
  return img; }
// a crack star in a plate: rays from (cx, cy) as dark lines with a lit lip on one side (each shard sits a pixel off the next), a crushed
// spot at the strike. rays = [[angle in degrees, length], ...]; ins(x, y) keeps the cracks on the glass
export function crack(img, cx, cy, rays, ins = () => true, o = {}) { const R = o.R || MR;
  for (const [a, L] of rays) { const r = (a * Math.PI) / 180, dx = Math.cos(r), dy = Math.sin(r); let px = null, py = null; for (let s = 1.5; s <= L; s += 0.5) { const wob = Math.sin(s * 0.9 + a) * 0.5, X = Math.round(cx + dx * s - dy * wob), Y = Math.round(cy + dy * s + dx * wob); if (X === px && Y === py) continue; px = X; py = Y; if (!ins(X, Y) || !img.a(X, Y)) break;
    img.px(X, Y, R[0]); const lx = X + (dy > 0.3 ? 1 : dy < -0.3 ? -1 : 0), ly = Y + (Math.abs(dy) <= 0.3 ? -1 : 0); if (ins(lx, ly) && img.a(lx, ly) && s < L - 1) img.px(lx, ly, R[s < L * 0.45 ? 5 : 4]); } }
  grid(img, cx - 1, cy - 1, ['ab.', 'bcb', '.ba'], { a: R[4], b: R[1], c: R[6] });
  return img; }

// ---------------------------------------------------------------- frames and mouldings
// a carved frame of width t round (x, y, w, h), seen face-on: from the outside in an arris, a lit ogee, a tarnished hollow, a bead of
// alternate lit and dark knops, a sight-edge fillet; the top and right runs face the light (+1), the left and foot turn from it (-1).
// R the material (SV silver leaf, LQ lacquer); o.fillet a second ramp for the sight edge (a silver fillet on lacquer); o.corners true for
// carved corner bosses (2 x 2 lit lumps); o.inner false to leave the opening alone (an empty frame: the wall shows through)
export function frame(img, x, y, w, h, t, R, b, o = {}) { const F = o.fillet || R;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.min(i, j, w - 1 - i, h - 1 - j); if (e >= t) continue;
    const top = j === e && j <= i && j <= w - 1 - i, rgt = w - 1 - i === e && !top, bot = h - 1 - j === e && !top && !rgt, side = top || rgt ? 1 : -1;
    let c; const ring = t <= 2 ? (e === 0 ? 'o' : 's') : t === 3 ? ['o', 'h', 's'][e] : e === 0 ? 'o' : e === t - 1 ? 's' : e === t - 2 ? 'k' : e === 1 ? 'g' : 'h';
    if (ring === 'o') c = idx(R, b + (side > 0 ? 1 : -1));
    else if (ring === 'g') c = idx(R, b + (side > 0 ? 2 : 0));
    else if (ring === 'h') c = idx(R, b - 1 - (bot ? 1 : 0));
    else if (ring === 'k') { const along = top || bot ? i : j, kn = Math.floor(along / 2) % 2; c = idx(R, b + (kn ? (side > 0 ? 1 : 0) : -1)); }
    else c = idx(F, (o.fb ?? b) + (side > 0 ? 1 : -1));
    img.px(x + i, y + j, c); }
  if (o.corners) for (const [cx, cy] of [[0, 0], [w - 3, 0], [0, h - 3], [w - 3, h - 3]]) grid(img, x + cx, y + cy, ['ab.', 'bcb', '.bd'], { a: idx(R, b), b: idx(R, b + 1), c: idx(R, b + 2), d: idx(R, b - 1) });
  return img; }
// tarnish in a frame's hollows: clusters of the darkest steps where a cloth never reaches (the inner corners and the foot)
export function tarnish(img, x, y, w, h, t, seed = 5, amt = 0.5) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.min(i, j, w - 1 - i, h - 1 - j); if (e >= t || !img.a(x + i, y + j)) continue;
  const corner = Math.min(Math.min(i, w - 1 - i), Math.min(j, h - 1 - j)) < t && (Math.min(i, w - 1 - i) < t * 2.2 && Math.min(j, h - 1 - j) < t * 2.2), foot = h - 1 - j < t;
  const n = vnoise((x + i) / 2.2 + seed, (y + j) / 2.2, seed + 13); if (n > 1 - amt * (corner ? 0.75 : foot ? 0.5 : 0.22)) img.px(x + i, y + j, down(img.get(x + i, y + j), 1)); } }

// ---------------------------------------------------------------- cloth
// Cloth hung or thrown over something: mask(i, j) says where it is; folds are ridges running from `top` points to `bot` points (x pairs,
// interpolated down the height between y0 and y1: folds fan out as they fall). Each pixel takes its tone from where it lies between two
// ridges: the ridge crest lit (+1, +2 high up where it drapes over a top), the face toward the light (right of a ridge's left valley)
// body, the valley -1, the deep valley under a crest -2; the hem row -1. R / b the cloth; o.crinkle for crape's crimp (short 2 px
// horizontal ticks one step down along the faces, in staggered rows).
export function drape(img, mask, x0, y0, x1, y1, ridges, R, b, o = {}) {
  for (let y = y0; y <= y1; y++) { const v = (y - y0) / Math.max(1, y1 - y0), xs = ridges.map(([a, c]) => lerp(a, c, Math.pow(v, o.fan ?? 0.8))).sort((p, q) => p - q);
    for (let x = x0; x <= x1; x++) { if (!mask(x, y)) continue; let k = 0; while (k < xs.length && xs[k] <= x + 0.5) k++;
      const L = k > 0 ? xs[k - 1] : x0 - 3, Rr = k < xs.length ? xs[k] : x1 + 3, u = (x + 0.5 - L) / Math.max(1, Rr - L);
      let t = b + (u < 0.14 ? 1 : u < 0.42 ? 0 : u < 0.7 ? -1 : u < 0.86 ? -2 : 0);
      if (o.top && y - y0 < (o.top || 0)) t += 1;
      if (!mask(x, y + 1)) t = Math.min(t, b) - 1;
      if (o.crinkle && t >= b - 1 && t <= b + 0 && ((Math.floor(x / 2) + Math.floor(y / 3)) % 5 === 0) && (y % 3 === 0) && mask(x + 1, y)) t -= 1;
      img.px(x, y, idx(R, t)); } }
  return img; }

// ---------------------------------------------------------------- packing straw, shards
// loose straw over a heap line: strands 3..6 px at shallow angles in ragB, lit tips, dark tucks, in tufts (never a speckle)
export function straw(img, x0, x1, yTop, yBot, seed = 1, o = {}) { const R = o.R || RB;
  for (let x = x0; x < x1; x += 2) { const n = 1 + Math.floor(H(x, seed, 1) * 2);
    for (let s = 0; s < n; s++) { const len = 3 + Math.floor(H(x, s, seed + 2) * 4), a = (H(x, s, seed + 3) - 0.5) * 1.6, yb = Math.round(lerp(yTop, yBot, H(x, s, seed + 4)));
      for (let k = 0; k < len; k++) { const X = Math.round(x + Math.cos(a) * k * (H(x, s, seed + 5) > 0.5 ? 1 : -1)), Y = Math.round(yb - Math.abs(Math.sin(a)) * k); if (X < x0 || X >= x1) continue;
        img.px(X, Y, idx(R, k === len - 1 ? 3 : k === 0 ? 1 : 2)); } } }
  return img; }
// a shard of mirror glass lying or leaning: a polygon with its silvered face (greyer than a whole plate: the backing shows at the
// broken edges), a dim ghost stripe across it, its top and right edges lit, the left and under edges dark. o.b the face tone (2..4)
export const SG = [DP[0], DP[1], ZH[0], ZH[1], MS[1], ZH[2], MO[0], HS[3]];
export function shard(img, pts, seed = 1, o = {}) { const sh = new Shape(img.w, img.h); sh.poly(pts, 1); let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (sh.get(x, y)) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  if (x1 < 0) return img; const b = o.b ?? 4, gy = Math.round(lerp(y0, y1, 0.3 + H(seed, 2, 3) * 0.3));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { if (!sh.get(x, y)) continue; const top = !sh.get(x, y - 1), rt = !sh.get(x + 1, y), lf = !sh.get(x - 1, y), bt = !sh.get(x, y + 1);
    let t = b + ((seed % 3) === 0 ? -1 : 0); if (y === gy || y === gy + 1) t -= 1; if (top && rt) t = 6; else if (top || rt) t = (x + seed) % 5 === 0 ? 6 : 5; else if (lf || bt) t = 1;
    img.px(x, y, idx(SG, t)); }
  return img; }
// a turned thing lying on its side (a baluster, a roll, a bottle): for each column x0..x1 the half-height prof(x) about the axis row cy,
// banded top to bottom like a cylinder lying under the light (a lit band a little above the axis, the underside dark); o.tone(x, y, v)
export function turnH(img, x0, x1, cy, prof, R, b, o = {}) { for (let x = x0; x <= x1; x++) { const r = prof(x); if (r <= 0) continue; const ya = Math.round(cy - r), yz = Math.round(cy + r) - 1;
  for (let y = ya; y <= yz; y++) { const v = (y - ya + 0.5) / (yz - ya + 1); let t = b + (v < 0.14 ? 1 : v < 0.4 ? 2 : v < 0.62 ? 1 : v < 0.86 ? 0 : -1); if (o.tone) t += o.tone(x, y, v) || 0; img.px(x, y, idx(R, t)); } } return img; }
// a crystal drop (a faceted prism) hanging from (x, y): a 1 px hook, a 3 px body with a bright facet on its right, a point
export function drop(img, x, y, o = {}) { const G = [GL[1], MS[2], GL[3], MO[0], HS[3]], n = o.long ? 5 : 4;
  img.px(x, y, SV[3]); for (let j = 1; j <= n; j++) { const w = j === n ? 0 : 1; img.px(x, y + j, G[j === 1 ? 2 : 1]); if (w) { img.px(x - 1, y + j, G[0]); img.px(x + 1, y + j, G[j === 2 ? 4 : 3]); } } img.px(x, y + n + 1, G[2]); return img; }
