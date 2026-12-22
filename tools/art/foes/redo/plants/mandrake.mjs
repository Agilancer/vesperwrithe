// The Mandrake: a fat forked root with a face, legs and arms of its own and a shock of long wavy leaves for hair, purple
// flowers in it. Buried it is only a tuft of leaves on a little heap of earth, and now and then two eyes look out under it.
import { clip, Img } from '../_kit.mjs';
import { Z, PAL, lump, blade, canes, stroke, mk, put, tone, sin, cos, PI, RAD, R, floor, ceil, sqrt, clamp, lerp, LIGHT, INK, spline } from './_plants.mjs';
export const K = { w: 8, h: 32 };
const RT = Z.root, LF = Z.leaf, V = Z.violet, E = PAL.ENV.earth, FAR = RT.map((_, i) => RT[Math.max(0, i - 1)]);
const FP = { k: INK, c: RT[1], d: RT[2], e: RT[3], f: RT[4], g: RT[5], h: RT[6], m: Z.petal[1], n: Z.petal[2] };
const FACE = {
  // put out: two plain black eyes under pale brows, its mouth turned down
  sour: mk([6, 4], `
    .hhg.....ghh.
    ...ggg.ggg...
    .kkk.....kkk.
    .kkkk...kkkk.
    .kkk..g..kkk.
    .....hge.....
    .............
    ....ddddd....
    ...ckkkkkc...
    ...c.ggg.c...`, FP),
  mutter: mk([6, 4], `
    .hhg.....ghh.
    ...ggg.ggg...
    .kkk.....kkk.
    .kkkk...kkkk.
    .kkk..g..kkk.
    .....hge.....
    .....ddd.....
    ....ckkkc....
    ....ckkkc....
    .....ggg.....`, FP),
  // the same two, turned toward him: the far eye close in to the edge, and narrow
  sourT: mk([5, 4], `
    .hhg....gh.
    ...ggg.gg..
    ..kk....kk.
    .kkk....kk.
    .kkk.g..kk.
    ....hge....
    ...........
    ...ddddd...
    ..ckkkkkc..
    ..c.ggg.c..`, FP),
  mutterT: mk([5, 4], `
    .hhg....gh.
    ...ggg.gg..
    ..kk....kk.
    .kkk....kk.
    .kkk.g..kk.
    ....hge....
    ....ddd....
    ...ckkkc...
    ...ckkkc...
    ....ggg....`, FP),
  // filling its chest: eyes screwed up, cheeks round, the mouth a tight ring
  full: mk([6, 4], `
    d..........d.
    gdd......ddg.
    .hgdd..ddgh..
    .kkkkddkkkkk.
    ..dd..e..dd..
    .hh..egd..hh.
    .gg.dkkkd.gg.
    .dd.ckkkc.dd.
    ....dkkkd....
    .....ggg.....`, FP),
  shout: mk([6, 5], `
    hhg.......ghh
    ..hgg...ggh..
    .kk.......kk.
    ..kkk...kkk..
    ....k.g.k....
    .....hge.....
    ....ggggg....
    ...ckkkkkc...
    ..ckkkkkkkc..
    ..ckmmnmmkc..
    ..ckmnnnmkc..
    ..ckknnnkkc..
    ...ckkkkkc...
    ....ddddd....`, FP),
  // struck, or caught out: eyes shut tight / eyes round, the mouth a wavering line
  ow: mk([6, 4], `
    .gg.......gg.
    ...gg...gg...
    .kk.......kk.
    ...kk...kk...
    .kk...g...kk.
    .....hge.....
    ....ddddd....
    ...ckkckkc...
    ...ckcckkc...
    ....ggggg....`, FP),
  caught: mk([6, 5], `
    ..hh.....hh..
    .g..g...g..g.
    .............
    .kkk.....kkk.
    .kkkk...kkkk.
    .kkkk...kkkk.
    .kkk..g..kkk.
    .....hge.....
    ....kk.kk....
    ...kc.k.ck...
    ....ggggg....`, FP),
};
const FLOWER = mk([3, 2], `
  .wu.wv.
  wwuvwuv
  .uvyyvt
  .vuyvut
  ..vt.t.`, { w: V[6], u: V[5], v: V[4], t: V[3], y: Z.spore[5] });
