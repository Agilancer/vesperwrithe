// The Gallows Road's thieves (atlas foe_rogues; behaviour in src/foes/rogues.js): the men who took the woodcutters'
// camp. A footpad with a cudgel brought down from over his shoulder, a hedge-knife who throws overhand from a belt of
// blades, a cutpurse who darts in, takes his gold and runs, and a poacher who kneels to aim his crossbow. Cloth bodies
// on the garrison's rig (tools/art/foes/_folk.mjs person), in the wood's greens and the road's leathers.
import { FG, ENV, HERO, GORE, clamp, lerp, hash, ribbon, dir, add, sub, R, unit, perp, mid, tone, round, flat, seg, dot, inE, inPoly, f, walk, haft, bakeFamily, angles, frames, contact, zoom } from './_garrison.mjs';
import { person, head, STANDF, idleOf, hurtOf, fallOf, drawWith, cyc, syc, sc } from './_folk.mjs';
import { Atlas } from '../px.mjs';
import { ZOMBIE as Z } from '../palette.mjs';

const SK = HERO.skin, LE = HERO.leather, WD = ENV.wood, MO = FG.moss, ST = FG.steel, IR = ENV.iron;
const DK = FG.black, RAG = Z.ragB, HID = FG.hide;

// ------------------------------------------------------------------------------------------------ what they carry
const W = {
  // a knotted cudgel of blackthorn, thick at the head
  cudgel(F, h, u, n) { F.part((L) => { haft(L, h, u, 3, 12, 2.4, WD, { i: 3 }); ribbon(L, [add(h, u, 9), add(h, u, 17)], [3.6, 4.6], (s, uu) => WD[s > 0.35 ? 4 : s < -0.4 ? 1 : uu > 5 && uu < 6.5 ? 1 : 2]); for (const k of [11, 14]) dot(L, add(add(h, u, k), n, 2.4), WD[1]); }); },
  // a throwing knife held by the blade's spine, point up
  knife(F, h, u, n) { F.part((L) => { haft(L, h, u, 2, 1, 1.6, LE, { i: 3 }); ribbon(L, [add(h, u, 1.5), add(add(h, u, 8), n, 0.6)], [2, 0.4], (s) => (s > 0.2 ? ST[5] : ST[3]), { flat: true }); }); },
  // the poacher's crossbow: a stock along the forearm, the prod across its nose, the string drawn back
  xbow(F, h, u, n, p) { F.part((L) => {
    const a = add(h, u, -7), b = add(h, u, 9); seg(L, a, b, 2.4, 2, flat(WD, 3, { hi: 0.2, lo: 0.4 }), { flat: true });
    const nose = add(h, u, 8), arm = p.spent ? 5.2 : 6, bend = p.spent ? 1.2 : 2.6;
    for (const s of [-1, 1]) ribbon(L, [nose, add(add(nose, n, s * arm), u, -bend)], [1.6, 1], (q) => IR[q > 0 ? 4 : 2], { flat: true });
    const str = p.spent ? add(h, u, 6.5) : add(h, u, -1);
    for (const s of [-1, 1]) { const tip = add(add(nose, n, s * arm), u, -bend); L.line(R(tip[0]), R(tip[1]), R(str[0]), R(str[1]), ENV.wax[1]); }
    if (!p.spent) ribbon(L, [str, add(nose, u, 2)], [1, 1], () => WD[1], { flat: true });   // the bolt in its groove
  }); },
  // the cutpurse's little blade and, once he has it, the purse
  purse(F, h, u, n) { F.part((L) => { const c = add(h, [0, 2.4]); L.ellipse(c[0], c[1], 2.6, 3, (x, y, a, b) => (b < -0.55 ? LE[1] : LE[a > 0.2 ? 4 : 3])); dot(L, add(c, [0, -2.6]), ENV.gold[4]); }); },
};
const REACH = { cudgel: 17, knife: 8, xbow: 9 };

