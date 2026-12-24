// The Roller Beetle, remade: a dome of six plates, light and dark by turns and rimmed in brass, that shuts into a ball round its own middle. The plates
// run out from the same point standing and rolled, so the ball is plainly the beetle, and the seam where its head went in goes round once a turn.
import { clay, egg, bar, rope, join, STUFF, PAL, INK, bakeTable, casts, stage, S, TAU, lerp, clamp, stride, at3, turn3, go, mul, limb, frame3 } from '../small/_small.mjs';
const B = PAL.FOES_BEASTS, GR = B.beetle, GO = PAL.ENV.gold, EY = B.ember, DK = PAL.FOES_BEASTS.beetle, ST = PAL.PHOBOS.grey, RM = [GR, GO, ST];
export const K = { w: 16, h: 20, back: -90, fore: 1 };
const REST = [9.6, 1, -8.6], C1 = Math.cos;
// p: x; h the middle of the shell over the floor; yaw, nod, lean; cu 0..1 how far shut; ro how far it has rolled (degrees); up 0..1 its head out; hd nod of it; f(i, s) -> a foot [x, up, z]; lit; air: legs loose [splay]; lies
export const paint = (st, f, p) => {
  const c = clay(st), yaw = p.yaw ?? 24, X = p.x || 0, Y = at3(yaw, X), MY = turn3([yaw]), cu = p.cu || 0, T = frame3([X, -(p.h ?? 9.4), 0], [yaw, p.nod || 0, p.lean || 0]), ro = ((p.ro || 0) * Math.PI) / 180, lit = p.lit ?? 1, away = yaw > 90;
  const leg = (i, s) => { if (cu > 0.6) return; const far = (s < 0) !== away, k2 = p.kick && i === 2, A = T.p(k2 ? [-8, 5.6, s * 4.4] : [[7, 0, -6.4][i], 3, s * 4.4]); let F, n; if (p.air !== undefined && !p.fold) { const w = S((p.w || 0) + i * 2.1 + s) * p.air; F = T.p([[10, 1, -9][i] + w * 2, 10 + (i & 1) + w, s * (7 + w)]); n = T.on([0, 0, 0], [[1, 0, -1][i], 0.4, s]).at.map((v, j) => v - T.at[j]); } else { const v = (p.f && p.f(i, s)) || [REST[i], 0]; F = Y([v[0] + (s < 0 ? [-2.6, -2, 2][i] : 0), v[1] - 1, s * (v[2] ?? 7.6)]); n = go(MY, [[0.7, 0.1, -0.7][i], -1, s * 0.6]); if (p.fold) { F = T.p([[4.4, 0.6, -4][i], 7.4, s * 0.8]); n = T.on([0, 0, 0], [[0.5, 0, -0.5][i], 0.7, s]).at.map((v, j) => v - T.at[j]); } }
    limb(c, A, F, k2 ? [6.6, 8.6] : [5.4, 6.4], k2 ? go(MY, [-0.9, -0.35, s * 0.3]) : n, [1.9, 1.5, 0.6], { R: GR, d: far ? -3 : -1, lo: far ? 0 : 1, id: (far ? 1 : 24) + i, k: 0.4, size: 1, ramps: RM, th: STUFF.matte }); };
  // the head: a flat shovel of a brow, one horn off it curling up, a coal of an eye
  const head = () => { const up = (p.up ?? 1) * (1 - cu); if (up < 0.12) return; const H = T.on([p.hd || 0, 0, 0], [lerp(6, 12.6, up), 2.6, 0]), h = c.body({ f: join(0.8, egg([0.6, 0, 0], [4.3, 3.7, 4.2]), egg([3.8, 1.8, 0], [2.6, 1.3, 3.6], [0, 20, 0])), at: H.at, M: H.M, mid: [1.6, 0.6, 0], r: 6.4, R: GR, d: 0, lo: 1, th: STUFF.wet, id: 40, ramps: RM, tone: ({ x, y }) => (x > 3.6 && y > 1 ? { R: GO, d: -1 } : y > 2.2 ? -2 : 0) });
    c.body({ f: rope([[2.4, -2.6, 0], [5.4, -5.4, 0], [6, -9.6, 0], [4.4, -13, 0]], [1.9, 1.6, 1.1, 0.3]), at: H.at, M: H.M, mid: [4.6, -7.4, 0], r: 8, R: GO, d: 0, lo: 1, th: STUFF.wet, id: 41, ramps: RM, tone: ({ y }) => (y > -4.4 ? { R: GR, d: 0 } : 0) });
    c.dot(h, [2.2, -0.8, away ? -3 : 3], lit <= 0 ? [[0, 0, INK], [1, 0, INK], [2, 0, INK]] : [[0, 0, EY[lit > 1 ? 5 : 4]], [1, 0, EY[lit > 1 ? 4 : 3]], [0, 1, EY[2]], [1, 1, INK], [-1, 0, INK], [0, -1, INK], [1, -1, INK], [2, 0, INK]], 6, [40]); };
  for (const i of [2, 0, 1]) leg(i, away ? 1 : -1); if (away) head();
  // the shell: six plates out from one point, a rim of brass where it ends; shut, the rim is the seam
  const R0 = lerp(13, 11.6, cu), yy = lerp(3.4, 14, cu), N = 6;
  if (cu < 0.9) c.body({ f: egg([0, 3, 0], [lerp(10.6, 9, cu), 3.4, 7.4]), at: T.at, M: T.M, mid: [0, 3, 0], r: 11, R: GR, d: -3, lo: 0, th: STUFF.matte, id: 10, ramps: RM, tone: ({ x }) => ((x + 60) % 3 < 0.8 ? -1 : 0) });
  c.body({ f: (() => { const g = egg([0, 0, 0], [R0, lerp(11.4, 11.6, cu), lerp(9.6, 10.6, cu)]); return (x, y, z) => Math.max(g(x, y, z), y - yy); })(), at: T.at, M: T.M, mid: [0, 0, 0], r: 14.4, R: GR, d: 0, lo: 0, th: STUFF.wet, id: 12, ramps: RM, tone: ({ x, y, z }) => { const oy = lerp(5, 0, cu), a = Math.atan2(-(y - oy), x) + ro, r = Math.hypot(x, y - oy), g = (((a / TAU) * lerp(8, N, cu) + 80.1) % 1), k = Math.floor((a / TAU) * lerp(8, N, cu) + 80.1) & 1;
    if (cu < 0.6 && y > yy - 1.9) return y > yy - 0.6 ? { R: GO, d: p.fold ? -3 : -2 } : { R: GO, d: p.fold ? -2 : 1 };
    if (cu >= 0.6) { const q = (((a + 0.6) % TAU) + TAU) % TAU, rim = Math.hypot(x, y), w = q < 1.35 ? 2.3 * Math.sin(Math.pow(1 - q / 1.35, 0.7) * 1.7) : 0;   // the horn laid along the edge, thick at the root; the brow folded in beside it; the seam that shuts on them
      if (rim > 9.7 - w && rim < 9.9 && w > 0.4) return { R: GO, d: rim > 9.3 - w * 0.4 ? 1 : -1 }; if (rim > 9.1 - w && rim < 10.5 && w > 0.4) return -3; if (q > 5.35 && rim > 5.4 && rim < 10.2) return q < 5.5 || rim < 6.4 ? -3 : 1; if (q > 5.2 && q < 5.42 && rim > 1.6) return -3; }
    return g * r < 0.9 ? -3 : g * r < 1.9 ? 1 : k ? -1 : 0; } });
  if (!away) head(); for (const i of [2, 0, 1]) leg(i, away ? -1 : 1);
  const { box: b } = c.bake(); return { lies: p.lies, body: p.body || [X - 13, -Math.min(24, (p.h ?? 9.4) + 11.4), 28, Math.min(24, (p.h ?? 9.4) + 11.4)], keep: (k) => k === EY[5] || k === EY[4] || k === EY[3], ...(b ? {} : {}) };
};
const gait = (t, R = 4, L = 3) => (i, s) => { const q = stride(t + ((i + (s > 0 ? 1 : 0)) % 2) * 0.5, R, L, 0.55); return [REST[i] + q[0], q[1]]; }, sp = (dx, k = 1) => (i) => [REST[i] * k + dx, 0];
const ball = (a, o = {}) => ({ cu: 1, h: 11.4, ro: a, yaw: 14, body: [-11, -22, 22, 22], ...o }), dome = (o = {}) => ({ h: 4.4, up: 0.1, cu: 0, f: sp(0, 0.5), ...o });
const over = (w, o = {}) => ({ lean: 180, h: 10.2, air: 1, w, yaw: 24, lit: 1, up: 0.8, body: [-13, -20, 26, 20], ...o });
const rump = (i, o = {}) => ({ kick: 1, yaw: 150, h: 11 + i * 0.4, nod: -22, hd: -6, x: 2, f: (j, s) => (j === 2 ? [-17 - (s > 0 ? i : 1 - i) * 3, -(s > 0 ? i : 1 - i) * 6, 6] : [REST[j] * 0.8, 0]), ...o });
const TABLE = {
  idle: { loop: true, keys: [[10, {}], [9, { h: 9.9, hd: -4 }], [10, { h: 10.1, hd: -7 }], [9, { h: 9.8, hd: -3 }]] },
  walk: { loop: true, speed: 0.72, keys: [0, 1, 2, 3, 4, 5].map((i) => [3, { h: 9.4 + (i % 3 === 1 ? 0.7 : 0), nod: S((i / 6) * TAU) * 1.5, hd: S((i / 6) * TAU) * 4, f: gait(i / 6) }]) },
  // the head goes in under the rim, the back humps up, and it shuts
  attack: { sfx: { 0: 'tick', 3: 'clank' }, keys: [[6, { h: 8, up: 0.8, hd: 14, f: sp(0, 1.05) }], [7, { h: 10.6, nod: 14, up: 0.5, hd: 24, cu: 0.2, f: sp(0, 0.8), lit: 2 }], [6, { h: 11, nod: 20, up: 0.3, hd: 30, cu: 0.5, f: sp(1, 0.6), ro: 10, lit: 2 }], [7, ball(30)]] },
  roll: { loop: true, sfx: {}, keys: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [3, ball(30 + i * 45)]) },
  open: { sfx: { 0: 'clank' }, keys: [[7, ball(24, { cu: 0.55, h: 11, up: 0.4, f: sp(0, 0.7) })], [7, { h: 10.4, cu: 0.15, up: 0.7, hd: 16, f: sp(0, 0.9) }], [7, { h: 9, hd: 4 }]] },
  // on its back where the second wall left it, all six legs going
  dazed: { loop: true, sfx: {}, keys: [0, 1, 2, 3].map((i) => [6, over(i * 1.57, { nod: S(i * 1.57) * 5, hd: S(i * 1.57) * 8 })]) },
  right: { sfx: { 0: 'tick', 2: 'land' }, keys: [[5, over(1, { nod: -22, h: 11 })], [5, { lean: 96, h: 13, air: 0.6, up: 0.7 }], [6, { h: 8, hd: 6, f: sp(0, 1.1) }]] },
  // new: about face, rump up, hind legs scrubbing at the floor; then it flings what it has scraped together over its own back at him
  kick: { tell: [1, 'glint', 36, [-10, -28, 8, 8]], sfx: { 0: 'step', 1: 'grind', 2: 'grind', 3: 'grind', 4: 'dash' }, keys: [[6, { yaw: 92, h: 9.6, f: sp(0, 0.7) }], ...[0, 1, 0].map((i) => [12, rump(i)]), [3, rump(0, { h: 12.6, nod: -30, cast: ['peb', 14, 20], f: (j) => (j === 2 ? [-26, -14, 6] : [REST[j] * 0.8 + 1, 0]) })], [8, rump(0, { h: 12, nod: -26, f: (j) => (j === 2 ? [-24, -9, 6] : [REST[j] * 0.8 + 1, 0]) })], [6, { yaw: 150, h: 9 }], [6, { yaw: 92, h: 9.4, f: sp(0, 0.7) }], [4, {}]] },
  // down flat, all of it in under the brass
  guard: { sfx: { 0: 'clank' }, keys: [[4, { h: 6.4, up: 0.5, hd: 8, f: sp(0, 0.8) }], [14, dome()], [14, dome({ h: 4.2 })], [4, { h: 7.6, up: 0.8 }]] },
  jolt: { sfx: {}, keys: [[4, dome({ x: -3, nod: -8, h: 5.4 })], [5, dome({ x: -1, h: 4 })], [4, { h: 7, up: 0.6 }]] },
  // a heavy blow under the rim: over it goes
  tip: { sfx: { 0: 'clank', 2: 'thud' }, keys: [[4, { h: 10, nod: -40, x: -3, up: 0.8, hd: -20, lit: 2, f: (i) => [REST[i] - 3, i === 0 ? 10 : i === 1 ? 4 : 0] }], [4, { h: 15, nod: -104, x: -6, air: 1, w: 1, up: 0.8, lit: 2 }], [5, over(2, { x: -5, nod: 8 })]] },
  hurt: { sfx: { 0: 'tick' }, keys: [[4, { x: -4, h: 11, nod: -17, hd: -16, lit: 0.5, f: (i) => [REST[i], i === 0 ? 5 : 0] }], [6, { x: -2, h: 8.4, nod: 5, hd: 10 }]] },
  hurtB: { sfx: { 0: 'clank' }, keys: [[4, ball(12, { x: -3, h: 12.4, cu: 0.86, up: 0 })], [6, ball(30, { x: -1 })]] },
  jump: { keys: [[4, { h: 7, f: sp(0, 1.1) }], [6, { h: 13, nod: -12, f: (i) => [REST[i] * 0.85 - 2, [6, 3, 0][i]] }], [6, { h: 13, nod: 6, f: (i) => [REST[i], [5, 3, 5][i]] }]] },
  land: { sfx: { 0: 'tick' }, keys: [[4, { h: 6.6, f: sp(0, 1.14) }], [6, { h: 8.6 }]] },
  // it rocks up, goes over on its back, and its legs fold in one after another
  death: { sfx: { 0: 'squelch', 2: 'thud', 3: 'tick' }, keys: [[5, { x: -3, h: 11, nod: -32, hd: -20, lit: 2, f: (i) => [REST[i] - 2, i === 0 ? 9 : i === 1 ? 3 : 0] }], [5, { x: -5, h: 15, nod: -110, air: 1, w: 1, lit: 0.5 }], [5, over(2, { x: -5, nod: 14, lit: 0, up: 0.9 })], [6, over(3, { x: -5, nod: -5, air: 0.5, lit: 0, up: 1, hd: 14, lies: 1 })], [40, over(0, { x: -5, air: 0, lit: 0, up: 1, hd: 20, lies: 1, fold: 1 })]] },
};
const peb = (i) => { const s = stage({ w: 8, h: 8, n: 4 }, { name: 'peb', j: i }), c = clay(s), o = s.P([0, -20]).map(Math.round); c.body({ f: join(0.6, egg([0, 0, 0], [3.3, 2.7, 3]), egg([1.2, -1, 0], [2, 1.9, 2])), at: [0, -20, 0], turn: [20, i * 90, 0], mid: [0, 0, 0], r: 4.4, R: ST, d: 0, lo: 2, th: STUFF.stone, id: 1, tone: ({ x, y }) => (x + y > 2 ? -2 : 0) }); c.bake(); const L = s.frame.img; L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { peb: [0, 1, 2, 3].map(peb) } });
void [bar, mul, clamp, C1, DK];
