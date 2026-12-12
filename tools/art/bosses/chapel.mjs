// The Hollow Abbess: the boss of the Chapel (src/bosses/chapel.js), atlas boss_chapel.
// The last abbess of the castle's chapel, who would not leave it: a black habit with no one in it, floating a hand's
// breadth off the nave floor, its hem worn to tatters that stir on no wind; a white wimple and veil round a porcelain
// mask with its eyes shut; long porcelain hands from the wide sleeves; a gilt crozier with a spiral crook and a spiked
// foot. At half her life the mask cracks and falls, and in the hood where a face should be there is only a violet dark
// with a small bronze bell hanging in it, tolling: every animation exists twice, masked (name) and hollow (name + '2').
// Every frame is posed part by part (tools/art/rig.mjs) and rasterised at its angle, lit from the one light.
import { C, lerp, Atlas } from '../px.mjs';
import { Frame, ribbon, dir, add, sub, len, ikp } from '../rig.mjs';
import { ENV as E, BOSSES_1 as B1 } from '../palette.mjs';
import { tone, lit, unit, P, axes, lump, smear, bakeAnims, addStill, angled, contact } from './_kit1.mjs';

const HB = B1.habit, WM = B1.wimple, PC = B1.porcelain, HL = B1.hollow, GD = E.gold, BZ = E.bronze, FL = E.flame;
const D = { WAIST: 54, NECK: 50, UA: 25, FA: 23, LO: 46, HI: 84 };

// ---------------------------------------------------------------- skeleton
// pose: lean (the habit's tilt from the hem, + forward), nod, sway (the hem's ripple phase), hN / hF (the hands, in
// frame space, origin at the hem's foot), cr (the crozier's rig angle through the near hand, its foot below the hand),
// mask: 0 whole, 1 cracked, 2 gone (the hollow, with the bell swung to bell degrees), glow
function solve(p) {
  const hem = [0, 0], u1 = dir(180 - p.lean), waist = add(hem, u1, D.WAIST), u2 = dir(180 - p.lean - (p.curl || 0)), neck = add(waist, u2, D.NECK);
  const f2 = [-u2[1], u2[0]], shN = add(add(neck, u2, -9), f2, 3), shF = add(add(neck, u2, -9), f2, -6);
  const arm = (sh, t) => { const r = ikp(sh, t, D.UA, D.FA, 1); return { sh, el: r.mid, hand: r.end }; };
  const headA = 180 - p.lean - (p.curl || 0) - (p.nod || 0);
  return { hem, waist, neck, u1, u2, f2, headA, head: add(neck, u2, -2), armN: arm(shN, p.hN), armF: arm(shF, p.hF) };
}

