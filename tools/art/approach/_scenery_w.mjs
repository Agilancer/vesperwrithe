// The Castle Approach scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y), FRONT-layer pieces (_scenery_z). Kit: _scenery_kit2.mjs.
// ROSTER (key, title, size w x h px, [foot = lowest edge over the floor, as anchored], what and why)
// wall (sw_, mounted on the back wall; no side over 72)
//  sw_horn_shield    Flame-horn shield on a spike  30x44 [46] a blood-red heater shield with Velscour's black flame horns, hung by its guige from a
//                                                             spike: iron rim, paint chipped to the wood, a corner hacked away, a bolt still in it
//  sw_banner_rod     Velscour's gonfanon           40x72 [52] a blood-red banner on rings along an iron rod in two forged hooks, the horns large on it,
//                                                             its foot cut into three flame tongues edged black, swept left by the wind
//  sw_guard_lantern  Guard lantern on a horned bracket 34x50 [70] a hexagonal horn-paned lantern, pyramid hood, hung from a twisted-iron arm whose wall
//                                                             plate rises into two forged horns; flame at ~80 (flames)
//  sw_hoist_ring     Hoist ring and flaked guy     52x44 [0]  a polygonal ring-stone leaded into the rock, a heavy ring, the hoist guy's eye-splice on
//                                                             a thimble, the rope cast off and flaked down on the road under it
//  sw_gate_notice    Notice board of the Gate      48x58 [40] a black board under a frosted pent hood: the red horns, a sealed edict (the castle's bell
//                                                             in the wax), a torn bill, the toll tariff painted in pale signs
//  sw_signal_horn    Signal horn on a hook         46x36 [54] a great banded ox horn with bronze mounts and a red cord tassel, slung by its baldric
//                                                             from a forged wall hook: the guard post's alarm
//  sw_drag_shoe      Drag shoe on a staple         56x46 [34] a carter's iron skid shoe on two wall pegs, its chain looped under it from a staple and
//                                                             hooked back: chained under a wheel for the descent of the switchback
//  sw_road_marker    Carved road marker            32x42 [30] an arch-headed stone tablet set in the rock: the horns, VII turns to the Gate and an
//                                                             upward chevron cut in, red paint flaking from the letters, a crack, lichen
//  sw_thorn_curtain  Thorn root curtain            66x66 [22] a black thorn bent by the wind out of a crack, its roots spilling down the rock face in
//                                                             a wiry curtain with hair-root tips
//  sw_crossbow_pegs  Crossbow on wall pegs         68x40 [44] a steel-prodded crossbow laid flat on two oak pegs (seen from above, as it hangs),
//                                                             the goat's-foot spanning lever on a third, a bolt bag on its strap
//  sw_toll_box       Toll box in the wall          32x44 [30] an iron-bound oak box let into a dressed stone surround, a coin slot under a rain hood,
//                                                             a hasp and padlock, the horns stamped on its plate, the lip worn bright
// ceiling (sc_, hung from the top row; the engine keeps 96 px clear under them)
//  sc_storm_lantern  Storm lantern on a chain      20x66      a round lantern with a bell-shaped rain hood, horn panes in a wire cage, on a chain from
//                                                             a leaded rock eye (flames)
//  sc_ramhorn_hook   Ram's-horn hook               26x70      a heavy chain from a rock eye to a swivel and a forged double ram's-horn hook
//  sc_gate_standard  The Gate's standard           58x84      a black standard with a blood-red border and the horns, hung by tabs on an ash pole slung
//                                                             on a chain bridle, its swallowtail ragged
//  sc_thorn_roots    Thorn roots through the rock  56x64      dead thorn roots hanging from a crack in the overhang, earth clods, a stone caught in a
//                                                             loop, a scrap of red cloth snagged by the wind
//  sc_hoist_weight   Hoist block and counterweight 32x96      an iron-cheeked block on a rock eye, the hook drawn up under it, the long fall to a
//                                                             strapped basalt-drum counterweight
//  sc_fire_cresset   Hung fire cresset             30x62      an iron fire basket on three chains from a ring, split pine and coals burning in it, a
//                                                             pointed foot (flames)
// front (sx_, at 'floor', layer 'front', drawn over him: at most 40 tall)
//  sx_thorn_tuft     Wind-bent thorn tuft          46x28      a low black thorn bush combed flat to the left by the wind, a few leaves, a rime of frost
//  sx_grit_pebbles   Grit and basalt chips         46x10      angular prism shards and grit swept into the lee of the road
//  sx_fallen_bolts   Fallen crossbow bolts         36x14      one bolt snapped on the road, one driven slanting into the grit
//  sx_kerb_corner    Kerb corner                   36x18      a chamfered road kerb's end block, wheel-scored, frost in its joint, a tuft at its foot
//  sx_frost_drift    Frost drift                   52x10      a low wind-carved drift of rime and old snow with grit lines blown across it
import { mk, item, lift, over, Shape, render, block, bar, bolt, spikeHead, rustRun, rustSpot, ring, link, chain, chainS, path, rope, twine, fray, whip, pole, strand,
  rime, shade, lichen, horns, hornsSize, cloth, thorn, leaf, basalt, H, idx, cl, lerp, cylTone, OL, ST, DP, LS, LH, CP, BL, I, BK, LF, WD, CL, MO, FL, MB, IC, WX, CR, BZ, EA, GR, HL,
  BN, RG, RB, RU, DT, CY } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_horn_shield
