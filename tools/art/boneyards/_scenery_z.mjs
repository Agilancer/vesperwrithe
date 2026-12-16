// The Bone Yards scenery: FRONT-layer pieces (at 'floor', layer 'front', drawn over Straker: all well under 40 px; roster in _scenery_w.mjs).
// Low litter of the rows: a grave board fallen off one of its posts, spade-cut clods, a broken ash urn, a spade left at the foot of a cut bank, a thigh bone
// and a rib turned up in the clay (dull, the only bones), flint and lime fallen out of the wall, a run of grave rail snapped off its kerb. Kit: _scenery_kit2.mjs.
import { Img, mk, front, over, pole, freestone, flint, tuft, clod, twine, rustRun, H, idx, FS, ST, DP, EA, GR, WD, BK, I, BN, DT, FB, RB } from './_scenery_kit2.mjs';

// weathered oak in moonlight: silver-grey, the top value only on arrises
const OAK = [BK[1], BK[2], BK[3], FS[1], FS[2], FS[3]];

// a lump over a polygon: lit along its top (two rows) and its east side, dark along its foot and west side, a few 2 x 2 darker stones; o.cut: x from
// which a clean spade-cut face (one step lighter, no stones) runs to the east end
function lump(img, pts, R, b, seed = 1, o = {}) { const m = new Img(img.w, img.h); m.poly(pts, 0xff000001);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!m.a(x, y)) continue; const up = !m.a(x, y - 1), up2 = !m.a(x, y - 2), dn = !m.a(x, y + 1), e = !m.a(x + 1, y), w = !m.a(x - 1, y);
    let t = b; if (up) t += 2; else if (e || up2) t += 1; if (dn) t -= 1; else if (w) t -= 1;
    const cut = o.cut !== undefined && x >= o.cut; if (cut && !up && !dn) t = b + 1;
    if (!cut && !up && !dn && !w && !e && H(x >> 1, y >> 1, seed) > 0.86) t -= 1; img.px(x, y, idx(R, t)); } }
// a knob of bone: a small round, lit upper right
const knob = (img, cx, cy, r, ry = r) => img.ellipse(cx, cy, r, ry, (x, y, u, v) => { const l = u * 0.6 - v * 0.8; return l > 0.35 ? BN[2] : l < -0.55 ? BN[0] : BN[1]; });

// ------------------------------------------------------------ sx_toppled_board
// a bed-head grave board, weathered oak gone silver: its east end still nailed across the face of its standing post, its west post snapped to a split
// stump and the board fallen aslant from it into a turf tussock; moulded top edge, cut letters worn shallow, a check split along the grain, moss at its foot
const GL = { H: ['101', '111', '101', '101'], E: ['111', '110', '100', '111'], R: ['110', '101', '110', '101'], L: ['100', '100', '100', '111'], I: ['010', '010', '010', '010'], S: ['011', '100', '011', '110'], ' ': ['000', '000', '000', '000'] };
const toppledBoard = () => mk(56, 26, (img) => {
  clod(img, 25, 25, 24, 3.4, 3, { R: DT, b: 1, turf: true });
  // the standing post: a rounded, weathered cap, lit east
  for (let y = 1; y <= 25; y++) for (let x = 43; x <= 47; x++) { if (y === 1 && (x === 43 || x === 47)) continue; let t = x === 43 ? 1 : x === 47 ? 3 : 2; if (y <= 2) t = x >= 45 ? 4 : 3; if (y > 3 && x === 45 && H(0, y >> 2, 7) > 0.6) t = 1; img.px(x, y, OAK[t]); }
  // the snapped stump, split at the top
  const st = [19, 17, 20, 18]; for (let x = 1; x <= 4; x++) for (let y = st[x - 1]; y <= 25; y++) img.px(x, y, OAK[y === st[x - 1] ? 4 : x === 1 ? 1 : x === 4 ? 3 : 2]);
  // the board: thickness 9 across its run; k: 0 arris, 1 the moulding's shadow, 3..6 the letter band, 8 its foot
  const x0 = 7, y0 = 14, x1 = 49, y1 = 4, L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
  const at = (s, k) => [Math.round(x0 + ux * s + nx * k), Math.round(y0 + uy * s + ny * k)];
  for (let s = 0; s <= L; s += 0.3) for (let k = 0; k < 9; k += 0.4) { const kk = Math.floor(k); let t = kk === 0 ? 4 : kk === 1 ? 1 : kk === 8 ? 2 : 3;
    if ((kk === 2 || kk === 7) && H(Math.floor((s + kk * 3) / 7), kk, 4) > 0.42) t = 2; if (kk === 5 && H(Math.floor((s + 2) / 9), 5, 6) > 0.8) t = 2; if (s < 1 && kk > 0) t = 2; if (kk === 7 && s > 3 && s < 13) t = 0; const [X, Y] = at(s, k); img.px(X, Y, OAK[t]); }
  // the letters, cut shallow and worn: a sheared line of capitals along the board
  let s = 10; for (const ch of 'HERE LIES') { const g = GL[ch]; for (let c = 0; c < 3; c++) for (let r = 0; r < 4; r++) if (g[r][c] === '1' && H(Math.floor(s) + c, r, 9) > 0.16) { const [X, Y] = at(s + c, 3.2); img.px(X, Y + r, OAK[0]); } s += ch === ' ' ? 2 : 4; }
  // nails through its east end into the post, moss along its foot where it lies in the grass
  for (const k of [2.5, 6.5]) { const [X, Y] = at(L - 3, k); img.px(X, Y, I[1]); img.px(X + 1, Y, I[2]); }
  for (let q = 0; q < 9; q += 0.5) { const [X, Y] = at(q, 8); img.px(X, Y, GR[q < 5 ? 2 : 1]); }
  tuft(img, 3, 25, 12, 8, 5, { dead: 0.25 }); tuft(img, 40, 25, 11, 6, 6, { dead: 0.3 }); tuft(img, 21, 25, 6, 4, 7);
  return []; });

