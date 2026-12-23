// The Plague Rook, made again: the figure (tools/art/bosses/rookeries.mjs bakes it). Skipped by tools/bake_packs.mjs.
//
// WHO HE IS: the plague doctor who walked the tenement roofs on stilts when the sickness came, and stayed up there with the
// rooks when the last house was shut. A heron of a man: two long stilts strapped to his shins, a stooped back under a
// mantle of rook's feathers, his head thrust out before it under a doctor's wide hat, and the long pale beak that was a
// mask once. A black waxed coat cut in tails like folded wings, green vials at his belt, and in his far hand the crook he
// leans on, an iron hook to it and the bell they rang before the dead-cart.
// At half his life coat and hat go: under them he is all rook. A gaunt grey back, a crest of quills, two rotten wings with
// feathers out of them, and a beak that opens.
//
// HOW HE IS MADE: solid masses on a skeleton (_solid.mjs), two bodies on the one skeleton: p.wing 0 the coat, 1 the wings.
//
// Space: x right, y down, z toward the eye, stilts' points on y = 0, facing +x. A part's own space is [f, u, r].
import { Img, C, clamp, lerp, hash } from '../px.mjs';
import { Frame, LIGHT, clipBelow } from '../rig.mjs';
import * as PAL from '../palette.mjs';
import { V, frameOf, ik3, ell, cone, box, dist, rad, stage } from './_solid.mjs';
import { noise, skinOf, settle, stepUp, rim, crack } from './_figure.mjs';

export const W = 800, H = 560, OX = 390, OY = 520;
const Pic = stage(W, H, OX, OY);
const IRON = [...PAL.ENV.iron, PAL.HERO.steel[3]], BZ = PAL.ENV.bronze, WOOD = PAL.ENV.wood, HIDE = PAL.PHOBOS.leather, BONE = PAL.PHOBOS.bone, COAT = [PAL.ARMS.ebony[0], PAL.ARMS.ebony[1], PAL.ARMS.ebony[2], PAL.ARMS.ebony[3], PAL.ARMS.ebony[4], PAL.PHOBOS.ash[4]], LINE = PAL.ARMS.plum;
// a rook is not black: blue-black where the moon lies on it, violet where it slides off
const BLUE = [PAL.ENV.iron[0], PAL.ENV.iron[1], PAL.ENV.iron[2], PAL.ENV.iron[3], PAL.ENV.iron[4], PAL.ENV.iron[5]], VIOL = [...PAL.ARMS.obsidian, PAL.ARMS.obsidian[4]], RAG = PAL.ARMS.linen, GREEN = PAL.PHOBOS.necro, EYE = PAL.ENV.flame, SKIN = PAL.PHOBOS.ash, GUL = PAL.ARMS.plum, HERB = PAL.PHOBOS.grave, STILT = PAL.PHOBOS.rag, BOOT = [...PAL.HERO.leather, PAL.PHOBOS.leather[5]];   // (stilts of grey old wood and boots of oxblood: of all he carries only the crook is warm)
const CSTILT = [0.12, 0.28, 0.48, 0.7, 0.9], CBOOT = [0.14, 0.34, 0.56, 0.76, 0.93];
const CF = [0.17, 0.4, 0.6, 0.78, 0.94], CCOAT = [0.1, 0.28, 0.52, 0.76, 0.95], CBONE = [0.12, 0.26, 0.42, 0.62, 0.86], CIRON = [0.15, 0.36, 0.57, 0.76, 0.89, 0.975], CWOOD = [0.1, 0.24, 0.44, 0.66, 0.88], CHIDE = [0.1, 0.26, 0.46, 0.68, 0.88], CBZ = [0.12, 0.28, 0.44, 0.62, 0.8, 0.93], CSKIN = [0.08, 0.22, 0.4, 0.6, 0.82], CRAG = [0.14, 0.34, 0.58, 0.84];

// ---------------------------------------------------------------- the pose
// hip [x, height]; yaw, lean, bend (the hunch), twist, hy hd hr the head's turn, dip and roll; fN, fF: the stilts' points [x,
// lift]; g: where the far hand has the crook [x, height, z]; ca: the crook's fall (0 level before him, -90 straight up);
// cs: how far it swings to the eye; ck: the hook turned round the shaft; hN, hF: a hand by itself [x, height, z]; tN: the near hand on the shaft too, px along it from the far one;
// fan: the coat thrown open; wrap: folded round him; sag: what hangs, dragged back; jaw: the beak open; up, out, bk: his wings, their lift
// in degrees, how far spread (0 to 1) and swept back; dark: the eye is out; crook 0: it is not in his hand
export const BASE = { hip: [-22, 192], yaw: 30, lean: 12, bend: 38, twist: 4, hy: -10, hd: -42, hr: 0, fN: [-34, 0], fF: [14, 0], g: [106, 184, -26], ca: -79, cs: 0, ck: 0, hN: [40, 166, 40], tN: null, eN: [-1, -0.5, 0.5], eF: [-0.5, -0.8, -0.8], cN: 0.3, cF: 1, fan: 0, wrap: 0, sag: 0, jaw: 0, cr: 0, nk: 0, sl: 0, kd: null, up: 0, out: 0, bk: 0, dark: 0, breath: 0, crook: 1, wing: 0 };
export const P = (o) => ({ ...BASE, ...o });
const TH = 54, SHN = 48, LOW = 154, UPA = 50, FOA = 52, HS = 1.2, TAIL0 = 170, NECK0 = 96;   // (the far hand holds it NECK px below the hook)

export function solve(p) {
  const pel = frameOf([p.hip[0], -p.hip[1], 0], p.yaw, p.lean * 0.5), ch = frameOf(pel.at(0, 14, 0), p.yaw + p.twist, p.lean + p.bend);
  const hf = frameOf(ch.at(15 + p.nk * 0.35, 66 + p.nk, 0), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd, [0, 0, 0], p.hr), hd = { ...hf, at: (f, u, r = 0) => hf.at(f * HS, u * HS, r * HS), inv: (q) => V.mul(hf.inv(q), 1 / HS) };
  const cy = Math.cos(p.yaw * rad), sy = Math.sin(p.yaw * rad), knee = [cy, -0.25, sy * 0.8];
  const leg = (r, f, kd) => { const top = pel.at(0, -4, r), k = ik3(top, [f[0], -f[1], r * cy * 1.5], TH, LOW, kd ? [kd[0] * cy, -kd[1], sy * 0.8 * kd[0]] : knee), dn = V.unit(V.sub(k.end, k.mid)), fw = V.unit(V.add([cy, 0, sy], dn, -V.dot([cy, 0, sy], dn))), sd = V.unit(V.cross(dn, fw)); return { top, knee: k.mid, end: k.end, dn, fw, sd: sd[2] < 0 ? V.mul(sd, -1) : sd, ank: V.add(k.mid, dn, SHN) }; };
  const sN = ch.at(3, 46, 27), sF = ch.at(3, 46, -27), a = p.ca * rad, s = p.cs * rad, u = [Math.cos(a) * Math.cos(s), Math.sin(a), Math.cos(a) * Math.sin(s)];
  const arm = (top, w, e) => { const k = ik3(top, w, UPA, FOA, [e[0], -e[1], e[2]]); return { top, el: k.mid, wr: k.end, d: V.unit(V.sub(k.end, k.mid)) }; }, hw = (h) => [h[0], -h[1], h[2]];
  let g0 = hw(p.g); if (!p.hF) for (let i = 0; i < 8; i++) { g0 = arm(sF, g0, p.eF).wr; if (p.tN !== null && !p.freeN) g0 = V.add(arm(sN, V.add(g0, u, p.tN), p.eN).wr, u, -p.tN); }
  let c1 = V.unit(V.add([1, 0, 0], u, -u[0])); if (Math.abs(u[0]) > 0.96) c1 = V.unit(V.add([0, 1, 0], u, -u[1])); const c2 = V.unit(V.cross(u, c1)), kr = p.ck * rad, HK = V.add(V.mul(c1, Math.cos(kr)), c2, Math.sin(kr));   // (HK: the way the hook looks)
  return { p, pel, ch, hd, lN: leg(11, p.fN, p.kN || p.kd), lF: leg(-11, p.fF, p.kF || p.kd), aN: arm(sN, p.tN !== null ? V.add(g0, u, p.tN) : hw(p.hN), p.eN), aF: arm(sF, p.hF ? hw(p.hF) : g0, p.eF), g0, u, HK, HN: V.unit(V.cross(u, HK)) };
}

