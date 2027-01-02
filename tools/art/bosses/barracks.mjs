// General Varkoth, who keeps the curfew of the Barracks Ward (src/bosses/barracks.js), atlas boss_barracks. Three times
// Straker's height on Straker's own bones (_panoply.mjs, the thirty-five knights' rig): blackened plate, fluted and etched
// with gilt vines; a close helm whose visor is wrought as a dead man's face, a gilt comb over it and a general's red
// panache that is hung and swings as feathers do; three spikes on each pauldron; a commander's sash over the cuirass, a
// gilt gorget of rank; at his hip the ward's keys and a curfew lantern alight, on chains; a halberd half as long again as
// he is tall, its axe pierced with a crescent; and on his back the regiment's standard with Velscour's V woven in it,
// until he plants it. The second phase: the standard gone from his back, the eyes of the mask alight.
//   node tools/art/bosses/barracks.mjs <out.png> [clip ...]   contact sheet
import { knight, march, f, Lord, gothic, piece, blown, contact, V3, PAL, INK, lum, step, nq, clamp, lerp, metal, cuirass, wear, eyeOf, fin, horn, haft, axe, spike, edgeOf, facet, PANACHE, HUNG, CAPE, TABARD, VEE, clothPaint, sheet, shiftTone, show, lunge, swath } from './_panoply.mjs';
import { P2, HERO, ENV, Img, C, bayer } from './_pk.mjs';
import { sky, keep, ashlar, battlement, tone, dith, R as AR, bake as bakeAtlas } from './_arena.mjs';
import { ARMS } from '../palette.mjs';

const { add, unit } = V3, PL = P2.plate, GD = ENV.gold, RD = ENV.carpet, PLU = PAL.FOES_GARRISON.plume, ST = PAL.FOES_GARRISON.steel, WD = ENV.wood, LE = HERO.leather, FL = ENV.flame, IR = ENV.iron, VOID = PL[0], K = 3.05;
const gilt = (n, d = 0) => GD[clamp(step(lum(n), [0.05, 0.45, 0.84]) + 1 + d, 0, 5)];

// ---------------------------------------------------------------- the helm: a visor beaten into a dead man's face
const FACE = HERO.steel, face = (n, d = 0) => FACE[clamp(step(lum(n), [0.02, 0.42, 0.74, 0.93]) + d, 0, 4)];
const MASK = { square: 0.88, rows: [[-2, 5.6, 6, 6.2], [-0.6, 4.6, 5.2, 5.2], [0.4, 4.9, 5.2, 5], [2, 5.6, 5.4, 5.2], [4, 5.6, 5.6, 5.4], [6, 5.4, 5.8, 5.6], [8.2, 5.5, 6, 5.7], [9.2, 6.5, 6.2, 5.9], [10.4, 6.4, 6.2, 5.9], [12.4, 5.2, 5.8, 5], [14, 3.4, 4.4, 3.4], [15.2, 1, 1.8, 1], [15.4, 0, 0.3, 0.1]],
  bump: (h, th) => { const a = Math.abs(th); let b = 0; if (a < 11 && h > 4 && h < 9) b += (1 - a / 11) * 1.5 * Math.min(1, (h - 3.8) / 0.9) * Math.min(1, (9 - h) / 2); if (h > 5.4 && h < 8.8 && a > 11 && a < 46) b -= 1.3 * (1 - Math.abs(a - 28) / 18); if (h > 3 && h < 5.8 && a > 30 && a < 66) b += 1 * (1 - Math.abs(a - 48) / 18); return b; },
  paint(c, { h, th, a, n }) {
    if (h < -0.5) return h < -1.5 ? gilt(n) : metal(PL, n, 0);
    if (a < 64 && h < 9.1) {   // the face, in bright steel: sockets, the hole of a nose, a grin whose gaps are the breaths
      const ey = 6.9 - (a - 28) * 0.03, e = Math.hypot((a - 28) / 16, (h - ey) / 1.9); if (e < 1) return Math.hypot((a - 27) / 6.4, (h - ey + 0.2) / 0.82) < 1 ? eyeOf(c, 3) : VOID; if (e < 1.2) return h > ey ? FACE[0] : face(n, 1);
      if (h > 3.5 && h < 5.4 && a > 1.8 && a < 1.8 + (5.4 - h) * 6) return VOID;
      if (h > 0.7 && h < 3.1 && a < 50 - Math.abs(h - 1.9) * 9) { const m = 1.9 + (a / 50) ** 2 * 0.9; if (Math.abs(h - m) < 0.2) return VOID; const t = ((th + 180) % 10) / 10; if (t < 0.24) return VOID; return FACE[lum(n) > 0.3 ? 4 : 3]; }
      if (h < 3.5 && h > 0.6 && a < 54) return FACE[0]; if (a > 50 && a < 60 && h > 1.4 && h < 4.4) return Math.abs(((h * 1.4) % 1.4) - 0.7) < 0.24 ? VOID : FACE[1]; if (a > 61) return PL[0];
      if (h > 8.2) return face(n, 1); return face(n, 0); }
    if (h < 0.7) return gilt(n, -1); if (Math.hypot((a - 80) / 10, (h - 7) / 1.7) < 1) return Math.hypot((a - 80) / 4, (h - 7) / 0.7) < 1 ? GD[1] : gilt(n, 1);
    if (h >= 9 && h < 10.6) return h > 10.2 || h < 9.3 ? gilt(n) : Math.abs(((a * 0.21) % 2) - 1) < 0.34 ? gilt(n, 1) : GD[0];
    if (h < 9 && Math.abs(((h * 1.1 + a * 0.05) % 2.2) - 1) < 0.14) return PL[1]; const w = wear(c, th * 0.12, h, 31, n); if (w) return w; return metal(PL, n, a % 20 < 1.8 && h > 10.6 ? -1 : 0); },
  extra(c, J) { fin(c, J, [[10.6, 6.8], [13, 6.2], [16.2, 3.4], [18.2, -1], [17.2, -5.4], [13.2, -8], [9, -7.6], [10, -4], [13.6, 0], [10, 4]], (h, x, n) => { const r = Math.hypot(h - 9.8, x + 0.6); if (r > 7.5) return gilt(n, 1); if (r > 7) return GD[0]; return Math.abs(((Math.atan2(h - 9.8, x) * 8) % 2) - 1) < 0.22 ? PL[1] : PL[r > 5.6 ? 4 : 3]; }, { lift: 1 }); } };

