// The Gatewarden: the boss of the Grand Entrance (src/bosses/hall.js), atlas boss_hall.
// The suit of gate-armour that stood guard at the foot of the great stair, empty for a hundred years and kneeling there
// still, until something walks onto the carpet. Two and a third times Straker's height: blued plate gone black in the
// hollows and edged in tarnished gilt. A sallet with a long tail, a snouted visor and a sight full of cold soulfire that
// licks up out of it, the castle's bell in bronze for a crest; a gorget with the fire showing in the gap; a fluted
// breastplate over a plackart, a studded belt, three fauld lames and pointed tassets over mail; lamed pauldrons with a
// standing guard, couters and poleyns with their wings, ridged greaves and pointed sabatons. A wine tabard hangs from
// the belt before and behind, the bell on it in gold. On the far arm a tower shield: an iron rim studded round a wine
// field, the castle's cracked bell on it in gilt relief. In the near fist a flail: a wrapped ash haft banded in iron, a
// chain of real links (always the same length: slack sags, a swing pulls it straight) and for a head a spiked bronze
// bell, green in the hollows, its iron clapper showing at the mouth.
// It is EMPTY: when the fire is shaken out of it (src/bosses/hall.js, the knell) it is the kneeling suit again, dark,
// and the fire is its own small frames (soul_*). At half its life it throws the shield (shieldfly_*: the same shield
// rasterised at eight angles, never a turned bitmap) and takes the flail in both hands: every clip it still uses then
// has a second set of frames (<clip>2).
// Every frame is posed on a skeleton and built part by part in each part's own snapped frame (tools/art/bosses/
// _forge.mjs): forms modelled from their silhouettes, lit from the one light.
import { Img, clamp, lerp, Atlas } from '../px.mjs';
import { Frame, dir, add, sub, len, ikp } from '../rig.mjs';
import { ENV as E, BOSSES_1 as B1, PHOBOS as PH, FOES_GARRISON as FG } from '../palette.mjs';
import { clipRow, addStill, angled, contact, INK } from './_kit1.mjs';
import { joint, lathe, sculpt, inlay, trim, rivets, along, engrave, crack, drape, haft, grip, smear, rim, despeckle, audit, angOf, step, tone, ON, hole, crumble, unit } from './_forge.mjs';

const PL = B1.plate, SO = B1.soul, WN = FG.wine, GD = E.gold, BZ = E.bronze, IR = E.iron, WD = E.wood, VG = E.verdigris, LE = PH.leather, SM = PH.smear;
const VOID = PL[0];
// AUDIT=1 node tools/art/bosses/hall.mjs: every figure frame checked before its outline (colours off the ramps, soft alpha, orphan pixels)
export const AUDIT = process.env.AUDIT ? { n: 0, off: 0, soft: 0, orphan: 0, offs: new Set() } : null;
const D = { T: 44, UA: 26, FA: 25, TH: 33, SH: 31, ANK: 6, HAFT: 34, CHAIN: 40, BELL: 12 };

// ---------------------------------------------------------------- skeleton
// pose: hip [x, y], lean / curl / nod (degrees forward), fn / ff feet [x, y, pitch], hN the near hand (the flail's grip),
// haft (rig angle of the haft from that fist), head (the middle of the bell, or none: it hangs, `swing` px off plumb),
// headA (how the bell lies, else along its chain), hF the far hand (the shield's grip; `two`: on the haft, that far
// along it), shield (carried), shA (its angle, 180 upright), glow 0..3 (the soulfire), fl (its flicker), helm false
// (knocked off), sway / flare (the tabard), flailBack (the flail behind him), fore (the chain seen end on)
function solve(p) {
  const hip = p.hip, u1 = dir(180 - p.lean), u2 = dir(180 - p.lean - (p.curl || 0));
  const mid = add(hip, u1, D.T * 0.5), neck = add(mid, u2, D.T * 0.5), f1 = [-u1[1], u1[0]], f2 = [-u2[1], u2[0]];
  const shN = add(add(neck, u2, -7), f2, 4), shF = add(add(neck, u2, -6), f2, -10);
  const arm = (sh, t) => { const r = ikp(sh, t, D.UA, D.FA, 1); return { sh, el: r.mid, hand: r.end }; };
  const leg = (root, f) => { const r = ikp(root, [f[0], f[1] - D.ANK], D.TH, D.SH, -1); return { root, knee: r.mid, ankle: r.end, pitch: f[2] || 0 }; };
  const headA = 180 - p.lean - (p.curl || 0) - (p.nod || 0), hq = add(neck, dir(headA), 4);
  const armN = arm(shN, p.hN || add(shN, [6, 46])), haftA = p.haft ?? 110, hEnd = add(armN.hand, dir(haftA), D.HAFT + 2);
  const armF = arm(shF, p.two !== undefined ? add(armN.hand, dir(haftA), p.two) : p.hF || add(shF, [10, 44]));
  // the bell: where the pose puts it, never further from the haft than the chain is long; or hanging
  let fh, crown, bellA;
  if (p.head) { const d = sub(p.head, hEnd), l = len(d) || 1, k = Math.min(l, D.CHAIN + D.BELL); fh = add(hEnd, d, k / l); bellA = p.headA ?? angOf(hEnd, fh); crown = add(fh, dir(bellA), -D.BELL); if (len(sub(crown, hEnd)) > D.CHAIN) { crown = add(hEnd, unit(hEnd, crown), D.CHAIN); fh = add(crown, dir(bellA), D.BELL); } }
  else { const sw = p.swing || 0; crown = add(hEnd, [sw, Math.sqrt(D.CHAIN * D.CHAIN - sw * sw)]); bellA = p.headA ?? angOf(hEnd, crown); fh = add(crown, dir(bellA), D.BELL); }
  return { hip, mid, neck, u1, u2, f1, f2, headA, hq, armN, armF, legN: leg(add(hip, f1, 2), p.fn), legF: leg(add(hip, f1, -4), p.ff), haftA, hEnd, fh, crown, bellA };
}

// ---------------------------------------------------------------- parts
// Every part is drawn in frame pixels. far: the limb on the far side of him (a step and a half down the ramp).
const FAR = -0.2;
const pl = (bevel, base, o = {}) => ({ bevel, base, contrast: 0.52, spec: true, specAt: 0.84, core: true, ...o });   // blued plate
const gilt = (L, m, o = {}) => trim(L, m, GD, { w: 1.6, base: 0.56, ...o });

