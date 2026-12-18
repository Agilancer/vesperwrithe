// The Ossuary Catacombs scenery, FLOOR builder (sf_), all `at: 'floor'`, back layer. Straker is 64 px tall; 1 m is about 37 px.
// Lit flames only at 70+ over the floor (a small flame low over the floor is the game's candle): the two lampstands; every low lamp is cold.
// No skulls anywhere; bone only as the monks built it (furniture, a garland, a column) or sorted in bins and on shelves, ends showing.
// ROSTER (33 pieces, parts a..d; key, title, size w x h over the floor, what and why)
//  a  sf_lamp_tree      a bronze lamp tree           30 x 88  a turned bronze shaft on three lion-paw legs, two scrolled arms and a top dish
//                                                              carrying clay lamps; two burn (flames at ~78 and ~88), the right arm's is out
//  a  sf_bone_lamp      the monks' bone lampstand    22 x 84  a column of long bones bundled three to a stage, four stages bound with bronze
//                                                              collars, femur struts to a tufa socket, a bronze pan and a lit clay lamp on top
//  a  sf_amphora_rack   amphorae in a sand trough    46 x 38  three oil amphorae of three kinds (a globular one, a tall slender one, a small
//                                                              one) stood toe-down in a sand-filled oak trough, leant on a rail, pitch stoppers
//  a  sf_amphora_broken a broken amphora            46 x 16  a slender amphora lying on its side, snapped across the belly, the toe end
//                                                              rolled apart, neck and handle whole, three sherds before it
//  a  sf_oil_jar        the lamp-oil jar            36 x 40  a great coarse storage jar on a ring of tufa stones, a board lid weighted with a
//                                                              stone, a bronze dipper hooked on the rim, a trefoil jug at its foot
//  a  sf_lamp_steps     the lamp-filler's steps     52 x 30  a stepped oak stand of cold lamps in profile (air between them), a bronze filler, wick
//                                                              on the floor tread: the lamps of the galleries waiting to be filled
//  a  sf_situla_stand   a holy-water situla         28 x 50  a bronze bucket with a flared lip and incised arcades hung by its bail from a
//                                                              bronze crook stand in a tufa socket, its sprinkler leant in it
//  a  sf_drip_basin     a basin under a seep        42 x 22  a trough cut from one tufa block on two chocks, the water lying level, lime crust
//                                                              grown on its lip and down its face where the drip falls, a bronze cup on the rim
//  b  sf_ossuary_box    a stone ossuary on a bench  38 x 28  a limestone bone-box (30 x 20 with its lid) with a gabled lid and corner
//                                                              acroteria, two raised lozenges under a zigzag band, on a tufa bench; a worn scratched mark (no letters)
//  b  sf_sarc_front     a broken sarcophagus front  52 x 28  a columnar marble front: three round-arched bays on twisted colonnettes, broken
//                                                              off jagged at the right, propped on a tufa block, its shard on the floor
//  b  sf_lion_foot      a sarcophagus lion foot     27 x 28  side-on: the broken chest corner on top, a fur break, a muscled foreleg drawn
//                                                              in at the wrist, a paw of three toes forward with claw tips on the floor
//  b  sf_column_drum    a fallen column             58 x 31  the fluted stump of a marble column on its moulded base, broken above, and the
//                                                              next drum fallen beside it on its side, an astragal round its end
//  b  sf_loculus_slabs  closing slabs              40 x 36  a marble closing slab cut with a dove and an anchor and worn letter-ghosts, a
//                                                              broken slab of two mortared tiles leant against it
//  b  sf_tufa_fall      a fall of tufa              66 x 30  pick-marked tufa blocks fallen from a vault, one carrying the edge of a loculus,
//                                                              rubble and grit fanned at the foot
//  b  sf_block_rollers  a tufa block on rollers     54 x 24  a squared tufa block on an oak roller lying side-on, an iron bar under its end
//  b  sf_prie_dieu      a stone kneeler             30 x 38  a tufa kneeling step worn into two knee hollows and a sloped book desk (36)
//  b  sf_votive_table   a votive table              38 x 38  a tufa mensa (top 35) on a pier with offerings: cold lamps, a bronze bowl,
//                                                              a clay ex-voto foot, a little jug
//  c  sf_bone_bench     a bench on bone piers       58 x 20  a tufa slab seat (17) on two piers of long bones laid crosswise, ends showing
//  c  sf_bone_chair     the abbot's bone chair      30 x 58  a chair (seat 18) framed in long bones, a crest of vertebrae, an oak seat
//  c  sf_garland_stand  a vertebra garland on posts 60 x 36  two tufa posts with bone-knuckle caps and a garland of vertebrae swagged
//                                                              between them (low point 16, the pendant 10 clear of the floor): the rail before a bone chapel
//  c  sf_bone_cabinet   the ossuary press           40 x 74  a tall oak press with open shelves of sorted bones (femur ends, humerus ends,
//                                                              tied bundles of ribs, vertebrae in a basket)
//  c  sf_bone_bin       a bin of long bones         30 x 34  a withy bin of long bones stood on end, knuckles up
//  c  sf_bone_load      a sledge of long bones      58 x 26  long bones stacked like cordwood on an oak sledge, roped, a tow rope coiled
//  c  sf_sorting_bench  the sorting bench           60 x 40  an oak trestle table (34) with three trays of sorted bones (ribs, vertebrae,
//                                                              small bones), a basket of long bones under it
//  c  sf_bell_frame     a bell in a bone frame      30 x 38  a bronze handbell hung in a low frame of two long-bone uprights and a lashed bar
//  d  sf_register_lectern the register of the dead  28 x 48  an oak lectern (desk at 17 degrees, a stop lip) with the book open on it
//  d  sf_pick_basket    a fossor's pick and basket  40 x 34  a double-headed digging pick leant head-up on a two-handled withy basket of spoil
//  d  sf_tile_stack     sealing tiles              48 x 29  square tiles stacked flat (mortar crust, dark core), two leant face-on, chipped
//  d  sf_mortar_tub     a mortar trough            54 x 29  an oak trough of lime mortar on skids, a trowel in it, a shovel leant on it
//  d  sf_painter_trestle the fresco painter's stool  52 x 40 a low trestle with pots of ochre, green earth and madder, brushes in a jar,
//                                                              a lime bucket under it
//  d  sf_step_ladder    the loculi ladder           36 x 86  a tall oak step-ladder (platform at 78) for the upper tiers of niches, a tool tray
//  d  sf_pilgrim_rest   a pilgrim's rest            36 x 60  a tufa seat block (18) with a pilgrim's staff and gourd leant on it, a scrip bag
//                                                              and a broad hat with a shell
//  d  sf_chasse_pillar  a reliquary on a pillar     30 x 58  a house-shaped reliquary along its long side (three blind arches, one sloped
//                                                              roof band, a knuckle crest, a bell finial at one end) in dull bronze strips on a short tufa pillar
import { mk, item, shape, cy, cH, bx, tufa, longBone, clayLamp, wick, stamp, post, beam, pole, cord, lash, stone, water, soot, stain, down, on, run, grid,
  H, cl, idx, TU, OB, CL, DP, BZ, VG, WD, BK, I, HL, RU, BT, RB, RG, LM, CRM, MB, DT, TF, LS, FL } from './_scenery_kit.mjs';

