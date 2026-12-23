// The Armoury, room by room: the garrison's arsenal, between the Laboratory and the Menagerie. He comes into it by
// FALLING (the Grave Dive breaks the magazine floor under the Laboratory's door), into the guardroom by the gate, and
// it is read as the garrison worked it: the arms gallery where its weapons hang in their bays, the drill hall under its
// gallery, the long proving range with its butts, the forge under the range, the winding house and the hoist shaft where
// the siege tower was lifted to the upper floors, the armour hall in two tiers, the harness room where the Wall Kick
// lies, the hoarding along the top of the curtain (the Conservatory's shaft opens off it), and the muster hall where the
// Twin Castellans keep the long floor. Its ways up are stone stairs that turn back at landings, a hoist cage on its
// chains, and two smooth wells that only the Wall Kick climbs: the powder hoist from the arms gallery to the castellans'
// passage (the short way back to the lords from the gate's font), and the postern's chimney to the gatekeeper's loft.
// Its ways down are traps: the range house into the drill hall, the harness room into the range, the castellans'
// passage down the powder hoist. Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/ARMOURY_ART.md,
// ARMOURY_CATALOG.md (assets/armoury/).
import { TILE, ROOMS } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, link, AREA, CastleRoom, occ, K as cell, cellsOf } from '../castle.js';
import { kit } from '../areakit.js';
import { stairKit } from '../stairs.js';
import { stormSky } from '../castlesky.js';

const STONE = ['#b9c4d6', '#8f98b5', '#6a7095', '#353558', '#24223f'];   // the stairs' treads and strings: blue-grey ashlar
const OAK = ['#b3824a', '#8a5a30', '#653c22', '#45271a', '#2b1814'];      // a timber room's flights
const POST = ['#2b1814', '#8a5a30', '#653c22', '#2b1814'], LIP = 'shieldblock';
const A = (K, floor = 'flagstones', ceil = 'groin_vault', fill = 'ashlar_blue', tones = STONE) => K.skin(fill, floor, ceil, 2, 0.28).fog('#0a0b12').tone(0.7, tones);
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const trap = (r, x0, kind = 'platedeck') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
// A stair (src/stairs.js plans it: flights that turn back at landings) from the floor of row f up to row `to`, inside
// columns lo..hi, its last flight landing where ok(column, direction) says. Returns its head { c, d, y }.
const KITS = new WeakMap(), sk = (r) => { let s = KITS.get(r); if (!s) KITS.set(r, (s = stairKit(r))); return s; };
function stair(r, f, to, lo, hi, ok, o = {}) {
  const S = sk(r), q = S.plan(f, f - to, lo, hi, ok, { flights: [2, 3, 1, 4], nmin: 4, nmax: 12, ...o });
  if (!q) { (r.unstaired = r.unstaired || []).push(`${f}->${to} in ${lo}..${hi}`); return null; }
  return S.build(q, { post: (x, y0, y1) => (r.poles = r.poles || []).push({ x: x * TILE + 6, y0: y0 * TILE + 6, y1: y1 * TILE, c: POST }) });
}
// up to a hatch six wide from x0 in the vault: a stair from the floor of row f to the hatch's lip at row 2
function hatchUp(r, K, x0, f, lo, hi, o) {
  K.air(x0, 0, x0 + 5, 1);
  const e = stair(r, f, 2, lo, hi, (c) => c >= x0 + 1 && c <= x0 + 4, o);
  if (e) K.plat(Math.max(x0, Math.min(e.c, e.c + e.d)), Math.min(x0 + 5, Math.max(e.c, e.c + e.d)), 2, LIP);
  return e;
}
// a smooth well six wide from x0 under a hatch in the vault, its iron-cased walls down to row y: nothing to stand on in
// it, so only the Wall Kick climbs it (he jumps into its mouth from the floor under it and kicks from wall to wall)
// a stair in the east bay up to a hatch over x 23..28: its first flight climbs to a landing against the end wall (so no
// way runs on under it), the second turns back up under the hatch to its lip
const bayStair = (K) => K.air(23, 0, 28, 1).up(26, 22, 10).plat(36, 38, 13, 'platedeck').down(25, 2, 11).plat(23, 24, 2, LIP);
const well = (K, x0, y) => K.solid(x0 - 2, 2, x0 - 1, y).solid(x0 + 6, 2, x0 + 7, y).wall('iron_plate', x0, 0, x0 + 5, y, 0.62);

