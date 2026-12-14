// The Alchemist's Laboratory: bgobj roster (30 monumental background objects; feet at the bottom centre; 1 m = 37 px, Straker 64)
//  1 great_still         a copper still 4 m tall: brick seat with fire door, riveted pot, collar, moor's head, swan neck over a cooling tub, a carboy under the tap
//  2 athanor_tower       a brick athanor: firebox with a glowing mouth, a tower with iron bands and peep-hole doors, a copper feed hopper, a flue and cap
//  3 retort_trio         an iron frame holding three retorts over spirit lamps, necks arching into receivers on the floor shelf
//  4 paddle_vat          a brass-hooped oak vat with a capstan-turned paddle shaft in a timber frame, a bevel crank, a step block and a tap
//  5 geode_cluster       a rock mass with violet and teal crystals rising, a split geode with agate rings beside it
//  6 giant_alembic       a glass matrass in a brick stove, a glass helmet with a beak running to a receiver on a stool, a clamp stand
//  7 copper_cistern      a copper tank on an iron leg-frame with braces, a domed lid, a ladder, a gauge glass, a tap and verdigris
//  8 glass_furnace       a glassblower's furnace: two glory holes under a copper hood, an annealing lehr, a rail bench and a rack of blowpipes
//  9 hanging_crocodile   a gallows frame of timber carrying a stuffed crocodile on two chains
// 10 dissecting_table    a stone slab with gutters and a drain on pedestals, a tool tray, a lamp arm, a bucket, an open folio on a stand
// 11 bellows_lung        a vertical accordion bellows between boards, a weighted lever on a post, a nozzle to a small hearth
// 12 crane_cauldron      a timber jib crane over a fire pit with a hung iron cauldron, a winch with crank and pawl
// 13 specimen_tank       an iron-framed glass tank of green liquor with a pale salamander-like specimen, bubbles, a brass lid with pipes
// 14 tube_organ          a hydraulic organ: a wind chest with keys, copper and glass tubes of rising length tuned by liquor, a bellows pedal
// 15 reagent_steps       an open iron rack of bottles on five shelves with iron library steps
// 16 coil_jar            a glass cooling jar with a copper worm-coil inside, a brass cap, feed and drain pipes
// 17 giant_mortar        a barrel-sized bronze mortar on stone blocks with a long pestle hung from a spring pole
// 18 sigil_brazier       an iron tripod brazier of coals before a standing bronze ring with glyphs
// 19 astrolabe_tripod    a great astrolabe plate with rete and alidade on a brass tripod
// 20 great_scale         a gallows balance with copper pans: a heap of sulphur lumps against iron weights
// 21 steam_boiler        a riveted horizontal boiler on a brick cradle with firebox, dome, valve, whistle, gauge and stack
// 22 herb_rack           a timber drying frame with three poles hung with herb bunches, a basket beneath
// 23 bag_press           a screw press over a staved cage of seed sacks with a runnel into a jar
// 24 carboy_stack        an iron stack of three tiers of wicker-cased carboys
// 25 gear_cabinet        a tall glass-fronted cabinet of a brass gear train with a pendulum and weights
// 26 distilling_table    a table of three spirit lamps under flasks, a Liebig condenser between, receivers and a stool
// 27 crucible_forge      a waist-high hearth with a crucible in coals, a tong rack, a small bellows and a hood
// 28 gargoyle_fountain   a stone basin on a pedestal with a bronze gargoyle spouting green liquor into a lower basin
// 29 obsidian_altar      a black glass slab on a stepped plinth with a bronze ring relief and two bowls of flame
// 30 curio_cabinet       a glass-fronted cabinet of curiosities: crystals, shells, a skull, a jar, on turned feet
import { mk, Tx, W, at, hash, cl, E, lit, pool, Cu, Vd, Ir, Dp, Ea, Hl, Fl, Wd, GB, GA, GR, GVi, Ic, Gn, Wx, St, Lt, sootBrick, sootFan, plates, rivets, vpipe, hpipe, collar, tube, gauge, valve, verd, Pf, vessel, cork, bottle, LIQ, gl, crystal, glyph, flame, fireMouth, bulge, dome, cyl, tub, slab, corbel, lampGlass, rockPoly, K, hv, ironPost, braceL, gear, wicker, chainV, post, beam } from './_bgobj_kit.mjs';
import { croc } from './_parallax_d.mjs';
const fillRect = (T, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = typeof fn === 'function' ? fn(x, y) : fn; if (c) T.px(x, y, c); } };
const BEAMW = (T, x0, x1, y, th, R = Wd, b = 2.8) => K.beam(T, x0, y, x1, th, R, b);

