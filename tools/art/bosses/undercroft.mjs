// The Larder Butcher: the boss of the Undercroft (src/bosses/undercroft.js), atlas boss_undercroft.
// The castle kitchens' butcher, dead in his own cold larder and still at work: a hulk of bruised, pallid meat twice
// Straker's height and three times his breadth. A hump of back and shoulder, a belly like a cask hung out over his belt,
// arms like hams in buckled leather cuffs, a small bald head sunk between the shoulders: a shelf of brow over little
// lit eyes, a broken nose, an underslung jaw with two tusks, the scalp sewn shut, and a crushed cook's toque. A leather
// apron black with old blood from the collar to the knee, a belt with his knives in it, patched breeches, hobnailed
// boots turned down at the top. In the near fist a cleaver as long as Straker's leg (pinned wooden scales, an iron
// bolster, a blade black from the forge with the castle's bell struck in it, a ground edge, notched and bloody); in the
// far one a meat hook on a chain. While he waits he hones the cleaver on a steel. At half his life he throws the hook
// down and draws a second cleaver from under his apron.
// Every frame is posed on a skeleton and built part by part in each part's own snapped frame (tools/art/bosses/
// _forge.mjs): forms modelled from their silhouettes, lit from the one light, never a rotated or scaled bitmap.
import { Img, lerp, Atlas, fbm, hash } from '../px.mjs';
import { Frame, ribbon, dir, add, sub, len, ikp, LIGHT } from '../rig.mjs';
import { ENV as E, ZOMBIE as Z, BOSSES_1 as B1, GORE, PHOBOS as PH } from '../palette.mjs';
import { clipRow, bakeAnims, addStill, angled, contact, INK } from './_kit1.mjs';
import { joint, lathe, sculpt, inlay, trim, rivets, along, engrave, drape, chain, haft, smear, rim, despeckle, angOf, ON, hole, crumble } from './_forge.mjs';

const MT = B1.meat, AP = B1.apron, IR = E.iron, ST = Z.helm, WD = E.wood, BT = Z.boot, HS = Z.hose, LN = Z.gambeson, BN = Z.bone, BZ = E.bronze, BLD = GORE.blood, GUT = Z.gut, RST = Z.rust, SM = PH.smear;
const D = { T: 48, UA: 29, FA: 27, TH: 30, SH: 27, ANK: 7, CHAIN: 24, HAFT: 11, BLADE: 40, STEEL: 48 };

