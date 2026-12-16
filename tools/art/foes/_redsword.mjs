// The Blood-red Swordsman (kind `redsword`, atlas foe_soldiery) on the garrison's plate rig (tools/art/foes/_plate.mjs),
// with limbs of his own: the common swordsman of Velscour's blood-red city line, the man Straker crosses blades with
// most. He is dressed as the line is (the Spearman, tools/art/foes/_redspear.mjs, sets it): a hauberk of mail under the
// blood-red tabard with the gilt V, its hem banded dark; mail sleeves, brown gloves, grey-violet hose, brown boots. His
// own: a broad kettle hat of plain steel over a bare, bearded face, a mail aventail at the nape; an empty scabbard
// slung back from the belt; a falchion, a short heavy blade with one edge, widening to a clipped point. Light and quick:
// he keeps the blade low before him and his free hand up behind him for balance; he draws the blade back at arm's
// length behind him with the free hand thrust out at you (the tell), then whips it round over the top and level at your
// head, and on down across your chest. Struck down, he doubles over a hand to the wound, the falchion knocked skittering
// from his fingers; he stumbles after it, pitches onto his face and lies reaching for it, a hand short, the hat rolled
// on ahead. Timing, boxes and events are the old clips' to the tick (src/foes/soldiery.js reads them; soldiery.mjs puts
// them in the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, ENV, HERO, f, add, sub, len, dir, perp, lerp, clamp, ribbon, local, bar, blend, litSide, bayer, unit, dot2, neg, L2, VOID, snapU, shear } from './_plate.mjs';
import { grid } from '../px.mjs';
import { PHOBOS as PH } from '../palette.mjs';

const BL = PH.blood, MT = PH.plate, LT = PH.leather, HO = PH.hose, BK = PH.black, GD = ENV.gold, IR = ENV.iron, SK = HERO.skin;
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];
const lit = (n) => (dot2(n, L2) >= 0 ? n : neg(n));
function frontOf(a, m, b, fb) { const d = unit(a, b), off = sub(m, add(a, d, dot2(sub(m, a), d))); return len(off) < 0.4 ? fb : unit([0, 0], off); }
// mail: rows of links, a lit link on every other pixel, staggered row to row, on a ground a step darker
const mail = (x, y, lo, hi) => (((x + (y >> 1)) & 1) === 0 && (y & 1) === 0 ? hi : lo);

// ---- the head, facing forward (right): a kettle hat, its round crown raised to a low ridge, the broad brim drooping
// fore and aft and lit along its top; under it a bare face in the brim's shadow, a dark eye, a straight nose, a full
// trimmed brown beard; a short aventail of mail from the hat's rim over the nape. 0-6 the steel; n o m the mail (ground, links,
// shadow); a s S T the skin (shadow to lit), k the eye; b B the beard (dark, lit); h j the hair
const HEAD = { at: [9, 14], mt: [10, 0], shear: 0.2, g: [
  '........23445',
  '......123344555',
  '.....11233344555',
  '.....11222334445',
  '.4555322222233335554.',
  '3...nonoaasssSs.....3',
  '....ononaaSSkSs',
  '....nonoaasSSSST',
  '....ononabSSSSs',
  '....nonobbBsSaS',
  '....ononbBbBbBb',
  '.....nonbbBbBb',
  '.....mnonbbbb',
  '......mnnnm',
  '.......mm'] };
const HEADPAL = { m: MT[1], n: MT[2], o: MT[3], a: SK[0], s: SK[1], S: SK[2], T: SK[3], k: VOID, b: LT[2], B: LT[3], h: BK[2], j: BK[4] };
// lying on his face, the hat gone: the back of the head uppermost under cropped dark hair, the crown toward his reach,
// an ear, the cheek and the beard against the floor; `at` the neck
const LIE = { at: [0, 4], g: [
  '....jjjjjj...',
  '..jjjjjjjjjh.',
  '.ajjjjjjjjjhh',
  'asjjjjjjjjhhh',
  'assSjjjjjhhhh',
  '.bbsSsssshhh.',
  '.bbbsSkssss..',
  '..bbbbssa....'] };