// ---------------------------------------------------------------- the halberd
const AT = 34, WL = 52;
const halberd = (c, h, U, p) => {
  const W = edgeOf(U, p.wr || 0), k = c.k, q = (s) => add(h, U, s * k);
  haft(c, h, U, -23, AT + 5, 1.12, { ramp: ENV.bark, base: 1, wrap: [[-3.4, 3.4, LE], [-16, -10, LE], [12, 13, GD], [AT - 8, AT - 7.2, GD]], cap: ST });
  for (const s of [-19.6, 7, 20]) c.tube([q(s), q(s + 1.4)], [1.42, 1.42], (e) => gilt(nq(e), e.q > 0.6 ? -1 : 0), 'weapon', { flat0: true, flat1: true });
  for (const z of [1, -1]) c.V.panel(add(q(AT - 7), [0, 0, 1], z * 1.1 * k), U, W, [[0, -0.55], [0, 0.55], [9 * k, 0.6 * k], [9 * k, -0.6 * k]], (a, b) => (Math.abs((a / k) % 2.4 - 1.2) < 0.36 && Math.abs(b) < 1.2 ? ST[6] : b < 0 ? ST[4] : ST[2]), c.G('weapon'));   // the langets, riveted
  axe(c, h, U, W, AT, { M: ST, blood: null, up: 6.4, dn: 9.4, out: 13.6, cut: 3, root: 2.4, paint(a, b, e, n) { const r = Math.hypot(a + 1.4, b - 6.6), r2 = Math.hypot(a + 0.2, b - 7.8); if (r < 2.7 && r2 > 2.3) return VOID; if (r < 3.2 && a < -1.4) return ST[6]; if (e > 3.4 && e < 4.1) return GD[3]; if (b > 1.6 && b < 2.4) return GD[2]; if (Math.hypot(a - 3.1, b - 4) < 0.7 || Math.hypot(a + 5.2, b - 4.6) < 0.7) return ST[1]; return 0; } });
  // the beak behind it, hooked to pull a rider down
  c.V.panel(add(q(AT + 0.4), [0, 0, 1], 0.5 * k), U, [-W[0], -W[1], -W[2]], [[2.2, 0], [1.9, 4], [0.2, 8], [-3.6, 10.6], [-2.4, 7], [-2, 4], [-2.4, 0]].map((v) => v.map((x) => x * k)), (a, b, n) => (a / k < -1.6 + b / k * 0.02 ? ST[2] : a / k > 1 - (b / k) ** 2 * 0.03 ? ST[6] : Math.abs(b / k - 2) < 0.4 ? GD[3] : ST[4]), c.G('weapon'));
  spike(c, q(AT + 4), U, W, 14, 1.7, { M: ST }); c.tube([q(AT + 3.4), q(AT + 5.6)], [1.8, 1.4], (e) => gilt(nq(e)), 'weapon');
};
// ---------------------------------------------------------------- the standard on his back: its pole in his own planes, its cloth its own
const SW = 24, SL = 37, BV = VEE(31, ENV.marble.slice(2), RD[0], { crown: true });
const flag = (c, q, m, w = SW, L = SL) => { const t = q.i / (m.rows - 1), a = q.j / (m.cols - 1), x = (a - 0.5) * w, y = t * L, cut = L - Math.abs(Math.abs(a - 0.5) * 2 - 0.5) * 8 - (Math.sin(a * 31) + 1) * 0.35; if (y > cut) return 0; const n = nq(q); if (y > cut - 1 || Math.abs(x) > w / 2 - 0.9) return gilt(n); if (y > cut - 1.7 || Math.abs(x) > w / 2 - 1.5) return RD[0]; if (y < 1.2) return gilt(n, 1);
  const V = BV((q.back ? -x : x) * c.k, (y - 14.5) * c.k); if (V) return V; if (y > cut - 3 && y < cut - 2.4) return GD[2]; return RD[clamp(step(lum(n) * 0.5 + 0.3, [0.15, 0.55, 0.92]) + (q.back ? 0 : 1), 0, 4)]; };
// where the pole stands: slung at his back, or where a pose has it (p.std: [x, h, angle] of its foot)
const poleOf = (g) => { const p = g.p, k = g.k; if (p.std) { const [x, h, a] = p.std, r = (a * Math.PI) / 180; return { o: [x * k, -h * k, -9 * k], U: [Math.sin(r), -Math.cos(r), 0] }; } const o = g.at(-1, -8, -3), w = add(add([0, 0, 0], g.upAt(10), 1), g.way(10, -1, 0), 0.88), U = unit([Math.min(w[0], -0.16), w[1], w[2]]); o[0] = Math.min(o[0], g.hip[0] - 3 * k); return { o, U }; };   // however he turns, it stands up behind him
const POLE = 49, bar = (g) => { const { o, U } = poleOf(g), lv = Math.abs(U[0]) < 0.8, W = lv ? [1, 0, 0] : unit([-U[1], U[0], 0]); return { o, U, W: W[0] < 0 ? W.map((v) => -v) : W, at: add(o, U, (POLE - 2.4) * g.k) }; };
const STD = { id: 'std', zone: 'up', kn: 9, g: 1.1, damp: 0.86, flare: 0.03, body: false, stiff: 0.05, rest: (g, j, k) => { const b = bar(g), q = add(add(b.at, b.W, ((j / 8 - 0.5) * SW) * g.k), [0, 0, 1], 2.6 * g.k); return [q[0], q[1] + (k / 8) * SL * g.k, q[2]]; }, su: 3, sv: 3, len: SL, wide: SW, crease: 1.86, when: (p) => !p.nostd, pins: (g) => { const b = bar(g); return Array.from({ length: 9 }, (_, j) => ({ p: add(add(b.at, b.W, ((j / 8 - 0.5) * SW) * g.k), [0, 0, 1], 2.6 * g.k), len: SL * g.k })); }, paint: flag };
const pole = (c, o, U, W, at) => { const k = c.k; c.tube([o, add(o, U, POLE * k)], [1, 0.9], (q) => (Math.abs(((q.u / k) % 9) - 4.5) < 0.6 ? gilt(nq(q)) : ENV.bark[clamp(step(lum(nq(q)), [0.15, 0.6]) + 1, 0, 4)]), 'pole', { flat0: true }); c.tube([add(at, W, -(SW / 2 + 1.4) * k), add(at, W, (SW / 2 + 1.4) * k)], [0.85, 0.85], (q) => gilt(nq(q)), 'pole'); for (const e of [-1, 1]) c.V.ball(add(at, W, e * (SW / 2 + 1.8) * k), 1.5 * k, (q) => gilt(nq(q), 1), c.G('pole'));
  spike(c, add(o, U, (POLE - 0.6) * k), U, W, 10, 2.5, { M: GD, g: 'pole' }); c.V.ball(add(o, U, (POLE - 0.4) * k), 1.6 * k, (q) => gilt(nq(q)), c.G('pole')); };