function sabaton(L, ankle, pitch, far) {
  const J = joint(ankle, 90 + pitch, 5), b = far ? FAR : 0;
  // a heel cup, four lames over the instep, a long gothic point
  const m = sculpt(L, J.pts([[-7.5, -4.5], [-8, 5], [6, 6], [17, 6], [25, 5], [19, 1.6], [11, -1.6], [4, -6.6], [-2, -7.2]]), PL, pl(2.2, 0.54 + b));
  for (const s of [1.5, 6, 10.5, 15]) engrave(L, [J.at(s, -6), J.at(s + 2.5, 5.4)], PL, m, { dark: 1, light: 5 });
  engrave(L, [J.at(-8, 4.4), J.at(24, 4.6)], PL, m, { dark: 0, lip: false });   // the sole
  if (!far) rivets(L, [J.at(-3.5, -1)], GD, m);
}
function leg(L, g, far) {
  const b = far ? FAR : 0, Jt = joint(g.root, angOf(g.root, g.knee)), Jg = joint(g.knee, angOf(g.knee, g.ankle)), TH = len(sub(g.knee, g.root)), SH = len(sub(g.ankle, g.knee));
  const f = Jg.n[0] > 0 ? 1 : -1, ft = Jt.n[0] > 0 ? 1 : -1;
  // the cuisse: a ridged plate over the thigh, a gilt band where it meets the knee
  const mc = sculpt(L, Jt.pts(lathe([[-3, 11], [6, 11.8], [TH * 0.6, 10], [TH + 1, 8.4]])), PL, pl(4.4, 0.48 + b));
  engrave(L, [Jt.at(4, ft * 3.4), Jt.at(TH - 5, ft * 2.6)], PL, mc, { dark: far ? 3 : 5, lip: false });
  engrave(L, [Jt.at(TH - 7, -11), Jt.at(TH - 7, 11)], PL, mc, { dark: 1, light: far ? 3 : 5 });
  // the greave: a swelling calf, a ridge down the shin, a gilt band over the ankle
  const m = sculpt(L, Jg.pts(lathe([[-2, 7.8], [5, 9.6], [13, 8.8], [SH - 7, 6], [SH - 1, 7], [SH + 2, 6.6]])), PL, pl(3, 0.54 + b));
  engrave(L, [Jg.at(4, f * 3.2), Jg.at(SH - 8, f * 2.2)], PL, m, { dark: far ? 4 : 6, lip: false });
  gilt(L, m, { base: far ? 0.34 : 0.56, only: (x, y) => Jg.st(x, y)[0] > SH - 4.4 && Jg.st(x, y)[0] < SH - 1.6, w: 9 });
  // the poleyn: a wing behind the knee, a lame above and below, the domed cop
  sculpt(L, Jg.pts([[-7, -f * 4], [-3, -f * 13], [6, -f * 10.6], [5, -f * 3]]), PL, pl(1.6, 0.46 + b));
  sculpt(L, Jg.pts(lathe([[4, 8.8], [9.6, 8.4]])), PL, pl(1.4, 0.46 + b));
  const k = sculpt(L, (M) => M.ellipse(g.knee[0] + f * 0.5, g.knee[1], 8.4, 8, ON), PL, pl(3, 0.58 + b, { dome: 0.22 }));
  if (!far) rivets(L, [[Math.round(g.knee[0] + f) - 1, Math.round(g.knee[1]) - 1]], GD, k);
  sabaton(L, g.ankle, g.pitch, far);
}
// a tasset: a pointed plate hung from the fauld over the thigh, ridged, edged in gilt
function tasset(L, o, a, far) {
  const J = joint(o, a, 6), b = far ? FAR : 0;
  const m = sculpt(L, J.pts(lathe([[-3, 10], [7, 11], [18, 8], [27, 1]])), PL, pl(2.6, 0.52 + b));
  gilt(L, m, { base: far ? 0.34 : 0.56, only: (x, y) => J.st(x, y)[0] > 9 });
  engrave(L, [J.at(1, 0), J.at(23, 0)], PL, m, { dark: far ? 3 : 5, lip: false });
  if (!far) rivets(L, [J.at(1, -6), J.at(1, 5)], GD, m);
}
// a gauntlet: closed on the haft (in the weapon's frame W at s), or a fist at the end of the forearm
function gauntlet(L, el, q, far, W, s) {
  const b = far ? FAR : 0;
  if (W) {
    const m = sculpt(L, W.pts([[s - 5.6, -6.4], [s + 5.6, -6.8], [s + 6.2, 4.2], [s + 2, 6.4], [s - 5.4, 5.8]]), PL, pl(1.8, 0.58 + b));
    for (const d of [-2.6, 0.4, 3.4]) engrave(L, [W.at(s + d, -6.4), W.at(s + d - 0.5, 1.5)], PL, m, { dark: 1, lip: false });   // the fingers over the haft
    engrave(L, [W.at(s - 4.4, 2.2), W.at(s + 4.6, 2.4)], PL, m, { dark: 2, light: 6 });                                         // the knuckle plate
    return;
  }
  const J = joint(q, angOf(el, q), 6), m = sculpt(L, J.pts([[-3, -5.6], [3, -6], [10, -5.2], [11.8, 0], [10, 5.2], [3, 6], [-3, 5.4]]), PL, pl(1.8, 0.58 + b));
  for (const t of [-2, 0.4, 2.6]) engrave(L, [J.at(5, t), J.at(10, t * 0.9)], PL, m, { dark: 1, lip: false });
  engrave(L, [J.at(4.4, -4.6), J.at(4.4, 4.6)], PL, m, { dark: 2, light: 6 });
}
function arm(L, a, far, W, s, bare, part) {
  const b = far ? FAR - 0.04 : 0, Ju = joint(a.sh, angOf(a.sh, a.el)), Jf = joint(a.el, angOf(a.el, a.hand)), UA = len(sub(a.el, a.sh)), FA = len(sub(a.hand, a.el));
  if (part !== 'fore') {
    // the rerebrace, a turned band on it
    const mu = sculpt(L, Ju.pts(lathe([[3, 7.6], [UA * 0.5, 8.2], [UA + 1, 6.8]])), PL, pl(3.2, 0.46 + b));
    engrave(L, [Ju.at(UA * 0.62, -8), Ju.at(UA * 0.62 + 2, 8)], PL, mu, { dark: 1, light: far ? 3 : 5 });
  }
  if (part === 'upper') return;
  // the vambrace: ridged, flaring to a gilt cuff
  const mf = sculpt(L, Jf.pts(lathe([[0, 6.4], [7, 7.6], [FA - 8, 6], [FA - 3.4, 7.4], [FA - 1, 7.2]])), PL, pl(2.6, 0.52 + b));
  const ff = Jf.n[1] < 0 ? 1 : -1;
  engrave(L, [Jf.at(3, ff * 2.2), Jf.at(FA - 9, ff * 1.6)], PL, mf, { dark: far ? 4 : 6, lip: false });
  gilt(L, mf, { base: far ? 0.34 : 0.56, only: (x, y) => Jf.st(x, y)[0] > FA - 5.6 && Jf.st(x, y)[0] < FA - 2.8, w: 9 });
  // the couter: a fan behind the elbow (the near arm's) and the cop over it
  if (!far) sculpt(L, Ju.pts([[UA - 4, 4], [UA + 2, 12.4], [UA + 6.6, 10.6], [UA + 5, 3]]), PL, pl(1.4, 0.46 + b));
  const c = sculpt(L, (M) => M.ellipse(a.el[0], a.el[1], 7.2, 7, ON), PL, pl(2.6, 0.58 + b, { dome: 0.2 }));
  if (!far) rivets(L, [[Math.round(a.el[0]) - 1, Math.round(a.el[1]) - 1]], GD, c);
  if (!bare) gauntlet(L, a.el, a.hand, far, W, s);
}
// the pauldron: three lames lapped down the arm, each edged in gilt and riveted; on the near shoulder a standing guard
function pauldron(L, a, upA, far) {
  // it rides the shoulder: it turns with the upper arm, but no further than a pauldron can (a raised arm lifts it, it does not stand on end)
  const dn = upA - 180, rel = ((angOf(a.sh, a.el) - dn + 540) % 360) - 180, b = far ? FAR : 0, J = joint(a.sh, dn + clamp(rel, -64, 64), 6);
  if (!far) { const U = joint(a.sh, upA, 6), m = sculpt(L, U.pts([[3, -11], [15, -12.5], [18.5, -10], [17.5, -6], [6, -3]]), PL, pl(1.6, 0.52)); gilt(L, m, { w: 1.4, only: (x, y) => U.st(x, y)[0] > 13.6 }); }
  for (let k = 2; k >= 0; k--) {
    const s0 = -10 + k * 6.4, w = 15.4 - k * 1.9, m = sculpt(L, J.pts(lathe([[s0, w * 0.5], [s0 + 3, w], [s0 + 9, w * 0.97], [s0 + 11.6, w * 0.72]])), PL, pl(2.8, 0.56 - k * 0.04 + b, { dome: 0.14 }));
    gilt(L, m, { w: 1.7, base: far ? 0.34 : 0.56, only: (x, y) => J.st(x, y)[0] > s0 + 8.6 });
    if (!far) rivets(L, [J.at(s0 + 5, -w + 3.4), J.at(s0 + 5, w - 4.4)], GD, m);
  }
}
// mail: rings in rows, each row a half step off the last (clusters of two, never single pixels)
const mail = (x, y) => (((x + (y & 1) * 2) & 3) < 2 ? IR[y & 1 ? 3 : 4] : IR[1]);
// the gold bell of the castle, pixelled by hand (the tabard's device)
const BELL = (() => { const g = ['...33...', '..3443..', '..3454..', '..3454..', '.334543.', '.345554.', '.345554.', '33455543', '34555554', '33333333', '...23...'], im = new Img(8, 11); g.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== '.') im.px(x, y, GD[+ch]); })); return im; })();
// the tabard: a panel hung from the belt before him, the bell on it, riding the forward thigh; and a longer one behind,
// torn at the hem, that lags every move (sway) and streams when he drives forward (flare)
function tabardBack(L, g, p) {
  const sw = p.sway || 0, fl = p.flare || 0, a = g.at(5, -17.6), b = g.at(5, -3), y = g.hip[1] + 54 - Math.abs(sw) * 0.5 - fl * 0.6;
  drape(L, [a, b], [[a[0] - 7 - sw * 2.4 - fl * 1.6, y - 2], [b[0] - 3 - sw * 1.6 - fl * 0.8, y + 2]], WN, { folds: 2, depth: 0.42, base: 0.36, phase: 0.2 + sw * 0.04, lean: 0.3, turn: 0.1, rag: 7, seed: 5, trim: GD.slice(1, 4), trimW: 2 });
}
function tabardFront(L, g, p) {
  const sw = p.sway || 0, a = g.at(5.5, 5), b = g.at(5.5, 18.4), kx = clamp(g.legN.knee[0] - g.hip[0], -6, 30), y = g.hip[1] + 46 - Math.max(0, kx - 12) * 0.5;
  const ha = [a[0] + kx * 0.5 - sw * 1.6 - 1, y], hb = [b[0] + kx * 0.62 - sw * 1.6 + 2, y + 2];
  const m = drape(L, [a, b], [ha, hb], WN, { folds: 1.4, depth: 0.3, base: 0.56, phase: 0.1 + sw * 0.05, lean: 0.2, rag: 4, seed: 2, trim: GD.slice(2, 6), trimW: 2 });
  const c = [Math.round((a[0] + b[0] + ha[0] + hb[0]) / 4) - 4, Math.round((a[1] + y) / 2) - 2];
  inlay(L, m, (t) => t.blit(BELL, c[0], c[1]));
}
function torso(L, g, p) {
  const at = g.at, T = D.T, gl = p.glow ?? 1;
  // mail over the hips, under the plate
  L.ellipse(g.hip[0], g.hip[1] + 3, 18, 11, (x, y) => mail(x, y));
  // the fauld: three lames flaring over the hips
  for (let i = 2; i >= 0; i--) { const u = 5.4 - i * 4.4, m = sculpt(L, [at(u + 5, -17 - i * 0.9), at(u + 5, 19 + i * 1.1), at(u - 0.4, 20.4 + i * 1.4), at(u - 0.4, -18.2 - i * 1.2)], PL, pl(1.8, 0.5 - i * 0.03)); if (i === 2) rivets(L, [at(u + 1.6, 13), at(u + 1.6, -9)], GD, m); }
  // the plackart, its upper edge gilt
  const pk = sculpt(L, [at(9, -16.6), at(9, 18.6), at(17, 20.6), at(23.5, 14.5), at(22.5, -17.6)], PL, pl(3, 0.48));
  gilt(L, pk, { only: (x, y) => g.uv(x, y)[0] > 15.5 });
  // the breastplate: deep-chested, a ridge down it, two flutes, the gilt border
  const br = sculpt(L, [at(19, -17.6), at(18, 19.6), at(25, 23), at(33, 22.6), at(40, 17.4), at(45, 7.4), at(45.6, -9.4), at(41, -17.6), at(30, -19.4)], PL, pl(5.4, 0.54, { dome: 0.18 }));
  engrave(L, [at(20.5, 14), at(28, 16.8), at(37, 14), at(43, 6.6)], PL, br, { dark: 6, lip: false });
  engrave(L, [at(22, 5.6), at(30, 8.4), at(38, 6)], PL, br, { dark: 1, light: 5 });
  engrave(L, [at(23, -4), at(31, -1.6), at(39, -3.4)], PL, br, { dark: 1, light: 4 });
  gilt(L, br, { only: (x, y) => g.uv(x, y)[0] < 22.4 });
  rivets(L, [at(38, -13), at(27, -14.6)], GD, br);
  // the belt: studded leather, a gilt buckle
  const be = sculpt(L, [at(5, -18.4), at(5, 20.2), at(9.6, 20.2), at(9.6, -18.4)], LE, { bevel: 1.4, base: 0.46, contrast: 0.4 });
  rivets(L, along([at(7.4, -14), at(7.4, 8)], 5), GD, be);
  { const c = at(7.3, 14.4), x = Math.round(c[0]), y = Math.round(c[1]); L.rect(x - 2, y - 3, 5, 6, GD[1]); L.rect(x - 1, y - 2, 3, 4, GD[4]); L.rect(x, y - 1, 1, 2, GD[2]); }
  // the gorget: two lames round the throat, and in the gap over them the fire that wears the suit
  const n0 = at(T + 4.4, -1); L.rect(Math.round(n0[0]) - 7, Math.round(n0[1]) - 4, 15, 5, VOID);
  if (gl > 0) { L.rect(Math.round(n0[0]) - 4, Math.round(n0[1]) - 3, 9, 2, SO[gl > 1 ? 3 : 2]); L.rect(Math.round(n0[0]) - 1, Math.round(n0[1]) - 3, 4, 1, SO[gl > 1 ? 5 : 3]); }
  const go = sculpt(L, [at(T - 4, -11), at(T - 5, 10.4), at(T - 0.4, 13), at(T + 3.6, 10.4), at(T + 4.4, -8.4), at(T + 1, -12)], PL, pl(2, 0.54));
  gilt(L, go, { w: 1.3, only: (x, y) => g.uv(x, y)[0] > T + 1.6 });
  engrave(L, [at(T - 0.6, -11), at(T - 1.4, 11.6)], PL, go, { dark: 1, light: 5 });
}
// the soulfire licking up out of something at (x, y): hard tongues in clusters, taller as it burns higher
function flames(L, x, y, gl, fl) {
  if (gl <= 0) return; const T = gl >= 3 ? [[0, 17, 0], [-5, 12, 2], [4, 10, 1], [-9, 7, 3]] : gl === 2 ? [[0, 9, 0], [-4, 6, 2], [3, 4, 1]] : [[0, 5, 0], [-3, 3, 2]];
  for (const [dx, h0, ph] of T) { const h = h0 + [0, 2, -1][(fl + ph) % 3];
    for (let j = 0; j < h; j++) { const k = j / h, xx = Math.round(x + dx + Math.sin((j + (fl + ph) * 2.1) * 0.8) * (0.6 + k * 1.6)), w = k < 0.45 ? 3 : 2, c = k < 0.3 ? SO[5] : k < 0.6 ? SO[4] : k < 0.85 ? SO[3] : SO[2];
      L.rect(xx - 1, Math.round(y) - j, w, 1, c); if (k < 0.5) L.px(xx - 1, Math.round(y) - j, SO[k < 0.3 ? 4 : 3]); } }
}
// the helm: a sallet. A domed skull with a comb and a long tail, a gilt band riveted round the brow, a snouted visor
// hinged at the temple with the sight cut across it and breaths under it, and the castle's bell in bronze for a crest
function helm(L, q, a, p) {
  const J = joint(q, a, 5), gl = p.glow ?? 1, P2 = (s, t) => { const c = J.at(s, t); return [Math.round(c[0]), Math.round(c[1])]; };
  // the crest first (the skull laps its foot): a bell, mouth down, a ring through its crown
  { const m = sculpt(L, J.pts(lathe([[30.6, 6.2], [32.4, 5.8], [35, 4], [38.4, 3.2], [40.4, 1.8]]).map(([s, t]) => [s, t - 1])), BZ, { bevel: 2.4, base: 0.6, contrast: 0.5, dome: 0.2, spec: true, specAt: 0.86 });
    engrave(L, [J.at(33, -8), J.at(33, 6)], BZ, m, { dark: 2, light: 6 }); const r = P2(42, -1); L.rect(r[0] - 1, r[1] - 1, 3, 3, IR[4]); L.px(r[0], r[1], IR[1]); const v = P2(31.6, -5); L.rect(v[0] - 1, v[1], 2, 2, VG[2]); }
  const sk = sculpt(L, J.pts([[2, -8], [2.4, -17.4], [5, -18.6], [8.6, -15], [17, -14], [25, -12], [30, -6.4], [32, 0.4], [30.6, 7], [26, 11.4], [8, 12], [2, 9], [0, 0]]), PL, pl(4.4, 0.5, { dome: 0.2 }));
  engrave(L, [J.at(4.6, -18), J.at(6.4, -9)], PL, sk, { dark: 1, light: 5 });                         // the tail's lame
  engrave(L, [J.at(8.6, -15), J.at(9.4, -6)], PL, sk, { dark: 1, light: 5 });
  engrave(L, J.pts([[19, -11.6], [26, -8.4], [29.4, -2.6], [29.6, 4.6]]), PL, sk, { dark: 6, lip: false });   // the comb catches the light
  // the brow band
  inlay(L, sk, (t) => { const m = sculpt(t, J.pts([[20.6, -15], [23.6, -15], [23.6, 12.4], [20.6, 12.4]]), GD, { bevel: 1.3, base: 0.5, contrast: 0.46, spec: true }); rivets(t, along([J.at(22, -11), J.at(22, 2)], 4.4), GD, m); });
  // the visor
  const vs = sculpt(L, J.pts([[21, 4], [21, 12.6], [18.6, 14.6], [13.6, 20], [10.2, 19.4], [5, 13.6], [1.4, 9.6], [3, 5], [11, 3], [17, 3]]), PL, pl(2.6, 0.58, { dome: 0.12 }));
  engrave(L, [J.at(12.2, 5), J.at(12.4, 18.4)], PL, vs, { dark: 6, lip: false });                     // its ridge, out to the snout
  gilt(L, vs, { w: 1.3, only: (x, y) => J.st(x, y)[0] < 5.4 });
  // the sight: the void, and the fire in it
  inlay(L, vs, (t) => { t.poly(J.pts([[15.2, 5.6], [18, 5.6], [18, 15.4], [15.2, 17]]), VOID);
    if (gl > 0) { t.poly(J.pts([[15.8, 7], [17.4, 7], [17.4, 14.6], [15.8, 15.8]]), SO[gl > 1 ? 4 : 3]); t.poly(J.pts([[16.2, 9.6], [17.2, 9.6], [17.2, 13.6], [16.2, 14.2]]), SO[gl > 1 ? 5 : 4]); const e = P2(16.6, 6.4); t.rect(e[0] - 1, e[1], 2, 2, SO[2]); } });
  for (const t0 of [8.6, 11.4, 14.2]) { const c = P2(8.6, t0); L.rect(c[0], c[1] - 1, 1, 3, gl > 0 ? SO[2] : VOID); L.rect(c[0] + 1, c[1] - 1, 1, 3, gl > 1 ? SO[3] : VOID); }   // the breaths
  rivets(L, [J.at(18.6, 1.6)], GD, sk);                                                               // the visor's pivot
  // the fire, licking up over the brow
  const e = J.at(18.6, 14.6); flames(L, e[0], e[1] - 1, gl, p.fl || 0);
  return J;
}
// the tower shield on his far arm (q: the grip; a: its upright, 180 standing). An iron rim studded round, a wine field
// with a gilt edging and a ridge down it, the castle's bell in gilt relief (cracked, as the hall's own is), an iron
// shoe on the point it is planted by
export function shield(L, q, a, o = {}) {
  const J = joint(q, a, 3), b = o.far ? -0.08 : 0;
  const rimP = [[-47, 1.4], [-42, 7], [-31, 14.6], [-12, 19.4], [18, 20.6], [40, 20.2], [47, 17.6], [50.4, 12], [51.4, 0.02]];
  const rm = sculpt(L, J.pts(lathe(rimP)), IR, { bevel: 2.4, base: 0.6 + b, contrast: 0.5, spec: true, specAt: 0.86 });
  const fd = sculpt(L, J.pts(lathe([[-39, 1], [-35, 6], [-27.6, 11.4], [-12, 15.8], [18, 17], [40, 16.6], [44.6, 14], [47, 9], [47.8, 0.02]])), WN, { bevel: 6, base: 0.5 + b, contrast: 0.42, dome: 0.24 });
  gilt(L, fd, { w: 1.5, base: 0.5 + b });
  engrave(L, [J.at(-37, 0.5), J.at(3, 0.5)], WN, fd, { dark: 0, light: 4 });                 // the ridge
  engrave(L, [J.at(36.6, 0.5), J.at(45, 0.5)], WN, fd, { dark: 0, light: 4 });
  // the bell
  const bl = sculpt(L, J.pts(lathe([[6, 12.4], [8.4, 11.8], [10.6, 9], [17, 7.2], [25, 6.2], [30, 4.6], [32.6, 2]])), GD, { bevel: 3.4, base: 0.52 + b, contrast: 0.5, dome: 0.22, spec: true, specAt: 0.86 });
  engrave(L, [J.at(9.6, -11), J.at(9.6, 11)], GD, bl, { dark: 1, light: 5 });
  engrave(L, [J.at(23, -6.4), J.at(23, 6.4)], GD, bl, { dark: 1, light: 5 });
  crack(L, J.at(6.4, -3), a + 172, 15, GD, bl, { dark: 0, seed: 4, fork: false, jag: 60 });
  { const c = J.at(35, 0); sculpt(L, (M) => { M.ellipse(c[0], c[1], 3.4, 3.4, ON); hole(M, c[0], c[1], 1.5, 1.5); }, GD, { bevel: 1.2, base: 0.5 + b, spec: true }); }
  { const c = J.at(3.4, 0.4); sculpt(L, (M) => M.ellipse(c[0], c[1], 2.8, 2.8, ON), GD, { bevel: 1.6, base: 0.42 + b, dome: 0.2 }); }
  // studs round the rim, the shoe, old blows
  rivets(L, along(J.pts([[-38, 11], [-28, 15.8], [-12, 18], [18, 19], [40, 18.6], [47.4, 14.6], [49.6, 0], [47.4, -14.6], [40, -18.6], [18, -19], [-12, -18], [-28, -15.8], [-38, -11]]), 9.6, 3), IR, rm);
  sculpt(L, J.pts(lathe([[-51, 0.6], [-46, 3], [-41, 7.4]])), IR, { bevel: 1.6, base: 0.66 + b, contrast: 0.5, spec: true });
  // a gilt bar across the foot of the field, riveted; old blows
  inlay(L, fd, (t) => { const m = sculpt(t, J.pts([[-9, -19], [-5.4, -19], [-5.4, 19], [-9, 19]]), GD, { bevel: 1.3, base: 0.46 + b, contrast: 0.46, spec: true }); rivets(t, [J.at(-7.6, -9), J.at(-7.6, 7)], GD, m); });
  engrave(L, [J.at(-26, -6), J.at(-18, -1), J.at(-14, -3)], WN, fd, { dark: 0, light: 3 });
  engrave(L, [J.at(-22, 6), J.at(-16, 10), J.at(-17, 13)], WN, fd, { dark: 0, light: 3 });
  engrave(L, [J.at(-8, -12), J.at(-2, -8)], WN, fd, { dark: 0, light: 3 });
  return J;
}
// the chain: always the same number of links. Slack, it sags between the haft's eye and the bell's crown; swung, it
// is pulled straight; seen end on (fore) the links crowd together
function chainOf(L, a, b, fore) {
  const d = len(sub(b, a)), N = Math.round(D.CHAIN / 4.4), sag = fore || d >= D.CHAIN - 1 ? 0 : Math.max(Math.sqrt((3 * d * (D.CHAIN - d)) / 8), (D.CHAIN - d) * 0.45 * (1 - d / D.CHAIN));
  const P = (t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + 4 * sag * t * (1 - t)], pts = []; let tot = 0; for (let i = 0; i <= 40; i++) { const q = P(i / 40); if (i) tot += len(sub(q, pts[i - 1].q)); pts.push({ q, u: tot }); }
  const n = fore ? Math.max(3, Math.round(d / 3)) : N;
  for (let i = 0; i <= n; i++) { const u = (i / n) * tot; let k = 1; while (k < 40 && pts[k].u < u) k++; const A = pts[k - 1], B = pts[k], t = (u - A.u) / (B.u - A.u || 1), x = Math.round(lerp(A.q[0], B.q[0], t)), y = Math.round(lerp(A.q[1], B.q[1], t)), flat = Math.abs(B.q[0] - A.q[0]) >= Math.abs(B.q[1] - A.q[1]);
    if (i & 1) { if (flat) { L.rect(x - 1, y - 2, 2, 5, IR[3]); L.rect(x - 1, y - 2, 1, 2, IR[5]); L.px(x, y + 2, IR[1]); } else { L.rect(x - 2, y - 1, 5, 2, IR[3]); L.rect(x - 2, y - 1, 2, 1, IR[5]); L.px(x + 2, y, IR[1]); } }
    else if (flat) { L.rect(x - 2, y - 1, 5, 3, IR[2]); L.rect(x - 1, y - 1, 3, 1, IR[5]); L.rect(x - 1, y, 3, 1, IR[0]); L.rect(x - 1, y + 1, 3, 1, IR[3]); }
    else { L.rect(x - 1, y - 2, 3, 5, IR[2]); L.rect(x + 1, y - 1, 1, 3, IR[5]); L.rect(x, y - 1, 1, 3, IR[0]); L.rect(x - 1, y - 1, 1, 3, IR[3]); } }
}
// the flail's head: a bronze bell (crown at c, lying along rig angle a), its lip thick and bright, mouldings round the
// waist and the shoulder, verdigris in the hollows, iron spikes riveted through the lip, the clapper at the mouth
export function bellHead(L, c, a) {
  const B = joint(c, a, 5);
  for (const sd of [-1, 1]) sculpt(L, B.pts([[16.6, sd * 9], [19.6, sd * 18.6], [23, sd * 11]]), IR, { bevel: 1.4, base: 0.66, contrast: 0.5, spec: true });   // the spikes
  { const q = B.at(26.6, 0); sculpt(L, (M) => M.ellipse(q[0], q[1], 3.2, 3.2, ON), IR, { bevel: 1.6, base: 0.6, dome: 0.2, spec: true }); }                     // the clapper
  const m = sculpt(L, B.pts(lathe([[1.6, 2.6], [3.4, 5.2], [7, 6.8], [13, 7.8], [18, 9.8], [21, 12.4], [24, 13.2], [25.4, 12.8]])), BZ, { bevel: 4.4, base: 0.6, contrast: 0.52, dome: 0.22, spec: true, specAt: 0.86 });
  inlay(L, m, (t) => { t.poly(B.pts([[24.2, -13], [25.6, -13], [25.6, 13], [24.2, 13]]), BZ[1]); });                                                               // the mouth's shadow
  engrave(L, [B.at(20.4, -12.4), B.at(20.4, 12.4)], BZ, m, { dark: 2, light: 6 });                                                                                 // the sound bow
  engrave(L, [B.at(8, -7.4), B.at(8, 7.4)], BZ, m, { dark: 2, light: 6 });
  engrave(L, [B.at(11, -7.8), B.at(11, 7.8)], BZ, m, { dark: 3, lip: false });
  const lit = B.n[0] * 0.48 - B.n[1] * 0.62 > 0 ? 1 : -1;                                                                                                          // verdigris on the side away from the light
  inlay(L, m, (t) => { t.poly(B.pts([[3.6, -lit * 2], [6.6, -lit * 6.4], [10, -lit * 7.4], [9, -lit * 4.4]]), VG[1]); t.poly(B.pts([[12, -lit * 5], [17, -lit * 9], [19.4, -lit * 10.6], [16, -lit * 5.4]]), VG[1]); t.poly(B.pts([[13, -lit * 6.4], [16.4, -lit * 8.6], [17.4, -lit * 7]]), VG[2]); });
  crack(L, B.at(24, lit * 4), a + 180 + lit * 14, 10, BZ, m, { dark: 0, seed: 3, fork: false, jag: 50 });
  { const q = B.at(15, lit * 1.4), x = Math.round(q[0]), y = Math.round(q[1]); L.rect(x - 1, y - 1, 3, 3, IR[3]); L.rect(x - 1, y - 1, 2, 1, IR[5]); L.px(x + 1, y + 1, IR[1]); }   // the spike that faces us
  { const q = B.at(0, 0); sculpt(L, (M) => { M.ellipse(q[0], q[1], 3.2, 3.2, ON); hole(M, q[0], q[1], 1.2, 1.2); }, IR, { bevel: 1.2, base: 0.62, spec: true }); }                   // the crown's ring
  return B;
}
// the flail: a ring pommel, a wrapped grip, an ash haft banded in iron, an eye at its head, the chain, the bell
function flail(L, g) {
  const W = joint(g.hand, g.haftA, 3);
  haft(L, W, 4, D.HAFT, 2.9, WD, { bands: [8, 20, D.HAFT - 2.6], bandR: IR, bandW: 1.8 });
  grip(L, W, -9, 5, 3, LE, { pitch: 3.4, wire: GD });
  { const q = W.at(-12, 0); sculpt(L, (M) => { M.ellipse(q[0], q[1], 3.8, 3.8, ON); hole(M, q[0], q[1], 1.2, 1.2); }, IR, { bevel: 1.2, base: 0.6, spec: true }); }
  { const q = W.at(D.HAFT + 1.6, 0); sculpt(L, (M) => M.ellipse(q[0], q[1], 3.4, 3.4, ON), IR, { bevel: 1.4, base: 0.62, spec: true }); }
  chainOf(L, g.hEnd, g.crown, g.fore);
  bellHead(L, g.crown, g.bellA);
  return W;
}

