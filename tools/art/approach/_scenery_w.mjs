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
import { mk, item, lift, over, shift, Shape, render, block, bar, bolt, spikeHead, rustRun, rustSpot, ring, link, chain, chainS, path, rope, twine, fray, whip, pole, strand,
  rime, shade, lichen, horns, hornsSize, cloth, thorn, leaf, basalt, H, idx, cl, lerp, cylTone, OL, ST, DP, LS, LH, CP, BL, I, BK, LF, WD, CL, MO, FL, MB, IC, WX, CR, BZ, EA, GR, HL,
  BN, RG, RB, RU, DT, CY } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_horn_shield
// a heater shield (26 px: 70 cm) of boards, faced and painted blood red with the black horns, bound in iron; hung by its guige (a strap fixed to
// the back near both top corners) over a spike in the rock. A sword hacked its upper left corner away; a crossbow bolt still stands in it.
const hornShield = () => mk(32, 46, (img) => {
  const x0 = 4, x1 = 26, y0 = 15, y1 = 41, cx = 15, W = x1 - x0 + 1;
  const hw = (y) => { const v = (y - y0) / (y1 - y0); return v < 0.36 ? W / 2 : (W / 2) * Math.pow(Math.max(0, Math.cos(((v - 0.36) / 0.64) * Math.PI / 2)), 0.72); };
  const hacked = (x, y) => (x - x0) + (y - y0) * 1.2 < 5;                                                    // the corner hacked away
  const inS = (x, y) => y >= y0 && y <= y1 && Math.abs(x + 0.5 - (cx + 0.5)) <= hw(y) && !hacked(x, y);
  // the guige: up from behind the shield's top edge to the spike, over it
  strand(img, [[8, y0], [10, 10], [13.5, 5]], 2, 2, WD, 1); strand(img, [[22, y0], [20, 10], [16, 5]], 2, 2, WD, 2);
  spikeHead(img, 13, 2, I, 2);
  // the face: curved across (dark west band, lit east band), paint over the boards, the iron binding round it
  const dev = new Map(); horns(cx, y0 + 4, 'm', (x, y, ch) => dev.set(y * 64 + x, ch));
  const chips = new Set(); for (const [x, y] of [[5, 21], [5, 22], [5, 23], [6, 22], [6, 31], [7, 32], [7, 33], [8, 33], [13, 39], [14, 39], [14, 40], [15, 40], [16, 40], [25, 20], [25, 21], [24, 21], [10, 16], [11, 16], [10, 17], [22, 36], [21, 37], [22, 37]]) chips.add(y * 64 + x);
  for (let y = y0; y <= y1; y++) for (let x = x0 - 1; x <= x1 + 1; x++) { if (!inS(x, y)) continue; const edge = !inS(x - 1, y) || !inS(x + 1, y) || !inS(x, y - 1) || !inS(x, y + 1);
    const u = (x - x0 + 0.5) / W, cur = u < 0.17 ? -1 : u > 0.8 ? 1 : 0;
    if (edge) { const top = !inS(x, y - 1), east = !inS(x + 1, y), cut = hacked(x - 1, y) || hacked(x, y - 1); img.px(x, y, cut ? WD[3] : I[top ? (u > 0.55 ? 4 : 3) : east ? 3 : 1]); continue; }
    if (chips.has(y * 64 + x)) { img.px(x, y, WD[cl(2 + cur, 1, 3)]); continue; }
    if (dev.has(y * 64 + x)) { const ch = dev.get(y * 64 + x); img.px(x, y, ch === 'f' || ch === 'F' ? BK[cl(2 + cur + (ch === 'F' ? 1 : 0), 1, 3)] : BK[cl(1 + cur + (ch === 'X' ? 1 : 0), 0, 2)]); continue; }
    img.px(x, y, CP[cl(2 + cur, 1, 3)]); }
  // the hacked corner: raw boards along the cut, a splinter or two
  for (let k = 0; k < 5; k++) { const X = x0 + 4 - k, Y = y0 + Math.round(k * 0.85); if (inS(X + 1, Y)) img.px(X + 1, Y, WD[2]); }
  img.px(x0 + 5, y0 - 1, WD[4]); img.px(x0, y0 + 5, WD[3]);
  // a split down the boards from the top edge, its east lip catching the moon
  for (let y = y0 + 1; y < y0 + 9; y++) { const X = 19 + (y > y0 + 5 ? 1 : 0); img.px(X, y, CP[0]); img.px(X + 1, y, CP[3]); }
  // the bolt: it went in low on the right and stands out toward us, slanting up; its shadow on the paint, two pale vanes at its end
  const bx = 21, by = 33; img.px(bx, by, OL); img.px(bx - 1, by + 1, CP[1]); img.px(bx - 2, by + 2, CP[1]);
  for (let k = 1; k <= 6; k++) { img.px(bx + k, by - k, WD[3]); img.px(bx + k, by - k - 1, k > 1 ? WD[4] : WD[3]); }
  for (const [x, y, c] of [[bx + 6, by - 9, BN[3]], [bx + 7, by - 9, BN[2]], [bx + 7, by - 8, BN[2]], [bx + 8, by - 8, BN[1]], [bx + 7, by - 6, BN[1]], [bx + 8, by - 6, BN[1]], [bx + 8, by - 7, BN[2]]]) img.px(x, y, c);
  rime(img, 5, 26, { seed: 5, dens: 0.55, only: (x, y) => y >= y0 - 1 && y <= y0 + 1 });
  rime(img, 13, 15, { seed: 2, dens: 1, only: (x, y) => y < 4 });
  rustRun(img, x1, y0 + 6, 5, 1); rustRun(img, x0 + 1, y0 + 12, 4, 1);
  return []; });

