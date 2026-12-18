// The Foundry FLOOR-prop kit (the FLOOR builder's helpers for the sf_ pieces; the WALL builder keeps its own in _scenery_kit2.mjs).
// The look (docs/briefs/art-foundry.md): the castle's BELL FOUNDRY. Pale buff FIREBRICK glazed by heat, LOAM and moulding SAND, oak
// and iron gear, and BRONZE (pigs, scrap, bells) kept dull: the bright bronze steps only on a lit crest or a freshly turned band.
// Heat is local (molten metal only in a ladle or a furnace mouth, fire only on its fuel, flagged with `flames`); the room is dim, the
// moon in through high vents at the UPPER RIGHT: tops +2, right faces +1, left faces and feet -1, hard bands, a little reflected light
// on the shadow side of round things. Outline ink ENV.bronze[0], selective (the tinted dark of the surface where the light falls).
// Texture in 2..4 px clusters placed with a cause (sand-cast skin, tool marks, wear where hands go, soot over a fire, verdigris where
// water ran), never single-pixel noise. Props hold their body mean <= 80 and p90 <= 130 (Straker: 57 / 97). Master ramps only.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp } from '../deco/_brush.mjs';
import { vnoise } from '../px.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, clamp, vnoise };

// ---------------------------------------------------------------- the area's ramps (dark to light; each shifts hue as it climbs)
export const OL = E.bronze[0];
export const BZ = E.bronze, VG = E.verdigris, I = E.iron, WD = E.wood, DP = E.deep, FL = E.flame, BK = E.bark, ST = E.stone, LS = E.lampstone,
  CR = E.creamH, FS = E.firestone, EA = E.earth, MB = E.marble, HL = E.hall;
export const DT = Z.dirt, RG = Z.rag, RB = Z.ragB, GB = Z.gambeson, BT = Z.boot, RU = Z.rust, FC = Z.fleshC, FB_ = Z.fleshB, HO = Z.hose;
// FIREBRICK, pale buff, held down: a plum joint, warm brown shade, the grey-buff body, olive buff and the pale crest on lit arrises
export const FB = [LS[1], GB[0], LS[3], GB[1], CR[1], GB[2], CR[2]];
// LOAM (clay, sand, dung and hair) dried grey-brown: plum shadow from the earth ramp, warm lights from dirt
export const LM = [EA[1], EA[2], EA[3], EA[4], DT[3], DT[4]];
// moulding SAND, fresh and ochre: the rag ramp; used (black) sand: earth and deep
export const SD = [RG[0], RG[1], RG[2], RG[3], RG[4]];
export const BS = [DP[0], EA[1], EA[2], EA[3], EA[4]];
// TIN, dull pale grey (never silver-bright): the marble ramp's middle
export const TN = [MB[1], MB[2], MB[3], MB[4], MB[5]];
// COPPER cakes, oxidised red-brown
export const CU = [RU[0], RU[1], FS[3], RU[2], RU[3]];
// a graphite-clay CRUCIBLE: blue-grey stone
export const GR = [ST[1], ST[2], ST[3], ST[4], ST[5]];
// STRAW
export const SW = [RB[0], RB[1], RB[2], RB[3], CR[1]];
// LEATHER
export const LE = BT;
// old BRONZE gone green: bronze shade under verdigris
export const VB = [BZ[1], VG[0], VG[1], VG[2]];

export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
const LX = 0.6, LY = -0.8;                                          // the light in the picture plane: from the upper right

// ---------------------------------------------------------------- the piece
// a floor prop: fn(img) paints (keep 1 px free at the left, right and top for the outline; the foot is the last row) and may return
// flame points [[x, y]] (the hot core of each flame) for the engine's light patch
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); return Array.isArray(r) && r.length ? { img, flames: r } : img; }
export const item = (k, title, paint) => ({ k, title, at: 'floor', paint });

// part-map styles for render()
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const fl = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
export function shape(img, fn, parts, dx = 0, dy = 0) { const sh = new Shape(img.w, img.h); fn(sh); render(img, sh, parts, dx, dy); return sh; }

