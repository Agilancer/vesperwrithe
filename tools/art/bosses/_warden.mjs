// The Row Warden, made again: the figure (tools/art/bosses/boneyards.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the sexton of the Bone Yards, who has dug every grave in them. The Lantern Watch gave him its oxblood coat, and he
// has worn it so long that the hem is the colour of the ground. A giant, but a starved one: long shins, long wrists, a back
// bent by forty years over a spade. A deep hood and two capes on his shoulders, one iron shoulder-plate with the Watch's
// lozenge on it, the ropes he lowers coffins with slung across him, the keys of the vaults and a dead man's bell at his belt. The
// Watch's lantern hangs from a crook strapped to his back. The spade is as long as he is.
// At half his life the lantern goes down on the ground and the hood goes back: there is no face in it, only a skull, and what
// was in the lantern is in the skull now. The coat hangs open on his ribs, and they are lit from inside.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs), two bodies on the one skeleton: p.two 0 the sexton, 1 the skull.
//
// Space: x right, y down, z toward the eye, soles on y = 0, facing +x. A part's own space is [f, u, r].
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { noise, settle, stepUp, rim, hand } from './_figure.mjs';

export const W = 800, H = 560, OX = 390, OY = 520;
const Pic = stage(W, H, OX, OY), { sin, cos, abs, max, min, PI, hypot } = Math;
const FD = PAL.FOES_DEAD_RAW, FG = PAL.FOES_GARRISON_RAW;
export const COAT = FD.hood, HOOD = PAL.PHOBOS.blood, IRON = [...PAL.ENV.iron, PAL.HERO.steel[3]], DARK = [PAL.ARMS.ebony[0], PAL.ARMS.ebony[1], PAL.ARMS.ebony[2], PAL.ARMS.ebony[3], PAL.ARMS.ebony[4]], BZ = PAL.ENV.bronze, WOOD = PAL.ENV.wood, HIDE = PAL.PHOBOS.leather, BONE = PAL.PHOBOS.bone, CLAY = PAL.ENV.earth, ROPE = PAL.PHOBOS.rag, RAG = PAL.ARMS.linen, SOUL = FD.soul, FIRE = PAL.ENV.flame, SKIN = PAL.PHOBOS.ash, TROU = FG.tails;
const CC = [0.13, 0.31, 0.52, 0.73, 0.92], CH = [0.12, 0.3, 0.5, 0.72, 0.92], CD = [0.14, 0.36, 0.6, 0.84], CI = [0.15, 0.36, 0.57, 0.76, 0.89, 0.975], CW = [0.1, 0.24, 0.44, 0.66, 0.88], CL = [0.1, 0.26, 0.46, 0.68, 0.88], CB = [0.12, 0.28, 0.44, 0.62, 0.8, 0.93], CBN = [0.12, 0.26, 0.42, 0.62, 0.86], CE = [0.12, 0.3, 0.5, 0.7, 0.9], CR = [0.14, 0.32, 0.54, 0.78, 0.94], CT = [0.14, 0.34, 0.56, 0.78, 0.95];

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw, lean, bend (the stoop), twist; hy hd hr the head's turn, dip and roll; fN, fF: the soles [x, lift],
// tN, tF their toes up; g: the leading hand on the spade [x, height, z]; sa: where the blade points from it (0 ahead of him, 90 up,
// -90 down); cs: how far the blade swings to the eye; sr: the blade turned round its haft (0 its flat to the eye, 90 edge on);
// l: px of haft between that hand and the blade; d: how far behind it the other hand is; lead: which hand leads ('F' or 'N');
// hN, hF: a hand that is not on the spade [x, height, z]; cN, cF: how far it is shut; lamp: 0 gone, 1 on its crook, 2 in the
// far hand; pa: how far back the crook leans; ls: the lantern's swing; lit: 0 amber, 1 grave light, 2 dark; two: the hood back;
// half: the hood pushed off a skull that still has the coat shut under it; rip: 1 the wrappings pulled off his face in both hands, 2 come away;
// pg: how far up the crook the hand is; jaw: the skull's; eye: 0 out; fan: the skirts thrown out; sag: what hangs, dragged back; breath
export const BASE = { hip: [-12, 129], yaw: 30, lean: 8, bend: 32, twist: 4, hy: -4, hd: -20, hr: 0, fN: [-20, 0], fF: [14, 0], tN: 0, tF: 0, kN: null, kF: null, g: [56, 138, 10], sa: -88, cs: 0, sr: 0, l: 107, d: 9, lead: 'F', hN: null, hF: null, eN: [-1, -0.35, 0.5], eF: [-0.4, -0.9, -0.6], cN: 1, cF: 1, pN: null, pF: null, lamp: 1, pa: 16, ls: 0, lit: 0, two: 0, jaw: 0, eye: 1, fan: 0, sag: 0, breath: 0, spade: 1, nk: 0, flat: 0, load: 0, deep: 0, ps: 0, pb: 0, pg: 66, half: 0, rip: 0 };
export const P = (o) => ({ ...BASE, ...o });
const TH = 66, SH = 64, ANK = 9, UPA = 57, FOA = 57, HS = 1.16;
export const HAFT = 116, BLADE = 54;

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean * 0.5), ch = frameOf(pel.at(0, 12, 0), p.yaw + p.twist, p.lean + p.bend);
  const hf = frameOf(ch.at(13 + p.nk * 0.4, 66 + p.nk, 0), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd, [0, 0, 0], p.hr), hd = { ...hf, at: (f, u, r = 0) => hf.at(f * HS, u * HS, r * HS), inv: (q) => V.mul(hf.inv(q), 1 / HS) };
  const cy = cos(p.yaw * rad), sy = sin(p.yaw * rad), knee = [cy, -0.2, sy * 0.8];
  const leg = (r, f, toe, kd) => { const top = pel.at(0, -3, r), a = toe * rad, ank = [f[0] - 5 * cos(a), -(f[1] + ANK + 8 * max(0, sin(-a))), r * cy * 1.5], k = ik3(top, ank, TH, SH, kd ? [kd[0] * cy, -kd[1], sy * 0.8 * kd[0]] : knee), dn = V.unit(V.sub(k.end, k.mid)), fw = V.unit(V.add([cy, 0, sy], dn, -V.dot([cy, 0, sy], dn))), sd = V.unit(V.cross(dn, fw)), ft = frameOf(k.end, p.yaw * 0.8, -toe); return { top, knee: k.mid, end: k.end, dn, fw, ft, sd: sd[2] < 0 ? V.mul(sd, -1) : sd }; };
  const b = p.breath * 0.6, sN = ch.at(2, 52 + b, 28), sF = ch.at(2, 52 + b, -28), a = p.sa * rad, s = p.cs * rad, u = [cos(a) * cos(s), -sin(a), cos(a) * sin(s)];
  const arm = (top, w, e) => { const k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)) }; }, hw = (h) => [h[0], -h[1], h[2]];
  const L = p.lead === 'F', [sL, eL, sR, eR] = L ? [sF, p.eF, sN, p.eN] : [sN, p.eN, sF, p.eF], freeL = L ? p.hF : p.hN, freeR = L ? p.hN : p.hF; let g0 = hw(p.g);
  if (p.spade) for (let i = 0; i < 10; i++) { if (!freeL) g0 = arm(sL, g0, eL).wr; if (!freeR) g0 = V.add(arm(sR, V.add(g0, u, -p.d), eR).wr, u, p.d); }   // (neither arm is ever longer than it is: the spade comes to the hands)
  const aL = arm(sL, freeL ? hw(freeL) : g0, eL), aR = arm(sR, freeR ? hw(freeR) : V.add(g0, u, -p.d), eR);
  let n = V.add([0, 0, 1], u, -u[2]); if (V.len(n) < 0.1) n = [0, 1, 0]; n = V.unit(n); const m = V.unit(V.cross(u, n)), r = p.sr * rad, BN = p.flat ? V.unit(V.cross(u, [0, -1, 0])) : V.add(V.mul(n, cos(r)), m, sin(r)), BX = V.unit(V.cross(u, BN));   // (BN: the way the blade's flat looks; BX: across it)
  return { p, pel, ch, hd, lN: leg(10, p.fN, p.tN, p.kN), lF: leg(-10, p.fF, p.tF, p.kF), aN: L ? aR : aL, aF: L ? aL : aR, g0, u, BN, BX };
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => max(0, V.dot(n, HV)) ** k;
export const plain = (R, cuts, dv = 0, sp = 0) => (q, n, v) => ({ R, v: v + dv + (sp ? glint(n, 22) * sp : 0), cuts });
const iron = (dv = 0) => (q, n, v) => ({ R: IRON, v: v * 0.86 + glint(n, 26) * 0.26 + dv, cuts: CI });
const wood = (a, d, dv = 0, sd = 1) => (q, n, v) => { const t = V.dot(V.sub(q, a), d), g = noise(t * 0.05, (q[0] - q[2]) * 0.7, sd); return { R: WOOD, v: v * 0.94 + dv + (g > 0.72 ? -0.14 : g < 0.2 ? 0.08 : 0), cuts: CW }; };
// wool, heavy and old: broad light, a worn patch here and there; wet earth climbs it from the hem (k: how high the mud stands, world px)
const wool = (R, cuts, dv = 0, sd = 1, mud = 0, worn = 0.2) => (q, n, v) => { const g = noise(q[0] * 0.07 + q[2] * 0.05, q[1] * 0.06, sd), h = -q[1]; if (mud && h < mud * (0.5 + noise(q[0] * 0.13 + q[2] * 0.1, 3, sd + 9))) return { R: CLAY, v: v * 0.8 + dv + 0.02, cuts: CE }; return { R, v: v + dv + (g - 0.5) * worn, cuts }; };

