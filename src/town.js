// Bellmourn, the market town on the Long Road where the journey starts, a long way west of the castle. Night, lamplight,
// the cathedral's bell. Nothing hostile lives here. The room where he wakes is hand-painted (tools/art/bellmourn.mjs);
// the streets are laid out by hand with the area kit (src/areakit.js) from the town's own library (assets/bellmourn/,
// docs/BELLMOURN_ART.md), and the two things the game moves parts of, Homunculus's workshop and the great bell, are
// pieces of their own (assets/bellmourn_set/, tools/art/bellmourn_set.mjs). Rules: docs/LEVEL_DESIGN.md and
// docs/WORLD_DIRECTIVE.md.
//
// West to east, on the map's row 1 (the cathedral's tower climbs into row 0, its cellar lies in row 2):
//   bellmourn_lodge      the Tolling Bell's great chamber, where Lord Straker wakes (hand-painted)
//   bellmourn_market     the market square: three knots of stalls, the guildhall on its terrace, roofs over all
//   bellmourn_smithy     Homunculus's yard: the forge, the cooper's shed, the fuel loft, the coal hatch
//   bellmourn_cathedral  the west front: buttress terraces, the rose gallery, the turret stair, the belfry and its bell
//   bellmourn_cellar     under the cathedral and the smithy: the undercroft and the coal passage (Grave Dive secret)
//   bellmourn_inn        the Tolling Bell's street, the rest stone and the first warp stone, the wall walk, the gatehouse
//   bellmourn_gate       outside the walls: the Long Road east, into the Gallowswood (woods_0)
// Two ways run through the town: the street, and over it the roofs (market eaves to the smithy's roofs to the
// cathedral's buttress to the inn's roofs to the gatehouse parapet). The cathedral joins them; its cellar loops back.
import { Room, ROOMS, TILE, T } from './rooms.js';
import { addPlace, occ, K as CELL, FL } from './castle.js';
import { kit } from './areakit.js';
import { G } from './state.js';

export const PLACE = addPlace({ id: 'bellmourn', name: 'Bellmourn', land: 'Bellmourn', order: 1, lv: 0 });
const X0 = -76;   // the town's west edge on the map
const town = (id, name, w, h, mx, my, mw, mh, o = {}) => {
  const r = new Room(id, name, w, h, { area: 'bellmourn', land: 'Bellmourn', lv: 0, theme: 'bellmourn', music: 'town', mapX: X0 + mx, mapY: my, mapW: mw, mapH: mh, town: true, ...o });
  r.solid(0, h - 2, w - 1, h - 1);   // the street
  for (let j = 0; j < mh; j++) for (let i = 0; i < mw; i++) { const c = CELL(r.mapX + i, my + j); if (occ.has(c)) throw new Error(`${id}: map cell ${c} is taken by ${occ.get(c)}`); occ.set(c, id); }
  ROOMS[id] = r; return r;
};
// a street laid out with the kit: a designed room (src/world.js paints it with composeKit). `links` are only its ways on
// the map (and the hatches between the cathedral, its cellar and the smithy, src/main.js crossHatch).
const street = (id, name, w, h, mx, my, mw, mh, o = {}) => {
  const r = town(id, name, w, h, mx, my, mw, mh, o);
  Object.assign(r, { gen: true, bm: new Uint8Array(w * h), bars: [], rings: [], liquids: [], links: [], feats: [] });
  return [r, kit(r)];
};
const F = FL;   // the floor row of a one-cell room
const SET = (k) => 'bellmourn_set:set/' + k;
const way = (r, dir, i, j, to) => r.links.push({ dir, i, j, to, f: 0, tf: 0, hx: 17 });
// the night over a street, far to near (the moon and its cloud are drawn by the kit): a far skyline held down toward the
// sky, then the near rooftops of the next street over, the ground under them dark
const night = (K, far, mid, o = {}) => K.par(far, o.fp ?? 0.1, o.fy ?? 150, { dim: 0.15, dx: o.fdx || 0 }).par(mid, o.mp ?? 0.4, o.my ?? 30, { dim: 0.35, ground: '#0d0b18' });
// a sign hung so its board's foot is 96 px over the floor it is over (row y)
const sign = (K, ref, x, y, h) => K.hang(ref, x, (y * TILE - 96 - h) / TILE);
// a piece that is only there while `here()` (a hatch, a crack): it steps out of the room when the floor has gone
const unless = (r, gone) => { const p = r.props[r.props.length - 1], x = p.x; Object.defineProperty(p, 'x', { get: () => (gone() ? -99999 : x), enumerable: true }); };
const broken = (id) => !!(G.save && G.save.broken && G.save.broken[id]);
const mark4 = (r, c) => { for (let y = c.y0; y <= c.y1; y++) for (let x = c.x0; x <= c.x1; x++) r.bm[y * r.w + x] = 4; };

