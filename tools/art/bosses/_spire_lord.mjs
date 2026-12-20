// Velscour, the Dark Lord, as a man: the first body of the boss of the Throne Spire (src/bosses/spire.js). Painted for
// tools/art/bosses/spire.mjs (atlas boss_spire) and, for the frames of his end, tools/art/packs/spire.mjs (boss_spire2).
// A demon king two and a third Strakers high to the crown and seven heads tall: a long narrow head with grey-violet
// skin, a burning eye under a heavy brow, a pointed ear, silver hair combed back under a gilt crown of three points and
// falling down his back, and two black horns swept back and up from the temples. Plum-black plate edged in gilt: a
// cuirass with the heart-stone set in its breast (the fire he holds, that becomes the heart of the Unbound), a
// standing collar, pauldrons of three lames with two hooked spikes, clawed gauntlets, greaves with spiked poleyns and
// long pointed sabatons; a violet tabard with his sigil; a great violet cloak with a gilt border that hangs to the
// floor and lags behind every move. The sword is as long as he is to the collar: a pommel with a violet stone, a wired
// grip, a gilt cross with hooked quillons, a blade of black glass with a fuller, its fore-edge alight with violet fire.
// Every frame is posed on a skeleton and built part by part in each part's own snapped frame (_forge.mjs).
import { Img, clamp, lerp, hash } from '../px.mjs';
import { Frame, dir, add, sub, len, ikp, blend, LIGHT } from '../rig.mjs';
import { ENV as E, BOSSES_4 as B4, PHOBOS as PH } from '../palette.mjs';
import { clipRow } from './_kit1.mjs';
import { joint, lathe, sculpt, inlay, trim, rivets, engrave, crack, blade, grip, rim, despeckle, audit, flattest, angOf, step, tone, ON, hole, crumble, INK } from './_forge.mjs';
import { R, cloth, dome, plate, smear, maskOf } from './_spire_kit.mjs';

// the plate is cold blued steel (the knights' ramp), a step off the hall's plum: PL the trunk and what is turned from the
// light, PLN the pieces that stand toward it (forearm, pauldron, knee, greave), HI its one cold glint and the moon's rim
export const ARM = B4.velArmour, PLATE = PH.plate, PL = PLATE.slice(0, 5), PLN = PLATE.slice(1, 6), HI = PLATE[5], INKP = PLATE[0], CLK = B4.velCloak.slice(0, 6), SKIN = B4.velSkin, HAIR = B4.velHair, VF = B4.violetFire, OBS = B4.obsidian, GD = E.gold;
// the skeleton (px): trunk (hip to neck), upper arm, forearm, thigh, shin; the sword's grip and blade
export const D = { T: 44, UA: 25, FA: 23, TH: 39, SH: 37, GRIP: 15, BLADE: 86 };
const HEART = [27, 10];   // where the heart-stone sits on the cuirass (up the trunk, forward)
const SOLE = [[-6.4, 5.2], [4, 6], [12, 5.8], [20, 5.2]];
const ankleH = (pitch) => { const a = (pitch * Math.PI) / 180; return Math.max(...SOLE.map(([s, t]) => s * Math.sin(a) + t * Math.cos(a))); };

// pose: hip, lean, curl, nod, br (breath), hy (head rise), fn / ff feet [x, y, pitch], sw { b: pommel end of the grip,
// a: rig angle pommel -> point, hn / hf: how far up the grip each hand is (null: that hand is free) } or null (no sword),
// hN / hF free hands, gN / gF their shapes ('open' | 'claw' | 'fist'), sway / flare (the cloak), hair (how far it lags)
export function solve(p) {
  const hip = p.hip, u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0)), br = p.br || 0;
  const mid = add(hip, u1, D.T * 0.5), neck = add(mid, u2, D.T * 0.5 + br), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const shN = add(add(neck, u2, -7), f2, -8), shF = add(add(neck, u2, -8), f2, 7);
  const sw = p.sw, along = (d) => add(sw.b, dir(sw.a), d);
  const arm = (sh, t, bend = 1) => { const r = ikp(sh, t, D.UA, D.FA, bend); return { sh, el: r.mid, hand: r.end, want: t }; };
  const leg = (root, f) => { const r = ikp(root, [f[0], f[1] - ankleH(f[2] || 0)], D.TH, D.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, (u - D.T / 2) * (1 + br / (D.T / 2))), f2, v));
  const headA = 180 - p.lean - (p.curl || 0) - (p.nod || 0), hq = add(add(neck, dir(headA), 7), u2, (p.hy ?? br) - br);
  const onN = sw && sw.hn != null && !p.hN, onF = sw && sw.hf != null && !p.hF;
  const armN = arm(shN, onN ? along(sw.hn) : p.hN || [hip[0] + 8, hip[1] - 4], p.bN ?? 1), armF = arm(shF, onF ? along(sw.hf) : p.hF || [hip[0] - 6, hip[1] - 2], p.bF ?? 1);
  return { hip, mid, neck, u1, u2, f1, f2, at, headA, hq, armN, armF, onN, onF, legN: leg(add(hip, f1, 3), p.fn), legF: leg(add(hip, f1, -4), p.ff), sw };
}

// ---------------------------------------------------------------- parts (frame pixels)
const pl = (bevel, base, o = {}) => ({ bevel, base, contrast: 0.52, ...o });
const SH = (far) => (far ? 1 : 0);
function line(L, a, b, c, mask) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))); for (let k = 0; k <= n; k++) { const x = Math.round(lerp(a[0], b[0], k / n)), y = Math.round(lerp(a[1], b[1], k / n)); if (!mask || mask.a(x, y)) L.px(x, y, c); } }
const poly = (L, pts, c) => L.poly(pts, c);

