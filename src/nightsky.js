// The skies of the Gallowswood, stretch by stretch (src/woods.js), and of the Gate of Phobos past it (src/phobos.js), which
// stands under the last of them, so the burning city and its smoke run on from the wood to the wall. Lists only.
// The night behind each stretch (src/world.js drawSky; pictures from tools/art/woods_sky.mjs), far to near. p: how fast a
// layer slides, y: its top above the foot of the view (defaults to the strip height). `moon` stands the moon: fx across the view, y down it. A room may
// take its own moon or its own list (wsky in the recipe), so the moon is never in the same place twice.
// the city's three smokes, live (src/plumes.js): from the fires behind its roofs, which stand at (x, y) of the far strip, s times
// the size of the first sight of it (tools/art/woods_vista.mjs phobos). They go up between its glow and its walls.
export const smokes = (x, y, s) => [[-128, 4, 128], [22, 5, 150], [160, 3.6, 112]].map(([dx, w, h]) => ({ x: x + dx * s, y: y - 26 * s, w: w * (0.35 + 0.65 * s), h: h * (0.6 + 0.4 * s), lean: 0.6 + 0.4 * s }));
const SKY = {
  1: [{ s: 'woods_moon', moon: 1, fx: 0.78, y: 70 }, { s: 'woods_drift', p: 0.03, y: 300, drift: -0.03 }, { s: 'woods_s1far', p: 0.06 }, { s: 'woods_mist1', p: 0.12, y: 176, drift: -0.05 }, { s: 'woods_s1mid', p: 0.18 }, { s: 'woods_s1near', p: 0.4 }],
  2: [{ s: 'woods_moon', moon: 1, fx: 0.5, y: 56 }, { s: 'woods_s2far', p: 0.06 }, { s: 'woods_mist2', p: 0.12, y: 158, drift: -0.05 }, { s: 'woods_s2mid', p: 0.18 }, { s: 'woods_mist2', p: 0.26, y: 132, dx: 420, drift: -0.08 }, { s: 'woods_s2near', p: 0.4 }],
  3: [{ s: 'woods_moonL', moon: 1, fx: 0.5, y: 100 }, { s: 'woods_s3far', p: 0.06 }, { s: 'woods_mist3', p: 0.12, y: 148, drift: -0.05 }, { s: 'woods_s3mid', p: 0.18 }, { s: 'woods_mist3', p: 0.26, y: 124, dx: 420, drift: -0.08 }, { s: 'woods_s3near', p: 0.4 }],
  4: [{ s: 'woods_moon', moon: 1, fx: 0.7, y: 96 }, { s: 'woods_driftV', p: 0.03, y: 330, drift: -0.09 }, { s: 'woods_s4far', p: 0.06 }, { s: 'woods_mist4', p: 0.12, y: 150, drift: -0.07 }, { s: 'woods_s4mid', p: 0.18 }, { s: 'woods_s4near', p: 0.4 }],
  5: [{ s: 'woods_moonV', moon: 1, fx: 0.6, y: 64 }, { s: 'woods_s5far', p: 0.06 }, { s: 'woods_mist5', p: 0.12, y: 160, drift: -0.05 }, { s: 'woods_s5mid', p: 0.18 }, { s: 'woods_mist5', p: 0.26, y: 138, dx: 420, drift: -0.06 }, { s: 'woods_s5near', p: 0.4 }, { s: 'woods_mist5', p: 0.46, y: 100, dx: 256, drift: -0.1 }],
  6: [{ s: 'woods_moonS', moon: 1, fx: 0.56, y: 45 }, { s: 'woods_driftE', p: 0.03, y: 320, drift: -0.05 }, { s: 'woods_s6glow', p: 0.06, y: 253 }, { s: 'smoke', p: 0.06, y: 270, w: 1280, plumes: smokes(1180, 146, 1) }, { s: 'woods_s6far', p: 0.06 }, { s: 'woods_mist6', p: 0.12, y: 156, drift: -0.05 }, { s: 'woods_s6mid', p: 0.18 }, { s: 'woods_s6near', p: 0.4 }],
};
// the night over each stretch, in its own colour (tools/art/woods_vista.mjs NIGHTS)
export const NIGHT = { 1: 'woods_nightA', 2: 'woods_nightB', 3: 'woods_nightA', 4: 'woods_nightC', 5: 'woods_nightE', 6: 'woods_nightD' };
export const sky = (st, o = {}) => { const L = SKY[st].filter((l) => !(o.drop || []).includes(l.s)).map((l) => (l.moon ? { ...l, ...(o.moon || {}) } : o.swap && o.swap[l.s] ? { ...l, ...(typeof o.swap[l.s] === 'string' ? { s: o.swap[l.s] } : o.swap[l.s]) } : l));
  for (const a of o.add || []) L.splice(L.findIndex((l) => l.s === a.after) + 1, 0, a); return L; };