// a heater shield (26 px: 70 cm), boards running down it, faced and painted blood red with the black horns, bound in iron; hung by its guige
// (a leather strap from the back near both top corners) over a spike in the rock. A sword hacked its upper left corner away; a bolt sticks in it.
const hornShield = () => mk(30, 44, (img) => {
  const x0 = 4, x1 = 26, y0 = 15, y1 = 41, cx = 15, W = x1 - x0 + 1;
  const hw = (y) => { const v = (y - y0) / (y1 - y0); return v < 0.36 ? W / 2 : (W / 2) * Math.pow(Math.max(0, Math.cos(((v - 0.36) / 0.64) * Math.PI / 2)), 0.72); };
  const hacked = (x, y) => (x - x0) + (y - y0) * 1.25 < 5;                                                  // the corner hacked away
  const inS = (x, y) => y >= y0 && y <= y1 && Math.abs(x + 0.5 - (cx + 0.5)) <= hw(y) && !hacked(x, y);
  // the guige: from both upper corners, behind the shield, up to the spike
  strand(img, [[6, y0 + 1], [9, 10], [13, 4.5]], 2, 2, WD, 1); strand(img, [[24, y0 + 1], [21, 10], [16, 4.5]], 2, 2, WD, 2);
  spikeHead(img, 13, 2, I, 2); img.px(16, 4, I[3]);
  // the face: curved across (dark west, lit east), the iron binding round it, paint worn through to the boards in clusters
  const dev = new Set(); horns(cx, y0 + 4, 'm', (x, y) => dev.add(y * 64 + x));
  for (let y = y0; y <= y1; y++) for (let x = x0 - 1; x <= x1 + 1; x++) { if (!inS(x, y)) continue; const edge = !inS(x - 1, y) || !inS(x + 1, y) || !inS(x, y - 1) || !inS(x, y + 1);
    const u = (x - x0 + 0.5) / W, cur = u < 0.16 ? -1 : u > 0.82 ? 1 : 0;
    if (edge) { const lit = !inS(x, y - 1) || !inS(x + 1, y), cut = hacked(x - 1, y) || hacked(x, y - 1); img.px(x, y, cut ? WD[4] : I[lit ? (u > 0.5 ? 4 : 3) : 1]); continue; }
    const worn = H(x >> 1, y >> 1, 41) > 0.84 && (u < 0.22 || y > y1 - 9 || y < y0 + 3), grainDark = (x - x0) % 6 === 5;
    if (worn) { img.px(x, y, WD[cl(2 + cur + (grainDark ? -1 : 0), 1, 4)]); continue; }
    if (dev.has(y * 64 + x)) { img.px(x, y, BK[cl(1 + cur, 0, 2)]); continue; }
    img.px(x, y, CP[cl(2 + cur + (grainDark && y > y0 + 1 ? -1 : 0), 1, 3)]); }
  // the hacked corner: raw splintered boards along the cut
  for (let k = 0; k < 4; k++) { img.px(x0 + 4 - k, y0 + k + 1, WD[3]); img.px(x0 + 5 - k, y0 + k + 1, WD[2]); }
  img.px(x0 + 1, y0 + 4, WD[4]); img.px(x0 + 4, y0, WD[4]);
  // a split down the boards from the top edge
  for (let y = y0 + 1; y < y0 + 10; y++) { img.px(19 + (y > y0 + 6 ? 1 : 0), y, CP[0]); img.px(20 + (y > y0 + 6 ? 1 : 0), y, CP[3]); }
  // rivets along the binding
  for (const [x, y] of [[9, y0 + 1], [15, y0 + 1], [22, y0 + 1], [x1 - 1, y0 + 7], [x0 + 1, y0 + 9], [x1 - 2, y0 + 15], [x0 + 3, y0 + 17], [cx, y1 - 2]]) img.px(x, y, I[4]);
  // a crossbow bolt driven into the lower right, its shaft standing out toward us and up, two vanes
  const bx = 20, by = 31; img.px(bx, by, BK[0]); img.px(bx - 1, by + 1, CP[0]);
  strand(img, [[bx + 0.5, by - 0.5], [bx + 4, by - 3.5], [bx + 7.5, by - 6.5]], 2, 1, WD, 3);
  for (let k = 0; k < 3; k++) { img.px(bx + 6 + k, by - 7 - k + 1, BN[2]); img.px(bx + 7 + k, by - 6 - k + 1, BN[1]); img.px(bx + 5 + k, by - 8 - k + 1, BN[3]); }
  rime(img, 4, 26, { seed: 5, dens: 0.5, only: (x, y) => y >= y0 - 1 });
  rime(img, 13, 15, { seed: 2, dens: 1, only: (x, y) => y < 6 });
  rustRun(img, x1 - 1, y0 + 8, 5, 1); rustRun(img, x0 + 1, y0 + 11, 4, 1);
  return []; });

