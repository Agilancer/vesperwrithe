// Rookeries prop kit (scenery and large). The look: silvered, rain-bleached board-and-batten (three close values per wall, a fresh patch a step
// warmer), lime-wash flaking to lath, tarpaper and tar, tin sheets, rope and withy, flat washing on a line, a few small lit panes. One light, the
// moon, UPPER RIGHT: tops and right edges take the rim. Warmth is never baked beyond a dim pane; flames come from `flames` points.
// Master ramps only (ENV, ZOMBIE), stains / moss / rust / tar in runs of 2 to 4 px, never single-pixel noise.
import { Img, outline, idx, hash, cylTone, E, Z, block } from '../deco/_brush.mjs';
export { Img, idx, hash, cylTone, E, Z };
export const BK = E.bark, WD = E.wood, I = E.iron, ST = E.stone, EA = E.earth, GR = E.grass, LF = E.leaf, SK = E.sky, FL = E.flame, HL = E.hall, DP = E.deep, WT = E.water, MS = E.mist;
export const GM = Z.gambeson, FB = Z.fleshB, SHR = Z.shroud, RG = Z.ragB, RU = Z.rust, DT = Z.dirt, FC = Z.fleshC, HZ = Z.hose;
// silvered board: dark mauve-brown boards bleaching to a grey, the moon rim last (index 5, 6)
export const SV = [BK[1], BK[2], BK[3], BK[4], GM[1], ST[5], ST[6]];
export const TAR = [BK[0], BK[1], BK[2], I[2], I[3]];
export const LIME = [GM[0], GM[1], GM[2], GM[3]];
export const OL = BK[0];
export const AMB = E.gold[2], AMD = E.gold[1];   // a dim amber ember, for lit panes
export const H = (x, y, s = 0) => hash(x, y, s);
export const cl = (v, a, b) => Math.max(a, Math.min(b, v));
export const box = (img, x, y, w, h, R, b, o = {}) => block(img, x, y, w, h, R, b, o);
// a prop: fn(img) paints (leave 1 px free at left, right and top for the outline) and may return a list of flame points
export function mk(w, h, fn, o) { const img = new Img(w, h); const r = fn(img); outline(img, OL, o); return Array.isArray(r) ? { img, flames: r } : img; }
export const item = (k, title, at, paint, layer) => ({ k, title, at, paint, ...(layer ? { layer } : {}) });
// a wall item that must hang with its lowest edge `foot` px over the floor (the default mount is 48): the baker crops transparent rows, so the
// anchor carries the lift. anchor = [centre x, h + (foot - 48)]
export function lifted(it, foot) { const r = it.paint(), im = r.img || r, b = im.bounds(); return { ...it, anchor: [Math.floor(b.w / 2), b.h + (foot - 48)] }; }

