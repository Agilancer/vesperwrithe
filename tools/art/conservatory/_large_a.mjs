// THORN CONSERVATORY, LARGE SHOWPIECES (9) and EXTRAS (23): roster. Sizes in px as baked (cropped, about); Straker is 64 tall, a tile 16.
// Large (scenery format; every mechanism works; no piece carries a patch of wall behind it):
//  _large_a lg_hotwater_boiler  168x128 floor  the stove-house boiler: an upright sectional cast-iron boiler (five bolted, flanged sections
//                                             under a domed top with a feed lid) on a brick hearth; a fire door with a mica window (the
//                                             fire behind it, flames) and a draught slide, a spinner damper on the ash door; the smoke pipe
//                                             up through a roof thimble, the FLOW pipe out of the top past a gate valve and a dial gauge, an
//                                             open vent pipe with a swan neck, the RETURN pipe into the foot, both pipes down into the
//                                             floor trench; a pipe standard, a drain cock, a coke heap with a shovel leant on the boiler
//  _large_a lg_wardian_case     78x96   floor  a Wardian case on its cast-iron stand (top rail 34): a mahogany tray, glazed sides of three
//                                             panes (fogged, algae at their feet, one cracked) and a hipped glass roof with ridge cresting
//                                             and two finials; filmy ferns inside, seen through the glass; a briar cane up the near leg
//  _large_a lg_briar_arch_gate  118x128 floor  a briar-wrapped iron arch-trellis round a 46 x 78 gate frame (lattice piers, a lattice arch, a
//                                             ball finial, gate pintles and a latch keeper, no leaf) on brick footings, the gardener's bronze
//                                             gate bell hung under the crown (its lowest edge 89: the castle's bell device); briar canes
//                                             spiral up both piers and smother the arch
//  _large_a lg_potting_bench    150x88  floor  a deal potting bench (top 36) with a splashboard and a high shelf on shaped brackets: a riddle
//                                             leant upright on the board, seed trays (one sown in rows), dibbers in a holed block, a heap
//                                             of compost with a tin scoop, nested pots; pots and a jar of blank labels on the shelf; a
//                                             slatted low shelf of pans and a sloped compost bin under; a briar cane over the board
//  _large_b lg_cistern_pump     ~120x124 floor a slate cistern (rim 38) bolted with iron tie rods, fed by a hollow cast-iron column that is
//                                             also the downpipe (a lead hopper head at its top), drawn by a fluted cast-iron hand pump with
//                                             a long lever and a spout over a can
//  _large_b lg_fern_stand       ~88x104 floor  a tiered cast-iron fern stand (three stepped shelves on scrolled sides) of ferns in pots and pans
//  _large_b lg_seed_cabinet     ~84x96  floor  a seed cabinet of thirty small drawers with brass cups and blank label cards, cupboard under,
//                                             one drawer pulled with packets in it; a seed balance and jars on top
//  _large_b lg_propagation_case ~140x76 floor  a glass propagating frame with sloping lights (one propped on a notched stay) on a brick
//                                             hot-bed; the hot-water pipes run through the bed behind a grating; seed pans under the glass
//  _large_b lg_thorn_mother     ~210x136 floor the Mother-of-thorns: a briar mass grown round a fallen roof glazing frame (its bars bent, panes
//                                             smashed), canes thick as a wrist in coils and arches, glass shards in the litter at its foot
// Extras: rosters in _extras_a.mjs.
import { mk, lg, Img, Shape, H, cl, idx, lerp, cylTone, DP, ST, IR, BK, WD, GR, LF, VG, MS, MO, FL, FS, BZ, GD, EA, BN, RT, RU, DT, FB, RB,
  PW, GZ, TC, CANE, LV, SL, DL, MH, LD, BR, hl, vl, rc, on, line, along, spline, step, shade, box, drum, pipeH, pipeV, lathe, strut, bolt, rustRun,
  flake, painted, paintedCol, pane, sashV, sashH, cane, leaf, hip, thicket, pot, fern, compost, plank, fire, dial, bellSmall } from './_large_kit.mjs';

// ================================================================ 1 the hot-water boiler
// coke: porous grey-black lumps, each lit on its upper east in a 2 px cluster
function coke(img, x, yb, w, h, seed = 3) { for (let i = 0; i < w; i++) { const u = (i + 0.5) / w, th = Math.max(1, Math.round(h * Math.pow(Math.sin(u * Math.PI), 0.65) * (0.85 + 0.3 * H(i >> 2, seed, 1)))); for (let j = 0; j < th; j++) { const Y = yb - j, lump = H((i + (j % 2) * 2) >> 2, (Y + 1) >> 2, seed); let c = lump > 0.66 ? ST[2] : lump > 0.3 ? IR[1] : DP[1]; if (j === th - 1) c = u > 0.4 ? ST[3] : ST[2]; img.px(x + i, Y, c); } }
  for (let k = 0; k < w / 4; k++) { const cx = x + 2 + Math.floor(H(k, seed, 5) * (w - 4)), u = (cx - x) / w, top = yb - Math.round(h * Math.pow(Math.sin(u * Math.PI), 0.65)) + 2 + Math.floor(H(k, seed, 6) * Math.max(1, h * 0.6)); if (!img.a(cx, top) || !img.a(cx + 1, top + 1)) continue; img.px(cx, top, ST[4]); img.px(cx + 1, top, ST[3]); img.px(cx, top + 1, ST[3]); img.px(cx + 1, top + 1, DP[1]); } }
