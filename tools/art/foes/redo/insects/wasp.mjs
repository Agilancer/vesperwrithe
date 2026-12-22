// The Spire Wasp of the Gallowswood: as long as his forearm, side-on, black and gold. A wedge of a head with a long eye, a
// high hard breast, a waist like a wire, and behind it a long belly in bands that hangs, swings, and can be brought
// right round under it with the sting at the front. Clear wings, narrow as blades; jointed legs that trail.
import { clip, R } from '../_kit.mjs';
import { Z, mk, stamp, sac, round, line, curveAt, tone, INK } from './_bugs.mjs';
export const K = { w: 7, h: 18 };
const G = Z.wasp, B = Z.sting, W = Z.wingGlass, E = Z.ember;
const P = { a: G[0], b: G[1], c: G[2], d: G[3], e: G[4], f: G[5], k: B[0], l: B[1], m: B[2], n: B[3], o: Z.moth[2], r: E[1], s: E[2], t: E[3], w: E[5] };
const HEAD = {
  level: mk([2, 5], `
    ..mnno...
    .mnnkkfe.
    mnnkksrfe
    mnkkstsfe
    mnkksrkfd
    lmkkrkked
    .lmkkeedn
    ..lmddn.n
    ....nn...`, P),
  // thrown back, jaws apart
  back: mk([3, 6], `
    ...mnnffe.
    ..mnkksrfe
    .mnkktsrfe
    mnnkksrkfd
    mnmkkrkke.
    lmmlkkeed.
    .llmdde.n.
    ..lldd.nn.
    ...ll.n...`, P),
  // the light gone out of the eye, the jaws hanging
  dead: mk([2, 4], `
    ..mnno...
    .mnnkkfe.
    mnnkkklfe
    mnkklkkfe
    lmkkkkked
    .lmkkeed.
    ..lmddnn.`, P),
  // chin down between its forelegs, looking at him from under its brow
  tell: mk([3, 4], `
    ..mnnoo..
    .mnnnnnfe.
    mnnnkkkkfe
    lmnkksttke
    lmkksrswke
    .lkkkrsked
    ..lmkkkedn
    ...lddednn
    ....dn.nn.`, P),
};
const BREAST = mk([6, 6], `
  ....noon....
  ..nnnmmnon..
  .nmmmmmmmnn.
  nmmlmmmlmmno
  eelmmmmmlmef
  dfemmlmmmefe
  lddllmmlleed
  .lldlllllddl
  .cddcllkcdc.
  ..ccckkkcc..
  ....kk.kk...`, P);
