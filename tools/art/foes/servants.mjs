// The Household (atlas foe_servants): those who still keep the castle. Some are people who never stopped serving; most
// are what the castle made to serve it: dolls, puppets, clockwork, a dress form. One rig (tools/art/foes/_garrison.mjs),
// the cloth harness and the anim grammar of tools/art/foes/_folk.mjs; the hand and the box are drawn on their own.
import { FG, ENV, HERO, clamp, lerp, hash, Frame, ribbon, dir, add, sub, len, VOID, R, unit, perp, mid, tone, round, flat, seg, dot, ball, haft, f, walk, figure, inE, inPoly, bakeFamily, angles, frames, contact, zoom, dissolve, solve, withAir, keepTones } from './_garrison.mjs';
import { person, head, STANDF, idleOf, hurtOf, fallOf, drawWith, cyc, syc, sc, cloth } from './_folk.mjs';
import { Atlas } from '../px.mjs';

const GD = ENV.gold, WD = ENV.wood, LN = FG.linen, PO = FG.porcelain, BI = FG.birch, SK = HERO.skin, ST = FG.steel, BR = FG.brass;

// ------------------------------------------------------------------------------------------------ what they carry
const plateAt = (L, c, tilt = 0) => L.ellipse(c[0], c[1], 5, 1.8 + Math.abs(tilt), (x, y, a, b) => (a * a + b * b > 0.6 ? FG.oath[b < 0 ? 2 : 1] : b < -0.2 ? PO[5] : PO[4]));
const W = {
  plate(F, h, u, n, p) { F.part((L) => plateAt(L, add(h, [2, -1.5]), p.tilt || 0)); },
  broom(F, h, u, n) { F.part((L) => { haft(L, h, u, 14, 16, 2, WD, { i: 4 }); const b = add(h, u, 16); ribbon(L, [b, add(b, u, 9)], [3, 7], (s, uu) => (uu > 7.5 && hash(R(s * 4), 3) > 0.5 ? 0 : FG.mustard[s > 0.3 ? 4 : s < -0.4 ? 1 : 3 - ((R(s * 6) & 1))]), { flat: true }); L.line(R(b[0]), R(b[1]), R(b[0] + n[0] * 2), R(b[1] + n[1] * 2), FG.wine[2]); }); },
  knife(F, h, u, n) { F.part((L) => { haft(L, h, u, 2, 1, 1.6, WD, { i: 2 }); ribbon(L, [add(h, u, 1.5), add(h, u, 8)], [1.8, 0.5], (s) => ST[s > 0 ? 5 : 3], { flat: true }); }); },
  razor(F, h, u, n) { F.part((L) => { haft(L, h, u, 3, 1, 1.8, PO, { i: 3 }); ribbon(L, [add(h, u, 1), add(add(h, u, 8), n, 0.8)], [2.2, 1.6], (s) => ST[s > 0 ? 6 : 4], { flat: true }); }); },
  shears(F, h, u, n, p) {
    const o = p.open ?? 0.3; F.part((L) => { for (const s of [1, -1]) { const v = dir(Math.atan2(u[1], u[0]) * 57.3 + 90 + s * o * 30), b = add(h, v, 18); ribbon(L, [add(h, v, 2), b], [2.4, 0.6], (ss) => ST[ss * s > 0 ? 5 : 3], { flat: true }); const r = add(h, v, -3); L.ellipse(r[0] - s * n[0] * 1.5, r[1] - s * n[1] * 1.5, 1.8, 1.8, () => ENV.iron[2]); } dot(L, h, GD[4]); });
  },
  trumpet(F, h, u, n, p) {
    F.part((L) => { const a = add(h, u, -4), b = add(h, u, 20); ribbon(L, [a, b], [1.6, 1.6], (s) => GD[s > 0 ? 4 : 2], { flat: true }); ribbon(L, [add(b, u, -1), add(b, u, 4)], [2, 6], (s, uu) => GD[uu > 3.5 ? 5 : s > 0 ? 4 : 2], { flat: true });
      const q = add(h, u, 6), fl = p.flag || 0; ribbon(L, [q, add(add(q, [0, 1]), [0, 9])].map((v, i) => add(v, [i * fl, 0])), [7, 7], (s, uu) => (uu > 8 && hash(R(s * 5), 2) > 0.5 ? 0 : uu < 1.2 ? GD[3] : FG.wine[s > 0.2 ? 3 : 2]), { flat: true }); });
  },
  snuffer(F, h, u, n) { F.part((L) => { haft(L, h, u, 10, 26, 1.6, GD, { i: 3 }); const b = add(h, u, 26); ribbon(L, [add(b, u, -1), add(b, u, 5)], [1.5, 5], (s, uu) => GD[uu > 4.4 ? 5 : s > 0 ? 4 : 2], { flat: true }); }); },
  candelabrum(F, h, u, n, p) {
    F.part((L) => { const t = add(h, u, 10); haft(L, h, u, 3, 10, 1.8, GD, { i: 3 });
      for (const s of [-1, 0, 1]) { const c = add(add(t, n, s * 4), u, s ? -1 : 1.5); if (s) L.line(R(t[0]), R(t[1]), R(c[0]), R(c[1]), GD[3]); const w = add(c, [0, -3.5]); L.rect(R(w[0]) - 1, R(w[1]), 2, 3, ENV.wax[2]); if (!p.out) { const fl = add(w, [0, -2.5]); L.rect(R(fl[0]) - 1, R(fl[1]) - 1, 2, 3, ENV.flame[3]); L.rect(R(fl[0]) - 1, R(fl[1]) + 1, 2, 1, ENV.flame[5]); } } });
  },
  hatpin(F, h, u, n) { F.part((L) => { ribbon(L, [add(h, u, -1), add(h, u, 14)], [1, 0.6], () => ST[5], { flat: true }); const k = add(h, u, -2); L.rect(R(k[0]) - 1, R(k[1]) - 1, 3, 3, FG.rose[4]); }); },
  pins(F, h, u, n) { F.part((L) => { for (const s of [-1.6, 0, 1.6]) { const a = add(h, n, s); ribbon(L, [a, add(a, u, 7)], [0.8, 0.8], () => ST[5], { flat: true }); } }); },
};
const REACH = { plate: 4, broom: 25, knife: 8, razor: 8, shears: 18, trumpet: 22, snuffer: 30, candelabrum: 12, hatpin: 14 };

// ------------------------------------------------------------------------------------------------ the kinds
const KINDS = {};
const def = (id, cfg, anims, more = {}) => { const look = person({ weapons: W, reach: REACH, ...cfg }); KINDS[id] = { look, anims: () => anims(look), draw: (p, o) => drawWith(look, p, o), ...more }; };
const B0 = STANDF;

