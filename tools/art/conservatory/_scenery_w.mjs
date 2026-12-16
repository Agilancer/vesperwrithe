// The Thorn Conservatory scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why)
// wall (sw_, mounted on the back wall; no side over 72) in this part: the heating, its instruments and the stoke-hole bell
//  sw_riser_valve   Flow-and-return risers     40x72 [0]  two 4-inch cast-iron hot-water pipes up out of the floor grating, spigot-and-socket joints, wall clips,
//                                                         a gate valve with a rust-red handwheel on the flow (lime crust weeping from its gland), an air cock
//                                                         and a drain cock on the return; both pass back through the wall at the top through a cast plate; a fern at their foot
//  sw_pipe_run      Pipe run and return bend   72x26 [12] the flow over the return on two cast pipe-stands with rollers, joined at the west end by a cast return
//                                                         bend with its air cock, passing back into the wall at the east; an evaporating trough of still water
//                                                         sits on the flow; paint flaking, rust at the sockets
//  sw_altitude_gauge The boiler's gauge        30x50 [42] a brass-bezelled altitude gauge (ticks, no numerals, a needle and a dull red set hand, a glint on its
//                                                         glass) on a pigtail syphon, a plug cock with its lever, and a pipe out of a wall flange
//  sw_six_thermo    Six's thermometer          18x52 [40] a maximum-and-minimum thermometer on a moulded boxwood board hung on a ring: the U-tube, the spirit
//                                                         bulb and the expansion bulb, mercury at two levels and the two steel indices, tick scales (no numerals)
//  sw_stoker_bell   The stoker's bell          28x68 [36] the bell-pull for the stoker: a bronze bell on a coiled flat spring off a painted wall plate, a bell
//                                                         crank, the pull wire through a guide staple, an iron ring pull at hand height (the bell device)
//  sw_wheel_light   Iron wheel light           46x46 [44] a round cast-iron light: moulded frame, radial and ring glazing bars, a cast boss; old green panes
//                                                         fogged and furred, briar pressing dark behind them and one pane smashed where a cane has come through
//  sw_hose_coil     Hose on its saddle         36x56 [30] a brass bib tap with a crutch handle out of a wall flange, a canvas hose clipped to its nose and
//                                                         coiled over a cast saddle bracket, the free end hanging with its brass branch pipe
//  (_scenery_x) sw_briar_fan, sw_cactus_pot, sw_glazier_shelf, sw_seed_rack, sw_grafting_case, sw_shade_roll
// ceiling (sc_, hung from the top row; the engine keeps 96 px clear under them) in _scenery_y (sizes and details there):
//  sc_fern_basket   Fern basket                a wire basket lined with moss on three chains from a ceiling eye, a sword fern arching out of it
//  sc_hung_pan      Hung pan of trailers       a terracotta pan in an iron hoop on three scrolled straps from a ring and chain, a striped tradescantia
//  sc_briar_bar     Briar on a broken bar      a corner of the roof's frame still bolted to its purlin cleat, glass in its angle; briar looping down and curling back up
//  sc_rise_lamp     Rise-and-fall lamp         a paraffin lamp with a dim green glass shade on a chain over two ceiling pulleys, a little bronze bell for its
//                                              counterweight (the bell device's second showing) (flames)
//  sc_pipe_loop     Expansion loop             the heating main out of the vault in an expansion loop on two roller hangers, a socket weeping lime and dripping
//  sc_seedling_shelf Seedling shelf            a plank slung on four iron rods: seed pans, thumb pots of seedlings, a pane laid on a pan, a label stick
//  sc_tie_boss      Tie-rod boss and old nest  the cast boss where the roof's tie-rods meet (pierced quatrefoil, acorn drop), an old nest in the crook above it
// front (sx_, at 'floor', layer 'front', drawn over him: at most 40 tall, all but the nettles under 25) in _scenery_z (sizes and details there):
//  sx_nettles       Nettles                    a clump of stinging nettles: square stems, opposite toothed heart-shaped leaves, flower tassels
//  sx_briar_low     Low briar                  briar canes arching low and rooting at their tips; bark-dark near the floor (no red within 12 px of it)
//  sx_pot_shards    Broken long tom            a tall pot broken, its root-ball still standing in the foot ring with a dead stem; curved shards, the rim on one
//  sx_glass_shards  Glass shards               slivers of old glass lying flat, dull green, a glint on one edge, crumbs of putty
//  sx_moss_lumps    Moss on fallen brick       cushions of moss over two fallen flue bricks and a quarry tile, fruiting stalks on the moss
//  sx_fallen_bar    Fallen glazing bar         a painted glazing bar fallen aslant onto a brick, the paint gone in patches, a strip of its glass in front of it
//  sx_croziers      Fern croziers              young fern croziers coiled on scaly stems up through a cracked quarry tile, one half unrolled
import { mk, item, lift, over, step, shade, stepAt, block, bar, bolt, nut, ring, disc, path, cord, rod, bend, links, hook, board, flake, rustRun, rustSpot,
  weep, pane, leaf, cane, briarLeaf, frond, scrawl, lathe, Img, H, idx, cl, LX, LY, OL, PW, GZ, TC, BRI, BRS, I, RU, BZ, GD, WD, BK, LF, GR, ST, DP, MO,
  VG, FS, EA, CR, LM, IC, WA, MS, NT, RB, RG, DT, BN, FB, RT, LE } from './_scenery_kit2.mjs';

