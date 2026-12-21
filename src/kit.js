// Lord Straker's harness: helms, body armour, scarves, boots, rings and amulets, made like the arms (src/arms.js) from
// fixed seeds and a grammar of parts, named from the same word lists, each with its own look (tools/art/packs/kit.mjs
// paints the icons from `parts`; a scarf's `look` is also what the hero's long scarf is drawn in, see src/player.js).
//
// A piece: { name, text, slot, tier, parts, ...gifts } where gifts are numbers the game adds up (magic.js gift()):
//   def str con lck int (stats), speed jump (px/tick), regen mend (mana / life per 10 s), leech (life per kill),
//   gold xp (percent more), thorns (damage returned), firm (knock-back resisted, %), atk (attack), crit (% chance),
//   quick (swings this % faster). `set` names a set (SETS): wearing two or four of one set adds its bonus.
import { WORDS, TAKEN } from './arms.js';
const { ROLES, PEOPLE, ADJ, PLACE_ADJ, OF, LORE, rng, hashStr } = WORDS;
const pickR = (R, a) => a[Math.floor(R() * a.length)];

// ---------------------------------------------------------------- scarves: the colours a scarf may be dyed (master ramps)
// [group, key] in tools/art/palette.mjs (a third entry names the five steps taken from a longer ramp); the game reads
// them from assets/art.json (palette), the bake from the module. How a scarf is drawn in them is src/scarf.js.
// The first forging drew on the first twenty-two dyes, nine patterns and five cloths, in this order: what the second
// forging added comes AFTER them (FIRST_DYES, FIRST_PATTERNS, FIRST_CLOTHS hold the first forging to its own).
export const DYES = {
  purple: ['HERO', 'scarf'], wine: ['ARMS', 'plum'], blood: ['ARMS', 'crimson'], ember: ['ARMS', 'ember'], rust: ['ZOMBIE', 'rust'], ochre: ['ARMS', 'ochre'],
  moss: ['ARMS', 'jade'], sea: ['ARMS', 'teal'], night: ['ARMS', 'obsidian'], ash: ['ARMS', 'ash'], linen: ['ARMS', 'linen'], ivory: ['ARMS', 'ivory'],
  grey: ['ARMS', 'ray'], silver: ['ARMS', 'silver'], copper: ['ARMS', 'copper'], shroud: ['ZOMBIE', 'shroud'], rag: ['ZOMBIE', 'rag'], gold: ['HERO', 'gold'],
  coat: ['HERO', 'coat'], leather: ['HERO', 'leather'], horn: ['ARMS', 'horn'], ebony: ['ARMS', 'ebony'],
  rose: ['GARRISON', 'rose', [1, 2, 3, 4, 5]], olive: ['FOLK', 'olive'], frost: ['ENV', 'ice', [1, 2, 3, 4, 5]], storm: ['GARRISON', 'storm'], slate: ['FOLK', 'slate'], venom: ['GARRISON', 'hex', [0, 1, 2, 3, 4]],
  lichen: ['GARRISON', 'moss'], heather: ['GARRISON', 'burnish', [1, 2, 3, 4, 5]],
};
export const PATTERNS = ['plain', 'stripes', 'chevrons', 'checks', 'fringe', 'dotted', 'knotted', 'embroidery', 'ombre',
  'halved', 'banded', 'bordered', 'barber', 'lozenges', 'wave', 'device', 'tipped', 'counter', 'flame', 'stitched'];
export const TEXTURES = ['wool', 'silk', 'frayed', 'beaded', 'runes', 'velvet', 'lace', 'fur', 'feather', 'knit', 'cord'];
const FIRST_DYES = Object.keys(DYES).slice(0, 22), FIRST_PATTERNS = PATTERNS.slice(0, 9), FIRST_CLOTHS = TEXTURES.slice(0, 5);
const DYE_WORD = { purple: 'purple', wine: 'wine-dark', blood: 'blood-red', ember: 'ember-orange', rust: 'rust', ochre: 'ochre', moss: 'moss-green', sea: 'sea-green', night: 'midnight', ash: 'ash-brown', linen: 'undyed',
  ivory: 'bone-white', grey: 'grey', silver: 'silver-grey', copper: 'copper', shroud: 'shroud-lilac', rag: 'mud-brown', gold: 'gold', coat: 'deep teal', leather: 'oxblood', horn: 'umber', ebony: 'black',
  rose: 'rose', olive: 'olive', frost: 'frost-blue', storm: 'storm-blue', slate: 'slate', venom: 'venom-green', lichen: 'lichen-grey', heather: 'heather' };
const PAT_WORD = { plain: '', stripes: 'striped', chevrons: 'chevroned', checks: 'checked', fringe: 'fringed', dotted: 'dot-edged', knotted: 'knot-edged', embroidery: 'embroidered', ombre: 'shaded',
  halved: 'parted', banded: 'banded', bordered: 'piped', barber: 'twist-striped', lozenges: 'lozenged', wave: 'wave-worked', device: 'blazoned', tipped: 'tipped', counter: 'counterchanged', flame: 'flame-dagged', stitched: 'blanket-stitched' };
const TEX_WORD = { wool: 'wool', silk: 'silk', frayed: 'frayed wool', beaded: 'beaded linen', runes: 'rune-stitched silk', velvet: 'velvet', lace: 'lace', fur: 'fur', feather: 'feathered wool', knit: 'cable-knit wool', cord: 'plaited cord' };

