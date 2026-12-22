// The Candle Page (the Household), painted anew. A page still, at sixty: he was told to hold the light as a lad and has
// held it ever since. A lean man, hollow in the cheek, grey stubble gone to a thin beard, one eye half shut against the
// smoke: an oxblood coat with gold fur at the hem and the cuffs, a great gold fur collar, his hood up and capped with
// the wax of all the nights it has dripped on him, the house's silver badge on its brow. In both hands he holds a
// three-branched candelabrum nearly as tall as he is: its weight sways him wherever it goes. Its three flames are painted
// (laid in after the outline, so they glow), bend with every move, and the game's own sparks rise from their tips.
import { clip, joint, sculpt, angOf, ikp, add, mix, dir, grid, Img, R, INK, PAL } from '../_kit.mjs';
import { ribbon, band } from '../../../rig.mjs';

const K = { w: 7, h: 52 };
const { FOES_GARRISON: G, FOES_DEAD: DEAD, ENV, ARMS, PHOBOS: PH, HERO } = PAL;
const RED = G.ember, GOLD = ENV.gold, BRASS = G.brass.slice(1), SKIN = DEAD.skin.slice(1), WAX = ARMS.ivory, SILVER = ARMS.silver, HIDE = PH.leather, GREY = ARMS.ray, FIRE = ENV.flame;
const dk = (Rp, n = 1) => Rp.map((_, i) => Rp[Math.max(0, i - n)]);
const RED_F = dk(RED), GOLD_F = dk(GOLD), SKIN_F = dk(SKIN), HIDE_F = dk(HIDE);
const T = (v, j) => v[j];
const tube = (L, pts, w, Rp, i = 3, o = {}) => ribbon(L, pts, Array.isArray(w) ? w : pts.map(() => w), band(Rp, i, { hi: 0.3, lo: 0.3 }), o);

// ---------------------------------------------------------------- his head in its hood, by hand, at each tilt it is seen at
const HP = { k: INK, 1: RED[1], 2: RED[2], 3: RED[3], 4: RED[4], 5: RED[5], a: SKIN[0], b: SKIN[1], c: SKIN[2], d: SKIN[3], e: SKIN[4], g: GREY[1], G: GREY[2], H: GREY[3], E: INK, w: WAX[4], v: WAX[1], V: WAX[2], X: WAX[4], s: SILVER[2], S: SILVER[3], W: SILVER[4], r: RED[4], m: SKIN[0] };
const HEADS = {
  // one eye bright under the black of the brim; he blinks; blowing, his lips pushed out. Three runs of wax down the hood, each dim, with a lit bead at its end
  level: { g: grid(`
...2V32W.......
..22V32sWs.....
.222V22sSrSs...
.222VX22SrS....
V2222X322Sk....
V22222221akkk..
V22222221awwkd.
V22222221aabdee
VX2222221babc.e
.X222222.cagGHH
.X222222.bGkkG.
....2222.agGHG.
...........gHg.`, HP), piv: [6, 11], tilt: 0 },
  blink: { g: grid(`
...2V32W.......
..22V32sWs.....
.222V22sSrSs...
.222VX22SrS....
V2222X322Sk....
V22222221abbb..
V22222221akkad.
V22222221aabdee
VX2222221babc.e
.X222222.cagGHH
.X222222.bGkkG.
....2222.agGHG.
...........gHg.`, HP), piv: [6, 11], tilt: 0 },
  blow: { g: grid(`
...2V32W........
..22V32sWs......
.222V22sSrSs....
.222VX22SrS.....
V2222X322Sk.....
V22222221akkk...
V22222221awwkd..
V22222221aabdee.
VX2222221babc.e.
.X222222.cdGGHcc
.X222222.bGHcmkm
....2222.agGGHcc
...........gHg..`, HP), piv: [6, 11], tilt: 0 },
  // the same hood tipped a little back, to see that it still burns
  tip: { g: grid(`
.......W.........
...V332sWs.......
..2V333sSrS......
.222V22sSrs......
.222VX222Sk......
.V222X321akkkk...
V2222222V1awwkdee
V222222VX1babc.e.
VX222222X1abcGHH.
.X222222.cagGkG..
.X222222.bGkkHG..
...222222.aaggHg.
......222....gH..`, HP), piv: [7, 12], tilt: 12 },
  // looking up at it; his cheeks blown out round as apples; crying out
  up: { g: grid(`
....V22sWs......
..23V32WrSS.....
..22V22SrS......
.222VX222Skkkd..
.V222X321awwkdee
.V22222V1aaabde.
V22222221babcGH.
V22222221caGGkG.
VX2222X2.bGGkHG.
.X22222222.gGHg.
.X.2222222..gH..
....22222.......`, HP), piv: [8, 11], tilt: 20 },
  full: { g: grid(`
....V22sWs.......
..23V32WrSS......
..22V22SrS.......
.222VX222Skkkd...
.V222X321awwkdee.
.V22222V1aaabbde.
V22222221cddeedmm
V22222221cdeeeedm
VX2222X2.cdeeedGm
.X22222222bccdGG.
.X.2222222.bgGHg.
....22222...gHg..`, HP), piv: [8, 11], tilt: 20 },
  cry: { g: grid(`
....V22sWs......
..23V32WrSS.....
..22V22SrS......
.222VX222Skkkd..
.V222X321awwkdee
.V22222V1aaabde.
V22222221aGGHH..
V22222221akkkm..
VX2222X2.bkkkkG.
.X22222222bGkkGG
.X.2222222.gGHGg
....22222...gHg.`, HP), piv: [8, 11], tilt: 20 },
  // bowed under the weight of it, and going down on his face with it; the floor
  down: { g: grid(`
....22V33.......
...222V322......
..2222V22sW.....
.V2222VXsSrSs...
.V22222XsSrSs...
.V222222V2SS....
V2222222V1akkk..
VX22222VX1awwkd.
.X22222X1aaabcd.
.X2222221abacdd.
...22222.caccdee
....222.bGGGHe.e
........aGkkkH..
........gGGHG...
.........gHg....`, HP), piv: [5, 11], tilt: -20 },
  fall: { g: grid(`
...22222.......
..V2222V33.....
.V2222V2333....
.V222VX2233W...
.VX22X2222sWs..
2X22222222sSrSs
.22222V222SrrSS
.2222V2112SSS..
.222VX211kkkS..
..222X21akkk...
...222.abwwk...
.....cbacwk....
....aGGaccdd...
....gGkGcdee...
....gGkkHGe....
.....gGHGg.....
......gH.......`, HP), piv: [3, 10], tilt: -52 },
  floor: { g: grid(`
.XXVVVVV......
..22222222....
..2222222233..
.222XXVVVVV33.
.2222222222333
.2XXVV2222sW33
.22222222sSSs.
.111111.WSrrWS
.abcabbaaSrSS.
gGabawwkkSSS..
GGkgacckk.S...
HHkGccdk......
gGGHcde.......
..gHdee.......`, HP), piv: [2, 7], tilt: -90 },
};
// one outline and no second dark line inside it: the hood's dark side gives way at the edge of the head
for (const { g } of Object.values(HEADS)) { const q = Img.from(g), up = new Map([[HP[1], HP[2]], [HP.b, HP.c]]); for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const z = q.get(x, y); if (up.has(z) && (!q.a(x - 1, y) || !q.a(x + 1, y) || !q.a(x, y - 1) || !q.a(x, y + 1))) g.px(x, y, up.get(z)); } }

