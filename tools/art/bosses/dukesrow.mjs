// Duke Ormolu of Dukes' Row (src/bosses/dukesrow.js), who keeps his garden for Velscour while the city starves: a
// towering, corpulent noble in plum velvet heavy with gold, a gold brocade waistcoat over a great belly, lace at the
// throat and wrists, white stockings and red-heeled shoes, a full-bottomed periwig powdered white and a gilt half-mask
// at a masque that never ends; in his hands the great gilt topiary shears he clips his hedges with. At half his life
// he tears the wig off his bald pate and wrenches the shears apart at the rivet: a long blade in each hand.
// The man is posed from the knight kit's skeleton (tools/art/bosses/_knight.mjs bones) and painted here part by part
// with the pillow shader of the Phobos kit (_phobos.mjs); the bake, the in-betweens and the sheets are _pk.mjs's.
// Also: the topiary hounds of his garden (they leap off their plinths when he whistles), his ducats, the wig he
// flings away, and the garden itself (atlas arena_dukesrow).
//   node tools/art/bosses/dukesrow.mjs [dir]   contact sheets of every animation
import { bones } from './_knight.mjs';
import { Bake, keys, saveSheets, axes, sweepSmear, smear, P2, HERO, ENV, Img, C, dir, add, sub, len, clamp, lerp, bayer, hash, Frame, ribbon } from './_pk.mjs';
import { pillowPoly, pillowShapes, orb, glow, clusters, despeckle, tone, mid, unit, perp } from './_phobos.mjs';
import { sky, keep, ashlar, dith, R as AR, bake as bakeAtlas } from './_arena.mjs';
import { ARMS, PHOBOS, FOES_DEAD_RAW as FD, FOES_GARRISON_RAW as FG } from '../palette.mjs';
import { cyl } from '../rig.mjs';
import { pathToFileURL } from 'node:url';

// his colours: plum velvet, gold, gold brocade, lace, powder, stockings, red heels, the shears' steel and gilt
const K = { coat: ARMS.plum, gold: ENV.gold, brocade: FG.mustard, lace: FG.linen, skin: P2.pale, wig: FD.bone, hose: FG.porcelain,
  shoe: FD.ebony, heel: P2.red, steel: FG.steel, grip: FD.ebony, rouge: FG.rose, fire: ENV.flame, ink: C('#140d1f') };
// a big man: long in the leg and the body
const DIM = { torso: 88, ua: 48, fa: 46, th: 60, sh: 56, ankle: 9, head: 30 };
const BL = 136, HL = 52;   // the shears: blade from the rivet, handle back from it

// ---------------------------------------------------------------- the shears as two halves
// A half is [hx, hy, w]: the fist on its handle at (hx, hy), the half along rig angle w (dir(w): 0 down, 90 forward,
// 180 up); its rivet end is HL - 4 along from the fist, its blade BL on from there. Half A is in the near fist, B in
// the far one (or both in the near fist, closed, when he carries them).
// the shears whole, in both hands: rivet at pv, axis (the line between the blades) at rig angle a, opened op degrees
export function shears(pv, a, op) {
  const wa = a - op / 2, wb = a + op / 2, ha = add(pv, dir(wa), -(HL - 4)), hb = add(pv, dir(wb), -(HL - 4));
  return { A: [ha[0], ha[1], wa], B: [hb[0], hb[1], wb], two: 1 };
}
const halfPts = (h) => { const u = dir(h[2]), g = [h[0], h[1]], pv = add(g, u, HL - 4); return { u, g, pv, butt: add(g, u, -8), tip: add(pv, u, BL) }; };