// Homunculus's yard, in px from the room's west edge: where he stands at each station, and where the things are.
// Facing: at the forge he faces left (west), everywhere else right. Shared by the painter and src/folk.js. The workshop is
// painted at these numbers (tools/art/bellmourn.mjs workshop) and stands in the room at FORGE_X (its piece's x0).
export const SMITHY = {
  forge: 26 * TILE, anvil: 26 * TILE + 40, trough: 26 * TILE + 92, rack: 26 * TILE + 142,
  // x from the room's west edge, y up from the floor (negative)
  coals: [26 * TILE - 20, -27], bellows: [26 * TILE - 66, -18], lever: [26 * TILE - 88, -70],
  anvilTop: [26 * TILE + 58, -28], water: [26 * TILE + 110, -14], hooks: [26 * TILE + 158, -40],
};
const FORGE_X = 224;

// The longcase clock in the room where he wakes, in px from the room's corner: its pendulum's pivot (x, y, just under
// the head of the glazed door), the rod's length to the middle of the bob, the bob's throw either side, and the beat
// (ticks for one swing there and back: a seconds pendulum). Shared by the painter, which leaves the glass clear
// (tools/art/bm_chamber.mjs longcase), and by the game, which swings it (src/hearths.js).
export const LODGE_CLOCK = { x: 300, y: 311, len: 28, throw: 3, beat: 120 };

// ---------------------------------------------------------------- where he wakes
// ARRIVE AND ORIENT. He wakes on the gallery by his bed; the stair down to his study, the desk with his notes and his
// purse on it, and the door to the street. The one room still painted whole.
{
  const r = town('bellmourn_lodge', 'The Tolling Bell', 40, 25, 0, 1, 1, 1, { start: [8 * TILE + 8, 12 * TILE], inside: true });
  r.solid(0, 0, 39, 1);                         // the ceiling
  r.solid(0, 2, 0, F - 1);                      // the west wall
  r.solid(39, 2, 39, 17);                       // the east wall over the door
  r.plat(1, 16, 12);                            // the gallery's boards: his bed is up here
  r.down(17, 12, 11);                           // the stair down to his study
  r.treads = 0;                                 // painted as 8 px treads (tools/art/bellmourn.mjs)
  r.ent('candle', 2, 12); r.ent('candle', 13.5, F); r.ent('candle', 19.5, F); r.ent('candle', 29, F);   // by the bed's head, by the wing chair, by the clock, by the desk
  r.ent('sign', 8, 12, { text: 'YOU SLEPT. THE BELL WOKE YOU. CASTLE VELSCOUR IS EAST, A LONG WAY DOWN THE ROAD.', away: 32 });
  r.ent('sign', 31, F, { text: 'YOUR NOTES, IN YOUR OWN HAND: THE CASTLE GATE ANSWERS ONLY WHEN SEVEN LORDS OF PHOBOS ARE DEAD. THE ROAD EAST RUNS THROUGH THE WOOD OF THE HANGED TO THEIR CITY.', away: 32 });
  r.ent('chest', 34, F, { item: 'gold' });     // his travelling purse, by the desk
  r.door(39, 18, 1, 5, 'bellmourn_market', 1, F, { leaf: { hinge: 40 * TILE - 30, top: 18 * TILE + 2, frame: 'timber' } });
}

