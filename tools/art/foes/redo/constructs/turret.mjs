// The Bolt Turret, remade: a hatch of black iron let into the floor, its two lids toothed where they meet; and under it, on a post that runs up out of itself, a crossbow
// of oak and steel with an iron hood over its lock and one red eye in the slit of the hood. Shut, it is a trapdoor, but now and then a lid lifts a finger's breadth and it looks.
import { clay, egg, ball, bar, rope, box, slab, lathe3, join, cut, STUFF, PAL, INK, bakeTable, frame3, stage, lerp, clamp, S, TAU, fire } from '../small/_small.mjs';
const { ENV: E, HERO: HR, PHOBOS: P, FOES_GARRISON: FG } = PAL, C0 = Math.cos, IR = P.plate, BK = E.iron, ST = HR.steel, WO = E.wood, BR = E.bronze, RD = P.blood, FL = E.flame, BO = P.bone, SK = P.ash, K0 = INK, RM = [IR, BK, ST, WO, BR, RD, BO];
export const K = { w: 9, h: 24, back: -60 };
const YAW = 24, HN = 21;
const STOCK = [[-14, 3.4], [-15, 0.4], [-13.4, -1.6], [-8, -1.2], [-5, -2], [12.4, -2], [14, -0.8], [13.4, 1.2], [5, 1.8], [1, 2.8], [-4, 2], [-8, 2.2], [-11, 4]];
// p: hd how high its head stands, none: it is down; lid how far the lids are open, in degrees (0 shut, 90 on end, 170 laid out), or [near end, far end]; el the elevation; rl; back: how far it has kicked; dr 0..1 the string; bo a bolt on it; fo its limbs folded; br: a limb broken;
//    ey 0 shut 1 2 burning; pk: an eye in the gap of the lids; sm smoke; x; ash
export const paint = (st, f, p) => {
  const c = clay(st), cord = [], X = p.x || 0, lid = Array.isArray(p.lid) ? p.lid : [p.lid ?? 0, p.lid ?? 0], up = p.hd ?? 0;
  // the frame in the floor, and what is dark in it
  c.body({ f: box([0, -1.1, 7], [HN + 1.6, 1.1, 1.4], 0.2), at: [0, 0, 0], mid: [0, -1.1, 7], r: 26, R: BK, d: 0, lo: 1, th: STUFF.stone, id: 1, ramps: RM, tone: ({ x, y }) => (y < -1.6 ? 2 : Math.abs(Math.abs(((x + 60) % 8.6) - 4.3)) < 0.7 ? 1 : 0) });
  // the well of it: black, between the near lip and the far one; the post comes up out of that
  if (lid[0] + lid[1] > 14) { c.body({ f: box([0, -3, -1], [HN - 0.6, 1.4, 5], 0.1), at: [0, 0, 0], mid: [0, -3, -1], r: 24, R: BK, d: 0, id: 2, ramps: RM, tone: () => ({ c: K0 }) }); c.body({ f: box([0, -4.4, -7], [HN + 0.6, 0.9, 1], 0.1), at: [0, 0, 0], mid: [0, -4.4, -7], r: 24, R: BK, d: 1, lo: 1, id: 2.5, ramps: RM }); }
  // the lids: two plates of black iron, even and square, a light edge along the top and two rivets in each; shut, they meet
  for (const s of [-1, 1]) { const a = lid[s < 0 ? 0 : 1] * s, F = frame3([s * HN, -3, 1], [0, a, 0]), out = s * (lid[s < 0 ? 0 : 1] > 90 ? 1 : -1);
    c.body({ f: box([-s * HN / 2, 0, 0], [HN / 2 - 0.2, 1.2, 7], 0.1), at: F.at, M: F.M, mid: [-s * HN / 2, 0, 0], r: 15, R: BK, d: 0, lo: 1, th: STUFF.metal, id: s < 0 ? 3 : 4, ramps: RM, tone: ({ x, y }) => (Math.abs(Math.abs(x) - 4.6) < 1 || Math.abs(Math.abs(x) - 15.6) < 1 ? { c: BK[4] } : (lid[s < 0 ? 0 : 1] > 90 ? y > 0.4 : y < -0.4) ? { c: BK[4] } : { c: BK[Math.abs(x) > HN - 1.2 ? 1 : 2] }) }); void out;
    c.body({ f: bar([0, 0, -7.4], [0, 0, 7.4], 1.6), at: F.at, M: F.M, mid: [0, 0, 0], r: 10, R: BK, d: 1, lo: 1, th: STUFF.metal, id: s < 0 ? 5 : 6, ramps: RM }); }
  if (up <= 0 && lid[0] < 14) { const q = [-4, -4.4 - S(lid[0] / 57.3) * 14, 7]; c.body({ f: (x, y, z) => Math.max(Math.abs(Math.hypot(x, y) - 2.1) - 0.7, Math.abs(z) - 0.7), at: q, mid: [0, 0, 0], r: 4, R: BR, d: 1, lo: 2, th: STUFF.metal, id: 7, ramps: RM }); }
  const eye = (b, at, on) => { const e = p.ey ?? 1; c.dot(b, at, e === 0 ? [[-1, 0, K0], [0, 0, K0], [1, 0, K0], [2, 0, K0]] : [[-2, 0, K0], [-1, 0, RD[2]], [0, 0, RD[e > 1 ? 5 : 4]], [1, 0, e > 1 ? BO[5] : RD[5]], [2, 0, K0], [-1, -1, K0], [0, -1, K0], [1, -1, K0], [0, 1, K0], [1, 1, K0], [-1, 1, K0]], 9, on); };
  if (p.pk) { const u9 = lid[0] > 24 ? -9 : -4.6, b = c.body({ f: join(1, egg([0, u9, 0], [5, 3.6, 3]), box([0, u9 + 3, 0], [4, 3, 3], 0.6)), at: [0, 0, 0], mid: [0, u9 + 1, 0], r: 9, R: BK, d: 0, lo: 1, cap: 3, id: 8, ramps: RM }); eye(b, [0, u9, 4], [8]); }
  if (up > 0) {
    // the post: three lengths of it, one out of the other
    const n = Math.max(0.5, up - 6), sh = [[-n, 2.6], [-n * 0.62, 2.6], [-n * 0.62, 3.9], [-n * 0.3, 3.9], [-n * 0.3, 5.4], [0, 5.4]]; c.body({ f: lathe3(sh), at: [X * 0.4, -2.6, 0], turn: [0, (X || 0) * -1.6, 0], mid: [0, -n / 2, 0], r: n / 2 + 7, R: ST, d: -1, lo: 0, cap: 3, th: STUFF.metal, id: 9, ramps: RM, tone: ({ y }) => (Math.abs(y + n * 0.62) < 1 || Math.abs(y + n * 0.3) < 1.1 ? { R: BR, d: 0, th: STUFF.metal } : 0) });
    const H = frame3([X - (p.back || 0) * C0((p.el || 0) / 57.3), -up + (p.back || 0) * S((p.el || 0) / 57.3), 0], [YAW, -(p.el || 0), p.rl || 0]);
    // the fork it turns in
    c.body({ f: join(0.6, ball([0, 0, 0], 3.2), bar([0, 0, 0], [0, 6, 0], 2.6, 2.2)), at: [X, -up + 1.4, 0], mid: [0, 2.6, 0], r: 7.4, R: BR, d: 0, lo: 1, th: STUFF.metal, id: 10, ramps: RM });
    const g = c.body({ f: slab(STOCK, 1.7, 0.4), at: H.at, M: H.M, mid: [0, 0, 0], r: 16, R: WO, d: 1, lo: 1, th: STUFF.matte, id: 11, ramps: RM, tone: ({ x, y, z }) => (x > 8.6 && x < 10.4 ? { R: BR, d: 1, th: STUFF.metal } : x < -12 ? { R: BR, d: 0, th: STUFF.metal } : y < -1.1 ? 1 : Math.abs(S(x * 0.5 + y * 1.4) - 0.9) < 0.08 ? -1 : 0) }); void g;
    if (p.hb) c.body({ f: bar([-3, -1.4, 0], [-5, -p.hb - 3.4, 0], 1.7, 1.5), at: H.at, M: H.M, mid: [-4, -4, 0], r: 6, R: BK, d: 1, lo: 1, th: STUFF.metal, id: 10.5, ramps: RM });
    // the limbs of it: steel, drawn back by the string
    const dr = p.dr || 0, tip = (s) => { const lo = s > 0; return p.fo ? [-1.6, s * 4.4 + (lo ? 1 : -3)] : p.br === s ? [15, s * 5] : [lerp(9.4, 4.4, dr), s * lerp(14, 12.4, dr)]; }, arm = (s) => { const [tx, ty] = tip(s); return p.fo ? [[11.4, 0], [9, s * 4 - 1], [3.6, s * 4.8 - 1.4], [tx, ty]] : p.br === s ? [[11.4, 0], [12, s * 2.4], [tx, ty]] : [[11.4, 0], [lerp(12, 11.2, dr), s * 5], [lerp(11.4, 9, dr), s * 9.6], [tx, ty]]; };
    for (const s of [1, -1]) { const Q = arm(s), z = -0.4; c.body({ f: join(0.2, rope(Q.map(([x, y]) => [x, y, z]), Q.length > 3 ? [1.7, 1.3, 0.95, 0.5] : [1.7, 1.2, 0.6])), at: H.at, M: H.M, mid: [8, s * 7, 0], r: 12, R: ST, d: -1, lo: 1, th: STUFF.metal, id: s < 0 ? 12 : 13, ramps: RM }); }
    if (p.fo) cord.push([H.p([10, 2.6, 0]), H.p([-4, 2.6, 0]), 1]); else if (!p.br) { const nut = [lerp(lerp(9.4, 4.4, dr) - 0.6, 1.4, dr), -2.4, 0]; for (const s of [1, -1]) { const [tx, ty] = tip(s); cord.push([H.p([tx, ty, 0]), H.p(p.fo ? [6, -2, 0] : nut)]); } }
    if (p.bo) { c.body({ f: join(0, bar([1.6, -2.9, 0], [16, -2.9, 0], 0.75), bar([15.4, -2.9, 0], [20.4, -2.9, 0], 1.7, 0.2)), at: H.at, M: H.M, mid: [11, -2.9, 0], r: 11, R: ST, d: 1, lo: 2, th: STUFF.metal, id: 15, ramps: RM, tone: ({ x }) => (x < 15 ? { R: WO, d: 2 } : 0) }); }
    // the hood over the lock, and its eye
    const h = c.body({ f: cut(0.2, join(0.7, egg([-2.4, -4.2, 0], [5.4, 4.6, 4]), box([0.4, -6.4, 0], [3.4, 0.8, 3.6], 0.5), bar([1.4, -4.8, 0], [7.4, -4, 0], 2.5, 1.5), bar([-6, -6.4, 0], [-10.6, -5.4, 0], 1.5, 0.6)), box([-2, 2.4, 0], [9, 3.4, 9], 0.1)), at: H.p([-(p.hl || 0), -(p.hb || 0), 0]), M: H.M, mid: [-1, -4.6, 0], r: 11, R: BK, d: 1, lo: 1, th: STUFF.metal, id: 16, ramps: RM, tone: ({ x, y, z }) => (y > -2 ? { R: BR, d: 1, th: STUFF.metal } : x > 2.6 && Math.abs(y + 3.4) < 0.5 ? { c: K0 } : x > 6 ? 1 : void z || (x < -4.6 && Math.abs(y + 4) < 0.6) ? -1 : 0) });
    eye(h, [0.4, -4.4, 3.4], [16]);
  }
  const { box: q } = c.bake(); const after = (L) => { for (const [a, b, dk] of cord) { const [x0, y0] = st.P(a), [x1, y1] = st.P(b), n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))); for (let i = 0; i <= n; i++) L.px(Math.round(lerp(x0, x1, i / n)), Math.round(lerp(y0, y1, i / n)), dk ? BR[1] : BO[4]); } for (const [x, u, r, a] of p.sm || []) for (let y = -r - 1; y <= r + 1; y++) for (let i = -r - 2; i <= r + 2; i++) { const d = Math.hypot(i * 0.86, y) + S(i * 1.3 + y + a) * 0.5; if (d > r) continue; const [u1, v1] = st.P([x + i, -u + y]).map(Math.round); if (!L.a(u1, v1)) L.px(u1, v1, SK[d > r - 1 ? 1 : y < -r * 0.2 ? 4 : 3]); } };
  return { after, lies: true, body: p.body || (up > 0 ? [-10, Math.max(q[1], -up - 8), 20, Math.min(up + 8, -q[1])] : [-20, -7, 40, 7]), keep: (k) => RD.includes(k) || k === BO[5] || k === BO[4] };
};
const aim = (e) => { const g = { el: e, hd: 25, lid: 170 }, at = (() => { const H = frame3([0, -25, 0], [YAW, -e, 0]), q = H.p([18, -2.9, 0]); return [Math.round(q[0]), Math.round(q[1])]; })(), H = frame3([0, -25, 0], [YAW, -e, 0]).p([20, -2.9, 0]); return { tell: [0, 'glint', 0, [Math.round(H[0]) - 4, Math.round(H[1]) - 4, 8, 8]], sfx: {}, ev: { 1: 'fire' }, pt: { 1: at }, keys: [[10, { ...g, dr: 1, bo: 1, ey: 2 }], [3, { ...g, dr: 0, back: 3.4, ey: 2 }], [30, { ...g, dr: 0, back: 1, ey: 1 }], [10, { ...g, dr: 0.6, ey: 1 }]] }; };
const UP9 = { el: 88, hd: 27, lid: 170, hb: 4.4, hl: 4.6 };
const TABLE = {
  // shut; and now and then it looks
  idle: { loop: true, keys: [[70, {}], [5, { lid: 5, pk: 1 }], [26, { lid: 9, pk: 1, ey: 2 }], [5, { lid: 4, pk: 1, ey: 0 }], [60, {}]] },
  walk: { loop: true, speed: 0, keys: [[30, {}], [30, {}]] },
  rise: { sfx: { 0: 'door', 2: 'clank' }, keys: [[5, { lid: 74, hd: 9, fo: 1, ey: 0 }], [5, { lid: 128, hd: 17, fo: 1, ey: 1 }], [6, { lid: 176, hd: 27, ey: 2 }], [4, { lid: 170, hd: 25, ey: 2 }]] },
  sink: { sfx: { 0: 'clank', 2: 'door' }, keys: [[5, { lid: 150, hd: 18, fo: 1 }], [5, { lid: 84, hd: 9, fo: 1, ey: 0 }], [6, { lid: 12 }], [4, {}]] },
  aim0: aim(-30), aim1: aim(-15), aim2: aim(0), aim3: aim(15), aim4: aim(30),
  // the lids: he who stands on them is in them
  snap: { tell: [0, 'glint', 24, [-4, -14, 8, 8]], sfx: { 0: 'creak', 5: 'clang' }, hit: { 5: [-20, -24, 40, 24] }, keys: [...[0, 1, 2, 3].map((i) => [6, { lid: 36 + (i & 1) * 4, pk: 1, ey: 2 }]), [3, { lid: 84, hd: 6, fo: 1, ey: 2 }], [4, { lid: 52, hd: 6, fo: 1, ey: 2 }], [12, { lid: 6, pk: 1, ey: 2 }], [30, { lid: 40, hd: 6, fo: 1, ey: 0 }]] },
  // new: it stands on its heel and looks straight up; and three go into the roof of the room, and come down
  rain: { tell: [1, 'heavy', 36, [-4, -56, 8, 8]], sfx: { 0: 'creak', 1: 'clank' }, ev: { 5: 'up', 7: 'up', 9: 'up' }, pt: { 5: [0, -48], 7: [0, -48], 9: [0, -48] }, keys: [[6, { el: 50, hd: 26, lid: 170, dr: 0.4, ey: 1 }], ...[0, 1, 2, 3].map((i) => [9, { ...UP9, dr: 1, bo: 1, ey: 2, back: -(i & 1) * 0.8 }]), [4, { ...UP9, back: 4, ey: 2 }], [8, { ...UP9, dr: 1, bo: 1, ey: 2 }], [4, { ...UP9, back: 4, ey: 2 }], [8, { ...UP9, dr: 1, bo: 1, ey: 2 }], [4, { ...UP9, back: 4, ey: 2 }], [8, { el: 40, hd: 25, lid: 170, ey: 1 }]] },
  // its string is slack and its head hangs
  spent: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [9, { el: -52 - [0, 3, 5, 2][i], hd: 21 - [0, 0.6, 1, 0.4][i], lid: 170, ey: i === 2 ? 0 : 1, sm: [[8 + i, 30 + i * 2, 2 + (i & 1), i]] }]) },
  // the lids up on either side of it
  guard: { sfx: { 0: 'door' }, keys: [[4, { lid: 120, hd: 16, fo: 1 }], [13, { lid: 76, hd: 12, fo: 1, ey: 1 }], [13, { lid: 74, hd: 11.4, fo: 1, ey: 1 }], [4, { lid: 130, hd: 20, fo: 1 }]] },
  jolt: { sfx: { 0: 'clang' }, keys: [[4, { lid: [70, 52], hd: 9, fo: 1, ey: 0, x: -2 }], [5, { lid: [74, 84], hd: 10, fo: 1, ey: 1, x: 1 }], [4, { lid: 120, hd: 18, fo: 1 }]] },
  hurt: { sfx: { 0: 'clang' }, keys: [[4, { x: -4, hd: 24, el: 34, rl: 14, lid: 170, ey: 0 }], [6, { x: 2, hd: 24, el: -14, lid: 170, ey: 1 }], [4, { hd: 25, el: 4, lid: 170 }]] },
  // a limb goes, the post comes down into itself, and it lies over the edge of its own hole
  death: { sfx: { 0: 'clang', 1: 'clank', 2: 'slam' }, keys: [[5, { x: -3, hd: 25, el: 46, br: -1, lid: 170, ey: 2 }], [5, { x: 2, hd: 17, el: -20, br: -1, lid: 170, ey: 0, sm: [[-3, 32, 3, 0]] }], [6, { x: 3, hd: 9, el: -24, rl: 20, br: -1, lid: [170, 150], ey: 0, sm: [[-4, 25, 4, 1], [2, 32, 2, 2]] }], [7, { x: 4, hd: 7, el: -13, rl: 26, br: -1, lid: [170, 176], ey: 0, sm: [[-4, 26, 3, 3], [-1, 34, 3, 1]] }], [36, { x: 4, hd: 6.4, el: -14, rl: 26, br: -1, lid: [170, 176], ey: 0, sm: [[-3, 26, 2, 4]] }]] },
};
const at0 = (n, j) => { const st = stage({ w: 8, h: 8, n: 7 }, { name: n, j }); return { st, o: st.P([0, -40]).map(Math.round) }; };
const bolt = (i) => { const { st, o } = at0('bolt', i), L = st.frame.img, a = (i / 16) * TAU, u = [C0(a), S(a)]; for (let y = -12; y <= 12; y++) for (let x = -12; x <= 12; x++) { const t = x * u[0] + y * u[1], v = -x * u[1] + y * u[0]; if (t > 3 && t < 9 && Math.abs(v) <= (9 - t) * 0.42) L.px(o[0] + x, o[1] + y, ST[v < 0 ? 4 : 2]); else if (t > -7 && t <= 3 && Math.abs(v) <= 0.72) L.px(o[0] + x, o[1] + y, WO[4]); else if (t > -9 && t <= -5 && Math.abs(v) <= 2.1 - Math.abs(t + 7) * 0.4) L.px(o[0] + x, o[1] + y, RD[v < 0 ? 4 : 3]); } L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { bolt: Array.from({ length: 16 }, (_, i) => bolt(i)) } });
void [clamp, fire, FL, FG];
