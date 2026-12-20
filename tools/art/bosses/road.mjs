// The Sexton of the Vesper Road: the boss of the road (src/bosses/road.js), atlas boss_road.
// The castle's gravedigger, buried in his own graveyard and not resting. Twice Straker's height and bent under a hump:
// a caped greatcoat gone rust-brown at the seams, patched, belted with rope, its skirts in rags; a slouch hat greened
// with mould, its brim as wide as his shoulders, a candle stub guttering in its own wax on the brim (it burns grave
// teal once the bell has rung); a long dead face with a hanging jaw, lank hair and a root of beard; hands all knuckle;
// the grave-bell and his keys at his belt, a coil of coffin rope at his back; hobnailed boots caked with the road. And
// the great grave spade he dug every grave on the road with: a crutch grip, a rag-bound ash haft, iron langets and a
// socket, a broad pointed blade with a rib down it, rust in the shoulders and an edge worn bright.
// Every frame is posed on a skeleton and built part by part in each part's own snapped frame (tools/art/bosses/
// _forge.mjs): forms modelled from their silhouettes, lit from the one light, never a rotated or scaled bitmap. The
// candle's flame is its own small frames, laid on at the wick the pose gives (pt.wick).
import { Img, C, clamp, lerp, Atlas, hash } from '../px.mjs';
import { Frame, dir, add, sub, len, ikp, ribbon, LIGHT } from '../rig.mjs';
import { ENV as E, ZOMBIE as Z, BOSSES_1 as B1, PHOBOS as PH, HERO as HR } from '../palette.mjs';
import { clipRow, addStill, angled, contact, INK } from './_kit1.mjs';
import { joint, unit, lathe, sculpt, inlay, trim, rivets, along, engrave, drape, grip, haft, smear, rim, despeckle, angOf, step, tone, ON, hole } from './_forge.mjs';

const CO = B1.sexCoat, SK = B1.sexSkin, HT = B1.sexHat, WD = E.wood, IR = E.iron, ST = Z.helm, RU = Z.rust, BZ = E.bronze, VG = E.verdigris, DT = Z.dirt, ER = E.earth, BN = Z.bone, HP = PH.rope, RG = Z.ragB, BT = Z.boot, LN = Z.rag, WX = E.wax, FL = E.flame, SO = B1.soul, GR = E.grass;
const VOID = ER[0], EYE1 = FL[4];
const D = { T: 42, UA: 27, FA: 26, TH: 36, SH: 35, ANK: 5, HAFT: 78, BLADE: 28 };
const LEN = D.HAFT + D.BLADE, LEG = D.TH + D.SH + D.ANK - 4;
const FW = 440, FH = 320, OX = 210, OY = 262;

// ---------------------------------------------------------------- skeleton
// pose (frame space: x forward, y down, feet on y = 0): hip [x, y], lean and curl (degrees the spine and the upper back
// tip forward), nod (the head tips forward of the neck), sp = the spade { b: the crutch grip [x, y], a: rig angle grip ->
// blade, hn, hf: how far down the haft each hand holds (null: that hand lets go) } or { planted: [x, y], a, sink } (stood
// in the ground), hN / hF = where a free hand goes, fn / ff = feet [x, y, pitch], sway (how far the skirts and the cape
// lag), flare (how far they are thrown out), jaw (open), bell { sw } (rung in the far hand), sunk (the whole figure
// that far down in the earth)
const WARN = [];
function solve(p, name) {
  const hip = p.hip, u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0));
  const mid = add(hip, u1, D.T * 0.5), neck = add(mid, u2, D.T * 0.5), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const shN = add(add(neck, u2, -6), f2, 2), shF = add(add(neck, u2, -6), f2, -4);
  const raw = p.sp || {}, held = !raw.planted, R = D.UA + D.FA - 0.6;
  let sp = held ? { ...raw, b: [raw.b[0], raw.b[1]] } : { ...raw, a: raw.a ?? 4, b: add(raw.planted, dir(raw.a ?? 4), -(LEN - (raw.sink ?? 9))) };
  const alongS = (d) => add(sp.b, dir(sp.a), d);
  // a hand that cannot reach its place on the haft: the spade comes to the hand (the near one), or the hand slides
  if (held && sp.hn != null && !p.hN) { const t = alongS(sp.hn), d = len(sub(t, shN)); if (d > R) { const k = (d - R) / d; sp.b = add(sp.b, sub(shN, t), k); if (d - R > 3) WARN.push(`${name}: near hand ${Math.round(d - R)} px short`); } }
  if (held && sp.hf != null && !p.hF) { const u = dir(sp.a), s0 = (shF[0] - sp.b[0]) * u[0] + (shF[1] - sp.b[1]) * u[1]; let s = sp.hf; for (let i = 0; i < 40 && len(sub(alongS(s), shF)) > R; i++) s += Math.sign(s0 - s) * 1.5; if (Math.abs(s - sp.hf) > 4) WARN.push(`${name}: far hand slid ${Math.round(s - sp.hf)}`); sp.hf = s; }
  const tgtN = p.hN || (held && sp.hn != null ? alongS(sp.hn) : add(shN, [5, 40])), tgtF = p.hF || (held && sp.hf != null ? alongS(sp.hf) : add(shF, [9, 47]));
  const arm = (sh, t) => { const r = ikp(sh, t, D.UA, D.FA, 1); return { sh, el: r.mid, hand: r.end }; };
  const leg = (root, f) => { const r = ikp(root, [f[0], f[1] - D.ANK], D.TH, D.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, u - D.T / 2), f2, v));
  const headA = 180 - p.lean - (p.curl || 0) * 0.5 - (p.nod || 0), hq = add(neck, dir(headA), 3);
  return { hip, mid, neck, u1, u2, f1, f2, at, headA, hq, sp, armN: arm(shN, tgtN), armF: arm(shF, tgtF), legN: leg(add(hip, f1, 2), p.fn), legF: leg(add(hip, f1, -3), p.ff), gripN: held && sp.hn != null && !p.hN, gripF: held && sp.hf != null && !p.hF };
}

// ---------------------------------------------------------------- parts
const FAR = -0.17;
const cloth = (bevel, base, o = {}) => ({ bevel, base, contrast: 0.46, ...o });
// a row of stitches: dashes of thread along a line, kept to the form
function stitch(L, a, b, R, m, gap = 4) { for (const q of along([a, b], gap, 1)) { const x = Math.round(q[0]), y = Math.round(q[1]); if (m && !m.a(x, y)) continue; L.px(x, y, R[R.length - 1]); L.px(x + (Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? 1 : 0), y + (Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) ? 0 : 1), R[R.length - 1]); } }
// a rope laid along a polyline: two tones twisted every third pixel, a dark underside
function rope(L, pts, R, w = 2) {
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.ceil(len(sub(b, a)))), u = [(b[0] - a[0]) / n, (b[1] - a[1]) / n], steep = Math.abs(u[1]) > Math.abs(u[0]);
    for (let k = 0; k <= n; k++) { const x = Math.round(a[0] + u[0] * k), y = Math.round(a[1] + u[1] * k), tw = Math.floor((k + i * 2) / 3) & 1;
      for (let j = 0; j < w; j++) L.px(x + (steep ? j : 0), y + (steep ? 0 : j), j === w - 1 && w > 1 ? R[1] : tw ? R[R.length - 1] : R[R.length - 2]); } }
}