// 1 a bronze lamp tree: a turned shaft on three lion-paw legs, two scrolled arms and a top dish, each carrying a clay lamp
const lampTree = () => mk(32, 90, (img) => {
  const cx = 16, yb = 89, F = [];
  // the three legs: two splayed out to the sides in an S, one toward us, each ending in a lion paw on the floor
  for (const [sx, ex] of [[-1, 4], [1, 28]]) { const pts = []; for (let k = 0; k <= 12; k++) { const t = k / 12; pts.push([cx + sx * (1 + t * 9 + Math.sin(t * Math.PI) * 2.2), 77 + t * 10 - Math.sin(t * Math.PI * 0.9) * 1.5]); }
    for (let k = 0; k + 1 < pts.length; k++) { pole(img, pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], BZ, 3, 2); }
    grid(img, ex - 2, yb - 2, sx < 0 ? ['.bbl', 'sbsb'] : ['lbb.', 'bsbs'], { s: BZ[2], b: BZ[3], l: BZ[4] }); }
  for (let j = 80; j < yb - 1; j++) { img.px(cx - 1, j, BZ[2]); img.px(cx, j, BZ[3]); img.px(cx + 1, j, BZ[4]); }
  grid(img, cx - 2, yb - 2, ['.bll.', 'sbsbs'], { s: BZ[2], b: BZ[3], l: BZ[4] });
  // the turned shaft: a slender baluster with knops, a collar where the legs meet
  shape(img, (s) => { s.turn(cx + 0.5, [[74, 3], [76, 4.5], [79, 4.5], [81, 2.5]], 1); s.rect(cx - 1, 14, 3, 60, 2);
    for (const y of [62, 44, 27]) s.turn(cx + 0.5, [[y, 1.5], [y + 1, 3], [y + 2, 3], [y + 3, 1.5]], 3); s.turn(cx + 0.5, [[10, 2], [12, 3.5], [14, 2]], 3); },
    { 1: cy(BZ, 3), 2: cy(BZ, 3, { hi: 0, lo: 0 }), 3: cy(BZ, 3) });
  // the arms: scrolls from a collar at 27 curling out and up to a dish each side
  for (const [sx, ex] of [[-1, 6], [1, 26]]) { const pts = []; for (let k = 0; k <= 14; k++) { const t = k / 14; pts.push([cx + 0.5 + sx * (1.5 + t * (Math.abs(ex - cx) - 1.5)), 26 - Math.sin(t * Math.PI * 0.8) * 4 - t * 6]); }
    for (let k = 0; k + 1 < pts.length; k++) pole(img, pts[k][0], pts[k][1], pts[k + 1][0], pts[k + 1][1], BZ, 3, 2);
    // the curl under the arm where it leaves the collar
    const kx = cx + sx * 4; img.px(kx, 28, BZ[3]); img.px(kx + sx, 29, BZ[2]); img.px(kx + sx * 2, 28, BZ[3]); img.px(kx + sx * 2, 27, BZ[4]);
    // the dish: a shallow pan seen edge-on, lit rim, dark under
    for (let i = -4; i <= 4; i++) { img.px(ex + i, 19, BZ[i > 1 ? 5 : 4]); if (Math.abs(i) < 4) img.px(ex + i, 20, BZ[i > 1 ? 3 : 2]); } }
  // the top dish, wider, on the shaft's cap
  for (let i = -5; i <= 5; i++) { img.px(cx + i, 9, BZ[i > 2 ? 5 : 4]); if (Math.abs(i) < 5) img.px(cx + i, 10, BZ[i > 2 ? 3 : 2]); }
  // the lamps: left lit (nozzle out to the left), right cold, the top one lit
  const wl = clayLamp(img, 6, 19, { dir: -1, R: HL, b: 4 }); F.push(wick(img, wl[0], wl[1], 4));
  clayLamp(img, 26, 19, { dir: 1, R: HL, b: 4 }); soot(img, 31, 17, 2, 2);
  const wt = clayLamp(img, cx + 1, 9, { dir: 1, big: true, R: HL, b: 4 }); F.push(wick(img, wt[0], wt[1], 5));
  // verdigris where the oil runs and the hand takes the stand, in clusters: the collar foot, the shaft knops' undersides, a paw
  for (const [x, y] of [[cx - 2, 81], [cx - 1, 82], [cx + 1, 46], [cx, 47], [cx - 1, 64], [4, 88], [5, 88], [cx, 30], [cx + 1, 31]]) on(img, x, y, VG[1]);
  for (const [x, y] of [[cx + 2, 81], [cx + 1, 29]]) on(img, x, y, VG[2]);
  return F; });

