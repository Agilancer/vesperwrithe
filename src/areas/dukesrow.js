// Dukes' Row of Phobos, laid out whole by hand (its plan too: `layDukesrow`). The rich quarter on the hill under the
// Castle Approach, where the dukes keep their houses and gardens for Velscour while the city starves. In at the Quiet
// Watch's garden gate from the Tanners' Steps: the Lower Garden (the hub), the orangery on its terrace over it and the
// wayring at its end, the grotto under the cascade and the font in its shell house, the lime walk east; the Hanging
// Terraces up the hillside to the garden door of the west house, and its servants' stair (the gallery wing and the
// coach house off it) up to the Row, the street of the dukes' houses. Along the Row to Duke Ormolu's house, entered by
// the stair down from its area into its stair hall: the state stair down to the garden door, the garden front (its font
// over it) and the duke's own garden. His cabinet opens on his postern stair, up behind its gilded grille to the
// Redoubt at the Row's east end and the gate onto the Castle Approach; the Row's west end is the parade's back gate.
// Honey stucco, rustication, dull gilt, clipped yew. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
// Art: docs/DUKESROW_ART.md (every key in docs/DUKESROW_CATALOG.md).
import { TILE, T } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { stairKit } from '../stairs.js';

// master ramps only (assets/art.json ENV): grey stone flights in the houses, honey lampstone in the gardens
const STONE = ['#b8bec8', '#9198aa', '#6f758c', '#393a56', '#25253e'], HONEY = ['#c99f5e', '#a47a48', '#7d5a3e', '#3a262a', '#231720'];
const IRON = ['#090a14', '#232a40', '#5d6c88', '#3a4560', '#141828', '#090a14'], STEM = ['#0a0810', '#231a24', '#4d3b40', '#362831', '#15101a', '#0a0810'];
const LAND = 'drp_stair_landing', SLAB = 'drp_string_course', INK = '#0b0912';
// indoors: rusticated masonry, marquetry floors in section, coffered soffits; the night outside is fog
const B = (K, floor = 'dr_marquetry', ceil = 'dr_ceil_coffers', fill = 'dr_bossage') => K.skin(fill, floor, ceil, 2, 0.26).fog('#0d0a12').tone(0.7, STONE, true).platKind(LAND);
// out of doors: retaining walls of vermiculated rustication, raked gravel, honey stone steps
const yard = (r, K, floor = 'dr_raked_gravel', fill = 'dr_vermiculated', tones = HONEY) => { K.skin(fill, floor, 'dr_ceil_porch', 2, 0.26).tone(0.7, tones, true).platKind(LAND); r.outdoor = true; return K; };
// the night over the Row: Velscour far off over the roofs, a rank of the gardens' silhouettes, a strip of the quarter near
const night = (K, mid = 'par_sil_yews', near = 'par_garden_wall', o = {}) => K.par('par_sil_velscour', 0.04, 120, { ground: INK }).par(mid, 0.16, 56, { dim: 0.3, ground: INK }).par(near, 0.45, 18, { dim: 0.52, ground: INK, ...o });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = SLAB, y = r.h - 2) => { r.pl[x0 + ',' + y] = kind; };
// the rungs a hatch's stair is drawn from (src/stairs.js unladder rebuilds them as flights, tight to this footprint)
const lip = (K, hx, y = 2) => K.plat(hx, hx + 1, y, LAND);
function ladder(K, hx, from, top = 2) { for (let y = from - 3; y >= top + 3; y -= 3) K.plat(hx + 1, hx + 3, y, LAND); if (top === 2) lip(K, hx + 1); }
// a stair of flights and landings planned by the castle's own planner (src/stairs.js), from the floor of row f up `rise`
// rows inside columns lo..hi, its last flight landing where ok(column) says; a post under each landing that stands free
function flights(r, K, f, rise, lo, hi, ok, o = {}) {
  const SK = stairKit(r), q = SK.plan(f, rise, lo, hi, (c, d, y) => ok(c, d, y), { flights: [2, 3, 4], nmin: 4, nmax: 9, ...o });
  if (!q) throw new Error(`${r.id}: no stair from row ${f} up ${rise} rows in columns ${lo}..${hi}`);
  return SK.build(q, { post: (x, y0, y1) => K.pole(x + 0.1, y0 + 0.4, y1, IRON) });
}
// a wall: k over the region, a strip of architecture standing on the floor at `foot` shown `show` rows high, the wall over the rest
const back = (K, k, strip, dim, W = 40, H = 25, foot = H - 2, show = 8) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, foot, { dim: 0.5 }).wall(k, 0, 0, W - 1, foot - show, dim, 1);
// a box hedge or a kerb to vault: masonry on the walk, h rows high
const hedge = (K, x0, x1, y, h = 2) => K.solid(x0, y - h, x1, y - 1);
// shallow water across a walk, waded or jumped
const wade = (r, K, x0, x1, y) => { K.air(x0, y, x1, y); (r.liquids = r.liquids || []).push({ kind: 'water', wade: true, x0, y0: y, x1, y1: y }); };
// a gilded grille across a passage: it opens to the Gilded Key
function grille(r, x, y0, y1, text) { r.bars.push({ kind: 'phobos', look: 'gGilded', needs: 'ph_gilded', text, x0: x, y0, x1: x, y1 }); for (let y = y0; y <= y1; y++) r.bm[y * r.w + x] = 1; }

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the Quiet Watch's garden gate
// off the Tanners' Steps (dukesrow_1), the hub (dukesrow_2), the foot of the Dukes' Redoubt under the Castle Approach's
// gilded gate (dukesrow_3), the parade's back gate down from Barracks Ward (dukesrow_4) and the mews lane past it
// (dukesrow_5). Map cells x -13..-3, y 5..12. Rooms are made in this order, so their names do not move.
export function layDukesrow({ A, room, join }) {
  const row = room(-9, 5, 4, 1), stair = room(-9, 6, 1, 3), gal = room(-12, 6, 3, 1), coach = room(-12, 7, 3, 1), hall = room(-8, 6, 2, 2), front = room(-6, 7, 1, 1);   // 6 7 8 9 a b
  const terr = room(-8, 8, 3, 3), oran = room(-11, 10, 3, 1), lime = room(-7, 11, 3, 1), grot = room(-11, 12, 2, 1), post = room(-3, 5, 1, 2);                        // c d e f g
  const arena = room(-5, 6, 2, 2, 'boss'), relic = room(-3, 7, 1, 1, 'relic', { side: 'W', gives: A.gives });                                                       // h i
  const warp1 = room(-12, 10, 1, 1, 'warp', { side: 'E' }), save1 = room(-12, 12, 1, 1, 'save', { side: 'E' }), warp2 = room(-4, 5, 1, 1, 'warp', { side: 'W' });   // j k l
  const save2 = room(-10, 8, 1, 1, 'save', { side: 'E' }), save3 = room(-6, 6, 1, 1, 'save', { side: 'E' });                                                         // m n
  const s1 = room(-13, 6, 1, 1, 'secret', { side: 'E', gate: 'fake', prize: 'mana' }), s2 = room(-9, 12, 1, 1, 'secret', { side: 'W', gate: 'grate', prize: 'life' }), s3 = room(-4, 11, 1, 1, 'secret', { side: 'W', gate: 'dark', prize: 'arms' });   // o p q
  const hub = { id: 'dukesrow_2' }, redoubt = { id: 'dukesrow_3' }, mews = { id: 'dukesrow_5' };
  Object.assign(A, { arena, relic, approach: front, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the Row: the mews lane from the parade's back gate, the street, the Redoubt at its east end, its wayring, the duke's postern
  J(mews, -10, 5, row, -9, 5, { fa: 20, fb: 20 }); J(row, -6, 5, redoubt, -5, 5, { fa: 17, fb: 17 }); J(redoubt, -5, 5, warp2, -4, 5); J(warp2, -4, 5, post, -3, 5);
  // down from the Row: the west house's area steps to the servants' stair; the Ormolu house's, to the gallery of its stair hall
  J(row, -9, 5, stair, -9, 6, { hx: 24 }); J(row, -7, 5, hall, -7, 6, { hx: 30 });
  // the servants' stair, up from the terraces past its font to the street: the gallery wing and the coach house off it west
  J(stair, -9, 6, gal, -10, 6); J(stair, -9, 7, coach, -10, 7); J(stair, -9, 8, save2, -10, 8); J(stair, -9, 8, terr, -8, 8);
  J(gal, -12, 6, coach, -12, 7, { hx: 20 }); J(gal, -12, 6, s1, -13, 6);
  // the garden door: the garden front, the font over it, the duke's garden; the gardeners' drop to the terraces
  J(hall, -7, 7, front, -6, 7); J(front, -6, 7, save3, -6, 6, { hx: 4 }); J(front, -6, 7, arena, -5, 7); J(front, -6, 7, terr, -6, 8, { hx: 28, drop: true });
  J(arena, -4, 7, relic, -3, 7); J(relic, -3, 7, post, -3, 6, { hx: 26 });
  // the lower gardens: the hub, the orangery on the terrace over it and its wayring, the grotto under it and its font, the lime walk east
  J(hub, -9, 11, oran, -9, 10, { hx: 14 }); J(hub, -10, 11, grot, -10, 12, { hx: 20 }); J(hub, -8, 11, lime, -7, 11);
  J(oran, -11, 10, warp1, -12, 10); J(oran, -9, 10, terr, -8, 10); J(lime, -6, 11, terr, -6, 10, { hx: 20 }); J(lime, -5, 11, s3, -4, 11);
  J(grot, -11, 12, save1, -12, 12); J(grot, -10, 12, s2, -9, 12);
}

const ROOM = {
  // The Lower Garden: the hub, inside the Quiet Watch's gate. The box parterre's raised beds round the sundial; the
  // cascade against the garden wall and the grotto's grate before it; the orangery stair, two flights up the terrace
  // wall to the orangery over the garden, a rocaille niche under its head; the canal; the topiary walk east to the lime
  // walk, the coping of its garden wall over it. A bravo of the dukes' hire walks the parterre alone, a watchman the walk.
  dukesrow_2(r, K) {
    yard(r, K, 'dr_raked_gravel', 'dr_vermiculated'); K.air(1, 0, 158, 22); trap(r, 60);
    hedge(K, 30, 35, 23); hedge(K, 46, 51, 23);                                                 // the parterre's raised beds
    K.up(73, 22, 21).plat(94, 99, 2, LAND).down(100, 2, 21);                                   // the orangery stair: two flights up the terrace wall to its head
    wade(r, K, 124, 128, 23);                                                                   // the canal
    K.up(130, 22, 3, 22).solid(133, 20, 143, 22).down(144, 20, 3, 22);                          // the topiary walk's raised bed
    K.plat(135, 141, 16, 'drp_wall_coping');                                                    // the coping of the garden wall behind it
    night(K, 'par_sil_topiary_skyline', 'par_garden_wall');
    K.wall('dr_vermiculated', 0, 0, 5, 24).wall('dr_vermiculated', 154, 0, 159, 24).wall('dr_vermiculated', 71, 5, 122, 22, 0.62).band('par_parterre_terrace', 71, 122, 5, { dim: 0.45 })
      .wall('dr_grotto', 92, 12, 101, 22, 0.55).wall('dr_espalier', 133, 17, 143, 19, 0.5);
    K.prop('bgobj/drb_garden_gate', 13, 23, { dim: 0.32 }).prop('bgobj/drb_cascade_fountain', 62.5, 23, { dim: 0.2 }).prop('bgobj/drb_topiary_walk', 138.5, 20, { dim: 0.4 })
      .prop('extras/ex_lamp_column', 24, 23).prop('extras/ex_lamp_column', 70, 23).prop('extras/ex_lamp_column', 123, 23).prop('extras/ex_lamp_column', 149, 23)
      .prop('large/lg_sundial', 40.5, 23).prop('sf_parterre_edge', 33, 21).prop('sf_parterre_edge', 48.5, 21, { flip: true }).prop('sf_pompom_pot', 38, 23).prop('sf_pompom_pot', 43.5, 23)
      .prop('sf_cone_vase', 55, 23).prop('sf_tufa_fountain', 96.5, 23).prop('sw_dolphin_spout', 96.5, 19).prop('large/lg_garden_urn', 87, 23).prop('large/lg_garden_urn', 106, 23)
      .prop('large/lg_topiary_hound', 135, 20).prop('large/lg_topiary_hound', 141.5, 20, { flip: true }).prop('sf_spiral_caisse', 129, 23).prop('large/lg_peacock_topiary', 151, 23)
      .prop('large/lg_gardener_barrow', 112, 23).prop('sf_iron_settee', 18, 23).prop('extras/ex_clipping_scatter', 40, 23).prop('extras/ex_leaf_litter', 80, 23).prop('sx_camellia_fall', 66, 23).prop('sx_pot_stack', 117, 23);
    K.ent('sign', 9, 23, { text: 'DUKES\' ROW. THE GARDENS OF THE GREAT HOUSES. THE QUIET WATCH KEEPS THE GATE, AND THE DUKES KEEP THE REST.' })
      .ent('sign', 56.5, 23, { text: 'THE GROTTO IS UNDER THE CASCADE.' }).ent('sign', 76, 23, { text: 'THE ORANGERY, UP THE TERRACE STAIR.' }).ent('sign', 152.5, 23, { text: 'THE LIME WALK.' })
      .ent('chest', 136, 16, { item: 'gold', id: r.id });   // on the garden wall's coping: the gardeners' wages
    K.foe('bravo', 41, 23).foe('watchman', 140, 20);
  },
  // Dukes' Row: the street of the dukes' houses along the top of the hill, climbing from the parade's back gate to the
  // Redoubt. The west house and its area sunk before it, the steps down to its servants' door; the coach stop; the
  // steps up to the upper Row and its promenade; the Ormolu house, its deep area and the stair from its door down into
  // its stair hall; the Redoubt's foot at the east end, under the city wall.
  dukesrow_6(r, K) {
    yard(r, K, 'dr_carriage_kerb', 'dr_bossage', STONE); K.air(1, 0, 158, 22); trap(r, 24); trap(r, 110);
    K.solid(1, 20, 158, 22).solid(61, 17, 158, 19).up(58, 19, 3, 19);                           // the lower Row, the steps, the upper Row
    K.air(20, 20, 33, 22).down(20, 20, 3, 22).up(31, 22, 3, 22);                                // the west house's area, steps down into it and up out of it
    K.air(104, 17, 121, 22).down(104, 17, 6, 22).up(116, 22, 6, 22);                            // the Ormolu house's sunk court, the same
    night(K, 'par_sil_chimneys', 'par_mansion_row');
    K.wall('dr_bossage', 0, 0, 5, 24).wall('dr_bossage', 148, 0, 159, 24);
    K.prop('bgobj/drb_bay_window', 27, 23, { dim: 0.34 }).prop('bgobj/drb_ormolu_mansion', 112.5, 23, { dim: 0.3 })
      .prop('sf_rail_lamp', 37, 20).prop('sf_rail_lamp', 125, 17, { flip: true })
      .prop('large/lg_coach_lamps', 41, 20).prop('sf_mounting_block', 46, 20).prop('large/lg_sedan_chair', 52, 20).prop('sf_boot_scraper', 39, 20).prop('sf_wheel_guard', 56, 20)
      .prop('extras/ex_lamp_column', 66, 17).prop('large/lg_garden_urn', 72, 17).prop('sf_cone_vase', 78, 17).prop('large/lg_garden_urn', 84, 17).prop('extras/ex_lamp_column', 96, 17)
      .prop('large/lg_coach_lamps', 131, 17).prop('sf_wheel_guard', 127, 17).prop('sw_livery_banner', 151.5, 15).prop('sw_livery_banner', 156, 15).prop('sw_lantern_arm', 146.5, 17)
      .prop('sx_spent_link', 49, 20).prop('sx_smashed_lamp', 137, 17).prop('sx_gravel_kerb', 12, 20).prop('extras/ex_leaf_litter', 90, 17).prop('extras/ex_damp_tide', 27, 23).prop('extras/ex_damp_tide', 115, 23);
    K.ent('sign', 9, 20, { text: 'DUKES\' ROW.' }).ent('sign', 17, 20, { text: 'THE WEST HOUSE. ITS AREA STEPS GO DOWN TO THE SERVANTS\' STAIR.' })
      .ent('chest', 30, 23, { item: 'gold', id: r.id })   // at the foot of the west house's area
      .ent('sign', 101, 17, { text: 'THE ORMOLU HOUSE. THE STAIR FROM ITS AREA GOES DOWN INTO ITS STAIR HALL.' }).ent('sign', 142, 17, { text: 'THE DUKES\' REDOUBT.' });
    K.foe('watchman', 47, 20).foe('bravo', 80, 17).foe('redshield', 136, 17);
  },
  // The foot of the Dukes' Redoubt: a gate hall in the city wall, its door from the upper Row on a landing. The stair
  // up to the gilded gate onto the Castle Approach; the Redoubt's wayring east. A shield-bearer of the duke's guard keeps the stair.
  dukesrow_3(r, K) {
    B(K, 'dr_terrace_flags', 'dr_ceil_porch', 'dr_vermiculated'); K.air(1, 2, 38, 22); ladder(K, 17, 23);
    K.solid(1, 17, 5, 22).down(6, 17, 6, 22);                                                   // the landing at the Row's door, and its steps
    K.wall('dr_vermiculated', 0, 0, 39, 24, 0.66);
    K.prop('extras/ex_vermic_pier', 35, 23).prop('sw_livery_banner', 13, 19).prop('sw_livery_banner', 30, 19).prop('sw_hatchment', 20, 11)
      .prop('sw_lantern_arm', 36.5, 21, { flip: true }).prop('extras/ex_coach_keystone', 20, 2).prop('sf_porter_chair', 32, 23);
    K.ent('sign', 13, 23, { text: 'THE DUKES\' REDOUBT. ITS GILDED GATE, UP THE STAIR, OPENS ONTO THE CASTLE APPROACH.' });
    K.foe('redshield', 28, 23);
  },
  // The mews lane: past the parade's back gate, the lane behind the houses up to the Row; the coach house's front.
  dukesrow_5(r, K) {
    yard(r, K, 'dr_crushed_brick', 'dr_bossage', STONE); K.air(1, 0, 38, 22);
    K.up(19, 22, 3, 22).solid(22, 20, 38, 22);                                                  // up to the Row
    night(K, 'par_sil_chimneys', 'par_coach_yard');
    K.wall('dr_bossage', 0, 0, 3, 24).wall('dr_bossage', 36, 0, 39, 24);
    K.prop('bgobj/drb_coach_house', 18, 23, { dim: 0.36 }).prop('sf_coach_wheel', 7, 23).prop('sf_sedan_poles', 31, 20).prop('sf_mounting_block', 26, 20).prop('extras/ex_leaf_litter', 13, 23);
    K.ent('sign', 33.5, 20, { text: 'THE MEWS. THE PARADE\'S BACK GATE IS WEST, DUKES\' ROW EAST.' });
  },
  // The servants' stair of the west house: three storeys, a deck at each storey's doors. From the terraces' door and the
  // font at its foot, up past the coach house and the gallery wing to the area steps of the Row: the servants' way in is
  // the only way up from the gardens, and it comes out on the street. A blinker waits on its middle deck.
  dukesrow_7(r, K) {
    B(K, 'dr_marquetry', 'dr_ceil_coffers', 'dr_bossage'); K.air(1, 2, 38, 72); K.air(24, 0, 29, 1);
    K.plat(1, 38, 48).plat(1, 38, 23);                                                          // the decks
    const doors = [[-4, 67, 4, 72], [35, 67, 43, 72], [-4, 42, 4, 47], [-4, 17, 4, 22]];
    flights(r, K, 73, 25, 2, 37, () => true, { keep: doors });
    flights(r, K, 48, 25, 2, 37, () => true, { keep: doors });
    flights(r, K, 23, 21, 6, 36, (c) => c >= 25 && c <= 28, { keep: doors });
    K.plat(24, 29, 2);
    K.wall('dr_bossage', 0, 0, 39, 74, 0.66);
    K.prop('sw_bell_board', 31, 44).prop('sw_lantern_arm', 4, 19).prop('sw_lantern_arm', 35, 44, { flip: true }).prop('sw_lantern_arm', 4, 69).prop('sw_cartel_clock', 33, 18)
      .prop('large/lg_gardener_barrow', 31, 73).prop('sf_tripod_ladder', 4.5, 73).prop('sx_pot_stack', 8, 73).prop('sf_porter_chair', 34.5, 23).prop('sw_hatchment', 20, 40).prop('extras/ex_peel_stucco', 12, 60);
    K.ent('sign', 32, 73, { text: 'THE SERVANTS\' STAIR. THE FAMILY IS NOT TO BE MET ON IT.' });
    K.foe('blinker', 30, 48).foe('watchman', 12, 23);
  },
  // The gallery wing: the duke's ancestors along the piano nobile, cut out of their frames. The duellist duke keeps
  // its far end by his dais; the musicians' gallery hangs over its middle; the back stair down to the coach house under
  // a flap by the dais, and at the very end a wall of panelling that is not one.
  dukesrow_8(r, K) {
    B(K, 'dr_marquetry', 'dr_ceil_coffers', 'dr_bossage'); K.air(1, 2, 118, 22).solid(1, 2, 118, 4); trap(r, 20);
    K.solid(6, 21, 14, 22);                                                                     // the dais at the far end
    K.solid(45, 21, 47, 22).plat(52, 66, 17, 'drp_chain_gallery');                              // a commode, and the musicians' gallery on its chains
    K.wall('dr_boiserie', 0, 0, 119, 24, 0.62).band('par_boiserie_salon', 1, 118, 23, { dim: 0.45 });
    for (const x of [22, 54, 86, 112]) K.prop('sw_bust_console', x, 15);
    K.hang('sc_chandelier', 36, 5).hang('sc_chandelier', 72, 5).hang('sc_crystal_lustre', 100, 5).hang('sc_velvet_swag', 10, 5)
      .prop('sf_cut_frame', 28, 23).prop('sf_cut_frame', 61, 23, { flip: true }).prop('sf_cut_frame', 93, 23).prop('sw_hatchment', 10, 16).prop('sf_fauteuil', 10, 21).prop('sf_tabouret', 13, 21)
      .prop('sf_commode', 46, 23).prop('sf_ormolu_jar', 46, 21).prop('sf_daybed', 78, 23).prop('sf_pole_screen', 84, 23).prop('sf_longcase', 106, 23).prop('sf_folding_screen', 111, 23)
      .prop('sw_girandole', 40, 19).prop('sw_girandole', 70, 19).prop('sw_girandole', 98, 19).prop('extras/ex_boiserie_dado', 7.5, 23).prop('extras/ex_moss_gilt', 30, 6).prop('extras/ex_crack_cartouche', 92, 9);
    K.ent('chest', 64, 17, { item: 'arms', id: r.id });   // in the musicians' gallery
    K.ent('sign', 107, 23, { text: 'THE GALLERY OF THE ORMOLU DUKES. SOMEONE HAS CUT THEM OUT OF THEIR FRAMES.' });
    K.foe('duellistduke', 36, 23);
  },
  // The coach house: under the gallery wing. The duke's coach in its arch, the sedan chairs, the hay loft at its west
  // end over the stalls, and the hoist door up through the loft to the gallery. The black knight, the duke's champion,
  // keeps it alone.
  dukesrow_9(r, K) {
    B(K, 'dr_carriage_kerb', 'dr_ceil_coffers', 'dr_bossage'); K.air(1, 2, 118, 22);
    K.solid(1, 14, 34, 15).down(35, 14, 9);                                                     // the hay loft over the stalls, and its stair
    ladder(K, 20, 14);                                                                          // the hoist door's stair up to the gallery wing
    K.wall('dr_bossage', 0, 0, 119, 24, 0.62).band('par_coach_yard', 36, 118, 23, { dim: 0.45 }).wall('dr_bossage', 36, 0, 118, 15, 0.62, 1);
    K.prop('large/lg_sedan_chair', 58, 23).prop('sf_sedan_poles', 49, 23).prop('sf_coach_wheel', 90, 23).prop('sf_coach_wheel', 94, 23, { flip: true }).prop('sf_mounting_block', 104, 23)
      .prop('large/lg_coach_lamps', 113, 23).prop('sw_coach_lamp', 72, 20).prop('sw_coach_lamp', 100, 20).prop('extras/ex_coach_keystone', 77, 8).prop('sx_spent_link', 66, 23)
      .prop('sf_tripod_ladder', 6, 14).prop('sx_pot_stack', 30, 14).prop('extras/ex_leaf_litter', 14, 23).prop('extras/ex_soot_lamp', 72, 17).prop('sw_lantern_arm', 3, 12);
    K.ent('chest', 4, 14, { item: 'gold', id: r.id });   // in the hay loft
    K.foe('blackknight', 78, 23);
  },
  // The stair hall: the state stair of the Ormolu house, entered the way its guests enter it, by the stair from the
  // street door. From the east gallery one flight comes down to the middle of the hall, and the other goes up again to
  // the west gallery, where the acolytes keep the duke's plate; the great lantern hangs over them; the garden door at
  // the hall's east end. The first time down it, the duke's guard shut the hall on him.
  dukesrow_a(r, K) {
    B(K, 'dr_marquetry', 'dr_ceil_coffers', 'dr_bossage'); K.air(1, 2, 78, 47);
    K.solid(1, 23, 13, 24).solid(66, 23, 78, 24);                                               // the galleries
    K.down(14, 23, 25).up(41, 47, 25);                                                          // the state stair: two flights to the middle of the hall
    ladder(K, 70, 23);                                                                          // the street stair up to the Row
    K.wall('dr_damask', 0, 0, 79, 24, 0.62).band('par_boiserie_salon', 1, 78, 23, { dim: 0.5 }).wall('dr_bossage', 0, 25, 79, 49, 0.62);
    K.hang('sc_hall_lantern', 39.5, 2).hang('sc_chandelier', 20, 2).hang('sc_chandelier', 59, 2)
      .prop('extras/ex_corinth_pilaster', 16, 48).prop('extras/ex_corinth_pilaster', 63, 48).prop('large/lg_garden_urn', 39.5, 48).prop('sw_bust_console', 39.5, 40)
      .prop('sw_bust_console', 7, 20).prop('sf_commode', 4, 23).prop('sf_longcase', 9, 48).prop('sf_folding_screen', 4, 48).prop('sf_porter_chair', 74, 23).prop('sw_girandole', 26, 44).prop('sw_girandole', 53, 44)
      .prop('sw_livery_banner', 4, 44).prop('sw_livery_banner', 70, 44).prop('sf_console_oranges', 68, 48).prop('sw_cartouche', 39.5, 33).prop('extras/ex_boiserie_dado', 70, 48);
    K.ent('sign', 72, 48, { text: 'THE GARDEN DOOR.' }).ent('chest', 9, 23, { item: 'gold', id: r.id });   // the duke's plate, on the west gallery
    K.foe('redshield', 56, 48).foe('bloodacolyte', 11, 23);
    r.scen = { type: 'ambush', title: 'THE HALL IS SHUT', text: 'THE DUKE\'S GUARD HAS SHUT HIS STAIR HALL ON YOU. PUT DOWN ALL WHO COME.', waves: [[at('redsword', 26, 48), at('redsword', 54, 48)], [at('bloodacolyte', 72, 23), at('redshield', 30, 48), at('bravo', 60, 48)], [at('redshield', 48, 48, { elite: true }), at('redsword', 20, 48), at('bloodacolyte', 8, 23)]] };
  },
  // The garden front: the terrace before the house's garden door, calm. The duke's own statue; the stair up the
  // house wall to the garden house and its font; the gardeners' trap down to the terraces; the dread door into his garden.
  dukesrow_b(r, K) {
    yard(r, K, 'dr_terrace_flags', 'dr_vermiculated'); K.air(1, 0, 38, 22); trap(r, 28);
    K.solid(1, 0, 3, 3).solid(10, 0, 15, 3); ladder(K, 4, 23);                                  // the garden house's floor over the stair's head
    night(K, 'par_sil_belvedere', 'par_parterre_terrace');
    K.wall('dr_bossage', 0, 0, 16, 22, 0.6).wall('dr_vermiculated', 37, 0, 39, 24);
    K.prop('bgobj/drb_duke_statue', 21, 23, { dim: 0.12 }).prop('large/lg_garden_urn', 15.5, 23).prop('large/lg_garden_urn', 34.5, 23).prop('extras/ex_balustrade_end', 26, 23)
      .prop('sw_lit_window', 8, 11).prop('sw_lantern_arm', 14, 19).prop('extras/ex_leaf_litter', 31, 23).prop('sx_camellia_fall', 18, 23);
    K.ent('sign', 25, 23, { text: 'HIS GRACE IS IN HIS GARDEN, AND IS NOT TO BE DISTURBED. THE GARDENERS\' HATCH GOES DOWN TO THE TERRACES.' });
  },
  // The Hanging Terraces: three terraces up the hillside, from the lowest (the lime walk's stair comes up in it) to the
  // house terrace at the servants' door. The grotto walk under the parterre terrace from the orangery, the masks spouting
  // into its trough; the cordonata up from the lowest terrace; the loggia under the upper terrace; the double flight up
  // past the dovecote to the belvedere. The first time on them, the duke's men come down the flights until the bell.
  dukesrow_c(r, K) {
    yard(r, K, 'dr_raked_gravel', 'dr_vermiculated'); K.air(1, 0, 118, 72); trap(r, 100);
    K.solid(1, 23, 51, 25);                                                                     // the upper terrace, on its loggia
    K.solid(1, 48, 92, 50);                                                                     // the parterre terrace, on the grotto walk's vaults
    K.down(93, 48, 25);                                                                         // the cordonata up from the lowest terrace
    K.down(52, 23, 13).plat(64, 70, 36, LAND).down(71, 36, 12).pole(67, 36.4, 48, IRON);      // the double flight up past the dovecote, its landing on a post
    K.plat(40, 48, 16, 'drp_pergola_beam').pole(40.1, 16, 23, STEM).pole(48.4, 16, 23, STEM);  // a pergola on the upper terrace
    wade(r, K, 28, 32, 73);                                                                     // the trough the masks spout into
    night(K, 'par_sil_yews', 'par_terraces');
    K.wall('dr_treillage', 1, 26, 51, 47, 0.6).wall('dr_grotto', 1, 51, 92, 72, 0.62).band('par_grotto', 2, 91, 73, { dim: 0.45 }).wall('dr_grotto', 1, 51, 92, 64, 0.62, 1);
    for (const x of [17, 34]) K.wall('dr_bossage', x, 26, x + 1, 47, 0.45);                    // the loggia's piers
    for (const x of [24, 48, 72]) K.wall('dr_vermiculated', x, 51, x + 1, 72, 0.45);           // the vaults' piers
    K.prop('bgobj/drb_belvedere', 24, 23, { dim: 0.3 }).prop('bgobj/drb_dovecote', 60, 48, { dim: 0.3 }).prop('bgobj/drb_sundial_obelisk', 86, 48, { dim: 0.32 })
      .prop('large/lg_garden_urn', 6, 23).prop('sf_yew_finial', 10, 23).prop('large/lg_peacock_topiary', 46, 23).prop('extras/ex_balustrade_end', 50, 23)
      .prop('large/lg_exedra_bench', 26, 48).prop('large/lg_bay_standard', 9, 48).prop('large/lg_bay_standard', 43, 48).prop('sf_iron_settee', 58, 48).prop('sf_cone_vase', 77, 48).prop('large/lg_sundial', 90, 48)
      .prop('sf_tufa_fountain', 12, 73).prop('sw_dolphin_spout', 40, 70).prop('sw_dolphin_spout', 60, 70).prop('sf_toppled_urn', 84, 73).prop('sx_pot_stack', 110, 73).prop('large/lg_garden_urn', 116, 73)
      .hang('sc_hang_basket', 9, 26).hang('sc_hang_basket', 26, 26).hang('sc_hang_basket', 43, 26).prop('extras/ex_lamp_column', 3, 48).prop('extras/ex_lamp_column', 96, 73).prop('extras/ex_leaf_litter', 70, 48).prop('extras/ex_clipping_scatter', 104, 73);
    K.ent('sign', 112, 73, { text: 'THE HANGING TERRACES. THE HOUSE IS AT THE TOP.' }).ent('vessel', 44, 16, { what: 'life', id: r.id, far: true });   // on the pergola: over the Raven Step's reach
    K.foe('watchman', 67, 36).foe('bloodacolyte', 32, 23).foe('bravo', 30, 48).foe('redsword', 66, 73);
    r.scen = { type: 'vigil', title: 'HOLD THE TERRACES', text: 'THE DUKE\'S MEN ARE COMING DOWN THE TERRACES. STAY ALIVE UNTIL THE BELL.', time: 1500, pool: ['watchman', 'bravo', 'redsword'], points: [P(12, 23), P(44, 23), P(60, 48), P(86, 48), P(110, 73)], max: 3, every: 90 };
  },
  // The orangery: on the terrace over the lower garden, the trees in from the frost. The garden stair comes up through
  // its floor among the boxes; the stove house and the wayring at its west end; the gardeners' gallery under the glass,
  // reached from the staging, where a blind augur reads the stars; the grotto walk east.
  dukesrow_d(r, K) {
    B(K, 'dr_orangery_tiles', 'dr_ceil_trellis', 'dr_bossage'); K.air(1, 2, 118, 22); trap(r, 94);
    K.solid(26, 21, 31, 22).solid(32, 19, 36, 22).up(36, 18, 4).plat(40, 72, 15, 'drp_orangery_cornice');   // the staging, a flight off it, the gardeners' gallery
    K.pole(56.1, 15.4, 23, IRON).pole(72.2, 15.4, 23, IRON);
    K.wall('dr_trompe_arcade', 0, 0, 119, 24, 0.62);
    K.prop('large/lg_bay_standard', 12, 23).prop('large/lg_bay_standard', 80, 23).prop('large/lg_bay_standard', 112, 23).prop('sf_tier_lead', 18, 23).prop('sf_pompom_pot', 28, 21).prop('sf_pompom_pot', 34, 19)
      .prop('sf_console_oranges', 62, 23).prop('sf_plant_theatre', 50, 23).prop('sf_bird_cage', 86, 23).prop('sf_garden_engine', 104, 23).prop('sf_tripod_ladder', 7, 23).prop('large/lg_gardener_barrow', 118, 23, { flip: true })
      .hang('sc_hang_basket', 22, 2).hang('sc_hang_basket', 88, 2).hang('sc_pagoda_cage', 104, 2).prop('sf_spiral_caisse', 46, 15).prop('sf_cone_vase', 68, 15).prop('sx_pot_stack', 40, 23).prop('extras/ex_leaf_litter', 74, 23);
    K.ent('sign', 4.5, 23, { text: 'THE STOVE HOUSE. THE ORANGERY\'S FIRES ARE OUT.' }).ent('vessel', 70, 15, { what: 'mana', id: r.id });
    K.foe('blindaugur', 58, 15).foe('redsword', 30, 23);
  },
  // The lime walk: under the pleached limes on their stilts, east from the lower garden. A garden stair up onto the
  // clipped hedge, and the hedge-top walk on to the stair up to the lowest terrace; under it the walk to the ice house.
  dukesrow_e(r, K) {
    yard(r, K, 'dr_raked_gravel', 'dr_vermiculated'); K.air(1, 0, 118, 22);
    K.up(20, 22, 8).plat(28, 54, 15, 'drp_pleached_box').plat(72, 98, 15, 'drp_pleached_box');   // the garden stair up onto the hedge on stilts
    for (const x of [28, 36, 44, 54, 72, 80, 88, 98]) K.pole(x + 0.2, 15.6, 23, STEM);
    K.solid(50, 0, 59, 3).solid(66, 0, 76, 3); ladder(K, 60, 15);                               // the lowest terrace's edge over the stair's head
    night(K, 'par_sil_lime_rows', 'par_lime_allee');
    K.wall('dr_vermiculated', 0, 0, 5, 24).wall('dr_vermiculated', 114, 0, 119, 24).wall('dr_vermiculated', 50, 4, 76, 14, 0.62);
    K.prop('bgobj/drb_lime_allee', 40, 23, { dim: 0.4 }).prop('bgobj/drb_lime_allee', 86, 23, { dim: 0.4 }).prop('large/lg_exedra_bench', 64, 23).prop('sf_iron_settee', 104, 23)
      .prop('large/lg_garden_urn', 10, 23).prop('large/lg_garden_urn', 108.5, 23).prop('extras/ex_lamp_column', 16, 23).prop('extras/ex_lamp_column', 112, 23).prop('sf_parterre_edge', 40, 23).prop('sf_parterre_edge', 86, 23)
      .prop('extras/ex_leaf_litter', 30, 23).prop('extras/ex_leaf_litter', 92, 23).prop('extras/ex_leaf_litter', 46, 15).prop('sx_camellia_fall', 74, 23);
    K.ent('sign', 8, 23, { text: 'THE LIME WALK. THE TERRACES ARE UP THE STAIR ON THE HEDGE. THE ICE HOUSE IS AT THE END.' });
    K.foe('redsword', 38, 23).foe('bravo', 96, 23);
  },
  // The grotto: under the lower garden's cascade. Tufa and shells, the gilt masks spouting into the long trough; the
  // stair up to the cascade's grate; the shell house and its font at the west end, the drain's grate east. The blood
  // acolytes keep their lamps burning here; put them out the first time down.
  dukesrow_f(r, K) {
    B(K, 'dr_terrace_flags', 'dr_ceil_porch', 'dr_grotto'); K.air(1, 2, 78, 22).solid(1, 2, 78, 5).air(56, 2, 69, 5); ladder(K, 60, 23);
    wade(r, K, 20, 24, 23); wade(r, K, 36, 40, 23);                                             // the trough, broken by the rock
    K.wall('dr_grotto', 0, 0, 79, 24, 0.62).band('par_grotto', 1, 78, 23, { dim: 0.42 }).wall('dr_grotto', 0, 0, 79, 14, 0.62, 1);
    K.prop('sf_tufa_fountain', 10, 23).prop('sf_tufa_fountain', 46, 23, { flip: true }).prop('sw_dolphin_spout', 22, 20).prop('sw_dolphin_spout', 38, 20, { flip: true }).prop('sw_lantern_arm', 4, 20).prop('sw_lantern_arm', 76, 20, { flip: true })
      .prop('extras/ex_damp_tide', 66, 23).prop('extras/ex_moss_gilt', 30, 16).prop('sf_toppled_urn', 72, 23);
    K.candles(23, 14, 30, 50, 73);
    K.ent('sign', 5, 23, { text: 'THE SHELL HOUSE. A FONT IS KEPT IN IT.' });
    K.foe('bloodacolyte', 32, 23).foe('blinker', 52, 23);
    r.scen = { type: 'snuff', title: 'THE BLOOD LAMPS', text: 'THE ACOLYTES BURN THEIR LAMPS IN THE DUKE\'S GROTTO. PUT OUT EVERY ONE.', pool: ['bloodacolyte', 'blinker'], points: [P(12, 23), P(44, 23), P(74, 23)], max: 3, every: 110 };
  },
  // The duke's postern: his private stair from his cabinet up to the Redoubt. The cabinet's trap lies in a low passage
  // through the strong-room wall, and its gilded grille fills the passage until the Gilded Key is had: seen from the
  // stair, opened from the cabinet's side.
  dukesrow_g(r, K) {
    B(K, 'dr_marquetry', 'dr_ceil_coffers', 'dr_bossage'); K.air(1, 2, 38, 47).solid(1, 2, 38, 12).solid(22, 13, 38, 42);   // the vault; the strong-room wall over the passage
    K.plat(1, 12, 23);
    flights(r, K, 48, 25, 2, 21, (c) => c <= 12, { keep: [[-4, 17, 4, 22]] });
    grille(r, 23, 43, 47, 'THE DUKE\'S POSTERN. ITS GRILLE OPENS TO HIS GILDED KEY.');
    K.wall('dr_damask', 0, 0, 39, 49, 0.62).wall('dr_boiserie', 22, 43, 38, 47, 0.6);
    K.prop('sw_cartel_clock', 6, 20).prop('sw_girandole', 18, 40).prop('sw_lantern_arm', 3, 44).prop('sf_longcase', 35, 48).prop('sw_hatchment', 10, 34).prop('extras/ex_gilt_string', 30, 43);
    K.ent('sign', 20, 48, { text: 'THE DUKE\'S CABINET IS UNDER THE TRAP BEYOND THE GRILLE.' });
  },
  // The duke's cabinet: what he kept. The Gilded Key on its stand among his ormolu; the stair up to his postern.
  dukesrow_i(r, K) {
    B(K, 'dr_marquetry', 'dr_ceil_coffers', 'dr_bossage'); K.air(1, 2, 38, 22); ladder(K, 26, 23);
    r.ent('relic', 12, 23, { abil: r.gives }); K.candles(23, 7, 17);
    K.wall('dr_boiserie', 0, 0, 39, 24, 0.62).band('par_boiserie_salon', 1, 24, 23, { dim: 0.45 });
    K.prop('sf_commode', 21, 23).prop('sf_ormolu_jar', 20, 21).prop('sw_cartel_clock', 12, 15).prop('sw_girandole', 4, 19).prop('sf_pole_screen', 36, 23).hang('sc_crystal_lustre', 12, 2);
  },
};

const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h - 1 && x <= h + 9)) K.solid(x, 2, x, y); };
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
const plain = (r, K) => { for (const l of r.links) if (l.dir === 'N' && !l.drop) { const x0 = l.i * 40 + l.hx; for (let y = 2; y <= K.H - 4; y++) for (let x = x0 - 3; x <= x0 + 8; x++) if (r.g[y * r.w + x] === T.PLAT) r.set(x, y, T.AIR); ladder(K, x0, K.H - 2); } };
// the closets: a font or a wayring kept in a garden house, a shell house, a servants' hall; the secrets behind the castle's relics
const SIDE = {
  dukesrow_j: ['dr_treillage', 'par_orangery', 'THE STOVE HOUSE.'], dukesrow_l: ['dr_vermiculated', 'par_garden_wall', 'THE REDOUBT\'S WAYRING.'],
  dukesrow_k: ['dr_grotto', 'par_grotto', 'THE SHELL HOUSE.'], dukesrow_m: ['dr_bossage', 'par_coach_yard', 'THE SERVANTS\' HALL.'], dukesrow_n: ['dr_treillage', 'par_gazebo_terrace', 'THE GARDEN HOUSE.'],
};
const DRESS = {
  save: (K, r) => { lowVault(r, K, 9); const [k, strip] = SIDE[r.id]; back(B(K, 'dr_terrace_flags', 'dr_ceil_porch', 'dr_bossage'), k, strip, 0.6).prop('sf_iron_settee', 8, 23).prop('large/lg_bay_standard', 33, 23).prop('sw_lantern_arm', 4, 19); },
  warp: (K, r) => { lowVault(r, K, 8); const [k, strip] = SIDE[r.id]; back(B(K, 'dr_terrace_flags', 'dr_ceil_porch', 'dr_bossage'), k, strip, 0.6).prop('sw_lantern_arm', 13, 18).prop('sf_cone_vase', 27, 23); },
  secret: (K, r) => { lowVault(r, K, 11); steps(r, K); back(B(K, 'dr_terrace_flags', 'dr_ceil_porch', r.gate === 'dark' ? 'dr_grotto' : 'dr_bossage'), r.gate === 'fake' ? 'dr_boiserie' : 'dr_grotto', r.gate === 'fake' ? 'par_boiserie_salon' : 'par_grotto', 0.6).prop(r.gate === 'fake' ? 'sw_bust_console' : 'sw_dolphin_spout', r.side === 'E' ? 8 : 31, 19); },
  vest: (K, r) => (lowVault(r, K, r.links.some((l) => l.f < 20) ? 5 : 9), steps(r, K), plain(r, K), back(B(K, 'dr_terrace_flags', 'dr_ceil_porch', 'dr_vermiculated'), 'dr_vermiculated', 'par_garden_wall', undefined, K.W, K.H)
    .prop('extras/ex_vermic_pier', 30, K.H - 2).prop('extras/ex_vermic_pier', K.W - 30, K.H - 2).prop('sw_lantern_arm', 20, K.H - 4).prop('sw_lantern_arm', K.W - 20, K.H - 4).prop('sw_livery_banner', K.W - 12, K.H - 5)),
  boss: (K, r) => { night(K, 'par_sil_yews', 'par_sil_topiary_skyline'); return K.skin('dr_yew_niche', 'dr_mown_turf', undefined, 2, 0.26).tone(0.7, HONEY, true).platKind('drp_balustrade'); },
};

export function buildDukesrow(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);   // the duke's garden is his own; the plan's closets are only dressed
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