function boot(L, ankle, pitch, far) {
  const J = joint(ankle, 90 + pitch, 5), b = far ? FAR : 0;
  // the foot: a heel block, a thick sole, a blunt toe cap scuffed pale
  const m = sculpt(L, J.pts([[-6, -2.6], [-6.4, 3], [-5, 5], [7, 5], [13.4, 5], [15.4, 3.4], [14.6, 0.6], [10, -1.6], [4.4, -4], [-2, -4.6]]), BT, cloth(2, 0.34 + b));
  engrave(L, [J.at(-6.4, 2.6), J.at(15, 2.8)], BT, m, { dark: 0, lip: false });                       // the welt
  L.poly(J.pts([[-6.6, 3.4], [15, 3.4], [14.6, 5.2], [-6, 5.2]]), (x, y) => (m.a(x, y) ? ER[1] : 0));   // the sole
  sculpt(L, J.pts([[9.6, -1.4], [14.2, 0.6], [15, 2.8], [9, 2.8]]), BT, cloth(1.2, 0.54 + b));           // the toe cap
  if (!far) { for (const s of [1.5, 5]) engrave(L, [J.at(s, -4.8), J.at(s + 3, -1.5)], BT, m, { dark: 1, lip: false }); }
  // the road on it
  for (const [s, t, w] of [[10, 3.4, 4], [-5, 2.4, 3]]) { const q = J.at(s, t); L.rect(Math.round(q[0]), Math.round(q[1]), w, 2, DT[far ? 1 : 2]); }
}
function leg(L, g, far) {
  const b = far ? FAR : 0, Jt = joint(g.root, angOf(g.root, g.knee)), Jg = joint(g.knee, angOf(g.knee, g.ankle)), TH = len(sub(g.knee, g.root)), SH = len(sub(g.ankle, g.knee)), f = Jg.n[0] > 0 ? 1 : -1;
  sculpt(L, Jt.pts(lathe([[-3, 7.6], [6, 8], [TH * 0.6, 6.8], [TH + 1, 5.8]])), RG, cloth(3.4, 0.5 + b));   // the thigh, in the coat's shadow
  // the knee: breeches gone through, a patch tacked on
  const kn = sculpt(L, (M) => M.ellipse(g.knee[0] + f * 0.6, g.knee[1], 6.2, 6, ON), RG, cloth(2.4, 0.6 + b, { dome: 0.16 }));
  if (!far) { inlay(L, kn, (t) => t.rect(Math.round(g.knee[0]) - 2, Math.round(g.knee[1]) - 3, 5, 5, LN[3])); stitch(L, [g.knee[0] - 2, g.knee[1] + 2], [g.knee[0] + 3, g.knee[1] + 2], BN, kn, 2); }
  // the shin: rags bound round it with cord, cross-gartered
  // the shin: the bone's edge straight down the front, the calf swelling out behind under the rags and tapering into
  // the boot; the rags bound on with cord wound crosswise, the turns not evenly spaced
  const sh = sculpt(L, Jg.pts([[1, f * 4.6], [SH - 10, f * 3.8], [SH - 10, -f * 3.6], [SH * 0.46, -f * 6.8], [7, -f * 6.6], [1, -f * 5.2]]), RG, cloth(2.6, 0.54 + b));
  for (const [s, d] of [[2, 7], [9.5, 6], [15, 5]]) { engrave(L, [Jg.at(s, -f * 7), Jg.at(s + d, f * 5)], RG, sh, { dark: 0, lip: false }); engrave(L, [Jg.at(s + d * 0.15, f * 5), Jg.at(s + d + 2.5, -f * 7)], RG, sh, { dark: 1, lip: false }); }
  if (!far) { engrave(L, [Jg.at(2, f * 3.6), Jg.at(SH - 12, f * 3)], RG, sh, { dark: 4, lip: false }); engrave(L, [Jg.at(4, -f * 5.6), Jg.at(SH * 0.5, -f * 6.2)], RG, sh, { dark: 1, lip: false }); }
  // the boot's leg: stiff leather, a turned top, creases over the ankle
  const bs = sculpt(L, Jg.pts(lathe([[SH - 12, 5.6], [SH - 6, 4.8], [SH + 2, 5]])), BT, cloth(2.2, 0.34 + b));
  const cf = sculpt(L, Jg.pts(lathe([[SH - 14, 6], [SH - 10.6, 6.4]])), BT, cloth(1.2, 0.56 + b));
  for (const s of [SH - 5, SH - 2]) engrave(L, [Jg.at(s, -5.4), Jg.at(s + 1.5, 4)], BT, bs, { dark: 0, light: 3 });
  if (!far) engrave(L, [Jg.at(SH - 9, f * 2.4), Jg.at(SH - 3, f * 2)], BT, bs, { dark: 3, lip: false });   // the shin of the boot catches the light
  void cf; boot(L, g.ankle, g.pitch, far);
}
// a hand: all knuckle. Closed on the haft (the weapon's frame W, at s along it), or open / clawed along the forearm
function hand(L, el, q, far, W, s, style) {
  const b = far ? FAR : 0;
  if (W) {
    const m = sculpt(L, W.pts([[s - 5, -5.4], [s + 4.6, -5.8], [s + 5.6, -1], [s + 5, 4], [s + 1.5, 5.6], [s - 4.6, 5]]), SK, cloth(1.8, 0.62 + b));
    for (const d of [-2.2, 0.4, 3]) engrave(L, [W.at(s + d, -5.6), W.at(s + d - 0.4, 1)], SK, m, { dark: 1, lip: false });   // the fingers over the haft
    for (const d of [-3.4, -0.8, 1.8, 4.2]) { const k = W.at(s + d, -3.6); L.px(Math.round(k[0]), Math.round(k[1]), SK[far ? 4 : 5]); L.px(Math.round(k[0]) + 1, Math.round(k[1]), SK[far ? 4 : 5]); }   // the knuckles
    sculpt(L, W.pts([[s - 4, 2], [s + 3.4, 2.4], [s + 4.4, 5.6], [s - 2, 5.8]]), SK, cloth(1, 0.5 + b));   // the thumb laid along it
    return;
  }
  const J = joint(q, angOf(el, q), 6), claw = style === 'claw';
  if (style === 'fist') { const m = sculpt(L, J.pts([[-3, -4.4], [4, -5.2], [9, -4], [10, 1.6], [7, 5], [-3, 4.2]]), SK, cloth(1.8, 0.62 + b)); for (const t of [-2.4, 0, 2.4]) engrave(L, [J.at(4.6, t), J.at(9.6, t * 0.9)], SK, m, { dark: 1, lip: false }); return; }
  const pm = sculpt(L, J.pts([[-3, -4.4], [3, -5], [7.4, -4.4], [8, 3.4], [3, 4.6], [-3, 4]]), SK, cloth(1.8, 0.6 + b));
  engrave(L, [J.at(1, -3.6), J.at(6, 1)], SK, pm, { dark: 1, lip: false });                                // the tendons
  // four long fingers of two bones each, and the thumb
  [[-3.6, 9, 0], [-1.3, 11, 0.4], [1, 10.4, 0.8], [3, 8, 1.2]].forEach(([t, l, c], i) => { const c1 = claw ? 3.4 + c : 0.6 * i, k = [7 + l * 0.5, t * 1.3 + c1 * 0.3], e = [7 + l * (claw ? 0.82 : 1), t * 1.5 + c1 * 1.5];
    sculpt(L, J.pts([[6.4, t - 1.2], [k[0], k[1] - 1.2], [e[0], e[1] - 0.8], [e[0] + 0.6, e[1] + 0.9], [k[0], k[1] + 1.3], [6.4, t + 1.2]]), SK, cloth(1, 0.64 + b)); const kq = J.at(k[0], k[1]); L.px(Math.round(kq[0]), Math.round(kq[1]), SK[far ? 4 : 5]); });
  sculpt(L, J.pts([[0, 3], [5, 6.6], [8.6, 7.4], [9, 5.8], [5, 3]]), SK, cloth(1, 0.56 + b));
}
function arm(L, a, far, W, s, style) {
  const b = far ? FAR - 0.03 : 0, Ju = joint(a.sh, angOf(a.sh, a.el)), Jf = joint(a.el, angOf(a.el, a.hand)), UA = len(sub(a.el, a.sh)), FA = len(sub(a.hand, a.el));
  // the sleeve: heavy cloth, creased at the crook, a patch on the elbow, a cuff turned back a hand short of the wrist
  const ls = Ju.n[0] * LIGHT[0] + Ju.n[1] * LIGHT[1] > 0 ? 1 : -1, lf = Jf.n[0] * LIGHT[0] + Jf.n[1] * LIGHT[1] > 0 ? 1 : -1;   // which side of each part faces the light
  const mu = sculpt(L, Ju.pts(lathe([[1, 6.6], [UA * 0.5, 7], [UA + 1, 6]])), CO, cloth(3, (far ? 0.42 : 0.5) + b));
  for (const q of [0.62, 0.82]) engrave(L, [Ju.at(UA * q, -6.6), Ju.at(UA * q + 2.5, 6.6)], CO, mu, { dark: 0, light: 3 });
  const mf = sculpt(L, Jf.pts(lathe([[0, 6], [5, 6.4], [FA - 10, 4.2]])), CO, cloth(2.6, (far ? 0.46 : 0.5) + b));
  for (const q of [3, 7]) engrave(L, [Jf.at(q, -6), Jf.at(q + 2, 6)], CO, mf, { dark: 0, light: 3 });
  // the point of the elbow, out behind the bend, the cloth pulled tight over it
  const eo = Ju.at(UA + 1.6, -ls * 2.2), el = sculpt(L, (M) => { M.ellipse(a.el[0], a.el[1], 5.6, 5.4, ON); M.poly([Ju.at(UA - 4, -ls * 6), eo, Jf.at(3, -lf * 6.4), a.el], ON); }, CO, cloth(2.2, (far ? 0.5 : 0.54) + b, { dome: 0.14 }));
  if (!far) { inlay(L, mu, (im) => im.poly(Ju.pts([[2, ls * 6.6], [UA * 0.5, ls * 7], [UA - 1, ls * 6], [UA - 2, ls * 4.4], [UA * 0.5, ls * 5], [2, ls * 4.8]]), CO[4]));      // the top of the sleeve, in the light
    inlay(L, mf, (im) => im.poly(Jf.pts([[2, lf * 6], [FA - 11, lf * 4.4], [FA - 12, lf * 2.8], [2, lf * 4.4]]), CO[3])); }
  if (!far) { inlay(L, el, (t) => t.rect(Math.round(a.el[0]) - 2, Math.round(a.el[1]) - 2, 5, 5, LN[2])); stitch(L, [a.el[0] - 2, a.el[1] - 3], [a.el[0] + 3, a.el[1] - 3], HP, el, 2); }
  const cf = sculpt(L, Jf.pts(lathe([[FA - 11, 6.4], [FA - 6, 7]])), CO, cloth(1.6, 0.62 + b));
  if (!far) engrave(L, [Jf.at(FA - 6.4, -6.4), Jf.at(FA - 6.4, 6.4)], CO, cf, { dark: 0, lip: false });   // the turned cuff's edge
  if (!far) rivets(L, [Jf.at(FA - 9, 2)], BZ, cf);
  // the wrist: two bones and a tendon, grey
  const wr = sculpt(L, Jf.pts(lathe([[FA - 6.5, 3.4], [FA - 1, 3.2]])), SK, cloth(1.4, 0.5 + b));
  engrave(L, [Jf.at(FA - 6, 0.4), Jf.at(FA - 1, 0.4)], SK, wr, { dark: 1, lip: false });
  hand(L, a.el, a.hand, far, W, s, style);
}
// the cape's fall over a shoulder: the oilcloth capelet hangs from the collar over the top of the arm in S folds, its hem
// torn; it hangs by its own weight (a raised arm only lifts it so far) and lags behind him (sway, flare)
function capeFlap(L, a, far, flare = 0, g = null, sw = 0) {
  const u2 = g ? g.u2 : [0, -1], f2 = g ? g.f2 : [1, 0], ad = unit(a.sh, a.el), w0 = [0, 1];
  const k = Math.max(0, Math.min(0.42, (ad[1] < 0.2 ? 0.42 : 0.3))), d0 = [lerp(w0[0], ad[0], k), lerp(w0[1], ad[1], k)], dl = Math.hypot(d0[0], d0[1]) || 1, d = [d0[0] / dl, d0[1] / dl];
  const lag = [-(sw * 1.3 + flare * 1.1), -flare * 0.4], dk = far ? 0.8 : 1;
  const tb = add(add(a.sh, f2, -9), u2, 4), tm = add(a.sh, u2, 3.2), tf = add(add(a.sh, f2, 7), u2, 2.4);
  const hb = add(add(tb, d, 21 * dk), lag), hm = add(add(tm, d, 25 * dk), lag, 0.7), hf = add(add(tf, d, 18 * dk), lag, 0.4);
  // the folds are not alike: gathered tight at the back of the shoulder (two run into one there), one broad fall over its
  // front, the points spaced unevenly along the collar and the hem
  const m = drape(L, [tb, lerpP(tb, tm, 0.28), tm, tf], [hb, lerpP(hb, hm, 0.62), hm, hf], HT, { folds: 1.8, depth: 0.5, base: far ? 0.38 : 0.6, phase: 0.2 + sw * 0.06 + (far ? 0.4 : 0), lean: 0.3, turn: 0.24, fall: 0.12, rag: 5, seed: far ? 3 : 9 });
  // the broad plane of the oilcloth over the front of the shoulder, turned to the light, and its sheen
  if (!far) inlay(L, m, (im) => { const a0 = lerpP(tm, tf, 0.25), a1 = add(tf, d, 1), b1 = add(lerpP(hm, hf, 0.9), d, -7), b0 = add(lerpP(hm, hf, 0.35), d, -9); im.poly([a0, a1, b1, b0], HT[3]); const q0 = add(lerpP(tm, tf, 0.55), d, 2), q1 = add(lerpP(hm, hf, 0.7), d, -11); im.line(Math.round(q0[0]), Math.round(q0[1]), Math.round(q1[0]), Math.round(q1[1]), HT[4]); });
  if (!far) stitch(L, add(tb, d, 2), add(tf, d, 2), HP, m, 3);
}
const lerpP = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
// the cape down his back, over the hump: it lags a beat behind him and its hem is in rags
function cape(L, g, p) {
  const sw = p.sway || 0, fl = p.flare || 0, top = [g.at(D.T + 3, -9), g.at(D.T + 2, 0), g.at(D.T - 4, 8)];
  const hem = [add(g.at(4, -21), [-sw * 2.6 - fl * 1.3, -fl * 0.6]), add(g.at(13, -10), [-sw * 1.5 - fl * 0.5, 0]), add(g.at(26, 7), [-sw * 0.5, 0])];
  const m = drape(L, top, [hem[0], lerpP(hem[1], hem[2], 0.3), hem[2]], HT, { folds: 1.4, depth: 0.5, base: 0.6, phase: 0.36 + sw * 0.05, lean: 0.4, turn: 0.26, rag: 7, seed: 5 });
  stitch(L, add(g.at(D.T - 2, -8), [0, 2]), add(g.at(D.T - 6, 5), [0, 2]), HP, m, 3);
}
// the coat's skirts behind the legs: long, to the calf, torn to ribbons at the hem; the lining shows where it turns
function tail(L, g, p) {
  const sw = p.sway || 0, fl = p.flare || 0, top = [g.at(4, -12), g.at(3, 4)], lo = Math.max(g.legN.ankle[1], g.legF.ankle[1]) - 22, bx = Math.min(g.legN.ankle[0], g.legF.ankle[0], g.hip[0] - 6);
  const h0 = [bx - 12 - sw * 2 - fl, lo - 3 - fl * 0.4], h1 = [Math.max(bx + 12, g.hip[0] + 4) - sw, lo + 2];
  drape(L, [top[0], lerpP(top[0], top[1], 0.3), top[1]], [h0, lerpP(h0, h1, 0.68), h1], CO, { folds: 1.3, depth: 0.44, base: 0.34, phase: 0.4 + sw * 0.04, lean: 0.5, lining: LN, rag: 10, seed: 2 });
}
// the skirts over the thighs to the knee, open down the front
function skirt(L, g, p) {
  const sw = p.sway || 0, kn = g.legN.knee, kf = g.legF.knee, top = [g.at(3, -11), g.at(2, 0), g.at(3, 10.4)];
  const front = Math.max(kn[0], kf[0]) + 5, back = Math.min(kn[0], kf[0]) - 8, ky = Math.max(kn[1], kf[1]) - 3;
  const m = drape(L, top, [[back - sw * 1.2, ky + 2], [back + (front - back) * 0.66 - sw * 0.7, ky + 5], [front - sw * 0.4, ky - 3]], CO, { folds: 1.4, depth: 0.5, base: 0.5, phase: 0.16 + sw * 0.05, lean: 0.4, lining: LN, rag: 5, seed: 7 });
  // one long tear up from the hem, the lining dark in it
  { const tx = back + (front - back) * 0.42 - sw * 0.8, ty = ky + 4; L.poly([[tx - 1.6, ty + 2], [tx + 0.4, ty - 12], [tx + 2, ty + 2]], (x, y) => (m.a(x, y) ? LN[0] : 0)); }
  // the front edge, where it has lost its buttons: a turned facing a step lighter, down to the hem
  const e0 = g.at(2, 8), e1 = [front - 5 - sw * 0.5, ky - 4];
  engrave(L, [e0, [lerp(e0[0], e1[0], 0.5) + 1.5, lerp(e0[1], e1[1], 0.5)], e1], CO, m, { dark: 0, light: 4 });
  // a patch tacked on over the thigh
  const q = add(g.at(-9, -3), [-sw * 0.4, 0]); inlay(L, m, (t) => { t.rect(Math.round(q[0]) - 4, Math.round(q[1]) - 3, 8, 7, LN[2]); t.rect(Math.round(q[0]) - 4, Math.round(q[1]) - 3, 8, 1, LN[3]); }); stitch(L, [q[0] - 4, q[1] + 4], [q[0] + 4, q[1] + 4], HP, m, 3);
}
// the grave-bell: old bronze, green at the lip, a wooden grip. q = where it is held or hung, sw = the way its mouth points
function bell(L, q, sw = 0, k = 1) {
  const J = joint(q, sw, 5), h = 12 * k;
  sculpt(L, J.pts(lathe([[-5 * k, 1.4], [0, 1.6]])), WD, { bevel: 1, base: 0.6 });
  const m = sculpt(L, J.pts(lathe([[0, 2.2 * k], [2 * k, 4 * k], [h * 0.55, 4.8 * k], [h * 0.8, 6 * k], [h, 8 * k]])), BZ, { bevel: 2 * k, base: 0.56, contrast: 0.5, spec: true, specAt: 0.8 });
  engrave(L, [J.at(2.4 * k, -5 * k), J.at(2.4 * k, 5 * k)], BZ, m, { dark: 2, light: 6 });
  inlay(L, m, (im) => { for (const t of [-6.4, -2.6, 2.4, 5.6]) { const q = J.at(h - 1 - (Math.abs(t) > 5 ? 0.6 : 0), t * k); im.rect(Math.round(q[0]) - 1, Math.round(q[1]), 2, 2, VG[1]); im.px(Math.round(q[0]), Math.round(q[1]), VG[2]); } });   // green at the lip, in crusts
  const c = J.at(h + 1.6, 0); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 1, 2 + (k > 1 ? 1 : 0), 2 + (k > 1 ? 1 : 0), BZ[5]); L.px(Math.round(c[0]) - 1, Math.round(c[1]) - 1, BZ[6]);   // the clapper
}
// the coat from the rope at his waist to the collar: the hump, the lapels, what buttons are left, a patch, the rope belt,
// the bell and the keys on it, the coil of coffin rope at his back
function torso(L, g, p) {
  const sw = p.sway || 0;
  // the coil of rope hung at the back of the belt
  { const c = add(g.at(-4, -11), [-sw * 0.8, 0]), x = c[0], y = c[1] - 7;
    // each turn hangs from the hook and sags into a long drop, the turns not quite over one another
    for (const [dx, w, h, k] of [[-2.4, 5, 14, 0], [2.2, 5.6, 16.5, 1]]) { const pts = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI * 2, r = Math.sin(a / 2); pts.push([x + dx + Math.sin(a) * w * (0.7 + 0.3 * r) - sw * 0.3 * r, y + (1 - Math.cos(a)) * h * 0.5 + r * 1.2]); } rope(L, pts, HP, 3); }
    L.rect(Math.round(x) - 1, Math.round(y) - 2, 3, 3, IR[2]); L.px(Math.round(x), Math.round(y) - 2, IR[4]); }   // the hook
  const body = sculpt(L, [g.at(-2, -11), g.at(8, -12.6), g.at(18, -15), g.at(27, -17), g.at(35, -16), g.at(41, -12), g.at(45, -6), g.at(45, 4), g.at(41, 9.6), g.at(33, 11.6), g.at(24, 11.4), g.at(12, 10.6), g.at(-2, 10)], CO, cloth(6, 0.42, { dome: 0.26, contrast: 0.54 }));
  // the near forearm's shadow, cast down onto the coat below it
  { const A = g.armN, sh = (q) => [q[0] - 2, q[1] + 4]; inlay(L, body, (im) => { im.poly([sh(add(A.el, [0, -3])), sh(add(A.hand, [0, -3])), sh(add(A.hand, [0, 3])), sh(add(A.el, [0, 3]))], CO[1]); }); }
  // the seam down the back of the hump, and the pull of the cloth across it
  engrave(L, [g.at(6, -7), g.at(20, -10), g.at(32, -9)], CO, body, { dark: 0, light: 3 });
  for (const u of [12, 20]) engrave(L, [g.at(u, -15), g.at(u + 3, -6)], CO, body, { dark: 1, lip: false });
  // the lapel, turned back and worn pale along its edge
  const lp = sculpt(L, [g.at(43, 5), g.at(39.6, 9.8), g.at(30, 11.8), g.at(19, 11.4), g.at(21, 7), g.at(32, 5.2)], CO, cloth(1.8, 0.64));
  engrave(L, [g.at(42, 4.6), g.at(32, 5), g.at(21, 7)], CO, lp, { dark: 0, light: 5 });
  rivets(L, [g.at(30, 8.6), g.at(23, 8.8)], BZ, lp);                                              // two buttons left of six
  for (const u of [16, 10]) { const q = g.at(u, 8); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, CO[0]); }   // and the holes of the others
  // a patch over the ribs, sewn with twine
  { const m2 = sculpt(L, [g.at(21, -6), g.at(21, 3), g.at(12, 4), g.at(11.4, -5)], LN, cloth(1.2, 0.56)); stitch(L, g.at(20, -5), g.at(20, 2), HP, m2, 3); stitch(L, g.at(12.6, -4), g.at(12.6, 3), HP, m2, 3); }
  // the rope belt, twice round, knotted at the front with its ends hanging
  rope(L, [g.at(6, -12.4), g.at(5, 0), g.at(6, 10.6)], HP, 2); rope(L, [g.at(2.6, -11.6), g.at(1.8, 0), g.at(2.6, 10)], HP, 2);
  { const k = g.at(4, 9.6); L.rect(Math.round(k[0]) - 2, Math.round(k[1]) - 2, 5, 5, HP[3]); L.rect(Math.round(k[0]) - 1, Math.round(k[1]) - 2, 3, 2, HP[4]); L.px(Math.round(k[0]) + 1, Math.round(k[1]) + 1, HP[1]);
    rope(L, [k, [k[0] + 2 - sw, k[1] + 9], [k[0] + 1 - sw * 1.6, k[1] + 15]], HP, 2); rope(L, [k, [k[0] - 2 - sw, k[1] + 7]], HP, 2); }
  // the keys of every vault on the road
  { const k = add(g.at(1, -5), [-sw * 0.5, 2]), x = Math.round(k[0]), y = Math.round(k[1]); sculpt(L, (M) => { M.ellipse(x, y, 2.6, 2.6, ON); hole(M, x, y, 1.2, 1.2); }, IR, { bevel: 1, base: 0.36 });
    // two keys on the ring, hanging askew: a dull brass bow, a dark iron shank, a toothed bit
    for (const [dx, l, sk] of [[-3, 8, -1], [1, 11, 1]]) { const x1 = x + dx - Math.round(sw * 0.6), y1 = y + 2; sculpt(L, (M) => { M.ellipse(x1 + 0.5, y1 + 1.5, 2, 1.6, ON); hole(M, x1 + 0.5, y1 + 1.5, 0.7, 0.5); }, BR, { bevel: 1, base: 0.36 });
      for (let j = 3; j < l; j++) L.px(x1 + Math.round((j / l) * sk), y1 + j, IR[j % 4 === 0 ? 2 : 1]); const bx = x1 + sk; L.rect(bx + 1, y1 + l - 3, 2, 1, IR[2]); L.rect(bx + 1, y1 + l - 1, 1, 2, IR[1]); } }
  // the high collar, turned up against the cold
  const cl = sculpt(L, [g.at(40, -12), g.at(48, -11.6), g.at(51.6, -4), g.at(49, 5), g.at(43, 9), g.at(39, 6)], CO, cloth(2.4, 0.56));
  engrave(L, [g.at(48, 4), g.at(42, 7.6)], CO, cl, { dark: 0, light: 5 });
  if (!p.bell) bell(L, add(g.at(2, 7.6), [0, 1]), 2 - sw * 5, 1);
}
// the hat: felt gone green with mould, the crown slumped and dented, a cord twice round it, and a brim as wide as his
// shoulders that droops before and behind and is torn at the back. On the brim before the crown stands his candle: a
// brass cup riveted through the felt, the stub guttering in it, its wax run over the cup's lip and down off the brim's
// edge in a long drip. J = the head's frame (s up the neck, t toward the face); returns the wick
const HAIR = Z.hair, BR = E.bronze, HF = 1.22;   // the face is drawn at HF px a unit
function hat(L, J, o = {}) {
  const at = (s, t) => J.at(s, t), px = (s, t) => { const c = J.at(s, t); return [Math.round(c[0]), Math.round(c[1])]; };
  // the crown: soft, slumped forward, a dent across its top where it has fallen in
  const cr = sculpt(L, J.pts([[17.6, -10.4], [17.8, 9.4], [21.6, 10.2], [26, 9.2], [29.4, 6.2], [30.4, 2.4], [29.2, -0.6], [30.6, -3.6], [30.2, -7.6], [27.6, -10.6], [22.6, -11.8]]), HT, cloth(3.2, 0.5, { dome: 0.3, contrast: 0.62,
    fn: (x, y, v) => { const [s, t] = J.st(x, y); return v + (Math.abs(t - 1.4 + (s - 26) * 0.5) < 1.3 && s > 24.5 ? -0.24 : 0) + (s < 21 ? -0.06 : 0); } }));
  engrave(L, [at(29.4, -3.2), at(26.6, -1.2), at(25.2, 2.6)], HT, cr, { dark: 0, light: 4 });          // where the crown has fallen in
  engrave(L, [at(27.6, 6.8), at(24.6, 8.4)], HT, cr, { dark: 1, lip: false });
  engrave(L, [at(28.4, -8.6), at(24, -9.8)], HT, cr, { dark: 1, lip: false });
  // mould on the felt, in clusters
  for (const [s, t, w] of [[23.4, -6.6, 4], [27.4, 2.6, 3]]) { const [x, y] = px(s, t); inlay(L, cr, (im) => { im.rect(x, y, w, 2, GR[2]); im.rect(x + 1, y, w - 2, 1, GR[3]); }); }
  // the band: a cord twice round, knotted at the back with its ends hanging
  inlay(L, cr, (im) => im.poly(J.pts([[18, -11.4], [18.2, 10.4], [21.6, 10.2], [21.4, -11.6]]), HT[1])); rope(L, [at(19.6, -11.2), at(19.8, 0), at(19.4, 9.8)], HP, 2);
  { const k = at(20, -11.6); rope(L, [k, at(14.6, -14.4), at(11.4, -14)], HP, 1); }
  // the brim: a long low form seen almost edge-on, its upper face lit, its underside in the dark; it droops before and
  // behind the crown, and its back edge is torn
  const top = [[-25, 11.4], [-21, 14.8], [-13, 17.4], [0, 18.6], [9, 18.4], [16, 17.2], [21.4, 14.6], [25.6, 10.8]];   // [t, s] along its upper edge
  const th = (t) => 3.4 + (1 - Math.abs(t) / 26) * 1.8;   // felt as thick as a thumb, thinning to its edge
  const poly = [...top.map(([t, s]) => [s, t]), ...top.slice().reverse().map(([t, s]) => [s - th(t), t + (t > 0 ? -0.6 : 0.6)])];
  const bm = sculpt(L, J.pts(poly), HT, { bevel: 1.2, base: 0.5, contrast: 0.5 });
  const band = (s0, s1, c, keep = () => true) => { const T = top.filter(([t]) => keep(t)); inlay(L, bm, (im) => im.poly(J.pts(T.map(([t, s]) => [s - s0(t), t]).concat(T.slice().reverse().map(([t, s]) => [s - s1(t), t]))), c)); };
  band((t) => th(t) - 1.6, (t) => th(t) + 0.4, HT[0]);                                       // the underside, in his shadow
  band((t) => th(t) - 2.6, (t) => th(t) - 1.4, HT[1], (t) => t > -22);                         // its turned edge
  band(() => -0.4, () => 1.2, HT[3], (t) => t > -20 && t < 24);                               // the upper face, toward the light
  band(() => -0.4, () => 0.5, HT[4], (t) => t > -12 && t < 19);                               // the moon along its crest
  // torn at the back: a ragged notch out of the brim and a flap of felt hanging from it
  { const n = J.pts([[11.4 + 1, -23.6], [14.4, -20.2], [9.6, -18.4]]); L.poly(n, (x, y) => { if (L.in(x, y)) L.d[y * L.w + x] = 0; return 0; }); const fq = J.pts([[13.6, -18.6], [9, -17.2], [6.6, -18.8], [11, -20]]); sculpt(L, fq, HT, { bevel: 1, base: 0.3 }); }
  if (o.noCandle) return null;
  // the candle-cup: a brass dish with a lip, riveted to the brim before the crown, a ring for the thumb on its far side
  const c = at(18.4, 14.2), x = Math.round(c[0]), y = Math.round(c[1]);
  sculpt(L, [[x - 4, y - 2], [x + 4, y - 2], [x + 3, y + 1], [x - 3, y + 1]], BR, { bevel: 1, base: 0.62, contrast: 0.5, spec: true, specAt: 0.7 });
  L.hline(x - 4, x + 4, y - 2, BR[5]); L.px(x + 4, y - 2, BR[6]); L.hline(x - 3, x + 3, y + 1, BR[2]);
  L.rect(x - 6, y - 2, 2, 2, BR[3]); L.px(x - 6, y - 2, BR[5]);                                        // the ring
  // the stub, guttered: taller on its far side, a hollow at the wick, the wax run over the lip and off the brim
  L.rect(x - 1, y - 9, 3, 7, WX[1]); L.rect(x - 1, y - 9, 1, 7, WX[0]); L.rect(x + 1, y - 9, 1, 6, WX[2]); L.px(x + 1, y - 10, WX[1]); L.px(x - 1, y - 10, WX[1]);
  L.rect(x + 2, y - 5, 1, 4, WX[2]); L.rect(x + 3, y - 2, 1, 3, WX[1]); L.rect(x + 3, y + 1, 1, 3, WX[1]); L.px(x + 3, y + 4, WX[0]);   // a run down the near side, over the lip, off the brim
  L.rect(x - 3, y - 3, 2, 1, WX[1]); L.px(x - 2, y - 4, WX[2]);
  L.px(x, y - 10, ER[1]); L.px(x, y - 11, ER[2]);                                                       // the wick
  return [x, y - 11];
}
// the head: long, dead, grey. Under the brim's shadow a heavy brow over a pit of an eye with one point of light in it; a
// long hooked nose and the cheekbone take the light below; the cheek fallen in under its bone, long teeth, a jaw that
// hangs (jaw: how far), an ear, lank black hair from under the hat, a root of beard. q = the top of the neck
function head(L, q, a, p) {
  const J = joint(q, a, 5), jw = p.jaw || 0, at = (s, t) => J.at(s * HF, t * HF), px = (s, t) => { const c = at(s, t); return [Math.round(c[0]), Math.round(c[1])]; }, P = (pts) => pts.map(([s, t]) => at(s, t));
  const st = (x, y) => { const [s, t] = J.st(x, y); return [s / HF, t / HF]; }, sw = p.sway || 0;
  // the hair behind: lank black hanks from under the hat to the collar, left behind when he moves
  for (const [t0, l, w, k] of [[-9.4, 17, 3.2, 0.5], [-6.6, 19, 3.6, 0.62], [-3.8, 15, 3, 0.44]]) {
    const a0 = at(16, t0), lag = [-sw * 1.2 - J.u[0] * 0, 0], b0 = add(at(16 - l * 0.55, t0 - 2.4), lag, 0.5), c0 = add(at(16 - l, t0 - 3.6), lag);
    ribbon(L, [a0, b0, c0], [w, w * 0.9, 1.4], (s2, u) => tone(HAIR, k + s2 * 0.22 - (u > l * 0.7 ? 0.2 : 0) + ((Math.floor(u / 3) & 1) ? 0.12 : 0)), { flat: true });
  }
  // the lower jaw, hinged under the ear: long, and when it hangs it swings down about that hinge (it is not slid), so the
  // mouth opens as a wedge from the corner, wide at the front
  const HG = [5.2, -1.6], th = Math.min(3, jw) * 8 * Math.PI / 180, cs = Math.cos(th), sn = Math.sin(th);
  const rot = ([s, t]) => { const ds = s - HG[0], dt = t - HG[1]; return [HG[0] + ds * cs - dt * sn, HG[1] + ds * sn + dt * cs]; };
  const jawS = (jw > 0.4 ? [[8.6, -2.4], [5.6, 2.8], [5.4, 6], [5.7, 10.4], [4.6, 10.6], [3.2, 9.8], [2.8, 8], [3, 5], [3.8, 1.6], [5.2, -0.6]] : [[8.6, -2.4], [7.4, 4], [5, 9.4], [2.4, 10.4], [-0.6, 9.6], [-1.4, 6], [0.6, 1.4], [4.4, -1.4]]).map(rot);
  const jm = sculpt(L, P(jawS), SK, cloth(1.6, jw > 0.4 ? 0.28 : 0.36, { contrast: jw > 0.4 ? 0.36 : 0.5 }));
  engrave(L, [at(...rot([4.4, -0.8])), at(...rot([2.8, 5.4]))], SK, jm, { dark: 1, lip: false });          // the line of the jaw, under the light
  if (jw > 0.4) { const c0 = P([rot([4.6, 9.8]), rot([3.6, 9.2]), rot([3.4, 7.4]), rot([4.2, 6.6])]); L.poly(c0, (x, y) => (jm.a(x, y) ? SK[3] : 0)); }   // the chin takes the light
  // the beard: a root of it off the chin, black and grey
  { const ch = at(...rot([jw > 0.4 ? 3.4 : -0.6, 7])); ribbon(L, [ch, add(ch, [-2 - sw, 5]), add(ch, [-4 - sw * 1.5, 9])], [4, 3, 1.4], (s2, u) => tone(HAIR, 0.5 + s2 * 0.2 + ((Math.floor(u / 2) & 1) ? 0.16 : -0.06)), { flat: true }); }
  // the skull and the face, in the shadow of the brim: the brow juts, the socket sinks under it, the nose hooks out and
  // down, the lip recedes. Dark planes with the light only on what stands out into it: the cheekbone, the ridge of the
  // nose, the chin, the point of the brow
  const face = [[4.2, -3.6], [9.4, -5.8], [14, -8.6], [19, -8.8], [21.6, -5], [21.8, 3.2], [20.8, 8.6], [19.2, 11.2], [17.4, 11.6], [15.8, 9.2], [14.6, 9.8], [12.8, 12.6], [10.8, 16], [9, 17.6], [7.8, 16.4], [8.2, 13.4], [7, 12.2], [5.8, 11.6], [4.8, 10.2], [3.6, 9.4], [3.8, 4]];
  if (jw > 0.4) face.splice(face.length - 5, 5, [7, 12.2], [6.2, 11], [6, 6], [5.6, 2.8], [5.2, 0.4]);   // the jaw has swung down from under the upper lip
  const shade = (s, t) => s > 12.2 + (t - 6) * 0.3;   // under the brim's shadow
  // the planes of a gaunt old face, each its own tone and none of them wide: the temple and the side of the skull under
  // the brim, the cheekbone in the light, the hollow under it, the long muscle of the jaw, the fold beside the mouth
  const sk = sculpt(L, P(face), SK, { bevel: 1, base: 0.36, contrast: 0.2,
    fn: (x, y, v) => { const [s, t] = st(x, y);
      if (shade(s, t)) return t < 2 ? 0.2 : 0.26 + (((t * 0.9 + s * 0.4) | 0) % 4 === 0 ? -0.1 : 0);        // under the brim: the temple and the brow, a crease or two
      if (t < -2) return 0.3 + (s < 8 ? -0.08 : 0);                                                         // the back of the jaw, under the ear
      if (t < 3) return 0.42 - ((s * 0.7 + t) | 0) % 5 === 0 ? 0.3 : 0.4;                                   // the jaw's long muscle, its fibres
      return v; } });
  const plane = (pts, c, keep) => L.poly(P(pts), (x, y) => (sk.a(x, y) && (!keep || keep(...st(x, y))) ? c : 0));
  // the hollow of the cheek under its bone
  plane([[10.4, 2], [10.8, 9], [8.6, 10.4], [6.6, 7.2], [6.8, 1.6]], SK[1]);
  plane([[9.2, 3.4], [9.4, 7.8], [8.2, 8.6], [7.4, 5.2], [7.8, 3]], SK[0]);
  // the cheekbone: a ridge from under the eye back toward the ear, the brightest of him
  plane([[12.9, 1.4], [13, 10.2], [11.6, 11.6], [10.8, 8.4], [11, 0.8]], SK[3]);
  plane([[12.7, 4.6], [12.8, 10], [11.9, 10.6], [11.4, 6]], SK[4]);
  plane([[12.6, 7.6], [12.7, 9.8], [12.1, 10.1], [11.9, 8.2]], SK[5]);
  // the long hooked nose: the ridge lit, dark under the hook, the wing and the nostril
  plane([[14.6, 9.8], [12.8, 12.6], [10.8, 16], [9.4, 17.2], [9.6, 15.6], [11.4, 12.8], [13.4, 10.2]], SK[4]);
  plane([[11, 15.8], [9.8, 17.4], [9.6, 16.4]], SK[5]);
  plane([[9.6, 12], [8.8, 15.8], [8.2, 13.4], [7.6, 12.4], [8.6, 11.4]], SK[1]);
  engrave(L, [at(10.6, 11.4), at(7.2, 9.6)], SK, sk, { dark: 0, lip: false });                          // the fold from the nose to the mouth
  // the chin juts and takes the light; the jaw's edge under it
  plane([[4.8, 9.8], [3.8, 9.6], [3.4, 7.6], [4.2, 6.4]], SK[3]);
  engrave(L, [at(4.2, -2.6), at(3.6, 6)], SK, sk, { dark: 0, lip: false });
  // the pit of the eye under the brow; the point of the brow catches what light gets under the brim
  plane([[17.8, 9.4], [17.6, 4.4], [15.2, 3.6], [13.6, 6.2], [14.4, 9.6], [16.2, 10.4]], SK[0]);
  plane([[19.6, 9.6], [19.2, 11.2], [17.4, 11.6], [18.2, 9.8]], SK[3]);
  const [ex, ey] = px(15.8, 7.4);
  if (p.eye === 'shut') L.rect(ex - 1, ey, 3, 1, SK[2]); else { L.rect(ex - 1, ey - 1, 2, 2, Z.eye); L.px(ex - 1, ey - 1, EYE1); }
  // the mouth: a dark slot under the receding lip; when the jaw hangs it is a wedge from the corner of the mouth, and a
  // few long yellow teeth of uneven length hang in it from the upper jaw, two stand up from the lower
  if (jw > 0.4) {
    const m0 = [[5.9, 3], [6.2, 11], ...[[5.6, 10.2], [5.4, 6], [5.6, 2.8]].map(rot)];
    L.poly(P(m0), VOID); { const g = P([[5.9, 3.6], [6.1, 8], rot([5.5, 7]), rot([5.6, 3.4])]); L.poly(g, ER[1]); }   // the gum and the throat at the back
    for (const [t, l, w] of [[5.6, 1.4, 1], [7.8, 2.6, 2], [9.6, 1.7, 1]]) { const a0 = px(6.1, t), a1 = px(6.1 - l, t); L.line(a0[0], a0[1], a1[0], a1[1], BN[2]); if (w > 1) { L.line(a0[0] + 1, a0[1], a1[0] + 1, a1[1], BN[1]); } L.px(a0[0], a0[1], BN[3]); }
    for (const [t, l] of [[6.8, 1.4], [9, 1.1]]) { const b0 = px(...rot([5.5, t])), b1 = px(...rot([5.5 + l, t])); L.line(b0[0], b0[1], b1[0], b1[1], BN[1]); L.px(b1[0], b1[1], BN[2]); }
  } else { engrave(L, [at(5.6, 4.6), at(5.8, 10.6)], SK, null, { dark: 0, lip: false }); for (const t of [6.4, 8.6]) { const [x, y] = px(5.9, t); L.rect(x, y, 1, 2, BN[2]); L.px(x, y, BN[3]); } }
  // the ear, cupped, a dark hollow in it
  { const em = sculpt(L, P([[13.4, -3], [14.4, -1], [12.6, 0.6], [9.6, 0.4], [8.4, -1.4], [9.6, -3.2]]), SK, cloth(1, 0.38, { contrast: 0.3 })); engrave(L, [at(12.6, -1.4), at(10, -1.2)], SK, em, { dark: 0, lip: false }); }
  let wick = null; if (p.hat !== false) wick = hat(L, J.sub(HF * 21.6 - 22, 0));
  else {   // bare: the pate grey and blotched, the lank hair hanging from round the back of it
    // a bald crown, domed, the moon along it; blotches of the grave on it; the lank hair hangs in a fringe from round its
    // back, and the brow ridge stands out over the shut socket
    const pm = sculpt(L, P([[15.6, -9.6], [19.6, -9.4], [22.6, -6.8], [24.2, -1.6], [23.6, 3.4], [21.8, 7], [19.4, 8.8], [17.6, 9.4], [16.4, 3]]), SK, cloth(2.4, 0.5, { dome: 0.34, contrast: 0.56 }));
    for (const [s0, t0] of [[21.4, -3.4], [19.8, 2.2], [22.6, 0.8]]) { const [x, y] = px(s0, t0); inlay(L, pm, (im) => { im.rect(x, y, 2, 1, SK[1]); im.px(x + 1, y + 1, SK[1]); }); }
    for (const [t0, l] of [[-9.6, 9], [-8, 11], [-6.2, 8], [-4.6, 6]]) { const a0 = at(17.4 - (t0 + 9.6) * 0.1, t0), b0 = at(17.4 - l, t0 - 1.6); ribbon(L, [a0, b0], [2.4, 1.2], (s2) => tone(HAIR, 0.42 + s2 * 0.2), { flat: true }); }
    engrave(L, [at(19.8, 9.2), at(17.4, 11.2)], SK, null, { dark: 0, lip: false });
  }
  return { J, wick, eye: [ex, ey] };
}
// the grave spade: a crutch grip pinned through, an ash haft bound with rag where the hand goes, two iron langets riveted
// down it into a socket, and a broad pointed blade: a rolled tread along each shoulder, a rib down the middle, rust in
// the shoulders, an edge worn bright and nicked. o.earth: a load of grave on it
function spade(L, sp, o = {}) {
  const J = joint(sp.b, sp.a, 2), H = D.HAFT, BL = D.BLADE;
  haft(L, J, 1, H - 8, 2.3, WD, { bands: [H - 26, H - 17], bandR: IR, bandW: 1.2 });
  grip(L, J, 13, 27, 2.8, RG, { pitch: 4 });
  sculpt(L, J.pts(lathe([[2.6, 3.2], [5.4, 3]])), IR, { bevel: 1, base: 0.62, spec: true });                                   // the ferrule
  const tg = sculpt(L, J.pts([[-3, -8.4], [-0.4, -9], [2.6, -7.6], [2.6, 7.6], [-0.4, 9], [-3, 8.4], [-3.8, 0]]), WD, { bevel: 1.6, base: 0.62, contrast: 0.46 });
  rivets(L, [J.at(-1, -1)], IR, tg);
  const so = sculpt(L, J.pts(lathe([[H - 12, 2.8], [H - 3, 3.8], [H + 3, 5.4]])), IR, { bevel: 1.6, base: 0.6, contrast: 0.46, spec: true });
  rivets(L, [J.at(H - 10, -1), J.at(H - 4, -1)], ST, so);
  const prof = [[H, 9.6], [H + 1.6, 11], [H + 5, 10.8], [H + 14, 10], [H + 20, 7.6], [H + 24.6, 4], [H + BL, 0.7]];
  const bm = sculpt(L, J.pts(lathe(prof)), IR, { bevel: 2.6, base: 0.62, contrast: 0.42, core: true });
  for (const [s, t, w] of [[H + 16, 9.6, 3], [H + 22.6, -5.6, 2]]) { const q = J.at(s, t); for (const im of [L, bm]) im.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, w, 2, 0); }   // two nicks in the edge, not alike
  const up = J.n[1] < 0 ? 1 : -1;   // which side of the blade is its upper edge as it is held
  trim(L, bm, ST.slice(2), { w: 1.8, base: 0.62, only: (x, y) => { const [s0, t0] = J.st(x, y); return s0 > H + 4.5 && (t0 * up > -1 || s0 > H + BL - 5); } });   // the edge worn bright: on the upper edge and the point
  // the treads: the shoulders rolled over for the boot
  for (const f of [-1, 1]) sculpt(L, J.pts([[H - 0.6, f * 4.6], [H - 0.6, f * 11.4], [H + 2.4, f * 11.4], [H + 2.4, f * 4.6]]), IR, { bevel: 1, base: 0.74, spec: true });
  // the rib, raised: a lit line with its shadow beside it
  const lit = J.n[1] < 0 ? 1 : -1; L.poly(J.pts([[H + 2.6, -1.2], [H + 17, -0.8], [H + 19, 0], [H + 17, 0.8], [H + 2.6, 1.2]]), (x, y) => (bm.a(x, y) ? (J.st(x, y)[1] * lit > 0 ? IR[5] : IR[2]) : 0));
  // rust blooming in the shoulders and along the rib
  // rust: blooms eaten into the iron in the shoulders and along the rib, a dark pitted core and a ragged edge
  // rust: eaten into the iron where the blade meets the socket, under each langet, and run down beside the rib in a
  // streak; brown, darkest in its pits, never on the worn edge
  for (const [s0, t0, r, sd] of [[H + 3.6, -5.6, 2.8, 1], [H + 4.6, 5.2, 2.2, 2]]) inlay(L, bm, (im) => {
    for (let ds = -r - 1; ds <= r + 1; ds++) for (let dt = -r - 1; dt <= r + 1; dt++) { const d = Math.hypot(ds * 1.3, dt) + (hash(ds + 9, dt + 9, sd) - 0.5) * 1.6; if (d > r) continue; const q = J.at(s0 + ds, t0 + dt); im.px(Math.round(q[0]), Math.round(q[1]), d < r * 0.45 ? RU[0] : RU[1]); } });
  inlay(L, bm, (im) => { for (let ds = 0; ds < 11; ds++) { const q = J.at(H + 4 + ds, -2.2 - (ds > 6 ? 0.6 : 0)); im.px(Math.round(q[0]), Math.round(q[1]), ds % 4 === 1 ? RU[0] : RU[1]); } });
  if (o.earth) { const em = sculpt(L, J.pts([[H + 5, -8.6], [H + 12, -11], [H + 20, -8], [H + 23, -1], [H + 21, 6], [H + 13, 10.6], [H + 5, 9]]), DT, { bevel: 3, base: 0.56, contrast: 0.5, dome: 0.2 });
    for (const [s, t] of [[H + 10, -5], [H + 15, 3], [H + 9, 5]]) { const q = J.at(s, t); inlay(L, em, (im) => { im.rect(Math.round(q[0]), Math.round(q[1]), 3, 2, DT[4]); im.rect(Math.round(q[0]), Math.round(q[1]) + 2, 2, 1, DT[0]); }); } }
  return J;
}