// ---------------------------------------------------------------- what each is made of
const HV = V.unit([LIGHT[0], LIGHT[1], LIGHT[2] + 1]), glint = (n, k) => Math.max(0, V.dot(n, HV)) ** k;
const plain = (R, cuts, dv = 0, o = {}) => (q, n, v) => ({ R, v: v + dv + (o.sp ? glint(n, 26) * o.sp : 0), cuts });
const iron = (dv = 0) => (q, n, v) => ({ R: IRON, v: v * 0.86 + glint(n, 30) * 0.24 + dv, cuts: CIRON });
const wood = (a, d, dv = 0, sd = 1, R = WOOD, cuts = CWOOD) => (q, n, v) => { const t = V.dot(V.sub(q, a), d), g = noise(t * 0.05, (q[0] - q[2]) * 0.7, sd); return { R, v: v * 0.94 + dv + (g > 0.72 ? -0.14 : g < 0.2 ? 0.08 : 0), cuts }; };

// ---------------------------------------------------------------- feathers
// one: from its root the way it lies, len long and wid across, its face the way nrm looks
const feather = (root, d, nrm, len, wid, o = {}) => { const F = V.unit(d), U = V.unit(V.add(nrm, F, -V.dot(nrm, F))), N = V.unit(V.cross(F, U)), q = ell(V.add(root, F, len / 2), [len / 2, o.th ?? 1.5, wid / 2], { F, U, N }, 0); q.fe = { root, F, N, len, wid, ...o }; return q; };
// a coat of them: which feather, how far down it and how far across: the quill a lighter line, the lee side darker, the end lit
const plumage = (list, dv = 0) => (q, n, v) => { let b = 1e9, w = null; for (const c of list) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } const f = w.fe, e = V.sub(q, f.root), t = V.dot(e, f.F) / f.len, s = V.dot(e, f.N) / (f.wid / 2), R = f.R || (f.wing ? (f.h < 0.34 ? VIOL : f.h < 0.74 ? BLUE : COAT) : f.i % 5 < 2 ? VIOL : BLUE), lee = V.dot(f.N, LIGHT) > 0 ? -s : s;
  const quill = Math.abs(s) < 0.9 / (f.wid / 2) && t < 0.8 && f.wid > 7, barb = f.wid > 8 && ((t * f.len + Math.abs(s) * f.wid * 0.7 + f.i * 3) % 13) < 1.1 && Math.abs(s) > 0.35;
  return { R, v: v * 0.92 + dv + (f.dv || 0) + (lee > 0.15 ? -0.09 : 0.03) + (t > 0.78 ? 0.1 : t < 0.35 ? -0.08 : 0), cuts: CF, d: quill ? 1 : barb ? -1 : 0, fix: quill }; };
const mantle = (S) => { const { ch, p } = S, O = []; let i = 0;
  // rows from the skirts of it up to the collar, each lying on the one below: how high on the back, how wide, how long
  const rows = [[10, 25, 33, 40, 13, 13], [20, 27, 36, 38, 13, 13], [30, 27, 37, 35, 12.5, 13], [40, 25, 35, 31, 12, 12], [49, 21, 30, 26, 11, 11], [57, 15, 22, 21, 9.5, 10], [62, 11, 16, 19, 9, 10], [66, 6, 9, 17, 8.5, 8]];
  rows.forEach(([u, rf, rr, L, w, n], j) => { for (let k = 0; k < n; k++) { const a = (-168 + (336 * (k + (j & 1) * 0.5)) / n) * rad, h = hash(k, j, 3), c = -Math.cos(a), s = Math.sin(a); if (c > 0.62 && j < 4) continue;   // (open at the breast)
      const root = ch.at(c * rf - 6, u, s * rr), out = V.unit(V.add(V.mul(ch.F, c / rf), ch.N, s / rr)), lie = V.unit(V.add(V.add(V.mul(ch.U, -1), out, 0.36 + p.fan * 0.5 + h * 0.12), [-0.12 * p.sag * 0.1 - 0.1, 0.5, 0])); O.push(feather(root, lie, V.add(out, ch.U, 0.25), L * (0.88 + h * 0.3), w * (0.9 + hash(k, j, 4) * 0.25), { i: i++, dv: (hash(k, j, 5) - 0.5) * 0.16, th: 2 })); } });
  return O; };

