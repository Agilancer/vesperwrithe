// The Menagerie FLOOR-prop kit (the FLOOR builder's helpers for the sf_ pieces; the WALL builder keeps its own in _scenery_kit2.mjs).
// The look (docs/briefs/art-menagerie.md): the Dark Lord's beast-house: a show ring under dull red and ochre canvas, and behind it the
// working house of cages, pits, kennels and tack. Everything CLAWED, GNAWED, CHAINED and STRAWED. Gritstone (ENV.hall, lampstone),
// oak (ENV.wood) gone grey-brown, black iron bars and chain (ENV.iron) with rust (ZOMBIE.rust), straw and hay (ragB with lampstone
// lights), ring sand (gambeson, fleshC), tack leather (HERO.leather), dung (ZOMBIE.dirt), the show's paint in dull red (ENV.carpet 1..3)
// and ochre (ragB 2..3, ENV.gold 1..2). Outline ink ENV.hall[0], selective. One light from the UPPER RIGHT: tops +2, right faces +1,
// left faces and feet -1, hard bands; a contact shadow under every overhang. Texture in 2..4 px clusters placed where its cause is (claws
// where a beast reared, gnawing at corners and rims, wear where hands hold, wet where water slops), never single-pixel noise. Bodies
// held down (Straker: mean 57, p90 97; a prop here keeps mean <= 80, p90 <= 130); the top step only on lit edges. Master ramps only.
import { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, up, dn } from '../deco/_brush.mjs';
import { vnoise } from '../px.mjs';
export { Img, Shape, render, outline, idx, hash, cylTone, E, Z, HP, lerp, up, dn, vnoise };

export const OL = E.hall[0];
export const WD = E.wood, I = E.iron, HL = E.hall, LS = E.lampstone, DP = E.deep, CP = E.carpet, CPP = E.carpetPool, GD = E.gold, BZ = E.bronze,
  BK = E.bark, ST = E.stone, WT = E.water, MS = E.mist, GLS = E.glass, VG = E.verdigris, EA = E.earth, FL = E.flame, MB = E.marble;
export const RU = Z.rust, DT = Z.dirt, RB = Z.ragB, GB = Z.gambeson, FC = Z.fleshC, BT = Z.boot, RG = Z.rag, BN = Z.bone, SH = Z.shroud;
export const LE = HP.leather, GV = HP.glove;
// STRAW and hay: the ragB browns with lampstone's warm tans for the lit stalks (the last step only on a stalk's lit tip)
export const SW = [RB[0], RB[1], RB[2], RB[3], LS[5], LS[6]];
// OAK as the keepers' gear has it: weathered grey-brown. wood 1..4 with lampstone's grey tan as the lit top (never wood[5]'s orange)
export const OK = [WD[0], WD[1], WD[2], WD[3], LS[4], LS[5]];
// GRITSTONE: the house's coarse warm stone, hall's plum shade under lampstone's lit faces
export const GR = [HL[0], HL[1], HL[2], HL[3], LS[3], LS[4], LS[5]];
// the show's dull paint: a red that never reads as blood (carpet 1..3, a plum shade), and an ochre (ragB / gold)
export const RED = [CPP[1], CP[1], CP[2], CP[3], FC[3]];
export const OCH = [RB[1], RB[2], GD[1], RB[3], GD[2]];
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const T = idx;

// ---------------------------------------------------------------- the piece
// a floor prop: fn(img) paints (keep 1 px free at the left, right and top for the outline; the foot is the last row) and may return a
// list of flame points [[x, y]] (the hot core of a flame) for the engine's light patch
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
export const grid = (img, x, y, rows, pal) => rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = pal[r[i]]; if (c !== undefined) img.px(x + i, y + j, c); } });
// shift what is painted by d ramp steps (a stain, a contact shadow, a wear patch); f(x, y) -> true where it applies
export const shift = (img, x, y, w, h, d, f) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (f && !f(X, Y))) continue; img.px(X, Y, d > 0 ? up(img.get(X, Y), d) : dn(img.get(X, Y), -d)); } };
// a contact shadow: one row (or rows) a step down under an overhang, from x0 to x1
export const under = (img, x0, x1, y, rows = 1, d = 1) => shift(img, x0, y, x1 - x0 + 1, rows, -d);
// paint fn(scratch) over what is painted already; where the new part lies over other paint it gets a separation line on its shadow
// side (left and below) in the colour sep (its own darkest tone), and on its top and right in the ink only if o.ring
export function over(img, fn, sep, o = {}) { const sc = new Img(img.w, img.h); fn(sc);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!sc.a(x, y)) continue;
    const sides = o.ring ? [[1, 0], [-1, 0], [0, 1], [0, -1]] : [[-1, 0], [0, 1]];
    for (const [a, b] of sides) { const X = x + a, Y = y + b; if (!sc.a(X, Y) && img.a(X, Y)) img.px(X, Y, o.ring && (a > 0 || b < 0) ? OL : sep); } }
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) if (sc.a(x, y)) img.px(x, y, sc.get(x, y)); return img; }