// small brushes
export const on = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
export const run = (img, x, y, n, c, vert = false) => { for (let k = 0; k < n; k++) img.px(vert ? x : x + k, vert ? y + k : y, c); };
export const grid = (img, x, y, rows, pal) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) img.px(x + i, y + j, c); } });
// paint fn(scratch) over what is painted, ringing it with the ink where it lies over other paint (a separation line)
export function over(img, fn, c = OL, o = {}) { const sc = new Img(img.w, img.h); fn(sc);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!sc.a(x, y)) continue; for (const [a, b] of (o.sides || [[1, 0], [-1, 0], [0, 1], [0, -1]])) { const X = x + a, Y = y + b; if (!sc.a(X, Y) && img.a(X, Y)) img.px(X, Y, typeof c === 'function' ? c(img.get(X, Y)) : c); } }
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (sc.a(x, y)) img.px(x, y, sc.get(x, y)); return img; }
// the colour one step down (or up) its own master ramp
const ALLR = [FB, LM, SD, BS, TN, CU, GR, SW, VB, BZ, VG, I, WD, DP, BK, ST, LS, CR, FS, EA, MB, HL, DT, RG, RB, GB, BT, RU, FC, FB_, HO, FL];
const LOOK = new Map(); for (const R of ALLR) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export const step = (c, d = -1) => { const e = LOOK.get(c); return e ? idx(e[0], e[1] + d) : c; };
// darken (or lighten) what is painted inside a soft-edged blob: a stain with a cause (damp, soot, oil), clusters not noise
export function stain(img, x, y, w, h, d = -1, seed = 3) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = (i + 0.5) / w * 2 - 1, v = (j + 0.5) / h * 2 - 1, r = 1 - 0.3 * H(i >> 1, j >> 1, seed); if (u * u + v * v < r) { const X = x + i, Y = y + j; if (img.a(X, Y)) img.px(X, Y, step(img.get(X, Y), d)); } } }

// ---------------------------------------------------------------- timber (oak: ENV.wood)
// a squared timber lying: top arris +2, the row under it +1 on its lit two thirds, foot -1, right end +1, left end -1; grain in runs of
// 4..9 px along it; o.checks: a few long drying checks (a dark run with a lit lip over it); o.knot [i, j] a knot
export function beam(img, x, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += h > 2 ? (o.hi ?? 2) : 1; else if (j === 1 && h > 4 && i > w * 0.25) t += 1; else if (j === h - 1 && h > 2) t -= 1;
    if (o.end !== false && j > 0) { if (i === w - 1) t += 1; else if (i === 0) t -= 1; } img.px(x + i, y + j, idx(R, t)); }
  if (h >= 3) for (let j = (h > 4 ? 2 : 1); j < h - 1; j++) { let i = 1 + Math.floor(H(j, seed, 5) * 6); while (i < w - 1) { const len = 4 + Math.floor(H(i, j, seed) * 6); if (H(j, i, seed + 3) > 0.42) for (let k = 0; k < len && i + k < w - 1; k++) img.px(x + i + k, y + j, idx(R, b - 1)); i += len + 3 + Math.floor(H(i, j, seed + 4) * 8); } }
  for (const [ci, cj, cl_] of o.checks || []) { for (let k = 0; k < cl_ && ci + k < w - 1; k++) { img.px(x + ci + k, y + cj, idx(R, b - 2)); if (cj > 1) img.px(x + ci + k, y + cj - 1, idx(R, b + 1)); } }
  for (const [ki, kj] of o.knots || []) { img.px(x + ki, y + kj, idx(R, b - 2)); img.px(x + ki + 1, y + kj, idx(R, b - 1)); img.px(x + ki - 1, y + kj, idx(R, b + 1)); }
  return img; }