// ---------------------------------------------------------------- the slots
const SLOT = {
  helm: { n: 60, label: 'HELM', nouns: { kettle: ['Kettle Hat'], barbute: ['Barbute'], sallet: ['Sallet'], bascinet: ['Bascinet'], great: ['Great Helm'], coif: ['Coif', 'Mail Coif'], hood: ['Hood', 'Cowl'], crown: ['Crown'], circlet: ['Circlet'], morion: ['Morion'], skull: ['Skullcap'], spangen: ['Spangenhelm'] },
    parts: { shape: ['kettle', 'barbute', 'sallet', 'bascinet', 'great', 'coif', 'hood', 'crown', 'circlet', 'morion', 'skull', 'spangen'], detail: ['plain', 'slit', 'cross', 'nasal', 'horns', 'wings', 'crest', 'rivets'], plume: ['none', 'none', 'red', 'white', 'black', 'gold'], metal: ['steel', 'iron', 'bronze', 'silver', 'gold', 'rust', 'obsidian', 'verdigris', 'blued', 'copper'], trim: ['gold', 'brass', 'iron', 'silver', 'copper', 'ebony'] },
    stat: 'def', gifts: ['int', 'con', 'firm', 'lck', 'xp', 'regen', 'crit', 'thorns', 'mend'] },
  armour: { n: 60, label: 'ARMOUR', nouns: { jack: ['Jack', 'Gambeson'], mail: ['Mail', 'Hauberk'], brig: ['Brigandine'], cuirass: ['Cuirass', 'Breastplate'], scale: ['Scale Coat'], lamellar: ['Lamellar'], robe: ['Robe', 'Habit'], coat: ['Coat of Plates'], harness: ['Harness'], tabard: ['Tabard'] },
    parts: { shape: ['jack', 'mail', 'brig', 'cuirass', 'scale', 'lamellar', 'robe', 'coat', 'harness', 'tabard'], detail: ['plain', 'belt', 'cross', 'studs', 'sash', 'pauldrons', 'fauld'], metal: ['steel', 'iron', 'bronze', 'silver', 'gold', 'rust', 'obsidian', 'verdigris', 'blued', 'copper', 'linen', 'leather', 'plum', 'teal'], trim: ['gold', 'brass', 'iron', 'silver', 'copper', 'ebony', 'crimson'] },
    stat: 'def', gifts: ['str', 'con', 'thorns', 'firm', 'mend', 'int', 'regen', 'atk', 'lck'] },
  scarf: { n: 70, label: 'SCARF', nouns: { wool: ['Scarf', 'Muffler', 'Comforter'], silk: ['Scarf', 'Sash', 'Stole'], frayed: ['Scarf', 'Rag', 'Wrap'], beaded: ['Scarf', 'Stole'], runes: ['Stole', 'Scarf', 'Sash'] },
    parts: { dye: FIRST_DYES.filter((d) => d !== 'purple'), alt: FIRST_DYES, pattern: FIRST_PATTERNS, texture: FIRST_CLOTHS },
    stat: null, gifts: ['lck', 'int', 'jump', 'speed', 'regen', 'gold', 'xp', 'crit', 'quick', 'leech', 'mend'] },
  boots: { n: 50, more: 5, label: 'BOOTS', nouns: { shoe: ['Shoes', 'Buckle Shoes'], boot: ['Boots'], tall: ['Riding Boots', 'Jackboots'], greave: ['Greaves'], sabaton: ['Sabatons'], sandal: ['Sandals'], wrapped: ['Puttees', 'Wrapped Boots'], poulaine: ['Poulaines'] },
    parts: { shape: ['shoe', 'boot', 'tall', 'greave', 'sabaton', 'sandal', 'wrapped', 'poulaine'], detail: ['plain', 'buckle', 'spur', 'cuff', 'laces', 'studs', 'wing'], metal: ['leather', 'black', 'ash', 'steel', 'iron', 'bronze', 'silver', 'linen', 'horn', 'plum'], trim: ['gold', 'brass', 'iron', 'silver', 'copper'] },
    stat: 'def', gifts: ['speed', 'jump', 'firm', 'lck', 'con', 'quick', 'gold', 'thorns'] },
  ring: { n: 60, label: 'RING', nouns: { solitaire: ['Ring'], cluster: ['Cluster Ring'], signet: ['Signet'], twist: ['Twist', 'Knot'], band: ['Band'], claw: ['Claw Ring'], bezel: ['Ring', 'Loop'], double: ['Double Ring'] },
    parts: { setting: ['solitaire', 'cluster', 'signet', 'twist', 'band', 'claw', 'bezel', 'double'], metal: ['gold', 'silver', 'iron', 'bronze', 'copper', 'steel', 'obsidian', 'ivory'], gem: ['ruby', 'sapphire', 'emerald', 'amber', 'amethyst', 'pearl', 'jet', 'none'] },
    stat: null, gifts: ['str', 'int', 'lck', 'con', 'def', 'leech', 'regen', 'gold', 'xp', 'crit', 'atk', 'mend', 'quick', 'thorns'] },
  amulet: { n: 50, label: 'AMULET', nouns: { disc: ['Medallion'], tear: ['Teardrop'], star: ['Star'], moon: ['Moon'], cross: ['Cross', 'Rood'], eye: ['Eye'], key: ['Key'], skull: ['Memento'], heart: ['Locket'], sun: ['Sunburst'] },
    parts: { pendant: ['disc', 'tear', 'star', 'moon', 'cross', 'eye', 'key', 'skull', 'heart', 'sun'], chain: ['gold', 'silver', 'iron', 'bronze', 'cord', 'leather'], metal: ['gold', 'silver', 'iron', 'bronze', 'copper', 'ivory', 'obsidian'], gem: ['ruby', 'sapphire', 'emerald', 'amber', 'amethyst', 'pearl', 'jet', 'none'] },
    stat: null, gifts: ['int', 'regen', 'mend', 'lck', 'xp', 'gold', 'con', 'str', 'crit', 'leech', 'def', 'thorns'] },
};
export const KIT_SLOTS = Object.keys(SLOT);
// how much of a gift a piece of a tier carries
const GIFT = { def: (t) => 1 + Math.floor(t * 0.7), str: (t) => 1 + Math.floor(t / 3), con: (t) => 1 + Math.floor(t / 3), lck: (t) => 1 + Math.floor(t / 2.5), int: (t) => 1 + Math.floor(t / 3),
  speed: (t) => Math.round((0.12 + t * 0.016) * 100) / 100, jump: (t) => Math.round((0.15 + t * 0.02) * 100) / 100, regen: (t) => 2 + Math.floor(t / 2), mend: (t) => 2 + Math.floor(t / 2), leech: (t) => 1 + Math.floor(t / 4),
  gold: (t) => 10 + t * 3, xp: (t) => 8 + t * 2, thorns: (t) => 1 + Math.floor(t / 2), firm: (t) => Math.min(60, 20 + t * 3), atk: (t) => 1 + Math.floor(t / 3), crit: (t) => 3 + Math.floor(t / 2), quick: (t) => 4 + Math.floor(t / 2) };
