// The Gatewarden: the boss of the Grand Entrance (src/bosses/hall.js), atlas boss_hall, and boss_hall_bare once it has thrown
// its shield. The suit of gate-armour that stood guard at the foot of the great stair, empty for a hundred years and kneeling
// there still, until something walks onto the carpet. It is on Straker's own bones (_panoply.mjs), twice and a third his height,
// and it is EMPTY: blued plate edged in tarnished gilt that hangs together on nothing, and where a man's arms and thighs and
// throat would show between its pieces there is cold fire standing in the shape of them. A sallet with a snouted visor, the fire
// looking out of its sight and streaming up off its crown; on the crown the belfry, its bell in it, till the fire blows it off;
// pauldrons cast like bells, gone green; a rent in the breastplate with the light coming out; a wine tabard and, on the far
// arm, a shield, both with Velscour's V. In its fist a flail: a wrapped haft, a chain of real links, and for a head a spiked
// bronze bell. Shake the fire out of it (the knell) and there is only the plate, on its knee again, dark.
//   node tools/art/bosses/hall.mjs <out.png> [clip ...]   contact sheet   (hall.mjs' keys: _hall_keys.mjs; its fire: _hall_fire.mjs)
import { knight, f, Lord, gothic, piece, show, swath, V3, PAL, INK, lum, step, nq, clamp, lerp, metal, cuirass, wear, haft, HUNG, TABARD, VEE, clothPaint, shield, helm, headFrame, strand, dir } from './_panoply.mjs';
import { ENV, HERO, Img } from './_pk.mjs';
import { BOSSES_1 as B1, FOES_GARRISON as FG } from '../palette.mjs';
import { anims, via } from './_hall_keys.mjs';
import * as FIRE from './_hall_fire.mjs';

const { add, sub, unit, len, mix } = V3, K = 2.14, PL = B1.plate, SO = B1.soul, WN = FG.wine, GD = ENV.gold, BZ = ENV.bronze, VG = ENV.verdigris, IR = ENV.iron, LE = HERO.leather, VOID = PL[0], HF = 17, CH = 19, BM = 6;
const gilt = (n, d = 0) => GD[clamp(step(lum(n), [0.05, 0.45, 0.84]) + 1 + d, 0, 5)], wine = (n, d = 0) => WN[clamp(step(lum(n), [0.08, 0.45, 0.85]) + 1 + d, 0, 4)];
// bronze that has hung in the damp: green down in its hollows and where the rain ran
const bronze = (n, u, v, d = 0) => { const g = Math.sin(u * 1.3 + Math.sin(v * 0.9) * 2) + Math.sin(v * 2.1 + u * 0.4) * 0.6; if (lum(n) < 0.72 && g > 0.95) return VG[clamp(step(lum(n), [0.2, 0.5]) - Math.min(0, d), 0, 2)]; return BZ[clamp(step(lum(n), [0, 0.28, 0.56, 0.8, 0.94]) + 1 + d, 0, 6)]; };
// the fire itself: how hot at a place (0 its skin, 1 its heart), by how high it burns
const glowOf = (c) => c.p.glow ?? 1, hot = (c, v) => SO[clamp(Math.round(v * 3.4 + glowOf(c) * 0.55 + 0.4), 1, 5)];

// a round thing turned about the helm's own axis: rows [height, breadth]
const turned = (c, J, rows, paint, g) => c.V.mesh(rows.map(([h, r]) => Array.from({ length: 21 }, (_, j) => { const t = (j / 20) * 6.2832; return J.P(h, Math.cos(t) * r, Math.sin(t) * r); })), paint, c.G(g));

