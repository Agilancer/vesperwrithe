// The hall before the throne door, where the Throne Without a King has been put to wait (spire.mjs, spire_9n; its fight is src/bosses/throne.js). Nine dynasties had their likeness taken in the one
// chair, and hung them up in order: the kings are different, the chair is the same, and its hands are a little closer about each of them than about the last. The tenth frame is up, and paid for.
// Between them the step it stood on, under a cloth of estate that has faded everywhere but behind where it stood; the nine kings' shoes, put side by side, as shoes are by somebody getting into bed;
// and the carpet, which goes as far as the first of its floor and begins again at the last of it, and has been bitten off. K is a Town, in room px, f the floor a thing stands on.
import { E, F, A, hash, clamp, vnoise, lerp, quad, disc } from '../mason.mjs';
import { FOES_DEAD, PHOBOS } from '../palette.mjs';
import { HT, HTD, HTL, GILD, GIL, box, mod } from './fabric.mjs';
import { drape, vee } from './spirework.mjs';
const { sin, abs, max, min, floor, round, sqrt, hypot, PI } = Math, SK = FOES_DEAD.skin, SV = PHOBOS.plate, INK = '#140d1f', G = E.gold, V = E.carpet, SOUL = FOES_DEAD.soul;
const mark = (K, fn, [x0, y0, x1, y1]) => { for (let y = max(0, floor(y0)); y <= min(K.h - 1, y1); y++) for (let x = max(0, floor(x0)); x <= min(K.w - 1, x1); x++) { const q = y * K.w + x; if (K.m[q]) K.t[q] += fn(x, y, K.z[q]) || 0; } };
const at = (R, i) => R[clamp(round(i), 0, R.length - 1)];

// ---------------------------------------------------------------- the frames
// carved and gilt, a boss at each corner, a plate under it for the name
export function frame(K, cx, y, w, h, o = {}) {
  const b = o.b ?? 5, x0 = cx - w / 2, x1 = cx + w / 2, y1 = y + h, z = o.z ?? 6, d = (x, y2) => min(x + 0.5 - x0, x1 - x - 0.5, y2 + 0.5 - y, y1 - y2 - 0.5);
  K.field([x0 - 3, y - 1, x1 + 3, y1 + 4], () => true, () => z - 8, HTD, { t: -1.9 });   // (the dark it throws on the wall)
  K.field([x0, y, x1 - 1, y1 - 1], (x, q) => d(x, q) < b, (x, q) => { const u = d(x, q); return z + (u < b - 1.4 ? 3.4 * sin(clamp((u + 0.4) / (b - 1)) * PI) + (mod(x + q, 6) < 3 ? 0.7 : 0) : -1); }, { ...GIL, b: GIL.b - 0.8 }, { t: (x, q) => (d(x, q) > b - 1.4 ? -1.5 : 0) });
  K.field([x0 + b, y + b, x1 - b - 1, y1 - b - 1], () => true, () => z - 3, HTD, { t: -2 });
  for (const [a, q] of [[x0 + 2, y + 2], [x1 - 2, y + 2], [x0 + 2, y1 - 2], [x1 - 2, y1 - 2]]) K.slab(disc(a, q, b * 0.86), GIL, { box: box(a, q, b), z: z + 4, bev: 2.4, h: 3.4 });
  if (o.crest) { K.slab([[cx - 13, y + 1], [cx - 9, y - 6], [cx, y - 11], [cx + 9, y - 6], [cx + 13, y + 1]], GIL, { z: z + 4, bev: 2.6, h: 3.8 }); K.slab(disc(cx, y - 3, 3.4), { R: V, b: 2.6, amp: 2.4, tex: 'none' }, { box: box(cx, y - 3, 4), z: z + 8, bev: 2, h: 2.4 }); }
  K.slab(quad(cx - w * 0.22, y1 + 3, w * 0.44, 6), GILD, { z: z - 1, bev: 1.2, h: 1.8 }); K.slab(quad(cx - w * 0.22 + 3, y1 + 5, w * 0.44 - 6, 2), GILD, { z, bev: 0.4, t: -1.7 });
}