// Phobos from within: the same burning night, the city hill behind hill and the roofs across the way (tools/art/phobos/
// skyline.mjs). o.moon where it stands; o.up how high over the streets the room is (a wall-walk: 160); o.near false: open
// ground, no roofs close by; o.graves: the Bone Yards' hill in their place; o.river: the river, from the Drowned Wharf;
// o.hill: the dyers' hill, from the Tanners' Steps; o.rise: the mages' towers, from the Mages' Rise; o.dukes: the great houses' hill, from Dukes' Row;
// o.crag: the Castle Approach's: Castle Velscour standing at o.keep across the view, its storm, the city below him and the black crag's shoulders
// The Vesper Road's: Castle Velscour close over him on its crag, its two horns against the storm, the moon off to one side of them
export const vesperSky = () => ({ night: NIGHT[6], up: 0, L: [{ s: 'woods_moonS', moon: 1, fx: 0.72, y: 46 }, { s: 'ph_banks', p: 0.03, y: 330, drift: -0.05 }, { bolt: 1, stand: 0.5 }, { s: 'ph_vesper', p: 0.1, y: 394, stand: 0.5 }, { s: 'ph_vveil', p: 0.12, y: 166, drift: -0.04 }, { s: 'ph_crag', p: 0.18, dx: -262, y: 170 }, { s: 'ph_vveil', p: 0.2, dx: 330, y: 74, drift: -0.05 }, { s: 'ph_vveil', p: 0.24, dx: 980, y: 46, drift: -0.07 }] });
export const phobosSky = (o = {}) => ({ night: NIGHT[6], up: o.up || 0, L: [{ s: 'woods_moonS', moon: 1, fx: 0.62, y: 58, ...(o.moon || {}) }, { s: 'ph_banks', p: 0.03, y: 300, drift: -0.05 },
  { s: 'smoke', p: 0.06, y: 268, w: 1280, plumes: [{ x: 244, y: 120, w: 7, h: 230, lean: 0.8, fray: 1 }, { x: 660, y: 140, w: 9, h: 270, lean: 1, fray: 1 }, { x: 1124, y: 126, w: 6, h: 200, lean: 0.7, fray: 1 }] }, ...(o.crag ? [{ bolt: 1, stand: o.keep ?? 0.24 }, { s: 'ph_velscour', p: 0.04, y: o.kh ?? 352, stand: o.keep ?? 0.24 }] : []), { s: 'ph_city', p: 0.06, y: o.city ?? (o.crag ? 218 : 300), ...(o.cdx ? { dx: o.cdx } : {}) }, o.crag ? { s: 'ph_veil', p: 0.12, y: 128, drift: -0.04 } : { s: 'woods_mist6', p: 0.12, y: 150, drift: -0.05 },
  ...(o.near === false ? [] : [{ s: o.graves ? 'ph_graves' : o.river ? 'ph_river' : o.hill ? 'ph_hill' : o.rise ? 'ph_rise' : o.dukes ? 'ph_dukes' : o.crag ? 'ph_crag' : 'ph_across', p: 0.18, y: o.roofs ?? (o.crag ? 196 : o.graves ? 212 : o.river ? 254 : o.hill ? 236 : o.rise ? 268 : o.dukes ? 262 : 206) }, ...(o.crag ? [] : [{ s: 'woods_mist6', p: 0.24, y: o.river ? 120 : 96, dx: 400, drift: -0.08 }])])] });
