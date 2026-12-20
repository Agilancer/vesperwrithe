import { bakeRootmaw } from './_rootmaw.mjs';
import {mothWing,tickShell} from './_seedpods.mjs';
// The Swarm: what crawls and flies in the castle. The vault spider on its thread, the roller beetle, the pall moth, the
// spire wasp, the glasshouse mantis, the ossuary scorpion, the barrow centipede, the bombardier beetle, the plague
// locust, the blood tick, the carrion grub and the blowfly it becomes, the stag beetle.
// Atlas foe_insects; behaviour in src/foes/insects.js. Painter space: x forward, y down, the floor on y = 0.
import { Img, C, clamp, lerp, hash, bayer, INK, add, sub, mid, unit, perp, dv, along, vlen, ball, tube, plate, sheetShade, dot, line, smear, veilAt, tween, cycle, bakeKinds, bakeShot, kindSheet, familySheet, zoom } from './_wild.mjs';
import { FOES_BEASTS as P, ENV, GORE } from '../palette.mjs';
import { model, shape, taper, trace, stamp, despeckle, meet } from './_craft.mjs';
import { centiWhole } from './_centipede.mjs';

const VOID = C('#0e0814'), BONE = P.silk, RED = GORE.blood;
// a body frame: c the centre, tilt in degrees (+ the front up). B(x, y): x along the body (forward), y across it (up)
const frame = (c, tilt) => { const f = dv(90 + tilt), u = dv(180 + tilt); return (x, y) => [c[0] + f[0] * x + u[0] * y, c[1] + f[1] * x + u[1] * y]; };
// a two-bone joint from a to b, the knee on the high side (an insect's leg) or the low side
function knee(a, b, l1, l2, high = true) {
  const d0 = vlen(sub(b, a)), d = clamp(d0, 0.5, l1 + l2 - 0.05), u = unit(a, b), x = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, l1 * l1 - x * x)), m = add(a, u, x), n = perp(u);
  const k1 = add(m, n, h), k2 = add(m, n, -h), end = d0 > l1 + l2 ? add(a, u, l1 + l2) : b;
  return [high ? (k1[1] < k2[1] ? k1 : k2) : (k1[1] > k2[1] ? k1 : k2), end];
}
// a jointed leg, thin, dark when far
// in a jump (JP set while one of its frames is drawn): tuck draws each foot in under its root, splay sets it wider
let JP = null;
const jfoot = (root, foot) => { const t = JP.tuck || 0, s = JP.splay || 0; return [lerp(foot[0], root[0], t * 0.6) + (foot[0] - root[0]) * s, lerp(foot[1], root[1] + 2, t)]; };
function leg(L, T, root, foot, l1, l2, R, far, o = {}) { if (JP) foot = jfoot(root, foot); const [k, e] = knee(root, foot, l1, l2, o.low !== true); tube(L, [T(root), T(k), T(e)], o.w || [2, 1.6, 1.1], R, { bias: far ? -0.3 : -0.05 }); return e; }
// a wing of glass: a long oval veiled into a dither, veins on it
function glassWing(L, T, root, a, len, wid, far) {
  const tip = along(root, a, len), m = mid(root, tip, 0.55), n = perp(unit(root, tip)), pts = [];
  for (let i = 0; i <= 10; i++) { const t = i / 10; pts.push(add(mid(root, tip, t), n, Math.sin(t * Math.PI) * wid * (t < 0.5 ? 0.8 : 1))); }
  for (let i = 10; i >= 0; i--) { const t = i / 10; pts.push(add(mid(root, tip, t), n, -Math.sin(t * Math.PI) * wid * 0.35)); }
  L.poly(pts.map(T), (x, y) => (veilAt(x, y, far ? 0.35 : 0.75) ? P.wingGlass[far ? 1 : 3] : 0));
  line(L, T(root), T(tip), P.wingGlass[far ? 0 : 1]); line(L, T(add(root, n, wid * 0.3)), T(add(m, n, wid * 0.6)), P.wingGlass[far ? 0 : 2]);
}
const fadeOut = (base, n = 3, dur = 5) => Array.from({ length: n }, (_, i) => [dur, { ...base, fade: [0.35, 0.65, 0.88][i] }]);