// ---------------------------------------------------------------- the nine
const HAIR = { brown: [E.wood[0], E.wood[1], E.wood[2], E.wood[3]], black: [E.hall[0], E.hall[1], E.hall[2], E.hall[3]], white: [A.linen[0], A.linen[1], A.linen[2], A.linen[3]], red: [A.copper[0], A.copper[1], A.copper[2], A.copper[3]], fair: [F.ochre[1], F.ochre[2], F.ochre[3], F.ochre[4]] };
// robe, hair, what hair, how wide he is, how far down his head is; and the chair's own two arms: elbow, hand, and which way the hand lies ('r' at rest, 'o' over, 'i' in)
const KINGS = [
  { robe: A.copper, hair: 'brown', beard: 2, fur: 1, arms: [[-16, 29, -13, 36, 'r'], [16, 29, 13, 36, 'r']] },                                    // the first: it was a chair
  { robe: F.teal, hair: 'red', long: 1, arms: [[-16, 29, -13, 36, 'r'], [16, 22, 8, 25, 'o']] },                                                 // his daughter: a hand on her shoulder
  { robe: F.ochre, hair: 'black', beard: 1, wide: 3, arms: [[-16, 21, -8, 25, 'o'], [16, 21, 8, 25, 'o']] },                                      // the stout one: both
  { robe: F.indigo, hair: 'fair', small: 9, arms: [[-16, 34, -9, 39, 'o'], [15, 12, 6, 17, 'o']] },                                              // the boy: it held his hand, and saw to it that his crown was straight
  { robe: E.iron, hair: 'brown', beard: 0, plate: 1, arms: [[-16, 28, -11, 37, 'o'], [16, 28, 11, 37, 'o']] },                                    // the soldier: by the wrists
  { robe: F.olive, hair: 'red', beard: 1, arms: [[-15, 23, -4, 17, 'i'], [15, 23, 4, 17, 'i']] },                                                // a merry one: guess who
  { robe: A.linen, hair: 'black', long: 1, arms: [[-15, 36, 4, 36, 'i'], [15, 28, 4, 24, 'i']] },                                                 // the bride: round the waist, and by the chin
  { robe: A.plum, hair: 'white', beard: 2, arms: [[-15, 34, 7, 28, 'i'], [15, 37, -7, 33, 'i']] },                                                // the old one: crossed on his breast, and tight
  { robe: F.slate, hair: 'white', beard: 0, thin: 1, arms: [[-15, 41, 8, 41, 'i'], [15, 36, -8, 35, 'i'], [-15, 31, 8, 29, 'i'], [15, 26, -7, 23, 'i']] },   // and the last: his eyes, and his crown
];
const HAND = { r: ['.sss.', 'sSSSs', 'sSsSs', 's.s.s', 's.s.s'], o: ['.sSs..', 'sSSSs.', 'sSSSSs', '.s.s.s', '.s.s.s'], i: ['.ssss', 'sSSSs', 'sSSs.', 'sSSSs', '.sss.'] };
const w0 = 17, h0 = 58;
export function royal(K, cx, y, k) {
  frame(K, cx, y, w0 * 2 + 10, h0 + 10); const P = KINGS[k], X0 = round(cx), Y0 = y + 5; const G = [E.gold[0], ...E.gold.slice(0, 5)], V = [E.carpet[0], ...E.carpet.slice(0, 5)], SV = PHOBOS.plate.map((c, i, L) => L[max(0, i - 1)]); K.after.push((I) => {
    const px = (u, v, c) => { if (c && u >= -w0 && u < w0 && v >= 0 && v < h0) I.px(X0 + u, Y0 + v, c); }, H = HAIR[P.hair], hd = 17 + (P.small || 0), W = 5.2 + (P.wide || 0) - (P.thin ? 1.2 : 0) - (P.small ? 1.6 : 0);
    for (let v = 0; v < h0; v++) for (let u = -w0; u < w0; u++) {
      const U = u + 0.5, a = abs(U), D = v - (6 + a * 0.92); let c = at([E.hall[0], E.hall[1], E.wood[0], E.wood[1]], 1.1 + (U + 17) / 22 - v / 40);
      if (a < 11.5 && D >= 0 && v < 47) { const e = min(11.5 - a, D * 0.74); c = e < 2 ? at(G, U > 0 ? 3 : 2) : e < 3 ? V[0] : mod(floor((U + 60) / 4 + v / 5) + floor((U + 60) / 4 - v / 5 + 60), 2) ? V[2] : V[1]; }
      if (abs(U) + abs(v - 4) * 0.9 < 2.8 || abs(a - 11) + abs(v - 13) < 2.4) c = at(G, U > 0 ? 4 : 3);
      if (a > 8.5 && v >= 37 && v < 41 && a < 15.5) c = v < 39 ? V[3] : V[1]; if (a > 12 && a < 15 && v >= 41) c = at(G, U > 0 ? 3 : 2);
      // him: his shoulders, his lap, and the fall of the gown from his knees
      const s = v - hd - 6, R = P.robe, bw = v < 43 ? W + min(5, s * 0.5) : min(11, W + 5 + (v - 43) * 0.1);
      if (s >= 0 && a < bw) { const t = 1.45 + (U / bw) * 1.1 + (v > 43 ? 0.8 * sin(U * 0.95) : 0) - (v > 41 && v < 44 ? -1 : 0); c = at(R, t); if (a < 1.4 && v < 43) c = P.plate ? R[4] : at(G, 3); if (P.plate && (v - hd) % 6 === 0) c = R[1]; if (P.fur && a > bw - 3.4 && v < 43) c = at(A.linen, 2 + (U > 0 ? 1 : 0)); }
      if (s >= 0 && a < bw && a > bw - 1 && v > 30) c = at(P.robe, 0);
      if (s >= 5 && s < 13 && a >= bw - 3.6 && a < 13 && !P.small) c = at(P.robe, U > 0 ? 3 : 2);   // (his sleeves, out along the arms of it)
      if (s >= 10 && s < 13 && a >= 10 && a < 13 && !P.small) c = SK[U > 0 ? 4 : 3];
      const rx = P.small ? 3.9 : P.wide ? 5.4 : 4.6, ry = P.small ? 4.6 : 5.8, e = (U / rx) ** 2 + ((v + 0.5 - hd) / ry) ** 2;
      if (P.long && a < rx + 2.4 - max(0, v - hd - 6) * 0.2 && v > hd - 4 && v < hd + 15 && (v < hd + 3 || a > 3.4)) c = at(H, U > 0 ? 2 : 1); if (P.long && v > hd + 4 && v < hd + 10 && a < 3 - max(0, v - hd - 6) * 0.7) c = SK[U > 0 ? 4 : 3];
      if (e < 1) c = at(SK, 3 + U * 0.28 - (v - hd) * 0.1); if ((e < 1.3 && v < hd - 3) || (e < 1.34 && e > 0.7 && a > rx - 2 && v < hd + 1)) c = at(H, U > 0 ? 2 : 1);
      if (P.beard && v > hd + 1 && v < hd + 5 + P.beard * 4 && a < rx + 0.4 - max(0, v - hd - 4) * 0.42 && !(v === hd + 3 && a < 1.6)) c = at(H, (U > 0 ? 2 : 1) + (mod(u, 3) === 0 ? 1 : 0));
      px(u, v, c); }
    const cr = hd - (P.small ? 5 : 6);   // the crown: one and the same
    for (let u = -5; u < 5; u++) { px(u, cr, at(G, u > 0 ? 4 : 3)); px(u, cr + 1, at(G, 2)); if (u % 4 < 2 && u % 4 > -3) px(u, cr - 1, at(G, 4)); if (u === -5 || u === -1 || u === 0 || u === 4) { px(u, cr - 2, at(G, 4)); if (u === 0 || u === -1) px(u, cr - 3, G[5]); } }
    if (k !== 5) for (const s of [-1, 1]) { const u = s < 0 ? -3 : 1; px(u, hd, INK); px(u + 1, hd, INK); px(u, hd - 2, H[1]); px(u + 1, hd - 2, H[1]); if (k === 8) { px(u, hd - 1, SK[5]); px(u + 1, hd - 1, SK[5]); } } px(0, hd + 1, SK[2]); px(0, hd + 2, SK[2]); if (P.beard < 2) for (let u = -1; u < 2; u++) px(u, hd + 4, V[1]); if (k === 5) { for (let u = -3; u < 4; u++) px(u, hd + 3 + (abs(u) < 3 ? 1 : 0), V[1]); for (let u = -2; u < 3; u++) px(u, hd + 3, A.linen[4]); }
    // its arms: out from behind its back, bent, and laid where they are laid
    for (const [ex, ey, hx, hy, how] of P.arms) {
      const S = [ex < 0 ? -12 : 11, how === 'i' && ey > 30 ? 20 : 14], q = (a, b, i) => { px(a, b, i); }, line = (p, r) => { const n = max(abs(r[0] - p[0]), abs(r[1] - p[1])); for (let i = 0; i <= n; i++) { const a = round(lerp(p[0], r[0], i / n)), b = round(lerp(p[1], r[1], i / n)), flat = abs(r[0] - p[0]) > abs(r[1] - p[1]); for (let j = -2; j <= 2; j++) q(a + (flat ? 0 : j), b + (flat ? j : 0), abs(j) === 2 ? INK : at(SV, flat ? 3 - j : 3 + j)); } };
      line(S, [ex, ey]); line([ex, ey], [hx, hy]); for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]]) q(ex + a, ey + b, at(G, 3 - a - b > 3 ? 4 : 3));
      const M = HAND[how], mw = M[0].length; for (let j = -1; j <= M.length; j++) for (let i = -1; i <= mw; i++) { const g = (a, b) => (M[b] && M[b][a] && M[b][a] !== '.' ? M[b][a] : ''), m = (a) => (hx < 0 ? mw - 1 - a : a), c = g(m(i), j); const X = hx - (mw >> 1) + i, Y = hy - 2 + j; if (c) q(X, Y, c === 'S' ? SV[5] ?? SV.at(-1) : SV[3]); else if (g(m(i) - 1, j) || g(m(i) + 1, j) || g(m(i), j - 1)) q(X, Y, INK); } }
  }); }