// ---------------------------------------------------------------- the whole figure
export function drawWarden(p) {
  const Fr = new Frame(440, 320, 200, 276), g0 = solve(p), T = (q) => Fr.P(q), sep = PL[0];
  const TA = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) }), TL = (l) => ({ root: T(l.root), knee: T(l.knee), ankle: T(l.ankle), pitch: l.pitch });
  // the trunk's two frames (hips to the waist, waist to the neck), snapped: at(u, v) is u up the spine, v forward
  const Jl = joint(T(g0.hip), 180 - p.lean, 2), Ju = joint(T(g0.mid), 180 - p.lean - (p.curl || 0), 2);
  const at = (u, v = 0) => (u < D.T / 2 ? Jl.at(u, v) : Ju.at(u - D.T / 2, v)), uv = (x, y) => { const q = Ju.st(x, y); if (q[0] >= 0) return [q[0] + D.T / 2, q[1]]; return Jl.st(x, y); };
  const g = { ...g0, hip: T(g0.hip), at, uv, legN: TL(g0.legN), legF: TL(g0.legF), armN: TA(g0.armN), armF: TA(g0.armF), neck: T(g0.neck), hq: T(g0.hq) };
  const fg = { hand: g.armN.hand, haftA: g0.haftA, hEnd: T(g0.hEnd), crown: T(g0.crown), bellA: g0.bellA, fore: p.fore }, W = joint(fg.hand, fg.haftA, 3);
  const upA = 180 - p.lean - (p.curl || 0), thA = (l) => angOf(l.root, l.knee), tas = (l) => lerp(-p.lean, thA(l), 0.6);
  if (p.smearB) Fr.part((L) => smear(L, p.smearB.map(T), p.smearW || 10, SM, { side: p.smearSide ?? 1 }));
  if (p.flailBack && p.flail !== false) Fr.part((L) => flail(L, fg), { sep: INK });
  const two = p.two !== undefined;
  Fr.part((L) => { arm(L, g.armF, true, null, 0, !!p.shield, two ? 'upper' : undefined); pauldron(L, g.armF, upA, true); }, { sep });
  if (p.shield) Fr.part((L) => shield(L, g.armF.hand, p.shA ?? 180, { far: true }), { sep: INK });
  Fr.part((L) => tabardBack(L, g, p), { sep: WN[0] });
  Fr.part((L) => { leg(L, g.legF, true); tasset(L, at(-1, -7), tas(g.legF), true); }, { sep });
  Fr.part((L) => leg(L, g.legN, false), { sep, sepAll: true });
  Fr.part((L) => torso(L, g, p), { sep, sepAll: true });
  Fr.part((L) => tasset(L, at(-1, 1), tas(g.legN), false), { sep, sepAll: true });
  Fr.part((L) => tabardFront(L, g, p), { sep: WN[0] });
  // an arm raised over the shoulder goes up behind the helm (the sight is never hidden); otherwise it crosses before it
  const up = g.armN.el[1] < g.armN.sh[1] - 4, head = () => { if (p.helm !== false) Fr.part((L) => helm(L, g.hq, g0.headA, p), { sep: INK, sepAll: true }); };
  if (!up) head();
  if (!p.flailBack && p.flail !== false) Fr.part((L) => flail(L, fg), { sep: INK });
  if (two) Fr.part((L) => arm(L, g.armF, true, W, p.two, false, 'fore'), { sep, sepAll: true });
  Fr.part((L) => { arm(L, g.armN, false, p.flail === false ? null : W, 0); pauldron(L, g.armN, upA, false); }, { sep, sepAll: true });
  if (up) head();
  if (p.clip !== false) clipRow(Fr.img, Fr.oy + 1);
  const glow = (c) => SO.includes(c);
  rim(Fr.img, { up: 1, peak: true, cap: 1, keep: glow }); despeckle(Fr.img, { keep: (c) => glow(c) || c === GD[5] || c === GD[4] });
  if (p.crumble) Fr.img = crumble(Fr.img, p.crumble, Fr.oy + 1, { seed: 6, cell: 15, spread: 46 });
  if (p.smear) { const L = Fr.layer(); smear(L, p.smear.map(T), p.smearW || 10, SM, { side: p.smearSide ?? 1 }); Fr.img.blit(L, 0, 0); }
  if (AUDIT) { const q = audit(Fr.img); AUDIT.n += q.n; AUDIT.off += q.off; AUDIT.soft += q.soft; AUDIT.orphan += q.orphan; q.offs.forEach((c) => AUDIT.offs.add(c)); }
  Fr.finish();
  const eye = joint(g0.hq, g0.headA, 5).at(18, 15), shc = p.shield ? joint(g0.armF.hand, p.shA ?? 180, 3).at(6, 0) : g0.armF.hand;
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: { fh: g0.fh, hand: g0.armN.hand, sh: shc, grip: g0.armF.hand, eye, helm: g0.hq, hip: g0.hip } };
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const BASE = { hip: [0, -68], lean: 6, curl: 4, nod: 2, fn: [11, 0, 0], ff: [-11, 0, 0], sway: 0, flare: 0, glow: 1, fl: 0 };
// the path the bell's middle takes between poses, for a smear (tail first)
const via = (...P) => { const out = [], n = P.length - 1, cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
  for (let i = 0; i < n; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n, i + 2)]; for (let k = 0; k < 5; k++) out.push([cr(a[0], b[0], c[0], d[0], k / 5), cr(a[1], b[1], c[1], d[1], k / 5)]); } out.push(P[n]); return out; };