// ---------------------------------------------------------------- the helm and the belfry on it
const SALLET = { square: 0.9, rows: [[-3, 4.4, 4.8, 5.6], [-1.6, 5, 5.2, 8.6], [0.2, 5.8, 5.6, 7.8], [2.4, 6.8, 5.8, 6.8], [4.4, 7.7, 5.9, 6.2], [5.8, 7.1, 6, 6], [7, 6.4, 6.1, 6], [8.4, 6.5, 6.2, 6], [10.2, 5.9, 5.8, 5.8], [12.2, 4.4, 4.6, 4.6], [13.6, 2, 2.2, 2.2], [13.9, 0, 0.3, 0.1]],
  paint(c, { h, th, a, n }) { const g = glowOf(c), on = g > 0 && c.p.eye !== 4;
    if (h < -1.8) return metal(PL, n, -1);
    const lo = 6 + Math.max(0, 20 - a) * 0.02, hi = lo + 1.75 + Math.max(0, a - 8) * 0.012;   // the sight: it scowls, and the fire is in it
    if (a < 72 && h > lo && h < hi) { if (!on) return VOID; const e = Math.hypot((a - 27) / 13, (h - lo - 1) / 0.95); return e < 0.62 ? SO[5] : e < 1.1 ? SO[4] : SO[g > 1 ? 3 : 2]; }
    if (a < 75 && h > hi && h < hi + 0.85) return gilt(n, 1); if (a < 75 && h > lo - 0.6 && h <= lo) return PL[1];
    if (h < 5.2 && h > 0.7 && a > 8 && a < 60) { const t = (a - 8) % 13; if (t < 5.2 && h < 4.8 - Math.abs(a - 34) * 0.02) return on ? (g > 1 ? SO[t < 2.6 ? 4 : 3] : SO[2]) : VOID; if (t < 6.6) return metal(PL, n, -1); }   // the breaths, long as teeth
    if (a < 4) return metal(PL, n, 2); if (Math.abs(a - 82) < 8 && Math.abs(h - 6.2) < 1.5) return Math.hypot((a - 82) / 8, (h - 6.2) / 1.5) < 0.45 ? GD[1] : gilt(n, 0);
    if (h < 0.4 && a > 70) return h < -0.7 ? gilt(n, -1) : metal(PL, n, -1); if (h > 9.4 && (a % 36 < 4)) return gilt(n, -1); const w = wear(c, th * 0.12, h, 23, n); return w || metal(PL, n, 0); },
  extra(c, J) { if (c.p.p2) { for (const [f0, r0, l] of [[-3, -2.6, 2.6], [2.8, 2.4, 1.4]]) { const a = J.P(12, f0, r0); c.V.tube([a, J.P(12 + l, f0 * 1.1, r0 * 1.1)], [0.8 * J.k, 0.5 * J.k], (q) => gilt(nq(q)), c.G('belfry')); } return; }
    // four posts, a roof like a spire, and the bell under it
    c.V.tube([J.P(11.6, 0, 0), J.P(13.8, 0, 0)], [5 * J.k, 4.6 * J.k], (q) => (q.q > 0.6 ? gilt(nq(q)) : metal(PL, nq(q), -1)), c.G('belfry'), { flat1: true });
    for (const [a, b] of [[-3.3, -3], [-3.3, 3], [3.3, -3], [3.3, 3]]) c.V.tube([J.P(13, a, b), J.P(20.4, a, b)], [0.75 * J.k, 0.7 * J.k], (q) => metal(PL, nq(q), 1), c.G('belfry'));
    turned(c, J, [[19.4, 0.5], [18.8, 1.5], [17, 1.9], [15.4, 2.3], [14.5, 3.1]], (q) => gilt(nq(q), q.i > 3.4 ? 2 : 1), 'smallbell'); c.V.ball(J.P(14.2, 0, 0), 0.8 * J.k, (q) => metal(IR, nq(q), 1), c.G('smallbell'));
    turned(c, J, [[19.6, 5.4], [20.3, 5.9], [21, 4.9], [23.4, 2.7], [29, 0.4]], (q) => (q.i < 1.5 ? gilt(nq(q), q.i < 1 ? -1 : 1) : (q.i * 5.2) % 1.7 < 0.3 ? PL[1] : metal(PL, nq(q), 0)), 'belfry'); c.V.ball(J.P(29.2, 0, 0), 1.1 * J.k, (q) => gilt(nq(q), 1), c.G('belfry')); } };
// the fire off its crown: tongues that stand up from the sight and the back of the helm, and are left behind when it moves
const headAt = (g, s) => { const p = g.p, k = g.k * (s.helmK || 1), lm = s.loom || 0, nk = g.at(g.B.T / g.k + (s.neck ?? 2.2) - lm * 0.13, 0.4 + lm * 0.13, 0), nod = clamp((p.ha ?? 0) + (p.lean + (p.curl || 0) + lm * 1.2) * 0.35, -40, 60), up = dir(180 - nod), fr = [-up[1], up[0]]; return (h, x, r = 0) => [nk[0] + (up[0] * h + fr[0] * x) * k, nk[1] + (up[1] * h + fr[1] * x) * k, nk[2] + r * k]; };
// [height, ahead, toward us, how long, how far back it leans]
const ROOTS = [[11.8, 2.2, 3, 0.72, -14], [12.4, -0.6, 3.6, 1.05, -24], [11.4, -3.2, 3.2, 1.2, -38], [9, -5, 2.4, 0.95, -58], [5.6, -5.8, 1, 0.62, -80], [12.8, -0.6, -1, 1.3, -20]];
const tongues = (g, s) => { const q = g.p.glow ?? 1, L = (g.p.p2 ? 8 + q * 4 : 5 + q * 3) * g.k, H = headAt(g, s); return ROOTS.map(([h, x, r, l, a]) => ({ p: H(h, x, r), len: l * L, a })); };
const MANE = { zone: 'head', id: 'mane', kn: 7, free: true, body: false, g: -0.5, damp: 0.8, crease: 1.86, stiff: (t) => 0.16 - t * 0.12, when: (p) => (p.glow ?? 1) > 0 && !p.helmOff, pins: (g) => tongues(g, MANE.suit()),
  rest: (g, j, k) => { const R = tongues(g, MANE.suit())[j]; let [x, y, z] = R.p, a = R.a; const l = R.len / 6; for (let i = 0; i < k; i++) { x += Math.sin((a * Math.PI) / 180) * l; y -= Math.cos((a * Math.PI) / 180) * l; a *= 0.72; } return [x, y, z]; },
  draw(c, N) { const fl = c.p.fl || 0; N.forEach((th, j) => { const S = strand(th, 4), n = S.length - 1, w = (c.p.p2 ? 3 : 2.3) * [0.9, 1.1, 1.15, 1, 0.8, 1.2][j], id = 'fire' + (j % 3); c.soft.add(c.G(id)); const P = S.map((q, i) => [q[0] + Math.sin(i * 0.55 + fl * 2.1 + j * 1.7) * (i / n) * 1.5 * c.k, q[1], q[2]]);
    c.V.tube(P, P.map((_, i) => { const t = i / n; return Math.max(0.12, w * Math.pow(1 - t, 0.8) * (0.72 + 0.4 * Math.sin(t * 5.4 + 0.6 + fl)) * (t < 0.1 ? 0.7 : 1)) * c.k; }), (q) => hot(c, (1 - q.q) * 0.62 + (1 - Math.abs(q.s)) * 0.5 - 0.22), c.G(id)); }); } };
