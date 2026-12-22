// The Pendulum Knight, the boss of the Clock Tower (src/bosses/clock.js). Atlas boss_clock.
// A clockwork knight on Straker's own bones (_panoply.mjs), twice his height and a little over: blued steel trimmed with
// brass, a clock's dial for a breastplate (its hands keep the fight's time), an hour hand for a crest. What looks out from
// under it is a doll's: white enamel, cracked, over a brass jaw with a grille for teeth and a lamp behind. A great wheel turns
// on each shoulder, the key it is wound by turns in its back, two driving weights swing on their chains from its belt; and
// for a weapon the pendulum itself, a gridiron rod with a brass death's head for a bob and a blade like a new moon under it.
//   node tools/art/bosses/clock.mjs <out.png> [clip ...]   contact sheet
import { knight, f, Lord, gothic, tread, breathing, show, lunge, V3, PAL, INK, lum, step, nq, clamp, lerp, metal, cuirass, wear, eyeOf, fin, horn, haft, edgeOf, facet, HUNG, TABARD, VEE, clothPaint } from './_panoply.mjs';
import { ENV, HERO, Img, C } from './_pk.mjs';
import { BOSSES_3 as B3 } from '../palette.mjs';

const { add, unit } = V3, K = 2, BL = [...B3.blued, C('#b4d0e0')], BS = B3.brass, EN = B3.enamel, FL = ENV.flame, IR = ENV.iron, BK = PAL.FOES_GARRISON.black, ST = PAL.FOES_GARRISON.steel, VOID = BL[0];
const brass = (n, d = 0) => BS[clamp(step(lum(n), [0.02, 0.34, 0.66, 0.9]) + 1 + d, 0, 6)], white = (n, d = 0) => EN[clamp(step(lum(n), [0.04, 0.42]) + 1 + d, 0, 3)];

// ---------------------------------------------------------------- a wheel: n teeth, radius r, turned by a turn of its own (never a turned
// picture: every turn is worked out afresh), its rim, spokes and hub
const wheel = (r, n, a, o = {}) => (x, y) => { const d = Math.hypot(x, y), t = Math.atan2(y, x) - a, tooth = (((t / (Math.PI * 2)) * n) % 1 + 1) % 1 < 0.5, r0 = r - (o.tooth ?? 1.5); if (d > (tooth ? r : r0)) return 0; const N = unit([x * 0.12, y * 0.12, 1]), lit = -(x * 0.5 + y * 0.8) / (d || 1); if (d > r0 - 0.35) return BS[lit > 0.2 ? 5 : lit < -0.4 ? 2 : 3]; if (d > r0 - (o.rim ?? 1.5)) return BS[clamp((lit > 0.35 ? 5 : lit < -0.35 ? 3 : 4) + (o.d || 0), 0, 6)]; if (d < (o.hub ?? 1.5)) return d < 0.55 ? BS[1] : BS[lit > 0 ? 5 : 3];
  for (let k = 0; k < (o.sp ?? 5); k++) { const g = a + (k / (o.sp ?? 5)) * Math.PI * 2, al = x * Math.cos(g) + y * Math.sin(g), ac = -x * Math.sin(g) + y * Math.cos(g); if (al > 0 && Math.abs(ac) < (o.w ?? 0.5)) return BS[ac < 0 ? 4 : 3]; } void N; return o.back ?? 0; };

