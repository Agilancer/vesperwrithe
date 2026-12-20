// The Works (atlas foe_constructs): what the castle's makers built and left running. Golems of clay, brass and iron on
// the garrison's rig; everything else (spiders of gears, a walking furnace, turrets, a saw on wheels, a clockwork owl,
// a bell that hops) is drawn here from its own parts, each part shaded from the one light, every frame drawn anew.
import { FG, ENV, HERO, clamp, lerp, hash, Frame, ribbon, dir, add, sub, len, VOID, R, unit, perp, mid, tone, lit, metal, flat, round, seg, dot, ball, haft, f, walk, figure, inE, inPoly, bakeFamily, angles, frames, contact, zoom, dissolve, withAir, keepTones } from './_garrison.mjs';
import { person, head, STANDF, idleOf, hurtOf, drawWith, cyc, syc, sc } from './_folk.mjs';
import { Atlas } from '../px.mjs';
import { model, shape, taper, stamp, trace, despeckle } from './_craft.mjs';

const BR = FG.brass, CU = FG.copper, CL = FG.clay, IR = ENV.iron, ST = FG.steel, BK = FG.black, EM = FG.ember, FL = ENV.flame, SR = FG.storm, TE = FG.teal, GD = ENV.gold, WD = ENV.wood, BZ = ENV.bronze;
const rad = (d) => (d * Math.PI) / 180;

// ------------------------------------------------------------------------------------------------ parts
// shaded by the one light (upper front): v from the part's own centre
const shade = (Rm, cx, cy, rx, ry, bias = 0) => (x, y) => tone(Rm, 0.5 + 0.5 * (((x - cx) / rx) * 0.5 - ((y - cy) / ry) * 0.8) + bias);
const orb = (L, c, rx, ry, Rm, bias = 0) => L.ellipse(c[0], c[1], rx, ry, (x, y, a, b) => tone(Rm, 0.5 + 0.5 * (a * 0.5 - b * 0.8) + bias));
const plate = (L, pts, Rm, bias = 0) => { const cx = pts.reduce((s, p) => s + p[0], 0) / pts.length, cy = pts.reduce((s, p) => s + p[1], 0) / pts.length, rx = Math.max(...pts.map((p) => Math.abs(p[0] - cx))) || 1, ry = Math.max(...pts.map((p) => Math.abs(p[1] - cy))) || 1; L.poly(pts, shade(Rm, cx, cy, rx, ry, bias)); };
const bar = (L, a, b, w, Rm, i = 3) => seg(L, a, b, w, w, flat(Rm, i), { flat: true });
// a gear: rim, teeth turned to phase (degrees), spokes and a hub
function gear(L, c, r, n, ph, Rm, o = {}) {
  for (let i = 0; i < n; i++) { const a = rad(ph + (i * 360) / n), q = add(c, [Math.cos(a), Math.sin(a)], r + 1); L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 2, Rm[Math.sin(a) < -0.2 || Math.cos(a) > 0.5 ? 4 : 2]); }
  L.ellipse(c[0], c[1], r, r, (x, y, a, b) => { const d = Math.hypot(a, b); if (d > 0.72) return tone(Rm, 0.55 + a * 0.2 - b * 0.3); if (d < 0.3) return Rm[o.hub ?? 4]; const ang = (Math.atan2(b, a) * 180) / Math.PI - ph; return ((ang % 90) + 90) % 90 < 22 ? Rm[3] : o.open ? 0 : Rm[1]; });
}
const glow = (L, c, r, Rm) => L.ellipse(c[0], c[1], r, r, (x, y, a, b) => Rm[a * a + b * b < 0.3 ? Rm.length - 1 : Rm.length - 2]);
// a machine frame: draw(L, T, p) paints in feet space (x forward, y up negative); o.dissolve breaks it up
function machine(w, h, ox, oy, parts) {
  return (p, o = {}) => { const Fr = new Frame(w, h, ox, oy), T = (q) => Fr.P(q); for (const part of parts) Fr.part((L) => part(L, T, p)); Fr.finish(); if (o.dissolve) dissolve(Fr.img, o.dissolve, 6); return Fr; };
}

// ------------------------------------------------------------------------------------------------ golems on the rig
// golem(cfg): a heavy body with block hands and stump feet; M the material ramp, rune (glow ramp) on the brow / chest
function golem(cfg) {
  const k = cfg.k, M = cfg.M, B = { T: 18 * k, UA: 9 * k, FA: 9 * k, TH: 10 * k, SH: 10 * k, ANK: 2, neck: 3 * k, tw: [12 * k, 11 * k, 15 * k, 16 * k], aw: [6.4 * k, 6 * k, 6.4 * k, 6.8 * k], lw: [8 * k, 7.4 * k, 7.4 * k, 7.6 * k], shD: 3 * k, shN: -2 * k, shF: 3 * k, tv: 1 * k };
  const sz = Math.round(200 * k);
  return {
    B, frame: [sz + 60, Math.round(sz * 0.9), (sz + 60) >> 1, Math.round(sz * 0.9) - 30],
    torso: cfg.torso || ((t, s, v) => (cfg.seams && ((t | 0) % 7 === 3 || Math.abs(s - 0.1) < 0.06) ? M[1] : tone(M, v * 0.95 + 0.04))),
    arm: { upper: round(M), fore: round(M), upperF: round(M, { bias: -0.15 }), foreF: round(M, { bias: -0.15 }), hand: [cfg.hand || 'mitt', M, 1.4] },
    leg: { thigh: round(M), shin: round(M), thighF: round(M, { bias: -0.15 }), shinF: round(M, { bias: -0.15 }), foot: [cfg.foot || 'boot', M.slice(0, 4)] },
    head: { paint: cfg.head, neck: 0.6 * k, tilt: 0.2 }, neckSh: null,
    weapons: cfg.weapons || {}, wN: cfg.wN, wF: cfg.wF, chest: cfg.chest, back: cfg.back, mid: cfg.mid, front: cfg.front, reach: cfg.reach,
  };
}
const GSTAND = { hip: [0, 0], lean: 6, curl: 4, an: [20, 20], af: [-10, 24], fn: [6, 0, 0], ff: [-6, 0, 0], w: 90, hn: 'mitt', hf: 'mitt' };
const gs = (k, o = {}) => ({ ...GSTAND, hip: [0, 19 * k], fn: [6 * k, 0, 0], ff: [-6 * k, 0, 0], ...o });
const gwalk = (base, k, o = {}) => walk(base, { n: 8, stride: 18 * k, lift: 3 * k, bob: 1.4, dur: o.dur ?? 9, fx: (ph) => ({ an: [20 - cyc(ph) * 16, 20], af: [-10 + cyc(ph) * 16, 24], lean: base.lean + syc(ph * 2) * 1.5, ...(o.fx ? o.fx(ph) : {}) }) });
const gdeath = (base, k, o = {}) => ({ loop: false, frames: [
  f(4, { ...base, lean: base.lean - 12, curl: -6, ht: -14 }),
  f(8, { ...base, hip: [-2, base.hip[1] - 2], lean: base.lean - 6, an: [-20, 30], af: [-30, 30], ht: -8 }),
  f(6, { ...base, hip: [-1, base.hip[1] * 0.7], lean: 18, curl: 14, fn: [8 * k, 0, 0], ff: [-8 * k, 0, 20], an: [30, 10], af: [10, 10], ht: 14 }, { ev: o.ev1 || 'crumble', pt: 'chest' }),
  f(10, { ...base, hip: [-1, base.hip[1] * 0.45], lean: 40, curl: 24, fn: [10 * k, 0, 0], ff: [-10 * k, 0, 20], an: [60, 10], af: [40, 10], ht: 24 }, { ev: 'thud' }),
  ...[0.25, 0.45, 0.65, 0.85].map((d) => f(6, { ...base, hip: [-1, base.hip[1] * 0.4], lean: 44, curl: 26, fn: [10 * k, 0, 0], ff: [-10 * k, 0, 20], an: [62, 10], af: [42, 10], ht: 26 }, { o: { dissolve: d } })),
] });
// a head drawn bigger (its shapes in a larger head space; every pixel is still painted afresh)
const big = (fn, k) => (x, y, S, p, hk) => fn(x / k, y / k, S, p, hk);
const KINDS = {};
const gdef = (id, cfg, anims) => { const look = golem(cfg); KINDS[id] = { look, anims: () => anims(look), draw: (p, o) => drawWith(look, p, o) }; };
// heads: a slab of the material, a rune or slit of light
const runeHead = (M, G, o = {}) => (x, y, S) => {
  if (o.horn && inPoly(x, y, [[-3, -9], [-6, -14], [-4, -9.6]])) return M[2];
  if (Math.abs(x - 3.2) < 1.6 && Math.abs(y + 5.6) < 0.6) return G[G.length - 1];
  if (o.rune && Math.abs(x - 1.2) < 0.6 && y > -9.6 && y < -7.6) return G[G.length - 2];
  if (x > -4.6 && x < 4.8 && y > -10.4 && y < -0.6) return S(M, x, y, 0.4, -6, 5, 6, 0.05);
  return 0;
};

