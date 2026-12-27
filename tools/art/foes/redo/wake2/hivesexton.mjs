// The Hive Sexton, remade: he dug the graves of the Bone Yards and kept the yard's bees, and when he lay down among them they would not have it. A straw skep rides on his back with its door over his shoulder, there is comb between his ribs, and he goes about bent under it in his straw hat, with his keys.
import { ball, egg, bar, rope, join, slab, cut, ring, lathe3, box, grown, figure, rag, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul, learn, stride, all, HERO_SMEAR, streaks, G, cos, sin, over, looks, stamp, visage, eyes, thing } from '../wake/_work.mjs';
import { sleeve } from '../portent6/_suit.mjs';
const { ENV: E, PHOBOS: P0, FOES_BEASTS: FB, FOES_DEAD: FD, FOES_GARRISON: FG, ZOMBIE: Z, HERO: HE, FOLK: FK, FOES_ELEMENTS: EL } = PAL, SK = Z.flesh, CO = P0.forest, ST = FK.blonde, HO = E.glassG, IR = E.iron, GO = E.gold, BN = P0.bone, LE = P0.leather, BD = P0.blood, TR = FK.olive, RM = [SK, CO, ST, HO, IR, GO, BN, LE, BD, TR]; learn(...RM);
export const K = { k: 1.2, w: 18, h: 61, back: -60, canvas: { w: 300, h: 160, ox: 120, oy: 138 } };
const V = visage('hivesexton', { rise: 2, px: `
  .......CDEED......
  ......CDDEEEDC....
  .....BCDDDEEDDC...
  .....tTtTtTtTtT...
  BCCDEDCDEDDEDDEDEE
  .AABABABABABABABB.
  .....23slmmrrrr...
  .....12aslmmweL..
  .....1.asmmmllLl.
  .....2.aassmmll..
  .....1..assNMml..
  ........aassmml..
  .........aassm...
  .........aasm....
` }, { skin: SK, hat: ST.slice(1), hair: BN.slice(0, 4), trim: [CO[3], CO[2]], brow: HE.hair[0], lip: SK[0] });
const HD = looks(V);
const B = { hip: 22, waist: 6, sh: 14, sw: 7.6, neck: 12.6, nx: 5, look: 18, yaw: 32, lean: 18, bend: 22, hw: 3.4, st: 4.4, R: CO, th: STUFF.matte, ramps: RM, nk: 2.6, far: -1,
  legs: { len: [11.6, 11.6], r: [4.4, 3.5, 2.5], tone: ({ y }) => (y > -10 ? { R: LE, d: 0 } : { R: TR, d: 0 }) }, foot: () => ({ R: LE, d: 1 }), fs: [1.14, 1.16],
  torso: { hip: [5.8, 4.8, 6.4], belly: [5.8, 5.6, 6.4], chest: [6.4, 7.6, 7.4], R: CO, low: () => ({ R: TR, d: 0 }), high: ({ x, y, z }) => { if (x < 1 || Math.abs(z - 0.6) > 4.6 - Math.abs(y + 7) * 0.28 || y > 0 || y < -12.6) return x > 1 && Math.abs(Math.abs(z - 0.6) - 5.2 + Math.abs(y + 7) * 0.28) < 0.7 ? 1 : 0; return ((y + 40) % 3.4) < 1.5 ? { R: BN, d: 0 } : ((z * 1.1 + ((Math.floor((y + 40) / 3.4)) & 1) * 1.1 + 40) % 2.2) < 0.7 ? { R: HO, d: -2 } : { R: HO, d: 0 }; } },
  arms: { len: [11, 11.4], r: [4, 3.4, 2.4], R: CO, H: SK, hand: 1.2, tone: ({ u }) => (u > 1.46 ? { R: SK, d: 0 } : 0) } };