// 1 ------------------------------------------------------------------------------------------------------------------------------------
export function greatStill() { return mk(300, (T, cx) => { const FL = 296, px = cx - 44, pr = 52, seatH = 62, py = FL - seatH - pr + 14;
  // the pot first, so the seat's brickwork closes round its belly
  bulge(T, px, py, pr + 2, pr, Cu, 3.2); for (const dy of [-18, 14]) { for (let x = px - pr + 4; x < px + pr - 3; x++) { const k = (x - px) / pr; if (Math.abs(k) < 0.96) { T.px(x, py + dy, at(Cu, 4.8)); T.px(x, py + dy + 1, at(Cu, 4)); T.px(x, py + dy + 2, at(Cu, 1.6)); } } rivets(T, px - pr + 10, px + pr - 6, py + dy + 4, 9, Cu, 3.4); }
  for (const [dx, dy, h] of [[-28, 22, 18], [10, 30, 14], [36, 18, 22]]) verd(T, px + dx, py + dy, h, 2);
  sootBrick(T, px - 66, FL - seatH, px + 67, FL, 3.4, { R: Hl, seed: 3, bw: 14, bh: 6 }); slab(T, px - 70, px + 71, FL - seatH - 3, 5, Ea, 4.6);
  fireMouth(T, px - 50, FL - 52, 32, 40, { heat: 2.3 }); for (let y = FL - 53; y < FL - 12; y++) { T.px(px - 52, y, at(Ir, 2)); T.px(px - 51, y, at(Ir, 3)); T.px(px - 18, y, at(Ir, 4.4)); T.px(px - 17, y, at(Ir, 3)); } for (let x = px - 52; x < px - 16; x++) { T.px(x, FL - 54, at(Ir, 4.6)); T.px(x, FL - 53, at(Ir, 2.6)); }
  fillRect(T, px + 6, FL - 22, px + 54, FL - 8, (x, y) => at(Ir, y === FL - 22 ? 4.6 : y === FL - 9 ? 1 : 2.6)); for (let x = px + 10; x < px + 52; x += 8) T.rect(x, FL - 20, 1, 10, at(Fl, 0.8)); pool(T, px - 30, FL - 30, 80, 50, 3);
  // collar, head and the swan neck
  const ct = py - pr - 8; cyl(T, px - 16, ct, 33, 14, Cu, 3.2, {}); T.rect(px - 18, ct + 12, 37, 3, at(Cu, 4.6)); T.rect(px - 18, ct + 14, 37, 1, at(Cu, 1.6));
  const hy = ct - 26; bulge(T, px, hy, 28, 32, Cu, 3.4); T.rect(px - 14, ct - 3, 29, 6, at(Cu, 2.8)); T.rect(px - 15, ct - 4, 31, 2, at(Cu, 4.8)); T.rect(px - 3, hy - 38, 7, 8, at(Cu, 3.8)); bulge(T, px, hy - 40, 5, 4, Cu, 4);
  const tx = px + 112, tubeTop = FL - 150; tube(T, [[px + 4, hy - 26], [px + 10, hy - 50], [px + 34, hy - 64], [px + 70, hy - 56], [tx + 12, tubeTop - 22], [tx + 22, tubeTop - 2]], 10, Cu, 3.4); collar(T, px + 10, hy - 44, 10, true, Cu, 3.4); collar(T, tx + 22, tubeTop - 8, 10, true, Cu, 3.4);
  // the cooling tub (copper, three hoops, a water-level sight tube, a feed pipe, an overflow spout)
  cyl(T, tx - 10, tubeTop, 64, FL - tubeTop, Cu, 2.9, { hoops: [10, 62, 112], HR: Cu, hb: 3.6 }); T.rect(tx - 12, tubeTop - 4, 68, 6, at(Cu, 4.4)); T.rect(tx - 12, tubeTop + 1, 68, 1, at(Cu, 1.6)); dome(T, tx + 22, tubeTop - 4, 30, 12, Cu, 3.4);
  vessel(T, tx + 46, tubeTop + 20, Pf.cyl(3, 88), { R: GB, b: 3.2, LR: Ic, lb: 3.4, fill: 62 }); T.rect(tx + 41, tubeTop + 18, 11, 3, at(Cu, 4.2)); T.rect(tx + 41, tubeTop + 108, 11, 3, at(Cu, 2.6));
  hpipe(T, tx + 54, tx + 90, tubeTop + 36, 6, Cu, 3.2); vpipe(T, tx + 90, tubeTop + 36, tubeTop + 70, 6, Cu, 3.2); T.rect(tx + 86, tubeTop + 68, 9, 3, at(Cu, 4.4)); T.rect(tx + 91, tubeTop + 72, 1, 10, at(GB, 4.2)); valve(T, tx + 72, tubeTop + 36 + 0);
  // the tap at the foot and the carboy under it
  T.rect(tx + 50, FL - 34, 16, 6, at(Cu, 3.4)); T.rect(tx + 62, FL - 30, 5, 10, at(Cu, 2.8)); const cbx = tx + 80, pfc = Pf.jar(22, 50, 9, 3); vessel(T, cbx, FL - pfc.length, pfc, { R: Gn, b: 2.6, LR: GA, lb: 2.3, fill: 24 }); T.rect(cbx - 10, FL - pfc.length - 2, 21, 3, at(Wd, 3.4)); T.rect(tx + 63, FL - 20, 1, 8, at(GA, 3)); }); }