const wide = (t) => (t < 0.2 ? 0.9 : t < 0.3 ? 0.9 + (t - 0.2) * 30 : 4.3 * Math.sqrt(Math.max(0.03, 1 - (Math.max(0, t - 0.5) / 0.54) ** 2)) * (t < 0.5 ? 0.87 + (t - 0.3) * 0.65 : 1));   // a wire of a waist, a shoulder, a long taper
// a clear wing, long and narrow: a dark vein along its front, one down its middle, the glass between them flat, the light on
// its tip alone; o: { root, a (degrees, 90 straight up, 180 straight back), len, w }
function glass(st, L, o, far) {
  const r = (o.a * Math.PI) / 180, d = [Math.cos(r), -Math.sin(r)], m = [-d[1], d[0]], s = o.flip ? 1 : -1, C = far ? [W[0], W[0], W[1], W[1], W[2]] : [W[0], W[1], W[2], W[3], W[4]];
  for (let a = 0; a <= o.len; a += 0.3) {
    const t = a / o.len, up = o.w * 0.34 * Math.sin(Math.PI * Math.min(1, t * 0.98)) ** 0.6, dn = o.w * Math.sin(Math.PI * Math.min(1, t ** 1.7 * 0.97)) ** 0.8 * 0.95 + 0.4;
    for (let b = -up; b <= dn; b += 0.3) { const q = st.P([o.root[0] + d[0] * a + m[0] * b * s, o.root[1] + d[1] * a + m[1] * b * s]), e = b < -up + 1 || a < 1.4 ? 0 : t > 0.8 ? 4 : o.w > 2.6 && Math.abs(b - dn * 0.36) < 0.5 && t < 0.72 ? 1 : 2 + (t > 0.7 ? 1 : 0); L.px(R(q[0]), R(q[1]), C[e]); }
  }
}
// (wb: the belly given in the room's own space instead, from behind the waist)
// p: { at [x, y] its breast, tilt (nose up, degrees), belly [[x, y]..] from the waist (its own frame), wing, wing2 (degrees), legs 0 trailing .. 1 drawn up, head, sting: 1 lit }
function paint(st, p) {
  const O = p.at, floor = p.sink ? (P4) => P4.map(([x, y]) => [x, Math.min(-0.6, y)]) : (P4) => P4, r = ((p.tilt || 0) * Math.PI) / 180, q = (x, y) => [O[0] + x * Math.cos(r) + y * Math.sin(r), O[1] - x * Math.sin(r) + y * Math.cos(r)];
  const wings = (far) => { const k = far ? 1 : 0; if (p.sliver) return far ? st.part((L) => glass(st, L, { root: [O[0] - 9, -2], a: 181, len: 21, w: 0.9 }, true)) : st.part((L) => glass(st, L, { root: q(-2, -4.4), a: p.wing, len: 20.5 * p.wl, w: 3.1 }, false), { sep: B[0] }); st.part((L) => { glass(st, L, { root: q(-3 + k * 2, -4), a: p.wing2 + k * -9, len: 13.5 * (p.wl || 1), w: 2.5 }, far); glass(st, L, { root: q(k * 2, -5), a: p.wing + k * -12, len: 20.5 * (p.wl || 1), w: 3.1 }, far); }, { sep: far ? 0 : B[0] }); };
  wings(true);
  // jointed: thigh, shin with a gold knee, and the foot after it. Near: three; far: the hind one only, a step behind
  const SP = [[[-3, 4], [-7.6, 5], [-9.4, 9.4], [-12.4, 10]], [[0, 5], [-2, 7], [-3, 11], [-5, 11.4]], [[4, 5], [7.4, 6.4], [8.4, 10.4], [11, 11]]], IN = [[[-3, 3], [-6.4, 4.4], [-3.6, 5.4], [-6, 5.4]], [[0, 4], [-1.6, 5.4], [1, 5.4], [-1, 5.4]], [[4, 3], [6.4, 4.4], [4, 5.4], [6, 5.4]]], LEGS = p.folded ? IN : p.splay ? SP : [[[-3, 4], [-6, 7.4], [-9.6, 10.6], [-12.4, 11]], [[0, 5], [-1.6, 9], [-4.4, 12.2], [-6.6, 13]], [[4, 5], [4.6, 8.6], [2.4, 11.6], [1, 13]]], UP = [[[-3, 4], [-4, 7.4], [0, 8.8], [1.4, 11]], [[0, 5], [2, 9], [5.6, 8], [6.4, 11]], [[4, 5], [7.6, 7.6], [11, 5.4], [13, 7.4]]];
  const legs = (far) => (far ? [0, 1] : [0, 1, 2]).forEach((i) => { const u = p.legs || 0, k = far ? 3 : 0, P4 = LEGS[i].map(([x, y], n) => q(x + (UP[i][n][0] - x) * u + k + (p.sway || 0) * n * 0.3 * (far ? -1 : 1), y + (UP[i][n][1] - y) * u - (far ? 1 : 0))); st.part((L) => line(st, L, floor(P4), far ? [B[1], B[2], B[1]] : [B[3], G[4], G[2]])); });
  legs(true);
  const C = p.wb ? [q(-5, 0), ...p.wb] : p.belly.map(([x, y]) => q(x, y)).map(([x, y]) => [x, y + (p.by || 0)]), len = C.reduce((a, c, i) => (i ? a + Math.hypot(c[0] - C[i - 1][0], c[1] - C[i - 1][1]) : 0), 0), bands = Math.max(3.4, Math.min(5.2, len / 6.4)), tip = C.at(-1), pre = curveAt(C, 0.9), n = Math.hypot(tip[0] - pre[0], tip[1] - pre[1]) || 1, d = [(tip[0] - pre[0]) / n, (tip[1] - pre[1]) / n];
  st.part((L) => { line(st, L, [tip, [tip[0] + d[0] * 5, tip[1] + d[1] * 5]], p.sting ? E[4] : B[3]); if (p.sting) { const [x, y] = st.P([tip[0] + d[0] * 5, tip[1] + d[1] * 5]).map(R); for (const [i, j] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) L.px(x + i, y + j, i || j ? E[4] : E[5]); } });
  st.part((L) => sac(st, L, C, wide, (t, u, v) => {   // gold bands, narrower toward the sting, each with a dark notch in it
    if (t < 0.2) return G[t < 0.12 ? 3 : 4]; if (t < 0.27) return tone(B, v, 1, 3); const z = (t - 0.27) / 0.73, k = z * bands, f = k - Math.floor(k), gold = f > 0.34 + z * 0.06 && z < 0.93;
    return gold ? tone(G, v * 1.04 - (f < 0.46 + z * 0.06 ? 0.2 : 0), 2, 5) : tone(B, v, 0, 3);
  }), { sep: B[0] });
  st.part((L) => stamp(st, L, BREAST, q(0, 0)), { sep: B[0] });
  legs(false);
  st.part((L) => stamp(st, L, HEAD[p.head || 'level'], q(8, 0.5 + (p.nod || 0))), { sep: B[0] });
  const h = q(13, -4 + (p.nod || 0)), a = p.ant || 0;
  for (const k of [1, 0]) st.part((L) => line(st, L, [[h[0] - 1 + k, h[1] + 1], [h[0] + 1 + k * 2 - a * 4, h[1] - 5 + k], [h[0] + 3.4 + k * 2 - a * 10.4, h[1] - 6 + k * 2 + a]], [G[3], k ? G[2] : G[4]]));
  wings(false);
  if (p.hit) st.hit(...p.hit);
  return st.done({ body: [O[0] - 7, O[1] - 9, 14, 18], keep: (c) => c === E[5] || c === E[4] || c === E[3] || c === W[4] });
}
const HANG = [[-5, 0], [-8.8, -1.2], [-12.2, 0.6], [-16, 3.8], [-18.6, 7.8]];                    // the belly at rest, let down behind
// (one picture of the belly in all six keys, carried up and down whole, a pixel, a key behind the breast: its bands never crawl)
const hover = (st, f) => { const k = f.j % 2, lift = (j) => (j > 0 && j < 4 ? -1 : 0), y = lift(f.j); return paint(st, { at: [0, -27 + y], tilt: 6, wing: k ? 122 : 150, wing2: k ? 146 : 176, sway: Math.sin(f.a), belly: HANG, by: lift((f.j + 5) % 6) - y }); };
// the sting brought round: the belly swings down, under, and out in front of it, and stays there with its point on him;
// the wings laid flat back out of the way, the legs drawn up, the head down behind it
const ROUND = [[-5, 0], [-10, 1.4], [-11.4, 9.4], [-5, 16.6], [5.6, 15.6]];
const COIL = { at: [-2, -31], tilt: 14, belly: ROUND, legs: 1, wing: 164, wing2: 186, head: 'tell', nod: 1, ant: 1, sting: 1 };
// held for twenty-eight ticks: the belly comes round in the first nine, and from then on the sting is lit and does not leave him
const aim = (st, f) => paint(st, [
  { at: [-1, -28], tilt: 10, belly: [[-5, 0], [-9.4, 0.8], [-13, 5.6], [-14, 12], [-10.6, 17.6]], legs: 0.5, wing: 140, wing2: 164, ant: 0.5 },
  { ...COIL, wing: 156, wing2: 178, sting: 0 }, { ...COIL }, { ...COIL, wing: 156, wing2: 178, at: [-3, -31] }, { ...COIL, at: [-4, -31.5] }, { ...COIL, wing: 156, wing2: 178, at: [-5, -32], tilt: 18 }][f.j]);