// ---------------------------------------------------------------- the helm: a doll's face under a blued dome
const DOLL = { square: 0.98, rows: [[-3, 4.4, 4.8, 4.8], [-1, 4.8, 5, 5.2], [0.6, 5.3, 5, 5.2], [2.8, 5.6, 5.1, 5.4], [4.6, 5.5, 5.4, 5.6], [6.4, 5.2, 5.7, 5.8], [8.2, 5.7, 5.9, 6], [9.4, 6.2, 6.1, 6.2], [11, 5.6, 5.8, 5.8], [13, 4, 4.4, 4.2], [14.6, 1.8, 2, 1.9], [15, 0, 0.3, 0.1]],
  bump: (h, th) => { const a = Math.abs(th); let b = 0; if (a < 9 && h > 3.4 && h < 7) b += (1 - a / 9) * 0.9 * Math.min(1, (7 - h) / 2); if (a > 12 && a < 44 && h > 4.6 && h < 7.6) b -= 1.1 * (1 - Math.abs(a - 28) / 17); return b; },
  paint(c, { h, th, a, n }) {
    if (h < -0.7) return h < -2 ? brass(n) : metal(BL, n, -1);
    if (a < 60 && h < 8.3) {
      const e = Math.hypot((a - 29) / 18, (h - 5.7) / 2.1), lid = 6.5 + (a - 12) * 0.035; if (e < 1 && h < lid) return Math.hypot((a - 28) / 5, (h - 5.6) / 0.7) < 1 ? eyeOf(c, 3) : VOID; if (h >= lid && h < lid + 0.55 && a > 8 && a < 50) return EN[0];
      if (h < 3.1) {   // the jaw: brass, hinged, a grille where a mouth would be
        if (h > 2.75) return VOID; if (h > 0.3 && h < 2.75 && a < 52) { const t = ((th + 184.5) % 17.5) / 17.5, out = c.p.eye >= 3; return t < 0.54 ? (out ? VOID : FL[c.p.eye === 1 ? 3 : 2]) : out ? BS[3] : BS[0]; } if (Math.hypot((a - 53) / 5, (h - 1.6) / 0.6) < 1) return BS[1]; return brass(n, h < 0.5 ? -1 : 0); }
      const cr = (x0, y0, x1, y1) => { const t = clamp((h - y0) / (y1 - y0)); return h <= Math.max(y0, y1) && h >= Math.min(y0, y1) && Math.abs(th - lerp(x0, x1, t)) < 2; }; if (cr(33, 4.4, 41, 3.3) || cr(41, 3.4, 36, 3.1) || cr(16, 8.3, 21, 7.4) || cr(-30, 4.4, -24, 3.2)) return EN[0];
      if (h < 4.7 && a > 38 + (4.7 - h) * 3 && a < 58) return EN[1]; if (a < 4) return white(n, 1); return white(n, th < 0 && a < 12 ? -1 : 0); }
    if (a < 66 && h < 8.6) return brass(n, a < 63 ? 1 : -1);
    if (h >= 8.3 && h < 10) return h < 8.6 || h > 9.7 ? BS[1] : Math.abs(((th + 180) % 15) - 7.5) < 1.7 ? BS[1] : brass(n, 1);                     // the band, notched like a wheel's rim
    if (Math.hypot((a - 90) / 17, (h - 4.6) / 2.1) < 1) { const r = Math.hypot((a - 90) / 17, (h - 4.6) / 2.1); return r > 0.8 ? BS[1] : Math.abs(h - 4.6 - (a - 90) * 0.03) < 0.36 ? BS[1] : brass(n, 1); }   // the screw it hangs by
    if (h > 10 && (a < 5 || Math.abs(a - 90) < 6 || a > 175)) return brass(n, 0); return metal(BL, n, 0); },
  extra(c, J) { fin(c, J, [[13.6, 1.1], [18, 1], [20.4, 2.7], [22.6, 2.2], [24.4, 0.7], [31, 0.1], [31, -0.1], [24.4, -0.7], [22.6, -2.2], [20.4, -2.7], [18, -1], [13.6, -1.1]], (h, x) => { if (Math.hypot((h - 21) / 1.35, x / 1.25) < 1) return 0; return BS[x > 0.15 ? 5 : x < -0.6 ? 2 : 4]; }, { lift: 0.5 }); c.V.ball(J.P(14.2, 0, 0), 1.9 * J.k, (q) => brass(nq(q)), c.G('crest')); } };

