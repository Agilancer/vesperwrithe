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
// [group, key] in tools/art/palette.mjs; the game reads them from assets/art.json (palette), the bake from the module
export const DYES = {
  purple: ['HERO', 'scarf'], wine: ['ARMS', 'plum'], blood: ['ARMS', 'crimson'], ember: ['ARMS', 'ember'], rust: ['ZOMBIE', 'rust'], ochre: ['ARMS', 'ochre'],
  moss: ['ARMS', 'jade'], sea: ['ARMS', 'teal'], night: ['ARMS', 'obsidian'], ash: ['ARMS', 'ash'], linen: ['ARMS', 'linen'], ivory: ['ARMS', 'ivory'],
  grey: ['ARMS', 'ray'], silver: ['ARMS', 'silver'], copper: ['ARMS', 'copper'], shroud: ['ZOMBIE', 'shroud'], rag: ['ZOMBIE', 'rag'], gold: ['HERO', 'gold'],
  coat: ['HERO', 'coat'], leather: ['HERO', 'leather'], horn: ['ARMS', 'horn'], ebony: ['ARMS', 'ebony'],
};
export const PATTERNS = ['plain', 'stripes', 'chevrons', 'checks', 'fringe', 'dotted', 'knotted', 'embroidery', 'ombre'];
export const TEXTURES = ['wool', 'silk', 'frayed', 'beaded', 'runes'];
const DYE_WORD = { purple: 'purple', wine: 'wine-dark', blood: 'blood-red', ember: 'ember-orange', rust: 'rust', ochre: 'ochre', moss: 'moss-green', sea: 'sea-green', night: 'midnight', ash: 'ash-brown', linen: 'undyed',
  ivory: 'bone-white', grey: 'grey', silver: 'silver-grey', copper: 'copper', shroud: 'shroud-lilac', rag: 'mud-brown', gold: 'gold', coat: 'deep teal', leather: 'oxblood', horn: 'umber', ebony: 'black' };
const PAT_WORD = { plain: '', stripes: 'striped', chevrons: 'chevroned', checks: 'checked', fringe: 'fringed', dotted: 'dot-edged', knotted: 'knot-edged', embroidery: 'embroidered', ombre: 'shaded' };
const TEX_WORD = { wool: 'wool', silk: 'silk', frayed: 'frayed wool', beaded: 'beaded linen', runes: 'rune-stitched silk' };