// the kettle hat alone, knocked loose: as worn, tipped, and turned over on its crown
const HAT = { at: [10, 5], g: [...HEAD.g.slice(0, 5), '3' + '.'.repeat(19) + '3'] };
const HATS = { up: HAT, tilt: shear(HAT, -0.4), over: { at: [10, 5], g: [...HAT.g].reverse().map((r) => r.replace(/[0-6]/g, (c) => String(clamp(6 - +c, 0, 6)))) } };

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
  sleeve(sh, el, 2.4, 2.1, -1, 0.6); sleeve(el, wr, 2.1, 1.7, -0.6, 0.4);
  { const box = (p0, p1, w) => { const u = unit(p0, p1), n = perp(u), l = len(sub(p1, p0)); local(L, p0, u, n, l + 4, (aa, b, x, y) => (aa > 0.4 && aa < l - 0.2 && Math.abs(b) < w - 1 && L.a(x, y) && L.get(x, y) === col(MT, 2, far) ? mail(x, y, col(MT, 2, far), col(MT, 3, far)) : 0)); };
    box(sh, el, 2.2); box(el, wr, 1.9); }
  { const n = perp(uf), ls = litSide(n); local(L, wr, uf, n, 4, (aa, b) => { if (aa < -1.2 || aa > 0.8 || Math.abs(b) > 1.8 + Math.max(0, -aa) * 0.6) return 0; return col(LT, b * ls > 0.6 ? 4 : aa < -0.7 ? 1 : 3, far); }); }
  // the tabard's shoulder: a short flap of the blood red over the top of the near arm, its edge banded dark
  if (!far) { const n = perp(ua), ls = litSide(n); local(L, add(sh, ua, 0.4), ua, n, 5, (aa, b) => { if (aa < -1.4 || aa > 2.6 - Math.abs(b) * 0.25 || Math.abs(b) > 3.2) return 0; if (aa > 1.8 - Math.abs(b) * 0.25) return BL[1]; return BL[b * ls > 1.4 ? 4 : b * ls > -1.2 ? 3 : 2]; }); }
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

// ---- the torso's outline, the line's own: a man in mail under a tabard, a little deeper at the chest than the waist
const prof = {
  front: (u) => (u < 4 ? 4.0 : u < 8 ? lerp(4.0, 4.6, (u - 4) / 4) : u < 13 ? lerp(4.6, 5.2, (u - 8) / 5) : u < 15.5 ? lerp(5.2, 4.6, (u - 13) / 2.5) : lerp(4.6, 3.2, (u - 15.5) / 2.9)),
  back: (u) => (u < 4 ? -4.4 : u < 8 ? lerp(-4.4, -4.2, (u - 4) / 4) : u < 14.5 ? lerp(-4.2, -5.4, (u - 8) / 6.5) : lerp(-5.4, -3.4, (u - 14.5) / 3.9)),
};
// Velscour's V on the breast, in gilt: two bands from the shoulders meeting low at the middle of the chest
const vee = (u, v) => { const e = Math.abs(v - 3.1), uc = 11.4 + e * 1.3; return e < 2.1 && u > uc && u < uc + 1.45; };

