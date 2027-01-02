// Bellmourn, the market town on the Long Road where the journey starts, a long way west of the castle. Night, lamplight,
// the cathedral's bell. Hand-made rooms, painted by tools/art/bellmourn.mjs; nothing hostile lives inside its walls.
//
// West to east, on the map's row 1 (the cathedral's tower climbs into row 0):
//   bellmourn_lodge      the Tolling Bell's great chamber, where Lord Straker wakes: his bed on the gallery, the stair
//                        down to his study (the hearth, his books, his desk) and the door to the street
//   bellmourn_market     the market street: the town's way ring, and seven stalls (Garrick, Stevie, Lily, Wren, Zafir,
//                        Jamie, Fortunato), each trader walking the cobbles before his own
//   bellmourn_smithy     Homunculus's yard before his house: forge, anvil, trough, rack; Dusty sweeping
//   bellmourn_cathedral  the cathedral's west front and its scaffolded tower, the bell up top; Silas Crane
//   bellmourn_inn        the Tolling Bell (Bram at the door), Malakor's cart, the plaza of the bell, then the east gate: a passage under the gatehouse he walks through
//   bellmourn_gate       outside the walls: the Long Road east, on into the woods (woods_0)
import { Room, ROOMS, TILE } from './rooms.js';
import { addPlace, occ, K, FL } from './castle.js';
import { bookRoom } from './encounters/index.js';

export const PLACE = addPlace({ id: 'bellmourn', name: 'Bellmourn', land: 'Bellmourn', order: 1, lv: 0 });
const X0 = -76;   // the town's west edge on the map
const town = (id, name, w, h, mx, my, mw, mh, o = {}) => {
  const r = new Room(id, name, w, h, { area: 'bellmourn', land: 'Bellmourn', lv: 0, theme: 'bellmourn', music: 'town', mapX: X0 + mx, mapY: my, mapW: mw, mapH: mh, town: true, ...o });
  r.solid(0, h - 2, w - 1, h - 1);   // the street
  ROOMS[id] = r; for (let j = 0; j < mh; j++) for (let i = 0; i < mw; i++) occ.set(K(r.mapX + i, my + j), id);
  return r;
};
// The night over the town, far to near (src/world.js drawSky): the wood's own night, moon and clouds, then Bellmourn's hill of
// roofs with the minster over them, a lying mist, the backs of the nearer houses (tools/art/town_sky.mjs). `at` stands one
// picture in one place of the town instead of laying it end to end. Outside the walls it is the wood's first stretch already.
const NIGHT = [{ s: 'woods_moon', moon: 1, fx: 0.8, y: 66 }, { s: 'woods_drift', p: 0.03, y: 232, drift: -0.03 }], MINSTER = { s: 'bm_minster', p: 0.14, y: 322, at: 90.41 };
const HILL = [{ s: 'bm_hill', p: 0.14, y: 226, dx: -151.99 }, { s: 'woods_mist1', p: 0.2, y: 150, drift: -0.05 }, { s: 'bm_roofs', p: 0.32, y: 150 }];
const skyOf = (r) => { r.wsky = { night: 'woods_nightA', L: r.id === 'bellmourn_gate' ? [...NIGHT, { s: 'woods_s1far', p: 0.06 }, { s: 'woods_mist1', p: 0.12, y: 176, drift: -0.05 }, { s: 'woods_s1mid', p: 0.18 }, { s: 'woods_s1near', p: 0.4 }] : r.id === 'bellmourn_cathedral' ? [...NIGHT, ...HILL] : [...NIGHT, MINSTER, ...HILL] }; };
// The one morning there is (the epilogue): the same places by a rising sun, in the form of `wsky`, far to near. Nothing asks for these
// pictures in play; they come in as any sky's do once a room is given one of these lists (src/world.js drawSky, needSky). The
// rooms' own pictures by the same light are 'bellmourn_market_dawn' and 'bellmourn_gate_dawn' of assets/whole.json (tools/art/town_dawn.mjs).
export const DAWN_SKY = {
  market: { night: 'dawn_night', L: [{ s: 'dawn_clouds', p: 0.03, y: 372, drift: 0.04 }, { s: 'dawn_minster', p: 0.14, y: 322, at: 90.41 }, { s: 'dawn_hill', p: 0.14, y: 226, dx: -151.99 }, { s: 'dawn_mist', p: 0.2, y: 146, drift: -0.05 }, { s: 'dawn_roofs', p: 0.32, y: 150 }] },
  gate: { night: 'dawn_night', L: [{ s: 'dawn_clouds', p: 0.03, y: 356, dx: 330, drift: 0.04 }, { s: 'dawn_s1far', p: 0.06, dx: -122 }, { s: 'dawn_mist', p: 0.12, y: 158, drift: -0.05 }, { s: 'dawn_s1mid', p: 0.18, dx: 74 }, { s: 'dawn_mist', p: 0.26, y: 104, dx: 500, drift: -0.09 }] },
};
// The long staging crosses the porch. At the rose, follow the eastern
// ladders or take the shorter, steeper climb past the masons' windlass.
export const CATHEDRAL_STAGES = [
  [4, 9, 45], [11, 15, 42], [6, 11, 39], [11, 16, 36], [8, 31, 33],
  [24, 29, 30], [26, 30, 27], [20, 25, 24],
  [9, 14, 29], [6, 10, 25], [12, 19, 21],
  [20, 25, 18], [13, 27, 14],
];