// ---------------------------------------------------------------- what is on his plate
const chest = (c, q) => { const { u, v, a, full, n } = q;
  const sx = v * 0.8 - (u - 10) * 0.86; if (u > 4.8 && u < 15.8 && a < full * 0.5 && Math.abs(sx + 0.4) < 2.3) { const e = Math.abs(sx + 0.4); if (e > 1.95) return gilt(n); if (e > 1.6) return RD[0]; return RD[clamp(step(lum(n), [0.1, 0.5, 0.9]) + 1 + (Math.abs(((sx + 9) % 1.5) - 0.75) < 0.2 ? -1 : 0), 0, 4)]; }   // the commander's sash
  if (a < full * 0.26 && u > 4.8 && u < 15.8) { const e = full * 0.26 - a; if (e < 0.9) return e < 0.35 ? PL[0] : gilt(n, -1); if (u > 9 && a > 0.8 && Math.abs(((a * 1.1 + (15.8 - u) * 0.18) % 2.1) - 1) < 0.17) return metal(PL, n, -1); }   // fluted down from the neck
  return cuirass(c, q); };
const spikes = (c, { c0, dr, up, out, r, far, d, G }) => { for (const [a, b, l] of [[0.2, 0.86, 8.6], [0.72, 0.5, 7.2], [-0.42, 0.86, 7]]) { const o = add(add(c0, up, r * b), out, r * a), D = unit(add(add(add([0, 0, 0], up, b), out, a + 0.1), [-1, 0, 0], far ? 0 : 0.5)); c.V.tube([add(o, D, -1.5 * c.k), add(o, D, 0.6 * c.k)], [2.3 * c.k, 2.1 * c.k], (q) => gilt(nq(q), -d), c.G(G)); c.V.tube([o, add(o, D, l * c.k)], [1.7 * c.k, 0.25 * c.k], (q) => metal(PL, nq(q), 2 - d), c.G(G)); } };
// the lantern of the curfew and the ward's keys, on their chains
const lantern = (c, q) => { const k = c.k, P = (y, x = 0) => [q[0] + x * k, q[1] + y * k, q[2] + 2]; c.tube([P(0), P(1.6)], [1.5, 2.9], (e) => metal(PL, nq(e), 1), 'lamp', { flat0: true, flat1: true }); c.tube([P(1.6), P(7)], [2.5, 2.5], (e) => { const b = Math.abs(((e.s * 1.5 + 9) % 1) - 0.5) < 0.17; if (b || Math.abs(e.q - 0.5) < 0.06) return PL[lum(nq(e)) > 0.4 ? 4 : 2]; return FL[Math.abs(e.s) < 0.42 && e.q > 0.25 ? 4 : Math.abs(e.s) < 0.8 ? 3 : 2]; }, 'lamp', { flat0: true, flat1: true }); c.tube([P(7), P(8.4)], [2.9, 2.3], (e) => gilt(nq(e), -1), 'lamp', { flat0: true, flat1: true }); FL.forEach((v) => c.keep.add(v)); };
const keyring = (c, q) => { const k = c.k, o = [q[0], q[1] + 2 * k, q[2] + 1]; for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2, b = ((i + 1) / 12) * Math.PI * 2; c.V.tube([[o[0] + Math.cos(a) * 1.9 * k, o[1] + Math.sin(a) * 1.9 * k, o[2]], [o[0] + Math.cos(b) * 1.9 * k, o[1] + Math.sin(b) * 1.9 * k, o[2]]], [0.42 * k, 0.42 * k], (e) => gilt(nq(e)), c.G('keys')); }
  for (const [dx, l, R] of [[-1.6, 6, ST], [0.2, 7.2, GD], [1.7, 5.4, ST]]) { const a = [o[0] + dx * 0.7 * k, o[1] + 1.7 * k, o[2] + 0.5], b = [o[0] + dx * 1.3 * k, a[1] + l * k, a[2]]; c.V.tube([a, b], [0.46 * k, 0.46 * k], (e) => R[lum(nq(e)) > 0.4 ? 4 : 2], c.G('keys')); c.V.poly([[b[0], b[1] - 2.2 * k], [b[0] + 1.7 * k, b[1] - 2.2 * k], [b[0] + 1.7 * k, b[1]], [b[0], b[1]]], b[2] + 1, R[3], c.G('keys')); } };
const redCloth = (o) => clothPaint({ ramp: RD, line: RD, hem: GD, hemW: 0.9, rag: 0, ...o }), capeOut = clothPaint({ ramp: [RD[0], RD[0], RD[1], RD[2], RD[3]], hem: GD, hemW: 0.8, folds: 9, rag: 1 }), cape = (c, q, m) => capeOut(c, q.back ? { ...q, back: false } : q, m);

