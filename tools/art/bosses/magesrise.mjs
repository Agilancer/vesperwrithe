// The Wardwright, Magister of the Rise, boss of the Mages' Rise (src/bosses/magesrise.js): the mage who keeps the
// district's wards, and sold them to the Chain Duke. A towering magister in the violet of the evil mages, the Duke's
// ochre sash across him and the Duke's iron chain of office with its padlock on his breast, a tall standing collar, a
// porcelain ward-mask with one slit eye in a peaked hood, and a staff of black wood crowned with a gilded armillary
// whose heart is ward fire. He never touches the ground: he hovers over his glyph circle, his hem stirring.
// The hood and mask are their own layer (hood_<anim>): at half his life he tears them off, and under them is a pale
// bald head with an eye burned into the brow. The ward fire is the game's to draw (the gem in the armillary, the
// stones, the seals, the beams), in the Rise's cold fire while the mask holds and in rune violet once it is off, so
// every spell is baked in both. Also: the ward-stones that circle him, the glyph circles, the seal's eruption, the
// lattice beams, the mask; and the set pieces of the Rise's crown (atlas arena_magesrise: towers, the observatory,
// the loggia, the floating stones that are its ledges).
//   node tools/art/bosses/magesrise.mjs [dir]   contact sheets
import { C, clamp, lerp, Img, frame, finish, pillowPoly, pillowShapes, rib, glow, chainAlong, ikp, dir, add, sub, len, unit, perp, rot, mid, keyed, Pack, layered, ENV, HERO, PAL, tone, bayer, hash } from './_phobos.mjs';
import { sweepSmear } from './_pk.mjs';
import { ashlar, dith, R as AR, bake as bakeAtlas } from './_arena.mjs';
import { pathToFileURL } from 'node:url';

const ROBE = PAL.PHOBOS.violet.slice(0, 5), MANTLE = PAL.FOES_GARRISON_RAW.witch, SASH = PAL.PHOBOS.ochre, GOLD = ENV.gold, IRON = ENV.iron, SKIN = PAL.PHOBOS_B2.pale, MASK = PAL.FOES_DEAD_RAW.porcelain, WOOD = PAL.ARMS.ebony, STONE = ENV.marble;
export const FIRE = { c: PAL.PHOBOS_B2.cold.slice(1), r: [PAL.PHOBOS.violet[2], ...PAL.PHOBOS.rune] };   // six steps each   // the Rise's cold fire (masked), rune violet (unmasked)
const INK0 = C('#140d1f'), SMEAR = PAL.PHOBOS.smear;
const W = 500, H = 460, OX = 240, OY = 430;

// ---------------------------------------------------------------- the skeleton
// hov: how high his hem floats; lean (deg, forward +); crouch: the chest sunk toward the hips; sink: the whole of him
// lowered (kneeling, falling); nod: the head; hn / hf: the near and far hands; sa: the staff's rig angle (180 = up) with
// the near fist at its grip; sw: the hem swung back (+) or forward (-); ph: the folds' phase; slv: how far the sleeves
// hang; two: the far fist on the staff too; open: the far hand's fingers spread; sm: [x, y, a] where the staff was (smear)
const BASE = { hov: 12, lean: 4, crouch: 0, sink: 0, nod: 0, hn: [40, -122], hf: [-8, -120], sa: 176, sw: 0, ph: 0, slv: 1, two: 0, open: 1, staff: 1, crack: 0, hood: 1, spread: 0 };
const P = (o) => ({ ...BASE, ...o });
const STAFF_UP = 130, STAFF_DN = 112;
function skel(p) {
  const hip = [-2, -p.hov - 108 + p.sink], up = dir(180 - p.lean), fwd = [-up[1], up[0]];
  const chest = add(hip, up, 84 - p.crouch), neck = add(chest, up, 10), head = add(neck, dir(180 - p.lean * 0.5 - p.nod), 14);
  const shN = add(add(chest, fwd, 8), up, -4), shF = add(add(chest, fwd, -16), up, -2);
  const armN = ikp(shN, p.hn, 52, 50, 1), armF = ikp(shF, p.hf, 52, 50, 1);
  const u = dir(p.sa), top = add(p.hn, u, STAFF_UP), butt = add(p.hn, u, -STAFF_DN), gem = add(top, u, 17);
  return { hip, up, fwd, chest, neck, head, shN, shF, elN: armN.mid, wrN: armN.end, elF: armF.mid, wrF: armF.end, u, top, butt, gem };
}