// ------------------------------------------------------------------------------------------------ the vault spider
// A hunting spider the size of a hound, purple-black and velvet, a bone-white death's head on its back. Drawn with the
// craft (_craft.mjs) in two views. On its thread it hangs head down and is seen from behind, as one sees a spider let
// down from a vault: the round abdomen, its skull facing him across the top of the hurt box (the thread runs into it at
// -20), the carapace under it shorter than the abdomen with its eight ember eyes at the bottom edge, the chelicerae and
// their fangs pointing at him, and the eight legs spread round it in a star, each jointed and lit along its top. On the
// floor it is seen side on: carapace and abdomen joined at the waist, the legs on high knees fanned so that no two feet
// land within 3 px, the hind pairs starting at the waist and running back under the skull; its walk is the spider's
// alternating tetrapod, each planted foot drawn exactly as far back as the body goes on (speed 1.1 px a tick). To bite
// it rears and lifts its first two pairs, bent at the knee, over its head and bares its fangs, then lunges fangs first
// with those legs swept back. It dies in a half-roll: reeling, rolled onto its side with its back to him, then on its
// back with its thin legs folded over it.
// Pose (hanging): m 'hang', cy (the drop: the body's place over y = 0), spread, curl, tw (twitch phase), fang (0..1),
// ab (abdomen pulse)
// Pose (floor): cy, tilt (+ front up), cx (lunge), gait (0..3, the walk's frame), fang, raise (front legs up, 0..1),
// strike (front legs swept back, 0..1), plant (per leg, the foot's shift), curl (legs drawn in), side (death: rolled
// onto its side, its back to him), dead (on its back)
const SPK = [P.silk[1], P.silk[2], P.silk[3]];
// the death's head, hand-pixelled: h lit bone, w bone, s shadowed bone, k the dark of the sockets and teeth
const SKULLMARK = { back: ['..hhhh..', '.hhhhhhw', 'hhhwwhww', 'hkkwwkkw', 'hkkwwkks', 'wwwkkwws', '.wssssw.', '..s.s.s.'], side: ['..hhh..', '.hhhhw.', 'hkkhkkw', 'hkkwkks', '.hwkws.', '..sws..', '..s.s..'] };
// a grid turned a quarter counter-clockwise (its top to the left): the back's marks as it lies on its side
const ccw = (rows) => Array.from({ length: rows[0].length }, (_, y) => rows.map((r) => r[rows[0].length - 1 - y]).join(''));
const SPAL = (R) => ({ h: SPK[2], w: SPK[1], s: SPK[0], k: R[0] });
// a jointed leg through [x, y, half-width] points (painter space): lit along its whole upper edge from the root to the
// claw, a mid tone, its underside dark; the far legs two steps down; the knee's cap catches the light
function spiderLeg(L, T, pts, R, far, o = {}) {
  const m = shape(L, taper(pts, 3).map(T), false), b = m.bounds(); if (!b) return m;
  const [hi, mid, lo] = far ? [2, 1, 0] : [4, 2, 1];
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue;
    const top = !m.a(x, y - 1) || (!m.a(x + 1, y) && !m.a(x + 1, y - 1)), under = !m.a(x, y + 1) && m.a(x, y - 1);
    L.px(x, y, R[top ? hi : under ? lo : mid]);
  }
  if (!far && o.cap !== false && pts.length > 3) { const k = T([pts[1][0], pts[1][1]]), x = Math.round(k[0]), y = Math.round(k[1]); for (const [dx, dy] of [[0, -1], [1, -1], [0, 0], [1, 0]]) if (m.a(x + dx, y + dy) && !m.a(x + dx, y + dy - 1)) L.px(x + dx, y + dy, R[4]); }
  return m;
}
// two bones from a to b, the knee on the high side; a foot drawn in nearer than the bones can fold bends the second
// bone in with it
function sknee(a, b, l1, l2) {
  const d = vlen(sub(b, a)), l2e = d < l2 - l1 + 1 ? Math.max(1.5, d + l1 - 1) : l2;
  return knee(a, b, l1, l2e, true)[0];
}
// floor view: the near legs at rest, designed joint by joint (the root in the body's frame, the knee and the foot over
// the floor, standing at cy 11; bow: how far the ankle stands out of the line from the knee to the foot); the far ones
// stand 0.6 behind on the body and land between them (ff), so no two feet are nearer than 3 px. l1, l2: the femur and
// the rest of the leg, from that design. The femurs of the first two pairs leave the eyes a window between them.
const SLEG = [{ r: [5.6, -1.4], k: [14.5, -15.5], f: 26.5, fk: [11.5, -17], ff: 22, bow: 2 }, { r: [4.4, -1.6], k: [9, -17.5], f: 17.5, fk: [6, -18.5], ff: 13.5, bow: 1.6 }, { r: [2.4, -1.8], k: [-1, -19], f: -12, fk: [-3.5, -17.5], ff: -15.5, bow: 1 }, { r: [1.2, -1.6], k: [-7.5, -12], f: -21, fk: [-10.5, -12.5], ff: -25, bow: 0.6 }];
for (const D of SLEG) { const root = [D.r[0], -11 - D.r[1]], rf = [D.r[0] - 0.6, -11.5 - D.r[1]]; D.l1 = vlen(sub(D.k, root)); D.l2 = vlen(sub([D.f, 0], D.k)); D.fl1 = vlen(sub(D.fk, rf)); D.fl2 = vlen(sub([D.ff, 0], D.fk)); }
// the ankle between a knee and a foot, bowed out of their line toward the light
const ankleOf = (kn, ft, bow) => { const u = unit(kn, ft), n = perp(u), up = n[1] < 0 ? n : [-n[0], -n[1]]; return add(add(kn, u, vlen(sub(ft, kn)) * 0.55), up, bow); };
// the front pairs lifted in the threat (knee high, the shin hooked forward and down) and swept back in the lunge, as
// [knee, ankle, foot] in the body's frame; the far leg of each pair stands 1.2 behind and above
const SRAISE = [[[7.8, 9.4], [13.4, 10.6], [17.6, 5.4]], [[4.8, 8], [9.4, 9.2], [12.6, 4.6]]];
const SSWEEP = [[[3.8, 8.6], [-0.6, 12.4], [-4.6, 13.2]], [[2.6, 7.6], [-1.8, 10.4], [-5.4, 10.6]]];
// on its back: each near leg up off its root and its shin curled over, the first pairs forward over the head and the
// hind pairs back over the abdomen (offsets: knee from the root, the ankle from the knee, the claw from the ankle;
// painter space, y down); the far legs folded tighter inside them
const SDEAD = [[[5, -5], [1.5, -3.5], [2.5, 2]], [[2.5, -6.5], [2.5, -2.6], [2, 2.2]], [[-3, -6.5], [-3, -2.4], [-2.2, 2.4]], [[-6.5, -4.6], [-3.5, -2.6], [-2.4, 2.6]]];
// the alternating tetrapod: legs near 1, far 2, near 3, far 4 step together, then the other four; planted for frames
// 0 and 1 of its half (the foot moving back 4.4 px, what the body goes on in a frame), swung forward in the air in 2, 3
const GROUP = (i, s) => ((i + (s > 0 ? 0 : 1)) & 1);
function gaitFoot(i, s, g) {
  if (g === null || g === undefined) return [0, 0];
  const ph = (g + GROUP(i, s) * 2) % 4;   // 0, 1 planted; 2, 3 swinging
  return ph === 0 ? [2.2, 0] : ph === 1 ? [-2.2, 0] : ph === 2 ? [-0.8, 2.6] : [0.8, 3.2];
}
// on its back (the death's last pose): the body and legs as they were approved; the living floor view is spiderSide
function spiderSupine(F, p) {
  const R = P.spider, T = (q) => F.P(q), cy = p.cy ?? 11, tilt = p.tilt || 0, dead = p.dead || 0, curl = p.curl || 0, raise = p.raise || 0, strike = p.strike || 0, fang = p.fang || 0;
  const c = [p.cx || 0, -cy], B = frame(c, tilt), up = dead ? -1 : 1, U = (x, y) => T(B(x, y * up));
  const legPts = (i, s) => {
    const D = SLEG[i], far = s < 0, root = B(D.r[0] - (far ? 0.6 : 0), (D.r[1] + (far ? 0.5 : 0)) * up), w = far ? [0.6, 0.5, 0.42, 0.35] : [0.92, 0.8, 0.56, 0.36];
    if (dead) {   // on its back: thin jointed legs, each up off its root and its shin folded back in over the body
      const K = SDEAD[i], sc = far ? 0.72 : 1, o = far ? [-1, 1] : [0, 0], kn = add(add(root, [K[0][0] * sc, K[0][1] * sc]), o), an = add(kn, [K[1][0] * sc, K[1][1] * sc]), ft = add(an, [K[2][0] * sc, K[2][1] * sc]);
      return [[...root, 0.8], [...kn, 0.62], [...an, 0.48], [...ft, 0.35]];
    }
    const g = gaitFoot(i, s, p.gait);
    let foot = [(far ? D.ff : D.f) + g[0] + (p.plant ? p.plant[i] || 0 : 0), -g[1]];
    if (JP) { const t = JP.tuck || 0, sp = JP.splay || 0; foot = [lerp(foot[0], root[0], t * 0.55) + (foot[0] - root[0]) * sp, lerp(foot[1], root[1] + 3, t)]; }
    if (curl > 0) foot = [lerp(foot[0], root[0] + (i < 2 ? 4 : -4), curl * 0.7), lerp(foot[1], root[1] + 2, curl * 0.8)];
    let kn = far ? sknee(root, foot, D.fl1, D.fl2) : sknee(root, foot, D.l1, D.l2), an = ankleOf(kn, foot, D.bow * (far ? 0.8 : 1));
    if (i < 2 && (raise > 0 || strike > 0)) {   // the front pairs: lifted, bent at the knee in a V (the threat), or swept back
      const S = raise > 0 ? SRAISE[i] : SSWEEP[i], k = raise > 0 ? raise * (i === 0 ? 1 : 0.85) : strike, o = far ? [-1.2, 1.2] : [0, 0];
      const J = S.map((q) => B(q[0] + o[0], q[1] + o[1]));
      kn = [lerp(kn[0], J[0][0], k), lerp(kn[1], J[0][1], k)]; an = [lerp(an[0], J[1][0], k), lerp(an[1], J[1][1], k)]; foot = [lerp(foot[0], J[2][0], k), lerp(foot[1], J[2][1], k)];
    }
    return [[...root, w[0]], [...kn, w[1]], [...an, w[2]], [...foot, w[3]]];
  };
  // the far legs behind everything, in shadow
  F.part((L) => { for (let i = 3; i >= 0; i--) spiderLeg(L, T, legPts(i, -1), R, true); despeckle(L); });
  // the body: the abdomen raised behind the waist, the carapace, the chelicerae and fangs, the palps
  F.part((L) => {
    const ab = p.ab || 0;
    const abd = shape(L, [[-1.4, 0.8], [-2.8, 5], [-6, 8.6 + ab * 0.4], [-10.6, 9.6 + ab * 0.5], [-14.8, 8], [-16.8, 4], [-16.2, -0.6], [-12.4, -3.2], [-6.6, -3.2], [-2.6, -1.4]].map((q) => U(q[0], q[1])));
    const ra = model(L, abd, R, { depth: 0.9, lo: 1, hi: 4, gamma: 1.05, rim: 1, rimW: 1.1, blur: 1, amb: 0.22 });
    // the death's head on its back, high on the rear of the abdomen over the hind legs' femurs
    if (!dead) stamp(L, SKULLMARK.side, SPAL(R), U(-11, 5.6), [3, 3], { only: (x, y) => abd.a(x, y) && ra.f.d(x, y) > 0.8 });
    stamp(L, ['kk', 'kd'], { k: R[0], d: R[2] }, U(-16.6, 0.8), [1, 0], {});   // the spinnerets: two short dark nubs at the tail
    const ceph = shape(L, [[6.6, 0.6], [6.2, 2.8], [5, 4], [3.2, 3.8], [1.4, 3.3], [-0.4, 2.4], [-1.6, 0.6], [-0.8, -1.6], [2.2, -2.4], [5, -2], [6.4, -0.8]].map((q) => U(q[0], q[1])));
    const rc = model(L, ceph, R, { depth: 0.8, lo: 1, hi: 4, gamma: 1, rim: 1, rimW: 1.1, blur: 1, amb: 0.25 });
    trace(L, [U(2.2, 2.8), U(1.4, 1.6)], R[1], { only: (x, y) => ceph.a(x, y) && rc.f.d(x, y) > 0.9 });
    // the eyes on the mound: a pair that burns, a second pair behind them; on its back they are hidden
    if (!dead) { stamp(L, ['gE', 'EE'], { E: P.ember[3], g: P.ember[5] }, U(4.6, 3.8), [0, 0], { only: (x, y) => ceph.a(x, y) }); stamp(L, ['yy'], { y: P.ember[2] }, U(2.4, 3.6), [0, 0], { only: (x, y) => ceph.a(x, y) }); }
    // the chelicerae: two swollen bases under the face, their fangs hooked back; open, the fangs swing out at him
    const ch = shape(L, [[6.2, -0.4], [7.8, -1.4], [8.2, -3.4], [7, -4.6], [5.2, -3.6], [5, -1.4]].map((q) => U(q[0], q[1])));
    model(L, ch, R, { depth: 0.7, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 });
    const fa = (-40 + fang * 85) * Math.PI / 180, f0 = [7.4, -4.2], f1 = [f0[0] + Math.sin(fa) * 3.4, f0[1] - Math.cos(fa) * 3.4], f2 = [f1[0] - 1.2 + fang * 0.4, f1[1] + 0.7];
    const W = (q) => B(q[0], q[1] * up), fm = shape(L, taper([[...W(f0), 0.9], [...W(f1), 0.7], [...W(f2), 0.35]], 3).map(T), false);
    model(L, fm, P.tusk, { depth: 0.5, lo: 1, hi: 3, blur: 0, amb: 0.4 });
    // the palps: two short feelers before the face, down toward the floor or up with the threat
    if (!dead) { const pr = B(6.6, -1.4), pk = [pr[0] + 3, pr[1] + 1 - raise * 4], pe = [pk[0] + 1.6 - raise, Math.min(-0.4, pk[1] + 3.4 - raise * 5)]; spiderLeg(L, T, [[...pr, 0.8], [...pk, 0.7], [...pe, 0.45]], R, false, { cap: false }); }
    despeckle(L, { keep: (c2) => c2 === P.ember[3] || c2 === P.ember[5] || c2 === P.ember[2] || c2 === SPK[2] || c2 === R[0] });
  }, { sep: R[0] });
  // the near legs over the body, each on its own with a dark line round it: the hind pairs from the waist under the
  // skull, the front pairs reaching forward under the eyes
  for (let i = 3; i >= 0; i--) F.part((L) => { spiderLeg(L, T, legPts(i, 1), R, false); despeckle(L, { keep: (c2) => c2 === R[4] }); }, { sep: R[0], sepAll: true });
}
// the floor view, living: the carapace a dome 7 px tall before the abdomen, its top lit, the two great eyes on its
// front; every leg rooted under the dome's lower edge (the dome is drawn over the roots), the near femurs rising up
// and out from its sides to knees that stand over the line of the body, never across the face. As [x, height] over
// the floor at rest (cy 11): r the root in the body's frame, k the near knee, fk the far knee
const SLEG2 = [{ r: [6.4, -1.2], k: [16.4, -16.2], fk: [12.8, -17.6] }, { r: [4.6, -1.6], k: [11.2, -18.6], fk: [8.2, -19.6] }, { r: [2.2, -1.8], k: [-2.8, -19.4], fk: [-4.8, -18.4] }, { r: [0.4, -1.4], k: [-8.2, -13.4], fk: [-10.6, -13] }];
for (let i = 0; i < 4; i++) { const D = SLEG2[i], S = SLEG[i], root = [D.r[0], -11 - D.r[1]], rf = [D.r[0] - 0.6, -11.5 - D.r[1]]; Object.assign(D, { f: S.f, ff: S.ff, bow: S.bow }); D.l1 = vlen(sub(D.k, root)); D.l2 = vlen(sub([D.f, 0], D.k)); D.fl1 = vlen(sub(D.fk, rf)); D.fl2 = vlen(sub([D.ff, 0], D.fk)); }
// the front pairs lifted in the threat and swept back in the lunge ([knee, ankle, foot] in the body's frame): raised,
// the first pair's femur leaves the dome's front under the eyes and the second's its crown behind them, so the head
// shows in the V between them
const SRAISE2 = [[[10.6, 9.2], [15.4, 10.2], [18.6, 5]], [[5.4, 10.4], [9.6, 12.2], [13, 7.6]]];
const SSWEEP2 = [[[4.4, 8.6], [-0.2, 12.2], [-4.4, 13]], [[2.8, 8], [-1.6, 10.6], [-5.4, 10.6]]];
const DOME = [[8.2, -0.6], [8, 1.2], [7.2, 2.8], [5.8, 4.2], [3.8, 5], [1.6, 5], [-0.2, 4], [-1.4, 2.2], [-1.8, 0.2], [-1, -1.4], [1.6, -2], [5, -1.9], [7.2, -1.4]];
function spiderSide(F, p) {
  if (p.side) return spiderBack(F, { ...p, cy: 0 }, true);   // rolled onto its side, its belly to him
  if (p.dead) return spiderSupine(F, p);
  const R = P.spider, T = (q) => F.P(q), cy = p.cy ?? 11, tilt = p.tilt || 0, curl = p.curl || 0, raise = p.raise || 0, strike = p.strike || 0, fang = p.fang || 0;
  const c = [p.cx || 0, -cy], B = frame(c, tilt), U = (x, y) => T(B(x, y));
  const legPts = (i, s) => {
    const D = SLEG2[i], far = s < 0, root = B(D.r[0] - (far ? 0.6 : 0), D.r[1] + (far ? 0.5 : 0)), w = far ? [1, 0.85, 0.6, 0.4] : [1.05, 0.9, 0.66, 0.4];
    const g = gaitFoot(i, s, p.gait);
    let foot = [(far ? D.ff : D.f) + g[0] + (p.plant ? p.plant[i] || 0 : 0), -g[1]];
    if (JP) { const t = JP.tuck || 0, sp = JP.splay || 0; foot = [lerp(foot[0], root[0], t * 0.55) + (foot[0] - root[0]) * sp, lerp(foot[1], root[1] + 3, t)]; }
    if (curl > 0) foot = [lerp(foot[0], root[0] + (i < 2 ? 4 : -4), curl * 0.7), lerp(foot[1], root[1] + 2, curl * 0.8)];
    let kn = far ? sknee(root, foot, D.fl1, D.fl2) : sknee(root, foot, D.l1, D.l2), an = ankleOf(kn, foot, D.bow * (far ? 0.8 : 1));
    if (i < 2 && (raise > 0 || strike > 0)) {
      const S = raise > 0 ? SRAISE2[i] : SSWEEP2[i], k = raise > 0 ? raise * (i === 0 ? 1 : 0.85) : strike, o = far ? [-1.2, 1.2] : [0, 0];
      const J = S.map((q) => B(q[0] + o[0], q[1] + o[1]));
      kn = [lerp(kn[0], J[0][0], k), lerp(kn[1], J[0][1], k)]; an = [lerp(an[0], J[1][0], k), lerp(an[1], J[1][1], k)]; foot = [lerp(foot[0], J[2][0], k), lerp(foot[1], J[2][1], k)];
    }
    return [[...root, w[0]], [...kn, w[1]], [...an, w[2]], [...foot, w[3]]];
  };
  // the far legs behind everything, in shadow, two pixels thick where they leave the body
  F.part((L) => { for (let i = 3; i >= 0; i--) spiderLeg(L, T, legPts(i, -1), R, true); despeckle(L); });
  // the near hind pairs, under the abdomen's flank (it hangs out over their femurs), then the abdomen raised behind the
  // waist, the death's head on it, the spinnerets
  for (let i = 3; i >= 2; i--) F.part((L) => { spiderLeg(L, T, legPts(i, 1), R, false); despeckle(L, { keep: (c2) => c2 === R[4] }); }, { sep: R[0], sepAll: true });
  F.part((L) => {
    const ab = p.ab || 0;
    const abd = shape(L, [[-1.4, 0.8], [-2.8, 5], [-6, 8.6 + ab * 0.4], [-10.6, 9.6 + ab * 0.5], [-14.8, 8], [-16.8, 4], [-16.2, -0.6], [-12.4, -3.2], [-6.6, -3.2], [-2.6, -1.4]].map((q) => U(q[0], q[1])));
    const ra = model(L, abd, R, { depth: 0.9, lo: 1, hi: 4, gamma: 1.05, rim: 1, rimW: 1.1, blur: 1, amb: 0.22 });
    stamp(L, SKULLMARK.side, SPAL(R), U(-11, 5.6), [3, 3], { only: (x, y) => abd.a(x, y) && ra.f.d(x, y) > 0.8 });
    stamp(L, ['kk', 'kd'], { k: R[0], d: R[2] }, U(-16.6, 0.8), [1, 0], {});
    despeckle(L, { keep: (c2) => c2 === SPK[2] || c2 === R[0] });
  }, { sep: R[0] });
  // the near front pairs over it, each on its own with a dark line round it
  for (let i = 1; i >= 0; i--) F.part((L) => { spiderLeg(L, T, legPts(i, 1), R, false); despeckle(L, { keep: (c2) => c2 === R[4] }); }, { sep: R[0], sepAll: true });
  // the head over the legs' roots: the dome, lit along its top, the two great eyes on its front; under it the
  // chelicerae and their fangs, and the palps
  F.part((L) => {
    const ceph = shape(L, DOME.map((q) => U(q[0], q[1])));
    model(L, ceph, R, { depth: 0.95, lo: 1, hi: 5, gamma: 0.95, rim: 1, rimW: 1.1, blur: 1, amb: 0.25 });
    trace(L, [U(0.6, 4.4), U(3.6, 4.4)], R[4], { only: (x, y) => ceph.a(x, y) && ceph.a(x, y + 1) });
    trace(L, [U(-0.6, -1), U(5.4, -1.4)], R[1], { only: (x, y) => ceph.a(x, y) && !ceph.a(x, y + 2) });
    for (const e of [[6.2, 1.8], [3.6, 3.4]]) stamp(L, ['gE'], { E: P.ember[3], g: P.ember[5] }, U(e[0], e[1]), [0, 0], { only: (x, y) => ceph.a(x, y) });
    const ch = shape(L, [[7.2, -0.6], [8.8, -1.6], [9.2, -3.6], [8, -4.8], [6.2, -3.8], [6, -1.6]].map((q) => U(q[0], q[1])));
    model(L, ch, R, { depth: 0.7, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 });
    const reach = p.reach || 0, fa = (-40 + fang * 85) * Math.PI / 180, fl = 3.4 + reach, f0 = [8.4, -4.4], f1 = [f0[0] + Math.sin(fa) * fl, f0[1] - Math.cos(fa) * fl], f2 = [f1[0] - 1.2 + fang * 0.4 + reach * 0.6, f1[1] + 0.7];
    const fm = shape(L, taper([[...B(...f0), 0.9], [...B(...f1), 0.7], [...B(...f2), 0.35]], 3).map(T), false);
    model(L, fm, P.tusk, { depth: 0.5, lo: 1, hi: 3, blur: 0, amb: 0.4 });
    const pr = B(7.6, -1.2), pk = [pr[0] + 3, pr[1] + 1 - raise * 4], pe = [pk[0] + 1.6 - raise, Math.min(-0.4, pk[1] + 3.4 - raise * 5)];
    spiderLeg(L, T, [[...pr, 0.8], [...pk, 0.7], [...pe, 0.45]], R, false, { cap: false });
    despeckle(L, { keep: (c2) => c2 === P.ember[3] || c2 === P.ember[5] || c2 === R[4] || c2 === R[0] });
  }, { sep: R[0], sepAll: true });
}
// hanging view (from behind, head down): leg i 0..3 from the head end; each leg a femur out from the carapace's edge,
// a knee, and the tibia and metatarsus on to the foot; a: the femur's angle from straight down, b: the shin's
const HLEG = [{ a: 70, b: 26, l1: 7.5, l2: 11 }, { a: 90, b: 58, l1: 7, l2: 10.5 }, { a: 104, b: 136, l1: 6.6, l2: 10 }, { a: 116, b: 168, l1: 7.6, l2: 12.4 }];
// the body seen from behind; `side` lays it on its side for the death's half-roll, the belly toward him: no skull and no
// eyes (they are on its back), the sternum between the legs' roots, the fangs at the front
function spiderBack(F, p, side = false) {
  const R = P.spider, cy = p.cy ?? 16, spread = p.spread ?? 1, curl = p.curl || 0, fang = p.fang || 0, ab = p.ab || 0;
  const ac = [0, -cy - 6 - ab * 0.5], cc = [0, ac[1] + 11];
  // on its side: the view turned so its head looks along +x and its right legs stand up, the body 9 px over the floor
  const X = side ? (q) => [q[1] - (ac[1] + 5) - 2, -q[0] - 9] : (q) => q, T = (q) => F.P(X(q)), G = side ? ccw : (r) => r;
  const RB = side ? R.map((_, i) => R[Math.max(0, i - 1)]) : R;   // the underside a step darker
  const legPts = (i, s) => {
    const D = HLEG[i], tw = Math.sin((p.tw || 0) + i * 1.7 + (s > 0 ? 0 : 2.1)) * 6, back = i >= 2 ? 1 : -1;
    // angles from straight down on his right side (mirrored on the left): spread opens them out toward the level,
    // curl folds the knee and the tibia back in toward the body
    const k = 1 - (spread - 1) * 0.6, a = 90 + (D.a - 90) * k + back * curl * -22 + tw * 0.5, b = 90 + (D.b - 90) * k + back * curl * 75 + tw;
    const root = [cc[0] + s * 3.6, cc[1] + 1.8 - i * 1.5], l1 = D.l1 * (1 - curl * 0.2), l2 = D.l2 * (1 - curl * 0.4), r = (d) => d * Math.PI / 180;
    const kn = [root[0] + s * Math.sin(r(a)) * l1, root[1] + Math.cos(r(a)) * l1], m = (a + b) / 2;
    const kn2 = [kn[0] + s * Math.sin(r(m)) * l2 * 0.48, kn[1] + Math.cos(r(m)) * l2 * 0.48];
    const ft = [kn2[0] + s * Math.sin(r(b)) * l2 * 0.52, kn2[1] + Math.cos(r(b)) * l2 * 0.52];
    return [[...root, 1.05], [...kn, 0.9], [...kn2, 0.62], [...ft, 0.38]];
  };
  // the legs, the right-hand (lit) four after the shadowed four
  F.part((L) => { for (const s of [-1, 1]) for (let i = 0; i < 4; i++) spiderLeg(L, T, legPts(i, s), R, false); despeckle(L, { keep: (c) => c === R[4] }); });
  F.part((L) => {
    // the abdomen, round and a little longer than wide, its death's head facing him over the top of the hurt box
    const abd = shape(L, [[0, -8.2], [4.4, -6.8], [6.6, -3], [6.8, 1.4], [5, 5.2], [2.2, 7.2], [0, 7.6], [-2.2, 7.2], [-5, 5.2], [-6.8, 1.4], [-6.6, -3], [-4.4, -6.8]].map((q) => T(add(ac, q))));
    const ra = model(L, abd, RB, { depth: 0.95, lo: 1, hi: 4, gamma: 1.05, rim: 1, rimW: 1.1, blur: 1, amb: 0.22 });
    if (!side) stamp(L, SKULLMARK.back, SPAL(R), T([0, ac[1] - 0.4]), [4, 4], { only: (x, y) => abd.a(x, y) && ra.f.d(x, y) > 0.8 });
    else for (const s of [-1, 1]) trace(L, [T([s * 2.2, ac[1] + 2]), T([s * 2.6, ac[1] + 4.6])], R[1], { only: (x, y) => abd.a(x, y) && ra.f.d(x, y) > 0.8 });   // the book lungs' slits
    // the spinnerets at the top, where the thread comes out
    stamp(L, G(['kk', 'dd']), { k: R[0], d: R[2] }, T([0, ac[1] - 8.4]), side ? [0, 1] : [1, 0], {});
    if (ra.peak && !side) stamp(L, ['hh', 'w.'], { h: R[5], w: R[4] }, ra.peak, [1, 0], { only: (x, y) => abd.a(x, y) && ![SPK[0], SPK[1], SPK[2], R[0]].includes(L.get(x, y)) });
    despeckle(L, { keep: (c) => c === SPK[2] || c === R[0] || c === R[5] });
  }, { sep: R[0] });
  F.part((L) => {
    // the waist, then the carapace (shorter than the abdomen): rounder behind, narrowing to the head with its eyes at
    // the bottom edge
    const ceph = shape(L, [[0, -3.6], [3.4, -3.1], [4.6, -1.1], [4.2, 1.2], [2.6, 2.9], [0, 3.4], [-2.6, 2.9], [-4.2, 1.2], [-4.6, -1.1], [-3.4, -3.1]].map((q) => T(add(cc, q))));
    const rc = model(L, ceph, RB, { depth: 0.85, lo: 1, hi: 4, blur: 1, rim: 1, rimW: 1.1, amb: 0.25 });
    if (!side) {
      // the fovea, and the grooves running out from it
      stamp(L, ['k', 'k'], { k: R[1] }, T([0, cc[1] - 2]), [0, 0], { only: (x, y) => ceph.a(x, y) });
      for (const s of [-1, 1]) trace(L, [T([s * 2.6, cc[1] - 1]), T([s * 1, cc[1] - 1.6])], R[2], { only: (x, y) => ceph.a(x, y) && rc.f.d(x, y) > 0.8 });
      // eight eyes: the great front pair burning at the bottom edge, the rest beside and over them
      stamp(L, ['y.yy.y', 'EG..EG', 'EE..EE'], { E: P.ember[3], G: P.ember[5], y: P.ember[2] }, T([0, cc[1] + 0.2]), [3, 0], { only: (x, y) => ceph.a(x, y) });
    } else {   // the sternum, a shield between the legs' roots
      const st = shape(L, [[0, -2.4], [2, -1.6], [2.2, 0.6], [0, 2.2], [-2.2, 0.6], [-2, -1.6]].map((q) => T(add(cc, q))));
      model(L, st, R, { depth: 0.6, lo: 0, hi: 2, blur: 0, amb: 0.3 });
    }
    // the chelicerae under the face, and the fangs: hooked in against each other, spread wide to bite
    for (const s of [-1, 1]) {
      const base = [s * 1.7, cc[1] + 2.6], ch = shape(L, [[s * 0.3, base[1] - 0.4], [s * 3, base[1] - 0.6], [s * 3.3, base[1] + 1.2], [s * 2.4, base[1] + 2.5], [s * 0.9, base[1] + 2.2]].map(T));
      model(L, ch, R, { depth: 0.7, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 });
      const fa = (-10 + fang * 60) * Math.PI / 180, f0 = [s * 1.9, base[1] + 2], f1 = [f0[0] + s * Math.sin(fa) * 2.2, f0[1] + Math.cos(fa) * 2.2], f2 = [f1[0] - s * (0.8 - fang * 0.2), f1[1] + 0.9];
      const fm = shape(L, taper([[...f0, 0.85], [...f1, 0.62], [...f2, 0.35]], 3).map(T), false);
      model(L, fm, P.tusk, { depth: 0.5, lo: 1, hi: 3, blur: 0, amb: 0.4 });
      // the palps beside them
      const pr = [s * 4, cc[1] + 2], pk = [s * (5.6 + fang * 1.4), cc[1] + 4.6], pe = [s * (5 + fang * 2.2), cc[1] + 7.2 - fang];
      spiderLeg(L, T, [[...pr, 0.75], [...pk, 0.62], [...pe, 0.4]], R, false, { cap: false });
    }
    despeckle(L, { keep: (c) => c === P.ember[3] || c === P.ember[5] || c === P.ember[2] || c === R[0] });
  }, { sep: R[0], sepAll: true });
}
function drawSpider(F, p) { return p.m === 'hang' ? spiderBack(F, p) : spiderSide(F, p); }
const spider = { size: [90, 90, 45, 70], base: { m: 'hang', cy: 16, spread: 1, curl: 0, tw: 0, fang: 0, ab: 0 }, draw: (F, p) => drawSpider(F, p) };
const G0 = { m: 'ground', cy: 11, tilt: 0, gait: null };
// the hanging frames are not cut at the origin's row: on its thread the fangs and the front legs hang below it
const HANG = { clip: false };
spider.anims = {
  hang: { loop: true, frames: [[12, { tw: 0 }, HANG], [12, { tw: 1.6, ab: 0.3 }, HANG], [12, { tw: 3.2, ab: 0.6 }, HANG]] },
  drop: { loop: true, frames: [[4, { spread: 1.3, tw: 0, fang: 0.3 }, HANG], [4, { spread: 1.38, tw: 2, fang: 0.4 }, HANG]] },
  climb: { loop: true, frames: cycle(4, 4, (t) => ({ tw: t * 6.28, spread: 0.85 + Math.sin(t * 6.28) * 0.12, curl: 0.15 + Math.cos(t * 6.28) * 0.1 })).map((f) => [...f, HANG]) },
  // on its thread: the legs gather in, the body draws up a little (it stays in its hurt box), the fangs open; then it
  // throws itself down at him, legs flung wide
  attack: { loop: false, hit: 3, frames: [[6, { curl: 0.35, cy: 17.5, fang: 0.4 }, HANG], [6, { curl: 0.55, cy: 18.5, fang: 0.8 }, HANG], [4, { curl: 0.65, cy: 19, fang: 1, tw: 1 }, HANG], [4, { spread: 1.4, cy: 11, fang: 1 }, HANG], [8, { spread: 1.2, cy: 12.5, fang: 0.4 }, HANG], [6, { cy: 16 }, HANG]] },
  hurt: { loop: false, frames: [[3, { curl: 0.7, spread: 0.7, fang: 1, cy: 17 }, HANG], [6, { curl: 0.2, cy: 16 }, HANG]] },
  fall: { loop: true, frames: [[4, { curl: 0.75, spread: 0.8, tw: 0 }, HANG], [4, { curl: 0.85, spread: 0.7, tw: 3 }, HANG]] },
  walk: { loop: true, frames: cycle(4, 4, (t, i) => ({ ...G0, gait: i, cy: 11 + (i & 1 ? 0.6 : 0) })), speed: 1.1 },
  idleG: { loop: true, frames: [[10, { ...G0 }], [10, { ...G0, cy: 10.4, fang: 0.3, ab: 0.4 }]] },
  // it rears and lifts its first two pairs over its head, bent at the knee, fangs bared (the tell), then lunges down
  // and forward fangs first, those legs swept back; and settles
  bite: { loop: false, hit: 2, frames: [[6, { ...G0, tilt: 16, cy: 13, fang: 0.5, raise: 0.7 }], [4, { ...G0, tilt: 24, cy: 14.5, fang: 1, raise: 1 }], [4, { ...G0, tilt: -10, cy: 9.6, fang: 1, cx: 9.4, reach: 2.4, strike: 1, plant: [0, 0, 2, 2] }], [8, { ...G0, tilt: -4, cy: 10.4, cx: 3, fang: 0.3, strike: 0.3, plant: [0, 0, 1, 1] }]] },
  hurtG: { loop: false, frames: [[3, { ...G0, tilt: 14, cy: 12, fang: 1, curl: 0.3 }], [6, { ...G0 }]] },
  // a half-roll: it reels and its legs draw in, it rolls onto its side (its back to him), and lies on its back
  death: { loop: false, frames: [[4, { ...G0, curl: 0.5, cy: 9.6, tilt: 12, fang: 1 }], [4, { ...G0, side: 1, curl: 0.62, spread: 1, fang: 0.6 }], [30, { ...G0, dead: 1, cy: 8.4 }], ...fadeOut({ ...G0, dead: 1, cy: 8.4 })] },
};

