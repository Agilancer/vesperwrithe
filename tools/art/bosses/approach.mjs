// The Gate Captain, who holds the Castle Gate at the top of the Approach (src/bosses/approach.js), atlas boss_approach and
// boss_approach_broken. Three times Straker's height on Straker's own bones (_panoply.mjs), and all of him the gate he keeps:
// a great helm whose face is a portcullis, a fire behind its bars, and the two flame horns; shoulders built and crowned like
// its towers; the gate's own chain across his chest and its lock at his belt; a shield as tall as a door, red under black
// iron, Velscour's V over the ring it was hung by, the teeth of the grille at its foot; a bastard sword. When the shield
// breaks he takes the sword in both hands, his cape in rags and the fire up behind the bars.
//   node tools/art/bosses/approach.mjs <out.png> [clip ...]   contact sheet
import { knight, f, Lord, gothic, tread, breathing, show, lunge, swath, V3, PAL, INK, lum, step, nq, clamp, lerp, metal, cuirass, wear, eyeOf, horn, haft, blade, hilt, edgeOf, HUNG, CAPE, TABARD, VEE, clothPaint, shield, shiftTone } from './_panoply.mjs';
import { P2, HERO, ENV, Img, C, bayer } from './_pk.mjs';
import { sky, keep, ashlar, gallery, battlement, tone, dith, R as AR, bake as bakeAtlas } from './_arena.mjs';
import { vee, shield as arms, banner, LIVERY } from '../heraldry.mjs';

const { add, unit } = V3, K = 3.1, PL = P2.plate, GD = ENV.gold, RD = P2.red, ST = PAL.FOES_GARRISON.steel, FL = ENV.flame, IR = ENV.iron, LE = HERO.leather, VOID = PL[0], WL = 47;
const gilt = (n, d = 0) => GD[clamp(step(lum(n), [0.05, 0.45, 0.84]) + 1 + d, 0, 5)], red = (n, d = 0) => RD[clamp(step(lum(n), [0.05, 0.42, 0.8]) + 1 + d, 0, 4)], iron = (n, d = 0) => IR[clamp(step(lum(n), [0.05, 0.4, 0.75, 0.93]) + 1 + d, 0, IR.length - 1)];

// ---------------------------------------------------------------- the helm: a gate with a fire behind it
const fire = (c, h, a) => { const e = c.p.eye || 0; if (e >= 3) return VOID; if (e === 1) return FL[h < 2 ? 2 : h < 4 ? 1 : 0]; return h < 1.8 ? FL[0] : VOID; };
const GREAT = { square: 0.84, rows: [[-3, 5.2, 5.8, 5.6], [-1.4, 6.6, 6.4, 6], [1, 7.2, 6.4, 6], [6, 7.2, 6.5, 6.1], [9, 6.8, 6.5, 6.1], [12.6, 6, 5.9, 5.5], [13.4, 5.2, 5.2, 4.8], [13.8, 0, 0.3, 0.1]], bump: (h, th) => (Math.abs(th) < 7 && h > -1 && h < 13 ? 0.9 * (1 - Math.abs(th) / 7) : 0),
  paint(c, { h, th, a, n }) {
    if (h < -1.4) return metal(PL, n, h < -2.4 ? 1 : -1);
    if (h > 13) return metal(PL, n, -1);
    // the sight: one slit straight across, and what looks out of it
    if (h > 6.7 && h < 8.5 && a < 66 && a > 4) { if (h < 7 || h > 8.2) return PL[0]; const x = Math.abs(a - 27) / 17; return x < 1 ? eyeOf(c, h > 7.6 ? 4 : 3) : fire(c, 1, a) === VOID ? VOID : FL[0]; }
    if ((h > 5.8 && h < 6.7) || (h > 8.5 && h < 9.3)) { if (a < 70) return Math.abs(((a + 4) % 14) - 7) < 1.3 && h < 6.7 ? gilt(n, 2) : gilt(n, 0); }
    if (a < 5) return h > 9.3 || h < 5.8 ? gilt(n, 0) : PL[3];                                      // the great cross on it
    if (h < 5.8 && h > -0.8 && a < 62) {   // the portcullis
      const t = (((th + 180) % 11.4) + 11.4) % 11.4 / 11.4, bar = t > 0.42, cross = Math.abs(h - 2.4) < 0.42; if (cross) return Math.abs(t - 0.71) < 0.2 ? metal(PL, n, 3) : metal(PL, n, 1); if (h < 0.5) return bar && Math.abs(t - 0.71) < 0.3 * (h + 0.8) / 1.3 ? metal(PL, n, 2) : fire(c, h, a); return bar ? metal(PL, n, t < 0.56 ? 2 : t > 0.86 ? -1 : 1) : fire(c, h, a); }
    if (a >= 62 && a < 66 && h < 5.8) return PL[0];
    if (h > 11.6) return gilt(n, 0); if (h > 11.2) return PL[1];
    const rv = Math.abs(h - 10.4) < 0.36 && ((a + 400) % 16) < 3.6; if (rv) return metal(PL, n, 3); if (a > 74 && Math.abs(h - 4.6) < 0.34) return PL[1]; const w = wear(c, th * 0.12, h, 17, n); return w || metal(PL, n, 0); },
  extra(c, J) { const R = [PL[0], PL[1], PL[2], RD[2], RD[3], FL[2]]; for (const s of [-1, 1]) { horn(c, J, [[9.6, -0.6, 5.2 * s], [11.4, -1.6, 9.4 * s], [15.6, -1.8, 12.2 * s], [20, -0.2, 11.4 * s], [23.4, 2.6, 12.4 * s], [28.6, 3.4, 10 * s]], [2.7, 0.3], PL, { ring: 2.2, base: 2 }); const o = J.P(9.6, -0.6, 5 * s); c.V.ball(o, 3 * J.k, (q) => gilt(nq(q)), c.G('horn')); } } };

// ---------------------------------------------------------------- the sword and the door he carries
const sword = (c, h, U, p) => { const W = edgeOf(U, p.wr || 0), k = c.k, at = (s) => add(h, U, s * k);
  blade(c, h, U, W, 3.4, WL, 3.3, { M: ST, taper: 0.24, tip: 9, notch: 2, blood: null, paint(a, b, H) { const e = H - Math.abs(b); if (Math.abs(b) < 0.95 && a < 30) return Math.abs(b) < 0.34 ? (a > 7 && a < 27 && ((a * 0.62) % 2.2) < 1.2 ? RD[3] : ST[1]) : b < 0 ? ST[2] : ST[3]; if (e < 0.55) return b < 0 ? ST[7] || ST[6] : ST[5]; return b < 0 ? ST[5] : ST[3]; } });
  hilt(c, h, U, W, { T: GD, guard: 9.4, r: 1.25, sweep: 3.6, grip: 9, pom: 2.5, leather: LE, at: 2.6 });
  c.V.ball(add(h, U, -10.1 * k), 1.3 * k, (q) => RD[lum(nq(q)) > 0.5 ? 4 : 3], c.G('weapon')); for (const s of [1, -1]) c.V.ball(add(add(h, U, 5.6 * k), W, s * 9.6 * k), 1.5 * k, (q) => gilt(nq(q), 1), c.G('weapon')); void at; };