// ---------------------------------------------------------------- parts
// a bell sleeve from shoulder to wrist: the cloth hangs from the forearm and slides back toward the elbow when the arm
// is raised (the bare forearm shows); droop: how far its lower edge hangs
function sleeve(L, Q, s, el, wr, bias, droop) {
  const E = Q(el), Wr = Q(wr), u = unit(E, Wr), n = perp(u), ns = n[1] >= 0 ? n : [-n[0], -n[1]], up = -u[1];
  const mt = up > 0.25 ? lerp(1, 0.5, clamp((up - 0.25) / 0.6)) : 1, M = [lerp(E[0], Wr[0], mt), lerp(E[1], Wr[1], mt)];
  if (mt < 1) rib(L, [M, Wr], [12, 10], SKIN, bias - 0.05);
  const S = Q(s); pillowShapes(L, [[S[0] + 1, S[1] + 6, 20, 17]], ROBE, { r: 10, bias: bias + 0.06 });   // the shoulder, padded square under the cloth
  rib(L, [S, E], [32, 34], ROBE, bias + 0.02);
  const d = droop * (1 - Math.max(0, up) * 0.5), mb = add(add(M, ns, 26), u, 5);
  const pts = [add(E, ns, -19), add(add(M, ns, -22), u, 5), [mb[0], mb[1] + d], [lerp(E[0], mb[0], 0.6) - u[0] * 2, lerp(E[1] + 18, mb[1] + d, 0.6) + d * 0.2], add(E, ns, 19)];
  pillowPoly(L, pts, ROBE, { r: 12, bias, flat: 0.1, tex: (x, y) => Math.sin((x - E[0]) * u[0] * 0.25 + (y - E[1]) * u[1] * 0.25) * 0.06 });
  // the mouth of the sleeve, its lining dark, a gold cuff inside the hem
  const a = add(add(M, ns, -20), u, 4), b = [mb[0] - u[0] * 1, mb[1] + d - 3];
  rib(L, [add(a, u, -4), add(b, u, -4)], [3, 3], GOLD, -0.08);
  rib(L, [a, b], [4, 4], ROBE, -0.6);
}
// a hand: a fist round the staff, or an open hand with long fingers spread along the forearm's line
function hand(L, Q, el, wr, open, bias = 0) {
  const E = Q(el), Wr = Q(wr), u = unit(E, Wr), n = perp(u);
  if (!open) {   // a fist: the back of the hand, four knuckles in a row, the fingers curled under, the thumb across
    const c = add(Wr, u, 2), q = (a, b) => add(add(c, u, a), n, b);
    pillowPoly(L, [q(-6, -7), q(4, -8), q(8, -5), q(8, 6), q(4, 8), q(-6, 7)], SKIN, { r: 4, bias: bias + 0.04 });
    for (let k = 0; k < 3; k++) { const a = q(5, -4.5 + k * 3.5), b = q(8, -4.5 + k * 3.5); rib(L, [a, b], [2, 2], SKIN, bias - 0.4); }
    rib(L, [q(-4, -8), q(2, -9), q(5, -6)], [4, 4, 3], SKIN, bias + 0.1);
    return;
  }
  const pc = add(Wr, u, 6); pillowPoly(L, [add(add(pc, u, -6), n, -7), add(add(pc, u, 5), n, -8), add(add(pc, u, 6), n, 7), add(add(pc, u, -6), n, 6)], SKIN, { r: 3, bias });
  for (let k = 0; k < 4; k++) { const a = (k - 1.5) * 0.24, v = [u[0] * Math.cos(a) - u[1] * Math.sin(a), u[0] * Math.sin(a) + u[1] * Math.cos(a)], b = add(add(pc, n, (k - 1.5) * 4), v, 5); rib(L, [b, add(b, v, 6), add(b, v, 12 - Math.abs(k - 1.5) * 2)], [4, 3, 3], SKIN, bias); }
  const th = add(add(pc, n, -8), u, -2); rib(L, [th, add(add(th, n, -4), u, 4), add(add(th, n, -5), u, 9)], [4, 3, 3], SKIN, bias);
}
// the staff: black wood, gold ferrules, and the armillary at its head (two gilded rings and a spike; the gem is the game's)
function staff(L, Q, s, p) {
  const u = s.u, n = perp(u), t = Q(s.top), b = Q(s.butt), g = Q(s.gem);
  rib(L, [b, t], [6, 6], WOOD, 0.08, { flat: true });
  for (const q of [t, add(t, u, -26), add(b, u, 4)]) rib(L, [add(q, u, -3), add(q, u, 3)], [8, 8], GOLD, -0.05, { flat: true });
  rib(L, [add(b, u, -1), add(b, u, -8)], [5, 2], IRON, 0.1);
  // the rings, in the staff's own frame (each painted at the angle the staff stands at)
  const ring = (rs, rt, w, back) => { const pts = []; for (let k = 0; k <= 32; k++) { const a = (k / 32) * Math.PI * 2, sn = Math.sin(a); if (back !== undefined && (back ? sn > 0.05 : sn < -0.05)) { if (pts.length > 1) rib(L, pts.splice(0), pts.map(() => w), GOLD, 0); pts.length = 0; continue; } pts.push(add(add(g, u, Math.cos(a) * rs), n, sn * rt)); } if (pts.length > 1) rib(L, pts, pts.map(() => w), GOLD, 0); };
  ring(19, 13, 3); ring(5, 20, 3);
  rib(L, [add(g, u, 18), add(g, u, 30)], [4, 1], GOLD, 0.1);
  L.ellipse(g[0], g[1], 4, 4, IRON[0]);
}
// the bare head (seen only once the hood is off): pale and bald, the cheeks fallen in, the ninefold eye burned in his brow
function headBare(L, Q, s, p) {
  const h = Q(s.head), t = p.nod + p.lean * 0.4, hd = (a, b) => { const v = rot([a * 1.35, b * 1.35], t); return [h[0] + v[0], h[1] + v[1]]; };
  rib(L, [Q(s.neck), hd(0, 8)], [11, 10], SKIN, -0.12);
  pillowPoly(L, [hd(-12, -12), hd(-2, -17), hd(8, -14), hd(12, -6), hd(13, 2), hd(11, 9), hd(7, 15), hd(1, 16), hd(-5, 12), hd(-11, 4)], SKIN, { r: 6, bias: 0.02 });
  pillowPoly(L, [hd(4, 3), hd(10, 4), hd(9, 10), hd(4, 9)], SKIN, { r: 2, bias: -0.22 });
  const e = hd(7, -2); L.rect(Math.round(e[0]) - 2, Math.round(e[1]) - 1, 5, 3, SKIN[0]); L.rect(Math.round(e[0]), Math.round(e[1]), 2, 1, FIRE.r[4]);
  const m = hd(8, 11); L.rect(Math.round(m[0]) - 1, Math.round(m[1]), 4, 1, SKIN[1]);
  const ear = hd(-4, 0); pillowShapes(L, [[ear[0], ear[1], 2.5, 4]], SKIN, { r: 2, bias: -0.1 });
  // the eye in his brow: a lozenge of rune fire with a white-hot pupil
  // the eye in his brow, burned in: a pit of char, scorched lines running out of it, a white-hot core in the dark
  const b0 = hd(3, -10), bx = Math.round(b0[0]), by = Math.round(b0[1]);
  for (const [dx, dy, l] of [[1, -1, 6], [-1, -1, 5], [1, 1, 4], [-1, 0, 5], [0, -1, 5]]) for (let i = 3; i < 3 + l; i += 2) L.rect(bx + dx * i - 1, by + dy * i - 1, 2, 2, i < 6 ? INK0 : SKIN[0]);
  L.ellipse(b0[0], b0[1], 5, 4.5, SKIN[0]); L.ellipse(b0[0], b0[1], 3.5, 3.5, INK0);
  L.rect(bx - 2, by - 2, 4, 4, FIRE.r[4]); L.rect(bx - 1, by - 1, 2, 2, FIRE.r[5]);
}
// the hood with the ward-mask in its mouth (the hood_ layer)
function hoodPaint(L, Q, s, p) {
  const h = Q(s.head), t = p.nod + p.lean * 0.4, hd = (a, b) => { const v = rot([a * 1.22, b * 1.22], t); return [h[0] + v[0], h[1] + v[1]]; };
  pillowPoly(L, [hd(-30, -26), hd(-16, -29), hd(-2, -28), hd(10, -22), hd(18, -12), hd(21, 2), hd(19, 16), hd(15, 30), hd(-4, 34), hd(-22, 28), hd(-28, 12), hd(-28, -6), hd(-30, -16)], ROBE, { r: 10, bias: 0.04, tex: (x, y) => (Math.sin((x - h[0]) * 0.3 - (y - h[1]) * 0.12) > 0.72 ? -0.1 : 0) });
  { const e = [hd(-16, -27), hd(-2, -26), hd(9, -20), hd(16, -11), hd(19, 2)]; rib(L, e, e.map(() => 3), [PAL.FOES_BEASTS_RAW.violet[4], PAL.FOES_BEASTS_RAW.violet[5]], 0.25); }   // the light on the crown of the hood
  pillowPoly(L, [hd(2, -14), hd(12, -12), hd(16, 0), hd(14, 14), hd(6, 18), hd(1, 4)], ROBE, { r: 3, bias: -0.55 });
  const rim = [hd(2, -15), hd(13, -13), hd(17, 0), hd(15, 15), hd(6, 19)]; rib(L, rim, rim.map(() => 2), GOLD, -0.05);
  pillowPoly(L, [hd(5, -10), hd(12, -8), hd(14, 1), hd(12, 10), hd(7, 14), hd(4, 5)], MASK, { r: 4, bias: 0.06 });
  const seam=[hd(-21,-22),hd(-8,-17),hd(-1,-7),hd(-4,5),hd(4,21),hd(-6,27)];
  rib(L,seam,[2,4,6,4,6,2],ROBE,-.52);
  rib(L,seam.map(([x,y])=>[x-3,y-1]),[1,2,2,2,1,1],ROBE,.12);
  pillowPoly(L,[hd(5,-1),hd(11,-5),hd(14,-2),hd(11,5),hd(7,3)],ROBE,{r:2,bias:-.6});
  const br = [hd(6, -5), hd(13, -4)]; L.line(br[0][0], br[0][1], br[1][0], br[1][1], MASK[2]);
  const e = hd(10, 0); L.rect(Math.round(e[0]) - 1, Math.round(e[1]) - 4, 3, 9, FIRE.c[3]); L.rect(Math.round(e[0]) - 1, Math.round(e[1]) - 1, 2, 3, FIRE.c[5]);
  if (p.crack) { const c = [hd(9, -10), hd(11, -4), hd(8, 2), hd(12, 8), hd(9, 14)]; for (let i = 0; i + 1 < c.length; i++) L.line(c[i][0], c[i][1], c[i + 1][0], c[i + 1][1], INK0); L.line(...hd(8, 2), ...hd(4, 4), INK0); }
}
// the standing collar behind his head, its lining dark, its edge gilt
function collar(L, Q, s) {
  const at = (a, b) => Q(add(add(s.neck, s.fwd, a), s.up, b));
  const out = [at(-10, -8), at(-34, 14), at(-42, 40), at(-28, 62), at(-8, 54), at(4, 26), at(10, -4)];
  pillowPoly(L, out, ROBE, { r: 6, bias: -0.04 });
  pillowPoly(L, [at(-8, -2), at(-28, 16), at(-34, 40), at(-24, 54), at(-10, 48), at(0, 24)], MANTLE, { r: 3, bias: -0.3 });
  const e = [at(-34, 14), at(-42, 40), at(-28, 62), at(-8, 54)]; rib(L, e, e.map(() => 2), GOLD, 0);
}
// the robe: from the shoulders to a hem that floats over the ground, folds running down from the waist
function robe(L, Q, s, p) {
  const at = (b, a, c) => Q(add(add(b, s.fwd, a), s.up, c)), hq = Q(s.hip);
  const hw = 56 + p.spread + p.sink * 0.5, hx = s.hip[0] - p.sw * 0.4, y0 = -p.hov, n = 7, hem = [];
  for (let i = 0; i <= n; i++) { const k = i / n, x = lerp(hx + hw * 0.92 - p.sw * 0.5 + p.lean * 0.6, hx - hw - p.sw * 1.3 + Math.max(0, p.lean) * 0.9, k), w = Math.sin(k * 7.5 + p.ph) * 3 - Math.sin(k * Math.PI) * 2 + (i === 0 || i === n ? -4 : 0); hem.push(Q([x, Math.min(0, y0 + w)])); }
  const pts = [at(s.neck, 8, 0), at(s.shN, 12, 8), at(s.chest, 24, -6), at(s.hip, 24, 22), at(s.hip, 30, -18), ...hem, at(s.hip, -34, -16), at(s.hip, -30, 14), at(s.chest, -30, -2), at(s.shF, -8, 8), at(s.neck, -10, 0)];
  pillowPoly(L, pts, ROBE, { r: 24, bias: 0.0, flat: 0.12, tex: (x, y) => { const a = Math.atan2(x - hq[0] + p.sw * 0.3, y - hq[1] + 40), f = Math.sin(a * 13 + p.ph * 0.6), band = f > 0.55 ? 0.1 : f < -0.6 ? -0.12 : 0; if (y < hq[1] - 6) return Math.sin((x - hq[0]) * 0.18) > 0.7 ? 0.08 : 0; return (f * 0.16 + band) * clamp((y - hq[1] + 6) / 50); } });
  // the light catches the front of him, shoulder to hem, from the upper right
  { const e = [at(s.shN, 12, 6), at(s.chest, 24, -6), at(s.hip, 24, 22), at(s.hip, 30, -18), add(hem[0], [-1, -3])]; rib(L, e, e.map((_, i) => (i < 2 ? 4 : 5)), [PAL.PHOBOS.violet[5], PAL.FOES_BEASTS_RAW.violet[5]], 0.3, { flat: true }); }
  // the orphrey down the front edge: gold, with the Rise's glyphs worked in it
  const h0 = add(hem[0], [-5, 0]), fe = [at(s.neck, 4, -2), at(s.chest, 17, -6), at(s.hip, 17, 22), at(s.hip, 22, -18), h0], ie = [add(h0, [-10, 0]), at(s.hip, 13, -18), at(s.hip, 9, 22), at(s.chest, 9, -6), at(s.neck, 0, -2)];
  pillowPoly(L, [...fe, ...ie], GOLD, { r: 3, bias: -0.32 });
  for (let k = 0; k < 8; k++) { const t = (k + 0.5) / 8, i = Math.min(3, Math.floor(t * 4)), f = t * 4 - i, a = mid(fe[i], fe[i + 1], f), b = mid(ie[4 - i], ie[3 - i], f), c = mid(a, b, 0.5); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 2, 2, 4, GOLD[0]); L.rect(Math.round(c[0]) - 2, Math.round(c[1]) - 1, 4, 2, GOLD[0]); }
  // the Chain Duke's sash, from the far shoulder to the near hip, knotted, its tails swinging
  const a = at(s.shF, 2, 6), b = at(s.hip, 14, 18), sn = perp(unit(a, b));
  pillowPoly(L, [add(a, sn, -6), add(a, sn, 6), add(b, sn, 6), add(b, sn, -6)], SASH, { r: 4, bias: -0.04 });
  for (const [dx, l, w] of [[2, 44, 9], [-5, 36, 8]]) rib(L, [add(b, [dx, 0]), add(b, [dx - p.sw * 0.3 + 1, l * 0.5]), add(b, [dx - p.sw * 0.8 - 2, l])], [w, w - 1, w - 3], SASH, -0.06);
  pillowShapes(L, [[b[0], b[1], 7, 6]], SASH, { r: 4, bias: 0.04 });
  // the mantle over his shoulders, its scalloped edge gilt
  const ml = [at(s.chest, 28, -40), at(s.chest, 10, -48), at(s.chest, -10, -44), at(s.chest, -30, -40), at(s.chest, -38, -16)];
  pillowPoly(L, [at(s.neck, 10, 2), at(s.shN, 18, 8), at(s.chest, 30, -12), ...ml, at(s.shF, -18, 8), at(s.neck, -12, 6)], MANTLE, { r: 12, bias: -0.1, tex: (x, y) => Math.sin((x - hq[0]) * 0.22) * 0.06 });
  rib(L, ml, ml.map(() => 3), GOLD, -0.12);
  // the Duke's chain of office across his breast, and its padlock
  const c0 = at(s.shN, 0, 4), c2 = at(s.shF, 12, 4), cm = add(mid(c0, c2), [2, 30]);
  chainAlong(L, [c0, mid(c0, cm, 0.6), cm, mid(c2, cm, 0.6), c2], 7, IRON, { bias: 0.08 });
  pillowPoly(L, [add(cm, [-6, 2]), add(cm, [6, 2]), add(cm, [6, 13]), add(cm, [-6, 13])], IRON, { r: 3, bias: 0.12 });
  rib(L, [add(cm, [-4, 3]), add(cm, [-4, -3]), add(cm, [0, -6]), add(cm, [4, -3]), add(cm, [4, 3])], [2, 2, 2, 2, 2], GOLD, 0);
  L.rect(Math.round(cm[0]) - 1, Math.round(cm[1]) + 6, 2, 4, INK0);
}

