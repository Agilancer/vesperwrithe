// The bodies of the folk of Bellmourn: a pose solved into a skeleton in three dimensions on a build of the man's own, and
// the parts every one of them is made of. The rasteriser is Lord Straker's (tools/art/straker/raster.mjs): forms with
// depth, sampled four by four to a pixel, each pixel then taking the ONE master-ramp colour most of its samples landed on.
// See cloth.mjs (what hangs on them), heads.mjs (heads and hands, pixelled by hand), props.mjs (what they hold), people.mjs
// (who they are) and moves.mjs (how clips are laid out).
import { Img, clamp, lerp } from '../px.mjs';
import { Frame, dir, add, sub, len, LIGHT, ikp } from '../rig.mjs';
import { FOLK as F, HERO as H, ARMS as A, ENV as E, INK } from '../palette.mjs';
import { Vol, m3 } from '../straker/raster.mjs';
import { drawCloth } from './cloth.mjs';
import { handImg } from './hands.mjs';

const rad = Math.PI / 180, rnd = Math.round;
export const lum = (q) => q.nx * LIGHT[0] + q.ny * LIGHT[1] + q.nz * LIGHT[2];
export const step = (v, cuts) => { let i = 0; while (i < cuts.length && v > cuts[i]) i++; return i; };
export const ix = (R, i) => R[clamp(i, 0, R.length - 1)];
// a stuff: its ramp, the step its body stands on. ink(v, d) -> the colour at light v, d steps up or down
export const CUT = [0.12, 0.62, 0.9];
export const mat = (R, b, cuts = CUT) => (v, d = 0) => ix(R, b - 1 + step(v, cuts) + d);

// ---------------------------------------------------------------- the build
// The numbers of a man: Lord Straker's own (65 px, ten of them head). torso, upper arm, forearm, thigh, shin; shr how far
// out the shoulders are and shu how far under the neck; hr the hips; arm / leg how thick the limbs; cw, cd, ww, wd the
// chest's and the waist's width and depth against his; belly px of paunch; hunch px the neck is carried forward of the hip.
// A woman's build has two more: hipw / hipd how wide and deep the hips are (left out, they are the waist's), bust px the chest
// stands forward.
export const B0 = { torso: 17.5, ua: 9.2, fa: 8.6, thi: 16.4, shi: 15.8, shr: 7.9, shu: 2.5, shf: 0, hr: 3.1, arm: 1, leg: 1, cw: 1, cd: 1, ww: 1, wd: 1, belly: 0, hunch: 0, foot: 1 };
export const ANK = 3;
export const standOf = (B) => B.thi + B.shi + 1.8;
export const footNeed = (p) => { const r = p * rad, s = Math.sin(r), c = Math.cos(r); return Math.max(-2.6 * s + 3 * c, 6.2 * s + 3 * c, 1.4 * c + 6.4 * s); };
// a planted foot whose heel peels: the toe stays where it stood (x0 = the ankle's place when flat)
export const peel = (x0, p) => { const r = p * rad; return [x0 + 7 - (7 * Math.cos(r) - 3 * Math.sin(r)), footNeed(p), p]; };