// sets: wear two pieces of one for the first bonus, four for both
export const SETS = {
  sexton: { name: "THE SEXTON'S", two: { def: 3 }, four: { leech: 3, firm: 30 } },
  vigil: { name: 'THE LAST VIGIL', two: { regen: 4 }, four: { int: 4, mend: 6 } },
  rookery: { name: 'THE ROOKERY', two: { jump: 0.3 }, four: { crit: 8, lck: 4 } },
  founder: { name: "THE BELL-FOUNDER'S", two: { str: 2 }, four: { atk: 4, thorns: 4 } },
  pilgrim: { name: "THE PILGRIM'S", two: { speed: 0.2 }, four: { xp: 30, con: 3 } },
  widow: { name: "THE WIDOW'S", two: { gold: 25 }, four: { lck: 6, quick: 8 } },
  ossuary: { name: 'THE OSSUARY', two: { thorns: 3 }, four: { def: 6, leech: 2 } },
  starless: { name: 'THE STARLESS', two: { int: 2 }, four: { regen: 8, crit: 6 } },
};
// the names of the harness the road began with (src/gear.js), so no new piece takes one
const OLD_NAMES = ['Padded Jack', "Sexton's Mail", 'Wine Brigandine', 'Ossuary Hauberk', "Pilgrim's Cuirass", 'Moonsteel Harness', 'Road Scarf', 'Mourning Scarf', 'Raven Scarf', 'Ember Scarf', 'Vesper Stole', "King's Pall",
  'Worn Boots', 'Grave Treads', 'Hare Boots', "Founder's Boots", 'Featherstep', 'Iron Band', 'Ruby Signet', 'Sapphire Loop', 'Emerald Knot', 'Blood Ring', 'Moon Ring', "Miser's Ring", "Scholar's Ring"];
// ---------------------------------------------------------------- the liveries of the sets
// Every piece of a set that SHOWS on him (its coat, its scarf, its boots) is in the set's livery, whatever its parts
// say, so the pieces of one set match when they are worn together:
//   cloth   the coat's own colour                    second  the other tincture: the coat's border, cuffs and lining,
//   metal   the braid, studs, buckles and caps               the SCARF's own dye, the boots' cuff
//   hide    the boots' leather                       mark    the device each piece carries in its own way (on the
//   air     what the best of the set shed: [shape,           skirt, at the scarf's ends, at the ankle)
//           ramp] (src/coatfx.js)                    words   the colours as they are written: cloth, second, metal
// Master ramps ('GROUP.name' of assets/art.json's palette, 'A+B' joins two short ones); nothing here invents a colour.
// The table is shared by src/coat.js (coats and boots), the scarf's painter and the icons: change it nowhere else.
export const LIVERY = {
  sexton: { cloth: 'GARRISON.ash', second: 'ENV.verdigris+HERO.verdigris', metal: 'HERO.iron', hide: 'ZOMBIE.dirt', mark: 'cross', air: ['wisp', 'ENV.verdigris+HERO.verdigris'], words: ['grave-grey', 'grave-green', 'black iron'] },
  vigil: { cloth: 'FOLK.indigo', second: 'ARMS.ivory', metal: 'ENV.glassG', hide: 'FOLK.slate', mark: 'flame', air: ['diamond', 'ENV.glassG'], words: ['vigil-blue', 'wax-white', 'candle gold'] },
  rookery: { cloth: 'GARRISON.tails', second: 'ARMS.teal', metal: 'ARMS.silver', hide: 'ARMS.ebony', mark: 'feather', air: ['feather', 'GARRISON.tails'], words: ['rook-black', 'sheen-green', 'silver'] },
  founder: { cloth: 'GARRISON.apron', second: 'ARMS.ember', metal: 'GARRISON.brass', hide: 'ARMS.horn', mark: 'bell', air: ['cross', 'ENV.flame'], words: ['apron-brown', 'forge-orange', 'bell brass'] },
  pilgrim: { cloth: 'ARMS.ash', second: 'ARMS.linen', metal: 'GARRISON.brass', hide: 'ZOMBIE.boot', mark: 'shell', air: ['puff', 'ARMS.ash'], words: ['road-dun', 'undyed linen', 'shell brass'] },
  widow: { cloth: 'GARRISON.wine', second: 'FOLK.black', metal: 'HERO.gold', hide: 'FOLK.black', mark: 'rose', air: ['petal', 'GARRISON.rose'], words: ['widow\'s wine', 'mourning black', 'gold'] },
  ossuary: { cloth: 'ARMS.ivory', second: 'ARMS.crimson', metal: 'HERO.iron', hide: 'ARMS.linen', mark: 'rib', air: ['flake', 'ARMS.ivory'], words: ['bone-white', 'blood-red', 'black iron'] },
  starless: { cloth: 'ARMS.obsidian', second: 'GARRISON.star', metal: 'GARRISON.starfire', hide: 'ARMS.ebony', mark: 'eclipse', air: ['cross', 'GARRISON.starfire'], words: ['void-black', 'night-blue', 'starfire'] },
};
export const LIVERIED = ['armour', 'scarf', 'boots'];   // the slots a livery shows in
const SET_OWNER = { sexton: "the sexton's", vigil: "the last vigil's", rookery: "the rookery's", founder: "the bell-founder's", pilgrim: "the pilgrim's", widow: "the widow's", ossuary: "the ossuary's", starless: 'the starless' };
// what a liveried piece says it is made of, in place of what its parts would have said (the longest of these that leaves its second line room)
const liveryLines = (slot, set) => { const [c, s, m] = LIVERY[set].words, o = SET_OWNER[set];
  return slot === 'scarf' ? [`In ${o} livery: ${s}, worked in ${c} and ${m}.`, `In ${o} livery: ${s}, worked in ${c}.`, `In ${o} ${s}.`]
    : slot === 'boots' ? [`In ${o} livery: cuffed ${s}, shod in ${m}.`, `In ${o} livery, cuffed ${s}.`, `In ${o} livery.`]
    : [`In ${o} livery: ${c}, edged ${s}, ${m} at the seams.`, `In ${o} livery: ${c}, edged ${s}.`, `In ${o} ${c}.`]; };