// ---------------------------------------------------------------- the market square
// HUB, TRADE AND VERTICAL DISCOVERY. Three knots of stalls with air between them: arms and armour by the inn (Garrick,
// Stevie), the guildhall's knot on the terrace round the lion fountain (Wren at its foot, Lily and Zafir beside the
// water), gems and dice by the east end (Jamie, Fortunato). Over the street a second way: the crates by the weaver's,
// her awning, the balcony and the merchant's jetty, the guildhall's gallery (a purse at its far end, past the turret's
// corner), then the eaves east, rising to the roof door into the smithy's yard.
{
  const [r, K] = street('bellmourn_market', 'Bellmourn Market', 120, 25, 1, 1, 3, 1, { start: [12 * TILE, F * TILE], moon: [0.24, 64] });
  r.outdoor = true;
  K.skin('ashlar_town_wall', 'cartrut_cobbles', null, 1).tone(0.6, null, true);
  night(K, 'sil_crooked_row', 'market_spire');
  r.door(0, 18, 1, 5, 'bellmourn_lodge', 38, F, { leaf: { hinge: 30, top: 18 * TILE + 2, frame: 'timber' } });   // into the street: it lies on the house wall, not on the sky
  r.door(119, 19, 1, 4, 'bellmourn_smithy', 1, F, { bare: true });
  r.door(119, 8, 1, 4, 'bellmourn_smithy', 1, 12, { bare: true });   // over the roofs into the smithy's yard
  way(r, 'W', 0, 0, 'bellmourn_lodge'); way(r, 'E', 2, 0, 'bellmourn_smithy');
  K.solid(0, 0, 0, 17); K.wall('fieldstone_cottage', 0, 0, 1, 22, 0.3);   // the lodge's end wall over its door
  // the terrace round the fountain: two steps up, the guildhall's arcade at its back
  K.up(57, 22, 2, 22).solid(59, 21, 82, 22).down(83, 21, 2, 22);
  // the high way: crates, the weaver's awning, a balcony, the merchant's jetty, the guildhall's gallery, the eaves east
  K.plat(33, 35, 21, 'crate_stack').plat(33, 39, 18, 'shop_awning_frame').plat(42, 46, 15, 'balcony_oak_apron').plat(49, 55, 15, 'jetty_bressummer')
    .plat(61, 81, 14, 'balcony_oak_apron').plat(85, 91, 13, 'slate_eave').plat(95, 101, 15, 'pantile_eave').plat(105, 111, 13, 'thatch_eave').plat(114, 119, 12, 'slate_eave');
  // the houses round the square, far back in the dark of the street
  K.prop('bgobj/house_model', 8.5, F, { dim: 0.2 }).prop('bgobj/shop_tailor', 22.5, F, { dim: 0.2 }).prop('bgobj/shop_weaver', 38, F, { dim: 0.2 }).prop('bgobj/house_merchant', 51, F, { dim: 0.2 })
    .prop('bgobj/guild_arcade', 71, 21, { dim: 0.15 }).prop('bgobj/shop_apothecary', 89.5, F, { dim: 0.2 }).prop('bgobj/shop_chandler', 103, F, { dim: 0.2 }).prop('bgobj/shop_baker', 117, F, { dim: 0.2 });
  // the fountain and the stalls; the lamps; what lies about
  K.prop('large/lion_fountain', 71, 21).prop('bgobj/stall_empty', 9, F).prop('bgobj/stall_cloth', 23, F).prop('large/market_cart', 98, F, { flip: true })
    .prop('extras/street_lantern', 16, F).prop('extras/street_lantern', 44, F).prop('extras/street_lantern', 87, F).prop('extras/street_lantern', 111, F)
    .prop('cask_trio', 29.5, F).prop('cabbage_crate', 36.5, F).prop('apple_basket', 40, F).prop('flower_tub', 60, 21).prop('flower_tub', 82, 21)
    .prop('sack_pile', 56, F, { layer: 'front' }).prop('barrel_pair', 113.5, F, { layer: 'front' }).prop('extras/cabbage_leaves', 47, F).prop('extras/straw_scatter', 94, F).prop('extras/rain_puddle', 66, F).prop('extras/hopscotch', 4, F);
  sign(K, 'hanging_sign', 13, F, 41);
  for (const [who, x, y] of [['garrick', 9, F], ['stevie', 23, F], ['wren', 51, F], ['lily', 65, 21], ['zafir', 78, 21], ['jamie', 93, F], ['fortunato', 106, F]]) K.ent('folk', x, y, { who });
  K.ent('sign', 13, F, { text: 'BELLMOURN MARKET. NO BLADES DRAWN.', lift: 30 });   // read under its board, the slip hung clear of the heads of the knot by the door
  K.ent('chest', 80, 14, { item: 'gold' });     // at the gallery's far end, behind the turret's corner
}