// ---------------------------------------------------------------- the whole of him
function body(p) {
  const F = frame(W, H, OX, OY), s = skel(p), Q = (q) => F.P(q);
  if (p.sm) F.part((L) => sweepSmear(L, Q([p.sm[0], p.sm[1]]), p.sm[2], Q(p.hn), p.sa, STAFF_UP + 2, STAFF_UP + 30, SMEAR));
  F.part((L) => collar(L, Q, s));
  F.part((L) => { sleeve(L, Q, s.shF, s.elF, s.wrF, -0.2, 22 * p.slv); if (!p.two) hand(L, Q, s.elF, s.wrF, p.open, -0.12); }, { sep: INK0 });
  F.part((L) => robe(L, Q, s, p), { sep: INK0 });
  F.part((L) => headBare(L, Q, s, p), { sep: INK0 });
  if (p.staff) F.part((L) => staff(L, Q, s, p), { sep: INK0 });
  F.part((L) => { sleeve(L, Q, s.shN, s.elN, s.wrN, 0, 24 * p.slv); if (p.staff) hand(L, Q, s.elN, s.wrN, 0); else hand(L, Q, s.elN, s.wrN, 1); if (p.two) hand(L, Q, s.elF, s.wrF, 0, -0.04); }, { sep: INK0 });
  finish(F);
  const head = s.head, brow = add(add(head, s.up, 10), s.fwd, 4);
  return { F, gem: s.gem, hand: s.wrN, palm: add(s.wrF, unit(s.elF, s.wrF), 8), head, brow, chest: s.chest };
}
function hoodLayer(p) { const F = frame(W, H, OX, OY), s = skel(p), Q = (q) => F.P(q); if (p.hood) F.part((L) => hoodPaint(L, Q, s, p)); finish(F); return F; }