// ---------------------------------------------------------------- the legs: a man's, wrapped, and what they are strapped to
// (how far toward the moon a thing on a rod stands: its lit edge, whichever way the rod leans)
const edge = (q, o, d) => { const e = V.sub(q, o), l = Math.hypot(d[0], d[1]) || 1, x = -d[1] / l, y = d[0] / l, s = x * LIGHT[0] + y * LIGHT[1] > 0 ? 1 : -1; return (e[0] * x + e[1] * y) * s; };
function legs(S, l, far, add) {
  const low = far && S.p.kc ? { keep: (x, y) => y > -S.p.kc } : {};   // (bent double, his far knee must not stand up out of his own back)
  const nm = far ? 'F' : 'N', dv = far ? -0.14 : 0, k = far ? 0.96 : 1, { knee, ank, dn, fw, sd } = l, at = (t, f = 0, s = 0) => V.add(V.add(V.add(knee, dn, t), fw, f), sd, s), dt = V.unit(V.sub(knee, l.top)), fr = { F: fw, U: V.mul(dn, -1), N: sd }, wrap = (q, n, v) => { const t = V.dot(V.sub(q, knee), dn), b = (t + V.dot(V.sub(q, knee), fw) * 0.45 + 200) % 8.5; return { R: RAG, v: v * 0.8 - 0.06 + dv + (noise(q[0] * 0.16, q[1] * 0.16, 4) - 0.5) * 0.16, cuts: CRAG, d: b < 1.2 ? -1 : 0 }; };
  add('thigh' + nm, [cone(l.top, V.add(knee, dt, -4), 9.6 * k, 6.4 * k, 0)], (q, n, v) => ({ R: COAT, v: v + dv - 0.04 + (noise(q[0] * 0.1, q[1] * 0.1, 7) - 0.5) * 0.14, cuts: CCOAT }), low);
  add('shin' + nm, [cone(at(0, 1), at(SHN - 4, 0), 6.4 * k, 4.2 * k, 0), cone(at(8, -3.4), at(26, -2.4), 5.4 * k, 3.4 * k, 4), ell(at(0, 2), [6.6 * k, 7 * k, 6.4 * k], fr, 3)], wrap, low);
  // the stilt: a squared pole from the knee down, on the outer side of the shin; its foot-block, its iron shoe
  const L = LOW, o = at(-8, 1, 7.5), e = at(L - 17, 0, 1.2), pd = V.unit(V.sub(e, o)), pl = V.len(V.sub(e, o)), pf = { F: V.unit(V.add(fw, pd, -V.dot(fw, pd))), U: V.mul(pd, -1), N: V.unit(V.cross(pd, fw)) };
  add('pole' + nm, [box(V.mix(o, e), [3.1 * k, pl / 2, 3 * k], pf, 1, 0)], (q, n, v) => { const t = V.dot(V.sub(q, o), pd), f = V.dot(V.sub(q, o), pf.F), cut = t > 70 && t < 116 && ((t % 5.6) < 1.5) && f > -1.6; const m = wood(o, pd, dv + 0.02, far ? 3 : 2, STILT, CSTILT)(q, n, v); return edge(q, o, pd) > 1.5 ? { R: STILT, v, i: far ? 3 : 4, fix: 1 } : cut ? { R: STILT, v, i: 0, fix: 1 } : m; });   // (a notch for every house he shut)
  add('shoe' + nm, [cone(at(L - 26, 0, 1.6), at(L - 12, 0, 0.8), 4.4 * k, 3.9 * k, 0), cone(at(L - 13, 0, 0.8), at(L - 1, 0, 0), 4 * k, 0.8, 0)], (q, n, v) => { const t = V.dot(V.sub(q, knee), dn) - L + 26; if (edge(q, at(L - 26, 0, 1.6), dn) > 1.9 - Math.max(0, t - 14) * 0.16) return { R: IRON, v, i: far ? 4 : 5, fix: 1 }; return { R: IRON, v: v * 0.9 + glint(n, 24) * 0.2 + dv, cuts: CIRON, d: Math.abs(t - 3) < 1 || Math.abs(t - 13) < 1 ? -2 : 0 }; });
  // straps round shin and pole, each with its buckle
  const st = []; for (const t of [12, 34]) st.push(ell(at(t, 0, 3.4), [8.4 * k, 2.6, 10 * k], fr, 0)); add('strap' + nm, st, (q, n, v) => { const t = V.dot(V.sub(q, knee), dn), b = Math.min(Math.abs(t - 12), Math.abs(t - 34)), f = V.dot(V.sub(q, knee), fw); return Math.abs(f - 3) < 2 && b < 2 && !far ? { R: BZ, v: v + 0.14, cuts: CBZ, fix: 1 } : { R: HIDE, v: v + dv, cuts: CHIDE }; }, { eps: 0.4 });
  const B = SHN; add('block' + nm, [box(at(B + 9, 6, 2), [11.6 * k, 3, 6.2 * k], fr, 1.2, 0), cone(at(B + 28, 0, 3), at(B + 12, 11, 3), 2, 2, 1)], wood(at(0), fw, dv + 0.02, 6, STILT, CSTILT));
  add('boot' + nm, [cone(at(B - 14, -0.5), at(B - 1, -0.5), 6.4 * k, 6 * k, 0), ell(at(B + 1.6, 7), [12 * k, 4.8 * k, 5.4 * k], fr, 4), ell(at(B - 15, -0.5), [7.6 * k, 2.6, 7.2 * k], fr, 1)], (q, n, v) => { const t = V.dot(V.sub(q, knee), dn) - B; const f = V.dot(V.sub(q, at(B)), fw); return { R: BOOT, v: v + dv - (far && S.p.lean > 60 ? 0.22 : 0.04) + glint(n, 14) * (f > 9 ? 0.5 : 0.16), cuts: CBOOT, d: Math.abs(t - 4.6) < 0.8 ? -2 : Math.abs(t + 11) < 0.8 ? -1 : 0 }; }, { keep: (x, y, z) => V.dot(V.sub([x, y, z], knee), dn) < B + 6 });
}
// ---------------------------------------------------------------- the arms
// a hand like a bird's foot: three long fingers and a thumb set against them, thin, a talon to each. w the wrist, D the way it
// points, N the way the palm looks, c how far it is shut
function talons(w, D, N, c, k) {
  const X = V.unit(V.cross(D, N)), at = (d, s, n) => V.add(V.add(V.add(w, D, d * k), X, s * k), N, n * k), O = [cone(at(2, 0, 0), at(8, 0, 0.4), 4.2 * k, 5 * k, 0), cone(at(8, -2.6, 0.4), at(8, 2.6, 0.4), 3.4 * k, 3.4 * k, 2)];
  const run = (b, d0, s, L, g, r) => { let q = b, a = g; for (let j = 0; j < 3; j++) { const d = V.unit(V.add(V.add(V.mul(D, Math.cos(a)), N, Math.sin(a)), X, s * (1 - c * 0.7))), e = V.add(q, d, L[j] * k); O.push(cone(q, e, (r - j * 0.35) * k, (j === 2 ? 0.45 : r - 0.35 - j * 0.35) * k, 0.6)); q = e; a += (0.24 + c * 0.86); } void d0; };
  for (const [i, L] of [[-1, 9.4], [0, 10.6], [1, 9]]) run(at(9, i * 3.4, 0.6), D, i * 0.26, [L, L * 0.8, L * 0.78], 0.06 + c * 0.6, 2.35);
  let q = at(4, -4, 1.6); for (const [d, n, x, L, r0, r1] of [[0.5, 0.8, -0.5, 7, 2.4, 1.9], [0.75, 0.5 + c * 0.5, 0.1, 8.4, 1.9, 0.45]]) { const e = V.add(q, V.unit(V.add(V.add(V.mul(D, d), N, n), X, x)), L * k); O.push(cone(q, e, r0 * k, r1 * k, 0.6)); q = e; }
  return O;
}
function arms(S, a, far, add, c, N) {
  const nm = far ? 'F' : 'N', dv = far ? -0.12 : 0, k = far ? 0.95 : 1, d1 = V.unit(V.sub(a.el, a.top)), d2 = a.d, wing = S.p.wing; const lim = !far && S.p.tN === null ? S.p.limp ?? 0.9 : 0; let D = V.unit(V.add(V.add(d2, N, 0.2), [0, 1, 0], lim)), Nn = V.unit(V.add(N, D, -V.dot(N, D)));
  if (!wing) {
    const bs = V.unit(V.sub(d1, d2)), slv = (q, n, v) => { const e = V.sub(q, a.el), t = V.dot(e, d2), s = V.dot(e, bs), g = noise(t * 0.07 + 3, V.dot(q, Nn) * 0.12, far ? 5 : 6), w = t - s * 0.9, fold = [-5, 5, 15].some((k) => Math.abs(w - k - s * 0.12) < 1.1 && s < 5) && Math.abs(t) < 26; return { R: COAT, v: v + dv + (g - 0.5) * 0.24 + glint(n, 14) * 0.12 + ([-5, 5, 15].some((k) => w > k + 1 && w < k + 4 && s < 4) ? 0.1 : 0), cuts: CCOAT, d: fold ? -1 : 0 }; };   // (three folds run into the crook of the elbow)
    add('sleeve' + nm, [ell(a.top, [11 * k, 11 * k, 11 * k], S.ch, 0), cone(V.add(a.top, d1, 4), a.el, 9.4 * k, 7.6 * k, 4), cone(a.el, V.add(a.wr, d2, -14), 7.6 * k, 9.2 * k, 3), cone(V.add(a.el, d1, -4), V.add(a.el, V.unit(V.sub(d1, d2)), 3), 6, 4.4, 4)], slv);
    // his mantle comes down over the shoulder of it; and from the under side of the sleeve hang tails, as from a wing
    const E = [], ax = V.unit(V.cross(d1, [0, 0, 1])), bx = V.unit(V.cross(d1, ax)); [[-3, 12.6, 27, 9], [9, 12.2, 26, 9], [20, 11, 22, 8]].forEach(([t, r0, L, m], j) => { for (let i = 0; i < m; i++) { const g = ((i + (j & 1) * 0.5) / m) * Math.PI * 2, o = V.add(V.mul(ax, Math.cos(g)), bx, Math.sin(g)), h = hash(i, j, far ? 41 : 40); E.unshift(feather(V.add(V.add(a.top, d1, t), o, r0 - 1), V.add(V.add(d1, o, 0.2 + h * 0.16), [0, 0.3, 0]), o, L * (0.85 + h * 0.3), 10.5, { i: i * 3 + j * 7, dv: (h - 0.5) * 0.18, th: 1.8 })); } }); add('epaul' + nm, E, plumage(E, dv), { selfSeam: 1.4 });
    const H = []; for (let i = 0; i < 6; i++) { const h = hash(i, far ? 51 : 50), o = V.add(V.add(a.el, d2, i * 7 - 1), [0, 4, 0]); H.push(feather(o, [-(S.p.sag * 0.05) - 0.12, 1, 0], [0.2, 0, 1], 25 + h * 12 - Math.abs(i - 2) * 2, 9.5, { i, th: 2, dv: (h - 0.5) * 0.2 })); } add('tails' + nm, H, (q, n, v) => { let b = 1e9, w = null; for (const c of H) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } return { R: COAT, v: v * 0.94 + dv + w.fe.dv, cuts: CCOAT }; }, { selfSeam: 1.3 });
    // the cuff turned back, plum inside, and a glove of hide to the wrist
    add('cuff' + nm, [cone(V.add(a.wr, d2, -24), V.add(a.wr, d2, -10), 9.4 * k, 11.4 * k, 0)], (q, n, v) => { const t = V.dot(V.sub(q, a.wr), d2); return { R: t > -10.6 ? LINE : COAT, v: v + dv + 0.08, cuts: t > -10.6 ? [0.2, 0.5, 0.8, 0.97] : CCOAT, d: Math.abs(t + 13) < 0.9 ? 1 : 0 }; }, { holes: [cone(V.add(a.wr, d2, -12), V.add(a.wr, d2, 2), 8.4 * k, 9 * k, 0)] });
    add('glove' + nm, [cone(V.add(a.wr, d2, -14), V.add(a.wr, d2, -3), 5.4 * k, 4.4 * k, 0)], plain(HIDE, CHIDE, dv, { sp: 0.14 }));
    add('hand' + nm, talons(V.add(a.wr, D, c > 0.8 ? -7 : -5), D, Nn, c, k), plain(HIDE, CHIDE, dv + 0.1, { sp: 0.16 }), { eps: 0.45, selfSeam: 1.1, ao: 0.6 });
  } else {
    const sk = (q, n, v) => { const t = V.dot(V.sub(q, a.el), d2) + (noise(q[0] * 0.3, q[1] * 0.3, 8) - 0.5) * 14, near = V.len(V.sub(q, a.wr)) < V.len(V.sub(q, a.top)); return near && t > 8 ? { R: COAT, v: v + dv + 0.08 + glint(n, 14) * 0.2, cuts: CCOAT, d: ((t + 60) % 6.4) < 1.2 ? -1 : 0 } : { R: SKIN, v: v * 0.9 + dv + (noise(q[0] * 0.13, q[1] * 0.13, 8) - 0.5) * 0.2, cuts: CSKIN }; };
    add('sleeve' + nm, [ell(a.top, [9 * k, 9 * k, 9 * k], S.ch, 0), cone(a.top, a.el, 6.4 * k, 4.2 * k, 4), cone(a.el, a.wr, 4.6 * k, 3 * k, 2), cone(V.add(a.el, d2, 5), V.add(a.el, d2, 22), 5 * k, 3.2 * k, 3)], sk);
    // quills come out of the back of the forearm
    const Q = [], bk = V.unit(V.add(V.mul(V.sub(d1, d2), 1), Nn, -0.8)); for (let i = 0; i < 6; i++) Q.push(feather(V.add(V.add(a.el, d2, 2 + i * 7), bk, 2), V.add(V.mul(d2, -0.55 - i * 0.06), bk, 0.8), V.cross(d2, bk), 25 - Math.abs(i - 1.5) * 3, 7, { i: i * 3 + 1, th: 1.2 })); add('quills' + nm, Q, plumage(Q, dv), { selfSeam: 1 });
    add('hand' + nm, talons(V.add(a.wr, D, c > 0.8 ? -7 : -5), D, Nn, c, 1.06 * k), plain(COAT, CCOAT, dv + 0.16, { sp: 0.24 }), { eps: 0.45, selfSeam: 1.1, ao: 0.6 });
  }
}
// ---------------------------------------------------------------- the coat
function coat(S, add) {
  const { ch, pel, p } = S, c = (f, u, r = 0) => ch.at(f, u, r), b = p.breath * 0.7, seam = (q) => { const [f, , r] = ch.inv(q); return f > 6 && Math.abs(r - 3) < 0.8; };
  add('back', [ell(c(-5, 38), [22 + b, 24, 29 + b], ch, 0), cone(c(-2, 24), pel.at(0, 6), 19, 15, 8), ell(c(6, 24), [15 + b, 22, 19], ch, 6)], (q, n, v) => { const [f, u] = ch.inv(q), g = noise(f * 0.09, u * 0.05, 4); return { R: COAT, v: v + (g - 0.5) * 0.2 + glint(n, 12) * 0.1, cuts: CCOAT, d: seam(q) ? -2 : 0 }; });
  // two straps across his breast, and the belt his physic hangs from
  add('belt', [ell(pel.at(0, 11), [18.4, 5, 18], pel, 0)], (q, n, v) => { const u = pel.inv(q)[1]; return { R: HIDE, v: v + 0.14, cuts: CHIDE, d: u > 13.6 || u < 8.4 ? -1 : 0, fix: 1 }; }, { keep: (x, y, z) => { const u = pel.inv([x, y, z])[1]; return u > 7.4 && u < 14.6; } });
  add('buckle', [box(pel.at(17.6, 11, 4), [2.4, 5.4, 5.4], pel, 1, 0)], (q, n, v) => { const [, u, r] = pel.inv(q); return { R: BZ, v: v + 0.14, cuts: CBZ, d: Math.abs(u - 11) < 2.2 && Math.abs(r - 4) < 2.4 ? -3 : 0, fix: 1 }; });
}
// the skirts: tails of waxed cloth, each its own, lying over one another like the feathers of a shut wing; plum within
function skirts(S, add) {
  const { pel, p, lN, lF } = S, N = 11, T = [], ins = []; const wr = p.wrap, open = p.fan;
  for (const lay of [0, 1]) for (let i = 0; i < N - lay; i++) { const a = (-172 + (344 * (i + 0.5 + lay * 0.5)) / N) * rad, cf = Math.cos(a), sr = Math.sin(a), h = hash(i, lay, 21); if (cf > 0.8 && !wr) continue;
    const back = clamp(0.5 - cf * 0.5), root = pel.at(cf * (14 + lay * 2.4), 10, sr * (15 + lay * 2.4)), len = (lay ? 74 : 94) + back * 16 + h * 12, flare = 0.2 + open * (0.35 + back * 0.5) - wr * 0.12;
    const out = V.unit(V.add(V.mul(pel.F, cf), pel.N, sr)), dn = V.unit(V.add(V.add([0, 1, 0], out, flare), [-(p.sag * 0.03) - back * 0.08, 0, 0])), kn = Math.max(0, cf) * 6;
    // (each hangs in two lengths: it falls plumb from where the hip has pushed it out)
    const mid = V.add(root, dn, len * 0.45), d2 = V.unit(V.add(V.add([0, 1, 0], out, flare * 0.35 + open * 0.3), [-(p.sag * 0.05), 0, 0])), w = 17 - lay * 1 + h * 3;
    T.push(feather(V.add(root, out, kn * 0.2), V.sub(V.add(mid, d2, len * 0.55), root), V.add(out, [0, -0.2, 0]), len, w, { i: i * 2 + lay, lay, R: COAT, dv: (hash(i, lay, 8) - 0.5) * 0.16, th: 3 })); }
  void lN; void lF; void ins;
  add('skirts', T, (q, n, v) => { let b = 1e9, w = null; for (const c of T) { const d = dist(c, ...q); if (d < b) { b = d; w = c; } } const f = w.fe, e = V.sub(q, f.root), t = V.dot(e, f.F) / f.len, s = V.dot(e, f.N) / (f.wid / 2), inn = V.dot(n, V.sub(q, pel.at(0, pel.inv(q)[1], 0))) < 0, fold = noise(s * 1.6 + f.i, t * 0.8, 12) - 0.5;
    if (inn) return { R: LINE, v: v * 0.8 + 0.02 + fold * 0.2, cuts: [0.2, 0.5, 0.8, 0.97] }; return { R: COAT, v: v + f.dv + fold * 0.3 + (Math.abs(s) > 0.72 ? -0.1 : 0) - t * 0.05, cuts: CCOAT, d: Math.abs(Math.abs(s) - 0.74) < 0.09 && t > 0.12 && t < 0.86 ? 1 : 0 }; }, { selfSeam: 1.6 });
}
function vials(S, add) {
  const { pel, p } = S, G = [], K = []; [[12, 15.6, 0, 16], [3, 20, 1, 20], [-7, 21, 2, 17]].forEach(([f, r, i, L]) => { const o = pel.at(f, 9, r), s = -p.sag * 0.12, a = [o[0] + s * 0.3, o[1] + 9 + i * 1.5, o[2] + 4], b = [o[0] + s, o[1] + 9 + i * 1.5 + L, o[2] + 4]; K.push(cone(o, a, 0.8, 0.8, 0), cone(V.add(a, [0, 1, 0]), V.mix(a, b, 0.2), 2.3, 2.3, 0)); G.push(cone(V.mix(a, b, 0.24), V.mix(a, b, 0.5), 1.9, 4, 0), cone(V.mix(a, b, 0.5), b, 4, 4.4, 0)); });
  add('corks', K, plain(WOOD, CWOOD, 0.12), { eps: 0.4 });
  // (dark glass, corked, filled to the shoulder: a bright line where the stuff stands and one spot of light in it)
  add('vials', G, (q, n, v) => { const g = glint(n, 16), w = G.filter((c) => c.ra > 3).reduce((m, c) => (Math.abs(q[0] - c.c[0]) < Math.abs(q[0] - m.c[0]) ? c : m)), t = (q[1] - w.a[1] + 5) / (w.d[1] + 5 || 1), x = q[0] - w.c[0]; if (t < 0.34) return { R: IRON, v, i: g > 0.4 || x > 1.6 ? 3 : 1, fix: 1 }; return { R: GREEN, v, i: p.dark ? (t < 0.44 ? 2 : 1) : t < 0.44 ? 3 : t > 0.58 && t < 0.78 && x > 0.4 && x < 2.6 ? 4 : t > 0.88 || x < -2.6 ? 1 : 2, fix: 1 }; }, { eps: 0.4, noShadow: true });
}
// ---------------------------------------------------------------- the bare back
function trunk(S, add) {
  const { ch, pel, p } = S, c = (f, u, r = 0) => ch.at(f, u, r), b = p.breath, sk = (q, n, v) => { const [f, u, r] = ch.inv(q); return { R: SKIN, v: v * 0.92 + (noise(r * 0.12 + 4, u * 0.12, 5) - 0.5) * 0.18 + glint(n, 14) * 0.08 + (f > 20 ? 0 : 0), cuts: CSKIN }; };
  add('back', [ell(c(-4, 38), [18 + b, 21, 24 + b], ch, 0), cone(c(-3, 26), pel.at(-1, 6), 12, 10, 8), ell(pel.at(0, 2), [13, 11, 15], pel, 5)], sk);
  const R = []; for (let i = 0; i < 5; i++) for (const s of [-1, 1]) { const Q = []; for (let j = 0; j <= 4; j++) { const t = (18 + j * 35) * rad; Q.push(c(-Math.cos(t) * (18.6 + b) - 4, 50 - i * 6.6 - Math.sin(t * 0.6) * 9, s * Math.sin(t) * (24.4 + b - i * 1.2))); } for (let j = 0; j < 4; j++) R.push(cone(Q[j], Q[j + 1], 1.7, 1.7, 0.6)); } add('ribs', R, (q, n, v) => ({ R: SKIN, v: v * 0.95 + 0.1, cuts: CSKIN }), { eps: 0.5, selfSeam: 2, noShadow: true });
  const K = []; for (let i = 0; i < 8; i++) K.push(ell(c(-22.6 + Math.abs(i - 3) * 0.9, 58 - i * 7.4), [3.4, 2.6, 2.6], ch, 1.4)); add('spine', K, (q, n, v) => ({ R: BONE, v: v * 0.86, cuts: CBONE }), { eps: 0.5 });
  // what is left of his shirt, knotted at the hips
  const T = []; for (let i = 0; i < 9; i++) { const a = (-160 + i * 40) * rad, cf = Math.cos(a), sr = Math.sin(a), h = hash(i, 31), root = pel.at(cf * 13, 9, sr * 15), out = V.unit(V.add(V.mul(pel.F, cf), pel.N, sr)); T.push(feather(root, V.add([-(p.sag * 0.05), 1, 0], out, 0.2 + p.fan * 0.3), out, 26 + h * 34, 13 + h * 4, { i, dv: (h - 0.5) * 0.2, th: 2.2 })); }
  add('rags', T, (q, n, v) => { const [, , r] = pel.inv(q); return { R: RAG, v: v * 0.66 - 0.04 + (noise(r * 0.3, q[1] * 0.06, 6) - 0.5) * 0.3, cuts: CRAG }; }, { selfSeam: 1.4 });
  add('cord', [ell(pel.at(0, 9), [14.6, 3, 16.6], pel, 0)], (q, n, v) => ({ R: HIDE, v: v + 0.14, cuts: CHIDE, d: ((q[0] + q[1] * 0.6 + 400) % 5) < 1.2 ? -1 : 0, fix: 1 }), { keep: (x, y, z) => Math.abs(pel.inv([x, y, z])[1] - 9) < 3 });
  // a ruff of feathers grown out at the shoulders and the nape
  const O = []; let i = 0; for (const [u, rf, rr, L, w, n] of [[44, 18, 26, 26, 9, 11], [52, 16, 22, 24, 9, 10], [59, 11, 15, 20, 8, 9]]) for (let k = 0; k < n; k++) { const a = (-160 + (320 * (k + 0.5)) / n) * rad, h = hash(k, u, 3), cf = -Math.cos(a), s = Math.sin(a); if (h > 0.86) continue; const out = V.unit(V.add(V.mul(ch.F, cf), ch.N, s)); O.push(feather(c(cf * rf - 4, u, s * rr), V.add(V.add(V.mul(ch.U, -0.8), out, 0.55 + h * 0.3), [0, 0.3, 0]), V.add(out, ch.U, 0.3), L * (0.8 + h * 0.5), w, { i: i++, dv: (hash(k, u, 5) - 0.5) * 0.16, th: 1.8 })); } add('ruff', O, plumage(O), { selfSeam: 1.4 });
}
// the wings: a long thin arm of bone and skin each, and off it what feathers he has kept. up: how high the arm is lifted, out: how far it is spread
function wing(S, far, add, mk) {
  const { ch, p } = S, s = far ? -1 : 1, nm = far ? 'WF' : 'WN', dv = far ? -0.12 : 0, zz = !far && p.wz ? -0.5 : 1, o = ch.at(far ? -15 : -23, 50, s * 13 - (far ? 0 : (p.wz || 0))), u = p.up * rad, e = p.out, bk = p.bk * rad, wU = (far ? p.upF ?? p.up : p.up) * rad;
  // the arm, in the plane of the picture turned a little to the eye: humerus up and back, forearm forward again, hand out
  const dir = (a, z) => V.unit([-Math.cos(a), -Math.sin(a), s * z * zz]), [a1, a2, a3] = p.wa || [0.35 + wU, 2.35 + wU * 0.3 - e * 1.5, -0.75 + wU * 0.9 + e * 0.8]; void bk; void u;
  const el = V.add(o, dir(a1, 0.5), 56), wr = V.add(el, dir(a2, 0.35), 66), tip = V.add(wr, dir(a3, 0.3), 42), nrm = V.unit([0.25, -0.1, far ? 0.8 : 1]);
  const Q = [], GONE = [2, 3, 6, 23, 24, 27, 44, 45, far ? 5 : 47], BARE = far ? [4, 25] : [4, 25, 21];   // (what has rotted out of it: the same gaps in both, so that the sky comes through; and quills with the vane gone)
  const put = (root, a, len, wid, i, z) => { if (GONE.includes(i) || (i > 28 && hash(i, far ? 9 : 8, 77) > 0.87)) return; if (BARE.includes(i)) { const d = dir(a, 0.12), q = V.add(root, d, len * 0.74); Q.push(feather(root, d, nrm, len * 0.8, 2.6, { i, R: BONE, dv: -0.12 - (z || 0), th: 1.1 }), feather(q, V.add(d, [0.3, 0.2, 0]), nrm, 13, 4.4, { i, dv: -0.1, th: 1.1, wing: 1, h: 0.5 })); return; } const broke = [0, 8, 22, 26].includes(i) ? 0.66 : 1; Q.push(feather(root, dir(a, 0.12), V.add(nrm, [0, 0, 0], 1), len * broke, wid, { i, dv: (hash(i, 6, far ? 2 : 1) - 0.5) * 0.24 - 0.09 - (z || 0), th: 1.6, wing: 1, h: hash(i, 7, far ? 2 : 1) })); };
  // primaries off the hand, a fan of them; secondaries off the forearm; short ones laid over the roots of both
  const fa = p.wa ? p.wa[3] : lerp(-1.42, a3 - 0.05, 0.3 + 0.7 * e), fb = p.wa ? p.wa[4] : lerp(-1.6, -1.1 + wU * 0.5, e), fc = p.wa ? p.wa[4] : -1.5;
  for (let i = 0; i < 9; i++) { const t = i / 8, z = (i - 4) * 0.5 * s; put(V.add(V.mix(wr, tip, 0.15 + t * 0.85), [0, 0, 1], z), lerp(fb, fa, t), lerp(100, 128, Math.sin(t * 2.2)), 12.5, i, 0); }
  for (let i = 0; i < 9; i++) { const t = i / 8; put(V.add(V.mix(el, wr, t), [0, 0, 1], -2 * s), lerp(fc - 0.1 * e, fb - 0.04, t), lerp(66, 100, t), 13, i + 20, 0.03); }
  for (let i = 0; i < 10; i++) { const t = i / 9; put(V.add(V.mix(el, wr, t), [0, 0, 1], 3), lerp(fc, fb, t), 32 + (i % 3) * 5, 11, i + 40, -0.03); }
  for (let i = 0; i < 6; i++) { const t = i / 5; put(V.add(V.mix(wr, tip, t), [0, 0, 1], 3), lerp(fb, fa, t), 25 + (i % 2) * 5, 9, i + 60, -0.04); }
  for (let i = 0; i < 5; i++) put(V.add(V.mix(o, el, i / 4), [0, 0, 1], 1), p.wa ? p.wa[4] : -1.45, 32 - i, 11, i + 80, 0.02);
  add(nm, Q, plumage(Q, dv), { selfSeam: 1.3 });
  add(nm + 'arm', [cone(o, el, 6, 4, 0), cone(el, wr, 4.2, 3, 2), cone(wr, tip, 3.2, 1.6, 2), ell(el, [5, 5, 5], ch, 2), ell(wr, [4.4, 4.4, 4.4], ch, 2), cone(wr, V.add(wr, dir(a3 + 1.5, 0.2), 15), 2.4, 0.6, 1)], (q, n, v) => { const g = noise(q[0] * 0.1, q[1] * 0.1, far ? 14 : 13); return g > 0.6 ? { R: BONE, v: v * 0.9 + dv, cuts: CBONE } : { R: SKIN, v: v * 0.96 + dv, cuts: CSKIN }; });
  mk[far ? 'tipF' : 'tipN'] = V.add(tip, dir(fa, 0.1), 120);
}
// ---------------------------------------------------------------- the head
const beakU = [[9, 4, 8.6], [21, 4.6, 7], [34, 2.8, 5.4], [46, -1.8, 3.9], [56, -8.2, 2.3], [62.5, -15.4, 0.7]], beakL = [[9, -5, 6], [21, -5.2, 4.8], [33, -6.6, 3.5], [43, -9.6, 2.1], [49.5, -13.2, 0.6]];
function head(S, add, mk) {
  const h = S.hd, p = S.p, a = (f, u, r = 0) => h.at(f, u, r), K = (x, y, ra, rb, k = 0) => cone(x, y, ra * HS, rb * HS, k * HS), E = (c, r, k = 0, fr = h) => ell(c, r.map((q) => q * HS), fr, k * HS);
  const jf = frameOf(h.at(4, -1), p.yaw + p.twist + p.hy, p.lean + p.bend + p.hd + p.jaw, [0, 0, 0], p.hr), J = (f, u, r = 0) => jf.at((f - 4) * HS, (u + 1) * HS, r * HS);
  const bone = (dv) => (q, n, v) => { const [f, u, r] = h.inv(q), ring = ((f + Math.abs(r) * 0.3 + u * 0.2 + 60) % 9), st = noise(f * 0.12, u * 0.3 + r * 0.2, 9); return { R: BONE, v: v * 0.9 + 0.07 + dv + (st - 0.5) * 0.16 - (f > 52 ? 0.12 : 0) + glint(n, 18) * 0.14, cuts: CBONE, d: ring < 1.1 && f < 50 && f > 14 && u < 7 ? -1 : 0 }; };
  add('neck', [K(S.ch.at(4, 48), a(-2, 1), 9, 7), K(S.ch.at(12, 44), a(4, -4), 5, 4, 3)], p.wing ? (q, n, v) => ({ R: SKIN, v: v * 0.86, cuts: CSKIN }) : (q, n, v) => ({ R: COAT, v: v * 0.62, cuts: CCOAT }));
  // the collar runs on up his neck, so that bent down he shows feathers behind the hat and no bare cloth
  if (!p.wing) { const A = a(-8, 0), B = S.ch.at(2, 56), D = V.unit(V.sub(B, A)), s0 = V.unit(V.cross(D, S.ch.N)), bk = V.dot(s0, S.ch.F) > 0 ? V.mul(s0, -1) : s0, M = []; let i = 0;
    for (const [t, r, L] of [[0.62, 10, 20], [0.3, 11, 19], [0, 11, 18]]) for (let k = 0; k < 7; k++) { const an = (-105 + (210 * (k + (i & 1) * 0.2)) / 6) * rad, out = V.unit(V.add(V.mul(bk, Math.cos(an)), V.mul(S.ch.N, Math.sin(an)))), h9 = hash(k, t * 10, 8); M.push(feather(V.add(V.mix(A, B, t), out, r * HS), V.unit(V.add(D, out, 0.24 + h9 * 0.14)), out, L * (0.9 + h9 * 0.3), 9.5, { i: i++, dv: (h9 - 0.5) * 0.14, th: 1.8 })); }
    add('scruff', M, plumage(M), { selfSeam: 1.6 }); }
  // the skull of it, and the upper beak, drawn out and hooked down
  const up = []; for (let i = 0; i < beakU.length - 1; i++) { const [f0, u0, r0] = beakU[i], [f1, u1, r1] = beakU[i + 1]; up.push(K(a(f0, u0), a(f1, u1), r0, r1, 1.6)); }
  const eyeH = E(a(8.4, 6.6, 9), [4.6, 4.6, 3]);
  if (!p.wing) add('hood', [E(a(-3, 5), [15, 14.4, 13]), E(a(-4, -6), [12, 9, 11.4], 5)], (q, n, v) => ({ R: COAT, v: v * 0.96 + (noise(q[0] * 0.12, q[1] * 0.07, 3) - 0.5) * 0.2, cuts: CCOAT }), { keep: (x, y, z) => h.inv([x, y, z])[0] < 6.4 });
  else add('hood', [E(a(-3, 5), [13.4, 11.4, 11]), E(a(3, 4), [10, 9, 9.4], 3)], (q, n, v) => { const [f, u] = h.inv(q); return { R: BLUE, v: v * 0.94 + (noise(f * 0.3, u * 0.12, 3) - 0.5) * 0.24, cuts: CF }; }, { holes: [eyeH] });
  add('beak', [E(a(6, 4.4), [9.6, 9.4, 9.8]), ...up], bone(0), { holes: [eyeH], eps: 0.5, ao: 0.7, selfSeam: 2 });
  const lo = []; for (let i = 0; i < beakL.length - 1; i++) { const [f0, u0, r0] = beakL[i], [f1, u1, r1] = beakL[i + 1]; lo.push(K(J(f0, u0), J(f1, u1), r0, r1, 1.4)); } add('jaw', lo, bone(-0.1), { eps: 0.5, ao: 0.7, selfSeam: 2 });
  if (p.jaw > 6) add('gullet', [K(V.mix(a(10, -1), J(10, -3)), V.mix(a(30, -1), J(28, -4)), 5.4, 2.4), K(J(12, -3), J(38, -4.6), 1.6, 0.8, 1)], (q, n, v) => ({ R: GUL, v: v + 0.1, cuts: [0.2, 0.4, 0.66, 0.92] }), { noShadow: true });
  if (!p.wing) { const lip = []; for (const s of [1]) { const t = [[14, -0.4], [26, 0.2], [38, -1.8], [47, -5.4]]; for (let i = 0; i < 3; i++) lip.push(K(a(t[i][0], t[i][1], s * (7 - i * 1.4)), a(t[i + 1][0], t[i + 1][1], s * (5.6 - i * 1.4)), 0.7, 0.6)); } add('stitch', lip, plain(HIDE, CHIDE, -0.1), { eps: 0.35 }); }   // (the mask is sewn shut)
  // the eye: smoked amber behind a ring of brass
  const rg = [], n = 14; for (let i = 0; i < n; i++) { const t = (i / n) * Math.PI * 2, t2 = ((i + 1) / n) * Math.PI * 2; rg.push(K(a(8.4 + Math.cos(t) * 5, 6.6 + Math.sin(t) * 5, 8.8 - Math.cos(t) * 1.2), a(8.4 + Math.cos(t2) * 5, 6.6 + Math.sin(t2) * 5, 8.8 - Math.cos(t2) * 1.2), 1.4, 1.4, 0)); } add('ring', rg, p.wing ? plain(COAT, CCOAT, -0.1) : plain(BZ, CBZ, 0.12, { sp: 0.2 }), { eps: 0.4 });
  if (p.wing) add('brow', [K(a(-3, 14.4, 8.4), a(7, 12.2, 10.6), 3.4, 3.6), K(a(7, 12.2, 10.6), a(17.5, 7.2, 8.4), 3.6, 1.5, 1)], (q, n, v) => ({ R: BLUE, v: v * 0.94 + 0.04, cuts: CF }), { eps: 0.5 });   // (a brow that comes down over the eye: it is never seen round)
  add('eye', [E(a(8.2, 6.6, 6.6), [4.4, 4.4, 2.6])], (q, nn, v) => { const [f, u] = h.inv(q), x = f - 8.2, y = u - 6.6, d = Math.hypot(x - 0.8, y - 0.4); return { R: p.dark ? HIDE : EYE, v, i: p.dark ? 1 : d < 1.3 ? 4 : d < 2.6 ? 3 : d < 3.6 ? 2 : 1, fix: 1 }; }, { noShadow: true, eps: 0.4 });
  mk.eye = a(8.4, 6.6, 9); mk.beak = a(62, -15); mk.crown = a(-4, 20);
}
function hat(S, add) {
  const h = S.hd, a = (f, u, r = 0) => h.at(f, u, r), t = frameOf(a(-3, 14.4), S.p.yaw + S.p.twist + S.p.hy, S.p.lean + S.p.bend + S.p.hd - 5, [0, 0, 0], S.p.hr + 4), q0 = (f, u, r = 0) => t.at(f * HS, u * HS, r * HS), felt = (q, n, v) => { const [f, u, r] = V.mul(t.inv(q), 1 / HS); return { R: COAT, v: v * 0.98 + 0.02 + (noise(f * 0.12 + 5, r * 0.12 + u * 0.1, 15) - 0.5) * 0.26 + glint(n, 10) * 0.1, cuts: CCOAT }; };
  // a brim as wide as a cartwheel, gone limp and dished; a crown knocked back, dented at the top
  const br = []; for (let i = 0; i < 16; i++) { const g = (i / 16) * Math.PI * 2, w = Math.cos(g) * 1.6 + Math.sin(g * 2 + 1) * 1.8 - 1.2; br.push(ell(q0(Math.cos(g) * 20, w * 1.1 - 0.6 - Math.abs(Math.cos(g)) * 1.4, Math.sin(g) * 17), [13 * HS, 1.6 * HS, 12 * HS], { F: V.unit(V.add(V.mul(t.F, Math.cos(g)), V.add(V.mul(t.N, Math.sin(g)), t.U, w * 0.07))), U: t.U, N: V.unit(V.add(V.mul(t.F, -Math.sin(g)), t.N, Math.cos(g))) }, 3)); }
  add('brim', [ell(q0(0, 0), [20 * HS, 2 * HS, 18 * HS], t, 0), ...br], felt, { selfSeam: 3 });
  add('crown', [cone(q0(-1, 1), q0(-3, 15), 12.6 * HS, 9.6 * HS, 0), cone(q0(-3, 15), q0(-9, 25), 9.8 * HS, 8.6 * HS, 4)], (q, n, v) => { const u = V.mul(t.inv(q), 1 / HS)[1]; return u > 1 && u < 6.6 ? { R: LINE, v: v + 0.06, cuts: [0.2, 0.5, 0.8, 0.97], d: u < 2 || u > 5.8 ? -1 : 0, fix: 1 } : felt(q, n, v); });
  // dried herbs stuck in the band against the bad air, and one long feather that is not dead yet
  const L = []; for (let i = 0; i < 7; i++) { const r0 = q0(3 - i * 1.5, 3, 12.4), d = V.add(V.add(V.mul(t.U, 1), t.F, -0.9 + i * 0.22), t.N, 0.3); L.push(feather(r0, d, t.N, 11 + (i % 3) * 4, 4.2, { i, R: HERB, th: 1.2, dv: 0.2 })); } add('herbs', L, plumage(L), { selfSeam: 0.8, eps: 0.4 });
  const Fq = [feather(q0(-6, 4, 11), V.add(V.add(V.mul(t.F, -1), t.U, 0.62), [0, -0.1, 0]), t.N, 46, 9, { i: 0, R: VIOL, th: 1.4, dv: 0.12 })]; add('plume', Fq, plumage(Fq), { eps: 0.4 });
}
function crest(S, add) { const h = S.hd, p = S.p, O = []; for (let i = 0; i < 9; i++) for (const s of [-1, 1]) { const f = 5 - i * 2.4, L = [20, 30, 38, 44, 46, 44, 38, 30, 22][i]; if (hash(i, s + 2, 91) > 0.88) continue; O.push(feather(h.at(f, 13 - i * 0.7, s * (2 + (i % 3))), V.add(V.add(V.mul(h.F, -1), h.U, 1.05 - i * 0.2 + p.cr * (1.5 - i * 0.05)), h.N, s * 0.2), V.add(h.N, h.U, 0.2), L, 6.5, { i: i * 2 + s, th: 1.3, dv: 0.04 })); } add('crest', O, plumage(O), { selfSeam: 1, eps: 0.5 }); }