// ---------------------------------------------------------------- the tenth
// a great frame, and in it the chair, and nobody: its hands held out, palms up, and its two eyes on whoever is looking
export function tenth(K, cx, y) {
  const w = 38, h = 104; frame(K, cx, y, w * 2 + 14, h + 14, { b: 7, crest: 1 }); K.after.push((I) => {
    const X0 = round(cx), Y0 = y + 7, px = (u, v, c) => { if (c && u >= -w && u < w && v >= 0 && v < h) I.px(X0 + u, Y0 + v, c); };
    for (let v = 0; v < h; v++) for (let u = -w; u < w; u++) {
      const U = u + 0.5, a = abs(U), D = v - (13 + a * 0.95), e = min(19.5 - a, D * 0.72); let c = at([E.hall[0], E.hall[1], E.wood[0], E.wood[1]], 1.2 + (U + w) / 50 - v / 70);
      if (v > 88) c = at([E.hall[1], E.hall[2], E.hall[3]], (v - 88) / 9 + (mod(U + (v - 88) * (U > 0 ? 0.7 : -0.7) + 200, 19) < 1.4 ? -1 : 0));   // (the floor it stands on)
      if (a < 19.5 && D >= 0 && v < 66) { const p = 9 - max(0, abs(v - 38) - 12) * 0.6, man = v > 27 && (hypot(U, (v - 33) * 0.9) < 5.6 || (v > 38 && a < min(11, 4 + (v - 38) * 0.9)));
        c = e < 3 ? at(G, (U > 0 ? 3 : 2) + (e > 1 && e < 2 ? 1 : 0)) : e < 4 ? V[0] : man ? (hypot(U, (v - 33) * 0.9) < 4.6 || (v > 40 && a < min(9.6, 2.6 + (v - 38) * 0.9)) ? INK : V[0]) : mod(floor((U + 60) / 6 + v / 7) + floor((U + 60) / 6 - v / 7 + 60), 2) ? V[3] : V[2]; void p; }
      if (a < 17 && v >= 62 && v < 73) c = v < 65 ? V[4] : v < 70 ? V[3] : V[1]; if (a < 18 && v >= 73 && v < 78) c = at(G, (U > 0 ? 3 : 2) - (v > 75 ? 1 : 0)); if (abs(a - 7) < 1 && v >= 73 && v < 78) c = G[1];
      if (a > 17 && a < 26 && v >= 54 && v < 60) c = v < 57 ? V[3] : V[1]; if (a > 21 && a < 25 && v >= 60 && v < 78) c = at(G, U > 0 ? 3 : 2);
      if (abs(U) + abs(v - 9) * 0.8 < 4.4 || abs(a - 19) + abs(v - 26) * 0.8 < 4) c = at(G, U > 0 ? 4 : 3);
      px(u, v, c); }
    for (const s of [-1, 1]) { const m = (u) => (s < 0 ? -1 - u : u), seg = (p, q, r0, r1, lit) => { const n = 2 * max(abs(q[0] - p[0]), abs(q[1] - p[1])); for (const ink of [1, 0]) for (let i = 0; i <= n; i++) { const t = i / n, a = lerp(p[0], q[0], t), b = lerp(p[1], q[1], t), r = lerp(r0, r1, t) + ink; for (let y2 = floor(b - r); y2 <= b + r; y2++) for (let x = floor(a - r); x <= a + r; x++) { const d = hypot(x + 0.5 - a, y2 + 0.5 - b); if (d < r) px(m(x), y2, ink ? INK : at(SV, 3 + lit - ((y2 + 0.5 - b) * 0.7 - (x + 0.5 - a) * 0.45 * s) / r * 1.6)); } } };
      // its feet: hands, flat on the floor
      seg([20, 78], [23, 87], 2.6, 2.2, -1); seg([23, 87], [22, 96], 2.4, 2, -1); for (const i of [-3, 0, 3]) seg([22 + i * 0.4, 96], [22 + i * 1.5, 100], 1.3, 1.1, 0);
      // its hands: out, and open
      seg([20, 24], [30, 44], 3.2, 2.8, 0); seg([30, 44], [16, 58], 2.8, 2.2, 0); seg([15, 59], [11, 61], 3.4, 3, 1); for (const [a, b] of [[4, 57], [3, 60], [4, 63], [6, 66]]) seg([10, 60 + (b - 61) * 0.5], [a, b], 1.4, 1.2, 1); seg([14, 57], [10, 53], 1.4, 1.2, 1);
      for (const [a, b, r] of [[20, 24, 3.6], [30, 44, 3.4]]) for (let y2 = -5; y2 < 5; y2++) for (let x = -5; x < 5; x++) { const d = hypot(x + 0.5, y2 + 0.5); if (d < r + 1) px(m(a + x), b + y2, d > r ? INK : at(G, 3.4 - y2 * 0.4 + x * 0.25 * s)); }
    }
    for (const u of [-3, 1]) for (let i = 0; i < 2; i++) { px(u + i, 32, SOUL.at(-2)); px(u + i, 33, SOUL.at(-3)); }
  }); }

