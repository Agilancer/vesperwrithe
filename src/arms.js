// The castle's arms: the thirteen weapons of the road and 800 more, each made from a grammar of parts (blade or head,
// fuller, guard, grip, pommel, metal, trim, wrap, inlay), named and written from word lists, and curated so that no two
// share a look. Everything comes from fixed seeds, so the same armoury comes out in the browser and in the bake
// (tools/art/arms_parts.mjs paints each weapon from its `parts`; tools/art/packs/arms.mjs bakes them).
//
// A weapon: { name, text, type, cls, anim, kind, atk, reach, speed, tier, pack, parts, ...special }
//   cls    the game's class (cancel windows, sounds, gore): slash crush heavy thrust stab whip throw shoot
//   anim   which of the hero's attack animations swings it (an axe chops like the mace: anim 'crush')
//   kind   'crush' when it breaks rather than cuts (foes' weak / resist; the risen dead come apart whole)
//   reach  px from the fist to the point (sets its trail and its hit box); speed: how fast the swing plays (1 = as drawn)
//   tier   0..17, the depth it belongs to: where it drops and when the librarian has it
//   special, one of: el (fire ice storm holy dark blood wind earth: meets the foes' weak / resist), crit (+% chance),
//          drain (life per hit), slow (ticks), stun (% chance), knock (push), pierce (armour does not stop it),
//          mana (mana per hit), leech (life per kill), gold / xp (% more), lck / str / def (added while it is in hand)
//   aff    the affliction a blow leaves (src/afflict.js): burn frost shock radiance curse bleed gust quake poison acid stone void
//   tech   the weapon's art, loosed with UP + STRIKE for mana (src/techs.js): see TECHS
//   echo / thirst / souls   the signature arms' own gifts: echoes of each blow, an edge that grows with what it kills, souls that rise
const EL8 = ['fire', 'ice', 'storm', 'holy', 'dark', 'blood', 'wind', 'earth'];   // the first forging's (its seeds draw on exactly these)
export const ELEMENTS = [...EL8, 'poison', 'acid'];
const rng = (seed) => { let s = seed >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const hashStr = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const pickR = (R, a) => a[Math.floor(R() * a.length)];
// A bag shaken by the forging's own dice, as Chrome's sort shakes it with a comparator of R() - 0.5 (the way the forgings
// were first rolled): one run counted, then binary insertion (V8's TimSort on fewer than 64). Every browser's sort calls a
// comparator otherwise (Firefox's and Safari's merge sorts), so a bag shaken by .sort() rolled other weapons there, or
// none at all ("two ... would look alike": the editor and the game would not start in Firefox).
function shake(a, R) {
  const n = a.length, roll = () => R() - 0.5; if (n < 2) return a; if (n >= 64) throw new Error('shake: a bag of ' + n);
  let run = 2; const down = roll() < 0;
  for (let i = 2; i < n; i++) { const o = roll(); if (down ? o >= 0 : o < 0) break; run++; }
  if (down) for (let i = 0, j = run - 1; i < j; i++, j--) { const t = a[i]; a[i] = a[j]; a[j] = t; }
  for (let s = run; s < n; s++) { const v = a[s]; let lo = 0, hi = s; while (lo < hi) { const m = lo + ((hi - lo) >> 1); if (roll() < 0) hi = m; else lo = m + 1; } for (let q = s; q > lo; q--) a[q] = a[q - 1]; a[lo] = v; }
  return a;
}
const cap = (s) => s.replace(/(^|[\s-])([a-z])/g, (m, a, b) => a + b.toUpperCase());

// ---------------------------------------------------------------- materials (the painter maps each to a ramp)
const METALS = ['steel', 'silver', 'blued', 'iron', 'bronze', 'gold', 'frost', 'ember', 'crimson', 'verdigris', 'ivory', 'obsidian', 'rust', 'jade', 'copper'];
const TRIMS = ['gold', 'brass', 'iron', 'steel', 'silver', 'copper', 'verdigris', 'ivory', 'ebony', 'obsidian'];
const WRAPS = ['leather', 'oxblood', 'black', 'wine', 'green', 'blue', 'cord', 'wire', 'goldwire', 'ray', 'plum', 'teal', 'ochre'];
const WOODS = ['wood', 'ash', 'ebony', 'horn', 'oak', 'lacquer', 'iron', 'bone'];
const GEMS = ['ruby', 'sapphire', 'emerald', 'amber', 'amethyst', 'pearl', 'jet'];
// what an element does to a weapon's look: the metals it favours and the colour of its inlay
const EL_METAL = { fire: ['ember', 'copper', 'steel'], ice: ['frost', 'silver', 'blued'], storm: ['blued', 'silver', 'steel'], holy: ['silver', 'gold', 'ivory'], dark: ['obsidian', 'iron', 'blued'], blood: ['crimson', 'iron', 'rust'], wind: ['silver', 'jade', 'steel'], earth: ['bronze', 'copper', 'rust'] };
const METAL_WORD = { steel: 'steel', silver: 'silver', blued: 'blued steel', iron: 'black iron', bronze: 'bell bronze', gold: 'gilt steel', frost: 'frost-pale steel', ember: 'ember-forged steel', crimson: 'blood-dark steel', verdigris: 'green bronze', ivory: 'old ivory', obsidian: 'black glass', rust: 'rusted iron', jade: 'jade', copper: 'red copper' };
const TRIM_WORD = { gold: 'gold', brass: 'brass', iron: 'iron', steel: 'steel', silver: 'silver', copper: 'copper', verdigris: 'green bronze', ivory: 'bone', ebony: 'ebony', obsidian: 'black glass' };
const WRAP_WORD = { leather: 'brown leather', oxblood: 'oxblood leather', black: 'black cord', wine: 'wine cord', green: 'green cord', blue: 'blue cord', cord: 'pale cord', wire: 'silver wire', goldwire: 'gold wire', ray: 'ray-skin', plum: 'plum silk', teal: 'sea-green silk', ochre: 'ochre thread' };
const WOOD_WORD = { wood: 'oak', ash: 'pale ash', ebony: 'ebony', horn: 'horn', oak: 'dark oak', lacquer: 'red lacquer', iron: 'iron', bone: 'bone' };

// ---------------------------------------------------------------- the types
// n = how many; parts = the grammar (each slot a list of options); w = how much each slot counts towards "looks different"
const T = (o) => o;
export const TYPES = {
  sword: T({ n: 68, label: 'SWORD', plural: 'SWORDS', cls: 'slash', anim: 'slash', reach: [30, 33, 36, 39, 42], speed: [0.95, 1.12], mult: 1,
    nouns: ['Sword', 'Blade', 'Brand', 'Longsword', 'Arming Sword', 'Broadsword', 'Backsword', 'Spatha', 'Edge', 'Shortsword', 'Sidearm'],
    parts: { prof: ['straight', 'taper', 'leaf', 'broad', 'spatula', 'needle', 'clip', 'wavy', 'stepped', 'serrate'], w: [2.6, 3, 3.4, 3.8, 4.4], fuller: ['none', 'short', 'long', 'ridge', 'twin'],
      guard: ['cross', 'down', 'up', 'disc', 'ring', 'sguard', 'crescent', 'block', 'winged', 'quill'], pommel: ['knob', 'wheel', 'disc', 'scent', 'fish', 'ring', 'crescent', 'gem', 'cap', 'nut'],
      grip: [3.6, 4.6, 5.6], wrap: WRAPS, metal: METALS, trim: TRIMS, inlay: ['none', 'none', 'gem', 'runes', 'line'], gem: GEMS },
    weights: { prof: 1, guard: 1.2, pommel: 0.6, metal: 1.2, trim: 1, wrap: 0.5, w: 0.6, fuller: 0.4, inlay: 0.4 } }),
  sabre: T({ n: 40, label: 'SABRE', plural: 'SABRES', cls: 'slash', anim: 'slash', reach: [33, 36, 39, 42], speed: [1, 1.15], mult: 1,
    nouns: ['Sabre', 'Cutlass', 'Scimitar', 'Falchion', 'Hanger', 'Messer', 'Tulwar', 'Cleaver', 'Hunting Sword'],
    parts: { prof: ['sabre', 'falchion', 'scimitar', 'cutlass', 'messer', 'yataghan', 'shashka', 'cleaver'], curve: [3, 4.5, 6, 7.5], w: [2.6, 3, 3.6, 4.2], fuller: ['none', 'long', 'twin', 'back'],
      guard: ['dguard', 'stirrup', 'basket', 'cross', 'shell', 'disc', 'sguard', 'knuckle'], pommel: ['cap', 'beak', 'knob', 'disc', 'ring', 'bird'],
      wrap: WRAPS, metal: METALS, trim: TRIMS, inlay: ['none', 'none', 'gem', 'runes', 'line'], gem: GEMS },
    weights: { prof: 1.2, guard: 1.2, pommel: 0.5, metal: 1.2, trim: 1, wrap: 0.5, w: 0.5, curve: 0.6, fuller: 0.4, inlay: 0.4 } }),
  katana: T({ n: 35, label: 'KATANA', plural: 'KATANAS', cls: 'slash', anim: 'slash', reach: [39, 42, 45], speed: [1.05, 1.2], mult: 0.98,
    nouns: ['Katana', 'Tachi', 'Uchigatana', 'Long Blade', 'Curved Blade'],
    parts: { prof: ['tachi', 'uchi', 'long point', 'straight', 'broad', 'slender'], curve: [2, 3, 4], tsuba: ['round', 'square', 'lobed', 'petal', 'ring', 'oval'], hamon: ['wave', 'straight', 'clove', 'none'],
      wrap: ['black', 'blue', 'wine', 'ivory', 'green', 'plum', 'teal', 'ochre'], metal: ['steel', 'silver', 'blued', 'iron', 'frost', 'ember', 'crimson', 'obsidian', 'jade', 'gold'], trim: TRIMS, grip: [6, 7.5] },
    weights: { prof: 0.8, tsuba: 1.2, hamon: 0.8, wrap: 1, metal: 1.2, trim: 1, curve: 0.5, grip: 0.4 } }),
  rapier: T({ n: 36, label: 'RAPIER', plural: 'RAPIERS', cls: 'thrust', anim: 'thrust', reach: [42, 45, 48, 51], speed: [1.02, 1.18], mult: 0.95,
    nouns: ['Rapier', 'Smallsword', 'Sidesword', 'Foil', 'Spadroon', 'Duelling Sword'],
    parts: { hilt: ['swept', 'cup', 'ring', 'pappen', 'quillons', 'shell', 'loop', 'bell'], w: [1.5, 1.8, 2.1], pommel: ['knob', 'pear', 'disc', 'scent', 'cap', 'gem'],
      wrap: WRAPS, metal: METALS, trim: TRIMS, ricasso: [0, 1] },
    weights: { hilt: 1.4, pommel: 0.6, metal: 1.2, trim: 1.2, wrap: 0.6, w: 0.5, ricasso: 0.3 } }),
  estoc: T({ n: 25, label: 'ESTOC', plural: 'ESTOCS', cls: 'thrust', anim: 'thrust', reach: [45, 48, 51], speed: [0.95, 1.08], mult: 1,
    nouns: ['Estoc', 'Tuck', 'Mail-piercer', 'Needle', 'Spit', 'Bodkin Sword'],
    parts: { prof: ['square', 'triangle', 'diamond', 'needle', 'hollow'], w: [2.2, 2.6, 3], guard: ['cross', 'ring', 'disc', 'long', 'arched'], pommel: ['knob', 'wheel', 'scent', 'pear', 'cap'],
      wrap: WRAPS, metal: METALS, trim: TRIMS, grip: [5, 7] },
    weights: { prof: 1, guard: 1.2, pommel: 0.6, metal: 1.2, trim: 1, wrap: 0.6, w: 0.5, grip: 0.4 } }),
  dagger: T({ n: 40, label: 'DAGGER', plural: 'DAGGERS', cls: 'stab', anim: 'stab', reach: [18, 21, 24], speed: [1.08, 1.3], mult: 0.72,
    nouns: ['Dagger', 'Dirk', 'Poniard', 'Stiletto', 'Misericorde', 'Rondel', 'Baselard', 'Main-gauche', 'Kris', 'Bodkin'],
    parts: { prof: ['spike', 'leaf', 'kris', 'stiletto', 'rondel', 'dirk', 'triangle', 'oxtongue'], w: [2.2, 2.8, 3.4], guard: ['cross', 'disc', 'ring', 'none', 'bar', 'shell', 'down'], pommel: ['knob', 'disc', 'ring', 'scent', 'cap', 'gem', 'fish'],
      wrap: WRAPS, metal: METALS, trim: TRIMS, gem: GEMS },
    weights: { prof: 1.2, guard: 1.1, pommel: 0.7, metal: 1.2, trim: 1, wrap: 0.6, w: 0.5 } }),
  knife: T({ n: 25, label: 'KNIFE', plural: 'KNIVES', cls: 'stab', anim: 'stab', reach: [15, 18, 21], speed: [1.12, 1.32], mult: 0.7,
    nouns: ['Knife', 'Seax', 'Skean', 'Shiv', 'Carver', 'Flaying Knife', 'Kitchen Knife', 'Hook-knife'],
    parts: { prof: ['seax', 'clip', 'cleaver', 'skinner', 'curved', 'sickle', 'hook'], handle: ['wood', 'ash', 'ebony', 'horn', 'bone', 'oak', 'lacquer'], metal: METALS, trim: TRIMS, rivets: [0, 2, 3], bolster: [0, 1], point: ['drop', 'spear', 'tanto'] },
    weights: { prof: 1.4, handle: 1.2, metal: 1.2, trim: 0.8, rivets: 0.4, bolster: 0.4, point: 0.6 } }),
  mace: T({ n: 34, label: 'MACE', plural: 'MACES', cls: 'slash', anim: 'crush', kind: 'crush', reach: [27, 30, 33, 36], speed: [0.88, 1], mult: 1.22,
    nouns: ['Mace', 'Flanged Mace', 'Cudgel', 'Bludgeon', 'Club', 'Sceptre', 'Knobstick', 'Rod'],
    parts: { head: ['flange', 'knobbed', 'ribbed', 'pear', 'crown', 'cage', 'studded', 'disc', 'bulb'], flanges: [5, 6, 8], size: [2.6, 3.1, 3.6], haft: WOODS, metal: METALS, trim: TRIMS, butt: ['knob', 'ring', 'spike', 'cap'] },
    weights: { head: 1.4, flanges: 0.4, size: 0.6, haft: 1, metal: 1.2, trim: 0.8, butt: 0.4 } }),
  morningstar: T({ n: 28, label: 'MORNING STAR', plural: 'MORNING STARS', cls: 'slash', anim: 'crush', kind: 'crush', reach: [27, 30, 33, 36], speed: [0.86, 0.98], mult: 1.25,
    nouns: ['Morning Star', 'Spiked Club', 'Holy Sprinkler', 'Star', 'Thornhead', 'Goedendag'],
    parts: { head: ['ball', 'long', 'short', 'cluster', 'drum', 'egg'], spikes: [6, 8, 10], size: [2.8, 3.4, 4], haft: WOODS, metal: METALS, trim: TRIMS, band: [0, 1] },
    weights: { head: 1.4, spikes: 0.6, size: 0.6, haft: 1, metal: 1.2, trim: 0.8, band: 0.3 } }),
  hammer: T({ n: 32, label: 'WAR HAMMER', plural: 'WAR HAMMERS', cls: 'slash', anim: 'crush', kind: 'crush', reach: [27, 30, 33, 36], speed: [0.88, 1.02], mult: 1.2,
    nouns: ['War Hammer', 'Hammer', 'Crowbill', 'Horseman\'s Pick', 'Mallet', 'Pick', 'Maul-hammer'],
    parts: { face: ['square', 'round', 'fluted', 'mallet', 'crown', 'pronged'], back: ['spike', 'beak', 'hook', 'flat', 'claw'], top: ['none', 'short', 'long'], haft: WOODS, metal: METALS, trim: TRIMS, langet: [0, 1] },
    weights: { face: 1.2, back: 1.2, top: 0.6, haft: 1, metal: 1.2, trim: 0.8, langet: 0.3 } }),
  axe: T({ n: 50, label: 'AXE', plural: 'AXES', cls: 'slash', anim: 'crush', reach: [27, 30, 33, 36], speed: [0.9, 1.04], mult: 1.12,
    nouns: ['Axe', 'Hatchet', 'Bearded Axe', 'Broad Axe', 'Hand Axe', 'Twin-bit', 'Cleaver', 'Wood-axe'],
    parts: { head: ['bearded', 'crescent', 'broad', 'hatchet', 'tomahawk', 'double', 'cleaver', 'spiked', 'fan', 'hooked'], size: [0.85, 1, 1.15], haft: WOODS, metal: METALS, trim: TRIMS, wrap: ['none', 'leather', 'oxblood', 'black', 'wine', 'cord'], hole: [0, 1] },
    weights: { head: 1.5, size: 0.5, haft: 1, metal: 1.2, trim: 0.7, wrap: 0.5, hole: 0.4 } }),
  greatsword: T({ n: 44, label: 'GREAT SWORD', plural: 'GREAT SWORDS', cls: 'heavy', anim: 'heavy', reach: [48, 52, 56, 60, 64], speed: [0.88, 1], mult: 1.65,
    nouns: ['Greatsword', 'Claymore', 'Zweihander', 'Flamberge', 'Montante', 'Two-hander', 'Longblade', 'Headsman\'s Sword'],
    parts: { prof: ['straight', 'flamberge', 'montante', 'blunt', 'hooked', 'leaf', 'broad', 'taper'], w: [4.2, 5, 5.8], guard: ['cross', 'down', 'ring', 'swept', 'winged', 'wheel'], pommel: ['knob', 'wheel', 'scent', 'pear', 'fish', 'gem'],
      fuller: ['none', 'long', 'twin', 'ridge'], wrap: WRAPS, metal: METALS, trim: TRIMS, ricasso: [0, 1] },
    weights: { prof: 1.3, guard: 1.1, pommel: 0.6, metal: 1.2, trim: 1, wrap: 0.5, w: 0.5, fuller: 0.4, ricasso: 0.3 } }),
  greataxe: T({ n: 32, label: 'GREAT AXE', plural: 'GREAT AXES', cls: 'heavy', anim: 'heavy', reach: [48, 52, 56, 60], speed: [0.86, 0.98], mult: 1.72,
    nouns: ['Great Axe', 'Dane Axe', 'Headsman\'s Axe', 'Woodsman\'s Axe', 'Bardiche', 'Twin-moon'],
    parts: { head: ['crescent', 'dane', 'bardiche', 'double', 'headsman', 'moon', 'bearded', 'spiked'], size: [1, 1.15, 1.3], hole: [0, 1], butt: ['none', 'spike', 'cap'], haft: WOODS, metal: METALS, trim: TRIMS, wrap: ['none', 'leather', 'oxblood', 'black', 'wine'] },
    weights: { head: 1.6, size: 0.5, hole: 0.4, butt: 0.5, haft: 1, metal: 1.2, trim: 0.8, wrap: 0.5 } }),
  greathammer: T({ n: 28, label: 'GREAT HAMMER', plural: 'GREAT HAMMERS', cls: 'heavy', anim: 'heavy', kind: 'crush', reach: [48, 52, 56], speed: [0.82, 0.95], mult: 1.8,
    nouns: ['Maul', 'Sledge', 'Great Hammer', 'Beetle', 'Pile-driver', 'Bell-maul'],
    parts: { head: ['maul', 'block', 'round', 'spiked', 'mallet', 'bell', 'anvil'], size: [1, 1.15, 1.3], haft: WOODS, metal: METALS, trim: TRIMS, bands: [0, 1, 2] },
    weights: { head: 1.6, size: 0.5, haft: 1, metal: 1.2, trim: 0.8, bands: 0.4 } }),
  spear: T({ n: 40, label: 'SPEAR', plural: 'SPEARS', cls: 'thrust', anim: 'thrust', reach: [54, 57, 60, 63], speed: [0.95, 1.08], mult: 1.04,
    nouns: ['Spear', 'Pike', 'Boar Spear', 'Partisan', 'Trident', 'Lance', 'Winged Spear', 'Fork', 'Ranseur'],
    parts: { head: ['leaf', 'lugged', 'partisan', 'trident', 'boar', 'ranseur', 'pike', 'fork', 'flame'], shaft: WOODS, metal: METALS, trim: TRIMS, tassel: ['none', 'none', 'red', 'gold', 'white', 'black', 'blue'], langet: [0, 1], butt: ['none', 'spike', 'cap'] },
    weights: { head: 1.6, langet: 0.4, butt: 0.5, shaft: 1, metal: 1.2, trim: 0.8, tassel: 0.8 } }),
  halberd: T({ n: 30, label: 'HALBERD', plural: 'HALBERDS', cls: 'thrust', anim: 'thrust', reach: [54, 57, 60, 63], speed: [0.9, 1.02], mult: 1.1,
    nouns: ['Halberd', 'Glaive', 'Bill', 'Voulge', 'Guisarme', 'Poleaxe', 'Scythe', 'Bec'],
    parts: { head: ['halberd', 'glaive', 'bill', 'voulge', 'guisarme', 'poleaxe', 'scythe', 'bec'], shaft: WOODS, metal: METALS, trim: TRIMS, langet: [0, 1], butt: ['none', 'spike', 'cap'], tassel: ['none', 'none', 'red', 'gold', 'white', 'black'] },
    weights: { head: 1.8, shaft: 1, metal: 1.2, trim: 0.8, langet: 0.3, butt: 0.5, tassel: 0.6 } }),
  whip: T({ n: 25, label: 'WHIP', plural: 'WHIPS', cls: 'whip', anim: 'whip', reach: [60, 64, 68, 72, 76, 80], speed: [0.95, 1.1], mult: 0.82,
    nouns: ['Whip', 'Lash', 'Scourge', 'Quirt', 'Cat', 'Bullwhip', 'Thong', 'Switch'],
    parts: { lash: ['leather', 'oxblood', 'black', 'plaited', 'braided', 'vine', 'sinew', 'silk', 'hide'], tip: ['plain', 'popper', 'barbs', 'knot', 'tails'], knob: ['ball', 'ring', 'flare', 'plain'], stocklen: [4, 6, 8], stock: WRAPS, cap: TRIMS },
    weights: { lash: 1.4, tip: 1, knob: 0.6, stocklen: 0.5, stock: 0.8, cap: 0.8 } }),
  chain: T({ n: 20, label: 'CHAIN', plural: 'CHAINS', cls: 'whip', anim: 'whip', reach: [62, 66, 70, 74, 78, 82], speed: [0.9, 1.04], mult: 0.94,
    nouns: ['Chain', 'Flail', 'Censer', 'Shackle', 'Bell-chain', 'Fetter', 'Hook-chain'],
    parts: { link: ['iron', 'steel', 'bronze', 'gold', 'silver', 'rust', 'obsidian', 'verdigris'], end: ['weight', 'hook', 'censer', 'bell', 'ball', 'sickle', 'none'], links: ['round', 'long', 'twisted'], ring: [0, 1], stock: WRAPS, cap: TRIMS },
    weights: { link: 1.4, end: 1.4, links: 0.6, ring: 0.4, stock: 0.6, cap: 0.6 } }),
  throw: T({ n: 40, label: 'THROWN', plural: 'THROWN ARMS', cls: 'throw', anim: 'throw', reach: [8], speed: [0.95, 1.12], mult: 0.9,
    nouns: ['Boomerang'],
    parts: { kind: ['boomerang', 'crossblade', 'knife', 'axe', 'disc', 'star'], arms: [2, 3, 4, 5], edge: ['plain', 'serrate', 'hooked'], hub: ['boss', 'ring', 'open'], metal: METALS, trim: TRIMS, wrap: WRAPS },
    weights: { kind: 2, arms: 0.8, edge: 0.6, hub: 0.6, metal: 1.2, trim: 0.8, wrap: 0.5 } }),
  pistol: T({ n: 22, label: 'PISTOL', plural: 'PISTOLS', cls: 'shoot', anim: 'shoot', reach: [10], speed: [0.85, 1.05], mult: 0.6,
    nouns: ['Pistol', 'Flintlock', 'Wheellock', 'Dag', 'Blunderbuss', 'Pepperbox', 'Hand Cannon', 'Dragon'],
    parts: { kind: ['flint', 'wheel', 'blunder', 'pepper', 'dag', 'double', 'cannon'], barrel: ['short', 'long', 'flared'], butt: ['bird', 'ball', 'fish'], stock: ['wood', 'ash', 'ebony', 'oak', 'lacquer', 'ivory'], metal: ['steel', 'iron', 'bronze', 'silver', 'gold', 'blued', 'copper', 'verdigris'], trim: TRIMS },
    weights: { kind: 1.6, barrel: 0.8, butt: 0.6, stock: 1, metal: 1.2, trim: 0.8 } }),
  crossbow: T({ n: 18, label: 'CROSSBOW', plural: 'CROSSBOWS', cls: 'shoot', anim: 'shoot', reach: [11], speed: [0.85, 1.02], mult: 0.7,
    nouns: ['Crossbow', 'Arbalest', 'Latchbow', 'Stonebow', 'Repeater', 'Hand Bow'],
    parts: { kind: ['hand', 'latch', 'arbalest', 'stone', 'repeater'], lath: ['straight', 'recurve', 'deep'], stirrup: [0, 1], sight: [0, 1], stock: ['wood', 'ash', 'ebony', 'oak', 'lacquer', 'horn'], prod: ['steel', 'horn', 'iron', 'ash', 'bronze', 'silver'], trim: TRIMS },
    weights: { kind: 1.6, lath: 0.8, stirrup: 0.5, sight: 0.4, stock: 1, prod: 1, trim: 0.8 } }),
  fist: T({ n: 30, label: 'FIST', plural: 'FIST WEAPONS', cls: 'stab', anim: 'stab', reach: [12, 15], speed: [1.15, 1.4], mult: 0.66,
    nouns: ['Knuckles', 'Cestus', 'Claws', 'Katar', 'Gauntlet', 'Talons', 'Spurs'],
    parts: { kind: ['knuckles', 'cestus', 'claws', 'katar', 'gauntlet', 'spiked', 'talon'], spikes: [0, 1, 2], band: [0, 1], metal: METALS, trim: TRIMS, wrap: WRAPS },
    weights: { kind: 1.8, spikes: 0.6, band: 0.4, metal: 1.2, trim: 0.8, wrap: 0.6 } }),
  rod: T({ n: 30, label: 'ROD', plural: 'RODS', cls: 'slash', anim: 'crush', kind: 'crush', reach: [27, 30, 33, 36], speed: [0.92, 1.05], mult: 1.02,
    nouns: ['Rod', 'Staff', 'Wand', 'Crozier', 'Sceptre', 'Verge', 'Rood'],
    parts: { head: ['orb', 'cage', 'crescent', 'star', 'eye', 'flame', 'antler', 'bell', 'crook', 'hand'], gem: GEMS, haft: WOODS, metal: METALS, trim: TRIMS, ferrule: [0, 1], wings: [0, 1], size: [0.9, 1.1] },
    weights: { head: 1.6, gem: 1, haft: 1, metal: 1, trim: 0.6, ferrule: 0.3, wings: 0.5, size: 0.4 } }),
  bow: T({ n: 28, label: 'BOW', plural: 'BOWS', cls: 'shoot', anim: 'bow', reach: [12], speed: [0.9, 1.08], mult: 0.74,
    nouns: ['Bow'],
    parts: { kind: ['short', 'recurve', 'reflex', 'flat', 'horse', 'long', 'composite'], stave: ['wood', 'ash', 'ebony', 'horn', 'oak', 'lacquer', 'bone', 'iron'], wrap: WRAPS, tips: TRIMS, fletch: ['white', 'black', 'red', 'green', 'grey', 'gold', 'blue'], nock: ['plain', 'hook', 'curl'], arrow: ['broad', 'bodkin', 'fork'] },
    weights: { kind: 1.6, nock: 0.6, arrow: 0.6, stave: 1.2, wrap: 0.6, tips: 0.6, fletch: 0.8 } }),
  // ---- the kinds the second forging added (n: 0, so the first pass makes none of them; n2 below is how many it made)
  colossal: T({ n: 0, label: 'COLOSSAL SWORD', plural: 'COLOSSAL SWORDS', cls: 'heavy', anim: 'heavy', reach: [60, 64], speed: [0.78, 0.9], mult: 1.95,
    nouns: ['Colossus', 'Greatblade', 'Slab', 'Doorbreaker', 'Executioner', 'Titan Sword', 'Cathedral Sword', 'Gravestone', 'Siegeblade', 'Bellwether'],
    parts: { prof: ['straight', 'broad', 'flamberge', 'montante', 'taper', 'leaf', 'blunt', 'stepped', 'serrate', 'spatula'], w: [8, 9, 10], guard: ['cross', 'winged', 'wheel', 'ring', 'down', 'block', 'crescent', 'up'], pommel: ['knob', 'wheel', 'scent', 'pear', 'gem', 'disc', 'crescent'],
      fuller: ['none', 'long', 'twin', 'ridge'], wrap: WRAPS, metal: METALS, trim: TRIMS, ricasso: [0, 1], inlay: ['none', 'runes', 'line', 'gem'], gem: GEMS },
    weights: { prof: 1.3, guard: 1.1, pommel: 0.6, metal: 1.2, trim: 1, wrap: 0.5, w: 0.7, fuller: 0.4, ricasso: 0.3, inlay: 0.4 } }),
  glaive: T({ n: 0, label: 'GYRE BLADE', plural: 'GYRE BLADES', cls: 'throw', anim: 'throw', reach: [8], speed: [0.92, 1.06], mult: 1.08,
    nouns: ['Gyre', 'Wheeling Sword', 'Homing Blade', 'Returning Sword', 'Gyre-blade', 'Wheelsword', 'Falconblade'],
    parts: { prof: ['leaf', 'straight', 'taper', 'clip', 'wavy', 'broad', 'needle', 'kris'], w: [2.6, 3, 3.4], guard: ['cross', 'crescent', 'winged', 'disc', 'sguard', 'quill', 'up', 'ring'], pommel: ['knob', 'ring', 'crescent', 'gem', 'wheel', 'fish'],
      fuller: ['none', 'long', 'twin'], wrap: WRAPS, metal: METALS, trim: TRIMS, gem: GEMS },
    weights: { prof: 1.2, guard: 1.2, pommel: 0.6, metal: 1.2, trim: 1, wrap: 0.5, w: 0.5, fuller: 0.4 } }),
  javelin: T({ n: 0, label: 'JAVELIN', plural: 'JAVELINS', cls: 'throw', anim: 'throw', reach: [8], speed: [0.9, 1.04], mult: 1.0,
    nouns: ['Javelin', 'Dart', 'Pilum', 'Assegai', 'Hurling Spear', 'Lancegay', 'Spiculum'],
    parts: { head: ['leaf', 'boar', 'pike', 'flame', 'lugged', 'partisan', 'fork'], shaft: WOODS, metal: METALS, trim: TRIMS, tassel: ['none', 'red', 'gold', 'white', 'black', 'blue'], langet: [0, 1], butt: ['none', 'spike', 'cap'] },
    weights: { head: 1.6, langet: 0.4, butt: 0.5, shaft: 1, metal: 1.2, trim: 0.8, tassel: 0.8 } }),
  flask: T({ n: 0, label: 'FLASK', plural: 'FLASKS', cls: 'throw', anim: 'throw', reach: [8], speed: [0.95, 1.1], mult: 0.96,
    nouns: ['Flask', 'Phial', 'Vial', 'Bottle', 'Ampoule', 'Retort', 'Decanter', 'Firepot'],
    parts: { glass: ['round', 'tall', 'squat', 'gourd', 'skull', 'heart', 'vial'], stopper: ['cork', 'wax', 'cloth', 'iron', 'gold'], cage: [0, 1], neck: ['short', 'long'], trim: TRIMS },
    weights: { glass: 1.6, stopper: 1, cage: 0.8, neck: 0.6, trim: 0.6 } }),
};
// how many of each kind the second forging made (src/arms.js build2): 300 in all, every one with an affliction and an art
const N2 = { sword: 20, sabre: 12, katana: 12, rapier: 10, estoc: 6, dagger: 12, knife: 6, mace: 8, morningstar: 6, hammer: 6, axe: 10, greatsword: 14, greataxe: 8, greathammer: 8,
  spear: 10, halberd: 8, whip: 8, chain: 6, throw: 8, pistol: 6, crossbow: 6, fist: 8, rod: 14, bow: 8, colossal: 24, glaive: 22, javelin: 14, flask: 20 };
for (const [k, v] of Object.entries(N2)) TYPES[k].n2 = v;
// the parts that change a weapon's shape (the rest only colour it): no two of a type may share all of these
const SHAPE = new Set(['prof', 'w', 'curve', 'fuller', 'guard', 'pommel', 'grip', 'inlay', 'tsuba', 'hamon', 'hilt', 'ricasso', 'head', 'flanges', 'size', 'butt', 'spikes', 'band', 'face', 'back', 'top', 'langet', 'hole', 'bands', 'tip', 'end', 'kind', 'arms', 'rivets', 'ferrule', 'bolster', 'point', 'edge', 'hub', 'barrel', 'lath', 'stirrup', 'sight', 'knob', 'stocklen', 'links', 'ring', 'wings', 'nock', 'arrow', 'glass', 'stopper', 'cage', 'neck']);
export const TYPE_IDS = Object.keys(TYPES);
// the throwing arms are named for what they are, not for their type
const THROW_NOUNS = { boomerang: ['Boomerang', 'Rang', 'Wing', 'Crook'], crossblade: ['Crossblade', 'Pinwheel', 'Star-cross'], knife: ['Throwing Knife', 'Darts', 'Flight-knife', 'Quill'], axe: ['Throwing Axe', 'Francisca', 'Hurling Axe'], disc: ['Chakram', 'Ring-blade', 'Moon-disc', 'Hoop'], star: ['Caltrop Star', 'Shuriken', 'Spur-star'] };
const PISTOL_NOUNS = { flint: ['Flintlock', 'Pistol'], wheel: ['Wheellock'], blunder: ['Blunderbuss', 'Dragon'], pepper: ['Pepperbox'], dag: ['Dag'], double: ['Twin-barrel', 'Double Pistol'], cannon: ['Hand Cannon', 'Bombard'] };
const BOW_NOUNS = { hand: ['Hand Crossbow', 'Crossbow'], latch: ['Latchbow'], arbalest: ['Arbalest'], stone: ['Stonebow', 'Pellet-bow'], repeater: ['Repeater', 'Chu-bow'] };
const FIST_NOUNS = { knuckles: ['Knuckles', 'Knuckle-duster'], cestus: ['Cestus', 'Hand-wraps'], claws: ['Claws', 'Hand-claw'], katar: ['Katar', 'Punch-blade'], gauntlet: ['Gauntlet', 'Fist'], spiked: ['Spiked Knuckles', 'Spurs'], talon: ['Talons', 'Hook-claws'] };
const HALBERD_NOUNS = { halberd: ['Halberd'], glaive: ['Glaive'], bill: ['Bill', 'Billhook'], voulge: ['Voulge'], guisarme: ['Guisarme'], poleaxe: ['Poleaxe'], scythe: ['Scythe', 'War Scythe'], bec: ['Bec de Corbin', 'Crow-bill'] };
const BOW_KIND = { short: ['Shortbow', 'Bow'], recurve: ['Recurve Bow', 'Recurve'], reflex: ['Reflex Bow'], flat: ['Flatbow'], horse: ['Horse Bow', 'Saddle Bow'], long: ['Longbow', 'Yew Bow'], composite: ['Horn Bow', 'Composite Bow'] };
const SPEAR_NOUNS = { leaf: ['Spear'], lugged: ['Winged Spear', 'Lugged Spear'], partisan: ['Partisan'], trident: ['Trident'], boar: ['Boar Spear'], ranseur: ['Ranseur'], pike: ['Pike'], fork: ['War Fork'], flame: ['Flame Spear'] };

// ---------------------------------------------------------------- specials
// what each class of arms tends to carry (more entries = more often)
const SPECIALS = {
  blade: ['el', 'el', 'el', 'crit', 'crit', 'drain', 'slow', 'pierce', 'mana', 'leech', 'gold', 'xp', 'lck', 'str', 'def'],
  point: ['el', 'el', 'crit', 'crit', 'pierce', 'pierce', 'drain', 'slow', 'mana', 'xp', 'lck', 'def'],
  short: ['el', 'el', 'crit', 'crit', 'crit', 'drain', 'drain', 'slow', 'slow', 'leech', 'gold', 'lck', 'mana'],
  blunt: ['el', 'el', 'stun', 'stun', 'knock', 'knock', 'pierce', 'str', 'def', 'xp', 'gold', 'drain'],
  axe: ['el', 'el', 'crit', 'drain', 'drain', 'knock', 'stun', 'leech', 'str', 'gold', 'slow'],
  pole: ['el', 'el', 'pierce', 'pierce', 'knock', 'slow', 'crit', 'def', 'xp', 'stun'],
  lash: ['el', 'el', 'slow', 'slow', 'stun', 'drain', 'crit', 'gold', 'lck', 'mana'],
  thrown: ['el', 'el', 'crit', 'pierce', 'slow', 'stun', 'gold', 'lck', 'drain'],
  staff: ['el', 'el', 'el', 'el', 'mana', 'mana', 'mana', 'xp', 'stun', 'drain', 'lck', 'def'],
  shot: ['el', 'pierce', 'pierce', 'crit', 'crit', 'knock', 'stun', 'slow', 'gold', 'xp'],
};
const GROUP = { rod: 'staff', bow: 'shot', sword: 'blade', sabre: 'blade', katana: 'blade', greatsword: 'blade', rapier: 'point', estoc: 'point', dagger: 'short', knife: 'short', fist: 'short', mace: 'blunt', morningstar: 'blunt', hammer: 'blunt', greathammer: 'blunt', axe: 'axe', greataxe: 'axe', spear: 'pole', halberd: 'pole', whip: 'lash', chain: 'lash', throw: 'thrown', pistol: 'shot', crossbow: 'shot', colossal: 'blade', glaive: 'thrown', javelin: 'pole', flask: 'thrown' };
function special(k, tier, R) {
  const t = tier;
  switch (k) {
    case 'el': return { el: null };                                     // filled in below
    case 'crit': return { crit: 6 + Math.round(t * 0.8) };
    case 'drain': return { drain: 1 + Math.floor(t / 6) };
    case 'slow': return { slow: 50 + t * 4 };
    case 'stun': return { stun: 15 + t };
    case 'knock': return { knock: 3 + Math.floor(t / 5) };
    case 'pierce': return { pierce: true };
    case 'mana': return { mana: 1 + Math.floor(t / 8) };
    case 'leech': return { leech: 2 + Math.floor(t / 3) };
    case 'gold': return { gold: 15 + t * 3 };
    case 'xp': return { xp: 10 + t * 2 };
    case 'lck': return { lck: 2 + Math.floor(t / 3) };
    case 'str': return { str: 1 + Math.floor(t / 4) };
    case 'def': return { def: 1 + Math.floor(t / 3) };
  }
  return {};
}
// how strongly a special costs attack
const SPEC_COST = { el: 0.93, crit: 0.92, drain: 0.92, slow: 0.95, stun: 0.94, knock: 0.97, pierce: 0.92, mana: 0.96, leech: 0.96, gold: 0.98, xp: 0.98, lck: 0.97, str: 0.94, def: 0.96 };

// ---------------------------------------------------------------- afflictions: what a blow leaves in them (src/afflict.js)
// el: the element it meets the foes' weak / resist as; word: the book's one line; the look is afflict.js's
export const AFFLICT = {
  burn: { el: 'fire', word: 'BURNS' }, frost: { el: 'ice', word: 'FREEZES' }, shock: { el: 'storm', word: 'ARCS' }, radiance: { el: 'holy', word: 'SMITES' },
  curse: { el: 'dark', word: 'CURSES' }, bleed: { el: 'blood', word: 'BLEEDS' }, gust: { el: 'wind', word: 'GUSTS' }, quake: { el: 'earth', word: 'QUAKES' },
  poison: { el: 'poison', word: 'POISONS' }, acid: { el: 'acid', word: 'CORRODES' }, stone: { el: 'earth', word: 'PETRIFIES' }, void: { el: 'dark', word: 'SIPHONS' },
};
export const AFF_IDS = Object.keys(AFFLICT);
export const EL_AFF = { fire: 'burn', ice: 'frost', storm: 'shock', holy: 'radiance', dark: 'curse', blood: 'bleed', wind: 'gust', earth: 'quake', poison: 'poison', acid: 'acid' };
// the metal an affliction favours, and the words it lends a name
const AFF_METAL = { burn: ['ember', 'copper', 'crimson'], frost: ['frost', 'silver', 'blued'], shock: ['blued', 'silver', 'steel'], radiance: ['gold', 'silver', 'ivory'], curse: ['obsidian', 'iron', 'blued'], bleed: ['crimson', 'rust', 'iron'],
  gust: ['silver', 'jade', 'steel'], quake: ['bronze', 'copper', 'rust'], poison: ['verdigris', 'jade', 'obsidian'], acid: ['verdigris', 'copper', 'rust'], stone: ['ivory', 'iron', 'steel'], void: ['obsidian', 'blued', 'iron'] };
const AFF_ADJ = { burn: ['Hearth', 'Searing', 'Blazing', 'Firebrand', 'Charring', 'Kiln-hot', 'Smoking', 'Flaring', 'Torch', 'Sulphur'], frost: ['Rimed', 'Hoar', 'Freezing', 'Icebound', 'Winterborn', 'Glacier', 'Shivering', 'Snowfast', 'Frostfell', 'Iceveined'],
  shock: ['Arcing', 'Thunderstruck', 'Sparking', 'Fulminant', 'Storm-forged', 'Voltaic', 'Crackled', 'Skyfire', 'Bolt-touched', 'Humming'], radiance: ['Radiant', 'Aureate', 'Saintly', 'Dawnlit', 'Gleaming', 'Lauded', 'Hymnal', 'Candlemass', 'Haloed', 'Seraph'],
  curse: ['Accursed', 'Hexed', 'Baleful', 'Damned', 'Ill-starred', 'Maledict', 'Bewitched', 'Doomed', 'Wormwood', 'Grieving'], bleed: ['Bloodletting', 'Opening', 'Vein-cutting', 'Haemal', 'Red-weeping', 'Lancing', 'Flaying', 'Scarring', 'Gashing', 'Rending'],
  gust: ['Whirling', 'Squalling', 'Updraught', 'Cyclone', 'Gale-borne', 'Tempest-tossed', 'Kestrel', 'Sky-cut', 'Breathless', 'Northwind'], quake: ['Quaking', 'Rumbling', 'Bedrock', 'Shatterstone', 'Landslide', 'Tremor', 'Cairn', 'Faultline', 'Avalanche', 'Monolith'],
  poison: ['Venomous', 'Nightshade', 'Hemlock', 'Toxic', 'Blighted', 'Adder-fanged', 'Belladonna', 'Wolfsbane', 'Foxglove', 'Miasmic'], acid: ['Corroding', 'Vitriol', 'Caustic', 'Mordant', 'Etching', 'Gall-bitter', 'Searwater', 'Lye', 'Aqua Fortis', 'Dissolving'],
  stone: ['Gorgon', 'Petrifying', 'Basilisk', 'Statuary', 'Marbled', 'Stilling', 'Graven-eyed', 'Calcined', 'Lithic', 'Mausoleum'], void: ['Hollowing', 'Abyssal', 'Voidtouched', 'Unmaking', 'Emptied', 'Nether', 'Siphoning', 'Lacuna', 'Echoless', 'Nameless'] };
const AFF_PRE = { burn: ['Hearth', 'Fire', 'Blaze', 'Char', 'Torch', 'Coal'], frost: ['Ice', 'Winter', 'Glacier', 'Snow', 'Rime', 'Chill'], shock: ['Volt', 'Arc', 'Thunder', 'Bolt', 'Spark', 'Fulmen'], radiance: ['Dawn', 'Sun', 'Halo', 'Glory', 'Hymn', 'Lux'],
  curse: ['Hex', 'Bane', 'Doom', 'Woe', 'Grief', 'Wraith'], bleed: ['Vein', 'Gash', 'Rend', 'Scar', 'Flay', 'Lance'], gust: ['Gale', 'Squall', 'Cyclone', 'Draught', 'Kestrel', 'Zephyr'], quake: ['Quake', 'Rumble', 'Cairn', 'Boulder', 'Rift', 'Tremor'],
  poison: ['Venom', 'Adder', 'Hemlock', 'Blight', 'Bane', 'Wasp'], acid: ['Vitriol', 'Lye', 'Gall', 'Etch', 'Bile', 'Caustic'], stone: ['Gorgon', 'Basilisk', 'Marble', 'Statue', 'Cockatrice', 'Granite'], void: ['Void', 'Abyss', 'Hollow', 'Lacuna', 'Nether', 'Null'] };
const AFF_LINE = {
  burn: ['Whatever it bites keeps burning after.', 'It leaves them alight and screaming.', 'The wound it opens catches like tinder.'], frost: ['Strike often enough and they freeze where they stand.', 'Rime climbs them blow by blow until they are ice.', 'It stills whatever it cuts, then shatters it.'],
  shock: ['Each blow leaps on to the nearest of them.', 'Lightning jumps from the wound to the next fool.', 'It arcs from one to another like a struck bell.'], radiance: ['The dead come apart in its light.', 'It sears the risen with the old blessing.', 'Light pours from every wound it opens.'],
  curse: ['What it marks takes every blow the harder.', 'A sigil burns over whatever it cuts.', 'It lays a doom on them that deepens each wound.'], bleed: ['Cut them enough and they open all at once.', 'Its wounds will not close; then they burst.', 'Blood builds in them until it cannot be held.'],
  gust: ['It throws them off their feet in a gust.', 'A whirlwind follows it into them.', 'The air itself shoves them away.'], quake: ['The floor shakes them off their feet.', 'It lands like the castle settling.', 'Stone answers each blow it strikes.'],
  poison: ['Its venom works on them long after.', 'They sicken and keep sickening.', 'Every cut carries a drop of something foul.'], acid: ['It eats through armour, then through them.', 'Plate smokes and runs where it touches.', 'Whatever it wets it softens for the next blow.'],
  stone: ['Strike often enough and they turn to stone.', 'Grey creeps up them from the wound.', 'They harden, slow, and stand still forever.'], void: ['It drinks their strength into his mana.', 'Their power runs out of the wound and into him.', 'Each blow hollows them and fills him.'],
};

// ---------------------------------------------------------------- arts: UP + STRIKE loosed for mana (src/techs.js runs them)
// mp: the mana it costs; k: how hard it strikes against his attack; the art takes on the colour of the weapon's affliction
export const TECHS = {
  wave: { name: 'CRESCENT WAVE', mp: 6, k: 1.1, text: 'A crescent of its edge flies on ahead.' },
  hurl: { name: 'GYRE', mp: 5, k: 1, text: 'Let fly, it wheels out through them and comes home.' },
  flurry: { name: 'THOUSANDFOLD', mp: 8, k: 0.55, text: 'Five cuts in the time of one.' },
  blink: { name: 'SHADOWSTEP', mp: 9, k: 1.3, text: 'He is through them before the blade is seen.' },
  pillar: { name: 'ERUPTION', mp: 7, k: 0.9, text: 'The floor bursts open in a line ahead of him.' },
  quake: { name: 'GROUNDBREAKER', mp: 8, k: 1, text: 'The blow runs along the floor both ways.' },
  shards: { name: 'SHARD FAN', mp: 7, k: 0.6, text: 'A fan of splinters flies out from the swing.' },
  chain: { name: 'CHAIN LIGHTNING', mp: 9, k: 0.9, text: 'A bolt that leaps from one to the next.' },
  nova: { name: 'NOVA', mp: 9, k: 1.2, text: 'The air round him bursts outward.' },
  rain: { name: 'SKYFALL', mp: 8, k: 0.8, text: 'Blades fall out of the dark on them.' },
  drill: { name: 'SPIRAL LANCE', mp: 8, k: 0.45, text: 'He drives forward on the point, again and again.' },
  vortex: { name: 'GALE SPIRAL', mp: 9, k: 0.4, text: 'A whirlwind goes out and drags them in.' },
  bloom: { name: 'MIASMA', mp: 8, k: 0.3, text: 'A foul cloud hangs where it lands.' },
  souls: { name: 'MOURNING CHOIR', mp: 14, k: 0.35, text: 'Three souls circle him and strike what comes near.' },
  muster: { name: 'SPECTRAL HOST', mp: 16, k: 0.8, text: 'A ghostly file of the castle\'s dead charges with him.' },
  volley: { name: 'VOLLEY', mp: 6, k: 0.8, text: 'Five loosed at once in a fan.' },
  split: { name: 'SPLINTER', mp: 5, k: 0.75, text: 'Thrown, it splits in three.' },
  iai: { name: 'MOONCUT', mp: 10, k: 1.8, text: 'A drawing cut so fast the room goes still.' },
  whirl: { name: 'WHIRLWIND', mp: 9, k: 0.6, text: 'He spins, and everything near him is cut.' },
};
export const TECH_IDS = Object.keys(TECHS);
// which arts a kind of weapon knows, and which an affliction lends it
const TECH_POOL = { sword: ['wave', 'hurl', 'flurry', 'rain'], sabre: ['wave', 'flurry', 'blink'], katana: ['iai', 'blink', 'flurry'], rapier: ['flurry', 'blink', 'drill'], estoc: ['drill', 'blink'],
  dagger: ['flurry', 'blink', 'hurl'], knife: ['hurl', 'flurry'], mace: ['quake', 'nova'], morningstar: ['quake', 'nova'], hammer: ['quake', 'hurl'], axe: ['hurl', 'whirl'],
  greatsword: ['wave', 'quake', 'rain'], colossal: ['wave', 'quake', 'rain', 'muster'], greataxe: ['whirl', 'quake'], greathammer: ['quake', 'nova'], spear: ['drill', 'rain'], halberd: ['whirl', 'drill'],
  whip: ['chain', 'whirl', 'vortex'], chain: ['whirl', 'vortex'], throw: ['split', 'rain'], glaive: ['split', 'rain'], javelin: ['split', 'rain'], flask: ['bloom', 'nova'],
  pistol: ['volley'], crossbow: ['volley', 'rain'], bow: ['volley', 'rain'], fist: ['flurry', 'quake', 'blink'], rod: ['nova', 'souls', 'rain'] };
const AFF_TECH = { burn: 'pillar', frost: 'shards', shock: 'chain', radiance: 'nova', curse: 'souls', bleed: 'flurry', gust: 'vortex', quake: 'quake', poison: 'bloom', acid: 'bloom', stone: 'quake', void: 'souls' };
const RANGED = new Set(['throw', 'glaive', 'javelin', 'flask', 'pistol', 'crossbow', 'bow']);
function techFor(type, aff, h) {
  const pool = [...TECH_POOL[type]]; const a = aff && AFF_TECH[aff];
  if (a && !RANGED.has(type) || a === 'bloom' || a === 'nova') pool.push(a, a);   // an affliction's own art is the likelier
  return pool[h % pool.length];
}

// ---------------------------------------------------------------- words
const ROLES = ['Sexton', 'Bellringer', 'Verger', 'Chaplain', 'Gaoler', 'Headsman', 'Steward', 'Falconer', 'Ostler', 'Chandler', 'Scrivener', 'Cellarer', 'Almoner', 'Warden', 'Seneschal', 'Castellan',
  'Reeve', 'Huntsman', 'Ferryman', 'Lamplighter', 'Gravedigger', 'Choirmaster', 'Apothecary', 'Armourer', 'Tanner', 'Cooper', 'Glazier', 'Clockmaker', 'Stargazer', 'Gardener', 'Kennelman', 'Beekeeper',
  'Sacristan', 'Pilgrim', 'Penitent', 'Widow', 'Abbess', 'Novice', 'Hermit', 'Mourner', 'Drover', 'Tinker', 'Jester', 'Duellist', 'Sentinel', 'Exile', 'Heretic', 'Inquisitor', 'Prior', 'Margrave',
  'Duchess', 'Baron', 'Squire', 'Herald', 'Pardoner', 'Friar', 'Smuggler', 'Brigand', 'Ratcatcher', 'Rope-maker', 'Bell-founder', 'Dyer', 'Butcher', 'Poacher', 'Watchman', 'Cartographer', 'Organist',
  'Embalmer', 'Midwife', 'Toll-keeper', 'Lockwarden', 'Vintner', 'Miller', 'Shepherd', 'Pikeman', 'Mercenary', 'Hangman', 'Turnkey', 'Bishop', 'Canoness', 'Wainwright', 'Furrier', 'Carillonneur'];
const PEOPLE = ['Corvin', 'Maud', 'Ysolde', 'Benedek', 'Ottilie', 'Wendel', 'Ivo', 'Agathe', 'Radomir', 'Sibyl', 'Tamsin', 'Hesper', 'Orsolya', 'Bertram', 'Lisette', 'Marek', 'Vesna', 'Doran', 'Isembard',
  'Gunhild', 'Ermengarde', 'Torvald', 'Fenwick', 'Aldous', 'Brannoc', 'Cressida', 'Dunstan', 'Eluned', 'Florian', 'Godric', 'Hildegund', 'Imre', 'Jutta', 'Kasimir', 'Leofric', 'Mirela', 'Nennius',
  'Oswin', 'Petronel', 'Quenburga', 'Roderic', 'Selwyn', 'Thibault', 'Ulrike', 'Valery', 'Wulfstan', 'Xenia', 'Yvain', 'Zdenka', 'Old Hesk', 'Mother Gall', 'Brother Anselm', 'Sister Mabyn', 'Abbot Crane',
  'Lady Ashworth', 'Sir Halloran', 'Dame Oriel', 'Captain Vey', 'Father Lowe'];
const ADJ = ['Ashen', 'Weeping', 'Hollow', 'Gilt', 'Pale', 'Bitter', 'Sallow', 'Moonlit', 'Rusted', 'Wretched', 'Thorned', 'Tolling', 'Sable', 'Gloaming', 'Briar', 'Mire', 'Salt', 'Gaunt', 'Candlelit',
  'Sorrowing', 'Penitent', 'Unshriven', 'Lamenting', 'Drowned', 'Forsaken', 'Hushed', 'Graven', 'Shrouded', 'Waning', 'Cracked', 'Widowed', 'Crowned', 'Fallen', 'Last', 'Quiet', 'Long', 'Low',
  'Grey', 'Cold', 'Hungry', 'Patient', 'Faithful', 'Faithless', 'Honest', 'Crooked', 'Little', 'Old', 'Errant', 'Sworn', 'Oathless', 'Blind', 'Hooded', 'Vigil', 'Matins', 'Lauds', 'Vesper', 'Compline',
  'Seventh', 'Twelfth', 'Lantern', 'Tallow', 'Mourning', 'Winding', 'Gallows', 'Pauper\'s', 'Beggar\'s', 'Orphan', 'Kindly', 'Grim', 'Sullen', 'Restless', 'Wakeful', 'Sleepless', 'Nameless', 'Unmarked',
  'Gravebound', 'Bell-struck', 'Moth-eaten', 'Mended', 'Notched', 'Plain', 'Humble', 'Proud', 'Weary', 'Merciful', 'Merciless', 'Tender', 'Cruel', 'Lonely', 'Jealous', 'Unforgiving', 'Penny'];
const EL_ADJ = { fire: ['Ember', 'Cinder', 'Kindled', 'Smouldering', 'Pyre', 'Scorched', 'Burning', 'Brazier', 'Ashfall', 'Furnace'], ice: ['Rime', 'Hoarfrost', 'Winter', 'Frozen', 'Sleet', 'Glacial', 'Frostbitten', 'Snowbound', 'Icebound', 'Wintry'],
  storm: ['Thunder', 'Squall', 'Stormwrought', 'Crackling', 'Tempest', 'Thunderous', 'Lightning', 'Stormcalled', 'Galvanic', 'Rolling'], holy: ['Hallowed', 'Blessed', 'Sanctified', 'Shriven', 'Consecrated', 'Anointed', 'Haloed', 'Sainted', 'Chrism', 'Votive'],
  dark: ['Umbral', 'Starless', 'Eclipsed', 'Nightborn', 'Midnight', 'Lightless', 'Shadowed', 'Moonless', 'Benighted', 'Gloom'], blood: ['Sanguine', 'Crimson', 'Bled', 'Scarlet', 'Gory', 'Red-handed', 'Bloodied', 'Vein', 'Leeching', 'Ruddy'],
  wind: ['Gale', 'Gusting', 'Zephyr', 'Skyward', 'Howling', 'Whistling', 'Windswept', 'Soaring', 'Windborne', 'Skirling'], earth: ['Barrow', 'Loam', 'Granite', 'Clay', 'Mossgrown', 'Deepstone', 'Flint', 'Bedrock', 'Quarry', 'Rootbound'] };
const EL_PRE = { fire: ['Ember', 'Cinder', 'Pyre', 'Ash', 'Brand', 'Kiln'], ice: ['Rime', 'Frost', 'Sleet', 'Hoar', 'Thaw', 'Floe'], storm: ['Thunder', 'Storm', 'Squall', 'Spark', 'Bolt', 'Gale'], holy: ['Saint', 'Halo', 'Vigil', 'Shrift', 'Matin', 'Chrism'],
  dark: ['Night', 'Gloam', 'Shade', 'Umber', 'Murk', 'Dusk'], blood: ['Blood', 'Gore', 'Vein', 'Red', 'Leech', 'Rue'], wind: ['Gust', 'Wind', 'Sky', 'Kite', 'Swift', 'Draught'], earth: ['Stone', 'Barrow', 'Loam', 'Flint', 'Clay', 'Root'] };
const PLACE_ADJ = ['Gallery', 'Undercroft', 'Belfry', 'Cloister', 'Ossuary', 'Chapel', 'Foundry', 'Rampart', 'Oubliette', 'Orangery', 'Scriptorium', 'Gatehouse', 'Larder', 'Kennel', 'Vestry', 'Crypt', 'Moat',
  'Sluice', 'Clocktower', 'Barbican', 'Postern', 'Solar', 'Buttery', 'Chantry', 'Charnel', 'Reliquary', 'Almonry', 'Lazaret', 'Mews', 'Sacristy', 'Refectory', 'Infirmary', 'Tithe-barn', 'Cellar', 'Garret',
  'Bastion', 'Keep', 'Spire', 'Aqueduct', 'Menagerie', 'Observatory', 'Armoury', 'Conservatory', 'Stacks', 'Bell-loft', 'Lychgate', 'Wellhouse', 'Dovecote', 'Icehouse', 'Brewhouse', 'Granary', 'Cistern'];
const OF = ['Velscour', 'the Belfry', 'Saint Ysolde', 'the Long Gallery', 'the Low Chapel', 'Thornwick', 'Hollowmere', 'Greyfold', 'the Drowned Choir', 'the Last Vigil', 'the Ninth Bell', 'Morrow Hill',
  'the Quiet Hours', 'the Seventh Door', 'Ashby', 'the Salt Road', 'the Gibbet', 'the Moat', 'Saint Corvin', 'the Orangery', 'the Stair', 'the Font', 'Candlemas', 'the Wake', 'Lent', 'the Lychgate',
  'Saint Mabyn', 'the Cracked Bell', 'the Undertow', 'the Wolf Moon', 'Black Fen', 'the Ninth Hour', 'Saint Oriel', 'Gallowmoor', 'the Weir', 'the Old Rite', 'the Pale Court', 'Saint Anselm', 'the Tithe',
  'the Starless Night', 'Dunmere', 'the Burning Abbey', 'the Hollow Crown', 'the Ferry', 'Eastgate', 'the Plague Year', 'the Second Siege', 'the Lost Choir', 'Wickfold', 'the Narrow House', 'the Last Rites'];
const PRE = ['Grave', 'Bell', 'Dusk', 'Ash', 'Thorn', 'Rook', 'Moon', 'Cinder', 'Hollow', 'Briar', 'Gloam', 'Rime', 'Mourn', 'Knell', 'Raven', 'Wolf', 'Gall', 'Wither', 'Candle', 'Tallow', 'Crypt', 'Shroud',
  'Pyre', 'Mire', 'Marrow', 'Bone', 'Weep', 'Hush', 'Night', 'Star', 'Storm', 'Blood', 'Vigil', 'Gibbet', 'Lych', 'Sorrow', 'Widow', 'Heron', 'Owl', 'Moth', 'Wasp', 'Adder', 'Hare', 'Crow', 'Stag', 'Toad'];
const SUF = { blade: ['wake', 'fang', 'tongue', 'tooth', 'kiss', 'bite', 'brand', 'song', 'edge', 'sliver', 'weep', 'whisper'], point: ['sting', 'needle', 'thorn', 'quill', 'spur', 'prick', 'splinter', 'wink'],
  short: ['tooth', 'sting', 'nip', 'fang', 'quill', 'kiss', 'secret', 'sliver'], blunt: ['breaker', 'knell', 'toll', 'fall', 'mourn', 'hammer', 'knock', 'thud', 'mauler', 'crack'],
  axe: ['cleaver', 'splitter', 'render', 'reaver', 'bite', 'hewer', 'feller', 'chopper'], pole: ['reach', 'spur', 'thorn', 'sting', 'warden', 'pike', 'tine', 'gaff'],
  lash: ['lash', 'coil', 'tail', 'sting', 'song', 'crack', 'switch', 'snare'], staff: ['staff', 'rod', 'wand', 'verge', 'crook', 'light', 'eye', 'call'], thrown: ['wing', 'flight', 'spin', 'arc', 'return', 'hawk', 'swift', 'star'], shot: ['call', 'crack', 'roar', 'spark', 'bark', 'knell', 'cough', 'clap'] };

// lore: what is said about it (any weapon), and what a kind of weapon has seen
const LORE = [
  'It was buried with its owner and did not stay buried.', 'Nobody remembers sharpening it. It is sharp.', 'Taken from a knight who no longer needed hands.', 'It hums when the bells ring.',
  'Found standing upright in a fresh grave.', 'It has been mended more often than it has been cleaned.', 'The maker\'s mark has been filed away.', 'It was hidden in a chimney for forty winters.',
  'Pawned twice, stolen thrice, never sold.', 'A gift from a bride who did not marry.', 'The castle\'s ravens follow whoever carries it.', 'It came up in a fisherman\'s net from the moat.',
  'Its last owner swore it was lucky. He is in the ossuary.', 'Someone scratched a prayer into it. Most of it has worn off.', 'It was a wedding present. The marriage did not last the week.',
  'Kept wrapped in a choir robe behind the organ.', 'It smells faintly of candle smoke and never stops.', 'It was won at dice from a dead man.', 'The librarian has a book about it. He will not lend it.',
  'It still has a little of someone else\'s blood on it.', 'It was made for a left hand. It does not seem to mind.', 'It was carried at the last siege and never cleaned.', 'Its scabbard was lost. Nobody misses it.',
  'An old woman left it on the chapel step.', 'It turns up in places it was not left.', 'Bought with a year of a mercenary\'s pay.', 'It was meant for a saint\'s tomb and went astray.',
  'It has a name scratched near the hilt, and a date, and a cross.', 'It once belonged to a man who never lost a fight, until he did.', 'Rats will not go near it.', 'It was forged for a war that ended first.',
  'Three owners in a single night, they say.', 'It sat in the castle\'s lost-and-found for a century.', 'The edge was set by a blind smith by touch alone.', 'It was the only thing left of a burnt abbey.',
  'Hung over a hearth so long the hilt went black.', 'Carried by a watchman who saw something on the stair.', 'It was traded for a horse, then for a goat, then for a song.', 'It has outlived four kings.',
  'Its owner walked into the castle and never came out. It did.', 'The dead seem to know its sound.', 'Nobody has ever written down where it came from.', 'It was used to cut the bell rope in the plague year.',
  'A priest blessed it, then asked for it back.', 'It was found in a drowned man\'s hand.', 'Dropped by a thief on his way down the well.', 'It was carried at a funeral and kept by mistake.',
  'Its first owner was a coward. It is not.', 'It is heavier at midnight. Everyone says so.', 'It went missing from the armoury and was never reported.', 'A pilgrim carried it all the way here, and no further.',
  'It was in the castle when the castle was built.', 'There is a nick in it from the night of the long knives.', 'Someone loved it enough to oil it every day.', 'It was cheap. It has proved its worth.',
];
const LORE_T = {
  sword: ['A sword for a sentry who meant to keep his post.', 'The steel was folded in the castle forge before the fires went out.', 'A plain soldier\'s sword that has done more than its share.', 'Its balance point sits a finger past the guard.'],
  sabre: ['A cavalry blade without a horse.', 'Made for cutting from the saddle at a gallop.', 'Curved to drag through what it meets.', 'A blade for the quick and the reckless.'],
  katana: ['It came a long way east to west, and liked none of it.', 'The edge carries a line like water where it was hardened.', 'Its wrap was redone by a careful hand.', 'Drawn and cut in one motion, as it was made to be.'],
  rapier: ['A duellist\'s blade. It expects to be answered.', 'Fast, long, and vain about it.', 'It has settled more arguments than any court.', 'Keep them at the end of it and they cannot touch you.'],
  estoc: ['Made for the gap in a breastplate and nothing else.', 'No edge to speak of: all point, all purpose.', 'It finds the joint in armour like a key finds a lock.'],
  dagger: ['A blade for the last word.', 'Small enough to hide in a sleeve, sharp enough to matter.', 'It ended a quarrel in the chapter house.', 'A mercy blade: it was made to finish things.'],
  knife: ['A working knife that took up other work.', 'It has skinned rabbits and worse.', 'From a kitchen where nobody cooks any more.'],
  mace: ['Flanged to break plate, or what is under it.', 'An officer\'s weapon. The officer is gone.', 'It rings like a bell on a helmet.'],
  morningstar: ['Its spikes were hammered in by a peasant militia.', 'A watchman\'s answer to an argument.', 'The spikes have been resharpened, lovingly.'],
  hammer: ['One face to crush, one point to pierce.', 'It was a roofer\'s hammer before the war.', 'Made to open helmets like nuts.'],
  axe: ['A woodsman\'s axe that went to war.', 'It bites deep and does not let go.', 'The haft was replaced. The head never was.', 'It has split doors, shields and worse.'],
  greatsword: ['It needs two hands and a reason.', 'Carried at the head of a procession, once.', 'Its swing clears a doorway.', 'Too long to sheathe, too proud to try.'],
  greataxe: ['The headsman\'s own, taken from the block.', 'Swung once, it ends a quarrel.', 'Its weight does most of the work.'],
  greathammer: ['A smith\'s sledge, grown ambitious.', 'It brings down walls, and whoever is behind them.', 'Lifting it is a prayer. Bringing it down is an answer.'],
  spear: ['A spear for the gate, to keep the dead at the length of it.', 'The shaft has been replaced. The head is very old.', 'It reaches past a shield and into the man.'],
  halberd: ['A guard\'s polearm, made for a long corridor.', 'Hook, blade and spike: it has an answer for everything.', 'It stood in the gatehouse rack for a hundred years.'],
  whip: ['Plaited by a drover with a lot of time and a long road.', 'It cracks like a pistol and reaches farther.', 'Its crack can be heard from the far end of the hall.'],
  chain: ['Taken off a wall in the oubliette.', 'Heavy links, and every one of them a grudge.', 'It swings like a censer and hits like a bell.'],
  throw: ['It comes back to the hand that throws it well.', 'Balanced to fly true and turn home.', 'Thrown by a poacher in the deer park, long ago.'],
  pistol: ['Slow to load. Worth the wait.', 'Powder, ball and patience.', 'It barks once and the room goes quiet.'],
  crossbow: ['Wound with a crank and a curse.', 'A hunter\'s bow, small enough for one hand.', 'The bolt is quiet. The man it hits is not.'],
  rod: ['A rod from a magister\'s study, heavy at the head.', 'Its head was carved to hold a stone, and the stone holds something else.', 'A churchman\'s staff, used for more than walking.'],
  bow: ['Strung for a poacher\'s arm, pulled for a soldier\'s.', 'It sings when it lets go.', 'A hunter\'s bow that came to hunt the dead.'],
  fist: ['For when there is no room to swing.', 'It turns a fist into an argument.', 'A brawler\'s friend, scarred from tavern floors.'],
  colossal: ['A slab of a sword, taller than the man who swings it.', 'It takes a whole body to lift and a whole room to swing.', 'Forged for a giant, or a fool.', 'Where it lands, the floor remembers.'],
  glaive: ['A sword made to be thrown, and to come back.', 'Balanced at its heart, so it wheels and turns home.', 'It leaves the hand cutting and returns to it clean.', 'Thrown well, it passes through them twice.'],
  javelin: ['Light enough to throw, heavy enough to matter.', 'It goes through the first and into the next.', 'A soldier\'s throwing spear, cast from the wall.'],
  flask: ['An alchemist\'s answer, thrown.', 'Glass, a stopper, and something that wants out.', 'It breaks where it lands, and what it holds spreads.', 'Mind the fumes.'],
};
const SPEC_LINE = {
  crit: ['It finds the gap every time.', 'It knows where the heart is.', 'Now and then it strikes true and deep.'],
  drain: ['It drinks, and he is the better for it.', 'Each wound it opens closes one of his.', 'What it takes from them, it gives to him.'],
  slow: ['Its bite leaves them dragging a leg.', 'Whatever it cuts moves slower after.', 'A barbed edge that hobbles.'],
  stun: ['One knock and they forget their names.', 'It rings their heads like bells.', 'Struck true, they stand dazed.'],
  knock: ['It sends them back the way they came.', 'Every blow throws them back.', 'It hits like a cart horse.'],
  pierce: ['Mail parts for it like a curtain.', 'Armour does not trouble it.', 'Plate, bone or shell: it goes through.'],
  mana: ['Each blow gives back a breath of mana.', 'It feeds the spells he has ready.', 'Every hit wakes something arcane.'],
  leech: ['Every death it deals feeds him.', 'Each one it kills gives him a little life.', 'The dead pay him in blood.'],
  gold: ['Coins fall out of whatever it opens.', 'Its owners always died rich.', 'Gold follows it like flies follow meat.'],
  xp: ['It teaches him something with every swing.', 'Each fight with it is a lesson.', 'It makes an old hand of a young one.'],
  lck: ['Lucky, in the way only stolen things are.', 'Fortune likes whoever carries it.', 'It has a way of landing well.'],
  str: ['It makes the arm that holds it stronger.', 'Carrying it is training enough.', 'His grip tightens round it.'],
  def: ['Its guard has turned a hundred blows.', 'It parries almost on its own.', 'Held up, it is half a shield.'],
  fire: ['It burns what it bites.', 'The edge never cools.', 'Whatever it cuts catches.'], ice: ['Frost creeps out along it and into them.', 'It is cold enough to stick to the hand.', 'It leaves rime in every wound.'],
  storm: ['It cracks like a struck bell.', 'Sparks jump from it before it lands.', 'The air smells of thunder round it.'], holy: ['The dead cannot bear its touch.', 'It was blessed at every altar in the castle.', 'It shines a little in the dark, for the faithful.'],
  dark: ['It drinks the light around it.', 'Shadows lean towards it.', 'What it cuts goes dark.'], blood: ['It weeps red, and its wounds feed him.', 'It is never quite dry.', 'Blood answers it.'],
  wind: ['It shoves the air aside, and them with it.', 'It whistles as it flies.', 'A gust follows every swing.'], earth: ['It lands like a falling wall.', 'It is heavy as a gravestone, and as final.', 'The floor shakes when it strikes.'],
};
// the secondary touch each element adds to a blow (the special shown in the book is the element)
export const EL_TOUCH = { fire: {}, ice: { slow: 40 }, storm: { stun: 12 }, holy: {}, dark: {}, blood: { drain: 1 }, wind: { knock: 3 }, earth: { knock: 2 } };

// ---------------------------------------------------------------- the road's thirteen (saves hold their ids)
const LEGACY = {
  shortsword: { name: 'Road-worn Shortsword', type: 'sword', tier: 0, cls: 'slash', atk: 6, reach: 33, text: 'Plain steel. It has seen you this far.' },
  dagger: { name: "Gravedigger's Bodkin", type: 'dagger', tier: 0, cls: 'stab', atk: 4, reach: 21, crit: 8, text: 'Quick as a blink. Strikes before they finish rising.' },
  mace: { name: "Mourner's Mace", type: 'mace', tier: 1, cls: 'slash', anim: 'crush', kind: 'crush', atk: 9, reach: 34, head: 29, stun: 15, text: 'Flanged iron. Breaks what is already dead.' },
  rapier: { name: 'Vesper Rapier', type: 'rapier', tier: 1, cls: 'thrust', atk: 8, reach: 45, pierce: true, text: 'A long, level thrust that keeps the dead at arm\'s length.' },
  saber: { name: 'Gallery Sabre', type: 'sabre', tier: 2, cls: 'slash', atk: 11, reach: 39, crit: 8, text: 'A curved blade from the castle wall. Still keen.' },
  claymore: { name: 'Undercroft Claymore', type: 'greatsword', tier: 2, cls: 'heavy', atk: 17, reach: 56, knock: 3, text: 'Two hands, one great arc. Nothing stays whole.' },
  lash: { name: "Drover's Lash", type: 'whip', tier: 0, cls: 'whip', atk: 5, reach: 6, lash: 64, parts: { lash: 'plaited', tip: 'popper', knob: 'ball', stocklen: 4, stock: 'leather', cap: 'gold' }, text: 'Plaited leather. It reaches farther than any blade.' },
  thornchain: { name: 'Thorn Chain', type: 'chain', tier: 1, cls: 'whip', atk: 9, reach: 6, lash: 70, parts: { link: 'iron', end: 'hook', links: 'twisted', ring: 0, stock: 'leather', cap: 'iron' }, slow: 60, text: 'Iron links with hooks let in.' },
  scourge: { name: "Bellringer's Scourge", type: 'chain', tier: 3, cls: 'whip', atk: 13, reach: 6, lash: 76, parts: { link: 'gold', end: 'bell', links: 'long', ring: 0, stock: 'wine', cap: 'gold' }, stun: 18, text: 'A bell rope, weighted. It tolls on whatever it meets.' },
  crossblade: { name: 'Crossblade', type: 'throw', tier: 1, cls: 'throw', atk: 6, reach: 7, parts: { kind: 'crossblade' }, text: 'Four edges on a hub. It comes back to the hand.' },
  ravenwing: { name: 'Raven Wing', type: 'throw', tier: 3, cls: 'throw', atk: 10, reach: 8, parts: { kind: 'boomerang' }, el: 'dark', text: 'A black bent blade that flies like its namesake.' },
  flintlock: { name: "Pilgrim's Flintlock", type: 'pistol', tier: 0, cls: 'shoot', atk: 3, reach: 9, parts: { kind: 'flint' }, text: 'One weak ball, a long way off.' },
  twinbore: { name: 'Twin-bore Pistol', type: 'pistol', tier: 2, cls: 'shoot', atk: 5, reach: 10, parts: { kind: 'double' }, text: 'Two barrels. Still no match for steel up close.' },
};

// ---------------------------------------------------------------- the making
const used = new Map(), useOf = (w) => used.get(w) || 0, mark = (w) => used.set(w, useOf(w) + 1);
// the least-used of a few random picks: words come round evenly instead of clumping
const fresh = (R, list, tries = 4) => { let best = null; for (let i = 0; i < tries; i++) { const w = pickR(R, list); if (best === null || useOf(w) < useOf(best)) best = w; } return best; };
const names = new Set(Object.values(LEGACY).map((w) => w.name)), texts = new Set();
function nounFor(type, parts, R) {
  const t = TYPES[type];
  if (type === 'throw') return pickR(R, THROW_NOUNS[parts.kind]);
  if (type === 'pistol') return pickR(R, PISTOL_NOUNS[parts.kind]);
  if (type === 'crossbow') return pickR(R, BOW_NOUNS[parts.kind]);
  if (type === 'fist') return pickR(R, FIST_NOUNS[parts.kind]);
  if (type === 'bow') return pickR(R, BOW_KIND[parts.kind]);
  if (type === 'halberd') return pickR(R, HALBERD_NOUNS[parts.head]);
  if (type === 'spear') return pickR(R, SPEAR_NOUNS[parts.head]);
  if (type === 'axe' && parts.head === 'double') return 'Twin-bit';
  if (type === 'axe' && parts.head === 'hatchet') return 'Hatchet';
  if (type === 'axe' && parts.head === 'bearded') return R() < 0.5 ? 'Bearded Axe' : 'Axe';
  if (type === 'greataxe' && parts.head === 'bardiche') return 'Bardiche';
  if (type === 'greatsword' && parts.prof === 'flamberge') return 'Flamberge';
  if (type === 'mace' && parts.haft === 'wood' && parts.head === 'knobbed') return 'Cudgel';
  if (type === 'sabre') return { falchion: 'Falchion', scimitar: 'Scimitar', cutlass: 'Cutlass', messer: 'Messer', cleaver: 'Cleaver', yataghan: 'Yataghan' }[parts.prof] || pickR(R, ['Sabre', 'Hanger', 'Hunting Sword', 'Sabre']);
  if (type === 'dagger' && ['kris', 'stiletto', 'rondel', 'dirk'].includes(parts.prof)) return cap(parts.prof);
  return pickR(R, t.nouns);
}
function makeName(type, parts, sp, R) {
  const g = GROUP[type], el = sp.aff || sp.el, AJ = sp.aff ? AFF_ADJ : EL_ADJ, PJ = sp.aff ? AFF_PRE : EL_PRE;
  for (let tries = 0; tries < 400; tries++) {
    const noun = nounFor(type, parts, R), roll = R(); let n;
    if (el && roll < 0.45) n = R() < 0.6 ? `${fresh(R, AJ[el])} ${noun}` : `${fresh(R, PJ[el])}${fresh(R, SUF[g])}`;
    else if (roll < 0.26) n = `${fresh(R, ROLES)}'s ${noun}`;
    else if (roll < 0.46) n = `${fresh(R, ADJ)} ${noun}`;
    else if (roll < 0.58) n = `${fresh(R, PLACE_ADJ)} ${noun}`;
    else if (roll < 0.7) n = `${noun} of ${fresh(R, OF)}`;
    else if (roll < 0.86) n = `${fresh(R, PRE)}${fresh(R, SUF[g])}`;
    else n = `${fresh(R, PEOPLE)}'s ${noun}`;
    if (n.length > 26 || names.has(n)) continue;
    names.add(n); for (const w of n.split(/[\s']+/)) mark(w); for (const p of PRE) if (n.startsWith(p)) mark(p);
    return n;
  }
  throw new Error('no name for a ' + type);
}
const GUARD_WORD = { cross: 'a straight cross', down: 'down-swept quillons', up: 'up-swept quillons', disc: 'a disc guard', ring: 'a ring guard', sguard: 'an S-guard', crescent: 'a crescent guard', block: 'a block guard', winged: 'a winged guard', quill: 'long thin quillons',
  dguard: 'a D-guard', stirrup: 'a stirrup hilt', basket: 'a half basket', shell: 'a shell guard', knuckle: 'a knuckle bow', swept: 'a swept hilt', cup: 'a cup hilt', pappen: 'a pierced cup', quillons: 'plain quillons', loop: 'a looped hilt', bell: 'a bell guard',
  long: 'a long cross', arched: 'an arched cross', bar: 'a bar guard', none: 'no guard at all', wheel: 'a wheel guard',
  round: 'a round guard', square: 'a square guard', lobed: 'a lobed guard', petal: 'a petalled guard', oval: 'an oval guard' };
const an = (w) => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
const sent = (t) => t.charAt(0).toUpperCase() + t.slice(1);
// what it is made of, in the words of the people who carry it
function makeOf(type, p) {
  const m = METAL_WORD[p.metal], tr = TRIM_WORD[p.trim] || TRIM_WORD[p.cap] || TRIM_WORD[p.tips], wr = WRAP_WORD[p.wrap], g = GUARD_WORD[p.guard || p.hilt || p.tsuba];
  const wd = WOOD_WORD[p.haft || p.shaft || p.handle || p.stock || p.stave] || (p.stock === 'ivory' ? 'ivory' : null);
  switch (type) {
    case 'sword': case 'sabre': case 'katana': case 'rapier': case 'estoc': case 'dagger': case 'greatsword': case 'colossal': case 'glaive':
      return [`${sent(m)} behind ${g} in ${tr}.`, `${sent(m)}, ${g} in ${tr}, a grip of ${wr || 'cord'}.`, `${sent(m)} on a grip of ${wr || 'cord'}, ${g} in ${tr}.`];
    case 'knife': return [`${sent(m)} in ${an(wd)} handle.`, `A ${m} blade on ${wd}, riveted in ${tr}.`];
    case 'mace': case 'morningstar': case 'hammer': case 'axe': case 'greataxe': case 'greathammer': case 'spear': case 'halberd': case 'javelin':
      return [`${sent(an(m))} head on ${an(wd)} haft.`, `${sent(m)} on ${wd}, bound in ${tr}.`];
    case 'rod': return [`${sent(an(m))} head on ${an(wd)} staff, set with ${p.gem}.`, `${sent(wd)}, ${m} and ${an(p.gem)} at the head.`];
    case 'whip': return [`${sent(an(p.lash))} lash on ${an(WRAP_WORD[p.stock])} stock, capped in ${tr}.`];
    case 'chain': return [`${sent(p.link === 'rust' ? 'rusted iron' : p.link)} links on ${an(WRAP_WORD[p.stock])} grip.`];
    case 'throw': return [`${sent(m)}, edged and weighted, ${tr} at the hub.`, `${sent(m)} with ${an(wr)} grip.`];
    case 'pistol': return [`${sent(wd)} and ${m}, ${tr} at the lock.`];
    case 'crossbow': return [`${sent(wd)} stock, ${an(p.prod)} prod, ${tr} at the nut.`];
    case 'bow': return [`${sent(wd)} limbs tipped in ${tr}, the grip in ${wr}.`, `${sent(an(wd))} ${p.kind === 'long' ? 'longbow' : 'bow'} with ${p.fletch} flights.`];
    case 'fist': return [`${sent(m)} over ${wr}, ${tr} at the knuckle.`, `${sent(m)} and ${tr}, lined with ${wr}.`];
    case 'flask': { const gl = { round: 'a round flask', tall: 'a tall flask', squat: 'a squat jar', gourd: 'a glass gourd', skull: 'a skull-shaped bottle', heart: 'a heart-shaped phial', vial: 'a slim vial' }[p.glass];
      return [`${sent(gl)}${p.cage ? ' in a cage of ' + tr : ''}, stopped with ${p.stopper === 'cloth' ? 'a rag' : p.stopper === 'gold' || p.stopper === 'iron' ? p.stopper : p.stopper}.`, `${sent(gl)}, sealed in ${p.stopper === 'wax' ? 'red wax' : p.stopper}.`]; }
  }
  return [`${sent(m || 'iron')}.`];
}
function makeText(type, parts, sp, R) {
  const opts = makeOf(type, parts), key = sp.aff || sp.el || Object.keys(sp).find((k) => SPEC_LINE[k]), LN = sp.aff ? AFF_LINE : SPEC_LINE;
  for (let tries = 0; tries < 300; tries++) {
    const roll = R(), lore = roll < (sp.aff ? 0.5 : 0.4) && key ? pickR(R, LN[key]) : roll < 0.62 ? pickR(R, LORE_T[type] || LORE) : pickR(R, LORE);
    const t = `${pickR(R, opts)} ${lore}`;
    if (t.length > 118 || texts.has(t)) continue;
    texts.add(t); return t;
  }
  throw new Error('no text for a ' + type);
}
// the weighted difference between two sets of parts. A new weapon must differ from every other of its type in at least
// one part that changes its shape (never only a recolour), and as much as it can besides.
const distance = (a, b, w) => { let d = 0, g = 0; for (const k of Object.keys(w)) if (a[k] !== b[k]) { d += w[k]; if (SHAPE.has(k)) g++; } return g ? d : -1; };
const VISIBLE = { whip: ['knob', 'stocklen', 'stock', 'cap'], chain: ['ring', 'stock', 'cap'] };
function makeParts(type, R, el, made, aff = null, force = null) {
  const t = TYPES[type], P = t.parts, w = t.weights; let best = null, bestD = -2;
  for (let tries = 0; tries < 600; tries++) {
    const p = {}; for (const [k, opts] of Object.entries(P)) p[k] = pickR(R, opts);
    if (aff && p.metal && R() < 0.7) p.metal = pickR(R, AFF_METAL[aff].filter((m) => P.metal.includes(m)).concat(p.metal));
    else if (!aff && el && p.metal && R() < 0.65) p.metal = pickR(R, EL_METAL[el].filter((m) => P.metal.includes(m)).concat(p.metal));
    if ((el || aff) && p.inlay === 'none' && R() < 0.6) p.inlay = R() < 0.5 ? 'gem' : 'runes';
    if (force) Object.assign(p, force);
    if (aff && VISIBLE[type] && made.some((o) => VISIBLE[type].every((k) => o[k] === p[k]))) continue;   // (the second forging: a lash's icon shows only its handle, so that must differ)
    let d = Infinity; for (const o of made) { d = Math.min(d, distance(p, o, w)); if (d <= bestD) break; }
    if (d > bestD) { best = p; bestD = d; } if (bestD >= 3.4) break;
  }
  if (bestD < 0) throw new Error('two ' + type + 's would look alike');
  if (el) best.el = el;
  return best;
}
// the trail set the hero's bake draws for a weapon: the smear depends only on how it is swung and how far it reaches
// throws and shots only need the moment they leave the hand, so one set serves every weapon thrown or fired alike
export const tsetOf = (w) => (['slash', 'crush', 'heavy', 'thrust', 'stab'].includes(w.anim) ? w.anim + w.reach : ['throw', 'shoot', 'bow'].includes(w.anim) ? w.anim : null);
const SP_KEYS = ['el', 'crit', 'drain', 'slow', 'stun', 'knock', 'pierce', 'mana', 'leech', 'gold', 'xp', 'lck', 'str', 'def'];
export const SPECIAL_KEYS = SP_KEYS;
function build() {
  const out = {};
  for (const [id, w] of Object.entries(LEGACY)) out[id] = { anim: w.cls, ...w, legacy: true, speed: 1, pack: 'arms_' + w.type };
  for (const type of TYPE_IDS) {
    const t = TYPES[type], R = rng(hashStr('arms:' + type)), made = [], bag = [], stats = new Set();
    let elBag = [];
    for (let i = 0; i < t.n; i++) {
      const tier = Math.min(17, Math.floor((i * 18) / t.n)), id = type + String(i + 1).padStart(2, '0');
      if (!bag.length) { bag.push(...SPECIALS[GROUP[type]]); shake(bag, R); }
      const sk = bag.pop(), sp = special(sk, tier, R);
      if ('el' in sp) { if (!elBag.length) elBag = shake(EL8.slice(), R); sp.el = elBag.pop(); }
      const parts = makeParts(type, R, sp.el, made); made.push(parts);
      let speed = Math.round((t.speed[0] + R() * (t.speed[1] - t.speed[0])) * 100) / 100;
      const reach = pickR(R, t.reach), lo = t.reach[0], hi = t.reach[t.reach.length - 1], rk = hi > lo ? 1.06 - ((reach - lo) / (hi - lo)) * 0.12 : 1;
      const atk = Math.max(2, Math.round((6 + 2.4 * tier) * t.mult * Math.pow(1 / speed, 0.7) * rk * SPEC_COST[sk] * (0.95 + R() * 0.1)));
      const sig = () => atk + '|' + reach + '|' + speed;
      while (stats.has(sig())) speed = Math.round((speed + 0.01) * 100) / 100;          // no two of a type share a stat line, whatever their gifts
      stats.add(sig());
      const w = { type, cls: t.cls, anim: t.anim, ...(t.kind ? { kind: t.kind } : {}), atk, reach, speed, tier, pack: 'arms_' + type, parts, ...sp };
      if (t.cls === 'whip') { w.lash = reach; w.reach = 6; }
      if (t.anim === 'crush') w.head = reach - 5;
      w.name = makeName(type, parts, sp, R); w.text = makeText(type, parts, sp, R);
      if (i % 9 === 8) w.rare = true;                                    // a relic: only a boss lets it fall
      out[id] = w;
    }
  }
  for (const w of Object.values(out)) w.tset = tsetOf(w);
  return out;
}
// ---------------------------------------------------------------- the second forging: 300 more, every one with an affliction and an art
// The signature arms come first, each made by hand round an old idea of what a castle's weapon can do (the edge echoed by
// its own ghost, the blade that grows on what it kills, the sword thrown that wheels home, the colossal slab, the holy
// water flung in a flask); the rest are forged from the grammar to fill each kind out. Their own seeds ('arms2:'), so
// the first 813 come out exactly as they always have.
// { type, name, aff, tech, tier, rare?, k (attack against the formula), parts (forced), echo / thirst / souls, text }
// each signature blade's own mark (tools/art/arms_parts.mjs draws it): one thing no other blade has
const MARK = { 'Thousandfold Vesper': 'twin', Hearthbrand: 'crest', Rimebrand: 'thorns', Stormbrand: 'fork', "Gravewarden's Edge": 'crown', 'Tithe of Saint Corvin': 'hook',
  'Lantern of the Vigil': 'chain', 'Mourning Choirblade': 'eye', Dawnmuster: 'halo', Gloamstep: 'wings', Venomkiss: 'hook', 'Mordant Tongue': 'thorns', 'Moonless Tachi': 'crest',
  'Weeping Lily': 'chain', 'Hoarfrost Needle': 'thorns', 'Wasp of Hollowmere': 'wings', 'Plate-splitter': 'fork', 'Bellwether Colossus': 'halo', 'Cathedral Door': 'crown',
  'Pyre of the Abbey': 'crest', "Glacier's Spine": 'thorns', 'Abyssal Slab': 'eye', Thunderhead: 'fork', 'Muster of Ashby': 'wings' };
const NAMED = [
  { type: 'sword', name: 'Thousandfold Vesper', tech: 'flurry', tier: 16, rare: true, long: true, k: 0.92, echo: 2, aff: 'radiance', parts: { prof: 'needle', guard: 'winged', metal: 'silver', trim: 'silver', inlay: 'runes' }, text: 'Its echo cuts twice behind every blow. They say it was forged in a mirror and never left.' },
  { type: 'sword', name: 'Hearthbrand', aff: 'burn', tech: 'pillar', tier: 6, parts: { prof: 'wavy', metal: 'ember', trim: 'brass', guard: 'crescent' }, text: 'A blade drawn red from the forge and never let cool. The floor bursts into flame ahead of it.' },
  { type: 'sword', name: 'Rimebrand', aff: 'frost', tech: 'shards', tier: 6, parts: { prof: 'leaf', metal: 'frost', trim: 'silver', guard: 'quill' }, text: 'Frost walks out along it on the swing. A hard enough rain of blows leaves them ice.' },
  { type: 'sword', name: 'Stormbrand', aff: 'shock', tech: 'chain', tier: 7, parts: { prof: 'serrate', metal: 'blued', trim: 'silver', guard: 'up' }, text: 'Sparks jump from the edge to the nearest of them, and on again.' },
  { type: 'sword', name: "Gravewarden's Edge", aff: 'stone', tech: 'quake', tier: 9, parts: { prof: 'broad', metal: 'ivory', trim: 'iron', guard: 'block' }, text: 'Cut from a tomb lid. What it strikes often enough goes grey and stands still for good.' },
  { type: 'sword', name: 'Tithe of Saint Corvin', aff: 'bleed', tech: 'flurry', tier: 11, rare: true, k: 0.86, thirst: true, parts: { prof: 'taper', metal: 'crimson', trim: 'gold', guard: 'down', inlay: 'gem', gem: 'ruby' }, text: 'It is owed blood, and grows keener on every life it takes.' },
  { type: 'sword', name: 'Lantern of the Vigil', aff: 'radiance', tech: 'rain', tier: 13, parts: { prof: 'straight', metal: 'gold', trim: 'ivory', guard: 'winged', inlay: 'line' }, text: 'Held up, it calls bright blades down out of the dark on whatever it points at.' },
  { type: 'sword', name: 'Mourning Choirblade', aff: 'curse', tech: 'souls', tier: 14, rare: true, souls: true, parts: { prof: 'clip', metal: 'obsidian', trim: 'silver', guard: 'ring', inlay: 'runes' }, text: 'Every life it ends rises as a soul and flies at the next. They sing as they go.' },
  { type: 'sword', name: 'Dawnmuster', aff: 'radiance', tech: 'muster', tier: 15, rare: true, parts: { prof: 'broad', metal: 'silver', trim: 'gold', guard: 'crescent', inlay: 'gem', gem: 'pearl' }, text: 'Raised at dawn it calls the castle\'s own dead to charge beside him.' },
  { type: 'sword', name: 'Gloamstep', aff: 'void', tech: 'blink', tier: 12, parts: { prof: 'taper', metal: 'obsidian', trim: 'obsidian', guard: 'sguard' }, text: 'He steps through them and comes out behind, and the cut is already made.' },
  { type: 'dagger', name: 'Venomkiss', aff: 'poison', tech: 'flurry', tier: 4, parts: { prof: 'kris', metal: 'verdigris', trim: 'brass' }, text: 'A courtesan\'s dagger. The kiss is quick; the sickness is not.' },
  { type: 'sabre', name: 'Mordant Tongue', aff: 'acid', tech: 'wave', tier: 8, parts: { prof: 'scimitar', metal: 'verdigris', trim: 'copper' }, text: 'It hisses on the stone where it drips. Plate runs like wax under it.' },
  { type: 'katana', name: 'Moonless Tachi', aff: 'curse', tech: 'iai', tier: 14, rare: true, k: 1.04, parts: { prof: 'tachi', metal: 'obsidian', trim: 'silver', hamon: 'wave' }, text: 'One drawing cut, and for a breath the whole room is still. Then they fall.' },
  { type: 'katana', name: 'Weeping Lily', aff: 'bleed', tech: 'iai', tier: 10, parts: { prof: 'slender', metal: 'crimson', trim: 'gold', hamon: 'clove' }, text: 'Its hardening line runs like a red petal. The wounds it leaves will not close.' },
  { type: 'rapier', name: 'Hoarfrost Needle', aff: 'frost', tech: 'drill', tier: 7, parts: { hilt: 'swept', metal: 'frost', trim: 'silver' }, text: 'Each thrust leaves a bead of ice in them; enough beads and they freeze.' },
  { type: 'rapier', name: 'Wasp of Hollowmere', aff: 'poison', tech: 'flurry', tier: 5, parts: { hilt: 'cup', metal: 'jade', trim: 'brass' }, text: 'A duellist\'s needle with a sting in it. Five touches and they are done.' },
  { type: 'estoc', name: 'Plate-splitter', aff: 'shock', tech: 'drill', tier: 9, pierce: true, parts: { prof: 'diamond', metal: 'blued', trim: 'steel' }, text: 'It finds the gap in the plate and the lightning finds the man in it.' },
  { type: 'colossal', name: 'Bellwether Colossus', aff: 'radiance', tech: 'wave', tier: 12, parts: { prof: 'broad', metal: 'silver', trim: 'gold', guard: 'winged', inlay: 'runes' }, text: 'A slab of bell-metal as tall as he is. Its swing sends a crescent of light on ahead.' },
  { type: 'colossal', name: 'Cathedral Door', aff: 'stone', tech: 'quake', tier: 10, parts: { prof: 'blunt', metal: 'iron', trim: 'bronze', guard: 'block', w: 10 }, text: 'Not so much a sword as a door with a grip. It turns what it strikes to stone.' },
  { type: 'colossal', name: 'Pyre of the Abbey', aff: 'burn', tech: 'pillar', tier: 13, parts: { prof: 'flamberge', metal: 'ember', trim: 'copper', guard: 'crescent' }, text: 'All that was left of the burning abbey, beaten into a blade. It still burns.' },
  { type: 'colossal', name: "Glacier's Spine", aff: 'frost', tech: 'shards', tier: 11, parts: { prof: 'serrate', metal: 'frost', trim: 'silver', guard: 'up' }, text: 'Cut from the old ice under the aqueduct. It freezes what it does not break.' },
  { type: 'colossal', name: 'Abyssal Slab', aff: 'void', tech: 'souls', tier: 16, rare: true, souls: true, parts: { prof: 'montante', metal: 'obsidian', trim: 'obsidian', guard: 'wheel', inlay: 'gem', gem: 'amethyst' }, text: 'It hollows them out, and what it takes comes back as souls that hunt for him.' },
  { type: 'colossal', name: 'Thunderhead', aff: 'shock', tech: 'chain', tier: 14, parts: { prof: 'stepped', metal: 'blued', trim: 'silver', guard: 'cross' }, text: 'It is never quite quiet. Swung, the storm goes out of it and down the line.' },
  { type: 'colossal', name: 'Muster of Ashby', tech: 'muster', aff: 'quake', tier: 9, parts: { prof: 'straight', metal: 'steel', trim: 'brass', guard: 'ring' }, text: 'The banner-sword of a lost company. They still answer when it is raised.' },
  { type: 'glaive', name: 'Gyre of Saint Corvin', aff: 'radiance', tech: 'rain', tier: 8, parts: { prof: 'leaf', metal: 'silver', trim: 'gold', guard: 'winged' }, text: 'A blessed sword that is thrown, not swung. It wheels through them and comes home to his hand.' },
  { type: 'glaive', name: "Rook's Return", aff: 'curse', tech: 'split', tier: 5, parts: { prof: 'clip', metal: 'obsidian', trim: 'iron', guard: 'crescent' }, text: 'Black as the bird. It always comes back, and so does the doom it leaves.' },
  { type: 'glaive', name: 'Ember Wheel', aff: 'burn', tech: 'split', tier: 6, parts: { prof: 'wavy', metal: 'ember', trim: 'brass', guard: 'disc' }, text: 'It leaves a ring of fire in the air where it turned.' },
  { type: 'glaive', name: 'Sleetwing', aff: 'frost', tech: 'rain', tier: 9, parts: { prof: 'needle', metal: 'frost', trim: 'silver', guard: 'quill' }, text: 'It flies with a hiss of sleet and comes back colder.' },
  { type: 'glaive', name: 'Twin Moons', aff: 'gust', tech: 'split', tier: 12, rare: true, parts: { prof: 'kris', metal: 'silver', trim: 'silver', guard: 'up' }, text: 'Thrown, it becomes three, and all three come home.' },
  { type: 'javelin', name: "Saint Oriel's Bolt", aff: 'shock', tech: 'rain', tier: 10, parts: { head: 'flame', metal: 'blued', trim: 'gold' }, text: 'Thrown, it is a lightning stroke; it goes through a whole file of them.' },
  { type: 'javelin', name: "Gorgon's Tine", aff: 'stone', tech: 'split', tier: 9, parts: { head: 'fork', metal: 'ivory', trim: 'bronze' }, text: 'Whatever it pierces stiffens and greys round the wound.' },
  { type: 'flask', name: "Dragon's Phial", aff: 'burn', tech: 'nova', tier: 3, parts: { glass: 'round', stopper: 'cloth' }, text: 'Lamp oil and something worse. It bursts into a pool of fire.' },
  { type: 'flask', name: 'Black Vitriol', aff: 'acid', tech: 'bloom', tier: 6, parts: { glass: 'squat', stopper: 'wax' }, text: 'It eats the cork in a week. On them it eats faster.' },
  { type: 'flask', name: 'Nightshade Bottle', aff: 'poison', tech: 'bloom', tier: 4, parts: { glass: 'skull', stopper: 'cork' }, text: 'A cloud of green sickness hangs where it breaks.' },
  { type: 'flask', name: 'Holy Font Water', aff: 'radiance', tech: 'nova', tier: 1, parts: { glass: 'vial', stopper: 'gold', cage: 1 }, text: 'Drawn from the chapel font. Thrown, it splashes up in a wall of holy light.' },
  { type: 'flask', name: 'Winter in a Jar', aff: 'frost', tech: 'nova', tier: 7, parts: { glass: 'tall', stopper: 'iron' }, text: 'Breaks into a burst of rime that freezes what stands in it.' },
  { type: 'flask', name: 'Bottled Storm', aff: 'shock', tech: 'nova', tier: 9, parts: { glass: 'gourd', stopper: 'iron', cage: 1 }, text: 'A thunderhead in glass. Let it out and stand well back.' },
  { type: 'greataxe', name: 'Widowmaker', aff: 'bleed', tech: 'whirl', tier: 11, parts: { head: 'moon', metal: 'crimson', trim: 'iron' }, text: 'It spins him like a top and opens everything in reach.' },
  { type: 'greathammer', name: 'Tremorhead', aff: 'quake', tech: 'quake', tier: 8, parts: { head: 'anvil', metal: 'bronze', trim: 'iron' }, text: 'The floor answers it both ways, and they come off their feet.' },
  { type: 'greathammer', name: 'Anvil of the Forge-saint', aff: 'burn', tech: 'nova', tier: 15, rare: true, parts: { head: 'block', metal: 'ember', trim: 'gold' }, text: 'Struck on the ground it throws out a ring of forge-fire.' },
  { type: 'axe', name: 'Frostbite Hatchet', aff: 'frost', tech: 'hurl', tier: 5, parts: { head: 'hatchet', metal: 'frost', trim: 'silver' }, text: 'Thrown or swung, it bites cold and does not let go.' },
  { type: 'spear', name: 'Wyrmtongue', aff: 'burn', tech: 'drill', tier: 12, parts: { head: 'flame', metal: 'ember', trim: 'gold' }, text: 'Its point is a tongue of flame that drives on and on.' },
  { type: 'halberd', name: "Reaper's Verdict", aff: 'curse', tech: 'whirl', tier: 14, rare: true, parts: { head: 'scythe', metal: 'obsidian', trim: 'silver' }, text: 'The scythe passes over the whole room and the doom falls with it.' },
  { type: 'whip', name: 'Lightning Lash', aff: 'shock', tech: 'chain', tier: 9, parts: { lash: 'silk', tip: 'popper' }, text: 'Its crack is a thunderclap and the bolt leaps on down the line.' },
  { type: 'whip', name: 'Thornvine Scourge', aff: 'poison', tech: 'vortex', tier: 6, parts: { lash: 'vine', tip: 'barbs' }, text: 'Grown, not plaited. Its thorns carry a slow green sickness.' },
  { type: 'chain', name: "Gaoler's Hunger", aff: 'bleed', tech: 'vortex', tier: 10, parts: { link: 'rust', end: 'hook' }, text: 'It drags them in by the hooks and they do not stop bleeding.' },
  { type: 'fist', name: 'Fists of the Bell-saint', aff: 'radiance', tech: 'flurry', tier: 13, echo: 1, parts: { kind: 'gauntlet', metal: 'gold', trim: 'silver' }, text: 'Every blow lands twice: once from him and once from the saint.' },
  { type: 'fist', name: 'Acid Talons', aff: 'acid', tech: 'flurry', tier: 7, parts: { kind: 'talon', metal: 'verdigris', trim: 'copper' }, text: 'They drip, and where they drip armour softens.' },
  { type: 'rod', name: 'Moonrod', aff: 'curse', tech: 'souls', tier: 10, parts: { head: 'crescent', gem: 'amethyst', metal: 'silver' }, text: 'A rod for a moon-priest. It calls the choir of the unshriven round him.' },
  { type: 'rod', name: 'Starfall Rod', aff: 'radiance', tech: 'rain', tier: 12, parts: { head: 'star', gem: 'pearl', metal: 'gold' }, text: 'Pointed at them, it brings the stars down.' },
  { type: 'rod', name: 'Rod of the Drowned Choir', aff: 'frost', tech: 'shards', tier: 8, parts: { head: 'bell', gem: 'sapphire', metal: 'frost' }, text: 'Found in the moat with its bell still ringing. It throws out shards of ice.' },
  { type: 'rod', name: 'Censer of Plagues', aff: 'poison', tech: 'bloom', tier: 9, parts: { head: 'cage', gem: 'emerald', metal: 'verdigris' }, text: 'It smokes with something no church ever burned.' },
  { type: 'bow', name: 'Raven Volley', aff: 'curse', tech: 'volley', tier: 9, parts: { kind: 'recurve', fletch: 'black' }, text: 'Five black arrows at once, each with a doom on it.' },
  { type: 'crossbow', name: 'Sunshot', aff: 'radiance', tech: 'volley', tier: 11, parts: { kind: 'arbalest', prod: 'silver' }, text: 'Its bolts flare like dawn through a window.' },
  { type: 'pistol', name: "Dragon's Cough", aff: 'burn', tech: 'volley', tier: 8, parts: { kind: 'blunder', barrel: 'flared' }, text: 'It coughs fire as much as shot.' },
  { type: 'throw', name: 'Cross of the Lychgate', aff: 'radiance', tech: 'split', tier: 6, parts: { kind: 'crossblade', arms: 4 }, text: 'A silver cross that flies out and wheels home. The dead hate it.' },
  { type: 'throw', name: 'Hell-star', aff: 'burn', tech: 'split', tier: 8, parts: { kind: 'star', arms: 5 }, text: 'A star of black iron that leaves them burning.' },
];
function build2(out) {
  const byType = {};
  for (const [id, w] of Object.entries(out)) (byType[w.type] || (byType[w.type] = [])).push(w);
  for (const type of TYPE_IDS) {
    const t = TYPES[type], n2 = t.n2 || 0; if (!n2) continue;
    const R = rng(hashStr('arms2:' + type)), olds = (byType[type] || []).filter((w) => !w.legacy), made = olds.map((w) => w.parts);
    const stats = new Set(olds.map((w) => w.atk + '|' + (w.lash || w.reach) + '|' + w.speed));
    const named = NAMED.filter((m) => m.type === type), affBag = [];
    for (let i = 0; i < n2; i++) {
      const m = named[i] || null, id = type + String(t.n + i + 1).padStart(2, '0');
      if (!m && !affBag.length) { affBag.push(...AFF_IDS); shake(affBag, R); }
      const aff = m ? m.aff || null : affBag.pop(), el = aff ? AFFLICT[aff].el : null;
      const tier = m ? m.tier : Math.min(17, Math.floor(((i - named.length) * 18) / Math.max(1, n2 - named.length)));
      const sp = { ...(aff ? { aff, el } : {}) };
      if (!m && R() < 0.35) { const k = pickR(R, SPECIALS[GROUP[type]].filter((s) => s !== 'el')); Object.assign(sp, special(k, tier, R)); }
      if (m && m.pierce) sp.pierce = true;
      const parts = makeParts(type, R, el, made, aff, m && m.parts); made.push(parts);
      let speed = Math.round((t.speed[0] + R() * (t.speed[1] - t.speed[0])) * 100) / 100;
      const reach = m && m.long ? (pickR(R, t.reach), t.reach[t.reach.length - 1]) : pickR(R, t.reach), lo = t.reach[0], hi = t.reach[t.reach.length - 1], rk = hi > lo ? 1.06 - ((reach - lo) / (hi - lo)) * 0.12 : 1;
      const atk = Math.max(2, Math.round((6 + 2.4 * tier) * t.mult * Math.pow(1 / speed, 0.7) * rk * 0.9 * (m ? m.k || 1 : 0.95 + R() * 0.1)));
      const sig = () => atk + '|' + reach + '|' + speed; while (stats.has(sig())) speed = Math.round((speed + 0.01) * 100) / 100; stats.add(sig());
      const w = { type, cls: t.cls, anim: t.anim, ...(t.kind ? { kind: t.kind } : {}), atk, reach, speed, tier, pack: 'arms_' + type, parts, ...sp, forged: 2 };
      if (t.cls === 'whip') { w.lash = reach; w.reach = 6; }
      if (t.anim === 'crush') w.head = reach - 5;
      w.tech = m && m.tech ? m.tech : techFor(type, aff, hashStr(id));
      if (m) { w.name = m.name; names.add(m.name); for (const k of ['echo', 'thirst', 'souls']) if (m[k]) w[k] = m[k]; Object.assign(w, GIFT[m.name] || {}); w.sig = true; if (MARK[m.name]) w.mark = MARK[m.name]; w.text = m.text; texts.add(m.text); if (m.rare) w.rare = true; }
      else { w.name = makeName(type, parts, sp, R); w.text = makeText(type, parts, sp, R); if (i % 9 === 8) w.rare = true; }
      w.tset = tsetOf(w);
      out[id] = w;
    }
  }
  return out;
}
// ---------------------------------------------------------------- the first 813, brought up to the second forging
// Their looks and names stand; what they do grows: an element now leaves its affliction (a third of the earthen arms turn
// what they strike to stone, a third of the dark ones siphon it), and every weapon from the third depth down, and every
// relic, knows its kind's art.
// An arm with no element of its own, from the third depth down, takes the affliction its NAME speaks of, or else the one its
// METAL is known for (plain steel, iron, copper and rust stay plain): its make, its element and its numbers do not move.
const METAL_AFF = { crimson: ['bleed'], verdigris: ['acid'], jade: ['poison'], frost: ['frost'], ember: ['burn'], blued: ['shock'], gold: ['radiance'], ivory: ['radiance', 'stone'], obsidian: ['curse', 'void'], bronze: ['quake'], silver: ['gust'] };
const NAME_AFF = [['frost', /\b(Rime|Frost|Hoar|Ice|Winter|Snow|Glaci)/], ['burn', /\b(Pyre|Cinder|Ember|Hearth|Fire|Blaze|Torch|Scorch|Kiln)/], ['shock', /\b(Thunder|Storm|Bolt|Spark|Volt)/], ['poison', /\b(Venom|Hemlock|Nightshade|Adder|Viper)/],
  ['bleed', /\b(Blood|Gore|Vein)/], ['stone', /\b(Gorgon|Basilisk)/], ['void', /\b(Void|Abyss)/], ['curse', /\b(Hex|Curse|Doom)/], ['quake', /\b(Quake|Tremor|Rumble)/], ['gust', /\b(Gale|Squall|Tempest)/], ['acid', /\b(Vitriol|Acid|Caustic)/]];
const spoken = (name) => { const m = NAME_AFF.find(([, re]) => re.test(name)); return m ? m[0] : null; };
function upgrade(out) {
  for (const [id, w] of Object.entries(out)) {
    if (w.forged === 2) {   // a second-forging name that speaks of another affliction than its own is given a word of its own
      const said = !w.sig && w.aff && spoken(w.name); if (!said || said === w.aff) continue;
      const re = NAME_AFF.find(([a]) => a === said)[1], words = AFF_PRE[w.aff], h = hashStr('name:' + id);
      for (let k = 0; k < words.length; k++) { const nm = w.name.replace(re, words[(h + k) % words.length]); if (!names.has(nm) && !spoken(nm.replace(words[(h + k) % words.length], ''))) { names.delete(w.name); names.add(nm); w.name = nm; break; } }
      continue;
    }
    const h = hashStr('up:' + id);
    if (w.el) w.aff = w.el === 'earth' && h % 3 === 0 ? 'stone' : w.el === 'dark' && h % 3 === 0 ? 'void' : EL_AFF[w.el];
    else if (!w.legacy && (w.tier || 0) >= 3 && w.parts) { const list = METAL_AFF[w.parts.metal], aff = spoken(w.name) || (list ? list[h % list.length] : null); if (aff) w.aff = aff; }
    if (TECH_POOL[w.type] && (w.rare || (w.tier || 0) >= 3 || w.legacy && w.tier >= 2)) w.tech = techFor(w.type, w.aff, h >>> 3);
  }
  return out;
}
// the gifts of the signature arms that had none (given after the forging, so no weapon's make is moved): brink (fiercer when
// he is near death), vigil (keener while he is unhurt), age (grows with the time he has been on the road), kindle (what it
// slays bursts and passes its affliction to those beside it), and the old gifts of the hand (crit, leech, mana, gold, echo)
const GIFT = {
  'Hearthbrand': { kindle: true }, 'Rimebrand': { kindle: true }, 'Stormbrand': { kindle: true }, "Gravewarden's Edge": { age: true }, 'Lantern of the Vigil': { vigil: true }, 'Dawnmuster': { vigil: true },
  'Gloamstep': { mana: 2 }, 'Mordant Tongue': { kindle: true }, 'Moonless Tachi': { brink: true }, 'Weeping Lily': { leech: 2 }, 'Hoarfrost Needle': { crit: 12 }, 'Wasp of Hollowmere': { crit: 10 }, 'Venomkiss': { crit: 15 },
  'Frostbite Hatchet': { kindle: true }, 'Widowmaker': { brink: true }, 'Tremorhead': { age: true }, 'Anvil of the Forge-saint': { vigil: true }, 'Wyrmtongue': { kindle: true }, "Reaper's Verdict": { brink: true },
  'Lightning Lash': { echo: 1 }, 'Thornvine Scourge': { leech: 1 }, "Gaoler's Hunger": { gold: 25 }, 'Cross of the Lychgate': { vigil: true }, 'Hell-star': { kindle: true }, "Dragon's Cough": { crit: 10 }, 'Sunshot': { vigil: true },
  'Acid Talons': { kindle: true }, 'Moonrod': { mana: 2 }, 'Starfall Rod': { mana: 1 }, 'Rod of the Drowned Choir': { kindle: true }, 'Censer of Plagues': { kindle: true }, 'Raven Volley': { brink: true },
  'Bellwether Colossus': { vigil: true }, 'Cathedral Door': { age: true }, 'Pyre of the Abbey': { kindle: true }, "Glacier's Spine": { brink: true }, 'Thunderhead': { kindle: true }, 'Muster of Ashby': { age: true },
  'Gyre of Saint Corvin': { leech: 1 }, "Rook's Return": { gold: 20 }, 'Ember Wheel': { kindle: true }, 'Sleetwing': { crit: 10 }, 'Twin Moons': { echo: 1 }, "Saint Oriel's Bolt": { vigil: true }, "Gorgon's Tine": { brink: true },
};
// ---------------------------------------------------------------- the sworn blades, taken in hand (the fourth pass)
// The twenty-two weapons that fight on their own as familiars (src/famkin.js SWORN). `from` is the weapon whose cut each shares
// (its kind, reach and speed), `parts` what makes it its own; `k` scales the flying blade. The same blade is forged here as a
// weapon, oath_<id>: it is never found, bought or dropped. Its familiar gives it to him when it has grown to level 50
// (src/familiars.js), and in his hand every blow is struck again by the oath (echo).
export const OATH_ARMS = {
  sword: { name: 'Oathblade', from: 'sword01', parts: { metal: 'steel', trim: 'brass', wrap: 'oxblood', gem: 'ruby', inlay: 'line' } },
  emberoath: { name: 'Ember Oath', aff: 'burn', from: 'sword70', parts: { prof: 'flamberge', guard: 'winged', gem: 'ruby', trim: 'gold' } },
  rimeoath: { name: 'Rime Oath', aff: 'frost', from: 'sword71', parts: { guard: 'winged', pommel: 'wheel', trim: 'gold', gem: 'sapphire' } },
  thunderhead: { name: 'Thunder Oath', aff: 'shock', from: 'sabre49', parts: { metal: 'steel', guard: 'stirrup', gem: 'sapphire', trim: 'silver' } },
  moonwake: { name: 'Moonwake', aff: 'curse', from: 'katana36', parts: { metal: 'silver', tsuba: 'petal', hamon: 'clove', wrap: 'black' } },
  widowsting: { name: "Widow's Sting", aff: 'poison', from: 'dagger41', k: 1.3, parts: { metal: 'jade', gem: 'emerald', wrap: 'black' } },
  etcher: { name: 'The Etcher', aff: 'acid', from: 'rapier42', k: 1.25, parts: { metal: 'verdigris', hilt: 'swept', wrap: 'teal' } },
  cenotaph: { name: 'Cenotaph', aff: 'stone', from: 'colossal01', parts: { metal: 'ivory', trim: 'iron', gem: 'jet', inlay: 'runes', fuller: 'ridge' } },
  headsman: { name: "Headsman's Due", aff: 'bleed', from: 'greataxe33', parts: { head: 'moon', haft: 'ebony', trim: 'gold', size: 1.3 } },
  choirmaul: { name: 'Choir Maul', aff: 'radiance', from: 'greathammer30', parts: { metal: 'gold', trim: 'silver', haft: 'ivory', size: 1.3 } },
  galelance: { name: 'Gale Lance', aff: 'gust', from: 'spear10', k: 0.8, parts: { metal: 'silver', tassel: 'white', trim: 'gold' } },
  lastwatch: { name: 'The Last Watch', aff: 'quake', from: 'halberd32', k: 0.8, parts: { metal: 'bronze', tassel: 'white', butt: 'spike' } },
  hollowgyre: { name: 'Hollow Gyre', aff: 'void', from: 'glaive12', k: 1.4, parts: { metal: 'obsidian', trim: 'silver', gem: 'amethyst', wrap: 'black' } },
  seraphring: { name: "Seraph's Ring", aff: 'radiance', from: 'glaive01', k: 1.3, parts: { metal: 'gold', trim: 'silver', gem: 'pearl', prof: 'kris' } },
  veinseeker: { name: 'Vein-seeker', aff: 'bleed', from: 'estoc07', k: 1.25, parts: { metal: 'crimson', guard: 'disc', wrap: 'black' } },
  cindersaint: { name: 'Cinder Saint', aff: 'burn', from: 'greatsword56', parts: { metal: 'ember', trim: 'gold', guard: 'down' } },
  hoarbite: { name: 'Hoarbite', aff: 'frost', from: 'axe42', parts: { metal: 'frost', trim: 'silver', haft: 'ash' } },
  vesperstwin: { name: "Vesper's Twin", aff: 'radiance', from: 'katana11', parts: { tsuba: 'petal', wrap: 'wine', hamon: 'wave' } },
  penitent: { name: 'The Penitent', aff: 'curse', from: 'morningstar26', k: 1.5, parts: { metal: 'iron', trim: 'silver', haft: 'ash', spikes: 8, size: 3.4, chain: 1 } },
  muteclapper: { name: 'The Mute Clapper', aff: 'void', from: 'mace41', k: 1.4, parts: { head: 'clapper', metal: 'bronze', trim: 'gold', haft: 'ebony', size: 3.2, butt: 'ring' } },
  skycast: { name: 'Skyward Cast', aff: 'shock', from: 'javelin13', k: 1.2, parts: { metal: 'blued', trim: 'gold', tassel: 'white' } },
  coffinnail: { name: 'Coffin Nail', aff: 'poison', from: 'knife31', k: 1.5, parts: { prof: 'nail', metal: 'steel', trim: 'iron' } },
};
function unbind(out) {
  for (const [fid, o] of Object.entries(OATH_ARMS)) {
    const from = out[o.from], t = TYPES[from.type], id = 'oath_' + fid, aff = o.aff || null, el = aff ? AFFLICT[aff].el : from.parts.el, tier = 17;
    const reach = from.lash || from.reach, lo = t.reach[0], hi = t.reach[t.reach.length - 1], rk = hi > lo ? 1.06 - ((reach - lo) / (hi - lo)) * 0.12 : 1;
    const w = { type: from.type, cls: t.cls, anim: t.anim, ...(t.kind ? { kind: t.kind } : {}), atk: Math.max(2, Math.round((6 + 2.4 * tier) * t.mult * Math.pow(1 / from.speed, 0.7) * rk * 0.9 * 1.04)), reach: from.reach, speed: from.speed, tier, pack: 'arms_' + from.type,
      parts: { ...from.parts, ...o.parts, ...(el ? { el } : {}) }, ...(aff ? { aff, el } : {}), forged: 3, oath: fid, echo: 1, sig: true, rare: true };
    if (from.lash) w.lash = from.lash; if (from.head) w.head = from.head;
    w.tech = techFor(w.type, aff, hashStr(id)); w.name = o.name + ' Unbound'; names.add(w.name);
    w.text = `${o.name} lets itself be held at last. In his hand the oath strikes with him, a breath behind.`; texts.add(w.text);
    w.tset = tsetOf(w); out[id] = w;
  }
  return out;
}
export const WEAPONS = unbind(upgrade(build2(build())));
export const ARMS_LIST = Object.keys(WEAPONS);
export const typeOf = (id) => (WEAPONS[id] ? WEAPONS[id].type : null);
// what makes a weapon's picture: its type and every part (the bake checks no two pictures come out the same)
export const iconKey = (id) => { const w = WEAPONS[id]; return w.legacy ? 'legacy:' + id : w.type + ':' + Object.keys(w.parts).sort().map((k) => k + '=' + w.parts[k]).join(','); };
// the special as one short line for the book, or null
export function specialLine(w) {
  if (w.el) return w.el.toUpperCase();
  if (w.crit) return `CRIT +${w.crit}%`; if (w.drain) return `DRAIN ${w.drain}`; if (w.slow) return 'SLOWS'; if (w.stun) return `STUN ${w.stun}%`;
  if (w.knock) return 'KNOCKBACK'; if (w.pierce) return 'PIERCES ARMOUR'; if (w.mana) return `MANA +${w.mana}/HIT`; if (w.leech) return `LIFE +${w.leech}/KILL`;
  if (w.gold) return `GOLD +${w.gold}%`; if (w.xp) return `XP +${w.xp}%`; if (w.lck) return `LCK +${w.lck}`; if (w.str) return `STR +${w.str}`; if (w.def) return `DEF +${w.def}`;
  return null;
}
// the word lists and the names already taken, for the harness (src/kit.js) to name its pieces from
export const WORDS = { ROLES, PEOPLE, ADJ, PLACE_ADJ, OF, PRE, LORE, EL_ADJ, rng, hashStr };
export const TAKEN = names;