// it goes in sting first, the whole of it laid out behind the point; the wings are two blades of light
const dart = (st, f) => { const k = f.j & 1, y = f.j >> 1; return paint(st, { at: [0, -28 - y], tilt: 4, wb: [[-11, -26], [-11.6, -18], [-5, -13.6], [8, -14]], legs: 0.9, wing: k ? 180 : 168, wing2: k ? 200 : 188, wl: 0.94, head: 'tell', nod: 1, ant: 1, sting: 1, hit: [[7, -14], [7, -14], 8] }); };
// it has gone by: it rears on its wings to stop, the belly swung out in front, and lets it down behind it again
const skid = (st, f) => paint(st, [{ at: [-2, -28], tilt: 38, belly: [[-5, 0], [-9, 4], [-8, 11], [-3, 17]], legs: 0.3, wing: 96, wing2: 120, ant: 0.2 }, { at: [-1, -27], tilt: 24, belly: [[-5, 0], [-9.4, 2.6], [-13, 8], [-15, 14.4]], legs: 0.1, wing: 138, wing2: 160, ant: 0 }, { at: [0, -27], tilt: 12, belly: [[-5, 0], [-8.4, 0.4], [-13, 3], [-17.4, 7.4]], wing: 118, wing2: 142 }][f.j]);
// THE PLUMB: over his head it stands on its own tail in the air, belly straight down, the lit sting at the foot of it
const down = (y, x = 0) => [[-8.4, y + 3.4], [-7, y + 9.6], [-3, y + 16], [x, y + 24]], HUNG = { at: [0, -36], tilt: 10, wb: down(-36), legs: 1, wing: 84, wing2: 64, head: 'tell', nod: 1, ant: 0.6, sting: 1 };
const plumb = (st, f) => paint(st, [{ at: [0, -30], tilt: 14, wb: [[-9, -30], [-12, -24], [-11, -17], [-8, -11]], legs: 0.4, wing: 118, wing2: 140, ant: 0.2 }, { ...HUNG, sting: 0, at: [0, -33], wb: down(-33, -2), wing: 104, wing2: 86 }, { ...HUNG }, { ...HUNG, wing: 104, wing2: 86, at: [0, -37], wb: down(-37) }, { ...HUNG, at: [0, -38], wb: down(-38) }, { ...HUNG, wing: 104, wing2: 86, at: [0, -39], wb: down(-39) }][f.j]);
const drop = (st, f) => paint(st, { ...HUNG, at: [0, -31], wb: down(-31, 0.4), wing: f.j ? 94 : 86, wing2: f.j ? 108 : 100, wl: 1.06, ant: 1, hit: [[0, -9], [0, -9], 7] });
// its sting is in the ground to the root: it heaves at it, wings and legs, and at the last it comes out all at once
const root = (x, y) => [[x - 8.6, y + 3], [x * 0.7 - 8, y + 9], [-4, Math.min(-9, y + 14)], [0, -3.4]], stand = (x, y, o) => ({ at: [x, y], wb: root(x, y), splay: 1, ant: 0, ...o });
const stuck = (st, f) => paint(st, [
  stand(-1, -20, { tilt: 0, wing: 150, wing2: 176, head: 'back', ant: -0.4 }), stand(0, -23, { tilt: 12, wing: 128, wing2: 150 }),
  stand(3, -26, { tilt: 26, wing: 96, wing2: 120, head: 'back' }), stand(-1, -22, { tilt: 6, wing: 140, wing2: 164, head: 'tell' }), stand(4, -26, { tilt: 30, wing: 92, wing2: 116, head: 'back' }), stand(-1, -22, { tilt: 4, wing: 144, wing2: 168, head: 'tell' }),
  { at: [3, -30], tilt: 34, wb: [[-6, -29], [-8, -22], [-5, -14], [-1, -8]], splay: 1, wing: 90, wing2: 112, head: 'back' }, { at: [0, -28], tilt: 18, belly: [[-5, 0], [-9.4, 0.8], [-14, 5], [-16, 11]], legs: 0.2, wing: 126, wing2: 150 }][f.j]);
