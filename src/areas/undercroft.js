import {alternate} from '../bosses/selection.js';
// The Undercroft, room by room: the vintner's cellars and larders under the cloister, reached down its well and through
// the low way only a slide passes. Brick barrel vaults, oak, casks; no sky anywhere, so depth comes from the far vaults
// sliding behind the big rooms. Rules: docs/LEVEL_DESIGN.md. Art: the undercroft library (docs/UNDERCROFT_LIBRARY.md).
import { TILE, T } from '../rooms.js';
import { buildRoom, shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const TREAD = 'slate_larder', LIP = 'gutter_grate';
const U = (K, floor = 'wine_flags', ceil = 'brick_barrel_vault') => K.skin('vault_herring', floor, ceil, 2, 0.34).fog().tone(0.72, ['#a98a62', '#8a6a4a', '#5c423e', '#30222a', '#1c1420']);
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'gutter_grate') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
// An open flight: upS rises to the right from the floor under row y at column x, n rows; dnS rises to the left, its head at (x, y).
const upS = (K, x, y, n) => K.up(x, y, n);
const dnS = (K, x, y, n) => K.down(x, y, n);
// the cellar's vice: a stone stair-well in section under a hatch, winders alternating round its newel
function vice(K, hx, from) {
  K.wall('stair_cellar_stone', hx + 1, 2, hx + 6, from - 1, 0.7, 1).wall('vault_herring', hx, 2, hx, from - 1, 0.3, 1).wall('vault_herring', hx + 7, 2, hx + 7, from - 1, 0.3, 1).wall('vault_herring', hx + 3, 8, hx + 4, from - 1, 0.45, 1);
  let y = 6, right = true; const rows = []; while (y < from - 3) { rows.push([y, right]); y += 4; right = !right; }
  const low = rows[rows.length - 1][0]; if (from - low > 4) K.solid(hx + 1, low + 4, hx + 6, from - 1);
  for (const [q, rt] of rows) K.plat(rt ? hx + 4 : hx + 1, rt ? hx + 6 : hx + 3, q, TREAD);
  K.plat(hx, hx + 1, 2, LIP);
}

