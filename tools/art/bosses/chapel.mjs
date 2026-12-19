// The Hollow Abbess: the boss of the Chapel (src/bosses/chapel.js), atlas boss_chapel.
// The last abbess of the castle's chapel, who would not leave it: a black habit with NO ONE in it, two and a half
// times Straker's height, floating a hand's breadth off the nave floor. Nothing in her is rigid but what is carried:
// a porcelain mask with its eyes shut in a starched wimple, long porcelain hands that float in the mouths of empty
// sleeves, and a gilt crozier (an iron spike for a foot, banded haft, a cloth tied under an eight-sided knop, a crook
// in a volute with crockets and the castle's bell hung in its eye). Everything else is cloth and hangs as cloth does:
// the great skirt in organ-pipe folds to a hem worn to tatters (the violet dark inside shows through them, and the
// whole mouth of it when she is overhead), the scapular with its gold-thread border and the bell worked on it, the
// shoulder cape, the cincture and its beads, the bell sleeves, the long veil down her back. Each of those is hung from
// the skeleton and given its own lag by the pose, so that her weight is in the cloth: it trails, billows, wrings round
// on itself and settles a beat after she does.
// At half her life the mask cracks and falls, and in the wimple there is only a violet dark with a bronze bell tolling
// in it: every pose is painted masked, and what the hollow changes (the dark, the bell at its swing) is a small frame
// beside it (<frame>k) laid over the same picture. Built part by part in each part's own snapped frame with the forge
// (tools/art/bosses/_forge.mjs): forms modelled from their silhouettes, lit from the one light, master ramps only.
import { Img, clamp, lerp, Atlas, hash } from '../px.mjs';
import { Frame, ribbon, dir, add, sub, len, ikp, LIGHT } from '../rig.mjs';
import { ENV as E, BOSSES_1 as B1, BOSSES_3 as B3, PHOBOS as PH } from '../palette.mjs';
import { lit, addStill, angled, contact, INK } from './_kit1.mjs';
import { joint, lathe, sculpt, inlay, trim, along, engrave, haft, grip, smear, arc, rim, despeckle, audit, flattest, angOf, step, tone, ON, hole } from './_forge.mjs';

const HB = B1.habit, WM = B1.wimple, PC = B1.porcelain, HL = B1.hollow, GD = E.gold, BZ = E.bronze, FL = E.flame, IR = E.iron, WD = E.wood;
const HX = [...HB, WM[1]];                 // the wool: the habit's ramp with the moon on its crests
const ROPE = [WM[0], WM[1], WM[2], WM[3]];
const D = { SK: 66, T: 50, UA: 25, FA: 22, LO: 64, KNOP: 88 };
const TAU = Math.PI * 2;

// ---------------------------------------------------------------- skeleton
// pose (frame space: x forward, y down, the origin under the hem at rest):
//   hip [x, y] the waist; lean, curl (the upper spine's own bend), nod; tk (the trunk's length, 1: it caves in as she dies)
//   the cloth: hem [dx, dy] (where the hem's middle is, off plumb under the waist: its lag), flare (how far it billows),
//     tilt (the front hem lower than the back), rip (the ripple running round the hem), twist (the folds wound round
//     her), len (the skirt's length, 1), under (0..1: how far up into the skirt one sees), veil [dx, dy] (its tip off
//     where it hangs), sl / slu (the sleeves' bags blown along / up), scap, ros (the scapular's and the beads' swing)
//   hN / hF the hands (haN / haF their own angles, gN / gF their shapes), cr the crozier: { a, g (how far up it the near
//     hand holds), two (the far hand on it too, how far up), o (lying free at a point), back (behind her), clip (a row
//     it is cut off at: the floor it stands in) }
//   mask: 0 whole, 1 cracked, 2 gone (the hollow, the bell swung to `bell` degrees, cord `cord`), 3 empty and dark
function solve(p) {
  const tk = p.tk ?? 1, hip = [Math.round(p.hip[0]), Math.round(p.hip[1])], u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0));
  const m = add(hip, u1, D.T * 0.5 * tk), neck = add(m, u2, D.T * 0.5 * tk), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u * tk), f1, v) : add(add(m, u2, (u - D.T / 2) * tk), f2, v));
  const arm = (sh, t, b) => { const r = ikp(sh, t, D.UA, D.FA, b); return { sh, el: r.mid, hand: r.end }; };
  const headA = 180 - p.lean - (p.curl || 0) - (p.nod || 0), hq = add(neck, u2, 1), cr = p.cr;
  const armN = arm(at(D.T - 8, -1), p.hN, p.bN ?? 1);
  let st = null, hF = p.hF;
  if (cr) { const o = cr.o || add(armN.hand, dir(cr.a), -(cr.g || 0)); st = { o, a: cr.a }; if (cr.two != null) hF = add(o, dir(cr.a), cr.two); }
  const armF = arm(at(D.T - 8, -9), hF, p.bF ?? 1);
  return { hip, mid: m, neck, u1, u2, f1, f2, at, headA, hq, armN, armF, st, tk };
}

// ---------------------------------------------------------------- the skirt
// A bell of wool hung from the waist, with nothing in it. (u, v): u round it from the back (0) to the front (1), v
// down it from the waist (0) to the hem (1). Its folds, its tatters and everything worked on it live in (u, v), so
// they ride the cloth as the pose moves it and never swim.
const TAT = [[0.035, 0.022, 5], [0.11, 0.026, 10], [0.2, 0.02, 4], [0.285, 0.03, 13], [0.375, 0.02, 6], [0.465, 0.026, 11], [0.565, 0.02, 5], [0.655, 0.03, 14], [0.755, 0.02, 7], [0.845, 0.026, 10], [0.935, 0.02, 6]];
const RAG = [[0.155, 0.022, 8], [0.52, 0.024, 11], [0.71, 0.02, 6], [0.895, 0.02, 7]];
function skirtGeo(W, p) {
  const Ls = D.SK * (p.len ?? 1), hem = p.hem || [0, 0], fl = p.flare || 0, rip = p.rip || 0, tilt = p.tilt || 0, und = p.under || 0, tw = p.twist || 0, cup = p.cup || 0, Hy = W[1] + Ls + hem[1];
  const pw = (v) => Math.pow(clamp(v, 0, 1.5), 0.78), cx = (v) => W[0] + hem[0] * Math.pow(clamp(v, 0, 1.5), 1.7) - 2 * v;
  const wb = (v) => 15 + (30 + fl * 1.15) * pw(v), wf = (v) => 14 + (26 + fl * 0.9) * pw(v);
  const phi = (u, v) => 6.5 * (u + 0.03 * Math.sin(u * 9.4 + 1.3) + 0.018 * Math.sin(u * 23 + 0.5)) + (0.22 + tw) * v + 0.04 * Math.sin(rip);
  const hy = (u) => Hy + tilt * (u - 0.5) * 2 + Math.sin(u * Math.PI) * (2.5 - und * 13) - cup * (1 - Math.sin(u * Math.PI)) * 12 + Math.sin(u * 9.4 + rip) * 2.2 + Math.cos(TAU * phi(u, 1)) * 1.4;
  const uv = (x, y) => { let v = (y + 0.5 - W[1]) / (Hy - W[1]), u = 0; for (let it = 0; it < 2; it++) { const xl = cx(v) - wb(v), xr = cx(v) + wf(v); u = (x + 0.5 - xl) / (xr - xl); v = (y + 0.5 - W[1]) / (hy(clamp(u)) - W[1]); } return [u, v]; };
  const pt = (u, v) => { const xl = cx(v) - wb(v), xr = cx(v) + wf(v); return [xl + u * (xr - xl), W[1] + v * (hy(u) - W[1])]; };
  // how far the cloth's edge is below (+) or above (-) the hem line at u: the tatters torn out of it, the rags left hanging
  const edge = (u) => { let n = 0, r = 0; for (const [u0, hw, d] of TAT) { const k = 1 - Math.abs(u - u0) / hw; if (k > 0) n = Math.max(n, d * k); } RAG.forEach(([u0, hw, d], i) => { const k = 1 - Math.abs(u - u0) / hw; if (k > 0) r = Math.max(r, (d + Math.sin(rip + i * 1.9) * 3) * Math.min(1, k * 2.4)); }); return r - n * Math.min(1, Ls / 40); };
  return { W, Hy, Ls, cx, wb, wf, phi, hy, uv, pt, edge, rip, und, x0: Math.floor(W[0] - 72 - fl * 1.4 - Math.abs(hem[0])), x1: Math.ceil(W[0] + 66 + fl * 1.2 + Math.abs(hem[0])), y1: Math.ceil(Hy + 26 + Math.abs(tilt)) };
}
// the far side of the hem, seen through the tatters; the whole mouth of the skirt when she is overhead
function inner(L, G, p) {
  const xl = G.cx(1) - G.wb(1) + 2, xr = G.cx(1) + G.wf(1) - 2, und = G.und, open = und > 0.08;
  for (let x = Math.floor(xl); x <= xr; x++) { const u = (x + 0.5 - xl) / (xr - xl); if (u < 0 || u > 1) continue;
    const top = G.hy(u) - 12, rimY = G.Hy + Math.sin(u * Math.PI) * und * 14 - 3, far = open ? Math.max(0, -G.edge(1 - u) * 0.5) : 0, bot = rimY + (open ? 6 - far : 0);
    for (let y = Math.floor(top); y <= bot; y++) { const d = (y - top) / (rimY - top || 1), fold = Math.cos(TAU * (G.phi(u, 1) + 0.5)) > 0.1;
      if (open && y > rimY) { L.px(x, y, HB[y > rimY + 1 ? (fold ? 2 : 1) : 4]); continue; }               // the far hem's own edge, lit along its lip
      if (open) L.px(x, y, HL[d > 0.86 ? (fold ? 3 : 2) : d > 0.6 ? (fold ? 2 : 1) : d > 0.36 ? (fold ? 1 : 0) : 0]);
      else L.px(x, y, HL[clamp((d > 0.82 ? 2 : d > 0.5 ? 1 : 0) + (fold ? 1 : 0) + (p.glow ? 1 : 0), 0, 4)]); } }
}
function skirt(L, G, p) {
  const m = new Img(L.w, L.h), W = G.W, tw = p.twist || 0;
  for (let y = Math.floor(W[1]) - 1; y <= G.y1; y++) for (let x = G.x0; x <= G.x1; x++) {
    const [u, v] = G.uv(x, y); if (u < 0 || u > 1 || v < -0.02) continue; const hyu = G.hy(u), span = hyu - W[1]; if (v > 1 + G.edge(u) / span) continue;
    const ph = TAU * G.phi(u, v), h = Math.cos(ph), s = Math.sin(ph), k = 0.35 + 0.65 * clamp(v);
    let val = 0.38 + (-Math.cos(Math.PI * u) * 0.48 + Math.sin(Math.PI * u) * 0.62) * 0.26 + (h * 0.25 + s * 0.2) * k;
    if (h < -0.72) val -= 0.12;                                    // the bottom of a fold: no light gets in
    if (v < 0.1) val -= 0.09 * (1 - v / 0.1);                     // under the cincture
    if (v > 1 - 3 / span) val -= 0.07;                            // the hem's own thickness, turned under
    if (u < 0.045) val += 0.13;                                   // the moon comes round the back of her
    if (tw) val += Math.sin(ph * 0.5 + v * 5) * 0.05 * Math.abs(tw);
    L.px(x, y, tone(HX, val)); m.px(x, y, ON);
  }
  return m;
}