// ---- Butler: tails, a white waistcoat, white gloves; a stack of the good plates, thrown flat and spinning
def('butler', { k: 1.06, coat: FG.tails, shirt: LN, vest: LN.slice(1), buttons: 1, tails: FG.tails, skin: SK, glove: LN, legs: FG.tails, foot: ['shoe', FG.black.slice(1, 5), FG.black.slice(0, 4)],
  head: head({ skin: SK, hair: FG.steel.slice(1), cut: 'crop', mouth: SK[1], k: 1 }), wN: 'plate', reach: REACH }, () => {
  const base = sc({ ...B0, lean: 0, curl: -1, an: [40, 70], af: [-4, 20], w: 90, hn: 'open' }, 1.06);
  const wk = walk(base, { n: 8, stride: 18, lift: 3, bob: 0.6, dur: 7, fx: (ph) => ({ af: [-4 + cyc(ph) * 10, 20], sway: syc(ph) }) });
  const thr = { loop: false, frames: [
    f(6, { ...base, an: [10, 120], w: 90, lean: -2, curl: -3, hip: [-1, 27.5] }),
    f(12, { ...base, an: [-40, 120], w: 90, lean: -6, curl: -6, af: [30, 40], ff: [-6, 0, 20], hip: [-2, 27], ht: -6, sway: 2 }),
    f(3, { ...base, an: [70, 10], w: 90, lean: 6, curl: 4, af: [-30, 20], fn: [7, 0, 0], ff: [-5, 0, 24], sway: -2 }, { sm: 4 }),
    f(5, { ...base, an: [92, 0], wn: null, lean: 10, curl: 6, af: [-40, 20], fn: [7, 0, 0], ff: [-5, 0, 24], sway: -3 }, { ev: 'plate', pt: 'hand' }),
    f(14, { ...base, an: [60, 20], wn: null, lean: 4, fn: [6, 0, 0], ff: [-5, 0, 0], sway: -1 }),
    f(8, { ...base, an: [30, 60], af: [-4, 20] }),
  ] };
  return { idle: idleOf(base), walk: wk, throw: thr, hurt: hurtOf(base, { a: { wn: null } }), death: fallOf({ ...base, wn: null }, { ev1: 'drop' }) };
});

// ---- Maid: black frock, white apron and cap; a broom swung low along the floor, or brought down overhand
def('maid', { coat: FG.frock, apron: LN, apronFrom: 9, collar: LN, sleeve: FG.frock, skin: SK, legs: FG.frock, dress: { R: FG.frock, w0: 9, folds: 3, base: 2 },
  chest: null, mid0: (F, c) => F.part((L) => { const top = c.g.at(1.5, 0.5); const pts = [add(top, c.g.f1, -1), add(top, c.g.f1, 4.6), [top[0] + 6.6, -3], [top[0] + 0.6, -3]].map(c.T); L.poly(pts, (x, y) => LN[x <= pts[0][0] + 1 ? 2 : 3]); }),
  head: head({ skin: SK, hair: FG.hide, cut: 'bun', over: (x, y) => (inE(x, y, 0.4, -11, 4.2, 1.6) ? LN[y < -11.4 ? 4 : 3] : 0) }), wN: 'broom', foot: ['shoe', FG.black.slice(1, 5)] }, () => {
  const base = { ...B0, an: [30, 40], w: 160, both: 9, af: [30, 30], lean: 3 };
  const wk = walk(base, { n: 8, stride: 16, lift: 2, bob: 0.6, dur: 6, fx: (ph) => ({ sway: syc(ph) * 2, w: 160 + cyc(ph) * 6 }) });
  const sweep = { loop: false, frames: [
    f(6, { ...base, w: 210, an: [-10, 50], lean: -2, sway: 2 }),
    f(12, { ...base, w: 250, an: [-40, 60], lean: -6, curl: -4, hip: [-2, 26], ff: [-6, 0, 20], sway: 3, ht: -4 }),
    f(3, { ...base, w: 60, an: [50, 30], lean: 14, curl: 8, hip: [2, 24], fn: [8, 0, 0], ff: [-6, 0, 24], sway: -2 }, { sm: 6, hit: true }),
    f(4, { ...base, w: 40, an: [70, 20], lean: 18, curl: 10, hip: [3, 23], fn: [9, 0, 0], ff: [-6, 0, 24], sway: -3 }, { hit: true, ev: 'dust', pt: 'tip' }),
    f(12, { ...base, w: 60, an: [50, 30], lean: 12, curl: 6, hip: [2, 24.5], fn: [8, 0, 0], ff: [-6, 0, 10], sway: -1 }),
    f(8, base),
  ] };
  const swat = { loop: false, frames: [
    f(6, { ...base, w: 180, an: [140, 20], lean: -4, sway: 1 }),
    f(12, { ...base, w: 200, an: [170, 10], lean: -8, curl: -6, hip: [-1, 27], ht: -10, sway: 2 }),
    f(3, { ...base, w: 110, an: [100, 10], lean: 8, curl: 6, fn: [6, 0, 0], ff: [-5, 0, 20], sway: -2 }, { sm: 6, hit: true }),
    f(4, { ...base, w: 70, an: [70, 20], lean: 14, curl: 8, hip: [1, 25], fn: [7, 0, 0], ff: [-5, 0, 22], sway: -2 }, { hit: true }),
    f(12, { ...base, w: 80, an: [60, 20], lean: 8, sway: -1 }),
    f(8, base),
  ] };
  return { idle: idleOf(base), walk: wk, sweep, swat, hurt: hurtOf(base), death: fallOf(base, { ev1: 'drop' }) };
});

// ---- Jester: motley and a three-pointed cap with bells; juggles knives and throws them in a fan
const MO = FG.motley, MU = FG.mustard;
def('jester', { coat: MO, sleeve: MU, legs: MU, shins: MO, skin: SK, collar: MU, torso: (t, s, v) => (((s + 1) * 2 + t * 0.25) | 0) % 2 ? tone(MO, v * 0.9 + 0.1) : tone(MU, v * 0.8 + 0.1),
  foot: ['slipper', MO.slice(0, 4)], head: head({ skin: SK, eye: 'dot', mouth: FG.wine[2], over: (x, y, S) => {
    if (y < -9.2 && inE(x, y, 0.6, -8, 5.4, 4)) return S(x > 0.6 ? MU : MO, x, y, 0.6, -10, 5, 3, 0.05);
    const pts = [[[-1, -11], [-5.6, -15.6], [-9.4, -12.8], [-5, -10.4]], [[1.6, -11.4], [3.4, -17.4], [6.6, -16.8], [3.6, -10.8]]];
    if (inPoly(x, y, pts[0])) return S(MU, x, y, -5, -13, 4, 3, 0); if (inPoly(x, y, pts[1])) return S(MO, x, y, 4, -14, 3, 4, 0);
    if (inE(x, y, -9.6, -12.6, 1.3, 1.3) || inE(x, y, 6.9, -17, 1.3, 1.3)) return GD[y < -13.2 && y > -14 ? 5 : 4];
    return 0; } }), wN: 'knife', wF: 'knife' }, () => {
  const base = { ...B0, an: [40, 60], af: [30, 70], w: 150, wf: 150, lean: 4 };
  const jug = (i) => ({ fx: [(L, T, g) => { for (let j = 0; j < 3; j++) { const a = ((i * 2 + j * 8) / 12) * 6.2832, c = T(add(g.neck, [5 + Math.cos(a) * 6, -12 - Math.abs(Math.sin(a)) * 12])), u = dir(a * 57.3 * 2); ribbon(L, [c, add(c, u, 5)], [1.4, 0.4], (s) => ST[s > 0 ? 5 : 3], { flat: true }); L.rect(R(c[0] - u[0] * 2) - 1, R(c[1] - u[1] * 2), 2, 1, WD[2]); } }] });
  const idle = { loop: true, frames: [0, 1, 2, 3, 4, 5].map((i) => f(6, { ...base, wn: null, wfn: null, an: [60 + (i % 2) * 20, 70], af: [50 + ((i + 1) % 2) * 20, 70], hip: [0, 26.5 - (i % 3) * 0.4], ...jug(i) })) };
  const wk = walk({ ...base, lean: 8 }, { n: 6, stride: 22, lift: 6, bob: 1.6, dur: 5, fx: (ph) => ({ an: [40 + cyc(ph) * 20, 60], af: [30 - cyc(ph) * 20, 60], sway: syc(ph) * 3 }) });
  const fan = { loop: false, frames: [
    f(6, { ...base, an: [-20, 90], w: 200, af: [-30, 80], wf: 200, lean: -4, ht: -6, sway: 2 }),
    f(12, { ...base, an: [-60, 100], w: 220, af: [-60, 90], wf: 220, lean: -8, curl: -6, hip: [-2, 26], ff: [-6, 0, 20], ht: -10, sway: 3 }),
    f(3, { ...base, an: [100, 10], w: 100, af: [80, 10], wf: 90, lean: 10, curl: 6, fn: [7, 0, 0], ff: [-6, 0, 24], sway: -2 }, { sm: 4 }),
    f(5, { ...base, an: [110, 0], wn: null, af: [90, 0], wfn: null, lean: 12, curl: 6, fn: [7, 0, 0], ff: [-6, 0, 24], sway: -3, hn: 'open', hf: 'open' }, { ev: 'fan', pt: 'hand' }),
    f(14, { ...base, an: [60, 30], wn: null, af: [40, 30], wfn: null, lean: 6, sway: -1, hn: 'open', hf: 'open' }),
    f(6, { ...base, an: [40, 60], af: [30, 70] }),
  ] };
  const flip = { loop: false, frames: [   // a back-handspring out of reach
    f(4, { ...base, hip: [0, 22], lean: 12, curl: 10, an: [-30, 20], af: [-30, 20], fn: [5, 0, 0], ff: [-3, 0, 0] }),
    f(4, { ...base, hip: [-2, 32], lean: -40, curl: -20, an: [170, 0], af: [170, 0], fn: [2, 6, 0], ff: [-1, 8, 0], air: 1 }),
    f(4, { ...base, hip: [-4, 36], lean: -140, curl: -10, an: [160, 0], af: [160, 0], fn: [10, 30, 0], ff: [6, 32, 0], air: 1 }),
    f(4, { ...base, hip: [-2, 30], lean: -230, curl: 0, an: [100, 0], af: [100, 0], fn: [6, 40, 0], ff: [10, 38, 0], air: 1 }),
    f(5, { ...base, hip: [0, 22], lean: 10, curl: 8, an: [60, 20], af: [40, 20], fn: [5, 0, 0], ff: [-4, 0, 0] }, { ev: 'land' }),
    f(6, base),
  ] };
  return { idle, walk: wk, fan, flip, hurt: hurtOf(base, { a: { wn: null, wfn: null } }), death: fallOf({ ...base, wn: null, wfn: null }, { ev1: 'jingle' }) };
});