// 2 the monks' bone lampstand: four stages of paired long bones, knuckle to knuckle, lashed at every joint, femur struts to a tufa socket
const boneLamp = () => mk(24, 86, (img) => {
  const cx = 12, yb = 85, F = [];
  tufa(img, 5, yb - 7, 15, 8, { seed: 7, band: 3 });
  // the struts: a femur each side from the column's foot down to the socket's ends
  longBone(img, 8, 62, 3, yb - 3, { cond: true, w: 1, e: 1.8 }); longBone(img, 16, 62, 21, yb - 3, { cond: true, w: 1, e: 1.8 });
  // the column: stages of two long bones side by side with a dark gap between (a third, in shade, behind), their knuckles meeting at
  // the joints and swelling out past the twine lashed round each joint
  const joints = [78, 62, 46, 30, 14];
  for (let k = 0; k < 4; k++) { const y1 = joints[k] - 2, y0 = joints[k + 1] + 2;
    longBone(img, cx + 0.5, y0 + 2, cx + 0.5, y1 - 2, { w: 0.7, e: 1.2, b: 1, crown: false });
    longBone(img, cx - 2.5, y0, cx - 2.5, y1, { w: 0.9, e: 2.3, cond: k % 2 === 0 });
    longBone(img, cx + 3.5, y0, cx + 3.5, y1, { w: 0.9, e: 2.3, cond: k % 2 === 1 }); }
  for (const y of joints.slice(1, 4)) for (let k = 0; k < 2; k++) for (let i = -3; i <= 4; i++) img.px(cx + i, y - 1 + k, idx(RB, 2 + (i > 2 ? 1 : 0) - k + ((i + k) % 3 === 0 ? -1 : 0)));
  for (let k = 0; k < 2; k++) for (let i = -4; i <= 5; i++) img.px(cx + i, 76 + k, idx(RB, 2 + (i > 3 ? 1 : 0) - k));
  lash(img, 7, 63, 3); lash(img, 15, 63, 3);
  // the crown: a bronze pan on the top knuckles, a lamp on it, lit
  for (let i = -5; i <= 6; i++) { img.px(cx + i, 12, BZ[i > 3 ? 5 : 4]); if (i > -5 && i < 6) img.px(cx + i, 13, BZ[i > 3 ? 3 : 2]); } for (let i = -2; i <= 3; i++) img.px(cx + i, 14, BZ[1]);
  const w = clayLamp(img, cx, 12, { dir: 1, big: true }); F.push(wick(img, w[0], w[1], 5));
  // oil run down from the pan over the top stage, dark
  for (let j = 15; j < 22; j++) on(img, cx + 4, j, j > 19 ? DT[2] : DT[1]);
  return F; });

