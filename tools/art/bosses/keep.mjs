// The Three Heralds and the Black Seneschal, boss of the Castle Keep. The heralds come first, three tall armoured
// criers in the keep's tabards (gules, vert and sable), each in the helm of his office (an armet, a sallet and bevor,
// a hounskull) plumed from a gilt crest tube, with the tool of his office: the red one a clarion with its banner and a
// heater on his back, the green one a lance with its pennon, the black one a halberd. When the last falls the one
// they announced comes down: the Black Seneschal, steward of the castle, half as tall again as a man, in blued black
// plate under a black robe of office and a gold chain, a white face that is a mask, a tall black hat, and his rod of
// office: a black staff with a bell of gold for a head. Inside the armour there is nobody.
// The heralds stand on the Red Vigil's plate rig (the one Caldris is built on) and are finished with the boss forge:
// see "the three heralds" below. The Seneschal keeps the armoured rig that follows (at 1.6 times a man's size); his
// rod is painted in his hand.
//   node tools/art/bosses/keep.mjs [outDir]   writes the contact sheet
import { Img, C, clamp, lerp, hash, bayer, Frame, ribbon, LIGHT, ikp, add, sub, len, tone, lit, unit, perp, mid, seg, rib, orb, glow, dissolve, Pack } from './_kit4.mjs';
import { ENV as E, BOSSES_4 as B4, PHOBOS as PH, HERO } from '../palette.mjs';
import { Frame as RigFrame, dir } from '../rig.mjs';
import { grid } from '../px.mjs';
import { plateRig, FG, snapU, fanOf } from '../foes/_plate.mjs';
import { joint, sculpt, trim as gild, rivets, engrave, blade, haft, pommel, drape, lathe, inlay, rim as moon, despeckle, crumble, arc } from './_forge.mjs';

const ID = 'keep', GOLD = E.gold, PLATE = E.iron, BLACK = B4.blackPlate, SABLE = B4.sable, MASK = E.marble, WOOD = E.wood, VIO = E.glassV;
const rot = (v, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
const heading = (deg) => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];

