// The Belfry Flitter, remade: a scrap of a bat the colour of slates at night, no bigger than his fist. All ears, and at the end of each long
// thin arm a hand like a fan of quills. The hands do everything: they beat, they shut before its face, and they make the horn it shrieks through.
import { clay, egg, ball, bar, slab, join, cut, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, R, frame3, onBone, wingForm } from '../small/_small.mjs';
const { FOES_BEASTS: B, FOES_DEAD: FD, ENV } = PAL, FU = B.feather.slice(0, 6), WB = B.feather, CR = B.crow, PK = B.pink, IV = FD.bone, EY = ENV.flame;
export const K = { w: 5, h: 14, back: -90, low: 12 };
const FT = [0.06, 0.22, 0.44, 0.7, 0.92], D = Math.PI / 180;
const trunk = join(0.8, egg([0, 0, 0], [3.4, 4, 3.6]), egg([1.4, 0.8, 0], [2.6, 3, 2.7]));
const skull = join(0.9, egg([0, -2.4, 0], [3.8, 3.6, 5]), egg([2.8, -1.2, 0], [2, 1.7, 2.6]), ...[-1, 1].map((s) => bar([0.6, -0.6, s * 4], [-0.2, 0.8, s * 5.6], 1.2, 0.4)));
const ear = cut(0.2, slab([[-1.9, 1.4], [1.7, 1.2], [1.9, -3], [0.5, -8], [-1.5, -4.4]], 0.8, 0.5), egg([0.1, -2, 1], [1.1, 3.5, 0.9]));
// a hand of quills: five, each its own blade, webbed only halfway; h where it points (degrees up from the picture's right), sp how far they stand apart
const LEN = [8.4, 11.6, 13, 12, 9], AT = [56, 28, 2, -26, -56];
function wing(c, d, s0, [a, h, sp = 1, al = 9], o = {}) {
  const A = [Math.cos(a * D) * al, -S(a * D) * al], slim = sp < 0.7, web = o.web && !slim, q = LEN.map((l0, i) => { const l = slim ? l0 * [0.74, 0.86, 1.04, 0.8, 0.62][i] : l0; const t = (h - d * AT[i] * sp * -1) * D; return [A[0] + Math.cos(t) * l, A[1] - S(t) * l]; }), mid = (i, k) => [0, 1].map((n) => A[n] + ((q[i][n] + q[i + 1][n]) / 2 - A[n]) * k), P = [A]; q.forEach((t, i) => { P.push(t); if (q[i + 1]) P.push(mid(i, slim ? 0.66 : 0.8)); });
  const bones = (slim ? [q[0], q[2], q[4]] : q).map((t) => [A, t, slim ? 0.56 : 0.7, slim ? 0.46 : 0.32]), on = onBone(bones, slim ? 0.35 : 0.5), cx = (A[0] + q[2][0]) / 2, cy = (A[1] + q[2][1]) / 2;
  c.body({ f: wingForm(P, bones, 0.4), at: s0, mid: [cx, cy, 0], r: 15, R: WB, d: o.d ?? 0, lo: 2, th: STUFF.skin, id: o.id ?? 1, ramps: [CR], tone: ({ x, y }) => (on(x, y, 0) ? 0 : { R: CR, d: (Math.hypot(x - A[0], y - A[1]) < 5 ? -1 : 0) + (o.d ?? 0) }) });
  // the skin runs on from the last finger to its flank, scalloped
  if (web) { const h2 = [-d * 1.6, 6.4], e = q[4], w1 = [(e[0] + h2[0]) / 2, (e[1] + h2[1]) / 2], pull = (v, k) => [v[0] + (A[0] * 0.5 - v[0]) * k, v[1] + (A[1] * 0.5 - v[1]) * k], a1 = pull([lerp(e[0], h2[0], 0.26), lerp(e[1], h2[1], 0.26)], 0.3), a2 = pull([lerp(e[0], h2[0], 0.74), lerp(e[1], h2[1], 0.74)], 0.3); c.body({ f: slab([[0, -0.6], A, e, a1, pull(w1, 0.06), a2, h2], 0.35, 0.2), at: [s0[0], s0[1], s0[2] - 0.8], mid: [e[0] / 2, (e[1] + h2[1]) / 2, 0], r: 15, R: CR, d: (o.d ?? 0) - 1, lo: 1, th: STUFF.skin, id: (o.id ?? 1) + 40, ramps: [WB] }); }
  c.body({ f: join(0.2, bar([0, 0, 0], [A[0], A[1], 0], 1.15, 0.8), ball([A[0], A[1], 0], 1.1), bar([A[0], A[1], 0.6], [A[0] + d * 0.6, A[1] - 2.6, 0.6], 0.6, 0.35)), at: [s0[0], s0[1], s0[2] + 0.8], mid: [A[0] / 2, A[1] / 2, 0], r: al, R: WB, d: (o.d ?? 0) + 1, lo: 2, th: STUFF.bone, id: (o.id ?? 1) + 20, ramps: [PK], tone: ({ x, y }) => (!o.palm && Math.hypot(x - A[0] - d * 0.6, y - A[1] + 2.4) < 1.3 ? { R: PK, d: 0 } : 0) });
}
// p: y the body's middle above its feet; W: [near, far] a wing each: [arm, hand, spread, length], degrees above the level, outward; yaw, nod, lean of the body; hd its head's; mo mouth; ear 0..1 back, -1 pricked; bre: breath held
export const paint = (st, f, p) => {
  const c = clay(st), y = p.y ?? 7, T = frame3([p.x || 0, -y, 0], [p.yaw ?? 74, p.nod || 0, p.lean || 0]), hd = p.hd || [0, 0, 0], mo = p.mo || 0, br = p.br || 0, W = p.W || [[30, 40], [30, 40]], er = p.ear || 0;
  for (const s of [-1, 1]) { const w = W[s > 0 ? 0 : 1], sh = T.p([-0.2, -2, 0]); wing(c, s, [sh[0] + s * 2.4, sh[1], p.front ? 6 : -1.6], [s > 0 ? w[0] : 180 - w[0], s > 0 ? w[1] : 180 - w[1], w[2], w[3]], { d: s < 0 && (p.yaw ?? 74) < 60 ? -1 : 0, id: p.front ? (s > 0 ? 15 : 14) : 1, web: !p.front, palm: p.front }); }
  for (const s of [-1, 1]) { const a = T.p([0.6, 3.4, s * 1.7]), k = p.ft || 0; c.body({ f: join(0.2, bar([0, 0, 0], [0.4, 1.8 - k, 0], 0.8, 0.6), ...[-0.8, 0.8].map((q) => bar([0.4, 1.8 - k, 0], [0.8 + q, 3 - k, 0.6], 0.5, 0.3))), at: a, mid: [0.6, 1.6, 0], r: 3.2, R: WB, d: -1, id: 4 }); }
  c.body({ f: trunk, at: T.at, M: T.M, k: 1 + br * 0.22, mid: [0.6, 0.4, 0], r: 6.4, R: FU, th: FT, id: 5, tone: ({ x, y: v, z }) => (x > 1.6 && Math.hypot(v - 0.8, z) < 2.9 ? 1 : ((v + 20) % 2) < 0.6 ? -1 : 0) });
  const HF = T.on([hd[0], hd[1], hd[2] || 0], [1, -3.2 - br * 0.6, 0]);
  for (const s of [-1, 1]) { const e = HF.on([0, 0, s * -(14 + Math.max(0, er) * 62)], [-0.8, -4.4 + Math.max(0, er) * 0.8, s * 3.1]); c.body({ f: (x, v, z) => ear(z, v, x), at: e.at, M: e.M, mid: [0, -3.2, 0], r: 6, R: CR, d: 1, lo: 2, th: STUFF.skin, id: 6, ramps: [PK], tone: ({ x, y: v, z }) => (x > 0.05 && Math.hypot((z - 0.1) / 1.2, (v + 1.4) / 3.7) < 1 ? { R: PK, d: v < -3.2 ? -2 : -1 } : 0) }); }
  const b = c.body({ f: skull, at: HF.at, M: HF.M, mid: [0.8, -2, 0], r: 7, R: FU, th: FT, id: 7, tone: ({ x, y: v, z }) => (Math.abs(z) > 3.6 ? 1 : v < -4.4 ? 1 : 0) });
  // the face, one pattern always: two pale eyes in dark sockets, a pink snout, two teeth
  const E1 = p.shut || p.dead ? [[-3, 0, INK], [-2, 0, INK], [2, 0, INK], [1, 0, INK], [-3, -1, FU[2]], [2, -1, FU[2]]] : [[-3, -1, EY[5]], [-2, -1, EY[5]], [-3, 0, INK], [-2, 0, EY[4]], [2, -1, EY[5]], [1, -1, EY[5]], [2, 0, INK], [1, 0, EY[4]], [-4, -1, INK], [3, -1, INK], [-3, -2, FU[0]], [-2, -2, FU[0]], [1, -2, FU[0]], [2, -2, FU[0]], [-1, -1, FU[1]], [0, -1, FU[1]]];
  const M1 = mo > 1 ? [[-1, 1, PK[4]], [0, 1, PK[4]], [-2, 2, INK], [-1, 2, PK[0]], [0, 2, PK[0]], [1, 2, INK], [-2, 3, IV[5]], [-1, 3, PK[1]], [0, 3, PK[1]], [1, 3, IV[5]], [-2, 4, PK[1]], [-1, 4, PK[3]], [0, 4, PK[3]], [1, 4, PK[1]], [-1, 5, INK], [0, 5, INK]] : mo > 0 ? [[-1, 1, PK[4]], [0, 1, PK[4]], [-2, 2, IV[5]], [-1, 2, PK[0]], [0, 2, PK[0]], [1, 2, IV[5]], [-1, 3, PK[2]], [0, 3, PK[2]]] : [[-1, 1, PK[4]], [0, 1, PK[4]], [-1, 2, PK[2]], [0, 2, PK[2]], [-2, 2, IV[5]], [1, 2, IV[5]]];
  c.dot(b, [3.6, -2.4, 0.4], p.hide ? E1 : [...E1, ...M1], p.hide ? 1.5 : 6);
  const { box } = c.bake(); return { lies: p.lies, body: p.body || [(p.x || 0) - 8, Math.max(box[1], -26), 16, Math.min(24, box[3])], keep: (q) => q === EY[5] || q === EY[4] || q === IV[5] || q === PK[4] };
};
// a beat of six: the arm leads and the quills are dragged after it, shut as they come up
const BT = [[38, 58, 1, 0], [18, 40, 1, 0.9], [-12, 6, 1, 1.6], [-30, -44, 0.9, 0.9], [-8, -58, 0.62, -0.5], [22, -30, 0.55, -0.9]], bt = (i, o = {}) => { const [a, h, sp, u] = BT[i % 6]; return { W: [[a, h, sp], [a, h, sp]], y: 7 + u, ear: i % 6 === 3 ? 0.12 : 0, ...o }; };
const both = (a, h, sp, l) => [[a, h, sp, l], [a, h, sp, l]];
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, bt(i)]) },
  fly: { loop: true, keys: [0, 1, 2, 3, 4, 5].map((i) => [2, bt(i, { yaw: 54, nod: 8 })]) },
  // up on its toes in the air, then the wings straight over its back and down at him
  attack: { tell: [0, 'glint', 10, [0, -14, 8, 8]], ev: { 2: 'dip' }, keys: [[5, bt(0, { mo: 1, y: 8, W: both(52, 74, 0.9) })], [5, bt(0, { mo: 1.4, y: 9, W: both(66, 88, 0.6), ear: 0.3 })], [10, { yaw: 40, nod: 44, y: 7, mo: 1.4, ear: 0.8, ft: -0.6, W: [[108, 112, 0.35, 8], [38, 40, 0.35, 9]] }], [5, bt(2, { mo: 0.6 })]] },
  // it hangs on a slow beat, fills itself with breath and sets both hands about its mouth for a horn: then it screams
  shriek: { tell: [2, 'heavy', 34, [6, -12, 10, 8]], ev: { 7: 'cry', 8: 'cry2', 9: 'cry2' }, pt: { 7: [17, -8], 8: [17, -8], 9: [17, -8] }, sfx: { 1: 'swing' }, keys: [[5, bt(2, { yaw: 54 })], [5, bt(0, { yaw: 50, mo: 0.6, br: 0.4, nod: -14 })],
    ...[0, 1, 2, 3].map((i) => [8, { yaw: 40, nod: -10 - i * 3, y: 7.6 + (i & 1) * 0.8, front: 1, br: 0.6 + i * 0.2, mo: 0.5, shut: i > 1, ear: 0.5 + i * 0.14, W: [[24, 40 + (i & 1) * 6, 0.86, 6], [214, 216 + (i & 1) * 6, 0.86, 6]] }]), [4, { yaw: 40, nod: -20, y: 8, front: 1, br: 1.2, mo: 0.5, shut: 1, ear: 1, W: [[24, 50, 0.7, 6], [214, 228, 0.7, 6]] }],
    ...[0, 1, 2].map((i) => [6, { yaw: 40, nod: 14, x: -1 + (i & 1), y: 7.6, front: 1, br: 0.7 - i * 0.24, mo: 1.4, shut: i & 1, ear: 1.1, W: [[24, 34 - (i & 1) * 8, 1, 7], [214, 208 - (i & 1) * 8, 1, 7]] }]), [7, bt(4, { yaw: 60, nod: 14, mo: 1, shut: 1, y: 6 })], [7, bt(1, { mo: 0.5, y: 6.4 })]] },
  // both fans shut before its face, the ears out over the top
  guard: { sfx: { 0: 'swing' }, keys: [[4, { y: 7, front: 1, W: [[-20, 60, 0.8, 6], [-20, 60, 0.8, 6]] }], ...[0, 1, 2].map((i) => [9, { y: 7 - i * 1.8, front: 1, ear: -0.3, hide: 1, W: [[-58 + (i & 1) * 4, 104, 0.74, 5], [-58 + (i & 1) * 4, 104, 0.74, 5]] }]), [4, bt(3)]] },
  jolt: { keys: [[4, { y: 8, x: -2, nod: -14, front: 1, ear: 1, hide: 1, W: [[-40, 92, 0.8, 6], [-40, 92, 0.8, 6]] }], [5, bt(2, { mo: 0.8, x: -1 })], [5, bt(4)]] },
  hurt: { keys: [[3, bt(0, { nod: -26, mo: 1.4, shut: 1, ear: 0.9, W: [[60, 20, 1], [34, 70, 1]], lean: 16, y: 8 })], [5, bt(4, { nod: -10, mo: 0.8, shut: 1, lean: -14 })], [4, bt(1, { mo: 0.5 })]] },
  // it drops like a glove, and lies on its face with the fans fallen open either side
  death: { keys: [[4, bt(0, { nod: -30, mo: 1.4, shut: 1, ear: 0.9, W: [[64, 24, 1], [40, 80, 1]], lean: 18, y: 8 })], [6, { y: 7.6, nod: 10, dead: 1, mo: 1, ear: 0.6, lean: -12, W: [[76, 84, 0.3], [70, 92, 0.3]] }], [4, { lies: 1, y: 4.6, nod: 30, dead: 1, mo: 0.6, ear: 0.8, W: [[24, -10, 0.7], [24, -10, 0.7]] }], [40, { lies: 1, y: 3.8, nod: 34, dead: 1, mo: 0.6, ear: 1.05, W: [[34, -46, 0.55, 6.4], [-4, -10, 0.45, 8]] }]] },
};
// its cry: a bow of air, small at the mouth and wider as it goes, thinning out at the last
const at0 = (n, j) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: n, j }), [x, y] = st.P([0, -40]); return [st.frame.img, R(x), R(y)]; };
const cry = (i) => { const [L, x, y] = at0('cry', i), rr = [5.4, 7.4, 9.2, 10.8, 12, 13][i], op = [0.86, 0.84, 0.82, 0.8, 0.78, 0.74][i], w = [1.2, 1.3, 1.3, 1.3, 1.1, 0.75][i]; for (let v = -14; v <= 14; v++) for (let u = -4; u <= 15; u++) { const d = Math.hypot(u, v), t = Math.abs(Math.atan2(v, u)); if (t > op || Math.abs(d - rr) > w * (1 - (t / op) * 0.5)) continue; L.px(x + u - R(rr) + 1, y + v, d > rr - 0.2 ? IV[5] : WB[5]); } return { img: L, ox: x, oy: y }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { cry: [0, 1, 2, 3, 4, 5].map(cry) } });