// ---------------------------------------------------------------- boards, tarpaper, tin
// weathered boards: vertical (batten-joint) or horizontal (lapped); bw board width; three close values, grain in dashes of 3, nail pairs
export function boards(img, x, y, w, h, o = {}) {
  const R = o.R || SV, b = o.b ?? 3, bw = o.bw ?? 8, vert = o.vert !== false, s = o.seed ?? 1, A = vert ? w : h, L = vert ? h : w;
  for (let a = 0; a < A; a++) { const k = Math.floor(a / bw), ln = a % bw, tv = [0, 1, 0, -1, 0][Math.floor(H(k, s, 1) * 5)];
    for (let l = 0; l < L; l++) { let t = b + tv;
      if (ln === bw - 1) t = b - 2; else if (vert ? ln === bw - 2 : ln === 0) t += 1;
      else if (ln > 1 && ln < bw - 2 && l % 7 >= 2 && l % 7 <= 4 && ln === 1 + Math.floor(H(k, Math.floor(l / 7), s + 5) * (bw - 3)) && H(k, Math.floor(l / 7), s + 9) > 0.45) t -= 1;
      img.px(vert ? x + a : x + l, vert ? y + l : y + a, idx(R, t)); } }
  if (bw >= 6 && !o.nonail) for (let k = 0; (k + 1) * bw <= A + 1; k++) { const c = k * bw + (bw >> 1) - 1; for (const l of [3, L - 5]) if (l > 0) for (let d = 0; d < 2; d++) img.px(vert ? x + c + d : x + l, vert ? y + l : y + c + d, idx(R, b - 2)); }
  return img;
}
// moon rim on the right edge and top of a panel
export function rimOn(img, x, y, w, h, R = SV, top = true, right = true) { if (top) for (let i = 0; i < w; i++) img.px(x + i, y, R[6]); if (right) for (let j = top ? 1 : 0; j < h; j++) img.px(x + w - 1, y + j, R[5]); }
export function rim(img, x, y, w, h, R = SV) { rimOn(img, x, y, w, h, R); }
// a fresh patch of boards (a step warmer)
export function patch(img, x, y, w, h, o = {}) { boards(img, x, y, w, h, { R: WD, b: 2, bw: o.bw ?? 7, vert: o.vert, seed: o.seed ?? 2 }); }
// roofing felt in strips (rows of 12 with a batten), tar, a rain-wet sheen in dashes of 4
export function tarpaper(img, x, y, w, h, o = {}) { const sh = o.strip ?? 12, s = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const r = j % sh, k = Math.floor(j / sh); let t = 1 + (H(k, s, 3) > 0.6 ? 1 : 0); if (r === 0) t = 0; else if (r === 1) t += 1; if (i % 16 >= 14 && r > 0) t += 1;
    if (r === 3 && (i + k * 5) % 13 < 4 && H(k, Math.floor((i + k * 5) / 13), s) > 0.5) t = 3; img.px(x + i, y + j, TAR[cl(t, 0, 4)]); } }
// corrugated tin sheets across w, each 24 wide, rust in groups
export function tin(img, x, y, w, h, o = {}) { const s = o.seed ?? 1, b = o.b ?? 3;
  for (let i = 0; i < w; i++) { const sheet = Math.floor(i / 24), c = i % 4, t = b + [0, 1, 0, -1][c] + (sheet % 2 ? -1 : 0);
    for (let j = 0; j < h; j++) { let tt = t; if (j === 0) tt += 1; if (i % 24 === 23) tt = b - 2; img.px(x + i, y + j, idx(I, tt)); } }
  for (let n = 0; n < Math.max(1, Math.round(w * h / 400)); n++) { const rx = Math.floor(H(n, s, 4) * (w - 4)), ry = Math.floor(H(n, s, 5) * (h - 3)), rw = 3 + Math.floor(H(n, s, 6) * 3); for (let j = 0; j < 2; j++) for (let i = 0; i < rw; i++) img.px(x + rx + i, y + ry + j, j ? RU[1] : (i > rw - 2 ? WD[2] : RU[2])); } }
// lime-wash flaking to lath: spalled patches where the lath shows
export function limewash(img, x, y, w, h, o = {}) { const s = o.seed ?? 1;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const sp = (H(Math.floor((i + 5) / 9), Math.floor((j + 3) / 11), s) > 0.8) && (i % 9 > 1 && j % 11 > 1); let t = 1 + ((i + (j >> 3) * 5) % 37 > 28 ? 1 : 0); if (j === 0) t = 0; img.px(x + i, y + j, sp ? (j % 4 < 2 ? WD[1] : WD[2]) : LIME[cl(t + 1, 0, 3)]); } }
// ---------------------------------------------------------------- posts, beams, rope
export function post(img, x, y, w, h, R = SV, b = 3, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + cylTone((i + 0.5) / w); if (j === 0) t += 1; if (o.grain !== false && H(i, Math.floor(j / 6), (o.seed ?? 1) + 4) > 0.9 && j % 6 > 0 && j % 6 < 4) t -= 1; img.px(x + i, y + j, idx(R, t)); } }
export function beam(img, x, y, w, h, R = SV, b = 3) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = (j + 0.5) / h; let t = b + (v < 0.25 ? 1 : v < 0.6 ? 0 : v < 0.85 ? -1 : -2); if (i === w - 1) t += 1; img.px(x + i, y + j, idx(R, t)); } }
// an iron bar, flat, lit on top / right
export function bar(img, x, y, w, h, b = 3, R = I) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const t = b + (h >= w ? (i === w - 1 && w > 1 ? 1 : i === 0 && w > 2 ? -1 : 0) : (j === 0 ? 1 : j === h - 1 && h > 2 ? -1 : 0)); img.px(x + i, y + j, idx(R, t)); } }
// a straight rod, w thick
export function rod(img, x0, y0, x1, y1, R, b, w = 2) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) * 2) + 1, flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0);
  for (let s = 0; s <= n; s++) { const x = Math.round(x0 + (x1 - x0) * s / n), y = Math.round(y0 + (y1 - y0) * s / n); for (let i = 0; i < w; i++) img.px(flat ? x : x + i, flat ? y + i : y, idx(R, b + (i === 0 && w > 1 ? 1 : i === w - 1 && w > 1 ? -1 : 0) * (flat ? 1 : -1))); } }