// ---------------------------------------------------------------- the candelabrum: a domed foot, a stem with round knops, two scrolled arms, three drip pans and candles
// c.wicks: where the three flames stand (world); c.cTop, c.cHand: the length of it, for the blow
const ARMS_AT = [[-10, 31, 7], [0, 34, 9], [10, 31, 7]];
function knop(L, J, s, r) { const q = J.at(s, 0).map(R); L.ellipse(q[0] + 0.5, q[1] + 0.5, r, r, (x, y) => (x - q[0] - (y - q[1]) > r * 0.5 ? BRASS[4] : x - q[0] - (y - q[1]) < -r * 0.7 ? BRASS[2] : BRASS[3])); if (r > 2) L.px(q[0] + 1, q[1] - 1, BRASS[5]); }
// s0, fs: how far up the stem his hand has it, and how much of what is behind the hand is seen, when it points away from us
function candelabrum(L, c, Pt, ang, s0 = 0, fs = 1) {
  const J = joint(c.P(Pt), ang, 2), Z = (s) => (s < s0 ? s0 - (s0 - s) * fs : s), z = Z(-8) + 8; c.wicks = [];
  tube(L, [J.at(z - 7, 0), J.at(33, 0)], 2.4, BRASS, 3);
  sculpt(L, J.pts([[-10, -5.4], [-8.4, -5], [-6.6, -2], [-5, -1.2], [-5, 1.2], [-6.6, 2], [-8.4, 5], [-10, 5.4]].map(([a, b]) => [a + z, b])), BRASS, { bevel: 1.2, base: 0.66, contrast: 0.6 });
  if (fs === 1 || s0 < 15) knop(L, J, 15.4, 2.4); knop(L, J, 24, 3);
  for (const s of [-1, 1]) tube(L, [J.at(24, 0), J.at(22, s * 3.6), J.at(22.4, s * 7), J.at(25, s * 9.6), J.at(30, s * 10)], 2.1, BRASS, 3);
  for (const [t, s, h] of ARMS_AT) {
    sculpt(L, J.pts([[s + 1, t - 3.6], [s + 1, t + 3.6], [s - 0.6, t + 3], [s - 1.8, t + 1], [s - 1.8, t - 1], [s - 0.6, t - 3]]), BRASS, { bevel: 1, base: 0.7, contrast: 0.6 });
    const m = sculpt(L, J.pts([[s + 1, t - 2], [s + 1, t + 2], [s + 1 + h, t + 2], [s + 1 + h, t - 2]]), WAX, { bevel: 1.2, base: 0.76, contrast: 0.7 });
    for (const [u, n] of [[-1.5, 3], [0.9, 5]]) for (let i = 0; i < n; i++) { const q = J.at(s + h - i, t + u).map(R); if (m.a(q[0], q[1])) L.px(q[0], q[1], i === n - 1 ? WAX[4] : WAX[2]); }   // the runs down its sides
    const dr = J.at(s, t - 2.5 * (t < 0 ? 1 : -1)).map(R); L.rect(dr[0], dr[1], 1, 3, WAX[3]);   // a drop frozen over the lip of the pan
    c.wicks.push(c.W(J.at(s + 2 + h, t)));
  }
  c.cHand = c.W(J.at(12, 0)); c.cTop = c.W(J.at(43, 0)); c.cJ = J;
}
// a flame: a teardrop burning white to straw to orange, straight up whatever it stands on; lean bends its tip away from the way it is carried
const FL = [['..2..', '..3..', '.232.', '.343.', '23432', '24542', '23542', '.242.'], ['...2.', '..23.', '..33.', '.2343', '23442', '24542', '23542', '.242.'], ['..2..', '.232.', '.343.', '23432', '24542', '24542', '.242.'], ['.2...', '.32..', '.33..', '3432.', '24432', '24542', '24532', '.242.']];
function flame(im, q, v, lean = 0, behind = false) {
  const g = FL[((v % 4) + 4) % 4], n = g.length; g.forEach((row, i) => { const up = n - 1 - i, sh = R(lean * (up / n) ** 1.3); for (let x = 0; x < 5; x++) { const z = row[x]; if (z === '.') continue; const X = R(q[0]) + x - 2 + sh, Y = R(q[1]) - up; if (!behind || !im.a(X, Y) || im.get(X, Y) === INK) im.px(X, Y, FIRE[+z]); } });
}