// where the plate does not meet, the fire that is in it: his arms, his thighs, his throat
const HOT = [SO[0], SO[2], SO[3], SO[4], SO[5], SO[5], SO[5]], WARM = [SO[0], SO[1], SO[2], SO[3], SO[4], SO[4], SO[5]];
const limbs = (c) => { if (glowOf(c) <= 0 || c.p.eye === 4) return; c.D = glowOf(c) > 1 ? HOT : WARM; const { g, k } = c, fl = c.p.fl || 0; for (const A of [g.armF, g.armN]) c.tube([A.sh, mix(A.sh, A.el, 0.5), A.el], [2.6, 2 + (fl % 2) * 0.3, 1.7], (q) => hot(c, 0.86 - Math.abs(q.s) * 0.8), 'ember', {}); for (const L of [g.legF, g.legN]) c.tube([L.root, L.knee], [3.4, 3.3], (q) => hot(c, 0.8 - Math.abs(q.s) * 0.8), 'ember'); c.tube([g.at(13, 0, 0), g.at(21, 0.6, 0)], [3.2, 2.6], (q) => hot(c, 0.9 - Math.abs(q.s) * 0.8), 'ember'); };

// and every seam of it is lit from inside: between the lames of the faulds, at his elbows and his knees, down the tassets
const SMITH = gothic({ T: GD, etch: 0, flute: 0, strap: [PL[0], PL[1], PL[1], PL[2], PL[2]] });
const seams = (c, part, shade, rk, rows) => { const b = SMITH(c, part, shade, rk, rows), on = glowOf(c) > 0 && c.p.eye !== 4; if (!on) return b;
  if (part === 'faulds') return (q) => { const l = q.i / 3, e = l - Math.floor(l); return !q.back && e < 0.2 && l > 0.5 ? hot(c, 0.55 + 0.4 * Math.sin(q.j * 0.9 + l * 2)) : b(q); };
  const m = /^(elbow|knee|farm|tasset|thigh)/.exec(part); if (!m) return b; const dim = /F$/.test(part) ? -0.3 : 0;
  return (q) => { const t = q.q; if (m[1] === 'elbow' ? t < 0.13 || t > 0.87 : m[1] === 'knee' ? t > 0.83 : m[1] === 'farm' ? t < 0.2 : m[1] === 'tasset' ? Math.abs(t - 0.3) < 0.045 || Math.abs(t - 0.56) < 0.045 : t > 0.88) return hot(c, 0.7 - Math.abs(q.s) * 0.5 + dim); return b(q); }; };

// ---------------------------------------------------------------- the flail
// where the bell is: the pose's own, never further off than its chain is long, or hanging. -> haft's end, the crown, its middle, how it lies
const flailOf = (h, U, p, k) => { const e = add(h, U, HF * k); let D, m; if (p.lying) { D = [1, 0.12, 0]; const cr = [e[0] + 8 * k, -7 * k, e[2]]; return { e, cr, m: add(cr, D, BM * k), D }; }
  if (p.ball) { m = [p.ball[0] * k, -p.ball[1] * k, p.ball[2] * k]; const d = sub(m, e), l = len(d) || 1, mx = (CH + BM) * k; if (l > mx) m = add(e, d, mx / l); if (p.bellA !== undefined) { const u = dir(p.bellA); D = [u[0], u[1], 0]; } else D = unit(sub(m, e)); let cr = add(m, D, -BM * k); const q = sub(cr, e), ql = len(q); if (ql > CH * k) { cr = add(e, q, (CH * k) / ql); m = add(cr, D, BM * k); } return { e, cr, m, D }; }
  const sw = (p.swing || 0); const cr = add(e, [sw / CH, Math.sqrt(1 - (sw / CH) ** 2), 0.04], CH * k); D = unit(sub(cr, e)); return { e, cr, m: add(cr, D, BM * k), D }; };
