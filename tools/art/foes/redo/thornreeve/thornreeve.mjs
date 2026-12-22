// The Thorn Reeve, warden of the Gallowswood (one of the old Red Vigil), painted again on the knights' own bones
// (tools/art/foes/panoply, imported and never changed). He is the wood's man and none of Velscour's: sea-green plate laid
// in leaves and edged in thin gold, a closed helm with one slit, two antlers of dark weathered wood that branch as a
// stag's do, briars grown into his harness at the shoulder and the hip, a moss-green kilt with a gold hem, a cape whose
// hem is leaves, and a long pale sword with a billhook's beak and three thorns down its back.
import { PAL, V3, metal, step, lum, nq, clamp, lerp, eyeOf, trimTone, strand, hang, sweep } from '../../panoply/body.mjs';
import { haft, edgeOf, facet } from '../../panoply/arms.mjs';
import { knight, march, f } from '../../panoply/rig.mjs';
const { add, sub, mix, unit, cross } = V3, FG = PAL.FOES_GARRISON, GD = PAL.ENV.gold, WD = PAL.ENV.wood, ST = FG.steel, MS = FG.moss, LE = PAL.HERO.leather, FL = PAL.ENV.flame, VOID = FG.black[0], rad = Math.PI / 180;
const BR = PAL.BOSSES_3.briar, NT = PAL.BOSSES_3.nettle, TH = PAL.BOSSES_3.thorn;
export const GN = [...FG.teal, PAL.HERO.coat[5], ST[6]];          // his plate: the old one's own seven tones
const tone = (R, v, cuts, d = 0) => R[clamp(step(v, cuts) + d, 0, R.length - 1)];

// ---- the helm: a smooth skull, a gilt brow band, one slit under it, the face drawn down to a keel
const HELM = { square: 0.9, rows: [[-1.8, 4.4, 4.4, 4.4], [0.6, 5.6, 5.1, 4.9], [4.4, 5.9, 5.6, 5.3], [7.2, 5.7, 5.9, 5.5], [9.8, 5.1, 5.8, 5.1], [12, 3.7, 4.6, 3.9], [13.4, 1.8, 2.6, 2], [13.8, 0, 0.3, 0.1]],
  bump: (h, th) => { const a = Math.abs(th); return a < 40 && h < 7 ? (1 - a / 40) * 1.7 * clamp((7 - h) / 5) : 0; },
  paint(c, { h, th, a, n }) {
    if (h > 5.5 && h < 7.7 && a < 84) return th > 10 && th < 25 && h > 5.9 && h < 7.4 ? eyeOf(c, 3) : VOID;                  // one slit, black from cheek to cheek, one cold glint in it
    if (h >= 7.7 && h < 9.1) return trimTone(GD, n); if (h < -0.7) return trimTone(GD, n); if (h > 4.7 && h <= 5.5 && a < 84) return GN[lum(n) > 0.4 ? 5 : 3];
    if (h < 4.7) { if (th > 26 && th < 62 && h > 0.8 && h < 3.8 && Math.floor((th - 26) / 9) % 2 === 1) return GN[0]; if (Math.abs(th) < 5) return GN[5]; if (a > 84 && a < 93) return GN[1]; return GN[a > 93 ? 1 : th > 5 ? 3 : 4]; }   // the face plate: two planes and the keel between
    if (Math.abs(th) < 6) return GN[5]; return metal(GN, n, a > 100 ? -1 : 0); },
  extra(c, J) { for (const s of [-1, 1]) antler(c, J, s); } };

// ---- an antler of the wood: burr, beam, brow tine, a second and a third, the crown. s: 1 the near one, -1 the far.
// Points are in the helm's own frame [up, ahead, out]
const LIMB = (c, P, r0, r1, g, d, o = {}) => { const S = strand(P, 4), k = c.k; c.V.tube(S, S.map((_, i) => lerp(r0, r1, Math.pow(i / (S.length - 1), o.pow ?? 0.9)) * k), (q) => {
  const v = lum(nq(q)), t = q.q; if (o.moss && q.ny < -0.1) for (const [a, b] of o.moss) if (t > a && t < b) return tone(NT, v, [0.2, 0.62, 0.9], 2 - (d ? 1 : 0));
  if (t > 0.04 && q.nx * 0.86 + q.ny * 0.5 < -0.5) return WD[d ? 4 : 5]; let i = step(v, [0.02, 0.42, 0.8]) + 1 + (o.base ?? 0); if (o.bark && t < o.bark && ((q.u * 0.9 + q.s * 1.4) % 3.1) < 0.9) i--; if (o.tip !== false && t > 0.72) i++; return WD[clamp(i - d, 0, 5)]; }, c.G(g)); };
function antler(c, J, s) {
  const Q = (h, a, o) => J.P(h, a, o * s), d = s < 0 ? 1 : 0, g = s < 0 ? 'antF' : 'antN', A = (...p) => p.map((q) => Q(...q));
  c.V.tube(A([9.6, -0.6, 3.4], [11.2, -0.9, 5]), [2.5 * J.k, 2.3 * J.k], (q) => WD[clamp(step(lum(nq(q)), [0.1, 0.6]) + 2 - d, 0, 5)], c.G(g + 'r'));                                 // the burr
  LIMB(c, A([10.6, -0.8, 4.6], [13.8, -2.2, 9.2], [18.4, -4, 14], [24.4, -4.4, 17.6], [30, -2.4, 18.6], [34.4, 0.8, 17.4]), 2.1, 0.6, g, d, { bark: 0.4, moss: [[0.27, 0.36]], pow: 1.1 });
  LIMB(c, A([12.2, -1.4, 6.6], [12.4, 2.6, 8.8], [14.4, 6, 9.8], [18, 7.6, 9.4]), 1.35, 0.4, g, d);                                                     // the brow tine
  LIMB(c, A([17.6, -3.8, 13.2], [19, -0.2, 14.4], [22.6, 2.4, 14.6]), 1.2, 0.4, g, d);                                                                          // the second
  LIMB(c, A([24, -4.4, 17.4], [27, -7.6, 19.6], [31.4, -9.2, 20.4]), 1.2, 0.4, g, d);                                                                       // the back of the crown
  if (s > 0) LIMB(c, A([28, -3.2, 18.4], [31, -4, 20.6], [35, -4.4, 21.8]), 1, 0.4, g, d); else LIMB(c, A([28, -3.2, 18.4], [30.6, -3.8, 20.6]), 1.1, 0.8, g, d, { tip: true });   // (the far one's is snapped)
}