// ---- Clay Golem: a man of river clay, thumbed into shape, a rune of fire on its brow. Both fists brought down together.
// The clay is dry: cracks run through it (strokes two pixels wide, in the body's own space so they move with it), every
// joint is a darker groove, the eye is a coal in a thumbed-in socket and the maker's seal is pressed into the brow.
const nearLine = (x, y, pts, r) => { for (let i = 0; i + 1 < pts.length; i++) { const [ax, ay] = pts[i], dx = pts[i + 1][0] - ax, dy = pts[i + 1][1] - ay, t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)); if (Math.hypot(x - ax - dx * t, y - ay - dy * t) < r) return true; } return false; };
const clayDark = (v) => tone(CL, Math.max(0.2, v - 0.36));
// a limb of clay: n px long, hw half as wide; o.j0 / o.j1 the grooves at its ends (px), o.crack a polyline in [across px, along px]
const clayLimb = (n, hw, o = {}) => (s, u, x, y, nx, ny) => {
  const v = lit(s, nx, ny) + (o.bias || 0);
  if (u < (o.j0 || 0) || u > n - (o.j1 || 0)) return clayDark(v);
  if (o.crack && nearLine(s * hw, u, o.crack, 1)) return CL[1];
  return tone(CL, v);
};
const CLAY_CRACKS = [[[-8.5, 4], [-4, 8], [-5.5, 12], [-1, 15.5]], [[9, 14.5], [4.5, 17.5], [5, 21], [1.5, 23.5]], [[9, 2.5], [6, 5.5], [7.5, 8.5], [4.5, 11.5]], [[-3, 19], [-6, 21.5], [-9, 21]]];
const clayTorso = (t, s, v) => (t > 24.2 ? clayDark(v) : CLAY_CRACKS.some((c) => nearLine(s * 9, t, c, 1)) ? CL[1] : tone(CL, v * 0.95 + 0.04));
const clayHead = (x, y, S) => {
  if (Math.abs(x - 3.5) < 1.1 && Math.abs(y + 5.1) < 0.72) return EM[EM.length - 1];             // the coal
  if (inE(x, y, 3.1, -5.1, 2.5, 1.6)) return CL[y < -5.6 ? 0 : 1];                             // its socket
  const d = Math.hypot(x - 1.5, y + 8.5);
  if (d < 0.8) return EM[EM.length - 2]; if (d < 1.75) return CL[1];                             // the seal on the brow
  if (x > 1.8 && x < 4.8 && Math.abs(y + 2.5) < 0.72) return CL[1];                              // a gash of a mouth
  if (x > -4.6 && x < 4.8 && y > -10.4 && y < -0.6) return nearLine(x, y, [[-4.6, -7.6], [-1.8, -5.6], [-2.6, -3], [-0.6, -0.6]], 0.72) ? CL[1] : S(CL, x, y, 0.4, -6, 5, 6, 0.05);
  return 0;
};
gdef('claygolem', { k: 1.45, M: CL, torso: clayTorso, head: big(clayHead, 1.4), chest: (L, g, T) => { const q = T(g.at(20, 2)); L.rect(R(q[0]) - 1, R(q[1]) - 3, 2, 5, EM[4]); L.rect(R(q[0]) - 3, R(q[1]) - 1, 6, 2, EM[4]); } }, () => {
  const k = 1.45, base = gs(k);
  const slam = { loop: false, frames: [
    f(8, { ...base, an: [140, 30], af: [130, 30], lean: -2, curl: -2 }),
    f(18, { ...base, an: [180, 10], af: [170, 10], lean: -10, curl: -8, hip: [-2, 19 * k - 1], ht: -10 }),
    f(3, { ...base, an: [110, 10], af: [100, 10], lean: 14, curl: 12, fn: [8 * k, 0, 0], ff: [-6 * k, 0, 20] }, { hit: [-6, -100, 60, 70] }),
    f(4, { ...base, an: [50, 20], af: [44, 20], lean: 30, curl: 22, hip: [3, 19 * k - 3], fn: [10 * k, 0, 0], ff: [-6 * k, 0, 20] }, { hit: [10, -50, 46, 50], ev: 'slam', pt: 'hand' }),
    f(20, { ...base, an: [46, 20], af: [40, 20], lean: 28, curl: 20, hip: [3, 19 * k - 3], fn: [10 * k, 0, 0], ff: [-6 * k, 0, 20] }),
    f(10, { ...base, an: [30, 20], af: [10, 20], lean: 12, curl: 8 }),
  ] };
  return { idle: idleOf(base, { d: 18 }), walk: gwalk(base, k, { dur: 10 }), slam, hurt: hurtOf(base), death: gdeath(base, k) };
});
{ const B = KINDS.claygolem.look.B, a = KINDS.claygolem.look.arm, l = KINDS.claygolem.look.leg;
  a.upper = clayLimb(B.UA, 4.4, { j1: 2.5 }); a.fore = clayLimb(B.FA, 4.6, { j0: 1.5, j1: 2, crack: [[-4, 3], [-0.5, 6], [-1.5, 9]] });
  a.upperF = clayLimb(B.UA, 4.4, { j1: 2.5, bias: -0.15 }); a.foreF = clayLimb(B.FA, 4.6, { j0: 1.5, j1: 2, bias: -0.15 });
  l.thigh = clayLimb(B.TH, 5.5, { j1: 2.5, crack: [[5, 2], [1.5, 5], [3, 8], [0, 10.5]] }); l.shin = clayLimb(B.SH, 5.4, { j0: 1.5, j1: 2, crack: [[-5, 3.5], [-1.5, 6], [-3, 9], [0, 11.5]] });
  l.thighF = clayLimb(B.TH, 5.5, { j1: 2.5, bias: -0.15 }); l.shinF = clayLimb(B.SH, 5.4, { j0: 1.5, j1: 2, bias: -0.15 }); }

// ---- Brass Golem: a boiler in a man's shape, rivets and a stack on its back; it punches, and vents scalding steam
gdef('brassgolem', { k: 1.3, M: BR, seams: 1, head: big(runeHead(BR, EM, { horn: 1 }), 1.3), back: (F, c) => F.part((L) => { const a = c.T(c.g.at(c.B.T * 0.9, -6)), b = add(a, [-2, -12]); bar(L, a, b, 4.4, CU, 3); L.rect(R(b[0]) - 3, R(b[1]) - 1, 6, 2, CU[1]); }) }, () => {
  const k = 1.3, base = gs(k);
  const punch = { loop: false, frames: [
    f(6, { ...base, an: [-30, 100], lean: -2, curl: -4, af: [40, 40] }),
    f(12, { ...base, an: [-50, 110], lean: -8, curl: -6, af: [50, 50], hip: [-2, 19 * k], ff: [-8 * k, 0, 20] }),
    f(3, { ...base, an: [85, 5], lean: 14, curl: 8, af: [-30, 30], fn: [9 * k, 0, 0], ff: [-6 * k, 0, 20] }, { hit: [10, -56, 38, 22], adv: 6 }),
    f(8, { ...base, an: [88, 2], lean: 16, curl: 8, af: [-30, 30], fn: [9 * k, 0, 0], ff: [-6 * k, 0, 20] }, { hit: [12, -56, 36, 20] }),
    f(12, { ...base, an: [40, 40], lean: 8 }),
  ] };
  const vent = { loop: false, frames: [
    f(10, { ...base, lean: -4, curl: -6, an: [10, 30], af: [-20, 30], ht: -6 }),
    f(14, { ...base, lean: -8, curl: -10, an: [0, 40], af: [-30, 40], ht: -12, hip: [0, 19 * k + 1] }),
    f(4, { ...base, lean: 10, curl: 10, an: [40, 20], af: [20, 20], ht: 8 }, { ev: 'steam', pt: 'chest' }),
    f(30, { ...base, lean: 12, curl: 10, an: [40, 20], af: [20, 20], ht: 8 }),
    f(10, base),
  ] };
  return { idle: idleOf(base, { d: 16 }), walk: gwalk(base, k), punch, vent, hurt: hurtOf(base), death: gdeath(base, k, { ev1: 'burst' }) };
});

