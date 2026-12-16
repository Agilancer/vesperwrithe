// Tanners' Steps FLOOR-prop kit (the FLOOR builder's helpers; the WALL builder keeps its own in _scenery_kit2.mjs).
// The look (docs/briefs/art-tanners.md): everything SOAKED, SCRAPED, STRETCHED, DYED or STAINED. Wet oak and bark tan, raw and curried
// hide, lime and alum crust, rubble stone, salt-glazed stoneware, copper with verdigris only at a rim, black-tarred Watch timber with
// oxblood paint; the dyes kept DULL (madder carpet 0..2, woad glass 0..2 / pool, weld ragB 2..3 / gold 0..1) and never on a walking row.
// One light, the moon, from the upper right: tops +2, right faces +1, left faces and feet -1, hard bands. Outline ink ENV.earth[0],
// selective (the outline takes the bordering ramp's darkest tone on the lit side). Texture is 2 to 4 px clusters placed with intent
// (where liquor runs, where hands grip, where lime splashes), never single-pixel noise. Master ramps only (ENV, ZOMBIE, HERO).
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, up, dn, over } from '../deco/_brush.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, up, dn, over };

export const WD = E.wood, EA = E.earth, BK = E.bark, I = E.iron, ST = E.stone, LS = E.lampstone, HL = E.hall, CP = E.carpet, CPP = E.carpetPool,
  GL = E.glass, PO = E.pool, GD = E.gold, GR = E.grass, LM = E.limeH, CRM = E.creamH, DP = E.deep, FL = E.flame, WT = E.water, MS = E.mist, BZ = E.bronze;
export const FC = Z.fleshC, GB = Z.gambeson, BN = Z.bone, RB = Z.ragB, RG = Z.rag, DT = Z.dirt, BT = Z.boot, CU = Z.rust, HLM = Z.helm, LT = HP.leather, VG = HP.verdigris;
export const OL = EA[0];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));

// a floor prop: fn(img) paints (keep 1 px free at the left, right and top for the outline; the foot is the last row) and may return
// a list of flame points [[x, y]] for the engine's light patch
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); return Array.isArray(r) ? { img, flames: r } : img; }
export const item = (k, title, paint) => ({ k, title, at: 'floor', paint });

// part-map styles for render(): box (bevel lit from the upper right), cyl (round across), cylH (round top to bottom), ball, flat
export const bx = (R, b, o = {}) => ({ R, b, mode: 'box', ...o });
export const cy = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
export const cH = (R, b, o = {}) => ({ R, b, mode: 'cylH', ...o });
export const ba = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });
export const fl = (R, b, o = {}) => ({ R, b, mode: 'flat', ...o });
export function shape(img, fn, parts) { const sh = new Shape(img.w, img.h); fn(sh); render(img, sh, parts); return sh; }

// ---------------------------------------------------------------- timber
// a squared timber standing up: the right face lit, the left arris dark, grain in runs of 3 to 7 px along it (never single pixels)
export function post(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (i === 0 && w > 1) t -= 1; else if (i === w - 1 && w > 2) t += 1; if (j === 0 && o.top !== false) t += 1; img.px(x + i, y + j, idx(R, t)); }
  if (w >= 3) for (let i = 1; i < w - 1; i++) { let j = 1 + Math.floor(H(i, seed, 3) * 6); while (j < h - 1) { const len = 3 + Math.floor(H(i, j, seed) * 5); if (H(j, i, seed + 1) > 0.5) for (let k = 0; k < len && j + k < h - 1; k++) img.px(x + i, y + j + k, idx(R, b - 1)); j += len + 4 + Math.floor(H(i, j, seed + 2) * 9); } }
  return img; }
// a squared timber lying: the top lit (+2), the foot dark, the right end grain +1, grain in runs of 4 to 9 px along it
export function beam(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 2;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += h > 2 ? 2 : 1; else if (j === h - 1 && h > 2) t -= 1; if (i === w - 1 && j > 0 && o.end !== false) t += 1; else if (i === 0 && j > 0 && o.end !== false) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (h >= 3) for (let j = 1; j < h - 1; j++) { let i = 1 + Math.floor(H(j, seed, 5) * 6); while (i < w - 1) { const len = 4 + Math.floor(H(i, j, seed) * 6); if (H(j, i, seed + 3) > 0.45) for (let k = 0; k < len && i + k < w - 1; k++) img.px(x + i + k, y + j, idx(R, b - 1)); i += len + 4 + Math.floor(H(i, j, seed + 4) * 9); } }
  return img; }
