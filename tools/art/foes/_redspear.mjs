// The Blood-red Spearman (kind `redspear`, atlas foe_soldiery) on the garrison's plate rig (tools/art/foes/_plate.mjs),
// with limbs of his own: the first of Velscour's soldiers Straker meets in Phobos, a man of the city's line in the Barbican
// and the one the rest of the blood-red line is matched to. No knight: a hauberk of mail under a blood-red tabard struck
// with Velscour's gilt V, the tabard's hem banded in dark blood; mail sleeves to the wrist and gloves of brown leather;
// a mail coif framing a bare, stubbled face, a plain iron cap over it; grey-violet hose and brown boots. A long ash
// spear with a leaf-shaped head on an iron socket. He keeps the point up before him at the guard, draws it back along his
// hip (the tell) and jabs it straight out at your breast, the front foot stepping in; struck down, he is knocked clean
// off his feet and thrown flat on his back, the spear flung up out of his hands and clattering down beside him.
// Timing, boxes and events are the old clips' to the tick (src/foes/soldiery.js reads them; soldiery.mjs puts them in
// the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, ENV, HERO, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, px, bar, blend, litSide, bayer, unit, dot2, neg, L2, VOID, snapU, shear, quarter } from './_plate.mjs';
import { grid } from '../px.mjs';
import { PHOBOS as PH } from '../palette.mjs';

const BL = PH.blood, MT = PH.plate, LT = PH.leather, HO = PH.hose, BK = PH.black, WD = ENV.wood, GD = ENV.gold, IR = ENV.iron, SK = HERO.skin;
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));
function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }
// mail: rows of links two pixels long, light and dark in turn, each row offset half a link from the one above
const mail = (x, y, lo, hi) => (((x + (y & 1) * 2) >> 1) & 1 ? hi : lo);

// ---- the head, facing forward (right): a plain iron cap with a rolled rim over a coif of mail that frames the face
// and closes under the chin; the face bare from brow to lip, a line of stubble along the jaw. 0-6 the iron (the cap); c
// the coif (its links laid in rows below, lit on the upper side of the head and darker under it); a s S T the skin
// (shadow to lit), k the eye, b the stubble
const HEADG = [
  '....3455.....',
  '..2345554....',
  '.234555443...',
  '.3344444332..',
  '.111111111...',
  '.cccccsSTTT..',
  '.cccccsSTkT..',
  'ccccccsSSSTT.',
  'ccccccsSSaS..',
  'ccccccsbbbb..',
  'ccccccccccc..',
  '.cccccccccc..',
  '..ccccccccc..',
  '...cccccc....'];
// the coif's links: two-pixel links, light and dark in turn, each row offset half a link; on the upper front of the
// head, toward the light, the light links are lit (o on n), round the back, down the nape and under the jaw they sink
// a step (n on m)
const coifLit = (x, y) => y <= 9 && x - y >= -4;
const HEAD = { at: [6, 13], shear: 0.2, g: HEADG.map((r, y) => [...r].map((ch, x) => (ch !== 'c' ? ch : coifLit(x, y) ? (mail(x, y, 0, 1) ? 'o' : 'n') : mail(x, y, 0, 1) ? 'n' : 'm')).join('')) };
const HEADPAL = { m: MT[1], n: MT[2], o: MT[3], a: SK[0], s: SK[1], S: SK[2], T: SK[3], k: VOID, b: HERO.stubble[1] };