// a horizontal hot-water pipe with spigot-and-socket joints every jp px (the socket 2 px longer each side)
function hpipe(img, x0, x1, y, d = 5, o = {}) { pipeH(img, x0, y, x1 - x0, d, IR, 2); for (let x = x0 + (o.ph ?? 14); x < x1 - 3; x += o.jp ?? 26) { for (let j = -1; j <= d; j++) for (let i = 0; i < 3; i++) img.px(x + i, y + j, idx(IR, 2 + pipeTone2(j, d) + (i === 2 ? 1 : 0))); } }
function vpipe(img, x, y0, y1, d = 5, o = {}) { pipeV(img, x, y0, d, y1 - y0, IR, 2); for (let y = y0 + (o.ph ?? 12); y < y1 - 3; y += o.jp ?? 24) { for (let i = -1; i <= d; i++) for (let j = 0; j < 3; j++) img.px(x + i, y + j, idx(IR, 2 + cylTone((i + 1.5) / (d + 2)) + (j === 0 ? 1 : 0))); } }
const pipeTone2 = (j, d) => (j < 0 ? 1 : j === 0 ? 2 : j >= d - 1 ? -1 : 0);
// a pipe elbow: a quarter bend of radius r from a horizontal run into a vertical drop (corner at the outer top-right when dir = 'down-right')
function elbow(img, cx, cy, r, d, quad) { for (let y = Math.floor(cy - r - d); y <= cy + r + d; y++) for (let x = Math.floor(cx - r - d); x <= cx + r + d; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, dd = Math.hypot(dx, dy); if (dd < r || dd > r + d) continue;
  const inQ = quad === 'ur' ? dx >= 0 && dy <= 0 : quad === 'ul' ? dx <= 0 && dy <= 0 : quad === 'dr' ? dx >= 0 && dy >= 0 : dx <= 0 && dy >= 0; if (!inQ) continue; const v = (dd - r) / d, lit = dx * 0.6 - dy * 0.8 > 0; img.px(x, y, idx(IR, 2 + (v > 0.7 ? (lit ? 2 : -1) : v > 0.35 ? (lit ? 1 : 0) : (lit ? 0 : -1)))); } }