// 2 ------------------------------------------------------------------------------------------------------------------------------------
export function athanorTower() { return mk(300, (T, cx) => { const FL = 296;
  // the firebox: a broad brick base with a battered foot, an arched stoke hole with fire and an ash grille
  sootBrick(T, cx - 66, FL - 74, cx + 66, FL, 3.3, { R: Hl, seed: 5, bw: 14 }); slab(T, cx - 70, cx + 70, FL - 77, 6, Ea, 4.6); fillRect(T, cx - 72, FL - 12, cx + 72, FL, (x, y) => at(Ea, y === FL - 12 ? 4 : 2.4));
  fireMouth(T, cx - 22, FL - 62, 44, 44, { heat: 2.4 }); for (let y = FL - 63; y < FL - 17; y++) { T.px(cx - 25, y, at(Ir, 2)); T.px(cx - 24, y, at(Ir, 3)); T.px(cx + 21, y, at(Ir, 4.6)); T.px(cx + 22, y, at(Ir, 3)); } for (let x = cx - 25; x < cx + 23; x++) { T.px(x, FL - 64, at(Ir, 4.8)); T.px(x, FL - 63, at(Ir, 2.6)); }
  fillRect(T, cx - 20, FL - 12 + 0, cx + 20, FL - 2, (x, y) => ((x - cx) % 6 === 0 ? at(Ir, 3) : at(Fl, 0.5 + (y - FL + 12) * 0.1))); pool(T, cx, FL - 40, 100, 70, 3);
  // the tower: a narrower brick shaft in bands tied with iron, two iron doors with glowing peep-holes, soot above them
  const tw = 88; sootBrick(T, cx - tw / 2, FL - 236, cx + tw / 2, FL - 74, 3.1, { R: Hl, seed: 6, bw: 13 }); for (let y = FL - 236; y < FL - 74; y++) { T.px(cx - tw / 2, y, at(Hl, 1.4)); T.px(cx + tw / 2 - 1, y, at(Hl, 4.6)); }
  for (const y of [FL - 232, FL - 190, FL - 148, FL - 106]) { T.rect(cx - tw / 2 - 3, y, tw + 6, 5, at(Ir, 3)); T.rect(cx - tw / 2 - 3, y, tw + 6, 1, at(Ir, 5)); T.rect(cx - tw / 2 - 3, y + 4, tw + 6, 1, at(Ir, 1)); rivets(T, cx - tw / 2, cx + tw / 2, y + 2, 12, Ir, 4.4); }
  for (const dy of [FL - 176, FL - 128]) { fillRect(T, cx - 14, dy, cx + 15, dy + 30, (x, y) => at(Ir, y === dy ? 4.6 : x === cx - 14 ? 1.6 : x === cx + 14 ? 4 : y === dy + 29 ? 0.8 : 2.6)); T.rect(cx - 3, dy + 6, 7, 6, at(Dp, 0)); T.rect(cx - 2, dy + 7, 5, 4, at(Fl, 2.4)); T.rect(cx + 8, dy + 14, 3, 10, at(Ir, 4)); sootFan(T, cx, dy, 40, 12, 22, 1); }
  // the feed hopper: a copper cone on a collar with a lid, a finial; a flue on the shoulder with a cap
  T.poly([[cx - 36, FL - 236], [cx + 36, FL - 236], [cx + 18, FL - 270], [cx - 18, FL - 270]], (x, y) => at(Cu, 3 + (x > cx + 8 ? 1.4 : x < cx - 20 ? -1.2 : 0) + (y > FL - 240 ? -0.6 : 0))); T.rect(cx - 38, FL - 240, 77, 5, at(Cu, 4.4)); T.rect(cx - 38, FL - 236, 77, 1, at(Cu, 1.4)); rivets(T, cx - 30, cx + 32, FL - 250, 10, Cu, 3.6); T.rect(cx - 22, FL - 276, 45, 6, at(Cu, 3.6)); T.rect(cx - 22, FL - 276, 45, 1, at(Cu, 5.2)); bulge(T, cx, FL - 282, 5, 5, Cu, 4.2); verd(T, cx - 26, FL - 232, 22, 2);
  hpipe(T, cx + 44, cx + 84, FL - 214, 9, Cu, 3.2); vpipe(T, cx + 84, FL - 270, FL - 214, 9, Cu, 3.2); T.rect(cx + 78, FL - 274, 22, 5, at(Cu, 4.2)); T.rect(cx + 80, FL - 279, 18, 5, at(Cu, 3)); collar(T, cx + 84, FL - 240, 9, true, Cu, 3.4); sootFan(T, cx + 90, FL - 276, 18, 4, 10, 1);
  // the damper: a rod and a counterweight low on the shaft's left
  T.rect(cx - tw / 2 - 26, FL - 96, 26, 3, at(Ir, 3.6)); T.rect(cx - tw / 2 - 26, FL - 96, 26, 1, at(Ir, 5)); bulge(T, cx - tw / 2 - 28, FL - 94, 6, 6, Ir, 3.4); }); }