// a rope between two points, 2 thick, twisted two-tone, a parabolic sag (stepped pixel runs)
export function rope(img, x0, y0, x1, y1, sag = 0, o = {}) { const R = o.R || RG, b = o.b ?? 2, th = o.th ?? 2, flat = Math.abs(x1 - x0) >= Math.abs(y1 - y0), n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0));
  for (let s = 0; s <= n; s++) { const t = n ? s / n : 0, x = Math.round(x0 + (x1 - x0) * t + (flat ? 0 : sag * 4 * t * (1 - t))), y = Math.round(y0 + (y1 - y0) * t + (flat ? sag * 4 * t * (1 - t) : 0));
    for (let i = 0; i < th; i++) { const tone = i === 0 ? b + 1 - ((s >> 1) % 2) * 0 : b - 1 + ((s >> 1) % 2); img.px(flat ? x : x + i, flat ? y + i : y, idx(R, tone)); } } }
// a coil of rope lying flat (side-on): stacked loops
export function coil(img, x, yb, w, h, R = RG) { for (let j = 0; j < h; j++) { const hw = (w / 2) * (1 - 0.06 * Math.abs(j - h / 2)); for (let i = Math.round(w / 2 - hw); i < Math.round(w / 2 + hw); i++) { const band = Math.floor(j / 2) % 2, t = 2 + band + (i > w * 0.65 ? 1 : i < w * 0.2 ? -1 : 0) - (j === h - 1 ? 1 : 0); img.px(x + i, yb - h + j, idx(R, t)); } } }
// ---------------------------------------------------------------- vessels
// a barrel: bulging staves, hoops (iron or wood), a lit rim; x left, yb floor, w wide, h tall
export function barrel(img, x, yb, w, h, o = {}) { const R = o.R || WD, b = o.b ?? 2, HR = o.hoop || I, hb = o.hb ?? 3, y0 = yb - h, cx = x + w / 2, s = o.seed ?? 1, hs = o.hoops || [3, Math.round(h / 2) - 1, h - 6];
  for (let j = 0; j < h; j++) { const v = (j - h / 2) / (h / 2), hw = w / 2 - v * v * 1.6, xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    for (let X = xa; X < xb; X++) { const u = (X - xa + 0.5) / (xb - xa); let t = b + cylTone(u); if ((X - xa) % 6 === 5 && u < 0.9) t -= 1; if (j === 0) t += 1; if (j === h - 1) t -= 1; if (o.grain !== false && j % 8 >= 2 && j % 8 <= 4 && H(X, Math.floor(j / 8), s) > 0.86) t -= 1;
      let c = idx(R, t); if (hs.includes(j) || hs.includes(j - 1)) { c = idx(HR, hb + cylTone(u) + (hs.includes(j) ? 1 : -1)); } img.px(X, y0 + j, c); } }
  return y0; }
// a crate of boards with a frame and a brace
export function crate(img, x, yb, w, h, o = {}) { const R = o.R || SV, b = o.b ?? 3, y = yb - h; boards(img, x, y, w, h, { R, b, bw: 7, vert: false, seed: o.seed ?? 3, nonail: true });
  for (const cx of [x, x + w - 3]) for (let j = 0; j < h; j++) for (let i = 0; i < 3; i++) img.px(cx + i, y + j, idx(R, b - 1 + (i === 2 ? 1 : 0) + (j === 0 ? 1 : 0)));
  for (const cy of [y, y + h - 3]) for (let i = 0; i < w; i++) for (let j = 0; j < 3; j++) img.px(x + i, cy + j, idx(R, b - 1 + (j === 0 ? 1 : 0) - (j === 2 ? 1 : 0)));
  if (!o.nobrace) rod(img, x + 3, y + h - 4, x + w - 4, y + 3, R, b, 2); for (const [px, py] of [[x + 1, y + 1], [x + w - 3, y + 1], [x + 1, y + h - 3], [x + w - 3, y + h - 3]]) { img.px(px, py, idx(R, b - 2)); img.px(px + 1, py, idx(R, b - 2)); }
  rimOn(img, x, y, w, h, R === SV ? SV : R, true, true); }
