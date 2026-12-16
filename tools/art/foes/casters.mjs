// The Coven (atlas foe_casters): the castle's magicians, living and otherwise. Robes on the garrison's rig (the cloth
// harness of tools/art/foes/_folk.mjs), each with its own hat, tool and way of casting; their spells are drawn here too,
// a frame for each step of a burst and a frame for each angle a lance or a crow can fly at.
import { FG, ENV, HERO, GORE, clamp, lerp, hash, Frame, ribbon, dir, add, sub, len, VOID, R, unit, perp, mid, tone, round, flat, seg, dot, ball, haft, f, walk, inE, inPoly, bakeFamily, angles, frames, contact, zoom, withAir, keepTones } from './_garrison.mjs';
import { person, head, STANDF, idleOf, hurtOf, fallOf, drawWith, cyc, syc, sc } from './_folk.mjs';
import { Atlas } from '../px.mjs';

const SK = HERO.skin, WD = ENV.wood, GD = ENV.gold, ST = FG.steel, LN = FG.linen;
const HX = FG.hex, WI = FG.witch, EMB = FG.ember, STR = FG.star, SF = FG.starfire, FR = FG.frost, STM = FG.storm, HO = FG.holy, BL = GORE.blood;
const PALE = FG.ash;   // the lich's skin and bone

// ------------------------------------------------------------------------------------------------ what they carry
const orbAt = (L, c, r, Rm) => L.ellipse(c[0], c[1], r, r, (x, y, a, b) => Rm[clamp(Rm.length - 1 - Math.round((a * a + b * b) * (Rm.length - 1) * 0.9) + (b < -0.3 ? 0 : -1), 0, Rm.length - 1)]);
const W = {
  staff(F, h, u, n, p) { F.part((L) => { haft(L, h, u, 18, 16, 2, WD, { i: 3 }); const t = add(h, u, 17); if (p.orb) orbAt(L, add(t, u, 2), 2.6, p.orb); }); },
  crook(F, h, u, n) { F.part((L) => { haft(L, h, u, 18, 14, 2, PALE, { i: 2 }); const t = add(h, u, 14); for (let a = 0; a <= 200; a += 20) { const q = add(add(t, u, Math.sin((a * Math.PI) / 180) * 4), n, 4 - Math.cos((a * Math.PI) / 180) * 4); L.rect(R(q[0]) - 1, R(q[1]) - 1, 2, 2, PALE[a > 100 ? 2 : 4]); } }); },
  broom(F, h, u, n) { F.part((L) => { haft(L, h, u, 12, 14, 2, WD, { i: 3 }); const b = add(h, u, -12); ribbon(L, [b, add(b, u, -10)], [3, 8], (s, uu) => (uu > 8.5 && hash(R(s * 4), 5) > 0.5 ? 0 : FG.mustard[s > 0.3 ? 3 : s < -0.4 ? 1 : 2]), { flat: true }); }); },
  book(F, h, u, n, p) { F.part((L) => { const c = add(h, [2, -1]); L.rect(R(c[0]) - 4, R(c[1]) - 3, 8, 6, p.bookR ? p.bookR[1] : FG.wine[1]); L.rect(R(c[0]) - 3, R(c[1]) - 3, 6, 5, LN[4]); L.rect(R(c[0]), R(c[1]) - 3, 1, 5, LN[2]); }); },
  quill(F, h, u, n) { F.part((L) => { ribbon(L, [add(h, u, -2), add(h, u, 9)], [0.8, 2.4], (s) => LN[s > 0 ? 4 : 3], { flat: true }); }); },
  flask(F, h, u, n, p) { F.part((L) => { const c = add(h, [1, -3]); L.ellipse(c[0], c[1], 2.6, 2.8, (x, y, a, b) => (b < -0.4 ? FG.teal[4] : (p.fl || FG.moss)[a > 0.2 ? 4 : 3])); L.rect(R(c[0]) - 1, R(c[1]) - 5, 2, 2, ENV.glass[3]); L.rect(R(c[0]) - 1, R(c[1]) - 6, 2, 1, WD[2]); }); },
  censer(F, h, u, n, p) { F.part((L) => { const a = add(h, u, 1), b = add(h, u, 14); for (let t = 0; t <= 1; t += 0.12) { const q = mid(a, b, t); L.px(R(q[0]), R(q[1]), GD[(t * 8 | 0) % 2 ? 2 : 4]); } L.ellipse(b[0] + u[0] * 2, b[1] + u[1] * 2, 3, 3, (x, y, aa, bb) => GD[bb < -0.3 ? 5 : aa > 0.2 ? 4 : 2]); if (p.smoke !== 0) { const s = add(b, [0, -5]); L.rect(R(s[0]) - 1, R(s[1]), 2, 2, FG.ash[4]); L.rect(R(s[0]), R(s[1]) - 3, 2, 2, FG.ash[3]); } }); },
  knife(F, h, u, n) { F.part((L) => { haft(L, h, u, 2, 1, 1.6, FG.black, { i: 2 }); ribbon(L, [add(h, u, 1.5), add(add(h, u, 9), n, 1)], [2, 0.5], (s) => (s > 0.3 ? BL[3] : ST[4]), { flat: true }); }); },
  astrolabe(F, h, u, n, p) { F.part((L) => { const c = add(h, [2, -2]); L.ellipse(c[0], c[1], 4, 4, (x, y, a, b) => (a * a + b * b > 0.55 ? GD[b < 0 ? 5 : 3] : Math.abs(a - b * (p.spin || 0.4)) < 0.18 ? GD[4] : 0)); dot(L, c, SF[4]); }); },
};
const REACH = { staff: 18, crook: 16, broom: 14, censer: 16, knife: 9 };
// a gathered light at the casting hand (drawn into the pose's fx, the ramp's colours, two sizes)
const charge = (Rm, r = 2.6) => (L, T, g) => { const q = T(g.armN.hand); orbAt(L, add(q, [2, -2]), r, Rm); };
const chargeF = (Rm, r = 2.6) => (L, T, g) => { const q = T(g.armF.hand); orbAt(L, add(q, [1, -2]), r, Rm); };