// The Hanging Gardens' (src/areas/gardens.js): the same city, from under it: its lamps a long way down, a bank of mist over them, and the other
// lawns of the garden hung out in the dark, each on its chains (tools/art/phobos/gardens_far.mjs). o.up how high over the room's foot; o.low: under it all
export const gardenSky = (o = {}) => ({ night: NIGHT[6], up: o.up || 0, L: [{ s: 'woods_moonS', moon: 1, fx: 0.62, y: 96, ...(o.moon || {}) }, { s: 'ph_banks', p: 0.03, y: 300, drift: -0.05 }, { s: 'ph_city', p: 0.05, y: o.low ? 150 : 176 }, { s: 'woods_mist6', p: 0.09, y: 96, drift: -0.05 },
  { s: 'hg_lawns', p: 0.14, y: o.low ? 610 : 530, dx: o.dx || 0 }, ...(o.low ? [] : [{ s: 'hg_near', p: 0.26, y: 640, dx: o.dx2 || 0 }]), { s: 'woods_mist6', p: 0.3, y: 58, dx: 400, drift: -0.08 }] });
// The Marble Cloister's (src/areas/cloister.js): a still blue night, the castle's towers standing over the house, and across the
// garth its own far range, the campanile over it, with the garden before it (tools/art/castle/garth_sky.mjs). o.fx, o.y the moon;
// o.up how high over the grass the room is; o.range, o.rdx how high that range stands and how far along; o.roofs: up on the leads, the castle's roofs below instead of the garden; o.moon another moon's picture (the narthex has a veiled one)
export const garthSky = (o = {}) => ({ night: 'woods_nightA', up: o.up || 0, L: [{ s: o.moon || 'woods_moon', moon: 1, fx: o.fx ?? 0.5, y: o.y ?? 66 }, { s: 'cg_drift', p: 0.03, y: 330, drift: -0.03 }, { s: 'cs_wards', p: 0.06, y: o.far ?? 330, dx: 300 }, { s: 'woods_mist1', p: 0.12, y: 168, drift: -0.05 },
  ...(o.roofs ? [{ s: 'cs_roofs', p: 0.18, y: 236 }] : [{ s: 'cg_range', p: 0.18, y: o.range ?? 300, dx: o.rdx || 0 }, { s: 'woods_mist1', p: 0.26, y: 112, dx: 420, drift: -0.08 }, { s: 'cg_garth', p: 0.4, y: o.near ?? 150 }])] });
