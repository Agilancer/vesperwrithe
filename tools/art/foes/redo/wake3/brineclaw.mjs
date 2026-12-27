// The Brineclaw, remade: a docker of the wharf who went in after a crate and came out some tides later with company. A blue cap, a beard of weed, barnacles, and a great red crab that took hold of his arm and has it still: it is his arm now.
import { ball, egg, bar, rope, join, slab, cut, ring, lathe3, box, grown, figure, rag, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul, learn, stride, all, HERO_SMEAR, streaks, crescent, G, cos, sin, over, looks, stamp, visage, eyes, still, reach } from '../wake/_work.mjs';
const { ENV: E, PHOBOS: P0, FOES_ELEMENTS: EL, HERO: HE, FOLK: FK } = PAL, SK = P0.drowned, CR = EL.crab, KE = EL.kelp, BA = EL.barn, BL = EL.drown, IR = E.iron, GO = E.gold, HM = P0.rope, NV = EL.drown, RM = [SK, CR, KE, BA, BL, IR, GO, HM, NV]; learn(...RM);
export const K = { k: 1.26, w: 21, h: 66, back: -60, canvas: { w: 360, h: 170, ox: 120, oy: 146 } };
const V = visage('brineclaw', { rise: 0, px: `
  .....BCDEEDDC....
  ....BCDDEEEDDCB..
  ....ABCCDDDCCCB..
  ....tTTtTTtTTtTT.
  .....23smmmrrrr..
  .....2aslmmmweL..
  .....1aslmmmllLl.
  ......asUUVVvll..
  .....aUuUNMVvv...
  .....UuVuVuVVvv..
  ......uUVvuVvu...
  .......UuVuVu....
  ........aasm.....` }, { skin: SK.slice(1), hat: BL.slice(0, 5), trim: [HM[4], HM[2]], brow: HE.hair[0], lip: SK[0], beard: KE.slice(2), hair: KE.slice(0, 4) });
const HD = looks(V);
const B = { hip: 21, waist: 6, sh: 16.4, sw: 10, neck: 14.6, nx: 4, look: 14, yaw: 30, lean: 8, bend: 14, hw: 4.4, st: 5, R: SK, th: STUFF.skin, ramps: RM, nk: 3.6, far: -1,
  legs: { len: [11.4, 11.4], r: [6, 4.6, 3.5], tone: ({ y }) => (y > -7 ? { R: SK, d: 0 } : { R: BL, d: -2 }) }, foot: () => ({ R: SK, d: 1 }), fs: [1.34, 1.42],
  torso: { hip: [7, 5.8, 8], belly: [9.4, 8, 9.6], chest: [8.8, 9.6, 10.6], R: SK, low: ({ x, y }) => (y > -2 - x * 0.1 ? { R: BL, d: -2 } : 0), high: () => 0 },
  arms: { len: [12.4, 11.6], r: [5.4, 4.2, 3.6], R: SK, H: SK, hand: 1.6, tone: ({ u }, s) => (s < 0 ? (u > 1.5 && u < 1.72 ? { R: HM, d: 1 } : 0) : u < 0.4 ? 0 : u < 0.48 ? -2 : u > 0.66 && u < 0.98 ? { R: HM, d: Math.abs(u - 0.82) < 0.035 ? -2 : 1 } : u > 1.02 && u < 1.12 ? -2 : 0) } };