// ---- Iron Golem: black iron and a furnace heart; its right fist fires off on a jet of flame and comes back to the wrist
const ironHead = (x, y, S) => { if (y > -7 && y < -5.6 && x > 0 && x < 5) return EM[5]; if (inPoly(x, y, [[-5, -1], [-5, -9], [-2, -11.6], [4, -11.6], [5.4, -8], [5.4, -1]])) return S(IR, x, y, 0, -7, 6, 6, 0.05, true); return 0; };
gdef('irongolem', { k: 1.4, M: IR, seams: 1, head: big(ironHead, 1.35), chest: (L, g, T) => { const q = T(g.at(22, 3)); glow(L, q, 2.6, EM); } }, () => {
  const k = 1.4, base = gs(k), gone = { hn: 'none', wn: null };
  const launch = { loop: false, frames: [
    f(8, { ...base, an: [70, 30], lean: -2, af: [30, 40] }),
    f(16, { ...base, an: [86, 4], lean: -6, curl: -4, af: [-20, 40], hip: [-2, 19 * k], ff: [-8 * k, 0, 20], fx: [(L, T, g) => { const q = T(g.armN.hand); L.rect(R(q[0]) - 6, R(q[1]) - 1, 3, 3, FL[3 + ((q[0] | 0) & 1)]); }] }),
    f(4, { ...base, an: [88, 2], lean: -10, curl: -6, af: [-30, 40], ...gone }, { ev: 'fist', pt: 'hand' }),
    f(30, { ...base, an: [88, 2], lean: -4, af: [-20, 40], ...gone }),
  ] };
  const catchA = { loop: false, frames: [f(4, { ...base, an: [80, 10], lean: -6, ht: -6 }), f(10, { ...base, an: [50, 30], lean: 2 })] };
  return { idle: idleOf(base, { d: 18 }), walk: gwalk(base, k, { dur: 10 }), launch, catch: catchA, hurt: hurtOf(base), death: gdeath(base, k, { ev1: 'burst' }) };
});

// ---- Anvilhead: a smith's golem with an anvil for a head; it jumps and lands like the hammer
const anvilHead = (x, y, S) => { if (inPoly(x, y, [[-6, -10.4], [9.6, -10.4], [6, -8], [3, -7.4], [3, -3], [5, -1], [-5, -1], [-3, -3], [-3, -7.4], [-6, -8.4]])) { if (y < -9.4) return IR[4]; if (Math.abs(x - 1) < 1.5 && Math.abs(y + 5) < 0.6) return EM[5]; return S(IR, x, y, 1, -6, 7, 5, 0, true); } return 0; };
gdef('anvilhead', { k: 1.2, M: BK.slice(1), seams: 1, head: big(anvilHead, 1.4), hand: 'mitt' }, () => {
  const k = 1.2, base = gs(k, { lean: 4 });
  const leap = { loop: false, frames: [
    f(10, { ...base, hip: [0, 19 * k - 6], lean: 20, curl: 14, an: [-30, 30], af: [-40, 30], fn: [7 * k, 0, 0], ff: [-7 * k, 0, 0] }),
    f(4, { ...base, hip: [0, 19 * k + 4], lean: -4, an: [170, 10], af: [160, 10], fn: [4, 8, 30], ff: [-4, 6, 30], air: 1 }, { ev: 'jump' }),
    f(30, { ...base, hip: [0, 19 * k + 6], lean: 8, an: [150, 20], af: [140, 20], fn: [6, 12, 20], ff: [-6, 10, 20], air: 1 }),
    f(30, { ...base, hip: [0, 19 * k + 4], lean: 20, curl: 10, an: [60, 30], af: [50, 30], fn: [6, 4, 0], ff: [-6, 4, 0], air: 1 }, { hit: [-16, -60, 32, 60] }),
    f(6, { ...base, hip: [0, 19 * k - 8], lean: 30, curl: 20, an: [40, 20], af: [30, 20], fn: [9 * k, 0, 0], ff: [-9 * k, 0, 0] }, { ev: 'land', hit: [-26, -30, 52, 30] }),
    f(16, { ...base, hip: [0, 19 * k - 6], lean: 22, curl: 14, an: [30, 20], af: [20, 20], fn: [8 * k, 0, 0], ff: [-8 * k, 0, 0] }),
    f(8, base),
  ] };
  return { idle: idleOf(base, { d: 16 }), walk: gwalk(base, k, { dur: 8 }), leap, hurt: hurtOf(base), death: gdeath(base, k) };
});

// ---- Clockwork Soldier: tin soldier grown to a man's height; a shako, a teal coat, a musket it fires and winds
const shako = head({ skin: FG.porcelain, eye: 'button', eyeC: BK, cheek: FG.rose[4], over: (x, y, S) => { if (x > -4 && x < 4.6 && y > -16 && y < -9.4) { if (y < -15) return GD[4]; if (y > -10.6) return BK[2]; if (Math.abs(x - 2.4) < 1 && y < -12 && y > -14) return GD[5]; return S(BK.slice(1), x, y, 0, -13, 4, 3, 0.05); } if (inPoly(x, y, [[3, -10], [7, -9.4], [3.4, -9]])) return BK[1]; return 0; } });
const soldier = person({ coat: TE, sleeve: TE, cuff: GD, collar: GD, buttons: 1, belt: FG.linen, legs: FG.linen.slice(1), shins: BK.slice(1), skin: FG.porcelain, glove: FG.linen, foot: ['boot', BK.slice(1, 5)], head: shako, wN: 'musket',
  back: (F, c) => F.part((L) => { const q = c.T(c.g.at(c.B.T * 0.6, -5.4)), a = (c.p.key || 0) * 0.785; bar(L, q, add(q, [-3, 0]), 1.6, BR, 3); for (const s of [-1, 1]) L.ellipse(q[0] - 4, q[1] + s * 2.2 * Math.cos(a), 1.6, 1.4, () => BR[s < 0 ? 5 : 3]); }),
  weapons: { musket(F, h, u, n) { F.part((L) => { haft(L, h, u, 9, 6, 2.6, WD, { i: 3 }); bar(L, add(h, u, 4), add(h, u, 24), 1.6, IR, 3); dot(L, add(h, u, 24), IR[5]); const lk = add(add(h, u, 2), n, -1.6); L.rect(R(lk[0]) - 1, R(lk[1]) - 1, 2, 2, BR[4]); }); } }, reach: { musket: 24 } });
KINDS.clocksoldier = { look: soldier, draw: (p, o) => drawWith(soldier, p, o), anims: () => {
  const base = { ...STANDF, lean: 0, curl: 0, an: [10, 20], af: [-6, 16], w: 180, hn: 'fist' };
  const wk = walk(base, { n: 8, stride: 18, lift: 6, bob: 0.2, dur: [5, 8, 5, 8, 5, 8, 5, 8], fx: (ph, i) => ({ key: i, af: [-6 + cyc(ph) * 20, 10] }) });
  const aim = { loop: false, frames: [
    f(8, { ...base, an: [60, 40], w: 120, af: [40, 60], both: 10, key: 1 }),
    f(18, { ...base, an: [70, 10], w: 90, af: [60, 30], both: 10, lean: -4, ht: 6, fn: [5, 0, 0], ff: [-6, 0, 0], key: 2 }),
    f(3, { ...base, an: [76, 6], w: 96, af: [60, 30], both: 10, lean: -8, ht: 2, fn: [5, 0, 0], ff: [-6, 0, 0], key: 2, fx: [(L, T, g) => { const q = T(add(g.armN.hand, dir(96), 26)); L.rect(R(q[0]), R(q[1]) - 2, 4, 4, FL[5]); L.rect(R(q[0]) + 3, R(q[1]) - 1, 3, 2, FL[3]); }] }, { ev: 'fire', pt: 'tip' }),
    f(12, { ...base, an: [70, 16], w: 100, af: [56, 30], both: 10, lean: -6, ht: 4, fn: [5, 0, 0], ff: [-6, 0, 0], key: 2 }),
  ] };
  const wind = { loop: false, frames: [0, 1, 2, 3, 4, 5].map((i) => f(7, { ...base, an: [20, 60], w: 150, af: [80, 70 + (i % 2) * 10], lean: 4, key: i * 2 }, { ev: i % 2 ? 'tick' : undefined })) };
  return { idle: idleOf(base, { a: { key: 1 }, b: { key: 2 }, c: { key: 3 } }), walk: wk, aim, wind, hurt: hurtOf(base), death: { loop: false, frames: [
    f(4, { ...base, lean: -14, ht: -20 }), f(8, { ...base, hip: [-2, 25], lean: -30, curl: -10, ht: -10, an: [-30, 30], af: [-40, 30] }, { ev: 'spring', pt: 'chest' }),
    f(6, { ...base, hip: [-6, 14], lean: -60, curl: -10, an: [120, 20], af: [140, 20], fn: [8, 2, 0], ff: [4, 1, 0] }), f(30, { ...base, hip: [-10, 5.4], lean: -84, an: [150, 20], af: [170, 10], fn: [8, 1, 0], ff: [4, 0.5, 0] }, { ev: 'thud' }),
    ...[0.3, 0.55, 0.8].map((d) => f(5, { ...base, hip: [-10, 5.4], lean: -84, an: [150, 20], af: [170, 10], fn: [8, 1, 0], ff: [4, 0.5, 0] }, { o: { dissolve: d } })),
  ] } };
} };

