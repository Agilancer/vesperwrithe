// What comes loose in the Maestro's theatre: the two hands above and the cross they hold, the curtain by the pleat, and the king behind it; the painted sea, and the swan; the king's head; a moon, and
// what is on the other end of its rope; the light that is left on. The scenery is what scenery is: deal boards, sawn to a shape, painted for people a long way off, with a batten behind. Skipped by tools/bake_packs.mjs.
import { Img, clamp } from '../px.mjs';
import { OUTLINE } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, cone, box, ell, frameOf, rad, stage } from './_solid.mjs';
import { settle, rim, stepUp } from './_figure.mjs';
import { headAlone, behindCloth, feetOnly, pleatAt, PLT, RED, GOLD, ERM, WOOD, DARK, C6, C5, CG, mod, num } from './_puppet.mjs';
import { longHand, bar as crossOf, maskOf, COAT, VIO, GLOVE } from './_malrec.mjs';
const { sqrt, sin, cos, abs, max, min, PI, hypot, floor, round, atan2 } = Math, EN = PAL.ENV, PH = PAL.PHOBOS, SEA = PH.drowned, STEP = stepUp([RED, GOLD, ERM, WOOD, COAT, VIO, GLOVE, SEA]);

// ---------------------------------------------------------------- a board sawn to a shape. inside(x, y); paint(x, y) -> [ramp, step]; lit from the upper left on its sawn edge, a step darker under and to the right
function board(w, h, inside, paint, o = {}) {
  const I = new Img(w, h), S = new Uint8Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (inside(x + 0.5, y + 0.5)) S[y * w + x] = 1; const at = (x, y) => x >= 0 && y >= 0 && x < w && y < h && S[y * w + x];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { if (!at(x, y)) continue; let [R, i] = paint(x + 0.5, y + 0.5); const seam = o.plank && mod(x + (o.po || 0), o.plank) < 1; if (!at(x - 1, y) || !at(x, y - 1)) i = min(R.length - 1, i + 1); else if (!at(x + 1, y) || !at(x, y + 1)) i = max(0, i - 1); else if (seam) i = max(0, i - 1); I.d[y * w + x] = num(R[i]); }
  settle(I, new Set(o.keep || [])); if (o.after) o.after(I); return I;
}
const ink = (I) => { I.outline(OUTLINE); return I; };
// a wave, as the machinery man saws it: a back, a crest that curls over, a foot. It goes to the right
function wave(k) {
  const w = 66, h = 44, B = 6, cx = 44, cy = 18 + k, r0 = 11.4; const ins = (x, y) => { if (y > h - B) return x > 4 && x < 62; const back = y > h - B - 30 * clamp((x - 2) / 38) ** 1.5 && x < 45, d = hypot(x - cx, y - cy), a = atan2(y - cy, x - cx), foot = x >= 40 && y > h - B - 9 * clamp((62 - x) / 20) && x < 62; const curl = d < r0 && !(d > 3.6 + (a + PI) * 0.4 && d < 6.4 + (a + PI) * 0.2 && a > -0.4 && a < 2.4); return back || foot || curl || (x > 30 && x < 45 && y > cy && y < h - B); };
  return ink(board(w, h, ins, (x, y) => { const d = hypot(x - cx, y - cy), f = h - B - 30 * clamp((x - 2) / 38) ** 1.5, e = x < 40 ? y - f : 99; if (d > r0 - 3 && d < r0 + 1 && y < cy + 5) return [ERM, 4]; if (e < 3.4) return [ERM, 3]; if (d < 3) return [ERM, 3]; const s = mod(e + sin(x * 0.16 + k) * 1.6, 8); if (y > h - B - 2) return [WOOD, 3]; return [SEA, e < 8 ? 4 : s < 2.2 ? 4 : s < 5 ? 3 : 2]; }, { plank: 17, po: k * 5 }));
}
// the swan, for kings
const DOWN = [EN.cloud[2], EN.cloud[3], EN.cloud[4], EN.cloud[5], ERM[3], ERM[4]];   // (white, and what white is in the shade)
// her feathers, the farthest from the eye first: where each is rooted, which way it lies (degrees, 180 is straight astern, more is up), how long, how broad
const QUILLS = [...[[34, 66, 118, 30, 5.4], [33, 67, 134, 37, 6], [34, 69, 150, 34, 6]],
  ...[[84, 74, 183, 52, 6.4], [82, 70, 177, 60, 7], [80, 66, 170, 66, 7.4], [78, 61, 163, 66, 7.4], [76, 57, 156, 60, 7]], ...[[92, 74, 184, 32, 6], [92, 69, 176, 37, 6.8], [90, 63, 168, 39, 7], [87, 58, 160, 36, 6.6]], ...[[101, 72, 182, 22, 5.6], [102, 67, 173, 25, 6.2], [100, 61, 164, 25, 6.2], [97, 56, 155, 21, 5.6]]].map(([x, y, a, l, b], i) => ({ x, y, c: cos(a * PI / 180), s: -sin(a * PI / 180), l, b, row: i < 3 ? -1 : i < 8 ? 0 : i < 12 ? 1 : 2 }));
