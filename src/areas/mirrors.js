// The Gallery of Mirrors, room by room: the castle's state rooms of glass, under the Menagerie, hung in crape since the
// house went into mourning. He comes into it down the Menagerie's trap onto the crumbling bridge (the Wolf's Stride
// carries him over it before it goes), and it is read as the house kept it: the pier-glass antechamber where the
// mourners waited, the silvering workshop where the plates were made, the mirror maze, the veiled chamber where the
// dead lay (the wing's hub), the crystal room and the back stair behind it, the dressing room, the Hall of Mirrors in
// two tiers, the camera obscura in its tower, the lacquer hall and the cabinet of curiosities off it, the picture
// gallery over the stage, the fly tower and the green room, the long gallery, and the ballroom before the Reflection's
// room.
// Its ways up are stairs, each its own shape; the camera's light well under the hub (the Wall Kick's, fallen down and
// kicked back up); the grapple's rings hung under the traps that are only ever fallen through (into the maze, into the
// fly tower, into the ballroom: with the Briar Grapple each is a short way back up); the long gallery's broken end
// (the Wolf's Stride). The Shade Step is the prize: the lacquer hall's loft is shut by a wall of cold light, the stair
// up to the bridge seen through it, and only a shade passes it (the short way from the hub back to the Menagerie).
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md. Art: docs/MIRRORS_ART.md, MIRRORS_CATALOG.md (assets/mirrors/).
import { TILE, ROOMS } from '../rooms.js';
import { buildRoom, shellOf, cutLinks, GATES } from '../castle.js';
import { kit } from '../areakit.js';
import { stormSky } from '../castlesky.js';