// ---------------------------------------------------------------- timber
// a squared member, vertical (o.vert) or lying: lit top (+2 lying, +1 standing), right face +1, left -1, foot -1; grain in runs of 3..9 px
// along it, set in lanes; o.checks: a few splits (a dark run with a lit lip) near the ends; o.knots [[dx, dy]]: a knot (2 x 2 dark, lit rim);
// o.wear: [x0, x1] along it where hands have polished it (a step up, no grain)
export function timber(img, x, y, w, h, o = {}) { const R = o.R || OK, b = o.b ?? 2, seed = o.seed ?? 1, vert = o.vert ?? h > w;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b;
    if (vert) { if (i === w - 1 && w > 1) t += 1; else if (i === 0 && w > 2) t -= 1; if (j === 0 && o.top !== false) t += 1; if (j === h - 1 && o.foot !== false && h > 3) t -= 1; }
    else { if (j === 0 && o.top !== false) t += h > 2 ? (o.hi ?? 2) : 1; else if (j === h - 1 && h > 2) t -= 1; if (o.ends !== false && j > 0) { if (i === w - 1) t += 1; else if (i === 0) t -= 1; } }
    img.px(x + i, y + j, T(R, t)); }
  const L = vert ? h : w, A = vert ? w : h; if (A >= 3) for (let a = 1; a < A - 1; a++) { let s = 1 + Math.floor(H(a, seed, 3) * 7);
    while (s < L - 1) { const len = 3 + Math.floor(H(s, a, seed) * 7), dark = H(a, s, seed + 1) > 0.42; if (H(s, a, seed + 9) > 0.3) for (let k = 0; k < len && s + k < L - 1; k++) { const X = vert ? x + a : x + s + k, Y = vert ? y + s + k : y + a; img.px(X, Y, T(R, b + (dark ? -1 : (vert ? a === A - 2 : a === 1) ? 1 : 0))); }
      s += len + 3 + Math.floor(H(s, a, seed + 2) * 8); } }
  for (const [dx, dy] of o.knots || []) { const X = x + dx, Y = y + dy; img.px(X, Y, T(R, b - 2)); img.px(X + 1, Y, T(R, b - 1)); img.px(X, Y + 1, T(R, b - 1)); img.px(X + 1, Y + 1, T(R, b + 1)); }
  if (o.checks) for (let k = 0; k < o.checks; k++) { const a = 1 + Math.floor(H(k, 7, seed) * Math.max(1, A - 2)), s0 = H(k, 8, seed) > 0.5 ? 1 : L - 2 - Math.floor(H(k, 9, seed) * 3), len = 3 + Math.floor(H(k, 3, seed) * 4);
    for (let q = 0; q < len; q++) { const s = s0 > L / 2 ? s0 - q : s0 + q, X = vert ? x + a : x + s, Y = vert ? y + s : y + a; img.px(X, Y, T(R, b - 2)); const X2 = vert ? X - 1 : X, Y2 = vert ? Y : Y + 1; if ((vert ? a > 1 : a < A - 2)) img.px(X2, Y2, T(R, b + 1)); } }
  if (o.wear) for (let s = o.wear[0]; s < o.wear[1]; s++) for (let a = 0; a < A; a++) { const X = vert ? x + a : x + s, Y = vert ? y + s : y + a; if (a > 0 && a < A - 1) img.px(X, Y, T(R, b + (a >= A / 2 ? 1 : 0))); }
  return img; }
// boards side by side (a planked face): widths vary (o.ws, or 4..7 drawn), each board a half step of its own, a dark joint, grain along,
// nail pairs at o.nails rows (across vertical boards) or columns (along lying boards)
export function boards(img, x, y, w, h, o = {}) { const R = o.R || OK, b = o.b ?? 2, seed = o.seed ?? 1, vert = !!o.vert, A = vert ? w : h, L = vert ? h : w; let a = 0, k = 0;
  while (a < A) { const bw = Math.min(A - a, o.ws ? o.ws[k % o.ws.length] : 4 + Math.floor(H(k, seed, 5) * 4)), tb = b + (H(k, seed, 6) < 0.3 ? -1 : 0);
    for (let q = 0; q < bw; q++) for (let s = 0; s < L; s++) { const X = vert ? x + a + q : x + s, Y = vert ? y + s : y + a + q; let t = tb;
      if (q === bw - 1 && a + bw < A) t = b - 2; else if (q === 0 && a > 0) t = tb + 1;
      else if (H(Math.floor((s + k * 5) / (4 + (k % 3))), a + q, seed) < 0.17) t = tb - 1;
      if (vert) { if (s === 0) t += 1; if (s === L - 1) t -= 1; } else { if (s === L - 1) t += 1; if (s === 0) t -= 1; }
      if (o.top && !vert && a + q === 0) t = tb + 2;
      img.px(X, Y, T(R, t)); }
    for (const n of o.nails || []) { const X = vert ? x + a + Math.floor(bw / 2) - 1 : x + n, Y = vert ? y + n : y + a + Math.floor(bw / 2) - 1; nail(img, X, Y); if (bw >= 6) nail(img, vert ? X + 2 : X, vert ? Y : Y + 2); }
    a += bw; k++; }
  return img; }
