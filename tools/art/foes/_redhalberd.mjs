import { veeAt } from '../heraldry.mjs';
// The Blood-red Halberdier (kind `redhalberd`, atlas foe_soldiery) on the garrison's plate rig (tools/art/foes/_plate.mjs),
// with limbs of his own: a polearm man of Velscour's city line in the Barbican, in the line's own livery (the Spearman,
// _redspear.mjs, is the man the rest are matched to): a hauberk of mail under the blood-red tabard struck with the gilt V,
// mail sleeves, gloves and boots of brown leather, grey-violet hose. His own: a comb morion of plain iron, its brim swept up
// into points, over a coif that frames a young face with a dark moustache; steel cops on the knees; and a glaive, a long
// single-edged blade with a hook at its back, on an ash haft taller than he is. He carries it upright before him in both
// fists, heaves it up high over his head and back (the tell) and brings it down in one chop that cleaves through your
// chest and on down to your knees. Struck down, he clings to the haft and slides down it; it tips away and falls from
// his hands, and he folds over his knees onto the floor.
// Timing, boxes and events are the old clip's to the tick (src/foes/soldiery.js reads them; soldiery.mjs puts them in
// the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, snapU, ENV, HERO, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, blend, litSide, bayer, unit, dot2, neg, L2, VOID } from './_plate.mjs';
import { grid } from '../px.mjs';
import { PHOBOS as PH } from '../palette.mjs';

const BL = PH.blood, MT = PH.plate, LT = PH.leather, HO = PH.hose, WD = ENV.wood, GD = ENV.gold, SK = HERO.skin;
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));
function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }
// mail: rows of links, a lit link on every other pixel, staggered row to row, on a ground a step darker (the line's own)
const mail = (x, y, lo, hi) => (((x + (y >> 1)) & 1) === 0 && (y & 1) === 0 ? hi : lo);

// ---- the head, facing forward (right): a comb morion of plain iron, its comb a half-moon standing up off a low bowl,
// lit along its roll, the bowl's crown lit either side of it; the brim swept up into points fore and aft, its upper face
// catching the light, its underside a dark line over the brow. Under it the coif of the line (the Spearman's): links
// lit only on the upper front, sinking a step round the back, down the nape and under the jaw; a young face, bare from
// brow to lip, a dark-brown moustache under the nose and stubble along the jaw. 0-6 the iron; m n o the coif's links
// (shadow to lit); a s S T the skin, k the eye, b the stubble, B the moustache
const HEADG = [
  '.....3556.....',
  '....345565....',
  '....233334....',
  '....223333....',
  '..1245555541..',
  '4.1223344443.5',
  '34.111222233.4',
  '.233333344443.',
  '..0000000000..',
  '.ccccccssTT...',
  '.ccccsSSTkT...',
  'cccccsSSSSTT..',
  'cccccsSBBBS...',
  'cccccsbSSSb...',
  'ccccccbbbb....',
  '.ccccccccc....',
  '..cccccccc....',
  '...cccccc.....'];
const coifLit = (x, y) => y <= 12 && x - y >= -6;
const HEAD = { at: [6, 17], shear: 0.2, g: HEADG.map((r, y) => [...r].map((ch, x) => (ch !== 'c' ? ch : coifLit(x, y) ? (mail(x, y, 0, 1) ? 'o' : 'n') : mail(x, y, 0, 1) ? 'n' : 'm')).join('')) };
const HEADPAL = { m: MT[1], n: MT[2], o: MT[3], a: SK[0], s: SK[1], S: SK[2], T: SK[3], k: VOID, b: HERO.stubble[0], B: HERO.hair[2] };