// Pose: hip [x, how far over (or under) his standing height], lean (deg, + forward), yaw (deg the chest is turned to the
// eye), yawP (the hips' own turn), sy / syF shoulder lift, br breath 0..1, fn / ff near and far foot [x, ankle height,
// pitch (+ = toes down)], an / af arm angles [upper, bend] or hn / hf hands at a place in the frame [x, y], elN / elF -1 to
// bend the elbow the other way, front / back: the far arm passes before / behind him, hd head nod, face, handN / handF,
// holdN / holdF what each hand holds, cw / fl / kick for the cloth, seat [how high, how far on] what he sits on (his clothes lie on it).
export function solve(p, B) {
  const hip = [p.hip[0], -(standOf(B) + p.hip[1])], up = dir(180 - (p.lean || 0)), fr = [-up[1], up[0]], sy = p.sy || 0, yaw = p.yaw ?? 38, yawP = p.yawP ?? yaw * 0.6, T = B.torso, hu = B.hunch + (p.hunch || 0);
  const curve = (u) => hu * Math.pow(clamp((u - 2) / (T - 2), 0, 1.2), 1.6);
  const at = (u, f, r, y = yaw) => { const c = Math.cos(y * rad), s = Math.sin(y * rad), h = f * c - r * s + curve(u); return [hip[0] + up[0] * u + fr[0] * h, hip[1] + up[1] * u + fr[1] * h, f * s + r * c]; };
  const dr = (u, f, r, y = yaw) => { const c = Math.cos(y * rad), s = Math.sin(y * rad), h = f * c - r * s; return [up[0] * u + fr[0] * h, up[1] * u + fr[1] * h, f * s + r * c]; };
  const nk = at(T, 0, 0), neck = [nk[0], nk[1]], sN = at(T - B.shu + sy, B.shf, B.shr), sF = at(T - B.shu + (p.syF ?? sy * 0.7), B.shf, -B.shr);
  const floor = (q, m = 1.6) => [q[0], Math.min(q[1], -m)];
  const reach = (sh, t) => { const d = Math.hypot(t[0] - sh[0], t[1] - sh[1]), over = d - (B.ua + B.fa - 0.4); if (over <= 0) return [sh[0], sh[1]]; const k = Math.min(3.4, over) / d; return [sh[0] + (t[0] - sh[0]) * k, sh[1] + (t[1] - sh[1]) * k]; };
  const arm = (S3, a, tgt, flip) => { const s0 = [S3[0], S3[1]];
    if (tgt) { const sh = reach(s0, tgt), r = ikp(sh, tgt, B.ua, B.fa, flip === -1 ? -1 : 1); return { sh, el: floor(r.mid), hand: floor(r.end), z: S3[2] }; }
    const el = floor(add(s0, dir(a[0]), B.ua)), hand = floor(add(el, dir(a[0] + a[1]), B.fa)); return { sh: s0, el, hand, z: S3[2] }; };
  const armN = arm(sN, p.an || [-10, 22], p.hn, p.elN), armF = arm(sF, p.af || [14, 22], p.hf, p.elF);
  const leg = (R3, f, kb) => { const root = [R3[0], R3[1]], pitch = f[2] || 0, h = Math.max(f[1], footNeed(pitch)), r = ikp(root, [f[0], -h], B.thi, B.shi, kb ?? -1); return { root, knee: floor(r.mid, 2.4), ankle: r.end, pitch, z: R3[2] }; };
  const legN = leg(at(0, 0, B.hr, yawP), p.fn, p.kn), legF = leg(at(0, 0, -B.hr, yawP), p.ff, p.kf), zN = 3.4, zF = -3.4, L = (q, z) => [q[0], q[1], z];
  const toe = (l, z) => { const c = Math.cos(l.pitch * rad), s = Math.sin(l.pitch * rad); return [L([l.ankle[0] - c * 1.4, l.ankle[1] - s * 1.4], z), L([l.ankle[0] + c * 5 - s * 1.2, l.ankle[1] + s * 5 + c * 1.2], z), 2.4]; };
  const k = B.leg, limbs = [toe(legN, zN), toe(legF, zF), [L(legN.root, legN.z), L(legN.knee, zN), 3.7 * k], [L(legN.knee, zN), L(legN.ankle, zN), 3.0 * k], [L(legF.root, legF.z), L(legF.knee, zF), 3.7 * k], [L(legF.knee, zF), L(legF.ankle, zF), 3.0 * k], [at(0.5, 0, 3, yawP), at(0.5, 0, -3, yawP), 4.5 * lerp(1, B.ww, 0.6)]];
  if (B.belly > 1) limbs.push([at(5, B.belly * 0.62, 2, yawP), at(5, B.belly * 0.62, -2, yawP), 4.2 * B.wd + B.belly * 0.5]);
  const back = [[at(4, 0, 2.4), at(4, 0, -2.4), 4.4 * B.wd], [at(T * 0.6, 0, 3.4), at(T * 0.6, 0, -3.4), 5 * B.cd], [at(T - 3, 0, 4), at(T - 3, 0, -4), 4.6 * B.cd]];   // what a cloak lies on
  return { hip, up, fr, neck, yaw, yawP, back, seat: p.seat, at, dir: dr, armN, armF, legN, legF, limbs, zN, zF, B };
}

// ---------------------------------------------------------------- which piece a pixel is
export const G = { skirt: 1, trunk: 2, armN: 3, armF: 4, legN: 5, legF: 6, bootN: 7, bootF: 8, head: 9, neck: 10, collar: 11, apron: 12, handN: 13, handF: 14, cape: 15, prop: 16, propF: 17, small: 18, back: 19, bell: 20, bellF: 21, plateN: 22, plateF: 23 };
const HOLY = new Set([G.head, G.handN, G.handF, G.prop, G.propF, G.small, G.back]);   // pixelled by hand or placed to the pixel: never tidied