// a nail or rivet head: a dark point with a lit upper right (2 x 2)
export const nail = (img, x, y, R = I) => { img.px(x, y, R[1]); img.px(x + 1, y, R[3]); img.px(x, y + 1, R[1]); img.px(x + 1, y + 1, R[2]); };
// a round pole between two points, w thick, lit on its upper right
export function pole(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, flat = Math.abs(x1 - x0) > Math.abs(y1 - y0);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n);
    for (let i = 0; i < w; i++) { const t = b + (w === 1 ? 0 : flat ? (i === 0 ? 1 : i === w - 1 ? -1 : 0) : (i === w - 1 ? 1 : i === 0 ? -1 : 0)); img.px(flat ? x : x + i, flat ? y + i : y, T(R, t)); } } return img; }
// a thick member from (x0, y0) to (x1, y1), w wide, shaded by its normal against the light (a leaning handle, a shaft, a brace)
export function stick(img, x0, y0, x1, y1, w, R, b, o = {}) { const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux, hw = w / 2;
  const X0 = Math.floor(Math.min(x0, x1) - hw - 1), X1 = Math.ceil(Math.max(x0, x1) + hw + 1), Y0 = Math.floor(Math.min(y0, y1) - hw - 1), Y1 = Math.ceil(Math.max(y0, y1) + hw + 1);
  const lit = nx * 0.6 + ny * -0.8, seed = o.seed ?? 3;
  for (let py = Y0; py <= Y1; py++) for (let px = X0; px <= X1; px++) { const qx = px + 0.5 - x0, qy = py + 0.5 - y0, s = qx * ux + qy * uy, d = qx * nx + qy * ny;
    if (s < 0 || s > L || Math.abs(d) > hw) continue; const v = d / hw * Math.sign(lit || 1);
    let t = b + (v > 0.34 ? 1 : v < -0.34 ? -1 : 0); if (o.grain && Math.abs(d) < hw * 0.5 && H(Math.floor(s / 4), 1, seed) < 0.3) t -= 1; if (o.tone) t += o.tone(s, d, L) || 0;
    img.px(px, py, T(R, t)); }
  return img; }

// ---------------------------------------------------------------- coopered things: tubs, pails, drums
// a vessel of staves standing (x, y the top left of its widest row, w x h): prof(v) the inset each side at v (0 top .. 1 foot);
// staves 3..5 px across, each banded by where it sits round the body, a dark joint on the shadow two thirds (a lit joint beyond), the
// rim the stave ends (+1, lit right), the chime -1. o.hoops [y, ...] (rows from the top) for iron hoops 2 px; o.gnaw [[i, depth], ...]
// bites out of the rim; returns the per-row x0 / x1 for later work
export function staves(img, x, y, w, h, o = {}) { const R = o.R || OK, b = o.b ?? 2, seed = o.seed ?? 1, prof = o.prof || (() => 0), rows = [];
  const cuts = [0]; { let s = 0, k = 0; while (s < 1) { s += (o.sw ?? (3.4 + H(k, seed, 4) * 1.6)) / w; if (s < 0.96) cuts.push(s); k++; } } cuts.push(1);
  // each stave's grain: one long stroke at a fixed place across it, starting and ending at its own rows
  const gr = cuts.map((c, k) => ({ at: 0.35 + H(k, seed, 11) * 0.4, j0: Math.floor(H(k, seed, 12) * h * 0.5), len: Math.floor(h * (0.3 + H(k, seed, 13) * 0.5)), on: H(k, seed, 14) < 0.7, tb: H(k, seed, 7) < 0.25 ? -1 : 0 }));
  for (let j = 0; j < h; j++) { const v = j / Math.max(1, h - 1), inset = prof(v), x0 = x + Math.round(inset), x1 = x + w - 1 - Math.round(inset), ww = x1 - x0 + 1; rows.push([x0, x1]);
    let prevSt = -1;
    for (let i = 0; i < ww; i++) { const u = (i + 0.5) / ww; let st = 0; while (st + 1 < cuts.length - 1 && u > cuts[st + 1]) st++;
      const first = st !== prevSt && st > 0; prevSt = st; const g = gr[st], su = (u - cuts[st]) / (cuts[st + 1] - cuts[st]);
      let t = b + g.tb + cylTone(u) + (o.tone ? o.tone(st) || 0 : 0);
      if (first) t = u < 0.72 ? b - 2 : b - 1;                                  // the joint, dark on the shadow side, softer where lit
      else if (g.on && Math.abs(su - g.at) * ww * (cuts[st + 1] - cuts[st]) < 0.5 && j >= g.j0 && j < g.j0 + g.len) t -= 1;
      if (j === 0) t = b + 1 + (u > 0.55 ? 1 : 0) - (u < 0.15 ? 1 : 0); else if (j === h - 1) t = Math.min(t, b) - 1;
      img.px(x0 + i, y + j, T(R, t)); } }
  for (const hy of o.hoops || []) hoop(img, rows, y, hy, o.hR || I, o.hb ?? 2, o.rust);
  for (const [gi, dep] of o.gnaw || []) { const r0 = rows[0], cx = r0[0] + gi; for (let j = 0; j < dep + 1; j++) { const hw = Math.round(Math.sqrt(Math.max(0, dep * dep - j * j)) * 0.9); for (let i = -hw; i <= hw; i++) img.px(cx + i, y + j, 0);
      on(img, cx + hw + 1, y + j, T(R, b + 2)); on(img, cx - hw - 1, y + j, T(R, b - 1)); }
    for (let i = -1; i <= 1; i++) on(img, cx + i, y + dep + 1, T(R, b + 2)); }
  return rows; }