// ------------------------------------------------------------------------------------------------ the machines
// ---- Gear Spider: a body of meshed brass gears on six jointed legs; it skitters and springs
KINDS.gearspider = { draw: machine(80, 70, 40, 56, [
  (L, T, p) => { for (let i = 0; i < 3; i++) { const ph = (p.t || 0) + i * 2, lift = (ph % 4 < 2 ? 2 : 0) * (p.run ? 1 : 0.4), bx = [-6, 0, 6][i]; const a = T([bx - 2, -(p.h ?? 10) - 2]), k = T([bx - 10 - i, -(p.h ?? 10) - 6 - lift]), e = T([bx - 14 - i * 2 + (p.spread || 0) * -1, -lift]); bar(L, a, k, 1.6, BZ, 2); bar(L, k, e, 1.4, BZ, 2); } },
  (L, T, p) => { const c = T([0, -(p.h ?? 10) - 4]); gear(L, add(c, [-4, 1]), 5.4, 8, -(p.g || 0), BZ); gear(L, add(c, [4, -1]), 6.4, 10, (p.g || 0) * 0.8, BR); glow(L, add(c, [9, 1]), 1.4, EM); },
  (L, T, p) => { for (let i = 0; i < 3; i++) { const ph = (p.t || 0) + i * 2 + 1, lift = (ph % 4 < 2 ? 2 : 0) * (p.run ? 1 : 0.4), bx = [-4, 2, 8][i]; const a = T([bx, -(p.h ?? 10) - 2]), k = T([bx + 8 + i, -(p.h ?? 10) - 7 - lift]), e = T([bx + 12 + i * 2 + (p.spread || 0), -lift]); bar(L, a, k, 1.8, BR, 3); bar(L, k, e, 1.6, BR, 3); } },
]), anims: () => ({
  idle: { loop: true, frames: [0, 1].map((i) => f(10, { t: i * 2, g: i * 10 })) },
  walk: { loop: true, frames: [0, 1, 2, 3].map((i) => f(3, { t: i, g: i * 20, run: 1, h: 10 + (i % 2) }, { adv: 4 })) },
  leap: { loop: false, frames: [f(8, { h: 6, spread: 3, g: 0 }), f(4, { h: 14, spread: -4, g: 40, run: 1 }, { ev: 'jump' }), f(40, { h: 12, spread: 4, g: 60, run: 1 }, { hit: [-10, -26, 28, 26] }), f(8, { h: 6, spread: 4, g: 80 }, { ev: 'land' }), f(6, { h: 10 })] },
  hurt: { loop: false, frames: [f(3, { h: 8, spread: 3, g: 10 }), f(8, { h: 9, g: 20 })] },
  death: { loop: false, frames: [f(4, { h: 6, spread: 6, g: 30 }, { ev: 'burst', pt: [0, -14] }), f(30, { h: 3, spread: 8, g: 30 }), ...[0.3, 0.55, 0.8].map((d) => f(5, { h: 3, spread: 8, g: 30 }, { o: { dissolve: d } }))] },
}) };

// ---- Furnace Walker: an iron stove on two short legs, the grate roaring; it opens the door and pitches coals
KINDS.furnace = { draw: machine(100, 100, 50, 84, [
  (L, T, p) => { for (const s of [-1, 1]) { const st = p.step || 0, h = s * st > 0 ? 3 : 0, a = T([s * 6, -12]), k = T([s * 6 + 3, -6 - h]), e = T([s * 6 + (s * st) * 2, -h]); bar(L, a, k, 4, IR, s > 0 ? 3 : 2); bar(L, k, e, 3.6, IR, s > 0 ? 3 : 2); L.rect(R(e[0]) - 3, R(e[1]) - 1, 7, 2, IR[1]); } },
  (L, T, p) => { const b = p.bob || 0, tl = T([-13, -46 - b]), br = T([13, -12 - b]); L.rect(R(tl[0]), R(tl[1]), R(br[0] - tl[0]), R(br[1] - tl[1]), IR[2]); plate(L, [T([-13, -46 - b]), T([13, -46 - b]), T([13, -12 - b]), T([-13, -12 - b])], IR, 0.05);
    const g = T([2, -30 - b]), op = p.door || 0; L.rect(R(g[0]) - 6, R(g[1]) - 6, 13, 12, VOID); for (let y = -5; y < 6; y++) for (let x = -5; x < 7; x++) if (((x + 20) % 3) && !op) L.px(R(g[0]) + x, R(g[1]) + y, EM[2 + ((y + 6) >> 2)]); else if (op) L.px(R(g[0]) + x, R(g[1]) + y, (x * x + y * y < 20 ? FL[5] : FL[3 + ((x + y) & 1)]));
    if (op) { const d0 = T([8, -36 - b]); L.rect(R(d0[0]), R(d0[1]), 3, 12, IR[3]); }
    const c = T([-6, -46 - b]); bar(L, c, add(c, [0, -10]), 4, IR, 2); L.rect(R(c[0]) - 3, R(c[1]) - 11, 6, 2, IR[3]); if (p.smoke) for (let i = 0; i < 3; i++) L.rect(R(c[0]) - 2 + i, R(c[1]) - 14 - i * 3, 3, 2, FG.ash[2 + (i & 1)]); },
  (L, T, p) => { const b = p.bob || 0, a = T([12, -34 - b]), q = add(a, dir(p.arm ?? 40), 10); bar(L, a, q, 3, IR, 4); L.rect(R(q[0]) - 2, R(q[1]) - 2, 4, 4, IR[4]); if (p.coal) { L.rect(R(q[0]) - 1, R(q[1]) - 4, 3, 3, EM[5]); } },
]), anims: () => ({
  idle: { loop: true, frames: [0, 1, 2].map((i) => f(10, { bob: i % 2 ? 0.6 : 0, smoke: i === 1 })) },
  walk: { loop: true, frames: [f(8, { step: 1, bob: 1 }, { adv: 3 }), f(8, { step: 0, bob: 0, smoke: 1 }, { adv: 3 }), f(8, { step: -1, bob: 1 }, { adv: 3 }), f(8, { step: 0, bob: 0 }, { adv: 3 })] },
  lob: { loop: false, frames: [f(8, { door: 1, arm: 140 }), f(14, { door: 1, arm: 170, coal: 1, bob: -1 }), f(3, { door: 0, arm: 80, coal: 1 }), f(4, { door: 0, arm: 30 }, { ev: 'coal', pt: [16, -40] }), f(14, { arm: 40, smoke: 1 })] },
  hurt: { loop: false, frames: [f(3, { bob: 2, door: 1 }), f(8, { bob: 0 })] },
  death: { loop: false, frames: [f(4, { door: 1, bob: 2 }, { ev: 'burst', pt: [0, -30] }), f(8, { door: 1, bob: -4 }), f(30, { door: 1, bob: -8 }), ...[0.3, 0.55, 0.8].map((d) => f(5, { door: 1, bob: -8 }, { o: { dissolve: d } }))] },
}) };

// ---- Bolt Turret: an iron drum that rises from a floor hatch, turns its bow on you (five angles, each drawn) and looses
const turretArt = (L, T, p) => {
  const up = p.up ?? 1, h = 4 + up * 16; plate(L, [T([-12, -2]), T([12, -2]), T([12, 0]), T([-12, 0])], IR, -0.1);
  if (up <= 0) { L.rect(R(T([-10, -3])[0]), R(T([0, -3])[1]), 20, 2, IR[3]); return; }
  const c = T([0, -h]); L.rect(R(c[0]) - 7, R(c[1]), 14, R(h) - 2, IR[2]); plate(L, [T([-7, -h]), T([7, -h]), T([7, -2]), T([-7, -2])], IR, 0);
  orb(L, c, 8, 6, BK.slice(1), 0.05); const u = dir(90 + (p.ang || 0)), m = add(c, u, 5); bar(L, add(c, u, -3), add(c, u, 11), 3, IR, 4); const n = perp(u);
  for (const s of [-1, 1]) { const q = add(add(c, u, 7), n, s * (p.drawn ? 4 : 6)); L.line(R(add(c, u, 9)[0]), R(add(c, u, 9)[1]), R(q[0]), R(q[1]), WD[3]); } if (p.bolt) bar(L, add(c, u, 2), add(c, u, 12), 1.2, WD, 4); glow(L, add(c, [3, -2]), 1.3, EM);
};
KINDS.turret = { draw: machine(70, 60, 35, 48, [turretArt]), anims: () => {
  const A = { idle: { loop: true, frames: [f(30, { up: 0 })] }, rise: { loop: false, frames: [f(4, { up: 0.2 }), f(4, { up: 0.6 }), f(6, { up: 1, bolt: 1, drawn: 1 }, { ev: 'clank' })] }, sink: { loop: false, frames: [f(4, { up: 0.6 }), f(4, { up: 0.2 }), f(6, { up: 0 }, { ev: 'clank' })] },
    hurt: { loop: false, frames: [f(3, { up: 0.9 }), f(6, { up: 1 })] }, death: { loop: false, frames: [f(4, { up: 0.8 }, { ev: 'burst', pt: [0, -18] }), f(30, { up: 0.3 }), ...[0.3, 0.55, 0.8].map((d) => f(5, { up: 0.3 }, { o: { dissolve: d } }))] } };
  [-30, -15, 0, 15, 30].forEach((a, i) => { A['aim' + i] = { loop: false, frames: [f(10, { ang: a, bolt: 1, drawn: 1 }), f(3, { ang: a, drawn: 0 }, { ev: 'fire', pt: [Math.round(Math.cos(rad(a)) * 12), Math.round(-20 - Math.sin(rad(a)) * 12)] }), f(30, { ang: a, drawn: 0 }), f(10, { ang: a, bolt: 1, drawn: 1 }, { ev: 'tick' })] }; });
  A.walk = A.idle; return A;
} };