// ------------------------------------------------------------ sw_banner_rod
// Velscour's gonfanon: blood red, hung by rings on an iron rod that rests in two forged wall hooks; the horns large on it; its foot is cut into
// three tongues of flame, edged black, swept left by the wind off the crag. A bolt hole, a torn tongue, the hem darkened by weather.
const bannerRod = () => mk(42, 72, (img) => {
  const W = 42, Hh = 72, top = 8, body = 44, xl = 7, xr = 34, sh = new Shape(W, Hh);
  // the tongues: centre at their root, length, width, how far the wind takes their tips
  const tongues = [[11.5, 17, 9.5, 3.5], [20.5, 24, 9.5, 5], [29.5, 15, 9.5, 3]];
  const tongueAt = (x, y) => { for (const [c, len, w, sw] of tongues) { const v = (y - body) / len; if (v < 0 || v > 1) continue; const off = -sw * Math.pow(v, 1.6) + Math.sin(v * 5 + c) * 0.7 * v, hw = (w / 2) * Math.pow(1 - v, 0.85) * (1 + 0.25 * Math.sin(v * Math.PI));
      if (Math.abs(x + 0.5 - (c + off)) <= hw) return { c: c + off, hw, v }; } return null; };
  for (let y = top; y < Hh; y++) for (let x = xl; x <= xr; x++) { const head = y === top && (x - xl) % 5 === 2; if (head) continue;
    if (y < body) { if (y > body - 3 && x === 34 && y > body - 2) continue; sh.set(x, y, 1); continue; }
    const t = tongueAt(x, y); if (t) { if (t.c > 27 && t.v > 0.3 && t.v < 0.5 && x + 0.5 > t.c + t.hw * 0.2) continue; sh.set(x, y, Math.abs(x + 0.5 - t.c) > t.hw - 1.1 ? 2 : 1); } }
  // edge the tongues and the hem above them in black (the flame's outline)
  for (let x = xl; x <= xr; x++) { if (sh.get(x, body - 1)) sh.set(x, body - 1, 2); if (sh.get(x, body - 2) && !tongueAt(x, body)) sh.set(x, body - 2, 2); }
  for (let y = body; y < Hh; y++) for (let x = xl; x <= xr; x++) if (sh.get(x, y) === 1 && !sh.get(x, y + 1)) sh.set(x, y, 2);
  // the horns, black
  horns(20.5 | 0, 15, 'l', (x, y) => sh.set(x + 1, y, 3));
  const fold = (x, y) => { const v = cl((y - top) / 30, 0, 1), scal = Math.cos(((x - xl - 2) * 2 * Math.PI) / 5), sway = y > body ? -(y - body) * 0.18 : 0,
      broad = Math.sin(((x - xl + sway + 1.6 * Math.sin(y / 9)) * 2 * Math.PI) / 9.2 + 0.9); let f = lerp(scal * 0.9, broad, Math.min(1, v * 2.2)); if (x <= xl + 1) f -= 0.45; if (x >= xr - 1) f += 0.3; return f; };
  cloth(img, sh, { 1: { R: CP, b: 2, max: 3 }, 2: { R: BK, b: 1, max: 2 }, 3: { R: BK, b: 1, max: 2 } }, fold);
  // weather: the lower body darker in clusters, a bolt hole with frayed lips
  shade(img, xl, body - 9, xr - xl + 1, 9, 1, (x, y) => H(x >> 1, y >> 2, 17) > 0.55 && sh.get(x, y) === 1);
  for (const [x, y, c] of [[27, 33, OL], [28, 33, OL], [27, 34, OL], [28, 34, CP[0]], [26, 35, CP[3]], [29, 32, CP[3]]]) img.px(x, y, c);
  // the rod and its rings, the two forged hooks from the wall, finials like little horns
  for (let x = 2; x <= 39; x++) { img.px(x, 5, I[x > 30 ? 4 : 3]); img.px(x, 6, I[1]); }
  for (let x = xl + 2; x <= xr; x += 5) { ring(img, x + 0.5, 6.5, 0.9, 2.4, I, 3); }
  for (const hx of [5, 36]) { block(img, hx - 1, 0, 3, 5, I, 2, { hi: 1 }); img.px(hx - 2, 7, I[2]); img.px(hx - 2, 6, I[2]); img.px(hx + 2, 7, I[3]); img.px(hx + 2, 6, I[4]); img.px(hx - 1, 8, I[2]); img.px(hx, 8, I[2]); img.px(hx + 1, 8, I[3]); }
  for (const [x, d] of [[1, -1], [40, 1]]) { img.px(x, 5, I[3]); img.px(x, 6, I[2]); img.px(x + d, 4, I[d > 0 ? 4 : 3]); img.px(x + d, 7, I[2]); }
  rime(img, 2, 39, { seed: 8, dens: 0.55, only: (x, y) => y < 6 });
  return []; });