// 3 amphorae in a sand trough: a globular olive-oil amphora, a tall slender one with long handles, a small one; leant on a rail
const amphoraRack = () => mk(46, 40, (img) => {
  const yb = 39;
  // the rail behind them: two oak posts and a pole at 26 over the floor
  post(img, 2, 10, 3, 29, WD, 2, { seed: 3 }); post(img, 41, 10, 3, 29, WD, 2, { seed: 4 }); pole(img, 2, 13, 44, 13, WD, 3, 2);
  // a: the globular amphora (rust clay): toe, round belly, short neck, two ear handles
  shape(img, (s) => { s.turn(11.5, [[33, 1], [34, 2]], 1); s.turn(11.5, [[16, 3], [18, 6], [21, 7.5], [25, 7.5], [29, 6], [32, 3], [33, 1.5]], 1); s.turn(11.5, [[11, 2], [16, 2.5]], 2); s.rect(9, 10, 6, 2, 3); }, { 1: cy(RU, 2), 2: cy(RU, 2), 3: cy(RU, 3) });
  for (const [hx, sg] of [[7, -1], [16, 1]]) { img.px(hx - sg, 11, RU[sg > 0 ? 3 : 2]); img.px(hx, 12, RU[sg > 0 ? 3 : 2]); img.px(hx + sg, 13, RU[2]); img.px(hx + sg, 14, RU[1]); img.px(hx, 15, RU[1]); }
  run(img, 10, 10, 4, DP[1]); run(img, 10, 9, 4, DP[2]);                                                             // pitch stopper
  // b: the tall slender amphora (hall clay): long toe, slim body, long neck, high bifid handles
  shape(img, (s) => { s.turn(25.5, [[30, 1], [34, 1.5]], 1); s.turn(25.5, [[12, 3.5], [15, 5], [20, 5], [26, 4], [30, 1.5]], 1); s.turn(25.5, [[3, 1.5], [12, 2]], 2); s.rect(24, 2, 4, 2, 3); }, { 1: cy(HL, 4), 2: cy(HL, 4), 3: cy(HL, 5) });
  for (const [hx, sg] of [[21, -1], [30, 1]]) { for (let j = 5; j < 12; j++) img.px(hx, j, HL[sg > 0 ? 5 : 3]); img.px(hx - sg, 4, HL[4]); img.px(hx - sg * 2, 4, HL[4]); }
  run(img, 24, 1, 4, DP[2]);
  // c: the small spatheion (boot clay), a little body on a slim toe
  shape(img, (s) => { s.turn(36.5, [[32, 1], [34, 1]], 1); s.turn(36.5, [[19, 2.5], [21, 3.5], [28, 3.5], [32, 1.5]], 1); s.turn(36.5, [[15, 1.5], [19, 1.5]], 2); }, { 1: cy(BT, 3), 2: cy(BT, 3) });
  img.px(34, 17, BT[2]); img.px(39, 17, BT[3]); run(img, 35, 14, 3, DP[2]);
  // painted dipinti gone to worn strokes (no letters), and a drip of oil gone black down a belly
  for (const [x, y, n] of [[9, 22, 3], [8, 24, 4], [24, 17, 2], [25, 19, 3]]) for (let i = 0; i < n; i++) on(img, x + i, y, DT[1]);
  for (let j = 18; j < 27; j++) on(img, 15, j, j > 24 ? RU[1] : DT[2]);
  // the trough of sand: an oak box, the sand heaped a little over its lip round the toes
  beam(img, 1, 33, 44, 6, WD, 2, { seed: 7 }); for (let i = 1; i < 45; i++) img.px(i, 36, WD[1]);
  for (let i = 2; i < 44; i++) { const t = 1 + Math.round(Math.sin(i / 3.3) * 0.6 + 0.5); for (let j = 0; j < t; j++) img.px(i, 33 - j, j === t - 1 ? TU[3] : TU[2]); }
  return []; });