// boards laid one over another (a bin side, a box): each bh tall, a dark seam under each, grain runs along
export function boards(img, x, y, w, h, R, b, bh = 5, o = {}) { const seed = o.seed ?? 3;
  for (let j = 0; j < h; j++) { const k = Math.floor(j / bh), p = j % bh, bb = b + (H(k, seed, 7) > 0.6 ? 1 : H(k, seed, 7) < 0.25 ? -1 : 0) * (o.vary === false ? 0 : 1);
    for (let i = 0; i < w; i++) { let t = bb; if (p === bh - 1 && j < h - 1) t = b - 2; else if (p === 0) t += 1; if (j === h - 1) t -= 1; if (i === w - 1) t += 1; else if (i === 0) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
  for (let j = 0; j < h; j++) { if (j % bh === 0 || j % bh === bh - 1) continue; let i = 2 + Math.floor(H(j, seed, 9) * 6); while (i < w - 2) { const len = 4 + Math.floor(H(i, j, seed + 1) * 6); if (H(i, j, seed + 2) > 0.55) for (let q = 0; q < len && i + q < w - 1; q++) img.px(x + i + q, y + j, idx(R, b - 1)); i += len + 5 + Math.floor(H(j, i, seed) * 8); } }
  return img; }
// a round pole or stick between two points, w thick (1..3), lit on its upper right side
export function pole(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, flat = Math.abs(x1 - x0) > Math.abs(y1 - y0);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n);
    for (let i = 0; i < w; i++) { const t = b + (w === 1 ? 0 : flat ? (i === 0 ? 1 : i === w - 1 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 ? -1 : 0)); img.px(flat ? x : x + i, flat ? y + i : y, idx(R, t)); } } return img; }
// a cord or thong: one px, twisted (two tones alternating every 2 px), with an optional sag
export function cord(img, x0, y0, x1, y1, R, b = 2, sag = 0) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); img.px(x, y, idx(R, b + ((Math.floor(i / 3)) % 2))); } return img; }
// iron: a flat strap lit on top (lying) or on its right (standing)
export function strap(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } return img; }
// a nail or rivet head: a lit 2 x 2 cluster
export function nail(img, x, y, R = I, b = 3) { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); }

// ---------------------------------------------------------------- stone
// a dressed stone block: box-lit, chisel tooling in short 2 to 3 px strokes, a chipped corner or two
export function stone(img, x, y, w, h, R, b, o = {}) { const seed = o.seed ?? 4;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += 2; else if (j === 1 && h > 5) t += 1; else if (i === w - 1) t += 1; if (j === h - 1) t -= 1; else if (i === 0 && j > 0) t -= 1; img.px(x + i, y + j, idx(R, t)); }
  if (o.tool !== false) for (let j = 2; j < h - 2; j += 3) for (let i = 2 + (j % 2) * 2; i < w - 3; i += 4 + Math.floor(H(i, j, seed) * 3)) if (H(i, j, seed + 1) > 0.45) { img.px(x + i, y + j, idx(R, b - 1)); img.px(x + i + 1, y + j + 1, idx(R, b - 1)); if (H(j, i, seed) > 0.5) img.px(x + i + 2, y + j + 2, idx(R, b - 1)); }
  if (o.chip !== false) { if (H(seed, 1) > 0.4) { img.px(x + w - 1, y, 0); img.px(x + w - 2, y, 0); img.px(x + w - 1, y + 1, 0); img.px(x + w - 2, y + 1, idx(R, b + 1)); img.px(x + w - 3, y + 1, idx(R, b + 2)); }
    if (H(seed, 2) > 0.5) { img.px(x, y, 0); img.px(x, y + 1, idx(R, b)); } }
  return img; }