// The Undercroft's (src/areas/undercroft.js): no sky. What is seen through its arches is more of it: the vaults going back, pier
// behind pier, a lantern left burning down one of them (tools/art/castle/cellar_deep.mjs). o.wet: the cistern's, in black water.
// the Long Library beyond a room: gallery over gallery of books, and nearer the ends of the cases, a green lamp on one here and there (tools/art/castle/stacks_far.mjs)
export const stacksDeep = (o = {}) => ({ night: 'uc_dark', up: o.up || 0, L: [{ s: 'st_far', p: 0.12, y: o.y ?? 660, dx: o.dx || 0 }, { s: 'st_near', p: 0.3, y: o.y ?? 660, dx: o.dx || 0 }] });
export const cellarDeep = (o = {}) => ({ night: 'uc_dark', up: o.up || 0, L: o.wet ? [{ s: 'uc_wetfar', p: 0.12, y: o.y ?? 340, dx: o.dx || 0 }, { s: 'uc_wetnear', p: 0.3, y: o.y ?? 340, dx: o.dx || 0 }] : [{ s: 'uc_deep', p: 0.12, y: o.y ?? 340, dx: o.dx || 0 }, { s: 'uc_piers', p: 0.3, y: o.y ?? 340, dx: o.dx || 0 }] });
// the gaol beyond the arches of the Oubliette: tier over tier of cells, the near piers with a cage hung between them (tools/art/castle/gaol_deep.mjs)
export const gaolDeep = (o = {}) => ({ night: 'uc_dark', up: o.up || 0, L: [{ s: 'ga_tiers', p: 0.12, y: o.y ?? 340, dx: o.dx || 0 }, { s: 'ga_piers', p: 0.3, y: o.y ?? 340, dx: o.dx || 0 }] });
// the works beyond the Alchemist's Laboratory's arches (tools/art/castle/lab_far.mjs): far off, range over range of furnaces under their
// flues; nearer, great stills on their hearths, vats, and the pipes that join them
export const labDeep = (o = {}) => ({ night: 'uc_dark', up: o.up || 0, L: [{ s: 'lb_far', p: 0.12, y: o.y ?? 660, dx: o.dx || 0 }, { s: 'lb_near', p: 0.3, y: o.y ?? 660, dx: o.dx || 0 }] });
// the water works beyond the Drowned Aqueduct's arches (tools/art/castle/aqueduct_far.mjs): far off, arcade over arcade with water let
// down between them; nearer, the feet of the arches in it
export const waterDeep = (o = {}) => ({ night: 'uc_dark', up: o.up || 0, also: o.also, L: [{ s: 'aq_far', p: 0.12, y: o.y ?? 660, dx: o.dx || 0 }, { s: 'aq_near', p: 0.3, y: o.y ?? 660, dx: o.dx || 0 }] });
// and what the High Arcade stands over: the gorge under the moon, the aqueduct itself going away across it on its three tiers, the falls
export const gorgeSky = (o = {}) => ({ night: 'woods_nightA', up: o.up || 0, L: [{ s: 'woods_moon', moon: 1, fx: 0.66, y: 84 }, { s: 'cg_drift', p: 0.03, y: 300, drift: -0.03 }, { s: 'aq_peaks', p: 0.05, y: 318 }, { s: 'woods_mist1', p: 0.1, y: 210, drift: -0.05 }, { s: 'aq_gorge', p: 0.14, y: 372 }] });
// The Ossuary's (src/areas/ossuary.js): the galleries going on behind the one he is in, tier on tier of the shut and the broken; and under
// them (o.deep) the monks' vaults, rib behind rib of bone, with somebody's lamps still lit
export const gravesDeep = (o = {}) => ({ night: 'uc_dark', up: o.up || 0, also: o.also, L: o.deep ? [{ s: 'os_vaultfar', p: 0.12, y: o.y ?? 660, dx: o.dx || 0 }, { s: 'os_vaultnear', p: 0.3, y: o.y ?? 660, dx: o.dx || 0 }] : [{ s: 'os_rowsfar', p: 0.12, y: o.y ?? 660, dx: o.dx || 0 }, { s: 'os_rowsnear', p: 0.3, y: o.y ?? 660, dx: o.dx || 0 }] });
// The Royal Chapel's (src/areas/chapel.js): the rest of the great church beyond its arcades, the lit glass of the east end far
// down it, and under the floor (o.low) the crypt's vaults with their candles
export const choirDeep = (o = {}) => ({ night: 'uc_dark', up: o.up || 0, L: o.low ? [{ s: 'ch_cryptfar', p: 0.12, y: o.y ?? 340, dx: o.dx || 0 }, { s: 'ch_cryptnear', p: 0.3, y: o.y ?? 340, dx: o.dx || 0 }] : [{ s: 'ch_choir', p: 0.1, y: o.y ?? 360, dx: o.dx || 0 }, { s: 'ch_aisle', p: 0.28, y: (o.y ?? 360) + 130, dx: o.dx || 0 }] });