const PROF = [[0, 1.3], [1.4, 3.7], [3.8, 4.6], [7.4, 5.5], [9.6, 7], [11.2, 8.2], [11.9, 8.3]];
const bell = (c, cr, D, o = {}) => { const k = c.k * (o.s || 1), X = unit(V3.cross(D, Math.abs(D[2]) > 0.9 ? [0, 1, 0] : [0, 0, 1])), Y = unit(V3.cross(D, X)), fr = o.fire || 0, at = (s, t, r) => [0, 1, 2].map((e) => cr[e] + D[e] * s * k + (X[e] * Math.cos(t) + Y[e] * Math.sin(t)) * r * k);
  for (let i = 0; i < 6; i++) { const t = (i / 6) * 6.2832 + 0.35, a = at(5.4, t, 4.6), b = at(5.8, t, 9.4); c.V.tube([a, b], [1.35 * k, 0.2 * k], (e) => metal(IR, nq(e), 1), c.G('bell')); }
  c.rings(PROF.length, 30, (i, j) => at(PROF[i][0], (j / 30) * 6.2832, PROF[i][1]), (q) => { if (q.back) return fr ? SO[q.i > 4 ? 5 : 3] : q.i > 3.8 ? BZ[1] : BZ[0]; const n = nq(q); if (q.i > 5) return fr > 1 ? SO[4] : BZ[lum(n) > 0.3 ? 6 : 3]; if (q.i > 4 && fr > 2) return SO[3]; if (Math.abs(q.i - 4) < 0.13 || Math.abs(q.i - 1) < 0.1) return BZ[0]; if (q.i > 2.1 && q.i < 3) { const b = (q.j * 0.9) % 2.2; if (q.i < 2.22 || q.i > 2.88) return BZ[1]; if (b < 1 && q.i > 2.36 && q.i < 2.76) return BZ[lum(n) > 0.4 ? 6 : 2]; } return bronze(n, q.j * 0.8, q.i * 2.4); }, 'bell');
  c.V.ball(add(cr, D, 11.6 * k), 1.9 * k, (q) => (fr ? SO[5] : metal(IR, nq(q), 1)), c.G('clap')); for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.2832, b = ((i + 1) / 8) * 6.2832; c.V.tube([add(add(cr, D, (-1.4 + Math.cos(a) * 1.6) * k), X, Math.sin(a) * 1.6 * k), add(add(cr, D, (-1.4 + Math.cos(b) * 1.6) * k), X, Math.sin(b) * 1.6 * k)], [0.55 * k, 0.55 * k], (q) => metal(IR, nq(q), 1), c.G('bell')); } };
const chain = (c, a, b, fire = 0) => { const k = c.k, d = len(sub(b, a)) / k, sag = d >= CH - 0.4 ? 0 : Math.sqrt((3 * d * (CH - d)) / 8) * 0.9, n = 10, P = (t) => { const q = mix(a, b, t); return [q[0], q[1] + 4 * sag * t * (1 - t) * k, q[2]]; };
  for (let i = 0; i < n; i++) { const p0 = P(i / n), p1 = P((i + 1) / n), u = unit(sub(p1, p0)), lit = fire > 0 && i / n < [0, 0.4, 0.75, 1.01][fire], sh = (q) => (lit ? SO[Math.abs(q.s) < 0.5 ? 5 : 4] : metal(IR, nq(q), 1)); const A = add(p0, u, -0.35 * k), B = add(p1, u, 0.35 * k); if (i % 2) { c.tube([A, B], [0.62, 0.62], sh, 'chain'); continue; } const N = unit([-u[1], u[0], 0]); for (const s of [1, -1]) c.tube([A, add(mix(A, B, 0.5), N, s * 1.25 * k), B], [0.55, 0.55, 0.55], sh, 'chain'); } };
const flail = (c, h, U, p) => { const F = flailOf(h, U, p, c.k); haft(c, h, U, -6, HF - 0.6, 1.2, { ramp: ENV.wood, wrap: [[-2.8, 3, LE], [-6, -4.6, IR], [6.4, 7.6, IR], [HF - 3.4, HF - 0.6, IR]], cap: IR }); c.V.ball(F.e, 1.5 * c.k, (q) => metal(IR, nq(q), 1), c.G('weapon')); chain(c, F.e, add(F.cr, F.D, -2.6 * c.k), p.cf); bell(c, F.cr, F.D, { fire: p.bf }); };

// ---------------------------------------------------------------- the shield: a gate's breadth of wine and iron, and one crack
const V15 = VEE(15, GD, WN[0], { crown: true }), CRK = [[13, 5.4], [9.4, 3], [6.8, 4.6], [2.4, 1.6], [-1.6, 3.4], [-5, 1.8]];
const SH = { top: 17, foot: -21, w: 10.6, hw: (a) => (a > 14 ? 10.6 - (a - 14) * 0.5 : a > -4 ? 10.6 - (14 - a) * 0.05 : 9.7 * Math.sqrt(Math.max(0.004, 1 - ((-4 - a) / 17.2) ** 1.7))), curve: 3, yaw: 44, out: 4, rim: IR, rimR: 1.15,
  face(a, b, e, n, x) { if (e < 1.7) return e > 0.6 && ((a + b * 0.7 + 60) % 4.4) < 1.1 ? IR[5] : metal(IR, n, 0); if (e < 2.1) return WN[0]; if (e < 2.8) return gilt(n, 0); if (e < 3.2) return WN[0];
    for (let i = 0; i + 1 < CRK.length; i++) { const [a0, b0] = CRK[i], [a1, b1] = CRK[i + 1]; if (a <= a0 && a >= a1) { const t = (a0 - a) / (a0 - a1), d = b - lerp(b0, b1, t); if (Math.abs(d) < 0.42 + 0.16 * Math.sin(a * 2)) return VOID; if (d > 0 && d < 1) return WN[4]; } }
    const v = V15(x.x, (-1.8 - a) * K); if (v) return v; const q = Math.abs((b + 40) % 5.2 - 2.6) < 0.2 ? -1 : 0; return wine(n, q); } };