const ROOM = {
  // ARRIVE, REST. The Guardroom: the first room past the fall, where the gate's watch slept. The font by the west wall,
  // the bunks under the low end of the vault, and the stair up to the trap of the arms gallery. Nothing waits here: the
  // fall is enough.
  armoury_41(r, K) {
    A(K, 'flagstones', 'joists_boards', 'ashlar_blue'); K.air(1, 2, 38, 22).solid(1, 2, 9, 7).solid(36, 2, 38, 6);
    bayStair(K);
    K.wall('ashlar_blue', 0, 0, 39, 24, 0.7).band('barrack_rafters', 1, 38, 23, { dim: 0.45 });
    K.prop('large/bunks_stacked', 16, 23, { dim: 0.1 }).prop('extras/ex_forge_torch', 3, 18).prop('roll_board', 10.5, 23).prop('extras/ex_iron_skirting', 24, 23).prop('gambeson_hook', 37, 18)
      .prop('extras/ex_lamp_oil_stain', 30, 23);
    K.candles(23, 10, 37);
    K.ent('save', 6, 23, { id: r.id });
  },
  // DEVELOP. The Arms Gallery: three screens of bays, every bay racked with its kind (blades, axes, polearms, bows),
  // the garrison's whole arsenal hung where a man could take it down at the alarm. Under the low west vault the gate's
  // wayring; the trap up from the guardroom; a loft on the great two-storey rack with the quartermaster's chest; the trap
  // down onto the drill hall's gallery; and at the east end the mouth of the powder hoist, a smooth iron well up into the
  // vault that no stair reaches (the Wall Kick's). One of the racks is not a rack: the first of them, alone.
  armoury_4b(r, K) {
    A(K, 'slate_checker', 'coffered_timber', 'rack_panel'); K.air(1, 2, 118, 22).solid(1, 2, 12, 8);
    K.up(31, 22, 8).plat(39, 50, 15, 'armshelf');   // the rack loft, a flight up its west end
    well(K, 97, 15);
    K.wall('rack_panel', 0, 0, 119, 24, 0.7).band('arms_bays', 13, 118, 23, { dim: 0.45 }).band('shield_boards', 1, 12, 23, { dim: 0.5 });
    K.prop('large/rack_two_storey', 45, 23, { dim: 0.1 }).prop('bgobj/polearmwall', 70, 23, { dim: 0.25 }).prop('bgobj/lancerack', 88, 23, { dim: 0.25 }).prop('sword_barrel', 15, 23).prop('halberd_stand', 52, 23)
      .prop('lance_stand', 64, 23).prop('large/arms_chest_vault', 110, 23).prop('mace_hang', 80, 18).prop('practice_bows', 25, 18).prop('extras/ex_rust_bloom', 94, 12).prop('extras/ex_chalk_pattern', 58, 17)
      .hang('large/sword_rack_chained', 64, 2).hang('quiver_bar', 22, 9);
    K.candles(23, 12, 35, 76, 106);
    K.ent('warp', 6, 23, { id: r.id });
    K.ent('chest', 48, 15, { item: 'arms', id: r.id });
    K.foe('weaponrack', 58, 23);   // among the real racks, alone: the first
    K.foe('bonespear', 84, 23).foe('bonespear', 88, 23).foe('squire', 92, 23);
    r.debut = 'weaponrack';
    r.calm = [[94, 2, 106, 23], [107, 2, 118, 23]];   // under the powder hoist, where he comes down it; the door from the range
  },
  // SET PIECE, a hall of two tiers. The Drill Hall: the sanded floor where the garrison drilled, under a stone gallery
  // that runs two thirds of its length on arches (the guardroom's door and the arms gallery's trap open on it); its east
  // end stands open to the vault over the quintain and the old trebuchet, and the gallery's stair comes down there. The
  // range house's trap drops into that open end. West on the drill floor, the passage to the Foundry (a wall of cold
  // light); east, the forge. The squires still drill on the sand; an axe knight keeps the gallery, the first of them.
  armoury_42(r, K) {
    A(K, 'drill_yard', 'iron_jack_arch', 'ashlar_blue'); K.air(1, 2, 118, 47);
    K.solid(1, 23, 44, 24).plat(45, 80, 23, 'lancebridge');   // the gallery: stone on its arches, then the timber walk to its stair
    hatchUp(r, K, 17, 23, 6, 42, { keep: [[1, 17, 5, 22]], flights: [2, 3] });
    stair(r, 48, 23, 81, 95, (c, d) => d < 0 && c === 80, { flights: [2, 3] });
    for (const x of [52, 64, 76]) K.pole(x + 0.1, 24, 48, POST);
    K.wall('ashlar_blue', 0, 0, 119, 49, 0.7).wall('masons_marks', 1, 25, 80, 48, 0.62).band('banner_gallery', 1, 80, 22, { dim: 0.45 }).band('far_colonnade', 81, 118, 48, { dim: 0.42 }).band('knight_frieze', 1, 80, 48, { dim: 0.48 });
    K.prop('bgobj/trebuchet', 104, 48, { dim: 0.3 }).prop('large/quintain_yard', 60, 48).prop('large/pell_row', 32, 48).prop('spar_dummy', 14, 48).prop('hay_bale', 72, 48).prop('war_drum', 8, 23).prop('pennant_stand', 38, 23)
      .prop('extras/ex_sledge_drag', 92, 48).prop('extras/ex_iron_door_frame', 112, 48, { dim: 0.2 }).prop('tent_pegs', 46, 48);
    K.hang('large/wheel_chandelier', 100, 2).hang('large/banner_blue_long', 112, 2);
    K.candles(23, 30, 42); K.candles(48, 6, 44, 84, 114);
    K.foe('axeknight', 70, 23);   // on the timber walk, alone
    K.foe('squire', 52, 48).foe('squire', 53.5, 48).foe('squire', 56, 48).foe('bonespear', 24, 48);
    r.debut = 'axeknight';
    r.calm = [[90, 30, 110, 48]];   // where he lands from the range house
  },
  // The Proving Range: five screens. The range house at the west end under its low vault (the trap there drops into
  // the drill hall), the firing step, the long range with the spectators' gallery over it on posts (the harness room's
  // trap drops onto it; the forge's trap is under it), and at the far end the butts on their bank, the butt-keeper's
  // stair up to the winding house behind them. Arbalest knights shoot from the butts, the first of them; javelin men
  // on the gallery.
  armoury_43(r, K) {
    A(K, 'herringbone_brick', 'joists_boards', 'masons_marks'); K.air(1, 2, 198, 22).solid(1, 2, 37, 9);
    K.up(38, 22, 3, 22).solid(41, 20, 50, 22).down(51, 20, 3, 22);   // the firing step
    K.up(60, 22, 10).plat(70, 150, 13, 'lancebridge');   // the spectators' gallery and its flight
    for (const x of [82, 98, 114, 130, 146]) K.pole(x + 0.2, 14, 23, POST);
    K.up(155, 22, 5, 22).solid(160, 18, 170, 22).down(171, 18, 5, 22);   // the butts' bank
    hatchUp(r, K, 177, 23, 176, 197, { keep: [[193, 17, 198, 22]], flights: [2, 3] });
    trap(r, 17); trap(r, 70);
    K.wall('masons_marks', 0, 0, 199, 24, 0.7).wall('oak_strap', 1, 10, 37, 22, 0.6).band('slit_curtain', 38, 198, 23, { dim: 0.45 }).band('bow_racks', 1, 37, 23, { dim: 0.5 });
    K.prop('large/great_ballista', 46, 20).prop('large/arrow_cart', 24, 23).prop('bolt_crates', 8, 23).prop('large/pell_row', 120, 23).prop('pell_post', 92, 23).prop('spar_dummy', 104, 23)
      .prop('large/weapon_gibbet', 165, 18).prop('hay_bale', 162, 18).prop('hay_bale', 168, 18).prop('signal_horn', 34, 17).prop('extras/ex_whetstone_grit', 140, 23).prop('large/shot_and_mortar', 185, 23, { dim: 0.1 });
    K.hang('large/pennon_row', 110, 2).hang('quiver_bar', 6, 10);
    K.candles(23, 12, 30, 58, 90, 134, 152); K.candles(13, 80, 120);
    K.foe('crossbowman', 164, 18);   // on the butts, alone: the first
    K.foe('javelineer', 128, 13).foe('javelineer', 134, 13).foe('javelineer', 140, 13).foe('shieldknight', 112, 23).foe('shieldknight', 80, 23).foe('weaponrack', 122, 23);   // (the store's spearman and rack among them)
    r.debut = 'crossbowman';
    r.calm = [[88, 2, 122, 13], [24, 2, 54, 23]];   // where he lands on the gallery from the harness room; the forge's trap and the firing step
  },
  // SET PIECE. The Forge: a low smithy and a tall hearth hall, not the drill hall again. West, the charcoal loft (one
  // flight up its back wall to the range's trap) over the smithy's vault: the stove, the drop hammer, the anvils, the
  // drill hall's door. East, the hearth hall open to the roof: the great hearth under its hood, the charging gantry
  // crossing high to the font's door, and one long flight down from the loft's end onto the hearth's dais. Furnace
  // walkers keep the fires, the first of them. The first time he comes, the fires are out and the dark comes up out of
  // the cinders: kindle the forge.
  armoury_4c(r, K) {
    A(K, 'forge_floor', 'sooty_rafters', 'sooty_brick', OAK); K.air(1, 2, 118, 47);
    K.solid(1, 23, 70, 27).solid(106, 23, 118, 24);   // the charcoal loft over the smithy's vault; the font's landing
    K.air(29, 0, 34, 1).up(12, 22, 21).plat(33, 34, 2);   // one flight up the loft's back wall to the range's trap
    // the hearth hall, open to the roof: the charging gantry from the loft's end to the font's door; one long flight
    // down from the loft's end onto the hearth's dais (a slab over the floor, so its foot stands over a drop), and a
    // short one from the dais down to the floor
    K.down(71, 23, 20).plat(72, 105, 23, 'ingots').plat(91, 98, 43, 'platedeck').down(99, 43, 5);
    K.wall('sooty_brick', 0, 0, 119, 49, 0.7).wall('forge_banded', 1, 28, 70, 48, 0.62).band('cask_vault', 1, 70, 22, { dim: 0.48 }).band('forge_row', 1, 70, 47, { dim: 0.42 }).band('chain_pulleys', 71, 118, 47, { dim: 0.45 });
    K.prop('large/forge_hearth', 112, 48).prop('bgobj/forgehood', 112, 39, { dim: 0.2 }).prop('large/drop_hammer', 60, 48).prop('large/anvil_pair', 20, 48).prop('large/stove_cauldron', 38, 48)
      .prop('large/quench_trough', 82, 48).prop('bgobj/bellows', 105, 48, { dim: 0.3 }).prop('bgobj/ingotgantry', 88, 22, { dim: 0.3 })
      .prop('charcoal_heap', 6, 23).prop('charcoal_heap', 50, 23).prop('forge_bellows', 64, 23).prop('ingot_stack', 94, 48).prop('slack_tub', 30, 48).prop('extras/ex_soot_licks', 40, 38).prop('extras/ex_spark_fan', 20, 48)
      .prop('extras/ex_cracked_flag', 52, 48).prop('tongs_rack', 8, 44).prop('file_rack', 56, 18);
    K.hang('large/hung_brazier', 84, 2).hang('large/rafter_gear', 104, 2);
    K.candles(23, 40, 66, 110); K.candles(48, 17, 76);
    K.ent('chest', 108, 48, { item: 'gold', id: r.id });
    K.ent('brazier', 14, 48, { kindle: true }).ent('brazier', 68, 48, { kindle: true }).ent('brazier', 60, 23, { kindle: true });
    K.foe('furnace', 44, 48);   // at the smithy's stove, alone: the first
    K.foe('squire', 44, 23).foe('squire', 46, 23).foe('bonespear', 88, 48);
    r.debut = 'furnace';
    r.calm = [[54, 14, 66, 23]];   // a breath by the loft's brazier
    r.scen = { type: 'kindle', title: 'THE COLD FORGE', text: 'THE FORGE IS COLD, AND THE DARK COMES UP OUT OF THE CINDERS. KINDLE EVERY BRAZIER.', note: 'KINDLE THE BRAZIERS', won: 'THE FORGE BURNS AGAIN',
      pool: ['squire', 'bonespear', 'squire'], max: 3, every: 120 };
  },

  // The Winding House: the great windlass that wound the hoist, its counterweight hung under the vault, a raised
  // winding floor round the drum. The trap up from the butts; west the hoist shaft, east the postern. A halberdier on
  // the winding floor, the first of them.
  armoury_44(r, K) {
    A(K, 'plank_floor', 'sooty_rafters', 'oak_strap', OAK); K.air(1, 2, 38, 22).solid(1, 2, 6, 6);
    K.up(24, 22, 2, 22).solid(26, 21, 31, 22).down(32, 21, 2, 22);
    K.wall('oak_strap', 0, 0, 39, 24, 0.7).band('crane_scaffold', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/jibhoist', 28.5, 21, { dim: 0.2 }).prop('rope_coil', 10, 23).prop('extras/ex_crane_cresset', 8, 17).prop('extras/ex_oak_corbel', 35, 14);
    K.hang('large/weight_rig', 12, 2);
    K.candles(23, 22, 36);
    K.foe('halberdier', 18, 23);
    r.calm = [[29, 2, 38, 23]];   // the door from the postern
    r.debut = 'halberdier';
  },
  // The Bowyer's Store: a wrong turn that pays, and the way to the postern. Bows and bolts in their racks, the bolt
  // cart, one long flight up along the racks to the postern's trap.
  armoury_45(r, K) {
    A(K, 'plank_floor', 'joists_boards', 'oak_strap', OAK); K.air(1, 2, 38, 22).solid(36, 2, 38, 6);
    K.air(29, 0, 34, 1).up(13, 22, 21).plat(34, 35, 2);   // one long flight up along the racks to the hatch: its floor ends at the end wall
    K.wall('oak_strap', 0, 0, 39, 24, 0.7).band('bow_racks', 1, 38, 23, { dim: 0.45 });
    K.prop('bolt_crates', 15, 23).prop('practice_bows', 12, 18).prop('arrowhead_rack', 6, 18).prop('quiver_bar', 14, 9, { at: 'top' }).prop('extras/ex_lamp_oil_stain', 30, 23);
    K.candles(23, 4);
    K.ent('chest', 8, 23, { item: 'gold', id: r.id });
    K.foe('weaponrack', 25, 23);
    r.calm = [[1, 2, 9, 23], [18, 2, 38, 23]];   // the door from the range, the hatch from the postern and the flight under it
  },
  // The Postern: two storeys over the gate to the Menagerie (a chasm only the Briar Grapple crosses). A tall pier
  // stands off the east wall; between them a smooth chimney goes up to the gatekeeper's loft over the pier's head, the
  // loft's chest in sight from the gate floor and out of reach of anything but the Wall Kick. Burning skulls in the air.
  armoury_47(r, K) {
    A(K, 'flagstones', 'groin_vault', 'rough_rubble'); K.air(1, 2, 38, 47);
    K.solid(28, 8, 30, 38).solid(1, 10, 27, 11);   // the pier, the loft over the gate hall
    K.wall('rough_rubble', 0, 0, 39, 49, 0.72).wall('iron_plate', 31, 2, 38, 40, 0.62).band('portcullis_teeth', 1, 27, 48, { dim: 0.45 }).band('tower_skyline', 1, 27, 9, { dim: 0.5 });
    K.prop('large/halberd_doorframe', 34, 48, { dim: 0.2 }).prop('saddle_rack', 8, 48).prop('bridle_rack', 14, 12, { at: 'top' }).prop('stirrup_hooks', 22, 44).prop('horseshoe_wall', 4, 6).prop('wanted_notice', 12, 44);
    K.hang('large/cage_skeleton', 20, 12);
    K.candles(48, 4, 26); K.candles(10, 6);
    K.ent('chest', 8, 10, { item: 'arms', id: r.id, far: true });   // the gatekeeper's: the Wall Kick's
    K.foe('emberskull', 14, 30).foe('emberskull', 22, 22);
    r.debut = 'emberskull';
  },
  // SET PIECE, the wing's shaft. The Hoist Shaft: three storeys round the siege tower, hauled halfway up on its hoist
  // cage. The stair comes up from the winding house's door to the west landing, the cage's deck joins it to the east
  // landing (the barred cell), and a stair climbs each side of the tower to the top landings: west to the hoarding,
  // east to a cell whose prize lies high. Burning skulls in the well of it, the first of them in the castle's air; a
  // halberdier on each landing. The first time he climbs it, the alarm: ring the war-bells before the hour.
  armoury_46(r, K) {
    A(K, 'iron_deck', 'iron_jack_arch', 'ashlar_blue'); K.air(1, 2, 38, 72);
    K.solid(1, 48, 7, 49).solid(32, 48, 38, 49).plat(8, 31, 48, 'platedeck');   // the landings at the middle doors; the hoist cage's deck between them
    K.solid(1, 23, 7, 24).solid(32, 23, 38, 24);   // the top landings
    // up from the winding house's door: a flight onto the footing (a pier of masonry to the floor, so nothing runs on
    // under the flight), back east to a landing, west to the armour hall's door; from the hoist deck, a flight west to
    // a landing and one back east to the gallery across the shaft's head, between the two top doors
    K.solid(1, 62, 9, 72).down(10, 62, 11).up(10, 61, 7).plat(17, 19, 55, 'platedeck').down(10, 48, 7);
    K.down(17, 36, 12).plat(13, 16, 36, 'platedeck').up(17, 35, 13).plat(8, 31, 23, 'platedeck');
    K.wall('ashlar_blue', 0, 0, 39, 74, 0.7).band('chain_pulleys', 1, 38, 72, { dim: 0.42 }).band('hoarding_gallery', 1, 38, 47, { dim: 0.45 }).band('slit_curtain', 1, 38, 22, { dim: 0.48 });
    K.prop('bgobj/siegetower', 19.5, 48, { dim: 0.15 }).prop('large/gallows_bell', 26, 73).prop('rope_coil', 33, 73).prop('extras/ex_crane_cresset', 35, 41).prop('extras/ex_crane_cresset', 4, 16);
    K.candles(73, 22, 31); K.candles(48, 3, 36); K.candles(23, 3, 36);
    K.foe('emberskull', 20, 60).foe('emberskull', 12, 30).foe('halberdier', 22, 48).foe('halberdier', 26, 23);   // on the hoarding and the gallery deck, clear of the doors' pockets
    r.debut = 'emberskull';
    r.calm = [[24, 66, 38, 73]];
    const bell = (x, y, ref = 'scenery/bell_pull') => ({ x: x * TILE + 8, y: y * TILE, ref }), H = (x, y) => ({ kind: 'halberdier', x: x * TILE + 8, y: y * TILE });
    r.scen = { type: 'toll', title: 'THE ALARM', text: 'THE WAR-BELLS ARE SILENT, AND THE WALLS ARE TAKEN. RING EVERY ONE BEFORE THE HOUR.', note: 'RING THE WAR-BELLS', won: 'THE ALARM IS RUNG', lateTitle: 'THE HOUR IS STRUCK',
      bells: [bell(26, 73, 'large/gallows_bell'), bell(36, 48), bell(3, 23), bell(36, 23)], time: 1900,
      pool: ['halberdier', 'squire', 'halberdier'], points: [P(10, 73), P(4, 48), P(20, 48), P(35, 48), P(4, 23), P(35, 23)], max: 3, every: 130, late: [H(10, 73), H(20, 48), H(4, 23), H(35, 23)] };
  },
  // A HALL IN TWO TIERS. The Armour Hall: suits of plate stand in their niches along the floor; over them, on corbels,
  // the upper tier where the helms are kept, a flight up each end and the stair to the hoarding's trap from its middle.
  // The harness room's trap is in the floor under the upper tier. Hollow harness stand among the empty suits, the first
  // alone; a great knight keeps the far end.
  armoury_48(r, K) {
    A(K, 'slate_checker', 'coffered_timber', 'shield_frieze'); K.air(1, 2, 118, 22);
    K.solid(34, 13, 86, 14).up(24, 22, 10).down(87, 13, 10);   // the upper tier and its two flights
    hatchUp(r, K, 50, 13, 36, 84, { flights: [1, 2], nmin: 4 });
    trap(r, 57);
    K.wall('shield_frieze', 0, 0, 119, 24, 0.7).band('armour_niches', 1, 118, 23, { dim: 0.45 }).band('tapestries', 34, 86, 12, { dim: 0.5 });
    K.prop('large/plate_niche', 40, 23).prop('large/plate_niche', 76, 23).prop('large/polish_frame', 12, 23).prop('large/helm_niches', 70, 9).prop('extras/ex_armour_peg_post', 104, 23)
      .prop('armour_pegs', 60, 19).prop('hung_cuirass', 96, 8, { at: 'top' }).prop('extras/ex_boss_newel', 33.5, 13);
    K.hang('large/armour_line', 18, 2).hang('large/armour_line', 100, 2);
    K.candles(23, 6, 50, 90, 114); K.candles(13, 40, 80);
    K.foe('hollowplate', 56, 23);   // among the suits, alone: the first
    K.foe('shieldknight', 44, 13).foe('greatknight', 100, 23);
    r.debut = 'hollowplate';
  },
  // The Hoarding: the timber gallery along the top of the curtain, slits on the field, the drum tower's base to climb
  // over. West, the Conservatory's shaft (smooth: the Wall Kick's); east, the head of the hoist; the trap in the floor
  // to the armour hall's upper tier. On a corbel by the slits, out of the way, an archer's purse.
  armoury_49(r, K) {
    A(K, 'plank_floor', 'sooty_rafters', 'ashlar_blue', OAK); K.air(1, 2, 118, 22).solid(1, 2, 24, 8);
    K.up(62, 22, 4, 22).solid(66, 19, 80, 22).down(81, 19, 4, 22);
    K.plat(100, 104, 15, 'merlon');
    trap(r, 50, 'strapdeck');
    K.wall('ashlar_blue', 0, 0, 119, 24, 0.7).band('hoarding_gallery', 25, 118, 23, { dim: 0.45 }).band('slit_curtain', 1, 24, 23, { dim: 0.5 });
    K.prop('bgobj/slittower', 73, 19, { dim: 0.25 }).prop('large/stone_lion', 92, 23).prop('greek_fire', 30, 23).prop('stone_net', 40, 2, { at: 'top' }).prop('extras/ex_oak_corbel', 102, 15);
    K.candles(23, 28, 58, 112);
    K.ent('chest', 102, 15, { item: 'gold', id: r.id });
    K.foe('crossbowman', 74, 19).foe('javelineer', 40, 23).foe('bannerknight', 96, 23);
  },
  // The Harness Room: where the castellans' harness was made and kept: a suit half built on its scaffold, the polishing
  // frame, barding on its stand. The stair up to the armour hall; west, the Wall Kick's cell; in the floor, the trap
  // down onto the range's gallery: the short way back once it is his. A flail knight keeps it, the first of them.
  armoury_4a(r, K) {
    A(K, 'flagstones', 'coffered_timber', 'mail_curtain'); K.air(1, 2, 78, 22).solid(56, 2, 78, 7);
    hatchUp(r, K, 17, 23, 6, 40, { keep: [[1, 17, 5, 22]], flights: [2, 3] });
    trap(r, 60);
    K.wall('mail_curtain', 0, 0, 79, 24, 0.7).band('trophy_wall', 1, 78, 23, { dim: 0.45 });
    K.prop('large/scaffold_suit', 46, 23).prop('large/barding_stand', 72, 23).prop('large/sword_jig', 30, 23).prop('extras/ex_chalk_pattern', 58, 16).prop('file_rack', 38, 18);
    K.candles(23, 8, 54);
    K.foe('flailknight', 52, 23).foe('hollowplate', 70, 23);
    r.debut = 'flailknight';
  },
  // The Castellans' Passage: the guard post on the way to the muster hall, the head of the powder hoist in its floor
  // (a trap, the short way down to the gate; with the Wall Kick, the short way back up from it).
  armoury_4d(r, K) {
    A(K, 'slate_checker', 'groin_vault', 'shield_frieze'); K.air(1, 2, 38, 22).solid(1, 2, 38, 6);
    trap(r, 17);
    K.wall('shield_frieze', 0, 0, 39, 24, 0.7).band('knight_frieze', 1, 38, 23, { dim: 0.45 });
    K.prop('large/hoist_rig', 19.5, 7, { at: 'top', dim: 0.1 }).prop('greek_fire', 12, 23).prop('greek_fire', 28, 23).prop('extras/ex_forge_torch', 4, 18).prop('extras/ex_forge_torch', 35, 18);
    K.foe('bonesabre', 14, 23).foe('bonesabre', 16, 23).foe('bonesabre', 18, 23);   // a knot between the doors' calm
    r.calm = [[23, 2, 38, 23], [1, 2, 13, 23]];   // the door from the armour hall; the door from the muster hall
  },
  // The calm before the lords. The Muster Hall: two storeys, the company's standards on their dais, the founder on
  // his horse in marble; the grand stair up to the landing before the dread door, the font beside it. West on the floor,
  // the wayring. Nothing lives here.
  armoury_4e(r, K) {
    A(K, 'slate_checker', 'groin_vault', 'shield_frieze'); K.air(1, 2, 78, 47);
    K.solid(1, 23, 34, 24);
    // the stair to the lords' door: west onto a pier (the hall's floor ends at it, so the flight is walked up, never
    // under), east to a landing, west to the upper floor
    K.solid(36, 38, 41, 47).down(42, 38, 10).up(42, 37, 4).plat(46, 49, 34, 'platedeck').down(35, 23, 11);
    // the warp room's end of the hall, under the upper floor: dropped into off the pier, or by a trap in the upper floor
    // whose own stair climbs back to it (a flight west to a landing, a flight east to the trap's lip)
    K.air(25, 24, 32, 24).air(27, 23, 32, 23).plat(27, 32, 23, 'platedeck').down(18, 37, 11).plat(15, 17, 37, 'platedeck').up(18, 36, 10).plat(28, 32, 27, LIP);
    K.wall('shield_frieze', 0, 0, 79, 49, 0.7).band('lancet_windows', 1, 78, 22, { dim: 0.42 }).band('banner_gallery', 1, 78, 47, { dim: 0.45 });
    K.prop('large/knight_statue', 32, 48).prop('large/dais_standard', 20, 23).prop('large/stone_lion', 6, 48).prop('large/battle_map_table', 60, 48).prop('bgobj/greatwindow', 56, 40, { dim: 0.3 })
      .prop('large/company_banner_wall', 10, 40);
    K.hang('large/wheel_chandelier', 56, 2);
    K.candles(23, 16, 20); K.candles(48, 14, 74);
    K.ent('save', 12, 23, { id: r.id });
  },
  // The Powder Hoist: the well the powder came up by, from the arms gallery to the castellans' passage; a loading
  // chamber half way where the kegs were shifted. Smooth all the way: he falls down it from the passage, and only
  // the Wall Kick brings him up it.
  armoury_hoist(r, K) {
    A(K, 'iron_deck', 'iron_jack_arch', 'iron_plate'); K.air(11, 15, 28, 22).air(17, 2, 22, 14);
    trap(r, 17);
    K.wall('iron_plate', 0, 0, 39, 24, 0.62).band('cask_vault', 11, 28, 23, { dim: 0.45 });
    K.prop('greek_fire', 13, 23).prop('greek_fire', 26, 23).prop('extras/ex_forge_torch', 12.5, 19);
    r.noGarrison = true;
  },
};
// The small rooms the plan fills itself (the magazine of the dive, a font, a wayring, a relic's cell, a secret, the
// castellans' long floor): their own layout, in the armoury's stone.
const DRESS = {
  vest: (K) => A(K, 'iron_deck', 'iron_jack_arch', 'ashlar_blue').wall('ashlar_blue', 0, 0, K.W - 1, K.H - 1, 0.7).band('cask_vault', 1, K.W - 2, 23, { dim: 0.45 }).band('shield_boards', 1, K.W - 2, 48, { dim: 0.45 })
    .prop('greek_fire', 8, 23).prop('greek_fire', 31, 23).prop('large/shot_and_mortar', 8, 48),
  save: (K) => A(K, 'slate_checker', 'groin_vault', 'shield_frieze').wall('shield_frieze', 0, 0, 39, 24, 0.7).band('tapestries', 1, 38, 23, { dim: 0.45 }).prop('extras/ex_bell_column', 9, 23).prop('extras/ex_bell_column', 30, 23),
  warp: (K) => A(K, 'iron_deck', 'iron_jack_arch', 'iron_plate').wall('iron_plate', 0, 0, 39, 24, 0.7).band('portcullis_teeth', 1, 38, 23, { dim: 0.45 }).prop('extras/ex_shield_pier', 9, 23).prop('extras/ex_shield_pier', 30, 23),
  relic: (K) => A(K, 'slate_checker', 'coffered_timber', 'shield_frieze').wall('shield_frieze', 0, 0, 39, 24, 0.7).band('trophy_wall', 1, 38, 23, { dim: 0.42 })
    .prop('extras/ex_armour_peg_post', 9, 23).prop('extras/ex_armour_peg_post', 30, 23).hang('large/wheel_chandelier', 20, 2),
  secret: (K) => A(K, 'flagstones', 'groin_vault', 'rough_rubble').wall('rough_rubble', 0, 0, 39, 24, 0.78).prop('strongbox', 20, 23).prop('extras/ex_rust_bloom', 6, 10),
  boss: (K) => A(K, 'slate_checker', 'groin_vault', 'shield_frieze').wall('shield_frieze', 0, 0, K.W - 1, K.H - 1, 0.72).band('spear_forest', 1, K.W - 2, K.H - 2, { dim: 0.46 }).platKind('pauldron')
    .prop('extras/ex_spear_collar_post', 7, K.H - 2).prop('extras/ex_spear_collar_post', K.W - 8, K.H - 2).hang('large/wheel_chandelier', 26, 2).hang('large/wheel_chandelier', K.W - 26, 2),
};

const OPEN = { armoury_49: { up: 40, moon: { fx: 0.62, y: 108 }, clear: 1 } };   // the hoarding: the storm in every gap of its boards
export function buildArmoury(r) {
  if (r.kind !== 'boss') r.noPlate = true;   // every room but the lords' is painted whole (tools/art/castle/armoury.mjs)
  if (OPEN[r.id]) { r.outdoor = true; r.wsky = stormSky({ near: false, ...OPEN[r.id] }); if (OPEN[r.id].clear) r.wsky.night = 'woods_nightA'; if (OPEN[r.id].clear) r.wsky.L = r.wsky.L.filter((l) => !/veil|banks/.test(l.s || '')); }
  const f = ROOM[r.id];
  if (f) { const K = kit(r); return open(r, K, () => f(r, K)); }
  buildRoom(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r), r);
}