// a cast: the arms drawn in, the light gathered (wind-up), the arm thrown forward and the spell let go, a hold, back
function castOf(base, Rm, o = {}) {
  const ev = o.ev || 'cast', up = o.up ?? 0;
  return { loop: false, frames: [
    f(6, { ...base, an: [-20, 110], af: [10, 100], lean: base.lean - 4, curl: -2, ...(o.a || {}), fx: [charge(Rm, 1.6)] }),
    f(o.wind ?? 16, { ...base, an: [-40 - up * 0.4, 120], af: [20, 110], lean: base.lean - 8, curl: -5, ht: -6, ff: [-6, 0, 16], sway: 2, ...(o.b || {}), fx: [charge(Rm, 3)] }),
    f(3, { ...base, an: [90 + up, 10], af: [-20, 40], lean: base.lean + 8, curl: 5, fn: [6, 0, 0], ff: [-5, 0, 20], ht: 4, sway: -2, ...(o.c || {}), fx: [charge(Rm, 3.4)] }, { ev, pt: o.pt || 'hand' }),
    f(o.hold ?? 14, { ...base, an: [86 + up, 14], af: [-20, 40], lean: base.lean + 6, curl: 4, fn: [6, 0, 0], ff: [-5, 0, 16], sway: -1, ...(o.c || {}) }),
    f(8, { ...base, ...(o.e || {}) }),
  ] };
}
// the hop-back cast: down on the knees gathering it, thrown back off both feet with the arm flung forward and the spell
// let go in the air, the robe flying, a long fall with the arm still out, the landing low, and up. Its root motion
// carries it back: `castBack` (src/foes/casters.js uses it to give ground and cast in one, between spells and when he
// crowds in)
function hopCastOf(base, Rm, o = {}) {
  const ev = o.ev || 'cast', up = o.up ?? 0, H = base.hip[1], X = base.hip[0], wn = o.wn === undefined ? {} : { wn: o.wn };
  const fx = (r) => [charge(Rm, r), ...(o.fx || [])], fl = o.both ? (a) => ({ af: [a + 10, 12] }) : () => ({ af: [-40, 40] });
  return { loop: false, frames: [
    f(12, { ...base, hip: [X + 1, H * 0.72], lean: base.lean + 14, curl: 5, an: [-30, 120], af: [10, 100], fn: [4, 0, 0], ff: [-5, 1.5, 18], ht: 8, sway: 2, ...(o.a || {}), fx: fx(2.2) }),
    f(6, { ...base, hip: [X - 2, H * 0.97], lean: base.lean - 14, curl: -6, an: [84 + up, 12], ...fl(84 + up), fn: [5, 7, -10], ff: [-5, 4, 32], ht: -6, sway: 4, air: 1, ...(o.c || {}), fx: fx(3.4) }, { adv: -8, ev, pt: 'hand' }),
    f(8, { ...base, hip: [X - 1, H], lean: base.lean - 9, curl: -3, an: [88 + up, 14], ...fl(88 + up), fn: [5, 3, 20], ff: [-5, 4.5, 24], ht: -2, sway: 3, air: 1, ...wn, ...(o.c || {}) }, { adv: -6 }),
    f(5, { ...base, hip: [X, H * 0.7], lean: base.lean + 16, curl: 6, an: [40, 40], af: [-10, 30], fn: [6, 0, 0], ff: [-5, 0, 0], ht: 8, sway: -2, ...wn }, { adv: -2 }),
    f(8, { ...base, hip: [X, H * 0.95], lean: base.lean + 3, ...wn, ...(o.e || {}) }),
  ] };
}
// a robed walk: the hem sways, small steps
const rwalk = (base, o = {}) => walk(base, { n: 8, stride: o.stride ?? 16, lift: 3, bob: 0.6, dur: o.dur ?? 7, fx: (ph) => ({ sway: syc(ph) * 2, an: [base.an[0] - cyc(ph) * 6, base.an[1]], af: [base.af[0] + cyc(ph) * 8, base.af[1]] }) });

const KINDS = {};
const def = (id, cfg, anims, more = {}) => { const look = person({ weapons: W, reach: REACH, ...cfg }); KINDS[id] = { look, anims: () => anims(look), draw: (p, o) => drawWith(look, p, o), ...more }; };
const robe = (Rm, o = {}) => ({ R: Rm, w0: 9, folds: 4, base: 2, ...o });
const B0 = { ...STANDF, an: [16, 40], af: [-4, 36], w: 130, lean: 3 };

