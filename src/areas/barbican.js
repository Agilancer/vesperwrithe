// The Barbican of Phobos, room by room: the yard inside the city gate, the gate tower over the way to the Chainmarket
// (passage, guardroom, murder room, winch loft, the wall-walk to the Capstan Bull), and the sally stair down under the
// yard to the Rookeries postern. Soot-dark granite, pale-oak timber, chain. Rules: docs/LEVEL_DESIGN.md. Art:
// docs/BARBICAN_ART.md. `inside` is the city's own indoor builder (src/phobos.js), for the rooms the plan still makes.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const RUNG = 'bbp_scaffold_plank', LIP = 'bbp_scaffold_plank', STONE = ['#8a8c98', '#5c5e6c', '#3a3c4a', '#22242e', '#14151c'];
const RAIL = ['#14151c', '#6a5238', '#a08860', '#6a5238', '#3c3024', '#14151c'], CHAIN = ['#5c5e6c', '#14151c'];
const G = (K, floor = 'bb_guardroom_boots', ceil = 'bb_guard_joists', fill = 'bb_ashlar_flemish') => K.skin(fill, floor, ceil, 2, 0.26).fog('#0b0c12').tone(0.72, STONE, true);
const night = (K) => K.par('par_drum_march', 0.16, 56, { ground: '#0b0c12' });   // the twelve-sided wall's drums against the room's own night
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); for (const l of r.links) if (l.bare) { const d = r.doors.find((q) => q.to === l.to); if (d) d.bare = true; } };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'bbp_chain_dropbar_floor') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
const lip = (K, hx) => K.plat(hx, hx + 1, 2, LIP);
// a wall ladder under a hatch (six wide from hx): two oak stiles, a rung every three rows up from the floor at `from`
function ladder(K, hx, from) {
  K.pole(hx + 0.75, 2, from, RAIL).pole(hx + 3.4, 2, from, RAIL);
  for (let y = from - 3; y >= 5; y -= 3) K.plat(hx + 1, hx + 3, y, RUNG);
  lip(K, hx + 1);
}
// the back wall of a roofed room: its stone, a far strip along the foot of it, and the stone again over the strip's sky
const back = (K, k, strip, dim, W = 40, H = 25) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, H - 2, { dim: 0.5 }).wall(k, 0, 0, W - 1, H - 10, dim, 1);
// what a secret keeps: a vessel, or arms in a chest
const prize = (r, K, x, y) => (r.prize === 'arms' ? K.ent('chest', x, y, { item: 'arms', id: r.id }) : K.ent('vessel', x - 0.5, y, { what: r.prize, id: r.id }));

// The plan, changed by hand (src/phobos.js calls it once the city has grown). The gate tower's hatches no longer stand
// in one chimney; the passage's guard gallery opens onto the battlement of the inner gatehouse; the font is joined to
// the toll house under it; and the corner turret (wall-walk, the walled-up stair, the wayring, the battlement) is a
// way only ever fallen down: from the Bull's door to the yard in three drops.
export function planBarbican({ relink, join }) {
  relink('barbican_5', 'barbican_8', { hx: 6 }); relink('barbican_8', 'barbican_7', { hx: 28 }); relink('barbican_7', 'barbican_6', { hx: 6 });
  relink('barbican_6', 'barbican_3', { fa: 8 }); relink('barbican_4', 'barbican_9', { fa: 21 }); relink('barbican_4', 'barbican_g', { fa: 21 });
  relink('barbican_b', 'barbican_a', { hx: 6 }); relink('barbican_a', 'barbican_9', { hx: 33 });
  join('barbican_1', -30, 1, 'barbican_5', -29, 1, { fa: 8, fb: 8, more: true, apartA: true });
  join('barbican_f', -28, 0, 'barbican_2', -28, 1, { hx: 30 });
  join('barbican_3', -30, -2, 'barbican_j', -30, -1, { hx: 30, drop: true }); join('barbican_j', -30, -1, 'barbican_e', -30, 0, { hx: 24, drop: true });
  join('barbican_e', -30, 0, 'barbican_1', -30, 1, { hx: 24, apartB: true });
  join('barbican_h', -32, 2, 'barbican_i', -32, 3, { hx: 10 });
}