// ---------------------------------------------------------------- his hands, his arms, his legs
const fist = (L, J, Rp) => { sculpt(L, J.pts([[-1.6, -2], [1.2, -2.4], [3.2, -1.8], [3.4, 1.4], [1.8, 2.2], [-1.6, 1.8]]), Rp, { bevel: 1, base: 0.72, contrast: 0.4 }); for (const t of [-0.8, 0.9]) { const a = J.at(1.2, t).map(R), b = J.at(2.8, t).map(R); L.line(a[0], a[1], b[0], b[1], Rp[1]); } };
function arm(st, L, S, Tg, o) {
  const { P } = st, el = ikp(S, Tg, 9.8, 9.4, o.bend).mid, Ct = o.coat;
  if (!o.hand) st.limb(L, S, el, 3.2, 2.6, Ct, { belly: 0.1, bevel: 1.8, base: 0.6, contrast: 0.6 }); if (!o.hand) st.limb(L, el, mix(el, Tg, 0.74), 2.6, 2.3, Ct, { belly: 0.1, bevel: 1.6, base: 0.6, contrast: 0.6 });
  const J = joint(P(Tg), angOf(P(el), P(Tg)), 5); fist(L, J, o.skin);
  sculpt(L, J.pts([[-4.6, -3], [-3, -3.4], [-1.4, -3], [-1.4, 3], [-3, 3.4], [-4.6, 3]]), o.fur, { bevel: 1.4, base: 0.62, contrast: 0.6 });   // the fur at the cuff
  return J;
}
function boot(L, q, up, Rp, turn = 0) {
  const c = Math.cos((turn * Math.PI) / 180), s = Math.sin((turn * Math.PI) / 180), V = (x, y) => [q[0] + x * c + y * s, q[1] - x * s + y * c];
  sculpt(L, [V(-1.7, -4), V(1.4, -4), V(2.2, 0.8 - up * 0.2), V(5.4, 1.6), V(6.4, 2.8), V(6.4, 4), V(-2.4, 4)], Rp, { bevel: 1.4, base: 0.56, contrast: 0.7 });
}
// his breeches to the knee, and a tall boot with a gold welt at its top
function leg(st, L, h, fx, up, Rp, B, turn) {
  const A = [fx, -4 - up], Kn = ikp(h, A, 15.5, 15.3, -1).mid, t = mix(Kn, A, 0.3), J = joint(st.P(t), angOf(st.P(Kn), st.P(A)), 2);
  st.limb(L, h, Kn, 3, 2, Rp, { bevel: 1.8, base: 0.46 }); st.limb(L, Kn, mix(Kn, A, 0.5), 2, 1.7, Rp, { bevel: 1.4, base: 0.46 });
  st.limb(L, t, A, 1.6, 1.4, B, { bevel: 1.4, base: 0.56 }); boot(L, st.P(A), up, B, turn); const a = J.at(0, -2).map(R), b = J.at(0, 2).map(R); L.line(a[0], a[1], b[0], b[1], GOLD[B === HIDE ? 3 : 2]);
}