// 3 ------------------------------------------------------------------------------------------------------------------------------------
export function retortTrio() { return mk(224, (T, cx) => { const FL = 220, cols = [[-96, Gn, 2.6, GA, 2.4], [0, GB, 3, Ic, 3], [96, GVi, 2, GVi, 3]];
  // the frame: two stout posts, a top beam, a ring bar for the bulbs, a lamp shelf, a floor plank for the receivers
  for (const dx of [-134, 170]) { ironPost(T, cx + dx - 3, FL - 200, FL, 7, 3); T.rect(cx + dx - 9, FL - 5, 19, 5, at(Ir, 3)); T.rect(cx + dx - 9, FL - 5, 19, 1, at(Ir, 4.8)); }
  fillRect(T, cx - 140, FL - 206, cx + 176, FL - 198, (x, y) => at(Ir, y === FL - 206 ? 4.8 : y === FL - 199 ? 1 : 3)); rivets(T, cx - 136, cx + 174, FL - 202, 14, Ir, 4.4); for (const dx of [-134, 170]) { braceL(T, cx + dx + (dx < 0 ? 4 : -9), FL - 176, cx + dx + (dx < 0 ? 30 : -34), FL - 198, 3, Ir, 3); }
  fillRect(T, cx - 140, FL - 106, cx + 176, FL - 100, (x, y) => at(Ir, y === FL - 106 ? 4.8 : y === FL - 101 ? 1 : 3)); fillRect(T, cx - 140, FL - 56, cx + 176, FL - 50, (x, y) => at(Ir, y === FL - 56 ? 4.8 : y === FL - 51 ? 1 : 3)); fillRect(T, cx - 140, FL - 3, cx + 176, FL, at(Ir, 2));
  cols.forEach(([dx, R, b, LR, lb], i) => { const bx = cx + dx, by = FL - 106 - 26, r = 25;
    // the lamp under the bulb: a brass body, a wick, a little flame
    T.rect(bx - 9, FL - 66, 19, 10, at(Cu, 3)); T.rect(bx - 9, FL - 66, 19, 2, at(Cu, 4.8)); T.rect(bx + 4, FL - 66, 5, 10, at(Cu, 4.2)); T.rect(bx - 3, FL - 72, 7, 6, at(Cu, 2.6)); flame(T, bx, FL - 72, 12, 2); pool(T, bx, FL - 90, 30, 24, 2);
    // the bulb in a ring clamp, the neck leaving at the top right, arching down into a receiver on the plank
    vessel(T, bx, by - r, Pf.round(r), { R, b, LR, lb, fill: Math.round(r * 1.1) }); for (let q = 0; q < 3; q++) T.ellipse(bx - 8 + q * 7, by + 6 - q * 5, 2, 2, (x, y, u, v) => at(LR, lb + 1.6 - (u * 0.5 - v * 0.6 < 0 ? 1 : 0)));
    for (const sx of [-1, 1]) { T.rect(bx + sx * (r - 1) - 1, FL - 108, 3, 5, at(Ir, 3.4)); } fillRect(T, bx - r - 3, FL - 111, bx + r + 4, FL - 107, (x, y) => at(Ir, y === FL - 111 ? 5 : 2.6));
    const nx = bx + 15, ny = by - 20; tube(T, [[nx, ny], [nx + 14, ny - 22], [nx + 34, ny - 24], [nx + 52, ny - 8], [bx + 58, FL - 94]], 7, R, b + 0.3); T.px(nx + 14, ny - 28, at(R, b + 2.4));
    vessel(T, bx + 58, FL - 91, Pf.flask(11, 3, 12), { R, b, LR, lb, fill: 14 + i * 3 }); cork(T, bx + 58, FL - 92, 2, 1); T.rect(bx + 52, FL - 56 + 0, 13, 0, at(Ir, 2)); }); }); }