// ---------------------------------------------------------------- the pendulum
const AT = 22, BR = 6.6, WL = AT + 11;
const pendulum = (c, h, U, p) => { const W = edgeOf(U, p.wr || 0), k = c.k, q = (s, w = 0, z = 0) => add(add(add(h, U, s * k), W, w * k), [0, 0, 1], z * k), Z = unit(V3.cross(U, W)), S = Z[2] < 0 ? Z.map((v) => -v) : Z;
  haft(c, h, U, -12, AT - 4, 0.95, { ramp: BS, base: 2, wrap: [[-3, 3, HERO.leather], [-11.6, -7, HERO.leather]], cap: BS });
  for (const w of [-1.9, 1.9]) c.tube([q(5.6, w), q(AT - 7, w)], [0.62, 0.62], (e) => metal(BL, nq(e), 1), 'weapon'); for (const s of [5, 11, AT - 7]) c.tube([q(s, -2.9), q(s, 2.9)], [0.85, 0.85], (e) => brass(nq(e), 0), 'weapon');   // the gridiron, that keeps true time hot or cold
  for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, b = ((i + 1) / 9) * Math.PI * 2, r = 1.7; c.tube([q(-13.8 + Math.cos(a) * r, Math.sin(a) * r), q(-13.8 + Math.cos(b) * r, Math.sin(b) * r)], [0.55, 0.55], (e) => brass(nq(e), 1), 'weapon'); }
  // the blade: a new moon, its horns up round the bob
  const O = q(AT), arc = Array.from({ length: 25 }, (_, i) => { const a = ((i - 12) / 12) * 2.06; return [Math.cos(a) * 11 * k, Math.sin(a) * 11 * k]; }), inn = [[-3.4 * k, 7.6 * k], [1.6 * k, 6.4 * k], [3.4 * k, 0], [1.6 * k, -6.4 * k], [-3.4 * k, -7.6 * k]];
  c.V.panel(add(O, S, -0.5 * k), U, W, [...arc, ...inn], (a, b) => { const x = a / k, y = b / k, r = Math.hypot(x, y), r2 = Math.hypot(x + 4.1, y); if (r2 < 9.7) return 0; const e = 11 - r, n = Math.sin(Math.atan2(y, x) * 9.7); if (e < 0.34 && n > 0.93) return 0; if (e < 0.75) return ST[ST.length - 1]; if (e < 2) return y < 0 ? ST[5] : ST[4]; if (e < 2.4) return ST[2]; if (r2 < 10.3) return ST[2]; return y < 0 ? ST[4] : ST[3]; }, c.G('weapon'), { lift: 0 });
  // the bob: a lens of brass in a blued ring, and a death's head beaten up out of it, that hangs upright when it hangs
  const disc = Array.from({ length: 28 }, (_, i) => [Math.cos((i / 28) * Math.PI * 2) * BR * k, Math.sin((i / 28) * Math.PI * 2) * BR * k]);
  c.V.panel(add(O, S, 1.1 * k), U, W, disc, (a, b) => { const x = a / k, y = b / k, r = Math.hypot(x, y), N = [0, 1, 2].map((i) => (U[i] * x + W[i] * y) / BR * 0.95 + S[i] * Math.sqrt(Math.max(0.05, 1 - (r / BR) ** 2 * 0.9)));
    if (r > BR - 0.9) return metal(BL, N, 2); if (r > BR - 1.3) return BS[0]; const up = -x, ay = Math.abs(y);   // up: toward the rod
    if (r > BR - 2) return brass(N, 0); if (Math.hypot((up - 0.2) / 1.2, (ay - 1.65) / 1.15) < 1) return Math.hypot((up - 0.1) / 0.5, (ay - 1.55) / 0.5) < 1 && c.p.eye === 1 ? FL[4] : BS[0]; if (up < -0.7 && up > -1.9 && ay < 0.2 + (-0.7 - up) * 0.45) return BS[0];
    if (up < -2.4 && up > -4 && ay < 2.2) return Math.abs(((y + 9) % 1.1) - 0.55) < 0.2 || Math.abs(up + 3.2) < 0.16 ? BS[0] : BS[5]; if ((up < -1.6 && ay > 3) || (up < -4)) return BS[1]; return brass(N, 1); }, c.G('bob')); };

// ---------------------------------------------------------------- the plate: the dial, the wheels, the key
const DR = 5, DU = 10.5;
const chest = (c, q) => { const { u, v, n } = q, x = -v, y = u - DU, d = Math.hypot(x, y);
  if (d < DR + 1.15 && u > 4.7) { if (d > DR) return d > DR + 0.85 ? BS[1] : BS[(-x * 0.5 + y * 0.9) / d > 0.2 ? 5 : (-x * 0.5 + y * 0.9) / d < -0.5 ? 2 : 4]; const t = c.p.clock || 0, hand = (a, l, w) => { const s = Math.sin(a * Math.PI * 2), k = Math.cos(a * Math.PI * 2), al = -x * s + y * k, ac = x * k + y * s; return al > -0.9 && al < l && Math.abs(ac) < w * (1 - Math.max(0, al) / l * 0.5); };
    if (d < 0.75) return BS[4]; if (hand(t, 4.1, 0.42) || hand(t / 12 + 0.32, 2.8, 0.62)) return BL[1]; const g = ((Math.atan2(-x, y) / (Math.PI * 2)) * 12 + 24) % 1, m = Math.min(g, 1 - g), i = Math.round((Math.atan2(-x, y) / (Math.PI * 2)) * 12 + 12) % 3; if (d > 3.35 && d < 4.55 && m < (i ? 0.09 : 0.15)) return i ? BL[2] : BL[0]; if (d > 4.72) return EN[1]; if (Math.abs(-x * 0.7 + y * 0.3 - 1.9) < 0.14 && d > 2 && x < 0) return EN[0]; return EN[lum(n) > 0.36 || y > 1 ? 3 : 2]; }
  return cuirass(c, q); };