// ---------------------------------------------------------------- the whole figure
const SM = PH.smear;
export function drawSexton(p, name = '') {
  const Fr = new Frame(FW, FH, OX, OY), g0 = solve(p, name), sunk = p.sunk || 0, T = (q) => Fr.P([q[0], q[1] + sunk]), sep = CO[0];
  const TA = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) }), TL = (l) => ({ root: T(l.root), knee: T(l.knee), ankle: T(l.ankle), pitch: l.pitch });
  const g = { ...g0, hip: T(g0.hip), at: (u, v) => T(g0.at(u, v)), legN: TL(g0.legN), legF: TL(g0.legF), armN: TA(g0.armN), armF: TA(g0.armF), neck: T(g0.neck), hq: T(g0.hq) };
  const spd = { b: T(g0.sp.b), a: g0.sp.a }, W = joint(spd.b, spd.a, 2), fl = p.flare || 0;
  const onHaft = (q) => { const u = dir(g0.sp.a); return (q[0] - g0.sp.b[0]) * u[0] + (q[1] - g0.sp.b[1]) * u[1]; };
  const wN = g0.gripN || p.fistN ? W : null, sN = g0.gripN ? g0.sp.hn : p.fistN ? onHaft(g0.armN.hand) : 0, wF = g0.gripF || p.fistF ? W : null, sF = g0.gripF ? g0.sp.hf : p.fistF ? onHaft(g0.armF.hand) : 0;
  let hd = null;
  if (p.only === 'marker') { Fr.part((L) => spade(L, spd, {}), { sep: INK }); Fr.part((L) => hat(L, joint(T(p.hatAt.q), p.hatAt.a, 5)), { sep: INK }); clipRow(Fr.img, Fr.oy + 1); rim(Fr.img, { up: 1, peak: true, cap: 1 }); Fr.finish(); return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: {} }; }
  if (p.smearB) Fr.part((L) => smear(L, p.smearB.map(T), p.smearW || 10, SM, { side: p.smearSide ?? 1 }));
  if (p.spBack && !p.noSpade) Fr.part((L) => spade(L, spd, p.spO || {}), { sep: INK });
  Fr.part((L) => { arm(L, g.armF, true, wF, sF, p.handF); capeFlap(L, g.armF, true, fl, g, p.sway || 0); }, { sep });
  if (p.bell) Fr.part((L) => bell(L, add(g.armF.hand, dir(p.bell.sw), 6), p.bell.sw, 1.5), { sep: INK });
  Fr.part((L) => tail(L, g, p), { sep });
  Fr.part((L) => leg(L, g.legF, true), { sep });
  Fr.part((L) => leg(L, g.legN, false), { sep, sepAll: true });
  Fr.part((L) => skirt(L, g, p), { sep });
  Fr.part((L) => torso(L, g, p), { sep, sepAll: true });
  Fr.part((L) => cape(L, g, p), { sep });
  Fr.part((L) => { const J = joint(T(add(g0.neck, g0.u2, -3)), g0.headA, 5); const nm = sculpt(L, J.pts([[0, -4.4], [9, -3.6], [10, 1.4], [6, 3.6], [0, 4.4]]), SK, cloth(1.4, 0.26, { contrast: 0.3 })); engrave(L, [J.at(9, -1.4), J.at(1, 1.6)], SK, nm, { dark: 0, lip: false }); hd = head(L, g.hq, g0.headA, p); }, { sep: SK[0], sepAll: true });
  if (!p.spBack && !p.noSpade) Fr.part((L) => spade(L, spd, p.spO || {}), { sep: INK });
  if (p.hatAt) Fr.part((L) => hat(L, joint(T(p.hatAt.q), p.hatAt.a, 5)), { sep: INK });
  Fr.part((L) => { arm(L, g.armN, false, wN, sN, p.handN); capeFlap(L, g.armN, false, fl, g, p.sway || 0); }, { sep, sepAll: true });
  if (p.clip !== false) clipRow(Fr.img, Fr.oy + 1 + (p.clipAt || 0));
  rim(Fr.img, { up: 1, peak: true, cap: 1 }); despeckle(Fr.img, { keep: (c) => c === Z.eye || c === EYE1 || c === BZ[6] || c === SK[5] });
  if (p.smear) { const L = Fr.layer(); smear(L, p.smear.map(T), p.smearW || 10, SM, { side: p.smearSide ?? 1 }); Fr.img.blit(L, 0, 0); }
  Fr.finish();
  const tip = add(g0.sp.b, dir(g0.sp.a), LEN), bladeC = add(g0.sp.b, dir(g0.sp.a), D.HAFT + D.BLADE * 0.5), off = (q) => [q[0], q[1] + sunk];
  const wick = hd && hd.wick && p.hat !== false && !p.snuffed ? [hd.wick[0] - Fr.ox, hd.wick[1] - Fr.oy] : 0, eye = hd ? [hd.eye[0] - Fr.ox, hd.eye[1] - Fr.oy] : 0;
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: { blade: off(bladeC), tip: off(tip), hand: off(g0.armN.hand), eye, head: off(g0.hq), hip: off(g0.hip), wick } };
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const BASE = { hip: [0, -69], lean: 14, curl: 22, nod: 4, fn: [8, 0, 0], ff: [-9, 0, 0], sway: 0, flare: 0 };
// the spade over his shoulder: the near hand low on the haft before his chest, the haft on the shoulder, the blade up behind
const SHOULDER = (dx = 0, dy = 0, a = 208) => ({ b: [30 + dx, -60 + dy], a, hn: 6, hf: null });
const pose = (o) => ({ ...BASE, sp: SHOULDER(), ...o });
const SP = (b, a, hn = 8, hf = 30) => ({ b, a, hn, hf });
const tipOf = (sp) => add(sp.b, dir(sp.a), LEN - 6);
// the path the blade swept between two holds of the spade, turning the way `way` says (-1: the angle falls)
function swept(s0, s1, way = -1, n = 10) {
  let a1 = s1.a; if (way < 0) while (a1 > s0.a) a1 -= 360; else while (a1 < s0.a) a1 += 360;
  return Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return add([lerp(s0.b[0], s1.b[0], t), lerp(s0.b[1], s1.b[1], t)], dir(lerp(s0.a, a1, t)), LEN - 8); });
}
export function anims() {
  const A = {};
  // ---- at rest: the breath goes through him (hips, hump, head), the skirts and the cape a beat behind it; he blinks
  A.idle = { loop: true, frames: [f(11, pose({})), f(11, pose({ hip: [0, -68.4], curl: 23, nod: 5, sway: 0.5, sp: SHOULDER(0, 0.6) })), f(11, pose({ hip: [0, -68], curl: 25, nod: 7, sway: 1, sp: SHOULDER(0, 1) })),
    f(11, pose({ hip: [0, -68], curl: 25, nod: 8, sway: 1.5, eye: 'shut', sp: SHOULDER(0, 1) })), f(11, pose({ hip: [0, -68.5], curl: 23, nod: 6, sway: 1, sp: SHOULDER(0, 0.6) })), f(11, pose({ sway: 0.4 }))] };
  // ---- the walk: a long heavy stride, the far arm swinging to the knee, the spade riding the shoulder. A planted foot
  // goes back seven pixels a frame, as the road does under him
  const FT = [[14, 0, -10, -14, 0, 18], [7, 0, 0, -6, -7, 10], [0, 0, 0, 4, -9, -4], [-7, 0, 8, 12, -3, -12], [-14, 0, 18, 14, 0, -10], [-6, -7, 10, 7, 0, 0], [4, -9, -4, 0, 0, 0], [12, -3, -12, -7, 0, 8]];
  const BOB = [-65, -67.5, -69, -67.5, -65, -67.5, -69, -67.5], SWG = [9, 5, -2, -8, -11, -6, 0, 6];
  A.walk = { loop: true, extra: { adv: [7, 7, 7, 7, 7, 7, 7, 7] }, frames: FT.map((q, i) => f(9, pose({ hip: [1, BOB[i]], lean: 17 + (i % 4 === 0 ? 3 : 0), curl: 22 + (i % 4 === 0 ? 2 : 0), nod: 4 + (i % 4 === 1 ? 2 : 0), fn: [q[0], q[1], q[2]], ff: [q[3], q[4], q[5]], sway: [2.4, 1.4, -0.6, -1.6, -2.4, -1.4, 0.6, 1.6][i],
    hF: [22 + SWG[i] * 1.5, -56 + Math.abs(SWG[i]) * 0.5], handF: 'claw', sp: SHOULDER([0, 0.5, 1, 0.5, 0, -0.5, -1, -0.5][i], BOB[(i + 7) % 8] + 69 + (i >= 4 ? 1 : 0), 208 + [2, 3, 1, -1, -2, -3, -1, 1][i]) }))) };
  // he limps: the stride onto the far foot (the hump's side) sinks deeper and tips him further over
  A.walk.frames.forEach((fr, i) => { if (i >= 4) { fr.p.hip = [fr.p.hip[0], fr.p.hip[1] + (i === 6 ? 1.5 : 0.8)]; fr.p.lean += i === 6 ? 3 : 1; fr.p.curl += 1; fr.p.nod += i === 6 ? 3 : 1; } });
  // ---- the chop: he dips and takes the haft in both hands, heaves the spade up and back over his head until the blade
  // hangs behind him, holds it there, and brings it down blade-first into the road ahead. It sticks
  const up2 = pose({ hip: [-5, -70], lean: -8, curl: -6, nod: -10, fn: [10, 0, 0], ff: [-14, 0, 0], sp: SP([8, -126], 236, 8, 28), jaw: 2, sway: -3, flare: 3 });
  const dnS = SP([34, -110], 124, 8, 28), hitS = SP([42, -66], 56, 6, 30), stuckS = SP([44, -58], 52, 6, 30);
  const dn = pose({ hip: [5, -62], lean: 26, curl: 16, nod: 2, fn: [18, 0, -8], ff: [-14, 0, 12], sp: dnS, jaw: 3, sway: 3, flare: 6, smear: swept(up2.sp, dnS), smearSide: -1, smearW: 15 });
  const hit = pose({ hip: [10, -52], lean: 42, curl: 18, nod: 10, fn: [26, 0, -10], ff: [-16, 0, 22], sp: hitS, jaw: 2, sway: 5, flare: 9, smear: swept(dnS, hitS), smearSide: -1, smearW: 13 });
  const settle = pose({ hip: [11, -49], lean: 46, curl: 20, nod: 16, fn: [26, 0, -10], ff: [-16, 0, 24], sp: SP([44, -57], 52, 6, 30), jaw: 1, sway: 2, flare: 3 });
  const stuck = pose({ hip: [10, -51], lean: 44, curl: 18, nod: 14, fn: [26, 0, -10], ff: [-16, 0, 22], sp: stuckS, sway: -1 });
  A.chopUp = { loop: false, frames: [f(8, pose({ hip: [-2, -63], lean: 24, curl: 24, nod: 8, sp: SP([27, -68], 200, 8, 34), sway: 1 })), f(10, pose({ hip: [-3, -70], lean: 2, curl: 6, nod: -4, ff: [-12, 0, 0], sp: SP([16, -118], 204, 8, 30), jaw: 1, sway: -2 })), f(12, up2)] };
  A.chopHold = { loop: true, frames: [f(4, up2), f(4, { ...up2, hip: [-6, -70], sway: -2.4, sp: SP([7, -126], 238, 8, 28) })] };
  A.chopDown = { loop: false, extra: { active: [0, 1] }, frames: [f(3, dn), f(3, hit), f(5, settle), f(6, stuck)] };
  const tug = { ...stuck, hip: [8, -53], lean: 40, curl: 14, nod: 6, jaw: 1, sway: -2 };
  A.chopStuck = { loop: true, frames: [f(8, stuck), f(8, tug)] };
  // struck while he held it up with Straker hard against his shins: the spade driven straight down at his own feet (the
  // blade bites a stride before him), worked free and back over his shoulder
  const sb0 = SP([16, -122], 8, 8, 26), sbS = SP([20, -90], 12, 8, 28), sb1 = SP([22, -86], 12, 8, 28);
  const stabIn = { hip: [4, -60], lean: 30, curl: 18, nod: 12, fn: [18, 0, -6], ff: [-14, 0, 12] };
  A.chopStab = { loop: false, extra: { active: [0, 1] }, frames: [
    f(3, pose({ hip: [2, -66], lean: 18, curl: 12, nod: 6, fn: [16, 0, -4], ff: [-14, 0, 10], sp: sb0, jaw: 3, sway: 2, flare: 4, smearB: [[38, -78], [39, -46], [40, -16]], smearSide: 1, smearW: 6 })),
    f(3, pose({ ...stabIn, sp: sbS, jaw: 2, sway: 3, flare: 6, smearB: [[40, -40], [41, -6], [42, 14]], smearSide: 1, smearW: 6 })),
    f(7, pose({ ...stabIn, sp: sb1, jaw: 1, sway: -1 })),
    // the wrench: the blade torn up a forearm's length, its point still down and clotted, his hip coming up under it
    f(6, pose({ hip: [2, -62], lean: 26, curl: 16, nod: 6, fn: [17, 0, -5], ff: [-15, 0, 12], sp: SP([18, -108], 14, 8, 28), spO: { earth: 1 }, jaw: 2, sway: -3, flare: 2 })),
    // the heave: the haft hauled up through his hands and across his chest, the blade at chest height close before him
    f(5, pose({ hip: [1, -66], lean: 18, curl: 18, nod: 2, fn: [15, 0, -3], ff: [-13, 0, 8], sp: SP([-38, -100], 76, 40, 62), jaw: 1, sway: -2, flare: 1 })),
    // turned up in his hands past his hat brim, and laid back on the shoulder
    f(5, pose({ hip: [1, -67], lean: 16, curl: 16, nod: 0, fn: [12, 0, -2], ff: [-11, 0, 5], sp: SP([-4, -64], 140, 40, 60), sway: -1, flare: 1 })),
    f(5, pose({ hip: [1, -67], lean: 16, sp: SHOULDER(2, 4, 200), sway: 1 }))] };

  A.stuckHurt = { loop: false, frames: [f(8, { ...stuck, hip: [7, -53], lean: 36, curl: 10, nod: -14, jaw: 3, sway: -3 })] };
  A.chopBack = { loop: false, frames: [f(8, pose({ hip: [5, -57], lean: 32, curl: 12, nod: 2, fn: [24, 0, -8], ff: [-14, 0, 16], sp: SP([34, -70], 62, 6, 30), spO: { earth: 1 }, jaw: 2, sway: -3 })), f(8, pose({ hip: [2, -64], lean: 20, curl: 16, fn: [16, 0, -4], ff: [-12, 0, 8], sp: SP([30, -84], 130, 8, 30), sway: -2 })),
    f(8, pose({ hip: [1, -68], lean: 16, sp: SHOULDER(3, 6, 198), sway: -1 })), f(6, pose({ sway: 1 }))] };
  // ---- the sweep: he goes down on his haunches with the spade drawn back low behind him, holds, then scythes it
  // flat along the road and up
  const low = pose({ hip: [-8, -48], lean: 36, curl: 12, nod: -8, fn: [16, 0, 0], ff: [-20, 0, 16], sway: 3, sp: SP([-8, -56], -62, 8, 22), spBack: 1, jaw: 1 });
  A.sweepUp = { loop: false, frames: [f(7, pose({ hip: [-2, -62], lean: 24, curl: 20, sp: SP([16, -74], -46, 8, 26), spBack: 1, sway: 1 })), f(8, pose({ hip: [-5, -54], lean: 32, curl: 16, nod: -2, fn: [14, 0, 0], ff: [-16, 0, 8], sp: SP([2, -64], -56, 8, 24), spBack: 1, sway: 2 })), f(9, low)] };
  A.sweepHold = { loop: true, frames: [f(5, low), f(5, { ...low, hip: [-9, -48], sway: 2.4, sp: SP([-9, -56], -63, 8, 22) })] };
  const w0S = SP([26, -40], 74, 8, 30), w1S = SP([30, -40], 80, 8, 30);
  const w0 = pose({ hip: [8, -50], lean: 32, curl: 6, nod: 0, fn: [22, 0, -8], ff: [-16, 0, 18], sway: -4, flare: 7, sp: w0S, jaw: 3, smear: [[-104, -16], [-44, -9], [30, -8], [124, -15]], smearSide: 1, smearW: 13 });
  const w1 = pose({ hip: [10, -50], lean: 30, curl: 4, nod: -2, fn: [22, 0, -8], ff: [-16, 0, 18], sway: -6, flare: 10, sp: w1S, jaw: 2, smear: swept(w0S, w1S, 1), smearSide: 1, smearW: 8 });
  A.sweep = { loop: false, extra: { active: [0, 1] }, frames: [f(3, w0), f(4, w1), f(9, pose({ hip: [9, -54], lean: 26, curl: 8, nod: 2, fn: [20, 0, -6], ff: [-14, 0, 14], sway: -3, flare: 3, sp: SP([30, -62], 126, 8, 30), jaw: 1 })),
    f(9, pose({ hip: [4, -64], lean: 18, sp: SHOULDER(2, 4, 198), sway: 2 })), f(7, pose({ sway: 1 }))] };
  // ---- the dig and the fling: the blade stood on the road before him, a boot on its tread, driven in; then the load
  // levered out and heaved over his shoulder at Straker. What he lifts out leaves a grave
  const digS = SP([27, -96], 6, 8, 34), dig = pose({ hip: [-2, -60], lean: 26, curl: 24, nod: 14, fn: [37, -20, -6], ff: [-10, 0, 0], sp: digS, sway: 1 });
  A.flingDig = { loop: false, frames: [f(8, pose({ hip: [0, -66], lean: 20, curl: 20, sp: SP([26, -110], 8, 8, 34) })), f(9, dig), f(7, pose({ hip: [-2, -54], lean: 30, curl: 26, nod: 16, fn: [38, -10, -4], ff: [-10, 0, 0], sp: SP([28, -86], 6, 8, 34), sway: 2 })), f(7, pose({ hip: [-5, -58], lean: 16, curl: 18, nod: 8, fn: [30, 0, 0], ff: [-12, 0, 4], sp: SP([20, -86], 14, 8, 34), sway: 1 }))] };
  const levS = SP([-6, -74], 52, 8, 34), hvS = SP([6, -96], 166, 8, 30);
  A.fling = { loop: false, extra: { throwAt: 1 }, frames: [f(8, pose({ hip: [-8, -62], lean: 0, curl: 6, nod: -4, fn: [16, 0, 0], ff: [-14, 0, 10], sp: levS, spO: { earth: 1 }, jaw: 1, sway: -2 })),
    f(3, pose({ hip: [2, -70], lean: -8, curl: -8, nod: -14, fn: [12, 0, 0], ff: [-12, 0, 12], sp: hvS, jaw: 3, sway: 4, flare: 7, smear: swept(levS, hvS, 1), smearSide: 1, smearW: 11 })),
    f(10, pose({ hip: [1, -70], lean: -4, curl: -4, nod: -10, fn: [12, 0, 0], ff: [-12, 0, 10], sp: SP([4, -98], 188, 8, 30), jaw: 2, sway: 2, flare: 3 })), f(9, pose({ hip: [0, -68], lean: 8, sp: SHOULDER(-4, -8, 204), sway: -2 })), f(7, pose({ sway: 1 }))] };
  // ---- he will not walk into a grave he has dug: he gathers himself and hops it, and comes down heavily
  A.hopCrouch = { loop: false, frames: [f(6, pose({ hip: [-2, -58], lean: 24, curl: 24, sp: SHOULDER(0, 9, 204), sway: 1 })), f(8, pose({ hip: [-4, -46], lean: 34, curl: 28, nod: 2, fn: [10, 0, 0], ff: [-12, 0, 8], sp: SHOULDER(-2, 18, 202), sway: -2 }))] };
  const air = pose({ hip: [0, -66], lean: 8, curl: 10, nod: -6, fn: [14, -16, -20], ff: [-10, -8, 26], sp: SHOULDER(-2, -8, 214), hF: [-16, -84], handF: 'claw', sway: 4, flare: 10, jaw: 2 });
  A.hopAir = { loop: true, frames: [f(6, air), f(6, { ...air, fn: [16, -10, -8], ff: [-12, -12, 32], flare: 13, hF: [-20, -90] })] };
  const lnd = pose({ hip: [2, -44], lean: 36, curl: 28, nod: 12, fn: [14, 0, 0], ff: [-14, 0, 12], sp: SHOULDER(2, 22, 200), sway: -4, flare: 12, jaw: 1 });
  A.hopLand = { loop: false, frames: [f(4, lnd), f(8, { ...lnd, hip: [2, -42], flare: 4, sway: 3 }), f(8, pose({ hip: [0, -60], lean: 22, sp: SHOULDER(0, 8, 204), sway: -2 })), f(6, pose({ sway: 1 }))] };
  // ---- the rising: a hand out of the mound, the hand on the haft, the hat, the head, the shoulders, one great heave, a
  // knee, and up with the spade over his head
  const G0 = [34, 0], spd = { planted: G0, a: 4, sink: 10 };
  const under = (y, o = {}) => ({ ...BASE, hip: [-5, y], lean: 28, curl: 22, nod: 6, fn: [6, y + LEG + 2, 0], ff: [-6, y + LEG + 2, 0], sp: spd, ...o });
  A.rise = { loop: false, frames: [
    f(16, under(70, { hN: [24, -9], handN: 'claw', hF: [-6, 60] })),
    f(10, under(64, { hN: [30, -14], fistN: 1, hF: [-6, 54] })),
    f(12, under(56, { hN: [31, -24], fistN: 1, hF: [-8, 40] })),
    f(12, under(42, { hN: [31, -34], fistN: 1, hF: [-12, -3], nod: 20 })),
    f(10, under(26, { hN: [32, -44], fistN: 1, hF: [-14, -3], nod: 14, jaw: 1 })),
    f(14, under(8, { hN: [32, -56], fistN: 1, hF: [-16, -3], lean: 22, curl: 20, nod: 6, jaw: 2 })),
    f(12, { ...BASE, hip: [-2, -20], lean: 32, curl: 18, nod: 4, fn: [14, -2, 0], ff: [-20, 0, 30], hN: [32, -64], fistN: 1, hF: [-16, -2], sp: spd, jaw: 1 }),
    f(12, { ...BASE, hip: [0, -48], lean: 24, curl: 18, nod: 2, fn: [12, 0, 0], ff: [-16, 0, 20], hN: [31, -78], fistN: 1, hF: [-14, -30], sp: spd }),
    f(10, pose({ hip: [0, -68], lean: 4, curl: 2, nod: -18, jaw: 3, sp: SP([16, -124], 196, 8, 34), flare: 4 })),
    f(18, pose({ hip: [0, -70], lean: 2, curl: 0, nod: -22, jaw: 3, sp: SP([14, -126], 194, 8, 34), flare: 2 })),
    f(12, pose({ hip: [0, -68], lean: 12, curl: 14, nod: 4, sp: SHOULDER(-2, -6, 206), sway: -2 })),
  ] };
  // ---- the crutch jab (crowded and struck): the haft brought down level across him, the crutch end forward at a man's
  // chest, his weight back on the far foot; then rammed forward a stride (frame 1 strikes), held, and recovered
  const jbS = SP([20, -62], 272, 10, 34), jhS = SP([52, -60], 270, 10, 34);
  A.jab = { loop: false, extra: { active: [2] }, frames: [f(7, pose({ hip: [-4, -67], lean: 10, curl: 16, nod: 4, fn: [12, 0, 0], ff: [-16, 0, 8], sp: SP([24, -70], 250, 10, 34), jaw: 1, sway: 1 })),
    f(8, pose({ hip: [-8, -66], lean: 6, curl: 14, nod: 2, fn: [12, 0, 0], ff: [-18, 0, 10], sp: jbS, jaw: 1, sway: 2 })),
    f(4, pose({ hip: [8, -64], lean: 26, curl: 16, nod: 4, fn: [28, 0, -6], ff: [-14, 0, 14], sp: jhS, jaw: 3, sway: -3, flare: 6, smearB: [[22, -60], [36, -60], [60, -60], [72, -59]], smearSide: 1, smearW: 7 })),
    f(8, pose({ hip: [7, -64], lean: 24, curl: 16, nod: 4, fn: [28, 0, -6], ff: [-14, 0, 14], sp: SP([48, -60], 270, 10, 34), jaw: 2, sway: -1, flare: 3 })),
    f(6, pose({ hip: [2, -66], lean: 16, curl: 16, nod: 2, fn: [20, 0, -2], ff: [-14, 0, 10], sp: SP([30, -66], 250, 10, 34), jaw: 1, sway: 1 })),
    f(6, pose({ hip: [1, -67], lean: 15, fn: [10, 0, 0], ff: [-10, 0, 2], sp: SHOULDER(2, 4, 202), sway: 1 }))] };
  // ---- the brace (src/bosses/responses.js 'Spade brace'): he swings the spade off his shoulder and stands it in the road
  // before his shins, slanted back to his chest, crosses his hands on the crutch and leans on it, watching. A blow on the
  // ground rings off it. Then GRAVESOIL: he levers the blade under the earth and flicks it at Straker (frame 5 falls on
  // the volley's release: road.js BRACE_AT 49); or the PASSING BELL: the far hand takes the grave-bell off his belt and
  // rings it twice (frames 5 and 7: BELL_AT 49, the second 24 ticks on)
  const brS = (sink = 10, a = 18) => ({ planted: [46, 0], a, sink }), grp = (sp, s) => add(add(sp.planted, dir(sp.a), -(LEN - sp.sink)), dir(sp.a), s);
  const braced = (o = {}, sp = brS()) => ({ ...BASE, hip: [0, -66], lean: 26, curl: 18, nod: 14, fn: [12, 0, 0], ff: [-12, 0, 6], sp, hN: grp(sp, 9), fistN: 1, hF: grp(sp, 19), fistF: 1, jaw: 0, ...o });
  const lift = pose({ hip: [-1, -67], lean: 20, curl: 22, nod: 6, sp: SP([26, -96], 30, 6, 24), sway: 1 });
  const bite = braced({ hip: [1, -64], lean: 30, nod: 10, sway: 1.5, flare: 2 }, brS(4, 22));
  const set = braced({}), set2 = braced({ hip: [0, -65], curl: 26, nod: 15, sway: 0.6 });
  const lever = braced({ hip: [-3, -64], lean: 20, curl: 20, nod: 4, jaw: 1, spO: { earth: 1 } }, brS(7, 30));
  const flS = SP([8, -86], 118, 6, 26), flick = pose({ hip: [-4, -69], lean: 6, curl: 10, nod: -8, fn: [14, 0, 0], ff: [-12, 0, 8], sp: flS, jaw: 2, sway: -2, flare: 4, smear: swept(SP([12, -86], 66, 6, 26), flS, 1, 8), smearSide: -1, smearW: 9 });
  const after = pose({ hip: [-3, -68], lean: 10, curl: 14, nod: -4, sp: SP([10, -92], 132, 6, 26), sway: 1, flare: 2 });
  A.brace = { loop: false, frames: [f(6, lift), f(6, bite), f(16, set), f(14, set2), f(7, lever), f(6, flick), f(10, after), f(8, pose({ sp: SHOULDER(0, 2, 204), sway: 1 }))] };
  const bell0 = braced({ hF: [-4, -66], fistF: 0, handF: 'fist', nod: 8, jaw: 1 }), ring = (sw, o = {}) => braced({ hip: [0, -68], lean: 18, curl: 16, nod: -2, hF: [-10, -122], fistF: 0, handF: 'fist', bell: { sw }, jaw: 2, ...o });
  // back-swing: shoulder up, head up, the bell's mouth still pointing after the stroke; stroke: shoulder dropped, head
  // dipped, the wrist snapped through and the bell's mouth lagging behind it (the second ring the bigger)
  const back = (o) => ring(150, { hip: [0, -68], lean: 14, curl: 14, nod: -6, sway: 1, ...o }), stroke = (o) => ring(204, { hip: [1, -66], lean: 24, curl: 20, nod: 6, sway: -2, flare: 2, ...o });
  A.braceBell = { loop: false, frames: [f(6, lift), f(6, bite), f(16, set), f(8, bell0), f(13, back({ jaw: 1, hF: [-6, -118] })), f(6, stroke({ hF: [-16, -110], jaw: 2 })),
    f(18, back({ hip: [0, -69], lean: 10, nod: -10, hF: [-2, -132], bell: { sw: 140 }, sway: 2 })), f(6, stroke({ hip: [2, -65], lean: 28, curl: 22, nod: 10, hF: [-22, -104], bell: { sw: 222 }, jaw: 3, flare: 4 })),
    f(5, braced({ hF: [-12, -88], fistF: 0, handF: 'fist', bell: { sw: 176 }, nod: 10, jaw: 1, sway: -1 })), f(5, bell0), f(8, pose({ sp: SHOULDER(0, 2, 204), sway: 1 }))] };
  // knocked out of it (a heavy blow, or one from behind, before he is set): the spade kicks out of the road, he reels
  A.braceBreak = { loop: false, frames: [f(8, pose({ hip: [-6, -68], lean: -4, curl: 6, nod: -20, jaw: 3, fn: [8, 0, 0], ff: [-20, 0, 12], sp: SP([16, -88], 22, 6, null), hF: [-30, -90], handF: 'claw', sway: -4, flare: 6 })),
    f(10, pose({ hip: [-4, -66], lean: 14, curl: 20, nod: 6, jaw: 1, sp: SP([10, -90], 4, 6, 26), sway: -2, flare: 2 })),
    f(6, pose({ hip: [-2, -67], lean: 14, curl: 16, nod: 2, sp: SP([0, -80], 132, 8, 26), sway: -1, flare: 1 }))] };
  // ---- the toll: the spade stood in the road, the grave-bell swung high in the far hand (the graveyard wakes to it)
  const tb = { planted: [30, 0], a: 2, sink: 10 }, toll = (sw, o = {}) => ({ ...BASE, hip: [0, -68], lean: 6, curl: 8, nod: -8, hN: [28, -84], fistN: 1, hF: [-14, -144], handF: 'fist', bell: { sw }, sp: tb, jaw: 2, ...o });
  A.toll = { loop: false, extra: { ring: [2, 4, 6] }, frames: [f(10, toll(170, { jaw: 0, hF: [-18, -112], lean: 10, curl: 14 })), f(6, toll(200, { sway: -1 })), f(8, toll(146, { hip: [1, -68], lean: 8, nod: -14, hF: [-8, -146], sway: 2 })), f(8, toll(214, { hip: [-1, -68], lean: 3, nod: -4, hF: [-20, -142], sway: -2 })),
    f(8, toll(146, { hip: [1, -68], lean: 8, nod: -14, hF: [-8, -146], sway: 2 })), f(8, toll(214, { hip: [-1, -68], lean: 3, nod: -4, hF: [-20, -142], sway: -2 })), f(8, toll(146, { hip: [1, -68], lean: 8, nod: -14, hF: [-8, -146], sway: 2 })), f(10, toll(180, { jaw: 1, hF: [-16, -130] }))] };
  // ---- he goes down into his ground (the dive), and comes up out of it under his quarry with the spade driven up
  const dive = (y, o = {}) => ({ ...BASE, hip: [0, y], lean: 10, curl: 12, nod: 20, fn: [6, y + LEG + 2, 0], ff: [-6, y + LEG + 2, 0], sp: SP([10, y - 62], 176, 8, 30), ...o });
  A.sink = { loop: false, frames: [f(10, pose({ hip: [0, -52], lean: 30, curl: 16, fn: [12, 0, 0], ff: [-12, 0, 10], sp: SP([22, -104], 4, 8, 34) })),
    f(6, { ...BASE, hip: [2, -34], lean: 44, curl: 30, nod: 26, fn: [16, 0, 0], ff: [-18, 0, 30], sp: SP([16, -74], 2, 8, 30), jaw: 2, sway: -4, flare: 12 }),
    f(6, { ...BASE, hip: [2, -30], lean: 52, curl: 34, nod: 30, fn: [16, 0, 0], ff: [-18, 0, 30], sp: SP([10, -86], 0, 6, 22), jaw: 3, sway: -6, flare: 16, sunk: 30 }),
    f(6, { ...BASE, hip: [0, -36], lean: 18, curl: 26, nod: 30, fn: [12, 0, 0], ff: [-12, 0, 20], sp: SP([4, -146], 2, 6, 20), sway: -6, flare: 16, sunk: 84 }),
    f(6, { ...BASE, hip: [0, -66], lean: 4, curl: 10, nod: 30, fn: [12, 0, 0], ff: [-12, 0, 20], sp: SP([2, -152], 12, 4, null), sunk: 140 })] };
  const erupt = (y, o = {}) => ({ ...BASE, hip: [0, y], lean: -4, curl: -4, nod: -18, fn: [4, Math.max(0, y + LEG), 0], ff: [-5, Math.max(0, y + LEG + 1), 0], sp: SP([-2, y - 30], 178, 34, 52), jaw: 3, flare: 6, ...o });
  // the burst: the blade first, his arms straight up behind it; then the trunk uncoils out of the earth with the cloth
  // dragged down off him, he overshoots his height on his toes, and settles, the spade coming down to his shoulder
  A.erupt = { loop: false, extra: { active: [0, 2] }, frames: [
    f(4, { ...BASE, hip: [0, -60], lean: 16, curl: 26, nod: 30, fn: [4, 0, 0], ff: [-5, 0, 0], sp: SP([0, -136], 178, 8, 24), jaw: 3, sway: 2, sunk: 104, smearB: [[2, -100], [2, -136]], smearSide: 1, smearW: 10 }),
    f(4, { ...BASE, hip: [0, -66], lean: 2, curl: 6, nod: -8, fn: [4, 0, 0], ff: [-5, 0, 0], sp: SP([0, -128], 178, 8, 26), jaw: 3, sway: 3, sunk: 34, smearB: [[2, -70], [2, -120], [2, -150]], smearSide: 1, smearW: 10 }),
    f(14, { ...BASE, hip: [0, -78], lean: -6, curl: -6, nod: -20, fn: [5, -6, -24], ff: [-5, -4, 20], sp: SP([-2, -132], 178, 10, 30), jaw: 3, sway: 4, flare: 3 }),
    f(10, pose({ hip: [0, -62], lean: 14, curl: 18, nod: 4, fn: [10, 0, 0], ff: [-10, 0, 6], sp: SP([14, -108], 150, 8, 30), jaw: 1, sway: -3, flare: 6 })),
    f(10, pose({ hip: [0, -68], sp: SHOULDER(-4, -8, 206), sway: 2 }))] };
  // ---- half his life gone: he bows under it, then throws his head back and howls
  const howl = (dx) => pose({ hip: [-3 + dx, -70], lean: -6, curl: -10, nod: -26, jaw: 3, hF: [-34 + dx, -104], handF: 'claw', sp: { b: [22, -70], a: 50, hn: 8, hf: null }, flare: 5, sway: -2 });
  A.roar = { loop: false, frames: [f(8, pose({ hip: [-2, -65], lean: 24, curl: 30, nod: 16, sway: 2 })), f(10, howl(0)), f(6, howl(-1)), f(6, howl(0)), f(12, pose({ hip: [0, -68], sway: -1 }))] };
  // ---- struck while he stands: his head goes back and the far arm is flung out
  A.hurt = { loop: false, frames: [f(5, pose({ hip: [-3, -68], lean: 2, curl: 10, nod: -18, jaw: 2, hF: [-10, -74], handF: 'claw', sp: SHOULDER(-4, -2, 214), sway: -3, flare: 4 })), f(7, pose({ hip: [-2, -68], lean: 8, curl: 18, nod: -2, sway: -1 }))] };
  // ---- into his own grave: the blade finds no earth, he goes over after it, and is on his knees in the pit hauling
  // at the lip. These are drawn from the grave's floor (the road is 32 px up); the same half-buried man, drawn from
  // the road (sunk), is the Sexton beaten up out of his tunnel
  const pit = { planted: [14, 0], a: -8, sink: 6 };
  // the stamp breaks the lip (or the blade finds no earth): his lead foot goes down through the road, he pitches over
  // the spade, and he drops into the grave (the second frame is drawn with the grave's middle 44 px ahead of his feet;
  // src/bosses/road.js PIT_AT); nothing under the road line is cut away, it is the hole
  A.pitfall = { loop: false, frames: [
    f(6, pose({ hip: [16, -50], lean: 56, curl: 22, nod: 8, fn: [30, 12, -30], ff: [-12, -2, 30], sp: SP([50, -50], 56, 6, 30), jaw: 3, sway: 4, flare: 8, clip: false })),
    f(7, { ...BASE, hip: [40, -14], lean: 40, curl: 30, nod: 22, fn: [52, 22, -10], ff: [26, 18, 50], hN: [70, -20], handN: 'claw', hF: [62, -40], handF: 'claw', sp: { planted: [74, 30], a: -14, sink: 6 }, jaw: 3, sway: 6, flare: 12, clip: false })] };
  const inG = (o = {}) => ({ ...BASE, hip: [-6, -28], lean: 34, curl: 24, nod: -4, fn: [10, 0, 0], ff: [-22, 0, 70], hN: [21, -56], fistN: 1, hF: [26, -35], handF: 'claw', sp: pit, jaw: 2, ...o });
  const crash = { ...BASE, hip: [-6, -22], lean: 58, curl: 30, nod: 30, fn: [12, 0, 0], ff: [-22, 0, 70], hN: [22, -5], hF: [14, -3], sp: pit, jaw: 1, sway: 5, flare: 10 };
  const gHurt = inG({ hip: [-8, -27], lean: 22, curl: 14, nod: -26, jaw: 3, hF: [-14, -52], sway: -3 });
  const sunk = (p, s = 32) => ({ ...p, sunk: s, sp: { ...p.sp, planted: [14, 0] } });
  A.pitCrash = { loop: false, frames: [f(8, crash), f(8, { ...crash, hip: [-6, -24], lean: 50, nod: 20, hN: [22, -30], fistN: 1, flare: 2, sway: -2 })] };
  A.inGrave = { loop: true, frames: [f(10, inG()), f(10, inG({ hip: [-6, -26], lean: 38, nod: 0, hF: [27, -34], jaw: 1, sway: 1 }))] };
  A.graveHurt = { loop: false, frames: [f(8, gHurt)] };
  A.chokeUp = { loop: false, frames: [f(5, sunk({ ...crash, hip: [-6, -34], lean: 8, curl: 0, nod: -30, hN: [14, -96], handN: 'claw', hF: [-24, -92], handF: 'claw', jaw: 3, flare: 12, noSpade: 1 }, 40)), f(8, sunk(inG({ hip: [-6, -27], lean: 24, curl: 16, nod: 8, hN: [26, -33], fistN: 0, handN: 'claw', hF: [32, -34], jaw: 3, sway: 3, flare: 6, noSpade: 1 })))] };
  A.choke = { loop: true, frames: [f(10, sunk(inG({ hN: [22, -34], fistN: 0, noSpade: 1 }))), f(10, sunk(inG({ hip: [-6, -26], lean: 40, nod: 8, hN: [23, -34], hF: [27, -34], jaw: 3, sway: 1, noSpade: 1 })))] };
  A.chokeHurt = { loop: false, frames: [f(8, sunk({ ...gHurt, noSpade: 1 }))] };
  // the grave caves in under him (or the tunnel lets him go) and he stands up out of the loose earth
  const out = (s, o) => ({ ...BASE, sunk: s, ...o });
  A.climbOut = { loop: false, frames: [f(8, out(32, inG({ hN: [20, -62], hF: [22, -48], fistF: 1, handF: undefined, lean: 28 }))),
    f(9, out(12, { hip: [-2, -36], lean: 32, curl: 18, nod: 4, fn: [14, 0, 0], ff: [-20, 0, 30], hN: [20, -66], fistN: 1, hF: [-16, -4], sp: { planted: [14, 20], a: -8, sink: 6 }, jaw: 1 })),
    f(9, { ...BASE, hip: [0, -52], lean: 24, curl: 18, nod: 2, fn: [12, 0, 0], ff: [-16, 0, 20], hN: [22, -86], fistN: 1, hF: [-14, -34], sp: { planted: [14, 32], a: -8, sink: 6 } }),
    f(8, pose({ hip: [0, -66], lean: 16, sp: SHOULDER(0, 4, 200), sway: -2 })), f(6, pose({ sway: 1 }))] };
  A.digOut = { loop: false, frames: [f(8, out(32, inG({ noSpade: 1, hN: [22, -34], fistN: 0, hF: [27, -34] }))), f(9, out(12, { hip: [-2, -36], lean: 32, curl: 18, nod: 4, fn: [14, 0, 0], ff: [-20, 0, 30], hN: [20, -8], hF: [-16, -4], noSpade: 1, jaw: 1, sp: pit })),
    f(9, pose({ hip: [0, -52], lean: 24, curl: 18, nod: 2, fn: [12, 0, 0], ff: [-16, 0, 20], sp: SP([24, -100], 8, 8, 34) })), f(8, pose({ hip: [0, -66], lean: 16, sp: SHOULDER(0, 4, 200), sway: -2 })), f(6, pose({ sway: 1 }))] };
  // ---- the end: he reels, drives the spade into the road to hold himself up and slides down it to his knees; he takes
  // off his hat and hangs it on the grip, bows his bare head, and the earth takes him. The spade and the hat stand over him
  const mk = { planted: [30, 0], a: 2, sink: 12 }, grip0 = add([30, 0], dir(2), -(LEN - 12)), grp0 = (s) => add(grip0, dir(2), s), hatAt = { q: add(grip0, [-1, 19]), a: 172 };
  const kn = (o) => ({ ...BASE, hip: [-6, -34], lean: 20, curl: 24, nod: 16, fn: [12, 0, 0], ff: [-26, 0, 70], hN: [29, -58], fistN: 1, hF: [29, -46], fistF: 1, sp: mk, jaw: 2, ...o });
  A.death = { loop: false, frames: [
    f(8, pose({ hip: [-4, -68], lean: -10, curl: -6, nod: -22, jaw: 3, hF: [-28, -96], handF: 'claw', sp: { b: [32, -92], a: 150, hn: 8, hf: null }, flare: 5, sway: -3 })),
    f(10, { ...BASE, hip: [-4, -64], lean: 10, curl: 18, nod: 8, hN: [29, -80], fistN: 1, hF: [29, -66], fistF: 1, sp: mk, jaw: 2, sway: 2 }),
    f(12, kn({})),
    f(12, kn({ hip: [-6, -33], nod: 8, hF: [14, -112], fistF: 0, handF: 'fist', jaw: 1 })),
    f(16, kn({ hip: [-6, -32], lean: 24, curl: 28, nod: 22, hF: grp0(30), fistF: 1, hat: false, hatAt, jaw: 1, eye: 'shut' })),
    f(22, kn({ hip: [-6, -31], lean: 30, curl: 30, nod: 26, hN: [18, -5], fistN: 0, hF: [8, -3], fistF: 0, hat: false, hatAt, jaw: 0, eye: 'shut' })),
    // he folds forward over his knees as the earth takes him: each step down, further over
    ...[[16, 38, 34, 32, -29], [34, 48, 38, 34, -26], [56, 58, 40, 36, -22]].map(([s, ln, cu, nd, hy]) => f(8, kn({ hip: [-6, hy], lean: ln, curl: cu, nod: nd, hN: [20, -4], fistN: 0, hF: [10, -2], fistF: 0, hat: false, hatAt, jaw: 0, eye: 'shut', sunk: s, sp: { ...mk, planted: [30, -s] }, hatAt: { q: [hatAt.q[0], hatAt.q[1] - s], a: hatAt.a } }))),
    f(50, { ...BASE, sp: mk, hatAt, only: 'marker' }),
  ] };
  return A;
}