// ------------------------------------------------------------------------------------------------ the armoured rig
// The Seneschal's (it once carried the heralds too, hence its who). p: who ('sen'), lean, cr (crouch), st (stride), aN / aF (hand targets), wpn (the weapon's
// heading in deg, 0 forward, -90 up), wp ('rest' etc. per weapon), mouth (the clarion to his lips), dis (dissolve), void
function armoured(p) {
  const sen = p.who === 'sen', K = sen ? 1.6 : 1, FW = sen ? 354 : 192, FH = sen ? 230 : 130, OX = FW >> 1, OY = FH - 10;
  const F = new Frame(FW, FH, OX, OY), T = (q) => F.P([q[0] * K, q[1] * K]), W = (w) => w * K;
  const PL = sen ? BLACK : PLATE, TAB = SABLE, cr = p.cr || 0, st = p.st || 0;
  const hip = [0, -40 + cr], B = (v) => add(hip, rot(v, p.lean || 0)), chest = B([2, -22]), neck = B([3, -34]), head = B([4, -42]);
  const shN = B([5, -30]), shF = B([-4, -31]);
  const arm = (sh, tgt, bend) => { const r = ikp(sh, tgt, 13, 13, bend); return { sh, el: r.mid, wr: r.end, u: unit(r.mid, r.end) }; };
  const aN = arm(shN, p.aN || [12, -22], p.bN ?? 1), aF = arm(shF, p.aF || [-6, -20], p.bF ?? 1);
  const legOf = (side) => { const s = side * st, hj = add(hip, [side > 0 ? 3 : -3, 1]), foot = [s * 10 + (side > 0 ? 2 : -3), -Math.max(0, -s) * 4], r = ikp(hj, add(foot, [0, -2]), 20, 19, -1); return { hj, kn: r.mid, an: r.end, foot }; };
  const lN = legOf(1), lF = legOf(-1);
  const plate = (R, b = 0) => (s, u, x, y, nx, ny) => tone(R, lit(s, nx, ny) + b + (Math.abs(s) < 0.18 ? 0.14 : 0), s > 0.7 ? -1 : 0);   // a ridge down the middle
  const leg = (L, l, far) => { const b = far ? -0.26 : 0; seg(L, T(l.hj), T(l.kn), W(12), W(10), PL, b); orb(L, ...T(l.kn), W(5.4), W(5), PL, b + 0.1); seg(L, T(l.kn), T(l.an), W(9.5), W(7.5), PL, b);
    ribbon(L, [T(add(l.an, [-3, -1])), T(add(l.foot, [8, 0]))], [W(8), W(5.6)], plate(PL, b - 0.06)); };
  const weapon = (L, far) => {
    const h = add(aN.wr, aN.u, 2), d = heading(sen ? Math.min(p.wpn ?? -80,Math.asin(clamp((-h[1]-10)/59,0,1))*180/Math.PI) : p.wpn ?? -80), n = perp(d), Pq = (a, b) => T(add(add(h, d, a), n, b));
    {   // the rod of office: a black staff, gilt bands, and a bell of gold for its head
      ribbon(L, [Pq(-22, 0), Pq(46, 0)], [W(2.6), W(2.4)], (s) => BLACK[s < 0 ? 5 : 2]);
      for (const a of [-12, 10, 30]) { const q = Pq(a, 0); L.rect(Math.round(q[0]) - 2, Math.round(q[1]) - 2, 4, 4, GOLD[3]); }
      const bc = add(add(h, d, 50), [0, 0]); ribbon(L, [T(add(bc, d, -3)), T(add(bc, d, 9))], [W(5), W(11)], (s, u, x, y, nx, ny) => tone(GOLD, lit(s, nx, ny) + 0.05, u > W(10) ? -2 : 0));
    }
  };
  // order: far leg, far arm, (weapon behind when held back), body, near leg, head, near arm, weapon
  F.part((L) => { leg(L, lF, true); seg(L, T(aF.sh), T(aF.el), W(9), W(8), PL, -0.3); seg(L, T(aF.el), T(aF.wr), W(8), W(6.5), PL, -0.3); orb(L, ...T(add(aF.wr, aF.u, 2)), W(4.4), W(4.4), PL.slice(0, 4), -0.1); }, { sep: E.sky[0] });
  if (p.back) F.part((L) => weapon(L, true), { sep: E.sky[0] });
  F.part((L) => {
    if (sen) {   // the robe of office: from the shoulders to the ankles, open over the plate legs, gold at its hem
      const hem = add(hip, [-5 - st * 2, 39 - cr]); ribbon(L, [T(add(neck, [-3, 2])), T(add(hip, [-4, 0])), T(hem)], [W(24), W(32), W(46)], (s, u, x, y, nx, ny) => (u > W(70) - cr * K ? GOLD[3] : tone(BLACK, lit(s, nx, ny) + Math.sin(s * 7 + u * 0.1) * 0.12 - 0.06)), { flat: true });
    }
    // the cuirass and the tabard over it: the device of his house on the breast (the Seneschal's: a gold bell)
    ribbon(L, [T(add(hip, [0, 2])), T(chest), T(neck)], [W(19), W(23), W(17)], plate(PL, 0.02));
    ribbon(L, [T(add(hip, [0, 17])), T(add(hip, [1, 0])), T(add(chest, [1, 3]))], [W(22), W(21), W(19)], (s, u, x, y, nx, ny) => { const v = lit(s, nx, ny); return u > W(22) && hash(x >> 1, 5) > 0.6 ? 0 : tone(TAB, v - 0.04 + Math.sin(s * 5) * 0.08, s > 0.8 ? -1 : 0); }, { flat: true });
    const dv = T(add(chest, [1, 4])); if (sen) { L.ellipse(dv[0], dv[1], W(2.6), W(3), (x, y, u, v) => GOLD[u + v < 0 ? 5 : 3]); } else { L.rect(Math.round(dv[0] - W(2)), Math.round(dv[1] - W(2)), Math.round(W(4)), Math.round(W(4)), GOLD[4]); L.rect(Math.round(dv[0] - W(1)), Math.round(dv[1] - W(1)), Math.round(W(2)), Math.round(W(2)), TAB[1]); }
    ribbon(L, [T(add(hip, [-7, 0])), T(add(hip, [7, -1]))], [W(3), W(3)], (s) => (sen ? GOLD : E.wood)[s < 0 ? 4 : 2], { flat: true });   // the belt
    orb(L, ...T(add(shN, [-1, -1])), W(8), W(6.4), PL, 0.06); if (sen) { const q = T(add(shN, [-1, 4])); ribbon(L, [[q[0] - W(7), q[1]], [q[0] + W(7), q[1]]], [W(2), W(2)], (s2) => GOLD[s2 < 0 ? 4 : 2], { flat: true }); }   // the pauldron
    if (sen) for (let i = 0; i <= 6; i++) { const q = T(add(add(neck, [-6, 2]), [i * 2.2, Math.sin((i / 6) * Math.PI) * 6])); L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3, GOLD[i & 1 ? 3 : 5]); }   // the chain of office
  }, { sep: E.sky[0] });
  F.part((L) => leg(L, lN, false), { sep: E.sky[0] });
  F.part((L) => {
    const c = T(head);
    if (sen) {   // a deep black hood, a gold circlet, and in it a white mask with nothing behind its eyes
      ribbon(L, [T(add(neck, [-7, 4])), T(add(neck, [-9, -10]))], [W(14), W(20)], (s, u) => (u > W(12) ? GOLD[s < 0 ? 4 : 3] : tone(BLACK, 0.4 - s * 0.2)), { flat: true });   // the high collar
      orb(L, c[0], c[1], W(5.6), W(6.4), MASK.slice(2), 0.05);
      L.rect(Math.round(c[0] + W(0.6)), Math.round(c[1] - W(1.4)), Math.round(W(2.4)), 2, E.sky[0]); L.rect(Math.round(c[0] + W(3.4)), Math.round(c[1] - W(1.4)), Math.round(W(1.4)), 2, E.sky[0]);
      if (p.eyes) { L.px(Math.round(c[0] + W(1.6)), Math.round(c[1] - W(1.4)), VIO[5]); L.px(Math.round(c[0] + W(4)), Math.round(c[1] - W(1.4)), VIO[5]); }
      L.rect(Math.round(c[0] + W(1.4)), Math.round(c[1] + W(2.6)), Math.round(W(2.6)), 1, MASK[3]);
      const ring = (L2, pts, ws) => ribbon(L2, pts, ws, (s, u, x, y, nx, ny) => tone(BLACK, lit(s, nx, ny) + 0.1, s < -0.7 ? 1 : 0));
      ring(L, [T(add(head, [-6, 6])), T(add(head, [-5, -4])), T(add(head, [-9, -13])), T(add(head, [-15, -16]))], [W(12), W(15), W(9), W(2)]);   // the hood, its point falling back
      ribbon(L, [T(add(head, [-6, -6])), T(add(head, [5, -7]))], [W(2.4), W(2.4)], (s) => GOLD[s < 0 ? 5 : 3], { flat: true });              // the circlet
    }
  }, { sep: E.sky[0], sepAll: true });
  F.part((L) => { seg(L, T(aN.sh), T(aN.el), W(9.5), W(8.5), PL, 0); orb(L, ...T(aN.el), W(4.6), W(4.2), PL, 0.12); seg(L, T(aN.el), T(aN.wr), W(8.5), W(7), PL, 0);
    orb(L, ...T(add(aN.wr, aN.u, 2)), W(4.6), W(4.6), PL, 0.04); }, { sep: E.sky[0], sepAll: true });
  if (!p.back) F.part((L) => weapon(L, false), { sep: E.sky[0], sepAll: true });
  F.finish();
  if (p.ring) glow(F.img, ...T(add(add(aN.wr, heading(p.wpn ?? -80), 52), [0, 0])), W(12), [GOLD[1], GOLD[2], GOLD[3]], { k: 0.6 });
  if (p.void) { const c = T(head); glow(F.img, c[0], c[1] - W(4), W(16), [VIO[0], VIO[1], VIO[2]], { k: 0.5 }); }
  if (p.dis) dissolve(F.img, p.dis, sen ? 11 : 4);
  const hd = heading(p.wpn ?? -80); Object.assign(F, { hand: [aN.wr[0] * K, aN.wr[1] * K], tip: add([aN.wr[0] * K, aN.wr[1] * K], hd, (p.who === 'red' ? 30 : p.who === 'sen' ? 52 : 54) * K), head: [head[0] * K, head[1] * K] });
  return F;
}

// ------------------------------------------------------------------------------------------------ what they send
// a blast of the clarion: three sound-arcs, the shape a ")" travelling forward
function blast(k, f) { const r = 8 + k * 5, img = new Img(r + 8, r * 2 + 8); for (let a = -70; a <= 70; a += 3) { const q = heading(a), x = Math.round(4 + q[0] * r - r * 0.55), y = Math.round(r + 4 + q[1] * r); img.rect(x, y, 2, 2, (a + f * 9) % 30 < 15 ? GOLD[5] : GOLD[3]); } return img; }
// an edict: a glyph of the castle's law burning violet, four of them
function glyph(k, f) { const img = new Img(18, 18), c = 9, R = f ? [VIO[3], VIO[5]] : [VIO[2], VIO[4]], L = (a, b, x2, y2) => img.line(a, b, x2, y2, R[1]);
  if (k === 0) { L(4, 3, 14, 3); L(9, 3, 9, 15); L(5, 15, 13, 15); } else if (k === 1) { L(4, 4, 14, 14); L(14, 4, 4, 14); L(9, 2, 9, 16); } else if (k === 2) { L(9, 2, 15, 9); L(15, 9, 9, 16); L(9, 16, 3, 9); L(3, 9, 9, 2); } else { L(3, 5, 15, 5); L(3, 13, 15, 13); L(6, 5, 12, 13); }
  const o = Img.from ? null : null; glow(img, c, c, 9, [VIO[0], VIO[1]], { k: 0.5, ph: f }); return img; }