// ---- Broom Witch: a pointed hat, a green-black gown, astride a broom; she flies and throws hexes that bend toward you
const witchHat = (x, y, S) => { if (y > -10 && y < -8.6 && x > -7 && x < 8) return S(WI, x, y, 0, -9, 8, 1, 0.05); if (inPoly(x, y, [[-4.6, -9.6], [4.4, -9.6], [0, -16], [-6, -20], [-3.4, -15]])) return S(WI, x, y, 0, -13, 5, 6, 0); if (y > -11 && y < -9.6 && x > -4 && x < 4) return HX[3]; return 0; };
def('witch', { coat: WI, sleeve: WI, skin: SK, legs: FG.black, shins: FG.black, dress: null, skirt: (L, g, T, p) => { const a = g.at(1.5, 0), sw = p.sway || 0; ribbon(L, [T(a), T(add(a, [-4 - sw, 12])), T(add(a, [-10 - sw * 1.5, 16]))], [10, 12, 6], (s, u, x, y) => (u > 18 && hash(x >> 1, 3) > 0.5 ? 0 : WI[s < -0.3 ? 1 : 2 + (s > 0.4 ? 1 : 0)]), { flat: true }); },
  head: head({ skin: SK, hair: FG.black.slice(1), cut: 'long', eye: 'dot', mouth: WI[1], over: witchHat }), wN: 'broom', foot: ['boot', FG.black.slice(1, 5)] }, () => {
  const sit = { hip: [0, 22], lean: 14, curl: 6, an: [60, 20], af: [70, 20], w: 96, both: 6, fn: [8, 16, -30], ff: [3, 14, -30], hn: 'fist', air: 1 };
  const fly = { loop: true, frames: [0, 1, 2, 3].map((i) => f(6, { ...sit, hip: [0, 22 + [0, 0.6, 1, 0.6][i]], sway: [1, 2, 1, 0][i] * 1.5 })) };
  const cast = { loop: false, frames: [
    f(6, { ...sit, both: undefined, af: [160, 20], fx: [chargeF(HX, 2)] }), f(14, { ...sit, both: undefined, af: [190, 10], lean: 6, ht: -8, fx: [chargeF(HX, 3)] }),
    f(3, { ...sit, both: undefined, af: [100, 0], lean: 18, ht: 4, fx: [chargeF(HX, 3.4)] }, { ev: 'hex', pt: 'handF' }), f(14, { ...sit, both: undefined, af: [96, 10], lean: 16 }), f(6, sit),
  ] };
  const fall = { loop: false, frames: [f(4, { ...sit, lean: -10, ht: -20, sway: 3 }), f(6, { ...sit, both: undefined, lean: -40, an: [150, 20], af: [170, 20], ht: -10, wn: null }, { ev: 'shriek' }), f(40, { ...sit, both: undefined, hip: [-10, 5.4], lean: -84, an: [150, 20], af: [170, 10], fn: [8, 1, 0], ff: [4, 0.5, 0], wn: null, air: 0 }, { ev: 'thud' }), ...[0.3, 0.55, 0.8].map((d) => f(5, { ...sit, both: undefined, hip: [-10, 5.4], lean: -84, an: [150, 20], af: [170, 10], fn: [8, 1, 0], ff: [4, 0.5, 0], wn: null, air: 0 }, { o: { dissolve: d } }))] };
  return { idle: fly, walk: fly, cast, hurt: { loop: false, frames: [f(3, { ...sit, lean: -6, ht: -16 }), f(8, { ...sit, lean: 6 })] }, death: fall };
});

// ---- Ember Cultist: a red hood and robe, bare scarred arms; he slaps the floor and fire crawls along it to you
const hood = (Rm, o = {}) => (x, y, S) => { if (inPoly(x, y, [[-5.4, -1], [-6, -8], [-3, -12.6], [2.6, -12.8], [5.8, -9], [6.4, -3], [4.4, -1.6], [4.2, -7.6], [0, -8.4], [-0.6, -1]])) return S(Rm, x, y, 0, -7, 6, 7, 0.05); if (o.dark && x > 0 && x < 4.2 && y > -8.4 && y < -1.6) return o.eyes && Math.abs(y + 5.6) < 0.6 && x > 2 && x < 3.4 ? o.eyes : VOID; return 0; };
// (his cloth sits one step down the ember ramp and stops short of its orange: deep crimson, the face lost in the hood)
const CRIM = [EMB[0], EMB[0], EMB[1], EMB[2], EMB[3], EMB[3]];
def('cultist', { coat: CRIM, sleeve: SK, skin: SK, dress: robe(CRIM), belt: FG.black, head: head({ skin: SK, over: hood(CRIM, { dark: 1, eyes: EMB[3] }) }), hand: 'open' }, () => {
  const base = { ...B0, lean: 8, curl: 6 };
  const slap = { loop: false, frames: [
    f(6, { ...base, an: [150, 20], af: [140, 20], lean: -2, fx: [charge(EMB, 2), chargeF(EMB, 2)] }), f(16, { ...base, an: [170, 10], af: [165, 10], lean: -8, curl: -4, ht: -10, fx: [charge(EMB, 3), chargeF(EMB, 3)] }),
    f(3, { ...base, hip: [2, 14], lean: 50, curl: 20, an: [40, 10], af: [30, 10], fn: [8, 0, 0], ff: [-8, 0.5, 0, 1] }, { ev: 'fire', pt: 'hand' }),
    f(20, { ...base, hip: [2, 13], lean: 54, curl: 22, an: [30, 10], af: [24, 10], fn: [8, 0, 0], ff: [-8, 0.5, 0, 1] }), f(10, base),
  ] };
  return { castBack: hopCastOf(base, EMB, { ev: 'fire' }), idle: idleOf(base), walk: rwalk(base), cast: slap, hurt: hurtOf(base), death: fallOf(base) };
});