// ---------------------------------------------------------------- cloth that trails: the veil, the crozier's cloth
// a strip of cloth along a path (frame pixels), ws wide at each point: two folds down its length, the far edge turned
// to show its lining, the end torn in clusters
function strip(L, pts, ws, R, o = {}) {
  let tot = 0; for (let i = 0; i + 1 < pts.length; i++) tot += len(sub(pts[i + 1], pts[i]));
  ribbon(L, pts, ws, (s, u, x, y, nx, ny) => {
    const t = u / tot; if (o.rag && t > 1 - o.rag * (0.35 + 0.65 * hash(Math.floor((s + 1) * 2.6), o.seed || 0, 5))) return 0;
    if (o.lining && s * (o.side ?? 1) > 0.5 + (1 - t) * 0.9) return o.lining[s * (o.side ?? 1) > 0.7 + (1 - t) * 0.9 ? 2 : 3];
    const w = Math.sin((s * (o.folds ?? 1.15) + (o.phase ?? 0.2) + t * 0.5) * Math.PI);
    return tone(R, (o.base ?? 0.36) + w * (o.depth ?? 0.26) + (nx * LIGHT[0] + ny * LIGHT[1]) * s * 0.3 - t * 0.06);
  }, { flat: true });
}
// a smooth path through control points (Catmull-Rom), n points a span
function curve(P, n = 6) {
  const out = [], q = [P[0], ...P, P[P.length - 1]];
  for (let i = 1; i + 2 < q.length; i++) for (let k = 0; k < n; k++) { const t = k / n, a = q[i - 1], b = q[i], c = q[i + 1], d = q[i + 2], f = (j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t); out.push([f(0), f(1)]); }
  out.push(P[P.length - 1]); return out;
}
function veil(L, g, p) {
  const v = p.veil || [0, 0], a = g.J.at(13, -13), b = g.at(D.T - 9, -19), c = add(g.at(4, -23), [v[0] * 0.45, v[1] * 0.3]), d = add(c, [-9 + v[0] * 0.55, 40 + v[1] * 0.7]);
  strip(L, curve([a, b, c, d]), curve([[11], [15], [18], [13]].map((w) => [w[0], 0])).map((q) => q[0]), HX, { lining: HL, side: 1, rag: 0.12, seed: 3, base: 0.44, folds: 1.7, depth: 0.34 });
}