// ---- Valet: shirtsleeves and a striped waistcoat, slicked hair, a cut-throat razor; quick, and quicker to close in
def('valet', { coat: LN, sleeve: LN, vest: FG.vest, buttons: 1, skin: SK, legs: FG.tails, foot: ['shoe', FG.black.slice(1, 5)],
  head: head({ skin: SK, hair: FG.black.slice(1), cut: 'crop', mouth: SK[1] }), wN: 'razor', hand: 'open' }, () => {
  const base = { ...B0, lean: 8, curl: 4, an: [40, 50], af: [20, 60], w: 110, hip: [0, 25.5] };
  const wk = walk(base, { n: 6, stride: 24, lift: 4, bob: 1, dur: 4, fx: (ph) => ({ an: [40 - cyc(ph) * 20, 50], af: [20 + cyc(ph) * 20, 60], sway: syc(ph) * 2 }) });
  const slash = { loop: false, frames: [
    f(5, { ...base, an: [130, 30], w: 200, lean: 2, curl: 0, af: [40, 60], ht: -4 }),
    f(8, { ...base, an: [160, 20], w: 220, lean: -2, curl: -2, hip: [-1, 25], ff: [-5, 0, 20], ht: -6, sway: 2 }),
    f(2, { ...base, an: [80, 0], w: 100, lean: 14, curl: 8, fn: [8, 0, 0], ff: [-5, 0, 22], sway: -2 }, { sm: 4, hit: true, adv: 6 }),
    f(5, { ...base, an: [40, 10], w: 60, lean: 16, curl: 8, fn: [8, 0, 0], ff: [-5, 0, 22], sway: -2 }, { hit: true }),
    f(3, { ...base, an: [-20, 80], w: 160, lean: 12, curl: 6, fn: [8, 0, 0], ff: [-5, 0, 10] }),
    f(2, { ...base, an: [110, 20], w: 100, lean: 16, curl: 8, fn: [10, 0, 0], ff: [-4, 0, 22], sway: -2 }, { sm: 4, hit: true, adv: 4 }),
    f(10, { ...base, an: [90, 30], w: 120, lean: 12, fn: [9, 0, 0], ff: [-4, 0, 10] }),
    f(6, base),
  ] };
  return { idle: idleOf(base, { d: 10 }), walk: wk, slash, hurt: hurtOf(base), death: fallOf({ ...base, wn: null }, { ev1: 'drop' }) };
});

// ---- Clockwork Footman: powdered wig, teal livery, a brass key turning in his back; a candle-snuffer on a long pole.
// He runs down now and then, and must stand and be wound by nothing at all.
const TE = FG.teal;
def('footman', { k: 1.04, coat: TE, cuff: GD, collar: LN, shirt: LN, shirtTo: 5, buttons: 1, skin: PO, glove: LN, legs: LN.slice(1), shins: LN, foot: ['shoe', FG.black.slice(1, 5)],
  head: head({ skin: PO, hair: LN, cut: 'wig', cheek: FG.rose[3], eye: 'dot', mouth: FG.rose[2] }), wN: 'snuffer',
  back: (F, c) => F.part((L) => { const q = c.T(c.g.at(c.B.T * 0.6, -5.6)), a = (c.p.key || 0) * 0.785; ribbon(L, [q, add(q, [-3, 0])], [1.6, 1.6], () => BR[3], { flat: true }); for (const s of [-1, 1]) { const b = add(q, [-4, 0]); L.ellipse(b[0], b[1] + s * 2.2 * Math.cos(a), 1.6, 1.4 + Math.abs(Math.sin(a)) * 0.6, () => BR[s < 0 ? 5 : 3]); } }) }, () => {
  const base = sc({ ...B0, lean: 0, curl: 0, an: [40, 50], w: 175, af: [-4, 16], hn: 'fist' }, 1.04);
  const wk = walk(base, { n: 8, stride: 20, lift: 5, bob: 0.2, dur: [4, 9, 4, 9, 4, 9, 4, 9], fx: (ph, i) => ({ key: i, af: [-4 + cyc(ph) * 14, 10], ht: (i & 1) * 2 }) });
  const thrust = { loop: false, frames: [
    f(6, { ...base, an: [10, 90], w: 90, lean: -2, key: 1 }),
    f(12, { ...base, an: [-20, 100], w: 90, lean: -6, curl: -2, hip: [-2, 26.5], ff: [-6, 0, 20], key: 2 }),
    f(2, { ...base, an: [60, 30], w: 90, lean: 8, fn: [8, 0, 0], ff: [-5, 0, 24], key: 3 }, { sm: 3, hit: true, adv: 4 }),
    f(8, { ...base, an: [80, 10], w: 90, lean: 10, fn: [8, 0, 0], ff: [-5, 0, 24], key: 3 }, { hit: true }),
    f(10, { ...base, an: [40, 50], w: 120, lean: 4, fn: [7, 0, 0], ff: [-5, 0, 10], key: 4 }),
    f(8, base),
  ] };
  const wind = { loop: false, frames: [   // run down: he sags at the waist, the key turns slower and stops, and he jerks back up
    f(8, { ...base, lean: 10, curl: 10, ht: 14, an: [10, 10], w: 170, key: 1 }),
    f(10, { ...base, hip: [0, 26], lean: 22, curl: 18, ht: 24, an: [0, 4], w: 168, af: [0, 4], key: 2 }),
    f(40, { ...base, hip: [0, 25.6], lean: 26, curl: 20, ht: 30, an: [-2, 2], w: 166, af: [-2, 2], key: 2 }),
    f(3, { ...base, lean: -4, curl: -4, ht: -10, key: 4 }, { ev: 'tick' }),
    f(8, { ...base, key: 6 }),
  ] };
  return { idle: idleOf(base, { a: { key: 2 }, b: { key: 4 }, c: { key: 6 } }), walk: wk, thrust, wind, hurt: hurtOf(base), death: fallOf({ ...base, wn: null }, { ev1: 'spring', ev2: 'clank' }) };
});