// ---------------------------------------------------------------- painting
const W = 792, H = 508, OX = 332, OY = 468;
const sep = K.ink;
// a velvet strip (sleeve, breeches): cylinder light in plum
const velvet = (L, a, b, w0, w1, bias = 0) => ribbon(L, [a, b], [w0, w1], cyl(K.coat, { bias }));
// a fist: u is the line of what it grips (down the fingers' stack), the fingers curled round it on the forward side,
// creased apart, the knuckles caught by the light; the thumb over the grip on the near side; a gold ring
function hand(L, c, R = K.skin, r = 9, u = [0, 1]) {
  const n = perp(u), f = n[0] < 0 ? [-n[0], -n[1]] : n;   // the fingers' side: forward (light from the upper right)
  pillowShapes(L, [[c[0], c[1], r, r * 0.86]], R, { r: 4, bias: 0.02 });
  for (let k = -1; k <= 2; k++) { const q = add(add(c, u, k * 4.2 - 2), f, r * 0.45); pillowShapes(L, [[q[0], q[1], 4, 3.2]], R, { r: 2, bias: 0.1 - k * 0.03 }); }
  for (const k of [-0.5, 1.7, 3.9]) { const a = add(add(c, u, k - 2), f, r * 0.05), b = add(add(c, u, k - 2), f, r * 0.95); L.line(Math.round(a[0]), Math.round(a[1]), Math.round(b[0]), Math.round(b[1]), R[1]); }
  const t = add(add(c, u, -r * 0.55), f, -r * 0.2); pillowShapes(L, [[t[0], t[1], 4, 3]], R, { r: 2, bias: 0.14 });
  const g = add(add(c, u, 2.2), f, r * 0.6); L.rect(Math.round(g[0]) - 1, Math.round(g[1]) - 1, 3, 2, K.gold[4]);
}
// a sleeve from shoulder to wrist, the great turned-back gold cuff and the lace spilling out of it
function arm(L, sh, el, wr, far) {
  const b = far ? -0.16 : 0;
  velvet(L, sh, el, 30, 25, b); velvet(L, el, wr, 25, 30, b);
  const u = unit(el, wr), n = perp(u), c0 = add(wr, u, -18), c1 = add(wr, u, -1);
  pillowPoly(L, [add(c0, n, 14), add(c1, n, 16), add(c1, n, -16), add(c0, n, -14)], K.gold, { r: 5, bias: far ? -0.18 : -0.04 }); L.line(...add(c0, n, 14), ...add(c0, n, -14), K.gold[1]);
  // the lace edge turned out over the cuff's mouth: a row of scallops
  for (let k = -3; k <= 3; k++) { const q = add(add(c1, n, k * 4.6), u, 1); pillowShapes(L, [[q[0], q[1], 3, 2.6]], K.lace, { r: 1.5, bias: (far ? -0.2 : 0.02) + k * 0.02 }); }
  // the lace: a ruff of clusters at the wrist
  const lc = add(wr, u, 5); pillowShapes(L, [[lc[0] + n[0] * 8, lc[1] + n[1] * 8, 7, 6], [lc[0] - n[0] * 7, lc[1] - n[1] * 7, 7, 6], [lc[0] + u[0] * 4, lc[1] + u[1] * 4, 8, 6]], K.lace, { r: 3, bias: far ? -0.22 : 0 });
}
function leg(L, hp, kn, an, ground, far, o = {}) {
  const b = far ? -0.2 : 0;
  velvet(L, hp, kn, 36, 26, b - 0.06);
  // the stocking: a full calf, a slim ankle; a garter of gold under the knee
  ribbon(L, [kn, mid(kn, an, 0.35), an], [24, 24, 15], cyl(K.hose, { bias: b - 0.04 }));
  const g = add(kn, unit(kn, an), 6); L.ellipse(g[0], g[1], 11, 3, K.gold[far ? 1 : 3]);
  // the shoe: black, a red heel, a gold buckle, its toe forward
  const tilt = o.tilt || 0, A = axes([an[0] - 6, Math.min(ground, an[1] + 9)], 90 - tilt);
  A.poly(L, [[0, 0], [0, -11], [10, -12], [22, -7], [30, -3], [30, 0]], (s, t) => tone(K.shoe, 0.55 - s * 0.012 + (t < -9 ? 0.25 : 0) + b));
  A.poly(L, [[-1, 1], [-1, -6], [6, -6], [6, 1]], () => K.heel[far ? 2 : 4]);
  const bk = A.at(13, -9); L.rect(Math.round(bk[0]) - 2, Math.round(bk[1]) - 2, 5, 4, K.gold[far ? 2 : 4]);
}
// the body: a great belly in the waistcoat, the coat over the back and side, its skirts flaring stiff to the knee
function body(L, B, p) {
  const A = axes(B.hip, 180 - p.lean), sk = p.sk || 0;
  // the skirts hang from the waist whatever the lean: back and front corners of the waist, the hem below
  const wB = A.at(6, -32), wF = A.at(8, 28), hemB = add(wB, [-36 - sk * 10, 76 + Math.abs(sk) * 2]), hemF = add(wF, [24 + sk * 8, 70]);
  const hemM = [(hemB[0] + hemF[0]) / 2 + sk * 6, Math.max(hemB[1], hemF[1]) + 4];
  // the skirts: two deep folds falling from the waist and widening to the hem (each a shadow with its lit lip to the
  // right, where the light is), the front edge caught by the light, the hem gone darker under the weight of the gold
  const y0 = Math.min(wB[1], wF[1]), y1 = hemM[1], sw = (p.cph || 0) * 0.012 + sk * 0.03;
  pillowPoly(L, [wB, A.at(10, 0), wF, hemF, add(hemF, [-6, 2]), hemM, add(hemB, [10, 3]), hemB], K.coat, { r: 18, bias: -0.06, tex: (x, y) => {
    const v = clamp((y - y0) / (y1 - y0 || 1), 0, 1), xl = lerp(wB[0], hemB[0], v), xr = lerp(wF[0], hemF[0], v), u = (x - xl) / (xr - xl || 1);
    let d = 0; for (const f0 of [0.36, 0.66]) { const f = f0 + sw, w = 0.012 + v * 0.03, o = u - f; if (v > 0.12 && Math.abs(o) < w) d -= 0.2; else if (v > 0.12 && o >= w && o < w + 0.02 + v * 0.015) d += 0.09; }
    if (u > 0.92) d += 0.16; if (v > 0.8) d -= 0.12; return d; } });
  // the gold hem and the pocket flap
  ribbon(L, [add(hemB, [2, -2]), hemM, add(hemF, [-2, -2])], [5, 5, 5], cyl(K.gold, { bias: 0.04 }));
  { const c = mid(wF, hemF, 0.35); pillowPoly(L, [add(c, [-16, -4]), add(c, [10, -6]), add(c, [12, 6]), add(c, [-14, 8])], K.gold, { r: 3, bias: -0.06 }); }
  // the waistcoat: the belly round and gold
  const belly = [[-4, 30], [12, 46], [32, 54], [54, 48], [70, 34], [84, 16], [86, -10], [70, -28], [36, -32], [4, -30], [-6, -10]];
  pillowPoly(L, belly.map((q) => A.at(q[0], q[1])), K.brocade, { r: 22, bias: 0.02, tex: (x, y) => ((((x + y) >> 2) & 3) === 0 && (((x - y) >> 2) & 3) === 0 ? 0.14 : 0) });
  // the coat over his back and side, open at the front on the waistcoat
  const coat = [[-2, 10], [20, 18], [46, 20], [66, 16], [80, 10], [90, 4], [92, -16], [70, -34], [36, -36], [4, -34], [-4, -12]];
  pillowPoly(L, coat.map((q) => A.at(q[0], q[1])), K.coat, { r: 18, bias: -0.02 });
  // the coat's front edge, gold, and its buttons
  ribbon(L, [A.at(-2, 11), A.at(20, 19), A.at(46, 21), A.at(66, 17), A.at(82, 10)], [5, 5, 5, 5, 4], cyl(K.gold, { bias: 0.06 }));
  for (const s of [14, 28, 42, 56]) { const q = A.at(s, 48 - Math.abs(s - 32) * 0.4); L.rect(Math.round(q[0]) - 1, Math.round(q[1]) - 1, 3, 3, K.gold[5]); }
  // the jabot: lace falling from the throat over the waistcoat
  const j0 = A.at(90, 8); pillowShapes(L, [[j0[0] + 4, j0[1] + 6, 9, 8], [j0[0] + 7, j0[1] + 16, 9, 7], [j0[0] + 8, j0[1] + 25, 7, 6], [j0[0] + 2, j0[1] + 2, 8, 6]].map((q) => [q[0] + A.n[0] * 0, q[1], q[2], q[3]]), K.lace, { r: 4, bias: 0.04 });
}
// the head: a powdered face in profile, a long nose, a rouged cheek, the gilt half-mask; the periwig over all (or bald)
function head(L, B, p, back) {
  // bare of the wig the head is drawn a tenth larger, so the face that was under it carries at a distance
  const tilt = (p.nod || 0) + p.lean * 0.3, hk = p.bald ? 1.1 : 1, A = axes(B.head, 180 - tilt, hk), at = (s, t) => A.at(s, t);
  const wig = !p.bald, curls = (list, bias) => { for (const [s, t, rx, ry] of list) { const q = at(s, t); pillowShapes(L, [[q[0], q[1], rx, ry]], K.wig, { r: Math.min(rx, ry) * 0.8, bias }); } };
  if (back) {   // the full bottom of the wig: curls down his back behind the shoulders
    if (wig) curls([[-12, -14, 10, 9], [-24, -20, 10, 9], [-36, -22, 9, 9], [-48, -20, 9, 8], [-58, -16, 8, 7], [-18, -6, 9, 9], [-30, -10, 9, 9], [-42, -10, 8, 8], [-54, -6, 7, 7]], -0.14);
    return;
  }
  // bald: the whole skull first (the back of the head, the nape), the face over it
  if (!wig) pillowShapes(L, [[at(4, -4)[0], at(4, -4)[1], 17 * hk, 16 * hk]], K.skin, { r: 7, bias: -0.04 });
  // the face
  A.poly(L, [[14, -6], [12, 6], [8, 12], [4, 13], [1, 15], [-3, 21], [-6, 16], [-9, 15], [-12, 14], [-16, 12], [-20, 6], [-22, -2], [-18, -10], [0, -12]], (s, t) => tone(K.skin, 0.55 + t * 0.012 + s * 0.006 + (s < -18 ? -0.12 : 0)));
  // the jaw's shadow plane, gone blue with a day's stubble under the powder (stronger when the wig is off)
  A.poly(L, [[-7, -12], [-6, 2], [-12, 8], [-18, 7], [-22, 0], [-19, -10]], (s, t) => tone(K.skin, (wig ? 0.36 : 0.24) + t * 0.006));
  { const q = at(-5, 6); L.rect(Math.round(q[0]) - 2, Math.round(q[1]) - 1, 4, 3, K.rouge[wig ? 3 : 2]); }   // rouge (cooler on the bare, angry face)
  { const q = at(-10, 9); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, K.ink); }
  // the mouth: a hard line, its corner turned down; the nose: a lit ridge and a nostril
  A.line(L, -11, 4, -11, 14, K.skin[0]); A.line(L, -12, 4, -13, 3, K.skin[0]);
  A.line(L, -1, 15, -3, 19, K.skin[5]); { const q = at(-4, 16); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 1, K.skin[1]); }
  // the ear, at the side of the head (under the wig's side curls when it is on)
  { const q = at(-3, -8); pillowShapes(L, [[q[0], q[1], 4 * hk, 6 * hk]], K.skin, { r: 2, bias: -0.08 }); A.line(L, 1, -7, -5, -7, K.skin[1]); A.line(L, 1, -7, 1, -9, K.skin[1]); }
  // the gilt half-mask across the eyes, its brow peaked
  A.poly(L, [[8, -2], [10, 6], [9, 13], [4, 15], [1, 14], [0, 6], [0, -4], [4, -6]], (s, t) => tone(K.gold, 0.5 + t * 0.02 + s * 0.02 + (p.crack && Math.abs(s - t * 0.5 - 2) < 0.8 ? -0.4 : 0)));
  // the brow over the mask, heavy and drawn down toward the nose
  A.line(L, 15, 2, 12, 14, K.skin[0]); A.line(L, 16, 2, 13, 13, K.skin[1]);
  { const e = at(4, 9), c = p.burn ? K.fire[3] : K.ink, x = Math.round(e[0]), y = Math.round(e[1]);   // the eyehole: dark, or his fury burning in it
    L.rect(x - 2, y - 1, 5, p.burn ? 3 : 2, c); if (p.burn) { L.rect(x - 1, y - 1, 3, 2, K.fire[5]); L.rect(x + 3, y, 2, 1, K.fire[4]); } }
  if (wig) {
    // the top of the periwig: rolls of powdered curls piled high over the crown and falling at the side of the face
    curls([[-16, -12, 9, 9], [-6, -18, 9, 9], [6, -22, 10, 9], [18, -20, 10, 9], [30, -14, 10, 8], [36, -2, 9, 8], [26, 2, 10, 8], [14, -8, 10, 9], [28, -26, 8, 7], [40, -12, 8, 7], [16, 6, 7, 6]], 0.04);
  } else {
    // bald under the wig: a pale pate, the powder gone grey in patches
    { const q = at(16, 2); L.rect(Math.round(q[0]) - 2, Math.round(q[1]) - 1, 5, 2, K.skin[5]); }   // the light on his pate
    { const q = at(8, -10); L.rect(Math.round(q[0]) - 2, Math.round(q[1]) - 1, 5, 3, K.skin[2]); }   // a grey patch of old powder
  }
}
// a half of the shears: its gilt-and-ebony handle, the gilt rivet plate, the long steel blade; edge: +1 / -1, which side
// of its line (across, toward n) the edge is on
function half(L, h, edge, o = {}) {
  const { u, g, pv, butt, tip } = halfPts(h), n = perp(u), b = o.far ? -0.16 : 0;
  ribbon(L, [butt, pv], [9, 10], cyl(K.grip, { bias: b + 0.1 }));
  for (const q of [add(butt, u, 2), add(pv, u, -10)]) ribbon(L, [add(q, u, -3), add(q, u, 3)], [12, 12], cyl(K.gold, { bias: b }));
  // the blade: a heavy back, a bright edge, a long point
  const A = axes(pv, Math.atan2(u[0], u[1]) * 180 / Math.PI), e = edge;
  A.poly(L, [[-4, -9 * e], [0, -10 * e], [BL * 0.7, -6 * e], [BL, 0], [BL * 0.6, 5 * e], [6, 7 * e], [-4, 6 * e]], (s, t) => {
    const k = t * e;   // + toward the edge
    if (k > 3.5 - s * 0.012) return K.steel[o.far ? 4 : 5];
    if (k < -6 + s * 0.02) return K.steel[o.far ? 1 : 2];
    return tone(K.steel, 0.5 + (n[1] * e < 0 ? 0.12 : -0.06) + b - s * 0.0008);
  });
  // a gilt scroll at the blade's root
  A.poly(L, [[0, -10 * e], [16, -9 * e], [22, -5 * e], [10, -3 * e], [0, -2 * e]], (s, t) => tone(K.gold, 0.6 - s * 0.01 + b));
  if (o.sheen) {   // the open jaw held up to the light (the whole of the Snip's tell): a pale line along each blade's upper edge
    const sg = A.at(BL * 0.5, 6)[1] < A.at(BL * 0.5, -6)[1] ? 1 : -1, c = K.steel[K.steel.length - 2];
    for (const d of [0, 1]) { A.line(L, 10, sg * (6 - d), BL * 0.7, sg * (4 - d), c); A.line(L, BL * 0.7, sg * (4 - d), BL - 6, sg * (1 - d * 0.5), c); }   // two rows, so it survives as a line
  }
  if (o.glint) {   // the held jaw catching the light: the whole edge pale, a star at the point
    const top = K.steel[K.steel.length - 1]; A.line(L, 8, 5 * e, BL * 0.62, 4 * e, top); A.line(L, BL * 0.62, 4 * e, BL - 2, 1 * e, top);
    const q = A.at(BL - 4, 0), x = Math.round(q[0]), y = Math.round(q[1]);
    L.rect(x - 7, y - 1, 15, 2, top); L.rect(x - 1, y - 7, 2, 15, top); L.rect(x - 3, y - 3, 6, 6, top); L.rect(x - 1, y - 1, 2, 2, K.lace[K.lace.length - 1]);
  }
}
function rivet(L, c, popped) { if (popped) return; pillowShapes(L, [[c[0], c[1], 7, 7]], K.gold, { r: 4, bias: 0.08 }); L.rect(Math.round(c[0]) - 1, Math.round(c[1]) - 2, 2, 2, K.gold[5]); }

