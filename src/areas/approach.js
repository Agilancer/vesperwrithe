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
// landing running w tiles on past its flight's head (one width, or one for each landing; a shelf of the rock itself
// where `rock`). Returns the last head [x, y].
function zig(r, K, x, f, d, ns, w = 3, rock = false) {
  let head = null;
  ns.forEach((n, k) => {
    if (d > 0) K.up(x, f - 1, n); else K.down(x - n + 1, f - n, n);
    const top = f - n, hx = x + d * (n - 1); head = [hx, top];
    if (k < ns.length - 1) { const ww = Array.isArray(w) ? w[k] : w, c = x + d * n, a = Math.min(c, c + d * (ww - 1)), b = Math.max(c, c + d * (ww - 1)); if (rock) K.solid(a, top, b, top + 1); else { K.plat(a, b, top); (r.stairLands = r.stairLands || []).push([a, b, top]); } }
    x = hx; f = top; d = -d;
  });
  return head;
}

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the Gate Captain's yard
// (approach_1), the Castle Gate (approach_2), the barbican's gate passage before the yard (approach_3), the Barracks'
// gatehouse (approach_4) and the Road's Foot behind it (approach_5), the warded gate from Mages' Rise (approach_6) and
// its lodge (approach_7), the gilded gate from Dukes' Row (approach_8) and its redoubt (approach_9). Map cells x -10..-2,
// y -4..4. Rooms are made in this order, so their names do not move. Two ways lead from the Road's Foot to the
// Captain: the castle road (down the quarry, out by the cutting to the toll, up the switchbacks into the gate passage)
// and the postern (up the barbican's stair, along the covered way to the Pinnacle Watch, down its stair to the
// Crossbow Gallery and the barbican's tower into the passage): a ring, walked either way.
export function layApproach({ A, room, join }) {
  const quarry = room(-8, 2, 2, 2), toll = room(-6, 3, 1, 1), bends = room(-5, 2, 4, 2), tower = room(-5, -1, 1, 2), gallery = room(-4, -1, 3, 1), pinnacle = room(-3, -4, 2, 3);   // a b c d e f
  const warp1 = room(-9, 0, 1, 1, 'warp', { side: 'S' }), warp2 = room(-6, 2, 1, 1, 'warp', { side: 'E' });                                                                         // g h
  const s1 = room(-9, 3, 1, 1, 'secret', { side: 'E', gate: 'seal', prize: 'life' }), s2 = room(-2, 4, 1, 1, 'secret', { side: 'W', gate: 'spirit', prize: 'mana' }), s3 = room(-4, -3, 1, 1, 'secret', { side: 'E', gate: 'high', prize: 'arms' });   // i j k
  const postern = room(-6, -2, 1, 3), cway = room(-5, -2, 2, 1);                                                                                                                    // l m
  const passage = { id: 'approach_3' }, vest = { id: 'approach_4' }, foot = { id: 'approach_5' }, lodge = { id: 'approach_7' }, redoubt = { id: 'approach_9' };
  Object.assign(A, { warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the way in: the wayring over the Barracks' gatehouse; the castle road down the quarry benches, out by the cutting to the toll and the switchbacks
  J(warp1, -9, 0, vest, -9, 1, { hx: 6 });
  J(foot, -7, 1, quarry, -7, 2, { hx: 16 }); J(s1, -9, 3, quarry, -8, 3, { fb: 12 }); J(quarry, -7, 3, toll, -6, 3); J(toll, -6, 3, bends, -5, 3);
  // up the crag: the wayring off the road along the barbican's foundation, the last flight into the gate passage; the gilded gate's redoubt under the court
  J(warp2, -6, 2, bends, -5, 2); J(bends, -5, 2, passage, -5, 1, { hx: 26 }); J(bends, -3, 3, redoubt, -3, 4, { hx: 2 }); J(redoubt, -3, 4, s2, -2, 4);
  // the barbican's sally port, off the passage stair's first landing, high in the Road's Foot's east wall: dropped from, never climbed to
  J(passage, -5, 1, foot, -6, 1, { fa: 16, fb: 16, apartB: true });
  // the upper road: the barbican's tower, the Crossbow Gallery over the gate yard, the Pinnacle Watch, the warded gate's lodge
  J(passage, -5, 1, tower, -5, 0, { hx: 4 }); J(tower, -5, -1, gallery, -4, -1); J(gallery, -2, -1, pinnacle, -2, -2, { hx: 10 });
  J(pinnacle, -3, -4, lodge, -4, -4); J(s3, -4, -3, pinnacle, -3, -3);
  // the postern: up the barbican's face from the Road's Foot, its tower, the covered way to the Pinnacle Watch's foot
  J(foot, -6, 1, postern, -6, 0, { hx: 20 }); J(postern, -6, -2, cway, -5, -2); J(cway, -4, -2, pinnacle, -3, -2);
}

const ROOM = {
  // The Road's Foot: the hub, under the barbican's wall. The parade gate from the Barracks behind him, a font by it and
  // the guard post on its masonry over it (its crossbowman the only foe this end); the first milestone, the quarrymen's
  // crane on its plinth with its cage run up over the trap where the castle road goes down into the Old Quarry; the
  // toe of the crag; past it the barbican's postern stair, one long flight from the road up the face to its hatch, its
  // floor ending at the barbican's footing; and high in that wall its sally port, a door he sees long before he comes
  // out of it.
  approach_5(r, K) {
    yard(r, K, 'ap_road_setts_ribbed', 'ap_cyclopean_polygons'); K.air(1, 0, 118, 22); trap(r, 56, 'app_trestle_bridge');
    K.solid(24, 19, 31, 22).up(20, 22, 4, 22).down(32, 19, 4, 22);               // the guard post, built up from the road, a flight of four at each end (the road goes over it)
    K.solid(38, 20, 49, 22);                                                     // the crane's plinth
    K.solid(70, 20, 78, 22).up(67, 22, 3, 22).down(79, 20, 3, 22);               // the toe of the crag
    K.up(84, 22, 21);                                                            // the postern stair, from the road up the barbican's face to its hatch
    K.solid(106, 0, 118, 5).solid(80, 0, 99, 1); for (let y = 0; y <= 1; y++) for (let x = 80; x <= 99; x++) r.bm[y * r.w + x] = 1;   // the barbican's upper storey; the night over the toe (shut, unseen)
    K.solid(109, 16, 118, 22);                                                  // under the sally port: seven rows of the barbican's footing (the stair's floor ends at it)
    night(K, 'par_sil_velscour', 'par_sil_switchbacks');
    K.wall('ap_cyclopean_polygons', 0, 0, 7, 24, 0.5).wall('ap_rusticated_gatestone', 81, 0, 119, 24, 0.5).wall('ap_cyclopean_polygons', 8, 15, 80, 24, 0.6);   // the barbican's face behind its stair
    K.prop('bgobj/apb_retaining_arches', 30, 23, { dim: 0.45 }).prop('bgobj/apb_hoist_crane', 49, 20, { dim: 0.4 }).prop('large/lg_milestone_shrine', 60.5, 23, { dim: 0.3 }).prop('large/lg_brazier_halberds', 16, 23, { dim: 0.3 })
      .prop('sf_guard_stones', 28, 19).prop('sf_shield_stake', 25, 19).prop('sf_quivers', 30.5, 19).prop('sf_banner_pole', 19.5, 23).prop('sf_banner_pole', 64, 23).prop('sf_lamp_pillar', 52, 23).prop('sf_chain_weight', 44, 20)
      .prop('sf_basalt_stumps', 74, 20).prop('sf_thorn_bush', 92, 23).prop('sf_scree_heap', 99, 23).prop('sf_cairn', 108.5, 23).prop('sf_warning_post', 102, 23)
      .prop('sw_horn_shield', 110, 10).prop('sw_guard_lantern', 113, 12).prop('extras/ex_kerb_bollard', 66, 23).prop('extras/ex_cart_ruts', 44, 23).prop('extras/ex_cart_ruts', 100, 23).prop('extras/ex_flamehorn_mark', 107, 10).prop('extras/ex_lichen_streaks', 3, 8)
      .prop('sw_banner_rod', 89, 9).prop('sw_guard_lantern', 97, 16).prop('sw_gate_notice', 93, 18.5);   // the face behind the postern stair
    K.ent('save', 8, 23, { id: r.id }).ent('brazier', 13, 23)
      .ent('sign', 14, 23, { text: 'THE CASTLE APPROACH. THE ROAD GOES DOWN THROUGH THE OLD QUARRY AND CLIMBS THE CRAG TO THE CASTLE GATE.' })
      .ent('sign', 54, 23, { text: 'THE CASTLE ROAD GOES DOWN THROUGH THIS TRAP. THE QUARRY CAGE IS RUN UP: TAKE THE BENCHES.' })
      .ent('sign', 104, 23, { text: 'THE BARBICAN. ITS POSTERN STAIR CLIMBS TO THE COVERED WAY. ITS SALLY PORT OPENS FROM WITHIN.' });
    K.foe('redbow', 27, 19).foe('redspear', 42, 20).foe('redshield', 74, 20);
    r.calm = [[1, 0, 32, 23], [92, 0, 112, 10]];   // the font is the pier bowman's alone; nothing waits at the postern's hatch
  },
  // The Old Quarry: where the castle road's stone was cut, and the road itself, worked down the quarry's own benches.
  // From the trap the road goes down the stepped face, bench by bench, on short timber flights, kerbed and milestoned,
  // to the pit's own bench, and turns back down under it to the cutting, which runs under the benches to the Toll Post.
  // The pit is the branch off it: the old adit walled up behind a seal on its sill, and what the quarrymen left. No
  // ward: the quarry is for looking about.
  approach_a(r, K) {
    B(K, 'ap_scree_grit', 'ap_ceil_cut_tunnel', 'ap_quarry_face'); K.air(1, 2, 78, 47); r.stairMat = 'timber';
    K.solid(66, 2, 78, 40);                                                      // the unworked face over the cutting
    K.solid(56, 8, 65, 40).solid(47, 15, 55, 40).solid(36, 25, 46, 40).solid(25, 34, 35, 40);   // the benches, on the cutting's roof
    K.up(56, 7, 6).up(49, 14, 7).up(37, 24, 10).up(27, 33, 9);                    // the road's flights, bench to bench
    K.solid(1, 41, 17, 47).solid(1, 37, 4, 40);                                  // the pit's floor, a bench of its own; the walled adit's sill over it
    K.solid(56, 47, 59, 48);                                                     // a block left uncut in the cutting: the rank breaks on it
    K.up(18, 40, 7).down(18, 41, 7);                                             // the last turn of the road: down onto the pit's bench, and back under it to the cutting
    back(K, 'ap_quarry_face', 'par_quarry_bench', 0.55, 80, 50, 48);
    K.wall('ap_basalt_columns', 19, 2, 65, 30, 0.6, 1);
    K.prop('large/lg_broken_cart', 50, 48, { dim: 0.35 }).prop('sf_scree_heap', 12, 41).prop('sf_grit_bin', 9, 41).prop('sf_cart_wheel', 30, 48).prop('sf_basalt_stumps', 70, 48)
      .prop('sf_milestone', 59, 8).prop('sf_milestone', 41, 25).prop('extras/ex_kerb_bollard', 47.5, 15).prop('extras/ex_kerb_bollard', 36.5, 25).prop('extras/ex_kerb_bollard', 26.5, 34)
      .prop('sf_chain_weight', 52, 15).prop('sf_water_cask', 30, 34).prop('sw_hoist_ring', 62, 4).hang('sc_hoist_weight', 52, 2)
      .prop('extras/ex_drill_holes', 50, 22).prop('extras/ex_drill_holes', 8, 30).prop('extras/ex_water_stain', 70, 44).prop('extras/ex_basalt_prism', 15, 41, { dim: 0.3 }).prop('extras/ex_lichen_streaks', 20, 6).prop('extras/ex_cart_ruts', 64, 48);
    K.candles(48, 34, 52, 72); K.candles(25, 44); K.candles(48, 28); K.candles(8, 64);
    K.ent('chest', 7, 41, { item: 'gold', id: r.id }).ent('sign', 64, 8, { text: 'THE CASTLE ROAD. DOWN THE BENCHES TO THE PIT, AND OUT BY THE CUTTING TO THE TOLL POST.' })
      .ent('sign', 70, 48, { text: 'THE CUTTING. THE TOLL POST IS AT ITS END.' });
    K.foe('redhalberd', 44, 48).foe('redbow', 41, 25).foe('redspear', 11, 41);
    r.calm = [[46, 41, 54, 48]];   // a gap in the cutting's rank, before the block
  },
  // The Toll Post: where the road comes out of the quarry's cutting at the crag's foot and the castle road proper
  // begins. The toll bar standing open on its pier, the toll box, the fallen head of an old lord in the scree; the
  // Vesperguard of the gate keeps the toll.
  approach_b(r, K) {
    yard(r, K, 'ap_bedrock_ruts', 'ap_cyclopean_polygons'); K.air(1, 0, 38, 22);
    night(K, 'par_sil_velscour', 'par_sil_banner_poles');
    K.wall('ap_basalt_columns', 0, 0, 3, 24, 0.5).wall('ap_cyclopean_polygons', 4, 14, 39, 24, 0.55);
    K.prop('bgobj/apb_fallen_head', 15, 23, { dim: 0.35 }).prop('large/lg_toll_bar', 31, 23, { dim: 0.3 }).prop('sf_milestone', 36, 23).prop('sf_water_cask', 24.5, 23).prop('sf_drum_stool', 26.5, 23).prop('sw_toll_box', 27, 17).prop('sw_road_marker', 37, 16)
      .prop('extras/ex_cart_ruts', 20, 23).prop('extras/ex_frost_rime', 1.5, 12);
    K.ent('sign', 28, 23, { text: 'THE TOLL POST. HERE BEGINS THE CASTLE ROAD. THE TOLL IS PAID TO THE GATE\'S OWN GUARD.' }).ent('brazier', 9, 23);
    K.foe('vesperguard', 22, 23);
  },
  // The Great Switchbacks: the crag, two storeys of it and four screens wide, each turn of the road its own place.
  // The foot is the covered cart lane under the cutting, out into the court under the viaduct (the gilded gate's
  // redoubt under its grating). From the court the road climbs back west onto the cutting, an open slot in the crag
  // with a guard post across it, to a flight up to the foundation road (the wayring's door at its end, the cutting's
  // spur and its chest under the flight). East along the viaduct over the drop, a span of it fallen, to a flight up onto
  // the brow, and back west along the brow under the open night, by the bell-shrine, to the last flight up into the
  // barbican's gate passage. The short line: from the court up the ramp onto the bastion and the soldiers' stair up the
  // face beside the crossbow tower to its plinth and what was kept there, and on up to the brow; he fights for every
  // step of it, and every step of it is walked. The
  // trestles and the viaduct are dropped through, back down. The first time, the road is shut on him in the court.
  approach_c(r, K) {
    yard(r, K, 'ap_road_setts_ribbed', 'ap_cyclopean_polygons'); K.air(1, 0, 158, 47).solid(1, 0, 39, 1); trap(r, 82, 'app_trestle_bridge');   // the barbican's floor over the west end; the redoubt's grating
    K.solid(8, 37, 56, 39).solid(7, 33, 7, 36).solid(101, 37, 138, 49).solid(139, 24, 158, 49);               // the cutting over the cart lane (rock across its west end); the bastion; the crossbow tower's plinth
    K.solid(1, 2, 21, 10);                                                                                        // the barbican's footing at the brow's west end
    K.solid(1, 23, 7, 25).plat(9, 21, 23, 'app_trestle_bridge').solid(22, 23, 40, 25).plat(41, 59, 23, 'app_arch_crown').plat(64, 83, 23, 'app_arch_crown').solid(84, 23, 92, 25);   // the foundation road, the viaduct (a span fallen), its pier
    K.solid(1, 11, 78, 13).plat(80, 90, 11, 'app_trestle_bridge').solid(91, 11, 125, 13);                      // the brow
    K.down(57, 37, 11).up(90, 47, 11, 47);                 // from the court: back west onto the cutting; the ramp east up onto the bastion
    K.down(8, 23, 14);                                     // from the cutting's end up to the foundation road
    K.down(79, 11, 12);                                    // from the viaduct's pier up onto the brow
    K.down(26, 2, 9).plat(27, 31, 2, LIP);                 // the last flight, into the gate passage
    K.up(126, 36, 13).down(126, 11, 13);                   // the soldiers' stair, up the face beside the crossbow tower to its plinth and on to the brow
    night(K, 'par_sil_velscour', 'par_sil_banner_poles');
    K.wall('ap_rusticated_gatestone', 0, 0, 40, 10, 0.45).wall('ap_basalt_columns', 0, 11, 138, 49, 0.55)
      .band('par_switchback_tiers', 1, 56, 48, { dim: 0.45 }).band('par_relieving_arches', 57, 104, 48, { dim: 0.45 }).band('par_basalt_crag', 8, 56, 37, { dim: 0.45 })
      .wall('ap_basalt_columns', 0, 14, 138, 22, 0.55, 1).wall('ap_basalt_columns', 57, 23, 138, 36, 0.55, 1).wall('ap_basalt_columns', 0, 26, 7, 36, 0.55, 1);   // the strips' painted sky goes under the face
    K.prop('bgobj/apb_crossbow_tower', 150, 24.2, { dim: 0.35 }).prop('bgobj/apb_bell_shrine', 58, 11, { dim: 0.3 })
      .prop('large/lg_broken_cart', 30, 48, { dim: 0.35 }).prop('large/lg_brazier_halberds', 73, 48, { dim: 0.35 }).prop('large/lg_milestone_shrine', 36, 23, { dim: 0.35 })
      .prop('sf_milestone', 18, 48).prop('sf_lamp_pillar', 44, 48).prop('sf_scree_heap', 61, 48).prop('extras/ex_cart_ruts', 22, 48).prop('extras/ex_cart_ruts', 50, 48).prop('extras/ex_lichen_streaks', 84, 40)
      .prop('sf_guard_stones', 30, 37).prop('sf_broken_pavise', 34, 37).prop('sf_shield_stake', 27, 37).prop('sf_banner_pole', 40, 37).prop('sf_thorn_bush', 50, 37)
      .prop('sf_banner_pole', 30, 23).prop('sf_lamp_pillar', 88, 23)
      .prop('sf_banner_pole', 44, 11).prop('sf_frost_boulder', 30, 11).prop('sf_helm_tree', 68, 11).prop('sf_guard_stones', 100, 11).prop('sf_banner_pole', 110, 11).prop('sf_thorn_bush', 118, 11)
      .prop('sf_fallen_block', 112, 37).prop('sf_cairn', 118, 37).prop('sf_banner_pole', 143, 24).prop('sw_gate_notice', 3.5, 20.5);
    K.ent('sign', 12, 48, { text: 'THE CASTLE ROAD. THE CART LANE, THE CUTTING, THE VIADUCT, THE BROW: AND THE BARBICAN.' }).ent('sign', 80, 48, { text: 'THE GILDED GATE\'S REDOUBT IS UNDER THIS GRATING.' })
      .ent('chest', 11, 37, { item: 'gold', id: r.id }).ent('chest', 146, 24, { item: 'arms', id: r.id + ':tower' });
    K.foe('redspear', 36, 48).foe('redhalberd', 32, 37).foe('redspear', 46, 37).foe('redbow', 30, 23).foe('redhalberd', 74, 23).foe('redbow', 60, 11).foe('redspear', 100, 11)
      .foe('redspear', 110, 37).foe('redhalberd', 120, 37).foe('redbow', 154, 24);
    r.scen = { type: 'ambush', title: 'THE ROAD IS HELD', text: 'THE CAPTAIN\'S MEN HAVE SHUT THE ROAD BELOW AND ABOVE. CUT YOUR WAY THROUGH.', zone: [68, 41, 77, 48],
      waves: [[at('redspear', 56, 48), at('redspear', 84, 48)], [at('redhalberd', 58, 48), at('redbow', 86, 48), at('redspear', 88, 48)], [at('redhalberd', 56, 48), at('redbow', 88, 48), at('redspear', 82, 48)]] };
  },
  // The barbican's gate passage: the calm before the Captain. Up into it through the grating of the road's last
  // flight; a font; its stair, the only one of its kind on the crag, turning on its landings: the sally port off the
  // first (a drop to the road's foot, the short way back), the hatch to the barbican's tower at its head. The dread
  // door east to the gate yard. Nobody waits here.
  approach_3(r, K) {
    B(K, 'ap_gateyard_flags', 'ap_ceil_niche_lintels', 'ap_rusticated_gatestone'); K.air(1, 2, 38, 22); trap(r, 26, 'app_trestle_bridge');
    zig(r, K, 11, 23, -1, [7, 7, 7], [4, 3]); K.plat(6, 9, 2, LIP);               // the passage stair: the sally port's landing, the tower's hatch
    back(K, 'ap_rusticated_gatestone', 'par_gate_curtain', 0.6);
    K.prop('large/lg_pavise_rack', 23, 23, { dim: 0.3 }).prop('sw_banner_rod', 18, 13).prop('sw_horn_shield', 34, 14).prop('sw_guard_lantern', 30, 15).hang('sc_gate_standard', 24, 2).prop('extras/ex_wall_brazier', 36, 15).prop('extras/ex_flamehorn_mark', 26, 7);
    K.ent('save', 14, 23, { id: r.id }).ent('brazier', 33, 23)
      .ent('sign', 31, 23, { text: 'THE GATE YARD. THE CAPTAIN OF THE GATE HOLDS IT FOR VELSCOUR.' })
      .ent('sign', 3, 23, { text: 'THE SALLY PORT, OFF THE FIRST LANDING. IT DROPS TO THE ROAD\'S FOOT.' });
  },
  // The barbican's tower: from the passage's hatch one long straight flight up the tower's well to the door of the
  // Crossbow Gallery, its floor ending against the far wall. A shield-bearer below, a crossbowman on the stair.
  approach_d(r, K) {
    B(K, 'ap_gateyard_flags', 'ap_ceil_gallery_planks', 'ap_rusticated_gatestone'); K.air(1, 2, 38, 47); trap(r, 4, 'app_trestle_bridge');
    K.up(11, 47, 25).solid(36, 23, 38, 25);                                       // the stair, and the sill before the gallery's door
    back(K, 'ap_rusticated_gatestone', 'par_outer_barbican', 0.6, 40, 50, 48);
    // the arming floor's rack stands clear of the flight (nothing under the stair but what is kept there: a cask, the
    // quivers); the well over it is the tower's own stone, hung with the Gate's standard, a shield and the hoist's hook
    K.prop('large/lg_pavise_rack', 31, 48, { dim: 0.3 }).prop('sw_crossbow_pegs', 31, 40).prop('sw_banner_rod', 31, 12).prop('sf_bolt_chest', 9, 48).prop('sf_quivers', 22, 48).prop('sf_water_cask', 18.5, 48).prop('sw_hoist_ring', 10, 30).prop('sw_guard_lantern', 6, 36)
      .hang('sc_storm_lantern', 10, 2).hang('sc_ramhorn_hook', 5.5, 2).hang('sc_gate_standard', 24, 2).prop('sw_horn_shield', 33, 18).prop('extras/ex_wall_brazier', 3, 26).prop('extras/ex_paint_flaking', 24, 32).prop('extras/ex_spike_rust', 33, 30);
    K.candles(48, 22, 32); K.ent('chest', 36.5, 48, { item: 'gold', id: r.id });   // the arming floor pays for the fight under the flight
    K.foe('redshield', 17, 48).foe('redbow', 22, 36);
    r.calm = [[1, 38, 15, 48], [28, 15, 38, 34]];   // he comes up through the floor here, and in at the gallery's door
  },
  // The Crossbow Gallery: the wall walk over the gate yard, whose bolts the Captain calls down. The windlass crossbows
  // on the parapet, the pavise rack, the covered hoarding at the east end and the stair in it up to the Pinnacle
  // Watch's hatch. A storm magus walks the wall alone: the first he meets. The first time he comes into the
  // hoarding, the wall turns out against him.
  approach_e(r, K) {
    yard(r, K, 'ap_trestle_deck', 'ap_cyclopean_polygons', 'ap_ceil_gallery_planks'); K.air(1, 0, 118, 22).solid(80, 0, 118, 1);   // the hoarding's roof
    zig(r, K, 87, 23, 1, [7, 7, 7]); K.plat(94, 95, 2, LIP);
    night(K, 'par_sil_velscour', 'par_sil_phobos_lights');
    K.wall('ap_pavise_wall', 80, 0, 119, 24, 0.5).wall('ap_spiked_parapet', 0, 16, 79, 24, 0.55);
    // three stretches, each its own: the engine and its bolts by the tower's door; the bare middle of the walk (where
    // the magus is learned) under one banner; the guard's fire, helms and pavises before the hoarding
    K.prop('large/lg_windlass_crossbow', 22, 23, { dim: 0.35 }).prop('large/lg_brazier_halberds', 70, 23, { dim: 0.35 }).prop('large/lg_pavise_rack', 58, 23, { dim: 0.35 })
      .prop('sf_bolt_chest', 12, 23).prop('sf_quivers', 28, 23).prop('sf_bolt_heap', 36, 23).prop('sf_banner_pole', 6, 23).prop('sf_banner_pole', 44, 23).prop('sf_helm_tree', 76, 23).prop('sf_drum_stool', 106, 23)
      .prop('sw_crossbow_pegs', 100, 16).prop('sw_signal_horn', 112, 15).hang('sc_storm_lantern', 104, 2).hang('sc_storm_lantern', 116, 2)
      .prop('extras/ex_gallery_post', 80, 23).prop('sx_fallen_bolts', 40, 23);
    K.ent('sign', 8, 23, { text: 'THE CROSSBOW GALLERY. THE CAPTAIN\'S BOLTS ARE LOOSED FROM HERE.' }).ent('chest', 114, 23, { item: 'gold', id: r.id });
    K.foe('redshield', 28, 23).foe('stormmagus', 48, 23).foe('redspear', 104, 23);
    r.calm = [[36, 0, 56, 23]];   // the bare middle is the magus's alone
    r.debut = 'stormmagus';   // shown alone, with the wall walk to learn him on
    r.scen = { type: 'vigil', title: 'THE WALL TURNS OUT', text: 'THE GALLERY IS SHUT AT BOTH ENDS. HOLD THE HOARDING UNTIL THE BELL.', time: 1500, zone: [92, 15, 108, 23], pool: ['redbow', 'redspear', 'redshield'], points: [P(84, 23), P(100, 23), P(116, 23)], max: 3, every: 90 };
  },
  // The Pinnacle Watch: the basalt pinnacle over the gate yard, its watch tower on top. At its foot the covered way
  // comes in from the postern and the gallery's hatch comes up; from there a stair cut in the crag's west face climbs
  // in four flights from shelf to shelf: the door to a niche cut in the rock off the long shelf, the warded gate's
  // lodge off the top one, and the third carried out on a bridge of the rock to the pinnacle's shoulder. The watch's own
  // chest is on the pinnacle, had from a wing. Halberdiers and spearmen on the
  // floor and the long shelf, storm magi on the shelves above.
  approach_f(r, K) {
    yard(r, K, 'ap_column_heads', 'ap_basalt_columns'); K.air(1, 0, 78, 72); trap(r, 50, 'app_trestle_bridge');
    K.solid(58, 26, 78, 72);                                                      // the pinnacle, the watch on it
    zig(r, K, 12, 73, 1, [13, 12, 13, 12], [6, 12, 3], true); K.solid(1, 23, 13, 25);   // the stair cut in the face, from shelf to shelf; the shelf before the lodge's door
    K.solid(29, 35, 57, 36).air(58, 29, 61, 34);                                 // the third shelf carried out on a bridge of the rock to the pinnacle's shoulder
    night(K, 'par_sil_velscour', 'par_sil_phobos_lights', true);
    K.wall('ap_basalt_columns', 0, 0, 30, 74, 0.55).wall('ap_frost_talus', 31, 37, 57, 74, 0.5);   // the talus banked up under the rock bridge
    K.prop('bgobj/apb_pinnacle_watch', 68, 26, { dim: 0.2 }).prop('bgobj/apb_banner_pylon', 43, 73, { dim: 0.45 }).prop('large/lg_pavise_rack', 31, 73, { dim: 0.35 })
      .prop('sf_basalt_stumps', 18, 73).prop('sf_frost_boulder', 56, 73).prop('sf_thorn_bush', 8, 73).prop('sf_cairn', 4, 48).prop('sf_warning_post', 10, 23).prop('sf_thorn_bush', 74, 26)
      .prop('sw_thorn_curtain', 30, 60).hang('sc_thorn_roots', 36, 37).prop('extras/ex_basalt_prism', 24.5, 73).prop('extras/ex_frost_rime', 57, 40).prop('extras/ex_storm_lantern_crook', 6.5, 23)
      .prop('sw_guard_lantern', 5, 43).prop('sw_guard_lantern', 6, 66).prop('sw_banner_rod', 8, 31).prop('sw_thorn_curtain', 22, 14).prop('extras/ex_lichen_streaks', 20, 41).prop('extras/ex_frost_rime', 4, 56).prop('extras/ex_lichen_streaks', 9, 12);   // the stair's face: a lantern at each door's shelf, the lodge's banner, thorn and lichen where the wind has it
    K.ent('chest', 70, 26, { item: 'arms', id: r.id + ':watch', far: true }).ent('chest', 59.5, 35, { item: 'gold', id: r.id });   // in the pinnacle's shoulder, at the bridge's far end: the bridge pays
    // the post by the trap on the floor's middle (its pavises), the landing and the bridge held, a magus on the last
    // flight: the doors' shelves and the flights that turn at them kept clear
    K.foe('redspear', 25, 73).foe('redspear', 28, 73).foe('redspear', 32, 73).foe('redhalberd', 35, 73).foe('redhalberd', 38, 73).foe('redhalberd', 41, 73)
      .foe('redspear', 28, 60).foe('redhalberd', 25, 60).foe('stormmagus', 22, 31)
      .foe('redspear', 31, 35).foe('redhalberd', 32.5, 35).foe('redspear', 34, 35)                       // the bridge held in two knots, a gap between them
      .foe('redhalberd', 40, 35).foe('redspear', 42, 35).foe('redbow', 44, 35)
      .sentry('stormmagus', 55, 35)                                                                     // and a magus at its far end, over the void
      .foe('stormmagus', 65, 26).foe('redhalberd', 75, 26);   // the watch's own two, by its chest: met only with wings
    r.calm = [[1, 62, 12, 73], [1, 38, 13, 48], [1, 14, 13, 23], [42, 28, 63, 73]];   // the three doors' shelves, the hatch's column
  },
  // The warded gate's lodge: beyond the Mages' Rise gate. A font; the door on to the Pinnacle Watch.
  approach_7(r, K) {
    B(K, 'ap_gateyard_flags', 'ap_ceil_niche_lintels', 'ap_rusticated_gatestone'); K.air(1, 2, 38, 22);
    back(K, 'ap_rusticated_gatestone', 'par_shrine_terrace', 0.6);
    K.prop('large/lg_milestone_shrine', 28, 23, { dim: 0.3 }).prop('sw_guard_lantern', 12, 15).prop('sw_banner_rod', 34, 13).prop('sf_drum_stool', 8, 23).prop('extras/ex_wall_brazier', 22, 14);
    K.ent('save', 18, 23, { id: r.id }).ent('sign', 31, 23, { text: 'THE PINNACLE WATCH. ITS STAIR GOES DOWN TO THE COVERED WAY, THE POSTERN AND THE CROSSBOW GALLERY.' });
  },
  // The gilded gate's redoubt: a casemate under the switchbacks' court, where the way from Dukes' Row comes in. A
  // font; a ramp onto the gun step, and from it one broad flight up through the grating onto the road; beyond the step,
  // down in the casemate's far end, a door to a cell walled up behind a ward.
  approach_9(r, K) {
    B(K, 'ap_gateyard_flags', 'ap_ceil_niche_lintels', 'ap_cyclopean_polygons'); K.air(1, 2, 38, 22);
    K.solid(16, 19, 26, 22).up(12, 22, 4, 22);                                   // the gun step, and the ramp up onto it
    K.down(3, 2, 17).plat(4, 8, 2, LIP);                                          // the redoubt's flight, from the step up under the grating
    back(K, 'ap_cyclopean_polygons', 'par_relieving_arches', 0.6);
    K.prop('sf_gabions', 30, 23).prop('sf_grit_bin', 34, 23).prop('sw_guard_lantern', 30, 14).prop('sw_horn_shield', 36, 13).hang('sc_hoist_weight', 23, 2).prop('extras/ex_water_stain', 36, 10).prop('sf_guard_stones', 24, 19);
    K.ent('save', 6, 23, { id: r.id }).ent('sign', 22, 19, { text: 'THE CASTLE ROAD IS OVER THIS GRATING.' });
  },
  // The Castle Gate: the last cell of the city. The gate yard's door behind him; the gatehouse, cut through by its
  // passage (seen in section: the vault over him, the grid down in its slot; it answers when seven lords of the city
  // are dead), its drum towers beyond; the road on the far side open to the night. One guard of the road.
  approach_2(r, K) {
    yard(r, K, 'ap_gateyard_flags', 'ap_rusticated_gatestone'); K.air(1, 0, 38, 22).air(39, 0, 39, 22);
    K.solid(15, 4, 25, 17); for (let y = 4; y <= 17; y++) for (let x = 15; x <= 25; x++) r.bm[y * r.w + x] = 1;   // the gatehouse block over the passage: shut, and unpainted (the gate's own picture is its face)
    r.bars.push({ kind: 'phobos', look: 'gCastle', x0: 20, y0: 18, x1: 20, y1: 22, needs: r.lock.needs, text: r.lock.text }); for (let y = 18; y <= 22; y++) r.bm[y * r.w + 20] = 1;
    night(K, 'par_sil_velscour', 'par_sil_banner_poles');
    K.prop('bgobj/apb_castle_gate', 20.5, 23, { dim: 0.15 }).prop('extras/ex_gate_passage_frame', 20.5, 23).prop('sf_banner_pole', 6, 23).prop('sf_banner_pole', 34, 23)
      .prop('extras/ex_brazier_scorch', 8, 23).prop('extras/ex_brazier_scorch', 31, 23);
    K.ent('brazier', 8, 23).ent('brazier', 31, 23).ent('sign', 10, 23, { text: 'THE CASTLE GATE' });
    K.foe('vesperguard', 12, 23); r.noGarrison = true;   // the gate keeps its one guard of the road, as it always has
  },
  // The postern: the barbican's stair tower, from the hatch at the head of the stair up its face to the door of the
  // covered way. One long flight up the well to the guard floor (the old cistern walled up across the well's foot), one
  // back up to the top floor; high in the top storey a niche the garrison kept its draught in, had from the head of
  // the tower's old stair, broken off short of it: one jump.
  approach_l(r, K) {
    B(K, 'ap_gateyard_flags', 'ap_ceil_niche_lintels', 'ap_rusticated_gatestone'); K.air(1, 2, 38, 72); trap(r, 20, 'app_trestle_bridge');
    K.up(3, 72, 25).solid(28, 48, 38, 50).down(13, 23, 25).plat(14, 38, 23, LIP).solid(1, 23, 12, 25);   // the two flights, the guard floor, the top floor over the well
    K.solid(32, 69, 38, 72);                                                                              // the cistern
    K.down(4, 15, 8).solid(1, 11, 3, 12);                                                                 // the old stair's stub, and the niche
    back(K, 'ap_rusticated_gatestone', 'par_outer_barbican', 0.6, 40, 75, 73);
    K.prop('sw_guard_lantern', 34, 40).prop('sw_banner_rod', 32, 14).prop('sf_bolt_chest', 34, 48).prop('sf_water_cask', 35, 69).prop('sf_guard_stones', 32, 23).prop('extras/ex_wall_brazier', 20, 60).prop('extras/ex_flamehorn_mark', 24, 30)
      .prop('sw_banner_rod', 8, 58).hang('sc_storm_lantern', 33, 51).prop('extras/ex_water_stain', 36, 62).prop('extras/ex_water_stain', 33.5, 60)   // the lower well: a banner over the flight; the cistern's damp under the guard floor
      .hang('sc_fire_cresset', 5, 26).prop('sw_horn_shield', 9, 36).prop('sw_crossbow_pegs', 30, 33).prop('extras/ex_spike_rust', 16, 34);            // the upper well: a cresset under the top floor, the guard's arms on the wall
    K.candles(73, 30); K.candles(48, 34); K.candles(23, 30);
    K.ent('vessel', 2, 11, { what: 'life', id: r.id });
    K.foe('redhalberd', 7, 73).foe('redhalberd', 3, 73).foe('redspear', 17, 58).foe('redspear', 23, 52).foe('redbow', 33, 48).foe('redhalberd', 29, 48).foe('redhalberd', 37, 48)
      .foe('redspear', 25, 35).foe('redspear', 15, 23);   // the room's count stood by hand: the doorway's floor and the old stair's foot kept clear
    r.calm = [[13, 62, 32, 73], [1, 4, 16, 23], [20, 14, 38, 23]];   // he comes up through the floor here; the stub is his own; nothing has the doorway's line
  },
  // The covered way: the barbican's wall walk under its timber roof, from the postern to the Pinnacle Watch's foot, up
  // over the gate yard's arch and down again. A quiet stretch between the postern and the Pinnacle Watch's crowd.
  approach_m(r, K) {
    B(K, 'ap_trestle_deck', 'ap_ceil_gallery_planks', 'ap_cyclopean_polygons'); K.air(1, 2, 78, 22);
    K.solid(32, 20, 50, 22).up(29, 22, 3, 22).down(51, 20, 3, 22);                 // over the arch
    back(K, 'ap_pavise_wall', 'par_guard_road', 0.6, 80, 25);
    K.prop('large/lg_pavise_rack', 20, 23, { dim: 0.35 }).prop('large/lg_windlass_crossbow', 41, 20, { dim: 0.35 }).prop('sf_quivers', 60, 23).prop('sf_bolt_heap', 66, 23).prop('sw_crossbow_pegs', 12, 15).prop('sw_banner_rod', 64, 13)
      .hang('sc_storm_lantern', 24, 2).hang('sc_storm_lantern', 56, 2).prop('extras/ex_gallery_post', 28, 23).prop('extras/ex_gallery_post', 54, 23);
    K.candles(23, 14, 66); K.candles(20, 40);
    K.foe('redspear', 22, 23).foe('redhalberd', 60, 23);
  },
};

// the steps from a doorway whose floor is over the room's own up to it (a gatehouse's floor)
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
// a ladder under a hatch (src/stairs.js unladder() makes it a stair): two rails, a rung every three rows, the lip
const RAIL = ['#1c1d2a', '#6a5a44', '#a89878', '#6a5a44', '#3c342c', '#1c1d2a'];
function ladder(K, hx, from, top = 2) { K.pole(hx + 0.75, top, from, RAIL).pole(hx + 3.4, top, from, RAIL); for (let y = from - 3; y >= top + 3; y -= 3) K.plat(hx + 1, hx + 3, y, LIP); if (top === 2) K.plat(hx + 1, hx + 2, 2, LIP); }
const plain = (r, K) => { for (const l of r.links) if (l.dir === 'N' && !l.drop) { const x0 = l.i * 40 + l.hx; for (let y = 2; y <= K.H - 4; y++) for (let x = x0 - 3; x <= x0 + 8; x++) if (r.g[y * r.w + x] === 2) r.set(x, y, 0); ladder(K, x0, K.H - 2); } };
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h - 1 && x <= h + 9)) K.solid(x, 2, x, y); };
// each gatehouse its own: the Barracks' guardroom, the warded gate's porch, the gilded gate's casemate (the gallopers' post)
const VEST = {
  approach_4: (K, W, F) => K.prop('sf_guard_stones', 22, F).prop('sf_polearm_block', W - 12, F).prop('sw_banner_rod', 24, 13).prop('sw_banner_rod', W - 14, 13).prop('sw_gate_notice', W - 20, 16.5).prop('sw_guard_lantern', 16, 15),
  approach_6: (K, W, F) => K.prop('sf_helm_tree', W - 12, F).prop('sf_drum_stool', W - 17, F).prop('sw_banner_rod', 36, 13).prop('sw_horn_shield', W - 22, 14).prop('sw_signal_horn', W - 28, 15).prop('sw_guard_lantern', 8, 15).prop('extras/ex_wall_brazier', W - 8, 14),
  approach_8: (K, W, F) => K.prop('sf_gabions', 22, F).prop('sf_hitching_rail', W - 14, F).prop('sf_prism_trough', W - 20, F).prop('sw_saddle_rack', W - 9, 18).prop('sw_banner_rod', 30, 13).prop('sw_guard_lantern', 16, 15).prop('extras/ex_water_stain', W - 30, 12),
};
const IRON = ['#0b0c12', '#54586a', '#34374a', '#0b0c12'];
const DRESS = {
  warp: (K, r) => { lowVault(r, K, 8); back(B(K), 'ap_cyclopean_polygons', r.id.endsWith('g') ? 'par_guard_road' : 'par_shrine_terrace', 0.6).prop('sw_guard_lantern', 13, 16).prop('sf_drum_stool', 26, 23).prop('extras/ex_flamehorn_mark', 20, 12); },
  // the three closets, each its own: the walled adit of the quarry, the redoubt's cistern, a cleft high in the crag
  secret: (K, r) => { if (r.gate !== 'high') lowVault(r, K, 11);
    if (r.gate === 'spirit') back(B(K, 'ap_gateyard_flags', 'ap_ceil_niche_lintels', 'ap_cyclopean_polygons'), 'ap_cyclopean_polygons', 'par_relieving_arches', 0.6).prop('sf_gabions', 30, 23).prop('sf_water_cask', 12, 23).prop('extras/ex_water_stain', 20, 14).prop('sw_guard_lantern', 26, 15);
    else if (r.gate === 'high') { (r.pl = r.pl || {})['16,14'] = 'app_chain_hoist_cage'; K.pole(16, 2, 14, IRON).pole(23.4, 2, 14, IRON);   // its ledge is the watch's hoist cage, hung on two iron rods from the overhang
      back(B(K, 'ap_column_heads', 'ap_ceil_overhang', 'ap_basalt_columns'), 'ap_basalt_columns', 'par_basalt_crag', 0.6).prop('sf_thorn_bush', 30, 23).prop('extras/ex_frost_rime', 4, 10).prop('extras/ex_basalt_prism', 12, 23, { dim: 0.3 }); }
    else back(B(K, 'ap_scree_grit', 'ap_ceil_cut_tunnel', 'ap_quarry_face'), 'ap_quarry_face', 'par_quarry_bench', 0.6).prop('extras/ex_drill_holes', 8, 16).prop('sx_grit_pebbles', 33, 23).prop('sf_grit_bin', 14, 23); },
  vest: (K, r) => (lowVault(r, K, r.links.some((l) => l.f < 20) ? 5 : 9), steps(r, K), plain(r, K), back(B(K, 'ap_gateyard_flags', 'ap_ceil_niche_lintels', r.id === 'approach_8' ? 'ap_cyclopean_polygons' : 'ap_rusticated_gatestone'), r.id === 'approach_8' ? 'ap_cyclopean_polygons' : 'ap_rusticated_gatestone', { approach_4: 'par_outer_barbican', approach_6: 'par_shrine_terrace', approach_8: 'par_relieving_arches' }[r.id] || 'par_outer_barbican', undefined, K.W, K.H)
    , VEST[r.id](K, K.W, K.H - 2)),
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