const SET_IDS = Object.keys(SETS), SET_WORD = { sexton: 'Sexton', vigil: 'Vigil', rookery: 'Rookery', founder: 'Founder', pilgrim: 'Pilgrim', widow: 'Widow', ossuary: 'Ossuary', starless: 'Starless' };
const METAL_WORD = { steel: 'steel', iron: 'black iron', bronze: 'bronze', silver: 'silver', gold: 'gilt', rust: 'rusted iron', obsidian: 'black glass', verdigris: 'green bronze', blued: 'blued steel', copper: 'copper', linen: 'quilted linen', leather: 'boiled leather', plum: 'plum velvet', teal: 'sea-green cloth', black: 'black leather', ash: 'pale suede', horn: 'horn', ivory: 'ivory' };
Object.assign(METAL_WORD, { blood: 'blood-red velvet', jade: 'green damask', indigo: 'night-blue wool', frost: 'rimed steel', moss: 'moss-grey wool', latten: 'beaten latten', witch: 'violet samite', shroud: 'grave-lilac silk', saffron: 'saffron wool', starfire: 'star-silver' });   // the second forging's coats
const GIFT_LINE = { int: 'The mind clears under it.', con: 'He feels harder to kill.', firm: 'He is hard to shift.', lck: 'Fortune keeps it company.', xp: 'He learns faster in it.', regen: 'Mana gathers in it.', crit: 'His blows find the gaps.', thorns: 'It bites back.',
  mend: 'Small wounds close under it.', str: 'His arm feels stronger.', atk: 'His blows land harder.', jump: 'He leaps a little higher.', speed: 'He runs a little faster.', gold: 'Coins find their way to it.', leech: 'Every death feeds the wearer.', def: 'It turns a blow.', quick: 'His swings come quicker.' };

