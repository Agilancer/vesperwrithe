// The Chain Duke's Champion (kind `chainchampion`, atlas foe_lords) on the plate rig (tools/art/foes/_plate.mjs), in
// the armiger's harness (tools/art/foes/_armiger.mjs) with a design of his own. The Chain Market's pit champion, a head
// and a half over a man and broad with it, armoured the way the pits armour a man: black iron with brass at its edges, a
// studded harness of leather straps crossed over the breast, the Duke's ochre sash bound round his waist and its ends
// hanging before and behind him, leather breeches under iron greaves, mail on the arms, and on the chain arm one huge
// pauldron, studded, a horn standing off its crown. A pit helm shut over his face: a brass comb, a broad brim, the
// sight a dark slit under it, a tail of ochre horsehair from the comb. The cloth and the horsehair hang by their own
// weight (tools/art/foes/_drape.mjs). His weapon is a great iron ball on a chain, the chain's end wound round his
// forearm and run through his fist: it hangs off his fist clear of the flags on the whole of its chain (the same length
// in every frame), swings as he walks, is whirled over his head and brought down over the top onto whatever is in
// front of him, and lands on the flags in a burst of grit. He dies a man: the helm goes off him, he falls on his
// face, his head on his arm. Timing, boxes and events are the old clips' to the tick (src/foes/lords.js reads them;
// lords.mjs puts them in the family's form); the rig's Z grows them with him.
import { traversal } from './_plated.mjs';
import { armiger } from './_armiger.mjs';
import { plateRig, scaleNow, ENV, HERO, FG, SM, f, add, sub, len, dir, perp, lerp, clamp, local, px, blend, unit, bayer, dot2, neg, L2, VOID } from './_plate.mjs';
import { grid } from '../px.mjs';
import { PHOBOS as PH } from '../palette.mjs';

const SK = HERO.skin, IR = ENV.iron, OC = PH.ochre, LT = PH.leather, HR = HERO.hair, BR = FG.brass, K = 1.12, WIDE = 1.4, Z = 1.3;
const M = [IR[0], IR[1], IR[2], IR[3], IR[4], IR[5], IR[5]];

// ---- the pit helm: 0-5 iron, g G j brass (dark, mid, lit), k the dark of the sight and the breaths. A round bowl
// under a brass comb that runs over it front to back, a broad brim turned down over the brow and swept down behind to
// guard the neck; under the brim the sight, one dark slit; the face a plate with two rows of breaths, a brass edge
// under the chin. `mt` is the back of the comb, where the horsehair is rooted
const PITHELM = { at: [8, 16], mt: [3, 1], shear: 0.14, g: [
  '...gGGGGGGGj.......',
  '..gG33445566j......',
  '.g2334455666G......',
  '.223344556665......',
  '.2233445566654.....',
  '.22334455666554....',
  '0112GGGGGGGGGGjjjj.',
  '.01223kkkkkkkkk4...',
  '.1122334455666654..',
  '.112233445k5k5k54..',
  '.11223344555555j...',
  '.0112233445k5k54...',
  '..0112233445554....',
  '..011223GGGGjj.....',
  '...01122333........',
  '....001122.........'] };

// ---- the ball: an iron ball two hands across with a hoop riveted round it, lit from the front, drawn at whatever
// size he is (r its radius in pixels); in two turns of the hoop so it tumbles as it flies and rolls as it drags
function ball(L, c, r, turn) {
  const cx = Math.floor(c[0]) + 0.5, cy = Math.floor(c[1]) + 0.5;
  for (let y = Math.floor(cy - r - 1); y <= Math.ceil(cy + r + 1); y++) for (let x = Math.floor(cx - r - 1); x <= Math.ceil(cx + r + 1); x++) {
    const qx = (x + 0.5 - cx) / r, qy = (y + 0.5 - cy) / r, e = qx * qx + qy * qy; if (e > 1) continue;
    const v = qx * L2[0] + qy * L2[1];
    let t = v > 0.62 ? 5 : v > 0.3 ? 4 : v > -0.15 ? 3 : v > -0.6 ? 2 : 1;
    if (e > 0.8 && v < -0.45 && qy > 0.3) t = 2;                                            // the bounce off the flags
    // the hoop: a band round its belly (or turned up over it), a lit lip and a dark one, a rivet where it faces us
    const h = turn ? qx - 0.3 * (1 - qy * qy) + 0.08 : qy - 0.26 * (1 - qx * qx) + 0.08, hw = 0.55 / r;
    if (Math.abs(h) < hw) t = Math.min(5, t + 1); else if (h > hw && h < hw * 3) t = Math.max(1, t - 1);
    const rv = turn ? [0.1, -0.15] : [0.05, 0.12]; if ((qx - rv[0]) ** 2 + (qy - rv[1]) ** 2 < (1.15 / r) ** 2) t = 5;
    L.px(x, y, IR[t]);
  }
}
const col = (Rm, i, far) => Rm[clamp(i - (far ? 1 : 0), 0, Rm.length - 1)];