// ---------------------------------------------------------------- parts
// the habit: a long bell of black wool from the shoulders to a tattered hem, the scapular down its front, the cord and
// the beads at the waist. In the hem's own frame: s up from the hem, t forward
function habit(L, g, p) {
  const A = axes(g.hem, 180 - p.lean), top = D.WAIST + D.NECK - 4, ph = p.sway || 0;
  const jag = (t) => 3 + 7 * Math.abs(Math.sin(t * 0.42 + ph)) + 3 * Math.abs(Math.sin(t * 1.1 - ph * 1.7));
  const pts = [[-12, -32], [-12, 32], [24, 25], [D.WAIST, 19], [top - 14, 17], [top, 12], [top + 2, 0], [top, -13], [top - 14, -18], [D.WAIST, -21], [24, -27]];
  A.poly(L, pts, (s, t, x, y) => {
    if (s < 0 && -s > jag(t)) return 0;
    const fold = Math.sin(t * 0.55 + s * 0.015 + (s < 30 ? Math.sin(ph + t * 0.2) * 0.8 : 0));
    let v = 0.42 - t * 0.008 + (s > top - 20 ? 0.08 : 0) + fold * 0.16 - (s < 6 ? 0.12 : 0);
    if (t > 6 && t < 14 && s > 4 && s < top - 8) v += 0.12;                                // the scapular
    return tone(HB, v);
  });
  // the cord at the waist, its end and the beads hanging in front
  const w0 = A.at(D.WAIST + 2, -21), w1 = A.at(D.WAIST, 19); L.line(w0[0], w0[1], w1[0], w1[1], WM[1]);
  for (let i = 0; i < 9; i++) { const q = A.at(D.WAIST - 2 - i * 3.2, 15 + Math.sin(i * 0.7 + ph) * 1.2); P(L, q, i % 3 ? HB[4] : WM[2]); }
  const cr = A.at(D.WAIST - 31, 15); L.line(cr[0], cr[1] - 2, cr[0], cr[1] + 3, GD[3]); L.line(cr[0] - 2, cr[1], cr[0] + 2, cr[1], GD[3]);
}
// the veil falling down her back from the hood
function veilTail(L, g, p) {
  const A = axes(g.neck, 180 - p.lean - (p.curl || 0)), ph = p.sway || 0;
  A.poly(L, [[14, -4], [14, -15], [-6, -22], [-30, -22 - Math.sin(ph) * 2], [-46, -20 - Math.sin(ph) * 3], [-44, -12], [-20, -10], [0, -6]], (s, t) => tone(HB, 0.5 - t * 0.01 + Math.sin(t * 0.8 + s * 0.05) * 0.12));
}
function sleeve(L, a, far) {
  const b = far ? -0.18 : 0, ph = 0;
  ribbon(L, [a.sh, a.el, a.hand], [13, 15, 23], (s, u, x, y, nx, ny) => tone(HB, lit(s, nx, ny) * 0.7 + 0.1 + b + (Math.abs(s) > 0.84 ? 0.1 : 0)), { flat: true });
  const u = unit(a.el, a.hand), n = [-u[1], u[0]];
  // the cuff turned back, white
  ribbon(L, [add(a.hand, u, -3), a.hand], [23, 23], () => WM[far ? 1 : 2], { flat: true });
  // the hand: long, thin, porcelain, the fingers held together
  const A = axes(a.hand, (Math.atan2(u[0], u[1]) * 180) / Math.PI);
  A.poly(L, [[0, -3.4], [7, -3.6], [16, -2], [18, 0], [16, 2], [7, 3.4], [0, 3]], (s, t, x, y) => tone(PC, 0.66 + b - t * 0.06 - s * 0.006));
  A.line(L, 8, -1, 16, -0.5, PC[far ? 1 : 2]); A.line(L, 2, 2.4, 6, 4.6, PC[3]);                // the fingers' line, the thumb
}
// the head: the veil over the top and back, the wimple round the face, and the mask (or the hollow, and the bell)
function head(L, g, p) {
  const A = axes(g.head, g.headA);
  A.poly(L, [[-2, -15], [8, -18], [20, -16], [28, -9], [31, 0], [29, 7], [20, 9], [8, 6], [0, 4]], (s, t) => tone(HB, 0.6 - t * 0.012 + (s > 24 ? 0.1 : 0)));
  A.poly(L, [[-4, -4], [4, -8], [14, -9], [24, -6], [27, 2], [26, 11], [18, 15], [6, 15], [-2, 10]], (s, t) => tone(WM, 0.72 - t * 0.02 + (s < 2 ? -0.18 : 0) + (Math.abs(t - 13) < 0.7 && s > 2 ? -0.24 : 0)));
  const c = A.at(13, 9.6);
  if (p.mask === 2) {
    // the hollow: a violet dark going back into nothing, and the bell hanging in it on its loop
    A.poly(L, [[3, 5], [11, 3.4], [20, 5], [23, 9], [21, 14], [12, 15.2], [4, 13]], (s, t, x, y) => { const d = Math.hypot(s - 12, (t - 9.6) * 1.2) / 9; return tone(HL, 0.1 + (1 - d) * 0.45 + (p.glow ? 0.18 : 0)); });
    const top = A.at(20, 9.6), b = add(top, dir(p.bell || 0), 5), bu = unit(top, b), bn = [-bu[1], bu[0]];
    L.line(top[0], top[1], b[0], b[1], BZ[3]);
    const B = axes(b, (Math.atan2(bu[0], bu[1]) * 180) / Math.PI);
    B.poly(L, [[0, -2], [2, -3], [6, -4.6], [7.4, -5], [7.4, 5], [6, 4.6], [2, 3], [0, 2]], (s, t) => tone(BZ, 0.7 - t * 0.06 + (s > 6.4 ? 0.12 : 0)));
    P(L, B.at(8.6, Math.sin((p.bell || 0) * 0.1) * 2), BZ[1]);
    for (const [s, t] of [[18, 4], [6, 6], [16, 14], [8, 13]]) P(L, A.at(s, t), HL[5]);
    return;
  }
  // the mask: a calm porcelain face with its eyes shut, a little paint on the lips and cheek
  A.poly(L, [[3, 5], [10, 3.2], [18, 4], [23, 8], [22.4, 12.6], [21, 14.4], [15, 15], [11, 15.6], [7, 15.2], [4, 13]], (s, t, x, y) => {
    if (s > 7 && s < 9.6 && t > 13.4) return 0;                                               // under the nose
    return lump(PC, c[0], c[1], 10, 10, 0.18)(x, y);
  });
  A.line(L, 15, 11, 14.2, 13.6, PC[1]); P(L, A.at(15.6, 11), PC[1]);                         // the shut eye
  A.line(L, 17.6, 10, 17.4, 14, PC[2]);                                                       // the brow
  P(L, A.at(6.2, 14), C('#a04a5a')); P(L, A.at(6.2, 13), C('#7a2c40'));                      // the lips
  P(L, A.at(10, 10.4), C('#d8a0a0'));                                                         // the cheek
  if (p.mask === 1) for (const q of [[[22, 7], [18, 9], [16, 8], [12, 11], [9, 10], [6, 12]], [[18, 9], [17, 13], [15, 15]]]) for (let i = 0; i + 1 < q.length; i++) { const a = A.at(...q[i]), b = A.at(...q[i + 1]); L.line(a[0], a[1], b[0], b[1], HL[1]); }
}
// the crozier: a gilt staff through her near hand, a knop under the crook, the crook a spiral turned forward, and a
// spiked iron foot
function crozier(L, hand, a) {
  const A = axes(hand, a), lo = -D.LO, hi = D.HI;
  ribbon(L, [A.at(lo + 6), A.at(hi)], [3.6, 3.4], (s) => GD[s > 0.2 ? 4 : s > -0.4 ? 3 : 2], { flat: true });
  A.poly(L, [[lo + 7, -2.2], [lo + 7, 2.2], [lo - 4, 0]], (s, t) => E.iron[t < 0 ? 5 : 3]);    // the spike
  const k = A.at(hi - 4); L.ellipse(k[0], k[1], 3.4, 3.4, (x, y) => tone(GD, 0.7 - (x + 0.5 - k[0]) * 0.1 - (y + 0.5 - k[1]) * 0.1));
  const pts = [], ws = [];
  for (let i = 0; i <= 22; i++) { const th = (i / 22) * 5.6, r = lerp(9, 3, i / 22); pts.push(A.at(hi + r * Math.sin(th), 9 - r * Math.cos(th))); ws.push(lerp(3.6, 2.2, i / 22)); }
  ribbon(L, pts, ws, (s) => GD[s > 0.2 ? 5 : s > -0.4 ? 3 : 2]);
  const e = pts[pts.length - 1]; L.ellipse(e[0], e[1], 2, 2, () => GD[4]);
}