// ------------------------------------------------------------ sw_guard_lantern
// a wall plate spiked to the rock, its top forged into two horns; a twisted square arm, a scrolled brace; a hexagonal guard lantern of iron and horn
// hung from the arm's hook by a ring: a steep pyramid hood with a vent band, three panes seen, a guard bar, a base and a drip. Flame at ~80.
const guardLantern = () => mk(34, 50, (img) => {
  // the plate and its horns
  block(img, 1, 9, 5, 22, I, 2, { hi: 1 }); bolt(img, 2, 12, I, 3); bolt(img, 2, 26, I, 3);
  strand(img, [[2.5, 10], [1.5, 7], [1.5, 4], [2.5, 1.5]], 2, 1, I, 3); strand(img, [[4.5, 10], [5.5, 7], [6.5, 4.5], [8.5, 3]], 2, 1, I, 3);
  // the arm (a twisted bar: notches every 3 px) and its hook, the brace curling into a scroll at its foot
  rope(img, [[6, 12.5], [16, 12.5], [27, 12.5]], { w: 2, R: I, b: 3, lay: 3 }); img.px(28, 12, I[4]); img.px(28, 13, I[3]); img.px(29, 13, I[4]); img.px(29, 14, I[3]); img.px(29, 15, I[3]);
  rope(img, [[6, 27], [9, 23], [13, 18], [18, 14.5], [22, 13.5]], { w: 2, R: I, b: 3, lay: 99 });
  rope(img, [[9, 23], [8.5, 20.5], [10.5, 19.5], [11.5, 21.5]], { w: 1, R: I, b: 4, lay: 99 });
  // the lantern
  const cx = 28; ring(img, cx, 17.5, 1, 2.5, I, 3);
  for (let j = 0; j < 2; j++) { img.px(cx, 20 + j, I[4]); img.px(cx - 1, 20 + j, I[2]); }
  for (let j = 0; j < 7; j++) { const hw = 1 + j * 0.8; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw + 1), vent = j === 4 && (x - cx) % 2 === 0 && Math.abs(x - cx) < hw - 1;
      img.px(x, 22 + j, vent ? LS[3] : I[cl(3 + (u > 0.62 ? 1 : u < 0.3 ? -1 : 0) + (j === 0 ? 1 : 0), 0, 5)]); } }
  for (let x = cx - 6; x <= cx + 6; x++) { img.px(x, 29, I[x > cx + 1 ? 5 : 3]); img.px(x, 30, I[x > cx + 2 ? 3 : 1]); }
  // panes of horn, warm and mottled, brightest by the flame; three faces seen: the side faces narrower and darker
  for (let j = 0; j < 12; j++) for (let x = cx - 5; x <= cx + 5; x++) { const dx = x - cx, dy = j - 7, side = Math.abs(dx) > 2; let c;
    if (side) c = dx < 0 ? LS[3] : LS[4]; else c = Math.abs(dx) <= 1 && dy > -4 && dy < 3 ? LS[6] : LS[5];
    if (j < 2) c = side ? LS[2] : LS[3]; if (H(x, (31 + j) >> 1, 7) > 0.82 && !(Math.abs(dx) <= 1 && dy > -4 && dy < 3)) c = side ? LS[2] : LS[4]; img.px(x, 31 + j, c); }
  for (const [sx, t] of [[cx - 5, 2], [cx - 3, 3], [cx + 3, 3], [cx + 5, 4]]) for (let j = 0; j < 12; j++) img.px(sx, 31 + j, I[t]);
  for (let x = cx - 5; x <= cx + 5; x++) if (Math.abs(x - cx) !== 0) img.px(x, 37, I[x > cx ? 3 : 2]);
  // the flame on its wick
  img.px(cx, 39, FL[1]); img.px(cx, 38, FL[3]); img.px(cx + 1, 38, FL[2]); img.px(cx, 37, FL[4]); img.px(cx, 36, FL[3]); img.px(cx - 1, 38, FL[2]);
  // base, drip cone and its knop
  for (let x = cx - 6; x <= cx + 6; x++) { img.px(x, 43, I[x > cx + 1 ? 4 : 3]); img.px(x, 44, I[x > cx + 2 ? 3 : 1]); }
  for (let j = 0; j < 3; j++) for (let x = cx - 4 + j; x <= cx + 4 - j; x++) img.px(x, 45 + j, I[x > cx ? 3 : 2]); img.px(cx, 48, I[3]);
  rustSpot(img, 2, 18); rustRun(img, 3, 28, 3, 1); rime(img, 22, 34, { seed: 4, dens: 0.7, only: (x, y) => y > 19 && y < 30 });
  return [[cx, 37]]; });

