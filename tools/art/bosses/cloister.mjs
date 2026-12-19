// The Marble Warden: the boss of the Marble Cloister (src/bosses/cloister.js), atlas boss_cloister.
// The knight-saint carved for the cloister garth: two and a half times Straker's height in white marble. A saint's
// bearded head under a gilt laurel, eyes shut in prayer, a pierced and rayed nimbus behind it; a carved cuirass with
// the castle's bell on the breast, lamed pauldrons edged in gilt, a gilt belt, an apron and a long tabard over greaves,
// a mantle from the shoulders that lags and settles behind every move, and a greatsword as long as he is tall: a gilt
// disc pommel, a wired grip, curled quillons, a fullered marble blade. He stands on his plinth until the portcullis
// falls. At half his life the stone cracks along veins of gold ichor and his eyes open: the cracks and the eyes are
// their own small frames (<frame>k) laid over the whole figure, so nothing is painted twice.
// Every frame is posed on a skeleton and built part by part in each part's own snapped frame (tools/art/bosses/
// _forge.mjs): forms modelled from their silhouettes, lit from the one light, never a rotated or scaled bitmap.
import { Img, C, clamp, lerp, Atlas } from '../px.mjs';
import { Frame, ribbon, dir, add, sub, len, ikp } from '../rig.mjs';
import { ENV as E, BOSSES_1 as B1, PHOBOS as PH } from '../palette.mjs';
import { tone, lit, unit, P, axes, lump, clipRow, bakeAnims, addStill, angled, contact, INK } from './_kit1.mjs';
import { joint, lathe, sculpt, inlay, trim, rivets, along, engrave, crack, drape, blade, guard, grip, pommel, smear, arc, rim, despeckle, audit, angOf, step, ON, hole, crumble } from './_forge.mjs';

const MB = E.marble, GD = E.gold, IC = B1.ichor;
const D = { T: 40, UA: 24, FA: 23, TH: 31, SH: 30, ANK: 5, GRIP: 16, BLADE: 84 };

// ---------------------------------------------------------------- skeleton
// pose: hip, lean, curl, nod, fn / ff feet, sw = the sword { b: the pommel [x, y], a: rig angle pommel -> point } held in
// both hands (hn, hf: how far up the grip each hand is), or hN / hF free hands; halo (false: he has thrown it), cr (cracked)
function solve(p) {
  const hip = p.hip, u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0));
  const mid = add(hip, u1, D.T * 0.5), neck = add(mid, u2, D.T * 0.5), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const shN = add(add(neck, u2, -5), f2, 3), shF = add(add(neck, u2, -5), f2, -4);
  const sw = p.sw, along = (d) => add(sw.b, dir(sw.a), d);
  const arm = (sh, t) => { const r = ikp(sh, t, D.UA, D.FA, 1); return { sh, el: r.mid, hand: r.end }; };
  const leg = (root, f) => { const r = ikp(root, [f[0], f[1] - D.ANK], D.TH, D.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, u - D.T / 2), f2, v));
  const headA = 180 - p.lean - (p.curl || 0) - (p.nod || 0), hq = add(neck, dir(headA), 8);
  const armN = arm(shN, p.hN || along(sw.hn ?? 11)), armF = arm(shF, p.hF || along(sw.hf ?? 5));
  return { hip, mid, neck, u1, u2, f1, f2, at, headA, hq, armN, armF, legN: leg(add(hip, f1, 2), p.fn), legF: leg(add(hip, f1, -3), p.ff), sw };
}

// ---------------------------------------------------------------- parts
// Every part is drawn in frame pixels. far: the limb on the far side of him (a step and a half down the ramp).
const FAR = -0.2;
const mb = (bevel, base, o = {}) => ({ bevel, base: base + 0.27, contrast: 0.5, ...o });   // white marble: the crown of a form sits high on the ramp
// a vein in the marble: a faint grey line that belongs to the stone (kept to the form's mask)
const vein = (L, pts, m) => engrave(L, pts, MB, m, { dark: 4, lip: false });

