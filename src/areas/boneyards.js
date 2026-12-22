// The Bone Yards of Phobos, laid out whole by hand (its plan too: `layBoneyards`). The city's burial ground behind the
// Cinder Quarter: Lych Row (the hub) under the charnel house; the Yew Walk east to the Charnel Gate; over them the
// Terrace of Mausolea, the Pyre House at its end and the Sexton's Bell Tower up to the Warden's lodge and the old yard
// where the Row Warden digs; under them the Bone-Hole and the Old Crypt, and the Charnel Range on its vaults; the
// Sunken Way down the east wall to the Ashwardens' postern over the Barracks. Knapped flint, grave earth, yew, lime.
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/BONEYARDS_ART.md. `inside` is the city's indoor builder.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const RUNG = 'byp_chalk_shelf', BOARD = 'byp_lych_tiebeam', STONE = ['#a8acb4', '#7c808c', '#54586a', '#34374a', '#1c1d2a'];
const RAIL = ['#1c1d2a', '#5c4a3c', '#8a7860', '#5c4a3c', '#30282a', '#1c1d2a'], CHAIN = ['#34374a', '#a8acb4', '#34374a'];
const B = (K, floor = 'by_ledger_floor', ceil = 'by_ceil_charnel_vault', fill = 'by_flint_coursed') => K.skin(fill, floor, ceil, 2, 0.26).fog('#0b0c10').tone(0.7, STONE, true);
const yard = (r, K, floor = 'by_gravel_walk', fill = 'by_flint_coursed') => { K.skin(fill, floor, 'by_ceil_lych_slates', 2, 0.26).tone(0.7, STONE, true); r.outdoor = true; return K; };
const night = (K, mid = 'par_sil_yews', near = 'par_sil_headboards') => K.par(mid, 0.16, 56, { ground: '#0b0c10' }).par(near, 0.45, 20, { dim: 0.42, ground: '#0b0c10' });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = BOARD, y = r.h - 2) => { r.pl[x0 + ',' + y] = kind; };
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
const lip = (K, hx) => K.plat(hx, hx + 1, 2, RUNG);
function ladder(K, hx, from, top = 2) { K.pole(hx + 0.75, top, from, RAIL).pole(hx + 3.4, top, from, RAIL); for (let y = from - 3; y >= top + 3; y -= 3) K.plat(hx + 1, hx + 3, y, RUNG); if (top === 2) lip(K, hx + 1); }
const back = (K, k, strip, dim, W = 40, H = 25, foot = H - 2) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, foot, { dim: 0.5 }).wall(k, 0, 0, W - 1, foot - 8, dim, 1);

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the lych gatehouse off the
// Cinder Quarter (boneyards_1), the hub (boneyards_2), the Charnel Gate's lodge (boneyards_3, east to the Mages' Rise),
// the Ashwardens' postern over the Barracks (boneyards_4) and the yard beside it (boneyards_5). Map cells x -23..-14,
// y -12..-5. Rooms are made in this order, so their names do not move.
export function layBoneyards({ A, room, join }) {
  const yew = room(-17, -9, 3, 1), hole = room(-21, -8, 3, 1), crypt = room(-21, -7, 3, 1), range = room(-18, -8, 4, 2), way = room(-14, -8, 1, 3);   // 6 7 8 9 a
  const terr = room(-17, -10, 3, 1), pyre = room(-14, -11, 1, 2), bell = room(-18, -12, 1, 3), lodge = room(-19, -11, 1, 1);                         // b c d e
  const arena = room(-21, -12, 2, 2, 'boss'), relic = room(-22, -11, 1, 1, 'relic', { side: 'E', gives: A.gives });                                   // f g
  const warp1 = room(-22, -10, 1, 1, 'warp', { side: 'E' }), save1 = room(-22, -8, 1, 1, 'save', { side: 'E' }), warp2 = room(-15, -6, 1, 1, 'warp', { side: 'E' }), save2 = room(-19, -12, 1, 1, 'save', { side: 'E' });   // h i j k
  const s1 = room(-22, -7, 1, 1, 'secret', { side: 'E', gate: 'fake', prize: 'life' }), s2 = room(-17, -12, 1, 1, 'secret', { side: 'W', gate: 'high', prize: 'mana' }), s3 = room(-15, -11, 1, 1, 'secret', { side: 'E', gate: 'dark', prize: 'arms' });   // l m n
  const gate = { id: 'boneyards_1' }, hub = { id: 'boneyards_2' }, charnel = { id: 'boneyards_3' }, post = { id: 'boneyards_5' };
  Object.assign(A, { arena, relic, approach: lodge, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the row: Lych Row, the Yew Walk, the Charnel Gate
  J(hub, -18, -9, yew, -17, -9); J(yew, -15, -9, charnel, -14, -9, { apartA: true });   // the walk's tiers are sheer on the west: its east end is reached the long way round
  // under the row: the Bone-Hole under the charnel house, the Old Crypt under that, both out onto the Charnel Range
  J(hub, -20, -9, hole, -20, -8, { hx: 10 }); J(save1, -22, -8, hole, -21, -8); J(hole, -19, -8, range, -18, -8); J(hole, -19, -8, crypt, -19, -7, { hx: 14 });
  J(crypt, -19, -7, range, -18, -7); J(s1, -22, -7, crypt, -21, -7); J(yew, -17, -9, range, -17, -8, { hx: 12 });
  // the east wall: the Sunken Way from the gate's lodge down past the Range to the postern yard
  J(charnel, -14, -9, way, -14, -8, { hx: 28 }); J(range, -15, -7, way, -14, -7); J(warp2, -15, -6, way, -14, -6); J(way, -14, -6, post, -14, -5, { hx: 8 });
  // over the row: the Terrace of Mausolea, the Pyre House, the Bell Tower, the Warden's lodge and his yard
  J(terr, -15, -10, yew, -15, -9, { hx: 8, apartB: true }); J(terr, -15, -10, pyre, -14, -10); J(s3, -15, -11, pyre, -14, -11); J(bell, -18, -10, terr, -17, -10);
  J(lodge, -19, -11, bell, -18, -11); J(bell, -18, -12, s2, -17, -12); J(save2, -19, -12, lodge, -19, -11, { hx: 14 }); J(arena, -20, -11, lodge, -19, -11); J(relic, -22, -11, arena, -21, -11);
  // the short ways back: the tower's foot drops into Lych Row; the Warden's strongroom drops to the watch loft and its wayring, over the lych gatehouse
  J(bell, -18, -10, hub, -18, -9, { hx: 8, drop: true }); J(relic, -22, -11, warp1, -22, -10, { hx: 28, drop: true }); J(warp1, -22, -10, gate, -22, -9, { hx: 6 });
}

const ROOM = {
  // Lych Row: the hub. In at the lych-gate; the first rows of the dead under their boards; the charnel house in the
  // middle of it on its porch, the bone-hole's flap at the foot of its steps; east, the foot of the Sexton's bell tower
  // (its trap is only ever fallen out of) and the way on under the yews. The first of the risen comes up alone.
  boneyards_2(r, K) {
    yard(r, K, 'by_gravel_walk'); K.air(1, 0, 158, 22);
    K.solid(62, 21, 65, 22).solid(66, 19, 96, 22).solid(97, 21, 100, 22); trap(r, 50);                        // the charnel house's porch, a step at each end
    K.solid(118, 20, 121, 22).plat(124, 136, 17, 'byp_slate_pent').pole(124.3, 17, 23, RAIL).pole(136.3, 17, 23, RAIL);   // the tower's foot: a table tomb and the pent roof of the ringers' door
    night(K, 'par_sil_yews', 'par_sil_headboards');
    K.wall('by_flint_coursed', 0, 0, 5, 24).wall('by_flint_coursed', 154, 0, 159, 24).wall('by_flint_galleted', 120, 0, 140, 24, 0.66);
    K.prop('bgobj/byb_lychgate', 14, 23, { dim: 0.2 }).prop('bgobj/byb_charnel_house', 81, 19, { dim: 0.25 }).prop('bgobj/byb_mortuary_chapel', 40, 23, { dim: 0.4 }).prop('bgobj/byb_watch_tower', 108, 23, { dim: 0.4 }).prop('bgobj/byb_obelisk', 148, 23, { dim: 0.35 })
      .prop('extras/ex_flint_pier', 66.5, 23, { dy: 4 }).prop('extras/ex_flint_pier', 96.5, 23, { dy: 4 })
      .prop('sf_bedhead_board', 26, 23).prop('sf_headboard_mound', 32, 23).prop('sf_roofed_cross', 37, 23).prop('sf_iron_cross', 44, 23).prop('sf_grave_rail', 56, 23).prop('sf_slate_lean', 106, 23).prop('sf_kerb_set', 112, 23)
      .prop('sf_mourning_bench', 72, 19).prop('sf_coffin_stools', 90, 19).prop('sw_fee_board', 77, 16).prop('sf_grave_lantern', 68, 19).prop('sf_grave_lantern', 95, 19).prop('extras/ex_grave_lantern', 22, 23).prop('extras/ex_grave_lantern', 142, 23)
      .prop('extras/ex_kerb_corner', 119.5, 20).prop('sf_dig_tools', 54, 23)
      // the bell tower's foot: quoined corners up its height, a string course over the ringers' pent, their lancets and the dead-bell by their door
      .prop('extras/ex_flint_pier', 120.5, 23, { dy: 0 }).prop('extras/ex_flint_pier', 120.5, 16, { dy: 0 }).prop('extras/ex_flint_pier', 120.5, 9, { dy: 0 }).prop('extras/ex_flint_pier', 140.5, 23, { dy: 0 }).prop('extras/ex_flint_pier', 140.5, 16, { dy: 0 }).prop('extras/ex_flint_pier', 140.5, 9, { dy: 0 })
      .prop('extras/ex_string_course', 124, 11).prop('extras/ex_string_course', 128.5, 11).prop('extras/ex_string_course', 133, 11).prop('extras/ex_string_course', 137, 11)
      .prop('sw_lancet', 126, 9).prop('sw_lancet', 135, 9).prop('sw_hand_bell', 138, 21).prop('extras/ex_flint_moss', 137, 23).prop('sx_clods', 47, 23).prop('sx_turned_bones', 40, 23).prop('extras/ex_spade_scar', 34, 23).prop('extras/ex_clay_smears', 108, 23).prop('extras/ex_flint_moss', 3, 20);
    K.ent('sign', 20, 23, { text: 'LYCH ROW. THE DEAD OF PHOBOS LIE EAST OF THIS GATE. THE LANTERN WATCH KEEPS THE ROWS.' }).ent('sign', 52, 23, { text: 'THE BONE-HOLE.' }).ent('brazier', 60, 23).ent('brazier', 102, 23);
    K.ent('vessel', 130, 17, { what: 'life', id: r.id });   // on the pent roof, in sight from the row
    K.foe('pallchoir', 29, 23);
    K.foe('risen', 38, 23).foe('boneguard', 84, 19).foe('gravehound', 110, 23);
    K.foe('duskrend', 146, 23);   // a duskrend out of the Rookeries hunts the dark end of the row, under the yews
  },
  // The Charnel Gate's lodge: quiet. The Ashwardens' gate east to the Mages' Rise, the fee board, the watch box; the
  // flap of the Sunken Way in its floor.
  boneyards_3(r, K) {
    B(K, 'by_ledger_floor', 'by_ceil_lych_slates', 'by_flint_galleted'); K.air(1, 2, 38, 22).solid(1, 2, 38, 5); trap(r, 28);
    back(K, 'by_flushwork_panels', 'par_lychgate_wall');
    K.prop('large/lg_watch_box', 12, 23, { dim: 0.15 }).prop('sw_fee_board', 20, 12).prop('sw_register_box', 11, 12).prop('sw_watch_lantern', 34, 14).prop('sf_mourning_bench', 22, 23).prop('extras/ex_lettered_lintel', 36, 17);
    K.candles(23, 17, 36);
    K.ent('sign', 24, 23, { text: 'THE CHARNEL GATE. THE SUNKEN WAY GOES DOWN TO THE ASHWARDENS\' POSTERN.' });
  },
  // The postern yard: the foot of the Sunken Way, beside the Ashwardens' postern over the Barracks. One of the old
  // knights lies in its clay.
  boneyards_5(r, K) {
    yard(r, K, 'by_fresh_clay', 'by_flint_galleted'); K.air(1, 2, 38, 22).solid(22, 20, 27, 22); ladder(K, 8, 23);
    night(K, 'par_sil_elms', 'par_sil_lanterns');
    K.wall('by_flint_galleted', 0, 0, 39, 24, 0.62).prop('bgobj/byb_bier_house', 33, 23, { dim: 0.4 });
    K.prop('sf_stone_coffin', 24.5, 20).prop('sf_dig_tools', 32, 23).prop('sf_clay_barrow', 17, 23).prop('sf_turf_stack', 35, 23).prop('sx_spade_cut', 30, 23).prop('extras/ex_clay_smears', 14, 23).prop('extras/ex_crook_lantern', 4, 14)
      .prop('sf_headboard_mound', 19, 23).prop('sf_shoring_ladder', 28.5, 23).prop('sw_bramble', 37, 20).prop('extras/ex_flint_moss', 6, 23).prop('extras/ex_grave_lantern', 21, 23).prop('sx_clods', 26, 20);
    K.ent('vessel', 25, 20, { what: 'mana', id: r.id });
    K.foe('charnelknight', 31, 23);
  },
  // The Yew Walk: the old avenue to the Charnel Gate. A hollow yew at its west end, and a way down inside it to the
  // Range; the grave tiers heaped in the middle of the walk, climbed over, a witch of the yards on their crown and the
  // ladder of the terrace's retaining wall off it.
  boneyards_6(r, K) {
    yard(r, K, 'by_yew_litter', 'by_grave_earth'); K.air(1, 0, 118, 22);
    K.solid(54, 17, 96, 22).down(97, 17, 6, 22); ladder(K, 88, 17); trap(r, 12);   // the tiers' west face is a sheer retaining wall: only ever dropped down
    night(K, 'par_sil_yews', 'par_sil_obelisks');
    K.wall('by_flint_coursed', 0, 0, 5, 24).wall('by_flint_coursed', 114, 0, 119, 24).wall('by_flint_galleted', 82, 0, 98, 16, 0.66, 1).prop('sw_bramble', 96, 10)
      .prop('extras/ex_flint_pier', 82.5, 17, { dy: 0 }).prop('extras/ex_flint_pier', 82.5, 10, { dy: 0 }).prop('extras/ex_flint_pier', 82.5, 3, { dy: 0 }).prop('extras/ex_flint_pier', 98.5, 17, { dy: 0 }).prop('extras/ex_flint_pier', 98.5, 10, { dy: 0 }).prop('extras/ex_flint_pier', 98.5, 3, { dy: 0 })
      .prop('extras/ex_string_course', 85.5, 9).prop('extras/ex_string_course', 95.5, 9).prop('sw_lancet', 85.5, 7)   // the terrace's retaining wall: quoined, a string course broken by the stair, a lancet.prop('bgobj/byb_bier_house', 106, 23, { dim: 0.4 }).prop('bgobj/byb_obelisk', 66, 17, { dim: 0.4 }).prop('extras/ex_flint_pier', 54.5, 23, { dy: 0 });
    K.prop('bgobj/byb_hollow_yew', 14, 23, { dim: 0.25 }).prop('extras/ex_yew_crutch', 23, 23).prop('extras/ex_yew_crutch', 6, 23, { flip: true })
      .prop('sf_yew_stump', 40, 23).prop('sf_wreath_stake', 44, 23).prop('sf_roofed_cross', 58, 17).prop('sf_bedhead_board', 64, 17).prop('sf_iron_cross', 70, 17).prop('sf_headboard_mound', 80, 17).prop('sf_urn_pedestal', 95, 17)
      .prop('sf_grave_rail', 108, 23).prop('sf_grave_lantern', 104, 23).prop('extras/ex_grave_lantern', 46, 23).prop('sx_toppled_board', 74, 17).prop('sx_clods', 62, 17).prop('extras/ex_frost_hollow', 34, 23);
    K.ent('sign', 24, 23, { text: 'THE YEW WALK.' }).ent('sign', 47, 23, { text: 'THE TIERS. CLIMBED FROM THE CHARNEL GATE.' }).ent('chest', 51, 23, { item: 'gold', id: r.id });
    K.foe('gravehound', 34, 23).foe('bonewitch', 76, 17).foe('risen', 66, 17);
    K.foe('pestwarden', 41, 23);   // one of the Charnel Watch walks the avenue under the tiers
  },
  // The Bone-Hole: the charnel house's undercroft, where the rows are emptied to. The coffin loft under the flap and
  // the steps of stacked coffins to it; a low vault east to the Range, the crypt's flap in its floor.
  boneyards_7(r, K) {
    B(K, 'by_ledger_floor', 'by_ceil_charnel_vault', 'by_flint_coursed'); K.air(1, 2, 118, 22).solid(72, 2, 118, 9).solid(1, 2, 26, 9);
    K.solid(34, 20, 37, 22).plat(28, 33, 17, 'byp_ledger_corbels').plat(36, 66, 14, 'byp_charnel_loft').plat(72, 88, 17, 'byp_ledger_corbels'); ladder(K, 50, 14); trap(r, 94);
    K.pole(36.2, 14, 23, RAIL).pole(51.5, 14, 23, RAIL).pole(66.3, 14, 23, RAIL);
    back(K, 'by_ledger_tablets', 'par_charnel_shelves', undefined, 120);
    K.prop('sf_coffin_stack', 35.5, 20).prop('sf_coffin_stack', 44, 14).prop('sf_coffin_upright', 62, 14).prop('sf_coffin_upright', 6, 23).prop('sf_stone_coffin', 16, 23).prop('sf_burial_jar', 58, 23).prop('sf_ash_urns', 80, 23)
      .prop('sf_lime_sacks', 106, 23).prop('sf_screen_sieve', 112, 23).prop('sw_urn_shelf', 80, 13).prop('sw_urn_niche', 104, 17).prop('sw_mural_tablet', 12, 17).hang('sc_lowering_webs', 56, 2)
      .prop('extras/ex_lime_streaks', 70, 14).prop('extras/ex_damp_stain', 22, 14).prop('sx_turned_bones', 68, 23).prop('sx_broken_urn', 88, 23);
    K.candles(23, 10, 28, 46, 64, 82, 100, 114); K.candles(14, 40, 60);
    K.ent('vessel', 86, 17, { what: 'mana', id: r.id });   // at the end of the tomb shelf, over the necromancer
    K.foe('hivesexton', 46, 23);
    K.foe('necromancer', 84, 23).foe('boneguard', 62, 23).foe('boneguard', 20, 23);
    K.foe('barrowknight', 40, 23);   // a Barrow Knight of the Oathbound digs among the graves
  },
  // The Old Crypt: under the Bone-Hole. The founders' bier on its dais under the flap, stone coffins in rows under a
  // low slab roof, the old knight who keeps them, and a wall at the west end that is not one.
  boneyards_8(r, K) {
    r.stairKeep = [[97, 14, 107, 21]];   // the stair up keeps off the founders' bier
    B(K, 'by_ledger_floor', 'by_ceil_crypt_slabs', 'by_flint_galleted'); K.air(1, 2, 118, 22).solid(1, 2, 78, 10);
    K.solid(86, 20, 104, 22); ladder(K, 94, 20);
    K.solid(22, 20, 26, 22).solid(48, 20, 52, 22).plat(30, 44, 17, 'byp_ledger_corbels');   // two coffin plinths and the tomb shelf between them
    back(K, 'by_columbarium', 'par_columbarium', undefined, 120);
    K.prop('large/lg_bier_herse', 102, 20, { dim: 0.1 }).prop('sf_stone_coffin', 24.5, 20).prop('sf_stone_coffin', 50.5, 20).prop('sf_ash_urns', 37, 17).prop('sf_ledger_lifted', 36, 23).prop('sf_angel_wing', 62, 23).prop('sf_lamp_niche', 110, 23).prop('sf_lamp_niche', 80, 23)
      .prop('sw_hatchment', 68, 17).prop('sw_mural_tablet', 40, 17).prop('sw_urn_niche', 14, 17).prop('sw_wreath_nail', 112, 14).prop('extras/ex_tablet_ghost', 30, 16).prop('extras/ex_damp_stain', 58, 15).prop('sx_broken_urn', 44, 23).prop('sx_flint_rubble', 16, 23);
    K.candles(23, 12, 32, 58, 76, 116);
    K.ent('chest', 8, 23, { item: 'gold', id: r.id });   // against the wall that is not one: the wrong turn pays
    K.foe('skullknight', 40, 23).foe('boneguard', 66, 23);
    r.scen = { type: 'snuff', title: 'THE GRAVE LIGHT', text: 'A GRAVE LIGHT BURNS ON THE CRYPT\'S CANDLES. PUT OUT EVERY ONE.', pool: ['boneguard', 'bonewitch'], points: [P(10, 23), P(60, 23), P(112, 23)], max: 3, every: 110 };
  },
  // The Charnel Range: the great yard, on two levels. West, the old terrace on its vaults (the Bone-Hole's door on top,
  // the crypt's under it) and the hollow yew's well coming down through the earth over it; two flights and a landing down its east
  // end to the new rows, a mausoleum among them, and the Sunken Way's door. The first time among the new rows the
  // whole range gets up.
  boneyards_9(r, K) {
    yard(r, K, 'by_turf_rows', 'by_grave_earth'); K.air(1, 0, 158, 47);
    K.solid(1, 23, 68, 37).solid(1, 0, 48, 4).solid(57, 0, 68, 4); ladder(K, 52, 23);                     // the terrace on its vaults, and the Sexton's tomb
    K.solid(28, 45, 33, 47).plat(38, 43, 43, 'byp_ledger_corbels');   // under the vaults: a coffin plinth and a tomb shelf
    K.down(69, 23, 12).solid(80, 35, 88, 36).down(89, 35, 13);   // the landing runs under the upper flight's foot   // down to the new rows
    K.plat(124, 140, 42, 'byp_memento_cornice').plat(143, 148, 45, 'byp_ledger_corbels').pole(143.2, 45, 48, RAIL).pole(148.5, 45, 48, RAIL);                  // a table tomb, the mausoleum's roof, a kerb
    night(K, 'par_sil_elms', 'par_sil_headboards');
    K.wall('by_flint_coursed', 0, 0, 5, 49).wall('by_flint_coursed', 154, 0, 159, 49).wall('by_flint_galleted', 6, 38, 68, 49, 0.7).wall('by_yew_mass', 47, 5, 60, 22, 0.6, 1).wall('by_grave_earth', 6, 5, 68, 22, 0.72);
    K.prop('bgobj/byb_mausoleum', 132, 48, { dim: 0.2 }).prop('extras/ex_mausoleum_column', 124.5, 48).prop('extras/ex_mausoleum_column', 140, 48).prop('bgobj/byb_columbarium', 26, 23, { dim: 0.3 }).prop('bgobj/byb_digger_shed', 146, 48, { dim: 0.4 }).prop('bgobj/byb_dead_house', 114, 48, { dim: 0.45 }).prop('extras/ex_flint_pier', 82, 48).prop('extras/ex_flint_pier', 82, 44, { dy: 0 }).prop('extras/ex_flint_pier', 87.5, 48).prop('extras/ex_flint_pier', 87.5, 44, { dy: 0 })
      .prop('large/lg_spoil_heap', 108, 48, { dim: 0.15 }).prop('large/lg_coffin_hoist', 120, 48, { dim: 0.2 }).prop('sw_mural_tablet', 14, 44).prop('sw_urn_niche', 27, 44).prop('sw_urn_shelf', 54, 43).prop('sw_tool_rack', 60, 44).prop('sf_coffin_upright', 9, 48).prop('sf_stone_coffin', 30.5, 45).prop('sf_ash_urns', 40.5, 43).prop('sf_lamp_niche', 50, 48).prop('sf_coffin_upright', 63, 48).prop('extras/ex_damp_stain', 36, 43).prop('extras/ex_tablet_ghost', 20, 43)
      .prop('sf_bedhead_board', 12, 23).prop('sf_iron_cross', 20, 23).prop('sf_roofed_cross', 34, 23).prop('sf_grave_rail', 40, 23).prop('sf_urn_pedestal', 66, 23).prop('sf_headboard_mound', 106, 48).prop('sf_bedhead_board', 118, 48).prop('sf_slate_scroll', 151, 48)
      .prop('sf_coffin_stack', 145.5, 48).prop('sf_shoring_ladder', 76, 48).prop('sf_clay_barrow', 122, 48).prop('sf_stone_coffin', 110, 48).prop('sf_coffin_stack', 22, 48).prop('sf_lime_sacks', 40, 48).prop('sf_turf_stack', 56, 48)
      .prop('extras/ex_grave_lantern', 72, 48).prop('extras/ex_grave_lantern', 150, 48).prop('sx_spade_cut', 114, 48).prop('sx_clods', 128, 48).prop('sx_turned_bones', 136, 48).prop('sx_rail_fallen', 100, 48).prop('extras/ex_spade_scar', 142, 48).prop('extras/ex_lime_streaks', 20, 30);
    K.ent('chest', 136, 42, { item: 'arms', id: r.id }).ent('sign', 8, 23, { text: 'THE CHARNEL RANGE. OLD ROWS ABOVE. NEW ROWS BELOW.' }).ent('brazier', 78, 48);
    K.foe('bonewitch', 36, 23).foe('risen', 36, 48);   // alone on the old rows; a sleeper under the vaults
    K.foe('charnelknight', 118, 48);   // and the first of the old knights alone among the new
    r.scen = { type: 'ambush', title: 'THE RANGE WAKES', text: 'THE NEW ROWS ARE GETTING UP, AND THE GATES ARE SHUT. PUT THEM BACK IN THE EARTH.', waves: [[at('risen', 106, 48), at('risen', 138, 48)], [at('gravehound', 104, 48), at('boneguard', 150, 48), at('risen', 120, 48)], [at('boneguard', 126, 48, { elite: true }), at('bonewitch', 132, 42), at('risen', 108, 48)]] };
  },
  // The Sunken Way: the lane between the retaining walls, three storeys down the east wall. Two flights and a landing
  // from the lodge's flap to the Range's door; one more and the cut tiers of the wall to the postern yard, the far wayring's door at the bottom.
  boneyards_a(r, K) {
    B(K, 'by_duckboards', 'by_ceil_wagon_roof', 'by_flint_galleted'); K.air(1, 2, 38, 72);
    K.down(6, 36, 12).solid(1, 36, 5, 36).up(3, 35, 13).solid(16, 23, 38, 23); ladder(K, 28, 23);   // the lodge's flap down to the Range's door: two flights turning on a landing against the west wall, the upper from its far end
    K.solid(1, 48, 21, 48).down(22, 48, 13).solid(34, 61, 38, 72).solid(28, 64, 33, 72).solid(22, 67, 27, 72).up(16, 72, 6, 72); trap(r, 8);   // one flight more, and the cut tiers of the retaining wall down to the postern yard
    K.wall('by_flint_galleted', 0, 0, 39, 74, 0.68);
    K.prop('sw_watch_lantern', 34, 15).prop('extras/ex_flint_pier', 5, 48, { dy: 0 }).prop('extras/ex_flint_pier', 3, 43, { dy: 0 }).prop('sf_grave_lantern', 16, 48).prop('sf_dig_tools', 13, 73).prop('sf_iron_cross', 30, 64).prop('sf_flint_cairn', 32, 23)
      .prop('extras/ex_flint_moss', 4, 60).prop('extras/ex_damp_stain', 34, 40).prop('sx_flint_rubble', 12, 73)
      // the lane's own things: the Watch's crooks at each turn of the way, lime and moss down the retaining wall, brambles in its feet, the hearse ring by the postern
      .prop('extras/ex_crook_lantern', 9, 31).prop('extras/ex_crook_lantern', 30, 56).prop('sw_hearse_ring', 6, 69).prop('sw_bramble', 36, 20).prop('sw_bramble', 10, 45, { flip: true }).prop('sw_bramble', 8, 70)
      .prop('extras/ex_flint_moss', 30, 47).prop('extras/ex_flint_moss', 24, 72).prop('extras/ex_tablet_ghost', 20, 16).prop('extras/ex_rail_rust', 36, 60).prop('sf_wreath_stake', 24, 67).prop('sf_bedhead_board', 35, 61);
    K.candles(73, 4); K.candles(48, 3);
    K.ent('chest', 37, 61, { item: 'gold', id: r.id });   // on the head tier: the climb pays
    K.foe('bonewitch', 31, 64);
    K.foe('knellwarden', 14, 73);   // the garrison keeps the foot of the way, before the postern over the Barracks
  },
  // The Terrace of Mausolea: the rich dead, over the walk. Two tombs walked over by their roofs, a hoist's cradle
  // between them; the Yew Walk's ladder comes up in its floor, the Pyre House stands at its east end and the bell
  // tower's door at its west. Quiet: the Pyre House beyond it holds the cold.
  boneyards_b(r, K) {
    yard(r, K, 'by_kerb_terrace', 'by_flushwork_panels'); K.air(1, 0, 118, 22);
    K.solid(35, 20, 37, 22).solid(49, 20, 51, 22).solid(16, 20, 19, 22).solid(20, 17, 34, 22).solid(52, 17, 66, 22).solid(67, 20, 70, 22); hung(K, 39, 47, 15, 'byp_chain_coffin_cradle', 2); trap(r, 88);
    K.plat(38, 48, 1, 'byp_lych_tiebeam').pole(38.2, 1, 23, RAIL).pole(48.6, 1, 23, RAIL);   // the hoist's frame over the open grave
    night(K, 'par_sil_obelisks', 'par_sil_lanterns');
    K.wall('by_flint_coursed', 0, 0, 5, 24).wall('by_flint_coursed', 114, 0, 119, 24).prop('bgobj/byb_columbarium', 90, 23, { dim: 0.45 });
    K.prop('bgobj/byb_mausoleum', 27, 23, { dim: 0.25 }).prop('bgobj/byb_obelisk', 59, 17, { dim: 0.25 }).prop('bgobj/byb_pyre_house', 109, 23, { dim: 0.3 }).prop('large/lg_mortsafe_lair', 79, 23, { dim: 0.15 })
      .prop('extras/ex_mausoleum_column', 20.5, 23, { dy: 0 }).prop('extras/ex_mausoleum_column', 34, 23).prop('extras/ex_flint_pier', 52.5, 23, { dy: 0 }).prop('extras/ex_flint_pier', 66, 23, { dy: 0 }).prop('extras/ex_coping_ball', 27, 17).prop('extras/ex_kerb_corner', 53, 17).prop('extras/ex_kerb_corner', 65.5, 17, { flip: true })
      .prop('sf_urn_pedestal', 10, 23).prop('sf_grave_rail', 72, 23).prop('sf_angel_wing', 30, 17).prop('sf_slate_scroll', 56, 17).prop('sf_mourning_bench', 96, 23).prop('sf_wreath_stake', 82, 23).prop('sf_ledger_lifted', 43, 23).prop('sf_grave_lantern', 86, 23)
      .prop('extras/ex_grave_lantern', 8, 23).prop('extras/ex_grave_lantern', 100, 23).prop('sx_clods', 40, 23).prop('sx_spade_cut', 46, 23);
    K.ent('chest', 62, 17, { item: 'gold', id: r.id }).ent('sign', 12, 23, { text: 'THE TERRACE OF MAUSOLEA.' });
    K.foe('bonewitch', 58, 17).foe('skullknight', 76, 23).foe('risen', 42, 23);
  },
  // The Pyre House: the Ashwardens' burning floor under its hood. The cold pyre; the grates and lid-hoists on their
  // chains up the stack to the ash gallery, and what is kept on it.
  boneyards_c(r, K) {
    B(K, 'by_pyre_bed', 'by_ceil_smoke_hood', 'by_pyre_wall'); K.air(1, 2, 38, 47);
    K.solid(22, 45, 36, 47).solid(1, 23, 14, 24);
    K.down(11, 42, 6).plat(7, 10, 42).up(8, 41, 6); r.stairLands = [[7, 10, 42]];   // up from the ash floor to the first grate, clear of the pyre: two flights turning on a landing
    hung(K, 23, 30, 39, 'byp_chain_coffin_cradle'); hung(K, 14, 20, 36, 'byp_pyre_grate');
    K.prop('sf_burial_jar', 29, 39);  hung(K, 25, 30, 33, 'byp_chain_lid_hoist'); hung(K, 16, 24, 30, 'byp_pyre_grate'); K.down(15, 23, 7);   // the last grate is the foot of the gallery's own flight
    K.wall('by_pyre_wall', 0, 0, 39, 49, 0.66).band('par_pyre_interior', 1, 38, 48, { dim: 0.5 });
    K.prop('large/lg_pyre_stack', 29, 45, { dim: 0.1 }).prop('sf_pyre_faggots', 8, 48).prop('sf_ash_heap', 19, 48).prop('sf_ash_urns', 5, 23).prop('sf_burial_jar', 11, 23).prop('sw_urn_shelf', 8, 18).prop('sw_hand_bell', 3, 42)
      .prop('extras/ex_pyre_cresset', 37, 40).hang('sc_ember_pot', 34, 2).hang('sc_pall_pole', 8, 25);
    K.candles(48, 3, 20);
    K.ent('chest', 8, 23, { item: 'gold', id: r.id });
    K.foe('necromancer', 30, 45).foe('pestwarden', 15, 48);   // one of the Charnel Watch keeps the burning floor
    K.ent('brazier', 11, 48, { kindle: true }).ent('brazier', 35, 45, { kindle: true }).ent('brazier', 13, 23, { kindle: true });   // the Ashwardens' braziers: the floor, the pyre's dais, the ash gallery
    r.scen = { type: 'kindle', title: 'THE COLD PYRE', text: 'THE ASHWARDENS\' FIRES ARE OUT, AND THE DARK COMES IN. KINDLE EVERY BRAZIER.', note: 'KINDLE THE BRAZIERS', won: 'THE PYRE HOUSE BURNS AGAIN', pool: ['boneguard', 'bonewitch', 'boneguard'], max: 3, every: 110 };
  },
  // The Sexton's Bell Tower: three storeys. Two flights and a landing from the terrace's door to the Warden's; the
  // ringers' ladder on up through their floor to the passing bell and what the ringers keep. Its foot has a trap, down onto Lych Row.
  boneyards_d(r, K) {
    B(K, 'by_duckboards', 'by_ceil_wagon_roof', 'by_flint_coursed'); K.air(1, 2, 38, 72);
    K.up(22, 72, 12).solid(34, 61, 38, 61).down(24, 48, 13).solid(1, 48, 23, 48); trap(r, 8);     // the terrace's door up to the Warden's: the upper flight three tiles along the landing from the head of the lower
    K.solid(1, 2, 38, 7).solid(1, 23, 8, 23).down(9, 23, 14).plat(10, 13, 23, BOARD).solid(14, 23, 38, 23);   // the ringers' stair, up under the trap of their floor
    K.up(4, 47, 11).plat(15, 24, 37, BOARD).pole(22.4, 37, 48, RAIL);   // from the terrace door's floor to their half-landing, where the upper flight turns back
    K.wall('by_flint_coursed', 0, 0, 39, 74, 0.68);
    K.hang('sc_bell_beam', 26, 8).prop('sw_hand_bell', 20, 30).prop('sw_lancet', 34, 16).prop('sw_lancet', 12, 12).prop('sw_lancet', 30, 42).prop('sw_tool_rack', 14, 65).prop('sf_coffin_bell', 30, 73).prop('sf_dig_tools', 16, 73)
      .prop('extras/ex_flint_pier', 20, 73, { dy: 0 }).prop('extras/ex_flint_pier', 20, 66, { dy: 0 }).prop('extras/ex_flint_pier', 20, 59, { dy: 0 }).prop('extras/ex_flint_pier', 20, 56, { dy: 0 }).prop('extras/ex_flint_pier', 35, 73).prop('extras/ex_flint_pier', 36.5, 68)
      .prop('sw_watch_lantern', 30, 36).prop('extras/ex_crook_lantern', 36, 56).prop('extras/ex_damp_stain', 28, 30).prop('extras/ex_flint_moss', 4, 70);
    K.candles(73, 28); K.candles(23, 22, 36); K.candles(48, 16);
    K.ent('chest', 3, 23, { item: 'gold', id: r.id });   // at the west end of the ringers' floor, past its keepers
    K.prop('sf_coffin_bell', 5, 23).prop('sf_burial_jar', 8, 23);
    K.foe('necromancer', 16, 23);
    K.foe('knellwarden', 24, 23);   // a knell-warden of the garrison stands the ringers' floor, under the passing bell
  },
  // The Warden's lodge: quiet. His door west, the tower's east; a sleeping loft up a coffin and a press, and the font
  // through the flap over it.
  boneyards_e(r, K) {
    B(K, 'by_duckboards', 'by_ceil_lych_slates', 'by_flint_coursed'); K.air(1, 2, 38, 22).solid(8, 14, 23, 14).down(24, 14, 9); ladder(K, 14, 14);
    back(K, 'by_flint_coursed', 'par_dead_house');
    K.prop('sw_tool_rack', 34, 17).prop('sw_watch_lantern', 4, 12).prop('sf_dig_tools', 35, 23).prop('sf_coffin_stools', 12, 23).prop('sw_register_box', 18, 22).prop('sf_lime_sacks', 20, 14).prop('extras/ex_flint_pier', 8.5, 23).prop('extras/ex_flint_pier', 23, 23);
    K.candles(23, 6, 34);
    K.ent('sign', 5, 23, { text: 'THE OLD YARD. THE ROW WARDEN DIGS HERE, AND HE DIGS ALONE.' });
  },
};
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
const plain = (r, K) => { for (const l of r.links) if (l.dir === 'N' && !l.drop) { const x0 = l.i * 40 + l.hx; for (let y = 2; y <= K.H - 4; y++) for (let x = x0 - 3; x <= x0 + 8; x++) if (r.g[y * r.w + x] === 2) r.set(x, y, 0); ladder(K, x0, K.H - 2); } };
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h - 1 && x <= h + 9)) K.solid(x, 2, x, y); };
const DRESS = {
  save: (K, r) => { lowVault(r, K, 9); plain(r, K); back(B(K, 'by_ledger_floor', 'by_ceil_crypt_slabs'), r.id.endsWith('i') ? 'by_columbarium' : 'by_flushwork_panels', r.id.endsWith('i') ? 'par_charnel_shelves' : 'par_mortuary_chapel', 0.6).prop('sf_mourning_bench', 8, 23).prop('sw_wreath_nail', 14, 17).prop('sf_lamp_niche', 33, 23); },
  warp: (K, r) => { lowVault(r, K, 8); back(B(K, 'by_duckboards', 'by_ceil_wagon_roof', 'by_flint_galleted'), 'by_flint_galleted', r.id.endsWith('h') ? 'par_watch_row' : 'par_digger_sheds', 0.6).prop('sw_watch_lantern', 13, 16).prop('sf_coffin_stools', 26, 23); },
  relic: (K, r) => { plain(r, K); back(B(K, 'by_ledger_floor', 'by_ceil_charnel_vault', 'by_flint_coursed'), 'by_memento_frieze', 'par_watch_row', 0.6).prop('sf_dig_tools', 6, 23).prop('sw_hatchment', 12, 17).prop('sw_register_box', 30, 17).prop('sf_coffin_stack', 34, 23); },
  secret: (K, r) => { if (r.gate !== 'high') lowVault(r, K, 11); back(B(K, 'by_ledger_floor', 'by_ceil_crypt_slabs', 'by_flint_galleted'), r.gate === 'fake' ? 'by_columbarium' : 'by_ledger_tablets', r.gate === 'high' ? 'par_sil_ruined_gable' : 'par_columbarium', 0.6).prop('sw_urn_niche', 6, r.gate === 'high' ? 14 : 18).prop('sx_broken_urn', 33, 23); },
  vest: (K, r) => (lowVault(r, K, r.links.some((l) => l.f < 20) ? 5 : 9), steps(r, K), plain(r, K), back(B(K, 'by_gravel_walk', 'by_ceil_lych_slates', 'by_lychgate_frame'), 'by_flushwork_panels', 'par_lychgate_wall', undefined, K.W, K.H).prop(r.id.endsWith('4') ? 'large/lg_hearse_cart' : 'large/lg_watch_box', 22, K.H - 2, { dim: 0.15 }).prop('sf_mourning_bench', K.W - 12, K.H - 2)
    .prop(r.id.endsWith('4') ? 'sw_hatchment' : 'sw_fee_board', 30, 13.5).prop('sw_watch_lantern', K.W - 24, 15).prop('sw_hearse_ring', 16, 17).prop('sw_register_box', K.W - 18, 12)),
  boss: (K) => back(yardIn(K).platKind('byp_memento_cornice'), 'by_flint_coursed', 'par_grave_tiers', 0.7, K.W, K.H)
    .prop('extras/ex_flint_pier', 5, K.H - 2).prop('extras/ex_flint_pier', K.W - 5, K.H - 2).prop('extras/ex_grave_lantern', 20, K.H - 2).prop('extras/ex_grave_lantern', K.W - 20, K.H - 2),
};
function yardIn(K) { return K.skin('by_flint_coursed', 'by_grave_earth', 'by_ceil_yew_canopy', 2, 0.26).tone(0.7, STONE, true); }

export function buildBoneyards(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);   // the Warden's yard is his own; the plan's rooms are only dressed
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
