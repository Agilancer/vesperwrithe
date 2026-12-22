// What his harness does to the air round him (src/coat.js makes the looks and repaints the cloth): which coat, boots and
// scarf are SHOWN on him (the Outfit page of the book may show another piece he owns in place of the one he wears, for
// its look alone), the glow a living coat throws on the wall behind him, what it sheds (embers, frost, petals, sparks),
// what his boots strike from the floor, and the colours of the afterimages such a coat leaves.
import { G, rnd, irnd } from './state.js';
import { daisLift } from './wayring.js';
import { ART, canvasOf } from './assets.js';
import { setPalette, coatLookOf, bootLookOf, hexOf } from './coat.js';

// ---- what is shown. `G.wear = { armour, boots, scarf }` (or ?coat=<id>&boots=<id>&scarf=<id>) shows a piece he need not own, for trying them.
const Q = typeof location !== 'undefined' ? new URLSearchParams(location.search) : null, QK = { armour: 'coat', boots: 'boots', scarf: 'scarf' };
export const OUTFIT = ['scarf', 'armour', 'boots'];
export function shownId(slot, s = G.save) {
  const t = (G.wear && G.wear[slot]) || (Q && Q.get(QK[slot])); if (t) return t === 'own' ? null : t;
  if (!s) return null; const o = s.outfit && s.outfit[slot];
  if (o === 'own') return null; if (o && s.items.includes(o)) return o; return s.eq[slot] || null;
}
const ready = () => { if (!ART.palette) return false; setPalette(ART.palette); return true; };
export const coatShown = () => (ready() ? coatLookOf(shownId('armour')) : null), bootsShown = () => (ready() ? bootLookOf(shownId('boots')) : null);

// ---- particles: the game's own (src/fx.js G.parts): g is their weight (0 hangs, below 0 rises), soft ones die on the floor.
// Every one has a SHAPE of three to six pixels (rows of [dx, dy, width]): a spark is a small cross, an ember a
// diamond, a flake a slanted pair, a feather a slanted three, a petal and a coin a block with a corner off. Never a lone pixel.
const SH = { cross: [[1, 0], [0, 1, 3], [1, 2]], diamond: [[1, 0], [0, 1, 3], [0, 2, 3], [1, 3]], flake: [[0, 0, 2], [1, 1, 2]], feather: [[2, 0, 2], [1, 1, 2], [0, 2, 2]], petal: [[0, 0, 2], [0, 1, 3], [1, 2, 2]], coin: [[0, 0, 2], [0, 1, 3], [0, 2, 3], [1, 3, 2]],
  bar: [[0, 0, 4], [0, 1, 4]], puff: [[1, 0, 2], [0, 1, 4], [1, 2, 3]], drop: [[0, 0, 2], [0, 1, 2], [0, 2, 2]], wisp: [[0, 0, 2], [1, 1, 2], [1, 2, 2], [0, 3, 2]], glint: [[1, 0], [1, 1], [0, 2, 3], [1, 3], [1, 4]] };