// ---------------------------------------------------------------- the trunk and what hangs on it
// the castle's bell, worked in gold thread (and cast in gilt for the crozier's eye)
const BELL = (() => { const g = ['..33..', '.3443.', '.3454.', '.3454.', '334543', '345554', '333333', '..23..'], im = new Img(6, 8); g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') im.px(x, y, GD[+ch]); })); return im; })();
const CROSS = (() => { const g = ['.45.', '.34.', '4554', '3443', '.34.', '.34.', '.23.'], im = new Img(4, 7); g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') im.px(x, y, GD[+ch]); })); return im; })();
function bodice(L, g) {
  const T = D.T, m = sculpt(L, [g.at(-2, -15.5), g.at(-2, 14.5), g.at(14, 15), g.at(T - 10, 17), g.at(T + 2, 12), g.at(T + 4, 0), g.at(T + 2, -12), g.at(T - 10, -17.5), g.at(14, -16)], HX, { bevel: 6, base: 0.34, contrast: 0.42 });
  for (const v of [-9, -2, 8]) engrave(L, [g.at(2, v), g.at(T - 14, v * 1.15)], HX, m, { dark: 1, light: 4 });
}
// the cincture: a rope round the waist, knotted at the side, its two ends hanging with a knot in each; the beads
function cincture(L, g, G, p) {
  const sw = p.ros || 0;
  L.poly([g.at(2.4, -16), g.at(2.4, 15), g.at(-2.4, 15.5), g.at(-2.4, -16.5)], (x, y) => ROPE[((x + y * 2) >> 1) % 3 === 0 ? 1 : y & 1 ? 2 : 3]);
  // the beads: a loop from the rope at her side, a decade of them, and the cross
  const a = g.at(-2, -7), b = g.at(-2, 1), lo = [(a[0] + b[0]) / 2 + sw * 1.3, a[1] + 25], P = curve([a, [a[0] - 3 + sw * 0.6, a[1] + 14], lo, [b[0] + 2 + sw * 0.6, b[1] + 13], b], 5);
  along(P, 4.2).forEach((q, i) => { const x = Math.round(q[0]), y = Math.round(q[1]), big = i % 4 === 2; L.rect(x, y, 2, 2, big ? GD[2] : WD[3]); L.px(x, y, big ? GD[4] : WD[5]); });
  const cx = Math.round(lo[0] + sw * 0.5), cy = Math.round(lo[1]) + 2; L.rect(cx, cy, 2, 5, WD[3]); L.px(cx, cy, WD[5]); L.blit(CROSS, cx - 1, cy + 5);
  // the knot and the two ends
  const k = g.at(0, 5.5), kx = Math.round(k[0]), ky = Math.round(k[1]);
  for (const [dx, ln, ph] of [[-1, 21, 0], [3, 28, 1]]) { const P2 = curve([[kx + dx, ky + 2], [kx + dx * 1.6 + sw * 0.5, ky + ln * 0.5], [kx + dx * 2 + sw, ky + ln]], 6); for (const q of along(P2, 1)) { const x = Math.round(q[0]), y = Math.round(q[1]); L.rect(x, y, 2, 1, ROPE[((y + ph) >> 1) & 1 ? 1 : 2]); } const e = P2[P2.length - 1]; L.rect(Math.round(e[0]) - 1, Math.round(e[1]), 4, 3, ROPE[2]); L.rect(Math.round(e[0]) - 1, Math.round(e[1]), 3, 1, ROPE[3]); L.rect(Math.round(e[0]), Math.round(e[1]) + 3, 2, 3, ROPE[1]); }
  L.rect(kx - 2, ky - 3, 6, 6, ROPE[2]); L.rect(kx - 1, ky - 3, 4, 2, ROPE[3]); L.rect(kx - 2, ky + 2, 6, 1, ROPE[0]);
  void G;
}
// the scapular: the long panel down her front, over the cincture, edged in gold thread, the bell worked near its end
function scapular(L, g, G, p) {
  const T = D.T, sw = p.scap || 0, v1 = 0.76, k = (v) => sw * v * v;
  const lf = [g.at(T - 16, 2.5), g.at(8, 2.5), g.at(0, 2.6)], rt = [g.at(T - 16, 16), g.at(8, 15.4), g.at(0, 14.8)];
  for (const v of [0.12, 0.3, 0.5, 0.66, v1]) { const a = G.pt(0.585, v), b = G.pt(0.865, v); lf.push([a[0] + k(v), a[1]]); rt.push([b[0] + k(v), b[1]]); }
  const end = [(lf[lf.length - 1][0] + rt[rt.length - 1][0]) / 2, lf[lf.length - 1][1] + 4];
  const m = sculpt(L, [...lf, end, ...rt.slice().reverse()], HX, { bevel: 2.4, base: 0.47, contrast: 0.36, fn: (x, y, val) => val + (Math.sin(y * 0.21 + x * 0.1) > 0.72 ? -0.1 : 0) });
  trim(L, m, [GD[2]], { w: 1, inset: 1.6, only: (x, y) => y % 5 < 3 });
  const c = [(lf[6][0] + rt[6][0]) / 2, lf[6][1] + 2]; inlay(L, m, (t) => t.blit(BELL, Math.round(c[0]) - 3, Math.round(c[1])));
  for (const d of [-4, 0, 4]) { const x = Math.round(end[0] + d), y = Math.round(end[1]) + (d ? -2 : 0); if (m.a(x, y - 1) || m.a(x, y - 2) || m.a(x, y - 3)) { L.rect(x, y, 2, 3, GD[2]); L.px(x, y, GD[3]); } }
}
// the shoulder cape, and the gold thread along its edge
function cape(L, g) {
  const T = D.T, P = [g.at(T + 3, -14), g.at(T, -20), g.at(T - 11, -23), g.at(T - 23, -21.5), g.at(T - 27, -13), g.at(T - 25, -2), g.at(T - 26.5, 9), g.at(T - 23, 19.5), g.at(T - 12, 21.5), g.at(T - 2, 18), g.at(T + 3, 10)];
  const m = sculpt(L, P, HX, { bevel: 7, base: 0.5, contrast: 0.5, dome: 0.16 });
  for (const [v0, v1] of [[-10, -15], [-2, -3], [7, 10], [13, 17]]) engrave(L, [g.at(T - 3, v0), g.at(T - 22, v1)], HX, m, { dark: 1, light: 5 });
  trim(L, m, [HB[3], HB[4], HB[5], WM[1]], { w: 1.4, inset: 0.6, base: 0.62, only: (x, y) => { const q = sub([x, y], g.at(T - 12, 0)); return q[0] * g.u2[0] + q[1] * g.u2[1] < -4; } });
  trim(L, m, [GD[2]], { w: 1, inset: 3, only: (x, y) => { const q = sub([x, y], g.at(T - 12, 0)); return q[0] * g.u2[0] + q[1] * g.u2[1] < -7 && ((x + y) >> 1) % 3 < 2; } });
}
// the guimpe: the starched white bib under her chin, pleated, and the pectoral cross on its chain
function guimpe(L, g) {
  const T = D.T, m = sculpt(L, [g.at(T + 3, -3), g.at(T + 4, 11), g.at(T - 4, 16), g.at(T - 14, 17), g.at(T - 20, 12), g.at(T - 21, 4), g.at(T - 16, -3), g.at(T - 6, -6)], WM, { bevel: 3, base: 0.62, contrast: 0.5, dome: 0.1 });
  for (const v of [0, 5, 10, 14]) engrave(L, [g.at(T, v * 0.7 + 1), g.at(T - 19, v)], WM, m, { dark: 1, lip: false });
  const c = g.at(T - 13, 8), cx = Math.round(c[0]), cy = Math.round(c[1]); for (const q of [g.at(T + 1, 1), g.at(T + 1, 11)]) L.line(Math.round(q[0]), Math.round(q[1]), cx + 1, cy, GD[2]);
  L.blit(CROSS, cx, cy);
}

// ---------------------------------------------------------------- the head
// the bell that hangs where a face was: bronze, a loop, a waist, a flared lip, its clapper
function bell(L, top, a, cord = 3) {
  const J = joint(add(top, dir(a), cord), a, 5), c0 = J.at(-cord, 0); L.line(Math.round(c0[0]), Math.round(c0[1]), J.o[0], J.o[1], BZ[3]);
  const m = sculpt(L, J.pts(lathe([[0, 1.6], [1.6, 2.8], [4.4, 3.4], [7.2, 4.4], [9, 5.8], [10.4, 6]])), BZ, { bevel: 2, base: 0.62, contrast: 0.5, spec: true, specAt: 0.84 });
  engrave(L, [J.at(8.6, -6), J.at(8.6, 6)], BZ, m, { dark: 2, light: 6 });
  const cl = J.at(12, Math.sin(a * 0.2) * 1.5); L.rect(Math.round(cl[0]) - 1, Math.round(cl[1]) - 1, 3, 3, BZ[1]); L.px(Math.round(cl[0]) - 1, Math.round(cl[1]) - 1, BZ[5]);
}
const FACE = [[22, 8], [22.4, 13], [20, 16.6], [17.8, 16.8], [16.4, 15.6], [15, 16.4], [11.4, 20.4], [10.2, 19.6], [9.6, 17.6], [8.6, 18.2], [7.4, 17.4], [6.6, 18], [5.4, 16.8], [3.4, 17.2], [1.6, 15.4], [1.2, 11], [2.6, 6.4], [7, 3.6], [14, 2.8], [19.5, 4.2]];
const HS = 1.12;   // the head is a little over life: a mask to be seen across the nave
// the head in two parts: back (the wimple) and front (the mask or the hollow, then the veil over the crown)
function headParts(g, p) {
  const J = g.J, ks = (p.hood ?? 1) * HS, S = (l) => J.pts(l.map(([s, t]) => [s * ks, t * HS])), at = (s, t) => J.at(s * ks, t * HS), px = (s, t) => { const c = at(s, t); return [Math.round(c[0]), Math.round(c[1])]; };
  const wimple = (L) => {
    const wm = sculpt(L, S([[24.6, 14.8], [26.6, 8], [25.4, 1.5], [18, -3.5], [8, -5], [0, -4.5], [-5, -1], [-6, 8], [-4, 15], [0, 17], [3, 17.6], [21, 17]]), WM, { bevel: 3, base: 0.64, contrast: 0.5 });
    engrave(L, [at(23.4, 3), at(24.2, 9), at(23, 15)], WM, wm, { dark: 1, lip: false });                              // the brow band's hem
    engrave(L, [at(16, -2.6), at(7, -1.4), at(-2, 3)], WM, wm, { dark: 1, lip: false }); engrave(L, [at(0, 4.6), at(-4.5, 11)], WM, wm, { dark: 1, lip: false }); engrave(L, [at(-1.4, 9.6), at(-4.4, 14)], WM, wm, { dark: 1, lip: false });
  };
  const face = (L) => {
    if (p.mask === 2 || p.mask === 3) {
      // the hollow: a violet dark going back into nothing, and the bell hanging in it
      const gl = p.mask === 2 && p.glow ? 0.16 : 0;
      sculpt(L, S(FACE.map(([s, t]) => [s, Math.min(t, 16.6)])), HL, { bevel: 4.5, contrast: 0, fn: (x, y, v, d) => (p.mask === 3 ? 0.16 - d * 0.03 : 0.62 + gl - d * 0.105) });
      if (p.mask === 2) bell(L, at(20, 10.6), p.bell || 0, p.cord ?? 2);
      return;
    }
    // the mask: a calm porcelain face, its eyes shut, a little paint on the lips and the cheek, a gilt edge
    const mk = sculpt(L, S(FACE), PC, { bevel: 3.4, base: 0.78, contrast: 0.4, dome: 0.12 });
    trim(L, mk, [GD[3]], { w: 1, inset: 0, only: (x, y) => { const [sx, tx] = J.st(x, y); return tx / HS < 6.4 || sx / ks > 21.2; } });
    engrave(L, [at(19.6, 9.4), at(20.2, 12.6), at(19.2, 15.8)], PC, mk, { dark: 2, lip: false });                    // the brow
    engrave(L, [at(16.8, 9.8), at(15.6, 11.2), at(15.6, 13), at(16.6, 14.6)], PC, mk, { dark: 1, lip: false });      // the shut lid
    { const [x, y] = px(14.6, 10.2); L.rect(x, y, 2, 1, PC[2]); }                                                    // the lashes
    engrave(L, [at(14.8, 15.6), at(12.2, 17.4)], PC, mk, { dark: 2, lip: false });                                    // the side of the nose
    { const [x, y] = px(10.8, 18.2); L.rect(x - 1, y, 2, 1, PC[1]); }                                                 // the nostril
    { const [x, y] = px(7.4, 16.8); L.rect(x - 1, y - 1, 3, 2, E.carpet[3]); L.rect(x - 2, y, 2, 1, E.carpet[2]); }   // the painted lips
    { const [x, y] = px(11.4, 11.4); L.rect(x - 1, y - 1, 3, 2, B3.bloom[4]); }                                       // the cheek
    { const [x, y] = px(18.4, 13); L.rect(x - 1, y - 1, 2, 2, PC[4]); }
    engrave(L, [at(4.6, 8.6), at(2.8, 12.8)], PC, mk, { dark: 2, lip: false });                                       // under the jaw
    if (p.mask === 1) { for (const q of [[[22, 9], [18.6, 10.6], [17, 9], [13, 12], [9.6, 11], [5.6, 13]], [[18.6, 10.6], [17.6, 14], [15.4, 16]], [[13, 12], [11.6, 15.4]]]) engrave(L, q.map(([s2, t]) => at(s2, t)), HL, mk, { dark: 3, lip: false }); const [x, y] = px(3.6, 14); L.rect(x - 1, y - 1, 3, 3, HL[2]); }
  };
  // the veil over all of it: the crown, the back of the head, its edge round the wimple
  const hood = (L) => {
    const hd = sculpt(L, S([[-8, -13], [0, -17.5], [12, -20], [23, -19], [30.5, -14.6], [34.4, -6], [34.6, 4], [32, 11], [28, 15.6], [25.4, 15.4], [27, 8.4], [25.8, 1.4], [19.6, -3.4], [10, -5.8], [2, -6], [-6, -3.6]]), HX, { bevel: 5, base: 0.44, contrast: 0.52, dome: 0.12 });
    for (const q of [[[32, -7], [24, -14.6], [11, -17]], [[29, 2], [30.5, -5], [26, -11]], [[15, -9], [5, -10.5], [-5, -8.6]]]) engrave(L, q.map(([s2, t]) => at(s2, t)), HX, hd, { dark: 1, light: 5 });
    trim(L, hd, [HB[3], HB[4], HB[5], WM[1]], { w: 1.2, inset: 0, base: 0.62, only: (x, y) => { const [s2, t] = J.st(x, y); return t / HS > -4.4 && s2 / ks < 28; } });
  };
  return { wimple, face, hood };
}

// ---------------------------------------------------------------- the sleeves and the hands
// a porcelain hand, long and thin. grip: closed on the staff (frame W, at s); open: the fingers together; spread:
// splayed; palm: turned up to hold a flame; pray: flat, the fingers up
function hand(L, q, a, far, shape = 'open', W = null, s = 0) {
  const b = far ? -0.1 : 0, o = (bevel, base, x = {}) => ({ bevel, base: base + b, contrast: 0.44, ...x });
  if (shape === 'grip' && W) {
    const m = sculpt(L, W.pts([[s - 5, -4.6], [s + 5, -5], [s + 5.6, 3.6], [s + 2, 5.2], [s - 4.6, 4.6]]), PC, o(1.8, 0.7));
    for (const d of [-2.4, 0.2, 2.8]) engrave(L, [W.at(s + d, -5), W.at(s + d - 0.4, 1.6)], PC, m, { dark: 1, lip: false });
    engrave(L, [W.at(s - 4.4, 2.2), W.at(s + 5, 2.4)], PC, m, { dark: 2, light: 4 });
    return;
  }
  const J = joint(q, a, 6), m = sculpt(L, J.pts([[-2, -3], [3, -4], [8, -3.8], [9, 3.2], [4, 4], [-2, 3]]), PC, o(1.8, 0.72));
  const fan = shape === 'spread' ? [-34, -13, 7, 27] : shape === 'palm' ? [-22, -12, -4, 6] : shape === 'bless' ? [-3, 2, 70, 80] : [-7, -2, 3, 9], ln = shape === 'spread' ? [9, 11, 11, 9] : shape === 'bless' ? [10, 10.5, 4.5, 4] : [8.5, 10.5, 10, 8];
  fan.forEach((fa, i) => { const F = J.sub(8, -3 + i * 2, fa, 6); sculpt(L, F.pts([[-1, -1.3], [ln[i] - 2, -1.2], [ln[i], 0], [ln[i] - 2, 1.2], [-1, 1.3]]), PC, o(0.9, 0.72 - i * 0.05)); });
  const T = J.sub(2.4, 3.4, shape === 'spread' ? 62 : shape === 'palm' ? 50 : 30, 6); sculpt(L, T.pts([[-1, -1.5], [5.5, -1.3], [7.5, 0], [5.5, 1.3], [-1, 1.5]]), PC, o(0.9, 0.62));
  engrave(L, [J.at(1, 2), J.at(7, 1.4)], PC, m, { dark: 2, lip: false });
}
// an empty sleeve: the upper sleeve, the forearm widening to its mouth, the bag of it hanging (lag, lift: blown along
// and up), the white lining at the mouth, and the dark inside
function sleeve(L, a, far, lag = 0, lift = 0) {
  const b = far ? -0.13 : 0, Ju = joint(a.sh, angOf(a.sh, a.el), 4), Jf = joint(a.el, angOf(a.el, a.hand), 4), UA = len(sub(a.el, a.sh)), FA = len(sub(a.hand, a.el)), dn = 1 - 2 * lift;
  const w0 = add(a.el, [0, 3]), w1 = add(a.hand, Jf.u, -1), mdl = [(w0[0] + w1[0]) / 2, (w0[1] + w1[1]) / 2];
  const bag = sculpt(L, [w0, w1, add(w1, [lag, 23 * dn]), add(mdl, [lag * 0.7, 16 * dn]), add(w0, [lag * 0.3, 8 * dn])], HX, { bevel: 4, base: 0.32 + b, contrast: 0.4, fn: (x, y, v) => v + (Math.sin((x - w0[0]) * 0.5 + (y - w0[1]) * 0.16) > 0.5 ? 0.09 : -0.02) });
  trim(L, bag, ROPE, { w: 1.2, inset: 0, base: far ? 0.3 : 0.52, only: (x, y) => (y - w1[1]) * dn > 6 + Math.abs(x - w1[0]) * 0.25 });
  const fold = (J, n) => (x, y, v) => { const [sx, tx] = J.st(x, y); return v + (Math.sin(sx * 0.52 + tx * 0.2 + n) > 0.62 ? -0.11 : Math.sin(sx * 0.52 + tx * 0.2 + n) < -0.7 ? 0.07 : 0); };
  sculpt(L, Ju.pts(lathe([[-3, 7], [UA * 0.5, 7.8], [UA + 3, 7.4]])), HX, { bevel: 5, base: 0.42 + b, contrast: 0.5, fn: (x, y, v) => fold(Ju, 0.6)(x, y, v) - (Ju.st(x, y)[0] < 9 ? 0.1 : 0) });
  sculpt(L, (M) => M.ellipse(a.el[0], a.el[1], 7.6, 7.6, ON), HX, { bevel: 5, base: 0.46 + b, contrast: 0.5 });
  sculpt(L, Jf.pts(lathe([[-2, 7.4], [FA * 0.5, 8.8], [FA - 1, 10.6]])), HX, { bevel: 5, base: 0.48 + b, contrast: 0.5, fn: fold(Jf, 2.1) });
  // the mouth: a white lining round a violet dark
  L.poly(Jf.pts([[FA - 3, -10.6], [FA + 1.4, -9.6], [FA + 2.4, 0], [FA + 1.4, 9.6], [FA - 3, 10.6]]), (x, y) => { const [s, t] = Jf.st(x, y), e = ((s - FA + 2) / 4.4) ** 2 + (t / 10.6) ** 2, e2 = ((s - FA + 1.2) / 2.8) ** 2 + (t / 8.6) ** 2; if (e > 1) return 0; return e2 <= 1 ? HL[t * Jf.n[1] > 3 ? 1 : 2] : WM[far ? 1 : t * Jf.n[1] < -2 ? 3 : 2]; });
}

// ---------------------------------------------------------------- the crozier
// a tube along a path, shaded round: gilt with a hard glint
const tube = (L, pts, ws, R) => ribbon(L, pts, ws, (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); return v > 0.86 ? R[R.length - 1] : tone(R, v * 0.86 + 0.08); });
// J: the staff's frame at the hand, s up it. The spike, the banded haft, the bound grip and its cloth, the knop, the
// crook in its volute with crockets along its back, the bell hung in its eye. o.lag: how far the cloth and the bell trail
function crozier(L, o, a, opt = {}) {
  const J = joint(o, a, 2), K = D.KNOP, lag = opt.lag || 0;
  // the iron foot
  L.poly(J.pts([[-D.LO, 0], [-D.LO + 12, -2.4], [-D.LO + 12, 2.4]]), (x, y) => { const [, t] = J.st(x, y); return IR[t * (J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1]) > 0 ? 5 : 3]; });
  sculpt(L, J.pts([[-D.LO + 11, -3.4], [-D.LO + 15, -3.4], [-D.LO + 15, 3.4], [-D.LO + 11, 3.4]]), IR, { bevel: 1.2, base: 0.6, spec: true });
  haft(L, J, -D.LO + 15, -7, 2.3, GD, { bands: [-34, -20], bandW: 1.6 });
  grip(L, J, -7, 9, 2.6, [WM[0], WM[1], WM[2], WM[3]], { wire: GD, pitch: 4 });
  haft(L, J, 9, K - 5, 2.3, GD, { bands: [12, 34, 56, 78], bandW: 1.6 });
  // the cloth tied under the knop
  { const c = J.at(K - 9, 0), dn = [c[0] - lag * 0.8 + 3, c[1] + 15]; strip(L, curve([c, [c[0] + 3 - lag * 0.3, c[1] + 7], dn], 5), [6, 7, 7, 7, 6, 6, 5, 5, 4, 4, 3], WM, { base: 0.66, folds: 0.9, rag: 0.2, seed: 7 }); }
  sculpt(L, J.pts([[K - 10, -3.6], [K - 7, -3.6], [K - 7, 3.6], [K - 10, 3.6]]), GD, { bevel: 1.2, base: 0.56, spec: true });
  // the crook
  const R0 = 12.5, N = 40, c = [K + 9 + R0 * 0.72, R0 - 1], pts = [], ws = [], th = (i) => -0.55 * Math.PI + (i / N) * 3.25 * Math.PI, rr = (i) => lerp(R0, 3.2, (i / N) ** 0.86);
  for (let i = 0; i <= N; i++) { const r = rr(i); pts.push(J.at(c[0] - Math.cos(th(i)) * r * 0.2 + Math.sin(th(i)) * r, c[1] - Math.cos(th(i)) * r)); ws.push(lerp(5.4, 2.6, (i / N) ** 0.7)); }
  tube(L, [J.at(K + 4, 0), J.at(K + 9, 0.2), ...pts], [5.4, 5.4, ...ws], GD);
  // crockets: leaves along the outer edge of the first turn
  for (const i of [3, 7, 11, 15, 19]) { const q = pts[i], n = sub(q, J.at(c[0], c[1])), l = len(n) || 1, x = Math.round(q[0] + (n[0] / l) * 3.4), y = Math.round(q[1] + (n[1] / l) * 3.4); L.rect(x - 1, y - 1, 3, 3, GD[3]); L.rect(x - 1, y - 1, 2, 2, GD[5]); L.px(x + 1, y + 1, GD[1]); }
  { const e = pts[N], x = Math.round(e[0]), y = Math.round(e[1]); L.rect(x - 2, y - 2, 4, 4, GD[3]); L.rect(x - 1, y - 1, 2, 2, E.glassR[3]); L.px(x - 1, y - 1, E.glassR[4]); }
  // the knop: eight-sided, a stone in each face
  const kn = sculpt(L, J.pts(lathe([[K - 6, 2.6], [K - 4, 5.6], [K, 6.8], [K + 3, 5.6], [K + 5, 2.8]])), GD, { bevel: 2, base: 0.56, contrast: 0.5, spec: true });
  engrave(L, [J.at(K - 0.5, -7), J.at(K - 0.5, 7)], GD, kn, { dark: 1, light: 5 });
  for (const t of [-3, 1.6]) { const q = J.at(K - 3, t); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, E.glassR[2]); L.px(Math.round(q[0]), Math.round(q[1]), E.glassR[4]); }
  // the castle's bell in the eye of the crook
  { const q = J.at(c[0] + 1, c[1] + 0.5), x = Math.round(q[0] - lag * 0.25) - 3, y = Math.round(q[1]) - 3; L.blit(BELL, x, y); }
  return J;
}

// ---------------------------------------------------------------- fire
// a votive flame standing on a point: a teardrop in hard bands, k its flicker
function votive(L, c, k = 0, sz = 1) {
  const h = (11 + [0, 2, -1, 1][k & 3]) * sz, w = 4.2 * sz, lean = [0, 1, -1, 0.5][k & 3], x0 = Math.round(c[0]), y0 = Math.round(c[1]);
  for (let y = -Math.ceil(h); y <= 2; y++) for (let x = -Math.ceil(w) - 3; x <= Math.ceil(w) + 3; x++) { const t = -y / h, ww = t < 0 ? w * 0.8 * (1 + y * 0.3) : w * Math.sqrt(Math.max(0, 1 - t)) * (0.55 + 0.45 * Math.min(1, t * 4 + 0.3)), dx = x + 0.5 - lean * t * t * 3; if (ww <= 0 || Math.abs(dx) > ww) continue; const e = Math.abs(dx) / ww; L.px(x0 + x, y0 + y, t > 0.72 ? FL[e > 0.5 ? 1 : 2] : e > 0.72 ? FL[1] : e > 0.42 ? FL[2] : t < 0.34 && e < 0.26 ? FL[5] : FL[t < 0.5 ? 4 : 3]); }
}
// a votive flame in flight along rig angle a: a bright head and a tail streaming back from it, in hard bands
function flying(L, a, c) {
  const J = joint(c, a, 0);
  L.poly(J.pts([[6, 0], [5, 3], [1.4, 4.8], [-4, 3.6], [-10, 1.8], [-15, 0], [-10, -1.8], [-4, -3.6], [1.4, -4.8], [5, -3]]), (x, y) => { const [sx, tx] = J.st(x, y), d = Math.hypot(sx - 1.4, tx * 1.1) / 5; return sx < -8 ? FL[Math.abs(tx) < 0.8 ? 2 : 1] : d > 0.9 ? FL[1] : d > 0.62 ? FL[2] : d > 0.36 ? FL[3] : d > 0.18 ? FL[4] : FL[5]; });
}
// the habit alight: flames along the hem and up the back of it, k the flicker
function fire(L, G, k, amt = 1) {
  const x0 = Math.ceil(G.cx(1) - G.wb(1)) + 1, x1 = Math.floor(G.cx(1) + G.wf(1)) - 1;
  for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), y0 = Math.round(G.hy(u)) + 4;
    const H = (8 + 11 * Math.abs(Math.sin(u * 15 + k * 1.9)) + 8 * Math.abs(Math.sin(u * 37 - k * 2.7 + 1))) * amt * (0.7 + 0.5 * Math.sin(u * Math.PI));
    for (let j = 0; j < H; j++) { const t = j / H; L.px(x, y0 - j, t > 0.8 ? FL[1] : t > 0.54 ? FL[2] : t > 0.26 ? FL[3] : FL[4]); } }
  [[0.1, 0.6, 1.5], [0.3, 0.46, 1.9], [0.55, 0.68, 1.4], [0.78, 0.5, 1.7], [0.93, 0.76, 1.2]].forEach(([u, v, sz], i) => { if (amt < 1 && i % 2) return; const q = G.pt(u, v); votive(L, q, (k + i) & 3, sz * amt * (0.8 + 0.3 * Math.sin(k * 2 + i))); });
  for (let i = 0; i < 6; i++) { const q = G.pt(hash(i, k, 3) * 0.9 + 0.05, 0.2 + hash(i, k, 8) * 0.4), x = Math.round(q[0]), y = Math.round(q[1] - 18 - hash(i, k, 5) * 34); L.rect(x, y, 2, 2, FL[3]); L.px(x, y - 1, FL[4]); L.px(x + 1, y + 2, FL[2]); }
}
// smoke off the smothered cloth: grey puffs in clusters
function smoke(L, G, k) { for (let i = 0; i < 6; i++) { const q = G.pt(0.1 + i * 0.16, 0.9), x = Math.round(q[0] + Math.sin(i * 2.3 + k) * 4), y = Math.round(q[1] - 10 - k * 12 - hash(i, 2, 4) * 20), r = 3 + ((i + k) % 3); L.ellipse(x, y, r, r - 1, HB[4]); L.ellipse(x - 1, y - 1, r - 1.6, r - 2.2, HB[5]); } }