// ---- Bell Automaton: a bronze bell on three iron legs; it hops, and where it lands it rings out rings of sound
KINDS.bellauto = { draw: machine(90, 90, 45, 76, [
  (L, T, p) => { const h = p.h ?? 12; for (const s of [-1, 0, 1]) { const a = T([s * 6, -h - 2]), e = T([s * 9 + (p.splay || 0) * s, 0]); bar(L, a, e, s ? 2 : 1.6, IR, s > 0 ? 3 : 2); } },
  (L, T, p) => { const h = (p.h ?? 12) + 2, sw = p.sw || 0; const pts = [[-4, -h - 30], [4, -h - 30], [8, -h - 18], [11, -h - 4], [13, -h], [-13, -h], [-11, -h - 4], [-8, -h - 18]].map((q) => T([q[0] + (q[1] < -h - 20 ? sw : 0), q[1]])); plate(L, pts, BZ, 0.05);
    const lip = T([0, -h]); L.rect(R(lip[0]) - 13, R(lip[1]) - 1, 26, 2, BZ[5]); const cl = T([(p.clap || 0) * 6, -h + 3]); L.ellipse(cl[0], cl[1], 2.4, 2.4, () => IR[3]); const e = T([4, -h - 22]); L.rect(R(e[0]), R(e[1]), 3, 2, EM[5]); const cr = T([0, -h - 32]); L.rect(R(cr[0]) - 2, R(cr[1]), 4, 3, BZ[3]); },
]), anims: () => ({
  idle: { loop: true, frames: [f(14, { h: 12 }), f(14, { h: 11.4, sw: 0.4 })] },
  walk: { loop: true, frames: [f(6, { h: 8, splay: 2 }), f(4, { h: 20, splay: -1, sw: -1 }, { adv: 6 }), f(4, { h: 24, splay: -2 }, { adv: 6 }), f(4, { h: 16, splay: 0, sw: 1 }, { adv: 4 }), f(6, { h: 9, splay: 2, clap: 1 }, { ev: 'dong' })] },
  ring: { loop: false, frames: [f(8, { h: 10, sw: -2, clap: -1 }), f(14, { h: 9, sw: -3, clap: -1.4 }), f(3, { h: 12, sw: 2, clap: 1.4 }, { ev: 'ring', pt: [12, -26] }), f(6, { h: 12, sw: 1, clap: 0.6 }), f(6, { h: 12, sw: -1, clap: -0.6 }), f(14, { h: 12 })] },
  hurt: { loop: false, frames: [f(3, { h: 10, sw: -3, clap: -1 }), f(8, { h: 12, sw: 1 })] },
  death: { loop: false, frames: [f(4, { h: 10, sw: -3, splay: 4 }, { ev: 'dong' }), f(8, { h: 4, splay: 8 }), f(30, { h: 2, splay: 10 }, { ev: 'thud' }), ...[0.3, 0.55, 0.8].map((d) => f(5, { h: 2, splay: 10 }, { o: { dissolve: d } }))] },
}) };

// ---- Bombard: a squat mortar on four crab legs; it squats, and lobs a ball that bounces once and bursts
KINDS.bombard = { draw: machine(100, 80, 50, 64, [
  (L, T, p) => { const h = p.h ?? 10; for (const [bx, s] of [[-8, -1], [8, 1], [-4, -1], [4, 1]]) { const st = (p.step || 0) * s, a = T([bx, -h - 2]), k = T([bx + s * 7, -h - 4 - Math.max(0, st) * 2]), e = T([bx + s * 11 + st, 0]); bar(L, a, k, 2.4, IR, bx > 0 ? 3 : 2); bar(L, k, e, 2, IR, bx > 0 ? 3 : 2); } },
  (L, T, p) => { const h = p.h ?? 10; orb(L, T([0, -h - 6]), 12, 7, IR, 0); const u = dir(180 - (p.tilt ?? 40)), m = T([-2, -h - 10]); seg(L, add(m, u, -2), add(m, u, 18 - (p.kick || 0)), 9, 11, flat(BZ, 3), { flat: true }); const mo = add(m, u, 18 - (p.kick || 0)); L.ellipse(mo[0], mo[1], 4, 4, (x, y, a, b) => (a * a + b * b < 0.4 ? VOID : BZ[5])); if (p.flash) glow(L, add(mo, u, 4), 3, FL); glow(L, T([6, -h - 6]), 1.4, EM); },
]), anims: () => ({
  idle: { loop: true, frames: [f(16, { h: 10 }), f(16, { h: 9.4 })] },
  walk: { loop: true, frames: [0, 1, 2, 3].map((i) => f(6, { h: 10 + (i % 2) * 0.6, step: [1, 0, -1, 0][i], tilt: 30 }, { adv: 2.5 })) },
  fire: { loop: false, frames: [f(8, { h: 8, tilt: 50 }), f(18, { h: 5, tilt: 60 }), f(3, { h: 4, tilt: 60, kick: 4, flash: 1 }, { ev: 'boom', pt: [8, -26] }), f(14, { h: 6, tilt: 56, kick: 2 }), f(8, { h: 10, tilt: 40 })] },
  hurt: { loop: false, frames: [f(3, { h: 7, tilt: 20 }), f(8, { h: 10 })] },
  death: { loop: false, frames: [f(4, { h: 6, tilt: 70 }, { ev: 'burst', pt: [0, -16] }), f(30, { h: 2, tilt: 90, step: 1 }), ...[0.3, 0.55, 0.8].map((d) => f(5, { h: 2, tilt: 90, step: 1 }, { o: { dissolve: d } }))] },
}) };

// ---- Pendulum Walker: a long-legged clock case striding on stilts, its pendulum a blade swinging under it
// (dip: the body let down on its stilts, the knees bowing out, the feet where they stand)
const dipT = (T0, p) => (q) => { const d = p.dip || 0, y = q[1]; if (!d || y > -8) return T0(q); const k = y < -40 ? 1 : 0.5; return T0([q[0] + (k < 1 ? Math.sign(q[0]) * Math.max(0, d) * 0.35 : 0), y + d * k]); };
KINDS.pendulum = { draw: machine(130, 150, 65, 132, [
  (L, T0, p) => { const T = dipT(T0, p), st = p.step || 0; for (const s of [-1, 1]) { const lift = s * st > 0 ? 4 : 0, a = T([s * 5, -56]), k = T([s * 9 + s * st * 4, -30 - lift]), e = T([s * 6 + s * st * 8, -lift]); bar(L, a, k, 2.6, WD, s > 0 ? 3 : 2); bar(L, k, e, 2.2, IR, s > 0 ? 3 : 2); } },
  (L, T0, p) => { const T = dipT(T0, p), a = rad(p.sw || 0), piv = T([0, -58]), u = [Math.sin(a), Math.cos(a)], end = add(piv, u, 40); L.line(R(piv[0]), R(piv[1]), R(end[0]), R(end[1]), BR[4]); bar(L, piv, add(piv, u, 36), 1.4, BR, 4); const n = [u[1], -u[0]]; L.poly([add(add(end, n, -10), u, -4), add(add(end, n, 10), u, -4), add(end, u, 4)], (x, y) => ST[(y - end[1]) > 1 ? 6 : 4]); },
  (L, T0, p) => { const T = dipT(T0, p); plate(L, [T([-9, -60]), T([9, -60]), T([9, -90]), T([-9, -90])], WD, 0); const fc = T([2, -78]); L.ellipse(fc[0], fc[1], 6, 6, (x, y, a, b) => (a * a + b * b > 0.75 ? BR[4] : FG.linen[4])); const h = rad((p.t || 0) * 30); L.line(R(fc[0]), R(fc[1]), R(fc[0] + Math.cos(h) * 4), R(fc[1] + Math.sin(h) * 4), VOID); plate(L, [T([-11, -90]), T([11, -90]), T([0, -98])], WD, 0.1); },
]), anims: () => ({
  idle: { loop: true, frames: [-20, -10, 0, 10, 20, 10, 0, -10].map((s, i) => f(5, { sw: s, t: i })) },
  walk: { loop: true, frames: [-20, -10, 0, 10, 20, 10, 0, -10].map((s, i) => f(5, { sw: s, t: i, step: [1, 1, 0, -1, -1, -1, 0, 1][i] }, { adv: 2 })) },
  swing: { loop: false, frames: [f(8, { sw: -40 }), f(12, { sw: -60, t: 2 }), f(3, { sw: 0, t: 3 }, { hit: [-14, -24, 28, 20] }), f(3, { sw: 50, t: 4 }, { hit: [4, -34, 34, 22] }), f(6, { sw: 66, t: 5 }, { hit: [16, -44, 30, 22] }), f(6, { sw: 30, t: 6 }), f(8, { sw: -10, t: 7 })] },
  hurt: { loop: false, frames: [f(3, { sw: -10, step: 1 }), f(8, { sw: 10 })] },
  death: { loop: false, frames: [f(6, { sw: 40, step: 2 }, { ev: 'burst', pt: [0, -76] }), f(8, { sw: 70, step: 3 }), f(30, { sw: 90, step: 4 }, { ev: 'thud' }), ...[0.3, 0.55, 0.8].map((d) => f(5, { sw: 90, step: 4 }, { o: { dissolve: d } }))] },
}) };

