import { ball, egg, bar, rope, join, cut, ring, slab, lathe3, clay, STUFF, PAL, INK, bakeTable, casts, S, TAU, lerp, clamp, frame3, turn3, go, mul } from '../small/_dead.mjs';
import { neck, leaf, bed, poses, sheet, learn, aimed, round, trace } from './_stalk.mjs';
const { ENV: E, FOES_BEASTS: FB, PHOBOS: P, FOES_GARRISON: FG } = PAL, CA = FB.slag, LF = FB.beetle, GI = FB.gill, BO = P.bone, GO = E.gold, RD = P.blood, HX = FG.hex, K0 = INK, RM = [CA, LF, GI, BO, GO, RD, HX]; learn(...RM);
export const K = { w: 17, h: 58, back: -60, low: 0, canvas: { w: 290, h: 170, ox: 100, oy: 146 } };
const Q = poses(47, 14), G = Math.PI / 180;
const BED = [[-12, 3, -6, 150, 17, 3, -2], [-4, 4, -7, 108, 17, 3, -2], [6, 4, -7, 62, 17, 3, -2], [12, 3, -6, 26, 16, 3, -2], [-13, 2, 2, 168, 16, 3, -1], [13, 2, 2, 12, 16, 3, -1], [-6, 3, 7, 124, 13, 3.2, 0], [1, 3, 8, 88, 12, 3.2, 0], [7, 3, 7, 52, 13, 3.2, 0], [-9, 1, 9, 162, 15, 3, 0], [9, 1, 9, 14, 15, 3, 0]];
const SPOT = [[-9, -8, 9, 2.6], [3, -11, 10, 3], [10, -5, 13, 2.2], [-3, -4, 17, 2.4], [-15, -3, 9, 1.8], [15, -2.4, 7, 1.6], [6, -3, 17, 1.4], [-7, -13, 4, 1.8]];
// p: hx hy b1 b2; pt yaw ro of its head; jw; cap how far its cap is drawn down over its face (0..1); cr [x, y, tilt] its crown off to one side; ey
// spores lying in a heap or running along the floor: one soft mass of lobes [x, y, z, r], and flecks of his cap in it
const dust = (st, p) => { const c = clay(st); c.body({ f: join(1, ...p.puff.map(([x, y, z, r]) => egg([x, y, z], [r, r * 0.92, r]))), at: [0, 0, 0], mid: [0, 0, 0], r: 26, R: GI, d: 0, lo: 2, cap: 5, id: 1, ao: 0, ramps: RM }); c.bake(); const L = sheet(st); for (const [x, y] of p.bits) { L.dot([x, y], CA[3]); L.dot([x + 1, y], CA[4]); L.dot([x, y + 1], CA[2]); } L.under(); return { body: [-8, -8, 16, 16], r: 1 }; };
export const paint = (st, fr, p) => {
  if (p.puff) return dust(st, p);
  const c = clay(st), ph = p.ph || 0, jw = p.jw ?? 0.15, dn = p.cap || 0, ey = p.ey ?? 1, T = frame3([p.hx, -p.hy, 0], [p.yaw ?? 28, p.pt || 0, p.ro || 0]);
  {
    c.body({ f: join(1.5, egg([0, 0.6, 0], [17, 4.4, 11]), egg([-3, -3, 0], [9, 4, 7])), at: [0, -1, 0], mid: [0, 0, 0], r: 20, R: LF, d: -2, lo: 0, cap: 2, id: 40, ramps: RM });
    bed(c, { set: BED, sw: p.sw ?? 2, ph, R: LF, rib: LF[5], m: 0.45, ramps: RM });
    // his court: two small ones at his foot
    for (const [x, h, z, r, i] of [[-15, 6, 10, 4.4, 0], [15, 7.4, 9, 5, 1]]) { c.body({ f: bar([0, 0, 0], [0, -h, 0], 1.7, 1.3), at: [x, -1, z], mid: [0, -h / 2, 0], r: h, R: GI, d: 0, id: 56 + i, ramps: RM }); c.body({ f: cut(0.3, egg([0, 0, 0], [r, r * 0.8, r]), (a, b) => 0.6 - b), at: [x, -h, z], mid: [0, 0, 0], r: r + 1, R: CA, d: 0, lo: 1, cap: 4, id: 58 + i, ramps: RM, tone: ({ x: a, y: b, z: d }) => (Math.hypot(a - 1, b + 2.6, (d - 2.4) * 0.6) < 1.2 ? { c: BO[5] } : 0) }); }
  }
  const N = neck(c, p, { A: p.A || [-3, -7, 0], n: 18, r: (t) => lerp(5, 3.8, t), R: LF, d: 0, lo: 0, cap: 4, id: 10, ramps: RM, tone: (t, s) => (s > 0.3 && s < 0.72 ? { R: RD, d: (t * 9) % 1 < 0.5 ? 0 : -1 } : (t * 9) % 1 < 0.14 ? -1 : 0) });
  for (let i = 0; i < 6; i++) { const q = N(0.14 + i * 0.14), a = (q.a - 118) * G; c.body({ f: bar([q.p[0], q.p[1], 0], [q.p[0] + Math.cos(a) * 9, q.p[1] + S(a) * 9, 0.6], 2, 0.3), at: [0, 0, 0], mid: [q.p[0], q.p[1], 0], r: 11, R: LF, d: 1, lo: 1, id: 50, ramps: RM }); }
  // his face: the pale stalk of a mushroom, with a beard of its own gills
  const F = T.on([0, 0, 0]);
  if (dn < 0.6) {
    const hb = c.body({ f: join(1.4, egg([0.6, 0, 0], [9.6, 9, 9]), egg([3, 5, 0], [8, 5, 7.6]), bar([8.4, -3.6, 6], [11, -2.6, 0.6], 1.8, 1.4), bar([8.4, -3.6, -6], [11, -2.6, -0.6], 1.8, 1.4)), at: F.at, M: F.M, mid: [2, 1, 0], r: 16, R: GI, d: 0, lo: 0, cap: 4, th: STUFF.skin, id: 12, ramps: RM });
    // his mouth, three teeth in it; a nose like a puffball; a moustache, waxed; and a beard that is the last of his own gills
    if (jw > 0.05) { c.body({ f: egg([6.6, 7, 0], [6.4, 1.6 + jw * 4, 6]), at: F.at, M: F.M, mid: [6.6, 7, 0], r: 9, R: RD, d: -3, lo: 0, cap: 1, id: 13, ao: 0, shade: 0, ramps: RM }); if (jw > 0.3) for (const [z, l] of [[3.6, 3], [0.6, 2.2], [-2.6, 3]]) c.body({ f: bar([12, 5.4, z], [12.4, 5.4 + l, z], 1.1, 0.7), at: F.at, M: F.M, mid: [12, 6, z], r: 5, R: BO, d: 1, lo: 2, id: 14, ramps: RM }); }
    c.body({ f: ball([12, 1, 0], 2.9), at: F.at, M: F.M, mid: [12, 1, 0], r: 4, R: GI, d: 0, lo: 1, cap: 4, th: STUFF.skin, id: 17, ramps: RM });
    const mu = p.mu || 0; for (const s of [-1, 1]) c.body({ f: rope([[12, 4, s * 0.8], [11, 5.4, s * 4.6], [8, 5.6, s * 8.6], [6.4, 3 - mu * 2, s * 11.6], [7.4, 0.6 - mu * 3, s * 11.8]], [1.6, 2.1, 1.7, 1, 0.4]), at: F.at, M: F.M, mid: [9, 4, s * 6], r: 11, R: BO, d: s > 0 ? 1 : 0, lo: 2, id: 18 + s, ramps: RM });
    const J = F.on([0, jw * 26, 0], [-2, 7 + jw * 2, 0]); c.body({ f: (x, y, z) => { const a = Math.atan2(z, x - 4), l = 10.5 - Math.abs(a) * 2.2 + S(a * 9 + ph) * 1.1, r = Math.hypot(x - 4, z * 1.05) - 7.2 + y * 0.32 - S(a * 9) * 0.5; return Math.max(Math.abs(r) - 1.3, -y, y - l) * 0.7; }, at: J.at, M: J.M, mid: [4, 5, 0], r: 14, R: BO, d: 0, lo: 1, cap: 5, id: 20, ramps: RM, tone: ({ x, z }) => (S(Math.atan2(z, x - 4) * 9) < -0.45 ? -2 : 0) });
    for (const [x, z, s] of [[9.6, 5.2, 1], [11.2, -3.4, -1]]) c.dot(hb, [x, -0.8, z], ey === 0 ? [[-1, 0, K0], [0, 1, K0], [1, 0, K0], [-2, 0, K0]] : [[-2, -1, K0], [-1, -1, K0], [0, 0, K0], [1, 0, K0], [-2, 0, K0], [-1, 0, HX[3]], [-1, 1, HX[2]], [0, 1, HX[4]], [1, 1, K0], [-1, 2, K0], [0, 2, K0], [-2, 1, K0], ...(ey > 1 ? [[0, 0, HX[4]], [1, 0, HX[3]], [0, -1, K0], [1, -1, K0], [2, 0, K0]] : [])].map(([a, b, q]) => [s > 0 ? a : -a, b, q]), 9, [12]);
  }
  // his cap, and the crown on it
  const C = F.on([0, p.ct || 0, 0], [0, -6 + dn * 9, 0]);
  c.body({ f: lathe3([[-18, 0.2], [-17.4, 4], [-15.4, 8], [-11, 13], [-6, 17.6], [-2, 20.8], [0.6, 21.8], [2, 20.4], [1, 17], [-1, 12], [-2, 6], [-2.4, 0.2]]), at: C.at, M: C.M, mid: [0, -7, 0], r: 25, R: CA, d: -1, lo: 0, cap: 4, th: STUFF.wet, id: 24, ramps: RM, tone: ({ x, y, z, ny }) => { if (ny > 0.35 && y > -3) return { R: GI, d: Math.abs((Math.atan2(z, x) / TAU * 34 + 40) % 1 - 0.5) < 0.2 ? -1 : 1 }; if (SPOT.some(([a, b, q, r]) => Math.hypot(x - a, y - b, (z - q) * 0.7) < r)) return { R: BO, d: 1 }; if (y > -1.2) return 1; const w = Math.abs((Math.atan2(z, x) / TAU * 21 + 40) % 1 - 0.5); return y > -7 + S(Math.atan2(z, x) * 21 * 0.5) * 2.4 && w < 0.09 ? -1 : 0; } });
  const cr = p.cr || [0, 0, 0], W = cr[3] !== undefined ? frame3([cr[0], cr[1], 0], [cr[3], cr[2], 0]) : C.on([0, cr[2], 0], [cr[0], -18.6 + cr[1], 0]), PK = [0, 1, 2, 3, 4, 5, 6].map((i) => (i / 7) * TAU + 0.45);
  c.body({ f: join(0.3, (x, y, z) => { const r = Math.hypot(x, z) - 5.6 + y * 0.22; return Math.max(Math.abs(r) - 0.8, Math.abs(y + 0.2) - 1.9); }, ...PK.map((a) => bar([Math.cos(a) * 5.8, -1.4, S(a) * 5.8], [Math.cos(a) * 7.8, -5, S(a) * 7.8], 1.4, 0.4)), ...PK.map((a) => ball([Math.cos(a) * 7.9, -5.5, S(a) * 7.9], 0.9))), at: W.at, M: W.M, mid: [0, -2.4, 0], r: 10, R: GO, d: 0, lo: 1, cap: 5, th: STUFF.wet, id: 26, ramps: RM, tone: ({ x, y, z }) => { const a = Math.atan2(z, x); if (y > 0.9) return 1; return y > -1.6 && Math.abs(((a / TAU) * 7 + 20.44) % 1 - 0.5) < 0.11 ? { c: RD[3] } : z < 0 && y > -2.4 ? -2 : 0; } });
  c.bake(); void [ring, slab, clamp, turn3, go, mul, leaf, sheet, aimed, round];
  if (p.arc) { const L = sheet(st); trace(L, [2, -30], [p.hx + 14, -p.hy - 4], -58, [CA[1], CA[3], GI[4]], 4, 2); L.under(); }
  if (p.puff) { const L = sheet(st), q = (u, v) => [p.hx + u, v], w = p.puff > 1 ? 7 : 0; for (const s of [-1, 1]) for (const [x, y, r] of [[21 + w, -5, 5 - w * 0.2], [27 + w, -4, 3], [18 + w, -11, 3 - w * 0.2]]) { round(L, q, s * x, y, Math.round(r), GI[2]); round(L, q, s * x + 1, y - 1, Math.max(1, Math.round(r) - 2), GI[4]); } L.under(); }
  return { lies: p.lies, body: p.body || [Math.min(-14, p.hx - 22), -Math.max(26, p.hy + 18), Math.max(26, p.hx - Math.min(-14, p.hx - 22) + 17), Math.max(26, p.hy + 18)], keep: (k) => HX.includes(k) || BO.includes(k) };
};
const { float, coil, lunge } = Q;
const LOW = (o = {}) => ({ hx: 2, hy: 13, b1: [-22, 2], b2: [-16, 6], pt: 4, cap: 1, jw: 0, ph: 1, body: [-22, -40, 46, 40], ...o });
const HIGH = (i, o = {}) => ({ hx: -7 - i, hy: 60 + i * 1.6, b1: [-24, -16], b2: [-14, 22], pt: -24 - i * 3, jw: 0.8, ey: 2, cr: [-2, 0, -6 - i * 2], ph: i, ...o });
// his cap flat on the floor, and he under it
const DOWN = (o = {}) => ({ hx: 58, hy: 4, b1: [4, -50], b2: [-4, -40], pt: 0, cap: 0.7, jw: 0, body: [-14, -40, 94, 40], ...o });
const TUG = (i) => { const q = [0, 1, 1.6, 0.4, 0, 0.2][i]; return DOWN({ hy: 4 + q * 1.6, hx: 58 - q, b1: [2 - q * 3, -46 - q * 3], b2: [-6 - q * 2, -34 - q * 4], pt: -q * 7, cr: [q * 1.4, 0, q * 9], ph: i }); };
const DEAD = (o = {}) => ({ lies: 1, hx: 38, hy: 9, b1: [6, -22], b2: [-20, 2], pt: 64, jw: 0.6, ey: 0, sw: 0, cr: [78, -4, 96, 20], body: [-14, -22, 74, 22], ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, float(i, { mu: Math.max(0, S(i * 0.785)) * 0.7, jw: 0.12 })]) },
  cast: { tell: [2, 'heavy', 15, [22, -34]], sfx: { 0: 'creak', 3: 'swingHeavy', 4: 'smash' }, hit: { 4: [18, -36, 78, 18], 5: [18, -36, 78, 18] }, keys: [[5, coil(0.4)], [5, coil(0.8, { jw: 0.6 })], [19, coil(1.05, { jw: 1, ey: 2, mu: 1 })], [3, lunge(0.35, 72, { jw: 1, ey: 2 })], [4, lunge(1, 72, { jw: 0.8, ey: 2 })], [4, lunge(1, 74, { jw: 0, hy: 27 })], [5, lunge(0.6, 72)], [6, lunge(0.2, 72)], [8, float(3)]] },
  // out of his reach: a shake of his head, and one ball of spores goes over
  spit: { tell: [1, 'glint', 15, [-8, -70]], sfx: { 0: 'creak', 2: 'swing' }, keys: [[6, { hx: 8, hy: 47, b1: [-26, -10], b2: [-18, 8], pt: -10, cr: [0, 0, 4] }], [20, { hx: -2, hy: 47, b1: [-26, -8], b2: [-16, 14], pt: -34, ey: 2, cr: [-1, 0, -10] }], [4, { hx: 24, hy: 41, b1: [-18, -22], b2: [-22, -6], pt: 38, jw: 0.6, ey: 2, cr: [1, -2, 12], cast: ['toss', 40, 52] }], [16, { hx: 22, hy: 43, b1: [-20, -18], b2: [-20, -2], pt: 20 }], [11, float(2)]] },
  // new: up to his whole height; and his cap comes down flat, like a lid on a pot
  rear: { tell: [2, 'heavy', 34, [-4, -88]], sfx: { 0: 'creak', 2: 'growl' }, keys: [[7, coil(0.7, { jw: 0.3 })], [6, { hx: 4, hy: 54, b1: [-26, -14], b2: [-18, 14], pt: -14, jw: 0.5, ey: 2 }], [11, HIGH(0)], [11, HIGH(1)], [12, HIGH(1.6, { ph: 2 })]] },
  slam: { sfx: { 0: 'swingHeavy', 1: 'slam' }, hit: { 1: [32, -32, 50, 32] }, keys: [[3, { hx: 40, hy: 50, b1: [-6, -48], b2: [-26, -14], pt: 30, jw: 0.6, ey: 2, cap: 0.3, cr: [0, -3, 4], arc: 1 }], [5, DOWN({ hy: 2, cr: [0, -4, 0], cast: ['rolls', 58, 5], puff: 1 })], [8, DOWN({ hy: 3, cr: [1, 0, 6], puff: 2 })]] },
  // and there it sticks; he pulls
  tug: { loop: true, sfx: { 1: 'creak', 2: 'grind' }, keys: [0, 1, 2, 3, 4, 5].map((i) => [6, TUG(i)]) },
  loose: { sfx: { 0: 'smash' }, keys: [[5, { hx: 28, hy: 58, b1: [-20, -20], b2: [-18, 14], pt: -34, jw: 1, ey: 2, cr: [-1, -4, -16] }], [7, float(1, { cr: [0, 0, 8] })]] },
  // his cap pulled down over his face: a toadstool, and nobody at home
  guard: { sfx: { 0: 'creak' }, keys: [[4, { hx: 4, hy: 26, b1: [-24, -2], b2: [-18, 4], pt: 0, cap: 0.6 }], [14, LOW()], [14, LOW({ hy: 12, ph: 2 })], [5, { hx: 8, hy: 32, b1: [-24, -6], b2: [-18, 4], pt: 0, cap: 0.4 }]] },
  jolt: { sfx: { 0: 'knock' }, keys: [[4, LOW({ hx: -3, pt: -11, cr: [0, -4, 6] })], [5, LOW({ hx: 1, pt: 6 })], [4, { hx: 8, hy: 32, b1: [-24, -6], b2: [-18, 4], pt: 0, cap: 0.4 }]] },
  hurt: { sfx: { 0: 'groan' }, keys: [[5, { hx: 0, hy: 49, b1: [-28, -8], b2: [-16, 16], pt: -32, jw: 1, ey: 0, cr: [-1, -4, -18], ph: 1 }], [6, { hx: 12, hy: 42, b1: [-26, -8], b2: [-20, 2], pt: 14, jw: 0.4, ey: 0, cr: [1, 0, 12], ph: 2 }]] },
  // down he comes, and the crown goes on without him
  death: { sfx: { 0: 'groan', 3: 'thud', 4: 'ting', 5: 'ting' }, keys: [[6, { hx: -3, hy: 54, b1: [-24, -14], b2: [-12, 20], pt: -44, jw: 1, ey: 0, cr: [-6, -92, -40, 20] }], [6, { hx: 12, hy: 52, b1: [-22, -20], b2: [-20, 4], pt: 0, jw: 0.8, ey: 0, cr: [14, -98, 30, 20], ph: 1 }], [5, { hx: 32, hy: 30, b1: [-4, -34], b2: [-20, -16], pt: 40, jw: 0.6, ey: 0, cr: [46, -72, 120, 20], ph: 2 }], [6, DEAD({ hy: 11, pt: 56, cr: [66, -14, 200, 20] })], [7, DEAD({ cr: [73, -9, 40, 20] })], [40, DEAD()]] },
};
// a ball of spores, what comes of it where it falls, and the dust that runs from under his cap
const spore = aimed('spore', 2, (L, q, i) => { round(L, q, 0, 0, 3, GI[1]); round(L, q, 0.4, -0.4, 2, CA[3]); const [x, y] = q(0, 0); for (const [a, b] of i ? [[-2, 0], [1, -2], [1, 1]] : [[-1, -2], [2, 0], [-1, 1]]) L.dot([x + a, y + b], BO[5]); round(L, q, -7, i ? 1 : -1, 1, GI[2]); });
const KD = { ...K, low: 14 }, DUST = {
  cloud: { keys: [
    [4, { puff: [[-10, 4, 0, 4], [-4, 1, 0, 5.4], [4, 0, -2, 6], [10, 4, 1, 4.4], [1, -6, -3, 4], [-7, -3, -3, 3], [8, -3, -4, 3], [-1, 5, 5, 3.4], [5, 5, 5, 3]], bits: [[-6, -10], [12, -6], [-1, 1]] }],
    [4, { puff: [[-10, 5, 0, 3], [-5, 3, 0, 4.6], [3, 2, -2, 5], [10, 5, 1, 3.4], [0, -3, -3, 3], [6, -2, -4, 2.4], [-1, 6, 4, 2.6]], bits: [[-9, -4], [6, -8], [3, 3]] }],
    [4, { puff: [[-9, 6, 0, 2.2], [-3, 5, 0, 3.4], [4, 5, -2, 3.2], [9, 7, 1, 1.8], [1, 2, -3, 2]], bits: [[-6, -1], [8, 0]] }]] },
  roll: { keys: [
    [4, { puff: [[6, 1, 0, 4.8], [1, 3, 3, 3.8], [-5, 5, 1, 2.8], [2, -3, -3, 3], [-10, 6, 0, 1.6], [10, 4, 2, 2.6]], bits: [[-4, -3], [9, -7]] }],
    [4, { puff: [[7, 2, 0, 4.6], [2, 0, -2, 4.4], [-4, 5, 2, 3], [-9, 5, 0, 1.6], [8, -3, -3, 2.4], [2, 5, 4, 3]], bits: [[-7, -1], [3, -8]] }],
    [4, { puff: [[8, 3, 0, 4], [3, 1, 1, 4.6], [-3, 4, 0, 3.8], [-9, 6, 0, 2], [5, -4, -3, 2.4], [7, 6, 4, 2.4]], bits: [[-6, -3], [11, -4]] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { spore, cloud: bakeTable(KD, paint, DUST).clips.cloud.frames, roll: bakeTable(KD, paint, DUST).clips.roll.frames } });
export const maws = () => bakeTable(KD, paint, DUST);
