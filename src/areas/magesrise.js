// The Mages' Rise of Phobos, laid out whole by hand (its plan too: `layMagesrise`). The mages' hill of the city, a
// vertical district of warded towers and the crystal rock under them. In from the Bone Yards' Charnel Gate onto the
// Ward Court (the hub) at the foot of the Ward Tower; up through the court's hatch the college's loggia, where the
// college bell hangs chained, and its Hall of Glyphs over that; under the court the Crag, the crystal cavern three
// storeys deep, crossed and crossed again down to the Under-Gate where the Rise Watch keeps the warded gate onto the
// Castle Approach; from there the Great Stair climbs the hill's flank (the quarry gallery cuts back from it into the
// Crag) to the Wardwrights' Yard, the Bell Tower over its open pit, and the High Bridge (blown in the ward-war: its
// middle is crossed on ward-stones the wards still hold in the air) back to the Ward Tower's head, the Avenue of Wards
// and the crown, where the Wardwright keeps his circle. His strongroom opens on the ringers' closet, a drop into the
// belfry; the far wayring is off the Bell Tower's first floor; his key lifts the ward-grille half way up the Ward Tower.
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
const HIGH = /sw_ward_lamp|ex_ward_lamp_bracket/;
function lamp(r, K, ref, x, y, o = {}) {
  const hang = ref.startsWith('sc_') || ref.includes('orb_lantern'); if (HIGH.test(ref)) y -= 2.5;   // a wall lamp burns over his head, never at it
  if (hang) K.hang(ref, x, y, o); else K.prop(ref, x, y, o);
  const [dx, dy, rad] = LIGHT[ref] || [0, -30, 26]; (r.glows = r.glows || []).push(['flare', Math.round(x * TILE + (o.flip ? -dx : dx)), y * TILE + dy, rad, 0, COLD]);
  return K;
}
const course = (K, x0, n, y, o) => { for (let i = 0; i < n; i++) K.prop('extras/ex_runic_string_course', x0 + 3 + i * 6, y, o); return K; };
const glint = (r, x, y, rad = 30) => { (r.glows = r.glows || []).push(['flare', Math.round(x * TILE), Math.round(y * TILE), rad, 0, VIOLET]); };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the Charnel gatehouse off the
// Bone Yards (magesrise_1), the hub (magesrise_2) and the room over the warded gate down to the Castle Approach
// (magesrise_3). Map cells x -13..-3, y -14..-5. Rooms are made in this order, so their names do not move.
export function layMagesrise({ A, room, join }) {
  const tower = room(-8, -12, 1, 4), loggia = room(-11, -10, 2, 1), hall = room(-11, -12, 3, 2), crag = room(-11, -8, 3, 3), under = room(-8, -6, 2, 2);   // 4 5 6 7 8
  const stair = room(-5, -8, 1, 4), yard = room(-7, -9, 3, 1), bell = room(-4, -12, 1, 4), bridge = room(-7, -12, 3, 1), avenue = room(-8, -13, 1, 1);   // 9 a b c d
  const arena = room(-7, -14, 2, 2, 'boss'), relic = room(-5, -13, 1, 1, 'relic', { side: 'W', gives: A.gives });   // e f
  const warp1 = room(-12, -10, 1, 1, 'warp', { side: 'E' }), save1 = room(-12, -8, 1, 1, 'save', { side: 'E' }), warp2 = room(-3, -10, 1, 1, 'warp', { side: 'W' }), save2 = room(-3, -9, 1, 1, 'save', { side: 'W' }), save3 = room(-9, -13, 1, 1, 'save', { side: 'E' });   // g h i j k
  const s1 = room(-3, -12, 1, 1, 'secret', { side: 'W', gate: 'fake', prize: 'mana' }), s2 = room(-9, -5, 1, 1, 'secret', { side: 'E', gate: 'gaol', prize: 'arms' }), s3 = room(-12, -7, 1, 1, 'secret', { side: 'E', gate: 'slide', prize: 'life' });   // l m n
  const quarry = room(-8, -7, 3, 1), closet = room(-4, -13, 1, 1);   // o p
  const vest = { id: 'magesrise_1' }, hub = { id: 'magesrise_2' }, gate = { id: 'magesrise_3' };
  Object.assign(A, { arena, relic, approach: avenue, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the way in: the Ward Court and its tower; up through the court's hatch the loggia, and the Hall of Glyphs over it
  J(hub, -9, -9, tower, -8, -9); J(hub, -10, -9, loggia, -10, -10, { hx: 16 }); J(warp1, -12, -10, vest, -12, -9, { hx: 24 }); J(warp1, -12, -10, loggia, -11, -10);
  J(hall, -10, -11, loggia, -10, -10, { hx: 2 }); J(hall, -9, -12, tower, -8, -12, { apartA: true });   // the hall's gallery is the tower head's: dropped from, never climbed to
  // down: the Crag under the court, the Under-Gate, the warded gate, and the Great Stair up the hill's flank to the yard;
  // the quarry gallery from the Crag's east wall to the Great Stair's corbel walk, the short way between them
  J(hub, -11, -9, crag, -11, -8, { hx: 10 }); J(save1, -12, -8, crag, -11, -8); J(s3, -12, -7, crag, -11, -7);
  J(crag, -9, -6, under, -8, -6); J(s2, -9, -5, under, -8, -5); J(under, -7, -5, gate, -6, -5); J(gate, -6, -5, stair, -5, -5);
  J(crag, -9, -7, quarry, -8, -7); J(quarry, -6, -7, stair, -5, -7, { fa: 19, fb: 19 });
  J(yard, -5, -9, stair, -5, -8, { hx: 13 }); J(yard, -5, -9, bell, -4, -9, { fb: 11 }); J(save2, -3, -9, bell, -4, -9, { fb: 11 }); J(warp2, -3, -10, bell, -4, -10);
  J(yard, -7, -9, tower, -8, -9, { fa: 17, fb: 17, apartB: true });   // the yard's terrace door opens on a corbel over the tower's foot: a drop, the short way back to the court
  // up: the Bell Tower, the High Bridge back to the Ward Tower's head, the Avenue of Wards, the crown
  J(bridge, -5, -12, bell, -4, -12, { fa: 15, fb: 15 }); J(bridge, -7, -12, tower, -8, -12, { fa: 15, fb: 15 }); J(s1, -3, -12, bell, -4, -12);
  J(avenue, -8, -13, tower, -8, -12, { hx: 24 }); J(save3, -9, -13, avenue, -8, -13); J(avenue, -8, -13, arena, -7, -13, { fa: 20 }); J(arena, -6, -13, relic, -5, -13);
  // the lord's strongroom opens on the ringers' closet, and the closet's trap drops into the belfry
  J(relic, -5, -13, closet, -4, -13); J(closet, -4, -13, bell, -4, -12, { hx: 26, drop: true });
}

const ROOM = {
  // The Ward Court: the hub, at the foot of the Ward Tower. In from the Charnel gatehouse under the loggia's floor: its
  // arcade along the court's west end, the ward-well, the stair up to the loggia's hatch; out under the night the east
  // third, the glyph circle on its dais where the first of the Rise Watch stands alone, and the Ward Tower's door in its
  // drum. The Crag's flap by the well.
  magesrise_2(r, K) {
    sky(r, K, 'mr_plinth_flags', 'mr_ablaq'); K.air(1, 0, 118, 22); trap(r, 10);
    K.solid(1, 0, 55, 2).solid(62, 0, 79, 2);                                  // the loggia's floor over the court, its hatch open (56..61)
    // the stair up under it: a flight east, the landing on its posts, a flight back west to the hatch
    K.up(48, 22, 10).plat(58, 71, 13, LAND).down(57, 2, 11).plat(56, 56, 2, RUNG); post(K, 63, 13, 23); post(K, 70, 13, 23);
    K.solid(86, 21, 100, 22).up(84, 22, 2, 22).down(101, 21, 2, 22);          // the glyph circle's dais
    night(K, 'par_sil_towers', 'par_sil_colleges');
    K.wall('mr_ablaq', 0, 0, 79, 24, 0.62).band('par_loggia', 1, 79, 23, { dim: 0.5 }).wall('mr_ablaq', 0, 0, 79, 12, 0.62, 1).wall('mr_runic_drum', 112, 0, 119, 24);
    K.prop('extras/ex_ablaq_column', 80, 23).prop('bgobj/mrb_ward_well', 28, 23, { dim: 0.25 }).prop('large/lg_glyph_circle', 93, 21, { dim: 0.4 })
      .prop('sf_sigil_post', 19, 23).prop('sf_ward_menhir', 44, 23).prop('sf_holed_stone', 76, 23).prop('sf_brass_marker', 82, 23).prop('sf_blue_standard', 106, 23).prop('sf_herb_trough', 36, 23)
      .prop('sx_glyph_tile', 40, 23).prop('sx_torn_colours', 104, 23).prop('extras/ex_cracked_ward_line', 74, 23).prop('sf_ward_jar', 66, 13);
    lamp(r, K, 'large/lg_summoning_brazier', 109, 23); lamp(r, K, 'extras/ex_wall_brazier', 4, 21); lamp(r, K, 'sc_orb_lamp', 24, 3); lamp(r, K, 'sc_orb_lamp', 70, 3);
    K.ent('sign', 9, 23, { text: 'THE MAGES\' RISE. THE WARD COURT. THE WARDWRIGHT KEEPS ITS CROWN, AND THE RISE WATCH KEEPS HIS WARDS.' })
      .ent('sign', 17, 23, { text: 'THE CRAG IS UNDER THIS FLAP. THE WAY DOWN TO THE LOWER GATE.' }).ent('sign', 46, 23, { text: 'THE LOGGIA IS UP THE STAIR, THROUGH THE HATCH.' })
      .ent('sign', 115, 23, { text: 'THE WARD TOWER.' }).ent('chest', 70, 13, { item: 'gold', id: r.id });
    K.foe('risewarden', 93, 21);   // the first of the Rise Watch, alone on the circle
    r.debut = 'risewarden';
  },
  // Over the warded gate: the Rise Watch's post at the foot of the hill. The gate's flap down to the Castle Approach
  // between the Duke's chained piers (its wards hold below, in the gatehouse, while their warden lives), three of the
  // Watch on it; the Under-Gate west, the Great Stair east.
  magesrise_3(r, K) {
    B(K, 'mr_glyph_threshold', 'mr_ceil_coffers', 'mr_ablaq'); K.air(1, 2, 38, 22).solid(1, 2, 38, 6); trap(r, 17, 'mrp_chain_gate_bar');
    back(K, 'mr_chain_sealed', 'par_ward_gates', 0.62);
    K.prop('sf_chain_pier', 14.5, 23).prop('sf_chain_pier', 25.5, 23, { flip: true }).prop('sf_halberd_rest', 8, 23).prop('sw_sigil_shield', 33, 23).prop('sw_dukes_writ', 30, 23).prop('extras/ex_chain_scuffs', 12, 23);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 6, 23); lamp(r, K, 'extras/ex_ward_lamp_bracket', 34, 23, { flip: true });
    K.ent('sign', 22, 23, { text: 'THE WARDED GATE IS UNDER THIS FLAP. IT GOES DOWN TO THE CASTLE APPROACH. ITS WARDS HOLD WHILE THE WARDWRIGHT LIVES.' });
    K.foe('risewarden', 10.5, 23).foe('risewarden', 13.5, 23).foe('risewarden', 27, 23);   // the Watch on its gate: two at the halberd rest, one beyond the flap
  },
  // The Ward Tower: four storeys, the local hub of the Rise. From the court's door a dog-leg up to the ward-grille,
  // which shuts the stair on up (it opens when the Wardwright falls); the arms the Watch keep are in the well past it.
  // Over the grille the tower's well climbs in four flights to its head: the Hall of Glyphs' gallery west, the High
  // Bridge east on its corbel gallery, the hatch to the Avenue of Wards over it. The yard's door opens on a corbel high
  // over the foot: only ever dropped from.
  magesrise_4(r, K) {
    B(K, 'mr_plinth_flags', 'mr_ceil_cone', 'mr_ablaq').platKind(LAND); K.air(1, 2, 38, 97);
    // the foot (98): a dog-leg up to the grille's landing (73), its deck one-way over the stairwell
    K.up(6, 97, 12).plat(18, 21, 86, LAND).down(8, 73, 13); post(K, 19, 86, 98);
    K.solid(1, 73, 7, 74).plat(9, 17, 73, 'mrp_corbel_gallery');
    K.solid(32, 92, 38, 93);                                                  // the corbel under the yard's door
    // the vault over the grille's landing (the head's floor on it), and the tower's wall down to the ward-grille
    K.solid(1, 23, 20, 24).solid(1, 25, 17, 46).solid(18, 25, 18, 67).solid(18, 73, 38, 74);
    r.bars.push({ kind: 'phobos', look: 'gWard', needs: 'ph_wards', text: 'THE WARD-GRILLE. IT OPENS WHEN THE WARDWRIGHT FALLS.', x0: 18, y0: 68, x1: 18, y1: 72 }); for (let y = 68; y <= 72; y++) r.bm[y * r.w + 18] = 1;
    // the well over the grille: four flights to the head
    K.up(20, 72, 12).plat(32, 37, 61, LAND).down(23, 49, 12).plat(19, 22, 49, LAND).up(22, 48, 12).plat(34, 37, 37, LAND).down(21, 23, 14);
    post(K, 35, 61, 73); post(K, 36, 37, 49);
    // the head (23): a flight up to the corbel gallery and the bridge's door (15); the hatch over it to the Avenue
    K.up(8, 22, 8).plat(16, 38, 15, 'mrp_corbel_gallery'); ladder(K, 24, 15);
    K.wall('mr_runic_drum', 0, 0, 39, 99, 0.62).wall('mr_ablaq', 0, 0, 39, 2, 0.7, 1);
    K.prop('sw_interlace_window', 28, 90).prop('sw_interlace_window', 5, 60).prop('sw_interlace_window', 13, 60).prop('sw_interlace_window', 30, 30).prop('sw_blue_gonfalon', 12, 92).prop('sw_glyph_plaque', 12, 73).prop('sw_staff_hooks', 34, 68)
      .prop('sw_blue_gonfalon', 9, 66)
      .prop('sw_rune_calendar', 6, 20).prop('extras/ex_glyph_corbel', 37, 95.5).prop('extras/ex_glyph_corbel', 33, 95.5).prop('extras/ex_nail_tarnish', 24, 40).prop('extras/ex_violet_seep', 37, 55).prop('sf_scroll_urn', 11, 98).prop('sf_staff_tub', 26, 98)
      .prop('sf_ward_jar', 15, 73).prop('sf_orb_stand', 37, 73).prop('extras/ex_ablaq_column', 18.5, 23, { dy: 0 });
    for (const y of [67, 55, 43, 31, 20]) course(K, 20, 3, y);   // a string course to each storey of the well
    K.prop('sw_interlace_window', 28, 68).prop('sw_interlace_window', 21, 56).prop('sw_interlace_window', 24, 43).prop('sw_crystal_niche', 26, 61).prop('sw_crystal_niche', 30, 49).prop('sw_glyph_plaque', 26, 37).prop('sw_interlace_window', 32, 12);
    lamp(r, K, 'sw_ward_lamp', 37, 61, { flip: true }); lamp(r, K, 'sw_ward_lamp', 20.5, 49); lamp(r, K, 'sw_ward_lamp', 30, 23);
    lamp(r, K, 'sw_ward_lamp', 14, 98); lamp(r, K, 'sw_ward_lamp', 4, 73); lamp(r, K, 'sw_ward_lamp', 36, 49, { flip: true }); lamp(r, K, 'sc_orb_lamp', 12, 3);
    K.ent('chest', 31, 73, { item: 'arms', id: r.id });   // the Watch's arms, by the grille on its far side: had on the way down from the head
    K.ent('chest', 10.5, 73, { item: 'gold', id: r.id + ':grille' });   // the wardens' purse on the near side, under their lamp: what the climb to the grille pays before the Wardwright falls
    K.foe('risewarden', 35, 37).foe('risewarden', 20, 86);   // guards on the landings, shooting down the flights
    r.calm = [[22, 86, 38, 98]];   // under the yard's corbel: where he is dropped
  },
  // The Loggia: the college's arcaded walk over the Ward Court. He comes up out of the court's hatch under the college
  // bell, chained in its bay at the east end (the district's own: src/landmarks.js); west, the college stair climbs the
  // whole bay to the Hall of Glyphs' hatch, with a reading balcony off its upper flight; the gatehouse's wayring west.
  magesrise_5(r, K) {
    B(K, 'mr_loggia_paving', 'mr_ceil_ribs', 'mr_ablaq'); K.air(1, 2, 78, 22).solid(1, 2, 33, 3).solid(48, 2, 78, 3); trap(r, 56);
    K.up(23, 22, 17).plat(40, 42, 6, LAND).up(43, 5, 4).plat(47, 47, 2, RUNG);   // the college stair, its last steps up under the hall's hatch
    K.plat(26, 31, 8, 'mrp_loggia_balcony');                                    // the reading balcony, a step off its upper flight
    K.wall('mr_ablaq', 0, 0, 79, 24, 0.62).band('par_loggia', 1, 78, 23, { dim: 0.45 }).wall('mr_ablaq', 0, 0, 79, 12, 0.62, 1);
    K.prop('large/lg_staff_rack', 10, 23, { dim: 0.08 }).prop('sf_college_bench', 30, 23).prop('sf_college_bench', 74, 23).prop('sf_scroll_urn', 46, 23).prop('sf_grimoire_weight', 77, 23)
      .prop('sw_mantle_peg', 4, 20.5).prop('sw_wand_case', 18, 21).prop('sx_fallen_orb', 40, 23).prop('sf_ward_jar', 29, 8);
    lamp(r, K, 'sc_orb_lamp', 14, 6); lamp(r, K, 'sc_orb_lamp', 75, 6); lamp(r, K, 'extras/ex_ward_lamp_bracket', 37, 23);
    K.ent('sign', 20, 23, { text: 'THE HALL OF GLYPHS IS UP THE COLLEGE STAIR.' }).ent('sign', 67, 23, { text: 'THE COLLEGE BELL. THE CHAIN DUKE HAS PADLOCKED IT, AND IT DOES NOT RING.' })
      .ent('vessel', 27, 8, { what: 'life', id: r.id });
    K.foe('blinker', 14, 23).foe('emberadept', 74, 23);
  },
  // The Hall of Glyphs: the college's reading hall, two storeys. The built stair up its west end to the reading gallery
  // that runs along the niche tier and stops short over the hall, looking across at the gallery under the great lattice
  // screen (the Ward Tower's head's, dropped from: what lies on it is had from there). The college wakes the first time.
  magesrise_6(r, K) {
    B(K, 'mr_tumbling', 'mr_ceil_coffers', 'mr_voussoir'); K.air(1, 3, 118, 47); trap(r, 42);
    K.plat(73, 118, 23, 'mrp_interlace_cap');                                       // the gallery under the screen (the tower's head)
    K.up(3, 47, 16).plat(19, 63, 32, 'mrp_reading_balcony'); post(K, 34, 32, 48); post(K, 52, 32, 48); post(K, 62, 32, 48);   // the stair up the west wall and the reading gallery
    K.solid(70, 46, 80, 47).up(68, 47, 2, 47).down(81, 46, 2, 47);                  // the lectern's dais
    K.wall('mr_voussoir', 0, 0, 119, 49, 0.62).band('par_glyph_hall', 1, 118, 48, { dim: 0.45 }).band('par_ablaq_hall', 1, 78, 32, { dim: 0.5 }).band('par_lattice_screen', 79, 118, 23, { dim: 0.42 })
      .wall('mr_voussoir', 0, 0, 78, 17, 0.62, 1).wall('mr_ablaq', 79, 3, 80, 47, 0.45, 1);   // the pier the screen's bay springs from
    for (const x of [86, 96, 106, 116]) K.hang('extras/ex_glyph_corbel', x, 24);                // the gallery's corbels
    course(K, 82, 6, 12);
    K.prop('large/lg_chained_grimoire', 75, 46, { dim: 0.08 }).prop('sf_tracer_desk', 98, 48).prop('sf_college_bench', 28, 48).prop('sf_college_bench', 62, 48).prop('sf_grimoire_weight', 24, 32).prop('sf_scroll_urn', 38, 32)
      .prop('sf_seal_press', 90, 48).prop('sf_orb_stand', 112, 48).prop('sf_ward_jar', 100, 23).prop('sw_wand_case', 48, 30).prop('sf_ward_jar', 22, 32);
    lamp(r, K, 'sc_orb_lamp', 30, 3); lamp(r, K, 'sc_orb_lamp', 60, 3); lamp(r, K, 'sc_orb_lamp', 100, 3); lamp(r, K, 'sw_ward_lamp', 64, 48);
    K.ent('chest', 74.5, 23, { item: 'arms', id: r.id }).ent('vessel', 61, 32, { what: 'mana', id: r.id });   // at the gallery's end, where he looks across at the screen's
    K.foe('emberadept', 30, 32).foe('rimemagus', 104, 48).foe('blinker', 90, 48);
    r.scen = { type: 'vigil', title: 'THE COLLEGE WAKES', text: 'THE COLLEGE HAS BARRED ITS HALL AND WOKEN ITS READERS. HOLD THE HALL UNTIL THE BELL.', time: 1500,
      pool: ['blinker', 'emberadept', 'rimemagus', 'risewarden'], points: [P(28, 48), P(62, 48), P(100, 48), P(36, 32), P(54, 32)], max: 3, every: 100, zone: [0, 24, 79, 49] };
  },
  // The Crag: the Rise's rock under the court, a crystal cavern three storeys deep, where the wardwrights cut their
  // stones. From the court's flap and the font's door on the top shelf, down the rock onto the crystal bridge, east over
  // it (a jump where its span broke) on the spur that stands up off the shrine's mound; down to the east wall's shelf,
  // back west under the bridge on the cutters' walk (east, the quarry gallery), down off its end onto the mound, and east
  // past the shrine to the way on to the Under-Gate. Up the west wall from the floor, the crawl.
  magesrise_7(r, K) {
    K.skin('mr_crystal_outcrop', 'mr_crystal_bedrock', undefined, 2, 0.2).fog('#07060d').tone(0.72, STONE, true).platKind('mrp_crystal_ledge');
    K.air(1, 2, 118, 72);
    // the roof hanging low in stepped masses, the east wall bulging in over the shelf
    K.solid(24, 2, 44, 4).solid(28, 5, 40, 5).solid(45, 2, 56, 6).solid(47, 7, 54, 8).solid(57, 2, 84, 3).solid(85, 2, 118, 5).solid(90, 6, 118, 8).solid(98, 9, 118, 36);
    K.solid(1, 23, 26, 25).solid(1, 26, 22, 27).solid(1, 28, 4, 39); ladder(K, 10, 23);                     // the top shelf, the court's flap over it
    K.down(27, 23, 10, 34).solid(37, 33, 69, 34).solid(73, 33, 88, 34).solid(54, 35, 65, 36);                 // down the rock onto the bridge, its span broken, on its spur (behind: it rises off the mound's back)
    K.down(89, 33, 8).solid(93, 41, 118, 42).up(86, 47, 7);                                                   // to the east wall's shelf, and back west under the bridge
    K.solid(68, 48, 118, 49).solid(80, 50, 118, 51).solid(94, 52, 118, 55).solid(104, 56, 118, 61);           // the cutters' walk on its overhang
    K.up(49, 67, 19);                                                                                          // and down off its end to the shrine's mound
    K.solid(47, 68, 92, 72).up(42, 72, 5, 72).down(93, 68, 5, 72);                                            // the shrine's mound
    K.up(8, 72, 12).plat(20, 22, 61).down(7, 48, 13).solid(1, 48, 6, 50); post(K, 21, 61, 73);                // up the west wall to the crawl
    // the cavern goes back into the dark: the Rise's crystal crags far off in it; rock round its edges
    K.par('par_sil_crystal_spires', 0.1, 120, { dim: 0.45 }).par('par_sil_crystal_spires', 0.28, -40, { dim: 0.2, dx: 200 });
    K.wall('mr_crystal_outcrop', 0, 0, 119, 11, 0.5).wall('mr_crystal_outcrop', 0, 12, 7, 74, 0.5).wall('mr_crystal_outcrop', 104, 12, 119, 74, 0.5).wall('mr_crystal_outcrop', 0, 12, 31, 30, 0.5)
      .wall('mr_crystal_outcrop', 8, 64, 103, 74, 0.55).wall('mr_crystal_outcrop', 57, 37, 62, 67, 0.7);   // the spur, far back in the dark: not a floor
    K.prop('bgobj/mrb_crystal_shrine', 80, 68, { dim: 0.25 }).prop('extras/ex_crystal_pillar', 30, 73).prop('extras/ex_crystal_pillar', 112, 73).prop('extras/ex_crystal_pillar', 102, 48)
      .prop('sf_crystal_sledge', 20, 73).prop('sf_crystal_outcrop', 70, 48).prop('sf_geode_half', 106, 73).prop('sf_crystal_outcrop', 14, 23).prop('sw_crystal_breach', 108, 39).prop('sf_plumb_tripod', 37, 73)
      .prop('sf_glyph_crate', 88, 48).prop('sf_nail_block', 25, 23).prop('sx_crystal_shards', 46, 33).prop('sx_crystal_shards', 100, 73).prop('sf_crystal_outcrop', 4, 73).prop('sf_crystal_outcrop', 50, 68).prop('sx_crystal_shards', 66, 68);
    K.hang('sc_hung_crystal', 50.5, 9).hang('sc_hung_crystal', 72, 4); glint(r, 30, 66); glint(r, 112, 66); glint(r, 102, 42); glint(r, 59.5, 50, 36); glint(r, 50.5, 11.5); glint(r, 72, 6.5); glint(r, 80, 60, 44);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 4, 23); lamp(r, K, 'sw_ward_lamp', 110, 41, { flip: true }); lamp(r, K, 'sw_ward_lamp', 61, 48);   // on the spur's rock, not over the dark
    K.ent('sign', 22, 23, { text: 'THE CRAG. THE WARDWRIGHTS CUT THEIR STONES OUT OF IT. THE LOWER GATE IS AT ITS FOOT.' }).ent('chest', 115, 41, { item: 'arms', id: r.id }).ent('vessel', 4, 48, { what: 'mana', id: r.id });
    K.foe('wardweaver', 46, 33).foe('emberadept', 76, 48).sentry('rimemagus', 98, 48);   // the first ward-weaver alone on the bridge's west span; a rime magus kept on the walk
    r.debut = 'wardweaver'; r.calm = [[1, 2, 26, 23], [34, 24, 86, 33]];   // the top shelf, where he comes down out of the court, and the bridge: hers alone
  },
  // The Under-Gate: where the Rise's crystal breaks into the Watch's guard hall under the lower gate. Up on the rock the
  // Watch's ward-pylon; down the dog-leg the guard hall, the Watch's cells west and the warded gate's passage east. The
  // first time through, the weaver at the pylon is warded by the Watch's menhirs down in the hall: he breaks them, the
  // Watch coming down on him, then climbs back to cut her down.
  magesrise_8(r, K) {
    B(K, 'mr_glyph_threshold', 'mr_ceil_beam_ends', 'mr_nailward'); K.air(1, 3, 78, 47);
    K.solid(1, 23, 44, 27);                                                             // the rock shelf of the pylon
    K.down(45, 23, 12).plat(57, 62, 35, LAND).up(44, 47, 13); post(K, 60, 35, 48);
    K.wall('mr_nailward', 0, 0, 79, 49, 0.6).wall('mr_crystal_outcrop', 0, 0, 46, 22, 0.55, 1).wall('mr_crystal_outcrop', 47, 0, 50, 9, 0.55, 1).wall('mr_crystal_outcrop', 47, 10, 48, 15, 0.55, 1).wall('mr_crystal_outcrop', 47, 16, 52, 22, 0.55, 1).band('par_ablaq_hall', 1, 78, 48, { dim: 0.45 });   // the rock breaks into the hall raggedly
    K.prop('bgobj/mrb_ward_pylon', 22, 23, { dim: 0.2 }).prop('sf_crystal_outcrop', 38, 23).prop('sx_crystal_shards', 8, 23).prop('sf_ward_broken', 30, 23)
      .prop('sw_crystal_breach', 50, 22).prop('sw_interlace_window', 58, 14).prop('sw_interlace_window', 67, 14).prop('sw_interlace_window', 76, 14).prop('sw_blue_gonfalon', 71.5, 22).prop('sw_crystal_niche', 62.5, 20).prop('sf_halberd_rest', 18, 48).prop('sf_chained_coffer', 70, 48).prop('sf_blue_standard', 52, 48)
      .prop('sw_sigil_shield', 20, 46).prop('sw_sigil_shield', 34, 46).prop('sw_dukes_writ', 62, 46).prop('sf_college_bench', 28, 48).prop('sf_ward_cage', 4, 48).prop('sf_ward_cage', 9, 48).prop('sf_ward_cage', 14, 48);
    lamp(r, K, 'extras/ex_wall_brazier', 26, 46); lamp(r, K, 'extras/ex_wall_brazier', 66, 46); glint(r, 22, 8, 40);
    K.ent('sign', 72, 48, { text: 'THE WARDED GATE. THE RISE WATCH KEEPS IT.' }).ent('sign', 12, 48, { text: 'THE CELLS OF THE RISE WATCH.' });
    K.foe('wardweaver', 32, 23);   // at the pylon
    K.foe('risewarden', 46, 48).foe('risewarden', 24, 48);
    r.scen = { type: 'sigils', title: 'THE WARD OF THE WATCH', text: 'THE WATCH\'S MENHIRS WARD THE WEAVER AT THE PYLON. BREAK ALL THREE, ON THE ROCK AND IN THE HALL, THEN CUT HER DOWN.', note: 'BREAK THE MENHIRS', killNote: 'CUT DOWN THE WEAVER', won: 'THE PYLON IS UNWARDED',
      mark: { kind: 'wardweaver' }, spots: [P(26, 23)], stones: [P(10, 23), P(20, 48), P(66, 48)], ref: 'scenery/sf_ward_menhir', hp: 3, guard: [at('risewarden', 36, 23)],
      pool: ['risewarden', 'risewarden', 'emberadept'], points: [P(14, 48), P(40, 48), P(56, 48)], max: 2, every: 150 };
  },
  // The Great Stair of the Rise: from the lower gate up the hill's flank to the Wardwrights' Yard. Seven flights of
  // uneven length from terrace to terrace cut in the hill's rock and back along its corbel walks, the hill's face behind
  // and the night falling away east; the Watch's post at the foot, the first storm magus alone on the middle terrace,
  // the quarry gallery's door off the fourth walk, a cleft in the sixth, the yard's terrace wall and its flap over the head.
  magesrise_9(r, K) {
    sky(r, K, 'mr_plinth_flags', 'mr_ablaq'); K.air(1, 0, 38, 97).platKind(LAND); r.moon = [0.93, 50];
    K.solid(1, 0, 12, 2).solid(19, 0, 38, 2);                                            // the yard's terrace over the head, its flap open (13..18)
    K.up(4, 97, 11).solid(15, 87, 38, 97);                                               // the foot, and the first terrace on the hill's rock
    K.down(18, 73, 14).solid(1, 73, 17, 74);                                             // back west to the corbel walk
    K.up(3, 72, 16).solid(19, 57, 38, 60).solid(26, 61, 38, 64).solid(32, 65, 38, 68);   // the long flight to the middle terrace
    K.down(22, 44, 13).solid(1, 44, 21, 45);                                             // the quarry's walk
    K.up(6, 43, 12).solid(18, 32, 28, 37).solid(32, 32, 38, 37);                         // the standard's terrace, cleft
    K.down(20, 18, 14).solid(1, 18, 19, 19);                                             // the last walk
    K.up(2, 17, 16).plat(18, 18, 2, RUNG);                                               // the flight to the yard's flap
    night(K, 'par_sil_rise', 'par_sil_domes', { fy: 140, ny: 60 });
    // the hill's face behind the stair, its edge stepping down toward the night; the yard's terrace wall on its corbels over it
    K.wall('mr_crystal_outcrop', 0, 14, 22, 99, 0.66).wall('mr_crystal_outcrop', 23, 30, 28, 99, 0.66).wall('mr_crystal_outcrop', 29, 48, 33, 99, 0.66).wall('mr_crystal_outcrop', 34, 66, 39, 99, 0.66)
      .wall('mr_ablaq', 0, 0, 39, 5, 0.6, 1);
    K.hang('extras/ex_glyph_corbel', 4, 6).hang('extras/ex_glyph_corbel', 24, 6).hang('extras/ex_glyph_corbel', 34, 6);
    K.prop('sf_halberd_rest', 9, 98).prop('sx_slipped_slates', 12, 98).prop('extras/ex_frost_bloom', 6, 98).prop('sf_ward_menhir', 35, 87).prop('sf_college_bench', 24, 87).prop('sf_holed_stone', 8, 73)
      .prop('sf_lamp_pillar', 36, 57).prop('sf_ward_broken', 23, 57).prop('sf_ward_broken', 14, 44).prop('sf_blue_standard', 36, 32).prop('sf_herb_trough', 8, 18).prop('sf_ward_jar', 13, 18).prop('extras/ex_cracked_ward_line', 28, 84)
      .prop('sx_slipped_slates', 22, 32).prop('sf_crystal_outcrop', 26, 32);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 37, 87, { flip: true }); lamp(r, K, 'extras/ex_ward_lamp_bracket', 9, 44); lamp(r, K, 'extras/ex_ward_lamp_bracket', 2, 18); lamp(r, K, 'extras/ex_ward_lamp_bracket', 2, 73);
    K.ent('sign', 17, 87, { text: 'THE GREAT STAIR. THE WARDWRIGHTS\' YARD IS AT ITS HEAD.' }).ent('sign', 11, 44, { text: 'THE QUARRY GALLERY. IT CUTS BACK INTO THE CRAG.' });
    K.foe('risewarden', 30, 87).foe('stormmagus', 28, 57);   // the Watch's post at the foot; the first storm magus alone on the middle terrace
    r.debut = 'stormmagus';
  },
  // The Wardwrights' Yard: where the ward-stones are dressed. Stones on their skids, the bell frame set up for tuning, the
  // cutters' bench and bankers; across the middle of it the stack of ward-blanks waiting for the hoist, its faces cut in
  // steps and walked over, the cutters' tools left on its head. The Great Stair's flap at its east foot, the Bell Tower's door
  // beyond; the terrace by the Ward Tower's door west (it opens over the tower's foot: the short way back to the court).
  magesrise_a(r, K) {
    sky(r, K, 'mr_crystal_gravel', 'mr_ablaq'); K.air(1, 0, 118, 22); trap(r, 93);
    K.solid(1, 17, 14, 22).down(15, 17, 6, 22);                                        // the terrace by the tower door
    K.up(58, 22, 9, 22).solid(67, 14, 77, 22).down(78, 14, 9, 22);                     // the stack of ward-blanks, both its faces cut in steps
    night(K, 'par_sil_bridges', 'par_sil_banners');
    K.wall('mr_ablaq', 0, 0, 5, 24).wall('mr_bell_wall', 108, 0, 119, 24).band('par_wardwright_court', 21, 56, 23, { dim: 0.5 });
    K.prop('bgobj/mrb_bell_frame', 36, 23, { dim: 0.35 }).prop('large/lg_mage_bench', 51, 23, { dim: 0.3 }).prop('sf_crystal_sledge', 104, 23).prop('sf_nail_block', 53, 23).prop('sf_glyph_banker', 89, 23).prop('sf_tessera_tray', 22, 23).prop('sf_slate_rack', 103, 23)
      .prop('sf_plumb_tripod', 47, 23).prop('sf_tuning_forks', 27, 23).prop('sf_cracked_bell', 44, 23).prop('sf_seal_press', 5.5, 17).prop('sx_pried_inlay', 74, 14).prop('sf_ward_jar', 114, 23).prop('sf_seal_press', 69, 14);
    lamp(r, K, 'large/lg_summoning_brazier', 10.5, 17); lamp(r, K, 'extras/ex_ward_lamp_bracket', 110, 23);
    K.ent('sign', 101, 23, { text: 'THE GREAT STAIR IS UNDER THIS FLAP.' }).ent('sign', 12, 17, { text: 'THE WARD TOWER. ITS DOOR OPENS HIGH OVER ITS FOOT.' }).ent('sign', 86, 23, { text: 'THE BELL TOWER IS EAST. WEST OVER THE BLANKS, THE WARD TOWER\'S DOOR.' })
      .ent('vessel', 72, 14, { what: 'life', id: r.id });
    K.foe('risewarden', 24, 23).foe('stormmagus', 52, 23).foe('blinker', 40, 23).foe('emberadept', 74, 14);
    r.calm = [[86, 14, 104, 23], [108, 12, 119, 23]];   // over the flap, where he comes up from the Great Stair; the floor under the Bell Tower's door
  },
  // The Bell Tower: the belfry of the Rise, its bells silenced under the Duke's padlocked chains, round the open pit of
  // its shaft. From the yard's door on the ringing floor up onto the head of the great bell frame (a ringers' cradle hung
  // inside it, under its head), and from wall to wall on the long flights across the pit: back west to the gallery
  // over it, east again to the belfry, and back west under the bells to the bridge's gallery. The wayring's door off the
  // frame's head, the font's off the ringing floor; the ringers' closet's trap drops into the belfry.
  magesrise_b(r, K) {
    B(K, 'mr_plinth_flags', 'mr_ceil_beam_ends', 'mr_ablaq').platKind(LAND); K.air(1, 2, 38, 85);
    K.up(6, 85, 13).plat(19, 36, 73, 'mrp_reading_balcony').solid(37, 73, 38, 74);   // the ringing floor (86) up onto the great frame's head (73)
    hung(K, 26, 31, 79, 'mrp_chain_cradle', 74);                                       // the ringers' cradle under the frame's head: dropped onto
    K.pole(27.1, 28, 62, CHAIN).pole(30.4, 25, 62, CHAIN).plat(27, 30, 62, 'mrp_chain_cradle');   // the tuners' cradle, slung under the upper flight: a level hop off the lower one
    K.down(13, 52, 21).solid(1, 52, 12, 53);                                           // west across the pit to the gallery (52)
    K.up(3, 51, 29).solid(32, 23, 38, 24);                                             // east across it to the belfry (23)
    K.down(27, 15, 8).solid(1, 15, 26, 16);                                            // west under the bells to the bridge's gallery (15)
    K.wall('mr_bell_wall', 0, 0, 39, 99, 0.6).band('par_bell_gallery', 1, 38, 15, { dim: 0.5 });
    for (const y of [30, 44, 60]) course(K, 2, 6, y);   // the shaft's storeys
    K.prop('sw_interlace_window', 8, 38).prop('sw_interlace_window', 22, 56).prop('sw_interlace_window', 30, 38).prop('sw_crystal_niche', 16, 66).prop('sw_glyph_plaque', 35, 66).prop('sw_crystal_niche', 20, 28);
    K.prop('bgobj/mrb_bell_frame', 29, 86, { dim: 0.3 }).prop('large/lg_ward_bell_frame', 12, 15, { dim: 0.2 }).prop('sf_cracked_bell', 10, 86).prop('sf_tuning_forks', 8, 52).prop('sw_silenced_bell', 36.5, 20)
      .prop('extras/ex_chain_scuffs', 3, 80).prop('sx_slipped_slates', 14, 86).prop('sw_interlace_window', 5, 80).prop('sw_interlace_window', 34, 44).prop('sw_interlace_window', 22, 10).prop('sw_silenced_bell', 5.5, 40);
    K.hang('sc_ward_bell', 20, 2).hang('sc_ward_bell', 35, 2).hang('sc_ward_bell', 34, 25);
    lamp(r, K, 'sw_ward_lamp', 3, 86); lamp(r, K, 'sw_ward_lamp', 36, 73, { flip: true }); lamp(r, K, 'sw_ward_lamp', 4, 52); lamp(r, K, 'extras/ex_orb_lantern', 8, 2);
    K.ent('sign', 16, 86, { text: 'THE BELL TOWER. ITS BELLS ARE THE CHAIN DUKE\'S NOW, AND THEY DO NOT RING.' }).ent('chest', 30.5, 79, { item: 'gold', id: r.id }).ent('vessel', 29.5, 62, { what: 'mana', id: r.id });
    K.foe('blindaugur', 7, 52);   // alone on the west gallery, over the pit
    K.foe('emberadept', 26, 73).foe('risewarden', 17, 15);   // up the tower: on the frame's head, and under the bells (the tuners' cradle is too short for any but a caster)
    r.debut = 'blindaugur'; r.calm = [[22, 2, 38, 23], [1, 74, 24, 86]];   // the belfry under the closet's trap; the ringing floor by the yard's door
  },
  // The High Bridge: between the Ward Tower and the Bell Tower under the crown of the Rise, its retaining wall over the
  // deck. A ward-strike blew out its middle span; the wards still hold the fallen stones in the air, and he crosses on
  // them over the drop. The first time over, the keepers of the wards come for him until the bell.
  magesrise_c(r, K) {
    sky(r, K, 'mr_loggia_paving', 'mr_ablaq', 'mr_ceil_star'); K.air(1, 0, 118, 24);
    K.solid(1, 0, 118, 1);                                                                 // the crown's footing over the bridge
    K.solid(1, 15, 43, 16).solid(75, 15, 118, 16);                                         // the deck, either side of the breach
    for (const [a, b] of [[1, 4], [15, 18], [30, 33], [41, 43], [75, 77], [88, 91], [103, 106], [115, 118]]) K.solid(a, 17, b, 24);   // its piers
    K.plat(46, 50, 16, 'mrp_hover_stone_b').plat(54, 56, 13, 'mrp_hover_stone_a').plat(60, 64, 15, 'mrp_hover_stone_b').plat(69, 71, 14, 'mrp_hover_stone_a');   // the held stones, no two alike: a long step down, a high short one, a broad one to fight from, the last
    K.par('par_sil_veil', 0.04, 150, { dim: 0.2 }).par('par_sil_towers', 0.1, -40, { ground: FOG }).par('par_sil_domes', 0.3, -150, { dim: 0.35, ground: FOG });
    K.wall('mr_runic_drum', 0, 0, 3, 24, 0.55).wall('mr_bell_wall', 116, 0, 119, 24, 0.55).wall('mr_ablaq', 0, 0, 119, 7, 0.58, 1);   // the crown's retaining wall
    for (const x of [8, 22, 36, 52, 66, 80, 94, 108]) K.hang('extras/ex_glyph_corbel', x, 8);
    K.prop('bgobj/mrb_blasted_tower', 60, 24, { dim: 0.45 }).prop('sf_ward_broken', 38, 15).prop('sx_slipped_slates', 82, 15).prop('sf_brass_marker', 22, 15).prop('sf_brass_marker', 98, 15).prop('sx_glyph_tile', 9, 15).prop('sx_sunk_bollard', 40, 15).prop('sx_fallen_orb', 110, 15);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 2.8, 15); lamp(r, K, 'extras/ex_ward_lamp_bracket', 116.2, 15, { flip: true });   // on the towers' walls, not over the sky glint(r, 48.5, 17, 22); glint(r, 55.5, 14, 22); glint(r, 62.5, 16, 22); glint(r, 70.5, 15, 22);
    K.ent('sign', 36, 15, { text: 'THE HIGH BRIDGE. THE WARDS STILL HOLD WHAT THE WARD-STRIKE BROKE. STEP FROM STONE TO STONE.' });
    K.foe('stormmagus', 96, 15).foe('blinker', 24, 15).foe('blindaugur', 108, 15);
    r.scen = { type: 'vigil', title: 'THE WARDS BITE', text: 'THE KEEPERS OF THE WARDS COME FOR HIM ON THE BRIDGE. HOLD IT UNTIL THE BELL.', time: 1400, pool: ['blinker', 'stormmagus', 'risewarden'], points: [P(12, 15), P(28, 15), P(86, 15), P(100, 15)], max: 3, every: 95 };
  },
  // The Avenue of Wards: the crown's forecourt, quiet. Up through the Ward Tower's hatch between the ward-pylons that
  // line the walk, up the crown's first terrace to the Wardwright's door; the font through the west door.
  magesrise_d(r, K) {
    sky(r, K, 'mr_ward_circle', 'mr_ablaq'); K.air(1, 0, 38, 22);
    K.solid(34, 20, 38, 22).up(31, 22, 3, 22);                                             // the crown's first terrace
    K.par('par_sil_veil', 0.04, 120, { dim: 0.2 }).par('par_sil_towers', 0.12, 40, { ground: FOG });
    K.wall('mr_runic_drum', 0, 0, 3, 24).wall('mr_ablaq', 36, 0, 39, 24).prop('bgobj/mrb_stone_ring', 18, 23, { dim: 0.5 });
    K.prop('extras/ex_ward_pylon', 8, 23).prop('extras/ex_ward_pylon', 19, 23).prop('extras/ex_ward_pylon', 35, 20).prop('sf_ward_menhir', 13, 23).prop('sf_ward_menhir', 30, 23);
    lamp(r, K, 'extras/ex_wall_brazier', 3, 21); lamp(r, K, 'extras/ex_wall_brazier', 36, 18, { flip: true });
    K.ent('sign', 12, 23, { text: 'THE AVENUE OF WARDS. THE WARDWRIGHT\'S CIRCLE IS ON THE CROWN BEYOND. THE FONT IS WEST.' });
  },
  // The quarry gallery: the cutters' gallery from the Crag's east wall to the Great Stair. Up its cut steps onto the
  // first bench, down into the cutting the middle of it was quarried out to (the hoist's cradle of blanks still hung over
  // its west stair, had off the bench's edge), up out of it onto the second bench and down onto the Great Stair's walk.
  magesrise_o(r, K) {
    K.skin('mr_crystal_outcrop', 'mr_crystal_gravel', undefined, 2, 0.22).fog('#08070f').tone(0.72, STONE, true).platKind('mrp_crystal_ledge');
    K.air(1, 2, 118, 22);
    K.solid(1, 2, 26, 7).solid(27, 2, 48, 6).solid(49, 2, 70, 5).solid(71, 2, 96, 4).solid(97, 2, 118, 3);      // the roof, cut in steps
    K.up(21, 22, 6, 22).solid(27, 17, 42, 22);                                                                // up onto the first bench
    K.down(43, 17, 6, 22).up(63, 22, 6, 22);                                                                  // the cutting, six rows deep, its stairs cut in its faces
    K.solid(69, 17, 95, 22).down(96, 17, 2, 22).solid(98, 19, 118, 22);                                        // the second bench, down to the Great Stair's walk
    hung(K, 44, 49, 13, 'mrp_chain_cradle', 7);                                                              // the hoist's cradle, off the first bench's edge
    K.par('par_sil_crystal_spires', 0.12, 60, { dim: 0.5 });
    // the cutting broke through the hill's back: over it the face is gone, and the Crag's crystal stands off in the dark
    K.wall('mr_crystal_outcrop', 0, 0, 42, 24, 0.55).wall('mr_crystal_outcrop', 69, 0, 119, 24, 0.55).wall('mr_crystal_outcrop', 43, 19, 68, 24, 0.55)
      .wall('mr_crystal_bedrock', 0, 15, 20, 24, 0.5).wall('mr_crystal_bedrock', 21, 10, 42, 24, 0.5).wall('mr_crystal_bedrock', 69, 10, 97, 24, 0.5).wall('mr_crystal_bedrock', 43, 21, 68, 24, 0.5).wall('mr_crystal_bedrock', 98, 12, 119, 24, 0.5)
      .wall('mr_crystal_bedrock', 0, 0, 42, 8, 0.6, 1).wall('mr_crystal_bedrock', 69, 0, 119, 8, 0.6, 1);
    K.prop('sw_crystal_breach', 4, 23).prop('extras/ex_violet_seep', 19, 20).prop('large/lg_crystal_pylon', 61, 23, { dim: 0.2 }).hang('sc_hung_crystal', 7, 8); glint(r, 7, 10.5); glint(r, 4, 22, 24); glint(r, 61, 19, 30);
    K.prop('sf_crystal_sledge', 16, 23).prop('sf_plumb_tripod', 32, 17).prop('sf_glyph_crate', 52, 23).prop('sf_nail_block', 84, 17).prop('sf_slate_rack', 106, 19).prop('sf_crystal_outcrop', 8, 23)
      .prop('sf_crystal_outcrop', 112, 19).prop('sx_crystal_shards', 57, 23).prop('sx_pried_inlay', 60, 23).prop('sf_geode_half', 76, 17).prop('extras/ex_crystal_pillar', 41.5, 17).prop('extras/ex_crystal_pillar', 70, 17);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 12, 23); lamp(r, K, 'extras/ex_ward_lamp_bracket', 55, 23); lamp(r, K, 'extras/ex_ward_lamp_bracket', 104, 19, { flip: true }); glint(r, 41.5, 12, 30); glint(r, 70, 12, 30);
    K.ent('sign', 15, 23, { text: 'THE QUARRY GALLERY. THE GREAT STAIR IS AT ITS HEAD.' }).ent('chest', 46.5, 13, { item: 'gold', id: r.id });
    K.foe('risewarden', 34, 17).foe('wardweaver', 56, 23).foe('emberadept', 80, 17);
  },
  // The ringers' closet off the Wardwright's strongroom: their mantles on the pegs, the Duke's writ, and their trap
  // down into the belfry. Quiet.
  magesrise_p(r, K) {
    r.noGarrison = true;
    B(K, 'mr_ward_circle', 'mr_ceil_coffers', 'mr_ablaq'); K.air(1, 2, 38, 22).solid(1, 2, 38, 9); trap(r, 26);
    back(K, 'mr_ward_plaster', 'par_lattice_screen', 0.6);
    K.prop('sw_mantle_peg', 8, 20.5).prop('sw_mantle_peg', 12, 20.5).prop('sw_mantle_peg', 16, 20.5).prop('sw_dukes_writ', 21, 23).prop('sf_ward_jar', 35, 23).prop('sf_cracked_bell', 34, 23);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 23, 23);
    K.ent('sign', 24, 23, { text: 'THE RINGERS\' TRAP. IT DROPS INTO THE BELFRY.' });
  },
};
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };
const plain = (r, K) => { for (const l of r.links) if (l.dir === 'N' && !l.drop) { const x0 = l.i * 40 + l.hx; for (let y = 2; y <= K.H - 4; y++) for (let x = x0 - 3; x <= x0 + 8; x++) if (r.g[y * r.w + x] === 2) r.set(x, y, 0); ladder(K, x0, K.H - 2); } };
const lowVault = (r, K, y = 9) => { const open = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!open.some((h) => x >= h - 1 && x <= h + 9)) K.solid(x, 2, x, y); };
const cold = (r) => { r.ents = r.ents.filter((e) => e.type !== 'candle'); };   // no warm flame in the Rise: the plan's candles go, its lamps come
const DRESS = {
  save: (K, r) => { cold(r); lowVault(r, K, 9); plain(r, K); back(B(K, 'mr_ward_circle', 'mr_ceil_coffers').platKind(LAND), 'mr_ward_plaster', 'par_glyph_hall', 0.6).prop('extras/ex_dado_skirting', 20, 23).prop('sf_ward_jar', 8, 23).prop('sw_glyph_plaque', 31, 23);
    lamp(r, K, 'extras/ex_ward_lamp_bracket', 13, 23); lamp(r, K, 'extras/ex_ward_lamp_bracket', 26, 23, { flip: true }); },
  warp: (K, r) => { cold(r); lowVault(r, K, 8); plain(r, K); back(B(K, 'mr_glyph_threshold', 'mr_ceil_orb_vault', 'mr_ablaq').platKind(LAND), 'mr_nailward', r.id === 'magesrise_g' ? 'par_tower_feet' : 'par_stone_terrace', 0.6)
    .prop('sf_ward_menhir', 9, 23).prop('extras/ex_sigil_inlay', 30, 14); lamp(r, K, 'sw_ward_lamp', 14, 23); },
  relic: (K, r) => { cold(r); plain(r, K); back(B(K, 'mr_ward_circle', 'mr_ceil_orb_vault', 'mr_nailward').platKind(LAND), 'mr_nailward', 'par_lattice_screen', 0.6)
    .prop('large/lg_chained_grimoire', 9, 23).prop('large/lg_scrying_basin', 30, 23).prop('sw_dukes_writ', 14, 23).prop('sw_rune_calendar', 26, 15).prop('sf_chained_coffer', 35, 23).prop('extras/ex_sigil_inlay', 19.5, 12);
    lamp(r, K, 'sc_orb_lamp', 19.5, 2); },
  secret: (K, r) => { if (r.gate !== 'high') lowVault(r, K, 11); back(B(K, 'mr_crystal_bedrock', 'mr_ceil_star', 'mr_ablaq').platKind(LAND), r.gate === 'gaol' ? 'mr_chain_sealed' : r.gate === 'slide' ? 'mr_crystal_outcrop' : 'mr_interlace', r.gate === 'gaol' ? 'par_ward_gates' : 'par_crystal_outcrop', 0.6)
    .prop(r.gate === 'slide' ? 'sf_geode_half' : 'sf_chained_coffer', r.side === 'W' ? 30 : 9, 23).prop(r.gate === 'fake' ? 'sw_crystal_niche' : 'sw_glyph_plaque', r.side === 'W' ? 24 : 15, 23); glint(r, r.side === 'W' ? 32 : 6, 21, 26); },
  vest: (K, r) => (cold(r), lowVault(r, K, r.links.some((l) => l.f < 20) ? 5 : 9), steps(r, K), plain(r, K), back(B(K, 'mr_glyph_threshold', 'mr_ceil_coffers', 'mr_ablaq').platKind(LAND), 'mr_ablaq', 'par_ablaq_hall', undefined, K.W, K.H)
    .prop('sf_chain_pier', 30, K.H - 2).prop('sf_chain_pier', 50, K.H - 2, { flip: true }).prop('sf_halberd_rest', 12, K.H - 2).prop('sw_sigil_shield', 40, 17).prop('sw_blue_gonfalon', 22, 17), lamp(r, K, 'extras/ex_ward_lamp_bracket', K.W - 26, K.H - 2)),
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
