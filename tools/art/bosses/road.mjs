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
import { Frame, dir, add, sub, len, ikp } from '../rig.mjs';
import { ENV as E, ZOMBIE as Z, BOSSES_1 as B1, PHOBOS as PH, HERO as HR } from '../palette.mjs';
import { clipRow, addStill, angled, contact, INK } from './_kit1.mjs';
import { joint, lathe, sculpt, inlay, trim, rivets, along, engrave, drape, grip, haft, smear, rim, despeckle, angOf, step, tone, ON, hole } from './_forge.mjs';

const CO = B1.sexCoat, SK = B1.sexSkin, HT = B1.sexHat, WD = E.wood, IR = E.iron, ST = Z.helm, RU = Z.rust, BZ = E.bronze, VG = HR.verdigris, DT = Z.dirt, ER = E.earth, BN = Z.bone, HP = PH.rope, RG = Z.ragB, BT = Z.boot, LN = Z.rag, WX = E.wax, FL = E.flame, SO = B1.soul, GR = E.grass;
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
  const sh = sculpt(L, Jg.pts(lathe([[1, 5.2], [9, 5.8], [SH - 9, 4.2]])), RG, cloth(2.6, 0.56 + b));
  for (const s of [1, 7, 13, 19]) engrave(L, [Jg.at(s, -6), Jg.at(s + 5, 6)], RG, sh, { dark: 0, lip: false });   // bound round and round with cord
  if (!far) engrave(L, [Jg.at(2, f * 2.6), Jg.at(SH - 12, f * 2)], RG, sh, { dark: 3, lip: false });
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
  const mu = sculpt(L, Ju.pts(lathe([[1, 6.6], [UA * 0.5, 7], [UA + 1, 6]])), CO, cloth(3, 0.42 + b));
  for (const q of [0.62, 0.82]) engrave(L, [Ju.at(UA * q, -6.6), Ju.at(UA * q + 2.5, 6.6)], CO, mu, { dark: 0, light: 3 });
  const mf = sculpt(L, Jf.pts(lathe([[0, 5.8], [6, 6.2], [FA - 9, 5]])), CO, cloth(2.6, 0.46 + b));
  for (const q of [3, 7]) engrave(L, [Jf.at(q, -6), Jf.at(q + 2, 6)], CO, mf, { dark: 0, light: 3 });
  const el = sculpt(L, (M) => M.ellipse(a.el[0], a.el[1], 5.8, 5.6, ON), CO, cloth(2.2, 0.5 + b, { dome: 0.14 }));
  if (!far) { inlay(L, el, (t) => t.rect(Math.round(a.el[0]) - 2, Math.round(a.el[1]) - 2, 5, 5, LN[2])); stitch(L, [a.el[0] - 2, a.el[1] - 3], [a.el[0] + 3, a.el[1] - 3], HP, el, 2); }
  const cf = sculpt(L, Jf.pts(lathe([[FA - 11, 6.4], [FA - 6, 7]])), CO, cloth(1.6, 0.62 + b));
  if (!far) rivets(L, [Jf.at(FA - 9, 2)], BZ, cf);
  // the wrist: two bones and a tendon, grey
  const wr = sculpt(L, Jf.pts(lathe([[FA - 6.5, 3.4], [FA - 1, 3.2]])), SK, cloth(1.4, 0.5 + b));
  engrave(L, [Jf.at(FA - 6, 0.4), Jf.at(FA - 1, 0.4)], SK, wr, { dark: 1, lip: false });
  hand(L, a.el, a.hand, far, W, s, style);
}
// the cape's fall over a shoulder: a ragged flap down the upper arm
function capeFlap(L, a, far, flare = 0) {
  const b = far ? FAR : 0, J = joint(a.sh, angOf(a.sh, a.el), 6), l = 15 + flare * 0.4;
  const m = sculpt(L, J.pts([[-8, -7], [-3, -11], [6, -10.4], [l - 2, -8.6], [l + 1, -5], [l - 2, -2.4], [l + 2, 1], [l - 1.4, 3.6], [l + 1.4, 6.4], [l - 3, 9], [5, 10.6], [-3, 10], [-8, 6]]), HT, cloth(3, 0.62 + b, { dome: 0.16, contrast: 0.56 }));
  engrave(L, [J.at(-2, -9), J.at(l - 4, -3.6)], HT, m, { dark: 0, light: 3 }); engrave(L, [J.at(-3, 2), J.at(l - 3, 5)], HT, m, { dark: 0, light: 3 });
  if (!far) stitch(L, J.at(-6, -6), J.at(-6, 6), HP, m, 3);
}
// the cape down his back, over the hump: it lags a beat behind him and its hem is in rags
function cape(L, g, p) {
  const sw = p.sway || 0, fl = p.flare || 0, top = [g.at(D.T + 3, -9), g.at(D.T + 2, 0), g.at(D.T - 4, 8)];
  const hem = [add(g.at(4, -21), [-sw * 2.6 - fl * 1.3, -fl * 0.6]), add(g.at(13, -10), [-sw * 1.5 - fl * 0.5, 0]), add(g.at(26, 7), [-sw * 0.5, 0])];
  const m = drape(L, top, hem, HT, { folds: 1.7, depth: 0.5, base: 0.62, phase: 0.36 + sw * 0.05, lean: 0.4, turn: 0.26, rag: 7, seed: 5 });
  stitch(L, add(g.at(D.T - 2, -8), [0, 2]), add(g.at(D.T - 6, 5), [0, 2]), HP, m, 3);
}
// the coat's skirts behind the legs: long, to the calf, torn to ribbons at the hem; the lining shows where it turns
function tail(L, g, p) {
  const sw = p.sway || 0, fl = p.flare || 0, top = [g.at(4, -12), g.at(3, 4)], lo = Math.max(g.legN.ankle[1], g.legF.ankle[1]) - 22, bx = Math.min(g.legN.ankle[0], g.legF.ankle[0], g.hip[0] - 6);
  drape(L, top, [[bx - 12 - sw * 2 - fl, lo - 3 - fl * 0.4], [Math.max(bx + 12, g.hip[0] + 4) - sw, lo + 2]], CO, { folds: 1.5, depth: 0.44, base: 0.34, phase: 0.4 + sw * 0.04, lean: 0.5, lining: LN, rag: 10, seed: 2 });
}
// the skirts over the thighs to the knee, open down the front
function skirt(L, g, p) {
  const sw = p.sway || 0, kn = g.legN.knee, kf = g.legF.knee, top = [g.at(3, -11), g.at(2, 0), g.at(3, 10.4)];
  const front = Math.max(kn[0], kf[0]) + 5, back = Math.min(kn[0], kf[0]) - 8, ky = Math.max(kn[1], kf[1]) - 3;
  const m = drape(L, top, [[back - sw * 1.2, ky + 2], [(front + back) / 2 - sw * 0.7, ky + 5], [front - sw * 0.4, ky - 3]], CO, { folds: 1.6, depth: 0.5, base: 0.5, phase: 0.16 + sw * 0.05, lean: 0.4, lining: LN, rag: 5, seed: 7 });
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
  trim(L, m, VG, { w: 1.6, base: 0.5, only: (x, y) => J.st(x, y)[0] > h - 2.4 });
  const c = J.at(h + 1.6, 0); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 1, 2 + (k > 1 ? 1 : 0), 2 + (k > 1 ? 1 : 0), BZ[5]); L.px(Math.round(c[0]) - 1, Math.round(c[1]) - 1, BZ[6]);   // the clapper
}
// the coat from the rope at his waist to the collar: the hump, the lapels, what buttons are left, a patch, the rope belt,
// the bell and the keys on it, the coil of coffin rope at his back
function torso(L, g, p) {
  const sw = p.sway || 0;
  // the coil of rope hung at the back of the belt
  { const c = add(g.at(-4, -11), [-sw * 0.8, 0]), x = Math.round(c[0]), y = Math.round(c[1]); const m = sculpt(L, (M) => { M.ellipse(x, y, 6.4, 8.6, ON); hole(M, x, y, 2.6, 4.6); }, HP, { bevel: 1.8, base: 0.5, contrast: 0.5 });
    for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2, r0 = 3.4, r1 = 6; engrave(L, [[x + Math.cos(a) * r0, y + Math.sin(a) * r0 * 1.4], [x + Math.cos(a + 0.5) * r1, y + Math.sin(a + 0.5) * r1 * 1.4]], HP, m, { dark: 1, lip: false }); } }
  const body = sculpt(L, [g.at(-2, -11), g.at(8, -12.6), g.at(18, -15), g.at(27, -17), g.at(35, -16), g.at(41, -12), g.at(45, -6), g.at(45, 4), g.at(41, 9.6), g.at(33, 11.6), g.at(24, 11.4), g.at(12, 10.6), g.at(-2, 10)], CO, cloth(6, 0.42, { dome: 0.26, contrast: 0.54 }));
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
  { const k = add(g.at(1, 2), [-sw * 0.5, 2]), x = Math.round(k[0]), y = Math.round(k[1]); sculpt(L, (M) => { M.ellipse(x, y, 3.6, 3.6, ON); hole(M, x, y, 1.8, 1.8); }, IR, { bevel: 1, base: 0.66, spec: true });
    for (const [dx, l] of [[-2, 9], [1, 11]]) { const x1 = x + dx - Math.round(sw * 0.6); L.rect(x1, y + 3, 2, l, IR[4]); L.rect(x1, y + 3, 1, l, IR[5]); L.rect(x1 + 2, y + l - 1, 2, 2, IR[4]); } }
  // the high collar, turned up against the cold
  const cl = sculpt(L, [g.at(40, -12), g.at(48, -11.6), g.at(51.6, -4), g.at(49, 5), g.at(43, 9), g.at(39, 6)], CO, cloth(2.4, 0.56));
  engrave(L, [g.at(48, 4), g.at(42, 7.6)], CO, cl, { dark: 0, light: 5 });
  if (!p.bell) bell(L, add(g.at(2, 7.6), [0, 1]), 2 - sw * 5, 1);
}
// the hat: felt gone green, a soft crown fallen in, a brim as wide as his shoulders that droops at the back and is torn,
// a band of cord, and a candle stub stuck to the brim in its own wax. J = the head's frame
const HK = 1.16, hk = (pts) => pts.map(([s, t]) => [s * HK, t * HK]);
function hat(L, J) {
  const at = (s, t) => J.at(s * HK, t * HK);
  const brim = [[13.6, -22], [16.4, -23], [18.6, -17], [20.2, -9], [21, 2], [20.4, 11], [18.4, 18], [15.6, 22], [14, 21.4], [15.6, 16], [17.2, 9], [17.8, 0], [17.2, -9], [15.6, -16]];
  const cr = sculpt(L, J.pts(hk([[19.6, -10.6], [20, 9.6], [24, 10], [29, 8.4], [32.6, 4], [33.4, -1], [31.4, -4], [32.4, -8], [29, -11.6], [24, -12.4]])), HT, cloth(3, 0.58, { dome: 0.24, contrast: 0.56 }));
  engrave(L, [at(31, -4.6), at(27, -3), at(25, 2)], HT, cr, { dark: 0, light: 3 });        // where the crown has fallen in
  engrave(L, [at(30, 6), at(26, 7.4)], HT, cr, { dark: 1, lip: false });
  const bm = sculpt(L, J.pts(hk(brim)), HT, cloth(1.6, 0.7));
  L.poly(J.pts(hk([[13.6, -22], [15.6, -16], [17.2, -9], [17.8, 0], [17.2, 9], [15.6, 16], [14, 21.4], [15, 21.8], [16.6, 16], [18.2, 9], [18.8, 0], [18.2, -9], [16.6, -16], [14.6, -22.4]])), (x, y) => (bm.a(x, y) ? HT[0] : 0));   // its underside, in shadow
  for (const [s, t] of [[17.6, -20], [18.6, -15]]) { const q = at(s, t); L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 2, 3, 0); }   // torn at the back
  // the band: a cord twice round
  rope(L, [at(21.6, -11), at(22, 0), at(21.6, 9.6)], HP, 2);
  // the candle: a stub in a spill of wax on the brim before the crown
  const c = at(21, 12.4), x = Math.round(c[0]), y = Math.round(c[1]);
  L.rect(x - 3, y - 1, 7, 2, WX[1]); L.rect(x - 2, y - 2, 5, 1, WX[2]); L.rect(x - 1, y - 8, 3, 7, WX[1]); L.rect(x - 1, y - 8, 2, 6, WX[2]); L.rect(x + 2, y, 1, 3, WX[1]); L.rect(x - 3, y + 1, 1, 2, WX[0]); L.rect(x, y - 10, 1, 2, ER[1]);
  return [x, y - 10];
}
// the head: long, dead, grey. A heavy brow over a pit of an eye, a hooked nose, the cheek fallen in under its bone, long
// teeth, a jaw that hangs (jaw: how far), lank hair from under the hat, a root of beard. q = the top of the neck
function head(L, q, a, p) {
  const J = joint(q, a, 5), jw = p.jaw || 0, at = (s, t) => J.at(s * HK, t * HK), px = (s, t) => { const c = at(s, t); return [Math.round(c[0]), Math.round(c[1])]; }, P = (pts) => J.pts(hk(pts));
  // the hair behind: hanks to the collar
  const hr = new Img(L.w, L.h); hr.poly(P([[19, -8], [18, -12.6], [10, -14.6], [1, -14.6], [-6, -13], [-8, -10], [-2, -9], [5, -8], [12, -7]]), ON);
  L.poly(P([[19, -8], [18, -12.6], [10, -14.6], [1, -14.6], [-6, -13], [-8, -10], [-2, -9], [5, -8], [12, -7]]), (x, y) => { const t = J.st(x, y)[1] / HK; return SK[t < -12.4 ? 1 : t < -10 ? 2 : 1]; });
  for (const [s0, t0, s1, t1] of [[16, -10, -5, -11], [10, -12.6, -4, -13]]) engrave(L, [at(s0, t0), at(s1, t1)], SK, hr, { dark: 0, light: 3 });
  // the lower jaw, hinged under the ear
  sculpt(L, P([[7, 2], [6.4, 10], [4.4, 11.4], [0.4 - jw, 11.6], [-2.6 - jw, 9.6], [-2.6 - jw, 5], [0.4 - jw * 0.5, 0.6], [4, -1.6]]), SK, cloth(1.8, 0.54));
  // the beard: a root of it off the chin
  const bd = sculpt(L, P([[0.4 - jw, 11], [-3 - jw, 11.6], [-9 - jw, 10], [-14 - jw, 7], [-10.6 - jw, 6.2], [-12.6 - jw, 3.6], [-6 - jw, 3.6], [-2.6 - jw, 3], [-1 - jw, 6]]), BN, cloth(1.2, 0.5));
  for (const [t0, t1] of [[9.6, 8.4], [6.6, 5.4]]) engrave(L, [at(-2 - jw, t0), at(-10 - jw, t1)], BN, bd, { dark: 0, light: 3 });
  // the skull and the face
  const sk = sculpt(L, P([[3, -6], [6, -10], [12, -11.6], [19, -11], [23.6, -8], [25.6, -3], [25.6, 3], [24, 7.4], [21.6, 10], [20, 12], [18, 11.4], [17, 10], [15.4, 10.6], [13.4, 13.6], [10.6, 16.2], [9.6, 13.8], [8.6, 12.2], [7, 12.4], [6.2, 10.6], [5.4, 4], [4.4, -1]]), SK, cloth(2.6, 0.66, { dome: 0.14, contrast: 0.5 }));
  // the mouth: dark, the long teeth of both jaws across it
  if (jw > 0.4) { L.poly(P([[6.8, 3.6], [6.6, 10.6], [4.4 - jw * 0.2, 11.2], [1.4 - jw, 10.6], [1.8 - jw, 4]]), VOID); for (const t of [5.4, 7.4, 9.4]) { const a0 = at(6.4, t), a1 = at(5, t); L.line(a0[0], a0[1], a1[0], a1[1], BN[3]); const b0 = at(1.8 - jw, t + 0.6), b1 = at(3 - jw, t + 0.6); L.line(b0[0], b0[1], b1[0], b1[1], BN[2]); } }
  else { engrave(L, [at(6.2, 4.6), at(5.8, 11)], SK, null, { dark: 0, lip: false }); for (const t of [6, 8, 10]) { const [x, y] = px(6.4, t); L.rect(x, y - 1, 1, 2, BN[3]); } }
  // the cheek fallen in under its bone
  L.poly(P([[12.6, 9.4], [8.4, 10.8], [7.6, 5.6], [11, 4.4]]), (x, y) => (sk.a(x, y) ? SK[2] : 0)); L.poly(P([[11.6, 8.6], [9, 9.6], [8.6, 6.6], [10.6, 5.6]]), (x, y) => (sk.a(x, y) ? SK[1] : 0));
  engrave(L, [at(13.4, 4.4), at(13, 10)], SK, sk, { dark: 5, lip: false });
  // the pit of the eye under the brow, one point of light in it
  L.poly(P([[18.4, 10.8], [18, 5.6], [14.8, 5], [13.6, 8.4], [15, 11.2]]), (x, y) => (sk.a(x, y) ? SK[0] : 0));
  engrave(L, [at(19.4, 5), at(19.8, 11.4)], SK, sk, { dark: 5, lip: false });
  const [ex, ey] = px(16.2, 8.6);
  if (p.eye === 'shut') L.rect(ex - 1, ey, 3, 1, SK[2]); else { L.rect(ex - 1, ey - 1, 2, 2, Z.eye); L.px(ex - 1, ey - 1, EYE1); }
  engrave(L, [at(15, 11.4), at(11.6, 15)], SK, sk, { dark: 5, lip: false });                           // the bridge of the nose
  { const [x, y] = px(11, 13.4); L.rect(x - 1, y, 2, 1, SK[1]); }                                      // the nostril
  { const [x, y] = px(13.6, -2); L.rect(x - 1, y - 2, 3, 5, SK[3]); L.rect(x, y - 1, 1, 3, SK[1]); L.rect(x - 1, y - 2, 2, 1, SK[4]); }   // the ear
  let wick = null; if (p.hat !== false) wick = hat(L, J);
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
  for (const [s, t] of [[H + 17, 9], [H + 23, -5.2]]) { const q = J.at(s, t); for (const im of [L, bm]) im.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 2, 2, 0); }   // nicks in the edge
  trim(L, bm, ST.slice(2), { w: 1.8, base: 0.62, only: (x, y) => J.st(x, y)[0] > H + 4.5 });                                   // the edge, worn bright
  // the treads: the shoulders rolled over for the boot
  for (const f of [-1, 1]) sculpt(L, J.pts([[H - 0.6, f * 4.6], [H - 0.6, f * 11.4], [H + 2.4, f * 11.4], [H + 2.4, f * 4.6]]), IR, { bevel: 1, base: 0.74, spec: true });
  // the rib, raised: a lit line with its shadow beside it
  const lit = J.n[1] < 0 ? 1 : -1; L.poly(J.pts([[H + 2.6, -1.2], [H + 17, -0.8], [H + 19, 0], [H + 17, 0.8], [H + 2.6, 1.2]]), (x, y) => (bm.a(x, y) ? (J.st(x, y)[1] * lit > 0 ? IR[5] : IR[2]) : 0));
  // rust blooming in the shoulders and along the rib
  for (const [s, t, w, h] of [[H + 4, -8, 4, 3], [H + 6, 5.6, 3, 3], [H + 11, -4.6, 3, 2], [H + 13, 6, 2, 3]]) { const q = J.at(s, t), x = Math.round(q[0]), y = Math.round(q[1]); inlay(L, bm, (im) => { im.rect(x, y, w, h, RU[2]); im.rect(x, y, w - 1, 1, RU[3]); im.rect(x + 1, y + h - 1, w - 1, 1, RU[1]); }); }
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
  Fr.part((L) => { arm(L, g.armF, true, wF, sF, p.handF); capeFlap(L, g.armF, true, fl); }, { sep });
  if (p.bell) Fr.part((L) => bell(L, add(g.armF.hand, dir(p.bell.sw), 6), p.bell.sw, 1.5), { sep: INK });
  Fr.part((L) => tail(L, g, p), { sep });
  Fr.part((L) => leg(L, g.legF, true), { sep });
  Fr.part((L) => leg(L, g.legN, false), { sep, sepAll: true });
  Fr.part((L) => skirt(L, g, p), { sep });
  Fr.part((L) => torso(L, g, p), { sep, sepAll: true });
  Fr.part((L) => cape(L, g, p), { sep });
  Fr.part((L) => { const J = joint(T(add(g0.neck, g0.u2, -3)), g0.headA, 5); sculpt(L, J.pts(lathe([[0, 4.6], [10, 4]])), SK, cloth(1.6, 0.4)); hd = head(L, g.hq, g0.headA, p); }, { sep: SK[0], sepAll: true });
  if (!p.spBack && !p.noSpade) Fr.part((L) => spade(L, spd, p.spO || {}), { sep: INK });
  if (p.hatAt) Fr.part((L) => hat(L, joint(T(p.hatAt.q), p.hatAt.a, 5)), { sep: INK });
  Fr.part((L) => { arm(L, g.armN, false, wN, sN, p.handN); capeFlap(L, g.armN, false, fl); }, { sep, sepAll: true });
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
    hF: [22 + SWG[i] * 1.5, -56 + Math.abs(SWG[i]) * 0.5], handF: 'claw', sp: SHOULDER(0, BOB[i] + 69) }))) };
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
  // ---- the toll: the spade stood in the road, the grave-bell swung high in the far hand (the graveyard wakes to it)
  const tb = { planted: [30, 0], a: 2, sink: 10 }, toll = (sw, o = {}) => ({ ...BASE, hip: [0, -68], lean: 6, curl: 8, nod: -8, hN: [28, -84], fistN: 1, hF: [-14, -144], handF: 'fist', bell: { sw }, sp: tb, jaw: 2, ...o });
  A.toll = { loop: false, extra: { ring: [2, 4, 6] }, frames: [f(10, toll(170, { jaw: 0, hF: [-18, -112], lean: 10, curl: 14 })), f(6, toll(200, { sway: -1 })), f(8, toll(146, { hip: [1, -68], lean: 8, nod: -14, hF: [-8, -146], sway: 2 })), f(8, toll(214, { hip: [-1, -68], lean: 3, nod: -4, hF: [-20, -142], sway: -2 })),
    f(8, toll(146, { hip: [1, -68], lean: 8, nod: -14, hF: [-8, -146], sway: 2 })), f(8, toll(214, { hip: [-1, -68], lean: 3, nod: -4, hF: [-20, -142], sway: -2 })), f(8, toll(146, { hip: [1, -68], lean: 8, nod: -14, hF: [-8, -146], sway: 2 })), f(10, toll(180, { jaw: 1, hF: [-16, -130] }))] };
  // ---- he goes down into his ground (the dive), and comes up out of it under his quarry with the spade driven up
  const dive = (y, o = {}) => ({ ...BASE, hip: [0, y], lean: 10, curl: 12, nod: 20, fn: [6, y + LEG + 2, 0], ff: [-6, y + LEG + 2, 0], sp: SP([10, y - 62], 176, 8, 30), ...o });
  A.sink = { loop: false, frames: [f(10, pose({ hip: [0, -52], lean: 30, curl: 16, fn: [12, 0, 0], ff: [-12, 0, 10], sp: SP([22, -104], 4, 8, 34) })), f(6, dive(-36)), f(6, dive(10)), f(6, dive(70)), f(6, dive(150))] };
  const erupt = (y, o = {}) => ({ ...BASE, hip: [0, y], lean: -4, curl: -4, nod: -18, fn: [4, Math.max(0, y + LEG), 0], ff: [-5, Math.max(0, y + LEG + 1), 0], sp: SP([-2, y - 30], 178, 34, 52), jaw: 3, flare: 6, ...o });
  A.erupt = { loop: false, extra: { active: [0, 2] }, frames: [f(4, erupt(60, { smear: [[0, -4], [2, -40], [3, -84]], smearW: 12 })), f(4, erupt(-6, { smear: [[1, -50], [3, -110], [3, -150]], smearW: 12 })), f(14, erupt(-68, { flare: 9 })), f(10, erupt(-66, { jaw: 1, flare: 2 })), f(10, pose({ sp: SHOULDER(-4, -8, 206), sway: -2 }))] };
  // ---- half his life gone: he bows under it, then throws his head back and howls
  const howl = (dx) => pose({ hip: [-3 + dx, -70], lean: -6, curl: -10, nod: -26, jaw: 3, hF: [-34 + dx, -104], handF: 'claw', sp: SHOULDER(-4, -6, 214), flare: 5, sway: -2 });
  A.roar = { loop: false, frames: [f(8, pose({ hip: [-2, -65], lean: 24, curl: 30, nod: 16, sway: 2 })), f(10, howl(0)), f(6, howl(-1)), f(6, howl(0)), f(12, pose({ hip: [0, -68], sway: -1 }))] };
  // ---- struck while he stands: his head goes back and the far arm is flung out
  A.hurt = { loop: false, frames: [f(5, pose({ hip: [-3, -68], lean: 2, curl: 10, nod: -18, jaw: 2, hF: [-10, -74], handF: 'claw', sp: SHOULDER(-4, -2, 214), sway: -3, flare: 4 })), f(7, pose({ hip: [-2, -68], lean: 8, curl: 18, nod: -2, sway: -1 }))] };
  // ---- into his own grave: the blade finds no earth, he goes over after it, and is on his knees in the pit hauling
  // at the lip. These are drawn from the grave's floor (the road is 32 px up); the same half-buried man, drawn from
  // the road (sunk), is the Sexton beaten up out of his tunnel
  const pit = { planted: [14, 0], a: -8, sink: 6 };
  A.pitfall = { loop: false, frames: [
    f(5, pose({ hip: [16, -50], lean: 58, curl: 20, nod: 6, fn: [28, 0, -14], ff: [-10, -6, 40], sp: SP([52, -48], 40, 6, 30), jaw: 2, sway: 4, flare: 8, clip: false })),
    f(6, { ...BASE, hip: [92, -30], lean: 112, curl: 20, nod: -20, fn: [62, -50, 80], ff: [48, -36, 90], hN: [128, 6], handN: 'claw', hF: [136, 0], handF: 'claw', sp: { planted: [142, 32], a: -8, sink: 6 }, jaw: 3, sway: 6, flare: 12, clip: false })] };
  const inG = (o = {}) => ({ ...BASE, hip: [-6, -28], lean: 34, curl: 24, nod: -4, fn: [10, 0, 0], ff: [-22, 0, 70], hN: [21, -56], fistN: 1, hF: [26, -35], handF: 'claw', sp: pit, jaw: 2, ...o });
  const crash = { ...BASE, hip: [-6, -22], lean: 58, curl: 30, nod: 30, fn: [12, 0, 0], ff: [-22, 0, 70], hN: [22, -5], hF: [14, -3], sp: pit, jaw: 1, sway: 5, flare: 10 };
  const gHurt = inG({ hip: [-8, -27], lean: 22, curl: 14, nod: -26, jaw: 3, hF: [-14, -52], sway: -3 });
  const sunk = (p, s = 32) => ({ ...p, sunk: s, sp: { ...p.sp, planted: [14, 0] } });
  A.pitCrash = { loop: false, frames: [f(8, crash), f(8, { ...crash, hip: [-6, -24], lean: 50, nod: 20, hN: [22, -30], fistN: 1, flare: 2, sway: -2 })] };
  A.inGrave = { loop: true, frames: [f(10, inG()), f(10, inG({ hip: [-6, -26], lean: 38, nod: 0, hF: [27, -34], jaw: 1, sway: 1 }))] };
  A.graveHurt = { loop: false, frames: [f(8, gHurt)] };
  A.chokeUp = { loop: false, frames: [f(5, sunk({ ...crash, hip: [-6, -34], lean: 8, curl: 0, nod: -30, hN: [14, -96], handN: 'claw', hF: [-24, -92], handF: 'claw', jaw: 3, flare: 12, noSpade: 1 }, 40)), f(8, sunk({ ...crash, noSpade: 1 }))] };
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
  const mk = { planted: [30, 0], a: 2, sink: 12 }, grip0 = add([30, 0], dir(2), -(LEN - 12)), hatAt = { q: add(grip0, [-1, 19]), a: 172 };
  const kn = (o) => ({ ...BASE, hip: [-6, -34], lean: 20, curl: 24, nod: 16, fn: [12, 0, 0], ff: [-26, 0, 70], hN: [29, -58], fistN: 1, hF: [29, -46], fistF: 1, sp: mk, jaw: 2, ...o });
  A.death = { loop: false, frames: [
    f(8, pose({ hip: [-4, -68], lean: -10, curl: -6, nod: -22, jaw: 3, hF: [-28, -96], handF: 'claw', sp: { b: [32, -92], a: 150, hn: 8, hf: null }, flare: 5, sway: -3 })),
    f(10, { ...BASE, hip: [-4, -64], lean: 10, curl: 18, nod: 8, hN: [29, -80], fistN: 1, hF: [29, -66], fistF: 1, sp: mk, jaw: 2, sway: 2 }),
    f(12, kn({})),
    f(12, kn({ hip: [-6, -33], nod: 8, hF: [26, -96], fistF: 0, jaw: 1 })),
    f(16, kn({ hip: [-6, -32], lean: 24, curl: 28, nod: 22, hF: [28, -92], fistF: 0, hat: false, hatAt, jaw: 1, eye: 'shut' })),
    f(22, kn({ hip: [-6, -31], lean: 30, curl: 30, nod: 30, hN: [18, -5], fistN: 0, hF: [8, -3], fistF: 0, hat: false, hatAt, jaw: 0, eye: 'shut' })),
    ...[18, 38, 62].map((s) => f(8, kn({ hip: [-6, -31], lean: 30, curl: 30, nod: 30, hN: [18, -5], fistN: 0, hF: [8, -3], fistF: 0, hat: false, hatAt, jaw: 0, eye: 'shut', sunk: s, sp: { ...mk, planted: [30, -s] }, hatAt: { q: [hatAt.q[0], hatAt.q[1] - s], a: hatAt.a } }))),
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
  F.part((P) => { for (const [x, w] of [[-5, 6], [W - 1, 5]]) sculpt(P, [[x0 + x, y0 + 1], [x0 + x + 1, y0 - 3], [x0 + x + w - 1, y0 - 3], [x0 + x + w, y0 + 1]], DT, { bevel: 1.4, base: 0.6 }); tuft(P, x0 - 6, y0, 2); tuft(P, x0 + W + 3, y0, 2);
    // the spoil, heaped beyond one end
    const m = sculpt(P, [[x0 + W + 4, y0 + 1], [x0 + W + 8, y0 - 7], [x0 + W + 17, y0 - 11], [x0 + W + 27, y0 - 7], [x0 + W + 32, y0 + 1]], DT, { bevel: 3.4, base: 0.52, contrast: 0.5, dome: 0.24 });
    clodsOn(P, m, [[x0 + W + 11, y0 - 8, 4], [x0 + W + 20, y0 - 5, 3], [x0 + W + 9, y0 - 3, 3]]); });
  { const img = F.img, src = Img.from(img); img.outline(INK, { only: (x, y) => y <= y0 && !(x >= x0 && x < x0 + W) }); void src; }
  clipRow(F.img, y0 + Dp);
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
  for (const [nm, F] of [['grave', mound(false)], ['grave_open', mound(true)], ['pit', pitImg()], ['spade', spadeStill()], ...[0, 1, 2].map((k) => ['furrow_' + k, furrow(k)])]) addStill(B, nm, F.img, F.ox, F.oy, nm.replace(/_\d$/, ''));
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