// ---------------------------------------------------------------- the whole figure
export function drawAbbess(p) {
  const Fr = new Frame(300, 280, 150, 230), g = solve(p), T = (q) => Fr.P(q), sep = HB[0];
  const TG = { ...g, hem: T(g.hem), neck: T(g.neck), head: T(g.head) }, A2 = (a) => ({ sh: T(a.sh), el: T(a.el), hand: T(a.hand) });
  if (p.smearB) Fr.part((L) => smear(L, p.smearB.map(T), p.smearW || [1, 3, 5, 7]));
  Fr.part((L) => sleeve(L, A2(g.armF), true), { sep });
  Fr.part((L) => veilTail(L, TG, p), { sep });
  Fr.part((L) => habit(L, TG, p), { sep, sepAll: true });
  Fr.part((L) => head(L, TG, p), { sep, sepAll: true });
  if (p.cr != null) Fr.part((L) => crozier(L, T(g.armN.hand), p.cr), { sep, sepAll: true });
  Fr.part((L) => sleeve(L, A2(g.armN), false), { sep, sepAll: true });
  if (p.flame) Fr.part((L) => votive(L, T(add(g.armF.hand, [3, -10])), 180, 1));
  if (p.smear) Fr.part((L) => smear(L, p.smear.map(T), p.smearW || [1, 3, 5, 7]));
  Fr.finish();
  const C2 = axes(g.armN.hand, p.cr ?? 180);
  return { img: Fr.img, ox: Fr.ox, oy: Fr.oy, pts: { hand: g.armN.hand, hand2: g.armF.hand, foot: C2.at(-D.LO - 4), crook: C2.at(D.HI + 6, 8), head: g.head, waist: g.waist } };
}

