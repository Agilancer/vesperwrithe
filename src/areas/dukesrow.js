// Dukes' Row of Phobos, laid out whole by hand (its plan too: `layDukesrow`) and painted whole at the bake
// (tools/art/phobos/dukes.mjs, tools/bake_rooms.mjs). The rich quarter on the hill under the Castle Approach, where the
// dukes keep their houses and gardens for Velscour while the city starves: cream stucco, dull gilt, clipped yew, every
// lamp lit. In at the Quiet Watch's garden gate from the Tanners' Steps to the Lower Garden (the hub) with its fountain;
// up the terrace stair the orangery and its stove house, down the grotto and the pump house, east the lime walk; from it
// the Hanging Terraces climb the hillside as a diamond, two stairs apart and two together again, to the garden front of the
// Ormolu house and the garden door of the west house. Up the west house's servants' stair the great kitchen and the
// ballroom, then the Row itself, the street of the dukes' houses; the Ormolu house's own way down from it is the imperial
// stair of its hall. Duke Ormolu waits in his garden; his cabinet of clocks has the key, and his postern stair comes up by
// its gilded grille to the Redoubt at the Row's east end, under the gate onto the Castle Approach. The Row's west end is
// the mews and the parade's back gate. Every hatch has a stair that runs through it.
// Rules: docs/WORLD_DIRECTIVE.md, docs/LEVEL_DESIGN.md.
import { TILE } from '../rooms.js';
import { shellOf, cutLinks } from '../castle.js';
import { kit, crossWall } from '../areakit.js';
import { phobosSky } from '../nightsky.js';

const HONEY = ['#e2be89', '#d39c57', '#8a6442', '#513a33', '#241717'], INK = '#0b0912';   // (the arena's own old pieces)
const open = (r, f) => { shellOf(r); r.noPlate = true; f(); cutLinks(r); };
const P = (x, y) => [x * TILE + 8, y * TILE];
const at = (kind, x, y, o) => ({ kind, x: x * TILE + 8, y: y * TILE, ...o });
// (these four as in src/areas/tanners.js)
const flight = (K, x, y, n, d) => { for (let i = 0; i < n; i++) K.air(x + i * d, y - i, x + i * d, y - i); return d > 0 ? K.up(x, y, n) : K.down(x - n + 1, y - n + 1, n); };
const lip = (K, x0, x1) => K.plat(x0, x1, 2);
const over = (r, moon, o) => { r.wsky = phobosSky({ moon, dukes: true, ...o }); };   // the night through the openings of a room that has a roof
const night = (r, moon, o) => { r.outdoor = true; r.wsky = phobosSky({ moon, dukes: true, ...o }); };
// a garden canal across a walk, one step down into it and one out
const canal = (r, K, x0, x1, y) => { K.air(x0, y, x1, y).down(x0 - 1, y, 1).up(x1 + 1, y, 1); (r.liquids = r.liquids || []).push({ kind: 'water', wade: true, x0, x1, y0: y, y1: y, look: 'woods' }); };

