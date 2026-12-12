// What he can wear, cast and call: helms, armour, scarves, boots, rings, amulets, thirty spells and two dozen familiars.
// Pure data. Weapons live in src/arms.js (re-exported by state.js as WEAPONS); the harness beyond the first pieces below
// is made in src/kit.js. Everything is looked up through ITEM(id) and worn in SLOTS.
import { WEAPONS, gearRules } from './state.js';
import { HELMS, MORE_ARMOUR, SCARVES_NEW, MORE_BOOTS, MORE_RINGS, AMULETS, OLD_SCARF_LOOKS } from './kit.js';

// stats a piece may carry: def str con lck int, and a few named gifts the game tests for (see `gift()` in magic.js):
// speed (run, px/tick), jump (px/tick), regen (mana per 10 s), leech (life per kill), gold / xp (percent more),
// thorns (damage returned), firm (knock-back resisted, percent), mend (life per 10 s)
export const ARMOUR = {
  jack: { name: 'Padded Jack', def: 1, text: 'Quilted linen. Better than a shirt.' },
  mail: { name: "Sexton's Mail", def: 3, text: 'Riveted rings, dark with grave oil.' },
  brigandine: { name: 'Wine Brigandine', def: 4, str: 1, text: 'Plates sewn under the gate guard\'s cloth.' },
  bonecoat: { name: 'Ossuary Hauberk', def: 5, thorns: 2, text: 'Ribs wired into a coat. It bites back.' },
  cuirass: { name: "Pilgrim's Cuirass", def: 7, con: 1, text: 'Hammered steel, dented by other roads.' },
  moonplate: { name: 'Moonsteel Harness', def: 10, int: 2, text: 'Cold plate that drinks the light.' },
};
// the scarves the road began with (they were cloaks once: the ids stay, so old saves keep them). A scarf's look is the
// hero's own long scarf (src/player.js) as well as its icon.
export const CLOAKS = {
  roadcloak: { name: 'Road Scarf', def: 1, text: 'His own purple wool, long enough to wind twice. It has kept the rain off.' },
  mourning: { name: 'Mourning Scarf', def: 1, int: 2, text: 'Black silk from the chapel, fringed for a funeral.' },
  ravenmantle: { name: 'Raven Scarf', lck: 3, jump: 0.3, text: 'Black wool frayed to feathers. Light as a held breath.' },
  embercoat: { name: 'Ember Scarf', def: 2, str: 2, text: 'A smith\'s red wool, shading to blood. Never cold.' },
  vespercloak: { name: 'Vesper Stole', int: 3, regen: 4, text: 'Wine silk stitched with silver runes. Mana gathers in its folds.' },
  pall: { name: "King's Pall", def: 4, con: 2, lck: 2, text: 'Checked cloth of gold and night, beaded, from a crowned coffin.' },
};
for (const [id, look] of Object.entries(OLD_SCARF_LOOKS)) CLOAKS[id].look = look;
export const BOOTS = {
  wornboots: { name: 'Worn Boots', def: 0, text: 'Oxblood leather, resoled twice.' },
  gravetreads: { name: 'Grave Treads', def: 2, firm: 40, text: 'Hobnailed. He is hard to shift.' },
  hareboots: { name: 'Hare Boots', speed: 0.3, text: 'Soft soles. He runs a little faster.' },
  bellboots: { name: "Founder's Boots", def: 3, con: 1, text: 'Bronze-capped. Made for a hot floor.' },
  featherstep: { name: 'Featherstep', jump: 0.45, lck: 1, text: 'Hardly a sound. He leaps a little higher.' },
};
export const RINGS = {
  ironband: { name: 'Iron Band', def: 2, text: 'Plain and heavy.' },
  ruby: { name: 'Ruby Signet', str: 3, text: 'A red stone for a strong hand.' },
  sapphire: { name: 'Sapphire Loop', int: 3, text: 'A blue stone. Spells bite deeper.' },
  emerald: { name: 'Emerald Knot', lck: 4, text: 'Green for fortune.' },
  bloodring: { name: 'Blood Ring', leech: 2, text: 'Every death feeds the wearer.' },
  moonring: { name: 'Moon Ring', regen: 6, text: 'Mana returns like a tide.' },
  miser: { name: "Miser's Ring", gold: 50, text: 'Coins find their way to it.' },
  scholar: { name: "Scholar's Ring", xp: 25, text: 'He learns faster from each fight.' },
};