// 4 ------------------------------------------------------------------------------------------------------------------------------------
export function paddleVat() { return mk(240, (T, cx) => { const FL = 236, vw = 160, vh = 104, y0 = FL - 12 - vh;
  // stone plinth, the staved vat with four brass hoops and a heavy rim; a tap and bucket at the foot; a step block at the left
  fillRect(T, cx - vw / 2 - 8, FL - 12, cx + vw / 2 + 8, FL, (x, y) => at(St, y === FL - 12 ? 4.6 : 2.3 + (x > cx + vw / 2 ? 0.7 : 0))); tub(T, cx - vw / 2, y0, vw, vh, [6, 34, 68, vh - 10], { seed: 4 }); T.rect(cx - vw / 2 - 3, y0 - 3, vw + 6, 4, at(Cu, 4.4)); T.rect(cx - vw / 2 - 3, y0 + 1, vw + 6, 1, at(Cu, 1.4));
  T.rect(cx + vw / 2 - 2, FL - 38, 14, 6, at(Cu, 3.6)); T.rect(cx + vw / 2 + 8, FL - 34, 4, 10, at(Cu, 2.8)); T.rect(cx + vw / 2 + 2, FL - 26, 16, 14, at(Wd, 2.8)); T.rect(cx + vw / 2 + 2, FL - 26, 16, 1, at(Wd, 4.4)); T.rect(cx + vw / 2 + 2, FL - 22, 16, 2, at(Cu, 3));
  for (let k = 0; k < 3; k++) fillRect(T, cx - vw / 2 - 52 + k * 16, FL - 12 - 16 * (k + 1) + 4 - 4, cx - vw / 2 - 4, FL - 12 - 16 * k, (x, y) => at(St, y === FL - 12 - 16 * (k + 1) ? 4.6 : 2.6 + (x > cx - vw / 2 - 10 ? 0.4 : 0)));
  vessel(T, cx + vw / 2 - 18, y0 + 18, Pf.cyl(3, 66), { R: GB, b: 3.2, LR: Gn, lb: 3.2, fill: 40 }); T.rect(cx + vw / 2 - 22, y0 + 16, 9, 3, at(Cu, 4)); T.rect(cx + vw / 2 - 22, y0 + 84, 9, 3, at(Cu, 2.6));
  // the frame: two posts, a head beam with a bearing block, a lower brace each side; the shaft passing down into the vat; a capstan bar through it
  for (const dx of [-vw / 2 + 4, vw / 2 - 12]) { K.post(T, cx + dx, y0 - 126, y0, 10, Wd, 3); T.rect(cx + dx - 2, y0 - 126, 14, 3, at(Wd, 4.6)); }
  BEAMW(T, cx - vw / 2 + 2, cx + vw / 2 + 2, y0 - 132, 12, Wd, 3); braceL(T, cx - vw / 2 + 14, y0 - 100, cx - vw / 2 + 50, y0 - 126, 4, Wd, 3); braceL(T, cx + vw / 2 - 16, y0 - 100, cx + vw / 2 - 52, y0 - 126, 4, Wd, 3);
  K.post(T, cx - 6, y0 - 120, y0 + 20, 12, Wd, 3.4); T.rect(cx - 12, y0 - 128, 24, 8, at(Ir, 3)); T.rect(cx - 12, y0 - 128, 24, 1, at(Ir, 4.8));
  for (const s of [-1, 1]) { fillRect(T, cx + (s < 0 ? -76 : 6), y0 - 62, cx + (s < 0 ? -6 : 76), y0 - 55, (x, y) => at(Wd, y === y0 - 62 ? 4.8 : y === y0 - 56 ? 1.4 : 3.2)); T.rect(cx + (s < 0 ? -76 : 72), y0 - 70, 5, 24, at(Wd, 3.8)); }
  // the drive: an edge-on crown wheel on the shaft top meshing a vertical wheel with a crank bar
  fillRect(T, cx - 22, y0 - 108, cx + 22, y0 - 100, (x, y) => at(Wd, y === y0 - 108 ? 4.6 : y === y0 - 101 ? 1.4 : 3)); for (let x = cx - 20; x < cx + 22; x += 5) T.rect(x, y0 - 112, 3, 4, at(Wd, 4)); gear(T, cx + 42, y0 - 108, 20, 12, Wd, 3.4, { spokes: 3 }); T.rect(cx + 40, y0 - 128, 5, 18, at(Wd, 3.8)); T.rect(cx + 34, y0 - 131, 16, 4, at(Wd, 4.4)); T.rect(cx + 33, y0 - 98, 18, 4, at(Wd, 4.2)); }); }

// 5 ------------------------------------------------------------------------------------------------------------------------------------
export function geodeCluster() { return mk(236, (T, cx) => { const FL = 232;
  // the rock mass: facets of obsidian, a ragged top
  rockPoly(T, [[cx - 104, FL], [cx - 96, FL - 30], [cx - 66, FL - 52], [cx - 28, FL - 62], [cx + 10, FL - 56], [cx + 48, FL - 64], [cx + 86, FL - 46], [cx + 104, FL - 22], [cx + 110, FL]], Dp, 2, { s: 5 });
  rockPoly(T, [[cx - 60, FL - 30], [cx - 20, FL - 38], [cx - 30, FL - 6], [cx - 70, FL - 4]], Dp, 1.4); rockPoly(T, [[cx + 20, FL - 38], [cx + 70, FL - 26], [cx + 80, FL - 2], [cx + 14, FL - 6]], Dp, 2.8);
  for (const [x, y, h] of [[cx - 46, FL - 54, 20], [cx + 38, FL - 58, 16]]) for (let j = 0; j < h; j++) { T.px(x, y + j, at(Dp, 0)); T.px(x + 1, y + j, at(Gn, 3.4 + (j % 7 < 4 ? 0 : -1))); }
  // two clusters of tall crystals: violet at the left, teal to the right, the tallest at the middle
  const grp = [[cx - 62, GVi, 3, 14, 82, -6], [cx - 40, GVi, 3.4, 18, 112, -2], [cx - 22, GVi, 3, 12, 70, 4], [cx - 8, Ic, 3.2, 22, 148, 0], [cx + 14, Ic, 3, 16, 100, 5], [cx + 34, Ic, 3.4, 20, 124, 8], [cx + 56, GVi, 2.8, 14, 76, 12], [cx + 78, Ic, 3, 12, 56, 12]];
  for (const [x, R, b, w, h, lean] of grp) crystal(T, x, FL - 52 + ((x * 7) % 5), w, h, R, b, { lean });
  for (const [x, R, h] of [[cx - 80, Ic, 34], [cx + 96, GVi, 30], [cx - 14, GVi, 28], [cx + 22, GVi, 24]]) crystal(T, x, FL - 28 + (x % 4), 9, h, R, 3, { lean: x % 5 - 2 });
  // a split geode in front at the right: a ragged rim, agate rings, crystals on the lower lip
  const gx = cx + 54, gy = FL - 18; T.ellipse(gx, gy, 34, 26, (x, y, u, v) => at(Dp, 2.4 + (u * 0.5 - v * 0.6 > 0.3 ? 1.2 : -0.6))); T.ellipse(gx, gy, 29, 21, (x, y, u, v) => { const d = Math.hypot(u, v); return at(GVi, d < 0.4 ? 4 : d < 0.62 ? 3.2 : d < 0.82 ? 2 : 1); }); for (let q = -3; q <= 3; q++) crystal(T, gx + q * 7, gy + 14 - Math.abs(q), 5, 9 - Math.abs(q), GVi, 2.8, { lean: -Math.sign(q) }); }); }