// ---- Herald: a tabard and a feathered cap; a long trumpet with the castle's banner. A blast that throws you back.
def('herald', { coat: FG.wine, sleeve: GD.slice(1), legs: FG.wine, shins: FG.black, skin: SK, glove: HERO.glove, torso: (t, s, v) => (Math.abs(s - 0.25) < 0.12 && t > 3 && t < 11 ? GD[4] : tone(FG.wine, v * 0.9 + 0.1)), belt: HERO.leather,
  head: head({ skin: SK, hair: FG.hide, cut: 'crop', over: (x, y, S) => { if (inE(x, y, -0.4, -10.6, 5.8, 2.2) && y < -9.6) return S(FG.nightblue, x, y, 0, -11, 5, 2, 0.05); if (inPoly(x, y, [[-3, -11], [-10, -15], [-9, -13.6], [-3.4, -10]])) return FG.plume[(x + 12) > 4 ? 4 : 3]; return 0; } }),
  wN: 'trumpet', foot: ['boot', HERO.leather] }, () => {
  const base = { ...B0, an: [20, 70], af: [10, 80], w: 160, lean: 1 };
  const wk = walk(base, { n: 8, stride: 18, lift: 4, bob: 0.8, dur: 6, fx: (ph) => ({ af: [-4 + cyc(ph) * 14, 20], flag: syc(ph) * 1.5 }) });
  const blast = { loop: false, frames: [
    f(8, { ...base, an: [60, 60], w: 110, lean: -4, curl: -4, flag: 0 }),
    f(16, { ...base, an: [80, 70], w: 96, lean: -12, curl: -8, hip: [-1, 26.6], ht: -10, ff: [-6, 0, 16], flag: -1 }),
    f(4, { ...base, an: [84, 74], w: 92, lean: 6, curl: 4, fn: [7, 0, 0], ff: [-6, 0, 20], ht: -4, flag: 3 }, { ev: 'blast', pt: 'tip' }),
    f(14, { ...base, an: [84, 74], w: 92, lean: 8, curl: 4, fn: [7, 0, 0], ff: [-6, 0, 20], ht: -4, flag: 4 }),
    f(14, { ...base, an: [84, 74], w: 92, lean: 6, curl: 4, fn: [7, 0, 0], ff: [-6, 0, 20], ht: -4, flag: 3 }),
    f(10, { ...base, an: [40, 70], w: 140, flag: 1 }),
  ] };
  return { idle: idleOf(base, { a: { flag: 1 }, b: { flag: 2 }, c: { flag: 1 } }), walk: wk, blast, hurt: hurtOf(base), death: fallOf({ ...base, wn: null }, { ev1: 'drop' }) };
});

// ---- Seamstress: a high-necked frock, spectacles, a pincushion at the wrist; tailor's shears as long as her arm
def('seamstress', { coat: FG.frock, collar: LN, apron: FG.apron, apronFrom: 8, skin: SK, legs: FG.frock, dress: { R: FG.apron, w0: 9, folds: 5, base: 2 },
  head: head({ skin: SK, hair: FG.steel.slice(1), cut: 'bun', over: (x, y) => (Math.abs(y + 6.4) < 0.6 && x > 3 && x < 6 ? (x > 4.8 ? LN[4] : GD[3]) : 0) }), wN: 'shears', wF: null, foot: ['shoe', FG.black.slice(1, 5)] }, () => {
  const base = { ...B0, an: [30, 50], af: [10, 40], w: 120, lean: 4, open: 0.1 };
  const wk = walk(base, { n: 8, stride: 16, lift: 2, bob: 0.6, dur: 6, fx: (ph) => ({ af: [cyc(ph) * 12, 30], sway: syc(ph) }) });
  const snip = { loop: false, frames: [
    f(6, { ...base, an: [60, 30], w: 100, open: 0.6, lean: 0 }),
    f(12, { ...base, an: [40, 40], w: 100, open: 1, lean: -4, curl: -4, hip: [-1, 26], ff: [-6, 0, 20], ht: -4 }),
    f(2, { ...base, an: [80, 10], w: 92, open: 0.9, lean: 12, curl: 6, fn: [8, 0, 0], ff: [-5, 0, 22] }, { adv: 5 }),
    f(3, { ...base, an: [88, 2], w: 90, open: 0, lean: 14, curl: 6, fn: [8, 0, 0], ff: [-5, 0, 22] }, { hit: true, ev: 'snip', pt: 'tip' }),
    f(12, { ...base, an: [80, 10], w: 92, open: 0, lean: 10, fn: [8, 0, 0], ff: [-5, 0, 10] }),
    f(8, base),
  ] };
  const pins = { loop: false, frames: [
    f(6, { ...base, an: [-20, 80], af: [30, 90], wfn: 'pins', wf: 160, lean: 0 }),
    f(12, { ...base, an: [-30, 80], af: [-40, 120], wfn: 'pins', wf: 220, lean: -6, curl: -4, ht: -6, sway: 2 }),
    f(3, { ...base, an: [-10, 60], af: [90, 0], wfn: null, hf: 'open', lean: 8, curl: 6, fn: [6, 0, 0], ff: [-5, 0, 20] }, { ev: 'pins', pt: 'handF' }),
    f(14, { ...base, an: [0, 60], af: [70, 20], wfn: null, hf: 'open', lean: 6 }),
    f(8, base),
  ] };
  return { idle: idleOf(base), walk: wk, snip, pins, hurt: hurtOf(base), death: fallOf({ ...base, wn: null }, { ev1: 'drop' }) };
});

// ---- Candle Page: a boy in a short doublet carrying a lit candelabrum overhead; he swings it, or flicks a flame at you
def('candlepage', { k: 0.86, coat: FG.nightblue, sleeve: FG.nightblue, belt: HERO.leather, legs: FG.mustard, shins: FG.mustard, skin: SK, collar: LN,
  head: head({ k: 0.9, skin: SK, hair: FG.hide.slice(1), cut: 'bob', over: (x, y, S) => (y < -9 && inE(x, y, 0.4, -9.4, 5.2, 2.8) ? S(FG.wine, x, y, 0, -10, 5, 2, 0.05) : 0) }), wN: 'candelabrum', foot: ['shoe', HERO.leather] }, () => {
  const base = sc({ ...B0, an: [150, 40], w: 180, af: [-6, 24], lean: 2 }, 0.86);
  const wk = walk(base, { n: 6, stride: 16, lift: 4, bob: 1, dur: 5, fx: (ph) => ({ af: [cyc(ph) * 20, 20], w: 180 + cyc(ph) * 6 }) });
  const swing = { loop: false, frames: [
    f(6, { ...base, an: [170, 10], w: 200, lean: -4 }),
    f(12, { ...base, an: [190, 10], w: 220, lean: -10, curl: -6, ht: -10, ff: [-5, 0, 20] }),
    f(3, { ...base, an: [100, 10], w: 110, lean: 10, curl: 8, fn: [6, 0, 0], ff: [-4, 0, 22] }, { sm: 6, hit: true }),
    f(5, { ...base, an: [60, 20], w: 70, lean: 16, curl: 10, fn: [6, 0, 0], ff: [-4, 0, 22], out: 1 }, { hit: true, ev: 'sparks', pt: 'tip' }),
    f(14, { ...base, an: [70, 20], w: 90, lean: 10, out: 1 }),
    f(8, base),
  ] };
  const flick = { loop: false, frames: [
    f(6, { ...base, an: [150, 30], w: 200, lean: -2 }),
    f(10, { ...base, an: [150, 50], w: 220, lean: -8, curl: -4, ht: -6 }),
    f(3, { ...base, an: [120, 0], w: 140, lean: 8, curl: 4, fn: [6, 0, 0], ff: [-4, 0, 20] }, { ev: 'flame', pt: 'tip' }),
    f(14, { ...base, an: [130, 10], w: 160, lean: 4 }),
    f(6, base),
  ] };
  return { idle: idleOf(base), walk: wk, swing, flick, hurt: hurtOf(base), death: fallOf({ ...base, wn: null }, { ev1: 'drop' }) };
});

