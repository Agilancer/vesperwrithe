// The Grey Wolf, made again on the werewolves' engine (../lycans/_beast.mjs). The same animal: slate-blue and shaggy, a pale muzzle
// and pale stripes on the cheek, an amber eye, big ears, carried low, a long brush with a pale tip. Now it has a wolf's bones: a deep
// narrow chest slung between the shoulder blades, a tucked belly, a back that coils and opens, long thin forelegs, the
// hock high off the ground, big paws, and a ruff the head comes out of.
import { V, C, clamp, lerp, hash, rad, frameOf, axes, ik3, crv, scaled, skinAt, ell, cone, Pic, rim, settle, ink, INK } from '../lycans/_beast.mjs';
import { planes } from '../lycans/lycan.mjs';
import { mix, pose, springs, clamp2 } from '../lycans/_anim.mjs';
import * as PAL from '../../../palette.mjs';
const { FOES_BEASTS: BE, ENV } = PAL;
// night, dusk, shadow, slate (the shaded coat), slate-blue (most of it), moonlit, the few brightest hairs
export const COAT = [BE.crow[0], BE.wolf[1], BE.crow[3], BE.crow[4], BE.crow[5], BE.feather[5], BE.feather[6]];
const PALE = [BE.crow[4], BE.feather[4], BE.feather[5], BE.wolf[6], BE.tusk[3]], STROKE = [BE.crow[4], BE.crow[4], BE.feather[5], BE.feather[5]], MAW = [BE.petal[0], BE.petal[1], BE.petal[3], BE.petal[4]], NOSE = [INK, BE.sting[0], BE.sting[2], BE.crow[4]];
const TOOTH = [BE.tusk[1], BE.tusk[2], BE.tusk[3]], EYE = BE.ember, CLAW = [BE.crow[0], BE.crow[1], BE.crow[2], BE.wolf[3]], CLAWF = [BE.crow[0], BE.crow[0], BE.crow[1], BE.crow[2]];
const CUT = [0.03, 0.17, 0.35, 0.6, 0.94, 1.1];
const W = 150, H = 100, OX = 76, OY = 84, F1 = 9.8, F2 = 10.2, F3 = 9.4, L1 = 8.4, L2 = 10.8, L3 = 4.6, HS = 0.75;

// b: the hips [x, height]; yaw: turned to the eye; pp, cp: how far hips and chest lean forward (- = forehand up); cy: the chest's own turn;
// ar: the loin arched up (+) or let down (-); nk: the neck above level, nl: put out; hd: the face below level, hy hr its turn and tilt; jaw; ear: laid back;
// fN fF hind feet, aN aF fore feet: [x of the ball, lift, slope of the long foot, the toes' own slope]; tl: the tail [slope at the root, bend, bend of the tip]
export const IDLE = { b: [-14, 23.6], yaw: 17, pp: -5, cy: 0, cp: 3, ar: 0, nk: 14, nl: 0, ny: 0, hd: 13, hy: 2, hr: 0, jaw: -1, ear: 0, br: 0,
  fN: [-20, 0, 70], fF: [-9, 0, 62], aN: [6, 0, 80], aF: [15, 0, 70], tl: [-46, -20, 52], wind: 0, shut: 0, snarl: 0 };
const P = (o, b = IDLE) => ({ ...b, ...o });
// the run at full stretch: every foot off the ground, the back let down and opened
export const STRETCH = P({ b: [-14, 24.4], pp: 4, cp: -6, ar: -0.8, nk: 4, nl: 2.4, hd: 8, jaw: 17, ear: 0.9, fN: [-42, 9, 150, 80], fF: [-36, 5, 138, 70], aN: [27, 6, 34, 20], aF: [34, 12, 12, 0], tl: [-2, -14, 24], wind: 0.7 });
// the bite's held tell: sunk back on its hocks like a spring, the back rounded, the head drawn in under the shoulders, the teeth bared
export const TELL = P({ b: [-18, 19], pp: -10, cp: 15, ar: 2.6, nk: 0, nl: -2, hd: 3, jaw: 27, ear: 1, snarl: 1, hack: 1, fN: [-20, 0, 56], fF: [-10, 0, 50], aN: [13, 0, 60], aF: [20, 0, 48], tl: [4, -30, -10], wind: -0.2 });
export const HOWL = P({ b: [-14, 22.4], yaw: 14, pp: -12, cp: -24, nk: 76, nl: -1, hd: -48, jaw: 17, ear: 0.42, shut: 1, fN: [-20, 0, 66], fF: [-9, 0, 60], aN: [6, 0, 84], aF: [15, 0, 74], tl: [-52, -10, 30], ruff: 1, sn: 0.9 });