// ---------------------------------------------------------------- poses
const IDLE = [0, 1, 2, 3].map((k) => { const t = (k / 4) * Math.PI * 2, b = Math.sin(t) * 3; return P({ hov: 12 + b, hn: [36, -128 - b], hf: [-22, -118 - b + Math.cos(t) * 2], ph: k * 1.6, slv: 1 + Math.cos(t) * 0.15, nod: Math.sin(t) * 2 }); });
const GLIDE = [0, 1].map((k) => P({ hov: 16 + k * 2, lean: 12, sw: 14 + k * 4, ph: k * 2.4, hn: [40, -132 - k * 2], sa: 168, hf: [-34, -112], slv: 1.3 }));
// the seal: the staff swept up and back, held while the far hand turns palm out (the tell), then brought over and
// down to point at the ground where the seal opens; held there while it burns
const SEAL = keyed([
  [6, P({}), 'io'],
  [8, P({ lean: -8, nod: -10, hn: [12, -196], sa: 206, hf: [-44, -150], sw: -4, hov: 16 }), 'out'],
  [14, P({ lean: -10, nod: -12, hn: [8, -200], sa: 212, hf: [-46, -156], sw: -6, hov: 18, slv: 0.8 }), 'io'],
  [4, P({ lean: 16, nod: 6, hn: [60, -156], sa: 128, hf: [-30, -128], sw: 6, hov: 12, sm: [8, -200, 212] }), 'in'],
  [4, P({ lean: 20, nod: 10, hn: [64, -128], sa: 112, hf: [50, -170], sw: 10, hov: 10, sm: [60, -156, 128] }), 'out'],
  [30, P({ lean: 18, nod: 10, hn: [62, -126], sa: 114, hf: [52, -168], sw: 8, hov: 10 }), 'io'],
  [12, P({ lean: -2, hn: [38, -130] }), 'io'],
]);
// the volley: the staff drawn back past his shoulder, the far hand reaching out to range the stones (the tell), then the
// staff driven out level at him; the stones go one after another
const VOLLEY = keyed([
  [6, P({}), 'io'],
  [10, P({ lean: -10, nod: -6, hn: [-4, -156], sa: 214, hf: [44, -168], hov: 14, sw: -4 }), 'out'],
  [20, P({ lean: -12, nod: -6, hn: [-8, -158], sa: 218, hf: [50, -172], hov: 15, sw: -6, slv: 0.8 }), 'io'],
  [3, P({ lean: 16, hn: [74, -150], sa: 96, hf: [-36, -122], sw: 10, hov: 12, sm: [-8, -158, 218] }), 'in'],
  [36, P({ lean: 18, hn: [78, -150], sa: 92, hf: [-38, -118], sw: 12, hov: 12 }), 'io'],
  [14, P({ lean: -2 }), 'io'],
]);
// the lattice: the staff lifted high over his head, the far hand raised palm up, held while the stones go up (the
// tell); then the staff driven down butt first in both fists and the beams fall
const LATTICE = keyed([
  [6, P({}), 'io'],
  [10, P({ lean: -6, nod: -12, hn: [30, -232], sa: 182, hf: [-40, -226], hov: 18, slv: 0.6, sw: -4 }), 'out'],
  [40, P({ lean: -8, nod: -16, hn: [30, -240], sa: 184, hf: [-44, -234], hov: 22, slv: 0.5, sw: -6 }), 'io'],
  [4, P({ lean: 10, nod: 8, hn: [42, -116], sa: 176, two: 1, hf: [36, -152], hov: 6, crouch: 10, sw: 6 }), 'in'],
  [24, P({ lean: 12, nod: 10, hn: [42, -112], sa: 178, two: 1, hf: [36, -148], hov: 5, crouch: 12, sw: 8 }), 'io'],
  [14, P({ lean: 0 }), 'io'],
]);
// the repulse: he gathers in (staff to his breast, head bowed, both fists on it), then flings his arms wide and the ward
// breaks out round him; spent after, sagging
const REPULSE = keyed([
  [6, P({}), 'io'],
  [10, P({ lean: 6, nod: 12, crouch: 14, hn: [18, -144], sa: 178, two: 1, hf: [10, -126], hov: 6, slv: 0.7 }), 'out'],
  [16, P({ lean: 8, nod: 14, crouch: 18, hn: [16, -140], sa: 180, two: 1, hf: [8, -122], hov: 4, slv: 0.6 }), 'io'],
  [3, P({ lean: -8, nod: -10, crouch: -6, hn: [70, -178], sa: 150, hf: [-72, -180], hov: 22, spread: 10, slv: 1.5, sw: -4 }), 'in'],
  [10, P({ lean: -8, nod: -10, crouch: -6, hn: [72, -180], sa: 148, hf: [-74, -182], hov: 22, spread: 10, slv: 1.6 }), 'io'],
  [10, P({ lean: 16, nod: 16, crouch: 16, hn: [46, -96], sa: 150, hf: [-18, -92], hov: 6, slv: 1.2 }), 'out'],
  [34, P({ lean: 18, nod: 18, crouch: 18, hn: [46, -92], sa: 148, hf: [-16, -88], hov: 5, slv: 1.2 }), 'io'],
  [14, P({}), 'io'],
]);
// the unmasking (half his life): he reels, clutches at the mask, it cracks, he tears hood and mask away and rises
const UNMASK = [
  P({ lean: -14, nod: -16, hn: [30, -118], sa: 168, hf: [-40, -150], hov: 8, sw: -6 }),
  P({ lean: -8, nod: 12, hn: [32, -114], sa: 170, hf: [16, -206], open: 0, hov: 6, crouch: 10 }),
  P({ lean: -10, nod: 14, hn: [30, -114], sa: 170, hf: [18, -208], open: 0, hov: 6, crouch: 12, crack: 1 }),
  P({ lean: -14, nod: -18, hn: [44, -150], sa: 160, hf: [-66, -230], open: 1, hov: 14, hood: 0, slv: 1.4 }),
  P({ lean: -10, nod: -20, hn: [60, -176], sa: 150, hf: [-70, -186], open: 1, hov: 22, hood: 0, spread: 8, slv: 1.5 }),
  P({ hood: 0 }),
];
// the eye (the second half): the staff high, the far hand out at him, the burned eye looking where it points
const EYE = keyed([
  [6, P({ hood: 0 }), 'io'],
  [12, P({ lean: -8, nod: -6, hn: [26, -200], sa: 176, hf: [66, -184], hov: 18, slv: 0.8, hood: 0 }), 'out'],
  [66, P({ lean: -10, nod: -4, hn: [24, -206], sa: 178, hf: [72, -188], hov: 20, slv: 0.8, hood: 0 }), 'io'],
  [14, P({ lean: 4, hood: 0 }), 'io'],
]);
// death: the ward goes out of him and he comes down: he drops to the ground, sinks to his knees in his robe, and pitches
// forward on his face; the staff falls from his hand
const DEATH = [
  P({ lean: -14, nod: -20, hn: [44, -140], sa: 160, hf: [-50, -170], hov: 14, slv: 1.4, hood: 0 }),
  P({ lean: 4, nod: 10, hn: [46, -100], sa: 150, hf: [-20, -90], hov: 0, sink: 34, crouch: 10, spread: 10, hood: 0 }),
  P({ lean: 14, nod: 22, hn: [52, -66], sa: 128, hf: [10, -58], hov: 0, sink: 56, crouch: 12, spread: 16, slv: 1.2, hood: 0 }),
  P({ lean: 34, nod: 30, hn: [80, -18], sa: 100, hf: [56, -14], hov: 0, sink: 62, crouch: 16, spread: 20, slv: 0.9, staff: 0, hood: 0 }),
  P({ lean: 44, nod: 40, hn: [86, -8], sa: 96, hf: [62, -8], hov: 0, sink: 68, crouch: 20, spread: 22, slv: 0.8, staff: 0, hood: 0 }),
];