const BIG = VEE(31, GD, RD[0], { crown: true }), SHW = 10.4, STOP = 20, SFOOT = -23;
const door = (c, A) => { const p = c.p, q = p.sh || {}, k = c.k, hw = (a) => (a > STOP - 4 ? SHW * Math.sqrt(Math.max(0.25, 1 - ((a - STOP + 4) / 4.6) ** 2 * 0.75)) : SHW);
  const S = shield(c, A, { top: STOP, foot: SFOOT, w: SHW, hw, curve: 2.6, yaw: 44, out: 4.4, rise: 0, rim: PL, rimR: 1.15, ...q, face(a, b, e, n, x) {
    if (e < 1.9) return e > 0.9 && ((a * 1.0 + 60) % 5) < 1 && e < 1.7 ? PL[5] : metal(PL, n, e < 0.6 ? 1 : 0);
    if (e < 2.3) return RD[0];
    for (const y of [12.6, -5.2, -17]) { const d = Math.abs(a - y); if (d < 1.7) { const s = Math.abs(((b + 40) % 4.6) - 2.3); if (s < 0.75 && d < 0.8) return s < 0.4 && a > y ? PL[6] || PL[5] : PL[4]; return d > 1.2 ? (a > y ? PL[4] : PL[1]) : metal(PL, n, 0); } if (d < 2.1 && a < y) return RD[0]; }
    const V = BIG(x.x, (8.6 - a) * k); if (V) return V;
    const rr = Math.hypot(b, a + 11.2); if (Math.abs(rr - 3.7) < 0.8) return a > -11.2 && Math.abs(b) < 1 ? GD[1] : rr > 3.7 ? IR[lum(n) > 0.4 ? 5 : 3] : IR[2]; if (Math.hypot(b, a + 7.6) < 1.7) return a > -7.4 ? GD[4] : GD[2]; if (rr < 5.1 && rr > 4.4 && a < -11) return RD[0];
    if (Math.abs(((b + 40) % 3.7) - 0.2) < 0.2) return RD[1]; const g = Math.sin(a * 0.9 + Math.floor((b + 40) / 3.7) * 2.3); return RD[clamp(step(lum(n), [0.1, 0.5, 0.9]) + 1 + (g > 0.86 ? -1 : 0), 0, 4)]; } });
  for (let i = 0; i < 5; i++) { const b = (i / 4 - 0.5) * 2 * (SHW - 1.6), o = S.P(SFOOT + 0.4, b), t = S.P(SFOOT - 5.4, b); c.V.tube([o, t], [1.35 * k, 0.2 * k], (e) => metal(PL, nq(e), 2), c.G('shield')); } };

// ---------------------------------------------------------------- his plate: towers for shoulders, the gate's chain
const towers = (c, { c0, up, out, r, far, d, G }) => { const fw = unit(V3.cross(out, up)), f0 = fw[0] < 0 ? fw.map((v) => -v) : fw, k = c.k;
  // a course of stones round the crown and four merlons standing on it, each with its lit head and its dark side
  for (let i = 0; i < 4; i++) { const a = ((i - 1.5) * 37 * Math.PI) / 180, D = unit(add(add([0, 0, 0], up, Math.cos(a)), f0, Math.sin(a))), W = unit(add(add([0, 0, 0], f0, Math.cos(a)), up, -Math.sin(a))), o = add(add(c0, D, r * 0.8), out, r * 0.62);
    for (const [z, sh] of [[-2.4, 2], [0, 0]]) c.V.panel(add(o, out, z * k), D, W, [[0, -2.5 * k], [0, 2.5 * k], [5.6 * k, 2.3 * k], [5.6 * k, -2.3 * k]], (x, y) => { const h = x / k, w = y / k; if (h > 4.7) return PL[clamp(6 - d - sh, 1, 6)]; if (h > 4.1) return PL[1]; if (Math.abs(h - 1.3) < 0.24) return PL[1]; return PL[clamp((w < -1.5 ? 4 : w > 1.3 ? 1 : 3) - d - (sh ? 1 : 0), 0, 6)]; }, c.G(G)); } void far; };
const link = (w, x) => { const t = ((x % 4.4) + 4.4) % 4.4, flat = t < 2.2; if (flat) { const e = Math.hypot((t - 1.1) / 1.35, w / 1.35); return e > 1 ? 0 : e < 0.52 ? 1 : 2; } return Math.abs(w) < 0.55 ? 3 : 0; };
const chest = (c, q) => { const { u, v, a, full, n } = q;
  if (u > 4.4 && u < 16 && a < full * 0.56) { const w = v * 0.7 + (u - 10.6) * 0.72, x = v * 0.72 - (u - 10.6) * 0.7, l = link(w, x); if (l) return l === 1 ? VOID : IR[clamp(step(lum(n), [0.05, 0.5]) + (l === 3 ? 2 : 3), 0, IR.length - 1)]; if (Math.abs(w) < 1.75) return PL[0]; }
  if (a < full * 0.2 && u > 5.6 && u < 15.4 && Math.abs(a - full * 0.17) < 0.5) return gilt(n, -1); return cuirass(c, q); };