// the muzzle a quarter shorter than the werewolves' skull has it
const snub = (f, q = 0.76) => ({ ...f, at: (a, b, r = 0) => f.at(a > 11 ? 11 + (a - 11) * q : a, b, r), inv: (P) => { const c = f.inv(P); return [c[0] > 11 ? 11 + (c[0] - 11) / q : c[0], c[1], c[2]]; } });
export function solve(p) {
  const rl = p.rl || 0, pel = frameOf([p.b[0], -p.b[1], 0], p.yaw, p.pp, [0, 0, 0], rl), hinge = pel.at(7.5, 0.8), che = frameOf(hinge, p.yaw + p.cy, p.cp, [-9.6, 0.4, 0], rl), yn = p.yaw + p.cy + p.ny;
  const neck = frameOf(che.at(6.6, 2.6), yn, -p.nk, [0, 0, 0], rl), poll = neck.at(10 + p.nl, 1), head = snub(scaled(frameOf(poll, yn + p.hy, p.hd, [0, 0, 0], p.hr), HS), p.sn), jaw = snub(scaled(frameOf(head.at(5, -4), yn + p.hy, p.hd + p.jaw, [5 * HS, -4 * HS, 0], p.hr), HS), p.sn);
  const foot = (f, s, z, len) => { const ball = [f[0], -2 - f[1], z * s + (p.out || 0)], c = Math.cos(f[2] * rad), n = Math.sin(f[2] * rad); return { ball, up: V.add(ball, [-c * len, -n * len, -0.4]), toe: f[3] || 0 }; };
  const hind = (f, s) => { const top = pel.at(-1.4, -1.4, 3.4 * s), q = foot(f, s, 3.6, F3), k = ik3(top, q.up, F1, F2, [1, -0.05, 0.25 * s]); return { top, knee: k.mid, hock: k.end, ball: q.ball, toe: q.toe, s }; };
  const fore = (f, s) => { const top = che.at(4.6, -2.6, 3.8 * s), q = foot(f, s, 3.4, L3), k = ik3(top, q.up, L1, L2, [-1, 0.15, 0.2 * s]); return { top, elb: k.mid, wri: k.end, ball: q.ball, toe: q.toe, s }; };
  return { p, pel, hinge, che, neck, poll, head, jaw, fN: hind(p.fN, 1), fF: hind(p.fF, -1), aN: fore(p.aN, 1), aF: fore(p.aF, -1) };
}
function trunk(S) {
  const { pel, che, neck, hinge, p } = S, O = [], b = p.br, back = che.dirOf(-1, -0.3), E = (fr, f, u, r, rs, k, o = {}) => O.push(ell(fr.at(f, u, r), rs, fr, k, { flow: back, ...o })), mid = V.add(hinge, [0, -p.ar * 1.6, 0]);
  E(che, 0, 0, 0, [9.6, 8 + b, 5.4 + b], 0); E(che, 4.4, -2.6, 0, [5.6, 6.4 + b, 4.4], 3);                              // the cage: deep, narrow, the keel between the forelegs
  E(che, 1, 4.4, 0, [7, 4.6, 4], 3); E(che, 3.6, 1.6, 3.4, [4.4, 6.6, 3], 2); E(che, 3.6, 1.6, -3.4, [4.4, 6.6, 3], 2);   // the withers, the blades
  O.push(cone(che.at(-6, 0.8), mid, 6.4, 5.2, 4, { flow: back })); O.push(cone(mid, pel.at(1, 0.4), 5.2, 5.6, 3, { flow: back }));       // the loin
  E(pel, -1.2, 0.2, 0, [6.4, 5.8, 4.8], 3, { flow: pel.dirOf(-0.8, -0.6) });                                                      // the croup, falling to the tail
  O.push(cone(che.at(6, 2), neck.at(8 + p.nl, 0), 7.2, 5.8, 4, { flow: V.mul(neck.F, -1) }));                                      // the neck
  return O;
}
function hind(l, S, k, far) {
  const F = S.pel.F, bk = V.mul(F, -1), d1 = V.unit(V.sub(l.knee, l.top)), d2 = V.unit(V.sub(l.hock, l.knee)), d3 = V.unit(V.sub(l.ball, l.hock)), O = [], C2 = (a, b, r, q, kk, sg) => O.push(cone(a, b, r * k, q * k, kk, { sg }));
  C2(V.add(V.add(l.top, bk, 0.2), d1, 0.6), V.add(l.knee, d1, -2.4), 6.4, 3, 0, 0); C2(V.add(V.add(l.top, bk, 2.6), d1, 2), V.add(V.add(l.knee, bk, 2.6), d1, -1.2), 4.4, 2.6, 1.6, 0);   // the thigh: broad at the hip, its back edge the ham
  C2(V.add(l.knee, d1, -1), V.add(l.knee, d2, 1), 2.7, 2.5, 1.4, 1); C2(l.knee, V.add(l.hock, d2, -2), 2.6, 1.35, 1.4, 1); C2(V.add(V.add(l.knee, d2, 2), bk, 0.8), V.add(l.hock, d2, -4), 2, 1.1, 1.2, 1);   // stifle, gaskin
  C2(V.add(l.hock, bk, 0.7), V.add(l.hock, bk, 0.4), 1.6, 1.6, 0.7, 1); C2(l.hock, V.add(l.ball, d3, -0.8), 1.45, 1.6, 0.8, 2);   // the point of the hock, the long foot
  return O;
}
function fore(a, S, k, far) {
  const d1 = V.unit(V.sub(a.elb, a.top)), d2 = V.unit(V.sub(a.wri, a.elb)), O = [], C2 = (p, q, r, s, kk, sg) => O.push(cone(p, q, r * k, s * k, kk, { sg }));
  C2(V.add(a.top, d1, 0.2), V.add(a.elb, d1, -1), 3.9, 2.7, 0, 0); C2(V.add(a.elb, d1, -1), V.add(a.elb, d2, 1.4), 2.4, 2.2, 1, 1); C2(V.add(a.elb, d2, 1), V.add(a.wri, d2, -1), 2.15, 1.35, 1, 1);
  C2(V.add(a.wri, d2, -0.8), V.add(a.wri, d2, 0.4), 1.6, 1.6, 0.6, 1); C2(a.wri, a.ball, 1.45, 1.6, 0.7, 2);
  return O;
}
// a big paw: a broad pad, four toes with the knuckles up, blunt dark claws
function paw(l, S, big) { const f = frameOf(l.ball, S.p.yaw * 0.9, l.toe), O = [ell(f.at(0.4, 0.1, 0), [2.9 * big, 1.9 * big, 2.5 * big], f, 0)], N = []; for (const r of [-1.6, 0.2, 2]) { const a = r < -1 ? 2.9 : r > 1.5 ? 3 : 3.7; O.push(cone(f.at(0.8, 0.5, r), f.at(a * big, -0.4, r * 1.15), 1.25 * big, 1.15 * big, 0.4)); N.push([f.at((a + 0.9) * big, -0.4, r * 1.2), f.at((a + 1.9) * big, -1.2, r * 1.25)]); } return { O, N }; }
function skull(h) {
  const k0 = h.k, O = [], E = (a, b, r, rs, k, o) => O.push(ell(h.at(a, b, r), V.mul(rs, k0), h, k, o)), T = (a, b, ra, rb, k) => O.push(cone(h.at(...a), h.at(...b), ra * k0, rb * k0, k));
  E(4.5, 0.4, 0, [8.4, 7.2, 7.4], 0); T([-3, -1, 0], [4, 0, 0], 7.4, 7, 2); T([10.6, 0.4, 0], [22, 0.4, 0], 4.8, 4.6, 1); E(24.4, 1, 0, [3.4, 4.4, 2.2], 0.4);
  for (const s of [1, -1]) { E(9.4, 3.6, 3.8 * s, [5, 2, 2.7], 0.6, { v: 0.05 }); E(5.6, -3.2, 5.2 * s, [6, 4.4, 3.2], 1); T([11, -2.6, 2.6 * s], [20, -2.4, 1.4 * s], 3, 2.5, 0.8); }
  return O;
}
// ---------------------------------------------------------------- the face
// The Grey Wolf's own, stroke for stroke, about the orange of his iris at (0, 0): the cream line of the brow, a stripe from behind the eye, slate,
// a stripe out of the muzzle, the muzzle lavender, cream, bright cream and slate, one tooth. It turns with the head: at rest and near it the
// strokes lie as they were set; with the head thrown up or dropped each is drawn anew along the skull. It also cuts the outline of brow and bridge
const FACE = { '-6': [-1, 'CC'], '-5': [-1, 'SCC'], '-4': [-3, 'dddLCC'], '-3': [-7, 'dssSSLLSLCC'], '-2': [-10, 'sddsSLCCLSLLSLC'], '-1': [-10, 'ddsSLCLSdIsIIISLLLLDI'], 0: [-10, 'ssSLCLSsdDRYIDdLCCCII'], 1: [-10, 'SSLLSssSLLDDdSLCCCCDI'], 2: [-10, 'LSsssSLCCCLCCCBBBBCII'], 3: [-8, 'dsSLCCLSCCLLLSSSDI'], 4: [-9, 'sSLLLSsdSDIIIIIB'], 5: [-9, 'SSssdDDdsLCCggLs'] };
const INKS = () => ({ I: INK, D: COAT[1], d: COAT[2], s: COAT[3], S: COAT[4], L: COAT[5], C: PALE[3], B: PALE[4], g: BE.wolf[4] });
const segd = (u, v, a, b) => { const x = b[0] - a[0], y = b[1] - a[1], t = clamp(((u - a[0]) * x + (v - a[1]) * y) / (x * x + y * y)); return Math.hypot(u - a[0] - x * t, v - a[1] - y * t); };
// the cheek as strokes, for a head that is turned
function cheek(u, v) {
  const c1 = segd(u, v, [-3, -2], [-6, 0]), c2 = segd(u, v, [-1, 2], [-3.6, 2.8]); if (c1 < 0.62 || c2 < 0.72) return 'C';
  const a = Math.min(segd(u, v, [-1.5, -3], [-7.4, 0.9]) - 1.2, segd(u, v, [-7.4, 0.9], [-10, 2]) - 0.62), b = Math.min(segd(u, v, [0, 1.6], [-4.6, 3.2]) - 1.15, segd(u, v, [-4.6, 3.2], [-7, 4]) - 0.6), e = Math.min(a, b); if (e < 0) return 'L';
  if (u > -2.6 && v > -1.4 && v < 0.6) return 'd'; if (e < 0.9) return 'S'; if (e < 1.9) return 's'; return v < 1 && e < 3.4 ? 'd' : null;
}
function faceOf(S) {
  const h = S.head, p = S.p, H0 = (faceOf.h0 ??= solve(IDLE).head), an = (f) => Math.atan2(f.F[1], f.F[0]) / rad, d = an(h) - an(H0), q = Math.abs(d) < 8.5 ? 0 : Math.round(d / 10) * 10, c = Math.cos(q * rad), s = Math.sin(q * rad), k = (p.sn || 0.76) / 0.76, e = h.at(11.2, 1, 5.4);
  const ix = Math.round(Math.floor(e[0] + OX) - c), iy = Math.round(Math.floor(e[1] + OY) - s);
  return { ix, iy, q, k, uv: (X, Y) => { const x = X - ix, y = Y - iy, u = x * c + y * s; return [u > 0 ? u / k : u, y * c - x * s]; }, pt: (u, v) => { const x = u > 0 ? u * k : u; return [ix + Math.round(x * c - v * s), iy + Math.round(x * s + v * c)]; } };
}
// inside his outline: the brow falls in one straight line to the bridge, the bridge runs level to the nose, the lip is level under it
const inFace = (u, v) => (v < -1.5 ? u <= v + 6.5 : v < -0.5 ? u < 9.5 : v < 2.5 ? u < 10.5 : u < 9.5) && (u < 0.6 || v < 3.5);
const toneOf = (F, u, v) => { if (F.q && u < -0.5) return v > -4.5 && v < 5.5 ? cheek(u, v) : null; const R = FACE[Math.round(v)]; return (R && R[1][Math.round(u) - R[0]]) || null; };
export const tailRun = (S, n = 11) => { const [r, b, t] = S.p.tl, P = [], q = S.pel.at(-5.6, 2.2, 0); let x = q[0], y = q[1], a = 180 - r; for (let i = 0; i < n; i++) { P.push([x, Math.min(y, -4), -1 - i * 0.3]); x += Math.cos(a * rad) * 2.5; y -= Math.sin(a * rad) * 2.5; a += i < 5 ? b / 5 : t / 5; } return P; };
const tailW = (t) => (t < 0.55 ? 2.3 + 2.5 * Math.sin((t / 0.55) * Math.PI / 2) : 4.8 * Math.pow(Math.max(0, 1 - (t - 0.55) / 0.455), 0.8));

