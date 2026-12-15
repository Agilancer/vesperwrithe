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
const night = (K) => K.par('par_crag_far', 0.06, 96, { dim: 0.1 }).par('par_drum_march', 0.16, 56, { ground: '#0b0c12' });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); for (const l of r.links) if (l.bare) { const d = r.doors.find((q) => q.to === l.to); if (d) d.bare = true; } };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'bbp_chain_dropbar_floor') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
const lip = (K, hx) => K.plat(hx, hx + 1, 2, LIP);
// a wall ladder under a hatch (six wide from hx): two oak stiles, a rung every four rows from the floor at `from`
function ladder(K, hx, from) {
  K.pole(hx + 0.75, 2, from, RAIL).pole(hx + 4, 2, from, RAIL);
  for (let y = from - 3; y >= 5; y -= 3) K.plat(hx + 1, hx + 3, y, RUNG);
  lip(K, hx);
}
// the head of the way up: a plank on two oak hangers spiked to the joists under the hatch, three rows under its lip
const head = (K, x0, x1) => K.pole(x0 + 0.1, 2, 5, RAIL).pole(x1 + 0.4, 2, 5, RAIL).plat(x0, x1, 5, RUNG);
// the back wall of a roofed room: its stone, a far strip along the foot of it, and the stone again over the strip's sky
const back = (K, k, strip, dim, W = 40, H = 25) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, H - 2, { dim: 0.5 }).wall(k, 0, 0, W - 1, H - 10, dim, 1);