// Spells. el = fire ice storm holy dark blood wind earth; kind decides how it flies:
// bolt (straight), orb (slow, seeks), lance (fast, pierces), wave (runs along the ground), rain (falls ahead of him),
// pillar (erupts under the nearest), nova (a ring about him), ward (a guard for a time), mend (heals), haste (quickens)
export const SPELLS = {
  ember: { name: 'Ember', el: 'fire', kind: 'bolt', mp: 4, pow: 8, text: 'A thrown coal.' },
  cinderrain: { name: 'Cinder Rain', el: 'fire', kind: 'rain', mp: 10, pow: 7, text: 'Hot ash falls ahead of him.' },
  pyre: { name: 'Pyre', el: 'fire', kind: 'pillar', mp: 12, pow: 18, text: 'Fire stands up under the nearest of them.' },
  coalring: { name: 'Ring of Coals', el: 'fire', kind: 'nova', mp: 14, pow: 14, text: 'A burning ring bursts outward.' },
  frostshard: { name: 'Frost Shard', el: 'ice', kind: 'bolt', mp: 4, pow: 7, slow: 90, text: 'A splinter of ice. It slows them.' },
  rimelance: { name: 'Rime Lance', el: 'ice', kind: 'lance', mp: 9, pow: 12, slow: 60, text: 'A spear of frost through all in its path.' },
  hailfall: { name: 'Hailfall', el: 'ice', kind: 'rain', mp: 11, pow: 8, slow: 60, text: 'Hail comes down hard.' },
  wintersbreath: { name: "Winter's Breath", el: 'ice', kind: 'wave', mp: 10, pow: 10, slow: 150, text: 'Cold runs along the floor.' },
  spark: { name: 'Spark', el: 'storm', kind: 'bolt', mp: 3, pow: 6, text: 'Quick and cheap.' },
  bellchain: { name: 'Chain of Bells', el: 'storm', kind: 'lance', mp: 10, pow: 14, text: 'Lightning that rings from one to the next.' },
  stormcall: { name: 'Stormcall', el: 'storm', kind: 'pillar', mp: 13, pow: 20, text: 'The sky answers.' },
  thunderring: { name: 'Thunder Ring', el: 'storm', kind: 'nova', mp: 15, pow: 16, text: 'A clap that throws them back.' },
  vesperlight: { name: 'Vesper Light', el: 'holy', kind: 'orb', mp: 6, pow: 10, text: 'A slow light that finds the dead.' },
  sanctus: { name: 'Sanctus', el: 'holy', kind: 'nova', mp: 16, pow: 20, text: 'The evening bell, struck once.' },
  benediction: { name: 'Benediction', el: 'holy', kind: 'mend', mp: 12, pow: 24, text: 'Closes his wounds.' },
  haloward: { name: 'Halo Ward', el: 'holy', kind: 'ward', mp: 10, pow: 6, time: 600, text: 'A ring of light turns blows aside.' },
  shadebolt: { name: 'Shade Bolt', el: 'dark', kind: 'bolt', mp: 5, pow: 10, text: 'A cold dart of night.' },
  nighttide: { name: 'Night Tide', el: 'dark', kind: 'wave', mp: 11, pow: 13, text: 'A low black wave.' },
  gravehands: { name: 'Grave Hands', el: 'dark', kind: 'pillar', mp: 12, pow: 16, slow: 120, text: 'The earth takes hold of them.' },
  umbralorb: { name: 'Umbral Orb', el: 'dark', kind: 'orb', mp: 8, pow: 14, text: 'It drifts, and it does not miss.' },
  bloodneedle: { name: 'Blood Needle', el: 'blood', kind: 'lance', mp: 6, pow: 9, leech: 1, text: 'What it draws, he keeps.' },
  crimsonrain: { name: 'Crimson Rain', el: 'blood', kind: 'rain', mp: 12, pow: 9, leech: 1, text: 'A red shower.' },
  leech: { name: 'Leech', el: 'blood', kind: 'orb', mp: 9, pow: 10, leech: 4, text: 'It comes back to him fat.' },
  sanguineward: { name: 'Sanguine Ward', el: 'blood', kind: 'ward', mp: 12, pow: 4, time: 600, thorns: 6, text: 'Whoever strikes him bleeds for it.' },
  gust: { name: 'Gust', el: 'wind', kind: 'wave', mp: 5, pow: 4, push: 4, text: 'Shoves them back along the floor.' },
  razorwind: { name: 'Razor Wind', el: 'wind', kind: 'lance', mp: 8, pow: 11, text: 'A thin, fast edge of air.' },
  tailwind: { name: 'Tailwind', el: 'wind', kind: 'haste', mp: 10, pow: 0.5, time: 600, text: 'He runs with the wind behind him.' },
  stonefist: { name: 'Stone Fist', el: 'earth', kind: 'bolt', mp: 7, pow: 15, heavy: true, text: 'A flung block. Slow, and it hurts.' },
  tremor: { name: 'Tremor', el: 'earth', kind: 'wave', mp: 12, pow: 15, text: 'The flags heave in a line.' },
  bulwark: { name: 'Bulwark', el: 'earth', kind: 'ward', mp: 10, pow: 10, time: 480, text: 'Stone about him. Slow to break.' },
};