// ---------------------------------------------------------------- the coat, and the great collar over it
const cr = (a, b, c, d, t) => 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);
function coat(L, c) {
  const { JT, P, p, wT } = c, sw = p.swing || 0, m = sculpt(L, JT.pts([[-1, -3.7], [4, -3.3], [9, -4], [14, -4.8], [16.8, -3.2], [17.6, 0], [16, 3.2], [12, 4.4], [6, 3.6], [-1, 3.9]]), RED, { bevel: 2.6, base: 0.56, contrast: 0.5 });
  const wB = wT(2.6, -3.7), wF = wT(2.6, 3.8), dn = dir(p.skirt || 0), ac = [dn[1], -dn[0]], B0 = p.hem ? p.hem[0] : add(add(wB, dn, 9.2), ac, -1.4 - sw), B1 = p.hem ? p.hem[1] : add(add(wF, dn, 8.8), ac, 1 - sw * 0.6);
  const secs = [[wB, wF], [add(mix(wB, B0, 0.5), ac, -0.8), add(mix(wF, B1, 0.5), ac, 0.6)], [B0, B1]], V = (v, k) => { const y = Math.min(2 - 1e-6, v * 2), r = Math.floor(y), t = y - r, Gt = (i) => secs[Math.min(2, Math.max(0, i))][k]; return [0, 1].map((q) => cr(Gt(r - 1)[q], Gt(r)[q], Gt(r + 1)[q], Gt(r + 2)[q], t)); };
  for (let j = 0; j <= 80; j++) { const v = j / 80, a = V(v, 0), b = V(v, 1); for (let i = 0; i <= 80; i++) {
    const u = i / 80, w = (u * 3 + 0.1) % 1, f = Math.floor(u * 3 + 0.1), tuft = 0.9 + 0.1 * Math.abs(((u * 5) % 1) * 2 - 1); if (v > tuft) continue;
    const t = Math.max(1, Math.min(4, [2, 2, 3, 3][f] + (w > 0.55 ? 1 : 0) - (w < 0.2 && v > 0.3 ? 1 : 0) - (v < 0.14 ? 1 : 0)));
    const z = v > 0.72 ? GOLD[v > tuft - 0.07 ? 2 : Math.max(2, Math.min(4, t + (((u * 10) | 0) & 1)))] : RED[t]; const q = P(add(mix(a, b, u), [0, 1.2 * 4 * u * (1 - u) * v])); L.px(Math.floor(q[0] + 0.5), Math.floor(q[1] + 0.5), z); } }
  for (const s of [6, 9]) { const q = JT.at(s, 2.6).map(R); if (m.a(q[0], q[1])) { L.px(q[0], q[1], GOLD[4]); L.px(q[0], q[1] + 1, GOLD[2]); } }   // its buttons
  const b0 = JT.at(2.8, -3.6).map(R), b1 = JT.at(2.8, 3.8).map(R); L.line(b0[0], b0[1], b1[0], b1[1], HIDE[2]); const c0 = JT.at(3.8, -3.4).map(R), c1 = JT.at(3.8, 3.6).map(R); L.line(c0[0], c0[1], c1[0], c1[1], HIDE[3]); const bk = JT.at(3.6, 2.4).map(R); L.rect(bk[0], bk[1], 2, 2, GOLD[4]);   // his belt
}
// gold fur: a great crescent of it over his shoulders, swept up at the back; tufts in three rows, their points loose
function collar(L, c) {
  const { JT, p } = c, n = 7, at = (u, v) => { const a = u * Math.PI, top = [16.4 - Math.sin(a) * 2.2 + (u < 0.2 ? (0.2 - u) * 12 : 0), -9.6 + u * 17], bot = [14.2 - Math.sin(a) * 7.6 + (u < 0.2 ? (0.2 - u) * 8 : 0), -11.4 + u * 20.4]; return JT.at(top[0] + (bot[0] - top[0]) * v, top[1] + (bot[1] - top[1]) * v); };
  const put = (u, v, t) => { const q = at(u, v); L.px(Math.floor(q[0] + 0.5), Math.floor(q[1] + 0.5), GOLD[Math.max(1, Math.min(5, t))]); };
  for (let j = 0; j <= 40; j++) for (let i = 0; i <= 110; i++) put(i / 110, (j / 40) * 0.66, 2);
  for (let k = 2; k >= 0; k--) for (let m = -1; m <= n; m++) {   // each tuft: broad at its root, a point at its tip, lit down its forward side
    const u0 = (m + (k & 1) * 0.5 + 0.5 + (p.ruff || 0) * 0.3) / n, v0 = k * 0.27, h = 0.46; if (u0 < 0.01 || u0 > 0.99) continue;
    for (let y = 0; y <= 16; y++) for (let x = -9; x <= 9; x++) { const a = y / 16, w = (0.62 / n) * (1 - a ** 1.6), u = u0 + (x / 9) * w - a * 0.03, v = v0 + a * h; if (u < 0 || u > 1 || w <= 0) continue; put(u, v, [5, 4, 4][k] - (x < -3 ? 1 : 0) - (a > 0.7 ? 1 : 0) - (u0 < 0.12 ? 1 : 0)); }
  }
}

const LONG = 1.09;   // the length of his body: a man as tall as Straker, and leaner
function figure(st, f, p) {
  const { P } = st, W = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy], J0 = joint(P(p.hip), 180 - p.lean, 2), JT = { at: (s, t) => J0.at(s * LONG, t), pts: (a) => J0.pts(a.map(([s, t]) => [s * LONG, t])) }, wT = (s, t) => W(JT.at(s, t)), h = HEADS[p.hd], tw = p.turn || 0;
  const SN = wT(14.2, -1.4 + tw), SF = wT(14.6, 2 - tw), N = p.headAt || add(wT(17.8, 0.8), p.nod || [0, 0]), c = { st, f, p, P, W, JT, wT, SN, SF, N };
  const TN = p.nearW || add(SN, p.near), g = p.grip ?? 7, TF = p.farW || add(TN, dir(p.ca), g); c.TN = TN; c.TF = TF;
  const far = (o) => st.part((L) => { c.JF = arm(st, L, SF, TF, { coat: RED_F, fur: GOLD_F, skin: SKIN_F, bend: p.bendF ?? 1 }); }, o), near = (hand) => st.part((L) => { c.JN = arm(st, L, SN, TN, { coat: RED, fur: GOLD, skin: SKIN, bend: p.bendN ?? 1, hand }); }, { sep: RED[0] });
  const light = () => st.part((L) => { candelabrum(L, c, add(TN, dir(p.ca), -(p.s0 || 0)), p.ca, p.s0, p.fs || 1); }, { sep: RED[0] }), fur = () => st.part((L) => collar(L, c), { sep: RED[0] });
  if (!p.throws) far();
  st.part((L) => leg(st, L, add(p.hip, [1.4, 0]), p.feet[2], p.feet[3], RED_F, HIDE_F, p.turnF)); st.part((L) => leg(st, L, add(p.hip, [-1, 0]), p.feet[0], p.feet[1], RED, HIDE, p.turnN), { sep: RED[0] });
  st.part((L) => coat(L, c), { sep: RED[0] });
  if (p.fs) { fur(); near(); light(); near(true); } else { light(); if (p.throws) far({ sep: RED[0] }); if (!p.over) near(); fur(); }   // (across his body the stem is seen whole, his hand closed over it; throwing, his arm goes over the candles)
  st.part((L) => st.stamp(L, h.g, h.piv, N), { sep: RED[0] });
  if (p.over && !p.fs) near();   // the shaft over his shoulder: his hands on it under his chin
  return c;
}