// ---------------------------------------------------------------- stains, crusts, runs (only over what is painted)
// a liquor or dye run down a face: 2 px wide, a darker head where it gathers, thinning to a 1 px tail of 2 rows
export function run(img, x, y, len, R, t, o = {}) { for (let j = 0; j < len; j++) { const w = j < len - 2 ? 2 : 1, X = x + (o.lean && j > len * 0.5 ? 1 : 0); for (let i = 0; i < w; i++) if (img.a(X + i, y + j)) img.px(X + i, y + j, idx(R, t - (j > len * 0.7 ? 0 : 0) + (i === 1 && o.lit ? 1 : 0))); } return img; }
// lime / alum / salt crust: clusters of 2 x 2 and 3 x 2 cells over painted pixels, thickest toward (fx, fy) in the rect
export function crust(img, x0, y0, w, h, seed = 1, k = 0.3, C = [LM[2], LM[3], LM[4]]) {
  for (let cy0 = y0; cy0 < y0 + h; cy0 += 2) for (let cx0 = x0 + ((cy0 >> 1) % 2); cx0 < x0 + w; cx0 += 3) { const p = H(cx0 >> 1, cy0 >> 1, seed); if (p > k) continue;
    const big = p < k * 0.4, cw = big ? 3 : 2; for (let j = 0; j < 2; j++) for (let i = 0; i < cw; i++) if (img.a(cx0 + i, cy0 + j)) img.px(cx0 + i, cy0 + j, j === 0 ? C[i === cw - 1 ? 2 : 1] : C[0]); }
  return img; }
// step the tone of every opaque pixel in a rect by d along its own ramp (a hard band of wet or of light, never noise)
export function shade(img, x, y, w, h, d = -1, test) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (test && !test(X, Y))) continue; img.px(X, Y, d > 0 ? up(img.get(X, Y), d) : dn(img.get(X, Y), -d)); } return img; }
// a wet tide mark: one darker row and one lighter row under it across painted pixels (level, as liquid leaves it)
export function tide(img, x, y, w, d = 1) { for (let i = 0; i < w; i++) { if (img.a(x + i, y)) img.px(x + i, y, dn(img.get(x + i, y), d)); if (img.a(x + i, y + 1) && (i + y) % 5 !== 0) img.px(x + i, y + 1, dn(img.get(x + i, y + 1), 0)); } return img; }

// ---------------------------------------------------------------- vessels
// a turned vessel: profile pts = [[y, halfWidth], ...] from the top down about cx, banded across like any round thing
export function vessel(img, cx, pts, R, b, o = {}) { const sh = new Shape(img.w, img.h); sh.turn(cx, pts, 1);
  // o.band(u) -> tone offset across the width replaces the stock banding (for metals whose light must stay in a narrow streak)
  const P = o.band ? { R, b, mode: 'flat', tone: (x, y, lx, w) => o.band((lx + 0.5) / w) + (sh.get(x, y - 1) !== 1 ? (o.hi ?? 1) : sh.get(x, y + 1) !== 1 ? -(o.lo ?? 1) : 0) } : { R, b, mode: 'cyl', hi: o.hi ?? 1, lo: o.lo ?? 1, tone: o.tone };
  render(img, sh, { 1: P }); return sh; }

// ---------------------------------------------------------------- wool, hide
// a dyed skein (a twisted hank) hung over a pole whose top is at y, w wide, falling len px: the doubled strands go over the pole as a
// rounded hump, fall loose for a few rows, then twist (diagonal 2 px bands: a crest, the body, a groove) and end in a turned loop.
// R/b its dye ramp and base tone; o.dir flips the twist; o.sway pushes the foot sideways.
export function skein(img, x, y, w, len, R, b, o = {}) { const dir = o.dir ?? 1, sway = o.sway ?? 0, loose = o.loose ?? 4;
  // the hump over the pole: two rows, rounded at the ends
  for (let i = 1; i < w - 1; i++) img.px(x + i, y - 2, idx(R, b + 2 - (i < w / 2 - 1 ? 1 : 0)));
  for (let i = 0; i < w; i++) img.px(x + i, y - 1, idx(R, b + (i === w - 1 ? 1 : i === 0 ? -1 : 1)));
  for (let j = 0; j < len; j++) { const v = j / Math.max(1, len - 1); let hw = w / 2 - (j < loose ? 0 : Math.min(w * 0.22, (j - loose) * 0.12)); if (j >= len - 3) hw = Math.max(1.5, hw - (j - (len - 4)) * 0.8);
    const cx = x + w / 2 + sway * v * v, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let X = x0; X < x1; X++) { const u = (X - x0 + 0.5) / (x1 - x0); let t = b + (u > 0.72 ? 1 : u < 0.28 ? -1 : 0);
      if (j < loose) { if ((X - x0) % 3 === 2) t -= 1; }
      else { const band = (((X - x0) * dir + j) >> 1) % 3; t += band === 0 ? 1 : band === 2 ? -1 : 0; if (band === 0 && u > 0.6) t += 0; }
      if (j >= len - 2 && Math.abs(X + 0.5 - cx) < 1) t = b - 2;          // the loop's eye at the foot
      img.px(X, y + j, idx(R, t)); } }
  return img; }