// a sack of coarse linen: neck, belly, folds, a rope tie; x left, yb floor
export function sack(img, x, yb, w, h, o = {}) { const R = o.R || GM, b = o.b ?? 1, y0 = yb - h, cx = x + w / 2, tie = Math.round(h * 0.16);
  for (let j = 0; j < h; j++) { const v = j / h, hw = (w / 2) * (v < 0.1 ? 0.6 : v < 0.2 ? 0.74 : 0.84 + 0.16 * Math.sin(Math.min(1, (v - 0.2) / 0.3) * Math.PI / 2)) * (v > 0.9 ? 0.86 : 1), xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    for (let X = xa; X < xb; X++) { const u = (X - xa + 0.5) / (xb - xa); let t = b + cylTone(u) * 0.8; if (j > tie + 2 && ((X + (j >> 2) * 3) % 9 === 0) && j % 8 < 5) t -= 1; if (j === 0 || (j === h - 1)) t -= 0; img.px(X, y0 + j, idx(R, Math.round(t))); } }
  for (let X = Math.round(cx - w * 0.2); X < Math.round(cx + w * 0.2); X++) img.px(X, y0 + tie, idx(RG, 2 + (X > cx ? 1 : 0))); }
// a wicker basket / round pail body, tapered
export function basket(img, x, yb, w, h, o = {}) { const R = o.R || WD, y0 = yb - h;
  for (let j = 0; j < h; j++) { const hw = (w / 2) * (1 - 0.14 * (j / h) * (o.taper ?? 1)) * (o.flare ? 0.86 + 0.14 * (j / h) : 1), x0 = Math.round(x + w / 2 - hw), x1 = Math.round(x + w / 2 + hw);
    for (let X = x0; X < x1; X++) { const u = (X - x0) / Math.max(1, x1 - x0), band = Math.floor((j + (X >> 2)) / 2) % 2; img.px(X, y0 + j, idx(R, 2 + band + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j > h - 3 ? 1 : 0) + (j === 0 ? 1 : 0))); } } }
// a wooden pail: staves, two iron hoops, a rope bail drawn as stepped runs
export function pail(img, x, yb, w, h, o = {}) { const y0 = yb - h, R = o.R || SV;
  for (let j = 0; j < h; j++) { const hw = (w / 2) * (1 - 0.18 * (j / h)), x0 = Math.round(x + w / 2 - hw), x1 = Math.round(x + w / 2 + hw);
    for (let X = x0; X < x1; X++) { const u = (X - x0 + 0.5) / (x1 - x0); let t = 3 + cylTone(u); if ((X - x0) % 4 === 3 && u < 0.9) t -= 1; if (j === 0) t += 1; const hp = j === 1 || j === h - 3; img.px(X, y0 + j, hp ? idx(I, 3 + cylTone(u)) : idx(R, t)); } } }
// an iron pot, round bellied, with a rim; x left, yb floor
export function pot(img, x, yb, w, h, o = {}) { const R = o.R || I, y0 = yb - h, cx = x + w / 2;
  for (let j = 0; j < h; j++) { const v = j / h, hw = (w / 2) * (v < 0.12 ? 0.82 : Math.sqrt(Math.max(0.05, 1 - Math.pow((v - 0.55) / 0.55, 2)))) * (v < 0.12 ? 1 : 1), xa = Math.round(cx - hw), xb = Math.round(cx + hw);
    for (let X = xa; X < xb; X++) { const u = (X - xa + 0.5) / (xb - xa); img.px(X, y0 + j, idx(R, 2 + cylTone(u) + (j < 2 ? 1 : 0) - (j === h - 1 ? 1 : 0))); } } }