// ---------------------------------------------------------------- the legs: trousers bound under the knee, a digger's boots
function legs(S, l, far, add) {
  const nm = far ? 'F' : 'N', dv = far ? -0.13 : 0, k = far ? 0.95 : 1, { knee, end, dn, fw, sd, ft } = l, dt = V.unit(V.sub(knee, l.top)), at = (t, f = 0, s = 0) => V.add(V.add(V.add(knee, dn, t), fw, f), sd, s), fr = { F: fw, U: V.mul(dn, -1), N: sd };
  add('thigh' + nm, [cone(l.top, V.add(knee, dt, -3), 10.5 * k, 7.4 * k, 0), ell(at(-1, 1), [7.6 * k, 8 * k, 7.2 * k], fr, 3), cone(at(2), at(20, -1), 7 * k, 6.4 * k, 4)], (q, n, v) => { const t = V.dot(V.sub(q, knee), dn), f = noise(t * 0.16, V.dot(q, sd) * 0.2, 6); return { R: TROU, v: v * 0.9 - 0.05 + dv + (f - 0.5) * 0.22, cuts: CT }; });
  // the binding: cord wound twice under the knee
  add('bind' + nm, [ell(at(13), [8.6 * k, 2, 8.6 * k], fr, 0), ell(at(17.4), [8.4 * k, 1.8, 8.4 * k], fr, 0)], plain(ROPE, CR, dv), { eps: 0.4 });
  // the boot: a tall leg of hide, turned over at the top, a foot like a barge, an iron plate under the instep where the spade is trodden
  const F = (f, u, r = 0) => ft.at(f, u, r), mud = (q, n, v) => { const u = ft.inv(q)[1], g = noise(q[0] * 0.22, q[2] * 0.22 + q[1] * 0.2, far ? 8 : 7); return g > 0.62 - max(0, -u - 2) * 0.05 || u < -7 ? { R: CLAY, v: v * 0.9 + dv, cuts: CE } : { R: HIDE, v: v * 0.92 + dv + glint(n, 16) * 0.2, cuts: CL }; };
  add('boot' + nm, [cone(at(26, -0.5), at(SH - 5, -0.5), 8.6 * k, 7.4 * k, 0), ell(F(-3, -2), [9.6 * k, 7.6 * k, 7.8 * k], ft, 4), ell(F(9, -4), [15 * k, 6 * k, 8 * k], ft, 5), ell(F(19, -5), [9.4 * k, 5 * k, 8 * k], ft, 4)], mud, { keep: (x, y, z) => ft.inv([x, y, z])[1] > -8.2 });
  add('welt' + nm, [box(F(6, -7.4), [20.5 * k, 1.7, 8.6 * k], ft, 1, 0)], plain(CLAY, CE, dv - 0.12));
  add('bootop' + nm, [ell(at(27), [9.8 * k, 3.4, 9.6 * k], fr, 0)], plain(HIDE, CL, dv + 0.06, 0.1), { eps: 0.4 });
  void end;
}