// ------------------------------------------------------------ sw_hoist_ring
// a polygonal ring-stone (cyclopean work, warm grey) let into the basalt low by the road, a lead collar round its eye-bolt, a heavy ring; the hoist
// guy is eye-spliced round an iron thimble on the ring and has been cast off and flaked down on the road beneath it in a long low heap
const hoistRing = () => mk(54, 44, (img) => {
  const stone = [[3, 9], [8, 2], [21, 1], [27, 7], [26, 18], [17, 21], [5, 19]], sh = new Shape(54, 44); sh.poly(stone, 1);
  render(img, sh, { 1: { R: CY, b: 3, mode: 'box', hi: 2, rt: 1, lf: 1, lo: 1, tone: (x, y) => (H(x >> 1, y >> 1, 3) > 0.82 ? -1 : 0) + (((x + y * 2) % 7 === 0 && H(x >> 2, y >> 2, 9) > 0.5) ? 1 : 0) } });
  // tooling: short chisel strokes in rows across the face
  for (let r = 0; r < 4; r++) for (let k = 0; k < 5; k++) { const x = 8 + k * 4 + (r % 2) * 2, y = 5 + r * 4; if (!sh.get(x, y) || !sh.get(x + 2, y + 1)) continue; img.px(x, y, CY[2]); img.px(x + 1, y + 1, CY[2]); }
  // the lead collar and the eye-bolt
  for (let j = -2; j <= 2; j++) for (let i = -3; i <= 3; i++) { if (Math.abs(i) + Math.abs(j) > 4) continue; img.px(15 + i, 11 + j, MB[cl(4 + (i > 0 && j < 1 ? 1 : 0) - (j > 1 || i < -2 ? 1 : 0), 0, 7)]); }
  img.px(15, 11, I[0]); img.px(16, 11, I[1]); for (let j = 12; j < 15; j++) { img.px(15, j, I[2]); img.px(16, j, I[4]); }
  ring(img, 15.5, 22.5, 5.4, 8.6, I, 3);
  rustRun(img, 15, 14, 5, 1); rustRun(img, 9, 18, 3, 1);
  // the thimble on the ring's foot, the eye-splice and its tucks
  for (const [x, y, c] of [[14, 30, I[3]], [17, 30, I[4]], [13, 31, I[2]], [18, 31, I[4]], [13, 32, I[2]], [18, 32, I[3]], [14, 33, I[2]], [17, 33, I[3]], [15, 34, I[2]], [16, 34, I[3]]]) img.px(x, y, c);
  rope(img, [[12.5, 31], [13, 34], [15.5, 36]], { w: 2, R: RG, b: 2 }); rope(img, [[18.5, 31], [18, 34], [16.5, 36]], { w: 2, R: RG, b: 3 });
  rope(img, [[15.5, 35], [17, 38], [20, 40.5]], { w: 3, R: RG, b: 2 }); whip(img, 15, 36, 3);
  // the flaked heap: turns of rope laid on each other, long and low, their near halves seen; the bottom turns pressed flat and darker
  const flakes = [[20, 49, 41.5, 1], [22, 51, 39.5, 2], [21, 48, 37.5, 2], [24, 49, 35.5, 3], [26, 46, 33.5, 2]];
  flakes.forEach(([a, b, y, t]) => { const pts = []; for (let k = 0; k <= 10; k++) { const x = lerp(a, b, k / 10); pts.push([x, y + Math.sin((k / 10) * Math.PI) * 0.9]); }
    rope(img, pts, { w: 3, R: RG, b: t }); rope(img, [[a + 1, y - 1.5], [a - 0.5, y], [a + 1, y + 1.5]], { w: 2, R: RG, b: t - 1 }); rope(img, [[b - 1, y - 1.5], [b + 0.5, y], [b - 1, y + 1.5]], { w: 2, R: RG, b: t }); });
  rope(img, [[44, 33.5], [47, 30], [49, 29], [51, 30.5]], { w: 3, R: RG, b: 3 }); whip(img, 49, 29, 2, false); fray(img, 51, 31, 1, 0.4, RG, 2);
  shade(img, 20, 40, 34, 4, 1);
  rime(img, 3, 27, { seed: 6, dens: 0.75, deep: true, only: (x, y) => y < 12 }); lichen(img, 23, 9, 8, 2); lichen(img, 6, 12, 6, 5);
  return []; });