// ---------------------------------------------------------------- the smithy
// ATMOSPHERE, THE FORGE AND THE ROOF LINK. Homunculus at his forge (the workshop is his set piece: src/folk.js works
// its fire, bellows and lever), Dusty sweeping the yard. Over the house and the workshop the roof way from the market
// goes on: down onto the cooper's shed, onto the fuel loft (a chest), and through to the cathedral's west buttress.
// Under the loft, the coal hatch: shut, until it is knocked loose from the cellar under it.
const HATCH = { x0: 65, y0: F, x1: 70, y1: F + 1 };
{
  const [r, K] = street('bellmourn_smithy', 'The Smithy', 80, 25, 4, 1, 2, 1, { start: [8 * TILE, F * TILE], moon: [0.62, 52] });
  r.outdoor = true;
  K.skin('forge_english_brick', 'smithy_flags_ash', null, 1).tone(0.6, null, true);
  night(K, 'sil_washing', 'bakery_row', { fdx: 170 });   // washing lines over the next street, and the bakers' row behind the yard (no two gables alike)
  r.door(0, 19, 1, 4, 'bellmourn_market', 118, F, { bare: true });
  r.door(0, 8, 1, 4, 'bellmourn_market', 118, 12, { bare: true });
  r.door(79, 19, 1, 4, 'bellmourn_cathedral', 1, 48, { bare: true });
  r.door(79, 14, 1, 4, 'bellmourn_cathedral', 1, 43, { bare: true });   // off the fuel loft onto the cathedral's buttress
  way(r, 'W', 0, 0, 'bellmourn_market'); way(r, 'E', 1, 0, 'bellmourn_cathedral'); way(r, 'S', 1, 0, 'bellmourn_cellar');
  // his house, its eave the first roof; the workshop's roof; the cooper's shed; the fuel loft on its posts
  K.prop('bgobj/house_model', 7, F, { dim: 0.2 }).plat(0, 12, 12, 'slate_eave');
  K.prop(SET('forge_shed'), FORGE_X / TILE, F).plat(15, 39, 12);   // the workshop's own tiles are the roof he walks
  K.prop('bgobj/cooper_shed', 50, F, { dim: 0.15 }).plat(42, 56, 15, 'stable_roof_gutter');
  K.plat(57, 59, 21, 'woodpile_ends').plat(60, 79, 18, 'stable_roof_gutter').pole(60.2, 18, 23).pole(68, 18, 23).pole(77, 18, 23);
  r.smoke = [[FORGE_X + 161, 95]];   // the forge's stack (src/folk.js)
  K.prop('extras/street_lantern', 41.5, F).prop('chopping_block', 45, F).prop('firewood_stack', 54, F).prop('turnip_barrow', 72, F).prop('cobble_pile', 75.5, F)
    .prop('besom', 52.5, F, { layer: 'front' }).prop('wood_bucket', 40, F, { layer: 'front' }).prop('extras/mud_churn', 36, F).prop('extras/straw_scatter', 61, F).prop('wall_cresset', 64, 20);
  // the coal hatch, flush with the setts: shut (it is only ever opened from below; see the cellar)
  for (let y = HATCH.y0; y <= HATCH.y1; y++) for (let x = HATCH.x0; x <= HATCH.x1; x++) r.bm[y * r.w + x] = 4;
  Object.defineProperty(r, 'crack', { get: () => (broken('bellmourn_cellar') ? HATCH : undefined), enumerable: true });
  K.prop(SET('coal_hatch'), 68, F, { at: 'top', layer: 'mid' }); unless(r, () => broken('bellmourn_smithy'));
  K.wall('forge_english_brick', HATCH.x0, HATCH.y0, HATCH.x1, HATCH.y1, 0.85);   // the coal shaft's own sooty brick, seen only once the hatch is gone
  K.ent('folk', 26, F, { who: 'homunculus', smith: true }).ent('folk', 49, F, { who: 'dusty' });
  K.ent('chest', 73, 18, { item: 'ironband' });
}