function feather(x, y) {   // the nearest to the eye that has this point: [how far along it, how far across, which row]
  for (let i = QUILLS.length - 1; i >= 0; i--) { const q = QUILLS[i], X = x - q.x, Y = y - q.y, t = (X * q.c + Y * q.s) / q.l, v = (-X * q.s + Y * q.c) * -1, w = q.b * (t < 0.72 ? 0.72 + t * 0.39 : sqrt(max(0, 1 - ((t - 0.72) / 0.28) ** 2))); if (t > -0.02 && t <= 1 && abs(v) < w) return [t, v / w, q.row, v]; } return null;
}
function swan() {
  const w = 134, h = 88, B = 8, nk = [[104, 52], [111, 40], [108, 28], [101, 19], [104, 10], [113, 9]], seg = (x, y) => { let m = 99; for (let i = 0; i + 1 < nk.length; i++) { const [a, b] = nk[i], [c, d] = nk[i + 1], t = clamp(((x - a) * (c - a) + (y - b) * (d - b)) / ((c - a) ** 2 + (d - b) ** 2)); m = min(m, hypot(x - a - (c - a) * t, y - b - (d - b) * t) - (9 - (i + t) * 0.8)); } return m; }, rise = (u) => 46 + 8 * u * u * (u < 0 ? -0.6 : 0.3) , hull = (x, y) => { const u = (x - 62) / 56; return y > rise(u) && y < h - B - 12 * abs(u) ** 4 - (u < -0.45 ? ((-u - 0.45) / 0.55) ** 2 * 26 : 0) && u > -0.86 && x < 116 + 10 * sqrt(max(0, 1 - ((y - 60) / 15) ** 2)); }, beak = (x, y) => x > 112 && x < 129 - abs(y - 13) * 1.4 && abs(y - 13) < 5;
  return ink(board(w, h, (x, y) => hull(x, y) || seg(x, y) < 0 || beak(x, y) || (x > 1 && !!feather(x, y)) || (y > h - B - 1 && y < h - 1 && x > 14 && x < 110), (x, y) => { if (y > h - B - 3) return [WOOD, mod(x, 20) < 2 ? 1 : 3]; if (beak(x, y) && x > 113) return [GOLD, abs(y - 13) < 1 ? 1 : 3]; if (hypot(x - 111, y - 9.4) < 1.8) return [DARK, 0]; const s = seg(x, y), Q = feather(x, y);
    // the wing: three rows of quills, each laid over the next, white at the shoulder and grey at the ends of them
    if (Q) { const [t, v, row, c] = Q, lit = (row < 0 ? 3.4 : 4.9 + row * 0.2) - t * (row < 0 ? 0.6 : 1.7) - clamp((y - 60) / 20) * 1.1; if (v > 0.62 || t > 0.955) return [DOWN, clamp(round(lit - 2.1), 0, 3)]; if (abs(c) < 0.55 && t > 0.16 && t < 0.84) return [DOWN, clamp(round(lit - 0.9), 1, 4)]; if (v < -0.55) return [DOWN, clamp(round(lit + 0.5), 1, 5)]; return [DOWN, clamp(round(lit), 1, 5)]; }
    if (s < 0 && y < 50) return [DOWN, s > -2.2 && x < 108 ? 3 : s > -4 && x < 106 ? 4 : 5];
    // and the breast of her, in down: round scales, big ones in front, that go off into the shade at the keel
    const u = (x - 62) / 56, topY = rise(u); if (y < topY + 3.4 && x < 117) return [GOLD, 3]; if (y < topY + 4.8 && x < 118) return [GOLD, 1]; const r = floor((y - 49) / 6), e = hypot((mod(x + (r & 1 ? 5 : 0), 10) - 5) / 5, (mod(y - 49, 6) - 0.5) / 5.6), l = 4.9 - clamp((y - 56) / 22) * 2.4 - (u < 0 ? 1 : 0); return [DOWN, clamp(round(l - (e > 0.92 ? 1.1 : 0)), 1, 5)]; }, { plank: 0 }));
}
// a moon, with a face to it. He sits in it: the seat is the middle of its hollow
export const MOON = { w: 104, h: 104, cx: 48, cy: 56, R: 44, hx: 60, hy: 38, r: 36 };
function moon(part = 0) {
  const { w, h, cx, cy, R, hx, hy, r } = MOON, ins = (x, y) => hypot(x - cx, y - cy) < R && hypot(x - hx, y - hy) > r, cut = (x, y) => x + sin(y * 0.5) * 2 + (y - 60) * 0.3; return ink(board(w, h, (x, y) => ins(x, y) && (!part || (part === 1 ? cut(x, y) < 46 : cut(x, y) > 48)), (x, y) => { const d = hypot(x - hx, y - hy) - r, f = R - hypot(x - cx, y - cy);
    const ex = x - 24, ey = y - 66; if (abs(ey - 0.12 * ex * ex + 1) < 1 && abs(ex) < 6) return [WOOD, 1]; if (abs(ey + 8 - 0.05 * ex * ex) < 0.9 && abs(ex) < 6) return [WOOD, 1]; if (hypot(x - 19, y - 77) < 4.6) return [RED, 4]; const mx = x - 36, my = y - 84; if (abs(my - 3 + 0.09 * (mx - 1) ** 2) < 1.2 && abs(mx) < 7) return [RED, 2];
    if (f < 3 || d < 2.6) return [GOLD, 4]; if (f < 4.4) return [GOLD, 1]; if (d < 9) return [GOLD, 3]; return [GOLD, mod(atan2(y - cy, x - cx) * 9 / PI, 1) < 0.16 ? 2 : f < 14 ? 2 : 3]; }, { plank: 19, keep: [num(WOOD[1]), num(RED[4]), num(RED[2])] }));
}
// ---------------------------------------------------------------- solids: his two hands on the cross, seen from under; a bag of sand; the light
const W = 240, H = 200, OX = 120, OY = 150, Pic = stage(W, H, OX, OY);
const done = (G, o = {}) => { const Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.8); const L = new Img(W, H); Q.bake(L); rim(L, STEP); settle(L); if (o.after) o.after(L, Q); L.outline(OUTLINE); return L; };
const group = (G) => (name, solids, mat, o = {}) => G.push({ name, solids, mat, eps: 0.45, ao: 0.46, cast: 0.16, ...o }), cl = (R, dv = 0) => (q, n, v) => ({ R, v: v + dv, cuts: R.length > 5 ? C6 : C5 });
export const CROSS = { L: 44, k: 1.3 };   // half the length of the cross, for the ends of the strings
function hands(a, open = 0, shake = 0) {
  const G = [], add = group(G), D = [cos(a * rad), -sin(a * rad), 0], O = [0, 0, 0]; if (!open) crossOf(add, O, [a, 0.02], {}, CROSS.k);
  for (const [s, id] of [[-1, 'F'], [1, 'N']]) { const g = V.add(O, D, s * 17), w = V.add(g, [-s * 2, -17 - (open ? 6 : 0), s > 0 ? 9 : -3]), top = [s * 40 + 6, -150, s > 0 ? 24 : -20], d = V.unit(V.sub(w, top)), hh = longHand(w, V.unit([s * 0.14, 1, open ? 0.4 : 0.16]), V.unit([0, 0.2, s > 0 ? -1 : 1]), open ? 0 : 0.62 + 0.06 * shake * s, 1.36);
    const at = (t) => V.add(w, d, -t); add('hand' + id, hh.O, cl(GLOVE, id === 'F' ? -0.04 : 0.1), { eps: 0.35, selfSeam: 1.3, ao: 0.4 }); add('ring' + id, hh.rings.map((r) => ell(r, [2.2, 2.2, 2.2], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 0)), cl(GOLD, 0.2), { eps: 0.3 });
    { const X = V.unit(V.cross(d, [0.1, 0.2, 1])), Y = V.cross(d, X), e = (i) => V.add(V.add(at(3 + (i % 2 ? 2 : 0)), X, cos(i / 14 * 2 * PI) * 7.6), Y, sin(i / 14 * 2 * PI) * 7.6), L = []; for (let i = 0; i < 14; i++) L.push(cone(e(i), e(i + 1), 2, 2, 0.4)); add('lace' + id, [...L, cone(at(8), at(3), 6, 7, 0.6)], cl(ERM, 0.1), { selfSeam: 2 }); } add('cuff' + id, [cone(at(20), at(8), 9.4, 8.6, 0)], (q, n, v) => { const t = -V.dot(V.sub(q, w), d); return { R: t < 10.4 || t > 18.4 ? GOLD : RED, v: v + 0.04, cuts: t < 10.4 || t > 18.4 ? CG : C6 }; }); add('arm' + id, [cone(at(20), top, 8, 11, 0)], cl(COAT, id === 'F' ? -0.04 : 0.06)); }
  // (his sleeves go up into the dark of the flies: three steps of it, ragged)
  return done(G, { after: (L) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const k = y * W + x; if (!L.d[k]) continue; const t = y - 6 * sin(x * 0.7) - 3 * sin(x * 1.9), i = t < 24 ? 3 : t < 42 ? 2 : t < 60 ? 1 : 0; if (i === 3) L.d[k] = 0; else if (i) L.d[k] = num(COAT[2 - i] || COAT[0]); } } });
}
// the cross by itself, let go of: over and over
function cross(i) { const G = [], a = i * 45; crossOf(group(G), [0, 0, 0], [a, 0.02], {}, CROSS.k); return done(G); }
function bag(k) { const G = [], add = group(G), f = frameOf([0, 0, 0], 20, 0, [0, 0, 0], k * 7), C = PAL.FOLK.cream; add('bag', [ell(f.at(0, -12), [11.6, 13, 10.6], f, 0), ell(f.at(0, -20), [12.4, 8, 11.4], f, 5), cone(f.at(0, -6), f.at(0, 5), 8, 3.4, 5)], (q, n, v) => { const [x, y] = f.inv(q); if (abs(y + 1) < 1.6) return { R: PH.rope, v: v + 0.1, cuts: C5 }; if (abs(x - 1) < 1 && y < -4) return { R: C, v: v - 0.2, cuts: C5 }; if (abs(y + 22) < 0.8) return { R: C, v: v - 0.16, cuts: C5 }; return { R: C, v: v - 0.02 - (k === 2 && y < -16 ? 0.1 : 0), cuts: C5 }; }, { selfSeam: 4 }); add('ear', [cone(f.at(0, 4), f.at(-4, 9), 2.6, 3.6, 1), cone(f.at(0, 4), f.at(4, 9), 2.6, 3.6, 1)], cl(C, 0.06)); add('ringB', [cone(f.at(-2, 8), f.at(2, 8), 1.6, 1.6, 0)], cl(EN.iron, 0.3)); return done(G); }
// the light that is left on when everyone has gone home: a candle in a wire, on a stand with three feet
function ghostLight(mask) {
  const G = [], add = group(G), I = EN.iron, c = (a, b, r, q = r) => cone([a[0], -a[1], a[2] || 0], [b[0], -b[1], b[2] || 0], r, q, 0); add('stand', [c([0, 4], [0, 72], 2), c([0, 9], [-15, 1, 8], 1.8, 1.8), c([0, 9], [15, 1, 6], 1.8, 1.8), c([0, 9], [2, 1, -14], 1.6), ell([0, -40, 0], [3.2, 3.2, 3.2], { F: [1, 0, 0], U: [0, -1, 0], N: [0, 0, 1] }, 0), c([-7, 73], [7, 73], 2.2), c([-7, 73], [-5, 76], 2), c([7, 73], [5, 76], 2)], (q, n, v) => ({ R: I, v: v + 0.24, cuts: CG }), { eps: 0.35 }); add('wax', [c([0, 74], [0, 86], 3.2, 3)], (q, n, v) => ({ R: ERM, v: v + 0.16, cuts: C5 }));
  add('cage', [c([-8, 76], [-9, 90], 0.7), c([-9, 90], [0, 102], 0.7), c([8, 76], [9, 90], 0.7), c([9, 90], [0, 102], 0.7), c([0, 100], [0, 104], 1.4)], (q, n, v) => ({ R: I, v: v + 0.3, cuts: CG }), { eps: 0.3, noShadow: true });
  if (mask) { const f = frameOf([5, -52, 9], 62, 6, [0, 0, 0], 8), K = 1.0; maskOf(add, { ...f, at: (x, y, z = 0) => f.at(x * K * 1.1, y * K * 1.1, z * K * 1.1), inv: (q) => V.mul(f.inv(q), 1 / 1.1) }, 'smile'); add('ribbon', [c([-2, 64, 4], [0, 72, 2], 1), c([10, 62, 4], [1, 72, 2], 1)], cl(RED, 0.1), { eps: 0.3 }); } return done(G);
}
// a pleat of the curtain, H px of it, lit from the left and gone dark at the top; the fringe at the foot
export const PHASE = [0, 4, 9, 13];   // (he is painted behind it in four places of a pleat, so that every pleat of his meets one of the curtain's: malrec.js drape)
const PLH = 292, PLW = PLT, BOT = 8;
function pleat(k, j) { const I = new Img(PLW, PLH); for (let y = 0; y < PLH; y++) for (let x = 0; x < PLW; x++) { const X = x + j * PLW, up = PLH + BOT - y, t = pleatAt(X, up), s = y - 10 * sin(X * 0.37) - 6 * sin(X * 0.9 + 1) + t * 7, i = clamp(t - (s < 26 ? 4 : s < 56 ? 3 : s < 92 ? 2 : s < 138 ? 1 : 0) - k, 0, 5), e = PLH - 1 - y, G = e < 5 || (e > 7 && e < 10); I.d[y * PLW + x] = num(G ? GOLD[clamp(i - (e < 5 && x % 3 === 0 ? 2 : 0), 0, 4)] : RED[i]); } return I; }
// the end of a sword through a cloth, and it is coming our way: the nearer the point, the broader. 0: a prick of it, 1: the length of it
function poke(k) { const I = new Img(40, 60), S = PH.plate, C = (y) => 20 - (y - 12) * 0.12; for (let y = 0; y < 60; y++) for (let x = 0; x < 40; x++) { const u = x + 0.5 - 20, v = y - 13; if (abs(u) < (k ? 6 : 3.6) - abs(v) * 0.4 && abs(v) < 13) I.d[y * 40 + x] = num(DARK[0]); }
  const L = new Img(40, 60), n = k ? 42 : 9; for (let y = 0; y < n; y++) { const r = k ? (y < 34 ? 2.6 + y * 0.12 : (42 - y) * 0.86) : 2.4 * (1 - y / 9) + 0.6, c = C(12 + y); for (let x = 0; x < 40; x++) { const u = x + 0.5 - c; if (abs(u) < r) L.d[(12 + y) * 40 + x] = num(abs(u + 0.4) < 0.8 && y < 36 ? S[3] : u < 0 ? S[y > 26 ? 6 : 5] : S[y > 20 ? 4 : 3]); } } L.outline(OUTLINE); for (let q = 0; q < L.d.length; q++) if (L.d[q]) I.d[q] = L.d[q]; return I; }