// Familiars. kind: strike (flies at his shoulder and dives on them), shoot (hovers and looses bolts),
// ground (runs at his heels and bites), aid (never fights: it gives something). cd = ticks between acts.
export const FAMILIARS = {
  sword: { name: 'Oathblade', kind: 'strike', pow: 9, cd: 70, text: 'A sword that swore to someone, once. It fights for him now.' },
  scythe: { name: "Reaper's Crescent", kind: 'strike', pow: 14, cd: 120, text: 'It turns slowly, then it does not.' },
  bat: { name: 'Belfry Bat', kind: 'strike', pow: 5, cd: 45, text: 'Small, quick, always hungry.' },
  skeleton: { name: 'Sworn Skeleton', kind: 'ground', pow: 8, cd: 60, text: 'One of the dead who changed sides.' },
  raven: { name: 'Carrion Raven', kind: 'strike', pow: 6, cd: 55, text: 'It goes for the eyes.' },
  owl: { name: 'Chapel Owl', kind: 'strike', pow: 8, cd: 80, text: 'Silent until the talons land.' },
  ghost: { name: 'Pale Chorister', kind: 'shoot', pow: 6, cd: 90, el: 'holy', text: 'A boy who still sings the evening office.' },
  wisp: { name: 'Corpse Candle', kind: 'shoot', pow: 5, cd: 70, el: 'fire', text: 'A grave light that spits.' },
  fairy: { name: 'Vial Sprite', kind: 'aid', mend: 3, cd: 300, text: 'She mends him, a little at a time.' },
  imp: { name: 'Ink Imp', kind: 'shoot', pow: 7, cd: 80, el: 'dark', text: 'Escaped from a margin. Throws what it finds.' },
  skull: { name: 'Chattering Skull', kind: 'strike', pow: 7, cd: 60, text: 'It bites, and it will not be quiet.' },
  eye: { name: 'Warden Eye', kind: 'shoot', pow: 9, cd: 110, el: 'storm', text: 'It watches. Then it looks hard.' },
  grimoire: { name: 'Loose Grimoire', kind: 'shoot', pow: 10, cd: 130, el: 'ice', text: 'A book that reads itself aloud.' },
  lantern: { name: 'Sexton\'s Lantern', kind: 'aid', gold: 30, xp: 10, cd: 0, text: 'By its light he misses nothing on the ground.' },
  moth: { name: 'Vesper Moth', kind: 'aid', regen: 8, cd: 0, text: 'Mana gathers where it settles.' },
  spider: { name: 'Crypt Spider', kind: 'ground', pow: 5, cd: 50, slow: 90, text: 'Its bite makes them slow.' },
  serpent: { name: 'Font Serpent', kind: 'ground', pow: 7, cd: 70, text: 'It lived in the holy water. It is not holy.' },
  toad: { name: 'Bell Toad', kind: 'ground', pow: 6, cd: 90, text: 'It leaps farther than it looks able.' },
  hound: { name: 'Bone Hound', kind: 'ground', pow: 10, cd: 65, text: 'Still comes when called.' },
  cat: { name: 'Sacristy Cat', kind: 'ground', pow: 6, cd: 40, lck: 3, text: 'Black, of course. Luck walks with it.' },
  gargoyle: { name: 'Gutter Gargoyle', kind: 'strike', pow: 12, cd: 110, text: 'Stone that learned to fly.' },
  bell: { name: 'Ghost Bell', kind: 'aid', stun: 70, cd: 360, text: 'When it tolls, the dead stop to listen.' },
  hand: { name: 'Grave Hand', kind: 'ground', pow: 6, cd: 80, slow: 60, text: 'It walks on its fingers and holds what it catches.' },
  doll: { name: 'Porcelain Ward', kind: 'shoot', pow: 8, cd: 100, el: 'blood', text: 'Someone loved it. It remembers how to hate.' },
};