// ---------------------------------------------------------------- the step, and the cloth over it
const PALE = { R: [A.plum[0], A.plum[1], E.hall[3], E.hall[4], A.plum[2]], b: 1.9, amp: 2, tex: 'cloth' };
export function estate(K, cx, f, o = {}) {
  const w = o.w ?? 128, top = o.top ?? 92, x0 = cx - w / 2, x1 = cx + w / 2, s = f - 24;
  // the cloth of honour, let down behind: gone the colour of dust, all but where the back of the chair was
  const ch = (x, y, g = 0) => { const a = abs(x + 0.5 - cx), v = s - y; return v > 0 && ((a < 28 + g && v < 154 + g - a * 0.95 && v > 22) || a + abs(v - 158) * 0.7 < 6 + g || abs(a - 28) + abs(v - 132) * 0.6 < 6 + g || (a < 44 + g && abs(v - 66) < 5 + g) || (a > 33 - g && a < 43 + g && v < 66) || (a < 40 && abs(v - 34) < 8 + g)); };
  K.field([x0, top + 14, x1 - 1, s - 1], () => true, (x) => 2 + 1.7 * sin((x - cx) * 0.31), PALE, { t: (x, y) => 0.7 * sin((x - cx) * 0.31 + 0.9) - (y < top + 40 ? (top + 40 - y) / 22 : 0) + (vnoise(x / 13, y / 19, 3) - 0.5) * 0.7 - (ch(x, y) ? 1.1 : ch(x, y, 2) ? 0.8 : 0) });
  // (and there it is what it was: red, with the mark of every stud)
  K.field([cx - 46, s - 168, cx + 46, s - 1], (x, y) => ch(x, y), (x) => 2.2 + 1.7 * sin((x - cx) * 0.31), { R: V, b: 1.5, amp: 1.7, tex: 'cloth' }, { t: (x, y) => 0.5 * sin((x - cx) * 0.31 + 0.9) });
  // the tester: a carved box of a roof, its cornice, his V on the front of it, a deep valance cut in tongues
  K.slab(quad(x0 - 12, top - 14, w + 24, 5), GIL, { z: 26, bev: 1.6, h: 2.6 }); K.slab(quad(x0 - 8, top - 9, w + 16, 9), { ...GILD, b: GILD.b - 0.3 }, { z: 21, bev: 2.4, h: 3, t: (x) => (mod(x - cx + 4, 8) < 1 ? -1.3 : 0) }); K.slab(quad(x0 - 11, top, w + 22, 4), GIL, { z: 25, bev: 1.4, h: 2 });
  for (let i = 0; i < 5; i++) { const a = cx + (i - 2) * (w / 4.4), H = i === 2 ? 20 : 11; K.slab([[a - 7, top - 13], [a - 3, top - 13 - H * 0.6], [a, top - 13 - H], [a + 3, top - 13 - H * 0.6], [a + 7, top - 13]], GIL, { z: 27, bev: 2.4, h: 3.4 }); }
  const n = 8, p = (w + 14) / n, L = x0 - 7; K.field([L, top + 4, L + w + 13, top + 32], (x, y) => y < top + 20 + 11 * sqrt(max(0, 1 - ((mod(x + 0.5 - L, p) - p / 2) / (p / 2)) ** 2)), (x) => 18 + 2 * sin((mod(x + 0.5 - L, p) / p) * PI), { ...PALE, b: 2.3 }, { t: (x, y) => (y < top + 8 ? -0.9 : 0) + (mod(x + 0.5 - L, p) < 1.2 ? -1.4 : 0) });
  K.field([L, top + 18, L + w + 13, top + 34], (x, y) => { const q = top + 20 + 11 * sqrt(max(0, 1 - ((mod(x + 0.5 - L, p) - p / 2) / (p / 2)) ** 2)); return y >= q && y < q + 3; }, () => 19, { ...GILD, tex: 'none' }, { t: (x) => (mod(x, 3) < 1 ? -1.2 : 0.1) });
  drape(K, x0 - 12, x0 + 26, top + 26, s, { z: 12, tie: -1, rail: false, mt: { ...PALE, b: 1.7 } }); drape(K, x1 - 26, x1 + 12, top + 26, s, { z: 12, tie: 1, rail: false, mt: { ...PALE, b: 1.7 } });
  // two steps up to nothing; and in the upper, the hollows its four hands have worn
  for (const [y, q] of [[s, w + 40], [s + 12, w + 90]]) { K.slab(quad(cx - q / 2, y, q, 12), { ...HTD, b: HTD.b - (y === s ? 0.9 : 0.35) }, { z: y === s ? 8 : 14, bev: 2, h: 3 }); K.slab(quad(cx - q / 2 - 2, y - 1, q + 4, 4), { ...HTL, b: HTL.b + 0.5 }, { z: y === s ? 12 : 18, bev: 1.6, h: 2.4 }); if (y !== s) for (let a = cx - q / 2 + 8; a < cx + q / 2 - 8; a += 14) K.slab(quad(a, y + 6, 9, 3), GILD, { z: 15, bev: 0.8, t: -0.5 }); }
  shoes(K, cx, s + 12, w + 80);
}