// ---- Hexer: a sickly green robe and a veil to the chin; she marks the floor under you, and it opens a moment later
const veil = (x, y, S) => { if (inE(x, y, 0.6, -6, 5.4, 6.4) && (x < 2.4 || y > -6.6)) { if (x > 1 && Math.abs(y + 5.4) < 0.5 && x < 4) return HX[5]; return S(HX.slice(0, 4), x, y, 0, -6, 5, 6, 0); } if (inPoly(x, y, [[-5, -10], [5, -10], [0, -15]])) return S(HX, x, y, 0, -12, 4, 3, 0.1); return 0; };
def('hexer', { coat: HX, sleeve: HX, skin: SK, dress: robe(HX, { folds: 6 }), head: veil, hand: 'claw', glove: FG.black.slice(1) }, () => {
  const base = { ...B0 };
  return { castBack: hopCastOf(base, HX, { ev: 'mark', up: -40 }), idle: idleOf(base), walk: rwalk(base), cast: castOf(base, HX, { ev: 'mark', up: -40, wind: 20 }), hurt: hurtOf(base), death: fallOf(base) };
});

// ---- Alchemist: a leather apron, goggles up on the brow, a bandolier of flasks; he lobs one and it bursts
def('alchemist', { coat: FG.vest, sleeve: LN, apron: HERO.leather, apronFrom: 4, skin: SK, legs: FG.hide, foot: ['boot', HERO.leather], hand: 'open',
  head: head({ skin: SK, hair: FG.ash, cut: 'crop', over: (x, y) => (Math.abs(y + 9.2) < 1 && x > -2 && x < 5 ? (x > 1 && x < 4 ? ENV.glass[4] : HERO.leather[1]) : 0), mouth: SK[1] }), wN: 'flask',
  mid: (F, c) => F.part((L) => { for (let i = 0; i < 4; i++) { const q = c.T(c.g.at(c.B.T * (0.3 + i * 0.14), 1 + i)); L.rect(R(q[0]) - 1, R(q[1]) - 2, 2, 3, [FG.moss, FG.teal, EMB, HX][i][4]); } }) }, () => {
  const base = { ...B0, an: [30, 60], w: 90 };
  const lob = { loop: false, frames: [
    f(6, { ...base, an: [-20, 60], lean: -2 }), f(14, { ...base, an: [-60, 50], lean: -8, curl: -4, ht: -6, ff: [-6, 0, 16] }),
    f(3, { ...base, an: [150, -10], lean: 8, curl: 4, fn: [6, 0, 0], ff: [-5, 0, 20] }, { sm: 4 }), f(4, { ...base, an: [160, -30], wn: null, lean: 10, fn: [6, 0, 0], ff: [-5, 0, 20] }, { ev: 'flask', pt: 'hand' }),
    f(14, { ...base, an: [100, 0], wn: null, lean: 6 }), f(8, base),
  ] };
  return { castBack: hopCastOf(base, FG.moss, { ev: 'flask', up: 50, wn: null }), idle: idleOf(base), walk: walk(base, { n: 8, stride: 18, lift: 4, bob: 0.8, dur: 6 }), cast: lob, hurt: hurtOf(base), death: fallOf({ ...base, wn: null }, { ev1: 'smash' }) };
});

// ---- Astrologer: a star-strewn robe and a tall cone hat; an astrolabe in one hand; three stars thrown that bend to you
const cone = (x, y, S) => { if (inPoly(x, y, [[-5, -9.6], [5, -9.6], [-1, -24]])) { if (((x * 3 + y * 2) | 0) % 7 === 0 && y < -11) return SF[4]; return S(FG.nightblue, x, y, 0, -15, 5, 8, 0.05); } if (y > -10.4 && y < -9 && x > -6.4 && x < 6.6) return GD[3]; return 0; };
def('astrologer', { coat: FG.nightblue, sleeve: FG.nightblue, skin: SK, dress: robe(FG.nightblue, { folds: 3 }), torso: (t, s, v) => (((t * 5 + s * 13) | 0) % 11 === 0 ? SF[4] : tone(FG.nightblue, v * 0.9 + 0.1)),
  head: head({ skin: SK, hair: LN.slice(1), cut: 'long', over: cone }), wF: 'astrolabe', hand: 'open' }, () => {
  const base = { ...B0, af: [60, 40], wf: 90 };
  return { castBack: hopCastOf(base, SF, { ev: 'stars', up: 20 }), idle: idleOf(base, { a: { spin: -0.4 }, b: { spin: 0 }, c: { spin: 0.4 } }), walk: rwalk(base), cast: castOf(base, SF, { ev: 'stars', up: 20 }), hurt: hurtOf(base), death: fallOf(base) };
});