// a turned shape: prof [[y up from its foot, half-width], ...] (px), its middle bent by mx(y); lit as a round body, ringed with age
function turned(L, foot, prof, mx, Rp, o = {}) {
  const P = spline(prof, 6), half = (h) => { for (let i = 0; i + 1 < P.length; i++) if (h <= P[i + 1][0]) return lerp(P[i][1], P[i + 1][1], (h - P[i][0]) / (P[i + 1][0] - P[i][0] || 1)); return 0; }, H = P.at(-1)[0];
  for (let h = 0; h <= H; h++) { const w = half(h), s = (half(Math.min(H, h + 1.5)) - half(Math.max(0, h - 1.5))) / 3, c = foot[0] + mx(h); for (let x = ceil(c - w); x <= c + w; x++) { const u = (x - c) / (w + 0.2), z = sqrt(Math.max(0, 1 - u * u)), ny = clamp(s, -0.8, 0.8); let i = floor(clamp((u * LIGHT[0] + ny * LIGHT[1] * 0.45 + z * LIGHT[2] + 0.25) / 1.2, 0, 0.99) * Rp.length); const m = o.mark ? o.mark(u, h, w) : 0; L.px(x, R(foot[1] - h), Rp[clamp(i + m, o.lo ?? 1, Rp.length - 1)]); } }
}
// its hair: [degrees from upright (+ forward), length, half-width, tone, how far the end droops]
const TOP = { back: [[-72, 11, 2.8, 2, 4], [70, 11, 2.8, 2, 4], [-40, 14, 3, 2.2, 1], [38, 14, 3, 2, 1], [-4, 15, 3.2, 2.6, 0]], front: [[-100, 9, 2.6, 3, 4], [98, 9, 2.6, 3.4, 4], [-58, 11.5, 3, 3.4, 3], [60, 11, 3, 4, 3], [-24, 12.5, 3.2, 3.8, 0.6], [22, 12, 3.2, 4.4, 0.6]] };
const LOW = { back: [[-66, 11, 2.8, 1.8, 2], [64, 11, 2.8, 1.8, 2], [-24, 11, 3, 2.2, 0], [26, 11, 3, 2.2, 0]], front: [[-98, 12, 2.6, 3, -1], [96, 12, 2.6, 3.4, -1], [-52, 11, 3, 3.6, 2], [54, 11, 3, 4, 2], [-8, 9, 3, 4.2, 0]] };
// blown straight back by its own scream: nothing hangs before its face
const BLOWN = [[-118, 12, 2.6, 3, 1], [-88, 14, 3, 3.4, 0], [-62, 14, 3, 3.8, -1], [-38, 13.5, 3.2, 3.8, -1], [-14, 12, 3.2, 4.2, 0], [12, 9, 3, 4.4, 0]];
function leaves(L, c, list, p, k) { list.forEach(([a, l, w, t, dr], i) => { const g = (p.gust || 0) + (p.sway || 0) * sin((p.ph || 0) + i * 1.1), b = a * (p.spread ?? 1) + g, n = l * (p.long ?? 1), m = [c[0] + sin((b * 0.8) * RAD) * n * 0.55, c[1] - cos((b * 0.8) * RAD) * n * 0.55], e = [c[0] + sin((b + g * 0.6) * RAD) * n, c[1] - cos((b + g * 0.6) * RAD) * n + dr * (p.droop ?? 1)]; blade(L, [c, m, e], w, { R: LF, base: t, split: 0.9, rib: 1.5, at: 0.46, wave: [1, 2], seed: i * 1.7 }); }); }
// the earth it stands in: a low heap, its front half over the feet
function heap(L, g, w, h, front) { for (let y = 0; y <= h; y++) { const half = w * sqrt(1 - (y / (h + 1)) ** 2); for (let x = R(-half); x <= half; x++) { const n = ((x * 5 + y * 3) % 11 + 11) % 11; if (front && y > h * 0.55 + (n % 3 === 0 ? 1 : 0)) continue; L.px(R(g[0] + x), R(g[1] - y), E[clamp(R(1.6 + (x / w) * 0.9 + y * 0.7 - (n < 3 ? 1 : 0)), 1, 5)]); } } }
// its hair pulled down over it by the hem, k 0..1: seven long leaves from the crown to the knee, the middle ones in front
function hat(st, c, k, sway) { for (const [x, b, w] of [[-1, 2, 3.4], [1, 2.6, 3.4], [-0.66, 3, 3.6], [0.68, 3.6, 3.6], [-0.3, 3.8, 3.7], [0.36, 4.4, 3.7], [0.02, 4, 3.9]]) st.part((L) => blade(L, [[c[0] + x * 1.6, c[1] - 1], [c[0] + x * 9, c[1] + lerp(-6, 3.4, k)], [c[0] + x * 11.6 + sway * 0.4, c[1] + lerp(-5, 13, k)], [c[0] + x * 11 + sway, c[1] + lerp(-3, 22 - Math.abs(x) * 2, k)]], w, { R: LF, base: b, split: 0.92, rib: 1.5, at: 0.5, wave: [0.8, 2], seed: x * 5 }), { sep: LF[1] }); }
const EC = [E[2], E[4], RT[2], RT[3], RT[4]];
// p: { dx, dy (the trunk off the hips), lean px at the crown, arms: [[elbow, hand] x2] from its own middle, legs: [[knee, foot] x2], face, top: hair pose, hat 0..1, grip, clod: [x, y] }
export function paint(st, p) {
  const g = st.P([0, 0]), hip = st.P([p.dx || 0, -9.4 - (p.dy || 0)]), lean = p.lean || 0, H = 25 + (p.tall || 0), mx = (h) => lean * (h / H) + 0.7 * sin(h * 0.28 + 0.6), fat = p.fat || 0;
  const J = (q) => [hip[0] + q[0], hip[1] - q[1]], crown = J([mx(H) + 0.4, H - 0.5]), finger = (L, h, d, Rp) => { for (const k of [-34, 4, 40]) stroke(L, [h, [h[0] + sin((d + k) * RAD) * 3.4, h[1] - cos((d + k) * RAD) * 3.4]], (t) => Rp[t > 0.6 ? 3 : 4]); };
  const arm = (L, q, s, Rp) => { if (!q) return; const [e, h, d] = q; const S = J([mx(9) + s * 6.6, 9]), En = J(e), Hn = J(h); finger(L, Hn, d, Rp); canes(L, [{ pts: spline([S, En, Hn]).map(([x, y]) => [x, y, 0]), w: (t) => lerp(1.7, 1.1, t), R: Rp, mark: (q) => (q > 7 && q < 8 ? -1 : 0) }]); };
  const leg = (L, [k, f], s, Rp) => { const S = [hip[0] + s * 3, hip[1] + 0.5 - 2], Kn = st.P(k), Fn = st.P(f); for (const [x, y] of [[-3.2, 0.6], [3.6, 0.6], [1.2, 1]]) stroke(L, [Fn, [Fn[0] + x, Math.min(g[1] - 0.6, Fn[1] + y)]], Rp[3]); canes(L, [{ pts: spline([S, Kn, Fn]).map(([x, y]) => [x, y, 0]), w: (t) => lerp(3.4, 1.6, t), R: Rp }]); };
  st.part((L) => heap(L, g, 13, 2.4, false)); st.part((L) => leaves(L, crown, p.top?.blown ? TOP.back.filter(([a]) => a < 20) : TOP.back, p.top || {}));
  st.part((L) => arm(L, p.arms?.[1], 1, p.near ? RT : FAR), { sep: RT[0] }); if (p.legs) { st.part((L) => leg(L, p.legs[1], 1, FAR)); st.part((L) => leg(L, p.legs[0], -1, RT), { sep: RT[0] }); }
  // the trunk: narrow at the crown, broad in the cheek, waisted, and full again where it forks
  const prof = [[-1.6, 2.4], [0, 4.8], [3.5, 6.8], [8, 8 + fat * 0.6], [13, 8.4 + fat], [18, 7.8 + fat * 0.6], [22.5, 6.4], [H - 0.4, 3.8], [H + 0.6, 1.4]];
  const RING = [[1.8, -0.5, 0.3], [4.6, 0.2, 0.9], [21.4, -0.95, -0.3], [H - 2.2, 0.1, 0.8]];
  st.part((L) => turned(L, J([0, 0]), prof, mx, RT, { mark: (u, h) => { for (const [y, a, b] of RING) if (u > a && u < b) { const d = h - y - u * u * 1.2; if (Math.abs(d) < 0.5) return -2; } return 0; } }), { sep: RT[1] });
  // hair roots down its sides
  st.part((L) => { for (const [x, y, s, n] of [[-6.4, 3.6, -1, 3], [6.2, 2.6, 1, 3]]) { const A = J([x + mx(y), y]); stroke(L, [A, [A[0] + s * n * 0.6, A[1] + 0.4], [A[0] + s * n, A[1] + 2.4]], RT[2]); } });
  st.part((L) => put(L, FACE[p.face || 'sour'], J([mx(14) + 1.4 + (p.turn || 0), p.look ?? 14])));
  st.part((L) => arm(L, p.arms?.[0], -1, RT), { sep: RT[1] }); if (p.hands) st.part((L) => arm(L, p.arms?.[1], 1, RT), { sep: RT[1] });
  const hair = () => { if (p.hat) hat(st, crown, p.hat, p.sway || 0); else st.part((L) => leaves(L, crown, p.top?.blown ? BLOWN : TOP.front, p.top || {}), { sep: LF[0] }); };
  hair(); if (p.over) for (const s of [0, 1]) st.part((L) => arm(L, p.arms[s], s ? 1 : -1, RT), { sep: RT[1] });
  if (p.grip) for (const s of [-1, 1]) st.part((L) => { const [x, y] = J([s * 9.6 + (s > 0 ? 1 : 0), 6.4]); canes(L, [{ pts: [[x + s * 2, y + 3, 0], [x + s * 1.4, y, 0], [x - s * 0.6, y - 1.6, 0]], w: 1.3, R: RT }]); finger(L, [x - s * 0.6, y - 1], s * -50, RT); }, { sep: RT[0] });
  if (p.clod) st.part((L) => { const [x, y] = J(p.clod); lump(L, x, y, 6.6, p.clodA || 0, EC, LF); }, { sep: E[0] });
  st.part((L) => { for (const [x, y] of [[-4.6, 3], [1.6, 5.4], [6, 2]]) put(L, FLOWER, [crown[0] + x + (p.top?.gust || 0) * 0.08 - (p.top?.blown ? 4 : 0), crown[1] - y - (p.top?.blown ? 1 : 0)]); });
  st.part((L) => heap(L, g, 13, 2, true));
  if (p.hit) st.hit(...p.hit);
  return st.done({ body: [(p.dx || 0) - 8, -32, 16, 32]  });
}
// in the earth: only its hair, and whatever of its brow has come up (peep 0..1)
export function low(st, p) {
  const g = st.P([p.dx || 0, 0]), u = (p.peep || 0) * 6, c = [g[0], g[1] - 3 - u];
  st.part((L) => heap(L, g, 13, 3, false)); st.part((L) => leaves(L, c, LOW.back, p));
  if (u > 1) { st.part((L) => turned(L, [g[0], g[1]], [[0, 7], [u * 0.6, 6.6], [u + 1.4, 3.6], [u + 2, 1.4]], () => 0, RT), { sep: RT[0] }); if (u > 3.5) st.part((L) => { for (const x of [-2, 4]) { L.rect(R(g[0] + x), R(g[1] - u + 0.2), 3, 2, INK); L.rect(R(g[0] + x), R(g[1] - u - 0.8), 3, 1, RT[5]); } }); }
  st.part((L) => leaves(L, c, LOW.front, p), { sep: LF[0] });
  st.part((L) => { for (const [x, y] of [[-4.4, 4.6], [3, 6], [7.4, 3]]) put(L, FLOWER, [c[0] + x, c[1] - y]); });
  st.part((L) => heap(L, g, 13, 2, true));
  return st.done({ body: [-9, -20, 18, 20] });
}
const LEGS = [[[-4.2, -5.6], [-5.4, -1.8]], [[4.2, -5.6], [5.8, -1.8]]];
const wait = (st, f) => low(st, { ph: f.a, sway: 4, peep: [0, 0, 0, 0, 0.4, 0.9, 0.9, 0.3][f.j] });
const stand = (st, f) => { const b = sin(f.a); return paint(st, { legs: LEGS, dy: R(0.5 + 0.5 * b) - 1, lean: 0.8 * sin(f.a - 0.8), face: f.j % 4 > 1 ? 'mutterT' : 'sourT', arms: [[[-9.8, 5.4 + b], [-10.4, -0.6 + b], 186], [[9.6, 5.4 - b], [11, -0.2 - b], 172]], top: { ph: f.a - 1, sway: 4 } }); };
// it hauls a breath in: hands to its cheeks, chest full, eyes screwed shut, the hair sucked flat back
const FULL = { legs: [[[-5, -5.4], [-6.4, -1.8]], [[5, -5.4], [6.6, -1.8]]], face: 'full', hands: true, fat: 1, lean: -2.4, tall: 1, dy: 2, turn: 0.4, arms: [[[-18, 12.4], [-11.6, 18.4], 40], [[16.6, 12.4], [9.6, 18.4], -40]], top: { gust: -24, spread: 0.8, droop: 1.6 } };
const BR = [{ ...FULL }, { ...FULL, dy: 3, fat: 1.4 }];
const REST = [[[-9.8, 5.4], [-10.4, -0.6], 186], [[9.6, 5.4], [11, -0.2], 172]], FLUNG = [[[-12, 11], [-15.6, 16.4], -30], [[12, 11], [16, 16], 30]], DOWN = [[[-10, 5], [-12.4, 9.8], 0], [[10, 5], [12.6, 9.6], 0]];
// the scream itself: thrown forward, arms back, mouth as wide as its face, every leaf blown straight up and behind
const LOUD = { legs: FULL.legs, face: 'shout', lean: 3, turn: 0.6, fat: 0.4, arms: [[[-12, 5], [-16.4, 8.4], -60], [[11.6, 4], [15.4, 7.6], 50]], top: { blown: 1, gust: -4, long: 1.1 } };
const LOUD2 = { ...LOUD, dy: -1, lean: 3.6, top: { blown: 1, gust: 3, long: 1.14 } }, SPENT = { legs: LEGS, face: 'ow', lean: 2, dy: -2, arms: [[[-9, 4], [-9, -2], 184], [[9.4, 4], [10.6, -2], 174]], top: { gust: 10, droop: 1.8, spread: 1.1 } };
// up out of the earth, hand over hand: it is sunk in its heap by so many px
const sunk = (n, o) => ({ dy: -n, face: 'sour', arms: DOWN, top: { droop: 1.4 }, ...o });
const wake = (st, f) => (f.j ? paint(st, [0, sunk(15, { face: 'full', top: { gust: 6, spread: 1.1 } }), sunk(8, { face: 'full', arms: [[[-11.6, 5], [-12.4, -0.4], 180], [[11.6, 5], [12.8, -0.4], 180]], top: { droop: 2.6, spread: 1.06 } }), { legs: LEGS, dy: 3, tall: 1, face: 'full', arms: FLUNG, top: { long: 1.1, spread: 0.7, droop: 0 } }, BR[0], BR[1], LOUD, LOUD2, LOUD, LOUD2, SPENT][f.j]) : low(st, { peep: 1, sway: 10, ph: 1 }));
const shriek = (st, f) => paint(st, [{ ...FULL, lean: -1, fat: 0.4, dy: 0 }, BR[0], BR[1], LOUD, LOUD2, LOUD, LOUD2, SPENT][f.j]);
const sink = (st, f) => (f.j < 3 ? paint(st, [{ legs: LEGS, face: 'sourT', dy: -2, arms: FLUNG, top: { spread: 0.8, long: 1.05 } }, sunk(7, { face: 'sourT', arms: FLUNG, top: { spread: 0.7, long: 1.1, droop: 0 } }), sunk(18, { top: { spread: 0.8, long: 1.1, droop: 0 }, arms: null })][f.j]) : low(st, { peep: [0.9, 0.2][f.j - 3], sway: 8, ph: 2 }));
// THE CLOD: it stoops, digs both hands into the earth at its feet, hauls a lump of it up over its head and throws it
const HELD = { legs: [[[-5, -5.4], [-6.4, -1.8]], [[5, -5.4], [6.6, -1.8]]], face: 'sourT', arms: [[[-13.6, 17], [-8.6, 31], 30], [[13.6, 17], [8.6, 31], -30]], over: true, clod: [0.4, 38], top: { spread: 1.1, droop: 0.8, long: 0.86 } };
const clodder = (st, f) => paint(st, [{ legs: LEGS, dy: -3, lean: 4, face: 'sour', arms: [[[-9, 4], [-4, -3], 170], [[9.6, 3], [9, -4], 200]], hands: true, top: { gust: 16 } }, { legs: LEGS, dy: -4, lean: 6, face: 'full', arms: [[[-8, 3], [0, -3], 170], [[11, 2], [11.6, -3.4], 200]], hands: true, top: { gust: 22 } },
  { legs: LEGS, dy: -2, lean: 3, face: 'full', arms: [[[-9, 6], [0, 6.4], 90], [[12, 5], [13, 5.6], 0]], hands: true, clod: [8, 5.4], clodA: 0.7, top: { gust: 10 } }, { legs: [[[-6, -4.6], [-6.4, -1.8]], [[6, -4.6], [6.8, -1.8]]], dy: -3, lean: -3.4, face: 'full', turn: -1.6, arms: [[[-1, 0.6], [9.8, 8.2], 60], [[13, 5], [15.6, 9.4], -10]], hands: true, clod: [13, 16], clodA: 0.4, top: { gust: -10 } }, { ...HELD, dy: 1, lean: -1.4 }, { ...HELD, lean: -2.4, clod: [-1.2, 38] }, { ...HELD, dy: -1, lean: -2.8, clod: [-2, 37.4] },
  { ...LOUD, face: 'mutter', lean: 5, arms: [[[-7, 16], [2, 21], 60], [[13, 15], [18, 12], 90]], hands: true, top: { gust: -18, long: 1.1 } }, { legs: LEGS, dy: -2, lean: 5, face: 'mutter', arms: [[[-9, 6], [-6, -1], 160], [[12, 7], [13, 0], 150]], top: { gust: 12, droop: 1.4 } }, { legs: LEGS, dy: -1, lean: 1, face: 'sourT', arms: REST, top: { gust: 4 } }][f.j]);