// the sabaton: a heel cup with a short spur, three lames over the instep, a long pointed toe
function foot(L, ankle, pitch, far) {
  const J = joint(ankle, 90 - pitch, 5), s = SH(far);
  const m = plate(L, J.pts([[-6, -2.6], [-6.4, 5.2], [4, 6], [12, 5.8], [20, 5.2], [16.4, 3], [11, 0.6], [6, -2.4], [1.6, -5], [-2.6, -5.4]]), PL, { sh: s, back: 0.26, top: 1, spec: false });
  for (const q of [2.6, 6.4, 10.4]) engrave(L, [J.at(q, -3.4 + q * 0.34), J.at(q + 2, 5.6)], PL, m, { dark: 0, light: 4 - s });
  line(L, J.at(-6.4, 5.2), J.at(19, 5.2), ARM[0], m);
  if (!far) line(L, J.at(12, 2.2), J.at(18, 4.2), HI, m);
  sculpt(L, J.pts([[-6, 1], [-10, 2.4], [-6, 3.6]]), GD, { bevel: 1, base: far ? 0.3 : 0.5 });   // the spur
}
function leg(L, g, far, cr) {
  const s = SH(far), Rg = far ? PL : PLN, Jt = joint(g.root, angOf(g.root, g.knee)), Jg = joint(g.knee, angOf(g.knee, g.ankle)), TH = len(sub(g.knee, g.root)), SHN = len(sub(g.ankle, g.knee));
  const fr = Jg.n[0] >= 0 ? 1 : -1, ft = Jt.n[0] >= 0 ? 1 : -1;
  // the cuisse: the thigh's plate, heavy, fuller in front, a raised ridge down it, a gilt edge above the knee
  const mt = plate(L, Jt.pts([[-4, ft * 10.4], [8, ft * 11.4], [TH * 0.62, ft * 9.4], [TH + 1, ft * 7.4], [TH + 1, -ft * 6.8], [TH * 0.5, -ft * 8.8], [6, -ft * 9.6], [-4, -ft * 9]]), PL, { sh: s, back: 0.36, top: 0, spec: false });
  if (!far) line(L, Jt.at(4, ft * 5.4), Jt.at(TH - 6, ft * 4.2), PL[4], mt);
  trim(L, mt, GD, { w: 1.4, base: far ? 0.3 : 0.5, only: (x, y) => Jt.st(x, y)[0] > TH - 2.2 });
  // the greave: flared at the knee, the calf full behind, a keel down the shin, a gilt band over the ankle
  const front = [[-3, 5.8], [6, 6.2], [SHN - 9, 4.4], [SHN - 3, 5], [SHN + 2, 5]], back = [[-3, 6.2], [5, 8.4], [13, 7.8], [SHN - 9, 5], [SHN - 3, 5.2], [SHN + 2, 4.8]];
  const mg = plate(L, Jg.pts([...front.map(([q, w]) => [q, fr * w]), ...back.slice().reverse().map(([q, w]) => [q, -fr * w])]), Rg, { sh: s, back: 0.34, top: 0, spec: far ? false : [0.72, 0.2] });
  line(L, Jg.at(5, fr * 3), Jg.at(SHN - 9, fr * 2.2), far ? PL[3] : HI, mg);
  trim(L, mg, GD, { w: 1.6, base: far ? 0.3 : 0.52, only: (x, y) => { const q = Jg.st(x, y)[0]; return q > SHN - 6 && q < SHN - 2.6; } });
  if (!far) { engrave(L, [Jg.at(9, -fr * 5.8), Jg.at(15, -fr * 2.6), Jg.at(22, -fr * 3.6)], Rg, mg, { dark: 1, light: 4 }); }
  // the poleyn: a cop with a hooked spike standing off the knee, a wing behind
  sculpt(L, Jg.pts([[-7, -fr * 3], [-2, -fr * 11], [5, -fr * 9], [3, -fr * 3]]), PL, pl(1.4, far ? 0.2 : 0.4));
  sculpt(L, Jg.pts([[-4, fr * 4.6], [-8, fr * 10.6], [-2, fr * 8.4], [2.6, fr * 6]]), Rg, pl(1.2, far ? 0.34 : 0.62, { spec: !far }));
  const k = dome(L, (M) => M.ellipse(g.knee[0] + fr * 0.6, g.knee[1], 7, 6.6, ON), [g.knee[0] + fr * 0.6, g.knee[1]], [1, 0], [0, 1], 7.2, 6.8, Rg, { sh: s });
  if (!far) rivets(L, [[g.knee[0] + fr - 1, g.knee[1] - 1]], GD, k);
  foot(L, g.ankle, g.pitch, far);
  if (cr && !far) crack(L, Jg.at(3, -fr * 3), Jg.a + 14 * fr, 22 * cr, PL, mg, { glow: VF, seed: 5 });
}
// a gauntlet: closed on the grip (the weapon's frame W at s along it), a fist, or open with its claws spread
// a gauntlet: closed on the grip (the weapon's frame W at s along it), a fist, or open with its claws spread
function hand(L, el, q, far, W, s, shape) {
  const b = SH(far), Rg = far ? PL : PLN;
  if (W) {
    const side = W.st(el[0], el[1])[1] >= 0 ? 1 : -1;
    sculpt(L, W.pts([[s - 4.8, side * 3.6], [s + 4.4, side * 3.8], [s + 5.4, side * 8.8], [s - 5.4, side * 9]]), Rg, pl(1.2, 0.5 - b * 0.16));   // the cuff
    const fm = sculpt(L, W.pts([[s - 4.2, side * 0.4], [s + 4.2, side * 0.4], [s + 3.8, -side * 4], [s - 3.8, -side * 4.2]]), Rg, pl(0.8, 0.6 - b * 0.16));   // the fingers round the grip
    for (const d of [-1.5, 1.4]) line(L, W.at(s + d, side * 0.2), W.at(s + d, -side * 3.8), INKP, fm);
    dome(L, W.pts([[s - 4.4, side * 0.2], [s + 4.6, side * 0.2], [s + 5, side * 2.8], [s + 3.6, side * 5.4], [s - 3.6, side * 5.4], [s - 5, side * 2.8]]), W.at(s + 0.6, side * 2.2), W.u, W.n, 5.6, 4, Rg, { sh: b });   // the knuckle plate
    dome(L, W.pts([[s + 2.8, side * 2.4], [s + 6.8, side * 1.2], [s + 6.8, -side * 1.6], [s + 4, -side * 1.8]]), W.at(s + 4.8, 0), W.u, W.n, 2.8, 2.8, Rg, { sh: b, spec: false });   // the thumb
    if (!far) rivets(L, [W.at(s - 0.6, side * 2.2)], GD);
    return;
  }
  const J = joint(q, angOf(el, q), 6);
  sculpt(L, J.pts([[-4, -4.4], [0, -5], [0, 5], [-4, 4.6]]), Rg, pl(1.2, 0.5 - b * 0.16));   // the cuff
  if (shape === 'fist') { dome(L, J.pts([[-1, -4.2], [5, -4.6], [8.6, -2.6], [9, 2], [6.4, 4.4], [-1, 4.2]]), J.at(3.6, -0.6), J.u, J.n, 6, 4.6, Rg, { sh: b }); for (const t of [-1.4, 1.4]) line(L, J.at(5, t), J.at(8.6, t), INKP); return; }
  // open: the back of the hand, four fingers fanned with dark between them and hooked into claws, the thumb apart
  dome(L, J.pts([[-1, -4.4], [5, -5], [7, -3.4], [7, 3.8], [5, 4.8], [-1, 4.4]]), J.at(3, -0.4), J.u, J.n, 5, 4.8, Rg, { sh: b });
  const fan = shape === 'claw' ? [[-44, 10], [-17, 12], [10, 11.4], [36, 9]] : [[-30, 10], [-10, 12], [9, 11.4], [28, 9.4]];
  fan.forEach(([da, l], i) => { const Jf = joint(J.at(6.4, -4.4 + i * 2.9), J.a + da, 6), hk = shape === 'claw' ? 2.6 : 1.2;
    sculpt(L, Jf.pts([[0, -1.2], [l * 0.55, -1.1], [l, hk - 0.4], [l + 0.8, hk + 0.8], [l * 0.55, 1.1], [0, 1.2]]), Rg, pl(0.7, (i < 2 ? 0.74 : 0.56) - b * 0.16));
    line(L, Jf.at(1, 1.4), Jf.at(l * 0.5, 1.4), INKP); });
  { const Jt = joint(J.at(2.4, 4.2), J.a + 70, 6); sculpt(L, Jt.pts([[0, -1.5], [5, -1.2], [8, 0.8], [5, 1.4], [0, 1.5]]), Rg, pl(0.8, 0.5 - b * 0.16)); }
}
function arm(L, a, far, cr, W, s, shape) {
  const b = SH(far), Rg = far ? PL : PLN, Ju = joint(a.sh, angOf(a.sh, a.el)), Jf = joint(a.el, angOf(a.el, a.hand)), UA = len(sub(a.el, a.sh)), FA = len(sub(a.hand, a.el));
  const mu = plate(L, Ju.pts(lathe([[1, 6.2], [UA * 0.5, 6.6], [UA + 1, 5.4]])), PL, { sh: b, back: 0.36, top: 0, spec: false });   // the rerebrace
  engrave(L, [Ju.at(UA * 0.62, -7), Ju.at(UA * 0.62 + 1, 7)], PL, mu, { dark: 0, light: 4 - b });
  const mf = plate(L, Jf.pts(lathe([[0, 5], [7, 6], [FA - 7, 4.4], [FA - 2.6, 6], [FA + 0.6, 6.2]])), Rg, { sh: b, back: 0.3, top: 1, spec: far ? false : [0.6, 0.3] });   // the vambrace: its upper plane lit
  trim(L, mf, GD, { w: 1.2, base: far ? 0.3 : 0.5, only: (x, y) => Jf.st(x, y)[0] > FA - 1.8 });
  if (!far) { const ft = Jf.n[1] < 0 ? 1 : -1; line(L, Jf.at(3, ft * 2.6), Jf.at(FA - 7, ft * 2), HI, mf); }
  // the couter: a cop with a hooked spike behind the elbow
  const e = a.el; sculpt(L, Ju.pts([[UA - 4, 3.6], [UA + 2, 12], [UA + 4.6, 10], [UA + 5, 3]]), Rg, pl(1.2, far ? 0.3 : 0.56, { spec: !far }));
  dome(L, (M) => M.ellipse(e[0], e[1], 5.4, 5.2, ON), e, [1, 0], [0, 1], 5.6, 5.4, Rg, { sh: b });
  hand(L, a.el, a.hand, far, W, s, shape);
  if (cr && !far) crack(L, Jf.at(2, -3), Jf.a, 14 * cr, PL, mf, { glow: VF, seed: 11 });
}
// the pauldron: a crown shell over three lapped lames with a gilt rim, and two hooked spikes standing off the crown
const CAP = [[3.6, 12.4], [1, 12.8], [-2, 12.2], [-4.8, 10.8], [-6.6, 9], [-7.8, 6.8], [-8.4, 4], [-8.6, 0]];
const rimAt = (n) => 6 - 2.8 * (n / 12.4) ** 2;
function pauldron(L, a, far, down, grow = 0) {
  const b = SH(far), Rg = far ? PL : PLN, aa = angOf(a.sh, a.el), d = ((aa - down + 540) % 360) - 180, up = clamp((Math.abs(d) - 40) / 70), f = (1 - 0.24 * up) * 1.14;
  const J = joint(a.sh, down + d * (0.45 + 0.2 * up), 6), Q = (q) => J.at(q[0] * f, q[1] * f), arc = (s0, w, k = 7) => Array.from({ length: k }, (_, i) => { const n = -w + (2 * w * i) / (k - 1); return [s0 - 2.6 * (n / w) ** 2, n]; });
  for (const k of [2, 1, 0]) {
    const w = 10.8 - 1.5 * k, s0 = 6 + 3.4 * k + 1.2, top = arc(s0, w), bot = arc(s0 + 3.6, w * 0.92).reverse();
    const m = sculpt(L, [...top, ...bot].map(Q), PL, pl(1.2, (k === 0 ? 0.56 : 0.44) - b * 0.16));
    line(L, Q([s0 + 3.2, -w * 0.8]), Q([s0 + 3.4, w * 0.8]), INKP, m);
  }
  // the spikes: hooked horns of plate off the crown, the rear one longer (they grow as the glass takes him)
  for (const [n0, l0, hook] of [[4.6, 17, 8], [-3.4, 11, 6]]) { const l = l0 * (1 + grow);
    const m = sculpt(L, [[-4, n0 - 3.2], [-6 - l * 0.5, n0 - 1.6 + hook * 0.2], [-6 - l, n0 + hook], [-5 - l * 0.5, n0 + 2.2 + hook * 0.2], [-4, n0 + 3.2]].map(Q), grow ? OBS.slice(1) : Rg, pl(1.4, far ? 0.5 : 0.8, { spec: !far }));
    if (!grow) trim(L, m, GD, { w: 1, base: far ? 0.3 : 0.5, only: (x, y) => J.st(x, y)[0] / f > -8 });
  }
  const shell = [...CAP, ...CAP.slice(0, -1).reverse().map(([s1, n]) => [s1, -n])].reverse(), rm = Array.from({ length: 9 }, (_, i) => { const n = -12.4 + 3.1 * i; return [rimAt(n), n]; });
  const cap = plate(L, [...shell, ...rm.slice(1, -1).reverse()].map(Q), Rg, { sh: b, back: 0.3, top: 2, spec: far ? false : [0.66, 0.3] });
  trim(L, cap, GD, { w: 2 * f, base: far ? 0.34 : 0.56, only: (x, y) => { const [s1, n] = J.st(x, y); return s1 / f > rimAt(n / f) - 2.4; } });
  engrave(L, [Q([-6.4, -4]), Q([-2, -6.4]), Q([2.4, -5])], Rg, cap, { dark: 1, light: 5 - b });
  engrave(L, [Q([-1, -11]), Q([1.6, -4]), Q([1, 5]), Q([-1.4, 11])], Rg, cap, { dark: 1, lip: false });   // the seam where the shell's two plates meet
  if (!far) rivets(L, [Q([-2.6, 7]), Q([-1, -8.6])], GD, cap);
}
// the cloak: from behind both shoulders down his back to the floor, a gilt border along its hem, its dark lining in the
// channels; its hem is where the pose leaves it (sway: how far it lags behind him, flare: how far it lifts and opens)
function cloak(L, g, p, floor) {
  const sw = p.sway || 0, fl = p.flare || 0, hip = g.hip, hy = Math.min(floor - 1, floor - 1 - Math.abs(sw) * 0.7 - fl * 1.1);
  const top = [g.at(D.T + 1, -23), g.at(D.T + 3, -14), g.at(D.T + 2, -4)];
  const mid = [[hip[0] - 33 - sw * 1.5 - fl * 0.5, hip[1] + 2 - fl * 0.2], [hip[0] - 20 - sw * 1.1 - fl * 0.2, hip[1] + 5], [hip[0] - 8 - sw * 0.6, hip[1] + 3]];
  const hem = [[hip[0] - 46 - sw * 3.2 - fl * 1.2, hy - 3], [hip[0] - 25 - sw * 2.2 - fl * 0.5, hy], [hip[0] - 5 - sw * 1.2, hy - 1 + Math.min(0, fl * 0.2)]];
  // the folds are gathered under the collar and open as they fall, each on its own S (where it starts, where it crosses the hips, where it ends), no two as wide
  cloth(L, top, mid, hem, CLK, [{ u: [0.3, 0.06, 0.1], w: 0.09 }, { u: [0.42, 0.3, 0.19], w: 0.24 }, { u: [0.54, 0.45, 0.52], w: 0.08 }, { u: [0.63, 0.72, 0.6], w: 0.27 }, { u: [0.74, 0.94, 0.84], w: 0.12 }], { base: 0.44, notch: 3.4, lining: CLK.slice(0, 3), trim: GD.slice(1, 6), trimW: 3 });
}
// the standing collar behind his neck: two points of the cloak's cloth wired up to the level of the ears, gilt edged
function collar(L, g) {
  const J = joint(g.at(D.T - 2, -6), 180 - 0 + angOf(g.mid, g.neck) - 180, 3);   // along the upper spine
  const m = sculpt(L, J.pts([[-2, -9], [9, -12], [19, -15], [14, -8], [12, -2], [5, 3], [-2, 4]]), CLK, { bevel: 2, base: 0.34, contrast: 0.4 });
  trim(L, m, GD, { w: 1.4, base: 0.5, only: (x, y) => { const [s, t] = J.st(x, y); return t < -6.4 + (s > 12 ? (s - 12) * 0.9 : 0) - 0 && s > 2; } });
}
// his hair down his back: a fall of silver locks from the nape over the cloak, combed in strands that lag with him
function hair(L, hq, a, g, p) {
  const hs = (p.hair ?? (p.sway || 0)), J = joint(hq, 180 - clamp(180 - a, -24, 24), 1), top = [J.at(9, -10.5), J.at(1, -7)], n0 = g.at(D.T - 8, -12);
  const mid = [[n0[0] - 6 - hs * 0.8, n0[1] + 1], [n0[0] + 3 - hs * 0.5, n0[1] + 3]], hem = [[n0[0] - 8 - hs * 2.4, n0[1] + 20 - Math.abs(hs) * 0.5], [n0[0] - 3 - hs * 1.5, n0[1] + 27 - Math.abs(hs) * 0.5]];
  cloth(L, top, mid, hem, HAIR, [{ u: [0.1, 0.08, 0.06], w: 0.12 }, { u: [0.34, 0.3, 0.26], w: 0.16 }, { u: [0.62, 0.6, 0.52], w: 0.13 }, { u: [0.88, 0.9, 0.82], w: 0.17 }], { base: 0.46, notch: 9, lining: HAIR.slice(0, 2) });
}
// a horn in the head's frame: swept back from the temple, then up; ridged closer at the root than at the point
function horn(L, J, far) {
  const cl = far ? [[15, 3], [18, -2], [24, -6], [31, -7.5], [37, -5]] : [[14, -4], [17, -11], [22, -17], [29, -20.5], [37, -19.5], [43, -15], [46, -10]], hw = far ? [2.8, 2.6, 2.1, 1.4, 0.5] : [3.4, 3.4, 3, 2.5, 1.9, 1.2, 0.5];
  const P = cl.map((q) => J.at(q[0], q[1])), left = [], right = [];
  P.forEach((q, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], d = sub(b, a), l = len(d) || 1, n = [-d[1] / l, d[0] / l]; left.push(add(q, n, hw[i])); right.push(add(q, n, -hw[i])); });
  const m = sculpt(L, [...left, ...right.reverse()], OBS, { bevel: 1.8, base: far ? 0.36 : 0.56, contrast: 0.6, spec: !far, specAt: 0.86 });
  // the growth rings: notches cut in from the outer curve, wider apart toward the point, a lit lip above each
  let k = 0, next = 3; for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1], l = len(sub(b, a)), d = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n = [-d[1], d[0]];
    for (; next < l; next += 3.4 + k * 0.9, k++) { const c = add(a, d, next), w = lerp(hw[i], hw[i + 1], next / l); line(L, add(c, n, w), add(c, n, w * 0.1), OBS[0], m); if (!far) line(L, add(add(c, n, w), d, 1), add(add(c, n, w * 0.4), d, 1), OBS[6], m); } next -= l; }
}
// the head, pixelled by hand in profile toward +X, upright and bowed. Digits are his skin; a-e the silver hair; p-u the
// gilt crown; K the black of brow and mouth; V v the eye (its flame, its coal)
const HEADS = [
  { tilt: 0, piv: [13, 20], rows: [
    '................s.....',
    '........s...s..sts....',
    '.......sts.sts.stts...',
    '....cdestseetsedttsc..',
    '...cderssssssssssss4..',
    '..bdeqrrrrrrrrrrrrq45.',
    '..bdeeddccb34455555...',
    '.bcdeddcb4.23445555...',
    '.bcdddcb44.2344KKKKK..',
    '.bcddcb244.2334KvVV5..',
    '.bcddcb24412334224455.',
    '.abcdcb1241233445545..',
    '.abcccb.121233444555..',
    '..abccb..1223344K4....',
    '..abbcb..122334444....',
    '..aabbb...1223KKKK....',
    '...abbb...11233445....',
    '...aabb....1122344....',
    '....abb....0112234....',
    '....aab...00112.......',
    '.....ab...0011........',
    '..........0011........'] },
];
function head(L, q, a, p) {
  const Hd = HEADS[0], x0 = Math.round(q[0]) - Hd.piv[0], y0 = Math.round(q[1]) - Hd.piv[1], hot = p.eyes === 'hot', dead = p.eyes === 'out';
  const tilt = clamp(180 - a, -24, 24), sh = Math.tan((tilt * Math.PI) / 180);   // bowed or thrown back: each row is carried along by whole pixels, the further from the neck the further
  Hd.rows.forEach((r, y) => { const dx = Math.round((Hd.piv[1] - y) * sh); [...r].forEach((ch, x) => { let c = null;
    if (ch >= '0' && ch <= '5') c = SKIN[+ch]; else if (ch >= 'a' && ch <= 'e') c = HAIR[ch.charCodeAt(0) - 97]; else if (ch >= 'p' && ch <= 'u') c = GD[ch.charCodeAt(0) - 112];
    else if (ch === 'K') c = ARM[0]; else if (ch === 'V') c = dead ? SKIN[1] : VF[hot ? 5 : 4]; else if (ch === 'v') c = dead ? SKIN[2] : VF[hot ? 4 : 2];
    if (c) L.px(x0 + x + dx, y0 + y, c); }); });
}
// the sigil on his tabard, the device over his throne (a trident in a ring), in gilt
const SIGIL = (() => { const g = ['.3.3.3.', '.3.3.3.', '.34343.', '..454..', '.34443.', '...4...', '..343..'], im = new Img(7, 7); g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') im.px(x, y, GD[+ch]); })); return im; })();
// the tabard in front, from the belt to the shin, kinked over the forward knee; the tail of it behind the legs
function tabard(L, g, p) {
  const sw = p.sway || 0, kn = g.legN.knee, kf = g.legF.knee, fwd = kn[0] >= kf[0] ? kn : kf, tx = g.at(3, 7), ky = fwd[1] - 2, kx = fwd[0] - 3, ty = Math.max(ky + 22, tx[1] + 40), pull = clamp((kx - tx[0]) * 0.4, -5, 8);
  const T0 = [[tx[0] - 8, tx[1]], [tx[0] + 7, tx[1]]], TM = [[tx[0] - 8 + pull, ky], [tx[0] + 7 + pull, ky - 1]], T1 = [[tx[0] - 9 - sw * 1.8 + pull * 0.4, ty], [tx[0] + 6 - sw * 1.8 + pull * 0.4, ty - 2]];
  const m = cloth(L, T0, TM, T1, CLK, [{ u: [0.24, 0.3, 0.22], w: 0.24 }, { u: [0.74, 0.7, 0.78], w: 0.22 }], { base: 0.6, notch: 4, trim: GD.slice(1, 6), trimW: 2, knee: [kx + 2, ky, 7] });
  const c = [Math.round(lerp(T0[0][0], TM[1][0], 0.5)) - 3 + Math.round(pull * 0.3), Math.round(lerp(tx[1], ky, 0.62)) - 3];
  inlay(L, m, (t) => t.blit(SIGIL, c[0], c[1]));
}
function tail(L, g, p) {
  const sw = p.sway || 0, top = [g.at(4, -12), g.at(4, 2)], lo = Math.max(g.legN.ankle[1], g.legF.ankle[1]) - 22, bx = Math.min(g.legN.ankle[0], g.legF.ankle[0]);
  const hem = [[bx - 7 - sw * 1.5, lo - 2], [Math.max(bx + 13, g.hip[0] + 2) - sw, lo + 1]], mid = [[lerp(top[0][0], hem[0][0], 0.5), lerp(top[0][1], hem[0][1], 0.5)], [lerp(top[1][0], hem[1][0], 0.5), lerp(top[1][1], hem[1][1], 0.5)]];
  cloth(L, top, mid, hem, CLK, [{ u: [0.22, 0.18, 0.2], w: 0.26 }, { u: [0.74, 0.68, 0.72], w: 0.28 }], { base: 0.36, notch: 3, lining: CLK.slice(0, 3), trim: GD.slice(1, 5), trimW: 2 });
}
// the trunk: tassets over the hips, the cuirass with its keel and the heart-stone, the belt, the gorget
function torso(L, g, p, cr) {
  const at = g.at, hot = p.heart || 0, split = p.split || 0;
  // the fauld and tassets: three lames, the lowest cut to a point over each thigh
  const fa = sculpt(L, [at(-9, -9), at(-3, -12.6), at(11, -11.6), at(11, 11.8), at(-3, 12.6), at(-10, 9), at(-4, 3), at(-5, -2)], PL, pl(2.4, 0.34));
  for (const u of [1, 5.6]) engrave(L, [at(u, -13), at(u, 13)], PL, fa, { dark: 0, light: 4 });
  trim(L, fa, GD, { w: 1.4, base: 0.46, only: (x, y) => { const d = sub([x, y], at(-3, 0)); return d[0] * g.u1[0] + d[1] * g.u1[1] < -1.2; } });
  // the cuirass: narrow at the waist, the breast lifted and forward, cut high at the arm; lit as plate
  const ch = plate(L, [at(10, -10.6), at(10, 11), at(15, 12.6), at(22, 15.4), at(30, 18.2), at(37, 17.6), at(41, 13.4), at(43.6, 7), at(43.6, -6), at(40, -12.6), at(30, -14), at(18, -11.4)], PL, { back: 0.36, top: 2, spec: [0.74, 0.22] });
  { const rp = [at(11.4, 10.4), at(17, 12.4), at(24, 15), at(31, 17.2), at(38, 15.8), at(42.2, 10.4)];   // the keel: its lit crest, its shaded flank
    for (let i = 0; i + 1 < rp.length; i++) { const A = rp[i], B = rp[i + 1], n = Math.ceil(Math.max(Math.abs(B[0] - A[0]), Math.abs(B[1] - A[1]))); for (let k = 0; k <= n; k++) { const x = Math.round(lerp(A[0], B[0], k / n)), y = Math.round(lerp(A[1], B[1], k / n)); if (ch.a(x, y)) L.px(x, y, HI); if (ch.a(x - 1, y) && L.get(x - 1, y) !== HI) L.px(x - 1, y, PL[2]); } } }
  engrave(L, [at(11.6, -10), at(16, -1), at(20, 8), at(23.4, 13.6)], PL, ch, { dark: 0, light: 4 });   // the plackart's edge
  engrave(L, [at(33, -12), at(36, -3), at(35, 6), at(37, 14)], PL, ch, { dark: 1, lip: false });        // the line under the breast
  trim(L, ch, GD, { w: 1.5, base: 0.5, only: (x, y) => { const d = sub([x, y], at(40.4, 0)); return d[0] * g.u2[0] + d[1] * g.u2[1] > 0.4; } });   // the gilt neckline
  // chased work on the breast: two gilt tendrils curling from the stone
  for (const sgn of [1, -1]) engrave(L, [at(HEART[0], HEART[1]), at(HEART[0] + 3 + sgn, HEART[1] - sgn * 4), at(HEART[0] + 0.6 + sgn * 4, HEART[1] - 2 - sgn * 6.4), at(HEART[0] - 3.4 + sgn * 4.6, HEART[1] - 1 - sgn * 5)], GD, ch, { dark: 3, lip: false });
  // the heart-stone: a gilt bezel, the stone in it burning
  { const c = at(HEART[0], HEART[1]), q = R(c); dome(L, (M) => M.ellipse(c[0], c[1], 4.6, 4.6, ON), c, [1, 0], [0, 1], 4.8, 4.8, GD, {});
    const Rg = hot > 1 ? [VF[3], VF[4], VF[5], VF[5]] : hot ? [VF[2], VF[3], VF[4], VF[5]] : [VF[1], VF[2], VF[3], VF[4]];
    L.rect(q[0] - 2, q[1] - 2, 4, 4, Rg[1]); L.rect(q[0] - 2, q[1] + 1, 4, 1, Rg[0]); L.rect(q[0] - 1, q[1] - 2, 3, 2, Rg[2]); L.px(q[0], q[1] - 2, Rg[3]); L.px(q[0] + 1, q[1] - 1, Rg[3]); }
  // the belt: gilt plaques on a strap, a buckle with a stone
  sculpt(L, [at(8, -11), at(8, 11.6), at(11.6, 11.6), at(11.6, -11)], GD, { bevel: 1.2, base: 0.3, contrast: 0.36 });
  for (const v of [-7, 0, 6]) { const q = R(at(9.8, v)); L.rect(q[0] - 1, q[1] - 2, 3, 4, GD[3]); L.rect(q[0] - 1, q[1] - 2, 2, 1, GD[5]); L.px(q[0] + 1, q[1] + 1, GD[1]); }
  { const q = R(at(9.8, 10.2)); L.rect(q[0] - 2, q[1] - 3, 5, 6, GD[1]); L.rect(q[0] - 1, q[1] - 2, 3, 4, GD[4]); L.rect(q[0], q[1] - 1, 1, 2, VF[3]); }
  // the gorget: two lames round the throat
  for (const [u, w] of [[42.6, 9], [45.6, 7]]) { const q = at(u, 1.5); dome(L, (M) => M.ellipse(q[0], q[1], w, 3.4, ON), q, [1, 0], [0, 1], w + 0.4, 3.8, PL, {}); }
  if (cr) { crack(L, at(HEART[0], HEART[1]), 200, 34 * cr, PL, ch, { glow: VF, seed: 2 }); crack(L, at(HEART[0], HEART[1]), 60, 22 * cr, PL, ch, { glow: VF, seed: 7 }); crack(L, at(HEART[0] - 1, HEART[1] - 2), 310, 20 * cr, PL, ch, { glow: VF, seed: 4 }); crack(L, at(4, 6), 170, 12 * cr, PL, fa, { glow: VF, seed: 9 }); }
  // the heart-stone splitting the cuirass: a fissure opened up and down the breast from the bezel, white inside, its lips thrown back
  if (split > 0) { const up = 16 * split, dn = 20 * split, w = 1 + 2.6 * split, q = [[HEART[0] + up, HEART[1] - 3 * split], [HEART[0] + up * 0.5, HEART[1] - w], [HEART[0], HEART[1] - w - 1], [HEART[0] - dn * 0.6, HEART[1] - w * 0.8 - 2 * split], [HEART[0] - dn, HEART[1] - 5 * split], [HEART[0] - dn * 0.5, HEART[1] + w * 0.4], [HEART[0], HEART[1] + w + 1], [HEART[0] + up * 0.6, HEART[1] + w * 0.6]].map(([u, v]) => at(u, v));
    const m = new Img(L.w, L.h); m.poly(q, ON); const b = m.bounds(); if (b) for (let y = b.y - 1; y <= b.y + b.h; y++) for (let x = b.x - 1; x <= b.x + b.w; x++) { if (m.a(x, y)) L.px(x, y, m.a(x - 1, y) && m.a(x + 1, y) && m.a(x, y - 1) && m.a(x, y + 1) ? VF[5] : VF[4]); else if (L.a(x, y) && (m.a(x + 1, y) || m.a(x - 1, y) || m.a(x, y - 1))) L.px(x, y, VF[2]); else if (L.a(x, y) && m.a(x, y + 1)) L.px(x, y, INKP); } }
}
// the sword. s runs from the pommel end of the grip toward the point. fire: 0 the edge is out .. 2 it burns; fl: which
// way its tongues lean this frame
export function sword(L, sw, o = {}) {
  const J = joint(sw.b, sw.a, 2), G0 = D.GRIP, BL = D.BLADE, fire = o.fire ?? 2, es = (J.n[1] < 0 ? 1 : -1) * (o.edge ?? 1);   // the burning edge: the upper one when the blade lies level
  grip(L, J, 0, G0, 2.2, [ARM[1], ARM[2], ARM[4], ARM[5]], { wire: GD, pitch: 3 });
  const bm = blade(L, J, G0 + 3, G0 + BL, 4.6, OBS, { fuller: true, fullerW: 1, fullerI: 0, tip: 26, taper: 0.7, point: 0.86 });
  sculpt(L, J.pts([[G0 + 1, -3.4], [G0 + 9, -4], [G0 + 9, 4], [G0 + 1, 3.4]]), OBS, { bevel: 1.2, base: 0.56, contrast: 0.5, spec: true });   // the ricasso
  // the cross: quillons that hook toward the point and end in claws, a block with a stone where they meet
  sculpt(L, J.pts([[G0 - 0.6, -9], [G0 + 1.4, -12.6], [G0 + 5.6, -14], [G0 + 4, -11.4], [G0 + 2.6, -8.6], [G0 + 2.4, -2.6], [G0 + 2.4, 2.6], [G0 + 2.6, 8.6], [G0 + 4, 11.4], [G0 + 5.6, 14], [G0 + 1.4, 12.6], [G0 - 0.6, 9], [G0 - 1.2, 2.6], [G0 - 1.2, -2.6]]), GD, { bevel: 1.2, base: 0.5, contrast: 0.46, spec: true });
  { const c = R(J.at(G0 + 0.8, 0)); dome(L, (M) => { for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) if (Math.abs(i) + Math.abs(j) <= 3) M.px(c[0] + i, c[1] + j, ON); }, [c[0] + 0.5, c[1] + 0.5], [1, 0], [0, 1], 3.6, 3.6, GD, {});
    L.rect(c[0] - 1, c[1] - 1, 3, 3, VF[2]); L.px(c[0], c[1] - 1, VF[4]); L.px(c[0] + 1, c[1], VF[3]); L.px(c[0] + 1, c[1] - 1, VF[5]); L.px(c[0] - 1, c[1] + 1, VF[1]); }
  { const c = J.at(-3.4, 0); dome(L, (M) => M.ellipse(c[0], c[1], 3.4, 3.4, ON), c, [1, 0], [0, 1], 3.6, 3.6, GD, {}); const q = R(c); L.rect(q[0] - 1, q[1] - 1, 2, 2, VF[3]); L.px(q[0], q[1] - 1, VF[5]); }
  const s0 = G0 + 12, s1 = G0 + BL - 2, hwAt = (s) => (s > G0 + BL - 26 ? 4.6 * 0.7 * ((G0 + BL - s) / 26) ** 0.86 : lerp(4.6, 4.6 * 0.7, (s - G0 - 3) / (BL - 29)));
  const edge = (side, c0, c1, a, b2) => { for (let s = a; s <= b2; s += 0.5) { const h = hwAt(s), q = J.at(s, side * h), q2 = J.at(s, side * (h - 1.2)); if (bm.a(Math.round(q[0]), Math.round(q[1])) || bm.a(Math.round(q2[0]), Math.round(q2[1]))) { L.px(Math.round(q[0]), Math.round(q[1]), typeof c0 === 'function' ? c0(s) : c0); if (c1) L.px(Math.round(q2[0]), Math.round(q2[1]), c1); } } };
  // the back edge: one clean cold glint along the glass
  edge(-es, HI, null, G0 + 24, G0 + BL - 34); edge(-es, OBS[6], null, G0 + 12, G0 + 23);
  // the fore-edge alight: a clean line of fire along it, white toward the point, and a few flames standing off it,
  // unlike and thickest at the point, never twice the same
  if (fire > 0) {
    edge(es, (s) => VF[fire > 1 ? (s > s1 - 34 ? 5 : 4) : 3], VF[fire > 1 ? 3 : 2], s0, s1);
    if (fire > 1) {   // tongues, not teeth: each blown back along the blade toward the hilt, no two of a height, a hot core in the big ones, a lick torn off
      const fl = o.fl || 0, tongues = [[s1 - 5 - (fl % 3) * 2, 13 + (fl % 3) * 2, 8], [s1 - 20 - ((fl * 5) % 6), 6 + ((fl * 2) % 4), 6], [s1 - 41 - ((fl * 3) % 9), 10 - (fl % 4), 7], fl % 2 ? [s1 - 64 - (fl % 5) * 3, 5, 5] : [s1 - 29 - (fl % 4), 4, 4]];
      tongues.forEach(([s, l, w], i) => { const h = hwAt(s) - 0.4, k = 0.9 + ((fl + i) % 3) * 0.25, T = (u, v) => [s + u, es * (h + v)];
        L.poly(J.pts([T(-w * 0.6, 0), T(w * 0.5, 0), T(w * 0.2 - l * k * 0.35, l * 0.5), T(-l * k, l), T(-w * 0.5 - l * k * 0.55, l * 0.55)]), VF[3]);
        L.poly(J.pts([T(-w * 0.35, 0), T(w * 0.3, 0), T(-l * k * 0.4, l * 0.5), T(-l * k * 0.75, l * 0.78), T(-w * 0.3 - l * k * 0.3, l * 0.35)]), VF[4]);
        if (l > 6) L.poly(J.pts([T(-w * 0.22, 0), T(w * 0.18, 0), T(-l * k * 0.3, l * 0.44), T(-w * 0.22 - l * k * 0.16, l * 0.22)]), VF[5]);
        if (i === 0 || i === 2) L.poly(J.pts([T(-w * 0.36, -0.6), T(w * 0.3, -0.6), T(w * 0.12 - 1.2, 3.6), T(-w * 0.34 - 1.6, 3.6)]), VF[5]);   // the root of the big ones: three or four px of white heat
        if (i === 0 || (i === 2 && fl % 2)) { const a = -l * k - 3 - (fl % 2) * 2, b = l + 1 + (fl % 3); L.poly(J.pts([T(a, b), T(a - 4, b + 2), T(a - 1.5, b + 3.4), T(a + 1, b + 1.6)]), VF[3]); const c = J.at(s + a - 1.4, es * (h + b + 1.8)); L.px(Math.round(c[0]), Math.round(c[1]), VF[4]); } }); }
  }
  return J;
}
// where the planted blade bites the flags: the stone cracked and heaved up in a lip either side, so the point is IN it
function lip(L, sw, y0) {
  const J = joint(sw.b, sw.a, 2), u = J.u; if (u[1] <= 0.2) return; const s = (y0 - J.o[1]) / u[1], c = J.at(s, 0), x = Math.round(c[0]), hw = Math.ceil(4.6 / Math.max(0.3, u[1]) * 0.5 + 1), ST = E.marble;
  for (const side of [-1, 1]) { const w = side > 0 ? 7 : 5, h = side > 0 ? 4 : 3;
    for (let i = 0; i < w; i++) { const hh = Math.round(h * (1 - (i / w) ** 1.4)); for (let j = 0; j < hh; j++) L.px(x + side * (hw + i), y0 - 1 - j, j === hh - 1 ? ST[4] : side * LIGHT[0] > 0 ? ST[3] : ST[1]); }
    L.rect(x + side * (hw + w + 3) - (side < 0 ? 1 : 0), y0 - 2, 2, 2, ST[3]); L.px(x + side * (hw + w + 3), y0 - 2, ST[5]); }
  L.hline(x - hw + 1, x + hw - 1, y0, ARM[0]);
}

// ---------------------------------------------------------------- the cloak drawn round him, and what is left of it
// wrap k (0..1): the far arm sweeps the cloak's edge across him from the near shoulder until it shuts over the sword hand
function wrapFront(L, g, k, floor) {
  const hip = g.hip, x1 = lerp(-8, 24, k), top = [g.at(D.T + 1, -16), g.at(D.T + 2, -6), g.at(D.T - 3 - 8 * k, lerp(-2, 11, k))];
  const mid = [[hip[0] - 27, hip[1] + 3], [hip[0] - 12, hip[1] + 5], [hip[0] + x1 * 0.8, hip[1] + 4 - 3 * k]], hem = [[hip[0] - 38, floor - 3], [hip[0] - 14, floor - 1], [hip[0] + x1, floor - 2]];
  // drawn across him from the far shoulder: the folds run from that shoulder and fan to the hem, the edge he holds a gilt line down his front
  cloth(L, top, mid, hem, CLK, [{ u: [0.5, 0.1, 0.06], w: 0.1 }, { u: [0.62, 0.36, 0.26], w: 0.2 }, { u: [0.74, 0.62, 0.5], w: 0.11 }, { u: [0.86, 0.84, 0.74], w: 0.22 }, { u: [0.97, 0.97, 0.94], w: 0.07 }], { base: 0.5, notch: 3, lining: CLK.slice(0, 3), trim: GD.slice(1, 6), trimW: 3 });
}
// the rift: what stands where he stood (k = 0: the shut cloak, its head already sunk in it; 1: a twisting spindle with
// the fire showing through its seams; 2: a last shred and its sparks), drawn alone
export function drawRift(k) {
  const Fr = new Frame(160, 200, 80, 180), fy = Fr.oy, W = [44, 22, 9][k], H = [128, 104, 62][k], y0 = fy - H, tw = [0, 9, 5][k];
  Fr.part((L) => {
    const top = [[80 - W * 0.22 + tw, y0], [80 + tw, y0 - 5], [80 + W * 0.2 + tw, y0 + 1]], mid = [[80 - W * 0.55 - tw * 0.4, fy - H * 0.45], [80, fy - H * 0.42], [80 + W * 0.5 - tw * 0.4, fy - H * 0.46]], hem = [[80 - W * 0.62, fy - 2 - k * 5], [80 - 2, fy - k * 9], [80 + W * 0.5, fy - 1 - k * 4]];
    cloth(L, top, mid, hem, CLK, [{ u: [0.14, 0.3, 0.1], w: 0.16 }, { u: [0.48, 0.66, 0.42], w: 0.2 }, { u: [0.84, 0.94, 0.8], w: 0.16 }], { base: 0.5 - k * 0.08, notch: 3 + k * 3, lining: k ? VF.slice(1, 5) : CLK.slice(0, 3), trim: k < 2 ? GD.slice(1, 6) : null, trimW: 2 });
  });
  if (k) Fr.part((L) => { for (const [dx, dy, n] of (k === 1 ? [[-16, -70, 4], [15, -96, 5], [-9, -118, 3], [19, -40, 4]] : [[-13, -52, 4], [11, -74, 5], [-4, -92, 3], [16, -28, 3], [-18, -20, 4]])) { const x = 80 + dx, y = fy + dy; L.poly([[x, y + n], [x + 1.6, y], [x + 3.2, y + n], [x + 1.6, y + n + 2]], VF[3]); L.px(x + 1, y + 1, VF[5]); L.px(x + 1, y + 2, VF[4]); L.px(x + 2, y + 2, VF[4]); } });
  rim(Fr.img, { up: 1, keep: (c) => VF.includes(c) }); Fr.finish();
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: { tip: [0, -H], guard: [0, -60], hand: [0, -60], far: [0, -60], head: [0, -H], hip: [0, -60], heart: [0, -70] } };
}