// ---------------------------------------------------------------- missiles
// a votive flame flying along rig angle a: a round bright head and a tail of flame streaming back from it
function votive(L, c, a, still) {
  const A = axes(c, a);
  A.poly(L, [[5, 0], [4, 3], [1, 4.4], [-4, 3.4], [-10, 1.6], [-15, 0], [-10, -1.6], [-4, -3.4], [1, -4.4], [4, -3]], (s, t) => {
    const d = Math.hypot(s - 1, t) / 4.6; if (still) return tone(FL, 0.95 - Math.abs(t) * 0.09 - Math.max(0, -s) * 0.04);
    return tone(FL, (s > -3 ? 1.02 - d * 0.42 : 0.62 + s * 0.03) - Math.abs(t) * 0.04);
  });
}
// a mote of the toll: a small violet spark
function mote(L, c, k) {
  const r = k ? 3 : 4;
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.abs(x) + Math.abs(y); if (d > r) continue; L.px(c[0] + x, c[1] + y, d === 0 ? C('#ffffff') : d < 2 ? HL[5] : d < r ? HL[4] : HL[3]); }
}
// a shard of the lancet's glass, falling: a lead-edged sliver of colour
function glass(L, a, c, i) {
  const A = axes(c, a), G = [C('#3a6ea8'), C('#9a2a3a'), C('#d8a83a'), C('#3a8a5a')];
  A.poly(L, [[-9, -2], [-2, -4], [9, -1], [8, 2], [-4, 3.6]], (s, t) => (Math.abs(t) > 2.6 || s > 8 || s < -8 ? E.iron[3] : t < -0.5 && s > -2 ? C('#e8f0f8') : G[i % 4]));
}