// The plan (src/phobos.js calls it in place of growing the district). Already set down: the Quiet Watch's garden gate
// off the Tanners' Steps (dukesrow_1), the hub (dukesrow_2), the foot of the Dukes' Redoubt under the Castle Approach's
// gilded gate (dukesrow_3), the parade's back gate down from Barracks Ward (dukesrow_4) and the mews past it
// (dukesrow_5). Map cells x -13..-3, y 5..12. Rooms are made in this order, so their names do not move.
export function layDukesrow({ A, room, join, relink }) {
  const row = room(-9, 5, 4, 1), stair = room(-9, 6, 1, 3), ball = room(-11, 6, 2, 1), kitchen = room(-11, 7, 2, 1), hall = room(-8, 6, 2, 2), front = room(-6, 7, 1, 1);   // 6 7 8 9 a b
  const terr = room(-8, 8, 3, 3), oran = room(-11, 10, 3, 1), lime = room(-7, 11, 3, 1), grot = room(-11, 12, 2, 1), post = room(-3, 5, 1, 2);                              // c d e f g
  const arena = room(-5, 6, 2, 2, 'boss'), relic = room(-3, 7, 1, 1, 'relic', { side: 'W', gives: A.gives });                                                             // h i
  const save1 = room(-12, 10, 1, 1, 'save', { side: 'E' }), warp1 = room(-12, 12, 1, 1, 'warp', { side: 'E' }), warp2 = room(-4, 5, 1, 1, 'warp', { side: 'W' });         // j k l
  const save2 = room(-10, 8, 1, 1, 'save', { side: 'E' }), save3 = room(-6, 6, 1, 1, 'save', { side: 'E' });                                                               // m n
  const s1 = room(-12, 6, 1, 1, 'secret', { side: 'E', gate: 'fake', prize: 'mana' }), s2 = room(-9, 12, 1, 1, 'secret', { side: 'W', gate: 'grate', prize: 'life' }), s3 = room(-4, 11, 1, 1, 'secret', { side: 'W', gate: 'dark', prize: 'arms' });   // o p q
  const hub = { id: 'dukesrow_2' }, redoubt = { id: 'dukesrow_3' }, mews = { id: 'dukesrow_5' };
  Object.assign(A, { arena, relic, approach: front, warp: warp1 });
  const J = (a, ax, ay, b, bx, by, o) => join(a.id, ax, ay, b.id, bx, by, o);
  // the Row: the mews from the parade's back gate, the street, the Redoubt at its east end (its stair up to the Approach), its wayring, the duke's postern
  J(mews, -10, 5, row, -9, 5); J(row, -6, 5, redoubt, -5, 5); J(redoubt, -5, 5, warp2, -4, 5); J(warp2, -4, 5, post, -3, 5); relink('dukesrow_3', 'approach_8', { hx: 10 });
  // down from the Row: the west house's area steps to the servants' stair; the Ormolu house's to the gallery of its stair hall
  J(row, -9, 5, stair, -9, 6, { hx: 10 }); J(row, -7, 5, hall, -7, 6, { hx: 14 });
  // the servants' stair, up from the terraces past its font to the street: the kitchen and the ballroom over it west, the jib door into the Ormolu house east
  J(stair, -9, 6, ball, -10, 6); J(stair, -9, 6, hall, -8, 6); J(stair, -9, 7, kitchen, -10, 7); J(stair, -9, 8, save2, -10, 8); J(stair, -9, 8, terr, -8, 8);
  J(ball, -11, 6, kitchen, -11, 7, { hx: 10 }); J(ball, -11, 6, s1, -12, 6);
  // the garden door: the garden front, the font over it, the duke's garden, and the stair down onto the terraces
  J(hall, -7, 7, front, -6, 7); J(front, -6, 7, save3, -6, 6, { hx: 4 }); J(front, -6, 7, arena, -5, 7); J(front, -6, 7, terr, -6, 8, { hx: 28 });
  J(arena, -4, 7, relic, -3, 7); J(relic, -3, 7, post, -3, 6, { hx: 26 });
  // the lower gardens: the hub, the orangery on the terrace over it and the stove house's font, the grotto under it and
  // its wayring in the pump house, the lime walk east to the ice house and up onto the terraces
  J(hub, -9, 11, oran, -9, 10, { hx: 14 }); J(hub, -10, 11, grot, -10, 12, { hx: 20 }); J(hub, -8, 11, lime, -7, 11);
  J(oran, -11, 10, save1, -12, 10); J(oran, -9, 10, terr, -8, 10); J(lime, -6, 11, terr, -6, 10, { hx: 8 }); J(lime, -5, 11, s3, -4, 11);
  J(grot, -11, 12, warp1, -12, 12); J(grot, -10, 12, s2, -9, 12);
}