const gate = (c, A) => { const q = c.p.sh || {}, S = shield(c, A, { ...SH, ...q }); c.V.tube([S.P(17.4, 0), S.P(23, 0, -0.8)], [1.5 * c.k, 0.25 * c.k], (e) => metal(IR, nq(e), 1), c.G('shield')); };

// ---------------------------------------------------------------- the plate
const RENT = [[13.4, 1.4, 0.2], [11.6, 3, 0.8], [10, 1.8, 0.9], [8, 4.2, 1.3], [6.4, 3, 0.8], [4.9, 4.6, 0.3]];
const chest = (c, q) => { const { u, v, a, full, n } = q; for (let i = 0; i + 1 < RENT.length; i++) { const [u0, v0, w0] = RENT[i], [u1, v1, w1] = RENT[i + 1]; if (u <= u0 && u >= u1) { const t = (u0 - u) / (u0 - u1), d = Math.abs(v - lerp(v0, v1, t)), w = lerp(w0, w1, t); if (d < w) return glowOf(c) > 0 && c.p.eye !== 4 ? hot(c, 0.9 - (d / w) * 0.6) : VOID; if (d < w + 0.5) return PL[5]; } }
  if (a < full * 0.25 && u > 5 && u < 15.4 && Math.abs(((a * 1.1 + (15.6 - u) * 0.16) % 2.5) - 1.2) < 0.18) return metal(PL, n, -1); return cuirass(c, q); };
const cast = (q, M, d) => (q.q > 0.6 && q.q < 0.66 ? BZ[0] : bronze(nq(q), Math.atan2(q.ny, q.nx) * 6, q.u * 0.9, -d));
const lips = (c, { c0, dr, up, out, r, far, d, G }) => { c.tube([add(c0, dr, 2 * c.k), add(c0, dr, 4.6 * c.k)], [r / c.k * 1.06, r / c.k * 1.26], (q) => (q.q > 0.7 ? BZ[lum(nq(q)) > 0.45 ? 6 - d : 3 - d] : q.q > 0.55 ? BZ[0] : bronze(nq(q), q.s * 5, 3, -d)), G, { flat1: true }); const T = unit(add(add([0, 0, 0], up, 1), out, 0.55)); if (far) return; for (let i = 0; i < 9; i++) { const a = (i / 8) * Math.PI, X = V3.cross(T, unit([0.3, 0.2, 1])), p = (t) => add(add(add(c0, T, r * 0.96), T, Math.sin(t) * 2.8 * c.k), X, Math.cos(t) * 2 * c.k); if (i < 8) c.V.tube([p(a), p(a + Math.PI / 8)], [0.8 * c.k, 0.8 * c.k], (q) => bronze(nq(q), 1, 1, 1 - d), c.G(G)); } };
const TVV = VEE(15, GD, WN[0], { crown: true }), wineCloth = clothPaint({ ramp: WN, line: WN, hem: GD, hemW: 0.8, rag: 1, folds: 3 }), tab = (c, q, m) => { const x = (q.j / (m.cols - 1) - 0.5) * m.wide * c.k, y = (q.i / (m.rows - 1)) * m.len * c.k; return (!q.back && TVV(x, y - 8 * c.k)) || wineCloth(c, q, m); }, tail = clothPaint({ ramp: [WN[0], WN[0], WN[1], WN[2], WN[3]], hem: GD, hemW: 0.8, rag: 2, folds: 6 });

export const WARDEN = knight({
  id: 'hall', k: K, loom: 5, empty: true, M: PL, trim: GD, under: FG.black, oath: [SO[1], SO[2], SO[3], SO[4], SO[5]], wlen: HF, wear: 1, rust: null, helm: SALLET, helmK: 0.98, neck: 1.9, frame: [640, 520, 300, 500], grand: seams,
  B: { SHR: 9.8, UA: 11.6, FA: 11, T: 19 }, chestW: 1.2, chestD: 1, armG: 1.1, legG: 1.08, chest, before: limbs,
  stand: { hip: [0, 34], lean: 6, curl: 4, yaw: 40, hyaw: 42, hn: [11, 40, 13], w: 112, hf: [17, 36, -8], fn: [7, 0, 0], ff: [-7, 0, 0] }, pauld: { r: 6.9, n: 2, len: 2.8, taper: 0.08, M: BZ, trim: null, paint: cast, over: lips }, faulds: { n: 4, u1: -4.4 }, tassets: { len: 0.56, lames: [0.3, 0.56], r: 6 }, weapon: flail, shield: gate, belt: LE,
  gorget: { rows: [[14.4, 6, 7.4], [16.2, 5.2, 6.2], [17.8, 4.6, 5]] },
  cloth: [MANE, TABARD({ len: 25, arc: 30, n: 7, wide: 11, u: 1.6, dep: 8.8, wid: 8.8, paint: tab }), TABARD({ back: true, len: 29, arc: 52, n: 9, wide: 17, u: 1.8, dep: 8.4, wid: 8.6, flare: 0.5, paint: tail })] });