// ------------------------------------------------------------------------------------------------ heads
// a hood drawn forward over a masked face: only the eyes show
const hood = (Rm, o = {}) => (x, y, S) => {
  if (inPoly(x, y, [[-5.6, -1], [-6.2, -8.4], [-3, -12.8], [2.8, -13], [6, -9], [6.6, -3], [4.6, -1.4], [4.4, -7.4], [0, -8.2], [-0.6, -1]])) return S(Rm, x, y, 0, -7, 6, 7, 0.05);
  if (o.mask && x > 0 && x < 4.4 && y > -8.2 && y < -1.4) { if (Math.abs(y + 5.6) < 0.6 && x > 1.6 && x < 3.8) return o.eyes || SK[2]; return y > -5 ? S(o.mask, x, y, 2, -3, 3, 3, 0) : S(SK, x, y, 2, -6, 3, 3, -0.1); }
  return 0;
};
// a soft cap over cropped hair, the face bare
const cap = (Rm) => (x, y, S) => { if (inE(x, y, 0.4, -9, 5.4, 3.2) && y < -8) return S(Rm, x, y, 0.4, -10, 5.4, 3, 0.05); if (inE(x, y, -4.6, -9.6, 2, 1.6)) return S(Rm, x, y, -4.6, -10, 2, 1.6, 0); return 0; };
// a wide-brimmed felt hat
const brim = (Rm) => (x, y, S) => { if (y > -10.4 && y < -8.8 && x > -7.4 && x < 8.6) return S(Rm, x, y, 0, -9.6, 8, 1, 0.08); if (inE(x, y, 0.4, -11.2, 4.6, 3) && y < -9.6) return S(Rm, x, y, 0.4, -12, 4.6, 3, 0.05); return 0; };

// ------------------------------------------------------------------------------------------------ the kinds
const KINDS = {};
const def = (id, cfg, anims, more = {}) => { const look = person({ weapons: W, reach: REACH, ...cfg }); KINDS[id] = { look, anims: () => anims(look), draw: (p, o) => drawWith(look, p, o), ...more }; };
const B0 = { ...STANDF, an: [16, 40], af: [-4, 36], w: 130, lean: 4 };
const tread = (base, o = {}) => walk(base, { n: 8, stride: o.stride ?? 18, lift: o.lift ?? 4, bob: o.bob ?? 0.8, dur: o.dur ?? 6, fx: (ph) => ({ sway: syc(ph) * 2, an: [base.an[0] - cyc(ph) * 14, base.an[1]], af: [base.af[0] + cyc(ph) * 16, base.af[1]], ...(o.fx ? o.fx(ph) : {}) }) });
// a cloak hanging from the shoulders behind, swinging with his stride (p.sway)
const cloak = (Rm, len = 20) => (L, g, T, p) => { const a = g.at(15, -3), sw = p.sway || 0, b = [a[0] - 5 - sw * 1.5 - (p.flap || 0), a[1] + len]; ribbon(L, [T(a), T(mid(a, b, 0.5)), T(b)], [7, 9, 8], (s, u, x, y) => (u > len - 2 && hash(x >> 1, 7) > 0.6 ? 0 : Rm[s < -0.3 ? 1 : s > 0.45 ? 3 : 2]), { flat: true }); };

// ---- Gallows Footpad: hooded and masked, a leather jerkin, a blackthorn cudgel. He comes on with it on his shoulder,
// raises it back over his head (the tell), and brings it down in front of him with all his weight; it rebounds.
def('footpad', { coat: LE, sleeve: MO, skin: SK, legs: DK, foot: ['boot', LE.slice(0, 4)], belt: HID, hand: 'fist', glove: LE,
  head: head({ skin: SK, over: hood(MO, { mask: RAG, eyes: SK[3] }) }), cape: cloak(MO, 18), wN: 'cudgel' }, () => {
  const base = { ...B0, an: [150, -60], w: 200, af: [-10, 40] };   // the cudgel over his shoulder
  const swing = { loop: false, frames: [
    f(8, { ...base, an: [170, -40], w: 215, lean: -4, curl: -4, ht: -6, ff: [-6, 0, 10] }),
    f(14, { ...base, an: [190, -30], w: 235, af: [140, 30], lean: -12, curl: -8, ht: -10, fn: [5, 0, 0], ff: [-7, 0, 16], sway: 3 }),          // held up and back: the tell
    f(3, { ...base, hip: [2, 25], an: [120, -20], w: 120, af: [60, 30], lean: 10, curl: 6, fn: [8, 0, 0], ff: [-6, 0, 20], ht: 6, sway: -2 }, { sm: 6 }),
    f(3, { ...base, hip: [4, 23], an: [70, 10], w: 70, af: [50, 20], lean: 22, curl: 12, fn: [10, 0, 0], ff: [-6, 0, 24], ht: 10, sway: -3 }, { sm: 6, hit: true, ev: 'thud', pt: 'tip', adv: 4 }),
    f(10, { ...base, hip: [4, 22.5], an: [50, 16], w: 40, af: [40, 20], lean: 24, curl: 12, fn: [10, 0, 0], ff: [-6, 0, 24], ht: 10 }),
    f(8, { ...base, hip: [2, 24.5], an: [80, 10], w: 110, af: [10, 30], lean: 12, curl: 4, fn: [8, 0, 0], ff: [-5, 0, 10] }),
    f(8, base),
  ] };
  return { idle: idleOf(base), walk: tread(base, { fx: () => ({ an: [150, -60] }) }), attack: swing, hurt: hurtOf(base), death: fallOf({ ...base, wn: null }) };
});