// ---- the sword: a grip for two hands held wide, a gilt guard of two leaves, a pale blade broadening to a billhook's beak
const G0 = 11, L = 43, BACK = [[0, 2.9], [7, 2.9], [16, 3.2], [25, 4.3], [31, 5], [36.4, 4.2], [40.6, 1.4], [43, -3], [42.4, -8], [39.4, -12.6], [34.6, -16.4]], EDGE = [[34.6, -16.4], [37.4, -12], [37, -8.8], [34, -6.4], [28, -4.9], [19, -4], [9, -3.2], [0, -2.9]];
const near = (P, a, b) => { let m = 1e9; for (let i = 0; i + 1 < P.length; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], dx = x1 - x0, dy = y1 - y0, t = clamp(((a - x0) * dx + (b - y0) * dy) / (dx * dx + dy * dy)); m = Math.min(m, Math.hypot(a - x0 - dx * t, b - y0 - dy * t)); } return m; };
const smooth = (P) => strand(P.map((q) => [q[0], q[1], 0]), 4).map((q) => [q[0], q[1]]), BK = smooth(BACK), ED = smooth(EDGE);
const HOT = [GD[0], GD[1], GD[1], GD[2], GD[3], GD[4], GD[5]].map((v, i) => (i === 3 ? GD[3] : i === 4 ? GD[4] : i === 5 ? GD[5] : v));                       // the tell: the whole blade takes a gold light, as it always did
export function sword(c, h, U, p) {
  const W = edgeOf(U, p.wr || 0), k = c.k, M = p.lit ? HOT : ST, at = (P) => P.map(([a, b]) => [(a + G0) * k, b * k]);
  const up = -W[1] * 0.8 - W[0] * 0.3 > 0 ? 1 : 0;                                                       // up: his blade's back lies towards the moon
  for (const [d, l] of [[8, 8.6], [17, 9.8], [26, 9.4]]) c.V.panel(h, U, W, at([[d - 0.4, 1.8], [d + 1.6, 4.6], [d + 4.6, l - 1.4], [d + 9, l + 1.4], [d + 7.8, l - 2.4], [d + 7, 4.6], [d + 7.2, 2.4]]), (a, b, n) => { const x = a / k - G0 - d, y = b / k, mid = 2.6 + (y - 2) * 0.72; return GN[x < mid - 0.5 ? 4 : x < mid + 0.9 ? 3 : 2]; }, c.G('weapon'), { lift: -0.5, edge: 0.4 });
  c.V.panel(h, U, W, at([...BK, ...ED.slice(1)]), (a0, b0, n) => {
    const a = a0 / k - G0, b = b0 / k, e = near(ED, a, b), s = near(BK, a, b); if (e < 1) return M[6]; if (e < 2.1 && a > 3) return M[5];
    if (s < 0.85) return M[up ? 5 : 2]; if (a > 1.5 && a < 27 && Math.abs(b - 0.2 - a * 0.02) < 0.55) return M[2]; if (a > 1.5 && a < 27 && b - 0.2 - a * 0.02 > 0.5 && b - 0.2 - a * 0.02 < 1.3) return M[5];
    if (a > 30 && s < 2.4 && b < 2) return M[3]; return M[b > 0.2 + a * 0.02 ? 3 : 4]; }, c.G('weapon'), { edge: 0.32 });
  haft(c, h, U, -5, G0 - 1, 1.05, { ramp: LE, base: 1, wrap: [[-3.6, -2.8, GD], [3.2, 4, GD], [9.2, 10.6, GD]] });
  // the guard: two slim arms that end in thorns turned back at his hand; the light on the upper one only, dark gold under both
  const g = add(h, U, (G0 - 0.6) * k); for (const s of [1, -1]) { const P = strand([g, add(add(g, W, s * 3 * k), U, 0.3 * k), add(add(g, W, s * 5.6 * k), U, -0.3 * k), add(add(g, W, s * 7.7 * k), U, -2.7 * k)], 4), top = -W[1] * s > 0.12; c.V.tube(P, P.map((_, i) => lerp(1.38, 0.62, Math.pow(i / (P.length - 1), 1.6)) * k), (q) => { const v = q.nx * 0.62 + q.ny * 0.78; return GD[v > 0.3 ? 1 : v < -0.28 ? (top ? 4 : 3) : 2]; }, c.G('weapon')); }
  c.V.panel(g, U, W, [[-1.2, -1.7], [1.2, -1.7], [3.8, 0], [1.2, 1.7], [-1.2, 1.7]].map((q) => q.map((v) => v * k)), (a, b) => GD[Math.abs(b) < 0.45 * k ? 1 : b * W[1] < 0 ? 3 : 2], c.G('weapon'), { lift: 0.5 });
  const e = add(h, U, -6.4 * k); c.tube([add(h, U, -4.8 * k), add(h, U, -6 * k)], [2.1, 2.2], (q) => WD[clamp(step(lum(nq(q)), [0.1, 0.6]) + 2, 0, 5)], 'weapon', { flat0: true }); c.tube([e, add(h, U, -8.6 * k)], [1.9, 0.7], (q) => trimTone(GD, nq(q)), 'weapon');   // an acorn for a pommel
}

// ---- built plate. A lame is a flat-sided thing with a crease down its middle and its foot drawn to a leaf's point: one
// plane to the light, one from it, a lit line along its head, a thread of gold along its foot. Never a ball.
// lit: the side (s) that faces the light; o: { gold, cut (how sharp the point), d (steps darker), hi (its lit tone), rim }
const lame = (o = {}) => (q) => { const d = o.d || 0, a = Math.abs(q.s), end = 1 - (o.cut ?? 0.3) * a, k = o.len || 6, hi = (o.hi ?? 4) - d; if (q.q > end) return 0; if ((end - q.q) * k < 1) return o.gold ? GD[clamp((q.s < 0 ? 4 : 2) - d, 1, 5)] : GN[Math.max(0, 1 - d)]; if (o.head && q.q * k < 1) return GN[clamp(hi + 1, 0, 6)]; if (Math.abs(q.s + (o.crease ?? 0)) < (o.cw ?? 0.13)) return GN[clamp(hi + 1, 0, 6)]; if (q.s > 0.72) return GN[Math.max(0, hi - 3)]; return GN[clamp(q.s < -(o.crease ?? 0) ? hi : hi - 1, 0, 6)]; };
const MAIL = (d) => (q) => FG.teal[clamp((lum(nq(q)) > 0.55 && (q.u / 1.9) % 1 > 0.45 ? 2 : 1) - d, 0, 2)];
function shoulder(c, A, far) {
  const { g, k } = c, d = far ? 1 : 0, sd = far ? 'F' : 'N', up = g.upAt(15), out = g.way(15, 0, far ? -1 : 1), ad = unit(sub(A.el, A.sh)), dr = unit(mix(unit(add(add([0, 0, 0], up, -0.8), out, 0.6)), ad, 0.62)), r = far ? 5.4 : 6.8, c0 = add(add(A.sh, up, 2.2 * k), out, 0.9 * k), G = 'pauld' + sd, at = (t) => add(c0, dr, t * k);
  const n = far ? 2 : 3, L = far ? 3.4 : 4; for (let i = n - 1; i >= 1; i--) c.tube([at(i * L - 0.4), at(i * L + 5.6)], [r * (0.86 - i * 0.07), r * (1.02 - i * 0.09)], lame({ gold: i === n - 1, d, len: 6, hi: 4 - (i > 1 ? 1 : 0) }), G + i, { flat0: true, flat1: true });
  c.tube([at(-3.4), at(-1), at(5.4)], [r * 0.46, r * 0.86, r * 1.06], lame({ gold: 1, d, len: 9, cut: 0.26, hi: 4, cw: 0.1 }), G, { flat1: true });
  if (!far && !c.p.lie) { const f0 = g.way(15, 1, 0), B = (a, b, w) => add(add(add(c0, f0, a * k), up, b * k), out, w * k);                                          // two canes grown up through the harness behind it
    briar(c, late(c, [B(-8, -13, -5), B(-17, -8, -5), B(-20.6, -1, -5), B(-19.4, 6, -5), B(-15, 10.6, -5), B(-10.6, 9.6, -5)]), 'briarN', [[0.5, 1], [1, 1]], 0.95); briar(c, late(c, [B(-6, -12, -2), B(-11, -9.4, -1), B(-16, -9.4, -0.4), B(-20, -7, 0)]), 'briarM', [[1, -1]], 0.8); }
}
// what is rooted in him and free at its end comes after him: p.bs, how far behind its place the free end is just now
const late = (c, P) => { const [x, y] = c.p.bs || [0, 0]; return x || y ? P.map((q, i) => { const t = Math.pow(i / (P.length - 1), 1.4); return [q[0] + x * t, q[1] + y * t, q[2]]; }) : P; };
// ---- a briar: a stem, thorns either side of it, a leaf here and there [where along it, which side]
function briar(c, P, g, leaves, r = 0.85) {
  const S = strand(P, 4), k = c.k; c.V.tube(S, S.map((_, i) => lerp(r, r * 0.6, i / (S.length - 1)) * k), (q) => tone(BR, lum(nq(q)), [0.1, 0.6], 3), c.G(g));
  const at = (t) => { const x = t * (S.length - 1), i = Math.min(S.length - 2, Math.floor(x)); return [mix(S[i], S[i + 1], x - i), unit(sub(S[i + 1], S[i]))]; };
  const n = Math.round(S.length * 0.42); for (let i = 1; i < n; i++) { const [q, u] = at(i / n), w = [-u[1], u[0], 0], s = i % 2 ? 1 : -1; c.V.tube([add(q, w, s * 0.4 * k), add(add(q, w, s * 3.1 * k), u, -1.2 * k)], [0.7 * k, 0.4 * k], (e) => (e.q < 0.4 ? BR[4] : TH[2]), c.G(g)); }
  for (const [t, s] of leaves) { const [q, u] = at(t), w = unit([-u[1] * s + u[0] * 0.5, u[0] * s + u[1] * 0.5, 0.2]), v = [-w[1], w[0], 0.1]; c.V.panel(add(q, [0, 0, 1], 0.8 * k), w, v, [[0, 0], [1.6, -1.7], [3.6, -1.9], [6.4, 0], [3.6, 1.9], [1.6, 1.7]].map((e) => e.map((x) => x * k)), (a, b) => NT[Math.abs(b) < 0.42 * k ? 2 : b < 0 ? 5 : 3], c.G(g + 'l'), { lift: 0.4 }); }
}