// a squared timber standing: right face lit, left arris dark, top +1; grain in runs along it
export function post(img, x, y, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 3, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (i === 0 && w > 1) t -= 1; else if (i === w - 1 && w > 2) t += 1; else if (i === w - 2 && w > 4) t += 1; if (j === 0 && o.top !== false) t += 1; if (j === h - 1 && o.foot) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (w >= 3) for (let i = 1; i < w - 1; i++) { let j = 1 + Math.floor(H(i, seed, 3) * 6); while (j < h - 1) { const len = 3 + Math.floor(H(i, j, seed) * 6); if (H(j, i, seed + 1) > 0.45) for (let k = 0; k < len && j + k < h - 1; k++) img.px(x + i, y + j + k, idx(R, b - 1 + (i === w - 1 ? 1 : 0))); j += len + 3 + Math.floor(H(i, j, seed + 2) * 8); } }
  for (const [ci, cj, cl_] of o.checks || []) for (let k = 0; k < cl_ && cj + k < h - 1; k++) { img.px(x + ci, y + cj + k, idx(R, b - 2)); img.px(x + ci + 1, y + cj + k, idx(R, b + 1)); }
  return img; }
// a timber (or a flat iron bar) between two points at any angle, w thick: the face toward the upper right +1, the other -1, grain along
export function member(img, x0, y0, x1, y1, w, o = {}) { const R = o.R || WD, b = o.b ?? 3, seed = o.seed ?? 5, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
  let nx = -uy, ny = ux; if (nx * LX + ny * LY < 0) { nx = -nx; ny = -ny; }        // n points to the lit side
  const lit = Math.abs(nx * LX + ny * LY) > 0.25, X0 = Math.floor(Math.min(x0, x1) - w), X1 = Math.ceil(Math.max(x0, x1) + w), Y0 = Math.floor(Math.min(y0, y1) - w), Y1 = Math.ceil(Math.max(y0, y1) + w);
  for (let py = Y0; py <= Y1; py++) for (let px = X0; px <= X1; px++) { const qx = px + 0.5 - x0, qy = py + 0.5 - y0, s = qx * ux + qy * uy, d = qx * nx + qy * ny;
    if (s < 0 || s > L || Math.abs(d) > w / 2) continue; let t = b; if (lit && d > w / 2 - 1) t += 1; else if (lit && d < -w / 2 + 1) t -= 1;
    if (o.grain !== false && w >= 3 && Math.abs(d) < w / 2 - 1 && H(Math.floor(s / 5), Math.round(d * 2), seed) < 0.3) t -= 1;
    if (o.ends && (s < 1 || s > L - 1)) t -= 1; img.px(px, py, idx(R, t)); }
  return img; }
// a round bar (iron rod, a handle, a pole) between two points, r its half-thickness: banded round by its normal against the light
export function rod(img, x0, y0, x1, y1, r, o = {}) { const R = o.R || I, b = o.b ?? 3, dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const X0 = Math.floor(Math.min(x0, x1) - r - 1), X1 = Math.ceil(Math.max(x0, x1) + r + 1), Y0 = Math.floor(Math.min(y0, y1) - r - 1), Y1 = Math.ceil(Math.max(y0, y1) + r + 1);
  for (let py = Y0; py <= Y1; py++) for (let px = X0; px <= X1; px++) { const qx = px + 0.5 - x0, qy = py + 0.5 - y0, s = qx * ux + qy * uy, d = qx * nx + qy * ny;
    if (s < -0.01 || s > L + 0.01 || Math.abs(d) > r) continue; const g = d / r, l = (nx * LX + ny * LY) * g + Math.sqrt(Math.max(0, 1 - g * g)) * 0.5;
    const t = b + (l > 0.75 ? 1 + (o.hot && l > 0.9 ? 1 : 0) : l > 0.2 ? 0 : -1); img.px(px, py, idx(R, t)); }
  return img; }
// a ring seen face-on (a hoop, a shank's ring, a wheel's tyre): r0..r1, banded as a round tube against the light
export function ringFace(img, cx, cy, r0, r1, o = {}) { const R = o.R || I, b = o.b ?? 3, rc = (r0 + r1) / 2, tr = (r1 - r0) / 2;
  for (let y = Math.floor(cy - r1 - 1); y <= Math.ceil(cy + r1 + 1); y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const ex = x + 0.5 - cx, ey = y + 0.5 - cy, d = Math.hypot(ex, ey); if (d < r0 || d > r1) continue;
    const g = clamp((d - rc) / (tr || 1), -1, 1), l = (ex / d * LX + ey / d * LY) * g * (o.flat ? 0.4 : 1) + Math.sqrt(Math.max(0, 1 - g * g)) * 0.45;
    let t = b + (l > 0.7 ? 1 : l > 0.15 ? 0 : -1); if (o.tone) t += o.tone(x, y, ex, ey, d) || 0; img.px(x, y, idx(R, t)); }
  return img; }