// ---------------------------------------------------------------- skeleton
// pose: hip, lean, curl, nod, fn / ff (feet [x, y, pitch]), hN = the near (cleaver) fist with cl = the cleaver's rig
// angle from it (null: empty-handed), hF = the far fist, holding the hook's chain (hook: where the hook hangs or flies,
// hookA its angle; hookOn false: none) or, with two, a second cleaver at cl2; steel (the honing steel in the far fist,
// at that angle), cask (the centre of a cask held in both hands), jaw (0..1 open), glow (the eyes lit), top (the head
// drawn over the raised near arm), sway (how far the apron and the toque lag behind him), tq (the toque: false = lost)
function solve(p) {
  const hip = p.hip, u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0));
  const mid = add(hip, u1, D.T * 0.5), neck = add(mid, u2, D.T * 0.5), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const at = (u, v = 0) => (u < D.T / 2 ? add(add(hip, u1, u), f1, v) : add(add(mid, u2, u - D.T / 2), f2, v));
  const shN = at(D.T - 9, 2), shF = at(D.T - 8, -7);
  const arm = (sh, t, bend = 1) => { const r = ikp(sh, t, D.UA, D.FA, bend); return { sh, el: r.mid, hand: r.end }; };
  const leg = (root, f) => { const r = ikp(root, [f[0], f[1] - D.ANK], D.TH, D.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const headA = 180 - p.lean - (p.curl || 0) - (p.nod || 0), hq = at(D.T - 2, 9);
  const armN = arm(shN, p.hN, p.bendN ?? 1), armF = arm(shF, p.hF, p.bendF ?? 1);
  return { hip, mid, neck, u1, u2, f1, f2, at, headA, hq, armN, armF, legN: leg(add(hip, f1, 5), p.fn), legF: leg(add(hip, f1, -6), p.ff), hkEnd: p.hook || add(armF.hand, [1 - (p.sway || 0) * 1.5, D.CHAIN]) };
}

// ---------------------------------------------------------------- parts
// Every part is drawn in frame pixels. far: the limb on the far side of him (a step down the ramp).
const FAR = -0.2;
const fl = (bevel, base, o = {}) => ({ bevel, base: base + 0.1, contrast: 0.5, ...o });
const fwd = (J) => (J.n[0] >= 0 ? 1 : -1);   // which sign of t is his front on a limb that hangs
// the bruises: livid patches that belong to the part (laid in the part's own frame, so they never swim)
const livid = (J, seed, k = 0.16) => (x, y, v) => { const [s, t] = J.st(x, y); return fbm(s * 0.085 + seed, t * 0.085 - seed, seed, 2) > 0.66 ? v - k : v; };
// a sewn wound: a dark cut, and stitches across it every four pixels
function suture(L, pts, m) {
  engrave(L, pts, MT, m, { dark: 0, lip: false });
  for (const q of along(pts, 4, 2)) { const x = Math.round(q[0]), y = Math.round(q[1]); for (const [i, j] of [[-1, -1], [1, 1]]) if (m.a(x + i, y + j)) L.px(x + i, y + j, MT[1]); }
}
// a form drawn along a bent line (a hook, a strap): the line's own silhouette, then modelled
function tube(L, pts, ws, R, o) { const m = new Img(L.w, L.h); ribbon(m, pts, ws, () => ON, { flat: o.flat }); sculpt(L, m, R, o); return m; }
const buckle = (L, q) => { const x = Math.round(q[0]), y = Math.round(q[1]); L.rect(x - 2, y - 2, 4, 5, BZ[5]); L.rect(x - 1, y - 1, 2, 3, BT[0]); L.px(x - 2, y - 2, BZ[6]); L.px(x + 1, y + 2, BZ[3]); L.px(x - 2, y + 2, BZ[3]); };

function boot(L, ankle, pitch, far) {
  const J = joint(ankle, 90 + pitch, 5), b = far ? FAR : 0;   // s toward the toe, t down to the sole
  const m = sculpt(L, J.pts([[-8.5, -6], [-9.5, 4], [-9, 7.6], [19, 7.6], [20.5, 4], [18, 0], [10, -2.6], [5, -7.6], [-3, -8.4]]), BT, { bevel: 2.6, base: 0.52 + b, contrast: 0.5 });
  inlay(L, m, (t) => t.poly(J.pts([[-10, 5.4], [21, 5.4], [21, 8], [-10, 8]]), BT[0]));                             // the sole, a dark welt
  engrave(L, [J.at(11, -2.6), J.at(12.6, 5)], BT, m, { dark: 1, light: 4 });                                        // the toecap's seam
  engrave(L, [J.at(-1, -7.6), J.at(2.6, 1), J.at(1.6, 5)], BT, m, { dark: 1, lip: false });                         // the crease across the instep
  if (!far) rivets(L, [J.at(15, 1.6), J.at(-6, 1.6)], IR, m);                                                       // hobnails
}
function leg(L, g, far) {
  const b = far ? FAR : 0, Jt = joint(g.root, angOf(g.root, g.knee)), Jg = joint(g.knee, angOf(g.knee, g.ankle)), TH = len(sub(g.knee, g.root)), SH = len(sub(g.ankle, g.knee)), f = fwd(Jt), fg = fwd(Jg);
  // the breeches: a great thigh, bagged at the knee, creased at the groin
  const mt = sculpt(L, Jt.pts(lathe([[-4, 12.5], [6, 13.5], [TH * 0.62, 12], [TH + 3, 10]])), HS, { bevel: 5, base: 0.5 + b, contrast: 0.56 });
  engrave(L, [Jt.at(3, f * 12), Jt.at(7, f * 4), Jt.at(6, -f * 3)], HS, mt, { dark: 0, light: 2 });
  engrave(L, [Jt.at(TH - 6, -f * 10), Jt.at(TH - 3, f * 1), Jt.at(TH - 7, f * 9)], HS, mt, { dark: 0, light: 3 });
  if (!far) {   // a patch sewn on the thigh
    const pm = new Img(L.w, L.h); pm.poly(Jt.pts([[9, -f * 2], [9.6, f * 6.6], [18, f * 6], [17.4, -f * 2.6]]), ON);
    inlay(L, mt, (t) => { for (let i = 0; i < pm.d.length; i++) if (pm.d[i]) t.d[i] = HS[1]; }); trim(L, pm, HS, { w: 1.2, base: 0.2 });
    for (const q of along(Jt.pts([[9, -f * 2], [9.6, f * 6.6], [18, f * 6], [17.4, -f * 2.6], [9, -f * 2]]), 3)) { const x = Math.round(q[0]), y = Math.round(q[1]); if (mt.a(x, y) && ((x + y) & 1)) L.px(x, y, LN[2]); }
  }
  // the boot's leg, and its top turned down in a thick cuff with a notch at the back
  const ms = sculpt(L, Jg.pts(lathe([[0, 10], [7, 9.4], [SH - 7, 7.6], [SH + 2, 7.4]])), BT, { bevel: 3.6, base: 0.44 + b, contrast: 0.5 });
  for (const q of [SH - 9, SH - 4]) engrave(L, [Jg.at(q, -8), Jg.at(q + 1.6, 0), Jg.at(q, 8)], BT, ms, { dark: 1, light: 3 });   // it sags in rings over the ankle
  const mc = sculpt(L, Jg.pts(lathe([[-3, 10.6], [0, 11.6], [5, 11], [7, 9.8]])), BT, { bevel: 1.8, base: 0.64 + b, contrast: 0.46 });
  engrave(L, [Jg.at(5.4, -11), Jg.at(6.4, 0), Jg.at(5.4, 11)], BT, mc, { dark: 1, lip: false });
  if (!far) { const q = Jg.at(1.6, fg * 6); buckle(L, q); }
  // the knee, the breeches bagged over the boot top
  sculpt(L, (M) => M.ellipse(g.knee[0] + f * 0.5, g.knee[1] - 1, 10.4, 8.6, ON), HS, { bevel: 3, base: 0.56 + b, contrast: 0.5, dome: 0.16 });
  boot(L, g.ankle, g.pitch, far);
}
// a fist closed on a haft (along the weapon's frame W at s), or closed on nothing along the forearm
function fist(L, el, q, far, W, s = 0) {
  const b = far ? FAR : 0;
  if (W) {
    const m = sculpt(L, W.pts([[s - 6, -6.6], [s + 5.6, -7], [s + 6.6, 3], [s + 3, 6.6], [s - 5.6, 6]]), MT, fl(2.2, 0.62 + b));
    for (const d of [-3, 0, 3]) engrave(L, [W.at(s + d, -7), W.at(s + d - 0.6, 1.6)], MT, m, { dark: 1, lip: false });   // four fingers over the haft
    engrave(L, [W.at(s - 5, 2.4), W.at(s + 5.6, 2.6)], MT, m, { dark: 2, light: 5 });                                  // the knuckles
    sculpt(L, W.pts([[s - 3.6, 3.6], [s + 3.6, 7.6], [s + 6.6, 5], [s + 1, 2]]), MT, fl(1.2, 0.66 + b));               // the thumb laid along it
    return;
  }
  const J = joint(q, angOf(el, q), 6), m = sculpt(L, J.pts([[-4, -6.6], [3, -7.4], [9.6, -5.6], [11, 0], [9.6, 5.6], [3, 7], [-4, 6.4]]), MT, fl(2.4, 0.6 + b));
  for (const t of [-3.4, -0.4, 2.6]) engrave(L, [J.at(5, t), J.at(10.4, t * 0.9)], MT, m, { dark: 1, lip: false });
  sculpt(L, J.pts([[1, 4], [6.6, 8], [9, 6], [4.6, 2.6]]), MT, fl(1.2, 0.64 + b));
}
// an arm like a ham: the cap of the shoulder, the upper arm, the elbow, a forearm in a buckled leather cuff
function arm(L, a, far, W, s) {
  const b = far ? FAR - 0.03 : 0, Ju = joint(a.sh, angOf(a.sh, a.el)), Jf = joint(a.el, angOf(a.el, a.hand)), UA = len(sub(a.el, a.sh)), FA = len(sub(a.hand, a.el));
  // the forearm, its elbow tucked under the upper arm
  const mf = sculpt(L, Jf.pts(lathe([[-6, 7.6], [-1, 9.6], [8, 10.8], [FA - 9, 8], [FA - 1, 6.6]])), MT, fl(5, 0.5 + b, { fn: far ? null : livid(Jf, 7) }));
  if (!far) suture(L, [Jf.at(3, -5), Jf.at(8, -1), Jf.at(12, -3.6)], mf);
  engrave(L, [Jf.at(4, 9), Jf.at(11, 4), Jf.at(FA - 11, 5)], MT, mf, { dark: 2, lip: false });                        // the cord of the forearm
  // the cuff: boiled leather laced on, two straps and their buckles
  const mc = sculpt(L, Jf.pts(lathe([[FA - 15, 8.8], [FA - 9, 8.6], [FA - 4, 7.6]])), BT, { bevel: 2, base: 0.5 + b, contrast: 0.5 });
  for (const q of [FA - 13, FA - 7]) { engrave(L, [Jf.at(q, -9), Jf.at(q, 9)], BT, mc, { dark: 0, light: 4 }); if (!far) buckle(L, Jf.at(q + 0.6, -fwd(Jf) * 2)); }
  // the upper arm and the cap of the shoulder, one mass; the edge of the deltoid and the triceps are cut INTO it
  const mu = sculpt(L, Ju.pts(lathe([[-11, 6.6], [-7, 11.6], [0, 13.6], [9, 13], [UA * 0.62, 10.8], [UA + 4, 9.6]])), MT, fl(7.6, 0.48 + b, { dome: 0.26, fn: far ? null : livid(Ju, 3) }));
  engrave(L, [Ju.at(10, -12.6), Ju.at(16.6, -4), Ju.at(13, 6)], MT, mu, { dark: 2, light: 5 });
  engrave(L, [Ju.at(UA * 0.66, 10), Ju.at(UA * 0.82, 3)], MT, mu, { dark: 2, lip: false });
  fist(L, a.el, a.hand, far, W, s);
}
// the trunk: the hump of the back, the slab of the chest, the rolls of the flank, and the belly hung out before him
function trunk(L, g, p) {
  const A = (u, v) => g.at(u, v), J = joint(g.hip, 180 - p.lean, 0);
  const body = sculpt(L, [A(-6, -15), A(6, -19), A(20, -22), A(35, -21.6), A(45, -16), A(51, -7), A(51, 4), A(45, 14), A(37, 20), A(29, 28), A(19, 39), A(6, 40), A(-5, 31), A(-9, 10), A(-9, -6)], MT, fl(10, 0.46, { dome: 0.16, fn: livid(J, 5, 0.13) }));
  // the hump: trapezius and the roll of the neck
  sculpt(L, [A(34, -22), A(44, -18), A(51, -9), A(53, 1), A(47, 1), A(41, -8), A(34, -14)], MT, fl(4.6, 0.48, { contrast: 0.4 }));
  // the fold of the flank over the belt, and the sewn wound down the back
  engrave(L, [A(14, -21), A(10.6, -12), A(12, -2)], MT, body, { dark: 2, light: 5 });
  engrave(L, [A(30, -21), A(24, -14), A(20, -7)], MT, body, { dark: 2, lip: false });
  suture(L, [A(27, -13), A(33, -9), A(40, -11.6)], body);
  engrave(L, [A(44, -15), A(38, -17.6), A(31, -16), A(27, -19)], MT, body, { dark: 2, light: 5 });   // the blade of the shoulder under the hide
  // the chest: a slab of breast hung over the belly
  const pc = sculpt(L, [A(46, 2), A(45, 14), A(38, 21), A(30, 22), A(28.6, 11), A(33, 3)], MT, fl(5, 0.52, { dome: 0.1, contrast: 0.4 }));
  engrave(L, [A(29, 21), A(28.6, 11), A(32, 4)], MT, pc, { dark: 1, lip: false });
  // the belly: a cask of fat hung out over the belt
  const bc = A(13, 16); sculpt(L, (M) => M.ellipse(bc[0], bc[1], 25, 22, ON), MT, fl(10, 0.5, { dome: 0.24, fn: livid(J, 13, 0.13) }));
}
// the apron: a bib over the chest and belly on a strap round the neck, the skirt to the knee, lagging behind his moves
function apron(L, g, p) {
  const A = (u, v) => g.at(u, v), J = joint(g.hip, 180 - p.lean, 0), sw = p.sway || 0;
  // the skirt first: from the waist over both thighs, torn along the hem
  const kn = Math.max(g.legN.knee[1], g.legF.knee[1]), hy = Math.min(g.hip[1] + 30, kn - 1) - Math.abs(sw) * 0.5, x0 = g.hip[0];
  const top = [A(2, 2), A(0, 20), A(1, 39)], hem = [[x0 + 1 - sw * 3, hy - 1], [x0 + 17 - sw * 2.4, hy + 3], [x0 + 34 - sw * 1.8, hy]];
  const sk = drape(L, top, hem, AP, { folds: 1.5, depth: 0.4, base: 0.62, phase: 0.36 + sw * 0.04, lean: 0.4, turn: 0.24, rag: 5, seed: 7 });
  // old blood up from the hem, dried in runs
  inlay(L, sk, (t) => { for (let y = 0; y < t.h; y++) for (let x = 0; x < t.w; x++) { if (!sk.a(x, y)) continue; const dx = x - x0, dy = y - (hy - 22); if (dy > 8 + fbm(dx * 0.16, 3, 5, 2) * 26 && fbm(dx * 0.1, dy * 0.05, 9, 2) > 0.36) t.px(x, y, fbm(dx * 0.2, dy * 0.2, 2, 2) > 0.56 ? BLD[1] : Z.rot[0]); } });
  // the bib
  const bib = sculpt(L, [A(43, 9), A(43.6, 16), A(38, 22.6), A(30, 30), A(20, 41.6), A(6, 42.6), A(-2, 35), A(-1, 11), A(9, 9.6), A(22, 7.6), A(35, 6)], AP, { bevel: 6, base: 0.7, contrast: 0.6, dome: 0.34 });
  for (const q of along([A(42, 9), A(35, 7), A(22, 8.6), A(9, 10.6), A(0, 12)], 4, 1)) { const x = Math.round(q[0]), y = Math.round(q[1]); if (bib.a(x, y) && bib.a(x + 1, y)) { L.px(x, y, AP[4]); L.px(x + 1, y, AP[1]); } }   // the seam, stitched
  // a pocket on the belly, and what has soaked into the leather over it
  const pk = new Img(L.w, L.h); pk.poly([A(23, 18), A(23.6, 31), A(13, 35), A(12, 19.6)], ON); inlay(L, bib, (t) => { for (let i = 0; i < pk.d.length; i++) if (pk.d[i]) t.d[i] = AP[2]; }); trim(L, pk, AP, { w: 1.2, base: 0.8, only: (x, y) => bib.a(x, y) });
  inlay(L, bib, (t) => { for (let y = 0; y < t.h; y++) for (let x = 0; x < t.w; x++) { if (!bib.a(x, y)) continue; const [s, v] = J.st(x, y); if (fbm(s * 0.1 + 4, v * 0.14, 21, 2) > 0.64 && s < 34) t.px(x, y, fbm(s * 0.3, v * 0.3, 4, 2) > 0.62 ? BLD[1] : Z.rot[0]); } });
  // the strap up to the neck, with its buckle
  const s0 = A(42.6, 12), s1 = A(51, 3); tube(L, [s0, s1], [4.4, 3.6], BT, { bevel: 1.2, base: 0.56, flat: true }); buckle(L, [(s0[0] + s1[0]) / 2, (s0[1] + s1[1]) / 2]);
  // the belt over it: thick leather, a square bronze buckle, the strings of the apron knotted at his back
  const be = sculpt(L, [A(7.6, -19.6), A(5.6, 0), A(5, 41.6), A(9.6, 41.6), A(10.6, 0), A(12.6, -20)], BT, { bevel: 1.8, base: 0.54, contrast: 0.5 });
  rivets(L, [A(8.6, 4), A(8.6, 12), A(8.6, -6), A(9.6, -14)], BZ, be);
  { const q = A(7.4, 33), x = Math.round(q[0]), y = Math.round(q[1]); L.rect(x - 3, y - 4, 7, 8, BZ[2]); L.rect(x - 2, y - 3, 5, 6, BZ[5]); L.rect(x - 1, y - 2, 3, 4, BT[0]); L.px(x - 2, y - 3, BZ[6]); L.px(x - 1, y - 3, BZ[6]); }
  // his knives, in a sheath hung from the belt at the hip: two pinned handles standing out of it
  const K = joint(A(8, -7), 180 - p.lean + 176 - sw * 3, 3);
  for (const t of [1, 5.6]) { const H = joint(K.at(0, t), K.a, 0); haft(L, H, -9 + t * 0.4, 2, 1.9, WD, { bands: [-8.4 + t * 0.4], bandR: BZ, bandW: 1.1 }); }
  sculpt(L, K.pts([[0, -2.6], [0, 9.6], [13, 7.6], [18, 3], [13, -1.6]]), BT, { bevel: 1.6, base: 0.42, contrast: 0.5 });
  rivets(L, [K.at(3, 0), K.at(3, 5)], BZ);
  if (p.belt) cleaver(L, A(13, -13), 6 - p.lean - sw * 3);
}
// the head: small, bald and sunk between the shoulders. A shelf of brow over the eye, a nose broken flat, a heavy
// underslung jaw with a tusk, the scalp sewn, a roll of neck behind; and the toque, crushed and slumped back
function head(L, q, a, p) {
  const J = joint(q, a, 5), at = (s, t) => J.at(s, t), px = (s, t) => { const c = J.at(s, t); return [Math.round(c[0]), Math.round(c[1])]; }, jw = p.jaw || 0;
  // the roll of the neck
  sculpt(L, J.pts([[-6, -12], [2, -14.6], [8, -12], [8, 2], [-2, 6], [-7, -2]]), MT, fl(3.6, 0.46));
  // the jaw (it drops when he roars): underslung, a tusk up from it
  const jm = sculpt(L, J.pts([[6 - jw * 2, -6], [7.6 - jw * 3, 9], [6 - jw * 6, 15.6], [2 - jw * 6, 17], [-3 - jw * 5, 14], [-5 - jw * 3, 6], [-3, -4]]), MT, fl(2.6, 0.5));
  if (jw > 0.3) L.poly(J.pts([[7.6, 4], [9, 13], [6 - jw * 5.4, 14.6], [6.6 - jw * 3, 5]]), MT[0]);                    // the open mouth
  for (const [s, t, h] of [[6.6 - jw * 5.6, 13.6, 4], [6.4 - jw * 4.6, 10, 3]]) { const [x, y] = px(s, t); L.rect(x, y - h + 1, 2, h, BN[3]); L.px(x + 1, y, BN[1]); L.px(x, y - h + 1, BN[2]); }   // the tusks
  engrave(L, [at(1 - jw * 4, 4), at(-1 - jw * 4, 10)], MT, jm, { dark: 1, lip: false });                             // the jowl
  // the skull
  const sk = sculpt(L, J.pts([[4, -11], [10, -13.6], [18, -12.6], [23, -7], [24.6, 0], [23, 7], [20, 11.6], [18, 13.6], [15.6, 12], [13.6, 12.6], [12, 16.4], [9.6, 16], [8.6, 13.6], [7, 13], [6, 6], [3, -3]]), MT, fl(3.4, 0.58, { dome: 0.14 }));
  // the brow: a shelf, its shadow, and the eye sunk under it
  engrave(L, [at(19, 4), at(17.6, 9), at(17.6, 13)], MT, sk, { dark: 5, lip: false });
  const [ex, ey] = px(15, 9.6);
  L.rect(ex - 2, ey - 1, 5, 3, MT[0]);
  if (p.glow) { L.rect(ex - 1, ey - 1, 3, 2, Z.eyeGlow); L.px(ex, ey - 1, Z.eye); L.px(ex + 1, ey - 1, Z.eye); } else { L.rect(ex - 1, ey, 2, 1, Z.eye); L.px(ex + 1, ey, Z.eyeGlow); }
  engrave(L, [at(12.6, 6), at(10, 9.6)], MT, sk, { dark: 2, lip: false });                                           // the cheek
  { const [x, y] = px(10.6, 15); L.px(x, y, MT[1]); L.px(x, y + 1, MT[1]); }                                         // the nostril
  { const [x, y] = px(13, -2); L.rect(x - 2, y - 3, 4, 6, MT[3]); L.rect(x - 1, y - 2, 2, 4, MT[1]); L.px(x - 2, y - 3, MT[5]); L.px(x - 1, y - 3, MT[5]); }   // the ear, cauliflowered
  suture(L, [at(22, -8), at(19, -3), at(20.6, 3)], sk);                                                              // the scalp, sewn
  // the toque: a band, and the pleated crown crushed down and slumped back over it
  if (p.tq !== false) {
    const sw = p.sway || 0, T = joint(p.tqd ? at(16.6, 5) : at(21.6, -1), a + (p.tqd ? -44 : 8) + sw * 4, 5);
    const cr = sculpt(L, T.pts([[2, -13], [7, -18 - sw], [13, -19 - sw * 2], [16, -13 - sw * 2], [14, -4 - sw], [15.6, 3], [9, 9.6], [2, 10]]), LN, { bevel: 3, base: 0.72, contrast: 0.5, dome: 0.16 });
    for (const [t0, t1] of [[-9, -14], [-4, -9 - sw], [1, -3 - sw], [6, 4]]) engrave(L, [T.at(3, t0), T.at(8, (t0 + t1) / 2 - 1), T.at(12.6, t1)], LN, cr, { dark: 1, light: 4 });   // the pleats
    const bd = sculpt(L, T.pts([[-1.6, -13.6], [3, -13.6], [3.6, 11], [-1, 11.6]]), LN, { bevel: 1.4, base: 0.84, contrast: 0.4 });
    inlay(L, bd, (t) => { const c = T.at(1, 4); t.rect(Math.round(c[0]) - 2, Math.round(c[1]) - 1, 5, 3, Z.rot[1]); t.rect(Math.round(c[0]) - 1, Math.round(c[1]), 3, 2, Z.rot[2]); });   // a thumbprint of old blood on the band
  }
}
// the cleaver: wooden scales pinned through the tang, an iron bolster, a heavy square blade black from the forge with
// the castle's bell struck in it, a hole to hang it by, a ground edge on the side it leads with, notched and bloody
const BELL = ['.33.', '3443', '3443', '4554', '.22.'];
function cleaver(L, q, a, o = {}) {
  const J = joint(q, a, 2), h = D.HAFT, b = D.BLADE, k = o.far ? -1 : 0, litUp = -(J.n[0] * LIGHT[0] + J.n[1] * LIGHT[1]) > 0;   // the spine's side of the blade faces the light
  haft(L, J, -8, h, 2.8, WD, { bands: [-7.4], bandR: IR, bandW: 1.4 });
  for (const s of [-3.4, 1.6, 6.6]) { const c = J.at(s, 0); L.px(Math.round(c[0]), Math.round(c[1]), BZ[6]); L.px(Math.round(c[0]) + 1, Math.round(c[1]), BZ[3]); }   // the pins
  { const c = J.at(-10.6, 0), x = Math.round(c[0]), y = Math.round(c[1]); L.rect(x - 2, y - 2, 4, 4, IR[4]); L.rect(x - 1, y - 1, 2, 2, 0); L.px(x - 2, y - 2, IR[5]); }   // the ring at the butt
  const edge = (s) => 19.6 + Math.sin(((s - h) / b) * Math.PI) * 1.6;
  const m = new Img(L.w, L.h); m.poly(J.pts([[h, -5.4], [h + b - 3, -5.8], [h + b, -3], [h + b + 0.6, 15], [h + b - 2.6, edge(h + b - 3)], [h + b * 0.5, edge(h + b * 0.5)], [h + 5, edge(h + 5)], [h + 1.6, 15], [h, 5]]), ON);
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
    if (!m.a(x, y)) continue; const [s, t] = J.st(x, y), e = edge(s); let c;
    if (Math.hypot(s - (h + b - 6.4), t + 0.6) < 2.3) continue;                                                       // the hole
    if (t > e - 2 && [h + 13, h + 27].some((n) => Math.abs(s - n) < 1.4)) continue;                                   // notches in the edge
    if (t > e - 3.6) c = t > e - 1.4 ? ST[5] : ST[litUp ? 3 : 4];                                                     // the ground edge
    else if (t > e - 4.8) c = ST[1];                                                                                 // the grind line
    else if (t < -3.6) c = ST[litUp ? 4 : 1];                                                                        // the spine
    else if (s > h + b - 1.6) c = ST[1];
    else { const pit = hash(Math.floor(s / 6), Math.floor((t + 9) / 4), 3) > 0.74 && ((s % 6) + 6) % 6 < 3 && ((t + 9) % 4 + 4) % 4 < 1.2, gl = Math.abs(s - h - 20 + t * 0.9) < 1.6 || Math.abs(s - h - 26 + t * 0.9) < 0.8; c = pit ? ST[0] : gl ? ST[4] : ST[t < 1 ? 3 : t < 9 ? 2 : 1]; }
    // the blood on it: thick along the edge, run up the flat where it was last swung
    if (!o.clean && s > h + 10 && t > e - 2.6 - Math.max(0, fbm(s * 0.22, 1, 5, 2) - 0.42) * 26 && !(t > e - 1.4 && fbm(s * 0.5, 2, 8, 1) > 0.55)) c = t > e - 1.4 ? BLD[3] : fbm(s * 0.3, t * 0.3, 2, 2) > 0.56 ? BLD[2] : BLD[1];
    L.px(x, y, k ? down(c) : c);
  }
  { const c = J.at(h + 8, 4), x0 = Math.round(c[0]) - 2, y0 = Math.round(c[1]) - 2; BELL.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.' && m.a(x0 + i, y0 + j)) L.px(x0 + i, y0 + j, ST[ch === '2' ? 0 : ch === '5' ? 4 : 3]); })); }
  // the bolster
  sculpt(L, J.pts([[h - 2, -6.4], [h + 1.6, -6.4], [h + 1.6, 7], [h - 2, 5]]), IR, { bevel: 1.4, base: 0.6, contrast: 0.5, spec: true });
  return J;
}
const ALLR = [MT, AP, IR, ST, WD, BT, HS, LN, BN, BZ, BLD, GUT, RST];
const down = (c) => { for (const R of ALLR) { const i = R.indexOf(c); if (i > 0) return R[i - 1]; } return c; };
// the hook: an eye for the chain, a shank, and a great curve round to a barbed point. a: the way the shank runs
function hook(L, q, a) {
  const J = joint(q, a, 3);
  tube(L, J.pts([[3, 0], [11, 0], [16.6, 2.6], [19, 7.6], [17.6, 13], [13, 16], [8, 14.6], [6, 10]]), [4.4, 4.4, 4.8, 5, 4.6, 3.8, 2.8, 1.4], IR, { bevel: 1.6, base: 0.6, contrast: 0.6, spec: true, specAt: 0.78 });
  sculpt(L, J.pts([[6.6, 11.6], [9.6, 8.6], [10.6, 12]]), IR, { bevel: 1, base: 0.7 });                                 // the barb
  const c = J.at(0, 0); sculpt(L, (M) => { M.ellipse(c[0], c[1], 4, 4, ON); hole(M, c[0], c[1], 1.6, 1.6); }, IR, { bevel: 1.4, base: 0.56, contrast: 0.6, spec: true });
  sculpt(L, J.pts([[3, -2.6], [5.6, -2.6], [5.6, 2.6], [3, 2.6]]), IR, { bevel: 1, base: 0.74 });                     // the collar under the eye
}
// the chain from the far fist to the hook: links, sagging when slack. Returns the angle it runs into the hook at
function chainTo(L, a, b) {
  const d = len(sub(b, a)), sag = Math.max(0, D.CHAIN - d) * 0.55;
  chain(L, a, b, IR, { sag, pitch: 5, w: 2 });
  const m = [lerp(a[0], b[0], 0.7), lerp(a[1], b[1], 0.7) + Math.sin(0.7 * Math.PI) * sag];
  return angOf(m, b);
}
// the honing steel: a ring, a turned wooden grip, a disc guard and the long rod
function steel(L, q, a) {
  const J = joint(q, a, 2);
  haft(L, J, -7, 4, 2.4, WD, { bands: [-6.4], bandR: BZ, bandW: 1.2 });
  sculpt(L, J.pts([[4, -4.6], [6.6, -4.6], [6.6, 4.6], [4, 4.6]]), BZ, { bevel: 1, base: 0.66, spec: true });
  tube(L, [J.at(6, 0), J.at(D.STEEL, 0)], [4.6, 3], ST, { bevel: 1.2, base: 0.62, contrast: 0.6, spec: true, flat: true });
}
// a cask seen end-on: the chime, the iron hoop studded round it, the head boards turning as it rolls, the bung, a brand
function caskEnd(L, a, c, r = 15) {
  const J = joint(c, a, 0), x = Math.round(c[0]), y = Math.round(c[1]);
  sculpt(L, (M) => M.ellipse(x, y, r, r, ON), WD, { bevel: 2.4, base: 0.4, contrast: 0.5 });
  const hd = sculpt(L, (M) => M.ellipse(x, y, r - 3.4, r - 3.4, ON), WD, { bevel: 1.2, base: 0.62, contrast: 0.36, dome: 0.2, fn: (X, Y, v) => { const [s] = J.st(X, Y); return Math.abs((((s + 40) % 6) + 6) % 6 - 3) < 0.6 ? v - 0.3 : v; } });
  const hp = sculpt(L, (M) => { M.ellipse(x, y, r - 0.6, r - 0.6, ON); hole(M, x, y, r - 3.2, r - 3.2); }, IR, { bevel: 1.2, base: 0.56, contrast: 0.6, spec: true });
  rivets(L, [0, 1, 2, 3, 4, 5].map((i) => { const q = dir(a + i * 60); return [x + q[0] * (r - 2) - 1, y + q[1] * (r - 2) - 1]; }), IR, hp);
  { const q = J.at(5, 1.6), bx = Math.round(q[0]), by = Math.round(q[1]); if (hd.a(bx, by)) { L.rect(bx - 1, by - 1, 3, 3, WD[0]); L.px(bx - 1, by - 1, WD[2]); } }
  { const q = J.at(-5, -2), bx = Math.round(q[0]) - 2, by = Math.round(q[1]) - 2; BELL.forEach((rw, j) => [...rw].forEach((ch, i) => { if (ch !== '.' && hd.a(bx + i, by + j)) L.px(bx + i, by + j, WD[1]); })); }
}
// a smoked ham off the larder rail: the rind, the cut face with its fat and the round of the bone, the knuckle, a loop of twine
function ham(L, a, c, o = {}) {
  const J = joint(c, a, 0);   // s from the knuckle (-) to the butt (+)
  const m = sculpt(L, J.pts([[-17, -3], [-12, -5.6], [-4, -9.6], [6, -11.6], [14, -9.6], [18, -3], [18, 4], [13, 10], [5, 11.6], [-5, 9], [-12, 5.6], [-17, 3]]), RST, { bevel: 3.6, base: 0.5, contrast: 0.56, dome: 0.16 });
  // the cut face at the butt
  const cf = new Img(L.w, L.h); cf.poly(J.pts([[10, -10.6], [15, -8.6], [18.6, -3], [18.6, 4], [14, 9.6], [9.6, 11], [11.6, 4], [12, -3]]), ON);
  inlay(L, m, (t) => { for (let i = 0; i < cf.d.length; i++) if (cf.d[i]) t.d[i] = GUT[2]; }); trim(L, cf, BN, { w: 1.4, base: 0.8, only: (x, y) => m.a(x, y) });
  { const q = J.at(15, 0.6), x = Math.round(q[0]), y = Math.round(q[1]); if (m.a(x, y)) { L.rect(x - 1, y - 1, 3, 3, BN[3]); L.px(x, y, BN[1]); L.px(x - 1, y - 3, GUT[3]); L.px(x, y - 3, GUT[3]); L.px(x - 1, y + 3, GUT[1]); L.px(x, y + 3, GUT[1]); } }
  // the twine it was tied in for the smoke
  for (const s of [-8, -1, 6]) engrave(L, [J.at(s, -12), J.at(s + 1.6, 0), J.at(s, 12)], RST, m, { dark: 0, light: 4 });
  // the knuckle of the shank
  sculpt(L, J.pts(lathe([[-23, 2.6], [-21, 3.4], [-16, 2.4]])), BN, { bevel: 1.2, base: 0.7 });
  if (o.loop) { const q = J.at(-25, 0); sculpt(L, (M) => { M.ellipse(q[0], q[1], 3.4, 3.4, ON); hole(M, q[0], q[1], 1.6, 1.6); }, IR, { bevel: 1, base: 0.6, spec: true }); }
}
// a rack of ribs off the rail: the meat, the fat along its back, the ends of the ribs sawn through
function ribs(L, a, c, o = {}) {
  const J = joint(c, a, 0);
  const m = sculpt(L, J.pts([[-17, -7], [-10, -10], [4, -11], [15, -9], [19, -3], [18, 6], [10, 10], [-6, 10.6], [-16, 7]]), GUT, { bevel: 3, base: 0.5, contrast: 0.6, dome: 0.14 });
  for (const s of [-11, -5, 1, 7, 13]) { engrave(L, [J.at(s, -9), J.at(s + 2, 0), J.at(s + 1, 10)], BN, m, { dark: 2, light: 3 }); const q = J.at(s + 1, 9), x = Math.round(q[0]), y = Math.round(q[1]); if (m.a(x, y)) { L.rect(x, y - 1, 2, 2, BN[3]); } }
  trim(L, m, BN, { w: 2, base: 0.7, only: (x, y) => J.st(x, y)[1] < -5 });
  if (o.loop) { const q = J.at(-21, 0); sculpt(L, J.pts([[-22, -1.4], [-16, -1.4], [-16, 1.4], [-22, 1.4]]), IR, { bevel: 1, base: 0.6 }); sculpt(L, (M) => { M.ellipse(q[0], q[1] - 3 * J.u[1], 3.4, 3.4, ON); hole(M, q[0], q[1] - 3 * J.u[1], 1.6, 1.6); }, IR, { bevel: 1, base: 0.6, spec: true }); }
}
function spinCleaver(L, a, c) { const J = joint(c, a, 0); cleaver(L, J.at(-(D.HAFT + D.BLADE / 2 - 2), -7), a); }

// ---------------------------------------------------------------- the whole figure
export function drawButcher(p) {
  const Fr = new Frame(440, 320, 200, 262), g0 = solve(p), T = (q) => Fr.P(q), sep = MT[0];
  const TA = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) }), TL = (l) => ({ root: T(l.root), knee: T(l.knee), ankle: T(l.ankle), pitch: l.pitch });
  const g = { ...g0, hip: T(g0.hip), at: (u, v) => T(g0.at(u, v)), legN: TL(g0.legN), legF: TL(g0.legF), armN: TA(g0.armN), armF: TA(g0.armF), hq: T(g0.hq) };
  const cl = p.cl === undefined ? 130 : p.cl, cl2 = p.cl2 ?? 215, WN = cl === null ? null : joint(g.armN.hand, cl, 2), WF = p.two ? joint(g.armF.hand, cl2, 2) : p.steel != null ? joint(g.armF.hand, p.steel, 2) : null;
  const hookOn = !p.two && p.steel == null && p.hookOn !== false;
  if (p.smearB) Fr.part((L) => smear(L, p.smearB.map(T), p.smearBW || 12, SM, { side: p.smearBSide ?? 1 }));
  Fr.part((L) => {
    if (p.two) cleaver(L, g.armF.hand, cl2, { far: 1 });
    else if (p.steel != null) steel(L, g.armF.hand, p.steel);
    else if (hookOn) { const hk = T(g0.hkEnd), a = p.hookA ?? chainTo(L, add(g.armF.hand, [0, 4]), hk); if (p.hookA != null) chain(L, add(g.armF.hand, [0, 4]), hk, IR, { pitch: 5, w: 2 }); hook(L, hk, a); }
    arm(L, g.armF, true, WF, 0);
  }, { sep: INK });
  Fr.part((L) => leg(L, g.legF, true), { sep });
  Fr.part((L) => leg(L, g.legN, false), { sep, sepAll: true });
  Fr.part((L) => trunk(L, g, p), { sep, sepAll: true });
  Fr.part((L) => apron(L, g, p), { sep: AP[0] });
  if (!p.top || p.cask) Fr.part((L) => head(L, g.hq, g0.headA, p), { sep, sepAll: true });
  if (WN) Fr.part((L) => cleaver(L, g.armN.hand, cl), { sep: INK, sepAll: true });
  if (p.cask) Fr.part((L) => caskEnd(L, p.caskA ?? 20, T(p.cask), 18), { sep: INK, sepAll: true });
  Fr.part((L) => arm(L, g.armN, false, WN, 0), { sep, sepAll: true });
  if (p.top && !p.cask) Fr.part((L) => head(L, g.hq, g0.headA, p), { sep, sepAll: true });   // the arm raised past the head
  if (p.clip !== false) clipRow(Fr.img, Fr.oy + 1);
  rim(Fr.img, { up: 1, peak: true, cap: 1, keep: (c) => c === Z.eye || c === Z.eyeGlow });
  despeckle(Fr.img, { keep: (c) => c === Z.eye || c === Z.eyeGlow || c === BZ[6] });
  if (p.crumble) Fr.img = crumble(Fr.img, p.crumble, Fr.oy + 1, { seed: 6, cell: 19, spread: 34 });
  if (p.smear) { const L = Fr.layer(); smear(L, p.smear.map(T), p.smearW || 12, SM, { side: p.smearSide ?? 1 }); if (p.smear2) smear(L, p.smear2.map(T), p.smearW || 12, SM, { side: p.smearSide ?? 1 }); Fr.img.blit(L, 0, 0); }
  Fr.finish();
  const AN = joint(g0.armN.hand, cl ?? 130, 2), AF = joint(g0.armF.hand, cl2, 2), e = D.HAFT + D.BLADE;
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: { hand: g0.armN.hand, tip: AN.at(e, 19), back: AN.at(e, -5), hand2: g0.armF.hand, tip2: AF.at(e, 19), hook: g0.hkEnd, head: add(g0.hq, dir(g0.headA), 10), hip: g0.hip } };
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const BASE = { hip: [0, -60], lean: 10, curl: 8, nod: 0, fn: [16, 0, 0], ff: [-15, 0, 0], sway: 0 };
// at rest: the cleaver carried upright before him in the near fist, the hook hung from the far one
const pose = (o) => ({ ...BASE, hN: [42, -75], cl: 142, hF: [-26, -62], ...o });
// berserk: a cleaver in each fist, the far one cocked up behind his shoulder, the eyes lit
const B2 = (o) => pose({ glow: 1, two: 1, hF: [-34, -98], cl2: 200, lean: 14, ...o });
// the hook whirled on its chain: where it is on a turn about c, and the way it points (out along the chain)
const whirl = (hand, c, rx, ry, k) => { const a = (k * Math.PI) / 2, q = [c[0] + Math.cos(a) * rx, c[1] - Math.sin(a) * ry]; return { hF: hand, hook: q, hookA: angOf(hand, q) }; };
// the way a weapon's head went, as a smear's path: a curve from a past b to c
const bez = (a, b, c, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, u = 1 - t; return [u * u * a[0] + 2 * u * t * b[0] + t * t * c[0], u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]]; });