// 4 a broken amphora lying on its side: a slender amphora snapped across the belly, the toe end rolled a little apart, the inside dark
//   through the break; its neck, handle and mouth whole; three sherds before it
const amphoraBroken = () => mk(48, 17, (img) => {
  const yb = 16, ay = 9;
  // the profile along its length: mouth, neck, shoulder, a long body tapering to a spike toe
  const prof = (x) => x < 3 ? 0 : x < 5 ? 2 : x < 10 ? 1.5 : x < 14 ? 1.5 + (x - 10) * 1.0 : x < 30 ? 5.5 - (x - 14) * 0.06 : x < 39 ? 4.5 - (x - 30) * 0.38 : x < 45 ? 1 : 0;
  const drawPiece = (xa, xb, dy) => { for (let x = xa; x < xb; x++) { const r = prof(x); if (r <= 0) continue; const y0 = Math.round(ay + dy - r), y1 = Math.round(ay + dy + r);
    for (let y = y0; y <= y1; y++) { const v = (y - y0 + 0.5) / (y1 - y0 + 1); img.px(x, y, idx(RU, 2 + (v < 0.2 ? 1 : v < 0.45 ? 1 : v < 0.75 ? 0 : -1) + (x === xb - 1 && xb < 45 ? 0 : 0))); } } };
  drawPiece(3, 25, 0); drawPiece(28, 45, 1);
  // the rolled mouth and the handle: a loop from under the mouth arching to the shoulder
  for (let y = ay - 2; y <= ay + 2; y++) { img.px(3, y, HL[y < ay ? 6 : 4]); img.px(4, y, HL[y < ay ? 5 : 3]); } img.px(2, ay, DP[1]); img.px(2, ay - 1, DP[1]);
  for (const [x, y, c] of [[5, ay - 2, RU[2]], [6, ay - 3, RU[3]], [6, ay - 4, RU[3]], [7, ay - 5, RU[4]], [8, ay - 6, RU[3]], [9, ay - 6, RU[3]], [10, ay - 6, RU[3]], [11, ay - 5, RU[2]], [12, ay - 4, RU[2]], [13, ay - 4, RU[1]]]) img.px(x, y, c);
  // the break: jagged ends facing each other, the wall's thickness lit on the near piece, the inside black through the gap
  for (let y = ay - 5; y <= ay + 5; y++) { const j = Math.round(H(y, 3, 7) * 1.6); for (let k = 0; k < j; k++) img.px(24 - k, y, 0); if (img.a(24 - j, y)) img.px(24 - j, y, RU[4]); if (img.a(23 - j, y) && y < ay + 2) img.px(23 - j, y, DP[1]); }
  for (let y = ay - 4; y <= ay + 6; y++) { const j = Math.round(H(y, 5, 9) * 1.6); for (let k = 0; k < j; k++) img.px(28 + k, y, 0); if (img.a(28 + j, y)) img.px(28 + j, y, y < ay + 2 ? DP[1] : RU[1]); }
  for (let x = 19; x < 23; x++) for (let y = ay - 3; y <= ay; y++) if (img.a(x, y) && (x - 19) + (ay - y) > 3) img.px(x, y, DP[x === 22 ? 1 : 0]);
  // painted marks gone to worn strokes on the shoulder (no letters), lime freckling the belly where it lay in the seep
  for (const [x, y, n] of [[15, ay - 2, 3], [16, ay, 2]]) for (let i = 0; i < n; i++) on(img, x + i, y, RU[1]);
  for (const [x, y] of [[33, ay + 3], [34, ay + 3], [36, ay + 2]]) on(img, x, y, LM[1]);
  // three sherds on the floor in front: curved pieces, convex side up, lit on top
  for (const [x, w, h] of [[12, 5, 2], [25, 6, 2], [40, 5, 1]]) for (let i = 0; i < w; i++) { const t = Math.round(h * Math.sin((i + 0.5) / w * Math.PI)); for (let j = 0; j <= t; j++) img.px(x + i, yb - j, j === t ? RU[3] : j === 0 ? RU[1] : RU[2]); }
  return []; });