// 6 ------------------------------------------------------------------------------------------------------------------------------------
export function giantAlembic() { return mk(270, (T, cx) => { const FL = 266, bx = cx - 30, r = 50;
  // the brick stove with an iron ring on top, the fire mouth and an ash grille
  sootBrick(T, bx - 56, FL - 56, bx + 56, FL, 3.4, { R: Hl, seed: 7, bw: 14 }); slab(T, bx - 60, bx + 60, FL - 59, 5, Ea, 4.6); fireMouth(T, bx - 22, FL - 46, 28, 32, { heat: 2.2 }); for (let y = FL - 47; y < FL - 14; y++) { T.px(bx - 24, y, at(Ir, 2.6)); T.px(bx + 7, y, at(Ir, 4.4)); } for (let x = bx - 24; x < bx + 8; x++) T.px(x, FL - 48, at(Ir, 4.6));
  fillRect(T, bx + 14, FL - 20, bx + 48, FL - 8, (x, y) => at(Ir, y === FL - 20 ? 4.6 : 2.4)); for (let x = bx + 16; x < bx + 48; x += 6) T.rect(x, FL - 18, 1, 8, at(Fl, 0.8)); pool(T, bx, FL - 30, 80, 44, 3);
  fillRect(T, bx - 34, FL - 66, bx + 36, FL - 60, (x, y) => at(Ir, y === FL - 66 ? 5 : 2.6)); // the ring the matrass sits in
  // the matrass: a glass ball with a neck, liquor, bubbles
  const cy = FL - 66 - r, pf = Pf.flask(r, 10, 30, 2); vessel(T, bx, cy - r - 30, pf, { R: Gn, b: 2.7, LR: GA, lb: 2.4, fill: 70 }); for (const [dx, dy, rr] of [[-14, 22, 4], [8, 30, 3], [18, 10, 5], [-26, 6, 3], [2, 0, 4], [24, 34, 3]]) { T.ellipse(bx + dx, cy + dy, rr, rr, (x, y, u, v) => (Math.hypot(u, v) > 0.6 ? at(GA, 3.4) : at(GA, 1.8))); T.px(bx + dx + 1, cy + dy - 1, at(GA, 4.4)); }
  // the helmet: a copper collar on the neck, a glass dome, a long beak running down into the receiver
  const ny = cy - r - 30; T.rect(bx - 14, ny - 2, 29, 5, at(Cu, 3.4)); T.rect(bx - 14, ny - 2, 29, 1, at(Cu, 5)); T.rect(bx - 14, ny + 2, 29, 1, at(Cu, 1.6));
  vessel(T, bx, ny - 28, Pf.round(14).slice(0, 15).concat([14, 14, 14]), { R: GB, b: 3 }); tube(T, [[bx + 12, ny - 12], [bx + 36, ny - 10], [bx + 72, ny + 38], [bx + 98, FL - 78]], 7, GB, 3.2);
  // the clamp stand holding the beak and the receiver on a stool
  const sx = bx + 80; ironPost(T, sx + 6, ny + 46, FL, 5, 3.4); T.rect(sx - 8, ny + 50, 24, 5, at(Ir, 3.6)); T.rect(sx - 8, ny + 50, 24, 1, at(Ir, 5)); fillRect(T, sx - 4, FL - 4, sx + 20, FL, at(Ir, 2.6));
  const rx = bx + 98; vessel(T, rx, FL - 74, Pf.flask(24, 6, 14), { R: GB, b: 3, LR: Gn, lb: 3.2, fill: 24 }); cork(T, rx, FL - 76, 2, 1); }); }

