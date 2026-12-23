// The Longcase Clock, remade: a tall clock of dark oak with a swan-necked hood, a painted dial that has got a face, and a door in its trunk; and
// behind the door, where the pendulum should be, a scythe. It walks as one walks a wardrobe over a floor, from corner to corner.
import { clay, egg, ball, bar, rope, box, slab, ring, lathe3, join, cut, STUFF, PAL, bakeTable, S, TAU, lerp, clamp, turn3, go, mul } from '../small/_small.mjs';
import { swoosh } from '../small/_dead.mjs';
const { ENV: E, PHOBOS: P, HERO: HR } = PAL, WO = E.wood, GO = E.gold, BR = E.bronze, BO = P.bone, BL = E.glass, RE = P.blood, ST = HR.steel, K0 = P.black[0];
export const K = { w: 9, h: 68, back: -90 };
const YAW = 62, C0 = Math.cos, deg = Math.PI / 180, HALF = 11, RM = [WO, GO, BR, BO, ST];
// p: x, up; tilt of the whole of it in degrees (+ ahead), on the corner it goes over; turn how much more to the eye; open 0..1 the door; pd [the pendulum's angle, 0 down and + ahead; how long] or none (it hangs behind the glass, sw);
//    hh [two hands' angles, 0 up, + to his right]; ey 0 shut 1 open 2 wide; mo; cut; spring: the works burst out of the dial; off the blade lies on the floor there
export const paint = (st, f, p) => {
  const c = clay(st), t = p.tilt || 0, tr = t * deg, M = turn3([YAW + (p.turn || 0), t, 0]), at = [(p.x || 0) + (t >= 0 ? HALF - HALF * C0(tr) : -HALF + HALF * C0(tr)), -(p.up || 0) + (t >= 0 ? -HALF * S(tr) : HALF * S(tr)), 0], o = { at, M, R: WO, th: STUFF.matte, d: 0, lo: 1, ramps: RM }, G = (q) => go(M, q, at), open = p.open || 0;
  const line = (d) => (Math.abs(d + 0.6) < 0.5 ? -2 : Math.abs(d + 1.7) < 0.55 ? 1 : 0), panel = (y, z, cy, hh, hw) => line(Math.max(Math.abs(y - cy) - hh, Math.abs(z) - hw)), grain = (y, z) => (S(z * 2.3 + S(y * 0.21) * 1.4) > 0.93 ? -1 : 0);
  // the foot of it: a plinth on four bracket feet
  c.body({ ...o, f: join(0, box([0, -7.4, 0], [5.6, 5.4, 10.2], 0.4), box([0, -13, 0], [6.2, 0.9, 10.8], 0.5), box([0, -2, 0], [6.2, 0.9, 10.8], 0.4), ...[[4.4, 9], [4.4, -9], [-4.4, 9], [-4.4, -9]].map(([x, z]) => box([x, -0.7, z], [1.6, 0.9, 1.6], 0.3))), mid: [0, -7, 0], r: 15, id: 10, tone: ({ x, y, z, nx }) => (x > 5 && y > -12 && y < -3 ? panel(y, z, -7.4, 3.6, 7.4) || grain(y, z) : y < -12.4 ? 1 : 0) });
  // the trunk, and the door in it with its glass
  const sw = p.sw || 0;
  c.body({ ...o, f: box([0, -30, 0], [4.8, 16.6, 7.8], 0.4), mid: [0, -30, 0], r: 20, id: 11, tone: ({ x, y, z }) => {
    if (x < 4.4) return grain(y, z); const d = Math.max(Math.abs(y + 30) - 12.4, Math.abs(z) - 5);
    if (open > 0.1) return d < 0 ? (d > -0.9 ? { c: WO[1] } : { c: (z + 40) % 3.6 < 0.7 ? BL[1] : BL[0] }) : d < 1.2 ? -1 : 0;
    const g = Math.max(Math.abs(y + 30) - 10.6, Math.abs(z) - 3.4); if (g < 0) { const px = -sw * ((y + 41) / 18), bob = Math.hypot(z + sw * 0.94, y + 24); return bob < 2.2 ? { R: GO, d: bob < 1.1 ? 1 : 0, th: STUFF.metal } : Math.abs(z - px) < 0.5 && y < -24 ? { c: GO[2] } : Math.abs(z * 0.9 + y * 0.6 + 12) % 9 < 1 ? { c: BL[4] } : { c: BL[g > -0.9 ? 1 : 2] }; } return g < 0.9 ? { R: GO, d: -1, th: STUFF.metal } : line(d) || grain(y, z); } });
  if (open > 0.1) c.body({ ...o, f: cut(0.1, box([4.4, 0, 0], [4.4, 12.4, 0.7], 0.3), box([4.4, 0, 0], [2.7, 10.4, 2], 0.2)), at: G([4.8, -30, -5.2]), M: mul(M, turn3([-lerp(80, -16, open), 0, 0])), mid: [4.4, 0, 0], r: 14, id: 12, d: 0 });
  // the hood: a cornice under and over, a gilt pillar at each corner, the swan necks and the finial between them
  const HO = c.body({ ...o, f: join(0, box([0, -56, 0], [5.8, 8.4, 9.8], 0.3), box([0, -47, 0], [6.8, 1.1, 11], 0.5), box([0, -64.8, 0], [6.9, 1.2, 11.3], 0.5)), mid: [0, -56, 0], r: 17, id: 13, tone: ({ x, y, z }) => {
    if (y > -48.4 || y < -63.4) return y < -65 || (y < -47.2 && y > -48.4) ? 1 : 0; if (x < 5.4) return -0; const Y = y + 56, r = Math.hypot(Y, z);
    if (r > 7.3) return Math.abs(Math.abs(z) + Math.abs(Y) - 13.6) < 1.1 ? { R: GO, d: -1 } : -1; if (r > 5.9) return { R: GO, d: Y + z * 0.5 < -1 ? 1 : 0, th: STUFF.metal };
    if (p.spring && r < 3) return { c: BL[0] };
    for (const [i, a] of (p.hh || [-52, 52]).entries()) { const l = i ? 4.8 : 4, u = [-S(a * deg), -C0(a * deg)], k = clamp((z * u[0] + (Y + 1.4) * u[1]) / l) * l; if (Math.hypot(z - u[0] * k, Y + 1.4 - u[1] * k) < 0.55) return { c: K0 }; }
    return r > 5 && Math.abs((((Math.atan2(Y, z) / TAU) * 12 + 40) % 1) - 0.5) < 0.2 ? { c: BL[3] } : { c: BO[Y + z * 0.4 > 3.4 ? 3 : Y + z * 0.4 > 1 ? 4 : 5] }; } });
  c.body({ ...o, f: join(0.3, ...[-1, 1].map((s) => rope([[4.6, -66, s * 10.4], [4.8, -68.2, s * 8.4], [4.8, -70.6, s * 5.4], [4.8, -71.4, s * 3], [4.8, -69.8, s * 2.4]], [1.5, 1.6, 1.4, 1.2, 1.1])), box([0, -66.6, 0], [4.6, 1.2, 7.4], 0.5)), mid: [2, -68, 0], r: 14, id: 14, d: 2 });
  c.body({ ...o, f: join(0.2, lathe3([[-75, 0.3], [-73.4, 0.8], [-72.4, 1.7], [-70.4, 2], [-69, 1.1], [-66, 1.4]])), at: G([4.4, 0, 0]), mid: [0, -70, 0], r: 6, R: GO, d: 0, th: STUFF.metal, id: 15 });
  if (p.spring) { const n = 16; c.body({ ...o, f: rope(Array.from({ length: n + 1 }, (_, i) => [6 + i * p.spring * 0.6, -56 - S(i * 0.5) * 1 + i * i * 0.02, C0(i * 1.5) * 1.6]), 0.5), mid: [10, -56, 0], r: 14, R: ST, d: 0, th: STUFF.metal, id: 80 }); }
  // the scythe on its rod
  const blade = (V, a, l) => { const u = [S(a * deg), C0(a * deg), 0], q = V.map((v, i) => v + u[i] * l), Mb = turn3([0, -a, 0]); c.body({ f: join(0.2, bar(V, q, 0.95, 1.05), ball(V, 1.5)), at: [0, 0, 0], mid: V.map((v, i) => (v + q[i]) / 2), r: l / 2 + 2, R: BR, d: 1, lo: 1, th: STUFF.metal, id: 70, gap: 4, ramps: RM });
    c.body({ f: join(0.3, lathe3([[-3, 1.4], [-2, 2.8], [0, 3.3], [2, 2.7], [3, 1.6]])), at: q, M: Mb, mid: [0, 0, 0], r: 4.4, R: BR, d: 1, lo: 1, th: STUFF.metal, id: 71, ramps: RM });
    const P9 = [], n = 12, A = 30; for (let i = 0; i <= n; i++) { const b = lerp(-A, A, i / n) * deg; P9.push([S(b) * 28, C0(b) * 28 - 23.4]); } for (let i = n; i >= 0; i--) { const b = lerp(-A, A, i / n) * deg, w = 4.6 * Math.pow(C0((b / deg / A) * (Math.PI / 2)), 0.7); P9.push([S(b) * (28 - w), C0(b) * (28 - w) - 23.4]); }
    c.body({ f: slab(P9, 0.8, 0.2), at: q, M: Mb, mid: [0, 2, 0], r: 16, R: ST, d: 0, lo: 1, th: STUFF.metal, id: 72, gap: 4, ramps: RM, tone: ({ x, y }) => (Math.hypot(x, y + 23.4) > 26.7 ? { c: ST[4] } : { c: ST[y < 1.2 ? 2 : 3] }) }); return q; };
  if (p.pd) blade(G([5.4, -42, 0]).map((v, i) => v + (i === 2 ? 4 : 0)), p.pd[0], p.pd[1] ?? 24); else if (p.off) blade([p.off[0], -p.off[1], 12], p.off[2], 24);
  if (p.cut) { const [a, b, w, d] = p.cut, V = G([5.4, -42, 0]); swoosh(c, [V[0], V[1], 16], 29 + (d || 0), 90 - a, 90 - b, w, [ST[4], ST[3], P.frost[4]]); }
  { const h = p.spring ? 9 : (p.ey ?? 1), D0 = (q) => { const k = C0(tr), s = S(tr); return q.map(([x, y, v]) => [Math.round(x * k - y * s), Math.round(x * s + y * k), v]); }, e = h === 0 ? [[-3, 1], [-2, 1], [2, 1], [3, 1]] : h === 9 ? [] : [[-3, 1], [-2, 1], [2, 1], [3, 1], [-2, 2], [2, 2], ...(h > 1 ? [[-3, 2], [3, 2]] : [])]; c.dot(HO, [5.8, -56, 0], D0([...e.map(([x, y]) => [x, y, K0]), [-4, 3, RE[3]], [4, 3, RE[3]], [-3, 3, RE[3]], [3, 3, RE[3]], ...(p.mo ? [[-1, 4, K0], [0, 4, K0], [1, 4, K0], [0, 5, K0]] : [[-1, 4, RE[2]], [0, 4, RE[2]], [1, 4, RE[2]]])]), 9, [13]); }
  const { box: q } = c.bake(), x = p.x || 0; return { lies: p.lies, body: p.body || (Math.abs(t) > 40 ? [Math.max(q[0], x - 90), Math.max(q[1], -40), Math.min(q[2], 84), Math.min(40, q[3])] : [Math.max(q[0], x - 11), Math.max(q[1], -70), 22, Math.min(70, q[3])]) };
};
const tick = (i) => [0, 1.8, 2.4, 1.8, 0, -1.8, -2.4, -1.8][i], rear = (i, o = {}) => ({ tilt: -15 - (i & 1) * 2.4, open: 0.5 + (i & 1) * 0.3, pd: [-26 + (i & 1) * 10, 20], hh: [i * 110 - 50, i * 230 + 50], ey: 2, mo: 1, ...o });
const FLAT = { tilt: 90, open: 0.2, hh: [-90, 90], ey: 0 };
const TABLE = {
  idle: { loop: true, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [8, { sw: tick(i), hh: [-52 + (i > 3 ? 6 : 0), 52 + (i > 3 ? 6 : 0)], ey: i === 6 ? 0 : 1 }]) },
  walk: { loop: true, speed: 0.5, sfx: { 0: 'knock', 4: 'knock' }, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [5, { tilt: [0, 3.4, 5.4, 3.4, 0, -3, -4.6, -3][i], turn: [0, -7, -12, -7, 0, 7, 12, 7][i], sw: [0, -2, -3, -2, 0, 2, 3, 2][i] }]) },
  // the door flies open, the scythe goes back, and through
  swing: { tell: [1, 'glint', 0, [-30, -30, 8, 8]], sfx: { 0: 'door', 3: 'swingHeavy' }, hit: { 3: [4, -44, 34, 40], 4: [4, -44, 34, 40] }, keys: [[6, { tilt: 2, open: 0.7, pd: [-16, 28], ey: 1, hh: [-40, 40] }], [12, { tilt: 5, open: 1, pd: [-62, 31], ey: 2, hh: [-30, 30], mo: 1 }], [3, { tilt: 2, open: 1, pd: [-38, 31], ey: 2, hh: [-30, 30], mo: 1, cut: [-66, -38, 3, 7] }], [3, { tilt: -3, open: 1, pd: [28, 31], ey: 2, mo: 1, cut: [-46, 30, 6, 7] }], [3, { tilt: -6, open: 1, pd: [72, 31], ey: 2, mo: 1, cut: [16, 76, 6, 7] }], [10, { tilt: -7, open: 1, pd: [82, 31], ey: 2, hh: [-60, 60] }], [6, { tilt: -3, open: 0.9, pd: [44, 30] }], [6, { tilt: 0, open: 0.4, pd: [8, 20] }]] },
  // its hands run round and round; it rocks back on its heel; and over it comes, all its length
  topple: { tell: [1, 'heavy', 36, [-24, -74, 12, 12]], sfx: { 0: 'creak', 1: 'clockA', 2: 'clockB', 3: 'clockA', 4: 'clockB', 5: 'swingHeavy' }, ev: { 7: 'crash' }, hit: { 6: [18, -48, 62, 40], 7: [14, -24, 70, 24] }, keys: [[7, { tilt: -7, open: 0.2, hh: [30, 170], ey: 2 }], ...[0, 1, 2, 3].map((i) => [9, rear(i)]), [4, { tilt: 14, open: 0.8, pd: [-20, 20], hh: [0, 0], ey: 2, mo: 1 }], [3, { tilt: 62, open: 0.4, hh: [0, 0], ey: 2, mo: 1 }], [4, { ...FLAT, ey: 2, mo: 1 }], [4, { ...FLAT, up: 2, tilt: 88 }], [30, FLAT], [8, { ...FLAT, tilt: 82, ey: 1 }], [8, { ...FLAT, tilt: 88, ey: 0 }], [7, { tilt: 58, open: 0.2, hh: [-70, 80], ey: 1 }], [6, { tilt: 26, open: 0.1, hh: [-60, 70], ey: 2 }], [6, { tilt: -6, hh: [-56, 60], ey: 0 }], [6, { tilt: 3, hh: [-52, 52] }]] },
  // the blade drawn up short across its own face
  guard: { sfx: { 0: 'door' }, keys: [[4, { tilt: -3, open: 0.8, pd: [110, 14], hh: [-70, 70] }], ...[0, 1].map((i) => [14, { tilt: -8 - i, open: 0.8, pd: [158 + i * 3, 13], hh: [-80, 80], ey: 0 }]), [4, { tilt: -3, open: 0.6, pd: [100, 14], hh: [-70, 70] }]] },
  jolt: { sfx: {}, keys: [[4, { x: -3, tilt: -15, open: 1, pd: [176, 12], hh: [-100, 100], ey: 0 }], [5, { x: -2, tilt: -4, open: 0.6, pd: [150, 13], hh: [-70, 84], ey: 0 }], [4, { tilt: -3, open: 0.5, pd: [90, 14], hh: [-60, 60] }]] },
  hurt: { sfx: { 0: 'knock' }, keys: [[3, { x: -2, tilt: -12, open: 0.7, sw: 3, hh: [-110, 20], ey: 2, mo: 1 }], [6, { tilt: 7, open: 0.3, sw: -3, hh: [10, 130], ey: 0 }], [5, { tilt: -3, sw: 2, hh: [-40, 70], ey: 1 }]] },
  jump: { keys: [[6, { tilt: 4, hh: [-60, 60], ey: 0 }], [8, { tilt: -7, open: 0.3, hh: [-30, 30], ey: 2, sw: 3 }], [8, { tilt: 5, open: 0.4, hh: [-20, 20], ey: 2, mo: 1, sw: -3 }]] },
  land: { sfx: { 0: 'thud' }, keys: [[4, { tilt: -4, open: 0.3, hh: [-90, 90], ey: 0, sw: 3 }], [6, { tilt: 3, hh: [-70, 70], sw: -2 }]] },
  // it stops; it goes over on its back, and its works come out of its face
  death: { sfx: { 0: 'clockA', 2: 'slam', 3: 'clank' }, keys: [[6, { x: 0, tilt: -14, open: 0.6, hh: [-140, 60], ey: 2, mo: 1, sw: -3 }], [6, { x: 6, tilt: -46, open: 1, hh: [160, 100], ey: 2, mo: 1, spring: 0.4, pd: [-10, 22] }], [4, { lies: 1, x: 22, tilt: -90, open: 1, hh: [180, 176], ey: 0, spring: 1.4, off: [22, 24, -60] }], [5, { lies: 1, x: 22, tilt: -87, up: 1, open: 0.8, hh: [180, 176], ey: 0, spring: 1, off: [27, 13, -74] }], [40, { lies: 1, x: 22, tilt: -90, open: 0.7, hh: [180, 176], ey: 0, spring: 1.2, off: [30, 4.4, -90] }]] },
};
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: {} });