// ---- Hedge-Knife: a long grey cloak and a bandolier of knives. He keeps his distance; the throw comes from behind his
// head, overhand, the far arm thrown out ahead for the aim
def('hedgeknife', { coat: DK, sleeve: DK, skin: SK, legs: LE, foot: ['boot', LE.slice(0, 4)], hand: 'fist', glove: LE,
  head: head({ skin: SK, hair: Z.hair, cut: 'crop', over: hood(FG.ash, { mask: null }), eye: 'dot' }), cape: cloak(FG.ash, 22), wN: 'knife',
  mid: (F, c) => F.part((L) => { for (let i = 0; i < 5; i++) { const q = c.T(c.g.at(c.B.T * (0.2 + i * 0.13), 2.6 - i * 0.6)); L.rect(R(q[0]), R(q[1]) - 1, 1, 3, ST[4]); L.px(R(q[0]), R(q[1]) + 2, LE[2]); } }) }, () => {
  const base = { ...B0, an: [10, 50], w: 160, af: [-10, 40] };
  const throwK = { loop: false, frames: [
    f(6, { ...base, an: [-20, 120], w: 200, af: [60, 10], lean: -2 }),
    f(12, { ...base, an: [-40, 140], w: 210, af: [90, 0], lean: -10, curl: -6, ht: -8, fn: [5, 0, 0], ff: [-7, 0, 16], sway: 2 }),   // the arm cocked behind his head
    f(3, { ...base, an: [150, -20], w: 100, af: [-10, 40], lean: 12, curl: 6, fn: [8, 0, 0], ff: [-6, 0, 22], ht: 6, sway: -2 }, { sm: 4 }),
    f(3, { ...base, an: [110, 0], wn: null, af: [-20, 40], lean: 16, curl: 8, fn: [8, 0, 0], ff: [-6, 0, 22], ht: 6 }, { ev: 'knife', pt: 'hand' }),
    f(14, { ...base, an: [90, 10], wn: null, af: [-20, 40], lean: 12, curl: 4, fn: [8, 0, 0], ff: [-6, 0, 16] }),
    f(6, base),
  ] };
  // a backward hop to open the distance again
  const hop = { loop: false, frames: [f(4, { ...base, hip: [0, 23], lean: 14, curl: 6, fn: [4, 0, 0], ff: [-4, 0, 0] }), f(10, { ...base, hip: [0, 30], lean: -8, fn: [6, 6, -10], ff: [-2, 4, 0], an: [40, 40], af: [-40, 40], air: 1 }), f(4, { ...base, hip: [0, 23], lean: 10 })] };
  return { idle: idleOf(base), walk: tread(base, { stride: 16 }), attack: throwK, hop, hurt: hurtOf(base), death: fallOf({ ...base, wn: null }) };
});

// ---- Cutpurse: a boy in a cap, quick and thin. He runs at you bent low, a hand out for your purse; he takes it and
// runs with it held high (kill him and it falls)
def('waylayer', { k: 0.88, coat: RAG, sleeve: RAG, skin: SK, legs: HID, foot: ['shoe', LE.slice(0, 4)], hand: 'open', glove: SK,
  head: head({ skin: SK, hair: HERO.hair, cut: 'crop', over: cap(FG.mustard) }) }, () => {
  const base = sc({ ...B0, an: [20, 50], af: [-10, 40], lean: 6, wn: null }, 0.88);
  const run = walk({ ...base, lean: 22, curl: 6 }, { n: 6, stride: 26, lift: 6, bob: 1.4, dur: 4, fx: (ph) => ({ an: [60 - cyc(ph) * 50, 70], af: [-30 + cyc(ph) * 50, 70], sway: syc(ph) * 2 }) });
  const flee = walk({ ...base, lean: 18, curl: 4, wn: 'purse', an: [170, 0], w: 90 }, { n: 6, stride: 26, lift: 6, bob: 1.4, dur: 4, fx: (ph) => ({ af: [-30 + cyc(ph) * 50, 70], sway: syc(ph) * 2 }) });
  const snatch = { loop: false, frames: [
    f(5, { ...base, hip: [0, 20], lean: 30, curl: 10, an: [60, 10], af: [-40, 50], fn: [6, 0, 0], ff: [-8, 0, 20] }),
    f(3, { ...base, hip: [4, 19], lean: 40, curl: 14, an: [86, -4], af: [-50, 50], fn: [12, 0, 0], ff: [-10, 0, 24], hn: 'claw' }, { hit: [4, -30, 16, 26], ev: 'grab', pt: 'hand', adv: 6 }),
    f(8, { ...base, hip: [2, 21], lean: 26, curl: 8, an: [140, 20], af: [-40, 50], wn: 'purse', w: 90, fn: [9, 0, 0], ff: [-8, 0, 20] }),
  ] };
  return { idle: idleOf(base), walk: run, run, flee, attack: snatch, hurt: hurtOf(base), death: fallOf(base) };
});

