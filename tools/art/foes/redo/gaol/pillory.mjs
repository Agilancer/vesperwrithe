// The Pilloried Wretch (the Gaol), remade from scratch. Pathos and menace: a filthy half-naked prisoner still locked
// by neck and wrists in a heavy oak board bound with iron, bent double under it, his back striped, his hair matted,
// rotten fruit dried on the oak and nails knocked into it. He faces right, soles on y = 0. The board is drawn in a
// frame of its own (it is what he rams and swings with, and what blows from the front break on); the broken chain
// off its foot, his hair and his rag are cloth the game hangs on him (src/foes/redo/pillory.js).
import { clip, joint, sculpt, smear, angOf, ikp, add, dir, mix, dim, grid, Img, R, hypot, hash, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 9, h: 42 };
const { FOES_GARRISON: G, FOES_DEAD: D, ENV } = PAL;
const SKIN = D.skin, RAGC = D.hemp, OAK = ENV.wood, IRON = ENV.iron, HAIR = G.black.slice(0, 6), RED = G.motley, MOSS = G.moss, DUSTC = [ENV.bark[3], ENV.bark[4], D.hemp[3]];
const SKIN_F = dim(SKIN, 2);
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// his head, out through the board (pivot: the nape, in the hole): matted hair, a gaunt face, one wide eye, the mouth open
const HEADS = [0, 1, 2].map((v) => grid(`
  .hhHhhHh...
  hhHhHhhhH..
  hHhh455hh..
  hhmmmmm5h..
  hH4m${['m', 'W', 'W'][v]}5545h.
  hh4555554h.
  .h345${v > 1 ? 'mm' : 'm5'}5.h.
  .hh34${v > 0 ? 'mm' : '45'}5.h.
  ..hh344....
  ...h.h.....`, { h: HAIR[1], H: HAIR[3], 3: SKIN[2], 4: SKIN[3], 5: SKIN[4], m: SKIN[0], W: SKIN[5] }));

function puff(L, q, r, seed, Rp) {
  for (let i = 0; i < 6; i++) { const u = hash(i, seed, 1) * 2 - 1, x = R(q[0] + u * r), y = R(q[1] - (1 - u * u) * r * 0.7 * (0.3 + hash(i, seed, 2))), s = 2 + ((hash(i, seed, 3) * 3) | 0); L.poly([[x - s, y], [x - s * 0.4, y - s], [x + s * 0.6, y - s * 0.8], [x + s, y]], Rp[1]); L.rect(x - (s >> 1), y - s, s, 1, Rp[2]); }
}
// the board in its frame (s along it, t through it, +t its face): oak, an iron strap at each end, nails, old fruit
function board(L, J) {
  // (three-quarter: its dark edge to the back, its broad face to him: three holes on the split between its halves,
  // a hinge at the foot of it and a hasp and lock at its head)
  const m = sculpt(L, J.pts([[-17, -3.4], [17, -3.4], [17, 7.4], [-17, 7.4]]), OAK, { bevel: 2, base: 0.56, contrast: 0.6 });
  L.poly(J.pts([[-17, -3.4], [17, -3.4], [17, -0.4], [-17, -0.4]]), (x, y) => (m.a(x, y) ? OAK[1] : 0));
  for (const s of [-13, -5, 5, 13]) { const a = J.at(s, 0.4), b = J.at(s + 2, 7); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), OAK[2]); }
  { const a = J.at(-17, 3.6), b = J.at(17, 3.6); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), OAK[0]); }   // the split
  for (const s of [-11, 0, 11]) L.poly(J.pts([[s - (s ? 2 : 3), 1.6], [s + (s ? 2 : 3), 1.6], [s + (s ? 2.4 : 3.4), 5.6], [s - (s ? 2.4 : 3.4), 5.6]]), ENV.bark[0]);   // the holes
  L.poly(J.pts([[-17.4, 1.6], [-14.6, 1.6], [-14.6, 5.6], [-17.4, 5.6]]), IRON[3]); { const q = J.at(-16, 3.6).map(R); L.px(q[0], q[1], IRON[5]); }   // the hinge
  L.poly(J.pts([[14.6, 2], [17.6, 2], [17.6, 5.2], [14.6, 5.2]]), IRON[3]); { const q = J.at(18.6, 3.6).map(R); L.rect(q[0] - 1, q[1] - 1, 3, 4, IRON[2]); L.px(q[0], q[1], IRON[5]); L.px(q[0], q[1] + 1, IRON[0]); }   // the hasp, the lock
  for (const [s, t] of [[-6, 6], [5, 1.4], [8, 6.4]]) { const q = J.at(s, t).map(R); L.px(q[0], q[1], IRON[5]); L.px(q[0] + 1, q[1], IRON[1]); }
  for (const [s, c] of [[-7, RED], [7, MOSS]]) { const q = J.at(s, 2).map(R); L.rect(q[0] - 1, q[1] - 1, 3, 2, c[2]); L.px(q[0], q[1] - 1, c[3]); L.px(q[0] - 1, q[1] + 2, c[2]); }
}