// a socketed cast-iron pipe, painted and flaking: d across, from (x0, y0) to (x1, y1), collars at the given arc positions
const ironPipe = (img, x0, y0, x1, y1, d, collars, seed) => { rod(img, x0, y0, x1, y1, d, PW, 2, { collars }); };
// a pipe passing back through the wall: its bend seen from the front, a rounded head over the line of the pipe (dir 'up' or 'east')
function pipeHead(img, cx, cy, dir) { const P = dir === 'up' ? [[-1, 0, 4], [0, 0, 4], [1, 0, 5], [-2, 1, 2], [-1, 1, 3], [0, 1, 3], [1, 1, 4], [2, 1, 4]] : [[0, -1, 4], [0, 0, 3], [0, 1, 2], [1, -2, 4], [1, -1, 4], [1, 0, 3], [1, 1, 2], [1, 2, 1]];
  for (const [dx, dy, t] of P) img.px(cx + dx, cy + dy, PW[t]); }

// ------------------------------------------------------------ sw_riser_valve
// two 4-inch cast-iron pipes (the flow and the return) rise out of the floor grating through iron sleeves, socketed every length, held to the wall by
// strap clips; a gate valve on the flow, its bonnet toward us and its rust-red handwheel face-on, lime crust weeping from the gland; an air cock high
// on the return and a drain cock low; at the top both pass back through the wall into the stove house, flanged to a cast plate. A hart's-tongue fern grows in the grating.
const riserValve = () => mk(40, 72, (img) => { const A = 12, B = 27;
  // the pipes, socketed (the return's joints stagger the flow's)
  ironPipe(img, A, 8, A, 70, 5, [17, 47], 1); ironPipe(img, B, 8, B, 70, 5, [21, 43], 2);
  // at the top both pass back through the wall: a cast wall plate, a flange where each pipe enters it
  block(img, 5, 2, 30, 6, PW, 2, { hi: 1 }); img.px(5, 2, 0); img.px(34, 2, 0); for (const bx of [6, 19, 32]) bolt(img, bx, 3, I, 3);
  for (const cx of [A, B]) { bar(img, cx - 4, 8, 9, 2, 2, PW); img.px(cx - 4, 8, PW[3]); img.px(cx + 4, 8, PW[4]); }
  // the floor sleeves
  for (const cx of [A, B]) { block(img, cx - 3, 68, 7, 4, I, 2, { hi: 1 }); img.px(cx - 3, 68, I[2]); }
  flake(img, A - 2, 9, 5, 58, 3, 0.3); flake(img, B - 2, 9, 5, 58, 7, 0.24); flake(img, 5, 2, 30, 6, 9, 0.3);
  // the gate valve on the flow: flanged body, bolts, the bonnet under a rust-red handwheel face-on
  for (const fy of [33, 47]) { bar(img, A - 5, fy, 11, 2, 2, I); bolt(img, A - 5, fy, I, 3); bolt(img, A + 4, fy, I, 3); }
  img.ellipse(A + 0.5, 40.5, 4.6, 6, (x, y, u, v) => idx(I, 1 + (u * 0.6 - v * 0.8 > 0.4 ? 2 : u * 0.6 - v * 0.8 > -0.2 ? 1 : 0)));
  ring(img, A + 0.5, 40.5, 4.1, 5.9, RU, 2);
  for (let k = 0; k < 5; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 5 + 0.3; for (let r = 1.8; r <= 4.3; r += 0.4) { const X = Math.round(A + 0.5 + Math.cos(a) * r - 0.5), Y = Math.round(40.5 + Math.sin(a) * r - 0.5); img.px(X, Y, Math.cos(a) * LX + Math.sin(a) * LY > 0 ? RU[3] : RU[1]); } }
  block(img, A - 1, 39, 3, 3, I, 2, { hi: 2 }); img.px(A + 1, 39, I[5]);
  rustSpot(img, A - 4, 34); weep(img, A + 1, 49, 13, true); weep(img, A - 1, 50, 6, true);
  // the air cock high on the return, the drain cock low, both brass gone dull
  block(img, B + 3, 18, 3, 3, BRS, 2); bar(img, B + 5, 15, 1, 3, 3, BRS); img.px(B + 6, 15, BRS[4]);
  block(img, B + 3, 61, 3, 3, BRS, 2); img.px(B + 6, 63, BRS[2]); img.px(B + 6, 64, BRS[3]); img.px(B + 7, 64, BRS[2]); rustRun(img, B + 3, 64, 4, 1);
  // the strap clips: a flat band bolted to the wall between and beside the pipes, saddled over each
  for (const cy of [13, 59]) { bar(img, A - 5, cy, B - A + 11, 2, 2, I); for (const bx of [A - 5, (A + B) >> 1, B + 4]) bolt(img, bx, cy, I, 3);
    for (const cx of [A, B]) { img.px(cx - 3, cy - 1, I[2]); img.px(cx + 3, cy - 1, I[3]); } rustRun(img, (A + B) >> 1, cy + 2, 3, 1); }
  // rust weeping from under the sockets
  rustRun(img, A - 1, 26, 5, 1); rustRun(img, B, 30, 6, 1); rustRun(img, B - 1, 52, 4, 1);
  // a hart's-tongue fern in the grating at their foot: strap fronds arching out of one crown, glossy, a midrib, the old ones browned
  for (const [dx, dy, len, b, R] of [[-1.6, -1, 9, 2, LF], [-0.5, -1.8, 10, 3, GR], [0.9, -1.6, 9, 3, GR], [1.8, -0.6, 7, 2, GR], [-1.9, -0.2, 6, 2, RB]]) leaf(img, 19.5, 70.5, dx, dy, len, 1.6, R, b);
  return []; });

