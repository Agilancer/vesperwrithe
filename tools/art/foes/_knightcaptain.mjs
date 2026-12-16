// The Knight-Captain (kind `knightcaptain`, atlas foe_lords) on the garrison's plate rig (tools/art/foes/_plate.mjs):
// a captain of Velscour's blood-red host, a little taller and broader than the castle's knights, in bright plate
// under the host's blood-red tabard with a gilt hem, a short red cloak at his back. A great helm crowned in gilt with
// a gilt cross on its face and a plume of red horsehair standing up from the crown and arched back over the nape; a
// two-handed sword held up before him. A living man, not a sworn armour: the sight of his helm is dark, and he dies
// with his helm on, kneeling to his sword before he falls. Timing, boxes and events are the old clip's
// to the tick (src/foes/lords.js reads them; lords.mjs puts them in the family's form).
import { traversal } from './_plated.mjs';
import { plateRig, GD, LE, f, add, sub, len, dir, perp, clamp, ribbon, local, bar, blend, litSide, bayer } from './_plate.mjs';
import { PHOBOS as PH } from '../palette.mjs';

const S = PH.plate, BL = PH.blood, K = 1.06;
// ---- the great helm: 0-6 bright plate, g G the gilt crown and cross, k the dark of the sight and the breaths
const HELM = { at: [6, 14], mt: [6, 0], shear: 0.14, g: [
  '..2334455665.',
  '.122334455666',
  '.ggggggGGGGGg',
  '.112233445gG6',
  '.112233445gG6',
  '.1122gggggGGG',
  '.11223kkkkgGk',
  '.112235666gG6',
  '.112233445gG5',
  '.11223k4k5gG5',
  '.11223k4k5gG4',
  '.112233445gG4',
  '.011223344443',
  '..0112233443.',
  '...01122333..'] };

// ---- the sword: a long grip bound in dark leather, a gilt wheel pommel, a straight gilt cross, a blade of the same
// bright plate with one lit edge and a fuller down its forte. The near fist is under the cross
const BLADE = 40, GRIPL = 8, WLEN = BLADE + 3;
function sword(L, h, u, p) {
  const n = p.lying && !p.upright ? [u[1], -u[0]] : perp(u), lit = litSide(n);
  bar(L, h, u, -GRIPL, 2, 0.9, (t, s) => (Math.abs(t + 3.4) < 0.5 ? LE[1] : LE[s > 0 ? 3 : 2]));
  const pm = add(h, u, -GRIPL - 1.3); local(L, pm, u, n, 3, (a, b) => (Math.abs(a) < 1.6 && Math.abs(b) < 1.7 ? GD[b * lit > 0.3 ? 4 : b * lit < -0.8 ? 2 : 3] : 0));
  bar(L, add(h, u, 2.6), u, 0, 1, 4.8, (t, s) => GD[Math.abs(s) > 4 ? 4 : s > 0.6 ? 4 : s > -0.8 ? 3 : 2]);
  bar(L, add(h, u, 3.6), u, 0, BLADE, 2, (t, s) => {
    const hw = t < BLADE - 8 ? 2 : 2 * (BLADE - t) / 8 + 0.3; if (Math.abs(s) > hw) return 0;
    if (s > hw - 0.9) return S[6];
    if (s < -hw + 0.8) return S[2];
    if (t < BLADE * 0.55 && Math.abs(s + 0.3) < 0.4) return S[3];
    return s > 0 ? S[5] : S[4];
  });
}