Object.assign(METAL_WORD, { morocco: 'red morocco', doeskin: 'doeskin', sealskin: 'sealskin', wolfskin: 'wolfskin', snakeskin: 'snakeskin', kid: 'white kid', cordovan: 'cordovan' });   // boots
// the signed pairs of the boots' second forging, by their place in it (8, 17, 26, 35, 44 and 53 are its relics)
const BOOTS_SIGNED = {
  8: { name: "Lamplighter's Pattens", parts: { shape: 'clog', detail: 'plain', metal: 'leather', trim: 'brass' }, text: 'Wooden soles charred at the edges. They walked every street at dusk, lighting the way.' },
  17: { name: 'Bog-Walker Jackboots', parts: { shape: 'tall', detail: 'cuff', metal: 'sealskin', trim: 'verdigris' }, text: 'Sealskin tarred to the knee. The marsh let go of them, which it does not often do.' },
  26: { name: 'Thornroot Buskins', parts: { shape: 'buskin', detail: 'plain', metal: 'snakeskin', trim: 'crimson' }, text: 'Green hide laced with briar. They root where he stands and scratch what comes near.' },
  35: { name: 'Rimewalkers', parts: { shape: 'fur', detail: 'plain', metal: 'kid', trim: 'silver' }, text: 'White kid and winter fur. Frost goes ahead of him and waits where he will step.' },
  44: { name: "Bell-Diver's Boots", parts: { shape: 'cop', detail: 'studs', metal: 'verdigris', trim: 'brass' }, text: "Green bronze, cast to walk a drowned belfry's floor. He is very hard to shift." },
  52: { name: 'Moonwake Sabatons', parts: { shape: 'sabaton', detail: 'plain', metal: 'silver', trim: 'silver' }, text: 'Lames that shade from night to silver. The moon follows them over the stone.' },
  53: { name: 'Seven-League Boots', parts: { shape: 'cavalier', detail: 'spur', metal: 'cordovan', trim: 'gold' }, text: "A courier's bucket tops, soled with road. The miles come to him." },
  56: { name: 'Cinderwake Greaves', parts: { shape: 'greave', detail: 'plain', metal: 'obsidian', trim: 'copper' }, text: 'Black glass over a fire that never went out. The floor remembers each step.' },
  58: { name: "Saint Corvin's Talaria", parts: { shape: 'sandal', detail: 'wing', metal: 'gold', trim: 'gold' }, text: 'Gilt sandals with a wing at each heel. The saint is not known to have walked.' },
  59: { name: 'Nightglass Striders', parts: { shape: 'tall', detail: 'plain', metal: 'obsidian', trim: 'silver' }, text: "Black glass with the night's own stars caught in it. They are never the same twice." },
};
// ---------------------------------------------------------------- the second forging
// More of a slot, made AFTER everything above so the first forging stays as it was to the letter (ids, names, parts,
// gifts and words: node tools/check_kit.mjs holds it to that). A slot named here gets `n` more pieces from its own seed,
// their tiers running 0 to 17 again (plain at the gate, the whole show at the end), their ids following on from the
// slot's last. An entry may widen what the slot is made of: `parts` (lists that REPLACE the first forging's, part by
// part), `nouns` (added to them), `gifts`, and `fix(piece, i)` for anything a piece needs done by hand (a signed name,
// a set, a relic). A scarf's `look` is made from its parts as before.
const FORGE2 = {
  armour: { n: 60,   // sixty more coats: eight new cuts among the old ten, eight new things to carry, cloths and metals the first forging never had
    parts: { shape: ['greatcoat', 'duster', 'doublet', 'cassock', 'brocade', 'pelisse', 'splint', 'dalmatic', 'greatcoat', 'duster', 'doublet', 'cassock', 'brocade', 'pelisse', 'splint', 'dalmatic', 'jack', 'mail', 'brig', 'cuirass', 'scale', 'lamellar', 'robe', 'coat', 'harness', 'tabard'],
      detail: ['plain', 'belt', 'cross', 'studs', 'sash', 'pauldrons', 'fauld', 'collar', 'cape', 'facing', 'frogging', 'slashes', 'fur', 'gorget', 'badge'],
      metal: ['steel', 'iron', 'bronze', 'silver', 'gold', 'rust', 'obsidian', 'verdigris', 'blued', 'copper', 'linen', 'leather', 'plum', 'teal', 'blood', 'jade', 'indigo', 'frost', 'moss', 'latten', 'witch', 'shroud', 'saffron', 'ivory', 'ash'],
      trim: ['gold', 'brass', 'iron', 'silver', 'copper', 'ebony', 'crimson', 'ivory', 'steel', 'jade', 'starfire'] },
    nouns: { greatcoat: ['Greatcoat', 'Watch Coat'], duster: ['Duster', 'Longcoat'], doublet: ['Doublet'], cassock: ['Cassock', 'Soutane'], brocade: ['Frock', 'Court Coat'], pelisse: ['Pelisse', 'Fur Coat'], splint: ['Splint Coat'], dalmatic: ['Dalmatic', 'Vestment'] },
    fix: (piece, i) => coatFix(piece, i) },
  //
  //
  // sixty more scarves: eight more dyes, eleven more patterns, six more cloths and the cuts their nouns name (src/scarf.js)
  scarf: { n: 60, parts: { dye: Object.keys(DYES).filter((d) => d !== 'purple'), alt: Object.keys(DYES), pattern: PATTERNS, texture: [...TEXTURES, 'wool', 'silk', 'velvet', 'knit'] },
    nouns: { wool: ['Scarf', 'Muffler', 'Comforter', 'Pennon'], silk: ['Scarf', 'Sash', 'Stole', 'Pennon', 'Cravat'], frayed: ['Scarf', 'Rag', 'Wrap', 'Tatters'], beaded: ['Scarf', 'Stole', 'Sash'], runes: ['Stole', 'Scarf', 'Sash', 'Pennon'],
      velvet: ['Stole', 'Scarf', 'Tippet'], lace: ['Veil', 'Shawl', 'Scarf'], fur: ['Tippet', 'Stole', 'Muffler'], feather: ['Tippet', 'Scarf', 'Pennon'], knit: ['Muffler', 'Comforter', 'Scarf'], cord: ['Cord', 'Cincture'] }, fix: scarfFix },
  //
  //
  // Sixty more pairs. Eight new ways to build one (src/coat.js BOOTS paints them: a cavalier's bucket top, a hunter's laced
  // boot, spatterdashes, a war boot with a cop on the knee, pattens, a fur-topped winter boot, buskins, mail chausses),
  // seven more things a pair may carry, seven new hides and the metals the coats already had, four more trims. The new
  // shapes are named twice in the list so most of the sixty are new kinds of boot. Ten are SIGNED (BOOTS_SIGNED): the six
  // relics and four of the last, each with its own name, story and look (src/coat.js SIGNED_BOOTS, by id).
  boots: { n: 60,
    parts: { shape: ['cavalier', 'hunter', 'spats', 'cop', 'clog', 'fur', 'buskin', 'chausse', 'cavalier', 'hunter', 'spats', 'cop', 'fur', 'buskin', 'chausse', 'tall', 'boot', 'shoe', 'greave', 'sabaton', 'sandal', 'wrapped', 'poulaine'],
      detail: ['plain', 'buckle', 'spur', 'cuff', 'laces', 'studs', 'wing', 'bands', 'tassel', 'buttons', 'chain', 'lace', 'redheel', 'stitch', 'bands', 'tassel', 'buttons', 'chain', 'lace', 'redheel', 'stitch'],
      metal: ['leather', 'black', 'ash', 'horn', 'plum', 'linen', 'steel', 'iron', 'bronze', 'silver', 'morocco', 'doeskin', 'sealskin', 'wolfskin', 'snakeskin', 'kid', 'cordovan', 'teal', 'gold', 'copper', 'blued', 'obsidian', 'verdigris', 'rust', 'morocco', 'doeskin', 'sealskin', 'wolfskin', 'snakeskin', 'kid', 'cordovan'],
      trim: ['gold', 'brass', 'iron', 'silver', 'copper', 'ebony', 'crimson', 'bone', 'verdigris'] },
    nouns: { cavalier: ['Bucket Tops', 'Cavalier Boots'], hunter: ['Hunting Boots', 'Laced Boots'], spats: ['Spatterdashes', 'Gaiters'], cop: ['War Boots', 'Knee-cops'], clog: ['Pattens', 'Clogs'], fur: ['Fur Boots', 'Winter Boots'], buskin: ['Buskins'], chausse: ['Chausses', 'Mail Hose'] },
    gifts: ['speed', 'jump', 'firm', 'lck', 'con', 'quick', 'gold', 'thorns', 'mend', 'crit', 'regen'],
    fix: (piece, i) => { const S = BOOTS_SIGNED[i]; if (S) { piece.name = S.name; piece.text = S.text; piece.parts = S.parts; } } },
};
// The coats of the second forging that are signed: six at the far end of the road with a name, a tale and a living look
// of their own (`sign`: the theme src/coat.js gives it, whatever it is made of), by their place in the forging.
const SIGNED_COATS = {
  52: { name: 'Northlight Pelisse', parts: { shape: 'pelisse', detail: 'cape', metal: 'indigo', trim: 'ivory' }, sign: 'aurora', text: 'Night-blue wool furred in white. The northern lights were sewn into it by a woman who never saw them.' },
  53: { name: 'The Weeping Soutane', parts: { shape: 'cassock', detail: 'fur', metal: 'blood', trim: 'crimson' }, sign: 'blood', text: 'Blood-red velvet that is never dry. The stains in it are older than the cloth.' },
  54: { name: 'Rimeglass Scale Coat', parts: { shape: 'scale', detail: 'collar', metal: 'frost', trim: 'silver' }, sign: 'frost', text: 'Scales of rimed steel that never thaw. Whoever wore it last is still under the lake.' },
  56: { name: "Hexwright's Dalmatic", parts: { shape: 'dalmatic', detail: 'badge', metal: 'witch', trim: 'gold' }, sign: 'hex', text: 'Violet samite with the signs of nine hexes along its hem. Eight of them are spent.' },
  58: { name: 'Duster of the Lychgate', parts: { shape: 'duster', detail: 'collar', metal: 'leather', trim: 'brass' }, sign: 'pyre', wear: { M: 'ARMS.ebony', U: 'GARRISON.ember', TC: 'GARRISON.ember' }, text: 'Black oiled leather that smells of the pyre. The embers in its hem have never gone out.' },
  59: { name: 'Briarheart Doublet', parts: { shape: 'doublet', detail: 'slashes', metal: 'moss', trim: 'crimson' }, sign: 'thorn', text: 'Moss-grey wool over a skirt of thorns. The briar in it flowers when he bleeds.' },
};
// a piece of a set says whose it is, and nobody else's name borrows a set's word
const SET_NAMED = /^(Sexton|Vigil|Rookery|Founder|Pilgrim|Widow|Ossuary|Starless)\b/;
function coatFix(piece, i) {
  const S = SIGNED_COATS[i], rename = (nm) => { if (nm === piece.name || TAKEN.has(nm) || nm.length > 24) return false; TAKEN.add(nm); piece.name = nm; return true; };
  if (S) { rename(S.name); Object.assign(piece.parts, S.parts); piece.sign = S.sign; piece.text = S.text; if (S.wear) piece.wear = S.wear; return; }   // (`wear`: ramps the coat is in whatever its parts say, src/coat.js)
  const nouns = [...(SLOT.armour.nouns[piece.parts.shape] || []), ...(FORGE2.armour.nouns[piece.parts.shape] || [])];
  if (piece.set && !piece.name.startsWith(SET_WORD[piece.set] + ' ')) nouns.some((n) => rename(`${SET_WORD[piece.set]} ${n}`));
  else if (!piece.set && SET_NAMED.test(piece.name)) { const noun = piece.name.replace(/^\S+\s/, ''); ['Wayfarer', 'Gravewright', 'Bellman', 'Mourner', 'Lamplighter'].some((w) => rename(`${w}'s ${noun}`)); }
}
// What the second forging's scarves need done by hand (FORGE2.scarf.fix):
//   a scarf of a set is of a cut broad enough to carry the set's mark at its ends (no cord, sash or pennon: its noun says so);
//   a line about a hilt, a scabbard or an edge is no line for a scarf: it is given one of a scarf's own;
//   six at the far end of the road are signed: their own name, cut, look, what they do when they live, and their own words.
const SCARF_LORE = ['It was knitted on a deathwatch, a row for every hour.', 'It kept a sentry\'s throat through nine winters on the wall.', 'A chorister wore it to matins and was never cold again.', 'The castle\'s moths will not touch it.',
  'It was cut from a banner nobody would carry.', 'It dried on the chapel rail the night the bells fell.', 'Someone unpicked a name from it. The holes are still there.', 'It was pledged at the pawnbroker\'s for a coffin.',
  'It still keeps the shape of another man\'s neck.', 'It was found tied to the bell rope, and no one asked why.', 'The wind in the cloister tried to keep it.', 'It was washed in the font once, by someone who knew better.',
  'A widow wore it out of mourning and into the castle.', 'It went round a lantern for a wick, and would not burn.', 'It has been lost in every room of the keep, and always found.', 'A ferryman took it for his fare and regretted the bargain.',
  'It was the last thing through the gate before it shut.', 'It was wound twice round a bride and once round a ghost.'];