// ------------------------------------------------------------ sw_banner_rod
// Velscour's gonfanon: blood red, hung by rings on an iron rod that rests in two forged wall hooks; the horns large on it; its foot is cut into
// three tongues of flame, edged black, licking left in the wind off the crag. A bolt hole, a torn tongue, the hem weathered dark.
const bannerRod = () => mk(42, 72, (img) => {
  const W = 42, Hh = 72, top = 8, body = 45, xl = 7, xr = 34, sh = new Shape(W, Hh), rings = [9, 14, 19, 24, 29, 34 - 1];
  // the tongues: root centre, length, root width, how far the wind takes the tip, the phase of its lick
  const T = [[11.5, 16, 9, 4, 0.4], [20.5, 23, 9.5, 6, 2.1], [29.5, 14, 9, 3.5, 3.6]];
  const at = (x, y) => { for (const [c, len, w, sw, ph] of T) { const v = (y - body) / len; if (v < 0 || v > 1) continue; const off = -sw * v * v + Math.sin(v * Math.PI * 1.5 + ph) * 1.3 * v, hw = (w / 2) * Math.pow(1 - v, 0.9);
      if (Math.abs(x + 0.5 - (c + off)) <= hw) return { c: c + off, hw, v, c0: c }; } return null; };
  for (let y = top; y < Hh; y++) for (let x = xl; x <= xr; x++) {
    if (y === top && !rings.some((r) => Math.abs(x - r) <= 1)) continue;                                     // the head sags between the rings
    if (y < body) { sh.set(x, y, y >= body - 2 ? 2 : 1); continue; }
    const t = at(x, y); if (!t) continue; if (t.c0 > 27 && t.v > 0.32 && t.v < 0.5 && x + 0.5 > t.c) continue;   // a tear in the east tongue
    sh.set(x, y, Math.abs(x + 0.5 - t.c) > t.hw - 1 || t.v > 0.82 ? 2 : 1); }
  horns(20, 14, 'l', (x, y, ch) => sh.set(x, y, ch === 'f' || ch === 'F' ? 4 : 3));
  const fold = (x, y) => { const m = cl((y - top) / 12, 0, 1), mm = m * m * (3 - 2 * m), lean = y > body ? -(y - body) * 0.3 : 0;
    let f = (1 - mm) * 0.9 * Math.cos(((x - rings[0]) * 2 * Math.PI) / 5) + mm * Math.sin(((x - xl + lean) * 2 * Math.PI) / 9 + 0.9); if (x <= xl) f -= 0.5; if (x >= xr) f += 0.3; return f; };
  cloth(img, sh, { 1: { R: CP, b: 2, min: 1, max: 3 }, 2: { R: BK, b: 1, min: 0, max: 2 }, 3: { R: BK, b: 1, min: 0, max: 1 }, 4: { R: BK, b: 2, min: 2, max: 3 } }, fold);
  // weather: damp in the cloth over the hem, a bolt hole with frayed lips
  shade(img, xl, body - 8, xr - xl + 1, 6, 1, (x, y) => sh.get(x, y) === 1 && H(x >> 1, y >> 1, 17) > 0.62);
  for (const [x, y, c] of [[27, 34, OL], [28, 34, OL], [27, 35, OL], [28, 35, BK[0]], [26, 36, CP[3]], [29, 33, CP[3]], [26, 35, CP[1]]]) img.px(x, y, c);
  // the rod on its rings, the forged wall hooks it rests in, horn-tipped finials
  for (let x = 2; x <= 39; x++) { img.px(x, 5, I[x > 28 ? 4 : 3]); img.px(x, 6, I[1]); }
  for (const r of rings) { img.px(r - 1, 5, I[2]); img.px(r - 1, 6, I[1]); img.px(r - 1, 7, I[2]); img.px(r + 1, 5, I[4]); img.px(r + 1, 6, I[3]); img.px(r + 1, 7, I[3]); img.px(r, 4, I[3]); img.px(r, 8, I[2]); }
  for (const hx of [5, 36]) { block(img, hx - 1, 1, 3, 3, I, 2, { hi: 1 }); img.px(hx, 4, I[2]); img.px(hx - 1, 7, I[2]); img.px(hx, 7, I[2]); img.px(hx + 1, 7, I[3]); img.px(hx + 1, 6, I[3]); img.px(hx - 1, 6, I[1]); }
  for (const [x, d] of [[1, -1], [40, 1]]) { img.px(x, 5, I[3]); img.px(x, 6, I[2]); img.px(x + d, 4, I[d > 0 ? 4 : 3]); img.px(x + d, 3, I[d > 0 ? 4 : 2]); img.px(x + d, 7, I[2]); }
  rime(img, 2, 39, { seed: 8, dens: 0.3, only: (x, y) => y < 6 });
  return []; });