// ---- Lich Priest: a mitre over a bare skull, a black cope, a bone crook; he sends wisps of souls and steps through
// the air from one place to another (he never raises the dead: they are his already)
const skull = (x, y, S) => { if (inPoly(x, y, [[-4, -10], [4, -10], [3, -18], [0, -20], [-3, -18]])) return Math.abs(x) < 0.6 || Math.abs(y + 14) < 0.5 ? GD[4] : S(LN, x, y, 0, -14, 4, 5, 0.05); if (inE(x, y, 3.2, -6, 1.1, 1) || inE(x, y, 0.8, -6.2, 1, 1)) return HO[4]; if (Math.abs(y + 2.2) < 0.5 && x > 1 && x < 4.6 && (x | 0) % 2) return VOID; if (inE(x, y, 0.8, -5.6, 4.6, 5)) return S(PALE, x, y, 0.8, -6, 4.6, 5, 0.1); return 0; };
def('lichpriest', { k: 1.06, coat: FG.black, sleeve: FG.black, skin: PALE, glove: PALE, dress: robe(FG.black, { folds: 5, base: 3 }), torso: (t, s, v) => (Math.abs(s - 0.3) < 0.16 ? GD[t % 3 < 1 ? 4 : 3] : tone(FG.black, v * 0.8 + 0.2)), head: skull, wN: 'crook', hand: 'claw', neck: false }, () => {
  const base = sc({ ...B0, an: [40, 50], w: 160 }, 1.06);
  const fade = (d0) => [0.25, 0.5, 0.75, 0.95].map((d) => f(4, base, { o: { dissolve: d0 ? 1 - d : d } }));
  return { castBack: hopCastOf(base, HO, { ev: 'wisps', up: 10 }), idle: idleOf(base), walk: rwalk(base, { stride: 12, dur: 9 }), cast: castOf(base, HO, { ev: 'wisps', up: 10, wind: 20 }), vanish: { loop: false, frames: [f(6, { ...base, lean: -4, an: [150, 20] }), ...fade(0)] }, appear: { loop: false, frames: [...fade(1), f(8, base)] }, hurt: hurtOf(base), death: fallOf({ ...base, wn: null }, { ev1: 'wail' }) };
});

// ---- Rime Scholar: a fur-hooded robe of frost-blue; she draws a lance of ice out of the air and throws it straight
def('rimescholar', { coat: FR, sleeve: FR, skin: SK, dress: robe(FR, { base: 3 }), head: head({ skin: SK, over: (x, y, S) => { if (inPoly(x, y, [[-5.6, -1], [-6.2, -9], [-2, -13], [3.4, -12.8], [6, -8.6], [4.6, -9], [0, -9.6], [-1, -1]])) return ((x + y * 3) | 0) % 4 ? S(LN, x, y, 0, -8, 6, 6, 0.1) : LN[2]; return 0; } }), hand: 'open' }, () => {
  const base = { ...B0 };
  const lance = (L, T, g) => { const a = T(g.armN.hand), u = [1, 0]; ribbon(L, [add(a, [-4, -4]), add(a, [12, -4])], [2.4, 0.4], (s) => FR[s > 0 ? 6 : 4], { flat: true }); };
  const c = castOf(base, FR, { ev: 'lance', up: 0, wind: 18 }); c.frames[1].p.fx = [lance]; c.frames[2].p.fx = [lance];
  return { castBack: hopCastOf(base, FR, { ev: 'lance', fx: [lance] }), idle: idleOf(base), walk: rwalk(base), cast: c, hurt: hurtOf(base), death: fallOf(base) };
});

// ---- Glyph Scribe: ink-stained sleeves, a cap, a quill and an open book; he writes in the air and the letters fly
def('scribe', { coat: FG.vest, sleeve: LN, skin: SK, dress: robe(FG.vest, { folds: 3 }), head: head({ skin: SK, hair: FG.hide, cut: 'crop', over: (x, y, S) => (y < -9 && inE(x, y, 0, -9.6, 5, 2.4) ? S(FG.black.slice(1), x, y, 0, -10, 5, 2, 0) : 0) }), wN: 'quill', wF: 'book', hand: 'open' }, () => {
  const base = { ...B0, an: [60, 40], af: [70, 50], wf: 90, w: 140 };
  const write = { loop: false, frames: [
    f(6, { ...base }), ...[0, 1, 2].flatMap((i) => [f(5, { ...base, an: [110, 10 + i * 10], w: 120, lean: 2 }, { ev: i ? undefined : 'ink', pt: 'hand' }), f(5, { ...base, an: [100, 30 - i * 6], w: 160, lean: 2 }, { ev: 'glyph', pt: 'hand' })]), f(14, base),
  ] };
  return { castBack: hopCastOf(base, GD, { ev: 'glyph', up: 10 }), idle: idleOf(base), walk: rwalk(base), cast: write, hurt: hurtOf(base), death: fallOf({ ...base, wn: null, wfn: null }) };
});

// ---- Thurifer: a white alb and a tonsure; a censer on its chain swung round like a flail, leaving its smoke behind
def('thurifer', { coat: LN, sleeve: LN, skin: SK, dress: robe(LN, { base: 3, folds: 3 }), torso: (t, s, v) => (Math.abs(s - 0.3) < 0.14 ? FG.wine[3] : tone(LN, v * 0.6 + 0.4)), head: head({ skin: SK, hair: FG.hide, cut: 'crop', over: (x, y, S) => (y < -10 && inE(x, y, 0.8, -6.2, 4.6, 5.4) ? S(SK, x, y, 0.8, -6.2, 4.6, 5.4, 0.1) : 0) }), wN: 'censer', hand: 'open' }, () => {
  const base = { ...B0, an: [10, 20], w: 10 };
  const swing = { loop: false, frames: [
    f(6, { ...base, an: [-40, 30], w: 300 }), f(10, { ...base, an: [-60, 40], w: 250, lean: -6, ht: -4 }),
    f(3, { ...base, an: [60, 20], w: 140, lean: 6, fn: [6, 0, 0], ff: [-5, 0, 16] }, { sm: 5, hit: true }), f(3, { ...base, an: [100, 10], w: 100, lean: 10, fn: [6, 0, 0], ff: [-5, 0, 18] }, { hit: true, ev: 'smoke', pt: 'tip' }),
    f(4, { ...base, an: [120, 20], w: 60, lean: 8 }, { sm: 4 }), f(14, { ...base, an: [40, 20], w: 20, lean: 4 }), f(6, base),
  ] };
  return { idle: { loop: true, frames: [0, 1, 2, 3].map((i) => f(10, { ...base, w: [0, 20, 0, -20][i] + 10 })) }, walk: rwalk(base), cast: swing, hurt: hurtOf(base), death: fallOf({ ...base, wn: null }) };
});