const R = plateRig({
  M: S, k: K, wide: 1.1, chest: 1.04, armW: 0.92, rim: 5, helm: HELM, neck: 0.2, pauldron: 1.08,
  stand: { hip: [0, 33], lean: 4, curl: 1, anT: [10, 35], w: 135, both: -5.5, fn: [6, 0, 0], ff: [-7, 0, 0] },
  wlen: WLEN,
  springs: { cl: ['neck', 0.07, 0.22, 1.2, 0.6], cm: ['neck', 0.12, 0.3, 0.8, 0.5], tb: ['hip', 0.08, 0.2, 1.4, 0.6] },
  weapon: sword,
  // the tabard over the plate: the host's blood red, lit in one band down the front of the chest, a dark collar
  // under the gorget; it hangs on from the belt as the skirt hook
  torso: ({ u, v, df, db, bl }) => {
    if (u < bl - 0.8) return 0;
    if (u < bl + 0.9) return LE[db < 1 ? 1 : u > bl + 0.2 ? 3 : 2];                    // a plain sword belt: the chevron is the gilt
    if (u > 16.3) return undefined;
    if (u > 15.5) return BL[v > 2 ? 2 : 1];
    if (db < 1) return BL[0];
    if (v < -2.8) return BL[1];
    if (Math.abs(v + 1.6) < 0.45 && u < 14.5) return BL[1];                             // the fold under the arm
    if (df < 1) return BL[3];
    if (df < 2.4 && u > 9.4) return BL[u > 11.6 && u < 14.6 ? 5 : 4];
    return BL[v > 0.4 ? 3 : 2];
  },
  // the cloak: a short half-circle of the same red from the shoulders, its lining a shade darker, streaming behind him
  back: (L, { T, g, p }) => {
    const a = clamp(p.cl || 0, -8, 34) * 1.9, top = g.at(17.2, -3.2), d1 = dir(-a * 0.55), d2 = dir(-a), ln = 27;
    const m = add(add(top, d1, ln * 0.5), [-1.2, 0]), b = add(m, d2, ln * 0.5);
    ribbon(L, [T(top), T(m), T(b)], [6, 9, 11.5], (s, uu) => {
      if (uu > ln - 1.2) return BL[s < 0 ? 2 : 1];
      if (s > 0.62) return BL[0];
      if (uu < 4) return BL[s < -0.2 ? 4 : 3];
      if (Math.abs(s - 0.1) < 0.14 && uu > 7) return BL[1];
      return BL[s < -0.3 ? 3 : 2];
    }, { flat: true });
  },
  backSep: BL[0],
  // the tabard's skirt over the thighs: the host's gilt chevron, split up the middle, a gilt hem, swinging a beat
  // behind the hips
  skirt: (L, { T, g, p }) => {
    const sw = clamp(p.tb || 0, -5, 6), a = g.at(2, 0.3), ln = 12, b = add(a, [0.8 - sw * 0.5, ln]), m = add(a, [0.5 - sw * 0.15, ln * 0.5]);
    ribbon(L, [T(a), T(m), T(b)], [9.6, 10.4, 11.2], (s, uu) => {
      if (uu > ln - 3 && Math.abs(s + 0.05) < (uu - (ln - 3)) * 0.09) return 0;
      if (uu > ln - 1) return GD[s < -0.2 ? 3 : 2];
      { const e = Math.abs(s - 0.14), uc = 4.6 + (0.5 - e) * 4.4; if (e < 0.5 && uu > uc && uu < uc + 1.3) return GD[uu < uc + 0.6 ? 4 : 3]; }   // the host's gilt chevron
      if (s > 0.7) return BL[1];
      if (s < -0.72) return BL[4];
      if (Math.abs(s - 0.2) < 0.13 && uu > 2.5) return BL[1];
      return BL[s < -0.3 ? 3 : 2];
    }, { flat: true });
  },
  skirtSep: BL[0],
  // the plume: stiff red horsehair from a gilt socket on the crown, arched back over the nape (lying flat when he does)
  crest: (L, { head, p }) => plume(L, head, p),
  crestSep: BL[0],
  // the blade's smear, laid after the ink so its dither stays open, and only in the air round him
  glow: (L, { F, T, p }) => { if (p.fan) drawFan(L, p.fan, T, F.img); },
});