const SIGNED_SCARVES = {
  50: { name: 'Rosarium Stole', look: { dye: 'rose', alt: 'gold', pattern: 'lozenges', texture: 'velvet', cut: 'stole', fx: 'petal' }, text: 'Rose velvet from the Conservatory, lozenged in gold. It blooms as he walks, and sheds what it blooms.' },
  52: { name: 'Hoarfrost Tippet', look: { dye: 'frost', alt: 'ivory', pattern: 'tipped', texture: 'fur', cut: 'tippet', fx: 'frost' }, text: 'Pale fur that was never once warm. Rime grows on its ends and breaks off behind him.' },
  54: { name: 'Pall of the Drowned', look: { dye: 'sea', alt: 'silver', pattern: 'wave', texture: 'lace', cut: 'veil', fx: 'drip' }, text: 'Sea-green lace from a ship that never came in. It is never dry, and nothing it drips on stays so.' },
  56: { name: 'Nightwatch Pennon', look: { dye: 'night', alt: 'silver', pattern: 'bordered', texture: 'silk', cut: 'pennon', fx: 'stars' }, text: 'Midnight silk a watchman wore on the wall. The stars he counted are still in it.' },
  58: { name: "The Hanged Man's Cord", look: { dye: 'linen', alt: 'ash', pattern: 'plain', texture: 'cord', cut: 'rope', fx: 'ghost' }, text: 'A plaited cord cut down from the gibbet oak. Its ends are never quite there.' },
  59: { name: 'The Burning Hour', look: { dye: 'ember', alt: 'blood', pattern: 'flame', texture: 'silk', cut: 'pennon', fx: 'burn' }, text: 'Vesper silk dyed at the hour the castle burned. Its ends are burning still.' },
};
const usedLore = new Set();
function scarfFix(piece, i) {
  const rename = (nm) => { if (nm === piece.name) return true; if (nm.length > 24 || TAKEN.has(nm)) return false; TAKEN.delete(piece.name); TAKEN.add(nm); piece.name = nm; return true; };
  const signed = SIGNED_SCARVES[i];
  if (signed && !piece.set && !piece.rare) { if (!rename(signed.name)) throw new Error('the name ' + signed.name + ' is taken'); piece.look = { ...signed.look }; piece.parts = { dye: signed.look.dye, alt: signed.look.alt, pattern: signed.look.pattern, texture: signed.look.texture }; piece.text = signed.text; piece.signed = true; return; }
  if (piece.set && /Pennon|Veil|Shawl|Cord|Cincture|Sash|Cravat/.test(piece.name)) { const m = piece.name.match(/Pennon|Veil|Shawl|Cord|Cincture|Sash|Cravat/)[0]; if (!rename(piece.name.replace(m, piece.tier < 6 ? 'Scarf' : 'Stole')) && !rename(piece.name.replace(m, piece.tier < 6 ? 'Stole' : 'Scarf'))) throw new Error('no name for ' + piece.name); }
  if (piece.text && /sharpen|needed hands|scabbard|hilt|forged|edge was set|bell rope|armoury|nick in it|oil it|left hand|its sound/.test(piece.text)) { const at = piece.text.indexOf('. ') + 2, mat = piece.text.slice(0, at);
    for (let k = 0; k < SCARF_LORE.length; k++) { const l = SCARF_LORE[(i * 7 + k) % SCARF_LORE.length]; if (usedLore.has(l) || (mat + l).length > 118) continue; usedLore.add(l); piece.text = mat + l; break; } }
}
// The ladder of a set. In the first forging a set's pieces fell where they fell (a coat at tier 9, its boots at 16). The
// second forging fills the gaps: by the end of it every set has a coat, a scarf and a pair of boots that are not relics
// EARLY (tiers 0-5), in the MIDDLE (6-11) and LATE (12-17), so a whole set can be worn together at any depth of the road.
// -> Map(index in the second forging -> set) for a slot, from what the first forging already gave it
const BAND = (t) => (t < 6 ? 0 : t < 12 ? 1 : 2), SPAN = [[7, 19], [27, 39], [47, 59]];   // where in a forging of sixty a band's set pieces are made (tiers 2-5, 8-11, 14-17)
function ladder(mine, n) {
  const at = new Map();
  for (let b = 0; b < 3; b++) {
    const sets = SET_IDS.filter((set) => !mine.some((q) => q.set === set && !q.rare && BAND(q.tier) === b)), free = [];
    for (let i = Math.round((SPAN[b][0] * n) / 60); i <= Math.min(n - 1, Math.round((SPAN[b][1] * n) / 60)); i++) if (i % 9 !== 8) free.push(i);   // (never a relic: a set is something he can put together)
    sets.forEach((set, k) => at.set(free[Math.floor((k * free.length) / sets.length)], set));
  }
  return at;
}