// the whole duke. p: { hip, lean, nod, fn, ff, tn, tf, A, B, two, hf (far fist when free), hn (near fist when no
// shears), sh: 0 none | 1 halves held, bald, burn, crack, sk (skirt swing), cph, sm: [a0, a1] smear of half A from
// angle a0, smB, clip }
export function paintDuke(p) {
  const Fr = new Frame(W, H, OX, OY), Q = (q) => Fr.P(q);
  const hn = p.sh ? [p.A[0], p.A[1]] : p.hn, hf = p.sh && p.two ? [p.B[0], p.B[1]] : p.hf;
  const Bn = bones({ ...p, hn, hf, bn: p.bn ?? 1, bf: p.bf ?? 1 }, DIM);
  const qB = (k) => Q(Bn[k]), pts = { head: Bn.head, chest: Bn.chest, hip: Bn.hip };
  const hA = p.sh ? halfPts(p.A) : null, hB = p.sh ? halfPts(p.B) : null;
  if (hA) { pts.tipA = hA.tip; pts.pvA = hA.pv; pts.tipB = hB.tip; pts.pvB = hB.pv; }
  const QH = (h) => [Q([h[0], h[1]])[0], Q([h[0], h[1]])[1], h[2]];
  // the wig's back curls, then the far leg and arm
  Fr.part((L) => head(L, { ...Bn, head: Q(Bn.head) }, p, true));
  Fr.part((L) => leg(L, qB('hipF'), qB('kneeF'), qB('ankF'), Fr.oy + Math.min(0, p.ff[1]), true, { tilt: p.tf }), { sep });
  Fr.part((L) => arm(L, qB('shF'), qB('elbF'), qB('handF'), true), { sep });
  // a half held behind him in the far fist (the second phase) goes behind the body
  const farBehind = p.sh && p.two && !p.whole && p.behindB;
  if (farBehind) Fr.part((L) => { half(L, QH(p.B), -1, { far: true }); hand(L, qB('handF'), K.skin, 8, dir(p.B[2])); }, { sep });
  Fr.part((L) => leg(L, qB('hipN'), qB('kneeN'), qB('ankN'), Fr.oy + Math.min(0, p.fn[1]), false, { tilt: p.tn }), { sep });
  Fr.part((L) => body(L, { hip: Q(Bn.hip) }, p), { sep });
  Fr.part((L) => head(L, { ...Bn, head: Q(Bn.head) }, p, false), { sep });
  if (!p.two) Fr.part((L) => hand(L, qB('handF'), K.skin, 8), { sep });
  // the smears of a stroke, behind the steel
  if (p.sm && hA) Fr.part((L) => fan(L, Q(p.sm[0]), p.sm[1], Q([p.A[0], p.A[1]]), p.A[2], HL, HL + BL - 4, P2_SMEAR));
  if (p.smB && hB) Fr.part((L) => fan(L, Q(p.smB[0]), p.smB[1], Q([p.B[0], p.B[1]]), p.B[2], HL, HL + BL - 4, P2_SMEAR));
  if (p.thrust && hA) Fr.part((L) => { const a = Q(add(hA.pv, hA.u, 10)), b = Q(add(hA.tip, hA.u, -10)); for (const k of [-14, 0, 14]) { const n = perp(hA.u); smear(L, [add(add(a, hA.u, -60 - Math.abs(k) * 2), n, k), add(b, n, k * 0.6)], [2, 4], P2_SMEAR); } });
  if (p.sh) {
    if (p.two && !farBehind) Fr.part((L) => { half(L, QH(p.B), -1, { far: !p.whole, glint: p.glint, sheen: p.sheen }); hand(L, qB('handF'), K.skin, 8, dir(p.B[2])); }, { sep });
    Fr.part((L) => { half(L, QH(p.A), 1, { glint: p.glint, sheen: p.sheen }); if (p.whole) rivet(L, Q(hA.pv), p.popped); }, { sep });
  }
  Fr.part((L) => { arm(L, qB('shN'), qB('elbN'), qB('handN'), false); hand(L, qB('handN'), K.skin, 9, p.sh ? dir(p.A[2]) : [0, 1]); }, { sep });
  for (let y = Fr.oy; y < Fr.h; y++) for (let x = 0; x < Fr.w; x++) Fr.img.d[y * Fr.w + x] = 0;
  despeckle(Fr.img); Fr.finish();
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts };
}
const P2_SMEAR = PHOBOS.smear;
// the smear of a stroke: the fan the blade swept from (g0, a0) to (g1, a1) between radii r0 and r1, cut to its last
// two thirds and outer reach (the old part of the sweep is gone), in three flat steps that brighten toward the blade,
// and a thin white leading edge along it
function fan(L, g0, a0, g1, a1, r0, r1, R) {
  const at = (t, r) => add([lerp(g0[0], g1[0], t), lerp(g0[1], g1[1], t)], dir(lerp(a0, a1, t)), r), t0 = 0.34, rin = r0 + (r1 - r0) * 0.3;
  const inner = (k) => r1 - (r1 - rin) * Math.min(1, k * 1.3), T = (k) => t0 + (1 - t0) * k, m = Math.max(4, Math.ceil(Math.abs(a1 - a0) / 6));
  // each step one smooth band: its outer arc out, its inner edge (narrowing into the past) back
  [[0, 0.34], [0.34, 0.68], [0.68, 1]].forEach(([ka, kb], i) => { const out = [], back = [];
    for (let j = 0; j <= m; j++) { const k = ka + (kb - ka) * (j / m); out.push(at(T(k), r1)); back.push(at(T(k), inner(k))); }
    L.poly([...out, ...back.reverse()], R[i]); });
  ribbon(L, [at(0.985, rin), at(0.985, r1)], [2, 2], () => R[R.length - 1]);   // the leading edge, just behind the steel
}