// ---- gloves of brown leather pixelled as grids at eight angles (the line's own)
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
    far, a0, a1, extra: (aa, b, t, dl, dd) => (dl < 1 ? 3 : dd < 1 ? 1 : 2),
  });
  sleeve(sh, el, 2.4, 2.1, -1, 0.6); sleeve(el, wr, 2.1, 1.7, -0.6, 0.4);
  { const box = (p0, p1, w) => { const u = unit(p0, p1), n = perp(u), l = len(sub(p1, p0)); local(L, p0, u, n, l + 4, (aa, b, x, y) => (aa > 0.4 && aa < l - 0.2 && Math.abs(b) < w - 1 && L.a(x, y) && L.get(x, y) === col(MT, 2, far) ? mail(x, y, col(MT, 2, far), col(MT, 3, far)) : 0)); };
    box(sh, el, 2.2); box(el, wr, 1.9); }
  { const n = perp(uf), ls = litSide(n); local(L, wr, uf, n, 4, (aa, b) => { if (aa < -1.2 || aa > 0.8 || Math.abs(b) > 1.8 + Math.max(0, -aa) * 0.6) return 0; return col(LT, b * ls > 0.6 ? 4 : aa < -0.7 ? 1 : 3, far); }); }
  if (o.p.flap !== false) { const n = perp(ua), ls = litSide(n); local(L, add(sh, ua, 0.4), ua, n, 5, (aa, b) => { if (aa < -1.4 || aa > 2.6 - Math.abs(b) * 0.25 || Math.abs(b) > 3.2) return 0; if (aa > 1.8 - Math.abs(b) * 0.25) return col(BL, 1, far); return col(BL, b * ls > 1.4 ? 4 : b * ls > -1.2 ? 3 : 2, far); }); }
  hand(L, hd, uf, o.hand, far);
}