const mote = (sh, x, y, vx, vy, c, life, g, soft = true) => { if (G.parts.length < 480) G.parts.push({ x, y, vx, vy, c, s: 2, sh: SH[sh], life, g, soft }); };
const col = (ramp, a, b) => hexOf(ramp, irnd(a, b), 6);
// the way he goes, 0 while he stands: there is no wind in the castle, so a petal falls straight from him unless he is moving
const goes = (p) => (Math.abs(p.vx) > 0.8 || !p.onGround ? p.face : 0);
const COAT_MOTES = {
  // [every n ticks when it is the whole show, when it is a touch of it, how one is made at a point on the hem]
  sun: [9, 26, (p, x, y) => mote('glint', x, y - 6, rnd(-0.1, 0.1), rnd(-0.45, -0.2), col('ENV.gold', 4, 5), irnd(22, 36), -0.006)],
  halo: [9, 26, (p, x, y) => mote('glint', x, y - 6, rnd(-0.1, 0.1), rnd(-0.45, -0.2), col('ENV.gold', 4, 5), irnd(24, 40), -0.006)],
  stars: [10, 28, (p, x, y) => mote('cross', x, y - rnd(0, 20), rnd(-0.08, 0.08), rnd(-0.12, 0.05), col('GARRISON.starfire', 3, 4), irnd(26, 44), 0)],
  ember: [5, 18, (p, x, y) => mote('diamond', x, y, -goes(p) * rnd(0, 0.4), rnd(-0.9, -0.4), col('ENV.flame', 2, 3), irnd(18, 32), -0.014)],
  candle: [7, 20, (p, x, y) => mote('diamond', x, y, rnd(-0.1, 0.1), rnd(-0.7, -0.3), col('ENV.glassG', 3, 4), irnd(20, 34), -0.012)],
  gravefire: [5, 18, (p, x, y) => mote('diamond', x, y, rnd(-0.2, 0.2), rnd(-0.7, -0.3), col('ENV.verdigris+HERO.verdigris', 4, 5), irnd(22, 38), -0.012)],
  forge: [8, 22, (p, x, y) => mote('cross', x, y, rnd(-0.8, 0.8), rnd(-1.6, -0.6), col('ENV.flame', 3, 4), irnd(10, 18), 0.12, false)],
  smoke: [7, 20, (p, x, y) => mote('wisp', x, y - 2, rnd(-0.1, 0.1) - goes(p) * 0.1, rnd(-0.45, -0.2), col('ARMS.ray', 1, 2), irnd(30, 50), -0.004)],
  shroud: [7, 20, (p, x, y) => mote('wisp', x, y, rnd(-0.12, 0.12), rnd(-0.45, -0.2), col('GARRISON.oath', 2, 3), irnd(24, 40), -0.006)],
  moon: [11, 30, (p, x, y) => mote('glint', x, y - rnd(0, 24), 0, 0, col('ARMS.silver', 3, 4), irnd(7, 11), 0)],
  polish: [13, 32, (p, x, y) => mote('glint', x, y - rnd(0, 30), 0, 0, col('HERO.steel', 4, 4), irnd(6, 9), 0)],
  tide: [5, 18, (p, x, y) => mote('drop', x, y, rnd(-0.2, 0.2), rnd(0, 0.5), Math.random() < 0.5 ? col('GARRISON.oath', 2, 3) : col('ARMS.teal', 3, 4), irnd(14, 24), 0.1)],
  rose: [8, 22, (p, x, y) => mote('petal', x, y - 8, -goes(p) * rnd(0.1, 0.5), rnd(-0.2, 0.2), col('FOLK.pink', 3, 4), irnd(36, 60), 0.012)],
  storm: [6, 18, (p, x, y) => mote('cross', x, y - rnd(0, 24), rnd(-1.2, 1.2), rnd(-1.2, 1.2), col('GARRISON.storm', 3, 4), irnd(5, 9), 0)],
  flake: [8, 22, (p, x, y) => mote('flake', x, y, rnd(-0.15, 0.15), rnd(0, 0.3), col('ZOMBIE.rust', 2, 3), irnd(22, 38), 0.04)],
  bell: [14, 30, (p, x, y) => mote('glint', x, y - rnd(0, 20), 0, rnd(-0.2, 0), col('GARRISON.brass', 5, 6), irnd(8, 14), 0)],
  // ---- the second forging's
  frost: [9, 24, (p, x, y) => mote('flake', x, y - rnd(0, 26), rnd(-0.12, 0.12), rnd(0.05, 0.22), col('GARRISON.frost', 3, 5), irnd(26, 44), 0.003)],
  blood: [8, 22, (p, x, y) => mote('drop', x, y, 0, rnd(0.1, 0.4), col('ENV.blood', 2, 3), irnd(12, 20), 0.1)],
  thorn: [9, 24, (p, x, y) => mote('petal', x, y - rnd(4, 14), -goes(p) * rnd(0.1, 0.4), rnd(-0.15, 0.2), Math.random() < 0.6 ? col('FOLK.pink', 3, 4) : col('ARMS.jade', 3, 4), irnd(32, 54), 0.01)],
  hex: [8, 22, (p, x, y) => mote('cross', x, y - rnd(0, 22), rnd(-0.1, 0.1), rnd(-0.5, -0.2), col('GARRISON.hex', 3, 4), irnd(16, 28), -0.004)],
  aurora: [8, 22, (p, x, y) => mote('wisp', x, y - rnd(6, 30), -goes(p) * rnd(0, 0.15), rnd(-0.35, -0.15), Math.random() < 0.5 ? col('ARMS.teal', 3, 4) : col('GARRISON.starfire', 2, 3), irnd(28, 46), -0.003)],
  feather: [10, 26, (p, x, y) => mote('feather', x, y - rnd(6, 26), -goes(p) * rnd(0.1, 0.5), rnd(-0.1, 0.25), col('GARRISON.tails', 3, 5), irnd(34, 56), 0.008)],
  eclipse: [10, 26, (p, x, y) => mote('cross', x, y - rnd(0, 30), 0, 0, col('GARRISON.starfire', 2, 4), irnd(8, 14), 0)],
  bone: [10, 26, (p, x, y) => mote('flake', x, y - rnd(0, 12), rnd(-0.15, 0.15), rnd(0.05, 0.3), col('ARMS.ivory', 2, 4), irnd(22, 38), 0.03)],
  dust: [8, 22, (p, x, y) => mote('puff', x, y - rnd(0, 4), -goes(p) * rnd(0.1, 0.5), rnd(-0.2, -0.05), col('ARMS.ash', 2, 3), irnd(18, 30), 0.004)],
};
// what a set's best coat sheds is its livery's (src/kit.js LIVERY `air`: [shape, ramp]): how a thing of that shape goes
const AIR = {
  wisp: (p, x, y, R) => mote('wisp', x, y, rnd(-0.12, 0.12), rnd(-0.45, -0.2), col(R, 3, 5), irnd(24, 40), -0.006),
  diamond: (p, x, y, R) => mote('diamond', x, y, rnd(-0.1, 0.1), rnd(-0.7, -0.3), col(R, 3, 4), irnd(20, 34), -0.012),
  feather: (p, x, y, R) => mote('feather', x, y - rnd(6, 26), -goes(p) * rnd(0.1, 0.5), rnd(-0.1, 0.25), col(R, 3, 5), irnd(34, 56), 0.008),
  cross: (p, x, y, R) => mote('cross', x, y - rnd(0, 24), rnd(-0.5, 0.5), rnd(-0.9, -0.2), col(R, 3, 4), irnd(10, 18), 0.02),
  puff: (p, x, y, R) => mote('puff', x, y - rnd(0, 4), -goes(p) * rnd(0.1, 0.5), rnd(-0.2, -0.05), col(R, 2, 3), irnd(18, 30), 0.004),
  petal: (p, x, y, R) => mote('petal', x, y - 8, -goes(p) * rnd(0.1, 0.5), rnd(-0.2, 0.2), col(R, 3, 4), irnd(36, 60), 0.012),
  flake: (p, x, y, R) => mote('flake', x, y - rnd(0, 12), rnd(-0.15, 0.15), rnd(0.05, 0.3), col(R, 2, 4), irnd(22, 38), 0.03),
};
const motesOf = (fx) => { const a = fx.air && AIR[fx.air[0]]; return a ? [7, 20, (p, x, y) => a(p, x, y, fx.air[1])] : COAT_MOTES[fx.theme]; };
// the boots own the floor: everything of theirs is made where a foot comes down and stays near it. Each is DESIGNED in two
// or three flat tones (a light core, a darker body behind or under it), in shapes of three to six pixels, and small: it
// sells the step and the landing and is gone, never brighter or longer-lived than a foe's tell.
import { LIVERY as SET_AIR } from './kit.js';   // (the boots' own import, kept with them: what a set's best pair sheds)
Object.assign(SH, { shard: [[1, 0], [0, 1, 2], [1, 2, 2], [2, 3]], leaf: [[1, 0, 2], [0, 1, 3], [1, 2]], star: [[1, 0], [0, 1, 3], [1, 2]], arc: [[1, 0, 3], [0, 1], [4, 1]], long: [[0, 0, 6], [1, 1, 5]] });   // boots
const two = (ramp, hi, lo) => (Math.random() < 0.6 ? hexOf(ramp, hi, 6) : hexOf(ramp, lo, 6));   // a light tone, or its darker fellow
// a streak laid along the floor behind a running foot: a light core and a longer dark tail under it
const streak = (p, x, y, ramp, hi, lo, sh = 'bar') => { const v = -p.face * rnd(0.5, 1.0), yy = y - irnd(2, 5); mote(sh, x - p.face * 5, yy, v, 0, hexOf(ramp, hi, 6), irnd(6, 9), 0); mote(sh, x - p.face * 10, yy + 1, v * 0.8, 0, hexOf(ramp, lo, 6), irnd(8, 12), 0); };
// things thrown up where he lands, n of them, most low and wide: sh in tones hi / lo of a ramp; g their weight
const burst = (x, y, n, sh, ramp, hi, lo, g, vy0 = -0.9, vy1 = -0.3, life = [12, 20], soft = true) => { for (let i = 0; i < n; i++) mote(sh, x + rnd(-8, 8), y - 3, rnd(-1.4, 1.4), rnd(vy0, vy1), i & 1 ? hexOf(ramp, lo, 6) : hexOf(ramp, hi, 6), irnd(life[0], life[1]), g, soft); };
// a ring struck from the floor: pieces of it sliding out both ways and thinning
const ring = (x, y, k, sh, ramp, hi, lo) => { for (const d of [-1, 1]) for (let i = 0; i < k + 1; i++) mote(sh, x + d * (4 + i * 5), y - 2 - (i & 1), d * (1.5 - i * 0.3), 0, i ? hexOf(ramp, lo, 6) : hexOf(ramp, hi, 6), 8 + i * 3, 0); };
const BOOT_FX = {
  // step (a foot comes down at a run), land (how hard, 1..3), leap
  dash: { step: (p, x, y) => streak(p, x, y, 'ENV.glass', 5, 3), land: (p, x, y, k) => ring(x, y, k, 'bar', 'ENV.glass', 5, 3) },
  league: { step: (p, x, y) => streak(p, x, y, 'ENV.glass', 5, 3, 'long'), land: (p, x, y, k) => { ring(x, y, k, 'long', 'ENV.glass', 5, 3); burst(x, y, k, 'puff', 'ARMS.ash', 3, 2, 0.01, -0.5, -0.1); } },
  feather: { step: () => 0, land: (p, x, y, k) => burst(x, y, 2 + k, 'feather', 'ARMS.silver', 4, 2, 0.014, -0.9, -0.3, [26, 40]), leap: (p, x, y) => burst(x, y, 4, 'feather', 'ARMS.silver', 4, 2, 0.012, -0.3, 0.3, [24, 38]) },
  spark: { step: (p, x, y) => { mote('cross', x, y - 3, -p.face * rnd(0.3, 1.4), rnd(-1.6, -0.7), hexOf('ENV.flame', irnd(3, 4), 6), irnd(8, 13), 0.16, false); mote('flake', x - p.face * 3, y - 2, -p.face * rnd(0.2, 0.6), rnd(-0.6, -0.2), hexOf('ENV.flame', 1, 6), irnd(6, 10), 0.1); },
    land: (p, x, y, k) => { burst(x, y, 2 * k, 'cross', 'ENV.flame', 4, 3, 0.16, -2.2, -0.7, [9, 15], false); burst(x, y, k, 'flake', 'ENV.flame', 1, 0, 0.1, -0.8, -0.2, [8, 12]); } },
  coin: { step: (p, x, y) => { const xx = x + rnd(-3, 3), yy = y - rnd(4, 9); mote('coin', xx, yy, 0, rnd(-0.35, -0.2), hexOf('ENV.gold', 4, 6), irnd(8, 12), 0); mote('glint', xx + 4, yy - 5, 0, -0.25, hexOf('ENV.gold', 5, 6), irnd(4, 6), 0); },
    land: (p, x, y, k) => { for (let i = 0; i < 2 * k; i++) mote('coin', x + rnd(-9, 9), y - rnd(4, 10), 0, rnd(-0.5, -0.2), two('ENV.gold', 5, 3), irnd(9, 14), 0); } },
  stomp: { step: () => 0, land: (p, x, y, k) => { burst(x, y, 2 * k, 'puff', 'ARMS.ash', 3, 2, 0.01, -0.5, -0.1); ring(x, y, k - 1, 'bar', 'ARMS.ash', 3, 1); } },
  ember: { step: (p, x, y) => { mote('diamond', x, y - 4, rnd(-0.2, 0.2), rnd(-0.7, -0.4), hexOf('ARMS.ember', irnd(3, 4), 6), irnd(14, 22), -0.01); mote('flake', x + rnd(-3, 3), y - 2, 0, rnd(-0.3, -0.1), hexOf('ARMS.ember', 1, 6), irnd(10, 16), -0.004); },
    land: (p, x, y, k) => burst(x, y, 2 * k, 'diamond', 'ARMS.ember', 4, 2, -0.008, -1.1, -0.4, [14, 24]) },
  clover: { step: (p, x, y) => mote('leaf', x + rnd(-3, 3), y - 4, rnd(-0.15, 0.15), rnd(-0.55, -0.3), two('ARMS.jade', 4, 2), irnd(16, 26), -0.006), land: (p, x, y, k) => burst(x, y, 2 * k, 'leaf', 'ARMS.jade', 4, 2, -0.006, -0.9, -0.3, [16, 28]) },
  dew: { step: (p, x, y) => mote('drop', x + rnd(-3, 3), y - 4, rnd(-0.2, 0.2), rnd(-0.9, -0.5), two('GARRISON.frost', 5, 3), irnd(12, 18), 0.08), land: (p, x, y, k) => burst(x, y, 2 * k, 'drop', 'GARRISON.frost', 5, 3, 0.08, -1.4, -0.6, [12, 20]) },
  lamp: { step: (p, x, y) => mote('glint', x + rnd(-2, 2), y - rnd(5, 9), 0, -0.15, hexOf('ENV.glassG', 4, 6), irnd(6, 9), 0), land: (p, x, y, k) => burst(x, y, k + 1, 'diamond', 'ENV.glassG', 4, 2, -0.01, -0.6, -0.2, [12, 18]) },
  drip: { step: (p, x, y) => mote('drop', x - p.face * 2, y - 6, -p.face * rnd(0, 0.3), rnd(-0.3, 0.1), two('ARMS.teal', 5, 3), irnd(10, 16), 0.1), land: (p, x, y, k) => { burst(x, y, 2 * k, 'drop', 'ARMS.teal', 5, 3, 0.12, -1.6, -0.6, [12, 18]); ring(x, y, k - 1, 'bar', 'ARMS.teal', 4, 2); } },
  thorn: { step: (p, x, y) => mote('leaf', x + rnd(-3, 3), y - 5, -p.face * rnd(0.1, 0.4), rnd(-0.4, -0.1), two('GARRISON.hex', 4, 2), irnd(16, 26), 0.02), land: (p, x, y, k) => burst(x, y, 2 * k, 'leaf', 'GARRISON.hex', 4, 1, 0.03, -1.0, -0.3, [16, 26]) },
  frost: { step: (p, x, y) => { mote('shard', x + rnd(-3, 3), y - 5, 0, 0, hexOf('ENV.ice', 6, 7), irnd(10, 14), 0); mote('bar', x - 2, y - 2, 0, 0, hexOf('ENV.ice', 4, 7), irnd(14, 20), 0); },
    land: (p, x, y, k) => { burst(x, y, 2 * k, 'shard', 'ENV.ice', 5, 3, 0.1, -1.6, -0.5, [10, 16], false); ring(x, y, k - 1, 'bar', 'ENV.ice', 5, 3); } },
  toll: { step: () => 0, land: (p, x, y, k) => { ring(x, y, k + 1, 'arc', 'GARRISON.brass', 5, 3); mote('glint', x, y - 12, 0, -0.2, hexOf('GARRISON.brass', 5, 6), 8, 0); } },
  moon: { step: (p, x, y) => mote('glint', x + rnd(-3, 3), y - rnd(4, 8), 0, 0, hexOf('ARMS.silver', 4, 6), irnd(6, 9), 0), land: (p, x, y, k) => { ring(x, y, k, 'bar', 'ARMS.silver', 4, 2); mote('glint', x, y - 10, 0, 0, hexOf('ARMS.silver', 5, 6), 8, 0); } },
  star: { step: (p, x, y) => mote('star', x + rnd(-4, 4), y - rnd(3, 9), 0, rnd(-0.1, 0), two('GARRISON.starfire', 5, 3), irnd(12, 20), 0), land: (p, x, y, k) => burst(x, y, 2 * k + 1, 'star', 'GARRISON.starfire', 5, 3, 0, -0.9, -0.2, [14, 24]) },
};
// a set's best pair sheds what its livery says (a shape and a ramp: grave-light, candle flames, black feathers, forge sparks, road dust, petals, bone, stars)
for (const [set, V] of Object.entries(SET_AIR)) { const [sh, ramp] = V.air, rise = sh === 'wisp' || sh === 'diamond' || sh === 'cross', g = rise ? -0.008 : sh === 'puff' ? 0.01 : 0.02;
  BOOT_FX['set_' + set] = { step: (p, x, y) => mote(sh, x + rnd(-3, 3), y - 4, rnd(-0.15, 0.15) - (rise ? 0 : p.face * 0.2), rise ? rnd(-0.6, -0.3) : rnd(-0.3, 0), two(ramp, 5, 4), irnd(14, 24), g),
    land: (p, x, y, k) => burst(x, y, 2 * k, sh, ramp, 5, 4, g, rise ? -1.0 : -0.8, -0.3, [14, 24]), leap: sh === 'feather' ? (p, x, y) => burst(x, y, 4, sh, ramp, 5, 4, 0.012, -0.3, 0.3, [24, 38]) : undefined }; }   // (the ramp's two lightest steps: the same whatever order a joined ramp is in)