// ---- Porcelain Doll: a child's doll grown to a child's size; ringlets, a rose dress, cracks in the glaze, a hatpin.
// She turns her head all the way round before she comes for you, and she shatters.
def('doll', { k: 0.72, coat: FG.rose, sleeve: PO, skin: PO, legs: PO, shins: PO, collar: LN, dress: { R: FG.rose, w0: 8, folds: 4, base: 3, pad: 6 },
  head: head({ k: 0.9, skin: PO, hair: FG.mustard, cut: 'long', eye: 'button', eyeC: FG.nightblue, cheek: FG.rose[4], crack: 1, mouth: FG.rose[2], shine: 1,
    over: (x, y) => (inE(x, y, -3.4, -11.4, 2, 1.4) || inE(x, y, -0.4, -12, 1.8, 1.2) ? FG.rose[y < -11.6 ? 5 : 4] : 0) }), wN: 'hatpin', foot: ['slipper', FG.black.slice(1, 5)] }, () => {
  const base = sc({ ...B0, an: [20, 30], af: [-4, 24], w: 140, hn: 'mitt', hf: 'mitt' }, 0.72);
  const wk = walk(base, { n: 8, stride: 10, lift: 1, bob: 0.2, dur: 4, fx: (ph) => ({ sway: syc(ph) }) });
  const turn = { loop: false, frames: [0, 50, 110, 180, 250, 310, 360].map((a, i) => f(i === 3 ? 18 : 4, { ...base, ht: a, hy: i === 3 ? 0.8 : 0 }, { ev: i === 3 ? 'shriek' : undefined, pt: 'head' })) };
  const lunge = { loop: false, frames: [
    f(6, { ...base, an: [-20, 60], w: 200, lean: -4, hip: [0, 17] }),
    f(10, { ...base, an: [-30, 70], w: 210, lean: -8, curl: -4, hip: [-1, 15], fn: [4, 0, 0], ff: [-4, 0, 10] }),
    f(4, { ...base, an: [80, 0], w: 90, lean: 30, curl: 10, hip: [4, 22], fn: [10, 6, 0], ff: [-6, 4, 0], air: 1 }, { sm: 3, adv: 10, hit: true }),
    f(4, { ...base, an: [90, 0], w: 90, lean: 26, curl: 8, hip: [4, 17], fn: [8, 0, 0], ff: [-6, 0, 10] }, { hit: true, adv: 4 }),
    f(14, { ...base, an: [70, 10], w: 100, lean: 12, hip: [2, 17], fn: [6, 0, 0], ff: [-5, 0, 0] }),
    f(6, base),
  ] };
  const shards = { loop: false, frames: [
    f(4, { ...base, lean: -10, ht: -30, sway: 3, an: [-20, 40] }),
    f(6, { ...base, lean: -16, ht: -50, hip: [-1, 16], an: [-40, 30], af: [-40, 30] }, { ev: 'crack' }),
    ...[0.2, 0.4, 0.6, 0.8].map((d, i) => f(4, { ...base, lean: -20 - i * 6, ht: -60, hip: [-2, 15 - i * 2], an: [-40, 30], af: [-40, 30] }, { o: { dissolve: d }, ev: i === 0 ? 'shatter' : undefined })),
  ] };
  return { idle: idleOf(base, { b: { ht: 12 } }), walk: wk, turn, lunge, hurt: hurtOf(base, { a: { ht: -40 } }), death: shards };
});

// ---- Marionette: a jointed wooden man on six strings that run up out of sight. His walk is a puppet's (the feet
// barely touch); his kick swings from the knee string. Cut down, he drops in a heap and is hauled up again by nothing.
const strings = (L, T, g, p) => { for (const q of [g.armN.hand, g.armF.hand, add(g.neck, [0, -12]), g.legN.knee]) { const a = T(q); for (let y = R(a[1]) - 1; y > 0; y--) { if (((y >> 1) + (q === g.armF.hand ? 1 : 0)) % 9 === 0 || (y < 40 && hash(R(a[0]) >> 1, y >> 1) * 40 > y)) continue; L.px(R(a[0] + (a[1] - y) * (p.slack || 0)), y, LN[y < 20 ? 2 : 3]); } } };
def('marionette', { coat: BI, sleeve: BI, legs: BI, shins: BI, skin: BI, glove: BI, hand: 'mitt', torso: (t, s, v) => (t > 9 && t < 10.4 ? FG.wine[2] : tone(BI, v * 0.9 + 0.08)),
  foot: ['peg', BI.slice(0, 5)], neck: false, B: { tw: [8, 6, 9, 10], aw: [3, 2.6, 2.6, 2.4], lw: [3.6, 3, 3, 2.6] },
  head: head({ skin: BI, hair: FG.wine, cut: 'crop', eye: 'dot', cheek: FG.rose[3], mouth: BI[1], ear: false }) }, () => {
  const base = { ...B0, an: [30, 20], af: [-30, 20], lean: 0, curl: 0, hip: [0, 27], fn: [3, 1, 20], ff: [-3, 0.5, 20], fx: [strings] };
  const wk = { loop: true, frames: [0, 1, 2, 3, 4, 5].map((i) => { const ph = i / 6; return f(6, { ...base, hip: [0, 27.4 + Math.abs(syc(ph)) * 1.6], an: [30 + cyc(ph) * 30, 20], af: [-30 - cyc(ph) * 30, 20], fn: [3 + cyc(ph) * 5, 1 + Math.max(0, syc(ph)) * 4, 20], ff: [-3 - cyc(ph) * 5, 1 + Math.max(0, -syc(ph)) * 4, 20], ht: syc(ph) * 8, slack: syc(ph) * 0.02 }, { adv: 3 }); }) };
  const kick = { loop: false, frames: [
    f(6, { ...base, hip: [-1, 28], lean: -10, fn: [-2, 6, 20], an: [80, 10], af: [-60, 10] }),
    f(10, { ...base, hip: [-2, 29], lean: -16, fn: [-6, 12, 30], an: [100, 0], af: [-80, 0], ht: -10 }),
    f(3, { ...base, hip: [1, 29], lean: -20, fn: [16, 24, -20], an: [-30, 10], af: [120, 0], ht: 10 }, { hit: [4, -40, 22, 20], adv: 4 }),
    f(5, { ...base, hip: [1, 29], lean: -22, fn: [18, 26, -30], an: [-40, 10], af: [130, 0], ht: 12 }, { hit: [6, -38, 20, 18] }),
    f(12, { ...base, hip: [0, 27.6], fn: [6, 3, 20], an: [20, 20], af: [-20, 20] }),
  ] };
  const heap = { ...base, hip: [-2, 5], lean: 70, curl: 30, an: [80, 60], af: [60, 80], fn: [10, 0, 60], ff: [6, 0, 80], ht: 50, air: 1, fx: [] };
  const drop = { loop: false, frames: [
    f(3, { ...base, lean: -10, ht: -20, an: [-40, 30], af: [40, 30], fx: [] }),
    f(4, { ...base, hip: [-1, 18], lean: 20, curl: 20, ht: 30, an: [10, 10], af: [-10, 10], fn: [5, 0, 40], ff: [-4, 0, 50], fx: [] }, { ev: 'clatter' }),
    f(40, heap),
  ] };
  const up = { loop: false, frames: [
    f(4, { ...heap, hip: [-1, 10], lean: 50, curl: 20, an: [170, 0], af: [170, 0], fx: [strings] }),
    f(4, { ...base, hip: [0, 22], lean: 20, curl: 10, an: [170, 0], af: [170, 0], fn: [3, 6, 20], ff: [-3, 5, 20], ht: 30, air: 1 }),
    f(6, { ...base, hip: [0, 30], lean: -6, an: [150, 10], af: [160, 10], fn: [3, 4, 20], ff: [-3, 3, 20], ht: -10, air: 1 }),
    f(8, base),
  ] };
  const death = { loop: false, frames: [...drop.frames.slice(0, 2), f(30, heap), ...[0.3, 0.55, 0.8].map((d) => f(5, heap, { o: { dissolve: d } }))] };
  return { idle: { loop: true, frames: [0, 1, 2, 3].map((i) => f(10, { ...base, hip: [0, 27 + (i % 2) * 0.8], ht: [0, 6, 0, -6][i], an: [30, 20 + i * 4], af: [-30, 20 - i * 4] })) }, walk: wk, kick, drop, up, hurt: hurtOf(base, { a: { fx: [strings] } }), death };
});