// the claw, its wrist at `at`: op 0 shut .. 1 wide; M which way it points (its own x)
export const claw = (c, at, M, op = 0.4, o = {}) => { const W = { at, M, ramps: RM }, z = o.z || 0, id = o.id || 76;
  c.body({ ...W, f: join(1.6, egg([11, 0, z], [12.4, 9.8, 7]), egg([18, 4, z], [8, 6, 5.6]), rope([[21, 6, z], [31, 8.4, z], [38, 6.2, z], [42.4, 1.4, z]], [5, 4, 2.9, 0.6]), ...[0, 1, 2].map((i) => ball([26 + i * 5, 4 - i * 0.2, z], 1.5))), mid: [21, 2, z], r: 26, R: CR, d: 0, lo: 1, th: STUFF.wet, id, tone: ({ x, y, z: k, nz }) => { if (Math.abs(x - 2) < 1.1) return -2; for (const [a, b, r] of [[8, -4, 2.2], [13, 1.4, 1.7], [6, 3, 1.5]]) { const d = Math.hypot(x - a, y - b); if (k > 2 && d < r) return { R: BA, d: d < r * 0.4 ? -3 : 0 }; } if (x > 24 && y < 4.6 && nz < 0.6) return { R: BA, d: 0 }; return x > 38 ? { R: BA, d: 0 } : 0; } });
  const a = -op * 46, D = mul(M, turn3([0, a, 0])), P = go(M, [16.4, -6.4, z], at); c.body({ at: P, M: D, ramps: RM, f: join(1, ball([0, 0, 0], 4.8), rope([[1, -1, 0], [10, -4.6, 0], [19, -3, 0], [26, 4.4, 0]], [4.8, 4.2, 3, 0.6]), ...[0, 1].map((i) => ball([11 + i * 5.4, -0.6 + i * 1, 0], 1.5))), mid: [12, -2, 0], r: 18, R: CR, d: 1, lo: 1, th: STUFF.wet, id: id + 1, tone: ({ x, y }) => (x > 7 && y > -1.2 + (x - 8) * 0.12 && x < 21 ? { R: BA, d: 0 } : x > 22 ? { R: BA, d: 0 } : Math.hypot(x, y) < 1.7 ? -2 : 0) });
};
// p: figure()'s own (the near arm is the crab's), and: cl [x, up, turn, open, z] the claw's wrist from between his shoulders, which way it points (degrees, y down), how wide; look; bd the weed's sway
export const paint = (st, fr, p) => {
  if (p.gf) { const F0 = still({ ...p, hn: [12, 6, 9] }, B), x = p.x || 0; p = { ...p, hf: reach(F0, [p.gf[0] + x, -p.gf[1], p.gf[2]]) }; }
  const k = K.k, c = grown(st, k), X = p.x || 0, cl = p.cl || [12, 6, 8, 0.35, 9], q = { ...p, hn: [cl[0], cl[1], cl[4] ?? 9], en: p.en || [-0.6, 0.7, 0.6], cn: 1 }, F = figure(c, q, B), { T, C } = F, [, na] = F.arms;
  // from the elbow on it is crab: a ring of shell, a joint, and the claw
  c.body({ f: join(0.8, egg(lerp3(na.J, na.B, 0.42), [6.2, 5.8, 5.6]), egg(lerp3(na.J, na.B, 0.94), [5.4, 5.2, 5])), at: [0, 0, 0], mid: lerp3(na.J, na.B, 0.66), r: 14, R: CR, d: 0, lo: 1, th: STUFF.wet, id: 75, ramps: RM });
  claw(c, na.B, mul(turn3([cl[5] || 0]), turn3([0, cl[2], 0])), cl[3], {});
  // barnacles on his shoulder and his gut; a rope round him, and a boat's anchor on it
  for (const [f, v, r] of [[C, [2, -B.sh - 1.4, 11.6], 2.4], [C, [-3, -B.sh + 0.4, 12.6], 2], [C, [-0.4, -B.sh + 4.4, 14.4], 1.7]]) c.body({ f: cut(0, egg([0, 0, 0], [r, r, r]), ball([0, -r, 1], r * 0.5)), at: f.p(v), M: f.M, mid: [0, 0, 0], r: r + 1, R: BA, d: 0, lo: 2, th: STUFF.bone, id: 36, ramps: RM });
  c.body({ f: ring([0, 0, 0], 8, 1.8), at: T.p([0.6, -4.6, 0]), M: mul(T.M, turn3([0, 0, 5])), mid: [0, 0, 0], r: 12, R: HM, d: 1, lo: 1, id: 28, ramps: RM, tone: ({ x, z }) => (((Math.atan2(z, x) * 5 + 40) % 1.4) < 0.45 ? -2 : 0) });
  { const w = p.an || 0, a = T.p([1, -3, 9.6]); c.body({ f: join(0, bar([0, 0, 0], [w, 11, 0], 1.1), ring([0, -0.4, 0], 1.5, 0.7, [0, 0, 90]), bar([-2.6 + w * 0.3, 3, 0], [2.6 + w * 0.3, 3, 0], 0.9), rope([[-4.4 + w, 7, 0], [-3.4 + w, 10.4, 0], [w, 11.6, 0], [3.4 + w, 10.4, 0], [4.4 + w, 7, 0]], 1.05)), at: a, mid: [0, 6, 0], r: 9, R: IR, d: 2, lo: 2, th: STUFF.metal, id: 38, ramps: RM }); }
  c.bake();
  const N = C.p([4.4, -B.sh - 0.4, 0]); stamp(st, HD[p.look || 'level'], p.at0 ? [(X + p.at0[0]) * k, -p.at0[1] * k] : [N[0] * k, N[1] * k]);
  if (p.weed !== 0 && !p.lies) over(st, k, (d) => { const w = p.bd || 0, m = [N[0] + 1, N[1] + 2.4]; for (const [i, L] of [[0, 5], [1, 9], [2, 7], [3, 10], [4, 4]]) d.body({ f: rope([[m[0] - 3 + i * 1.9, m[1] - 1, 20], [m[0] - 3 + i * 2 + S(w + i) * 0.7, m[1] + L * 0.5, 20], [m[0] - 3 + i * 1.8 + S(w + i + 1) * 1.6, m[1] + L, 20]], [1.2, 1, 0.55]), at: [0, 0, 0], mid: [m[0], m[1] + 4, 20], r: 14, R: KE, d: i & 1 ? 1 : 0, lo: 1, id: 90, ramps: RM }); });
  if (p.front) over(st, k, (d) => claw(d, na.B, mul(turn3([cl[5] || 0]), turn3([0, cl[2], 0])), cl[3], {}));
  void [box, slab, lathe3, rag, INK, INK, sin, cos, stride, crescent, clamp, FK, G, TAU, all, frame3];
  return { lies: p.lies, body: p.body || [X * k - 20, -((p.hy ?? 21) + 32) * k, 42, ((p.hy ?? 21) + 32) * k], keep: (v) => eyes(v) || GO.includes(v), after: p.jet ? squirt(st, p.jet, Math.round(tipOf(na.B, cl, k)[0]) - 4, Math.round(-tipOf(na.B, cl, k)[1])) : p.drops ? (I) => { const [x, y] = tipOf(na.B, cl, k); for (let i = 0; i < p.drops * 3; i++) { const [u, v] = st.P([x - 18 - ((i * 7) % 16), y + 2 + ((i * 11) % 18)]).map(Math.floor); I.px(u, v, NV[5]); I.px(u, v + 1, NV[4]); I.px(u + 1, v + 1, NV[3]); } } : p.sw ? crescent(st, ...p.sw, [HERO_SMEAR[3], HERO_SMEAR[2], HERO_SMEAR[1]]) : p.air ? streaks(st, p.air, [HERO_SMEAR[3], HERO_SMEAR[2], HERO_SMEAR[1]]) : undefined };
};
// where the claw's two points meet, in game px
const tipOf = (B, cl, k) => go(turn3([0, cl[2], 0]), [44, 0, 0], B).map((v) => v * k);
// water that hard is a white line with a ragged coat: n 1 as it goes, 2 there, 3 falling to pieces
const squirt = (st, n, x0, u0) => (I) => { const x1 = 192, u1 = 50; for (let x = x0; x <= x1; x++) { const t = (x - x0) / (x1 - x0), u = lerp(u0, u1, Math.min(1, t * 2)), j = (Math.floor(x / 5) * 7) % 5; if (n === 3 && (j < 2 || ((x * 3) % 11) < 4)) continue; const far = x1 - x, near = Math.min(1, (x - x0 + 2) / 13); const w = near * (n === 1 ? 2 + (1 - t) * 1.6 + (j > 2 ? 1 : 0) : n === 2 ? 4.4 + S(t * 9) * 1.2 + (j > 2 ? 1 : 0) : 1.4) || 0.5, dy = n === 3 ? 3 + j : 0; for (let y = -Math.round(w); y <= Math.round(w); y++) { if (n < 3 && far < (((y + 9) * 5) % 8) * 2.6) continue; const e = Math.abs(y) / Math.max(w, 1), [a, b] = st.P([x, -(u + y) + dy]).map(Math.floor); I.px(a, b, n === 3 ? NV[4] : e < 0.45 ? NV[5] : e < 0.8 ? NV[4] : NV[3]); } } if (n < 3) for (let i = 0; i < 12; i++) { const a = i * 2.4, r = 5 + ((i * 5) % 9) + n * 2, [p, q] = st.P([x0 + 2 + cos(a) * r, -u0 + S(a) * r]).map(Math.floor); I.px(p, q, NV[5]); I.px(p + 1, q, NV[4]); I.px(p, q + 1, NV[4]); } };
const lerp3 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const ST0 = (o = {}) => ({ hy: 21.4, ln: [7, 0], lf: [-6, 0], hf: [10, 20, -11], ef: [-0.6, 0.8, -0.8], cf: 0.5, ...o });
const REAR = (o = {}) => ST0({ x: -4, hy: 21.4, lean: 0, bend: 4, look: 'hard', cl: [2, -11, -62, 0.9, 11], ...o });
const SNAP = (o = {}) => ST0({ x: 6, hy: 17, lean: 26, bend: 22, look: 'cry', ln: [15, 0], lf: [-12, 0, 16], hf: [-8, 14, -11], cl: [21, 3, 10, -0.2, 9], bd: 2, ...o });
const COCK = (o = {}) => ST0({ x: -3, hy: 18, lean: 6, bend: 12, look: 'hard', ln: [10, 0], lf: [-9, 0], hf: [14, 7, -6], cl: [9, -1, -4, 1.3, 12], ...o });
const WALL = (o = {}) => ST0({ x: -2, hy: 17, lean: 8, bend: 12, look: 'down', ln: [9, 0], lf: [-9, 0], hf: [8, 8, -8], cl: [13, 19, -84, -0.2, 14], front: 1, ...o });
// it will not open: he has it between his knees and pulls
const JAM = (i, o = {}) => { const [x, hy, lean, tn, op, u, lk] = [[0.6, 18, 16, 38, -0.2, 1, 'down'], [-3, 18, 4, 36, 0.12, 3, 'strain'], [1.6, 17.6, 19, 36, -0.24, 0, 'cry'], [-3.6, 18.4, 0, 32, 0.2, 4, 'strain']][i]; return ST0({ x, hy, lean, bend: 20, look: lk, ln: [12 - x, 0], lf: [-10 - x, 0], cl: [6, 5 - u * 0.4, tn, op, 9], gf: [28 - x * 0.4, 31 + u, 13], ef: [0.2, -0.6, -1], cf: 0.8, bd: i, ...o }); };
const LIE = (d, o = {}) => { const a = d * G; return ST0({ lies: 1, hy: Math.max(8, cos(a) * 21), hx: S(a) * 22 + 12, lean: d, bend: 0, ln: [20, 0, d * 0.9, 4], lf: [15, 0, d * 0.9, -4], hf: [-6, 16, -11], look: 'back', cl: [10, -1, -6, 0.5, 14], body: [-46, -22, 84, 22], ...o }); };
const TABLE = {
  // it opens and shuts by itself; he lets it
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * TAU, q = S(a); return [7, ST0({ hy: 21.4 + q * 0.7, cl: [12, 6 - q * 0.8, 8 - q * 2, [0.36, 0.4, 0.5, 0.56, 0.5, 0.1, -0.1, 0.24][i], 9], hf: [10, 20 - q * 0.8, -11], bd: a, an: S(a - 1) * 0.5, look: i === 4 ? 'blink' : 'level' })]; }) },
  walk: { loop: true, speed: 0.6, sfx: { 0: 'step', 4: 'step' }, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = i / 8, a = t * TAU, L = (u, x) => { const q = stride(u, 7.6, 4.4, 0.56); return [x + q[0], -q[1], q[2]]; }; return [6, ST0({ hy: 18.8 + Math.abs(S(a)) * 3, lean: 11, side: cos(a) * 2.4, ln: L(t, 1), lf: L(t + 0.5, 0), cl: [12 - cos(a) * 1.4, 7 + S(a * 2 - 0.6) * 1.4, 12 + S(a * 2) * 4, 0.36 + S(a * 2) * 0.1, 9], hf: [4 + cos(a) * 9, 20, -11], bd: a, an: S(a * 2 - 0.6) * 1.6 })]; }) },
  jump: { keys: [[5, ST0({ hy: 15.6, lean: 20, bend: 20, look: 'down', cl: [12, 6, 10, 0.1, 10] })], [8, ST0({ hy: 23, lean: 6, ln: [9, 7, 20], lf: [-7, 3, 40], hf: [12, 2, -11], look: 'up', cl: [12, 10, 30, 0, 10], an: -2, bd: 1 })], [8, ST0({ hy: 23, lean: 4, ln: [8, 3, -6], lf: [-2, 6, 10], hf: [13, -4, -11], look: 'down', cl: [10, -4, -26, 0.8, 10], an: 2, bd: 3 })]] },
  land: { sfx: { 0: 'thud' }, keys: [[4, ST0({ hy: 14.6, lean: 22, bend: 22, ln: [11, 0], lf: [-10, 0], look: 'down', cl: [14, 7, 8, 0.1, 10] })], [5, ST0({ hy: 18.6, lean: 14, bend: 16, cl: [13, 9, 14, 0.3, 9] })]] },
  // as he did: up with it, wide; and out, and shut
  attack: { tell: [1, 'glint', 0, [4, -96]], sfx: { 0: 'creak', 3: 'swingHeavy', 4: 'clank' }, hit: { 4: [24, -56, 70, 38], 5: [24, -56, 70, 38], 6: [24, -54, 66, 36] }, go: { 3: 1.4, 4: 1.6, 7: -0.8, 8: -0.8 }, keys: [[9, ST0({ x: -1, lean: 2, cl: [9, -2, -24, 0.6, 10], look: 'hard' })], [13, REAR({ x: -3, cl: [3, -10, -54, 0.8, 11] })], [16, REAR({ cl: [1, -12, -70, 1.15, 11], an: 1 })], [4, ST0({ x: 1, hy: 20, lean: 10, look: 'cry', ln: [11, 0], lf: [-8, 0, 8], hf: [0, 8, -11], cl: [15, -10, -24, 1.2, 10] })], [4, SNAP({ snapd: 1, sw: [[29, -48], 66, -76, 13, 11] })], [6, SNAP({ x: 6.6 })], [6, SNAP({ x: 5, hy: 18, cl: [19, 5, 14, -0.2, 9] })], [8, ST0({ x: 3, hy: 19.4, lean: 16, ln: [12, 0], lf: [-9, 0], cl: [15, 7, 14, 0.1, 9] })], [8, ST0({ cl: [12, 6, 10, 0.3, 9] })]] },
  // new: he cocks it like a gun. What comes out is water
  cock: { tell: [1, 'heavy', 36, [54, -72]], sfx: { 0: 'creak', 1: 'tick', 3: 'tick' }, keys: [[9, ST0({ x: -1, hy: 19.6, lean: 4, look: 'hard', cl: [10, 3, 0, 0.7, 11] })], [13, COCK({ cl: [9, -1, -3, 1.05, 12] })], [12, COCK({ x: -4, cl: [8, -1.4, -5, 1.3, 12], drops: 1 })], [12, COCK({ x: -4.6, hy: 17.4, cl: [7.6, -1.6, -6, 1.42, 12], drops: 2 })]] },
  jet: { sfx: { 0: 'shot', 1: 'squelch' }, hit: { 0: [50, -60, 140, 20], 1: [50, -60, 140, 20] }, keys: [[4, COCK({ x: 0, cl: [13, 0, -2, -0.2, 11], look: 'cry', jet: 1 })], [4, COCK({ x: -4, hy: 17.6, lean: -4, cl: [10, -1, -6, -0.2, 11], look: 'cry', jet: 2 })], [6, COCK({ x: -6, hy: 18, lean: -10, cl: [9, -3, -16, -0.2, 11], look: 'hard', jet: 3, bd: 3 })], [7, COCK({ x: -4, hy: 18.6, lean: 0, cl: [10, 3, 4, -0.2, 11], look: 'level' })]] },
  spent: { loop: true, sfx: { 2: 'clank' }, keys: [0, 1, 2, 3].map((i) => [[10, 9, 5, 12][i], JAM(i)]) },
  // shut, and stood on its end before him
  guard: { sfx: { 0: 'clank' }, keys: [[4, WALL({ hy: 19, cl: [14, 12, -44, 0, 12] })], [14, WALL()], [14, WALL({ hy: 16.6 })], [5, WALL({ hy: 19, cl: [14, 12, -44, 0.1, 12] })]] },
  jolt: { sfx: { 0: 'clang' }, keys: [[4, WALL({ x: -6, lean: -4, look: 'strain', cl: [11, 18, -96, -0.2, 14] })], [5, WALL({ x: -4, cl: [13, 19, -80, -0.2, 14] })], [4, WALL({ hy: 19, cl: [14, 12, -44, 0.1, 12] })]] },
  hurt: { sfx: { 0: 'groan' }, keys: [[5, ST0({ x: -4, hy: 21, lean: -16, bend: -8, look: 'cry', hf: [12, -2, -11], ln: [10, 3, -10], lf: [-5, 0], cl: [2, -4, -48, 0.9, 11], an: -2, bd: 2 })], [6, ST0({ x: -2, hy: 17.4, lean: 22, bend: 24, look: 'bow', hf: [14, 10, -8], cl: [14, 6, 16, 0.2, 10], an: 2, bd: 4 })]] },
  // he is done; it is not quite
  death: { sfx: { 0: 'groan', 2: 'thud', 3: 'clank', 5: 'clank' }, keys: [[6, ST0({ x: -4, hy: 21, lean: -16, bend: -8, look: 'cry', hf: [12, -6, -11], ln: [10, 3, -10], lf: [-5, 0], cl: [2, -6, -56, 1, 11], an: -2, bd: 2 })], [6, LIE(-46, { hy: 14, look: 'out', ln: [18, 4, -40, 4], lf: [13, 0, -30, -4], cl: [12, -4, -30, 0.8, 14] })], [6, LIE(-84, { hy: 9, ln: [19, 5, -60, 4], lf: [15, 0, -70, -4], cl: [8, -2, -30, 0.9, 14] })], [7, LIE(-88, { cl: [9, -1, 6, 0.3, 14] })], [7, LIE(-88, { cl: [9, -1.4, -2, 0.9, 14] })], [5, LIE(-88, { cl: [9, -1, 2, 0, 14] })], [44, LIE(-88, { cl: [9, -1, 2, 0.34, 14] })]] },
};
export const bakeKind = (only) => bakeTable(K, paint, casts(TABLE), only);
