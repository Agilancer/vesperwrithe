// The Cheval Glass, remade: a tall oval glass in a gilt frame, hung on two pins between two turned posts, and in it a white lady who is not
// in the room. She looks out of it; she throws the glass at him out of her own face; and she can lean out of it.
import { clay, egg, ball, bar, rope, box, slab, join, STUFF, PAL, INK, stage, bakeTable, S, TAU, lerp, turn3, go, mul } from '../small/_small.mjs';
const { ENV: E, PHOBOS: P, FOES_DEAD: FD } = PAL, WD = E.wood, GO = E.gold, GL = E.glass, PO = FD.porcelain, FR = P.frost, FL = E.flame, BL = P.blood, K0 = P.black[0];
export const K = { w: 11, h: 54, back: -90 };
const YAW = 72, C0 = Math.cos, RM = [WD, GO, GL, PO, FR, BL], RY = 15, RZ = 10.6, CY = -37, SH = [GL[2], FR[4], FR[5], PO[5]], EYE = FL[2], oval = (y, z) => Math.hypot(y / RY, z / RZ);
const ring = Array.from({ length: 27 }, (_, i) => { const a = (i / 26) * TAU; return [0, S(a) * RY, C0(a) * RZ]; });
const turned = [[0, 1.9], [-3, 2.5], [-8, 2.6], [-10, 1.7], [-12, 2.3], [-14, 1.6], [-24, 1.35], [-34, 1.5], [-36.4, 2.1], [-38.6, 1.5], [-47, 1.35], [-48.6, 1.9]];
// p: x, up; turn it on its feet, rock it from post to post, tilt it on ahead; sw how far the glass has swung on its pins (180: its back is to him); br 1 the glass is out of it; ck cracks 0..3, hot: they glow;
//    fc her face: { pr how hard she is against the glass, ey 0 shut 1 2 ablaze, mo her mouth, lk looks aside }; fing: her fingers over the rim; out: [x, up, reach, w] she leans out of it so far;
//    posts [far, near] how far each has fallen, ov [x, up, lean, roll] the oval off its pins; bits: glass on the floor, or in the air, [x, up, turn]
export const paint = (st, f, p) => {
  const c = clay(st), yaw = YAW + (p.turn || 0), M = turn3([yaw, p.tilt || 0, p.rock || 0]), at = [p.x || 0, -(p.up || 0), 0], w = p.w || 0, fc = p.fc || {}, PF = p.posts;
  const post = (s) => { const an = PF ? PF[s < 0 ? 0 : 1] : 0, m = PF ? mul(M, turn3([0, 0, 0])) : M, A = go(M, [0, -2, s * 14.4], at), Q = an ? { at: [A[0], Math.min(A[1], -2.6), A[2]], M: mul(turn3([yaw * 0.35, an, 0]), turn3([0])) } : { at: A, M: m }, o = { ...Q, d: s < 0 ? -1 : 0, lo: 1, ramps: RM };
    c.body({ ...o, f: join(0.4, ...turned.slice(1).map(([y, r], i) => bar([0, turned[i][0], 0], [0, y, 0], turned[i][1], r))), mid: [0, -24, 0], r: 28, R: WD, th: STUFF.wood || STUFF.matte, id: 10 + s, tone: ({ x, y, z }) => (Math.abs(y + 10.6) < 0.5 || Math.abs(y + 14.4) < 0.5 || Math.abs(y + 35) < 0.5 ? -2 : S(Math.atan2(z, x) * 3 + y * 0.12) > 0.86 ? -1 : 0) });
    // a foot fore and aft, its toe turned up
    for (const k of [-1, 1]) c.body({ ...o, f: rope([[0, -3.4, 0], [k * 3.6, -2.6, 0], [k * 6.4, 0.4, 0], [k * 8, -0.2, 0]], [2.2, 1.9, 1.4, 1.3]), mid: [k * 4, -1.6, 0], r: 7, R: WD, th: STUFF.matte, id: 14 + s * 2 + (k > 0 ? 1 : 0) });
    c.body({ ...o, f: join(0.3, egg([0, -51, 0], [1.9, 2.5, 1.9]), bar([0, -48.8, 0], [0, -48.2, 0], 2.1), ball([0, -54, 0], 0.7)), mid: [0, -51, 0], r: 4.4, R: GO, d: s < 0 ? -1 : 0, th: STUFF.metal, id: 20 + s }); };
  post(-1);
  // the stretcher between them, turned like the posts
  if (!PF) c.body({ at, M, f: join(0.3, bar([0, -10, -13.4], [0, -10, 13.4], 1.2), egg([0, -10, 0], [1.8, 1.8, 2.8]), ball([0, -10, -6], 1.6), ball([0, -10, 6], 1.6)), mid: [0, -10, 0], r: 14, R: WD, d: 0, lo: 1, ramps: RM, th: STUFF.matte, id: 24 });
  // the oval, on its pins
  const sw = p.sw || 0, O = p.ov ? { at: [p.ov[0] + (p.x || 0), -p.ov[1], 6], M: mul(turn3([yaw, 0, 0]), turn3([0, p.ov[2] || 0, p.ov[3] || 0])) } : { at: go(M, [0, CY, 0], at), M: mul(M, turn3([0, sw, 0])) }, o = { ...O, ramps: RM, lo: 1 }, IN = (g, x0 = -3, k = 0.96) => (x, y, z) => Math.max(g(x, y, z), (oval(y, z) - k) * RZ, x0 - x);
  if (!p.ov) for (const s of [-1, 1]) c.body({ at, M, f: bar([0, CY, s * (RZ + 0.6)], [0, CY, s * 14.4], 0.9, 1.2), mid: [0, CY, s * 11], r: 4, R: GO, d: 0, lo: 1, th: STUFF.metal, id: 26 + s });
  c.body({ ...o, f: join(0, rope(ring, ring.map(() => 1.75)), ...[0, 6.5, 13, 19.5].map((i) => { const a = (i / 26) * TAU; return ball([0.6, S(a) * RY, C0(a) * RZ], 2); })), mid: [0, 0, 0], r: 18.6, R: GO, d: -1, th: STUFF.metal, id: 30, tone: ({ x, y, z }) => { const r = oval(y, z), a = Math.atan2(y / RY, z / RZ); return r < 0.97 && x > 0 ? -2 : S(a * 26) > 0.62 && r > 1 ? -1 : 0; } });
  // a shell for a crest
  c.body({ ...o, f: join(0.1, ...[-2, -1, 0, 1, 2].map((i) => bar([0.4, -RY - 0.6, i * 0.9], [0.4, -RY - 5.4 + Math.abs(i) * 1.1, i * 2.2], 0.8, 1.15))), mid: [0.4, -RY - 3, 0], r: 7, R: GO, d: -1, lo: 1, th: STUFF.metal, id: 31, gap: 4 });
  // the boards behind it, a batten across, nails
  c.body({ ...o, f: IN(box([-1.4, 0, 0], [1, RY, RZ], 0.2), -9), mid: [-1.4, 0, 0], r: 17, R: WD, d: -1, th: STUFF.matte, id: 32, tone: ({ x, y, z }) => { const e = ((z + 30) % 4.4) < 0.7; return x > -1 ? { c: e ? WD[0] : WD[1] } : e ? -2 : S(y * 0.5 + Math.floor((z + 30) / 4.4) * 2.4) > 0.8 ? -1 : 0; } });
  for (const y of [-7, 7]) c.body({ ...o, f: box([-3, y, 0], [0.8, 1.5, RZ * 0.86], 0.3), mid: [-3, y, 0], r: 9.4, R: WD, d: 0, th: STUFF.matte, id: y < 0 ? 33 : 34, tone: ({ z }) => (Math.abs(Math.abs(z) - 5) < 0.6 ? { c: E.iron[5] } : 0) });
  if (!p.br) {
    // the glass: a dark blue room with a cold light in it, and she stands at the front of it
    const lk = (fc.lk || 0) * 0.8, pr = fc.pr || 0, y0 = 0.6 + pr * 0.4; const g = c.body({ ...o, f: IN(box([0, 0, 0], [0.6, RY, RZ], 0.1)), mid: [0, 0, 0], r: 17, R: GL, d: 0, th: STUFF.glass || STUFF.matte, id: 35, tone: ({ y, z }) => { const r = oval(y, z), u = y + z * 0.9; return { c: r > 0.9 ? GL[0] : u < -13.6 && u > -16 ? GL[4] : u < -9.8 && u > -12.6 ? GL[3] : y < -6 ? GL[2] : y < 4 ? GL[1] : GL[0] }; } });
    if (!p.out) {
      c.body({ ...o, f: IN(join(1, egg([0.6, y0 - 3, lk], [1.6, 8.4, 7.6]), egg([0.4, y0 + 5, lk * 0.6 - 5], [1.2, 7.4, 2.7]), egg([0.4, y0 + 5, lk * 0.6 + 5], [1.2, 7.4, 2.7])), -1), mid: [0.4, y0, 0], r: 13, R: FR, d: -2, lo: 0, th: STUFF.matte, id: 36, tone: ({ y, z }) => (S(z * 2.2 + y * 0.3) > 0.5 ? -1 : 0) });
      const h = c.body({ ...o, f: IN(join(0.7, egg([1.4, y0 - 2.6, lk], [1.9 + pr * 0.5, 5.8, 5.2]), egg([1.4, y0 + 2.4, lk], [1.7, 3.8, 3.4]), bar([2.6, y0 - 2, lk * 1.3], [3.6, y0 + 0.4, lk * 1.4], 0.5, 0.8), bar([0.4, y0 + 5, lk * 0.6], [0.2, y0 + 9, 0], 1.9, 2.1), egg([0.2, y0 + 12, 0], [1, 2.4, 6.6])), -1), mid: [1.4, y0, 0], r: 12, R: PO, d: 0, lo: 1, th: STUFF.skin, id: 37, tone: ({ y, z }) => (y > y0 + 9.6 ? { R: BL, d: -2, th: STUFF.matte } : y > y0 + 6 ? -2 : (Math.abs(z - lk) > 2.7 && y > y0 - 0.6 && y < y0 + 3.6) || Math.abs(z - lk) > 4.4 ? -1 : z - lk < -3 ? -1 : 0) });
      const mo = fc.mo || 0, hot = fc.ey === 2, r1 = hot ? FL[4] : BL[4], L = fc.ey === 0 ? [-4, -3, -2, 1, 2, 3].map((x) => [x, 0, PO[1]]) : [...[-4, -3, -2, 1, 2, 3].map((x) => [x, -1, K0]), [-4, 0, PO[1]], [-3, 0, r1], [-2, 0, EYE], [1, 0, EYE], [2, 0, r1], [3, 0, PO[1]], ...[-3, -2, 1, 2].map((x) => [x, 1, hot ? BL[2] : PO[2]]), ...(hot ? [[-3, 2, BL[3]], [2, 2, BL[3]], [-3, 3, BL[2]]] : [])];
      c.dot(h, [2.8, y0 - 2, lk], [...L, [-1, 2, PO[3]], [-1, 3, PO[2]], [0, 3, PO[2]], ...(mo > 0.4 ? [[-1, 5, BL[2]], [0, 5, BL[2]], ...[6, 7].flatMap((y) => [[-2, y, BL[2]], [-1, y, K0], [0, y, K0], [1, y, BL[2]]]), [-1, 8, BL[2]], [0, 8, BL[2]]] : [[-2, 5, BL[2]], [-1, 5, BL[3]], [0, 5, BL[3]], [1, 5, BL[2]], [-1, 6, PO[2]], [0, 6, PO[2]]])], 9, [37]);
      if (pr > 0.5) for (const s of [-1, 1]) c.body({ ...o, f: join(0.2, egg([1.6, 7.4, s * 4.6], [0.7, 1.9, 1.6]), ...[-1, 0, 1].map((k) => bar([1.8, 6.4, s * 4.6 + k * 1.1], [1.8, 3.6, s * 4.8 + k * 1.7], 0.62, 0.5))), mid: [1.7, 6, s * 4.6], r: 5, R: PO, d: 0, lo: 1, th: STUFF.skin, id: 38 + (s > 0 ? 1 : 0) });
    }
    // it cracks before it goes
    const ck = p.ck || 0; if (ck) c.dot(g, [1, -1, 0], [[0, 0], [1, -1], [2, -2], [3, -2], [-1, 1], [-2, 2], ...(ck > 1 ? [[4, -3], [5, -4], [-3, 3], [-3, 4], [-1, -1], [-2, -2], [-3, -4], [1, 1], [2, 3]] : []), ...(ck > 2 ? [[-4, -5], [-4, -7], [3, 4], [4, 6], [-4, 5], [-5, 7], [6, -5], [0, 5], [0, 7]] : [])].map(([x, y]) => [x, y, p.hot ? FL[4] : PO[5]]), 99, [35, 36, 37]);
  } else {
    // teeth of it left round the rim
    for (const [i, [a, l]] of [[0.3, 4], [1.1, 3], [1.9, 5], [2.8, 3.4], [3.7, 4.4], [4.5, 3], [5.4, 5]].entries()) { const R0 = [S(a) * RY * 0.95, C0(a) * RZ * 0.95], q = (d, k) => [0, R0[0] - S(a + k) * d, R0[1] - C0(a + k) * d]; c.body({ ...o, f: (x, y, z) => slab([[R0[1] - S(a) * 1.7, R0[0] + C0(a) * 1.7], [R0[1] + S(a) * 1.7, R0[0] - C0(a) * 1.7], [q(l, 0.2)[2], q(l, 0.2)[1]]], 0.35, 0.1)(z, y, x - 0.3), mid: [0, R0[0], R0[1]], r: 6, R: SH, d: i & 1 ? 1 : 0, lo: 0, th: STUFF.metal, id: 60 + i }); }
  }
  // her fingers, over the bottom of the rim
  if (p.fing) for (const s of [-1, 1]) for (const k of [-1, 0, 1]) { const z = s * 4.4 + k * 1.5, y = RY * Math.sqrt(1 - (z / RZ) ** 2); c.body({ ...o, f: rope([[1, y - 1.8, z], [2.3, y - 0.4, z], [2.2, y + 1.7, z * 1.02]], [0.75, 0.8, 0.5]), mid: [2, y, z], r: 4, R: PO, d: 1, lo: 2, th: STUFF.skin, id: 44 + s * 3 + k }); }
  // and out of it: her head on its long neck, her hair and her two sleeves streaming after
  if (p.out) { const [X, U, re, g] = p.out, r0 = O.at, HX = [X, -U, 7], k = (t, y, z) => [lerp(r0[0] + 2, HX[0], t), lerp(r0[1], HX[1], t) + y, lerp(4, 7, t) + z], q = { at: [0, 0, 0], ramps: RM }, body = [k(0, 1, 0), k(0.34, 2.4 + S(g) * 0.8, 0), k(0.66, 1.6, 0), k(0.88, 1.8, 0)];
    c.body({ ...q, f: rope(body, [4.6, 3.4, 2.4, 1.6]), mid: k(0.45, 2, 0), r: (X - r0[0]) * 0.56 + 6, R: FR, d: -1, lo: 0, th: STUFF.matte, id: 70, tone: ({ x, y }) => (S(y * 2 + x * 0.3 + g) > 0.55 ? -1 : 0) });
    for (const s of [-1, 1]) { const e = [HX[0] + 3 + re * 9 + (s > 0 ? -2 : 1), HX[1] + (s > 0 ? 5.4 : -1.6), 7 + s * 5], m = [lerp(k(0.3, 0, 0)[0], e[0], 0.5), HX[1] + (s > 0 ? 7.4 : 1.8), 7 + s * 6]; c.body({ ...q, f: rope([k(0.26, 2, s * 2), m, e], [2.2, 2, 1.3]), mid: m, r: 17, R: FR, d: s < 0 ? -2 : 0, lo: s < 0 ? 0 : 1, th: STUFF.matte, id: 72 + s, tone: ({ x }) => (S(x * 1.1 + g) > 0.7 ? -1 : 0) }); c.body({ ...q, f: join(0.3, egg([0.6, 0, 0], [1.9, 1.5, 1.6]), ...[-1, 0, 1].map((j) => rope([[1.6, j * 0.9, j * 0.6], [4, j * 1.8 - 0.4, j], [6, j * 2 + 1, j]], [0.75, 0.65, 0.4]))), at: e, M: turn3([18, s > 0 ? 4 : -6, 0]), mid: [3, 0, 0], r: 7, R: PO, d: s < 0 ? -1 : 1, lo: 1, th: STUFF.skin, id: 75 + s }); }
    for (let i = 0; i < 4; i++) { const y = -3.4 + i * 2, a = [HX[0] - 2, HX[1] + y, 7 + (i & 1 ? 3 : -2)], e = [HX[0] - 13 - (i & 1) * 4, HX[1] + y * 1.5 - 2 + S(g * 1.4 + i * 1.6) * 2, a[2]]; c.body({ ...q, f: rope([a, [(a[0] + e[0]) / 2, a[1] - 1 + S(g + i), a[2]], e], [2.4, 1.8, 0.4]), mid: [(a[0] + e[0]) / 2, a[1], a[2]], r: 12, R: FR, d: -2, lo: 0, th: STUFF.matte, id: 80 + i }); }
    const H = { at: HX, M: turn3([26, 4, 0]) }, h = c.body({ ...q, ...H, f: join(0.8, egg([0, -1, 0], [3.7, 4.4, 3.5]), egg([1.4, 2.6, 0], [2.4, 2.8, 2.4]), bar([3.2, -1, 0], [4.8, 0.8, 0], 0.5, 0.7)), mid: [0.6, 0, 0], r: 7.4, R: PO, d: 1, lo: 1, th: STUFF.skin, id: 90 }); c.body({ ...q, ...H, f: join(1, egg([-1.6, -2.2, 0], [3.8, 4.6, 4])), mid: [-1.6, -2, 0], r: 7, R: FR, d: -2, lo: 0, th: STUFF.matte, id: 91, tone: ({ x, y }) => (S(x * 1.4 - y * 1.8) > 0.6 ? 1 : 0) });
    c.dot(h, [3, -0.6, 1.4], [[-2, -1, K0], [-1, -1, K0], [0, -1, K0], [2, -1, K0], [-2, 0, K0], [-1, 0, FL[4]], [0, 0, EYE], [2, 0, EYE], [-1, 1, BL[3]], [0, 3, BL[2]], [1, 3, BL[2]], [0, 4, K0], [1, 4, K0], [0, 5, K0], [1, 5, K0], [0, 6, BL[2]]], 9, [90]); }
  post(1);
  for (const [i, [x, y, a]] of (p.bits || []).entries()) c.body({ f: slab([[-2.2, 0.8], [0.4, -1.5], [2.4, 0.5]], 0.5, 0.1), at: [x + (p.x || 0), -y, 15], M: turn3([20, a, 0]), mid: [0, 0, 0], r: 3, R: SH, d: i & 1, lo: 0, th: STUFF.metal, id: 100 + i });
  const { box: q } = c.bake(), x = p.x || 0; return { lies: p.lies, body: p.body || [Math.max(q[0], x - 14), Math.max(q[1], -56), 28, Math.min(56, q[3])], keep: (v) => v === EYE || v === FL[4] || v === BL[4] };
};
const walk = (i) => ({ turn: [0, 14, 0, -14][i], rock: [0, 5, 0, -5][i], sw: [2, 5, -2, -5][i], up: i & 1 ? 0.8 : 0, w: i, fc: { ey: 1, lk: [0, 1, 0, -1][i] } });
const press = (i) => ({ sw: 7 + (i & 1) * 1.4, rock: (i & 1 ? 1 : -1) * 1, fing: 1, fc: { ey: 2, pr: 1, mo: 1 }, w: i });
const lean = (i, x, u, o = {}) => ({ sw: 5, out: [x, u, o.re ?? 1, i], w: i, ...o });
const TABLE = {
  idle: { loop: true, keys: [[26, { fc: { ey: 1 } }], [14, { fc: { ey: 1, lk: 1 }, sw: 1 }], [5, { fc: { ey: 0, lk: 1 }, sw: 1 }], [14, { fc: { ey: 1, lk: -0.6 }, sw: -1 }]] },
  walk: { loop: true, speed: 0.42, sfx: { 1: 'knock', 3: 'knock' }, keys: [0, 1, 2, 3].map((i) => [8, walk(i)]) },
  jump: { keys: [[6, { rock: 4, sw: -8, fc: { ey: 1 } }], [8, { rock: -4, sw: 12, fc: { ey: 1, lk: 1 } }], [8, { rock: 4, sw: -12, fc: { ey: 1 } }]] },
  land: { sfx: { 0: 'thud' }, keys: [[4, { rock: 3, sw: 10, fc: { ey: 0 } }], [6, { rock: -1, sw: -4, fc: { ey: 1 } }]] },
  // the glass cracks from her brow out; and it goes, all of it, at him
  burst: { sfx: { 0: 'tick', 1: 'grind', 3: 'die' }, ev: { 3: 'shards' }, pt: { 3: [0, -36] }, keys: [[6, { ck: 1, fc: { ey: 1 }, sw: -3 }], [10, { ck: 2, fc: { ey: 2, mo: 1 }, sw: -7 }], [6, { ck: 3, hot: 1, fc: { ey: 2, mo: 1 }, sw: -9 }], [3, { br: 1, sw: 12, bits: [[12, 46, 20], [15, 38, -30], [13, 30, 60], [9, 25, 10]] }], [20, { br: 1, sw: 2 }]] },
  empty: { loop: true, keys: [[12, { br: 1, sw: 1 }], [12, { br: 1, sw: -2 }]] },
  mend: { sfx: { 0: 'glint' }, keys: [[4, { br: 1, bits: [[9, 48, 10], [16, 40, 50], [15, 30, -40], [8, 24, 90]] }], [4, { br: 1, bits: [[5, 44, 30], [9, 38, 70], [8, 32, -20], [4, 28, 60]] }], [4, { ck: 3, fc: { ey: 0 } }], [4, { ck: 2, fc: { ey: 0 } }], [4, { ck: 1, fc: { ey: 1 } }], [4, { fc: { ey: 1 } }]] },
  // her face comes up against the glass and her fingers come over the rim; and then she is out of it to the waist
  reach: { tell: [1, 'heavy', 36, [2, -58, 12, 12]], sfx: { 0: 'creak', 1: 'groan', 3: 'tick', 5: 'swing' }, hit: { 5: [8, -52, 26, 15], 6: [8, -52, 40, 15] }, keys: [[6, { sw: 3, fc: { ey: 2, pr: 0.4 } }], ...[0, 1, 2, 3].map((i) => [9, press(i)]), [3, lean(0, 20, 43, { re: 0.5 })], [5, lean(1, 32, 43)], [12, lean(2, 31, 40, { re: 0.7 })], [6, lean(3, 19, 38, { re: 0.2 })], [6, { sw: -4, fc: { ey: 0 } }]] },
  // the glass goes right over on its pins, and there is only the back of it
  guard: { sfx: { 0: 'creak' }, keys: [[4, { sw: -62, fc: { ey: 1 } }], [14, { sw: 180, turn: 0 }], [14, { sw: 183, rock: 1 }], [4, { sw: -62, fc: { ey: 1 } }]] },
  jolt: { sfx: {}, keys: [[4, { x: -3, sw: 168, rock: -5 }], [5, { x: -1, sw: 190, rock: 3 }], [3, { sw: 120 }]] },
  hurt: { sfx: { 0: 'creak' }, keys: [[3, { x: -3, rock: -6, sw: -14, ck: 1, fc: { ey: 0, mo: 1 } }], [6, { x: -1, rock: 3, sw: 7, fc: { ey: 0 } }]] },
  // it goes to pieces: the glass first, then the posts of it, one each way
  death: { sfx: { 0: 'die', 2: 'clank', 3: 'thud' }, keys: [[5, { rock: -4, sw: -12, ck: 3, hot: 1, fc: { ey: 0, mo: 1 } }], [5, { br: 1, posts: [-14, 14], ov: [0, 33, -8, 6], bits: [[14, 40, 20], [-12, 34, -30], [17, 26, 60], [-9, 20, 10], [8, 18, 40]] }], [5, { br: 1, posts: [-48, 50], ov: [0, 19, -22, 12], bits: [[19, 20, 80], [-15, 16, 30], [23, 9, 10], [-12, 7, 60], [10, 6, 0]] }], [5, { lies: 1, br: 1, posts: [-86, 87], ov: [-1, 11, -52, 14], bits: [[21, 1.6, 0], [-17, 1.6, 20], [27, 1.4, 0], [-22, 1.6, 0], [13, 1.4, 10]] }], [38, { lies: 1, br: 1, posts: [-89, 89], ov: [-1, 9.4, -58, 14], bits: [[22, 1.4, 0], [-18, 1.4, 14], [28, 1.4, 0], [-24, 1.4, 0], [14, 1.4, 4]] }]] },
};
const shard = (i) => { const s = stage({ w: 8, h: 8, n: 4 }, { name: 'shard', j: i }), c = clay(s), o = s.P([0, -20]).map(Math.round); c.body({ f: slab([[-4.2, 0.4], [-0.6, -2.2], [4.6, 0.2], [0.4, 1.9]], 0.6, 0.2), at: [0, -20, 0], M: turn3([i * 45 + 10, i * 8, i * 40]), mid: [0, 0, 0], r: 5, R: SH, d: i & 1 ? 1 : 0, lo: 0, th: STUFF.metal, id: 1 }); c.bake(); const L = s.frame.img; L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, TABLE, only), shots: { shard: [0, 1, 2, 3].map(shard) } });