const gears = (c, { c0, up, out, r, far, d, G }) => { const f0 = V3.cross(out, up), k = c.k, o = add(add(c0, out, r * (far ? 0.7 : 0.94)), up, r * 0.1), g = wheel(6.8, 12, (far ? -1 : 1) * (c.p.tk || 0) * (Math.PI / 6), { sp: 5, d: -d, tooth: 1.5, rim: 2.1, hub: 1.9, w: 0.7 }), P = Array.from({ length: 24 }, (_, i) => [Math.cos((i / 24) * 6.2832) * 7 * k, Math.sin((i / 24) * 6.2832) * 7 * k]); if (out[2] * (far ? -1 : 1) < 0) return; if (!far) c.V.panel(o, f0, up, P, (a, b) => g(a / k, -b / k), c.G('gear')); void G; };
const key = (c) => { const { g, k } = c, t = ((c.p.key ?? 20) * Math.PI) / 180, o = g.at(11, -5.4, 1.2), D = g.way(11, -1, 0), up = g.upAt(11), sd = g.way(11, 0, 1), E = unit(add(add([0, 0, 0], up, Math.cos(t)), sd, Math.sin(t))), q = (a, b) => add(add(o, D, a * k), E, b * k);
  c.tube([q(-1.6, 0), q(1.4, 0)], [4.4, 4.1], (e) => (e.q > 0.72 ? brass(nq(e)) : e.q > 0.6 ? BL[0] : metal(BL, nq(e), -1)), 'drum', { flat1: true }); c.tube([q(1, 0), q(6.4, 0)], [1, 0.9], (e) => brass(nq(e)), 'key');
  for (const s of [-1, 1]) for (let i = 0; i < 12; i++) { const A = (i / 12) * 6.2832, Bq = ((i + 1) / 12) * 6.2832, R = 2.5, z = (a) => q(8.2 + Math.cos(a) * R * 0.95, s * (2.5 + Math.sin(a) * R * -1)); c.tube([z(A), z(Bq)], [0.8, 0.8], (e) => brass(nq(e), 0), 'key'); } c.V.ball(q(7.2, 0), 1.2 * k, (e) => brass(nq(e), 1), c.G('key')); };
const weight = (R) => (c, q) => { const k = c.k, P = (y) => [q[0], q[1] + y * k, q[2] + 1]; c.tube([P(0), P(1), P(5.4), P(7.4)], [0.7, 1.9, 1.7, 0.4], (e) => { if (Math.abs(((e.u / k) % 1.7) - 0.85) < 0.2 && e.q > 0.14) return R[1]; return R === BS ? brass(nq(e)) : metal(IR, nq(e), 1); }, 'wt' + (R === BS ? 1 : 2)); };
const NV = VEE(11, BS.slice(1), BK[0]), black = clothPaint({ ramp: BK, line: BK, hem: BS.slice(1, 6), hemW: 0.8, rag: 1, folds: 3 }), tab = (c, q, m) => { const x = (q.j / (m.cols - 1) - 0.5) * m.wide * c.k, y = (q.i / (m.rows - 1)) * m.len * c.k; return (!q.back && NV(x, y - 8 * c.k)) || black(c, q, m); };
const cog = (c) => { if (!c.p.gearIn) return; const h = c.g.armF.hand, k = c.k, g = wheel(5, 10, 0.2, { sp: 6, w: 0.6 }), P = Array.from({ length: 20 }, (_, i) => [Math.cos((i / 20) * 6.2832) * 5.2 * k, Math.sin((i / 20) * 6.2832) * 5.2 * k]); c.V.panel([h[0], h[1] - 3.4 * k, h[2] + 8 * k], [1, 0, 0], [0, 1, 0], P, (a, b) => g(a / k, b / k), c.G('cog')); };

export const PENDULUM = knight({
  id: 'clock', k: K, loom: 6, M: BL, trim: BS.slice(1, 6), under: BK, oath: [FL[0], FL[1], FL[2], FL[3], FL[4]], wlen: WL, wear: 0.5, rust: null, helm: DOLL, helmK: 0.96, neck: 1.8, frame: [520, 380, 230, 350], grand: gothic({ T: BS.slice(1, 6), etch: 0, flute: 0 }),
  chestW: 1.1, chestD: 1.08, armG: 0.98, legG: 0.98, chest, before: key, after: cog,
  stand: { hip: [0, 34], lean: 2, curl: 2, yaw: 66, yawP: 34, hyaw: 40, hn: [-3, 34, 15], pn: [-1, 0.4, 0.4], w: 0, hf: [15, 33, -8], fn: [8.5, 0, 0], ff: [-8, 0, 0] }, pauld: { r: 6, n: 2, len: 2.6, taper: 0.07, over: gears }, faulds: { n: 3, u1: -3.6 }, tassets: { len: 0.55, lames: [0.34, 0.6], r: 5.8 }, weapon: pendulum, belt: HERO.leather,
  cloth: [TABARD({ len: 24, arc: 30, n: 7, wide: 10, u: 1.4, dep: 8, wid: 8, paint: tab }), TABARD({ back: true, len: 27, arc: 46, n: 9, wide: 14, u: 1.8, dep: 7.6, wid: 8, paint: black }), HUNG({ id: 'wt1', len: 9, at: (g) => g.at(1, 2.2, 8.6, g.yawP), end: weight(BS) }), HUNG({ id: 'wt2', len: 5, at: (g) => g.at(1, -2.6, 8.6, g.yawP), end: weight(IR) })] });

