// The city's four thieves (Cutpurse, Knife-thrower, Roof-runner, Bravo): what they share. They stand on the woods' robbers'
// bones and tools (../rogues/_men.mjs, which is theirs and is not edited here) and add a townsman's wardrobe:
//   cloth(L, A, B, M, folds, o)   a cloak, a cape, a skirt: the stuff between two lines of points, its folds running its length
//   leg(L, g, S, far)             a leg in hose or breeches, on one of four shoes: soft | heel | wrap | tall
//   blade(L, w, a, n, o)          a slim straight blade, a lit flat over a dark one, whole pixels at every angle
//   rapier, stamp, hands
import { PAL, LIGHT, INK, Img, R, clamp, lerp, add, sub, dir, len, at, down, tube, shape, frameAt, lay, mk, key, rows, rag, stamp, face, quarter, sweep, walkKey } from '../rogues/_men.mjs';
export * from '../rogues/_men.mjs';
import { strand, whip } from '../servants/_springs.mjs';
export { whip, strand } from '../servants/_springs.mjs';
const { PHOBOS: PH, HERO, ENV, FOES_GARRISON: FG } = PAL;
export const OCHRE = PH.ochre, HOSE = PH.hose, S = HERO.steel, SMEAR = HERO.smear, SPLATE = FG.steel;
export const parse = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);

// ---- cloth between a back edge A and a front edge B (frame px, the same count of points, root first). folds: a string of
// tones across it, or a list of them down its length; o: ends (how far down each part of its width hangs, 0..1), hem: { M, t
// (tones across), w px }, shade(v, k) steps, line: { M, t, at, w } a second band, bow: px its middle hangs below its edges
export function cloth(L, A, B, M, folds, o = {}) {
  const n = A.length - 1, F = Array.isArray(folds) ? folds : [folds], E = o.ends || [1], T = new Img(L.w, L.h), T2 = new Map();
  const cr = (p, i, t) => { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(n, i + 2)], t2 = t * t, t3 = t2 * t; return [0, 1].map((q) => 0.5 * (2 * b[q] + (c[q] - a[q]) * t + (2 * a[q] - 5 * b[q] + 4 * c[q] - d[q]) * t2 + (3 * b[q] - a[q] - 3 * c[q] + d[q]) * t3)); };
  let total = 0; for (let i = 0; i < n; i++) total += Math.max(len(sub(A[i + 1], A[i])), len(sub(B[i + 1], B[i])));
  const NV = Math.ceil(total * 2.5); let x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
  for (let j = 0; j <= NV; j++) { const v = j / NV, z = Math.min(n - 1e-6, v * n), i = Math.floor(z), a = cr(A, i, z - i), b = cr(B, i, z - i), w = len(sub(b, a)), NU = Math.max(2, Math.ceil(w * 2.5));
    for (let q = 0; q <= NU; q++) { const k = q / NU, e = E[clamp(Math.floor(k * E.length), 0, E.length - 1)]; if (v > e) continue; const x = Math.floor(lerp(a[0], b[0], k)), y = Math.floor(lerp(a[1], b[1], k) + (o.bow || 0) * Math.sin(Math.PI * k) * v);
      const row = F[clamp(Math.floor(v * F.length), 0, F.length - 1)]; let Rp = M, c = +row[clamp(Math.floor(k * row.length), 0, row.length - 1)]; if (o.shade) c += o.shade(v, k);
      const left = (e - v) * total; if (o.hem && left < o.hem.w) { Rp = o.hem.M; const t = o.hem.t; c = +t[clamp(Math.floor(k * t.length), 0, t.length - 1)]; } else if (o.line && left > o.line.at && left < o.line.at + o.line.w) { Rp = o.line.M; const t = o.line.t; c = +t[clamp(Math.floor(k * t.length), 0, t.length - 1)]; }
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); T.px(x, y, at(Rp, c)); } }
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { let c = T.get(x, y); if (!c) { const near = [T.get(x - 1, y), T.get(x + 1, y), T.get(x, y - 1), T.get(x, y + 1)].filter(Boolean); if (near.length >= 3) c = near[0]; } if (c) L.px(x, y, c); }
  return T;
}
// the two edges of a cloth from one strand of angles: roots a and b, the strand swings both; da: how far they part
export const pair = (a, b, angs, l, da = 0) => { const A = [a], B = [b]; for (const g of angs) { A.push(add(A[A.length - 1], dir(g - da), l)); B.push(add(B[B.length - 1], dir(g + da), l)); } return [A, B]; };