// ------------------------------------------------------------ sw_pipe_run
// the flow (above) and the return (below) run low along the wall on two cast pipe-stands, sitting on rollers so they can creep as they heat; at the
// west end a cast return bend joins them (its air cock on the crown), at the east both pass back into the wall over a cast plate. On the flow sits a
// narrow cast evaporating trough of still water (level, one cool sheen row). Sockets every length, paint flaking, rust at the joints.
const pipeRun = () => mk(72, 26, (img) => { const yF = 8, yR = 19, x0 = 10, x1 = 65;
  // the stands (behind the pipes): a flat upright bolted to the wall, a lug and a roller under each pipe
  for (const sx of [27, 50]) { block(img, sx, 2, 3, 23, PW, 2, { hi: 1 }); bolt(img, sx, 3, I, 3); bolt(img, sx, 22, I, 3);
    for (const py of [yF, yR]) { bar(img, sx - 2, py + 3, 7, 2, 2, I); img.px(sx, py + 2, I[3]); img.px(sx + 1, py + 2, I[4]); img.px(sx + 2, py + 2, I[3]); } }
  // the wall plate at the east end
  block(img, 64, 2, 6, 23, PW, 2, { hi: 1 }); bolt(img, 66, 3, I, 3); bolt(img, 66, 13, I, 3); bolt(img, 66, 22, I, 3); img.px(64, 2, 0); img.px(69, 2, 0); img.px(64, 24, 0); img.px(69, 24, 0);
  // the pipes and the return bend
  ironPipe(img, x0, yF, x1, yF, 5, [11, 33, 48], 1); ironPipe(img, x0, yR, x1, yR, 5, [7, 27, 46], 2);
  bend(img, x0, 13.5, 5.5, Math.PI / 2, Math.PI * 1.5, 5, PW, 2);
  for (const py of [yF, yR]) pipeHead(img, x1 + 1, py, 'east');
  // the bend's sockets and its air cock on the crown
  for (const py of [yF, yR]) { for (let j = -3; j <= 3; j++) { img.px(x0 + 1, py + j, idx(PW, 2 + (j < -1 ? 2 : j > 1 ? -1 : 0))); img.px(x0 + 2, py + j, idx(PW, 1 + (j < -1 ? 2 : j > 1 ? -1 : 1))); } }
  block(img, x0 - 2, 3, 3, 3, BRS, 2); img.px(x0 - 1, 2, BRS[3]); img.px(x0, 1, BRS[4]); img.px(x0 + 1, 1, BRS[3]);
  flake(img, x0, yF - 2, x1 - x0, 5, 11, 0.22); flake(img, x0, yR - 2, x1 - x0, 5, 13, 0.3); flake(img, 0, 6, x0, 16, 17, 0.3);
  // the evaporating trough on the flow: end walls, back lip, still water a row under the lip with a cool sheen, a cast front face
  const tx0 = 33, tx1 = 47; for (let x = tx0; x <= tx1; x++) { img.px(x, 1, I[x > 43 ? 4 : 3]); img.px(x, 2, x === tx0 || x === tx1 ? I[2] : (x > 37 && x < 44 ? IC[3] : IC[2])); img.px(x, 3, I[4]); img.px(x, 4, I[2]); img.px(x, 5, I[1]); }
  img.px(tx0 + 1, 2, GR[2]); img.px(tx0 + 2, 2, GR[2]);
  // rust weeping from the sockets and the stands
  for (const [x, y, n] of [[21, 11, 4], [43, 11, 3], [17, 22, 3], [56, 22, 3], [29, 25, 0]]) rustRun(img, x, y, n, 1);
  rustSpot(img, x0 - 3, 17); rustSpot(img, 58, 6);
  return []; });

