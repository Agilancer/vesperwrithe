// The thirty spells: pure data. gear.js re-exports SPELLS; how each one looks and acts is in spellfx.js, its art in
// tools/art/packs/spells.mjs (one lazy atlas per spell, `spell_<id>`, and the book's icons in the `spellbook` atlas).
//
// el    fire ice storm holy dark blood wind earth: met by a foe's weak / resist / immune (src/foes.js)
// kind  how the book names it (bolt orb lance wave rain pillar nova ward mend haste); the effect is the spell's own
// mp    mana; pow its power before intellect and level (spellPower in magic.js); every number below is per blow
// slow / hold   ticks a foe it strikes is slowed / held fast;  push  knock-back;  leech  life back per blow that lands
// time  ticks a ward or a wind lasts;  def  (ward) defence while it lasts;  thorns  (ward) what a striker takes back
//
// Measured with tools/spell_dps.mjs (damage a cast, a second and a point of mana, on one and on a crowd); the fire spells,
// Vesper Light, Stormcall and the two rings were raised on 21 December 2026 to stand where their element says.
// The ids are what a save holds (save.spells, save.eq.spell): never rename one.
export const SPELLS = {
  // ---- fire: the most harm for the mana, and it lingers on the floor
  ember: { name: 'Ember', el: 'fire', kind: 'bolt', mp: 4, pow: 16, text: 'A coal from the palm, thrown hard. It bursts on what it meets.' },
  cinderrain: { name: 'Cinderfall', el: 'fire', kind: 'rain', mp: 18, pow: 36, heavy: true, text: 'The sky opens ahead of him. A burning stone the size of a cart comes down slantwise, its cinders with it.' },
  pyre: { name: 'Pyre', el: 'fire', kind: 'pillar', mp: 15, pow: 36, heavy: true, text: 'A sigil is written under the nearest of them. Then fire stands up out of it.' },
  coalring: { name: 'Ring of Coals', el: 'fire', kind: 'nova', mp: 16, pow: 30, push: 3, text: 'Coals wheel about him, then burst. Fire runs off along the floor both ways.' },
  // ---- ice: less harm, but what it touches slows or stands frozen
  frostshard: { name: 'Frost Shard', el: 'ice', kind: 'bolt', mp: 4, pow: 5, slow: 90, text: 'Three splinters of ice, fanned. Each one slows.' },
  rimelance: { name: 'Rime Lance', el: 'ice', kind: 'lance', mp: 10, pow: 15, slow: 60, text: 'A spear of frost grows out of his hand, length by length, and goes through all of them.' },
  hailfall: { name: 'Hailfall', el: 'ice', kind: 'rain', mp: 12, pow: 6, slow: 50, text: 'A cold cloud gathers ahead of him and empties itself.' },
  wintersbreath: { name: "Winter's Breath", el: 'ice', kind: 'wave', mp: 13, pow: 9, hold: 110, text: 'A white gale from the open hand. What it holds long enough freezes where it stands.' },
  // ---- storm: fast, and it leaps from one to the next
  spark: { name: 'Spark', el: 'storm', kind: 'bolt', mp: 3, pow: 6, text: 'Quick and cheap. It jumps to a second one if it can.' },
  bellchain: { name: 'Chain of Bells', el: 'storm', kind: 'lance', mp: 12, pow: 13, text: 'Lightning that rings from one to the next and forks as it goes, six deep.' },
  stormcall: { name: 'Stormcall', el: 'storm', kind: 'pillar', mp: 17, pow: 38, hold: 40, heavy: true, text: 'Clouds close over the room. The sky answers, once, on the nearest of them.' },
  thunderring: { name: 'Thunder Ring', el: 'storm', kind: 'nova', mp: 15, pow: 21, push: 5, hold: 30, text: 'He takes the storm into himself and lets it go all at once.' },
  // ---- holy: light that finds them, the bell of the evening office, and mending
  vesperlight: { name: 'Vesper Light', el: 'holy', kind: 'orb', mp: 6, pow: 20, text: 'A slow light that finds the dead, and finds them again.' },
  sanctus: { name: 'Sanctus', el: 'holy', kind: 'nova', mp: 22, pow: 22, heavy: true, text: 'The evening bell, struck once. Holy fire comes down on every one of them in sight.' },
  benediction: { name: 'Benediction', el: 'holy', kind: 'mend', mp: 12, pow: 26, text: 'Light comes down on him alone and closes his wounds. For a breath nothing can touch him.' },
  haloward: { name: 'Halo Ward', el: 'holy', kind: 'ward', mp: 10, pow: 6, def: 5, time: 600, text: 'Three rings of light turn about him. They turn blows aside and cut what comes close.' },
  // ---- dark: it takes hold, pulls and drinks the light
  shadebolt: { name: 'Shade Bolt', el: 'dark', kind: 'bolt', mp: 5, pow: 11, text: 'A cold dart of night. Where it breaks it drags those near it together.' },
  nighttide: { name: 'Night Warden', el: 'dark', kind: 'wave', mp: 18, pow: 25, heavy: true, text: 'A giant of night stands up out of the floor behind him, lifts its blade, and brings it down across the whole room.' },
  gravehands: { name: 'Grave Hands', el: 'dark', kind: 'pillar', mp: 13, pow: 10, hold: 100, text: 'A pool of night opens under them, and hands come up out of it to hold them fast.' },
  umbralorb: { name: 'Umbral Orb', el: 'dark', kind: 'orb', mp: 16, pow: 7, text: 'It drifts and drinks the light. What is near it is pulled in, and then it falls in on itself.' },
  // ---- blood: what it draws, he keeps
  bloodneedle: { name: 'Blood Needle', el: 'blood', kind: 'lance', mp: 6, pow: 5, leech: 1, text: 'Five needles of his own blood, one after another. What they draw, he keeps.' },
  crimsonrain: { name: 'Crimson Rain', el: 'blood', kind: 'rain', mp: 13, pow: 6, leech: 1, text: 'A red cloud, and needles out of it like rain.' },
  leech: { name: 'Leech', el: 'blood', kind: 'orb', mp: 9, pow: 4, text: 'It fastens on the nearest and drinks. It comes back to him fat.' },
  sanguineward: { name: 'Sanguine Ward', el: 'blood', kind: 'ward', mp: 12, pow: 4, def: 4, time: 600, thorns: 8, text: 'Thorns of blood turn about him. Whoever strikes him is run through.' },
  // ---- wind: it carries them off and cuts through the lot
  gust: { name: 'Gust', el: 'wind', kind: 'wave', mp: 7, pow: 5, push: 2, text: 'A whirl of wind runs along the floor and carries them off with it.' },
  razorwind: { name: 'Razor Wind', el: 'wind', kind: 'lance', mp: 14, pow: 8, text: 'A storm of thin crescents of air, wave on wave, high and low. Each one goes through all of them.' },
  tailwind: { name: 'Tailwind', el: 'wind', kind: 'haste', mp: 10, pow: 0.5, time: 600, text: 'He runs with the wind behind him, and the wind keeps up.' },
  // ---- earth: slow, heavy, and it breaks them apart
  stonefist: { name: 'Stone Fist', el: 'earth', kind: 'bolt', mp: 7, pow: 17, heavy: true, text: 'A block torn up and flung. It breaks on them, and the pieces fly.' },
  tremor: { name: 'Tremor', el: 'earth', kind: 'wave', mp: 12, pow: 14, heavy: true, text: 'The flags heave in a line, and spikes of stone come up through them.' },
  bulwark: { name: 'Bulwark', el: 'earth', kind: 'ward', mp: 10, pow: 10, def: 10, time: 480, text: 'Slabs of the floor stand up about him. Each blow he takes breaks one, and the stone takes the worst of it.' },
};
export const SPELL_IDS = Object.keys(SPELLS);
