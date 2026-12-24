// The Keening Widow, remade: a tall woman three days in her grave clothes, gaunt, her eyes gone to black and run down her cheeks; a blue-black gown with
// no feet under it, a long pale veil pinned back over her hair by a comb with a mourner's blue plume, and white hands too long for her.
import { clay, egg, ball, bar, box, slab, rope, join, cut, STUFF, PAL, INK, stage, bakeTable, casts, S, TAU, lerp, clamp, turn3, go, mul, figure, rag, streaks } from '../small/_dead.mjs';
const { FOES_DEAD: D, ENV } = PAL, GN = D.bookB, SK = D.porcelain, VL = D.boneAsh, PL = D.ghost, HR = D.ebony, RM = [GN, SK, VL, PL, HR];
export const K = { w: 7, h: 54, back: -90, low: 6 };
const B = { yaw: 34, hip: 29, waist: 6, sh: 13.4, sw: 5.2, neck: 17.4, nx: 1.6, lean: 3, bend: 4, look: 4, R: SK, th: STUFF.skin, ramps: RM, far: -1, nk: 1.7,
  torso: { R: GN, hip: [4.4, 4, 5], belly: [3.5, 4.4, 4.2], chest: [4.6, 5.4, 5.6], bx: 0.4, low: () => -1, high: ({ x, y, z }) => (y < -10.4 && x > -1 ? { R: SK, d: 0 } : Math.abs(z) < 0.5 && x > 0 ? -2 : y > -7.6 && y < -6.4 && x > 0 ? 1 : 0) },
  arms: { len: [12, 12.4], r: [2.3, 1.7, 1.35], hand: 1.06, nail: 1.5, grow: 2.6, tone: ({ u }) => (u < 0.84 ? { R: GN, d: 0 } : u < 1 ? { R: GN, d: 2 } : 0), more: (j, s, A) => { const m = j.J.map((v, i) => v + (A[i] - v) * 0.16); return [ball(A, 3), bar(m, [m[0] - 1.6, m[1] + 4.4, m[2]], 2.7, 0.9)]; } } };