// an iron hoop round a vessel at row hy (from the vessel's top y), 2 rows: lit top on the right half, the band banded round, a contact
// shadow under it, one rivet near the lit side; rust (optional) weeping under it in two short runs
export function hoop(img, rows, y, hy, R = I, b = 2, rust) { for (let k = 0; k < 2; k++) { const r = rows[hy + k]; if (!r) continue; const [x0, x1] = r, ww = x1 - x0 + 1;
    for (let i = 0; i < ww; i++) { const u = (i + 0.5) / ww, c = cylTone(u); img.px(x0 + i, y + hy + k, T(R, (k === 0 ? b : b - 1) + (c > 0 ? 1 : c < -1 ? -1 : 0))); }
    if (k === 0) img.px(x0 + Math.round(ww * 0.74), y + hy, T(R, b + 2)); }
  const r = rows[hy + 2]; if (r) for (let i = r[0] + 1; i < r[1]; i++) on(img, i, y + hy + 2, dn(img.get(i, y + hy + 2), 1));
  if (rust) { const r2 = rows[hy + 2]; if (r2) { const X = r2[0] + Math.round((r2[1] - r2[0]) * (0.25 + 0.1 * (hy % 3))); for (let j = 0; j < 3; j++) on(img, X, y + hy + 2 + j, RU[j === 0 ? 2 : 1]); on(img, X + 1, y + hy + 2, RU[1]); } } }

// ---------------------------------------------------------------- wheels
// a spoked cart wheel side-on at (cx, cy), radius r: an iron tyre, felloes (a joint between every two spokes), tapering spokes, a nave
// with an iron band and the axle's linchpin; lit from the upper right (the tyre's upper right arc +1, its lower left -1; the felloe's
// inner face lit on the lower left, where it looks up at the light)
export function wheel(img, cx, cy, r, o = {}) { const n = o.n ?? (r > 10 ? 12 : r > 6 ? 10 : 8), R = o.R || OK, b = o.b ?? 2, rt = o.rt ?? (r > 9 ? 2 : 1.4), fw = o.fw ?? Math.max(1.8, r * 0.2), rh = o.rh ?? Math.max(2.2, r * 0.27), a0 = o.a0 ?? 0.2;
  const X0 = Math.floor(cx - r - 1), X1 = Math.ceil(cx + r + 1), Y0 = Math.floor(cy - r - 1), Y1 = Math.ceil(cy + r + 1);
  for (let py = Y0; py <= Y1; py++) for (let px = X0; px <= X1; px++) { const dx = px + 0.5 - cx, dy = py + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue;
    const a = Math.atan2(dy, dx), lit = (dx * 0.6 - dy * 0.8) / (d || 1);
    if (d > r - rt) { img.px(px, py, T(I, 2 + (lit > 0.45 ? 1 : lit < -0.5 ? -1 : 0) + (lit > 0.85 && d > r - 0.9 ? 1 : 0))); continue; }
    if (d > r - rt - fw) { const seg = (((a - a0) / (2 * Math.PI) * n / 2) % 1 + 1) % 1, joint = Math.min(seg, 1 - seg) * (2 * Math.PI * d) / (n / 2) < 0.55;
      let t = b + (lit > 0.5 ? 1 : lit < -0.55 ? -1 : 0); if (d < r - rt - fw + 1) t = b + (lit < -0.3 ? 1 : lit > 0.4 ? -1 : 0) - 0; if (joint) t = b - 2;
      img.px(px, py, T(R, t)); continue; }
    if (d < rh) { const v = d / rh; let t = b + (lit > 0.3 ? 1 : lit < -0.4 ? -1 : 0) + (v < 0.5 ? 1 : 0); if (v > 0.72) t = b - 1 + (lit > 0.3 ? 2 : 0);
      if (v < 0.42) t = d < 0.9 ? -9 : 9; img.px(px, py, t === -9 ? I[1] : t === 9 ? T(I, 2 + (lit > 0 ? 1 : 0)) : T(R, t)); if (v > 0.72 && o.band !== false) img.px(px, py, T(I, 2 + (lit > 0.3 ? 1 : 0))); continue; }
    for (let k = 0; k < n; k++) { const ak = a0 + (k / n) * Math.PI * 2, ca = Math.cos(a - ak), sa = Math.sin(a - ak); if (ca <= 0) continue; const perp = d * sa, hw = lerp(1.25, 0.8, (d - rh) / (r - rh));
      if (Math.abs(perp) < hw) { const nxp = -Math.sin(ak), nyp = Math.cos(ak), side = (nxp * 0.6 - nyp * 0.8) * Math.sign(perp); img.px(px, py, T(R, b + (side > 0.2 ? 1 : side < -0.2 ? -1 : 0))); break; } } }
  return img; }