// ---------------------------------------------------------------- the whole figure
// no lone pixels in the cloth: one that matches none of its eight neighbours takes the tone of the cloth beside it
const SOFT = new Set([...HX, ...WM, ...PC, ...HL]);
function tidy(img) {
  for (let pass = 0; pass < 2; pass++) { const src = Img.from(img);
    for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = src.get(x, y); if (!SOFT.has(c) || c === PC[1]) continue; let same = 0; for (let j = -1; j <= 1 && !same; j++) for (let i = -1; i <= 1; i++) if ((i || j) && src.get(x + i, y + j) === c) { same = 1; break; }
      if (same) continue; const q = [src.get(x - 1, y), src.get(x, y - 1), src.get(x + 1, y), src.get(x, y + 1)].find((n) => SOFT.has(n)); if (q) img.px(x, y, q); } }
}
const SM = PH.smear;
export function drawAbbess(p) {
  const Fr = new Frame(400, 330, 190, 276), g0 = solve(p), T = (q) => Fr.P(q), sep = HB[0];
  const TA = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) });
  const g = { ...g0, hip: T(g0.hip), neck: T(g0.neck), at: (u, v) => T(g0.at(u, v)), armN: TA(g0.armN), armF: TA(g0.armF), J: joint(T(g0.hq), g0.headA, 4) };
  const G = skirtGeo(g.hip, p), cr = p.cr, st = g0.st && { o: T(g0.st.o), a: g0.st.a }, W = st && joint(st.o, st.a, 2);
  const staff = (L) => { crozier(L, st.o, st.a, { lag: p.crLag ?? -(p.sl || 0) }); if (cr.clip != null) { const row = Fr.oy + cr.clip; for (let y = row; y < L.h; y++) for (let x = 0; x < L.w; x++) L.d[y * L.w + x] = 0; } };
  const gN = p.gN || (cr && !cr.o ? 'grip' : 'open'), gF = p.gF || (cr && cr.two != null ? 'grip' : 'open');
  const armPart = (a, far, shape, s) => (L) => { sleeve(L, a, far, p.sl || 0, p.slu || 0); if (p.hands !== false) { const fa = angOf(a.el, a.hand); hand(L, add(a.hand, dir(fa), shape === 'grip' ? 0 : 3), (far ? p.haF : p.haN) ?? fa, far, shape, W, s); } };
  if (p.smearB) Fr.part((L) => smear(L, p.smearB.map(T), p.smearW || 9, SM, { side: p.smearSide ?? 1 }));
  if (cr && cr.back) Fr.part(staff, { sep: INK });
  Fr.part((L) => veil(L, g, p), { sep });
  Fr.part(armPart(g.armF, true, gF, cr ? cr.two ?? 0 : 0), { sep });
  Fr.part((L) => { inner(L, G, p); skirt(L, G, p); }, { sep });
  Fr.part((L) => { bodice(L, g); cincture(L, g, G, p); }, { sep });
  Fr.part((L) => scapular(L, g, G, p), { sep, sepAll: true });
  Fr.part((L) => cape(L, g), { sep, sepAll: true });
  Fr.part((L) => guimpe(L, g), { sep, sepAll: true });
  { const H = headParts(g, p); Fr.part(H.wimple, { sep, sepAll: true }); Fr.part(H.face, { sep: p.mask >= 2 ? WM[0] : PC[0] }); Fr.part(H.hood, { sep }); }
  if (p.fire != null) Fr.part((L) => fire(L, G, p.fire, p.fireK ?? 1));
  if (p.smoke != null) Fr.part((L) => smoke(L, G, p.smoke));
  if (cr && !cr.back) Fr.part(staff, { sep: INK });
  Fr.part(armPart(g.armN, false, gN, cr ? cr.g || 0 : 0), { sep });
  if (p.flame) Fr.part((L) => { const fa = angOf(g.armF.el, g.armF.hand), q = add(add(g.armF.hand, dir(fa), 8), [0, -5]); votive(L, q, p.flame, 0.6 + 0.3 * Math.min(3, p.flame)); });
  if (p.floor != null) for (let y = Fr.oy + p.floor + 1; y < Fr.img.h; y++) for (let x = 0; x < Fr.img.w; x++) Fr.img.d[y * Fr.img.w + x] = 0;
  rim(Fr.img, { up: 1, peak: true, cap: 1, keep: (c) => FL.includes(c) || HL.includes(c) || GD.includes(c) || PC.includes(c) });
  despeckle(Fr.img, { keep: (c) => c === PC[1] || c === GD[5] || c === GD[4] || FL.includes(c) }); tidy(Fr.img);
  if (process.env.AUDIT) { const im = Fr.img, cnt = {}; for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) { const c = im.get(x, y); if (!(c >>> 24)) continue; let same = 0; for (let j = -1; j <= 1 && !same; j++) for (let i = -1; i <= 1; i++) if ((i || j) && im.get(x + i, y + j) === c) { same = 1; break; } if (!same) { const nm = [['HB', HB], ['WM', WM], ['PC', PC], ['HL', HL], ['GD', GD], ['BZ', BZ], ['WD', WD], ['IR', IR], ['FL', FL]].find(([, R]) => R.includes(c)); cnt[nm ? nm[0] : 'other'] = (cnt[nm ? nm[0] : 'other'] || 0) + 1; } } console.log(audit(im), flattest(im), cnt); }
  if (p.smear) { const L = Fr.layer(); smear(L, p.smear.map(T), p.smearW || 9, SM, { side: p.smearSide ?? 1 }); Fr.img.blit(L, 0, 0); }
  Fr.finish();
  const S = g0.st ? { o: g0.st.o, u: dir(g0.st.a) } : null, mx = (q) => (p.mir ? [-q[0], q[1]] : q), sp = (s, t = 0) => (S ? [S.o[0] + S.u[0] * s - S.u[1] * t, S.o[1] + S.u[1] * s + S.u[0] * t] : [0, 0]);
  const hc = add(g0.hq, dir(g0.headA), 13);
  return { img: p.mir ? Fr.img.flipX() : Fr.img, ox: p.mir ? Fr.w - Fr.ox : Fr.ox, oy: Fr.oy, pts: { hand: mx(g0.armN.hand), hand2: mx(g0.armF.hand), foot: mx(sp(-D.LO)), crook: mx(sp(D.KNOP + 18, 11)), head: mx(hc), waist: mx(g0.hip) } };
}

