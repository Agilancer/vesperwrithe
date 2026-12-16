// The Sky Lancer (kind `skylancer`, atlas foe_sky) on the garrison's plate rig (tools/art/foes/_plate.mjs), with limbs
// of his own: a man of the ramparts' sky-guard, who flies on a hawk's wings strapped to his back. An open sallet over a
// bare, weathered face with a chin strap; a steel breastplate and spaulders over a coat of the guard's kite red; mail
// sleeves, brown leather gloves, grey hose and tall riding boots, the toes hanging; a harness of brown leather crossing
// his breast to the great brown-and-cream barred wings. A war lance of ash with a steel point and a red pennon.
// He hangs off to one side beating his wings, the lance up; he rears back with his wings thrown up and brings the lance
// down level (the tell), folds his wings back and comes past at your height like a joust, a streak off the shaft. Struck
// down, the wings fail: he drops out of the air tumbling, the lance spinning away, and lies on the floor on his back
// in his crumpled wings, the lance beside him.
// Clip timing, boxes and points are the old clips' to the tick, in the sky family's form (`meta`; see bakePlatedAs).
import { plateRig, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, px, bar, blend, litSide, bayer, unit, dot2, neg, L2, VOID, snapU, ENV, HERO } from './_plate.mjs';
import { grid } from '../px.mjs';
import { PHOBOS as PH, FOES_ELEMENTS as E } from '../palette.mjs';

const MT = PH.plate, LT = PH.leather, HO = PH.hose, KI = E.kite, FA = E.falcon, CR = E.cream, WD = ENV.wood, GD = ENV.gold, IR = ENV.iron, SK = HERO.skin;
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));
function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }
const mail = (x, y, lo, hi) => (((x + (y & 1) * 2) >> 1) & 1 ? hi : lo);
const K = 0.9;

// ---- the head, facing forward (right): an open sallet, its skull lit along the crown, its brim a hard lip over the
// brow, its side down over the ear to the cheek and its short tail flared over the nape; the face bare from the brow to
// the chin, a strap of leather under the jaw. 0-6 the steel; a s S T the skin (shadow to lit), k the eye, b stubble,
// l the chin strap
const HEADG = [
  '.....3455....',
  '...23455554..',
  '..234555554..',
  '.2334444444..',
  '.22333333332.',
  '0122222221111',
  '01223331sSTT.',
  '01223331sSkT.',
  '.0122331sSSTT',
  '..012231sSaS.',
  '...0121lbbS..',
  '.......lbb...',
];
const HEAD = { at: [6, 11], shear: 0.2, g: HEADG };
const HEADPAL = { a: SK[0], s: SK[1], S: SK[2], T: SK[3], k: VOID, b: HERO.stubble[1], l: LT[2] };

// ---- gloves of brown leather pixelled as grids at eight angles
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

// ---- the arms: mail sleeves to the wrist under the steel spaulder, a leather cuff at the glove
function arm(L, T, a, g, far, o) {
  const sh = T(a.sh), el = T(a.el), hd = T(a.hand), uf = unit(el, hd), wr = add(hd, uf, -1.4);
  const sleeve = (p0, p1, w0, w1, a0, a1) => R.piece(L, p0, p1, lit(perp(unit(p0, p1))), (t) => { const w = lerp(w0, w1, t); return [w, -w]; }, {
    far, a0, a1, extra: (aa, b, t, dl, dd) => (dl < 1 ? 3 : dd < 1 ? 1 : 2),
  });
  sleeve(sh, el, 2.2, 1.9, -1, 0.6); sleeve(el, wr, 1.9, 1.6, -0.6, 0.4);
  { const box = (p0, p1, w) => { const u = unit(p0, p1), n = perp(u), l = len(sub(p1, p0)); local(L, p0, u, n, l + 4, (aa, b, x, y) => (aa > 0.4 && aa < l - 0.2 && Math.abs(b) < w - 1 && L.a(x, y) && L.get(x, y) === col(MT, 2, far) ? mail(x, y, col(MT, 2, far), col(MT, 3, far)) : 0)); };
    box(sh, el, 2.0); box(el, wr, 1.7); }
  { const n = perp(uf), ls = litSide(n); local(L, wr, uf, n, 4, (aa, b) => { if (aa < -1.2 || aa > 0.8 || Math.abs(b) > 1.7 + Math.max(0, -aa) * 0.6) return 0; return col(LT, b * ls > 0.6 ? 4 : aa < -0.7 ? 1 : 3, far); }); }
  hand(L, hd, uf, o.hand, far);
}

