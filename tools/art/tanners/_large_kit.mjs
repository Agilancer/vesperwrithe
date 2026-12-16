// Tanners' Steps showpiece kit (large and extras share it). The look (docs/briefs/art-tanners.md): everything SOAKED, SCRAPED,
// STRETCHED, DYED or STAINED. Mixed rubble of cold grey and warm brown stone in rough lime-pointed courses, dressed kerb stones with a
// rounded nosing, Flemish-bond setting brick (dull red stretchers, burnt dark headers), wet black oak, copper with verdigris only at a
// boiler's rim, hides in three states (limed pelt, raw flesh side, tanned leather), dull dyes (madder, woad, weld) that run down every face.
// One light: the moon, upper right (tops +2, right faces +1, left faces and feet -1). Outline ink ENV.earth[0], selective on the lit side.
// Master ramps only (ENV, ZOMBIE, HERO). No heat baked: fireboxes are dull inside and pieces return `flames`.
import { Img, Shape, render, outline, idx, hash, E, Z, HP, cylTone, lerp } from '../deco/_brush.mjs';
import { LIGHT } from '../rig.mjs';
export { Img, Shape, render, outline, idx, hash, E, Z, HP, cylTone, lerp };

export const OL = E.earth[0];
export const ST = E.stone, LS = E.lampstone, LM = E.limeH, BN = Z.bone, WD = E.wood, BK = E.bark, EA = E.earth, I = E.iron, HL = E.hall, DP = E.deep,
  CU = Z.rust, VG = HP.verdigris, VE = E.verdigris, FC = Z.fleshC, GB = Z.gambeson, LE = HP.leather, BT = Z.boot, MD = E.carpet, MP = E.carpetPool,
  WO = E.glass, PO = E.pool, WE = Z.ragB, GD = E.gold, GR = E.grass, FL = E.flame, WT = E.water, MS = E.mist, DT = Z.dirt, RG = Z.rag, BZ = E.bronze,
  FS = E.firestone, CR = E.creamH;
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const T = (R, t) => idx(R, t);

// ---------------------------------------------------------------- basics
export const hl = (img, x, y, w, c) => { for (let i = 0; i < w; i++) img.px(x + i, y, c); };
export const vl = (img, x, y, h, c) => { for (let j = 0; j < h; j++) img.px(x, y + j, c); };
export const rc = (img, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, c); };
export const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };
// a finished piece: fn(img) paints (keep 1 px free round the edge for the outline) and may return flame points
export function mk(w, h, fn, o = {}) { const img = new Img(w, h); const fl = fn(img) || []; outline(img, OL, o); return { img, flames: fl }; }
// a large item
export const lg = (k, title, at, paint, extra = {}) => ({ k, title, at, ...extra, paint });

// luminance, and the nearest step of a ramp to a colour (to lay a stain or a tint over painted work and keep its texture)
const lum = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255);
export function near(R, c) { const l = lum(c); let k = 0, d = 1e9; for (let i = 0; i < R.length; i++) { const e = Math.abs(lum(R[i]) - l); if (e < d) { d = e; k = i; } } return k; }
// re-colour one painted pixel into ramp R at its own value + d (a translucent stain, a wet patch, a dye soak)
export function tint(img, x, y, R, d = 0, max = 99) { const c = img.get(x, y); if (!(c >>> 24)) return; img.px(x, y, idx(R, Math.min(max, near(R, c) + d))); }
// darken (or lighten) a painted pixel within whatever ramp it already belongs to
const ALL = [...Object.values(E), ...Object.values(Z).filter(Array.isArray), ...Object.values(HP).filter(Array.isArray)];
const RAMP = new Map(); for (const R of ALL) R.forEach((c, i) => { if (!RAMP.has(c)) RAMP.set(c, [R, i]); });
export function shift(img, x, y, d) { const c = img.get(x, y); if (!(c >>> 24)) return; const e = RAMP.get(c); if (e) img.px(x, y, idx(e[0], e[1] + d)); }

// a lit block: top +hi, right +1, foot -1, left -1
export function box(img, x, y, w, h, R, b, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t += o.hi ?? 2; else if (i === w - 1) t += o.rt ?? 1; if (j === h - 1 && h > 2) t -= o.lo ?? 1; else if (i === 0 && w > 2) t -= o.lf ?? 1; img.px(x + i, y + j, idx(R, t)); } }