// ---------------------------------------------------------------- the ward fire, in both colours
function props(pk) {
  for (const [ck, R] of Object.entries(FIRE)) {
    // the gem in the armillary: a lozenge of fire and its glow, three sizes
    for (let k = 0; k < 3; k++) { const r = [9, 15, 24][k], I = new Img(r * 2 + 6, r * 2 + 6), c = r + 3; I.poly([[c, c - 8], [c + 5, c], [c, c + 8], [c - 5, c]], R[4]); I.rect(c - 1, c - 2, 2, 4, R[5]); I.outline(R[1]); glow(I, c, c, r, [R[1], R[2], R[3]], { k: 0.8 + k * 0.1 }); pk.put(`gem_${ck}${k}`, I, c, c, 'fire'); }
    // a ward-stone: a six-sided shard of pale stone with a glyph cut in it; dim, and lit (the tell)
    for (let hot = 0; hot < 2; hot++) {
      const I = new Img(84, 104), cx = 42, cy = 52, k = 1.5, q = (pts) => pts.map(([a, b]) => [cx + a * k, cy + b * k]);
      I.poly(q([[4, -17], [11, -12], [11, 12], [4, 17]]), STONE[4]); I.poly(q([[-9, -13], [-1, -20], [4, -17], [4, 17], [-1, 22], [-9, 14]]), STONE[5]);
      I.poly(q([[-9, -13], [-1, -20], [4, -17], [-4, -11]]), STONE[7]); I.poly(q([[4, -17], [11, -12], [5, -10]]), STONE[6]);
      I.poly(q([[-9, 9], [4, 12], [4, 17], [-1, 22], [-9, 14]]), STONE[3]); I.poly(q([[4, 12], [11, 8], [11, 12], [4, 17]]), STONE[2]);
      I.poly(q([[-9, -4], [-7, -6], [-7, 2], [-9, 4]]), STONE[4]);
      const gc = hot ? R[5] : R[3], g2 = hot ? R[4] : R[2];
      I.rect(cx - 4, cy - 15, 3, 26, gc); I.ellipse(cx - 2.5, cy - 6, 6, 6, (x, y, u, v) => (u * u + v * v > 0.4 ? g2 : 0)); I.rect(cx - 10, cy + 6, 6, 3, gc); I.rect(cx + 1, cy + 3, 3, 3, gc);
      I.outline(INK0); glow(I, cx, cy, hot ? 40 : 26, hot ? [R[1], R[2], R[3]] : [R[0], R[1]], { k: hot ? 0.75 : 0.5, ry: hot ? 46 : 36 });
      pk.put(`ws_${ck}${hot}`, I, cx, cy, 'stones');
    }
    // the glyph circle under him: two rings flat on the ground and the glyphs between, four turns of it
    for (let k = 0; k < 4; k++) pk.put(`gc_${ck}${k}`, ring(R, 80, 9, k, 1), 84, 13, 'circle');
    // the same, blazing (near his end, pulsing)
    for (let k = 0; k < 4; k++) pk.put(`gh_${ck}${k}`, ring(R, 80, 9, k, 2), 84, 13, 'circle');
    // a seal on the ground under the man: faint, kindled, about to break (two turns each)
    for (let lv = 0; lv < 3; lv++) for (let k = 0; k < 2; k++) pk.put(`sc_${ck}${lv}${k}`, ring(R, 32, 5, k * 2, lv), 36, 33, 'seals');
    // the seal breaking: a column of ward fire out of the ground
    for (let k = 0; k < 4; k++) pk.put(`sf_${ck}${k}`, column(R, [64, 160, 160, 120][k], [12, 20, 18, 10][k], k), 26, 168, 'seals');
    // a lattice beam (a run of it, stacked down from the stone), where it strikes the ground, its head at the stone
    for (let k = 0; k < 2; k++) pk.put(`bm_${ck}${k}`, beam(R, k), 18, 0, 'beam');
    for (let k = 0; k < 2; k++) pk.put(`bh_${ck}${k}`, splash(R, k), 30, 22, 'beam');
  }
  // the ward-mask, torn off: falling, and lying on the ground
  { const I = new Img(24, 28), c = [12, 14]; pillowPoly(I, [[6, 3], [16, 3], [20, 12], [18, 22], [12, 26], [5, 20], [4, 10]], MASK, { r: 4, bias: 0.06 }); I.rect(11, 9, 2, 7, MASK[1]); I.line(13, 3, 10, 12, INK0); I.line(10, 12, 15, 18, INK0); I.line(15, 18, 12, 26, INK0); I.outline(INK0); pk.put('mask', I, c[0], c[1], 'mask'); }
  { const I = new Img(30, 10); pillowPoly(I, [[2, 8], [6, 3], [16, 1], [26, 3], [28, 8]], MASK, { r: 3, bias: 0.04 }); I.rect(12, 3, 6, 1, MASK[1]); I.line(16, 1, 13, 8, INK0); I.outline(INK0); pk.put('mask_down', I, 15, 9, 'mask'); }
}
// a glyph ring flat on the ground: rx, ry; k turns the glyphs; lv 0 faint (the ring only, broken), 1 lit, 2 blazing
function ring(R, rx, ry, k, lv) {
  const I = new Img(rx * 2 + 8, ry * 2 + 40), cx = rx + 4, cy = ry + 28, d = lv === 2 ? 1 : 0;
  for (let a = 0; a < 360; a += 2) { const t = (a * Math.PI) / 180, s = Math.sin(t), fr = s > 0; if (lv === 0 && (a >> 4) & 1) continue; I.rect(Math.round(cx + Math.cos(t) * rx) - 1, Math.round(cy + s * ry) - 1, 3, 3, R[(fr ? 3 : 2) + d]); }
  if (lv > 0) for (let a = 0; a < 360; a += 3) { if ((a / 9) & 1) continue; const t = (a * Math.PI) / 180, s = Math.sin(t); I.rect(Math.round(cx + Math.cos(t) * rx * 0.74), Math.round(cy + s * ry * 0.74), 2, 2, R[(s > 0 ? 2 : 1) + d]); }
  if (lv > 0) { const n = rx > 50 ? 10 : 6; for (let i = 0; i < n; i++) { const t = ((i + k / 4) / n) * Math.PI * 2, s = Math.sin(t), x = Math.round(cx + Math.cos(t) * rx * 0.87), y = Math.round(cy + s * ry * 0.87), c = R[(s > 0 ? 4 : 3) + d]; I.rect(x - 1, y - 3, 2, 4, c); if (i & 1) I.rect(x - 2, y - 3, 4, 1, c); else I.rect(x + 1, y - 1, 2, 1, c); } }
  if (lv === 2) for (let y = cy - 24; y < cy + ry; y++) for (let x = cx - rx; x < cx + rx; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry; if (u * u + Math.max(0, v) ** 2 > 1 || I.a(x, y)) continue; const h = (cy - y) / 24; if (bayer(x, y) < (1 - h) * 0.5 * (1 - u * u)) I.px(x, y, R[2]); }
  return I;
}
// a column of ward fire: h tall, hw half wide, tongues at the top
function column(R, h, hw, k) {
  const I = new Img(52, 172), cx = 26, by = 168;
  for (let y = by - h - 12; y < by; y++) for (let x = 0; x < 52; x++) {
    const t = (by - y) / h, wob = Math.sin(y / 9 + k * 2.1) * 2.5, w = hw * (t > 0.8 ? Math.max(0, 1 - (t - 0.8) * 4.5) : 1) + wob * (t > 0.2 ? 1 : 0.3), tongue = t > 0.75 ? Math.sin((x - cx) * 0.6 + k) * 5 : 0, d = Math.abs(x + 0.5 - cx - wob * 0.4);
    if (t > 1.05 + tongue / h || d > w) continue; const q = d / (w || 1);
    I.px(x, y, q < 0.3 ? R[5] : q < 0.55 ? R[4] : q < 0.8 ? R[3] : bayer(x, y) < 0.6 ? R[2] : 0);
  }
  for (let i = 0; i < 5; i++) { const x = Math.round(cx + (hash(i, k, 3) - 0.5) * hw * 3), y = Math.round(by - h - 4 - hash(i, k, 7) * 14); I.rect(x, y, 2, 2, R[4]); }
  I.ellipse(cx, by - 2, hw + 10, 4, (x, y) => (I.a(x, y) ? 0 : bayer(x, y) < 0.7 ? R[3] : R[2]));
  return I;
}
// a lattice beam, 32 high (tiles down the line), and its strike on the ground
function beam(R, k) {
  const I = new Img(36, 32);
  for (let y = 0; y < 32; y++) { const wob = Math.sin(((y + k * 16) / 32) * Math.PI * 4) * 1.5; for (let x = 0; x < 36; x++) { const d = Math.abs(x + 0.5 - 18 - wob * 0.3); I.px(x, y, d < 3 ? R[5] : d < 6 ? R[4] : d < 9 ? R[3] : d < 13 + wob && bayer(x, y) < 0.55 ? R[2] : 0); } }
  return I;
}
function splash(R, k) {
  const I = new Img(60, 26), cx = 30, by = 22;
  I.ellipse(cx, by, 26, 4, (x, y) => (bayer(x, y) < 0.6 ? R[2] : R[3]));
  for (let i = 0; i < 6; i++) { const a = (i / 5 - 0.5) * 2.4 + k * 0.3, l = 12 + ((i * 7 + k * 5) % 9); rib(I, [[cx, by], [cx + Math.sin(a) * l, by - Math.cos(a) * l]], [4, 1], R, 0.3); }
  I.ellipse(cx, by - 2, 7, 5, R[5]);
  return I;
}