export function anims() {
  const A = {};
  // ---- honing: the cleaver drawn down the steel, over and over, while he waits in the dark
  const hn = (h, cl, o = {}) => pose({ nod: 16, curl: 12, hN: h, cl, hF: [56, -60], steel: 171, ...o });
  A.hone = { loop: true, frames: [f(12, hn([28, -97], 100)), f(5, hn([32, -90], 97, { sway: 0.4 })), f(7, hn([37, -80], 94, { sway: 0.6 })), f(10, hn([31, -92], 98))] };
  A.wake = { loop: false, frames: [f(14, hn([28, -97], 100)), f(8, hn([34, -92], 112, { nod: 2, curl: 4, glow: 1 })),
    f(16, pose({ hip: [-3, -61], lean: -6, curl: -10, nod: -22, jaw: 1, glow: 1, top: 1, hN: [44, -116], cl: 164, steel: 150, hF: [-30, -96], sway: -2 })),
    f(10, pose({ hip: [-3, -61.6], lean: -7, curl: -11, nod: -24, jaw: 1, glow: 1, top: 1, hN: [45, -118], cl: 166, steel: 152, hF: [-31, -98], sway: -1 })), f(12, pose({ hip: [1, -58], lean: 14, hF: [-8, -52], hookOn: false, sway: 1 })), f(8, pose({ sway: 0.4 }))] };
  // ---- at rest: the breath goes through him (hips, belly, shoulders, head), the apron and the hook a beat behind it
  const idle = (P) => [f(14, P({})), f(12, P({ hip: [0, -60.6], curl: 7, nod: 1, sway: 0.3 })), f(12, P({ hip: [0, -61.2], curl: 6, nod: 2, sway: 0.6, lift: 1 })), f(14, P({ hip: [0, -61.2], curl: 6, nod: 2, sway: 0.2, lift: 1 })), f(12, P({ hip: [0, -60.6], curl: 7, nod: 1, sway: -0.3 })), f(12, P({ sway: -0.4 }))];
  const lift = (q) => q.map((fr) => { const p = { ...fr.p }; if (p.lift) { p.hN = [p.hN[0], p.hN[1] - 1]; p.hF = [p.hF[0], p.hF[1] - 1]; } delete p.lift; return f(fr.dur, p); });
  A.idle = { loop: true, frames: lift(idle(pose)) };
  // ---- the walk: a rolling, heavy-footed waddle; a planted foot goes back seven pixels a frame, as the floor does
  const PL = [14, 7, 0, -7, -14], SWG = [[-9, -5, 16], [1, -9, 4], [11, -3, -8]];
  const foot = (i) => (i < 5 ? [PL[i], 0, i === 0 ? -6 : i === 4 ? 10 : 0] : SWG[i - 5]);
  const BOB = [-57, -58.6, -61.4, -60, -57, -58.6, -61.4, -60], ROLL = [4, 2, 0, -2, -4, -2, 0, 2];
  const walk = (P, dur, lean) => BOB.map((y, i) => f(dur, P({ hip: [1, y], lean: lean + ROLL[i] * 0.7, curl: 8 + (i % 4 === 0 ? 3 : 0), nod: i % 4 === 0 ? 3 : 0, fn: foot(i), ff: foot((i + 4) % 8), sway: [1.6, 1, 0.2, 0.8, 1.6, 1, 0.2, 0.8][i],
    hN: [42 + ROLL[i], -75 + (y + 60)], hF: [P === B2 ? -34 - ROLL[i] : -26 - ROLL[i] * 1.6, (P === B2 ? -98 : -62) + (y + 60)] })));
  A.walk = { loop: true, extra: { adv: [7, 7, 7, 7, 7, 7, 7, 7] }, frames: walk(pose, 12, 12) };
  // ---- the chop: he sinks and coils, heaves the cleaver up and back over his head (held: the tell), and brings it
  // down in front of him through the planks. It bites deep, and he has to work it free
  const coil = (P, o = {}) => P({ hip: [-2, -56], lean: 18, curl: 12, nod: 4, hN: [34, -48], cl: 104, fn: [16, 0, 0], ff: [-16, 0, 0], sway: -1, ...o });
  const up1 = (P, o = {}) => P({ hip: [-3, -61], lean: 2, curl: -2, nod: -6, hN: [30, -122], cl: 184, sway: -2, ...o });
  const up2 = (P, o = {}) => P({ hip: [-5, -61], lean: -8, curl: -8, nod: -12, hN: [0, -139], cl: 222, top: 1, glow: 1, jaw: 0.5, fn: [15, 0, 0], ff: [-19, 0, 0], sway: -3, ...o });
  const SM1 = bez([-40, -172], [40, -236], [108, -122]), SM2 = bez([100, -136], [134, -66], [104, -4]);
  const dn = (P, o = {}) => P({ hip: [6, -56], lean: 24, curl: 12, nod: 4, hN: [60, -94], cl: 116, fn: [24, 0, -6], ff: [-18, 0, 12], sway: 3, glow: 1, jaw: 0.8, smear: SM1, smearSide: -1, smearW: 22, ...o });
  const hit = (P, o = {}) => P({ hip: [11, -50], lean: 38, curl: 16, nod: 10, hN: [62, -37], cl: 62, fn: [28, 0, -8], ff: [-18, 0, 18], sway: 6, glow: 1, jaw: 0.8, smear: SM2, smearSide: -1, smearW: 20, ...o });
  const settle = (P, o = {}) => P({ hip: [12, -47], lean: 42, curl: 18, nod: 16, hN: [63, -34], cl: 60, fn: [28, 0, -8], ff: [-18, 0, 20], sway: 2, glow: 1, ...o });
  const stuck = (P, o = {}) => P({ hip: [11, -49], lean: 40, curl: 16, nod: 12, hN: [62, -36], cl: 61, fn: [28, 0, -8], ff: [-18, 0, 18], sway: -1, ...o });
  A.chopUp = { loop: false, frames: [f(7, coil(pose, { hF: [-20, -56] })), f(8, up1(pose, { hF: [-12, -58] })), f(9, up2(pose, { hF: [2, -62] }))] };
  A.chopHold = { loop: true, frames: [f(5, up2(pose, { hF: [2, -62] })), f(5, up2(pose, { hF: [2, -62], hip: [-6, -61], sway: -2.4 }))] };
  A.chop = { loop: false, extra: { active: [0, 1] }, frames: [f(3, dn(pose, { hF: [-26, -52] })), f(3, hit(pose, { hF: [-30, -46] })), f(5, settle(pose, { hF: [-22, -40] })), f(6, stuck(pose, { hF: [-24, -44] }))] };
  A.chopStuck = { loop: true, frames: [f(8, stuck(pose, { hF: [-24, -44] })), f(8, stuck(pose, { hF: [-24, -45], hip: [9, -50], lean: 37, nod: 8, sway: -1.6 }))] };
  const back = (P, o = {}) => [f(7, P({ hip: [8, -51], lean: 32, curl: 12, hN: [58, -46], cl: 84, fn: [26, 0, -6], ff: [-18, 0, 12], sway: -2, ...o[0] })), f(7, P({ hip: [4, -57], lean: 18, curl: 8, hN: [48, -60], cl: 118, fn: [20, 0, 0], ff: [-16, 0, 4], sway: -2.4, ...o[1] })), f(6, P({ sway: 1, ...o[2] }))];
  A.chopBack = { loop: false, frames: back(pose, [{ hF: [-26, -48] }, { hF: [-27, -58] }, {}]) };
  // ---- the hook raked: whirled round over his head on its chain (the tell), thrown out over Straker to bite the
  // planks beyond him, and hauled back along the floor
  const hw = (k, o = {}) => pose({ hip: [-2 + (k % 2 ? 0 : k ? -2 : 2), -60], lean: 2, curl: -2, nod: -8, hN: [34, -52], cl: 112, sway: k % 2 ? -0.6 : 0.6, ...whirl([-4, -154], [-4, -178], 54, 10, k), ...o });
  A.hookSwing = { loop: true, frames: [0, 1, 2, 3].map((k) => f(4, hw(k))) };
  const out = (o = {}) => pose({ hip: [7, -57], lean: 22, curl: 6, hN: [20, -50], cl: 96, hF: [58, -82], hookOn: false, fn: [24, 0, -6], ff: [-17, 0, 12], sway: 3, ...o });
  A.hookThrow = { loop: false, extra: { throwAt: 1 }, frames: [f(5, pose({ hip: [-5, -59], lean: -6, curl: -6, nod: -6, hN: [36, -56], cl: 120, hF: [-30, -118], hook: [-78, -128], hookA: -80, sway: -3 })),
    f(4, out({ hF: [46, -112], lean: 16, smearB: bez([-80, -130], [-10, -226], [66, -134]), smearBSide: -1, smearBW: 14 })), f(7, out())] };
  A.hookWait = { loop: true, frames: [f(7, out({ sway: 1 })), f(7, out({ hip: [6, -57.6], lean: 20, hF: [56, -82], sway: 0.4 }))] };
  // the haul: he leans back on the chain, arm over arm
  A.hookHaul = { loop: true, frames: [f(5, pose({ hip: [5, -57], lean: 20, curl: 8, hN: [16, -48], cl: 92, hF: [62, -72], hookOn: false, fn: [22, 0, 0], ff: [-17, 0, 8], sway: 2 })), f(5, pose({ hip: [-6, -56], lean: -10, curl: -6, nod: -6, hN: [22, -54], cl: 108, hF: [30, -66], hookOn: false, fn: [22, 0, -10], ff: [-17, 0, 0], sway: -4 })),
    f(5, pose({ hip: [-2, -57], lean: 2, curl: 0, hN: [20, -52], cl: 102, hF: [46, -76], hookOn: false, fn: [22, 0, -4], ff: [-17, 0, 2], sway: -1 }))] };
  A.hookBack = { loop: false, frames: [f(8, pose({ hip: [-2, -59], lean: 4, hF: [14, -66], hook: [34, -50], hookA: 60, sway: -1 })), f(8, pose({ hF: [-14, -62], sway: 1.6 })), f(6, pose({ sway: -0.6 }))] };
  // ---- the gaff: the hook swung round at his side, underarm (the tell: he looks up at the rail), thrown up into a
  // ham, the chain held taut a moment, and the ham torn down off the rail at Straker
  const gw = (k, o = {}) => pose({ hip: [-1, -59 - (k === 2 ? 1 : 0)], lean: 4 - (k === 2 ? 4 : 0), curl: 0, nod: -22, hN: [36, -58], cl: 124, sway: k === 3 ? 1 : -0.6, ...whirl([-42, -70], [-42, -70], 34, 34, [3, 2, 1, 0][k]), ...o });
  A.gaffSwing = { loop: true, frames: [0, 1, 2, 3].map((k) => f(4, gw(k))) };
  const gup = (o = {}) => pose({ hip: [-3, -61], lean: -8, curl: -8, nod: -26, hN: [40, -54], cl: 108, hF: [16, -146], hookOn: false, fn: [16, 0, 0], ff: [-18, 0, 0], sway: -2, ...o });
  A.gaffThrow = { loop: false, extra: { throwAt: 0 }, frames: [f(4, gup({ hF: [20, -128], lean: -2, smearB: bez([-78, -72], [-70, -160], [22, -170]), smearBSide: -1, smearBW: 12 })), f(6, gup())] };
  A.gaffWait = { loop: true, frames: [f(5, gup()), f(5, gup({ hip: [-4, -61], hF: [15, -145], sway: -1.4 }))] };
  A.gaffYank = { loop: false, frames: [f(4, pose({ hip: [3, -55], lean: 20, curl: 14, nod: 0, hN: [30, -46], cl: 96, hF: [26, -86], hookOn: false, fn: [20, 0, 0], ff: [-17, 0, 8], sway: 3 })),
    f(8, pose({ hip: [6, -50], lean: 32, curl: 16, nod: 6, hN: [28, -40], cl: 90, hF: [18, -44], hookOn: false, fn: [22, 0, -4], ff: [-17, 0, 14], sway: 5 })), f(8, pose({ hip: [3, -56], lean: 20, hF: [0, -52], hookOn: false, sway: -1 }))] };
  A.gaffHold = { loop: true, frames: [f(8, pose({ hip: [1, -59], lean: 12, hF: [-8, -56], hookOn: false, sway: 0.4 })), f(8, pose({ hip: [1, -59.6], lean: 12, hF: [-8, -57], hookOn: false }))] };
  // ---- the cask: he stoops for one, heaves it up over his head (the tell), and bowls it along the floor at Straker
  const ck = (c, o = {}) => pose({ hN: [c[0] + 14, c[1] + 8], hF: [c[0] - 15, c[1] + 4], cl: null, belt: 1, hookOn: false, cask: c, ...o });
  A.caskLift = { loop: false, frames: [f(9, ck([40, -20], { hip: [-6, -45], lean: 52, curl: 18, nod: 10, fn: [18, 0, 0], ff: [-18, 0, 14], sway: 3 })), f(7, ck([36, -76], { hip: [-3, -57], lean: 12, curl: 2, sway: -2 })),
    f(9, ck([6, -140], { hip: [-4, -61], lean: -6, curl: -8, nod: -8, sway: -3 })), f(12, ck([5, -141], { hip: [-5, -61.4], lean: -8, curl: -9, nod: -8, glow: 1, jaw: 0.5, sway: -2 }))] };
  A.caskBowl = { loop: false, extra: { throwAt: 1 }, frames: [f(4, ck([52, -88], { hip: [5, -56], lean: 26, curl: 10, caskA: 60, fn: [22, 0, -4], ff: [-17, 0, 10], sway: 3 })),
    f(5, pose({ hip: [11, -47], lean: 46, curl: 16, nod: 6, hN: [66, -24], hF: [52, -28], cl: null, belt: 1, hookOn: false, fn: [28, 0, -8], ff: [-18, 0, 18], sway: 6, smear: bez([14, -160], [96, -120], [80, -26]), smearSide: -1, smearW: 16 })),
    f(12, pose({ hip: [11, -47], lean: 44, curl: 16, nod: 4, hN: [64, -26], hF: [50, -30], cl: null, belt: 1, hookOn: false, fn: [28, 0, -8], ff: [-18, 0, 18], sway: 1 })), f(8, pose({ hip: [5, -56], lean: 22, hN: [14, -50], cl: 30, hF: [4, -50], hookOn: false, sway: -2 })), f(6, pose({ sway: 1 }))] };
  // ---- the ham on his head: it drives him down on a knee, the toque over his eyes, and he sways there a long moment
  const brain = (P) => {
    const kn = (o = {}) => P({ hip: [3, -40], lean: 30, curl: 22, nod: 34, fn: [22, 0, 0], ff: [-22, 0, 62], hN: [50, -24], cl: 64, glow: 0, sway: 2, tqd: 1, ...o });
    return { hit: [f(5, P({ hip: [0, -55], lean: 16, curl: 22, nod: 44, hN: [52, -74], cl: 96, glow: 0, sway: 4, tqd: 1, jaw: 0.6, ...(P === B2 ? { hF: [-44, -76], cl2: 250 } : { hF: [-42, -70] }) })), f(7, kn({ hip: [3, -44], lean: 26, sway: 5, ...(P === B2 ? { hF: [-30, -40], cl2: 290 } : { hF: [-30, -44] }) }))],
      daze: [f(10, kn(P === B2 ? { hF: [-22, -30], cl2: 300 } : { hF: [-24, -40] })), f(10, kn({ hip: [2, -40], lean: 26, curl: 20, nod: 28, sway: 1, ...(P === B2 ? { hF: [-23, -30], cl2: 300 } : { hF: [-25, -40] }) })), f(10, kn({ hip: [4, -40], lean: 33, curl: 24, nod: 38, sway: 3, ...(P === B2 ? { hF: [-21, -30], cl2: 300 } : { hF: [-23, -40] }) }))],
      up: [f(8, P({ hip: [2, -50], lean: 22, curl: 12, nod: 10, fn: [20, 0, 0], ff: [-18, 0, 20], hN: [46, -44], cl: 96, sway: -2, tqd: 1 })), f(8, P({ sway: 1 }))] };
  };
  { const b = brain(pose); A.brained = { loop: false, frames: b.hit }; A.dazed = { loop: true, frames: b.daze }; A.getUp = { loop: false, frames: b.up }; }
  // ---- half his life: he doubles over, rears up roaring, hurls the hook down, and draws a second cleaver from under his apron
  A.berserk = { loop: false, extra: { dropAt: 2 }, frames: [f(10, pose({ hip: [-2, -55], lean: 28, curl: 18, nod: 18, hN: [40, -44], cl: 96, sway: 2 })),
    f(14, pose({ hip: [-3, -61], lean: -8, curl: -12, nod: -26, jaw: 1, glow: 1, top: 1, hN: [42, -116], cl: 168, hF: [-34, -108], hook: [-62, -84], hookA: -50, sway: -3 })),
    f(8, pose({ hip: [-1, -59], lean: 6, curl: -4, nod: -14, jaw: 1, glow: 1, hN: [44, -100], cl: 150, hF: [-30, -44], hookOn: false, sway: 2 })),
    f(9, pose({ hip: [1, -57], lean: 18, curl: 10, glow: 1, jaw: 0.4, hF: [14, -44], hookOn: false, sway: 1 })), f(8, B2({ hip: [0, -59], lean: 8, hF: [14, -76], cl2: 150, jaw: 0.4 })), f(12, B2({ jaw: 1, nod: -8, sway: -1 }))] };
  // ---- berserk: two cleavers, the eyes lit, and quicker about everything
  A.idle2 = { loop: true, frames: lift(idle(B2)).map((q) => f(q.dur - 4, q.p)) };
  A.walk2 = { loop: true, extra: { adv: [7, 7, 7, 7, 7, 7, 7, 7] }, frames: walk(B2, 10, 16) };
  // the jointing: the near cleaver down, a stride and the far one down, a stride and both together
  const U2 = { hF: [-16, -76], cl2: 236 };
  A.chopUp2 = { loop: false, frames: [f(6, coil(B2, { hF: [-22, -74], cl2: 224 })), f(7, up1(B2, U2)), f(8, up2(B2, U2))] };
  A.chopHold2 = { loop: true, frames: [f(4, up2(B2, U2)), f(4, up2(B2, { ...U2, hip: [-6, -61], sway: -2.4 }))] };
  const SF1 = SM1.map((q) => [q[0] - 4, q[1] + 4]), SF2 = SM2.map((q) => [q[0] - 4, q[1]]);
  A.flurry2 = { loop: false, extra: { active: [0, 1, 4, 5, 8, 9], adv: [0, 0, 14, 14, 0, 0, 12, 12, 0, 0, 0] }, frames: [
    f(3, dn(B2, { hF: [-22, -78], cl2: 232 })), f(4, hit(B2, { hF: [-16, -104], cl2: 226 })),
    f(4, B2({ hip: [3, -55], lean: 24, curl: 8, nod: 0, hN: [44, -50], cl: 96, hF: [-4, -134], cl2: 222, fn: [14, 0, 0], ff: [-12, -8, 12], sway: 2, jaw: 0.6 })),
    f(4, B2({ hip: [1, -59], lean: 6, curl: -4, nod: -8, hN: [26, -56], cl: 120, hF: [2, -138], cl2: 220, fn: [0, 0, 6], ff: [24, 0, -6], sway: -1, jaw: 0.6 })),
    f(3, B2({ hip: [8, -56], lean: 24, curl: 12, nod: 4, hN: [8, -60], cl: 150, hF: [58, -92], cl2: 116, fn: [-1, 0, 12], ff: [26, 0, -6], sway: 3, jaw: 0.8, smear: SF1, smearSide: -1, smearW: 20 })),
    f(4, B2({ hip: [12, -50], lean: 38, curl: 16, nod: 10, hN: [0, -70], cl: 170, hF: [60, -36], cl2: 62, fn: [-1, 0, 16], ff: [28, 0, -8], sway: 6, jaw: 0.8, smear: SF2, smearSide: -1, smearW: 18 })),
    f(5, B2({ hip: [5, -55], lean: 22, curl: 6, nod: -2, hN: [18, -118], cl: 196, hF: [46, -52], cl2: 96, fn: [-6, -8, 12], ff: [14, 0, 0], sway: 2, jaw: 0.8 })),
    f(5, B2({ hip: [-1, -61], lean: -6, curl: -8, nod: -12, hN: [2, -139], cl: 222, hF: [10, -134], cl2: 214, top: 1, fn: [22, 0, -4], ff: [2, 0, 4], sway: -3, jaw: 1 })),
    f(3, dn(B2, { hF: [54, -90], cl2: 122, fn: [26, 0, -6], ff: [2, 0, 12], jaw: 1, smear2: SF1 })),
    f(5, hit(B2, { hF: [50, -40], cl2: 68, fn: [28, 0, -8], ff: [2, 0, 18], jaw: 1, smear2: SF2 })),
    f(6, settle(B2, { hF: [51, -37], cl2: 66, fn: [28, 0, -8], ff: [2, 0, 20] }))] };
  const stuck2 = (o = {}) => stuck(B2, { hF: [50, -39], cl2: 67, fn: [28, 0, -8], ff: [2, 0, 18], ...o });
  A.chopStuck2 = { loop: true, frames: [f(6, stuck2()), f(6, stuck2({ hip: [9, -50], lean: 37, nod: 8, sway: -1.6 }))] };
  A.chopBack2 = { loop: false, frames: back(B2, [{ hF: [44, -52], cl2: 96, ff: [-4, -4, 10] }, { hF: [10, -76], cl2: 160, ff: [-14, 0, 0] }, {}]) };
  // ---- berserk: the spare cleaver sent spinning high across the larder (it cuts down every ham under its way); he
  // draws another from under the apron
  A.throwUp2 = { loop: false, frames: [f(6, B2({ hip: [-2, -58], lean: 12, curl: 8, hF: [-36, -80], cl2: 240, sway: -1 })), f(8, B2({ hip: [-4, -60], lean: -8, curl: -8, nod: -10, hF: [-40, -118], cl2: 244, fn: [15, 0, 0], ff: [-19, 0, 0], sway: -3, jaw: 0.5 })),
    f(6, B2({ hip: [-5, -60.6], lean: -10, curl: -9, nod: -10, hF: [-42, -120], cl2: 248, fn: [15, 0, 0], ff: [-19, 0, 0], sway: -2, jaw: 0.5 }))] };
  A.throw2 = { loop: false, extra: { throwAt: 0 }, frames: [f(4, B2({ hip: [6, -57], lean: 20, curl: 8, hF: [48, -120], two: 0, hookOn: false, fn: [24, 0, -6], ff: [-17, 0, 12], sway: 4, jaw: 0.8, smearB: bez([-76, -150], [-6, -240], [70, -142]), smearBSide: -1, smearBW: 16 })),
    f(8, B2({ hip: [7, -56], lean: 24, curl: 8, hF: [54, -86], two: 0, hookOn: false, fn: [24, 0, -6], ff: [-17, 0, 12], sway: 1 })), f(9, B2({ hip: [1, -57], lean: 18, curl: 10, hF: [14, -44], two: 0, hookOn: false, sway: -1 })), f(7, B2({ hip: [0, -59], lean: 8, hF: [14, -76], cl2: 150 })), f(6, B2({ sway: 1 }))] };
  { const b = brain(B2); A.brained2 = { loop: false, frames: b.hit }; A.dazed2 = { loop: true, frames: b.daze }; A.getUp2 = { loop: false, frames: b.up }; }
  // ---- the end: the cleavers drop, he clutches at his belly, goes down on his knees and over on his back like a
  // felled ox, and there, at last, the dead meat comes apart at its joints
  const dd = (o) => pose({ cl: null, hookOn: false, glow: 0, ...o }), lie = { hip: [-36, -19], lean: -88, curl: -4, nod: -10, hN: [-50, -34], hF: [-92, -10], fn: [16, -8, -64], ff: [4, -16, -74], tq: false, sway: 0 };
  A.death = { loop: false, extra: { dropAt: 0 }, frames: [
    f(12, dd({ hip: [-3, -61], lean: -8, curl: -12, nod: -26, jaw: 1, glow: 1, hN: [36, -92], hF: [-30, -84], sway: -3 })),
    f(12, dd({ hip: [1, -56], lean: 20, curl: 16, nod: 16, jaw: 0.5, hN: [30, -50], hF: [14, -52], sway: 3 })),
    f(10, dd({ hip: [-3, -42], lean: 6, curl: 4, nod: -4, jaw: 0.6, hN: [24, -36], hF: [-22, -34], fn: [20, 0, 0], ff: [-20, 0, 64], sway: -2 })),
    f(8, dd({ hip: [-14, -34], lean: -38, curl: -12, nod: -16, jaw: 1, hN: [0, -52], hF: [-48, -40], fn: [18, 0, -8], ff: [-12, 0, 40], sway: -5, tqd: 1 })),
    f(6, dd({ hip: [-28, -23], lean: -70, curl: -10, nod: -14, jaw: 1, hN: [-30, -58], hF: [-76, -30], fn: [16, -10, -44], ff: [2, -18, -56], sway: -3, tq: false })),
    f(22, dd(lie)), ...[0.3, 0.6, 0.85, 1].map((k) => f(7, dd({ ...lie, crumble: k }))),
  ] };
  return A;
}