// ---------------------------------------------------------------- the clips: its old moves on its new bones
const P = WARDEN.P, G2 = K / 2, r1 = (v) => Math.round(v * 100) / 100;
// the bell's path as a crescent: hard, brightest and widest at the bell, its outer edge the far one from his shoulder
const path = (pts, w, under) => { const A = [], B = [], W = w * 0.5 * G2; pts.forEach((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], d = unit([b[0] - a[0], b[1] - a[1], 0]); let n = [-d[1], d[0]]; if (n[0] * (q[0] - 10) + n[1] * (q[1] + 90) < 0) n = [-n[0], -n[1]]; A.push([q[0] * G2 + n[0] * W, q[1] * G2 + n[1] * W]); B.push([q[0] * G2 - n[0] * W * 1.3, q[1] * G2 - n[1] * W * 1.3]); }); return { a: A, b: B, pow: 0.7, ...(under ? { under: true } : {}) }; };
// a fist that goes up goes up beside his head and a little behind it, never before his face, and what it swings goes with it
const lay = (p0, sh, blk, bare) => { let p = p0; const high = p.hN[1] < -118 || (p.hN[0] < 14 && p.hN[1] < -98); if (high) { const dx = -26 - p.hN[0]; p = { ...p, two: undefined, hF: p.shield ? p.hF : [34, -84 - p.lean], hN: [p.hN[0] + dx, p.hN[1]], ...(p.head ? { head: [p.head[0] + dx, p.head[1]] } : {}) }; for (const k of ['smear', 'smearB']) if (p[k]) p[k] = p[k].map((q) => [q[0] + dx, q[1]]); } else if (p.hN[1] < -90 && p.hN[0] >= 14) p = { ...p, hN: [p.hN[0], -90] };
  const h = (v) => v / 2, bk = p.flailBack || p.smearB, o = { hip: [h(p.hip[0]), -h(p.hip[1])], lean: p.lean, curl: p.curl, ha: p.nod * 0.8, fn: [h(p.fn[0]), -h(p.fn[1]), p.fn[2]], ff: [h(p.ff[0]), -h(p.ff[1]), p.ff[2]], w: p.haft, yaw: high ? 66 : r1(clamp(43 - p.lean * 0.75, 12, 62)), hyaw: 42, glow: p.glow, fl: p.fl, eye: p.glow <= 0 ? 4 : p.glow === 1 ? 0 : 1 };
  const hN = p.hN; o.hn = [h(hN[0]), -h(hN[1]), 13]; if (high) o.pn = [-0.8, -0.2, 0.6]; else if (hN[0] < 14 && hN[1] < -90) o.pn = [-0.3, -0.5, 0.8];
  if (p.head) { o.ball = [h(p.head[0]), -h(p.head[1]), bk ? -13 : 14]; if (p.headA !== undefined) o.bellA = p.headA; } else o.swing = h(p.swing || 0);
  if (p.two !== undefined) { o.both = h(p.two); } else { const q = p.hF || [30, -60]; o.hf = [h(q[0]), -h(q[1]), -8]; } if (p.shield) { if (p.shA !== undefined && p.shA !== 180) o.sh = { tilt: 180 - p.shA }; } else { o.shield = null; if (p.two === undefined) o.handF = 'open'; } if (!sh || bare) o.p2 = 1; if (blk) o.blk = 1;
  if (p.bellFire) o.bf = p.bellFire; if (p.chainFire) o.cf = p.chainFire; if (p.smear) o.smear = path(p.smear, p.smearW || 10); if (p.smearB) o.smear = path(p.smearB, p.smearW || 10, true); return P(o); };
