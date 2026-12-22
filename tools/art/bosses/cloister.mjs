// The Marble Warden: the boss of the Marble Cloister (src/bosses/cloister.js), atlas boss_cloister. The knight-saint of the
// garth, on Straker's own bones (_panoply.mjs) and near twice his height: white marble from crown to sole, veined, gilt at the
// edges, a bearded face in a carved hood with its eyes shut in prayer. Three hundred years of candles have been burned to him.
// Their wax has run down his shoulders, and the nimbus behind his head is a corona: a gilt wheel of blades with the candles
// still alight on it. That is what he takes in his hand and throws.
// At three fifths of his life the stone splits along veins of gold: half the saint's face comes away, and what has been
// looking out from behind it is seen. The split stone is its own small frames (<frame>k), laid over the same key.
//   node tools/art/bosses/cloister.mjs <out.png> [clip ...]   contact sheet (props; CRK=1 the split stone)
import { knight, f, Lord, gothic, piece, show, swath, lunge, tread, breathing, V3, PAL, lum, step, nq, clamp, lerp, metal, cuirass, shiftTone, blade, hilt, spike, edgeOf, CAPE, TABARD, VEE, clothPaint } from './_panoply.mjs';
import { ENV, Img } from './_pk.mjs';
import { BOSSES_1 as B1 } from '../palette.mjs';

const { add, unit } = V3, MB = ENV.marble, GD = ENV.gold, IC = B1.ichor, FL = ENV.flame, WX = ENV.wax, GR = ENV.glassR, K = 1.95, GL = 46;
const ST = [MB[2], MB[4], MB[5], MB[6], MB[7], MB[7], MB[7], MB[7]], DK = MB.slice(0, 5), gilt = (n, d = 0) => GD[clamp(step(lum(n), [0.05, 0.45, 0.84]) + 1 + d, 0, 5)], wax = (n) => WX[clamp(step(lum(n), [0.1, 0.6]), 0, 2)];
const rock = (n, d = 0) => ST[clamp(step(lum(n), [-0.1, 0.2, 0.5, 0.8]) + d, 0, 5)];

// ---------------------------------------------------------------- the stone: its veins, and where it will split
const tri = (x) => Math.abs((((x % 2) + 2) % 2) - 1) * 2 - 1, jag = (u, s) => tri(u * 0.09 + s) * 5 + tri(u * 0.23 + s * 2.7) * 2.6 + tri(u * 0.61 + s * 5.1) * 1, seed = (t) => { let h = 7; for (const ch of t) h = (h * 31 + ch.charCodeAt(0)) % 997; return h * 0.137; };
// b the tone there, (u, v) px along and across the part. crk: how far the split has run (0 to 1)
function stone(c, b, n, u, v, s) {
  const e = v - jag(u, s), a = c.p.crk || 0;
  if (a) { const run = (tri(u * 0.045 + s * 3) + 1) / 2; if (run < a * 1.02) { const w = 0.62 + a * 0.35; if (Math.abs(e) < w) return IC[Math.abs(e) < 0.45 ? 4 : 3]; if (e > 0 && e < w + 1.1) return MB[1]; if (e < 0 && e > -w - 0.9) return MB[7]; }
    for (const u0 of [9, 31, 53]) { const t = u - u0 - s * 3 % 7; if (t > 0 && t < 13 * a) { const q = v - jag(u0, s) - t * (u0 % 2 ? 0.8 : -0.8) - tri(t * 0.4) * 1.2; if (Math.abs(q) < 0.55) return IC[t < 6 ? 3 : 2]; if (q > 0 && q < 1.4) return MB[2]; } } }
  else if (Math.abs(e) < 0.5 && tri(u * 0.05 + s) > -0.4) return shiftTone(b, -2);
  const g = v - jag(u * 0.7 + 40, s + 3) * 1.5 + 4; if (Math.abs(g) < 0.75 && lum(n) > 0) return shiftTone(b, -1); return b;
}
const carved = gothic({ T: GD, etch: 0, flute: 5, strap: [MB[1], MB[2], MB[3], MB[4], MB[5]] });
const grand = (c, part, shade, rk, rows) => { const s0 = carved(c, part, shade, rk, rows), s = seed(part), r = rk ? Math.max(...rk) * c.k : 6 * c.k, T = new Set(c.T || []); return (q) => { const b = s0(q); if (!b || T.has(b)) return b; return stone(c, b, nq(q), rows ? q.i * 2.2 * c.k : q.u, rows ? (q.j - 14) * 1.3 * c.k : Math.asin(clamp(q.s, -1, 1)) * r, s); }; };
const chest = (c, q) => { const b = cuirass(c, q); if (!b || GD.includes(b)) return b; const { u, v, a, full } = q, h = full * 0.52; if (u > 8.4 && u < 16.4 && a < h && Math.abs(((a * 1.3 + (16.4 - u) * 0.25) % 2.3) - 1.1) < 0.2) return shiftTone(b, -1); return stone(c, b, q.n, u * c.k, v * c.k, 2.2); };