// a dull sphere-ish lump, banded under the light (balls, clapper heads)
export function ball(img, cx, cy, rx, ry, o = {}) { const R = o.R || I, b = o.b ?? 3;
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + v * v > 1) continue;
    const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * 0.48 - v * 0.62 + nz * 0.62; img.px(x, y, idx(R, b + (l > 0.86 ? 2 : l > 0.55 ? 1 : l > 0.1 ? 0 : -1))); }
  return img; }

// ---------------------------------------------------------------- iron fixings
export const rivet = (img, x, y, R = I, b = 3) => { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b - 2)); };
export const nail = (img, x, y, R = I) => { img.px(x, y, R[3]); img.px(x + 1, y, R[1]); };
// a strap of iron round a member: a band of 2 rows (lit top, dark foot) with a nail head at each end
export function strap(img, x, y, w, o = {}) { const R = o.R || I, b = o.b ?? 2; for (let i = 0; i < w; i++) { img.px(x + i, y, idx(R, b + (i === w - 1 ? 2 : 1))); img.px(x + i, y + 1, idx(R, b - (i === 0 ? 1 : 0))); } if (o.nails !== false && w > 4) { img.px(x + 1, y, idx(R, b + 2)); img.px(x + w - 2, y + 1, idx(R, b + 1)); } }
// the castle's device as a founder's mark, raised on a casting (5 x 5): a tiny bell, lit on its right
export function markBell(img, cx, y, R = BZ, b = 3) { grid(img, cx - 2, y, ['..h..', '.bhl.', '.bhl.', 'bbhll', '..d..'], { h: idx(R, b + 1), b: idx(R, b), l: idx(R, b + 2), d: idx(R, b - 1) }); }

// ---------------------------------------------------------------- bells
// the half-width of a bell's outer profile at v (0 crown .. 1 lip), as a share of the mouth's half-width: a rounded shoulder, a waist
// flaring slowly, the sound bow swelling out, the lip turned in a hair
export function bellHW(v, c = 0.43) { if (v < 0.09) return c + (0.55 - c) * Math.sqrt(v / 0.09); if (v < 0.62) return 0.55 + 0.1 * Math.pow((v - 0.09) / 0.53, 1.3);
  if (v < 0.94) { const s = (v - 0.62) / 0.32; return 0.65 + 0.35 * Math.pow(s, 1.7); } return 1 - 0.03 * (v - 0.94) / 0.06; }