const ROOM = {
  // Barbican Yard: the first ground inside the city gate. The toll wagon and its booth, the wall-walk on its arcade with
  // an archer on it, the muster ground, the inner gatehouse and, fifteen rows up it, its battlement: seen from the
  // yard, reached from the guard gallery of the passage or down the corner turret. The first time across, the ward
  // turns out.
  barbican_1(r, K) {
    K.skin('bb_ashlar_flemish', 'bb_carriageway_setts', 'bb_machicolation_underside', 2, 0.26).tone(0.72, STONE, true); r.outdoor = true;
    K.air(1, 0, 158, 22);
    K.solid(14, 21, 21, 22); K.plat(26, 31, 19, 'bbp_tollbooth_roof');
    K.up(44, 22, 7).solid(51, 16, 84, 17).down(85, 16, 7);
    K.solid(114, 21, 120, 22).plat(126, 132, 19, 'bbp_guardpost_roof'); trap(r, 97, 'bbp_well_kerb');
    K.solid(140, 8, 158, 9); ladder(K, 144, 8);                                        // the battlement of the inner gatehouse, the turret's ladder over it
    night(K); K.par('par_inner_braziers', 0.45, 20, { dim: 0.42, ground: '#0b0c12' });
    K.wall('bb_ashlar_rack', 0, 0, 7, 24).wall('bb_ashlar_rack', 138, 0, 159, 24).wall('bb_passage_scraped', 51, 18, 84, 24, 0.6);
    K.prop('large/portcullis_raised', 5, 23, { dim: 0.1 }).prop('bgobj/tollbooth', 29, 23, { dim: 0.15 }).prop('toll_wagon', 18, 21).prop('toll_bar_post', 36, 23).prop('milestone', 10, 23)
      .prop('bgobj/guard_arcade', 60, 23, { dim: 0.3 }).prop('bgobj/guard_arcade', 76, 23, { dim: 0.3 }).prop('arrow_barrel', 58, 23).prop('pike_rack', 70, 23).prop('extras/merlon_caps', 56, 16).prop('extras/merlon_caps', 66, 16).prop('extras/merlon_caps', 76, 16)
      .prop('bgobj/muster_flagpole', 97, 23, { dim: 0.1 }).prop('large/muster_brazier', 108, 23).prop('sandbag_stack', 117, 21).prop('bgobj/sentry_box', 129, 23, { dim: 0.15 })
      .prop('hand_cart', 40, 23).prop('hay_bale', 64, 23).prop('trough_bucket', 111, 23).prop('extras/wheel_ruts', 24, 23).prop('extras/straw_scatter', 66, 23).prop('lantern_post', 136, 23).prop('lantern_post', 8, 23)
      .prop('extras/merlon_caps', 141.5, 8, { layer: 'back' }).prop('extras/merlon_caps', 152, 8, { layer: 'back' }).prop('cresset_stake', 156, 8).prop('extras/corbel_row', 142.5, 11.5).prop('extras/corbel_row', 153, 11.5).prop('banner_red', 149, 10, { at: 'top' });
    K.ent('sign', 90, 23, { text: 'BARBICAN YARD' }).ent('brazier', 46, 23).ent('brazier', 124, 23);
    K.ent('chest', 56, 16, { item: 'gold', id: r.id + ':walk' }).ent('chest', 152, 8, { item: 'arms', id: r.id + ':tower' });
    K.foe('redspear', 39, 23).foe('wallarcher', 75, 16);
    r.scen = { type: 'ambush', title: 'THE WARD TURNS OUT', text: 'THE GATES ARE BARRED. CUT DOWN THE GATE WARD.', waves: [[at('redspear', 40, 23), at('redspear', 124, 23)], [at('redsword', 30, 23), at('redspear', 108, 23), at('redsword', 134, 23)], [at('sergeant', 108, 23, { elite: true }), at('redspear', 36, 23)]] };
  },
  // The Toll House: where the Chainmarket's carts paid. The counter, the tally rack over it and up its shelves the
  // ledger loft, and over the loft the ladder to the keepers' font. The toll-keepers' knives.
  barbican_2(r, K) {
    G(K, 'bb_toll_cinders'); K.air(1, 2, 38, 22).solid(25, 11, 38, 12).solid(15, 20, 23, 22).solid(28, 21, 33, 22); ladder(K, 30, 11);
    K.pole(17.75, 11, 20, RAIL).pole(24.2, 11, 20, RAIL).plat(18, 23, 17, 'bbp_rack_top').plat(20, 24, 14, 'bbp_rack_top');   // the tally rack over the counter: its shelves are the way to the loft
    back(K, 'bb_brick_tallies', 'par_ladder_racks');
    K.prop('toll_chest', 31, 21).prop('weighing_scale', 16.5, 20).prop('tally_board', 8, 17).prop('tally_stand', 36, 11).prop('sack_heap', 27, 11).prop('barrels_two', 6, 23).prop('extras/timber_post', 26, 23).hang('hanging_lantern', 10, 2).prop('extras/lead_tokens', 12, 23).prop('toll_chest', 21, 17).prop('crate', 22, 14);
    K.candles(23, 3, 37);
    K.foe('knifeman', 21, 20);
    r.scen = { type: 'vigil', title: 'THE TOLL', text: 'THE DOORS ARE BARRED. OUTLAST THE TOLL-KEEPERS.', time: 1500, pool: ['knifeman', 'redspear'], points: [P(8, 23), P(36, 23), P(34, 11)], max: 3, every: 90 };
  },
  // The Wall-Walk: open to the night on the city wall, one turret over it with the ladder to the Cinder Ward, and east
  // of the turret the trap of the corner stair: the way down, never up. Quiet: a font, and the Capstan Bull through its
  // west door.
  barbican_3(r, K) {
    K.skin('bb_ashlar_flemish', 'bb_wallwalk_flags_gutter', 'bb_machicolation_underside', 2, 0.26).tone(0.72, STONE, true); r.outdoor = true;
    K.air(1, 0, 13, 22).air(26, 0, 38, 22).air(14, 2, 25, 22); ladder(K, 17, 23); trap(r, 30);
    night(K); K.wall('bb_arrowslit_wall', 14, 0, 25, 24, 0.7).wall('bb_ashlar_rack', 0, 0, 3, 24).wall('bb_ashlar_rack', 36, 0, 39, 24);
    K.prop('extras/merlon_caps', 6, 23, { layer: 'back' }).prop('extras/merlon_caps', 33, 23, { layer: 'back' }).prop('sandbags_low', 11, 23).prop('cresset_stake', 27, 23).prop('cresset_stake', 4, 23).prop('arrow_barrel', 15, 23).prop('alarm_bell', 23, 12).prop('extras/chalk_arrow', 32.5, 20);
    K.ent('save', 8, 23, { id: r.id });
  },
  // The Rookeries Postern: the sally port's trap in a sunk pit between two kerbs, under a low vault at the foot of the
  // south stair. The first shield-bearer, alone, on the east kerb over the pit.
  barbican_4(r, K) {
    G(K, 'bb_earth_straw', 'bb_barrel_vault_ashlar', 'bb_slate_rubble'); K.air(1, 2, 38, 22).solid(1, 2, 38, 7).solid(1, 21, 11, 22).solid(12, 22, 13, 22).solid(26, 22, 27, 22).solid(28, 21, 38, 22); trap(r, 17);
    back(K, 'bb_slate_rubble', 'par_fog_passage');
    // The postern's winch stage bridges the drop. Its guard leaves the order readable.
    K.plat(13, 18, 18, 'bbp_chain_sally_stage').pole(13.1, 8, 18, CHAIN).pole(18.4, 8, 18, CHAIN);
    K.prop('spear_bundle', 6, 21).prop('fire_buckets', 25, 23).prop('arrow_barrel', 14.5, 18).prop('wall_torch', 8, 15).prop('wall_torch', 31, 15).prop('extras/sally_arch', 19.5, 23, { dim: 0.25 }).prop('arrow_slit_lit', 35, 14).prop('ring_chain', 24, 14).prop('extras/chalk_arrow', 23.5, 19);
    K.candles(21, 36);
    K.ent('sign', 9, 21, { text: 'THE ROOKERIES POSTERN. SEALED BY ORDER OF THE WARD UNTIL THE WINCH IS MANNED.' });
    K.foe('redshield', 28, 21);
  },
  // The Inner Gate Passage: under the raised grid. The guard gallery over its west half (its door out onto the
  // gatehouse battlement, its ladder up to the guardroom), one flight down from it. A halberd keeps the gallery; under
  // the grid itself stands a Vesperguard of the Iron Garrison, the castle's own gate-ward lent to the city's.
  barbican_5(r, K) {
    G(K, 'bb_gate_flags_ruts', 'bb_passage_vault_slot'); K.air(1, 2, 38, 22).solid(1, 8, 20, 9).down(21, 8, 15);
    ladder(K, 6, 8);
    back(K, 'bb_passage_scraped', 'par_gate_mouths');
    K.prop('large/portcullis_raised', 10, 23, { dim: 0.1 }).prop('murder_corbels', 24, 4).prop('wall_torch', 26, 17).prop('wall_torch', 36, 17).prop('halberd_lean', 14, 8).prop('chain_coil', 6, 23).prop('extras/wheel_ruts', 14, 23).prop('arrow_slit_lit', 3, 6);
    K.candles(23, 4);
    K.foe('redhalberd', 15, 8).foe('vesperguard', 17, 23);
  },
  // The Winch Loft: the top of the gate tower. The capstan that raises the grid on its low deck, a gallery over it to
  // the wall-walk's door, and one long flight to the gallery from the far end of the loft. Two of the ward at it.
  barbican_6(r, K) {
    G(K, 'bb_winch_slate_trough', 'bb_beams_chain_eyes', 'bb_winch_timber'); K.air(1, 2, 38, 22).solid(1, 8, 22, 9).down(23, 8, 15).solid(13, 21, 21, 22); trap(r, 6);
    back(K, 'bb_winch_timber', 'par_winch_gable');
    K.prop('large/chain_works', 17, 21).prop('chain_spill', 26, 23).prop('rope_coil', 3, 23).prop('hoist_block', 30, 2, { at: 'top' }).hang('chain_hook_ceil', 12, 2).hang('chain_hook_ceil', 34, 2).prop('extras/winch_post', 37, 23).prop('wall_torch', 5, 5);
    K.candles(23, 2, 24); K.candles(8, 20);
    K.foe('redspear', 32, 23).foe('redsword', 12, 8);
  },
  // The Murder Room: over the passage, its floor a grate to shoot through. A crossbow on the west landing has the whole
  // of the flight up to him in his sights; the loft's ladder is behind him.
  barbican_7(r, K) {
    G(K, 'bb_iron_grate_walk', 'bb_machicolation_underside'); K.air(1, 2, 38, 22).solid(1, 14, 12, 15).down(13, 14, 9); ladder(K, 6, 14); trap(r, 28);
    back(K, 'bb_iron_banded', 'par_slot_grids');
    K.prop('murder_grille', 22, 23).prop('shot_pile', 36, 23).prop('powder_kegs', 33, 23).prop('bolt_rack', 4, 14).prop('arrow_slit_pair', 30, 10).prop('fire_buckets', 25, 23).hang('hood_lamp', 20, 2).prop('extras/lintel_murder_slot', 22, 21.5);
    K.candles(23, 2, 37);
    K.foe('redbow', 11, 14);
  },
  // The Guardroom: the sleeping loft on its posts over the east half, the stair to it, dice under it. The font is
  // through the east door, under the loft; a lantern watchman has the night's duty.
  barbican_8(r, K) {
    G(K); K.air(1, 2, 38, 22).up(11, 22, 9).solid(20, 14, 38, 15); ladder(K, 28, 14); trap(r, 6);
    back(K, 'bb_ashlar_rack', 'par_guard_arcade');
    K.prop('trestle_dice', 26, 23).prop('bench', 30, 23).prop('cloak_rail', 5, 23).prop('arms_rack', 24, 19).prop('dice_barrel', 22.5, 23).prop('bucket_mop', 36, 14).prop('extras/timber_post', 20.5, 23).prop('extras/timber_post', 34, 23).prop('straw_heap', 23, 14).prop('straw_heap', 34, 14).hang('hanging_lantern', 14, 2);
    K.candles(23, 2, 18);
    K.ent('chest', 37, 14, { item: 'gold', id: r.id });
    K.foe('watchman', 24, 23);
  },
  // The Postern Passage: the bottom of the sally stair, two flights down the length of it from the cistern's trap. A
  // knife-thrower keeps the far end, under them.
  barbican_9(r, K) {
    G(K, 'bb_earth_straw', 'bb_barrel_vault_ashlar', 'bb_slate_rubble'); K.air(1, 2, 38, 22).solid(28, 8, 38, 9).up(18, 17, 10).solid(11, 18, 18, 18).up(6, 22, 5);   // the flight stands on the end of the ledge it climbs from
    ladder(K, 33, 8);
    back(K, 'bb_slate_rubble', 'par_rain_granite');
    K.prop('straw_heap', 26, 23).prop('barrel', 35, 23).prop('rope_heap', 14, 18).prop('wall_torch', 30, 17).prop('drain_spout', 8, 12).prop('wall_torch', 30, 5);
    K.candles(23, 20);
    K.foe('knifeman', 23, 23);
  },
  // The Cistern: the garrison's water under the yard. The well house on its kerb, and west of it the kerb stair: a block,
  // two landings on their piers, the gallery under the sally stair's trap. A ward burns on the watch lights.
  barbican_a(r, K) {
    G(K, 'bb_winch_slate_trough', 'bb_barrel_vault_ashlar'); K.air(1, 2, 38, 22).solid(1, 11, 11, 12).solid(12, 14, 15, 15).solid(16, 17, 19, 18).solid(21, 20, 25, 22).solid(26, 21, 32, 22); ladder(K, 6, 11); trap(r, 33);
    back(K, 'bb_granite_chipped', 'par_moat_wall');
    K.prop('bgobj/well_house', 29.5, 21, { dim: 0.1 }).prop('water_butt', 8, 23).prop('fire_buckets', 16, 23).prop('extras/stone_pier', 13.5, 23).prop('extras/stone_pier', 17.5, 23, { dy: 54 }).prop('drain_spout', 36, 12);
    K.candles(23, 3, 18, 24); K.candles(21, 26, 32); K.candles(11, 2);
    K.foe('redsword', 24, 20);
    r.scen = { type: 'snuff', title: 'THE WATCH LIGHTS', text: 'A WARD BURNS ON THE WATCH LIGHTS. PUT OUT EVERY ONE.', pool: ['redspear', 'snatcher'], points: [P(3, 23), P(17, 23), P(36, 23)], max: 3, every: 110 };
  },
  // The Sally Stair: under the well kerb of the yard, a stone stair built against the east wall, a corbelled walk off
  // its head to the ladder. The first cutpurse sits at the stair's head, over whoever drops in.
  barbican_b(r, K) {
    G(K, 'bb_gate_flags_ruts', 'bb_barrel_vault_ashlar'); K.air(1, 2, 38, 22).up(24, 22, 12, 22).solid(36, 11, 38, 22);
    K.plat(22, 35, 8, 'bbp_walk_corbels'); K.pole(18.1, 2, 5, RAIL).pole(20.4, 2, 5, RAIL).plat(18, 20, 5, RUNG); lip(K, 17); trap(r, 6);
    back(K, 'bb_ashlar_bracket_soot', 'par_stair_wall');
    K.prop('crate_stack', 14, 23).prop('wall_lantern', 12, 17).prop('rope_peg', 28, 5).prop('extras/boot_scuffs', 20, 23).prop('wall_torch', 37, 8);
    K.candles(23, 3);
    K.foe('snatcher', 37, 11);
  },
  // The Turret Foot: the wayring in the bottom of the corner turret, on its dais under a low vault. East of it the
  // shaft goes up out of sight, its stair long gone, and down through a trap onto the gatehouse battlement.
  barbican_e(r, K) {
    G(K, 'bb_wallwalk_flags_gutter', 'bb_barrel_vault_ashlar'); K.air(1, 2, 38, 22).solid(1, 2, 21, 11).solid(32, 2, 38, 11).solid(6, 22, 16, 22); trap(r, 24);
    back(K, 'bb_granite_chipped', 'par_turret_tops');
    K.wall('bb_stair_newel_post', 22, 0, 31, 13, 0.75, 1);
    K.prop('wall_torch', 3, 18).prop('wall_torch', 19, 18).prop('extras/stone_pier', 34.5, 23).prop('extras/cobweb_corner', 23, 4).prop('ring_chain', 27, 9).prop('extras/chalk_arrow', 27, 20).prop('broken_crate', 30, 23);
    K.ent('warp', 10.5, 22, { id: r.id });
  },
  // The Keepers' Font: the gate keepers' own cell between the guardroom and the toll house, a trap and a ladder down to
  // their ledgers.
  barbican_f(r, K) {
    G(K); K.air(1, 2, 38, 22).solid(1, 2, 38, 9).solid(10, 22, 18, 22); trap(r, 30);
    back(K, 'bb_ashlar_rack', 'par_guard_arcade');
    K.prop('bench', 24, 23).prop('cloak_rail', 5, 23).prop('wall_lantern', 21, 17).prop('banner_slate', 28, 10, { at: 'top' }).prop('water_butt', 37, 23);
    K.candles(23, 8, 20);
    K.ent('save', 13.5, 22, { id: r.id });
  },
  // The Postern Wayring: the smugglers' end of the sally passage, the ring on a dais of rubble at its far wall.
  barbican_g(r, K) {
    G(K, 'bb_earth_straw', 'bb_barrel_vault_ashlar', 'bb_slate_rubble'); K.air(1, 2, 38, 22).solid(1, 2, 38, 8).solid(22, 21, 34, 22).solid(24, 20, 32, 20);
    back(K, 'bb_slate_rubble', 'par_rain_granite');
    K.prop('wall_torch', 20, 16).prop('wall_torch', 36, 16).prop('straw_heap', 8, 23).prop('barrel', 14, 23).prop('extras/damp_patch', 12, 14);
    K.ent('warp', 27.5, 20, { id: r.id });
  },
  // The Walled-Up Stair: the middle of the corner turret. He falls through it from the wall-walk; what the ward walled
  // up is west of the pier, behind a gap only the Low Road goes through.
  barbican_j(r, K) {
    G(K, 'bb_wallwalk_flags_gutter', 'bb_barrel_vault_ashlar', 'bb_slate_rubble'); K.air(1, 2, 38, 22).solid(1, 2, 13, 13).solid(14, 2, 17, 20).solid(18, 2, 22, 9); trap(r, 24);
    back(K, 'bb_granite_chipped', 'par_turret_tops');
    K.wall('bb_stair_newel_post', 23, 0, 38, 24, 0.75, 1);
    K.prop('extras/cobweb_corner', 2, 15).prop('broken_crate', 10, 23).prop('wall_torch', 20, 16).prop('loose_staves', 35, 23).prop('extras/mortar_crack', 16, 12).prop('ring_chain', 34, 8);
    K.candles(23, 3);
    prize(r, K, 6, 23);
  },
};
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };
// the winch-house, back to front: each piece's middle and foot in room px (node tools/art/barbican/arena.mjs prints them)
const MID = { layer: 'mid' }, WINCH = [
  ['wall', 640, 368], ['gate', 412, 368], ['weight_w', 292, 170], ['weight_e', 577, 210],
  ['house_banner', 203, 220], ['war_banner', 1061, 197], ['yoke', 62, 232],
  ['bar_rack', 574, 368], ['capstan', 872, 368], ['haul_chain', 679, 180], ['lantern', 955, 368], ['pricket', 80, 368], ['pricket', 1200, 368],
  ['soffit', 640, 32, MID], ['end_w', 8, 304, MID], ['end_e', 1272, 304, MID], ['floor', 640, 400, MID]];