// ------------------------------------------------------------ sx_clods
// clods thrown out of a dig: a big spit of clay with its spade-cut face clean and lit, a turf spit lying grass up with roots out of its cut end, small
// crumbs, and a whole flint nodule turned up with them
const clods = () => mk(46, 14, (img) => {
  lump(img, [[1, 13.5], [2, 8.5], [5, 6.5], [10, 5.5], [14, 6], [17, 7], [17.5, 13.5]], DT, 2, 11, { cut: 16 });
  lump(img, [[23, 13.5], [23.5, 9.5], [26, 8.5], [33, 8.5], [35, 9.5], [35.5, 13.5]], DT, 1, 12, { cut: 34 });
  for (let x = 24; x <= 34; x++) { img.px(x, 8, GR[x % 4 === 1 ? 2 : 3]); img.px(x, 9, GR[2]); img.px(x, 10, x > 32 ? EA[3] : EA[2]); } img.px(23, 9, GR[2]); img.px(23, 10, EA[2]);
  for (const [x, y, h] of [[25, 7, 2], [27, 7, 1], [29, 6, 3], [31, 7, 2], [33, 7, 1]]) for (let j = 0; j < h; j++) img.px(x + (j === 2 ? 1 : 0), y - j, GR[j ? 3 : 2]);
  twine(img, [[36, 10.5], [37.5, 11], [38.5, 12.5]], RB, 2);
  lump(img, [[39, 13.5], [39.5, 11], [42, 10], [44.5, 11.5], [44.5, 13.5]], DT, 2, 13); lump(img, [[19, 13.5], [19.5, 11.5], [21.5, 11], [22, 13.5]], DT, 1, 14);
  flint(img, 20.5, 8.6, 2.4, 2, 5, { whole: true });
  return []; });