const SILVER = ['#dfe1dc', '#b8bec8', '#9198aa', '#525670', '#25253e'];   // silver leaf over the grey gesso
const OAK = ['#b3824a', '#8a5a30', '#653c22', '#45271a', '#2b1814'];      // the workshop's and the stage's boards
const STONE = ['#8f98b5', '#6a7095', '#4c4f76', '#353558', '#24223f'];    // the bridge's cold ashlar
const POST = ['#25253e', '#b8bec8', '#9198aa', '#25253e'], LIP = 'mip_glass_block_balcony';
const M = (K, floor = 'mi_floor_wire_inlay', ceil = 'mi_ceil_mirror_coffers', fill = 'mi_lacquer_panels', tones = SILVER) => K.skin(fill, floor, ceil, 2, 0.28).fog('#0d0e28').tone(0.7, tones);
const open = (r, K, f) => { shellOf(r); f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
const trap = (r, x0, kind = 'mip_niche_ledge') => { r.pl[x0 + ',' + (r.h - 2)] = kind; };
// the grapple's rings over a hatch, its middle at column cx (a tile edge: the hatch's six columns either side of it)
const ring = (r, cx, ...ys) => { for (const y of ys) r.rings.push({ x: Math.round(cx * TILE), y: y * TILE }); };
// The solid foot of a flight that stands on a floor (foot column fx, row fy, climbing toward d): the dead space under its
// first three steps, too low for him to stand in, built up in masonry. It changes nothing he can walk, and it makes the
// flight a bridge (src/rooms.js flightAt): walked onto from its foot by itself, never jumped onto.
const base = (K, fx, fy, d) => { for (let k = 1; k <= 3; k++) K.solid(fx + d * k, fy - k + 1, fx + d * k, fy); return K; };
// a flight up from the floor of row f at column fx toward d, n steps, on its solid foot
const rise = (K, fx, f, d, n) => { (d > 0 ? K.up(fx, f - 1, n) : K.down(fx - n + 1, f - n, n)); return base(K, fx, f - 1, d); };
// a wall of cold light one column wide (src/castle.js GATES.spirit): it gives only to the Shade Step
const spirit = (r, x, y0, y1) => { r.bars.push({ kind: 'spirit', x0: x, y0, x1: x, y1, ...GATES.spirit }); for (let y = y0; y <= y1; y++) r.bm[y * r.w + x] = 1; };
// a smooth well six wide from x0 under a hatch in the vault, its glass cheeks down to row y: nothing to stand on in it,
// so only the Wall Kick climbs it (he jumps into its mouth from the floor under it and kicks from cheek to cheek)
const well = (K, x0, y) => K.solid(x0 - 2, 2, x0 - 1, y).solid(x0 + 6, 2, x0 + 7, y).wall('mi_smoked_mosaic', x0, 0, x0 + 5, y, 0.62);

const ROOM = {
  // ARRIVE, REST. The Pier-Glass Antechamber: where the mourners waited to be shown in, the pier glasses between the
  // night windows hung with crape, the font under them. The bridge's door is the west one; the workshop's the east. In
  // the floor a trap of glass blocks over the maze, the plate hoist's old well: fallen through, and climbed back only on
  // the grapple's rings under it. Nothing waits here.
  mirrors_5p(r, K) {
    M(K, 'mi_floor_wire_inlay', 'mi_ceil_mirror_coffers', 'mi_boiserie_tarnish'); K.air(1, 2, 38, 22);
    trap(r, 17, LIP);
    K.wall('mi_boiserie_tarnish', 0, 0, 39, 24, 0.7).band('par_pier_glasses', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/mib_pier_glasses', 30, 23, { dim: 0.25 }).prop('large/lg_pier_glass', 9, 23).prop('sf_wreath_easel', 25, 23).prop('sf_silver_urn', 35.5, 23, { dim: 0.1 })
      .prop('sw_veiled_glass', 14, 15).prop('extras/ex_foxing_bloom', 4, 11).prop('extras/ex_sconce_soot', 22, 12).prop('sx_crape_fold', 12, 23, { layer: 'front' });
    K.hang('sc_bowl_lamp', 20, 2);
    K.candles(23, 14, 26);
    K.ent('save', 30, 23, { id: r.id }).ent('sign', 5, 23, { text: 'THE HOUSE IS IN MOURNING. EVERY GLASS IN IT IS HUNG WITH CRAPE: LOOK INTO NONE OF THEM, AND IF ONE LOOKS BACK, DO NOT ANSWER IT.' });
    r.noGarrison = true;
  },
  // The Silvering Workshop: where the plates were backed with foil and quicksilver, the bench under the foil loft, the
  // plate on its hoist over the trap down to the crystal room, the warp stone's door at the east end. Its one flight goes
  // up to the loft over the bench, and the way on east is over the loft. A clockwork footman still carries the plates
  // here, the first of them; in the floor the second glass trap, over the maze.
  mirrors_5r(r, K) {
    M(K, 'mi_floor_glass_boards', 'mi_ceil_lacquer_beams', 'mi_foxed_antique', OAK); K.air(1, 2, 78, 22);
    trap(r, 17, LIP); trap(r, 57, 'mip_lacquer_shelf');
    rise(K, 27, 23, 1, 9).plat(36, 50, 14, 'mip_chain_bridge_segment');   // the foil loft over the bench
    K.wall('mi_foxed_antique', 0, 0, 79, 24, 0.7).band('par_silvering_shop', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/mib_silvering_front', 10, 23, { dim: 0.3 }).prop('large/lg_silvering_table', 44, 23).prop('large/lg_restorer_easel', 67, 23).prop('sf_mercury_flasks', 53, 23).prop('sf_plate_crate', 12, 23)
      .prop('sf_glass_frame', 72, 23, { dim: 0.1 }).prop('sf_silverer_stand', 39, 14).prop('sw_bracket_shelf', 64, 13).prop('extras/ex_silver_loss', 30, 8).prop('sx_frame_corner', 24, 23, { layer: 'front' });
    K.hang('sc_glass_hoist', 60, 2);
    K.candles(23, 8, 54); K.candles(14, 46);
    K.ent('chest', 48, 14, { item: 'gold', id: r.id });
    K.foe('footman', 41, 23);   // at the bench under the loft, alone: the first
    r.debut = 'footman';
    r.calm = [[1, 2, 9, 23], [9, 15, 31, 23], [49, 15, 78, 23]];   // the antechamber's door; over the maze's trap, where the rings bring him up; the crystal room's trap and the warp's door
  },
  // The Mirror Maze: two screens of glass partitions at three depths, frames inside frames; he sees himself at every
  // turn. Low partitions he hops, tall ones he double-jumps, lacquer cappings over the cells; the grapple's rings hang
  // under the two traps he fell through. The first time, a dead duellist fences with his reflection somewhere among them,
  // and the glass sends him seconds.
  mirrors_5q(r, K) {
    M(K, 'mi_floor_mirror_tiles', 'mi_ceil_mirror_coffers', 'mi_maze_partitions'); K.air(1, 2, 78, 22);
    K.solid(9, 19, 10, 22).solid(27, 15, 28, 22).plat(29, 37, 15, 'mip_maze_capping').solid(38, 15, 39, 22);   // a low pane; the cell under the west capping
    K.solid(48, 19, 49, 22).solid(66, 15, 67, 22).plat(68, 76, 15, 'mip_maze_capping');                        // a low pane; the cell over the crystal room's door
    ring(r, 20, 14, 7, 1); ring(r, 60, 14, 7, 1);
    K.wall('mi_maze_partitions', 0, 0, 79, 24, 0.7).band('par_mirror_maze', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/mib_maze_corner', 33, 23, { dim: 0.25 }).prop('sf_mirror_screen', 44, 23).prop('sf_shard_sweep', 14, 23).prop('sf_hand_mirrors', 55, 23, { dim: 0.1 }).prop('sw_witch_ball', 52, 9)
      .prop('sw_star_crack', 4, 12).prop('sw_crooked_frame', 72, 9).prop('extras/ex_crack_run', 24, 8).prop('extras/ex_hand_smear', 46, 16).prop('sx_drop_tangle', 62, 23, { layer: 'front' });
    K.hang('sc_mirror_ball', 44, 2);
    K.candles(23, 5, 36, 74);
    K.foe('chair', 44, 23).foe('shade', 33, 9).foe('chair', 34, 23);
    r.calm = [[1, 2, 9, 23], [10, 2, 30, 23], [50, 2, 70, 23], [70, 2, 78, 23]];   // the hub's door; under both traps; the crystal room's door
    r.scen = { type: 'hunt', title: 'THE DUELLIST', text: 'A DEAD DUELLIST FENCES WITH HIS OWN REFLECTION, AND THE GLASS SENDS HIM SECONDS. CUT HIM DOWN.', note: 'CUT DOWN THE DUELLIST', won: 'THE GLASS IS STILL',
      mark: { kind: 'bonesabre' }, spots: [P(33, 23), P(58, 23)], guard: [{ kind: 'boneshield', dx: 40 }], pool: ['shade', 'chair', 'shade'], points: [P(44, 23), P(33, 15), P(52, 23), P(60, 23), P(26, 23)], max: 3, every: 130 };
  },
  // SET PIECE, THE HUB. The Veiled Chamber: where the dead of the house lay before the great veiled mirror, the bier's
  // dais in the middle, crape cornices over it. Four ways meet here: the maze's door east, the lacquer hall's west,
  // the dressing room's stair up through the floor, and the camera's light well under the other trap (fallen into;
  // climbed only by the Wall Kick). A cheval glass walks by the bier, the first.
  mirrors_5s(r, K) {
    M(K, 'mi_floor_polished_jet', 'mi_ceil_painted_cracked', 'mi_veiled_crape'); K.air(1, 2, 78, 22);
    trap(r, 17); trap(r, 57, 'mip_lacquer_shelf');
    K.solid(32, 21, 47, 22);   // the bier's dais, two steps
    K.plat(25, 31, 15, 'mip_crape_cornice').plat(48, 54, 15, 'mip_crape_cornice');
    K.wall('mi_veiled_crape', 0, 0, 79, 24, 0.7).band('par_veiled_chamber', 1, 78, 23, { dim: 0.45 });
    K.prop('bgobj/mib_veiled_mirror', 40, 21, { dim: 0.2 }).prop('sf_crape_chair', 36, 21).prop('large/lg_veiled_easel', 44.5, 21).prop('sf_wreath_easel', 29, 23).prop('sf_glass_dome', 51, 23)
      .prop('sw_crape_rosette', 12, 12).prop('sw_medallion', 66, 12).prop('sw_turned_portrait', 8, 14).prop('extras/ex_dust_bloom', 70, 21).prop('sx_crape_fold', 63, 23, { layer: 'front' });
    K.hang('sc_crape_tail', 25, 2).hang('sc_crape_tail', 54, 2, { flip: true }).hang('sc_empty_rose', 40, 2);
    K.candles(21, 33, 46); K.candles(23, 6, 73);
    K.foe('mirror', 40, 21);   // by the bier, alone: the first (every other stretch of the hub is a way in's)
    r.debut = 'mirror';
    r.calm = [[1, 2, 6, 23], [9, 2, 30, 23], [49, 2, 66, 23], [72, 2, 78, 23]];   // the lacquer hall's door; over the light well; the dressing room's stair; the maze's door
  },
  // The Crystal Room: cut glass in vitrines, the girandole on its dais, the chandeliers' festoons. In its west end the
  // glass stair turns on its balcony up to the workshop's trap; in the floor at the east end the trap down the back
  // stair. A music-box dancer turns on the dais, the first.
  mirrors_5t(r, K) {
    M(K, 'mi_floor_glass_block', 'mi_ceil_crystal_festoons', 'mi_etched_venetian'); K.air(1, 2, 78, 22);
    rise(K, 19, 23, 1, 10).plat(29, 32, 13, LIP).down(18, 2, 11).plat(17, 17, 2, LIP);   // east to the balcony, back west up to the trap
    K.pole(32.1, 14, 23, POST);
    trap(r, 73, LIP);
    K.solid(48, 21, 58, 22);   // the girandole's dais
    K.wall('mi_etched_venetian', 0, 0, 79, 24, 0.7).band('par_crystal_room', 1, 78, 23, { dim: 0.45 });
    K.prop('large/lg_girandole_console', 53, 21).prop('large/lg_candle_stand', 64, 23).prop('sf_drop_tray', 70, 23).prop('sf_crystal_ball', 44, 23).prop('sf_glass_dome', 6, 23)
      .prop('sw_etched_glass', 40, 12).prop('sw_bras', 68, 12).prop('extras/ex_crystal_lantern', 36, 6, { dim: 0.1 }).prop('sx_drop_tangle', 47, 23, { layer: 'front' });
    K.hang('sc_drop_festoon', 46, 2).hang('sc_drop_festoon', 66, 2, { flip: true });
    K.candles(23, 4, 40, 76); K.candles(21, 50, 56);
    K.foe('ballerina', 53, 21);   // turning on the dais, alone: the first
    K.foe('chair', 40, 23).foe('armoire', 34, 23);
    r.debut = 'ballerina';
    r.calm = [[1, 2, 10, 23], [10, 2, 34, 23], [62, 2, 78, 23]];   // the maze's door; the glass stair and the balcony; the back stair's trap
  },
  // The Back Stair: the servants' way between the crystal room and the Hall of Mirrors' upper walk, one long straight
  // flight up the wall to the trap, the bell board under it. A valet waits under the stair, the first.
  mirrors_5u(r, K) {
    M(K, 'mi_floor_strapwork', 'mi_ceil_lacquer_beams', 'mi_lacquer_panels', OAK); K.air(1, 2, 38, 22);
    K.up(13, 22, 21).plat(34, 38, 2, LIP);   // one flight up the east wall and on through the vault, the nook under it
    K.wall('mi_lacquer_panels', 0, 0, 39, 24, 0.7).band('par_lacquer_hall', 1, 38, 23, { dim: 0.45 });
    K.prop('sw_bell_plaque', 8, 14).prop('sw_bell_pull', 11, 12).prop('sf_drop_tray', 34, 23, { dim: 0.1 }).prop('sf_footstool', 25, 23).prop('sf_lantern_down', 6, 23).prop('extras/ex_lacquer_skirting', 30, 23, { dim: 0.1 })
      .prop('sx_salver', 20, 23, { layer: 'front' });
    K.hang('sc_gas_pendant', 8, 2);
    K.candles(23, 10);
    K.foe('valet', 31, 23);   // in the nook under the stair, alone: the first
    r.debut = 'valet';
  },
  // The Dressing Room: where the house dressed for its mourning, the cheval glass and the screen, the bolts of crape on
  // the trestle; its stair turns on the west wall up to the trap in the veiled chamber's floor. A porcelain doll sits by
  // the glass, the first.
  mirrors_62(r, K) {
    M(K, 'mi_floor_strapwork', 'mi_ceil_painted_cracked', 'mi_velvet_capitonne'); K.air(1, 2, 38, 22);
    rise(K, 19, 23, -1, 10).plat(6, 9, 13, LIP).up(10, 12, 11).plat(21, 22, 2, LIP);   // west to the landing on the end wall, back east up to the trap
    K.wall('mi_velvet_capitonne', 0, 0, 39, 24, 0.7).band('par_portrait_backs', 1, 38, 23, { dim: 0.45 });
    K.prop('large/lg_cheval_glass', 27, 23).prop('sf_mirror_screen', 32, 23, { dim: 0.1 }).prop('sf_crape_bolts', 21, 23).prop('sf_velvet_bench', 4.5, 23).prop('sf_hand_mirrors', 11, 23)
      .prop('sw_veiled_glass', 30, 12).prop('extras/ex_hand_smear', 26, 15).prop('sx_tassel', 24, 23, { layer: 'front' });
    K.hang('sc_bowl_lamp', 31, 2);
    K.candles(23, 2, 24);
    K.foe('doll', 25, 23);   // by the glass, alone: the first
    r.debut = 'doll';
  },
  // SET PIECE, A HALL IN TWO TIERS. The Hall of Mirrors: the upper walks on their balustrades at either end (the
  // dressing room's door on the west one, the back stair's on the east), the two grand flights down from them into the
  // hall meeting at the trap in the middle of its floor (the long gallery's stair comes up through it), the chandeliers
  // over the well between the walks, and high in the vault a mirror cornice with something on it that nothing he has yet
  // reaches. The first time he comes, the hall's bells are silent and the night comes in: he rings them all, both tiers.
  mirrors_5v(r, K) {
    M(K, 'mi_floor_strapwork', 'mi_ceil_mirror_coffers', 'mi_bay_wall'); K.air(1, 2, 118, 47);
    K.solid(1, 23, 6, 24).plat(7, 28, 23, 'mip_balustrade');      // the west walk, the dressing room's door on its stone end
    K.plat(91, 112, 23, 'mip_balustrade').solid(113, 23, 118, 24); // the east walk, the back stair's door
    rise(K, 53, 48, -1, 25); rise(K, 66, 48, 1, 25);               // the grand flights, down from each walk to the middle of the floor
    for (const [a, b] of [[33, 38], [44, 49], [55, 64], [70, 75], [81, 86]]) K.plat(a, b, 18, 'mip_chain_chandelier_ring');   // the chandeliers over the well
    K.plat(56, 63, 7, 'mip_mirror_cornice');   // the cornice in the vault: a perch for later
    K.wall('mi_bay_wall', 0, 0, 119, 49, 0.7).band('par_far_gallery', 1, 118, 48, { dim: 0.42 }).band('par_gallery_bays', 1, 118, 23, { dim: 0.45 });
    K.prop('bgobj/mib_great_mirror', 22, 48, { dim: 0.2 }).prop('bgobj/mib_great_mirror', 98, 48, { dim: 0.2, flip: true }).prop('bgobj/mib_glass_bell', 60, 48, { dim: 0.25 })
      .prop('bgobj/mib_mirror_shutters', 16, 23, { dim: 0.25 }).prop('bgobj/mib_mirror_shutters', 104, 23, { dim: 0.25 }).prop('large/lg_candle_stand', 24, 23).prop('large/lg_candle_stand', 96, 23)
      .prop('extras/ex_floor_candelabrum', 6, 48).prop('extras/ex_floor_candelabrum', 114, 48).prop('extras/ex_mirror_pilaster', 34, 48, { dim: 0.1 }).prop('extras/ex_mirror_pilaster', 86, 48, { dim: 0.1 })
      .prop('sf_rolled_carpet', 40, 48).prop('sf_chandelier_arm', 78, 48).prop('sx_drop_tangle', 30, 48, { layer: 'front' }).prop('extras/ex_bevel_dado', 60, 40);
    K.hang('sc_drop_festoon', 40, 2).hang('sc_drop_festoon', 80, 2, { flip: true }).hang('sc_empty_rose', 60, 2).hang('sc_bowl_lamp', 20, 25).hang('sc_bowl_lamp', 100, 25);
    K.candles(48, 10, 46, 74, 110); K.candles(23, 10, 108);
    K.ent('chest', 60, 7, { item: 'arms', id: r.id, far: true });   // on the vault's cornice: the Spire Leap's
    K.foe('chair', 26, 48).foe('armoire', 102, 48).foe('cherub', 60, 30).foe('chair', 92, 48);
    K.sentry('portrait', 12, 38).sentry('portrait', 108, 38);
    const bell = (x, y) => ({ x: x * TILE + 8, y: y * TILE, w: 56, h: 96 }), L = (x, y) => at('chair', x, y);
    r.calm = [[1, 2, 22, 23], [97, 2, 118, 23], [48, 30, 72, 47]];   // the dressing room's door; the back stair's; over the long gallery's trap
    r.scen = { type: 'toll', title: 'THE SILENT HOUR', text: 'THE HALL\'S BELLS ARE MUFFLED IN CRAPE, AND THE NIGHT COMES IN THROUGH THE GLASS. RING EVERY ONE BEFORE THE HOUR.', note: 'RING THE HALL\'S BELLS', won: 'THE HALL IS RINGING', lateTitle: 'THE HOUR IS STRUCK',
      bells: [bell(12, 48), bell(108, 48), bell(16, 23), bell(104, 23)], time: 2000,
      pool: ['chair', 'folio', 'chair'], points: [P(20, 48), P(38, 48), P(82, 48), P(100, 48), P(10, 23), P(110, 23)], max: 3, every: 130, late: [L(20, 48), L(100, 48), L(10, 23), L(110, 23)] };
  },
  // A SHAFT, three storeys. The Camera Obscura: the tower where the house watched the grounds in a picture on a table.
  // At the top the lens deck under the dome, the light well from the hub's trap falling into it (smooth glass cheeks:
  // climbed back only by the Wall Kick); the viewing room in the middle, the smoked corridor's door and the high
  // closet's; at the foot the plate cellar, the font's door, the long gallery's, and the trap down into the ballroom
  // (the rings over it bring him back). Its stair turns twice in each storey. An illusionist works the lens, the first.
  mirrors_5w(r, K) {
    M(K, 'mi_floor_glass_boards', 'mi_ceil_smoked_lantern', 'mi_star_cracked'); K.air(1, 2, 38, 72);
    well(K, 17, 13);
    K.solid(1, 23, 6, 24).plat(7, 15, 23, 'mip_chain_lantern_gallery').plat(22, 32, 23, 'mip_chain_lantern_gallery').solid(33, 23, 38, 24);   // the lens deck, its well cut over the stair's head
    K.solid(1, 48, 6, 49).plat(7, 22, 48, 'mip_chain_lantern_gallery').plat(29, 32, 48, 'mip_chain_lantern_gallery').solid(33, 48, 38, 49);   // the viewing room's floor, its well over the cellar stair's head
    // the cellar's stair: east off the floor to a landing on the east wall, back west up through the viewing floor
    rise(K, 24, 73, 1, 12).plat(36, 38, 61, LIP).down(23, 48, 13);
    // the viewing room's: west off the floor beside the cellar stair's head to a landing on the west wall, back east up
    // through the lens deck under the well
    rise(K, 20, 48, -1, 12).plat(5, 8, 36, LIP).up(9, 35, 13);
    K.wall('mi_star_cracked', 0, 0, 39, 74, 0.7).band('par_smoked_corridor', 1, 38, 72, { dim: 0.42 }).band('par_pool_hall', 1, 38, 47, { dim: 0.42 }).band('par_sil_mirror_dome', 1, 38, 22, { dim: 0.45 });
    K.prop('bgobj/mib_mirror_dome', 28, 23, { dim: 0.3 }).prop('large/lg_catoptric_cabinet', 30, 48).prop('sf_frame_stack', 8, 73).prop('sf_plate_crate', 30, 73).prop('sf_sheeted_frames', 33.5, 73, { dim: 0.1 })
      .prop('sw_witch_ball', 34, 39).prop('extras/ex_water_stain', 4, 60).prop('extras/ex_clamp_crack', 30, 12).prop('sx_lath_fall', 14, 73, { layer: 'front' });
    K.hang('sc_mirror_ball', 10, 2).hang('sc_gas_pendant', 30, 50);
    K.candles(73, 4, 34); K.candles(48, 3); K.candles(23, 35);
    K.ent('chest', 30, 23, { item: 'gold', id: r.id });
    K.foe('illusionist', 6, 36);   // on the landing under the lens, alone: the first
    K.foe('chair', 36, 23).foe('shade', 3, 6);
    r.debut = 'illusionist';
    // the cellar (the font's door, the long gallery's, the ballroom's trap); the corridor's door; the closet's; either
    // side of the light well
    r.calm = [[1, 50, 38, 73], [1, 30, 12, 48], [33, 30, 38, 48], [7, 2, 31, 23]];
  },
  // The Lacquer Hall: black lacquer cabinets the length of the room, one standing open. At its east end, over the hub's
  // door, the loft where the house's own stair went up to the bridge: shut off by a wall of cold light, the stair seen
  // through it. A flight goes up to the light. In the floor the trap down to the picture gallery; west, the cabinet of
  // curiosities. A jack-in-the-box among the cabinets; a butler keeps the hall.
  mirrors_5y(r, K) {
    M(K, 'mi_floor_polished_jet', 'mi_ceil_lacquer_beams', 'mi_lacquer_panels'); K.air(1, 2, 78, 22);
    trap(r, 17, 'mip_lacquer_shelf');
    rise(K, 48, 23, 1, 10).plat(58, 61, 13, LIP);   // up to the cold light
    K.solid(62, 13, 78, 14).solid(62, 2, 63, 7); spirit(r, 63, 8, 12);   // the loft's floor; the lintel over the cold light
    K.up(64, 12, 11).plat(75, 77, 2, LIP);   // behind it, the Shade's stair up to the bridge
    K.wall('mi_lacquer_panels', 0, 0, 79, 24, 0.7).band('par_lacquer_hall', 1, 78, 23, { dim: 0.45 }).wall('mi_etched_venetian', 65, 2, 78, 12, 0.66);
    K.prop('large/lg_catoptric_cabinet', 30, 23).prop('sf_lacquer_commode', 9, 23).prop('sf_lacquer_commode', 70, 23, { flip: true }).prop('extras/ex_lacquer_column', 40, 23, { dim: 0.1 })
      .prop('extras/ex_lacquer_column', 61, 23, { dim: 0.1 }).prop('sf_mirror_stove', 25, 23).prop('extras/ex_empty_pedestal', 36, 23).prop('sw_bracket_shelf', 12, 13).prop('extras/ex_bead_moulding', 70, 6);
    K.hang('sc_gas_pendant', 30, 2);
    K.candles(23, 4, 44, 74); K.candles(13, 59);
    K.sentry('jackbox', 33, 23); K.foe('butler', 42, 23).foe('chair', 47, 23);
    r.calm = [[9, 2, 30, 23], [52, 2, 78, 23]];   // the gallery's trap; the hub's door and the loft
  },
  // A wrong turn that pays. The Cabinet of Curiosities: the house's collection of catoptric toys, crystal balls and
  // silver flowers under glass, the curio cabinet standing open; a chest of arms at the end of it, an empty
  // harness walking before it. A longcase clock keeps the time here.
  mirrors_63(r, K) {
    M(K, 'mi_floor_wire_inlay', 'mi_ceil_painted_cracked', 'mi_velvet_capitonne'); K.air(1, 2, 38, 22);
    K.plat(3, 10, 15, 'mip_niche_ledge');
    K.wall('mi_velvet_capitonne', 0, 0, 39, 24, 0.7).band('par_crystal_room', 1, 38, 23, { dim: 0.45 });
    K.prop('bgobj/mib_curio_cabinet', 20, 23, { dim: 0.2 }).prop('large/lg_catoptric_cabinet', 12, 23).prop('sf_glass_dome', 6, 15).prop('sf_crystal_ball', 9, 15).prop('sf_hand_mirrors', 27, 23)
      .prop('sf_scrying_bowl', 31, 23, { dim: 0.1 }).prop('sw_witch_ball', 30, 10).prop('extras/ex_empty_pedestal', 24, 23, { dim: 0.1 });
    K.hang('sc_mirror_ball', 20, 2);
    K.candles(23, 2, 17);
    K.ent('chest', 4, 23, { item: 'arms', id: r.id });
    K.foe('caseclock', 16, 23).foe('hollowplate', 9, 23);
    r.calm = [[28, 2, 38, 23]];   // the lacquer hall's door
  },
  // The Picture Gallery: four screens of the house's portraits, the plaster fallen to the lath, the frames without their
  // glass. Up its west end the mezzanine on its balustrade, a chest left past its end; the stair down from the lacquer
  // hall's trap runs straight on over a half landing; in the floor the stage's grave trap, only fallen through (into the
  // fly tower: the rings there bring him back). The first time, a ward burns on the gallery's candles.
  mirrors_60(r, K) {
    M(K, 'mi_floor_glass_boards', 'mi_ceil_collapsed_laths', 'mi_bay_broken'); K.air(1, 2, 158, 22);
    trap(r, 57, 'mip_niche_ledge');
    K.plat(6, 44, 12, 'mip_balustrade'); rise(K, 55, 23, -1, 11);   // the mezzanine and its flight
    // the stair to the lacquer hall's trap: west up to a landing, turning back east over itself to the trap
    rise(K, 100, 23, -1, 10).plat(87, 90, 13, LIP).up(91, 12, 11).plat(102, 102, 2, LIP);
    K.pole(87.1, 14, 23, POST);
    K.wall('mi_bay_broken', 0, 0, 159, 24, 0.7).band('par_portrait_backs', 1, 66, 23, { dim: 0.45 }).band('par_broken_gallery', 67, 158, 23, { dim: 0.45 });
    K.prop('bgobj/mib_empty_frame', 120, 23, { dim: 0.25 }).prop('sw_turned_portrait', 20, 6).prop('sw_turned_portrait', 34, 6).prop('sw_crooked_frame', 112, 12).prop('sw_crooked_frame', 140, 11)
      .prop('sf_frame_stack', 66, 23).prop('sf_sheeted_frames', 134, 23).prop('large/lg_restorer_easel', 148, 23).prop('sf_stepladder', 110, 23).prop('extras/ex_crack_hole', 80, 16)
      .prop('sx_lath_fall', 72, 23, { layer: 'front' }).prop('sx_frame_corner', 126, 23, { layer: 'front' }).prop('extras/ex_water_stain', 154, 10);
    K.hang('sc_gas_pendant', 120, 2).hang('sc_empty_rose', 140, 2);
    K.candles(12, 12, 24, 36); K.candles(23, 70, 116, 132, 150);
    K.ent('chest', 3, 23, { item: 'gold', id: r.id });
    K.sentry('portrait', 128, 15).sentry('portrait', 26, 6);
    K.foe('rollingbust', 120, 23).foe('rollingbust', 140, 23).foe('armoire', 30, 23).foe('chair', 114, 23);
    r.calm = [[49, 2, 70, 23], [70, 2, 105, 23]];   // over the grave trap, where the rings bring him up; the stair from the lacquer hall
    r.scen = { type: 'snuff', title: 'THE GALLERY LAMPS', text: 'A WARD BURNS ON THE GALLERY\'S CANDLES, AND THE PORTRAITS WATCH BY IT. PUT OUT EVERY ONE.', zone: [1, 2, 158, 23],
      pool: ['rollingbust', 'chair'], points: [P(20, 12), P(36, 23), P(84, 23), P(110, 23), P(128, 23), P(144, 23)], max: 3, every: 110 };
  },
  // A SHAFT, three storeys. The Fly Tower over the stage: the stage floor at its foot (the green room's door, and the
  // Foundry's sealed passage), the grid at its head (the smoked corridor's door), the flies between hung with frames and
  // cloths. Its stair climbs the east side in four flights, turning on the landings; the grapple's rings hang under the
  // picture gallery's grave trap. A puppeteer's hand works the flies, the first.
  mirrors_61(r, K) {
    M(K, 'mi_floor_bridge_joists', 'mi_ceil_lacquer_beams', 'mi_foxed_antique', OAK); K.air(1, 2, 38, 72);
    K.plat(1, 28, 23, 'mip_chain_lantern_gallery').solid(35, 23, 38, 24);   // the grid, its well over the stair's head; the corridor's door on its stone end
    rise(K, 32, 73, -1, 12).plat(17, 20, 61, LIP).up(21, 60, 12).plat(33, 36, 49, LIP).down(21, 37, 12).plat(17, 20, 37, LIP).up(21, 36, 14);
    K.pole(17.1, 38, 61, POST).pole(36.1, 50, 73, POST);
    ring(r, 20, 14, 7, 1);
    K.wall('mi_foxed_antique', 0, 0, 39, 74, 0.7).band('par_veiled_chamber', 1, 38, 72, { dim: 0.42 }).band('par_sil_hung_frames', 1, 38, 47, { dim: 0.4 }).band('par_sil_hung_frames', 1, 38, 22, { dim: 0.45 });
    K.prop('sw_crooked_frame', 8, 30).prop('sf_crape_bolts', 8, 73).prop('sf_rolled_carpet', 26, 73, { dim: 0.1 }).prop('large/lg_veiled_easel', 4, 23).prop('sw_snuffer_pole', 10, 18)
      .prop('sx_tassel', 14, 73, { layer: 'front' }).prop('extras/ex_dust_bloom', 8, 44);
    K.hang('sc_crape_tail', 6, 24).hang('sc_glass_hoist', 10, 50);
    K.candles(73, 12, 22); K.candles(23, 8);
    K.foe('puppethand', 9, 46);   // in the flies, alone: the first
    K.foe('chair', 14, 73).foe('caseclock', 20, 73);
    r.debut = 'puppethand';
    r.calm = [[1, 55, 12, 73], [24, 55, 38, 73], [1, 2, 38, 23]];   // the Foundry's door; the green room's; the grid, under the grave trap and by the corridor's door
  },
  // The Smoked-Glass Corridor: an iron grid of smoked panes the length of it, the lantern gallery slung over its middle,
  // between the camera's viewing room and the grid of the fly tower. The dead of the house's guard keep it.
  mirrors_5x(r, K) {
    M(K, 'mi_floor_glass_block', 'mi_ceil_smoked_lantern', 'mi_smoked_mosaic'); K.air(1, 2, 78, 22);
    K.plat(28, 51, 15, 'mip_chain_lantern_gallery');
    K.solid(18, 21, 21, 22).solid(58, 21, 61, 22);   // the screens' plinths
    K.wall('mi_smoked_mosaic', 0, 0, 79, 24, 0.7).band('par_smoked_corridor', 1, 78, 23, { dim: 0.45 });
    K.prop('sf_mirror_screen', 19.5, 21).prop('sf_mirror_screen', 59.5, 21).prop('sf_lantern_down', 40, 23).prop('sf_fallen_sconce', 30, 23).prop('sw_bras', 10, 12).prop('sw_bras', 70, 12)
      .prop('extras/ex_crack_run', 46, 6).prop('sx_salver', 50, 23, { layer: 'front' });
    K.hang('sc_gas_pendant', 20, 2).hang('sc_gas_pendant', 60, 2);
    K.candles(23, 6, 74);
    K.foe('boneshield', 40, 23).foe('bonesabre', 30, 23).foe('shade', 44, 9).foe('bonesabre', 52, 15);
    r.calm = [[1, 2, 12, 23], [67, 2, 78, 23]];
  },
  // The Green Room: the players' room off the wings, the cheval glass to dress by, the bench, the wreaths of the last
  // night. Between the stage and the ballroom; a player's doll still sits on the bench, dressed for it.
  mirrors_64(r, K) {
    M(K, 'mi_floor_bridge_joists', 'mi_ceil_painted_cracked', 'mi_boiserie_tarnish', OAK); K.air(1, 2, 38, 22);
    K.plat(15, 24, 15, 'mip_window_seat');
    K.wall('mi_boiserie_tarnish', 0, 0, 39, 24, 0.7).band('par_portrait_backs', 1, 38, 23, { dim: 0.45 });
    K.prop('large/lg_cheval_glass', 9, 23).prop('sf_velvet_bench', 20, 23).prop('sf_wreath_easel', 30, 23).prop('sf_footstool', 14, 23).prop('sf_hand_mirrors', 26, 23, { dim: 0.1 })
      .prop('sw_crooked_frame', 6, 10).prop('sw_medallion', 33, 12).prop('sx_tassel', 17, 23, { layer: 'front' });
    K.hang('sc_bowl_lamp', 20, 2);
    K.candles(23, 4, 35);
    K.foe('doll', 20, 23);   // a player's doll on the bench, left dressed for the last night
    r.noGarrison = true;   // a closet between the stage and the ballroom: the doll alone
  },
  // THE CALM BEFORE THE LORD. The Ballroom: the long balustraded gallery over the floor from the green room's door to
  // the dread door, the camera's trap over its east end (the rings under it the way back up), and under it the ballroom,
  // its chandelier let down on its rope, the warp stone's door and the font's either end. The grand stair goes up from
  // the floor on its solid foot to the half landing on its column, and on up through the gallery's well. Nothing lives
  // here.
  mirrors_65(r, K) {
    M(K, 'mi_floor_polished_jet', 'mi_ceil_crystal_festoons', 'mi_etched_venetian'); K.air(1, 2, 78, 47);
    K.solid(1, 23, 6, 24).plat(7, 49, 23, 'mip_balustrade').plat(56, 72, 23, 'mip_balustrade').solid(73, 23, 78, 24);   // the gallery, its well over the grand stair's head, the dread door's sill
    rise(K, 27, 48, 1, 12).plat(39, 43, 36, LIP).up(43, 35, 13);   // the grand stair
    K.pole(41.1, 37, 48, POST);
    ring(r, 60, 14, 7, 1);
    K.wall('mi_etched_venetian', 0, 0, 79, 49, 0.7).band('par_pool_hall', 1, 78, 48, { dim: 0.42 }).band('par_sil_chandeliers', 1, 78, 22, { dim: 0.45 });
    K.prop('bgobj/mib_lowered_chandelier', 60, 48, { dim: 0.2 }).prop('extras/ex_facet_column', 8, 48, { dim: 0.1 }).prop('extras/ex_facet_column', 71, 48, { dim: 0.1 }).prop('sf_velvet_bench', 16, 48)
      .prop('sf_chandelier_arm', 50, 48).prop('extras/ex_mirror_pilaster', 30, 23, { dim: 0.1 }).prop('extras/ex_mirror_pilaster', 66, 23, { dim: 0.1 }).prop('sx_drop_tangle', 56, 48, { layer: 'front' });
    K.hang('sc_drop_festoon', 20, 2).hang('sc_empty_rose', 40, 2);
    K.candles(48, 12, 66); K.candles(23, 10, 68);
    r.noGarrison = true;
  },
  // The Long Gallery: five screens of mirror bays between silver pilasters, the busts on their pedestals, the stair
  // turning twice up to the Hall of Mirrors' trap. Its east end has fallen into the void; past the break, at the last bay,
  // something left that only a run like the wolf's reaches, and the mourning lace hung over the last glass. A jester
  // tumbles between the great mirrors, the first.
  mirrors_5z(r, K) {
    M(K, 'mi_floor_strapwork', 'mi_ceil_painted_cracked', 'mi_foxed_antique'); K.air(1, 2, 198, 22);
    rise(K, 94, 23, 1, 7).plat(101, 103, 16, LIP).down(94, 9, 7).plat(91, 93, 9, LIP).up(94, 8, 7).plat(101, 102, 2, LIP);   // three flights, turning back on each landing
    K.air(150, 23, 163, 24);   // the break: the floor gone into the void
    K.wall('mi_foxed_antique', 0, 0, 149, 24, 0.7).wall('mi_bay_broken', 150, 0, 199, 24, 0.7).band('par_gallery_bays', 1, 120, 23, { dim: 0.45 }).band('par_broken_gallery', 121, 198, 23, { dim: 0.45 });
    K.prop('bgobj/mib_great_mirror', 40, 23, { dim: 0.2 }).prop('bgobj/mib_great_mirror', 128, 23, { dim: 0.2 }).prop('bgobj/mib_mirror_shutters', 176, 23, { dim: 0.25 })
      .prop('extras/ex_empty_pedestal', 24, 23).prop('extras/ex_empty_pedestal', 60, 23).prop('extras/ex_mirror_pilaster', 70, 23, { dim: 0.1 }).prop('extras/ex_mirror_pilaster', 112, 23, { dim: 0.1 })
      .prop('sf_rolled_carpet', 136, 23).prop('extras/ex_coping_end', 148, 23).prop('extras/ex_coping_end', 165, 23, { flip: true }).prop('sf_broken_baluster', 172, 23).prop('sx_lath_fall', 186, 23, { layer: 'front' })
      .prop('sf_silver_urn', 80, 23).prop('sw_star_crack', 140, 12);
    K.hang('sc_bowl_lamp', 50, 2).hang('sc_drop_festoon', 120, 2).hang('sc_empty_rose', 180, 2);
    K.candles(23, 10, 44, 76, 124, 144, 192);
    K.ent('chest', 194, 23, { item: 'gold', id: r.id, far: true });   // past the break: the Wolf's Stride's
    K.foe('jester', 50, 23);   // tumbling between the great mirrors, alone: the first
    K.foe('rollingbust', 26, 23).foe('rollingbust', 130, 23).foe('cherub', 76, 10).foe('mirror', 116, 23).foe('cherub', 138, 9);
    r.debut = 'jester';
    r.calm = [[1, 2, 12, 23], [80, 2, 110, 23]];   // the camera's door; the stair down from the hall
  },
};
// The small rooms the plan fills itself (the crumbling bridge, the fonts, the wayrings, the relic's alcove, the secrets,
// the Reflection's room): their own layout, in the gallery's glass.
const DRESS = {
  // the crumbling bridge: its stair up to the Menagerie's trap laid by hand (the ladder the plan put there taken out),
  // west to a landing on its post, back east up under the trap
  vest: (K) => { K.air(15, 2, 24, 21); rise(K, 18, 23, -1, 8).plat(5, 10, 15, LIP).up(8, 14, 13).plat(21, 22, 2, LIP).pole(5.1, 16, 23, POST); return K.skin('mi_bay_broken', 'mi_floor_bridge_masonry', 'mi_ceil_collapsed_laths', 2, 0.28).fog('#0d0e28').tone(0.7, STONE)
    .par('par_sil_castle', 0.06, 120).par('par_sil_broken_span', 0.16, 60, { ground: '#0d0e28' })
    .wall('mi_bay_broken', 0, 0, 39, K.H - 1, 0.7).wall('mi_bay_broken', 80, 0, K.W - 1, K.H - 1, 0.7).band('par_bridge_void', 40, 79, K.H - 2, { dim: 0.4 })
    .prop('bgobj/mib_bridge_arch', 60, K.H - 2, { dim: 0.3 }).prop('sf_broken_baluster', 10, K.H - 2).prop('sf_fallen_sconce', 100, K.H - 2)
    .prop('extras/ex_coping_end', 37, K.H - 2).prop('extras/ex_coping_end', 82, K.H - 2, { flip: true }); },
  save: (K) => M(K, 'mi_floor_wire_inlay', 'mi_ceil_mirror_coffers', 'mi_boiserie_tarnish').wall('mi_boiserie_tarnish', 0, 0, 39, 24, 0.7).band('par_pier_glasses', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_facet_column', 9, 23, { dim: 0.1 }).prop('extras/ex_facet_column', 30, 23, { dim: 0.1 }).prop('sf_silver_urn', 5.5, 23),
  warp: (K) => M(K, 'mi_floor_glass_block', 'mi_ceil_smoked_lantern', 'mi_smoked_mosaic').wall('mi_smoked_mosaic', 0, 0, 39, 24, 0.7).band('par_crystal_room', 1, 38, 23, { dim: 0.45 })
    .prop('extras/ex_lacquer_column', 9, 23, { dim: 0.1 }).prop('extras/ex_lacquer_column', 30, 23, { dim: 0.1 }),
  relic: (K) => M(K, 'mi_floor_mirror_tiles', 'mi_ceil_mirror_coffers', 'mi_bay_wall').wall('mi_bay_wall', 0, 0, 39, 24, 0.7).band('par_far_gallery', 1, 38, 23, { dim: 0.42 })
    .prop('bgobj/mib_infinity_alcove', 20, 23, { dim: 0.2 }).hang('sc_empty_rose', 20, 2),
  secret: (K) => M(K, 'mi_floor_glass_boards', 'mi_ceil_collapsed_laths', 'mi_foxed_antique', OAK).wall('mi_foxed_antique', 0, 0, 39, 24, 0.78).prop('sf_sheeted_frames', 20, 23).prop('extras/ex_dust_bloom', 8, 20),
  boss: (K) => M(K, 'mi_floor_mirror_tiles', 'mi_ceil_painted_cracked', 'mi_bay_wall').wall('mi_bay_wall', 0, 0, K.W - 1, K.H - 1, 0.72).band('par_empty_frame_room', 1, K.W - 2, K.H - 2, { dim: 0.46 }).platKind('mip_mirror_cornice')
    .prop('extras/ex_mirror_pilaster', 7, K.H - 2, { dim: 0.1 }).prop('extras/ex_mirror_pilaster', K.W - 8, K.H - 2, { dim: 0.1 }).hang('sc_empty_rose', K.W / 2, 2),
};

export function buildMirrors(r) {
  const f = ROOM[r.id];
  if (f) { const K = kit(r); open(r, K, () => f(r, K)); }
  else { buildRoom(r); if (DRESS[r.kind]) DRESS[r.kind](kit(r), r); }
  if (r.kind === 'boss') return;
  // every room but the Reflection's is painted whole (tools/art/castle/mirrors.mjs): no landmark plate stands in it
  if (r.id === 'mirrors_5o') { r.outdoor = true; r.wsky = stormSky({ up: 60, near: false, moon: { fx: 0.52, y: 120 } }); }   // the bridge is open at its sides
  if (r.id === 'mirrors_5z') r.wsky = stormSky({ up: 80, near: false });   // (the long gallery's broken end)
  r.noPlate = true;
}

// a way between a and b only ever fallen through (no way up is built under it)
const drop = (a, b) => { for (const [p, q] of [[a, b], [b, a]]) ROOMS[p].links.filter((l) => l.to === q && (l.dir === 'N' || l.dir === 'S')).forEach((l) => { l.drop = true; }); };
// The Gallery's own changes to the castle's plan. The falls: the antechamber's and the workshop's glass traps into the
// maze (the grapple's rings under them the way back up), the hub's trap down the camera's light well (the Wall Kick's
// way up), the picture gallery's grave trap into the fly tower and the camera cellar's trap into the ballroom (the
// rings again). And the new ways: the Shade's stair from the lacquer hall's loft up to the bridge, the Hall of Mirrors'
// trap down to the long gallery's stair; the back stair's trap moved over its one long flight.
export function planMirrors({ relink, join }) {
  const M = (s) => 'mirrors_' + s;
  drop(M('5p'), M('5q')); drop(M('5r'), M('5q')); drop(M('5s'), M('5w')); drop(M('60'), M('61')); drop(M('5w'), M('65'));
  join(M('5o'), 66, 4, M('5y'), 66, 5, { hx: 32 });
  join(M('5v'), 70, 7, M('5z'), 70, 8, { hx: 17 });
  relink(M('5t'), M('5u'), { hx: 33 });
}