// sh: true while it carries the shield (the far hand on its grip): the first half of the fight. Without it the far
// hand is on the haft and the fire burns high: every clip it still has then is keyed again (baked as <clip>2)
export function anims(sh) {
  const A = {}, far = (a, b) => (sh ? { shield: true, ...a } : b), G = sh ? 1 : 2;
  // at rest: the flail held across him, the bell hanging before the shield's foot
  const pose = (o) => ({ ...BASE, hN: [22, -80], haft: 112, glow: G, ...far({ hF: [34, -72], shA: 180 }, { two: 14, lean: 9 }), ...o });
  // the far hand when a blow takes it off its work: the shield swung with the trunk, or (bare) wherever `b` says
  const sh2 = (hF, shA, b) => far({ hF, shA }, b);
  A.idle = { loop: true, frames: [0, 1, 2, 3, 4, 5].map((i) => f(11, pose({ hip: [0, [-68, -67.5, -67, -67, -67.5, -68][i]], curl: [4, 3, 2, 2, 3, 4][i], nod: [2, 3, 4, 4, 3, 2][i], sway: [0, 0.4, 1, 1.4, 1, 0.4][i], swing: [0, 2, 3, 1.5, -1, -2][i], fl: i % 3, hN: [22, [-80, -80, -81, -81, -80.5, -80][i]], ...sh2([34, [-72, -72, -72.6, -73, -72.6, -72][i]], 180, {}) }))) };
  // ---- the walk: heavy, six pixels a frame under a planted foot, the bell swinging on its chain, the tabard behind
  const PLN = [12, 6, 0, -6, -12], SWG = [[-8, -6, 18], [1, -10, 4], [10, -4, -10]], foot = (i) => (i < 5 ? [PLN[i], 0, i === 0 ? -6 : i === 4 ? 10 : 0] : SWG[i - 5]);
  const BOB = [-65.4, -66.6, -68.4, -67.4, -65.4, -66.6, -68.4, -67.4];
  A.walk = { loop: true, extra: { adv: [6, 6, 6, 6, 6, 6, 6, 6] }, frames: BOB.map((y, i) => f(10, pose({ hip: [1, y], lean: (sh ? 8 : 11) + [2, 1, -1, 0, 2, 1, -1, 0][i], curl: 4 + [3, 1, 0, 1, -1, 0, 1, 2][i], nod: 2 + (i % 4 === 0 ? 3 : 0), fn: foot(i), ff: foot((i + 4) % 8), sway: [2.6, 2, 1, 1.6, 2.6, 2, 1, 1.6][i], flare: 1, swing: [5, 2, -3, -6, -5, -2, 3, 6][i], fl: i % 3, hN: [22 + [3, 1, -2, -4, -3, -1, 2, 4][i], -80 + (y + 68) + [0, -1, -2, -1, 0, 1, 2, 1][i]], haft: 112 + [-4, -2, 2, 4, 4, 2, -2, -4][i], ...sh2([34 + [-2, -1, 1, 2, 2, 1, -1, -2][i], -72 + (y + 68) * 0.7], 180 + [2, 1, -1, -2, -2, -1, 1, 2][i], {}) }))) };
  // ---- the whirl and the slam: the bell swung round over the helm (the tell), then brought over and down ahead of him
  const whirl = (k) => { const hN = [[2, 7, 12, 7][k], [-148, -152, -148, -144][k]], ha = [188, 176, 164, 176][k], he = add(hN, dir(ha), D.HAFT + 2), hd = add(he, [[-52, -4], [0, -14], [52, -4], [0, 8]][k]);
    return pose({ hip: [[-3, 0, 3, 0][k], -68 + [0, -1, 0, 1][k]], lean: [-8, -3, 4, -3][k], curl: [-8, -6, -2, -6][k], nod: [-10, -6, -2, -6][k], glow: 2, fl: k % 3, hN, haft: ha, head: hd, headA: [262, 180, 98, 180][k], fore: !!(k & 1), flailBack: k < 2, fn: [15, 0, 0], ff: [-15, 0, 0], sway: [3, 1, -3, -1][k], flare: [2, 1, 0, 1][k],
      ...(k === 1 ? { smearB: via(add(hd, [-50, 12]), add(hd, [-34, 5]), add(hd, [-14, 1]), add(hd, [-2, 0])) } : k === 2 ? { smearB: via(add(hd, [-52, -12]), add(hd, [-28, -9]), add(hd, [-8, -3]), add(hd, [0, -1])) } : k === 3 ? { smear: via(add(hd, [50, -10]), add(hd, [34, -3]), add(hd, [14, 1]), add(hd, [2, 1])) } : { smear: via(add(hd, [52, 12]), add(hd, [30, 10]), add(hd, [10, 5]), add(hd, [2, 2])) }), smearSide: -1, smearW: 8, ...sh2([[28, 30, 33, 30][k], [-76, -77, -76, -75][k]], [180, 177, 174, 177][k], {}) }); };
  A.whirlUp = { loop: false, frames: [
    f(7, pose({ hip: [-1, -65], lean: 12, curl: 8, nod: 6, hN: [20, -66], haft: 70, swing: -8, sway: -1, ...sh2([34, -70], 178, {}) })),
    f(6, pose({ hip: [-2, -68], lean: 2, curl: -2, nod: -4, glow: 2, hN: [12, -124], haft: 150, head: [-18, -112], flailBack: true, fn: [14, 0, 0], ff: [-14, 0, 0], sway: 2, smearB: via([50, -40], [36, -78], [4, -104], [-16, -110]), smearSide: 1, smearW: 7, ...sh2([32, -74], 178, {}) })),
    f(5, whirl(0))] };
  A.whirl = { loop: true, frames: [0, 1, 2, 3].map((k) => f(4, whirl(k))) };
  const over = pose({ hip: [-5, -68], lean: -10, curl: -8, nod: -10, glow: 2, hN: [-6, -148], haft: 198, head: [-62, -166], flailBack: true, fn: [16, -5, -8], ff: [-15, 0, 0], sway: -3, flare: 2, ...sh2([26, -78], 184, {}) });
  const down = pose({ hip: [8, -61], lean: 24, curl: 12, nod: 4, glow: 2, hN: [44, -106], haft: 115, head: [114, -86], fn: [30, 0, -6], ff: [-17, 0, 16], sway: 4, flare: 7, smear: via([-60, -168], [-14, -206], [44, -204], [92, -160], [114, -92]), smearSide: -1, smearW: 15, ...sh2([40, -62], 170, {}) });
  const hit = pose({ hip: [12, -55], lean: 36, curl: 14, nod: 10, glow: 2, hN: [60, -50], haft: 72, head: [120, -14], headA: 62, fn: [34, 0, -8], ff: [-17, 0, 22], sway: 5, flare: 9, smear: via([112, -100], [122, -64], [121, -24]), smearSide: -1, smearW: 11, ...sh2([44, -56], 164, {}) });
  const settle = pose({ hip: [13, -51], lean: 41, curl: 17, nod: 15, hN: [61, -44], haft: 76, head: [121, -13], headA: 90, fn: [34, 0, -8], ff: [-17, 0, 24], sway: 2, flare: 3, ...sh2([45, -53], 162, {}) });
  const lie = pose({ hip: [12, -54], lean: 37, curl: 14, nod: 12, hN: [58, -50], haft: 74, head: [121, -13], headA: 90, fn: [34, 0, -8], ff: [-17, 0, 22], sway: -1, ...sh2([44, -55], 164, {}) });
  A.slam = { loop: false, extra: { active: [1, 2] }, frames: [f(6, over), f(3, down), f(3, hit), f(4, settle), f(6, lie)] };
  A.slamStuck = { loop: true, frames: [f(8, lie), f(8, { ...lie, hip: [11, -55], lean: 35, hN: [56, -52], sway: -1.6 })] };
  A.slamBack = { loop: false, frames: [
    f(7, pose({ hip: [8, -59], lean: 26, curl: 10, hN: [44, -66], haft: 84, head: [102, -13], headA: 90, fn: [28, 0, -6], ff: [-15, 0, 14], sway: -2, ...sh2([40, -62], 170, {}) })),
    f(7, pose({ hip: [4, -64], lean: 14, curl: 6, hN: [32, -82], haft: 100, head: [70, -40], fn: [18, 0, -2], ff: [-12, 0, 6], sway: -3, ...sh2([36, -68], 176, {}) })),
    f(6, pose({ hip: [1, -67], lean: 8, swing: 7, sway: -1 })), f(6, pose({ swing: -3, sway: 1 }))] };
  // ---- the low sweep: down on his haunches with the bell drawn back along the carpet behind, then round low in front
  const low = pose({ hip: [-6, -50], lean: 26, curl: 8, nod: -4, glow: 2, hN: [-16, -44], haft: 264, head: [-88, -13], headA: 270, flailBack: true, fn: [19, 0, 0], ff: [-25, 0, 18], sway: 3, ...sh2([34, -58], 174, {}) });
  A.sweepUp = { loop: false, frames: [
    f(6, pose({ hip: [-2, -63], lean: 14, curl: 6, hN: [6, -64], haft: 228, head: [-34, -44], flailBack: true, sway: 1, ...sh2([34, -68], 178, {}) })),
    f(6, pose({ hip: [-5, -55], lean: 22, curl: 8, hN: [-8, -50], haft: 252, head: [-68, -20], headA: 250, flailBack: true, fn: [16, 0, 0], ff: [-20, 0, 10], sway: 2, ...sh2([34, -62], 176, {}) })),
    f(6, low)] };
  A.sweepHold = { loop: true, frames: [f(5, low), f(5, { ...low, hip: [-7, -50.6], hN: [-17, -44], sway: 2.4 })] };
  A.sweep = { loop: false, extra: { active: [0] }, frames: [
    f(4, pose({ hip: [6, -52], lean: 24, curl: 6, nod: 0, glow: 2, hN: [36, -44], haft: 84, head: [102, -15], headA: 82, fn: [27, 0, -8], ff: [-19, 0, 16], sway: -4, flare: 6, smear: via([-88, -10], [-30, -5], [36, -5], [98, -13]), smearSide: 1, smearW: 9, ...sh2([42, -58], 170, {}) })),
    f(5, pose({ hip: [8, -57], lean: 16, curl: 2, nod: -4, glow: 2, hN: [44, -66], haft: 100, head: [110, -64], fn: [27, 0, -8], ff: [-17, 0, 14], sway: -4, flare: 4, smear: via([104, -18], [118, -38], [112, -60]), smearSide: 1, smearW: 7, ...sh2([42, -64], 172, {}) })),
    f(7, pose({ hip: [5, -63], lean: 10, hN: [32, -92], haft: 132, head: [60, -134], fn: [20, 0, -2], ff: [-13, 0, 8], sway: -2, ...sh2([38, -70], 176, {}) })),
    f(7, pose({ hip: [2, -66], lean: 7, swing: 8, sway: 2 })), f(6, pose({ swing: -3, sway: 1 }))] };
  if (sh) {
    // ---- the empty suit, kneeling where it has knelt for a hundred years: the shield stood on its point before it
    const K = (o) => ({ ...BASE, hip: [-2, -40], lean: 16, curl: 10, nod: 24, fn: [16, 0, 0], ff: [-27, 0, 70], hN: [24, -20], haft: 88, head: [96, -13], headA: 90, glow: 0, shield: true, hF: [30, -52], shA: 180, ...o });
    A.dormant = { loop: true, frames: [f(60, K({}))] };
    A.wake = { loop: false, frames: [f(20, K({ glow: 1 })), f(14, K({ glow: 2, nod: 6, lean: 10, fl: 1 })),
      f(12, pose({ hip: [0, -54], lean: 20, curl: 8, nod: 2, glow: 2, fl: 2, fn: [14, 0, 0], ff: [-19, 0, 30], hN: [28, -44], haft: 80, head: [78, -22], hF: [32, -58] })),
      f(12, pose({ hip: [0, -69], lean: 2, curl: -4, nod: -10, glow: 3, hN: [20, -76], haft: 116, swing: 6, sway: -2 })), f(14, pose({ glow: 2, nod: -2, swing: -4, fl: 1 }))] };
    // ---- the shield bash: set low behind the shield, then a run behind it
    const brace = pose({ hip: [-4, -55], lean: 22, curl: 8, nod: 6, glow: 2, hF: [40, -60], shA: 172, hN: [0, -50], haft: 252, head: [-52, -13], headA: 270, flailBack: true, fn: [19, 0, 0], ff: [-27, 0, 20] });
    A.brace = { loop: true, frames: [f(6, brace), f(6, { ...brace, hip: [-5, -55.6], hF: [39, -60], fl: 1 })] };
    // a planted foot goes back 12.8 px a frame, as the carpet does under a run of 3.2 px a tick
    const RF = [[20, 0, -6], [7.2, 0, 8], [-16, -9, 26], [4, -13, -12]], run = (i) => pose({ hip: [6, [-58, -62, -58, -62][i]], lean: 28, curl: 8, nod: 4, glow: 2, fl: i % 3, hF: [48, -66 + (i & 1) * 2], shA: 170, hN: [-2, -54 - (i & 1) * 2], haft: 286, head: [-78, [-52, -60, -54, -62][i]], flailBack: true, fn: RF[i], ff: RF[(i + 2) % 4], sway: 5, flare: 10 });
    A.charge = { loop: true, frames: [0, 1, 2, 3].map((i) => f(4, run(i))) };
    A.chargeEnd = { loop: false, frames: [
      f(8, pose({ hip: [6, -58], lean: 12, curl: 10, nod: 6, hF: [46, -62], shA: 174, hN: [14, -66], haft: 84, head: [62, -34], fn: [30, 0, -12], ff: [-14, 0, 6], sway: -5, flare: 0 })),
      f(12, pose({ hip: [3, -63], lean: 12, hF: [38, -68], shA: 178, swing: 9, fn: [20, 0, 0], ff: [-12, 0, 0], sway: -2 })), f(8, pose({ swing: -4, sway: 1 }))] };
    // ---- half its life: the fire roars up out of the helm, it tears the shield off its arm and hurls it
    A.roar = { loop: false, extra: { throwAt: 3 }, frames: [
      f(10, pose({ hip: [-2, -63], lean: 20, curl: 16, nod: 20, glow: 2, hF: [28, -56], shA: 176, swing: 4 })),
      f(10, pose({ hip: [-3, -69], lean: -8, curl: -10, nod: -24, glow: 3, fl: 1, hF: [22, -104], shA: 190, swing: -6, sway: -3 })),
      f(8, pose({ hip: [-4, -69], lean: -12, curl: -12, nod: -20, glow: 3, fl: 2, hF: [-16, -128], shA: 214, swing: -3, sway: -4, fn: [13, 0, 0], ff: [-13, 0, 0] })),
      f(5, pose({ hip: [5, -64], lean: 18, curl: 8, nod: -6, glow: 3, shield: false, hF: [54, -92], swing: 8, sway: 5, flare: 6, fn: [22, 0, -4], ff: [-14, 0, 10] })),
      f(10, pose({ hip: [6, -63], lean: 20, curl: 10, nod: 4, glow: 3, fl: 1, shield: false, hF: [48, -66], swing: 3, sway: 2, fn: [22, 0, -4], ff: [-14, 0, 10] })),
      f(12, { ...BASE, hN: [22, -80], haft: 112, two: 14, lean: 9, glow: 2, fl: 2, swing: -3, sway: -1 })] };
  } else {
    // ---- the second slam: the bell wrenched up out of the carpet and round again
    A.rip = { loop: false, frames: [f(5, pose({ hip: [5, -61], lean: 16, curl: 2, hN: [32, -110], haft: 150, head: [70, -124], fn: [28, 0, -4], ff: [-15, 0, 10], sway: -4, smear: via([120, -16], [106, -70], [78, -116]), smearSide: 1, smearW: 9 })), f(5, over)] };
    // ---- the toll: the haft taken up in both hands, the bell hanging down his back, then over and straight down
    const raise = pose({ hip: [-3, -70], lean: -10, curl: -10, nod: -14, hN: [-10, -150], haft: 240, flailBack: true, swing: 0, fn: [16, 0, 0], ff: [-15, 0, 0], sway: -2 });
    A.poundUp = { loop: false, frames: [f(8, pose({ hip: [0, -66], lean: 6, curl: 2, hN: [12, -118], haft: 168, head: [-8, -84], flailBack: true, sway: -1 })), f(8, raise)] };
    A.poundHold = { loop: true, frames: [f(4, raise), f(4, { ...raise, hip: [-3, -70.6], swing: -4, fl: 1 })] };
    A.pound = { loop: false, extra: { active: [0, 1] }, frames: [
      f(3, pose({ hip: [4, -62], lean: 18, curl: 12, nod: 6, hN: [34, -112], haft: 100, head: [84, -92], fn: [24, 0, -4], ff: [-17, 0, 12], sway: 4, flare: 6, smear: via([-24, -130], [-10, -200], [36, -216], [76, -170], [84, -98]), smearSide: -1, smearW: 15 })),
      f(3, pose({ hip: [7, -55], lean: 30, curl: 16, nod: 12, hN: [36, -62], haft: 66, head: [66, -14], headA: 0, fn: [26, 0, -4], ff: [-19, 0, 18], sway: 5, flare: 8, smear: via([84, -96], [74, -60], [67, -26]), smearSide: -1, smearW: 11 })),
      f(8, pose({ hip: [8, -53], lean: 33, curl: 18, nod: 16, hN: [37, -58], haft: 64, head: [66, -14], headA: 0, fn: [26, 0, -4], ff: [-19, 0, 20], sway: 1, flare: 2 })),
      f(10, pose({ hip: [3, -63], lean: 14, hN: [28, -78], haft: 100, head: [60, -40], fn: [19, 0, 0], ff: [-14, 0, 8], sway: -2 })), f(7, pose({ swing: 5 }))] };
  }
  // ---- the knell: its own bell rung under it. The suit shudders, the fire is shaken out of the sight, and it is the
  // kneeling empty armour again until the fire comes back to it
  const KN = (o) => ({ ...BASE, hip: [-2, -40], lean: 16, curl: 10, nod: 24, fn: [16, 0, 0], ff: [-27, 0, 70], hN: [24, -20], haft: 88, head: [96, -13], headA: 90, glow: 0, ...far({ hF: [30, -52], shA: 180 }, { hF: [8, -12] }), ...o });
  A.reel = { loop: false, frames: [
    f(5, pose({ hip: [9, -57], lean: 24, curl: -6, nod: -26, glow: 3, hN: [52, -56], haft: 78, head: [112, -13], headA: 90, fn: [32, 0, -6], ff: [-16, 0, 18], sway: -4, ...far({ hF: [42, -60], shA: 168 }, { two: undefined, hF: [30, -40] }) })),
    f(6, pose({ hip: [6, -60], lean: 12, curl: -12, nod: -32, glow: 3, fl: 1, hN: [42, -60], haft: 82, head: [104, -13], headA: 90, fn: [26, 0, -2], ff: [-14, 0, 10], sway: -6, ...far({ hF: [38, -64], shA: 186 }, { two: undefined, hF: [12, -46] }) }))] };
  const s0 = pose({ hip: [3, -52], lean: 12, curl: 8, nod: 8, glow: 0, hN: [34, -36], haft: 84, head: [98, -13], headA: 90, fn: [18, 0, 0], ff: [-18, 0, 34], sway: -2, ...far({ hF: [34, -56], shA: 178 }, { two: undefined, hF: [16, -28] }) });
  const s1 = KN({ hip: [0, -45], lean: 14, nod: 16, hN: [28, -26], ff: [-24, 0, 56], sway: 1 });
  A.slack = { loop: false, frames: [f(6, s0), f(6, s1), f(8, KN({ nod: 28 }))] };
  A.hollow = { loop: true, frames: [f(10, KN({})), f(10, KN({ nod: 25, hip: [-2, -39.6] }))] };
  A.rise = { loop: false, frames: [f(6, KN({ glow: 2, nod: 12, fl: 1 })), f(6, { ...s1, glow: 3, nod: 2, fl: 2 }), f(7, { ...s0, glow: 3, nod: -8, lean: 8 }), f(7, pose({ hip: [1, -66], lean: 4, nod: -6, glow: 2, hN: [26, -70], haft: 100, head: [72, -40], sway: 2 }))] };
  if (!sh) {
    // ---- the end: the fire gutters and goes out of it, the helm drops off and rolls, and the empty plate comes down in a heap
    const dk = (o) => KN({ hN: [26, -14], head: [66, -13], hF: [10, -12], ...o });
    const fall = { hip: [2, -30], lean: 44, curl: 18, nod: 0, fn: [16, 0, 0], ff: [-27, 0, 80], hN: [48, -8], hF: [34, -8], helm: false };
    A.death = { loop: false, frames: [
      f(8, pose({ hip: [-6, -67], lean: -12, curl: -10, nod: -26, glow: 3, two: undefined, hF: [-22, -84], hN: [16, -64], haft: 60, swing: -6, sway: -5, flare: 3 })),
      f(8, pose({ hip: [-8, -63], lean: 6, curl: 8, nod: 16, glow: 2, fl: 1, two: undefined, hF: [10, -40], hN: [24, -44], haft: 70, head: [58, -13], headA: 60, fn: [8, 0, 0], ff: [-18, 0, 12], sway: 3 })),
      f(10, dk({ glow: 2, hip: [-4, -42], nod: 10, fl: 2 })), f(12, dk({ glow: 1, nod: 20 })), f(10, dk({ nod: 32 })),
      f(8, dk({ nod: 32, helm: false, hip: [-2, -38], lean: 24, curl: 14 })), f(6, dk({ ...fall })),
      ...[0.34, 0.68, 1].map((k) => f(6, dk({ ...fall, crumble: k })))] };
  }
  return A;
}

