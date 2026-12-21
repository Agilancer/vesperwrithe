// The Tanners' Steps of Phobos, laid out whole by hand (its plan too: `layTanners`). The dyers' and tanners' hill under
// the lock: Skein Lane at its head (the hub), the Great Steps down the hillside, the drying lofts beside them and the
// gate to Dukes' Row under those; at the hill's foot the Dye Culvert, the bark mill and the lime yard over it, the
// Woad Pits and the dyers' cellar under it, and the Watch's guard room before the Dye Works yard where the Lantern
// Provost stands. His strongroom opens on the Watch's back stair, up behind its grille to the Dukes' gate.
// Rubble terraces, dye, hides. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/TANNERS_ART.md.
import { TILE, T } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const RUNG = 'tnp_loft_gallery', BOARD = 'tnp_pit_lid', STONE = ['#a8acb4', '#7c808c', '#54586a', '#34374a', '#1c1d2a'];
const RAIL = ['#1c1d2a', '#4a382c', '#7a6048', '#4a382c', '#2a2024', '#1c1d2a'], CHAIN = ['#34374a', '#a8acb4', '#34374a'];
const B = (K, floor = 'tn_step_flags', ceil = 'tn_ceil_louvre_roof', fill = 'tn_terrace_rubble') => K.skin(fill, floor, ceil, 2, 0.26).fog('#0c0a10').tone(0.7, STONE, true);
const yard = (r, K, floor = 'tn_step_flags', fill = 'tn_terrace_rubble') => { K.skin(fill, floor, 'tn_ceil_louvre_roof', 2, 0.26).tone(0.7, STONE, true); r.outdoor = true; return K; };
const night = (K, mid = 'par_sil_castle', near = 'par_sil_lofts') => K.par(mid, 0.16, 56, { ground: '#0c0a10' }).par(near, 0.45, 20, { dim: 0.42, ground: '#0c0a10' });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = BOARD, y = r.h - 2) => { r.pl[x0 + ',' + y] = kind; };
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
const lip = (K, hx) => K.plat(hx, hx + 1, 2, RUNG);
function ladder(K, hx, from, top = 2) { K.pole(hx + 0.75, top, from, RAIL).pole(hx + 3.4, top, from, RAIL); for (let y = from - 3; y >= top + 3; y -= 3) K.plat(hx + 1, hx + 3, y, RUNG); if (top === 2) lip(K, hx + 1); }
const back = (K, k, strip, dim, W = 40, H = 25, foot = H - 2) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, foot, { dim: 0.5 }).wall(k, 0, 0, W - 1, foot - 8, dim, 1);
// a pit of woad liquor: dug between x0 and x1 from the kerb's row y0 down to the room's floor, the liquor two rows under the kerb
const pit = (r, K, x0, x1, y0, y1 = r.h - 3, top = y0 + 2) => { K.air(x0, y0, x1, y1); (r.liquids = r.liquids || []).push({ kind: 'water', x0, y0: top, x1, y1 }); };
// the culvert's channel: one row of spent dye, waded
const channel = (r, K, x0, x1, y = r.h - 2) => { K.air(x0, y, x1, y); (r.liquids = r.liquids || []).push({ kind: 'water', wade: true, x0, y0: y, x1, y1: y }); };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the lock's gatehouse under the
// Wharf's Sluice Stair (tanners_1), the hub (tanners_2) and the room before the gate to Dukes' Row (tanners_3). Map
// cells x -23..-14, y 9..13. Rooms are made in this order, so their names do not move.
export function layTanners({ A, room, join }) {
  const steps = room(-17, 10, 2, 2), lofts = room(-15, 10, 2, 1), culv = room(-21, 11, 4, 1), mill = room(-20, 10, 2, 1), lime = room(-22, 10, 2, 1), pits = room(-22, 12, 3, 1), cellar = room(-19, 12, 2, 1), watch = room(-18, 13, 1, 1), stair = room(-14, 12, 1, 2);   // 4 5 6 7 8 9 a b c
  const arena = room(-17, 13, 2, 1, 'boss'), relic = room(-15, 13, 1, 1, 'relic', { side: 'W', gives: A.gives });                                                                                                                                              // d e
  const warp1 = room(-19, 9, 1, 1, 'warp', { side: 'E' }), save1 = room(-22, 11, 1, 1, 'save', { side: 'E' }), warp2 = room(-15, 11, 1, 1, 'warp', { side: 'E' }), save2 = room(-19, 13, 1, 1, 'save', { side: 'E' });                                          // f g h i
  const s1 = room(-23, 12, 1, 1, 'secret', { side: 'E', gate: 'dark', prize: 'life' }), s2 = room(-17, 12, 1, 1, 'secret', { side: 'W', gate: 'grate', prize: 'arms' }), s3 = room(-18, 10, 1, 1, 'secret', { side: 'W', gate: 'fake', prize: 'mana' });      // j k l
  const vest = { id: 'tanners_1' }, hub = { id: 'tanners_2' }, gate = { id: 'tanners_3' };
  Object.assign(A, { arena, relic, approach: watch, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the head of the hill: the lock's wayring, Skein Lane, the Great Steps under it and the lofts beside them, the Dukes' gate under the lofts
  J(warp1, -19, 9, vest, -18, 9); J(hub, -16, 9, steps, -16, 10, { hx: 20 }); J(hub, -14, 9, lofts, -14, 10, { hx: 20 }); J(steps, -16, 10, lofts, -15, 10);
  J(lofts, -14, 10, gate, -14, 11, { hx: 6 }); J(warp2, -15, 11, gate, -14, 11);
  // the foot of the hill: the culvert west from the Steps' foot, the font at its end, the mill and the lime yard over it
  J(culv, -18, 11, steps, -17, 11); J(save1, -22, 11, culv, -21, 11); J(lime, -21, 10, culv, -21, 11, { hx: 20 }); J(mill, -19, 10, culv, -19, 11, { hx: 12 }); J(lime, -21, 10, mill, -20, 10); J(mill, -19, 10, s3, -18, 10);
  // under the culvert: the Woad Pits, the dyers' cellar, the Watch's guard room and the Provost's yard
  J(culv, -21, 11, pits, -21, 12, { hx: 30 }); J(s1, -23, 12, pits, -22, 12, { fa: 18, fb: 18 }); J(pits, -20, 12, cellar, -19, 12, { fa: 18, fb: 18 }); J(culv, -19, 11, cellar, -19, 12, { hx: 26 }); J(cellar, -18, 12, s2, -17, 12); J(cellar, -18, 12, watch, -18, 13, { hx: 20 });
  J(save2, -19, 13, watch, -18, 13); J(watch, -18, 13, arena, -17, 13); J(arena, -16, 13, relic, -15, 13);
  // the short way on: the strongroom opens on the Watch's back stair, up behind its grille to the Dukes' gate
  J(relic, -15, 13, stair, -14, 13); J(gate, -14, 11, stair, -14, 12, { hx: 33 });
}

const ROOM = {
  // Skein Lane: the hub, the head of the hill. The lane climbs over a dye-house terrace under the skein poles and
  // falls again; the Great Steps' hatch west, the lofts' hatch east, a loft gallery over that with what a dyer left.
  // The first of the Lantern Watch walks the terrace alone.
  tanners_2(r, K) {
    yard(r, K, 'tn_dye_setts', 'tn_terrace_rubble'); K.air(1, 0, 118, 22); trap(r, 20); trap(r, 100);
    K.solid(44, 20, 76, 22).up(41, 22, 3, 22).down(77, 20, 3, 22);
    K.solid(84, 20, 86, 22).plat(88, 98, 17, 'tnp_loft_gallery').pole(88.3, 17, 23, RAIL).pole(98.4, 17, 23, RAIL);
    night(K, 'par_sil_castle', 'par_sil_skeins');
    K.wall('tn_terrace_rubble', 0, 0, 5, 24).wall('tn_terrace_rubble', 114, 0, 119, 24);
    K.prop('bgobj/tnb_drying_loft', 30, 23, { dim: 0.35 }).prop('bgobj/tnb_cistern_tower', 106, 23, { dim: 0.4 }).prop('bgobj/tnb_boiler_house', 60, 20, { dim: 0.4 }).prop('large/lg_skein_gantry', 52, 20, { dim: 0.1 })
      .prop('sf_skein_horse', 66, 20).prop('sf_madder_rack', 72, 20).prop('sf_skein_baskets', 36, 23).prop('sf_watch_lantern', 10, 23).prop('sf_watch_lantern', 110, 23).prop('sf_curfew_board', 14, 23).prop('sf_indigo_board', 92, 23)
      .prop('sf_paddle_cistern', 80.5, 23).prop('sf_alum_jars', 94, 17).prop('sx_dye_dish', 48, 20).prop('sf_fleece_hurdle', 108, 23).prop('extras/ex_terrace_pier', 43.5, 23).prop('extras/ex_terrace_pier', 77, 23);
    K.ent('sign', 16, 23, { text: 'THE TANNERS\' STEPS. THE LANTERN WATCH KEEPS THEM. CURFEW AT THE DUSK BELL.' }).ent('sign', 28, 23, { text: 'THE GREAT STEPS.' }).ent('sign', 106, 23, { text: 'THE DRYING LOFTS.' }).ent('brazier', 34, 23)
      .ent('vessel', 96, 17, { what: 'mana', id: r.id });
    K.foe('watchman', 60, 20);
  },
  // Before the gate to Dukes' Row: a currier's shop the Watch has taken for its post. The lofts' ladder, the gate
  // east, the wayring west, and the hatch of the Watch's back stair (its grille is seen from below). A garrotter
  // waits in the shop, alone.
  tanners_3(r, K) {
    B(K, 'tn_dye_setts', 'tn_ceil_watch_beams', 'tn_watch_planking'); K.air(1, 2, 38, 22); ladder(K, 6, 23); trap(r, 33);
    back(K, 'tn_watch_planking', 'par_currier_lane');
    K.prop('large/lg_currier_bench', 20, 23, { dim: 0.1 }).prop('sf_last_stand', 28, 23).prop('sf_leather_rolls', 13, 23).prop('sw_green_banner', 30, 14).prop('sw_strop_hook', 16, 16).prop('sw_watch_board', 24, 15).prop('extras/ex_watch_chalk', 36, 17);
    K.candles(23, 12, 31);
    K.ent('sign', 30, 23, { text: 'THE GATE TO DUKES\' ROW. THE WATCH\'S BACK STAIR IS UNDER THIS FLAP.' });
    K.foe('garrotter', 19, 23);
  },
  // The Great Steps: the hillside, two storeys of it. From Skein Lane's hatch on the top terrace (the lofts' door
  // east), a flight down to the middle terrace, a second (open) down to the hill's foot and the culvert's
  // door; under the middle terrace the tanners' store, run on under the hill on two piers to what they left at its end. A watchman keeps the top terrace, the first blood acolyte the middle one.
  tanners_4(r, K) {
    r.stairKeep = [[48, 12, 56, 24]];   // the stair up keeps off the watch post
    r.calm = [[1, 40, 28, 48]];         // nothing waits where the second flight lands, nor inside the culvert's door: the store's fight is chosen
    yard(r, K, 'tn_step_flags', 'tn_terrace_rubble'); K.air(1, 0, 78, 47);
    K.solid(46, 23, 78, 47).solid(45, 24, 45, 47).solid(64, 0, 78, 3); ladder(K, 60, 23);   // the top terrace, Skein Lane's arch over the ladder's head
    K.up(34, 34, 12, 40).solid(19, 35, 33, 40);                     // the first flight, the middle terrace, the second flight (open: the undercroft runs under it)
    K.air(7, 41, 70, 47).up(6, 47, 13).solid(60, 45, 70, 47).up(57, 47, 3, 47);                                                         // the undercroft under the middle terrace: the tanners' store
    night(K, 'par_sil_stairhill', 'par_sil_lanterns');
    K.wall('tn_terrace_rubble', 0, 0, 5, 49).wall('tn_terrace_rubble', 74, 0, 79, 49).wall('tn_tanbark_stack', 7, 41, 70, 47, 0.72);
    K.prop('bgobj/tnb_watch_house', 64, 23, { dim: 0.35 }).prop('bgobj/tnb_stepped_terrace', 28, 35, { dim: 0.45 }).prop('large/lg_watch_post', 52, 23, { dim: 0.1 }).prop('sf_terrace_rail', 48, 23).prop('sf_curfew_board', 66, 23)
      .prop('sf_watch_lantern', 76, 23).prop('sf_watch_lantern', 21, 35).prop('sf_hide_horse', 30, 35).prop('sf_hide_bundles', 26, 48).prop('sf_stone_tub', 34, 48).prop('sf_leather_rolls', 20, 48).prop('sx_nosing_kerb', 5, 48).prop('sf_watch_lantern', 4.5, 48)
      .prop('extras/ex_terrace_pier', 46, 48).prop('extras/ex_terrace_pier', 55, 48).prop('extras/ex_terrace_pier', 64, 45).prop('sf_hide_bundles', 51, 48).prop('sf_liquor_crock', 61.5, 45).prop('sf_peg_bin', 40, 48).prop('extras/ex_lime_bloom', 40, 42).prop('extras/ex_liquor_tide', 69, 45);
    // the hill's face: plain rubble shored by a buttress over each of the store's piers, the terrace's gutter and a waste spout down it
    for (const x of [46, 55, 64, 73]) K.prop('extras/ex_buttress_col', x, 41, { layer: 'front', dim: 0.3 });
    K.prop('extras/ex_lead_gutter', 60, 28, { layer: 'front' }).prop('sw_waste_spout', 50.5, 31, { layer: 'front' });
    K.ent('sign', 58, 23, { text: 'THE GREAT STEPS. THE DYE WORKS AND THE WATCH HOUSE ARE AT THE FOOT OF THE HILL.' }).ent('chest', 68, 45, { item: 'gold', id: r.id });   // on the dock at the store's far end, under the hill
    K.candles(48, 30).candles(45, 66);
    K.foe('rackwalker', 69, 23);
    K.foe('watchman', 50, 23).foe('bloodacolyte', 26, 35);
  },
  // The drying lofts: beside the Steps' head, under Skein Lane's east hatch. Hides over the poles, Skein Lane's ladder lands on the high loft by what
  // was hidden there, a hoist cradle and a gallery the way down; the flap down to the Dukes' gate. A blood acolyte
  // reads by the drying lamps; put them out the first time through.
  tanners_5(r, K) {
    B(K, 'tn_salt_flags', 'tn_ceil_loft_hides', 'tn_loft_louvres'); K.air(1, 2, 78, 22); ladder(K, 60, 14); trap(r, 46);
    K.plat(34, 44, 20, 'tnp_loft_gallery').pole(34.3, 20, 23, RAIL).pole(44.4, 20, 23, RAIL); hung(K, 47, 51, 17, 'tnp_hoist_cradle'); K.plat(54, 66, 14, 'tnp_louvre_balcony').pole(54.2, 2, 14, CHAIN);   // Skein Lane's ladder lands on the high loft, its free end slung from the roof
    back(K, 'tn_loft_louvres', 'par_loft_row', undefined, 80);
    K.prop('sf_hide_horse', 14, 23).prop('sf_hide_bundles', 26, 23).prop('sf_leather_rolls', 54, 23).prop('sf_peg_bin', 72, 23).prop('large/lg_hide_frame', 68, 23, { dim: 0.1 }).prop('sw_hides_pegs', 40, 14).prop('sw_tally_slate', 74, 17)
      .hang('sc_hide_pole', 16, 2).hang('sc_gin_wheel', 30, 2).hang('sc_hide_pole', 54, 2).hang('sc_watch_lantern', 70, 2).prop('extras/ex_salt_patch', 34, 23).prop('extras/ex_loft_post', 42, 23);
    K.candles(23, 6, 30, 52, 74); K.candles(20, 40); K.candles(14, 56);
    K.ent('chest', 64, 14, { item: 'arms', id: r.id });
    K.foe('bloodacolyte', 22, 23);
    r.scen = { type: 'snuff', title: 'THE DRYING LAMPS', text: 'THE WATCH COUNTS THE HIDES BY THESE LAMPS. PUT OUT EVERY ONE.', pool: ['watchman'], points: [P(12, 23), P(28, 23), P(70, 23)], max: 3, every: 110 };
  },
  // The Dye Culvert: the foot of the hill. The outfall's housing to climb over, then the channel of spent dye (waded,
  // or crossed on its plank bridge) and a second by the hide yard. The lime yard's ladder and the pits' flap at the
  // west end by the font, the bark mill's ladder and the cellar's flap in the middle. The first bone witch stands alone by the hide
  // frames at its east end; the plague dead get up out of the spent bark past the channel.
  tanners_6(r, K) {
    yard(r, K, 'tn_tanbark_mulch', 'tn_waste_pipes'); K.air(1, 0, 158, 22); ladder(K, 20, 23); ladder(K, 92, 23); trap(r, 30); trap(r, 106);
    K.solid(8, 0, 19, 1).solid(26, 0, 36, 1).solid(80, 0, 91, 1).solid(98, 0, 110, 1);   // the yards over the stairs' heads: their decks, thin enough for a flight to come up through
    K.solid(50, 17, 66, 22).up(44, 22, 6, 22).down(67, 17, 6, 22).plat(70, 80, 15, 'tnp_terrace_coping');   // the outfall's housing; the walk along the outfall's head, from the housing to the mill stair's landing
    K.solid(141, 21, 148, 22).up(139, 22, 2, 22).down(149, 21, 2, 22);   // the hide yard's dock: the bone witch's own ground
    channel(r, K, 74, 88); K.plat(77, 85, 23, 'tnp_culvert_bridge'); channel(r, K, 112, 120); K.plat(115, 117, 23, 'tnp_pit_kerb');   // the bridge and the stone lie flush in the channels
    night(K, 'par_sil_stairhill', 'par_sil_steam');
    K.wall('tn_waste_pipes', 0, 0, 5, 24).wall('tn_waste_pipes', 154, 0, 159, 24);
    for (const x of [12, 31, 84, 103]) K.wall('tn_stepped_buttress', x, 2, x + 1, 22, 0.5);   // the piers the yards overhead stand on
    K.prop('bgobj/tnb_culvert_outfall', 81, 23, { dim: 0.6 }).prop('bgobj/tnb_hide_yard', 128, 23, { dim: 0.3 }).prop('bgobj/tnb_stepped_terrace', 58, 17, { dim: 0.64 }).prop('large/lg_hide_frame', 133, 23, { dim: 0.1 })
      .prop('sf_stone_tub', 109, 23).prop('sf_lime_barrow', 12, 23).prop('sf_leather_buckets', 36, 23).prop('sf_watch_lantern', 8, 23).prop('sf_watch_lantern', 152.5, 23).prop('sf_terrace_rail', 52, 17).prop('sf_liquor_crock', 64, 17)
      .prop('sf_bark_cart', 143.5, 21).prop('sf_hide_bundles', 147, 21).prop('sx_bark_heap', 99, 23).prop('sx_bark_heap', 123, 23).prop('sx_hide_offcut', 137, 23).prop('extras/ex_hair_gutter', 90, 23).prop('extras/ex_kerb_endcap', 73, 23);
    K.ent('sign', 155, 23, { text: 'THE DYE CULVERT. THE FONT IS AT ITS END.' }).ent('sign', 26, 23, { text: 'THE WOAD PITS ARE UNDER THIS FLAP. THE LIME YARD IS UP THE STAIR.' }).ent('sign', 90, 23, { text: 'THE BARK MILL.' }).ent('sign', 110, 23, { text: 'THE DYERS\' CELLAR IS UNDER THIS FLAP.' });
    K.foe('gutspool', 13, 23);
    K.foe('bonewitch', 145, 21).foe('plaguedead', 99, 23).foe('plaguedead', 42, 23);
  },
  // The bark mill: over the culvert. Oak bark stacked to the roof, climbed for what the miller kept on top; the lime
  // yard west. A bone witch grinds here.
  tanners_7(r, K) {
    B(K, 'tn_tanbark_mulch', 'tn_ceil_louvre_roof', 'tn_tanbark_stack'); K.air(1, 2, 78, 22); trap(r, 52);
    K.solid(14, 20, 22, 22).solid(23, 17, 32, 22).solid(33, 20, 38, 22).plat(34, 38, 14, 'tnp_loft_gallery').pole(34.3, 14, 20, RAIL).pole(38.4, 14, 20, RAIL);
    back(K, 'tn_terrace_rubble', 'par_bark_mill', 0.68, 80);   // the mill's stone wall: the bark is what stands before it
    K.prop('bgobj/tnb_bark_mill', 54, 23, { dim: 0.3 }).prop('sf_bark_cart', 8, 23).prop('sf_bark_quern', 70, 23).prop('sf_sumac_sack', 48, 23).prop('sx_bark_heap', 18, 20).prop('sx_bark_heap', 66, 23).prop('sf_sumac_sack', 28, 17)
      .hang('sc_bark_bundle', 10, 2).hang('sc_bark_bundle', 48, 2).hang('sc_watch_lantern', 68, 2);
    K.candles(23, 5, 74);
    K.ent('vessel', 36, 14, { what: 'life', id: r.id });
    K.foe('bonewitch', 46, 23);
  },
  // The lime yard: over the culvert's west end. The kiln behind, the lime pits in the yard's middle; the yard wall's flight and the lime burners'
  // box at its head; the bark mill east. The plague dead lie in the slaked lime; an ironsting keeps the kiln's warm side.
  tanners_8(r, K) {
    yard(r, K, 'tn_trodden_clay', 'tn_stepped_buttress'); K.air(1, 0, 78, 22); trap(r, 60);
    K.solid(1, 14, 6, 22).down(7, 14, 9, 22);   // the yard wall's flight up to the lime burners' box (it was three blocks to hop)
    channel(r, K, 34, 37);
    night(K, 'par_sil_steam', 'par_sil_lofts');
    K.wall('tn_stepped_buttress', 0, 0, 5, 24).wall('tn_stepped_buttress', 74, 0, 79, 24);
    K.prop('bgobj/tnb_lime_kiln', 30, 23, { dim: 0.58 }).prop('large/lg_tanning_pits', 49, 23, { dim: 0.1 }).prop('sf_lime_barrow', 22, 23).prop('sx_lime_lump', 27, 23).prop('sx_lime_lump', 58, 23).prop('sf_leather_buckets', 40, 23).prop('sf_watch_lantern', 72, 23)
      .prop('extras/ex_lime_bloom', 4, 12).prop('extras/ex_buttress_col', 18, 23);
    K.ent('chest', 3, 14, { item: 'gold', id: r.id }).ent('sign', 66, 23, { text: 'THE LIME YARD. THE BARK MILL IS EAST.' });
    K.foe('plaguedead', 48, 23);   // in the lime pits
    K.foe('ironsting', 27, 23);   // on the kiln's warm side, west of its channel: well back from the culvert's hatch
  },
  // The Woad Pits: under the culvert. The dye pits are deep: east to the cellar over their lids and a hoist cradle; west,
  // the long pit to the old kerb, what the handlers left there and the Watch's man who keeps it. A blood acolyte
  // holds the east kerb.
  tanners_9(r, K) {
    r.calm = [[34, 8, 61, 17], [79, 8, 99, 17]];   // nothing is stood on what hangs over the liquor
    r.stairKeep = [[79, 2, 99, 17]];                 // the culvert's stair turns west, clear of the lids
    B(K, 'tn_pit_flags', 'tn_ceil_louvre_roof', 'tn_liquor_pit'); K.air(1, 2, 118, 17); ladder(K, 70, 18);
    pit(r, K, 34, 61, 18); pit(r, K, 79, 99, 18);
    hung(K, 82, 85, 17, 'tnp_pit_lid'); hung(K, 88, 91, 16, 'tnp_hoist_cradle'); hung(K, 94, 96, 17, 'tnp_pit_lid');
    hung(K, 54, 56, 16, 'tnp_hoist_cradle'); hung(K, 46, 48, 14, 'tnp_drying_pole_rack'); hung(K, 38, 40, 16, 'tnp_hoist_cradle');   // the long pit: five-tile leaps, cradle to cradle
    back(K, 'tn_liquor_pit', 'par_tannery_hall', undefined, 120, 25, 18);
    K.prop('large/lg_fleshing_beam', 26, 18, { dim: 0.1 }).prop('sf_knife_rack', 63, 18).prop('sf_liquor_crock', 67, 18).prop('sf_hide_bundles', 114, 18).prop('sf_stone_tub', 12, 18).prop('sf_peg_bin', 20, 18).prop('sw_pit_tools', 15, 11)
      .prop('sw_apron_gloves', 66, 11).prop('sw_tally_slate', 106, 12).hang('sc_hide_pole', 22, 2).hang('sc_hide_pole', 110, 2).prop('extras/ex_kerb_endcap', 33, 18).prop('extras/ex_kerb_endcap', 78, 18).prop('extras/ex_liquor_tide', 8, 18).prop('extras/ex_scrape_marks', 30, 18);
    K.candles(18, 4, 66, 74, 116);
    K.ent('chest', 6, 18, { item: 'gold', id: r.id }).ent('sign', 76, 18, { text: 'THE WOAD PITS. THE LIQUOR IS DEEP. KEEP TO THE KERBS AND THE LIDS.' });
    K.foe('watchman', 18, 18).foe('bloodacolyte', 109, 18);
  },
  // The dyers' cellar: the coppers under the steam vault, the skein rack under the culvert's ladder, the pits' door up five steps; the guard
  // room's flap at its east end. The first time through, the Watch shuts it and comes down on him.
  tanners_a(r, K) {
    B(K, 'tn_dye_setts', 'tn_ceil_steam_vault', 'tn_terrace_rubble'); K.air(1, 2, 78, 22).solid(1, 2, 78, 6).air(25, 2, 31, 6); trap(r, 60);
    K.solid(1, 18, 4, 22).down(5, 18, 5, 22);                                     // the pits' door, five steps over the cellar floor
    K.plat(24, 37, 17, 'tnp_skein_rack_top').pole(24.3, 17, 23, RAIL).pole(37.4, 17, 23, RAIL).solid(40, 20, 43, 22); ladder(K, 26, 17);   // the culvert's ladder comes down onto the skein rack; a copper's setting is its step
    back(K, 'tn_dye_render', 'par_dye_cellar', undefined, 80);
    K.prop('large/lg_dye_boiler', 52, 23, { dim: 0.1 }).prop('sf_dye_kettle', 16, 23).prop('sf_paddle_cistern', 70, 23).prop('sf_alum_jars', 30, 23).prop('sf_skein_baskets', 48, 23).prop('sf_cloth_press', 66, 23)
      .prop('sw_dye_swatches', 58, 15).prop('sw_skein_pole', 14, 13).hang('sc_skein_pole', 40, 7).hang('sc_ladle_rack', 48, 7).prop('extras/ex_splash_band', 64, 20).prop('extras/ex_boiler_soot', 54, 12);
    K.candles(23, 12, 74); K.candles(17, 32);
    K.ent('vessel', 35, 17, { what: 'mana', id: r.id });
    // A drying rack gives the east door another approach above the drain.
    K.plat(55, 59, 20, 'tnp_drying_pole_rack').pole(55.2, 20, 23, RAIL).pole(59.1, 20, 23, RAIL)
      .prop('sf_alum_jars', 58, 20);
    K.foe('watchman', 50, 23).foe('bonewitch', 68, 23);
    r.scen = { type: 'ambush', title: 'THE CELLAR IS SHUT', text: 'THE WATCH HAS BARRED THE DYERS\' CELLAR. PUT DOWN ALL WHO COME.', waves: [[at('watchman', 14, 23), at('watchman', 50, 23)], [at('bloodacolyte', 48, 23), at('watchman', 14, 23)], [at('watchman', 16, 23, { elite: true }), at('bonewitch', 72, 23), at('watchman', 54, 23)]] };
  },
  // The Watch's guard room: quiet. Under the cellar's flap; the font west, the Dye Works yard east.
  tanners_b(r, K) {
    r.stairKeep = [[31, 8, 35, 13]];   // the stair up keeps off the green banner
    B(K, 'tn_step_flags', 'tn_ceil_watch_beams', 'tn_watch_planking'); K.air(1, 2, 38, 22); ladder(K, 20, 23);
    back(K, 'tn_watch_planking', 'par_watch_house');
    K.prop('sf_curfew_board', 31, 23).prop('sw_watch_board', 12, 16).prop('sw_green_banner', 33, 14).prop('sf_watch_lantern', 8, 23).prop('sf_leather_rolls', 14, 23).prop('extras/ex_watch_chalk', 27, 17);
    K.candles(23, 5, 35);
    K.ent('sign', 28, 23, { text: 'THE DYE WORKS YARD. THE PROVOST OF THE LANTERN WATCH HOLDS IT, AND HIS MEN THE LOFT OVER IT.' });
  },
  // The Watch's back stair: from the Provost's strongroom up one open flight to the flap by the Dukes' gate. The
  // Watch's grille shuts its foot until the Provost's word is had.
  tanners_c(r, K) {
    B(K, 'tn_step_flags', 'tn_ceil_watch_beams', 'tn_terrace_rubble'); K.air(1, 2, 38, 47).solid(6, 2, 6, 42);
    K.solid(33, 25, 38, 47).up(8, 47, 11).plat(19, 21, 37).up(21, 36, 12).solid(22, 44, 32, 47); ladder(K, 33, 25);   // the stair to the pier's head stands free of it, two flights over a landing (it was twenty-five steps at a run), on a stone bench of the Watch's stores under its upper flight, so the floor ends short under it and the flight is walked from its foot
    r.stairLands = [[19, 21, 37]];
    K.plat(11, 15, 35, 'tnp_stair_landing').ent('vessel', 12, 35, { what: 'life', id: r.id });   // a landing off the flight's middle: what pays for the trip down to the grille
    r.bars.push({ kind: 'phobos', look: 'gGarden', needs: 'ph_quiet', text: 'THE WATCH\'S GRILLE. IT OPENS AT THE PROVOST\'S WORD.', x0: 6, y0: 43, x1: 6, y1: 47 }); for (let y = 43; y <= 47; y++) r.bm[y * r.w + 6] = 1;
    K.wall('tn_terrace_rubble', 0, 0, 39, 49, 0.68);
    K.prop('sw_watch_lantern', 12, 40).prop('sw_watch_lantern', 28, 16).prop('sw_watch_board', 20, 40).prop('sf_leather_rolls', 30, 44).prop('sf_peg_bin', 26, 44).prop('sw_green_banner', 10, 14).prop('sw_hides_pegs', 20, 12).prop('sf_curfew_board', 36, 25).prop('extras/ex_watch_chalk', 14, 30).prop('extras/ex_lime_bloom', 26, 36).prop('extras/ex_dye_run_woad', 36, 34);
    K.candles(48, 10); K.candles(44, 28); K.candles(25, 37);
    K.ent('chest', 4.5, 48, { item: 'gold', id: r.id });   // seen through the grille from the stair, had from the strongroom's side
  },
};
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
const plain = (r, K) => { for (const l of r.links) if (l.dir === 'N' && !l.drop) { const x0 = l.i * 40 + l.hx; for (let y = 2; y <= K.H - 4; y++) for (let x = x0 - 3; x <= x0 + 8; x++) if (r.g[y * r.w + x] === 2) r.set(x, y, 0); ladder(K, x0, K.H - 2); } };
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h - 1 && x <= h + 9)) K.solid(x, 2, x, y); };
const DRESS = {
  save: (K, r) => { lowVault(r, K, 9); plain(r, K); back(B(K, 'tn_step_flags', 'tn_ceil_watch_beams', 'tn_watch_planking'), 'tn_watch_planking', r.id.endsWith('g') ? 'par_hide_frames' : 'par_watch_house', 0.6).prop('sf_hide_horse', 8, 23).prop('sw_apron_gloves', 14, 17).prop('sf_liquor_crock', 33, 23); },
  warp: (K, r) => { lowVault(r, K, 8); plain(r, K); back(B(K, 'tn_dye_setts', 'tn_ceil_skein_poles', 'tn_dye_render'), 'tn_dye_render', r.id.endsWith('f') ? 'par_skein_lane' : 'par_currier_lane', 0.6).prop('sw_watch_lantern', 13, 16).prop('sf_skein_baskets', 26, 23); },
  relic: (K, r) => { plain(r, K); back(B(K, 'tn_step_flags', 'tn_ceil_watch_beams', 'tn_watch_planking'), 'tn_watch_planking', 'par_watch_house', 0.6).prop('sf_curfew_board', 6, 23).prop('sw_green_banner', 30, 15); },
  secret: (K, r) => { lowVault(r, K, 11); steps(r, K); back(B(K, 'tn_trodden_clay', 'tn_ceil_loft_hides', 'tn_terrace_rubble'), r.gate === 'dark' ? 'tn_liquor_pit' : 'tn_pegged_hides', r.gate === 'fake' ? 'par_bark_mill' : 'par_dye_cellar', 0.6).prop('sw_hides_pegs', 8, 18).prop('sx_hide_offcut', 33, 23); },
  vest: (K, r) => (lowVault(r, K, r.links.some((l) => l.f < 20) ? 5 : 9), steps(r, K), plain(r, K), back(B(K, 'tn_step_flags', 'tn_ceil_watch_beams', 'tn_stepped_buttress'), 'tn_terrace_rubble', 'par_terraces', undefined, K.W, K.H).prop('sf_watch_lantern', 24, K.H - 2).prop('sf_curfew_board', K.W - 12, K.H - 2)
    .prop('sw_watch_board', 32, 16).prop('sw_waste_spout', K.W - 24, 15).prop('extras/ex_dye_run_madder', 16, 16)),
  boss: (K, r) => {
    night(K);
    const tile=(x,y)=>r.g[y*r.w+x];
    for(let y=3;y<r.h-3;y++)for(let x=1;x<r.w-1;x++){
      if(tile(x,y)!==T.PLAT||tile(x-1,y)===T.PLAT&&tile(x+1,y)===T.PLAT)continue;
      let end=y+1;while(end<r.h-2&&tile(x,end)===T.AIR)end++;
      K.pole(x+.35,y,end,['#150f19','#36222a','#634038','#38232b','#150f19']);
    }
    return K.skin('tn_terrace_rubble', 'tn_dye_setts', 'tn_ceil_louvre_roof', 2, 0.26).tone(0.7, STONE, true).platKind('tnp_stair_landing');
  },
};

export function buildTanners(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);   // the Provost's yard is its own; the plan's rooms are only dressed
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