// ---------------------------------------------------------------- the coat
// cloth hung from a ring: folds side by side, each a taper from its place on the ring to its place on the hem. The hem's line is cut by
// `cut(i, q)`: past it there is nothing
const hang = (ringA, ringB, n, r0, r1, k = 5) => Array.from({ length: n }, (_, i) => { const c = cone(ringA(i), ringB(i), r0, r1, k); c.i = i; return c; });
const nearest = (T, q) => { let b = 1e9, w = T[0]; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return w; };
const along = (c, q) => V.dot(V.sub(q, c.a), c.d) / c.l2;
function coat(S, add) {
  const { ch, pel, p } = S, c = (f, u, r = 0) => ch.at(f, u, r), b = p.breath * 0.7, two = p.two, w = wool(COAT, CC, 0, 4), front = (q) => { const [f, u, r] = ch.inv(q); return f > 4 && r > -6 && r < 9 && u < 50 ? [f, u, r] : null; };
  if (!two) {
    add('body', [ell(c(-5, 44), [18 + b, 24, 25 + b], ch, 0), cone(c(-2, 26), pel.at(0, 4), 14.6, 12, 8), ell(c(5, 36), [12.6 + b, 21, 18], ch, 6)], (q, n, v) => { const [f, , r] = ch.inv(q), m = w(q, n, v); return f > 5 && (abs(r - 9) < 0.8) ? { ...m, d: -2 } : f > 5 && r > 9.6 && r < 11.6 ? { ...m, d: 1 } : m; });
    const B = []; for (let i = 0; i < 4; i++) for (const r of [4, -5]) B.push(ell(c(17 + b - i * 0.4 - (i === 0 ? 1.5 : 0), 48 - i * 11, r), [1.6, 2.1, 2.1], ch, 0)); add('buttons', B, (q, n, v) => ({ R: BZ, v: v + 0.16, cuts: CB, fix: 1 }), { eps: 0.4 });
  } else {
    // the coat is open to the belt: his ribs in it, a light behind them
    add('hollow', [ell(c(-3, 38), [15, 26, 20], ch, 0)], (q, n, v) => { const [, u, r] = ch.inv(q), k = hypot((u - 34) / 27, r / 20); return { R: SOUL, v, i: max(1, min(4, Math.floor(4.5 - k * 3.4))), fix: 1 }; }, { noShadow: true });
    const R = [], sp = []; for (let i = 0; i < 6; i++) { const u = 50 - i * 8, k = [0.8, 1, 1.06, 1, 0.86, 0.66][i]; for (const s of [-1, 1]) { const A = []; for (let j = 0; j <= 5; j++) { const g = (j / 5) * PI * 0.62 + 0.5; A.push(c(-6 + 21 * k * -cos(g) * 1 + 2, u - j * 1.3, s * 19 * k * sin(g))); } for (let j = 0; j < 5; j++) R.push(cone(A[j], A[j + 1], 2.4, 2.1, 1)); } }
    for (let i = 0; i < 5; i++) sp.push(box(c(16.5 - i * 0.6, 46 - i * 8.5, 0), [2, 3.6, 2.6], ch, 1, 1)); add('ribs', R, plain(BONE, CBN, -0.05), { eps: 0.4, selfSeam: 1.2 }); add('stern', sp, plain(BONE, CBN, 0.02), { eps: 0.4 });
    add('spine', [cone(c(-6, 20), pel.at(-3, 2), 5, 6, 0), ell(pel.at(0, 2), [11, 7, 14], pel, 4)], plain(BONE, CBN, -0.16));
    // what is left of it on his back and down both sides, and the far lapel turned out
    const hole = [cone(c(16, 62, 2), c(17, -6, 2), 11, 15, 0)];
    add('body', [ell(c(-6, 42), [19, 25, 28], ch, 0), cone(c(-5, 26), pel.at(-2, 4), 17, 14.6, 8)], (q, n, v) => { const [f] = ch.inv(q), m = w(q, n, v); return f > 6 ? { ...m, R: DARK, cuts: CD } : m; }, { holes: hole, keep: (x, y, z) => { const [f, u, r] = ch.inv([x, y, z]); return f < 7 + 3 * sin(u * 0.4 + r * 0.2); } });
  }
  void front;
  // the belt, a hand's breadth of hide, and its iron
  add('belt', [ell(pel.at(0, 9), [18.6, 5.6, 19], pel, 0)], (q, n, v) => { const u = pel.inv(q)[1]; return { R: HIDE, v: v + 0.12, cuts: CL, d: u > 12.4 || u < 5.8 ? -1 : 0, fix: 1 }; }, { keep: (x, y, z) => { const u = pel.inv([x, y, z])[1]; return u > 4.6 && u < 13.6; } });
  add('buckle', [box(pel.at(18, 9, 3), [2.4, 5.4, 5.6], pel, 1, 0)], (q, n, v) => { const [, u, r] = pel.inv(q); return { R: IRON, v: v + 0.12, cuts: CI, d: abs(u - 9) < 2.2 && abs(r - 3) < 2.4 ? -3 : 0, fix: 1 }; });
}
// the skirts: from the belt to the shin, the folds deep, open in front; over a lifted thigh they lie on it
function skirts(S, add) {
  const { pel, p, lN, lF } = S, N = 15, A0 = 24, ang = (i) => (A0 + ((360 - 2 * A0) * i) / (N - 1)) * rad, len = 88, two = p.two, dx = -p.sag;
  const dirAt = (i) => { const a = ang(i); return [cos(a), sin(a)]; };   // (forward, and to his near side: i runs from the front round by the near hip to the front again)
  const top = (i) => { const [f, r] = dirAt(i); return pel.at(f * 12, 5, r * 15); };
  const thigh = (l, r) => { const d = V.sub(l.knee, l.top), fwd = (d[0] * cos(p.yaw * rad) + d[2] * sin(p.yaw * rad)); void r; return max(0, fwd); };
  const kN = thigh(lN), kF = thigh(lF), hem = (i) => { const [f, r] = dirAt(i), out = 1 + p.fan * 0.6, back = clamp(0.5 - f * 0.5), side = r > 0 ? kN : kF, push = max(0, f + 0.5) * side * 0.78, h = hash(i, 3), t = pel.at(0, 8), L = len + back * 12 + h * 5 - p.fan * 12 - push * 0.16;
    const F = [cos(p.yaw * rad), 0, sin(p.yaw * rad)], Nn = [-F[2], 0, F[0]], o = V.add(V.add(V.mul(F, f * (18 + 7 * p.fan) * out + push), Nn, r * (25 + 4 * p.fan) * out), [dx * (0.5 + back * 0.6), L, 0]); return V.add(t, o); };
  const T = hang(top, hem, N, 5, 7.4, 5), cutAt = (c) => 1 + 0.02 - (two ? 0.05 + 0.2 * hash(c.i, 7) : 0.03 * hash(c.i, 7)), ctr = (q) => pel.at(0, pel.inv(q)[1], 0), w = wool(COAT, CC, 0, 5, 44, 0.09);
  // (what is seen through the opening in front is the lining of the back of it)
  const inner = (q, n) => V.dot(n, V.sub(q, ctr(q))) < -2;
  add('skirts', T, (q, n, v) => { const c = nearest(T, q), t = along(c, q), m = w(q, n, v); if (inner(q, n)) return { R: DARK, v: v * 0.7, cuts: CD }; const patch = !two && c.i === 4 && t > 0.42 && t < 0.62; return patch ? { R: TROU, v: v * 0.9, cuts: CT, d: t < 0.44 || t > 0.6 ? -1 : 0 } : m; }, { selfSeam: 3, keep: (x, y, z) => { const c = nearest(T, [x, y, z]), t = along(c, [x, y, z]); return t < cutAt(c) - 0.035 * abs(sin(x * 0.55 + c.i * 2 + z * 0.3)); } });
}
// two capes over his shoulders, one on the other, the hem of the lower at his elbow; where an arm goes, its side of them goes
function capes(S, add) {
  const { ch, p, aN, aF } = S, two = p.two, up = (a) => { const d = V.unit(V.sub(a.el, a.top)); return V.unit([d[0] * (d[1] < 0 ? 0.5 : 1), max(d[1], 0.5), d[2]]); }, dn = up(aN), df = up(aF);   // (an arm that goes up does not take the cape up with it: it hangs from the shoulder)
  for (const [j, u0, rf, rr, L, m, R, cuts, dv] of [[0, 56, 14, 19, 47, 17, COAT, CC, 0.06], [1, 61, 12, 14, 27, 15, HOOD, CH, -0.06]]) {
    const ang = (i) => ((i + 0.5) / m) * PI * 2, T = hang((i) => { const a = ang(i); return ch.at(cos(a) * rf * 0.7 - 3, u0 + 3, sin(a) * rr * 0.7); }, (i) => { const a = ang(i), f = cos(a), r = sin(a), side = clamp((abs(r) - 0.35) / 0.5), d = r > 0 ? dn : df, h = hash(i, j, 5), out = V.unit(V.add(V.mul(ch.F, f * 0.8), ch.N, r)), base = ch.at(f * rf - 3, u0 - 4, r * rr);
      const fall = V.unit(V.add(V.add([0, 1, 0], out, 0.42), [-p.sag * 0.02, 0, 0])), way = V.unit(V.add(V.mul(fall, 1 - side * 0.85), V.add(V.mul(d, 1), out, 0.34), side * 0.85)); return V.add(base, way, L * (0.92 + h * 0.16)); }, m, 6.4, 7.4, 6);
    const w = wool(R, cuts, dv, 11 + j), cut = (c) => 1.04 - (two ? 0.3 * hash(c.i, j, 9) : 0.05 * hash(c.i, j, 9));
    add('cape' + j, T, (q, n, v) => { const c = nearest(T, q), t = along(c, q); const o = w(q, n, v); return t > cut(c) - 0.09 ? { ...o, R: j ? HOOD : DARK, cuts: j ? CH : CD, v: j ? o.v * 0.6 : o.v + 0.1 } : t > cut(c) - 0.17 ? { ...o, v: o.v + 0.1 } : o; }, { selfSeam: 2.6, keep: (x, y, z) => { const c = nearest(T, [x, y, z]); return along(c, [x, y, z]) < cut(c) - 0.03 * abs(sin(x * 0.6 + y * 0.4 + c.i)) && !(two && ch.inv([x, y, z])[0] > 9); } });
  }
}
// the Watch's one plate, on the near shoulder: three lames and a boss with its lozenge
export function plate(S, add) {
  const { ch, aN } = S, d = V.unit(V.sub(aN.el, aN.top)), o = V.add(aN.top, V.unit(V.add(V.mul(ch.N, 1), ch.U, 0.7)), 6), n = V.unit(V.add(V.add(ch.N, ch.U, 0.55), d, 0.1)), f = V.unit(V.cross(d, n)), fr = { F: f, U: V.unit(V.cross(n, f)), N: n };
  const L = []; [[-6, 15.6, 11, 12], [5, 15.8, 6.4, 13], [12.4, 15, 6, 12.6], [19.4, 13.6, 5.6, 11.8]].forEach(([t, a, b, c]) => L.push(ell(V.add(o, d, t), [a, b, c], { F: f, U: V.mul(d, -1), N: V.unit(V.cross(f, V.mul(d, -1))) }, 0)));
  add('plate', L, (q, m, v) => { const c = nearest(L, q), t = V.dot(V.sub(q, c.c), d) / c.rb; return t > 0.52 && c !== L[0] ? { R: IRON, v, i: t > 0.78 ? 1 : 5, fix: 1 } : { R: IRON, v: v * 0.84 + glint(m, 20) * 0.3 - 0.02, cuts: CI }; }, { selfSeam: 1, eps: 0.6 });
  const c = V.add(V.add(o, d, -5), fr.N, 12.4), e = { F: V.unit(V.add(f, d)), U: V.unit(V.sub(f, d)), N: fr.N }; add('lozenge', [box(c, [4.6, 4.6, 1.8], e, 0.8, 0)], (q, m, v) => ({ R: BZ, v: v + 0.2, cuts: CB, fix: 1 }), { eps: 0.4 });
}
// the ropes he lowers them with: two turns from the near shoulder to the far hip, a hank of it hanging at the end
function ropes(S, add) {
  if (S.p.two) return; const { ch, pel, p } = S, O = []; for (const k of [0, 1]) { const A = []; for (let i = 0; i <= 12; i++) { const t = i / 12, f = 19.6 - 6 * abs(t - 0.45), r = lerp(20 - k * 5, -17, t), u = lerp(58, 12 - k * 5, t); A.push(V.mix(ch.at(f - (t < 0.12 ? (0.12 - t) * 80 : 0) - (t > 0.86 ? (t - 0.86) * 60 : 0) + 1.2, u, r), pel.at(f - (t > 0.86 ? (t - 0.86) * 60 : 0), u - 12, r), clamp((t - 0.7) / 0.3) * 0.5)); } for (let i = 0; i < 12; i++) O.push(cone(A[i], A[i + 1], 2.4, 2.4, 0)); }
  add('rope', O, (q, n, v) => { const [f, u, r] = ch.inv(q); void f; return { R: ROPE, v: v + 0.04, cuts: CR, d: ((u * 1.2 - r * 0.9 + 400) % 4.6) < 1.3 ? -1 : 0 }; }, { eps: 0.5 }); void p;
}
// at his belt: the ring of keys, and the bell
export function bellOf(add, b0, bd, k = 1, name = 'bell') {
  const bf = { F: V.unit(V.cross(bd, [0, 0, 1])), U: V.mul(bd, -1), N: [0, 0, 1] }; add(name, [cone(V.add(b0, bd, 5 * k), V.add(b0, bd, 15 * k), 3.4 * k, 6.2 * k, 0), ell(V.add(b0, bd, 17 * k), [7.6 * k, 1.9 * k, 7.6 * k], bf, 1), ell(V.add(b0, bd, 20 * k), [2 * k, 2.4 * k, 2 * k], bf, 0), cone(b0, V.add(b0, bd, 6 * k), 1.3 * k, 1.3 * k, 0)], (q, n, v) => { const t = V.dot(V.sub(q, b0), bd) / k; return { R: BZ, v: v + 0.1 + glint(n, 16) * 0.3, cuts: CB, d: t > 10 && t < 11.2 ? -1 : 0 }; }, { eps: 0.5 });
}
function belt(S, add, mk) {
  const { pel, p } = S, sw = clamp(-p.sag * 0.03, -0.8, 0.8), k0 = pel.at(7, 6, 22), dn = V.unit([sw, 1, 0.05]), X = V.unit(V.cross(dn, [0, 0, 1])), O = []; for (let i = 0; i < 12; i++) { const a = (i / 12) * PI * 2, b = ((i + 1) / 12) * PI * 2, c = V.add(k0, dn, 7); O.push(cone(V.add(V.add(c, X, cos(a) * 6), dn, sin(a) * 6), V.add(V.add(c, X, cos(b) * 6), dn, sin(b) * 6), 1.2, 1.2, 0)); }
  [[-0.5, 20], [0.1, 23], [0.6, 18]].forEach(([a, L]) => { const d = V.unit(V.add(dn, X, a * 0.8)), s = V.add(V.add(k0, dn, 12), X, a * 6), e = V.add(s, d, L); O.push(cone(s, e, 1.3, 1.3, 0)); O.push(box(V.add(V.add(e, d, -3), X, 2.2), [2.6, 2.4, 1], { F: X, U: d, N: [0, 0, 1] }, 0.4, 0)); }); add('keys', O, (q, n, v) => ({ R: BZ, v: v + 0.06 + glint(n, 14) * 0.2, cuts: CB }), { eps: 0.4 });
  if (!p.nobell) bellOf(add, pel.at(-10, 5, 21.5), V.unit([sw * 0.8, 1, 0])); void mk;
}