// a ring in the boards, for the end of a string
function eye() { const I = new Img(9, 8); for (const [x, y] of [[3, 1], [4, 1], [5, 1], [2, 2], [6, 2], [2, 3], [6, 3], [3, 4], [4, 4], [5, 4]]) I.px(x, y, num(GOLD[4])); for (let x = 1; x < 8; x++) { I.px(x, 5, num(GOLD[3])); I.px(x, 6, num(GOLD[1])); } return ink(I); }

export function kit(pk) {
  const add = (n, I, ox, oy) => pk.atlas.add(n, I, { ox, oy });
  for (const [n, a] of [['hands_0', -13], ['hands_1', -6], ['hands_2', 0], ['hands_3', 6], ['hands_4', 13]]) add(n, hands(a, 0, a / 13), OX, OY); add('hands_go', hands(0, 1), OX, OY);
  for (let i = 0; i < 8; i++) { const q = headAlone(i * 45); add('head_' + i, q.L, q.ox, q.oy); } for (let i = 0; i < 3; i++) { const q = headAlone(6 + (i - 1) * 9, { yaw: 40, jaw: [0.2, 0.6, 0.2][i] }); add('hang_' + i, q.L, q.ox, q.oy); }
  for (let k = 0; k < 2; k++) for (let j = 0; j < 3; j++) add('pl_' + k + j, pleat(k, j), 0, PLH + BOT); add('poke_0', poke(0), 20, 13); add('poke_1', poke(1), 20, 13);
  const bh = { yaw: 70, hy: -34, hn: 0, hr: 0, roll: 0, lean: 6, fN: [-7, 0, 8], fF: [7, 0, 6], kN: 0, kF: 0, hN: [-25, 88, 34], hF: [25, 84, 34], eN: [-1, -0.4, 0.2], eF: [1, -0.4, 0.2] }, P = [bh, { ...bh, hip: [1.5, 48.4, 0], fN: [-7, 5, 8], hN: [-24, 94, 36], hF: [26, 78, 30], hr: 5 }, { ...bh, hip: [-1.5, 48.4, 0], fF: [7, 5, 6], hN: [-26, 78, 30], hF: [24, 94, 36], hr: -5 }, { ...bh, hN: [-26, 92, 32], hF: [20, 60, 2], lean: -2, roll: 6, hr: 8 }, { ...bh, hN: [-24, 70, 20], hF: [2, 66, 56], lean: 16, hr: -4 }];
  P.forEach((p, i) => { for (let j = 0; j < 3; j++) for (const [k, h] of PHASE.entries()) if (i < 3 || !k) { const q = behindCloth(p, j * PLW + h); add('bulge_' + i + '_' + (j * 4 + k), q.img, q.ox, q.oy); } if (i < 3) { const f = feetOnly(p); add('feet_' + i, f.img, f.ox, f.oy); } });
  for (let k = 0; k < 3; k++) add('wave_' + k, wave(k), 33, 42); { const S = swan(); add('swan', S, 62, 86); add('swanF', S.crop(0, 51, S.w, S.h - 51), 62, 35); } add('moon', moon(), MOON.cx, MOON.cy); add('moonA', moon(1), MOON.cx, MOON.cy); add('moonB', moon(2), MOON.cx, MOON.cy);
  for (let i = 0; i < 4; i++) add('cross_' + i, cross(i), OX, OY); for (let k = 0; k < 3; k++) add('bag_' + k, bag(k - 1), OX, OY); add('light', ghostLight(0), OX, OY); add('lightMask', ghostLight(1), OX, OY); add('eye', eye(), 4, 7);
}
void box; void COAT;