export function pack() {
  const pk = new Pack('magesrise'), keys = ['gem', 'hand', 'palm', 'head', 'brow', 'chest'];
  const put = (name, poses, durs, loop = false) => layered(pk, name, poses, durs, loop, { body, layers: [{ pre: 'hood', fn: hoodLayer }], keys });
  put('idle', IDLE, [12, 12, 12, 12], true);
  put('glide', GLIDE, [10, 10], true);
  put('seal', [0, 7, 14, 28, 32, 40, 66, 72].map((t) => SEAL.at(t)), [6, 7, 15, 4, 8, 26, 6, 10]);
  put('volley', [0, 8, 16, 36, 39, 60, 78].map((t) => VOLLEY.at(t)), [6, 8, 20, 3, 6, 30, 14]);
  put('lattice', [0, 8, 16, 56, 60, 76, 90].map((t) => LATTICE.at(t)), [6, 8, 42, 4, 16, 12, 12]);
  put('repulse', [0, 8, 16, 32, 35, 45, 55, 89, 99].map((t) => REPULSE.at(t)), [6, 8, 14, 3, 10, 10, 30, 8, 10]);
  put('unmask', UNMASK, [16, 14, 20, 10, 24, 16]);
  put('eye', [0, 8, 18, 84, 92].map((t) => EYE.at(t)), [6, 10, 70, 8, 10]);
  put('death', DEATH, [24, 20, 30, 14, 90]);
  props(pk);
  return pk;
}
export const bake = () => pack().bake();