// ---------------------------------------------------------------- timber
// a squared timber, laid (horizontal) or standing (vert). Grain runs along it in 3..7 px dark runs; o.checks adds split checks (a dark
// line with a lit lip under it); o.wet darkens the last `wet` px at the foot (a post standing in a wet yard). o.end lights the end grain.
export function timber(img, x, y, w, h, R, b, o = {}) { const vert = o.vert ?? h > w, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = vert ? i : j, al = vert ? j : i, n = vert ? w : h; let t = b;
    if (vert) { if (i === w - 1) t += 1; else if (i === w - 2 && w > 4) t += 0; else if (i === 0) t -= 1; if (j === 0) t += 2; }
    else { if (j === 0) t += 2; else if (j === 1 && h > 4) t += 1; else if (j === h - 1) t -= 1; if (i === w - 1 && o.end) t += 1; }
    if (a > 0 && a < n - 1) { const run = Math.floor((al + H(a, 7, seed) * 9) / 6); if (H(a, run, seed) < 0.2) t -= 1; }
    if (o.wet && (vert ? j >= h - o.wet : false)) t -= 1;
    img.px(x + i, y + j, idx(R, t)); }
  const nc = o.checks ?? 0; for (let k = 0; k < nc; k++) { const len = 5 + Math.floor(H(k, seed, 3) * 8), along = vert ? h : w, across = vert ? w : h; if (across < 4) break;
    const p = Math.floor(H(k, seed, 4) * Math.max(1, along - len - 2)) + 1, q = 1 + Math.floor(H(k, seed, 5) * (across - 3));
    for (let s = 0; s < len; s++) { const X = vert ? x + q : x + p + s, Y = vert ? y + p + s : y + q; img.px(X, Y, idx(R, b - 2)); if (s > 0 && s < len - 1) { if (vert) img.px(X + 1, Y, idx(R, b + 1)); else img.px(X, Y + 1, idx(R, b + 1)); } } }
}
// a wooden peg head (a square pin end) or an iron nail head in a timber
export const peg = (img, x, y, R = WD, b = 2) => { img.px(x, y, idx(R, b + 2)); img.px(x + 1, y, idx(R, b + 1)); img.px(x, y + 1, idx(R, b)); img.px(x + 1, y + 1, idx(R, b - 1)); };
export const nail = (img, x, y) => { img.px(x, y, I[4]); img.px(x + 1, y, I[3]); img.px(x, y + 1, I[2]); img.px(x + 1, y + 1, I[1]); };

// a round pole or rod between two points, w thick, shaded across its section by the one light (rasterised at its angle, never rotated)
// o.grain: dark runs along it; o.cap: rounded ends; o.fn(x, y, along, s) -> tone offset
export function pole(img, x0, y0, x1, y1, w, R, b, o = {}) {
  const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L; let nx = -uy, ny = ux; if (nx * LIGHT[0] + ny * LIGHT[1] < 0) { nx = -nx; ny = -ny; }
  const r = w / 2, X0 = Math.floor(Math.min(x0, x1) - r - 1), X1 = Math.ceil(Math.max(x0, x1) + r + 1), Y0 = Math.floor(Math.min(y0, y1) - r - 1), Y1 = Math.ceil(Math.max(y0, y1) + r + 1);
  for (let y = Y0; y <= Y1; y++) for (let x = X0; x <= X1; x++) { const vx = x + 0.5 - x0, vy = y + 0.5 - y0, al = vx * ux + vy * uy, ac = vx * nx + vy * ny;
    if (al < (o.cap ? -r : 0) || al > L + (o.cap ? r : 0)) continue; const ea = al < 0 ? -al : al > L ? al - L : 0; if (Math.hypot(ac, ea) > r) continue;
    const s = cl(ac / r, -1, 1), nz = Math.sqrt(Math.max(0, 1 - s * s)), l = s * (nx * LIGHT[0] + ny * LIGHT[1]) + nz * LIGHT[2];
    let t = b + (l > 0.88 ? 2 : l > 0.6 ? 1 : l > 0.2 ? 0 : -1); if (w <= 2) t = b + (s > 0 ? 1 : 0);
    if (o.grain && Math.abs(s) < 0.75 && H(Math.floor((al + 50) / 5), Math.round(s * 3), o.seed ?? 3) < 0.22) t -= 1;
    if (o.fn) t += o.fn(x, y, al / L, s) || 0;
    img.px(x, y, idx(R, t)); } }