// 5 the lamp-oil jar: a great coarse jar sunk in a ring of tufa stones, a board lid and a weight stone, a dipper hooked over the rim, a jug
const oilJar = () => mk(38, 41, (img) => {
  const yb = 40, cx = 16;
  // the jar: a heavy ovoid with a high shoulder and a narrow foot sunk into the stones, a thick rolled rim
  shape(img, (s) => s.turn(cx, [[7, 7.5], [8, 9.5], [10, 11.5], [14, 12.5], [20, 12], [27, 10], [32, 7.5], [36, 5]], 1), { 1: cy(CL, 3) });
  for (let i = -9; i <= 9; i++) { img.px(cx + i, 5, CL[i > 3 ? 5 : 4]); img.px(cx + i, 6, CL[i > 3 ? 4 : 3]); } for (let i = -7; i <= 7; i++) img.px(cx + i, 7, CL[1]);
  // a cord-impressed band round the shoulder and a combed wave below it
  for (let i = -11; i <= 11; i++) { on(img, cx + i, 12, CL[2]); if ((i + 20) % 3 === 0) on(img, cx + i, 13, CL[2]); }
  for (let i = -11; i <= 10; i++) on(img, cx + i, 18 + Math.round(Math.sin(i / 2) * 1), CL[2]);
  // the ring of tufa stones it is set in (three faces seen), over its foot
  tufa(img, 2, yb - 8, 10, 9, { seed: 3, band: 3, pores: false }); tufa(img, 11, yb - 6, 10, 7, { seed: 5, band: 3, pores: false }); tufa(img, 20, yb - 9, 9, 10, { seed: 6, band: 3, pores: false });
  // the board lid over the mouth, the weight stone on it
  beam(img, cx - 9, 3, 19, 2, WD, 2, { seed: 2 }); tufa(img, cx - 3, 0, 6, 4, { seed: 8, pick: false, pores: false, b: 2 });
  // the dipper: its hooked handle over the rim, hanging down the jar's lit shoulder to a round bronze cup
  for (const [x, y, c] of [[24, 3, BZ[4]], [25, 3, BZ[5]], [26, 4, BZ[4]], [26, 5, BZ[3]]]) img.px(x, y, c); for (let j = 6; j < 19; j++) img.px(26 + (j > 12 ? 1 : 0), j, BZ[j < 9 ? 4 : 3]);
  shape(img, (s) => { s.turn(27.5, [[19, 3.5], [21, 3.5], [23, 2.5], [24, 1.5]], 1); }, { 1: cy(BZ, 3) }); run(img, 24, 19, 8, BZ[5]);
  // oil runs dark down the jar from under the lid on the lit side
  for (const [x, n] of [[20, 10], [22, 6]]) for (let j = 0; j < n; j++) on(img, x, 8 + j, j > n - 3 ? CL[2] : CL[1]);
  // a trefoil jug at its foot, to the right: a pinched mouth, a strap handle
  shape(img, (s) => { s.turn(33, [[28, 1.5], [30, 2], [33, 3.5], [37, 3.5], [40, 2.5]], 1); }, { 1: cy(HL, 4) });
  for (const [x, y, c] of [[31, 27, HL[5]], [32, 26, HL[5]], [34, 26, HL[6]], [35, 27, HL[5]], [30, 29, HL[3]], [29, 30, HL[3]], [29, 31, HL[3]], [30, 32, HL[2]]]) img.px(x, y, c);
  return []; });

// 6 the lamp-filler's steps: a little stepped oak stand of three treads, each narrower than the one below and carried on short posts
//   standing on it, open between (the wall shows through), with cold lamps in profile waiting to be filled (terracotta, grey ware, a bronze
//   one with a lid knob), air between them, a bronze filler jug on the top tread, a coil of wick at the end of the floor tread
const lampSteps = () => mk(54, 31, (img) => {
  const yb = 30, T = [[1, 53, yb - 4], [4, 50, yb - 13], [11, 43, yb - 22]];
  for (const x of [2, 24, 47]) post(img, x, yb - 1, 5, 2, WD, 1, { top: false });
  for (let k = 1; k < 3; k++) { const [x0, x1, y] = T[k], yl = T[k - 1][2]; for (const x of [x0 + 1, x1 - 3]) post(img, x, y + 3, 2, yl - y - 3, WD, 1, { top: false }); }
  for (const [x0, x1, y] of T) beam(img, x0, y, x1 - x0, 3, WD, 2, { seed: y });
  // the lamps (9 x 5, nozzles to the right) with air between them; a bronze filler jug on the top tread
  const lamp = (cx, y, R, b) => clayLamp(img, cx, y, { dir: 1, R, b });
  lamp(12, yb - 4, CL, 3); lamp(26, yb - 4, LS, 4); lamp(40, yb - 4, CL, 2);
  lamp(19, yb - 13, BZ, 3); lamp(32, yb - 13, CL, 4); for (const [x, c] of [[20, BZ[4]], [21, BZ[5]]]) img.px(x, yb - 19, c);
  lamp(19, yb - 22, CL, 3);
  grid(img, 30, yb - 29, ['.lc..', '..bl.', 'h.bbl', 'hsbbl', '.sbbbl', '.sbbbl', '..ss.'], { h: BZ[2], s: BZ[2], b: BZ[3], l: BZ[4], c: BZ[5] });
  for (const [x, y] of [[32, yb - 25], [33, yb - 24]]) img.px(x, y, VG[1]);
  // a coil of wick at the floor tread's right end
  for (let i = 0; i < 4; i++) { img.px(47 + i, yb - 5, RB[i % 2 ? 3 : 2]); if (i > 0 && i < 3) img.px(47 + i, yb - 6, RB[i === 2 ? 3 : 2]); }
  return []; });

