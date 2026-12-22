// Dukes' Row of Phobos, laid out whole by hand (its plan too: `layDukesrow`). The rich quarter on the hill under the
// Castle Approach, where the dukes keep their houses and gardens for Velscour while the city starves. In at the Quiet
// Watch's garden gate from the Tanners' Steps: the Lower Garden (the hub), the orangery on its terrace over it and the
// font in its stove house, the grotto under the cascade and the wayring in its pump house, the lime walk east to the ice
// house; the Hanging Terraces up the hillside to the garden door of the west house, and its servants' stair (the chair
// hall and the gallery wing off it, the jib door into the Ormolu stair hall) up to the Row, the street of the dukes'
// houses. Along the Row to Duke Ormolu's house, entered by the stair down from its area into its stair hall: the state
// stair down to the garden door, the garden front (its font over it) and the duke's own garden. His cabinet opens on
// his postern stair, up behind its gilded grille to the Redoubt at the Row's east end and the gate onto the Castle
// Approach; the Row's west end is the parade's back gate.
// Honey stucco, rustication, dull gilt, clipped yew. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
// Art: docs/DUKESROW_ART.md (every key in docs/DUKESROW_CATALOG.md).
import { TILE, T } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { stairKit } from '../stairs.js';

// master ramps only (assets/art.json ENV): grey stone flights in the houses, honey lampstone in the gardens
const STONE = ['#b8bec8', '#9198aa', '#6f758c', '#393a56', '#25253e'], HONEY = ['#c99f5e', '#a47a48', '#7d5a3e', '#3a262a', '#231720'];
const STEM = ['#0a0810', '#231a24', '#4d3b40', '#362831', '#15101a', '#0a0810'], ROD = ['#5d6c88', '#232a40', '#141828'];   // a pergola's posts; an iron hanger rod
const LAND = 'drp_stair_landing', SLAB = 'drp_string_course', INK = '#0b0912';
// indoors: rusticated masonry, marquetry floors in section, coffered soffits; the night outside is fog
const B = (K, floor = 'dr_marquetry', ceil = 'dr_ceil_coffers', fill = 'dr_bossage') => K.skin(fill, floor, ceil, 2, 0.26).fog('#0d0a12').tone(0.7, STONE, true).platKind(LAND);
// out of doors: retaining walls of vermiculated rustication, raked gravel, honey stone steps
const yard = (r, K, floor = 'dr_raked_gravel', fill = 'dr_vermiculated', tones = HONEY) => { K.skin(fill, floor, 'dr_ceil_porch', 2, 0.26).tone(0.7, tones, true).platKind(LAND); r.outdoor = true; r.noPlate = true; return K; };   // (the plate's far fortress skyline stood in front of the gardens' own walls and house fronts: these rooms keep their own night)
// the night over the Row: Velscour far off over the roofs, a rank of the gardens' silhouettes, a strip of the quarter near
const night = (K, mid = 'par_sil_yews', near = 'par_garden_wall', o = {}) => K.par('par_sil_velscour', 0.04, 120, { ground: INK }).par(mid, 0.16, 56, { dim: 0.3, ground: INK }).par(near, 0.45, 18, { dim: 0.52, ground: INK, ...o });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = SLAB, y = r.h - 2) => { r.pl[x0 + ',' + y] = kind; };
// the rungs a hatch's stair is drawn from (src/stairs.js unladder rebuilds them as flights, tight to this footprint)
const lip = (K, hx, y = 2) => K.plat(hx, hx + 1, y, LAND);
function ladder(K, hx, from, top = 2) { for (let y = from - 3; y >= top + 3; y -= 3) K.plat(hx + 1, hx + 3, y, LAND); if (top === 2) lip(K, hx + 1); }
// a stair's landings are carried by the stair painter (src/stairart.js): slabs on stepped corbels, a pier where a floor is in reach
const landing = (r) => (a, b, y) => (r.stairLands = r.stairLands || []).push([a, b, y]);
// a stair of flights and landings planned by the castle's own planner (src/stairs.js), from the floor of row f up `rise`
// rows inside columns lo..hi, its last flight landing where ok(column) says
function flights(r, K, f, rise, lo, hi, ok, o = {}) {
  const SK = stairKit(r), q = SK.plan(f, rise, lo, hi, (c, d, y) => ok(c, d, y), { flights: [2, 3, 4], nmin: 4, nmax: 9, ...o });
  if (!q) throw new Error(`${r.id}: no stair from row ${f} up ${rise} rows in columns ${lo}..${hi}`);
  return SK.build(q, { land: landing(r) });
}
// a stair laid by hand, flight by flight: its foot column, the floor row it stands on and the way it climbs (+1 east, -1 west),
// then [steps, landing width] for each flight; each next flight starts over the last one's top step and turns back, as
// the castle's own switchbacks do (src/rooms.js flightAt reads how each is walked)
function run(r, x, f, d, ...fl) { const q = []; for (const [n, w = 0] of fl) { q.push({ x, f, n, d, c: x + d * n, w }); x += d * (n - 1); f -= n; d = -d; } return stairKit(r).build(q, { land: landing(r) }); }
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
  const row = room(-9, 5, 4, 1), stair = room(-9, 6, 1, 3), gal = room(-11, 6, 2, 1), chairs = room(-11, 7, 2, 1), hall = room(-8, 6, 2, 2), front = room(-6, 7, 1, 1);   // 6 7 8 9 a b
  const terr = room(-8, 8, 3, 3), oran = room(-11, 10, 3, 1), lime = room(-7, 11, 3, 1), grot = room(-11, 12, 2, 1), post = room(-3, 5, 1, 2);                          // c d e f g
  const arena = room(-5, 6, 2, 2, 'boss'), relic = room(-3, 7, 1, 1, 'relic', { side: 'W', gives: A.gives });                                                         // h i
  const save1 = room(-12, 10, 1, 1, 'save', { side: 'E' }), warp1 = room(-12, 12, 1, 1, 'warp', { side: 'E' }), warp2 = room(-4, 5, 1, 1, 'warp', { side: 'W' });     // j k l
  const save2 = room(-10, 8, 1, 1, 'save', { side: 'E' }), save3 = room(-6, 6, 1, 1, 'save', { side: 'E' });                                                           // m n
  const s1 = room(-12, 6, 1, 1, 'secret', { side: 'E', gate: 'fake', prize: 'mana' }), s2 = room(-9, 12, 1, 1, 'secret', { side: 'W', gate: 'grate', prize: 'life' }), s3 = room(-4, 11, 1, 1, 'secret', { side: 'W', gate: 'dark', prize: 'arms' });   // o p q
  const hub = { id: 'dukesrow_2' }, redoubt = { id: 'dukesrow_3' }, mews = { id: 'dukesrow_5' };
  Object.assign(A, { arena, relic, approach: front, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the Row: the mews lane from the parade's back gate, the street, the Redoubt at its east end, its wayring, the duke's postern
  J(mews, -10, 5, row, -9, 5, { fa: 20, fb: 20 }); J(row, -6, 5, redoubt, -5, 5, { fa: 17, fb: 17 }); J(redoubt, -5, 5, warp2, -4, 5); J(warp2, -4, 5, post, -3, 5);
  // down from the Row: the west house's area steps to the servants' stair; the Ormolu house's, to the state stair of its hall
  J(row, -9, 5, stair, -9, 6, { hx: 24 }); J(row, -7, 5, hall, -7, 6, { hx: 30 });
  // the servants' stair, up from the terraces past its font to the street: the chair hall and the gallery wing off it west,
  // and the jib door in the panelling of the Ormolu house's stair hall east
  J(stair, -9, 6, gal, -10, 6, { fa: 16, fb: 16 }); J(stair, -9, 6, hall, -8, 6); J(stair, -9, 7, chairs, -10, 7); J(stair, -9, 8, save2, -10, 8); J(stair, -9, 8, terr, -8, 8);
  J(gal, -11, 6, chairs, -11, 7, { hx: 20 }); J(gal, -11, 6, s1, -12, 6);
  // the garden door: the garden front, the font over it, the duke's garden; the gardeners' drop to the terraces
  J(hall, -7, 7, front, -6, 7); J(front, -6, 7, save3, -6, 6, { hx: 4 }); J(front, -6, 7, arena, -5, 7); J(front, -6, 7, terr, -6, 8, { hx: 28, drop: true });
  J(arena, -4, 7, relic, -3, 7); J(relic, -3, 7, post, -3, 6, { hx: 26 });
  // the lower gardens: the hub, the orangery on the terrace over it and the stove house's font, the grotto under it and
  // its wayring in the pump house, the lime walk east to the ice house
  J(hub, -9, 11, oran, -9, 10, { hx: 14 }); J(hub, -10, 11, grot, -10, 12, { hx: 20 }); J(hub, -8, 11, lime, -7, 11);
  J(oran, -11, 10, save1, -12, 10); J(oran, -9, 10, terr, -8, 10, { fa: 20, fb: 20 }); J(lime, -6, 11, terr, -6, 10, { hx: 20 }); J(lime, -5, 11, s3, -4, 11);
  J(grot, -11, 12, warp1, -12, 12); J(grot, -10, 12, s2, -9, 12);
}

const ROOM = {
  // The Lower Garden: the hub, inside the Quiet Watch's gate. The box parterre's raised beds round the sundial; the
  // cascade against the garden wall and the grotto's grate before it; the orangery stair, two flights up the terrace
  // wall to the orangery over the garden, a rocaille niche under its head; the canal; the topiary walk east to the lime
  // walk on its raised bed. A bravo of the dukes' hire walks the parterre alone, a watchman the walk.
  dukesrow_2(r, K) {
    yard(r, K, 'dr_raked_gravel', 'dr_vermiculated'); K.air(1, 0, 158, 22); trap(r, 60);
    hedge(K, 30, 35, 23); hedge(K, 46, 51, 23);                                                 // the parterre's raised beds
    K.up(73, 22, 21).plat(94, 99, 2, LAND).down(100, 2, 21);                                   // the orangery stair: two flights up the terrace wall to its head
    wade(r, K, 124, 128, 23);                                                                   // the canal
    K.up(130, 22, 3, 22).solid(133, 20, 143, 22).down(144, 20, 3, 22);                          // the topiary walk's raised bed
    night(K, 'par_sil_topiary_skyline', 'par_garden_wall');
    K.wall('dr_vermiculated', 0, 0, 5, 24).wall('dr_vermiculated', 154, 0, 159, 24).wall('dr_trompe_arcade', 71, 5, 122, 22, 0.58).band('par_parterre_terrace', 71, 122, 5, { dim: 0.45 })
      .wall('dr_grotto', 93, 15, 100, 22, 0.4).wall('dr_espalier', 133, 17, 143, 19, 0.5).wall('dr_railing_screen', 7, 16, 21, 22, 0.45);   // the terrace wall's blind arcade; the niche; the gate's railings
    K.prop('extras/ex_vermic_pier', 7, 23).prop('extras/ex_vermic_pier', 21, 23).prop('bgobj/drb_cascade_fountain', 62.5, 23, { dim: 0.2 }).prop('bgobj/drb_topiary_walk', 138.5, 20, { dim: 0.4 })
      .prop('extras/ex_lamp_column', 24, 23).prop('extras/ex_lamp_column', 70, 23).prop('extras/ex_lamp_column', 123, 23).prop('extras/ex_lamp_column', 149, 23)
      .prop('large/lg_sundial', 40.5, 23).prop('sf_parterre_edge', 33, 21).prop('sf_parterre_edge', 48.5, 21, { flip: true }).prop('sf_pompom_pot', 38, 23).prop('sf_pompom_pot', 43.5, 23)
      .prop('sf_cone_vase', 55, 23).prop('sf_tufa_fountain', 96.5, 23).prop('large/lg_garden_urn', 87, 23).prop('large/lg_garden_urn', 106, 23)
      .prop('large/lg_topiary_hound', 135, 20).prop('large/lg_topiary_hound', 141.5, 20, { flip: true }).prop('sf_spiral_caisse', 120.5, 23).prop('large/lg_peacock_topiary', 151, 23)
      .prop('large/lg_gardener_barrow', 112, 23).prop('sf_iron_settee', 18, 23).prop('extras/ex_clipping_scatter', 40, 23).prop('extras/ex_leaf_litter', 80, 23).prop('sx_camellia_fall', 66, 23).prop('sx_pot_stack', 117, 23);
    K.ent('sign', 9, 23, { text: 'DUKES\' ROW. THE GARDENS OF THE GREAT HOUSES. THE QUIET WATCH KEEPS THE GATE, AND THE DUKES KEEP THE REST.' })
      .ent('sign', 56.5, 23, { text: 'THE GROTTO IS UNDER THE CASCADE.' }).ent('sign', 76, 23, { text: 'THE ORANGERY, UP THE TERRACE STAIR.' }).ent('sign', 152.5, 23, { text: 'THE LIME WALK.' })
      .ent('chest', 137, 20, { item: 'gold', id: r.id });   // on the topiary bed among the hounds: the gardeners' wages
    K.foe('bravo', 41, 23).foe('watchman', 140, 20);
    r.calm = [[1, 14, 32, 23]];   // the gate's screen, the first of the district: he comes in to quiet gravel
  },
  // Dukes' Row: the street of the dukes' houses along the top of the hill, climbing from the parade's back gate to the
  // Redoubt. The west house and its area sunk before it, the steps down to its servants' door; the coach stop; the
  // steps up to the upper Row and its promenade; the Ormolu house, its deep area and the stair from its door down into
  // its stair hall; the Redoubt's foot at the east end, under the city wall.
  dukesrow_6(r, K) {
    yard(r, K, 'dr_carriage_kerb', 'dr_bossage', STONE); K.air(1, 0, 158, 22); trap(r, 24); trap(r, 110);
    K.solid(1, 20, 158, 22).solid(61, 17, 158, 19).up(58, 19, 3, 19);                           // the lower Row, the steps, the upper Row
    K.solid(68, 14, 94, 16).up(65, 16, 3, 16).down(95, 14, 3, 16);                              // the raised promenade before the houses
    K.air(20, 20, 33, 22).down(20, 20, 3, 22).up(31, 22, 3, 22);                                // the west house's area, steps down into it and up out of it
    K.air(104, 17, 121, 22).down(104, 17, 6, 22).up(116, 22, 6, 22);                            // the Ormolu house's sunk court, the same
    night(K, 'par_sil_chimneys', 'par_mansion_row');
    K.wall('dr_bossage', 0, 0, 5, 24).wall('dr_bossage', 148, 0, 159, 24);
    K.prop('bgobj/drb_bay_window', 27, 23, { dim: 0.34 }).prop('bgobj/drb_ormolu_mansion', 112.5, 23, { dim: 0.5 })
      .prop('sf_rail_lamp', 37, 20).prop('sf_rail_lamp', 125, 17, { flip: true })
      .prop('large/lg_coach_lamps', 41, 20).prop('sf_mounting_block', 46, 20).prop('large/lg_sedan_chair', 52, 20).prop('sf_boot_scraper', 39, 20).prop('sf_wheel_guard', 56, 20)
      .prop('extras/ex_lamp_column', 63, 17).prop('large/lg_garden_urn', 72, 14).prop('sf_cone_vase', 78, 14).prop('large/lg_garden_urn', 88, 14).prop('extras/ex_lamp_column', 99, 17)
      .prop('large/lg_coach_lamps', 131, 17).prop('sf_wheel_guard', 127, 17).prop('sw_livery_banner', 151.5, 15).prop('sw_livery_banner', 156, 15).prop('sw_lantern_arm', 149.5, 17)
      .prop('sx_spent_link', 49, 20).prop('sx_smashed_lamp', 137, 17).prop('sx_gravel_kerb', 12, 20).prop('extras/ex_leaf_litter', 90, 17).prop('extras/ex_damp_tide', 27, 23).prop('extras/ex_damp_tide', 115, 23);
    K.ent('sign', 9, 20, { text: 'DUKES\' ROW.' }).ent('sign', 17, 20, { text: 'THE WEST HOUSE. ITS AREA STEPS GO DOWN TO THE SERVANTS\' STAIR.' })
      .ent('chest', 30, 23, { item: 'gold', id: r.id })   // at the foot of the west house's area
      .ent('sign', 101, 17, { text: 'THE ORMOLU HOUSE. THE STAIR FROM ITS AREA GOES DOWN INTO ITS STAIR HALL.' }).ent('sign', 142, 17, { text: 'THE DUKES\' REDOUBT.' });
    K.foe('watchman', 47, 20).foe('bravo', 82, 14).foe('watchman', 102, 17);
    K.sentry('redshield', 133, 17).sentry('redshield', 135, 17).sentry('redshield', 145, 17);   // the duke's guard before the Redoubt: two locked shields and one held back (stood, so the street's fill is the houses' own men)
  },
  // The foot of the Dukes' Redoubt: a gate hall in the city wall, its door from the upper Row on a landing. The long
  // flight up to the gilded gate onto the Castle Approach; the Redoubt's wayring east. A shield-bearer of the duke's guard keeps the stair.
  dukesrow_3(r, K) {
    B(K, 'dr_terrace_flags', 'dr_ceil_porch', 'dr_vermiculated'); K.air(1, 2, 38, 22);
    K.solid(1, 17, 5, 22).down(6, 17, 6, 22);                                                   // the landing at the Row's door, and its steps
    run(r, 26, 23, 1, [6, 4], [15]);                                                            // a short flight to a landing by the east door, and the long one back up the wall into the gilded gate's hatch
    K.wall('dr_vermiculated', 0, 0, 39, 24, 0.66);
    K.prop('extras/ex_vermic_pier', 14, 23).prop('sw_livery_banner', 3, 10).prop('sw_hatchment', 9, 7)
      .prop('sw_lantern_arm', 12, 14).prop('sf_porter_chair', 22, 23);
    K.ent('sign', 13, 23, { text: 'THE DUKES\' REDOUBT. ITS GILDED GATE, UP THE STAIR, OPENS ONTO THE CASTLE APPROACH.' });
    K.foe('redshield', 28, 23);
  },
  // The mews lane: past the parade's back gate, the lane behind the houses up to the Row.
  dukesrow_5(r, K) {
    yard(r, K, 'dr_pebble_mosaic', 'dr_bossage', STONE); K.air(1, 0, 38, 22);
    K.up(19, 22, 3, 22).solid(22, 20, 38, 22);                                                  // up to the Row
    night(K, 'par_sil_chimneys', 'par_garden_wall');
    K.wall('dr_bossage', 0, 0, 3, 24).wall('dr_bossage', 36, 0, 39, 24);
    K.prop('bgobj/drb_coach_house', 12.5, 23, { dim: 0.4 })                                    // the coach house the lane serves, the Duke's coach in its arch
      .prop('sf_coach_wheel', 5, 23).prop('sx_pot_stack', 16.5, 23).prop('sf_sedan_poles', 31, 20).prop('sf_mounting_block', 26, 20).prop('sf_wheel_guard', 23, 20).prop('extras/ex_lamp_column', 35, 20).prop('extras/ex_leaf_litter', 13, 23);
    K.ent('sign', 33.5, 20, { text: 'THE MEWS LANE, BEHIND THE GREAT HOUSES. THE PARADE\'S BACK GATE IS WEST, DUKES\' ROW EAST.' });
  },
  // The servants' stair of the west house: three storeys, a floor at each storey's doors and the flights between them
  // turning back at landings. From the terraces' door and the font at its foot, up to the chair hall's deck, on up to the
  // jib door into the Ormolu house's stair hall, past the gallery wing's deck to the area steps of the Row: the servants'
  // way is the short way between the gardens and the street. The decks are built solid but for the well the flights
  // rise through; the household keeps them, and a blinker waits alone on the first landing.
  dukesrow_7(r, K) {
    B(K, 'dr_marquetry', 'dr_ceil_coffers', 'dr_bossage'); K.air(1, 2, 38, 72); K.air(24, 0, 29, 1); r.noGarrison = true;
    K.solid(1, 48, 30, 49).solid(31, 49, 31, 49).solid(32, 23, 38, 24).solid(1, 16, 23, 17);   // the decks: the chair hall's, the jib door's, the gallery wing's
    run(r, 33, 73, -1, [8, 6], [11, 2], [6]);      // up from the terraces' door to the chair hall's deck
    run(r, 28, 48, -1, [11, 6], [14]);             // on up to the jib door's deck
    run(r, 31, 23, -1, [7, 1], [7, 6], [7]);       // past the gallery wing's deck to the hatch under the area steps
    K.plat(24, 24, 2, LAND);
    K.wall('dr_bossage', 0, 0, 39, 74, 0.66).wall('dr_vermiculated', 0, 50, 39, 74, 0.6, 1);   // the basement storey in rustication, smooth bossage over it
    K.prop('sw_bell_board', 7, 42).prop('sw_cartel_clock', 35, 16).prop('sw_hatchment', 6, 30).prop('sw_lantern_arm', 4, 63).prop('sw_lantern_arm', 36, 44, { flip: true }).prop('sw_lantern_arm', 10, 11)
      .prop('large/lg_gardener_barrow', 12, 73).prop('sf_tripod_ladder', 8, 73).prop('sx_pot_stack', 15, 73).prop('sf_porter_chair', 18, 73).prop('extras/ex_peel_stucco', 10, 58).prop('extras/ex_peel_stucco', 30, 34).prop('extras/ex_balcony_stain', 6, 21).prop('extras/ex_damp_tide', 26, 73).prop('sx_pot_stack', 7, 48).prop('sf_tabouret', 6, 16).prop('extras/ex_boiserie_dado', 14, 48).prop('extras/ex_boiserie_dado', 13, 16).prop('extras/ex_candle_sconce', 17, 44).prop('extras/ex_candle_sconce', 18, 12);
    K.ent('sign', 6, 73, { text: 'THE SERVANTS\' STAIR. THE FAMILY IS NOT TO BE MET ON IT.' });
    K.foe('blinker', 21, 65)                                                         // alone on the first landing
      .foe('bravo', 11, 48).foe('redsword', 13, 48).foe('watchman', 21, 48)          // the chair hall's deck: two at its door's end, a watchman alone toward the well
      .foe('bravo', 12, 37)                                                          // alone on the landing over it
      .foe('bravo', 11, 16).foe('redsword', 14, 16).foe('watchman', 20, 16)                                  // the gallery wing's deck: a bravo at its door's end, a watchman back toward the well
      .foe('bravo', 37, 9);                                                          // the last landing
  },
  // The gallery wing: the duke's ancestors along the piano nobile, cut out of their frames. The servants' stair comes in
  // on the musicians' gallery at its east end, hung from the vault on iron rods, and a short flight goes down from it to
  // the floor, where the duellist duke waits in plain sight; the back stair down to the chair hall under a flap at the
  // far end, and beyond it a wall of panelling that is not one.
  dukesrow_8(r, K) {
    B(K, 'dr_marquetry', 'dr_ceil_coffers', 'dr_bossage'); K.air(1, 2, 78, 22).solid(1, 2, 78, 4); trap(r, 20);
    K.plat(66, 78, 16, 'drp_balcony').up(59, 22, 7);                                           // the musicians' gallery, and its flight down
    K.pole(68, 5, 16, ROD).pole(76.5, 5, 16, ROD);                                              // its hanger rods
    K.wall('dr_boiserie', 0, 0, 79, 24, 0.62).band('par_boiserie_salon', 1, 78, 23, { dim: 0.45 });
    for (const x of [12, 34, 52]) K.prop('sw_bust_console', x, 15);
    K.hang('sc_chandelier', 26, 5).hang('sc_chandelier', 46, 5).hang('sc_velvet_swag', 6, 5)
      .prop('sf_cut_frame', 30, 23).prop('sf_cut_frame', 56, 23, { flip: true }).prop('sf_fauteuil', 12, 23).prop('sf_tabouret', 14.5, 23).prop('sw_hatchment', 40, 16)
      .prop('sf_daybed', 40, 23).prop('sf_pole_screen', 46, 23).prop('sf_longcase', 72, 23).prop('sf_folding_screen', 76, 23).prop('sf_commode', 66, 23).prop('sf_ormolu_jar', 66, 21)
      .prop('sw_girandole', 25.5, 19).prop('sw_girandole', 62, 13).prop('extras/ex_boiserie_dado', 7.5, 23).prop('extras/ex_crack_cartouche', 58, 9);
    K.ent('chest', 17, 23, { item: 'arms', id: r.id });   // at the gallery's far end, past the duellist
    K.ent('sign', 36, 23, { text: 'THE GALLERY OF THE ORMOLU DUKES. SOMEONE HAS CUT THEM OUT OF THEIR FRAMES.' });
    K.foe('duellistduke', 55, 23);   // in plain sight from the east door, before the gallery's flight
  },
  // The chair hall: under the gallery wing, a low vault on piers where the house keeps its sedan chairs and the chairmen
  // wait with their links. The back stair climbs a well at its west end to the flap in the gallery's floor. The black
  // knight, the duke's champion, keeps it alone.
  dukesrow_9(r, K) {
    B(K, 'dr_marquetry', 'dr_ceil_coffers', 'dr_bossage'); K.air(1, 2, 78, 22).solid(1, 2, 5, 13).solid(34, 2, 78, 13);   // the low vault, open over the back stair
    K.solid(56, 21, 70, 22).up(54, 22, 2, 22).down(71, 21, 2, 22);                              // the chairmen's dais
    K.down(22, 16, 7, 22).plat(16, 21, 16, LAND); landing(r)(16, 21, 16);                       // the back stair: its first flight built up solid from the floor
    run(r, 22, 16, 1, [7, 5], [7]); K.plat(20, 21, 2, LAND);                                     // two more turning in the well, to the flap under the gallery
    K.wall('dr_bossage', 0, 0, 79, 24, 0.62);
    for (const x of [40, 52, 74]) K.wall('dr_vermiculated', x, 14, x + 1, 22, 0.3);        // the vault's piers
    K.prop('large/lg_sedan_chair', 45, 23).prop('large/lg_sedan_chair', 65, 21, { flip: true }).prop('sf_sedan_poles', 58, 21).prop('sf_porter_chair', 37, 23).prop('sf_porter_chair', 74.5, 23, { flip: true })
      .prop('sw_link_snuffer', 44, 18).prop('sw_link_snuffer', 68, 17).prop('sx_spent_link', 50, 23).prop('sw_bell_board', 61, 16).prop('sw_lantern_arm', 36, 21)
      .prop('sx_pot_stack', 8, 23).prop('extras/ex_leaf_litter', 14, 23)
      .prop('sw_hatchment', 12, 9).prop('sw_lantern_arm', 30, 8, { flip: true }).prop('extras/ex_peel_stucco', 10, 18).prop('sf_tripod_ladder', 30, 23);   // the back stair's well
    K.hang('sc_hall_lantern', 50.5, 14);
    K.ent('chest', 3, 23, { item: 'gold', id: r.id });   // at the foot of the back stair
    K.foe('blackknight', 62, 21);   // on the dais
  },
  // The stair hall: the state stair of the Ormolu house. From the street door the stair comes down to the half-landing
  // in the middle of the hall, where the great lantern hangs low over the urn, and on down to the garden door; from the
  // west gallery, where the servants' jib door opens in the panelling and the acolytes keep the duke's plate, the west
  // flight comes down to the floor. The first time down it, the duke's guard shut the hall on him.
  dukesrow_a(r, K) {
    B(K, 'dr_marquetry', 'dr_ceil_coffers', 'dr_bossage'); K.air(1, 2, 78, 47);
    K.solid(1, 23, 13, 24).solid(41, 25, 50, 26);                                              // the west gallery; the half-landing
    K.down(14, 23, 25);                                                                         // the west flight
    K.down(51, 25, 23).up(51, 24, 23).plat(74, 75, 2, LAND);                                    // the state stair: from the garden door up to the half-landing, and on up to the street door
    K.wall('dr_damask', 0, 0, 79, 24, 0.62).band('par_boiserie_salon', 1, 78, 23, { dim: 0.5 }).wall('dr_boiserie', 0, 25, 79, 49, 0.62);   // the hall panelled to the floor
    for (const x of [4, 22, 34, 56, 70]) K.prop('extras/ex_boiserie_dado', x, 48);
    for (const x of [41, 49]) K.wall('dr_bossage', x, 27, x + 1, 47, 0.42, 1);   // the piers the half-landing stands on
    K.hang('sc_hall_lantern', 45.5, 27).hang('sc_chandelier', 22, 2).hang('sc_chandelier', 60, 2)
      .prop('large/lg_garden_urn', 45.5, 48)
      .prop('sw_bust_console', 7, 20).prop('sf_longcase', 9, 48).prop('sf_folding_screen', 4, 48).prop('sf_porter_chair', 30, 48).prop('sw_girandole', 26, 44).prop('sw_girandole', 58, 44)
      .prop('sw_livery_banner', 4, 44).prop('sf_console_oranges', 68, 48).prop('sw_cartouche', 45.5, 21).prop('sw_hatchment', 45.5, 40).prop('sw_bust_console', 20, 40).prop('sw_bust_console', 70, 40);
    K.ent('chest', 9, 23, { item: 'gold', id: r.id });   // the duke's plate, on the west gallery
    K.foe('watchman', 60, 48).foe('bravo', 30, 48).foe('bloodacolyte', 11, 23);   // the house's own men; the ambush brings the one shield
    r.scen = { type: 'ambush', title: 'THE HALL IS SHUT', text: 'THE DUKE\'S GUARD HAS SHUT HIS STAIR HALL ON YOU. PUT DOWN ALL WHO COME.', zone: [1, 27, 78, 49],
      waves: [[at('redsword', 26, 48), at('redsword', 60, 48)], [at('redshield', 36, 48, { elite: true }), at('redsword', 64, 48), at('bloodacolyte', 45, 25)], [at('bloodacolyte', 20, 48), at('bravo', 56, 48)]] };
  },
  // The garden front: the terrace before the house's garden door, calm. The duke's own statue; the stair up the house
  // wall to the garden house and its font, rising from the garden door; the gardeners' trap down to the terraces; the
  // dread door into his garden.
  dukesrow_b(r, K) {
    yard(r, K, 'dr_terrace_flags', 'dr_vermiculated'); K.air(1, 0, 38, 22); trap(r, 28);
    K.solid(1, 0, 3, 3).solid(10, 0, 15, 3); run(r, 5, 23, 1, [10, 3], [11]);                 // the garden house's floor over the stair's head; the stair
    night(K, 'par_sil_belvedere', 'par_parterre_terrace');
    K.wall('dr_bossage', 0, 0, 16, 22, 0.6).wall('dr_vermiculated', 37, 0, 39, 24);
    K.prop('bgobj/drb_duke_statue', 23, 23, { dim: 0.45 }).prop('large/lg_garden_urn', 15.5, 23).prop('large/lg_garden_urn', 34.5, 23).prop('extras/ex_balustrade_end', 27, 23)
      .prop('sw_lit_window', 8, 11).prop('extras/ex_lamp_column', 31.5, 23).prop('extras/ex_leaf_litter', 31, 23).prop('sx_camellia_fall', 19, 23);
    K.ent('sign', 26, 23, { text: 'HIS GRACE IS IN HIS GARDEN, AND IS NOT TO BE DISTURBED. THE GARDENERS\' HATCH GOES DOWN TO THE TERRACES.' });
  },
  // The Hanging Terraces: three terraces down the hillside under the Ormolu house, whose garden front stands over them
  // (its ground storey rusticated, its piano nobile lit). From the servants' door on the upper terrace, the loggia stair
  // goes down from a hatch in its pavement, flagged flush with the walk, through the loggia's middle bay to the parterre
  // terrace; the double flight past the sundial goes down from its end: the two make a round. Under the parterre, the
  // low brick walk from the orangery's door; the cordonata turns down from the parterre to the lowest terrace by the lime
  // walk's stair, under the areaway the gardeners drop down beside the garden front's terrace wall. The first time on
  // them, the duke's men come up onto the parterre until the bell.
  dukesrow_c(r, K) {
    yard(r, K, 'dr_raked_gravel', 'dr_vermiculated'); K.air(1, 0, 118, 72); trap(r, 100);
    K.solid(1, 23, 51, 25);                                                                     // the upper terrace, on its loggia
    K.solid(1, 48, 92, 50).solid(1, 51, 92, 62);                                                // the parterre terrace, on the low vault of the walk under it
    K.solid(1, 70, 4, 72).down(5, 70, 3, 72);                                                   // the orangery door's sill and its steps
    K.solid(80, 2, 105, 2).solid(116, 2, 118, 2);                                               // the coping of the garden front's terrace wall, the gardeners' trap in it
    K.air(22, 23, 31, 25).plat(22, 31, 23, LAND);                                               // the hatch in the terrace's pavement, flagged flush with the walk
    run(r, 19, 48, 1, [7, 3], [7, 2], [7]); K.plat(26, 31, 27, LAND); landing(r)(26, 31, 27);    // the loggia stair, up its middle bay to a landing under the hatch
    K.down(52, 23, 13).plat(64, 70, 36, LAND).down(71, 36, 12); landing(r)(64, 70, 36);         // the double flight past the sundial
    run(r, 106, 73, 1, [6, 6], [19]);                                                           // the cordonata, turning back at its landing
    K.plat(41, 47, 16, 'drp_pergola_beam').pole(41.1, 16, 23, STEM).pole(47.4, 16, 23, STEM);   // a pergola on the upper terrace
    night(K, 'par_sil_dovecote_vane', 'par_parterre_terrace');
    K.wall('dr_bossage', 0, 0, 79, 11, 0.5).wall('dr_vermiculated', 0, 12, 79, 22, 0.55)   // the house's garden front: its piano nobile, its rusticated ground storey
      .wall('dr_vermiculated', 80, 3, 105, 22, 0.58).wall('dr_vermiculated', 116, 3, 118, 72, 0.58)   // the garden front's terrace wall, and the areaway the gardeners drop down beside it
      .wall('dr_bossage', 93, 49, 115, 72, 0.62)                                                // the lowest terrace's back wall, behind the cordonata
      .wall('dr_treillage', 1, 26, 51, 47, 0.6).wall('dr_bossage', 1, 63, 92, 72, 0.6);         // the loggia; the walk under the parterre's vault
    for (const x of [17, 34]) K.wall('dr_bossage', x, 26, x + 1, 47, 0.45);                    // the loggia's piers
    K.wall('dr_bossage', 64, 37, 64, 47, 0.4, 1).wall('dr_bossage', 70, 37, 70, 47, 0.4, 1).wall('dr_bossage', 58, 31, 58, 47, 0.4, 1);   // the piers the double flight's landing and its upper flight stand on
    for (const x of [12, 24, 36, 48, 60, 72, 84]) K.wall('dr_vermiculated', x, 63, x + 2, 72, 0.36);   // the walk's piers, a bay apart
    wade(r, K, 29, 31, 73); wade(r, K, 67, 69, 73); hedge(K, 52, 54, 73);                       // the drains' troughs across the walk, and a kerb between them to vault and hold
    K.prop('sw_lantern_arm', 18.5, 68).prop('sw_lantern_arm', 57, 68).prop('sw_dolphin_spout', 30, 69).prop('sw_dolphin_spout', 68, 69)   // a lamp here, the terrace's drain there
      .wall('dr_espalier', 39, 66, 47, 72, 0.5, 1).wall('dr_espalier', 75, 66, 83, 72, 0.5, 1).prop('sf_iron_settee', 43, 73).prop('large/lg_bay_standard', 62, 73).prop('sf_tier_lead', 80, 73);   // two bays bricked for the gardeners' pears
    K.wall('dr_espalier', 94, 66, 104, 72, 0.6, 1).prop('extras/ex_vermic_pier', 93.5, 73).prop('extras/ex_vermic_pier', 105, 73).prop('extras/ex_gilt_string', 96.5, 66).prop('extras/ex_gilt_string', 101.5, 66)
      .prop('extras/ex_faded_quoin', 79, 12).prop('extras/ex_faded_quoin', 79, 22);
    for (const y of [8, 13, 18, 22]) K.prop('extras/ex_faded_quoin', 105, y);   // the terrace wall ends in quoins against the sky   // pears on the lowest terrace's wall; the house ends in its quoins
    for (const x of [8, 20, 32, 44, 56, 68]) K.prop('sw_lit_window', x, 9).prop('extras/ex_corinth_pilaster', x + 6, 12);   // the piano nobile's windows, lit, between its pilasters
    for (let x = 3; x < 80; x += 6) K.prop('extras/ex_gilt_string', x, 12);                     // the string course over the rustication
    for (const x of [14, 62, 74]) K.prop('sw_lit_window', x, 19);                               // and the ground storey's
    K.prop('bgobj/drb_sundial_obelisk', 86, 48, { dim: 0.45 }).prop('sw_lantern_arm', 100, 17)
      .prop('large/lg_garden_urn', 6, 23).prop('sf_yew_finial', 10, 23).prop('large/lg_peacock_topiary', 45, 23).prop('extras/ex_balustrade_end', 50, 23)
      .prop('large/lg_exedra_bench', 31, 48).prop('large/lg_bay_standard', 10, 48).prop('large/lg_bay_standard', 43, 48).prop('sf_iron_settee', 57, 48).prop('sf_cone_vase', 77, 48).prop('large/lg_sundial', 90, 48)
      .prop('sf_toppled_urn', 86, 73).prop('sx_pot_stack', 9, 73).prop('sf_garden_engine', 21, 73).prop('sx_pot_stack', 110, 73).prop('large/lg_garden_urn', 113, 73).prop('extras/ex_damp_tide', 54, 73)
      .hang('sc_hang_basket', 9, 26).hang('sc_hang_basket', 43, 26).prop('extras/ex_lamp_column', 3, 48).prop('extras/ex_lamp_column', 91.5, 73).prop('extras/ex_leaf_litter', 70, 48).prop('extras/ex_clipping_scatter', 104, 73);
    K.ent('sign', 90, 73, { text: 'THE HANGING TERRACES. THE HOUSE IS AT THE TOP.' }).ent('chest', 5, 48, { item: 'gold', id: r.id })   // at the loggia's west end
      .ent('vessel', 44, 16, { what: 'life', id: r.id, far: true });   // on the pergola: over the Raven Step's reach
    K.foe('watchman', 67, 36).foe('bloodacolyte', 40, 23).foe('bravo', 13, 48).foe('redsword', 66, 73);
    r.calm = [[18, 23, 35, 27]];   // the loggia stair's mouth, its cover and the landing under it: nobody stands where he comes up or drops down
    r.scen = { type: 'vigil', title: 'HOLD THE TERRACES', text: 'THE DUKE\'S MEN ARE COMING UP ONTO THE PARTERRE. STAY ALIVE UNTIL THE BELL.', time: 1500, zone: [40, 41, 90, 48], pool: ['watchman', 'bravo', 'redsword'], points: [P(30, 48), P(60, 48), P(86, 48), P(67, 36)], max: 3, every: 90 };
  },
  // The orangery: on the terrace over the lower garden, the trees in from the frost behind its tall sashes. The walk
  // climbs over the great staging, two tiers of pots, where a blind augur reads the stars alone at the top; past the low
  // bench of the young trees, the floor over the flues, and the garden stair comes up through the trap in the sunk
  // stoke-hole. The stove house and its font are off the west end; the low walk under the terraces goes on from the east.
  dukesrow_d(r, K) {
    B(K, 'dr_orangery_tiles', 'dr_ceil_trellis', 'dr_bossage'); K.air(1, 2, 118, 22); trap(r, 94);
    K.solid(30, 19, 49, 22).up(26, 22, 4, 22).down(50, 19, 4, 22);                              // the great staging, a flight up each end
    K.solid(35, 15, 42, 18).up(31, 18, 4, 18);                                                  // and its upper tier, where the augur sits
    K.plat(58, 68, 20, 'drp_orangery_cornice');                                                 // the low bench of the young trees
    K.up(74, 22, 3, 22).solid(77, 20, 91, 22).up(101, 22, 3, 22).solid(104, 20, 118, 22);        // the floor over the flues; the sunk stoke-hole and its steps
    K.wall('dr_trompe_arcade', 0, 0, 119, 24, 0.62);
    for (let k = 0; k < 120; k += 32) for (const [a, b] of [[1, 11], [17, 27]]) if (k + a < 119) K.band('par_orangery', k + a, Math.min(118, k + b), 23, { dim: 0.45, dx: (k + a) * 16 });   // its tall glazed bays, the doors between them left blind
    K.wall('dr_trompe_arcade', 0, 0, 119, 12, 0.62, 1);                                        // and the wall over them
    K.prop('large/lg_bay_standard', 12, 23).prop('sf_tier_lead', 18, 23).prop('sf_pompom_pot', 31, 19).prop('sf_spiral_caisse', 46.5, 19).prop('sf_plant_theatre', 39, 15)
      .prop('sf_pompom_pot', 60, 20).prop('sx_pot_stack', 64, 20).prop('sf_cone_vase', 67, 20).prop('sf_bird_cage', 55, 23).prop('large/lg_bay_standard', 71, 23)
      .prop('sf_garden_engine', 82, 20).prop('sx_pot_stack', 79, 20).prop('sf_console_oranges', 88, 20).prop('large/lg_gardener_barrow', 112, 20, { flip: true })
      .prop('extras/ex_damp_tide', 72.5, 23).hang('sc_hang_basket', 22, 2).hang('sc_hang_basket', 63, 2).hang('sc_pagoda_cage', 110, 2).prop('extras/ex_leaf_litter', 66, 23);
    K.ent('sign', 6, 23, { text: 'THE ORANGERY. ITS STOVE HOUSE IS WEST, AND A FONT IS KEPT IN IT.' }).ent('vessel', 36.5, 15, { what: 'mana', id: r.id })
      .ent('sign', 99, 23, { text: 'THE TERRACES ARE EAST, BY THE LOW WALK. THE STOVE HOUSE AND ITS FONT ARE WEST.' });
    K.sentry('blindaugur', 39, 15); K.foe('redsword', 55, 23).foe('watchman', 85, 20);
  },
  // The lime walk: under the pleached limes on their stilts, east from the lower garden. A garden stair up onto the
  // clipped hedge, and the hedge-top walk on to the stair up to the lowest terrace; at the walk's end the ice house's
  // turf mound, a flight up onto it and the passage under it to the ice well's door.
  dukesrow_e(r, K) {
    yard(r, K, 'dr_mown_turf', 'dr_vermiculated'); K.air(1, 0, 118, 22);
    K.up(20, 22, 8).plat(28, 43, 15, 'drp_pleached_box').plat(48, 54, 15, 'drp_pleached_box');   // (a gap cut in it over the street: one hop, and the stair to come back by)                                      // the garden stair up onto the hedge on stilts
    for (const x of [28, 36, 43, 48, 54]) K.pole(x + 0.2, 15.6, 23, STEM);
    K.solid(50, 0, 59, 3).solid(66, 0, 76, 3); ladder(K, 60, 15);                               // the lowest terrace's edge over the stair's head
    K.up(80, 22, 8).solid(88, 15, 111, 18).solid(112, 15, 118, 17);                            // the ice house's mound, its flight, the passage under it to the door
    night(K, 'par_sil_lime_rows', 'par_lime_allee');
    K.wall('dr_vermiculated', 0, 0, 5, 24).wall('dr_vermiculated', 50, 4, 76, 14, 0.62).wall('dr_vermiculated', 55, 15, 76, 22, 0.62).wall('dr_espalier', 88, 19, 118, 22, 0.66).wall('dr_vermiculated', 114, 0, 119, 14);
    K.prop('bgobj/drb_lime_allee', 40, 23, { dim: 0.4 }).prop('extras/ex_vermic_pier', 76.5, 23).prop('large/lg_exedra_bench', 70.5, 23).prop('sf_iron_settee', 98, 15)
      .prop('large/lg_garden_urn', 10, 23).prop('large/lg_garden_urn', 108.5, 15).prop('extras/ex_lamp_column', 16, 23).prop('extras/ex_lamp_column', 79.5, 23).prop('sf_parterre_edge', 40, 23).prop('sf_stone_pineapple', 103, 15)
      .prop('extras/ex_leaf_litter', 30, 23).prop('extras/ex_leaf_litter', 92, 23).prop('extras/ex_leaf_litter', 51, 15).prop('sx_camellia_fall', 74, 23).prop('extras/ex_damp_tide', 104, 23);
    K.ent('sign', 8, 23, { text: 'THE LIME WALK. THE TERRACES ARE UP THE STAIR ON THE HEDGE. THE ICE HOUSE IS AT THE END.' });
    K.ent('chest', 113, 15, { item: 'arms', id: r.id });   // on the ice house's mound: what the gardeners keep from the house
    K.foe('redsword', 38, 23).foe('bravo', 70, 23);
    K.foe('greatbow', 54, 23);   // a Greatbow Knight of the Oathbound covers the street from its middle
  },
  // The grotto: under the lower garden's cascade. Tufa and shells, the gilt masks spouting into the long trough; the
  // stair up to the cascade's grate; the pump house and its wayring at the west end, the cistern's grate east. The
  // blood acolytes keep their lamps burning here; put them out the first time down.
  dukesrow_f(r, K) {
    B(K, 'dr_terrace_flags', 'dr_ceil_porch', 'dr_grotto'); K.air(1, 2, 78, 22).solid(1, 2, 78, 5).air(56, 2, 69, 5); ladder(K, 60, 23);
    wade(r, K, 20, 24, 23); wade(r, K, 36, 40, 23);                                             // the trough, broken by the rock
    K.wall('dr_grotto', 0, 0, 79, 24, 0.62).band('par_grotto', 1, 78, 23, { dim: 0.42 }).wall('dr_grotto', 0, 0, 79, 14, 0.62, 1)
      .wall('dr_bossage', 18, 15, 25, 22, 0.5, 1).wall('dr_bossage', 34, 15, 41, 22, 0.5, 1).wall('dr_vermiculated', 58, 15, 65, 22, 0.5, 1);   // plain bays break the run of mask niches: the dolphins' over the trough, one behind the stair's foot
    K.prop('sf_tufa_fountain', 10, 23).prop('sf_tufa_fountain', 46, 23, { flip: true }).prop('sw_dolphin_spout', 22, 20).prop('sw_dolphin_spout', 38, 20, { flip: true }).prop('sw_lantern_arm', 4, 20).prop('sw_lantern_arm', 76, 20, { flip: true })
      .prop('extras/ex_damp_tide', 66, 23).prop('sf_toppled_urn', 72, 23);
    K.candles(23, 14, 30, 50, 73);
    K.ent('sign', 5, 23, { text: 'THE PUMP HOUSE. A WAYRING IS KEPT IN IT.' });
    K.foe('bloodacolyte', 32, 23).foe('bloodacolyte', 68, 23).foe('bloodacolyte', 70, 23);   // one at the trough; a pair by the stair's foot
    r.scen = { type: 'snuff', title: 'THE BLOOD LAMPS', text: 'THE ACOLYTES BURN THEIR LAMPS IN THE DUKE\'S GROTTO. PUT OUT EVERY ONE.', pool: ['bloodacolyte'], points: [P(12, 23), P(44, 23), P(74, 23)], max: 3, every: 110 };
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
    K.prop('sf_commode', 21, 23).prop('sf_ormolu_jar', 20, 21).prop('sw_cartel_clock', 8, 15).prop('sw_girandole', 16.5, 19).prop('sf_pole_screen', 36, 23).hang('sc_crystal_lustre', 12, 2);
  },
};

const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h - 1 && x <= h + 9)) K.solid(x, 2, x, y); };
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
const plain = (r, K) => { for (const l of r.links) if (l.dir === 'N' && !l.drop) { const x0 = l.i * 40 + l.hx; for (let y = 2; y <= K.H - 4; y++) for (let x = x0 - 3; x <= x0 + 8; x++) if (r.g[y * r.w + x] === T.PLAT) r.set(x, y, T.AIR); ladder(K, x0, K.H - 2); } };
// the closets: a font or a wayring kept in a stove house, a pump house, a servants' hall; the secrets behind the castle's relics
const SIDE = {
  dukesrow_j: ['dr_treillage', 'par_orangery', 'sf_bird_cage'], dukesrow_l: ['dr_vermiculated', 'par_garden_wall', 'sf_cone_vase'],
  dukesrow_k: ['dr_bossage', 'par_garden_wall', 'sf_garden_engine'], dukesrow_m: ['dr_bossage', 'par_stair_hall', 'sf_porter_chair'], dukesrow_n: ['dr_treillage', 'par_gazebo_terrace', 'sf_cone_vase'],
  // the secrets: a panelled closet behind the gallery wing; the cistern under the grotto; the ice well under its mound
  fake: ['dr_boiserie', null, 'sw_bust_console', 19, 'dr_bossage'], grate: ['dr_grotto', null, 'sf_toppled_urn', 23, 'dr_bossage'], dark: ['dr_vermiculated', null, 'sx_pot_stack', 23, 'dr_bossage'],
};
// the vestibules' gate piers stand clear of the hatches let into their vaults and of the middle of each screen, where the
// district's plate sets its shrine or its bays (src/landmarks.js)
const piers = (r, K) => { const hx = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx + 2.5); return [8, 31, K.W - 31, K.W - 8].filter((x, i, a) => a.indexOf(x) === i && hx.every((h) => Math.abs(h - x) > 8)); };
const DRESS = {
  save: (K, r) => { lowVault(r, K, 9); const [k, strip, thing] = SIDE[r.id]; back(B(K, 'dr_terrace_flags', 'dr_ceil_porch', 'dr_bossage'), k, strip, 0.6).prop('sf_iron_settee', r.links.some((l) => l.dir === 'S' && l.hx < 12) ? 15 : 8, 23).prop(thing, 33, 23).prop('sw_lantern_arm', 4, 19); },
  warp: (K, r) => { lowVault(r, K, 8); const [k, strip, thing] = SIDE[r.id]; back(B(K, 'dr_terrace_flags', 'dr_ceil_porch', 'dr_bossage'), k, strip, 0.6).prop('sw_lantern_arm', 13, 18).prop(thing, 27, 23); },
  secret: (K, r) => {
    lowVault(r, K, 11); steps(r, K); const [k, strip, thing, y, fill] = SIDE[r.gate];
    (strip ? back(B(K, 'dr_terrace_flags', 'dr_ceil_porch', fill), k, strip, 0.6) : B(K, 'dr_terrace_flags', 'dr_ceil_porch', fill).wall(k, 0, 0, K.W - 1, K.H - 1, 0.6)).prop(thing, r.side === 'E' ? 8 : 31, y).prop('extras/ex_damp_tide', r.side === 'E' ? 26 : 12, 23);
  },
  vest: (K, r) => {
    lowVault(r, K, r.links.some((l) => l.f < 20) ? 5 : 9); steps(r, K); plain(r, K); back(B(K, 'dr_terrace_flags', 'dr_ceil_porch', 'dr_vermiculated'), 'dr_vermiculated', 'par_garden_wall', undefined, K.W, K.H);
    const clear = (u) => [...Array(r.cw).keys()].every((i) => Math.abs(u - i * 40 - 20) > 11);
    for (const x of piers(r, K)) { K.prop('extras/ex_vermic_pier', x, K.H - 2); const u = [x + 3, x - 3].find(clear); if (u) K.prop('sw_lantern_arm', u, K.H - 4, { flip: u < x }); }
  },
  // the duke's garden is his module's own; only his house behind it is the Row's honey stucco, not a grey mansard
  boss: (K, r) => {
    const house = (r.feats || []).find((f) => f.k === 'mansion');
    if (house) {
      r.feats = r.feats.filter((f) => f !== house); K.prop('bgobj/drb_ormolu_mansion', house.x / TILE, house.y / TILE, { dim: 0.42 });
      for (const f of r.feats) if (!f.layer && Math.abs(f.x - house.x) < 12 * TILE + ((f.tw || 4) * TILE) / 2) f.layer = 'over';   // the fountain and what stands before the house, still behind him
    }
    r.noPlate = true; night(K, 'par_sil_yews', 'par_sil_topiary_skyline'); return K.skin('dr_yew_niche', 'dr_mown_turf', undefined, 2, 0.26).tone(0.7, HONEY, true).platKind('drp_balustrade');
  },
};

export function buildDukesrow(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  inside(r);   // the duke's garden is his own; the plan's closets are only dressed
  if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}