// a heap profile: rubbish, straw, rags; prof(u) in 0..1
export function heap(img, x, yb, w, h, R, b, o = {}) { const s = o.seed ?? 1, cs = o.cs ?? 4, prof = o.prof || ((u) => Math.pow(Math.sin(Math.PI * Math.pow(u, 0.9)), 0.7));
  for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, hh = Math.max(1, Math.round(h * prof(u))); for (let j = 0; j < hh; j++) { const y = yb - 1 - j, cell = H(Math.floor((i + (j >> 1)) / cs), Math.floor(j / 3), s); let t = b + (cell > 0.66 ? 1 : cell < 0.25 ? -1 : 0) + (j === hh - 1 ? 1 : 0) + (u > 0.55 && j > hh - 3 ? 1 : 0) - (j < 2 ? 1 : 0); img.px(x + i, y, idx(R, t)); } } }
// a small flat cloth hung from two pegs on a line: x, y top-left, w, h; folds are columns
export function cloth(img, x, y, w, h, R, b, o = {}) { const ph = o.ph ?? 0;
  for (let i = 0; i < w; i++) { const f = (i + ph) % 8, ft = f < 2 ? 1 : f < 5 ? 0 : -1; for (let j = 0; j < h; j++) { let t = b + ft; if (j < 2) t -= 1; if (j === h - 1) t -= 1; if (i === w - 1) t += 1; img.px(x + i, y + j, idx(R, t)); } }
  if (o.stripe) for (let i = 0; i < w; i++) for (let j = o.stripe[0]; j < o.stripe[1]; j++) img.px(x + i, y + j, idx(o.stripe[2], o.stripe[3] + (((i + ph) % 8) < 2 ? 1 : ((i + ph) % 8) < 5 ? 0 : -1)));
  if (o.pegs !== false) for (const px of [x + 2, x + w - 4]) { for (let j = -1; j < 3; j++) { img.px(px, y + j, WD[3]); img.px(px + 1, y + j, WD[4]); } } }
// stones in a ring: round, grey, lit on the top right
export function stoneBlock(img, x, yb, w, h, b = 3) { for (let j = 0; j < h; j++) { const v = (j + 0.5) / h, hw = (w / 2) * Math.sqrt(Math.max(0.1, 1 - Math.pow((v - 0.55) / 0.6, 2))); for (let i = Math.round(w / 2 - hw); i < Math.round(w / 2 + hw); i++) { const u = (i - (w / 2 - hw)) / (2 * hw); img.px(x + i, yb - h + j, idx(ST, b + (j === 0 ? 1 : 0) + (u > 0.65 ? 1 : u < 0.2 ? -1 : 0) - (j === h - 1 ? 1 : 0))); } } }
// moss in 2 to 4 px runs
export function moss(img, x, y, w, n = 3, s = 1) { for (let k = 0; k < n; k++) { const mx = x + Math.floor(H(k, s, 7) * Math.max(1, w - 4)), rw = 2 + Math.floor(H(k, s, 8) * 3); for (let i = 0; i < rw; i++) { if (img.a(mx + i, y)) img.px(mx + i, y, GR[2 + (i % 2)]); if (img.a(mx + i, y + 1) && i < rw - 1) img.px(mx + i, y + 1, LF[3]); } } }
// a small dim lit pane (rushlight): a dark recess with a dim warm core; returns its flame point
export function litPane(img, x, y, w, h) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, DP[2]); const cx = x + (w >> 1) - 1, cy = y + (h >> 1) - 1; for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) img.px(cx + i, cy + j, AMB); return [cx + 1, cy + 1]; }
// a window opening w x h: frame boards round it, a pane of rag/paper or dark
export function windowFrame(img, x, y, w, h, o = {}) { box(img, x - 3, y - 3, w + 6, h + 6, SV, 3, { hi: 1 }); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, o.dark ? DP[1] : DP[2]); box(img, x - 3, y + h, w + 6, 3, SV, 4, { hi: 2 }); }
// a rung ladder, vertical with stepped lean: x left, yb foot, h tall, w between rails; lean = px shift over the height
export function ladder(img, x, yb, w, h, o = {}) { const lean = o.lean ?? 0, R = o.R || SV, y0 = yb - h, off = (j) => Math.round(lean * (1 - j / h));
  for (let j = 0; j < h; j++) { const ox = off(j); for (const rx of [0, w - 3]) for (let i = 0; i < 3; i++) img.px(x + ox + rx + i, y0 + j, idx(R, 3 + (i === 2 ? 1 : i === 0 ? -1 : 0))); }
  for (let j = 6; j < h - 3; j += 10) { const ox = off(j); for (let i = 3; i < w - 3; i++) { img.px(x + ox + i, y0 + j, idx(R, 4)); img.px(x + ox + i, y0 + j + 1, idx(R, 2)); } } }