// THE HAT: it takes its own hair by the ends and pulls it down over itself to the knee, and stands there shivering
const hide = (st, f) => paint(st, [{ legs: LEGS, face: 'caught', dy: 1, arms: [[[-12.4, 15], [-9, 23], 10], [[12.4, 15], [9.6, 23], -10]], hands: true, top: { spread: 1.2, droop: 1.4 } }, { legs: LEGS, dy: -1, face: 'ow', arms: REST, hat: 0.5, grip: 1 }, { legs: LEGS, dy: -3, arms: REST, hat: 1, grip: 1 }, { legs: LEGS, dy: -2, dx: 1, arms: REST, hat: 1, grip: 1, sway: 1.4 }, { legs: LEGS, dy: -3, arms: REST, hat: 1, grip: 1, sway: -1 }, { legs: LEGS, dy: -2, dx: -1, arms: REST, hat: 1, grip: 1, sway: -1.6 }][f.j]);
// and lets go: its hair stands up all ways, and it looks to see if you have gone
const peep = (st, f) => paint(st, [{ legs: LEGS, dy: 1, face: 'caught', arms: FLUNG, top: { spread: 1.3, long: 1.2, droop: -1 } }, { legs: LEGS, dy: -1, face: 'caught', turn: 1.4, arms: REST, top: { spread: 1.4, long: 1.08, gust: 8, droop: 0.4 } }, { legs: LEGS, dy: 0, face: 'caught', turn: -1.4, lean: -1, arms: REST, top: { spread: 1.4, long: 1.08, gust: -8, droop: 0.4 } }, { legs: LEGS, dy: -1, face: 'caught', turn: 1, arms: REST, top: { spread: 1.3, gust: 5, droop: 0.8 } }, { legs: LEGS, face: 'sour', arms: REST, top: { spread: 1.1 } }][f.j]);
const hurtLow = (st, f) => low(st, [{ dx: -2, gust: -34, peep: 0.7, spread: 1.1 }, { dx: 1, gust: 18, peep: 0.9 }, { gust: -6, peep: 0.6 }][f.j]);
const hurtUp = (st, f) => paint(st, [{ legs: LEGS, dx: -1, lean: -5, face: 'ow', arms: [[[-13, 12], [-15, 17], -40], [[8, 12], [13.6, 16.4], 40]], top: { gust: 30, long: 1.08 } }, { legs: LEGS, lean: -2, dy: -1, face: 'ow', arms: [[[-12, 7], [-13.4, 3], 200], [[11, 8], [13.6, 5], 140]], top: { gust: -14 } }, { legs: LEGS, lean: 1, face: 'ow', arms: REST, top: { gust: 6 } }][f.j]);
// dead: over on its back, its whole length on the ground: hair behind it, eyes shut, its two roots in the air and then not
const LAID = mk([4, 7], `
  ..g......
  .gk...d..
  .gk..dkc.
  .gk..dkc.
  ..g..dkc.
  .....dkc.
  ..g...d..
  .gk......
  .gk......
  .gk......
  ..g......`, FP);