// ---------------------------------------------------------------- the slots
const SLOT = {
  helm: { n: 60, label: 'HELM', nouns: { kettle: ['Kettle Hat'], barbute: ['Barbute'], sallet: ['Sallet'], bascinet: ['Bascinet'], great: ['Great Helm'], coif: ['Coif', 'Mail Coif'], hood: ['Hood', 'Cowl'], crown: ['Crown'], circlet: ['Circlet'], morion: ['Morion'], skull: ['Skullcap'], spangen: ['Spangenhelm'] },
    parts: { shape: ['kettle', 'barbute', 'sallet', 'bascinet', 'great', 'coif', 'hood', 'crown', 'circlet', 'morion', 'skull', 'spangen'], detail: ['plain', 'slit', 'cross', 'nasal', 'horns', 'wings', 'crest', 'rivets'], plume: ['none', 'none', 'red', 'white', 'black', 'gold'], metal: ['steel', 'iron', 'bronze', 'silver', 'gold', 'rust', 'obsidian', 'verdigris', 'blued', 'copper'], trim: ['gold', 'brass', 'iron', 'silver', 'copper', 'ebony'] },
    stat: 'def', gifts: ['int', 'con', 'firm', 'lck', 'xp', 'regen', 'crit', 'thorns', 'mend'] },
  armour: { n: 60, label: 'ARMOUR', nouns: { jack: ['Jack', 'Gambeson'], mail: ['Mail', 'Hauberk'], brig: ['Brigandine'], cuirass: ['Cuirass', 'Breastplate'], scale: ['Scale Coat'], lamellar: ['Lamellar'], robe: ['Robe', 'Habit'], coat: ['Coat of Plates'], harness: ['Harness'], tabard: ['Tabard'] },
    parts: { shape: ['jack', 'mail', 'brig', 'cuirass', 'scale', 'lamellar', 'robe', 'coat', 'harness', 'tabard'], detail: ['plain', 'belt', 'cross', 'studs', 'sash', 'pauldrons', 'fauld'], metal: ['steel', 'iron', 'bronze', 'silver', 'gold', 'rust', 'obsidian', 'verdigris', 'blued', 'copper', 'linen', 'leather', 'plum', 'teal'], trim: ['gold', 'brass', 'iron', 'silver', 'copper', 'ebony', 'crimson'] },
    stat: 'def', gifts: ['str', 'con', 'thorns', 'firm', 'mend', 'int', 'regen', 'atk', 'lck'] },
  scarf: { n: 70, label: 'SCARF', nouns: { wool: ['Scarf', 'Muffler', 'Comforter'], silk: ['Scarf', 'Sash', 'Stole'], frayed: ['Scarf', 'Rag', 'Wrap'], beaded: ['Scarf', 'Stole'], runes: ['Stole', 'Scarf', 'Sash'] },
    parts: { dye: Object.keys(DYES).filter((d) => d !== 'purple'), alt: Object.keys(DYES), pattern: PATTERNS, texture: TEXTURES },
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
const SET_IDS = Object.keys(SETS), SET_WORD = { sexton: 'Sexton', vigil: 'Vigil', rookery: 'Rookery', founder: 'Founder', pilgrim: 'Pilgrim', widow: 'Widow', ossuary: 'Ossuary', starless: 'Starless' };
const METAL_WORD = { steel: 'steel', iron: 'black iron', bronze: 'bronze', silver: 'silver', gold: 'gilt', rust: 'rusted iron', obsidian: 'black glass', verdigris: 'green bronze', blued: 'blued steel', copper: 'copper', linen: 'quilted linen', leather: 'boiled leather', plum: 'plum velvet', teal: 'sea-green cloth', black: 'black leather', ash: 'pale suede', horn: 'horn', ivory: 'ivory' };
const GIFT_LINE = { int: 'The mind clears under it.', con: 'He feels harder to kill.', firm: 'He is hard to shift.', lck: 'Fortune keeps it company.', xp: 'He learns faster in it.', regen: 'Mana gathers in it.', crit: 'His blows find the gaps.', thorns: 'It bites back.',
  mend: 'Small wounds close under it.', str: 'His arm feels stronger.', atk: 'His blows land harder.', jump: 'He leaps a little higher.', speed: 'He runs a little faster.', gold: 'Coins find their way to it.', leech: 'Every death feeds the wearer.', def: 'It turns a blow.', quick: 'His swings come quicker.' };

function build() {
  const out = {}, names = TAKEN, texts = new Set();
  for (const n of OLD_NAMES) names.add(n);
  for (const slot of KIT_SLOTS) {
    const S = SLOT[slot], R = rng(hashStr('kit:' + slot)), made = [];
    for (let i = 0; i < S.n + (S.more || 0); i++) {   // `more`: pieces added after the first were out in the world (their tiers run 13 up, and nothing made before them changes)
      const tier = i >= S.n ? Math.min(17, 13 + i - S.n) : Math.min(17, Math.floor((i * 18) / S.n)), id = slot + String(i + 1).padStart(2, '0');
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
      if (i % 7 === 3) piece.set = SET_IDS[(i + KIT_SLOTS.indexOf(slot)) % SET_IDS.length];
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
      out[id] = piece;
    }
  }
  return out;
}
export const KIT = build();
const by = (slot) => Object.fromEntries(Object.entries(KIT).filter(([, v]) => v.slot === slot));
export const HELMS = by('helm'), MORE_ARMOUR = by('armour'), SCARVES_NEW = by('scarf'), MORE_BOOTS = by('boots'), MORE_RINGS = by('ring'), AMULETS = by('amulet');
// what the scarves the road began with look like (they were cloaks once; their ids stay so the saves keep them)
export const OLD_SCARF_LOOKS = {
  roadcloak: { dye: 'purple', alt: 'purple', pattern: 'plain', texture: 'wool' }, mourning: { dye: 'night', alt: 'ebony', pattern: 'fringe', texture: 'silk' },
  ravenmantle: { dye: 'ebony', alt: 'sea', pattern: 'chevrons', texture: 'frayed' }, embercoat: { dye: 'ember', alt: 'blood', pattern: 'ombre', texture: 'wool' },
  vespercloak: { dye: 'wine', alt: 'silver', pattern: 'embroidery', texture: 'runes' }, pall: { dye: 'gold', alt: 'night', pattern: 'checks', texture: 'beaded' },
};