// a rope or thong between two points with a sag, twisted (lay every 2 px), lit on its upper side
export function rope(img, x0, y0, x1, y1, R, b, sag = 0, w = 1) { const n = Math.max(2, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.6));
  let px0 = null; for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); const key = x + ',' + y; if (key === px0) continue; px0 = key;
    const k = Math.floor(i / 2.2) % 3; img.px(x, y, idx(R, b + (k === 0 ? 1 : k === 1 ? 0 : -1))); if (w > 1) img.px(x, y + 1, idx(R, b - 1 + (k === 2 ? 1 : 0))); } }

// ---------------------------------------------------------------- masonry
// mixed rubble in rough courses: irregular stones (cells round jittered centres in courses ch tall, stones ~sw wide), cold grey (ENV.stone)
// and a share of warm brown (lampstone), each a lump bevelled toward the moon (the edge facing up-right lit, the edge facing down-left dark),
// pointed with lime gone dark with wet. o: ch, sw, b (base tone), seed, warm share, M/mb mortar, jw joint width, tone(x, y) extra offset
export function rubble(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, b = o.b ?? 2, M = o.M || EA, mb = o.mb ?? 1, warm = o.warm ?? 0.28, ch = o.ch ?? 7, sw = o.sw ?? 11, jw = o.jw ?? 0.13;
  const cen = (r, k) => { const off = (r % 2) * 0.5 + H(r, seed, 1) * 0.4; return [(k + off + (H(k, r, seed + 2) - 0.5) * 0.55) * sw, (r + 0.5 + (H(k, r, seed + 3) - 0.5) * 0.35) * ch, H(k, r, seed + 4), H(k, r, seed + 5)]; };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const r0 = Math.floor(j / ch); let d1 = 9, d2 = 9, c1 = null, c2 = null;
    for (let r = r0 - 1; r <= r0 + 1; r++) { const k0 = Math.floor(i / sw); for (let k = k0 - 1; k <= k0 + 2; k++) { const c = cen(r, k), d = Math.hypot((i + 0.5 - c[0]) / sw, (j + 0.5 - c[1]) / ch);
      if (d < d1) { d2 = d1; c2 = c1; d1 = d; c1 = c; } else if (d < d2) { d2 = d; c2 = c; } } }
    const gap = d2 - d1; if (gap < jw) { img.px(x + i, y + j, idx(M, mb + (o.mortarTone ? o.mortarTone(x + i, y + j) : 0))); continue; }
    const R = c1[3] < warm ? LS : ST; let t = b + (c1[2] < 0.25 ? -1 : c1[2] > 0.8 ? 1 : 0) + (R === LS ? -1 : 0);
    if (gap < jw + 0.2) { const nx = (c2[0] - c1[0]) / sw, ny = (c2[1] - c1[1]) / ch, l = Math.hypot(nx, ny) || 1, f = (nx * 0.62 - ny * 0.78) / l; if (f > 0.3) t += 1; else if (f < -0.3) t -= 1; }
    else { const lx = (i + 0.5 - c1[0]) / sw, ly = (j + 0.5 - c1[1]) / ch; if (lx * 0.6 - ly * 0.8 > 0.32 && c1[2] > 0.4) t += 1; }
    if (o.tone) t += o.tone(x + i, y + j) || 0;
    img.px(x + i, y + j, idx(R, t)); }
}
// dressed coping or kerb stones: a rounded nosing (bright arris, a soft band, then a dark drip line), joints every L px, face below
export function kerb(img, x, y, w, h, o = {}) { const R = o.R || ST, b = o.b ?? 4, L = o.L ?? 22, seed = o.seed ?? 2, off = o.off ?? 0;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = Math.floor((i + off) / L), p = (i + off) % L, hh = H(k, seed, 1), t0 = b + (hh < 0.3 ? -1 : 0);
    let t = t0; if (j === 0) t = t0 + 2; else if (j === 1) t = t0 + 1; else if (j === 2 && h > 5) t = t0; else if (j === 3 && h > 5) t = t0 - 2; else if (j === h - 1) t = t0 - 1;
    if (p === L - 1 && j > 0) t = t0 - 2; else if (p === 0 && j > 0) t += 0; if (i === w - 1 && j > 0) t += 1; if (i === 0 && j > 0) t -= 1;
    if (j > 4 && H(k, Math.floor((p + j * 2) / 4), seed + 2) < 0.12) t -= 1;
    img.px(x + i, y + j, idx(R, t)); }
  if (o.round !== false) { img.px(x, y, 0); img.px(x + w - 1, y, 0); }
}
// Flemish bond setting brick: dull red stretchers (8) and burnt dark headers (4) alternating in every 4 px course, lime joints
export function flemish(img, x, y, w, h, o = {}) { const seed = o.seed ?? 1, b = o.b ?? 3, ch = 4, R = o.R || HL;
  for (let j = 0; j < h; j++) { const c = Math.floor(j / ch), jy = j % ch, off = (c % 2) * 6 + (o.off ?? 0);
    for (let i = 0; i < w; i++) { const u = i + off + 120, p = u % 12, unit = Math.floor(u / 12), hdr = p >= 8, q = hdr ? p - 8 : p;
      let col; if (jy === ch - 1 || q === 0) col = idx(LM, o.mb ?? 0);
      else { const hh = H(unit * 2 + (hdr ? 1 : 0), c, seed), t0 = hdr ? b - 1 + (hh > 0.6 ? -1 : 0) : b + (hh < 0.3 ? -1 : hh > 0.8 ? 1 : 0); let t = t0; if (jy === 0) t += 1; if (q === (hdr ? 3 : 7)) t += 0; col = idx(hdr ? (o.HR || EA) : R, t + (hdr ? 1 : 0)); }
      img.px(x + i, y + j, col); } }
}