// ---------------------------------------------------------------- stills: the fire out of the suit, the things it throws and drops
// the soulfire by itself: a flame with the helm's sight still in it. k: the flicker
function soul(k) {
  const F = new Frame(52, 64, 22, 56), H = 42 + [0, 2, -1, 1][k];
  F.part((L) => {
    for (const [dx, h, ph, w0] of [[0, H, 0, 12], [-9, H * 0.56, 2, 6], [9, H * 0.48, 4, 6]]) for (let j = 0; j < h; j++) { const t = j / h, w = t < 0.26 ? lerp(w0 * 0.5, w0, t / 0.26) : w0 * Math.pow(1 - (t - 0.26) / 0.74, 0.8), cx = 22 + dx * (1 - t * 0.3) + Math.sin((j + k * 3 + ph) * 0.36) * t * 3.6;
      for (let x = Math.round(cx - w); x < Math.round(cx + Math.max(w, 1)); x++) { const u = Math.abs((x + 0.5 - cx) / (w || 1)), v = u * 0.8 + t * 0.62 + (dx ? 0.3 : 0), c = v < 0.4 ? SO[5] : v < 0.72 ? SO[4] : v < 1.02 ? SO[3] : SO[2]; if (dx && L.a(x, F.oy - j)) continue; L.px(x, F.oy - j, c); } }
    for (const [x, y] of [[15 + (k & 1), F.oy - H - 3 - k], [27 - (k & 1) * 2, F.oy - H * 0.6 - 4 - (k >> 1) * 2]]) L.rect(x, Math.round(y), 2, 2, SO[3]);   // what comes off it
    L.rect(13, F.oy - 19, 17, 3, SO[0]); L.rect(15, F.oy - 18, 13, 1, SO[1]); L.rect(24, F.oy - 18, 3, 1, SO[5]); L.rect(14, F.oy - 16, 15, 1, SO[2]);   // the sight
  });
  F.finish({ selout: false, color: SO[1] }); return F;
}
// the fire flung at him: a comet, its head forward (x+), breaking up behind
function dart(k) {
  const F = new Frame(60, 28, 44, 14);
  F.part((L) => { for (let i = 0; i < 52; i++) { const t = i / 52, r = t > 0.8 ? 8.4 * Math.sqrt(1 - ((t - 0.8) / 0.2) ** 2) + 0.6 : 8.4 * Math.pow(t / 0.8, 0.7), cy = 14 + Math.sin((i + k * 5) * 0.4) * (1 - t) * 2.6, x = 4 + i;
      for (let y = Math.round(cy - r); y < Math.round(cy + Math.max(r, 1)); y++) { const u = Math.abs((y + 0.5 - cy) / (r || 1)), v = u * 0.8 + (1 - t) * 0.9; if (t < 0.42 && ((x + k * 2) >> 1 & 3) === (y >> 1 & 3)) continue; L.px(x, y, v < 0.42 ? SO[5] : v < 0.78 ? SO[4] : v < 1.1 ? SO[3] : SO[2]); } }
    L.rect(47, 10, 2, 5, SO[0]); L.rect(49, 11, 1, 3, SO[1]); });
  F.finish({ selout: false, color: SO[1] }); return F;
}
// the toll running along the carpet: a low surge of soulfire
function wave(k) {
  const F = new Frame(48, 30, 24, 28);
  F.part((L) => { for (let x = 2; x < 46; x++) { const u = (x - 24) / 21, h = Math.max(0, 1 - u * u) * (15 + k * 2) * (0.72 + 0.28 * Math.sin(x * 0.9 + k * 2.1)) + (x % 5 === k ? 3 : 0);
      for (let j = 0; j < h; j++) { const t = j / (h || 1); L.px(x, F.oy - j, t < 0.3 ? SO[5] : t < 0.55 ? SO[4] : t < 0.82 ? SO[3] : SO[2]); } } });
  despeckle(F.img); F.finish({ selout: false, color: SO[1] }); return F;
}
// the rings of sound off the struck bell
function knell(k) {
  const r = [9, 17, 26][k], F = new Frame(r * 2 + 6, r * 2 + 6, r + 3, r + 3);
  F.part((L) => { for (let i = 0; i < 360; i += 2) { const a = (i * Math.PI) / 180; if (Math.floor(i / (k === 0 ? 60 : k === 1 ? 36 : 24)) & 1) continue; const c = Math.sin(a) < -0.2 ? GD[5] : GD[3]; for (const rr of [r, r - 1]) L.px(Math.round(r + 3 + Math.cos(a) * rr), Math.round(r + 3 + Math.sin(a) * rr), c); } });
  despeckle(F.img); F.finish({ selout: false, color: GD[1] }); return F;
}
// the shield where it came to rest, face up on the carpet, split along its ridge
function shieldDown() {
  const F = new Frame(112, 24, 56, 20), y = F.oy;
  F.part((L) => {
    const rm = sculpt(L, [[4, y - 3], [12, y - 10], [34, y - 13], [84, y - 12], [102, y - 8], [109, y - 3], [104, y], [8, y]], IR, { bevel: 2, base: 0.56, contrast: 0.5, spec: true });
    const fd = sculpt(L, [[14, y - 8], [34, y - 11], [84, y - 10], [99, y - 7], [103, y - 4], [14, y - 4]], WN, { bevel: 2, base: 0.56, contrast: 0.4 });
    sculpt(L, [[40, y - 10], [46, y - 10.6], [58, y - 9], [64, y - 6], [58, y - 5], [44, y - 5]], GD, { bevel: 1.6, base: 0.56, contrast: 0.5, spec: true });
    for (let i = 0; i < 6; i++) L.px(66 + i * 2, y - 11 + i + (i & 1), 0), L.px(67 + i * 2, y - 11 + i + (i & 1), 0), L.px(67 + i * 2, y - 10 + i + (i & 1), VOID);
    rivets(L, [[20, y - 9], [30, y - 12], [50, y - 13], [72, y - 12], [90, y - 10]], IR, rm); void fd;
  });
  rim(F.img); clipRow(F.img, F.oy + 1); F.finish(); return F;
}