// ---------------------------------------------------------------- rope, cord, chain
// a twisted rope along points [[x, y], ...], 2 px thick: the strands' twist as a diagonal of light (b + 1) crossing a shaded body
export function rope(img, pts, R = RB, b = 2, o = {}) { const w = o.w ?? 2;
  for (let k = 0; k + 1 < pts.length; k++) { const [x0, y0] = pts[k], [x1, y1] = pts[k + 1], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.ceil(L * 2));
    for (let s = 0; s <= n; s++) { const t = s / n, x = lerp(x0, x1, t), y = lerp(y0, y1, t), along = Math.round((k * 1000 + s) / 2), flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
      for (let q = 0; q < w; q++) { const X = Math.floor(flat ? x : x + q - (w - 1) / 2), Y = Math.floor(flat ? y + q - (w - 1) / 2 : y), ph = ((Math.round(flat ? X : Y) + q * (flat ? 1 : -1)) % 3 + 3) % 3;
        img.px(X, Y, T(R, b + (ph === 0 ? 1 : ph === 2 && q === w - 1 ? -1 : 0) + (q === 0 && !flat ? -0 : 0))); } } }
  return img; }
// a sagging rope or cord, 1 px, from (x0, y0) to (x1, y1)
export function cord(img, x0, y0, x1, y1, R, b = 2, sag = 0) { const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5)); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t) + Math.sin(t * Math.PI) * sag); img.px(x, y, T(R, b + ((Math.floor(i / 3)) % 2))); } return img; }
// one chain link at (x, y) (its top left): face-on an oval ring s tall with its hole, edge-on a bar; along 'h' (lying) or 'v' (hanging)
export function link(img, x, y, face, dir = 'h', s = 5, R = I, b = 3) {
  if (dir === 'h') { if (face) { for (let i = 0; i < s; i++) { const end = i === 0 || i === s - 1; img.px(x + i, y - 1, end ? 0 : T(R, b + 1)); img.px(x + i, y + 1, end ? 0 : T(R, b - 1)); if (end) img.px(x + i, y, T(R, i === s - 1 ? b + 1 : b - 1)); } for (let i = 1; i < s - 1; i++) img.px(x + i, y, 0); }
    else for (let i = 0; i < s; i++) img.px(x + i, y, T(R, b + (i >= s - 2 ? 1 : 0) - (i === 0 ? 1 : 0))); }
  else { if (face) { for (let j = 0; j < s; j++) { const end = j === 0 || j === s - 1; img.px(x - 1, y + j, end ? 0 : T(R, b - 1)); img.px(x + 1, y + j, end ? 0 : T(R, b + 1)); if (end) img.px(x, y + j, T(R, j === 0 ? b + 1 : b - 1)); } }
    else for (let j = 0; j < s; j++) img.px(x, y + j, T(R, b + (j < 2 ? 1 : 0) - (j === s - 1 ? 1 : 0))); } }
// a chain along a path of points: links alternate face and edge, each overlapping the last by a px
export function chainPath(img, pts, o = {}) { const s = o.s ?? 5, R = o.R || I, b = o.b ?? 3; let carry = 0, k = 0;
  for (let p = 0; p + 1 < pts.length; p++) { const [x0, y0] = pts[p], [x1, y1] = pts[p + 1], L = Math.hypot(x1 - x0, y1 - y0), flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0); let d = carry;
    while (d < L) { const t = d / L, x = Math.round(lerp(x0, x1, t)), y = Math.round(lerp(y0, y1, t)); link(img, flat ? (x1 > x0 ? x : x - s + 1) : x, flat ? y : (y1 > y0 ? y : y - s + 1), k % 2 === 0, flat ? 'h' : 'v', s, R, b); d += s - 1; k++; }
    carry = d - L; }
  if (o.rust) for (const [x, y] of o.rust) { on(img, x, y, RU[2]); on(img, x + 1, y, RU[1]); } return img; }