// ---- the great pauldron on the chain arm (drawn under the rig's scale, in the pixels of a man of Straker's size): a
// dome half as big again as a knight's, carried on the shoulder (the arm turns under it as it is raised), black iron
// lit on its upper front, a brass rim with studs set round the dome inside it, two broad lames closing down the arm
// under it, the last hemmed in brass; and a horn of iron standing off its crown, back and up
function greatPauldron(L, T, g, p) {
  const a = g.armN, sh = T(a.sh), ua = unit(a.sh, a.el), hang0 = -dot2(ua, g.u2), hang = clamp(hang0, 0.25, 1);
  const ax = unit([0, 0], [ua[0] * hang - g.u2[0], ua[1] * hang - g.u2[1]]), n0 = perp(ax), n = dot2(n0, L2) >= 0 ? n0 : neg(n0);
  const s = K * (p.pz || 1), c = add(add(sh, ax, 1.2 * s), n, -1.6 * s), RA = 6.3 * s, RB = 6.8 * s;
  // the horn: off the back of the crown
  { const d = unit([0, 0], [-ax[0] * 0.9 - n[0] * 0.75, -ax[1] * 0.9 - n[1] * 0.75]), q = add(c, d, RB - 2.2 * s), m = perp(d), lf = dot2(m, L2) >= 0 ? 1 : -1;
    local(L, q, d, m, 9 * s, (t, w) => { if (t < -1 || t > 7.5 * s) return 0; const hw = 2.3 * s * (1 - t / (7.5 * s)) + 0.4; if (Math.abs(w) > hw) return 0; return IR[t > 5.6 * s ? 5 : w * lf > hw - 1.1 ? 5 : w * lf < 0.9 - hw ? 1 : 3]; }); }
  local(L, c, ax, n, 16 * s, (aa, b, X, Y) => {
    const e = (Math.min(aa, 0) / RA) ** 2 + (b / RB) ** 2;
    if (aa < 2.2 * s) {
      if (e > 1) return 0;
      const v = ((X + 0.5 - c[0]) * L2[0] + (Y + 0.5 - c[1]) * L2[1]) / (RB * scaleNow());
      if (e > 0.8) return aa > -3.2 * s || v > 0 ? BR[v > 0.3 ? 5 : v > -0.3 ? 4 : 2] : IR[1];        // the brass rim
      const ang = Math.atan2(b, -aa), rr = Math.sqrt(e);
      if (rr > 0.52 && rr < 0.7 && (((ang * 2.9 + 9) % 1) + 1) % 1 < 0.34) return BR[v > 0 ? 6 : 4];   // studs round the dome
      if (v > 0.3 && (b / RB - 0.3) ** 2 + (aa / RA + 0.45) ** 2 < 0.035) return IR[5];
      return IR[v > 0.5 ? 5 : v > 0.12 ? 4 : v > -0.4 ? 3 : e > 0.6 && v < -0.6 ? 2 : 1 + (v > -0.7 ? 1 : 0)];
    }
    if (hang0 > 0.2) for (const [a0, a1, hw, last] of [[2.2, 5.2, 5.6, 0], [4.8, 7.6, 4.9, 1]]) {   // (the arm raised, it turns out from under them)
      if (aa < a0 * s || aa >= a1 * s || Math.abs(b) > (hw - (aa / s - a0) * 0.22) * s) continue;
      if (aa < a0 * s + 0.8) return IR[1];
      if (last && aa > a1 * s - 1.1) return BR[b > 0.5 ? 5 : 3];
      if (aa > a1 * s - 1.2 && b > -1) return IR[5];
      return IR[b > hw * s - 1.5 ? 4 : b > 0.4 ? 4 : b > -hw * s * 0.45 ? 3 : b < 1.2 - hw * s ? 2 : 1];
    }
    return 0;
  });
}
// the chain's end wound round the forearm of the arm that swings it: three turns over the vambrace
function wound(L, T, a) {
  const el = T(a.el), hd = T(a.hand), uf = unit(el, hd), n = perp(uf), lf = dot2(n, L2) >= 0 ? 1 : -1;
  local(L, el, uf, n, 14, (t, w) => {
    const l = len(sub(hd, el)) / scaleNow(); if (t < l * 0.28 || t > l * 0.74 || Math.abs(w) > 3.6) return 0;
    const turn = (((t + w * lf * 0.5) % 2.3) + 2.3) % 2.3; if (turn > 1.25) return 0;
    return IR[Math.abs(w) > 2.9 ? 2 : turn < 0.6 ? (w * lf > 0.6 ? 5 : 4) : 2];
  });
}