// overhead, the air is torn all along the way the bell has come: a third of its ring, thin where it began
const round = (o, i) => { const a = 180 + i * 45; return { ...o, fx: [swath({ c: [-11.7, 91.4], rx: 36, ry: 10.5, a0: a - 122, a1: a - 5, w: 0.62 })] }; };
const SHIELDED = new Set(['idle', 'walk', 'whirlUp', 'whirl', 'brace', 'charge', 'sweepUp', 'sweepHold', 'bar', 'knock']);
export const clips = (sh) => () => {
  const A = {}, K0 = anims(sh); for (const [n, a] of Object.entries(K0)) if (n !== 'death') A[n + (sh ? '' : '2')] = { loop: a.loop, frames: a.frames.map((q, i) => f(q.dur, n === 'whirl' ? round(lay({ ...q.p, smear: null, smearB: null }, sh, sh && SHIELDED.has(n)), i) : lay(q.p, sh, sh && SHIELDED.has(n), n === 'roar' && i > 0), a.extra && a.extra.adv ? { adv: 3 } : {})) };
  const seq = (...fr) => ({ loop: false, frames: fr });
  if (sh) {   // the knock: the shield stood on its foot and the bell swung into the back of it, twice, and the carpet answers
    const k0 = { hip: [-1, 31.6], lean: 10, curl: 5, yaw: 40, hyaw: 42, ha: 4, hf: [22, 30.6, -8], fn: [8, 0, 0], ff: [-9, 0, 0], glow: 2, eye: 1, blk: 1 }, a = P({ ...k0, hn: [2, 47, 14], w: 214, ball: [-24, 42, 14] }), b = P({ ...k0, hip: [3, 30.6], lean: 17, yaw: 28, hn: [19, 45, 13], w: 118, ball: [40, 31, 10], bellA: 74, smear: path(via([-46, -84], [-34, -124], [2, -146], [44, -132], [70, -98], [80, -62]), 13) });
    A.knock = seq(f(7, P({ ...k0, hn: [11, 41, 13], w: 124, swing: -4 })), f(15, a), f(3, b, { on: 1 }), f(9, P({ ...k0, hip: [2, 31], lean: 14, hn: [15, 43, 13], w: 124, ball: [36, 26, 12] })), f(11, { ...a, fl: 1 }), f(3, { ...b, fl: 1 }, { on: 1 }), f(10, P({ ...k0, hip: [2, 31], lean: 14, hn: [15, 43, 13], w: 124, ball: [36, 24, 12], fl: 2 })), f(12, P({ ...k0, eye: 0, glow: 1, hn: [11, 40, 13], w: 112, swing: 5 })));
  } else {    // the wheel: both hands low on the haft and the bell taken right round it at the height of a man's chest, twice
    const base = { p2: 1, shield: null, both: 10, glow: 3, eye: 1 }, turn = (i, x = {}) => { const t = (i / 8) * 6.2832, c = Math.cos(t), s = Math.sin(t); return P({ ...base, fl: i % 3, hip: [c * 2, 29 - Math.abs(s) * 0.5], lean: 12 + c * 5, curl: 4, yaw: r1(34 - s * 30), hyaw: 40, hn: [10 + c * 5, 31, 13 + s * 3], w: 96, wz: r1(clamp(Math.atan2(s, Math.abs(c) + 0.35) * 57.3, -62, 62)), ball: [r1(8 + c * 38), r1(30 - s * 5), r1(s * 34 + 4)], fn: [11, 0, 0], ff: [-11, 0, 0], ha: -6, ...x }); };
    const w0 = P({ ...base, hip: [-4, 29], lean: 10, curl: 5, yaw: 70, hyaw: 40, hn: [-9, 45, 13], w: 226, ball: [-37, 41, 13], fn: [12, 0, 0], ff: [-12, 0, 0], ha: -4 });
    const ARC = [0, 0, 0, [225, 142], [190, 97], [145, 52], [100, 7], [50, -38]];   // the air it leaves on our side of it
    A.wheelUp2 = seq(f(6, P({ ...base, hip: [-1, 31], lean: 9, yaw: 54, hn: [6, 36, 13], w: 150, ball: [-10, 34, 14] })), f(9, { ...w0, ball: [-33, 32, 14], fl: 1 }), f(20, w0)); A.wheel2 = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(3, turn((6 - i + 8) % 8, ARC[i] ? { fx: [swath({ c: [8, 30], rx: 45, ry: 10, a0: ARC[i][0], a1: ARC[i][1], w: 0.5 })] } : {}))) };
    // the end: the fire gutters and goes out of it; the helm drops; and there was never anything holding the rest up
    const no = { helmOff: { x: 0, h: -400, r: 90 }, noHollow: 0 }, d = { p2: 1, shield: null, wn: null, handN: 'open', handF: 'open', eye: 4, glow: 0, floorW: [30, 1.6, 88] }, kn = { ...d, hip: [-1, 20], lean: 16, curl: 10, yaw: 40, hyaw: 42, hn: [13, 8, 12], hf: [6, 7, -9], fn: [8, 0, 0], ff: [-14, 1, 66] };
    A.death2 = seq(f(8, P({ p2: 1, shield: null, glow: 3, eye: 1, hip: [-3, 33.4], lean: -12, curl: -10, ha: -22, yaw: 58, hn: [8, 33, 13], w: 58, ball: [36, 7, 13], hf: [-9, 46, -9], handF: 'open' })), f(8, P({ p2: 1, shield: null, glow: 2, fl: 1, eye: 1, hip: [-4, 31], lean: 8, curl: 8, ha: 14, yaw: 40, hn: [12, 24, 13], w: 66, ball: [34, 7, 13], hf: [5, 22, -9], handF: 'open', fn: [4, 0, 0], ff: [-9, 0, 12] })), f(10, P({ ...kn, glow: 2, eye: 2, fl: 2, hip: [-2, 21], ha: 8 })), f(12, P({ ...kn, glow: 1, eye: 2, ha: 18 })), f(10, P({ ...kn, ha: 30 })), f(8, P({ ...kn, ...no, hip: [-1, 19], lean: 24, curl: 14 })), f(6, P({ ...kn, ...no, hip: [1, 14], lean: 46, curl: 18, hn: [23, 4, 12], hf: [17, 3, -9] })), f(6, P({ ...kn, ...no, hip: [1, 9], lean: 68, curl: 14, yaw: 20, hn: [28, 2.4, 12], hf: [22, 2, -9], ff: [-20, 1, 72] })), f(6, P({ ...kn, ...no, hip: [0, 6.6], lean: 84, curl: 6, yaw: 10, hn: [31, 1.8, 12], hf: [25, 1.6, -10], fn: [-12, 0.6, 40], ff: [-27, 1, 74] })), f(8, P({ ...kn, ...no, hip: [0, 5.8], lean: 88, curl: 3, yaw: 6, hn: [32, 1.6, 12], hf: [26, 1.4, -10], fn: [-24, 1, 72], ff: [-30, 1, 74] })));
  }
  return A; };