const lock = (c, q) => { const k = c.k, P = (x, y, z = 0) => [q[0] + x * k, q[1] + y * k, q[2] + 2 + z]; c.V.tube([P(-1.8, 2.4), P(-1.8, 0), P(0, -1.6), P(1.8, 0), P(1.8, 2.4)], [1, 1, 1, 1, 1].map((v) => v * 0.7 * k), (e) => iron(nq(e), 1), c.G('lock')); c.tube([P(0, 1.8), P(0, 7.6)], [3.4, 2.9], (e) => { if (Math.abs(e.s) < 0.2 && e.q > 0.34 && e.q < 0.74 && (e.q < 0.54 ? Math.abs(e.s) < 0.2 : Math.abs(e.s) < 0.1)) return VOID; return e.q < 0.12 || e.q > 0.88 ? gilt(nq(e)) : gilt(nq(e), -1); }, 'lock', { flat0: true, flat1: true }); };
const capeOut = clothPaint({ ramp: [RD[0], RD[0], RD[1], RD[2], RD[3]], hem: GD, hemW: 0.8, folds: 9, rag: 1 }), ragged = clothPaint({ ramp: [RD[0], RD[0], RD[1], RD[2], RD[3]], folds: 9, rag: 2 });
const cape = (c, q, m) => { const e = q.back ? { ...q, back: false } : q; if (!c.p.torn) return capeOut(c, e, m); const t = q.i / (m.rows - 1), a = q.j / (m.cols - 1); if (t > 0.62 + 0.3 * Math.abs(Math.sin(a * 11 + 0.6)) + 0.08 * Math.sin(a * 37)) return 0; if (Math.hypot((a - 0.3) * 3, (t - 0.46) * 5) < 0.3 || Math.hypot((a - 0.72) * 4, (t - 0.33) * 5) < 0.24) return 0; return ragged(c, e, m); };
const TV = VEE(15, GD, RD[0], { crown: true }), tab = clothPaint({ ramp: RD, line: RD, hem: GD, hemW: 0.9, rag: 0, folds: 3 });
const tabard = (c, q, m) => { const x = (q.j / (m.cols - 1) - 0.5) * m.wide * c.k, y = (q.i / (m.rows - 1)) * m.len; const V = q.back ? 0 : TV(x, y - 7 * c.k); return V || tab(c, q, m); };

export const CAPTAIN = knight({
  id: 'approach', k: K, loom: 8, M: PL, trim: RD, under: PAL.FOES_GARRISON.black, oath: [FL[0], FL[0], FL[1], FL[2], FL[4]], wlen: WL, wear: 0.8, rust: null, mailArms: true, helm: GREAT, helmK: 0.9, neck: 1.6, frame: [760, 480, 330, 460], grand: gothic({ T: RD, flute: 0 }),
  B: { SHR: 10.4, UA: 10.6, FA: 10.4, T: 18.4, TH: 17, SH: 16.8 }, chestW: 1.2, chestD: 1.14, armG: 1.18, legG: 1.16, chest,
  stand: { hip: [0, 34], lean: 3, curl: 2, yaw: 40, hn: [10, 27, 14], w: 58, hf: [22, 35, -8], fn: [9.5, 0, 0], ff: [-10, 0, 0] }, pauld: { r: 7.6, n: 3, len: 2.7, taper: 0.06, over: towers }, faulds: { n: 4, u1: -4 }, tassets: { len: 0.6, lames: [0.24, 0.44, 0.64], r: 6.5 }, weapon: sword, shield: door, belt: LE,
  gorget: { rows: [[14.4, 6.6, 8], [16.4, 6, 7], [18.6, 5, 5.4], [20.4, 4.8, 5]] },
  cloth: [CAPE({ len: 46, wid: 9.4, n: 12, wide: 27, pile: 1.4, flare: 1.25, paint: cape }), TABARD({ len: 25, arc: 30, n: 7, wide: 11, u: 1.6, dep: 9.4, wid: 9.4, paint: tabard }), HUNG({ id: 'lockc', len: 4, at: (g) => g.at(1, 2.4, 10, g.yawP), end: lock })] });

// ---------------------------------------------------------------- the clips, keyed in a man's pixels
const P = CAPTAIN.P, both = -5.5, HIT = (x = {}) => ({ on: 1, hit: true, sw: { s0: 13, s1: WL, from: 0, ...x } }), II = { shield: null, torn: 1, eye: 1, hf: undefined };
// what is left of the shield, going everywhere: its boards, its iron
const burst = (t) => { const fn = (F, c) => { const k = c.k; for (let i = 0; i < 9; i++) { const a = (-150 + i * 34) * Math.PI / 180, r = (8 + (i * 7) % 9) * (0.4 + t * 1.5), x = (24 + Math.cos(a) * r) * k + F.ox, y = -(38 - Math.sin(a) * r - t * t * 9) * k + F.oy, q = a + t * (i % 2 ? 2.4 : -1.9), l = (3.4 + (i * 5) % 4) * k, w = (1.6 + (i % 3) * 0.7) * k, U = [Math.cos(q), Math.sin(q)], N = [-U[1], U[0]], v = (s, e) => [x + U[0] * l * s + N[0] * w * e, y + U[1] * l * s + N[1] * w * e];
    // what flies is his own shield: its boards with the gilt of the V torn across two of them, lengths of the studded rim, and the teeth
    const kind = i % 3 === 0 ? 'rim' : i % 4 === 1 ? 'tooth' : 'board', at = (px, py) => [((px + 0.5 - x) * U[0] + (py + 0.5 - y) * U[1]) / k, ((px + 0.5 - x) * N[0] + (py + 0.5 - y) * N[1]) / k], L = l / k + (kind === 'rim' ? 2.6 : 1.6), H = kind === 'rim' ? 1.05 : kind === 'tooth' ? 1.5 : w / k + 0.7;
    const inn = (s, e) => { if (Math.abs(s) > L) return false; if (kind === 'tooth') return Math.abs(e) < H * (1 - (s + L) / (2 * L)); if (kind === 'rim') return Math.abs(e - s * s * 0.045) < H; return Math.abs(e) < H && s < L - 1.6 * Math.abs(Math.sin(e * 3.1 + i)) && s > -L + 1.5 * Math.abs(Math.sin(e * 2.3 + i * 2)); };
    for (let py = Math.floor(y - (L + 3) * k); py <= y + (L + 3) * k; py++) for (let px = Math.floor(x - (L + 3) * k); px <= x + (L + 3) * k; px++) { const [s, e] = at(px, py); if (!inn(s, e)) { if (inn(s + 1 / k, e) || inn(s - 1 / k, e) || inn(s, e + 1 / k) || inn(s, e - 1 / k)) F.img.px(px, py, INK); continue; }
      if (kind === 'tooth') { F.img.px(px, py, PL[e < 0 ? 6 : 3]); continue; }
      if (kind === 'rim') { const q = e - s * s * 0.045; F.img.px(px, py, Math.hypot(((s + 20) % 3.4) - 1.7, q) < 0.46 ? PL[7] ?? PL[6] : PL[q < -0.45 ? 6 : q < 0.4 ? 4 : 2]); continue; }
      const band = Math.abs(s - L * 0.42) < 0.9, V = i % 4 === 2 && Math.abs(e * 1.2 + s * 0.62 + 0.3) < 1.0;
      F.img.px(px, py, band ? (Math.hypot(s - L * 0.42, e) < 0.45 ? PL[7] ?? PL[6] : PL[e < -H * 0.4 ? 5 : 3]) : V ? GD[e < 0 ? 5 : 3] : Math.abs(e) < 0.24 ? RD[0] : RD[e < -H * 0.5 ? 4 : e < H * 0.45 ? 3 : 2]); } } }; fn.toString = () => 'burst' + t; return fn; };
