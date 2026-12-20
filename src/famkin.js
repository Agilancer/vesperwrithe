// What the familiars know: the Sworn Arms (weapons that fly at his shoulder and fight on their own, each painted from its
// own parts like the arms in his hand, at every angle, tools/art/packs/famarms.mjs), the moves every familiar has, and how
// a familiar grows. Data only: src/familiars.js plays the moves, src/gear.js lists the familiars.
//
//   a familiar learns by fighting: each blow it lands and each foe it finishes is experience (save.famXp[id]); its level
//   (1 to 50) adds to its power and takes from its rest between moves, and at levels 1, 1, 6, 14 and 24 its moves come to it
//   in the order its kit lists them (so the first two are known from the start).
//
//   blade moves (the Sworn Arms):
//     lunge      draws back along its line (a glint at the point), then drives through the foe and past
//     slash      wheels round the foe's flank and cuts across it, trailing a crescent of its ramp
//     whirl      spins on the foe like a wheel, cutting again and again
//     skyfall    rises over the foe point down, hangs, and falls like a stake into the floor
//     hammerfall the same, head first, and the floor breaks out both ways under it
//     fan        throws out ghosts of itself, three (five from level 20), each at a foe
//     rend       lines up with the foe and runs the length of the room through everything in the way
//     flurry     five quick stabs from all round the foe
//     boomerang  flung out through the foe in a wheeling arc and back to him, cutting both ways
//     orbit      circles him close, a turning guard that cuts whatever comes near
//   creature moves (the familiars that were always his): dive, swoop (a low pass through every foe in a line), peck (a
//     flurry), cry (a shriek, a howl, a toll: what hears it stands stunned), host (ghosts of itself that dive), bolt, spread
//     (three bolts), beam, pool (a burning, venomous or cursed patch where the foe stands), bite, pounce, spit, web, grasp
//     (holds the foe where it stands), and the aids: mend, bless (MP), ward (a ward that turns one blow).
import { WEAPONS, AFFLICT } from './arms.js';

export const LEVEL_MAX = 50;
export const UNLOCK = [1, 1, 6, 14, 24];
export const famLevel = (xp) => Math.min(LEVEL_MAX, 1 + Math.floor(Math.sqrt(Math.max(0, xp || 0) / 4)));
export const xpForLevel = (lv) => 4 * (lv - 1) * (lv - 1);
export const famPow = (base, lv) => Math.round(base * (1 + 0.035 * (lv - 1)));
export const famRest = (cd, lv) => Math.round(cd * (1 - 0.006 * (lv - 1)));
export const movesAt = (kit, lv) => kit.filter((_, i) => lv >= UNLOCK[Math.min(i, UNLOCK.length - 1)]);

export const MOVES = {
  lunge: 'LUNGE', slash: 'CRESCENT CUT', whirl: 'WHEEL', skyfall: 'SKYFALL', hammerfall: 'HAMMERFALL', fan: 'GHOST FAN', rend: 'REND',
  flurry: 'FLURRY', boomerang: 'WHEELING THROW', orbit: 'GUARD RING',
  dive: 'DIVE', swoop: 'SWOOP', peck: 'FLURRY', cry: 'CRY', host: 'HOST', bolt: 'BOLT', spread: 'SPREAD', beam: 'BEAM', pool: 'POOL',
  bite: 'BITE', pounce: 'POUNCE', spit: 'SPIT', web: 'WEB', grasp: 'GRASP', mend: 'MEND', bless: 'BLESSING', ward: 'WARD',
};