// ---------------------------------------------------------------- what comes off it: the shield turning end over end, and down; the helm, rolling
function props() {
  const out = [], s = WARDEN.suit, put = (n, F) => out.push([n, F.img, F.ox, F.oy]);
  for (let i = 0; i < 8; i++) { const p = piece(s, [160, 160, 80, 80], (c) => { c.p.sh = null; const a = -i * 45 * Math.PI / 180, up = [Math.sin(a), -Math.cos(a), 0], S = shield(c, { hand: [0, 0, 0] }, { ...SH, yaw: 78, tilt: -i * 45, out: 0, rise: 2 }); void up; c.V.tube([S.P(17.4, 0), S.P(23, 0, -0.8)], [1.5 * c.k, 0.25 * c.k], (e) => metal(IR, nq(e), 1), c.G('shield')); }, { floor: false }); out.push(['shieldfly_' + i, p.img, p.ox, p.oy]); }
  { const p = piece(s, [160, 90, 80, 70], (c) => { shield(c, { hand: [0, -4 * c.k, 0] }, { ...SH, yaw: 13, tilt: -90, out: 0, rise: 2, curve: 2 }); }); out.push(['shield_down', p.img, p.ox, p.oy]); }
  for (let i = 0; i < 8; i++) { const p = piece(s, [120, 120, 60, 60], (c) => { c.p.eye = 4; c.p.glow = 0; c.p.p2 = 1; const nod = i * 45, u = dir(180 - nod), J = headFrame(c, [-u[0] * 5.6 * c.k, -u[1] * 5.6 * c.k, 0], nod, 40); c.J = J; helm(c, s.helm, J); }, { floor: false }); out.push(['helm_' + i, p.img, p.ox, p.oy]); }
  for (let i = 0; i < 8; i++) { const p = piece(s, [130, 130, 65, 65], (c) => { c.p.glow = 0; const nod = i * 45, u = dir(180 - nod), J = headFrame(c, [-u[0] * 20 * c.k, -u[1] * 20 * c.k, 0], nod, 40); SALLET.extra(c, J); }, { floor: false }); out.push(['belfry_' + i, p.img, p.ox, p.img.h - 9]); }   // (its lowest pixel nine under its place: it rests ON the carpet, whichever way it lies)
  for (let k = 0; k < 4; k++) put('soul_' + k, FIRE.soul(k)); for (let k = 0; k < 2; k++) put('dart_' + k, FIRE.dart(k)); for (let k = 0; k < 3; k++) { put('burst_' + k, FIRE.burst(k)); put('hum_' + k, FIRE.rings(k, true)); put('knell_' + k, FIRE.rings(k, false)); put('wisp_' + k, FIRE.wisp(k)); put('wave_' + k, FIRE.wave(k)); }
  return out;
}
const RND = (q) => [Math.round(q[0]), Math.round(q[1])];
const make = (sh, only, o = {}) => { const B = new Lord('hall'), pts = (F, g, p) => { const W = flailOf(g.armN.hand, g.U, p, K), J = F.c.J; if (p.blk) { const id = F.c.ids.get('shield'), ov = new Img(F.w, F.h); let n = 0; for (let i = 0; i < F.grp.length; i++) if (F.grp[i] === id && F.img.d[i]) { ov.d[i] = F.img.d[i]; n++; } if (n) { const b = ov.bounds(); B.atlas.add(`hall${o.tag || ''}_${B.n - 1}s`, ov.crop(b.x, b.y, b.w, b.h), { ox: F.ox - b.x, oy: F.oy - b.y }); } }
    return { fh: RND(p.wn === null ? g.armN.hand : W.m), sh: RND(add(g.armF.hand, [Math.cos(0.77) * SH.out * K, 0, 0])), eye: RND(p.helmOff ? g.neck : J.P(7.4, 5.6, 0)), helm: RND(F.headAt || g.neck) }; };
  B.add(WARDEN, clips(sh), { only, pts, ...o }); if (!o.loose || (only && only('props'))) for (const [k, img, ox, oy] of props()) B.still(k, img, ox, oy); return B; };
export const bake = () => make(true).build();
export const bakeTwo = () => make(false).build();
show(import.meta.url, (only) => make(!process.argv.slice(3).some((v) => /^[a-z]+2(:|$)/i.test(v)), only, { loose: true }));