// p (figure's), and: fy how high her hem floats; tr how far the gown trails; w the ripple; mo the mouth 0..1; ey 0 shut 1 open 2 alight; vs how wide the veil is flung, vt how far back it streams, vL its length; shut: the veil drawn
// close about her; heap 0..1 what the veil falls to; cut
export const paint = (st, f, p) => {
  const c = clay(st), up = p.fy ?? 3, q = { ...p, hy: (p.hy ?? 29) + up }, tr = p.tr ?? 7, w = p.w || 0, mo = p.mo || 0, ey = p.ey ?? 1, RMS = RM;
  if (p.heap) { heap(c, p); const { box: b } = c.bake(); return { lies: 1, body: b, keep: (v) => v === PL[4] }; }
  const F = figure(c, q, B), { T, C, H, MY } = F, gl = p.gl ?? 28;
  // the gown, to its rags
  c.body({ f: rag({ r0: 4.4, r1: 9.6, L: gl, tr, w, rag: 9, n: 6, pl: 8, dp: 0.9, up: 2, k: 1, p: 0.9 }), at: T.at, M: mul(T.M, turn3([0, p.sk || 0])), mid: [-tr * 0.34, gl * 0.46, 0], r: gl * 0.62 + 5 + tr * 0.3, R: GN, d: 0, lo: 0, th: STUFF.matte, id: 1, ramps: RMS, tone: ({ x, y, z }) => (y > gl * 0.74 ? -1 : S(Math.atan2(z, x + tr * Math.pow(y / gl, 1.6)) * 8) > 0.86 ? -1 : 0) });
  // the hair, and the face: a long skull with the skin close on it, the eyes gone, the jaw let down further than a jaw goes
  const J = mo * 3.4, h = c.body({ f: cut(0.35, join(0.8, egg([-0.4, -5, 0], [4.7, 5, 4.4]), egg([2, -1.6 + J * 0.5, 0], [2.7, 3 + J * 0.42, 2.6]), bar([3, -4.2, -2.4], [3, -4.2, 2.4], 1), egg([4.8, -3.2, 0], [0.9, 1.6, 0.8])), egg([4.7, -4.4, 2.2], [1.7, 1.5, 1.35]), egg([4.7, -4.4, -2.2], [1.7, 1.5, 1.35]), egg([5.4, 0 + J * 0.52, 0], [1.4, 0.3 + J * 0.5, 0.9 + mo * 0.6])), at: H.at, M: H.M, mid: [0.6, -3 + J * 0.3, 0], r: 7.4 + J * 0.4, R: SK, d: 0, lo: 1, th: STUFF.skin, id: 40, ramps: RMS, tone: ({ x, y, z }) => { if (x < 0.9 + (y > -2 ? 0.7 : 0) || y < -8.2) return { R: HR, d: -1, lo: 0 }; if (x > 2 && Math.hypot((y - J * 0.5) / (0.55 + J * 0.56), z / (1.6 + mo * 0.5)) < 1) return { c: mo > 0.25 ? HR[0] : SK[0] }; const s = z > 0 ? 1 : -1; if (x > 2.2 && Math.hypot((y + 4.4) / 1.7, (z - s * 2.3) / 1.5) < 1) return { c: HR[0] }; return x > 2 && y > -3.2 && y < 0.8 + J * 0.6 && Math.abs(Math.abs(z) - 2.5) < 0.42 ? { c: SK[1] } : y > 0.6 + J * 0.8 ? -1 : 0; } });
  if (ey > 0 && !p.shut) c.dot(h, [4.4, -4.4, 2.3], ey > 1 ? [[0, 0, VL[5]], [1, 0, PL[4]]] : [[0, 0, PL[4]]], 3);
  // the veil: over the crown and pinned there, and down her back and shoulders to a torn lace edge
  const lace = (y, L, a) => (y > L - 5.4 ? (y > L - 3.6 && S(a * 15) * S(y * 2.2) > 0.42 ? { R: VL, d: -4 } : y < L - 4.6 ? { R: VL, d: -2 } : 1) : S(a * 9 + y * 0.05) > 0.82 ? -1 : 0), vL = p.vL ?? 36, vs = p.vs || 0, vt = p.vt ?? 6;
  c.body({ f: p.shut ? join(0.8, egg([-0.2, -4.4, 0], [6.6, 7, 6.4]), egg([0.6, 2, 0], [6, 6, 5.8])) : cut(0.4, join(0.6, egg([-1.3, -5.2, 0], [5.6, 6, 5.6]), egg([-3.6, 0.6, 0], [3.6, 6.4, 5.2])), egg([6.2, -2.6, 0], [6.9, 8, 7])), at: H.at, M: H.M, mid: [-0.6, -3, 0], r: 10.4, R: VL, d: p.shut ? 0 : -1, lo: 1, th: STUFF.matte, id: 44, ramps: RMS, tone: ({ x, y, z }) => (p.shut ? (S(z * 1.7 + x * 0.4) > 0.7 ? -1 : 0) : y < -9.6 ? 1 : 0) });
  const VA = p.shut ? C.on([0, 0, 0], [0.6, -14.6, 0]) : C.on([0, 0, 0], [-3.6, -14.4, 0]);
  c.body({ f: rag({ r0: p.shut ? 6 : 4.6, r1: p.shut ? 8.6 : 6.6 + vs, L: vL, tr: vt, w: w + 0.6, rag: 5, n: 7, pl: 9, dp: 0.7, rip: 0.8, up: 3.4, k: p.shut ? 1 : 1.5, p: 0.7, tp: 1.4 }), at: VA.at, M: mul(turn3([B.yaw]), turn3([0, (p.vk || 0) + (p.lean ?? 3) * 0.5])), mid: [-vt * 0.4, vL * 0.46, 0], r: vL * 0.62 + vs + vt * 0.3 + 3, R: VL, d: p.shut ? 0 : -1, lo: 0, th: STUFF.matte, id: p.shut ? 46 : 0.5, ramps: RMS, tone: ({ x, y, z }) => lace(y, vL, Math.atan2(z, x + vt * Math.pow(clamp(y / vL), 1.4))) });
  if (!p.shut) for (const s of [-1, 1]) { const A = H.p([-1.4, 1, s * 4.8]), E = p.vf ? [p.vf[0], p.vf[1], s * 7] : [-2.4 - vt * 0.3, 15, s * 6.6], Q = go(MY, E, A); c.body({ f: rope([A, A.map((v, i) => lerp(v, Q[i], 0.5) + (i === 1 ? -1 : 0)), Q], [1.9, 2.5, 1.1]), at: [0, 0, 0], mid: A.map((v, i) => (v + Q[i]) / 2), r: 13, R: VL, d: s < 0 ? -2 : 0, lo: 0, th: STUFF.matte, id: s < 0 ? 9 : 27.5, ramps: RMS }); }
  // the comb, and the plume in it
  const cb = H.on([0, -14, 0], [-3, -10.4, 0.6]); c.body({ f: slab([[-3.4, 1.6], [-3, -1.6], [0, -2.8], [3, -1.6], [2.8, 1.6]], 0.9, 0.3), at: cb.at, M: cb.M, mid: [0, 0, 0], r: 5, R: HR, d: 2, lo: 1, th: STUFF.bone, id: 47, ramps: RMS });
  const pl = p.pl || 0, P0 = H.p([-3.4, -11.6, 0.6]), P1 = [P0[0] - 3.6 - pl * 0.4, P0[1] - 4.4, P0[2]], P2 = [P0[0] - 4.4 - pl, P0[1] - 8.6 + pl * 0.3, P0[2]], P3 = [P0[0] - 0.6 - pl * 1.6, P0[1] - 11 + pl * 0.7, P0[2]], P4 = [P0[0] + 3 - pl * 1.9, P0[1] - 9.4 + pl, P0[2]];
  c.body({ f: rope([P0, P1, P2, P3, P4], [0.9, 1.9, 2.2, 1.7, 0.4]), at: [0, 0, 0], mid: P2.map((v, i) => (v + P0[i]) / 2), r: 13, R: PL, d: 0, lo: 1, th: STUFF.matte, id: 48, ramps: RMS, tone: ({ x, y }) => (S(y * 1.9 + x * 0.8) > 0.72 ? -1 : 0) });
  const { box: b } = c.bake(); return { after: p.air && streaks(st, p.air, [PAL.HERO.smear[3], PAL.HERO.smear[2], PAL.HERO.smear[1]]), lies: p.lies, body: p.body || [Math.max(-10 + (p.x || 0), b[0]), Math.max(b[1], -64), Math.min(20, b[2]), Math.min(58, b[3])], keep: (v) => v === VL[5] || v === PL[4] || v === INK };
};
// all that is left: the veil come down on the gown, the comb and its plume lying on it
function heap(c, p) {
  const k = p.heap; c.body({ f: join(2, egg([0, -1.4, 0], [15 + k * 3, 3 + (1 - k) * 5, 7]), egg([-8, -2, 3], [7, 3.6 + (1 - k) * 3, 4]), egg([7, -1.8, 2], [6, 3.4 + (1 - k) * 4, 4])), at: [0, 0, 0], mid: [0, 0, 0], r: 24, R: GN, d: -1, lo: 0, th: STUFF.matte, id: 1, ramps: RM });
  c.body({ f: join(1.6, egg([-2, -4.4 - (1 - k) * 5, 5], [12.4, 3 + (1 - k) * 4, 5]), egg([-11, -2, 7], [6, 2.2, 3]), egg([9, -2.4, 7], [5, 2.4, 3])), at: [0, 0, 0], mid: [-1, -3, 5], r: 20, R: VL, d: 0, lo: 1, th: STUFF.matte, id: 4, ramps: RM, tone: ({ x, y }) => (S(x * 0.9 + S(y * 0.8) * 1.2) > 0.62 ? -1 : S(x * 0.9 + 2.4) > 0.9 ? 1 : 0) });
  c.body({ f: rope([[8, -6, 12], [13, -7.4, 12], [18, -5.4, 12], [21, -2, 12]], [0.8, 1.9, 1.8, 0.4]), at: [0, k > 0.8 ? 1.2 : -3 * (1 - k), 0], mid: [14, -5, 12], r: 11, R: PL, d: 0, lo: 1, th: STUFF.matte, id: 8, ramps: RM });
  if (k > 0.5) for (const [x, a] of [[-16, 8], [15, -4]]) c.body({ f: join(0.4, bar([0, -1, 0], [4, -1.2, 0], 1.5, 1.3), ...[-1, 0, 1].map((i) => bar([4, -1.2, i], [8.4, -0.6 - (i ? 0 : 0.9), i * 1.9], 0.8, 0.4))), at: [x > 0 ? x + 4 : x, -0.4, 12], turn: [x > 0 ? 20 : 170, a], mid: [4, -1, 0], r: 7.4, R: SK, d: x > 0 ? 0 : -1, lo: 1, th: STUFF.skin, id: 10 + (x > 0 ? 1 : 0), ramps: RM });
}
const G0 = (i, o = {}) => ({ fy: 3 + [0, 0.8, 1.4, 0.7][i & 3], w: i * 1.5, tr: 7 + [0, 0.8, 0, -0.8][i & 3], hd: [[10, 3, 0], [10, 4, 2], [11, 6, 3], [10, 4, 1]][i & 3], hn: [7, 11.4 + [0, 0.4, 0.8, 0.4][i & 3], 6], hf: [9.6, 9.4, -3], wn: [34], wf: [30], cn: 0.3, cf: 0.3, en: [-0.7, 0.5, 0.8], ef: [-0.5, 0.6, -0.8], mo: 0.12, ...o });
// bowed, both hands over her face
const hid = (o = {}) => G0(1, { lean: 10, bend: 18, hd: [0, 24, 0], hn: [9.4, -0.6, 3.4], hf: [10.4, -1.6, -2], wn: [-34], wf: [-34], cn: 0.1, cf: 0.1, en: [0.4, 1, 0.7], ef: [0.5, 1, -0.6], ey: 0, tr: 4, vt: 4, ...o });
// her head back and everything flung from her
const keen = (o = {}) => G0(2, { lean: -8, bend: -12, hd: [20, -12, 0], hn: [-9, 3, 15], hf: [16, -1, -12], wn: [-20], wf: [-24], cn: 0, cf: 0, en: [-0.6, 1, 0.4], ef: [0.2, 1, -0.4], mo: 1, ey: 2, tr: 11, vs: 4, vt: 12, pl: 3, ...o });
// drawn back like a bow: her hands up behind her head, all her nails out, the veil lifting
const bow = (o = {}) => G0(0, { fy: 7, lean: -20, bend: -20, hd: [16, 8, 0], hn: [-13, -13, 9], hf: [-6, -17, -6], wn: [-46], wf: [-46], cn: 0.4, cf: 0.4, en: [-0.4, -1, 0.6], ef: [0.4, -1, -0.6], mo: 0.5, ey: 2, tr: -9, sk: -8, vs: 5, vt: 13, vk: -22, pl: 2, ...o });
// laid along the air, her arms out before her
const pass = (o = {}) => G0(1, { hy: 27, lean: 62, bend: 12, hd: [16, -52, 0], vf: [-17, 3], hn: [22, -3, 5], hf: [23, -7, -4], wn: [10], wf: [6], cn: 0.35, cf: 0.35, en: [0, 1, 0.5], ef: [0, 1, -0.5], mo: 1, ey: 2, tr: 15, sk: 14, vs: 1, vt: 19, vk: 44, vL: 32, pl: 9, gl: 30, ...o });
const WAIL = (o, k) => ({ tell: [1, 'glint', 16, [6, -64, 8, 8]], sfx: { 0: 'groan', 3: 'squeal' }, keys: [[6, G0(0, { lean: 6, bend: 10, hn: [9, 4, 4], hf: [10, 3, -2], hd: [0, 18, 0] })], [8, hid()], [9, hid({ lean: 13, bend: 21, fy: 2, hd: [0, 28, 0] })], [12, keen({ ...o, cast: k })], [10, keen({ ...o, w: 4.4, mo: 0.9, fy: 4.6 })], [8, G0(3, { hd: [0, 4, 0], mo: 0.3 })]] });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [10, G0(i)]) },
  walk: { loop: true, keys: [0, 1, 2, 3].map((i) => [7, G0(i, { lean: 12, bend: 8, tr: 14 + [0, 1.4, 0, -1.4][i], sk: 6, vt: 13, vk: 8, hd: [0, 2, 0], pl: 3 })]) },
  wail: WAIL({}, ['keen', 10, 60]), low: WAIL({ lean: 14, bend: 14, hd: [18, 14, 0], hn: [-6, 8, 15], hf: [14, 8, -12], tr: 13 }, ['keenLow', 13, 50]),
  // new: she draws herself back, nails up behind her head, and goes through him at the height of his face
  bow: { tell: [1, 'heavy', 36, [-14, -74, 10, 10]], sfx: { 0: 'step', 2: 'groan' }, keys: [[7, G0(0, { lean: -8, hn: [2, 0, 9], hf: [6, -1, -6], hd: [0, 4, 0] })], ...[0, 1, 2, 3].map((i) => [10, bow({ w: i * 1.5, fy: 7 + i * 0.5, lean: -20 - i, hd: [i & 1 ? 18 : 14, 8, 0], mo: 0.4 + i * 0.15 })])] },
  pass: { loop: true, sfx: {}, hit: { 0: [2, -62, 32, 20], 1: [2, -62, 32, 20] }, keys: [[4, pass({ air: [[-14, 58, 14], [-30, 51, 20], [-24, 39, 15]] })], [4, pass({ w: 3, fy: 3.6, air: [[-18, 56, 18], [-34, 49, 14], [-20, 38, 11]] })]] },
  spent: { loop: true, sfx: {}, keys: [[14, hid({ fy: 0, hy: 26, lean: 20, bend: 28, hd: [0, 28, 0], tr: 2, vt: 2 })], [13, hid({ fy: 0, hy: 25.4, lean: 21, bend: 31, hd: [0, 30, 2], tr: 2, vt: 2, w: 2 })]] },
  // the veil drawn close about her, over her face and to her knees
  guard: { sfx: { 0: 'step' }, keys: [[4, G0(0, { hn: [8, 4, 5], hf: [10, 3, -3], vs: 2 })], [14, WRAP()], [14, WRAP({ w: 2, fy: 2.4 })], [4, G0(3, { hn: [8, 5, 5], hf: [10, 4, -3], vs: 2 })]] },
  jolt: { sfx: {}, keys: [[4, WRAP({ x: -4, lean: -12, w: 3, pl: -4 })], [5, WRAP({ x: -2, lean: -4, w: 4 })], [4, G0(3, { hn: [8, 5, 5], hf: [10, 4, -3] })]] },
  hurt: { sfx: { 0: 'groan' }, keys: [[5, G0(1, { x: -3, lean: -20, bend: -14, hd: [14, -24, 12], hn: [2, -6, 14], hf: [14, -8, -10], cn: 0, cf: 0, wn: [-10], wf: [-10], mo: 0.9, ey: 2, tr: -6, vs: 3, vt: -4, pl: 5 })], [8, G0(2, { x: -1, lean: 12, bend: 16, hd: [-8, 18, -6], hn: [6, 12, 8], hf: [10, 11, -5], ey: 0, tr: 12 })]] },
  jump: { keys: [[6, G0(0)], [8, G0(1, { fy: 6, tr: 3 })]] }, land: { keys: [[5, G0(0, { fy: 1 })], [6, G0(1)]] },
  // no sound comes; she goes down inside her clothes, and the veil comes down on them
  death: { sfx: { 0: 'squeal', 2: 'step', 4: 'step' }, keys: [[7, keen({ x: -1, hd: [20, -18, 8], hn: [-4, -14, 13], hf: [10, -15, -10], en: [-0.6, 0.4, 1], ef: [0.6, 0.4, -1] })], [8, hid({ fy: 0, hy: 22, gl: 23, lean: 14, bend: 22, vL: 30, hd: [0, 26, 0] })], [7, hid({ fy: 0, hy: 12, gl: 14, lean: 24, bend: 34, vL: 20, hd: [0, 30, 0], tr: 0, vt: 0, lies: 1 })], [6, { heap: 0.3 }], [5, { heap: 0.7 }], [40, { heap: 1 }]] },
};
function WRAP(o = {}) { return G0(1, { shut: 1, fy: 2, lean: 8, bend: 12, hd: [0, 20, 0], hn: [7, 6, 4], hf: [9, 5, -2], nhn: 1, nhf: 1, cn: 1, cf: 1, wn: [0], wf: [0], vL: 33, vt: 3, tr: 3, ...o }); }
// a ring of it, going out: a hoop on its edge with the air torn at its rim
const wail = (i) => { const s = stage({ w: 10, h: 20, n: 4 }, { name: 'wail', j: i }), c = clay(s), o = s.P([0, -12]).map(Math.round), g = [0, 1, 2, 1][i]; for (const [x, r, wd, d] of [[1.6, 6.6 + g * 0.5, 1.15, 1], [-3.2, 4.4 + g * 0.4, 0.8, -1]]) c.body({ f: (px, y, z) => { const a = Math.atan2(y, z), R = r + S(a * 3 + i * 1.6) * 0.35 + S(a * 8 - i) * 0.25; return (Math.hypot(Math.hypot(y, z) - R, px + S(a * 3 + i) * 0.4) - wd) * 0.8; }, at: [x, -12, 0], turn: [70, 0], mid: [0, 0, 0], r: r + 3, R: PL, d, lo: 1, th: STUFF.wet, id: 1 + x }); c.bake(); const L = s.frame.img; L.outline(PL[0]); return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { wail: [0, 1, 2, 3].map(wail) } });
void box; void TAU;