// 7 ------------------------------------------------------------------------------------------------------------------------------------
export function copperCistern() { return mk(236, (T, cx) => { const FL = 232, tw = 140, ty = FL - 188, th = 128, tb = ty + th;
  // iron legs with a stretcher and cross-ties between them, feet on plates
  for (const dx of [-62, -22, 22, 62]) { ironPost(T, cx + dx - 3, tb, FL, 7, 3); T.rect(cx + dx - 7, FL - 4, 15, 4, at(Ir, 3)); T.rect(cx + dx - 7, FL - 4, 15, 1, at(Ir, 4.8)); }
  fillRect(T, cx - 66, FL - 44, cx + 66, FL - 40, (x, y) => at(Ir, y === FL - 44 ? 4.8 : 2.4)); braceL(T, cx - 62, FL - 40, cx - 22, tb + 4, 3, Ir, 3); braceL(T, cx + 22, tb + 4, cx + 62, FL - 40, 3, Ir, 3.4); braceL(T, cx - 22, FL - 40, cx + 22, tb + 4, 3, Ir, 2.6);
  // the tank: copper, four riveted hoops, a rim; a domed lid with a manhole and wheel; verdigris running from the hoops
  cyl(T, cx - tw / 2, ty, tw, th, Cu, 2.9, { hoops: [8, 40, 76, th - 12], HR: Cu, hb: 3.6 }); T.rect(cx - tw / 2 - 3, tb - 3, tw + 6, 5, at(Cu, 4)); dome(T, cx, ty, tw / 2 - 2, 26, Cu, 3.2);
  T.ellipse(cx, ty - 20, 16, 16, (x, y, u, v) => (Math.hypot(u, v) > 0.72 ? at(Ir, 3.4 + (u * 0.5 - v * 0.6 > 0.2 ? 1.6 : -0.8)) : at(Cu, 2.6 + (u * 0.5 - v * 0.6 > 0.3 ? 1 : 0)))); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; T.px(Math.round(cx + Math.cos(a) * 12), Math.round(ty - 20 + Math.sin(a) * 12), at(Cu, 5)); } T.rect(cx - 8, ty - 23, 17, 3, at(Ir, 3.8)); T.rect(cx - 3, ty - 38, 7, 7, at(Cu, 4)); T.rect(cx - 3, ty - 38, 7, 1, at(Cu, 5.4));
  for (const [x, y, h] of [[cx - 52, ty + 12, 28], [cx - 20, ty + 46, 30], [cx + 12, ty + 12, 22], [cx + 36, ty + 80, 36], [cx - 62, ty + 80, 20]]) verd(T, x, y, h, 3);
  // gauge glass on the left, ladder on the right, inlet pipe, outlet with valve and tap, overflow pipe
  vessel(T, cx - tw / 2 - 12, ty + 22, Pf.cyl(3, 90), { R: GB, b: 3.2, LR: Ic, lb: 3.2, fill: 56 }); for (const y of [ty + 20, ty + 108]) T.rect(cx - tw / 2 - 18, y, 13, 3, at(Cu, 4)); hpipe(T, cx - tw / 2 - 8, cx - tw / 2 + 2, ty + 24, 4, Cu, 3.2); hpipe(T, cx - tw / 2 - 8, cx - tw / 2 + 2, ty + 106, 4, Cu, 3.2);
  const lx = cx + tw / 2 + 14; for (let y = ty - 4; y < FL; y++) { T.px(lx, y, at(Ir, 3)); T.px(lx + 1, y, at(Ir, 4.4)); T.px(lx + 14, y, at(Ir, 3)); T.px(lx + 15, y, at(Ir, 4.4)); } for (let y = ty + 6; y < FL - 6; y += 16) T.rect(lx + 2, y, 12, 2, at(Ir, 3.6)); T.rect(lx - 14, ty - 4, 16, 3, at(Ir, 4)); T.rect(lx - 14, ty - 4, 3, 8, at(Ir, 3)); // hooks over the rim
  vpipe(T, cx + 28, ty - 38, ty - 18, 7, Cu, 3.4); hpipe(T, cx - 6, cx + 36, ty - 40, 7, Cu, 3.4); collar(T, cx + 28, ty - 26, 7, true, Cu, 3.4);
  vpipe(T, cx - 6, tb, FL - 28, 8, Cu, 3.2); valve(T, cx - 6, FL - 70 + 0); T.rect(cx - 12, FL - 30, 18, 6, at(Cu, 3.6)); T.rect(cx - 12, FL - 30, 18, 1, at(Cu, 5)); T.rect(cx + 2, FL - 26, 5, 8, at(Cu, 2.8)); }); }