// ---------------------------------------------------------------- what becomes of him
const lumOf = (c) => (c & 255) * 0.3 + ((c >> 8) & 255) * 0.59 + ((c >> 16) & 255) * 0.11;
// the glass taking him: everything below a climbing, toothed line is turned to black glass (his forms kept, their stuff
// changed, a sheen struck across them), a hot seam where it is still setting, crystals standing up off the line
function glassed(img, g, floor) {
  const H = 196, edge = (x) => floor - Math.round(g * H + (hash(x >> 2, 5, 1) - 0.5) * 12 + Math.sin(x * 0.21) * 5), src = Img.from(img);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = src.get(x, y); if (!(c >>> 24)) continue; const e = edge(x); if (y < e || VF.includes(c)) continue;
    let i = clamp(Math.round(lumOf(c) / 36), 0, 5); if (((x * 2 + y) % 31) < 2 && i < 5 && i > 0) i++;
    img.px(x, y, y - e < 2 && g < 1 ? VF[y - e < 1 ? 4 : 2] : OBS[i]); }
  if (g < 1) for (let x = 4; x < img.w - 4; x += 7) { const e = edge(x); if (!src.a(x, e + 2)) continue; const h = 4 + Math.round(hash(x, 3, 2) * 7), lean = Math.round((hash(x, 7, 2) - 0.5) * 6); img.poly([[x - 2, e + 1], [x + lean, e - h], [x + 3, e + 1]], OBS[4]); img.line(x - 1, e, x + lean, e - h, OBS[6]); }
}
// he goes to ash: from the crown down the figure lets go in flakes of a few pixels that drift and fall (a few of them
// still alight), and what has fallen lies in a low heap, lit along its top
function ashen(img, k, floor) {
  const out = new Img(img.w, img.h), b = img.bounds(); if (!b) return out; const H = b.h, mass = new Float32Array(img.w), ASH = [ARM[1], ARM[2], ARM[3], ARM[4], HAIR[1]];
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) { const c = img.get(x, y); if (!(c >>> 24)) continue;
    const h = (floor - y) / H, cxk = x >> 2, cyk = y >> 2, th = (1 - h) * 0.62 + hash(cxk, cyk, 7) * 0.38, d = k - th;
    if (d <= 0) { out.px(x, y, c); continue; }
    if (d < 0.14) { const t = d / 0.14, dx = Math.round((hash(cxk, cyk, 9) - 0.5) * 10 * t - 3 * t), dy = Math.round(t * t * 22 - t * 4);
      if ((x & 3) < 3 && (y & 3) < 2 + (cxk & 1)) out.px(x + dx, Math.min(floor, y + dy), hash(cxk, cyk, 11) < 0.12 ? VF[3] : ASH[clamp(Math.round(lumOf(c) / 60), 0, 4)]);
      continue; }
    mass[clamp(x + Math.round((hash(cxk, cyk, 13) - 0.5) * 16), 0, img.w - 1)] += 1;
  }
  const sm = new Float32Array(img.w); for (let x = 8; x < img.w - 8; x++) { let s = 0; for (let i = -8; i <= 8; i++) s += mass[x + i] * (9 - Math.abs(i)); sm[x] = s / 81; }
  for (let x = 0; x < img.w; x++) { const hh = Math.min(15, Math.round(Math.sqrt(sm[x]) * 2.3)); for (let j = 0; j < hh; j++) out.px(x, floor - j, j === hh - 1 ? ARM[5] : j > hh - 3 ? ARM[4] : hash(x >> 1, j >> 1, 3) < 0.2 ? HAIR[1] : ARM[2 + ((x >> 2) + j) % 2]); }
  return out;
}