// a round thing that bends (a hood's tail, a plume) along a strand of angles: it takes the one light whichever way it turns.
// i: its middle tone; fold(s, k): steps of its own
export function bent(L, q, angs, l, ws, M, i, fold) {
  const n = angs.length; rag(L, strand(q, angs, l), ws, M, String(i), [1], { shade: (s, k) => {
    const z = clamp(s * n - 0.5, 0, n - 1), j = Math.min(n - 2, Math.floor(z)), d = dir(lerp(angs[j], angs[j + 1], z - j)), t = 2 * k - 1, e = (d[1] * LIGHT[0] - d[0] * LIGHT[1]) * t; return (e > 0.52 ? 2 : e > 0.16 ? 1 : e < -0.42 ? -1 : 0) + (fold ? fold(s, k, e) : 0); } });
}

// ---- a blade: s px from the fist w along rig angle a, n px of it; o: { from, wide (px of its body), M, tip (px of its point) }
export function blade(L, w, a, n, o = {}) {
  const u = dir(a), steep = Math.abs(u[1]) > Math.abs(u[0]), M = o.M || S, wd = o.wide ?? 2, tip = o.tip ?? 5, f = o.from ?? 3, m = steep ? Math.abs(u[1]) : Math.abs(u[0]), N = Math.round((n - f) * m), q0 = add(w, u, f), sx = Math.sign(u[0]) || 1, sy = Math.sign(u[1]) || 1;
  for (let i = 0; i <= N; i++) { const k = i / m, x = steep ? Math.floor(q0[0] + u[0] * k) : Math.floor(q0[0]) + sx * i, y = steep ? Math.floor(q0[1]) + sy * i : Math.floor(q0[1] + u[1] * k), left = N - i, h = left < tip * 0.45 ? 1 : left < tip && wd > 2 ? wd - 1 : wd, gl = o.gl !== undefined && Math.abs(i / N - o.gl) < 0.1;
    for (let j = 0; j < h; j++) { const t = gl ? 4 : j === 0 ? (i < N * 0.16 ? 3 : 4) : j === h - 1 ? 2 : 3; if (steep) L.px(x - j + (u[0] > 0 ? 0 : 0), y, at(M, steep && u[0] >= 0 ? (j === 0 ? 4 : 2) : t)); else L.px(x, y + j, at(M, t)); } }
}

// ---- legs. S: { cloth, ci, thigh, tmap, calf, boot, bi, shaft, smap, top, foot, cuff: { h, w, M, i }, knee(L, g, far), over(L, g, fm, far) }
const FEET = {
  soft: { out: [[-2.9, 3, 1], [2.5, 3, 1], [3.2, 0.7], [5.4, -0.8], [8, -2.2], [9.8, -3, 1], [9, -4, 1], [-2.8, -4, 1], [-3.5, -1.6]], hi: [[3.2, 0.6], [6.4, -0.8], [8.8, -2.2], [6, -2], [2.8, -0.6]], sole: [[-3.2, -3.4], [8.6, -3.4]] },
  heel: { out: [[-3, 3, 1], [2.8, 3, 1], [3.5, 0.5], [6.2, -0.9], [8.8, -2.2], [9.6, -4, 1], [3, -4, 1], [0.6, -2.4], [-3.4, -2.4, 1]], hi: [[3.4, 0.5], [6.8, -0.7], [9, -2.2], [6, -1.9], [3, -0.6]], sole: [[2.6, -3.4], [9, -3.4]] },
  wrap: { out: [[-2.9, 3, 1], [2.6, 3, 1], [3.2, 0.4], [5.8, -0.9], [7.8, -2], [8.2, -4, 1], [-3, -4, 1], [-3.4, -1]], hi: [[3.4, 0.4], [6.6, -0.8], [8, -2], [5.6, -1.9], [3, -0.7]], sole: [[-3.2, -3.4], [8, -3.4]] },
};
export function leg(L, g, Q, far = 0) {
  const D = (M) => (far ? down(M, far) : M), BT = D(Q.boot), CL = D(Q.cloth), up = sub(g.an, g.kn), n = len(up), a = add(g.kn, up, Q.top), F = FEET[Q.foot], fm = frameAt(g.an, g.pitch);
  tube(L, g.kn, g.an, Q.calf || [[0, 3.1, 2.9], [1, 2.2, 2.2]], CL, Q.ci, { cap0: 3, map: Q.cmap });
  if (Q.foot === 'heel') shape(L, fm, [[-3.4, -1.6, 1], [-0.2, -1.6, 1], [-0.6, -4, 1], [-3.2, -4, 1]], D(Q.heel || Q.boot), Q.heel ? 3 : 1, { sharp: 1, top: 0, under: 0, back: -1 });
  shape(L, fm, F.out, BT, Q.bi, { planes: [[Q.bi - 1, [[-4, 3], [-1.4, 3], [-1.8, -1], [-1, -4], [-4, -4]]], [Q.bi + 1, F.hi]], lines: [[Q.bi - 1, [[1.4, 1.4], [3.2, 0]]], [0, F.sole]], top: 1, under: -2, back: -1 });
  tube(L, a, add(g.an, [0, 0.6]), Q.shaft, BT, Q.bi, { map: Q.smap, cap0: 0, cap1: 0.4 });
  if (Q.over) Q.over(L, g, fm, far);
  if (Q.cuff) { const c = Q.cuff, e = add(a, up, c.h / n), h = Q.shaft[0], z = c.w ?? 0.8, z1 = c.w1 ?? z + 0.3; tube(L, add(a, up, -0.8 / n), e, [[0, h[1] + z, h[2] + z], [1, h[1] + z1, h[2] + z1]], c.M ? D(c.M) : BT, c.i ?? Q.bi + 1, { cap0: 0, cap1: 0, mark: ({ p, n: N }) => (p > N - 1 ? -2 : 0) }); }
  tube(L, g.r, g.kn, Q.thigh, CL, Q.ci, { th: [0.44, 0.76, 0.9], map: Q.tmap, cap0: 3, cap1: Q.kcap ?? 2.6, mark: Q.tmark });
  if (Q.knee) Q.knee(L, g, far);
}