function wave(f, dark) { const img = new Img(30, 26), R = dark ? VIO : E.stone; for (let x = 0; x < 30; x += 2) { const h = Math.round((f ? 20 : 13) * Math.sin(((x + 2) / 32) * Math.PI) * (0.7 + 0.3 * hash(x >> 1, f, 8))); for (let y = 0; y < h; y++) img.rect(x, 25 - y, 2, 1, y > h - 3 ? R[5] : R[y > h / 2 ? 3 : 2]); } img.outline(E.sky[0]); return img; }
function bellRing(r, f) { const img = new Img(r * 2 + 6, Math.round(r * 0.6) + 8), cx = r + 3, cy = Math.round(r * 0.3) + 4; for (let a = 0; a < 360; a += 2) { const q = heading(a), x = Math.round(cx + q[0] * r), y = Math.round(cy + q[1] * r * 0.3); if ((a + f * 20) % 40 < 26) img.rect(x, y, 2, 2, q[1] > 0 ? GOLD[4] : GOLD[2]); } return img; }
function puff(r, f) { const img = new Img(r * 2 + 4, r * 2 + 4), c = r + 2; img.ellipse(c, c, r, r, (x, y, u, v) => (bayer(x + f, y) > (1 - Math.hypot(u, v)) * 1.7 ? 0 : VIO[v < 0 ? 1 : 0])); return img; }
// the empty armour on the floor: plates, the mask, the hat, the rod with its bell
function heap() { const F = new Frame(200, 50, 100, 44), T = (q) => F.P(q); F.part((L) => {
  rib(L, [T([-60, -6]), T([-10, -10]), T([50, -5])], [10, 16, 9], BLACK, 0); ribbon(L, [T([-80, -3]), T([70, -3])], [4, 4], (s) => BLACK[s < 0 ? 4 : 2]); ribbon(L, [T([64, -8]), T([80, -6])], [9, 15], (s) => GOLD[s < 0 ? 4 : 2]);
  orb(L, ...T([20, -16]), 9, 8, MASK.slice(2), 0); const m = T([20, -16]); L.rect(m[0] - 4, m[1] - 2, 3, 2, E.sky[0]); L.rect(m[0] + 2, m[1] - 2, 3, 2, E.sky[0]);
  rib(L, [T([-30, -14]), T([-42, -24])], [16, 18], BLACK, 0.05); for (let i = 0; i < 8; i++) { const q = T([-20 + i * 6, -3 + (i & 1)]); L.rect(q[0], q[1], 3, 3, GOLD[i & 1 ? 3 : 5]); } }); F.finish(); return F; }