// ---------------------------------------------------------------- what is left of her: the habit in a heap
// k = 0 still settling (the cloth holds some air) .. 1 flat. The crozier lies across it; the hands are gone.
function drawHeap(k) {
  const Fr = new Frame(400, 330, 190, 276), T = (q) => Fr.P(q), sep = HB[0], hk = 2 - 0.55 * k, Y = (y) => y * hk;
  Fr.part((L) => strip(L, curve([T([-12, Y(-12)]), T([-34, Y(-9)]), T([-56, -3]), T([-70, -2])], 5), [12, 12, 11, 11, 10, 10, 9, 9, 8, 8, 7, 7, 6, 6, 5, 5], HX, { lining: HL, side: -1, rag: 0.1, seed: 3, base: 0.4, folds: 1.2 }));
  Fr.part((L) => {   // the skirt, pooled
    const m = sculpt(L, [[-46, 1], [-42, Y(-7)], [-30, Y(-13)], [-14, Y(-17)], [2, Y(-19)], [16, Y(-17)], [30, Y(-12)], [42, Y(-6)], [50, 1]].map(T), HX, { bevel: 7, base: 0.42, contrast: 0.5, dome: 0.1, fn: (x, y, v) => v + Math.sin((x - Fr.ox) * 0.42 + (y - Fr.oy) * 0.5) * 0.12 });
    for (const [x0, x1] of [[-34, -40], [-18, -26], [-4, -8], [10, 14], [24, 32], [36, 44]]) engrave(L, [T([x0, Y(-13)]), T([(x0 + x1) / 2 + 2, Y(-6)]), T([x1, 0])], HX, m, { dark: 1, light: 5 });
  }, { sep });
  Fr.part((L) => {   // an empty sleeve thrown out in front, its mouth open on nothing
    const a = { sh: T([20, Y(-10)]), el: T([40, Y(-6)]), hand: T([60, -5]) }; sleeve(L, a, false, 0, 0);
  }, { sep });
  Fr.part((L) => {   // the cape, fallen over it, and the scapular's end with the bell on it
    const m = sculpt(L, [[-24, Y(-13)], [-18, Y(-22)], [-4, Y(-26)], [10, Y(-23)], [18, Y(-15)], [8, Y(-11)], [-10, Y(-10)]].map(T), HX, { bevel: 5, base: 0.5, contrast: 0.5, dome: 0.12 });
    trim(L, m, [GD[2]], { w: 1, inset: 2.4, only: (x, y) => ((x + y) >> 1) % 3 < 2 && y > Fr.oy + Y(-17) });
    const sc = sculpt(L, [[14, Y(-14)], [30, Y(-9)], [44, -3], [40, 1], [24, Y(-3)], [10, Y(-8)]].map(T), HX, { bevel: 2, base: 0.5, contrast: 0.36 });
    trim(L, sc, [GD[2]], { w: 1, inset: 1.4, only: (x) => x % 5 < 3 });
  }, { sep, sepAll: true });
  Fr.part((L) => {   // the wimple and the guimpe, crumpled white on top; the rope; the beads
    const m = sculpt(L, [[-8, Y(-24)], [-2, Y(-31)], [8, Y(-32)], [15, Y(-27)], [13, Y(-21)], [3, Y(-19)], [-5, Y(-20)]].map(T), WM, { bevel: 3, base: 0.62, contrast: 0.5 });
    engrave(L, [T([-5, Y(-23)]), T([-1, Y(-28)]), T([4, Y(-30.5)])], WM, m, { dark: 1, lip: false });
    { const c = T([8, Y(-26)]); sculpt(L, (M) => M.ellipse(c[0], c[1], 5, 3.4 * hk * 0.7, ON), HL, { bevel: 2, contrast: 0, fn: (x, y, v, d) => 0.5 - d * 0.16 }); }   // the opening where the mask was, on nothing
    for (const q of along(curve([T([-30, Y(-10)]), T([-22, Y(-5)]), T([-10, -3]), T([-2, -1])], 5), 1)) L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, ROPE[(Math.round(q[0]) >> 1) & 1 ? 1 : 2]);
    along(curve([T([-40, -2]), T([-50, 0]), T([-58, -1])], 4), 4).forEach((q, i) => { L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, WD[3]); L.px(Math.round(q[0]), Math.round(q[1]), WD[5]); void i; });
  }, { sep, sepAll: true });
  Fr.part((L) => crozier(L, T([22, -4 - (1 - k) * 3]), 90 + (1 - k) * 5, { lag: 0, flat: true }), { sep: INK });
  for (let y = Fr.oy + 2; y < Fr.img.h; y++) for (let x = 0; x < Fr.img.w; x++) Fr.img.d[y * Fr.img.w + x] = 0;
  rim(Fr.img, { up: 1, peak: true, cap: 1, keep: (c) => HL.includes(c) || GD.includes(c) }); despeckle(Fr.img, { keep: (c) => c === GD[5] || c === GD[4] });
  Fr.finish();
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: { hand: [20, -8], hand2: [0, -8], foot: [-42, -4], crook: [130, -8], head: [4, -24], waist: [0, -8] } };
}