// one piece of a slot: parts like no other of the slot, its gifts, a name nobody has and a line of its own
function forge(slot, S, R, i, tier, made, names, texts, setOf = (k) => (k % 7 === 3 ? SET_IDS[(k + KIT_SLOTS.indexOf(slot)) % SET_IDS.length] : null)) {
  let parts = null;
  for (let tries = 0; tries < 300 && !parts; tries++) { const p = {}; for (const [k, o] of Object.entries(S.parts)) p[k] = pickR(R, o); if (slot === 'scarf') { if (p.texture === 'runes' && i % 3) p.texture = 'silk'; const one = p.pattern === 'plain' && !['beaded', 'runes'].includes(p.texture); if (one) p.alt = p.dye; else if (p.alt === p.dye) continue; }   // a plain scarf shows no second colour
    if (!made.some((m) => Object.keys(p).every((k) => m[k] === p[k]) || (slot !== 'scarf' && slot !== 'ring' && slot !== 'amulet' && Object.keys(p).filter((k) => m[k] !== p[k]).length < 2))) parts = p; }
  made.push(parts);
  const piece = { slot, tier, parts };
  if (S.stat) piece[S.stat] = GIFT[S.stat](tier) + (parts.shape === 'great' || parts.shape === 'harness' || parts.shape === 'sabaton' ? 1 : 0) - (parts.shape === 'robe' || parts.shape === 'hood' || parts.shape === 'circlet' || parts.shape === 'sandal' ? 1 : 0);
  const n = 1 + (tier > 6 ? 1 : 0) + (tier > 13 && R() < 0.5 ? 1 : 0), gs = [];
  while (gs.length < n) { const g = pickR(R, S.gifts); if (!gs.includes(g) && g !== S.stat) gs.push(g); }
  for (const g of gs) piece[g] = GIFT[g](tier);
  if (slot === 'scarf' && parts.texture === 'runes') piece.int = (piece.int || 0) + 1 + Math.floor(tier / 4);
  { const st = setOf(i); if (st) piece.set = st; }
  if (i % 9 === 8) piece.rare = true;
  // a name nobody else has
  const nounOf = () => pickR(R, S.nouns[slot === 'scarf' ? parts.texture : parts.shape || parts.setting || parts.pendant]);
  for (let tries = 0; tries < 400; tries++) {
    const noun = nounOf(), r = R(); let nm;
    if (piece.set && r < 0.6) nm = `${SET_WORD[piece.set]} ${noun}`;
    else if (slot === 'scarf' && r < 0.4) nm = `${DYE_WORD[parts.dye].replace(/^./, (c) => c.toUpperCase()).replace(/-(.)/, (m, c) => '-' + c)} ${noun}`;
    else if (r < 0.3) nm = `${pickR(R, ROLES)}'s ${noun}`; else if (r < 0.52) nm = `${pickR(R, ADJ)} ${noun}`; else if (r < 0.66) nm = `${pickR(R, PLACE_ADJ)} ${noun}`;
    else if (r < 0.82) nm = `${noun} of ${pickR(R, OF)}`; else nm = `${pickR(R, PEOPLE)}'s ${noun}`;
    if (nm.length > 24 || names.has(nm)) continue; names.add(nm); piece.name = nm; break;
  }
  if (!piece.name) throw new Error('no name for a ' + slot);
  const p = parts, mat = slot === 'scarf' ? `${[PAT_WORD[p.pattern], DYE_WORD[p.dye]].filter(Boolean).join(' ')} ${TEX_WORD[p.texture]}${p.alt === p.dye ? '' : ', worked in ' + DYE_WORD[p.alt]}.`
    : slot === 'ring' ? `${METAL_WORD[p.metal][0].toUpperCase() + METAL_WORD[p.metal].slice(1)}${p.gem === 'none' ? ', no stone' : ' set with ' + p.gem}.`
    : slot === 'amulet' ? `${METAL_WORD[p.metal][0].toUpperCase() + METAL_WORD[p.metal].slice(1)} on a ${p.chain === 'cord' || p.chain === 'leather' ? p.chain : METAL_WORD[p.chain] + ' chain'}${p.gem === 'none' ? '' : ', ' + p.gem + ' at the heart'}.`
    : `${METAL_WORD[p.metal][0].toUpperCase() + METAL_WORD[p.metal].slice(1)}, ${METAL_WORD[p.trim] || p.trim} at the edges.`;
  for (let tries = 0; tries < 300; tries++) { const t = `${mat} ${R() < 0.45 ? GIFT_LINE[gs[0]] : pickR(R, LORE)}`; if (t.length > 118 || texts.has(t)) continue; texts.add(t); piece.text = t[0].toUpperCase() + t.slice(1); break; }
  if (slot === 'scarf') piece.look = { dye: p.dye, alt: p.alt, pattern: p.pattern, texture: p.texture };
  return piece;
}
function build() {
  const out = {}, names = TAKEN, texts = new Set();
  for (const n of OLD_NAMES) names.add(n);
  for (const slot of KIT_SLOTS) {
    const S = SLOT[slot], R = rng(hashStr('kit:' + slot)), made = [];
    for (let i = 0; i < S.n + (S.more || 0); i++) {   // `more`: pieces added after the first were out in the world (their tiers run 13 up, and nothing made before them changes)
      const tier = i >= S.n ? Math.min(17, 13 + i - S.n) : Math.min(17, Math.floor((i * 18) / S.n)), id = slot + String(i + 1).padStart(2, '0');
      out[id] = forge(slot, S, R, i, tier, made, names, texts);
    }
  }
  // the second forging: each slot by itself (its own seed, and its own copy of the lines already written, so what one
  // slot is given never changes what another gets)
  const first = Object.values(out);
  for (const [slot, F] of Object.entries(FORGE2)) {
    const S0 = SLOT[slot], S = { ...S0, ...F, parts: { ...S0.parts, ...(F.parts || {}) }, nouns: { ...S0.nouns, ...(F.nouns || {}) } }, R = rng(hashStr('kit2:' + slot));
    const mine = first.filter((q) => q.slot === slot), made = mine.map((q) => q.parts), texts2 = new Set(texts), rung = ladder(mine, F.n);
    for (let i = 0; i < F.n; i++) {
      const tier = Math.min(17, Math.floor((i * 18) / F.n)), id = slot + String(mine.length + i + 1).padStart(2, '0'), piece = forge(slot, S, R, i, tier, made, names, texts2, (k) => rung.get(k) || null);
      if (F.fix) F.fix(piece, i);
      out[id] = piece;
    }
  }
  // a liveried piece says so: its first line (what its parts said it was made of) gives way to its set's colours
  const said = new Set(Object.values(out).map((q) => q.text));
  for (const piece of Object.values(out)) { if (!piece.set || !LIVERIED.includes(piece.slot) || !piece.text) continue;
    const rest = piece.text.slice(piece.text.indexOf('. ') + 2), t = liveryLines(piece.slot, piece.set).map((l) => `${l} ${rest}`).find((l) => l.length <= 118 && !said.has(l));
    if (t) { said.add(t); piece.text = t; } }
  return out;
}
export const KIT = build();
const by = (slot) => Object.fromEntries(Object.entries(KIT).filter(([, v]) => v.slot === slot));
export const HELMS = by('helm'), MORE_ARMOUR = by('armour'), SCARVES_NEW = by('scarf'), MORE_BOOTS = by('boots'), MORE_RINGS = by('ring'), AMULETS = by('amulet');
// what the scarves the road began with look like (they were cloaks once; their ids stay so the saves keep them)
export const OLD_SCARF_LOOKS = {
  roadcloak: { dye: 'purple', alt: 'purple', pattern: 'plain', texture: 'wool' }, mourning: { dye: 'ebony', alt: 'grey', pattern: 'fringe', texture: 'silk' },
  ravenmantle: { dye: 'ebony', alt: 'sea', pattern: 'chevrons', texture: 'feather' }, embercoat: { dye: 'ember', alt: 'blood', pattern: 'ombre', texture: 'wool' },
  vespercloak: { dye: 'wine', alt: 'silver', pattern: 'embroidery', texture: 'runes', cut: 'stole' }, pall: { dye: 'gold', alt: 'night', pattern: 'checks', texture: 'beaded', cut: 'stole' },
};