// ---------------------------------------------------------------- the crown of the Rise (atlas arena_magesrise)
const AS = ENV.stone, ICE = ENV.ice, SLATE = ENV.deep, ROYAL = PAL.PHOBOS.royal, VERD = HERO.verdigris || ENV.verdigris, BRASS = PAL.FOES_GARRISON_RAW.brass;
// a round tower of the Rise: tight cold ashlar, lit oriels of frost glass, a slate cone with a gilt finial and a pennant
function tower(w, h, seed) {
  const I = new Img(w + 40, h + 120), cx = (w + 40) / 2, top = 120, cone = 110;
  for (let y = top; y < h + 120; y++) for (let x = cx - w / 2; x < cx + w / 2; x++) {
    const u = (x + 0.5 - cx) / (w / 2), row = Math.floor((y - top) / 12), off = row & 1 ? 9 : 0, bx = Math.floor((x - cx + w + off) / 18), xx = (x - cx + w + off) % 18, yy = (y - top) % 12;
    let v = 0.36 + u * 0.16 - Math.abs(u) ** 4 * 0.2 + (hash(bx, row, seed) - 0.5) * 0.06; if (yy === 11 || xx === 17) v -= 0.12; else if (yy === 0) v += 0.04;
    I.px(Math.floor(x), y, tone(AS, v));
  }
  for (let j = 0; j < 4; j++) { const wy = top + 40 + j * 70; if (wy > h + 60) break; const lit = hash(j, seed, 2) > 0.35, x0 = Math.round(cx - 8 + (j & 1) * 6);
    I.rect(x0 - 3, wy - 3, 22, 34, AS[2]); I.rect(x0 - 3, wy - 3, 22, 3, AS[5]);
    for (let y = 0; y < 28; y++) for (let x = 0; x < 16; x++) I.px(x0 + x, wy + y, lit ? (x === 7 || y === 13 ? AS[1] : dith(ICE, 0.45 + (1 - y / 28) * 0.4 - x * 0.01, x, y)) : AS[1]);
    I.rect(x0 - 5, wy + 28, 26, 4, AS[4]); }
  I.poly([[cx - w / 2 - 6, top + 2], [cx + w / 2 + 6, top + 2], [cx, top - cone]], (x, y) => { const u = (x + 0.5 - cx) / (w / 2 + 6); return tone(SLATE, 0.3 + u * 0.3 + ((Math.floor((y - top) / 6) & 1) ? 0.06 : 0)); });
  I.rect(Math.round(cx - w / 2 - 8), top, w + 16, 5, AS[4]); I.rect(Math.round(cx - w / 2 - 8), top, w + 16, 2, AS[6]);
  I.rect(Math.round(cx) - 1, top - cone - 22, 3, 24, GOLD[3]); I.ellipse(cx + 0.5, top - cone - 10, 3, 3, GOLD[4]);
  I.poly([[cx + 2, top - cone - 22], [cx + 30, top - cone - 16], [cx + 22, top - cone - 12], [cx + 30, top - cone - 8], [cx + 2, top - cone - 10]], (x, y) => tone(ROYAL, 0.6 - (x - cx) * 0.008));
  return I;
}
// the observatory: a drum of ashlar under a copper dome gone green, its slit open, a brass glass looking out
function observatory() {
  const w = 230, I = new Img(w, 260), cx = w / 2, dy = 130;
  ashlar(I, 20, dy, w - 20, 260, AS, { v: 0.36, bw: 22, course: 11, seed: 4, shade: (x) => ((x - cx) / w) * 0.3 });
  I.rect(14, dy - 6, w - 28, 8, AS[5]); I.rect(14, dy - 6, w - 28, 2, AS[6]);
  I.ellipse(cx, dy, 92, 92, (x, y, u, v) => { if (v > 0) return 0; const seam = (Math.floor(Math.atan2(u, -v) * 6) & 1) === 1; return seam ? tone(VERD, 0.05 + u * 0.12) : tone(SLATE, 0.12 + u * 0.22 - v * 0.06); });   // lead, the old copper only in its seams: dark behind the man
  I.poly([[cx - 10, dy - 2], [cx + 10, dy - 2], [cx + 6, dy - 90], [cx - 6, dy - 90]], SLATE[0]);
  rib(I, [[cx - 4, dy - 40], [cx + 70, dy - 104]], [12, 9], BRASS, 0.05);
  rib(I, [[cx + 62, dy - 97], [cx + 72, dy - 106]], [14, 14], BRASS, 0.15, { flat: true });
  for (let j = 0; j < 3; j++) { const x0 = 44 + j * 64, y0 = dy + 34; I.rect(x0, y0, 14, 40, AS[1]); I.ellipse(x0 + 7, y0, 7, 7, (x, y) => (y < y0 ? AS[1] : 0)); if (j !== 1) for (let y = 0; y < 38; y++) for (let x = 0; x < 10; x++) I.px(x0 + 2 + x, y0 + 1 + y, dith(ICE, 0.5 + (1 - y / 38) * 0.3, x, y)); }
  return I;
}
// the loggia across the back of the terrace: three arches open to the night, their keystones cut with the Rise's
// glyphs (lit faintly with the cold fire), a balustrade along their sills
function loggia() {
  const w = 320, h = 210, I = new Img(w, h), bay = w / 3;
  ashlar(I, 0, 0, w, h, AS, { v: 0.32, bw: 26, course: 13, seed: 9, shade: (x, y) => -(y / h) * 0.08 });
  for (let i = 0; i < 3; i++) { const cx = bay * i + bay / 2, aw = 34, top = 44;
    for (let y = top - aw; y < h - 36; y++) for (let x = cx - aw; x < cx + aw; x++) { const inside = y >= top || (x + 0.5 - cx) ** 2 + (y + 0.5 - top) ** 2 < aw * aw; if (inside) I.px(Math.floor(x), y, 0); }
    for (let a = 180; a <= 360; a += 2) { const t = (a * Math.PI) / 180; I.rect(Math.round(cx + Math.cos(t) * (aw + 2)) - 1, Math.round(top + Math.sin(t) * (aw + 2)) - 1, 3, 3, AS[5]); }
    const ky = top - aw - 6; I.poly([[cx - 8, ky - 6], [cx + 8, ky - 6], [cx + 6, ky + 12], [cx - 6, ky + 12]], AS[5]); I.rect(Math.round(cx) - 1, ky - 3, 2, 12, FIRE.c[2]); I.rect(Math.round(cx) - 3, ky + 1, 6, 2, FIRE.c[2]); }
  I.rect(0, h - 40, w, 6, AS[5]); I.rect(0, h - 40, w, 2, AS[6]);
  for (let x = 6; x < w; x += 14) { I.rect(x, h - 34, 8, 26, AS[3]); I.rect(x + 1, h - 30, 6, 16, AS[4]); I.rect(x, h - 34, 8, 2, AS[2]); }
  I.rect(0, h - 8, w, 8, AS[4]); I.rect(0, h - 8, w, 2, AS[5]);
  return I;
}
// a floating ward-stone that is a ledge: a flat-topped slab, its top lit, a glyph on its face, tapering under to a point,
// the ward that holds it up a faint glow beneath; w px wide, its top at the origin
function perch(w) {
  const I = new Img(w + 8, 96), cx = (w + 8) / 2, R = FIRE.c;
  I.poly([[4, 2], [w + 4, 2], [w + 2, 22], [cx + w * 0.22, 46], [cx, 64], [cx - w * 0.22, 46], [6, 22]], (x, y) => tone(AS, 0.5 - (y / 64) * 0.3 + (x - cx) / w * 0.18 + ((y > 22) ? -0.08 : 0)));
  I.rect(4, 2, w, 3, AS[7]); I.rect(4, 5, w, 1, AS[5]); I.rect(6, 21, w - 4, 2, AS[2]);
  I.rect(Math.round(cx) - 1, 28, 2, 14, R[3]); I.rect(Math.round(cx) - 5, 32, 10, 2, R[3]); I.rect(Math.round(cx) - 4, 38, 2, 2, R[3]); I.rect(Math.round(cx) + 2, 38, 2, 2, R[3]);
  I.outline(INK0);
  glow(I, cx, 70, w * 0.3, [R[0], R[1], R[2]], { ry: 16, k: 0.6 });
  return I;
}
// the far Rise against the night: towers, spires and domes of the hill in the sky's own dark, a few oriels lit with
// frost glass, the wards on the farthest spires as small cold glints (2 x 2, never single pixels)
function skyline(w, h, seed) {
  const I = new Img(w, h), S = AR.sky, D0 = S[0], D1 = S[1];
  // the hill's shoulder
  for (let x = 0; x < w; x++) { const g = Math.round(h - 70 - Math.sin((x / w) * Math.PI * 2 + seed) * 18 - Math.sin(x / 37 + seed) * 6); I.rect(x, g, 1, h - g, D0); }
  for (let i = 0; i < 14; i++) {
    const tx = Math.round(hash(i, 1, seed) * (w - 30)) + 15, tw = 12 + Math.round(hash(i, 2, seed) * 22), th = 70 + Math.round(hash(i, 3, seed) * 150), top = h - th, far = hash(i, 4, seed) < 0.45, c = far ? D1 : D0;
    I.rect(tx - (tw >> 1), top, tw, th, c);
    const kind = hash(i, 5, seed);
    if (kind < 0.5) I.poly([[tx - (tw >> 1) - 3, top], [tx + (tw >> 1) + 3, top], [tx, top - tw * 1.8]], c);
    else if (kind < 0.75) I.ellipse(tx, top, (tw >> 1) + 2, (tw >> 1) + 2, (x, y) => (y <= top ? c : 0));
    else for (let x = tx - (tw >> 1); x < tx + (tw >> 1); x += 5) I.rect(x, top - 4, 3, 4, c);
    if (kind < 0.5 && hash(i, 6, seed) > 0.4) I.rect(tx - 1, Math.round(top - tw * 1.8) - 4, 2, 2, FIRE.c[2]);
    for (let j = 0; j < 4; j++) { const wy = top + 14 + j * 22; if (wy > h - 60) break; if (hash(i, j + 9, seed) > 0.55) { I.rect(tx - 2, wy, 3, 5, ICE[2]); I.rect(tx - 2, wy, 3, 2, ICE[4]); } }
  }
  return I;
}