// ---------------------------------------------------------------- the Sworn Arms
// arm: from = the weapon in src/arms.js whose cut it shares (its kind and outline), parts = what makes this one its own;
// len = how far it reaches from grip to point (it is drawn by its middle)
const SWORN = {
  sword: { name: 'Oathblade', arm: { from: 'sword01', parts: { metal: 'steel', trim: 'brass', wrap: 'oxblood', gem: 'ruby', inlay: 'line' } }, pow: 9, cd: 64, moves: ['lunge', 'slash', 'whirl', 'skyfall', 'fan'],
    text: 'A sword that swore to someone, once. It fights for him now.' },
  emberoath: { name: 'Ember Oath', aff: 'burn', arm: { from: 'sword70', parts: { prof: 'flamberge', guard: 'winged', gem: 'ruby', trim: 'gold' } }, pow: 11, cd: 66, moves: ['lunge', 'slash', 'skyfall', 'whirl', 'fan'],
    text: 'The oath was sworn over a forge. It still burns to keep it.' },
  rimeoath: { name: 'Rime Oath', aff: 'frost', arm: { from: 'sword71', parts: { guard: 'winged', pommel: 'wheel', trim: 'gold', gem: 'sapphire' } }, pow: 11, cd: 66, moves: ['lunge', 'fan', 'whirl', 'skyfall', 'slash'],
    text: 'Sworn in a winter siege. What it cuts does not move again until it thaws.' },
  thunderhead: { name: 'Thunder Oath', aff: 'shock', arm: { from: 'sabre49', parts: { metal: 'blued', guard: 'stirrup', gem: 'sapphire', trim: 'silver' } }, pow: 12, cd: 62, moves: ['rend', 'slash', 'lunge', 'fan', 'whirl'],
    text: 'A cavalry sabre that outran its rider and kept on charging.' },
  moonwake: { name: 'Moonwake', aff: 'curse', arm: { from: 'katana36', parts: { tsuba: 'petal', hamon: 'clove', wrap: 'black' } }, pow: 13, cd: 70, moves: ['slash', 'rend', 'fan', 'lunge', 'whirl'],
    text: 'It cuts by the dark of the moon, and a cut from it does not close by day.' },
  widowsting: { name: "Widow's Sting", aff: 'poison', arm: { from: 'dagger41', parts: { metal: 'jade', gem: 'emerald', wrap: 'black' } }, pow: 7, cd: 44, moves: ['flurry', 'fan', 'lunge', 'orbit'],
    text: 'Small enough for a sleeve, patient enough for a funeral.' },
  etcher: { name: 'The Etcher', aff: 'acid', arm: { from: 'rapier42', parts: { metal: 'verdigris', hilt: 'swept', wrap: 'teal' } }, pow: 9, cd: 50, moves: ['flurry', 'lunge', 'rend', 'fan'],
    text: 'An engraver\'s needle grown long. It writes in what it eats.' },
  cenotaph: { name: 'Cenotaph', aff: 'stone', arm: { from: 'colossal01', parts: { metal: 'ivory', trim: 'iron', gem: 'jet', inlay: 'runes', fuller: 'ridge' } }, pow: 22, cd: 120, moves: ['skyfall', 'slash', 'whirl', 'hammerfall'],
    text: 'A grave-slab of a sword. It falls on them like the lid of a tomb.' },
  headsman: { name: "Headsman's Due", aff: 'bleed', arm: { from: 'greataxe33', parts: { head: 'moon', haft: 'ebony', trim: 'gold', size: 1.3 } }, pow: 18, cd: 96, moves: ['whirl', 'slash', 'hammerfall', 'boomerang'],
    text: 'It hung on the wall of the gaol for a hundred years, waiting to be owed.' },
  choirmaul: { name: 'Choir Maul', aff: 'radiance', arm: { from: 'greathammer30', parts: { metal: 'gold', trim: 'silver', haft: 'ivory', size: 1.5 } }, pow: 19, cd: 104, moves: ['hammerfall', 'whirl', 'slash', 'orbit'],
    text: 'Cast from a cracked bell. When it lands, it rings the office.' },
  galelance: { name: 'Gale Lance', aff: 'gust', arm: { from: 'spear10', k: 0.8, parts: { metal: 'silver', tassel: 'white', trim: 'gold' } }, pow: 14, cd: 72, moves: ['lunge', 'rend', 'fan', 'skyfall', 'orbit'],
    text: 'Carried on the wind from the bell tower, and never quite set down.' },
  lastwatch: { name: 'The Last Watch', aff: 'quake', arm: { from: 'halberd32', k: 0.8, parts: { metal: 'bronze', tassel: 'white', butt: 'spike' } }, pow: 16, cd: 84, moves: ['slash', 'lunge', 'hammerfall', 'whirl'],
    text: 'The gatehouse fell. Its halberd went on keeping the gate.' },
  hollowgyre: { name: 'Hollow Gyre', aff: 'void', arm: { from: 'glaive12', parts: { metal: 'obsidian', gem: 'amethyst', wrap: 'black' } }, pow: 12, cd: 60, moves: ['boomerang', 'orbit', 'whirl', 'fan'],
    text: 'A thrown blade that comes back heavier than it left, full of what it took.' },
  seraphring: { name: "Seraph's Ring", aff: 'radiance', arm: { from: 'glaive01', parts: { metal: 'gold', trim: 'silver', gem: 'pearl', prof: 'kris' } }, pow: 13, cd: 64, moves: ['boomerang', 'fan', 'orbit', 'whirl', 'rend'],
    text: 'A halo that came loose from a carved angel and found work.' },
  veinseeker: { name: 'Vein-seeker', aff: 'bleed', arm: { from: 'estoc07', parts: { metal: 'crimson', guard: 'disc', wrap: 'black' } }, pow: 12, cd: 56, moves: ['lunge', 'flurry', 'rend', 'fan'],
    text: 'It finds the vein the way water finds the low ground.' },
  cindersaint: { name: 'Cinder Saint', aff: 'burn', arm: { from: 'greatsword56', parts: { metal: 'ember', trim: 'gold', guard: 'down' } }, pow: 17, cd: 92, moves: ['slash', 'skyfall', 'whirl', 'fan', 'hammerfall'],
    text: 'A procession sword from the burning of the abbey. It walked out of the fire on its own.' },
  hoarbite: { name: 'Hoarbite', aff: 'frost', arm: { from: 'axe42', parts: { metal: 'frost', trim: 'silver', haft: 'ash' } }, pow: 12, cd: 70, moves: ['boomerang', 'whirl', 'hammerfall', 'slash'],
    text: 'A woodsman\'s axe from the year the river froze to the bottom.' },
  vesperstwin: { name: "Vesper's Twin", aff: 'radiance', arm: { from: 'katana11', parts: { tsuba: 'petal', wrap: 'wine', hamon: 'wave' } }, pow: 15, cd: 66, moves: ['slash', 'rend', 'whirl', 'fan', 'skyfall'],
    text: 'Made the same night as another blade, to keep it honest.' },
};
// the shape of each Sworn Arm for the painter: its kind, its reach and every part (and the element its runes show)
export function armOf(id) {
  const F = SWORN[id]; if (!F) return null; const from = WEAPONS[F.arm.from], el = F.aff ? AFFLICT[F.aff].el : from.parts.el;
  return { type: from.type, cls: from.cls, anim: from.anim, ...(from.head ? { head: from.head } : {}), reach: from.cls === 'throw' ? 30 : from.reach, k: F.arm.k || 1, aff: F.aff || null, parts: { ...from.parts, ...F.arm.parts, ...(el ? { el } : {}) } };
}
// how far the drawn blade reaches, grip to point (glaives are painted the length of a short sword)
export const armLen = (id) => { const a = armOf(id); return a ? Math.round(a.reach * a.k) : 0; };
export const SWORN_IDS = Object.keys(SWORN);
export const SWORN_ARMS = Object.fromEntries(Object.entries(SWORN).map(([id, F]) => [id, { name: F.name, kind: 'blade', pow: F.pow, cd: F.cd, ...(F.aff ? { aff: F.aff } : {}), moves: F.moves, text: F.text }]));