// 7 a holy-water situla hung by its bail from the hook of a bronze crook stand in a tufa socket, its sprinkler leant in it
const situlaStand = () => mk(28, 51, (img) => {
  const yb = 50, sx = 8, bc = 17;
  tufa(img, 2, yb - 6, 13, 7, { seed: 4, band: 3 });
  // the stand: a bronze rod rising to a crook that arches over to the right and turns down into a hook over the bucket's middle
  for (let j = 5; j < yb - 6; j++) { img.px(sx, j, BZ[2]); img.px(sx + 1, j, BZ[3]); }
  for (const y of [yb - 8, 27]) for (let i = -1; i <= 2; i++) { img.px(sx + i, y, BZ[i > 0 ? 4 : 3]); img.px(sx + i, y + 1, BZ[1]); }
  for (const [x, y, c] of [[sx, 4, BZ[3]], [sx + 1, 3, BZ[4]], [sx + 2, 2, BZ[4]], [sx + 3, 1, BZ[4]], [sx + 4, 1, BZ[5]], [sx + 5, 1, BZ[5]], [sx + 6, 1, BZ[4]], [sx + 7, 2, BZ[4]], [sx + 8, 3, BZ[3]], [bc, 4, BZ[3]], [bc, 5, BZ[2]], [bc - 1, 6, BZ[2]], [sx + 1, 4, BZ[2]], [sx + 2, 3, BZ[2]]]) img.px(x, y, c);
  // the bail: a loop of bronze wire from the ears up over the hook
  for (let k = 0; k <= 20; k++) { const t = k / 20, x = Math.round(bc - 6 + 12 * t), y = Math.round(22 - Math.sin(t * Math.PI) * 15); img.px(x, y, BZ[t > 0.5 ? 3 : 2]); }
  // the bucket: a waisted body with a flared lip and foot, two incised bands of little arcades; old bronze, green in the damp
  shape(img, (s) => s.turn(bc, [[22, 6.5], [24, 5.5], [30, 5], [34, 5.5], [36, 6], [37, 5]], 1), { 1: cy(BZ, 2) });
  for (let i = -6; i <= 6; i++) img.px(bc + i, 22, BZ[i > 2 ? 5 : i < -3 ? 3 : 4]);
  for (const y of [26, 31]) for (let i = -4; i <= 4; i++) { on(img, bc + i, y, BZ[1]); if ((i + 9) % 3 === 1) on(img, bc + i, y - 1, BZ[1]); }
  for (const [x, y] of [[bc - 6, 23], [bc + 6, 23]]) { img.px(x, y, BZ[3]); img.px(x, y + 1, BZ[1]); }
  // verdigris grown in clusters where the water slopped over the lip and ran down
  for (const [x, y, w, h] of [[bc + 2, 23, 3, 2], [bc + 3, 25, 2, 4], [bc - 3, 33, 3, 2], [bc + 1, 35, 3, 1]]) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) on(img, x + i, y + j, VG[j === 0 && i === w - 1 ? 2 : 1]);
  // the sprinkler: a short rod leant in the bucket's mouth, its pierced knob up to the left
  pole(img, bc - 3, 21, bc - 6, 14, BZ, 3, 1); for (const [x, y, c] of [[bc - 8, 12, BZ[3]], [bc - 7, 12, BZ[4]], [bc - 7, 11, BZ[4]], [bc - 8, 13, BZ[2]], [bc - 7, 13, BZ[3]], [bc - 6, 12, BZ[4]]]) img.px(x, y, c); img.px(bc - 7, 12, DP[2]);
  return []; });