export function clips() {
  const A = {}, seq = (...fr) => ({ loop: false, frames: fr }), S1 = P(), S2 = P({ ...II, both, hip: [0, 32.6], lean: 9, curl: 6, yaw: 30, hn: [13, 27, 12], w: 122, fn: [12, 0, 0], ff: [-11, 0, 0], ha: -6 });
  A.idle = breathing(S1, [14, 10, 14, 10]); A.idle2 = breathing(S2, [10, 8, 10, 8], { name: 'idle2' });
  A.walk = tread(S1, { adv: 4.6, dur: 10, h: 33.2, lean: 6 }); A.walk2 = tread(S2, { adv: 5, dur: 8, h: 31.8, lean: 13 });

  // the cleave: the sword back over his right shoulder with the shield still before him, held, and over
  const sh = { yaw: 44 }, c0 = P({ hip: [-1, 33], lean: 0, yaw: 48, hn: [8, 42, 14], w: 166, hf: [20, 37, -8] }), c1 = P({ hip: [-4, 32], lean: -7, curl: -4, yaw: 64, hyaw: 42, hn: [-13, 61, 14], w: 196, pn: [-0.6, -0.4, 0.8], hf: [17, 39, -8], fn: [12, 2, -12], ff: [-10, 0, 0], ha: 4, sh }), c2 = P({ ...c1, hip: [-6, 31], lean: -10, curl: -6, yaw: 70, hn: [-16, 67, 13], w: 206, hf: [17, 40, -8], fn: [13, 3, -16], ha: 8, eye: 1 });
  const c3 = P({ hip: [1, 32.4], lean: 3, yaw: 66, hyaw: 42, hn: [-8, 67, 13], w: 162, pn: [-0.6, -0.4, 0.8], hf: [18, 38, -8], fn: [17, 0, 0], ff: [-11, 1, 14], eye: 1 }), c4 = P({ hip: [8, 27], lean: 24, curl: 3, yaw: 24, hyaw: 42, hn: [30, 27, 12], sy: -4.6, w: 71, hf: [14, 30, -10], fn: [20, 0, 0], ff: [-13, 2.6, 40], ha: -24, eye: 1, embed: 3, sh: { yaw: 52 } }), c5 = P({ ...c4, hip: [8, 25.4], lean: 29, hn: [30, 24.6, 12], w: 69 }), c7 = P({ hip: [4, 29.6], lean: 17, curl: 4, yaw: 26, hn: [20, 27, 13], w: 66, hf: [19, 32, -9], fn: [18, 0, 0], ff: [-12, 1, 18], ha: -6 }), c8 = P({ hip: [1, 32.6], lean: 8, curl: 3, yaw: 34, hn: [13, 27, 14], w: 60, hf: [21, 34, -8], fn: [12, 0.6, 0], ff: [-10, 0, 0] });
  A.cleave = seq(f(5, c0), f(8, c1), f(10, c2), f(25, { ...c2, hip: [-6.6, 30.4], w: 211, hn: [-17, 66.6, 13] }), f(3, c3, HIT({ s0: 18 })), f(3, c4, HIT({ s0: 16, back: 1 })), f(8, c5), f(34, { ...c5, hip: [8, 26], lean: 27 }), f(9, c7), f(9, c8), f(8, S1));

  // the shove: the door drawn in and thrown in the face of a man too near it
  const v1 = P({ hip: [-4, 31.6], lean: 2, yaw: 62, hn: [0, 30, 15], w: 40, hf: [13, 36, -4], fn: [10, 0, 0], ff: [-12, 0, 0], sh: { yaw: 52 }, eye: 1 }), v2 = P({ hip: [9, 28.6], lean: 13, curl: -2, yaw: 34, hyaw: 42, sy: -4, hn: [2, 30, 15], w: 30, hf: [31, 31, -4], fn: [20, 0, 0], ff: [-13, 2.4, 36], ha: -14, sh: { yaw: 36, tilt: -7 }, eye: 1 });
  A.shove = seq(f(6, P({ hip: [-2, 33], yaw: 50, hn: [5, 28, 14], w: 50, hf: [18, 36, -6] })), f(28, v1), f(4, { ...v2, hip: [5, 30.4], lean: 14, hf: [27, 36, -4] }, { on: 1 }), f(5, v2, { on: 1 }), f(13, { ...v2, hip: [9, 28] }), f(9, P({ hip: [4, 31.6], lean: 10, yaw: 26, hn: [8, 28, 14], w: 48, hf: [26, 35, -7], fn: [15, 0, 0], ff: [-11, 0, 0] })), f(8, S1, { share: ['cleave', 10] }));

  // the bash: the whole door swung up over the yard and its teeth driven into it
  const b1 = P({ hip: [-3, 33.4], lean: -6, curl: -4, yaw: 40, hn: [-4, 32, 15], w: 34, hf: [15, 58, -7], pf: [0.5, 0.2, -0.8], fn: [11, 0, 0], ff: [-11, 0, 0], ha: 6, sh: { yaw: 40, tilt: 8 } }), b2 = P({ ...b1, hip: [-5, 32.6], lean: -12, curl: -7, yaw: 46, hf: [10, 66, -7], fn: [12, 2.4, -14], ha: 10, eye: 1, sh: { yaw: 40, tilt: 16 } }), b4 = P({ hip: [6, 30], lean: 12, yaw: 34, hyaw: 40, sy: -4, hn: [-1, 31, 15], w: 30, hf: [28, 44, -6], fn: [18, 0, 0], ff: [-12, 1, 20], ha: -10, eye: 1, sh: { yaw: 40, tilt: -4 } }), b5 = P({ hip: [9, 25], lean: 20, curl: 2, yaw: 36, hyaw: 40, sy: -5, hn: [0, 27, 15], w: 34, hf: [32, 25, -5], fn: [20, 0, 0], ff: [-14, 2.6, 40], ha: -14, eye: 1, sh: { yaw: 40, tilt: -8 } });
  A.bash = seq(f(4, P({ hip: [-1, 34], hn: [5, 29, 14], w: 46, hf: [21, 42, -8] })), f(8, b1), f(8, b2), f(18, { ...b2, hip: [-5.4, 32.2], hf: [9, 67, -7] }), f(3, b4, { on: 1 }), f(6, b5, { on: 1 }), f(22, { ...b5, hip: [9, 25.6] }), f(10, P({ hip: [5, 30], lean: 14, curl: 4, yaw: 24, hn: [6, 28, 14], w: 46, hf: [25, 33, -7], fn: [16, 0, 0], ff: [-12, 1, 16] })), f(9, S1, { share: ['cleave', 10] }));

  // the charge: all of him down behind the door, and the yard shaking
  const q0 = { lean: 21, curl: 4, yaw: 20, hyaw: 34, hn: [-12, 33, 14], pn: [-0.8, 0, 0.6], w: 252, hf: [27, 34, -5], ha: -12, eye: 1, sh: { yaw: 38, tilt: -5 } };
  A.chargeIn = seq(f(9, P({ ...q0, hip: [-3, 30], lean: 12, w: 230, hn: [-8, 32, 14], hf: [20, 35, -6], fn: [10, 0, 0], ff: [-12, 0, 0] })), f(16, P({ ...q0, hip: [-6, 27], lean: 19, w: 246, hf: [19, 33, -5], fn: [9, 0, 0], ff: [-15, 1, 20] })));
  A.charge = { loop: true, frames: Array.from({ length: 6 }, (_, i) => { const st = (e) => { e = ((e % 6) + 6) % 6; return e < 3 ? [14 - e * 9, e === 2 ? 1.6 : 0, e === 2 ? 26 : 0] : [[-13, 7, 58], [-2, 8, 24], [10, 5, -14]][e - 3]; }, b = [-1.6, 0, 1.2][i % 3], s = Math.cos((i / 6) * Math.PI * 2); return f(5, P({ ...q0, hip: [5, 29.6 + b], yaw: 20 - s * 6, yawP: 14 + s * 8, fn: st(i), ff: st(i + 3), hn: [-12 - s * 1.5, 33 + b, 14], hf: [27, 34 + b * 0.7, -5] }), { adv: 9 }); }) };

  // the call: his point flung up at the wall walk, and brought down at the marked man
  const k1 = P({ hip: [-2, 34], lean: -7, curl: -5, yaw: 52, hn: [8, 62, 13], w: 172, pn: [0, -0.6, 0.8], ha: 10, eye: 1 }), k2 = P({ hip: [4, 32], lean: 11, curl: 2, yaw: 18, hn: [26, 40, 12], w: 88, fn: [15, 0, 0], ha: -8, eye: 1 });
  A.call = seq(f(5, c0, { share: ['cleave', 0] }), f(6, { ...k1, hn: [10, 54, 13], w: 164, lean: -4 }), f(30, k1), f(4, { ...k2, hn: [22, 50, 12], w: 122, lean: 5 }), f(14, k2), f(8, S1, { share: ['cleave', 10] }));

  A.call2 = seq(f(5, S2, { share: ['idle2', 0] }), f(6, P({ ...II, both, hip: [-1, 34], lean: -5, yaw: 50, hn: [6, 54, 13], w: 172, ha: 6 })), f(26, P({ ...II, both, hip: [-2, 34], lean: -9, curl: -6, yaw: 54, hn: [4, 63, 12], w: 178, pn: [0.2, -0.5, 0.9], ha: 8 })), f(16, P({ ...II, both, hip: [5, 31], lean: 14, curl: 3, yaw: 20, hn: [25, 36, 11], w: 88, fn: [16, 0, 0], ha: -12 })), f(8, S2, { share: ['cleave2', 9] }));

  // the shield goes: he is thrown back off it, looks at his empty hand, and shuts it on the sword
  const r0 = P({ hip: [-8, 31.4], lean: -18, curl: -10, yaw: 58, hn: [2, 34, 14], w: 58, hf: [23, 50, -8], handF: 'open', shield: null, eye: 2, ha: -8, fn: [8, 3, -18], ff: [-13, 0, 0] });
  A.shatter = seq(f(4, { ...r0, fx: [burst(0.12)] }), f(6, { ...r0, hip: [-9, 31], fx: [burst(0.5)] }), f(6, { ...r0, hip: [-10, 31], lean: -16, fn: [7, 0, 0], fx: [burst(1)] }), f(22, P({ hip: [-7, 30], lean: 10, curl: 14, yaw: 40, hn: [4, 27, 14], w: 48, hf: [19, 36, -6], pf: [0, -1, -0.2], handF: 'open', shield: null, torn: 1, eye: 2, ha: 18, fn: [8, 0, 0], ff: [-14, 0, 0] })), f(9, P({ ...II, both, hip: [-5, 30], lean: 12, curl: 12, yaw: 44, hn: [10, 27, 13], w: 60, ha: 18, fn: [9, 0, 0], ff: [-13, 0, 0] })), f(10, P({ ...II, both, hip: [-4, 33], lean: -8, curl: -8, yaw: 58, hn: [5, 50, 13], w: 176, ha: -6, fn: [11, 0, 0], ff: [-12, 0, 0] })), f(18, P({ ...II, both, hip: [-4, 33.4], lean: -14, curl: -12, yaw: 62, hn: [4, 53, 13], w: 180, ha: -10, fn: [11, 0, 0], ff: [-12, 0, 0] })), f(9, S2));
  A.hurt = seq(f(6, P({ hip: [-6, 31.6], lean: -15, curl: -8, yaw: 58, hn: [0, 31, 14], w: 44, hf: [17, 40, -8], fn: [8, 2.6, -16], ff: [-12, 0, 0], eye: 2, ha: -6 })), f(10, P({ hip: [-6, 30], lean: 8, curl: 10, yaw: 44, hn: [6, 26, 14], w: 50, hf: [18, 31, -8], ff: [-13, 0, 0], eye: 2, ha: 18 })), f(12, P({ hip: [-5, 30.6], lean: 7, curl: 9, yaw: 42, hn: [7, 26, 14], w: 52, hf: [19, 32, -8], ff: [-13, 0, 0], eye: 2, ha: 14 })), f(8, S1, { share: ['cleave', 10] }));

  // both hands on it: up over the horns with the blade hung behind him, his face between his arms (UPA)
  const UPA = { pn: [-0.7, -0.2, 0.7], pf: [0.8, 0.3, -0.5], hyaw: 42 };
  const d0 = P({ ...II, both, hip: [-2, 33], lean: 0, yaw: 54, hn: [6, 40, 14], w: 150, ha: 4 }), d2 = P({ ...II, both, hip: [-5, 31.6], lean: -8, curl: -6, yaw: 60, ...UPA, hn: [-9, 75, 8], w: 254, fn: [13, 3, -16], ff: [-11, 0, 0], ha: 6 }), d3 = P({ ...II, both, hip: [1, 32.4], lean: 3, yaw: 62, hyaw: 42, hn: [-4, 75, 10], w: 176, pn: [-0.6, -0.4, 0.8], pf: [0.8, 0.3, -0.5], fn: [17, 0, 0], ff: [-11, 1, 14] }), d4 = P({ ...II, both, hip: [8, 27], lean: 25, curl: 3, yaw: 30, hyaw: 42, hn: [29, 26, 10], sy: -4.6, w: 70, fn: [20, 0, 0], ff: [-13, 2.6, 40], ha: -26, embed: 3 }), d5 = P({ ...d4, hip: [8, 25.2], lean: 30, hn: [29, 24, 10], w: 68 }), d7 = P({ ...II, both, hip: [4, 29.4], lean: 18, curl: 5, yaw: 26, hn: [20, 26, 12], w: 82, fn: [18, 0, 0], ff: [-12, 1, 18], ha: -6 });
  A.cleave2 = seq(f(3, d0), f(5, { ...d2, hip: [-3, 32.4], lean: -4, hn: [-4, 70, 10], w: 238 }), f(6, d2), f(12, { ...d2, hip: [-5.8, 31], lean: -10, hn: [-10.4, 74.6, 8], w: 259 }), f(2, d3, HIT({ s0: 18 })), f(3, d4, HIT({ s0: 14, back: 1 })), f(6, d5), f(22, { ...d5, hip: [8, 26], lean: 28 }), f(9, d7), f(8, S2));
  // the reave: drawn round behind him level with his own belt, and taken off at the height of a man's head: get under it
  const e1 = P({ ...II, both, hip: [-4, 28], lean: 13, curl: 4, yaw: 84, hn: [-9, 46, 13], w: 112, wz: 158, fn: [13, 0, 0], ff: [-13, 0, 0], ha: -6 }), e2 = P({ ...II, both, hip: [4, 26.4], lean: 19, curl: 4, yaw: 34, hn: [19, 22.6, 13], sy: -2, w: 82, wz: 24, fn: [18, 0, 0], ff: [-13, 1, 18], ha: -14 }), e3 = P({ ...II, both, hip: [6, 26], lean: 21, curl: 4, yaw: 8, hn: [23, 22, 10], sy: -3, w: 82, wz: -12, fn: [19, 0, 0], ff: [-14, 2, 34], ha: -16 }), e4 = P({ ...II, both, hip: [4, 27.6], lean: 15, curl: 4, yaw: -14, hn: [17, 24, 8], w: 86, wz: -50, fn: [18, 0, 0], ff: [-13, 1.4, 24], ha: -8 });
  A.reave = seq(f(4, { ...e1, hip: [-2, 31], yaw: 60, hn: [3, 40, 14], w: 112, wz: 70 }), f(6, { ...e1, yaw: 76, wz: 130 }), f(18, e1), f(3, { ...e2, fx: [swath({ c: [2, 21.6], rx: 63, ry: 10, a0: 172, a1: 14, w: 0.46 })] }, { on: 1 }), f(4, { ...e3, fx: [swath({ c: [5, 20.6], rx: 66, ry: 9, a0: 112, a1: -10, w: 0.4 })] }, { on: 1 }), f(6, e4), f(14, { ...e4, hip: [3, 28.4] }), f(9, d7, { share: ['cleave2', 8] }), f(8, S2, { share: ['cleave2', 9] }));
  const l1 = P({ ...II, both, hip: [-3, 23], lean: 25, curl: 10, yaw: 56, hn: [-4, 33, 13], w: 214, fn: [11, 0, 0], ff: [-10, 1.4, 22], ha: -12 }), l2 = P({ ...II, both, hip: [3, 35], lean: 4, curl: -3, yaw: 58, ...UPA, hn: [-3, 76, 8], w: 240, fn: [6, 1.4, 20], ff: [-9, 2.4, 40] }), la = P({ ...II, both, air: 1, hip: [2, 38], lean: 0, curl: -6, yaw: 60, ...UPA, hn: [-6, 81, 8], w: 252, fn: [12, 15, 8], ff: [-7, 11, 50], ha: 4 });
  A.leap = seq(f(7, { ...l1, hip: [-1, 28], lean: 17, w: 190, hn: [2, 37, 13] }), f(13, l1), f(7, l2)); A.air = { loop: true, frames: [f(7, la), f(7, { ...la, curl: -8, w: 256, fn: [12, 14, 10] })] };
  A.land = seq(f(2, { ...d3, hip: [3, 30], hn: [0, 70, 10], w: 162 }, HIT({ s0: 18 })), f(3, { ...d4, hip: [8, 23], lean: 32 }, HIT({ s0: 14, back: 1 })), f(8, { ...d5, hip: [8, 21], lean: 33 }), f(16, { ...d5, hip: [8, 22.4], lean: 32 }), f(9, d7, { share: ['cleave2', 8] }), f(8, S2, { share: ['cleave2', 9] }));

  // the roar: his point stamped into the yard, both fists on the pommel, his head flung back and the fire coming through the bars
  const w1 = P({ ...II, both: -6, hip: [0, 33], lean: 4, yaw: 46, hyaw: 42, sy: -3, hn: [17, 47.4, 7], w: 1, ha: 6, fn: [11, 0, 0], ff: [-11, 0, 0] }), w2 = P({ ...w1, hip: [-3, 33.4], lean: -13, curl: -13, ha: -22, hn: [15, 46, 7], w: 4, yaw: 50 });
  A.roar = seq(f(5, { ...w1, hn: [23, 47, 9], w: -3, lean: -8, ha: -10 }), f(6, { ...w1, hip: [0, 31], hn: [22, 44, 8], w: -3, lean: -3, curl: -2, ha: -8 }), f(9, w2), f(33, { ...w2, hip: [-3.6, 33], lean: -15, curl: -15 }), f(9, S2, { share: ['cleave2', 9] }));
  A.hurt2 = seq(f(8, P({ ...II, both, eye: 2, hip: [-6, 31.6], lean: -16, curl: -9, yaw: 60, hn: [2, 40, 13], w: 150, fn: [8, 2.6, -16], ff: [-12, 0, 0] })), f(12, P({ ...II, both, eye: 2, hip: [-5, 30], lean: 12, curl: 11, yaw: 40, hn: [10, 25, 13], w: 104, ff: [-13, 0, 0], ha: 16 })), f(8, S2, { share: ['cleave2', 9] }));

  // the end: he goes down on his knee on his own sword before the gate, and will not let go of it, and does
  const kn = P({ ...II, eye: 2, both: -6, hip: [-4, 17], lean: 12, curl: 12, yaw: 28, hn: [26, 44.6, 9], w: -4, fn: [12, 0, 0], ff: [-16, 1, 64], ha: 16 }), gone = { ...II, wn: null, both: undefined, handN: 'open', handF: 'open' };
  A.death = seq(f(9, P({ ...II, eye: 1, both: undefined, hip: [-5, 32.4], lean: -19, curl: -11, yaw: 66, hn: [4, 42, 14], w: 128, hf: [18, 50, -7], handF: 'open', fn: [10, 3, -20], ff: [-9, 0, 0], ha: -14 })), f(9, P({ ...II, eye: 2, both, hip: [-6, 30], lean: 10, curl: 9, yaw: 34, hn: [12, 34, 12], w: 26, fn: [6, 0, 0], ff: [-13, 1, 18], ha: 14 })), f(10, { ...kn, hip: [-5, 24], fn: [11, 0, 0], ff: [-14, 1, 44] }), f(18, kn), f(18, { ...kn, eye: 3, lean: 20, curl: 18, hip: [-4, 16], ha: 30, hn: [26, 44, 9] }), f(5, { ...kn, eye: 3, lean: 36, curl: 18, hip: [-1, 14.6], hn: [30, 40, 9], w: -20, ha: 30 }),
    f(5, P({ ...gone, eye: 3, hip: [0, 10.6], lean: 62, curl: 14, yaw: 14, hn: [33, 12, 10], hf: [26, 4, -9], fn: [-6, 0, 20], ff: [-19, 1, 70], floorW: [44, 8, 74], ha: 10 })), f(98, P({ ...gone, eye: 4, hip: [-1, 6.4], lean: 87, curl: 5, yaw: 6, hn: [31, 2, 10], hf: [25, 2, -10], pn: [0, -1, 0.6], fn: [-31, 1, 74], ff: [-34, 1, 74], fnz: 6, floorW: [44, 1.6, 90] })));
  return A;
}