// a room of the plan's own, set down with its own name (not the castle's running count, so no other room's name moves)
function room(id, x, y, kind) {
  const Ar = AREA.armoury, r = new CastleRoom(id, Ar, x, y, 1, 1, kind);
  for (const [cx, cy] of cellsOf(r)) occ.set(cell(cx, cy), id);
  ROOMS[id] = r; Ar.rooms.push(r); return r;
}
// a way between a and b only ever fallen through (no way up is built under it)
const drop = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) ROOMS[p].links.filter((l) => l.to === q && (l.dir === 'N' || l.dir === 'S')).forEach((l) => { l.drop = true; }); };
// no way between a and b
const cut = (a, b) => { ROOMS[a].links = ROOMS[a].links.filter((l) => l.to !== b); ROOMS[b].links = ROOMS[b].links.filter((l) => l.to !== a); };
// The Armoury's own changes to the castle's plan. The forge's hatch moved to its charcoal loft; the range house's trap
// made a fall into the drill hall's open end. And the new ways: the drill floor through to the forge floor (the lower
// loop), the winding house to the postern, the armour hall's upper tier up to the hoarding (the upper loop: hoist,
// hall, hoarding), the harness room's trap down onto the range (the short way home with the Wall Kick), and the powder
// hoist (a room of its own over the arms gallery): fallen down from the castellans' passage, climbed only by the kick.
export function planArmoury({ relink, join }) {
  relink('armoury_43', 'armoury_4c', { hx: 29 });
  drop('armoury_43', 'armoury_42');
  join('armoury_42', 57, 3, 'armoury_4c', 58, 3);
  join('armoury_44', 61, 0, 'armoury_47', 62, 0);
  join('armoury_48', 58, -1, 'armoury_49', 58, -2, { hx: 10 });
  join('armoury_4a', 59, 0, 'armoury_43', 59, 1, { hx: 20, drop: true });
  const h = room('armoury_hoist', 56, 0, 'room');
  link(h, 56, 0, ROOMS.armoury_4d, 56, -1); link(h, 56, 0, ROOMS.armoury_4b, 56, 1); drop('armoury_hoist', 'armoury_4d'); drop('armoury_hoist', 'armoury_4b');
  cut('armoury_41', 'armoury_42');   // the guardroom's one way on is up: the drill hall is reached from the gallery over it
  relink('armoury_41', 'armoury_4b', { hx: 23 }); relink('armoury_45', 'armoury_47', { hx: 29 });   // the guardroom's and the store's hatches over their stairs' east bays
}