// ---- Ballerina: the music-box dancer, life-sized; a tutu, pointe shoes, arms in a crown. She pirouettes across the
// floor too fast to touch (the spin is drawn as eight turns of her body: front, profile, back), and leaps.
def('ballerina', { k: 0.92, coat: PO, sleeve: PO, skin: PO, legs: PO, shins: PO, torso: (t, s, v) => (t > 2 ? tone(FG.rose, v * 0.9 + 0.1) : tone(PO, v)),
  skirt: (L, g, T, p) => { const a = g.at(1, 0), w = 10 + (p.flare || 0); L.ellipse(T(a)[0] + (p.sway || 0) * 0.4, T(a)[1] + 1, w, 2.6 + (p.flare || 0) * 0.15, (x, y, aa, b) => (b < -0.2 ? FG.rose[5] : Math.abs(aa) > 0.85 ? FG.rose[3] : FG.rose[4])); },
  head: head({ skin: PO, hair: FG.hide, cut: 'bun', eye: 'slit', cheek: FG.rose[4], shine: 1, over: (x, y) => (y < -11 && y > -12.6 && x > -2 && x < 3 && ((x * 2) | 0) % 2 ? GD[5] : 0) }), foot: ['slipper', FG.rose.slice(1, 5)], hand: 'open' }, () => {
  const base = sc({ ...B0, hip: [0, 30.2], lean: -2, curl: -2, an: [36, 70], af: [26, 74], fn: [2, 2.4, -60], ff: [-2, 2.4, -60] }, 0.92);
  const wk = { loop: true, frames: [0, 1, 2, 3].map((i) => f(4, { ...base, fn: [2 + (i % 2) * 2, 2.4, -60], ff: [-2 - ((i + 1) % 2) * 2, 2.4, -60], hip: [0, base.hip[1] + (i % 2) * 0.4] }, { adv: 2 })) };
  // a pirouette: the body turned through 8 views (the far side shown by drawing her facing back)
  const spin = { loop: true, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i / 8) * 360, s = Math.cos((a * Math.PI) / 180); return f(3, { ...base, fn: [0, 2.4, -60], ff: [-2, 12, -40], an: [90 + s * 50, 60], af: [90 - s * 50, 60], lean: 0, curl: 0, ht: s * 10, flare: 4 + Math.abs(s) * 2, sway: s * 3 }, { o: { mirror: s < 0 } }); }) };
  const leap = { loop: false, frames: [
    f(6, { ...base, hip: [0, 22], lean: 10, curl: 8, fn: [5, 0, 0], ff: [-5, 0, 0], an: [60, 20], af: [-60, 20] }),
    f(3, { ...base, hip: [4, 34], lean: 10, fn: [18, 30, -40], ff: [-16, 26, -40], an: [120, 10], af: [-100, 10], air: 1, flare: 3 }, { adv: 8, hit: [0, -40, 26, 30] }),
    f(6, { ...base, hip: [6, 38], lean: 12, fn: [20, 34, -40], ff: [-18, 30, -40], an: [130, 0], af: [-110, 0], air: 1, flare: 4 }, { adv: 8, hit: [0, -44, 28, 34] }),
    f(4, { ...base, hip: [4, 30], lean: 8, fn: [12, 14, -30], ff: [-12, 18, -40], an: [110, 10], af: [-90, 10], air: 1 }, { adv: 6 }),
    f(8, { ...base, hip: [0, 22], lean: 10, curl: 6, fn: [5, 0, 0], ff: [-5, 0, 0], an: [80, 20], af: [-50, 20] }, { ev: 'land' }),
    f(8, base),
  ] };
  const fall = fallOf({ ...base, fn: [3, 0, 0], ff: [-3, 0, 0] }, { ev1: 'crack', ev2: 'shatter' });
  return { idle: { loop: true, frames: [0, 1, 2, 3].map((i) => f(10, { ...base, hip: [0, base.hip[1] + [0, 0.4, 0.8, 0.4][i]], ht: [0, 4, 0, -4][i] })) }, walk: wk, spin, leap, hurt: hurtOf(base, { a: { fn: [3, 0, 0], ff: [-3, 0, 0] } }), death: fall };
});

// ---- Dress Form: a tailor's mannequin, padded linen on a turned pole and three iron feet. It hops; it topples on you.
const FORM = FG.apron;
function dressForm(p, o = {}) {
  const Fr = new Frame(120, 120, 60, 100), T = (q) => Fr.P(q), lean = ((p.lean || 0) * Math.PI) / 180, up = [Math.sin(lean), -Math.cos(lean)], hy = p.hop || 0, base = [p.dx || 0, -hy];
  const at = (h) => add(base, up, h);
  Fr.part((L) => { for (const s of [-1, 0, 1]) { const a = T(at(4)), b = T(add(base, [s * 7 + (s ? 0 : 2), 0])); L.line(R(a[0]), R(a[1]), R(b[0]), R(b[1]), ENV.iron[s ? 2 : 3]); L.rect(R(b[0]) - 1, R(b[1]) - 1, 3, 2, ENV.iron[1]); } });
  Fr.part((L) => seg(L, T(at(2)), T(at(24)), 2.4, 2.4, flat(WD, 3)));
  Fr.part((L) => { const c = T(at(36)), nv = [-up[1], up[0]], H = [24, 27, 34, 41, 47, 49], bk = [5, 8, 6, 7, 6, 2], fr = [5, 8, 6, 10, 6, 2];
    const pts = H.map((h, i) => T(add(at(h), nv, -bk[i]))).concat(H.map((h, i) => T(add(at(h), nv, fr[i]))).reverse());
    L.poly(pts, (x, y) => { const d = sub([x, y], c); if (Math.abs(d[0] - 2) < 0.6) return FORM[1]; return tone(FORM, 0.6 + d[0] * 0.05 - d[1] * 0.04); }); });
  Fr.part((L) => { const q = T(at(51)); L.ellipse(q[0], q[1], 2.6, 2.4, (x, y, a, b) => WD[b < -0.2 ? 5 : 3]); const pc = T(at(40)); L.ellipse(pc[0] + 7, pc[1], 2.2, 2.2, () => FG.wine[3]); });
  Fr.finish(); if (o.dissolve) dissolve(Fr.img, o.dissolve, 7); return Fr;
}
KINDS.dressform = { anims: () => ({
  idle: { loop: true, frames: [f(16, { lean: 0 }), f(16, { lean: 2 })] },
  walk: { loop: true, frames: [f(6, { lean: -4, hop: 0 }), f(4, { lean: 6, hop: 6 }, { adv: 4 }), f(4, { lean: 4, hop: 9 }, { adv: 4 }), f(4, { lean: 0, hop: 5 }, { adv: 4 }), f(6, { lean: -2, hop: 0 }, { ev: 'thump' })] },
  topple: { loop: false, frames: [f(8, { lean: -10 }), f(14, { lean: -16, hop: 2 }), f(3, { lean: 40, hop: 4, dx: 4 }, { hit: [0, -50, 40, 50] }), f(3, { lean: 70, dx: 8 }, { hit: [6, -30, 46, 30], ev: 'thump' }), f(30, { lean: 84, dx: 10 }), f(6, { lean: 40, dx: 6, hop: 3 }), f(8, { lean: 0 })] },
  hurt: { loop: false, frames: [f(3, { lean: -14 }), f(6, { lean: -8, dx: -2 }), f(6, { lean: 4 })] },
  death: { loop: false, frames: [f(4, { lean: -20 }), f(6, { lean: -60, dx: -6 }), f(30, { lean: -86, dx: -10 }, { ev: 'thump' }), ...[0.3, 0.55, 0.8].map((d) => f(5, { lean: -86, dx: -10 }, { o: { dissolve: d } }))] },
}), draw: (p, o) => dressForm(p, o) };