// Two atlases, for the two together would pass 2048 px in one: boss_approach (behind the shield) and boss_approach_broken (from
// the blow that breaks it to his death; tools/art/packs/approach.mjs), each with what he brings into the yard
const BROKEN = /2$|^(shatter|reave|leap|air|land|roar|death)$/, pts = (F, g) => ({ sc: [Math.round(g.armF.hand[0] + 5 * K), Math.round(g.armF.hand[1])] });
const make = (only, o = {}) => { const B = new Lord('approach').add(CAPTAIN, clips, { only, pts, ...o }); if (!o.loose || (only && only('props'))) for (const [k, img, ox, oy] of props()) B.still(k, img, ox, oy); return B; };
export const bake = () => make((n) => !BROKEN.test(n)).build();
export const bakeTwo = () => make((n) => BROKEN.test(n)).build();

// ---------------------------------------------------------------- what he brings into the yard
function props() {
  const out = [], Ir = ENV.iron, Wd = ENV.wood, St = ENV.stone, red = P2.red;
  // the gate's teeth: a grille of iron bars, cross-banded and riveted, its foot a row of spikes
  { const w = 56, h = 184, I = new Img(w, h);
    for (let i = 0; i < 6; i++) { const x = 3 + i * 10; I.rect(x, 0, 6, h - 14, Ir[2]); I.rect(x, 0, 2, h - 14, Ir[4]); I.rect(x + 5, 0, 1, h - 14, Ir[1]); I.poly([[x - 0.5, h - 14], [x + 6.5, h - 14], [x + 3, h]], (px, py) => (px < x + 3 ? Ir[5] : Ir[3])); }
    for (const y of [10, 66, 122]) { I.rect(0, y, w, 7, Ir[3]); I.rect(0, y, w, 2, Ir[5]); I.rect(0, y + 6, w, 1, Ir[1]); for (let i = 0; i < 6; i++) I.rect(5 + i * 10, y + 2, 2, 2, Ir[5]); }
    out.push(['ap_grille', I, 28, h]); }
  // a crossbow bolt, point first, coming down and to the west (the slope it flies at: 5 across for 4 down)
  { const I = new Img(26, 22), u = [5 / Math.hypot(5, 4), -4 / Math.hypot(5, 4)], tip = [1, 20];
    for (let k = 0; k < 24; k++) { const x = tip[0] + u[0] * k, y = tip[1] + u[1] * k; I.rect(Math.round(x), Math.round(y), 2, 1, k < 4 ? HERO.steel[3] : Wd[k > 18 ? 4 : 3]); }
    for (const s of [-1, 1]) for (let k = 17; k < 23; k++) I.px(Math.round(tip[0] + u[0] * k + s * 2), Math.round(tip[1] + u[1] * k + 1 + s), C('#d2b6b2'));
    out.push(['ap_bolt', I, 1, 20]); }
  // the quake: flags heaved up and broken, three phases
  for (let k = 0; k < 3; k++) { const w = 40, h = 30, I = new Img(w, h);
    for (let j = 0; j < 4; j++) { const cx = 6 + j * 9 + ((k + j) % 2) * 2, ht = 10 + ((j * 7 + k * 5) % 13) + (j === 1 || j === 2 ? 6 : 0), lean = (j - 1.5) * 2 + (k - 1);
      I.poly([[cx - 5, h], [cx + 5, h], [cx + 3 + lean, h - ht], [cx - 2 + lean, h - ht + 2]], (x, y) => tone(St, (x < cx + lean ? 0.62 : 0.38) - (h - y) * -0.004)); I.line(cx - 2 + lean, h - ht + 2, cx + 3 + lean, h - ht, St[6]); }
    for (let i = 0; i < 5; i++) I.rect(4 + ((i * 11 + k * 5) % 32), 4 + ((i * 7 + k * 3) % 12), 2, 2, St[(i + k) % 2 ? 4 : 3]);
    out.push(['ap_rock' + k, I, 20, h]); }
  // a pavise: a tall wooden shield on a prop leg, painted in the city's red with Velscour's V on it, iron bound
  // boards under red leather, a raised spine down the middle of it, a rim of studded iron, and spikes to stand it in the ground
  for (const broken of [0, 1]) { const w = 44, h = 70, I = new Img(w, h), RL = LIVERY.red.field, GL = LIVERY.red.metal, R = (i) => RL[clamp(Math.round(i), 0, RL.length - 1)];
    I.poly([[31, h], [36, h], [27, 18], [23, 20]], Wd[1]); I.line(31, h - 1, 24, 20, Wd[3]);
    const jag = [31, 25, 29, 21, 27, 33, 26, 30, 23], L0 = 4, R0 = 38, crown = (x) => 9 - Math.sqrt(Math.max(0, 1 - ((x - 21) / 17.5) ** 2)) * 8, top = (x) => (broken ? jag[clamp(((x - L0) / 4) | 0, 0, 8)] + ((x * 3) % 4) : Math.round(crown(x)));
    for (let x = L0; x <= R0; x++) for (let y = top(x); y < h - 5; y++) {
      const e = Math.min(x - L0, R0 - x), rt = !broken && y - top(x) < 3, foot = y > h - 9;
      if (e < 3 || rt || foot) { const stud = e === 1 && y % 7 === 3 || foot && x % 6 === 3 && y === h - 7; I.px(x, y, stud ? Ir[5] : x - L0 < 1 || rt && y === top(x) ? Ir[4] : x === R0 || y === h - 6 ? Ir[1] : Ir[x < 21 ? 3 : 2]); continue; }
      const sp = Math.abs(x - 21), v = sp < 4 ? (x < 21 ? 3.6 : 1.6) : x < 21 ? 2.6 - (sp - 4) * 0.02 : 1.9 - (sp - 4) * 0.05; I.px(x, y, R(e === 3 || sp === 4 && x > 21 ? v - 1 : v)); }
    for (let k = 0; k < 4; k++) I.poly([[6 + k * 9, h - 5], [11 + k * 9, h - 5], [8.5 + k * 9, h]], Ir[k & 1 ? 2 : 3]);
    if (!broken) vee(I, 21, 17, 23, GL, { crown: true, shadow: RL[0] });
    else for (let x = L0 + 1; x < R0; x++) { const y = top(x); I.px(x, y, Wd[4]); I.px(x, y + 1, Wd[3]); I.px(x, y + 2, Wd[2]); }   // the torn ends of the boards
    out.push([broken ? 'ap_pavise_broken' : 'ap_pavise', I, 22, h]); }
  // a mark on the flags where the bolts will fall: the red of the wall walk's lanterns caught on the stones
  { const I = new Img(36, 8); I.ellipse(18, 4, 17, 3.6, (x, y) => (bayer(x, y) < 0.55 ? (Math.abs(x + 0.5 - 18) < 8 ? red[5] : red[4]) : 0)); out.push(['ap_mark', I, 18, 6]); }
  // a grille's shadow on the flags under its slot
  for (const k of [0, 1]) { const I = new Img(64, 10); I.ellipse(32, 5, 31, 4.5, (x, y) => (bayer(x, y) < (k ? 0.35 : 0.75) ? INK : 0)); out.push([k ? 'ap_shadow2' : 'ap_shadow', I, 32, 7]); }
  return out;
}