// ---------------------------------------------------------------- the clips, keyed in a man's pixels. It moves as a clock does: still, and
// then all at once, and a hair too far, and back
const P = PENDULUM.P, HIT = (x = {}) => ({ sw: { s0: 14, s1: WL, from: 0, ...x } }), both = -8;
// the mainspring, gone: a coil of blued steel out through the dial
const spring = (t) => { const fn = (F, c) => { const g = c.g, k = c.k, o = g.at(DU, 6.4, 1); let px = 0, py = 0; for (let i = 0; i <= 90; i++) { const u = i / 90, a = u * 21, r = (1.2 + u * 5.2 * t) * k, x = Math.round(o[0] + F.ox + u * 24 * t * k + Math.cos(a) * r * 0.5), y = Math.round(o[1] + F.oy - Math.sin(a) * r - Math.sin(u * 3) * 9 * t * k + u * u * 10 * t * k); if (i) F.img.line ? F.img.line(px, py, x, y, Math.cos(a) > 0 ? BL[5] : BL[3]) : F.img.px(x, y, BL[5]); px = x; py = y; } }; fn.toString = () => 'spring' + t; return fn; };
export function clips() {
  const A = {}, seq = (...fr) => ({ loop: false, frames: fr }), S = P(), ck = (i) => ({ clock: i / 60, key: 20 + i * 24, tk: i * 0.25 });
  // at rest the pendulum hangs before it and swings, a little, and the works go round
  A.idle = { loop: true, frames: [-7, 0, 7, 0].map((w, i) => f([9, 7, 9, 7][i], { ...S, ...ck(i), w, wr: 0, hip: [0, 34 - (i % 2) * 0.5], ha: i % 2 ? 2 : 0 })) };
  { const W = tread(S, { adv: 4.2, dur: 6, h: 33.4, lean: 5, x0: 9.5, lift: [4, 5.4, 2.4], w: 6, turn: 5 }); W.frames.forEach((q, i) => Object.assign(q.p, ck(i))); A.walk = W; }

  // the low arc: drawn back behind its heels and held there, ticking; let go through the floor before it; and it goes on over
  const b0 = P({ hip: [-2, 32], lean: 0, yaw: 60, hn: [8, 33, 14], w: -36, hf: [18, 33, -8], clock: 0.2, tk: 0.4, key: 40 }), b1 = P({ hip: [-5, 29.6], lean: -5, curl: -3, yaw: 74, hn: [-8, 33, 13], w: -78, hf: [18, 36, -8], fn: [12, 1.4, -10], ff: [-11, 0, 0], clock: 0.25, tk: 0.8, key: 70, eye: 1 });
  A.sweepWind = seq(f(6, b0), f(6, { ...b1, w: -84, hn: [-9, 34, 13] })); A.sweepHold = { loop: true, frames: [f(5, b1), f(5, { ...b1, w: -81, hip: [-5, 29.2], clock: 0.27, tk: 0.9, key: 82 })] };
  const s0 = P({ hip: [-1, 29], lean: 8, yaw: 50, hn: [4, 33.4, 14], w: -30, hf: [14, 32, -9], fn: [15, 0, 0], ff: [-11, 0, 0], clock: 0.3, tk: 1, eye: 1 }), s1 = P({ ...s0, hip: [4, 28], lean: 14, yaw: 36, hn: [15, 32.6, 14], w: 22, fn: [17, 0, 0], ff: [-12, 1.6, 26], clock: 0.32, tk: 1.3 }), s2 = P({ ...s1, hip: [6, 28.6], lean: 13, yaw: 28, hn: [22, 35, 13], w: 66, clock: 0.34, tk: 1.6 }), s3 = P({ ...s2, hip: [5, 30], lean: 7, yaw: 26, hn: [22, 39, 13], w: 100, clock: 0.36, tk: 1.9 });
  A.sweep = seq(f(3, s0, HIT()), f(3, s1, HIT()), f(3, s2, HIT({ back: 1 })), f(3, { ...s3, w: 96 }), f(9, { ...s3, w: 104, hn: [22, 40, 13] }), f(8, P({ hip: [2, 32.6], lean: 5, yaw: 44, hn: [20, 36, 13], w: 40, fn: [13, 0, 0], clock: 0.38, tk: 2 })));
  // the ebb: what a pendulum does next. It hangs there at the top of its arc, and comes back the way it went
  const e0 = P({ ...s3, w: 108, hn: [21, 41, 13], eye: 1, hip: [4, 31], clock: 0.4 });
  A.ebb = seq(f(22, e0), f(3, { ...s2, w: 58, clock: 0.42, tk: 1.4 }, HIT({ prev: 1 })), f(3, { ...s1, hip: [2, 28], lean: 9, yaw: 44, hn: [11, 32.6, 14], w: 8, tk: 1 }, HIT()), f(3, { ...s0, w: -46, hn: [1, 33.4, 14], tk: 0.7 }, HIT({ back: 1 })), f(9, { ...b1, eye: 0, w: -80, clock: 0.44 }), f(8, b0));

  // the drop: up over its helm, held, ticking slower; and let go
  const u0 = P({ hip: [0, 34], lean: -3, yaw: 58, hn: [10, 52, 13], w: 156, hf: [16, 38, -8], clock: 0.45, tk: 0.3 }), u1 = P({ hip: [-4, 33], lean: -8, curl: -6, yaw: 66, hn: [-15, 62, 11], w: 204, pn: [-0.6, -0.4, 0.7], hf: [18, 40, -7], fn: [12, 1.6, -12], ff: [-10, 0, 0], ha: 6, clock: 0.5, tk: 0.8, key: 60, eye: 1 });
  A.chopWind = seq(f(6, u0), f(6, { ...u1, w: 210 })); A.chopHold = { loop: true, frames: [f(6, u1), f(6, { ...u1, hip: [-4, 32.6], w: 207, clock: 0.52, tk: 0.9, key: 72 })] };
  const d0 = P({ hip: [1, 32.4], lean: 3, yaw: 64, hyaw: 42, hn: [-7, 65, 12], w: 158, pn: [-0.6, -0.4, 0.8], hf: [18, 44, -8], fn: [16, 0, 0], ff: [-11, 1, 14], clock: 0.55, tk: 1.2, eye: 1 }), d1 = P({ both, hip: [8, 26], lean: 26, curl: 6, yaw: 24, hn: [25, 26.4, 11], sy: -2, w: 52, fn: [18, 0, 0], ff: [-13, 2.6, 40], ha: -20, clock: 0.6, tk: 1.8, eye: 1, embed: 3 }), d2 = P({ ...d1, hip: [8, 24.4], lean: 29, hn: [25, 24.6, 11], w: 50, ha: -18 });
  A.chop = seq(f(3, d0, HIT()), f(4, d1, HIT({ back: 1 })), f(11, d2), f(8, P({ both, hip: [5, 28.6], lean: 17, curl: 4, yaw: 32, hn: [22, 31, 12], w: 40, fn: [17, 0, 0], ff: [-12, 1, 18], ha: -8, clock: 0.62, tk: 2 })), f(6, P({ hip: [2, 32.6], lean: 6, yaw: 44, hn: [19, 35, 13], w: 14, fn: [12, 0, 0], clock: 0.64, tk: 2.2 })));

  // the escapement: stock still a beat, and then a step with the death's head thrust out before it
  const t0 = P({ both, hip: [-3, 31.6], lean: 0, yaw: 64, hn: [0, 36, 13], w: 88, fn: [10, 0, 0], ff: [-10, 0, 0], clock: 0.7, tk: 0, key: 20 }), t1 = P({ both, hip: [9, 28.6], lean: 19, yaw: 16, hn: [27, 35, 11], sy: -2, w: 90, fn: [20, 0, 0], ff: [-13, 2.6, 40], ha: -15, clock: 0.72, tk: 0.5, key: 80, eye: 1 });
  A.tickSet = seq(f(8, t0)); A.tickGo = seq(f(3, { ...t1, hip: [7, 29.4], hn: [24, 35.4, 11], fx: [lunge(16, { w: 5 })] }), f(9, t1));

  // the gears: its free hand goes back with one in it
  A.throwWind = seq(f(6, P({ hip: [-1, 33.6], lean: -3, yaw: 50, hn: [15, 36, 13], hf: [-6, 47, -10], w: 4, gearIn: 1, clock: 0.8, tk: 0.3 })), f(8, P({ hip: [-3, 33], lean: -9, curl: -5, yaw: 40, hn: [12, 36, 13], hf: [-14, 58, -10], w: 8, gearIn: 1, ff: [-11, 0, 0], ha: 6, clock: 0.82, tk: 0.7, eye: 1 })));
  A.throw = seq(f(4, P({ hip: [4, 32], lean: 12, yaw: 66, hn: [8, 35, 14], hf: [25, 55, -8], handF: 'open', w: -10, fn: [14, 0, 0], ff: [-11, 1, 18], clock: 0.84, tk: 1 })), f(10, P({ hip: [6, 31], lean: 17, curl: 3, yaw: 70, hn: [6, 34.6, 14], hf: [29, 39, -8], handF: 'open', w: -16, fn: [15, 0, 0], ff: [-12, 1.4, 24], ha: -8, clock: 0.86, tk: 1.3 })), f(6, P({ hip: [2, 33], lean: 6, yaw: 56, hn: [14, 35, 13], w: -4, clock: 0.88, tk: 1.5 })));

  // the hour struck: the pendulum goes round before it like the hand of its own dial, once to a stroke
  const m = (w, x = {}) => P({ hip: [1, 33 + Math.cos(w * Math.PI / 180) * -0.6], lean: 6 + Math.sin(w * Math.PI / 180) * 3, yaw: 40, hn: [17 + Math.sin(w * Math.PI / 180) * 2 + (1 - Math.cos(w * Math.PI / 180)) * 4.6, 38 - Math.cos(w * Math.PI / 180) * 2.4 - Math.max(0, -Math.sin(w * Math.PI / 180)) * (1 - Math.cos(w * Math.PI / 180)) * 4.6, 15], w, hf: [-9, 40, -10], fn: [12, 0, 0], ff: [-11, 0, 0], eye: 1, clock: 1 - w / 360, key: w, tk: w / 60, ...x });
  // its tell: held out before it at arm's length, never overhead, and turning already, slow and slower, once the wrong way up
  A.roundWind = seq(f(8, m(28, { tk: 0 })), f(5, m(0)), f(5, m(-34)), f(5, m(-66)), f(5, m(-96)), f(6, m(-108, { lean: 1, hip: [-1, 32.6] })));
  A.round = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(3, m(180 - i * 45), HIT({ s0: 18 }))) };

  // half its life: the spring is wound tight. It stands with the pendulum over its head and the hands of the dial race
  A.roar = seq(...[0, 0.17, 0.33, 0.5, 0.67, 0.83, 0].map((c, i) => f(i === 6 ? 10 : 7, P({ hip: [i % 2 ? 0.5 : -0.5, 34], lean: -8, curl: -8, yaw: 66, hn: [-13, 64, 11], w: 184 + (i % 2 ? 3 : -3), pn: [-0.6, -0.4, 0.7], hf: [20, 34 + (i % 2), -7], handF: 'open', fn: [11, 0, 0], ff: [-11, 0, 0], ha: -14, eye: 1, clock: c, key: i * 60, tk: i * 0.75 }))));
  A.hurt = seq(f(6, P({ hip: [-4, 32], lean: -10, curl: -6, yaw: 60, hn: [12, 38, 13], w: -16, hf: [16, 40, -8], fn: [9, 2, -14], eye: 2, ha: -10, clock: 0.9, tk: 0.2 })), f(4, P({ hip: [-2, 33], lean: 6, yaw: 54, hn: [16, 35, 13], w: 6, eye: 2, ha: 8, clock: 0.91, tk: 0.2 })));
  // jammed: every wheel in it stopped in the middle of what it was about, and shaking against the tooth that holds it
  const j = P({ hip: [-2, 31], lean: 13, curl: 12, yaw: 46, hn: [19, 35, 13], w: 13, hf: [21, 47, -9], handF: 'open', fn: [10, 0, 0], ff: [-9, 0, 0], eye: 2, ha: 22, clock: 0.93, tk: 0.4, key: 65 });
  A.jam = { loop: true, frames: [f(4, j), f(4, { ...j, hip: [-1.5, 31], ha: 19, tk: 0.5, clock: 0.935, key: 71, w: 15 }), f(4, { ...j, hip: [-2.4, 31], ha: 24, tk: 0.4, w: 12 })] };

  // the end: the spring breaks. It lets the pendulum fall, runs down onto its knees, and does what a clock does: it stops
  const lost = { wn: null, handN: 'open', handF: 'open' }, kn = P({ ...lost, hip: [-2, 17], lean: 14, curl: 16, yaw: 46, hn: [12, 12, 12], hf: [16, 11, -9], fn: [6, 0, 0], ff: [-15, 1, 66], ha: 26, eye: 2, clock: 0.2, tk: 2, floorW: [34, 2, 88] });
  A.death = seq(f(8, P({ hip: [-4, 33], lean: -14, curl: -10, yaw: 58, hn: [10, 50, 14], w: 150, hf: [-10, 48, -9], handF: 'open', ha: -16, eye: 1, clock: 0.3, tk: 0.5, key: 90, fn: [10, 0, 0], ff: [-9, 0, 0] })), f(8, P({ hip: [-3, 33], lean: -16, curl: -12, yaw: 56, hn: [12, 46, 14], w: 120, hf: [-12, 52, -9], handF: 'open', ha: -20, eye: 1, clock: 0.7, tk: 1.5, key: 180, fx: [spring(0.45)] })),
    f(10, P({ ...lost, hip: [-4, 28], lean: 6, curl: 8, yaw: 52, hn: [16, 27, 14], hf: [18, 30, -9], ha: 8, eye: 2, clock: 0.1, tk: 1.9, key: 210, fx: [spring(0.8)], floorW: [30, 9, 74], fn: [9, 0, 0], ff: [-13, 1, 20] })), f(16, { ...kn, hip: [-3, 20], ha: 14, fx: [spring(1)] }), f(14, kn), f(14, { ...kn, eye: 3, lean: 20, curl: 21, hip: [-2, 16], hn: [14, 7, 12], hf: [18, 6, -9], ha: 36 }), f(70, { ...kn, eye: 4, lean: 23, curl: 23, hip: [-2, 15.6], hn: [15, 5, 12], hf: [19, 4.4, -9], ha: 42 }));
  return A;
}