function plume(L, head, p) {
  if (head.H === R.HELMS.side) {                     // the helm lying on its back: the plume crushed along the floor
    const x = head.x, y = head.y + head.H.g.length - 2;
    ribbon(L, [[x + 2, y - 5], [x - 3, y - 2.5], [x - 10, y - 1]], [3.6, 4, 2.4], (s2) => BL[s2 < -0.2 ? 3 : s2 > 0.4 ? 1 : 2], { flat: true });
    return;
  }
  const H = head.H, sh = H === R.HELMS.nod ? 1 : H === R.HELMS.back ? -1 : 0, sw = clamp(p.cm || 0, -6, 8) * 2.2 - sh * 8;
  // the plume: stiff dyed horsehair from a gilt socket on the crown, standing up and arched back over the nape
  let q = [head.x + H.mt[0] + 1.5, head.y + H.mt[1] + 2]; const pts = [q];
  for (const [a, l] of [[172, 3], [200, 3.2], [236, 3.4], [272, 3.2], [306, 2.8], [334, 2.4]]) { q = add(q, dir(a + sw * (0.2 + pts.length * 0.16)), l); pts.push(q); }
  ribbon(L, pts, [3.6, 4.6, 5.2, 5, 4.4, 3.4, 1.6], (s2, u) => {
    if (u > 16 && Math.abs(s2) > 0.4) return 0;
    if (s2 > 0.5) return BL[u < 5 ? 4 : u < 11 ? 3 : 2];
    if (s2 < -0.45) return BL[1];
    if (Math.abs(s2 + 0.05) < 0.16 && u > 3 && u < 14) return BL[2];
    return BL[u < 4 ? 4 : 3];
  }, { flat: true });
  // the socket
  const so = [head.x + H.mt[0] + 1, head.y + H.mt[1] - 1];
  for (const [dx, dy, i] of [[0, 0, 3], [1, 0, 4], [0, 1, 2], [1, 1, 3]]) L.px(Math.round(so[0] + dx), Math.round(so[1] + dy), GD[i]);
}