// ---------------------------------------------------------------- props: the mask as it falls, the bell out of the hood
function maskProp(L, a, c) {
  const J = joint(c, a, 0), S = (l) => J.pts(l.map(([s, t]) => [(s - 11.5) * HS, (t - 11) * HS]));
  const mk = sculpt(L, S(FACE), PC, { bevel: 3.4, base: 0.78, contrast: 0.4, dome: 0.12 }), at = (s, t) => J.at((s - 11.5) * HS, (t - 11) * HS);
  engrave(L, [at(19.6, 9.4), at(20.2, 12.6), at(19.2, 15.8)], PC, mk, { dark: 2, lip: false }); engrave(L, [at(16.8, 9.8), at(15.6, 11.2), at(15.6, 13), at(16.6, 14.6)], PC, mk, { dark: 1, lip: false });
  for (const q of [[[22, 9], [18.6, 10.6], [17, 9], [13, 12], [9.6, 11], [5.6, 13]], [[18.6, 10.6], [17.6, 14], [15.4, 16]]]) engrave(L, q.map(([s2, t]) => at(s2, t)), HL, mk, { dark: 3, lip: false });
  { const q = at(7.4, 16.8), x = Math.round(q[0]), y = Math.round(q[1]); L.rect(x - 1, y - 1, 3, 2, E.carpet[3]); }
}
function glass(L, a, c, i) {
  const J = joint(c, a, 0), R = [E.glass, E.glassR, E.glassG, E.glass][i % 4], m = sculpt(L, J.pts([[-10, -2], [-3, -4.4], [10, -1.4], [9, 2.2], [-5, 4]]), R, { bevel: 1.6, base: 0.62, contrast: 0.5, spec: true });
  trim(L, m, [IR[2], IR[3], IR[4]], { w: 1, inset: 0, base: 0.5, only: (x, y) => J.st(x, y)[1] > 0.5 });
}
function mote(L, c, k) {
  const r = k ? 3 : 4, x0 = Math.round(c[0]), y0 = Math.round(c[1]);
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.abs(x) + Math.abs(y); if (d > r || (d === r && x && y)) continue; L.px(x0 + x, y0 + y, d < 1 ? FL[5] : d < 2 ? HL[5] : d < r ? HL[4] : HL[3]); }
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const BASE = { hip: [0, -66], lean: 3, curl: 4, nod: 6, hem: [0, 0], flare: 0, tilt: 0, rip: 0, veil: [0, 0], sl: 0, scap: 0, ros: 0, hN: [33, -80], hF: [30, -98], cr: { a: 176, two: 17 }, mask: 0 };
export const pose = (o) => ({ ...BASE, ...o });
// the cloth a beat behind her: v how fast she goes forward (it trails), w how fast she falls (it streams up)
const lag = (v = 0, w = 0) => ({ hem: [Math.round(-v * 9), Math.round(-w * 7)], tilt: v * 3, flare: Math.abs(v) * 1.5 + Math.max(0, w) * 7, veil: [Math.round(-v * 13), Math.round(-w * 30)], sl: Math.round(-v * 6), slu: clamp(w * 0.5, 0, 1), scap: -v * 3, ros: -v * 5 });
const K = (v, w, o = {}) => pose({ ...lag(v, w), ...o });
const RIP = (i, n = 6) => +(((i % n) / n) * TAU).toFixed(3);
// the path the crook swept between two poses of the staff, turning the way `way` says (-1: the angle falls)
const crookOf = (st, s = D.KNOP + 22, t = 7) => { const u = dir(st.a); return [st.o[0] + u[0] * s - u[1] * t, st.o[1] + u[1] * s + u[0] * t]; };
function swept(pA, pB, way = -1, n = 10) {
  const A = solve(pA).st, B = solve(pB).st; let a1 = B.a; if (way < 0) while (a1 > A.a) a1 -= 360; else while (a1 < A.a) a1 += 360;
  return Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return crookOf({ o: [lerp(A.o[0], B.o[0], t), lerp(A.o[1], B.o[1], t)], a: lerp(A.a, a1, t) }); });
}
export function anims() {
  const A = {};
  // ---- at prayer over the altar: the hands together, the crozier in the crook of her arm, the head bowed
  const PR = (i) => K(0, 0, { nod: 22, curl: 8, hN: [19, -96], hF: [21, -98], gN: 'pray', gF: 'pray', haN: 174, haF: 174, cr: { a: 188, o: [9, -72] }, rip: RIP(i, 4), hip: [0, -66 - (i === 2 ? 1 : 0)] });
  A.pray = { loop: true, own: 1, frames: [0, 1, 2, 3].map((i) => f(14, PR(i))) };
  A.wake = { loop: false, own: 1, frames: [f(16, PR(0)), f(10, K(-0.4, 0, { nod: 8, hN: [31, -86], cr: { a: 180 }, hF: [22, -98], gF: 'open', haF: 160, rip: RIP(1, 4) })), f(12, K(-0.8, 0.2, { hip: [-1, -68], lean: -4, nod: -6, hN: [33, -84], rip: RIP(2, 4) })), f(10, K(0.2, 0, { rip: RIP(3, 4) }))] };
  // ---- at rest: she rides the air, the hem and the veil a beat behind her
  const BOB = [0, 0, -1, -2, -2, -1], HEM = [0, 1, 1, 0, -1, -1], VL = [0, 2, 4, 2, -2, -4];
  A.hover = { loop: true, frames: BOB.map((b, i) => f(9, K(0, 0, { hip: [0, -66 + b], hN: [33, -80 + BOB[(i + 5) % 6]], hem: [HEM[(i + 4) % 6], HEM[i]], veil: [VL[i], HEM[i]], crLag: VL[(i + 5) % 6] * 0.6, sl: HEM[(i + 5) % 6], nod: i === 3 || i === 4 ? 10 : 6, rip: RIP(i), ros: VL[i] * 0.4, scap: -VL[i] * 0.3 }))) };
  A.drift = { loop: true, frames: [0, 1, 2, 3].map((i) => f(8, K(1, 0, { hip: [2, -66 + [0, -1, -1, 0][i]], lean: 11, hN: [38, -78 + [0, 0, -1, -1][i]], rip: RIP(i, 4), veil: [-13 + [0, -3, -1, 2][i], [0, -3, -4, -1][i]], hem: [-9 + [0, -1, 0, 1][i], [0, -1, 0, 1][i]] }))) };
  // ---- the sweep: the crozier heaved up over her shoulder in both hands and held (the tell), then brought over and
  // down so that the crook skims the floor before her
  const hold = K(-0.7, 0, { hip: [-5, -70], lean: -12, curl: -8, nod: -6, hN: [-8, -146], cr: { a: 226, g: 10, two: -22 }, flare: 2 });
  A.sweepUp = { loop: false, frames: [f(7, K(-0.2, 0, { hip: [-1, -67], lean: -2, hN: [24, -106], cr: { a: 190, g: 4, two: -22 } })), f(7, K(-0.5, 0.1, { hip: [-3, -69], lean: -7, curl: -4, nod: -2, hN: [8, -132], cr: { a: 208, g: 8, two: -22 } })), f(8, hold)] };
  A.sweepHold = { loop: true, frames: [f(5, hold), f(5, { ...hold, hip: [-6, -70], hem: [8, 0], veil: [10, 1] })] };
  const sw0 = K(1.3, 0, { hip: [6, -62], lean: 20, curl: 8, nod: 4, hN: [46, -94], cr: { a: 108, g: 10, two: -26 } }), sw1 = K(1.7, 0, { hip: [10, -56], lean: 32, curl: 10, nod: 8, hN: [54, -58], cr: { a: 58, g: 10, two: -26 } });
  A.sweep = { loop: false, extra: { active: [1] }, frames: [
    f(4, { ...sw0, smear: swept(hold, sw0), smearSide: -1, smearW: 15 }), f(4, { ...sw1, smear: swept(sw0, sw1), smearSide: -1, smearW: 13 }),
    f(7, K(-1.2, 0, { hip: [11, -54], lean: 36, curl: 12, nod: 12, hN: [54, -56], cr: { a: 55, g: 10, two: -26 }, flare: 4 })),
    f(8, K(-0.5, 0, { hip: [5, -62], lean: 16, curl: 6, hN: [44, -74], cr: { a: 96, g: 6, two: -22 } })),
    f(6, K(0.3, 0, { hip: [0, -67], lean: 1 }))] };
  // ---- the wring: the crozier drawn back level across her (the tell), then the empty habit winds round on itself
  // and the crook goes flat round the whole of her at a standing man's chest, front and back
  const wind = K(0, 0, { hip: [-5, -64], lean: -5, curl: -4, nod: 0, hN: [2, -64], cr: { a: 274, g: 0, two: 24 }, twist: 0.8, hem: [5, 0], veil: [12, 0] });
  A.wringUp = { loop: false, frames: [f(7, K(0.3, 0, { hip: [-2, -66], lean: 0, hN: [18, -72], cr: { a: 236, g: 4, two: 24 }, twist: 0.25 })), f(7, K(0.2, 0, { hip: [-4, -65], lean: -3, hN: [6, -66], cr: { a: 262, g: 0, two: 24 }, twist: 0.5 })), f(8, wind)] };
  A.wringHold = { loop: true, frames: [f(5, wind), f(5, { ...wind, hip: [-6, -64], twist: 0.9, veil: [13, 1] })] };
  A.wring = { loop: false, extra: { active: [0, 1] }, frames: [
    f(4, K(1.5, 0, { hip: [6, -62], lean: 12, curl: 4, hN: [32, -64], cr: { a: 78, g: 0, two: -24 }, twist: 1.6, flare: 3, smear: [[-104, -50], [-40, -38], [40, -34], [130, -36]], smearSide: -1, smearW: 11 })),
    f(4, K(-1.2, 0, { mir: 1, hip: [4, -62], lean: 10, curl: 4, hN: [32, -64], cr: { a: 78, g: 0, two: -24 }, twist: 2.6, flare: 5, veil: [30, -8], smear: [[-126, -34], [-40, -28], [40, -30], [130, -36]], smearSide: -1, smearW: 11 })),
    f(6, K(0.8, 0, { hip: [2, -64], lean: 6, hN: [30, -70], cr: { a: 84, g: 0, two: -22 }, twist: 3, flare: -6, veil: [10, -4] })),
    f(8, K(-0.6, 0, { hip: [0, -66], lean: 0, hN: [33, -80], cr: { a: 150, g: 0, two: 16 }, twist: -0.8, flare: 10 })),
    f(7, K(0.2, 0, { twist: -0.2, flare: 3 }))] };
  // ---- the fan: a votive flame kindles in her raised palm (the tell), and she flings it open
  const one = { cr: { a: 182 } };
  A.fanUp = { loop: false, frames: [f(6, K(0, 0, { ...one, lean: 1, hN: [30, -80], hF: [22, -112], haF: 170, gF: 'palm', flame: 1 })), f(6, K(-0.4, 0, { hip: [-2, -67], lean: -5, nod: -8, hN: [28, -82], cr: { a: 184 }, hF: [14, -140], haF: 180, gF: 'palm', flame: 2 })), f(12, K(-0.6, 0, { hip: [-3, -68], lean: -8, curl: -2, nod: -12, hN: [27, -83], cr: { a: 186 }, hF: [10, -146], haF: 180, gF: 'palm', flame: 3, glow: 1 }))] };
  A.fan = { loop: false, extra: { throwAt: 1 }, frames: [
    f(3, K(1.3, 0, { hip: [5, -64], lean: 14, curl: 4, nod: 6, hN: [36, -76], cr: { a: 170 }, hF: [50, -104], haF: 100, gF: 'spread', flame: 3, smear: [[8, -152], [32, -140], [50, -116]], smearSide: -1, smearW: 7 })),
    f(5, K(-0.8, 0, { hip: [6, -63], lean: 16, curl: 4, hN: [38, -74], cr: { a: 168 }, hF: [54, -96], haF: 95, gF: 'spread' })),
    f(7, K(-0.3, 0, { hip: [2, -65], lean: 8, hN: [35, -78], cr: { a: 174 }, hF: [40, -86], gF: 'open' })),
    f(7, K(0.2, 0, {}))] };
  // ---- the plunge: the crozier turned spike-down in both hands; she rises, hangs over him (the tell), drops, and
  // the spike stands in the floor until she has wrenched it out
  const drv = (hy, x = {}) => ({ hN: [30, hy], cr: { a: 180, g: 58, two: 24, ...x } });
  A.rise = { loop: true, frames: [0, 1, 2].map((i) => f(6, K(0, -0.6, { ...drv(-112), len: 1.06, flare: -5, under: 0.5, rip: RIP(i, 3), veil: [[0, -2, 1][i], 18] }))) };
  A.hang = { loop: true, frames: [f(4, K(0, -0.2, { ...drv(-122), hip: [-1, -67], lean: -6, nod: 18, under: 0.7, glow: 1 })), f(4, K(0, -0.2, { ...drv(-123), hip: [-1, -68], lean: -6, nod: 18, under: 0.7, glow: 1, rip: 2 }))] };
  A.plunge = { loop: true, frames: [0, 1].map((i) => f(3, K(0, 1.6, { ...drv(-104), lean: 5, nod: 14, under: 0.9, cup: 1, slu: 1, rip: i * 2.4, veil: [-8 + i * 4, -100 + i * 6] }))) };
  const stuck = K(0, 0, { ...drv(-100, { clip: 3 }), hip: [0, -64], lean: 8, nod: 14, len: 0.97, flare: 3, veil: [-3, 5], floor: 2 });
  A.land = { loop: false, frames: [f(4, K(0, 0, { ...drv(-95, { clip: 3 }), hip: [0, -58], lean: 12, curl: 8, nod: 18, len: 0.9, flare: 16, veil: [-8, -44], sl: 0, slu: 0.5, floor: 2 })), f(5, K(0, 0, { ...drv(-98, { clip: 3 }), hip: [0, -61], lean: 10, curl: 6, nod: 16, len: 0.93, flare: 9, veil: [-10, 6], floor: 2 })), f(7, stuck)] };
  A.stuck = { loop: true, frames: [f(8, stuck), f(8, { ...stuck, ...drv(-102, { clip: 3 }), hip: [-1, -65], lean: 5, nod: 12 })] };
  A.pull = { loop: false, frames: [f(6, K(0, -0.5, { ...drv(-114, { clip: 3 }), hip: [-2, -68], lean: -6, curl: -4, nod: 0 })), f(6, K(0, 0.2, { hip: [0, -66], hN: [32, -92], cr: { a: 178, g: 26, two: 44 } })), f(8, K(0, 0, {}))] };
  // ---- struck: the hood snaps back and the cloth swings on past her
  A.flinch = { loop: false, frames: [f(4, K(-1.2, 0, { hip: [-3, -66], lean: -12, curl: -6, nod: -16, hN: [27, -88], cr: { a: 168, two: 17 } })), f(5, K(-0.6, 0, { hip: [-2, -66], lean: -6, nod: -6, hN: [30, -84], cr: { a: 172, two: 17 } })), f(5, K(0.4, 0, { lean: 4 }))] };
  // ---- alight: the wool burns from the hem; she thrashes, beating at it with her sleeves, then wrings it out
  A.burn = { loop: true, frames: [
    f(5, K(0.8, 0, { hip: [2, -60], lean: 20, curl: 8, nod: 18, len: 0.94, twist: 0.3, flare: 6, hN: [34, -66], cr: { a: 150 }, hF: [40, -44], gF: 'spread', haF: 40, fire: 0 })),
    f(5, K(-0.8, 0.2, { hip: [-2, -64], lean: -8, curl: -6, nod: -14, twist: -0.25, flare: 10, hN: [28, -84], cr: { a: 186 }, hF: [-24, -132], gF: 'spread', haF: 200, fire: 1 })),
    f(5, K(0.6, 0, { hip: [3, -59], lean: 16, curl: 10, nod: 14, len: 0.94, twist: 0.35, flare: 7, hN: [36, -62], cr: { a: 144 }, hF: [-16, -52], gF: 'spread', haF: 330, fire: 2 })),
    f(5, K(-0.4, 0.1, { hip: [0, -63], lean: -2, nod: -6, twist: -0.2, flare: 9, hN: [30, -80], cr: { a: 176 }, hF: [34, -56], gF: 'spread', haF: 60, fire: 3 }))] };
  A.smother = { loop: false, frames: [f(6, K(0, 0, { hip: [0, -62], lean: 10, nod: 16, twist: 0.9, flare: -7, hN: [24, -70], cr: { a: 172 }, hF: [14, -60], gF: 'open', fire: 0, fireK: 0.45, smoke: 0 })), f(8, K(0, 0, { hip: [0, -65], lean: 4, nod: 8, twist: 0.4, flare: -3, smoke: 1 })), f(8, K(0, 0, { twist: -0.12, flare: 3, smoke: 2 }))] };
  // ---- half her life: the mask cracks under her hand, and falls
  A.crack = { loop: false, own: 1, frames: [
    f(10, K(0.4, 0, { mask: 1, hip: [1, -64], lean: 12, curl: 8, nod: 20, hN: [31, -76], cr: { a: 172 }, hF: [34, -120], gF: 'open', haF: 200 })),
    f(8, K(-1.2, 0.2, { mask: 1, hip: [-3, -68], lean: -10, curl: -8, nod: -20, hN: [28, -98], cr: { a: 160 }, hF: [-44, -124], gF: 'spread', haF: 230 })),
    f(12, K(-0.8, 0.3, { mask: 2, glow: 1, bell: 30, hip: [-3, -68], lean: -10, curl: -8, nod: -20, hN: [28, -98], cr: { a: 160 }, hF: [-46, -126], gF: 'spread', haF: 230 })),
    f(10, K(0.5, 0, { mask: 2, glow: 1, bell: -22, flare: 5 })), f(10, K(0, 0, { mask: 2, glow: 1, bell: 10 }))] };
  // ---- the toll (hollow only): she bows until the bell swings clear of the hood (the tell: strike it then and the
  // note is spoiled), then throws herself open and it rings twice
  const H = { mask: 2, glow: 1 };
  const bow = (b, y = 0) => K(0.2, 0, { ...H, hip: [4, -54 + y], lean: 50, curl: 16, nod: 14, len: 0.86, flare: 6, hN: [2, -58], cr: { a: 232 }, hF: [-4, -72], gF: 'spread', haF: 250, bell: b, cord: 5 });
  A.tollUp = { loop: false, own: 1, frames: [f(8, K(0.6, 0, { ...H, hip: [2, -62], lean: 24, curl: 12, nod: 14, hN: [-10, -72], cr: { a: 208 }, hF: [-18, -78], gF: 'spread', haF: 240, bell: 12, cord: 4 })), f(8, bow(-20))] };
  A.tollHold = { loop: true, own: 1, frames: [f(5, bow(28)), f(5, bow(-28, -1))] };
  const open = (v, w, b, o = {}) => K(v, w, { ...H, hip: [0, -70], lean: -12, curl: -8, nod: -16, hN: [30, -124], cr: { a: 170 }, hF: [-52, -128], gF: 'spread', haF: 225, bell: b, cord: 3, ...o });
  A.toll = { loop: false, own: 1, extra: { ringAt: [1, 3] }, frames: [f(5, open(-1.4, 0.3, -40)), f(6, open(-0.6, 0.2, 38, { flare: 9 })), f(8, open(0.3, 0, -30, { hN: [29, -121], hF: [-50, -125] })), f(6, open(0.5, 0, 24, { flare: 4 })), f(10, K(0.2, 0, { ...H, bell: 10 }))] };
  // the note spoiled: she folds over the hood with both hands, and hangs there
  const dz = (b, y = 0) => K(0.5, 0, { ...H, hip: [5, -52 + y], lean: 54, curl: 18, nod: 24, len: 0.84, flare: 6, bell: b, cord: 5, hN: [24, -40], cr: { a: 118 }, hF: [70, -74], gF: 'open', haF: 60 });
  A.reel = { loop: false, own: 1, frames: [f(5, K(-1, 0, { ...H, hip: [4, -58], lean: 30, curl: 10, nod: -24, bell: 60, cord: 5, hN: [32, -62], cr: { a: 150 }, hF: [56, -72], gF: 'spread', haF: 80 })), f(9, dz(-50)), f(28, dz(30, 1)), f(10, K(0, 0, { ...H, hip: [2, -62], lean: 20, bell: -14 }))] };
  // ---- the end: the bell's cord parts, the dark in the hood goes out, and with nothing left to hold it up the habit
  // pours down empty on the floor, the crozier across it
  A.death = { loop: false, own: 1, frames: [
    f(10, K(-1.4, 0.3, { ...H, bell: 44, cord: 4, hip: [-3, -68], lean: -14, curl: -8, nod: -24, hN: [26, -112], gN: 'spread', haN: 150, cr: { a: 160, o: [32, -96] }, hF: [-46, -126], gF: 'spread', haF: 225 })),
    f(8, K(-0.6, 0, { mask: 3, hip: [-2, -66], lean: -6, nod: 20, tk: 0.92, hN: [20, -70], gN: 'open', hF: [-20, -64], gF: 'open', cr: { a: 140, o: [42, -84] } })),
    f(8, K(0, -0.3, { mask: 3, hood: 0.62, hands: false, hip: [0, -60], lean: 8, curl: 14, nod: 34, tk: 0.74, len: 0.92, flare: 5, hN: [14, -50], hF: [-14, -50], cr: { a: 118, o: [50, -60] }, floor: 1 })),
    f(8, K(0, -0.5, { mask: 3, hood: 0.46, hands: false, hip: [1, -46], lean: 14, curl: 20, nod: 44, tk: 0.5, len: 0.72, flare: 11, hN: [16, -30], hF: [-12, -30], cr: { a: 102, o: [52, -34] }, floor: 1 })),
    f(8, K(0, -0.6, { mask: 3, hood: 0.36, hands: false, hip: [2, -30], lean: 22, curl: 24, nod: 50, tk: 0.32, len: 0.48, flare: 17, hN: [18, -16], hF: [-10, -16], cr: { a: 94, o: [44, -14] }, floor: 1 })),
    f(10, { heap: 0 }), f(40, { heap: 1 })] };
  return A;
}