// ---- Saw Cart: a low iron cart with a spinning saw at its prow; it runs at you, and turns at the wall
KINDS.sawcart = { draw: machine(80, 60, 40, 48, [
  (L, T, p) => { const r = p.r || 0; gear(L, T([14, -11 + (p.sq || 0) - (p.nose || 0)]), 9, 14, r * 3, ST, { open: 1, hub: 2 }); },
  (L, T0, p) => { const T = (q) => T0([q[0], q[1] + (q[1] < -5 ? (p.sq || 0) - (p.nose || 0) * Math.max(0, q[0] + 14) / 24 : 0)]); plate(L, [T([-14, -14]), T([8, -14]), T([10, -6]), T([-14, -6])], IR, 0); const s = T([-12, -14]); bar(L, s, add(s, [-2, -8]), 2, IR, 2); for (const x of [-9, 4]) gear(L, T([x, -4]), 3.6, 6, (p.r || 0) * 2, BK.slice(1)); glow(L, T([4, -11]), 1.2, EM); },
]), anims: () => ({
  idle: { loop: true, frames: [0, 1, 2].map((i) => f(4, { r: i * 20 })) },
  walk: { loop: true, frames: [0, 1, 2, 3].map((i) => f(2, { r: i * 30 })) },
  hurt: { loop: false, frames: [f(3, { r: 10 }), f(8, { r: 20 })] },
  death: { loop: false, frames: [f(4, { r: 0 }, { ev: 'burst', pt: [10, -12] }), f(30, { r: 0 }), ...[0.3, 0.55, 0.8].map((d) => f(5, { r: 0 }, { o: { dissolve: d } }))] },
}) };

// ---- Clockwork Owl: brass feathers on a frame, lamp eyes; it flaps (wings drawn at each beat) and drops on you talons first
KINDS.clockowl = { draw: machine(90, 80, 45, 50, [
  (L, T, p) => { const w = p.w ?? 0; for (const far of [1, 0]) { const sh = T([far ? -2 : 1, -16]), tip = T([(far ? -14 : -12) + (p.tuck ? 10 : 0), -16 - w * 14]), mid2 = T([far ? -10 : -8, -16 - w * 6 - 4]); L.poly([sh, mid2, tip, T([-16 + (p.tuck ? 10 : 0), -12 - w * 6])], (x, y) => (((x + y) >> 1) % 3 ? BR[far ? 2 : 4] : BR[far ? 1 : 3])); } },
  (L, T, p) => { orb(L, T([0, -14]), 7, 9, BR, 0); orb(L, T([1, -24]), 6, 5, BR, 0.05); for (const s of [-1.6, 2.6]) { const e = T([1 + s, -25]); L.ellipse(e[0], e[1], 1.6, 1.6, () => EM[5]); } L.poly([T([5, -23]), T([8, -21]), T([5, -20])], () => GD[2]); for (let i = 0; i < 3; i++) { const q = T([-2 + i * 2, -10 + (i % 2) * 2]); L.rect(R(q[0]), R(q[1]), 2, 1, BR[2]); } },
  (L, T, p) => { const d = p.claw || 0; for (const s of [-2, 2]) { const a = T([s, -6]), e = T([s + d * 3, -2 + d * 4]); bar(L, a, e, 1.4, IR, 3); L.rect(R(e[0]) - 1, R(e[1]), 3, 1, IR[4]); } },
]), anims: () => ({
  idle: { loop: true, frames: [0.6, 0.2, -0.6, 0.2].map((w) => f(5, { w })) },
  walk: { loop: true, frames: [0.8, 0.3, -0.7, -0.2].map((w) => f(4, { w })) },
  dive: { loop: false, frames: [f(8, { w: 1, claw: 0 }), f(10, { w: 1.1, claw: 0.2 }), f(40, { w: -0.4, tuck: 1, claw: 1 }, { hit: [-8, -22, 18, 22] }), f(10, { w: 0.6, claw: 0.6 })] },
  hurt: { loop: false, frames: [f(3, { w: -1 }), f(8, { w: 0.5 })] },
  death: { loop: false, frames: [f(4, { w: 1 }, { ev: 'burst', pt: [0, -16] }), f(40, { w: -0.8, tuck: 1 }), ...[0.3, 0.55, 0.8].map((d) => f(5, { w: -0.8, tuck: 1 }, { o: { dissolve: d } }))] },
}) };