// ---- the kilt: pleated moss cloth all the way round him, its hem cut in points and bound in gold
const KL = 20.5, KILT = { zone: 'low', id: 'kilt', kn: 6, flare: 2.1, g: 0.58, su: 3, sv: 3, len: KL, flip: true,
  pins: (g) => Array.from({ length: 19 }, (_, j) => { const a = (j / 18) * 2 * Math.PI - Math.PI; return { p: g.at(3, Math.cos(a) * 5.9, Math.sin(a) * 7.2, g.yawP), out: g.way(3, Math.cos(a) * 2, Math.sin(a) * 2.6, g.yawP), len: KL * g.k }; }),
  paint(c, q, m) { const t = q.i / (m.rows - 1), a = q.j / (m.cols - 1), end = (1 - t) * KL, x = a * 11, e = x - Math.floor(x), v = Math.abs(e - 0.5) * 2, cut = v * 3.6 + (Math.floor(x) % 2) * 1.2; if (end < cut) return 0;
    if (q.back) return MS[0]; if (end < cut + 1.5) return GD[lum(nq(q)) > 0.42 ? 4 : 2]; let i = step(lum(nq(q)), [0.05, 0.5, 0.93]) + 1; if (e < 0.24 && t > 0.05) i = Math.max(0, i - 2); else if (e > 0.42 && e < 0.7 && i < 3) i++; return MS[clamp(i, 0, MS.length - 1)]; } };
// ---- the cape: heavy dark cloth whose lower third is cut and laid in leaves
const CLEN = 46, CAPE1 = { zone: 'up', id: 'cape', kn: 8, flare: 1.9, g: 0.6, su: 3, sv: 3, behind: 7.4, len: CLEN,
  pins: (g) => Array.from({ length: 10 }, (_, j) => { const t = (j / 9) * 2 - 1, a = t * 86 * rad; return { p: g.at(16.2 - Math.abs(t) * 0.8, -Math.cos(a) * 6.2 - 1.6, Math.sin(a) * 9), out: g.way(15, -Math.cos(a) * 3 - 1.4, Math.sin(a) * 1.7), len: CLEN * g.k * (1 - 0.1 * Math.abs(t)) }; }),
  paint(c, q, m) { const t = q.i / (m.rows - 1), a = q.j / (m.cols - 1), end = (1 - t) * CLEN, x = a * 6.4;
    const leaf = (ph, base, len) => { const y = x + ph, i = Math.floor(y), e = (y - i - 0.5) * 2, u = (end - base - ((i * 7) % 3) * 1.4) / len; if (u < 0) return 0; const w = u > 1 ? 1 : Math.pow(u, 0.6) * (1 - 0.16 * (Math.sin(u * 19) > 0.2 ? 1 : 0)); return Math.abs(e) < w ? 1 + (Math.abs(e) > w - 0.24 && u < 1 ? 1 : Math.abs(e) < 0.13 && u < 0.95 ? 2 : 0) : 0; };
    const lo = leaf(0, 0, 9), hi = leaf(0.5, 7, 9); if (!lo && !hi) return 0; let i = 1; const p = (a * 6.4) % 1;
    if (hi) { if (hi === 2) i = 3; else if (hi === 3 && end < 15) i = 0; } else i = lo === 2 ? 2 : lo === 3 ? 0 : 1;
    if (end > 15) { if (p < 0.26) i--; else if (p > 0.44 && p < 0.72) i++; } if (lum(nq(q)) > 0.7) i++; return MS[clamp(i, 0, 3)]; } };

// ---- the arm: mail to the elbow, a small winged cop, a flat vambrace narrowing to the wrist
function limb(c, A, far) {
  const k = c.k, d = far ? 1 : 0, sd = far ? 'F' : 'N', u = unit(sub(A.hand, A.el)), ud = unit(sub(A.el, A.sh)), wr = add(A.hand, u, -2 * k);
  c.tube([A.sh, A.el], [2.9, 2.5], MAIL(d), 'mail' + sd); c.tube([A.el, add(A.el, u, 2.6 * k)], [2.5, 2.4], MAIL(d), 'mail' + sd);
  // the vambrace: its upper edge lit from end to end, its face flat, its under side dark
  const flip = u[0] < 0 ? -1 : 1; c.tube([add(A.el, u, 1.9 * k), wr], [3.25, 1.95], (q) => { const s = q.s * flip; if (q.u < 1.1 * k) return GD[clamp((s < 0.1 ? 4 : 2) - d, 1, 5)]; if (s < -0.62) return GN[5 - d]; if (s < 0.2) return GN[3 - d]; return GN[s < 0.66 ? 2 - d : 1 - d]; }, 'farm' + sd, { flat0: true, flat1: true });
  const e = unit(sub(ud, u)), out = V3.len(sub(ud, u)) > 0.25 ? e : [-ud[1], ud[0], 0], w = [-out[1], out[0], 0]; c.V.panel(add(A.el, [0, 0, 1], 3 * k), out, w, [[-1.6, 0], [0, -2.9], [2.6, -1.9], [4.6, 0], [2.6, 1.9], [0, 2.9]].map((q) => q.map((v) => v * k)), (a, b) => GN[clamp((Math.abs(b) < 0.5 * k ? 5 : b * w[1] < 0 ? 4 : 2) - d, 0, 6)], c.G('elbow' + sd));
}
// a gauntlet of finger plates: a short flared cuff, the back of the hand, four fingers over the haft
function gaunt(c, A, far, hand, u, G) {
  const k = c.k, d = far ? 1 : 0, z = [0, 0, (hand === 'behind' ? -1.4 : 1.2) * k]; c.tube([add(A.hand, u, -3.4 * k), add(A.hand, u, -0.9 * k)], [2.7, 1.9], (q) => GN[clamp((q.u < 0.9 * k ? 5 : q.s < 0 ? 3 : 2) - d, 0, 6)], 'cuff' + (far ? 'F' : 'N'), { flat0: true, flat1: true });
  if (hand === 'open') { for (const [w, l] of [[-1.5, 3.6], [-0.4, 4.2], [0.8, 3.7]]) { const n = [-u[1], u[0], 0]; c.tube([add(A.hand, n, w * k), add(add(A.hand, n, w * 1.7 * k), u, l * k)], [0.95, 0.5], (q) => GN[clamp((q.q < 0.4 ? 3 : 4) - d, 0, 6)], G); } c.tube([add(A.hand, u, -1 * k), add(A.hand, u, 1.2 * k)], [1.9, 1.8], (q) => GN[clamp((q.s < 0 ? 4 : 2) - d, 0, 6)], G); return; }
  const h = far ? (c.p.both !== undefined ? c.g.U : [0, 0.4, 0.9]) : c.p.wn === null ? [0, 0.4, 0.9] : c.g.U; c.tube([add(add(A.hand, h, -2.3 * k), z), add(add(A.hand, h, 2.3 * k), z)], [2.05, 2.05], (q) => { const f = (q.u / k) % 1.55; return GN[clamp((f < 0.42 ? 1 : q.ny < -0.35 ? 5 : q.ny < 0.35 ? 3 : 2) - d, 0, 6)]; }, G, { flat0: true, flat1: true });
}
// ---- the breast: a keel and two flat planes, a step darker than the shoulders, drawn in hard to a narrow belted waist; mail
// at the neck and under the arm
const WAIST = [[-1.5, 4.6, 6], [1.4, 4.2, 5.2], [3.4, 3.7, 4.5], [5, 3.9, 4.7], [8, 5.4, 6.4], [11.4, 6.4, 7.9], [14, 6, 8], [15.8, 4.8, 6.8], [17.2, 3.4, 4.6]];
const chest = (c, q) => { const { u, v, a, full, n } = q; if (u < 2.6) return c.D[1]; if (u < 5) return u > 3 && u < 4.7 && v > -1.8 && v < 1.6 ? GD[v < 0 ? 4 : 3] : LE[u < 3.4 ? 1 : u > 4.3 ? 3 : 2]; if (u > 15.9) return FG.teal[0]; const side = a > full * 0.25; if (u > 14.9) return side ? FG.teal[1] : GD[v < 0 ? 4 : 2];
  if (side && c.p.lie) return GN[Math.abs(u - 8.4) < 0.5 || Math.abs(u - 11.6) < 0.5 ? 1 : v < -1 ? 3 : 2]; if (side) return FG.teal[lum(n) > 0.4 && (u * 0.55) % 1 > 0.5 ? 1 : 0]; const ln = 5.8 + a * 0.55, up = u > ln + 3.4; if (Math.abs(u - ln) < 0.42) return GN[1]; if (Math.abs(u - ln - 3.4) < 0.45) return GN[4]; if (a < 0.6) return GN[up ? 5 : 4]; return GN[clamp((v < 0 ? 3 : 2) - (up || u < ln ? 0 : 1) + (u < ln ? -1 : 0), 1, 4)]; };