const ROOM = {
  // Barbican Yard: the first ground inside the city gate. The toll wagon and its booth, the wall-walk on its arcade with
  // an archer on it, the muster ground, the inner gatehouse. The first time he crosses it the ward turns out.
  barbican_1(r, K) {
    K.skin('bb_ashlar_flemish', 'bb_carriageway_setts', 'bb_machicolation_underside', 2, 0.26).tone(0.72, STONE, true); r.outdoor = true;
    K.air(1, 0, 158, 22);
    K.solid(14, 21, 21, 22); K.plat(26, 31, 19, 'bbp_tollbooth_roof');
    K.up(44, 22, 7).solid(51, 16, 84, 17).down(85, 16, 7);
    K.solid(114, 21, 120, 22).plat(126, 132, 19, 'bbp_guardpost_roof'); trap(r, 97, 'bbp_well_kerb');
    night(K); K.par('par_inner_braziers', 0.45, 20, { dim: 0.42, ground: '#0b0c12' });
    K.wall('bb_ashlar_rack', 0, 0, 7, 24).wall('bb_ashlar_rack', 140, 0, 159, 24).wall('bb_passage_scraped', 51, 18, 84, 24, 0.6);
    K.prop('large/portcullis_raised', 5, 23, { dim: 0.1 }).prop('bgobj/tollbooth', 29, 23, { dim: 0.15 }).prop('toll_wagon', 18, 21).prop('toll_bar_post', 36, 23).prop('milestone', 10, 23)
      .prop('bgobj/guard_arcade', 60, 23, { dim: 0.3 }).prop('bgobj/guard_arcade', 76, 23, { dim: 0.3 }).prop('arrow_barrel', 58, 23).prop('pike_rack', 70, 23).prop('extras/merlon_caps', 56, 16).prop('extras/merlon_caps', 66, 16).prop('extras/merlon_caps', 76, 16)
      .prop('bgobj/muster_flagpole', 92, 23, { dim: 0.1 }).prop('large/muster_brazier', 106, 23).prop('sandbag_stack', 117, 21).prop('bgobj/sentry_box', 129, 23, { dim: 0.15 }).prop('bgobj/gatehouse_inner', 148, 23, { dim: 0.2 })
      .prop('hand_cart', 40, 23).prop('hay_bale', 88, 23).prop('trough_bucket', 110, 23).prop('extras/wheel_ruts', 24, 23).prop('extras/straw_scatter', 90, 23).prop('lantern_post', 136, 23).prop('lantern_post', 8, 23);
    K.ent('sign', 90, 23, { text: 'BARBICAN YARD' }).ent('brazier', 46, 23).ent('brazier', 124, 23);
    K.foe('redspear', 34, 23).foe('wallarcher', 78, 16);
    r.scen = { type: 'ambush', title: 'THE WARD TURNS OUT', text: 'THE GATES ARE BARRED. CUT DOWN THE GATE WARD.', waves: [[at('redspear', 40, 23), at('redspear', 124, 23)], [at('redsword', 30, 23), at('redspear', 108, 23), at('redsword', 134, 23)], [at('sergeant', 108, 23, { elite: true }), at('redspear', 36, 23)]] };
  },
  // The Toll House: where the Chainmarket's carts paid. The counter, the tally boards, and the toll-keepers' knives.
  barbican_2(r, K) {
    G(K, 'bb_toll_cinders'); K.air(1, 2, 38, 22).solid(15, 21, 24, 22).solid(28, 2, 38, 9);
    back(K, 'bb_brick_tallies', 'par_ladder_racks');
    K.prop('toll_chest', 23, 21).prop('weighing_scale', 16, 21).prop('tally_board', 8, 17).prop('tally_stand', 30, 23).prop('sack_heap', 34, 23).prop('barrels_two', 6, 23).prop('notice_board', 30, 17).hang('hanging_lantern', 12, 2);
    K.candles(23, 4, 36);
    K.foe('knifeman', 20, 21);
    r.scen = { type: 'vigil', title: 'THE TOLL', text: 'THE DOORS ARE BARRED. OUTLAST THE TOLL-KEEPERS.', time: 1500, pool: ['knifeman', 'redspear'], points: [P(8, 23), P(31, 23), P(20, 21)], max: 3, every: 90 };
  },
  // The Wall-Walk: open to the night on the city wall, one turret over it with the ladder to the Cinder Ward. Quiet: a
  // font, and the Capstan Bull through its west door.
  barbican_3(r, K) {
    K.skin('bb_ashlar_flemish', 'bb_wallwalk_flags_gutter', 'bb_machicolation_underside', 2, 0.26).tone(0.72, STONE, true); r.outdoor = true;
    K.air(1, 0, 13, 22).air(26, 0, 38, 22).air(14, 2, 25, 22).solid(6, 22, 8, 22); ladder(K, 17, 23);
    night(K); K.wall('bb_arrowslit_wall', 14, 0, 25, 24, 0.7).wall('bb_ashlar_rack', 0, 0, 3, 24).wall('bb_ashlar_rack', 36, 0, 39, 24);
    K.prop('extras/merlon_caps', 5, 23, { layer: 'back' }).prop('extras/merlon_caps', 33, 23, { layer: 'back' }).prop('sandbags_low', 7, 22).prop('cresset_stake', 27, 23).prop('cresset_stake', 11, 23).prop('arrow_barrel', 15, 23).prop('alarm_bell', 23, 12);
    K.ent('save', 31, 23, { id: r.id });
  },
  // The Rookeries Postern: the sally port at the foot of the south stair, the first shield-bearer alone behind its
  // sandbags.
  barbican_4(r, K) {
    G(K, 'bb_earth_straw', 'bb_barrel_vault_ashlar', 'bb_slate_rubble'); K.air(1, 2, 38, 22).solid(8, 21, 11, 22).solid(26, 21, 29, 22); trap(r, 17);
    back(K, 'bb_slate_rubble', 'par_fog_passage');
    K.prop('large/sally_port', 20, 23, { dim: 0.15 }).prop('sandbag_stack', 10, 21).prop('sandbag_stack', 28, 21).prop('spear_bundle', 6, 23).prop('fire_buckets', 34, 23).prop('wall_torch', 8, 17).prop('wall_torch', 32, 17);
    K.candles(23, 36);
    K.foe('redshield', 32, 23);
  },
  // The Inner Gate Passage: under the raised grid, the stair to the guardroom over it. A halberd holds the passage.
  barbican_5(r, K) {
    G(K, 'bb_gate_flags_ruts', 'bb_passage_vault_slot'); K.air(1, 2, 38, 22).solid(1, 8, 20, 9).down(21, 8, 15);
    head(K, 17, 19); lip(K, 17);
    back(K, 'bb_passage_scraped', 'par_gate_mouths');
    K.prop('large/portcullis_raised', 10, 23, { dim: 0.1 }).prop('murder_corbels', 20, 4).prop('wall_torch', 26, 17).prop('wall_torch', 36, 17).prop('halberd_lean', 4, 8).prop('chain_coil', 6, 23).prop('extras/wheel_ruts', 14, 23);
    K.candles(23, 4);
    K.foe('redhalberd', 24, 23);
  },
  // The Winch Loft: the top of the gate tower, the capstan that raises the grid on its deck. Two of the ward at it.
  barbican_6(r, K) {
    G(K, 'bb_winch_slate_trough', 'bb_beams_chain_eyes', 'bb_winch_timber'); K.air(1, 2, 38, 22).solid(26, 20, 36, 22).solid(24, 22, 25, 22); trap(r, 17);
    back(K, 'bb_winch_timber', 'par_winch_gable');
    K.prop('large/chain_works', 31, 20).prop('large/winch_alcove', 9, 23, { dim: 0.15 }).prop('chain_spill', 22, 23).prop('rope_coil', 14, 23).prop('hoist_block', 20, 6).hang('chain_hook_ceil', 12, 2).hang('chain_hook_ceil', 24, 2);
    K.candles(23, 4, 38);
    K.foe('redspear', 34, 20).foe('redsword', 28, 20);
  },
  // The Murder Room: over the passage, its floor a grate to shoot through. Two timber flights to the loft; a crossbow
  // that has the whole of them in his sights.
  barbican_7(r, K) {
    G(K, 'bb_iron_grate_walk', 'bb_machicolation_underside'); K.air(1, 2, 38, 22);
    K.up(24, 22, 8).solid(32, 15, 38, 16).down(24, 6, 9).solid(14, 6, 23, 7).solid(18, 5, 21, 5); lip(K, 17); trap(r, 17);
    back(K, 'bb_iron_banded', 'par_slot_grids');
    K.prop('murder_grille', 10, 23).prop('shot_pile', 6, 23).prop('powder_kegs', 36, 15).prop('bolt_rack', 30, 23).prop('arrow_slit_pair', 30, 10).prop('fire_buckets', 28, 23).hang('hood_lamp', 8, 2);
    K.candles(23, 4, 36);
    K.foe('redbow', 14, 23);
  },
  // The Guardroom: bunks, dice and the hearth's stepped breast, the way up to the murder room. The font is through its
  // east door; a lantern watchman has the night's duty.
  barbican_8(r, K) {
    G(K); K.air(1, 2, 38, 22).solid(24, 20, 37, 22).solid(26, 17, 35, 22).solid(28, 14, 33, 22).solid(29, 11, 32, 22);
    hung(K, 21, 25, 8, 'bbp_rack_top'); head(K, 18, 20); lip(K, 17); trap(r, 17);
    back(K, 'bb_ashlar_rack', 'par_guard_arcade');
    K.prop('trestle_dice', 8, 23).prop('bench', 12, 23).prop('cloak_rail', 6, 23).prop('arms_rack', 15, 23).prop('dice_barrel', 4, 23).prop('bucket_mop', 21, 23).hang('hanging_lantern', 10, 2);
    K.candles(23, 2, 16);
    K.ent('chest', 31, 11, { item: 'gold', id: r.id });
    K.foe('watchman', 10, 23);
  },
  // The Postern Passage: the bottom of the sally stair, one long flight up to it. A knife-thrower keeps the far end.
  barbican_9(r, K) {
    G(K, 'bb_earth_straw', 'bb_barrel_vault_ashlar', 'bb_slate_rubble'); K.air(1, 2, 38, 22).up(2, 22, 15).solid(17, 8, 27, 9);
    head(K, 19, 21); lip(K, 17);
    back(K, 'bb_slate_rubble', 'par_rain_granite');
    K.prop('straw_heap', 30, 23).prop('barrel', 36, 23).prop('rope_heap', 25, 8).prop('wall_torch', 30, 17).prop('drain_spout', 12, 14);
    K.candles(23, 22);
    K.foe('knifeman', 24, 23);
  },
  // The Cistern: the garrison's water under the yard, its kerb stepped, the ladder through it. A ward burns on the
  // watch lights.
  barbican_a(r, K) {
    G(K, 'bb_winch_slate_trough', 'bb_barrel_vault_ashlar'); K.air(1, 2, 38, 22).solid(26, 21, 36, 22).solid(29, 19, 33, 22); ladder(K, 17, 23); trap(r, 17);
    back(K, 'bb_granite_chipped', 'par_moat_wall');
    K.prop('bgobj/well_house', 31, 19, { dim: 0.1 }).prop('bgobj/pump_trough', 9, 23, { dim: 0.15 }).prop('water_butt', 14, 23).prop('fire_buckets', 24, 23).prop('well_windlass', 37, 23);
    K.candles(23, 3, 12, 24, 38); K.candles(21, 27, 35);
    K.foe('redsword', 31, 19);
    r.scen = { type: 'snuff', title: 'THE WATCH LIGHTS', text: 'A WARD BURNS ON THE WATCH LIGHTS. PUT OUT EVERY ONE.', pool: ['redspear', 'snatcher'], points: [P(4, 23), P(12, 23), P(36, 23)], max: 3, every: 110 };
  },
  // The Sally Stair: under the well kerb of the yard, a stone stair built against the wall and a landing off it. The
  // first cutpurse waits at its foot.
  barbican_b(r, K) {
    G(K, 'bb_gate_flags_ruts', 'bb_barrel_vault_ashlar'); K.air(1, 2, 38, 22).up(24, 22, 12, 22).solid(36, 11, 38, 22);
    hung(K, 21, 32, 8, 'bbp_stair_landing'); head(K, 18, 20); lip(K, 17); trap(r, 17);
    back(K, 'bb_ashlar_bracket_soot', 'par_stair_wall');
    K.prop('crate_stack', 6, 23).prop('broken_crate', 12, 23).prop('wall_lantern', 10, 17).prop('rope_peg', 20, 16).prop('barrel', 37, 11).prop('extras/boot_scuffs', 14, 23);
    K.candles(23, 3);
    K.foe('snatcher', 9, 23);
  },
};
const DRESS = {
  save: (K) => back(G(K), 'bb_ashlar_rack', 'par_guard_arcade'),
  warp: (K) => back(G(K, 'bb_wallwalk_flags_gutter', 'bb_barrel_vault_ashlar'), 'bb_granite_chipped', 'par_turret_tops'),
  relic: (K) => back(G(K, 'bb_winch_slate_trough', 'bb_beams_chain_eyes'), 'bb_winch_timber', 'par_winch_gable').prop('extras/winch_post', 8, 23).prop('extras/winch_post', 31, 23),
  secret: (K) => back(G(K, 'bb_earth_straw', 'bb_barrel_vault_ashlar', 'bb_slate_rubble'), 'bb_slate_rubble', 'par_fog_passage').prop('extras/cobweb_corner', 3, 6).prop('broken_crate', 30, 23),
  boss: (K) => G(K, 'bb_carriageway_setts', 'bb_portcullis_roof_slots').platKind('bbp_hoarding_gallery') && back(K, 'bb_ashlar_rack', 'par_slot_grids', 0.7, K.W, K.H)
    .prop('extras/winch_post', 5, K.H - 2).prop('extras/winch_post', K.W - 5, K.H - 2).prop('chain_spill', 12, K.H - 2).prop('chain_spill', K.W - 12, K.H - 2),
};

export function buildBarbican(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);
  // the Bull lays its own galleries when it wakes (src/bosses/barbican.js): the arena is only dressed here
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