// ---------------------------------------------------------------- the arms
// a hand with nothing on it: a knot of wrist, four long bones to the knuckles with the dark between them, two joints to a finger, a thumb.
// As `hand` in _figure.mjs: w the wrist, D along it, N where the palm looks, c how far it is shut
// (fat: how much there is on the bones; a glove has 1.7)
export function bonehand(w, D, N, c, k = 1, fat = 1) {
  const X = V.unit(V.cross(D, N)), at = (d, s, n) => V.add(V.add(V.add(w, D, d * k), X, s * k), N, n * k), O = [ell(at(1, 0, 0), [2.4 * k, 3 * k, 2 * k], { F: D, U: X, N }, 1)];
  for (let i = 0; i < 4; i++) { const s = (i - 1.5) * 3.3, L = [5.8, 6.8, 6.4, 5][i] * k, a1 = (10 + 78 * c) * rad, a2 = (24 + 160 * c) * rad, b = at(10.4 - abs(i - 1.4) * 0.6, s, 0), d1 = V.add(V.mul(D, cos(a1)), N, sin(a1)), d2 = V.add(V.mul(D, cos(a2)), N, sin(a2)), m = V.add(b, d1, L), e = V.add(m, d2, L * 0.9);
    const r = k * fat; O.push(cone(at(1.6, s * 0.52, -0.2), b, 0.86 * r, 1.04 * r, 0)); O.push(ell(b, [1.5 * r, 1.36 * k * min(fat, 1.36), 1.5 * r], { F: D, U: X, N }, 0)); O.push(cone(b, m, 1.12 * r, 1.04 * r, 0)); O.push(ell(m, [1.3 * r, 1.24 * k * min(fat, 1.4), 1.3 * r], { F: D, U: X, N }, 0)); O.push(cone(m, e, 1.04 * r, (fat > 1 ? 0.86 : 0.6) * r, 0)); }
  const b = at(2.4, -3.4, 0.8), m = V.add(V.add(V.add(b, D, 4.4 * k), N, (2.6 + c * 1.6) * k), X, -1.4 * k), e = V.add(V.add(m, D, (3.8 - c) * k), X, (1.6 + c * 3.4) * k); O.push(cone(b, m, 1.2 * k * fat, 1.1 * k * fat, 0)); O.push(cone(m, V.add(e, N, 0.8 * k), 1.1 * k * fat, 0.66 * k * fat, 0)); return O;
}
function arms(S, a, far, add, c, N, dirH) {
  const nm = far ? 'F' : 'N', dv = far ? -0.12 : 0, k = far ? 0.95 : 1, two = S.p.two, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, bs = V.unit(V.sub(d1, d2));
  const slv = (q, n, v) => { const e = V.sub(q, a.el), t = V.dot(e, d2), s = V.dot(e, bs), g = noise(t * 0.07 + 3, q[2] * 0.12, far ? 5 : 6), w = t - s * 0.9, fold = [-6, 5, 16].some((j) => abs(w - j - s * 0.12) < 1.1 && s < 5) && abs(t) < 28; return { R: COAT, v: v + dv + (g - 0.5) * 0.22 + ([-6, 5, 16].some((j) => w > j + 1 && w < j + 4 && s < 4) ? 0.1 : 0), cuts: CC, d: fold ? -1 : 0 }; };
  const end = two ? -20 : -21; add('sleeve' + nm, [ell(a.top, [11.4 * k, 11.4 * k, 11.4 * k], S.ch, 0), cone(V.add(a.top, d1, 3), a.el, 10 * k, 7.6 * k, 4), cone(a.el, V.add(a.wr, d2, end), 7.6 * k, 8.2 * k, 3)], slv, two ? { keep: (x, y, z) => V.dot(V.sub([x, y, z], a.wr), d2) < end + 5 - 4 * abs(sin(x * 0.7 + y * 0.6)) } : {});
  let D = dirH || V.unit(V.add(d2, N, 0.16)); const Nn = V.unit(V.add(N, D, -V.dot(N, D)));
  if (!two) {
    // the red cuff turned back, short; the wrist bound in linen, two turns of it; the glove
    add('cuff' + nm, [cone(V.add(a.wr, d2, -28), V.add(a.wr, d2, -18), 8.6 * k, 9 * k, 0)], (q, n, v) => { const t = V.dot(V.sub(q, a.wr), d2); return { R: HOOD, v: v + dv - 0.04, cuts: CH, d: t > -19.4 || abs(t + 26.4) < 0.8 ? -1 : 0 }; }, { holes: [cone(V.add(a.wr, d2, -20), V.add(a.wr, d2, -6), 7 * k, 7.6 * k, 0)] });
    const wf = { F: bs, U: V.mul(d2, -1), N: V.unit(V.cross(bs, V.mul(d2, -1))) }; add('wrap' + nm, [cone(V.add(a.wr, d2, -21), V.add(a.wr, d2, -4), 5.4 * k, 4.8 * k, 0), ell(V.add(a.wr, d2, -14.4), [6.2 * k, 2.5, 6.2 * k], wf, 0), ell(V.add(a.wr, d2, -8.6), [6 * k, 2.4, 6 * k], wf, 0)], plain(RAG, [0.2, 0.42, 0.66, 0.9], dv - 0.08), { eps: 0.4, selfSeam: 1 });
    add('hand' + nm, bonehand(V.add(a.wr, D, c > 0.8 ? -7 : -3), D, Nn, c, 1.5 * k, 1.7), plain(HIDE, CL, dv - 0.02, 0.16), { eps: 0.4, selfSeam: 0.9, ao: 0.7 });
  } else {
    add('bones' + nm, [cone(V.add(a.wr, d2, -28), V.add(a.wr, d2, -2), 3.4 * k, 3 * k, 0), cone(V.add(V.add(a.wr, d2, -26), bs, 5), V.add(V.add(a.wr, d2, -3), bs, 2.6), 2.6 * k, 2.2 * k, 0), ell(V.add(a.wr, d2, -1), [5, 4.4, 4.8], S.ch, 2)], plain(BONE, CBN, dv - 0.06), { eps: 0.4, selfSeam: 1 });
    add('hand' + nm, bonehand(V.add(a.wr, D, c > 0.8 ? -6 : -2), D, Nn, c, 1.5 * k), plain(BONE, CBN, dv + 0.02, 0.1), { eps: 0.3, selfSeam: 1, ao: 0.6 });
  }
}