// ---- Puppeteer's Hand: a carved hand the size of a door, hung on its strings; it drums its fingers, swoops, slaps down
const HD = BI;
function hand(p, o = {}) {
  const Fr = new Frame(110, 130, 55, 90), T = (q) => Fr.P(q), c = [0, -(p.h ?? 30)], tilt = p.tilt || 0, a = (tilt * Math.PI) / 180, rot = (q) => [q[0] * Math.cos(a) - q[1] * Math.sin(a), q[0] * Math.sin(a) + q[1] * Math.cos(a)], P = (q) => T(add(c, rot(q)));
  Fr.part((L) => { for (const q of [[-12, -10], [10, -12], [16, 4]]) { const s = P(q); for (let y = R(s[1]); y > 0; y--) if ((y >> 1) % 7) L.px(R(s[0]), y, LN[3]); } });
  Fr.part((L) => { const pts = [[-14, -14], [12, -14], [16, 6], [-12, 8]].map(P); L.poly(pts, (x, y) => { const v = 0.55 - (y - P([0, 0])[1]) * 0.02 + (x - P([0, 0])[0]) * 0.01; return tone(HD, v); }); const w = P([-16, -2]); seg(L, P([-14, -8]), P([-22, -4]), 9, 8, round(HD)); });
  const fing = p.fingers || [0, 0, 0, 0];
  Fr.part((L) => { [[-10, 7], [-3, 8], [4, 8], [11, 7]].forEach((r, i) => { const b = P(r), d = rot(dir(10 - fing[i])), m = add(b, d, 7), e = add(m, rot(dir(-fing[i] * 1.4 + 6)), 6); seg(L, b, m, 5, 4.4, round(HD)); seg(L, m, e, 4.4, 3.6, round(HD)); dot(L, add(m, d, -0.5), HD[1]); }); const th = P([16, -2]), td = rot(dir(70 - (p.thumb || 0))); seg(L, th, add(th, td, 8), 5, 4, round(HD, { bias: 0.08 })); });
  Fr.part((L) => { for (let i = 0; i < 4; i++) { const q = P([-9 + i * 7, -4]); L.rect(R(q[0]), R(q[1]), 2, 1, HD[1]); } });
  Fr.finish(); if (o.dissolve) dissolve(Fr.img, o.dissolve, 9); return Fr;
}
KINDS.puppethand = { anims: () => ({
  idle: { loop: true, frames: [0, 1, 2, 3].map((i) => f(6, { h: 30 + (i % 2), fingers: [i === 0 ? 30 : 0, i === 1 ? 30 : 0, i === 2 ? 30 : 0, i === 3 ? 30 : 0] })) },
  walk: { loop: true, frames: [0, 1, 2, 3].map((i) => f(6, { h: 30 + (i % 2) * 2, tilt: 8, fingers: [10, 14, 10, 6] })) },
  slam: { loop: false, frames: [f(8, { h: 40, tilt: -10, fingers: [40, 40, 40, 40], thumb: 30 }), f(16, { h: 46, tilt: -16, fingers: [50, 50, 50, 50], thumb: 40 }), f(3, { h: 16, tilt: 4, fingers: [0, 0, 0, 0] }), f(4, { h: 6, tilt: 6, fingers: [-6, -6, -6, -6] }, { hit: [-20, -30, 40, 30], ev: 'slap' }), f(16, { h: 8, tilt: 6, fingers: [-4, -4, -4, -4] }), f(8, { h: 24, tilt: 0, fingers: [10, 10, 10, 10] })] },
  flick: { loop: false, frames: [f(6, { h: 30, tilt: 30, fingers: [0, 0, 100, 0], thumb: 60 }), f(12, { h: 30, tilt: 34, fingers: [0, 0, 110, 0], thumb: 70 }), f(3, { h: 30, tilt: 20, fingers: [0, 0, -30, 0], thumb: 20 }, { hit: [4, -44, 30, 24] }), f(12, { h: 30, tilt: 10, fingers: [0, 0, -10, 0] })] },
  hurt: { loop: false, frames: [f(3, { h: 34, tilt: -20, fingers: [20, 20, 20, 20] }), f(8, { h: 32, tilt: -10, fingers: [10, 10, 10, 10] })] },
  death: { loop: false, frames: [f(4, { h: 30, tilt: -30, fingers: [60, 60, 60, 60] }), f(6, { h: 16, tilt: -60, fingers: [70, 70, 70, 70] }), f(6, { h: 6, tilt: -90, fingers: [80, 80, 80, 80] }, { ev: 'thump' }), f(24, { h: 6, tilt: -90, fingers: [80, 80, 80, 80] }), ...[0.3, 0.55, 0.8].map((d) => f(5, { h: 6, tilt: -90, fingers: [80, 80, 80, 80] }, { o: { dissolve: d } }))] },
}), draw: (p, o) => hand(p, o) };