// a blade's smear: the sector the blade swept about the fists, in its own cool steel, all of it dither. Thin toward the
// tail of the sweep, broken in its first third out from the hands, densest (never solid) along the point's path and
// against the blade
function drawFan(L, fn, T, under) {
  const c = T(fn.c), a0 = fn.a0, a1 = fn.a1, ccw = a1 < a0, R1 = fn.r1;
  for (let y = Math.floor(c[1] - R1); y <= Math.ceil(c[1] + R1); y++) for (let x = Math.floor(c[0] - R1); x <= Math.ceil(c[0] + R1); x++) {
    if (under.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], r = Math.hypot(dx, dy); if (r > R1 || r < 1) continue; let an = Math.atan2(dy, dx);
    if (ccw) { while (an > a0) an -= Math.PI * 2; while (an < a0 - Math.PI * 2) an += Math.PI * 2; } else { while (an < a0) an += Math.PI * 2; while (an > a0 + Math.PI * 2) an -= Math.PI * 2; }
    const t = (an - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const k = r / R1, rim = R1 - r < 1.6;
    let d = k < 0.34 ? 0.2 * (k / 0.34) * t : (0.14 + 0.46 * k) * t ** 1.3;
    if (rim) d = Math.min(0.56, d + 0.2 * t);
    else if (t > 0.88 && k > 0.34) d = Math.min(0.6, d + 0.2);
    if (bayer(x, y) >= d) continue;
    L.px(x, y, rim ? S[t > 0.6 ? 6 : 5] : d > 0.38 ? S[5] : S[4]);
  }
}
const fanOf = (c, ta, tb, dirn = 1, sweep = 1.7) => {
  const r1 = len(sub(tb, c)), s0 = Math.atan2(ta[1] - c[1], ta[0] - c[0]); let a1 = Math.atan2(tb[1] - c[1], tb[0] - c[0]);
  if (dirn > 0) while (a1 < s0) a1 += Math.PI * 2; else while (a1 > s0) a1 -= Math.PI * 2;
  const a0 = Math.abs(a1 - s0) > sweep ? a1 - Math.sign(a1 - s0) * sweep : s0;
  return { c, a0, a1, r1 };
};

const { P, solve, tipOf, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);
const fan = (a, b, d = 1, sweep = 1.7) => fanOf(solve(b).armN.hand, tipOf(a), tipOf(b), d, sweep);
// a planted foot stays on the same pixel of the floor (the distance carried is placed rounded), and the heel lifts
// about the toe on the last planted frame
const planter = (W) => (i) => { const j = ((i % 8) + 8) % 8, q = stepFoot(j, W), x = W.x0 - Math.round(W.adv * j); return j < W.pl - 1 ? [x, q[1], q[2]] : j === W.pl - 1 ? [x + 2, q[1], q[2]] : q; };

function anims() {
  // idle: at the guard, both fists on the grip at his belt and the blade up before him at the slant; the plate
  // settles from the helm down and the point dips a pixel with his breath
  const idle = { loop: true, frames: [
    f(12, P({})), f(8, P({ hy: -1 })), f(12, P({ hy: -1, anT: [10, 34] })), f(8, P({ anT: [10, 34] })),
  ] };
  // walk: a captain's measured march, each foot planted five frames of eight; the guard rides the steps, the plume and
  // the cloak a beat behind
  const W = { adv: 3.25, x0: 7, n: 8, pl: 5, lift: [3, 5, 2.6] }, plant = planter(W);
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], roll = [0.3, 0.4, 0.2, -0.1, -0.3, -0.4, -0.2, 0.1];
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(6, P({ hip: [0, 33 + bob[i]], lean: 6 + roll[i] * 2, tw: roll[i], fn: plant(i), ff: plant(i + 4), anT: [10 + roll[i] * 2, 35 + bob[(i + 7) % 8]] }), { adv: 3.25 })) };

  // the stroke: the guard lifts; the blade is hung back high over his shoulder and held (the tell); it comes over the
  // top as he steps in, cuts down level at your chest, and drives on down in front of him as his front foot stamps
  const RF = [-7, 0, 0], FN = GUARD.fn;
  const a0 = P({ hip: [-1, 33], lean: 1, anT: [7, 46], w: 172, fn: FN, ff: RF, ht: -2 });
  const a1 = P({ hip: [-3, 32], lean: -7, curl: -5, tw: -0.8, anT: [4, 50], w: 232, wBack: 1, fn: [9, 2, -12], ff: RF, ht: -6 });
  const a2 = P({ hip: [0, 32], lean: 4, curl: 2, tw: 0.4, anT: [10, 60], w: 160, fn: [14, 2, -6], ff: [-7, 0.5, 8] });
  const a3 = P({ hip: [5, 29], lean: 22, curl: 4, tw: 2.2, anT: [40, 41], w: 76, fn: [19, 0, 0], ff: [-7, 1.5, 18], ht: 4 });
  const a4 = P({ hip: [5, 28], lean: 24, curl: 6, tw: 2.2, anT: [40, 36], w: 63.4, fn: [19, 0, 0], ff: [-7, 2, 24], ht: 8 });
  const a5 = P({ hip: [4, 28], lean: 22, curl: 5, tw: 1.8, anT: [30, 35], w: 63.4, fn: [19, 0, 0], ff: [-7, 2, 22], ht: 6 });
  const a6 = P({ hip: [1, 31], lean: 10, curl: 3, tw: 0.5, anT: [18, 38], w: 104, fn: [13, 3, -8], ff: RF, ht: 2 });
  const a7 = { ...mix(a6, GUARD, 0.65), w: 135, both: -5.5, fn: FN, ff: RF };
  const attack = { loop: false, frames: [
    f(5, a0), f(14, a1, { ev: { tell: 1 } }),
    f(2, { ...a2, fan: fan(a1, a2, 1, 0.6) }),
    f(2, { ...a3, fan: fan(a2, a3, 1, 1.3) }, { hit: [36, -45, 40, 15] }),
    f(7, { ...a4, fan: fan(a3, a4, 1, 0.6) }, { ev: { shake: 1 }, hit: [36, -38, 37, 24] }),
    f(4, a5), f(7, a6), f(5, a7),
  ] };

  // brace: down into a set crouch, the front foot forward and the rear heel up, the blade coming down level
  const brace = { loop: false, frames: [f(14, P({ hip: [-2, 29], lean: 14, curl: 4, anT: [17, 39], w: 98, fn: [10, 0, 0], ff: [-12, 1.5, 18], ht: 8 }), { ev: { tell: 1 } })] };

  // charge: head down behind the levelled blade, long, fast strides, each foot down three frames of eight and both off
  // the floor between; the cloak streams back
  const CW = { adv: 5.5, x0: 12 }, SW = [[-12, 5, 40], [-10, 11, 50], [-2, 13.5, 20], [8, 10, 0], [14, 4, -10]];
  const cfoot = (i) => { const j = ((i % 8) + 8) % 8; return j < 3 ? (j === 2 ? [CW.x0 - Math.round(CW.adv * j) + 2, 2, 16] : [CW.x0 - Math.round(CW.adv * j), 0, 0]) : SW[j - 3]; };
  const chip = [32, 31, 31, 33, 32, 31, 31, 33], HIT = [26, -45, 41, 10], HIT2 = [26, -46, 41, 10];
  const charge = { loop: true, frames: Array.from({ length: 8 }, (_, i) => f(3, P({ hip: [2, chip[i]], lean: 20, curl: 4, tw: 0.6, anT: [26, 40 + (chip[i] - 32) * 0.5], w: 90, fn: cfoot(i), ff: cfoot(i + 4), ht: 10 }), { adv: 5.5, hit: i === 2 || i === 6 ? HIT2 : HIT })) };

  // hurt: the blow rocks him back on his heels, the blade thrown up, the helm snapped back
  const hurt = { loop: false, frames: [
    f(4, P({ hip: [-3, 33], lean: -9, curl: -6, anT: [7, 44], w: 168, ht: -12, fn: [7, 2, -14] })),
    f(8, P({ hip: [-2, 33], lean: -2, curl: -2, anT: [9, 40], w: 145, ht: -4 })),
  ] };

  // death: he reels; turns the blade point down and drives it into the floor before him; sinks to his knees holding
  // the hilt; bows his helm onto his fists; lets go and topples away from it, and lies at its foot, the sword left
  // standing over him
  const HILT = [14, 36], open = { hn: 'open', hf: 'open' }, upright = { wn: null, floorW: [HILT[0], HILT[1], 0], upright: 1, floorBack: 1 };
  const d0 = P({ hip: [-3, 33], lean: -11, curl: -7, anT: [6, 46], w: 176, ht: -13, fn: [7, 2.5, -16] });
  const d1 = P({ hip: [-1, 31], lean: 16, curl: 6, anT: HILT, w: 0, fn: [9, 0, 0], ff: [-8, 0, 0], ht: 6 });
  const d2 = P({ hip: [-4, 18], lean: 6, curl: 6, anT: HILT, w: 0, fn: [7, 0, 0], ff: [-14, 0.2, 70], ht: 6 });
  const d3 = P({ hip: [-4, 17], lean: 18, curl: 14, anT: HILT, w: 0, fn: [7, 0, 0], ff: [-14, 0.2, 70], ht: 22 });
  const d4 = P({ ...upright, ...open, both: undefined, hip: [-8, 11], lean: -48, curl: -8, an: [40, 30], af: [20, 30], fn: [4, 1, 0], ff: [-12, 0.2, 70], ht: 4 });
  const d5 = P({ ...upright, ...open, both: undefined, hip: [-14, 5], lean: -84, curl: -4, an: [-10, 20], af: [-30, 20], fn: [16, 1.5, -80], ff: [7, 0.5, -70], helm: 'side', hx: -6, hy: -6 });
  const death = { loop: false, frames: [
    f(5, d0), f(6, d1), f(7, d2), f(5, d3), f(3, d4), f(18, d5),
    ...[0.3, 0.55, 0.8].map((d) => f(5, d5, { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, charge, brace, hurt, death };
}
export const kind = () => R.kindOf(traversal(anims, { k: 0.6 }));   // jump and land: tools/art/foes/_plated.mjs
export const rig = R;