// every table of the harness: the first pieces and the made ones together
export const ALL_ARMOUR = { ...ARMOUR, ...MORE_ARMOUR }, SCARVES = { ...CLOAKS, ...SCARVES_NEW }, ALL_BOOTS = { ...BOOTS, ...MORE_BOOTS }, ALL_RINGS = { ...RINGS, ...MORE_RINGS };
export { HELMS, AMULETS };
// the ten places on him; `from` is the table a slot draws on, `own` the list on the save that holds what he has found
export const SLOTS = [
  { id: 'weapon', name: 'WEAPON', from: WEAPONS, own: 'weapons' },
  { id: 'helm', name: 'HELM', from: HELMS, own: 'items' },
  { id: 'armour', name: 'ARMOUR', from: ALL_ARMOUR, own: 'items' },
  { id: 'scarf', name: 'SCARF', from: SCARVES, own: 'items' },
  { id: 'boots', name: 'BOOTS', from: ALL_BOOTS, own: 'items' },
  { id: 'ring1', name: 'RING', from: ALL_RINGS, own: 'items' },
  { id: 'ring2', name: 'RING', from: ALL_RINGS, own: 'items' },
  { id: 'amulet', name: 'AMULET', from: AMULETS, own: 'items' },
  { id: 'spell', name: 'SPELL', from: SPELLS, own: 'spells' },
  { id: 'fam', name: 'FAMILIAR', from: FAMILIARS, own: 'fams' },
];
const TABLES = [WEAPONS, HELMS, ALL_ARMOUR, SCARVES, ALL_BOOTS, ALL_RINGS, AMULETS, SPELLS, FAMILIARS];
export const ITEM = (id) => { for (const t of TABLES) if (t[id]) return t[id]; return null; };
export const kindOf = (id) => (WEAPONS[id] ? 'weapon' : HELMS[id] ? 'helm' : ALL_ARMOUR[id] ? 'armour' : SCARVES[id] ? 'scarf' : ALL_BOOTS[id] ? 'boots' : ALL_RINGS[id] ? 'ring' : AMULETS[id] ? 'amulet' : SPELLS[id] ? 'spell' : FAMILIARS[id] ? 'fam' : null);
export const ownList = (id) => (WEAPONS[id] ? 'weapons' : SPELLS[id] ? 'spells' : FAMILIARS[id] ? 'fams' : 'items');
export const ALL_IDS = TABLES.flatMap((t) => Object.keys(t));
const SLOT_KIND = { helm: 'helm', armour: 'armour', scarf: 'scarf', boots: 'boots', ring1: 'ring', ring2: 'ring', amulet: 'amulet', spell: 'spell', fam: 'fam', items: null, spells: 'spell', fams: 'fam' };
gearRules((id, where) => { const k = kindOf(id); if (!k || k === 'weapon') return false; return where === 'items' ? ['helm', 'armour', 'scarf', 'boots', 'ring', 'amulet'].includes(k) : SLOT_KIND[where] === k; });