// 8 ------------------------------------------------------------------------------------------------------------------------------------
export function glassFurnace() { return mk(210, (T, cx) => { const FL = 206, fx = cx - 40, fw = 150;
  // the furnace body, a lit slab top, two glory holes, a firebox door under them
  sootBrick(T, fx - fw / 2, FL - 96, fx + fw / 2, FL, 3.4, { R: Hl, seed: 8, bw: 14 }); slab(T, fx - fw / 2 - 4, fx + fw / 2 + 4, FL - 100, 5, Ea, 4.6);
  for (const [dx, dy, rr] of [[-38, 54, 17], [22, 78, 9]]) { T.ellipse(fx + dx, FL - dy, rr + 4, rr + 4, (x, y, u, v) => at(Ir, 2.8 + (u * 0.5 - v * 0.6 > 0.3 ? 1.8 : u * 0.5 - v * 0.6 < -0.3 ? -1.2 : 0))); T.ellipse(fx + dx, FL - dy, rr, rr, (x, y, u, v) => at(Fl, 1 + (Math.hypot(u, v) < 0.55 ? 2.4 : 1) + (v > 0.5 ? -0.5 : 0))); pool(T, fx + dx, FL - dy, rr * 4, rr * 4, 3); }
  fireMouth(T, fx + 22, FL - 44, 36, 34, { heat: 1.9 }); for (let x = fx + 20; x < fx + 60; x++) { T.px(x, FL - 46, at(Ir, 4.6)); T.px(x, FL - 45, at(Ir, 2.4)); } for (let y = FL - 45; y < FL - 10; y++) { T.px(fx + 20, y, at(Ir, 2.4)); T.px(fx + 59, y, at(Ir, 4)); }
  fillRect(T, fx - 64, FL - 26, fx - 16, FL - 12, (x, y) => at(Ir, y === FL - 26 ? 4.6 : x === fx - 17 ? 4 : 2.4)); T.rect(fx - 22, FL - 20, 3, 5, at(Cu, 4));
  // a copper hood and flue above
  T.poly([[fx - fw / 2 + 8, FL - 100], [fx + fw / 2 - 8, FL - 100], [fx + 14, FL - 132], [fx - 14, FL - 132]], (x, y) => at(Cu, 3 + (x > fx + 20 ? 1.4 : x < fx - 30 ? -1.2 : 0) + (y > FL - 104 ? -1 : 0))); T.rect(fx - fw / 2 + 6, FL - 103, fw - 10, 3, at(Cu, 4.8)); vpipe(T, fx, FL - 200, FL - 132, 18, Cu, 3.2); collar(T, fx, FL - 160, 18, true, Cu, 3.2); T.rect(fx - 12, FL - 204, 25, 5, at(Cu, 4)); verd(T, fx + 4, FL - 99, 20, 2);
  // the lehr: a long low brick box on the right with an iron door and a flue
  sootBrick(T, fx + fw / 2 + 10, FL - 52, fx + fw / 2 + 80, FL, 3.2, { R: Hl, seed: 9 }); slab(T, fx + fw / 2 + 8, fx + fw / 2 + 82, FL - 55, 4, Ea, 4.4); fillRect(T, fx + fw / 2 + 24, FL - 40, fx + fw / 2 + 62, FL - 12, (x, y) => at(Ir, y === FL - 40 ? 4.6 : x === fx + fw / 2 + 61 ? 4 : 2.4)); T.rect(fx + fw / 2 + 56, FL - 28, 3, 8, at(Cu, 4)); vpipe(T, fx + fw / 2 + 70, FL - 90, FL - 55, 8, Cu, 3.2); T.rect(fx + fw / 2 + 24, FL - 15, 38, 2, at(Fl, 0.8));
  // the glassblower's bench to the left: two iron rails on arms (the pipe rolls on them), a stool; a rack of blowpipes against posts
  const bx = fx - fw / 2 - 12; for (const dy of [0, 8]) fillRect(T, bx - 56, FL - 40 + dy, bx, FL - 38 + dy, at(Ir, dy ? 2.6 : 4.8)); for (const dx of [-54, -4]) { K.post(T, bx + dx, FL - 38, FL, 4, Wd, 3); T.rect(bx + dx - 4, FL - 62, 12, 24, at(Wd, 3)); T.rect(bx + dx - 4, FL - 62, 12, 1, at(Wd, 4.6)); }
  fillRect(T, bx - 38, FL - 22, bx - 12, FL - 18, (x, y) => at(Wd, y === FL - 22 ? 4.6 : 2.6)); K.post(T, bx - 36, FL - 18, FL, 3, Wd, 2.6); K.post(T, bx - 14, FL - 18, FL, 3, Wd, 2.6);
  const rx = bx - 100; K.post(T, rx, FL - 120, FL, 6, Wd, 3); K.post(T, rx + 40, FL - 120, FL, 6, Wd, 3); T.rect(rx - 2, FL - 90, 50, 4, at(Wd, 3.4)); T.rect(rx - 2, FL - 120, 50, 3, at(Wd, 3.8)); for (let q = 0; q < 6; q++) { const x = rx + 8 + q * 6; for (let y = FL - 118; y < FL - 6; y++) T.px(x, y, at(Ir, 3 + (q & 1))); T.rect(x - 1, FL - 118, 3, 8, at(Wd, 3.8)); } }); }