const ROOM = {
  // The Well Bottom: he comes down the cloister's well into its cistern. A wall of brick stands across the cellar with a
  // gap at its foot that only a slide passes; beyond it the first cellar, and one rat.
  undercroft_j(r, K) {
    U(K); K.air(1, 2, 78, 22).solid(38, 2, 41, 20).solid(1, 2, 8, 8).solid(70, 2, 78, 7);
    vice(K, 17, 23);
    K.wall('saltpetre_lime', 0, 0, 37, 24, 0.82).wall('vault_herring', 42, 0, 79, 24).band('cistern_arches', 1, 37, 23).band('brick_arcade', 42, 78, 23);
    K.prop('bgobj/lead_cistern', 30, 23, { dim: 0.12 }).prop('pail_dipper', 12, 23).prop('extras/drip_pool', 26, 23).prop('extras/moss_base', 6, 23).prop('extras/drip_streak', 10, 14).prop('spout_basin', 34, 19)
      .prop('stave_barrel', 48, 23).prop('hogshead_ash', 51, 23).prop('vintner_sign', 60, 17).prop('cask_skids', 68, 23).prop('cellar_torch', 46, 19).prop('cellar_torch', 74, 19).prop('rope_coil', 56, 23);
    K.candles(23, 10, 44, 64);
    K.foe('vaultweaver', 58, 14); K.foe('rat', 62, 23);
  },
  // The Cellar Head: where the cellars part, under a barrel vault with the first great tun. One slime, slow, on flat ground.
  undercroft_k(r, K) {
    U(K); K.air(1, 2, 38, 22).solid(1, 2, 7, 8).solid(32, 2, 38, 8).solid(8, 2, 12, 4).solid(27, 2, 31, 4); trap(r, 17);
    K.wall('vault_herring').band('cask_cradles', 1, 38, 23);
    K.prop('large/great_tun', 28, 23).prop('cask_chocks', 9, 23).prop('step_ladder', 22, 23).prop('tap_board', 14, 18).prop('stool_jug', 34, 23).prop('extras/wine_pool', 25, 23).hang('hung_lantern', 20, 2);
    K.candles(23, 6, 15);
    K.foe('slime', 28, 23);
  },
  // The Cask Stair: three flights down between the stillages, landings stacked with casks, to the long cellar's door and
  // the grate over the great cellar.
  undercroft_l(r, K) {
    U(K); K.air(1, 2, 38, 47);
    K.plat(19, 22, 6, TREAD).plat(17, 18, 2, LIP).solid(16, 10, 38, 11);
    upS(K, 4, 21, 12); K.solid(1, 22, 14, 23); dnS(K, 15, 22, 12); K.solid(22, 34, 38, 35); upS(K, 8, 47, 14); trap(r, 17);   // the last flight runs down to the floor
    K.wall('vault_herring', 0, 0, 39, 49).band('bottle_bins', 16, 38, 10, { dim: 0.45 }).band('cask_cradles', 1, 38, 48).band('brick_arcade', 22, 38, 34, { dim: 0.45 });
    K.prop('stave_barrel', 34, 10).prop('hogshead_ash', 30, 10).prop('cask_chocks', 5, 22).prop('bottle_crate', 33, 34).prop('salt_barrel', 29, 34).prop('cask_stillage', 28, 48).prop('sack_tall', 34, 48)
      .prop('cellar_torch', 3, 17).prop('cellar_torch', 36, 29).prop('cellar_torch', 4, 43).prop('extras/web_ul', 2, 4);
    K.candles(48, 6, 32); K.candles(34, 26);
    K.ent('chest', 36, 34, { item: 'gold', id: r.id });
    K.foe('duskbat', 30, 12).foe('rat', 32, 34);
  },
  // The Great Tun Shaft: four cellar floors round the hoist well, a flight down from each west floor to a landing and a
  // flight back. The east floors are reached by the drop from the landing above, or the leap across the well. The lowest
  // storey is one long open stair down over the cask bay to the font's door; what is kept in the bay is under its head.
  undercroft_m(r, K) {
    U(K, 'skid_rails'); K.air(1, 2, 38, 97);
    for (const f of [23, 48]) { const o = f === 48 ? 9 : 0; K.solid(1, f, 17, f + 1); dnS(K, 18, f, 13); K.solid(26 - o, f + 13, 38, f + 14); upS(K, 14 - o, f + 24, 12); K.solid(23, f, 38, f); }   // o: the third floor's flight back stands well in on its landing, so the way on down runs under it
    K.solid(1, 73, 10, 74); dnS(K, 11, 73, 25); K.solid(16, 73, 38, 73);   // the lowest storey: one long open stair down to the font's door (its foot three tiles short of it: the door opens onto the floor)
    K.wall('vault_herring', 0, 0, 39, 99).band('pier_hall', 1, 38, 23, { dim: 0.5 }).band('cask_cradles', 1, 38, 48).band('vat_row', 1, 38, 73, { dim: 0.45 }).band('brick_arcade', 1, 38, 98, { dim: 0.5 });
    K.prop('bgobj/jib_hoist', 28, 73, { dim: 0.3 }).prop('bgobj/cask_scaffold', 11.5, 98, { dim: 0.3 }).prop('stave_barrel', 4, 23).prop('hogshead_ash', 8, 48).prop('grain_sacks', 34, 48).prop('bottle_bin', 5, 73).prop('sack_truck', 33, 73).prop('demijohn', 31, 36)
      .prop('barrow', 30, 61).prop('cellar_torch', 3, 19).prop('cellar_torch', 36, 44).prop('cellar_torch', 3, 69).prop('cellar_torch', 2, 94).prop('extras/wine_run', 12, 60).prop('cask_chocks', 10, 98).prop('extras/straw_scatter', 16, 98);
    K.hang('tackle_block', 21, 2);
    K.candles(23, 12); K.candles(48, 30); K.candles(73, 8); K.candles(98, 6, 28);
    r.plateHand = { '0,3': [] };   // the bay's back wall is the scaffold's: no plate behind it
    K.ent('chest', 32, 23, { item: 'gold', id: r.id }).ent('chest', 3, 98, { item: 'gold', id: r.id + ':bay' });
    K.foe('rat', 37, 36).foe('duskbat', 26, 50).foe('rat', 9, 73).foe('slime', 8, 98);   // the slime keeps the bay
  },
  // The Rat Run: a long low cellar of bottle bins, the way to the wayring. The first time through the rats come out of
  // every bin, and their king after them.
  undercroft_n(r, K) {
    U(K, 'edge_brick', 'groin_rough'); K.air(1, 2, 118, 22).solid(40, 2, 43, 9).solid(78, 2, 81, 9).solid(100, 2, 118, 6); for (const x of [40, 78]) K.wall('vault_herring', x, 10, x + 3, 22, 0.45, 1);
    K.up(52, 22, 3, 22).solid(55, 20, 68, 22).down(69, 20, 3, 22);
    vice(K, 17, 23); K.plat(86, 90, 20, 'bottle_binn').plat(93, 97, 17, 'keg_row'); for (const [x, y] of [[86, 21], [90, 21], [93, 18], [97, 18]]) K.pole(x, y, 23, ['#2b1814', '#653c22', '#8a5a30', '#45271a', '#2b1814']);   // both stand on posts
    K.wall('vault_herring', 0, 0, 119, 24).band('bottle_bins', 1, 39, 23).band('crate_wall', 44, 77, 23).band('pickle_shelves', 82, 118, 23, { dim: 0.5 });
    K.prop('bottle_crate', 8, 23).prop('bottle_bin', 30, 23).prop('demijohn', 36, 23).prop('rat_trap', 48, 23).prop('grain_sacks', 60, 20).prop('sack_slump', 64, 20).prop('flour_bin', 74, 23)
      .prop('extras/gnaw_corner', 84, 23).prop('extras/straw_scatter', 100, 23).prop('straw_bale', 108, 23).prop('cheese_stack', 112, 23).prop('cellar_torch', 26, 19).prop('cellar_torch', 72, 19).prop('cellar_torch', 104, 19).prop('bottles_lying', 46, 23);
    K.candles(23, 10, 34, 50, 76, 106);
    K.ent('chest', 95, 17, { item: 'gold', id: r.id });
    K.foe('rat', 34, 23).foe('rat', 60, 20).foe('rat', 74, 23).foe('grub', 100, 23);
    r.scen = { type: 'nests', title: 'THE BREEDING CASKS', text: 'THE RATS BREED IN THE CASKS. BREAK EVERY ONE, AND MEET THEIR KING.', note: 'BREAK THE CASKS', lastTitle: 'THE RAT KING', lastNote: 'SLAY THE RAT KING', won: 'THE CELLAR IS CLEAN',
      nests: [P(40, 23), P(57, 20), P(88, 23), P(102, 23)], ref: 'scenery/stave_barrel', broke: 'scenery/burst_cask', hp: 4, pool: ['rat'], brood: 2, every: 150, max: 6, last: at('ratking', 62, 20) };
  },
  // The Press Room: the great beam press on its bed, the vice up to the buttery and the grate down to the salt vault.
  undercroft_o(r, K) {
    U(K, 'end_grain', 'joist_hooks'); K.air(1, 2, 78, 22); vice(K, 17, 23); trap(r, 57);
    K.up(30, 22, 3, 22).solid(33, 20, 50, 22).down(51, 20, 3, 22);
    K.wall('vault_herring', 0, 0, 79, 24).band('vat_row', 1, 78, 23, { dim: 0.5 });
    K.prop('bgobj/beam_press', 42, 20, { dim: 0.08 }).prop('large/cheese_press', 70, 23).prop('grape_hod', 28, 23).prop('scald_tub', 8, 23).prop('funnel_rack', 66, 18).prop('ladle_rack', 23, 18).prop('extras/wine_splash', 54.5, 23).prop('bucket_mop', 76, 23)
      .hang('hung_lantern', 30, 2).hang('hung_lantern', 54, 2);
    K.candles(23, 12, 26, 64);
    K.foe('slime', 44, 20).foe('slime', 68, 23);
  },
  // The Great Cellar: two storeys of tuns. A gallery from the bottle walk, flights down past a landing to the floor; the
  // stair-well up to the cask stair stands on the landing. The vermin come for him here, the first time.
  undercroft_p(r, K) {
    U(K); K.air(1, 2, 78, 47).solid(1, 23, 30, 24);
    dnS(K, 31, 23, 13); K.solid(42, 36, 62, 37); upS(K, 30, 47, 12); vice(K, 57, 36);
    K.par('vista_vaults', 0.5, 150, { dim: 0.5 }).par('pier_hall', 0.7, 0, { dim: 0.5 });
    K.wall('vault_herring', 0, 0, 79, 9).wall('vault_herring', 0, 25, 30, 49).wall('vault_herring', 66, 0, 79, 49).band('carved_tuns', 1, 30, 48, { dim: 0.42 }).band('cask_cradles', 1, 30, 23, { dim: 0.45 }).band('larder_shelves', 66, 78, 30, { dim: 0.5 }).band('bottle_bins', 66, 78, 48, { dim: 0.5 });
    K.prop('large/great_tun', 10, 48).prop('large/bottling_table', 23, 48).prop('bgobj/tun_cradle', 70, 48, { dim: 0.1 }).prop('large/vat_stair', 50, 48, { dim: 0.2 }).prop('stave_barrel', 26, 23).prop('hoop_post', 6, 23)
      .prop('tasting_table', 16, 23).prop('extras/post_oak', 36, 48, { dim: 0.2 }).prop('cellar_torch', 4, 19).prop('cellar_torch', 74, 44).prop('cellar_torch', 34, 44).prop('extras/wine_pool', 14, 48)
      .hang('candle_beam', 50, 2).hang('candle_beam', 20, 2);
    K.candles(48, 6, 40, 68); K.candles(23, 10, 28); K.candles(36, 46);
    K.foe('slime', 18, 48).foe('rat', 46, 48).foe('rat', 66, 48).foe('hound', 14, 23).foe('duskbat', 50, 38);
    r.scen = { type: 'vigil', title: 'THE CELLAR WAKES', text: 'THE DOORS ARE SEALED. HOLD OUT UNTIL THE VERMIN TIRE.', time: 1800, pool: ['rat', 'rat', 'duskbat', 'slime', 'rat'], points: [P(8, 48), P(38, 48), P(72, 48), P(50, 36), P(22, 23)], max: 5, every: 70 };
  },
  // The Bottle Walk: a dead end of racked bottles, spiders in its vault, a chest on the bin bank at its west end.
  undercroft_q(r, K) {
    U(K, 'wine_flags', 'cobweb_timber'); K.air(1, 2, 78, 22).solid(1, 19, 10, 22).solid(11, 21, 12, 22).solid(40, 2, 52, 9); trap(r, 17);
    K.wall('vault_herring', 0, 0, 79, 24).band('bottle_bins', 1, 38, 23).band('brick_arcade', 39, 53, 23, { dim: 0.5 }).band('demijohn_row', 54, 78, 23, { dim: 0.3 });
    K.prop('bottle_bin', 24, 23).prop('bottle_crate', 30, 23).prop('demijohn', 56, 23).prop('bottle_shelf', 62, 18).prop('tally_slate', 34, 18).prop('extras/web_sheet', 46, 14).prop('extras/web_ur', 76, 6).prop('extras/glass_glints', 44, 23)
      .prop('bottles_lying', 66, 23).prop('lantern_crate', 60, 23).prop('extras/web_floor', 12, 23).hang('hung_lantern', 28, 2);
    K.candles(23, 36, 60); K.candles(19, 3);
    K.ent('chest', 7, 19, { item: 'arms', id: r.id }).ent('chest', 36, 16, { item: 'gold', id: r.id + ':bins' });
    K.plat(14, 38, 16, 'prop_shelf'); for (const x of [14, 22, 30, 38]) K.pole(x, 17, 23, ['#2b1814', '#653c22', '#8a5a30', '#45271a', '#2b1814']);   // the bin-top gallery: off the west bank, across the racks under the spiders' vault
    K.foe('jawjack', 49, 23);
    K.foe('spider', 24, 2).foe('spider', 46, 10).foe('rat', 35, 23);
    K.foe('gorehide', 61, 23);
  },
  // The Sump: the lowest drain, entered by one stair-well and left by the other. Rot carpets on the wet floor between.
  undercroft_r(r, K) {
    U(K, 'lees_runnel', 'groin_rough'); K.air(1, 2, 78, 22).solid(29, 2, 49, 8); vice(K, 57, 23); vice(K, 17, 23);
    K.wall('saltpetre_lime', 0, 0, 79, 24, 0.82).band('cistern_arches', 1, 78, 23, { dim: 0.5 });
    K.prop('extras/drain_outlet', 39, 23).prop('extras/drip_pool', 33, 23).prop('extras/drip_pool', 45, 23).prop('extras/moss_base', 52, 23).prop('pail_dipper', 70, 23).prop('extras/drip_streak', 36, 20).prop('extras/drip_streak', 42, 21)
      .prop('extras/nitre_bloom', 8, 16).prop('extras/moss_tuft', 72, 15).prop('tin_lantern', 28, 23).prop('extras/damp_patch', 66, 18);
    K.candles(23, 10, 74);
    K.ent('chest', 3, 23, { item: 'gold', id: r.id });
    K.foe('sumpglutton', 39, 23); // guards the drain between the two rot carpets
    K.sentry('mold', 34, 23).sentry('mold', 44, 23); K.foe('grub', 67, 23);
    K.foe('vaultweaver', 5.5, 14, { opt: { leash: 88 } });   // a second weaver lairs in the dead bay west of the stair-well, and keeps to it
  },
  // The Long Cellar: four bays of vats and tuns with the cooper's loft over the third. It is reached only from below and
  // left only by the vice at its west end. Quiet: the nests below it are fight enough. A cooper's staging runs along the
  // heads of the carved tuns, a hop off the loft: the chest is at its far end.
  undercroft_s(r, K) {
    U(K, 'skid_rails'); K.air(1, 2, 158, 22); vice(K, 17, 23); trap(r, 57);
    for (const x of [44, 78, 136]) { K.solid(x, 2, x + 3, 9); K.wall('vault_herring', x, 10, x + 3, 22, 0.45, 1); }   // each pier of the vault goes on down the back wall
    K.solid(100, 14, 128, 15); upS(K, 91, 22, 9); dnS(K, 129, 14, 9);
    K.plat(59, 95, 14, 'sawhorse_planks'); for (const x of [59.2, 68.5, 77.5, 87, 95]) K.pole(x, 15, 23, ['#2b1814', '#653c22', '#8a5a30', '#45271a', '#2b1814']);   // its posts stand in the gaps between the tuns
    K.wall('vault_herring', 0, 0, 159, 24).band('vat_row', 1, 43, 23, { dim: 0.45 }).band('carved_tuns', 48, 99, 23, { dim: 0.45 }).band('cooperage_loft', 100, 135, 23, { dim: 0.45 }).band('sack_stacks', 140, 158, 23, { dim: 0.45 });
    K.prop('large/cooper_bench', 114, 14).prop('stave_bundle', 104, 14).prop('hoop_post', 124, 14).prop('shaving_horse', 108, 23).prop('burst_cask', 122, 23).prop('oak_shavings', 112, 23).prop('extras/post_oak', 102, 23, { dim: 0.15 }).prop('extras/post_oak', 126, 23, { dim: 0.15 })
      .prop('cask_stillage', 30, 23).prop('stave_barrel', 34, 23).prop('step_ladder', 70, 23).prop('tasting_table', 76, 23).prop('grain_sacks', 146, 23).prop('sack_tall', 150, 23).prop('cellar_torch', 10, 19).prop('cellar_torch', 66, 19).prop('cellar_torch', 142, 19);
    K.hang('hung_lantern', 30, 2).hang('hung_lantern', 70, 2).hang('hung_lantern', 150, 2);
    K.candles(23, 8, 38, 50, 74, 96, 140); K.candles(14, 106, 122);
    r.plateHand = { '2,0': [] };   // the carved tuns and the staging are this bay's wall: no plate over them
    K.ent('chest', 61, 14, { item: 'arms', id: r.id }).ent('chest', 150, 23, { item: 'gold', id: r.id });
    K.foe('rat', 36, 23).foe('rat', 72, 23).foe('rat', 80, 23).foe('duskbat', 94, 2).foe('duskbat', 114, 16).foe('shroom', 142, 23);
  },
  // The Buttery: the larder over the press room, a dead end worth the climb. Something keeps watch over its shelves.
  undercroft_t(r, K) {
    U(K, 'trap_planks', 'joist_hooks'); K.air(1, 2, 78, 22).solid(46, 21, 51, 22).solid(52, 19, 78, 22); trap(r, 17, 'trolley_deck');
    K.wall('vault_herring', 0, 0, 79, 24).band('larder_shelves', 1, 78, 23, { dim: 0.45 });
    K.prop('large/larder_wall', 66, 19).prop('large/butcher_block', 36, 23).prop('meat_safe', 74, 19).prop('butter_churn', 56, 19).prop('cheese_stack', 60, 19).prop('pickle_crock', 8, 23).prop('crock_pair', 12, 23).prop('bread_trough', 28, 23)
      .prop('root_basket', 44, 23).prop('cheese_dome', 20, 18).prop('extras/straw_scatter', 32, 23);
    K.hang('ham_pair', 8, 2).hang('sausage_loops', 26, 2).hang('garlic_braid', 44, 2).hang('cheese_nets', 58, 2).hang('dried_herbs', 70, 2);
    K.candles(23, 6, 30); K.candles(19, 54, 76);
    K.ent('chest', 70, 19, { item: 'arms', id: r.id });
    K.foe('rat', 34, 23).foe('slime', 62, 19);
    r.scen = { type: 'ambush', title: 'THE BUTTERY IS WATCHED', text: 'THE HATCH DROPS SHUT. SLAY WHAT KEEPS THE LARDER.', waves: [[at('rat', 30, 23), at('rat', 44, 23), at('rat', 62, 19)], [at('hound', 34, 23), at('hound', 66, 19), at('duskbat', 50, 8)]] };
  },
  // The Sump Head: a chained mastiff keeps the door to the dumbwaiter. Met alone, with the length of its chain to learn.
  undercroft_u(r, K) {
    U(K); K.air(1, 2, 38, 22).solid(28, 2, 38, 12); trap(r, 17);
    K.wall('vault_herring').band('bin_doors', 1, 38, 23, { dim: 0.45 }).band('cobweb_beams', 1, 27, 14, { dim: 0.2 });
    K.prop('wall_ring', 33, 18).prop('straw_bale', 29, 23).prop('extras/straw_wisp', 31, 23).prop('pail_dipper', 10, 23).prop('key_board', 8, 18).prop('salt_barrel', 5, 23).prop('extras/gnaw_corner', 4, 23);
    K.candles(23, 26, 34);
    K.ent('chest', 36, 23, { item: 'gold', id: r.id });   // what the mastiff is chained to keep
    K.sentry('mastiff', 33, 23);
  },
  // The Coal Hole: a small store off the great cellar, grubs in the coal, the grate down to the ice well.
  undercroft_v(r, K) {
    U(K, 'rut_earth', 'underfloor'); K.air(1, 2, 38, 22).solid(1, 2, 12, 10).solid(1, 20, 6, 22); trap(r, 17, 'trolley_deck');
    K.wall('vault_herring', 0, 0, 39, 24, 0.8).band('sack_stacks', 25, 38, 23, { dim: 0.5 });
    K.prop('extras/hatch_frame', 18, 8).prop('extras/soot_smear', 18, 13).prop('coal_brazier', 30, 23).prop('firing_basket', 14, 23).prop('barrow', 19, 23).prop('extras/scorch_floor', 18, 23).prop('extras/scorch_floor', 30, 23).prop('bucket_mop', 4, 20).prop('air_grille', 24, 17);
    K.candles(23, 34);
    K.foe('grub', 14, 23).foe('grub', 25, 23);
  },
  // The Dumbwaiter: the through way runs along its floor; a flight and a half climb past the hoist to the west door.
  undercroft_w(r, K) {
    U(K, 'wine_flags', 'underfloor'); K.air(1, 21, 38, 72).solid(1, 48, 16, 49);
    upS(K, 15, 72, 12); K.solid(27, 61, 38, 62); dnS(K, 17, 48, 13);   // its foot three tiles along the landing from the head of the flight below, so the two never run through each other
    K.wall('vault_herring', 0, 0, 39, 74).band('pipework_wall', 1, 38, 73, { dim: 0.45 }).band('bin_doors', 1, 12, 48, { dim: 0.5 }).band('lantern_ribs', 13, 38, 34, { dim: 0.25 }).band('cobweb_beams', 1, 38, 33, { dim: 0.25 });
    K.prop('bgobj/dumbwaiter_shaft', 33, 61, { dim: 0.12 }).prop('sack_truck', 30, 73).prop('grain_sacks', 34, 73).prop('call_bell', 31, 68).prop('stave_barrel', 4, 48).prop('cellar_torch', 4, 68).prop('cellar_torch', 6, 43).prop('rope_coil', 29, 61);
    K.hang('tackle_block', 20, 21);
    K.candles(73, 8); K.candles(61, 36);
    K.foe('hound', 22, 73).foe('duskbat', 22, 21).foe('rat', 32, 61);
  },
  // The Still Room: a nook over the long cellar, copper stills and a chest, the barred way on beyond.
  undercroft_x(r, K) {
    U(K, 'wine_flags', 'lath_plaster'); K.air(1, 2, 38, 22).solid(1, 2, 10, 9); trap(r, 17);
    K.wall('vault_herring').band('still_room', 1, 32, 23, { dim: 0.42 });
    K.prop('hogshead_ash', 20, 23).prop('tasting_table', 28, 23).prop('stool_jug', 33, 23).prop('gauge_rack', 8, 18).prop('demijohn', 5, 23).prop('extras/wine_splash', 24, 23).hang('hung_lantern', 30, 2);
    K.candles(23, 12, 36);
    K.ent('chest', 6, 23, { item: 'gold', id: r.id });
    K.foe('spider', 26, 2).foe('thornling', 12, 23).foe('thornling', 15, 23);   // a clutch hatched by the chest
  },
  // The Cistern Stair: four flights up three storeys beside the rain cistern, to the far wayring.
  undercroft_y(r, K) {
    U(K, 'wine_flags', 'groin_rough'); K.air(1, 2, 38, 72);
    dnS(K, 23, 60, 13); K.solid(1, 60, 22, 61); upS(K, 2, 59, 13); K.solid(15, 47, 38, 48); dnS(K, 13, 34, 13); K.solid(1, 34, 12, 35); upS(K, 2, 33, 11); K.solid(13, 23, 38, 24);   // the third flight turns short of the sluice
    K.wall('saltpetre_lime', 0, 0, 39, 74, 0.82).band('cistern_arches', 1, 38, 73, { dim: 0.5 }).band('lime_stalactites', 1, 38, 23, { dim: 0.5 });
    K.prop('bgobj/lead_cistern', 12, 73, { dim: 0.15 }).prop('bgobj/sluice_gate', 32.5, 47, { dim: 0.2 }).prop('pail_dipper', 20, 60).prop('extras/moss_base', 6, 60).prop('extras/drip_pool', 30, 73).prop('spout_basin', 8, 30).prop('extras/nitre_bloom', 30, 56)
      .prop('cellar_torch', 36, 68).prop('cellar_torch', 3, 43).prop('cellar_torch', 36, 30).prop('cellar_torch', 30, 19).prop('extras/drip_streak', 20, 52);
    K.candles(73, 6); K.candles(47, 34); K.candles(23, 20);
    K.ent('chest', 3, 73, { item: 'gold', id: r.id });
    K.foe('spider', 10, 36).foe('spider', 30, 49).foe('slime', 26, 23).foe('thornling', 8, 60).foe('thornling', 13, 60);   // and a clutch on the wet landing
  },
  // The Salt Vault: pans and heaps of grey salt under the press room, a quiet store on the way to the font.
  undercroft_z(r, K) {
    U(K, 'rut_earth', 'groin_rough'); K.air(1, 2, 78, 22); vice(K, 57, 23);
    K.up(20, 22, 2, 22).solid(22, 21, 32, 22).down(33, 21, 2, 22).solid(1, 2, 14, 8);
    K.wall('saltpetre_lime', 0, 0, 79, 24, 0.82).band('salt_vault', 1, 78, 23, { dim: 0.42 });
    K.prop('bgobj/salting_trough', 42, 23, { dim: 0.12 }).prop('salt_barrel', 26, 21).prop('salt_barrel', 29, 21).prop('sack_tall', 72, 23).prop('grain_sacks', 68, 23).prop('barrow', 12, 23).prop('extras/nitre_bloom', 50, 16).prop('cellar_torch', 16, 19).prop('cellar_torch', 74, 19);
    K.candles(23, 8, 36, 52);
    K.plat(38, 47, 20, 'crib_stack'); for (const x of [38, 47]) K.pole(x, 21, 23, ['#2b1814', '#653c22', '#8a5a30', '#45271a', '#2b1814']);
    K.ent('chest', 45, 20, { item: 'gold', id: r.id });
    K.foe('grub', 30, 21).foe('grub', 46, 23).foe('slime', 70, 23);
  },
  // The Hound Yard: the last cellar before the butcher's walk. Two hounds, where he has met one.
  undercroft_10(r, K) {
    U(K, 'rut_earth', 'joist_hooks'); K.air(1, 2, 38, 22).solid(1, 2, 9, 9).solid(1, 20, 5, 22); trap(r, 17, 'trolley_deck');
    K.plat(24, 29, 19, 'butcher_block'); K.wall('vault_herring').band('chain_hooks', 1, 38, 15, { dim: 0.3 }).band('brick_arcade', 1, 38, 23, { dim: 0.5 });
    K.prop('straw_bale', 8, 23).prop('extras/straw_scatter', 13, 23).prop('wall_ring', 7, 14).prop('wall_ring', 28, 18).prop('butcher_stump', 4, 20).prop('salting_trough', 30, 23).prop('extras/gnaw_corner', 26, 23);
    K.candles(23, 34);
    // Cross above the hounds on the salt bins, leaving the trap open.
    const oak = ['#2b1814', '#653c22', '#8a5a30', '#45271a', '#2b1814'];
    K.pole(9, 17, 23, oak).pole(14, 17, 23, oak).pole(24, 20, 23, oak).pole(28, 20, 23, oak);
    K.pole(17, 2, 14, ['#232a40', '#5d6c88']).pole(20, 2, 14, ['#232a40', '#5d6c88']);
    K.plat(9, 14, 17, 'grain_bin').plat(17, 20, 14, 'hoop_rack')
      .prop('bottle_crate', 11, 17).prop('sack_slump', 19, 14);
    K.foe('hound', 9, 23).foe('hound', 25, 23);
  },
  // The Ice Well: the font to the west, the gaol's barred door to the east, a trap of planks between them over the ice
  // store. What is kept cold down there is worth the climb back.
  undercroft_11(r, K) {
    U(K, 'wine_flags', 'groin_rough'); K.air(1, 2, 38, 47).solid(1, 23, 26, 24).solid(34, 23, 38, 23); upS(K, 22, 34, 12); K.plat(27, 32, 23, 'trolley_deck');   // the stair up out of the ice store comes through the trap: its head is flush in the deck
    vice(K, 17, 23); upS(K, 4, 47, 13); K.solid(17, 35, 38, 36).solid(38, 31, 38, 34);   // (the wall's foot stands in a tile, so the landing under the stair is a bare nook and the stair is simply walked)
    K.wall('vault_herring', 0, 0, 39, 24).wall('saltpetre_lime', 0, 25, 39, 49, 0.82).band('ice_store', 1, 38, 48, { dim: 0.4 }).band('bin_doors', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/ice_door', 30, 48, { dim: 0.15 }).prop('straw_bale', 20, 48).prop('extras/straw_scatter', 26, 48).prop('meat_safe', 22, 35).prop('pail_dipper', 12, 48).prop('cellar_torch', 6, 19).prop('cellar_torch', 34, 19).prop('cellar_torch', 36, 43);
    K.candles(23, 10); K.candles(48, 16);
    K.ent('chest', 36, 48, { item: 'arms', id: r.id });
    K.foe('slime', 28, 48); K.sentry('mold', 14, 48);
    K.foe('vaultweaver', 34, 40, { opt: { leash: 88 } });   // the third hangs under the landing, over what the ice store keeps
  },
  // The Butcher's Walk: the way to him. Nothing alive: the carcass rail, the salting troughs, his door at the west end.
  undercroft_12(r, K) {
    U(K, 'trap_planks', 'joist_hooks'); K.air(1, 2, 78, 22).solid(60, 2, 78, 8); vice(K, 17, 23);
    K.wall('vault_herring', 0, 0, 79, 24, 0.8).band('hung_stores', 1, 59, 14, { dim: 0.2 }).band('smokehouse', 1, 46, 23, { dim: 0.55 });
    K.prop('bgobj/carcass_beam', 64, 23, { dim: 0.2 }).prop('large/butcher_block', 36, 23).prop('salting_trough', 75, 23).prop('butcher_stump', 30, 23).prop('salt_barrel', 56, 23).prop('extras/wine_run', 8, 16).prop('leather_apron', 6, 19).prop('extras/scorch_floor', 12, 23).prop('coal_brazier', 9, 23);
    K.candles(23, 28, 44, 74);
    K.ent('save', 52, 23, { id: r.id });   // the last font before him
  },
};
// the plan's own small rooms, in the cellars' brick
const DRESS = {
  save: (K) => U(K).wall('vault_herring').band('tasting_hall', 1, 38, 23, { dim: 0.45 }).prop('stave_barrel', 5, 23).prop('stool_jug', 34, 23),
  warp: (K) => U(K, 'lees_runnel', 'groin_rough').wall('saltpetre_lime', 0, 0, 39, 24, 0.82).band('cistern_arches', 1, 38, 23, { dim: 0.5 }),
  relic: (K) => U(K, 'end_grain').wall('vault_herring').band('carved_tuns', 1, 38, 23, { dim: 0.42 }).prop('extras/pillar_barrels', 8, 23).prop('extras/pillar_barrels', 31, 23),
  secret: (K) => U(K, 'rut_earth').wall('vault_herring', 0, 0, 39, 24, 0.8).band('bottle_bins', 1, 38, 23, { dim: 0.55 }).prop('extras/web_ul', 3, 6).prop('burst_cask', 30, 23),
  vest: (K) => { const W = K.W, a = Math.round(W * 0.35), b = Math.round(W * 0.68);
    U(K).wall('vault_herring', 0, 0, W - 1, K.H - 1).band('bin_doors', 1, a - 1, 23, { dim: 0.45 }).band('brick_arcade', a, b - 1, 23, { dim: 0.5 }).band('sack_stacks', b, W - 2, 23, { dim: 0.5 })
      .prop('stave_barrel', 8, 23).prop('key_board', 22, 18).prop('cellar_torch', 17, 19).prop('bgobj/cellar_gate', a + 14, 23, { dim: 0.15 }).prop('wall_ring', a + 24, 18).prop('wall_ring', a + 29, 17).prop('straw_bale', a + 27, 23).prop('extras/straw_wisp', a + 31, 23)
      .prop('pail_dipper', a + 5, 23).prop('keg_candle', b - 4, 23).prop('large/larder_cage', b + 12, 23).prop('salt_barrel', b + 20, 23).prop('grain_sacks', b + 24, 23).prop('cellar_torch', b + 6, 19).prop('cellar_torch', W - 12, 19); },
  boss: (K) => U(K, 'trap_planks', 'joist_hooks').wall('vault_herring', 0, 0, K.W - 1, K.H - 1, 0.8).band('smokehouse', 1, K.W - 2, K.H - 2, { dim: 0.45 }).platKind('stave_cradle')
    .prop('extras/pier_brick', 5, K.H - 2).prop('extras/pier_brick', K.W - 5, K.H - 2).prop('coal_brazier', 7.5, K.H - 2).prop('coal_brazier', K.W - 7.5, K.H - 2),
};

export function buildUndercroft(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  buildRoom(r);
  // the Butcher's own ground: one long meat-rail gallery a side, hung on chains, the middle of the larder left open
  if (!alternate && r.kind === 'boss') { for (let i = 0; i < r.g.length; i++) if (r.g[i] === T.PLAT) r.g[i] = T.AIR; r.plat(6, 20, r.h - 8); r.plat(r.w - 21, r.w - 7, r.h - 8); r.ents = r.ents.filter((e) => e.type !== 'candle' || r.at(Math.floor(e.x / TILE), Math.round(e.y / TILE)) !== T.AIR); }
  if (DRESS[r.kind]) DRESS[r.kind](kit(r));
}
// The Undercroft's own changes to the castle's plan: four doors between cellars that stand wall to wall, so its branches
// close into loops (the dry store to the upper wayring; the Long Cellar onto the cask landing; the tun shaft's high ledge
// into the buttery; the sump up onto the coal bank).
export function planUndercroft({ join }) {
  join('undercroft_x', 15, 4, 'undercroft_ar', 14, 4);
  join('undercroft_s', 18, 5, 'undercroft_l', 19, 5, { fb: 22 });
  join('undercroft_m', 20, 4, 'undercroft_t', 21, 4);
  join('undercroft_r', 16, 8, 'undercroft_v', 17, 8, { fb: 20 });
}