const R = plateRig({
  M: MT, k: 1, wide: 0.92, chest: 1, pauldron: 0, neck: 0.5, shN: -2.2, shF: 2, rim: 4,
  B: { T: 17, UA: 8.6, FA: 8, TH: 15, SH: 14.5 },
  helm: { ...HEAD, pal: HEADPAL },
  prof, arm, leg, hand,
  stand: { hip: [0, 30.5], lean: 6, curl: 1, anT: [8, 36], w: 116, afT: [-8, 33], hn: 'fist', hf: 'fist', fn: [7, 0, 0], ff: [-7, 0, 0] },
  wlen: 0,   // set below, with the falchion
  springs: { sk: ['hip', 0.09, 0.22, 1.3, 0.5], sc: ['hip', 0.07, 0.18, 1.1, 0.3] },
  weapon: (L, h, u, p) => falchion(L, h, u, p),
  torso: ({ u, v, df, db, s, bl, x, y }) => {
    // the aventail and the hauberk's collar of mail round the neck
    if (u > 16.4) return u > 17.6 ? MT[1] : mail(x, y, MT[2], MT[db < 1.5 ? 2 : 3]);
    // the sword belt of brown leather, slung level, its buckle gilt
    if (u > bl - 0.7 && u < bl + 0.9) { if (v > 1.6 && v < 3.2) return GD[u > bl + 0.1 ? 4 : 2]; return LT[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2]; }
    // the tabard: its front plane lit down the edge, the side in shade; the V on it
    if (vee(u, v)) return GD[df < 2.2 ? 4 : u > 11.6 ? 3 : 2];
    if (df < 1) return BL[4];
    if (db < 1) return BL[0];
    if (db < 2.2) return BL[1];
    return BL[s < -0.2 ? 2 : 3];
  },
  back: (L, { T, g, p }) => { if (!p.noScab) scabbard(L, T, g, p); },
  backSep: LT[0],
  skirt: (L, { T, g, p }) => { if (!p.noSkirt) tabardSkirt(L, T, g, p); },
  skirtSep: BL[0],
  front: (L, ctx) => { const { T, p } = ctx; if (p.hat) hatAt(L, T, p.hat); },
  glow: (L, { F, T, p }) => { if (p.fan) drawFan(L, p.fan, T, F.img); if (p.sweep) drawSweep(L, p.sweep, T, F.img); },
});
const { P, solve, tipOf, stepFoot } = R;
R.HELMS.lie = LIE;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

function tabardSkirt(L, T, g, p) {
  const sw = clamp(p.sk || 0, -5, 6), a = g.at(2.0, 0.1), ln = p.skl ?? 12, b = add(a, [0.4 - sw * 0.5, ln]), m = add(a, [0.3 - sw * 0.15, ln * 0.5]);
  ribbon(L, [T(a), T(m), T(add(b, [0, 1.6]))], [8.6, 9.2, 9.6], (s, uu, x, y) => (uu > ln - 0.4 ? (s > 0.6 ? MT[1] : mail(x ?? 0, y ?? 0, MT[2], MT[3])) : 0), { flat: true });
  ribbon(L, [T(a), T(m), T(b)], [9, 9.6, 10.2], (s, uu) => {
    if (uu > ln - 1.2) return BL[s < -0.3 ? 2 : 1];                                   // the hem banded in dark blood
    if (s > 0.7) return BL[0];
    if (s < -0.72) return BL[4];
    if (Math.abs(s - 0.18) < 0.12 && uu > 2.5) return BL[1];                          // a fold
    return BL[s < -0.25 ? 3 : 2];
  }, { flat: true });
}
// the empty scabbard: dark leather slung back from the belt behind the far hip, an iron chape at its foot, swinging a
// beat behind the hips
function scabbard(L, T, g, p) {
  const top = g.at(2.6, -3.2), sw = clamp(p.sc || 0, -4, 4), ang = 38 + sw * 4 + (p.lean || 0) * 0.5, u = snapU(dir(-ang)), n = perp(u), ls = litSide(n), l = 15;
  local(L, T(top), u, n, l + 3, (a, b) => {
    if (a < 0 || a > l || Math.abs(b) > 1.3) return 0;
    if (a > l - 2.4) return IR[b * ls > 0.3 ? 3 : 1];                                // the chape
    if (a < 1.4) return LT[b * ls > 0.3 ? 4 : 2];                                     // the throat's leather band
    return LT[b * ls > 0.4 ? 3 : b * ls < -0.6 ? 0 : 1];
  });
}
// the hat, loose: [x, h, key] where its brim sits
const HIMG = Object.fromEntries(Object.entries(HATS).map(([k2, v]) => [k2, R.G(v.g, HEADPAL)]));
function hatAt(L, T, [x, h, key]) { const S = HATS[key], q = T([x, -h]); L.blit(HIMG[key], Math.round(q[0] - S.at[0]), Math.round(q[1] - S.at[1])); }