export function bake() {
  const atlas = new Atlas(2048), meta = { kinds: { hall: {} } }, preview = [], seen = new Map(); let n = 0;
  const put = (A, suffix = '') => { for (const [name, an] of Object.entries(A)) {
    const m = (meta.kinds.hall[name + suffix] = { frames: [], dur: an.frames.map((q) => q.dur), loop: !!an.loop }), pts = {};
    an.frames.forEach((fr, i) => { const key = JSON.stringify(fr.p); let hit = seen.get(key);
      if (!hit) { const r = drawWarden(fr.p), k = `gw_${n++}`; atlas.add(k, r.img, { ox: r.ox, oy: r.oy }); hit = { key: k, img: r.img, ox: r.ox, oy: r.oy, pts: r.pts }; seen.set(key, hit); }
      m.frames.push(hit.key); preview.push({ img: hit.img, ox: hit.ox, oy: hit.oy, anim: name + suffix, i });
      for (const [pn, q] of Object.entries(hit.pts)) (pts[pn] || (pts[pn] = new Array(an.frames.length).fill(0)))[i] = [Math.round(q[0]), Math.round(q[1])]; });
    m.pt = pts; if (an.extra) Object.assign(m, an.extra); } };
  put(anims(true)); put(anims(false), '2');
  const B = { atlas, meta, preview };
  for (let k = 0; k < 4; k++) { const F = soul(k); addStill(B, 'soul_' + k, F.img, F.ox, F.oy, 'soul'); }
  for (let k = 0; k < 2; k++) { const F = dart(k); addStill(B, 'dart_' + k, F.img, F.ox, F.oy, 'dart'); }
  for (let k = 0; k < 3; k++) { const F = wave(k); addStill(B, 'wave_' + k, F.img, F.ox, F.oy, 'wave'); }
  for (let k = 0; k < 3; k++) { const F = knell(k); addStill(B, 'knell_' + k, F.img, F.ox, F.oy, 'knell'); }
  { const F = shieldDown(); addStill(B, 'shield_down', F.img, F.ox, F.oy); }
  // the shield alone, upright on its grip (the game lays it over him, white, the moment a blow rings off it)
  { const F = new Frame(60, 120, 30, 60); F.part((L) => shield(L, F.P([0, 0]), 180, { far: true })); rim(F.img); F.finish(); addStill(B, 'shield', F.img, F.ox, F.oy); }
  // the shield thrown, turning end over end; the helm, rolling
  angled(B, 'shieldfly', 8, 116, (L, a, c) => shield(L, c, a + 90), { selout: true });
  angled(B, 'helm', 8, 64, (L, a, c) => helm(L, add(c, dir(a + 90), -15), a + 90, { glow: 0 }), { selout: true });
  return B;
}

if (process.argv[1] && process.argv[1].endsWith('hall.mjs')) {
  const out = process.env.OUT || '/tmp/out/', { preview } = bake(), only = process.argv[2];
  const fr = preview.filter((p) => !only || new RegExp(only).test(p.anim));
  contact(fr, { cols: +(process.env.COLS || 6), cell: [300, 290], origin: [130, 262], title: 'THE GATEWARDEN' }).save(out + 'boss_hall' + (only ? '_' + only.replace(/\W/g, '') : '') + '.png', +(process.argv[3] || 2));
  console.log(fr.length, 'frames');
  if (AUDIT) console.log('audit:', AUDIT.n, 'px;', AUDIT.off, 'off the ramps', [...AUDIT.offs].join(' '), ';', AUDIT.soft, 'soft;', AUDIT.orphan, 'orphans');
}