// ---- his design in the armiger's harness. The breast is his own (the armiger's `breast`: u up the trunk from the belt
// 6.3 to the neck 18, v forward): the sash wound deep round the waist over the plackart, folded, its upper edge
// catching the light; over the breastplate the harness, two leather straps crossed on it with a brass stud every
// third pixel
function breast({ u, v, df, db, TR }) {
  if (u < 9.4) {
    if (u > 8.7) return OC[df < 4 ? 5 : db < 2 ? 2 : 4];
    if (Math.abs(u - 7.5 + v * 0.06) < 0.32) return OC[1];
    return OC[db < 1.2 ? 1 : df < 1 ? 4 : v > 2.6 ? 4 : v > -2 ? 3 : 2];
  }
  if (u > 15.7) return undefined;
  for (const d of [u - (10.6 + (v + 6) * 0.42), u - (15.3 - (v + 6) * 0.42)]) if (Math.abs(d) < 1.0) {
    if (Math.abs(d) < 0.58 && (((v * 1.25 + 40) % 2.6) + 2.6) % 2.6 < 1.0 && db > 1.5 && df > 1.2) return TR[v > 1.5 ? 6 : 4];
    return LT[Math.abs(d) > 0.66 ? 1 : df < 2.5 ? 4 : v > 0 ? 3 : 2];
  }
  return undefined;
}
const ARMIGER = armiger({ id: 'chainchampion', Z, M, trim: BR, cloth: OC, chest: 1.1, pauld: { k: 'lames', s: 0.72 }, mailArm: true, softLeg: LT, breast,
  plume: { ramp: OC, n: 9, seg: 2.3, w: [2.6, 3.6, 3.2, 1.6], rake: 1.15, bend: 0.24 },
  tabard: { ramp: OC, len: 14, w: 7, hem: BR }, tail: { ramp: OC, len: 16, w: 9, hem: BR } });
// the skin: the armiger's, but with no helm on him no horsehair (the bare head: his death), and the arm his head lies on
// laid under it
const skin = (F, g, p, T, ctx) => {
  const off = p.helm === 'bare' || p.helm === 'down', q = off && p.sim ? { ...p, sim: Object.fromEntries(Object.entries(p.sim).filter(([c]) => c !== 'plume')) } : p;
  const s = ARMIGER.skin(F, g, q, T, ctx);
  const under = p.armUnder || p.armUp;   // (armUp: the arm thrown up past his helm goes behind it, so his face is never lost)
  return { ...s, arm: (L, a, far) => { if (!far && under) return; s.arm(L, a, far); }, chest: (L) => { s.chest(L); if (under) s.arm(L, g.armN, false); } };
};
const R = plateRig({
  k: K, wide: WIDE, neck: 1.2, shN: -1.2, shF: 1.6,
  B: { T: 20, UA: 10.6, FA: 10, TH: 16.4, SH: 15.8 },
  helm: { ...PITHELM, pal: { k: VOID, g: BR[2], G: BR[4], j: BR[6], s: SK[1], S: SK[2], T: SK[3], b: HR[0], B: HR[1], h: HR[2], H: HR[3] } },
  stand: { hip: [0, 33], lean: 5, curl: 5, anT: [15, 38], afT: [-9, 25], hn: 'fist', hf: 'fist', fn: [7, 0, 0], ff: [-8, 0, 0], ball: [15, 14], taut: 1, hx: 3.5, hy: 1 },
  wlen: 10,
  weapon: (L, h, u, p, Rg, ctx) => chain(L, h, p, ctx),
  // over the near arm: the chain wound round its forearm, the great pauldron; and the helm knocked off him
  front: (L, { T, g, p }) => { if (p.wn !== null && !p.armUnder) wound(L, T, g.armN); if (!p.armUnder) greatPauldron(L, T, g, p); hat(L, T, p.hat); },
  ...ARMIGER, skin,
});
const { P, solve, stepFoot } = R;
const GUARD = R.cfg.stand, mix = (a, b, t) => blend(a, b, t);

