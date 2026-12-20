// The Castle Approach of Phobos, laid out whole by hand (its plan too: `layApproach`). The last district of the city:
// Velscour's road up the black basalt crag to the Castle Gate. At its foot, by the Barracks' parade gate, the Road's
// Foot under the barbican's wall (the hub); the road goes down the quarrymen's hoist into the Old Quarry under it, out
// by the drift to the Toll Post, and climbs the crag in the Great Switchbacks, four tiers on cyclopean walls, to a
// stair up the barbican's foundation and into its gate passage, where the Captain of the Gate is waited for. From the
// passage a sally port drops back to the road's foot, and the barbican's tower climbs to the Crossbow Gallery over the
// gate yard and the Pinnacle Watch, up to the Mages' Rise gate; the gilded gate from Dukes' Row comes up under the
// switchbacks' foot. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/APPROACH_ART.md.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';

const LIP = 'app_gallery_corbels', STONE = ['#a8acb4', '#7c808c', '#54586a', '#34374a', '#1c1d2a'], INK = '#0b0c12';
const B = (K, floor = 'ap_gateyard_flags', ceil = 'ap_ceil_niche_lintels', fill = 'ap_rusticated_gatestone') => K.skin(fill, floor, ceil, 2, 0.26).fog(INK).tone(0.7, STONE, true);
const yard = (r, K, floor = 'ap_road_setts_ribbed', fill = 'ap_cyclopean_polygons', ceil = 'ap_ceil_overhang') => { K.skin(fill, floor, ceil, 2, 0.26).tone(0.7, STONE, true); r.outdoor = true; return K; };
// the night over the crag: the castle (far) and a near ridge of thorn, banner poles or the road's tiers; the storm
// heads only where the gale is (the Pinnacle Watch)
const night = (K, far = 'par_sil_velscour', near = 'par_sil_thorn_ridge', storm = false) => (storm ? K.par('par_sil_storm_heads', 0.06, 150, { drift: 0.02 }) : K).par(far, 0.16, 56, { ground: INK }).par(near, 0.45, 20, { dim: 0.42, ground: INK });
// the gate's own doorways: a way through the open air is bare (no leaf)
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); for (const l of r.links) if (l.bare) { const d = r.doors.find((q) => q.to === l.to); if (d) d.bare = true; } };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'app_chain_hoist_cage', y = r.h - 2) => { r.pl[x0 + ',' + y] = kind; };
const back = (K, k, strip, dim, W = 40, H = 25, foot = H - 2) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, foot, { dim: 0.5 }).wall(k, 0, 0, W - 1, foot - 8, dim, 1);
// A stair that turns back at landings, laid the way src/stairs.js lays one (src/stairart.js draws it, its landings on
// corbels): from the floor of row f at column x, climbing toward d (1 east, -1 west), flights of ns[k] steps, each
// landing running w tiles on past its flight's head (one width, or one for each landing). Returns the last head [x, y].
function zig(r, K, x, f, d, ns, w = 3) {
  let head = null;
  ns.forEach((n, k) => {
    if (d > 0) K.up(x, f - 1, n); else K.down(x - n + 1, f - n, n);
    const top = f - n, hx = x + d * (n - 1); head = [hx, top];
    if (k < ns.length - 1) { const ww = Array.isArray(w) ? w[k] : w, c = x + d * n, a = Math.min(c, c + d * (ww - 1)), b = Math.max(c, c + d * (ww - 1)); K.plat(a, b, top); (r.stairLands = r.stairLands || []).push([a, b, top]); }
    x = hx; f = top; d = -d;
  });
  return head;
}

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the Gate Captain's yard
// (approach_1), the Castle Gate (approach_2), the barbican's gate passage before the yard (approach_3), the Barracks'
// gatehouse (approach_4) and the Road's Foot behind it (approach_5), the warded gate from Mages' Rise (approach_6) and
// its lodge (approach_7), the gilded gate from Dukes' Row (approach_8) and its redoubt (approach_9). Map cells x -10..-2,
// y -4..4. Rooms are made in this order, so their names do not move.
export function layApproach({ A, room, join }) {
  const quarry = room(-8, 2, 2, 2), toll = room(-6, 3, 1, 1), bends = room(-5, 2, 4, 2), tower = room(-5, -1, 1, 2), gallery = room(-4, -1, 3, 1), pinnacle = room(-3, -4, 2, 3);   // a b c d e f
  const warp1 = room(-9, 0, 1, 1, 'warp', { side: 'S' }), warp2 = room(-6, 2, 1, 1, 'warp', { side: 'E' });                                                                         // g h
  const s1 = room(-9, 3, 1, 1, 'secret', { side: 'E', gate: 'seal', prize: 'life' }), s2 = room(-2, 4, 1, 1, 'secret', { side: 'W', gate: 'spirit', prize: 'mana' }), s3 = room(-4, -3, 1, 1, 'secret', { side: 'E', gate: 'high', prize: 'arms' });   // i j k
  const passage = { id: 'approach_3' }, vest = { id: 'approach_4' }, foot = { id: 'approach_5' }, lodge = { id: 'approach_7' }, redoubt = { id: 'approach_9' };
  Object.assign(A, { warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the way in: the wayring over the Barracks' gatehouse; the road down the quarry hoist, out to the Toll Post and onto the switchbacks
  J(warp1, -9, 0, vest, -9, 1, { hx: 6 });
  J(foot, -7, 1, quarry, -7, 2, { hx: 16 }); J(s1, -9, 3, quarry, -8, 3); J(quarry, -7, 3, toll, -6, 3); J(toll, -6, 3, bends, -5, 3);
  // up the crag: the wayring on the last landing, the stair into the barbican's passage; the gilded gate's redoubt under the foot
  J(warp2, -6, 2, bends, -5, 2, { fb: 7 }); J(bends, -5, 2, passage, -5, 1, { hx: 6 }); J(bends, -3, 3, redoubt, -3, 4, { hx: 14 }); J(redoubt, -3, 4, s2, -2, 4);
  // the short way back: the barbican's sally port, high in the Road's Foot's east wall, dropped from (never climbed to)
  J(passage, -5, 1, foot, -6, 1, { fb: 16, apartB: true });
  // the upper road: the barbican's tower, the Crossbow Gallery over the gate yard, the Pinnacle Watch, the warded gate's lodge
  J(passage, -5, 1, tower, -5, 0, { hx: 26 }); J(tower, -5, -1, gallery, -4, -1); J(gallery, -2, -1, pinnacle, -2, -2, { hx: 10 });
  J(pinnacle, -3, -4, lodge, -4, -4); J(s3, -4, -3, pinnacle, -3, -3);
}

const ROOM = {
  // The Road's Foot: the hub, under the barbican's wall. The parade gate from the Barracks behind him, a font by it; the
  // guard post on its pier, the first milestone, the quarrymen's crane over the hoist down into the Old Quarry (the
  // road's way on), the toe of the crag the road climbs over, and high in the barbican's wall at the east end its sally
  // port, a door he sees long before he comes out of it. Spearmen keep the road, a crossbowman the pier.
  approach_5(r, K) {
    yard(r, K, 'ap_road_setts_ribbed', 'ap_cyclopean_polygons'); K.air(1, 0, 118, 22); trap(r, 56);
    K.plat(24, 31, 19, 'app_guard_pier');                                       // the guard post's pier
    K.solid(70, 20, 92, 22).up(67, 22, 3, 22).down(93, 20, 3, 22);               // the toe of the crag
    K.solid(111, 16, 118, 22);                                                  // under the sally port: seven rows of the barbican's footing
    night(K, 'par_sil_velscour', 'par_sil_switchbacks');
    K.wall('ap_cyclopean_polygons', 0, 0, 7, 24, 0.5).wall('ap_rusticated_gatestone', 104, 0, 119, 24, 0.5).wall('ap_cyclopean_polygons', 8, 15, 103, 24, 0.6);
    K.prop('bgobj/apb_retaining_arches', 30, 23, { dim: 0.45 }).prop('bgobj/apb_retaining_arches', 82, 20, { dim: 0.45 }).prop('bgobj/apb_hoist_crane', 52, 23, { dim: 0.4 }).prop('bgobj/apb_banner_pylon', 96, 20, { dim: 0.45 }).prop('large/lg_milestone_shrine', 40, 23, { dim: 0.1 }).prop('large/lg_brazier_halberds', 16, 23, { dim: 0.15 })
      .prop('sf_guard_stones', 28, 19).prop('sf_shield_stake', 25, 19).prop('sf_quivers', 30.5, 19).prop('sf_banner_pole', 21, 23).prop('sf_banner_pole', 64, 23).prop('sf_lamp_pillar', 48, 23).prop('sf_chain_weight', 62.5, 23)
      .prop('sf_milestone', 34, 23).prop('sf_basalt_stumps', 74, 20).prop('sf_thorn_bush', 88, 20).prop('sf_scree_heap', 99, 23).prop('sf_cairn', 108.5, 23).prop('sf_warning_post', 102, 23)
      .prop('sw_horn_shield', 110, 10).prop('sw_guard_lantern', 113, 12).prop('extras/ex_kerb_bollard', 66, 23).prop('extras/ex_cart_ruts', 44, 23).prop('extras/ex_cart_ruts', 100, 23).prop('extras/ex_flamehorn_mark', 107, 10).prop('extras/ex_lichen_streaks', 3, 8);
    K.ent('save', 8, 23, { id: r.id }).ent('brazier', 13, 23)
      .ent('sign', 14, 23, { text: 'THE CASTLE APPROACH. THE ROAD CLIMBS THE CRAG TO THE CASTLE GATE. NO MAN PASSES WITHOUT THE CAPTAIN\'S LEAVE.' })
      .ent('sign', 51, 23, { text: 'THE OLD QUARRY. THE CRANE\'S CAGE GOES DOWN TO THE TOLL POST AND THE ROAD UP THE CRAG.' })
      .ent('sign', 105, 23, { text: 'THE BARBICAN. ITS SALLY PORT OPENS FROM WITHIN.' });
    K.foe('redbow', 27, 19).foe('redspear', 44, 23).foe('redshield', 82, 20);
  },
  // The Old Quarry: under the road, where the road's stone was cut. The crane's cage comes down the hoist shaft onto
  // the quarrymen's stair, which turns four times down the face to the pit floor; the old working bench off its top
  // landing and what was left on it; the drift east under the face to the Toll Post, the old adit west. A ward burns
  // on the quarry's lamps the first time through. Halberdiers in the pit, a crossbowman on the stair.
  approach_a(r, K) {
    B(K, 'ap_scree_grit', 'ap_ceil_cut_tunnel', 'ap_quarry_face'); K.air(1, 2, 78, 47);
    zig(r, K, 61, 48, -1, [12, 12, 12, 10]); K.plat(60, 61, 2, LIP);            // the quarrymen's stair, up to the cage's landing under the hoist
    K.solid(66, 2, 78, 40);                                                      // the unworked face over the drift
    K.solid(1, 2, 18, 9).solid(20, 12, 46, 14);                                  // the old working bench off the top landing
    back(K, 'ap_quarry_face', 'par_quarry_bench', 0.55, 80, 50, 48);
    K.wall('ap_basalt_columns', 19, 2, 65, 30, 0.6, 1);
    K.prop('large/lg_broken_cart', 14, 48, { dim: 0.1 }).prop('sf_scree_heap', 30, 48).prop('sf_fallen_block', 40, 48).prop('sf_grit_bin', 4.5, 48).prop('sf_cart_wheel', 24, 48).prop('sf_basalt_stumps', 70, 48)
      .prop('sf_chain_weight', 38, 12).prop('sf_fallen_block', 28, 12).prop('sf_water_cask', 64, 24).prop('sw_hoist_ring', 58, 9).prop('sc_hoist_weight', 63, 2)
      .prop('extras/ex_drill_holes', 30, 18).prop('extras/ex_drill_holes', 8, 30).prop('extras/ex_water_stain', 70, 44).prop('extras/ex_basalt_prism', 22, 48).prop('extras/ex_lichen_streaks', 40, 6).prop('extras/ex_cart_ruts', 60, 48);
    K.candles(48, 8, 34, 68); K.candles(12, 44); K.candles(24, 63);
    K.ent('chest', 23, 12, { item: 'gold', id: r.id }).ent('sign', 70, 48, { text: 'THE DRIFT. THE TOLL POST IS AT ITS END.' });
    K.foe('redhalberd', 30, 48).foe('redbow', 34, 12);
    r.scen = { type: 'snuff', title: 'THE QUARRY LAMPS', text: 'THE QUARRY GUARD READS THE ROAD BY THESE LAMPS. PUT OUT EVERY ONE.', pool: ['redhalberd', 'redspear'], points: [P(12, 48), P(40, 48), P(30, 12)], max: 3, every: 110 };
  },
  // The Toll Post: the foot of the crag, where Velscour's road begins. The toll house and its bar (standing open), a
  // milestone; the road on east to the switchbacks. The Black Knight keeps the toll alone.
  approach_b(r, K) {
    yard(r, K, 'ap_bedrock_ruts', 'ap_cyclopean_polygons'); K.air(1, 0, 38, 22);
    night(K, 'par_sil_velscour', 'par_sil_banner_poles');
    K.wall('ap_basalt_columns', 0, 0, 3, 24, 0.5).wall('ap_cyclopean_polygons', 4, 14, 39, 24, 0.55);
    K.prop('bgobj/apb_toll_house', 15, 23, { dim: 0.3 }).prop('sf_milestone', 34, 23).prop('sf_hitching_rail', 6, 23).prop('sf_water_cask', 29.5, 23).prop('sf_drum_stool', 31.5, 23).prop('sw_toll_box', 26, 18).prop('sw_road_marker', 37, 16)
      .prop('sx_kerb_corner', 5.5, 23).prop('extras/ex_cart_ruts', 20, 23).prop('extras/ex_frost_rime', 1.5, 12);
    K.ent('sign', 28, 23, { text: 'THE TOLL POST. HERE BEGINS THE CASTLE ROAD. THE TOLL IS PAID TO THE KNIGHT WHO KEEPS IT.' }).ent('brazier', 9, 23);
    K.foe('blackknight', 21, 23);
  },
  // The Great Switchbacks: the crag, two storeys of it and four screens wide. From the Toll Post's door the road runs
  // east along the foot (the gilded gate's redoubt under it), turns up the east bastion onto the second tier and back
  // west over his head, up again at the west end, east, and up at the crossbow tower's shoulder to the top tier, which
  // runs back west along the crag's brow under the open night to a stair up the barbican's foundation: the wayring's
  // door off its landing, its last flight into the gate passage over the hatch. Where the road's stone fell, timber
  // trestles: he can drop through them back down. The crossbow tower stands on the bastion, its gallery out of reach
  // until he has wings. Spearmen and halberdiers on the road, crossbowmen shoot down from the tiers. The first time
  // along the foot, the road is held against him.
  approach_c(r, K) {
    yard(r, K, 'ap_road_setts_ribbed', 'ap_cyclopean_polygons'); K.air(1, 0, 158, 47).solid(1, 0, 39, 1); trap(r, 94, 'app_trestle_bridge');   // the barbican's floor over the west end; the redoubt's grating
    // the tiers: the foot (row 48), the second (38), the third (28), the top (18); a trestle where each has fallen
    K.solid(10, 38, 39, 40).plat(40, 46, 38, 'app_trestle_bridge').solid(47, 38, 149, 40);
    K.solid(13, 28, 99, 30).plat(100, 106, 28, 'app_trestle_bridge').solid(107, 28, 124, 30);
    K.solid(1, 18, 63, 20).plat(64, 70, 18, 'app_trestle_bridge').solid(71, 18, 120, 20);
    zig(r, K, 150, 48, 1, [5, 5]); zig(r, K, 12, 38, -1, [5, 5]); zig(r, K, 121, 28, 1, [5, 5]);   // the turns: up the east bastion, the west end, the tower's shoulder
    zig(r, K, 4, 18, 1, [6, 5, 5], [3, 4]); K.plat(10, 11, 2, LIP);                               // up the barbican's foundation, the wayring's door on the landing
    K.plat(138, 144, 24, LIP);                                                                     // the crossbow tower's gallery
    night(K, 'par_sil_velscour', 'par_sil_banner_poles');
    // the barbican's foundation, the crag behind the tiers (the night over the brow and the bastion), the tiers' walls
    K.wall('ap_rusticated_gatestone', 0, 0, 40, 17, 0.45).wall('ap_basalt_columns', 0, 18, 128, 49, 0.55).wall('ap_basalt_columns', 129, 38, 159, 49, 0.55)
      .band('par_switchback_tiers', 1, 128, 48, { dim: 0.45 }).band('par_relieving_arches', 10, 128, 38, { dim: 0.45 })
      .wall('ap_basalt_columns', 0, 18, 128, 27, 0.55, 1).wall('ap_basalt_columns', 0, 28, 9, 37, 0.55, 1);   // the strips' painted sky goes under the face
    K.prop('bgobj/apb_crossbow_tower', 140.5, 38.2, { dim: 0.35 }).prop('bgobj/apb_gibbet_thorn', 52, 18, { dim: 0.35 }).prop('bgobj/apb_bell_shrine', 92, 18, { dim: 0.3 })
      .prop('large/lg_broken_cart', 30, 48, { dim: 0.1 }).prop('large/lg_brazier_halberds', 100, 38, { dim: 0.1 }).prop('large/lg_milestone_shrine', 56, 28, { dim: 0.1 }).prop('large/lg_gibbet_cage', 112, 18, { dim: 0.1 })
      .prop('sf_milestone', 20, 48).prop('sf_warning_post', 76, 48).prop('sf_scree_heap', 110, 48).prop('sf_fallen_block', 140, 48).prop('sf_thorn_bush', 60, 48).prop('sf_banner_pole', 146, 48)
      .prop('sf_banner_pole', 24, 38).prop('sf_cairn', 90, 38).prop('sf_shield_stake', 128, 38).prop('sf_broken_pavise', 66, 38).prop('sf_thorn_bush', 18, 38)
      .prop('sf_milestone', 116, 28).prop('sf_lamp_pillar', 30, 28).prop('sf_banner_pole', 84, 28).prop('sf_basalt_stumps', 44, 28)
      .prop('sf_banner_pole', 40, 18).prop('sf_banner_pole', 78, 18).prop('sf_guard_stones', 104, 18).prop('sf_helm_tree', 22, 18).prop('sf_frost_boulder', 62, 18)
      .prop('sw_gate_notice', 3.5, 4.5).prop('extras/ex_cyclopean_coping_end', 9.5, 38)
      .prop('extras/ex_cart_ruts', 50, 48).prop('extras/ex_cart_ruts', 126, 48).prop('extras/ex_frost_rime', 158, 44).prop('extras/ex_lichen_streaks', 100, 44).prop('extras/ex_bird_lime', 138, 22);
    K.ent('sign', 16, 48, { text: 'THE CASTLE ROAD. FOUR TURNS TO THE BARBICAN.' }).ent('sign', 89, 48, { text: 'THE GILDED GATE\'S REDOUBT IS UNDER THIS GRATING.' })
      .ent('chest', 141, 24, { item: 'arms', id: r.id + ':tower', far: true });   // on the crossbow tower's gallery: had from a wing off the last turn's landing, seen from the bastion
    K.foe('redspear', 60, 48).foe('redhalberd', 124, 48).foe('redbow', 70, 38).foe('redbow', 92, 28).foe('redspear', 40, 28).foe('redhalberd', 100, 18);
    r.scen = { type: 'ambush', title: 'THE ROAD IS HELD', text: 'THE CAPTAIN\'S MEN HAVE SHUT THE ROAD BELOW AND ABOVE. CUT YOUR WAY THROUGH.', zone: [12, 41, 146, 48],
      waves: [[at('redspear', 40, 48), at('redspear', 132, 48)], [at('redhalberd', 72, 48), at('redbow', 118, 48), at('redspear', 26, 48)], [at('sergeant', 116, 48, { elite: true }), at('redhalberd', 52, 48), at('redbow', 140, 48)]] };
  },
  // The barbican's gate passage: the calm before the Captain. Up into it through the hatch of the road's last flight;
  // a font beside the dread door to the gate yard; the sally port west (a drop to the road's foot, the short way back),
  // and the tower's stair up to the Crossbow Gallery. Nobody waits here.
  approach_3(r, K) {
    B(K, 'ap_gateyard_flags', 'ap_ceil_niche_lintels', 'ap_rusticated_gatestone'); K.air(1, 2, 38, 22); trap(r, 6, 'app_trestle_bridge');
    zig(r, K, 23, 23, 1, [7, 7, 7]); K.plat(30, 31, 2, LIP);                     // the tower's stair
    back(K, 'ap_rusticated_gatestone', 'par_gate_curtain', 0.6);
    K.prop('sw_banner_rod', 18, 14).prop('sw_horn_shield', 34, 14).prop('sw_guard_lantern', 4, 15).prop('sf_polearm_block', 11, 23).prop('sc_gate_standard', 14, 2).prop('extras/ex_wall_brazier', 36, 15).prop('extras/ex_flamehorn_mark', 26, 6);
    K.ent('save', 15, 23, { id: r.id }).ent('brazier', 34, 23)
      .ent('sign', 33, 23, { text: 'THE GATE YARD. THE CAPTAIN OF THE GATE HOLDS IT FOR VELSCOUR.' })
      .ent('sign', 5, 23, { text: 'THE SALLY PORT. IT DROPS TO THE ROAD\'S FOOT.' });
  },
  // The barbican's tower: from the passage's hatch up one stair, turning on its landings, to the door of the Crossbow
  // Gallery. A shield-bearer at its foot, a crossbowman at its head.
  approach_d(r, K) {
    B(K, 'ap_gateyard_flags', 'ap_ceil_gallery_planks', 'ap_rusticated_gatestone'); K.air(1, 2, 38, 47); trap(r, 26, 'app_trestle_bridge');
    zig(r, K, 8, 48, 1, [8, 9, 8]); K.solid(15, 23, 38, 25);                    // the stair and the gallery floor at its head
    back(K, 'ap_rusticated_gatestone', 'par_outer_barbican', 0.6, 40, 50, 48);
    K.wall('ap_pavise_wall', 15, 2, 38, 22, 0.55, 1);
    K.prop('sw_crossbow_pegs', 26, 17).prop('sw_banner_rod', 34, 13).prop('sf_bolt_chest', 30, 23).prop('sf_quivers', 21, 23).prop('sf_bolt_heap', 34, 48).prop('sw_hoist_ring', 32, 38).prop('sw_guard_lantern', 20, 42)
      .prop('sc_storm_lantern', 10, 2).prop('sf_water_cask', 36, 48).prop('extras/ex_wall_brazier', 3, 26).prop('extras/ex_paint_flaking', 24, 32);
    K.candles(48, 20); K.candles(23, 36);
    K.foe('redshield', 14, 48).foe('redbow', 30, 23);
  },
  // The Crossbow Gallery: the wall walk over the gate yard, whose bolts the Captain calls down. The windlass crossbows
  // on the parapet, the pavise rack, the covered hoarding at the east end and the stair in it up to the Pinnacle
  // Watch's hatch. The first time along it, the wall turns out against him.
  approach_e(r, K) {
    yard(r, K, 'ap_trestle_deck', 'ap_cyclopean_polygons', 'ap_ceil_gallery_planks'); K.air(1, 0, 118, 22).solid(80, 0, 118, 1);   // the hoarding's roof
    zig(r, K, 87, 23, 1, [7, 7, 7]); K.plat(94, 95, 2, LIP);
    night(K, 'par_sil_velscour', 'par_sil_phobos_lights');
    K.wall('ap_pavise_wall', 80, 0, 119, 24, 0.5).wall('ap_spiked_parapet', 0, 15, 79, 24, 0.55);
    K.prop('large/lg_windlass_crossbow', 24, 23, { dim: 0.1 }).prop('large/lg_windlass_crossbow', 62, 23, { dim: 0.1 }).prop('large/lg_pavise_rack', 44, 23, { dim: 0.1 })
      .prop('sf_bolt_chest', 12, 23).prop('sf_quivers', 34, 23).prop('sf_bolt_heap', 72, 23).prop('sf_banner_pole', 6, 23).prop('sf_banner_pole', 52, 23).prop('sf_polearm_block', 78, 23).prop('sf_drum_stool', 106, 23)
      .prop('sw_crossbow_pegs', 100, 16).prop('sw_signal_horn', 112, 15).prop('sc_storm_lantern', 104, 2).prop('sc_storm_lantern', 116, 2)
      .prop('extras/ex_spiked_coping', 16, 17).prop('extras/ex_spiked_coping', 40, 17).prop('extras/ex_spiked_coping', 68, 17).prop('extras/ex_gallery_post', 80, 23).prop('sx_fallen_bolts', 30, 23);
    K.ent('sign', 8, 23, { text: 'THE CROSSBOW GALLERY. THE CAPTAIN\'S BOLTS ARE LOOSED FROM HERE.' }).ent('chest', 114, 23, { item: 'gold', id: r.id });
    K.foe('redbow', 40, 23).foe('stormmagus', 66, 23).foe('redshield', 106, 23);
    r.scen = { type: 'vigil', title: 'THE WALL TURNS OUT', text: 'THE GALLERY IS SHUT AT BOTH ENDS. HOLD THE WALL WALK UNTIL THE BELL.', time: 1500, pool: ['redbow', 'redspear', 'redshield'], points: [P(14, 23), P(46, 23), P(74, 23), P(110, 23)], max: 3, every: 90 };
  },
  // The Pinnacle Watch: the basalt pinnacle over the gate yard, its watch tower on top. From the gallery's hatch at its
  // foot a stair climbs the crag's west face in four flights: the door to a niche cut in the rock off the first long
  // landing, the warded gate's lodge off the top one. Prism heads stand out of the face, what the watch kept on them.
  // Storm magi on the landings, crossbowmen over the stair.
  approach_f(r, K) {
    yard(r, K, 'ap_column_heads', 'ap_basalt_columns'); K.air(1, 0, 78, 72); trap(r, 50, 'app_trestle_bridge');
    K.solid(58, 26, 78, 72);                                                      // the pinnacle, the watch on it
    zig(r, K, 12, 73, 1, [13, 12, 13, 12], [6, 12, 3]); K.solid(1, 23, 13, 25);   // the stair; the shelf cut before the lodge's door
    K.plat(40, 43, 30, 'app_prism_stubs');                                       // a prism head out of the face
    night(K, 'par_sil_velscour', 'par_sil_phobos_lights', true);
    K.wall('ap_basalt_columns', 0, 0, 30, 74, 0.55).wall('ap_frost_talus', 31, 40, 57, 74, 0.5);
    K.prop('bgobj/apb_pinnacle_watch', 68, 26, { dim: 0.2 }).prop('bgobj/apb_banner_pylon', 40, 73, { dim: 0.45 })
      .prop('sf_basalt_stumps', 34, 73).prop('sf_frost_boulder', 46, 73).prop('sf_thorn_bush', 6, 73).prop('sf_cairn', 4, 48).prop('sf_warning_post', 10, 23).prop('sf_thorn_bush', 74, 26)
      .prop('sw_thorn_curtain', 30, 60).prop('sc_thorn_roots', 64, 26).prop('extras/ex_basalt_prism', 54, 73).prop('extras/ex_frost_rime', 57, 40).prop('extras/ex_storm_lantern_crook', 6.5, 23).prop('extras/ex_bird_lime', 41, 26);
    K.ent('vessel', 41.5, 30, { what: 'life', id: r.id, far: true }).ent('chest', 70, 26, { item: 'arms', id: r.id + ':watch', far: true }).ent('chest', 29.5, 60, { item: 'gold', id: r.id });
    K.foe('stormmagus', 26, 60).foe('stormmagus', 9, 48).foe('redbow', 27, 35);
  },
  // The warded gate's lodge: beyond the Mages' Rise gate. A font; the door on to the Pinnacle Watch.
  approach_7(r, K) {
    B(K, 'ap_gateyard_flags', 'ap_ceil_niche_lintels', 'ap_rusticated_gatestone'); K.air(1, 2, 38, 22);
    back(K, 'ap_rusticated_gatestone', 'par_shrine_terrace', 0.6);
    K.prop('large/lg_milestone_shrine', 28, 23, { dim: 0.1 }).prop('sw_guard_lantern', 12, 15).prop('sw_banner_rod', 34, 13).prop('sf_drum_stool', 8, 23).prop('extras/ex_wall_brazier', 22, 14);
    K.ent('save', 18, 23, { id: r.id }).ent('sign', 31, 23, { text: 'THE PINNACLE WATCH. ITS STAIR GOES DOWN TO THE CROSSBOW GALLERY AND THE GATE YARD.' });
  },
  // The gilded gate's redoubt: a casemate under the switchbacks' foot, where the way from Dukes' Row comes in. A font;
  // the stair up through the grating onto the road; a door to a cell walled up behind a ward.
  approach_9(r, K) {
    B(K, 'ap_gateyard_flags', 'ap_ceil_niche_lintels', 'ap_cyclopean_polygons'); K.air(1, 2, 38, 22);
    zig(r, K, 11, 23, 1, [7, 7, 7]); K.plat(18, 19, 2, LIP);
    back(K, 'ap_cyclopean_polygons', 'par_relieving_arches', 0.6);
    K.prop('sf_gabions', 34, 23).prop('sf_grit_bin', 6, 23).prop('sw_guard_lantern', 30, 15).prop('sw_horn_shield', 24, 14).prop('sc_hoist_weight', 5, 2).prop('extras/ex_water_stain', 36, 10);
    K.ent('save', 28, 23, { id: r.id }).ent('sign', 22, 23, { text: 'THE CASTLE ROAD IS OVER THIS GRATING.' });
  },
  // The Castle Gate: the last cell of the city. The gate yard's door behind him, the gate itself across the passage
  // (it answers when seven lords of the city are dead), the road beyond it open to the night. One guard of the road.
  approach_2(r, K) {
    yard(r, K, 'ap_gateyard_flags', 'ap_rusticated_gatestone'); K.air(1, 0, 38, 22).air(39, 0, 39, 22);
    K.solid(18, 0, 21, 17); for (let y = 0; y <= 17; y++) for (let x = 18; x <= 21; x++) r.bm[y * r.w + x] = 1;   // the gatehouse over the passage: its stone is the gate's own picture
    r.bars.push({ kind: 'phobos', look: 'gCastle', x0: 20, y0: 18, x1: 20, y1: 22, needs: r.lock.needs, text: r.lock.text }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + 20] = 1;
    night(K, 'par_sil_velscour', 'par_sil_banner_poles');
    K.prop('bgobj/apb_castle_gate', 20.5, 24.5, { dim: 0.08 }).prop('sf_banner_pole', 6, 23).prop('sf_banner_pole', 34, 23)   // its trilithon is the passage the grid shuts
      .prop('extras/ex_brazier_scorch', 8, 23).prop('extras/ex_brazier_scorch', 31, 23);
    K.ent('brazier', 8, 23).ent('brazier', 31, 23).ent('sign', 9, 23, { text: 'THE CASTLE GATE' });
    K.foe('vesperguard', 13, 23); r.noGarrison = true;   // the gate keeps its one guard of the road, as it always has
  },
};

// the steps from a doorway whose floor is over the room's own up to it (a gatehouse's floor)
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
// a ladder under a hatch (src/stairs.js unladder() makes it a stair): two rails, a rung every three rows, the lip
const RAIL = ['#1c1d2a', '#6a5a44', '#a89878', '#6a5a44', '#3c342c', '#1c1d2a'];
function ladder(K, hx, from, top = 2) { K.pole(hx + 0.75, top, from, RAIL).pole(hx + 3.4, top, from, RAIL); for (let y = from - 3; y >= top + 3; y -= 3) K.plat(hx + 1, hx + 3, y, LIP); if (top === 2) K.plat(hx + 1, hx + 2, 2, LIP); }
const plain = (r, K) => { for (const l of r.links) if (l.dir === 'N' && !l.drop) { const x0 = l.i * 40 + l.hx; for (let y = 2; y <= K.H - 4; y++) for (let x = x0 - 3; x <= x0 + 8; x++) if (r.g[y * r.w + x] === 2) r.set(x, y, 0); ladder(K, x0, K.H - 2); } };
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h - 1 && x <= h + 9)) K.solid(x, 2, x, y); };
const DRESS = {
  warp: (K, r) => { lowVault(r, K, 8); back(B(K), 'ap_cyclopean_polygons', r.id.endsWith('g') ? 'par_guard_road' : 'par_shrine_terrace', 0.6).prop('sw_guard_lantern', 13, 16).prop('sf_drum_stool', 26, 23).prop('extras/ex_flamehorn_mark', 20, 12); },
  secret: (K, r) => { if (r.gate !== 'high') lowVault(r, K, 11); back(B(K, 'ap_scree_grit', 'ap_ceil_cut_tunnel', 'ap_quarry_face'), r.gate === 'spirit' ? 'ap_cyclopean_polygons' : 'ap_quarry_face', r.gate === 'high' ? 'par_basalt_crag' : 'par_quarry_bench', 0.6)
    .prop('extras/ex_drill_holes', 8, r.gate === 'high' ? 8 : 16).prop('sx_grit_pebbles', 33, 23); },
  vest: (K, r) => (lowVault(r, K, r.links.some((l) => l.f < 20) ? 5 : 9), steps(r, K), plain(r, K), back(B(K, 'ap_gateyard_flags', 'ap_ceil_niche_lintels', 'ap_rusticated_gatestone'), 'ap_rusticated_gatestone', 'par_outer_barbican', undefined, K.W, K.H)
    .prop('sf_guard_stones', 22, K.H - 2).prop('sf_polearm_block', K.W - 12, K.H - 2).prop('sw_banner_rod', 24, 13).prop('sw_banner_rod', K.W - 24, 13).prop('sw_gate_notice', K.W - 18, 16.5).prop('sw_guard_lantern', 16, 15)),
  // the Captain's yard is his own (src/bosses/approach.js paints the wall, the gallery and the gatehouse): only its
  // stone, and no castle columns standing in the night
  boss: (K, r) => { r.feats = (r.feats || []).filter((f) => f.k !== 'col'); K.skin('ap_cyclopean_polygons', 'ap_gateyard_flags', 'ap_ceil_overhang', 2, 0.26).tone(0.7, STONE, true).platKind('app_gallery_corbels'); },
};

export function buildApproach(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);   // the Captain's yard is his own; the plan's rooms are only dressed
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