export const VARKOTH = knight({
  id: 'barracks', k: K, loom: 9, M: PL, trim: GD, under: PAL.FOES_GARRISON.black, oath: [FL[0], FL[0], FL[1], FL[2], FL[4]], wlen: WL, wear: 0.7, rust: null, mailArms: true, helm: MASK, helmK: 0.94, neck: 1.7, frame: [760, 452, 330, 440], grand: gothic({}),
  B: { SHR: 10, UA: 10.6, FA: 10.2, T: 18.2, TH: 17, SH: 16.8 }, chestW: 1.14, chestD: 1.1, armG: 1.1, legG: 1.06, chest, smearR: undefined,
  stand: { hip: [0, 34], lean: 3, curl: 2, yaw: 38, hyaw: 44, hn: [14, 31, 12], w: 146, both: -12, fn: [9.5, 0, 0], ff: [-9, 0, 0] }, pauld: { r: 7.4, n: 3, len: 2.7, taper: 0.07, over: spikes }, faulds: { n: 4, u1: -4 }, tassets: { len: 0.62, lames: [0.24, 0.44, 0.64], r: 6.3 }, weapon: halberd, belt: LE,
  gorget: { rows: [[14.6, 6, 7.4], [16.2, 5, 6], [18.2, 4, 4.4], [20.2, 4, 4]] },
  before(c) { if (!c.p.nostd) { const b = bar(c.g); pole(c, b.o, b.U, b.W, b.at); } },
  cloth: [STD, CAPE({ len: 45, wid: 9, n: 12, wide: 26, pile: 1.4, flare: 1.2, paint: cape }), TABARD({ len: 24, arc: 30, n: 7, wide: 11, u: 1.6, dep: 9.4, wid: 9.4, paint: redCloth({ folds: 3 }) }), TABARD({ id: 'sashT', len: 19, arc: 9, n: 4, wide: 5, u: 3.4, dep: 6.4, wid: 9, flare: 0.8, paint: redCloth({ folds: 2, fork: 5 }) }),
    PANACHE({ root: [16, -4.6], a0: -40, curl: -150, len: 28, ramp: PLU, n: 5, sp: 1.7, fan: 9, w: [0.9, 2.6, 2.9, 1.2], stiff: 0.36 }),
    HUNG({ id: 'lampc', len: 8, at: (g) => g.at(1, 3.4, 9.4, g.yawP), end: lantern }), HUNG({ id: 'keysc', len: 4, at: (g) => g.at(1, -3.4, 9.6, g.yawP), end: keyring })] });