// ---- the chain and the ball. p.ball [x, h]: the ball's middle (feet space, in the clips' own numbers: a man of
// Straker's size; chain() grows it with him, as the rig grows the fist). The chain let out is CL, fist to the ball's
// middle, in every frame (the rest is wound round his forearm): the ball is never drawn further off than that, and
// nearer, the chain sags by what is over (never under the flags). p.taut: drawn straight (flying, or hanging); p.lag
// [x, h]: its middle pulled that way; p.spin: the ball's turn; p.trail: its smear; p.dust: grit thrown up where it
// lands (1 the blow, 2 settling). BALL is the ball's radius: a great ball, a third as big again as he is grown
const CL = 24, BALL = 6.6;
const mv = (a, u, t) => [a[0] + u[0] * t, a[1] + u[1] * t];
function chain(L, h, p, ctx) {
  const T = ctx.T, k = scaleNow(), cl = CL * k, rb = BALL * k, fy = T([0, 0])[1]; let bq = T([p.ball[0] * k, -p.ball[1] * k]);
  if (len(sub(bq, h)) > cl) bq = mv(h, unit(h, bq), cl);
  if (bq[1] > fy - rb) bq = [bq[0], fy - rb];                                              // it lies on the flags, never in them
  if (p.trail) bsmear(L, T, p.trail.path, p.trail.piv, p.trail.R);
  const du = unit(h, bq), start = mv(h, du, 1.4 * k), end = mv(bq, du, -rb + 0.6), c = len(sub(end, start)), ln = cl - 1.4 * k - (rb - 0.6);
  // a parabola as long as the links: its depth from the chord and what is left over
  const sag = p.taut || c > ln - 0.4 ? 0 : 2 * Math.sqrt((3 * c * (ln - c)) / 8), fl = fy - 2;
  let m = [(start[0] + end[0]) / 2 + (p.lag ? p.lag[0] * k : 0), (start[1] + end[1]) / 2 + sag - (p.lag ? p.lag[1] * k : 0)]; m = [m[0], Math.min(m[1], fl)];
  const bz = (t) => [(1 - t) ** 2 * start[0] + 2 * t * (1 - t) * m[0] + t * t * end[0], Math.min(fl, (1 - t) ** 2 * start[1] + 2 * t * (1 - t) * m[1] + t * t * end[1])];
  let lc = 0, prev = start; for (let i = 1; i <= 30; i++) { const q = bz(i / 30); lc += len(sub(q, prev)); prev = q; }
  // the links, heavy ones: one seen flat (a ring four pixels across, lit at its top and front, dark through it), the
  // next edge-on (a bar along the chain), each hooked through the last
  const nl = Math.max(2, Math.round(lc / 3.4));
  for (let i = 0; i <= nl; i++) {
    const q = bz(i / nl), cd = unit(bz(Math.max(0, i / nl - 0.02)), bz(Math.min(1, i / nl + 0.02)));
    const x = Math.floor(q[0]), y = Math.floor(q[1]);
    if (i % 2 === 0) {
      for (const [dx, dy, t] of [[0, -1, 5], [1, -1, 5], [-1, 0, 4], [2, 0, 3], [-1, 1, 3], [2, 1, 2], [0, 2, 2], [1, 2, 1]]) L.px(x + dx, y + dy, IR[t]);
      for (const [dx, dy] of [[0, 0], [1, 0], [0, 1], [1, 1]]) L.px(x + dx, y + dy, VOID);
    } else {
      for (const t of [-1.2, -0.4, 0.4, 1.2]) { const e = mv(q, cd, t); px(L, e[0], e[1], IR[4]); px(L, e[0] + (Math.abs(cd[0]) > 0.7 ? 0 : 1), e[1] + (Math.abs(cd[0]) > 0.7 ? 1 : 0), IR[2]); }
    }
  }
  if (p.dust) grit(L, [bq[0], fy], p.dust);
  ball(L, bq, rb, p.spin ? 1 : 0);
}
// grit off the flags where the ball comes down: a low burst either side of it and two chips of stone thrown up
// (1), then the burst risen, opened and thinning, the chips falling (2). Lit on top; a, b, c the stone ramp light to dark
const GRIT = {
  1: { r: ['..ab.....', '.abba.a..', 'abbbcbba.', 'bbccccbbc'], l: ['....ba..', '.a.abba.', '.abbcbba', 'cbbccccb'], chips: [[9, -10], [-10, -7], [13, -4]] },
  2: { r: ['...ab......', '..abbaa....', '.abb.bba.a.', 'abbc..cbbab', '.bc....cbc.'], l: ['......ba...', '..a.aabba..', '.ab.abb.ba.', 'babc..cbba.', '.cbc...cb..'], chips: [[12, -6], [-13, -3], [17, -1]] },
};
const GI = {}, gritImg = (k, side) => GI[k + side] || (GI[k + side] = grid(GRIT[k][side], { a: ENV.stone[6], b: ENV.stone[5], c: ENV.stone[4] }));
function grit(L, at, k) {
  const r = gritImg(k, 'r'), l = gritImg(k, 'l'), x = Math.floor(at[0]), y = Math.floor(at[1]), o = Math.round(BALL * scaleNow()) - 3;   // clear of the ball's own width
  L.blit(r, x + o, y - r.h); L.blit(l, x - o - l.w, y - l.h);
  for (const [dx, dy] of GRIT[k].chips) { const cx = x + Math.round(dx * 1.3), cy = y + Math.round(dy * 1.2); L.px(cx, cy, ENV.stone[6]); L.px(cx + 1, cy, ENV.stone[5]); L.px(cx, cy + 1, ENV.stone[4]); L.px(cx + 1, cy + 1, ENV.stone[4]); }
}