function foot(L, ankle, pitch, far) {
  const J = joint(ankle, 90 + pitch, 5), b = far ? FAR : 0;
  // the sabaton: a heel cup, three lames over the instep, a squared toe
  const m = sculpt(L, J.pts([[-5.5, -3], [-6, 4.6], [6, 5.6], [14, 5.2], [16, 2.6], [10, -0.6], [3.5, -4.2], [-2, -4.6]]), MB, mb(2, 0.56 + b));
  for (const s of [3, 7, 11]) engrave(L, [J.at(s, -3.5), J.at(s + 2.5, 5.4)], MB, m, { dark: 2, light: 6 });
  engrave(L, [J.at(-6, 3.4), J.at(15.5, 4)], MB, m, { dark: 2, lip: false });   // the sole
}
function leg(L, g, far, cr) {
  const b = far ? FAR : 0, Jt = joint(g.root, angOf(g.root, g.knee)), Jg = joint(g.knee, angOf(g.knee, g.ankle)), TH = len(sub(g.knee, g.root)), SH = len(sub(g.ankle, g.knee));
  sculpt(L, Jt.pts(lathe([[-3, 8], [6, 8.6], [TH * 0.6, 7.6], [TH + 1, 6.4]])), MB, mb(4, 0.44 + b));                    // the cuisse, under the apron
  // the greave: a swelling calf, a ridge down the front, a turned band over the ankle
  const m = sculpt(L, Jg.pts(lathe([[-2, 6.2], [5, 7.2], [13, 6.6], [SH - 6, 4.6], [SH - 1, 5.2], [SH + 2, 4.8]])), MB, mb(2.6, 0.56 + b));
  const f = Jg.n[0] > 0 ? 1 : -1;
  engrave(L, [Jg.at(3, f * 2.2), Jg.at(SH - 7, f * 1.6)], MB, m, { dark: 6, lip: false });                               // the ridge catches the light
  engrave(L, [Jg.at(SH - 5, -6), Jg.at(SH - 5, 6)], MB, m, { dark: 2, light: 6 });
  if (!far) vein(L, [Jg.at(6, -f * 5), Jg.at(11, -f * 2), Jg.at(18, -f * 3.5)], m);
  // the poleyn: a domed cop with a wing behind it and a rosette
  sculpt(L, Jg.pts([[-5, -f * 4], [-1, -f * 9.5], [4, -f * 8], [3, -f * 3]]), MB, mb(1.6, 0.5 + b));
  const k = sculpt(L, (M) => M.ellipse(g.knee[0] + f * 0.5, g.knee[1], 6.6, 6.2, ON), MB, mb(2.6, 0.62 + b, { dome: 0.22 }));
  if (!far) rivets(L, [[g.knee[0] + f * 1 - 1, g.knee[1] - 1]], MB, k);
  foot(L, g.ankle, g.pitch, far);
  if (cr && !far) crack(L, Jg.at(2, f * 4), Jg.a + 12 * f, 20, MB, m, { glow: IC, seed: 5 });
}
// a gauntleted hand: closed on the grip (along the weapon's frame W at s) or open along the forearm
function hand(L, el, q, far, W, s) {
  const b = far ? FAR : 0;
  if (W) {
    const m = sculpt(L, W.pts([[s - 4.6, -4.8], [s + 4.4, -5.2], [s + 5, 3.4], [s + 2, 5], [s - 4, 4.6]]), MB, mb(1.8, 0.62 + b));
    for (const d of [-2, 0.6, 3]) engrave(L, [W.at(s + d, -5), W.at(s + d - 0.5, 1.5)], MB, m, { dark: 2, lip: false });   // the fingers over the grip
    engrave(L, [W.at(s - 4, 2), W.at(s + 4, 2.2)], MB, m, { dark: 3, light: 7 });                                          // the knuckle plate
    return;
  }
  const J = joint(q, angOf(el, q), 6), m = sculpt(L, J.pts([[-3, -4.2], [3, -4.6], [9.5, -3.6], [11, 0], [9, 3.6], [3, 4.4], [-3, 4]]), MB, mb(1.8, 0.62 + b));
  for (const t of [-1.8, 0.4, 2.4]) engrave(L, [J.at(4, t), J.at(10, t * 0.9)], MB, m, { dark: 2, lip: false });
  sculpt(L, J.pts([[1, 3], [6, 6.4], [8, 5], [4, 2]]), MB, mb(1, 0.58 + b));                                               // the thumb
}
function arm(L, a, far, cr, W, s) {
  const b = far ? FAR - 0.04 : 0, Ju = joint(a.sh, angOf(a.sh, a.el)), Jf = joint(a.el, angOf(a.el, a.hand)), UA = len(sub(a.el, a.sh)), FA = len(sub(a.hand, a.el));
  // the sleeve of mail carved to the elbow, gathered in two folds
  const mu = sculpt(L, Ju.pts(lathe([[2, 6.4], [UA * 0.5, 6.9], [UA + 1, 5.6]])), MB, mb(3, 0.44 + b));
  for (const q of [0.45, 0.72]) engrave(L, [Ju.at(UA * q, -6.5), Ju.at(UA * q + 3, 6.5)], MB, mu, { dark: 2, light: 5 });
  // the vambrace: flared at the wrist, two turned bands
  const mf = sculpt(L, Jf.pts(lathe([[0, 5], [7, 5.8], [FA - 7, 4.6], [FA - 3, 5.4], [FA - 1, 5]])), MB, mb(2.2, 0.58 + b));
  for (const q of [4, FA - 6]) engrave(L, [Jf.at(q, -6), Jf.at(q, 6)], MB, mf, { dark: 2, light: 7 });
  if (!far) vein(L, [Jf.at(6, 3), Jf.at(11, 0.5), Jf.at(16, 2.5)], mf);
  // the couter: a cop with a point behind
  const e = a.el; sculpt(L, Ju.pts([[UA - 3, 4], [UA + 3, 9.5], [UA + 5, 3]]), MB, mb(1.4, 0.5 + b));
  sculpt(L, (M) => M.ellipse(e[0], e[1], 5.6, 5.4, ON), MB, mb(2.2, 0.62 + b, { dome: 0.2 }));
  hand(L, a.el, a.hand, far, W, s);
  if (cr && !far) crack(L, Jf.at(2, -3), Jf.a, 16, MB, mf, { glow: IC, seed: 11 });
}
// the pauldron: three lames lapped down the arm, each edged in gilt, a rosette on the top one
function pauldron(L, a, far) {
  const b = far ? FAR : 0, J = joint(a.sh, angOf(a.sh, a.el), 6);
  for (let k = 2; k >= 0; k--) {
    const s0 = -7 + k * 5, w = 11 - k * 1.2, m = sculpt(L, J.pts(lathe([[s0, w * 0.55], [s0 + 3, w], [s0 + 8, w * 0.96], [s0 + 10, w * 0.7]])), MB, mb(2.6, 0.62 - k * 0.04 + b, { dome: 0.12 }));
    trim(L, m, GD, { w: 1.6, base: far ? 0.36 : 0.56, only: (x, y) => J.st(x, y)[0] > s0 + 7 });
    if (!k && !far) rivets(L, [J.at(s0 + 4, -1)], GD, m);
  }
}
// the mantle: from the shoulders down his back to the calf; its hem is where the pose leaves it (sway: how far it lags)
function mantle(L, g, p) {
  const sw = p.sway || 0, fl = p.flare || 0, top = [g.at(D.T - 1, -11), g.at(D.T - 3, -4), g.at(D.T - 7, 3)], hy = g.hip[1] + 44 - Math.abs(sw) * 0.6 - fl * 0.5;
  const hem = [[g.hip[0] - 25 - sw * 3 - fl, hy - 3], [g.hip[0] - 14 - sw * 2.2 - fl * 0.5, hy + 3], [g.hip[0] - 3 - sw, hy]];
  drape(L, top, hem, MB, { folds: 2.6, depth: 0.4, base: 0.54, phase: 0.15 + sw * 0.05, lean: 0.3, turn: 0.1, trim: MB.slice(3), trimW: 3, seed: 3 });
}
// the back of the surcoat, behind the legs: long, to the calf
function tail(L, g, p) {
  const sw = p.sway || 0, top = [g.at(3, -12), g.at(3, 4)], lo = Math.max(g.legN.ankle[1], g.legF.ankle[1]) - 12, bx = Math.min(g.legN.ankle[0], g.legF.ankle[0]);
  drape(L, top, [[bx - 9 - sw * 1.5, lo - 2], [Math.max(bx + 14, g.hip[0] + 4) - sw, lo + 1]], MB, { folds: 2, depth: 0.36, base: 0.56, phase: 0.4, trim: GD.slice(1, 5), trimW: 2 });
}
// the apron over the thighs and the tabard hanging between them with the bell on it
function apron(L, g, p) {
  const sw = p.sway || 0, kn = g.legN.knee, kf = g.legF.knee, top = [g.at(2, -13), g.at(1, 0), g.at(2, 13)];
  const front = Math.max(kn[0], kf[0]) + 8, back = Math.min(kn[0], kf[0]) - 8, ky = Math.max(kn[1], kf[1]) - 5;
  drape(L, top, [[back - sw, ky - 1], [(front + back) / 2 - sw * 0.6, ky + 3], [front - sw * 0.4, ky - 2]], MB, { folds: 3, depth: 0.4, base: 0.8, phase: 0.1, trim: GD.slice(1, 6), trimW: 2 });
  const tx = g.at(1, 6), ty = ky + 15, T0 = [[tx[0] - 6, tx[1]], [tx[0] + 6, tx[1]]], T1 = [[tx[0] - 6 - sw * 1.6, ty], [tx[0] + 6 - sw * 1.6, ty - 1]];
  const m = drape(L, T0, T1, MB, { folds: 1, depth: 0.26, base: 0.88, phase: 0.2, trim: GD.slice(1, 6), trimW: 2 });
  const c = [Math.round((T0[0][0] + T1[1][0]) / 2) - 3, Math.round(ty - 13)];
  inlay(L, m, (t) => t.blit(BELL, c[0], c[1]));
}
// the gilt bell, the castle's device, pixelled by hand
const BELL = (() => { const g = ['..33..', '.3443.', '.3454.', '.3454.', '334543', '345554', '333333', '..23..'], im = new Img(6, 8); g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') im.px(x, y, GD[+ch]); })); return im; })();
function torso(L, g, p, cr) {
  // the fauld: three lames below the belt line
  const fa = sculpt(L, [g.at(-3, -12.5), g.at(-3, 12.5), g.at(15, 13), g.at(15, -13)], MB, mb(3, 0.48));
  for (const u of [3.5, 9]) engrave(L, [g.at(u, -13), g.at(u, 13)], MB, fa, { dark: 2, light: 6 });
  // the cuirass: a deep chest, the pectoral line carved, a gorget at the throat
  const ch = sculpt(L, [g.at(13, -13.5), g.at(13, 14), g.at(24, 16.5), g.at(34, 16), g.at(40, 11), g.at(42, 2), g.at(41, -8), g.at(36, -13.5), g.at(24, -14.5)], MB, mb(5, 0.56, { dome: 0.16 }));
  engrave(L, [g.at(22, 16), g.at(20.5, 8), g.at(22, 1)], MB, ch, { dark: 3, light: 7 });
  engrave(L, [g.at(33, 15), g.at(31, 9), g.at(31.5, 3)], MB, ch, { dark: 4, lip: false });
  vein(L, [g.at(17, -8), g.at(23, -4), g.at(27, -9), g.at(34, -5)], ch);
  inlay(L, ch, (t) => { const c = g.at(31, 4); t.blit(BELL, Math.round(c[0]) - 3, Math.round(c[1])); });
  // the belt: gilt, with a square clasp
  const be = sculpt(L, [g.at(11, -13.5), g.at(11, 14.5), g.at(15.5, 14.5), g.at(15.5, -13.5)], GD, { bevel: 1.6, base: 0.52, contrast: 0.4, spec: true });
  rivets(L, along([g.at(13, -10), g.at(13, 4)], 5), GD, be);
  const cl = g.at(13.4, 10); L.rect(Math.round(cl[0]) - 2, Math.round(cl[1]) - 3, 5, 6, GD[1]); L.rect(Math.round(cl[0]) - 1, Math.round(cl[1]) - 2, 3, 4, GD[5]); L.px(Math.round(cl[0]), Math.round(cl[1]), GD[2]);
  const go = g.at(D.T, 1); sculpt(L, (M) => M.ellipse(go[0], go[1], 8.5, 4.2, ON), MB, mb(1.8, 0.6));
  if (cr) { crack(L, g.at(4, -9), 200, 34, MB, ch, { glow: IC, seed: 2 }); crack(L, g.at(30, -2), 150, 16, MB, ch, { glow: IC, seed: 7 }); crack(L, g.at(1, 6), 170, 14, MB, fa, { glow: IC, seed: 9 }); }
}
// the head: a saint's. A long skull, the hair carved back in waves under a gilt laurel, a heavy brow over shut eyes
// (open and burning when the stone has cracked), a straight nose, a moustache and a long beard combed forward
function head(L, q, a, p) {
  const J = joint(q, a, 5), cr = p.cr, at = (s, t) => J.at(s, t), px = (s, t) => { const c = J.at(s, t); return [Math.round(c[0]), Math.round(c[1])]; };
  // the whole head: skull, brow, nose, lips, chin
  const sk = sculpt(L, J.pts([[2, -6], [4, -9.5], [10, -11.5], [17, -11.5], [23, -9], [26, -4], [26.5, 2], [24.5, 7], [21, 9.6], [18.4, 10.6], [16.8, 10], [12.4, 14.2], [11, 11.2], [9.6, 11.6], [8.2, 10.8], [6.4, 11.2], [3, 9.5], [1, 5], [0, 0], [1, -4]]), MB, mb(3, 0.62, { dome: 0.1 }));
  // the beard, off the jaw and the chin, combed forward and down in locks; the moustache over the lip
  const bd = sculpt(L, J.pts([[8.2, 11], [6, 13.4], [0, 14.6], [-7, 14], [-12, 11], [-14, 7.4], [-9, 6], [-4, 3.6], [1, -3.6], [5.4, -3], [7.4, 1.6], [8.4, 6.6]]), MB, mb(2.2, 0.46));
  for (const [s0, t0, s1, t1] of [[5.6, 10.6, -8.5, 11.6], [5, 6.4, -10.6, 8.4], [3.4, 1.6, -5.4, 5.6]]) engrave(L, [at(s0, t0), at((s0 + s1) / 2, (t0 + t1) / 2 + 1), at(s1, t1)], MB, bd, { dark: 2, light: 7 });
  sculpt(L, J.pts([[10.2, 9.4], [9.4, 12.6], [7.2, 11.6], [8.4, 7]]), MB, mb(1, 0.54));
  // the hair: one carved mass from the brow over the crown to the nape, a step down from the face, cut in waves
  const hr = sculpt(L, J.pts([[20.4, 10.4], [23, 10.6], [26.6, 6.6], [28, 0], [27, -6], [23.5, -10.6], [17, -13], [9, -13], [3.5, -10.6], [0.5, -6.6], [3.6, -4], [8, -3.6], [13, -3.2], [17.4, 0.4], [19.4, 5]]), MB, mb(2.2, 0.4));
  for (const w of [[[25, 4.6], [23, 0], [25, -4.6]], [[21.4, -2.6], [18.6, -7], [21, -10]], [[15.6, -5.4], [12.4, -9.4], [14.4, -12]], [[9.4, -5.4], [6.4, -9], [4.4, -6.4]]]) engrave(L, w.map((q2) => at(q2[0], q2[1])), MB, hr, { dark: 2, light: 6 });
  // the laurel: gilt leaves in a row along the hairline
  for (const [s, t] of [[21.4, 9.4], [22.4, 5.4], [22.6, 1.2], [21.6, -3], [19.4, -6.8], [16, -9.6]]) { const [x, y] = px(s, t); L.rect(x - 1, y - 1, 4, 2, GD[3]); L.rect(x, y - 1, 2, 1, GD[5]); L.px(x - 1, y, GD[1]); L.px(x + 2, y, GD[2]); }
  // under the brow: its shadow, and the eye
  const [ex, ey] = px(15.6, 7.6);
  L.rect(ex - 3, ey - 2, 7, 1, MB[3]);
  if (cr) { L.rect(ex - 2, ey - 1, 4, 2, IC[3]); L.rect(ex - 1, ey - 1, 2, 1, IC[4]); L.px(ex - 2, ey + 1, IC[1]); L.px(ex + 1, ey + 1, IC[1]); }
  else { L.rect(ex - 2, ey - 1, 4, 1, MB[5]); L.hline(ex - 2, ex + 1, ey, MB[2]); }
  { const [x, y] = px(11.8, 12.2); L.px(x, y, MB[3]); }                                                    // the nostril
  engrave(L, [at(13.4, 4), at(11, 7.4)], MB, sk, { dark: 5, lip: false });                                 // the cheekbone
  { const [x, y] = px(13.4, -1); L.rect(x - 1, y - 2, 3, 5, MB[5]); L.rect(x, y - 2, 2, 1, MB[7]); L.px(x, y, MB[3]); }   // the ear
  if (cr) crack(L, at(23, -3), J.a + 190, 16, MB, hr, { glow: IC, seed: 4 });
  return J;
}
// the nimbus: a gilt ring, pierced, twelve rays between it and an inner band, a stud at the end of every ray
function nimbus(L, c) {
  const x = Math.round(c[0]), y = Math.round(c[1]), R = 21;
  const m = sculpt(L, (M) => { M.ellipse(x, y, R, R, ON); hole(M, x, y, R - 4, R - 4); }, GD, { bevel: 2, base: 0.56, contrast: 0.5, spec: true, specAt: 0.8 });
  for (let i = 0; i < 12; i++) { const a = (i / 12) * Math.PI * 2 + 0.26, cx = Math.cos(a), sy = Math.sin(a); L.line(x + cx * (R - 9), y + sy * (R - 9), x + cx * (R - 5), y + sy * (R - 5), GD[sy < 0.2 ? 4 : 2]); }
  const m2 = sculpt(L, (M) => { M.ellipse(x, y, R - 8, R - 8, ON); hole(M, x, y, R - 10.2, R - 10.2); }, GD, { bevel: 1.2, base: 0.46, contrast: 0.5 });
  rivets(L, Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return [x + Math.cos(a) * (R - 2) - 1, y + Math.sin(a) * (R - 2) - 1]; }), GD, m);
  void m2;
}
// the greatsword: a gilt disc pommel with a stone in it, a grip bound in wire, curled quillons, a fullered blade of
// marble with a cross cut in the forte
function sword(L, sw, o = {}) {
  const J = joint(sw.b, sw.a, 2), G0 = D.GRIP, BL = D.BLADE;
  grip(L, J, 0, G0, 2.3, [MB[1], MB[2], MB[3], MB[4]], { wire: GD, pitch: 4 });
  const bm = blade(L, J, G0 + 2, G0 + BL, 5.8, MB, { fuller: true, fullerW: 1, fullerI: 3, tip: 15, taper: 0.78 });
  engrave(L, [J.at(G0 + 9, -3), J.at(G0 + 9, 3)], MB, bm, { dark: 2, lip: false }); engrave(L, [J.at(G0 + 6, 0), J.at(G0 + 14, 0)], MB, bm, { dark: 2, lip: false });
  guard(L, J, G0 + 1, 12, GD, { w: 3.4, curl: 2 });
  pommel(L, J, -3.4, 3.8, GD, { gem: o.cr ? IC : E.glass });
  if (o.cr) crack(L, J.at(G0 + 16, 3), sw.a + 8, 40, MB, bm, { glow: IC, seed: 6, fork: false, jag: 50 });
  return J;
}

