// The four rooms that belong to no area: the city's gate, the road to the castle, its hall and Pell's reading room (src/encounters/index.js has the format).
// after: 'road' or 'hall': he stands there only once that place's lord, who waits in the open (src/bosses/road.js, hall.js), is dead.
const RISE = { sp: 'earth' };
export default {
  phobos_gate: { why: 'hold: the last of the road under the walls: two dead men out of the verge past the seized cart, a crow on it; over the bridge one of the watch keeps the passage',
    foes: [['crow', 25, 17], ['walker', 34, 21, RISE], ['walker', 41, 21, RISE], ['watchman', 96, 21]] },
  road: { why: 'cross: past the Sexton\'s ground, over the bridge where boards lie across the fallen span, two dead men at the far end, then the roofless chapel held by a sword with a bow over him',
    foes: [['gravehound', 27, 23, { after: 'road', sp: 'earth' }], ['gravehound', 39, 23, { after: 'road', sp: 'earth' }], ['vampbat', 74, 10], ['vampbat', 86, 12], ['walker', 91, 21, RISE], ['walker', 97, 21, RISE], ['squire', 112, 18], ['bonearcher', 123, 15]],
    grid: (r, K) => { K.air(75, 21, 77, 21); r.pits = [[72 * 16, 78 * 16]]; },
    gins: [{ k: 'slab', x: 72, y: 21, w: 6, skin: 'oak' }] },
  hall: { why: 'hold: the household: a mourner at the stair\'s head and a guard down the gallery, two more in the cloakroom under it before the relic; the floor is the lord\'s, and his men\'s when he is gone',
    foes: [['guard', 26, 27, { after: 'hall' }], ['mourner', 45, 27, { after: 'hall' }], ['guard', 50, 27, { after: 'hall' }], ['mourner', 76, 18], ['guard', 86, 18], ['guard', 85, 27], ['mourner', 93, 27]] },
  library: { why: 'rest: Master Aldric Pell and his books', calm: 1, foes: [] },
};