// ---------------------------------------------------------------- wheels and fire
// a spoked cart wheel side-on: iron tyre, an oak felloe with joints, n spokes, a hub with iron bands and the axle cap
export function wheel(img, cx, cy, r, o = {}) { const n = o.n ?? 10, R = o.R || WD, b = o.b ?? 3, hub = o.hub ?? Math.max(3, Math.round(r * 0.28)), fw = o.fw ?? 3;
  const lit = (x, y) => (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8;
  for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + (o.rot ?? 0.15), x1 = cx + Math.cos(a) * (r - fw - 1), y1 = cy + Math.sin(a) * (r - fw - 1), xs = cx + Math.cos(a) * hub, ys = cy + Math.sin(a) * hub;
    pole(img, xs, ys, x1, y1, R, b - (Math.sin(a) > 0.3 ? 1 : 0), 2); }
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const l = lit(x, y);
    if (d >= r - 1.3) img.px(x, y, I[cl(2 + (l > r * 0.45 ? 2 : l > 0 ? 1 : l < -r * 0.5 ? -1 : 0), 0, 5)]);
    else if (d >= r - 1.3 - fw) { const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), seg = ((a / (Math.PI * 2)) * (n / 2) + 10) % 1; img.px(x, y, seg < 0.06 ? idx(R, b - 2) : idx(R, b + (l > r * 0.4 ? 1 : l < -r * 0.4 ? -1 : 0))); } }
  for (let y = Math.floor(cy - hub); y <= Math.ceil(cy + hub); y++) for (let x = Math.floor(cx - hub); x <= Math.ceil(cx + hub); x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > hub + 0.2) continue; const l = lit(x, y);
    img.px(x, y, d < 1.3 ? I[l > 0 ? 4 : 2] : d > hub - 1 ? I[cl(2 + (l > 0 ? 2 : 0), 0, 5)] : idx(R, b + (l > 0 ? 1 : -1))); }
  return img; }
// a small fire of split oak and bark slabs crossed in a ring of stones; returns the flame point (the engine lights it; nothing glows here)
export function fire(img, cx, yb, w = 16, o = {}) {
  // two split oak billets crossed over the embers, lit along their tops, bark on their backs, charred where they cross
  pole(img, cx - w / 2 - 1, yb - 2, cx + 3, yb - 9, WD, 3, 3); pole(img, cx + w / 2 + 1, yb - 2, cx - 3, yb - 9, BK, 3, 3);
  for (let i = -3; i <= 3; i++) for (let j = 0; j < 2; j++) img.px(cx + i, yb - 8 + j, j === 0 ? (Math.abs(i) < 2 ? CP[1] : EA[1]) : EA[1]);
  img.px(cx - 1, yb - 9, CP[0]); img.px(cx, yb - 9, CP[1]); img.px(cx + 1, yb - 9, CP[0]);
  // the hearth stones: lumps of rubble, lit on top, a bed of ash between them
  for (let i = -w / 2 + 2; i < w / 2 - 1; i++) img.px(cx + i, yb - 1, i % 3 === 0 ? BK[3] : BK[2]);
  for (const [dx, sw, sh] of [[-w / 2 - 4, 6, 5], [-w / 2 + 3, 5, 3], [w / 2 - 7, 5, 3], [w / 2 - 1, 6, 5]]) { const x0 = Math.round(cx + dx); for (let j = 0; j < sh; j++) for (let i = 0; i < sw; i++) { if ((i === 0 || i === sw - 1) && j === 0) continue; img.px(x0 + i, yb - sh + j, idx(LS, 3 + (j === 0 ? 2 : i === sw - 1 ? 1 : i === 0 ? -1 : 0) - (j === sh - 1 ? 1 : 0))); } }
  return [cx, yb - 10]; }