const boiler = () => mk(172, 130, (img) => { const F = 129, cx = 58;
  // ---- the coke heap at the left and the shovel leant on the boiler (painted first: the boiler stands over the handle's top)
  coke(img, 2, F, 34, 15, 7);
  // ---- the brick hearth the boiler stands on (two courses of firestone brick, a lit top arris)
  for (let j = 0; j < 8; j++) for (let i = 0; i < 62; i++) { const X = 27 + i, Y = F - 7 + j, course = j < 4 ? 0 : 1, bx = (i + course * 5) % 10, joint = j === 3 || j === 7 || bx === 0; let t = joint ? 1 : 2; if (!joint && (j === 0 || j === 4)) t = 3; if (!joint && bx === 9) t += 1; if (!joint && H((i + course * 5) / 10 | 0, course, 4) > 0.75) t -= 1; img.px(X, Y, joint ? FS[1] : idx(FS, t)); }
  hl(img, 27, F - 7, 62, FS[4]); for (let i = 27; i < 89; i += 4) if (H(i, 9, 2) > 0.5) { img.px(i, F - 7, FS[3]); img.px(i + 1, F - 7, FS[3]); }
  // ---- the smoke pipe: up from the dome's west shoulder to a roof thimble (it passes on through the roof)
  const sx = 40; vpipe(img, sx, 6, 62, 7, { ph: 14, jp: 20 }); rc(img, sx - 5, 3, 17, 3, IR[2]); hl(img, sx - 5, 3, 17, IR[4]); hl(img, sx - 5, 5, 17, IR[1]); for (const x of [sx - 4, sx + 9]) bolt(img, x, 3, IR, 3);
  // its damper: a spindle through the pipe with a flat lever out to the west
  rc(img, sx - 5, 38, 6, 2, IR[3]); img.px(sx - 5, 37, IR[4]); img.px(sx - 6, 38, IR[2]); img.px(sx + 7, 38, IR[3]); img.px(sx + 7, 39, IR[1]);
  // soot dribbles under the socket joints (the pipe leaks smoke)
  for (const y of [21, 41]) { for (let j = 3; j < 7; j++) on(img, sx + 1, y + j, IR[1]); on(img, sx + 2, y + 3, IR[1]); }
  // ---- the boiler: five sections stacked and flanged, a domed top with a feed lid
  const secs = [[F - 23, F - 8, 21], [F - 42, F - 24, 21], [F - 55, F - 43, 20], [F - 68, F - 56, 20]];
  for (const [y0, y1, hw] of secs) lathe(img, cx, [[y0, hw - 1], [y0 + 2, hw], [Math.round((y0 + y1) / 2), hw + 0.7], [y1 - 1, hw], [y1, hw - 1]], IR, 1, { tone: (x, y) => ((y - y0) === Math.round((y1 - y0) * 0.5) ? -1 : (y - y0) === Math.round((y1 - y0) * 0.5) + 1 ? 1 : 0) });
  lathe(img, cx, [[F - 82, 7], [F - 79, 13], [F - 75, 17], [F - 71, 20], [F - 69, 20]], IR, 1, { smooth: true });
  // the flanges between sections, bolted
  for (const y of [F - 24, F - 43, F - 56, F - 69]) { drum(img, cx - 23, y, 46, 2, IR, 2, { hi: 2 }); for (let x = cx - 20; x < cx + 20; x += 7) { img.px(x, y, IR[4]); img.px(x + 1, y, IR[5]); } }
  // the feed lid on the dome and its lifting loop
  drum(img, cx - 5, F - 85, 10, 3, IR, 3, { hi: 2 }); for (const [i, j] of [[-2, -1], [-2, -2], [-1, -3], [0, -3], [1, -3], [2, -2], [2, -1]]) img.px(cx + i, F - 85 + j, IR[j === -3 ? 4 : i > 0 ? 4 : 2]);
  // a cast bead round each water section (lit lower lip) and rust bled from a few flange bolts
  for (const [x, y, n] of [[cx + 9, F - 41, 6], [cx - 13, F - 54, 4], [cx + 16, F - 22, 5]]) rustRun(img, x, y, n);
  // ---- the fire door with a mica window (the fire burns behind it) and a draught slide; hinges west, latch east
  const dx0 = cx - 11, dy0 = F - 40; box(img, dx0, dy0, 22, 15, IR, 2, { hi: 2 }); for (let j = 1; j < 14; j++) { img.px(dx0 + 1, dy0 + j, IR[3]); img.px(dx0 + 20, dy0 + j, IR[1]); } hl(img, dx0 + 1, dy0 + 13, 20, IR[1]);
  for (const y of [dy0 + 2, dy0 + 10]) { rc(img, dx0 - 2, y, 3, 3, IR[2]); img.px(dx0 - 2, y, IR[3]); img.px(dx0, y, IR[4]); }
  rc(img, dx0 + 22, dy0 + 6, 3, 2, IR[3]); img.px(dx0 + 24, dy0 + 6, IR[4]); img.px(dx0 + 25, dy0 + 7, IR[2]);
  const wx = dx0 + 3, wy = dy0 + 1, ww = 16, wh = 8; for (let j = 0; j < wh; j++) for (let i = 0; i < ww; i++) { if (j === 0 && (i === 0 || i === ww - 1)) continue; img.px(wx + i, wy + j, j < 3 ? DP[1] : FS[2]); }
  hl(img, wx + 1, wy - 1, ww - 2, IR[4]); for (let j = 1; j < wh; j++) img.px(wx + ww, wy + j, IR[3]);
  const fl = [fire(img, wx + 1, wy + wh - 1, ww - 2, 5, { seed: 5, tongues: 3 })];
  const sly = dy0 + 10; for (let i = 0; i < 4; i++) { rc(img, dx0 + 5 + i * 4, sly, 2, 2, DP[0]); } (img._post ||= []).push(() => { for (let i = 0; i < 4; i++) { img.px(dx0 + 5 + i * 4, sly + 1, FL[0]); if (i % 2) img.px(dx0 + 6 + i * 4, sly + 1, FS[3]); } });
  hl(img, dx0 + 4, sly - 1, 16, IR[3]); hl(img, dx0 + 4, sly + 2, 16, IR[1]); rc(img, dx0 + 19, sly, 2, 2, IR[4]);
  // the ash door with a spinner damper
  const ax = cx - 9, ay = F - 20; box(img, ax, ay, 18, 10, IR, 2, { hi: 2 }); hl(img, ax + 1, ay + 9, 16, IR[1]); for (const y of [ay + 2, ay + 6]) { img.px(ax - 1, y, IR[3]); img.px(ax - 1, y + 1, IR[1]); }
  for (let y = ay + 2; y < ay + 9; y++) for (let x = ax + 5; x < ax + 13; x++) { const d = Math.hypot(x + 0.5 - (ax + 9), y + 0.5 - (ay + 5.5)); if (d > 3.6) continue; const a = Math.atan2(y + 0.5 - (ay + 5.5), x + 0.5 - (ax + 9)); img.px(x, y, d < 1.2 ? IR[4] : Math.floor((a + 3.2) / 0.78) % 2 ? DP[0] : IR[3]); }
  img.px(ax + 15, ay + 4, IR[4]); img.px(ax + 15, ay + 5, IR[2]);
  // ---- the FLOW pipe out of the top section, through a gate valve and past a gauge, then down into the floor trench
  const fy = F - 64, ry = F - 17, d = 5;
  hpipe(img, cx + 20, 153, fy, d, { ph: 30, jp: 28 }); elbow(img, 153, fy + 9, 4, d, 'ur'); vpipe(img, 157, fy + 9, F - 1, d, { ph: 16, jp: 28 });
  rc(img, 153, F - 1, 13, 2, IR[2]); hl(img, 153, F - 1, 13, IR[3]);
  // the gate valve: a squat body round the pipe, a gland, the spindle and its handwheel seen edge-on
  box(img, 86, fy - 3, 9, 11, IR, 2, { hi: 2 }); rc(img, 85, fy - 1, 11, 7, IR[2]); for (const y of [fy - 1, fy + 5]) { img.px(85, y, IR[3]); img.px(95, y, IR[4]); }
  rc(img, 88, fy - 7, 5, 4, IR[2]); hl(img, 88, fy - 7, 5, IR[4]); vl(img, 90, fy - 12, 5, IR[4]); vl(img, 91, fy - 12, 5, IR[2]);
  hl(img, 84, fy - 13, 13, IR[3]); hl(img, 84, fy - 12, 13, IR[1]); img.px(96, fy - 13, IR[4]); rc(img, 89, fy - 14, 3, 1, IR[4]);
  // the gauge: a pocket on the pipe, a stem, a brass-bezelled dial
  rc(img, 107, fy - 2, 4, 2, IR[3]); vl(img, 108, fy - 7, 5, IR[3]); vl(img, 109, fy - 7, 5, IR[2]); dial(img, 109, fy - 13, 5, { needle: -0.6 });
  // the open vent: up off the flow pipe to a swan neck, its mouth turned down
  const vx = 128; pipeV(img, vx, 18, 3, fy - 18, IR, 2); for (let y = 30; y < fy - 2; y += 22) { rc(img, vx - 1, y, 5, 2, IR[3]); img.px(vx + 3, y, IR[4]); }
  for (let a = 0; a <= Math.PI; a += 0.05) for (let q = 0; q < 3; q++) { const r = 3 + q, X = Math.round(vx + 4.5 - Math.cos(a) * r), Y = Math.round(18 - Math.sin(a) * r); img.px(X, Y, IR[q === 2 ? (a > 1.4 ? 4 : 3) : q === 0 ? 1 : 2]); }
  pipeV(img, vx + 6, 18, 3, 6, IR, 2); hl(img, vx + 5, 24, 5, IR[3]);
  rc(img, vx - 1, fy - 2, 5, 2, IR[3]);
  // ---- the RETURN pipe: up out of the trench and into the foot section; a drain cock under it by the boiler
  hpipe(img, cx + 20, 140, ry, d, { ph: 22, jp: 26 }); elbow(img, 140, ry + 9, 4, d, 'ur'); vpipe(img, 144, ry + 9, F - 1, d, { ph: 40 }); rc(img, 141, F - 1, 11, 2, IR[2]); hl(img, 141, F - 1, 11, IR[3]);
  rc(img, 83, ry + d, 3, 3, IR[2]); img.px(85, ry + d, IR[4]); img.px(84, ry + d + 3, IR[3]); hl(img, 80, ry + d + 1, 3, IR[3]);
  // ---- the pipe standard: an iron post from a foot plate, a cradle under the flow pipe, a saddle round the return; a clinker hook on it
  const px = 117; box(img, px, fy + d + 1, 3, F - fy - d - 2, IR, 2, { hi: 1 }); rc(img, px - 3, F - 1, 9, 2, IR[2]); hl(img, px - 3, F - 1, 9, IR[3]);
  for (let i = -3; i <= 5; i++) { img.px(px + i, fy + d, IR[i > 1 ? 4 : 3]); } img.px(px - 3, fy + d - 1, IR[3]); img.px(px + 5, fy + d - 1, IR[4]);
  for (let i = -2; i <= 4; i++) img.px(px + i, ry + d, IR[3]); img.px(px - 2, ry + d - 1, IR[3]); img.px(px + 4, ry + d - 1, IR[4]);
  // ---- the coke shovel leant on the ash section: blade in the heap, handle up to a D-grip
  strut(img, 14, F - 5, 35, F - 37, 2, WD, 2); for (let j = 0; j < 7; j++) for (let i = 0; i < 9; i++) { const X = 9 + i - Math.floor(j * 0.3), Y = F - 9 + j; if (i === 0 && j > 4) continue; img.px(X, Y, IR[2 + (i > 6 ? 1 : 0) + (j === 0 ? 1 : 0) - (j === 6 ? 1 : 0)]); }
  rc(img, 34, F - 41, 4, 2, WD[3]); img.px(33, F - 40, WD[2]); img.px(37, F - 39, WD[2]); img.px(37, F - 40, WD[3]);
  return fl; });