function laid(st, p) {   // p: { up (px off the ground), foot (how high its feet are), hair droop }
  const u = p.up || 0, Q = (x, y) => { const q = st.P([x, -y - u]); return [q[0], q[1], 0]; }, hd = Q(-13, 6.4), droop = p.hair ?? 1;
  st.part((L) => { for (const [x, y, w, b] of [[-28, 9, 2.8, 2], [-27, 2, 2.8, 2.4], [-22, 14, 2.6, 2.2]]) blade(L, [hd, Q(lerp(-13, x, 0.55), y + 3 + (1 - droop) * 5), Q(x, Math.max(1.4 - u, y * (1.6 - droop * 0.6)))], w, { R: LF, base: b, split: 0.9, rib: 1.5, at: 0.46, wave: [1, 2], seed: y }); });
  st.part((L) => canes(L, [{ pts: spline([Q(8, 6), Q(15, 5 + p.foot), Q(20, 2.6 + p.foot * 1.6)]), w: (t) => lerp(3, 1.5, t), R: FAR }])); st.part((L) => canes(L, [{ pts: spline([Q(8, 4.6), Q(14, 3.4 + p.foot * 0.7), Q(18.6, 2 + p.foot)]), w: (t) => lerp(3.2, 1.5, t), R: RT }]), { sep: RT[0] });
  st.part((L) => { const n = 25, W = [3, 5, 6.2, 6.9, 7.2, 7.2, 7, 6.6, 5.8, 4.6, 3]; canes(L, [{ pts: Array.from({ length: n }, (_, i) => Q(lerp(-14, 10.6, i / (n - 1)), 7)), w: (t) => { const k = t * 10, i = Math.min(9, floor(k)); return lerp(W[i], W[i + 1], k - i); }, R: RT, mark: (q) => ((q > 3 && q < 4) || (q > 21 && q < 22) ? -1 : 0) }]); }, { sep: RT[1] });
  st.part((L) => put(L, LAID, Q(-2.6, 7.6)));
  st.part((L) => { const a = Q(3, 3.4), e = Q(5, 0.8), h = Q(10, 1 - u * 0.4); canes(L, [{ pts: spline([a, e, h]), w: (t) => lerp(1.7, 1.1, t), R: RT }]); for (const k of [-0.6, 0.4, 1.6]) stroke(L, [h, [h[0] + 3.2, h[1] - k]], RT[4]); }, { sep: RT[1] });
  st.part((L) => { for (const [x, y, w, b] of [[-26, 5.4, 2.8, 3.4], [-21, 1, 2.6, 3.8], [-18, 13, 2.6, 4]]) blade(L, [hd, Q(lerp(-13, x, 0.55), y + 3 + (1 - droop) * 5), Q(x, Math.max(1.4 - u, y * (1.6 - droop * 0.6)))], w, { R: LF, base: b, split: 0.9, rib: 1.5, at: 0.46, wave: [1, 2], seed: y }); });
  st.part((L) => { for (const [x, y] of [[-16, 10], [-18.6, 5]]) put(L, FLOWER, Q(x, y)); });
  return st.done({ body: [-14, -14, 26, 14] });
}
const death = (st, f) => (f.j < 2 ? paint(st, [{ legs: LEGS, lean: -5, dx: -1, face: 'ow', arms: FLUNG, top: { gust: 26, long: 1.08 } }, { legs: [[[-3, -6], [-2, -3]], [[6, -7], [9, -4]]], dx: -2, lean: -10, face: 'ow', arms: [[[-13, 14], [-14, 20], -20], [[9, 13], [13, 18], 30]], top: { gust: 16, long: 1.1 } }][f.j]) : laid(st, [{ up: 3, foot: 7, hair: 0.2 }, { up: 0, foot: 4, hair: 0.7 }, { up: 0, foot: 1, hair: 1 }, { up: 0, foot: 0, hair: 1 }, { up: 0, foot: 0, hair: 1 }][f.j - 2]));
// dead in the ground: it gets half out, and falls asleep there over the edge of its own hole
const deathLow = (st, f) => paint(st, [sunk(17, { face: 'ow', arms: FLUNG, top: { gust: -20 } }), sunk(12, { face: 'ow', arms: FLUNG, top: { spread: 0.8, long: 1.1, droop: 0 } }), sunk(14, { face: 'ow', lean: 3, arms: DOWN, top: { gust: 14, droop: 1.6 } }), sunk(16, { face: 'ow', lean: 5, arms: [[[-10, 12], [-14, 9.6], 220], [[11, 12], [16, 9.6], 140]], top: { gust: 26, droop: 2.4 } }), sunk(16, { face: 'ow', lean: 5.6, arms: [[[-10, 12], [-14, 9.4], 230], [[11, 12], [16, 9.4], 130]], top: { gust: 30, droop: 3, spread: 1.1 } }), sunk(16, { face: 'ow', lean: 5.6, arms: [[[-10, 12], [-14, 9.4], 230], [[11, 12], [16, 9.4], 130]], top: { gust: 30, droop: 3, spread: 1.1 } })][f.j]);
// ---- the scream as it goes out: a ring that breaks up as it widens, as far as it can hurt; and its clod
const wave = (i) => { const rx = [14, 27, 40, 52, 64, 73][i], ry = [11, 20, 29, 36, 43, 48][i], im = new Img(2 * rx + 8, 2 * ry + 8), cx = rx + 4, cy = ry + 4, w = [3, 3, 2.6, 2.2, 1.8, 1.2][i], gap = [0, 0.1, 0.24, 0.36, 0.5, 0.64][i];
  for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = Math.hypot(u, v), a = Math.atan2(v, u), e = (1 - d) * Math.min(rx, ry), seg = ((a / (2 * PI)) * 14 + 14 + i * 0.35) % 1; if (e < 0 || e > w || seg < gap) continue; im.px(x, y, e < 1 ? V[6] : e < 2 ? V[5] : V[4]); } return { img: im, ox: cx, oy: cy }; };