// lying, the cloth is laid by hand: from the belt up over the thigh to the raised knee, its hem hanging from the knee to the
// ground, points and gold; and what is left of the briar stands up at his shoulder
function laid(c) { const g = c.g, k = c.k, [hx, hy] = g.hip, [kx, ky] = g.legN.knee;
  const top = [[hx - 9.5, -10.6], [hx - 6, -13], [hx, -13.6], [kx - 6, ky + 0.4], [kx - 2, ky - 4.2], [kx + 2.4, ky - 4.6]], H = [[kx + 7.4, ky + 0.4], [kx + 4.8, ky + 3.8], [kx + 7.6, ky + 7.4], [kx + 4.4, ky + 10], [kx + 6, ky + 13.4], [kx + 2.4, ky + 15.4], [kx + 3, -1]].filter((q) => q[1] <= -1), ho = [top[5], ...H], up = (x) => { for (let i = 0; i + 1 < top.length; i++) if (x <= top[i + 1][0]) return lerp(top[i][1], top[i + 1][1], clamp((x - top[i][0]) / (top[i + 1][0] - top[i][0]))); return top[5][1]; };
  c.V.panel([0, 0, 13 * k], [1, 0, 0], [0, 1, 0], [[hx - 9, -1], ...top, ...H], (x, y) => { if (near(ho, x, y) < 2 && x > kx - 1) return GD[y < ky + 8 ? 4 : y < ky + 13 ? 3 : 2]; if (x < hx - 6.6) return y < -8 ? GD[2] : LE[2]; const t = clamp((x - hx + 7) / (kx - hx + 12)), y0 = up(x), d = (y - y0) / (-1 - y0), fold = [0.3, 0.58, 0.82].some((v) => Math.abs(d - lerp(0.3 + v * 0.5, v, t)) * -y0 < 0.75 && t > 0.1 + v * 0.2); const i = (y - y0 < 3 ? 4 : d < 0.62 ? 3 : 2) - (fold ? 1 : 0); return MS[clamp(i, 1, 4)]; }, c.G('kiltL'));
  const S = g.armN.sh, q = [S[0] + 5, -12, 14 * k]; briar(c, [q, add(q, [-2.6, -4, 0]), add(q, [-1, -8.6, 0]), add(q, [2.8, -11, 0])], 'briarL', [[0.45, -1], [1, 1]], 0.9); }
// a leaf of plate over the knee and the head of the shin, edged in gold
function knee(c, Lg, far) { const d = far ? 1 : 0, k = c.k, u = unit(sub(Lg.ankle, Lg.knee)), t = unit(sub(Lg.knee, Lg.root)); c.tube([add(Lg.knee, t, -2.4 * k), add(Lg.knee, u, 1 * k), add(Lg.knee, u, 7.6 * k)], [4.1, 4.4, 3.5], lame({ gold: 1, d, len: 10, cut: 0.36, hi: c.p.dim ? 3 : 4 }), 'knee' + (far ? 'F' : 'N'), { flat1: true }); }