// ---- the falchion: a short heavy blade with one edge, its back straight, its edge swelling toward a clipped point; the
// edge bright where it is ground, the flat in the steel's middle tones; a short straight cross of iron, a leather grip,
// an iron pommel. The edge is on the side the blade leads with when he cuts over the top (perp of its line)
const BLADE = 24, GRIPL = 4, WLEN = BLADE + 3;
R.cfg.wlen = WLEN;
function falchion(L, h, u, p) {
  const n = perp(u), dm = p.far ? 1 : 0, S = (i) => MT[clamp(i - dm, 0, 6)];
  // the blade: back at b = -1.2; edge at b = +w(a) (widest two thirds along), the clip running back from the point
  local(L, add(h, u, 2.4), u, n, BLADE + 3, (a, b) => {
    if (a < 0 || a > BLADE) return 0;
    const t = a / BLADE, we = t < 0.7 ? lerp(1.0, 2.2, t / 0.7) : lerp(2.2, -1.2, ((t - 0.7) / 0.3) ** 1.3), back = t < 0.82 ? -1.2 : lerp(-1.2, 0.6, (t - 0.82) / 0.18);
    if (b < back - 0.01 || b > we) return 0;
    if (b > we - 0.9) return S(t > 0.25 ? 6 : 5);                                     // the ground edge
    if (b < back + 0.8) return S(3);                                                   // the back
    if (t < 0.55 && Math.abs(b - 0.1) < 0.45) return S(2);                             // a narrow fuller
    return S(4);
  });
  bar(L, h, u, -GRIPL, 1.0, 0.8, (t, s) => (t < -GRIPL + 1.2 ? IR[s > 0 ? 4 : 2] : LT[s > 0 ? 3 : 1]));
  for (let i = -3; i <= 3; i++) { const q = add(add(h, u, 1.8), n, i); L.px(Math.floor(q[0]), Math.floor(q[1]), IR[i === -3 || i === 3 ? 2 : (i < 0) === (n[1] > 0) ? 4 : 3]); }
}
// a blade's smear: the sector the blade swept about the fist, in the steel's own ramp, all of it dither: nothing in its
// first third out from the fist, thin toward the tail of the sweep, a broken one-pixel rim on the point's path in the
// last third of it; laid only in the air round him
function drawFan(L, fn, T, under) {
  const c = T(fn.c), a0 = fn.a0, a1 = fn.a1, ccw = a1 < a0, R1 = fn.r1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r > R1 || r < 1) continue; let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= Math.PI * 2; while (an < a0 - Math.PI * 2) an += Math.PI * 2; } else { while (an < a0) an += Math.PI * 2; while (an > a0 + Math.PI * 2) an -= Math.PI * 2; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const k = r / R1, rim = R1 - r < 1 && t > 0.66;
    if (k < 0.34) continue;
    let d = (0.1 + 0.42 * k) * t ** 1.4;
    if (rim) d = Math.min(0.6, d + 0.24);
    else if (t > 0.9) d = Math.min(0.5, d + 0.12);
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? MT[t > 0.85 ? 6 : 5] : d > 0.34 ? MT[5] : MT[4]);
  }
}
// the smear a blade leaves when it is carried down rather than wheeled: the band its edge swept between where it was
// (h0 to t0, the fist to the point) and where it is (h1 to t1), in the same dither as the fan, thickest against the
// blade, nothing in its first third out from the fist, a broken rim on the point's path in the last third
function drawSweep(L, sw, T, under) {
  const seen = new Map();
  for (let ti = 0; ti <= 24; ti++) {
    const t = ti / 24, h = lerp2(sw.h0, sw.h1, t), q = lerp2(sw.t0, sw.t1, t), n = lerp2(sw.n0, sw.n1, t);
    for (let si = 0; si <= 60; si++) for (let b = -1.2; b <= 2.21; b += 0.5) {
      const k = si / 60; if (k < 0.34) continue;
      const w = T(add(lerp2(h, q, k), n, b * Math.min(1, k * 1.6))), x = Math.floor(w[0]), y = Math.floor(w[1]), key = x + ',' + y, o = seen.get(key);
      if (!o || o.t < t || (o.t === t && o.k < k)) seen.set(key, { x, y, t, k });
    }
  }
  for (const { x, y, t, k } of seen.values()) {
    if (under.a(x, y) || t > 0.97) continue;
    const rim = k > 0.93 && t > 0.4;
    let d = (0.16 + 0.5 * k) * t ** 0.9;
    if (rim) d = Math.min(0.75, d + 0.3); else if (t > 0.8) d = Math.min(0.6, d + 0.12);
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? MT[t > 0.75 ? 6 : 5] : d > 0.36 ? MT[5] : MT[4]);
  }
}
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
const sweepOf = (a, b) => { const ga = solve(a), gb = solve(b); return { h0: ga.armN.hand, t0: tipOf(a), n0: perp(ga.wu), h1: gb.armN.hand, t1: tipOf(b), n1: perp(gb.wu) }; };
const fanOf = (c, ta, tb, dirn = 1, sweep = 1.7) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  if (dirn > 0) while (a1 < s0) a1 += Math.PI * 2; else while (a1 > s0) a1 -= Math.PI * 2;
  const a0 = Math.abs(a1 - s0) > sweep ? a1 - Math.sign(a1 - s0) * sweep : s0;
  return { c, a0, a1, r1 };
};
const fan = (a, b, d = 1, sweep = 1.7) => fanOf(solve(b).armN.hand, tipOf(a), tipOf(b), d, sweep);
// a planted foot stays on its pixel of the floor; the heel lifts about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, 0, 0] : j === W.pl - 1 ? [x + 2, 2, 16] : q; };