// ------------------------------------------------------------ sw_guard_lantern
// a wall plate spiked to the rock, its top forged into two horns; a twisted square arm, a scrolled brace; a hexagonal guard lantern of iron and horn
// hung from the arm's hook by a ring: a steep pyramid hood with a vent band, three panes seen, a guard bar, a base and a drip. Flame at ~80.
const guardLantern = () => mk(38, 50, (im) => { const img = shift(im, 2, 0);
  // the plate and its horns
  block(img, 1, 9, 5, 22, I, 2, { hi: 1 }); bolt(img, 2, 12, I, 3); bolt(img, 2, 26, I, 3);
  strand(img, [[2, 10], [0, 7.5], [-0.6, 4.5], [0.4, 1.5]], 2.4, 1, I, 3); strand(img, [[4.8, 10], [6.8, 7.5], [7.4, 4.5], [6.4, 1.5]], 2.4, 1, I, 3);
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
  rustSpot(img, 2, 18); rustRun(img, 3, 28, 3, 1); rime(im, 24, 36, { seed: 4, dens: 0.7, only: (x, y) => y > 19 && y < 30 });
  return [[cx + 2, 37]]; });

// ------------------------------------------------------------ sw_hoist_ring
// a polygonal ring-stone (cyclopean work, warm grey) let into the basalt low by the road, a lead collar round its eye-bolt, a heavy ring; the hoist
// guy is eye-spliced round an iron thimble on the ring and has been cast off and flaked down on the road beneath it in a long low heap
const hoistRing = () => mk(54, 44, (img) => {
  const stone = [[3, 9], [8, 2], [21, 1], [27, 7], [26, 18], [17, 21], [5, 19]], sh = new Shape(54, 44); sh.poly(stone, 1);
  render(img, sh, { 1: { R: CY, b: 3, mode: 'box', hi: 2, rt: 1, lf: 1, lo: 1, tone: (x, y) => (H(x >> 2, y >> 2, 3) > 0.78 && H(x >> 1, y >> 1, 4) > 0.3 ? -1 : 0) + (x > 20 && y < 9 && H(x >> 1, y >> 1, 6) > 0.5 ? 1 : 0) } });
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
  // the flaked heap: long flat turns laid on each other on the road, each seen as its back strand (in shade) and its near strand (lit), the
  // ends rounding over; the bottom turns pressed flat and darker, the top turn's end led up and whipped
  for (let i = 0; i < 4; i++) { const a = 20 + i * 1.6 + (i % 2) * 0.8, b = 50 - i * 2.1, yf = 41.5 - i * 2.3, yb = yf - 1.7, t = 1 + Math.min(2, i);
    const back = [], front = []; for (let k = 0; k <= 12; k++) { const x = lerp(a + 1.5, b - 1.5, k / 12); back.push([x, yb - Math.sin((k / 12) * Math.PI) * 0.6]); front.push([x, yf + Math.sin((k / 12) * Math.PI) * 0.5]); }
    rope(img, back, { w: 2, R: RG, b: t - 1 }); rope(img, [[a + 1.5, yb], [a, (yb + yf) / 2], [a + 1.5, yf]], { w: 2, R: RG, b: t - 1 }); rope(img, [[b - 1.5, yb], [b, (yb + yf) / 2], [b - 1.5, yf]], { w: 2, R: RG, b: t });
    rope(img, front, { w: 2, R: RG, b: t }); }
  rope(img, [[43, 34.5], [46.5, 31], [49, 29.5], [51, 30.5]], { w: 2, R: RG, b: 3 }); whip(img, 48, 29, 2, false); fray(img, 51, 31, 1, 0.4, RG, 2);
  shade(img, 20, 41, 34, 3, 1, (x, y) => (x + y) % 3 !== 0);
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
  horns(24, 14, 'm', (x, y, ch) => img.px(x, y, ch === 'f' || ch === 'F' ? CP[ch === 'F' ? 4 : 3] : CP[ch === 'X' ? 3 : 2]));
  // the edict: parchment nailed at its head, lines of hand, its foot curling up; the seal and its tails
  for (let y = 28; y <= 47; y++) for (let x = 7; x <= 27; x++) { if (y === 47 && x > 24) continue; if (y === 46 && x > 26) continue; const curl = x > 22 && y > 44 && x - 22 > 47 - y;
    let c = curl ? CR[2] : (H(x >> 2, y >> 2, 4) > 0.8 ? CR[2] : CR[3]); if (x === 27 || y === 28) c = CR[4]; if (x === 7) c = CR[2]; img.px(x, y, c); }
  for (let r = 0; r < 6; r++) { const y = 31 + r * 2 + (r > 0 ? 1 : 0); let x = 9; while (x < 25) { const len = 2 + Math.floor(H(x, r, 3) * 4); for (let i = 0; i < len && x + i < 26; i++) img.px(x + i, y, r === 0 ? CP[1] : WD[1]); x += len + 1 + (H(x, r, 9) > 0.8 ? 1 : 0); } }
  shade(img, 8, 43, 20, 5, 1, (x, y) => H(x >> 2, 1, 3) > 0.4);
  for (const [x, y] of [[8, 28], [25, 28]]) bolt(img, x, y, I, 3);
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { if ((i === 0 || i === 4) && (j === 0 || j === 4)) continue; img.px(14 + i, 43 + j, CP[i > 2 && j < 2 ? 3 : 2]); }
  img.px(16, 44, CP[0]); img.px(15, 45, CP[0]); img.px(16, 45, CP[0]); img.px(17, 45, CP[0]); img.px(15, 46, CP[1]); img.px(17, 46, CP[1]);   // the bell in the wax
  for (let j = 0; j < 6; j++) { img.px(15 - (j >> 2), 48 + j, CP[1]); img.px(18 + (j >> 2), 48 + j, CP[2]); } img.px(14, 53, CP[0]); img.px(20, 53, CP[1]);
  // a bill torn by the wind: its head nailed, its foot ripped away on a slant, one strip hanging; three lines of hand left on it
  for (let y = 27; y <= 36; y++) for (let x = 31; x <= 41; x++) { if (y > 31 + Math.round((41 - x) * 0.45) + (x % 3 === 0 ? 1 : 0)) continue; img.px(x, y, x === 41 || y === 27 ? LH[4] : x === 31 ? LH[2] : LH[3]); }
  for (let y = 36; y <= 38; y++) { img.px(32, y, LH[y > 37 ? 2 : 3]); img.px(33, y, LH[2]); }
  for (const [y, x0, x1] of [[29, 33, 39], [31, 33, 38], [33, 36, 39]]) for (let x = x0; x <= x1; x++) if (x !== x0 + 3) img.px(x, y, WD[1]);
  bolt(img, 35, 27, I, 3);
  // the tariff in pale paint: a cart wheel and three strokes; a horseshoe and one
  const pale = LH[3], hi = LH[4];
  ['..XXX..', '.X.X.X.', 'X..X..X', 'XXXXXXX', 'X..X..X', '.X.X.X.', '..XXX..'].forEach((r, j) => { for (let i = 0; i < 7; i++) if (r[i] === 'X') img.px(30 + i, 40 + j, j < 2 || i > 4 ? hi : pale); });
  for (const x of [38, 40, 42]) for (let j = 0; j < 7; j++) img.px(x, 40 + j, j === 0 ? hi : pale);
  ['X...X', 'X...X', '.XXX.'].forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] === 'X') img.px(31 + i, 48 + j, j === 0 || i === 4 ? hi : pale); });
  for (let j = 0; j < 3; j++) img.px(38, 48 + j, j === 0 ? hi : pale);
  rime(img, 1, 46, { seed: 11, dens: 0.7, only: (x, y) => y < 4 });
  return []; });