// ---------------------------------------------------------------- the ground: his mound, the graves he digs, the furrow, the clods
const clodsOn = (L, m, list, R = DT) => { for (const [x, y, w] of list) inlay(L, m, (im) => { im.rect(x, y, w, 2, R[R.length - 1]); im.rect(x, y + 2, w - 1, 1, R[0]); }); };
const tuft = (L, x, y, n = 3) => { for (let j = 0; j < n; j++) { L.rect(x + j * 2, y - 2 - ((j * 3) % 4), 1, 3 + ((j * 3) % 4), GR[3 + (j & 1)]); } L.px(x + 1, y - 5, GR[5]); };
// his own grave: a long fresh mound, a board cross at its head (open: burst from below, the cross thrown down)
function mound(open) {
  const F = new Frame(120, 48, 60, 44), y1 = F.oy, X = (x) => F.ox + x;
  F.part((L) => {
    if (!open) {
      const cx = X(-36); sculpt(L, [[cx - 2, y1 - 30], [cx + 2, y1 - 31], [cx + 3, y1 - 4], [cx - 2, y1 - 4]], WD, { bevel: 1.2, base: 0.56 }); sculpt(L, [[cx - 8, y1 - 24], [cx + 9, y1 - 25], [cx + 9, y1 - 21], [cx - 8, y1 - 20]], WD, { bevel: 1.2, base: 0.62 }); rivets(L, [[cx, y1 - 23]], IR);
      const m = sculpt(L, [[X(-48), y1 + 1], [X(-42), y1 - 7], [X(-28), y1 - 13], [X(-8), y1 - 16], [X(12), y1 - 15], [X(30), y1 - 11], [X(42), y1 - 5], [X(48), y1 + 1]], DT, { bevel: 5, base: 0.5, contrast: 0.5, dome: 0.24 });
      clodsOn(L, m, [[X(-24), y1 - 10, 4], [X(-2), y1 - 13, 3], [X(16), y1 - 9, 4], [X(30), y1 - 6, 3], [X(-12), y1 - 5, 3], [X(6), y1 - 4, 4]]);
      for (const x of [-30, 4, 24]) engrave(L, [[X(x), y1 - 12], [X(x + 5), y1 - 3]], DT, m, { dark: 0, lip: false });
      tuft(L, X(-46), y1, 3); tuft(L, X(40), y1, 2);
    } else {
      const a = sculpt(L, [[X(-50), y1 + 1], [X(-45), y1 - 9], [X(-33), y1 - 14], [X(-21), y1 - 10], [X(-15), y1 + 1]], DT, { bevel: 4, base: 0.5, contrast: 0.5, dome: 0.24 });
      const b = sculpt(L, [[X(15), y1 + 1], [X(20), y1 - 10], [X(32), y1 - 15], [X(44), y1 - 8], [X(50), y1 + 1]], DT, { bevel: 4, base: 0.5, contrast: 0.5, dome: 0.24 });
      clodsOn(L, a, [[X(-40), y1 - 8, 4], [X(-28), y1 - 6, 3]]); clodsOn(L, b, [[X(24), y1 - 9, 4], [X(36), y1 - 5, 3]]);
      L.poly([[X(-17), y1 + 1], [X(-14), y1 - 4], [X(-6), y1 - 2], [X(2), y1 - 5], [X(10), y1 - 2], [X(15), y1 - 5], [X(17), y1 + 1]], VOID);
      sculpt(L, [[X(-58), y1 - 4], [X(-30), y1 - 7], [X(-30), y1 - 3], [X(-58), y1]], WD, { bevel: 1.2, base: 0.5 });   // the cross, thrown down
      for (const [x, y] of [[-10, -6], [8, -7], [22, -3], [-24, -4]]) L.rect(X(x), y1 + y, 3, 2, DT[3]);
    }
  });
  rim(F.img); clipRow(F.img, F.oy + 1); F.finish();
  return F;
}
// an open grave, dug in the road: the hole is real (the game cuts it out of the floor: src/bosses/road.js), 48 wide and
// 32 deep. Its far wall in the dark, roots and a long bone in it, loose earth on its floor, the lit edge of its near
// end, turf torn back at the lips and the spoil heaped at one end. Drawn from the middle of the hole at the road's level
function pitImg() {
  const W = 64, Dp = 32, F = new Frame(128, 52, 46, 16), x0 = F.ox - W / 2, y0 = F.oy;
  const L = F.img;
  L.fill(x0, y0, x0 + W - 1, y0 + Dp - 1, (x, y) => { const u = x - x0, v = y - y0;
    if (v >= Dp - 4) return tone(DT, 0.5 - (v - (Dp - 4)) * 0.1 + (hash(u >> 2, v >> 1, 3) < 0.3 ? 0.2 : 0));          // the loose earth of its floor
    if (u < 3) return ER[v < 3 ? 3 : 2 + (hash(0, v >> 2, 5) < 0.4 ? 1 : 0)];                                             // the end that takes the light
    if (u >= W - 2) return ER[0];
    if (v < 3) return ER[0];                                                                                             // the lip's shadow
    return ER[2 + ((v + (u >> 3)) % 11 < 2 ? 1 : 0) - (hash(u >> 3, v >> 3, 9) < 0.24 ? 1 : 0) - (v < 6 ? 1 : 0)]; });   // the far wall, in courses of clay
  for (const [x, y, l] of [[12, 3, 9], [50, 3, 13], [57, 4, 6]]) { L.rect(x0 + x, y0 + y, 1, l, BN[0]); L.rect(x0 + x + 1, y0 + y + l - 3, 1, 4, BN[0]); L.rect(x0 + x, y0 + y, 1, 3, BN[1]); }   // roots
  L.rect(x0 + 17, y0 + 18, 9, 2, BN[1]); L.rect(x0 + 17, y0 + 18, 8, 1, BN[2]); L.rect(x0 + 16, y0 + 17, 2, 4, BN[2]); L.rect(x0 + 25, y0 + 17, 2, 4, BN[1]);   // a long bone in the wall
  for (const [x, y] of [[8, 22], [46, 20], [56, 24]]) { L.rect(x0 + x, y0 + y, 3, 2, ER[4]); L.rect(x0 + x, y0 + y + 2, 3, 1, ER[0]); }
  // the foot of an old coffin, cut through by the spade
  { const cx = x0 + 30, cy = y0 + 9; L.rect(cx, cy, 13, 10, WD[1]); L.rect(cx + 1, cy + 1, 11, 8, WD[2]); L.rect(cx + 1, cy + 1, 11, 1, WD[3]); L.rect(cx + 4, cy + 2, 1, 7, WD[1]); L.rect(cx + 8, cy + 2, 1, 7, WD[1]); L.rect(cx + 2, cy + 4, 2, 2, IR[4]); L.rect(cx + 10, cy + 4, 2, 2, IR[4]); }
  // the lips: turf torn back, crumbs of the road
  F.part((P) => lips(P, x0, y0, W));
  { const img = F.img; img.outline(INK, { only: (x, y) => y <= y0 && !(x >= x0 && x < x0 + W) }); }
  clipRow(F.img, y0 + Dp);
  return F;
}
function lips(P, x0, y0, W) { for (const [x, w] of [[-5, 6], [W - 1, 5]]) sculpt(P, [[x0 + x, y0 + 1], [x0 + x + 1, y0 - 3], [x0 + x + w - 1, y0 - 3], [x0 + x + w, y0 + 1]], DT, { bevel: 1.4, base: 0.6 }); tuft(P, x0 - 6, y0, 2); tuft(P, x0 + W + 3, y0, 2); }
// the grave's ends and lips, laid over whoever is down in it: the cut faces of the road at both ends (the near one in
// the light, the far one in shadow, in courses of clay with a stone or two), so a man in it is seen to be IN the road
function pitLip() {
  const W = 64, Dp = 32, F = new Frame(128, 52, 46, 16), x0 = F.ox - W / 2, y0 = F.oy, L = F.img;
  L.fill(x0, y0, x0 + 4, y0 + Dp - 1, (x, y) => { const u = x - x0, v = y - y0; return ER[(u === 4 ? 2 : 3) - ((v + 2) % 9 < 2 ? 1 : 0) - (v > Dp - 6 ? 1 : 0)]; });
  L.fill(x0 + W - 5, y0, x0 + W - 1, y0 + Dp - 1, (x, y) => { const u = x - (x0 + W - 5), v = y - y0; return ER[(u === 0 ? 0 : 1) + ((v + 5) % 9 < 2 ? 1 : 0)]; });
  for (const [x, y] of [[1, 12], [W - 4, 20], [1, 24]]) { L.rect(x0 + x, y0 + y, 3, 2, DT[3]); L.rect(x0 + x, y0 + y + 2, 3, 1, ER[0]); }
  F.part((P) => lips(P, x0, y0, W));
  F.img.outline(INK, { only: (x, y) => !(x > x0 + 4 && x < x0 + W - 5 && y > y0) });
  clipRow(F.img, y0 + Dp);
  return F;
}
// the spoil heaped at the grave's far end: all the earth of a 4 x 2 hole, so it stands to a man's knee, loose earth and
// clods with a bone and a coffin nail in it; it slumps and trickles (k = 1, 2: two shudders) when the grave has someone
// in it, and a blade brings it down on him
function heapImg(k) {
  const F = new Frame(64, 36, 32, 31), y0 = F.oy, cx = F.ox;
  F.part((P) => {
    const sl = k ? 1 : 0, dx = k === 2 ? 1 : 0, m = sculpt(P, [[cx - 22, y0 + 1], [cx - 19, y0 - 9 + sl], [cx - 12, y0 - 18 + sl], [cx - 4 + dx, y0 - 24 + sl * 2], [cx + 4 + dx, y0 - 25 + sl * 2], [cx + 11, y0 - 19 + sl], [cx + 17, y0 - 10], [cx + 22, y0 + 1]], DT, { bevel: 5, base: 0.6, contrast: 0.56, dome: 0.3 });
    // the spade's cuts in it: dark shelves where each load was thrown on
    for (const [x, y, w] of [[-14, -10, 9], [-4, -17, 8], [6, -11, 10]]) engrave(P, [[cx + x, y0 + y + sl], [cx + x + w, y0 + y + 2 + sl]], DT, m, { dark: 1, light: 4 });
    clodsOn(P, m, [[cx - 11, y0 - 13 + sl, 4], [cx + 4, y0 - 8, 4], [cx - 16, y0 - 4, 3], [cx + 12, y0 - 4, 3], [cx - 2 + dx, y0 - 21 + sl * 2, 3], [cx + 9, y0 - 15, 3]]);
    inlay(P, m, (im) => { im.rect(cx - 8, y0 - 6, 9, 2, BN[2]); im.rect(cx - 8, y0 - 6, 8, 1, BN[3]); im.rect(cx - 10, y0 - 7, 3, 4, BN[3]); im.rect(cx, y0 - 7, 3, 4, BN[2]); });   // a bone in it
    inlay(P, m, (im) => { im.rect(cx + 6 + dx, y0 - 20 + sl, 1, 6, IR[3]); im.px(cx + 6 + dx, y0 - 20 + sl, IR[5]); im.px(cx + 5 + dx, y0 - 20 + sl, IR[4]); });                // a coffin nail
    tuft(P, cx - 21, y0, 2); tuft(P, cx + 18, y0, 2);
    if (k) for (const [x, y] of [[cx + 15 + dx, y0 - 7], [cx + 19, y0 - 3], [cx - 18, y0 - 5], [cx - 3 - dx, y0 - 22], [cx + 8, y0 - 18]]) { P.rect(x, y, 2, 2, DT[4]); P.px(x, y + 1, DT[2]); }   // it trickles
  });
  rim(F.img); clipRow(F.img, F.oy + 1); F.finish();
  return F;
}
// the spade's blade come up through the road ahead of him in the dive, before he bursts out: k = how far out (0..2)
function bladeUp(k) {
  const F = new Frame(40, 60, 20, 50), out = 6 + k * 6;
  F.part((L) => spade(L, { b: F.P(add([0, -out], dir(180), -LEN)), a: 180 }), { sep: INK });
  clipRow(F.img, F.oy + 1); rim(F.img, { up: 1, peak: true }); F.finish();
  return F;
}
function spadeStill() { const F = new Frame(FW, FH, OX, OY); F.part((L) => spade(L, { b: F.P(add([0, 0], dir(4), -(LEN - 10))), a: 4 }), { sep: INK }); clipRow(F.img, F.oy + 1); rim(F.img, { up: 1, peak: true }); F.finish(); return F; }
function clod(L, a, c, bone) {
  const J = joint(c, a, 0), m = sculpt(L, J.pts([[-6, -3], [-2, -6.4], [4, -5], [6.6, 0], [4, 5], [-2, 6], [-6.4, 2]]), DT, { bevel: 2.4, base: 0.56, contrast: 0.56, dome: 0.2 });
  clodsOn(L, m, [[Math.round(c[0]) - 2, Math.round(c[1]) - 1, 3]]);
  if (bone) { const p0 = J.at(-4, -6.4), p1 = J.at(4, -5.4); L.line(p0[0], p0[1], p1[0], p1[1], BN[2]); L.line(p0[0], p0[1] + 1, p1[0], p1[1] + 1, BN[1]); for (const q of [p0, p1]) L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 2, 3, BN[3]); }
  else { const q = J.at(1, -7); L.rect(Math.round(q[0]), Math.round(q[1]) - 1, 1, 3, GR[4]); L.rect(Math.round(q[0]) + 2, Math.round(q[1]), 1, 2, GR[3]); }
}
function furrow(k) {   // the hump of earth that heaves along over him: fresh-turned, split along its back, the turf torn
  const F = new Frame(72, 30, 36, 26), y1 = F.oy, cx = F.ox + (k - 1) * 2, h = 13 + k * 2;
  F.part((L) => { const m = sculpt(L, [[cx - 30, y1 + 1], [cx - 24, y1 - h * 0.45], [cx - 12, y1 - h * 0.9], [cx + (k === 1 ? 3 : -2), y1 - h], [cx + 14, y1 - h * 0.86], [cx + 25, y1 - h * 0.4], [cx + 30, y1 + 1]], DT, { bevel: 4, base: 0.56, contrast: 0.54, dome: 0.26 });
    for (let j = 0; j < 9; j++) L.rect(cx - 1 + ((j >> 1) & 1) * (k === 1 ? -1 : 1), y1 - h + 1 + j, 2, 1, VOID);   // the split along its back
    clodsOn(L, m, [[cx - 18, y1 - 7, 4], [cx + 10, y1 - 8, 3], [cx - 8, y1 - 4, 3], [cx + 18, y1 - 4, 3]]);
    L.rect(cx - 12, y1 - 6, 5, 2, BN[2]); L.rect(cx - 13, y1 - 7, 2, 4, BN[3]);
    tuft(L, cx - 27, y1 - 3, 2); tuft(L, cx + 22, y1 - 4, 2); });
  rim(F.img); clipRow(F.img, F.oy + 1); F.finish();
  return F;
}
// the candle's flame (and the grave light it burns with once the bell has rung): three flickers, set on the wick
function flame(R, i) {
  const g = [['..a..', '..a..', '.aba.', '.abba', 'abcba', 'abcba', '.aba.'], ['.a...', '.aa..', '.aba.', 'abba.', 'abcba', 'abcba', '.aba.'], ['...a.', '..aa.', '.aba.', '.abba', 'abcba', '.bcb.', '.aba.']][i], im = new Img(5, 7), pal = { a: R[0], b: R[1], c: R[2] };
  g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') im.px(x, y, pal[ch]); })); return im;
}