// ---------------------------------------------------------------- brick, wheels, small shapes
// running-bond brick (chimneys, a few ground storeys): courses 6 (brick 5 + mortar 1), bricks 12 wide, three close earth values, hall-purple mortar
export function bricks(img, x, y, w, h, o = {}) { const ch = o.ch ?? 6, bw = o.bw ?? 12, s = o.seed ?? 1;
  for (let r = 0, yy = y; yy < y + h; r++, yy += ch) { const rh = Math.min(ch, y + h - yy), off = (r % 2) * (bw >> 1);
    for (let j = 0; j < rh; j++) for (let i = 0; i < w; i++) { const bx = Math.floor((i + off) / bw), lane = (i + off) % bw, mortar = j === rh - 1 && rh === ch || lane === 0; let t = 3 + [0, 1, -1, 0][Math.floor(H(bx, r, s) * 4)]; if (j === 0) t += 1; if (lane === bw - 1) t += 0;
      img.px(x + i, yy + j, mortar ? HL[1] : EA[cl(t, 1, 5)]); } } }
// a wheel seen side-on: ring (2 thick), hub, spokes; r outer radius
export function wheel(img, cx, cy, r, o = {}) { const R = o.R || SV, n = o.spokes ?? 8;
  for (let a = 0; a < 360; a += 1) { const t = a * Math.PI / 180; for (const [rr, tone] of [[r, 4], [r - 1, 3], [r - 2, 2]]) { const x = Math.round(cx + Math.cos(t) * rr), y = Math.round(cy + Math.sin(t) * rr); const lit = Math.cos(t) * 0.6 - Math.sin(t) * 0.8 > 0.3; img.px(x, y, idx(R, tone - 1 + (lit ? 1 : 0))); } }
  for (let k = 0; k < n; k++) { const t = k * Math.PI * 2 / n; rod(img, cx, cy, Math.round(cx + Math.cos(t) * (r - 2)), Math.round(cy + Math.sin(t) * (r - 2)), R, 3, 1); }
  for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (Math.abs(i) + Math.abs(j) <= 3) img.px(cx + i, cy + j, idx(I, 3 + (i > 0 ? 1 : i < 0 ? -1 : 0) + (j < 0 ? 1 : 0))); }
// a small clay pot, side-on, tapered: x left, yb floor
export function clayPot(img, x, yb, w, h, o = {}) { const R = o.R || EA, b = o.b ?? 3, y0 = yb - h;
  for (let j = 0; j < h; j++) { const hw = (w / 2) * (j < 2 ? 1 : 0.84 + 0.16 * (1 - j / h)), x0 = Math.round(x + w / 2 - hw), x1 = Math.round(x + w / 2 + hw); for (let X = x0; X < x1; X++) { const u = (X - x0 + 0.5) / (x1 - x0); img.px(X, y0 + j, idx(R, b + cylTone(u) + (j === 0 ? 1 : 0) - (j === h - 1 ? 1 : 0))); } } }
// a pigeon, small and grey, side-on, 8 wide x 7 tall, facing right (flip = left); x left, yb feet row
export function pigeon(img, x, yb, flip = false) { const rows = ['.....hh.', 'tbbbbhhH', 'ttbbbppp', '.tbbbppp', '..bbbpp.', '...l.l..'], map = { h: ST[5], H: GM[1], b: ST[4], t: ST[3], p: ST[6], l: FB[1] };
  rows.forEach((r, j) => { for (let i = 0; i < 8; i++) { const c = r[flip ? 7 - i : i]; if (c !== '.') img.px(x + i, yb - rows.length + j, map[c]); } });
  img.px(flip ? x + 1 : x + 6, yb - 5, DP[0]); }
