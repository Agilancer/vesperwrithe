import {alternate} from '../bosses/selection.js';
// The Long Library, room by room: the castle's stacks. What he stands on here is mostly bookcase: the masonry of these
// rooms is shelved spines, the upper floors are iron gallery decks with stair-wells in them, and the ways up are iron
// spirals, the tiers of the iron stacks and the lamp beams of the reading rooms. Rules: docs/LEVEL_DESIGN.md.
// Art: docs/STACKS_ART.md. The librarian's own room (src/rooms.js `library`) opens off the Reading Court.
import { TILE, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const TREAD = 'spiral_landing', LIP = 'measure_slab', OAK = ['#a98a62', '#8a6a4a', '#5c423e', '#30222a', '#1c1420'];
const L = (K, floor = 'parquet_reading', ceil = 'coffered_bosses', fill = 'spines_octavos') => K.skin(fill, floor, ceil, 2, 0.3).fog('#0e0a12').tone(0.72, OAK);
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'brass_grating_deck') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
// an iron spiral in section: its well of brick, the newel, winders turning about it, from row `from` up to row `to`
const IRON = ['#14121c', '#7a8096', '#3a3c52', '#14121c'], BRASS = [OAK[4], OAK[0], OAK[1], OAK[4]];
// what hangs is hung by something: a rod from the ceiling (row 2) to each end of a hung ledge on row y
const OAKP = ['#170d10', '#653c22', '#8a5a30', '#45271a', '#170d10'];   // an oak post
const hungBy = (K, x0, x1, y, c = IRON) => K.pole(x0, 2, y, c).pole(x1, 2, y, c);
function spiral(K, x0, to, from) {
  K.pole(x0 + 3.5, to, from, IRON).pole(x0 + 3.75, to, from, IRON).pole(x0 + 0.5, to, from, IRON).pole(x0 + 6.75, to, from, IRON);   // the newel (two rods thick) and a cage rod either side: no shell, the shelves show through
}
function vice(K, hx, from) {
  spiral(K, hx, 2, from);
  let y = 6, right = true; const rows = []; while (y < from - 3) { rows.push([y, right]); y += 4; right = !right; }
  const low = rows[rows.length - 1][0]; if (from - low > 4) K.solid(hx + 1, low + 4, hx + 6, from - 1);
  for (const [q, rt] of rows) K.plat(rt ? hx + 4 : hx + 1, rt ? hx + 6 : hx + 3, q, TREAD);
  K.plat(hx, hx + 1, 2, LIP);
}