const clod = (i) => { const im = new Img(25, 25); lump(im, 12, 12, 6.6, (i * PI) / 4, EC, LF); im.outline(INK); return { img: im, ox: 12, oy: 12 }; };
const crumb = (i) => { const im = new Img(41, 29); [[-7, -2, 3.2, 1.3], [5, -5, 3.6, 1], [-2, -8, 2.4, 1.2], [9, 0, 2.6, 1.5], [1, 0, 3.4, 0.6], [-11, 1, 1.8, 1.4]].forEach(([x, y, r0, f], j) => { const q = [0.7, 1.2, 1.6][i], r = r0 * [1, 0.86, 0.66][i], X = 20 + x * q * f, Y = 17 + y * q + i * i * 1.6; for (let yy = -4; yy <= 4; yy++) for (let xx = -4; xx <= 4; xx++) if (Math.hypot(xx, yy * 1.15) <= r) im.px(R(X + xx), R(Y + yy), EC[clamp(2 + (xx - yy > 1 ? 1 : 0) + (xx - yy > 3 ? 1 : 0) - (yy - xx > 1 ? 1 : 0), 0, 4)]); if (j === 1) for (let xx = -2; xx <= 2; xx++) im.px(R(X + xx), R(Y - r), LF[3]); }); im.outline(INK); return { img: im, ox: 20, oy: 16 }; };
export function bakeKind() {
  const c = (n, k, dur, fn, o) => clip(K, n, k, dur, fn, o);
  return { clips: {
    idle: c('idle', 8, [14, 10, 14, 10, 8, 10, 14, 8], wait, { loop: true }), upIdle: c('upIdle', 8, 6, stand, { loop: true }), sink: c('sink', 5, [5, 5, 5, 5, 5], sink),
    attack: c('attack', 11, [5, 7, 4, 4, 6, 7, 4, 4, 4, 4, 9], wake, { ev: { 6: 'scream' } }), shriek: c('shriek', 8, [6, 9, 9, 4, 4, 4, 4, 9], shriek, { ev: { 3: 'scream' } }),
    clod: c('clod', 10, [5, 6, 5, 4, 6, 6, 6, 4, 7, 8], clodder, { ev: { 7: 'throw' } }), hide: c('hide', 6, [4, 4, 9, 9, 9, 9], hide), peep: c('peep', 5, [5, 12, 12, 12, 8], peep),
    hurt: c('hurt', 3, [4, 5, 5], hurtLow), hurtUp: c('hurtUp', 3, [4, 5, 5], hurtUp), death: c('death', 7, [4, 5, 4, 4, 5, 6, 24], death), deathLow: c('deathLow', 6, [4, 5, 5, 5, 6, 24], deathLow),
  }, shots: { wave: [0, 1, 2, 3, 4, 5].map(wave), clod: Array.from({ length: 8 }, (_, i) => clod(i)), crumb: [0, 1, 2].map(crumb) } };
}