// 8 a basin under a seep: a trough cut from one tufa block on two chocks, water lying level, lime crust grown on its lip and down its face
const dripBasin = () => mk(42, 23, (img) => {
  const yb = 22;
  tufa(img, 5, yb - 4, 7, 5, { pick: false, seed: 2 }); tufa(img, 29, yb - 4, 8, 5, { pick: false, seed: 4 });
  tufa(img, 1, 4, 40, 15, { seed: 6, band: 5 });
  // the hollow seen through its near wall's top: a 2 px rim, then the water lying level 2 px under it at the back
  for (let i = 3; i < 39; i++) { img.px(i, 4, TU[3]); img.px(i, 5, TU[1]); }
  water(img, 3, 6, 36, 1, 3); for (let i = 3; i < 39; i++) img.px(i, 7, TU[3]);
  // the lime crust: grown over the right end of the lip where the drip falls, a rounded cake, runs down the outer face in clusters
  for (let i = 0; i < 9; i++) { const t = Math.round(2.2 * Math.sin((i + 0.5) / 9 * Math.PI)); for (let j = 0; j <= t; j++) img.px(29 + i, 4 - j, j === t ? LM[2] : LM[1]); }
  // the crust down the face: three rounded lobes of flowstone that have grown into one another, banded (lit right, shade left)
  for (const [x0, w, n] of [[29, 4, 6], [32, 5, 10], [36, 3, 7]]) for (let j = 0; j < n; j++) { const hw = j > n - 3 ? w / 2 - (j - (n - 3)) * 0.8 : w / 2; for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; if (Math.abs(u - 0.5) * w > hw) continue; img.px(x0 + i, 8 + j, u > 0.66 ? LM[1] : u < 0.3 ? DT[2] : LM[0]); } }
  for (const [x, y] of [[33, 9], [34, 9], [33, 10], [37, 9]]) img.px(x, y, LM[1]);
  // damp darkening the stone under the crust and at the foot
  stain(img, 26, 13, 14, 6, (c) => down(c), 5);
  // a bronze cup set on the rim at the left
  shape(img, (s) => s.turn(7.5, [[0, 2.5], [2, 2.5], [4, 2]], 1), { 1: cy(BZ, 3) }); img.px(10, 1, BZ[4]); img.px(11, 2, BZ[3]); img.px(10, 3, BZ[2]);
  return []; });

export const ITEMS = [
  item('sf_lamp_tree', 'A bronze lamp tree (88): a slender turned shaft with knops on three lion-paw legs, two scrolled arms and a top dish each carrying a clay lamp; the left and top lamps burn (flames at ~78 and ~88 over the floor), the right one has gone out; verdigris where the oil runs', lampTree),
  item('sf_bone_lamp', "The monks' bone lampstand (84): a column of four stages of three long bones each, the knuckles staggered, bound with bronze collars at the joints, two femur struts lashed to it down to a pick-marked tufa socket; a bronze pan and a lit clay lamp crown it (flame ~82)", boneLamp),
  item('sf_amphora_rack', 'Three oil amphorae of three kinds stood toe-down in a sand-filled oak trough and leant on a rail between two posts: a globular rust-red one, a tall slender one with long handles, a small spatheion; pitch stoppers, worn painted marks, a black oil run', amphoraRack),
  item('sf_amphora_broken', 'A slender amphora lying on its side, snapped across the belly, the toe end rolled a little apart, the inside black through the jagged break, the wall thickness lit; its neck, rolled mouth and handle whole; three curved sherds before it', amphoraBroken),
  item('sf_oil_jar', 'The lamp-oil store: a great coarse storage jar set in a ring of tufa stones, cord-impressed shoulder and a combed wave, a board lid weighted with a stone, a bronze dipper hooked over the rim, oil runs down its lit side; a trefoil jug at its foot', oilJar),
  item('sf_lamp_steps', "The lamp-filler's steps: a little stepped oak stand of three treads (top tread 26), each on short posts, open between, of cold lamps in profile waiting to be filled (terracotta, grey ware, a bronze one with a lid knob), each with its filling hole, ring handle and sooty pointed nozzle, air between them, a bronze filler jug on the top tread, a coil of wick", lampSteps),
  item('sf_situla_stand', 'A holy-water situla: a waisted bronze bucket with a flared lip and two incised bands of little arcades, hung by its bail from a bronze crook stand set in a tufa socket (crook at 46), its sprinkler leant in it, verdigris where the water slops', situlaStand),
  item('sf_drip_basin', 'A basin under a seep: a trough cut from one tufa block on two chocks, the water lying level under the rim, a cake of lime crust grown over its right lip where the drip falls and running down its face, the stone dark with damp there; a bronze cup on the left rim', dripBasin),
];