// ---- Jack-in-the-Box: a painted box as tall as your knee; the crank turns by itself, the lid bangs open, and a grinning
// jack on a spring shoots up the height of a man. Set in a room ('place'); it never walks.
function jackBox(p, o = {}) {
  const Fr = new Frame(90, 130, 45, 110), T = (q) => Fr.P(q), lid = p.lid || 0, ext = p.ext || 0, cr = ((p.crank || 0) * Math.PI) / 2;
  Fr.part((L) => { const a = T([-11, -22]); L.rect(R(a[0]), R(a[1]), 22, 22, FG.wine[2]); for (let y = 0; y < 22; y++) for (let x = 0; x < 22; x++) { const c = x < 2 || y > 19 ? FG.wine[1] : x > 19 ? FG.wine[3] : (((x + y) >> 2) & 1) ? FG.wine[2] : FG.mustard[3]; L.px(R(a[0]) + x, R(a[1]) + y, c); } });
  Fr.part((L) => { const h = T([11, -12]), e = add(h, [3 + Math.cos(cr) * 3, Math.sin(cr) * 4]); L.line(R(h[0]), R(h[1]), R(e[0]), R(e[1]), ENV.iron[3]); L.rect(R(e[0]), R(e[1]) - 1, 3, 2, WD[3]); });
  if (ext > 0) {
    Fr.part((L) => { const top = -22 - ext; for (let y = -22; y > top + 6; y -= 2) { const q = T([Math.sin(y * 0.5) * 3, y]); L.rect(R(q[0]) - 3, R(q[1]), 7, 1, ST[y % 4 ? 4 : 3]); } });
    Fr.part((L) => { const c = T([0, -24 - ext]); L.ellipse(c[0], c[1], 6, 6.6, (x, y, a, b) => tone(PO, 0.55 + a * 0.2 - b * 0.3)); L.rect(R(c[0]) + 1, R(c[1]) + 2, 5, 1, FG.wine[1]); L.px(R(c[0]) + 2, R(c[1]) - 1, VOID); L.px(R(c[0]) + 5, R(c[1]) - 1, VOID); L.ellipse(c[0] + 6.4, c[1] + 0.4, 1.4, 1.2, () => FG.wine[3]);
      for (const [dx, dy, cc] of [[-6, -6, FG.mustard], [0, -8, FG.motley], [6, -6, FG.mustard]]) { L.poly([T([dx * 0.3, -28 - ext]), T([dx * 1.4, -28 - ext + dy]), T([dx * 0.9 + 2, -30 - ext])], () => cc[3]); L.rect(R(c[0] + dx * 1.4) - 1, R(c[1] + dy - 4) - 1, 2, 2, GD[4]); } });
  }
  Fr.part((L) => { const ang = (lid * Math.PI) / 180, h = T([-11, -22]), e = add(h, [Math.cos(-ang) * 22, Math.sin(-ang) * 22]); seg(L, h, e, 3, 3, flat(FG.wine, 3)); });
  Fr.finish(); if (o.dissolve) dissolve(Fr.img, o.dissolve, 4); return Fr;
}
KINDS.jackbox = { anims: () => ({
  idle: { loop: true, frames: [0, 1, 2, 3].map((i) => f(10, { crank: i })) },
  pop: { loop: false, frames: [f(5, { crank: 0, lid: 6 }), f(5, { crank: 2, lid: 4 }), f(4, { crank: 3, lid: 10 }), f(3, { lid: 100, ext: 18 }, { ev: 'boing', hit: [-10, -60, 20, 40] }), f(3, { lid: 120, ext: 34 }, { hit: [-10, -72, 20, 50] }), f(4, { lid: 120, ext: 28 }, { hit: [-10, -64, 20, 44] })] },
  out: { loop: true, frames: [26, 30, 32, 30, 26, 22].map((e) => f(4, { lid: 120, ext: e }, { hit: [-10, -30 - e, 20, 30] })) },
  sink: { loop: false, frames: [f(4, { lid: 120, ext: 14 }), f(4, { lid: 60, ext: 0 }), f(6, { lid: 0 }, { ev: 'bang' })] },
  hurt: { loop: false, frames: [f(3, { lid: 8, crank: 1 }), f(6, { lid: 0, crank: 2 })] },
  death: { loop: false, frames: [f(4, { lid: 120, ext: 30 }), f(6, { lid: 140, ext: 12 }, { ev: 'boing' }), f(30, { lid: 160, ext: 6 }), ...[0.3, 0.55, 0.8].map((d) => f(5, { lid: 160, ext: 6 }, { o: { dissolve: d } }))] },
}), draw: (p, o) => jackBox(p, o) };

// ------------------------------------------------------------------------------------------------ the air
// every walker of the household jumps and lands on its own body (tools/art/foes/_garrison.mjs airOf): the dolls tuck high
// and light, the footman's clockwork barely leaves the floor, the marionette is lifted by its strings (its arms hang as
// they hang), the dancer keeps her pointe; the dress form rocks on its three iron feet. Rooted and flying kinds have none.
const AIR = {
  butler: {}, maid: {}, herald: {}, seamstress: {}, jester: { tuck: 1.25 }, valet: { tuck: 1.1 }, candlepage: { tuck: 1.1 },
  footman: { tuck: 0.6, sq: 0.7 }, doll: { tuck: 1.25 }, marionette: { arms: false, tuck: 0.8, sq: 1.3 },
  ballerina: { tuck: 1.2, each: (i, q) => ({ fn: [q.fn[0], q.fn[1] + 2.4, i === 1 ? -40 : -60], ff: [q.ff[0], q.ff[1] + 2.4, -60], an: [[60, 20], [120, 10], [130, 0], [80, 20], [40, 60]][i], af: [[-60, 20], [-100, 10], [-110, 0], [-50, 20], [26, 70]][i] }) },
};
for (const [id, o] of Object.entries(AIR)) KINDS[id] = withAir(KINDS[id], o);
{ const an = KINDS.dressform.anims; KINDS.dressform.anims = () => ({ ...an(),
  // it cannot bend: it rocks back on its feet, springs off them leaning in, lands tipped and rocks upright
  jump: { loop: false, frames: [f(6, { lean: -8, dx: -1 }), f(8, { lean: 7 }), f(8, { lean: -3 })] },
  land: { loop: false, frames: [f(4, { lean: 9, dx: 1 }), f(6, { lean: -3 })] },
}); }

// ------------------------------------------------------------------------------------------------ the missiles
const plateSpin = frames(6, (L, c, i) => { const a = (i / 6) * Math.PI, ry = 1.4 + Math.abs(Math.sin(a)) * 1.2; L.ellipse(c[0], c[1], 5, ry, (x, y, aa, b) => (aa * aa + b * b > 0.55 ? FG.oath[b < 0 ? 2 : 1] : Math.abs(aa - Math.cos(a * 2) * 0.5) < 0.2 ? PO[5] : PO[4])); }, 16);
const knife = angles(16, (L, c, u) => { const a = add(c, u, -5); haft(L, a, u, 0, 3, 1.6, WD, { i: 2 }); ribbon(L, [add(a, u, 3), add(a, u, 10)], [1.8, 0.5], (s) => ST[s > 0 ? 5 : 3], { flat: true }); }, 24);
const pin = angles(16, (L, c, u) => { ribbon(L, [add(c, u, -4), add(c, u, 4)], [1, 0.8], () => ST[5], { flat: true }); const k = add(c, u, -5); L.rect(R(k[0]) - 1, R(k[1]) - 1, 2, 2, FG.rose[4]); }, 16);
const flame = frames(4, (L, c, i) => { const h = [7, 9, 8, 10][i]; L.ellipse(c[0], c[1] - h / 2 + 2, 3.4, h / 2, (x, y, a, b) => ENV.flame[b < -0.4 ? 5 : Math.abs(a) > 0.6 ? 2 : 3 + (i & 1)]); L.rect(c[0] - 1, c[1] - 1, 2, 2, ENV.flame[5]); }, 20);
const blast = frames(4, (L, c, i) => { for (let j = 0; j < 3; j++) { const r = 4 + j * 5 + i * 2; for (let a = -60; a <= 60; a += 6) { const t = (a * Math.PI) / 180, x = c[0] - 8 + Math.cos(t) * r, y = c[1] + Math.sin(t) * r * 1.2; L.rect(R(x), R(y), 2, 2, j === 0 ? LN[4] : LN[3]); } } }, 48);
const ring = frames(5, (L, c, i) => { const r = 5 + i * 6; for (let a = 0; a < 360; a += 3) { if (i > 2 && hash(a >> 4, i) < 0.3) continue; const t = (a * Math.PI) / 180; L.rect(R(c[0] + Math.cos(t) * r), R(c[1] + Math.sin(t) * r), 2, 1, i < 2 ? PO[5] : PO[4]); } }, 70);

export function bake() {
  return keepTones(bakeFamily('sv', KINDS, new Atlas(1024), { shots: { plate: plateSpin, knife, pin, flame, blast, ring } }));
}
if (process.argv[1] && process.argv[1].endsWith('servants.mjs')) {
  const { preview, atlas } = bake(), out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_garrison/', only = process.argv[2];
  if (process.argv[3] === 'z') zoom(preview, JSON.parse(process.argv[4]), `${out}zoom.png`, +(process.argv[5] || 5)); else contact(preview.filter((p) => !only || only === 'all' || p.kind === only || p.kind.startsWith('~')), `${out}sheet_servants${only ? '_' + only : ''}.png`, { scale: +(process.argv[3] || 3) });
  const b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
}