// ---------------------------------------------------------------- straw, hay, heaps
// loose straw: n stalks 3..8 px laid at a slant around (x, yb) within w; each stalk a continuous stroke, lit on its upper side, darker
// where it lies under others; o.lean the mean slope; never single pixels
export function stalks(img, x, yb, w, h, n, o = {}) { const R = o.R || SW, b = o.b ?? 3, seed = o.seed ?? 1;
  for (let k = 0; k < n; k++) { const u = H(k, 1, seed), v = H(k, 2, seed), len = 3 + Math.floor(H(k, 3, seed) * 6), sl = (o.lean ?? 0) + (H(k, 4, seed) - 0.5) * (o.spread ?? 0.9);
    const x0 = x + u * w, y0 = yb - v * h, t = b + (H(k, 5, seed) < 0.3 ? -1 : H(k, 5, seed) > 0.8 ? 1 : 0);
    for (let s = 0; s < len; s++) { const X = Math.round(x0 + s), Y = Math.round(y0 - s * sl); if (o.clip && !o.clip(X, Y)) continue; img.px(X, Y, T(R, t + (s === len - 1 && t > b ? 1 : 0))); } }
  return img; }
// a compressed truss of hay (x, y, w x h): layered stalks running along it in lanes (each lane's stalks 4..10 long, the lanes a step apart
// in the light: top lit, foot in shade), ragged top and ends (tufts of 2..3 px stalks standing proud), an inner shade under its bands
export function truss(img, x, y, w, h, o = {}) { const R = o.R || SW, b = o.b ?? 2, seed = o.seed ?? 1;
  for (let j = 0; j < h; j++) { const v = j / Math.max(1, h - 1); let s = -Math.floor(H(j, seed, 1) * 6);
    while (s < w) { const len = 4 + Math.floor(H(s, j, seed + 2) * 7), lane = H(s, j, seed + 3), t = b + (v < 0.12 ? 2 : v < 0.35 ? 1 : v > 0.86 ? -1 : 0) + (lane < 0.22 ? -1 : lane > 0.86 ? 1 : 0);
      for (let k = 0; k < len; k++) { const i = s + k; if (i < 0 || i >= w) continue; let tt = t + (i >= w - 2 ? 1 : i <= 1 ? -1 : 0);
        // the rounded ends of the truss: shave the corners
        const cx = Math.min(i, w - 1 - i), cyy = Math.min(j, h - 1 - j); if (cx + cyy < 2 && !(cx === 1 && cyy === 1)) continue;
        img.px(x + i, y + j, T(R, tt)); }
      s += len; } }
  // wisps standing proud of the top and the ends: two or three stalks from one root, splaying, lit at their tips
  const wisp = (X, Y, dx, dy, n, k) => { for (let q = 0; q < n; q++) { const len = 2 + Math.floor(H(k, q, seed + 20) * 2), sx = dx + (q - (n - 1) / 2) * 0.6; for (let s = 1; s <= len; s++) img.px(Math.round(X + sx * s), Math.round(Y + dy * s), T(R, b + (s === len ? 2 : 1) - (q === 0 ? 1 : 0))); } };
  for (let k = 0; k < Math.floor(w / 6); k++) { const i = 2 + Math.floor((k + H(k, 7, seed) * 0.8) * (w - 4) / Math.floor(w / 6)); wisp(x + i, y, H(k, 9, seed) - 0.3, -1, 2 + (H(k, 8, seed) > 0.6 ? 1 : 0), k); }
  for (const side of [0, 1]) for (let k = 0; k < Math.floor(h / 4); k++) { const j = 2 + Math.floor(H(k, 10 + side, seed) * (h - 4)); wisp(side ? x + w - 1 : x, y + j, side ? 1 : -1, H(k, 12, seed + side) - 0.6, 2, k + 50 * side); }
  return img; }