export function bake() {
  const atlas = new Atlas(2048), A = anims(), meta = { kinds: { road: {} } }, seen = new Map(), preview = []; let n = 0;
  for (const [name, an] of Object.entries(A)) {
    const m = (meta.kinds.road[name] = { frames: [], dur: an.frames.map((q) => q.dur), loop: !!an.loop }), pts = {};
    an.frames.forEach((fr, i) => {
      const key = JSON.stringify(fr.p); let hit = seen.get(key);
      if (!hit) { const r = drawSexton(fr.p, name + ' ' + i), k = `road_${n++}`; atlas.add(k, r.img, { ox: r.ox, oy: r.oy }); hit = { key: k, img: r.img, ox: r.ox, oy: r.oy, pts: r.pts }; seen.set(key, hit); }
      m.frames.push(hit.key); preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, anim: name, i });
      for (const [pn, q] of Object.entries(hit.pts)) (pts[pn] || (pts[pn] = new Array(an.frames.length).fill(0)))[i] = q ? [Math.round(q[0]), Math.round(q[1])] : 0;
    });
    m.pt = pts; if (an.extra) Object.assign(m, an.extra);
  }
  if (WARN.length && process.env.WARN) console.log('  reach:', [...new Set(WARN)].join('; '));
  const B = { atlas, meta, preview };
  for (const [nm, F] of [['grave', mound(false)], ['grave_open', mound(true)], ['pit', pitImg()], ['pit_lip', pitLip()], ['heap_0', heapImg(0)], ['heap_1', heapImg(1)], ['heap_2', heapImg(2)], ...[0, 1, 2].map((k) => ['tip_' + k, bladeUp(k)]), ['spade', spadeStill()], ...[0, 1, 2].map((k) => ['furrow_' + k, furrow(k)])]) addStill(B, nm, F.img, F.ox, F.oy, nm.replace(/_\d$/, ''));
  for (let i = 0; i < 3; i++) { addStill(B, 'flame_' + i, flame([FL[2], FL[3], FL[4]], i), 2, 6, 'flame'); addStill(B, 'soul_' + i, flame([SO[3], SO[4], SO[5]], i), 2, 6, 'soul'); }
  angled(B, 'clod', 8, 22, (L, a, c) => clod(L, a, c, false));
  angled(B, 'bone', 8, 22, (L, a, c) => clod(L, a, c, true));
  return B;
}

if (process.argv[1] && process.argv[1].endsWith('road.mjs')) {
  const out = process.env.OUT || '/tmp/out/', { preview } = bake(), only = process.argv[2], cell = (process.env.CELL || '340,270,150,226').split(',').map(Number);
  const fr = preview.filter((p) => !only || only.split(',').some((o) => (o.includes(':') ? p.anim + ':' + p.i === o : p.anim.startsWith(o))));
  contact(fr, { cols: +(process.env.COLS || 6), cell: [cell[0], cell[1]], origin: [cell[2], cell[3]], title: 'THE SEXTON OF THE VESPER ROAD' }).save(out + 'boss_road' + (only ? '_' + only.replace(/\W/g, '').slice(0, 40) : '') + '.png', +(process.argv[3] || 2));
  console.log(fr.length, 'frames');
}