// ---- Stormcaller: wild hair, a storm-grey robe, a staff tipped with a charged orb; he points, a mark sparks on the floor
// where you stand, and the bolt comes down on it
def('stormcaller', { coat: STM, sleeve: STM, skin: SK, dress: robe(STM, { folds: 5 }), head: head({ skin: SK, hair: LN.slice(1), cut: 'wig', mouth: SK[1] }), wN: 'staff', hand: 'fist' }, () => {
  const base = { ...B0, an: [30, 30], w: 170, orb: STM };
  return { castBack: hopCastOf(base, STM, { ev: 'call', up: 60, c: { w: 160 } }), idle: idleOf(base), walk: rwalk(base), cast: castOf({ ...base }, STM, { ev: 'call', up: 60, a: { w: 180 }, b: { w: 190 }, c: { w: 160 }, e: { w: 170 } }), hurt: hurtOf(base), death: fallOf({ ...base, wn: null }) };
});

// ---- Haemomancer: a blood-red cowl, a ritual knife; she cuts her palm and spikes of blood burst up along the floor
def('haemomancer', { coat: FG.wine, sleeve: FG.wine, skin: SK, dress: robe(FG.wine, { folds: 4, base: 1 }), head: head({ skin: SK, over: hood(FG.wine, { dark: 1, eyes: BL[3] }) }), wN: 'knife', hand: 'open' }, () => {
  const base = { ...B0, an: [40, 50], af: [40, 60], w: 160 };
  const cut = { loop: false, frames: [
    f(8, { ...base, an: [70, 60], af: [60, 50], w: 200 }), f(16, { ...base, an: [80, 70], af: [60, 40], w: 230, lean: 6, ht: 10 }, { ev: 'cut', pt: 'handF' }),
    f(3, { ...base, hip: [2, 18], lean: 40, curl: 16, an: [30, 30], af: [20, 10], fn: [8, 0, 0], ff: [-8, 0.5, 0, 1] }, { ev: 'spikes', pt: 'handF' }),
    f(24, { ...base, hip: [2, 18], lean: 42, curl: 16, an: [30, 30], af: [16, 10], fn: [8, 0, 0], ff: [-8, 0.5, 0, 1] }), f(10, base),
  ] };
  return { castBack: hopCastOf(base, BL, { ev: 'spikes', up: -50 }), idle: idleOf(base), walk: rwalk(base), cast: cut, hurt: hurtOf(base), death: fallOf(base) };
});

// ---- Illusionist: a teal domino and a half-mask; he throws two of himself into the room (they burst like soap when
// struck) and casts from behind them
def('illusionist', { coat: FG.teal, sleeve: FG.teal, skin: SK, cape: (L, g, T, p) => { const a = g.at(16, -2), sw = p.sway || 0; ribbon(L, [T(a), T(add(a, [-5 - sw, 14])), T(add(a, [-8 - sw * 1.5, 28]))], [7, 11, 13], (s) => FG.wine[s < -0.3 ? 1 : 2], { flat: true }); },
  legs: FG.black, foot: ['shoe', FG.black.slice(1, 5)], vest: FG.teal, buttons: 1, head: head({ skin: SK, hair: FG.black.slice(1), cut: 'crop', over: (x, y) => (y > -8.6 && y < -4.4 && x > 0.4 && x < 5.8 ? (Math.abs(y + 6.4) < 0.6 && x > 2.4 && x < 4 ? VOID : LN[4]) : 0) }), hand: 'open' }, () => {
  const base = { ...B0, an: [30, 60], af: [20, 70] };
  const split = castOf(base, FG.teal, { ev: 'split', up: 60 });
  return { castBack: hopCastOf(base, FG.teal, { ev: 'mote' }), idle: idleOf(base), walk: rwalk(base, { stride: 18, dur: 6 }), cast: castOf(base, FG.teal, { ev: 'mote', up: 0 }), split, hurt: hurtOf(base), death: fallOf(base) };
});

// ---- Apprentice: a moss-green robe too big for him, a short wand of a staff; a spark of a spell, and he runs
def('apprentice', { k: 0.9, coat: FG.moss, sleeve: FG.moss, skin: SK, dress: robe(FG.moss, { base: 2 }), head: head({ k: 0.9, skin: SK, hair: FG.mustard, cut: 'bob' }), wN: 'staff', hand: 'fist' }, () => {
  const base = sc({ ...B0, an: [30, 30], w: 170, orb: FG.mustard }, 0.9);
  return { castBack: hopCastOf(base, FG.mustard, { ev: 'spark' }), idle: idleOf(base, { d: 10 }), walk: rwalk(base, { stride: 16, dur: 5 }), cast: castOf(base, FG.mustard, { ev: 'spark', up: 0, wind: 22 }), hurt: hurtOf(base), death: fallOf({ ...base, wn: null }) };
});