// ================================================================ 2 the Wardian case on its stand
const wardian = () => mk(80, 98, (img) => { const F = 97, X0 = 12, X1 = 68, bodyTop = F - 72, bodyBot = F - 42, roofTop = F - 85;
  // ---- the inside, painted first into a scratch picture: a back of dark glass, peat, and filmy ferns of three heights
  const ins = new Img(img.w, img.h); for (let y = roofTop; y <= bodyBot; y++) for (let x = X0; x < X1; x++) ins.px(x, y, y > bodyBot - 4 ? DT[1] : y < bodyTop + 8 ? GZ[1] : GZ[2]);
  fern(ins, 24, bodyBot - 4, [[-9, -12], [-4, -19], [3, -21], [9, -14], [12, -6]], { b: 4, pin: 3, seed: 3 });
  fern(ins, 44, bodyBot - 4, [[-8, -20], [-1, -27], [6, -24], [11, -15], [-12, -8]], { b: 4, pin: 4, seed: 5 });
  fern(ins, 60, bodyBot - 4, [[-6, -10], [-1, -14], [4, -11]], { b: 3, pin: 2, seed: 7 });
  for (let x = X0 + 2; x < X1 - 2; x += 5) { ins.px(x, bodyBot - 5, GR[2]); ins.px(x + 1, bodyBot - 5, GR[3]); ins.px(x + 1, bodyBot - 6, GR[2]); }
  const behind = (x, y) => (ins.a(x, y) ? step(ins.get(x, y), -1) : 0);
  // ---- the glazed sides: three panes between four bars, a sill bar at the foot, an eave plate at the head
  const bars = [X0, X0 + 18, X0 + 37, X1 - 3];
  for (let k = 0; k < 3; k++) { const x = bars[k] + 3, w = bars[k + 1] - x; pane(img, x, bodyTop + 3, w, bodyBot - bodyTop - 3, { behind, algae: 0.2, fog: 0.3, seed: 11 + k * 7, crack: k === 2 ? [x + 9, bodyTop + 12] : null }); }
  for (const x of bars) sashV(img, x, bodyTop, bodyBot - bodyTop, 3, { dens: 0.12 });
  sashH(img, X0, bodyTop, X1 - X0, 3);
  // ---- the hipped roof: panes in the trapezoid between the eave and the ridge, hip bars at its ends, a ridge bar and cresting
  const rh = bodyTop - roofTop; for (let j = 0; j < rh; j++) { const y = roofTop + j, inset = Math.round((rh - j) * 1.15), xa = X0 + inset, xb = X1 - inset; for (let x = xa; x < xb; x++) { const r = behind(x, Math.min(bodyBot, y + 30)); let c = j < 2 ? GZ[1] : GZ[2]; if (H(x >> 1, y >> 1, 41) > 0.7) c = MS[0]; if (r && j > 6 && H(x, y, 2) > 0.6) c = r; img.px(x, y, c); } }
  for (let j = 0; j < rh; j++) { const y = roofTop + j, inset = Math.round((rh - j) * 1.15); for (const x of [X0 + inset, X0 + inset + 1, X1 - inset - 2, X1 - inset - 1]) img.px(x, y, x > 40 ? PW[3] : PW[2]); }
  for (const x of [X0 + 19, X0 + 37]) for (let y = roofTop + 2; y < bodyTop; y++) { img.px(x, y, PW[2]); img.px(x + 1, y, PW[3]); }
  for (let j = 2; j < rh - 1; j++) { const y = roofTop + j, inset = Math.round((rh - j) * 1.15); if (H(j, 7, 3) > 0.35) img.px(X1 - inset - 4, y, j < 6 ? MO[0] : GZ[5]); }
  sashH(img, X0 + Math.round(rh * 1.15) - 1, roofTop - 1, X1 - X0 - 2 * Math.round(rh * 1.15) + 2, 3, { putty: false });
  // the cresting: a row of pierced cast leaves along the ridge, a finial at each end (a turned spike over a ball)
  const cx0 = X0 + Math.round(rh * 1.15), cx1 = X1 - Math.round(rh * 1.15); for (let x = cx0 + 2; x < cx1 - 2; x += 4) { img.px(x, roofTop - 2, PW[2]); img.px(x + 1, roofTop - 2, PW[3]); img.px(x, roofTop - 3, PW[3]); img.px(x + 1, roofTop - 4, PW[4]); img.px(x + 2, roofTop - 2, PW[1]); }
  for (const x of [cx0 - 1, cx1 - 1]) { lathe(img, x + 1, [[roofTop - 10, 0.6], [roofTop - 8, 1.2], [roofTop - 6, 2.2], [roofTop - 4, 1.4], [roofTop - 2, 2]], PW, 2); }
  // ---- the tray the case sits in: a moulded mahogany plinth with a zinc lining's lip
  box(img, X0 - 2, bodyBot, X1 - X0 + 4, 6, MH, 2, { hi: 2 }); hl(img, X0 - 1, bodyBot + 3, X1 - X0 + 2, MH[1]); hl(img, X0, bodyBot, X1 - X0, LD[3]);
  // ---- the stand: an apron rail at 34 with round piercings, two cabriole legs (the back pair hidden behind), a stretcher, ball feet
  const top = F - 35; painted(img, X0 - 4, top, X1 - X0 + 8, 4, { b: 2, hi: 2 }); for (let x = X0 + 2; x < X1 - 2; x += 7) { img.px(x, top + 2, DP[1]); img.px(x + 1, top + 2, DP[1]); img.px(x, top + 1, PW[1]); }
  for (const [lx, sd] of [[X0, -1], [X1 - 4, 1]]) { const pts = spline([[lx + 2, top + 4], [lx + 2 - sd * 1, top + 14], [lx + 2 + sd * 0.5, top + 25], [lx + 2 + sd * 3, F - 2]], 10); along(pts, (x, y, t) => { for (let q = -1; q <= 1; q++) img.px(Math.round(x) + q, Math.round(y), idx(PW, 2 + (q === 1 ? 1 : q === -1 ? -1 : 0) - (t > 0.85 ? 1 : 0))); }, 0.3);
    flake(img, lx - 3, top + 4, 10, F - top - 4, { seed: lx, dens: 0.18, cw: 3, ch: 3 }); const fx = lx + 2 + sd * 3; rc(img, fx - 2, F - 2, 5, 3, PW[2]); hl(img, fx - 2, F - 2, 5, PW[4]); hl(img, fx - 1, F, 3, PW[1]); }
  for (const [lx, sd] of [[X0 + 3, 1], [X1 - 5, -1]]) for (let a = 0; a < Math.PI * 1.5; a += 0.1) { const r = 2 + a * 1.3, X = Math.round(lx + sd * (5 - Math.cos(a) * r * 0.9)), Y = Math.round(top + 5 + Math.sin(a) * r * 0.8); if (Y >= top + 4) img.px(X, Y, a < 1.6 ? PW[3] : PW[2]); }
  painted(img, X0 + 3, F - 12, X1 - X0 - 6, 2, { b: 2, hi: 2, flake: false }); for (let a = 0; a < Math.PI * 2; a += 0.12) { const X = Math.round(40 + Math.cos(a) * 4), Y = Math.round(F - 11 + Math.sin(a) * 3); if (Y > F - 11 || Math.abs(X - 40) > 2) img.px(X, Y, a > 3.6 && a < 5.8 ? PW[4] : PW[2]); }
  // ---- a briar cane up the near (east) leg, round the apron and onto the tray, thorns hooked down
  cane(img, [[X1 + 8, F], [X1 + 4, F - 12], [X1 + 1, F - 24], [X1 + 3, top - 2], [X1 - 6, bodyBot - 3], [X1 - 16, bodyBot - 5]], 2, { seed: 9, leaves: 7, tp: 5 });
  cane(img, [[X1 + 4, F - 14], [X1 + 9, F - 26], [X1 + 10, F - 38]], 1, { seed: 4, leaves: 6, tp: 4 }); hip(img, X1 + 9, F - 42);
  return []; });