// ---------------------------------------------------------------- his face, and the corona behind it
// the hood is a surface of its own round the face (a over HOOD degrees from the front)
const HOOD = 60, half = (th) => th > -4 && th < HOOD - 3;
const SAINT = { square: 0.94, rows: [[-3.4, 5.6, 6, 6.6], [-1.6, 5.4, 6, 6.2], [0, 5.3, 6, 6], [1.4, 5.7, 6, 5.9], [2.8, 6, 6, 5.9], [4, 6, 6.1, 5.9], [5.2, 6, 6.2, 6], [6.4, 5.8, 6.3, 6], [7.6, 6, 6.3, 6], [8.8, 6, 6.2, 5.9], [10.4, 5.7, 6, 5.7], [12, 4.9, 5.6, 5], [13.4, 3.4, 4.6, 3.8], [14.6, 1.2, 3, 1.8], [15.2, 0, 2.2, 0.4]],
  bump(h, th) { const a = Math.abs(th); let b = 0; if (a > HOOD - 4) return h > -1 && h < 11 ? 1.1 : 0.4; if (h > 9.6) return 0.6; if (a < 13 && h > 3.4 && h < 7.6) b += (1 - a / 13) * lerp(2.5, 0.9, clamp((h - 3.8) / 3)); if (h > 7 && h < 8.6 && a < 46) b += 0.8; if (h > 5 && h < 7 && a > 12 && a < 44) b -= 0.9; if (h > 4 && h < 5.2 && a > 22 && a < 50) b += 0.5; if (h > 1.6 && h < 4 && a > 28) b -= 0.8; if (h < 1.6 && a < 30) b += 0.7; return b; },
  paint(c, { h, th, a, n }) { const X = c.p.crk === 1;
    if (a > HOOD) { if (a < HOOD + 7 && h < 11.5) return gilt(n, 0); const m = Math.abs(((h * 1.15 + a * 0.02 + 20) % 2.3) - 1.1) < 0.24; return stone(c, rock(n, m ? -2 : -1), n, h * 3, th * 0.24, 5.3); }
    if (h > 9.3 && h < 10.9) { if (h < 9.6 || h > 10.6) return gilt(n, -1); return Math.abs((a % 26) - 13) < 4 ? GR[3] : gilt(n, 0); } if (h > 10.9) return stone(c, rock(n, Math.abs(((h * 1.15 + 20) % 2.3) - 1.1) < 0.24 ? -2 : -1), n, h * 3, th * 0.24, 5.3);
    if (X && half(th)) { const r = tri(h * 0.7 + 0.3) * 3.4 - 1; if (th > r) { if (th < r + 3) return IC[h > 6 ? 4 : 3]; if (h > 8.7) return th % 11 < 3 ? IC[2] : MB[1];   // the near half of the face is off, and this is what the saint was cut round
        const E = Math.hypot((th - 27) / 15, (h - 6.2) / 1.75); if (E < 1) { const g = Math.hypot((th - 25) / 15, (h - 6) / 1.75); return g < 0.42 ? IC[4] : g < 0.62 ? IC[3] : g < 0.8 ? IC[1] : MB[0]; } if (th < 14 && h > 3.5 && h < 5.6) return MB[0];
        if (h > 0 && h < 3.3) { const t = (th + 63) % 8; return Math.abs(h - 1.7) < 0.24 || t < 2 ? MB[0] : WX[lum(n) > 0.3 ? 2 : 1]; } if (th > 36 && h < 4.6) return h > 3.7 ? WX[0] : MB[0]; return h > 7.5 ? WX[lum(n) > 0.4 ? 1 : 0] : h > 3.4 && h < 4.7 ? WX[lum(n) > 0.4 ? 2 : 1] : MB[1]; } }
    if (h > 5 && h < 6.9 && a > 12 && a < 44) { const y = 5.6 + ((a - 28) / 16) ** 2 * 0.6; if (Math.abs(h - y) < 0.23) return MB[1]; if (h < y && h > y - 0.5) return MB[5]; return rock(n, h > y ? 0 : -1); }   // the lid, down
    if (h < 5.1 && h > 1.6 && (Math.abs(a - 22 - tri(h) * 1) < 1.5 || Math.abs(a - 33) < 1.1 && h > 2.8)) return rock(n, -2);   // where the rain has run from under it
    if (h > 7 && h < 7.5 && a > 10 && a < 46) return MB[4]; if (a < 24 && Math.abs(h - 2.3 + (a / 24) ** 2 * 0.5) < 0.24) return MB[1]; if (h < 2 - a * 0.02 || h < 3.2 && a > 40) return rock(n, Math.abs(((th * 0.3 + h * 0.8 + 40) % 2.2) - 1) < 0.35 ? -2 : -1);
    return stone(c, rock(n, 1), n, h * 3, th * 0.24, 1.7); },
  extra(c, J) { const k = J.k, rows = []; for (let i = 0; i <= 7; i++) { const t = i / 7, w = lerp(4.6, 0.5, t ** 1.4), y = 2 - t * 9.4; rows.push(Array.from({ length: 9 }, (_, j) => { const u = j / 4 - 1; return J.P(y, lerp(6, 8, Math.sin(t * 2.2)) + (1 - u * u) * 1.9 * (1 - t * 0.5), u * w); })); }
    c.V.mesh(rows, (q) => { const n = nq(q), l = Math.sin((q.j - 4) * 2.1 * (1 + q.i * 0.05) + q.i * 0.9); return rock(n, l > 0.3 ? 1 : l < -0.45 ? -2 : 0); }, c.G('beard'));
    const H = c.p.halo; if (H === false) return; if (H === 'hand') { const o = c.g.armF.hand; corona(c, add(o, [0.5, -1, -0.2], 9 * k), [0.92, 0, 0.4], [0, -1, 0], k); } else corona(c, J.P(6.6, -6.4, 0), J.D(0, 0, 1), J.D(1, 0, 0), k); } };