// ------------------------------------------------------------ sw_altitude_gauge
// the boiler's altitude gauge: a brass bezel round an ivory dial gone yellow, sunk so the bezel shades its upper right; a 270-degree scale of ticks with
// three long ones (no numerals), a worn maker's line, the black needle and a dull red set hand on a brass hub, a glint on the glass. Under it a hex
// union, the pigtail syphon (a loop of pipe that keeps the steam off the works), a plug cock with its lever, and the pipe out of a wall flange.
const altGauge = () => mk(30, 50, (img) => { const cx = 14, cy = 13, X = cx + 0.5, Y = cy + 0.5;
  // the wall flange and the pipe up out of it
  disc(img, X, 45, 4.4, PW, 2); bolt(img, cx - 4, 44, I, 3); bolt(img, cx + 3, 44, I, 3); bolt(img, cx, 41, I, 3);
  rod(img, X, 37, X, 44, 3, I, 3); for (const [dx, dy, t] of [[-1, 44, 2], [0, 44, 3], [1, 44, 4], [-1, 45, 1], [0, 45, 2], [1, 45, 3], [0, 46, 1]]) img.px(cx + dx, dy, I[t]);
  // the plug cock and its lever
  block(img, cx - 2, 34, 5, 4, BRS, 2); img.px(cx, 35, BRS[4]); img.px(cx + 1, 35, BRS[5]);
  bar(img, cx + 3, 35, 7, 2, 3, BRS); img.px(cx + 10, 35, BRS[4]); img.px(cx + 10, 36, BRS[2]);
  // the pigtail syphon
  ring(img, X, 30, 1.7, 3.5, I, 3);
  // the hex union and the stem into the case
  block(img, cx - 2, 24, 5, 3, BRS, 2, { hi: 1 }); for (let y = 23; y <= 26; y++) { img.px(cx, y, BRS[2]); img.px(cx + 1, y, BRS[4]); }
  // the bezel and the dial
  ring(img, X, Y, 8.6, 11, BRS, 1);
  for (let y = cy - 9; y <= cy + 9; y++) for (let x = cx - 9; x <= cx + 9; x++) { const dx = x + 0.5 - X, dy = y + 0.5 - Y, d = Math.hypot(dx, dy); if (d > 8.6) continue;
    const f = (dx * LX + dy * LY) / Math.max(0.5, d); img.px(x, y, d > 6 && f > 0.1 ? CR[0] : f < -0.6 && d > 5.5 ? CR[2] : CR[1]); }
  // the scale: 270 degrees from lower left over the top to lower right, eleven ticks, three long
  for (let k = 0; k <= 10; k++) { const a = Math.PI * 0.75 + k * Math.PI * 1.5 / 10, long = k % 5 === 0; for (let r = long ? 5.2 : 6.4; r <= 7.6; r += 0.5) img.px(Math.round(X + Math.cos(a) * r - 0.5), Math.round(Y + Math.sin(a) * r - 0.5), long ? I[1] : RB[1]); }
  scrawl(img, cx - 2, cy + 4, 6, 2, 3, CR[0], RB[2]);
  // the set hand (dull red) and the needle, the hub
  for (const [a, len, c, tail] of [[Math.PI * 1.32, 6, RT[2], 0], [Math.PI * 1.78, 7.2, I[0], 2]]) for (let r = -tail; r <= len; r += 0.35) img.px(Math.round(X + Math.cos(a) * r - 0.5), Math.round(Y + Math.sin(a) * r - 0.5), c);
  img.px(cx, cy, BRS[2]); img.px(cx + 1, cy, BRS[4]); img.px(cx, cy + 1, BRS[1]); img.px(cx + 1, cy + 1, BRS[3]);
  // the glint on the glass, up right
  for (const a of [-0.95, -0.75, -0.55]) img.px(Math.round(X + Math.cos(a) * 7.6 - 0.5), Math.round(Y + Math.sin(a) * 7.6 - 0.5), MO[0]);
  img.px(Math.round(X + Math.cos(-0.75) * 6.6 - 0.5), Math.round(Y + Math.sin(-0.75) * 6.6 - 0.5), CR[2]);
  // tarnish: verdigris in the bezel's lower left, rust at the flange
  for (const a of [2.3, 2.5, 2.7]) over(img, Math.round(X + Math.cos(a) * 10 - 0.5), Math.round(Y + Math.sin(a) * 10 - 0.5), VG[1]);
  rustSpot(img, cx - 2, 47);
  return []; });