// ================================================================ 3 the briar arch-trellis round a gate frame, with the gate bell
// a lattice band between two curves inner(t) and outer(t) for t in [0, 1]: two flat bars and a diamond lattice of 1 px bars between
const archGate = () => mk(120, 130, (img) => { const F = 129, cx = 60, half = 23, sp = 78, pw = 11, ri = half, ro = half + pw, cy = F - sp;
  const xLi = cx - half - pw, xRi = cx + half;          // piers: [xLi, xLi + pw) and [xRi, xRi + pw)
  // ---- briar BEHIND the ironwork (the far half of each spiral, the back canes), painted first so the iron covers it
  const spiral = (x0, side) => { const P = [], B = []; for (let y = F - 2; y > cy - 6; y -= 1) { const ph = (F - y) / 26 * Math.PI * 2 + (side > 0 ? 1.3 : 0), x = x0 + pw / 2 + Math.sin(ph) * (pw / 2 + 1.5); (Math.cos(ph) > 0 ? P : B).push([x, y, Math.cos(ph) > 0]); } return [P, B]; };
  const runs = (arr) => { const out = []; let cur = []; for (let i = 0; i < arr.length; i++) { if (cur.length && Math.abs(arr[i][1] - cur[cur.length - 1][1]) > 1.5) { out.push(cur); cur = []; } cur.push([arr[i][0], arr[i][1]]); } if (cur.length) out.push(cur); return out.filter((r) => r.length > 2); };
  const [PL, BL0] = spiral(xLi, -1), [PR, BR0] = spiral(xRi, 1);
  for (const r of [...runs(BL0), ...runs(BR0)]) cane(img, r, 2, { raw: true, seed: r.length, thorns: false, b: 1, taper: 0 });
  cane(img, [[xLi - 4, F], [xLi - 10, F - 30], [xLi - 6, F - 70], [cx - 20, cy - ro - 4], [cx + 6, cy - ro - 8]], 2, { seed: 31, leaves: 6, b: 1 });
  // ---- brick footings
  for (const x0 of [xLi - 3, xRi - 3]) { for (let j = 0; j < 9; j++) for (let i = 0; i < pw + 6; i++) { const X = x0 + i, Y = F - 8 + j, bx = (i + (j < 4 ? 0 : 4)) % 8, jt = j === 4 || bx === 0; img.px(X, Y, jt ? FS[1] : idx(FS, j === 0 || j === 5 ? 3 : bx === 7 ? 3 : 2)); } hl(img, x0, F - 8, pw + 6, FS[4]); }
  // ---- the ironwork: flat bars 2 px (lit on their east / upper side), painted white and flaking
  const flat = (pts) => along(pts, (x, y, t, s, nx, ny) => { img.px(Math.round(x), Math.round(y), PW[2]); img.px(Math.round(x + nx), Math.round(y + ny), nx > 0.3 || ny < -0.3 ? PW[3] : PW[1]); }, 0.3);
  const thin = (pts, c) => along(pts, (x, y) => img.px(Math.round(x), Math.round(y), c), 0.3);
  for (const x0 of [xLi, xRi]) { flat([[x0, F - 8], [x0, cy]]); flat([[x0 + pw - 2, F - 8], [x0 + pw - 2, cy]]);
    // diamond lattice in the pier: 1 px bars crossing every 10 px
    for (let y = F - 8; y > cy; y -= 10) { thin([[x0 + 1, y], [x0 + pw - 2, y - 10]], PW[2]); thin([[x0 + pw - 2, y], [x0 + 1, y - 10]], PW[1]); }
    for (let y = F - 18; y > cy; y -= 20) { rc(img, x0, y, pw, 2, PW[2]); hl(img, x0, y, pw, PW[4]); } }
  // the arch: two concentric flat bars, radial ties every 15 degrees with a small ring between them
  const arc = (r) => { const P = []; for (let a = Math.PI; a >= 0; a -= 0.02) P.push([cx + Math.cos(a) * r, cy - Math.sin(a) * r]); return P; };
  flat(arc(ri + 0.5)); flat(arc(ro - 1.5));
  for (let k = 1; k < 12; k++) { const a = Math.PI - k * Math.PI / 12; thin([[cx + Math.cos(a) * (ri + 1.5), cy - Math.sin(a) * (ri + 1.5)], [cx + Math.cos(a) * (ro - 2.5), cy - Math.sin(a) * (ro - 2.5)]], Math.cos(a) > 0 ? PW[3] : PW[2]);
    if (k % 2 === 0) { const mx = cx + Math.cos(a) * (ri + pw / 2), my = cy - Math.sin(a) * (ri + pw / 2); for (let b = 0; b < 6.3; b += 0.4) img.px(Math.round(mx + Math.cos(b) * 2), Math.round(my + Math.sin(b) * 2), b > 4.2 || b < 0.6 ? PW[3] : PW[1]); } }
  flake(img, 0, 0, img.w, F - 8, { seed: 5, dens: 0.14, cw: 3, ch: 3 });
  // the ball finial on the crown and the gate's pintles and latch keeper (the gate itself is gone)
  lathe(img, cx, [[cy - ro - 9, 1], [cy - ro - 7, 2.6], [cy - ro - 5, 3], [cy - ro - 3, 2], [cy - ro - 2, 1.2], [cy - ro, 2.4]], PW, 2);
  for (const y of [F - 22, F - 62]) { rc(img, xLi + pw, y, 3, 2, IR[3]); img.px(xLi + pw + 2, y - 1, IR[4]); img.px(xLi + pw + 2, y - 2, IR[3]); img.px(xLi + pw, y + 1, IR[1]); rustRun(img, xLi + pw, y + 2, 5, { w2: false }); }
  rc(img, xRi - 3, F - 42, 3, 4, IR[2]); img.px(xRi - 3, F - 42, IR[4]); img.px(xRi - 3, F - 39, IR[3]); img.px(xRi - 2, F - 41, DP[0]); img.px(xRi - 2, F - 40, DP[0]); rustRun(img, xRi - 2, F - 38, 6, { w2: false });
  // ---- the gate bell under the crown: a scroll bracket from the inner bar, the bell's lowest edge 89 over the floor
  const by = cy - ri; vl(img, cx, by + 1, 2, IR[3]); img.px(cx + 1, by + 1, IR[4]); img.px(cx - 1, by + 2, IR[2]); bellSmall(img, cx, by + 5, 9, { w: 9, clapper: false }); img.px(cx, by + 14, IR[2]); img.px(cx + 1, by + 14, IR[3]);
  // a sally of cord for ringing it, looped up to the east pier so it hangs clear of his head
  for (let s = 0; s <= 1; s += 0.04) { const X = Math.round(cx + 2 + (xRi - cx - 3) * s), Y = Math.round(by + 10 + Math.sin(s * Math.PI) * 4 + s * 4); img.px(X, Y, s < 0.5 ? RB[2] : RB[1]); }
  // ---- briar IN FRONT: the near halves of the spirals, the canes over the arch, canes trailing from it (never below 86 over the floor)
  for (const r of [...runs(PL), ...runs(PR)]) cane(img, r, 2, { raw: true, seed: r.length * 3, tp: 6, leaves: 9, taper: 0.2 });
  cane(img, [[xRi + pw + 5, F], [xRi + pw + 2, F - 40], [xRi + pw + 4, F - 72], [cx + ro - 2, cy - 22], [cx + 6, cy - ro - 3], [cx - 18, cy - ro + 2], [xLi - 6, cy - 6]], 3, { seed: 17, leaves: 6, tp: 6, taper: 0.4 });
  cane(img, [[xLi - 2, F - 1], [xLi - 7, F - 50], [xLi - 2, cy - 10], [cx - 22, cy - ro + 4], [cx - 4, cy - ro - 1]], 2, { seed: 23, leaves: 7, tp: 5 });
  cane(img, [[cx + 12, cy - ro - 2], [cx + 22, cy - ro - 10], [cx + 36, cy - ro - 6], [cx + 46, cy - ro + 4]], 2, { seed: 27, leaves: 5, tp: 5 });
  cane(img, [[cx - 10, cy - ro + 1], [cx - 14, cy - ri - 2], [cx - 16, F - 90]], 1, { seed: 29, leaves: 5, tp: 4 });
  cane(img, [[cx + 15, cy - ro + 1], [cx + 17, cy - ri - 1], [cx + 19, F - 92]], 1, { seed: 33, leaves: 5, tp: 4 });
  cane(img, [[xLi - 3, F - 2], [xLi - 14, F - 10], [xLi - 19, F - 24]], 2, { seed: 37, leaves: 6, tp: 5 });
  cane(img, [[xRi + pw + 4, F - 1], [xRi + pw + 13, F - 12], [xRi + pw + 16, F - 30]], 2, { seed: 41, leaves: 6, tp: 5 });
  for (const [x, y] of [[cx + 44, cy - ro + 5], [cx - 18, F - 92], [xLi - 19, F - 28], [cx + 19, F - 95]]) hip(img, x, y);
  return []; });