// it hears the swing: a flick of the wings and it is up and back out of the way of it, body thrown over, legs flung ahead
const flit = (st, f) => paint(st, [{ at: [0, -25], tilt: -12, belly: [[-5, 0], [-8, -1], [-12.4, -1.4], [-17, 0]], legs: 0.4, wing: 70, wing2: 92, head: 'tell', nod: 1, ant: 0.6 }, { at: [-1, -30], tilt: 36, belly: [[-5, 0], [-9, 1], [-11, 6], [-9, 12]], splay: 1, wing: 160, wing2: 184, head: 'back', ant: -0.6 }, { at: [0, -30], tilt: 30, belly: [[-5, 0], [-9, 1], [-12, 5], [-12, 11]], splay: 1, wing: 104, wing2: 128, head: 'back', ant: -0.4 }, { at: [0, -28], tilt: 16, belly: [[-5, 0], [-8.6, 0.6], [-13, 3.4], [-17, 8]], wing: 130, wing2: 152 }][f.j]);
const hurt = (st, f) => paint(st, [{ at: [-3, -28], tilt: 44, belly: [[-5, 0], [-8, 3], [-6, 9], [1, 13]], splay: 1, wing: 78, wing2: 98, head: 'back', nod: -1, ant: -0.8 }, { at: [-4, -27], tilt: 34, belly: [[-5, 0], [-9, 3], [-10, 9], [-6, 14]], splay: 1, wing: 104, wing2: 126, head: 'back', ant: -0.4 }, { at: [-1, -27], tilt: 16, belly: [[-5, 0], [-8.4, 0.4], [-13, 3], [-17, 7.4]], wing: 132, wing2: 156 }][f.j]);
// down it comes, head first, the belly whipping after it and the wings dragged up behind
const fall = (st, f) => { const s = Math.sin(f.a), c = Math.cos(f.a); return paint(st, { at: [s, -12], tilt: -34 + s * 12, belly: [[-5, 0], [-9, -1 + s], [-13.4, -1 + s * 3], [-18, 1 + s * 5]], splay: 1, wing: 128 + c * 14, wing2: 148 + c * 10, head: 'dead', ant: 0.8 }); };
// it lands on its breast; the belly slaps down behind it, then the wings: the near one flat along its back and past its tail,
// the far one a sliver on the ground behind; the legs draw in under it, and it is still
const LIE = { at: [0, -8], tilt: 2, belly: [[-5, 0], [-9, -0.4], [-13.6, 2.4], [-20, 4]], splay: 1, sink: 1, head: 'dead', nod: 2, ant: 0.6 };
const FLAT = { at: [0, -6], tilt: 0, belly: [[-5, 0], [-9, 0], [-14, 1.2], [-19, 2]], folded: 1, sink: 1, head: 'dead', nod: 1.6, ant: 0.7, wing: 184, wl: 1.2, sliver: 1 };
const death = (st, f) => paint(st, [{ ...LIE, at: [0, -10], tilt: -22, belly: [[-5, 0], [-9, -2], [-13, -4], [-18, -4]], wing: 112, wing2: 134, ant: 0.8 }, { ...LIE, at: [0, -9], tilt: -8, belly: [[-5, 0], [-9, -1.4], [-13.4, -0.4], [-19, 1.4]], wing: 128, wing2: 148 },
  { ...LIE, at: [0, -7], belly: [[-5, 0], [-9, -0.6], [-13.6, 1], [-20, 0.8]], wing: 150, wing2: 166 }, { ...FLAT, wing: 172, legs: 0.5 }, { ...FLAT, wing: 185 }, { ...FLAT, wing: 180, ant: 0.8 }, { ...FLAT, ant: 0.8 }][f.j]);
export function bakeKind() {
  const c = (n, k, dur, fn, o) => clip(K, n, k, dur, fn, o);
  return { clips: {
    idle: c('idle', 6, 2, hover, { loop: true }), attack: c('attack', 6, [4, 5, 5, 5, 5, 4], aim), dart: c('dart', 4, 2, dart, { loop: true, live: [0, 1, 2, 3] }), skid: c('skid', 3, [4, 5, 5], skid),
    plumb: c('plumb', 6, [4, 5, 5, 5, 5, 4], plumb), drop: c('drop', 2, 2, drop, { loop: true, live: [0, 1] }), stuck: c('stuck', 8, [5, 7, 7, 6, 7, 6, 5, 6], stuck),
    flit: c('flit', 4, [2, 4, 4, 4], flit), hurt: c('hurt', 3, [3, 4, 4], hurt), fall: c('fall', 4, 3, fall, { loop: true }), death: c('death', 7, [3, 4, 4, 5, 6, 5, 22], death),
  }, shots: {} };
}