// ================================================================================================ the three heralds
// Each herald stands on the plate rig of the Red Vigil (tools/art/foes/_plate.mjs, the rig Caldris is built on): a
// skeleton measured off Straker and grown HK times (no pixel is scaled), plates drawn in the space of the bone they
// ride on in hard bands, gauntlets, sabatons and the helm pixelled by hand as grids. What is his own is laid on with the
// forge: the helm of his office, a plume in his colours rising out of the gilt tube on its crown, the herald's tabard
// (a front and a back panel of matte cloth a step under the plate, open at the side where the cuirass shows, a gilt
// edge, the skirts falling to the knee with the castle's bell on them), a layered near shoulder and the tool of his
// office, built piece by piece: a gilt clarion with its banner in the keep's arms and a heater shield slung at his back
// (gules), a lance with its vamplate and pennon (vert), a halberd with its axe, beak, langets and spike (sable). His
// smears are hard bands of the hero's smear ramp, and lie where his blow is live.
const HK = 1.5, HH = 45, LACQ = [...PH.blood, E.flame[4]], VOIDK = C('#0e0814');
const HPAL = { g: GOLD[2], h: GOLD[3], G: GOLD[4], H: GOLD[5], k: VOIDK, c: VIO[2], e: VIO[4], E: VIO[5] };
// the helms, facing right: 0-6 the metal's steps, g h G H gilt, k the dark of the slits, c e E the light inside.
// at: where the neck goes in (on the last row); mt: the top of the plume's tube
const HELM = {
  red: { at: [7, 16], mt: [4, 0], g: [   // an armet: a high lacquered skull, the gilt brow, a beaked visor with its sight and breaths
    '....gH',
    '....gh',
    '...2gh3445',
    '..123345565',
    '.1223345566',
    '1223334455655',
    '12233334445554',
    '122333333444455',
    '1222hhhhhhhhGGH',
    '1222gkkkkkkkkceE',
    '12223344444555556',
    '01223g33344445556',
    '.0122g33333k4k4k4',
    '..1122233333k3k3',
    '...11222233333',
    '...1gggggghGg',
    '....1222221'] },
  vert: { at: [9, 16], mt: [7, 0], g: [   // a sallet sweeping back to its tail, the sight across it, a gilt rim; a bevor up to the sight
    '.......gH',
    '.......gh',
    '.....23gh44',
    '...223344555',
    '..12233445555',
    '.122333344455',
    '.1223333334445',
    '1122333kkkkkceE',
    '1223333333334455',
    '12233333333333445',
    'gggggggghhhhGGGGH',
    '.....2hhhhhhhhGG',
    '.....1233334445556',
    '.....1223333444555',
    '.....122333344455',
    '......1222233334',
    '.......11222221'] },
  sable: { at: [6, 16], mt: [2, 0], g: [   // a hounskull bascinet: the skull drawn up to a peak at the back, the long snout full of breaths, the aventail
    '..gH',
    '..gh',
    '..2455',
    '.12345',
    '.1233455',
    '12233344555',
    '122333334455',
    '1223333333455',
    '12233kkkkkkceE',
    '1223gh33444455556',
    '12233g3333444455556',
    '1223333k4k4k4k456',
    '.122333333k3k3k4',
    '.12332332332333',
    '.1223223223223',
    '.123323323323',
    '.ggggggggGGGg'] },
};
const MOUTH = { red: [7, -5], vert: [7, -4], sable: [8, -5] };   // the breaths of the visor, from the top of the neck
// the castle's bell, the device every herald wears (and a small one for the banner), pixelled by hand
const BELL = grid(['..hg..', '.gHGg.', '.gGHg.', '.gGHg.', 'gGGGHg', 'gHHHHG', '.hhhh.', '..gh..'], { g: GOLD[1], h: GOLD[2], G: GOLD[3], H: GOLD[4] });
const BELLS = grid(['.hg.', 'gHGg', 'gGHg', 'hGHh', '.gh.'], { g: GOLD[1], h: GOLD[2], G: GOLD[3], H: GOLD[4] });
const HERALD = {
  red: { M: LACQ, tab: FG.wine, tb: 2, plume: FG.plume, pad: 0.92 },
  vert: { M: FG.steel, tab: E.grass, tb: 3, plume: E.grass, pad: 0.86 },
  sable: { M: [...FG.black.slice(1), FG.steel[6]], tab: B4.sable, tb: 1, plume: FG.porcelain, pad: 1.02 },
};
const angOfU = (u) => (Math.atan2(u[0], u[1]) * 180) / Math.PI;
const R0 = (q) => [Math.round(q[0]), Math.round(q[1])];
// a band of plume, horsehair or cloth along a line: its tone across it by which way that side faces the light
function lock(L, pts, ws, R, base) {
  ribbon(L, pts, ws, (s, u, x, y, nx, ny) => { const f = (nx * LIGHT[0] + ny * LIGHT[1]) * s; return R[clamp(base + (f > 0.42 ? 2 : f > 0 ? 1 : f < -0.5 ? -1 : 0), 0, R.length - 1)]; }, { flat: true });
}
// the plume, out of its tube and falling back; wind > 0 lays it back (it lags him)
const PLUMES = {
  red: [{ p: [[0, 1], [0, -6], [-5, -12], [-13, -14], [-20, -10], [-23, -4]], w: [3, 5, 6, 5, 3, 1], b: 1 },
    { p: [[0, 1], [1, -7], [-2, -14], [-9, -17], [-16, -16], [-21, -12]], w: [3, 4, 6, 5, 3, 1], b: 2 },
    { p: [[0, 1], [1, -8], [2, -15], [-2, -19], [-8, -19], [-12, -16]], w: [2, 4, 5, 4, 2, 1], b: 3 }],
  vert: [{ p: [[0, 1], [-1, -5], [-6, -9], [-12, -9], [-15, -6]], w: [2, 4, 5, 3, 1], b: 2 },
    { p: [[0, 1], [1, -6], [-2, -11], [-8, -13], [-12, -11]], w: [2, 4, 5, 3, 1], b: 3 }],
  sable: [{ p: [[0, 1], [-3, -3], [-9, -3], [-15, 2], [-19, 10], [-21, 19]], w: [3, 4, 4, 4, 3, 1], b: 2 },
    { p: [[0, 1], [-1, -6], [-6, -9], [-12, -8], [-17, -3], [-20, 3]], w: [3, 4, 4, 3, 2, 1], b: 2 },
    { p: [[0, 1], [-2, -4], [-7, -5], [-11, -1], [-12, 6], [-10, 13]], w: [2, 3, 4, 3, 2, 1], b: 3 }],
};
function plume(L, ctx, who, root = ctx.T(ctx.head.mt), floor = null) {
  const w = ctx.p.wind || 0, R = HERALD[who].plume;
  for (const k of PLUMES[who]) {
    const n = k.p.length - 1;
    lock(L, k.p.map(([x, y], i) => { const t = i / n, q = [root[0] + x - w * 1.4 * t * t, root[1] + y + Math.abs(w) * 0.4 * t * t];
      return floor === null ? q : [root[0] + x * 1.2 - 1, Math.min(floor - 1 - k.b * 0.6, root[1] + y * 0.22 + t * 3)]; }), k.w, R, k.b);
  }
}
// the tabard over the breast (u up the spine 0..18, v forward; df / db px from the front and the back)
function tabard(q, who) {
  const { u, v, df, db } = q, H = HERALD[who], T = H.tab, t = (i) => T[clamp(H.tb + i, 0, T.length - 1)];
  if (u > 16.2) return undefined;
  if (u > 6.2 && u < 7.7) { if (v > 1.8 && v < 3.8) return GOLD[u > 7 ? 4 : 2]; return E.wood[db < 1 ? 1 : u > 7.2 ? 3 : 2]; }   // the belt, its buckle
  const back = db < 3.4, front = v > 0.2;
  if (!front && !back) return undefined;                                       // the side: the cuirass shows
  if (u > 15.4) return GOLD[df < 3 ? 4 : 2];                                    // the gilt neck of it
  if (front && v < 1.3) return GOLD[u > 11 ? 3 : 2];                            // the gilt edge of the front panel
  if (back) return db > 2.4 ? GOLD[1] : t(db < 1 ? -2 : -1);
  if (df < 1 && u > 8.6) return t(1);                                         // the lit fold of the front edge, one step up
  return t(u < 8.6 || u > 14.6 ? -1 : 0);                                     // matte: in shade where it blouses and under the gilt neck
}
// the skirts of the tabard: the front panel over the thighs, its hem swinging; the back panel behind the legs
function skirtFront(L, ctx, who) {
  const { T, g, p } = ctx, s = p.wind || 0, kn = g.legN.knee, kf = g.legF.knee, lead = Math.max(kn[0], kf[0]), y = Math.max(kn[1], kf[1]) - 6;
  const top = [T(g.at(4, 0.4 * HK)), T(g.at(4, 3 * HK)), T(g.at(4, 5.6 * HK))];
  const hem = [T([g.hip[0] - s * 0.8, y + 1]), T([(g.hip[0] + lead) / 2 + 2 - s * 0.6, y + 3]), T([lead + 4 - s * 0.4, y - 1])];
  const m = drape(L, top, hem, HERALD[who].tab, { folds: 2, depth: 0.32, base: (HERALD[who].tb + 0.5) / HERALD[who].tab.length, trim: GOLD.slice(1, 5), trimW: 2, phase: 0.15 + s * 0.03 });
  const c = R0([(top[1][0] + hem[1][0]) / 2 + 1, (top[1][1] + hem[1][1]) / 2 - 1]); inlay(L, m, (t) => t.blit(BELL, c[0] - 3, c[1] - 4));   // the castle's bell on the skirt
}
function skirtBack(L, ctx, who) {
  const { T, g, p } = ctx, s = p.wind || 0, back = Math.min(g.legN.knee[0], g.legF.knee[0], g.hip[0]), y = Math.max(g.legN.knee[1], g.legF.knee[1]) - 4;
  const top = [T(g.at(5, -5.8 * HK)), T(g.at(5, -3 * HK)), T(g.at(5, 0))];
  const hem = [T([back - 7 - s * 2, y + 2]), T([back - 2 - s * 1.5, y + 4]), T([back + 3 - s, y + 2])];
  drape(L, top, hem, HERALD[who].tab, { folds: 2, depth: 0.3, base: (HERALD[who].tb - 0.4) / HERALD[who].tab.length, trim: GOLD.slice(0, 4), trimW: 2, phase: 0.4 + s * 0.04 });
}
// the heater shield slung at the red herald's back by its guige, its face turned to us: the castle's arms, sable, a bell or
function heater(L, ctx) {
  const { T, g, p } = ctx, J = joint(T(g.at(16.5, -9 * HK)), -(p.lean || 0) * 0.7 + 8, 3);
  const face = [[-11, -7], [-12, 0], [-11, 7], [-2, 9], [8, 8], [14, 4], [19, 0], [14, -4], [8, -8], [-2, -9]];   // s down the shield, t toward his back
  sculpt(L, J.pts(face.map(([s, t]) => [s + 1, t + 1.6])), E.iron, { bevel: 1, base: 0.26, contrast: 0.3 });
  const m = sculpt(L, J.pts(face), B4.sable, { bevel: 2, base: 0.42, dome: 0.3, contrast: 0.46 });
  gild(L, m, GOLD, { w: 2, base: 0.5 });
  const c = R0(J.at(2, 1)); inlay(L, m, (t) => t.blit(BELL, c[0] - 3, c[1] - 4));
  engrave(L, [J.at(9, -4), J.at(12, -1)], B4.sable, m, { dark: 0, light: 4 });
}
// the near shoulder lapped in two lames under its cop (the rig gilds the cop; gilt on the lames too knots up at this
// size); a cop and a gilt lame on the near knee
const pl8 = (L, J, pts, R, o = {}) => sculpt(L, J.pts(pts), R, { spec: true, bevel: 1.8, base: 0.49, dome: 0.18, core: true, contrast: 0.52, ...o });
function nearPlates(L, ctx, who) {
  const { T, g, p } = ctx, M = HERALD[who].M, J = joint(T(g.shN), 90 - (p.lean || 0) * 0.6), big = HK * 1.06 * HERALD[who].pad * (p.pz || 1);
  for (let n = 1; n >= 0; n--) {
    const q = J.sub(-1 - n, n * 2.2, 4 * n), r = 3 * big;
    pl8(L, q, [[-r - 2, 2], [-r, -4], [-2, -6], [3, -4.6], [r, 0], [2, 2.4], [-r, 4.6]], M);
  }
  const kn = joint(T(g.legN.knee), 90);
  pl8(L, kn, [[-2.4, -2.4], [1.8, -3], [4.8, 0], [0, 3.6], [-2.4, 1.8]], M, { bevel: 1.2 });
  const shin = joint(T(g.legN.knee), angOfU(sub(g.legN.ankle, g.legN.knee)));
  pl8(L, shin, [[2, -2], [3.4, 0.6], [2, 2.4], [4, 2.4], [4.6, 0.6], [3.4, -2]], GOLD, { bevel: 0.8 });
}
// ---- the tools of their offices, each in its own frame from the near fist (s toward the business end, t across)
function clarion(L, J, p) {   // the mouthpiece behind the fist, a knop under it, ferrules, the flared bell; the banner under the tube
  const fl = p.flap || 0, wd = p.wind || 0, dn = J.n[1] >= 0 ? 1 : -1, hang = Math.abs(J.u[0]) > 0.5;
  if (hang) {
    const top = [J.at(-2, dn * 1.6), J.at(5, dn * 1.6), J.at(12, dn * 1.6)];
    const hem = top.map((q, i) => [q[0] - wd * (0.5 + i * 0.4) - fl * (i - 1) * 0.5, q[1] + [8, 6, 9][i] + (i === 2 ? fl * 0.6 : 0)]);
    const bm = drape(L, top, hem, B4.sable, { folds: 2, depth: 0.34, base: 0.46, trim: GOLD.slice(1, 5), trimW: 2, phase: 0.2 + fl * 0.1, rag: 0 });
    const bc = R0([(top[1][0] + hem[1][0]) / 2, (top[1][1] + hem[1][1]) / 2]); inlay(L, bm, (t) => t.blit(BELLS, bc[0] - 2, bc[1] - 2));
  }
  haft(L, J, -13, 13, 1.1, GOLD, { bands: [-10, -3, 8], bandR: GOLD, bandW: 1 });
  sculpt(L, J.pts(lathe([[-16, 1.1], [-15, 2], [-13.6, 1]])), GOLD, { bevel: 1, base: 0.5, spec: true });
  pommel(L, J, 2.4, 2, GOLD);
  const bell = sculpt(L, J.pts(lathe([[12, 1.1], [16, 1.7], [19, 2.7], [21, 4], [22.6, 5.2]])), GOLD, { bevel: 1.3, base: 0.56, spec: true, specAt: 0.78 });
  engrave(L, [J.at(19.4, -2.4), J.at(19.4, 2.4)], GOLD, bell, { dark: 1, light: 4 });
}
function lance(L, J, p) {   // the pennon (behind the shaft), ash shaft, a leaf head on its socket, the vamplate before the fist
  const r = p.reach ?? 72, b = 108 - r, fl = p.flap || 0, wd = p.pw ?? p.wind ?? 0, up = J.n[1] <= 0 ? 1 : -1;
  // the pennon: a swallow-tail on the side of the shaft that hangs down and back, streaming back as the wind takes it
  const nb = (J.n[0] * (wd >= 0 ? -0.6 : 0.6) + J.n[1] * 0.8 >= 0 ? 1 : -1), side = (q, w) => J.at(q, nb * w), Wd = 13 + fl * 0.5, tr = wd >= 0 ? 2 + wd * 1.3 : wd * 1.3;
  const top = [side(r - 25, 1.2), side(r - 19.5, 1.2), side(r - 14, 1.2)], bk = (q, w, t) => [q[0] + J.n[0] * nb * w - t, q[1] + J.n[1] * nb * w + (w > 6 ? 1 : 0)];
  const hem = [bk(top[0], Wd, tr + 2 + fl * 0.4), bk(top[1], Wd * 0.62, tr), bk(top[2], Wd + 1, tr + 4 - fl * 0.4)];
  hem[0] = add(hem[0], sub(hem[1], hem[0]), 0.2); hem[2] = add(hem[2], sub(hem[1], hem[2]), 0.2);
  drape(L, top, hem, E.grass, { folds: 2, depth: 0.36, base: 0.6, trim: GOLD.slice(1, 5), trimW: 1, phase: fl * 0.12 });
  haft(L, J, -b, r - 12, 1.4, E.wood, { bands: [-b + 1.4], bandR: E.iron });
  sculpt(L, J.pts(lathe([[r - 15, 1.5], [r - 13, 1.8], [r - 12, 1.2]])), E.iron, { bevel: 1, base: 0.5, spec: true });
  blade(L, J, r - 12.5, r, 2.6, FG.steel, { tip: 6, taper: 0.9 });
  sculpt(L, J.pts(lathe([[0.4, 4.6], [1.2, 4.8], [4, 3], [7.6, 1.5]])), GOLD, { bevel: 1.3, base: 0.5, dome: 0.2, spec: true });   // the vamplate
}
function halberd(L, J, p) {   // the ash haft with langets; the axe on the edge side, its two horns; the beak behind; the spike
  const r = p.reach ?? 80, b = 112 - r, I = FG.steel, h = r - 26;          // h: where the head sits
  haft(L, J, -b, h + 8, 1.5, E.wood, { bands: [-b + 1.4, h - 12, h - 7], bandR: E.iron });
  for (const t of [-1.6, 1.6]) sculpt(L, J.pts([[h - 4, t * 0.7], [h + 9, t * 0.7], [h + 9, t * 1.6], [h - 4, t * 1.4]]), E.iron, { bevel: 0.8, base: 0.42 });
  const ax = sculpt(L, J.pts([[h - 1, 1.2], [h - 3, 4], [h - 7, 10.6], [h - 3, 10.2], [h + 2, 11.3], [h + 7, 11.3], [h + 12, 10.2], [h + 15.4, 11.6], [h + 11.4, 5.6], [h + 9.4, 2.6], [h + 8.4, 1.2]]), I, { bevel: 1.2, base: 0.55, contrast: 0.5 });
  engrave(L, [J.at(h - 6, 10.4), J.at(h - 2, 10.6), J.at(h + 2, 11), J.at(h + 7, 11), J.at(h + 12, 10.2), J.at(h + 15, 11.2)], I, ax, { dark: 6, lip: false });   // the ground edge
  engrave(L, [J.at(h - 2, 9), J.at(h + 2, 9.8), J.at(h + 7, 9.8), J.at(h + 11, 9)], I, ax, { dark: 5, lip: false });
  engrave(L, [J.at(h + 1, 3), J.at(h + 8, 3)], I, ax, { dark: 1, lip: false });
  sculpt(L, J.pts([[h + 2, -1.2], [h + 3.4, -4.6], [h + 1.2, -9.6], [h + 6.4, -4.8], [h + 8.4, -1.2]]), I, { bevel: 1, base: 0.44, spec: true });
  blade(L, J, h + 8, r, 2.2, I, { tip: 9, taper: 0.85 });
  rivets(L, [J.at(h + 3.4, 1.8)], GOLD, ax);
}
// a hard-edged smear along a path (the forge's smear, without its dithered tail and edge): four bands of the
// smear ramp, the outer ones starting later, so the tail steps in band by band
function hardSmear(L, pts, w, R, side = 1) {
  const n = pts.length - 1; let tot = 0; const acc = [0]; for (let i = 0; i < n; i++) { tot += len(sub(pts[i + 1], pts[i])); acc.push(tot); }
  const wAt = (t) => Math.max(0.8, w * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.5) ** 0.8 * (t > 0.93 ? ((1 - t) / 0.07) * 0.6 + 0.4 : 1));
  for (const [off, k, ci, t0] of [[0, 1, 0, 0.3], [0.24, 0.66, 1, 0.16], [0.36, 0.34, 2, 0.06], [0.47, 0.12, 3, 0]]) {
    const P = pts.map((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], u = unit(a, b), nn = [-u[1] * side, u[0] * side]; return add(q, nn, off * wAt(acc[i] / tot)); });
    ribbon(L, P, pts.map((_, i) => Math.max(ci === 3 ? 1 : 0.8, wAt(acc[i] / tot) * k)), (s2, u) => (u / tot < t0 ? 0 : R[ci]), { flat: true });
  }
}
// the low sweep seen from the side: the axe's edge comes round the near side of him, low over the floor (half an
// ellipse lying on it), to the point before him where the frame holds it
const sweepPath = (o) => Array.from({ length: 17 }, (_, i) => { const th = lerp(o.a0, 0, i / 16) * Math.PI / 180; return add(add(o.end, dir(90), o.rx * (Math.cos(th) - 1)), dir(0), o.ry * Math.sin(th)); });
const TOOL = { red: clarion, vert: lance, sable: halberd }, REACH = { red: 22, vert: 72, sable: 80 };
// a finished herald's last passes before the rig outlines him: the moon along the top of his silhouette, no orphans
function moonlit(fn, o = {}) {
  const fin = RigFrame.prototype.finish, keep = new Set([VIO[2], VIO[4], VIO[5], ...GOLD]);
  RigFrame.prototype.finish = function (q) {
    despeckle(this.img, { keep: (c) => keep.has(c) }); moon(this.img, { up: 1, peak: true, keep: (c) => c === VIO[4] || c === VIO[5] });
    if (o.crumble) this.img = crumble(this.img, o.crumble, this.oy, { spread: 12, cell: 12, seed: 4 });
    if (o.cells) { const im = this.img; for (let y = 0; y < im.h; y++) for (let x = 0; x < im.w; x++) if (hash(x >> 2, (y >> 2) + 97) < o.cells) im.px(x, y, 0); despeckle(im, { keep: (c) => keep.has(c) }); }
    return fin.call(this, q);
  };
  try { return fn(); } finally { RigFrame.prototype.finish = fin; }
}
const RIGS = {};
function heraldRig(who) {
  if (RIGS[who]) return RIGS[who]; const H = HERALD[who], hm = HELM[who];
  return (RIGS[who] = plateRig({ M: H.M, k: HK, wide: HK * 1.06, chest: 1.04, shN: -2.4, shF: 2.6, pauldron: H.pad, pauldronTrim: GOLD, trim: GOLD, rim: 5,
    helm: { g: hm.g, at: hm.at, mt: hm.mt, pal: HPAL }, wlen: REACH[who], frame: [300, 200, 150, 172],
    torso: (q) => tabard(q, who),
    weapon: (L, hand, u, p) => TOOL[who](L, joint(hand, angOfU(u), 0), p),
    crest: (L, ctx) => plume(L, ctx, who),
    looseCrest: (L, ctx) => { const { at, hh, key } = ctx; if (hh.mt) plume(L, ctx, who, [at[0] + hh.mt[0] + 0.5, at[1] + hh.mt[1] + 0.5], key === 'rest' ? ctx.T([0, 0])[1] : null); },
    back: (L, ctx) => { const sw = ctx.p.sweep; if (sw) hardSmear(L, (sw.arc ? arc(sw.arc.c, (t) => lerp(sw.arc.r0, sw.arc.r1, t), sw.arc.a0, sw.arc.a1, 16) : sweepPath(sw)).map(ctx.T), sw.w, HERO.smear, sw.side ?? 1); if (who === 'red' && !ctx.p.noShield) heater(L, ctx); skirtBack(L, ctx, who); },
    skirt: (L, ctx) => skirtFront(L, ctx, who),
    front: (L, ctx) => nearPlates(L, ctx, who) }));
}
// one frame: the pose (feet at y = 0, heights up), its anchors (world space, y down) for the boss module
function herald(who, p0, o = {}) {
  const r = heraldRig(who), p = r.P(p0);
  if (p.toLips) {   // the clarion's mouthpiece to the breaths of his visor
    const g = r.solve(p), hq = add(add(g.neck, g.u2, 0.6), [p.hx || 0, -(p.hy || 0)]), m = add(hq, MOUTH[who]), u = snapU(dir(p.w));
    p.anT = [m[0] + u[0] * 15, -(m[1] + u[1] * 15)];
  }
  const F = moonlit(() => r.figure(p, o), o), g = F.g, u = snapU(dir(p.w ?? 90)), hand = g.armN.hand;
  return { F, hand, tip: p.wn === null ? hand : add(hand, u, p.reach ?? REACH[who]), head: add(g.neck, g.u2, 0.6), p };
}