// the corona: a gilt wheel, its rays sword blades, the candles on its upper half still lit. X, Y the wheel's own axes; o: turn (deg),
// lit (false: out), all (flames all round it: thrown)
function corona(c, O, X, Y, k, o = {}) {
  const at = (a, r, up = 0) => add(add(add(O, X, Math.cos(a) * r * k), Y, Math.sin(a) * r * k), [0, -1, 0], up * k), t0 = ((o.turn || 0) * Math.PI) / 180, N = 30, R = 9.2;
  for (const [r, w, d] of [[R, 1.05, 0], [R - 2.5, 0.5, -1]]) for (let i = 0; i < N; i++) c.V.tube([at((i / N) * 6.2832, r), at(((i + 1.15) / N) * 6.2832, r)], [w * k, w * k], (q) => gilt(nq(q), d), c.G('halo'));
  for (let i = 0; i < 8; i++) { const a = t0 + (i / 8) * 6.2832; c.V.tube([at(a, 6.7), at(a, R)], [0.45 * k, 0.45 * k], (q) => gilt(nq(q), -1), c.G('halo')); }
  for (let i = 0; i < 16; i++) { const a = t0 + ((i + 0.5) / 16) * 6.2832, l = i % 2 ? 3.4 : 7; c.V.tube([at(a, R + 0.6), at(a, R + l * 0.55), at(a, R + l)], [1.05 * k, 0.75 * k, 0.1 * k], (q) => GD[q.s > 0.1 ? 5 : lum(nq(q)) > 0.4 ? 4 : 2], c.G('halo')); }
  if (o.lit === false) return; const s = Math.round(((c.p.hip?.[0] || 0) * 3 + (c.p.hip?.[1] || 0) * 7 + (c.p.w || 0) + (o.turn || 0)) * 2), lean = (i) => tri((s + i * 5) * 0.37) * 0.8;
  const flame = (p, i, h, D = [0, -1, 0]) => { const e = add(add(p, D, h * k), X, lean(i) * k); c.V.tube([p, add(add(p, D, h * 0.35 * k), X, lean(i) * 0.3 * k), e], [0.75 * k, 1.05 * k, 0.12 * k], (q) => FL[Math.abs(q.s) < 0.45 && q.q < 0.7 ? 4 : q.q < 0.85 ? 3 : 2], c.G('flame' + (i & 1))); FL.forEach((v) => c.keep.add(v)); };
  if (o.all) { for (let i = 0; i < 7; i++) { const a = t0 + (i / 7) * 6.2832 + 0.2, p = at(a, R + 0.8), D = unit([X[0] * Math.sin(a) * o.all + Y[0] * 0.3 * Math.sin(a) + X[0] * Math.cos(a) * 0.45, -Math.cos(a) * o.all * (Y[1] < 0 ? 1 : 0) * 1 - Math.sin(a) * 0.45, 0]); flame(p, i, 5 + (i % 3), D); } return; }
  [22, 52, 90, 128, 158].forEach((d, i) => { const a = (d * Math.PI) / 180, p = at(a, R + 0.7), h = [2.6, 3.8, 3, 4.2, 2.4][i]; c.V.tube([p, add(p, [0, -1, 0], h * k)], [1.05 * k, 0.95 * k], (q) => wax(nq(q)), c.G('halo')); c.V.tube([p, add(p, [0, 1, 0.1], (1.6 + (i % 2) * 1.4) * k)], [0.8 * k, 0.4 * k], (q) => wax(nq(q)), c.G('halo')); flame(add(p, [0, -1, 0], (h + 0.4) * k), i, 3.2 + (i % 2) * 0.6); });
}
// the wax on his shoulders, and the stubs of the last candles in it
const waxed = (c, { c0, up, out, r, far, d, G }) => { const k = c.k, S = (a, b) => { const ca = Math.cos(a), sa = Math.sin(a), x = Math.sin(b), z = Math.cos(b); return add(add(add(c0, up, ca * r * 1.02), [-1, 0, 0], sa * x * r), [0, 0, 1], sa * z * r * (far ? -0.4 : 1)); };
  for (const [b, l, w] of far ? [[0.9, 1, 0.9]] : [[-0.9, 0.95, 0.85], [-0.35, 1.35, 1], [0.2, 1.05, 0.8], [0.75, 1.5, 0.95]]) { const P = [0.1, l * 0.5, l].map((a) => S(a, b)); c.V.tube(P, [1.3 * k, w * k, w * 0.85 * k], (q) => WX[clamp(step(lum(nq(q)), [0.1, 0.6]) - d, 0, 2)], c.G(G)); c.V.ball(P[2], w * 1.05 * k, (q) => WX[clamp(step(lum(nq(q)), [0.1, 0.6]) - d, 0, 2)], c.G(G)); }
  for (const [x, h] of far ? [[0.1, 3]] : [[-0.34, 2.2], [0.16, 3.6]]) { const p = add(add(c0, up, r * 0.95), out, r * x); c.V.tube([p, add(p, up, h * k)], [1.15 * k, 1.05 * k], (q) => WX[clamp(step(lum(nq(q)), [0.1, 0.6]) - d, 0, 2)], c.G(G)); c.V.tube([add(p, up, h * k), add(p, up, (h + 0.8) * k)], [0.25 * k, 0.2 * k], () => MB[0], c.G(G)); } };

// ---------------------------------------------------------------- the sword, the cloth
const sword = (c, h, U, p) => { const W = edgeOf(U, p.lying ? 84 : p.wr || 0), k = c.k; blade(c, h, U, W, 5, GL, 2.6, { M: ST, blood: null, tip: 8, taper: 0.2, fuller: 0.6, full: 0.72, fc: 1, notch: 0, paint: (a, b, H, n) => { if (a < 11) return Math.abs(b) > H - 0.7 ? 0 : rock(n, -1); const v = b - tri(a * 0.13) * 1.1 - tri(a * 0.37) * 0.5; if (c.p.crk) { if (Math.abs(v) < 0.34) return IC[4]; if (Math.abs(v) < 0.62) return IC[2]; } else if (Math.abs(v) < 0.2) return MB[4]; return 0; } });
  hilt(c, h, U, W, { T: GD, grip: 10, guard: 7.4, r: 1, at: 4, sweep: -1.2, pom: 2, leather: [MB[1], MB[2], MB[3], MB[4]] }); c.V.ball(add(add(h, U, 4 * k), [0, 0, 1], 1.1 * k), 1.35 * k, (q) => GR[clamp(step(lum(nq(q)), [0.1, 0.5, 0.88]) + 1, 0, 4)], c.G('gem')); for (const s of [1, -1]) c.V.ball(add(add(h, U, 2.8 * k), W, s * 7.6 * k), 1.35 * k, (q) => gilt(nq(q)), c.G('weapon')); };
const VS = VEE(15, GD, MB[2], { crown: true }), CL = [MB[2], MB[3], MB[5], MB[6], MB[7]], skirt = clothPaint({ ramp: CL, line: CL, hem: GD, hemW: 0.9, rag: 0, folds: 5 }), split = (c, q, m, b, s) => (b && !GD.includes(b) && c.p.crk ? stone(c, b, nq(q), (q.i / (m.rows - 1)) * m.len * c.k, (q.j / (m.cols - 1) - 0.5) * m.wide * c.k, s) : b);
const front = (c, q, m) => { const x = (q.j / (m.cols - 1) - 0.5) * m.wide * c.k, y = (q.i / (m.rows - 1)) * m.len * c.k; return (!q.back && VS(x, y - 9 * c.k)) || split(c, q, m, skirt(c, q, m), 4.4); };
const CP = [MB[1], MB[2], MB[3], MB[5], MB[6]], mantle0 = clothPaint({ ramp: CP, hem: GD, hemW: 0.8, folds: 9, rag: 0 }), mantle = (c, q, m) => split(c, q, m, mantle0(c, q.back ? { ...q, back: false } : q, m), 6.1);