// ------------------------------------------------------------ sx_broken_urn
// a salt-glazed stoneware ash urn lying on its side on its belly, the moon along its top; a sherd broken out of its shoulder (the dark inside, the fired edge
// lit on the far rim), the sherd lying by its foot, its lid rolled off; bone-grey ash spilled from its mouth with charcoal and calcined flecks
const brokenUrn = () => mk(40, 18, (img) => { const xm = 7, xf = 30, cy = 10.4, len = xf - xm;
  const rad = (t) => (t < 0.05 ? 3.3 : t < 0.14 ? 2.5 : t < 0.42 ? 2.5 + 3.1 * Math.sin(((t - 0.14) / 0.28) * Math.PI / 2) : t < 0.6 ? 5.6 : t < 0.9 ? 5.6 - 2.5 * ((t - 0.6) / 0.3) ** 1.3 : 3.5);
  // the ash first, the urn's mouth lies in it
  for (let x = 0; x <= 11; x++) { const h = Math.round(3.4 * Math.exp(-(((x - 6) / 3.6) ** 2))); for (let j = 0; j <= h; j++) img.px(x, 17 - j, j === h ? FB[3] : j === h - 1 ? FB[2] : FB[1]); }
  for (let x = xm; x <= xf; x++) { const t = (x - xm) / len, r = rad(t); for (let y = Math.round(cy - r); y <= Math.round(cy + r); y++) { const v = (y + 0.5 - (cy - r)) / (2 * r + 1);
    let tn = v < 0.14 ? 4 : v < 0.38 ? 3 : v < 0.7 ? 2 : 1; if (t > 0.9) tn = Math.min(4, tn + 1); if (t >= 0.05 && t < 0.14 && v > 0.2) tn = Math.max(1, tn - 1); img.px(x, y, DT[tn]); } }
  // the break: the hole into the dark, the fired edge lit along its far (lower) rim
  img.poly([[13.5, 4], [15, 5.6], [18.5, 6.8], [21, 5.4], [22.5, 4.4], [21, 3.6], [16, 3.6]], EA[0]);
  for (const [x, y] of [[15, 5], [16, 6], [17, 6], [18, 6], [19, 6], [20, 5]]) img.px(x, y, DT[1]); for (const [x, y] of [[16, 7], [17, 7], [18, 7], [19, 7], [20, 6], [21, 5]]) img.px(x, y, DT[4]);
  // charcoal and calcined bone in the ash
  for (const [x, y] of [[3, 15], [8, 16]]) { img.px(x, y, BK[1]); img.px(x + 1, y, BK[2]); } img.px(5, 14, BN[1]); img.px(6, 14, BN[1]);
  // the sherd by its foot and the lid, on its side, its knob up
  img.poly([[31, 17], [32.5, 15], [35, 14.6], [35.5, 17]], DT[2]); img.px(33, 15, DT[4]); img.px(34, 15, DT[3]);
  for (let x = 33; x <= 39; x++) { img.px(x, 12, x < 35 ? DT[3] : DT[4]); img.px(x, 13, DT[2]); } for (const [x, y, c] of [[35, 11, DT[3]], [36, 11, DT[4]], [35, 10, DT[3]], [36, 10, DT[3]]]) img.px(x, y, c);
  return []; });

// ------------------------------------------------------------ sx_spade_cut
// the edge of a fresh cut: a bank of turf over a sheer clay face (the root mat dark, a flint in the clay), the cut floor; a D-grip grave spade driven in
// slantwise at the bank's foot, its tread lit, the ash shaft leaning back over the bank; the lifted turves stacked by it, grass to grass
const spadeCut = () => mk(44, 38, (img) => {
  for (let x = 0; x <= 21; x++) for (let y = 21; y <= 37; y++) { let c = y === 21 ? GR[3] : y === 22 ? GR[2] : y < 25 ? EA[2] : y < 31 ? DT[2] : DT[1]; if (x >= 20 && y > 22) c = y < 25 ? EA[3] : y < 31 ? DT[3] : DT[2]; img.px(x, y, c); }
  lump(img, [[10, 30.5], [11, 28], [14, 27.5], [15.5, 29], [15, 30.5]], FS, 1, 7);
  tuft(img, 0, 20, 21, 6, 2, { dead: 0.2 });
  for (let x = 22; x <= 43; x++) for (let y = 35; y <= 37; y++) img.px(x, y, y === 35 ? DT[3] : y === 36 ? DT[2] : DT[1]);
  // the spade: blade in the clay to its tread, the socket strap, the shaft, the D
  const C = [29, 31], a = [-0.412, -0.911], p = [0.911, -0.412], P = (u, v) => [C[0] + a[0] * u + p[0] * v, C[1] + a[1] * u + p[1] * v];
  img.poly([P(0, -3.6), P(0, 3.6), P(-9, 3.3), P(-9, -3.3)], I[2]);
  for (let v = -3.4; v <= 3.4; v += 0.4) { const [X, Y] = P(0, v); img.px(Math.round(X), Math.round(Y), v > 0 ? I[4] : I[3]); }
  for (let u = -8; u < 0; u += 0.5) { const [X, Y] = P(u, 3.3); img.px(Math.round(X), Math.round(Y), I[3]); const [X2, Y2] = P(u, -3.3); img.px(Math.round(X2), Math.round(Y2), I[1]); }
  for (let u = 0; u <= 5; u += 0.4) for (let v = -1.4 + u * 0.12; v <= 1.4 - u * 0.12; v += 0.4) { const [X, Y] = P(u, v); img.px(Math.round(X), Math.round(Y), v > 0.5 ? I[3] : I[2]); }
  { const [X0, Y0] = P(5, 0), [X1, Y1] = P(23, 0); pole(img, X0, Y0, X1, Y1, 2, WD, 3, { grain: true, seed: 4 }); }
  { const [A0, B0] = P(23, -0.8), [A1, B1] = P(27, -3), [C0, D0] = P(23, 0.8), [C1, D1] = P(27, 3), [E0, F0] = P(27.6, -3.4), [E1, F1] = P(27.6, 3.4);
    pole(img, A0, B0, A1, B1, 1, WD, 3); pole(img, C0, D0, C1, D1, 1, WD, 4); pole(img, E0, F0, E1, F1, 2, WD, 3); }
  // the clay closes over the blade below the floor line
  for (let y = 35; y <= 37; y++) for (let x = 22; x <= 37; x++) if (I.includes(img.get(x, y))) img.px(x, y, y === 35 ? DT[3] : DT[2]);
  // the turves, stacked: grass up, grass down, grass up
  const turf = (x, y, w, up) => { for (let i = 0; i < w; i++) for (let j = 0; j < 3; j++) { const g = up ? j === 0 : j === 2; let c = g ? GR[up ? 3 : 1] : j === 1 ? (up ? EA[3] : DT[2]) : DT[2]; if (!g && i === w - 1) c = DT[3]; if (!g && i === 0) c = up ? EA[2] : DT[1]; img.px(x + i, y + j, c); } };
  turf(34, 32, 10, true); turf(35, 29, 9, false); turf(34, 26, 9, true);
  tuft(img, 34, 25, 9, 4, 8, { dead: 0.3 });
  return []; });