// its candles stand two and two on the prickets: the wick's height, and the light each iron's pair throws while one burns
const WICK = 43, POOL = { w: { back: ['arena/pool_w_back', 36, 276], tiles: ['arena/pool_w_tiles', 48, 368] }, e: { back: ['arena/pool_e_back', 1156, 276], tiles: ['arena/pool_e_tiles', 1168, 368] } };
const DRESS = {
  relic: (K, r) => { lowVault(r, K, 7); back(G(K, 'bb_winch_slate_trough', 'bb_beams_chain_eyes'), 'bb_winch_timber', 'par_winch_gable').prop('extras/winch_post', 8, 23).prop('extras/winch_post', 31, 23).prop('chain_spill', 26, 23).prop('wall_torch', 14, 16).prop('wall_torch', 25, 16); },
  // two cells under the yard, one over the other: the grated one, and under its floor the gaol
  secret: (K, r) => { lowVault(r, K, r.id.endsWith('h') ? 10 : 12); back(G(K, 'bb_earth_straw', 'bb_barrel_vault_ashlar', 'bb_slate_rubble'), r.id.endsWith('h') ? 'bb_slate_rubble' : 'bb_whitewash_peeling', r.id.endsWith('h') ? 'par_fog_passage' : 'par_moat_wall');
    if (r.id.endsWith('h')) K.prop('extras/cobweb_corner', 2, 13).prop('barrel', 35, 23).prop('extras/damp_patch', 20, 16); else K.prop('ring_chain', 6, 17).prop('ring_chain', 22, 17).prop('straw_heap', 20, 23).prop('bucket_mop', 36, 23); },
  // the Capstan Bull's room, the winch-house of the city gate: its own wall and paving, painted whole (tools/art/barbican/
  // arena.mjs, in room px; x and foot below are where each was cut out), and the engine he turned standing in its arch
  boss: (K, r) => { r.noPlate = r.ownArch = true; G(K, 'bb_carriageway_setts', 'bb_portcullis_roof_slots').platKind('bbp_gallery_board');
    for (const [k, x, foot, o] of WINCH) K.prop('arena/' + k, x / TILE, foot / TILE, o);
    for (const [s, x, dx] of [['w', 0, 20], ['e', 79, 1260]]) if (r.doors.some((d) => Math.floor(d.x / TILE) === x)) K.prop(`arena/door_${s}`, dx / TILE, 23, MID); else K.prop(`arena/end_${s}_foot`, x + 0.5, 23, MID);   // (the practice arena has no doors)
    for (const e of r.ents) if (e.type === 'candle') { const s = e.x < K.W * 8 ? 'w' : 'e'; e.fy = WICK; e.pool = { kit: POOL[s] }; } },
};

export function buildBarbican(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);
  // the Bull lays its own galleries when it wakes (src/bosses/barbican.js): the arena is only dressed here
  if (DRESS[r.kind]) { const g = r.g.slice(), K = kit(r); DRESS[r.kind](K, r); }
}