// ---- Spark Coil: a Tesla coil that walks. Three jointed iron legs under a riveted drum (a port in it shows the spark
// gap's blue), a stack of porcelain insulators, the coil itself (copper wire wound close on its former between brass
// flanges) and on top the brass toroid it gathers its charge in. The charge crawls down it in arcs (the tell) and goes
// to the floor ahead in one bolt. It walks one leg at a time, the planted feet drawn as far back each frame as the drum
// goes on (adv 2.5). Drawn with the craft (_craft.mjs). Pose: gait (0..3: the walk's frame), charge (0..3 arcs on it),
// s (the arcs' seed), zap (the bolt), dip (+ sunk on its legs, - stretched), dead (0..1: fallen), jolt (hurt)
const arcs = (L, a, b, s, Rm) => { let q = a; const n = 6; for (let i = 1; i <= n; i++) { const t = i / n, nx = lerp(a[0], b[0], t) + (i < n ? (hash(i, s) - 0.5) * 8 : 0), ny = lerp(a[1], b[1], t); L.line(R(q[0]), R(q[1]), R(nx), R(ny), Rm[4]); L.line(R(q[0]) + 1, R(q[1]), R(nx) + 1, R(ny), Rm[3]); q = [nx, ny]; } };
// an arc of current: a jagged run of n kinks from a to b, a white core with a blue glow beside it
function bolt(L, a, b, seed, n = 7, amp = 3.2) {
  const pts = [a]; for (let i = 1; i < n; i++) { const t = i / n, d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]) || 1, nn = [-d[1] / l, d[0] / l], k = (hash(i, seed, 5) - 0.5) * 2 * amp; pts.push([a[0] + d[0] * t + nn[0] * k, a[1] + d[1] * t + nn[1] * k]); } pts.push(b);
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[i], p1 = pts[i + 1]; L.line(R(p0[0]) + 1, R(p0[1]), R(p1[0]) + 1, R(p1[1]), SR[2]); L.line(R(p0[0]), R(p0[1]) + 1, R(p1[0]), R(p1[1]) + 1, SR[3]); }
  for (let i = 0; i + 1 < pts.length; i++) { const p0 = pts[i], p1 = pts[i + 1]; L.line(R(p0[0]), R(p0[1]), R(p1[0]), R(p1[1]), SR[4]); }
}
const CLEG = [{ hip: [3.4, -15.4], foot: [11, 0], far: false }, { hip: [-3.4, -15.4], foot: [-11, 0], far: false }, { hip: [0.4, -16], foot: [3, 0], far: true }];
const CSWING = [2, 0, 1];   // the frame of the walk each leg swings in: the back leg, then the far leg, then the front, then all stand
function coilFrame(p) {
  const Fr = new Frame(100, 110, 50, 94), T = (q) => Fr.P(q), dip = p.dip || 0, dead = p.dead || 0, jolt = p.jolt || 0;
  const top = (q) => T([q[0] + jolt * (q[1] < -30 ? 1 : 0), q[1] + dip + dead * 6]);   // the works ride the legs
  const lean = dead * 34, X = (q) => { if (!dead) return top(q); const c = [0, -16], a = (lean * Math.PI) / 180, dx = q[0] - c[0], dy = q[1] - c[1]; return top([c[0] + dx * Math.cos(a) - dy * Math.sin(a), c[1] + dx * Math.sin(a) + dy * Math.cos(a)]); };   // fallen: the works keel over forward
  const legPts = (i) => {
    const D = CLEG[i], g = p.gait; let foot = [D.foot[0], 0];
    if (g !== undefined && g !== null) { const m = (g - CSWING[i] + 4) % 4; foot = m === 0 ? [D.foot[0], -3.4] : [D.foot[0] + 3.75 - 2.5 * (m - 1), 0]; }
    if (dead) foot = [lerp(foot[0], D.foot[0] * 1.5 + (i === 0 ? 4 : 0), dead), i === 0 ? -dead : 0];   // the legs go out from under it as it falls
    const hip = [D.hip[0] + dead * 3, D.hip[1] + dip + dead * 6], d = Math.hypot(foot[0] - hip[0], foot[1] - hip[1]), l1 = 9.4, l2 = 10.4;
    const k = clamp((l1 * l1 - l2 * l2 + d * d) / (2 * d), -l1, l1), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), u = [(foot[0] - hip[0]) / d, (foot[1] - hip[1]) / d];
    const out = Math.sign(D.foot[0] - 0.1 || 1), n = [u[1] * out * -1, -u[0] * out * -1];
    let kn = [hip[0] + u[0] * k + n[0] * h, hip[1] + u[1] * k + n[1] * h]; if (kn[1] > hip[1]) kn = [hip[0] + u[0] * k - n[0] * h, hip[1] + u[1] * k - n[1] * h];   // the knee stands up and out
    return { hip, kn, foot, far: D.far };
  };
  const leg = (L, i) => {
    const { hip, kn, foot, far } = legPts(i), lo = far ? 0 : 1, hi = far ? 2 : 4;
    const up = shape(L, taper([[...hip, 1.6], [...kn, 1.3]], 2).map(T), false); model(L, up, IR, { depth: 0.6, lo, hi, blur: 0, rim: far ? 0 : 1, amb: 0.3 });
    const dn = shape(L, taper([[...kn, 1.2], [lerp(kn[0], foot[0], 0.5), lerp(kn[1], foot[1], 0.5), 1], [foot[0], foot[1] - 1.6, 0.8]], 2).map(T), false); model(L, dn, IR, { depth: 0.6, lo, hi, blur: 0, rim: far ? 0 : 1, amb: 0.3 });
    const shoe = shape(L, [[foot[0] - 2.6, foot[1]], [foot[0] + 2.6, foot[1]], [foot[0] + 1.8, foot[1] - 2], [foot[0] - 1.8, foot[1] - 2]].map(T), false); model(L, shoe, IR, { depth: 0.5, lo, hi: hi - 1, blur: 0 });
    const kq = T(kn); stamp(L, ['bB', 'bb'], { b: GD[far ? 1 : 2], B: GD[far ? 2 : 4] }, kq, [1, 1]);   // the brass knee pin
  };
  Fr.part((L) => leg(L, 2));
  Fr.part((L) => { leg(L, 1); leg(L, 0); });
  Fr.part((L) => {
    // the drum: riveted iron with a brass band and the spark gap's port
    const dm = shape(L, [[-7, -15], [7, -15], [7.6, -16.4], [7.6, -21.6], [7, -23], [-7, -23], [-7.6, -21.6], [-7.6, -16.4]].map(X), false);
    const rd = model(L, dm, IR, { depth: 0.7, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.3 });
    trace(L, [X([-7.4, -19]), X([7.4, -19])], GD[3], { only: (x, y) => dm.a(x, y) });
    for (const x of [-5, -1, 3, 6.4]) stamp(L, ['h', 'k'], { h: IR[5], k: IR[1] }, X([x, -22]), [0, 0], { only: (x2, y2) => dm.a(x2, y2) });
    const port = X([2.6, -17.6]); stamp(L, ['.bb.', 'bWsb', '.bb.'], { b: IR[1], s: SR[2], W: (p.charge || p.zap) ? SR[4] : SR[3] }, port, [1, 1], { only: (x, y) => dm.a(x, y) });
    // the insulators: three porcelain discs, ribbed; keeled over, three solid bands two pixels thick laid along the
    // stack's own axis (no disc drawn turned, so none breaks into a checker)
    if (dead) {
      const a0 = X([0, -23]), a1 = X([0, -29.6]), ax = [a1[0] - a0[0], a1[1] - a0[1]], al = Math.hypot(ax[0], ax[1]), u = [ax[0] / al, ax[1] / al], PO2 = FG.porcelain;
      for (let y = 0; y < L.h; y++) for (let x = 0; x < L.w; x++) {
        const dx = x + 0.5 - a0[0], dy = y + 0.5 - a0[1], t = dx * u[0] + dy * u[1], sd = -dx * u[1] + dy * u[0]; if (t < 0 || t >= 6.6) continue;
        const b = Math.floor(t / 2.2), w = b & 1 ? 3.2 : 4.2; if (Math.abs(sd) > w) continue;
        L.px(x, y, t - b * 2.2 >= 1.7 ? PO2[1] : sd < -w * 0.35 ? PO2[4] : PO2[3]);
      }
    } else for (let i = 0; i < 3; i++) { const y = -23 - i * 2.2, w = i & 1 ? 3.2 : 4.2; const dk = shape(L, [[-w, y], [w, y], [w, y - 1.8], [-w, y - 1.8]].map(X), false); model(L, dk, FG.porcelain, { depth: 0.6, lo: 1, hi: 4, blur: 0, rim: 1, amb: 0.35 }); }
    // the coil: copper wound close on its former, a turn of wire every row, between brass flanges
    const cl = shape(L, [[-4.6, -29.6], [4.6, -29.6], [4.6, -50], [-4.6, -50]].map(X), false);
    model(L, cl, CU, { depth: 0.9, lo: 1, hi: 5, blur: 0, rim: 1, amb: 0.3, fn: (x, y, st) => (y & 1 ? st - 1 : st) });
    for (const y of [-29.6, -50]) { const fl = shape(L, [[-5.8, y + 1], [5.8, y + 1], [5.8, y - 1], [-5.8, y - 1]].map(X), false); model(L, fl, BR, { depth: 0.6, lo: 2, hi: 5, blur: 0, rim: 1, amb: 0.3 }); }
    // the toroid on its neck: a ring of polished brass seen from a little above, the dark of its hole on top
    const nkm = shape(L, [[-1.2, -51], [1.2, -51], [1.2, -53.6], [-1.2, -53.6]].map(X), false); model(L, nkm, BR, { depth: 0.5, lo: 2, hi: 4, blur: 0 });
    const tor = shape(L, Array.from({ length: 16 }, (_, i) => X([Math.cos(i * Math.PI / 8) * 8.4, -56 + Math.sin(i * Math.PI / 8) * 3.6])), true);
    model(L, tor, BR, { depth: 1, lo: 1, hi: 5, blur: 1, rim: 1, amb: 0.3 });
    const hole = shape(L, Array.from({ length: 12 }, (_, i) => X([Math.cos(i * Math.PI / 6) * 3.2, -56.8 + Math.sin(i * Math.PI / 6) * 1.1])), true);
    for (let y = 0; y < hole.h; y++) for (let x = 0; x < hole.w; x++) if (hole.a(x, y)) L.px(x, y, BR[hole.a(x, y - 1) ? 1 : 0]);
    stamp(L, ['hh'], { h: BR[6] }, X([4.6, -58]), [0, 0], { only: (x, y) => tor.a(x, y) && !hole.a(x, y) });
    despeckle(L, { keep: (c) => c === GD[3] || c === IR[5] || c === SR[4] || c === SR[3] || c === BR[6] });
  }, { sep: VOID });
  // the charge: arcs crawling down the coil from the toroid's rim; the bolt to the floor ahead
  Fr.part((L) => {
    const c = p.charge || 0, s = p.s || 0;
    for (let i = 0; i < c; i++) { const a = X([(i & 1 ? -1 : 1) * (6 + i), -56 + (i & 1 ? 1 : 2)]), b = X([(i & 1 ? -1 : 1) * 4.6, -50 + i * 6.4]); bolt(L, a, b, i * 13 + s * 7, 4, 1.6); }
    if (!c && !p.zap && !dead) { const a = X([7.4, -57.4]), b = X([10 + (s % 2) * 2, -61 + (s % 3)]); bolt(L, a, b, s * 5 + 3, 3, 1); }
    if (p.zap) { bolt(L, X([7.6, -56]), T([28, 0]), s * 11 + 1, 9, 3.4); bolt(L, X([5, -54.6]), X([12, -46]), s * 17 + 5, 3, 1.4); }
  });
  Fr.finish(); return Fr;
}
KINDS.coil = { draw: (p, o = {}) => { const Fr = coilFrame(p); if (o.dissolve) dissolve(Fr.img, o.dissolve, 6); return Fr; }, anims: () => ({
  idle: { loop: true, frames: [0, 1, 2].map((i) => f(8, { charge: i === 1 ? 1 : 0, s: i })) },
  walk: { loop: true, frames: [0, 1, 2, 3].map((i) => f(7, { gait: i, s: i }, { adv: 2.5 })) },
  // the charge gathers and crawls down the coil, an arc a beat (the tell, held), then goes to the floor ahead in a bolt
  zap: { loop: false, frames: [f(6, { charge: 1, s: 1 }), f(6, { charge: 2, s: 2 }), f(6, { charge: 3, s: 3, dip: 1 }), f(6, { charge: 3, s: 4, dip: 1.4 }), f(4, { zap: 1, s: 5, dip: -0.6 }, { ev: 'zap', pt: [28, 0] }), f(4, { zap: 1, s: 6 }), f(16, { charge: 0, dip: 0.6 })] },
  hurt: { loop: false, frames: [f(3, { charge: 1, s: 9, jolt: -2 }), f(8, { jolt: 1 })] },
  death: { loop: false, frames: [f(4, { zap: 1, s: 7, jolt: -2 }, { ev: 'burst', pt: [0, -50] }), f(6, { charge: 3, s: 8, dip: 3, dead: 0.45 }), f(30, { dead: 1 }), ...[0.3, 0.55, 0.8].map((d) => f(5, { dead: 1 }, { o: { dissolve: d } }))] },
}) };