const ROOM = {
  // The garden gatehouse: the Quiet Watch's gate in its wall, the porter's fire east of it.
  dukesrow_1(r, K) { K.air(1, 2, 78, 22).solid(1, 2, 30, 4).solid(50, 2, 78, 5); crossWall(r); },
  // The Lower Garden: the hub. The parterre between its clipped hedges, the grotto's stair going down out of the walk; the
  // great fountain; the terrace wall with the orangery on it and the stair up to it; the canal, and the topiary walk on
  // its bed. A bravo of the dukes' hire walks the parterre alone, a watchman the topiary.
  dukesrow_2(r, K) {
    night(r, { fx: 0.62, y: 56 }); K.air(1, 0, 158, 22).solid(84, 0, 119, 1);
    K.solid(20, 21, 27, 22).solid(46, 21, 53, 22);                             // the parterre's box hedges
    flight(K, 116, 22, 21, -1); lip(K, 94, 95);                                 // the orangery's stair, up against the terrace wall
    canal(r, K, 126, 131, 23);
    K.solid(140, 20, 150, 22).up(137, 22, 3, 22).down(151, 20, 3, 22);          // the topiary walk's bed
    K.ent('sign', 9, 23, { text: 'DUKES\' ROW. THE GARDENS OF THE GREAT HOUSES. THE QUIET WATCH KEEPS THE GATE, AND THE DUKES KEEP THE REST.' })
      .ent('sign', 57, 23, { text: 'THE GROTTO.' }).ent('sign', 119, 23, { text: 'THE ORANGERY, UP THE TERRACE STAIR.' }).ent('sign', 134, 23, { text: 'THE LIME WALK, AND THE HANGING TERRACES OVER IT.' })
      .ent('chest', 146, 20, { item: 'gold', id: r.id });
    K.foe('bravo', 37, 23).foe('watchman', 143, 20);
  },
  // The Redoubt's gate hall: under the gilded gate of the Castle Approach, the red guard on its stair.
  dukesrow_3(r, K) {
    K.air(1, 2, 38, 22); flight(K, 32, 22, 21, -1); lip(K, 10, 11);
    K.ent('sign', 35, 23, { text: 'THE DUKES\' REDOUBT. ITS GILDED GATE, UP THE STAIR, OPENS ONTO THE CASTLE APPROACH.' });
    K.foe('redshield', 13, 23).foe('redshield', 22, 23);
  },
  // The parade's back gate: the stair down from Barracks Ward, the dukes' own gate across the passage.
  dukesrow_4(r, K) { K.air(1, 2, 78, 22).solid(48, 2, 78, 5); crossWall(r); flight(K, 34, 22, 21, -1); lip(K, 12, 13); },
  // The mews: the coach house behind the great houses. The best coach stands packed for a journey nobody was let go on;
  // its roof is climbed, and the hayloft's sill from it.
  dukesrow_5(r, K) {
    night(r, { fx: 0.72, y: 60 }); K.air(1, 0, 38, 22); K.plat(14, 20, 19).plat(24, 28, 16);
    K.ent('sign', 33, 23, { text: 'THE MEWS, BEHIND THE GREAT HOUSES. DUKES\' ROW IS EAST, THE PARADE\'S BACK GATE WEST.' }).ent('chest', 26, 16, { item: 'gold', id: r.id });
    K.foe('watchman', 26, 23);
  },
  // Dukes' Row: the street of the great houses, on the crest of the hill. The west house, its area steps going down to the
  // servants' stair; the shut house on its perron, its coach at the door; the Ormolu house and its area; the garden wall,
  // where the red guard hold the street before the Redoubt.
  dukesrow_6(r, K) {
    night(r, { fx: 0.55, y: 54 }, { up: 40 }); K.air(1, 0, 158, 22);
    K.up(50, 22, 3, 22).solid(53, 20, 68, 22).down(69, 20, 3, 22);              // the shut house's perron
    K.plat(57, 64, 15).plat(54, 55, 18).plat(66, 67, 18);                         // the balcony over its door, and the pedestals it is got up to by
    K.plat(32, 38, 19).plat(120, 126, 19);                                       // the coaches' roofs
    K.ent('sign', 19, 23, { text: 'THE WEST HOUSE. ITS AREA STEPS GO DOWN TO THE SERVANTS\' STAIR.' }).ent('sign', 91, 23, { text: 'THE ORMOLU HOUSE. HIS GRACE\'S STAIR HALL IS BELOW.' }).ent('sign', 129, 23, { text: 'THE DUKES\' REDOUBT.' })
      .ent('chest', 61, 15, { item: 'gold', id: r.id });
    K.foe('watchman', 44, 23).foe('bravo', 61, 20).foe('watchman', 106, 23);
    K.sentry('redshield', 134, 23).sentry('redshield', 137, 23).sentry('redshield', 146, 23);
  },
  // The servants' stair: three storeys up the back of the west house, plain work behind the gilt. The terraces' door and
  // the font at its foot; a dog-leg to the kitchen's landing; one long flight to the family's floor, the ballroom west,
  // the jib door into the Ormolu house east; and up to the street.
  dukesrow_7(r, K) {
    K.air(1, 2, 38, 72); K.up(6, 72, 12).plat(18, 21, 61).down(8, 48, 13).solid(1, 48, 7, 49).plat(9, 17, 48).solid(18, 48, 38, 49);
    flight(K, 30, 47, 25, -1); K.solid(1, 23, 5, 24).plat(7, 11, 23).solid(12, 23, 38, 24);
    flight(K, 32, 22, 21, -1); lip(K, 10, 11);
    K.ent('sign', 24, 73, { text: 'THE SERVANTS\' STAIR. THE FAMILY IS NOT TO BE MET ON IT.' }).ent('sign', 34, 48, { text: 'THE GREAT KITCHEN IS WEST.' }).ent('chest', 36, 48, { item: 'gold', id: r.id });
    K.foe('blinker', 29, 73).foe('bravo', 22, 48).foe('redsword', 20, 23);
  },
  // The ballroom: the dukes' masque, stopped at midnight and never let end. Mirrors down one side, a musicians' gallery on
  // its stair at the far end where the clockwork still plays. The first time, one of the dancers is the duke's champion.
  dukesrow_8(r, K) {
    over(r, { fx: 0.4, y: 74 }, { up: 60 }); K.air(1, 2, 78, 22); flight(K, 68, 22, 8, -1); K.plat(42, 60, 15);
    K.ent('sign', 75, 23, { text: 'THE BALLROOM. THE MASQUE HAS NOT BEEN GIVEN LEAVE TO END.' }).ent('chest', 45, 15, { item: 'arms', id: r.id });
    K.foe('bravo', 28, 23).foe('duellistduke', 56, 23);
    r.scen = { type: 'hunt', title: 'THE MASQUE', text: 'THE DANCE IS SHUT IN WITH YOU, AND ONE OF THE MASKS IS THE DUKE\'S CHAMPION. CUT THE CHAMPION DOWN.', note: 'CUT DOWN THE CHAMPION', won: 'THE DANCE IS OVER',
      mark: { kind: 'duellistduke' }, spots: [P(22, 23), P(56, 23)], guard: [{ kind: 'bravo', dx: 52 }, { kind: 'bravo', dx: -52 }], pool: ['bravo', 'redsword', 'bravo'], points: [P(20, 23), P(36, 23), P(52, 23), P(48, 15), P(62, 23)], max: 3, every: 130 };
  },
  // The great kitchen: under the ballroom, a stair up to it for the dishes. A supper of forty covers kept hot for nobody;
  // the city's grain in sacks to the vault. The kitchen's great fire is the only honest thing in the house.
  dukesrow_9(r, K) {
    K.air(1, 2, 78, 22).solid(38, 2, 78, 4); flight(K, 32, 22, 21, -1); lip(K, 10, 11);
    K.ent('sign', 36, 23, { text: 'THE GREAT KITCHEN. SUPPER IS KEPT HOT. NOBODY HAS COME DOWN FOR IT.' }).ent('chest', 5, 23, { item: 'gold', id: r.id });
    K.foe('blackknight', 62, 23);
  },
  // The Ormolu house's stair hall: the imperial stair, two flights from one foot to a gallery each side, his grace over
  // the middle of it all. West gallery, the jib door to the servants' stair; east gallery, the last flight up to the Row;
  // under them the garden door. The duke's guard shut it on him the first time.
  dukesrow_a(r, K) {
    over(r, { fx: 0.5, y: 80 }, { up: 60 }); K.air(1, 2, 78, 47).solid(1, 23, 12, 24).solid(67, 23, 78, 24);
    flight(K, 37, 47, 25, -1); flight(K, 42, 47, 25, 1); flight(K, 76, 22, 21, -1); lip(K, 54, 55);
    K.ent('chest', 5, 48, { item: 'gold', id: r.id }).ent('sign', 70, 48, { text: 'THE GARDEN FRONT.' });
    K.foe('watchman', 60, 48).foe('bravo', 24, 48).foe('bloodacolyte', 10.5, 23);
    r.scen = { type: 'ambush', title: 'THE HALL IS SHUT', text: 'THE DUKE\'S GUARD HAS SHUT HIS STAIR HALL ON YOU. PUT DOWN ALL WHO COME.', zone: [1, 27, 78, 49],
      waves: [[at('redsword', 22, 48), at('redsword', 58, 48)], [at('redshield', 30, 48, { elite: true }), at('redsword', 64, 48), at('bloodacolyte', 71, 23)], [at('bloodacolyte', 14, 48), at('bravo', 56, 48)]] };
  },
  // The garden front: the loggia between the house and the duke's garden. Quiet. The font up its stair; the terraces' stair
  // down out of its floor.
  dukesrow_b(r, K) {
    over(r, { fx: 0.55, y: 66 }, { up: 60 }); K.air(1, 2, 38, 22); flight(K, 26, 22, 21, -1); lip(K, 4, 5);
    K.ent('sign', 35, 23, { text: 'HIS GRACE IS IN HIS GARDEN, AND IS NOT TO BE DISTURBED.' });
  },
  // The Hanging Terraces: the hillside between the lower garden and the houses, three terraces and four stairs laid as a
  // diamond. From the bottom walk two stairs go up apart to the two ends of the middle terrace, and from the middle of
  // that two more go up apart again, west to the west house's garden door, east to the foot of the garden front's stair.
  // The nymphaeum's fall under the middle terrace. Off the terraces' ends, the espaliers' ledges. The dukes' men have put out
  // the garden lamps.
  dukesrow_c(r, K) {
    night(r, { fx: 0.5, y: 74 }, { up: 60 }); K.air(1, 0, 118, 72).solid(86, 0, 118, 1);
    K.solid(1, 23, 37, 24).solid(89, 23, 118, 24).solid(35, 48, 91, 49);        // the upper terraces, west and east; the middle one
    flight(K, 62, 47, 25, -1); flight(K, 64, 47, 25, 1);                         // from the middle, up and apart
    flight(K, 10, 72, 25, 1); flight(K, 116, 72, 25, -1);                        // from the walk, up and together
    flight(K, 91, 22, 21, 1); lip(K, 112, 113);                                  // the garden front's stair
    K.plat(24, 29, 46).plat(13, 19, 44).plat(3, 8, 42); K.plat(97, 102, 46).plat(108, 114, 44);   // the espaliers' ledges
    K.ent('sign', 5, 73, { text: 'THE HANGING TERRACES. THE HOUSE IS AT THE TOP.' }).ent('sign', 96, 73, { text: 'DOWN: THE LIME WALK.' }).ent('sign', 5, 23, { text: 'THE WEST HOUSE, BY ITS GARDEN DOOR.' })
      .ent('chest', 5, 42, { item: 'gold', id: r.id }).ent('vessel', 111.5, 44, { what: 'life', id: r.id })
      .ent('brazier', 26, 23, { kindle: true }).ent('brazier', 80, 48, { kindle: true }).ent('brazier', 46, 73, { kindle: true });
    K.foe('watchman', 104, 23).foe('bravo', 48, 48).foe('redsword', 72, 73).foe('bloodacolyte', 74, 48);
    r.scen = { type: 'kindle', title: 'THE DARK TERRACES', text: 'THE DUKE\'S MEN HAVE PUT OUT THE GARDEN LAMPS AND WAIT IN THE DARK. KINDLE ALL THREE.', note: 'KINDLE THE GARDEN LAMPS', won: 'THE TERRACES ARE LIT', pool: ['bravo', 'watchman', 'redsword'], max: 3, every: 115 };
  },
  // The orangery: the long glass house on the terrace over the Lower Garden, its orange trees in their tubs, the stove
  // staging in the middle of it with the gardeners' gallery over.
  dukesrow_d(r, K) {
    over(r, { fx: 0.62, y: 70 }, { up: 30 }); K.air(1, 2, 118, 22); K.up(34, 22, 3, 22).solid(37, 20, 64, 22).down(65, 20, 3, 22); K.plat(44, 57, 16);
    K.ent('sign', 6, 23, { text: 'THE ORANGERY. ITS STOVE HOUSE IS WEST, AND A FONT IS KEPT IN IT.' }).ent('sign', 92, 23, { text: 'THE LOWER GARDEN IS DOWN THIS STAIR. THE TERRACES ARE EAST.' }).ent('vessel', 46, 16, { what: 'mana', id: r.id });
    K.sentry('blindaugur', 53, 16); K.foe('redsword', 26, 23).foe('watchman', 78, 23);
  },
  // The Lime Walk: the pleached allee along the foot of the terraces. The terraces' stair up through their footing; then
  // the clipped limes, whose square heads are walked on one to the next, each a step higher, to what a gardener left on the
  // last. The ice house at the end of the walk.
  dukesrow_e(r, K) {
    night(r, { fx: 0.68, y: 58 }); K.air(1, 0, 118, 22).solid(40, 0, 64, 1); flight(K, 31, 22, 21, 1); lip(K, 52, 53);
    K.plat(66, 72, 19).plat(77, 83, 16).plat(88, 94, 14).plat(99, 105, 12);
    K.ent('sign', 8, 23, { text: 'THE LIME WALK. THE HANGING TERRACES ARE UP THE STAIR.' }).ent('chest', 103, 12, { item: 'arms', id: r.id }).ent('sign', 112, 23, { text: 'THE ICE HOUSE.' });
    K.foe('redsword', 24, 23).foe('bravo', 58, 23).foe('greatbow', 96, 23);
  },
  // The grotto: under the Lower Garden's fountain. Shells and tufa, the river god's trough across the floor in two reaches;
  // the acolytes keep their lamps burning in it: put them out the first time down.
  dukesrow_f(r, K) {
    K.air(1, 2, 78, 22).solid(1, 2, 14, 6).solid(15, 2, 34, 4).solid(35, 2, 42, 3).solid(70, 2, 78, 6); flight(K, 43, 22, 21, 1); lip(K, 64, 65); canal(r, K, 19, 24, 23); canal(r, K, 32, 36, 23);
    K.candles(23, 13, 28, 50, 72);
    K.ent('sign', 5, 23, { text: 'THE PUMP HOUSE. A WAYRING IS KEPT IN IT.' });
    K.foe('bloodacolyte', 28.5, 23).foe('bloodacolyte', 60, 23).foe('bloodacolyte', 66, 23);
    r.scen = { type: 'snuff', title: 'THE BLOOD LAMPS', text: 'THE ACOLYTES BURN THEIR LAMPS IN THE DUKE\'S GROTTO. PUT OUT EVERY ONE.', pool: ['bloodacolyte'], points: [P(12, 23), P(48, 23), P(72, 23)], max: 3, every: 110 };
  },
  // The duke's postern: his private stair from his cabinet up to the Redoubt, a gilded grille in the wall across it (it opens
  // to his key). Over it his closet, where the street is watched from behind a curtain.
  dukesrow_g(r, K) {
    over(r, { fx: 0.3, y: 70 }, { up: 60 }); K.air(1, 2, 38, 47).solid(1, 23, 5, 24).plat(7, 14, 23).solid(15, 23, 38, 24); K.up(4, 47, 12).plat(16, 19, 36).down(6, 23, 13);
    r.bars.push({ kind: 'phobos', look: 'gGilded', needs: 'ph_gilded', text: 'THE DUKE\'S POSTERN. ITS GRILLE OPENS TO HIS GILDED KEY.', x0: 22, y0: 43, x1: 22, y1: 47 }); for (let y = 43; y <= 47; y++) r.bm[y * r.w + 22] = 1; crossWall(r);
    K.ent('sign', 19, 48, { text: 'THE DUKE\'S CABINET IS DOWN THE STAIR BEYOND THE GRILLE.' }).ent('chest', 34, 23, { item: 'gold', id: r.id });
  },
  // The duke's cabinet: his clocks, every one of them stopped at the hour he dines. The Gilded Key; his private stair up.
  dukesrow_i(r, K) { K.air(1, 2, 38, 22); flight(K, 9, 22, 21, 1); lip(K, 30, 31); r.ent('relic', 28, 23, { abil: r.gives }); K.candles(23, 35); },
};
const lowVault = (r, K, y) => { const N = r.links.filter((l) => l.dir === 'N').map((l) => l.i * 40 + l.hx); for (let x = 1; x < K.W - 1; x++) if (!N.some((h) => x >= h && x <= h + 5)) K.solid(x, 2, x, y); };
const steps = (r, K) => { for (const l of r.links) { const f = l.j * 25 + l.f, n = K.H - 2 - f; if (n <= 0 || n > 12) continue; if (l.dir === 'W') K.solid(1, f, 4, K.H - 3).down(5, f, n, K.H - 3); else if (l.dir === 'E') K.solid(K.W - 5, f, K.W - 2, K.H - 3).up(K.W - 5 - n, K.H - 3, n, K.H - 3); } };