export function draw(p0) {
  const p = { ...IDLE, ...p0 }, S = solve(p), h = S.head, j = S.jaw, neck = S.neck, k = HS, G = [], add = (name, solids, o = {}) => G.push({ name, solids, R: COAT, cuts: CUT, eps: 0.5, ...o });
  const limb = (q) => { const d = V.unit(q.t === 1 ? q.d : [0, 1, 0]); return axes([0, 0, 0], V.unit(V.cross([0, 0, 1], d)), V.mul(d, -1), [0, 0, 1]); }, fc = (P, q) => (q.t === 1 ? limb(q) : S.che), dark = (P, n, v) => ({ i: v > (p.out ? 0 : 0.3) ? 3 : v > 0.02 || p.out ? 2 : 1 });
  for (const [l, far] of [[S.fF, 1], [S.fN, 0]]) { const w = paw(l, S, 1); l.nail = w.N; add('leg' + far, hind(l, S, far ? 0.94 : 1, far), { dv: far ? -0.24 : 0.04, facet: fc, hard: 0.4, mat: far ? dark : planes([[l.top, l.knee], [l.knee, l.hock], [l.hock, l.ball]], { len: 7, lit: 0.55, top: (g) => (g === 0 ? 3 : 4), under: 2 }) }); add('paw' + far, w.O, { dv: far ? -0.24 : 0.06, ao: 0.4, ...(far ? { mat: dark } : {}) }); }
  { const a = S.aF, w = paw(a, S, 1.05); a.nail = w.N; add('foreF', fore(a, S, 0.94, 1), { dv: -0.24, facet: fc, hard: 0.4, mat: dark }); add('pawF', w.O, { dv: -0.24, ao: 0.4, mat: dark }); }
  add('trunk', trunk(S), { facet: S.che, hard: 0.25, selfSeam: 5, ao: 0.42, fur: [6, 3.4, 0.07], mat: (P, n, v) => { const c = S.che.inv(P); const q = neck.inv(P), sh = q[0] > -5.5 && q[0] < 0.5 && q[1] < 6 ? -0.16 : 0; return { dv: (c[1] < -3 ? -0.1 : 0) + sh }; } });
  { const a = S.aN, w = paw(a, S, 1.1); a.nail = w.N; add('foreN', fore(a, S, 1, 0), { dv: 0.05, facet: fc, hard: 0.4, noSeam: !p.out, mat: planes([[a.top, a.elb], [a.elb, a.wri], [a.wri, a.ball]], { len: 7, lit: 0.45, top: (g, al) => (g === 1 && al > 4 && al < 9 ? 5 : 4) }) }); add('pawN', w.O, { dv: 0.08, ao: 0.4 }); }
  const Fc = S.face = faceOf(S), jl = p.jaw < 4 ? 1.4 : 0.4; add('jaw', [cone(j.at(5, -6.2 + jl, 2.4), j.at(18, -5.6 + jl * 0.6, 0.8), (p.jaw < 4 ? 2.6 : 2.2) * k, (p.jaw < 4 ? 2.4 : 1.5) * k, 0), cone(j.at(5, -6.2 + jl, -2.4), j.at(18, -5.6 + jl, -0.8), 2.2 * k, 1.5 * k, 1), cone(j.at(1, -5), j.at(9, -7 + jl), 4.4 * k, 2.6 * k, 1)], { R: PALE, cuts: CUT, dv: 0, keep: ([x, y]) => { if (p.jaw >= 4) return true; const [u, v] = Fc.uv(x + OX - 0.5, y + OY - 0.5); return v < 5.5 && u < 6.5 || u < -0.5; }, mat: (P) => { const [a, b] = j.inv(P); return a < 9 ? { R: COAT, i: 3 } : { i: b > -7.4 && a > 12 ? 3 : 2 }; } });
  if (p.jaw > 6) add('gullet', [cone(V.mix(h.at(8, -3.6), j.at(8, -5)), V.mix(h.at(18.6, -2.8), j.at(18.6, -5)), 2 * k + p.jaw * 0.04, 1.9 * k + p.jaw * 0.05, 0)], { R: MAW, cuts: [0.25, 0.42, 0.62], noShadow: true, noSeam: true, mat: (P) => ({ i: p.shut ? (h.inv(P)[0] > 12 ? 0 : 1) : j.inv(P)[1] < -3 ? 2 : 1 }) });
  const cut = ([x, y]) => inFace(...Fc.uv(x + OX - 0.5, y + OY - 0.5)), shutj = p.jaw < 4;
  add('head', skull(h), { facet: h, hard: 0.5, eps: 0.4, keep: cut, mat: (P, n, v) => { const [a, b] = h.inv(P); if (a > 8.4 && b < 2 && b > -4.6) return { i: 3 }; return { dv: a > 5 && b < 2.6 ? -0.2 : -0.05 }; } });
  for (const s of [-1, 1]) { const f = s < 0 ? 4.4 : -0.6, e = Math.min(p.ear, 0.62), a = h.at(f + 0.6, 2, 4.8 * s), c = p.yelp ? h.at(f - 9.4, 13.4, 6.4 * s) : h.at(f - 6.4 - e * 9, 16.4 - e * 9.4, 6.4 * s); add('ear' + s, [cone(a, c, (s < 0 ? 6 : 7) * k, 0.4 * k, 0)], { dv: s < 0 && !p.yelp ? (p.ear > 0.5 ? -0.12 : -0.24) : -0.06, ao: 0.3, thin: 0.2, ...(p.ear > 0.5 && s < 0 ? { noSeam: true } : {}) }); h['ear' + s] = { a, b: V.mix(a, c, 0.5), c }; }
  const Q = new Pic(W, H, OX, OY).cast(G).shade().broad(1, 1).tidy(2).seams(1.4), L = Q.bake(), laid = p.out ? limbs(L, Q, S) : null; coat(L, Q, S); face(L, Q, S); if (laid) laid();
  for (let y = OY; y < H; y++) for (let x = 0; x < W; x++) L.d[y * W + x] = 0; settle(L, Q.keep); ink(L); return { F: { img: L, ox: OX, oy: OY }, S, Q };
}
// a wolf that lies there: his near legs lie on top of his coat, a line of ink round them
function limbs(L, Q, S) {
  const l = S.fN, a = S.aN, near = (X, Y, p, q) => { const x = X + 0.5 - OX, y = Y + 0.5 - OY, u = q[0] - p[0], v = q[1] - p[1], t = clamp(((x - p[0]) * u + (y - p[1]) * v) / (u * u + v * v || 1)); return Math.hypot(x - p[0] - u * t, y - p[1] - v * t); };
  const on = new Map(); for (let Y = 0; Y < OY; Y++) for (let X = 0; X < W; X++) { const k = Y * W + X, g = Q.groups[Q.g[k]]?.name; if (/^paw0|^pawN/.test(g) || (g === 'foreN' && Math.min(near(X, Y, a.elb, a.wri), near(X, Y, a.wri, a.ball)) < 2.4) || (g === 'leg0' && Math.min(near(X, Y, l.knee, l.hock), near(X, Y, l.hock, l.ball)) < 2.2)) on.set(k, L.d[k]); }
  return () => { for (const k of on.keys()) for (const o of [-1, 1, -W]) if (L.d[k + o] && !on.has(k + o) && !/head|jaw/.test(Q.groups[Q.g[k + o]]?.name)) L.d[k + o] = COAT[0]; for (const [k, c] of on) L.d[k] = c; };
}
// ---------------------------------------------------------------- the coat
function brush(L, Q, S) {
  const tp = tailRun(S), n = tp.length - 1, N = 70, C0 = [], lie = (t) => { const q = crv(tp, t * n), a = crv(tp, clamp(t - 0.04) * n), b = crv(tp, clamp(t + 0.04) * n), d = V.unit([b[0] - a[0], b[1] - a[1], 0]); let u = [d[1], -d[0]]; if (u[1] > 0.15 || (Math.abs(u[1]) <= 0.15 && u[0] > 0)) u = [-u[0], -u[1]]; return { q, d, u }; };
  for (let i = 0; i <= N; i++) C0.push(lie(i / N)); const xs = C0.map((c) => c.q[0] + OX), ys = C0.map((c) => c.q[1] + OY);
  for (let Y = Math.max(0, Math.floor(Math.min(...ys) - 7)); Y <= Math.min(OY - 1, Math.max(...ys) + 7); Y++) for (let X = Math.max(0, Math.floor(Math.min(...xs) - 7)); X <= Math.min(W - 1, Math.max(...xs) + 7); X++) {
    const j = Y * W + X; if (Q.g[j]) continue; let m = 1e9, b = 0; for (let i = 0; i <= N; i++) { const d = (X + 0.5 - xs[i]) ** 2 + (Y + 0.5 - ys[i]) ** 2; if (d < m) { m = d; b = i; } }
    const t = b / N, c = C0[b], w = tailW(t), s = ((X + 0.5 - xs[b]) * c.u[0] + (Y + 0.5 - ys[b]) * c.u[1]) / (w || 1); if (Math.abs(s) > 1.02 || Math.sqrt(m) > w + 0.5) continue;
    const L0 = t * 25, pt = (len, ph) => 1 - (((L0 + ph + s * 2) % len) + len) % len / len; let i = s > 0.62 + 0.35 * pt(8, 2) ? 5 : s > -0.15 + 0.5 * pt(7, 5) ? 4 : s > -0.8 + 0.2 * pt(5, 1) ? 3 : 2; if (t < 0.2 + 0.08 * s) i--; if (t > 0.76 + 0.08 * s - 0.08 * pt(4, 1)) i = Math.min(6, i + 2);
    L.d[j] = COAT[i]; Q.g[j] = -1; Q.z[j] = -8;
  }
  const hang = (t, s, tilt, l, w, b) => { const c = lie(t), e = tailW(t); Q.lock(L, [c.q[0] + c.u[0] * s * e, c.q[1] + c.u[1] * s * e, -8], c.d[0] - c.u[0] * tilt, c.d[1] - c.u[1] * tilt, l, w, COAT, b, { root: 0, up: 1.5, noLine: true }); };
  for (const [t, l, w, b] of [[0.25, 5.4, 3.2, 3], [0.42, 6.4, 3.6, 3], [0.6, 6, 3.4, 3]]) hang(t, -0.6, 0.6, l, w, b); for (const [t, l, w, b] of [[0.32, 5, 2.8, 4], [0.58, 5.4, 2.8, 4]]) hang(t, 0.62, -0.35, l, w, b);
  hang(0.86, 0, 0.1, 6, 3.4, 5);
}
function coat(L, Q, S) {
  const { pel, che, neck, head: h, jaw: j, hinge, p } = S, J = (i, k) => hash(i, k, 11) - 0.5, tr = Q.groups.find((g) => g && g.name === 'trunk'), wd = p.wind, lit = () => 0;
  const T = (P, d, l, w, R, b, o) => Q.lock(L, P, d[0], d[1], l, w, R, clamp(b, 1, R.length - 2), { up: 1.5, line: clamp(b - (o?.deep ? 2 : 1), 1, 5), ...o });
  brush(L, Q, S);
  // on the trunk's own skin, out from c toward d, lying along f
  const put = (c, d, f, l, w, b, o = {}) => { const { s, n } = skinAt(tr, c, d); if (n[2] < (o.back ?? -0.4)) return; T(s, V.add(V.add(f, n, -V.dot(f, n) * 0.7), n, o.lift ?? 0.1), l, w, o.R || COAT, b + (o.flat ? 0 : lit(n)), { up: 1.4, ...o }); };
  const bk = V.mul(che.F, -1), pk = V.mul(pel.F, -1), dn = [0, 1, 0];
  // the loin and the croup, tail end first: each clump lies over the roots of the one behind it
  for (let i = 0; i < 2; i++) put(pel.at(-3.4 + i * 3.4, 1), V.add(pel.U, pel.N, 0.25), V.add(pk, dn, 0.5), 6, 3.6, 4, { up: 5, lift: 0.18 });
  for (let i = 0; i < 4; i++) { const c = V.mix(pel.at(2, 0.6), che.at(-3, 1), i / 3); if (i < 3) put(c, V.add(V.mul(che.U, i & 1 ? -0.4 : 0.35), che.N, 1), V.add(bk, dn, 0.24), 11, 3.2, i & 1 ? 3 : 4, { up: 1.2, flat: 1 }); put(c, V.add(che.U, che.N, 0.3), V.add(bk, dn, 0.05 - wd * 0.2 - (p.hack || 0) * (0.3 + i * 0.35)), 7 + J(i, 5) * 2, 3.8, 4, { up: 3 - clamp(p.ar / 3) * 1.6, lift: 0.16 - clamp(p.ar / 3) * 0.14 + (p.hack || 0) * i * 0.11 }); }
  // the haunch: three flat clumps over the thigh, falling back to the hock
  { const l = S.fN, o = V.mul(pel.N, 3); for (const [t, f, w, b] of [[0.7, 2.4, 7, 4], [0.4, 3.6, 8, 4], [0.08, 3.8, 9, 3], [-0.26, 4.6, 10, 4]]) T(V.add(V.add(V.mix(l.top, l.knee, t), pel.F, f), o), [-0.9, 0.44 + t * 0.3], w, 3.4, COAT, b, { up: 1.4, line: 2 }); for (const [P, w] of [[pel.at(0.8, 1.4, 5), 7], [pel.at(3, 4, 4.4), 8]]) T(P, [-0.92, 0.3], w, 3.4, COAT, 4, { up: 1.4, line: 2 }); }
  // the fringe of the belly and the keel
  for (let i = 0; i < 4; i++) { const c = V.mix(che.at(-7, 0), che.at(4, -2), i / 3); put(c, V.add(V.mul(che.U, -1), che.N, 0.35), V.add(V.mul(bk, 0.9), dn, 0.7), 4.6, 3, 2, { flat: 1, up: 0.8, back: -1 }); }
  // the cape over the shoulder blades
  for (let i = 0; i < 3; i++) for (let q = 0; q < 3; q++) { if (q && i === 1) continue; const t = 8 + q * 36 + (i & 1) * 15, c = che.at(-1 + i * 3.4, 2), d = V.add(V.mul(che.U, Math.cos(t * rad)), che.N, Math.sin(t * rad)); put(c, d, V.add(V.mul(bk, 1.2 - q * 0.2), dn, 0.24 + q * 0.12 - (q ? 0 : (p.hack || 0) * (0.9 + i * 0.25))), (q ? 11 : 8.4) + J(i, q) * 2, q ? 3.4 : 4.6, q === 0 ? 4 : q === 1 ? (i ? 5 : 4) : 3, { up: q > 1 ? 0.5 : 4 - q, lift: (q ? 0.12 : 0.26) + (p.hack || 0) * (q ? 0 : 0.34) }); }
  // the ruff: three rings of it about the neck, the head comes out of the last
  for (let i = 0; i < 3; i++) for (let q = 3; q >= 0; q--) { const t = 10 + q * 40 + (i & 1) * 18, c = neck.at(1.4 + i * 3.2 + p.nl * 0.5, 0), d = V.add(V.mul(neck.U, Math.cos(t * rad)), neck.N, Math.sin(t * rad)), low = q > 2; put(c, d, V.add(V.mul(neck.F, -1), dn, low ? 1.3 : 0.35 + q * 0.3 - (q ? 0 : (p.hack || 0) * 1.4)), 8.6 + J(i, q + 7) * 2 + (p.ruff || 0), 5, low ? 3 : i === 2 ? (q === 1 ? 5 : 4) : q === 0 ? (i ? 4 : 5) : i ? 4 : 3, { up: 5 - q, back: -0.7, deep: 1, lift: (q ? 0.2 : 0.4) + (i > 1 ? 0.14 : 0) + (p.hack || 0) * (q ? 0.1 : 0.5) }); }
  const ck = V.mul(h.F, -1), ch = (a, b, t, l, w, R, i, o) => T(h.at(a, b, 7), V.add(ck, V.mul(h.U, -1), t), l, w, R, i, { up: 5, root: 0, line: 2, ...o });
  // the ruff behind the jaw: it stands out below and behind, the head comes out of it
  for (const [a, b, t, l, i] of [[-2.5, -9.4, 1.1, 8, 3], [1.4, -9.6, 1.5, 7, 4], [-4, -6, 0.75, 9, 4], [-4.6, -1.6, 0.4, 9, 4], [-4, 3, 0.06, 8.5, 5]]) ch(a, b, t, l, 4.8, COAT, i, { up: 4, line: 1, root: 0.1 });
  light(L, Q, S);
  if (!(p.ruff > 0.5) && !p.out) { const c = che.at(9.4, -2.2, 3); T(c, [0.12 - wd * 0.6, 1], 6.6, 5, STROKE, 2, { up: 3, noLine: true }); T(V.add(c, [0.3 - wd * 2, 4, 0.5]), [0.1 - wd * 0.6, 1], 3, 2, [PALE[3], PALE[3], PALE[3], PALE[3]], 2, { up: 3, noLine: true, root: 0 }); }
  if (p.ruff > 0.5) bib(L, Q, S);
  // the breeches behind the thigh, the tuft at the elbow
  { const l = S.fN, d = V.unit(V.sub(l.knee, l.top)); for (const [t, o, q, b] of [[0.72, 3, 5, 3], [0.42, 4.4, 5.6, 3], [0.14, 5, 6, 4]]) T(V.add(V.mix(l.top, l.knee, t), pk, o), [d[0] - 0.75, d[1] + 0.35], q, 3.6, COAT, b); T(V.add(l.hock, [-0.6, 0, 0]), [-0.4, 1], 3, 2, COAT, 3); }
  { const a = S.aN, d = V.unit(V.sub(a.wri, a.elb)); T(V.add(a.elb, [-1, -0.6, 0]), [d[0] - 0.6, d[1]], 4.6, 2.8, COAT, 3, { noLine: true }); }
  Q.keep ??= new Set(); for (const [w, far] of [[S.fF, 1], [S.aF, 1], [S.fN, 0], [S.aN, 0]]) for (const [a, b] of w.nail) Q.spike(L, [a, b], 1.2, far ? CLAWF : CLAW, { base: 2, up: 3, noLine: true });
}
// the light goes by the form, not by the clump: moonlight on the first pixels of the back, on the crown of the ruff and on one patch of
// the shoulder; slate-blue and slate down the side, slate and shadow under it; croup, thigh and the root of the tail a step darker than
// the ruff, so that in a pack a pale face lands on a dark rump
const STEP = new Map(COAT.map((c, i) => [c, i]));
function light(L, Q, S) {
  const { pel, che, neck, p } = S, a = pel.at(-4, 0), b = neck.at(7, 0), ux = b[0] - a[0], uy = b[1] - a[1], ll = ux * ux + uy * uy, sh = che.at(4.2, 3.4, 6), at = (k) => Q.groups[Q.g[k]]?.name;
  const mine = (k) => L.d[k] && (Q.g[k] < 0 || at(k) === 'trunk');
  for (let X = 0; X < W; X++) {
    let top = -1, bot = -1; for (let Y = 0; Y < OY; Y++) { const k = Y * W + X; if (L.d[k] && top < 0 && !/head|ear|jaw|gullet|foreF|pawF/.test(at(k) || '')) top = Y; if (at(k) === 'trunk' || (Q.g[k] < 0 && Y < OY - 6)) bot = Y; } if (top < 0 || bot <= top) continue;
    for (let Y = top; Y < OY; Y++) { const k = Y * W + X; if (!mine(k)) continue; const i = STEP.get(L.d[k]); if (i === undefined) continue;
      const x = X + 0.5 - OX, y = Y + 0.5 - OY, s = ((x - a[0]) * ux + (y - a[1]) * uy) / ll, d = Y - top, t = d / Math.max(12, bot - top), w = (hash(Math.floor(s * 11), 3, 5) - 0.5) * 0.16, far = Math.hypot(x - a[0], y - a[1]), rump = s < 0.3 && far < 13; if (s < 0 && !rump) continue;
      let j = i; if (rump) j = d < 2 ? Math.min(i, 5) : i > 2 ? Math.min(i - 1, t + w < 0.66 ? 4 : 3) : i;
      else if (s > 0.78 && t < 0.4) j = i; else if (d < 4) j = Math.min(i, 5); else if (Math.hypot((x - sh[0]) / 1.7, y - sh[1]) < 2.6) j = Math.min(i, 5); else if (t + w < 0.62) j = Math.min(i, 4); else j = i > 2 ? Math.min(i - 1, 3) : i;
      if (j < 2 && t < (at(k) === 'trunk' ? 0.94 : 0.86)) j = 2; if (j !== i) L.d[k] = COAT[j]; }
  }
}
// the throat bared by the howl: one plain cream shape from under the jaw to the breast, its edge in three points
function bib(L, Q, S) {
  const { jaw: j, che } = S, at = (P) => [P[0] + OX, P[1] + OY], [ax, ay] = at(j.at(9, -8, 0)), [bx, by] = at(j.at(-1, -8, 0)), [cx, cy] = at(che.at(9.6, -2.5, 0));
  for (let Y = Math.floor(ay); Y <= Math.ceil(cy); Y++) {
    const t = (Y - ay) / (cy - ay || 1); if (t < 0 || t > 1) continue; let x1 = -1; const lim = Math.round(Math.max(ax, cx) + 6);
    for (let X = lim; X > OX - 10; X--) { const k = Y * W + X, g = Q.groups[Q.g[k]]; if (L.d[k] && !(g && /jaw|head|gullet|foreF|pawF/.test(g.name))) { x1 = X; break; } } if (x1 < 0) continue;
    const w = Math.round(t < 0.55 ? lerp(3, 7.4, t / 0.55) : lerp(7.4, 1.5, (t - 0.55) / 0.45)), low = Math.floor(Y - ay) % 5 === 4 && t > 0.3 ? 1 : 0;
    for (let X = x1 - w + 1 - low; X <= x1; X++) { const k = Y * W + X, g = Q.groups[Q.g[k]]; if (!L.d[k] || (g && /jaw|head|gullet|foreF/.test(g.name))) continue; L.d[k] = PALE[X <= x1 - w + 1 ? 2 : t > 0.78 || X >= x1 ? 3 : 4]; }
  }
}
function face(L, Q, S) {
  const h = S.head, j = S.jaw, p = S.p, F = S.face, T = INKS(), keep = Q.keep, at = (k) => Q.groups[Q.g[k]]?.name, px = (X, Y, c) => { const k = Y * W + X; L.d[k] = c; keep.add(k); if (!Q.g[k]) Q.g[k] = -1; }, pt = (u, v, c) => px(...F.pt(u, v), c);
  const open = p.jaw >= 4;
  for (let Y = Math.max(0, F.iy - 16); Y < Math.min(OY, F.iy + 17); Y++) for (let X = F.ix - 16; X < F.ix + 17; X++) {
    const k = Y * W + X, g = at(k); if (!L.d[k] || !(Q.g[k] < 0 || g === 'head' || g === 'trunk' || g === 'ear1' || (g === 'jaw' && !open))) continue; const [u, v] = F.uv(X, Y); if (g === 'ear1' && v < (u < -3.5 ? -3.5 : -5.5)) continue; if (u > 11.6 || u < -10.5 || (Q.g[k] < 0 && u > -0.5 && g !== 'head' && v < 3.5 && !inFace(u, v))) continue;
    if (open && v > 3.5 && u > -4) continue; const c = toneOf(F, u, v); if (c) px(X, Y, u > 8.5 && c !== 'S' ? (c === 'D' ? NOSE[1] : INK) : T[c]);
  }
  // the lip in ink, a tooth over it; the teeth of an open mouth
  const lip = (u0, u1) => { const [x0, y0] = F.pt(u0, 4), [x1, y1] = F.pt(u1, 4), n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) px(Math.round(lerp(x0, x1, i / n)), Math.round(lerp(y0, y1, i / n)), INK); };
  lip(0, 5); if (!open || p.jaw <= 9) pt(6, 4, TOOTH[2]);
  if (p.jaw > 9) { for (let t = 0; t <= 14; t++) { const [X, Y] = Q.at(j.at(9 + t * (p.shut ? 0.25 : 0.6), -3.8, 1.4)); if (at(Y * W + X) === 'gullet') px(X, Y, BE.petal[4]); } for (const [u, n] of [[2, 1], [4, 1], [7, p.yelp ? 2 : 3]]) for (let i = 0; i < n; i++) pt(u, 4 + i, TOOTH[n > 1 && i === n - 1 ? 1 : 2]); const [X, Y] = Q.at(j.at(17, -3.9, 2)); px(X, Y, TOOTH[2]); if (!p.yelp) px(X, Y - 1, TOOTH[2]); }
  // the near ear: its front edge pale, cream at the root, the crimson inside
  { const e = h.ear1, up = p.ear < 0.35; for (let Y = 0; Y < OY; Y++) for (let X = W - 2; X > 0; X--) { const k = Y * W + X; if (at(k) !== 'ear1' || keep.has(k) || at(k + 1) === 'ear1' || at(k + 1) === 'head') continue; const t = (Y + 0.5 - OY - e.c[1]) / (e.a[1] - e.c[1]); if (up) px(X, Y, t < 0.42 ? COAT[5] : PALE[3]); else if (!L.d[k - W] || at(k - W) !== 'ear1') px(X, Y, COAT[5]); }
    if (up) { const d = V.sub(e.c, e.a), q = (t) => V.add(V.add(e.a, d, t), h.F, 0.2), [x0, y0] = Q.at(q(0.22)), [x1, y1] = Q.at(q(0.66)), n = y0 - y1; for (let i = 0; i <= n; i++) { const x = Math.round(lerp(x0, x1, i / n)); px(x, y0 - i, BE.petal[1]); if (i < n * 0.6) px(x + 1, y0 - i, BE.petal[1]); } } }
  if (p.shut > 0.5) { for (const [u, v, c] of [[0, -1, COAT[5]], [1, -1, COAT[5]], [2, -1, COAT[4]], [-1, 0, INK], [0, 1, INK], [1, 1, INK], [2, 0, INK], [0, 0, COAT[4]], [1, 0, COAT[4]], [-2, 0, COAT[4]], [-1, 1, COAT[4]], [2, 1, COAT[4]], [3, -1, COAT[4]], [3, 0, COAT[4]]]) pt(u, v, c); return; }
  px(F.ix, F.iy, EYE[2]); { const [X, Y] = F.pt(1, 0); px(X, Y, EYE[4]); }
}// ---------------------------------------------------------------- how he goes
const I = IDLE, M2 = (a, b, t) => pose(a, b, t);
// tail and coat are not keyed: they follow on springs, late in every turn of the back, laid flat by a rush, thrown on by a halt
const SPR = { K: { w: [0.08, 0.26], r: [0.13, 0.42], q: [0.09, 0.28], s: [0.08, 0.24] },
  hang: (n, o, v) => { const dr = n.tl[0] - o.tl[0], up = clamp2(n.b[1] - o.b[1], -1.5, 1.5); return { w: [clamp2(v * 0.16, -0.7, 0.75), up * -0.05], r: [n.tl[0] + clamp2(Math.abs(v) * 5, 0, 14)], q: [n.tl[1] + clamp2(v * 4, -10, 12), dr * 0.4 + up * 2.2], s: [n.tl[2] - clamp2(v * 6, -10, 24), dr * 0.6 + up * 2.8] }; },
  put: (p, s) => ({ ...p, wind: (p.wind || 0) + s.w, tl: [s.r, clamp2(s.q, -60, 60), clamp2(s.s, -70, 80)] }) };