// ---------------------------------------------------------------- poses
const st = (hx, hy, lean, fn, ff, o = {}) => ({ hip: [hx, hy], lean, fn, ff, ...o });
const P = (...parts) => Object.assign({}, ...parts);
// carried: the shears shut in the near fist at g, along w; the far fist free at hf
const carry = (g, w, hf, o = {}) => ({ sh: 1, two: 0, whole: 1, A: [g[0], g[1], w], B: [g[0] - 3, g[1] + 2, w + 7], hf, ...o });
const both = (pv, a, op, o = {}) => ({ sh: 1, whole: 1, ...shears(pv, a, op), ...o });
// the second phase: a half in each fist
const pair = (a, b, o = {}) => ({ sh: 1, two: 1, whole: 0, A: a, B: b, bald: 1, burn: 1, crack: 1, ...o });
const HIP = -118;

export function poses() {
  const A = {};
  // the first phase: the shears shut and shouldered, the other fist on his hip
  const guard = (b, o = {}) => P(st(0, HIP + b, 6, [24, 0], [-22, 0]), carry([48, -126 + b], 214, [-34, -118 + b], { bf: -1 }), { nod: 4, sk: b * 0.1 }, o);
  A.idle = { loop: 1, k: keys([[guard(0), 20], [guard(2), 20]]) };
  const stride = (t, mk) => { const s = Math.sin(t * Math.PI * 2), c = Math.cos(t * Math.PI * 2), lift = (q) => Math.max(0, q) * 12;
    return P(st(3 + s * 2, HIP + Math.abs(s) * 3, 8, [6 + s * 28, -lift(-c)], [-6 - s * 28, -lift(c)]), { sk: -s * 0.8, cph: t * 6, nod: 4 }, mk(Math.round(t * 4) % 2)); };
  A.walk = { loop: 1, k: [0, 1, 2, 3].map((i) => ({ p: stride(i / 4, (k) => carry([48, -124 + k], 214, [-34, -116 + k], { bf: -1 })), d: 12 })) };
  // the Snip: the shears off his shoulder into both fists, levelled at the ground ahead, the lower blade's point on the
  // turf, and opened wide (held: the tell); then snapped shut on whatever is in the jaw: the blades bite the turf and he
  // stays bent over them
  const s0 = P(st(-4, HIP + 6, 2, [24, 0], [-24, 0]), both([70, -150], 120, 4), { nod: -2 });
  const s1 = P(st(-8, HIP + 14, 16, [34, 0], [-28, 0]), both([100, -106], 70, 60), { nod: 10, sk: -0.4, sheen: 1 });
  const s2 = P(st(-10, HIP + 16, 19, [36, 0], [-28, 0]), both([100, -106], 72, 64), { nod: 12, sk: -0.5, sheen: 1 });
  const sc = P(st(2, HIP + 20, 26, [44, 0], [-28, 0]), both([106, -104], 54, 28), { nod: 14, sk: 0.4, sm: [[56, -118], 104] });
  const sx = P(st(6, HIP + 22, 30, [46, 0], [-28, 0]), both([110, -100], 41, 2), { nod: 16, sk: 0.7 });
  // (the last 10 ticks of the hold the open blades catch the light: a pale edge and a star at each point)
  A.snip = { k: keys([[guard(0), 4], [s0, 8], [s1, 10, 1, 'out', 4], [s2, 12], [P(s2, { glint: 1 }), 10], [sc, 3], [sx, 34], [guard(0), 14]]), extra: { hit: [6, 7] } };
  // the Whistle: fingers to his lips (the hounds stir on their plinths), then a shrill blast and a jab of the shears
  const wh = P(st(-2, HIP, 0, [22, 0], [-24, 0]), carry([48, -126], 210, [22, -226], { bf: 1 }), { nod: -10 });
  const wh2 = P(st(-4, HIP - 2, -6, [22, 0], [-26, 0]), carry([48, -128], 204, [24, -230], { bf: 1 }), { nod: -16 });
  const wj = P(st(6, HIP + 6, 12, [34, 0], [-24, 0]), carry([64, -150], 110, [-30, -120], { bf: -1 }), { nod: 6 });
  A.call = { k: keys([[guard(0), 4], [wh, 10, 1], [wh2, 18], [wj, 26], [guard(0), 10]]), extra: { cue: [4] } };
  // the Largesse: the far fist into the purse at his hip, low and crouched (the tell), then flung up and over: ducats
  const pd = P(st(-8, HIP + 16, 18, [28, 0], [-26, 0]), carry([46, -120], 214, [-22, -92], { bf: -1 }), { nod: 14, sk: -0.4 });
  const pf = P(st(2, HIP - 4, -10, [24, 0], [-26, 0]), carry([48, -128], 206, [52, -262], { bf: 1 }), { nod: -18, sk: 0.4 });
  A.purse = { k: keys([[guard(0), 4], [pd, 28, 1], [P(pf, { hf: [10, -232], sk: 0 }), 3], [pf, 24], [guard(0), 12]]), extra: { throw: [3] } };
  // the Rage (at half his life): the wig torn off and flung behind him; the shears wrenched open past their stop until
  // the rivet bursts; a blade in each fist
  const r1 = P(st(-2, HIP, -4, [22, 0], [-24, 0]), carry([48, -126], 214, [6, -258], { bf: 1 }), { nod: -8 });
  const r2 = P(st(4, HIP + 4, 10, [26, 0], [-24, 0]), carry([48, -126], 214, [-96, -186], { bf: 1 }), { nod: 8, bald: 1 });
  const w0 = P(st(0, HIP + 8, 4, [28, 0], [-28, 0]), both([46, -196], 180, 40), { nod: -6, bald: 1 });
  const w1 = P(st(0, HIP + 14, 2, [32, 0], [-30, 0]), both([46, -200], 180, 110), { nod: -10, bald: 1, burn: 1 });
  const w2 = P(st(0, HIP + 16, 0, [32, 0], [-30, 0]), both([46, -204], 180, 150), { nod: -14, bald: 1, burn: 1 });
  const w3 = P(st(0, HIP + 12, 0, [30, 0], [-30, 0]), pair([118, -150, 130], [-60, -168, 228], { popped: 1 }), { nod: -16 });
  A.rage = { k: keys([[guard(0), 4], [r1, 18], [r2, 20], [w0, 16], [w1, 16], [w2, 22], [w3, 40]]), extra: { wig: [2], pop: [6] } };
  // the second phase: a blade in each fist, both shouldered, their points up behind his bald head
  const g2 = (b, o = {}) => P(st(0, HIP + 4 + b, 10, [26, 0], [-24, 0]), pair([46, -128 + b, 212], [-6, -150 + b, 222], { behindB: 1, bf: 1 }), { nod: 6, sk: b * 0.1 }, o);
  A.idle2 = { loop: 1, k: keys([[g2(0), 14], [g2(2), 14]]) };
  A.walk2 = { loop: 1, k: [0, 1, 2, 3].map((i) => ({ p: P(stride(i / 4, (k) => pair([46, -126 + k, 212], [-6, -148 + k, 222], { behindB: 1, bf: 1 })), { bald: 1 }), d: 9 })) };
  // the second phase's, quicker: both blades taken into the near fist, the other into the purse and up
  const bare = { bald: 1, burn: 1, crack: 1, whole: 0 };
  const pd2 = P(pd, { A: [46, -120, 214], B: [46, -120, 214] }, bare), pf2 = P(pf, { A: [48, -128, 206], B: [48, -128, 206] }, bare);
  A.purse2 = { k: keys([[g2(0), 3], [pd2, 20], [P(pf2, { hf: [10, -232], sk: 0 }), 3], [pf2, 16], [g2(0), 10]]), extra: { throw: [2] } };
  // the Double Cut: both blades up over his shoulders behind his head (the tell), then down together into the turf
  const cw = P(st(-10, HIP + 6, -12, [30, 0], [-30, 0]), pair([-4, -236, 222], [-22, -230, 232], { bf: 1 }), { nod: -8 });
  const cw2 = P(st(-12, HIP + 8, -16, [30, 0], [-32, 0]), pair([-10, -238, 228], [-28, -232, 238], { bf: 1 }), { nod: -10 });
  const c1 = P(st(6, HIP + 10, 12, [38, 0], [-30, 0]), pair([46, -212, 140], [30, -208, 150], { bf: 1, sm: [[-10, -238], 228], smB: [[-28, -232], 238] }), { nod: 4 });
  const c2 = P(st(18, HIP + 22, 30, [48, 0], [-34, 0]), pair([92, -126, 62], [80, -122, 68], { bf: 1, sm: [[46, -212], 140], smB: [[30, -208], 150] }), { nod: 14, sk: 0.6 });
  const c3 = P(st(20, HIP + 26, 34, [50, 0], [-34, 0]), pair([96, -112, 52], [84, -108, 58], { bf: 1 }), { nod: 16, sk: 0.8 });
  A.cross = { k: keys([[g2(0), 4], [cw, 10, 1, 'out', 4], [cw2, 22], [c1, 3], [c2, 3], [c3, 32], [g2(0), 14]]), extra: { hit: [5, 6] } };
  // the Lunge: the near blade drawn back level at his shoulder, the far one raised behind for balance, up on his toes
  // (the tell); then the great lunge, the point driven out level at a man's chest, and held there
  const l0 = P(st(-14, HIP + 4, -4, [30, 0], [-34, 0]), pair([-6, -158, 94], [-70, -214, 210], { bf: 1, behindB: 1 }), { nod: -2, tn: 0 });
  const l1 = P(st(-22, HIP + 2, -8, [26, -4], [-40, 0]), pair([-20, -160, 92], [-76, -220, 214], { bf: 1, behindB: 1 }), { nod: -4, tn: 12 });
  const lx = P(st(40, HIP + 34, 26, [132, 0], [-74, 0]), pair([150, -84, 80], [-30, -200, 230], { bf: 1, behindB: 1 }), { nod: 10, sk: -0.6, tf: -20 });
  A.lunge = { k: keys([[g2(0), 4], [l0, 8], [l1, 24], [P(lx, { hip: [10, HIP + 16], fn: [80, -20], thrust: 1 }), 3], [P(lx, { thrust: 1 }), 6], [lx, 30], [g2(0), 14]]), extra: { hit: [3, 4] } };
  // the Clash: both blades raised and rung together over his head: his hounds come to it
  const k0 = P(st(-4, HIP + 2, -4, [24, 0], [-26, 0]), pair([20, -230, 160], [6, -232, 196], { bf: 1 }), { nod: -12 });
  const k1 = P(st(-2, HIP, -6, [24, 0], [-26, 0]), pair([24, -238, 176], [4, -238, 180], { bf: 1 }), { nod: -16 });
  A.call2 = { k: keys([[g2(0), 3], [k0, 16], [k1, 6], [k0, 6], [k1, 12], [g2(0), 10]]), extra: { cue: [4] } };
  // death: the blades fall from his fists; he totters back, down on his knees, and over on his face
  const d1 = P(st(-12, HIP + 2, -16, [26, 0], [-30, 0]), { sh: 0, hn: [30, -170], hf: [10, -176], bald: 1, burn: 1, crack: 1, nod: -16 });
  const d2 = P(st(0, -76, 8, [32, 0], [-54, 0]), { sh: 0, hn: [56, -120], hf: [40, -124], bald: 1, crack: 1, nod: 16, clip: 1 });
  const d3 = P(st(2, -72, 16, [32, 0], [-56, 0]), { sh: 0, hn: [60, -110], hf: [44, -112], bald: 1, crack: 1, nod: 26, clip: 1 });
  const d4 = P(st(-12, -40, 70, [-14, 0], [-62, 0]), { sh: 0, hn: [112, -26], hf: [96, -16], bald: 1, crack: 1, nod: 26, clip: 1 });
  const d5 = P(st(-28, -22, 86, [-92, 0], [-104, 0]), { sh: 0, hn: [128, -12], hf: [110, -6], bald: 1, crack: 1, nod: 34, clip: 1 });
  A.death = { k: keys([[d1, 20], [d2, 18, 1], [d3, 40], [d4, 5, 1], [d5, 90]]) };
  return A;
}
// ---------------------------------------------------------------- his garden's hounds, his ducats, his wig
const HG = P2.hedge, LEAF = [...P2.hedge, ENV.grass[5]];
// a hound of clipped box: a deep chest, a lean waist, a long head, ears, a tail like a plume; pose: 0 sitting, 1 the
// leap stretched out, 2 gathered to land, 3 bare (its plinth's iron frame: the hound gone)
function hound(k) {
  const I = new Img(96, 72), ox = 46, oy = 70, tex = clusters(2.5, 0.2, 11);   // clipped box: little clumps of leaf
  const S = (list, bias = 0) => pillowShapes(I, list.map(([x, y, rx, ry]) => (rx === undefined ? x : [ox + x, oy + y, rx, ry])), LEAF, { r: 5, bias, tex });
  if (k === 0) {   // sitting up on its haunches, head high, a guard dog
    S([[-12, -14, 14, 13], [-20, -6, 10, 7]], -0.12);                          // haunch, back paw
    S([[2, -30, 12, 18], [6, -14, 6, 14], [14, -8, 5, 7]], 0);                 // chest, foreleg, fore paw
    S([[10, -50, 9, 8], [20, -46, 9, 5], [4, -58, 4, 6]], 0.06);               // head, muzzle, ear
    S([[-26, -20, 4, 10], [-30, -30, 4, 6]], -0.08);                           // tail
  } else if (k === 1) {   // the leap: stretched out flat, forelegs reaching, hind legs thrown back
    S([[-6, -34, 22, 11], [12, -36, 10, 9]], 0);
    S([[28, -42, 9, 7], [38, -40, 9, 5], [24, -50, 4, 6]], 0.06);
    S([[26, -24, 4, 10], [32, -18, 5, 4]], 0.02); S([[-28, -26, 9, 5], [-38, -22, 5, 4]], -0.1); S([[-30, -40, 9, 4]], -0.06);
  } else if (k === 2) {   // gathered under itself to land
    S([[-4, -24, 18, 14], [-16, -12, 9, 10]], -0.06);
    S([[18, -36, 9, 8], [28, -34, 9, 5], [14, -44, 4, 6]], 0.06);
    S([[12, -10, 5, 10], [-22, -6, 8, 6]], -0.02); S([[-24, -32, 4, 8]], -0.06);
  }
  if (k < 3) { // an eye of the Dark Lord's green fire in the clipped leaves
    const e = k === 0 ? [14, -51] : k === 1 ? [32, -43] : [22, -37]; I.rect(ox + e[0], oy + e[1], 3, 2, FD.ecto[4]);
  } else { // its iron frame, bare
    const Ir = ENV.iron; for (const [a, b] of [[[-14, 0], [-14, -26]], [[-14, -26], [6, -40]], [[6, -40], [12, -56]], [[12, -56], [22, -46]], [[6, 0], [6, -40]], [[-14, -14], [6, -24]]]) ribbon(I, [[ox + a[0], oy + a[1]], [ox + b[0], oy + b[1]]], [3, 3], cyl(Ir, { bias: 0.1 }));
    S([[-14, -4, 7, 4], [8, -4, 6, 3]], -0.18);
  }
  despeckle(I); I.outline(K.ink); return [I, ox, oy];
}
function props(B) {
  for (let k = 0; k < 4; k++) { const [I, ox, oy] = hound(k); B.still('dk_hound' + k, I, ox, oy, 'hound'); }
  // a hound regrowing on its frame: leaves clumped on the iron, two stages
  for (let k = 0; k < 2; k++) { const [I0, ox, oy] = hound(3), I = I0; const tex = clusters(2.5, 0.2, 12 + k);
    pillowShapes(I, (k ? [[ox - 12, oy - 16, 12, 12], [ox + 4, oy - 30, 9, 13], [ox + 12, oy - 50, 7, 6]] : [[ox - 12, oy - 10, 9, 8], [ox + 4, oy - 24, 6, 8]]), LEAF, { r: 4, bias: -0.1, tex }); despeckle(I); I.outline(K.ink); B.still('dk_grow' + k, I, ox, oy, 'hound'); }
  // a ducat in the air, four turns (face, three-quarter, edge, three-quarter)
  for (let k = 0; k < 4; k++) { const I = new Img(18, 18), rx = [7, 5, 2, 5][k]; pillowShapes(I, [[9, 9, rx, 7]], K.gold, { r: 3, bias: 0.1 }); if (k !== 2) I.rect(9 - (k === 1 ? 1 : 0) - 1, 7, 2, 4, K.gold[2]); I.outline(K.ink); B.still('dk_coin' + k, I, 9, 9, 'coin'); }
  // the glint where a ducat will land: a dithered gold star on the ground, two sizes
  for (let k = 0; k < 2; k++) { const I = new Img(40, 14), r = 8 + k * 8; glow(I, 20, 10, r, [K.gold[2], K.gold[3], K.gold[4]], { ry: 4 }); I.rect(19, 6 - k * 2, 2, 8 + k * 2, K.gold[5]); I.rect(16 - k * 2, 9, 8 + k * 4, 2, K.gold[5]); B.still('dk_glint' + k, I, 20, 12, 'coin'); }
  // the ducats he leaves on the lawn: a little heap
  { const I = new Img(30, 10); pillowShapes(I, [[9, 7, 7, 3], [19, 7, 7, 3], [14, 5, 6, 3]], K.gold, { r: 2, bias: 0.06 }); I.outline(K.ink); B.still('dk_heap', I, 15, 9, 'coin'); }
  // the periwig flung away: tumbling (two turns) and lying on the lawn
  for (let k = 0; k < 3; k++) { const I = new Img(60, 50), c = [30, 26];
    const list = k === 2 ? [[18, 38, 12, 8], [30, 36, 13, 9], [42, 39, 11, 7], [24, 30, 10, 8], [36, 30, 10, 8]] : [[30, 18, 13, 10], [20, 26, 10, 10], [40, 26, 10, 10], [24, 36, 9, 8], [36, 36, 9, 8], [30, 30, 10, 9]].map(([x, y, a, b]) => k ? [60 - x, 50 - y, a, b] : [x, y, a, b]);
    // in curls, as it sat on his head: each roll pillowed on its own, the far ones first and darker
    list.forEach(([x, y, rx, ry], i) => pillowShapes(I, [[x, y, rx, ry]], K.wig, { r: Math.min(rx, ry) * 0.8, bias: -0.12 + i * 0.03 })); I.outline(K.ink); B.still('dk_wig' + k, I, 30, k === 2 ? 46 : 26, 'wig'); }
  // the burst rivet: a gilt boss spinning off
  { const I = new Img(14, 14); pillowShapes(I, [[7, 7, 5, 5]], K.gold, { r: 3, bias: 0.1 }); I.outline(K.ink); B.still('dk_rivet', I, 7, 7, 'wig'); }
  // a blade dropped point first into the lawn (where they fall when he dies), as it stands
  { const I = new Img(40, 170); half(I, [20, 6, 0], 1); I.outline(K.ink); B.still('dk_stuck', I, 20, 150, 'wig'); }
}