// ---------------------------------------------------------------- the parts
// a leg. o: { R trouser stuff (mat), boot (mat), kind: 'tall' | 'short' | 'shoe' | 'greave', knee (colour of a patch) }
export function drawLeg(V, g, L, far, o) {
  const k = g.B.leg, z = far ? g.zF : g.zN, d = far ? -1 : 0, TR = o.R, BT = o.boot, gl = far ? G.legF : G.legN, gb = far ? G.bootF : G.bootN;
  const root = [...L.root, L.z], knee = [...L.knee, z], shin = sub(L.ankle, L.knee), sl = len(shin) || 1, u = [shin[0] / sl, shin[1] / sl], n = [-u[1], u[0]], bk = n[0] <= 0 ? 1 : -1;
  const T = (q) => TR(lum(q), d);
  if (!o.robe) V.tube([root, m3(root, knee, 0.5), knee], [3.9 * k, 3.45 * k, 2.7 * k], T, gl);
  // trunk hose: slop: { S: [stuff, stuff], band } two stuffs in panes, blown out over the thigh and gathered above the knee
  if (o.slop) { const W = o.slop; V.tube([[root[0], root[1] - 1, root[2]], m3(root, knee, 0.2), m3(root, knee, 0.46), m3(root, knee, 0.64)], [4.4 * k, 5.6 * k, 5.7 * k, 4 * k], (q) => W.S[Math.floor((q.x - lerp(root[0], knee[0], q.q * 0.64) + 20.4) / 2) & 1](lum(q) - (q.q > 0.84 ? 0.3 : 0), d), gl, { flat1: true }); V.tube([m3(root, knee, 0.62), m3(root, knee, 0.76)], [3.9 * k, 3.6 * k], (q) => W.band(lum(q), d), gl, { flat0: true, flat1: true }); }
  const at = (t, b = 0) => [lerp(L.knee[0], L.ankle[0], t) + n[0] * bk * b, lerp(L.knee[1], L.ankle[1], t) + n[1] * bk * b, z];
  const calf = (q) => (-q.s * bk > 0.34 && -q.s * bk < 0.86 ? 1 : 0);
  if (o.kind === 'tall') {
    V.tube([at(0.1), at(0.36, 0.7), at(0.74, 0.2), at(1.02)], [2.75 * k, 3 * k, 2.2 * k, 2.05 * k], (q) => (q.q > 0.8 && q.q < 0.9 ? BT(-1, d) : BT(calf(q) && q.q > 0.1 && q.q < 0.74 ? 0.95 : Math.min(0.8, lum(q)), d)), gb);
    V.tube([at(-0.02), at(0.14)], [3.4 * k, 3.05 * k], (q) => (q.q > 0.72 ? BT(-1, d) : BT(lum(q) + 0.12, d)), gb, { flat0: true, flat1: true });
  } else if (o.kind === 'greave') {
    V.tube([at(0.06), at(0.34, 0.8), at(0.76, 0.2), at(1.02)], [2.9 * k, 3.2 * k, 2.3 * k, 2.2 * k], (q) => (-q.s * bk > 0.1 && -q.s * bk < 0.42 ? BT(1, d) : BT(lum(q) - 0.05, d)), gb);
    V.tube([at(-0.12), at(0.12)], [3.2 * k, 3.5 * k], (q) => (q.q > 0.8 ? BT(-1, d) : BT(lum(q) + 0.1, d)), gb);   // the knee cop
  } else if (o.robe) V.tube([at(0.8), at(1)], [2 * k, 2 * k], T, gl);   // under a robe to the floor: his feet, no more
  else {
    V.tube(o.kind === 'short' ? [at(0), at(0.4, 0.55), at(0.62, 0.3)] : [at(0), at(0.4, 0.55), at(0.95)], [2.7 * k, 2.75 * k, (o.kind === 'short' ? 2.5 : 2.2) * k], T, gl);
    if (o.kind === 'short') { V.tube([at(0.6), at(0.8, 0.15), at(1.02)], [2.75 * k, 2.35 * k, 2.15 * k], (q) => BT(lum(q), d), gb); V.tube([at(0.56), at(0.67)], [3 * k, 2.9 * k], (q) => (q.q > 0.75 ? BT(-1, d) : BT(lum(q) + 0.2, d)), gb, { flat0: true, flat1: true }); }
  }
  const a = L.pitch * rad, fa = [Math.cos(a), Math.sin(a)], fb = [-fa[1], fa[0]], w = g.B.foot, Q = (x, y) => [L.ankle[0] + fa[0] * x * w + fb[0] * y, L.ankle[1] + fa[1] * x * w + fb[1] * y];
  const plate = o.kind === 'greave';
  V.poly([Q(-2.6, -1.7), Q(2, -1.9), Q(4, -0.3), Q(7, plate ? 1.2 : 1.3), Q(7.3, 2.95), Q(1.1, 2.95), Q(0.6, 2.3), Q(-0.4, 2.3), Q(-0.5, 2.95), Q(-2.9, 2.95)], z + 2.2, (x, y) => { const v = [x - L.ankle[0], y - L.ankle[1]], lx = (v[0] * fa[0] + v[1] * fa[1]) / w, ly = v[0] * fb[0] + v[1] * fb[1]; return ly > 2.05 ? BT(-1, d - 1) : plate && lx > 0 && Math.abs(((lx + 0.4) % 2.3) - 1.1) < 0.42 ? BT(plate ? 0.1 : -1, d) : lx > (plate ? -1 : 1.4) && ly < 1.1 + (lx - 1.4) * 0.12 ? BT(0.95, d) : BT(plate ? 0.66 : 0.4, d); }, gb);
}