// ------------------------------------------------------------ sw_six_thermo
// a Six's maximum-and-minimum thermometer: a boxwood board with a moulded edge hung by a brass ring on a nail, a U-tube of glass with the spirit bulb on the left
// limb and the small expansion bulb on the right, mercury standing at two levels in the bend, a steel index riding above each column, and a tick scale
// beside each limb (long ticks every ten, no numerals); damp darkening the board's foot, a check in its arch
const sixThermo = () => mk(18, 52, (img) => { const x0 = 2, x1 = 15, yT = 5, yB = 50;
  for (let y = yT; y <= yB; y++) for (let x = x0; x <= x1; x++) { const cut = (x === x0 || x === x1) && (y === yT || y === yB); if (cut) continue; const ed = x === x0 || x === x1 || y === yT || y === yB, ed2 = x === x0 + 1 || x === x1 - 1 || y === yT + 1 || y === yB - 1;
    let t = 2; if (ed) t = x === x1 || y === yT ? 3 : 1; else if (ed2) t = x === x1 - 1 || y === yT + 1 ? 1 : 3; else if (H(x >> 1, y >> 2, 4) > 0.86) t = 1; img.px(x, y, RB[t]); }
  // the ring on its nail
  ring(img, 9, 2.6, 1.1, 2.5, BRS, 2); img.px(8, 1, I[3]); img.px(9, 1, I[4]); block(img, 7, 4, 4, 3, BRS, 2, { hi: 1 });
  // tick scales
  for (let y = 15; y <= 41; y += 2) { const long = (y - 15) % 10 === 0; img.px(5, y, RB[0]); if (long) { img.px(4, y, RB[0]); img.px(3, y, RB[0]); } img.px(12, y, RB[0]); if (long) { img.px(13, y, RB[0]); img.px(14, y, RB[0]); } }
  // the limbs: glass bores (west wall dark, east lit), spirit above the mercury, mercury below
  const merc = { 6: 30, 10: 23 }, idxY = { 6: 26, 10: 19 };
  for (const lx of [6, 10]) for (let y = 13; y <= 43; y++) { const m = y >= merc[lx]; img.px(lx, y, m ? I[3] : GZ[2]); img.px(lx + 1, y, m ? (y === merc[lx] ? I[5] : I[4]) : GZ[4]); }
  for (const lx of [6, 10]) { img.px(lx, idxY[lx], I[1]); img.px(lx + 1, idxY[lx], I[2]); img.px(lx, idxY[lx] + 1, I[1]); img.px(lx + 1, idxY[lx] + 1, I[1]); }
  // the bend at the foot (mercury)
  for (const [x, y, c] of [[6, 44, I[3]], [7, 44, I[4]], [6, 45, I[2]], [7, 45, I[3]], [8, 45, I[3]], [9, 45, I[3]], [10, 44, I[3]], [11, 44, I[4]], [10, 45, I[3]], [11, 45, I[3]], [7, 46, I[2]], [8, 46, I[2]], [9, 46, I[2]], [10, 46, I[2]]]) img.px(x, y, c);
  // the spirit bulb on the left limb, the expansion bulb on the right
  for (let y = 4; y <= 13; y++) { const w = y === 4 || y === 13 ? [6, 7] : [5, 6, 7, 8]; for (const x of w) img.px(x, y, x === 5 ? GZ[1] : x === 8 ? GZ[5] : y < 6 ? GZ[4] : GZ[3]); } img.px(7, 6, MO[0]); img.px(7, 7, GZ[6]);
  img.ellipse(10.9, 11, 1.6, 2.2, (x, y, u, v) => (u > 0.2 ? GZ[4] : GZ[2])); img.px(11, 10, GZ[6]);
  // a brass clip over each limb near the top and the bend
  for (const [x, y] of [[5, 15], [9, 15], [5, 40], [9, 40]]) { img.px(x, y, BRS[2]); img.px(x + 3, y, BRS[3]); }
  // the board's age: damp at the foot, a check in the arch
  shade(img, x0, 45, 14, 6, -1, (x, y) => y > 47 || H(x, 5, 2) > 0.5);
  for (const [x, y] of [[13, 9], [13, 10], [12, 11]]) img.px(x, y, RB[0]);
  return []; });