// The duke's garden is his module's own ground still (src/bosses/dukesrow.js: the lords are another's work), dressed from the Row's old pieces
function dukesGarden(r, K) {
  const house = (r.feats || []).find((f) => f.k === 'mansion');
  if (house) {
    r.feats = r.feats.filter((f) => f !== house); K.prop('bgobj/drb_ormolu_mansion', house.x / TILE, house.y / TILE, { dim: 0.42 });
    for (const f of r.feats) if (!f.layer && Math.abs(f.x - house.x) < 12 * TILE + ((f.tw || 4) * TILE) / 2) f.layer = 'over';   // the fountain and what stands before the house, still behind him
  }
  r.noPlate = true; K.par('par_sil_velscour', 0.04, 120, { ground: INK }).par('par_sil_yews', 0.16, 56, { dim: 0.3, ground: INK }).par('par_sil_topiary_skyline', 0.45, 18, { dim: 0.52, ground: INK });
  return K.skin('dr_yew_niche', 'dr_mown_turf', undefined, 2, 0.26).tone(0.7, HONEY, true).platKind('drp_balustrade');
}

export function buildDukesrow(r, inside) {
  const f = ROOM[r.id];
  if (f && !['relic', 'vest', 'warp', 'save'].includes(r.kind)) { const K = kit(r); return open(r, () => f(r, K)); }
  inside(r); const K = kit(r);
  if (r.kind === 'boss') return dukesGarden(r, K);
  r.ents = r.ents.filter((e) => e.type !== 'candle');   // the houses are lit by their lustres and their lamps, painted with them
  r.noPlate = true;
  if (f) return f(r, K);
  if (r.gate === 'dark') { K.air(1, 7, 38, 17); crossWall(r, 24, 0); }
  lowVault(r, K, r.kind === 'save' ? 4 : 6); steps(r, K);
}