// a bee: a body of three px and two pale wings. w the beat
export const bee = (x, u, w = 0, d = 1) => (w & 1 ? [[0, 0, HO[3]], [d, 0, INK], [2 * d, 0, HO[3]], [0, 1, BN[4]], [d, 1, BN[3]], [d, 2, BN[4]]] : [[0, 0, HO[3]], [d, 0, INK], [2 * d, 0, HO[3]], [0, 1, BN[3]], [-d, 2, BN[4]], [d, 1, BN[4]]]).map(([a, b, c]) => [x + a, u + b, c]);
// the skep, stood on its foot: rounds of straw rope sewn with bramble, a door, and what runs out of it. k: its size
export const skep = (c, at, M, o = {}) => { const R0 = 15; c.body({ f: (x, y, z) => { const t = clamp((y + 23) / 25), r = R0 * Math.pow(S(t * 1.36 + 0.05), 0.62), w = Math.abs(S((y * Math.PI) / 3.6)) * 1.1; return Math.max(Math.hypot(x, z) - r - w + 0.6, y - 2, -y - 24) * 0.62; }, at, M, mid: [0, -11, 0], r: 21, R: ST, d: o.d || 0, lo: 0, id: 12, ramps: RM, tone: ({ x, y, z, ny }) => { const a = Math.atan2(z, x), dr = Math.hypot((a - (o.door ?? 0.5)) * 13, y + 5); if (dr < 3.6 && y < -1.6) return { c: o.lit ? HO[3] : INK }; if (dr < 5 && y < -1) return { R: LE, d: 1 }; const run = Math.abs((a - (o.door ?? 0.5)) * 13 - 1) < 1.3 && y >= -1.8; if (run && y > -2) return { R: HO, d: 1 }; const row = Math.floor((y + 40) / 3.6), sew = ((a * 13 + (row & 1) * 2.4 + 80) % 4.8) < 1; void ny; return ((y + 40) % 3.6) < 0.8 ? -2 : sew ? -1 : 0; } });
  c.body({ f: ring([0, 0, 0], 2.4, 1), at: go(M, [0, -24.4, 0], at), M: mul(M, turn3([40, 90, 0])), mid: [0, 0, 0], r: 4, R: ST, d: 0, lo: 1, id: 13, ramps: RM }); };