export const WARDEN = knight({
  id: 'cloister', k: K, loom: 6, M: ST, trim: GD, under: DK, oath: [IC[0], IC[1], IC[2], IC[3], IC[4]], wear: 0, rust: null, mailArms: true, wlen: GL, helm: SAINT, helmK: 1.14, neck: 3, headF: 2.2, frame: [620, 440, 300, 420], grand,
  B: { SHR: 9.8, UA: 11, FA: 10.4, T: 18.6 }, chestW: 1.1, chestD: 1.06, armG: 1.08, legG: 1.06, chest,
  stand: { hip: [0, 34], lean: 4, curl: 3, yaw: 42, hyaw: 46, hn: [13, 32, 13], w: 51, both: -7, fn: [9, 0, 0], ff: [-9, 0, 0], ha: 5 }, pauld: { r: 7, n: 3, len: 2.6, taper: 0.08, over: waxed }, faulds: { n: 4, u1: -4 }, tassets: { len: 0.6, lames: [0.3, 0.56], r: 6 }, weapon: sword, belt: GD,
  gorget: { rows: [[14.4, 6, 7.2], [16.2, 5.2, 6.2], [18.2, 4.6, 5.2]] },
  cloth: [CAPE({ len: 44, wid: 9, n: 12, wide: 25, pile: 1.3, flare: 1.1, paint: mantle }), TABARD({ len: 26, arc: 32, n: 8, wide: 13, u: 1.6, dep: 9, wid: 9, paint: front })] });