// ---------------------------------------------------------------- the whole figure
const SM = PH.smear;
export function drawWarden(p) {
  const Fr = new Frame(380, 300, 190, 262), g0 = solve(p), T = (q) => Fr.P(q), sep = MB[1], cr = !!p.cr;
  // the skeleton in frame pixels
  const TA = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) }), TL = (l) => ({ root: T(l.root), knee: T(l.knee), ankle: T(l.ankle), pitch: l.pitch });
  const g = { ...g0, hip: T(g0.hip), at: (u, v) => T(g0.at(u, v)), legN: TL(g0.legN), legF: TL(g0.legF), armN: TA(g0.armN), armF: TA(g0.armF), neck: T(g0.neck), hq: T(g0.hq) };
  const swd = { b: T(g0.sw.b), a: g0.sw.a }, W = joint(swd.b, swd.a, 2), gripN = p.hN ? null : W, gripF = p.hF ? null : W;
  const haloC = joint(g.hq, g0.headA, 5).at(14, -3);
  if (p.smearB) Fr.part((L) => smear(L, p.smearB.map(T), p.smearW || 9, SM, { side: p.smearSide ?? 1 }));
  if (p.halo !== false) Fr.part((L) => nimbus(L, haloC), { sep: INK });
  Fr.part((L) => mantle(L, g, p), { sep });
  if (p.swBack) Fr.part((L) => sword(L, swd, { cr }), { sep: INK });
  Fr.part((L) => { arm(L, g.armF, true, cr, gripF, g0.sw.hf ?? 5); pauldron(L, g.armF, true); }, { sep });
  Fr.part((L) => tail(L, g, p), { sep });
  Fr.part((L) => leg(L, g.legF, true, cr), { sep });
  Fr.part((L) => leg(L, g.legN, false, cr), { sep, sepAll: true });
  Fr.part((L) => apron(L, g, p), { sep });
  Fr.part((L) => torso(L, g, p, cr), { sep, sepAll: true });
  Fr.part((L) => { const J = joint(T(add(g0.neck, g0.u2, -3)), g0.headA, 5); sculpt(L, J.pts(lathe([[0, 5.4], [12, 4.6]])), MB, mb(2, 0.4)); head(L, g.hq, g0.headA, p); }, { sep, sepAll: true });
  if (!p.swBack) Fr.part((L) => sword(L, swd, { cr }), { sep: INK });
  Fr.part((L) => { arm(L, g.armN, false, cr, gripN, g0.sw.hn ?? 11); pauldron(L, g.armN, false); }, { sep, sepAll: true });
  if (p.clip !== false) clipRow(Fr.img, Fr.oy + 1);
  rim(Fr.img, { up: 1, peak: true, cap: 1 }); despeckle(Fr.img, { keep: (c) => c === IC[4] || c === GD[5] });
  if (p.crumble) Fr.img = crumble(Fr.img, p.crumble, Fr.oy + 1, { seed: 4 });
  if (p.smear) { const L = Fr.layer(); smear(L, p.smear.map(T), p.smearW || 9, SM, { side: p.smearSide ?? 1 }); Fr.img.blit(L, 0, 0); }
  Fr.finish();
  const tip = add(g0.sw.b, dir(g0.sw.a), D.GRIP + D.BLADE), gd = add(g0.sw.b, dir(g0.sw.a), D.GRIP + 2);
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: { tip, guard: gd, hand: g0.armN.hand, head: g0.hq, hip: g0.hip, halo: [haloC[0] - Fr.ox, haloC[1] - Fr.oy] } };
}

