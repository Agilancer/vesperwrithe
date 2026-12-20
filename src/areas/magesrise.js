// The Mages' Rise of Phobos, laid out whole by hand (its plan too: `layMagesrise`). The mages' hill of the city, a
// vertical district of warded towers and the crystal rock under them. In from the Bone Yards' Charnel Gate onto the
// Ward Court (the hub) at the foot of the Ward Tower; over the court the college's loggia and its Hall of Glyphs; under
// it the Crag, the crystal cavern three storeys deep, down to the Under-Gate where the Rise Watch keeps the warded gate
// onto the Castle Approach; from there the Great Stair climbs the hill's flank to the Wardwrights' Yard, the Bell Tower,
// and the High Bridge (blown in the ward-war: its middle is crossed on ward-stones the wards still hold in the air)
// back to the Ward Tower's head, the Avenue of Wards and the crown, where the Wardwright keeps his circle. His
// strongroom opens on the far wayring, a drop into the belfry; his key lifts the ward-grille half way up the Ward Tower.
// Ablaq, ward-stone, crystal, the Duke's padlocked chains, royal-blue guard, cold blue lamps (no warm flame anywhere).
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/MAGESRISE_ART.md, docs/MAGESRISE_CATALOG.md.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit } from '../areakit.js';
import { accents } from '../accents.js';

const STONE = ['#8f98b5', '#6a7095', '#4c4f76', '#353558', '#17152a'];   // the stairs' own stone (ENV.stone)
const RAIL = ['#090a14', '#3a4560', '#5d6c88', '#3a4560', '#141828', '#090a14'], CHAIN = ['#232a40', '#93a3b8', '#232a40'];   // iron (ENV.iron)
const RUNG = 'mrp_ablaq_string', BOARD = 'mrp_wardstone_lintel', LAND = 'mrp_stair_landing', FOG = '#0b0a16';
const COLD = '#74a8e8', VIOLET = '#ae46a8';   // a ward-lamp's light (ENV.glass), a crystal's (ENV.glassV): src/accents.js
// indoors: ablaq, plinth flags, the loggia's ribs; out under the sky: the same masonry, the night behind
const B = (K, floor = 'mr_plinth_flags', ceil = 'mr_ceil_ribs', fill = 'mr_ablaq') => K.skin(fill, floor, ceil, 2, 0.26).fog(FOG).tone(0.7, STONE, true);
const sky = (r, K, floor = 'mr_plinth_flags', fill = 'mr_ablaq', ceil = 'mr_ceil_star') => { K.skin(fill, floor, ceil, 2, 0.26).tone(0.7, STONE, true); r.outdoor = true; return K; };
const night = (K, far = 'par_sil_towers', near = 'par_sil_colleges', o = {}) => K.par(far, 0.16, o.fy ?? 56, { ground: FOG }).par(near, 0.45, o.ny ?? 20, { dim: 0.42, ground: FOG });
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = BOARD, y = r.h - 2) => { r.pl[x0 + ',' + y] = kind; };
const hung = (K, x0, x1, y, kind, top = 2) => K.pole(x0 + 0.1, top, y, CHAIN).pole(x1 + 0.4, top, y, CHAIN).plat(x0, x1, y, kind);
const lip = (K, hx) => K.plat(hx, hx + 1, 2, RUNG);
function ladder(K, hx, from, top = 2) { K.pole(hx + 0.75, top, from, RAIL).pole(hx + 3.4, top, from, RAIL); for (let y = from - 3; y >= top + 3; y -= 3) K.plat(hx + 1, hx + 3, y, RUNG); if (top === 2) lip(K, hx + 1); }
const back = (K, k, strip, dim, W = 40, H = 25, foot = H - 2) => K.wall(k, 0, 0, W - 1, H - 1, dim).band(strip, 1, W - 2, foot, { dim: 0.5 }).wall(k, 0, 0, W - 1, foot - 8, dim, 1);
// a post under a landing, down to what it stands on
const post = (K, x, y0, y1) => K.pole(x + 0.2, y0 + 1, y1, RAIL);
// The Rise burns cold: its lamps and braziers carry no flame (docs/MAGESRISE_ART.md), so each is given a patch of cold
// light of its own (src/accents.js 'flare'), and the crystals a violet one. x in tiles, y the row it stands on or hangs from.
const LIGHT = { sw_ward_lamp: [4, -34, 30], 'extras/ex_ward_lamp_bracket': [0, -36, 28], 'extras/ex_wall_brazier': [3, -34, 34], 'large/lg_summoning_brazier': [0, -66, 44],
  sc_orb_lamp: [0, 50, 30], 'extras/ex_orb_lantern': [0, 34, 24] };