// ---- Poacher: a felt hat, a hide jerkin, a crossbow. He kneels to shoot (the tell: the stock comes up to his cheek),
// and stands to span it again
def('poacher', { coat: HID, sleeve: MO, skin: SK, legs: DK, foot: ['boot', LE.slice(0, 4)], hand: 'fist', glove: LE, belt: LE,
  head: head({ skin: SK, hair: Z.hair, cut: 'crop', over: brim(MO) }), wN: 'xbow',
  back: (F, c) => F.part((L) => { const q = c.T(c.g.at(c.B.T * 0.3, -5)); for (let i = 0; i < 3; i++) { L.rect(R(q[0]) - 1 + i * 2, R(q[1]) - 9, 1, 10, WD[2]); L.px(R(q[0]) - 1 + i * 2, R(q[1]) - 10, MO[3]); } L.rect(R(q[0]) - 2, R(q[1]), 6, 6, LE[2]); }) }, () => {
  const base = { ...B0, an: [40, 50], w: 120, af: [60, 40] };
  const kneel = { ...base, hip: [-2, 15], lean: 8, curl: 4, fn: [7, 9, -30], ff: [-6, 0.5, 40], an: [86, 4], w: 92, af: [96, 12], afT: undefined, ht: 4 };
  const shoot = { loop: false, frames: [
    f(6, { ...base, hip: [-1, 20], lean: 10, fn: [6, 4, -10], ff: [-5, 0, 20] }),
    f(18, kneel),                                                                     // the aim
    f(3, { ...kneel, an: [84, 4], w: 88, spent: 1, ht: 0 }, { ev: 'bolt', pt: 'tip' }),
    f(16, { ...kneel, an: [80, 4], w: 84, spent: 1, lean: 4, ht: -4 }),
    f(8, { ...base, hip: [-1, 20], lean: 10, fn: [6, 4, -10], ff: [-5, 0, 20], spent: 1 }),
  ] };
  const reload = { loop: false, frames: [f(8, { ...base, an: [10, 30], w: 0, spent: 1, lean: 16, curl: 10 }), f(14, { ...base, an: [0, 20], w: -10, af: [10, 10], spent: 1, lean: 24, curl: 14, ht: 10 }), f(8, { ...base, an: [20, 40], w: 60, lean: 10 })] };
  return { idle: idleOf(base), walk: tread(base, { stride: 16 }), attack: shoot, reload, hurt: hurtOf(base), death: fallOf({ ...base, wn: null }) };
});

// ------------------------------------------------------------------------------------------------ what they throw
const knife = angles(16, (L, c, u) => { const n = perp(u); ribbon(L, [add(c, u, -4), add(c, u, -1)], [1.6, 1.6], () => LE[3], { flat: true }); ribbon(L, [add(c, u, -1), add(c, u, 5)], [2, 0.4], (s) => (s > 0 ? ST[5] : ST[3]), { flat: true }); }, 16);
const bolt = angles(16, (L, c, u) => { ribbon(L, [add(c, u, -6), add(c, u, 4)], [1, 1], () => WD[3], { flat: true }); ribbon(L, [add(c, u, 3), add(c, u, 6)], [2, 0.4], () => IR[4], { flat: true }); for (const s of [-1, 1]) L.px(R(add(add(c, u, -6), perp(u), s)[0]), R(add(add(c, u, -6), perp(u), s)[1]), MO[4]); }, 18);
const coins = frames(4, (L, c, i) => { L.ellipse(c[0], c[1], [3, 2, 1, 2][i], 3, (x, y, a, b) => ENV.gold[b < -0.3 ? 5 : a > 0.3 ? 2 : 4]); }, 10);

export function bake() { return bakeFamily('rg', KINDS, new Atlas(1024), { shots: { knife, bolt, coin: coins } }); }
if (process.argv[1] && process.argv[1].endsWith('rogues.mjs')) {
  const { preview, atlas } = bake(), out = process.env.OUT || '/tmp/claude-0/s/590596291414/scratchpad/woods/', only = process.argv[2];
  contact(preview.filter((p) => !only || p.kind === only || p.kind.startsWith('~')), `${out}sheet_rogues${only ? '_' + only : ''}.png`, { scale: 3 });
  const b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
}
