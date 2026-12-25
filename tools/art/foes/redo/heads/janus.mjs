// The Janus Head, remade: one head off a gatepost with a face at either end of it, bolted together down the middle with a band of gold. The one is terracotta, red in the
// cheek, with fire for hair; the other is blue with cold, rime in its brows and icicles for a beard. They have never seen one another.
import { clay, egg, ball, bar, slab, join, cut, both, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, clamp, frame3, turn3, go, mul } from '../small/_small.mjs';
import { fire } from './_heads.mjs';
import { jet } from '../demons/_pit.mjs';
const { ENV, PHOBOS: PH, HERO, FOES_ELEMENTS: FE } = PAL, HS = HERO.skin, FL = ENV.flame, GD = ENV.gold, IC = ENV.ice, RC = FE.rimecloth, D = INK, C0 = Math.cos;
const WARM = [FE.imp[1], FE.imp[2], HS[1], HS[2], HS[3], HS[4]], COLD = [IC[1], RC[2], IC[3], IC[4], IC[5], IC[6]], RM = [WARM, COLD, GD], ICE = [IC[1], IC[2], IC[3], IC[4], IC[5], IC[6]];
export const K = { w: 9, h: 26, back: -90, low: 12 };
// p: h its middle over the floor; x; yw which way the fiery face looks, from the way it goes (0 ahead, 180 behind); nod (+ that face down); roll; jf, ji each mouth 0..1; ef, ei each pair of eyes 0 shut 1 2 burning; gl what lights the mouth from in it
//    fl how high the hair burns (0 out); ic how long the icicles are; pf cheeks puffed [f, i]; ap the two halves come apart [f, i], each { x, h, yw, nod, roll }; ash: the fire's gone out of it; sh a plate of ice before it 0..1, ck cracked
//    jets: [side, how far, how broad]; bits: [x, up, w, ramp]; pud: [x, w]
export const paint = (st, f, p) => {
  const c = clay(st), X = p.x || 0, h0 = p.h ?? 15, T0 = frame3([X, -h0, 0], [p.yw || 0, p.nod || 0, p.roll || 0]), RT = [];
  for (const s of [-1, 1]) {
    const hot = s > 0, a = p.ap && p.ap[hot ? 0 : 1], T = a ? frame3([a.x, -a.h, 0], [a.yw || 0, a.nod || 0, a.roll || 0]) : T0, R = hot ? (p.ash ? PH.ash : WARM) : COLD, j = (hot ? p.jf : p.ji) || 0, e = (hot ? p.ef : p.ei) ?? 1, w = p.pf ? p.pf[hot ? 0 : 1] : 0, id = hot ? 20 : 4, V = (x, y, z) => [x * s, y, z], half = (f0) => both(0.1, f0, (x) => 0.2 - x * s); RT.push(T);
    // the skull, brow, cheek and nose of it: a hard old face, long in the nose
    const top = join(0.9, egg([0, -1.6, 0], [8.2, 8.2, 7]), egg(V(5.2, 1.4, 0), [3, 3 + w * 0.8, 5 + w]), bar(V(7.2, -2.7, -3.2), V(7.2, -2.7, 3.2), 1.5), slab([[6.4, -3.2], [8.4, -2.8], [11.4, 1.6], [10.8, 2.7], [7, 2.4]].map(([x, y]) => [x * s, y]), 1.2, 0.8), bar(V(7, 3.7, -1.8), V(7, 3.7, 1.8), 1.05)), hb = c.body({ f: half(top), at: T.at, M: T.M, mid: [4 * s, -1, 0], r: 11.4, R, d: 1, lo: hot ? 1 : 0, th: STUFF.matte, id, ramps: RM, tone: ({ x, y, z }) => { const u = x * s; return u < 1.3 ? { R: p.ash && hot ? GD : GD, d: Math.abs(((y + 40) % 4) - 2) < 0.7 ? 1 : -1, th: STUFF.metal } : u > 4.4 && y > -1.9 && y < -0.2 && Math.abs(z) > 1.4 ? -2 : hot && u > 3 && y > 0.6 && y < 2.8 && Math.abs(z) > 3.2 ? -1 : y < -6 && !hot ? 1 : 0; } });
    // what is in the mouth, and the jaw
    const q = T.on([0, 0, 0], [0, 0, 0]), J = { at: T.p(V(0.6, 2, 0)), M: mul(T.M, turn3([0, s * j * 26])) };
    if (j > 0.1) c.body({ f: half(egg(V(5.4, 4.6, 0), [2.6, 1.4 + j * 2.4, 3])), at: q.at, M: q.M, mid: V(5.4, 4.6, 0), r: 5.6, R, tone: () => ({ c: p.gl ? (hot ? FL[p.gl > 1 ? 5 : 3] : IC[p.gl > 1 ? 6 : 5]) : D }), id: id + 1 });
    c.body({ f: half(join(0.9, egg(V(2.6, 3.4, 0), [3.6, 2.9, 4.6]), egg(V(5.6, 3.8, 0), [2.4, 2.2, 3]), bar(V(6.6, 2.6, -1.5), V(6.6, 2.6, 1.5), 0.95))), at: J.at, M: J.M, mid: V(3.6, 3.4, 0), r: 8, R, d: 0, lo: hot ? 1 : 0, th: STUFF.matte, id: id + 2, ramps: RM, tone: ({ x, y }) => (x * s < 0.7 ? { R: GD, d: -1, th: STUFF.metal } : x * s > 6 && y < 2.4 ? 1 : 0) });
    // the cold one's beard: icicles off the jaw; and rime along its brow and its crown
    if (!hot) { const n = (p.ic ?? 1); if (n > 0) { const G = [[6.6, 5, 0.4, 6.4], [4.6, 5.6, 2.6, 8.4], [2.6, 5.4, 3.6, 5.6], [4.6, 5.4, -2.4, 6.6]].map(([x, y, z, l]) => { const A = go(J.M, V(x, y, z), J.at); return bar([A[0], A[1] - 1.4, A[2]], [A[0] + s * 0.5, Math.min(-0.6, A[1] + l * n), A[2]], 1.5, 0.3); }); c.body({ f: join(0, ...G), at: [0, 0, 0], mid: go(J.M, V(4.6, 7, 0), J.at), r: 11, R: ICE, d: 1, lo: 2, th: STUFF.metal, id: 8, ramps: RM }); }
      const C9 = [[1.6, -8.8, 1, 5.4, -10], [4, -7.8, -1.6, 6.4, 16], [5.4, -6.4, 2.4, 5.4, 40], [7, -4.6, -1, 4.6, 64]].map(([x, y, z, l, an]) => { const t = an / 57.3; return bar(V(x, y, z), V(x + S(t) * l, y - C0(t) * l, z * 1.2), 1.7, 0.35); }); c.body({ f: join(0, ...C9), at: T.at, M: T.M, mid: V(5, -9, 0), r: 9.4, R: ICE, d: 1, lo: 2, th: STUFF.metal, id: 9, ramps: RM });
      c.body({ f: join(0, bar(V(7.6, -3.4, 1), V(8, -3, 4), 1, 0.7), bar(V(7.6, -3.4, -1), V(8, -3, -4), 1, 0.7)), at: T.at, M: T.M, mid: V(7.8, -3, 0), r: 5.4, R: ICE, d: 2, lo: 4, id: 10, ramps: RM }); }
    // the eyes: a dark socket, and what burns in it
    for (const z of [-3.2, 3.2]) { const E = e === 0 ? [[-1, 1, D], [0, 1, D], [1, 1, D], [2, 1, D]] : [[-1, -1, D], [0, -1, D], [1, -1, D], [2, -1, D], [-1, 0, D], [0, 0, hot ? FL[4] : IC[6]], [1, 0, hot ? FL[5] : IC[6]], [2, 0, D], [0, 1, D], [1, 1, D], ...(e > 1 ? [[0, 1, hot ? FL[3] : IC[5]], [1, 1, hot ? FL[3] : IC[5]], [0, 2, D], [1, 2, D]] : [])]; c.dot(hb, V(6.2, -1, z), E.map(([x, y, k]) => [x * s, y, p.ash && hot && k !== D ? PH.ember[3] : k]), 4, [id]); }
    if (p.crk) c.dot(hb, V(4.4, -4, 5), [[0, -3, D], [0, -2, D], [1, -1, D], [0, 0, D], [-1, 1, D], [-1, 2, D], [0, 3, D]], 8, [id]);
  }
  // the socket it was set on a post by
  if (!p.ap) c.body({ f: join(0.3, both(0.2, (x, y, z) => Math.hypot(x, z) - 3.7, (x, y) => Math.abs(y - 8.6) - 2), both(0.2, (x, y, z) => Math.hypot(x, z) - 4.6, (x, y) => Math.abs(y - 8) - 0.8)), at: T0.at, M: T0.M, mid: [0, 8.6, 0], r: 6, R: GD, d: 0, lo: 1, th: STUFF.metal, id: 30, ramps: RM });
  // a plate of ice, slid round before the fiery face
  if (p.sh) { const k = p.sh, Q = T0.on([0, 0, 0], [lerp(2, 11.4, k), lerp(4, 0.6, k), 5]); c.body({ f: slab([[-3.4, -11], [1.6, -12.4], [4, -8], [3.2, -2], [4.6, 3], [2.6, 9.6], [-1.4, 11], [-4, 6], [-2.8, 0], [-4.4, -5]], 1.6, 0.5), at: Q.at, M: Q.M, mid: [0, -0.6, 0], r: 13, R: ICE, d: 1, lo: 2, th: STUFF.metal, id: 40, ramps: RM, tone: ({ x, y }) => { const u = x * 0.9 + y * 0.42; return p.ck && Math.abs(x - 0.4 - S(y * 1.4) * 1.3) < 0.55 ? -4 : Math.abs(u) < 0.6 ? 2 : u > 0 ? 0 : -1; } }); }
  const { box: b } = c.bake(), ox = Math.round(st.frame.ox), oy = Math.round(st.frame.oy);
  const after = (L) => {
    // its hair: tongues of fire along the crown of the one face
    const fl = p.fl ?? 1; if (fl > 0) { const T = p.ap && p.ap[0] ? RT[1] : T0, w = p.w || 0; const G = [[1.4, -8.6, 0.7], [3.8, -7.8, 1], [6, -6, 0.62]].map(([x, y, k], i) => { const q = T.p([x, y, 0]); return [ox + q[0], oy + q[1] + 1.6, (p.lk ?? -0.18) + S(w * 1.3 + i * 2) * 0.16, (9 + S(w * 2.1 + i * 1.7) * 2) * k * fl, 2.9 * (0.7 + k * 0.4) * Math.min(1, 0.5 + fl * 0.5), w + i * 2]; }); fire(L, G, FL.slice(1), { hot: 1 }); }
    for (const [s, n, r1, up = 0, fall = 0] of p.jets || []) { const q = T0.p([s * 7.6, 5, 0]), M9 = s * C0((p.yw || 0) / 57.3) < 0 ? -1 : 1; flow(L, st, [q[0], -q[1] + up], n * M9, r1, (p.w || 0) * 7 + s, s > 0 ? FL : [IC[1], IC[2], IC[3], IC[4], IC[5], IC[6]], fall); }
    for (const [x, u, w, k] of p.bits || []) { const Q = k === 'i' ? ICE : k === 'f' ? FL : PH.ash; for (let i = 0; i < w; i++) for (let v = 0; v < Math.max(1, w - 1); v++) if (oy - 1 - u - v < oy) L.px(ox + x + i, oy - 1 - u - v, Q[clamp(3 + (v ? 1 : 0) - (i === w - 1 ? 1 : 0), 1, 5)]); }
    if (p.pud) { const [x0, w] = p.pud; for (const [u, n, k] of [[1, 2, 2], [2, 0, 3]]) for (let i = n; i < w - n; i++) if (!L.a(ox + x0 + i, oy - u)) L.px(ox + x0 + i, oy - u, ICE[u === 2 && (i + x0 + 60) % 9 < 3 ? 5 : k]); }
  };
  return { after, lies: p.lies, body: p.body || [-10 + X, -h0 - 11, 20, 21], keep: (q) => FL.includes(q) || IC.includes(q) };
};
// breath out of a mouth, one way along: it opens as it goes, and is torn at its end
const flow = (L, st, [x0, up], n, R1, ph, Q, fall) => { const d = Math.sign(n) || 1, N = Math.abs(n), ox = Math.round(st.frame.ox + x0), oy = st.frame.oy - up; for (let i = 0; i < N; i++) { const t = i / N, u = i - ph, r = lerp(1.6, R1, clamp(t * 1.5) ** 0.8), e = Math.min(1, ((1 - t) / 0.26) ** 0.7), k = clamp(t * 3), a = (r + k * (S(u * 0.5) * 1.3 + S(u * 0.23 + 1) * 1.4)) * e, b = (r + k * S(u * 0.4 + 2) * 1.1) * e; for (let v = Math.floor(-a); v <= b; v++) { const q = v < 0 ? -v / a : v / b, hot = 1 - q - t * 0.42 + S(u * 0.33 + v * 0.5) * 0.09, Y = Math.round(oy + fall * t + v); if (Y < st.frame.oy) L.px(ox + i * d, Y, Q[hot > 0.56 ? 5 : hot > 0.34 ? 4 : hot > 0.14 ? 3 : q > 0.9 || hot < -0.16 ? 1 : 2]); } } };
const hang = (i, o = {}) => ({ h: 15 + [0, 0.5, 0.8, 0.3][i % 4], w: i, nod: [0, 1, 2, 1][i % 4], ...o });
// its head back, its cheeks filling; hot: the fiery one
const fill = (i, hot, o = {}) => ({ h: 15.4 + i * 0.3, x: hot ? -i : i, w: i * 2, nod: (hot ? -1 : 1) * (8 + i * 4), pf: hot ? [0.4 + i * 0.3, 0] : [0, 0.4 + i * 0.3], fl: hot ? 1.1 + i * 0.13 : 0.7 - i * 0.1, ic: hot ? 0.8 : 1.1, [hot ? 'jf' : 'ji']: 0.16 + i * 0.05, gl: 1, [hot ? 'ef' : 'ei']: 2, [hot ? 'ei' : 'ef']: 0, ...o });
const out = (hot, o = {}) => ({ h: 14.4, x: hot ? 3 : -3, w: 3, nod: hot ? 10 : -10, [hot ? 'jf' : 'ji']: 1, gl: 2, [hot ? 'ef' : 'ei']: 2, [hot ? 'ei' : 'ef']: 0, fl: hot ? 0.8 : 0.7, ...o });
const spin = (i, o = {}) => { const a = i * 45, k = Math.abs(C0(a / 57.3)); return { h: 14, yw: a, w: i, jf: 0.9, ji: 0.9, gl: 2, ef: 2, ei: 2, fl: 0.7, lk: 0.5, ic: 0.7, jets: [[-1, 33 * k, 5], [1, 33 * k, 5]].filter((q) => q[1] > 8), ...o }; };
const giddy = (i, o = {}) => ({ h: 12 + [0, 0.5, 0.3, -0.2][i], yw: [-14, 0, 14, 0][i], roll: [-10, 0, 10, 0][i], nod: [6, 10, 4, -2][i], jf: 0.3, ji: 0.3, ef: 0, ei: 0, fl: 0.4, ic: 0.8, w: i, ...o });
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3].map((i) => [7, hang(i)]) },
  walk: { loop: true, keys: [0, 1, 2, 3].map((i) => [5, hang(i, { lk: -0.5 })]) },
  breathf: { tell: [1, 'glint', 26, [6, -24, 8, 8]], sfx: { 0: 'candle', 4: 'cast' }, ev: { 4: 'fire' }, pt: { 4: [15, -11] }, keys: [[6, fill(0, true)], [9, fill(1, true)], [9, fill(2, true)], [8, fill(3, true)], [6, out(true, { bits: [[14, 9, 3, 'f'], [15, 13, 2, 'f']] })], [10, out(true, { x: 1, jf: 0.5, gl: 1, nod: 4 })]] },
  breathi: { tell: [1, 'glint', 26, [-14, -24, 8, 8]], sfx: { 0: 'glint', 4: 'shot' }, ev: { 4: 'ice' }, pt: { 4: [-15, -11] }, keys: [[6, fill(0, false)], [9, fill(1, false)], [9, fill(2, false)], [8, fill(3, false)], [6, out(false, { bits: [[-17, 9, 3, 'i'], [-17, 13, 2, 'i']] })], [10, out(false, { x: -1, ji: 0.5, gl: 1, nod: -4 })]] },
  // round it comes, and the other of them has its say
  turn: { sfx: { 0: 'swing' }, keys: [1, 2, 3, 4, 5].map((i) => [4, hang(i, { yw: i * 30, lk: -0.1, nod: 0 })]) },
  // new: wound up the wrong way round, both mouths wide and lit; and it spins with fire out of the one and frost out of the other
  wind: { tell: [0, 'heavy', 36, [-10, -36, 20, 10]], sfx: { 0: 'creak', 1: 'candle', 3: 'rise' }, keys: [0, 1, 2, 3].map((i) => [i ? 10 : 6, { h: 14 - i * 0.2, yw: -16 - i * 10, w: i * 2, nod: 0, roll: (i & 1 ? 2 : -2), jf: 0.4 + i * 0.16, ji: 0.4 + i * 0.16, gl: i > 1 ? 2 : 1, ef: 2, ei: 2, fl: 1 + (i & 1) * 0.16, ic: 1.1, lk: -0.3, jets: [[-1, 5 + i * 3, 1.6 + i * 0.4], [1, 5 + i * 3, 1.6 + i * 0.4]] }]) },
  whirl: { loop: true, sfx: { 0: 'swing' }, hit: { 0: [-41, -16, 82, 13], 1: [-32, -16, 64, 13], 2: [-12, -18, 24, 15], 3: [-32, -16, 64, 13], 4: [-41, -16, 82, 13], 5: [-32, -16, 64, 13], 6: [-12, -18, 24, 15], 7: [-32, -16, 64, 13] }, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [3, spin(i)]) },
  spent: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [8, giddy(i)]) },
  guard: { sfx: { 0: 'glint', 1: 'clank' }, keys: [[4, hang(0, { sh: 0.5, ef: 0 })], [14, hang(1, { sh: 1, ef: 0, fl: 0.6 })], [14, hang(0, { sh: 1, ef: 0, fl: 0.6 })], [4, hang(1, { sh: 0.5 })]] },
  jolt: { sfx: { 0: 'glint' }, keys: [[4, hang(0, { x: -4, nod: -10, sh: 1, ck: 1, ef: 0, fl: 0.8, bits: [[14, 20, 2, 'i'], [16, 8, 2, 'i']] })], [5, hang(1, { x: -2, sh: 1, ck: 1, ef: 0, bits: [[17, 14, 2, 'i'], [15, 2, 2, 'i']] })], [4, hang(1)]] },
  hurt: { sfx: { 0: 'clank' }, keys: [[4, hang(0, { x: -3, h: 16, nod: -20, roll: -10, yw: 20, jf: 0.7, ji: 0.5, ef: 0, ei: 2, fl: 0.5, lk: 0.6 })], [7, hang(1, { x: -1, nod: 8, yw: -8, jf: 0.3, ef: 0, ei: 0, fl: 0.8 })]] },
  // the band gives: the two of them come apart, and fall each its own way; and see one another, for the first time
  death: { sfx: { 0: 'grind', 1: 'clang', 2: 'slam' }, keys: [[6, hang(0, { h: 17, nod: -6, jf: 0.8, ji: 0.8, ef: 2, ei: 2, fl: 1.1, crk: 1 })], [6, { h: 15, jf: 0.8, ji: 0.8, ef: 2, ei: 2, fl: 0.8, crk: 1, ap: [{ x: 3.4, h: 15, nod: 16 }, { x: -3.4, h: 15, nod: -16 }] }], [5, { lies: 1, jf: 0.6, ji: 0.6, ef: 1, ei: 1, fl: 0.4, ic: 0.4, crk: 1, ap: [{ x: 11, h: 4, yw: 0, nod: -62 }, { x: -11, h: 4, yw: 0, nod: 62 }], bits: [[-24, 1, 3, 'i'], [22, 1, 2, 'a']] }],
    [14, { lies: 1, jf: 0.3, ji: 0.3, ef: 1, ei: 1, fl: 0.2, ic: 0.2, crk: 1, ap: [{ x: 12, h: 1.6, yw: 0, nod: -84 }, { x: -12, h: 1.6, yw: 0, nod: 84 }], pud: [-24, 24], bits: [[-26, 0, 3, 'i'], [24, 0, 3, 'a']] }], [34, { lies: 1, jf: 0.2, ji: 0.2, ef: 0, ei: 0, fl: 0, ash: 1, ic: 0, crk: 1, ap: [{ x: 12, h: 1.6, yw: 0, nod: -84 }, { x: -12, h: 1.6, yw: 0, nod: 84 }], pud: [-30, 34], bits: [[-26, 0, 3, 'i'], [24, 0, 3, 'a']] }]] },
};
const at0 = (n, j) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: n, j }); return { L: st.frame.img, o: st.P([0, -40]).map(Math.round) }; };
// what they breathe, sixteen ways round: a ball of fire with its tail streaming, two shapes of it; and a splinter of ice
const ball9 = (i) => { const { L, o } = at0('fire', i), a = ((i >> 1) / 16) * TAU, u = [C0(a), S(a)], f = (i & 1) * 2.6; for (let y = -20; y <= 20; y++) for (let x = -20; x <= 20; x++) {
  const t = -(x * u[0] + y * u[1]), v = -x * u[1] + y * u[0] - (t > 0 ? S(t * 0.55 + f) * 1.1 * Math.min(1, t / 6) : 0), w = t < 0 ? Math.sqrt(Math.max(0, 4.9 ** 2 - t * t)) : 4.9 * (1 - t / 15.5) ** 0.8, q = Math.abs(v) / (w || 1); if (t > 15 || w < 0.5 || q > 1) continue;
  const h = (1 - q) * 1.2 + 0.5 - Math.max(0, t) * 0.085; L.px(o[0] + x, o[1] + y, FL[h > 1 ? 5 : h > 0.66 ? 4 : h > 0.24 ? 3 : h > -0.24 ? 2 : 1]); }
  L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
const shard = (i) => { const { L, o } = at0('shard', i), a = (i / 16) * TAU, u = [C0(a), S(a)]; for (let y = -10; y <= 10; y++) for (let x = -10; x <= 10; x++) { const t = x * u[0] + y * u[1], v = -x * u[1] + y * u[0], w = t > 0 ? 2.6 * (1 - t / 8) : 2.6 * (1 + t / 6.4); if (Math.abs(v) <= w) L.px(o[0] + x, o[1] + y, IC[(u[0] >= 0 ? v : -v) < -0.4 ? 6 : Math.abs(v) < 0.7 ? 5 : 3]); } L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { fire: Array.from({ length: 32 }, (_, i) => ball9(i)), shard: Array.from({ length: 16 }, (_, i) => shard(i)) } });
void [ball, cut, jet];