// ---------------------------------------------------------------- stains, runs, crust
// a dye run down a face from (x, y): 2..4 px wide, wandering a little, a bead at its foot; laid over the painted face as a translucent stain
export function run(img, x, y, len, R, o = {}) { const seed = o.seed ?? 1, w0 = o.w ?? 3, d = o.d ?? 0; let ox = 0;
  for (let j = 0; j < len; j++) { if (j > 2 && H(j >> 2, seed, 7) > 0.82) ox += H(j, seed, 2) > 0.5 ? 1 : -1; const f = j / len, w = Math.max(1, Math.round(w0 * (1 - f * 0.55)));
    for (let i = 0; i < w; i++) tint(img, x + ox + i, y + j, R, d + (i === 0 ? -1 : 0) + (f > 0.75 ? -1 : 0)); }
  const bx = x + ox, by = y + len; tint(img, bx, by, R, d); tint(img, bx + 1, by, R, d - 1); tint(img, bx, by + 1, R, d - 1); }
// a soaked patch: an irregular blob tinted into R (fn(x,y,dist) may return a further offset)
export function soak(img, cx, cy, rx, ry, R, d = 0, seed = 1, rag = 0.35) {
  for (let y = Math.floor(cy - ry - 2); y <= Math.ceil(cy + ry + 2); y++) for (let x = Math.floor(cx - rx - 2); x <= Math.ceil(cx + rx + 2); x++) {
    const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, a = Math.atan2(v, u), n = H(Math.round(a * 2.5), seed, 3) * 0.6 + H(Math.round(a * 5.5), seed, 9) * 0.4, r = Math.hypot(u, v) / (1 - rag + rag * 2 * n);
    if (r < 1) tint(img, x, y, R, d + (r > 0.8 ? -1 : 0)); } }
// lime crust (efflorescence): pale crystal groups of 2..3 px, densest at the heart of the patch and thinning out, laid over the face
export function crust(img, cx, cy, rx, ry, seed = 1, R = LM, b = 1) {
  for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x += 1) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, r = Math.hypot(u, v); if (r > 1 || !img.a(x, y)) continue;
    const g = H(x >> 1, y >> 1, seed), g2 = H((x + 1) >> 1, y, seed + 3); if (g > 0.62 - r * 0.5 || (r > 0.5 && g2 > 0.7)) continue; img.px(x, y, idx(R, b + (g < 0.1 && r < 0.5 ? 1 : 0))); } }
// a level tide line across a face (liquor dried at that height): a pale crust line over a dark line, broken where H says
export function tide(img, x, y, w, R = BN, seed = 1) { for (let i = 0; i < w; i++) { if (H(i >> 2, y, seed) < 0.14) continue; if (img.a(x + i, y)) img.px(x + i, y, R[H(i >> 1, y, seed + 1) > 0.5 ? 1 : 0]); tint(img, x + i, y + 1, EA, -1); } }