// the night over the Rise, a strip that tiles (its cloud bands run in whole waves across its width), the stars 2 x 2
function night(w, h, seed) {
  const I = new Img(w, h), S = AR.sky, TW = Math.PI * 2 / w;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const t = y / h, band = Math.max(0, 1 - Math.abs(t - 0.6) * 4.5), cl = Math.sin(x * TW + y / 23 + seed) * 0.5 + Math.sin(x * TW * 3 - y / 11) * 0.3 + Math.sin(x * TW * 2 + y / 7) * 0.2;
    I.px(x, y, dith(S, 0.08 + t * 0.4 + cl * band * 0.22, x, y));
  }
  for (let i = 0; i < Math.round((w * h) / 2600); i++) { const x = Math.floor(hash(i, 3, seed) * (w - 2)), y = Math.floor(hash(i, 7, seed) * h * 0.5); I.rect(x, y, 2, 2, hash(i, 9, seed) > 0.75 ? ICE[4] : S[5]); }
  return I;
}

export function bakeArena() {
  const list = [];
  list.push(['sky', night(256, 768, 2), 128, 768]);
  list.push(['skyline', skyline(640, 300, 5), 320, 300]);
  list.push(['tower', tower(96, 520, 3), 68, 640]);
  list.push(['tower2', tower(76, 400, 7), 58, 520]);
  list.push(['observatory', observatory(), 115, 260]);
  list.push(['loggia', loggia(), 160, 210]);
  list.push(['perch', perch(112), 60, 2]);
  return bakeAtlas(list);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const out = process.argv[2] || '/tmp/boss_magesrise', pk = pack();
  console.log('atlas', ...pk.sheet(`${out}/sheet.png`, 2, 1500));
  const a = bakeArena().build(); a.img.save(`${out}/arena.png`, 1); console.log('arena', a.img.w, a.img.h);
}