// ---------------------------------------------------------------- the cathedral
// THE VERTICAL SET PIECE AND ITS SECRET. The west front, two storeys of it and the tower over them. From the street a
// mason's stair goes up onto the west buttress (the roof way from the smithy comes in here), a second flight from it up
// onto the rose gallery across the portal, then the turret stair in its section winds up to the belfry deck and the great
// bell. Strike it: the first time it gives what it has kept, and every time it rattles the porch's cracked flags. A Grave
// Dive breaks them: the cellar. Silas Crane measures the passers-by. The west doors are barred (the nave is shut by
// night); the way in is the stair tower on the east, open to the night: switchback flights of six with a landing at each
// turn, from the street and the east buttress up past the gallery to the belfry deck.
const CRACK = { x0: 18, y0: 48, x1: 21, y1: 49 };
{
  const [r, K] = street('bellmourn_cathedral', 'The Cathedral of Bellmourn', 40, 50, 6, 0, 1, 2, { start: [8 * TILE, 48 * TILE], moon: [0.5, 40] });
  r.outdoor = true;
  K.skin('ashlar_town_wall', 'flag_doorstep_path', null, 1).tone(0.6, null, true);
  night(K, 'sil_bell_moon', 'nave_side', { fy: 120 });
  r.door(0, 44, 1, 4, 'bellmourn_smithy', 78, F, { bare: true });
  r.door(0, 39, 1, 4, 'bellmourn_smithy', 78, 18, { bare: true });
  r.door(39, 44, 1, 4, 'bellmourn_inn', 1, F, { bare: true });
  r.door(39, 39, 1, 4, 'bellmourn_inn', 1, 18, { bare: true });
  way(r, 'W', 0, 1, 'bellmourn_smithy'); way(r, 'E', 0, 1, 'bellmourn_inn'); way(r, 'S', 0, 1, 'bellmourn_cellar');
  // the front: the tower's ashlar, its belfry open to the night; the stair tower's well on the east, its outer wall
  K.wall('ashlar_town_wall', 4, 2, 35, 4, 0.5).wall('ashlar_town_wall', 4, 5, 12, 13, 0.62).wall('ashlar_town_wall', 28, 5, 29, 13, 0.62).wall('ashlar_town_wall', 4, 14, 35, 47, 0.5).plat(4, 35, 1, 'merlon_top')
    .wall('ashlar_town_wall', 30, 5, 38, 42, 0.66);
  K.solid(39, 2, 39, 38);
  K.prop('bgobj/cathedral_porch', 20, 48, { dim: 0.1 }).prop(SET('west_doors'), 20, 48, { dim: 0.1 });   // the west doors, barred for the night
  // the west buttress terrace, the mason's flights, and the rose gallery across the portal
  K.plat(0, 7, 43, 'buttress_weathering').down(8, 43, 5).up(2, 42, 6).plat(8, 29, 37, 'bell_corbel_cornice');
  // the stair tower: from the street up onto the east buttress (the roof doors), then back and forth up the well, a
  // landing at each turn (string courses on the outer wall, the gallery and the belfry deck on the tower's side)
  // (each flight that leaves a landing upward starts a step nearer the landing than the one going on down from it)
  K.up(30, 47, 5).plat(35, 39, 43, 'buttress_weathering');       // the street up onto the east buttress (the roof doors); the tower's first landing drops onto it
  K.up(29, 36, 6).plat(35, 38, 31, 'string_course').down(30, 25, 6).plat(26, 29, 25, 'string_course');
  K.up(29, 24, 6).plat(35, 38, 19, 'string_course').down(30, 13, 6);
  K.plat(8, 29, 13, 'belfry_floor');
  K.prop(SET('bell_frame'), 20, 13);
  K.ent('bell', 19.5, 203 / TILE, { id: 'bellmourn_cathedral:bell', pic: SET('great_bell'), w: 40, h: 60, gift: 'moonring', on: 'porch' });
  K.ent('chest', 10, 13, { item: 'dagger' });
  K.prop('extras/wall_lantern', 7, 47).prop('extras/wall_lantern', 38, 47).prop('boundary_stone', 3, 48).prop('extras/sill_moss', 14, 37).prop('extras/ivy_corner', 5, 47);
  // the porch flags: cracked, hollow under (the cellar)
  mark4(r, CRACK); r.crack = CRACK;
  K.prop(SET('floor_crack'), 20, 48, { at: 'top', layer: 'mid' }); unless(r, () => broken('bellmourn_cathedral'));
  K.ent('folk', 34, 48, { who: 'silas' });
  K.candles(48, 12, 28);
}
// the great bell's toll: the porch flags rattle over the hollow under them
export const BELL_HOOKS_TOWN = {
  porch: (e, first) => import('./fx.js').then(({ spawnFx, debris }) => {
    const cx = ((CRACK.x0 + CRACK.x1 + 1) * TILE) / 2, cy = CRACK.y0 * TILE;
    if (G.roomId !== 'bellmourn_cathedral' || broken('bellmourn_cathedral')) return;
    for (let i = 0; i < 5; i++) spawnFx('dust', cx - 28 + i * 14, cy, { front: false });
    debris(cx, cy, 8, ['#5d5a6e', '#38354a', '#8d8aa0']);
    if (first) G.msg = { text: 'FAR BELOW, THE PORCH FLAGS RATTLE IN THEIR BEDS. SOMETHING UNDER THEM IS HOLLOW.', t: 0, x: G.player.x, y: G.player.y - 110 };
  }),
  // the coalman's bell in the cellar: rung, it shakes the old hatch over the shaft loose
  hatch: (e) => {
    if (broken('bellmourn_cellar')) return;
    const s = G.save; s.broken = s.broken || {}; s.broken.bellmourn_cellar = 1; s.broken.bellmourn_smithy = 1;
    const r = G.room, c = CELLAR_HATCH; for (let y = c.y0; y <= c.y1; y++) for (let x = c.x0; x <= c.x1; x++) r.set(x, y, T.AIR);
    import('./world.js').then(({ eraseTiles }) => eraseTiles(c.x0, c.y0, c.x1, c.y1));
    import('./fx.js').then(({ debris }) => { for (let x = c.x0; x <= c.x1; x++) debris(x * TILE + 8, (c.y1 + 1) * TILE, 3, ['#30222a', '#5c423e', '#38354a']); });
    G.msg = { text: 'THE TOLL SHAKES THE OLD COAL HATCH LOOSE OVERHEAD.', t: 0, x: e.x, y: e.y - 48 };
  },
};
if (typeof window !== 'undefined') import('./bells.js').then(({ BELL_HOOKS }) => Object.assign(BELL_HOOKS, BELL_HOOKS_TOWN));