// ---------------------------------------------------------------- hides and leather
// fill a closed outline (points) with a hide: R the ramp, b base. The edge (the hide's thick cut edge) lit on the upper right and dark on
// the lower left; broad soft patches (8 px) a step up or down, never spots; o.veins draws that many faint branching veins; o.tone(x, y)
// adds folds. Returns the Shape mask (1 inside).
export function hide(img, pts, R, b, o = {}) { const sh = new Shape(img.w, img.h); sh.poly(pts, 1); const seed = o.seed ?? 1;
  const inside = (x, y) => sh.get(x, y) === 1;
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!inside(x, y)) continue; let t = b;
    const eT = !inside(x, y - 1), eR = !inside(x + 1, y), eB = !inside(x, y + 1), eL = !inside(x - 1, y), edge = eT || eR || eB || eL;
    if (edge) t += (eT || eR) && !(eB || eL) ? 1 : -1;
    if (o.mottle !== false && !edge) { const m = H((x + 3) >> 3, (y + 2) >> 3, seed), m2 = H(x >> 2, y >> 2, seed + 1); if (m < 0.2 && m2 < 0.7) t -= 1; else if (m > 0.85 && m2 > 0.3) t += 1; }
    if (o.tone) t += o.tone(x, y) || 0;
    img.px(x, y, idx(R, t)); }
  for (let v = 0; v < (o.veins ?? 0); v++) { let x = 0, y = 0, k = 0; do { x = Math.floor(H(v, k, seed + 5) * img.w); y = Math.floor(H(k, v, seed + 6) * img.h); k++; } while (!inside(x, y) && k < 60); if (k >= 60) continue;
    const dir = H(v, 3, seed) > 0.5 ? 1 : -1; for (let s = 0; s < 9 + (v % 4) * 2; s++) { if (!inside(x, y) || !inside(x + 1, y) || !inside(x - 1, y)) break; shift(img, x, y, -1); x += H(s, v, seed + 7) > 0.55 ? dir : 0; y += H(s, v, seed + 8) > 0.35 ? 1 : 0; if (s === 5) { let bx = x, by = y; for (let q = 0; q < 4; q++) { bx -= dir; by += q % 2; if (inside(bx, by)) shift(img, bx, by, -1); } } } }
  return sh; }
// a twisted hank of dyed wool hung from a stick at (cx, y): len long, w wide, a fold over the stick at the top, the loop's round end at the
// foot, the twist as diagonal bands in three tones, lit on the right. o.tie: a binding thread colour
export function skein(img, cx, y, len, w, R, b, o = {}) { const tw = o.twist ?? 4, dir = o.dir ?? 1;
  for (let j = 0; j < len; j++) { const f = j / (len - 1), hw = (w / 2) * (j < 2 ? 0.75 + j * 0.12 : f > 0.88 ? Math.sqrt(Math.max(0.05, 1 - ((f - 0.88) / 0.12) ** 2)) : 1 - 0.12 * Math.sin(f * Math.PI)), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw);
    for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw), band = ((x * dir + j * 0.7 + 50) % tw) / tw; let t = b + (u > 0.72 ? 1 : u < 0.22 ? -1 : 0);
      if (band < 0.3) t -= 1; else if (band > 0.78 && u > 0.3) t += 1; if (j === 0) t += 1; if (f > 0.9) t -= 1;
      img.px(x, y + j, idx(R, t)); } }
  if (o.tie) { const ty = y + Math.round(len * 0.18); for (let x = Math.round(cx - w / 2); x < Math.round(cx + w / 2); x++) img.px(x, ty, x > cx ? o.tie[1] : o.tie[0]); }
}
// a roll of finished leather seen end-on: a spiral of the hide's edge, the flesh side pale, a cord round it
export function roll(img, cx, cy, r, R, b, o = {}) { for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue; const a = Math.atan2(dy, dx), turn = (d - (a + Math.PI) / (Math.PI * 2) * 2.2 + 40) % 2.2;
    const lit = (dx * 0.6 - dy * 0.8) / r; let t = b + (turn < 0.75 ? -2 : 0) + (lit > 0.45 ? 1 : lit < -0.5 ? -1 : 0); if (d > r - 1) t = b + (lit > 0.2 ? 1 : -1); if (d < 1.4) t = b - 2;
    img.px(x, y, idx(R, t)); }
  if (o.flesh) for (let a = -0.6; a < 0.9; a += 0.08) { const x = Math.round(cx + Math.cos(a - Math.PI / 2) * (r - 0.5)), y = Math.round(cy + Math.sin(a - Math.PI / 2) * (r - 0.5)); img.px(x, y, idx(o.flesh, 3)); } }