// ---------------------------------------------------------------- fire: the tongues he blows off the wicks, the smoke of a candle just out
// a tongue: rooted at a wick, blown out along `a` (rig degrees) for n px, pale at the root and torn thin at its end
function tongue(im, q, a, n, v) {
  const u = dir(a), m = [-u[1], u[0]], w = (t) => (t < 0.12 ? 1.4 + t * 14 : 3.2 * (1 - (t - 0.12) / 0.88) ** 0.75), bend = (t) => Math.sin(t * 4.2 + v * 1.9) * 2.2 * t - 3 * t * t;
  for (const [k, z, e] of [[1, 1, 1], [0.78, 2, 0.94], [0.56, 3, 0.8], [0.4, 4, 0.56], [0.24, 5, 0.3]]) for (let i = 0; i <= n * 2 * e; i++) { const t = i / (n * 2), h = w(t / e) * k; for (let y = -h; y <= h; y += 0.5) im.px(R(q[0] + u[0] * t * n + m[0] * (y + bend(t))), R(q[1] + u[1] * t * n + m[1] * (y + bend(t))), FIRE[z]); }
}
const SMOKE = [WAX[1], WAX[2]];
function smoke(im, q, v, n = 9) { for (let i = 0; i < n; i++) { const x = R(q[0] + Math.sin(i * 0.7 + v * 1.7) * (0.4 + i * 0.22)), y = R(q[1]) - 1 - i; if (i % 5 === 4 && i > 5) continue; im.px(x, y, SMOKE[i < 4 ? 1 : 0]); if (i > 3) im.px(x + 1, y, SMOKE[0]); } im.px(R(q[0]), R(q[1]), FIRE[1]); }