// ---- the legs: grey-violet hose past the knee, a steel cop strapped over it, brown boots from a hand under the knee
const BOOT = {
  flat: { at: [2, 1], g: ['.343......', '.2443.....', '.23443....', '.2334443..', '1223333444', '.11111111.'] },
  tip: { at: [2, 1], g: ['.343....', '.2443...', '.23444..', '.123444.', '..123344', '...11222'] },
  heel: { at: [2, 1], g: ['.343...4', '.2443.44', '.234444.', '.123331.', '.1111...'] },
  down: { at: [2, 2], g: ['.443', '3443', '2343', '2342', '2332', '1231', '.12.'] },
  // lying on its instep, the toe pointed back along the floor and the sole turned up: the heel a dark block over the
  // ankle, the sole a dark line along the top to the toe, the upper lit beneath it (a kneeling man folded forward)
  back: { at: [8, 2], g: ['.....0000.', '.000001223', '0233444443', '.1223333..'] },
};
const BOOTI = {}; const bootImg = (key, far) => BOOTI[key + far] || (BOOTI[key + far] = grid(BOOT[key].g, Object.fromEntries([0, 1, 2, 3, 4].map((i) => [String(i), LT[clamp(i + (far ? 0 : 1), 0, 5)]]))));
function leg(L, T, g, lg, far) {
  const hp = T(lg.root), kn = T(lg.knee), an = T(lg.ankle), fr = frontOf(lg.root, lg.knee, lg.ankle, [1, 0]);
  const hose = (a, b, t, dl, dd) => (dl < 1 ? 4 : dd < 1 ? 1 : dl < 2 ? 3 : 2);
  R.piece(L, hp, kn, fr, (t) => [lerp(2.9, 2.2, t), -lerp(3.2, 2.3, t)], { far, ramp: HO, a0: -1.5, a1: 0.8, extra: hose });
  R.piece(L, kn, an, fr, (t) => [lerp(2.4, 1.9, t), -(lerp(2.3, 1.8, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.0)], { far, ramp: HO, a0: -0.5, a1: -6, extra: hose });
  // the boot's leg from a hand under the knee, its top turned down
  R.piece(L, kn, an, fr, (t) => [lerp(2.6, 2.0, t), -(lerp(2.5, 1.9, t) + Math.sin(clamp(t / 0.78) * Math.PI) * 1.1)], {
    far, ramp: LT, a0: 3.6, a1: 1,
    extra: (a, b, t, dl, dd) => (a < 5.8 ? (a < 4.6 ? 2 : dl < 1.2 ? 5 : 4) : dl < 1 ? 4 : dd < 1 ? 1 : 2),
  });
  // the knee cop: a small almond of the line's iron over the knee, its glint up and forward
  { const ut = unit(hp, kn), us = unit(kn, an), ax = unit([0, 0], add(ut, us)), n0 = perp(ax), n = dot2(n0, fr) >= 0 ? n0 : neg(n0);
    local(L, add(kn, n, 1.0), ax, n, 5, (a, b) => {
      const e = (a / 2.4) ** 2 + (b / 2.0) ** 2; if (e > 1) return 0;
      const v = -a / 2.4 * 0.7 + (b / 2.0) * 0.7;
      return col(MT, far ? (v > -0.2 ? 3 : v > -0.7 ? 2 : 1) : v > 0.35 && e < 0.5 ? 5 : v > -0.2 ? 4 : v > -0.7 ? 3 : 1, 0);
    }); }
  const key = lg.pitch < -150 ? 'back' : lg.pitch < -60 ? 'down' : lg.pitch > 14 ? 'tip' : lg.pitch < -10 ? 'heel' : 'flat', ft = BOOT[key];
  L.blit(bootImg(key, far ? 1 : 0), Math.round(an[0] - ft.at[0]), Math.round(an[1] - ft.at[1]));
}

// ---- the torso's outline (the line's): a man in mail under a tabard, straight in front, the shoulders rounding in
const prof = {
  front: (u) => (u < 4 ? 4.0 : u < 8 ? lerp(4.0, 4.6, (u - 4) / 4) : u < 13 ? lerp(4.6, 5.2, (u - 8) / 5) : u < 15.5 ? lerp(5.2, 4.6, (u - 13) / 2.5) : lerp(4.6, 3.2, (u - 15.5) / 2.9)),
  back: (u) => (u < 4 ? -4.4 : u < 8 ? lerp(-4.4, -4.2, (u - 4) / 4) : u < 14.5 ? lerp(-4.2, -5.4, (u - 8) / 6.5) : lerp(-5.4, -3.4, (u - 14.5) / 3.9)),
};
// Gilt horns on the breast, in the guard's local coordinates.
const device = veeAt(7, 0, 0);
const vee = (u, v) => device(Math.round(v - 2.3), Math.round(16 - u));

// ---- the glaive: an ash haft taller than he is, with an iron shoe; an iron socket with its langets; a long single-edged blade, its edge
// swelling forward and sweeping up to meet the back at the point, a hook at its back by the socket. FORE px of haft
// ahead of the near fist to the socket, BUTT behind it; the edge on the side the haft's normal points (it leads a chop)
const FORE = 26, SOCK = 3, BLADE = 17, BUTT = 38, WLEN = FORE + SOCK + BLADE;
// p.slide runs the whole haft that far along its line through the fists (forward on the chop, down to the floor at rest)
// Lying flat on the floor the blade is seen nearly edge on: its width is drawn at less than half, the hook a nub.
function glaive(L, h0, u, p) {
  const h = add(h0, u, p.slide || 0), flat = p.lying && Math.abs(u[1]) < 0.3, sq = flat ? 2.2 : 1;
  const n = p.lying ? [u[1], -u[0]] : perp(u), lt = litSide(n), dm = p.far ? 1 : 0;
  bar(L, h, u, -BUTT, FORE, 0.6, (t, s) => (t < -BUTT + 2 ? MT[s > 0 ? 4 : 2] : s > 0 ? WD[4 - dm] : WD[2 - dm]));
  bar(L, add(h, u, FORE - 2), u, 0, SOCK + 2, 0.8, (t, s) => MT[t < 1 ? 2 : s > 0.3 ? 4 : s > -0.3 ? 3 : 1]);
  local(L, add(h, u, FORE + SOCK), u, n, BLADE + 6, (a, b0) => {
    const b = b0 * sq;
    // the hook: a short beak off the back, turned toward the point
    if (b < -0.9 && a > 0.2 && a < 4.2) { const m = 1.6 + (-b - 0.9) * 0.55, w = 1.25 - (-b - 0.9) * 0.28; if (b > -4.4 && Math.abs(a - m) < w) return MT[a > m ? 4 : 2]; }
    if (a < -0.2 || a > BLADE) return 0;
    // the back runs straight up the haft's line and sweeps over toward the edge in its last quarter; the edge swells
    // out to its belly two-fifths of the way along and curves up to meet it at the point
    const k = a / BLADE, back = -1.1 + (k > 0.76 ? ((k - 0.76) / 0.24) ** 1.4 * 4.2 : 0);
    const belly = 6.2 * Math.sin(Math.min(1, a / 4.2) * Math.PI / 2) * (k > 0.4 ? 1 - ((k - 0.4) / 0.6) ** 1.8 : 1);
    const e = Math.max(-1.1 + belly, back + 0.6);
    if (b < back || b > e || (k > 0.9 && e - back < 1.2)) return 0;                // no lone pixel at the point
    if (b > e - 1.0 * sq) return MT[k > 0.3 && k < 0.85 ? 6 : 5];                    // the edge, honed bright
    if (b < back + 0.9 * sq) return MT[2];                                             // the back, in shade
    if (!flat && b * lt > 0 && Math.abs(b - (back + e) / 2) < 0.6) return MT[4];       // the fuller's lit lip
    return MT[3];
  });
}

const R = plateRig({
  M: MT, k: 1, wide: 0.92, chest: 1, pauldron: 0, neck: 0.5, shN: -1.4, shF: 2, rim: 4,
  B: { T: 17, UA: 8.6, FA: 8, TH: 15, SH: 14.5 },
  helm: { ...HEAD, pal: HEADPAL },
  prof, arm, leg, hand,
  stand: { hip: [0, 31], lean: 3, curl: 1, anT: [14, 35], w: 180, both: 9, hn: 'fist', hf: 'fist', fn: [6, 0, 0], ff: [-6, 0, 0] },
  wlen: WLEN,
  springs: { sk: ['hip', 0.09, 0.22, 1.3, 0.5] },
  weapon: (L, h, u, p) => glaive(L, h, u, p),
  torso: ({ u, v, df, db, s, bl, x, y }) => {
    if (u > 16.4) return u > 17.6 ? MT[1] : mail(x, y, MT[2], MT[db < 1.5 ? 2 : 3]);
    if (u > bl - 0.7 && u < bl + 0.9) { if (v > 1.6 && v < 3.2) return GD[u > bl + 0.1 ? 4 : 2]; return LT[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    if (vee(u, v)) return GD[df < 2.2 ? 4 : u > 11.6 ? 3 : 2];
    if (df < 1) return BL[4];
    if (db < 1) return BL[0];
    if (db < 2.2) return BL[1];
    return BL[s < -0.2 ? 2 : 3];
  },
  skirt: (L, { T, g, p }) => tabardSkirt(L, T, g, p),
  skirtSep: BL[0],
  glow: (L, { F, T, p }) => { if (p.fan) drawFan(L, p.fan, T, F.img); },
});
const { P, solve, tipOf, stepFoot } = R;
// face down: the head turned onto the floor, the face in its own shadow (no eye, the cheek dark), the morion's brim on the floor
{ const g = HEAD.g.map((r) => r.replace(/[TS]/g, 's').replace(/k/g, 'a')), H = g.length, Wd = Math.max(...g.map((r) => r.length)), rows = g.map((r) => r.padEnd(Wd, '.'));
  R.HELMS.down = { g: Array.from({ length: Wd }, (_, y) => Array.from({ length: H }, (_, x) => rows[H - 1 - x][y]).join('')), at: [0, HEAD.at[0]] }; }
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

function tabardSkirt(L, T, g, p) {
  const sw = clamp(p.sk || 0, -5, 6), a = g.at(2.0, 0.1), ln = p.skl ?? 12, b = add(a, [0.4 - sw * 0.5, ln]), m = add(a, [0.3 - sw * 0.15, ln * 0.5]);
  ribbon(L, [T(a), T(m), T(add(b, [0, 1.6]))], [8.6, 9.2, 9.6], (s, uu, x, y) => (uu > ln - 0.4 ? (s > 0.6 ? MT[1] : mail(x ?? 0, y ?? 0, MT[2], MT[3])) : 0), { flat: true });
  ribbon(L, [T(a), T(m), T(b)], [9, 9.6, 10.2], (s, uu) => {
    if (uu > ln - 1.2) return BL[s < -0.3 ? 2 : 1];
    if (s > 0.7) return BL[0];
    if (s < -0.72) return BL[4];
    if (Math.abs(s - 0.18) < 0.12 && uu > 2.5) return BL[1];
    return BL[s < -0.25 ? 3 : 2];
  }, { flat: true });
}

// the glaive's smear: the sector its blade swept about the fists, in the steel's own ramp, all of it dither: broken in
// its first third out from the hands, thin toward the tail of the sweep, densest (never solid) along the point's path
function drawFan(L, fn, T, under) {
  const c = T(fn.c), a0 = fn.a0, a1 = fn.a1, ccw = a1 < a0, R1 = fn.r1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r > R1 || r < 1) continue; let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= Math.PI * 2; while (an < a0 - Math.PI * 2) an += Math.PI * 2; } else { while (an < a0) an += Math.PI * 2; while (an > a0 + Math.PI * 2) an -= Math.PI * 2; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const k = r / R1, rim = R1 - r < 1.6, ik = fn.inner || 0;
    if (k < ik) continue;
    const kk = ik ? (k - ik) / (1 - ik) : k;
    let d;
    if (ik) {
      // a band the blade's depth along the point's path: broken to a scatter over its first third, thickening to the
      // blade, densest (never solid) toward its outer edge, in four steel tones
      d = (t < 0.34 ? 0.16 * (t / 0.34) : 0.16 + 0.42 * ((t - 0.34) / 0.66)) * (0.5 + 0.5 * kk);
      if (rim) d = Math.min(0.62, d + 0.16);
    } else {
      d = kk < 0.34 ? 0.12 * (kk / 0.34) * t : (0.1 + 0.44 * kk) * t ** 1.3;
      if (rim) d = Math.min(0.56, d + 0.2 * t);
      else if (t > 0.88 && k > 0.4) d = Math.min(0.58, d + 0.18);
    }
    if (y >= T([0, 0])[1]) continue;                                                   // never below the floor
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? MT[t > 0.6 ? 6 : 5] : d > 0.36 ? MT[5] : ik && kk < 0.45 ? MT[3] : MT[4]);
  }
}
const fanOf = (c, ta, tb, dirn = 1, sweep = 1.7, inner = 0) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  if (dirn > 0) while (a1 < s0) a1 += Math.PI * 2; else while (a1 > s0) a1 -= Math.PI * 2;
  const a0 = Math.abs(a1 - s0) > sweep ? a1 - Math.sign(a1 - s0) * sweep : s0;
  return { c, a0, a1, r1, inner };
};
// the point of the glaive in a pose, the haft's slide through the fists included
const tip = (p) => tipOf(p, WLEN + (p.slide || 0));
const fan = (a, b, d = 1, sweep = 1.7, inner = 0) => fanOf(solve(b).armN.hand, tip(a), tip(b), d, sweep, inner);
// a planted foot stays on its pixel of the floor; the heel lifts about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, 0, 0] : j === W.pl - 1 ? [x + 2, 2, 16] : q; };