// a heap of lumps (Voronoi cells cs across) on a foot yb: prof(u) -> 0..1 height; R / b its ramp and tone; returns the top row per column
export function heap(img, x, yb, w, h, R, b, o = {}) { const cs = o.cs ?? 5, seed = o.seed ?? 1, prof = o.prof || ((u) => Math.pow(Math.sin(u * Math.PI), 0.75));
  const cell = (px, py) => { const gx = Math.floor(px / cs), gy = Math.floor(py / cs); let d1 = 9, d2 = 9, bxx = 0, byy = 0, bh = 0; for (let a = -1; a <= 1; a++) for (let c = -1; c <= 1; c++) { const ccx = gx + a, ccy = gy + c, ox = (ccx + H(ccx, ccy, seed)) * cs, oy = (ccy + H(ccx, ccy, seed + 1)) * cs, d = Math.hypot(px - ox, py - oy) / cs; if (d < d1) { d2 = d1; d1 = d; bxx = ox; byy = oy; bh = H(ccx, ccy, seed + 2); } else if (d < d2) d2 = d; } return { d1, d2, bxx, byy, bh }; };
  const tops = [];
  for (let i = 0; i < w; i++) { const t = Math.round(h * prof((i + 0.5) / w)); tops.push(yb - t); for (let j = 0; j < t; j++) { const X = x + i, Y = yb - t + j, c = cell(i + 100, Y + 100), lx = (i + 100 - c.bxx) / cs, ly = (Y + 100 - c.byy) / cs; let tn = b + (c.bh < 0.28 ? -1 : c.bh > 0.8 ? 1 : 0);
      const lit = lx * 0.6 - ly * 0.8; if (lit > 0.35) tn += 1; else if (lit < -0.45) tn -= 1; if (c.d2 - c.d1 < (o.gap ?? 0.18)) tn -= 1; if (j === 0 && !o.softTop) tn += 1; if (o.tone) tn += o.tone(X, Y) || 0;
      img.px(X, Y, T(o.pick ? o.pick(c.bh, H(Math.round(c.bxx), Math.round(c.byy), seed + 5)) : R, tn)); } }
  return tops; }

// ---------------------------------------------------------------- the beasts' marks
// claw furrows: n parallel grooves (3 or 4, as one paw raked), from (x, y) along (dx, dy) for len px, gap px apart across: each a dark
// groove (two steps down) with the lit far wall (one step up) on its lower-left side; only over paint. Tapers: the last px is one step down
export function claws(img, x, y, dx, dy, len, o = {}) { const n = o.n ?? 3, gap = o.gap ?? 3, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L, nx = -uy, ny = ux, cut = new Set(), lips = [];
  for (let k = 0; k < n; k++) { const ll = len - (k === 0 || k === n - 1 ? 1 + (o.seed ? Math.floor(H(k, 1, o.seed) * 2) : 0) : 0), ox = x + nx * gap * k + ux * (k === n - 1 ? 1 : 0), oy = y + ny * gap * k + uy * (k === n - 1 ? 1 : 0);
    for (let s = 0; s < ll; s++) { const X = Math.round(ox + ux * s), Y = Math.round(oy + uy * s); if (!img.a(X, Y) || cut.has(X + ',' + Y)) continue; const base = img.get(X, Y), end = s === 0 || s === ll - 1;
      cut.add(X + ',' + Y); img.px(X, Y, dn(base, end ? 1 : 2)); if (!end) lips.push([X + (Math.abs(ux) > Math.abs(uy) ? 0 : -1), Y + (Math.abs(ux) > Math.abs(uy) ? 1 : 0)]); } }
  for (const [X, Y] of lips) if (!cut.has(X + ',' + Y) && img.a(X, Y)) { img.px(X, Y, up(img.get(X, Y), 1)); cut.add(X + ',' + Y); }
  return img; }
// gnawing: bites taken out of an edge (alpha cut in shallow scallops), the fresh wood or leather of each bite a step paler, its floor in
// shade; side 'top' | 'left' | 'right' | 'bottom', along from a to b at the edge line e (x for left/right, y for top/bottom)
export function gnaw(img, side, e, a, b, depth = 2, seed = 1) { let p = a;
  while (p < b) { const bw = 3 + Math.floor(H(p, 1, seed) * 3), dep = Math.max(1, Math.round(depth * (0.6 + H(p, 2, seed) * 0.6)));
    for (let q = 0; q < bw && p + q < b; q++) { const u = (q + 0.5) / bw, dd = Math.round(dep * Math.sqrt(Math.max(0, 1 - (2 * u - 1) * (2 * u - 1))));
      for (let r = 0; r < dd; r++) { const X = side === 'left' ? e + r : side === 'right' ? e - r : p + q, Y = side === 'top' ? e + r : side === 'bottom' ? e - r : p + q; img.px(X, Y, 0); }
      const X = side === 'left' ? e + dd : side === 'right' ? e - dd : p + q, Y = side === 'top' ? e + dd : side === 'bottom' ? e - dd : p + q; if (img.a(X, Y)) img.px(X, Y, up(img.get(X, Y), dd > 0 ? 2 : 0)); }
    p += bw + (H(p, 3, seed) > 0.5 ? 1 : 0); }
  return img; }