// ================================================================ 4 the potting bench
// a seed tray: a shallow deal flat (w x 4) with seedlings in rows when sown
function tray(img, x, yb, w, o = {}) { plank(img, x, yb - 4, w, 4, { b: 2, seed: x }); vl(img, x, yb - 4, 4, DL[1]); hl(img, x + 1, yb - 4, w - 2, DT[1]); if (o.sown) for (let i = 2; i < w - 2; i += 3) { img.px(x + i, yb - 5, GR[3]); img.px(x + i + 1, yb - 6, GR[4]); img.px(x + i, yb - 6, GR[2]); } }
const bench = () => mk(152, 90, (img) => { const F = 89, X0 = 8, X1 = 140, top = F - 36;
  // ---- the frame: two legs seen (4 x 36), a rail under the top, a low slatted shelf at 9, the splashboard and the high shelf
  plank(img, X0 + 2, F - 70, 3, 34, { vert: true, b: 1, seed: 3 }); plank(img, X1 - 7, F - 70, 3, 34, { vert: true, b: 1, seed: 4 });
  for (let j = 0; j < 4; j++) plank(img, X0 + 2, top - 22 + j * 6, X1 - X0 - 6, 6, { b: 1, seed: 20 + j, hi: 1, end: false });
  for (let j = 0; j < 4; j++) hl(img, X0 + 2, top - 22 + j * 6, X1 - X0 - 6, DL[0]);
  for (const x of [X0 + 2, X1 - 7]) { plank(img, x, top + 3, 5, F - top - 3, { vert: true, b: 2, seed: x, knot: true }); hl(img, x, F, 5, DL[1]); }
  plank(img, X0 + 6, top + 4, X1 - X0 - 14, 3, { b: 1, seed: 7 });
  for (let k = 0; k < 4; k++) plank(img, X0 + 6 + k * 32, F - 10, 30, 3, { b: 2, seed: 30 + k });
  plank(img, X0, top, X1 - X0, 4, { b: 2, seed: 9, knot: true }); hl(img, X0, top + 3, X1 - X0, DL[0]);
  // the high shelf on two shaped brackets (a quarter-round cut-out), 30 over the top
  const sy = top - 30; plank(img, X0 + 2, sy, X1 - X0 - 6, 3, { b: 2, seed: 11 });
  for (const x of [X0 + 6, X1 - 16]) { for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) { if (Math.hypot(i - 9, j - 9) < 7.5 && j > 1) continue; img.px(x + i, sy + 3 + j, idx(DL, 2 + (i === 8 ? 1 : 0) - (j > 6 ? 1 : 0))); } }
  // ---- on the top: a heap of compost and its scoop, seed trays, a dibber block, nested pots, the riddle leant on the board
  compost(img, X0 + 4, top - 1, 30, 9, { seed: 4 }); drum(img, X0 + 22, top - 13, 6, 8, LD, 3, { hi: 2 }); for (let j = 0; j < 3; j++) img.px(X0 + 27 + j, top - 9 + j, LD[2]); rc(img, X0 + 23, top - 14, 4, 1, LD[1]);
  // the riddle: a deal hoop seen face on (leant upright on the splashboard), a wire mesh of 1 px lines at a 3 px pitch
  const rx = 58, ryy = top - 12, R0 = 11; for (let y = ryy - R0 - 1; y <= ryy + R0 + 1; y++) for (let x = rx - R0 - 1; x <= rx + R0 + 1; x++) { const d = Math.hypot(x + 0.5 - rx, y + 0.5 - ryy); if (d > R0 + 0.5) continue; const lit = (x - rx) * 0.6 - (y - ryy) * 0.8;
    if (d > R0 - 2) img.px(x, y, idx(DL, 2 + (lit > 4 ? 2 : lit > -3 ? 1 : 0) - (d > R0 - 0.4 ? 1 : 0))); else if ((x - rx + 30) % 3 === 0 || (y - ryy + 30) % 3 === 0) img.px(x, y, (x - rx + 30) % 3 === 0 && (y - ryy + 30) % 3 === 0 ? IR[4] : IR[2]); }
  tray(img, 72, top, 22); tray(img, 73, top - 4, 21, { sown: true });
  // dibbers in a holed block
  box(img, 99, top - 5, 12, 5, DL, 2, { hi: 2 }); for (const [x, h] of [[101, 9], [104, 11], [107, 8]]) { for (let j = 0; j < h; j++) { img.px(x, top - 5 - j, j < 3 ? DL[1] : DL[2]); img.px(x + 1, top - 5 - j, j < 3 ? DL[2] : DL[3]); } img.px(x, top - 5 - h, DL[4]); for (let i = 0; i < 3; i++) img.px(x - 1 + i, top - 4, DP[1]); }
  // nested pots: three pots stacked one in another (only their rims show above the bottom one)
  pot(img, 122, top, 14, 11, { seed: 3, soil: false }); for (const [y, w] of [[top - 13, 14], [top - 15, 14]]) { for (let i = 0; i < w; i++) { img.px(115 + i, y, idx(TC, 3 + cylTone((i + 0.5) / w) + 1)); img.px(115 + i, y + 1, idx(TC, 3 + cylTone((i + 0.5) / w) - 1)); } }
  // ---- on the high shelf: a row of pots (one on its side), a jar of blank labels
  for (const [x, w, h] of [[22, 10, 9], [34, 8, 7], [86, 9, 8], [97, 12, 10]]) pot(img, x, sy, w, h, { seed: x, soil: false });
  for (let j = 0; j < 7; j++) for (let i = 0; i < 10; i++) { const X = 46 + i, Y = sy - 7 + j, u = Math.hypot(i - 4.5, (j - 3) * 1.4) / 4.8; if (u > 1) continue; img.px(X, Y, idx(TC, 3 + (u > 0.75 ? (i > 5 ? 0 : -1) : i > 5 ? 1 : 0))); } for (let j = 2; j < 5; j++) for (let i = 1; i < 4; i++) img.px(46 + i, sy - 7 + j, i === 1 ? TC[0] : TC[1]);
  drum(img, 64, sy - 8, 7, 8, GZ, 2, { hi: 2 }); for (const [x, h] of [[65, 6], [67, 8], [69, 5]]) for (let j = 0; j < h; j++) img.px(x, sy - 8 - j + 2, j === h - 1 ? RB[3] : RB[2]);
  // ---- under: a slatted shelf of pans, a sloped-front compost bin with its lid propped
  for (const [x, w, h] of [[16, 20, 5], [17, 18, 4], [44, 18, 5]]) pot(img, x + w / 2, F - 10 - (x === 17 ? 5 : 0), w, h, { kind: 'pan', seed: x, soil: false });
  const bx = 76, bw = 54; for (let k = 0; k < 4; k++) plank(img, bx, F - 26 + k * 6, bw, 6, { b: 2, seed: 50 + k, end: true }); for (let k = 0; k < 4; k++) hl(img, bx, F - 26 + k * 6, bw, DL[0]);
  for (const x of [bx, bx + bw - 3]) plank(img, x, F - 27, 3, 18, { vert: true, b: 3, seed: x });
  compost(img, bx + 3, F - 26, bw - 6, 5, { seed: 8 }); strut(img, bx + 1, F - 28, bx + 14, F - 47, 3, DL, 3); strut(img, bx + 20, F - 27, bx + 14, F - 44, 1, DL, 2);
  // ---- a briar cane over the back of the board from behind, nosing along the high shelf
  cane(img, [[X1 + 10, top + 6], [X1 + 6, top - 18], [X1 - 4, sy - 6], [X1 - 30, sy - 9], [X1 - 44, sy - 4]], 2, { seed: 13, leaves: 6, tp: 5 }); hip(img, X1 - 45, sy - 3);
  return []; });