// ---- hands, wrist at the left, fingers forward. gl: glove ramp and the place of its middle tone; fg: fingers' ramp and theirs
const GRIDS = {
  // the snatcher's: a palm held out for it, the fingers curling up
  palm: [`
    ....4...45
    ....45.345
    bcd.34.344
    bcdd344345
    bcdd344444
    abcd33344.
    .abc.33...`, [1, 3]],
  // fingers hanging ready over a pocket
  pluck: [`
    .bcdd.....
    bcdd3445..
    bcdd344445
    abcd34k344
    .ab34.34.4
    ..34..34.4
    ..3...3...`, [1, 2]],
  // the same hand drawn back to take
  claw: [`
    ....45..5
    ....34.45
    bcd.34345
    bcdd34434
    bcdd34444
    abcd33345
    .abc3344.
    ....344..`, [1, 4]],
  point: [`
    .bcd......
    bcdd344445
    bcdd33....
    abcdk34...
    .abc33....`, [1, 2]],
  grip: [`
    .bcdd.
    bcdd44
    bcdk34
    abcd44
    .bck34
    ..abd.`, [2, 3]],
  thumb: [`
    ....45.
    ....34.
    .bcd34.
    bcdd344
    bcddk34
    abcd344
    .abck33`, [1, 4]],
  open: [`
    ...d..44
    .bcdd344
    bcddd3k4
    bcddd344
    abcdd3k.
    .abb.344`, [1, 3]],
  rest: [`
    .bcd.
    bcdd4
    bcdd4
    abc34
    .3434
    .3.3.`, [2, 1]],
};
export const hands = (GL, gi, FN, fi) => { const p = { k: INK, a: at(GL, gi - 2), b: at(GL, gi - 1), c: at(GL, gi), d: at(GL, gi + 1), 3: at(FN, fi - 1), 4: at(FN, fi), 5: at(FN, fi + 1) }; return Object.fromEntries(Object.entries(GRIDS).map(([n, [g, piv]]) => [n, mk(g, p, piv)])); };
export const glint = (im, q, r = 4) => { const x = R(q[0]), y = Math.floor(q[1]); im.rect(x - r, y, 2 * r + 1, 1, SMEAR[2]); im.rect(x, y - r, 1, 2 * r + 1, SMEAR[2]); im.rect(x - 1, y - 1, 3, 3, SMEAR[3]); };
export const DUST = [ENV.stone[4], ENV.stone[5], ENV.stone[6]];

// ---- a head as his neck carries it: upright, or laid over by whole quarter turns (p.hq) in a tumble or on the ground
export const headOn = (st, SET, p, q) => (p.hq ? lay(st, (L) => stamp(L, quarter(SET[p.head], p.hq), q), { sep: INK }) : face(st, SET[p.head], q, { sep: INK }));

// ---- keys. k(ticks, pose); stride(...): eight keys of a walk, s px of ground a key; springs(...): what hangs on him run between them
export const k = (dur, p) => ({ dur, p });
export const stride = (dur, s, nx, fx, lift, f) => Array.from({ length: 8 }, (_, j) => k(dur, { ...walkKey(j, s, nx, fx, lift), ...f(j, Math.sin((j * Math.PI) / 4), Math.cos((j * Math.PI) / 4)) }));
// hung: [{ at: the name of its root in rig(p), rest: its angles as he stands, k, g, c, l, f: how much of his tilt it takes }]. There is no
// wind indoors: what moves them is what he does
export const springs = (rig, IDLE, hung) => { const t0 = rig(IDLE).tilt; return (keys, loop) => {
  const gs = keys.map(({ p }) => rig({ ...IDLE, ...p })), dur = keys.map((c) => c.dur);
  const T = hung.map((h) => whip(gs.map((g) => ({ p: g[h.at], a: clamp((g.tilt - t0) * (h.f ?? 0.4), -(h.max ?? 44), h.max ?? 44) })), dur, { rest: h.rest, k: h.k ?? 0.2, g: h.g ?? 0.1, c: h.c ?? 0.26, l: h.l ?? 9, loop }));
  return keys.map((c, j) => ({ ...c, p: { tails: T.map((t) => t[j]), ...c.p } }));
}; };