function lamp(r, K, ref, x, y, o = {}) {
  const hang = ref.startsWith('sc_') || ref.includes('orb_lantern'); if (hang) K.hang(ref, x, y, o); else K.prop(ref, x, y, o);
  const [dx, dy, rad] = LIGHT[ref] || [0, -30, 26]; (r.glows = r.glows || []).push(['flare', Math.round(x * TILE + (o.flip ? -dx : dx)), y * TILE + dy, rad, 0, COLD]);
  return K;
}
const glint = (r, x, y, rad = 30) => { (r.glows = r.glows || []).push(['flare', Math.round(x * TILE), Math.round(y * TILE), rad, 0, VIOLET]); };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the Charnel gatehouse off the
// Bone Yards (magesrise_1), the hub (magesrise_2) and the room over the warded gate down to the Castle Approach
// (magesrise_3). Map cells x -13..-3, y -14..-5. Rooms are made in this order, so their names do not move.
export function layMagesrise({ A, room, join }) {
  const tower = room(-8, -12, 1, 4), loggia = room(-11, -10, 3, 1), hall = room(-11, -12, 3, 2), crag = room(-11, -8, 3, 3), under = room(-8, -6, 2, 2);   // 4 5 6 7 8
  const stair = room(-5, -8, 1, 4), yard = room(-7, -9, 3, 1), bell = room(-4, -12, 1, 4), bridge = room(-7, -12, 3, 1), avenue = room(-8, -13, 1, 1);   // 9 a b c d
  const arena = room(-7, -14, 2, 2, 'boss'), relic = room(-5, -13, 1, 1, 'relic', { side: 'W', gives: A.gives });   // e f
  const warp1 = room(-12, -10, 1, 1, 'warp', { side: 'E' }), save1 = room(-12, -8, 1, 1, 'save', { side: 'E' }), warp2 = room(-4, -13, 1, 1, 'warp', { side: 'W' }), save2 = room(-3, -9, 1, 1, 'save', { side: 'W' }), save3 = room(-9, -13, 1, 1, 'save', { side: 'E' });   // g h i j k
  const s1 = room(-3, -12, 1, 1, 'secret', { side: 'W', gate: 'fake', prize: 'mana' }), s2 = room(-9, -5, 1, 1, 'secret', { side: 'E', gate: 'gaol', prize: 'arms' }), s3 = room(-12, -7, 1, 1, 'secret', { side: 'E', gate: 'slide', prize: 'life' });   // l m n
  const vest = { id: 'magesrise_1' }, hub = { id: 'magesrise_2' }, gate = { id: 'magesrise_3' };
  Object.assign(A, { arena, relic, approach: avenue, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the way in: the Ward Court and its tower, the loggia over the court and the Hall of Glyphs over that; the gatehouse's wayring
  J(hub, -9, -9, tower, -8, -9); J(loggia, -9, -10, tower, -8, -10); J(warp1, -12, -10, vest, -12, -9, { hx: 24 }); J(warp1, -12, -10, loggia, -11, -10);
  J(hall, -10, -11, loggia, -10, -10, { hx: 2 }); J(hall, -9, -12, tower, -8, -12, { apartA: true });   // the hall's gallery is the tower head's: dropped from, never climbed to
  // down: the Crag under the court, the Under-Gate, the warded gate, and the Great Stair up the hill's flank to the yard
  J(hub, -11, -9, crag, -11, -8, { hx: 10 }); J(save1, -12, -8, crag, -11, -8); J(s3, -12, -7, crag, -11, -7);
  J(crag, -9, -6, under, -8, -6); J(s2, -9, -5, under, -8, -5); J(under, -7, -5, gate, -6, -5); J(gate, -6, -5, stair, -5, -5);
  J(yard, -5, -9, stair, -5, -8, { hx: 26 }); J(yard, -5, -9, bell, -4, -9); J(save2, -3, -9, bell, -4, -9);
  J(yard, -7, -9, tower, -8, -9, { fa: 17, fb: 17, apartB: true });   // the yard's terrace door opens on a corbel over the tower's foot: a drop, the short way back to the court
  // up: the Bell Tower, the High Bridge back to the Ward Tower's head, the Avenue of Wards, the crown
  J(bridge, -5, -12, bell, -4, -12, { fa: 15, fb: 15 }); J(bridge, -7, -12, tower, -8, -12, { fa: 15, fb: 15 }); J(s1, -3, -12, bell, -4, -12);
  J(avenue, -8, -13, tower, -8, -12, { hx: 24 }); J(save3, -9, -13, avenue, -8, -13); J(avenue, -8, -13, arena, -7, -13); J(arena, -6, -13, relic, -5, -13);
  // the lord's strongroom opens on the far wayring, and the wayring's trap drops into the belfry
  J(relic, -5, -13, warp2, -4, -13); J(warp2, -4, -13, bell, -4, -12, { hx: 26, drop: true });
}

const ROOM = {
  // The Ward Court: the hub, at the foot of the Warded Tower. In from the Charnel gatehouse: the court of the Rise under
  // its towers, the ward-well, the glyph circle on its dais where the first of the Rise Watch stands alone, and the
  // Wardwright's own tower, chained, over the Ward Tower's door at the east end. The Crag's flap by the well.
  magesrise_2(r, K) {
    sky(r, K, 'mr_plinth_flags', 'mr_ablaq'); K.air(1, 0, 118, 22); trap(r, 10);
    K.solid(52, 21, 70, 22).up(50, 22, 2, 22).down(71, 21, 2, 22);          // the glyph circle's dais
    K.solid(97, 20, 108, 22).up(94, 22, 3, 22).down(109, 20, 3, 22);        // the tower's plinth, up three and down three to its door
    K.plat(99, 104, 12, 'mrp_glyph_console');                                // the warder's console high on the plinth's buttress: the Raven Step's
    night(K, 'par_sil_towers', 'par_sil_colleges');
    K.wall('mr_ablaq', 0, 0, 5, 24).wall('mr_runic_drum', 112, 0, 119, 24).band('par_college_front', 6, 47, 23, { dim: 0.5 });
    K.prop('bgobj/mrb_ward_well', 28, 23, { dim: 0.25 }).prop('bgobj/mrb_wardwright_tower', 103, 23, { dim: 0.3 }).prop('large/lg_glyph_circle', 61, 21, { dim: 0.1 })
      .prop('sf_sigil_post', 19, 23).prop('sf_ward_menhir', 46, 23).prop('sf_holed_stone', 76, 23).prop('sf_brass_marker', 80, 23).prop('sf_blue_standard', 91, 23).prop('sf_herb_trough', 36, 23)
      .prop('sx_glyph_tile', 42, 23).prop('sx_torn_colours', 86, 23).prop('extras/ex_cracked_ward_line', 114, 14);
    lamp(r, K, 'large/lg_summoning_brazier', 113, 23); lamp(r, K, 'extras/ex_wall_brazier', 4, 21);
    K.ent('sign', 9, 23, { text: 'THE MAGES\' RISE. THE WARD COURT. THE WARDWRIGHT KEEPS ITS CROWN, AND THE RISE WATCH KEEPS HIS WARDS.' })
      .ent('sign', 17, 23, { text: 'THE CRAG IS UNDER THIS FLAP. THE WAY DOWN TO THE LOWER GATE.' }).ent('sign', 107, 20, { text: 'THE WARD TOWER.' })
      .ent('chest', 101, 12, { item: 'gold', id: r.id, far: true });
    K.foe('risewarden', 61, 21);   // the first of the Rise Watch, alone on the circle
  },
  // Over the warded gate: the Rise Watch's post at the foot of the hill. The gate's flap down to the Castle Approach
  // between the Duke's chained piers (its wards hold below, in the gatehouse, while their warden lives); the Under-Gate
  // west, the Great Stair east.
  magesrise_3(r, K) {
    B(K, 'mr_glyph_threshold', 'mr_ceil_coffers', 'mr_ablaq'); K.air(1, 2, 38, 22).solid(1, 2, 38, 6); trap(r, 17, 'mrp_chain_gate_bar');
    back(K, 'mr_chain_sealed', 'par_ward_gates', 0.62);
    K.prop('sf_chain_pier', 14.5, 23).prop('sf_chain_pier', 25.5, 23, { flip: true }).prop('sf_halberd_rest', 8, 23).prop('sw_sigil_shield', 33, 23).prop('sw_dukes_writ', 30, 23).prop('extras/ex_chain_scuffs', 12, 17);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 6, 23); lamp(r, K, 'extras/ex_ward_lamp_bracket', 34, 23, { flip: true });
    K.ent('sign', 22, 23, { text: 'THE WARDED GATE IS UNDER THIS FLAP. IT GOES DOWN TO THE CASTLE APPROACH. ITS WARDS HOLD WHILE THE WARDWRIGHT LIVES.' });
  },
  // The Ward Tower: four storeys, the local hub of the Rise. From the court's door a dog-leg up to the loggia's floor;
  // there the ward-grille shuts the stair on up (it opens when the Wardwright falls). Over the grille the tower's well
  // climbs in four flights to its head: the Hall of Glyphs' gallery west, the High Bridge east on its corbel gallery,
  // the hatch to the Avenue of Wards over it. The yard's door opens on a corbel high over the foot: only ever dropped from.
  magesrise_4(r, K) {
    B(K, 'mr_plinth_flags', 'mr_ceil_cone', 'mr_ablaq').platKind(LAND); K.air(1, 2, 38, 97);
    // the foot (floor 98): a dog-leg up to the loggia's floor (73), its deck one-way over the stairwell
    K.up(6, 97, 12).plat(18, 21, 86, LAND).down(8, 73, 13); post(K, 19, 86, 98);
    K.solid(1, 73, 7, 74).plat(9, 17, 73, 'mrp_corbel_gallery');
    K.solid(32, 92, 38, 93);                                                  // the corbel under the yard's door
    // the vault over the loggia's landing (the head's floor on it), and the tower's wall down to the ward-grille
    K.solid(1, 23, 20, 24).solid(1, 25, 17, 46).solid(18, 25, 18, 67).solid(18, 73, 38, 74);
    r.bars.push({ kind: 'phobos', look: 'gWard', needs: 'ph_wards', text: 'THE WARD-GRILLE. IT OPENS WHEN THE WARDWRIGHT FALLS.', x0: 18, y0: 68, x1: 18, y1: 72 }); for (let y = 68; y <= 72; y++) r.bm[y * r.w + 18] = 1;
    // the well over the grille: four flights to the head
    K.up(20, 72, 12).plat(32, 37, 61, LAND).down(23, 49, 12).plat(19, 22, 49, LAND).up(22, 48, 12).plat(34, 37, 37, LAND).down(21, 23, 14);
    post(K, 35, 61, 73); post(K, 36, 37, 49);
    // the head (23): a flight up to the corbel gallery and the bridge's door (15); the hatch over it to the Avenue
    K.up(8, 22, 8).plat(16, 38, 15, 'mrp_corbel_gallery'); ladder(K, 24, 15);
    K.wall('mr_runic_drum', 0, 0, 39, 99, 0.62).wall('mr_ablaq', 0, 0, 39, 2, 0.7, 1);
    K.prop('sw_interlace_window', 28, 92).prop('sw_interlace_window', 5, 60).prop('sw_interlace_window', 13, 60).prop('sw_interlace_window', 30, 30).prop('sw_blue_gonfalon', 12, 92).prop('sw_glyph_plaque', 12, 73).prop('sw_staff_hooks', 26, 69)
      .prop('sw_blue_gonfalon', 9, 66)
      .prop('sw_rune_calendar', 6, 20).prop('extras/ex_glyph_corbel', 37, 95.5).prop('extras/ex_glyph_corbel', 33, 95.5).prop('extras/ex_nail_tarnish', 24, 40).prop('extras/ex_violet_seep', 37, 55).prop('sf_scroll_urn', 11, 98).prop('sf_staff_tub', 26, 98)
      .prop('sf_ward_jar', 15, 73).prop('sf_orb_stand', 36, 73).prop('extras/ex_ablaq_column', 18.5, 23, { dy: 0 });
    lamp(r, K, 'sw_ward_lamp', 14, 98); lamp(r, K, 'sw_ward_lamp', 24, 73); lamp(r, K, 'sw_ward_lamp', 36, 49, { flip: true }); lamp(r, K, 'sc_orb_lamp', 30, 3);
    K.ent('chest', 34, 73, { item: 'gold', id: r.id });   // by the grille on its far side: had on the way down from the head
    K.ent('sign', 5, 73, { text: 'THE LOGGIA.' });
    K.foe('risewarden', 35, 37).foe('risewarden', 20, 86);   // guards on the landings, shooting down the flights
  },
  // The Loggia: the college's arcaded walk over the Ward Court, under its ribbed vault; the horseshoe arches open on the
  // night behind. The college stair climbs to the Hall of Glyphs' floor; the gatehouse's wayring west, the Ward Tower
  // east. Blinkers keep the arcade.
  magesrise_5(r, K) {
    B(K, 'mr_loggia_paving', 'mr_ceil_ribs', 'mr_ablaq'); K.air(1, 2, 118, 22).solid(1, 2, 36, 8).solid(60, 2, 118, 8);   // the ribbed vault, open over the college stair
    K.up(41, 22, 11).plat(52, 55, 12, 'mrp_loggia_balcony').down(43, 2, 10).plat(41, 42, 2, RUNG); post(K, 53, 12, 23);   // the college stair to the hall's floor
    K.solid(84, 20, 102, 22).up(81, 22, 3, 22).down(103, 20, 3, 22);            // the dais of the east bay
    K.wall('mr_ablaq', 0, 0, 119, 24, 0.62).band('par_loggia', 1, 118, 23, { dim: 0.45 }).wall('mr_ablaq', 0, 0, 119, 14, 0.62, 1);
    K.prop('large/lg_staff_rack', 22, 23, { dim: 0.08 }).prop('sf_college_bench', 36, 23).prop('sf_college_bench', 74, 23).prop('sf_scroll_urn', 60, 23).prop('sf_staff_tub', 89, 20).prop('sf_grimoire_weight', 96, 20)
      .prop('sw_mantle_peg', 12, 23).prop('sw_wand_case', 30, 20).prop('sw_blue_gonfalon', 47, 20).prop('sw_blue_gonfalon', 96, 20).prop('sx_fallen_orb', 70, 23);
    lamp(r, K, 'sc_orb_lamp', 24, 9); lamp(r, K, 'sc_orb_lamp', 76, 9); lamp(r, K, 'sc_orb_lamp', 110, 9); lamp(r, K, 'extras/ex_ward_lamp_bracket', 5, 23);
    K.ent('sign', 36, 23, { text: 'THE HALL OF GLYPHS IS UP THE COLLEGE STAIR.' }).ent('vessel', 54, 12, { what: 'life', id: r.id });
    K.foe('blinker', 40, 23).foe('emberadept', 93, 20);
  },
  // The Hall of Glyphs: the college's reading hall, two storeys. Bays of ward-niches under horseshoe arches, the reading
  // balcony up its west end, and the gallery across its east end under the great lattice screen: seen from the balcony,
  // reached only from the Ward Tower's head, dropped from. The college shuts its doors on him the first time.
  magesrise_6(r, K) {
    B(K, 'mr_tumbling', 'mr_ceil_coffers', 'mr_voussoir'); K.air(1, 3, 118, 47);
    K.plat(80, 118, 23, 'mrp_interlace_cap');                                       // the gallery under the screen (the tower's head)
    K.down(21, 36, 12).plat(4, 20, 36, 'mrp_reading_balcony'); post(K, 12, 36, 48);  // the reading balcony and its stair
    K.solid(70, 46, 80, 47).up(68, 47, 2, 47).down(81, 46, 2, 47);                  // the lectern's dais by the flap
    K.wall('mr_voussoir', 0, 0, 119, 49, 0.62).band('par_glyph_hall', 1, 118, 48, { dim: 0.45 }).band('par_ablaq_hall', 1, 78, 32, { dim: 0.5 }).band('par_lattice_screen', 79, 118, 23, { dim: 0.42 })
      .wall('mr_voussoir', 0, 0, 78, 17, 0.62, 1);
    K.prop('large/lg_chained_grimoire', 75, 46, { dim: 0.08 }).prop('sf_tracer_desk', 30, 48).prop('sf_college_bench', 44, 48).prop('sf_college_bench', 76, 48).prop('sf_grimoire_weight', 8, 36).prop('sf_scroll_urn', 16, 36)
      .prop('sf_seal_press', 92, 48).prop('sf_orb_stand', 112, 48).prop('sf_ward_jar', 100, 23).prop('sw_wand_case', 6, 46);
    lamp(r, K, 'sc_orb_lamp', 30, 3); lamp(r, K, 'sc_orb_lamp', 60, 3); lamp(r, K, 'sc_orb_lamp', 100, 3); lamp(r, K, 'sw_ward_lamp', 14, 48);
    K.ent('chest', 110, 23, { item: 'arms', id: r.id }).ent('vessel', 6, 36, { what: 'mana', id: r.id });
    K.foe('emberadept', 14, 36).foe('rimemagus', 96, 48).foe('blinker', 40, 48);
    r.scen = { type: 'ambush', title: 'THE COLLEGE IS SHUT', text: 'THE COLLEGE HAS BARRED ITS HALL. PUT DOWN ALL WHO COME.', waves: [[at('blinker', 34, 48), at('blinker', 84, 48)], [at('emberadept', 12, 36), at('rimemagus', 96, 48), at('blinker', 40, 48)], [at('risewarden', 88, 48, { elite: true }), at('emberadept', 30, 48)]] };
  },
  // The Crag: the Rise's rock under the court, a crystal cavern three storeys deep, where the wardwrights cut their
  // stones. From the court's flap and the font's door on the top shelf, open flights down the rock from shelf to shelf:
  // the crystal bridge across the cavern, the east shelf, a turn under the east wall, and the cavern floor with the
  // crystal shrine on its mound and the way on to the Under-Gate. Up the west wall from the floor, the crawl.
  magesrise_7(r, K) {
    K.skin('mr_crystal_outcrop', 'mr_crystal_bedrock', undefined, 2, 0.2).fog('#07060d').tone(0.72, STONE, true).platKind('mrp_crystal_ledge');
    K.air(1, 2, 118, 72);
    // the roof hanging low in stepped masses, the east wall bulging in over the way out
    K.solid(24, 2, 44, 4).solid(28, 5, 40, 5).solid(45, 2, 56, 6).solid(47, 7, 54, 8).solid(49, 9, 52, 10).solid(57, 2, 84, 3).solid(85, 2, 118, 5).solid(90, 6, 118, 8)
      .solid(107, 9, 118, 30).solid(109, 31, 118, 36).solid(112, 37, 118, 40);
    K.solid(1, 23, 30, 25).solid(1, 26, 27, 27).solid(1, 28, 4, 39); ladder(K, 10, 23);                       // the top shelf, the court's flap over it
    K.down(31, 23, 12).solid(43, 35, 58, 36).solid(46, 37, 55, 38).solid(49, 39, 52, 40)                       // down the rock to the crystal bridge
      .down(59, 35, 13).solid(72, 48, 86, 49).solid(75, 50, 84, 51).down(87, 48, 12).plat(99, 105, 60).up(86, 72, 13); post(K, 102, 60, 73);   // the east shelf, a turn under the east wall
    K.solid(47, 68, 62, 72).up(42, 72, 5, 72).down(63, 68, 5, 72);                                            // the shrine's mound
    K.up(8, 72, 12).plat(20, 24, 61).down(9, 48, 13).solid(1, 48, 8, 50); post(K, 22, 61, 73);                // up the west wall to the crawl
    K.plat(76, 81, 40);                                                                                         // a crystal shelf over the east shelf: the Raven Step's
    // the cavern goes back into the dark: the Rise's crystal crags far off in it; rock round its edges
    K.par('par_sil_crystal_spires', 0.1, 120, { dim: 0.45 }).par('par_sil_crystal_spires', 0.28, -40, { dim: 0.2, dx: 200 });
    K.wall('mr_crystal_outcrop', 0, 0, 119, 11, 0.5).wall('mr_crystal_outcrop', 0, 12, 7, 74, 0.5).wall('mr_crystal_outcrop', 104, 12, 119, 74, 0.5).wall('mr_crystal_outcrop', 0, 12, 31, 30, 0.5)
      .wall('mr_crystal_outcrop', 8, 64, 103, 74, 0.55);
    K.prop('bgobj/mrb_crystal_shrine', 55, 68, { dim: 0.25 }).prop('extras/ex_crystal_pillar', 30, 73).prop('extras/ex_crystal_pillar', 80, 73).prop('extras/ex_crystal_pillar', 112, 73).prop('large/lg_crystal_pylon', 50, 35, { dim: 0.08 })
      .prop('sf_crystal_sledge', 20, 73).prop('sf_crystal_outcrop', 78, 48).prop('sf_geode_half', 96, 73).prop('sf_crystal_outcrop', 14, 23).prop('sw_crystal_breach', 104, 44).prop('sf_plumb_tripod', 37, 73)
      .prop('sf_glyph_crate', 72, 73).prop('sf_nail_block', 25, 23).prop('sx_crystal_shards', 46, 35).prop('sx_crystal_shards', 92, 73).prop('sf_crystal_outcrop', 4, 73).prop('sf_crystal_outcrop', 116, 41);
    K.hang('sc_hung_crystal', 50.5, 11).hang('sc_hung_crystal', 96, 9); glint(r, 30, 66); glint(r, 80, 66); glint(r, 112, 66); glint(r, 50, 30, 36); glint(r, 50.5, 13.5); glint(r, 96, 11.5); glint(r, 55, 60, 44);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 4, 23); lamp(r, K, 'sw_ward_lamp', 70, 48);
    K.ent('sign', 22, 23, { text: 'THE CRAG. THE WARDWRIGHTS CUT THEIR STONES OUT OF IT. THE LOWER GATE IS AT ITS FOOT.' }).ent('chest', 78, 40, { item: 'arms', id: r.id, far: true }).ent('vessel', 4, 48, { what: 'mana', id: r.id });
    K.foe('rimemagus', 52, 35).foe('emberadept', 80, 48).foe('rimemagus', 55, 68);
  },
  // The Under-Gate: where the Rise's crystal breaks into the Watch's guard hall under the lower gate. Up on the rock, the
  // crystal shrine and the first ward-weaver, alone; down the dog-leg, the guard hall, the Watch's cells west and the
  // warded gate's passage east. The Watch comes down on him the first time through.
  magesrise_8(r, K) {
    B(K, 'mr_glyph_threshold', 'mr_ceil_beam_ends', 'mr_nailward'); K.air(1, 3, 78, 47);
    K.solid(1, 23, 44, 27);                                                             // the rock shelf of the shrine
    K.down(45, 23, 12).plat(57, 62, 35, LAND).up(44, 47, 13); post(K, 60, 35, 48);
    K.wall('mr_nailward', 0, 0, 79, 49, 0.6).wall('mr_crystal_outcrop', 0, 0, 46, 22, 0.55, 1).band('par_ablaq_hall', 1, 78, 48, { dim: 0.45 });
    K.prop('bgobj/mrb_crystal_shrine', 22, 23, { dim: 0.25 }).prop('sf_crystal_outcrop', 38, 23).prop('sx_crystal_shards', 8, 23)
      .prop('sw_crystal_breach', 50, 18).prop('sw_interlace_window', 62, 16).prop('sw_interlace_window', 74, 16).prop('sw_blue_gonfalon', 68, 20).prop('sf_halberd_rest', 10, 48).prop('sf_chained_coffer', 70, 48).prop('sf_blue_standard', 52, 48).prop('sw_sigil_shield', 20, 46).prop('sw_sigil_shield', 34, 46).prop('sw_dukes_writ', 62, 46).prop('sf_college_bench', 28, 48);
    lamp(r, K, 'extras/ex_wall_brazier', 26, 46); lamp(r, K, 'extras/ex_wall_brazier', 66, 46); glint(r, 22, 17, 40);
    K.ent('sign', 72, 48, { text: 'THE WARDED GATE. THE RISE WATCH KEEPS IT.' }).ent('sign', 6, 48, { text: 'THE CELLS OF THE RISE WATCH.' });
    K.foe('wardweaver', 30, 23);   // alone at the shrine
    K.foe('risewarden', 46, 48).foe('risewarden', 24, 48);
    r.scen = { type: 'ambush', title: 'THE WATCH OF THE RISE', text: 'THE RISE WATCH HAS BARRED ITS GUARD HALL. PUT DOWN ALL WHO COME.', zone: [0, 28, 79, 49],
      waves: [[at('risewarden', 14, 48), at('risewarden', 64, 48)], [at('blinker', 30, 48), at('risewarden', 56, 48), at('emberadept', 12, 48)], [at('risewarden', 40, 48, { elite: true }), at('blinker', 66, 48)]] };
  },
  // The Great Stair of the Rise: from the lower gate up the hill's flank to the Wardwrights' Yard. Seven flights from
  // the rock terraces cut into the hill to the corbels of the retaining wall and back, open to the night and the city
  // falling away under it; the Watch's post at the foot, the middle terrace where the first storm magus stands alone,
  // the Rise's standard on the last, the yard's flap over the head.
  magesrise_9(r, K) {
    sky(r, K, 'mr_plinth_flags', 'mr_ablaq'); K.air(1, 0, 38, 97).platKind(LAND);
    K.up(6, 97, 14).solid(20, 84, 38, 97);                                             // the foot, and the first terrace on its rock
    K.down(9, 72, 12).plat(1, 8, 72, 'mrp_buttress_offset').up(9, 71, 16).solid(25, 56, 38, 71);   // the corbel, the middle terrace
    K.down(13, 44, 12).plat(1, 12, 44, 'mrp_buttress_offset').up(13, 43, 16).solid(29, 28, 38, 43);   // the corbel, the standard's terrace
    K.down(15, 14, 14).plat(1, 14, 14, 'mrp_buttress_offset').up(15, 13, 12).plat(27, 28, 2, RUNG);   // the last corbel, the flight to the yard's flap
    night(K, 'par_sil_rise', 'par_sil_domes', { fy: 140, ny: 60 });
    K.wall('mr_ablaq', 0, 0, 3, 99, 0.6).wall('mr_crystal_outcrop', 20, 72, 39, 99, 0.6).wall('mr_crystal_outcrop', 25, 44, 39, 71, 0.6).wall('mr_crystal_outcrop', 29, 16, 39, 43, 0.6);
    K.prop('sf_halberd_rest', 15, 98).prop('sx_slipped_slates', 11, 98).prop('extras/ex_frost_bloom', 9, 98).prop('sf_ward_menhir', 33, 84).prop('sf_college_bench', 27, 84).prop('sf_holed_stone', 4, 72)
      .prop('sf_lamp_pillar', 36, 56).prop('sf_ward_broken', 31, 56).prop('sf_ward_broken', 6, 44).prop('sf_blue_standard', 35, 28).prop('sf_herb_trough', 6, 14).prop('sf_ward_jar', 11, 14).prop('extras/ex_cracked_ward_line', 31, 80);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 37, 84, { flip: true }); lamp(r, K, 'extras/ex_ward_lamp_bracket', 2, 44); lamp(r, K, 'extras/ex_ward_lamp_bracket', 2, 14);
    K.ent('sign', 17, 98, { text: 'THE GREAT STAIR. THE WARDWRIGHTS\' YARD IS AT ITS HEAD.' });
    K.foe('stormmagus', 31, 56);   // alone on the middle terrace
  },
  // The Wardwrights' Yard: where the ward-stones are dressed. The Great Stair's flap at its east end by a bell frame
  // set up for tuning; stones on their skids, the cutters' bench and bankers, a stack of blanks to climb for what the
  // cutters left; the high bridges far overhead. The terrace by the Ward Tower's door west (it opens over the tower's
  // foot: the short way back to the court), the Bell Tower east.
  magesrise_a(r, K) {
    sky(r, K, 'mr_crystal_gravel', 'mr_ablaq'); K.air(1, 0, 118, 22); trap(r, 106);
    K.solid(1, 17, 14, 22).down(15, 17, 6, 22);                                        // the terrace by the tower door
    K.solid(66, 20, 75, 22).solid(69, 17, 72, 19);                                     // the stack of ward-blanks, stepped both ways
    night(K, 'par_sil_bridges', 'par_sil_banners');
    K.wall('mr_ablaq', 0, 0, 5, 24).wall('mr_bell_wall', 112, 0, 119, 24).band('par_wardwright_court', 21, 62, 23, { dim: 0.5 });
    K.prop('bgobj/mrb_bell_frame', 92, 23, { dim: 0.35 }).prop('large/lg_mage_bench', 38, 23, { dim: 0.08 }).prop('sf_crystal_sledge', 54, 23).prop('sf_nail_block', 70.5, 17).prop('sf_glyph_banker', 80, 23).prop('sf_tessera_tray', 26, 23).prop('sf_slate_rack', 62, 23)
      .prop('sf_plumb_tripod', 47, 23).prop('sf_tuning_forks', 101, 23).prop('sf_cracked_bell', 86, 23).prop('sf_seal_press', 8, 17).prop('sx_pried_inlay', 58, 23);
    lamp(r, K, 'large/lg_summoning_brazier', 30, 23); lamp(r, K, 'extras/ex_wall_brazier', 113, 21);
    K.ent('sign', 103, 23, { text: 'THE GREAT STAIR IS UNDER THIS FLAP.' }).ent('sign', 12, 17, { text: 'THE WARD TOWER. ITS DOOR OPENS HIGH OVER ITS FOOT.' }).ent('vessel', 71, 17, { what: 'life', id: r.id });
    K.foe('risewarden', 9, 17).foe('stormmagus', 52, 23).foe('blinker', 40, 23);
  },
  // The Bell Tower: the belfry of the Rise, its ward-bells silenced under the Duke's padlocked chains. Up from the yard
  // through the ringing floors, a dog-leg to each, the bell frames standing on them; the belfry at the head with the
  // bridge's door on its corbel and the ringers' door, and the far wayring's trap over it (only ever dropped through).
  magesrise_b(r, K) {
    B(K, 'mr_plinth_flags', 'mr_ceil_beam_ends', 'mr_ablaq').platKind(LAND); K.air(1, 2, 38, 97);
    // up the west wall to the first ringing floor (73), up the east to the second (48), up the west to the belfry (23)
    K.up(6, 97, 12).plat(18, 22, 86, LAND).down(9, 73, 13).plat(1, 8, 73, 'mrp_reading_balcony').plat(10, 38, 73, 'mrp_reading_balcony'); post(K, 20, 86, 98);
    K.up(24, 72, 12).plat(36, 38, 61, LAND).down(23, 48, 13).plat(1, 22, 48, 'mrp_reading_balcony').plat(24, 38, 48, 'mrp_reading_balcony'); post(K, 37, 61, 73);
    K.up(6, 47, 12).plat(18, 22, 36, LAND).down(9, 23, 13).solid(1, 23, 8, 24).plat(10, 17, 23, 'mrp_reading_balcony').solid(18, 23, 38, 24); post(K, 20, 36, 48);   // the belfry's floor one-way over the stair's head
    K.down(9, 15, 8).plat(1, 8, 15, 'mrp_corbel_gallery');                                // the bridge's door on its corbel
    hung(K, 27, 32, 36, 'mrp_chain_bell_gallery', 24);                                    // a bell gallery hung under the belfry's floor, a leap off the landing
    K.wall('mr_bell_wall', 0, 0, 39, 99, 0.6).band('par_bell_gallery', 1, 38, 23, { dim: 0.45 });
    K.prop('large/lg_ward_bell_frame', 15, 73, { dim: 0.1 }).prop('large/lg_ward_bell_frame', 31, 48, { dim: 0.1 }).prop('sf_cracked_bell', 30, 98).prop('sf_tuning_forks', 4, 48).prop('sw_silenced_bell', 30, 23).prop('sw_silenced_bell', 30, 86)
      .prop('sw_silenced_bell', 6, 61).prop('extras/ex_chain_scuffs', 12, 92).prop('sx_slipped_slates', 12, 98).prop('sw_interlace_window', 31, 82).prop('sw_interlace_window', 8, 34);
    K.hang('sc_ward_bell', 18, 2).hang('sc_ward_bell', 34, 2).hang('sc_crotal_rope', 6, 49).hang('sc_crotal_rope', 30, 74);
    lamp(r, K, 'sw_ward_lamp', 36, 98, { flip: true }); lamp(r, K, 'sw_ward_lamp', 34, 73, { flip: true }); lamp(r, K, 'sw_ward_lamp', 4, 48); lamp(r, K, 'extras/ex_orb_lantern', 12, 3);
    K.ent('sign', 30, 98, { text: 'THE BELL TOWER. ITS BELLS ARE THE CHAIN DUKE\'S NOW, AND THEY DO NOT RING.' }).ent('chest', 30, 36, { item: 'gold', id: r.id });
    K.foe('blindaugur', 13, 48);   // alone on the second ringing floor, over the stair's head
  },
  // The High Bridge: between the Ward Tower and the Bell Tower under the crown of the Rise. A ward-strike blew out its
  // middle span; the wards still hold the fallen stones in the air, and he crosses on them over the drop. The first
  // time over, the keepers of the wards come for him until the bell.
  magesrise_c(r, K) {
    sky(r, K, 'mr_loggia_paving', 'mr_ablaq', 'mr_ceil_star'); K.air(1, 0, 118, 24);
    K.solid(1, 15, 43, 16).solid(75, 15, 118, 16);                                         // the deck, either side of the breach
    for (const [a, b] of [[1, 4], [15, 18], [30, 33], [41, 43], [75, 77], [88, 91], [103, 106], [115, 118]]) K.solid(a, 17, b, 24);   // its piers
    K.plat(47, 50, 16, 'mrp_hover_stone_b').plat(54, 57, 14, 'mrp_hover_stone_a').plat(61, 64, 16, 'mrp_hover_stone_b').plat(68, 71, 14, 'mrp_hover_stone_a');   // the held stones
    K.par('par_sil_veil', 0.04, 150, { dim: 0.2 }).par('par_sil_towers', 0.1, -40, { ground: FOG }).par('par_sil_domes', 0.3, -150, { dim: 0.35, ground: FOG });
    K.wall('mr_runic_drum', 0, 0, 3, 24, 0.55).wall('mr_bell_wall', 116, 0, 119, 24, 0.55);
    K.prop('bgobj/mrb_blasted_tower', 60, 24, { dim: 0.45 }).prop('sf_ward_broken', 38, 15).prop('sx_slipped_slates', 82, 15).prop('sf_brass_marker', 22, 15).prop('sf_brass_marker', 98, 15).prop('sx_glyph_tile', 9, 15).prop('sx_sunk_bollard', 40, 15).prop('sx_fallen_orb', 110, 15);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 5, 15); lamp(r, K, 'extras/ex_ward_lamp_bracket', 114, 15, { flip: true }); glint(r, 48.5, 17, 22); glint(r, 55.5, 15, 22); glint(r, 62.5, 17, 22); glint(r, 69.5, 15, 22);
    K.ent('sign', 36, 15, { text: 'THE HIGH BRIDGE. THE WARDS STILL HOLD WHAT THE WARD-STRIKE BROKE. STEP FROM STONE TO STONE.' });
    K.foe('stormmagus', 96, 15).foe('blinker', 24, 15).foe('blindaugur', 108, 15);
    r.scen = { type: 'vigil', title: 'THE WARDS BITE', text: 'THE KEEPERS OF THE WARDS COME FOR HIM ON THE BRIDGE. HOLD IT UNTIL THE BELL.', time: 1400, pool: ['blinker', 'stormmagus', 'risewarden'], points: [P(12, 15), P(28, 15), P(86, 15), P(100, 15)], max: 3, every: 95 };
  },
  // The Avenue of Wards: the crown's forecourt, quiet. Up through the Ward Tower's hatch between the ward-pylons that
  // line the walk to the Wardwright's circle; the font through the west door, the dread door east.
  magesrise_d(r, K) {
    sky(r, K, 'mr_ward_circle', 'mr_ablaq'); K.air(1, 0, 38, 22);
    K.par('par_sil_veil', 0.04, 120, { dim: 0.2 }).par('par_sil_towers', 0.12, 40, { ground: FOG });
    K.wall('mr_runic_drum', 0, 0, 3, 24).wall('mr_ablaq', 36, 0, 39, 24).prop('bgobj/mrb_stone_ring', 20, 23, { dim: 0.5 });
    K.prop('extras/ex_ward_pylon', 8, 23).prop('extras/ex_ward_pylon', 18, 23).prop('extras/ex_ward_pylon', 31, 23).prop('sf_ward_menhir', 13, 23).prop('sf_ward_menhir', 35, 23);
    lamp(r, K, 'extras/ex_wall_brazier', 3, 21); lamp(r, K, 'extras/ex_wall_brazier', 36, 21, { flip: true });
    K.ent('sign', 12, 23, { text: 'THE AVENUE OF WARDS. THE WARDWRIGHT\'S CIRCLE IS ON THE CROWN BEYOND. THE FONT IS WEST.' });
  },
};
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
const plain = (r, K) => { for (const l of r.links) if (l.dir === 'N' && !l.drop) { const x0 = l.i * 40 + l.hx; for (let y = 2; y <= K.H - 4; y++) for (let x = x0 - 3; x <= x0 + 8; x++) if (r.g[y * r.w + x] === 2) r.set(x, y, 0); ladder(K, x0, K.H - 2); } };
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h - 1 && x <= h + 9)) K.solid(x, 2, x, y); };
const cold = (r) => { r.ents = r.ents.filter((e) => e.type !== 'candle'); };   // no warm flame in the Rise: the plan's candles go, its lamps come
const DRESS = {
  save: (K, r) => { cold(r); lowVault(r, K, 9); plain(r, K); back(B(K, 'mr_ward_circle', 'mr_ceil_coffers'), 'mr_ward_plaster', 'par_glyph_hall', 0.6).prop('extras/ex_dado_skirting', 20, 23).prop('sf_ward_jar', 8, 23).prop('sw_glyph_plaque', 31, 23);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 13, 23); lamp(r, K, 'extras/ex_ward_lamp_bracket', 26, 23, { flip: true }); },
  warp: (K, r) => { cold(r); lowVault(r, K, 8); plain(r, K); back(B(K, 'mr_glyph_threshold', 'mr_ceil_orb_vault', 'mr_ablaq'), 'mr_nailward', r.id === 'magesrise_g' ? 'par_tower_feet' : 'par_stone_terrace', 0.6)
    .prop('sf_ward_menhir', 9, 23).prop('extras/ex_sigil_inlay', 30, 14); lamp(r, K, 'sw_ward_lamp', 14, 23); },
  relic: (K, r) => { cold(r); plain(r, K); back(B(K, 'mr_ward_circle', 'mr_ceil_orb_vault', 'mr_nailward'), 'mr_nailward', 'par_lattice_screen', 0.6)
    .prop('large/lg_chained_grimoire', 9, 23).prop('large/lg_scrying_basin', 30, 23).prop('sw_dukes_writ', 14, 23).prop('sw_rune_calendar', 26, 15).prop('sf_chained_coffer', 35, 23).prop('extras/ex_sigil_inlay', 19.5, 12);
    lamp(r, K, 'sc_orb_lamp', 19.5, 2); },
  secret: (K, r) => { if (r.gate !== 'high') lowVault(r, K, 11); back(B(K, 'mr_crystal_bedrock', 'mr_ceil_star', 'mr_ablaq'), r.gate === 'gaol' ? 'mr_chain_sealed' : r.gate === 'slide' ? 'mr_crystal_outcrop' : 'mr_interlace', r.gate === 'gaol' ? 'par_ward_gates' : 'par_crystal_outcrop', 0.6)
    .prop(r.gate === 'slide' ? 'sf_geode_half' : 'sf_chained_coffer', r.side === 'W' ? 30 : 9, 23).prop(r.gate === 'fake' ? 'sw_crystal_niche' : 'sw_glyph_plaque', r.side === 'W' ? 24 : 15, 23); glint(r, r.side === 'W' ? 32 : 6, 21, 26); },
  vest: (K, r) => (cold(r), lowVault(r, K, r.links.some((l) => l.f < 20) ? 5 : 9), steps(r, K), plain(r, K), back(B(K, 'mr_glyph_threshold', 'mr_ceil_coffers', 'mr_ablaq'), 'mr_ablaq', 'par_ablaq_hall', undefined, K.W, K.H)
    .prop('sf_chain_pier', 30, K.H - 2).prop('sf_chain_pier', 50, K.H - 2, { flip: true }).prop('sf_halberd_rest', 12, K.H - 2).prop('sw_sigil_shield', K.W - 14, 17).prop('sw_blue_gonfalon', 22, 17), lamp(r, K, 'extras/ex_ward_lamp_bracket', K.W - 26, K.H - 2)),
  // the crown: the Wardwright's own (src/bosses/magesrise.js lays the terrace, its towers and the four held stones); the
  // masonry he stands on is the Rise's, the veil of the wards over it
  boss: (K, r) => { cold(r); K.skin('mr_ablaq', 'mr_ward_circle', undefined, 2, 0.26).tone(0.7, STONE, true); },
};

export function buildMagesrise(r, inside) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); open(r, K, () => f(r, K)); }
  else { inside(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r), r); }   // the plan's rooms are only dressed; the Wardwright's crown is his own
  accents.magesrise[1][r.id] = r.glows || [];   // the cold lamps' light and the crystals' (src/atmosphere.js)
}