const F = FL;   // the floor row of a one-cell room

// Homunculus's yard, in px from the room's west edge: where he stands at each station, and where the things are.
// Facing: at the forge he faces left (west), everywhere else right. Shared by the painter and src/folk.js.
export const SMITHY = {
  forge: 26 * TILE, anvil: 26 * TILE + 36, trough: 26 * TILE + 88, rack: 26 * TILE + 138,
  // x from the room's west edge, y up from the floor (negative)
  coals: [26 * TILE - 20, -27], bellows: [26 * TILE - 66, -18], lever: [26 * TILE - 88, -70],
  anvilTop: [26 * TILE + 58, -28], water: [26 * TILE + 110, -14], hooks: [26 * TILE + 158, -40],
};

// The longcase clock in the room where he wakes, in px from the room's corner: its pendulum's pivot (x, y, just under
// the head of the glazed door), the rod's length to the middle of the bob, the bob's throw either side, and the beat
// (ticks for one swing there and back: a seconds pendulum). Shared by the painter, which leaves the glass clear
// (tools/art/bm_chamber.mjs longcase), and by the game, which swings it (src/hearths.js).
export const LODGE_CLOCK = { x: 300, y: 311, len: 28, throw: 3, beat: 120 };

// The Pilgrims' Court in the market, in tiles: its first and last, and where the way ring and the Weeping Sun stand in it. Shared by the painter.
export const COURT = { x0: 43, x1: 68, ring: 48, font: 60 };