// p: figure()'s own, and: look; hv [turn, nod, lean, x, y] the hive as he carries it; under: he sits in it; bees [[x, up] ...]; lit; keys
export const paint = (st, fr, p) => {
  const k = K.k, c = grown(st, k), F = figure(c, p, p.under ? { ...B, torso: null, legs: null, nk: 0 } : B), { T, C } = F, X = p.x || 0, hv = p.hv || [0, 0, 0, 0, 0], [, na] = F.arms;
  if (!p.gone) { const at = p.under ? [X + 1, -(p.under), 6] : C.p([-9 + (hv[3] || 0), -7.6 + (hv[4] || 0), -1]), M = p.under ? turn3([30, hv[1] || 0, hv[2] || 0]) : mul(turn3([F.yaw - 6]), turn3([hv[0], (p.lean ?? B.lean) * 0.5 - 16 + (hv[1] || 0), hv[2] || 0])); skep(c, at, M, { lit: p.lit, door: p.under ? 0.9 : 1.2 });
    if (!p.under) for (const s of [-1, 1]) c.body({ f: rope([C.p([-4, -B.sh + 1, s * 6]), C.p([2, -B.sh - 1.6, s * 6.6]), C.p([6, -B.sh + 4, s * 6.4]), C.p([4, -3, s * 7.4]), C.p([-4, -1, s * 7])], 1.2), at: [0, 0, 0], mid: C.p([1, -8, s * 6]), r: 13, R: LE, d: s > 0 ? 2 : 0, lo: 1, id: s > 0 ? 35 : 8, ramps: RM }); }
  if (p.off) skep(c, [X + p.off[0], -p.off[1], p.off[3] ?? 0], turn3([24, p.off[2]]), { lit: p.lit, door: 0.9 });
  // the skirts of his coat; the keys of the yard
  if (!p.under) { const [o = 3, w = 0] = p.tail || []; c.body({ f: rag({ r0: 6.6, r1: 9, L: 11, tr: o, w, pl: 7, dp: 0.6, up: 3, k: 1.02, rag: 2.6, n: 5 }), at: T.p([0, -3, 0]), M: F.MY, mid: [-1, 5, 0], r: 15, R: CO, d: -1, lo: 0, id: 27, ramps: RM }); }
  if (p.under) for (const z of [0, 1]) for (let i = 0; i < 3; i++) c.body({ f: bar([0, 0, 0], [0.4, 4, 0], 1.15), at: [X + (z ? 13 : -9) + i * 2.5, -(p.under) - 2.4, z ? 20 : 21], mid: [0, 2, 0], r: 4, R: SK, d: 1, lo: 1, id: 80 + i, ramps: RM });
  if (!p.under) { const q = T.p([2, 0.6, 8.4]), k = p.ky || 0; c.body({ f: join(0, ring([0, 2.2, 0], 2.4, 0.7, [0, 0, 90]), bar([-1.4 + k, 4, 0], [-2 + k * 2, 9.6, 0], 0.8), bar([1 + k, 4.2, 0], [1.6 + k * 2, 8.8, 0], 0.8), bar([-2 + k * 2, 9, 0], [0 + k * 2, 9.2, 0], 0.7)), at: q, mid: [0, 5, 0], r: 8, R: GO, d: 0, lo: 1, th: STUFF.metal, id: 36, ramps: RM }); }
  if (!p.under) sleeve(c, na, 1.24, 1.56, 3.3, 3.9, { R: CO, d: 1, id: 34, ramps: RM });
  c.bake();
  const N = C.p([4.6, -B.sh + 0.6, 0]); if (!p.nohead) stamp(st, HD[p.look || 'level'], p.at0 ? [(X + p.at0[0]) * k, -p.at0[1] * k] : [N[0] * k, N[1] * k]);
  if (p.front) over(st, k, (d) => figure(d, p, { ...B, torso: null, legs: null, nk: 0 }));
  void [egg, slab, cut, lathe3, box, streaks, G, cos, sin, S, TAU, stride, all, HERO_SMEAR, EL, FB, FD, FG, IR, BD, ball, clamp, lerp];
  return { lies: p.lies, body: p.body || [X * k - 17, -((p.hy ?? 21) + 32) * k, 38, ((p.hy ?? 21) + 32) * k], keep: (v) => eyes(v) || GO.includes(v) || HO.includes(v), after: p.bees ? (I) => { for (const [i, q] of p.bees.entries()) for (const [x, u, k] of bee(Math.round(q[0]), Math.round(q[1]), i + (q[2] || 0), q[3] || 1)) { const [a, b] = st.P([x, -u]).map(Math.floor); I.px(a, b, k); } } : undefined };
};
const ROUND = (a, n = 4) => Array.from({ length: n }, (_, i) => { const b = a + (i * TAU) / n; return [-10 + cos(b) * (23 + S(b * 2 + i) * 2), 60 + S(b * 1 + i * 1.7) * 13, Math.round(a * 4), cos(b + 1.5) > 0 ? 1 : -1]; });
const ST0 = (o = {}) => ({ hy: 21, ln: [7, 0], lf: [-5, 0], hn: [9, 20, 9], hf: [15, 14, -8], en: [-0.8, 0.5, 0.8], ef: [-0.6, 0.8, -0.7], cn: 0.5, cf: 0.5, ...o });
const BIDE = (o = {}) => ST0({ x: -3, hy: 21.6, lean: 8, bend: 8, look: 'up', hn: [6, -11, 9], hf: [13, 10, -9], en: [-0.8, 0.6, 0.6], cn: 0.1, lit: 1, hv: [0, -6, 0, 0, 0], ...o });
const LOOSE = (o = {}) => ST0({ x: 5, hy: 18, lean: 30, bend: 26, look: 'cry', ln: [13, 0], lf: [-10, 0, 14], hn: [24, 6, 7], hf: [-8, 14, -9], cn: 0, lit: 1, hv: [0, 8, 0, 0, 0], ...o });
// both arms up, and all of them go up over him
const CALL = (i, o = {}) => ST0({ x: -1, hy: 22, lean: 2, bend: 2, look: 'up', hn: [9, -15 - (i & 1), 9], hf: [13, -14 + (i & 1), -9], en: [-0.7, 0.5, 0.8], ef: [-0.2, 0.9, -0.9], cn: 0.1, cf: 0.1, lit: 1, hv: [0, -8 + (i & 1) * 3, 0, 0, 0], ln: [9, 0], lf: [-7, 0], ...o });
// nobody at home: he has it off his back and upside down, and shakes it, and looks in
const BARE = (i, o = {}) => { const a = (i / 6) * TAU, q = [0, 1, 0, 0, 1, 0][i]; return ST0({ x: 0, hy: 18.6 - q * 0.8, lean: 14, bend: 22, look: i === 3 ? 'blink' : 'down', ln: [11, 0], lf: [-8, 0, 10], hn: [15, 13 + q * 1.6, 13], hf: [22, 13 + q * 1.6, -9], en: [-0.8, 0.6, 0.8], ef: [-0.2, 1, -0.8], cn: 0.4, cf: 0.4, gone: 1, off: [21, 31 - q * 2, 184 + S(a) * 7], ky: S(a) * 0.6, ...o }); };
const SIT = (o = {}) => ST0({ x: 0, hx: -19, hy: 11, lean: 86, bend: 10, under: 4, nohead: 1, body: [-19, -36, 38, 36], ln: [12, 0], lf: [8, 0, 0, -5], hn: [4, 9, 5], hf: [4, 9, -5], cn: 1, cf: 1, ...o });
const LIE = (d, o = {}) => { const a = d * G; return ST0({ lies: 1, hy: Math.max(5.4, cos(a) * 21), hx: -S(a) * 18 - 4, lean: d, bend: 2, look: 'prone', gone: 1, ln: [-17, 0, d * 0.9, 4], lf: [-13, 0, d * 0.9, -4], hn: [15, 4, 11], hf: [18, 3, -9], en: [0.2, -0.4, 1], cn: 0.2, cf: 0.2, body: [-42, -20, 76, 20], ...o }); };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * TAU, q = S(a); return [7, ST0({ hy: 21 + q * 0.6, hn: [9, 20 - q * 0.8, 9], hf: [15, 14 - q * 0.7, -8], hv: [0, S(a - 0.8) * 1.6, 0, 0, 0], ky: S(a - 1) * 0.6, tail: [3 + S(a - 1) * 0.6, a], bees: ROUND((i / 8) * (TAU / 4)), look: i === 6 ? 'blink' : 'level' })]; }) },
  walk: { loop: true, speed: 0.6, sfx: { 0: 'step', 4: 'step' }, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const t = i / 8, a = t * TAU, L = (u, x) => { const q = stride(u, 6.6, 4.6, 0.56); return [x + q[0], -q[1], q[2]]; }; return [6, ST0({ hy: 20 + Math.abs(S(a)) * 1.4, lean: 22, side: cos(a) * 2, ln: L(t, 1), lf: L(t + 0.5, 0), hn: [9 - cos(a) * 7, 20, 9], hf: [10 + cos(a) * 6, 16, -8], hv: [0, S(a * 2 - 0.8) * 4, 0, 0, 0], ky: S(a * 2) * 1.4, tail: [5 + S(a * 2) * 1.2, a], bees: ROUND((i / 8) * (TAU / 4)) })]; }) },
  jump: { keys: [[5, ST0({ hy: 15, lean: 26, bend: 24, hv: [0, 4, 0, 0, 2] })], [8, ST0({ hy: 23, lean: 12, ln: [9, 7, 20], lf: [-7, 3, 40], hn: [-4, 6, 11], hf: [13, 4, -9], hv: [0, 4, 0, -1, 3], ky: -2, look: 'up', bees: ROUND(0.3) })], [8, ST0({ hy: 23, lean: 8, ln: [8, 3, -6], lf: [-2, 6, 10], hn: [-5, 0, 11], hf: [14, -2, -9], hv: [0, -6, 0, 0, -5], ky: 2, look: 'down', bees: ROUND(0.7) })]] },
  land: { sfx: { 0: 'thud' }, keys: [[4, ST0({ hy: 14, lean: 30, bend: 26, ln: [10, 0], lf: [-9, 0], hv: [0, 8, 0, 0, 4], look: 'down', bees: ROUND(1, 6) })], [5, ST0({ hy: 18, lean: 22, bend: 22, bees: ROUND(1.3) })]] },
  // as he did: he lets them out, and shows them who
  attack: { tell: [1, 'glint', 0, [-14, -64]], sfx: { 0: 'creak', 2: 'hiss', 4: 'cast' }, keys: [[9, ST0({ x: -1, lean: 14, hn: [6, 6, 10], look: 'level', bees: ROUND(0.4) })], [13, BIDE({ bees: ROUND(1, 6) })], [15, BIDE({ x: -4, lean: 5, hv: [0, -10, 0, 0, 0], bees: ROUND(1.8, 9) })], [4, ST0({ x: 1, hy: 20, lean: 20, hn: [18, -6, 9], cn: 0, look: 'hard', ln: [11, 0], lf: [-8, 0, 8], lit: 1, bees: ROUND(2.3, 8) })], [6, LOOSE({ cast: ['swarm', 22, 50] })], [7, LOOSE({ x: 5.6 })], [9, LOOSE({ x: 4, hy: 19, look: 'hard', lit: 0 })], [9, ST0({ x: 1, lean: 22, bees: ROUND(1, 2) })]] },
  // new: up they all go; and there is one of them, and it is large
  call: { tell: [1, 'heavy', 34, [10, -92]], sfx: { 0: 'creak', 2: 'hiss', 3: 'whine' }, keys: [[9, ST0({ x: -1, hy: 19, lean: 26, hn: [12, 14, 8], hf: [14, 14, -7], look: 'down', bees: ROUND(0.4) })], [10, CALL(0, { bees: ROUND(1, 6) })], [10, CALL(1, { bees: ROUND(1.6, 10) })], [8, CALL(0, { cast: ['great', -8, 74], bees: ROUND(2.2, 8) })], [8, CALL(1, { bees: ROUND(2.8, 4) })], [8, CALL(0, { hn: [20, -8, 9], hf: [13, -10, -9] })]] },
  spent: { loop: true, sfx: { 0: 'creak' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [9, BARE(i)]) },
  // under his own hive like a hen
  guard: { sfx: { 0: 'creak', 1: 'thud' }, keys: [[4, ST0({ hy: 14, lean: 30, bend: 24, hn: [-2, -14, 10], hf: [2, -14, -9], look: 'down', hv: [0, 14, 0, 6, 0] })], [14, SIT({ bees: ROUND(1, 3).map(([x, y, w, d]) => [x + 10, y - 16, w, d]) })], [14, SIT({ under: 3, bees: ROUND(2, 3).map(([x, y, w, d]) => [x + 10, y - 16, w, d]) })], [5, ST0({ hy: 14, lean: 30, bend: 24, hn: [-2, -14, 10], hf: [2, -14, -9], look: 'down', hv: [0, 14, 0, 6, 0] })]] },
  jolt: { sfx: { 0: 'thud' }, keys: [[4, SIT({ x: -4, hv: [0, 0, -12], bees: ROUND(1.4, 7).map(([x, y, w, d]) => [x + 10, y - 14, w, d]) })], [5, SIT({ x: -2, hv: [0, 0, 7], bees: ROUND(1.9, 6).map(([x, y, w, d]) => [x + 10, y - 12, w, d]) })], [4, SIT({ bees: ROUND(2.4, 4).map(([x, y, w, d]) => [x + 10, y - 14, w, d]) })]] },
  hurt: { sfx: { 0: 'groan' }, keys: [[5, ST0({ x: -4, hy: 21, lean: -8, bend: -6, look: 'cry', hn: [-6, 2, 11], hf: [13, -2, -9], ln: [9, 3, -10], lf: [-4, 0], hv: [0, -12, 0, -1, 0], ky: -2, bees: ROUND(1, 9) })], [6, ST0({ x: -2, hy: 17, lean: 34, bend: 28, look: 'bow', hn: [13, 14, 8], hf: [14, 13, -6], hv: [0, 12, 0, 0, 1], ky: 2, bees: ROUND(1.6, 6) })]] },
  // his hive comes off over his head, and sits down before him; they have it still
  death: { sfx: { 0: 'groan', 2: 'thud', 3: 'thud', 4: 'hiss' }, keys: [[6, ST0({ x: -4, hy: 21, lean: -8, bend: -6, look: 'cry', hn: [-6, -2, 11], hf: [13, -6, -9], ln: [9, 3, -10], lf: [-4, 0], hv: [0, -12, 0, -1, 0], bees: ROUND(1, 9) })], [6, ST0({ x: -1, hy: 13, lean: 40, bend: 20, look: 'bow', hn: [14, 14, 8], hf: [16, 12, -7], ln: [5, 0], lf: [-10, 0, 50], gone: 1, off: [22, 30, 34], bees: ROUND(2, 7) })], [5, LIE(62, { hy: 10, look: 'bow', ln: [-13, 0, 40, 4], lf: [-12, 3, 60, -4], off: [38, 11, 14], bees: ROUND(2.4, 5) })], [6, LIE(86, { hy: 7, off: [43, 2, -8], bees: ROUND(2.8, 5).map(([x, y, w, d]) => [x + 60, y - 14, w, d]) })], [7, LIE(89, { off: [43, 1.6, 3], lit: 1, bees: ROUND(3.2, 4).map(([x, y, w, d]) => [x + 62, y - 18, w, d]) })], [46, LIE(89, { off: [43, 1.6, 0], bees: ROUND(3.6, 3).map(([x, y, w, d]) => [x + 62, y - 20, w, d]) })]] },
};
// ---- what goes out of the hive
const cloud = (st, L) => (I) => { for (const [i, [x, u, d]] of L.entries()) for (const [a, b, k] of bee(x, u, i, d || 1)) { const [m, n] = st.P([a, -b]).map(Math.floor); I.px(m, n, k); } };
const swarm = thing([0, 1, 2, 3], (c, i, st) => { c.body({ f: ball([0, 0, 0], 3.4), at: [0, 0, 0], mid: [0, 0, 0], r: 5, R: HO, d: 0, lo: 1, id: 12, ramps: RM, tone: ({ x, y }) => (((x + y + 40 + i) % 3) < 1 ? { c: INK } : 0) }); return { keep: () => true, after: cloud(st, Array.from({ length: 11 }, (_, k) => { const a = k * 2.4 + i * 0.8, r = 4 + ((k * 5) % 9); return [Math.round(cos(a) * r * 1.2), Math.round(S(a) * r), k & 1 ? 1 : -1]; })) }; }, { w: 46, h: 46 });
// all of them together: a bee as big as a dog, its bands and its wings made of bees. w the beat; a how it is turned (nose down 0 .. 1); b how far it has come apart
const large = (c, q, st) => { const { w = 0, a = 0, b = 0, sting = 0 } = q, M = turn3([24, a * 62]); if (b < 1) {
    const B1 = { at: [0, 0, 0], M, ramps: RM, lo: 0 }, band = ({ x, y, z }) => { const k = ((x + 60) % 6.4) < 3; return ((Math.round(x * 1.3) + Math.round(y * 1.1) * 3 + Math.round(z)) % 5 + 5) % 5 === 0 ? { R: HO, d: k ? -2 : 1 } : k ? { R: LE, d: -1 } : 0; };
    c.body({ ...B1, f: egg([-9, 1, 0], [12.6, 8.6, 8]), mid: [-9, 1, 0], r: 15, R: HO, d: 0, id: 12, tone: band }); c.body({ ...B1, f: egg([5, -1, 0], [7.6, 7.4, 7]), mid: [5, 0, 0], r: 10, R: ST, d: 0, id: 13, tone: ({ x, y, z }) => (((Math.round(x * 1.7) + Math.round(y * 1.3) + Math.round(z * 1.1)) % 4 + 4) % 4 === 0 ? -2 : 0) });
    c.body({ ...B1, f: join(1, egg([14, 0.6, 0], [5.4, 5.4, 5]), bar([17, -3, 2], [21, -8, 3], 0.9), bar([17, -3, -2], [20, -9, -3], 0.9)), mid: [15, -2, 0], r: 13, R: LE, d: 0, id: 14, tone: ({ x, y, z }) => (z > 1.6 && Math.hypot(x - 15.4, y - 0) < 2.4 ? { c: BD[4] } : 0) });
    c.body({ ...B1, f: bar([-20, 2.4, 0], [-30 - sting * 5, 5, 0], 2.2, 0.4), mid: [-26, 4, 0], r: 11, R: IR, d: 2, lo: 2, th: STUFF.metal, id: 11 });
    for (const [i, x] of [2, 5, 8].entries()) c.body({ ...B1, f: rope([[x, 5, 3], [x + 1.6, 9.4, 4], [x - 2.4 - i, 13, 4]], [1.2, 1, 0.6]), mid: [x, 9, 4], r: 7, R: LE, d: 0, id: 15 });
    const f = [40, 8, -26, 8][w % 4]; for (const v of [-1, 1]) c.body({ ...B1, f: egg([3 - sin((f - 22) * G) * -13, -6 - cos((f - 22) * G) * 13, v * 5], [6.6, 14, 1.2], [0, f - 22, 0]), mid: [3, -14, v * 5], r: 24, R: BN, d: v > 0 ? 0 : -1, lo: 2, ghost: true, id: v > 0 ? 20 : 9, tone: ({ x, y }) => (((Math.round(x) + Math.round(y) * 2) % 5 + 5) % 5 === 0 ? -1 : 0) });
  }
  const n = b ? 16 : 7; return { keep: () => true, after: cloud(st, Array.from({ length: n }, (_, k) => { const g = k * 2.4 + w * 0.7, r = b ? 8 + b * 16 + ((k * 7) % 10) : 22 + ((k * 5) % 7); return [Math.round(cos(g) * r), Math.round(S(g) * r * 0.8), k & 1 ? 1 : -1]; })) }; };
const great = thing([{ b: 1.2, w: 0 }, { b: 0.7, w: 1 }, { w: 0 }, { w: 1 }, { w: 2 }, { w: 3 }, { w: 0, a: -1, sting: 1 }, { w: 2, a: -1, sting: 1 }, { w: 1, a: -1 }, { w: 3, a: -1 }, { b: 0.7, w: 2 }, { b: 1.2, w: 3 }], large, { w: 96, h: 96, low: 40 });
// where it will come down: a hoop on the floor that draws in
const mark = thing([0, 1, 2, 3], (c, i, st) => ({ keep: () => true, after: (I) => { const r = 24 - i * 3; for (let k = 0; k < 130; k++) { const a = (k / 130) * TAU, q = Math.floor(a / (TAU / 12)); if (q % 3 === i % 3) continue; const [x, y] = st.P([cos(a) * r, S(a) * r * 0.3]).map(Math.floor); I.px(x, y, HO[4]); I.px(x, y + 1, BD[4]); I.px(x, y + 2, BD[3]); } } }), { w: 56, h: 26 });
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { swarm, great, mark } });