// ---------------------------------------------------------------- the clips
const seq = (...fr) => ({ loop: false, frames: fr }), hold = (...fr) => ({ loop: true, frames: fr }), HIT = (o) => ({ on: ['active'], sw: { from: 0, ...o } }), ON = { on: ['active'] };
export function clips() {
  const P = WARDEN.P, A = {}, S = P({}), up = { pn: [-0.6, -0.4, 0.8] }, B = { halo: false }, bare = (C) => ({ ...C, frames: C.frames.map((q) => ({ ...q, share: undefined, p: { ...q.p, ...B } })) });
  const pray = P({ hip: [0, 34], lean: 2, curl: 5, yaw: 50, hyaw: 46, hn: [15, 44, 13], w: 2, both: -5, embed: 3, fn: [6, 0, 0], ff: [-6, 0, 0], ha: 20 });
  A.statue = hold(f(60, pray));
  A.wake = seq(f(24, pray), f(16, { ...pray, ha: 6, curl: 2, hip: [0, 34.4] }), f(12, P({ hip: [1, 33.6], lean: 6, yaw: 46, hn: [15, 40, 13], w: 24, fn: [12, 5, -8], ff: [-7, 0, 0], ha: -2 })), f(10, P({ air: 1, hip: [3, 34], lean: 12, yaw: 44, hn: [15, 38, 13], w: 44, fn: [14, -5, 24], ff: [-10, 1, 40], ha: -4 })), f(12, P({ hip: [2, 23], lean: 24, curl: 10, yaw: 44, hn: [16, 24, 13], w: 58, fn: [12, 0, 0], ff: [-12, 1, 30], ha: 2 })), f(12, P({ hip: [1, 30], lean: 12, curl: 5, hn: [14, 29, 13], w: 53, fn: [11, 0, 0], ff: [-10, 0, 0] })), f(10, S, { share: ['idle', 0] }));
  A.idle = breathing(S, [20, 14, 20, 14], { w: 0.4 }); A.walk = tread(S, { adv: 3.1, dur: 10, h: 33, x0: 8, lift: [4, 5.2, 2.4], lean: 8, turn: 8, hip: 7, w: 1 }); A.idleBare = bare(A.idle); A.walkBare = bare(A.walk); A.idleBare.frames[3].share = ['idleBare', 1];
  // the cleave
  const r1 = P({ hip: [-4, 33], lean: -9, curl: -5, yaw: 70, hyaw: 46, hn: [-11, 61, 12], w: 218, ...up, fn: [10, 0, 0], ff: [-11, 0, 0], ha: 6 }), T1 = P({ hip: [8, 25.6], lean: 25, curl: 6, yaw: 26, hyaw: 40, hn: [23, 27, 11], sy: -3, w: 56, embed: 5, fn: [18, 0, 0], ff: [-13, 2.4, 38], ha: -18 });
  A.cleaveUp = seq(f(7, P({ hip: [-1, 32.6], lean: 6, yaw: 54, hn: [6, 40, 14], w: 128 })), f(8, { ...r1, hip: [-3, 33.4], lean: -5, hn: [-10, 58, 12], w: 196 }), f(9, r1)); A.cleaveHold = hold(f(5, r1, { share: ['cleaveUp', 2] }), f(5, { ...r1, hip: [-4.6, 32.6], w: 221, hn: [-11.6, 60.6, 12] }));
  A.cleave = seq(f(3, P({ hip: [1, 32.4], lean: 3, yaw: 66, hyaw: 42, hn: [-7, 65, 13], w: 162, both: undefined, hf: [18, 44, -8], ...up, fn: [15, 0, 0], ff: [-11, 1, 14], ha: 2 }), HIT({ s0: 15 })), f(3, T1, HIT({ s0: 13 })), f(5, { ...T1, hip: [8, 24], lean: 28, curl: 8 }), f(6, { ...T1, hip: [8, 24.8], lean: 27 }));
  A.cleaveStuck = hold(f(8, { ...T1, hip: [8, 24.8], lean: 27 }, { share: ['cleave', 3] }), f(8, { ...T1, hip: [5, 24.4], lean: 22, curl: 9, ha: -10 }));
  A.cleaveBack = seq(f(8, { ...T1, hip: [3, 26], lean: 16, curl: 6, w: 60, embed: 3, ha: -4 }), f(8, P({ hip: [2, 29], lean: 10, yaw: 34, hn: [17, 32, 13], w: 76, fn: [14, 0, 0], ff: [-11, 1, 14] })), f(8, P({ hip: [1, 32.4], lean: 6, hn: [14, 33, 13], w: 62, fn: [11, 0.6, 0] })), f(6, S, { share: ['idle', 0] }));
  // the sweep and the reap: one turn, two holds
  const turn = P({ hip: [-2, 32.6], lean: 2, yaw: 64, hyaw: 46, hn: [2, 33, 14], w: 200 }), b1 = P({ hip: [-4, 32.4], lean: -4, curl: -2, yaw: 88, hyaw: 46, hn: [-12, 44, 13], w: 271, fn: [12, 0, 0], ff: [-13, 0, 0], ha: 2 }), l1 = P({ hip: [-5, 26], lean: 14, curl: 6, yaw: 88, hyaw: 46, hn: [-13, 21, 14], w: 298, fn: [14, 0, 0], ff: [-14, 0, 0], ha: -6 });
  A.sweepUp = seq(f(7, turn), f(8, { ...b1, hip: [-3, 32.6], hn: [-8, 40, 14], w: 244, yaw: 78 }), f(9, b1)); A.sweepHold = hold(f(5, b1, { share: ['sweepUp', 2] }), f(5, { ...b1, hip: [-4.6, 32], hn: [-12.6, 44.4, 13], w: 273 }));
  A.reapUp = seq(f(7, turn, { share: ['sweepUp', 0] }), f(8, { ...l1, hip: [-3, 29], lean: 9, hn: [-9, 28, 14], w: 262, yaw: 78 }), f(9, l1)); A.reapHold = hold(f(5, l1, { share: ['reapUp', 2] }), f(5, { ...l1, hip: [-5.6, 25.4], w: 299 }));
  const cut = (h, w, y, ry, hip, lean) => { const q = P({ hip: [4, hip], lean, curl: 4, yaw: 28, hyaw: 44, hn: [18, h, 14], w, fn: [18, 0, 0], ff: [-13, 1.4, 24], ha: -8 }), G = (a0, a1, W) => ({ fx: [swath({ c: [3, y], rx: 62, ry, a0, a1, ...(W ? { w: W } : {}) })] });
    return [f(4, { ...q, ...G(178, 22, 0.62) }, ON), f(6, { ...q, hip: [7, hip - 0.6], lean: lean + 3, yaw: 4, hyaw: 36, hn: [22, h - 0.6, 12], sy: -2, w: w + 1, wz: -14, fn: [19, 0, 0], ff: [-14, 2, 34], ...G(94, -4, 0.5) }), f(8, { ...q, hip: [5, hip + 1.4], lean: lean - 3, yaw: -10, hyaw: 36, hn: [18, h + 4, 10], w: Math.min(100, w + 14), wz: -42, fn: [18, 0, 0], ha: -4 })]; };
  const rec = [f(8, P({ hip: [2, 31.6], lean: 8, yaw: 28, hn: [15, 33, 13], w: 78, fn: [13, 0, 0], ff: [-10, 1, 12] })), f(6, S, { share: ['idle', 0] })];
  A.sweep = seq(...cut(29, 91, 27, 7, 28, 14), ...rec); A.reap = seq(...cut(19, 73, 8, 7, 24.6, 20), f(8, rec[0].p, { share: ['sweep', 3] }), rec[1]);
  // the leap
  const cr = P({ hip: [-2, 21], lean: 28, curl: 12, yaw: 52, hyaw: 46, hn: [10, 24, 14], w: 62, fn: [10, 0, 0], ff: [-11, 1.4, 26], ha: -16 });
  A.leapCrouch = seq(f(6, { ...cr, hip: [0, 29], lean: 13, curl: 5, hn: [13, 30, 13], w: 55 }), f(6, { ...cr, hip: [-1, 24], lean: 22 }), f(8, cr));
  A.leapAir = seq(f(12, P({ air: 1, hip: [2, 38], lean: 8, yaw: 56, hn: [6, 56, 13], w: 142, fn: [6, 1, 44], ff: [-9, 2, 54], ha: -10 })), f(30, P({ air: 1, hip: [0, 37], lean: -4, curl: -6, yaw: 70, hyaw: 46, hn: [-10, 63, 12], w: 206, ...up, fn: [12, 14, 16], ff: [-7, 9, 50], ha: 4 })), f(18, P({ air: 1, hip: [0, 37], lean: 6, curl: 2, yaw: 58, hn: [2, 65, 13], w: 92, pn: [-0.4, -0.4, 0.9], fn: [13, 15, 14], ff: [-6, 12, 46], ha: 6 })), f(40, P({ air: 1, hip: [0, 36], lean: 14, curl: 10, yaw: 48, hyaw: 44, hn: [15, 46, 13], w: 3, both: -6, fn: [10, 13, 30], ff: [-9, 16, 56], ha: 4, fx: [lunge(GL)] })));
  const pl = P({ hip: [0, 20], lean: 20, curl: 10, yaw: 46, hyaw: 44, hn: [17, 27, 13], w: 3, both: -6, embed: 20, fn: [12, 0, 0], ff: [-13, 1, 40], ha: 0 });
  A.leapLand = seq(f(4, { ...pl, hip: [0, 23], hn: [17, 32, 13], embed: 15, fx: [lunge(GL)] }, ON), f(8, { ...pl, hip: [0, 19], lean: 23 }), f(12, { ...pl, hip: [-2, 22.4], lean: 12, hn: [16, 31, 13], embed: 16 }), f(10, P({ hip: [0, 29], lean: 8, yaw: 46, hn: [15, 41, 13], w: 12, both: -6, embed: 6, fn: [11, 0, 0], ff: [-10, 1, 16] })), f(8, S, { share: ['idle', 0] }));
  // the vow
  const kn = P({ hip: [-3, 18], lean: 6, curl: 9, yaw: 50, hyaw: 44, hn: [18, 30, 12], w: 2, both: -5, embed: 18, fn: [12, 0, 0], ff: [-15, 1, 62], ha: 20 });
  A.vigilDown = seq(f(8, { ...kn, hip: [-2, 26], lean: 4, curl: 5, hn: [17, 38, 12], embed: 9, ff: [-13, 1, 36], ha: 12 }), f(10, kn)); A.vigil = hold(f(10, kn, { share: ['vigilDown', 1] }), f(10, { ...kn, hip: [-3, 17.6], ha: 22, curl: 10 }));
  A.vigilUp = seq(f(8, { ...kn, hip: [-2, 26], lean: 4, curl: 5, hn: [17, 38, 12], embed: 9, ff: [-13, 1, 36], ha: 12 }, { share: ['vigilDown', 0] }), f(8, P({ hip: [0, 32], lean: 4, yaw: 46, hn: [15, 39, 13], w: 22, fn: [10, 0, 0], ff: [-9, 0, 0] })), f(6, S, { share: ['idle', 0] }));
  const dr = P({ hip: [-7, 28], lean: 2, curl: -1, yaw: 82, hyaw: 46, hn: [-14, 31, 14], w: 88, fn: [12, 0, 0], ff: [-15, 0, 0], ha: 0 });
  A.riposteUp = seq(f(8, { ...dr, hip: [-5, 24], lean: 7, hn: [-7, 32, 14], w: 72, ff: [-14, 1, 30] })); A.riposteHold = hold(f(4, dr), f(4, { ...dr, hip: [-7.6, 27.6], hn: [-14.6, 31, 14] }));
  const th = P({ hip: [11, 24.4], lean: 27, curl: 1, yaw: 16, hyaw: 40, hn: [32, 28.6, 10], sy: -3, w: 90, fn: [25, 0, 0], ff: [-15, 3, 46], ha: -22, fx: [lunge(GL)] });
  A.riposte = seq(f(4, th, ON), f(12, { ...th, fx: undefined, hip: [11, 23.6] }), f(8, P({ hip: [6, 29], lean: 15, yaw: 24, hn: [20, 31, 12], w: 82, fn: [18, 0, 0], ff: [-12, 1.4, 24], ha: -4 })), f(8, rec[0].p, { share: ['sweep', 3] }), f(6, S, { share: ['idle', 0] }));
  A.stagger = seq(f(6, { ...kn, hip: [2, 22], lean: 24, curl: 14, yaw: 40, hn: [20, 29, 12], ha: 22, eye: 1 }), f(30, { ...kn, hip: [5, 20.4], lean: 33, curl: 18, yaw: 38, hn: [21, 27, 12], ha: 30, embed: 20 }), f(10, P({ hip: [1, 29], lean: 12, curl: 6, yaw: 44, hn: [16, 37, 13], w: 14, both: -6, embed: 8, fn: [12, 0, 0], ff: [-11, 1, 20] })));
  // the corona taken in his hand: thrown flat at a man's chest, or bowled along the floor at his feet
  const cane = { hn: [15, 33, 13], w: 38, both: undefined, handF: 'fist' }, hw = (x) => P({ ...cane, ...x });
  A.haloUp = seq(f(7, hw({ hip: [-1, 34], lean: -2, yaw: 36, hf: [5, 58, -8], pf: [0.4, 0, -0.8] })), f(8, hw({ hip: [-2, 34], lean: -6, yaw: 30, hf: [-3, 68, -9], pf: [-0.4, 0, -0.8], ha: 8 })), f(9, hw({ hip: [-3, 33.4], lean: -10, curl: -4, yaw: 22, hf: [-13, 63, -10], pf: [-0.8, 0.2, -0.6], halo: 'hand', ha: 10 })));
  const out = hw({ hip: [4, 32], lean: 14, yaw: 54, hf: [30, 42, -6], handF: 'open', ...B, fn: [13, 0, 0], ff: [-10, 1, 18], ha: -6 });
  A.haloThrow = seq(f(4, { ...out, hip: [2, 33], lean: 6, yaw: 44, hf: [16, 58, -9], halo: 'hand' }), f(6, out)); A.haloWait = hold(f(8, { ...out, hip: [2, 32.6], lean: 8, hf: [23, 44, -7] }), f(8, { ...out, hip: [2, 32.2], lean: 8.6, hf: [23, 43, -7] }));
  A.haloCatch = seq(f(6, hw({ hip: [0, 33.4], lean: -2, yaw: 40, hf: [18, 54, -8], halo: 'hand' })), f(6, hw({ hip: [-1, 34], lean: -4, yaw: 30, hf: [-2, 66, -9], pf: [-0.4, 0, -0.8] })), f(8, S, { share: ['idle', 0] }));
  A.bowlUp = seq(f(7, hw({ hip: [-1, 34], lean: -2, yaw: 36, hf: [5, 58, -8], pf: [0.4, 0, -0.8] }), { share: ['haloUp', 0] }), f(8, hw({ hip: [-2, 31], lean: 6, yaw: 20, hf: [-14, 44, -10], pf: [-0.8, 0, -0.6], halo: 'hand' })), f(9, hw({ hip: [-4, 25], lean: 22, curl: 8, yaw: 8, hyaw: 40, hn: [16, 27, 13], w: 58, hf: [-18, 20, -11], pf: [-0.8, 0, -0.6], halo: 'hand', fn: [13, 0, 0], ff: [-12, 1, 22], ha: -12 })));
  const bw = hw({ hip: [5, 23], lean: 30, curl: 8, yaw: 46, hn: [15, 25, 13], w: 62, hf: [27, 14, -7], handF: 'open', ...B, fn: [16, 0, 0], ff: [-13, 2, 36], ha: -20 });
  A.bowl = seq(f(4, { ...bw, hip: [3, 24], hf: [15, 9, -8], halo: 'hand' }), f(6, bw));
  A.reel = seq(f(8, hw({ ...B, hip: [-5, 32], lean: -17, curl: -9, yaw: 60, hn: [8, 38, 14], w: 60, hf: [2, 60, -9], handF: 'open', fn: [8, 3, -20], ha: -16 })), f(14, hw({ ...B, hip: [-4, 31], lean: -4, curl: 2, yaw: 50, hn: [12, 34, 13], w: 48, hf: [4, 60, -8], ha: 10 })), f(8, { ...S, ...B }, { share: ['idleBare', 0] }));
  const sp = hw({ ...B, hip: [2, 22], lean: 42, curl: 16, yaw: 30, hyaw: 42, hn: [6, 24, 14], w: 60, hf: [27, 5, -7], handF: 'open', fn: [12, 0, 0], ff: [-13, 1, 30], ha: -14 });
  A.stoop = seq(f(8, { ...sp, hip: [1, 28], lean: 24, curl: 8, hn: [11, 29, 13], hf: [22, 22, -8] }), f(12, sp), f(8, hw({ hip: [0, 29], lean: 14, yaw: 34, hf: [20, 34, -8], halo: 'hand' })), f(8, hw({ hip: [-1, 34], lean: -4, yaw: 30, hf: [-2, 66, -9], pf: [-0.4, 0, -0.8] }), { share: ['haloCatch', 1] }), f(6, S, { share: ['idle', 0] }));
  // the stamp: a man at his feet
  const sk = P({ hip: [-4, 33.6], lean: -7, curl: -2, yaw: 58, hyaw: 46, hn: [2, 40, 14], w: 104, fn: [9, 14, -14], ff: [-7, 0, 0], ha: 10 }), sd = P({ hip: [3, 24], lean: 18, curl: 9, yaw: 44, hn: [13, 28, 14], w: 66, fn: [10, 0, 0], ff: [-13, 1, 32], ha: 4 });
  A.stampUp = seq(f(8, { ...sk, hip: [-2, 33.6], lean: 0, fn: [10, 6, -4], hn: [8, 36, 14], w: 80 }), f(9, sk)); A.stampHold = hold(f(5, sk, { share: ['stampUp', 1] }), f(5, { ...sk, hip: [-4.6, 33.2], fn: [9, 15, -16] })); A.stamp = seq(f(4, sd, ON), f(14, { ...sd, hip: [3, 23], lean: 21 }), f(10, P({ hip: [1, 30], lean: 10, hn: [14, 31, 13], w: 57 })), f(6, S, { share: ['idle', 0] }));
  // the stone splits
  const c0 = P({ hip: [-2, 30], lean: 14, curl: 14, yaw: 44, hn: [16, 30, 13], w: 20, both: -6, embed: 12, ha: 22, crk: 0.3 });
  A.crack = seq(f(10, c0), f(12, { ...c0, hip: [-2, 27], lean: 20, curl: 19, ha: 32, crk: 0.6 }), f(8, { ...c0, hip: [-3, 26], lean: 22, curl: 20, ha: 36, crk: 0.9 }), f(16, P({ hip: [-2, 34], lean: -14, curl: -12, yaw: 62, hyaw: 48, hn: [12, 42, 15], w: 52, hf: [18, 50, -10], both: undefined, handF: 'open', fn: [11, 0, 0], ff: [-11, 0, 0], ha: -10 })), f(12, P({ hip: [0, 32.6], lean: 6, yaw: 46, hn: [13, 34, 13], w: 58 })));
  // the death: down on the sword; the corona goes, and then the head
  const dk = { ...kn, crk: undefined, ha: 26 }, gone = { ...B, noHollow: 1 }, nil = { wn: null, both: undefined, handN: 'open', handF: 'open' };
  A.death = seq(f(10, P({ hip: [-5, 32], lean: -17, curl: -9, yaw: 62, hn: [7, 44, 13], w: 150, fn: [8, 3, -20], ha: -16 })), f(8, { ...dk, hip: [-3, 26], lean: 2, curl: 4, hn: [17, 38, 12], embed: 9, ff: [-13, 1, 38], ha: 8 }), f(14, { ...dk, lean: 12, curl: 14, hip: [-3, 17.4] }), f(26, { ...dk, ha: 34, curl: 13 }), f(10, { ...dk, ...B, ha: 38, curl: 14 }), f(8, { ...dk, ...gone, curl: 14, helmOff: { x: 21, h: 22, r: 74 } }), f(8, { ...dk, ...gone, curl: 16, lean: 9, helmOff: { x: 28, h: 6.4, r: 128 } }), f(6, { ...dk, ...gone, curl: 18, lean: 13, helmOff: { x: 34, h: 5, r: 176 } }),
    f(6, P({ ...gone, ...nil, hip: [-1, 13], lean: 46, curl: 14, yaw: 24, hn: [26, 16, 11], hf: [20, 10, -9], fn: [6, 0, 10], ff: [-18, 1, 66], floorW: [24, 14, 60], helmOff: { x: 37, h: 5, r: 200 } })), f(6, P({ ...gone, ...nil, hip: [-1, 8], lean: 74, curl: 8, yaw: 12, hn: [30, 5, 10], hf: [24, 3, -10], fn: [-20, 1, 60], ff: [-26, 1, 72], floorW: [34, 6, 84], helmOff: { x: 39, h: 5, r: 214 } })), f(6, P({ ...gone, ...nil, hip: [-1, 6.6], lean: 86, curl: 5, yaw: 6, hn: [30, 2, 10], hf: [24, 2, -10], pn: [0, -1, 0.6], fn: [-30, 1, 74], ff: [-33, 1, 74], fnz: 6, floorW: [35, 1.6, 92], helmOff: { x: 40, h: 5, r: 220 } })));
  // (whole: he is never split in these, so no overlay is wanted for them)
  for (const q of [...A.statue.frames, ...A.wake.frames.slice(0, 6), ...A.crack.frames.slice(0, 3)]) q.p = { ...q.p, whole: 1 };
  return A;
}