// ---------------------------------------------------------------- under the cathedral
// THE SECRET. He falls through the porch into the undercroft: the old vault under the nave, high and ribbed, its
// pillars carrying the founders' gallery up the east end, where the mana vessel was walled in (an open stair up to it).
// West, the coal passage runs under the smithy to the foot of the coal shaft and its ladder; at the ladder's head, on the
// shaft's landing, hangs the coalman's bell in its frame, rung to have the hatch opened. Ring it, and the way up into the
// smithy's yard is open for good.
const CELLAR_HATCH = { x0: 25, y0: 0, x1: 30, y1: 0 };
{
  const [r, K] = street('bellmourn_cellar', 'The Undercroft', 80, 25, 5, 2, 2, 1, { start: [60 * TILE, F * TILE] });
  K.skin('fieldstone_cottage', 'flag_doorstep_path', 'cathedral_rib_vault', 1, 0.5).tone(0.7, null, true).fog('#0d0a14');
  K.solid(0, 0, 79, 22).air(46, 9, 78, 22).air(56, 0, 63, 8).air(20, 14, 45, 22).air(23, 1, 32, 13);
  mark4(r, CELLAR_HATCH); r.crack = CELLAR_HATCH;
  way(r, 'N', 0, 0, 'bellmourn_smithy'); way(r, 'N', 1, 0, 'bellmourn_cathedral');
  K.wall('fieldstone_cottage', 0, 0, 79, 24, 0.72).wall('ashlar_town_wall', 46, 9, 78, 22, 0.66).wall('forge_english_brick', 20, 1, 32, 22, 0.7)
    .wall('ashlar_town_wall', 33, 14, 45, 22, 0.74).wall('ashlar_town_wall', 56, 0, 63, 8, 0.8);   // every way cut through the rock is dressed: the coal passage, the shaft under the porch
  // the coal shaft: one ladder, floor to hatch, a rung every tile (he stands on every third, and on the top one, under the
  // hatch, only once it is open); the bell's landing beside its head
  K.prop(SET('coal_ladder'), 26, F);   // up the hatch's west side, so he comes out by its edge
  for (const y of [20, 17, 14, 11, 8, 5, 1]) K.plat(25, 26, y);
  K.plat(27, 32, 5, 'beam_over_yard').prop(SET('coal_frame'), 31.5, 5);   // stepped onto off the ladder's fifth rung
  K.ent('bell', 31, (5 * TILE - 6) / TILE, { id: 'bellmourn_cellar:coalbell', pic: SET('coal_bell'), w: 28, h: 32, on: 'hatch' });
  K.ent('sign', 31, 5, { text: "THE COALMAN'S BELL. RING, AND THE HATCH IS OPENED." });
  K.prop(SET('hatch_under'), 28, 0, { at: 'top', layer: 'mid' }); unless(r, () => broken('bellmourn_cellar'));
  // the founders' gallery on its arcade, and the open stair up to it from the vault's floor
  K.up(58, 22, 7).plat(65, 78, 16, 'bell_corbel_cornice');
  K.prop('extras/pillar_arcade', 66.5, F).prop('extras/pillar_arcade', 71.5, F).prop('extras/pillar_arcade', 76.5, F);
  K.prop('cask_trio', 36, F).prop('sack_pile', 42, F).prop('slate_stack', 52, F).prop('extras/cobweb_corner', 47, 10).prop('extras/cobweb_corner', 24, 2);
  K.ent('vessel', 74, 16, { what: 'mana', id: 'bellmourn_vessel_cellar' });
  K.candles(F, 50, 62); K.candles(16, 68, 77); K.candles(F, 21);
}