// ---------------------------------------------------------------- the shoes
// nine pair, each of its own time, toes to the wall's left: a letter is a step of the shoe's own leather, g and G gold, i its outline
const SHOES = [
  [A.copper, ['.iiiiii.......', '.iabbci.......', '.iabbci.......', '.iabbci.......', '.iGGGGi.......', '.iabbcii......', '.iabbbcii.....', '.iabbbbcciii..', '.iabbbbbbbcci.', '.iaaaaaaaaaai.', '.iiiiiiiiiiii.']],   // the first king's boots
  [F.teal, ['..............', '..............', '..............', '..............', '..iii.........', '.iabbii.......', '.iabbcciii....', '.iabbbbbccii..', '.iaabbbbbbccii', '.iiiaaaaaabbci', '...iiiiiiiiiii']],      // a queen's, with a point
  [F.ochre, ['..............', '..............', '..............', '..............', '.iiiii........', '.iabbci.ii....', '.iabbciiGGi...', '.iabbbcGGccii.', '.iabbbbbbbbci.', '.iaaaaaaaaaai.', '.iiiiiiiiiiii.']],     // the stout one's: a bow
  [F.indigo, ['..............', '..............', '..............', '..............', '..............', '..............', '.iiii.........', '.iabcii.......', '.iabbbcii.....', '.iaaaaaai.....', '.iiiiiiii.....']],     // the boy's
  [E.iron.slice(1), ['.iiiiii.......', '.ibccdi.......', '.iaaaai.......', '.ibccdi.......', '.iaaaai.......', '.ibccdii......', '.iaaaaaiii....', '.ibccibcddii..', '.ibccibccibdi.', '.iaaaiaaaiaai.', '.iiiiiiiiiiii.']],  // the soldier's
  [F.olive, ['..............', '..............', '..............', '..........iii.', '..iii.....iGi.', '.iabbi....iii.', '.iabbcii.iici.', '.iabbbbciibci.', '.iabbbbbbbbi..', '.iaaaaaaaai...', '.iiiiiiiiii...']],     // (these have a bell on)
  [A.linen, ['..............', '..............', '..............', '..............', '..iii.........', '.iabcii.......', '.iabbcciii....', '.ibibbbbccii..', '.ibi.iibbbcci.', '.ibi...iiaaai.', '.iii.....iiii.']],       // the bride's: a heel
  [A.plum, ['..............', '..............', '..............', '..............', '..............', '....iiiii.....', '...iibbccii...', '.iibbibbbbcii.', '.iaabibbbbbci.', '.iaaaaaaaaaai.', '.iiiiiiiiiiii.']],        // an old man's, trodden down at the back
  [F.slate, ['..............', '..............', '..iiiii.......', '.iabbci.......', '.iabbci.......', '.iabbcii......', '.iabbbcGii....', '.iabbbGGGcii..', '.iabbbbGbbci..', '.iaaaaaaaaai..', '.iiiiiiiiiii..']],
];
function shoes(K, cx, f, w) { K.after.push((I) => SHOES.forEach(([R, M], i) => { const X = round(cx - w / 2 + (i + 0.5) * (w / 9) - 9), of = { a: R[1], b: at(R, 2), c: at(R, 3), d: R.at(-1), G: G[4], i: INK };
  for (const back of [1, 0]) M.forEach((row, j) => { for (let a = 0; a < row.length; a++) { const c = row[a]; if (c === '.') continue; I.px(X + a + (back ? 6 : 0), f - 11 + j - (back ? 1 : 0), back && c !== 'i' ? (c === 'G' ? G[2] : R[c === 'c' || c === 'd' ? 1 : 0]) : of[c]); } }); })); }