// ---------------------------------------------------------------- iron
// an iron strap (lying or standing) with nail heads at its ends and every `pitch` px
export function strap(img, x, y, w, h, o = {}) { const R = o.R || I, b = o.b ?? 2, vert = h > w;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, T(R, b + (vert ? (i === w - 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0))));
  const L = vert ? h : w, p = o.pitch ?? 0; if (o.nails !== false) for (let s = 1; s < L - 1; s += p || L) { if (s > L - 3) break; const X = vert ? x + Math.floor((w - 1) / 2) : x + s, Y = vert ? y + s : y + Math.floor((h - 1) / 2); img.px(X, Y, T(R, b + 2)); }
  if (o.nails !== false && L > 3) { const X = vert ? x + Math.floor((w - 1) / 2) : x + L - 2, Y = vert ? y + L - 2 : y + Math.floor((h - 1) / 2); img.px(X, Y, T(R, b + 2)); }
  if (o.rust) for (const [rx, ry, n] of o.rust) for (let k = 0; k < n; k++) on(img, rx, ry + k, RU[k === 0 ? 2 : 1]);
  return img; }
// an iron ring (r 2..4) hanging at (cx, cy) face-on: lit on its upper right, shade below-left
export function ring(img, cx, cy, r, R = I, b = 3) { for (let py = Math.floor(cy - r - 1); py <= cy + r + 1; py++) for (let px = Math.floor(cx - r - 1); px <= cx + r + 1; px++) { const dx = px + 0.5 - cx, dy = py + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r + 0.5 || d < r - 0.7) continue; const lit = (dx * 0.6 - dy * 0.8) / (d || 1); img.px(px, py, T(R, b + (lit > 0.4 ? 1 : lit < -0.4 ? -1 : 0))); } }

// ---------------------------------------------------------------- stone
// a dressed gritstone block: lit top (+2) and right (+1), foot and left -1; the coarse grain as 2 px pits (a dark point with a lit lip),
// tooled in diagonal drafts if o.tool; chips (2 x 2 alpha bites) at o.chips; o.round eases the top corners
export function grit(img, x, y, w, h, o = {}) { const R = o.R || GR, b = o.b ?? 3, seed = o.seed ?? 4;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (o.round && j === 0 && (i === 0 || i === w - 1)) continue; const m = vnoise((x + i) / 5 + seed, (y + j) / 3.5, seed);
    let t = b + (m > 0.74 ? 1 : m < 0.24 ? -1 : 0); if (j === 0) t = b + (o.hi ?? 2); else if (i === w - 1) t += 1; else if (i === 0) t -= 1; if (j === h - 1 && h > 2) t = Math.min(t, b) - 1;
    img.px(x + i, y + j, T(R, t)); }
  for (let k = 0; k < Math.floor(w * h / 26); k++) { const px = x + 1 + Math.floor(H(k, 1, seed) * (w - 3)), py = y + 2 + Math.floor(H(k, 2, seed) * Math.max(1, h - 4)); if (!img.a(px, py) || !img.a(px + 1, py)) continue; img.px(px, py, T(R, b - 1)); if (H(k, 3, seed) > 0.4) img.px(px + 1, py, T(R, b - 1)); if (img.a(px, py + 1)) img.px(px, py + 1, T(R, b + 1)); }
  if (o.tool) for (let j = 2; j < h - 1; j += 3) for (let i = 1 + (j % 2); i < w - 2; i += 4) if (H(i, j, seed + 9) > 0.45) { img.px(x + i, y + j, T(R, b - 1)); img.px(x + i + 1, y + j - 1, T(R, b - 1)); }
  for (const [cx, cyy] of o.chips || []) for (let a = 0; a < 2; a++) for (let c = 0; c < 2; c++) img.px(x + cx + a, y + cyy + c, 0);
  return img; }

// ---------------------------------------------------------------- liquid and paint
// still water lying level from x to x + w at row y: the cool sheen row broken in runs, then the dark body for h rows
export function water(img, x, y, w, h = 2, seed = 1) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, j === 0 ? WT[2] : WT[1]);
  for (let s = 1; s < w - 2; s += 5 + Math.floor(H(s, 2, seed) * 4)) { const n = 2 + Math.floor(H(s, 3, seed) * 2); for (let i = 0; i < n && s + i < w - 1; i++) img.px(x + s + i, y, MS[i === 1 ? 2 : 1]); } }
// a painted band over what is painted (keeps the form's light): every painted px takes the paint ramp at the tone its own ramp had,
// offset; f(x, y) -> true where the paint lies; worn where o.wear(x, y) (the bare stuff shows through)
const LOOK = new Map(); for (const R of [OK, WD, GR, HL, LS, I, RB, SW, GB, FC, LE, DT, BT, BZ, RED, OCH, CP, CPP, GD, EA, ST, BK]) R.forEach((c, i) => { if (!LOOK.has(c)) LOOK.set(c, [R, i]); });
export const toneOf = (c) => { const e = LOOK.get(c); return e ? e[1] : 2; };
export function paint(img, x, y, w, h, P, off, f, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i, Y = y + j; if (!img.a(X, Y) || (f && !f(X, Y))) continue; if (o.wear && o.wear(X, Y)) continue; img.px(X, Y, T(P, toneOf(img.get(X, Y)) + off)); } }