// ---------------------------------------------------------------- the head
function head(S, add, mk) {
  const h = S.hd, p = S.p, two = p.two || p.half, a = (f, u, r = 0) => h.at(f, u, r), E = (c, r, k = 0, fr = h) => ell(c, r.map((q) => q * HS), fr, k * HS), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS);
  add('neck', [cone(S.ch.at(3, 54), a(-3, -6), two ? 5.4 : 9, two ? 4.6 : 7.6, 0)], two ? plain(BONE, CBN, -0.16) : plain(COAT, CC, -0.14));
  const eyes = two ? [E(a(12.6, 2.2, 5.8), [6, 4.9, 4.5]), E(a(12.6, 2.2, -5.4), [6, 4.9, 4.2])] : [E(a(12.6, 2.4, 5.4), [5, 3.9, 3.9]), E(a(12.6, 2.4, -5.2), [5, 3.9, 3.7])];
  if (!two) {
    // a long pale face a good way back in the dark of the hood; a grey cloth wound over the mouth of it against the smell
    add('face', [E(a(1, 5), [10.6, 12, 9.4]), E(a(8.6, -0.6), [3.4, 5.4, 7.2], 3), K(a(10.4, 3.6), a(14.6, -4.4), 2, 2.5, 2), E(a(8.6, 6.4), [4.6, 2.2, 7.6], 2)], (q, n, v) => { const [, u] = h.inv(q); return { R: SKIN, v: v * 0.92 + (u > 7 ? -0.16 : 0.04), cuts: [0.16, 0.32, 0.5, 0.68, 0.86] }; }, { holes: eyes });
    add('sock', [E(a(6.8, 2.4), [4.2, 4, 7.6])], (q, n, v) => ({ R: DARK, v: 0, i: 0, fix: 1 }), { noShadow: true });
    for (const r of [5.6, -5]) add('eye' + r, [E(a(11.4, 2.2, r), [1.5, 1.35, 1.6])], (q, n, v) => ({ R: p.lit === 1 ? SOUL : FIRE, v, i: p.eye ? (p.lit === 1 ? 4 : 3) : 0, fix: 1 }), { noShadow: true, eps: 0.3 });
    const M = []; [[-3.2, 10.8, 12.8], [-8.4, 10.6, 12.2], [-13.4, 10, 10.6]].forEach(([u, rr, rf], i) => { for (let k = 0; k < 9; k++) { const g = ((k / 8) * 2 - 1) * 1.9, g2 = (((k + 1) / 8) * 2 - 1) * 1.9; if (k === 8) break; M.push(K(a(rf * cos(g) - 0.5 + (i === 0 ? 1.4 : 0), u + 1.6 * sin(g * 1.4 + i), rr * sin(g)), a(rf * cos(g2) - 0.5 + (i === 0 ? 1.4 : 0), u + 1.6 * sin(g2 * 1.4 + i), rr * sin(g2)), 3.5, 3.5, 1)); } });
    add('cloth', M, (q, n, v) => { const [f, u, r] = h.inv(q); return { R: RAG, v: v * 0.8 - 0.05 + (noise(r * 0.3 + f * 0.2, u * 0.9, 4) - 0.5) * 0.24, cuts: [0.2, 0.42, 0.66, 0.9] }; }, { selfSeam: 1.4 });
    // the hood: deep, its brow overhanging, a peak to the back of it fallen over
    const HO = [E(a(-3, 4), [15.6, 17.4, 15]), E(a(2, 9), [15.4, 13, 13.4], 5), K(a(-12, 13), a(-24, 4), 8, 2.4, 6), E(a(-5, -9), [14, 9, 15.4], 6)];
    // (its edge is one hem from cheek to cheek over the brow; under that the wrappings go round the outside of it)
    const BR = []; for (let i = 0; i < 11; i++) { const q = (g) => a(9.4 + 2.6 * sin(g) + (cos(g) < 0 ? 0.6 : 0), 0.8 + 13.8 * sin(g), 11.8 * cos(g)), g = -0.2 + (i / 11) * (PI + 0.7), g2 = -0.2 + ((i + 1) / 11) * (PI + 0.7); BR.push(K(q(g), q(g2), 2.5, 2.5, 1)); } add('brim', BR, plain(HOOD, CH, -0.02), {});
    add('hood', HO, (q, n, v) => { const [f, u, r] = h.inv(q), g = noise(f * 0.09 + r * 0.05, u * 0.1, 3), e = f > 9.6 && abs(u - 1) < 17; return { R: HOOD, v: v * 0.96 + (g - 0.5) * 0.22, cuts: CH, d: e && f < 11.2 ? -1 : 0 }; }, { holes: [E(a(14, 0.4), [15, 13.2, 10.6])], keep: (x, y, z) => h.inv([x, y, z])[0] < 13.6 });
    add('gape', [E(a(-1, 1), [11.6, 14, 11.6])], (q) => ({ R: DARK, v: 0, i: 0, fix: 1 }), { noShadow: true });
  } else {
    const jf = frameOf(h.at(0, -5), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd + p.jaw, [0, 0, 0], p.hr), J = (f, u, r = 0) => jf.at(f * HS, (u + 5) * HS, r * HS);
    const bone = (dv) => (q, n, v) => { const [f, u, r] = h.inv(q), c = noise(f * 0.18 + 4, u * 0.18 + r * 0.1, 9); return { R: BONE, v: v * 0.9 + 0.06 + dv + (c - 0.5) * 0.14 + glint(n, 18) * 0.14, cuts: CBN, d: dv === 0 && u > 6 && (abs(r - 1.2 * sin(f * 1.7)) < 0.42 || (abs(f - 1 - 1.1 * sin(r * 1.9)) < 0.42 && abs(r) > 1.6)) ? -1 : 0 }; };   // (the seams of it, over the crown and across)
    const nose = K(a(14, -1.4), a(17, -5), 1.6, 2.5);
    add('skull', [E(a(-2.6, 8), [14.4, 12.6, 11.4]), E(a(7.4, 7.4), [6, 4.2, 9.4], 4), E(a(8.8, -2.6, 0), [5.4, 7.4, 6.6], 4), K(a(2, -1.4, 8.6), a(9.6, -2.8, 7.4), 2, 2.4, 2), K(a(2, -1.4, -8.6), a(9.6, -2.8, -7.4), 2, 2.4, 2)], bone(0), { holes: [...eyes, nose] });
    add('teeth', [box(a(11.4, -10.4, 0), [4 * HS, 2.7 * HS, 5 * HS], h, 1, 0)], (q, n, v) => { const [f, , r] = h.inv(q), t = ((r + f * 0.6 + 60) % 2.6); return { R: BONE, v: v + 0.1, cuts: CBN, d: t < 0.75 ? -2 : 0 }; }, { eps: 0.4 });
    add('jaw', [K(J(0, -5, 8.4), J(3.4, -13, 7.4), 2.2, 2.7, 1), K(J(3.4, -13, 7.4), J(12, -17, 2.8), 2.7, 3, 2), K(J(0, -5, -8.4), J(3.4, -13, -7.4), 2.2, 2.7, 1), K(J(3.4, -13, -7.4), J(12, -17, -2.8), 2.7, 3, 2), E(J(11.6, -16.2), [3.6, 3, 4.4], 2, jf)], bone(-0.04));
    add('teeth2', [box(J(10.6, -13.6, 0), [3.6 * HS, 1.9 * HS, 4.4 * HS], jf, 1, 0)], (q, n, v) => { const [f, , r] = h.inv(q), t = ((r + f * 0.6 + 61) % 2.6); return { R: BONE, v: v + 0.02, cuts: CBN, d: t < 0.75 ? -2 : 0 }; }, { eps: 0.4 });
    // the light in it: white at the back of the sockets, green to the rim of them; and down the throat
    const lit = p.eye ? 1 : 0, glow = (q) => { const [, u, r] = h.inv(q), k = min(hypot(u - 2.2, r - 5.4), hypot(u - 2.2, r + 5.2)); return { R: lit ? SOUL : DARK, v: 0, i: lit ? (k < 1.9 ? 5 : k < 3.2 ? 4 : 3) : 0, fix: 1 }; };
    add('light', [E(a(5.4, 2.2), [4.4, 5.4, 9]), E(a(9, -3.6), [3, 3, 3])], glow, { noShadow: true, eps: 0.4 }); add('throat', [E(a(4, -9), [5, 5, 6])], () => ({ R: lit ? SOUL : DARK, v: 0, i: lit ? 1 : 0, fix: 1 }), { noShadow: true });
    // a few long hairs of him left; and the hood in a heap behind his neck
    const HR = []; for (let i = 0; i < 4; i++) { const s = 1, b = a(-6 - (i % 4) * 2.4, 15 - (i % 4) * 2.2, s * (6 + (i % 3) * 1.6)), m = V.add(b, V.unit([-0.7 - p.sag * 0.04, 0.8, s * 0.3]), 14), e = V.add(m, V.unit([-0.16 - p.sag * 0.06, 1, 0]), 13 + (i % 3) * 5); HR.push(cone(b, m, 1.5, 1.4, 0)); HR.push(cone(m, e, 1.4, 0.5, 0)); } add('hair', HR, plain(SKIN, [0.2, 0.36, 0.54, 0.7, 0.86], 0.06), { eps: 0.4, selfSeam: 1 });
    if (p.two) { const c = (f, u, r = 0) => S.ch.at(f, u, r), CO = []; for (let i = 0; i < 9; i++) { const g = -PI * 0.72 + (i / 8) * PI * 1.44, g2 = -PI * 0.72 + ((i + 1) / 8) * PI * 1.44; if (i < 8) CO.push(cone(c(-7 - 13 * cos(g), 62 + 3 * cos(g), 17 * sin(g)), c(-7 - 13 * cos(g2), 62 + 3 * cos(g2), 17 * sin(g2)), 7.4, 7.4, 3)); } CO.push(cone(c(-19, 60), c(-27, 44), 8, 3.4, 6)); add('cowl', CO, wool(HOOD, CH, -0.02, 3), { selfSeam: 2 }); }
    else {   // the hood thrown half back off it: it stands up behind the crown, its mouth to the sky
      const b = frameOf(S.ch.at(5, 60), p.yaw + p.twist + p.hy * 0.5, p.lean + p.bend + p.hd - 46), B = (f, u, r = 0) => b.at(f * HS, u * HS, r * HS); add('hood', [E(B(-6, 6), [14.6, 16, 15.4], 0, b), E(B(-2, 12), [13.4, 11, 13.6], 5, b), K(B(-15, 12), B(-27, 0), 8, 2.4, 6), E(B(0, -7), [15, 8, 16], 6, b)], wool(HOOD, CH, 0, 3), { holes: [E(B(9, 5), [15, 13.6, 11.6], 0, b)] });
      add('lining', [E(B(-3, 4), [11, 13, 12], 0, b)], plain(DARK, CD, -0.2), { noShadow: true });
    }
  }
  if (p.rip) {   // long grey strips of it, from his face to his fists (or gone from his face, and still coming away behind them)
    const O = [], put = (A, r) => { for (let i = 0; i + 1 < A.length; i++) O.push(cone(A[i], A[i + 1], r, r, 3)); };
    for (const [w, s] of [[S.aN.wr, 1], [S.aF.wr, -1]]) for (let j = 0; j < 2; j++) { const e0 = a(9 - j * 3, -2 - j * 8, s * (6 + j)), A = [], L = p.rip === 1 ? 1 : [0.6, 0.38][j]; for (let i = 0; i <= 6; i++) { const t = i / 6; A.push(V.add(V.mix(w, e0, t * L), [0, 1, 0], p.rip === 1 ? sin(t * PI) * (2 + j * 11) : (j * 14 - 8) * sin(t * 2.6) + 5 * sin(t * 6 + j * 2))); } put(A, 4.4 - j * 0.9); }
    add('rags', O, (q, n, v) => ({ R: RAG, v: v * 0.74 - 0.08 + (noise(q[0] * 0.12, q[1] * 0.3, 4) - 0.5) * 0.2, cuts: [0.2, 0.42, 0.66, 0.9], d: (q[0] * 0.8 + q[1] * 0.6 + 900) % 9 < 1.4 ? -1 : 0 }), { eps: 0.4 });
  }
  mk.eye = a(13, 2.4, 5.4); mk.crown = a(-2, 22); mk.face = a(12, -4);
}