// ---------------------------------------------------------------- the crook, and the dead-cart's bell on it
function crook(S, add, mk) {
  const { g0, u, HK, HN, p } = S, NECK = NECK0 + p.sl, TAIL = TAIL0 - p.sl, at = (t, h = 0, r = 0) => V.add(V.add(V.add(g0, u, t), HK, h), HN, r);
  add('shaft', [cone(at(-TAIL), at(-20), 3.1, 3.5, 0), cone(at(-20), at(NECK), 3.5, 3.1, 0)], (q, n, v) => { const t = V.dot(V.sub(q, g0), u), k = ((t + 400) % 47); if (Math.abs(t) < 12) return { R: HIDE, v: v + 0.06, cuts: CHIDE, d: ((t + 60) % 4) < 1.2 ? -1 : 0, fix: 1 }; const m = wood(g0, u, 0.04, 9)(q, n, v); return k < 2.4 ? { ...m, d: k < 1.2 ? -1 : 1 } : m; }, { bump: (x, y, z) => { const t = V.dot(V.sub([x, y, z], g0), u), k = ((t + 400) % 47); return k < 6 ? -Math.sin((k / 6) * Math.PI) * 0.9 : 0; } });
  add('ferrule', [cone(at(-TAIL - 9), at(-TAIL + 8), 1, 3.9, 0), cone(at(NECK - 9), at(NECK + 3), 4.4, 4, 0)], iron(0.06), { eps: 0.5 });
  // the hook: iron, flat beaten, up and over and back on itself, its point a little out
  const R = 17, A = []; for (let i = 0; i <= 15; i++) { const g = (-90 + i * 16.5) * rad; A.push([NECK + 12 + (Math.sin(g + Math.PI / 2 - Math.PI / 2) + 1) * R, R - Math.cos(g + Math.PI / 2 - Math.PI / 2 + 0) * R]); }
  const arc = []; for (let i = 0; i <= 14; i++) { const g = i * 16.5 * rad; arc.push(at(NECK + 10 + Math.sin(g) * R, R - Math.cos(g) * R)); } const end = V.add(arc[14], V.unit(V.sub(arc[14], arc[13])), 7), O = [cone(at(NECK), arc[0], 3.6, 3.4, 2)]; for (let i = 0; i < 14; i++) O.push(cone(arc[i], arc[i + 1], 3.4 - i * 0.07, 3.33 - i * 0.07, 1)); O.push(cone(arc[14], end, 2.3, 0.5, 1)); add('hook', O, iron(0.1), { eps: 0.5 }); void A;
  // the bell hangs plumb from the turn of it
  const b = V.add(at(NECK + 10 + R - 3, R), [0, 3, 0]), sw = Math.max(-1.1, Math.min(1.1, -p.sag * 0.05)) + (p.ring || 0), bd = p.flat ? V.unit(V.add(V.mul(HK, 0.6), u, 0.5)) : V.unit([sw, 1, 0]), m = V.add(b, bd, 7), bx = V.unit(V.cross(bd, [0.05, 0.02, 1])), bf = { F: bx, U: V.mul(bd, -1), N: V.unit(V.cross(bx, bd)) };
  if (p.bell !== 0) { add('bellcord', [cone(at(NECK + 10 + R, R), b, 0.9, 0.9, 0), cone(b, m, 0.9, 0.9, 0)], plain(HIDE, CHIDE, 0.1), { eps: 0.4 }); add('bell', [cone(V.add(m, bd, 1), V.add(m, bd, 9), 3.2, 5.6, 0), ell(V.add(m, bd, 11), [7, 1.8, 7], bf, 1), ell(V.add(m, bd, 14), [2, 2.4, 2], bf, 0)], (q, n, v) => { const t = V.dot(V.sub(q, m), bd); return { R: BZ, v: v + 0.14 + glint(n, 16) * 0.3, cuts: CBZ, d: t > 5 && t < 6.2 ? -1 : 0 }; }, { eps: 0.5 }); }
  mk.hook = at(NECK + 10 + R, R); mk.point = end; mk.butt = at(-TAIL - 9);
}

