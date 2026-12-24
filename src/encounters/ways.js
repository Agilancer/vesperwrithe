// The four rooms that belong to no area: the city's gate, the road to the castle, its hall and Pell's reading room (src/encounters/index.js has the format).
// after: 'road' or 'hall': he stands there only once that place's lord, who waits in the open (src/bosses/road.js, hall.js), is dead.
const RISE = { sp: 'earth' };
export default {
  phobos_gate: { why: 'hold: the last of the road under the walls: a crow on the seized cart, left where its wheels stuck; then Caldris\'s ground, whole and empty while he kneels on it; when he is gone a dead man out of the graves by the way, and a knife who has been through what was in them; over the bridge one of the watch keeps the passage',
    foes: [['crow', 25, 17], ['walker', 38, 21, { ...RISE, after: 'caldris' }], ['hedgeknife', 44, 21, { after: 'caldris' }], ['watchman', 96, 21]] },
  road: { why: 'cross: past the Sexton\'s ground, then the causeway, broken in three places: a dip down to the rock, the fallen span with one length of rotten boards left on its middle pier, and a gap clean through with a pike standing on the island before it; then the roofless chapel held by a sword with a bow over him',
    foes: [['gravehound', 27, 23, { after: 'road', sp: 'earth' }], ['gravehound', 39, 23, { after: 'road', sp: 'earth' }], ['vampbat', 75, 10], ['vampbat', 87, 12], ['bonespear', 88, 21], ['squire', 112, 18], ['bonearcher', 123, 15]],
    grid: (r, K) => { K.air(52, 21, 54, 22).air(70, 21, 79, 21).air(93, 21, 96, 25); r.pits = [[70 * 16, 80 * 16], [93 * 16, 97 * 16]]; for (const e of r.ents) if (e.type === 'candle') { const x = Math.floor(e.x / 16); if (x === 52) e.x -= 64; if (x === 80) e.x += 48; if (x === 94) e.x -= 64; } },
    gins: [{ k: 'slab', x: 73, y: 21, w: 4, skin: 'oak' }] },   // (four wide on the pier's middle: a full leap from either lip comes down on it)
  hall: { why: 'hold: the household: a mourner at the stair\'s head and a guard down the gallery, two more in the cloakroom under it before the relic; the floor is the lord\'s, and his men\'s when he is gone',
    foes: [['guard', 26, 27, { after: 'hall' }], ['mourner', 45, 27, { after: 'hall' }], ['guard', 50, 27, { after: 'hall' }], ['mourner', 76, 18], ['guard', 86, 18], ['guard', 85, 27], ['mourner', 93, 27]] },
  library: { why: 'rest: Master Aldric Pell and his books', calm: 1, foes: [] },
};