// ---------------------------------------------------------------- the lantern, and the crook it hangs from
export function lantern(add, top, d, lit, k = 1) {
  const dn = V.unit(d), X = V.unit(V.cross(dn, [0.05, 0.02, 1])), Z = V.unit(V.cross(X, dn)), fr = { F: X, U: V.mul(dn, -1), N: Z[2] < 0 ? V.mul(Z, -1) : Z }, at = (x, t, z = 0) => V.add(V.add(V.add(top, dn, t * k), fr.F, x * k), fr.N, z * k), O = [];
  for (let i = 0; i < 8; i++) { const a = (i / 8) * PI * 2, b = ((i + 1) / 8) * PI * 2; O.push(cone(at(4 * cos(a), 4 + 4 * sin(a)), at(4 * cos(b), 4 + 4 * sin(b)), 1.1 * k, 1.1 * k, 0)); }
  O.push(cone(at(0, 9), at(0, 17), 3 * k, 10.4 * k, 0)); O.push(box(at(0, 19), [11 * k, 1.8 * k, 10 * k], fr, 0.8, 0)); O.push(box(at(0, 45), [11 * k, 2.4 * k, 10 * k], fr, 0.8, 0)); O.push(ell(at(0, 48.4), [4 * k, 2.2 * k, 4 * k], fr, 0)); for (const x of [-9, 9]) for (const z of [-8, 8]) O.push(box(at(x, 32, z), [1.6 * k, 13 * k, 1.6 * k], fr, 0.6, 0)); O.push(box(at(0, 32, 8.6), [0.9 * k, 13 * k, 0.8 * k], fr, 0.3, 0));
  add('lant', O, iron(0.02), { eps: 0.4 }); const R = lit === 1 ? SOUL : FIRE;
  add('glass', [box(at(0, 32), [8 * k, 12.4 * k, 7.4 * k], fr, 1, 0)], (q) => { const e = V.sub(q, at(0, 36)), x = V.dot(e, fr.F) / k, u = V.dot(e, fr.U) / k, r = hypot(x * 1.15, u > 0 ? u * 0.62 : u * 1.1); return lit === 2 ? { R: IRON, v: 0, i: x > -3 ? 0 : 1, fix: 1 } : { R, v: 0, i: r < 2.8 ? 5 : r < 5 ? 4 : r < 7.6 ? 3 : lit === 1 ? 2 : 2, fix: 1 }; }, { noShadow: true, eps: 0.4 });
  return at(0, 32);
}
export function pole(add, foot, u, mk, o = {}) {
  const L = o.L ?? 116, at = (t, h = 0) => V.add(V.add(foot, u, t), o.side || [-1, 0, 0], h); add('pole', [cone(at(0), at(L), 2.9, 2.5, 0)], wood(foot, u, 0.02, 9)); const A = []; for (let i = 0; i <= 9; i++) { const g = (i / 9) * PI * 0.94; A.push(at(L + sin(g) * 11, 11 - cos(g) * 11)); }
  const O = []; for (let i = 0; i < 9; i++) O.push(cone(A[i], A[i + 1], 2.5, 2.3, 1)); add('poleiron', [...O, cone(at(L - 5), at(L + 3), 3.4, 3.2, 0)], iron(0.06), { eps: 0.5 }); return A[9];
}
function light(S, add, mk) {
  const { ch, p, aF } = S; if (p.lamp) { const a = (90 + p.pa) * rad, u = V.unit([cos(a), -sin(a), -0.05]), foot = V.mix(ch.at(-22, 16, -18), V.add(aF.wr, u, -p.pg), p.pb), g = p.ps * PI, e = pole(add, foot, u, mk, { L: 126, side: [-cos(g), 0, sin(g)] }); mk.pole = V.add(foot, u, 78); if (p.lamp === 1) mk.lamp = lantern(add, V.add(e, [0, 1, 0]), [sin(p.ls * rad), cos(p.ls * rad), 0], p.lit); else mk.lamp = null; add('strap', [ell(V.add(foot, u, 6), [5.4, 2.6, 5.4], ch, 0), ell(V.add(foot, u, 32), [5.2, 2.6, 5.2], ch, 0)], plain(HIDE, CL, 0.1), { eps: 0.5 }); }
  if (p.lamp === 2) mk.lamp = lantern(add, V.add(aF.wr, [2, 2, 2]), [sin(p.ls * rad), cos(p.ls * rad), 0], p.lit, 1.06);
}