// ------------------------------------------------------------------------------------------------ the air
// Every walker of the works jumps and lands. The golems and the tin soldier on their rigs (tools/art/foes/_garrison.mjs
// airOf: a golem barely leaves the floor and lands like a dropped anvil); the machines on their own parts: the spider
// bunches its legs and flings them wide, the stove sinks on its legs and its door bangs open as it lands, the bell
// squats on its tripod, the mortar's crab legs fold and kick, the stilt-walker lets its body down and its pendulum
// swings over, the cart's springs give and its saw lifts, the coil sinks on its tripod. The turret and the owl have none.
const GAIR = { tuck: 0.4, sq: 0.75, an: [[-20, 10], [30, -6], [40, -4], [10, 8], [3, 2]], af: [[-24, 10], [36, -6], [46, -4], [10, 8], [3, 2]] };
for (const id of ['claygolem', 'brassgolem', 'irongolem', 'anvilhead']) KINDS[id] = withAir(KINDS[id], GAIR);
KINDS.clocksoldier = withAir(KINDS.clocksoldier, { tuck: 0.7, sq: 0.8, each: (i) => ({ key: [1, 3, 5, 6, 7][i] }) });
const MAIR = {
  gearspider: [[{ h: 6, spread: 3, g: 0 }, { h: 14, spread: -4, g: 40, run: 1 }, { h: 12, spread: 4, g: 60, run: 1 }], [{ h: 6, spread: 4, g: 80 }, { h: 10 }]],
  furnace: [[{ bob: -3, arm: 10 }, { bob: 2, arm: 130, smoke: 1 }, { bob: 1, arm: 80, step: 1 }], [{ bob: -4, door: 1, arm: 20 }, { bob: -1, arm: 40, smoke: 1 }]],
  bellauto: [[{ h: 7, splay: 3 }, { h: 22, splay: -2, sw: -1 }, { h: 18, splay: 1, sw: 1, clap: 1 }], [{ h: 7, splay: 3, clap: 1.4 }, { h: 11, splay: 1, clap: -0.6 }]],
  bombard: [[{ h: 5, tilt: 30, step: 0 }, { h: 13, tilt: 20, step: 1 }, { h: 12, tilt: 36, step: -1 }], [{ h: 4, tilt: 44 }, { h: 9, tilt: 36 }]],
  pendulum: [[{ dip: 10, sw: -20, t: 1 }, { dip: -2, sw: 30, t: 2, step: 1 }, { dip: 0, sw: -24, t: 3, step: -1 }], [{ dip: 12, sw: 40, t: 4 }, { dip: 3, sw: -14, t: 5 }]],
  sawcart: [[{ sq: 2, r: 0 }, { sq: -2, nose: 4, r: 30 }, { sq: -1, nose: -2, r: 60 }], [{ sq: 3, r: 90 }, { sq: 1, r: 100 }]],
  coil: [[{ dip: 5, charge: 1, s: 1 }, { dip: -3, charge: 1, s: 3 }, { dip: -1, gait: 2, s: 4 }], [{ dip: 6, charge: 2, s: 5 }, { dip: 2, s: 6 }]],
};
for (const [id, [j, l]] of Object.entries(MAIR)) { const an = KINDS[id].anims; KINDS[id] = { ...KINDS[id], anims: () => ({ ...an(), jump: { loop: false, frames: j.map((p, i) => f([6, 8, 8][i], p)) }, land: { loop: false, frames: l.map((p, i) => f([4, 6][i], p)) } }) }; }

// ------------------------------------------------------------------------------------------------ the missiles
const fist = angles(2, (L, c, u) => { const b = add(c, u, -6); for (let i = 0; i < 3; i++) L.rect(R(b[0] - u[0] * (4 + i * 3)) - 1, R(b[1]) - 1 + (i & 1), 3, 2, FL[5 - i]); L.ellipse(c[0], c[1], 6, 5, (x, y, a, b2) => tone(IR, 0.55 + a * 0.2 * u[0] - b2 * 0.4)); for (let i = -1; i <= 1; i++) L.rect(R(c[0] + u[0] * 4), R(c[1]) + i * 2 - 1, 2, 1, IR[1]); }, 36);
const coal = frames(4, (L, c, i) => { orb(L, c, 3, 3, BK.slice(1), 0); const q = add(c, [[1, -1], [-1, 0], [0, 1], [1, 1]][i], 1); L.rect(R(q[0]), R(q[1]), 2, 2, EM[5]); }, 14);
const ball2 = frames(1, (L, c) => { orb(L, c, 4.4, 4.4, BK.slice(1), 0.05); L.rect(R(c[0]) + 1, R(c[1]) - 3, 2, 1, BK[5]); }, 14);
const bullet = frames(1, (L, c) => { L.rect(c[0] - 3, c[1] - 1, 6, 2, IR[4]); L.rect(c[0] + 1, c[1] - 1, 2, 2, GD[5]); }, 10, { outline: false });
const boltShot = angles(16, (L, c, u) => { const n = perp(u), a = add(c, u, -6), b = add(c, u, 6); ribbon(L, [a, b], [1.4, 1.4], () => WD[4], { flat: true }); L.line(b[0], b[1], b[0] + u[0] * 2, b[1] + u[1] * 2, ST[5]); }, 24);
const steam = frames(5, (L, c, i) => { for (let j = 0; j < 7; j++) { const a = (j / 7) * 6.28 + i * 0.4, r = 6 + i * 4, q = add(c, [Math.cos(a) * r, Math.sin(a) * r * 0.6 - i * 2]); L.ellipse(q[0], q[1], 4 - i * 0.4, 3 - i * 0.3, (x, y, aa, b) => FG.ash[i > 2 ? 3 : 4 + (b < 0 ? 1 : 0)] ?? FG.ash[4]); } }, 70);
const wave = frames(4, (L, c, i) => { for (let j = 0; j < 2; j++) { const r = 8 + j * 5; for (let a = -70; a <= 70; a += 5) { const t = rad(a), x = c[0] - 6 + Math.cos(t) * r * 0.5, y = c[1] - 10 + Math.sin(t) * r * 1.3; L.rect(R(x) + i, R(y), 2, 2, j ? BZ[5] : BZ[6]); } } }, 50);
const spark = frames(4, (L, c, i) => { for (let j = 0; j < 3; j++) { const x = c[0] - 6 + j * 5, h = [8, 12, 6, 10][(i + j) % 4]; arcs(L, [x, c[1]], [x + 2, c[1] - h], i * 3 + j, SR); } }, 32, { oy: 30 });

// the kinds drawn with the craft (_craft.mjs) keep their tones and clusters as painted: the finishing pass only cleans
// specks (tools/art/foes/_polish.mjs), and the relief engrave (_relief.mjs) leaves them alone
export const CRAFTED = ['coil'];
export function bake() {
  const r = keepTones(bakeFamily('cn', KINDS, new Atlas(1024), { shots: { fist, coal, ball: ball2, bullet, bolt: boltShot, steam, wave, spark } }));
  for (const id of CRAFTED) Object.assign(r.meta.kinds[id], { _polish: { lift: 0, glint: false, spread: false }, _relief: false });
  return r;
}
if (process.argv[1] && process.argv[1].endsWith('constructs.mjs')) {
  const { preview, atlas } = bake(), out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_garrison/', only = process.argv[2];
  if (process.argv[3] === 'z') zoom(preview, JSON.parse(process.argv[4]), `${out}zoom.png`, +(process.argv[5] || 5)); else contact(preview.filter((p) => !only || only === 'all' || p.kind === only || p.kind.startsWith('~')), `${out}sheet_constructs${only ? '_' + only : ''}.png`, { scale: +(process.argv[3] || 3) });
  const b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
}