// ---------------------------------------------------------------- his moves
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 3, 4, 2], STRIDE = 3, REACH = 26;
const walkFeet = (j, near = 0, far = -2) => { const q = (j + 4) % 8; return [near + STRIDE * STEP[j], LIFT[j], far + STRIDE * STEP[q], LIFT[q]]; };
const D_ = { swing: [4, 4, 5, 10, 4, 3, 5, 5, 7, 5, 3], flick: [3, 4, 4, 5, 3, 4, 4, 5, 5], flare: [4, 5, 5, 5, 4, 3, 6, 4, 4, 6], hurt: [3, 6, 6], death: [4, 4, 4, 7, 4, 3, 3, 4, 5, 13] };
// s0: how far up the stem his near hand has it (he slides his grip up to swing it); grip: how far above that the other
const base = () => ({ hip: [-2, -30], lean: -4, near: [16, 9], s0: 0, ca: 174, grip: 9, bendN: 1, bendF: 1, feet: [4, 0, -5, 0], hd: 'level', nod: [0, 0], swing: 0 });
// (the poses are keyed for a hip 30 px off the floor: his legs are longer than that by four)
function poseOf(name, j) { const p = keyOf(name, j), y = p.hip[1]; p.hip = [p.hip[0], y - Math.max(0, Math.min(4, (-y - 7) * 0.3))]; return p; }
function keyOf(name, j) {
  const p = base(), k = (v) => T(v, j);
  if (name === 'idle') {   // it is heavy: it creeps forward and down in his arms, he hauls it up again, and looks to see that it still burns
    p.ca = k([174, 172, 170, 168, 170, 178, 180, 176]); p.lean = k([-4, -3, -2, -1, -4, -8, -7, -5]); p.hip = [-2 + k([0, 0, 1, 1, 0, -1, -1, 0]), -30 + k([0, 0, 1, 1, 0, 0, 0, 0])]; p.near = k([[15, 9], [15, 9], [15, 10], [15, 10], [15, 9], [15, 7], [15, 7], [15, 8]]); p.hd = k(['level', 'blink', 'level', 'level', 'level', 'tip', 'tip', 'level']); p.nod = k([[0, 0], [0, 0], [0, 1], [1, 1], [0, 0], [-2, 0], [-2, 0], [0, 0]]); p.ruff = k([0, 0, 1, 1, 0, -1, -1, 0]) * 0.2;
  } else if (name === 'walk') {   // it takes him with it: it swings over, he staggers after it, and leans back against it
    const sw = k([-6, -8, -5, 0, 4, 5, 3, -1]); p.ca = 175 + sw; p.lean = -2 + k([-1, 2, 5, 5, 2, -2, -4, -4]); p.hip = [-2 + k([1.4, 1.6, 1, 0, -1.2, -1.4, -1, 0]), -30 + k([2, 1, 0, 0, 2, 1, 0, 0])]; p.feet = walkFeet(j); p.near = [15, 9 + k([1, 1, 0, 0, -1, -1, 0, 0])]; p.turn = k([-1, -0.6, 0, 0.6, 1, 0.6, 0, -0.6]); p.hd = k(['level', 'level', 'level', 'level', 'level', 'tip', 'level', 'level']); p.nod = k([[1, 1], [1, 0], [0, 0], [0, 0], [-1, 1], [-2, 0], [-1, 0], [0, 0]]); p.ruff = sw * 0.03;
  } else if (name === 'back') {   // he backs away with the light held out between them
    const i = (8 - j) % 8, sw = k([3, 4, 2, 0, -3, -4, -2, 0]); p.ca = 162 + sw; p.lean = -6 + k([1, 2, 0, -1, 1, 2, 0, -1]); p.hip = [-2 + k([-1, -1, 0, 1, 1, 1, 0, -1]), -30 + k([2, 1, 0, 0, 2, 1, 0, 0])]; p.feet = walkFeet(i); p.near = [15, 8]; p.hd = k(['level', 'level', 'blink', 'level', 'level', 'level', 'tip', 'level']); p.nod = [-1, k([1, 0, 0, 0, 1, 0, 0, 0])];
  } else if (name === 'swing') {   // the candelabrum heaved back over his shoulder till it all but takes him over backward (held), then his grip runs up the stem and it comes over and down close in front of him
    p.ca = k([186, 208, 226, 233, 236, 128, 74, 62, 60, 112, 162]); p.s0 = k([1, 2, 2, 2, 2, 18, 20, 20, 19, 11, 2]); p.grip = k([9, 9, 9, 9, 9, -8, -9, -9, -9, 9, 9]); p.over = j >= 1 && j <= 8; p.fs = k([0, 0, 0, 0, 0, 0.7, 0.45, 0.42, 0.45, 0.7, 0]); p.near = k([[14, 6], [14, 3], [13, 3], [13, 4], [13, 4], [13, -5], [10, 8], [9, 11], [9, 11], [11, 9], [15, 9]]); p.lean = k([-8, -12, -15, -17, -19, 4, 18, 23, 22, 9, -1]);
    p.hip = k([[-2, -30], [-3, -30], [-4, -29], [-4, -29], [-5, -29], [-3, -30], [-4, -27], [-4, -25], [-4, -26], [-2, -29], [-2, -30]]); p.feet = k([[4, 0, -5, 0], [4, 0, -6, 0], [6, 3, -6, 0], [7, 5, -6, 0], [7, 5, -6, 0], [8, 3, -7, 0], [9, 0, -7, 0], [9, 0, -7, 0], [9, 0, -7, 0], [7, 2, -6, 0], [4, 0, -5, 0]]);
    p.hd = k(['level', 'up', 'up', 'up', 'up', 'level', 'down', 'down', 'down', 'level', 'level']); p.bendN = k([1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]); p.bendF = p.bendN;
  } else if (name === 'flick') {   // he stands it on the floor, takes the middle flame off its wick in his bare fingers and holds it back behind him (held); and throws it
    p.ca = k([174, 172, 171, 171, 171, 171, 171, 172, 174]); p.s0 = k([13, 24, 24, 24, 24, 24, 20, 10, 1]); p.nearW = k([[14, -37], [16, -34], [17, -34], [17, -34], [17, -34], [17, -34], [16, -36], 0, 0]) || undefined; p.farW = k([[14, -67], [-9, -67], [-18, -57], [-19, -56], [25, -61], [30, -52], [22, -44], 0, 0]) || undefined; p.held = j >= 1 && j <= 3 ? 1 : 0; p.bare = j >= 1 && j <= 7; p.bud = j === 8 ? [1] : 0; p.throws = j === 4 || j === 5; p.turn = k([0, 2, 4, 4, -1, -1, 0, 0, 0]);
    p.lean = k([4, -3, -7, -9, 22, 26, 12, 2, -3]); p.hip = k([[0, -30], [-1, -29], [-2, -28], [-2, -28], [5, -30], [5, -29], [2, -29], [-1, -30], [-2, -30]]); p.feet = k([[4, 0, -5, 0], [4, 0, -6, 0], [6, 0, -7, 0], [6, 0, -7, 0], [12, 0, -7, 2], [12, 0, -7, 2], [8, 2, -6, 0], [4, 0, -5, 0], [4, 0, -5, 0]]);
    p.hd = k(['up', 'up', 'level', 'level', 'level', 'level', 'level', 'level', 'level']); p.bendF = j >= 1 && j <= 3 ? -1 : 1;
  } else if (name === 'flare') {   // crowded: he hugs it in under his chin and breathes till his cheeks are round as apples, the flames sucked in toward his mouth (held); and blows all three off their wicks
    p.ca = k([170, 163, 158, 157, 156, 120, 115, 118, 138, 164]); p.s0 = k([2, 5, 8, 8, 8, 18, 18, 18, 10, 2]); p.grip = k([9, 9, 9, 9, 9, -8, -8, -8, 9, 9]); p.over = j >= 5 && j <= 7; p.fs = k([0, 0, 0, 0, 0, 0.42, 0.42, 0.45, 0, 0]); p.near = k([[14, 8], [12, 7], [11, 6], [11, 6], [11, 5], [10, 12], [9, 13], [10, 13], [12, 11], [15, 9]]); p.lean = k([-6, -12, -16, -18, -20, 10, 14, 12, 5, -2]); p.hip = k([[-2, -30], [-3, -28], [-4, -27], [-4, -27], [-4, -26], [-1, -28], [-1, -27], [-1, -28], [-1, -30], [-2, -30]]); p.feet = k([[4, 0, -5, 0], [4, 0, -6, 0], [5, 0, -7, 0], [5, 0, -7, 0], [5, 2, -7, 0], [9, 0, -7, 0], [9, 0, -7, 0], [9, 0, -7, 0], [6, 0, -6, 0], [4, 0, -5, 0]]);
    p.hd = k(['level', 'up', 'full', 'full', 'full', 'blow', 'blow', 'blow', 'level', 'level']); p.suck = k([0, -2, -4, -5, -5, 0, 0, 0, 0, 0]); p.fire = k([0, 0, 0, 0, 0, 16, 28, 0, 0, 0]); p.out = j >= 5 && j <= 8; p.smoke = j >= 7 && j <= 8; p.bud = j === 9 ? [0, 1, 2] : 0;
  } else if (name === 'hurt') { p.hip = k([[-4, -30], [-6, -29], [-4, -30]]); p.lean = k([-18, -23, -10]); p.ca = k([190, 200, 184]); p.near = k([[14, 4], [13, 0], [15, 7]]); p.feet = k([[5, 4, -5, 0], [8, 7, -7, 0], [4, 0, -6, 0]]); p.hd = k(['cry', 'cry', 'up']); p.nod = k([[-1, 0], [-2, 1], [-1, 0]]); }
  else if (name === 'death') {   // down on his knees with the light still held up; the flames go out, and he goes forward over it, asleep at his post
    p.hip = k([[-4, -29], [-3, -23], [-2, -16], [-2, -15], [-1, -15], [1, -11], [2, -5.6], [2, -6.4], [2, -5.6], [2, -5.6]]); p.lean = k([-15, -6, 0, 7, 30, 60, 88, 84, 88, 88]);
    p.feet = k([[4, 1, -5, 0], [-4, 0, -9, 0], [-16, 0, -19, 0], [-16, 0, -19, 0], [-17, 0, -20, 0], [-22, 0, -25, 0], [-27, 0, -29, 0], [-27, 0, -29, 0], [-27, 0, -29, 0], [-27, 0, -29, 0]]); p.turnN = k([0, -30, -66, -68, -68, -70, -72, -72, -72, -72]); p.turnF = k([0, -40, -68, -70, -70, -72, -72, -72, -72, -72]);
    p.near = k([[14, 5], [15, 6], [15, 7], [14, 9], [13, 10], [12, 6], [11, 1], [11, 2], [11, 1], [11, 1]]); p.s0 = k([0, 2, 6, 8, 11, 14, 16, 16, 16, 16]); p.ca = k([184, 181, 177, 170, 146, 122, 107, 113, 109, 109]); p.skirt = k([0, 0, 0, 0, -24, -54, -82, -76, -82, -82]); p.hd = k(['cry', 'level', 'down', 'blink', 'down', 'fall', 'floor', 'floor', 'floor', 'floor']); p.nod = k([[-1, 0], [0, 0], [0, 0], [1, 1], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0], [0, 0]]); p.out = j >= 3; p.smoke = j >= 3 && j <= 8; if (j >= 6) p.headAt = [21, k([0, 0, 0, 0, 0, 0, -8, -9, -8, -8])];
  } else if (name === 'jump') { p.hip = k([[-2, -24], [-2, -32], [-2, -31]]); p.lean = k([6, -8, -4]); p.feet = k([[4, 0, -5, 0], [3, 6, -4, 2], [6, 3, -5, 6]]); p.ca = k([168, 178, 172]); p.near = k([[15, 9], [15, 7], [15, 5]]); p.hd = k(['down', 'up', 'level']); }
  else if (name === 'land') { p.hip = k([[-2, -23], [-2, -27]]); p.lean = k([10, 0]); p.feet = [6, 0, -6, 0]; p.ca = k([164, 172]); p.near = k([[14, 10], [15, 9]]); p.hd = k(['down', 'level']); }
  return p;
}
// where the candelabrum is held and where its middle flame stands, from the pose alone (world)
const handOf = (p) => { if (p.nearW) return p.nearW; const u = dir(180 - p.lean), n = [-u[1], u[0]], t = -1.4 + (p.turn || 0); const b = 14.2 * LONG; return add([p.hip[0] + u[0] * b + n[0] * t, p.hip[1] + u[1] * b + n[1] * t], p.near); };
const topOf = (p, s = 44) => add(handOf(p), dir(p.ca), s - (p.s0 || 0));
// every key of a clip at once: the flames stream away from where they are carried, his skirts lag his hips
function played(name, n, dur, loop) {
  const ps = Array.from({ length: n }, (_, j) => poseOf(name, j)), rest = poseOf('idle', 0), root = name === 'walk' ? STRIDE : name === 'back' ? -STRIDE : 0, D = (j) => (Array.isArray(dur) ? dur[j] : dur);
  let fl = -root * 0.7, sw = 0, v = 0; const lean = [], skirt = [];
  for (let r = loop ? 4 : 1; r > 0; r--) for (let j = 0; j < n; j++) { const q = j ? ps[j - 1] : loop ? ps[n - 1] : rest, d = D(j), dx = topOf(ps[j])[0] - topOf(q)[0] + root; v += (ps[j].hip[0] - q.hip[0] + (ps[j].lean - q.lean) * 0.05) * 0.5;
    for (let t = 0; t < d; t++) { fl += (-(t < 3 ? dx / Math.min(3, d) : 0) * 1.3 - fl) * 0.3; v += -(sw - root * 0.35) * 0.05; v *= 0.84; sw += v * 0.5; if (t === Math.min(d - 1, 2)) { lean[j] = Math.max(-6, Math.min(6, fl)); skirt[j] = Math.max(-3, Math.min(3, sw)); } } }
  ps.forEach((p, j) => { p.fLean = lean[j] + (p.suck || 0); p.swing = skirt[j]; }); return ps;
}
// where each wick stands, from the pose alone (world)
const wickOf = (p, i) => { const u = dir(p.ca), n = [-u[1], u[0]], [t, s, h] = ARMS_AT[i], a = s + 2 + h - (p.s0 || 0), q = handOf(p); return [q[0] + u[0] * a + n[0] * t, q[1] + u[1] * a + n[1] * t]; };
// the light a wick leaves on the air: a thread of it, 2 px at its head and 1 at its tail, torn in two places; no ink, and never over him
function trail(im, pts, v) {
  const n = pts.length - 1, seen = new Map(), put = (x, y, z) => { const k = x * 4096 + y; if (!seen.has(k)) seen.set(k, !im.a(x, y)); if (seen.get(k)) im.px(x, y, z); };
  pts.forEach((p, i) => { const t = i / n; if (Math.abs(t - 0.3 - v * 0.07) < 0.035 || Math.abs(t - 0.56 + v * 0.05) < 0.02) return; const x = R(p[0]), y = R(p[1]), z = FIRE[t < 0.4 ? 1 : t < 0.75 ? 2 : 3]; put(x, y, z);
    if (t > 0.5) { const [a, b] = pts[Math.max(0, i - 1)], flat = Math.abs(p[0] - a) > Math.abs(p[1] - b); put(x - (flat ? 0 : 1), y + (flat ? 1 : 0), FIRE[t < 0.8 ? 1 : 2]); } });
}
function bud(im, q) { const x = R(q[0]), y = R(q[1]); im.px(x, y, FIRE[4]); im.px(x, y - 1, FIRE[3]); im.px(x + 1, y, FIRE[2]); }   // a wick just caught
function paint(st, f, p, ps) {
  const c = figure(st, f, p), { P } = st;
  const trails = [];
  if (f.live && f.name === 'swing') {   // each wick's own path, from where the key before had it to where it is
    const a = ps[f.j - 1], mid = (t) => ({ ...p, near: undefined, nearW: mix(handOf(a), handOf(p), t), ca: a.ca + (p.ca - a.ca) * t, s0: (a.s0 || 0) + ((p.s0 || 0) - (a.s0 || 0)) * t });
    for (const i of [0, 1, 2]) trails.push(Array.from({ length: 121 }, (_, m) => P(add(wickOf(mid((m / 120) * 0.97), i), [0, -2]))));
    const x = REACH - 9; st.hit([x, Math.min(c.TN[1], c.cTop[1])], [x, Math.max(c.TN[1], c.cTop[1])], 9);   // (never further than the old page's blow, though the flames are)
  }
  if (f.name === 'flick' && f.j === 4) trails.push(Array.from({ length: 121 }, (_, m) => { const t = m / 120, a = [-19, -61], b = [-4, -96], e = [25, -67]; return P(mix(mix(a, b, t), mix(b, e, t), t)); }));   // the flame out of his fingers
  const roots = c.wicks.map((q) => add(q, [0, -1])), blown = p.ca - 30;
  if (f.live && p.fire) { const all = [...roots, ...roots.map((q) => add(q, dir(blown), p.fire - 3))], X = all.map((q) => q[0]), Y = all.map((q) => q[1]); st.hit([Math.min(...X) - 2, Math.min(...Y)], [Math.min(62, Math.max(...X) - 3), Math.max(...Y)], 3); }   // the three tongues, as far as they have got
  st.aim(f.name === 'flick' ? (f.j >= 4 ? [27, -64] : [-18, -61]) : p.fire ? add(roots[1], [4, 0]) : c.cTop);
  const lit = p.out ? [] : c.wicks.filter((_, i) => !(p.bare && i === 1)), d = st.done({ fl: lit.map((q) => add(q, [R(p.fLean || 0), -6])) }), im = d.F.img;
  if (!p.out) c.wicks.forEach((q, i) => { if (p.bare && i === 1) { if (f.j < 3 || f.j === 7) smoke(im, P(q), f.j, 5); } else if (p.bud && p.bud.includes(i)) bud(im, P(q)); else flame(im, P(q), f.j + i * 3, p.fLean || 0, f.name === 'flick' && (i === 0 || p.throws)); });
  trails.forEach((q, i) => trail(im, q, i));
  if (p.held) { const q = add(P(c.TF), [0, -3]); flame(im, q, f.j, p.fLean * 0.6); }
  if (p.fire) roots.forEach((q, i) => tongue(im, P(q), blown + [6, 0, -6][i], p.fire + [-1, 0, -3][i], f.j + i));
  if (p.smoke) c.wicks.forEach((q, i) => smoke(im, P(q), f.j + i, f.name === 'death' ? 12 - f.j : 9));
  return d;
}
// a thrown flame: a ball of fire with a white heart and a torn tail of it blown back, four shapes of it
function flameShot(v) {
  const G4 = [['...1....', '..12.1..', '.1222...', '.1232.1.', '1233321.', '1234432.', '12355431', '12355431', '.1244321', '..12221.'], ['....1...', '.1..21..', '...2221.', '.12332..', '.123321.', '1234432.', '12355431', '12455431', '.1244321', '..12221.'], ['..1.....', '...21.1.', '..1222..', '.123321.', '.1233321', '1234432.', '12355431', '12355421', '.1244321', '..12221.'], ['.....1..', '..1.2...', '..2221..', '.12321..', '1233321.', '12344321', '12455431', '12355431', '.1244321', '..12221.']][v];
  const im = new Img(10, 12); G4.forEach((r, y) => { for (let x = 0; x < 8; x++) if (r[x] !== '.') im.px(x + 1, y + 1, FIRE[+r[x]]); }); return { img: im, ox: 5, oy: 9 };
}
export function bakeKind() {
  const make = (name, n, dur, o = {}) => { const ps = played(name, n, dur, o.loop); return clip(K, name, n, dur, (st, f) => paint(st, f, ps[f.j], ps), o); };
  if (process.env.ONLY) return { clips: { idle: clip(K, 'idle', 1, 7, (st, f) => paint(st, f, base(), [base()])) }, shots: {} };
  return {
    clips: {
      idle: make('idle', 8, 7, { loop: true }),
      walk: make('walk', 8, 6, { loop: true }),
      back: make('back', 8, 6, { loop: true }),
      jump: make('jump', 3, 4),
      land: make('land', 2, [4, 5]),
      swing: make('swing', 11, D_.swing, { live: [5, 6], ev: { 6: 'sparks' } }),
      flick: make('flick', 9, D_.flick, { ev: { 4: 'flame' } }),
      flare: make('flare', 10, D_.flare, { live: [5, 6] }),
      hurt: make('hurt', 3, D_.hurt),
      death: make('death', 10, D_.death),
    },
    shots: { flame: [0, 1, 2, 3].map(flameShot) },
  };
}