// ---- the legs: grey hose, tall riding boots of brown leather to the knee, their tops turned down; in the air the toes hang
const BOOT = {
  flat: { at: [2, 1], g: ['.343......', '.2443.....', '.23443....', '.2334443..', '1223333444', '.11111111.'] },
  tip: { at: [2, 1], g: ['.343....', '.2443...', '.23444..', '.123444.', '..123344', '...11222'] },
  hang: { at: [2, 1], g: ['.343..', '.2443.', '.2344.', '.1234.', '..1243', '..1233', '...122'] },
  down: { at: [2, 2], g: ['.443', '3443', '2343', '2342', '2332', '1231', '.12.'] },
};
const BOOTI = {}; const bootImg = (key, far) => BOOTI[key + far] || (BOOTI[key + far] = grid(BOOT[key].g, Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + (far ? 0 : 1), 0, 5)]]))));
function leg(L, T, g, lg, far) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  R.piece(L, hp, kn, fr, (t) => [lerp(2.7, 2.1, t), -lerp(3.0, 2.2, t)], { far, ramp: HO, a0: -1.5, a1: 0.8, extra: (a, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : dl < 2 ? 3 : 2) });
  R.piece(L, kn, an, fr, (t) => [lerp(2.4, 1.8, t), -(lerp(2.3, 1.7, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 0.9)], {
    far, ramp: LT, a0: -0.2, a1: 1,
    extra: (a, b, t, dl, dd) => (a < 2.0 ? (a < 0.8 ? 2 : dl < 1.2 ? 5 : 4) : dl < 1 ? 4 : dd < 1 ? 1 : 2),
  });
  const key = lg.pitch < -60 ? 'down' : lg.pitch > 34 ? 'hang' : lg.pitch > 14 ? 'tip' : 'flat', ft = BOOT[key];
  L.blit(bootImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the hawk's wings, painted feather by feather in the plane of the picture. A wing hangs from its root on the
// harness at the shoulder blade: th its angle (0 straight back, 90 straight up, -90 down), ch how open it is (1 spread,
// 0 folded close). The arm runs from the root to the wrist and on to the hand; the coverts lie along it as a lit band,
// scalloped where they end; the secondaries hang off the arm and the primaries fan off the hand, brown, barred with
// cream, their tips dark. The far wing is a step darker.
const dirW = (th) => { const a = (th * Math.PI) / 180; return [-Math.cos(a), -Math.sin(a)]; };
const rot = (v, deg) => { const a = (deg * Math.PI) / 180, c = Math.cos(a), s = Math.sin(a); return [v[0] * c - v[1] * s, v[0] * s + v[1] * c]; };
function wingGeo(root, th, ch, span = 1, sq = 1) {
  const d = dirW(th), p0 = perp(d), t = dot2(p0, [-1, 0.35]) >= 0 ? p0 : neg(p0);
  // which way turning d brings it toward t (the sign of the rotation)
  const sg = dot2(rot(d, 10), t) > dot2(d, t) ? 1 : -1;
  const A = 10 * span, B = 7 * span, wr = add(root, d, A), d2 = rot(d, sg * ((1 - ch) * 26 - 6)), hd = add(wr, d2, B);
  // the secondaries off the arm, swept a little toward the tip; folded, they lie back along the arm under the primaries
  const sec = [0.1, 0.32, 0.54, 0.76, 0.98].map((s, i) => {
    const b = add(root, d, A * s), open = unit([0, 0], add(t, d, 0.22 + i * 0.07)), shut = unit([0, 0], add(d, t, 0.35)), fd = unit([0, 0], add(add([0, 0], shut, 1 - ch), open, ch));
    return { b, fd, l: lerp(7, 11.5, ch) * span + i * 0.4, w: 1.5 };
  });
  // the primaries off the hand, fanned like fingers when the wing is open, closed into one long tapering blade when folded
  const pri = [0, 0.22, 0.46, 0.72, 1].map((s, i) => {
    const b = add(wr, d2, B * s), open = unit([0, 0], add(t, d2, 0.75 + i * 1.05)), shut = rot(d2, sg * 4), fd = unit([0, 0], add(add([0, 0], shut, 1 - ch), open, ch));
    return { b, fd, l: [12, 14, 15.5, 16.5, 15][i] * lerp(0.9, 1, ch) * span, w: 1.45 };
  });
  const W = { d, t, wr, d2, hd, root, sec, pri, sg };
  if (sq === 1) return W;
  // a wing lying on the floor, seen along it: every point of it pressed toward the root's row
  const S = (q) => [root[0] + (q[0] - root[0]), root[1] + (q[1] - root[1]) * sq], F = (o) => { const b2 = S(o.b), e = S(add(o.b, o.fd, o.l)); return { ...o, b: b2, fd: unit(b2, e), l: len(sub(e, b2)) }; };
  return { ...W, wr: S(wr), hd: S(hd), d: unit(root, S(wr)), d2: unit(S(wr), S(hd)), t: unit([0, 0], [t[0], t[1] * sq]), sec: sec.map(F), pri: pri.map(F) };
}
// one flight feather: brown, its vane lit along the edge toward the light, a dark edge on the other side that parts it
// from the next; a primary is barred darker across its outer half, a secondary ends in a pale trailing edge; the tip is
// rounded and dark
function feather(L, F, far, band) {
  const n = perp(F.fd), ls = litSide(n);
  local(L, F.b, F.fd, n, F.l + 3, (a, b, x, y) => {
    if (a < -0.6 || a > F.l) return 0;
    const w = a > F.l - 2.2 ? F.w * Math.sqrt(Math.max(0, (F.l - a) / 2.2)) : F.w; if (Math.abs(b) > w) return 0;
    const sb = b * ls;
    // a wing lying folded: no bars of its own, the barring laid across the whole wing in a few clean bands
    if (band) { if (band(x, y)) return col(FA, 2, far); if (sb < -w + 0.8) return col(FA, 3, far); return col(FA, sb > w - 0.9 && !F.sec ? 5 : 4, far); }
    if (sb < -w + 0.8) return col(FA, 2, far);
    if (a > F.l - 1.6) return F.sec ? col(CR, sb > 0 ? 3 : 2, far) : col(FA, 2, far);
    if (!F.sec && a > F.l * 0.42 && Math.floor((a + F.ph) / 2.6) % 2 === 1) return col(FA, 3, far);
    return col(FA, sb > w - 0.9 ? 5 : 4, far);
  });
}
function wing(L, T, root, th, ch, far, o = {}) {
  const W = wingGeo(T(root), th, ch, (o.span || 1) * 1.12, o.sq || 1);
  // o.bands: so many dark bands, two pixels wide, evenly across the flight feathers and square to them
  let band = null;
  if (o.bands) {
    const tips = W.pri.map((F) => add(F.b, F.fd, F.l)), ax = unit(W.root, [tips.reduce((t, q) => t + q[0], 0) / tips.length, tips.reduce((t, q) => t + q[1], 0) / tips.length]);
    const sMax = Math.max(...tips.map((q) => dot2(sub(q, W.root), ax))), s0 = sMax * 0.52, s1 = sMax * 0.92, n = o.bands;
    // staggered (gaps of 3, 2 and 4) and thinning toward the tip, so they read as barring and not as hoops on a log
    const st = [[0, 2], [5, 2], [9, 1], [14, 1]].slice(0, n), sc = (s1 - s0) / 14;
    band = (x, y) => { const sv = dot2(sub([x + 0.5, y + 0.5], W.root), ax); for (const [c0, bw] of st) { const c = s0 + c0 * Math.min(1, sc); if (sv >= c && sv < c + bw) return true; } return false; };
  }
  [...W.pri].reverse().forEach((F, i) => feather(L, { ...F, ph: i * 0.9 + 0.6 }, far, band));
  W.sec.forEach((F, i) => feather(L, { ...F, sec: 1, ph: i * 1.3 }, far, band));
  // the coverts: a band along the arm, scalloped where it ends over the flight feathers, its leading edge lit
  const ln = len(sub(W.wr, W.root)) + len(sub(W.hd, W.wr));
  const segs = [[W.root, W.wr, W.d, 0], [W.wr, W.hd, W.d2, len(sub(W.wr, W.root))]];
  for (const [p0, p1, d, off] of segs) {
    const l = len(sub(p1, p0)), t = dot2(perp(d), W.t) >= 0 ? perp(d) : neg(perp(d)), leadLit = dot2(neg(t), L2) > -0.2;
    local(L, p0, d, t, l + 6, (a, b) => {
      if (a < -1.4 || a > l + 0.4) return 0; const s = (off + a) / ln, depth = lerp(4.4, 1.2, s) + Math.sin((off + a) * 1.3) * 0.8;
      if (b < -1.1 || b > depth) return 0;
      if (b < -0.15) return leadLit ? col(CR, 3, far) : col(FA, 4, far);
      if (b > depth - 0.9) return col(FA, 3, far);
      return col(FA, 5, far);
    });
  }
  return W;
}

// ---- the lance: an ash shaft lit along its upper side, a steel vamplate before the grip, a long steel point, and the
// guard's pennon of kite red with a cream stripe, swallow-tailed, flying back from under the head
const FORE = 43, HEADL = 8, BUTT = 14, WLEN = FORE + HEADL;
function lance(L, h0, u, p) {
  const h = add(h0, u, p.slide || 0), n = p.lying ? [u[1], -u[0]] : perp(u), lt = litSide(n), dm = p.far ? 1 : 0;
  bar(L, h, u, -BUTT, FORE, 0.5, (t, s) => (t < -BUTT + 1.5 ? IR[s > 0 ? 4 : 2] : s > 0 ? WD[4 - dm] : WD[2 - dm]));
  // the vamplate: a small cone of steel flaring toward the hand
  local(L, add(h, u, 2.2), u, n, 4, (a, b) => { if (a < -0.4 || a > 2.2) return 0; const w = 2.6 - a * 0.7; if (Math.abs(b) > w) return 0; return MT[b * lt > 0.8 ? 5 : b * lt > -0.6 ? 4 : 2]; });
  // the point: a long narrow head of steel, its ridge and lit edge bright
  local(L, add(h, u, FORE), u, n, HEADL + 2, (a, b) => {
    if (a < -0.2 || a > HEADL) return 0;
    const w = a < 1.8 ? 1.2 : 1.25 * (1 - (a - 1.8) / (HEADL - 1.8)) + 0.2; if (Math.abs(b) > w) return 0;
    const sb = b * lt;
    if (a < 1.2) return IR[sb > 0 ? 4 : 2];
    if (Math.abs(b) < 0.35) return MT[a > HEADL - 2.5 ? 6 : 5];
    if (sb > 0) return MT[4];
    return MT[2];
  });
  if (!p.noPennon) pennon(L, add(h, u, FORE - 0.5), u, p.pen ?? 0, p.penWave ?? 1, p.lying);
}
// the pennon: from the shaft just under the head, trailing back along it and away on the wind, swallow-tailed at its end
function pennon(L, at, u, ph, wave, lying) {
  const back = neg(u), up = lying ? [0, -1] : dot2(perp(u), [0, -1]) >= 0 ? perp(u) : neg(perp(u)), Ln = 10;
  for (let a = 0; a <= Ln; a += 0.25) {
    const sag = Math.sin(ph * Math.PI * 2 + a * 0.55) * 0.9 * wave * (a / Ln) + (lying ? 0 : a * 0.12), c0 = add(add(at, back, a), up, -sag);
    const hgt = lerp(3.4, 2.8, a / Ln), notch = a > Ln - 2.4 ? (a - (Ln - 2.4)) * 0.7 : 0;
    for (let s = 0; s <= hgt; s += 0.35) {
      if (Math.abs(s - hgt / 2) < notch) continue;
      const q = add(c0, up, -s + 0.3), row = s / hgt;
      const c = row < 0.28 ? KI[a < 1 ? 2 : 3] : row > 0.72 ? KI[1] : Math.abs(row - 0.5) < 0.16 ? CR[2] : KI[2];
      px(L, q[0], q[1], c);
    }
  }
}
// the thrust's streak: one tapered line off the shaft on its lit side, from behind the point back toward the fists,
// in the smear's own ramp, solid near the head and breaking into dither behind
function streak(L, h, u, l) {
  const n = lit(perp(u));
  for (let t = 0; t < l; t += 0.5) {
    const q = add(add(h, u, FORE + 2 - t), n, 3.2), x = Math.floor(q[0]), y = Math.floor(q[1]), k = t / l;
    if (k > 0.55 && bayer(x, y) < (k - 0.55) * 2.2) continue;
    L.px(x, y, k < 0.3 ? PH.smear[3] : k < 0.65 ? PH.smear[2] : PH.smear[1]);
  }
}

// a skirt of the guard's red coat under the breastplate, over the thighs, blown back
function coat(L, T, g, p) {
  const sw = clamp((p.sk || 0) + (p.wind || 0), -6, 9), a = g.at(2.2, 0.2), ln = p.skl ?? 9, b = add(a, [-sw * 0.6, ln]), m = add(a, [-sw * 0.2, ln * 0.5]);
  ribbon(L, [T(a), T(m), T(b)], [9.2, 9.6, 10.2], (s, uu) => {
    if (uu > ln - 1.2) return KI[s < -0.3 ? 2 : 1];
    if (s > 0.72) return KI[1];
    if (s < -0.7) return KI[4];
    if (Math.abs(s - 0.2) < 0.12 && uu > 2.5) return KI[1];
    return KI[s < -0.2 ? 3 : 2];
  }, { flat: true });
}

const R = plateRig({
  M: MT, k: K, wide: 0.9, chest: 0.98, pauldron: 0.72, farPauldron: 0.9, neck: 0.4, shN: -2, shF: 2, rim: 4,
  helm: { ...HEAD, pal: HEADPAL },
  arm, leg, hand,
  stand: { hip: [0, 27], lean: 12, curl: 2, anT: [6, 30], w: 120, af: [40, 40], fn: [-11, 1.5, 62], ff: [-16, 4.5, 70], th: 80, ch: 0.9, wind: 2 },
  wlen: WLEN,
  springs: { sk: ['hip', 0.09, 0.22, 1.3, 0.5] },
  weapon: (L, h, u, p) => lance(L, h, u, p),
  torso: ({ u, v, df, db, s, bl, x, y }) => {
    // the mail standard at the throat
    if (u > 16.3) return u > 17.3 ? MT[1] : mail(x, y, MT[2], MT[db < 1.5 ? 2 : 3]);
    // the belt of brown leather, its buckle gilt
    if (u > bl - 0.7 && u < bl + 0.9) { if (v > 1.6 && v < 3.0) return GD[u > bl + 0.1 ? 4 : 2]; return LT[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    // under the breastplate, the coat
    if (u < bl - 0.7) return KI[df < 1 ? 4 : db < 1 ? 1 : 2];
    if (u < 5.4) return KI[df < 1 ? 4 : db < 1 ? 1 : s < -0.2 ? 2 : 3];
    // the harness: a strap from the top of the shoulder across the breastplate to the belt at the front, a brass buckle on it
    const sv = lerp(4.2, -1.6, (u - 5.4) / 11);
    if (Math.abs(v - sv) < 0.8) return u > 10.6 && u < 12 ? GD[Math.abs(v - sv) < 0.3 ? 4 : 3] : LT[df < 2 ? 4 : v - sv > 0.3 ? 2 : 3];
    // the breastplate: the plackart's rolled upper edge, the keel, the lit front plane and the crown of the globe
    const pk = 7.4 + Math.max(0, v) * 0.3;
    if (u < 6.2) return MT[db < 1 ? 1 : df < 1 ? 4 : 2];
    if (u < pk) { if (u > pk - 0.8) return MT[df < 2.5 ? 4 : 3]; return MT[db < 1 ? 1 : df < 2 ? 3 : 2]; }
    if (u < pk + 0.7) return MT[1];
    const ridge = 1.2 + (u - 8) * 0.1;
    if (Math.abs(v - ridge) < 0.5 && u > 9.5 && u < 15.6) return MT[4];
    if (v > ridge) { if (df < 1) return MT[4]; if (df < 2.4 && u > 10 && u < 15.4) return MT[u > 11.8 && u < 13.6 ? 5 : 4]; return MT[3]; }
    return MT[db < 1 ? 1 : 2];
  },
  skirt: (L, { T, g, p }) => { if (!p.noSkirt) coat(L, T, g, p); },
  skirtSep: KI[0],
  back: (L, { T, g, p }) => { if (p.th !== undefined && !p.noWings) wing(L, T, p.rootF || g.at(13.4, -3.4), p.th + (p.thF ?? 20), p.chF ?? p.ch, true, { span: (p.span || 1) * 0.88, sq: p.sqF }); },
  backSep: FA[0],
  over: (L, { T, g, p }) => { if (p.th !== undefined && !p.noWings) wing(L, T, p.rootN || g.at(13.6, -3.2), p.th, p.ch, false, { span: p.span, sq: p.sqN, bands: p.bandsN }); },
  overSep: FA[0],
  front: (L, { T, p }) => { if (p.airW) { const [x, h, w] = p.airW; lance(L, T([x, -h]), snapU(dir(w)), { noPennon: 0, pen: 0.3 }); } },
  glow: (L, { T, g, p }) => { if (p.jab) streak(L, T(g.armN.hand), g.wu, p.jab); },
});
const { P, solve, tipOf } = R;
// the head face-down on the floor, pixelled for it and lit from above: the crown forward (right), the back of the skull
// and the flared tail lit along the top, the brim a ridge down the side, the bowl darkening to the floor, and under the
// side plate a strip of jaw and cheek in shadow, pressed to the floor; the neck at the left
R.HELMS.down = { at: [0, 6], g: [
  '...455555..',
  '.454435565.',
  '.3433245554',
  '.2333244443',
  '.1222233333',
  '.1222133332',
  'll111123221',
  'bbsss112221',
  'bbaasa0110.',
  '.aaaa..00..',
] };

function anims() {
  const S0 = R.cfg.stand;
  // the beat: wings high and open, out behind level, down and full (the body lifted on it), and folding up again; the
  // legs hang and swing a beat behind, the pennon flies
  const beat = (d, o = {}) => [
    f(d[0], P({ th: 84, ch: 0.85, hip: [0, 26.5], fn: [-10, 1, 60], ff: [-15, 4, 68], anT: [6, 29.5], pen: 0, ...o })),
    f(d[1], P({ th: 16, ch: 1, hip: [0, 27], fn: [-11, 1.5, 62], ff: [-16, 4.5, 70], pen: 0.25, ...o })),
    f(d[2], P({ th: -40, ch: 0.95, hip: [0, 28.5], fn: [-12, 3, 64], ff: [-17, 6, 72], anT: [6, 31.5], pen: 0.5, ...o })),
    f(d[3], P({ th: 44, ch: 0.45, hip: [0, 27.5], fn: [-11, 2, 62], ff: [-16, 5, 70], anT: [6, 30.5], pen: 0.75, ...o })),
  ];
  const move = { loop: true, frames: beat([5, 5, 6, 5]) };
  const idle = { loop: true, frames: beat([6, 6, 7, 6]) };
  // the tell: he rears back on the air, the wings thrown up and wide to check him, the lance coming down level at you,
  // his legs swinging under him; then the wings sweep back and fold and he tips forward over the couched lance
  const LV = { anT: [8, 29], w: 90, both: 8 };
  const attack = { loop: false, frames: [
    f(10, P({ ...LV, hip: [-2, 25], lean: -2, curl: -2, th: 96, ch: 1, fn: [2, 3, 30], ff: [-5, 2, 44], pen: 0.2, ht: -2 })),
    f(10, P({ ...LV, hip: [0, 24.5], lean: 20, curl: 4, th: 22, ch: 0.5, fn: [-21, 7, 74], ff: [-25, 11, 80], pen: 0.5, ht: 4 })),
  ], meta: {} };
  // the joust: wings folded back along him, flat out over the couched lance, the point at your breast, the legs streaming
  const CH = { ...LV, anT: [9, 30], hip: [0, 25], lean: 28, curl: 4, fn: [-24, 9, 82], ff: [-27, 13, 88], ht: 6, penWave: 0.35, wind: 7 };
  const charge = { loop: true, meta: { hit: [0, 1], box: [14, -40, 44, 26], at: [[54, -30], [54, -30]] }, frames: [
    f(4, P({ ...CH, th: 14, ch: 0.28, chF: 0.22, pen: 0.1, jab: 26 })),
    f(4, P({ ...CH, th: 17, ch: 0.32, chF: 0.26, hip: [0, 24.5], pen: 0.6, jab: 22 })),
  ] };
  // hurt: the blow knocks him back in the air, wings flung up, the lance thrown up; he beats down and steadies
  const hurt = { loop: false, frames: [
    f(3, P({ hip: [-2, 27], lean: -10, curl: -6, th: 100, ch: 0.8, w: 150, anT: [5, 32], ht: -12, fn: [-2, 3, 40], ff: [-8, 4, 50] })),
    f(6, P({ hip: [-1, 27], lean: 4, th: -24, ch: 0.9, w: 128, ht: -3, fn: [-9, 1.5, 58], ff: [-14, 4, 66] })),
  ] };
  // death: the blow doubles him over in the air, the lance slipping and the wings knocked askew; the wings fail and he
  // pitches over and drops head-first, the wings streaming up behind him and the lance falling away; he hits the floor
  // on his face, the wings bouncing up off his back, and lies there like a shot hawk, his wings draped over him and the
  // lance on the floor before him
  const open = { hn: 'open', hf: 'open', wn: null };
  const d0 = P({ air: 1, hip: [1, 26], lean: 34, curl: 14, anT: [12, 20], w: 145, af: [80, 40], th: 58, ch: 0.55, thF: 50, chF: 0.4, fn: [1, 6, 40], ff: [-5, 5, 50], ht: 14 });
  const d1 = P({ ...open, air: 1, airW: [24, 16, 118], hip: [2, 24], lean: 62, curl: 10, an: [40, 20], af: [24, 24], th: 46, ch: 0.5, thF: 34, chF: 0.45, fn: [-17, 25, 40], ff: [-21, 31, 50], ht: 10 });
  const d2 = P({ ...open, floorW: [26, 1, 96], hip: [-6, 6], lean: 84, curl: 6, an: [-84, -8], af: [-96, 4], th: 66, ch: 0.7, thF: 34, chF: 0.6, fn: [-24, 10, 70], ff: [-28, 14, 80], helm: 'down' });
  const lie = P({ ...open, floorW: [30, 1, 92], hip: [-6, 4], lean: 90, curl: 2, an: [-88, -4], afT: [21.6, 1.4], afB: -1, hf: 'fist', th: 6, ch: 0.55, thF: 36, chF: 0.5, bandsN: 4, fn: [-27, 1.5, 84], ff: [-30, 3, 80], helm: 'down', hx: -5 });
  const death = { loop: false, frames: [
    f(5, d0), f(7, d1), f(6, d2), f(30, lie),
    ...[0.3, 0.55, 0.8].map((dd) => f(5, lie, { o: { dissolve: dd } })),
  ] };
  return { move, idle, attack, charge, hurt, death };
}
export const kind = () => R.kindOf(anims);
export const skylancer = kind;
export const rig = R;