// one foot through a stride of n keys: `held` keys on the ground, going back st px a key, then swung through
const foot1 = (n, st, held, up) => (j, k, x0) => { const q = (((j - k) % n) + n) % n; if (q < held) return { x: x0 - q * st, y: 0, g: q / Math.max(1, held - 1) }; const t = (q - held + 1) / (n - held + 1), u = t * t * (3 - 2 * t); return { x: mix(x0 - (held - 1) * st - 2, x0 + 1.5, u), y: Math.sin(Math.pow(t, 0.8) * Math.PI) * up, t }; };
const HP = (q, a = 58, b = 96) => (q.t === undefined ? [q.x, 0, mix(a, b, q.g)] : [q.x, q.y, mix(b + 22, a - 4, q.t), mix(58, -6, q.t)]);          // a hind foot: rolls up over its toes, folds, comes through flat
const FP = (q, a = 66, b = 104) => (q.t === undefined ? [q.x, 0, mix(a, b, q.g)] : [q.x, q.y, q.t < 0.6 ? mix(b + 24, b + 40, q.t / 0.6) : mix(b + 20, a - 6, (q.t - 0.6) / 0.4), q.t < 0.7 ? 70 : 16]);   // a fore foot: the wrist breaks, the paw hangs, then reaches
function pad(n, d, sp) {   // the walk: four feet one after another, head low, the shoulders riding
  const f = foot1(n, sp * d, 5, 4.4), K = [];
  for (let j = 0; j < n; j++) { const a = (j / n) * 2 * Math.PI, hN = f(j, 0, -5), aN = f(j, 2, 16.5), hF = f(j, 4, -4), aF = f(j, 6, 18);
    K.push([d, P({ b: [-14, 23.2 + Math.cos(2 * a) * 0.5], yaw: 17 + Math.sin(a) * 3, cy: -Math.sin(a) * 4, pp: -4 + Math.sin(2 * a + 0.6) * 1.4, cp: 3 + Math.sin(2 * a - 0.8) * 2, nk: 8 + Math.sin(2 * a + 1) * 2.6, hd: 13 - Math.sin(2 * a + 1) * 1.6, fN: HP(hN), fF: HP(hF), aN: FP(aN), aF: FP(aF), tl: [-44, -18, 50] }), sp * d]); }
  return K;
}
// the run: gathered with all four under him, the hind feet drive, the long flight, the fore feet take him, one after the other
function bound(d, sp) {
  const st = sp * d, G0 = { b: [-11, 22.4], pp: -15, cp: 15, ar: 3, nk: 6, hd: 10, jaw: 8, ear: 0.9, tl: [-24, -12, 20] };
  return [
    [G0, { fN: [-5, 6, 62, 10], fF: [1, 8, 50, 0], aN: [-3, 6, 142, 88], aF: [2, 9, 132, 80] }],
    [{ b: [-12, 21.8], pp: -12, cp: 8, ar: 2.2, nk: 8, hd: 9, jaw: 10, ear: 0.9, tl: [-20, -14, 20] }, { fN: [0, 0, 48], fF: [6, 3, 46, 0], aN: [2, 10, 138, 80], aF: [8, 12, 116, 66] }],
    [{ b: [-13, 22.6], pp: -9, cp: -2, ar: 1, nk: 8, hd: 8, jaw: 13, ear: 0.9, tl: [-12, -14, 22] }, { fN: [0 - st, 0, 74], fF: [5, 0, 52], aN: [12, 12, 96, 50], aF: [18, 14, 64, 34] }],
    [{ b: [-14, 23.8], pp: -4, cp: -8, ar: -0.2, nk: 6, hd: 8, jaw: 16, ear: 0.9, tl: [-6, -14, 24] }, { fN: [-20, 3, 122, 58], fF: [5 - st, 0, 84], aN: [21, 10, 58, 34], aF: [28, 13, 28, 14] }],
    [STRETCH, {}],
    [{ b: [-14, 23.4], pp: 6, cp: 2, ar: -0.6, nk: 4, nl: 1.6, hd: 9, jaw: 15, ear: 0.9, tl: [-6, -10, 20] }, { fN: [-38, 12, 140, 84], fF: [-32, 9, 144, 78], aN: [24, 0, 48], aF: [32, 5, 28, 10] }],
    [{ b: [-13, 22.6], pp: 6, cp: 9, ar: 0.6, nk: 6, nl: 0.6, hd: 9, jaw: 12, ear: 0.9, tl: [-14, -8, 16] }, { fN: [-29, 14, 128, 80], fF: [-22, 13, 128, 74], aN: [24 - st, 0, 84], aF: [29, 0, 50] }],
    [{ b: [-12, 22.2], pp: -2, cp: 14, ar: 2, nk: 8, hd: 9, jaw: 9, ear: 0.9, tl: [-22, -8, 16] }, { fN: [-17, 11, 104, 50], fF: [-9, 12, 92, 34], aN: [6, 3, 124, 76], aF: [29 - st, 0, 88] }],
  ].map(([a, b]) => [d, P(b, P(a)), st]);
}
const CROUCH = P({ b: [-16, 16.6], pp: -6, cp: 8, ar: 1.6, nk: 2, hd: 8, jaw: 4, ear: 0.6, fN: [-20, 0, 50], fF: [-9, 0, 46], aN: [6, 0, 60], aF: [14, 0, 52], tl: [-30, -20, 30] });
// low, hackles up, teeth bared
const BRISTLE = P({ b: [-16, 18.4], pp: -4, cp: 11, ar: 1.8, nk: -4, hd: 6, jaw: 15, ear: 0.9, snarl: 1, hack: 1.15, fN: [-22, 0, 58], fF: [-12, 0, 52], aN: [8, 0, 54], aF: [16, 0, 48], tl: [-6, -24, 10] });
// flat to the ground, the haunches up: the tell of the snatch at his hem
const STALK = P({ b: [-14, 22.6], pp: 30, cp: 30, ar: 0.4, nk: 14, nl: 0, hd: -4, jaw: 4, ear: 0.8, fN: [-20, 0, 72], fF: [-9, 0, 64], aN: [18, 0, 8], aF: [25, 0, 6], tl: [30, 24, 30] });
const SNATCH = P({ b: [-8, 15.4], pp: 4, cp: 10, ar: -0.4, nk: -2, nl: 3.4, hd: 4, jaw: 30, ear: 1, snarl: 1, fN: [-32, 1, 128, 60], fF: [-26, 2, 120, 50], aN: [17, 3, 30, 14], aF: [24, 4, 20, 8], tl: [0, -8, 10] });
// the hem in his teeth, all four feet dug in before him, leaning back on it
const BRACE = P({ b: [-20, 14], pp: -13, cp: 3, ar: 1.4, nk: -24, nl: 3, hd: 4, jaw: 6, ear: 0.9, snarl: 1, hack: 0.6, fN: [-17, 0, 24], fF: [-7, 0, 24], aN: [17, 0, 24], aF: [24, 0, 22], tl: [-8, -26, -10] });
const YELP = P({ b: [-18, 20], yaw: 24, cy: 14, pp: -8, cp: -8, ar: 2.2, nk: 40, ny: -6, hd: -22, hy: -10, hr: -2, jaw: 34, ear: 1, shut: 1, fN: [-23, 0, 62], fF: [-14, 0, 54], aN: [6, 7, 100, 50], aF: [15, 2, 66, 24], tl: [-74, -44, -40], sn: 1, yelp: 1 });
const SIDE = P({ b: [-15, 4.8], yaw: 14, rl: -28, out: 5, pp: 4, cp: 9, nk: 18, nl: -4.4, hd: 12, hr: -8, hy: 10, jaw: 0, ear: 0.62, shut: 1, br: -1, fN: [-28, 0, 180, 180], fF: [-22, 0, 10], aN: [10, 0, 4], aF: [32, 0, 2], tl: [-6, 6, 30] });
const CLIPS = {
  // the trunk stands, so that the coat stands on it; the head sinks and lifts, a breath goes through the ribs, the tail follows
  idle: { loop: 1, keys: () => [[12, I], [9, P({ nk: 12.4, hd: 13.4, tl: [-46, -18, 50] })], [12, P({ br: 0.4, nk: 11, hd: 14, tl: [-46, -16, 48] })], [9, P({ br: 0.4, nk: 15, hd: 11.4, tl: [-45, -18, 52] })], [10, P({ nk: 21, hd: 7, hy: 4, tl: [-43, -22, 56] })], [14, P({ nk: 21, hd: 7.6, hy: 4, tl: [-43, -24, 58] })], [8, P({ nk: 17, hd: 10.4, hy: 3, shut: 1, tl: [-45, -21, 54] })]] },
  // a long rest: the nose goes down to the ground and along it, an ear turns, he looks up
  scent: { keys: () => { const D = P({ b: [-14.6, 23], pp: 2, cp: 15, nk: -30, nl: 1.4, hd: 34, hy: 4, ear: 0.15 }); return [[7, M2(I, D, 0.55)], [10, D], [8, P({ nk: -33, hd: 28, jaw: 2, hy: -2 }, D)], [10, P({ nk: -28, hd: 40, hy: 6 }, D)], [8, P({ nk: -32, hd: 30, jaw: 2, hy: 0, ear: 0.45 }, D)], [8, M2(D, P({ nk: 24, hd: 5, hy: 5 }), 0.6)], [12, P({ b: [-14, 23.9], cp: -1, nk: 26, hd: 4, hy: 6, ear: 0.32 })], [8, P({ b: [-14, 23.8], cp: 1, nk: 20, hd: 9, hy: 4 })]]; } },
  walk: { loop: 1, speed: 0.8, keys: () => pad(8, 5, 0.8) },
  run: { loop: 1, speed: 8 / 3, keys: () => bound(3, 8 / 3) },
  howl: { keys: () => [[5, P({ b: [-14, 22], pp: -4, cp: 8, nk: -6, hd: 24, ear: 0.4 })], [5, M2(P({ cp: 0, nk: 12, hd: 8, jaw: 4, ear: 0.4 }), HOWL, 0.5)], [14, HOWL], [12, P({ nk: 79, hd: -51, jaw: 20, hr: 3, br: -0.3, tl: [-50, -14, 34] }, HOWL)], [6, P({ ruff: 0, shut: 0 }, M2(HOWL, I, 0.6))]], ev: { 2: 'howl' } },
  // the bite: sunk back like a spring, thrown through him with the jaws wide, shut, then a hop back off him
  attack: { keys: () => [[4, P({ snarl: 0 }, M2(I, TELL, 0.55))], [11, TELL], [10, P({ b: [-19.4, 18.4], pp: -12, cp: 16, jaw: 32, hr: 4, tl: [8, -34, -4] }, TELL)],
    [3, P({ b: [-6, 21.4], pp: 2, cp: -4, ar: -0.8, nk: 4, nl: 3.2, hd: 5, jaw: 34, ear: 1, snarl: 1, hack: 0.4, fN: [-31, 3, 138, 66], fF: [-24, 3, 124, 50], aN: [18, 9, 62, 40], aF: [26, 12, 34, 20], tl: [0, -10, 20] })],
    [8, P({ b: [-6, 20.2], pp: 3, cp: 6, ar: 0, nk: -1, nl: 3, hd: 10, hr: 9, jaw: 2, ear: 1, snarl: 1, fN: [-27, 0, 108], fF: [-17, 0, 90], aN: [12, 0, 62], aF: [20, 0, 54], tl: [-8, 4, 20] })],
    [5, P({ b: [-10, 22.4], pp: -10, cp: 4, ar: 2.4, nk: 8, hd: 8, jaw: 6, ear: 0.8, fN: [-13, 3, 66, 10], fF: [-4, 5, 58, 6], aN: [8, 7, 104, 60], aF: [15, 9, 80, 44], tl: [-30, -14, 30] })],
    [5, M2(CROUCH, I, 0.5)]], hit: { 3: [4, -28, 34, 20], 4: [4, -28, 34, 20] } },
  // a rush broken off: the fore feet dug in, a snap at the air, a glare, and away
  feint: { spring: { from: 2.6 }, keys: () => [[4, P({ b: [-15, 19.6], pp: -14, cp: 2, ar: 1.4, nk: 12, hd: 6, jaw: 16, ear: 0.9, fN: [-9, 0, 40], fF: [0, 0, 38], aN: [17, 0, 40], aF: [25, 0, 34], tl: [-10, 0, 0] })], [5, P({ b: [-13, 19], pp: -8, cp: 9, ar: 1, nk: 0, nl: 2, hd: 8, jaw: 1, hack: 0.7, ear: 1, fN: [-13, 0, 50], fF: [-3, 0, 46], aN: [15, 0, 50], aF: [23, 0, 42], tl: [-12, 6, 20] })], [9, P({ b: [-16, 19.2], hack: 0.9, jaw: 14, fN: [-17, 0, 54], fF: [-7, 0, 48], aN: [12, 0, 58], aF: [20, 0, 50] }, BRISTLE)], [6, P({ hack: 0.2 }, M2(BRISTLE, I, 0.6))]] },
  // knocked aside: the forehand flung round and away, a yelp, then he staggers on spread feet with the tail between his legs
  hurt: { keys: () => [[3, YELP], [6, P({ b: [-18, 18.6], yaw: 24, cy: 10, pp: -8, cp: 10, ar: 2.4, nk: -10, hd: 24, hy: -10, hr: -14, jaw: 12, ear: 1, shut: 1, yelp: 1, fN: [-26, 0, 58], fF: [-10, 0, 40], aN: [-1, 0, 84], aF: [14, 0, 50], tl: [-86, -50, -40] })]] },
  death: { keys: () => [[4, P({ b: [-18, 21.6], nk: 48, hd: -26, jaw: 38, aN: [9, 6, 96, 50], aF: [17, 5, 60, 24] }, YELP)],
    [4, P({ b: [-17, 17.4], yaw: 22, rl: -8, pp: -4, cp: 12, ar: 1, nk: 0, hd: 24, hr: -8, jaw: 16, ear: 0.9, shut: 1, fN: [-25, 0, 40], fF: [-14, 0, 34], aN: [0, 0, 104], aF: [12, 0, 60], tl: [-66, -10, 10] })],
    [4, P({ b: [-15, 11.4], yaw: 16, rl: -28, pp: 0, cp: 14, nk: -10, hd: 26, hr: -18, jaw: 12, ear: 0.7, shut: 1, out: 5, fN: [-15, 3, 30], fF: [-16, 0, 24], aN: [16, 4, 46], aF: [19, 0, 30], tl: [-40, 0, 10] })],
    [3, P({ b: [-15, 5.8], cp: 7, nk: 4, hd: 12, jaw: 6, fN: [-26, 3, 160, 150], aN: [13, 3, 20], aF: [30, 5, 14], tl: [-22, 10, 10] }, SIDE)],
    [5, P({ b: [-15, 5.2], nk: 24, hd: 8, jaw: 3, aF: [32, 2, 6], tl: [4, 10, 30] }, SIDE)], [38, SIDE]] },
  jump: { keys: () => [[6, CROUCH], [6, P({ b: [-14, 22], pp: -26, cp: -22, ar: -0.4, nk: 10, hd: 12, jaw: 6, ear: 0.7, fN: [-30, 2, 128, 70], fF: [-24, 4, 120, 60], aN: [10, 13, 116, 70], aF: [17, 17, 88, 50], tl: [-30, 6, 20] })], [6, P({ b: [-14, 24], pp: 12, cp: 16, ar: 0.8, nk: 8, hd: 8, jaw: 6, ear: 0.4, fN: [-26, 13, 110, 60], fF: [-18, 14, 100, 50], aN: [12, 3, 58, 24], aF: [20, 6, 42, 14], tl: [8, 0, 20] })]] },
  land: { spring: { from: 1.4 }, keys: () => [[4, P({ b: [-14, 18], pp: 4, cp: 14, nk: -6, hd: 18, jaw: 3, ear: 0.5, fN: [-20, 0, 50], fF: [-9, 0, 46], aN: [8, 0, 52], aF: [16, 0, 46] })], [6, M2(CROUCH, I, 0.45)]] },
  // a blow at his face finds air: head and shoulders whipped back, a long bound backward, down low, and a held bristling glare
  shy: { spring: { from: -2.4 }, keys: () => [[3, P({ b: [-20, 23], pp: -16, cp: -8, ar: 2.8, nk: 34, nl: -2, hd: 6, jaw: 12, ear: 1, hack: 0.5, fN: [-17, 4, 60, 14], fF: [-8, 5, 52, 10], aN: [8, 5, 92, 50], aF: [16, 9, 70, 40], tl: [-30, -30, 0] })],
    [5, P({ b: [-17, 25], pp: 6, cp: -4, ar: 1.4, nk: 20, hd: 6, jaw: 14, ear: 1, hack: 0.8, fN: [-24, 11, 74, 20], fF: [-15, 13, 66, 14], aN: [13, 9, 58, 30], aF: [22, 11, 44, 20], tl: [-20, -20, -10] })],
    [5, P({ b: [-16, 23], pp: 8, cp: 6, ar: 1.6, nk: 10, hd: 6, jaw: 16, ear: 1, hack: 1, fN: [-25, 4, 60, 10], fF: [-16, 6, 54, 6], aN: [12, 8, 60, 30], aF: [21, 10, 46, 20], tl: [-14, -20, -10] })],
    [4, P({ b: [-17, 16.4], cp: 8, jaw: 12 }, BRISTLE)], [9, BRISTLE], [9, P({ b: [-15.4, 18], nk: -6, nl: 0.8, jaw: 19, hr: 3, tl: [-4, -28, 14] }, BRISTLE)], [6, P({ hack: 0.2 }, M2(BRISTLE, I, 0.6))]] },
  // the snatch at his hem: down flat with the haunches up, a wriggle, a low dart, the jaws shut
  hem: { keys: () => [[6, M2(I, STALK, 0.6)], [9, STALK], [6, P({ b: [-14.8, 22.4], yaw: 21, tl: [34, 34, 40] }, STALK)], [8, P({ b: [-15.6, 20.6], yaw: 14, pp: 25, cp: 26, tl: [24, 10, 10], jaw: 10, snarl: 1 }, STALK)],
    [4, SNATCH], [5, P({ b: [-7, 14.6], nl: 2.6, hd: 8, jaw: 1, fN: [-24, 0, 90], fF: [-16, 0, 78], aN: [18, 0, 30], aF: [25, 0, 24] }, SNATCH)], [7, P({ snarl: 0 }, M2(CROUCH, I, 0.3))]], hit: { 4: [6, -17, 32, 14] } },
  haul: { loop: 1, keys: () => [[5, BRACE], [4, P({ b: [-22, 14.8], pp: -17, cp: -2, nl: 3.6, hd: 0, hr: -9, fN: [-21, 3, 40], fF: [-11, 4, 40], aN: [14, 4, 44, 20], aF: [22, 3, 34, 14] }, BRACE)], [5, P({ b: [-20.6, 13.4], hr: 8, hd: 6, jaw: 8 }, BRACE)]] },
  // lets go: tosses his head up and hops back off it
  slip: { keys: () => [[4, P({ b: [-17, 20.6], pp: -8, cp: -4, nk: 20, hd: -4, jaw: 18, ear: 0.8, fN: [-15, 3, 60, 16], fF: [-6, 4, 56, 12], aN: [10, 5, 84, 40], aF: [18, 8, 60, 30] })], [6, M2(CROUCH, I, 0.3)], [6, M2(CROUCH, I, 0.75)]] },
};
export function bodyOf(S, p) {
  const c = S.che.at(0, 0), q = S.pel.at(0, 0), m = S.head.at(22, 0), e = S.head.at(4, 7), x0 = Math.min(q[0] - 5, c[0] - 7), x1 = Math.max(q[0] + 5, c[0] + 8, m[0]), y0 = Math.min(c[1] - 6, q[1] - 4, e[1], m[1] - 2), up = Math.min(p.fN[1], p.fF[1], p.aN[1], p.aF[1]);
  return [x0, y0, x1 - x0, -up - y0].map(Math.round);
}
export const posesOf = (name) => { const c = CLIPS[name], src = c.keys(); return { src, poses: springs(src, { loop: !!c.loop, ...SPR, ...(c.spring || {}) }), c }; };
export function clipOf(name) {
  const { src, poses, c } = posesOf(name), out = { frames: [], dur: src.map((k) => k[0]), loop: !!c.loop, body: [], tip: [], ...(c.speed ? { speed: c.speed } : {}), ...(c.ev ? { ev: c.ev } : {}) };
  poses.forEach((p) => { const d = draw(p), m = d.S.head.at(25, -4); out.frames.push(d.F); out.body.push(bodyOf(d.S, p)); out.tip.push([Math.round(m[0]), Math.round(m[1])]); }); if (c.hit) out.hit = c.hit; return out;
}
export const NAMES = Object.keys(CLIPS);
export function bakeKind() { const clips = {}; for (const n of NAMES) { clips[n] = clipOf(n); delete clips[n].tip; } return { clips, shots: {} }; }