// ---------------------------------------------------------------- the inn, the rest stone, the warp stone, the east gate
// THE LAST HEARTH. The inn (Bram at its door), Malakor's cart, the rest stone and the first warp stone under the wall
// walk, Jory. The roof way comes in from the cathedral onto the inn's jetty, over the stable's roof (a purse), and the
// wall walk climbs to the gatehouse parapet, where he looks out east over the Gallowswood before going down and through.
{
  const [r, K] = street('bellmourn_inn', 'The East Gate', 80, 25, 7, 1, 2, 1, { start: [8 * TILE, F * TILE], moon: [0.7, 48] });
  r.outdoor = true;
  K.skin('ashlar_town_wall', 'cartrut_cobbles', null, 1).tone(0.6, null, true);
  night(K, 'sil_gables', 'tile_dormers');
  r.door(0, 19, 1, 4, 'bellmourn_cathedral', 38, 48, { bare: true });
  r.door(0, 14, 1, 4, 'bellmourn_cathedral', 38, 43, { bare: true });
  way(r, 'W', 0, 0, 'bellmourn_cathedral'); way(r, 'E', 1, 0, 'bellmourn_gate');
  K.prop('bgobj/inn_tolling_bell', 11.5, F, { dim: 0.15 }).plat(0, 14, 18, 'jetty_bressummer');
  K.prop('bgobj/coach_house', 25, F, { dim: 0.2 }).plat(19, 25, 15, 'stable_roof_gutter');
  K.plat(25, 26, 21, 'cask_row').plat(28, 33, 18);   // casks by the stable, then the tilt of Malakor's cart (its own canopy is the boards he stands on)
  // the wall walk on the town wall's inner face, its open stair, and the gatehouse over the passage
  K.up(40, 22, 8).plat(48, 65, 15, 'wallwalk_floor').wall('ashlar_town_wall', 48, 13, 65, 22, 0.55).plat(48, 65, 12, 'merlon_top');
  K.solid(66, 12, 79, 15).wall('ashlar_town_wall', 66, 16, 79, 22, 0.9).wall('ashlar_town_wall', 74, 4, 79, 11, 0.45).plat(74, 79, 3, 'merlon_top');
  r.door(79, 16, 1, 7, 'bellmourn_gate', 1, F, { leaf: { hinge: 80 * TILE - 30, top: 16 * TILE + 2, kind: 'gate', frame: 'stone' } });
  r.door(79, 8, 1, 4, 'bellmourn_gate', 1, 12, { leaf: { hinge: 80 * TILE - 30, top: 8 * TILE + 2, frame: 'stone' } });   // the gate tower's door, out onto the outer wall walk
  K.prop('large/market_cart', 31, F).prop('extras/street_lantern', 37.5, F).prop('extras/street_lantern', 64, F).prop('tap_cradle', 5, F).prop('bench_coat', 19, F)
    .prop('rain_barrel', 15.5, F).prop('extras/horse_dung', 36, F).prop('extras/cart_ruts', 44, F).prop('milk_churn', 46.5, F, { layer: 'front' }).prop('extras/torch_bracket', 69, 21).prop('extras/torch_bracket', 76, 21);
  K.hang('extras/inn_lamp_bell', 8, (18 * TILE + 27) / TILE);
  K.ent('folk', 12, F, { who: 'bram' }).ent('folk', 31, F, { who: 'malakor' }).ent('folk', 36, F, { who: 'jory' });
  K.ent('save', 52, F).ent('warp', 59, F);
  K.ent('chest', 24, 15, { item: 'gold' });
  K.ent('chest', 67, 12, { item: 'arms' });   // the gate guard's locker on the parapet: what the roofs were for
  K.ent('sign', 71, 12, { text: 'EAST, THE WOOD OF THE HANGED. THE ROAD GOES IN, AND THE WOOD DOES NOT GIVE IT BACK THIS SIDE OF PHOBOS.' });
}