// ---------------------------------------------------------------- stills: the plinth, the shards, the nimbus thrown and fallen, the rubble
function plinth(broken) {
  const F = new Frame(96, 44, 48, 40), y1 = F.oy;
  F.part((L) => {
    // a moulded base, a panelled die, a moulded cap
    sculpt(L, [[10, y1 - 6], [86, y1 - 6], [86, y1 + 1], [10, y1 + 1]], MB, { bevel: 2, base: 0.62, contrast: 0.4 });
    const die = sculpt(L, [[15, y1 - 27], [81, y1 - 27], [81, y1 - 6], [15, y1 - 6]], MB, { bevel: 3, base: 0.56, contrast: 0.4 });
    for (const x of [36, 60]) engrave(L, [[x, y1 - 25], [x, y1 - 8]], MB, die, { dark: 3, light: 6 });
    for (const x0 of [18, 39, 63]) { engrave(L, [[x0 + 2, y1 - 22], [x0 + 15, y1 - 22]], MB, die, { dark: 3, lip: false }); engrave(L, [[x0 + 2, y1 - 11], [x0 + 15, y1 - 11]], MB, die, { dark: 6, lip: false }); }
    inlay(L, die, (t) => t.blit(BELL, 45, y1 - 21));
    const cap = sculpt(L, [[10, y1 - 34], [86, y1 - 34], [86, y1 - 29], [83, y1 - 27], [13, y1 - 27], [10, y1 - 29]], MB, { bevel: 2, base: 0.74, contrast: 0.44 });
    if (broken) { for (const [x, w, d] of [[20, 9, 6], [44, 14, 9], [70, 8, 5]]) for (let i = 0; i < w; i++) for (let j = 0; j < d - Math.abs(i - w / 2) * (d / w) * 1.6; j++) L.px(x + i, y1 - 34 + j, 0); crack(L, [48, y1 - 26], 10, 18, MB, die, { seed: 3 }); crack(L, [26, y1 - 27], -20, 12, MB, die, { seed: 8 }); }
    void cap;
  });
  rim(F.img); clipRow(F.img, F.oy + 1); F.finish();
  return F;
}
function shard(k) {   // a burst of marble splinters out of the floor; k = 0 rising .. 2 falling back
  const F = new Frame(36, 40, 18, 36), y1 = F.oy, hs = [[12, 8, 16], [22, 30, 24], [14, 17, 10]][k];
  F.part((L) => { [[8, hs[0], -3], [17, hs[1], 2], [27, hs[2], 4]].forEach(([x0, h, lean], i) => { const m = sculpt(L, [[x0 - 4, y1], [x0 - 1 + lean * 0.4, y1 - h * 0.55], [x0 + lean, y1 - h], [x0 + 2 + lean * 0.5, y1 - h * 0.5], [x0 + 4, y1]], MB, { bevel: 1.6, base: 0.66 - i * 0.06, contrast: 0.5 }); engrave(L, [[x0 - 1, y1 - 2], [x0 + lean * 0.8, y1 - h + 3]], MB, m, { dark: 3, lip: false }); }); });
  rim(F.img); clipRow(F.img, F.oy + 1); F.finish({ selout: false });
  return F;
}
function haloRing(L, a, c, i) {   // the nimbus in flight, turning about its upright: as wide as the turn shows it
  const w = [21, 14, 4, 14][i], R = 21, x = Math.round(c[0]), y = Math.round(c[1]);
  if (w < 6) { sculpt(L, [[x - 2, y - R], [x + 2, y - R], [x + 2, y + R], [x - 2, y + R]], GD, { bevel: 1.4, base: 0.56, spec: true }); return; }
  const m = sculpt(L, (M) => { M.ellipse(x, y, w, R, ON); hole(M, x, y, Math.max(1, w - 4), R - 4); }, GD, { bevel: 2, base: 0.56, contrast: 0.5, spec: true, specAt: 0.8 });
  sculpt(L, (M) => { M.ellipse(x, y, w * 0.6, R - 8, ON); hole(M, x, y, Math.max(1, w * 0.6 - 2), R - 10); }, GD, { bevel: 1.2, base: 0.44, contrast: 0.5 });
  void a; void m;
}
function nimbusDown() {   // the nimbus struck out of the air, lying on the flags: a ring seen nearly edge on
  const F = new Frame(52, 20, 26, 16); F.part((L) => { sculpt(L, (M) => { M.ellipse(26, 11, 21, 5, ON); hole(M, 26, 10.4, 16, 2.6); }, GD, { bevel: 1.6, base: 0.5, contrast: 0.5, spec: true }); });
  rim(F.img); F.finish(); return F;
}
function block(L, a, c) {   // a voussoir out of the arcade, tumbling
  const J = joint(c, a, 0), m = sculpt(L, J.pts([[-10, -7], [10, -8.5], [11, 7], [-9, 8]]), MB, { bevel: 2.4, base: 0.62, contrast: 0.5 });
  engrave(L, [J.at(-8, 2), J.at(9, 1)], MB, m, { dark: 3, light: 6 }); engrave(L, [J.at(-2, -7), J.at(-1, 1)], MB, m, { dark: 3, lip: false });
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const BASE = { hip: [0, -60], lean: 4, curl: 3, nod: 4, fn: [9, 0, 0], ff: [-9, 0, 0], sway: 0, flare: 0 };
// the sword carried point-down before him, both hands on the grip, the point resting on the floor
const LOW = (dx = 0, dy = 0) => ({ b: [22 + dx, -66 + dy], a: 48, hn: 12, hf: 4 });
const pose = (o) => ({ ...BASE, sw: LOW(), ...o });
const SW = (b, a) => ({ b, a, hn: 12, hf: 4 });
const tipOf = (sw) => add(sw.b, dir(sw.a), D.GRIP + D.BLADE);
// the path the blade's outer third swept between two poses of the sword, turning the way `way` says (-1: the angle falls)
function swept(s0, s1, way = -1, n = 10) {
  let a1 = s1.a; if (way < 0) while (a1 > s0.a) a1 -= 360; else while (a1 < s0.a) a1 += 360;
  return Array.from({ length: n + 1 }, (_, i) => { const t = i / n; return add([lerp(s0.b[0], s1.b[0], t), lerp(s0.b[1], s1.b[1], t)], dir(lerp(s0.a, a1, t)), D.GRIP + D.BLADE - 8); });
}
export function anims() {
  const A = {}, P0 = pose;
  // ---- the statue on its plinth: hands on the pommel, the point on the ground, head bowed
  const prayer = P0({ lean: 0, curl: 6, nod: 22, fn: [6, 0, 0], ff: [-6, 0, 0], sw: { b: [22, -98], a: 2, hn: 2, hf: 0.5 } });
  A.statue = { loop: true, frames: [f(60, prayer)] };
  A.wake = { loop: false, frames: [f(24, prayer), f(16, { ...prayer, nod: 6, curl: 2 }), f(14, P0({ nod: -6, sway: -2, sw: { b: [22, -90], a: 20, hn: 4, hf: 1 } })), f(16, P0({ sway: 1 }))] };
  // ---- at rest: the breath goes through him (hips, chest, head), the mantle a beat behind it
  A.idle = { loop: true, frames: [f(12, P0({})), f(12, P0({ hip: [0, -60.6], curl: 2, nod: 5, sway: 0.4 })), f(12, P0({ hip: [0, -61], curl: 1, nod: 6, sway: 1, sw: LOW(0, -1) })), f(12, P0({ hip: [0, -61], curl: 1, nod: 6, sway: 1.4, sw: LOW(0, -1) })), f(12, P0({ hip: [0, -60.4], curl: 2, nod: 5, sway: 1 })), f(12, P0({ sway: 0.4 }))] };
  // ---- the walk: a planted foot goes back six pixels a frame, as the ground does under him
  const PL = [12, 6, 0, -6, -12], SWG = [[-7, -6, 18], [1, -9, 4], [9, -4, -10]];
  const foot = (i) => (i < 5 ? [PL[i], 0, i === 0 ? -6 : i === 4 ? 10 : 0] : SWG[i - 5]);
  const BOB = [-58.4, -59.4, -61, -60, -58.4, -59.4, -61, -60];
  A.walk = { loop: true, extra: { adv: [6, 6, 6, 6, 6, 6, 6, 6] }, frames: BOB.map((y, i) => f(10, P0({ hip: [1, y], lean: 6, curl: 3 + (i % 4 === 0 ? 2 : 0), nod: 3, fn: foot(i), ff: foot((i + 4) % 8), sway: [2.4, 2, 1.4, 1.8, 2.4, 2, 1.4, 1.8][i], sw: LOW(0, y + 60) }))) };
  // ---- the cleave: he coils, heaves the sword up over his right shoulder, holds, and brings it down into the floor
  const coil = P0({ hip: [-1, -58], lean: 10, curl: 8, nod: 6, sw: SW([18, -74], 80), ff: [-12, 0, 0], fn: [11, 0, 0], sway: -1 });
  const up1 = P0({ hip: [-2, -61], lean: 0, curl: -4, nod: -4, sw: SW([10, -116], 200), ff: [-14, 0, 0], fn: [12, 0, 0], sway: -2 });
  const up2 = P0({ hip: [-4, -61.4], lean: -8, curl: -8, nod: -10, sw: SW([0, -122], 232), ff: [-16, 0, 0], fn: [12, 0, 0], sway: -3 });
  const dnS = SW([36, -96], 120), hitS = SW([40, -54], 60);
  const dn = P0({ hip: [6, -54], lean: 26, curl: 14, nod: 6, sw: dnS, fn: [26, 0, -8], ff: [-16, 0, 14], sway: 3, flare: 4, smear: swept(up2.sw, dnS), smearSide: -1, smearW: 16 });
  const hit = P0({ hip: [10, -46], lean: 40, curl: 16, nod: 10, sw: hitS, fn: [30, 0, -10], ff: [-18, 0, 22], sway: 5, flare: 8, smear: swept(dnS, hitS), smearSide: -1, smearW: 14 });
  const settle = P0({ hip: [11, -43], lean: 44, curl: 18, nod: 16, sw: SW([41, -50], 58), fn: [30, 0, -10], ff: [-18, 0, 24], sway: 2, flare: 3 });
  const stuck = P0({ hip: [10, -45], lean: 42, curl: 16, nod: 14, sw: SW([40, -52], 60), fn: [30, 0, -10], ff: [-18, 0, 22], sway: -1 });
  A.cleaveUp = { loop: false, frames: [f(7, coil), f(8, up1), f(9, up2)] };
  A.cleaveHold = { loop: true, frames: [f(5, up2), f(5, { ...up2, hip: [-5, -61.4], sway: -2.4 })] };
  A.cleave = { loop: false, extra: { active: [0, 1] }, frames: [f(3, dn), f(3, hit), f(5, settle), f(6, stuck)] };
  A.cleaveStuck = { loop: true, frames: [f(8, stuck), f(8, { ...stuck, hip: [9, -46], lean: 40, sway: -1.6 })] };
  A.cleaveBack = { loop: false, frames: [f(8, P0({ hip: [8, -48], lean: 34, curl: 12, sw: SW([38, -60], 66), fn: [28, 0, -8], ff: [-16, 0, 18], sway: -2 })), f(8, P0({ hip: [5, -54], lean: 20, curl: 8, sw: SW([32, -70], 84), fn: [20, 0, -4], ff: [-14, 0, 10], sway: -3 })), f(8, P0({ hip: [2, -59], lean: 8, sw: LOW(4, -4), sway: -1 })), f(6, P0({ sway: 1 }))] };
  // ---- the sweep: the hips turn away and the sword is drawn back level at the shoulder, held, then swung flat across
  const backS = SW([-4, -70], 266), back = P0({ hip: [-4, -58], lean: -4, curl: -6, nod: -2, sw: backS, swBack: 1, fn: [14, 0, 0], ff: [-18, 0, 8], sway: -2 });
  A.sweepUp = { loop: false, frames: [f(7, P0({ hip: [0, -59], lean: 2, curl: 2, sw: SW([14, -68], 330), swBack: 1, sway: -1 })), f(8, P0({ hip: [-2, -59], lean: 0, sw: SW([6, -70], 296), swBack: 1, fn: [12, 0, 0], ff: [-14, 0, 4], sway: -1.6 })), f(9, back)] };
  A.sweepHold = { loop: true, frames: [f(5, back), f(5, { ...back, hip: [-5, -58], sway: -1.4 })] };
  const s1S = SW([26, -66], 90), s2S = SW([30, -66], 62);
  const s1 = P0({ hip: [6, -58], lean: 14, curl: 6, nod: 2, sw: s1S, fn: [22, 0, -6], ff: [-14, 0, 12], sway: 4, flare: 6, smear: [[-100, -72], [-44, -60], [30, -56], [118, -62]], smearSide: 1, smearW: 10 });
  const s2 = P0({ hip: [8, -58], lean: 10, curl: 2, nod: 0, sw: s2S, fn: [22, 0, -6], ff: [-14, 0, 12], sway: 6, flare: 9, smear: swept(s1S, s2S), smearSide: -1, smearW: 7 });
  A.sweep = { loop: false, extra: { active: [0] }, frames: [f(4, s1), f(6, s2), f(8, P0({ hip: [7, -58], lean: 12, curl: 4, sw: SW([29, -64], 48), fn: [20, 0, -4], ff: [-14, 0, 10], sway: 2, flare: 3 })), f(8, P0({ hip: [3, -59], lean: 6, sw: SW([25, -66], 44), sway: -2 })), f(6, P0({ sway: 1 }))] };
  // ---- the leap: down into a crouch, up and over with the sword raised point-down, and down on him
  const crouch = P0({ hip: [-2, -38], lean: 30, curl: 10, nod: -6, fn: [18, 0, 0], ff: [-18, 0, 16], sw: SW([20, -60], 30), sway: -3 });
  A.leapCrouch = { loop: false, frames: [f(6, P0({ hip: [0, -52], lean: 14, fn: [14, 0, 0], ff: [-14, 0, 8], sway: -1 })), f(6, P0({ hip: [-1, -44], lean: 24, curl: 8, fn: [16, 0, 0], ff: [-16, 0, 12], sw: SW([20, -62], 36), sway: -2 })), f(8, crouch)] };
  const air = P0({ hip: [0, -64], lean: 4, curl: -4, nod: 10, fn: [12, -10, -10], ff: [-10, -18, 20], sw: SW([20, -128], 176), sway: 2, flare: 12 });
  A.leapAir = { loop: true, frames: [f(6, air), f(6, { ...air, fn: [12, -12, -12], ff: [-8, -20, 24], flare: 15 })] };
  const plS = SW([26, -96], 2), plunge = P0({ hip: [2, -42], lean: 26, curl: 14, nod: 16, fn: [18, 0, -4], ff: [-20, 0, 20], sw: plS, sway: -4, flare: 16, smear: [[26, -200], [27, -150], [28, -90], [28, -6]], smearSide: 1, smearW: 9 });
  A.leapLand = { loop: false, extra: { active: [0] }, frames: [f(4, plunge), f(8, { ...plunge, smear: undefined, hip: [2, -39], lean: 30, flare: 6, sway: 3 }), f(12, { ...plunge, smear: undefined, flare: 0, sway: 1 }), f(10, P0({ hip: [0, -54], lean: 14, sw: LOW(0, -6), sway: -2 })), f(8, P0({ sway: 1 }))] };
  // ---- the vigil: he sets the point on the floor before him and goes back to the stone he was; struck or left a
  // while, he answers with a long thrust at a standing man's chest
  const kneel = P0({ hip: [-2, -50], lean: 6, curl: 10, nod: 18, fn: [14, 0, 0], ff: [-16, 0, 20], sw: { b: [24, -96], a: 2, hn: 3, hf: 0.5 }, sway: -1 });
  A.vigilDown = { loop: false, frames: [f(8, P0({ hip: [0, -57], lean: 4, curl: 6, nod: 10, sw: { b: [23, -86], a: 24, hn: 8, hf: 3 } })), f(10, kneel)] };
  A.vigil = { loop: true, frames: [f(10, kneel), f(10, { ...kneel, nod: 19, sway: -0.6 })] };
  const drawn = P0({ hip: [-8, -52], lean: -6, curl: -4, nod: -4, fn: [12, 0, 0], ff: [-22, 0, 10], sw: SW([-22, -64], 90), sway: -4 });
  const thS = SW([52, -58], 90), thrust = P0({ hip: [22, -48], lean: 30, curl: 8, nod: -8, fn: [44, 0, -10], ff: [-14, 0, 30], sw: thS, sway: 8, flare: 12, smear: [[20, -58], [70, -59], [120, -58], [148, -58]], smearSide: -1, smearW: 6 });
  A.riposteHold = { loop: true, frames: [f(4, drawn), f(4, { ...drawn, hip: [-9, -52], sway: -3.4 })] };
  A.riposte = { loop: false, extra: { active: [0] }, frames: [f(4, thrust), f(12, { ...thrust, smear: undefined, hip: [23, -47], sway: 4, flare: 4 }), f(8, P0({ hip: [14, -52], lean: 20, fn: [34, 0, -6], ff: [-10, 0, 20], sw: SW([40, -62], 80), sway: -2 })), f(8, P0({ hip: [5, -58], lean: 8, fn: [20, 0, 0], ff: [-8, 0, 6], sw: LOW(6, -3), sway: -3 })), f(6, P0({ sway: 1 }))] };
  // struck from behind while he keeps the vigil: he reels forward over the sword
  A.stagger = { loop: false, frames: [f(6, P0({ hip: [4, -50], lean: 30, curl: 18, nod: 26, fn: [20, 0, 0], ff: [-10, 0, 14], sw: { b: [30, -90], a: 8, hn: 3, hf: 0.5 }, sway: 6, flare: 6 })), f(30, P0({ hip: [6, -44], lean: 38, curl: 20, nod: 30, fn: [22, 0, 0], ff: [-12, 0, 20], sw: { b: [34, -88], a: 4, hn: 3, hf: 0.5 }, sway: 2 })), f(10, P0({ hip: [2, -54], lean: 16, curl: 8, nod: 10, sw: LOW(2, -2), sway: -2 }))] };
  // ---- the nimbus thrown: he reaches up behind his head for it, and sends it spinning flat across the cloister
  const reach = P0({ hip: [-2, -60], lean: -6, curl: -8, nod: -6, sw: SW([24, -64], 14), hF: [-10, -118], sway: -2 });
  A.haloUp = { loop: false, frames: [f(7, P0({ hip: [-1, -60], lean: 0, curl: -2, hF: [8, -96], sway: -1 })), f(8, { ...reach, hF: [-4, -112] }), f(9, reach)] };
  A.haloThrow = { loop: false, extra: { throwAt: 1 }, frames: [f(4, P0({ hip: [4, -60], lean: 14, hF: [58, -80], halo: false, sway: 4, flare: 5, smear: [[-14, -124], [22, -116], [46, -98], [60, -82]], smearSide: -1, smearW: 6 })), f(6, P0({ hip: [5, -60], lean: 15, hF: [62, -76], halo: false, sway: 2 }))] };
  A.haloWait = { loop: true, frames: [f(8, P0({ hip: [2, -60], lean: 8, hF: [40, -86], halo: false })), f(8, P0({ hip: [2, -60.6], lean: 8, hF: [40, -87], halo: false, sway: 0.6 }))] };
  A.haloCatch = { loop: false, frames: [f(6, P0({ hip: [1, -60], lean: 4, hF: [34, -96], halo: false })), f(6, P0({ hip: [0, -60], lean: 0, curl: -2, hF: [6, -116], sway: -1 })), f(8, P0({ sway: 1 }))] };
  // ---- the nimbus struck down: bare-headed, he goes to it and stoops for it
  const bare = (p) => ({ ...p, halo: false });
  A.idleBare = { loop: true, frames: A.idle.frames.map((q) => f(q.dur, bare(q.p))) };
  A.walkBare = { loop: true, extra: { adv: [6, 6, 6, 6, 6, 6, 6, 6] }, frames: A.walk.frames.map((q) => f(q.dur, bare(q.p))) };
  A.reel = { loop: false, frames: [f(8, bare(P0({ hip: [-4, -58], lean: -12, curl: -10, nod: -22, hF: [-2, -100], sway: -4 }))), f(14, bare(P0({ hip: [-3, -57], lean: -6, curl: -4, nod: -8, hF: [10, -92], sway: -1 }))), f(8, bare(P0({})))] };
  const stoop = bare(P0({ hip: [6, -40], lean: 46, curl: 20, nod: 20, fn: [22, 0, 0], ff: [-14, 0, 24], sw: { b: [44, -98], a: 4, hn: 3, hf: null }, hF: [40, -8], sway: 4 }));
  A.stoop = { loop: false, frames: [f(8, bare(P0({ hip: [3, -52], lean: 24, curl: 10, hF: [36, -40], sw: { b: [34, -90], a: 12, hn: 6, hf: null } }))), f(12, stoop), f(8, P0({ hip: [3, -52], lean: 20, curl: 4, hF: [30, -70], halo: false, sw: { b: [34, -90], a: 12, hn: 6, hf: null } })), f(8, P0({ hip: [0, -60], lean: 0, curl: -2, hF: [6, -116], sway: -1 })), f(6, P0({ sway: 1 }))] };
  // ---- the cracking: he stops, the stone splits along gold, and the eyes open
  A.crack = { loop: false, frames: [f(10, P0({ hip: [-3, -57], lean: -10, curl: -12, nod: -20, sw: { b: [24, -64], a: 30, hn: 12, hf: null }, hF: [-6, -86], sway: -3 })), f(18, P0({ hip: [-2, -56], lean: 18, curl: 18, nod: 26, sw: SW([24, -64], 20), sway: 3 })), f(14, P0({ hip: [-3, -61], lean: -8, curl: -10, nod: -18, sway: -4, flare: 6 })), f(12, P0({ sway: 1 }))] };
  // ---- the end: he staggers, goes down on a knee on his sword, bows his head, the nimbus drops, and the stone gives way
  const kn = (o) => P0({ hip: [-2, -36], lean: 14, curl: 8, nod: 24, fn: [18, 0, 0], ff: [-24, 0, 70], sw: { b: [30, -98], a: 2, hn: 2, hf: 0.5 }, ...o });
  A.death = { loop: false, frames: [f(10, P0({ hip: [-4, -58], lean: -12, curl: -10, nod: -26, sw: SW([24, -64], 40), sway: -4, flare: 4 })), f(8, P0({ hip: [-2, -50], lean: 2, curl: 4, nod: 0, fn: [14, 0, 0], ff: [-18, 0, 30], sw: { b: [28, -92], a: 10, hn: 6, hf: 2 }, sway: 2 })), f(14, kn({ nod: 10, sway: 3 })), f(26, kn({})), f(10, kn({ halo: false })), f(8, kn({ halo: false, hip: [-2, -32], lean: 22, curl: 14, nod: 30 })), f(8, kn({ halo: false, hip: [-2, -27], lean: 30, curl: 20, nod: 36, sway: 2 })),
    ...[0.3, 0.55, 0.8, 1].map((k) => f(6, kn({ halo: false, hip: [-2, -27], lean: 30, curl: 20, nod: 36, sway: 2, crumble: k })))] };
  return A;
}

// every pose is painted twice, whole and cracked: the whole figure goes in the atlas, and beside it only what the
// cracking changed (the ichor in the seams, the open eyes) as <frame>k, to be laid over it
export function bake() {
  const atlas = new Atlas(2048), A = anims(), meta = { kinds: { cloister: {} } }, seen = new Map(), preview = []; let n = 0;
  for (const [name, an] of Object.entries(A)) {
    const m = (meta.kinds.cloister[name] = { frames: [], dur: an.frames.map((q) => q.dur), loop: !!an.loop }), pts = {};
    an.frames.forEach((fr, i) => {
      const key = JSON.stringify(fr.p); let hit = seen.get(key);
      if (!hit) {
        const r = drawWarden(fr.p), k = `cw_${n++}`, c = drawWarden({ ...fr.p, cr: 1 }), ov = new Img(r.img.w, r.img.h);
        for (let j = 0; j < ov.d.length; j++) if (c.img.d[j] !== r.img.d[j] && c.img.d[j] >>> 24) ov.d[j] = c.img.d[j];
        atlas.add(k, r.img, { ox: r.ox, oy: r.oy }); atlas.add(k + 'k', ov, { ox: r.ox, oy: r.oy });
        hit = { key: k, img: r.img, crk: c.img, ox: r.ox, oy: r.oy, pts: r.pts }; seen.set(key, hit);
      }
      m.frames.push(hit.key); preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, anim: name, i }); preview.push({ img: hit.crk, ox: hit.ox, oy: hit.oy, anim: name + ' cracked', i });
      for (const [pn, q] of Object.entries(hit.pts)) (pts[pn] || (pts[pn] = new Array(an.frames.length).fill(0)))[i] = [Math.round(q[0]), Math.round(q[1])];
    });
    m.pt = pts; if (an.extra) Object.assign(m, an.extra);
  }
  const B = { atlas, meta, preview };
  for (const [nm, F] of [['plinth', plinth(false)], ['plinth_broken', plinth(true)], ['nimbus_down', nimbusDown()], ...[0, 1, 2].map((k) => ['shard_' + k, shard(k)])]) addStill(B, nm, F.img, F.ox, F.oy, nm.replace(/_\d$/, ''));
  angled(B, 'nimbus', 4, 48, (L, a, c, i) => haloRing(L, a, c, i));
  angled(B, 'block', 8, 30, (L, a, c) => block(L, a, c));
  return B;
}

if (process.argv[1] && process.argv[1].endsWith('cloister.mjs')) {
  const out = process.env.OUT || '/tmp/out/', { preview } = bake(), only = process.argv[2];
  const fr = preview.filter((p) => (only ? p.anim.startsWith(only) : !/cracked/.test(p.anim)));
  contact(fr, { cols: 6, cell: [260, 250], origin: [110, 228], title: 'THE MARBLE WARDEN' }).save(out + 'boss_cloister' + (only ? '_' + only.replace(/\W/g, '') : '') + '.png', +(process.argv[3] || 2));
  console.log(fr.length, 'frames');
}