const DIM = GN.map((v, i) => GN[[0, 1, 2, 3, 3, 3, 4][i]]);                                                                   // his greaves where the bright edge of the blade lies beside them
export const REEVE = knight({
  before(c) { if (c.p.dim) c.M = DIM; },
  id: 'thornreeve', k: 1.13, loom: 2, M: GN, trim: null, gaunt, chestRows: WAIST, under: [MS[0], MS[0], MS[1], MS[1], MS[2]], belt: [GD[1], LE[2], GD[3], GD[4]], wear: 0, rust: null, wlen: G0 + L, helm: HELM, helmK: 1.2, neck: 2.7, B: { TH: 17.4, SH: 16.8, T: 17.8, UA: 10.4, FA: 10.2, SHR: 8.8 }, chestW: 0.98, armG: 0.01, legG: 0.94, frame: [420, 300, 190, 240],
  stand: { hip: [0, 35.4], lean: 0, curl: 1, yaw: 44, hyaw: 48, hn: [8, 36, 10], w: 130, both: 7.5, fn: [9.6, 0, 0], ff: [-9, 0, 0] }, pauld: null, faulds: { n: 2, u1: 0.4, flare: 1.2, trim: false }, gorget: false, chest, weapon: sword, cloth: [CAPE1, KILT],
  after(c) { limb(c, c.g.armF, true); limb(c, c.g.armN, false); shoulder(c, c.g.armF, true); shoulder(c, c.g.armN, false); knee(c, c.g.legF, true); knee(c, c.g.legN, false); const g = c.g, y = g.yawP, B = (u, a, o = 0) => g.at(u, Math.cos(a * rad) * (6.6 + o), Math.sin(a * rad) * (8 + o), y);
    if (c.p.lie) return laid(c); briar(c, late(c, [B(4.4, 134, 0.6), B(2, 116, 1.8), B(-3, 108, 3.4), B(-8, 112, 4.8), B(-12, 104, 5.6)]), 'briarH', [[0.5, 1], [1, 1]], 0.8); },
});
export const P = REEVE.P;
const K = REEVE.k, OLDW = 14;
// ---------------------------------------------------------------------------------------------- what he does
// A key is [ticks, pose, { go: the px he goes on as he comes to it, live: his blade bites, cue: ticks of the tell, ev, sw }].
// Feet are given where they stand in the world (from where the clip began), so that one that is planted stays.
export const IDLE = P(), GOUGE = P({ hip: [-4, 30], lean: 8, curl: 4, yaw: 58, hn: [-9, 28, 11], w: 78, both: 8, fn: [11, 0, 0], ff: [-10, 0, 0], ha: -4, eye: 1, lit: 1 });
export const RAKE = P({ hip: [-3, 34], lean: -9, curl: -4, yaw: 50, hn: [9, 47, 10], w: 162, wr: 180, both: 7.5, fn: [11, 1.4, -10], ff: [-9, 0, 0], ha: 4, eye: 1, lit: 1 });
export const DRAG = P({ hip: [4, 27], lean: 40, curl: 8, yaw: 24, hn: [27, 20, 9], w: 70, wr: 180, both: 8, fn: [17, 0, 0], ff: [-15, 1.6, 26], ha: -26, eye: 1, lit: 1 });
export const REAP = P({ hip: [-4, 28.6], lean: 15, curl: 8, yaw: 74, hyaw: 40, hn: [-12, 27, 11], w: -78, both: 7, fn: [12, 0, 0], ff: [-11, 0, 0], ha: -14, eye: 1, lit: 1 });
export const GUARD = P({ hip: [-5.4, 30.4], lean: 9, curl: 5, yaw: 22, hyaw: 36, hn: [22.6, 29, 9], w: 174, wr: 180, both: 7.5, fn: [9.6, 0, 0], ff: [-12, 0, 0], ha: 2 });
const Q = (base, o) => P({ ...base, lit: 0, eye: 0, ...o });
// ---- what a blow leaves in the air: a broad flat crescent off the outer half of the blade, two pale steels and a hard edge,
// drawn away to a point along the way it came
const PALE = [ST[5], ST[5], ST[6], ST[6]], way = (fr, i, back) => fr.slice(Math.max(0, i - back), i + 1).map((q) => q.p);
const even = (q) => { let r = q; for (let n = 0; n < 14; n++) r = r.map((v, i) => (i && i < r.length - 1 ? [0, 1].map((k) => (r[i - 1][k] + v[k] * 2 + r[i + 1][k]) / 4) : v)); return r; };   // a point's path has no corners where two keys meet
const path = (fr, i, back, s0, from) => { const m = sweep(REEVE.sk, way(fr, i, back), s0, 54.4, { from }); return { ...m, a: even(m.a), b: even(m.b) }; };
const arc = (s0, back, from, pow = 0.62) => (fr, i) => [{ ...path(fr, i, back, s0, from), R: PALE, pow }];
// what is left of a blow as it dies: one thread of the point's path, let go of a little before the steel
const thread = (fr, i) => { const m = path(fr, i, 2, 52.4, 0.42), n = m.a.length - 2; return [{ ...m, a: m.a.slice(0, n), b: m.b.slice(0, n), R: [ST[5], ST[5], ST[5], ST[5]], pow: 0.5 }]; };
// the reap comes round low before him: a flat blade of light at the ankle, from behind his rear boot to the hook. first: the
// whole of it; else the last of it
const low = (first) => (fr, i) => { const g = REEVE.solve(fr[i].p), H = g.armN.hand, tx = H[0] + g.U[0] * 52 * K, ty = Math.min(-4, H[1] + g.U[1] * 52 * K + 1), x0 = first ? g.legF.ankle[0] - 9 : tx - 27, T = Array.from({ length: 15 }, (_, j) => j / 14), y = (t) => lerp(first ? -7 : ty + 3, ty, t) + (first ? 3.4 * Math.sin(t * Math.PI) : 0); return [{ a: T.map((t) => [lerp(x0, tx, t), Math.min(-1.2, y(t))]), b: T.map((t) => [lerp(x0, tx - 2, t), Math.min(-1.2, y(t)) - 6.6]), R: PALE, pow: 0.75, over: 1 }]; };
// the hook hauled home: a scratch in the ground on its far side
const scratch = (F) => { const w = F.w, at = (x, y) => F.img.d[(F.oy + y) * w + x]; let x0 = 0; for (let y = -7; y < 0; y++) for (let x = w - 1; x > x0; x--) if (at(x, y)) { x0 = x; break; } for (let i = 1; i <= 20; i++) { F.img.px(x0 + i, F.oy - 1, ST[i < 13 ? 5 : 4]); if (i < 12) F.img.px(x0 + i, F.oy - 2, ST[i < 8 ? 6 : 5]); } };
const HEAP = P({ hip: [-23, 6.6], lean: -86, curl: -4, yaw: 38, wn: null, handN: 'open', handF: 'open', hn: [-46, 2.5, 12], hf: [-28, 2, -11], fn: [-6, 0, 0], ff: [0.5, 1, -66], eye: 4, lie: 1, dim: 1 });
const STUCK = (h, a) => ({ wn: null, handN: 'open', handF: 'open', floorW: [25 - 54 * Math.sin(a * rad), h, a, 4] });                              // his sword, left standing in the ground
const CLIPS = {
  idle: { loop: 1, keys: () => [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * 2 * Math.PI, d = (1 - Math.cos(a)) / 2, l = (1 - Math.cos(a - 0.9)) / 2; return [10, P({ hip: [0, 35.4 - d * 0.9], curl: 1 + d * 1.6, hn: [8 - l * 0.5, 36 - l * 1.7, 10], w: 130 - l * 2.6, ha: d * 2.4, hyaw: 48 + (i > 3 && i < 7 ? 8 : 0), eye: i === 5 ? 1 : 0 })]; }) },
  march: { loop: 1, raw: () => march(P, { adv: 3 / K, dur: 5, h: 34.4, x0: 8.4, turn: 6, hipTurn: 5, lift: [4.2, 5, 2.4], each: (i, { b, late: l, s }) => ({ lean: 5, curl: 2, hn: [8.4 + s * 0.8, 35.2 + l * 0.9, 10], w: 128 + l * 2.4 - s * 1.6, ha: -3 - b * 1.3, hy: l * 0.4 }) }).frames.map((q) => [5, q.p, { go: 3 }]) },
  // up from under a man's guard: the blade is laid back along his hip, driven in level, and torn up by the beak
  gouge: { keys: () => [[2, P({ hip: [-1, 33.8], lean: 3, yaw: 48, hn: [4, 33, 11], w: 114 })], [4, P({ hip: [-2.8, 31.6], lean: 6, curl: 3, yaw: 54, hn: [-4, 30, 11], w: 92, fn: [11, 1.6, -10] })], [5, Q(GOUGE, { hip: [-4.8, 29.2], lean: 10, hn: [-10, 28.4, 11], w: 75, eye: 1 })], [14, GOUGE, { cue: 14 }],
    [3, Q(GOUGE, { hip: [-1, 30], lean: 10, yaw: 46, hn: [-3, 27, 11], w: 80, fn: [14, 3, -14], lit: 1 })], [3, Q(GOUGE, { hip: [1, 30.2], lean: 14, yaw: 34, hn: [-1, 27, 11], w: 80, fn: [18, 1.6, -12], ha: -10, lit: 1 })],
    [2, Q(GOUGE, { hip: [3, 29.6], lean: 18, yaw: 24, hn: [5.4, 28, 10], w: 80, fn: [19, 0, 0], ha: -14 }), { live: 1 }], [3, Q(GOUGE, { hip: [3.4, 30], lean: 15, yaw: 20, hn: [13, 39.6, 10], w: 91, fn: [19, 0, 0], ha: -12 }), { live: 1, sm: arc(51.6, 1, 0, 1) }], [4, Q(GOUGE, { hip: [1.6, 34], lean: -4, curl: -4, yaw: 40, hn: [11.4, 47, 10], w: 150, fn: [19, 0, 0], ha: 0 }), { live: 1, sm: arc(44.5, 1, 0.08) }],
    [7, Q(GOUGE, { hip: [0.6, 34.8], lean: -8, curl: -5, yaw: 50, hn: [8, 50, 10], w: 170, fn: [19, 0, 0], ha: 4 })], [12, Q(GOUGE, { hip: [0.4, 33], lean: 2, curl: 2, yaw: 48, hn: [7.6, 42, 10], w: 156, fn: [19, 0, 0], ha: 6 })], [5, P({ hip: [0, 34], lean: 3, hn: [8, 38, 10], w: 140, fn: [18.5, 0, 0], ff: [-4, 3, 22] })], [5, P({ hn: [8, 36.4, 10], w: 132, hip: [0, 35], fn: [18.5, 0, 0], ff: [-0.2, 0, 0] })]], go: [0, 0, 0, 0, 0, 5, 3, 2], ff: -10 },
  // along the ground, from behind him round to before him
  reap: { keys: () => [[2, P({ hip: [-1, 33.4], lean: 4, yaw: 52, hn: [3, 32, 12], w: 96, wz: 20 })], [4, P({ hip: [-2.6, 30.6], lean: 10, curl: 5, yaw: 64, hyaw: 44, hn: [-5, 28, 14], w: 20, wz: 50, ha: -8, fn: [12, 1.6, -10] })], [5, Q(REAP, { hip: [-4.8, 28], lean: 17, yaw: 78, hn: [-12.4, 27.6, 11], w: -84, eye: 1 })], [16, REAP, { cue: 16 }],
    [3, Q(REAP, { hip: [-1.6, 28.4], lean: 16, yaw: 60, hn: [-6, 25, 15], w: -44, wz: 42, fn: [15, 3, -14], lit: 1 })], [3, Q(REAP, { hip: [1, 28], lean: 18, yaw: 42, hn: [4, 23, 17], w: 38, wz: 56, fn: [19, 1.6, -12], lit: 1 })],
    [2, Q(REAP, { hip: [2.6, 27.4], lean: 20, yaw: 24, hyaw: 48, hn: [12.6, 24, 13], w: 67, wz: 14, fn: [20, 0, 0], ha: -16 }), { live: 1, sm: low(1) }], [3, Q(REAP, { hip: [3, 27.6], lean: 19, yaw: 14, hyaw: 48, hn: [13, 25, 9], w: 77, wz: -6, fn: [20, 0, 0], ha: -15 }), { live: 1, sm: low(0) }], [4, Q(REAP, { hip: [2.4, 28.6], lean: 15, yaw: 6, hyaw: 48, hn: [11.4, 30, 5], w: 85, wz: -16, fn: [20, 0, 0], ha: -10 }), { live: 1 }],
    [7, Q(REAP, { hip: [1.4, 30], lean: 9, yaw: 6, hyaw: 48, hn: [10, 35, 4], w: 104, wz: -22, fn: [20, 0, 0], ha: -4 })], [12, Q(REAP, { hip: [0.6, 30.6], lean: 9, curl: 5, yaw: 18, hyaw: 48, hn: [9.4, 33, 6], w: 108, wz: -12, fn: [20, 0, 0], ha: 3 })], [5, P({ hip: [0, 33], lean: 5, yaw: 34, hn: [8.4, 34.6, 9], w: 120, fn: [20, 0, 0], ff: [-3, 3, 22] })], [5, P({ hip: [0, 34.8], yaw: 42, hn: [8, 35.8, 10], w: 128, fn: [20, 0, 0], ff: [1.6, 0, 0] })]], go: [0, 0, 0, 0, 0, 5, 4, 3], ff: -11 },
  // down over a guard, and the hook into the ground
  rake: { keys: () => [[2, P({ hip: [-1, 35], lean: -2, hn: [8, 40, 10], w: 140, wr: 60 })], [4, P({ hip: [-2, 34.6], lean: -5, curl: -2, yaw: 48, hn: [8.4, 44, 10], w: 152, wr: 130, fn: [11, 1.4, -8] })], [5, Q(RAKE, { hip: [-3.6, 34.4], lean: -12, curl: -5, hn: [7.6, 48, 10], w: 168, eye: 1 })], [14, RAKE, { cue: 14 }],
    [3, Q(RAKE, { hip: [0, 35], lean: -2, curl: 0, yaw: 44, hn: [12, 50, 10], w: 148, fn: [15, 4, -14], lit: 1 })], [3, Q(RAKE, { hip: [2, 33.6], lean: 6, curl: 2, yaw: 36, hn: [15, 51, 10], w: 130, fn: [19, 1.6, -10], ha: -4, lit: 1 })],
    [2, Q(RAKE, { hip: [3, 32], lean: 14, curl: 4, yaw: 28, hn: [11.6, 41.4, 10], w: 107, fn: [20, 0, 0], ha: -10 }), { live: 1, sm: arc(49.4, 2, 0, 1) }], [3, Q(RAKE, { hip: [3.6, 30], lean: 21, curl: 6, yaw: 22, hn: [14, 43, 10], w: 87, fn: [20, 0, 0], ha: -14 }), { live: 1, sm: arc(47.4, 3, 0, 0.9) }], [4, Q(RAKE, { hip: [3.6, 27.6], lean: 28, curl: 8, yaw: 20, hn: [10.6, 30, 10], w: 74, fn: [20, 0, 0], ha: -18 }), { live: 1, sm: thread }],
    [7, Q(RAKE, { hip: [3, 26.4], lean: 32, curl: 10, yaw: 20, hn: [10, 25, 10], w: 66, fn: [20, 0, 0], ha: -14 }), { ev: 'bite' }], [12, Q(RAKE, { hip: [2.2, 27], lean: 28, curl: 9, yaw: 24, hn: [9.6, 25.6, 10], w: 67, fn: [20, 0, 0], ha: -6 })], [5, P({ hip: [0, 31.6], lean: 10, curl: 4, yaw: 36, hn: [8, 32, 10], w: 92, wr: 90, fn: [19, 0, 0], ff: [-4, 3, 22] })], [5, P({ hip: [0, 34.4], lean: 3, hn: [8, 35, 10], w: 120, wr: 20, fn: [19, 0, 0], ff: [0.8, 0, 0] })]], go: [0, 0, 0, 0, 0, 5, 3, 3], ff: -9 },
  // the end of any of the three when he has come too near a man: the front foot is taken back, and he with it
  giveback: { keys: () => [[4, P({ hip: [-1.4, 33], lean: 4, curl: 3, yaw: 42, hn: [7, 35.4, 10], w: 129, fn: [IDLE.fn[0], 0, 0], ff: [IDLE.ff[0] - 8, 3, 18] })], [3, P({ hip: [-1, 32.4], lean: 2, curl: 3, yaw: 42, hn: [7, 35.4, 10], w: 132, fn: [IDLE.fn[0], 0, 0], ff: [IDLE.ff[0] - 14, 0, 0] })], [4, P({ hip: [-0.4, 33.8], hn: [7.6, 36, 10], w: 133, fn: [IDLE.fn[0] - 8, 3, -8], ff: [IDLE.ff[0] - 14, 0, 0] })]], go: [-4, -5, -5] },
  // new: the hook goes down on the far side of a man, waits, and is hauled home along the ground
  drag: { keys: () => [[5, P({ hip: [1.4, 33.6], lean: 12, curl: 4, yaw: 36, hn: [15, 39, 10], w: 112, wr: 90, both: 8, fn: [14, 3, -12], ff: [-10, 0, 0], ha: -8 })], [6, P({ hip: [3, 30], lean: 27, curl: 7, yaw: 28, hn: [23, 30, 9], w: 88, wr: 180, both: 8, fn: [17, 0, 0], ff: [-12.4, 1, 14], ha: -18, eye: 1 })], [14, DRAG, { cue: 28, ev: 'set' }], [14, P({ ...DRAG, hip: [2.4, 26], lean: 38, curl: 10, hn: [26, 19.6, 9], ha: -20 })],
    [3, Q(DRAG, { hip: [-0.4, 28], lean: 21, curl: 3, yaw: 38, hn: [15.6, 30, 10], w: 72, ha: -14, ff: [-15, 0, 0], dim: 1 }), { drag: 1, fx: scratch }], [3, Q(DRAG, { hip: [-3.4, 28.6], lean: 3, curl: -3, yaw: 52, hn: [2.6, 34.6, 11], w: 62, ha: -2, ff: [-15, 0, 0], dim: 1 }), { drag: 1, fx: scratch }], [3, Q(DRAG, { hip: [-6, 28.4], lean: -11, curl: -5, yaw: 62, hn: [-9, 39.6, 12], w: 51, ha: 6, ff: [-15, 0, 0], dim: 1 }), { drag: 1, fx: scratch }],
    [6, Q(DRAG, { hip: [-7, 28.4], lean: -15, curl: -6, yaw: 66, hn: [-11, 41, 12], w: 48, ha: 8, fn: [17, 1.4, -10], ff: [-15, 0, 0], dim: 1 })], [12, Q(DRAG, { hip: [-4, 29.6], lean: 4, curl: 6, yaw: 56, hn: [-3, 35, 11], w: 66, ha: 12, fn: [16.8, 0, 0], ff: [-15, 0, 0], dim: 1 })], [6, P({ hip: [-1.6, 32.4], lean: 5, curl: 3, yaw: 48, hn: [4, 32, 10], w: 104, wr: 60, both: 8, fn: [16.8, 0, 0], ff: [-9, 3, 24] })], [6, P({ hip: [0, 34.6], lean: 1, hn: [7.4, 35.2, 10], w: 124, fn: [16.8, 0, 0], ff: [-2, 0, 0] })]], go: [0, 0, 0, 0, 0, 0, 0, 0, 0, 4, 4] },
  // new: the blade stood up before him, the beak out: a light blow from in front is caught in the hook
  guardin: { keys: () => [[3, P({ hip: [-2.6, 33], lean: 2, curl: 2, yaw: 36, hn: [11, 33, 10], w: 150, wr: 110, ff: [-10, 0, 0] })], [3, P({ ...GUARD, hip: [-6.2, 29.6], hn: [23, 28.4, 9], w: 178 })]] },
  guard: { loop: 1, keys: () => [[7, GUARD], [7, P({ ...GUARD, hip: [-5.6, 30], curl: 6, hn: [22.4, 28.4, 9], w: 173 })], [7, P({ ...GUARD, hip: [-5.8, 29.8], curl: 6.6, hn: [22.2, 28, 9], w: 172, ha: 4 })], [7, P({ ...GUARD, hip: [-5.6, 30.2], curl: 5.6, hn: [22.4, 28.6, 9], w: 173, ha: 3 })]] },
  guardhit: { keys: () => [[3, P({ ...GUARD, hip: [-7.8, 29.4], lean: 0, curl: 1, hn: [18.4, 30.4, 9], w: 181, ha: 7, eye: 1 })], [5, P({ ...GUARD, hip: [-6.6, 29.6], lean: 5, hn: [20.8, 29.4, 9], w: 178, ha: 4 })]] },
  guardout: { keys: () => [[4, P({ hip: [-4, 32], lean: 3, curl: 3, yaw: 34, hn: [11.6, 31, 10], w: 158, wr: 110, fn: [13, 2.6, -12], ff: [-12, 0, 0] })], [4, P({ hip: [-1.4, 34.4], lean: 1, yaw: 40, hn: [9, 35, 10], w: 140, wr: 40, fn: [14.9, 0, 0], ff: [-3.9, 0, 0] })]], go: [3, 3] },
  dodge: { keys: () => [[3, P({ hip: [0, 31], lean: 9, curl: 4, hn: [8, 31, 10], w: 120, ha: -4 })], [3, P({ hip: [1, 27.4], lean: 17, curl: 6, hn: [8, 27, 10], w: 106, ha: -8, eye: 1 })], [2, P({ hip: [-2, 36], lean: 14, curl: 2, hn: [10, 35, 10], w: 104, air: 1, fn: [11, 6, 22], ff: [-3, 7, 34], ha: -8 })], [3, P({ hip: [-1, 38], lean: 4, hn: [10, 39, 10], w: 114, air: 1, fn: [12, 8, 2], ff: [-5, 8, 20], ha: -2 })], [3, P({ hip: [0, 35.6], lean: -3, hn: [9, 38, 10], w: 126, air: 1, fn: [11, 3, -12], ff: [-8, 2.4, 6], ha: 2 })],
    [4, P({ hip: [0.6, 27.8], lean: 15, curl: 6, hn: [9, 28, 10], w: 128, fn: [10.4, 0, 0], ff: [-10, 0, 0], ha: 4 })], [4, P({ hip: [0, 31.4], lean: 8, curl: 4, hn: [8.6, 32, 10], w: 124, fn: [10, 0, 0], ff: [-9.6, 0, 0] })], [3, P({ hip: [0, 34.4], lean: 2, hn: [8, 35, 10], w: 128 })]], go: [0, 0, -9, -9, -9, 0, 0, 0], rel: 1 },
  // struck: the helm goes back with the weight of the antlers, the blade is thrown up, and he has to find his feet
  hurt: { keys: () => [[4, P({ hip: [-3.4, 32.4], lean: -15, curl: -9, yaw: 66, hn: [1, 41, 13], w: 164, ha: -16, hyaw: 30, fn: [10.6, 3.4, -20], eye: 2 })], [3, P({ hip: [-4.4, 30.8], lean: -9, curl: -5, yaw: 62, hn: [1.6, 37, 13], w: 156, ha: -7, hyaw: 34, fn: [9.8, 1.4, -8], ff: [-10.6, 0, 0], eye: 2 })], [4, P({ hip: [-3, 30.6], lean: 11, curl: 7, yaw: 50, hn: [5, 29, 11], w: 122, ha: 13, fn: [9.6, 0, 0], ff: [-10.6, 0, 0], eye: 3 })], [2, P({ hip: [-1.2, 33.4], lean: 4, curl: 3, hn: [7, 34, 10], w: 126, ha: 4, ff: [-9.6, 0, 0] })]] },
  // felled: he catches himself on his own sword, goes down on a knee under it, and it is the sword that stays standing
  death: { keys: () => [[5, P({ hip: [-4, 32], lean: -19, curl: -11, yaw: 68, hn: [0, 42, 13], w: 170, ha: -20, hyaw: 28, fn: [11, 4, -24], eye: 2 })], [6, P({ hip: [-2, 29.6], lean: 15, curl: 9, yaw: 46, hn: [9, 32, 11], w: 60, ha: 16, fn: [10, 0, 0], ff: [-11, 0, 0], eye: 2 })], [8, P({ hip: [-1, 26.4], lean: 13, curl: 8, yaw: 34, hn: [18.6, 44, 10], w: 7, both: -6, embed: 11, ha: 8, fn: [9, 0, 0], ff: [-13, 2, 32], eye: 2, dim: 1 }), { ev: 'stake' }], [11, P({ hip: [-3.4, 17], lean: 14, curl: 10, yaw: 34, hn: [18.4, 43.4, 10], w: 7, both: -6, embed: 11, ha: 14, fn: [10, 0, 0], ff: [-17, 1, 64], eye: 3, dim: 1 }), { ev: 'knee' }],
    [5, P({ hip: [-6.4, 15.6], lean: -8, curl: 4, yaw: 36, hn: [5, 24, 12], hf: [7, 27, -8], ha: 4, fn: [9, 0, 0], ff: [-15, 1, 58], eye: 3, dim: 1, ...STUCK(50, 9) })], [4, P({ hip: [-12, 13], lean: -32, curl: 0, yaw: 38, hn: [-14, 18, 12], hf: [-2, 20, -9], ha: -6, fn: [6, 1.6, -14], ff: [-6, 0, 30], eye: 4, dim: 1, ...STUCK(50, 4) })], [4, P({ hip: [-18, 9.4], lean: -61, curl: -4, yaw: 38, hn: [-34, 12, 12], hf: [-18, 13, -10], ha: -10, fn: [0, 2, -16], ff: [0, 1, -20], eye: 4, dim: 1, ...STUCK(50, 7) })],
    [4, P({ ...HEAP, hip: [-23, 6.8], lean: -84, hn: [-46, 6, 12], hf: [-28, 5, -11], ha: -5, ...STUCK(50, 5) }), { ev: 'heap' }], [6, P({ ...HEAP, hip: [-23, 7.4], lean: -81, curl: -7, hn: [-45, 4, 12], hf: [-27, 4, -11], ha: 5, ...STUCK(50, 6) })], [28, P({ ...HEAP, ...STUCK(50, 6) })]] },
  // a long rest: he shakes the weight of the antlers as a stag will, and shifts a foot (no blow, no tell)
  fret: { keys: () => [[5, P({ hip: [-0.4, 35], curl: 3, hn: [7.6, 35, 10], w: 127, ha: 11, hyaw: 54 })], [5, P({ hip: [-0.8, 34.6], curl: 4, hn: [7.4, 34.4, 10], w: 124, ha: 18, hyaw: 66 })], [4, P({ hip: [-0.6, 34.8], curl: 2, hn: [7.4, 34.6, 10], w: 125, ha: 5, hyaw: 26, ff: [-8.6, 2.4, 18] })], [4, P({ hip: [-0.4, 35.2], curl: -1, hn: [7.8, 35.4, 10], w: 129, ha: -11, hyaw: 40, ff: [-7.8, 1.4, 8] })], [4, P({ hip: [0, 35.4], curl: -1, hn: [8, 36, 10], w: 132, ha: -8, hyaw: 60, ff: [-7.6, 0, 0] })], [5, P({ hip: [0.2, 35.2], hn: [8.2, 36.2, 10], w: 133, ha: 2, hyaw: 54, ff: [-7.6, 0, 0] })], [5, P({ hip: [0, 35], hn: [8, 35.8, 10], w: 131, ff: [-8.4, 1.8, 12] })], [6, P({ hip: [0, 35.3] })]] },
  turn: { keys: () => [[4, P({ hip: [0, 34.4], yaw: 92, hyaw: 92, yawP: 74, hn: [2, 35, 15], w: 158, wz: 16, fn: [3.4, 0, 0], ff: [-3.4, 0, 0] })], [4, P({ hip: [0, 34.8], yaw: 66, hyaw: 62, hn: [6, 35.4, 12], w: 142, fn: [6.4, 0, 0], ff: [-6, 0, 0] })]] },
};
export const NAMES = Object.keys(CLIPS);
// how far behind their places the free ends of the briars are, key by key: a light spring drawn after his shoulders
function lag(keys, go, loop) {
  const D = [], out = []; let w = 0; keys.forEach(([, p], i) => { w += go[i]; const a = (p.lean + (p.curl || 0) * 0.6) * rad; D.push([w + (p.hip[0] + Math.sin(a) * 15) * K, -(p.hip[1] + Math.cos(a) * 15) * K]); });
  let s = D[0].slice(), v = [0, 0], base = 0; for (let r = 0; r < (loop ? 4 : 1); r++) { keys.forEach(([d], i) => { const from = i ? D[i - 1] : loop && r ? [D[D.length - 1][0] - w, D[D.length - 1][1]] : D[0], n = Math.min(d, 40), at = Math.max(1, Math.ceil(n * 0.6)); for (let t = 1; t <= n; t++) { const u = Math.min(1, t / 3), T = [0, 1].map((q) => from[q] + (D[i][q] - from[q]) * u + (q ? 0 : base)); for (const q of [0, 1]) { v[q] = v[q] * 0.8 + (T[q] - s[q]) * 0.075; s[q] += v[q]; } if (t === at) out[i] = [0, 1].map((q) => clamp(s[q] - T[q], -5, 5)); } }); base += w; }
  return out;
}
let made = null;
const cooked = () => { if (made) return made; const src = {};
  for (const [name, c] of Object.entries(CLIPS)) { const keys = c.raw ? c.raw() : c.keys(), go = keys.map((q, i) => (q[2] && q[2].go) || (c.go && c.go[i]) || 0), L = lag(keys, go, c.loop); let w = 0;
    src[name] = { loop: !!c.loop, go, X: keys.map((q) => q[2] || {}), frames: keys.map(([d, p, x = {}], i) => { w += go[i] / K; const q = { ...p, bs: L[i] }; if (!c.raw && !c.rel && w) { q.fn = [p.fn[0] - w, p.fn[1], p.fn[2]]; q.ff = [p.ff[0] - w, p.ff[1], p.ff[2]]; } return f(d, q, { adv: (c.loop ? go[(i + 1) % go.length] : go[i + 1] || 0) / K, ...(x.sw ? { sw: x.sw } : {}), ...(x.live || x.drag ? { hit: true } : {}), pt: 'tip' }); }) }; }
  made = REEVE.kindOf(() => src).anims();
  for (const a of Object.values(made)) (a.X || []).forEach((x, i) => { const q = a.frames[i]; if (x.sm) q.p = { ...q.p, smear: x.sm(a.frames, i) }; if (x.fx) q.p = { ...q.p, fx: [x.fx] }; });
  for (const [i, up, fwd] of [[2, 3, 1], [3, 7, 4], [4, 7, 6], [5, 3, 4], [6, 0, 1]]) { const q = made.dodge.frames[i], g = REEVE.solve({ ...q.p, air: 0 }), set = {}; for (const c of [KILT, CAPE1]) { const cape = c === CAPE1; set[c.id] = hang([{ g, d: 40, adv: 0 }], false, c)[0].map((T) => T.map(([x, y, z], k, A) => { const t = k / (A.length - 1); return [x + fwd * (cape ? 5.4 : 1) * Math.pow(t, 1.6), y - up * (cape ? 1.6 : 1) * t * t, cape ? z - 8 * t : z]; })); } q.p = { ...q.p, cloth: set }; }   // the spring: his cloth is laid key by key, so that it lifts a hand's breadth and falls, and never over his belt
  for (const q of made.death.frames) { if (q.p.lie) q.p = { ...q.p, cloth: { cape: q.p.cloth.cape } }; if (q.p.floorW) { const [x, h, a, z] = q.p.floorW; q.p = { ...q.p, floorW: [x, h - 11, a, z] }; } } return made; };   // (a hand's breadth of the blade is in the earth)