// an arm. o: { S sleeve (mat), kind: 'full' | 'rolled' | 'wide' | 'puff' (trim its bands, cuff its cuff), skin (mat), cuff (mat), trim (colour of a cuff's edge),
// hand ramp, shape, under (mat of a shirt cuff), cape: { S (mat), hem (colour), l } a mantle's fall over the sleeve,
// plate: (mat) an armoured arm, plateOnly: the pauldron alone (plateK its size, plateDy let down by so much), strap: (mat) a band of hide at the wrist }
export function drawArm(V, g, A, far, o) {
  const B = g.B, k = B.arm, z0 = A.z, d2 = sub(A.hand, A.el), dl = len(d2) || 1, u = [d2[0] / dl, d2[1] / dl], fr = !!o.front, dk = far && !fr ? -1 : 0, zb = o.z || 0;
  const zs = far ? (fr ? [z0 + 3, 7.5 + zb, 9.5 + zb] : [z0, z0 - 0.6, z0 + 1]) : [z0, z0 + 2.6 + zb * 0.5, z0 + 2.8 + zb], sh = [...A.sh, zs[0]], el = [...A.el, zs[1]], gr = far ? G.armF : G.armN, S = o.S, cut = (q) => lum(q) + (far ? -0.04 : 0.04);
  // a puffed sleeve: blown out from the shoulder, gathered over the elbow by a band, and again to the cuff; its folds run into the gathers
  const puff = o.kind === 'puff', pf = (q, a, b) => { const t = (q.q - a) / (b - a), e = Math.min(t, 1 - t), f = Math.abs(((q.s + 1) * 1.9 + 0.2) % 1.27); return S(cut(q) + (e > 0.3 ? 0.1 : -0.1), dk - (e < 0.26 && f < 0.5 ? 1 : 0)); };
  if (puff) V.tube([sh, m3(sh, el, 0.2), m3(sh, el, 0.52), m3(sh, el, 0.84), el], [3.6 * k, 4.7 * k, 5.2 * k, 3.7 * k, 2.6 * k], (q) => (q.q > 0.88 ? (o.trim ? o.trim[far && !fr ? 1 : cut(q) > 0.45 ? 3 : 2] : S(-1, dk)) : pf(q, 0, 0.88)), gr);
  else V.tube([sh, m3(sh, el, 0.42), el], [3.5 * k, 3.1 * k, 2.45 * k], (q) => S(cut(q), dk - (q.q > 0.86 && q.s * (u[0] >= 0 ? 1 : -1) > 0.1 ? 1 : 0)), gr);
  const on = (t) => [A.el[0] + d2[0] * t, A.el[1] + d2[1] * t, lerp(zs[1], zs[2], t)], back = (px) => on(clamp(1 - px / dl, 0, 1)), past = (px) => [A.hand[0] + u[0] * px, A.hand[1] + u[1] * px, zs[2]];
  let hz = zs[2] + 1.5;
  if (o.kind === 'rolled') {
    V.tube([el, on(0.35), back(0.4)], [2.35 * k, 2.55 * k, 1.8 * k], (q) => o.skin(cut(q), dk), gr);
    if (o.roll) V.tube([on(-0.12), on(o.roll)], [2.6 * k, 2.6 * k], (q) => S(cut(q), dk), gr);   // (roll: how far down the forearm the sleeve still comes)
    V.tube([on((o.roll || 0) - 0.12), on((o.roll || 0) + 0.14)], [2.75 * k, 2.85 * k], (q) => (q.q > 0.7 ? S(-1, dk) : S(cut(q) + 0.25, dk)), gr, { flat0: true, flat1: true });
  } else if (o.kind === 'wide') {
    const m = o.mouth || 3.5; V.tube([el, on(0.45), back(1.8)], [2.6 * k, 3 * k, m * k], (q) => S(cut(q), dk), gr, { flat1: true });
    V.tube([back(2.6), back(1.2)], [m * k + 0.1, m * k + 0.15], (q) => (o.trim ? o.trim[far && !fr ? 1 : cut(q) > 0.45 ? 3 : 2] : S(cut(q), dk + 1)), gr, { flat0: true, flat1: true });
    // the mouth of the sleeve hangs open under the wrist, and swings late
    const sw = o.swing || 0, w0 = on(0.25), w1 = back(1.4), dp = o.fall ?? 6.5, lay = w1[1] >= w0[1] ? 1 : 1, bot = [w1[0] - u[0] * 1.2 + sw, w1[1] + dp * lay, 0], mid = [lerp(w0[0], w1[0], 0.42) + sw * 0.6, lerp(w0[1], w1[1], 0.42) + dp * 0.62 + 1, 0], zz = Math.min(w0[2], w1[2]) - 0.8;
    if (dp > 0) V.poly([[w0[0], w0[1]], [w1[0], w1[1]], [bot[0], bot[1]], [mid[0], mid[1]]], zz, (x, y) => { const t = clamp((y - w1[1]) / dp), e = bot[1] - y; const hx = lerp(w1[0], bot[0], t); return x > hx - 1.25 ? (o.trim ? o.trim[far && !fr ? 1 : 2] : S(0.7, dk)) : e < 1.1 && x > mid[0] ? S(-1, dk) : S(Math.abs(((x - hx) * 0.55 + t * 2.2) % 2) < 0.7 ? 0 : 0.4, dk); }, far ? G.bellF : G.bell);
    V.tube([back(1.6), past(0.2)], [1.9 * k, 1.75 * k], (q) => (o.under || o.skin)(cut(q), dk), gr);
  } else if (puff) {
    V.tube([el, on(0.2), on(0.52), back(3)], [2.7 * k, 3.9 * k, 3.8 * k, 2.4 * k], (q) => pf(q, 0, 1), gr);
    V.tube([back(3.2), back(0.4)], [2.5 * k, 2.4 * k], (q) => (o.trim && q.q < 0.34 ? o.trim[far && !fr ? 1 : q.s > 0.35 ? 2 : 3] : (o.cuff || S)(cut(q) + 0.1, dk)), gr, { flat0: true, flat1: true });
  } else {
    V.tube([el, back(1.4)], [2.45 * k, 2.1 * k], (q) => S(cut(q), dk - (q.q < 0.1 ? 1 : 0)), gr);
    if (o.cuff) { const cl = o.cuffL || 4.2; V.tube([back(cl), back(0.5)], [2.9 * k, 2.6 * k], (q) => (o.trim && q.q < 0.27 ? o.trim[far && !fr ? 1 : q.s > 0.35 ? 2 : 3] : o.cuff(cut(q) + 0.1, dk)), gr, { flat0: true, flat1: true }); }
    if (o.under) V.tube([back(0.6), past(0.6)], [2 * k, 1.9 * k], (q) => o.under(cut(q) + 0.2, dk), gr, { flat0: true, flat1: true });
  }
  if (o.cape) { const c = o.cape, cu = sub(A.el, A.sh), cl = len(cu) || 1, L = c.l || 6.2, ce = [A.sh[0] + cu[0] / cl * L, A.sh[1] + cu[1] / cl * L, lerp(zs[0], zs[1], 0.66) + 0.5], cs = [A.sh[0], A.sh[1] - 0.2, zs[0] + 0.3], w = c.w || 4.35;
    V.tube([cs, ce], [w * k - 0.35, w * k], (q) => { const rag = c.rag ? (Math.floor((q.s + 2) * 2.4) & 1) * 0.12 : 0; if (rag && q.q > 0.9) return 0; return q.q > 0.84 - rag && c.hem ? c.hem[far && !fr ? 1 : cut(q) > 0.45 ? 3 : 2] : q.q > 0.72 - rag ? c.S(cut(q), dk - 1) : c.S(cut(q), dk); }, gr, { flat1: true }); }
  if (o.plate) { const P = o.plate, cu = sub(A.el, A.sh), cl = len(cu) || 1, py = o.plateDy || 0, at = (l, zz = 0) => [A.sh[0] + cu[0] / cl * l, A.sh[1] + cu[1] / cl * l + py, lerp(zs[0], zs[1], clamp(l / cl)) + zz], gp = far ? G.plateF : G.plateN;
    // a domed pauldron with a gilt edge and one lame under it, the cop at the elbow, the vambrace
    const pk = k * (o.plateK ?? 1), pl = o.plateK ?? 1;
    V.tube([at(3.4 * pl, 0.4), at(7.2 * pl, 0.4)], [3.9 * pk, 4 * pk], (q) => (q.q > 0.8 ? P(-1, dk) : P(lum(q) - 0.05, dk)), gp, { flat1: true });
    V.tube([at(-1.8 * pl, 0.6), at(4.4 * pl, 0.6)], [4.7 * pk, 5.3 * pk], (q) => (q.q > 0.9 ? P(-1, dk) : q.q > 0.76 && o.plateTrim ? o.plateTrim[far && !fr ? 1 : cut(q) > 0.45 ? 3 : 2] : P(lum(q) - 0.02, dk)), gp, { flat1: true });
    if (!o.plateOnly) V.tube([on(-0.06), on(0.1)], [3.1 * k, 3 * k], (q) => P(lum(q) + 0.1, dk), gp);
    if (!o.plateOnly) V.tube([on(0.22), back(1)], [2.75 * k, 2.5 * k], (q) => (q.q > 0.84 || q.q < 0.1 ? P(-1, dk) : P(lum(q), dk)), gp, { flat0: true, flat1: true }); }
  if (o.strap) V.tube([back(3.4), back(0.6)], [2.3 * k, 2.15 * k], (q) => (q.q < 0.2 ? o.strap(-1, dk) : o.strap(cut(q) + 0.1, dk)), gr, { flat0: true, flat1: true });
  const shp = o.shape || 'open', im = handImg(shp, u[0], u[1], far && !fr, o.hand), ex = /open|splay|palm|cup|point/.test(shp) ? 2 : 1.6, hc = [A.hand[0] + u[0] * ex, A.hand[1] + u[1] * ex];
  if (!o.noHand) V.sprite(im, hc[0] - im.w / 2, hc[1] - im.h / 2, hz, far ? G.handF : G.handN);
  return { hz, u, at: hc, img: im };
}