// the haft's slide through the fists that sets the butt's foot at height bh (it runs along its own line)
const groundAt = (q, bh) => { const g = solve(q), hd = g.armN.hand, u = g.wu; return { ...q, slide: +(BUTT + (-bh - hd[1]) / u[1]).toFixed(2) }; };
// the butt's foot in a pose: [x, h]
const buttOf = (q) => { const g = solve(q), b = add(g.armN.hand, g.wu, -BUTT + (q.slide || 0)); return [b[0], -b[1]]; };

function anims() {
  // idle: the glaive stood upright on its butt beside his front boot, the near fist at his belt with the arm hanging
  // easy at his side, the far fist above it at his breast; the blade high over his morion and clear of his face, the
  // gilt V clear above the arm; he breathes, the haft stays where it stands and the fists ride it
  const CARRY = { an: [30, 50], tw: -0.5, w: 180, both: 10 };
  const idle = { loop: true, frames: [
    f(12, groundAt(P({ ...CARRY }), 0.5)),
    f(8, groundAt(P({ ...CARRY, hy: -1, an: [30, 51] }), 0.5)),
    f(12, groundAt(P({ ...CARRY, hip: [0, 30.5], an: [30, 50.5] }), 0.5)),
    f(8, groundAt(P({ ...CARRY, an: [30, 51] }), 0.5)),
  ] };
  // walk: the line's march, each foot planted five frames of eight against the pace, the glaive carried upright a
  // little off the floor, riding the fists
  const W = { adv: 3.25, x0: 6, n: 8, pl: 5, lift: [3, 5, 2.8] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const carried = idle.frames[0].p.slide + 2.5;
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(5, P({
    ...CARRY, hip: [0, 31 + bob[i]], lean: 5 + roll[i] * 2, tw: -0.5 + roll[i], fn: plant(i), ff: plant(i + 4),
    an: [30 + roll[i] * 3, 50 - bob[(i + 7) % 8]], slide: carried,
  }), { adv: 3.25 })) };

  // the chop: he drops the glaive back behind him to the tail guard, the blade trailing low at his heels, its edge
  // turned up, and the butt up before his chest, his weight back (held: the tell, his face clear; the rear foot holds
  // its pixel); he steps in and wheels it up and over the top, the haft running out through his fists, cleaves level
  // through your chest and drives it on down to your knees, his weight behind it (the shake), held there, the back toe
  // pinned while its heel lifts; he draws it up again, the front foot lifting, and stands it up before him
  const RF = [-6, 0, 0], FN = GUARD.fn;
  const a0 = P({ hip: [-2, 30.5], lean: 0, curl: -1, tw: -0.4, anT: [5, 37], w: 268, both: -9, fn: FN, ff: RF, ht: -2, slide: 6 });
  const a1 = P({ hip: [-4, 29], lean: -6, curl: -3, tw: -0.8, anT: [-2, 36], w: 296, both: -8, fn: [9, 2, -12], ff: RF, ht: -3, slide: 4 });
  const a2 = P({ hip: [0, 30], lean: 6, curl: 2, tw: 0.4, anT: [11, 54], w: 146, both: -11, fn: [13, 3.5, -4], ff: [-6, 0.5, 8] });
  const a3 = P({ hip: [6, 28], lean: 18, curl: 4, tw: 1.4, anT: [18, 38], w: 92, both: -11, fn: [17, 0, 0], ff: [-6, 1.5, 18], ht: 4, slide: 5 });
  const a4 = P({ hip: [7, 26], lean: 26, curl: 6, tw: 1.6, anT: [18, 36], w: 66, both: -11, fn: [17, 0, 0], ff: [-6, 2, 24], ht: 8, slide: 4 });
  const a5 = { ...a4, lean: 25, curl: 5, ht: 6 };
  const a6 = P({ hip: [2, 29], lean: 9, curl: 3, tw: 0.5, anT: [14, 38], w: 140, both: -10, fn: [12, 3, -8], ff: RF, ht: 2 });
  const a7 = groundAt(P({ ...CARRY, hip: [1, 30.5], lean: 4, an: [32, 46], fn: FN, ff: RF }), 2);
  const band = (fn, deep = 8) => ({ ...fn, inner: Math.max(0, 1 - deep / fn.r1) });
  const attack = { loop: false, frames: [
    f(5, a0), f(14, a1, { ev: { tell: 1 } }),
    f(2, { ...a2, fan: band(fan(a1, a2, 1, 0.9), 7) }),
    f(2, { ...a3, fan: band(fan(a2, a3, 1, 1.2)) }, { hit: [34, -43, 34, 14] }),
    f(7, { ...a4, fan: band(fan(a3, a4, 1, 0.6), 7) }, { ev: { shake: 1 }, hit: [34, -36, 32, 22] }),
    f(4, a5), f(7, a6), f(5, a7),
  ] };

  // hurt: the blow rocks him back on his heels, the glaive's blade thrown back, the head snapped back
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 31], lean: -9, curl: -6, anT: [11, 37], w: 200, both: 9, ht: -12, fn: [7, 2, -14] })),
    f(8, P({ hip: [-2, 31], lean: -2, curl: -2, anT: [12, 35], w: 186, both: 9, ht: -4 })),
  ] };

  // death: he reels; the haft's butt comes down to the floor at x 11 and he clings to it with both fists, and slides
  // down the standing haft onto his knees; it tips away from him about its butt and falls out of his open hands, and
  // he folds forward over his knees, hips highest, his back curving down to his shoulders, the morion's brim on the
  // floor, his boots lying soles up behind him and his arms limp at his sides; the glaive lies where it fell, its butt
  // where it stood
  const open = { hn: 'open', hf: 'open' };
  const BX = 11, grounded = (x, a) => { const u = snapU(dir(a)); return [x + u[0] * BUTT, -u[1] * BUTT + 0.6, a]; };
  const KNEEL = (hx) => ({ fn: [hx - 11, -1.5, -170], ff: [hx - 13, -0.5, -170] });
  const d0 = groundAt(P({ hip: [-3, 31], lean: -12, curl: -7, anT: [11, 38], w: 194, both: 9, ht: -14, fn: [7, 2.5, -16] }), 2.5);
  const d1 = groundAt(P({ hip: [-2, 26], lean: 8, curl: 10, anT: [BX, 28], w: 180, both: 11, ht: 10, fn: [8, 0, 0], ff: [-6, 2.5, 14], hn: 'fist', hf: 'fist' }), 0.5);
  const d2 = groundAt(P({ hip: [-4, 15], lean: 12, curl: 14, anT: [BX, 22], w: 180, both: 11, ht: 14, ...KNEEL(-4) }), 0.5);
  const d3 = P({ ...open, wn: null, both: undefined, floorW: grounded(BX, 140), hip: [-5, 14.5], lean: 34, curl: 18, an: [40, 40], af: [20, 50], ...KNEEL(-5), ht: 20 });
  const LIE = [BX + BUTT, 1, 90];
  const d4 = P({ ...open, wn: null, both: undefined, floorW: LIE, floorBack: 1, hip: [-6, 16.5], lean: 86, curl: 22, an: [10, -40], af: [4, -30], ...KNEEL(-6), helm: 'down', skl: 8 });
  const d5 = P({ ...open, wn: null, both: undefined, floorW: LIE, floorBack: 1, hip: [-6, 16], lean: 110, curl: 25, an: [-25, -65], af: [-20, -70], ...KNEEL(-6), helm: 'down', skl: 7 });
  const death = { loop: false, frames: [
    f(5, d0), f(6, d1), f(7, d2), f(5, d3), f(3, d4), f(18, d5),
    ...[0.3, 0.55, 0.8].map((d) => f(5, d5, { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, hurt, death };
}
export const kind = () => R.kindOf(traversal(anims, { k: 0.85 }));   // jump and land: tools/art/foes/_plated.mjs
export const redhalberd = kind;
export const rig = R;
export const HAFT = { BUTT, FORE, WLEN };