export function bake() {
  const B = new Bake('dukesrow', (p) => paintDuke(p));
  for (const [name, a] of Object.entries(poses())) B.anim(name, a.k, { loop: !!a.loop, extra: a.extra });
  props(B);
  return Object.assign(B.build(), { B });
}

// ---------------------------------------------------------------- the Ducal Gardens (atlas arena_dukesrow)
export function bakeArena() { return bakeAtlas(gardenList()); }
// the night garden of a duke: pale cut stone gone blue in the dark, lead roofs, gilt where the light catches, windows
// lit gold for a masque that never ends, box and yew clipped hard. Everything back here sits two or three steps darker
// than what he can touch.
const ST = AR.stone, GLD = ENV.gold, GLASS = ENV.glassG, LEAD = PHOBOS.grey, WATER = ENV.water;
// lit: 1 lit gold, 0 dark, -1 deep dark (the band behind his lane: glass, bars and surround each a step lower)
function window_(I, x, y, w, h, lit = 1) {   // a tall sash window in a moulded surround, lit gold, its glazing bars dark
  const d = lit < 0 ? 1 : 0;
  I.rect(x - 3, y - 3, w + 6, h + 6, ST[5 - d]); I.rect(x - 3, y - 3, w + 6, 2, ST[6 - d]); I.rect(x - 1, y - 1, w + 2, h + 2, ST[2 - d]);
  for (let yy = 0; yy < h; yy++) for (let xx = 0; xx < w; xx++) I.px(x + xx, y + yy, lit > 0 ? GLASS[clamp(Math.floor(1 + (1 - yy / h) * 1.6 + (bayer(xx, yy) - 0.5) * 0.8), 0, 3)] : ST[1 - d]);
  for (let yy = 8; yy < h; yy += 12) I.rect(x, y + yy, w, 2, ST[1 - d]); I.rect(x + (w >> 1) - 1, y, 2, h, ST[1 - d]);
  I.rect(x - 5, y + h + 3, w + 10, 4, ST[5 - d]); I.rect(x - 5, y + h + 3, w + 10, 1, ST[6 - d]);   // the sill
}
function gardenList() {
  const list = [];
  // his mansion: two storeys of tall lit windows over a rusticated base, a cornice and balustrade, the lead mansard with
  // its dormers and gilt finials, the middle bay standing forward under a pediment with the castle's bell in gilt
  { const w = 576, h = 384, I = new Img(w, h), base = h - 44, mid0 = 172, top = 96;
    ashlar(I, 0, top, w, h, ST, { v: 0.4, bw: 36, course: 14, seed: 11, shade: (x, y) => -(y / h) * 0.1 });
    ashlar(I, 0, base, w, h, ST, { v: 0.34, bw: 48, course: 22, seed: 12 });   // the rusticated base
    for (const x of [0, w - 14, 200, 362]) for (let y = top; y < base; y += 22) { I.rect(x, y, 14, 10, ST[5]); I.rect(x, y, 14, 1, ST[6]); I.rect(x, y + 10, 14, 1, ST[2]); }   // quoins
    I.rect(0, mid0, w, 6, ST[5]); I.rect(0, mid0, w, 1, GLD[3]); I.rect(0, mid0 + 6, w, 2, ST[2]);   // the string course, gilt-edged
    // the rooms behind his lane are dark, the ground floor's deep dark but for the end bays, so his plum and gold keep
    // a clean edge against them wherever he walks or lunges
    for (let k = 0; k < 8; k++) { const x = 24 + k * 70 + (k > 3 ? 4 : 0); window_(I, x, mid0 + 26, 34, base - mid0 - 46, k === 0 || k === 7 ? 1 : -1); window_(I, x, top + 24, 34, mid0 - top - 42, (k < 3 || k > 4) && k !== 6 ? 1 : 0); }
    // the cornice and the balustrade on it
    I.rect(0, top - 10, w, 10, ST[5]); I.rect(0, top - 10, w, 2, ST[6]); I.rect(0, top - 1, w, 2, ST[1]);
    I.rect(0, top - 30, w, 4, ST[5]); for (let x = 4; x < w; x += 10) { I.rect(x, top - 26, 5, 16, ST[4]); I.rect(x, top - 26, 2, 16, ST[5]); }
    // the mansard: lead, steep, ribbed, dormers with lit round windows, gilt finials along the ridge
    for (let y = 0; y < top - 30; y++) { const inset = Math.round((top - 30 - y) * 0.5); for (let x = inset; x < w - inset; x++) I.px(x, y, dith(LEAD, 0.28 + (y / (top - 30)) * 0.12 + ((x % 24) < 2 ? -0.12 : 0), x, y)); }
    for (let k = 0; k < 6; k++) { const x = 70 + k * 88; I.rect(x - 12, 18, 24, 48, LEAD[3]); I.poly([[x - 16, 20], [x + 16, 20], [x, 4]], LEAD[4]); I.ellipse(x, 40, 7, 9, GLASS[2]); I.ellipse(x, 38, 4, 5, GLASS[3]); I.rect(x - 1, 0, 3, 6, GLD[4]); }
    // the middle bay under its pediment: the bell of the castle in gilt in the tympanum
    { const cx = w / 2, pw = 150; I.poly([[cx - pw / 2, top - 30], [cx + pw / 2, top - 30], [cx, top - 74]], ST[5]); I.poly([[cx - pw / 2 + 10, top - 34], [cx + pw / 2 - 10, top - 34], [cx, top - 66]], ST[3]);
      I.line(cx - pw / 2, top - 30, cx, top - 74, ST[6]); I.ellipse(cx, top - 46, 9, 9, (x, y) => tone(GLD, 0.75 - (y - top + 46) * 0.03 - (x - cx) * 0.02)); I.rect(cx - 11, top - 40, 22, 4, GLD[3]); I.rect(cx - 2, top - 38, 4, 4, GLD[1]); I.rect(cx - 1, top - 58, 3, 4, GLD[2]); }
    list.push(['mansion', I, w / 2, h]); }
  // a stretch of the garden wall: cut stone, a coping, a pier at the end with a gilt urn on it
  { const w = 128, h = 140, I = new Img(w, h);
    ashlar(I, 0, 28, w, h, ST, { v: 0.32, bw: 30, course: 14, seed: 5, shade: (x, y) => -(y / h) * 0.12 });
    I.rect(0, 28, w, 6, ST[4]); I.rect(0, 28, w, 1, ST[5]);
    ashlar(I, w - 22, 16, w, h, ST, { v: 0.4, bw: 22, course: 12, seed: 6, shade: (x) => (x > w - 6 ? -0.14 : 0.04) }); I.rect(w - 24, 14, 26, 4, ST[5]);
    pillowShapes(I, [[w - 11, 6, 8, 6]], GLD, { r: 4, bias: -0.18 }); I.rect(w - 12, 0, 3, 2, GLD[3]);
    list.push(['wall', I, w / 2, h]); }
  // a clipped yew: three balls up a stem, the last a point
  { const w = 64, h = 168, I = new Img(w, h), Y = P2.hedge, tex = clusters(3, 0.16, 21);
    I.rect(w / 2 - 3, 40, 6, h - 40, ENV.bark[2]); I.rect(w / 2 - 3, 40, 2, h - 40, ENV.bark[3]);
    for (const [y, r] of [[h - 30, 28], [h - 88, 22], [h - 134, 16]]) pillowShapes(I, [[w / 2, y, r, r * 0.9]], Y, { r: 10, bias: -0.04, tex });
    pillowPoly(I, [[w / 2 - 8, 26], [w / 2 + 8, 26], [w / 2, 2]], Y, { r: 4, tex });
    list.push(['yew', I, w / 2, h]); }
  // the gilt fountain: a wide basin of water, a pedestal and an upper bowl spilling, a gilt pineapple on top
  { const w = 224, h = 180, I = new Img(w, h), cx = w / 2;
    for (let k = 0; k < 2; k++) for (let y = 70 + k * 40; y < h - 20; y += 3) for (let x = cx - 34 + k * 12; x < cx + 34 - k * 12; x++) if (bayer(x, y) < 0.35) I.px(x, y, WATER[3]);   // the falling water, dithered
    I.rect(cx - 12, 64, 24, h - 80, ST[3]); I.rect(cx - 12, 64, 6, h - 80, ST[4]);
    I.ellipse(cx, 64, 42, 10, (x, y) => (y < 62 ? GLD[2] : tone(ST, 0.55 - (x - cx) * 0.004)));
    I.rect(cx - 42, 62, 84, 2, GLD[3]);
    pillowShapes(I, [[cx, 34, 10, 16]], GLD, { r: 6, bias: -0.04, tex: (x, y) => (((x + y) >> 1) % 3 === 0 ? -0.15 : 0) }); pillowPoly(I, [[cx - 8, 20], [cx, 4], [cx + 8, 20]], P2.hedge, { r: 3 }); I.rect(cx - 6, 48, 12, 14, GLD[2]);
    I.ellipse(cx, h - 24, w / 2 - 4, 16, (x, y) => (y < h - 30 ? WATER[2] : 0)); for (let x = 10; x < w - 10; x += 12) I.rect(x, h - 34 + ((x >> 3) & 1), 6, 1, WATER[3]);
    ashlar(I, 4, h - 24, w - 4, h, ST, { v: 0.46, bw: 28, course: 12, seed: 9, shade: (x) => (x < 20 ? 0.06 : x > w - 24 ? -0.12 : 0) }); I.rect(4, h - 26, w - 8, 3, ST[6]); I.rect(4, h - 23, w - 8, 1, GLD[3]);
    list.push(['fountain', I, cx, h]); }
  // a hound's plinth: a moulded block of the pale stone
  { const w = 60, h = 40, I = new Img(w, h); ashlar(I, 6, 6, w - 6, h - 4, ST, { v: 0.44, bw: 48, course: 30, seed: 3, shade: (x) => (x < 12 ? 0.06 : x > w - 14 ? -0.12 : 0) });
    I.rect(2, 0, w - 4, 6, ST[5]); I.rect(2, 0, w - 4, 1, ST[6]); I.rect(2, h - 6, w - 4, 6, ST[4]); I.rect(2, h - 6, w - 4, 1, ST[5]);
    list.push(['plinth', I, w / 2, h]); }
  // the box border along the foot of the beds
  { const w = 128, h = 18, I = new Img(w, h); for (let k = 0; k < 8; k++) pillowShapes(I, [[8 + k * 16, 11, 10, 7]], P2.hedge, { r: 4, bias: -0.06 }); list.push(['parterre', I, w / 2, h]); }
  // a terrace at the end of the garden: a retaining wall whose coping is a ledge, a balustrade along its back edge
  { const w = 144, top = 96, bh = 30, h = top + bh, I = new Img(w, h);
    I.rect(4, 2, w - 8, 4, ST[4]); I.rect(4, 2, w - 8, 1, ST[5]); I.rect(4, bh - 4, w - 8, 4, ST[4]);
    for (let x = 8; x < w - 6; x += 9) { pillowShapes(I, [[x + 2, bh - 12, 3, 7]], ST, { r: 2, bias: -0.1 }); I.rect(x + 1, 6, 3, bh - 10, ST[3]); }
    ashlar(I, 0, bh, w, h, ST, { v: 0.4, bw: 32, course: 16, seed: 14, shade: (x, y) => (x > w - 10 ? -0.14 : 0) - ((y - bh) / top) * 0.08 });
    I.rect(0, bh, w, 4, ST[6]); I.rect(0, bh + 4, w, 1, ST[2]);
    list.push(['terrace', I, w / 2 + 8, h]); }
  // a plinth before the terrace with a gilt urn on it (its top a ledge)
  { const w = 80, top = 48, uh = 46, h = top + uh, I = new Img(w, h);
    pillowShapes(I, [[w / 2, uh - 22, 18, 16]], GLD, { r: 8, bias: -0.08, tex: (x, y) => (((x >> 2) + (y >> 2)) % 2 ? -0.06 : 0) });
    I.rect(w / 2 - 6, uh - 8, 12, 8, GLD[2]); I.rect(w / 2 - 14, uh - 40, 28, 4, GLD[3]); pillowPoly(I, [[w / 2 - 12, uh - 40], [w / 2 + 12, uh - 40], [w / 2 + 6, uh - 46], [w / 2 - 6, uh - 46]], P2.hedge, { r: 3 });
    ashlar(I, 2, uh, w - 2, h, ST, { v: 0.44, bw: 38, course: 16, seed: 2, shade: (x) => (x < 8 ? 0.05 : x > w - 10 ? -0.12 : 0) });
    I.rect(0, uh, w, 4, ST[6]); I.rect(0, uh + 4, w, 1, ST[2]);
    list.push(['urn', I, w / 2, h]); }
  return list;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const r = bake(), b = r.atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
  saveSheets(r.B, process.argv[2] || '/tmp/boss_dukesrow', [['p1', ['idle', 'walk', 'snip', 'call', 'purse'], 8], ['p2', ['rage', 'idle2', 'walk2', 'purse2', 'cross'], 8], ['p3', ['lunge', 'call2', 'death'], 8], ['props', ['hound', 'coin', 'wig'], 8]], 2);
}