// ---------------------------------------------------------------- outside the walls
// THE THRESHOLD. Out of the gate passage onto the Long Road: the town wall behind him with its lantern, the first
// pines of the Gallowswood rising ahead in the dark, the road going into them (woods_0).
{
  const [r, K] = street('bellmourn_gate', 'The Long Road', 40, 25, 9, 1, 1, 1, { start: [8 * TILE, F * TILE], moon: [0.8, 70] });
  r.outdoor = true;
  K.skin('ashlar_town_wall', 'gravel_weeds', null, 1).tone(0.6, null, true);
  night(K, 'sil_windmill', 'sil_tree_crowns', { mp: 0.36 });
  // the gatehouse's outer face: the tower over the arch (its door onto the wall walk), the town wall running on beside it,
  // all one masonry; the wall walk over the arch, and the drop off its end to the road
  K.wall('ashlar_town_wall', 0, 0, 11, 22, 0.5).wall('ashlar_town_wall', 0, 16, 5, 22, 0.9).solid(0, 12, 5, 15);
  r.door(0, 16, 1, 7, 'bellmourn_inn', 78, F, { leaf: { hinge: 30, top: 16 * TILE + 2, frame: 'stone' } });   // the same door the Long Road sees from its other side
  r.door(0, 8, 1, 4, 'bellmourn_inn', 78, 12, { leaf: { hinge: 30, top: 8 * TILE + 2, frame: 'stone' } });
  r.door(39, 16, 1, 7, 'woods_0', 1, F, { bare: true });   // on into the woods (src/woods.js: its seam computes his arrival)
  way(r, 'W', 0, 0, 'bellmourn_inn'); way(r, 'E', 0, 0, 'woods_0');
  K.prop('extras/wall_lantern', 9, 19).prop('woods:bgobj/fir_lantern', 30, F, { dim: 0.5 }).prop('woods:extras/dead_pine', 37, F, { dim: 0.55 }).prop('woods:extras/dead_pine', 23, F, { dim: 0.65, flip: true }).prop('woods:scenery/mist_wisp', 34, F, { layer: 'front' }).prop('woods:scenery/mist_wisp', 26, F, { flip: true })
    .prop('boundary_stone', 14, F).prop('extras/cart_ruts', 20, F).prop('extras/hoofprints', 27, F).prop('rush_bundle', 34.5, F, { layer: 'front' });
  K.ent('sign', 16, F, { text: 'THE LONG ROAD EAST. THE WOODS, THEN PHOBOS, THEN THE CASTLE.' });
}

export const TOWN_ROOMS = Object.keys(ROOMS).filter((id) => id.startsWith('bellmourn'));
export const START_ROOM = 'bellmourn_lodge';