// ---------------------------------------------------------------- the plinth he stood on, the splinters, the corona by itself
function props() {
  const out = [], s = WARDEN.suit, put = (n, p) => out.push([n, p.img, p.ox, p.oy]), k = K, X0 = { p: {} }; void X0;
  for (const v of [0, 1]) put(v ? 'plinth_broken' : 'plinth', piece(s, [130, 80, 65, 70], (c) => { const H = [[0, 20.4], [1.8, 20.4], [2.4, 19], [3.4, 18.4], [4.4, 17.2], [12, 17], [12.8, 18], [13.6, 19], [14.6, 19.8], [16.6, 19.8], [16.9, 19], [16.9, 0]], N = 8, rows = H.map(([h, r]) => Array.from({ length: N * 3 + 1 }, (_, j) => { const a = ((j / (N * 3)) * 2 - 0.5) * Math.PI, seg = Math.PI / 4, m = ((a % seg) + seg) % seg - seg / 2, R = r * Math.cos(seg / 2) / Math.cos(m); return [Math.sin(a) * R * k, -h * k, Math.cos(a) * R * k * 0.6]; }));
    c.V.mesh(rows, (q) => { const n = nq(q), h = lerp(H[Math.min(H.length - 2, q.i | 0)][0], H[Math.min(H.length - 1, (q.i | 0) + 1)][0], q.i % 1), u = q.px ?? 0; void u; let b = rock(n, -1); if (h > 12.4 && h < 13.2 || h > 2 && h < 2.7) return gilt(n, -1); if (h > 5.2 && h < 11.2) { const t = (q.j % 3) / 3, e = Math.min(t, 1 - t); if (e < 0.12) return rock(n, -3); if (h < 5.7 || h > 10.7) return MB[2]; b = rock(n, -2); } return stone(c, b, n, q.j * 5, h * 2.4, v ? 2.3 : 8.1); }, c.G('plinth'));
    for (const [x, h, w] of [[-15, 3.2, 1.5], [-11.6, 5, 1.3], [-8, 2.2, 1.6], [12, 4.2, 1.4], [15.4, 2.4, 1.5]]) { if (v && x > 0) continue; const o = [x * k, -16.8 * k, 14]; c.tube([o, add(o, [0, -1, 0], h * k)], [w * k, w * 0.9 * k], (q) => wax(nq(q)), 'wax'); c.tube([o, add(o, [0.05, 1, 0.3], (2.4 + h) * k)], [w * 0.8 * k, 0.5 * k], (q) => wax(nq(q)), 'wax'); if (!v) { const e = add(o, [0, -1, 0], (h + 0.3) * k); c.tube([e, add(e, [0.1, -1, 0], 1 * k), add(e, [0.12, -1, 0], 2.8 * k)], [0.6 * k, 0.8 * k, 0.1 * k], (q) => FL[Math.abs(q.s) < 0.5 && q.q < 0.7 ? 4 : 3], 'flame'); FL.forEach((t) => c.keep.add(t)); } }
    if (v) for (const [x, y, r] of [[17, 1.6, 2.6], [21, 1.2, 2], [13.5, 1, 1.7], [24, 0.8, 1.3], [16, 4, 2]]) c.V.ball([x * k, -y * k, 24], r * k, (q) => rock(nq(q), -1), c.G('rub' + (x & 1))); }));
  for (const [i, h] of [[0, 0.62], [1, 1], [2, 0.7]]) put('shard_' + i, piece(s, [90, 70, 45, 60], (c) => { const W = [1, 0, 0]; for (const [x, l, a, z] of i === 2 ? [[-5, 8, -0.5, 2], [-1, 13, -0.16, 6], [3, 15, 0.2, 4], [6, 8, 0.6, 8]] : [[-6, 8, -0.4, 2], [-2.4, 13, -0.08, 6], [1.6, 17, 0.18, 4], [5, 11, 0.5, 8]]) { const U = unit([a, -1, 0]); spike(c, [x * k, 1.5 * k, z], U, unit(add(W, U, 0)), l * h * k, 2.5, { M: ST, g: 'sh' + (z & 2) }); } for (const [x, r] of [[-7.6, 1.6], [-3, 1.3], [4, 1.5], [8, 1.2]]) c.V.ball([x * k, -r * 0.3 * k, 12], r * k, (q) => rock(nq(q), -1), c.G('rub' + (x > 0))); }));
  const wheel = (n, FR, X, Y, o, O = [0, 0, 0], fl = false) => put(n, piece(s, FR, (c) => corona(c, O, X, Y, k * 0.74, o), { floor: fl }));
  [0, 48, 82, 132].forEach((a, i) => { const r = (a * Math.PI) / 180; wheel('nimbus_' + i, [110, 110, 55, 60], [Math.cos(r), 0, Math.sin(r)], [0, -1, 0], { turn: i * 11 }); });
  for (let i = 0; i < 4; i++) wheel('wheel_' + i, [130, 130, 65, 65], [1, 0, 0], [0, -1, 0], { turn: -i * 11.25, all: 1 });
  wheel('nimbus_down', [90, 40, 45, 34], [1, 0, 0], [0, -0.2, 0.98], { lit: false }, [0, -2.4 * k, 0], true);
  return out;
}