// ---------------------------------------------------------------- poses and animations
const f = (dur, p) => ({ dur, p });
const BASE = { lean: 4, curl: 4, nod: 0, sway: 0, mask: 0, cr: 176, hN: [26, -68], hF: [-6, -64] };
const pose = (o) => ({ ...BASE, ...o });
const SW = [0, 1.6, 3.1, 4.7];   // the hem's ripple, four frames round
export function anims() {
  const out = {};
  for (const two of [0, 1]) {
    const A = {}, P2 = (o) => pose({ mask: two ? 2 : 0, glow: two, ...o }), sw = (i, o = {}) => P2({ sway: SW[i % 4], bell: two ? [12, -8, -14, 8][i % 4] : 0, ...o });
    if (!two) {
      // at prayer: the hands together before her, the crozier in the crook of her arm, the head bowed
      A.pray = { loop: true, frames: [0, 1, 2, 3].map((i) => f(14, sw(i, { nod: 18, hN: [16, -76], hF: [20, -78], cr: 172 }))) };
      A.wake = { loop: false, frames: [f(16, sw(0, { nod: 18, hN: [16, -76], hF: [20, -78], cr: 172 })), f(12, sw(1, { nod: -10, lean: -4, hN: [30, -92], hF: [-24, -84], cr: 180, glow: 1 })), f(14, sw(2, { nod: -12, lean: -5, hN: [32, -94], hF: [-28, -88], cr: 182, glow: 1 })), f(10, sw(3))] };
    }
    A.idle = { loop: true, frames: [0, 1, 2, 3].map((i) => f(two ? 8 : 11, sw(i, { hN: [26, -68 + (i % 2)], hF: [-6, -64 - (i % 2)] }))) };
    A.drift = { loop: true, frames: [0, 1, 2, 3].map((i) => f(two ? 6 : 8, sw(i, { lean: 12, curl: 4, hN: [22, -64], hF: [-14, -60], cr: 164 }))) };
    // ---- the crozier swept low across the nave: drawn back high (held: the tell), then the crook along the floor
    const up = (i) => sw(i, { lean: -10, curl: -6, nod: -6, hN: [-18, -96], cr: 230, hF: [20, -70] });
    A.sweepUp = { loop: false, frames: [f(8, sw(0, { lean: -4, hN: [4, -84], cr: 210 })), f(10, up(1))] };
    A.sweepHold = { loop: true, frames: [f(5, up(2)), f(5, up(3))] };
    A.sweep = { loop: false, extra: { active: [0, 1] }, frames: [
      f(3, sw(0, { lean: 18, curl: 8, hN: [40, -58], cr: 118, hF: [-20, -62], smear: [[-60, -150], [20, -40], [110, 2]] })),
      f(4, sw(1, { lean: 22, curl: 10, hN: [44, -52], cr: 70, hF: [-24, -60], smear: [[60, 4], [120, 0], [150, -40]] })),
      f(10, sw(2, { lean: 20, curl: 8, hN: [40, -56], cr: 60, hF: [-22, -60] })), f(8, sw(3, { lean: 8, hN: [30, -64], cr: 150 }))] };
    // ---- a fan of votive flames from her far palm: the hand raised with a flame in it (the tell), then flung open
    A.fanUp = { loop: false, frames: [f(8, sw(0, { hF: [6, -96], flame: 1 })), f(14, sw(1, { lean: -4, hF: [8, -104], flame: 1, glow: 1 }))] };
    A.fan = { loop: false, extra: { throwAt: 1 }, frames: [f(4, sw(2, { lean: 10, hF: [40, -84], flame: 1 })), f(8, sw(3, { lean: 14, hF: [50, -78] })), f(10, sw(0))] };
    // ---- the plunge: she rises into the vault turning the crozier spike-down, hangs over him (the tell), and drops
    const dn = (i, o = {}) => sw(i, { lean: 0, curl: 0, nod: 10, hN: [12, -78], hF: [14, -82], cr: 4, ...o });
    A.rise = { loop: true, frames: [f(6, dn(0, { hF: [-20, -96] })), f(6, dn(1, { hF: [-22, -98] })), f(6, dn(2, { hF: [-20, -96] })), f(6, dn(3, { hF: [-18, -94] }))] };
    A.hang = { loop: true, frames: [f(4, dn(0, { glow: 1 })), f(4, dn(2, { glow: 1 }))] };
    A.plunge = { loop: true, frames: [f(3, dn(1, { smear: [[4, -260], [6, -160], [8, -40]], smearW: [1, 4, 7] })), f(3, dn(3, { smear: [[4, -250], [6, -150], [8, -40]], smearW: [1, 4, 7] }))] };
    A.stuck = { loop: true, frames: [f(8, dn(0, { lean: 6, nod: 16 })), f(8, dn(2, { lean: 6, nod: 17 }))] };
    A.pull = { loop: false, frames: [f(8, dn(1, { cr: 60, hN: [18, -84] })), f(8, sw(2))] };
    if (two) {
      // ---- the toll: she spreads her arms and the bell in the hood rings out
      A.toll = { loop: false, extra: { ringAt: [1, 3] }, frames: [f(10, sw(0, { lean: -6, hN: [36, -94], hF: [-34, -92], bell: 30 })), f(6, sw(1, { lean: -8, hN: [40, -98], hF: [-38, -96], bell: -36 })), f(8, sw(2, { lean: -8, hN: [40, -98], hF: [-38, -96], bell: 34 })), f(6, sw(3, { lean: -8, hN: [40, -98], hF: [-38, -96], bell: -38 })), f(10, sw(0, { bell: 12 }))] };
      // ---- the end: the habit gives way and folds down empty on the floor, the bell falls out of it
      A.death = { loop: false, frames: [
        f(12, sw(0, { lean: -10, nod: -14, hN: [40, -100], hF: [-38, -98], bell: 30 })),
        f(10, sw(1, { lean: -4, nod: 10, hN: [30, -70], hF: [-20, -64], cr: 150 })),
        f(10, { ...sw(2, { lean: 10, nod: 30, hN: [26, -48], hF: [-14, -44], cr: 120 }), sink: 30 }),
        f(10, { ...sw(3, { lean: 24, nod: 40, hN: [30, -30], hF: [-8, -26], cr: 96 }), sink: 64 }),
        f(40, { ...sw(0, { lean: 30, nod: 50, hN: [34, -14], hF: [-2, -12], cr: 90, glow: 0 }), sink: 92 }),
      ] };
    } else {
      // ---- half her life: the mask cracks, and falls
      A.crack = { loop: false, frames: [f(12, sw(0, { mask: 1, nod: 12, hN: [24, -84], hF: [30, -100] })), f(10, sw(1, { mask: 1, nod: -14, lean: -8, hN: [36, -96], hF: [-30, -94] })), f(14, sw(2, { mask: 2, nod: -16, lean: -9, hN: [38, -98], hF: [-32, -96], glow: 1, bell: 30 })), f(10, sw(3, { mask: 2, glow: 1, bell: -20 }))] };
    }
    for (const [k, v] of Object.entries(A)) out[two && k !== 'toll' && k !== 'death' ? k + '2' : k] = v;
  }
  return out;
}
// the sinking habit (death): drawn whole and pressed down into a heap at the hem
function render(p) {
  const r = drawAbbess(p);
  if (!p.sink) return r;
  const src = r.img, out = src.constructor.from ? src.constructor.from(src) : src; out.clear();
  const k = p.sink, oy = r.oy;
  for (let y = 0; y < src.h; y++) {
    const dy = oy - y; if (dy < 0) { for (let x = 0; x < src.w; x++) if (src.d[y * src.w + x] >>> 24) out.d[y * src.w + x] = src.d[y * src.w + x]; continue; }
    const ny = oy - Math.round(dy < k ? dy * 0.25 : dy - k * 0.75); if (ny < 0) continue;
    for (let x = 0; x < src.w; x++) { const c = src.d[y * src.w + x]; if (c >>> 24 && !(out.d[ny * src.w + x] >>> 24)) out.d[ny * src.w + x] = c; }
  }
  return { ...r, img: out };
}