// ---------------------------------------------------------------- all of him
const STEP = stepUp([COAT, IRON, HIDE, STILT, BOOT.slice(0, 5), WOOD, VIOL.slice(0, 5), SKIN, BONE.slice(0, 5)]);
export { feather, plumage, plain, BLUE, VIOL, BONE, CBONE, COAT, CCOAT, CF, EYE, SKIN, CSKIN, HIDE, CHIDE, STEP, hat, crook, head };
export function build(p) {
  const S = solve(p), mk = {}, G = [], add = (name, solids, mat, x = {}) => solids.length && G.push({ name, solids, mat, ...x });
  legs(S, S.lF, true, add); legs(S, S.lN, false, add); const palm = (n) => V.unit([0.1, 0.3, n]);
  if (p.wing) { trunk(S, add); wing(S, true, add, mk); wing(S, false, add, mk); } else { coat(S, add); skirts(S, add); vials(S, add); const M = mantle(S); add('mantle', M, plumage(M), { selfSeam: 1.6 }); }
  arms(S, S.aF, true, add, p.cF, p.pF || palm(1)); arms(S, S.aN, false, add, p.cN, p.pN || palm(-1)); head(S, add, mk); if (p.wing) crest(S, add); else if (p.hat !== 0) hat(S, add); if (p.crook) crook(S, add, mk);
  mk.footN = S.lN.end; mk.footF = S.lF.end; mk.kneeN = S.lN.knee; mk.chest = S.ch.at(0, 36); mk.handN = S.aN.wr; return { S, G, mk };
}
// what the hook leaves in the air: a crescent, hard-edged, no longer than the last of its way. Q: [x, height] of the hook, oldest first
function crescent(L, Q, tones, w0 = 13, from = 0.25) {
  const T = new Img(L.w, L.h), n = Q.length - 1, sd = Q[n][0] < Q[0][0] ? -1 : 1, at = (t) => { const f = Math.min(n - 1e-6, t * n), i = Math.floor(f), u = f - i, a = Q[Math.max(0, i - 1)], b = Q[i], c = Q[i + 1], d = Q[Math.min(n, i + 2)]; return [0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u)); };
  for (let i = 0; i <= 1600; i++) { const t = i / 1600, [x, h] = at(t), [x2, h2] = at(Math.min(1, t + 0.004)), l = Math.hypot(x2 - x, h2 - h) || 1, nx = (-(h2 - h) / l) * sd, ny = ((x2 - x) / l) * sd, w = w0 * Math.pow(t, 1.4); for (let s = 0; s <= w; s += 0.5) { const k = s / w0, c = tones[k < 0.2 ? 0 : k < 0.5 ? 1 : 2]; if (t < from + k * 0.6) continue; T.px(Math.round(OX + x + nx * s), Math.round(OY - h - ny * s), typeof c === 'number' ? c : C(c)); } }
  for (let k = 0; k < T.d.length; k++) if (T.d[k] && !L.d[k]) L.d[k] = T.d[k];
}
export function paint(p) {
  const { S, G, mk } = build(p), Q = new Pic().cast(G); Q.shade().tidy(2).seams(1.6); const F = new Frame(W, H, OX, OY), L = F.img; Q.bake(L); rim(L, STEP); clipBelow(L, OY + 1); F.finish(); settle(L, KEEP); void S;
  if (p.smear) crescent(L, p.smear, [IRON[6], IRON[5], IRON[4]], 13, p.tail ?? 0.25);
  const at = {}; for (const [k, q] of Object.entries(mk)) if (q) at[k] = [Math.round(q[0]), Math.round(q[1])]; return { layers: { body: L }, at };
}
const KEEP = new Set([...EYE.slice(2), ...GREEN.slice(3)].map((c) => (typeof c === 'number' ? c : C(c)))); void crack; void skinOf;