export function bake() {
  const B = bakeAnims('undercroft', anims(), (p) => drawButcher(p), new Atlas(2048));
  angled(B, 'cask', 8, 40, (L, a, c) => caskEnd(L, a, c, 17));
  angled(B, 'cleaver', 8, 72, (L, a, c) => spinCleaver(L, a, c));
  angled(B, 'hook', 8, 56, (L, a, c) => hook(L, c, a));
  angled(B, 'ham', 8, 56, (L, a, c) => ham(L, a, c));
  angled(B, 'rib', 8, 56, (L, a, c) => ribs(L, a, c));
  // the rail's own: a length of chain down from a joist (it tiles), the S-hook at its end, and what hangs there
  const still = (name, w, h, ox, oy, draw) => { const F = new Frame(w, h, ox, oy); F.part((L) => draw(L, F)); rim(F.img); F.finish({ selout: false }); addStill(B, name, F.img, F.ox, F.oy, 'rail'); };
  still('rail', 10, 48, 5, 0, (L) => chain(L, [5, 0], [5, 48], IR, { pitch: 6, w: 2 }));
  still('rail12', 10, 12, 5, 0, (L) => chain(L, [5, 0], [5, 12], IR, { pitch: 6, w: 2 }));
  still('railhook', 16, 16, 8, 1, (L) => tube(L, [[8, 1], [8, 6], [10, 9], [9, 12], [6, 12], [5, 10]], [3, 3, 3, 3, 2.4, 1.6], IR, { bevel: 1.2, base: 0.6, contrast: 0.6, spec: true, flat: true }));
  still('hang_0', 44, 64, 22, 32, (L, F) => ham(L, 0, [F.ox, F.oy], { loop: 1 }));
  still('hang_1', 44, 64, 22, 32, (L, F) => ribs(L, 0, [F.ox, F.oy + 2], { loop: 1 }));
  return { atlas: B.atlas, meta: B.meta, preview: B.preview };
}

if (process.argv[1] && process.argv[1].endsWith('undercroft.mjs')) {
  const out = process.env.OUT || '/tmp/out/', { preview } = bake(), only = process.argv[2];
  const fr = preview.filter((p) => !only || p.anim.startsWith(only));
  contact(fr, { cols: +(process.env.COLS || 6), cell: [300, 250], origin: [130, 228], title: 'THE LARDER BUTCHER' }).save(out + 'boss_undercroft' + (only ? '_' + only.replace(/\W/g, '') : '') + '.png', +(process.argv[3] || 2));
  console.log(fr.length, 'frames');
}