export function bake() {
  const B = bakeAnims('chapel', anims(), (p) => render(p), new Atlas(1024));
  angled(B, 'flame', 16, 34, (L, a, c) => votive(L, c, a));
  for (const k of [0, 1]) { const F = new Frame(12, 12, 6, 6); F.part((L) => mote(L, F.P([0, 0]), k)); addStill(B, 'mote_' + k, F.img, F.ox, F.oy); }
  angled(B, 'glass', 4, 24, (L, a, c, i) => glass(L, a, c, i));
  { const F = new Frame(30, 30, 15, 15); F.part((L) => { const A = axes(F.P([0, 0]), 90); A.poly(L, [[-8, -6], [6, -8], [9, 2], [2, 9], [-7, 6]], (s, t, x, y) => lump(PC, F.P([0, 0])[0], F.P([0, 0])[1], 9, 9, 0.15)(x, y)); }); F.finish(); addStill(B, 'mask', F.img, F.ox, F.oy); }
  return { atlas: B.atlas, meta: B.meta, preview: B.preview };
}

if (process.argv[1] && process.argv[1].endsWith('chapel.mjs')) {
  const out = process.env.OUT || '/tmp/out/', { preview } = bake(), only = process.argv[2];
  const fr = preview.filter((p) => !only || p.anim.startsWith(only));
  contact(fr, { cols: 8, cell: [240, 260], origin: [110, 236], title: 'THE HOLLOW ABBESS' }).save(out + 'boss_chapel' + (only ? '_' + only : '') + '.png', +(process.argv[3] || 2));
  console.log(fr.length, 'frames');
}