// the smear a ball leaves: a band as wide as the ball along the path it came by (feet-space points in the clips' own
// numbers, tail first, the ball's middle last), tapering to nothing at the tail; its rim away from the pivot it turns
// about is white, the side toward it the deep blue, breaking into dither as it thins. The ball is drawn over its head.
function bsmear(L, T, path, piv, Rr0 = 5) {
  const k = scaleNow(), Rr = Rr0 * k * 1.1, q = path.map((v) => T([v[0] * k, -v[1] * k])), pv = T([piv[0] * k, -piv[1] * k]), cum = [0];
  for (let i = 1; i < q.length; i++) cum.push(cum[i - 1] + len(sub(q[i], q[i - 1])));
  const tot = cum[cum.length - 1] || 1, xs = q.map((v) => v[0]), ys = q.map((v) => v[1]);
  for (let y = Math.floor(Math.min(...ys) - Rr - 1); y <= Math.ceil(Math.max(...ys) + Rr + 1); y++) for (let x = Math.floor(Math.min(...xs) - Rr - 1); x <= Math.ceil(Math.max(...xs) + Rr + 1); x++) {
    const c = [x + 0.5, y + 0.5]; let best = 1e9, bt = -1, bq = null;
    for (let i = 1; i < q.length; i++) {
      const a = q[i - 1], d = sub(q[i], a), l2 = d[0] * d[0] + d[1] * d[1] || 1, u = ((c[0] - a[0]) * d[0] + (c[1] - a[1]) * d[1]) / l2;
      if ((i === 1 && u < 0) || (i === q.length - 1 && u > 1)) continue;
      const uu = clamp(u, 0, 1), m = mv(a, d, uu), e = len(sub(c, m));
      if (e < best) { best = e; bt = (cum[i - 1] + uu * (cum[i] - cum[i - 1])) / tot; bq = m; }
    }
    if (bt < 0) continue;
    const hw = Rr * (0.45 + 0.55 * bt ** 0.7); if (best > hw) continue;
    const out = dot2(sub(c, bq), sub(bq, pv)) > 0, edge = best > hw - 1.25, dz = bayer(x, y);
    let cl = 0;
    if (edge && out) cl = bt > 0.72 ? SM[3] : bt > 0.4 ? SM[2] : dz < bt * 2 ? SM[1] : 0;
    else if (edge) cl = bt > 0.45 ? SM[1] : dz < bt * 1.6 ? SM[0] : 0;
    else cl = bt > 0.72 ? SM[2] : bt > 0.4 ? SM[1] : dz < bt * 2.2 ? SM[bt > 0.22 ? 1 : 0] : 0;
    if (cl) L.px(x, y, cl);
  }
}
// the ball's path about a pivot from a to b, the short way round or as dirn says (+1 clockwise on screen), its
// radius easing between; from: how much of it to keep
function swing(piv, a, b, dirn = 1, from = 0, n = 16) {
  const qa = sub(a, piv), qb = sub(b, piv), ra = len(qa), rb = len(qb), s0 = Math.atan2(qa[1], qa[0]); let s1 = Math.atan2(qb[1], qb[0]);
  if (dirn > 0) while (s1 > s0) s1 -= Math.PI * 2; else while (s1 < s0) s1 += Math.PI * 2;
  return Array.from({ length: n + 1 }, (_, i) => { const t = lerp(from, 1, i / n), an = lerp(s0, s1, t), r = lerp(ra, rb, t); return add(piv, [Math.cos(an), Math.sin(an)], r); });
}