// ---------------------------------------------------------------- the clips, keyed in a man's pixels
const P = VARKOTH.P, both = -12, sm = (x = {}) => ({ sw: { s0: 26, s1: WL, from: 0, ...x } }), HIT = { on: 1, hit: true }, II = { nostd: 1, eye: 1 };
export function clips() {
  const A = {}, seq = (...fr) => ({ loop: false, frames: fr });
  const T2 = (e) => (e.nostd ? 'chop2' : 'chop'), breathe = (S, dur, e = {}) => ({ loop: true, frames: dur.map((d, i) => { const q = [0, 0.5, 1, 0.5][i % 4]; return f(d, { ...S, hip: [S.hip[0], S.hip[1] - q * 0.9], curl: (S.curl || 0) + q * 2.4, hn: [S.hn[0] - q * 0.4, S.hn[1] - [0, 0.2, 1.5, 1.3][i % 4], S.hn[2]], w: S.w - [0, 0.4, 1.8, 1.4][i % 4], sy: q * 0.7, syF: q * 0.7, ha: (S.ha || 0) + q * 3, ...e }, i === 3 ? { share: [e.two ? 'idle2' : 'idle', 1] } : {}); }) });
  const S1 = P({ both }), S2 = P({ ...II, both, hip: [1, 32], lean: 10, curl: 6, yaw: 30, hn: [15, 29, 12], w: 128, fn: [12, 0, 0], ff: [-10, 0, 0], ha: -6 });
  A.idle = breathe(S1, [14, 9, 14, 9]); A.idle2 = breathe(S2, [10, 7, 10, 7], { two: 1 });
  const walk = (S, dur, adv, h, lean) => march(P, { adv, x0: 11, dur, h, turn: 7, hipTurn: 7, lift: [4.6, 6, 2.8], each: (i, { late, s }) => ({ ...S, hip: undefined, both, lean, hn: [S.hn[0] - s * 1.2, S.hn[1] + late, S.hn[2]], w: S.w - s * 2, fnz: undefined }) });
  const fixHip = (W, h) => { W.frames.forEach((q, i) => { q.p.hip = [1, h + [-0.9, -1.4, 0, 0.8][i % 4]]; const s = [1, 0.8, 0.3, -0.5, -1, -0.8, -0.3, 0.5][i], n = 8, st = (e) => { e = ((e % n) + n) % n; const X0 = 11, a = q.adv; if (e < 5) return e === 4 ? [X0 - a * e, 1.4, 18] : [X0 - a * e, 0, e === 0 ? -8 : 0]; const t = (e - 4) / 4; return [X0 - a * 4 + a * 4 * t, [4.6, 6, 2.8][e - 5], [34, 8, -14][e - 5]]; }; q.p.fn = st(i); q.p.ff = st(i + 4); q.p.yaw = 36 - s * 8; q.p.yawP = 20 + s * 7; }); return W; };
  A.walk = fixHip(walk(S1, 11, 4.6, 33.2, 6), 33.2); A.walk2 = fixHip(walk(S2, 9, 5, 31.6, 13), 31.6);

  // the chop: his weight goes back under it, it hangs there, and all of him comes down behind the axe. Both fists go up over
  // the crown of his helm and the axe hangs behind him, so that his face is never behind his own arms (UPA)
  const UPA = { pn: [-0.7, -0.2, 0.7], pf: [0.8, 0.3, -0.5], hyaw: 42 };
  const c0 = P({ both, hip: [-1, 33], lean: 0, yaw: 48, hn: [5, 43, 12], w: 172 }), c1 = P({ both, hip: [-3, 32.6], lean: -5, curl: -4, yaw: 60, ...UPA, hn: [-4, 71, 9], w: 236, fn: [12, 2.4, -14], ff: [-10, 0, 0], ha: 4 });
  const c2 = P({ both, hip: [-5, 31.6], lean: -8, curl: -6, yaw: 60, ...UPA, hn: [-8, 75, 8], w: 252, fn: [13, 3.4, -18], ff: [-11, 0, 0], ha: 6, eye: 1 }), c3 = P({ both: -9, hip: [1, 32.4], lean: 3, yaw: 62, hyaw: 42, hn: [-4, 74, 10], w: 176, pn: [-0.6, -0.4, 0.8], pf: [0.8, 0.3, -0.5], fn: [17, 0, 0], ff: [-11, 1, 14], ha: 2, eye: 1 });
  const c4 = P({ both: 11, hip: [8, 27], lean: 27, curl: 4, yaw: 8, hn: [16, 31, 13], sy: -3.4, w: 73, fn: [20, 0, 0], ff: [-13, 2.6, 40], ha: -27, hyaw: 30, eye: 1, embed: 4 }), c5 = P({ ...c4, hip: [8, 25.4], lean: 30, curl: 6, hn: [16, 29.4, 13] }), c7 = P({ both: 11, hip: [4, 29], lean: 19, curl: 5, yaw: 12, hn: [12, 31, 13], w: 88, fn: [18, 0, 0], ff: [-12, 1, 18], ha: -6 }), c8 = P({ both, hip: [1, 32.4], lean: 9, curl: 3, yaw: 32, hn: [15, 33, 12], w: 126, fn: [12, 0.6, 0], ff: [-10, 0, 0] });
  const chop = (d, e) => seq(f(d[0], { ...c0, ...e }), f(d[1], { ...c1, ...e }), f(d[2], { ...c2, ...e, eye: 1 }), f(d[3], { ...c2, ...e, eye: 1, hip: [-5.8, 31], lean: -10, w: 257, hn: [-9.4, 74.6, 8] }), f(d[4], { ...c3, ...e }, { ...HIT, ...sm({ s0: 32 }) }), f(d[5], { ...c4, ...e }, { ...HIT, ...sm({ s0: 30, back: 1 }) }), f(d[6], { ...c5, ...e }), f(d[7], { ...c5, ...e, hip: [8, 26], lean: 30 }), f(d[8], { ...c7, ...e }), f(d[9], { ...c8, ...e }), f(d[10], { ...S1, ...e }));
  A.chop = chop([5, 8, 10, 26, 3, 3, 6, 22, 9, 10, 8], {}); A.chop2 = chop([3, 5, 6, 11, 2, 3, 6, 23, 7, 8, 6], II);

  // the thrust: drawn back along his side and driven down and out at the end of a long lunge, at the height of a man's chest
  const t0 = P({ both: 12, hip: [-2, 33], lean: 0, yaw: 54, hn: [-1, 37, 13], w: 104 }), t1 = P({ both: 13, hip: [-7, 30.6], lean: -7, curl: -2, yaw: 80, hn: [-10, 39, 13], w: 76, fn: [10, 2, -14], ff: [-13, 0, 0], ha: 4, eye: 1 });
  const t3 = P({ both: 12, hip: [6, 30], lean: 16, curl: 2, yaw: 12, hn: [12, 38, 12], w: 71, fn: [20, 1.4, -8], ff: [-12, 2, 32], ha: -6, eye: 1 }), t4 = P({ both: 10, hip: [11, 25.6], lean: 24, curl: 1, yaw: 8, hn: [23, 34.4, 11], sy: -3, w: 68, fn: [25, 0, 0], ff: [-15, 3, 46], ha: -22, hyaw: 30, eye: 1 }), t6 = P({ both: 11, hip: [6, 29.4], lean: 15, yaw: 14, hn: [13, 33, 12], w: 84, fn: [18, 0, 0], ff: [-12, 1.4, 24], ha: -4 });
  const thrust = (d, e) => seq(f(d[0], { ...t0, ...e }), f(d[1], { ...t1, ...e, hip: [-5, 31.6], hn: [-6, 38, 13], w: 86 }), f(d[2], { ...t1, ...e }), f(d[3], { ...t1, ...e, hip: [-8, 30], hn: [-12, 39.4, 13], w: 75 }), f(d[4], { ...t3, ...e, fx: [lunge(WL - 4)] }, { on: 1 }), f(d[5], { ...t4, ...e, fx: [lunge(WL)] }, { on: 1 }), f(d[6], { ...t4, ...e }, { on: 1 }), f(d[7], { ...t6, ...e }), f(d[8], { ...c8, ...e }, { share: [T2(e), 9] }), f(d[9], { ...S1, ...e }, { share: [T2(e), 10] }));
  A.thrust = thrust([5, 10, 10, 14, 3, 6, 16, 10, 10, 8], {}); A.thrust2 = thrust([3, 8, 6, 6, 2, 5, 11, 7, 8, 6], II);

  // the reap: down on his haunches, wound right round to his back, and the axe taken across the flags at a man's shins
  const s0 = P({ both, hip: [-2, 31], lean: 8, yaw: 62, hn: [2, 30, 14], w: 104, wz: 70 }), s1 = P({ both, hip: [-5, 25.6], lean: 16, curl: 8, yaw: 88, hn: [-12, 28, 13], w: 96, wz: 160, fn: [14, 0, 0], ff: [-14, 0, 0], ha: -8, eye: 1 }), s2 = P({ both: 10, hip: [3, 26], lean: 18, curl: 4, yaw: 26, hn: [11, 28, 14], w: 72, wz: 26, fn: [18, 0, 0], ff: [-13, 1, 18], ha: -6, eye: 1 }), s3 = P({ both: 11, hip: [6, 25.4], lean: 22, curl: 6, yaw: 8, hn: [14, 27.6, 13], sy: -3, w: 70, wz: -8, fn: [19, 0, 0], ff: [-14, 2, 34], ha: -10, eye: 1 }), s4 = P({ both: 10, hip: [4, 27], lean: 13, curl: 4, yaw: 14, hyaw: 42, sy: -4.4, hn: [12, 28, 12], w: 78, wz: -38, fn: [18, 0, 0], ff: [-13, 1.4, 24], ha: -4 });
  const reap = (d, e) => seq(f(d[0], { ...s0, ...e, wz: 34, w: 122, hn: [8, 31, 14] }), f(d[1], { ...s0, ...e, hip: [-4, 28], wz: 130, yaw: 78, hn: [-7, 29, 14], w: 100 }), f(d[2], { ...s1, ...e }), f(d[3], { ...s1, ...e, hip: [-6, 24.8], yaw: 92, wz: 166 }), f(d[4], { ...s2, ...e, fx: [swath({ c: [2, 24], rx: 66, ry: 23, a0: 172, a1: 18 })] }, HIT), f(d[5], { ...s3, ...e, fx: [swath({ c: [6, 22], rx: 68, ry: 21, a0: 96, a1: -4, w: 0.3 })] }, HIT), f(d[6], { ...s4, ...e }), f(d[7], { ...s4, ...e, hip: [3, 28] }), f(d[8], { ...c8, ...e }, { share: [T2(e), 9] }), f(d[9], { ...S1, ...e }, { share: [T2(e), 10] }));
  A.reap = reap([5, 8, 8, 24, 4, 5, 7, 14, 10, 8], {}); A.reap2 = reap([3, 6, 6, 13, 3, 4, 6, 10, 8, 6], II);

  // the call: the halberd's foot rung on the flags, his fist up to the watch on the wall, and brought down at the marked man
  const h1 = { hn: [17, 25.4, 13], w: 177, both: undefined, handN: 'fist' };
  const k0 = P({ ...h1, hip: [-1, 34], lean: -2, yaw: 30, hf: [8, 48, -7] }), k1 = P({ ...h1, hip: [-2, 34], lean: -9, curl: -5, yaw: 40, hf: [2, 69, -6], pf: [0.6, 0, -0.6], ha: 12, eye: 1 }), k2 = P({ ...h1, hip: [2, 33], lean: 9, curl: 3, yaw: 8, hf: [27, 45, -4], handF: 'open', ha: -8, fn: [13, 0, 0], eye: 1 });
  A.call = seq(f(5, k0), f(6, { ...k1, hip: [-1, 34], lean: -5, hf: [5, 62, -7] }), f(28, k1), f(4, { ...k2, lean: 3, hf: [20, 60, -4] }), f(14, k2), f(6, { ...S1, both: undefined, hf: [10, 34, -8] }));
  A.call2 = seq(f(4, { ...k0, ...II }), f(24, { ...k1, ...II }), f(16, { ...k2, ...II }), f(6, { ...S1, ...II }, { share: ['chop2', 10] }));

  // the rally: the standard dragged off his back and stamped into the yard behind him, and his mask alight
  const y1 = P({ ...h1, hip: [-2, 33], lean: -5, yaw: 6, std: [-13, 27, -12], hf: [-15, 35, -10], pf: [-0.6, 0.3, -0.6], ha: 6 }), y2 = P({ ...h1, hip: [-3, 33], lean: -9, yaw: 2, std: [-22, 24, -8], hf: [-23.2, 32.6, -10], pf: [-0.6, 0.3, -0.6], ha: 8 }), y4 = P({ ...h1, hip: [-6, 29], lean: -13, yaw: 12, hyaw: 42, sy: -4, hf: [-25, 33, -9], nostd: 1, ff: [-14, 0, 0], ha: 10, eye: 1 }), y6 = P({ ...II, hip: [0, 33.4], lean: -13, curl: -11, yaw: 60, hyaw: 42, hn: [-12, 70, 13], w: 190, pn: [-0.6, -0.4, 0.8], hf: [-15, 42, -7], pf: [-0.6, 0.4, -0.6], handF: 'fist', fn: [12, 0, 0], ff: [-12, 0, 0], ha: -4 });
  A.rally = seq(f(5, P({ ...h1, hf: [2, 38, -8] })), f(9, y1), f(9, { ...y1, lean: -8, std: [-17, 38, -14], hf: [-19.2, 46.6, -10] }), f(9, y2), f(8, y4), f(8, P({ ...II, ...h1, eye: 1, hip: [-2, 31], lean: 9, curl: 8, yaw: 44, hyaw: 42, sy: -4.4, hn: [24, 40, 12], hf: [4, 28, -8], ha: 18 })), f(6, { ...y6, lean: -8, curl: -6 }), f(22, y6), f(11, P({ ...II, both: undefined, hip: [0, 33], lean: 2, hf: [6, 34, -8] })), f(10, S2));

  // the leap: down on his haunches, off both feet, and the axe before him all the way
  const l1 = P({ ...II, both, hip: [-3, 23], lean: 24, curl: 10, yaw: 58, hn: [-6, 34, 13], w: 210, fn: [11, 0, 0], ff: [-10, 1.4, 22], ha: -10 }), l2 = P({ ...II, both, hip: [3, 35], lean: 6, curl: -2, yaw: 58, hn: [-2, 60, 11], w: 208, pn: [0.2, -0.5, 0.9], fn: [6, 1.4, 20], ff: [-9, 2.4, 40], ha: 2 }), la = P({ ...II, both, air: 1, hip: [2, 38], lean: 0, curl: -6, yaw: 66, hn: [-8, 66, 11], w: 218, pn: [0.2, -0.5, 0.9], fn: [12, 15, 8], ff: [-7, 11, 50], ha: 6 });
  A.leap = seq(f(12, { ...l1, hip: [-1, 28], lean: 16, w: 186, hn: [2, 38, 13] }), f(15, l1), f(6, l2)); A.air = { loop: true, frames: [f(6, la), f(6, { ...la, curl: -8, w: 221, fn: [12, 14, 10] })] };
  A.land = seq(f(2, P({ ...c3, ...II, hip: [3, 30], hn: [-2, 71, 10], w: 166 }), { on: 1, sw: { s0: 32, s1: WL, from: 0 } }), f(3, P({ ...c4, ...II, hip: [8, 23], lean: 32 }), { ...HIT, ...sm({ s0: 30, back: 1 }) }), f(7, P({ ...c5, ...II, hip: [8, 21], lean: 33 })), f(18, P({ ...c5, ...II, hip: [8, 22.4], lean: 32 })), f(8, { ...c7, ...II }, { share: ['chop2', 8] }), f(7, { ...c8, ...II }, { share: ['chop2', 9] }));

  // his standard cut down: it goes through him like a wound
  const o1 = P({ ...II, eye: 3, ...h1, hn: [15, 26, 13], w: 172, hip: [-5, 28], lean: 18, curl: 16, yaw: 24, hf: [10, 28, -7], ha: 26, fn: [8, 0, 0], ff: [-13, 1, 20] });
  A.reel = seq(f(5, P({ ...II, eye: 2, both, hip: [-6, 32], lean: -20, curl: -10, yaw: 62, hn: [2, 44, 13], w: 166, fn: [9, 3, -20], ff: [-11, 0, 0], ha: -12 })), f(8, { ...o1, hip: [-6, 30], lean: 8, curl: 10 }), f(16, o1), f(14, { ...o1, hip: [-5, 27.2], ha: 30 }), f(16, o1, { share: ['reel', 2] }), f(12, P({ ...II, both, hip: [-1, 31], lean: 12, curl: 6 })));

  // the death: thrown open, he will not go down; the halberd holds him up a while, and then nothing does
  const kn = P({ ...II, eye: 2, both: 8, hip: [-4, 17], lean: 10, curl: 12, yaw: 26, hn: [15, 24, 11], w: 176, fn: [12, 0, 0], ff: [-16, 1, 64], ha: 16 }), gone = { ...II, wn: null, both: undefined, handN: 'open', handF: 'open' };
  A.death = seq(f(9, P({ ...II, eye: 1, both: undefined, hip: [-5, 32.4], lean: -19, curl: -11, yaw: 66, hn: [7, 46, 13], w: 158, hf: [17, 50, -7], handF: 'open', fn: [10, 3, -20], ff: [-9, 0, 0], ha: -14 })), f(9, P({ ...II, eye: 2, both, hip: [-6, 30], lean: 8, curl: 8, yaw: 34, hn: [12, 30, 12], w: 164, fn: [6, 0, 0], ff: [-13, 1, 18], ha: 14 })), f(10, { ...kn, hip: [-5, 24], fn: [11, 0, 0], ff: [-14, 1, 44] }), f(18, kn), f(18, { ...kn, eye: 3, lean: 17, curl: 18, hip: [-4, 16], ha: 30 }), f(5, { ...kn, eye: 3, lean: 34, curl: 18, hip: [-1, 14.6], hn: [23, 26, 11], w: 152, ha: 30 }),
    f(5, P({ ...gone, eye: 3, hip: [0, 10.6], lean: 62, curl: 14, yaw: 14, hn: [33, 12, 10], hf: [26, 4, -9], fn: [-6, 0, 20], ff: [-19, 1, 70], floorW: [40, 7, 104], ha: 10 })), f(98, P({ ...gone, eye: 4, hip: [-1, 6.4], lean: 87, curl: 5, yaw: 6, hn: [31, 2, 10], hf: [25, 2, -10], pn: [0, -1, 0.6], fn: [-31, 1, 74], ff: [-34, 1, 74], fnz: 6, floorW: [37, 1.6, 92] })));
  return A;
}
// the standard standing in the yard, the wind in it (the parade ground is out of doors), and what is left of it cut down
function standards() {
  const s = VARKOTH.suit, FR = [240, 300, 120, 290], n = 6, L = 37, top = [0, -(POLE - 2.4) * K, 0], W = [1, 0, 0];
  const pins = (t) => Array.from({ length: 9 }, (_, j) => ({ p: add(add(top, W, (j / 8 - 0.5) * SW * K), [0, 0, 1], 2.6 * K), len: L * K, out: [-46 - 60 * Math.sin(t * Math.PI * 2 + j * 0.25), 0, 14 * Math.sin(t * Math.PI * 2 + j * 0.9)] }));
  const N = blown(n, 9, K, { ...STD, pins: null, stiff: 0, rest: null }, pins), out = N.map((th, i) => { const r = piece(s, FR, (c, V) => { pole(c, [0, 2, 0], [0, -1, 0], W, top); c.tube([[0, -1, 0], [0, -9 * K, 0]], [2.2, 1.1], (q) => metal(PL, nq(q)), 'pole'); const M = sheet(th, 3, 3); V.mesh(M, (q) => flag(c, q, { rows: M.length, cols: M[0].length }), c.G('std')); }); return ['vk_standard' + i, r.img, r.ox, r.oy]; });
  const d = piece(s, [330, 110, 200, 96], (c, V) => { const k = K, O = [-6 * k, -2 * k, -4]; c.tube([[0, 2, 0], [0.8 * k, -11 * k, 0]], [1, 0.9], (q) => (q.q > 0.86 ? ENV.wood[5] || ENV.wood[4] : ENV.bark[clamp(step(lum(nq(q)), [0.15, 0.6]) + 1, 0, 4)]), 'stump', { flat0: true, flat1: true }); c.tube([[0, -1, 1], [0, -6 * k, 1]], [2.2, 1.1], (q) => metal(PL, nq(q)), 'stump');
    const U = unit([-1, 0.03, 0]), a = [-5 * k, -3 * k, 0]; c.tube([a, add(a, U, 38 * k)], [0.95, 0.9], (q) => ENV.bark[clamp(step(lum(nq(q)), [0.15, 0.6]) + 1, 0, 4)], 'pole'); spike(c, add(a, U, 38 * k), U, [0, -1, 0], 10, 2.4, { M: GD, g: 'pole' });
    const rows = 14, cols = 26, M = Array.from({ length: rows }, (_, i) => Array.from({ length: cols }, (_, j) => { const t = i / (rows - 1), u = j / (cols - 1), hump = Math.sin(u * Math.PI) ** 0.6; return [lerp(-34, 6, u) * k + Math.sin(t * 5 + u * 9) * 3, -Math.max(0.3, (1 - t) * hump * (6.4 + Math.sin(u * 15) * 2.2 + Math.sin(u * 6 + 1) * 1.6)) * k, lerp(2, 9, t) * k]; })); V.mesh(M, (q) => { const n = nq(q), t = q.i / (rows - 1), u = q.j / (cols - 1), fo = Math.sin(u * 38 + t * 3) > 0.72; if (t > 0.86 && u > 0.05 && u < 0.95) return gilt(n); return RD[clamp(step(lum(n), [0.1, 0.5, 0.86]) + 1 - (fo ? 1 : 0), 0, 4)]; }, c.G('heap')); });
  out.push(['vk_standard_down', d.img, d.ox, d.oy]); return out;
}