// the trunk: a barrel in the body's own space, painted by where on it a point lies.
// S.trunk({ u (up from the hip on a trunk of 17.5), s (px round from the breastbone, + to his right), as, full (px all round), v (light), p }) -> colour
const bustAt = (B, u) => (B.bust ? B.bust * Math.exp(-(((u - 11.4) / (u < 11.4 ? 2.5 : 3.1)) ** 2)) : 0);
const RINGS = [[-2, 4.6, 6.3], [1, 4.7, 6.5], [3.4, 4.3, 6.1], [5.4, 4.2, 5.9], [8, 4.6, 6.5], [11, 5.1, 7.2], [13.4, 5.0, 8.1], [15.4, 4.6, 8.0], [16.7, 3.9, 6.4], [17.6, 3.1, 4.2], [18.2, 2.4, 2.8]], NC = 32;
export function drawTrunk(V, g, p, paint) {
  const B = g.B, br = p.br || 0, rows = [], arc = [], ku = B.torso / 17.5, sw = B.shr / 7.9;
  for (const [u, a, b] of RINGS) {
    const hi = clamp((u - 6) / 7), wide = lerp(B.ww, u > 12.5 ? sw * lerp(B.cw, 1, 0.5) : B.cw, hi), deep = lerp(B.wd, B.cd, hi), bump = Math.exp(-(((u - 5.4) / 4.6) ** 2)) * B.belly;
    const y = lerp(g.yawP, g.yaw, clamp((u - 2) / 9)), ch = u > 7 && u < 15 ? br * 0.5 : 0, row = [], s = [0], hipK = B.hipw ? lerp(B.hipw / B.ww, 1, clamp((u - 0.6) / 3.2)) : 1, hipD = B.hipd ? lerp(B.hipd / B.wd, 1, clamp((u - 0.6) / 3.2)) : 1, bust = bustAt(B, u);
    for (let j = 0; j <= NC; j++) { const th = (j / NC) * 2 * Math.PI - Math.PI, ct = Math.cos(th), st = Math.sin(th), e = 0.8, f = Math.sign(ct) * Math.pow(Math.abs(ct), e) * (a * deep * hipD + ch) + (ct > 0 ? bump * Math.pow(ct, 0.6) + (bust ? bust * Math.pow(ct, 0.7) : 0) : 0) + (u > 12 ? (B.shf || 0) * 0.5 * clamp((u - 12) / 3) : 0), r = Math.sign(st) * Math.pow(Math.abs(st), e) * (b * wide * hipK + bump * 0.4);
      row.push(g.at(u * ku, f, r, y)); if (j) { const q = row[j - 1], w = row[j]; s.push(s[j - 1] + Math.hypot(q[0] - w[0], q[1] - w[1], q[2] - w[2])); } }
    rows.push(row); arc.push(s.map((v) => v - s[NC / 2]));
  }
  V.mesh(rows, (q) => { const i = clamp(Math.floor(q.i), 0, RINGS.length - 2), t = q.i - i, u = lerp(RINGS[i][0], RINGS[i + 1][0], t), j = clamp(Math.floor(q.j), 0, NC - 1), k = q.j - j, s = lerp(lerp(arc[i][j], arc[i][j + 1], k), lerp(arc[i + 1][j], arc[i + 1][j + 1], k), t), full = lerp(arc[i][NC], arc[i + 1][NC], t); return paint({ u, s, as: Math.abs(s), full, v: lum(q), p, x: q.x, y: q.y }); }, G.trunk);
}
// a sheet laid close over the trunk (a shawl, a hood's skirt, a cowl): rings [u, half depth, half width, set forward]
export function drawRings(V, g, rings, paint, group, o = {}) {
  const n = o.n || 28, ku = g.B.torso / 17.5, a0 = o.a0 ?? -180, a1 = o.a1 ?? 180;
  const rows = rings.map(([u, a, b, f0 = 0]) => Array.from({ length: n + 1 }, (_, j) => { const th = (lerp(a0, a1, j / n)) * rad, c = g.at(u * ku, -Math.cos(th) * a + f0, Math.sin(th) * b, lerp(g.yawP, g.yaw, clamp((u - 2) / 9))); c[2] += o.bias || 0; return c; }));
  V.mesh(rows, (q) => paint({ i: q.i, t: q.i / (rings.length - 1), a: lerp(a0, a1, q.j / n), v: lum(q), back: q.back }), group, o);
}
export function drawNeck(V, g, skin, w = 2.5) { V.tube([[...add(g.neck, g.up, -1.5), 0.4], [...add(add(g.neck, g.up, 4), g.fr, 0.8), 0.4]], [w + 0.3, w], (q) => skin(q.y > g.neck[1] - 3.4 ? lum(q) - 0.35 : -1, -1), G.neck); }
// a scarf or neckcloth: one snug turn between the jaw and the coat, in whole pixels. R: five steps of its ramp
export function drawWrap(V, g, R, o = {}) {
  const u = norm2([g.up[0] * 0.6, g.up[1] * 0.6 - 0.4]), f = [-u[1], u[0]], nk = add(add(g.neck, u, o.up ?? 0.4), f, o.fr ?? 0.2), w = o.w || 0, r0 = 13, x0 = Math.floor(nk[0]) - r0, y0 = Math.floor(nk[1]) - r0, im = new Img(r0 * 2, r0 * 2), n = R.length;
  for (let y = 0; y < r0 * 2; y++) for (let x = 0; x < r0 * 2; x++) { const q = [x0 + x + 0.5 - nk[0], y0 + y + 0.5 - nk[1]], a = q[0] * u[0] + q[1] * u[1], v = q[0] * f[0] + q[1] * f[1]; if (v < -5.6 - w || v > 5.6 + w) continue;
    let top = 2.9 + (o.h || 0) - 0.13 * (v + 4), bot = -1.3 - 0.13 * (v + 4); if (v < -4 - w) { const k = (-4 - w - v) * 0.9; top -= k; bot += k; } if (v > 4.2 + w) { const k = (v - 4.2 - w) * 1.1; top -= k; bot += k * 0.6; }
    if (a > top || a < bot) continue; const t = (a - bot) / (top - bot); im.px(x, y, R[t > 0.7 ? n - 2 : t < 0.3 ? n - 4 : n - 3]); }
  const gl = add(add(nk, f, 2.2), u, 1.7), gx = Math.floor(gl[0]) - x0, gy = Math.floor(gl[1]) - y0; for (const d of [0, 1]) if (im.d[gy * im.w + gx - d]) im.px(gx - d, gy, R[n - 1]);
  V.sprite(im, x0, y0, o.z ?? 11, G.collar);
  return add(add(nk, f, -5.6 - w), u, 0.4);
}