// ---------------------------------------------------------------- the yard (atlas arena_approach)
export function bakeArena() {
  const T = 16, list = [];
  list.push(['sky', sky(256, 420, 11), 128, 420]);
  list.push(['keep', keep(380, 300, 4), 190, 300]);
  // the curtain wall: fifteen tiles of it, its wall walk and battlements at the top, a lantern bracket
  { const w = 240, h = 22 * T + 22, I = new Img(w, h), top = 22;
    battlement(I, 0, w, top, AR.stone);
    ashlar(I, 0, top + 25, w, h, AR.stone, { v: 0.28, bw: 46, course: 22, shade: (x, y) => -((y - top) / h) * 0.1 });
    // a buttress at the joint of each run of wall, stepped back twice, lit down its left face
    ashlar(I, 0, top + 25, 26, h, AR.stone, { v: 0.36, bw: 26, course: 22, seed: 7, shade: (x) => (x < 4 ? 0.1 : x > 21 ? -0.12 : 0) });
    for (const y of [top + 120, top + 240]) { I.rect(0, y, 26, 4, AR.stone[4]); I.rect(0, y + 4, 26, 2, AR.stone[1]); }
    // an arrow loop, and a lantern on a bracket under the wall walk: the walk's red glass
    { const x = 132; I.rect(x - 2, top + 70, 5, 30, C('#04030c')); I.rect(x - 2, top + 70, 5, 1, AR.stone[2]); }   // an arrow slit
    { const x = 70, y = top + 44; I.rect(x - 1, y - 8, 12, 2, AR.iron[2]); I.rect(x + 9, y - 6, 2, 4, AR.iron[2]); I.rect(x + 6, y - 2, 8, 11, AR.iron[1]); I.rect(x + 7, y - 1, 6, 8, P2.red[4]); I.rect(x + 8, y, 3, 4, ENV.flame[3]); }
    out(list, 'wall', I, w / 2, h); }
  // the gallery over the yard, its slot where the teeth hang
  list.push(['gallery', gallery(240, 56), 120, 56]);
  // the gatehouse at the east end: two drum towers and the gate passage between them, arched, its portcullis up in
  // the arch (the doorway in the east wall is the way through)
  { const w = 16 * T, h = 28 * T, I = new Img(w, h), S = AR.stone;
    ashlar(I, 0, 40, w, h, S, { v: 0.38, bw: 28, course: 14, seed: 9, shade: (x) => (x < 30 || x > w - 30 ? -0.08 : 0) });
    battlement(I, 0, w, 40, S);
    // the arch over the passage (at the foot, its right half under the east wall)
    const ax = w - 56, ay = h - 6 * T, aw = 104;
    for (let y = ay - 40; y < h; y++) for (let x = ax - aw / 2; x < ax + aw / 2; x++) { const dx = (x - ax) / (aw / 2), r = y < ay ? Math.hypot(dx, (y - ay) / 40) : Math.abs(dx); if (r < 1) I.px(x, y, r > 0.84 ? S[r > 0.92 ? 5 : 3] : C('#06050e')); }
    for (let x = ax - aw / 2 + 10; x < ax + aw / 2 - 8; x += 12) { I.rect(x, ay - 34, 4, 22, AR.iron[2]); I.rect(x, ay - 34, 1, 22, AR.iron[4]); I.poly([[x, ay - 12], [x + 4, ay - 12], [x + 2, ay - 4]], AR.iron[3]); }
    // the arms over the gate: Velscour's V on his shield
    arms(I, ax, ay - 96, { w: 40 });
    // banners of the city's red down the towers
    for (const bx of [41, w - 125]) banner(I, { cx: bx, top: 66, w: 40, len: 136, bare: false });
    list.push(['gatehouse', I, w / 2, h]); }
  // the west end: the road's last bend comes in through a lower arch in the wall
  { const w = 16 * T, h = 16 * T, I = new Img(w, h), S = AR.stone;
    ashlar(I, 0, 22, w, h, S, { v: 0.34, bw: 26, course: 13, seed: 2 }); battlement(I, 0, w, 22, S);
    const ax = 40, ay = h - 6 * T, aw = 90;
    for (let y = ay - 34; y < h; y++) for (let x = ax - aw / 2; x < ax + aw / 2; x++) { const dx = (x - ax) / (aw / 2), r = y < ay ? Math.hypot(dx, (y - ay) / 34) : Math.abs(dx); if (r < 1) I.px(x, y, r > 0.84 ? S[r > 0.92 ? 5 : 3] : C('#06050e')); }
    list.push(['bend', I, w / 2, h]); }
  return bakeAtlas(list);
}
function out(list, k, I, ox, oy) { list.push([k, I, ox, oy]); }

show(import.meta.url, (only) => make(only, { loose: true }));