// ---- Crow Augur: a black feathered cloak and a beaked mask; she throws up her arms and crows come off her sleeves
const beak = (x, y, S) => { if (inPoly(x, y, [[2, -8], [10, -5], [2, -3.4]])) return S(FG.black.slice(2), x, y, 5, -6, 5, 2, 0.1); if (Math.abs(x - 3) < 0.7 && Math.abs(y + 7.6) < 0.6) return GD[5]; if (inE(x, y, 0.4, -6.4, 5, 6)) return ((x * 2 + y) | 0) % 3 ? S(FG.black, x, y, 0, -6, 5, 6, 0.05) : FG.black[1]; return 0; };
def('augur', { coat: FG.black, sleeve: FG.black, skin: SK, glove: FG.black.slice(1), dress: robe(FG.black, { folds: 6 }), cape: (L, g, T, p) => { const a = g.at(16, -2), sw = p.sway || 0; ribbon(L, [T(a), T(add(a, [-4 - sw, 16])), T(add(a, [-7 - sw, 30]))], [9, 13, 12], (s, u, x, y) => (((x + y * 2) >> 1) % 3 ? FG.black[2] : FG.black[1]), { flat: true }); },
  head: beak, hand: 'claw' }, () => {
  const base = { ...B0 };
  const call = { loop: false, frames: [
    f(8, { ...base, an: [10, 60], af: [0, 60], lean: 6, curl: 6 }), f(16, { ...base, an: [-10, 40], af: [-20, 40], lean: 14, curl: 12, ht: 10 }),
    f(3, { ...base, an: [160, 10], af: [170, 10], lean: -8, curl: -6, ht: -16 }, { ev: 'crows', pt: 'hand' }), f(16, { ...base, an: [150, 10], af: [165, 10], lean: -6, ht: -12 }), f(8, base),
  ] };
  return { castBack: hopCastOf(base, FG.black, { ev: 'crows', up: 70, both: 1 }), idle: idleOf(base), walk: rwalk(base), cast: call, hurt: hurtOf(base), death: fallOf(base, { ev1: 'feathers' }) };
});

// ------------------------------------------------------------------------------------------------ the air
// every caster that walks jumps and lands (tools/art/foes/_garrison.mjs airOf), the robe hanging from the knees; the
// witch flies and has none
for (const id of Object.keys(KINDS)) if (id !== 'witch') KINDS[id] = withAir(KINDS[id], { tuck: id === 'apprentice' ? 1.15 : 0.9 });