// ------------------------------------------------------------ sx_turned_bones
// a low heap of grave clay thrown up by the digger, and lying on it, dull and stained, an old thigh bone (its ball head, its knuckled knee end half under a
// clod) and one rib; moss on the heap's west end. The only bones in the set, and nothing that makes a body
const turnedBones = () => mk(40, 14, (img) => {
  lump(img, [[1, 13.5], [3, 10.5], [8, 9], [15, 9.2], [21, 8], [28, 8.4], [34, 10], [38.5, 13.5]], DT, 1, 31);
  knob(img, 6.4, 7.2, 1.9); pole(img, 7.5, 8.2, 10.5, 9, 2, BN, 1); pole(img, 10, 9, 24, 6.4, 2, BN, 1); knob(img, 11, 10, 1.4); knob(img, 25.2, 5.6, 1.7, 1.5); knob(img, 25.8, 7.4, 1.6, 1.3);
  for (const [x, y] of [[14, 9], [15, 9], [19, 8]]) over(img, x, y, DT[3]);
  lump(img, [[24, 10], [25, 8], [28, 7], [30.5, 8.5], [31, 10]], DT, 2, 32);
  for (let t = 0; t <= 1; t += 0.05) { const x = 30 + t * 7, y = 9.6 - Math.sin(t * Math.PI) * 3.4 + t * 0.8; img.px(Math.round(x), Math.round(y), BN[1]); if (t > 0.15 && t < 0.75) img.px(Math.round(x), Math.round(y) - 1, BN[2]); }
  for (let x = 2; x <= 7; x++) img.px(x, x < 4 ? 11 : 10, GR[x % 3 ? 2 : 1]); tuft(img, 33, 13, 6, 4, 9, { dead: 0.5 });
  return []; });

// ------------------------------------------------------------ sx_flint_rubble
// fallen out of the wall: knapped flints with their black glassy faces turned up and white rinds, a whole nodule, crumbled lumps of lime mortar, flint
// chips, and a broken freestone quoin, its fresh break pale
const flintRubble = () => mk(46, 14, (img) => {
  lump(img, [[2, 13.5], [5, 11], [12, 10], [20, 11], [24, 13.5]], FS, 1, 21); lump(img, [[25, 13.5], [27, 11.5], [31, 11.2], [33, 13.5]], FS, 1, 22);
  flint(img, 8.5, 9, 4.2, 3.4, 1, { face: 0.86 }); flint(img, 21.5, 10, 3.6, 2.8, 2, { face: 0.88 }); flint(img, 29.5, 10.5, 2.6, 2.1, 3, { whole: true }); flint(img, 15, 11, 2.5, 1.9, 4, { face: 0.9 });
  lump(img, [[13, 8.5], [14, 6.5], [17, 6], [18, 8.5]], FS, 1, 23);
  img.poly([[34, 13.5], [34, 8], [37, 5], [44, 5], [44, 13.5]], (x, y) => (y === 5 ? FS[3] : x >= 43 ? FS[2] : y >= 13 ? FS[0] : (x - 34) + (y - 5) < 4.5 ? FS[2] : FS[1]));
  for (const [x, y] of [[35, 8], [36, 7], [37, 6]]) img.px(x, y, FS[3]);
  for (const [x, y] of [[3, 12], [32, 12]]) { img.px(x, y, DP[1]); img.px(x + 1, y, ST[3]); img.px(x, y + 1, DP[0]); img.px(x + 1, y + 1, DP[1]); }
  return []; });