// ------------------------------------------------------------ sw_gate_notice
// the Gate's board: black-painted planks in iron straps under a little pent hood (frost on it); the horns painted red; the castle's edict nailed on,
// its seal of red wax pressed with the bell and two ribbon tails; a bill torn by the wind; the toll tariff painted in pale signs (wheel, hoof)
const gateNotice = () => mk(48, 58, (img) => {
  // the hood: a plank fascia on two little brackets, an iron drip edge
  for (let x = 1; x <= 46; x++) { img.px(x, 2, I[x > 30 ? 4 : 3]); img.px(x, 3, WD[x > 34 ? 3 : 2]); img.px(x, 4, WD[2]); img.px(x, 5, WD[1]); if (x % 9 === 4) img.px(x, 4, WD[1]); }
  for (const bx of [4, 41]) for (let j = 0; j < 3; j++) for (let i = 0; i <= 2 - j; i++) img.px(bx + i, 6 + j, WD[bx > 30 ? 3 : 2]);
  // the planks: black paint brushed along them, worn to the wood in places, joints between
  for (let y = 9; y <= 53; y++) for (let x = 4; x <= 43; x++) { const p = Math.floor((x - 4) / 8), lx = (x - 4) % 8; let c = BK[1];
    if (lx === 7) c = BK[0]; else if (lx === 0) c = BK[2]; else if (H(p * 7 + (lx >> 1), Math.floor((y + p * 3) / 4), 5) > 0.9) c = WD[1]; else if (H(lx, Math.floor(y / 6) + p, 8) > 0.86) c = BK[2];
    img.px(x, y, c); }
  // iron straps top and bottom with bolts
  for (const y of [9, 51]) { for (let x = 4; x <= 43; x++) { img.px(x, y, I[x > 30 ? 4 : 3]); img.px(x, y + 1, I[1]); } for (let x = 7; x <= 40; x += 8) bolt(img, x, y, I, 3); }
  // the red horns, brushed on
  horns(24, 13, 'm', (x, y) => img.px(x, y, CP[(x + y) % 5 === 0 ? 2 : x > 26 ? 3 : 2]));
  // the edict: parchment nailed at its head, lines of hand, its foot curling up; the seal and its tails
  for (let y = 28; y <= 47; y++) for (let x = 7; x <= 27; x++) { if (y === 47 && x > 24) continue; if (y === 46 && x > 26) continue; const curl = x > 22 && y > 44 && x - 22 > 47 - y;
    let c = curl ? CR[2] : (H(x >> 2, y >> 2, 4) > 0.8 ? CR[2] : CR[3]); if (x === 27 || y === 28) c = CR[4]; if (x === 7) c = CR[2]; img.px(x, y, c); }
  for (let r = 0; r < 6; r++) { const y = 31 + r * 2 + (r > 0 ? 1 : 0); let x = 9; while (x < 25) { const len = 2 + Math.floor(H(x, r, 3) * 4); for (let i = 0; i < len && x + i < 26; i++) img.px(x + i, y, r === 0 ? CP[1] : WD[1]); x += len + 1 + (H(x, r, 9) > 0.8 ? 1 : 0); } }
  shade(img, 8, 43, 20, 5, 1, (x, y) => H(x >> 2, 1, 3) > 0.4);
  for (const [x, y] of [[8, 28], [25, 28]]) bolt(img, x, y, I, 3);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { if ((i === 0 || i === 4) && (j === 0 || j === 4)) continue; img.px(14 + i, 43 + j, CP[i > 2 && j < 2 ? 3 : 2]); }
  img.px(16, 44, CP[0]); img.px(15, 45, CP[0]); img.px(16, 45, CP[0]); img.px(17, 45, CP[0]); img.px(15, 46, CP[1]); img.px(17, 46, CP[1]);   // the bell in the wax
  for (let j = 0; j < 6; j++) { img.px(15 - (j >> 2), 48 + j, CP[1]); img.px(18 + (j >> 2), 48 + j, CP[2]); } img.px(14, 53, CP[0]); img.px(20, 53, CP[1]);
  // a bill torn by the wind: its head nailed, its foot ripped away on a slant, one strip hanging
  for (let y = 27; y <= 36; y++) for (let x = 31; x <= 41; x++) { if (y > 31 + Math.round((41 - x) * 0.45) + (x % 3 === 0 ? 1 : 0)) continue; img.px(x, y, x === 41 ? LH[4] : H(x >> 1, y >> 2, 6) > 0.75 ? LH[2] : LH[3]); }
  for (let y = 36; y <= 39; y++) { img.px(32, y, LH[y > 37 ? 2 : 3]); img.px(33, y, LH[2]); }
  for (let r = 0; r < 2; r++) for (let x = 33; x < 40; x += 3) if (H(x, r, 5) > 0.3) { img.px(x, 30 + r * 2, BK[2]); img.px(x + 1, 30 + r * 2, BK[2]); }
  bolt(img, 35, 27, I, 3);
  // the tariff in pale paint: a cart wheel and three strokes; a horseshoe and one
  const pale = LH[3], hi = LH[4];
  for (const [i, j] of [[1, 0], [2, 0], [3, 0], [0, 1], [4, 1], [0, 2], [4, 2], [0, 3], [4, 3], [1, 4], [2, 4], [3, 4], [2, 1], [2, 3], [1, 2], [2, 2], [3, 2]]) img.px(31 + i, 41 + j, j === 0 || i === 4 ? hi : pale);
  for (const x of [37, 39, 41]) for (let j = 0; j < 5; j++) img.px(x, 41 + j, j === 0 ? hi : pale);
  for (const [i, j] of [[0, 0], [3, 0], [0, 1], [3, 1], [0, 2], [3, 2], [1, 3], [2, 3]]) img.px(31 + i, 47 + j, j === 0 ? hi : pale);
  for (let j = 0; j < 4; j++) img.px(37, 47 + j, j === 0 ? hi : pale);
  rime(img, 1, 46, { seed: 11, dens: 0.7, only: (x, y) => y < 4 });
  return []; });