const base = () => ({ hip: [-6, -19], lean: 66, bd: 0, feet: [0, 0, -10, 0], eyes: 1, sway: 0, hd: [0, 0] });
function paint(st, f, p) {
  const { P } = st, ox = st.frame.ox, oy = st.frame.oy, W = (q) => [q[0] - ox, q[1] - oy], j = f.j;
  const JT = joint(P(p.hip), 180 - p.lean, 3), wT = (s, t) => W(JT.at(s, t)), NK = wT(19, 0), JB = joint(P(NK), 290 - p.lean + p.bd, 2), wB = (s, t) => W(JB.at(s, t));
  const arm = (L, S, T, far) => { const el = ikp(S, T, 8, 8, -1).mid, Sk = far ? SKIN_F : SKIN; st.limb(L, S, el, 2.4, 1.9, Sk, { belly: 0.26, bevel: 1.6, base: 0.6, contrast: 0.6 }); st.limb(L, el, T, 2, 1.5, Sk, { belly: 0.24, bevel: 1.4, base: 0.6, contrast: 0.6 }); };
  const leg = (L, h, fx, up, far) => {
    const A = [fx, -3 - up], Kn = ikp(h, A, 10.5, 10.5, -1).mid, Sk = far ? SKIN_F : SKIN;
    st.limb(L, h, Kn, 3, 2.2, Sk, { belly: 0.24, bevel: 1.8, base: 0.58, contrast: 0.6 }); st.limb(L, Kn, A, 2.2, 1.6, Sk, { belly: 0.3, at: 0.26, bevel: 1.4, base: 0.58, contrast: 0.6 });
    const q = P(A).map(R); L.rect(q[0] - 2, q[1], 7, 3, Sk[2]); L.rect(q[0] + 1, q[1], 4, 1, Sk[4]); L.px(q[0] + 5, q[1] + 1, Sk[3]);
  };
  st.part((L) => { arm(L, wT(17, 3), wB(-11, -3), true); leg(L, add(p.hip, [2, 1]), p.feet[2], p.feet[3], true); });
  st.part((L) => leg(L, add(p.hip, [0, 1]), p.feet[0], p.feet[1], false), { sep: SKIN[0] });
  // ---- the rag, the bent trunk: ribs under it, stripes over it
  const tail = [p.hip[0] - 5 + p.sway, p.hip[1] + 7];
  st.part((L) => { sculpt(L, [JT.at(3, -5), JT.at(4, 5), P([p.hip[0] + 5, p.hip[1] + 7]), P([p.hip[0], p.hip[1] + 5]), P(tail), P([p.hip[0] - 6, p.hip[1] + 2])], RAGC, { bevel: 2, base: 0.56, contrast: 0.6 }); }, { sep: RAGC[0] });
  st.part((L) => {
    const m = sculpt(L, JT.pts([[2, -5], [8, -5.6], [14, -6], [19, -4.4], [20.6, 0], [19, 4.4], [14, 5.6], [8, 4], [2, 4.6]]), SKIN, { bevel: 3, base: 0.56, contrast: 0.66 });
    for (const s of [8.6, 11, 13.4, 15.8]) { const a = JT.at(s, 5).map(R), b = JT.at(s - 1.2, 1).map(R); for (let k = 0; k <= 4; k++) { const x = R(a[0] + ((b[0] - a[0]) * k) / 4), y = R(a[1] + ((b[1] - a[1]) * k) / 4); if (m.a(x, y)) L.px(x, y, SKIN[1]); } }
    for (const s of [6, 10, 14]) { const a = JT.at(s, -5.4).map(R), b = JT.at(s + 2.4, -2).map(R); L.line(a[0], a[1], b[0], b[1], RED[1]); }
  }, { sep: SKIN[0] });
  // ---- the board across his neck; his head and fists out of it
  st.part((L) => board(L, JB), { sep: OAK[0] });
  const hq = add(wB(0, 4.6), [p.hd[0] * 0.3, p.hd[1] * 0.3]);
  st.part((L) => { st.stamp(L, HEADS[p.eyes], [1, 5], hq); for (const s of [-11, 11]) { const q = JB.at(s, 7); sculpt(L, [add(q, [-2, -2]), add(q, [2, -2.4]), add(q, [3, 0]), add(q, [2, 2.4]), add(q, [-2, 2])], s < 0 ? SKIN_F : SKIN, { bevel: 1, base: 0.66, contrast: 0.5 }); } }, { sep: SKIN[0] });
  st.part((L) => arm(L, wT(16.6, 1), wB(11, -3), false), { sep: SKIN[0] });
  st.part((L) => { for (const s of [-11, 0, 11]) { const w = s ? 2.6 : 3.6; L.poly(JB.pts([[s - w, 3.4], [s + w, 3.4], [s + w, 4.8], [s - w, 4.8]]), OAK[4]); const a = JB.at(s - w, 3.4), b = JB.at(s + w, 3.4); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), OAK[0]); } });   // the lower half's lip over his neck and wrists: he is IN it
  if (p.arc) st.under((L) => smear(L, p.arc.map(P), 12, [OAK[1], OAK[2], OAK[3], OAK[5]], { side: p.arcSide || -1 }));
  if (f.live) { st.hit(wB(-17, 3), wB(17, 3), 8); }
  if (p.dust) st.part((L) => { puff(L, P([p.dustX ?? -10, -1]), 6, j, DUSTC); puff(L, P([(p.dustX ?? -10) + 14, -1]), 5, j + 3, DUSTC); });
  st.aim(wB(0, 8));
  return st.done({ anch: { chain: wB(-16, 0), hair: add(hq, [0, -4]), rag: tail, mid: wT(10, 0) } });
}
// fallen: flat on his face, the board still on him, propped on its edge by his neck
function heap(st, f, o) {
  const { P } = st, JB = joint(P([16, -8 - o.up]), 200 - o.fall, 2);
  st.part((L) => {
    st.limb(L, [-12, -4], [-26, -3], 3, 2.2, SKIN, { belly: 0.2, bevel: 1.8, base: 0.58, contrast: 0.6 }); st.limb(L, [-26, -3], [-36, -2], 2.2, 1.6, SKIN, { bevel: 1.4, base: 0.58, contrast: 0.6 });
    sculpt(L, [[-16, -1], [-15, -7], [-8, -8], [-6, -1]].map(P), RAGC, { bevel: 2, base: 0.56, contrast: 0.6 });
    const m = sculpt(L, [[-8, -1], [-8, -8 - o.up], [4, -9 - o.up], [14, -7 - o.up], [16, -1]].map(P), SKIN, { bevel: 3, base: 0.56, contrast: 0.66 }); for (const x of [-4, 1, 6]) { const a = P([x, -8 - o.up]).map(R); if (m.a(a[0], a[1] + 1)) L.line(a[0], a[1] + 1, a[0] + 2, a[1] + 4, RED[1]); }
  }, { sep: SKIN[0] });
  st.part((L) => board(L, JB), { sep: OAK[0] });
  st.part((L) => st.stamp(L, HEADS[0], [1, 5], [JB.at(0, 5)[0] - st.frame.ox, JB.at(0, 5)[1] - st.frame.oy]), { sep: SKIN[0] });
  if (o.dust) st.part((L) => { puff(L, P([-30, -1]), 6, f.j, DUSTC); puff(L, P([30, -1]), 6, f.j + 4, DUSTC); });
  const c = JB.at(-16, 0);
  return st.done({ anch: { chain: [c[0] - st.frame.ox, c[1] - st.frame.oy], hair: [20, -6], rag: [-14, -3], mid: [0, -6] } });
}