// where a blade finds him: his trunk and helm (never the antlers), as he stands in the picture
function bodyOf(g, p) { const h = g.at(32.4, 0, 0), m = g.at(20, 0, 0), x0 = Math.min(g.hip[0], m[0]) - 13, x1 = Math.max(g.hip[0], m[0]) + 13, up = p.air ? -Math.min(p.fn[1], p.ff[1]) * K : 0, y0 = Math.min(h[1], g.hip[1] - 20 * K); return [x0, y0, x1 - x0, up - y0].map(Math.round); }
// where his blade bites: boxes along it, at the last of its way to this key and at the key
function biteOf(a, b, along) { const out = []; for (const t of [0.88, 1]) { const q = { ...b }; for (const k of ['hip', 'hn']) q[k] = b[k].map((v, i) => lerp(a[k][i], v, t)); for (const k of ['w', 'wz', 'lean', 'curl', 'yaw']) q[k] = lerp(a[k] || 0, b[k] || 0, t); const g = REEVE.solve(q), H = g.armN.hand; for (const s of along) { const c = [H[0] + g.U[0] * s * K, H[1] + g.U[1] * s * K], r = Math.abs(g.U[0]) * 5.6 * K + 3, u = Math.abs(g.U[1]) * 5.6 * K + 4.4; out.push([c[0] - r, c[1] - u, r * 2, u * 2].map(Math.round)); } } return out; }
// and the hook's, when it is hauled along the ground: low, from where it was to where it is
function hookOf(a, b) { const T = [a, b].map((p) => { const g = REEVE.solve(p), H = g.armN.hand; return H[0] + g.U[0] * 50 * K; }), x0 = Math.max(40, Math.min(...T) - 13), x1 = Math.max(...T) - 2; return [[Math.round(x0), -15, Math.round(x1 - x0), 15]]; }
export function clipOf(name) {
  const A = cooked(), a = A[name], X = a.X || [], fr = a.frames, out = { frames: [], dur: fr.map((q) => q.dur), loop: !!a.loop, adv: a.go || fr.map(() => 0), body: [], ev: {}, cue: {}, strikes: {} };
  fr.forEach((q, i) => { out.frames.push(REEVE.figure(q.p, {})); const g = REEVE.solve(q.p), x = X[i] || {}; out.body.push(bodyOf(g, q.p)); if (x.ev) out.ev[i] = x.ev; if (x.cue) out.cue[i] = [q.pt[0] - 2, Math.min(q.pt[1], -6) - 2, 4, 4, x.cue]; if (x.live) out.strikes[i] = biteOf(fr[i - 1].p, q.p, name === 'rake' ? [21, 29.6, 38.2, 46.6] : [14, 24.6, 35.2, 45.8]); if (x.drag) out.strikes[i] = hookOf(fr[i - 1].p, q.p); });
  for (const k of ['ev', 'cue', 'strikes']) if (!Object.keys(out[k]).length) delete out[k]; return out;
}
export const cookedClips = () => cooked(), ALL = () => Object.keys(cooked());
export function bakeKind() { const clips = {}; for (const n of ALL()) clips[n] = clipOf(n); return { clips }; }