// ---------------------------------------------------------------- what stands in the yard with him
function props() {
  const out = [], Ir = ENV.iron, Wd = ENV.wood;
  out.push(...standards());
  // the lantern's pool on the flags, and the beam down to it from the tower (a column of thin light: dithered, never a blend)
  { const I = new Img(120, 16); I.ellipse(60, 8, 59, 7.5, (x, y) => { const d = Math.hypot((x + 0.5 - 60) / 59, (y + 0.5 - 8) / 7.5); return bayer(x, y) < (d < 0.6 ? 0.5 : 0.25) ? (d < 0.6 ? ENV.flame[4] : ENV.flame[3]) : 0; }); out.push(['vk_pool', I, 60, 10]); }
  { const H = 400, I = new Img(120, H); for (let y = 18; y < H; y++) { const t = y / H, hw = 6 + t * 52; for (let x = Math.round(60 - hw); x < 60 + hw; x++) if (bayer(x, y) < 0.05 + t * 0.05 && (x + y) % 2 === 0) I.px(x, y, ENV.flame[4]); }
    // the curfew lantern itself, held out over the eaves on a pole: an iron cage, its flame
    I.rect(30, 2, 32, 2, ENV.wood[2]); I.rect(57, 2, 2, 6, Ir[2]); I.rect(53, 6, 14, 2, Ir[3]); I.rect(54, 8, 12, 12, Ir[1]); I.rect(56, 9, 8, 10, ENV.flame[3]); I.rect(58, 11, 4, 6, ENV.flame[5]); I.rect(54, 20, 12, 2, Ir[3]);
    out.push(['vk_beam', I, 60, H]); }
  // a bolt (the same slope as the Gate's: 5 across, 4 down)
  { const I = new Img(26, 22), u = [5 / Math.hypot(5, 4), -4 / Math.hypot(5, 4)], tip = [1, 20];
    for (let k = 0; k < 24; k++) I.rect(Math.round(tip[0] + u[0] * k), Math.round(tip[1] + u[1] * k), 2, 1, k < 4 ? HERO.steel[3] : Wd[k > 18 ? 4 : 3]);
    out.push(['vk_bolt', I, 1, 20]); }
  { const I = new Img(36, 8); I.ellipse(18, 4, 17, 3.6, (x, y) => (bayer(x, y) < 0.55 ? (Math.abs(x + 0.5 - 18) < 8 ? P2.red[5] : P2.red[4]) : 0)); out.push(['vk_mark', I, 18, 6]); }
  // the crack the chop leaves in the flags
  { const I = new Img(60, 10); for (const [a, b] of [[[30, 9], [12, 3]], [[30, 9], [46, 2]], [[30, 9], [24, 0]], [[30, 9], [54, 7]]]) I.line(a[0], a[1], b[0], b[1], INK); out.push(['vk_crack', I, 30, 9]); }
  return out;
}