// ---------------------------------------------------------------- the spade
// from the hand that leads: the haft back to its T, the straps down on to it, and a blade a man could lie on
export function spade(add, g0, u, BN, BX, l, mk, o = {}) {
  const at = (t, s = 0, n = 0) => V.add(V.add(V.add(g0, u, t), BX, s), BN, n), E = -(HAFT - l), fr = { F: u, U: BX, N: BN };
  add('haft', [cone(at(E), at(l + 4), 3.3, 3.7, 0)], (q, n, v) => { const t = V.dot(V.sub(q, g0), u) - E; return t > 26 && t < 58 ? { R: HIDE, v: v + 0.04, cuts: CL, d: ((t + 60) % 5) < 1.4 ? -1 : 0, fix: 1 } : wood(g0, u, 0.05, 9)(q, n, v); });
  add('tee', [cone(at(E, -11), at(E, 11), 3.4, 3.4, 0), cone(at(E + 10, 0), at(E, -9), 2.2, 2.2, 1), cone(at(E + 10, 0), at(E, 9), 2.2, 2.2, 1)], wood(at(E), BX, 0.08, 6)); add('teeiron', [ell(at(E, -11.6), [3.9, 2, 3.9], fr, 0), ell(at(E, 11.6), [3.9, 2, 3.9], fr, 0)], iron(0.08), { eps: 0.4 });
  // the straps and the tread along the top of the blade
  add('socket', [cone(at(l - 24), at(l + 3), 4.3, 5.2, 0), box(at(l + 2), [2.4, 17.5, 2.8], fr, 0.8, 1), cone(at(l + 2), at(l + 20), 4.6, 1.6, 1)], iron(-0.06), { eps: 0.5 });
  // (its outline: square in the shoulder, a little waisted, then in to a point)
  const wd = (t) => (t < 0 ? 0 : t < 26 ? 16.6 - 1.6 * sin((t / 26) * PI) : 16.6 * Math.pow(max(0, 1 - ((t - 26) / (BLADE - 26)) ** 1.8), 0.72)), loc = (q) => { const e = V.sub(q, g0); return [V.dot(e, u) - l, V.dot(e, BX), V.dot(e, BN)]; };
  add('blade', [box(at(l + BLADE / 2), [BLADE / 2 + 1, 18, 1.7], fr, 0.8, 0)], (q, n, v) => { const [t, s] = loc(q), e = wd(t) - abs(s), lit = V.dot(BX, LIGHT) * s + V.dot(u, LIGHT) * (t - 26) * 0.7 > 0; const dirt = t > 14 && noise(t * 0.12, s * 0.12, 5) > 0.66 - (o.mud || 0); if (e < 2.3) return { R: IRON, v, i: lit ? 6 : 4, fix: 1 }; if (dirt) return { R: CLAY, v: v * 0.86 + 0.06, cuts: CE }; return { R: IRON, v: v * 0.6 + 0.1 + (abs(u[2]) > 0.8 ? 0.2 : 0) + (s * V.dot(BX, LIGHT) > 0 ? 0.13 : -0.04) + (noise(t * 0.2, s * 0.09, 8) - 0.5) * 0.16, cuts: CI }; }, { keep: (x, y, z) => { const [t, s] = loc([x, y, z]); return t > -1 && abs(s) < wd(t); }, eps: 0.5 });
  if (o.load) { const N = BN[1] > 0 ? -1 : 1, c = []; [[26, 0, 7, 15], [18, 6, 6, 9], [34, -5, 5, 9], [24, -8, 8, 8], [30, 6, 9, 8]].forEach(([t, s, n, r]) => c.push(ell(at(l + t, s, n * N), [r, r * 0.8, r * 0.8], fr, 3))); add('load', c, (q, n, v) => ({ R: CLAY, v: v + (noise(q[0] * 0.2, q[1] * 0.2 + q[2] * 0.1, 4) - 0.5) * 0.4, cuts: CE }), { selfSeam: 1.4 }); }
  mk.tip = at(l + BLADE - 1); mk.blade = at(l + 24); mk.tee = at(E); return at;
}