const ROOM = {
  // The Wicket: where the stacks begin, the clerk's counter and the grate down to the long stacks. Something black comes
  // out from under the counter: the first inkblot, alone.
  stacks_1s(r, K) {
    L(K); K.air(1, 2, 38, 22).solid(1, 2, 8, 9).solid(30, 2, 38, 7); trap(r, 17);
    K.wall('silk_bays_pilasters').band('pigeonholes', 1, 38, 23, { dim: 0.45 });
    K.prop('large/librarian_counter', 29, 23).prop('pamphlet_stand', 6, 23).prop('section_plaque', 12, 17).prop('pointing_hand', 26, 15).prop('waste_basket', 36, 23).hang('hang_lamp_green', 20, 2);
    K.candles(23, 10, 36);
    K.foe('inkblot', 27, 23);
  },
  // The Catalogue Hall: two storeys under a coffered vault. An iron gallery at either end, an iron walk between them,
  // and in the middle of the floor the great spiral, the one way between the two.
  stacks_1t(r, K) {
    L(K); K.air(1, 2, 78, 47);
    K.solid(1, 23, 30, 24).solid(50, 23, 78, 24).plat(36, 49, 23, 'iron_truss_walk'); vice(K, 57, 23); trap(r, 57);
    K.up(27, 47, 12).solid(39, 36, 45, 37).down(31, 23, 13).pole(36, 2, 23, IRON).pole(40, 38, 48, OAKP).pole(44, 38, 48, OAKP);   // the great stair: a flight east to its landing, a flight back west up through the well at the walk's end (it runs all the way to the gallery)
    K.wall('silk_bays_pilasters', 0, 0, 79, 49).band('bay_ranks', 1, 78, 48, { dim: 0.45 }).band('card_wall', 1, 30, 23, { dim: 0.48 }).band('card_wall', 50, 78, 23, { dim: 0.48, dx: 90 });
    K.prop('large/card_catalogue_bank', 5, 48).prop('large/card_catalogue_bank', 66, 48, { flip: true }).prop('bgobj/desk_bank', 18, 48, { dim: 0.2 }).prop('step_ladder', 50, 48).prop('reading_bench', 54, 48).prop('bookcase_glazed', 72, 23)
      .prop('extras/gallery_post', 30, 23).prop('extras/gallery_post', 50, 23).prop('lamp_standard', 46, 48).prop('lamp_standard', 76, 48, { flip: true }).prop('book_heap_low', 43, 48).prop('extras/page_drift', 32, 48);
    for (const x of [14, 40, 66]) K.hang('candle_beam', x, 2);
    K.candles(48, 18, 34, 72); K.candles(23, 16, 54, 74);
    K.ent('save', 8, 23, { id: r.id });   // a font on the west gallery: the first rest in the stacks
    K.foe('folio', 40, 14).foe('hellcoil', 18, 48);   // a Hellcoil come up from the chapel crypt lairs among the card banks, under the walk
  },
  // The Long Stacks: three screens of ranked cases, low ones to climb over, the night lamps burning down their length.
  // A ward is on the lamps the first time he walks it.
  stacks_1u(r, K) {
    L(K, 'runner_worn', 'sooted_beam_grid'); K.air(1, 2, 118, 22);
    K.solid(30, 21, 37, 22).solid(52, 19, 60, 22).solid(46, 21, 51, 22).solid(61, 21, 64, 22).solid(106, 19, 112, 22);
    vice(K, 97, 23); trap(r, 17);
    K.wall('silk_bays_pilasters', 0, 0, 119, 24).band('bay_ranks', 1, 118, 23, { dim: 0.45 });
    K.prop('large/rolling_ladder_shelf', 72, 23, { dim: 0.1 }).prop('step_stool', 28, 23).prop('lectern_oak', 56, 19).prop('book_stack_strapped', 34, 21).prop('book_heap_low', 66, 23).prop('open_book_floor', 88, 23).prop('leather_trunk', 111, 19)
      .prop('section_plaque', 12, 16).prop('section_plaque', 68, 16).prop('ladder_hung', 44, 15).prop('extras/dust_corner', 2, 23);
    K.candles(23, 8, 24, 44, 70, 88, 116); K.candles(19, 54);
    K.ent('chest', 108, 19, { item: 'gold', id: r.id });
    K.foe('inkblot', 26, 23).foe('inkblot', 74, 23).foe('folio', 56, 12).foe('folio', 81, 12);
    r.scen = { type: 'snuff', title: 'THE NIGHT LAMPS', text: 'A WARD BURNS ON THE READING CANDLES. PUT OUT EVERY ONE.', pool: ['folio', 'inkblot', 'folio'], points: [P(20, 23), P(56, 12), P(72, 23), P(104, 23)], max: 4, every: 100 };
  },
  // The Bindery: presses and sewing frames, the vice back up to the long stacks. A scribe at his desk, alone.
  stacks_1v(r, K) {
    L(K, 'boards_pages', 'sooted_beam_grid'); K.air(1, 2, 78, 22).up(46, 22, 2, 22).solid(48, 21, 60, 22).down(61, 21, 2, 22); vice(K, 17, 23);
    K.wall('brick_alcoves', 0, 0, 79, 24).band('bindery', 1, 78, 23, { dim: 0.45 });
    K.prop('bindery_press', 30, 23).prop('sewing_frame', 36, 23).prop('paper_reams', 42, 23).prop('large/scriptorium_desk', 54, 21).prop('ink_cask', 66, 23).prop('quill_board', 70, 17).prop('extras/ink_spill', 64, 23).prop('coal_scuttle', 6, 23).hang('hang_lamp_brass', 30, 2).hang('hang_lamp_brass', 68, 2);
    K.candles(23, 8, 28, 72);
    K.foe('scribe', 55, 21);
    K.foe('gorehide', 26, 23);   // and what got in among the hides: a gorehide between the presses
  },
  // The Porter's Lodge: a small room between the hall, the reading court and the globe room. A candle-page keeps it.
  stacks_1w(r, K) {
    L(K, 'boards_pages'); K.air(1, 2, 38, 22); vice(K, 17, 23);
    K.wall('silk_bays_pilasters').band('lamp_tables', 1, 38, 23, { dim: 0.45 });
    K.prop('gown_stand', 6, 23).prop('key_cupboard', 30, 17).prop('coat_hooks', 10, 17).prop('round_stool', 32, 23).prop('bell_post', 35, 23);
    K.candles(23, 12, 28);
    K.foe('candlepage', 10, 23);
  },
  // The Iron Spiral: the stacks' hub, one stair two storeys tall. The wayring west of its landing, the map room east of
  // its foot; a lamplighter's ghost drifts up and down it.
  stacks_1x(r, K) {
    r.stairKeep = [[31, 34, 33, 41]];   // the stair up keeps off the wall clock
    L(K, 'gallery_slot_plate', 'skylight_iron_glass'); r.skin.depth = 4;   // (the stair's newel piers are four rows of masonry: iron plate all the way down, never the skylight's glass)
    K.air(1, 2, 38, 47).solid(1, 23, 14, 24);
    spiral(K, 16, 2, 48); for (let y = 6, rt = 1; y < 47; y += 4, rt ^= 1) K.plat(rt ? 20 : 17, rt ? 22 : 19, y, TREAD); K.plat(17, 18, 2, LIP); trap(r, 17); K.solid(25, 23, 38, 24);   // the east balcony off the spiral: seen from its foot, and the door through to the Celestial Stacks
    K.wall('brick_alcoves', 0, 0, 39, 49).band('rolling_ladders', 1, 38, 48, { dim: 0.5 });
    K.prop('map_bin', 30, 48).prop('lamp_standard', 34, 48).prop('notice_board', 8, 17).prop('bookcase_narrow', 4, 23).prop('wall_clock', 32, 40).prop('extras/web_corner', 37, 5);
    K.candles(48, 6, 34); K.candles(23, 10);
    K.ent('chest', 31, 23, { item: 'gold', id: r.id });
    K.foe('lanternghost', 30, 36);
  },
  // The Map Room: the great map table, sheets on every wall, the vice up to the celestial stacks. A phantom scribe, alone.
  stacks_1y(r, K) {
    L(K, 'compass_inlay'); K.air(1, 2, 38, 22).solid(28, 2, 38, 8); vice(K, 17, 23);
    K.wall('silk_bays_pilasters', 0, 0, 39, 24).band('map_wall', 1, 38, 23, { dim: 0.45 });
    K.prop('large/map_table_rack', 30, 23, { dim: 0.08 }).prop('atlas_stand', 8, 23).prop('map_rolls_pegs', 10, 17).prop('unrolled_scroll', 14, 23).hang('hung_globe_lamp', 30, 8, { at: 'top' });
    K.candles(23, 5, 26);
    K.foe('inkshade', 28, 15);
    K.foe('rimehowl', 12, 23);   // a rimehowl in from the cold court, by the atlas stand
  },
  // The Globe Room: the giant globe on its stand, and a wardrobe that is not one.
  stacks_1z(r, K) {
    L(K, 'tooled_leather_floor', 'celestial_vault'); K.air(1, 2, 38, 22);
    K.wall('silk_bays_pilasters').band('globe_hall', 1, 38, 23, { dim: 0.45 });
    K.prop('large/giant_globe', 20, 23).prop('telescope_tripod', 8, 23).prop('barometer', 32, 17).prop('chaise', 32, 23).hang('star_mobile', 30, 2);
    K.candles(23, 12, 28);
    K.foe('armoire', 25, 23);
    K.foe('duskrend', 14, 23);   // a duskrend under the painted stars, by the telescope
  },
  // The Reading Court: two storeys outside the librarian's door, a gallery deck with a stair-well in it, two flights
  // down past a landing. Quiet: a place to come back to.
  stacks_20(r, K) {
    L(K); K.air(1, 2, 78, 47).solid(1, 23, 30, 23).solid(36, 23, 78, 23);
    K.down(31, 23, 13).solid(43, 36, 56, 37).down(57, 36, 12).pole(44, 38, 48, OAKP).pole(55, 38, 48, OAKP);   // the landing runs under the upper flight's foot, on two posts
    K.wall('silk_bays_pilasters', 0, 0, 79, 49).band('window_seats', 1, 78, 48, { dim: 0.45 }).band('portrait_row', 1, 78, 23, { dim: 0.48 });
    K.wall('brick_alcoves', 9, 25, 17, 39, 0.5, true);   // the hearth's chimney breast, up to the gallery
    K.prop('bgobj/reading_hearth', 16, 48, { dim: 0.12 }).prop('chaise', 30, 48).prop('tripod_table', 36, 48).prop('sleeping_cat', 24, 48).prop('reading_bench', 76, 48).prop('bookcase_tall', 62, 23).prop('bookcase_tall', 8, 23).prop('globe_celestial', 74, 23)
      .prop('floor_cushion', 20, 48).prop('extras/gallery_post', 30, 23).prop('extras/gallery_post', 36, 23).prop('extras/newel', 69, 48);
    for (const x of [16, 62]) K.hang('hang_lamp_green', x, 2);
    K.candles(48, 6, 42, 74); K.candles(23, 14, 50, 72);
  },
  // The Great Reading Room: three screens, two storeys. A gallery at either end, lamp beams hung on chains across the
  // open middle, flights down to the tables. The first time he stands in it, every book in it wakes.
  stacks_21(r, K) {
    L(K, 'parquet_reading', 'skylight_iron_glass'); K.air(1, 2, 118, 47).solid(1, 23, 34, 24).solid(80, 23, 118, 24);
    K.plat(40, 45, 23, 'lamp_beam').plat(51, 56, 21, 'lamp_beam').plat(59, 62, 25, 'lamp_beam').plat(69, 74, 24, 'lamp_beam');
    for (const [a, b, y] of [[40, 45, 23], [51, 56, 21], [59, 62, 25], [69, 74, 24]]) hungBy(K, a, b, y);   // four beams at four heights, the third a short one
    K.down(35, 23, 13).solid(47, 36, 58, 37).down(59, 36, 12).pole(48, 38, 48, OAKP).pole(57, 38, 48, OAKP);   // the landing runs under the upper flight's foot, on two posts
    K.wall('silk_bays_pilasters', 0, 0, 119, 49).band('gallery_tiers', 1, 118, 48, { dim: 0.42 }).band('clerestory', 1, 34, 23, { dim: 0.48 }).band('clerestory', 80, 118, 23, { dim: 0.48, dx: 70 }).band('clerestory', 35, 79, 19, { dim: 0.55, dx: 30 });
    K.prop('large/orrery', 79, 48).prop('large/chained_reading_desk', 14, 48).prop('large/chained_reading_desk', 106, 48, { flip: true }).prop('bgobj/sorting_table', 30, 48, { dim: 0.2 }).prop('reading_bench', 24, 48).prop('reading_bench', 113, 48)
      .prop('lectern_oak', 6, 23).prop('bookcase_glazed', 112, 23).prop('globe_floor', 92, 23).prop('lamp_standard', 44, 48).prop('lamp_standard', 91, 48, { flip: true }).prop('open_book_floor', 66, 48).prop('spectacles_floor', 20, 48).prop('extras/newel', 71, 48);
    K.candles(48, 8, 40, 92, 114); K.candles(23, 12, 28, 90, 108); K.candles(36, 52); trap(r, 97);
    K.foe('folio', 44, 9).foe('folio', 76, 9).foe('scribe', 104, 23).foe('inkblot', 30, 48);
    r.scen = { type: 'vigil', title: 'THE READING ROOM WAKES', text: 'THE DOORS ARE SEALED. STAND UNTIL THE BOOKS ARE STILL.', time: 2100, pool: ['folio', 'folio', 'inkshade', 'inkblot', 'folio'], points: [P(12, 48), P(60, 14), P(106, 48), P(40, 30), P(82, 30), P(60, 48)], max: 5, every: 70 };
  },
  // The Index: three screens of card cabinets with their drawers out. It is laid as an ambush.
  stacks_22(r, K) {
    L(K, 'boards_pages', 'plaster_strapwork'); K.air(1, 2, 118, 22);
    K.solid(24, 20, 34, 22).solid(20, 22, 23, 22).solid(54, 19, 66, 22).up(50, 22, 4, 22).down(67, 19, 4, 22).solid(90, 20, 100, 22).solid(101, 22, 104, 22);
    vice(K, 57, 19);   // an iron stair off the cabinet tops: the way up into the Reading Room's floor
    K.wall('silk_bays_pilasters', 0, 0, 119, 24).band('card_wall', 1, 118, 23, { dim: 0.45 });
    K.prop('large/card_catalogue_bank', 12, 23).prop('large/periodical_rack', 110, 23).prop('pigeonhole_cabinet', 29, 20).prop('standing_desk', 60, 19).prop('step_ladder', 46, 23).prop('waste_basket', 72, 23).prop('extras/page_drift', 44, 23).prop('extras/page_scrap', 86, 23).prop('display_case', 95, 20);
    for (const x of [14, 44, 106]) K.hang('hang_lamp_brass', x, 2);
    K.candles(23, 8, 44, 74, 114);
    K.ent('chest', 65, 19, { item: 'arms', id: r.id });
    K.foe('candlepage', 30, 20).foe('inkblot', 74, 23).foe('folio', 100, 12);
    r.scen = { type: 'ambush', title: 'THE INDEX', text: 'THE DOORS ARE SEALED. EVERY DRAWER HOLDS ONE.', waves: [[at('folio', 20, 12), at('folio', 60, 10), at('folio', 100, 12)], [at('candlepage', 12, 23), at('scribe', 60, 19), at('candlepage', 108, 23)], [at('armoire', 30, 20, { elite: true }), at('folio', 80, 12)]] };
  },
  // The Celestial Stacks: under the painted heavens, two storeys and three screens. A gallery at either end and the arms
  // of the orrery to cross by; the Reading Glass lies beyond the east gallery, and it is watched.
  stacks_23(r, K) {
    L(K, 'glyph_tiles', 'celestial_vault'); r.skin.depth = 4;   // (the stair's foot and its newel pier are slate through, never a slab of the painted sky)
    K.air(1, 2, 118, 47).solid(1, 23, 40, 24).solid(79, 23, 118, 24); vice(K, 17, 23); trap(r, 17);
    K.plat(46, 51, 22, 'orrery_beam').plat(57, 62, 20, 'orrery_beam').plat(68, 73, 24, 'orrery_beam');
    for (const [a, b, y] of [[46, 51, 22], [57, 62, 20], [68, 73, 24]]) hungBy(K, a, b, y, BRASS);   // a rod at each end of each arm
    K.pole(71, 44, 48, BRASS).pole(75, 44, 48, BRASS).pole(66, 40, 48, BRASS).pole(70, 40, 48, BRASS);   // the globe racks stand on their own legs, side by side   // the orrery's arms, each at its own height
    K.down(41, 23, 13).solid(53, 36, 64, 37).up(41, 47, 12).plat(71, 75, 44, 'globe_rack').plat(66, 70, 40, 'globe_rack');   // one flight to the machine's landing; its rings are the way on down
    K.wall('spines_folios', 0, 0, 119, 49, 0.78).band('celestial_wall', 1, 118, 48, { dim: 0.42 }).band('skylight_iron', 1, 40, 23, { dim: 0.5 }).band('skylight_iron', 79, 118, 23, { dim: 0.5, dx: 60 });
    K.prop('bgobj/giant_globe', 100, 48, { dim: 0.12 }).prop('bgobj/armillary', 26, 48, { dim: 0.12 }).prop('large/orrery', 60, 36).prop('globe_celestial', 8, 48).prop('atlas_stand', 37, 48).prop('hourglass_frame', 90, 23).prop('stone_owl', 114, 23).prop('telescope_tripod', 32, 23)
      .prop('lamp_standard', 112, 48).hang('star_mobile', 30, 2).hang('star_mobile', 96, 2);
    K.candles(48, 12, 36, 84, 110); K.candles(23, 30, 84, 108);
    K.foe('inkshade', 60, 14).foe('folio', 30, 36).foe('scribe', 96, 23);
    r.scen = { type: 'sigils', title: 'THE WARDENS OF THE GLASS', text: 'THE STAR LAMPS WARD THE ASTROLOGER. BREAK THEM, THEN CUT HER DOWN.', note: 'BREAK THE STAR LAMPS', killNote: 'CUT HER DOWN', won: 'THE GLASS IS UNWATCHED',
      mark: { kind: 'astrologer' }, spots: [P(98, 23)], stones: [P(63, 36), P(26, 48), P(92, 48)], ref: 'scenery/floor_lantern', hp: 3, guard: [at('folio', 60, 14)], pool: ['folio', 'folio', 'inkshade'], points: [P(50, 14), P(72, 14), P(30, 36), P(100, 40)], max: 2, every: 170 };
  },
  // The Clock Landing: a small landing over the iron spiral. One of its case clocks is not keeping time.
  stacks_24(r, K) {
    L(K, 'runner_worn', 'plaster_strapwork'); K.air(1, 2, 38, 22).solid(1, 2, 7, 8); trap(r, 17);
    K.wall('silk_bays_pilasters').band('leather_panels', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/clock_bay', 10, 23, { dim: 0.12 }).prop('bureau', 13, 23).prop('wall_clock', 26, 16).prop('round_stool', 17, 23);
    K.candles(23, 6, 35);
    // A low plan chest and the catalogue shelf reach the clock weights.
    const oak = ['#170d10', '#653c22', '#8a5a30', '#45271a', '#170d10'];
    K.pole(23, 19, 23, oak).pole(29, 19, 23, oak).pole(16, 16, 23, oak).pole(20, 16, 23, oak);
    K.plat(23, 29, 19, 'plan_chest').plat(16, 20, 16, 'scroll_cubbies')
      .prop('lectern_oak', 18, 16);
    K.foe('caseclock', 26, 23);
  },
  // The Archivist's Stair: the way to him. Quiet: a gallery deck with a stair-well, his door east of it and the last font
  // beside it; below, the false wall of the Laboratory.
  stacks_25(r, K) {
    L(K, 'tooled_leather_floor', 'plaster_strapwork'); K.air(1, 2, 38, 47).solid(1, 23, 14, 23).solid(20, 23, 38, 23);
    K.down(15, 23, 13).solid(24, 36, 38, 37).up(12, 47, 12);
    K.wall('silk_bays_pilasters', 0, 0, 39, 49).band('portrait_row', 1, 38, 23, { dim: 0.48 }).band('chained_press', 1, 38, 48, { dim: 0.48 });
    K.prop('lamp_standard', 36, 23).prop('bookcase_tall', 5, 23).prop('stone_owl', 36, 36).prop('dust_sheet', 32, 48).prop('extras/gallery_post', 14, 23).prop('extras/gallery_post', 20, 23);
    K.candles(23, 8); K.candles(48, 10, 30);
    K.ent('save', 28, 23, { id: r.id }).ent('chest', 6, 48, { item: 'gold', id: r.id });
  },
  // The Iron Tiers: three storeys of the iron stacks, each deck reached its own way: a ladder flight, the book-lift, a
  // flight back, the case-tops. Books fly loose between the tiers; the font is at the top.
  stacks_26(r, K) {
    L(K, 'gallery_slot_plate', 'skylight_iron_glass'); K.air(1, 2, 38, 72).solid(20, 23, 38, 24);
    const D = 'iron_truss_walk';
    K.up(8, 72, 11).plat(19, 38, 62, D);                                     // a rolling ladder's flight to the first deck
    K.up(29, 61, 6).plat(35, 38, 56).down(32, 50, 6).plat(1, 31, 50, D); r.stairLands = [[35, 38, 56]];   // up the open east bay to the second: two flights turning on a landing against the east wall
    K.down(10, 38, 12).plat(1, 9, 38, D);                                    // a flight back west to the third, a short one
    K.up(5, 37, 15).plat(1, 14, 23, D);   // a last flight east to the floor where the font is; the top deck runs out over it toward that floor   // the top deck's west end: the door through to the Celestial Stacks' floor      // and case-tops to the floor where the font is
    K.wall('brick_alcoves', 0, 0, 39, 74).band('iron_tiers', 1, 38, 73, { dim: 0.45 }).band('iron_tiers', 1, 38, 50, { dim: 0.48, dx: 100 }).band('iron_tiers', 1, 38, 31, { dim: 0.5, dx: 200 });
    K.pole(20, 62, 73, IRON).pole(37, 62, 73, IRON).pole(31, 50, 62, IRON).pole(9, 38, 50, IRON).pole(14, 2, 23, IRON);   // every deck's free end is carried: stanchions deck to deck, the top one hung from the roof
    K.prop('step_ladder', 30, 73).prop('book_stack_strapped', 24, 62).prop('lamp_standard', 34, 23).prop('bookcase_narrow', 26, 23).prop('step_stool', 2, 38).prop('book_heap_low', 14, 50);
    K.candles(73, 6, 34); K.candles(23, 30);
    K.ent('chest', 4, 50, { item: 'gold', id: r.id });
    K.foe('folio', 28, 67).foe('folio', 16, 56).foe('lanternghost', 22, 44);
  },
  // The Portrait Passage: a short hall of sitters, one of whom is watching, and a chair that walks.
  stacks_27(r, K) {
    L(K, 'runner_worn', 'plaster_strapwork'); K.air(1, 2, 38, 22);
    K.wall('silk_bays_pilasters').band('portrait_row', 1, 38, 23, { dim: 0.42 });
    K.prop('chaise', 10, 23).prop('tripod_table', 30, 23).prop('extras/pier_oak', 20, 23).hang('hang_lamp_green', 12, 2).hang('hang_lamp_green', 28, 2);
    K.candles(23, 6, 34);
    K.foe('chair', 24, 23); K.sentry('portrait', 14, 17);
    K.foe('twinregent', 16, 23);   // a regent of the sitters' line still stands under their portraits, mid-hall, clear of both doors
  },
};
// the plan's own small rooms, shelved
const DRESS = {
  save: (K) => L(K, 'tooled_leather_floor').wall('silk_bays_pilasters').band('window_seats', 1, 38, 23, { dim: 0.45 }),
  warp: (K) => L(K, 'glyph_tiles', 'celestial_vault').wall('brick_alcoves', 0, 0, 39, 24).band('record_vault', 1, 38, 23, { dim: 0.5 }),
  relic: (K, r) => (r.gives === 'glass' ? L(K, 'compass_inlay', 'celestial_vault').wall('spines_folios', 0, 0, 39, 24, 0.78).band('celestial_wall', 1, 38, 23, { dim: 0.42 }).prop('bgobj/orrery', 20, 23, { dim: 0.3 }).hang('star_mobile', 20, 2)
    : L(K, 'tooled_leather_floor').wall('silk_bays_pilasters').band('record_vault', 1, 38, 23, { dim: 0.48 }).prop('extras/post_spiral', 8, 23).prop('extras/post_spiral', 31, 23)),
  secret: (K) => L(K, 'boards_pages', 'sooted_beam_grid').wall('brick_alcoves', 0, 0, 39, 24).band('heaped_archive', 1, 38, 23, { dim: 0.5 }).prop('extras/web_corner', 3, 6).prop('dust_sheet', 30, 23),
  vest: (K) => L(K, 'boards_pages', undefined, 'brick_alcoves').wall('silk_bays_pilasters', 0, 0, K.W - 1, K.H - 1).band('nave_arcade', 1, K.W - 2, 23, { dim: 0.45 }).prop('extras/door_frame', K.W / 2, 23).prop('extras/lintel', K.W / 2, 17).prop('lamp_standard', 8, 23).prop('lamp_standard', K.W - 8, 23, { flip: true }),
  boss: (K) => L(K, 'compass_inlay', 'coffered_bosses').wall('silk_bays_pilasters', 0, 0, K.W - 1, K.H - 1, 0.76).band('gallery_tiers', 1, K.W - 2, K.H - 2, { dim: 0.45 }).band('bay_ranks', 1, K.W - 2, K.H - 18, { dim: 0.55 }).band('clerestory', 1, K.W - 2, K.H - 32, { dim: 0.6 }).platKind('hung_shelf')
    .prop('bgobj/archivist_throne', K.W / 2, K.H - 2, { dim: 0.2 }).prop('extras/pier_oak', 4, K.H - 2).prop('extras/pier_oak', K.W - 4, K.H - 2).prop('lamp_standard', 8, K.H - 2).prop('lamp_standard', K.W - 8, K.H - 2, { flip: true }),
};
// the Archivist's two shelves stand on oak posts
const shelfPosts = (K) => K.pole(8, K.H - 9, K.H - 2, OAKP).pole(16, K.H - 9, K.H - 2, OAKP).pole(K.W - 20, K.H - 7, K.H - 2, OAKP).pole(K.W - 11, K.H - 7, K.H - 2, OAKP);

export function buildStacks(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  buildRoom(r);
  // the Archivist's own ground: two hung shelves at two heights, the middle of his hall open
  if (!alternate && r.kind === 'boss') { for (let y = 2; y < r.h - 2; y++) for (let x = 1; x < r.w - 1; x++) if (r.g[y * r.w + x] === T.PLAT) r.g[y * r.w + x] = T.AIR; r.plat(8, 16, r.h - 9); r.plat(r.w - 20, r.w - 11, r.h - 7); r.ents = r.ents.filter((e) => e.type !== 'candle' || r.at(Math.floor(e.x / TILE), Math.round(e.y / TILE)) !== T.AIR); }
  if (DRESS[r.kind]) { const K = kit(r); DRESS[r.kind](K, r); if (!alternate && r.kind === 'boss') shelfPosts(K); }
}
// The Long Library's own changes to the castle's plan: the Iron Tiers lead on from their top deck into the Celestial
// Stacks (a second loop that passes the hub by), the Index climbs its hung drawers into the Reading Room over it, and
// the Iron Spiral's balcony opens on the Celestial Stacks' lower floor.
export function planStacks({ join }) {
  join('stacks_23', 40, -2, 'stacks_26', 41, -2);
  join('stacks_22', 40, 2, 'stacks_21', 40, 1, { hx: 17 });
  join('stacks_1x', 37, -2, 'stacks_23', 38, -2);
}