// every pose is painted masked; beside it goes only what the hollow changes (the dark in the wimple, the bell at its
// swing) as <frame>k, to be laid over it once the mask has fallen. Clips marked `own` name their own face.
export function bake() {
  const atlas = new Atlas(2048), A = anims(), meta = { kinds: { chapel: {} } }, seen = new Map(), preview = []; let n = 0;
  for (const [name, an] of Object.entries(A)) {
    const m = (meta.kinds.chapel[name] = { frames: [], dur: an.frames.map((q) => q.dur), loop: !!an.loop }), pts = {}; if (!an.own) m.k = 1;
    an.frames.forEach((fr, i) => {
      const key = JSON.stringify(fr.p) + (an.own ? 'o' : ''); let hit = seen.get(key);
      if (!hit) {
        const r = fr.p.heap != null ? drawHeap(fr.p.heap) : drawAbbess(fr.p), k = `ab_${n++}`; atlas.add(k, r.img, { ox: r.ox, oy: r.oy }); hit = { key: k, img: r.img, ox: r.ox, oy: r.oy, pts: r.pts };
        if (!an.own) { const c = drawAbbess({ ...fr.p, mask: 2, glow: 1, bell: fr.p.bell ?? [12, -10, -14, 9][i % 4] }), ov = new Img(r.img.w, r.img.h); for (let j = 0; j < ov.d.length; j++) if (c.img.d[j] !== r.img.d[j] && c.img.d[j] >>> 24) ov.d[j] = c.img.d[j]; atlas.add(k + 'k', ov, { ox: r.ox, oy: r.oy }); hit.hol = c.img; }
        seen.set(key, hit);
      }
      m.frames.push(hit.key); preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, anim: name, i }); if (hit.hol) preview.push({ img: hit.hol, ox: hit.ox, oy: hit.oy, anim: name + ' hollow', i });
      for (const [pn, q] of Object.entries(hit.pts)) (pts[pn] || (pts[pn] = new Array(an.frames.length).fill(0)))[i] = [Math.round(q[0]), Math.round(q[1])];
    });
    m.pt = pts; if (an.extra) Object.assign(m, an.extra);
  }
  const B = { atlas, meta, preview };
  angled(B, 'flame', 16, 34, (L, a, c) => flying(L, a, c));
  for (const k of [0, 1, 2]) { const F = new Frame(16, 22, 8, 18); F.part((L) => votive(L, F.P([0, 0]), k, 0.9)); F.finish({ selout: false }); addStill(B, 'votive_' + k, F.img, F.ox, F.oy, 'votive'); }
  for (const k of [0, 1]) { const F = new Frame(12, 12, 6, 6); F.part((L) => mote(L, F.P([0, 0]), k)); addStill(B, 'mote_' + k, F.img, F.ox, F.oy, 'mote'); }
  angled(B, 'glass', 4, 26, (L, a, c, i) => glass(L, a, c, i));
  angled(B, 'mask', 4, 36, (L, a, c) => maskProp(L, a + 90, c), { selout: true });
  angled(B, 'bell', 8, 30, (L, a, c) => bell(L, add(c, dir(a - 90), -7), a - 90, 0));
  return B;
}

if (process.argv[1] && process.argv[1].endsWith('chapel.mjs')) {
  const out = process.env.OUT || '/tmp/out/', only = process.argv[2];
  if (only === 'pose') { const r = drawAbbess(pose(JSON.parse(process.argv[3] || '{}'))); const b = r.img.bounds(); r.img.crop(b.x - 2, b.y - 2, b.w + 4, b.h + 4).save(out + 'pose.png', +(process.argv[4] || 4)); console.log(b, audit(r.img), flattest(r.img)); }
  else { const { preview } = bake(), fr = preview.filter((q) => !only || q.anim.startsWith(only));
    contact(fr, { cols: 6, cell: [300, 290], origin: [140, 250], title: 'THE HOLLOW ABBESS' }).save(out + 'boss_chapel' + (only ? '_' + only.replace(/\W/g, '') : '') + '.png', +(process.argv[3] || 2)); console.log(fr.length, 'frames'); }
}