// ---------------------------------------------------------------- the whole figure
const SM = [VF[1], VF[3], VF[4], VF[5]];   // his smear: the violet his edge burns with
export function drawLord(p) {
  if (p.rift != null) return drawRift(p.rift);
  const Fr = new Frame(460, 330, 210, 290), g0 = solve(p), T = (q) => Fr.P(q), sep = INKP, cr = p.crk || 0, floor = Fr.oy + (p.floor || 0);
  const TA = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) }), TL = (l) => ({ root: T(l.root), knee: T(l.knee), ankle: T(l.ankle), pitch: l.pitch });
  const g = { ...g0, hip: T(g0.hip), mid: T(g0.mid), at: (u, v) => T(g0.at(u, v)), legN: TL(g0.legN), legF: TL(g0.legF), armN: TA(g0.armN), armF: TA(g0.armF), neck: T(g0.neck), hq: T(g0.hq) };
  const swd = g0.sw && { b: T(g0.sw.b), a: g0.sw.a }, W = swd && joint(swd.b, swd.a, 2), so = { fire: p.fire ?? 2, fl: p.fl || 0, edge: p.edge };
  const down = angOf(g.neck, g.hip), Jh = joint(g.hq, 180 - clamp(180 - g0.headA, -24, 24), 1);
  if (p.smearB) Fr.part((L) => smear(L, p.smearB.map(T), p.smearW || 10, SM, { side: p.smearSide ?? 1 }));
  if (!p.noCloak) Fr.part((L) => cloak(L, g, p, floor), { sep });
  if (swd && p.swBack) Fr.part((L) => sword(L, swd, so), { sep: INK });
  Fr.part((L) => { arm(L, g.armF, true, cr, g0.onF ? W : null, g0.sw && g0.sw.hf, p.gF || 'open'); pauldron(L, g.armF, true, down, p.grow || 0); }, { sep });
  Fr.part((L) => tail(L, g, p), { sep });
  Fr.part((L) => leg(L, g.legF, true, cr), { sep });
  Fr.part((L) => leg(L, g.legN, false, cr), { sep, sepAll: true });
  Fr.part((L) => tabard(L, g, p), { sep });
  Fr.part((L) => { collar(L, g); horn(L, Jh, true); }, { sep });
  Fr.part((L) => hair(L, g.hq, g0.headA, g, p), { sep });
  Fr.part((L) => torso(L, g, p, cr), { sep, sepAll: true });
  const headPart = (L) => { const J = joint(T(add(g0.neck, g0.u2, -3)), g0.headA, 5); sculpt(L, J.pts(lathe([[0, 4.6], [9, 4]])), SKIN, { bevel: 2, base: 0.4, contrast: 0.4 }); head(L, g.hq, g0.headA, p); horn(L, Jh, false); };
  Fr.part(headPart, { sep, sepAll: true });
  if (swd && !p.swBack) Fr.part((L) => sword(L, swd, so), { sep: INK });
  Fr.part((L) => { arm(L, g.armN, false, cr, g0.onN ? W : null, g0.sw && g0.sw.hn, p.gN || 'open'); pauldron(L, g.armN, false, down, p.grow || 0); }, { sep, sepAll: true });
  if (p.wrap) Fr.part((L) => wrapFront(L, g, p.wrap, floor), { sep, sepAll: true });
  if (p.wrap || p.headFront) Fr.part(headPart, { sep: INK, sepAll: true });
  if (p.clip !== false) clipRow(Fr.img, floor + 1);
  if (p.bite && swd) { const L = Fr.layer(); lip(L, swd, floor); Fr.img.blit(L, 0, 0); }
  const keep = (c) => VF.includes(c) || c === GD[5];
  rim(Fr.img, { up: 1, peak: true, cap: 1, keep }); despeckle(Fr.img, { keep });
  if (p.glass) glassed(Fr.img, p.glass, floor);
  if (p.ash) { Fr.img = ashen(Fr.img, p.ash, floor); if (p.relic) { const x = Fr.ox - 6, y = floor - 14; [' q s q ', 'qsrsrsq', 'prrrrrp'].forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ' ') Fr.img.px(x + i, y + j, GD[ch.charCodeAt(0) - 112]); })); } }
  if (p.smear) { const L = Fr.layer(); smear(L, p.smear.map(T), p.smearW || 10, SM, { side: p.smearSide ?? 1 }); Fr.img.blit(L, 0, 0); }
  Fr.finish();
  const tip = g0.sw ? add(g0.sw.b, dir(g0.sw.a), D.GRIP + D.BLADE) : g0.armN.hand, gd = g0.sw ? add(g0.sw.b, dir(g0.sw.a), D.GRIP + 1) : g0.armN.hand;
  const reach = Math.max(g0.onN ? len(sub(g0.armN.want, g0.armN.sh)) : 0, g0.onF ? len(sub(g0.armF.want, g0.armF.sh)) : 0) - (D.UA + D.FA);
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, reach, pts: { tip, guard: gd, hand: g0.armN.hand, far: g0.armF.hand, head: g0.hq, hip: g0.hip, heart: g0.at(HEART[0], HEART[1]) } };
}