// ------------------------------------------------------------ sw_signal_horn
// a great ox horn (34 px along its curve: 90 cm) slung by a leather baldric from a forged wall hook: dark at the mouthpiece, creamy at the bell,
// growth rings across it; bronze mounts at mouthpiece, waist and rim, each with a loop for the strap; a red cord tassel at the bell
const HORN = [BK[1], BK[3], RG[2], RG[3], CR[1], CR[2], CR[3], CR[4]];
const signalHorn = () => mk(46, 36, (img) => {
  // the hook: a plate with two nails, the shank turned up into a J
  block(img, 20, 1, 5, 8, I, 2, { hi: 1 }); bolt(img, 21, 2, I, 3); img.px(22, 6, I[1]); img.px(23, 6, I[2]);
  for (const [x, y, c] of [[22, 9, I[2]], [23, 9, I[4]], [22, 10, I[2]], [23, 10, I[3]], [22, 11, I[2]], [23, 11, I[3]], [24, 12, I[3]], [25, 12, I[4]], [26, 11, I[4]], [26, 10, I[5]]]) img.px(x, y, c);
  // the baldric: from the waist loop up over the hook and down to the bell loop, a spare end hanging
  strand(img, [[11, 21], [15, 16], [20, 12.5], [23.5, 12]], 2, 2, WD, 1); strand(img, [[24, 12], [28, 15], [32, 19], [35, 21]], 2, 2, WD, 2);
  strand(img, [[24.5, 13], [24, 17], [25, 20]], 1, 1, WD, 1);
  // the horn: a crescent from the mouthpiece (left) to the bell (right), banded with growth rings, dark to cream along it
  const pts = [[4, 19], [9, 24], [16, 27.5], [24, 28.5], [31, 26.5], [36, 22.5], [39.5, 17]];
  const P = strand(img, pts, 2.2, 9.5, HORN, 1, { pw: 1.25, tone: (s, L) => Math.round((s / L) * 4.6) - (Math.floor(s) % 5 === 4 && s > 4 && s < L - 3 ? 1 : 0) });
  // the bell's rim seen edge-on: a bronze band and the dark of the mouth under its lip
  const e = P[P.length - 1]; for (let k = -5; k <= 5; k++) { const x = Math.round(e[0] - e[4] * k), y = Math.round(e[1] + e[3] * k); img.px(x, y, BZ[k > 1 ? 5 : k < -2 ? 3 : 4]); img.px(x + 1, y, k > -4 && k < 4 ? BK[0] : BZ[3]); }
  // mounts: the mouthpiece ferrule, a band at the waist, each with a strap loop
  for (const [sa, sb, lp] of [[0, 3, false], [9, 11, true], [P[P.length - 1][2] - 6, P[P.length - 1][2] - 4, true]]) { for (const q of P) { if (q[2] < sa || q[2] > sb) continue; const w = lerp(2.2, 9.5, Math.pow(q[2] / P[P.length - 1][2], 1.25)), n = Math.max(1, Math.round(w)); let [nx, ny] = [-q[4], q[3]]; if (nx * 0.6 - ny * 0.8 < 0) { nx = -nx; ny = -ny; }
      for (let k = 0; k < n; k++) { const off = k - (n - 1) / 2, u = n === 1 ? 0.5 : k / (n - 1); img.px(Math.round(q[0] + nx * off), Math.round(q[1] + ny * off), BZ[u > 0.65 ? 5 : u < 0.3 ? 2 : 4]); } }
    if (lp) { const q = P.find((p) => p[2] >= sa + 1); img.px(Math.round(q[0]), Math.round(q[1]) - Math.round(lerp(2.2, 9.5, Math.pow(q[2] / P[P.length - 1][2], 1.25)) / 2) - 1, BZ[5]); } }
  img.px(3, 18, BZ[5]); img.px(3, 19, BZ[3]);
  // the tassel: a red cord from the bell mount, knotted, its tuft
  twine(img, [[34, 23], [34.5, 27], [34, 29]], CP, 2); for (let j = 0; j < 5; j++) { img.px(33, 30 + j, CP[j > 2 ? 1 : 2]); img.px(34, 30 + j, CP[3]); img.px(35, 30 + j, CP[j === 4 ? 1 : 2]); } img.px(34, 29, CP[4]);
  rime(img, 20, 26, { seed: 3, dens: 0.8, only: (x, y) => y < 3 });
  return []; });