// ---------------------------------------------------------------- the frame
const VOL = new Map(), vol = (w, h, ox, oy) => { const k = `${w}x${h}`; let v = VOL.get(k); if (!v) VOL.set(k, (v = new Vol(w, h, ox, oy))); v.ox = ox; v.oy = oy; return v.clear(); };
export const norm2 = (q) => { const l = Math.hypot(q[0], q[1]) || 1; return [q[0] / l, q[1] / l]; };
const RAMPS = [H.trouser, H.leather, H.skin, H.shirt, H.steel, F.skinD, F.skinP, F.olive, F.apron, F.grey, F.pink, F.ochre, F.teal, F.blonde, F.indigo, F.cream, F.black, F.slate, A.silver, A.crimson, A.jade, A.ivory, A.horn, A.linen, A.plum, E.wood, E.iron, E.grass, E.marble, E.bark, E.bronze];
const DARK = new Map(); for (const R of RAMPS) R.forEach((c, i) => { if (!DARK.has(c)) DARK.set(c, R[i > 3 ? 2 : i > 2 ? 1 : 0]); });
const KEEP = new Set([...E.gold.slice(2), ...H.gold.slice(1), A.silver[4], A.copper[3]]);

// S: a person (people.mjs). S.draw(V, g, p, X) lays the forms; X collects anchors and what is pixelled by hand afterwards.
export function frameOf(S, p, size = [128, 128, 56, 108]) {
  const Fr = new Frame(...size), g = p.g || solve(p, S.B), V = vol(...size), X = { after: [], late: [], anchors: {} };
  S.draw(V, g, p, X);
  const R = V.resolve(); Fr.img = R.img; finishPixels(R.img, R.grp, R.dep, Fr, S); for (const f of X.after) f(Fr.img, Fr); Fr.finish({ color: INK });
  for (const f of X.late) f(Fr.img, Fr);   // what has no outline: a blow's path, laid behind him
  Fr.anchors = X.anchors; return { F: Fr, g };
}
export const cloths = (V, p, S, name, paint, group, o) => { const C = S.cloth[name]; drawCloth(V, p.cloth[name], C, paint, group, lum, o); };
// what is done to the pixels once the forms are down: a line where one part passes in front of another, stray pixels taken
// into the cluster they stand in, and the night's cold rim along the back and the shoulders of dark stuffs
function finishPixels(im, grp, dep, Fr, S) {
  const w = im.w, h = im.h, src = Uint32Array.from(im.d);
  for (let y = Fr.oy; y < h; y++) for (let x = 0; x < w; x++) { im.d[y * w + x] = 0; src[y * w + x] = 0; }
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!src[i] || grp[i] === G.head || grp[i] === G.small) continue;
    let line = false; for (const [dx, dy, lit] of [[1, 0, 0], [0, -1, 0], [-1, 0, 1], [0, 1, 1]]) { const k = i + dy * w + dx; if (!src[k] || grp[k] === G.small || (grp[k] === grp[i] && dep[k] - dep[i] < 3.4) || dep[k] - dep[i] < 0.9) continue; if (!lit || src[i] === src[k]) { line = true; break; } }
    if (line) im.d[i] = DARK.get(src[i]) ?? src[i]; }
  for (let pass = 0; pass < 2; pass++) { const s = Uint32Array.from(im.d);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, c = s[i]; if (!c || HOLY.has(grp[i]) || KEEP.has(c)) continue; const nb = [s[i - 1], s[i + 1], s[i - w], s[i + w]]; if (nb.includes(c)) continue;
      const di = [s[i - w - 1], s[i - w + 1], s[i + w - 1], s[i + w + 1]].filter((q) => q === c).length; if (di > 1) continue; const same = nb.filter((q) => q); if (same.length < 2) { if (same.length === 1 && !di) im.d[i] = 0; continue; } const own = [i - 1, i + 1, i - w, i + w].filter((k) => s[k] && grp[k] === grp[i]).map((k) => s[k]), from = own.length ? own : same; im.d[i] = from.slice().sort((a, b) => from.filter((q) => q === b).length - from.filter((q) => q === a).length)[0]; } }
  // crumbs: a spot of one or two pixels inside a piece takes the colour round it
  const seen = new Uint8Array(w * h);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x, c = im.d[i]; if (!c || seen[i] || HOLY.has(grp[i]) || KEEP.has(c)) continue; const st = [i], cl = []; seen[i] = 1; while (st.length) { const q = st.pop(); cl.push(q); for (const d of [1, -1, w, -w]) { const k = q + d; if (!seen[k] && im.d[k] === c) { seen[k] = 1; st.push(k); } } }
    if (cl.length > 2) continue; const n = new Map(); for (const q of cl) for (const d of [1, -1, w, -w]) { const k = q + d; if (im.d[k] && im.d[k] !== c && grp[k] === grp[i] && !KEEP.has(im.d[k])) n.set(im.d[k], (n.get(im.d[k]) || 0) + 1); }
    if (n.size) { const b = [...n].sort((a, z) => z[1] - a[1])[0][0]; for (const q of cl) im.d[q] = b; } }
  // the rim: S.rim maps a stuff's colour to its lit edge. Two pixels together or none
  if (S.rim) { const s = Uint32Array.from(im.d), rim = new Uint8Array(w * h), on = new Set([G.trunk, G.armN, G.collar, G.cape, ...(S.rimSkirt ? [G.skirt] : [])]);
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (!s[i] || !on.has(grp[i]) || !S.rim.has(s[i])) continue; if (!s[i - w] || (!s[i - 1] && (grp[i] !== G.skirt || !s[i - w - 1]))) rim[i] = 1; }
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const i = y * w + x; if (rim[i] && (rim[i - 1] || rim[i + 1] || rim[i - w] || rim[i + w] || rim[i - w + 1] || rim[i + w - 1] || rim[i - w - 1] || rim[i + w + 1])) im.d[i] = S.rim.get(s[i]); } }
}
// a rim for stuffs: every step of the ramps given to one colour, the darkest step a step lower
export const rimOf = (pairs) => { const m = new Map(); for (const [R, hi, lo] of pairs) R.forEach((c, i) => m.set(c, i < 1 ? lo ?? hi : hi)); return m; };
// a place on the trunk's skin: u up from the hip (on a trunk of 17.5), deg round him (0 his back, 90 the near side, 180 his
// breastbone), out px off it
export function surf(g, u, deg, out = 0) {
  const B = g.B, k = RINGS.findIndex((q) => q[0] >= u), i = clamp(k, 1, RINGS.length - 1), a0 = RINGS[i - 1], a1 = RINGS[i], t = clamp((u - a0[0]) / (a1[0] - a0[0])), hi = clamp((u - 6) / 7), sw = B.shr / 7.9;
  const a = lerp(a0[1], a1[1], t) * lerp(B.wd, B.cd, hi), b = lerp(a0[2], a1[2], t) * lerp(B.ww, u > 12.5 ? sw * lerp(B.cw, 1, 0.5) : B.cw, hi), bump = Math.exp(-(((u - 5.4) / 4.6) ** 2)) * B.belly, bust = bustAt(B, u), hipK = B.hipw ? lerp(B.hipw / B.ww, 1, clamp((u - 0.6) / 3.2)) : 1, hipD = B.hipd ? lerp(B.hipd / B.wd, 1, clamp((u - 0.6) / 3.2)) : 1, fc = -Math.cos(deg * rad), rs = Math.sin(deg * rad), e = 0.8;
  const f = Math.sign(fc) * Math.pow(Math.abs(fc), e) * a * hipD + (fc > 0 ? bump * Math.pow(fc, 0.6) + (bust ? bust * Math.pow(fc, 0.7) : 0) : 0) + out * fc, r = Math.sign(rs) * Math.pow(Math.abs(rs), e) * (b * hipK + bump * 0.4) + out * rs;
  return g.at((u * B.torso) / 17.5, f, r, lerp(g.yawP, g.yaw, clamp((u - 2) / 9)));
}