// ------------------------------------------------------------ sw_stoker_bell
// the stoker's bell (the castle's bell device, at work): a painted cast wall plate, a flat steel spring coiled on it and swept out in a long neck to a
// small bronze bell; under the plate a bell crank on its pivot, the pull wire down through a guide staple to an iron ring pull at hand height
const stokerBell = () => mk(28, 68, (img) => {
  block(img, 2, 3, 5, 26, PW, 2, { hi: 1 }); img.px(2, 3, 0); img.px(6, 3, 0); img.px(2, 28, 0); img.px(6, 28, 0); bolt(img, 3, 5, I, 3); bolt(img, 3, 25, I, 3);
  flake(img, 2, 4, 5, 24, 21, 0.3);
  // the spring: a coil on the plate, then a long neck out and down to the bell
  const sp = []; for (let a = Math.PI * 1.0; a <= Math.PI * 3.1; a += 0.12) { const r = 5.6 - (a - Math.PI) * 0.55; sp.push([11 + Math.cos(a) * r, 10.5 + Math.sin(a) * r]); }
  cord(img, [[6.5, 10.5], ...sp.slice(0, 1)], { w: 2, R: I, b: 3 }); cord(img, sp, { w: 2, R: I, b: 3 });
  const end = sp[sp.length - 1]; cord(img, [end, [end[0] + 2, end[1] - 4.5], [16, 6.5], [20.5, 8], [22.5, 12], [22.5, 17]], { w: 2, R: I, b: 3 });
  bolt(img, 10, 10, I, 4);
  // the bell: crown loop, shoulder, waist, sound bow, a lit lip; the clapper's ball under it
  ring(img, 22.5, 18.5, 0.6, 1.9, BZ, 3);
  lathe(img, 22.5, 20, [[0, 2.2], [1, 3.4], [2, 3.8], [4, 4], [6, 4.4], [7, 5.2], [8, 5.8], [9, 6]], BZ, 3);
  for (let x = 17; x <= 27; x++) img.px(x, 29, x > 23 ? BZ[5] : x < 19 ? BZ[2] : BZ[4]);
  for (let x = 19; x <= 25; x++) over(img, x, 22, x > 23 ? BZ[5] : BZ[4]);
  img.px(22, 30, BZ[2]); img.px(23, 30, BZ[4]); img.px(22, 31, BZ[1]); img.px(23, 31, BZ[3]);
  for (const [x, y] of [[18, 27], [19, 28], [18, 28]]) over(img, x, y, VG[1]);
  // the bell crank on its pivot under the plate, its arm out to the wire
  block(img, 2, 30, 6, 6, PW, 2, { hi: 1 }); bolt(img, 3, 31, I, 3);
  cord(img, [[5.5, 33.5], [9, 33], [12.5, 33]], { w: 2, R: I, b: 3 }); cord(img, [[5.5, 33.5], [5.5, 37.5]], { w: 2, R: I, b: 2 }); nut(img, 4, 32, I, 3);
  // the pull wire, through a guide staple, to the ring pull
  for (let y = 34; y <= 56; y++) { img.px(12, y, y % 3 ? I[3] : I[4]); }
  ring(img, 12.5, 46.5, 1.2, 2.4, I, 2); img.px(10, 48, I[1]); img.px(15, 48, I[1]);
  block(img, 11, 56, 3, 3, I, 2, { hi: 1 });
  ring(img, 12.5, 62.5, 2.3, 4.3, I, 3);
  rustRun(img, 4, 36, 3, 1);
  return []; });