// ---------------------------------------------------------------- where he wakes
{
  const r = town('bellmourn_lodge', 'The Tolling Bell', 40, 25, 0, 1, 1, 1, { start: [8 * TILE + 8, 12 * TILE], inside: true });
  r.solid(0, 0, 39, 1);                         // the ceiling
  r.solid(0, 2, 0, F - 1);                      // the west wall
  r.solid(39, 2, 39, 17);                       // the east wall over the door
  r.plat(1, 16, 12);                            // the gallery's boards: his bed is up here
  r.down(17, 12, 11);                           // the stair down to his study
  r.treads = 0;                                 // painted as 8 px treads (tools/art/bellmourn.mjs)
  r.ent('candle', 2, 12); r.ent('candle', 13.5, F); r.ent('candle', 19.5, F); r.ent('candle', 29, F);   // by the bed's head, by the wing chair, by the clock, by the desk
  r.ent('sign', 12, 12, { lesson: 'The road east', text: 'Head right and down the stairs to market. Press UP to read or close red books.' });
  r.door(39, 18, 1, 5, 'bellmourn_market', 1, F, { leaf: { hinge: 40 * TILE - 30, top: 18 * TILE + 2 } });
}
// ---------------------------------------------------------------- the market street
{
  const r = town('bellmourn_market', 'Bellmourn Market', 145, 25, 1, 1, 3, 1, { start: [3 * TILE, F * TILE] });
  r.door(0, 18, 1, 5, 'bellmourn_lodge', 38, F, { leaf: { hinge: 30, top: 18 * TILE + 2 } });   // into the street: it lies on the house wall, not on the sky
  r.door(144, 16, 1, 7, 'bellmourn_smithy', 1, F);
  r.solid(0, 0, 0, 17);                         // the lodge's end wall over its door
  r.solid(35, 21, 37, 22); r.plat(38, 40, 21);  // a stack of crates and the cart's bed beside it
  r.plat(33, 38, 17);                           // the cloth merchant's balcony over them
  r.solid(95, 21, 96, 22);                      // the tun before the guildhall's arcade
  r.plat(92, 103, 17);                          // the gallery of the old guildhall
  for (const [who, x] of [['garrick', 13], ['stevie', 29], ['lily', 71], ['wren', 87], ['zafir', 106], ['jamie', 122], ['fortunato', 136]]) r.ent('folk', x, F, { who });
  r.ent('sign', 5, F, { lesson: 'Bellmourn Market', text: 'Press UP beside a merchant to trade. Spend gold on supplies. Your blades stay sheathed in town.' });
  r.ent('sign', 42, F, { lesson: 'Wayrings', text: 'Step on this ring to wake it. Wake another in the woods. Press UP on either to travel.' });
  // Leave room for the 30px reading range and the Sun's 62px save range.
  r.ent('sign', 54, F, { lesson: 'Weeping Sun', text: 'Press UP at the Weeping Sun to heal and save. Death returns you to your last save.' });
  // the Pilgrims' Court, a chapel with no roof that the market grew up round (tools/art/town_court.mjs): the town's way ring, awake from
  // his first morning (newSave, src/state.js), and beside it the first Weeping Sun
  r.ent('warp', COURT.ring, F); r.ent('save', COURT.font, F);
}
// ---------------------------------------------------------------- the smithy
{
  const r = town('bellmourn_smithy', 'The Smithy', 80, 25, 4, 1, 2, 1, { start: [3 * TILE, F * TILE] });
  r.door(0, 16, 1, 7, 'bellmourn_market', 143, F);
  r.door(79, 16, 1, 7, 'bellmourn_cathedral', 1, 48);
  r.ent('folk', 26, F, { who: 'homunculus', smith: true });
  r.ent('folk', 50, F, { who: 'dusty' });
  r.solid(64, 21, 66, 22); r.plat(62, 63, 21);  // the coal bunker and the stacked logs beside it
  r.plat(60, 70, 17);                           // the roof of the fuel store over them
}
// ---------------------------------------------------------------- the cathedral
{
  const r = town('bellmourn_cathedral', 'The Cathedral of Bellmourn', 40, 50, 6, 0, 1, 2, { start: [3 * TILE, 48 * TILE] });
  r.door(0, 41, 1, 7, 'bellmourn_smithy', 78, F);
  r.door(39, 41, 1, 7, 'bellmourn_inn', 1, F);
  // the scaffold up the tower: boards he climbs to the belfry, where the bell hangs that tolls itself at midnight
  // (the long stage on row 33 bridges the portal, so no pole stands in front of the doors)
  for (const [x0, x1, y] of CATHEDRAL_STAGES) r.plat(x0, x1, y);
  r.ent('folk', 31, 48, { who: 'silas' });
  r.ent('chest', 24, 14, { item: 'dagger' });
}
// ---------------------------------------------------------------- the inn, the plaza of the bell, the east gate
{
  const r = town('bellmourn_inn', 'The East Gate', 80, 25, 7, 1, 2, 1, { start: [3 * TILE, F * TILE] });
  r.door(0, 16, 1, 7, 'bellmourn_cathedral', 38, 48);
  r.ent('folk', 12, F, { who: 'bram' });
  r.ent('folk', 27, F, { who: 'malakor' });
  r.ent('folk', 60, F, { who: 'jory' });
  r.solid(19, 21, 20, 22); r.plat(19, 25, 17);  // hay bales by the stable, and the stable's roof over them
  r.solid(66, 0, 79, 15);                       // the gatehouse over the passage
  r.door(79, 16, 1, 7, 'bellmourn_gate', 1, F, { leaf: { hinge: 80 * TILE - 30, top: 16 * TILE + 2, kind: 'gate' } });
}
// ---------------------------------------------------------------- outside the walls
{
  const r = town('bellmourn_gate', 'The Long Road', 40, 25, 9, 1, 1, 1, { start: [3 * TILE, F * TILE] });
  r.solid(0, 0, 5, 15);                         // the gatehouse's outer arch
  r.door(0, 16, 1, 7, 'bellmourn_inn', 78, F, { leaf: { hinge: 30, top: 16 * TILE + 2 } });   // the same door the Long Road sees from its other side
  r.door(39, 16, 1, 7, 'woods_0', 1, F);        // on into the woods (another land; until it is built the way is not open)
  r.ent('sign', 16, F, { lesson: 'The long road', text: 'Open the map with {menu}. Earn gold corners for optional feats. Every ten raise life and mana.' });
}

bookRoom(ROOMS.bellmourn_gate);   // his first fight (src/encounters/town.js)
for (const r of Object.values(ROOMS)) if (r.area === 'bellmourn' && !r.inside) skyOf(r);
export const TOWN_ROOMS = Object.keys(ROOMS).filter((id) => id.startsWith('bellmourn'));
export const START_ROOM = 'bellmourn_lodge';