const T = (v, j) => v[j], STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 5, 2];
function poseOf(f) {
  const p = base(), { name, j } = f;
  if (name === 'back') { const b = poseOf({ ...f, name: 'walk', j: 7 - j }); return b; }
  if (name === 'idle') { const b = T([0, 0, 1, 1, 1, 0, 0, 0], j); p.hip = [-6 + T([0, 1, 1, 0, 0, -1, -1, 0], j), -19 + b]; p.bd = T([0, 2, 4, 2, 0, -2, -4, -2], j); p.eyes = j === 7 ? 0 : 1; p.hd = [0, T([0, 0, 1, 1, 1, 0, 0, 0], j)]; }
  else if (name === 'walk') { const q = (j + 4) % 8, b = T([0, 1, 0, -1, 0, 1, 0, -1], j); p.hip = [-6 + b, -19 - Math.abs(b)]; p.feet = [-2 + 2.5 * STEP[j], LIFT[j], -8 + 2.5 * STEP[q], LIFT[q]]; p.bd = T([4, 0, -4, -6, -4, 0, 4, 6], j); p.sway = -STEP[(j + 7) % 8]; }
  else if (name === 'wind') { p.lean = T([66, 72, 80, 82, 82, 80], j); p.hip = [-6 - T([0, 1, 2, 3, 3, 2], j), -19 + T([0, 1, 2, 2, 2, 1], j)]; p.bd = T([0, 6, 12, 14, 14, 12], j); p.feet = [T([0, 2, -4, 2, -4, 0], j), T([0, 3, 0, 3, 0, 0], j), -10, 0]; p.eyes = 2; p.dust = j === 2 || j === 4; p.dustX = -8; }
  else if (name === 'charge') { p.lean = 84; p.bd = 14; p.hip = [-4, -18 - (j & 1)]; p.feet = [T([8, 2, -6, -12, -4, 4], j), T([0, 0, 0, 3, 6, 3], j), T([-12, -4, 4, 8, 2, -6], j), T([3, 6, 3, 0, 0, 0], j)]; p.eyes = 2; p.sway = -4; p.hd = [1, 1]; }
  else if (name === 'stagger') { p.lean = T([70, 50, 36, 30, 34, 44, 56, 64], j); p.bd = T([0, -14, -22, -24, -18, -10, -4, 0], j); p.hip = [-6 + T([2, 0, -2, -3, -3, -2, -1, 0], j), -19 - T([0, 1, 2, 2, 1, 0, 0, 0], j)]; p.feet = [T([4, 2, 0, -2, 0, 0, 0, 0], j), T([0, 2, 0, 0, 0, 0, 0, 0], j), -10 - T([0, 0, 2, 3, 2, 0, 0, 0], j), 0]; p.eyes = j < 6 ? 2 : 1; p.hd = [0, -T([0, 1, 2, 2, 1, 0, 0, 0], j)]; }
  else if (name === 'flail') {   // he heaves upright under it (held), and swings the board round by his own neck, front and back
    p.lean = T([66, 50, 36, 32, 40, 60, 30, 20, 40, 60], j); p.bd = T([0, -20, -40, -44, 10, 60, 110, 150, 60, 10], j); p.hip = [-6 + T([0, -1, -2, -2, 1, 3, 0, -3, -1, 0], j), -19 - T([0, 1, 2, 2, 1, 0, 1, 1, 0, 0], j)];
    p.feet = [T([0, 0, 0, 0, 3, 5, 2, -2, 0, 0], j), 0, -10 + T([0, 0, 0, 0, 0, 2, 4, 2, 0, 0], j), 0]; p.eyes = 2;
    if (j === 4) p.arc = [[2, -52], [16, -48], [26, -38], [30, -24]]; if (j === 5) p.arc = [[30, -24], [28, -12], [20, -4], [8, -2]]; if (j === 6) { p.arc = [[-4, -4], [-16, -10], [-22, -22], [-22, -36]]; p.arcSide = 1; }
  } else if (name === 'hurt') { p.lean = 66 - T([14, 26, 16, 4], j); p.bd = -T([8, 16, 10, 2], j); p.hip = [-6 - T([1, 3, 2, 0], j), -19]; p.eyes = 2; }
  else if (name === 'death') { p.eyes = j < 3 ? 2 : 0; p.lean = T([50, 60, 76, 88, 96], j); p.hip = T([[-7, -19], [-7, -17], [-8, -13], [-9, -9], [-10, -6]], j); p.bd = T([-10, 0, 10, 14, 16], j); p.feet = T([[0, 0, -10, 0], [-2, 0, -12, 0], [-6, 0, -16, 0], [-12, 0, -22, 0], [-18, 0, -28, 0]], j); }
  else if (name === 'jump') { p.hip = [-6, T([-15, -22, -20], j)]; p.lean = T([76, 60, 70], j); p.feet = T([[2, 0, -10, 0], [-2, 5, -8, 2], [3, 2, -8, 6]], j); p.eyes = 2; }
  else if (name === 'land') { p.hip = [-6, T([-14, -17], j)]; p.lean = T([80, 72], j); p.feet = [2, 0, -12, 0]; p.dust = j === 0; }
  return p;
}
const key = (st, f) => paint(st, f, poseOf(f));
const HEAPS = [{ up: 3, fall: 0, dust: 1 }, { up: 1, fall: 6 }, { up: 0, fall: 10 }, { up: 0, fall: 10 }, { up: 0, fall: 10 }];
export function bakeKind() {
  return {
    clips: {
      idle: clip(K, 'idle', 8, 7, key, { loop: true }),
      walk: clip(K, 'walk', 8, 5, key, { loop: true }),
      back: clip(K, 'back', 8, 5, key, { loop: true }),
      jump: clip(K, 'jump', 3, 4, key),
      land: clip(K, 'land', 2, [4, 5], key),
      wind: clip(K, 'wind', 6, [3, 4, 6, 6, 5, 3], key),
      charge: clip(K, 'charge', 6, 3, key, { loop: true }),
      stagger: clip(K, 'stagger', 8, [4, 5, 7, 8, 7, 6, 5, 4], key),
      flail: clip(K, 'flail', 10, [3, 4, 8, 8, 3, 3, 4, 5, 6, 5], key, { live: [4, 5, 6] }),
      hurt: clip(K, 'hurt', 4, 4, key),
      death: clip(K, 'death', 10, [4, 4, 5, 5, 5, 5, 5, 6, 7, 17], (st, f) => (f.j < 5 ? key(st, f) : heap(st, f, HEAPS[f.j - 5]))),
    },
  };
}