function anims() {
  // idle: light on his feet, the blade low before him, its point at your chest, the free hand up behind him; he breathes
  // and the point rises and dips a pixel with him
  const idle = { loop: true, frames: [
    f(12, P({})),
    f(8, P({ hy: -1, anT: [8, 35.5], afT: [-8, 32.5] })),
    f(12, P({ hip: [0, 30], anT: [8, 35], afT: [-8, 32], w: 115 })),
    f(8, P({ anT: [8, 35.5], afT: [-8, 32.5] })),
  ] };
  // walk: the line's march, each foot planted five frames of eight against the pace; the blade carried low before him,
  // the free hand swinging, the tabard and the scabbard a beat behind
  const W = { adv: 3.25, x0: 7, n: 8, pl: 5, lift: [3, 5, 2.8] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(5, P({
    hip: [0, 31 + bob[i]], lean: 7 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4),
    anT: [8 + roll[i], 36 + bob[(i + 7) % 8]], w: 115 - roll[i] * 3, afT: [-6 - roll[i] * 5, 32 + bob[(i + 7) % 8]], hf: 'open',
  }), { adv: 3.25 })) };

  // the cut: he draws the blade back at arm's length behind him, the point up and back, the free hand thrust out at you
  // and the weight on the back foot (held: the tell); he steps in and whips it over the top and level across at your
  // head, then on down across your chest; the front foot lifts as he comes back to the guard
  const a0 = P({ hip: [-1, 30.5], lean: 3, curl: 0, tw: -0.4, anT: [-5, 41], w: 214, wBack: 1, afT: [7, 40], hf: 'open', fn: [7, 0, 0], ff: [-7, 0, 0], ht: -2 });
  const a1 = P({ hip: [-4, 29], lean: -6, curl: -3, tw: -1, anT: [-14, 43], anB: -1, w: 222, afT: [13, 44], hf: 'open', fn: [8, 1.5, -10], ff: [-7, 0, 0], ht: -3 });
  const a2 = P({ hip: [1, 30], lean: 8, curl: 2, tw: 0.2, anT: [11, 55], w: 160, afT: [4, 36], fn: [12, 4, -8], ff: [-7, 0, 0], ht: -1 });
  const a3 = P({ hip: [6, 28], lean: 20, curl: 4, tw: 1, anT: [27, 43], w: 90, afT: [-6, 36], fn: [17, 0, 0], ff: [-6, 1.5, 18], ht: 3 });
  const a4 = P({ hip: [7, 27], lean: 30, curl: 5, tw: 1, anT: [33, 37], w: 86, afT: [-7, 35], fn: [17, 0, 0], ff: [-6, 1.8, 22], ht: 5 });
  const a5 = P({ hip: [7, 27], lean: 30, curl: 6, tw: 1, anT: [33, 33], w: 80, afT: [-7, 34], fn: [17, 0, 0], ff: [-6, 1.8, 22], ht: 6 });
  const a6 = P({ hip: [3, 29], lean: 13, curl: 3, tw: 0.5, anT: [18, 34], w: 100, afT: [-8, 38], fn: [12, 4, -8], ff: [-7, 0, 0], ht: 2 });
  const a7 = { ...mix(a6, GUARD, 0.6), w: 116, fn: [7, 0, 0], ff: [-7, 0, 0] };
  const attack = { loop: false, frames: [
    f(4, a0), f(10, a1, { ev: { tell: 1 } }),
    f(2, { ...a2, fan: fan(a1, a2, 1, 1.0) }),
    f(2, { ...a3, fan: fan(a2, a3, 1, 1.4) }, { hit: [27, -47, 28, 8] }),
    f(5, { ...a4, sweep: sweepOf(a3, a4) }, { hit: [30, -40, 28, 10] }),
    f(3, { ...a5, sweep: sweepOf(a4, a5) }, { hit: [29, -37, 28, 12] }),
    f(4, a6), f(5, a7),
  ] };

  // hurt: the blow knocks him back on his heels, the blade thrown up and wide, the head snapped back; he comes back to
  // the guard
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 30.5], lean: -9, curl: -6, anT: [9, 42], w: 150, afT: [-11, 46], ht: -12, fn: [8, 2, -14] })),
    f(8, P({ hip: [-2, 30.5], lean: -2, curl: -2, anT: [12, 36], w: 124, afT: [-10, 42], ht: -4 })),
  ] };

  // death: the blow doubles him over, a hand to the wound, and the falchion is knocked from his fingers; it skitters
  // away along the floor and he stumbles a step after it; his legs go and he pitches forward onto his face, reaching;
  // he lies reaching for it, his hand a span short, the hat rolled on ahead and come to rest upturned
  const open = { hn: 'open', wn: null };
  const d0 = P({ hip: [-1, 29.5], lean: 16, curl: 16, tw: 0.4, anT: [17, 27], w: 40, afT: [7, 30], hf: 'open', ht: 16, fn: [8, 1.5, -10], ff: [-7, 0, 0] });
  const d1 = P({ ...open, floorW: [26, 4, 90], hip: [3, 28.5], lean: 22, curl: 18, tw: 0.3, anT: [14, 23], afT: [9, 29], hf: 'open', ht: 18, fn: [13, 3, -10], ff: [-6, 1.5, 18] });
  const d2 = P({ ...open, floorW: [44, 4, 90], hip: [12, 26], lean: 52, curl: 2, anT: [42, 20], afT: [37, 23], hf: 'open', ht: -14, fn: [11, 1.5, 18], ff: [-9, 10, 50] });
  const d3 = P({ ...open, noScab: 1, floorW: [55, 4, 90], floorBack: 1, hat: [72, 11, 'tilt'], helm: 'lie', hip: [16, 7], lean: 80, curl: 4, anT: [43, 4], afT: [26, 3], hf: 'open', fn: [-10, 4, -70], ff: [-13, 2.5, -70] });
  const d4 = P({ ...open, noScab: 1, floorW: [55, 4, 90], floorBack: 1, hat: [96, 1, 'over'], helm: 'lie', hip: [15, 5], lean: 87, curl: 1, anT: [45, 2], afT: [25, 2], hf: 'open', fn: [-12, 3, -80], ff: [-15, 1.5, -80] });
  const d5 = P({ ...open, noScab: 1, floorW: [55, 4, 90], floorBack: 1, hat: [96, 1, 'over'], helm: 'lie', hip: [15, 5], lean: 88, curl: 0, anT: [46, 2], afT: [25, 1.5], hf: 'open', fn: [-13, 2.5, -84], ff: [-16, 1, -84] });
  const death = { loop: false, frames: [
    f(5, d0), f(6, d1), f(7, d2), f(5, d3), f(3, d4), f(18, d5),
    ...[0.3, 0.55, 0.8].map((d) => f(5, d5, { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, hurt, death };
}
export const kind = () => R.kindOf(traversal(anims, { k: 1 }));   // jump and land: tools/art/foes/_plated.mjs
export const redsword = kind;
export const rig = R;