export const ITEMS = [
  lg('lg_hotwater_boiler', 'The stove-house boiler: an upright cast-iron sectional boiler of five bolted, flanged sections under a domed top with a feed lid, on a brick hearth; a fire door with a mica window (the fire behind it) and a draught slide, a spinner damper on the ash door; the smoke pipe up through a roof thimble, the flow pipe out of the top through a gate valve past a dial gauge, an open vent with a swan neck, the return pipe into the foot, both pipes down into the floor trench on a pipe standard; a drain cock, a coke heap and a shovel (flames)', 'floor', boiler),
  lg('lg_wardian_case', 'A Wardian case on its cast-iron stand (top rail 34): a mahogany tray, glazed sides of three fogged panes (algae at their feet, one cracked) under a hipped glass roof with ridge cresting and two finials; filmy ferns inside seen through the glass; a briar cane up the near leg', 'floor', wardian),
  lg('lg_briar_arch_gate', 'A briar-wrapped iron arch-trellis round a 46 x 78 gate frame: lattice piers on brick footings, a lattice arch with a ball finial, gate pintles and a latch keeper (no leaf), the gardener\'s bronze gate bell hung under the crown (lowest edge 89) with its cord looped up to the pier; briar spirals up both piers and smothers the arch', 'floor', archGate),
  lg('lg_potting_bench', 'A deal potting bench (top 36) with a splashboard and a high shelf on shaped brackets: a riddle leant upright on the board, seed trays (one sown), dibbers in a holed block, compost and a tin scoop, nested pots; pots and a jar of blank labels on the shelf; pans on the slatted low shelf and a sloped compost bin with its lid propped; a briar cane over the board', 'floor', bench),
];