// ------------------------------------------------------------------------------------------------ the spells
const orbShot = (Rm, r = 3.4) => frames(4, (L, c, i) => { orbAt(L, c, r + (i % 2) * 0.6, Rm); const t = add(c, [[-4, 0], [-3, 2], [-4, 0], [-3, -2]][i], 1); L.rect(R(t[0]) - 1, R(t[1]) - 1, 2, 2, Rm[Rm.length - 2]); }, 16);
const crawl = frames(4, (L, c, i) => { for (let j = 0; j < 3; j++) { const x = c[0] - 5 + j * 4, h = [8, 12, 9, 11][(i + j) % 4]; L.ellipse(x, c[1] - h / 2, 2.6, h / 2, (xx, y, a, b) => ENV.flame[b < -0.5 ? 5 : Math.abs(a) > 0.6 ? 2 : 3 + ((i + j) & 1)]); } }, 24, { oy: 22 });
const sigil = frames(3, (L, c, i) => { const r = 9 + i; for (let a = 0; a < 360; a += 8) { const t = (a * Math.PI) / 180, x = c[0] + Math.cos(t) * r, y = c[1] + Math.sin(t) * r * 0.3; L.rect(R(x), R(y), 2, 1, HX[i === 2 ? 5 : 4]); } for (let a = 0; a < 360; a += 72) { const t = ((a + i * 24) * Math.PI) / 180; L.rect(R(c[0] + Math.cos(t) * 5) - 1, R(c[1] + Math.sin(t) * 1.5), 2, 1, HX[5]); } }, 32, { oy: 16 });
const pillar = frames(5, (L, c, i) => { const w = [3, 7, 9, 7, 3][i], h = [20, 56, 64, 60, 40][i]; for (let y = 0; y < h; y++) for (let x = -w; x <= w; x++) { const e = Math.abs(x) / w; if (i > 2 && hash(x >> 1, y >> 1) < (i - 2) * 0.3) continue; L.px(c[0] + x, c[1] - y, HX[e > 0.7 ? 3 : e > 0.3 ? 4 : 5]); } }, 72, { oy: 70 });
const flask = frames(6, (L, c, i) => { const a = (i / 6) * Math.PI * 2, u = [Math.cos(a), Math.sin(a)]; L.ellipse(c[0], c[1], 2.6, 2.6, (x, y, aa, b) => (b < -0.4 ? FG.teal[4] : FG.moss[aa > 0.2 ? 4 : 3])); const n = add(c, u, 3.4); L.rect(R(n[0]) - 1, R(n[1]) - 1, 2, 2, ENV.glass[3]); }, 14);
const splash = frames(4, (L, c, i) => { const w = [6, 12, 14, 14][i]; L.ellipse(c[0], c[1] - 1, w, 2, (x, y, a, b) => FG.moss[b < 0 ? 4 : 3]); if (i < 2) for (let j = 0; j < 4; j++) L.rect(c[0] - 8 + j * 5, c[1] - 4 - ((i + j) % 3) * 3, 2, 2, FG.moss[5] ?? FG.moss[4]); if (i > 1) for (let j = 0; j < 3; j++) L.rect(c[0] - 6 + j * 6, c[1] - 3 - ((i + j) & 1), 2, 2, FG.moss[4]); }, 36, { oy: 26 });
const star = frames(4, (L, c, i) => { const r = [4, 5, 4, 3][i]; for (let k = 0; k < 4; k++) { const a = (k * Math.PI) / 2 + i * 0.2, u = [Math.cos(a), Math.sin(a)]; ribbon(L, [c, add(c, u, r)], [2.4, 0.6], () => SF[4], { flat: true }); } L.rect(c[0] - 1, c[1] - 1, 3, 3, SF[4]); L.px(c[0], c[1], LN[4]); }, 16);
const wisp = frames(4, (L, c, i) => { L.ellipse(c[0], c[1], 3, 3.6, (x, y, a, b) => HO[b < -0.3 ? 4 : 3]); for (let j = 0; j < 3; j++) { const t = add(c, [-3 - j * 2, 2 + Math.sin(i + j) * 2]); L.rect(R(t[0]) - 1, R(t[1]), 2, 2, HO[2]); } L.px(c[0] + 1, c[1] - 1, VOID); }, 18);
const lance = angles(16, (L, c, u) => { const n = perp(u), a = add(c, u, -8), b = add(c, u, 8); ribbon(L, [a, b], [2.6, 0.5], (s) => FR[s > 0 ? 6 : 4], { flat: true }); dot(L, add(a, n, 1), FR[3]); }, 24);
const GLY = ['010111010101111', '111101111100100', '101010111010101', '110011110011110'];
const glyph = frames(4, (L, c, i) => { const g = GLY[i]; for (let k = 0; k < 15; k++) if (g[k] === '1') L.rect(c[0] - 3 + (k % 3) * 2, c[1] - 5 + ((k / 3) | 0) * 2, 2, 2, GD[(k + i) % 3 ? 4 : 5]); }, 16);
const smoke = frames(4, (L, c, i) => { for (let j = 0; j < 5; j++) { const q = add(c, [Math.cos(j * 1.3 + i * 0.3) * (4 + i * 2), -i * 2 + Math.sin(j * 2.1) * (3 + i)]); L.ellipse(q[0], q[1], 3.6 - i * 0.4, 3 - i * 0.3, (x, y, a, b) => FG.ash[i > 2 ? 2 : b < 0 ? 4 : 3]); } }, 36);
const mark = frames(2, (L, c, i) => { for (let a = 0; a < 360; a += 45) { const t = ((a + i * 22) * Math.PI) / 180; L.rect(R(c[0] + Math.cos(t) * 6), R(c[1] + Math.sin(t) * 2), 2, 1, STM[4]); } L.rect(c[0] - 1, c[1] - 1, 2, 2, STM[4]); }, 20, { oy: 12 });
const bolt = [0, 1, 2].map((i) => { const Fr = new Frame(40, 170, 20, 160), c = [20, 160]; Fr.part((L) => { let x = c[0]; for (let y = c[1] - 150; y < c[1]; y += 6) { const nx = c[0] + (hash(y >> 3, i + 2) - 0.5) * 14 * (i === 2 ? 0.5 : 1); L.line(R(x), y, R(nx), y + 6, STM[4]); L.line(R(x) + 1, y, R(nx) + 1, y + 6, STM[3]); if (i === 1) L.line(R(x) - 1, y, R(nx) - 1, y + 6, STM[3]); x = nx; } L.ellipse(c[0], c[1] - 2, 8, 3, () => STM[4]); }); Fr.finish({ selout: false }); return { img: Fr.img, ox: Fr.ox, oy: Fr.oy }; });
const spike = frames(5, (L, c, i) => { const h = [6, 16, 22, 18, 8][i]; for (const [dx, k] of [[-4, 0.6], [0, 1], [4, 0.7]]) { const t = [c[0] + dx, c[1] - h * k]; L.poly([[c[0] + dx - 2.4, c[1]], t, [c[0] + dx + 2.4, c[1]]], (x) => BL[x < c[0] + dx ? 2 : 3]); L.px(R(t[0]), R(t[1]) + 1, BL[3]); } }, 30, { oy: 26 });
const crow = angles(16, (L, c, u, i) => { const n = perp(u), flap = i % 2; L.ellipse(c[0], c[1], 3.6, 2.4, () => FG.black[2]); const hd = add(c, u, 3.4); L.rect(R(hd[0]) - 1, R(hd[1]) - 1, 3, 3, FG.black[1]); const bk = add(hd, u, 2.4); L.rect(R(bk[0]), R(bk[1]), 2, 1, GD[3]); for (const s of [-1, 1]) { const w = add(add(c, n, s * (flap ? 6 : 3)), u, flap ? -1 : -3); ribbon(L, [c, w], [3, 1], () => FG.black[s > 0 ? 3 : 1], { flat: true }); } }, 24);
const motes = orbShot(FG.teal), hexb = orbShot(HX), sparkb = orbShot(FG.mustard, 2.4);

export function bake() {
  return keepTones(bakeFamily('cs', KINDS, new Atlas(1024), { shots: { hex: hexb, crawl, sigil, pillar, flask, splash, star, wisp, lance, glyph, smoke, mark, bolt, spike, crow, mote: motes, spark: sparkb } }));
}
if (process.argv[1] && process.argv[1].endsWith('casters.mjs')) {
  const { preview, atlas } = bake(), out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/foes_garrison/', only = process.argv[2];
  if (process.argv[3] === 'z') zoom(preview, JSON.parse(process.argv[4]), `${out}zoom.png`, +(process.argv[5] || 5)); else contact(preview.filter((p) => !only || only === 'all' || p.kind === only || p.kind.startsWith('~')), `${out}sheet_casters${only ? '_' + only : ''}.png`, { scale: +(process.argv[3] || 3) });
  const b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
}