// ---- the heralds' clips: frame counts and times are the boss module's (src/bosses/keep.js plays them on each
// herald's own clock): idle 2 x 16, walk 4 x 8, the red tell 2 x 8 and blast 2 x 4, the vert tell 2 x 10 and charge
// 4 x 5, the sable tell 2 x 9 and sweep 3 + 10 + 10 (the stroke lands on the middle frame, live ticks 3 to 11), hurt
// 1 x 10, fall 8 10 10 12 (the last two fading)
const STAND = {
  red: { w: 96, anT: [10, 41], afT: [-3, 44], hf: 'open' },
  vert: { w: 166, anT: [11, 49], reach: 70, pw: 1 },
  sable: { w: 180, anT: [12, 52], reach: 62 },
};
const BASE = { hip: [0, HH], lean: 3, curl: 0, tw: 0, ht: 0, hy: 0, fn: [9, 0, 0], ff: [-8, 0, 0], wind: 1, eye: 0, hn: 'fist', hf: 'fist' };
// put the bell of the clarion on the spot the blast leaves from (34 forward, 32 up): the whole figure slides along
const BELL_AT = [36, -33];
function aimBell(p, at) {   // the steepest-to-level angle whose bell comes nearest the spot's height, then the figure slid onto it
  const r = heraldRig('red'), q = r.P({ ...BASE, ...STAND.red, ...p }), g = r.solve(q), m = add(add(g.neck, g.u2, 0.6), MOUTH.red);
  let best = null; for (const w of [27, 34, 45, 56, 63]) { const bell = add(m, snapU(dir(w)), 37), e = Math.abs(bell[1] - BELL_AT[1]); if (!best || e < best.e) best = { w, e, bell }; }
  const dx = at ? at.dx : Math.round(BELL_AT[0] - best.bell[0]), w = at ? at.w : best.w, sh = (a) => a && [a[0] + dx, ...a.slice(1)];
  return { ...p, w, dx, hip: sh(p.hip || BASE.hip), fn: sh(p.fn || BASE.fn), ff: sh(p.ff || BASE.ff), afT: sh(p.afT) };
}
function heraldClips(P, keys) {
  const fr = (who, p, dur, o) => ({ ...herald(who, { ...BASE, ...STAND[who], ...p }, o), dur });
  const WALK = [[7, 0, 0], [0, 0, 0], [-7, 1, 14], [0, 4, -4]];
  // the tool held steady on the march (an angle that changes snap would rock it frame to frame); the lance a little
  // forward and higher in the fist, so its pennon streams back over his plume, not into it
  const WALKW = { red: { w: STAND.red.w }, vert: { w: STAND.vert.w, reach: STAND.vert.reach }, sable: { w: STAND.sable.w } };
  for (const who of ['red', 'vert', 'sable']) {
    const S = { ...BASE, ...STAND[who] }, A = (p) => p;
    P.anim(who + '_idle', [fr(who, {}, 16), fr(who, { hip: [0, HH - 1], anT: [S.anT[0], S.anT[1] - 1], wind: 2, flap: 1, hy: 0 }, 16)], true, keys);
    P.anim(who + '_walk', [0, 1, 2, 3].map((i) => fr(who, { hip: [0, HH - (i & 1 ? 0 : 1)], lean: 5, fn: WALK[i], ff: WALK[(i + 2) % 4], wind: 3 + (i & 1), flap: i & 1 ? 2 : 0, ht: i & 1 ? 0 : 2,
      anT: [S.anT[0] + (i === 1 ? 1 : i === 3 ? -1 : 0), S.anT[1] + (who === 'red' ? 0 : 3) - (i & 1 ? 0 : 1)], ...WALKW[who], pw: who === 'vert' ? 1 + (i & 1) : 3 }, 8)), true, keys);
    if (who === 'red') {   // the clarion to his lips and a breath drawn, his head back; then bowed over it, the blast at the hall
      P.anim('red_tell', [1, 0].map((i) => fr(who, { toLips: true, w: 96, lean: -6 - i * 3, ht: -8 - i * 4, fn: [10, 0, 0], ff: [-9, 0, 0], wind: 1 + i, flap: i * 2 }, 8)), true, keys);
      const blast = (i) => ({ toLips: true, w: 45, hip: [-12, HH - 13 + i], lean: 32 - i * 3, curl: 6, ht: 6, fn: [12, 0, 0], ff: [-32, 0, 22], afT: [-24, 46 + i * 2], hf: 'open', wind: -2 + i * 3, flap: 3 - i * 3 });
      const b0 = aimBell(blast(0)), b1 = aimBell(blast(1), b0);   // the second frame slid as the first: the soles stay put
      P.anim('red_blast', [b0, b1].map((q) => fr(who, q, 4)), true, keys);
    } else if (who === 'vert') {   // the lance comes down and his foot stamps; then couched, the length of the hall
      P.anim('vert_tell', [0, 1].map((i) => fr(who, { w: i ? 118 : 140, anT: [13, i ? 50 : 54], reach: 72, pw: 2, lean: 8 + i * 2, hip: [0, HH - 2 - i], fn: i ? [13, 0, 0] : [12, 6, -8], ff: i ? [-11, 4, 12] : [-9, 0, 0], wind: 2, flap: i * 2 }, 10)), true, keys);
      const RUN = [[13, 0, 0], [-10, 0, 8], [-20, 6, 30], [4, 9, -10]];
      P.anim('vert_charge', [0, 1, 2, 3].map((i) => fr(who, { w: 90, anT: [5, 56 + (i & 1)], reach: 58, both: -12, pw: 7, lean: 26, ht: 6, hip: [0, HH - (i & 1 ? 1 : 3)], fn: RUN[i], ff: RUN[(i + 2) % 4], wind: 7, flap: i & 1 ? 3 : 0 }, 5)), true, keys);
    } else {   // the halberd drawn back high over his shoulder; then the long sweep low before him and its follow-through
      P.anim('sable_tell', [0, 1].map((i) => fr(who, { w: 224, anT: [3, 71], both: -16, reach: 80, lean: -11 - i, tw: -0.6, hip: [0, HH - 1 - i], fn: i ? [9, 0, 0] : [14, 0, 0], ff: i ? [-2, 4, -4] : [-14, 2, 22], wind: 1 + i }, 9)), true, keys);
      const a = { both: -18, reach: 80 };
      const f0 = { ...a, w: 150, anT: [16, 70], lean: 6, hip: [2, HH - 1], fn: [16, 0, 0], ff: [-10, 0, 0], wind: 4 };
      const f1 = { ...a, w: 84, anT: [38, 28], lean: 32, curl: 4, hip: [10, HH - 15], fn: [30, 0, 0], ff: [-12, 0, 14], wind: 3 };
      const f2 = { ...a, w: 76, anT: [30, 32], lean: 22, curl: 3, hip: [6, HH - 7], fn: [30, 0, 0], ff: [-8, 0, 6], wind: -4 };
      const r = heraldRig(who), hand1 = r.solve(r.P({ ...BASE, ...STAND[who], ...f1 })).armN.hand, tip = (q) => add(r.solve(r.P({ ...BASE, ...STAND[who], ...q })).armN.hand, snapU(dir(q.w)), q.reach);
      const u1 = snapU(dir(f1.w)), hand0 = r.solve(r.P({ ...BASE, ...STAND[who], ...f0 })).armN.hand; void tip;
      f0.sweep = { arc: { c: hand0, r0: 50, r1: 58, a0: 222, a1: 154 }, w: 12, side: -1 };
      f1.sweep = { end: add(add(hand1, u1, f1.reach - 22), dir(0), 11), rx: 56, ry: 6, a0: 122, w: 11, side: -1 };
      P.anim('sable_sweep', [fr(who, f0, 3), fr(who, f1, 10), fr(who, f2, 10)], false, keys);
    }
    const hurtW = { red: [120, [6, 46]], vert: [196, [8, 52]], sable: [196, [8, 54]] }[who];
    P.anim(who + '_hurt', [fr(who, { lean: -12, ht: -14, hip: [-3, HH - 1], fn: [10, 3, -8], ff: [-10, 0, 0], w: hurtW[0], anT: hurtW[1], wind: -3, flap: 2 }, 10)], false, keys);
    // the fall: he reels, the tool goes out of his hands and he drops to his knees; then the empty harness gives way
    // and goes down into a heap of plate, and is gone
    const fl = { red: [24, 1, 90], vert: [-14, 1, 90], sable: [-20, 1, 90] }[who], down = { wn: null, floorW: fl, floorBack: 1, hn: 'open', hf: 'open' };
    const prone = { ...down, hip: [-4, 15], lean: 64, ht: 26, fn: [-30, 1, 66], ff: [-33, 1, 66], anT: [26, 4], afT: [20, 3], eye: 4, wind: 4, helmOff: { x: 40, h: 0, k: 'rest', eye: 4 } };
    P.anim(who + '_fall', [
      fr(who, { lean: -18, ht: -16, hip: [-4, HH - 2], fn: [8, 4, -10], ff: [-12, 0, 0], w: S.w + 24, hn: 'open', wind: -3 }, 8),
      fr(who, { ...down, hip: [-2, 25], lean: 22, ht: 14, fn: [-14, 1, 60], ff: [-17, 1, 60], anT: [16, 12], afT: [10, 10], wind: 2, helmOff: { x: 16, h: 62, k: 'air', eye: 4 } }, 10),
      fr(who, prone, 10, { crumble: 0.3 }),
      fr(who, prone, 12, { crumble: 1, cells: 0.45 }),
    ], false, keys);
  }
}