// ------------------------------------------------------------ sx_rail_fallen
// a freestone kerb with its lead-run sockets and two snapped iron stubs; the run of cast-iron grave rail broken off it and fallen aslant, one end still
// on the kerb, the other in the grass: two bars, uprights with ball finials (balls, never spikes), rust bleeding at the joints, grass up through it
const railFallen = () => mk(58, 24, (img) => {
  freestone(img, 1, 14, 13, 9, { R: FS, b: 1, seed: 9 });
  for (const [x, h] of [[4, 3], [9, 2]]) { img.px(x - 1, 14, ST[3]); img.px(x + 2, 14, ST[3]); for (let j = 1; j <= h; j++) { img.px(x, 14 - j, I[2]); img.px(x + 1, 14 - j, j === h ? I[4] : I[3]); } }
  const b0 = [13, 13], b1 = [56, 22], L = Math.hypot(b1[0] - b0[0], b1[1] - b0[1]), ux = (b1[0] - b0[0]) / L, uy = (b1[1] - b0[1]) / L, nx = uy, ny = -ux, up = 8;
  const at = (s, k) => [b0[0] + ux * s + nx * k, b0[1] + uy * s + ny * k];
  for (let s = 2; s < L - 1; s += 6) { const [xa, ya] = at(s, -1), [xb, yb] = at(s, up + 1.5); pole(img, xa, ya, xb, yb, 2, I, 2);
    const [fx, fy] = at(s + 0.5, up + 3.4), X = Math.round(fx), Y = Math.round(fy); for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) img.px(X + i, Y + j, I[(j < 0 && i > -1) || (i > 0 && j < 1) ? 4 : j > 0 || i < 0 ? 2 : 3]); img.px(X - 1, Y - 1, I[3]); img.px(X + 1, Y + 1, I[3]); }
  { const [p0, q0] = at(0, 0), [p1, q1] = at(L, 0); pole(img, p0, q0, p1, q1, 2, I, 2); } { const [p0, q0] = at(0, up), [p1, q1] = at(L, up); pole(img, p0, q0, p1, q1, 2, I, 2); }
  for (const s of [14, 32]) { const [x, y] = at(s, up); rustRun(img, Math.round(x), Math.round(y) + 1, 3, 1); } { const [x, y] = at(26, 0); rustRun(img, Math.round(x), Math.round(y) + 1, 2, 1); }
  tuft(img, 40, 23, 11, 8, 3, { dead: 0.3 }); tuft(img, 52, 23, 5, 6, 4, { dead: 0.2 }); tuft(img, 14, 23, 6, 4, 5, { dead: 0.3 });
  return []; });

export const ITEMS = [
  front('sx_toppled_board', 'A toppled grave board: a weathered oak bed-head board still nailed across one post, its other post snapped and the board fallen aslant into a turf tussock, its cut letters worn', toppledBoard),
  front('sx_clods', 'Grave clods: a big spit of clay with its spade-cut face clean, a turf spit lying grass up with roots out of its end, crumbs, a whole flint nodule turned up with them', clods),
  front('sx_broken_urn', 'A broken ash urn: a salt-glazed stoneware urn on its side, a sherd out of its shoulder, its lid rolled off, bone-grey ash spilled from its mouth with charcoal', brokenUrn),
  front('sx_spade_cut', 'A spade at the cut: a D-grip grave spade driven in slantwise at the foot of a cut turf bank, the lifted turves stacked grass to grass beside it', spadeCut),
  front('sx_turned_bones', 'Turned-up bones: a heap of grave clay thrown up by the digger with a dull, stained old thigh bone and one rib lying on it (the only bones in the set)', turnedBones),
  front('sx_flint_rubble', 'Fallen flint and lime: knapped flints with black glassy faces and white rinds, a whole nodule, crumbled lime mortar, flint chips and a broken freestone quoin', flintRubble),
  front('sx_rail_fallen', 'A fallen grave rail: a run of cast-iron rail with ball finials snapped off its freestone kerb and fallen aslant into the grass, rust at its joints', railFallen),
];