// ------------------------------------------------------------------------------------------------ the roller beetle
// a green-bronze dung beetle the size of a dog: it tucks itself into its own shell and comes rolling. Pose: curl (0 walking
// .. 1 a ball), spin (the ball's turn, 0..1), walk, lift (head up), back (dead, on its back), kick
function drawRoller(F, p, k) {
  const R = k.R || P.beetle, cu = p.curl || 0;
  if (p.back) return F.part((L, T) => { ball(L, T([0, -6]), 11, 6.4, R, { bias: -0.1, pat: (x, y, u, v) => (v < -0.2 ? -1 : 0) }); for (let i = 0; i < 6; i++) { const r = T([-7 + i * 2.8, -11]), f = add(r, [((i & 1) ? 2 : -2) * (p.kick ? 1 : 0.4), -5 - (p.kick && (i & 1) ? 2 : 0)]); line(L, r, f, R[1]); } });
  const cx = 0, cy = -9 - cu * 2, rx = lerp(12, 10.6, cu), ry = lerp(8.4, 10.6, cu);
  const legs = (far) => (L, T) => { for (let i = 0; i < 3; i++) { const root = [cx + 5 - i * 5, cy + ry * 0.5], g = p.walk ?? null, ph = g === null ? 0 : Math.sin(g * 6.28 + i * 2.1 + (far ? Math.PI : 0)), foot = cu > 0.5 ? add(root, [2 - i, 2], 1) : [root[0] + [5, 1, -4][i] + ph * 2.4 - (far ? 1.6 : 0), -Math.max(0, ph) * 2.4]; leg(L, T, root, foot, 5 * (1 - cu * 0.5), 6 * (1 - cu * 0.5), R, far, { w: [2.6, 2, 1.4] }); } };
  F.part(legs(true));
  F.part((L, T) => {
    if (cu < 0.9) { const h = T([cx + rx - 1 + 3 * (1 - cu), cy + 2 + (p.lift || 0) * -1.5 + cu * 3]); ball(L, add(h, [2, 0]), 4.4 * (1 - cu * 0.5), 3.6, R, { bias: 0.06 }); line(L, add(h, [4, -2]), add(h, [7, -5 - (p.lift || 0)]), R[2]); L.px(Math.round(h[0]) + 4, Math.round(h[1]) - 1, P.ember[3]); }
    const sp = (p.spin || 0) * Math.PI * 2;
    ball(L, T([cx, cy]), rx, ry, R, { bias: 0.04, pat: (x, y, u, v) => { const q = u * Math.cos(sp) + v * Math.sin(sp); if (cu < 0.5 && Math.abs(u + 0.05) < 0.07 && v < 0.6) return -2; if (Math.abs(q) < 0.08 || Math.abs(q - 0.55) < 0.06 || Math.abs(q + 0.55) < 0.06) return -1; return (u > 0.1 && u < 0.4 && v < -0.3 && v > -0.6) ? 1 : 0; } });
  }, { sep: R[0] });
  F.part(legs(false), { sep: R[0] });
}
const roller = { size: [80, 70, 40, 56], base: { curl: 0, spin: 0, lift: 0 }, draw: (F, p, k) => drawRoller(F, p, k) };
roller.anims = {
  idle: { loop: true, frames: [[12, {}], [8, { lift: 1 }], [10, {}]] },
  walk: { loop: true, frames: cycle(4, 4, (t) => ({ walk: t })), speed: 0.7 },
  // it lowers its head, tucks its legs and closes into a ball; the ball rolls; then it opens out again
  attack: { loop: false, frames: [[6, { lift: -1, curl: 0.2 }], [5, { curl: 0.5 }], [5, { curl: 0.8 }], [4, { curl: 1 }]] },
  roll: { loop: true, frames: cycle(6, 3, (t) => ({ curl: 1, spin: t })), speed: 3.2 },
  open: { loop: false, frames: [[5, { curl: 0.7 }], [5, { curl: 0.35 }], [6, { curl: 0 }]] },
  hurt: { loop: false, frames: [[3, { lift: 2, curl: 0.2 }], [6, {}]] },
  hurtB: { loop: false, frames: [[3, { curl: 1, spin: 0.1 }], [4, { curl: 1, spin: 0.2 }]] },
  death: { loop: false, frames: [[4, { back: 1, kick: 1 }], [4, { back: 1 }], [4, { back: 1, kick: 1 }], [26, { back: 1 }], ...fadeOut({ back: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the pall moth
// a dusty moth as wide as he is tall, eyes painted on its forewings; each downbeat sheds a cloud of grey scale.
// Pose: wa (wing angle, dv degrees: 180 straight up, 90 out forward-flat, 20 down), hb (hind wing lag), cy, tilt, fold

function drawMoth(F, p) {
  const R = P.moth, c = [p.cx || 0, -(p.cy ?? 34)], S = [c[0], c[1] - 1];
  if (p.flat) { F.part((L, T) => { for (const sd of [-1, 1]) plate(L, [T([sd * 2, -3]), T([sd * 22, -2]), T([sd * 24, 0]), T([sd * 3, 0])], R, { bias: sd > 0 ? 0 : -0.15, pat: (x, y) => (hash(x >> 1, y, 3) > 0.7 ? -1 : 0) }); tube(L, [T([0, -2]), T([0, -6])], [5, 4], R, { bias: 0.1 }); }); return; }
  const wings = (L, T) => { for(const hind of [true,false]) for(const side of [-1,1]) mothWing(L,T,S,p.wa,side,p,hind); };
  if ((p.wa ?? 0) > 20) F.part(wings);   // raised, the wings are behind the body; lowered, in front of it
  F.part((L, T) => {
    tube(L, [T([c[0], c[1] + 2]), T([c[0], c[1] + 8]), T([c[0], c[1] + 13])], [6.4, 5, 2], R, { bias: -0.04, pat: (s0, u) => ((u | 0) % 3 === 0 ? -1 : 0) });
    ball(L, T(c), 4.8, 4.6, R, { bias: 0.08, pat: (x, y) => (hash(x, y, 4) > 0.7 ? 1 : 0) });
    const h = T([c[0], c[1] - 5]); ball(L, h, 3.2, 2.8, R, { bias: 0.06 });
    for (const sd of [-1, 1]) { L.px(Math.round(h[0]) + sd * 2 - (sd > 0 ? 1 : 0), Math.round(h[1]), VOID); const a0 = add(h, [sd, -2]), a1 = add(a0, [sd * 5, -6]); line(L, a0, a1, R[2]); for (let i = 1; i < 4; i++) { const q = mid(a0, a1, i / 4); L.px(Math.round(q[0]) + sd, Math.round(q[1]), R[1]); } }
    for (const sd of [-1, 1]) line(L, T([c[0] + sd * 2, c[1] + 3]), T([c[0] + sd * 4, c[1] + 7 + (p.legs || 0)]), R[1]);
  }, { sep: R[0] });
  if ((p.wa ?? 0) <= 20) F.part(wings, { sep: R[0] });
}
const moth = { size: [110, 110, 55, 90], base: { wa: 40, hb: 0, cy: 34, legs: 0 }, draw: (F, p) => drawMoth(F, p) };
const mflap = (n, dur, o = {}) => cycle(n, dur, (t) => { const a = Math.cos(t * 6.28); return { wa: 10 + a * 46, hb: Math.sin(t * 6.28) * 12, cy: 34 + a * 2, ...o }; });
moth.anims = {
  idle: { loop: true, frames: mflap(6, 4) },
  // wings raised high and held, then one heavy downbeat that sheds a cloud of scale under it
  attack: { loop: false, hit: 3, frames: [[6, { wa: 62, hb: -6, cy: 32 }], [8, { wa: 70, hb: -10, cy: 30 }], [3, { wa: 10, hb: 10, cy: 33 }], [4, { wa: -44, hb: 16, cy: 38 }], [6, { wa: -20, hb: 8, cy: 36 }], [6, { wa: 30, cy: 34 }]] },
  hurt: { loop: false, frames: [[3, { wa: -30, hb: 20, cy: 36, legs: 1 }], [6, { wa: 30, cy: 34 }]] },
  fall: { loop: true, frames: [[4, { wa: 80, hb: -10, cy: 30, legs: 1 }], [4, { wa: 74, hb: -16, cy: 30, legs: 1 }]] },
  death: { loop: false, frames: [[30, { flat: 1 }], ...fadeOut({ flat: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the spire wasp
// a wasp as long as his forearm, banded orange and black. Pose: curl (abdomen under and forward, 0..1), wb (wing beat
// phase), cy, tilt, legs (dangle), dead
function drawWasp(F, p) {
  const R = P.wasp, c = [0, -(p.cy ?? 26)], B = frame(c, p.tilt || 0), th = B(1, 0), cu = p.curl || 0;
  const wings = (far) => (L, T) => { const a = 160 - (p.wb || 0) * 50 + (far ? 14 : 0); glassWing(L, T, B(1.4, 2.4), a, 19, 4.3, far); glassWing(L,T,B(-1,1),a-24,12,2.8,far); };
  if (p.dead) { F.part((L, T) => { tube(L, [T([-11, -3]), T([-3, -3.4])], [5, 5.4], R, { pat: (s, u) => ((u | 0) % 4 < 2 ? 0 : P.sting[1]) }); ball(L, T([1, -3.6]), 3.8, 3.4, R); ball(L, T([5, -3]), 2.8, 2.6, R); for (let i = 0; i < 3; i++) line(L, T([-1 + i * 2, -6]), T([-2 + i * 2.6, -10]), P.sting[2]); }); return; }
  F.part(wings(true));
  F.part((L, T) => { for (let i = 0; i < 3; i++) { const r = B(2 - i * 1.4, -2.4), f = add(r, dv(10 - i * 14 + (p.legs || 0) * 20), 7); tube(L, [T(r), T(mid(r, f)), T(f)], [1.4, 1.2, 1], P.sting, { bias: -0.1 }); } });
  F.part((L, T) => {
    // the abdomen hangs off a thin waist: curled, it swings under the body and the sting points at him
    const w0 = B(-3, -0.4), a = -96 + (p.tilt || 0) + cu * 150, a1 = a + 14 + cu * 20, m1 = along(w0, a, 6.6), tip = along(m1, a1, 6.4);
    tube(L, [T(w0), T(m1), T(tip)], [4.2, 8, 2.9], R, { bias: 0.02, pat: (s, u) => (((u + 1) | 0) % 5 < 2 ? P.sting[s > 0.3 ? 2 : 1] : 0) });
    const st = along(tip, a1, 3.4); line(L, T(tip), T(st), P.sting[3]);
    ball(L, T(th), 4.2, 3.8, R, { bias: 0.1, pat: (x, y, u, v) => (v < -0.4 ? P.sting[2] : 0) });
    const h = T(B(6, .4)), base=[Math.round(h[0]),Math.round(h[1])];
    const pal={...R,x:P.sting[0],c:P.sting[3],g:P.ember[5]};
    ['..34454..','.2455554.','x344xxc44','x23xgcx34','xx2xccx3x','.x3xxx44x','..x234xxc','....xx..x'].forEach((row,y)=>{
      [...row].forEach((v,x)=>{if(v!=='.')L.px(base[0]+x-4,base[1]+y-4,pal[v]);});
    });
    for(const s of [-1,1]){
      const tip=add(h,[5+s*2,-7+s]);
      line(L,add(h,[1,-3]),tip,P.sting[3]);line(L,tip,add(tip,[2,1]),R[4]);
    }
    line(L,add(h,[1,3]),add(h,[4,5]),P.sting[3]);
  }, { sep: P.sting[0] });
  F.part(wings(false));
}
const wasp = { size: [80, 70, 40, 54], base: { curl: 0, wb: 0, cy: 26, tilt: 0, legs: 0 }, draw: (F, p) => drawWasp(F, p) };
const buzz = (o = {}) => [[2, { wb: 0, ...o }], [2, { wb: 1, ...o }], [2, { wb: 0.5, cy: (o.cy ?? 26) - 0.6, ...o }]];
wasp.anims = {
  idle: { loop: true, frames: buzz() },
  // the abdomen swings under and forward, sting out, and it holds there trembling, then darts
  attack: { loop: false, frames: [[4, { wb: 0, curl: 0.35, tilt: 6 }], [4, { wb: 1, curl: 0.7, tilt: 10 }], [4, { wb: 0, curl: 1, tilt: 12 }], [3, { wb: 1, curl: 1, tilt: 12 }], [3, { wb: 0.5, curl: 1, tilt: 14 }]] },
  dart: { loop: true, frames: [[2, { wb: 0.2, curl: 1, tilt: -6, legs: -1 }], [2, { wb: 0.8, curl: 1, tilt: -6, legs: -1 }]] },
  hurt: { loop: false, frames: [[3, { wb: 1, curl: 0.5, tilt: 30, legs: 1 }], [5, { wb: 0, tilt: 10 }]] },
  fall: { loop: true, frames: [[3, { wb: 1, curl: 0.6, tilt: -40, legs: 1 }], [3, { wb: 0, curl: 0.8, tilt: -60, legs: 1 }]] },
  death: { loop: false, frames: [[30, { dead: 1 }], ...fadeOut({ dead: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the glasshouse mantis
// a green mantis as tall as he is, praying arms folded under a narrow head. Pose: lean (the long prothorax, degrees
// back from upright), arm (the femur's angle, dv degrees), fold (the tibia folded back onto it, degrees), arm2 / fold2
// (the far arm), sway, walk (phase), head (tilt), dead
function arm(L, T, root, a, fold, R, far) {
  const el = along(root, a, 13), td = a + fold, wr = along(el, td, 11);
  tube(L, [T(root), T(el)], [4.6, 3.4], R, { bias: far ? -0.25 : 0.04, pat: (s, u) => (s < -0.3 && (u | 0) % 3 === 0 ? -2 : 0) });
  for (let i = 1; i < 4; i++) { const q = mid(root, el, 0.35 + i * 0.18), sp = add(q, dv(a - 90 + (fold > 90 ? 0 : 0)), -2.2); line(L, T(q), T(sp), R[far ? 2 : 5]); }
  tube(L, [T(el), T(wr)], [3, 1.6], R, { bias: far ? -0.25 : 0.08 }); const hk = along(wr, td + 70, 2.6); line(L, T(wr), T(hk), R[far ? 2 : 6]);
}
function drawMantis(F, p) {
  const R = P.mantis, sw = p.sway || 0, hip = [-2 + sw * 0.4, -18], up = dv(180 - (p.lean ?? 24)), top = add(hip, up, 19), H = add(top, dv(180 - (p.lean ?? 24) + 40), 3.4);
  if (p.dead) { F.part((L, T) => { tube(L, [T([-24, -3]), T([-8, -4]), T([6, -4]), T([16, -3])], [6, 7, 3, 2.4], R, { bias: -0.05 }); ball(L, T([18, -4]), 3, 3, R); arm(L, T, [8, -5], 60, 150, R, false); for (let i = 0; i < 3; i++) line(L, T([-6 + i * 4, -6]), T([-8 + i * 5, -11]), R[2]); }); return; }
  const walkLegs = (far) => (L, T) => { const g = p.walk ?? null; for (let i = 0; i < 2; i++) { const root = add(hip, [1 - i * 3, 1], 1), ph = g === null ? 0 : Math.sin(g * 6.28 + i * Math.PI + (far ? Math.PI : 0)); leg(L, T, root, [[8, -12][i] + ph * 3 - (far ? 2 : 0) + sw * 0.2, -Math.max(0, ph) * 3], 12, 12, R, far, { w: [2, 1.6, 1.2] }); } };
  F.part((L, T) => arm(L, T, add(top, up, -3.4), p.arm2 ?? (p.arm ?? 40) + 6, p.fold2 ?? (p.fold ?? 150), R, true));
  F.part(walkLegs(true), { sep: R[0] });
  F.part((L, T) => {
    // the abdomen and folded wings lie back from the hip, the prothorax rises from it
    tube(L, [T(hip), T(add(hip, [-9, 2.4], 1)), T(add(hip, [-19, 5 + sw * 0.4], 1))], [7, 8, 3.4], R, { bias: -0.02, pat: (s, u) => (s > 0.4 ? 1 : (u | 0) % 4 === 0 ? -1 : 0) });
    plate(L, [T(add(hip, [2, -3.4], 1)), T(add(hip, [-21, 0.4], 1)), T(add(hip, [-15, 3.4], 1)), T(add(hip, [1, 1], 1))], R, { bias: 0.14, pat: (x, y) => ((x + y) % 5 === 0 ? -1 : 0) });
    tube(L, [T(hip), T(mid(hip, top)), T(top)], [4.6, 3, 3.4], R, { bias: 0.06 });
    // the head: a wide triangle, two great eyes at its corners, the mouth at its point
    const h = T(H), hd = p.head || 0, f = dv(100 + hd), u = dv(190 + hd);
    plate(L, [add(h, u, 3.6), add(add(h, u, 2), f, 3.4), add(h, f, 4.2), add(add(h, u, -2.6), f, 1.6), add(h, u, -1)], R, { bias: 0.16 });
    for (const q of [add(h, u, 3), add(add(h, u, 1.6), f, 2.6)]) { L.px(Math.round(q[0]), Math.round(q[1]), R[1]); L.px(Math.round(q[0]) + 1, Math.round(q[1]), P.leaf[7]); }
    for (const s of [0, 1]) line(L, add(h, u, 3.4), add(add(h, u, 9), f, 6 - s * 4), R[s ? 3 : 4]);
  }, { sep: R[0] });
  F.part(walkLegs(false), { sep: R[0] });
  F.part((L, T) => arm(L, T, add(top, up, -2.6), p.arm ?? 40, p.fold ?? 150, R, false), { sep: R[0] });
}
const mantis = { size: [110, 110, 55, 96], base: { lean: 24, arm: 25, fold: 155, sway: 0, head: 0 }, draw: (F, p) => drawMantis(F, p) };
mantis.anims = {
  idle: { loop: true, frames: cycle(6, 7, (t) => ({ sway: Math.sin(t * 6.28) * 2, head: Math.sin(t * 6.28 + 1) * 8, lean: 24 + Math.sin(t * 6.28) * 2 })) },
  walk: { loop: true, frames: cycle(4, 5, (t) => ({ walk: t, sway: Math.sin(t * 12.56), lean: 30 })), speed: 0.85 },
  // both arms rise and open over its head, it rocks back, then they come down one after the other
  attack: { loop: false, hit: 3, hit2: 4, frames: [[6, { lean: 12, arm: 120, fold: 60, arm2: 126, fold2: 56, head: -10 }], [6, { lean: 6, arm: 150, fold: 20, arm2: 156, fold2: 18, head: -14, sway: -2 }], [4, { lean: 4, arm: 156, fold: 14, arm2: 162, fold2: 12, head: -16, sway: -3 }], [3, { lean: 40, arm: 86, fold: 20, arm2: 156, fold2: 16, head: 10, sway: 3 }], [3, { lean: 46, arm: 80, fold: 24, arm2: 88, fold2: 20, head: 14, sway: 4 }], [10, { lean: 40, arm: 70, fold: 150, arm2: 74, fold2: 150, head: 8, sway: 3 }], [8, { lean: 28, arm: 30, fold: 155 }]] },
  hurt: { loop: false, frames: [[3, { lean: 0, arm: 110, fold: 90, head: -20, sway: -3 }], [6, { lean: 18 }]] },
  death: { loop: false, frames: [[4, { lean: -10, arm: 130, fold: 60, head: -30 }], [4, { lean: -40, arm: 150, fold: 40, head: -40 }], [30, { dead: 1 }], ...fadeOut({ dead: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the ossuary scorpion
// an amber scorpion longer than he is tall: its tail arches over its back, its pincers reach before it.
// Pose: ta (the tail's base angle, dv degrees), tc (curl per segment), pinch (0 shut .. 1 open), reach (pincers out), walk
function drawScorpion(F, p) {
  const R = P.scorp, c = [0, -8 - (p.lift || 0)], walk = p.walk ?? null;
  if (p.dead) { F.part((L, T) => { ball(L, T([0, -5]), 15, 4.6, R, { bias: -0.05 }); let q = [-14, -5], a = -80; for (let i = 0; i < 5; i++) { const n = along(q, a, 5); tube(L, [T(q), T(n)], [4.6 - i * 0.4, 4.2 - i * 0.4], R); q = n; a += 6; } ball(L, T(q), 3, 2.6, R); for (let i = 0; i < 4; i++) line(L, T([-8 + i * 5, -9]), T([-10 + i * 6, -14]), R[2]); }); return; }
  const legs = (far) => (L, T) => { for (let i = 0; i < 4; i++) { const root = [6 - i * 4, -6], ph = walk === null ? 0 : Math.sin(walk * 6.28 + i * 1.6 + (far ? Math.PI : 0)); leg(L, T, root, [[13, 6, -4, -12][i] + ph * 2.6 - (far ? 1.6 : 0), -Math.max(0, ph) * 2.6], 6, 7, R, far, { w: [2.2, 1.8, 1.2] }); } };
  const claw = (far) => (L, T) => {
    const sh = [11, -8], el = add(sh, dv(far ? 40 : 60), 6 + (p.reach || 0) * 2), wr = add(el, dv(110 - (p.reach || 0) * 20), 7 + (p.reach || 0) * 3), op = (p.pinch || 0) * 30;
    tube(L, [T(sh), T(el), T(wr)], [3, 3.2, 3.6], R, { bias: far ? -0.25 : 0.02 });
    ball(L, T(wr), 4.4, 3.6, R, { bias: far ? -0.22 : 0.08 });
    const a = 100 - (p.reach || 0) * 20; tube(L, [T(add(wr, dv(a + 30), 2)), T(along(add(wr, dv(a + 30), 2), a - op * 0.3, 6))], [2.6, 1], R, { bias: far ? -0.2 : 0.1 }); tube(L, [T(add(wr, dv(a - 30), 2)), T(along(add(wr, dv(a - 30), 2), a + op, 5.4))], [2.2, 1], R, { bias: far ? -0.3 : 0 });
  };
  F.part(claw(true)); F.part(legs(true), { sep: R[0] });
  F.part((L, T) => {
    // the tail: five segments from the rump, each turned a little more, then the bulb and the sting
    let q = [-11, -9], a = p.ta ?? 200; const pts = [q];
    for (let i = 0; i < 5; i++) { a -= p.tc ?? 26; q = along(q, a, 5.6 - i * 0.2); pts.push(q); }
    for (let i = 0; i < 5; i++) ball(L, T(mid(pts[i], pts[i + 1])), 3.4 - i * 0.2, 3, R, { bias: 0.04 - i * 0.01 });
    tube(L, pts.map(T), pts.map((_, i) => 5.4 - i * 0.5), R, { bias: 0.02, pat: (s, u) => ((u | 0) % 6 === 0 ? -1 : 0) });
    const bulb = along(q, a - 20, 3); ball(L, T(bulb), 3.6, 3, P.scorp.slice(1), { bias: 0.12 }); const st = along(bulb, a - 60, 5); tube(L, [T(bulb), T(st)], [2.2, 0.8], P.sting, { bias: 0.2 });
    // the body: a long flat plated back
    ball(L, T(c), 14, 5.6, R, { bias: 0.04, pat: (x, y, u) => (Math.abs(((u + 1) * 5) % 1) < 0.14 ? -1 : 0) });
    const e = T([9, -11]); L.px(Math.round(e[0]), Math.round(e[1]), VOID); L.px(Math.round(e[0]) + 1, Math.round(e[1]), P.ember[3]);
  }, { sep: R[0] });
  F.part(legs(false), { sep: R[0] }); F.part(claw(false), { sep: R[0] });
}
const scorpion = { size: [120, 100, 60, 80], base: { ta: 200, tc: 26, pinch: 0, reach: 0, lift: 0 }, draw: (F, p) => drawScorpion(F, p) };
scorpion.anims = {
  idle: { loop: true, frames: cycle(4, 8, (t) => ({ ta: 200 + Math.sin(t * 6.28) * 6, tc: 26 + Math.cos(t * 6.28) * 3, pinch: t > 0.5 ? 0.4 : 0 })) },
  walk: { loop: true, frames: cycle(4, 4, (t) => ({ walk: t, ta: 198 + Math.sin(t * 12.56) * 3 })), speed: 0.9 },
  // the claws open wide and snap shut on whatever is in front
  pinch: { loop: false, hit: 2, frames: [[5, { pinch: 1, reach: 0.3 }], [4, { pinch: 1, reach: 0.5 }], [3, { pinch: 0, reach: 1 }], [8, { pinch: 0, reach: 0.8 }], [6, { reach: 0 }]] },
  // the tail draws back over its body, quivers, and whips over to sting in front of it
  attack: { loop: false, hit: 3, frames: [[6, { ta: 190, tc: 30, lift: 1 }], [6, { ta: 176, tc: 34, lift: 2 }], [4, { ta: 172, tc: 36, lift: 2, pinch: 0.6 }], [3, { ta: 216, tc: 22, lift: 0 }], [8, { ta: 226, tc: 18 }], [8, { ta: 204, tc: 26 }]] },
  hurt: { loop: false, frames: [[3, { ta: 186, tc: 36, pinch: 1, lift: 2 }], [6, {}]] },
  death: { loop: false, frames: [[4, { ta: 170, tc: 40, pinch: 1, lift: 3 }], [4, { dead: 1 }], [30, { dead: 1 }], ...fadeOut({ dead: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the bombardier beetle
// a beetle with a red head and blue-black wing cases: it turns its back, cocks its rear and fires boiling spray over
// its back at him. Pose: cock (the rear lifted, 0..1), glow (the tip heating), walk, back (dead)
function drawBombardier(F, p) {
  const R = P.spider, H = P.centi, ck = p.cock || 0, B = frame([0, -8], -ck * 26);
  if (p.back) { F.part((L, T) => { ball(L, T([0, -5]), 11, 5.6, R, { bias: -0.1 }); ball(L, T([10, -4]), 4, 3.4, H); for (let i = 0; i < 6; i++) line(L, T([-6 + i * 3, -9]), T([-7 + i * 3.4 + (p.kick && i & 1 ? 2 : 0), -14]), H[2]); }); return; }
  const legs = (far) => (L, T) => { for (let i = 0; i < 3; i++) { const root = B(5 - i * 5, -3), g = p.walk ?? null, ph = g === null ? 0 : Math.sin(g * 6.28 + i * 2.1 + (far ? Math.PI : 0)); leg(L, T, root, [[10, 1, -9][i] + ph * 2.6 - (far ? 1.6 : 0), -Math.max(0, ph) * 2.4], 5.4, 6, H, far, { w: [2.2, 1.8, 1.2] }); } };
  F.part(legs(true));
  F.part((L, T) => {
    if (p.glow) { const tip = T(B(-12, -1)); ball(L, tip, 2.4 + p.glow, 2 + p.glow, P.ember, { bias: 0.3 }); }
    ball(L, T(B(-2, 0.6)), 11, 7, R, { bias: 0.04, pat: (x, y, u, v) => (Math.abs(u + 0.1) < 0.06 && v < 0.5 ? -2 : (u > 0.15 && u < 0.45 && v < -0.35) ? 2 : 0) });
    ball(L, T(B(9, 0)), 4.6, 4.4, H, { bias: 0.08 });
    const h = T(B(13, -0.6)); ball(L, h, 3.2, 3, H, { bias: 0.1 }); L.px(Math.round(h[0]) + 1, Math.round(h[1]) - 1, VOID);
    line(L, add(h, [2, -2]), add(h, [6, -6]), H[2]); line(L, add(h, [3, 1]), add(h, [5, 2]), H[1]);
  }, { sep: R[0] });
  F.part(legs(false), { sep: R[0] });
}
const bombardier = { size: [80, 70, 40, 56], base: { cock: 0, glow: 0 }, draw: (F, p) => drawBombardier(F, p) };
bombardier.anims = {
  idle: { loop: true, frames: [[14, {}], [8, { cock: 0.1 }]] },
  walk: { loop: true, frames: cycle(4, 4, (t) => ({ walk: t })), speed: 0.8 },
  attack: { loop: false, hit: 4, frames: [[6, { cock: 0.4 }], [6, { cock: 0.8, glow: 0.5 }], [4, { cock: 1, glow: 1 }], [4, { cock: 1, glow: 1.6 }], [3, { cock: 0.9, glow: 2.4 }], [8, { cock: 0.6, glow: 0.6 }], [6, { cock: 0.2 }]] },
  hurt: { loop: false, frames: [[3, { cock: 0.6 }], [6, {}]] },
  death: { loop: false, frames: [[4, { back: 1, kick: 1 }], [4, { back: 1 }], [26, { back: 1, kick: 1 }], ...fadeOut({ back: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the plague locust
// a yellow locust a hand long; they come in a swarm across his path. Pose: wb (wing beat), tilt, kick (the big hind leg out)
function drawLocust(F, p) {
  const R = P.bile, c = [0, -(p.cy ?? 22)], B = frame(c, p.tilt || 0);
  if (p.dead) { F.part((L, T) => { tube(L, [T([-8, -2]), T([5, -2.6])], [3.4, 4], R); ball(L, T([7, -2.6]), 2.6, 2.4, R); line(L, T([-2, -4]), T([-6, -8]), R[2]); line(L, T([0, -4]), T([4, -8]), R[2]); }); return; }
  F.part((L, T) => glassWing(L, T, B(0, 1.4), 170 - (p.wb || 0) * 60 + (p.tilt || 0), 11, 4, true));
  F.part((L, T) => {
    tube(L, [T(B(-9, -0.4)), T(B(-2, 0)), T(B(4, 0.4))], [2.6, 4, 4.4], R, { bias: 0.02, pat: (s, u) => ((u | 0) % 3 === 0 ? -1 : 0) });
    const h = T(B(6, 0)); ball(L, h, 2.6, 2.8, R, { bias: 0.08 }); L.px(Math.round(h[0]) + 1, Math.round(h[1]) - 1, VOID); line(L, add(h, [1, -2]), add(h, [5, -7]), R[2]);
    // the hind leg: a thick drumstick femur, the shin folded under it or kicked out
    const hip = B(-1, -1), kn = add(hip, dv(-150 + (p.tilt || 0) + (p.kick || 0) * 40), 6), ft = add(kn, dv(40 - (p.kick || 0) * 120 + (p.tilt || 0)), 6);
    tube(L, [T(hip), T(kn)], [3, 1.6], R, { bias: 0.08 }); tube(L, [T(kn), T(ft)], [1.4, 1], P.scorp, { bias: 0 });
    for (let i = 0; i < 2; i++) { const r = B(3 - i * 2, -2); line(L, T(r), T(add(r, [1 - i, 3.6])), R[1]); }
    plate(L, [T(B(2, 1.6)), T(B(-10, 1)), T(B(-9, -0.6)), T(B(2, 0))], P.grub, { bias: 0.05 });
  }, { sep: R[0] });
  F.part((L, T) => glassWing(L, T, B(1, 1.6), 160 - (p.wb || 0) * 60 + (p.tilt || 0), 12, 4.4, false));
}
const locust = { size: [50, 50, 25, 40], base: { wb: 0, tilt: 0, kick: 0, cy: 22 }, draw: (F, p) => drawLocust(F, p) };
locust.anims = {
  idle: { loop: true, frames: [[2, { wb: 0 }], [2, { wb: 1 }], [2, { wb: 0.5, cy: 21.4 }]] },
  attack: { loop: false, hit: 2, frames: [[4, { wb: 0, tilt: 14, kick: 0 }], [4, { wb: 1, tilt: 18 }], [3, { wb: 0.5, tilt: -20, kick: 1 }], [6, { wb: 0, tilt: -10, kick: 1 }]] },
  hurt: { loop: false, frames: [[3, { wb: 1, tilt: 30, kick: 1 }], [5, { wb: 0 }]] },
  fall: { loop: true, frames: [[3, { wb: 1, tilt: -50, kick: 1 }], [3, { wb: 0, tilt: -70 }]] },
  death: { loop: false, frames: [[24, { dead: 1 }], ...fadeOut({ dead: 1 }, 3, 4)] },
};

// ------------------------------------------------------------------------------------------------ the blood tick
// a flat tick the size of his fist that hops onto him and swells as it drinks. Pose: sw (swollen, 0..1), walk, hop
// (legs splayed in the air), clutch (legs clamped), burst
function drawTick(F, p) {
  const R = p.sw > 0.5 ? P.pink : P.centi, s = p.sw || 0, rx = 5.4 + s * 5, ry = 3.8 + s * 5.4, c = [0, -ry - (p.hop ? 2 : 0.6)];
  if (p.burst) { F.part((L, T) => { for (let i = 0; i < 7; i++) { const a = i * 52, q = T(add(c, dv(a), 4 + p.burst * 8)); ball(L, q, 2 - p.burst * 0.6, 1.8, RED.slice(0, 4), { bias: 0.1 }); } ball(L, T([0, -1.4]), 5, 1.6, P.centi, { bias: -0.15 }); }); return; }
  const legs = (far) => (L, T) => { for (let i = 0; i < 4; i++) { const root = add(c, [3 - i * 2, ry * 0.4]), g = p.walk ?? null, ph = g === null ? 0 : Math.sin(g * 6.28 + i * 1.7 + (far ? 3 : 0)); let foot; if (p.hop) foot = add(root, dv(40 - i * 50 + (far ? 10 : 0)), 6); else if (p.clutch) foot = add(root, dv(170 - i * 40), 5); else foot = [[7, 3, -3, -7][i] + ph * 1.6 - (far ? 1 : 0), -Math.max(0, ph) * 1.4]; leg(L, T, root, foot, 3, 4, P.centi, far, { w: [1.6, 1.4, 1] }); } };
  F.part(legs(true));
  F.part((L, T) => { tickShell(L,T(c),rx,ry,s,p.wind); }, { sep: P.centi[0] });
  F.part(legs(false), { sep: P.centi[0] });
}
const tick = { size: [44, 44, 22, 34], base: { sw: 0 }, draw: (F, p) => drawTick(F, p) };
tick.anims = {
  idle: { loop: true, frames: [[12, {}], [8, { walk: 0.25 }]] },
  walk: { loop: true, frames: cycle(4, 3, (t) => ({ walk: t })), speed: 0.6 },
  attack: { loop: false, frames: [[5, { walk: 0.5, sw: 0, wind:1 }], [5, { walk: 0.75, wind:2 }]] },
  hop: { loop: true, frames: [[4, { hop: 1 }]] },
  latch: { loop: true, frames: [[6, { clutch: 1, sw: 0.1 }], [6, { clutch: 1, sw: 0.18 }]] },
  latch2: { loop: true, frames: [[6, { clutch: 1, sw: 0.45 }], [6, { clutch: 1, sw: 0.55 }]] },
  latch3: { loop: true, frames: [[6, { clutch: 1, sw: 0.85 }], [6, { clutch: 1, sw: 0.95 }]] },
  fat: { loop: true, frames: [[10, { sw: 0.9, walk: 0 }], [10, { sw: 0.92, walk: 0.5 }]] },
  hurt: { loop: false, frames: [[3, { hop: 1 }], [5, {}]] },
  death: { loop: false, frames: [[3, { burst: 0.2 }], [4, { burst: 0.6 }], [20, { burst: 1 }], ...fadeOut({ burst: 1 }, 3, 4)] },
};

// ------------------------------------------------------------------------------------------------ the carrion grub
// A blowfly's maggot grown fat on the cellar's dead: ivory, a little translucent, the dark gut showing along its back;
// eleven ringed segments, each ring curved round the body, that bunch and stretch as a wave of crawling runs from its
// tail to its head (the tail pulls up and the hump swells, then the head pushes out); a blunt rear face with two small
// spiracles, and at the front a darker head capsule with black mouth-hooks that splits open to warn of the spit. It
// rears its front end in a smooth curve to spit; dying it rolls onto its back in a C; left alone it spins itself into
// silk, and the blowfly comes out. Drawn with the craft (_craft.mjs): an outline round a spine of eleven nodes of fixed
// length, bent by a curvature that grows toward the head, modelled, then the rings, the gut and the head laid along it.
// Pose: inch (the crawl's wave, 0..1 from tail to head), rear (the front raised), gape (the capsule open), coc (wrapped
// in silk, 0..1.1), split (the cocoon tearing), dead (curled on its back)
export function grubSpine(p) {
  const n = 11, inch = p.inch || 0, rr = p.rear || 0, dead = p.dead || 0, flat = [];
  // the crawl: the wave's hump and the body's length breathing with it (the tail draws up, then the head reaches out)
  const crawl = p.inch !== undefined, ph = inch * Math.PI * 2, reach = crawl ? Math.sin(ph) * 2 : 0, pull = crawl ? Math.sin(ph - Math.PI / 2) * 1.6 : 0;
  const seg = (22 + reach - pull) / n;
  // lying on the floor: each node's centre a half-width over it, the wave's segments bunched and swollen
  let x = -11 + pull;
  for (let i = 0; i <= n; i++) {
    const t = i / n, wv = crawl ? Math.exp(-Math.pow(((t - inch + 1.5) % 1) - 0.5, 2) * 30) : 0;
    const hw = (t < 0.1 ? 3.2 + t * 8 : t < 0.55 ? 4 : 4 - (t - 0.55) * 5.6) * (1 + wv * 0.18);
    flat.push([x, -hw - wv * 2.4, hw, wv]); x += seg * (1 - wv * 0.25);
  }
  // reared: from the middle on, each link of that chain turned up by a curvature that grows smoothly toward the head
  const nodes = [flat[0].slice()]; let a = 0;
  for (let i = 1; i <= n; i++) {
    const t = i / n; a += rr * 2.3 * Math.pow(Math.max(0, t - 0.42) / 0.58, 1.3) / n * Math.PI;
    const dx = flat[i][0] - flat[i - 1][0], dy = flat[i][1] - flat[i - 1][1], c = Math.cos(a), sn = Math.sin(a), q = nodes[i - 1];
    nodes.push([q[0] + dx * c + dy * sn, q[1] - dx * sn + dy * c, flat[i][2], flat[i][3]]);
  }
  // dead: rolled onto its back and curled hard, the middle on the floor, tail and head both turned up and in over it
  if (dead) for (let i = 0; i <= n; i++) { const t = i / n, ang = (t - 0.5) * Math.PI * 1.5, r0 = 6.8; const cx = Math.sin(ang) * r0 * 1.15, cy = -Math.min(nodes[i][2], 3.4) - (1 - Math.cos(ang)) * r0 * 0.48 - Math.max(0, t - 0.7) * 7 /* the thin head end as high as the thick tail */; nodes[i][0] = lerp(nodes[i][0], cx, dead); nodes[i][1] = lerp(nodes[i][1], cy, dead); }
  return nodes;
}
function drawGrub(F, p) {
  const R = P.grub, T = (q) => F.P(q), floor = Math.round(F.P([0, -0.5])[1]);
  const body = (L, dim = 0) => {
    const N = grubSpine(p), m = shape(L, taper(N.map((q) => [q[0], q[1], q[2]]), 3).map(T), false);
    const res = model(L, m, R, { floor, depth: 0.75, lo: 3 - dim, hi: 5 - dim, gamma: 0.8, amb: 0.35, rim: 0, blur: 1, ao: [3, 0.5] });
    // the gut, dark through the pale skin along the back (on its back, the back is the floor side and the belly is up)
    const dead = p.dead || 0;
    trace(L, N.slice(1, 8).map((q) => T([q[0], q[1] + (dead ? 1 : -1) * q[2] * 0.2])), R[3 - dim], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 1.2 });
    if (dead) trace(L, N.slice(2, 10).map((q) => T([q[0], q[1] - q[2] * 0.55])), R[5 - dim], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.8 });   // the belly, pale and turned up
    // the rings between the segments: each a curve round the body (bowed toward the head), a lit ridge in front of it
    for (let i = 1; i < N.length - 2; i++) {
      const a = N[i - 1], b = N[i + 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = -uy, ny = ux, q = N[i], hw = q[2];
      if (i % 2 && q[3] < 0.4) continue;   // a ring every other node, and every node where the wave bunches them
      const ring = [-1, -0.45, 0.2, 0.75].map((s) => { const bow = (1 - s * s) * 0.9; return [q[0] + nx * hw * s + ux * bow, q[1] + ny * hw * s + uy * bow]; });
      trace(L, ring.map(T), R[3 - dim], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.6 });
      trace(L, ring.slice(0, 2).map((r) => T([r[0] + ux, r[1] + uy])), R[5 - dim], { only: (x, y) => m.a(x, y) && res.f.d(x, y) > 0.9 && L.get(x, y) !== R[3 - dim] });
    }
    // the rear face: two small spiracles low on it
    const r0 = N[0]; for (const dy of [-0.6, 1.2]) { const q = R0w(T([r0[0] + 0.4, r0[1] + dy])); if (m.a(q[0], q[1])) L.px(q[0], q[1], R[1]); }
    // the head capsule: darker, set off by a ring; its mouth-hooks black, and when it gapes the capsule splits open
    const h = N[N.length - 1], hb = N[N.length - 2], ux = h[0] - hb[0], uy = h[1] - hb[1], ul = Math.hypot(ux, uy) || 1, g = p.gape || 0;
    const cap = shape(L, taper([[hb[0] + ux * 0.2, hb[1] + uy * 0.2, hb[2] * 0.9], [h[0] + ux / ul * 1.4, h[1] + uy / ul * 1.4, 1.2]], 3).map(T), false);
    for (let yy = 0; yy < L.h; yy++) for (let xx = 0; xx < L.w; xx++) if (cap.a(xx, yy) && m.a(xx, yy)) { const c = L.get(xx, yy); L.px(xx, yy, c === R[5 - dim] ? R[4 - dim] : c === R[4 - dim] ? R[3 - dim] : R[2 - dim]); }
    const tip = T([h[0] + ux / ul * 1.2, h[1] + uy / ul * 1.2]);
    const hooks = dead ? ['k.', 'kk'] : g > 0.5 ? ['k..', 'kbk', 'k..'] : g > 0.2 ? ['k.', 'kk', 'k.'] : ['kk', '.k'];   // dead: the hooks up and back
    stamp(L, hooks, { k: R[0], b: P.bile[4] }, tip, dead ? [1, 1] : [0, 1], { flip: !!dead });
    despeckle(L, { keep: (c) => c === R[0] || c === R[1] || c === P.bile[4] });
    return m;
  };
  if (p.coc) {
    // the cocoon: silk wound round and round, lumpy where the body is, tied to the floor by threads; it splits at the top
    const S = P.silk, k = Math.min(1, p.coc);
    if (k < 1) F.part((L) => body(L, 1));
    F.part((L) => {
      const w = 8.4 + (p.coc - 1) * 3, h = 9.5 + (p.coc - 1) * 2;
      // an egg of silk standing on its end, lumpy where the body inside pushes it, wound round with strands
      const m = shape(L, [[w * 0.86, -0.2], [w * 1.04, -h * 0.7], [w * 0.86, -h * 1.34], [w * 0.36, -h * 1.84], [-w * 0.3, -h * 1.9], [-w * 0.86, -h * 1.5], [-w * 1.02, -h * 0.8], [-w * 0.9, -0.2]].map(T));
      const wrap = k < 1 ? shape(L, [[-w * 2, 2], [w * 2, 2], [w * 2, -h * 2.2 * k], [-w * 2, -h * 2.2 * k]].map(T), false) : null;
      const mm = wrap ? meet(m, wrap) : m, res = model(L, mm, S, { floor, depth: 0.9, lo: 1, hi: 3, gamma: 1.2, rim: 0, blur: 1, ao: [4, 0.4] });
      for (let i = -3; i <= 4; i++) { const a = [-w * 1.1, -h * 0.3 + i * 4.2], b = [w * 1.1, -h * 0.3 + i * 4.2 - 5]; trace(L, [T(a), T(b)], S[1], { only: (x, y) => mm.a(x, y) && res.f.d(x, y) > 1.1 }); trace(L, [T([a[0], a[1] - 1]), T([b[0], b[1] - 1])], S[3], { only: (x, y) => mm.a(x, y) && res.f.d(x, y) > 1.1 && L.get(x, y) !== S[1] }); }   // the strands wound round it, each lit along its upper edge
      const h0 = h * 1.9;
      if (p.split) { const a = R0w(T([0, -h0])), len = Math.round(2 + p.split * 6), wd = p.split > 0.5 ? 2 : 1; for (let j = 0; j < len; j++) for (let i = 0; i < wd; i++) if (mm.a(a[0] + i, a[1] + j)) L.px(a[0] + i, a[1] + j, P.fly[0]); for (let j = 1; j < len; j++) { if (mm.a(a[0] - 1, a[1] + j)) L.px(a[0] - 1, a[1] + j, S[3]); } }   // the seam tears open down the crown
      despeckle(L);
    });
    if (p.split > 0.5) F.part((L) => {   // the blowfly's head comes up through it: bristled black-green, a great red eye
      const q = R0w(T([0.5, -16 - (p.split - 0.5) * 6]));
      stamp(L, ['.k..k.', '.kkkk.', 'kggggk', 'grreeg', 'grrrrg', '.kggk.'], { k: P.fly[0], g: P.fly[2], r: GORE.blood[2], e: GORE.blood[4] }, q, [3, 3]);
    });
    // the threads that tie it to the floor (only where the wrapping has reached the floor)
    F.part((L) => { for (const s of [-1, 1]) trace(L, [T([s * 7.5, -3]), T([s * 12, -0.5])], P.silk[1]); });
    return;
  }
  F.part((L) => body(L, 0));
}
const R0w = (q) => [Math.round(q[0]), Math.round(q[1])];
const grub = { size: [60, 60, 30, 48], base: { inch: 0, rear: 0, gape: 0 }, draw: (F, p) => drawGrub(F, p) };
grub.anims = {
  idle: { loop: true, frames: [[12, {}], [12, { rear: 0.12, gape: 0.3 }]] },
  walk: { loop: true, frames: cycle(6, 5, (t) => ({ inch: t })), speed: 0.3 },
  // it draws its front back and up, the hooks spread, and a gob of bile comes out
  attack: { loop: false, hit: 3, frames: [[6, { rear: 0.35, gape: 0.3, inch: 0.7 }], [6, { rear: 0.8, gape: 0.6, inch: 0.8 }], [4, { rear: 1, gape: 1, inch: 0.85 }], [4, { rear: 0.6, gape: 1, inch: 0.95 }], [8, { rear: 0.2, gape: 0.2, inch: 0.1 }]] },
  spin: { loop: false, frames: [[8, { rear: 0.6, gape: 0.6 }], [8, { coc: 0.4 }], [8, { coc: 0.75 }], [8, { coc: 1 }]] },
  cocoon: { loop: true, frames: [[20, { coc: 1 }], [20, { coc: 1.04 }]] },
  hatch: { loop: false, frames: [[6, { coc: 1.08 }], [6, { coc: 1, split: 0.3 }], [6, { coc: 1.04, split: 0.6 }], [8, { coc: 1, split: 1 }]] },
  hurt: { loop: false, frames: [[3, { rear: 0.5, gape: 1, inch: 0.4 }], [6, { rear: -0.1, inch: 0.6 }]] },
  hurtC: { loop: false, frames: [[3, { coc: 1.1 }], [5, { coc: 1 }]] },
  death: { loop: false, frames: [[24, { dead: 1, gape: 1 }], ...fadeOut({ dead: 1, gape: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the blowfly
// a fat green-black fly as big as a cat, red-eyed, all bristles; it lurches about and drops on him. Pose: wb, tilt, legs
function drawFly(F, p) {
  const R = P.fly, c = [0, -(p.cy ?? 24)], B = frame(c, p.tilt || 0);
  if (p.dead) { F.part((L, T) => { ball(L, T([-2, -4]), 7, 4, R, { bias: -0.05 }); ball(L, T([6, -4]), 3.4, 3.2, R); L.rect(Math.round(T([6, -4])[0]) + 1, Math.round(T([6, -4])[1]) - 2, 2, 3, RED[2]); for (let i = 0; i < 3; i++) line(L, T([-3 + i * 3, -8]), T([-5 + i * 4, -12]), R[1]); }); return; }
  F.part((L, T) => glassWing(L, T, B(0, 3.4), 170 - (p.wb || 0) * 70, 14, 5, true));
  F.part((L, T) => { for (let i = 0; i < 3; i++) { const r = B(2 - i * 2.4, -3), f = add(r, dv(10 - i * 18 + (p.legs || 0) * 30), 7); tube(L, [T(r), T(mid(r, f)), T(f)], [1.6, 1.4, 1], R, { bias: -0.2 }); } });
  F.part((L, T) => {
    ball(L, T(B(-5, -0.5)), 7.4, 6.4, R, { bias: 0.04, pat: (x, y, u, v) => (u > -0.1 && u < 0.3 && v < -0.3 ? 2 : (x + y * 3) % 7 === 0 ? -1 : 0) });
    ball(L, T(B(2, 0.6)), 5, 4.8, R, { bias: 0.1, pat: (x, y) => (hash(x, y, 2) > 0.8 ? -1 : 0) });
    const h = T(B(7, 0)); ball(L, h, 3.8, 3.6, R, { bias: 0.04 }); ball(L, add(h, [0.6, -1]), 2.6, 2.6, RED.slice(0, 4), { bias: 0.18 }); L.px(Math.round(h[0]) + 3, Math.round(h[1]) + 2, R[1]);
  }, { sep: R[0] });
  F.part((L, T) => glassWing(L, T, B(0.5, 4), 160 - (p.wb || 0) * 70, 15, 5.4, false));
}
const blowfly = { size: [70, 70, 35, 54], base: { wb: 0, tilt: 0, cy: 24, legs: 0 }, draw: (F, p) => drawFly(F, p) };
blowfly.anims = {
  idle: { loop: true, frames: [[2, { wb: 0 }], [2, { wb: 1 }], [2, { wb: 0.4, cy: 23.4 }]] },
  attack: { loop: false, hit: 3, frames: [[4, { wb: 0, tilt: 16, legs: 1 }], [4, { wb: 1, tilt: 22, legs: 1 }], [3, { wb: 0.5, tilt: 26, legs: 1.4 }], [3, { wb: 0, tilt: -24, legs: -1 }], [6, { wb: 1, tilt: -10 }]] },
  hurt: { loop: false, frames: [[3, { wb: 1, tilt: 30, legs: 1 }], [5, { wb: 0 }]] },
  fall: { loop: true, frames: [[3, { wb: 1, tilt: -60, legs: 1 }], [3, { wb: 0, tilt: -80, legs: 1 }]] },
  death: { loop: false, frames: [[30, { dead: 1 }], ...fadeOut({ dead: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the stag beetle
// a black-brown stag beetle as long as a man, its antler jaws half its length: it rears, opens them wide, and clamps.
// Pose: rear (front up, degrees), jaw (0 shut .. 1 wide), walk, back
function drawStag(F, p) {
  const R = P.bark, J = P.centi, B = frame([0, -14], p.rear || 0), jaw = p.jaw || 0;
  if (p.back) { F.part((L, T) => { ball(L, T([-2, -8]), 17, 8, R, { bias: -0.1 }); for (let i = 0; i < 6; i++) line(L, T([-12 + i * 5, -15]), T([-13 + i * 5.6 + (p.kick && i & 1 ? 3 : 0), -22]), R[2]); for (const s of [0, 1]) tube(L, [T([18, -8]), T([26, -10 - s * 3]), T([30, -6 - s * 5])], [3, 2.4, 1.4], J, { bias: -0.1 }); }); return; }
  const legs = (far) => (L, T) => { for (let i = 0; i < 3; i++) { const root = B(8 - i * 8, -5), g = p.walk ?? null, ph = g === null ? 0 : Math.sin(g * 6.28 + i * 2.1 + (far ? Math.PI : 0)); leg(L, T, root, [[18, 3, -15][i] + ph * 3 - (far ? 2 : 0), -Math.max(0, ph) * 3], 9, 9, R, far, { w: [3.2, 2.4, 1.6] }); } };
  const mand = (far) => (L, T) => { const r = B(19, far ? 1 : 0), a = 90 + (p.rear || 0) + (far ? 1 : -1) * (6 + jaw * 34), m = along(r, a, 9), tip = along(m, a + (far ? -1 : 1) * (40 + jaw * 10), 8); tube(L, [T(r), T(m), T(tip)], [4, 3.4, 1.6], J, { bias: far ? -0.25 : 0.06 }); const t2 = along(mid(r, m, 0.8), a + (far ? -90 : 90) * 0.6, 2.6); line(L, T(mid(r, m, 0.8)), T(t2), J[far ? 2 : 4]); };
  F.part(mand(true)); F.part(legs(true), { sep: R[0] });
  F.part((L, T) => {
    ball(L, T(B(-6, 1)), 16, 9.6, R, { bias: 0.04, pat: (x, y, u, v) => (Math.abs(u + 0.05) < 0.05 && v < 0.6 ? -2 : (u > 0.1 && u < 0.5 && v < -0.4) ? 2 : 0) });
    ball(L, T(B(11, 0.6)), 7, 6.4, R, { bias: 0.08 });
    const h = T(B(17, 0)); ball(L, h, 4.4, 4, R, { bias: 0.04 }); L.px(Math.round(h[0]) + 1, Math.round(h[1]) - 2, P.ember[3]); line(L, add(h, [1, -3]), add(h, [3, -7]), R[3]);
  }, { sep: R[0] });
  F.part(legs(false), { sep: R[0] }); F.part(mand(false), { sep: R[0] });
}
const stag = { size: [120, 100, 60, 80], base: { rear: 0, jaw: 0 }, draw: (F, p) => drawStag(F, p) };
stag.anims = {
  idle: { loop: true, frames: [[14, {}], [8, { jaw: 0.3 }], [8, { jaw: 0.1, rear: 3 }]] },
  walk: { loop: true, frames: cycle(4, 5, (t) => ({ walk: t })), speed: 0.7 },
  // it rears up on its hind legs, the jaws open wide, it comes down and clamps
  attack: { loop: false, hit: 3, frames: [[6, { rear: 12, jaw: 0.4 }], [6, { rear: 22, jaw: 0.9 }], [6, { rear: 26, jaw: 1 }], [3, { rear: -4, jaw: 0 }], [10, { rear: -2, jaw: 0 }], [8, { rear: 4, jaw: 0.2 }]] },
  hurt: { loop: false, frames: [[3, { rear: 12, jaw: 1 }], [6, {}]] },
  death: { loop: false, frames: [[4, { rear: 30, jaw: 1 }], [4, { back: 1, kick: 1 }], [26, { back: 1 }], ...fadeOut({ back: 1 })] },
};

// ------------------------------------------------------------------------------------------------ the barrow centipede
// Roster frames show the full animal. The game assembles the directional links below.
const centipede = { size: [116, 64, 58, 54], base: { a: 0, jaw: 0 }, draw: (F, p) => centiWhole(F, p) };
const REARED = [-8, -34];
centipede.anims = { idle: { loop: true, frames: [[10, {}], [10, { jaw: 1, tick: 8 }]] },
  attack: { loop: false, hit: 2, frames: [[8, { jaw: 1, from: REARED, head: [20, -15], settle: 4 }], [6, { jaw: 1, from: REARED, head: [30, -8], settle: 7, tick: 8 }], [6, { jaw: 0, from: REARED, head: [30, -8], settle: 12 }], [8, { from: REARED, head: [24, -5], settle: 22, tick: 8 }]] },
  hurt: { loop: false, frames: [[3, { jaw: 1, head: [-5, -12], settle: 5 }], [6, { tick: 8 }]] }, death: { loop: false, frames: [[60, { dead: 1 }]] } };

// Each link is inked in the local tangent frame. Keep the light on the
// dorsal rim when the chain turns up the wall or bends down to bite.
function centiAxes(L,c,i) {
  const f=dv(90-i*22.5), n=perp(f), down=n[1]>=0?n:[-n[0],-n[1]];
  const p=(x,y)=>add(add(c,f,x),down,y);
  const fill=(col,...points)=>L.poly(points.map(q=>p(...q)),col);
  const stroke=(col,x,y,u,v)=>line(L,p(x,y),p(u,v),col);
  return {p,fill,stroke};
}
function centiLink(L,c,i,ph,taper=false) {
  const {p,fill,stroke}=centiAxes(L,c,i), R=P.centi, t=ph?1:-1;
  const lift=ph?1:0, knee=-2+t, heel=-2+t*2;
  // Shadow-side foot behind the abdomen. Leave air between the tarsi.
  stroke(P.spider[2],1,0,2-t,2);
  const top=taper?-3:-5;
  fill(R[1],[-4,-2],[-1,top],[3,-2],[3,0],[0,2],[-3,0]);
  fill(R[3],[-4,top],[1,top+1],[3,-1],[0,-2],[-2,0]);
  stroke(P.scorp[5],-3,top,0,top+1);stroke(R[4],1,top+1,2,-2);
  if(!taper)stroke(P.ember[4],0,-1,1,-1);
  stroke(P.scorp[2],0,0,knee,1);
  stroke(P.scorp[4],knee,1,heel,3-lift);
  stroke(P.quill[3],heel,3-lift,heel+1,3-lift);
}
function centiHead(L,c,i,jaw) {
  const {p,fill,stroke}=centiAxes(L,c,i), R=P.slag, tooth=P.quill;
  // Forked feelers fold back as the forcipules open.
  for(const side of [-1,1]){
    const y=-6+side*2;
    tube(L,[p(0,-2),p(3-jaw,y),p(6-jaw*2,y-1),p(10-jaw*2,y+1)],[2,1,1,1],P.scorp);
    const d=side*(3+jaw*2);
    tube(L,[p(1,1),p(5,d*.66),p(8,d),p(9,d-side*2),p(8,d-side*3)],[4,3,2,1.5,1],tooth);
    stroke(tooth[5],5,d*.66,7,d);
  }
  fill(R[1],[-6,-2],[-2,-5],[3,-4],[6,0],[2,4],[-3,3]);
  fill(R[3],[-7,-6],[-3,-4],[1,-6],[5,-3],[2,-2],[-3,0]);
  stroke(R[5],-5,-4,-2,-3);stroke(R[6],-2,-4,1,-5);stroke(R[4],1,-5,4,-3);
  fill(INK,[-3,-2],[5,-2],[3,1],[0,1]);
  stroke(P.ember[jaw?5:4],0,-1,3,-2);
  stroke(R[4],-4,0,-2,2);stroke(P.scorp[4],-1,3,3,2);
  if(jaw)stroke(P.ember[4],4,1,5,0);
}
function centiTail(L,c,i) {
  const {p,fill,stroke}=centiAxes(L,c,i);
  for(const s of [-1,1]){
    tube(L,[p(0,0),p(-4,s*2),p(-8,s*3),p(-10,s)],[3,2,1.5,1],P.centi);
    stroke(P.scorp[5],-8,s*3,-10,s);
  }
  fill(P.scorp[3],[-6,-3],[-1,-3],[3,0],[-2,2]);
  stroke(P.scorp[5],-5,-3,-1,-3);stroke(P.ember[3],-3,-1,-1,0);
}

export const KINDS = { spider, roller, moth, wasp, mantis, scorpion, centipede, bombardier, locust, tick, grub, blowfly, stag };
// jump (crouch, rising, falling) and land for the ground kinds: legs splay under the weight, tuck in the air, reach for
// the floor; the body is hoisted a few pixels while it rises. Feet stay at the anchor.
const leap = (k, crouch, rise, fall, land, settle) => {
  const draw = k.draw; k.draw = (F, p, kk, o) => { JP = p.tuck || p.splay ? p : null; try { return draw(F, p, kk, o); } finally { JP = null; } };
  Object.assign(k.anims, { jump: { loop: false, frames: [[6, { splay: 0.25, ...crouch }], [6, { tuck: 0.55, hoist: 4, ...rise }], [6, { splay: -0.1, hoist: 1, ...fall }]] },
    land: { loop: false, frames: [[4, { splay: 0.3, ...land }], [6, { splay: 0.1, ...settle }]] } });
};
leap(spider, { ...G0, cy: 9, tilt: 10, fang: 0.4 }, { ...G0, cy: 12, tilt: -6, fang: 0.8 }, { ...G0, cy: 11, tilt: 8, fang: 0.5 }, { ...G0, cy: 8.4, tilt: 6 }, { ...G0, cy: 10.4 });
leap(roller, { lift: -1, curl: 0.15 }, { lift: 1, curl: 0.35 }, { lift: 0, curl: 0.1 }, { lift: -1, curl: 0.2 }, {});
leap(mantis, { lean: 36, arm: 30, fold: 160, sway: 2 }, { lean: 14, arm: 70, fold: 130, sway: -2, head: -8 }, { lean: 28, arm: 50, fold: 150, head: 6 }, { lean: 40, arm: 24, fold: 160, sway: 3 }, { lean: 28 });
leap(scorpion, { lift: -2, ta: 196, tc: 30, pinch: 0.3 }, { lift: 1, ta: 212, tc: 22, reach: 0.4, pinch: 0.6 }, { ta: 206, tc: 24, reach: 0.6 }, { lift: -2, ta: 192, tc: 32, pinch: 0.5 }, { lift: -1 });
leap(bombardier, { cock: -0.15 }, { cock: 0.2 }, { cock: 0.05 }, { cock: -0.2 }, {});
leap(tick, { walk: 0.5 }, { hop: 1 }, { hop: 1 }, { walk: 0.25 }, {});
leap(stag, { rear: -6, jaw: 0.3 }, { rear: 10, jaw: 0.6 }, { rear: -4, jaw: 0.4 }, { rear: -8, jaw: 0.2 }, { rear: -2 });
leap(grub, { inch: 0.5, rear: 0 }, { inch: 0.25, rear: 0.5, gape: 0.4 }, { inch: 0.1, rear: 0.2 }, { inch: 0.5 }, { inch: 0.2 });
centipede.anims.jump = { loop: false, frames: [[6, { jaw: 0, head: [1, -7], settle: 6 }], [6, { jaw: 1, head: [3, -13], settle: 8 }], [6, { jaw: 1, head: [6, -9], settle: 8, tick: 8 }]] }; centipede.anims.land = { loop: false, frames: [[4, { head: [2, -2], settle: 6 }], [6, { jaw: 1, tick: 8 }]] };

// ------------------------------------------------------------------------------------------------ missiles and links
function bakeShots(atlas, meta, preview) {
  for (let ph = 0; ph < 2; ph++) bakeShot(atlas, meta, preview, `cseg${ph}`, 16, 22, (L, i, T) => centiLink(L, T([0, 0]), i, ph), {selout:false});
  for (let j = 0; j < 2; j++) bakeShot(atlas, meta, preview, `chead${j}`, 16, 32, (L, i, T) => centiHead(L, T([0, 0]), i, j), {selout:false});
  bakeShot(atlas, meta, preview, 'ctail', 16, 28, (L, i, T) => centiTail(L, T([0, 0]), i), {selout:false});
  // Two slimmer rings before the tail and a short, downward bite trail.
  for(let ph=0;ph<2;ph++){
    for(let i=0;i<16;i++){
      const im=new Img(20,20);
      centiLink(im,[10,10],i,ph,true);
      atlas.add('ctaper'+ph+'_'+i,im.outline(INK),{ox:10,oy:10});
    }
    const im=new Img(30,24);
    im.poly([[ph?0:8,1],[17,8],[26,18],[16,11]],P.scorp[4]);
    im.line(11,4,22,11,P.ember[4]).line(22,11,25,15,P.ember[5]);
    atlas.add('cbite_'+ph,im,{ox:26,oy:18});
  }
  // the moth's scale: a cloud of grey dust that grows as it drifts, dithered thin at its edge
  bakeShot(atlas, meta, preview, 'scale', 4, 30, (L, i, T) => { const c = T([0, 0]), r = 4 + i * 2.6; L.ellipse(c[0], c[1], r, r * 0.8, (x, y, u, v) => { const d = u * u + v * v; return d < 0.45 - i * 0.08 || veilAt(x, y, 1 - d - i * 0.12) ? P.moth[d < 0.3 ? 5 : 4 - (i >> 1)] : 0; }); }, { outline: false });
  // the wasp's sting dart is the wasp; the bombardier's boiling spray blob, and its scald on the floor
  bakeShot(atlas, meta, preview, 'boil', 3, 16, (L, i, T) => { const c = T([0, 0]); ball(L, c, 3 + (i & 1) * 0.6, 2.8, P.ember, { bias: 0.25 }); if (i === 2) L.px(Math.round(c[0]) + 2, Math.round(c[1]) - 3, P.ember[5]); });
  bakeShot(atlas, meta, preview, 'scald', 3, 28, (L, i, T) => { const c = T([0, 4]); for (let j = -2; j <= 2; j++) { const h = [3, 6, 4, 7][(i + j + 4) & 3] - Math.abs(j); L.ellipse(c[0] + j * 3, c[1] - h / 2, 1.4, h / 2, (x, y) => (veilAt(x, y, 0.6) ? P.silk[2] : 0)); } L.rect(Math.round(c[0]) - 7, Math.round(c[1]), 15, 1, P.ember[2]); L.rect(Math.round(c[0]) - 5, Math.round(c[1]) - 1, 11, 1, P.ember[3]); }, { outline: false });
  // the grub's bile gob, eight headings
  bakeShot(atlas, meta, preview, 'bilegob', 8, 16, (L, i, T) => { const d = dv(90 - i * 45), c = T([0, 0]); tube(L, [add(c, d, -3.4), add(c, d, 1.6)], [1.4, 4], P.bile, { bias: 0.2 }); });
  bakeShot(atlas, meta, preview, 'bilesplat', 3, 20, (L, i, T) => { const c = T([0, 2]); for (let j = 0; j < 5; j++) { const q = add(c, dv(130 + j * 25), 2 + i * 2.4); ball(L, q, 1.6 - i * 0.3, 1.4, P.bile, { bias: 0.2 }); } });
  // the silk thread: a short run of it, drawn by the game end to end
  bakeShot(atlas, meta, preview, 'silk', 1, 8, (L, i, T) => { const c = T([0, 0]); L.rect(Math.round(c[0]), Math.round(c[1]) - 4, 1, 8, P.silk[2]); }, { outline: false });
}

// the kinds drawn with the craft (_craft.mjs) keep their tones, clusters and glints as painted: the finishing pass
// (tools/art/foes/_polish.mjs) and the relief engrave (_relief.mjs) leave them alone; each painter cleans its own specks
export const CRAFTED = ['grub', 'spider', 'centipede'];
export function bake() {
  const { atlas, meta, preview } = bakeKinds(KINDS, 'i_');
  for (const id of CRAFTED) Object.assign(meta.kinds[id], { _polish: { lift: 0, glint: false, spread: false, clean: false }, _relief: false });
  bakeShots(atlas, meta, preview);
  bakeRootmaw(atlas);
  bake.preview = preview;
  return { atlas, meta };
}

if (process.argv[1] && process.argv[1].endsWith('insects.mjs')) {
  const out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_beasts/', only = process.argv[2];
  const { atlas, meta } = bake(), b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  for (const id of [...Object.keys(KINDS), 'shots']) if (!only || only === id) kindSheet(bake.preview, id, id, `${out}insects_${id}.png`, +(process.env.SCALE || 3));
  if (process.argv[3]) zoom(bake.preview, only, process.argv[3].split(',').map((s) => s.split(':')).map(([a, i]) => [a, +i]), `${out}zoom.png`, 6);
  if (!only) familySheet(bake.preview, Object.keys(KINDS), `${out}insects_family.png`, 3);
}