// ------------------------------------------------------------ sw_signal_horn
// a great ox horn (34 px along its curve: 90 cm) slung by a leather baldric from a forged wall hook: dark at the mouthpiece, creamy at the bell,
// growth rings across it; bronze mounts at mouthpiece, waist and rim, each with a loop for the strap; a leather cord tassel at the bell
const HORN = [BK[1], BK[3], RG[2], RG[3], RG[4], CR[1], CR[2], CR[3]];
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
  // the tassel: a loop of leather cord through the bell mount, drawn together in a knot, a short tuft of thongs under it
  for (let j = 24; j <= 26; j++) { img.px(33, j, WD[2]); img.px(35, j, WD[3]); } img.px(34, 24, BK[0]); img.px(34, 25, BK[0]);
  img.px(33, 27, WD[2]); img.px(34, 27, WD[4]); img.px(35, 27, WD[3]); img.px(34, 28, WD[2]);
  for (let j = 0; j < 4; j++) { img.px(33, 29 + j, WD[j === 3 ? 1 : 2]); img.px(34, 29 + j, WD[j === 0 ? 4 : 3]); img.px(35, 29 + j, WD[j === 3 ? 2 : 3]); }
  rime(img, 20, 26, { seed: 3, dens: 0.8, only: (x, y) => y < 3 });
  return []; });