// ---------------------------------------------------------------- iron and copper
export const bolt = (img, x, y) => { img.px(x, y, I[5]); img.px(x + 1, y, I[3]); img.px(x, y + 1, I[3]); img.px(x + 1, y + 1, I[1]); };
// an iron strap across a timber: a flat band w x h, lit on top, nails at its ends
export function strap(img, x, y, w, h, o = {}) { box(img, x, y, w, h, I, o.b ?? 2, { hi: 1 }); if (o.nails !== false) { if (w > 5) { img.px(x + 1, y + (h >> 1), I[5]); img.px(x + w - 2, y + (h >> 1), I[5]); } else { img.px(x + (w >> 1), y + 1, I[5]); img.px(x + (w >> 1), y + h - 2, I[5]); } } }
// a ring (side-on circle) of iron or copper, r radius
export function ring(img, cx, cy, r, R = I, b = 3) { const n = Math.ceil(r * 8); for (let a = 0; a < n; a++) { const t = a / n * Math.PI * 2, x = Math.round(cx + Math.cos(t) * r), y = Math.round(cy + Math.sin(t) * r), l = Math.cos(t) * 0.6 - Math.sin(t) * 0.8; img.px(x, y, idx(R, b + (l > 0.4 ? 2 : l > -0.2 ? 0 : -1))); } }
// a hook: a short shank and an open curl, lit on the right
export function hook(img, x, y, R = I) { vl(img, x, y, 4, R[3]); img.px(x - 1, y + 4, R[2]); img.px(x - 2, y + 3, R[2]); img.px(x, y + 4, R[4]); img.px(x - 2, y + 2, R[1]); }
// a short lantern flame point helper: returns [x, y]
export const F = (x, y) => [x, y];

// ---------------------------------------------------------------- layering
export const HR = Z.hair;
// lay a front layer `fg` (same size) over `img`: a cast shadow falls down-left onto what is behind (light upper right), and the front part
// takes a contour in its own darkest tone along its shadow side where it crosses painted work (ART_BIBLE rule 5)
export function overlay(img, fg, o = {}) { const dx = o.dx ?? -3, dy = o.dy ?? 3;
  if (o.shadow !== false) for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (img.a(x, y) && !fg.a(x, y) && fg.a(x - dx, y - dy)) shift(img, x, y, o.sd ?? -1);
  if (o.line !== false) for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (fg.a(x, y) || !img.a(x, y)) continue; const n = fg.a(x + 1, y) ? fg.get(x + 1, y) : fg.a(x, y - 1) ? fg.get(x, y - 1) : 0; if (!n) continue; const e = RAMP.get(n); img.px(x, y, e ? e[0][0] : OL); }
  img.blit(fg, 0, 0); return img; }
export const layer = (img) => new Img(img.w, img.h);
// a dye bleeding from a source at (x, y) down a face: a soaked tongue under the source that narrows fast, then strands [dx, length share,
// width] that wander and end in a bead; laid as a translucent tint (the stone shows through). R the dye ramp, d its value offset, max a ceiling
export function bleed(img, x, y, len, R, o = {}) { const seed = o.seed ?? 1, d = o.d ?? 0, mx = o.max ?? 2, fan = o.fan ?? 3;
  for (let j = 0; j < 6; j++) { const hw = fan * (1 - j / 6) + 0.6; for (let i = -Math.ceil(hw); i <= Math.ceil(hw); i++) if (Math.abs(i + 0.5) <= hw && H(i + 9, j, seed) > (Math.abs(i) > hw - 1.5 ? 0.45 : 0)) tint(img, x + i, y + j, R, d + (Math.abs(i) > hw - 1.5 ? -1 : 0), mx); }
  for (const [dx, lf, w] of o.strands || [[0, 1, 2], [-2, 0.5, 1], [2, 0.72, 1]]) { let ox = dx > 0 ? 1 : dx < 0 ? -1 : 0; const L = Math.round(len * lf);
    for (let j = 3; j < L; j++) { if (j < 7 && dx) ox += dx > 0 ? (j % 2) : -(j % 2); else if (H(j >> 1, seed + dx * 7, 7) > 0.84) ox += H(j, seed + dx, 2) > 0.5 ? 1 : -1; const ww = j > L - 5 ? 1 : w + (H(j >> 2, dx, seed) > 0.8 ? 1 : 0); for (let i = 0; i < ww; i++) tint(img, x + ox + i, y + j, R, d + (i === ww - 1 && ww > 1 ? 0 : -1) + (j > L * 0.7 ? -1 : 0), mx); }
    tint(img, x + ox, y + L, R, d, mx); tint(img, x + ox + 1, y + L, R, d - 1, mx); tint(img, x + ox, y + L + 1, R, d - 1, mx); } }