// ------------------------------------------------------------ sw_wheel_light
// a round light in a cast-iron frame (a moulded outer ring, a fillet in its shadow), eight radial glazing bars and a ring bar about a cast boss; old
// panes of green glass fogged and furred with algae at their feet, condensation beading; behind them the next house is full of briar, its canes and
// leaves pressing dark against the glass; one pane at the lower right is smashed where a cane has come through toward us, shards still in its putty
const wheelLight = () => mk(46, 46, (img) => { const cx = 23, cy = 23, R0 = 18.4, R1 = 21.6, Ri = 6, Rb = 7.6;
  // the briar behind the glass, as a mask
  const bh = new Img(46, 46), put = (X, Y) => bh.px(X, Y, 0xff000002);
  for (const pts of [[[2, 30], [12, 22], [22, 18], [34, 10], [44, 6]], [[6, 8], [14, 16], [18, 28], [16, 42]], [[44, 30], [34, 26], [28, 32], [30, 44]], [[20, 2], [26, 12], [38, 20]]]) for (const [x, y] of path(pts, 0.3)) for (const [a, b] of [[0, 0], [1, 0]]) bh.px(Math.round(x) + a, Math.round(y) + b, 0xff000001);
  for (const [x, y, dx, dy] of [[14, 20, -1, -1.4], [24, 17, 1, -1.6], [32, 12, -0.6, 1], [17, 33, 1.5, 0.4], [35, 27, 0.4, -1.5], [10, 12, -1.2, 1], [29, 36, -1.4, 0.6], [26, 9, 1.6, 0.8], [39, 18, 0.8, 1.2]]) leaf(bh, x, y, dx, dy, 5, 2, LF, 2, { put });
  const seg = (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > R0) return -1; if (d < Ri) return 8; return Math.floor((((Math.atan2(dy, dx) + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 4))); };
  // the panes, each its own glass: one replaced pane clearer, the rest furred and fogged
  for (let s = 0; s <= 8; s++) pane(img, 1, 1, 44, 44, { seed: 3 + s * 7, test: (x, y) => seg(x, y) === s, behind: (x, y) => (bh.a(x, y) ? ((bh.get(x, y) & 255) === 1 ? 0 : 1) : (s === 3 ? 3 : null)), runs: s === 8 ? 1 : 2, edge: false, noAlgae: s === 3 });
  // a sheen on the upper right of the panes that face the light: a short diagonal streak where the moon comes through
  for (let s = 0; s < 8; s++) { const a = (s + 0.5) * Math.PI / 4, ux = Math.cos(a), uy = Math.sin(a), lit = ux * LX + uy * LY; if (lit < 0.1 || s === 0) continue;
    const X0 = Math.round(cx + ux * 13 - 1.5), Y0 = Math.round(cy + uy * 13 + 0.5); for (let k = 0; k < 3; k++) if (seg(X0 + k, Y0 - k) === s && !bh.a(X0 + k, Y0 - k)) img.px(X0 + k, Y0 - k, k === 1 && lit > 0.5 ? GZ[6] : GZ[5]); }
  // a crack across one pane, its lower lip catching the light
  for (const [x, y] of [[9, 15], [10, 16], [11, 16], [12, 17], [13, 18], [14, 18]]) if (seg(x, y) === 5 && !bh.a(x, y)) { img.px(x, y, GZ[0]); over(img, x, y + 1, GZ[5]); }
  // the smashed panes: a dark hole with jagged edges, shards left in the putty catching the light
  const hole = (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); return seg(x, y) === 0 && d > 8.2 + Math.abs(Math.sin(a * 17)) * 1.6 && d < 18.4 - Math.abs(Math.sin(a * 11 + 1)) * 1.8 && a > 0.05 + Math.abs(Math.sin(d * 1.7)) * 0.1 && a < 0.76 - Math.abs(Math.sin(d * 1.1 + 2)) * 0.1; };
  for (let y = 0; y < 46; y++) for (let x = 0; x < 46; x++) if (hole(x, y)) img.px(x, y, DP[0]);
  for (let y = 0; y < 46; y++) for (let x = 0; x < 46; x++) if (!hole(x, y) && seg(x, y) === 0 && (hole(x - 1, y) || hole(x, y + 1) || hole(x - 1, y + 1) || hole(x + 1, y))) img.px(x, y, (x * 3 + y) % 4 ? GZ[5] : GZ[6]);
  // three shards still held in the putty, pointing into the hole
  const pol = (a, d) => [cx + Math.cos(a) * d, cy + Math.sin(a) * d];
  for (const tri of [[pol(0.22, 18.6), pol(0.5, 18.6), pol(0.38, 12.6)], [pol(0.78, 10.5), pol(0.78, 16.5), pol(0.58, 14.2)], [pol(0.08, 8.4), pol(0.08, 12.5), pol(0.24, 10.2)]])
    img.poly(tri, (x, y) => (hole(x, y) ? (hole(x + 1, y - 1) ? GZ[3] : GZ[5]) : 0));
  // the glazing bars: eight radial bars and the ring bar, painted, the side toward the light a step up
  for (let y = 0; y < 46; y++) for (let x = 0; x < 46; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > R0 + 0.3 || d < 2.5) continue; let on = false, lit = false;
    if (d >= Ri && d <= Rb) { on = true; lit = (dx * LX + dy * LY) / d < 0; }
    if (d > Rb) for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, ux = Math.cos(a), uy = Math.sin(a), along = dx * ux + dy * uy, across = -dx * uy + dy * ux; if (along > 0 && Math.abs(across) < 1.05) { on = true; lit = (-uy * LX + ux * LY) * across > 0; } }
    if (on) img.px(x, y, lit ? PW[3] : PW[2]); }
  // the cast boss at the centre: a rosette of four lobes round a domed knop
  for (let y = 17; y <= 29; y++) for (let x = 17; x <= 29; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (d > 3.2 + Math.cos(a * 4) * 0.9 + 0.6) continue; const l = (dx * LX + dy * LY) / Math.max(0.5, d); img.px(x, y, d < 1.6 ? (l > 0 ? PW[5] : PW[3]) : l > 0.3 ? PW[4] : l < -0.3 ? PW[1] : PW[2]); }
  // the frame: a moulded outer ring and a fillet in its shadow
  ring(img, cx, cy, R0, R1, PW, 2); ring(img, cx, cy, R0 - 0.9, R0 + 0.4, PW, 0);
  flake(img, 2, 2, 42, 42, 9, 0.12);
  for (const [x, y, n] of [[13, 42, 3], [30, 42, 3], [22, 44, 1]]) rustRun(img, x, y, n, 1);
  // the cane come through the smashed pane: out of the dark, over the frame, curling down, with a leaf and its thorns
  const P = cane(img, [[34, 30], [36.5, 32.5], [39, 35], [41, 39.5], [42.5, 44.5]], { w: 2, seed: 5, gap: 5 });
  cane(img, [[36.5, 32.5], [36, 36], [34, 40], [35, 43.5]], { w: 2, seed: 8, gap: 5 });
  briarLeaf(img, 40.5, 37.5, 1.6, -0.8, { len: 2, sz: 3 }); briarLeaf(img, 34.5, 39, -1.6, 0.2, { len: 2, sz: 3 });
  return []; });