// ---- his head bare (the helm knocked off as he goes down): the hair cropped to a dark stubble, the beard, the brow;
// and the back of it, face down on the flags
const BARE = { at: [5, 12], g: [
  '...bbbb....',
  '..bbbBBB...',
  '.bbbBBBBh..',
  '.bbbbBBhhs.',
  '.bbbbssSSS.',
  '.bbbssSkSS.',
  '.bbssSSSSST',
  '.bbsssSSSS.',
  '..bbsbbbBh.',
  '..bbbbbbBh.',
  '...bbbbbBh.',
  '....bbbBb..',
  '.....bb....'] };
// face down, seen side-on: the crown to the front, the cropped hair over the back of the skull catching the light,
// the ear, the cheek and the shut eye under the brow, the nose to the floor, the beard spread back under the jaw
// face down, seen side-on: the crown to the front, the cropped hair over the back of the skull catching the light,
// the ear, the side of the face with the shut eye, the nose to the flags, the beard spread back under the jaw
const DOWN = { at: [1, 4], g: [
  '.....bbBBhh..',
  '...bbbBBBBhhH',
  '..bbbbBBBBBhh',
  '.bbbsSbBBBBBh',
  'bbbbsSSsbBBBb',
  'bbbbbSSSSsBBb',
  'BbbbbSSSSSsBb',
  '.BbbbSSkSSs..',
  '..BBBsSSSs...',
  '...hhh..T....'] };
R.HELMS.bare = BARE; R.HELMS.down = DOWN;
// the pit helm knocked loose: flying (tipped up at the front) or come to rest on its brim, its horsehair limp behind it
const HATI = {}; const hatImg = (k) => HATI[k] || (HATI[k] = grid((k === 'air' ? R.HELMS.air.g : PITHELM.g).slice(0, 14), { k: VOID, g: BR[2], G: BR[4], j: BR[6], ...Object.fromEntries([0, 1, 2, 3, 4, 5, 6].map((i) => [String(i), M[i]])) }));
function hat(L, T, h) {
  if (!h) return; const k = scaleNow(), im = hatImg(h.k), q = T([h.x * k, -h.h * k]), x0 = Math.round(q[0] - im.w / 2), y0 = Math.round(q[1] - im.h + 1);
  for (let i = 0; i < 9; i++) { const t = i / 8, x = x0 + 3 - i * 1.5, y = h.k === 'air' ? y0 + 1 - Math.sin(t * 2.2) * 5 : Math.min(y0 + 2 + i * 1.6, y0 + im.h - 3); for (let j = 0; j < 3; j++) L.px(Math.round(x), Math.round(y) + j, OC[j === 0 ? 4 : j === 1 ? 3 : 1]); }
  L.blit(im, x0, y0);
}