// ---------------------------------------------------------------- what the tower brings: the gears it throws, the wheels of the clock on the
// wall, the bob and the pivot of the great pendulums; each turn of a wheel drawn, never a turned picture
const lens = (I, x0, y0, r, ring) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x, y); if (d > r + 0.2) continue; const N = unit([x / r * 0.95, y / r * 0.95, Math.sqrt(Math.max(0.06, 1 - (d / r) ** 2 * 0.9))]); let v = brass(N, 0); if (d > r - ring) v = metal(BL, N, 1); else if (d > r - ring - 1.4) v = BS[0]; else { const ay = Math.abs(x) / (r * 0.16), up = -y / (r * 0.16); if (Math.hypot((up - 0.4) / 1.15, (ay - 1.7) / 1.1) < 1 || (up < -0.6 && up > -1.8 && ay < 0.2 + (-0.6 - up) * 0.45)) v = BS[0]; else if (up < -2.3 && up > -3.7 && ay < 2.1) v = Math.abs(((x / (r * 0.16) + 9) % 1.05) - 0.5) < 0.2 || Math.abs(up + 3) < 0.15 ? BS[0] : BS[5]; else if ((up < -1.7 && ay > 2.7) || up < -3.7) v = BS[2]; } I.px(x0 + x, y0 + y, v); } };
function props() {
  const out = [], disc = (r, n, a, o, m = 0) => { const s = Math.ceil(r) * 2 + 4, I = new Img(s, s), g = wheel(r, n, a, o); for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) { const v = g(x + 0.5 - s / 2, y + 0.5 - s / 2); if (v) I.px(x, y, v); } I.outline(INK); void m; return [I, s / 2, s / 2]; };
  for (let i = 0; i < 6; i++) out.push([`gear_${i}`, ...disc(10.5, 10, (i / 6) * (Math.PI / 5), { tooth: 3, rim: 3, hub: 3, sp: 6, w: 1.1 })]);
  for (let i = 0; i < 6; i++) out.push([`wheel_${i}`, ...disc(34, 16, (i / 6) * (Math.PI / 8), { tooth: 5, rim: 6, hub: 7, sp: 6, w: 2.4, d: -1 })]);
  { const I = new Img(56, 60); I.poly(Array.from({ length: 41 }, (_, i) => { const a = Math.PI / 2 + ((i - 20) / 20) * 2.0; return [28 + Math.cos(a) * 26, 26 + Math.sin(a) * 26]; }).concat([[28 - 20, 16], [28 - 17, 34], [28, 42], [28 + 17, 34], [28 + 20, 16]]), (x, y) => { const e = 26 - Math.hypot(x - 28, y - 26), r2 = Math.hypot(x - 28, y - 15); if (r2 < 23) return 0; return e < 1.4 ? ST[ST.length - 1] : e < 4 ? (x > 28 ? ST[5] : ST[4]) : e < 5 ? ST[2] : ST[3]; }); lens(I, 28, 26, 17, 3); I.outline(INK); out.push(['bob', I, 28, 26]); }
  { const I = new Img(34, 24); I.rect(4, 3, 26, 6, IR[2]); I.rect(4, 3, 26, 2, IR[3]); for (const x of [7, 26]) I.rect(x, 5, 2, 2, IR[4]); for (let y = -6; y <= 6; y++) for (let x = -6; x <= 6; x++) if (Math.hypot(x, y) < 6.3) I.px(17 + x, 12 + y, Math.hypot(x, y) < 1.6 ? BS[1] : brass(unit([x / 6, y / 6, 0.7]), 0)); I.outline(INK); out.push(['pivot', I, 17, 9]); }
  return out;
}

const make = (only, o = {}) => { const B = new Lord('clock').add(PENDULUM, clips, { only, pts: (F, g) => ({ bob: [Math.round(g.armN.hand[0] + g.U[0] * AT * K), Math.round(g.armN.hand[1] + g.U[1] * AT * K)], fh: [Math.round(g.armF.hand[0]), Math.round(g.armF.hand[1])] }), ...o }); if (!o.loose || (only && only('props'))) for (const [k, img, ox, oy] of props()) B.still(k, img, ox, oy); return B; };
export const bake = () => make().build();
show(import.meta.url, (only) => make(only, { loose: true }));