// ------------------------------------------------------------ sw_hose_coil
// a brass bib tap with a crutch handle, out of a painted wall flange; its nose, a hose clip, and a canvas hose down to a cast-iron saddle bracket on
// which the rest of it hangs in coils, the front turns lit, the back ones in their shadow; the free end hangs with its brass branch pipe and a drip
const hoseCoil = () => mk(36, 56, (img) => { const tx = 7;
  // the coils hang over the saddle (back turns first, darker)
  // concentric turns, the outer ones longest, each with a dark rim where it lies against its neighbour
  const loop = (hw, yb, b, ph) => { const pts = [[21.5 - hw * 0.55, 11.5], [21.5 - hw, 19], [21.5 - hw * 0.92, yb - hw * 0.8], [21.5 - hw * 0.3 + ph, yb], [21.5 + hw * 0.5 + ph, yb - 0.5], [21.5 + hw * 0.95, yb - hw * 0.8], [21.5 + hw, 19], [21.5 + hw * 0.55, 11.5]];
    cord(img, pts, { w: 5, R: RB, b: 0 }); cord(img, pts, { w: 3, R: RB, b }); };
  loop(8, 37, 1, 0.5); loop(6.2, 35, 2, -0.6); loop(4.4, 31.5, 2, 0.4);
  // the cast saddle bracket over them: a plate on the wall and a half-round saddle
  block(img, 19, 5, 5, 9, PW, 2, { hi: 1 }); bolt(img, 20, 6, I, 3);
  for (let x = 14; x <= 29; x++) { const yb = 10 + Math.round(Math.pow(Math.abs(x - 21.5) / 7.5, 2) * 2); img.px(x, yb - 1, x > 23 ? PW[4] : PW[3]); img.px(x, yb, PW[2]); img.px(x, yb + 1, PW[1]); }
  flake(img, 14, 5, 16, 8, 5, 0.25);
  // the tap: wall flange, body, crutch handle, the nose; the hose clipped on and led down into the coil
  disc(img, tx + 0.5, 9.5, 4.2, PW, 2); bolt(img, tx - 3, 8, I, 3); bolt(img, tx + 3, 11, I, 3);
  block(img, tx - 1, 6, 4, 6, BRS, 2); img.px(tx + 1, 7, BRS[5]);
  for (let y = 3; y <= 5; y++) { img.px(tx, y, BRS[2]); img.px(tx + 1, y, BRS[3]); } bar(img, tx - 3, 2, 8, 1, 3, BRS); img.px(tx - 3, 2, BRS[2]); img.px(tx + 4, 2, BRS[4]);
  for (let y = 12; y <= 14; y++) { img.px(tx, y, BRS[2]); img.px(tx + 1, y, BRS[4]); }
  cord(img, [[tx + 0.5, 16], [tx + 1, 21], [10, 25.5], [13.5, 26.5]], { w: 3, R: RB, b: 2 });
  bar(img, tx - 1, 15, 4, 2, 3, I);
  // the free end, out of the bottom of the coil, with its brass branch pipe and a drop at the rose
  cord(img, [[25, 36.5], [26.5, 41], [27, 46]], { w: 3, R: RB, b: 2 });
  bar(img, 25, 46, 4, 1, 3, I);
  for (let y = 47; y <= 54; y++) { const hw = y < 50 ? 1.5 : y < 53 ? 1 : 0.6; for (let x = Math.round(27 - hw); x <= Math.round(27 + hw - 0.01); x++) img.px(x, y, x > 26 ? BRS[4] : BRS[2]); }
  img.px(27, 54, GZ[4]);
  // the canvas: a darker band where the hose lay wet, frayed lining
  for (const [x, y] of [[16, 26], [16, 27], [28, 24], [28, 25]]) over(img, x, y, RB[0]);
  return []; });

export const ITEMS = [
  lift(item('sw_riser_valve', 'Flow-and-return risers: two socketed cast-iron hot-water pipes up out of the floor grating and back through the wall through a cast plate, strap clips, a gate valve with a rust-red handwheel weeping lime, an air cock and a drain cock, a fern at their foot', 'wall', riserValve), 0),
  lift(item('sw_pipe_run', 'A pipe run low on the wall: the flow over the return on cast pipe-stands with rollers, a cast return bend with its air cock, an evaporating trough of still water on the flow; flaking paint, rust at the sockets', 'wall', pipeRun), 12),
  lift(item('sw_altitude_gauge', 'The boiler\'s altitude gauge: a brass bezel round a yellowed dial of ticks (no numerals), needle and dull red set hand, on a pigtail syphon with a plug cock and lever, out of a wall flange', 'wall', altGauge), 42),
  lift(item('sw_six_thermo', 'A Six\'s maximum-and-minimum thermometer on an arched boxwood board hung on a ring: the U-tube, spirit and expansion bulbs, mercury at two levels, the steel indices, tick scales', 'wall', sixThermo), 40),
  lift(item('sw_stoker_bell', 'The stoker\'s bell: a bronze bell on a coiled flat spring off a painted wall plate, a bell crank, the pull wire through a guide staple to an iron ring pull at hand height (the castle\'s bell)', 'wall', stokerBell), 36),
  lift(item('sw_wheel_light', 'A round cast-iron light: moulded frame, radial and ring glazing bars about a cast boss, old green panes fogged and furred, briar pressing dark behind and one pane smashed where a cane has come through', 'wall', wheelLight), 44),
  lift(item('sw_hose_coil', 'A brass bib tap with a crutch handle out of a wall flange, a canvas hose clipped to its nose and coiled over a cast saddle bracket, the free end hanging with its brass branch pipe', 'wall', hoseCoil), 30),
];