// The air may be kept quiet (the Outfit page): the cloth still does what it does, nothing is shed and no trail is left.
export const quiet = () => !!(G.save && G.save.outfit && G.save.outfit.fx === 'quiet');
// a foe in sight winding up a blow (its tell, e.tg in src/foes.js) or a rune on the floor: the tell must be the brightest
// thing there, so the coat sheds nothing and its light at his feet goes out until it is over
function tellInSight() {
  const x0 = G.cam.x - 40, x1 = G.cam.x + (G.ww || 0) + 40;
  for (const e of G.enemies || []) if (e.tg && !e.dead && e.x > x0 && e.x < x1) return true;
  for (const r of G.runes || []) if (r.x > x0 && r.x < x1) return true;
  return false;
}
// once a tick, from the hero's update. Nothing is shed while he reels from a blow (that moment belongs to the blow), nor
// while a foe's tell is in sight.
export function wearFx(p) {
  if (p.dead || p.gone || quiet()) { p.wasAir = !p.onGround; return; }
  const CL = coatShown(), BL = bootsShown(), moving = Math.abs(p.vx) > 0.8 || !p.onGround, tell = (p.tell = tellInSight()), reel = p.state === 'hurt' || p.state === 'flinch' || tell;
  if (CL && CL.fx && !reel) { const M = motesOf(CL.fx); if (M) { const every = CL.fx.full ? (moving ? M[0] : M[0] * 2) : M[1] * (moving ? 1 : 2);
    if (G.tick % every === 0) M[2](p, p.x - p.face * rnd(1, 11), p.y - rnd(3, 10)); } }
  if (BL && BL.fx && !reel) { const B = BOOT_FX[BL.fx.theme], full = BL.fx.full;
    if (B) { if (p.onGround && p.wasAir) B.land(p, p.x, p.y, Math.max(1, Math.round(Math.min(3, 1 + Math.floor((p.fellAt || 0) / 4)) * (full ? 1 : 0.6))));
      if (!p.onGround && !p.wasAir && p.vy < -1 && B.leap) B.leap(p, p.x, p.y);
      if (p.onGround && Math.abs(p.vx) > 1.1 && G.tick % (full ? 9 : 18) === 0) B.step(p, p.x - p.face * 2, p.y); } }
  if (!p.onGround) p.fellAt = Math.max(0, p.vy); p.wasAir = !p.onGround;
}
// under him: the light a living coat throws on the floor at his feet, a small pool in two flat steps (only while he
// stands on it), and the Bell-struck's rings
const POOLS = new Map();
const pool = (a, b) => { const key = a + b; let c = POOLS.get(key); if (c) return c; c = canvasOf(22, 3); const x = c.getContext('2d'); x.fillStyle = b; x.fillRect(2, 0, 18, 1); x.fillRect(0, 1, 22, 1); x.fillRect(2, 2, 18, 1); x.fillStyle = a; x.fillRect(5, 1, 12, 1); POOLS.set(key, c); return c; };
export function drawAura(ctx, p, cx, cy) {
  const CL = coatShown(); if (!CL || !CL.fx || !CL.fx.full || p.dead || p.gone || quiet() || p.tell) return;
  const x = Math.round(p.x - cx), y = Math.round(p.y - cy) - daisLift(p), g = CL.fx.glow;
  if (p.onGround && Math.abs(p.vx) < 0.2) ctx.drawImage(pool(hexOf(g, 2), hexOf(g, 1)), x - 11, y - 1);   // only while he stands still: narrower than his stance, a light and not a puddle
  if (CL.fx.theme === 'bell') { const t = G.tick % 150; if (t < 40) { const r = 8 + t * 1.4, yc = y - 30; ctx.fillStyle = hexOf('GARRISON.brass', t < 20 ? 5 : 3, 7);
    for (let a = 0; a < 40; a++) { if (t > 20 && a % 2) continue; const ang = (a / 40) * 6.2832; ctx.fillRect(Math.round(x + Math.cos(ang) * r) - 1, Math.round(yc + Math.sin(ang) * r * 0.8), 3, 2); } } }
}
// the afterimages of a living coat: [rim, body] twice over, drawn in LINES (every other row of him, then every third):
// a crisp drawn echo of his pose, never a veil. null: his own blue ones.
const TRAILS = new Map();
export function trailOf() { if (quiet()) return null; const CL = coatShown(), t = CL && CL.fx && CL.fx.trail; if (!t) return null; let T = TRAILS.get(CL.key); if (!T) { T = [[hexOf(t[0], t[1]), hexOf(t[0], t[2]), 2], [hexOf(t[0], t[2]), hexOf(t[0], Math.max(0, t[2] - 1)), 3]]; T.lines = true; TRAILS.set(CL.key, T); } return T; }