function anims() {
  const rad = (d) => (d * Math.PI) / 180, fist = (p) => { const q = solve(p).armN.hand; return [q[0] / Z, -q[1] / Z]; };   // (in the clips' own numbers, as p.ball is)
  // a pose whose ball hangs off the fist on the whole chain, a degrees forward of plumb
  const hung = (o, a = 0) => { const p = P(o), h = fist(p); return { ...p, ball: [h[0] + Math.sin(rad(a)) * CL, h[1] - Math.cos(rad(a)) * CL], taut: 1 }; };
  // a pose whose fist is set d along the chain from where the ball is, on the line to his shoulder: arm and chain one line
  const aim = (o, ball, d = CL) => { const q = solve(P({ ...o, anT: [0, 0] })).shN, u = unit(ball, [q[0] / Z, -q[1] / Z]); return P({ ...o, anT: add(ball, u, d), ball }); };
  // idle: the ball hangs clear of the flags off his fist, held out at the belt on the bent arm; he breathes, and it
  // sways a pixel as his shoulders rise
  const idle = { loop: true, frames: [
    f(14, hung({ anT: [15, 38] }, 1)), f(8, hung({ hip: [0, 34], anT: [15, 39] }, 0)), f(14, hung({ hip: [0, 34], ht: 3, anT: [15, 39] }, -1)), f(8, hung({ ht: 3, anT: [15, 38] }, 0)),
  ] };
  // walk: heavy, five frames of eight on each planted boot; the ball carried on the bent arm, swinging off his fist
  // against the stride a beat late
  const bob = [0, -1, 0, 1, 0, -1, 0, 1], sw = [2, 3, 2, 0, -2, -3, -2, 0], W = { adv: 3, x0: 7, lift: [3, 5, 2.6] };
  const walk = { loop: true, frames: Array.from({ length: 8 }, (_, i) => {
    const fx = 14 + sw[i] * 0.8, fh = 37 + bob[(i + 7) % 8];
    return f(6, hung({ hip: [0, 33 + bob[i]], lean: 7, curl: 5, tw: -sw[i] * 0.08, fn: stepFoot(i, W), ff: stepFoot(i + 4, W),
      anT: [fx, fh], afT: [-8 - sw[i] * 1.2, 26 + bob[i]], spin: i >> 2 & 1, ht: 2 }, 5 - sw[(i + 6) % 8] * 4.5), { adv: 3 });
  }) };
  // ---- the blow. He hauls the ball up; whirls it round over his head on the full chain, the fist up over his helm
  // (four frames, the tell); swings it back behind him and brings it over the top and down onto you, a long step in; it
  // lands on the flags in front of him in a burst of grit and lies there while he is down over it, and he hauls it back
  // the orbit over his head, its far half tipped up (BL) so the ball passes clear over the crown of his helm
  const OC0 = [4, 79], ORX = 20, ORH = 4.5, BL = 3.5;
  const orb = (d) => [OC0[0] + ORX * Math.cos(rad(d)), OC0[1] + ORH * Math.sin(rad(d)) + BL * Math.max(0, -Math.sin(rad(d)))];
  const arc = (d0, d1, n = 10) => Array.from({ length: n + 1 }, (_, i) => orb(lerp(d0, d1, i / n)));
  const WH = { hip: [0, 31], lean: -2, curl: 0, fn: [9, 0, 0], ff: [-9, 0, 0], ht: -5, taut: 1, afT: [4, 33], hf: 'fist', armUp: 1 };
  const whirl = (d, from) => { const q = orb(d), fq = [7 + Math.cos(rad(d)) * 2.5, 66.2 + Math.sin(rad(d)) * 0.8];
    return P({ ...WH, tw: -0.4 + 0.3 * Math.cos(rad(d)), anT: fq, ball: q, wBack: Math.sin(rad(d)) < -0.1 ? 1 : 0, spin: Math.round(d / 90) & 1, lag: [-Math.sin(rad(d)) * 2, Math.cos(rad(d)) * 1.2],
      trail: from === undefined ? undefined : { path: arc(from, d), piv: OC0, R: 5 } }); };
  const a0b = [16, 24.3], a0 = P({ hip: [-1, 32], lean: -4, curl: 2, anT: [9, 47], ball: a0b, taut: 1, af: [20, 30], fn: [8, 0, 0], ff: [-8, 0, 0], ht: -3,
    trail: { path: [[15, 14], [16, 17], [16, 20], a0b], piv: [60, 20], R: 4 } });
  const a5 = P({ hip: [-2, 31], lean: -8, curl: -3, tw: -0.8, anT: [-1, 66], ball: [-20, 80], taut: 1, afT: [4, 33], fn: [11, 2.5, -8], ff: [-9, 0, 0], ht: -6, wBack: 1, armUp: 1,
    trail: { path: arc(-120, -195, 8), piv: OC0, R: 5 } });
  const a6b = [47, 31], a7b = [42, BALL];
  const a6 = P({ hip: [3, 29], lean: 20, curl: 6, tw: 0.8, anT: [26, 39], ball: a6b, taut: 1, af: [-30, 30], fn: [14, 0, 0], ff: [-10, 1.5, 18], ht: 6, spin: 1 });
  // down on the flags: the arm and the chain one line from his shoulder to the ball, the grit thrown up round it
  const a7 = aim({ hip: [4, 25], lean: 34, curl: 10, tw: 0.9, af: [-36, 30], fn: [15, 0, 0], ff: [-12, 2, 24], ht: 10, taut: 1, dust: 1 }, a7b, CL - 0.5);
  // the same ball, the same pixels: he is still down over it, his head come up, the arm let down so the chain goes a
  // little slack; the grit risen and thinning
  const a8 = aim({ hip: [4, 25], lean: 33, curl: 10, tw: 0.8, af: [-30, 30], fn: [15, 0, 0], ff: [-12, 2, 24], ht: 3, taut: 0, dust: 2 }, a7b, CL - 2);
  // the haul: up off the flags and swinging back toward him on the taut chain, to hang off his fist again
  const a9 = hung({ hip: [1, 31], lean: 8, curl: 4, tw: 0.2, anT: [11, 32], af: [-10, 25], fn: [10, 3, -6], ff: [-9, 2, -6], ht: 2, spin: 1 }, 36);
  const sh = (p) => { const q = solve(p).shN; return [q[0] / Z, -q[1] / Z]; };
  const attack = { loop: false, frames: [
    f(5, a0),
    f(5, whirl(160, 215), { ev: { tell: 1 } }),
    f(5, whirl(70, 125), { ev: { tell: 1 } }),
    f(5, whirl(-20, 35), { ev: { tell: 1 } }),
    f(5, whirl(-110, -55), { ev: { tell: 1 } }),
    f(2, a5),
    f(3, { ...a6, trail: { path: swing(sh(a6), [-20, 80], a6b, 1, 0.25), piv: sh(a6), R: 6 } }, { ev: { shake: 1 }, hit: [32, -41, 27, 20] }),
    f(10, { ...a7, trail: { path: swing(sh(a7), a6b, a7b, 1, 0), piv: sh(a7), R: 5 } }, { hit: [30, -34, 23, 25] }),
    f(10, a8),
    f(6, { ...a9, trail: { path: swing(fist(a9), a7b, a9.ball, 1, 0.45, 10), piv: fist(a9), R: 4 } }),
  ] };
  // hurt: rocked back on his heels, his head snapped back, the fist jerked back and the ball swinging on out in front
  const hurt = { loop: false, frames: [
    f(4, hung({ hip: [-3, 33], lean: -10, curl: -4, anT: [5, 36], af: [-40, 30], fn: [6, 2, -14], ht: -12 }, 25)),
    f(8, hung({ hip: [-2, 33], lean: -3, curl: 2, anT: [10, 37], af: [-20, 25], ht: -4 }, 8)),
  ] };
  // death: the blow rocks him back, the ball swinging out; he lurches forward a step, the fist opening and the ball
  // dropping; down on one knee, then both, the chain run out along the flags; he pitches forward, the helm flying off,
  // the chain jerked out ahead of him, and lies on his face with his head on his arm
  const kneel = { fn: [-10, 0, -80], ff: [-13, 0, -80] };
  const death = { loop: false, frames: [
    f(5, hung({ hip: [-4, 33], lean: -14, curl: -6, anT: [4, 40], af: [-40, 40], fn: [6, 2.5, -16], ht: -14 }, 35)),
    f(6, hung({ hip: [1, 31], lean: 14, curl: 8, anT: [12, 31], af: [-10, 20], fn: [8, 0, 0], ff: [-6, 1.5, 18], ht: 6, hn: 'open', spin: 1 }, 30)),
    f(7, P({ hip: [-3, 19], lean: 8, curl: 8, anT: [8, 18], af: [-4, 8], hn: 'open', fn: [7, 0, 0], ff: [-14, 0.2, 70], ht: 8, ball: [28, BALL], taut: 0 })),
    f(5, P({ hip: [-3, 15], lean: 5, curl: 10, anT: [6, 14], af: [-6, 4], hn: 'open', ...kneel, ht: 14, ball: [28, BALL], taut: 0 })),
    f(3, P({ hip: [-3, 13], lean: 52, curl: 12, an: [70, 20], af: [60, 20], hn: 'open', ...kneel, helm: 'bare', ht: 10, ball: [32, 8], taut: 0, spin: 1, hat: { x: 30, h: 30, k: 'air' } })),
    f(18, P({ ...prone })),
    ...[0.3, 0.55, 0.8].map((d) => f(5, P({ ...prone }), { o: { dissolve: d } })),
  ] };
  return { idle, walk, attack, hurt, death };
}
const prone = { hip: [-11, 5.5], lean: 86, curl: 2, an: [62, 30], af: [-84, 4], hn: 'open', hf: 'open', fn: [-40, 2, -90], ff: [-38, 1, -90], helm: 'down', hy: 4, armUnder: 1, ball: [38, BALL], taut: 0, hat: { x: 54, h: 0, k: 'rest' } };
export const kind = () => R.kindOf(traversal(anims, { k: 0.6 }));   // jump and land: tools/art/foes/_plated.mjs
export const rig = R;