// Two atlases, for the two together would pass 2048 px in one: boss_barracks (the first phase and the rally) and
// boss_barracks_rallied (the second phase and his death; tools/art/packs/barracks.mjs), each with what stands in the yard, so that
// the first can be let go
const RALLIED = /2$|^(leap|air|land|reel|death)$/;
export function bake() { const B = new Lord('barracks').add(VARKOTH, clips, { only: (n) => !RALLIED.test(n) }); for (const [k, img, ox, oy] of props()) B.still(k, img, ox, oy); return B.build(); }
export const bakeTwo = () => { const B = new Lord('barracks').add(VARKOTH, clips, { only: (n) => RALLIED.test(n) }); for (const [k, img, ox, oy] of props()) B.still(k, img, ox, oy); return B.build(); };

// ---------------------------------------------------------------- the parade ground (atlas arena_barracks)
// grey stone with gold at its edges: the barracks block across the back, its windows shuttered for the curfew, the
// two lantern towers, the drill posts
export function bakeArena() {
  const T = 16, list = [], S = AR.stone, gold = ENV.gold;
  list.push(['sky', sky(256, 420, 21), 128, 420]);
  list.push(['keep', keep(360, 280, 8), 180, 280]);
  // a bay of the barracks block: three storeys of shuttered windows, a string course of gold-edged stone
  { const w = 240, h = 26 * T, I = new Img(w, h);
    ashlar(I, 0, 30, w, h, S, { v: 0.32, bw: 40, course: 20, seed: 4, shade: (x, y) => -(y / h) * 0.1 });
    // the eaves and roof line
    I.rect(0, 18, w, 12, S[2]); I.rect(0, 18, w, 2, S[4]); I.poly([[0, 18], [w, 18], [w, 4], [0, 4]], C('#1c1a2e')); for (let x = 0; x < w; x += 8) I.rect(x, 4, 2, 14, C('#26243c'));
    for (const y of [130, 250]) { I.rect(0, y, w, 6, S[4]); I.rect(0, y, w, 1, gold[3]); I.rect(0, y + 6, w, 2, S[1]); }
    for (const fy of [60, 170, 290]) for (const fx of [40, 120, 200]) { // shutters closed for the curfew, one a crack open
      I.rect(fx - 16, fy - 4, 32, 6, S[5]); I.rect(fx - 14, fy + 2, 28, 46, Wd(1)); for (let k = 0; k < 6; k++) I.rect(fx - 13, fy + 5 + k * 7, 26, 2, Wd(2)); I.rect(fx - 1, fy + 2, 2, 46, Wd(0));
      if (fx === 120 && fy === 170) { I.rect(fx - 1, fy + 4, 3, 40, ENV.flame[2]); I.rect(fx, fy + 6, 1, 34, ENV.flame[4]); } }
    list.push(['block', I, w / 2, h]); }
  // a lantern tower at each end of the ground: a square tower, the lantern room at the top glowing through its bars
  { const w = 96, h = 36 * T, I = new Img(w, h);
    ashlar(I, 8, 70, w - 8, h, S, { v: 0.36, bw: 28, course: 18, seed: 6, shade: (x) => (x < 16 ? 0.08 : x > w - 18 ? -0.12 : 0) });
    battlement(I, 4, w - 4, 56, S);
    I.rect(20, 10, w - 40, 44, C('#0c0a14')); for (let x = 22; x < w - 22; x += 8) I.rect(x, 10, 3, 44, AR.iron[2]); I.rect(26, 20, w - 52, 30, ENV.flame[3]); I.rect(30, 26, w - 60, 20, ENV.flame[4]);
    I.poly([[14, 10], [w - 14, 10], [w / 2, -0]], C('#1c1a2e'));
    for (let y = 100; y < h - 40; y += 90) { I.rect(w / 2 - 2, y, 5, 26, C('#04030c')); I.rect(w / 2 - 2, y, 5, 1, S[2]); }   // arrow slits
    list.push(['tower', I, w / 2, h]); }
  // a drill post with a straw man hung on it, and a rack of halberds
  { const I = new Img(40, 86); I.rect(18, 0, 5, 86, ENV.wood[2]); I.rect(18, 0, 2, 86, ENV.wood[4]); I.rect(4, 20, 32, 5, ENV.wood[2]); I.ellipse(20, 40, 11, 16, (x, y) => tone(ARMS.ochre, 0.6 - (x - 20) * 0.03 - (y - 40) * 0.01)); I.ellipse(20, 18, 7, 7, (x, y) => tone(ARMS.ochre, 0.5 - (x - 20) * 0.04)); list.push(['post', I, 20, 86]); }
  { const I = new Img(70, 120); I.rect(2, 60, 66, 6, ENV.wood[3]); I.rect(2, 112, 66, 6, ENV.wood[2]); for (let k = 0; k < 5; k++) { const x = 8 + k * 13; I.rect(x, 0, 3, 116, ENV.wood[3]); I.rect(x, 0, 1, 116, ENV.wood[4]); I.poly([[x + 3, 6], [x + 11, 10], [x + 11, 20], [x + 3, 24]], HERO.steel[2]); I.rect(x, 0, 3, 6, HERO.steel[3]); } list.push(['rack', I, 35, 120]); }
  return bakeAtlas(list);
}
const Wd = (i) => ENV.wood[i];
show(import.meta.url, (only) => { const B = new Lord('barracks').add(VARKOTH, clips, { only, loose: true }); if (!only || only('props')) for (const [k, img, ox, oy] of props()) B.still(k, img, ox, oy); return B; });