// ---- gloves of brown leather pixelled as grids at eight angles, as the rig's gauntlets are
const HANDS = {
  fist: { r: ['2344.', '23443', '1233.', '.12..'], dr: ['23...', '2344.', '.2343', '..12.'], d: ['233', '234', '233', '.2.'] },
  open: { r: ['2344..', '234434', '123332', '.1....'], dr: ['23....', '2344..', '.23443', '..1.32'], d: ['233', '234', '2.3', '2.3'] },
};
const HC = new Map();
function handImg(shape, u, far) {
  const a = (Math.atan2(u[1], u[0]) * 180) / Math.PI, o = ((Math.round(a / 45) % 8) + 8) % 8, key = shape + o + far;
  if (HC.has(key)) return HC.get(key);
  const H = HANDS[shape] || HANDS.fist, mir = (r) => r.map((s) => [...s].reverse().join('')), vf = (r) => [...r].reverse().map((s) => s.replace(/[1-4]/g, (c) => String(clamp(5 - +c, 1, 4))));
  const rows = [H.r, H.dr, H.d, mir(H.dr), mir(H.r), mir(vf(H.dr)), vf(H.d), vf(H.dr)][o];
  const img = grid(rows, Object.fromEntries([1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + 1 - (far ? 1 : 0), 0, 5)]]))), r = { img, c: [img.w / 2, img.h / 2] };
  HC.set(key, r); return r;
}
function hand(L, hd, uf, shape, far) { if (shape === 'none') return; const im = handImg(shape || 'fist', uf, far); L.blit(im.img, Math.round(hd[0] - im.c[0]), Math.round(hd[1] - im.c[1])); }

// ---- the arms: the tabard's shoulder over the top of the arm, mail sleeves to the wrist, a leather cuff at the glove
function arm(L, T, a, g, far, o) {
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), ua = unit(sh, el), uf = unit(el, hd), wr = add(hd, uf, -1.4);
  const sleeve = (p0, p1, w0, w1, a0, a1) => R.piece(L, p0, p1, lit(perp(unit(p0, p1))), (t) => { const w = lerp(w0, w1, t); return [w, -w]; }, {
    far, a0, a1,
    extra: (aa, b, t, dl, dd) => { if (dl < 1) return 3; if (dd < 1) return 1; return 2; },
  });
  // the ground of the sleeve, then the links laid over it in screen space so the rows stay level
  sleeve(sh, el, 2.4, 2.1, -1, 0.6); sleeve(el, wr, 2.1, 1.7, -0.6, 0.4);
  { const box = (p0, p1, w) => { const u = unit(p0, p1), n = perp(u), l = len(sub(p1, p0)); local(L, p0, u, n, l + 4, (aa, b, x, y) => (aa > 0.4 && aa < l - 0.2 && Math.abs(b) < w - 1 && L.a(x, y) && L.get(x, y) === col(MT, 2, far) ? mail(x, y, col(MT, 2, far), col(MT, 3, far)) : 0)); };
    box(sh, el, 2.2); box(el, wr, 1.9); }
  // the glove's cuff, flared over the wrist
  { const n = perp(uf), ls = litSide(n); local(L, wr, uf, n, 4, (aa, b) => { if (aa < -1.2 || aa > 0.8 || Math.abs(b) > 1.8 + Math.max(0, -aa) * 0.6) return 0; return col(LT, b * ls > 0.6 ? 4 : aa < -0.7 ? 1 : 3, far); }); }
  // the tabard's shoulder: a short flap of the blood red over the top of the arm, its edge banded dark
  if (o.p.flap) { const n = perp(ua), ls = litSide(n); local(L, add(sh, ua, 0.4), ua, n, 5, (aa, b) => { if (aa < -1.4 || aa > 2.6 - Math.abs(b) * 0.25 || Math.abs(b) > 3.2) return 0; if (aa > 1.8 - Math.abs(b) * 0.25) return col(BL, 1, far); return col(BL, b * ls > 1.4 ? 4 : b * ls > -1.2 ? 3 : 2, far); }); }
  hand(L, hd, uf, o.hand, far);
}