// ---------------------------------------------------------------- the moves of the familiars that were always his
// (their kinds and the rest of what they are stay in src/gear.js)
export const KITS = {
  scythe: { moves: ['dive', 'swoop', 'host', 'cry'], aff: 'curse' },
  bat: { moves: ['dive', 'peck', 'cry', 'host'] },
  skeleton: { moves: ['bite', 'pounce', 'spit'] },
  raven: { moves: ['dive', 'swoop', 'host', 'peck'] },
  owl: { moves: ['dive', 'swoop', 'cry'] },
  ghost: { moves: ['bolt', 'spread', 'beam'], aff: 'radiance' },
  wisp: { moves: ['bolt', 'pool', 'spread'], aff: 'burn' },
  fairy: { moves: ['mend', 'bless', 'ward'] },
  imp: { moves: ['bolt', 'pool', 'spread'], aff: 'curse' },
  skull: { moves: ['dive', 'peck', 'host'] },
  eye: { moves: ['bolt', 'beam', 'cry'], aff: 'shock' },
  grimoire: { moves: ['bolt', 'spread', 'beam', 'pool'], aff: 'frost' },
  lantern: { moves: ['bless', 'beam', 'ward'], aff: 'radiance' },
  moth: { moves: ['bless', 'ward', 'spread'], aff: 'poison' },
  spider: { moves: ['bite', 'web', 'pounce'], aff: 'poison' },
  serpent: { moves: ['bite', 'spit', 'pounce'], aff: 'poison' },
  toad: { moves: ['bite', 'pounce', 'spit'], aff: 'acid' },
  hound: { moves: ['bite', 'pounce', 'cry'] },
  cat: { moves: ['bite', 'pounce', 'host'] },
  gargoyle: { moves: ['dive', 'hammerfall', 'swoop'], aff: 'stone' },
  bell: { moves: ['cry', 'ward', 'bless'] },
  hand: { moves: ['bite', 'grasp', 'pounce'] },
  doll: { moves: ['bolt', 'spread', 'host'], aff: 'bleed' },
};