// ------------------------------------------------------------------------------------------------ poses
const fr = (p, dur) => { const F = armoured(p); return { F, dur, hand: F.hand, tip: F.tip, head: F.head }; };
export function build() {
  const P = new Pack(ID), keys = ['hand', 'tip', 'head'];
  heraldClips(P, keys);
  // the Seneschal
  const SR = { who: 'sen', aN: [10, -24], aF: [-6, -20], wpn: -92, eyes: true };
  const S = (o) => ({ ...SR, ...o });
  P.anim('sen_idle', [0, 1].map((i) => fr(S({ cr: i }), 18)), true, keys);
  P.anim('sen_walk', [0, 1, 2, 3].map((i) => fr(S({ st: Math.sin((i / 4) * Math.PI * 2) * 0.8, cr: (i & 1) * 1.5 }), 9)), true, keys);
  P.anim('sen_raise', [fr(S({ aN: [4, -50], aF: [2, -48], wpn: -100, lean: -8, bN: -1, bF: -1 }), 8), fr(S({ aN: [0, -52], aF: [-2, -50], wpn: -130, lean: -12, bN: -1, bF: -1, ring: true }), 10)], true, keys);
  P.anim('sen_slam', [fr(S({ aN: [16, -34], aF: [12, -34], wpn: -20, lean: 10 }), 3), fr(S({ aN: [20, -22], aF: [16, -22], wpn: 30, lean: 24, cr: 6, ring: true }), 18), fr(S({ aN: [18, -22], aF: [12, -22], wpn: 40, lean: 18, cr: 4 }), 10)], false, keys);
  P.anim('sen_wind', [0, 1].map((i) => fr(S({ aN: [-10, -26], aF: [-12, -24], wpn: 180 - i * 6, lean: -6, back: true, st: -0.5 }), 8)), true, keys);
  P.anim('sen_sweep', [fr(S({ aN: [14, -22], aF: [8, -22], wpn: -10, lean: 8, st: 0.5 }), 3), fr(S({ aN: [18, -16], aF: [12, -16], wpn: 20, lean: 14, cr: 4, st: 0.7 }), 10), fr(S({ aN: [12, -16], aF: [6, -16], wpn: 50, lean: 10, cr: 3, st: 0.6 }), 10)], false, keys);
  P.anim('sen_edict', [fr(S({ aF: [14, -40], bF: -1, aN: [10, -24], wpn: -92, lean: -4 }), 10), fr(S({ aF: [18, -34], aN: [10, -24], wpn: -92, lean: 4, ring: true }), 12)], false, keys);
  P.anim('sen_toll', [fr(S({ aN: [14, -40], aF: [10, -40], wpn: -60, bN: -1, bF: -1, lean: -4 }), 6), fr(S({ aN: [16, -16], aF: [12, -16], wpn: 88, lean: 10, cr: 4, ring: true }), 14)], false, keys);
  P.anim('sen_fade', [0.25, 0.5, 0.75].map((d) => fr(S({ dis: d, void: true }), 3)), false, keys);
  P.anim('sen_hurt', [fr(S({ lean: -10, aN: [6, -18], aF: [-8, -16], wpn: -120, void: true }), 12)], false, keys);
  P.anim('sen_die', [fr(S({ lean: -10, aN: [6, -18], aF: [-8, -16], wpn: -120, void: true }), 14), fr(S({ lean: 8, cr: 10, aN: [12, -8], aF: [4, -8], wpn: 60, void: true }), 18),
    fr(S({ lean: 20, cr: 24, aN: [16, -2], aF: [8, -2], wpn: 80, eyes: false }), 24), fr(S({ lean: 30, cr: 30, aN: [18, -2], aF: [10, -2], wpn: 86, eyes: false, dis: 0.5 }), 12)], false, keys);
  P.frame('sen_heap', heap(), 'heap');
  for (let k = 0; k < 3; k++) for (let f = 0; f < 2; f++) { const im = blast(k, f); P.put(`blast${k}_${f}`, im, 4, im.h >> 1, 'clarion'); }
  for (let k = 0; k < 4; k++) for (let f = 0; f < 2; f++) P.put(`glyph${k}_${f}`, glyph(k, f), 9, 9, 'edict');
  for (let f = 0; f < 2; f++) { P.put('wave' + f, wave(f, false), 15, 25, 'waves'); P.put('vwave' + f, wave(f, true), 15, 25, 'waves'); }
  [16, 30, 46].forEach((r, i) => { for (let f = 0; f < 2; f++) { const im = bellRing(r, f); P.put(`ring${i}_${f}`, im, im.w >> 1, im.h >> 1, 'toll'); } });
  [5, 9].forEach((r, i) => { for (let f = 0; f < 2; f++) { const im = puff(r, f); P.put(`shade${i}_${f}`, im, im.w >> 1, im.h >> 1, 'shade'); } });
  return P;
}

if (process.argv[1] && process.argv[1].endsWith('keep.mjs')) {
  const out = (process.argv[2] || process.env.OUT || '/tmp/out').replace(/\/$/, ''), P = build();
  console.log(ID, P.sheet(`${out}/sheet_${ID}.png`, 2));
}
// The heralds are modelled by hand on the plate rig and take no relief pass (tools/art/foes/_relief.mjs), while the
// Seneschal's frames keep the one they were baked with. The pass opts out only whole kinds, so the heralds' frames are
// listed first under a kind of their own marked _relief: false; once the pass has taken that flag off, the kind takes
// itself out of the meta, and the game reads the heralds from the keep's own kind as ever.
export const bake = () => {
  const r = build().bake(), frames = [];
  for (const [name, clip] of Object.entries(r.meta.kinds[ID])) if (/^(red|vert|sable)_/.test(name)) frames.push(...clip.frames);
  const kinds = {};
  kinds.keep_heralds = new Proxy({ _relief: false, heralds: { frames } }, { deleteProperty(t, k) { delete t[k]; if (k === '_relief') delete kinds.keep_heralds; return true; } });
  r.meta.kinds = Object.assign(kinds, r.meta.kinds);
  return r;
};