// a bell standing mouth down: crown at `top`, body `h` rows, mouth half-width r; shaded as a body of revolution under the light (the
// flare faces up and takes it, the underside of the sound bow turns away); raised fillets at the shoulder and over the sound bow (o.lines:
// shares of v), an inscription band of worn strokes (o.band [v0, v1]), canons on the crown (o.canons: their height). o.R / o.b the metal;
// o.age 0..1 verdigris where rain ran down from the fillets; o.turned a bright band where the tuner cut. Returns the row of each line.
export function bell(img, cx, top, h, r, o = {}) { const R = o.R || BZ, b = o.b ?? 3, rows = [];
  for (let j = 0; j < h; j++) { const cr = o.crown ?? 0.43, v = (j + 0.5) / h, hw = bellHW(v, cr) * r, hwN = bellHW(Math.min(1, (j + 1.5) / h), cr) * r, hwP = bellHW(Math.max(0, (j - 0.5) / h), cr) * r, slope = (hwN - hwP) / 2;
    const x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); rows.push([x0, x1]);
    for (let x = x0; x < x1; x++) { const u = clamp((x + 0.5 - cx) / hw, -0.999, 0.999), sx = u, sz = Math.sqrt(1 - u * u), ny = -slope, n = Math.hypot(1, ny);
      let l = (sx * 0.48 + ny * -0.62 + sz * 0.62) / n; if (j === 0) l += 0.5;           // the crown's top takes the light
      let t = b + (l > 0.8 ? 2 : l > 0.55 ? 1 : l > 0.22 ? 0 : l > -0.05 ? -1 : -2); if (u < -0.82 && l < 0.4) t = Math.max(t, b - 1) - 0;  // reflected light at the far rim
      if (j === h - 1) t = Math.min(t, b) - 1;                                          // the lip's underside
      img.px(x, top + j, idx(R, t)); } }
  // fillets: a lit row and its shadow under it
  const lines = o.lines ?? [0.16, 0.2, 0.66, 0.7, 0.9];
  for (const lv of lines) { const j = Math.round(lv * h); if (j <= 0 || j >= h - 1) continue; const [x0, x1] = rows[j]; for (let x = x0 + 1; x < x1 - 1; x++) { const u = (x + 0.5 - cx) / (x1 - x0) * 2; img.px(x, top + j, idx(R, b + (u > 0.25 ? 2 : u > -0.4 ? 1 : 0))); on(img, x, top + j + 1, idx(R, b - 1 + (u > 0.5 ? 1 : 0))); } }
  if (o.band) { const j0 = Math.round(o.band[0] * h), j1 = Math.round(o.band[1] * h), sd = o.seed ?? 7; for (let j = j0; j <= j1; j += 1) { const [x0, x1] = rows[j]; for (let x = x0 + 2; x < x1 - 2; x++) { const u = (x + 0.5 - cx) / ((x1 - x0) / 2); if (Math.abs(u) > 0.8) continue; const k = Math.floor((x - x0) / 2); if (H(k, j, sd) < 0.42 && (x - x0) % 3 !== 2) img.px(x, top + j, idx(R, b + (u > 0.2 ? 1 : 0) - (H(k, j + 7, sd) < 0.5 ? 1 : 0))); } } }
  if (o.turned) { const j = Math.round(o.turned * h), [x0, x1] = rows[j]; for (let x = x0 + 1; x < x1 - 1; x++) { const u = (x + 0.5 - cx) / ((x1 - x0) / 2); if (u > -0.5) img.px(x, top + j, idx(R, b + (u > 0.15 ? 3 : 2))); } }
  if (o.age) { const sd = (o.seed ?? 7) + 3; for (let k = 0; k < Math.round(r * o.age); k++) { const x = Math.round(cx - r * 0.6 + H(k, 1, sd) * r * 1.2), j0 = Math.round((lines[Math.floor(H(k, 2, sd) * lines.length)] ?? 0.2) * h) + 2, len = 3 + Math.floor(H(k, 3, sd) * 6);
    for (let j = j0; j < Math.min(h - 1, j0 + len); j++) { on(img, x, top + j, VG[j < j0 + 2 ? 1 : 0]); if (j < j0 + 2) on(img, x + 1, top + j, VG[2]); } } }
  if (o.canons) { const ch = o.canons, w0 = Math.round(bellHW(0) * r);                 // the crown: a central argent loop and a canon each side
    const loop = (x, wl, hl) => { for (let j = 0; j < hl; j++) for (let i = 0; i < wl; i++) { const ex = (i + 0.5) / wl * 2 - 1, ey = (hl - j - 0.5) / hl; const d = Math.hypot(ex, ey * (hl > 3 ? 1.0 : 1.2)); if (d > 1.05 || (d < 0.45 && j > 0)) continue; img.px(x + i, top - 1 - j, idx(R, b + (ex > 0.2 ? 1 : ex < -0.5 ? -1 : 0) + (j === hl - 1 ? 1 : 0))); } };
    const wc = Math.max(3, Math.round(w0 * 0.5)); loop(Math.round(cx - wc / 2), wc, ch); loop(Math.round(cx - w0 + 1), Math.max(3, wc - 1), ch - 1); loop(Math.round(cx + w0 - Math.max(3, wc - 1) - 1), Math.max(3, wc - 1), ch - 1); }
  return rows; }