// ---- the legs: hose of grey-violet, brown boots to under the knee with the top turned down
const BOOT = {
  flat: { at: [2, 1], g: ['.343......', '.2443.....', '.23443....', '.2334443..', '1223333444', '.11111111.'] },
  tip: { at: [2, 1], g: ['.343....', '.2443...', '.23444..', '.123444.', '..123344', '...11222'] },
  heel: { at: [2, 1], g: ['.343...4', '.2443.44', '.234444.', '.123331.', '.1111...'] },
  down: { at: [2, 2], g: ['.443', '3443', '2343', '2342', '2332', '1231', '.12.'] },
};
const BOOTI = {}; const bootImg = (key, far) => BOOTI[key + far] || (BOOTI[key + far] = grid(BOOT[key].g, Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + (far ? 0 : 1), 0, 5)]]))));
function leg(L, T, g, lg, far) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  R.piece(L, hp, kn, fr, (t) => [lerp(2.9, 2.2, t), -lerp(3.2, 2.3, t)], { far, ramp: HO, a0: -1.5, a1: 0.8, extra: (a, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : dl < 2 ? 3 : 2) });
  R.piece(L, kn, an, fr, (t) => [lerp(2.5, 1.9, t), -(lerp(2.4, 1.8, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.0)], {
    far, ramp: LT, a0: 0.4, a1: 1,
    extra: (a, b, t, dl, dd) => (a < 2.4 ? (a < 0.9 ? 2 : dl < 1.2 ? 5 : 4) : dl < 1 ? 4 : dd < 1 ? 1 : 2),
  });
  const key = lg.pitch < -60 ? 'down' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = BOOT[key];
  L.blit(bootImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (the rig's units: up the spine 0-18, forward / back): a man in mail under a tabard, straight
// in front, a little deeper at the chest than the waist, the shoulders rounding into the coif
const prof = {
  front: (u) => (u < 4 ? 4.0 : u < 8 ? lerp(4.0, 4.6, (u - 4) / 4) : u < 13 ? lerp(4.6, 5.2, (u - 8) / 5) : u < 15.5 ? lerp(5.2, 4.6, (u - 13) / 2.5) : lerp(4.6, 3.2, (u - 15.5) / 2.9)),
  back: (u) => (u < 4 ? -4.4 : u < 8 ? lerp(-4.4, -4.2, (u - 4) / 4) : u < 14.5 ? lerp(-4.2, -5.4, (u - 8) / 6.5) : lerp(-5.4, -3.4, (u - 14.5) / 3.9)),
};
// Velscour's V on the breast, in gilt: two bands from the shoulders meeting low at the middle of the chest
const vee = (u, v) => { const e = Math.abs(v - 2.3), uc = 11.4 + e * 1.2; return e < 2.4 && u > uc && u < uc + 1.45; };

const R = plateRig({
  M: MT, k: 1, wide: 0.92, chest: 1, pauldron: 0, neck: 0.5, shN: -2.2, shF: 2, rim: 4,
  B: { T: 17, UA: 8.6, FA: 8, TH: 15, SH: 14.5 },
  helm: { ...HEAD, pal: HEADPAL },
  prof, arm, leg, hand,
  stand: { hip: [0, 31], lean: 3, curl: 1, anT: [7.5, 36.5], w: 100, both: -13, hn: 'fist', hf: 'fist', fn: [6, 0, 0], ff: [-6, 0, 0] },
  wlen: 0,   // set below, with the spear
  springs: { sk: ['hip', 0.09, 0.22, 1.3, 0.5] },
  weapon: (L, h, u, p) => spear(L, h, u, p),
  torso: ({ u, v, df, db, s, bl, x, y }) => {
    // the coif's mail spread over the shoulders round the neck
    if (u > 16.4) return u > 17.6 ? MT[1] : mail(x, y, MT[2], MT[db < 1.5 ? 2 : 3]);
    // the sword belt of brown leather, slung level, its buckle gilt
    if (u > bl - 0.7 && u < bl + 0.9) { if (v > 1.6 && v < 3.2) return GD[u > bl + 0.1 ? 4 : 2]; return LT[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    // under the arm the tabard is open at the side: the hauberk shows between its front and back panels
    // the tabard: its front plane lit down the edge, the side in shade, a fold falling from the breast; the V on it
    if (vee(u, v)) return GD[df < 2.2 ? 4 : u > 11.6 ? 3 : 2];
    if (df < 1) return BL[4];
    if (db < 1) return BL[0];
    if (db < 2.2) return BL[1];
    return BL[s < -0.2 ? 2 : 3];
  },
  // the tabard's skirt over the hauberk's hem, a beat behind the hips; the mail a pixel below it
  skirt: (L, { T, g, p }) => { if (!p.noSkirt) tabardSkirt(L, T, g, p); },
  skirtSep: BL[0],
  front: (L, ctx) => loose(L, ctx.T, ctx.p),
  glow: (L, { T, g, p }) => { if (p.jab) streak(L, { len: p.jab.len, h: g.armN.hand, u: g.wu, slide: p.slide }, T); },
});
const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

function tabardSkirt(L, T, g, p) {
  const sw = clamp(p.sk || 0, -5, 6), a = g.at(2.0, 0.1), ln = p.skl ?? 12, b = add(a, [0.4 - sw * 0.5, ln]), m = add(a, [0.3 - sw * 0.15, ln * 0.5]);
  // the hauberk's hem: a band of mail showing under the tabard
  ribbon(L, [T(a), T(m), T(add(b, [0, 1.6]))], [8.6, 9.2, 9.6], (s, uu, x, y) => (uu > ln - 0.4 ? (s > 0.6 ? MT[1] : mail(x ?? 0, y ?? 0, MT[2], MT[3])) : 0), { flat: true });
  ribbon(L, [T(a), T(m), T(b)], [9, 9.6, 10.2], (s, uu) => {
    if (uu > ln - 1.2) return BL[s < -0.3 ? 2 : 1];                                   // the hem banded in dark blood
    if (s > 0.7) return BL[0];
    if (s < -0.72) return BL[4];
    if (Math.abs(s - 0.18) < 0.12 && uu > 2.5) return BL[1];                          // a fold
    return BL[s < -0.25 ? 3 : 2];
  }, { flat: true });
}

// ---- the spear: an ash shaft, lit along its upper side; an iron socket and a leaf-shaped head of steel, its edges and
// ridge catching the light; an iron shoe at the butt. FORE px of shaft ahead of the near fist to the socket, BUTT behind;
// p.slide runs the whole shaft that far forward through the fists (the thrust: the rear hand drives it through the lead)
const FORE = 26, SOCK = 3, HEADL = 8, BUTT = 18, WLEN = FORE + SOCK + HEADL;
R.cfg.wlen = WLEN;
function spear(L, h0, u, p) {
  const h = add(h0, u, p.slide || 0), n = p.lying ? [u[1], -u[0]] : perp(u), lt = litSide(n), dm = p.far ? 1 : 0;
  bar(L, h, u, -BUTT, FORE, 0.5, (t, s) => (t < -BUTT + 2 ? IR[s > 0 ? 4 : 2] : s > 0 ? WD[4 - dm] : WD[2 - dm]));
  bar(L, add(h, u, FORE), u, 0, SOCK, 0.7, (t, s) => IR[s > 0.3 ? 4 : s > -0.3 ? 3 : 1]);
  local(L, add(h, u, FORE + SOCK), u, n, HEADL + 2, (a, b) => {
    if (a < -0.2 || a > HEADL) return 0;
    const w = a < 2.6 ? 0.7 + a * 0.4 : 1.75 * (1 - (a - 2.6) / (HEADL - 2.6)) + 0.25; if (Math.abs(b) > w) return 0;
    const sb = b * lt;
    if (Math.abs(b) < 0.35) return MT[a > HEADL - 2 ? 6 : 5];                         // the ridge
    if (sb > w - 0.7) return MT[a > 3 && a < 6 ? 6 : 5];                              // the lit edge
    if (sb > 0) return MT[4];
    if (sb < -w + 0.7) return MT[2];
    return MT[3];
  });
}
// the thrust's streak: one tapered line off the shaft on its lit side, clear of its outline, from behind the head back toward the
// fists, in the steel's own ramp, solid near the head and breaking into dither behind
function streak(L, st, T) {
  const u = st.u, h = add(T(st.h), u, st.slide || 0), n = lit(perp(u)), l = st.len;
  for (let t = 0; t < l; t += 0.5) {
    const q = add(add(h, u, FORE + SOCK + 1 - t), n, 2.6), x = Math.floor(q[0]), y = Math.floor(q[1]), k = t / l;
    if (k > 0.6 && bayer(x, y) < (k - 0.6) * 2.2) continue;
    L.px(x, y, k < 0.35 ? MT[5] : k < 0.7 ? MT[4] : MT[3]);
  }
}
// the spear out of his hands: in the air at [x, h, angle], or lying on the floor
function loose(L, T, p) {
  if (p.airW) { const [x, h, w] = p.airW; spear(L, T([x, -h]), snapU(dir(w)), {}); }
}
// a planted foot stays on its pixel of the floor; the heel lifts about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, 0, 0] : j === W.pl - 1 ? [x + 2, 2, 16] : q; };

function anims() {
  // idle: square on the guard, the point up before him at the height of your face, the near fist at his belt and the
  // far one behind his hip; he breathes, and the point dips a pixel with him
  const idle = { loop: true, frames: [
    f(12, P({})),
    f(8, P({ hy: -1, anT: [7.5, 36] })),
    f(12, P({ hip: [0, 30.5], anT: [7.5, 35.5], w: 99 })),
    f(8, P({ anT: [7.5, 36] })),
  ] };
  // walk: the line's march, each foot planted five frames of eight against the pace; the point held level before him,
  // riding the steps, the tabard a beat behind
  const W = { adv: 3.25, x0: 6, n: 8, pl: 5, lift: [3, 5, 2.8] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(5, P({
    hip: [0, 31 + bob[i]], lean: 5 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4),
    anT: [7.5 + roll[i], 36.5 + bob[(i + 7) % 8]], w: 98 - roll[i] * 2,
  }), { adv: 3.25 })) };

  // the jab: he draws the spear back along his hip, the point coming down level with your breast and the weight on the
  // back foot (held: the tell); he steps in and drives it straight out, the arms locked and the shaft run on through the
  // lead fist (his hips stay over his feet), the point at your breast, held;
  // he draws it back, the front foot lifting as he comes back onto the guard
  const RF = [-6, 0, 0], FN = GUARD.fn;
  const a0 = P({ hip: [-1, 31], lean: 1, anT: [7, 36.5], w: 94, both: -13, fn: FN, ff: RF });
  const a1 = P({ hip: [-4, 28], lean: -4, curl: -2, tw: -0.7, anT: [-6, 37], w: 90, both: -11, fn: FN, ff: RF, ht: -1 });
  const a2 = P({ hip: [3, 29], lean: 8, curl: 2, tw: 0.4, anT: [17, 39], w: 90, both: -12, fn: [14, 3.5, -8], ff: RF, ht: 1, jab: { len: 18 } });
  const LUNGE = { hip: [7, 27], lean: 16, curl: 3, tw: 1.5, anT: [29, 40], w: 90, both: -11, slide: 3, fn: [19, 0, 0], ff: [-6, 0.5, 6], ht: 2 };
  const a3 = P({ ...LUNGE, jab: { len: 26 } });
  const a4 = P(LUNGE);
  const a5 = P({ hip: [3, 29], lean: 7, curl: 2, tw: 0.4, anT: [17, 37], w: 94, both: -12, fn: [12, 4, -10], ff: RF, ht: 1 });
  const a6 = { ...mix(a5, GUARD, 0.6), anT: [14, 35], w: 98, both: -13, fn: FN, ff: RF };
  const attack = { loop: false, frames: [
    f(5, a0), f(12, a1, { ev: { tell: 1 } }),
    f(2, a2),
    f(3, a3, { hit: [34, -44, 33, 9] }),
    f(6, a4, { hit: [35, -43, 33, 9] }),
    f(5, a5), f(6, a6),
  ] };

  // hurt: the blow knocks him back on his heels, the point thrown up, the head snapped back; he comes back to the guard
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 31], lean: -9, curl: -6, anT: [10, 37], w: 130, ht: -12, fn: [7, 2, -14] })),
    f(8, P({ hip: [-2, 31], lean: -2, curl: -2, anT: [12, 35], w: 108, ht: -4 })),
  ] };

  // death: the blow takes him clean off his feet: he is thrown back through the air, the spear flung up out of his
  // hands; he lands flat on his back, his legs flop down, and the spear topples and clatters down along him, its point past his feet
  const open = { hn: 'open', hf: 'open', wn: null, both: undefined };
  const d0 = P({ hip: [-3, 31], lean: -12, curl: -8, anT: [8, 40], w: 140, ht: -14, fn: [7, 2.5, -16] });
  const d1 = P({ ...open, air: 1, airW: [8, 52, 165], hip: [-9, 33], lean: -38, curl: -10, an: [110, 30], af: [80, 40], fn: [6, 10, -30], ff: [-3, 7, -30], ht: -12 });
  const d2 = P({ ...open, air: 1, airW: [0, 44, 135], hip: [-16, 17], lean: -66, curl: -8, an: [150, 20], af: [120, 30], fn: [-1, 18, -60], ff: [-8, 14, -50], ht: -10 });
  const d3 = P({ ...open, airW: [-4, 16, 108], hip: [-20, 5], lean: -84, curl: -4, an: [215, 20], af: [190, 20], fn: [2, 10, -80], ff: [-3, 7, -70], helm: 'side' });
  const d4 = P({ ...open, floorW: [-6, 4, 96], floorBack: 1, hip: [-21, 4], lean: -88, curl: -2, an: [250, 10], af: [240, 14], fn: [7, 3, -84], ff: [4, 1.5, -80], helm: 'side' });
  const d5 = P({ ...open, floorW: [-4, 1, 92], floorBack: 1, hip: [-21, 4], lean: -90, curl: 0, an: [264, 4], af: [252, 10], fn: [9, 1, -88], ff: [6, 0.5, -84], helm: 'side' });
  const death = { loop: false, frames: [
    f(5, d0), f(6, d1), f(7, d2), f(5, d3), f(3, d4), f(18, d5),
    ...[0.3, 0.55, 0.8].map((d) => f(5, d5, { o: { dissolve: d } })),
  ] };
  // the hop thrust, at a man in the air: he sinks low with the shaft drawn back along his hip and the point cocked up at
  // you, the helm tipped back to watch you (held: the tell); he springs, and at the top of the hop the arms lock out
  // high and the spear is driven up through the fists at you, the legs trailing; held there; he comes down with the
  // point falling level and the feet reaching for the floor (the core lands him)
  const tipBox = (p, back = 12) => { const sl = p.slide || 0, a = tipOf(p, WLEN + sl), b = tipOf(p, WLEN + sl - back);
    const x0 = Math.min(a[0], b[0]) - 4, x1 = Math.max(a[0], b[0]) + 4, y0 = Math.min(a[1], b[1]) - 4, y1 = Math.max(a[1], b[1]) + 4;
    return [Math.round(x0), Math.round(y0), Math.round(x1 - x0), Math.round(y1 - y0)]; };
  const h0 = P({ hip: [-1, 29], lean: 3, curl: 1, anT: [5, 34], w: 112, both: -13, fn: FN, ff: RF, ht: -2 });
  const h1 = P({ hip: [-3, 23], lean: 10, curl: 2, tw: -0.6, anT: [-5, 27], w: 127, both: -12, fn: [8, 0, 0], ff: [-9, 0, 16], ht: -8 });
  const h2 = P({ hip: [1, 32], lean: 2, curl: -1, tw: -0.2, anT: [4, 40], w: 135, both: -12, fn: [5, 0.5, 30], ff: [-7, 2, 36], ht: -8, air: 1 });
  const HUP = { hip: [2, 35], lean: -5, curl: -5, tw: 1.2, anT: [13, 57], w: 135, both: -11, slide: 3, fn: [2, 4, 32], ff: [-7, 7, 40], ht: -10, air: 1 };
  const h3 = P({ ...HUP, jab: { len: 22 } }), h4 = P(HUP);
  const h5 = P({ hip: [1, 31], lean: 4, curl: 1, anT: [9, 40], w: 104, both: -13, fn: [8, 2.5, 18], ff: [-5, 5, 24], ht: -2, air: 1 });
  const hopthrust = { loop: false, frames: [
    f(4, h0), f(10, h1, { ev: { tell: 1 } }), f(3, h2),
    f(4, h3, { hit: tipBox(h3, 18) }), f(6, h4, { hit: tipBox(h4, 18) }),
    f(8, h5),
  ] };
  return { idle, walk, attack, hurt, death, hopthrust };
}
export const kind = () => R.kindOf(traversal(anims, { k: 1 }));   // jump and land: tools/art/foes/_plated.mjs
export const redspear = kind;
export const rig = R;