// ---------------------------------------------------------------- poses
export const f = (dur, p) => ({ dur, p });
// a held pose breathes between two keys through the pose midway (four frames, so a hold never twitches between two)
export const hold = (a, b, d = 7) => { const m = blend(a, b, 0.5); return [f(d + 2, a), f(d - 2, m), f(d + 2, b), f(d - 2, m)]; };
const L101 = D.GRIP + D.BLADE;
export const SW = (b, a, hn = 11, hf = 3) => ({ b, a, hn, hf });
export const TIP = (T, a, hn = 11, hf = 3) => ({ b: [T[0] - Math.sin((a * Math.PI) / 180) * L101, T[1] - Math.cos((a * Math.PI) / 180) * L101], a, hn, hf });
export const BASE = { hip: [0, -80], lean: -1, curl: -3, nod: 4, fn: [13, 0, 0], ff: [-11, 0, 0], sway: 0, flare: 0 };
// at rest: the sword stood point-down before him like a sceptre, the near hand on its pommel, the far fist on his hip
export const LOW = (dx = 0, dy = 0, da = 0) => TIP([24 + dx, Math.min(0, dy)], 6 + da, 3, null);
export const pose = (o) => ({ ...BASE, sw: LOW(), hF: [8, -78], gF: 'fist', ...o });
// the path the blade's outer third swept between two poses of the sword (way -1: the angle falls)
function swept(s0, s1, way = -1, n = 10) {
  let a1 = s1.a; if (way < 0) while (a1 > s0.a) a1 -= 360; else while (a1 < s0.a) a1 += 360;
  return Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return add([lerp(s0.b[0], s1.b[0], t), lerp(s0.b[1], s1.b[1], t)], dir(lerp(s0.a, a1, t)), L101 - 10); });
}
// a held tell: it breathes, and the point trembles (the second key turns the blade a degree and a half)
const tell = (a, o = {}, d = 7) => hold(a, { ...a, ...o, sw: a.sw && { ...a.sw, a: a.sw.a + 1.5 }, br: (a.br || 0) + 1.2, fl: 2 }, d);
export function anims() {
  const A = {}, P0 = pose;
  // ---- on the throne: the sword planted between his feet, both hands on its pommel, his head bowed, his eyes dark
  const sT = [34, 3], seat = P0({ hip: [-7, -47], lean: -7, curl: 8, nod: 18, fn: [22, 0, 0], ff: [13, 0, 0], sw: TIP(sT, 14, 3, 0.6), hF: null, eyes: 'out', fire: 0, sway: -1 });
  A.seat = { loop: true, frames: hold(seat, { ...seat, br: 2.4, hip: [-7, -47.6], curl: 6, nod: 20, sway: 0 }, 26) };
  // ---- he wakes: the eyes kindle and the edge takes fire, the head comes up, he leans on the sword and stands, draws
  // its point out of the dais and steps to the edge of it
  A.rise = { loop: false, frames: [f(16, { ...seat, eyes: 'hot', fire: 1 }), f(14, { ...seat, eyes: 'hot', nod: 2, curl: 3, fire: 2, br: 2 }),
    f(10, P0({ hip: [-2, -55], lean: 18, curl: 8, nod: -6, fn: [22, 0, 0], ff: [13, 0, 0], sw: TIP(sT, 12, 3, 0.6), hF: null, eyes: 'hot', sway: 2 })),
    f(10, P0({ hip: [6, -72], lean: 10, curl: 2, nod: -2, fn: [22, 0, 0], ff: [9, 0, 6], sw: TIP(sT, 6, 3, 1.6), hF: null, sway: 3, flare: 3 })),
    f(8, P0({ hip: [11, -80], lean: 2, curl: -2, nod: 0, br: 2, fn: [23, 0, 0], ff: [6, 0, 0], sw: TIP([35, -12], 8, 3, null), hF: [16, -76], sway: 1, flare: 1 })),
    f(7, P0({ hip: [13, -81], lean: 0, br: 1, fn: [25, 0, 0], ff: [4, 0, 0], sw: TIP([37, -6], 7, 3, null), hF: [20, -77], sway: -1 })),
    f(8, P0({ hip: [14, -80], fn: [27, 0, 0], ff: [3, 0, 0], sw: LOW(14), hF: [22, -78], sway: -1 }))] };
  // ---- at rest: upright behind the sword. The breath lifts chest and pauldrons three pixels, the head a beat after, the
  // hand on the pommel and the blade's lean a beat behind that, the cloak last; the fire on the edge never still
  const BR = [0, 1.4, 2.7, 3, 1.6, 0.4], HY = [0.3, 0.3, 1.4, 2.7, 2.7, 1.4], SY = [0, 0, 0.6, 1.2, 1.6, 0.8], SWY = [0.2, 0, 0.9, 1.8, 2.4, 1.4];
  A.idle = { loop: true, frames: BR.map((b, i) => f(11, P0({ hip: [0, -80 - b * 0.5], curl: -3 - b * 0.7, nod: 4 + b * 0.5, br: b, hy: HY[i], sw: LOW(0, 0, -SY[i]), hF: [8, -78 - SY[(i + 5) % 6] * 0.6], sway: SWY[i], hair: SWY[(i + 5) % 6] * 0.6, fl: i }))) };
  // ---- the walk: a long stride, a planted foot going back ten pixels a frame as the floor does under him; the weight
  // drops onto the leading foot a frame after it strikes, rises over it as the feet pass; the trunk rocks against the
  // hips, the head a frame behind the trunk, the sword carried upright off the floor a frame behind that
  const PL2 = [20, 10, 0, -10, -20], SWG = [[-15, -8, 26], [2, -13, 6], [17, -6, -12]];
  const foot = (i) => (i < 5 ? [PL2[i], 0, i === 0 ? -8 : i === 3 ? 6 : i === 4 ? 18 : 0] : SWG[i - 5]);
  const BOB = [-78.4, -76, -80, -81.6, -78.4, -76, -80, -81.6], LEAN = [3, 5, 3, 1.4, 3, 5, 3, 1.4], SA = [0, -3, -5, -2, 2, 4, 5, 3], NOD = [4, 2, 5, 7, 4, 2, 5, 7];
  A.walk = { loop: true, extra: { adv: [10, 10, 10, 10, 10, 10, 10, 10] }, frames: BOB.map((y, i) => { const j = (i + 7) % 8, k = (i + 6) % 8; return f(10, P0({ hip: [1, y], lean: LEAN[i], curl: -3 + (LEAN[j] - 3) * 0.8, nod: NOD[j], br: [0.4, 0, 0.6, 1, 0.4, 0, 0.6, 1][i], hy: [0.8, 0.2, 0, 0.6, 0.8, 0.2, 0, 0.6][j], fn: foot(i), ff: foot((i + 4) % 8), sway: [3.4, 4.4, 3, 2.2, 3.4, 4.4, 3, 2.2][i], hair: [2, 3, 2, 1, 2, 3, 2, 1][j], flare: 1.6, sw: TIP([25 + SA[k] * 0.5, -3 + (BOB[k] + 80) * 0.6], 7 + SA[k] * 0.7, 3, null), hF: [8 - SA[i] * 0.8, -78 + (BOB[j] + 80)], fl: i })); }) };
  // ---- the Rift: the far arm sweeps the cloak round him (wrap), it shuts and twists away to nothing (the module plays
  // vanish, and the same frames backwards where he comes out)
  const shut = { hip: [0, -79], lean: 3, curl: 5, nod: 10, sw: TIP([20, -3], 4, 3, null), hF: [16, -100], gF: 'fist', sway: -1 };
  A.wrap = { loop: false, frames: [f(4, P0({ ...shut, hF: [-10, -92], nod: 6, curl: 2, sway: 2, flare: 4 })), f(4, P0({ ...shut, wrap: 0.5 })), f(4, P0({ ...shut, wrap: 1, hip: [0, -77], nod: 16 }))] };
  // the guard of the house layer (src/bosses/responses.js samples its opening and lets it go again): the cloak swept across him, his eyes over its edge
  A.mantle = { loop: false, frames: [f(2, P0({ ...shut, hF: [-10, -92], nod: 6, curl: 2, sway: 2, flare: 4 })), f(2, P0({ ...shut, wrap: 0.35, nod: 6 })), f(2, P0({ ...shut, wrap: 0.7, nod: 8, eyes: 'hot' })), f(22, P0({ ...shut, wrap: 0.92, nod: 8, eyes: 'hot' }))] };
  A.vanish = { loop: false, frames: [f(4, { rift: 0 }), f(4, { rift: 1 }), f(4, { rift: 2 })] };
  A.appear = { loop: false, frames: [f(4, { rift: 2 }), f(4, { rift: 1 }), f(4, { rift: 0 })] };
  // ---- the thrust: the cloak falls open as he coils, the blade drawn back level at his hip, the far hand out along it
  // to sight (held: the tell). Then a lunge: the push off the rear foot, a glide with that leg straight behind him and
  // the arm at full reach, the front foot striking and skidding; the cloak arrives a frame after him
  const drawnS = SW([-46, -46], 90, 11, null), drawn = P0({ hip: [-12, -52], lean: 2, curl: 0, nod: -8, fn: [19, 0, -4], ff: [-26, 0, 8], sw: drawnS, hF: [22, -78], gF: 'claw', sway: -5, hair: -3, flare: 2, eyes: 'hot' });
  A.thrustUp = { loop: false, frames: [f(5, P0({ hip: [-3, -76], lean: 0, curl: 2, nod: 6, fn: [14, 0, 0], ff: [-15, 0, 4], sw: SW([-8, -84], 50, 11, null), hF: [12, -96], gF: 'claw', sway: -2, wrap: 0.42 })), f(5, { ...drawn, hip: [-9, -60], lean: 0, sw: SW([-34, -54], 84, 11, null), sway: -3 })] };
  A.thrustHold = { loop: true, frames: tell(drawn, { hip: [-13, -52], sway: -4 }, 6) };
  const thS = SW([62, -46], 90, 11, null);
  const push = P0({ hip: [-2, -52], lean: 22, curl: 4, nod: -10, fn: [24, -3, -12], ff: [-28, 0, 28], sw: SW([14, -46], 90, 11, null), hF: [-8, -60], sway: -1, hair: -1, flare: 3, eyes: 'hot', fl: 1, smearB: [[-30, -46], [20, -46], [70, -46], [114, -46]], smearSide: 1, smearW: 9 });
  const glide = P0({ hip: [22, -50], lean: 44, curl: 8, nod: -18, fn: [52, -4, -16], ff: [-32, -6, 50], sw: thS, hF: [-14, -56], sway: 2, hair: 6, flare: 7, eyes: 'hot', fl: 2, clip: false, smearB: [[30, -46], [80, -46], [128, -46], [164, -46]], smearSide: 1, smearW: 14 });
  const land = P0({ hip: [24, -48], lean: 44, curl: 10, nod: -12, fn: [54, 0, -6], ff: [-24, 0, 40], sw: thS, hF: [-10, -52], sway: 11, hair: 4, flare: 14 });
  A.thrust = { loop: false, extra: { active: [0, 1] }, frames: [f(2, push), f(8, glide), f(10, land)] };
  A.thrustBack = { loop: false, frames: [f(10, P0({ hip: [18, -58], lean: 28, curl: 10, nod: 4, fn: [46, 0, -6], ff: [-14, 0, 22], sw: SW([44, -62], 70, 11, null), hF: [2, -62], sway: 4, flare: 4, br: 2 })), f(10, P0({ hip: [10, -72], lean: 10, curl: 4, nod: 6, fn: [32, 0, 0], ff: [-9, 0, 8], sw: TIP([42, -3], 18, 3, null), hF: [10, -72], sway: -3 })), f(8, P0({ hip: [4, -79], fn: [20, 0, 0], ff: [-9, 0, 0], sw: LOW(6), sway: 1 }))] };
  // caught: the point fast in the black glass. He hauls on it with both hands, a foot braced; then it tears free
  const stuckS = { ...thS, hf: 3 }, stuck = P0({ hip: [24, -48], lean: 44, curl: 10, nod: -8, fn: [54, 0, -6], ff: [-22, 0, 36], sw: stuckS, sway: 5, flare: 5, eyes: 'hot' });
  A.lodged = { loop: true, frames: hold(stuck, { ...stuck, hip: [20, -50], lean: 36, curl: 14, nod: 2, sw: { ...stuckS, b: [61, -46] }, sway: -2, hair: -2, br: 2, fl: 2 }, 7) };
  A.wrench = { loop: false, frames: [f(6, P0({ hip: [24, -51], lean: 34, curl: 6, nod: -6, fn: [50, 0, -4], ff: [-18, 0, 24], sw: { ...stuckS, b: [57, -46.5] }, sway: -5, hair: -4, flare: 3 })), f(8, P0({ hip: [-2, -74], lean: -12, curl: -8, nod: -14, fn: [22, 0, 0], ff: [-20, 0, 6], sw: SW([0, -92], 122, 11, null), hF: [-22, -98], gF: 'claw', sway: -7, hair: -6, flare: 8 })), f(10, P0({ sway: 3 }))] };
  // ---- the reap (below three quarters, after the thrust): he lets the point drop to the flags, turns on it, the blade
  // left trailing where it lay (now behind him), and swings it back along the floor at the shins
  A.reapTurn = { loop: false, frames: [f(4, P0({ hip: [22, -54], lean: 36, curl: 8, nod: 0, fn: [52, 0, -4], ff: [-18, 0, 30], sw: TIP([126, -16], 74, 11, 3), sway: 4, flare: 4 })), f(4, P0({ hip: [8, -67], lean: 6, curl: 2, nod: 6, fn: [30, 0, 0], ff: [-8, 0, 6], sw: TIP([62, 0], 49, 11, 3), sway: 1 }))] };
  const lowS = TIP([-62, 0], 311, 11, 3), low = P0({ hip: [-8, -66], lean: 4, curl: 6, nod: 8, sw: lowS, swBack: 1, fn: [18, 0, 0], ff: [-20, 0, 10], sway: -3, hair: -2, eyes: 'hot' });
  A.reapHold = { loop: true, frames: tell(low, { hip: [-9, -65.4], sway: -2 }, 6) };
  const r1S = SW([28, -56], 76, 11, 3), r2S = SW([36, -68], 104, 11, 3);
  const r1 = P0({ hip: [8, -64], lean: 26, curl: 10, nod: 6, sw: r1S, fn: [27, 0, -6], ff: [-15, 0, 16], sway: 6, hair: 4, flare: 8, smear: [[-64, -10], [-20, -8], [48, -8], [128, -12]], smearSide: -1, smearW: 10 });
  const r2 = P0({ hip: [11, -65], lean: 26, curl: 12, nod: 4, sw: r2S, fn: [27, 0, -6], ff: [-15, 0, 16], sway: 8, hair: 6, flare: 10, smear: swept(r1S, r2S, 1), smearSide: -1, smearW: 6 });
  A.reap = { loop: false, extra: { active: [0] }, frames: [f(4, r1), f(6, r2), f(10, P0({ hip: [8, -70], lean: 16, curl: 4, sw: SW([30, -78], 64, 11, 3), fn: [24, 0, -4], ff: [-14, 0, 12], sway: 2, flare: 3 })), f(9, P0({ hip: [3, -78], lean: 2, sw: LOW(4, -3, 6), sway: -2 }))] };
  // ---- the Pillars: the sword lifted in both hands over his crown, point down, his chest up and his heels off the
  // floor (the tell); driven into the flags through bent knees; held there while the fire goes up
  const upS = SW([10, -164], 2, 9, 2.4), pT = [22, 5];
  const lifted = P0({ hip: [-2, -84], lean: -6, curl: -8, nod: -10, br: 3, sw: upS, fn: [12, 0, 16], ff: [-12, 0, 18], sway: -3, hair: -2, flare: 4, heart: 2, eyes: 'hot', headFront: 1 });
  A.raise = { loop: false, frames: [f(6, P0({ hip: [0, -79], lean: 2, curl: 0, sw: TIP([24, -14], 10, 9, 2.4), heart: 1, sway: -1 })), f(7, P0({ hip: [-1, -82], lean: -3, curl: -5, nod: -4, br: 1.6, fn: [12, 0, 8], ff: [-12, 0, 8], sw: SW([12, -144], 6, 9, 2.4), heart: 2, sway: -2, flare: 2, headFront: 1 })), f(6, lifted)] };
  A.raiseHold = { loop: true, frames: tell(lifted, { hip: [-2, -84.6], sway: -2 }, 6) };
  const planted = P0({ hip: [3, -62], lean: 18, curl: 14, nod: 10, fn: [17, 0, 0], ff: [-17, 0, 16], sw: TIP(pT, 0, 6, 1.4), sway: 5, hair: 4, flare: 12, heart: 2, eyes: 'hot', bite: 1 });
  A.plant = { loop: false, extra: { active: [0] }, frames: [f(4, { ...planted, hip: [3, -60], lean: 20, smearB: [[23, -166], [23, -110], [23, -60], [23, -8]], smearSide: 1, smearW: 9 }), f(8, { ...planted, flare: 6, sway: 2 })] };
  A.channel = { loop: true, frames: hold({ ...planted, hip: [3, -64], flare: 3, sway: 0, hair: 0 }, { ...planted, hip: [3, -65], br: 2, flare: 6, sway: 1.6, hair: 1, fl: 2 }, 7) };
  A.unplant = { loop: false, frames: [f(8, P0({ hip: [2, -72], lean: 10, curl: 6, nod: 4, sw: TIP([pT[0], -6], 6, 8, 2), heart: 1, sway: -2 })), f(8, P0({ hip: [0, -79], lean: 1, sw: LOW(-1, -2), sway: 1 }))] };
  // ---- the Glass: he sets the sword point-down behind his heel and keeps the far hand on it; the near hand goes up
  // clawed over his head, where the lances gather (the tell), and whips forward and down as each flies, up again between
  const gS = { ...TIP([-16, 3], -4), hn: null, hf: 3 }, gather = P0({ hip: [-3, -80], lean: -5, curl: -4, nod: -10, sw: gS, swBack: 1, bite: 1, hN: [16, -158], gN: 'claw', bN: -1, hF: null, fn: [13, 0, 0], ff: [-13, 0, 0], sway: -2, hair: -1, heart: 1, eyes: 'hot' });
  A.castUp = { loop: false, frames: [f(6, P0({ hip: [-1, -80], lean: 0, sw: { ...TIP([4, 0], 0), hn: 3, hf: 7 }, hF: null, sway: -1 })), f(7, { ...gather, hN: [24, -140], nod: -4, lean: -2 })] };
  A.castHold = { loop: true, frames: hold(gather, { ...gather, hip: [-3, -80.8], br: 2, hN: [15, -160], sway: -1, fl: 2 }, 6) };
  const thrown = { hip: [5, -76], lean: 16, curl: 8, nod: 4, sw: gS, swBack: 1, bite: 1, hF: null, fn: [20, 0, -4], ff: [-14, 0, 12] };
  A.castThrow = { loop: false, frames: [f(4, P0({ ...thrown, hN: [48, -108], gN: 'open', bN: -1, sway: 6, hair: 5, flare: 8, eyes: 'hot', smear: [[6, -166], [32, -152], [48, -130], [54, -110]], smearSide: 1, smearW: 6 })), f(5, P0({ ...thrown, hip: [6, -75], lean: 18, curl: 10, nod: 6, hN: [44, -86], gN: 'open', sway: 3, flare: 3 }))] };
  A.castRearm = { loop: false, frames: [f(4, P0({ ...thrown, hip: [1, -78], lean: 4, curl: 0, nod: -6, hN: [30, -138], gN: 'claw', bN: -1, fn: [16, 0, 0], ff: [-13, 0, 6], sway: -2, eyes: 'hot' }))] };
  A.castBack = { loop: false, frames: [f(8, P0({ hip: [1, -79], lean: 2, sw: { ...TIP([2, 0], 1), hn: 3, hf: 7 }, hF: null, sway: -2 })), f(8, P0({ sway: 1 }))] };
  // ---- the Cut: the trunk coils over a loaded rear knee and the sword goes up and back, the grip behind his head in
  // both hands (held: the tell); the cleave comes down through the floor ahead; he turns it over low and brings it
  // back up the way it came, the grip before his brow
  const cU = SW([-24, -124], 262, 11, 3), cutUp = P0({ hip: [-9, -74], lean: -12, curl: 12, nod: 2, br: 1.4, fn: [16, 0, -4], ff: [-21, 0, 0], sw: cU, sway: -4, hair: -2, flare: 2, eyes: 'hot' });
  A.cutUp = { loop: false, frames: [f(5, P0({ hip: [-2, -76], lean: 8, curl: 8, nod: 8, fn: [14, 0, 0], ff: [-14, 0, 8], sw: SW([10, -96], 56), sway: -1 })), f(6, P0({ hip: [-5, -77], lean: -4, curl: 4, nod: 4, fn: [15, 0, 0], ff: [-18, 0, 0], sw: SW([0, -128], 170), sway: -3 })), f(6, cutUp)] };
  A.cutHold = { loop: true, frames: tell(cutUp, { hip: [-10, -73.4], sway: -3 }, 6) };
  const dnS = SW([32, -118], 118), hitT = [112, 4], hitS = TIP(hitT, 50);
  const c1a = P0({ hip: [7, -72], lean: 24, curl: 12, nod: 2, sw: dnS, fn: [28, 0, -8], ff: [-18, 0, 14], sway: 5, hair: 4, flare: 6, eyes: 'hot', smear: swept(cU, dnS), smearSide: -1, smearW: 16 });
  const c1b = P0({ hip: [12, -62], lean: 38, curl: 16, nod: 10, sw: hitS, fn: [33, 0, -10], ff: [-20, 0, 24], sway: 8, hair: 6, flare: 12, eyes: 'hot', bite: 1, smear: swept(dnS, hitS), smearSide: -1, smearW: 14 });
  A.cut1 = { loop: false, extra: { active: [0, 1] }, frames: [f(3, c1a), f(3, c1b), f(8, { ...c1b, smear: undefined, hip: [12, -60], lean: 42, curl: 18, nod: 16, sw: TIP(hitT, 54), sway: 3, hair: 2, flare: 4 })] };
  // the turn, when the hero has got behind him: the blade dragged in low to his feet (the module turns him there) and out again
  const tA = { hip: [8, -66], lean: 22, curl: 8, nod: 8, sw: TIP([60, 0], 38, 11, 3), fn: [28, 0, -4], ff: [-14, 0, 12], sway: 2 };
  A.turn = { loop: false, frames: [f(3, P0(tA)), f(3, P0({ hip: [0, -76], lean: 2, curl: 2, nod: 8, sw: TIP([2, 0], 1, 9, 3), fn: [7, 0, 0], ff: [-7, 0, 0], sway: 0 })), f(3, P0({ ...tA, hip: [6, -70], lean: 14, fn: [24, 0, -4], ff: [-14, 0, 10], sway: -3 }))] };
  const trnS = TIP([104, -2], 54), trn = P0({ hip: [10, -60], lean: 32, curl: 6, nod: 6, sw: trnS, fn: [30, 0, -8], ff: [-18, 0, 20], sway: -2, hair: -1, eyes: 'hot' });
  A.cut2Up = { loop: false, frames: [f(7, { ...trn, sw: TIP([84, -1], 50) }), f(6, { ...trn, hip: [10, -58], sw: TIP([100, -1], 56), br: 1, sway: -3 })] };
  const upA = SW([30, -100], 126), upB = SW([20, -124], 200);
  const c2a = P0({ hip: [8, -70], lean: 14, curl: 2, nod: -2, sw: upA, fn: [28, 0, -6], ff: [-16, 0, 12], sway: 4, flare: 8, eyes: 'hot', smear: swept(TIP([100, -1], 56), upA, 1), smearSide: 1, smearW: 15 });
  const c2b = P0({ hip: [3, -79], lean: -4, curl: -8, nod: -8, br: 1.6, sw: upB, fn: [22, 0, 0], ff: [-14, 0, 4], sway: -2, hair: -3, flare: 12, eyes: 'hot', smear: swept(upA, upB, 1), smearSide: 1, smearW: 12 });
  A.cut2 = { loop: false, extra: { active: [0, 1] }, frames: [f(3, c2a), f(4, c2b), f(8, { ...c2b, smear: undefined, hip: [2, -80], lean: -6, sw: SW([18, -124], 206), flare: 5, sway: -4 })] };
  A.cutBack = { loop: false, frames: [f(3, P0({ hip: [2, -79], lean: -1, curl: 0, nod: 0, sw: SW([20, -119], 164), fn: [18, 0, 0], ff: [-12, 0, 0], sway: -1, flare: 3 })), f(6, P0({ hip: [2, -77], lean: 4, curl: 2, nod: 4, sw: SW([22, -112], 120), fn: [18, 0, 0], ff: [-12, 0, 0], sway: 3 })), f(9, P0({ hip: [1, -79], sw: TIP([34, -8], 20, 3, null), fn: [15, 0, 0], ff: [-11, 0, 0], sway: 2 })), f(7, P0({ sway: -1 }))] };
  // ---- staggered (his own fire has blown his own glass apart at his feet): thrown back off the blast, a step to catch
  // himself, down over the sword, up
  A.hurt = { loop: false, frames: [f(6, P0({ smear: [[24, -2], [64, -46], [82, -118], [56, -184]], smearW: 9, hip: [-5, -79], lean: -14, curl: -8, nod: -18, sw: SW([4, -98], 150, 11, null), hF: [-16, -92], gF: 'claw', fn: [13, 0, -12], ff: [-12, 0, 0], sway: -6, hair: -5, flare: 8, eyes: 'hot' })), f(10, P0({ hip: [-12, -77], lean: -8, curl: -2, nod: -6, sw: SW([8, -90], 80, 11, null), hF: [-18, -84], gF: 'claw', fn: [13, 0, 0], ff: [-28, -2, 14], sway: -3, hair: -2, flare: 4 })), f(14, P0({ hip: [-10, -70], lean: 8, curl: 12, nod: 14, sw: TIP([28, 0], 16, 3, null), hF: [-2, -70], fn: [13, 0, 0], ff: [-28, 0, 0], sway: 3, br: 2 })), f(14, P0({ hip: [-4, -78], lean: 1, fn: [13, 0, 0], ff: [-18, 0, 0], sw: LOW(2), sway: 1 }))] };
  // ---- two thirds of his life: he reels, the seams of his armour alight (then the cloak takes him to the foot of his throne)
  A.reel = { loop: false, frames: [f(8, P0({ hip: [-6, -77], lean: -16, curl: -10, nod: -20, sw: SW([2, -98], 150, 11, null), hF: [-16, -92], gF: 'claw', sway: -6, hair: -5, flare: 6, crk: 0.25, heart: 2, eyes: 'hot' })), f(10, P0({ hip: [-2, -72], lean: 14, curl: 16, nod: 18, sw: TIP([30, 0], 14, 3, null), hF: [16, -92], gF: 'claw', fn: [13, 0, 0], ff: [-14, 0, 6], sway: 3, crk: 0.4, heart: 2 })), f(10, P0({ hip: [0, -66], lean: 20, curl: 20, nod: 24, sw: TIP([34, 2], 14, 6, null), hF: [14, -86], gF: 'claw', fn: [15, 0, 0], ff: [-16, 0, 12], sway: 1, crk: 0.5, heart: 2, bite: 1 }))] };
  // ---- unbound. On a knee behind the planted sword: the heart-stone splits the cuirass; he lets the sword go and
  // claws at his breast; black glass climbs him from the knee, to the belt, to the breast; his arms go wide and his
  // head back as it takes his shoulders and the crystals stand up off them; the mask of it shuts over his face; and he
  // is a statue of himself with the fire showing in every seam (held, until the throne bursts)
  const kT = [30, 5], lone = { ...TIP(kT, 0), hn: null, hf: null }, knl = { hip: [-6, -45], lean: 18, curl: 14, nod: 22, fn: [14, 0, 0], ff: [-30, 0, 72], sw: TIP(kT, 0, 3.4, 0.8), hF: null, sway: -1, bite: 1, heart: 2, eyes: 'hot' };
  const wide = { ...knl, hip: [-7, -46], sw: lone, hN: [27, -104], hF: [-30, -108], gN: 'claw', gF: 'claw', bN: -1, lean: -8, curl: -12, nod: -22, br: 2.4, sway: -6, hair: -6, flare: 12, split: 1 };
  A.kneel = { loop: true, frames: hold(P0({ ...knl, crk: 0.5 }), P0({ ...knl, hip: [-6, -45.8], br: 2, nod: 25, crk: 0.6, sway: 0.6, fl: 2 }), 9) };
  A.unbind = { loop: false, frames: [f(8, P0({ ...knl, sw: { ...TIP(kT, 0), hn: 3.4, hf: null }, hF: [16, -70], gF: 'claw', curl: 20, nod: 28, split: 0.35, crk: 0.6 })),
    f(8, P0({ ...knl, sw: lone, hN: [20, -70], gN: 'claw', hF: [8, -10], gF: 'open', curl: 24, nod: 32, split: 0.7, crk: 0.7, sway: 1 })),
    f(8, P0({ ...knl, sw: lone, hN: [22, -72], gN: 'claw', hF: [4, -40], gF: 'claw', lean: 8, curl: 10, nod: 10, split: 1, glass: 0.2, flare: 3 })),
    f(8, P0({ ...wide, hN: [26, -84], hF: [-22, -86], lean: 0, curl: -4, nod: -6, br: 1, glass: 0.4, flare: 6, sway: -3, hair: -3 })),
    f(8, P0({ ...wide, glass: 0.62, grow: 0.5 })),
    f(8, P0({ ...wide, glass: 0.84, grow: 1, hN: [28, -106], hF: [-31, -110] })),
    f(8, P0({ ...wide, glass: 1.05, grow: 1.3, hN: [28, -106], hF: [-31, -110], crk: 0.9 }))] };
  const statue = P0({ ...wide, glass: 1.05, grow: 1.5, hN: [28, -106], hF: [-31, -110], crk: 1 });
  A.statue = { loop: true, frames: [f(4, statue), f(4, { ...statue, crk: 1.2, fl: 2 })] };
  return A;
}
// ---- the end (baked into the second atlas): out of the breaking glass he falls on the dais; he drags himself up on
// the sword to a knee; left alone, one more thrust, with nothing behind it; and struck, he lifts the sword point-down
// in both hands, drives it into the dais between his knees, folds his hands on its pommel and bows his head on them,
// as he sat on his throne, and goes to ash round it from the crown down (the module stands the sword there by itself)
export function endAnims() {
  const A = {}, P0 = (o) => pose({ fire: 1, fl: 1, edge: -1, crk: 0.5, hF: null, ...o }), eT = [28, 5];
  A.fall = { loop: true, frames: [f(5, P0({ hip: [0, -60], lean: 64, curl: 20, nod: 10, fn: [14, -34, 60], ff: [-22, -26, 84], sw: null, hN: [34, -44], hF: [26, -70], gN: 'claw', gF: 'claw', sway: -8, hair: -8, flare: 20, clip: false, eyes: 'hot' })), f(5, P0({ hip: [0, -58], lean: 78, curl: 26, nod: 0, fn: [10, -30, 70], ff: [-26, -20, 90], sw: null, hN: [38, -36], hF: [30, -60], gN: 'claw', gF: 'claw', sway: -10, hair: -9, flare: 24, clip: false, eyes: 'hot' }))] };
  const down = { hip: [-10, -33], lean: 64, curl: 16, nod: -4, fn: [6, 0, 0], ff: [-34, 0, 76], sw: null, hN: [38, -3], hF: [26, -3], gN: 'open', gF: 'open', sway: 4, hair: 6, flare: 2, eyes: null };
  A.fallen = { loop: true, frames: hold(P0(down), P0({ ...down, hip: [-10, -32], br: 2.4, nod: 2, sway: 3 }), 10) };
  const kn = { hip: [-6, -45], lean: 16, curl: 12, nod: 16, fn: [14, 0, 0], ff: [-30, 0, 72], sw: TIP(eT, 2, 8, 2), sway: -1, bite: 1 };
  A.lastRise = { loop: false, frames: [f(10, P0({ ...down, hip: [-9, -36], lean: 48, hN: [26, -40], gN: 'claw', nod: -10 })), f(10, P0({ ...kn, hip: [-7, -41], lean: 30, curl: 16, nod: 6, sw: TIP(eT, 4, 14, 6) })), f(10, P0(kn))] };
  A.lastKneel = { loop: true, frames: hold(P0(kn), P0({ ...kn, hip: [-6, -45.8], br: 2.4, nod: 20, sway: 0.4, fl: 2 }), 10) };
  const lS = SW([-30, -58], 90, 11, null), lT = SW([22, -56], 94, 11, null), up = { ...kn, hip: [-9, -46], lean: -4, curl: -2, nod: -4, sw: lS, hF: [14, -60], gF: 'claw', bite: 0, eyes: 'hot', sway: -3 };
  A.lastUp = { loop: false, frames: [f(9, P0({ ...kn, hip: [-7, -46], lean: 6, curl: 4, nod: 0, sw: SW([4, -78], 60, 11, null), hF: [8, -52], bite: 0, eyes: 'hot' })), f(9, P0(up))] };
  A.lastHold = { loop: true, frames: hold(P0(up), P0({ ...up, hip: [-10, -46], br: 1.6, sw: { ...lS, a: 92 }, sway: -2, fl: 2 }), 6) };
  const lt = { ...kn, hip: [2, -43], lean: 36, curl: 10, nod: -6, sw: lT, hF: [-6, -40], gF: 'fist', bite: 0, sway: 5, hair: 4, flare: 6 };
  A.lastThrust = { loop: false, extra: { active: [0] }, frames: [f(5, P0({ ...lt, eyes: 'hot', smearB: [30, 60, 92, 110].map((d) => add(lT.b, dir(94), d)), smearSide: 1, smearW: 8 })), f(16, P0({ ...lt, hip: [3, -41], lean: 42, nod: 8 })), f(12, P0({ ...kn, hip: [-2, -42], lean: 30, nod: 20, sw: TIP([54, 2], 40, 11, null), hF: [20, -8], gF: 'open', br: 2 })), f(12, P0({ ...kn, hip: [-5, -44], lean: 22, sw: TIP([36, 3], 12, 10, 4) }))] };
  // the death. While he holds it the sword is in the frame; once he is ash it is the module's (the hands stay keyed on its pommel)
  const pm = [eT[0], eT[1] - L101], bow = { ...kn, hip: [-6, -44], lean: 18, curl: 16, nod: 30, sw: TIP(eT, 0, 3, 0.8), eyes: 'out', crk: 0.3, sway: 1 }, gone = { ...bow, sw: null, hN: [pm[0], pm[1] + 3], hF: [pm[0], pm[1] + 1], gN: 'fist', gF: 'fist', crk: 0 };
  A.death = { loop: false, frames: [f(22, P0({ ...kn, hip: [-9, -45], lean: -12, curl: -12, nod: -26, sw: SW([14, -74], 36, 11, null), hF: [-22, -84], gF: 'claw', bite: 0, sway: -6, hair: -5, flare: 8, eyes: 'hot', crk: 1 })),
    f(9, P0({ ...kn, hip: [-7, -46], lean: 2, curl: 0, nod: -10, br: 2, sw: TIP([eT[0], -12], 0, 13, 6), bite: 0, eyes: 'hot', crk: 0.9, sway: -2 })),
    f(4, P0({ ...kn, hip: [-6, -43], lean: 16, curl: 12, nod: 6, sw: TIP(eT, 0, 9, 2.4), crk: 0.8, sway: 3, flare: 5, smearB: [[28, -150], [28, -110], [28, -60], [28, -6]], smearSide: 1, smearW: 8 })),
    f(10, P0({ ...bow, lean: 16, curl: 12, nod: 14, eyes: null, crk: 0.6 })), f(36, P0(bow)),
    ...[[0.2, 10], [0.42, 8], [0.64, 6], [0.84, 6], [1.01, 18]].map(([k, d]) => f(d, P0({ ...gone, hip: [-6, -44 + k * 8], lean: 18 + k * 6, nod: 30, ash: k, relic: k > 1 ? 1 : 0 })))] };
  return A;
}

if (process.argv[1] && process.argv[1].endsWith('_spire_lord.mjs')) {
  const out = process.argv[2] || '/tmp/out/lord.png', sc = +(process.argv[3] || 4), r = drawLord(pose({})), b = r.img.bounds();
  console.log('bounds', b, 'audit', audit(r.img), 'flattest', flattest(r.img));
  const im = new Img(b.w + 16, b.h + 16); im.rect(0, 0, im.w, im.h, 0xff3a2a50 >>> 0); im.rect(0, 0, im.w, im.h, ((0xff << 24) | (0x50 << 16) | (0x2a << 8) | 0x3a) >>> 0); im.blit(r.img.crop(b.x, b.y, b.w, b.h), 8, 8); im.save(out, sc);
}