export const ITEMS = [
  lift(item('sw_horn_shield', 'A blood-red heater shield bearing Velscour\'s black flame horns, hung by its guige from a spike in the rock: iron-bound, paint chipped to the boards, its upper corner hacked away, a crossbow bolt still in it', 'wall', hornShield), 46),
  lift(item('sw_banner_rod', 'Velscour\'s gonfanon: a blood-red banner on rings along an iron rod in two forged wall hooks, the black horns large on it, its foot cut into three flame tongues edged in black and swept left by the wind', 'wall', bannerRod), 52),
  lift(item('sw_guard_lantern', 'A hexagonal guard lantern of iron and horn panes hung from a twisted-iron arm with a scrolled brace, its wall plate forged up into two horns; flame at ~80 (flames)', 'wall', guardLantern), 70),
  lift(item('sw_hoist_ring', 'A polygonal ring-stone leaded into the rock low by the road, a heavy iron ring, the hoist guy eye-spliced round a thimble on it, cast off and flaked down on the road beneath', 'wall', hoistRing), 0),
  lift(item('sw_gate_notice', 'The Gate\'s notice board: black planks in iron straps under a frosted pent hood, the red horns, a nailed edict sealed in red wax with the castle\'s bell, a bill torn by the wind, the toll tariff in pale painted signs', 'wall', gateNotice), 40),
  lift(item('sw_signal_horn', 'A great banded ox horn with bronze mounts and a leather cord tassel, slung by its leather baldric from a forged wall hook: the guard post\'s alarm', 'wall', signalHorn), 54),
];