// ---- the air a blow has come through. arc: thin, its outer edge at the point's own distance, and it stops 3 px short of the point;
// jab: two short broken lines behind a thrust, above and below the arm, never a second blade
export const angOf = (c, q) => (Math.atan2(q[0] - c[0], q[1] - c[1]) * 180) / Math.PI;
const AIRC = [SMEAR[3], SMEAR[2], SMEAR[1]];
export const arc = (a0, tip, w = 3.4, o = {}) => (L, st, g) => { const c = add(o.c ? o.c(g) : g.SN, [0, 0]), T = tip(g), r = len(sub(T, c)); let a1 = angOf(c, T) + (o.turn || 0); const s = Math.sign(a1 - a0); a1 -= s * ((3.5 / r) * 57.3 + (o.gap || 0)); sweep(L, c, r + 0.5, a0, a1, w, AIRC); };
export const jab = (tip, a, n, off = 4) => (L, st, g) => { const T = tip(g), u = dir(a), v = [u[1], -u[0]]; for (const [d, b, e, c] of [[-off, 0.3, 0.86, 1], [off, 0.5, 1, 2]]) for (let s = Math.round(n * b); s < n * e; s++) { if ((s - Math.round(n * b)) % 9 > 5 - (s > n * 0.7 ? 2 : 0)) continue; L.px(Math.floor(T[0] - u[0] * s + v[0] * d), Math.floor(T[1] - u[1] * s + v[1] * d), AIRC[c]); } };

// the path of an empty hand: one line, one px wide, darker at its tail, and it stops well short of the hand (gap, px)
export const air = (a0, tip, o = {}) => (L, st, g) => { const c = o.c ? o.c(g) : g.SN, T = tip(g), r = len(sub(T, c)), a1 = angOf(c, T), s = Math.sign(a1 - a0), n = (Math.abs(a1 - a0) / 57.3) * r - (o.gap ?? 8), P = []; for (let i = 0; i <= n * 2; i++) { const q = add(c, dir(a0 + s * ((i / 2) / r) * 57.3), r), x = Math.floor(q[0]), y = Math.floor(q[1]), l = P[P.length - 1]; if (l && l[0] === x && l[1] === y) continue; const m = P[P.length - 2]; if (m && Math.abs(m[0] - x) < 2 && Math.abs(m[1] - y) < 2) P.pop(); P.push([x, y]); } P.forEach(([x, y], i) => L.px(x, y, i < P.length * 0.4 ? AIRC[2] : AIRC[1])); };
// a run, eight keys, s px of ground a key: down, under him, behind; heel to his seat, knee through, and a stride with both feet off the ground
const RUN = [[1.65, 0, -8], [0.65, 0, 0], [-0.35, 0, 10], [-1.35, 0.6, 48], [-1.95, 8, 84], [-1.05, 12, 72], [0.6, 11, 26], [1.8, 5, -14]];
export const running = (dur, s, nx, fx, f) => Array.from({ length: 8 }, (_, j) => { const n = RUN[j], q = RUN[(j + 4) % 8]; return k(dur, { fn: [nx + n[0] * s, n[1], n[2]], ff: [fx + q[0] * s, q[1], q[2]], ...f(j, Math.sin((j * Math.PI) / 4), Math.cos((j * Math.PI) / 4)) }); });

// a man's table to his clips: each tell is told where its glint stands (tip(rig of the pose, the pose, the clip)), and he gives ground
// on the keys he walks by, run backward
export const finishTable = (T, rig, IDLE, tip) => { for (const [n, c] of Object.entries(T)) if (c.tell && !c.tell[3]) { const p = { ...IDLE, ...c.keys[c.tell[0]].p }, q = tip(rig(p), p, n); c.tell = [...c.tell.slice(0, 3), [Math.round(q[0]), Math.round(q[1]), 1, 1]]; }
  if (T.walk) T.back = { loop: 1, keys: [4, 3, 2, 1, 0, 7, 6, 5].map((j) => ({ dur: 4, p: { ...T.walk.keys[j].p, lean: T.walk.keys[j].p.lean - 8, tails: undefined } })) }; return T; };