// ---------------------------------------------------------------- the carpet
// where it has been bitten off: a round bite with teeth in it, the threads hanging, the last of it turned up. d: which way the rest of it lies
const END = ['............RRRRR.......', '..........RRrrrrrRR.....', '.........RrrdddddrrR....', '........Rrd.....kddr....', '.......Rrd...rr..kdr....', '......Rrd...rd.d.kdr..t.', '.....Rrd....kdddddk..t..', 'RRRRRrd..k...kkkkk..tt..', 'rrrrrdkkkkkkkkkkkkkt..t.'];
export function bitten(G2, x, y, d) { G2.after.push((I) => { const C = { R: V[5] ?? V[4], r: V[3], d: V[1], k: INK, t: V[3] }; END.forEach((row, j) => { for (let a = 0; a < row.length; a++) if (row[a] !== '.') I.px(d < 0 ? x - 18 + a : x + 17 - a, y - 8 + j, C[row[a]]); });
  for (let a = 0; a < 5; a++) for (let j = 1; j < 6; j++) if (j > (a % 3) + 1) { const X = d < 0 ? x - 1 - a : x + a; if (hash(a, j) < 0.7) I.px(X, y + j, j > 3 ? V[0] : V[1]); } }); }
// and the stone where it lay for so long: paler than the rest, an edge of old dust along it
export const paler = (G2, x0, x1, y) => mark(G2, (x, yy) => (yy < y + 5 ? 0.8 : yy < y + 13 ? 0.35 : 0) * (0.7 + 0.5 * vnoise(x / 21, yy / 5, 7)), [x0, y, x1, y + 13]);