// ---------------------------------------------------------------- firebrick, loam and sand
// one firebrick side-on (a stretcher face), FB ramp: crisp arrises (top +1, right +1, foot -1, left -1), the face mottled in 3..5 px
// patches, o.chip [[i, j]] knocks a 2 x 1 bite out of an arris, o.glaze 'l'|'r'|'t' a heat-glazed end or top (firestone runs, a deep sheen)
export function brick(img, x, y, w, h, o = {}) { const R = o.R || FB, b = o.b ?? 3, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; const m = vnoise((x + i) / 3.5 + seed * 1.7, (y + j) / 2.5, seed + 4); if (m > 0.74) t += 1; else if (m < 0.22) t -= 1;
    if (j === 0) t = b + (o.hi ?? 1) + (i > w * 0.4 ? 1 : 0) * (o.crest === false ? 0 : 1) - (i === 0 ? 1 : 0); else if (j === h - 1) t = Math.min(t, b) - 1; else if (i === w - 1) t = Math.max(t, b) + 1; else if (i === 0) t = Math.min(t, b) - 1;
    img.px(x + i, y + j, idx(R, t)); }
  for (const [ci, cj] of o.chip || []) { img.px(x + ci, y + cj, idx(R, b - 2)); img.px(x + ci + 1, y + cj, idx(R, b - 1)); }
  if (o.glaze) { const g = o.glaze; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = g === 'l' ? i : g === 'r' ? w - 1 - i : j, reach = (g === 't' ? 2 : 3) + Math.floor(H(g === 't' ? i : j, 1, seed) * 3);
    if (e < reach) img.px(x + i, y + j, e === reach - 1 ? FS[3] : (g === 't' ? (j === 0 ? FS[5] : FS[4]) : ((j + i) % 4 === 0 ? FS[5] : FS[4]))); } }
  return img; }
// a heap of loose grain (sand, loam crumbs, charcoal fines) on the foot yb from x, w wide: prof(u) -> 0..1 of h; fine grains in 2 px
// clusters, the slope facing the light +1, the far slope -1, the crest lit, a shadow where it meets the floor
export function heap(img, x, yb, w, h, o = {}) { const R = o.R || SD, b = o.b ?? 2, seed = o.seed ?? 3, prof = o.prof || ((u) => Math.pow(Math.sin(u * Math.PI), 0.8)), tops = [];
  for (let i = 0; i < w; i++) tops.push(Math.round(h * prof((i + 0.5) / w)));
  for (let i = 0; i < w; i++) { const t0 = tops[i], sl = (tops[Math.min(w - 1, i + 1)] - tops[Math.max(0, i - 1)]) / 2;
    for (let j = 0; j < t0; j++) { const X = x + i, Y = yb - t0 + j + 1, g = H((X >> 1) + (Y & 1), Y >> 1, seed), m = vnoise(X / 5, Y / 3, seed + 2);
      let t = b + (sl < -0.35 ? 1 : sl > 0.5 ? -1 : 0) + (m > 0.7 ? 1 : m < 0.25 ? -1 : 0) * (o.mottle === false ? 0 : 1);
      if (j === 0) t = Math.max(t, b) + 1; else if (j === 1 && sl < 0) t = Math.max(t, b + 1);
      if (g < 0.12 && j > 1) t -= 1; else if (g > 0.93 && j > 1) t += 1;
      if (j >= t0 - 1 && t0 > 2) t = Math.min(t, b) - 1;
      img.px(X, Y, idx(R, t)); } }
  return tops; }
// a plastered face of loam: smoothed by a strickle in long horizontal sweeps (faint lit and dark bands), dried cracks in a net
export function loamFace(img, x, y, w, h, o = {}) { const R = o.R || LM, b = o.b ?? 3, seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (!img.a(x + i, y + j) && o.only) continue; const s = vnoise((x + i) / 9, (y + j) / 1.6, seed), t = b + (s > 0.7 ? 1 : s < 0.2 ? -1 : 0); img.px(x + i, y + j, idx(R, t)); } }