// ---------------------------------------------------------------- the sheet, and the split stone laid over every key of it
const RND = (q) => [Math.round(q[0]), Math.round(q[1])], CRK = process.env.CRK === '1';
const make = (only) => { const B = new Lord('cloister'), pts = (F, g, p) => { const J = F.c.J, U = g.U, h = g.armN.hand, o = (d) => RND(add(h, U, d * K));
    if (!only && !p.whole) { const q = WARDEN.figure({ ...p, crk: 1 }), ov = new Img(F.w, F.h); for (let i = 0; i < F.img.d.length; i++) if (q.img.d[i] !== F.img.d[i] && q.img.d[i] >>> 24) ov.d[i] = q.img.d[i]; const b = ov.bounds(); if (b) B.atlas.add(`cloister_${B.n - 1}k`, ov.crop(b.x, b.y, b.w, b.h), { ox: F.ox - b.x, oy: F.oy - b.y }); }
    return { head: J && !p.helmOff ? RND(J.P(6.4, 0, 0)) : RND(g.neck), halo: J ? RND(J.P(6.6, -6.4, 0)) : RND(g.neck), pommel: o(-11), guard: o(4) }; };
  const cl = clips(); if (CRK) for (const a of Object.values(cl)) for (const q of a.frames) q.p = { ...q.p, crk: 1 }; B.add(WARDEN, cl, { only, loose: !!only, pts }); if (!only || only('props')) for (const [n, im, ox, oy] of props()) B.still(n, im, ox, oy); return B; };
export const bake = () => make().build();
show(import.meta.url, make);