export const ITEMS = [
  lift(item('sw_horn_shield', 'A blood-red heater shield bearing Velscour\'s black flame horns, hung by its guige from a spike in the rock: iron-bound, paint chipped to the boards, its upper corner hacked away, a crossbow bolt still in it', 'wall', hornShield), 46),
  lift(item('sw_banner_rod', 'Velscour\'s gonfanon: a blood-red banner on rings along an iron rod in two forged wall hooks, the black horns large on it, its foot cut into three flame tongues edged in black and swept left by the wind', 'wall', bannerRod), 52),
  lift(item('sw_guard_lantern', 'A hexagonal guard lantern of iron and horn panes hung from a twisted-iron arm with a scrolled brace, its wall plate forged up into two horns; flame at ~80 (flames)', 'wall', guardLantern), 70),
  lift(item('sw_hoist_ring', 'A polygonal ring-stone leaded into the rock low by the road, a heavy iron ring, the hoist guy eye-spliced round a thimble on it, cast off and flaked down on the road beneath', 'wall', hoistRing), 0),
  lift(item('sw_gate_notice', 'The Gate\'s notice board: black planks in iron straps under a frosted pent hood, the red horns, a nailed edict sealed in red wax with the castle\'s bell, a bill torn by the wind, the toll tariff in pale painted signs', 'wall', gateNotice), 40),
  lift(item('sw_signal_horn', 'A great banded ox horn with bronze mounts and a red cord tassel, slung by its leather baldric from a forged wall hook: the guard post\'s alarm', 'wall', signalHorn), 54),
];