// ---------------------------------------------------------------- all of him
export const STEP = stepUp([COAT, HOOD, IRON, HIDE, WOOD, BONE.slice(0, 5), CLAY, ROPE, TROU, SKIN, DARK, BZ]);
export function build(p) {
  const S = solve(p), mk = {}, G = [], add = (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });
  legs(S, S.lF, true, add); legs(S, S.lN, false, add); coat(S, add); skirts(S, add); belt(S, add, mk); ropes(S, add); if (p.lamp) light(S, add, mk);
  const L = p.lead === 'F', onF = p.spade && !p.hF, onN = p.spade && !p.hN, grip = (a) => { const x = V.cross(S.u, a.d); return V.unit(V.len(x) < 0.2 ? [0, 0, 1] : x); }; void L;
  // (a hand on the haft is shut round it: its palm across the wood, its knuckles off it)
  // (and where the haft lies in the picture it is the back of the near hand that is seen, and the fingers of the far one)
  const palm = (a) => { const n = V.unit(V.cross(S.u, grip(a))), m = V.dot(n, a.d) < 0 ? V.mul(n, -1) : n; if (abs(S.u[2]) > 0.6) return m; const q = V.unit([-S.u[1], S.u[0], 0]); return V.unit(V.add(V.mul(q, V.dot(q, a.d) < 0 ? -1 : 1), m, 0.35)); }, hold = (a, far) => { if (abs(S.u[2]) > 0.6) return grip(a); const n = V.unit(V.cross(S.u, palm(a))); return (n[2] > 0) === far ? n : V.mul(n, -1); };
  arms(S, S.aF, true, add, p.cF, p.pF || (onF ? hold(S.aF, true) : V.unit([0.1, 0.3, 1])), onF ? palm(S.aF, 1) : null); capes(S, add); if (!p.two) plate(S, add); arms(S, S.aN, false, add, p.cN, p.pN || (onN ? hold(S.aN, false) : V.unit([0.1, 0.3, -1])), onN ? palm(S.aN) : null);
  head(S, add, mk); if (p.spade) spade(add, S.g0, S.u, S.BN, S.BX, p.l, mk, { mud: p.mud, load: p.load });
  mk.footN = S.lN.end; mk.footF = S.lF.end; mk.hip = S.pel.at(0, 6); mk.chest = S.ch.at(0, 40); mk.handN = S.aN.wr; mk.handF = S.aF.wr; return { S, G, mk };
}
// what the blade leaves in the air: a crescent, hard-edged, no longer than the last of its way. Q: [x, height] of the point, oldest first
export function crescent(L, Q, tones, w0 = 15, from = 0.25, OX0 = OX, OY0 = OY) {
  const T = new Img(L.w, L.h), n = Q.length - 1, o = Q.reduce((s, q) => [s[0] + q[0] / (n + 1), s[1] + q[1] / (n + 1)], [0, 0]), at = (t) => { const f = min(n - 1e-6, t * n), i = Math.floor(f), u = f - i, a = Q[max(0, i - 1)], b = Q[i], c = Q[i + 1], d = Q[min(n, i + 2)]; return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
  const m = at(0.5), a0 = at(0), a1 = at(1), sg = ((a1[0] - a0[0]) * (m[1] - a0[1]) - (a1[1] - a0[1]) * (m[0] - a0[0])) > 0 ? -1 : 1; void o;   // (its thick side is the inside of the bend)
  for (let i = 0; i <= 1800; i++) { const t = i / 1800, [x, h] = at(t), [x2, h2] = at(min(1, t + 0.004)), [x3, h3] = at(max(0, t - 0.004)), l = hypot(x2 - x3, h2 - h3) || 1, nx = (-(h2 - h3) / l) * sg, ny = ((x2 - x3) / l) * sg, w = w0 * Math.pow(t, 1.4); for (let s = 0; s <= w; s += 0.5) { const k = s / w0, c = tones[k < 0.2 ? 0 : k < 0.5 ? 1 : 2]; if (t < from + k * 0.6) continue; T.px(Math.round(OX0 + x + nx * s), Math.round(OY0 - h - ny * s), typeof c === 'number' ? c : C(c)); } }
  for (let k = 0; k < T.d.length; k++) if (T.d[k] && !L.d[k]) L.d[k] = T.d[k];
}
function crumbs(L, k = 140) { const { w, h, d } = L, seen = new Uint8Array(d.length), st = []; for (let i = 0; i < d.length; i++) { if (!d[i] || seen[i]) continue; const c = [i]; seen[i] = 1; st.push(i); while (st.length) { const j = st.pop(), x = j % w; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const q = j + dy * w + dx; if (q < 0 || q >= d.length || x + dx < 0 || x + dx >= w || seen[q] || !d[q]) continue; seen[q] = 1; c.push(q); st.push(q); } } if (c.length < k) for (const j of c) d[j] = 0; } void h; }
const KEEP = new Set([...FIRE.slice(2), ...SOUL.slice(2)].map((c) => (typeof c === 'number' ? c : C(c))));
export function paint(p) {
  const { G, mk } = build(p), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); clipBelow(L, OY + (p.deep ? 40 : 1)); F.finish(); settle(L, KEEP); crumbs(L);
  if (p.smear) crescent(L, p.smear, p.hot ? [FIRE[5], FIRE[4], FIRE[3]] : [IRON[6], IRON[5], IRON[4]], p.sw ?? 15, p.tail ?? 0.25);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [Math.round(q[0]), Math.round(q[1])]; return { layers: { body: L }, at };
}
