// The Thorn Conservatory scenery: CEILING pieces (roster in _scenery_w.mjs). Kit: _scenery_kit2.mjs. Each hangs from its own top row; the engine
// keeps 96 px clear under it, so nothing here comes near his head.
//  sc_fern_basket   Fern in a wire basket      46x82  a hemispherical wire basket lined with sphagnum on three chains from a ceiling eye, a sword fern
//                                                    in it, its long fronds arching up and over and hanging past the basket
//  sc_hung_pan      Hung pan of tradescantia   48x88  a terracotta pan in an iron hoop on three scrolled straps from a ring and chain; a striped
//                                                    tradescantia trailing over the rim, its stems hanging and their tips turning back up
//  sc_briar_bar     Briar on a broken bar      60x58  a glazing bar torn from the roof, still bolted to its purlin cleat, snapped at its foot with a shard
//                                                    of glass in its putty; briar canes down through the gap, looping over it and curling back up
//  sc_rise_lamp     Rise-and-fall lamp         46x84  a paraffin lamp on a chain over two ceiling pulleys: a dim green glass shade, a brass font and
//                                                    burner, its flame low in the chimney (flames); the counterweight a bronze bell (the bell device)
//  sc_pipe_loop     Expansion loop of the main 64x68  the heating main dropping out of the vault in an expansion loop on two roller hangers, painted
//                                                    marker rings; a socket on the loop's foot weeping lime and dripping
//  sc_seedling_shelf Seedling shelf on rods    64x54  a plank slung on four iron rods from the roof: seed pans of pricked-out seedlings, thumb pots,
//                                                    one leggy seedling flopped over, a pane laid on a pan to keep the damp in, a label stick
//  sc_tie_boss      Tie-rod boss and old nest  60x50  the cast ring boss where the roof's tie-rods meet (four eyes, hex nuts, an acorn drop), painted and
//                                                    flaking; an old nest of twigs and moss stuffed in the crook above it, a dead cane caught on a rod
import { mk, item, over, step, shade, stepAt, block, bar, bolt, nut, ring, disc, path, cord, rod, bend, links, ceilEye, hook, board, flake, rustRun, rustSpot,
  weep, pane, leaf, cane, briarLeaf, frond, scrawl, lathe, Img, H, idx, cl, LX, LY, OL, PW, GZ, TC, BRI, BRS, I, RU, BZ, GD, WD, BK, LF, GR, ST, DP, MO,
  VG, FS, EA, CR, LM, IC, MS, NT, RB, RG, DT, BN, FB, RT, LE, HR, SH, E, Z } from './_scenery_kit2.mjs';

const GG = E.glassG;

// ------------------------------------------------------------ sc_fern_basket
// a ceiling eye, a chain to a ring, three chains to the rim of a hemispherical wire basket; the moss lining shows between the wires (darker
// toward its foot and its shadowed west side); a sword fern in it, long narrow pinnate fronds arching up and over, the longest hanging past the basket
const fernBasket = () => mk(46, 82, (img) => { const cx = 23, ry = 47, rw = 15, bh = 15;
  const fr = (pts, s, b = 3, p = 3) => frond(img, pts, { p, gap: 2, R: GR, b, seed: s });
  // fronds behind the chains
  fr([[cx - 2, ry - 1], [cx - 5, ry - 9], [cx - 10, ry - 14], [cx - 16, ry - 14], [cx - 20, ry - 9]], 1, 2, 4);
  fr([[cx + 2, ry - 1], [cx + 6, ry - 12], [cx + 11, ry - 17], [cx + 16, ry - 17]], 2, 2, 4);
  // the chains
  ceilEye(img, cx); links(img, [[cx, 9], [cx, 24]], { sp: 4.5 }); ring(img, cx, 27.5, 1.2, 2.8, I, 3);
  links(img, [[cx - 2, 30], [cx - rw + 2, ry - 2]], { sp: 4.2, ph: 1 }); links(img, [[cx + 2, 30], [cx + rw - 2, ry - 2]], { sp: 4.2, ph: 1 });
  // the basket: moss in clumps behind the wires
  const hwAt = (y) => rw * Math.sqrt(Math.max(0, 1 - ((y - ry) / bh) ** 2));
  for (let y = ry - 2; y <= ry + bh; y++) { const hw = y < ry ? rw - 0.5 : hwAt(y);
    for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / Math.max(1, hw), v = (y - ry) / bh, m = H(x >> 1, (y + 1) >> 1, 5);
      let c = m > 0.62 ? GR[1] : m > 0.3 ? RB[1] : RB[2]; if (u > 0.4 && v < 0.6) c = m > 0.7 ? GR[2] : m > 0.35 ? RB[2] : RB[1]; if (u < -0.55 || v > 0.72) c = m > 0.5 ? RB[0] : GR[0]; img.px(x, y, c); } }
  // the wires: ribs meeting under it, two hoops, and the rim (its back arc and its front arc)
  for (const th of [-1.15, -0.6, 0, 0.6, 1.15]) for (let y = ry; y <= ry + bh; y++) { const x = Math.round(cx - 0.5 + hwAt(y) * Math.sin(th)); img.px(x, y, th > 0.3 ? I[4] : I[3]); }
  for (const v of [0.38, 0.72]) { const y0 = ry + bh * v, hw = hwAt(Math.round(y0)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; img.px(x, Math.round(y0 + 1.6 * Math.sqrt(Math.max(0, 1 - u * u))), u > 0.3 ? I[4] : I[3]); } }
  for (let x = cx - rw; x < cx + rw; x++) { const u = (x + 0.5 - cx) / rw, s = Math.sqrt(Math.max(0, 1 - u * u)); img.px(x, Math.round(ry - 2 - 0.6 * s), u > 0.2 ? I[3] : I[2]); img.px(x, Math.round(ry + 1.2 * s), u > 0.25 ? I[4] : I[3]); img.px(x, Math.round(ry + 1.2 * s) + 1, I[2]); }
  // the fronds over the rim: one long one hanging past the basket on the west, a shorter one on the east, arching ones, one stuck out level
  fr([[cx - 6, ry - 1], [cx - 13, ry], [cx - 18, ry + 7], [cx - 20, ry + 18], [cx - 19, ry + 28], [cx - 16, ry + 32]], 3, 3, 5);
  fr([[cx + 6, ry - 1], [cx + 13, ry + 2], [cx + 17, ry + 10], [cx + 17, ry + 19], [cx + 15, ry + 23]], 4, 3, 5);
  fr([[cx - 1, ry - 1], [cx - 4, ry - 10], [cx - 10, ry - 17], [cx - 16, ry - 18], [cx - 20, ry - 14]], 5, 3, 4);
  fr([[cx + 1, ry - 1], [cx + 8, ry - 7], [cx + 15, ry - 9], [cx + 20, ry - 6], [cx + 22, ry]], 6, 3, 5);
  fr([[cx - 3, ry], [cx - 9, ry + 4], [cx - 12, ry + 11], [cx - 12, ry + 16]], 7, 2, 4);
  return []; });

// ------------------------------------------------------------ sc_hung_pan
// a ceiling eye and a chain to a ring; three flat straps scrolled at the shoulder down to an iron hoop round a terracotta pan (seen from below:
// no soil); a striped tradescantia trailing over the rim (silver-striped leaves, purple below), its stems hanging and their tips turning up
const hungPan = () => mk(48, 88, (img) => { const cx = 24, py = 50;
  const tl = (x, y, dx, dy) => { const L = Math.hypot(dx, dy) || 1; leaf(img, x, y, dx, dy, 5.2, 1.9, GR, 2, { rib: false, put: (X, Y, c) => img.px(X, Y, c === GR[4] ? GR[3] : c === GR[1] ? SH[1] : c) }); img.px(Math.round(x + dx / L * 2.6 + 0.2), Math.round(y + dy / L * 2.6), MS[2]); img.px(Math.round(x + dx / L * 3.6 + 0.2), Math.round(y + dy / L * 3.6), MS[1]); };
  const stem = (pts, s) => { const P = cord(img, pts, { w: 1, R: SH, b: 1 }), L = P[P.length - 1][2]; let k = 0;
    for (let s0 = 3; s0 < L - 2; s0 += 4.6, k++) { const p = P.find((q) => q[2] >= s0); if (!p) break; const [x, y, , tx, ty] = p, sg = k % 2 ? 1 : -1; tl(x, y, -ty * sg * 0.9 + tx * 0.55, tx * sg * 0.9 + ty * 0.55); }
    const [x, y, , tx, ty] = P[P.length - 1]; tl(x, y, tx, ty); };
  // stems behind the pan
  stem([[cx - 6, py], [cx - 9, py + 4], [cx - 10, py + 14], [cx - 9, py + 22], [cx - 6, py + 25], [cx - 5, py + 21]], 1);
  stem([[cx + 5, py], [cx + 8, py + 5], [cx + 9, py + 16], [cx + 11, py + 27], [cx + 14, py + 30], [cx + 15, py + 26]], 2);
  // the chain, the ring and the straps with their scrolls
  ceilEye(img, cx); links(img, [[cx, 9], [cx, 27]]); ring(img, cx, 30, 1.2, 2.8, I, 3);
  for (const sg of [-1, 1]) { cord(img, [[cx + sg, 32], [cx + sg * 5, 36], [cx + sg * 11, 42], [cx + sg * 15, py + 4]], { w: 2, R: I, b: 2 }); ring(img, cx + sg * 6.5 + (sg > 0 ? 1 : 0), 40.5, 0.9, 2.4, I, 2); }
  cord(img, [[cx, 32], [cx, py + 4]], { w: 2, R: I, b: 2 });
  // the pan: a thick rim, a shallow tapering body, its underside's dark edge; salts on the shadowed side
  lathe(img, cx, py, [[0, 15], [2, 15], [3, 13.5], [9, 11.5], [10, 10.5]], TC, 2);
  for (let x = cx - 15; x < cx + 15; x++) { img.px(x, py, x > cx + 3 ? TC[4] : TC[3]); img.px(x, py + 2, step(img.get(x, py + 2), -1)); }
  for (const [x, y] of [[cx - 9, py + 4], [cx - 8, py + 5], [cx - 10, py + 6], [cx - 6, py + 8], [cx - 5, py + 8]]) img.px(x, y, LM[0]);
  // the hoop round the pan under its rim (its front arc)
  for (let x = cx - 14; x < cx + 14; x++) { const u = (x + 0.5 - cx) / 14, y = py + 4 + Math.round(1.4 * Math.sqrt(Math.max(0, 1 - u * u))); img.px(x, y, u > 0.25 ? I[4] : I[3]); img.px(x, y + 1, I[1]); }
  // stems over the rim in front, the longest down the lit side
  stem([[cx - 10, py], [cx - 15, py + 2], [cx - 18, py + 10], [cx - 19, py + 21], [cx - 21, py + 30], [cx - 23, py + 33], [cx - 23, py + 29]], 3);
  stem([[cx + 10, py], [cx + 16, py + 3], [cx + 19, py + 12], [cx + 19, py + 23], [cx + 21, py + 28], [cx + 22, py + 24]], 4);
  stem([[cx - 2, py], [cx - 5, py + 6], [cx - 4, py + 15], [cx - 1, py + 19], [cx, py + 16]], 5);
  stem([[cx + 13, py], [cx + 19, py - 3], [cx + 22, py + 2]], 6);
  stem([[cx - 13, py], [cx - 19, py - 2], [cx - 22, py + 2]], 7);
  return []; });

// ------------------------------------------------------------ sc_briar_bar
// a cast cleat on the top row (the purlin's), a glazing bar still bolted to it hanging aslant out of the roof, snapped at its foot (bare
// splintered deal), a shard of glass still in its putty; briar canes coming down through the gap, over and under the bar, looping and curling
// back up at their tips, dark leaves, two dull hips high up
const briarBar = () => mk(60, 58, (img) => {
  // a cane behind the bar
  const Pb = cane(img, [[45, 0], [48, 9], [52, 19], [53, 29], [50, 37], [46, 39], [43, 35], [44, 30]], { w: 2, seed: 4 });
  // the cleat
  block(img, 5, 0, 17, 3, I, 2, { hi: 1 }); bolt(img, 7, 0, I, 3); bolt(img, 18, 0, I, 3); block(img, 11, 3, 5, 6, I, 2, {}); bolt(img, 12, 5, I, 3);
  // a corner of the roof's frame torn out: the glazing bar from the cleat and a cross rail from it, both painted deal, the glass still in the angle
  // between them (its broken edge jagged), a putty bead along both; the bar snapped at its foot and the rail short, bare splintered wood
  const A = cane(img, [[33, 0], [31, 8], [29, 18], [26, 30], [22, 39], [17, 45], [12, 46], [9, 42], [10, 37]], { w: 3, seed: 1, gap: 6 });
  const sq = (x0, y0, x1, y1) => rod(img, x0, y0, x1, y1, 4, PW, 2, { put: (X, Y, t, u) => img.px(X, Y, u < 0.25 ? PW[1] : u < 0.5 ? PW[2] : u < 0.75 ? PW[3] : PW[4]) });
  const gl = (x, y) => { const a = (x + 0.5 - 23) + (y + 0.5 - 16), c = (y + 0.5 - 16) - (x + 0.5 - 23); return a > -1 && c > 1 && a < 15 + (H(x, y >> 1, 3) > 0.5 ? 1 : 0) && c < 13 - ((x + y) % 5 === 0 ? 2 : 0); };
  pane(img, 10, 14, 26, 18, { seed: 5, test: (x, y) => gl(x, y), runs: 1, noAlgae: true });
  for (let k = 0; k < 9; k++) { over(img, 24 - k, 18 + k, LM[0]); over(img, 25 + k, 18 + k, LM[0]); }
  const bx0 = 13, by0 = 6, bx1 = 36, by1 = 29; sq(bx0, by0, bx1, by1); sq(23, 16, 12, 27);
  for (const [x0, y0, dx] of [[bx1, by1, 1], [12, 27, -1]]) for (let k = 0; k < 4; k++) for (let j = 0; j < [3, 1, 4, 2][k]; j++) img.px(x0 - 1 + k * dx * 0 + (dx > 0 ? k : -k) + Math.round(j * 0.6 * dx), y0 + 1 + j - (dx > 0 ? 0 : k), j === 0 ? WD[2] : WD[k % 2 ? 1 : 3]);
  flake(img, bx0, by0, bx1 - bx0 + 3, by1 - by0 + 3, 4, 0.35); flake(img, 10, 15, 14, 14, 7, 0.3);
  // the briar: the thick cane through the gap and round under the bar, a thin one over it, a dead one stiff and short
  const B = cane(img, [[54, 0], [45, 8], [39, 16], [37, 26], [39, 36], [42, 44], [46, 48], [49, 45], [48, 40]], { w: 2, seed: 2 });
  cane(img, [[26, 0], [22, 5], [17, 8], [14, 13]], { w: 2, seed: 3, dead: true, thorns: true });
  const at = (P, s) => P.find((q) => q[2] >= s) || P[P.length - 1];
  for (const [P, s, dx, dy, five] of [[A, 7, 1, 0.4, true], [A, 16, -1, 0.2, false], [A, 25, 1, 0.5, true], [A, 34, -1, -0.2, false], [A, 43, 0.6, 0.8, false], [B, 9, -1, 0.5, true], [B, 19, 1, 0.3, false], [B, 30, 1, -0.2, true], [B, 41, -0.8, 0.6, false], [Pb, 14, 1, 0.2, false], [Pb, 26, 1, 0.6, true]]) { const [x, y] = at(P, s); briarLeaf(img, x, y, dx, dy, { five, b: 2 }); }
  // two hips on short spurs high up
  for (const [x, y] of [[30, 6], [43, 12]]) { img.px(x, y - 1, BRI[1]); img.px(x, y, RT[1]); img.px(x + 1, y, RT[2]); img.px(x, y + 1, RT[0]); img.px(x + 1, y + 1, RT[1]); img.px(x, y + 2, BK[1]); img.px(x + 1, y + 2, BK[2]); }
  return []; });

// ------------------------------------------------------------ sc_rise_lamp
// a ceiling plate and two pulley blocks; the chain runs over both wheels, down one side to the lamp and down the other to its counterweight, a
// small bronze bell (the bell device). The lamp: a smoke dish, a dim green glass shade, a brass rim, the chimney under it with the flame low in it
// (flames), a pierced gallery, a brass font in a ring with two side rods up to the shade rim, a round knop (nothing points down)
const riseLamp = () => mk(46, 84, (img) => { const cx = 13, wx = 36;
  // the chain over the wheels (behind the blocks' front straps)
  links(img, [[16, 5.5], [33, 5.5]], { sp: 4.2 }); links(img, [[12.8, 9], [12.8, 38]], { sp: 4.5, ph: 1 }); links(img, [[36.2, 9], [36.2, 29]], { sp: 4.5 });
  block(img, 8, 0, 32, 3, I, 2, { hi: 1 }); bolt(img, 10, 0, I, 3); bolt(img, 36, 0, I, 3);
  for (const px of [16.5, 32.5]) { ring(img, px, 9.5, 1.6, 3.9, I, 3); block(img, Math.floor(px) - 1, 3, 2, 7, I, 2, { hi: 0 }); bolt(img, Math.floor(px) - 1, 9, BRS, 3); }
  // the counterweight: a little bell on a loop, a bead round its waist, its mouth dark
  ring(img, wx, 31, 0.8, 2.1, BRS, 2);
  lathe(img, wx, 33, [[0, 1.6], [1, 2.6], [3, 3.4], [6, 3.9], [8, 4.8], [10, 6], [11, 6.5], [12, 6.5]], BRS, 2);
  for (let x = wx - 6; x < wx + 6; x++) { img.px(x, 45, BRS[0]); } for (let x = wx - 4; x < wx + 4; x++) img.px(x, 41, x > wx ? BRS[4] : BRS[3]);
  // the lamp: ring, smoke dish, the chimney's top
  ring(img, cx, 39.5, 0.8, 2.1, I, 3); lathe(img, cx, 41, [[0, 1.5], [1, 3.5], [2, 4.5]], BRS, 2);
  lathe(img, cx, 44, [[0, 1.5], [2, 1.5]], GZ, 2);
  // the shade: a shallow cone of dim green glass, the lit slope with a moon line, the far side dark; a brass rim
  for (let y = 46; y <= 57; y++) { const f = (y - 46) / 11, hw = 3 + 9.5 * Math.sqrt(f), x0 = Math.round(cx - hw), x1 = Math.round(cx + hw) - 1;
    for (let x = x0; x <= x1; x++) { const u = (x - x0 + 0.5) / (x1 - x0 + 1); let t = 2 + (u > 0.7 ? 1 : u < 0.28 ? -1 : 0) - (f > 0.8 ? 1 : 0); img.px(x, y, GZ[cl(t, 0, 4)]); }
    if (y > 47) img.px(x1, y, y < 53 ? GZ[5] : GZ[4]); }
  for (let x = cx - 12; x <= cx + 12; x++) { img.px(x, 57, x > cx + 4 ? BRS[4] : BRS[3]); img.px(x, 58, BRS[1]); }
  // the chimney under the shade, warm round the flame; the gallery and the font in its ring
  for (let y = 59; y <= 65; y++) { const hw = y >= 61 && y <= 64 ? 2.5 : 1.5, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw) - 1;
    for (let x = x0; x <= x1; x++) img.px(x, y, x === x0 ? GZ[1] : x === x1 ? GZ[5] : (y >= 61 && y <= 63 ? GG[1] : GZ[3])); }
  for (let x = cx - 3; x < cx + 3; x++) { img.px(x, 66, (x & 1) ? BRS[4] : BRS[1]); img.px(x, 67, BRS[3]); }
  lathe(img, cx, 68, [[0, 4], [2, 6.5], [5, 7], [7, 6], [9, 3.5]], BRS, 2);
  for (let x = cx - 7; x < cx + 7; x++) { img.px(x, 71, x > cx + 2 ? I[4] : I[3]); }
  for (const sx of [cx - 8, cx + 7]) for (let y = 59; y <= 71; y++) img.px(sx, y, sx > cx ? I[4] : I[2]);
  lathe(img, cx, 78, [[0, 1.6], [1, 2.2], [2, 1.6]], BRS, 2);
  return [[cx, 62]]; });

// ------------------------------------------------------------ sc_pipe_loop
// the heating main out of the vault: two legs into cast ceiling plates, bent into an expansion loop; the loop's foot on two roller hangers;
// white marker rings painted on the legs; a socket on the foot weeping lime and dripping
const pipeLoop = () => mk(64, 68, (img) => { const d = 5, xl = 9, xr = 54, yb = 52, r = 9;
  // the hanger rods (behind the pipe)
  const hx = [23, 40]; for (const x of hx) for (let y = 0; y < yb - 4; y++) { img.px(x, y, I[2]); img.px(x + 1, y, I[3]); }
  // the main
  rod(img, xl, 0, xl, yb - r, d, I, 2, { collars: [16] }); bend(img, xl + r, yb - r, r, Math.PI, Math.PI / 2, d, I, 2);
  rod(img, xl + r, yb, xr - r, yb, d, I, 2, { collars: [14] }); bend(img, xr - r, yb - r, r, Math.PI / 2, 0, d, I, 2); rod(img, xr, yb - r, xr, 0, d, I, 2, { collars: [24] });
  for (const x of [xl, xr]) { block(img, x - 5, 0, 11, 2, I, 2, { hi: 1 }); bolt(img, x - 4, 0, I, 3); bolt(img, x + 3, 0, I, 3); }
  // painted marker rings, chipped
  for (const [x, y] of [[xl, 28], [xr, 34]]) for (let j = 0; j < 2; j++) for (let i = -2; i <= 2; i++) if (!(j === 1 && i === -1)) img.px(x + i, y + j, PW[i > 0 ? 4 : i < -1 ? 2 : 3]);
  // rust under the collars and along the foot's underside
  rustRun(img, xl - 1, 19, 6); rustRun(img, xr + 1, 27, 5); for (const x of [20, 31, 45]) rustSpot(img, x, yb + 1);
  // the roller hangers: a stirrup round the pipe, a roller under it
  for (const x of hx) { for (let i = -3; i <= 4; i++) img.px(x + i, yb - 4, i > 1 ? I[4] : I[3]); for (let y = yb - 3; y <= yb + 5; y++) { img.px(x - 3, y, I[2]); img.px(x + 4, y, I[3]); }
    disc(img, x + 0.5, yb + 4, 2.2, I, 2); img.px(x, yb + 4, I[4]); }
  // the weeping socket: lime crust round its lower lip, a run of lime, a drip forming and one falling
  const sx = xl + r + 14; for (const i of [-1, 0, 1, 2]) img.px(sx + i, yb + 3, i === 2 ? LM[0] : LM[1]); img.px(sx - 1, yb + 2, LM[0]);
  img.px(sx, yb + 4, IC[2]); img.px(sx, yb + 5, IC[3]); img.px(sx + 1, yb + 4, IC[1]);
  img.px(sx, yb + 10, IC[2]); img.px(sx, yb + 11, IC[3]);
  return []; });

// ------------------------------------------------------------ sc_seedling_shelf
// a plank slung on four iron rods from eyes in the roof (the back pair a little in, darker), nutted under it; on it a seed pan of pricked-out
// seedlings with a label stick, three thumb pots (one seedling leggy and flopped over), a second pan with a pane laid on it to keep the damp in
const seedlingShelf = () => mk(64, 54, (img) => { const sy = 44;
  for (const x of [9, 54]) { block(img, x - 2, 0, 5, 2, I, 2, { hi: 1 }); for (let y = 2; y < sy; y++) img.px(x, y, I[2]); }
  for (const x of [5, 58]) { block(img, x - 2, 0, 5, 2, I, 2, { hi: 1 }); for (let y = 2; y < sy; y++) img.px(x, y, x > 30 ? I[4] : I[3]); }
  // a seedling: a stem and two seed leaves (or four true leaves), lit on the right
  const sdl = (x, base, h, big) => { for (let j = 1; j <= h; j++) img.px(x, base - j, GR[2]); const t = base - h; img.px(x - 1, t, GR[2]); img.px(x + 1, t, GR[4]); img.px(x - 1, t - 1, GR[1]); img.px(x + 1, t - 1, GR[3]);
    if (big) { img.px(x - 2, t + 1, GR[1]); img.px(x + 2, t + 1, GR[3]); img.px(x, t - 1, GR[3]); img.px(x, t - 2, GR[2]); } };
  // the seed pan
  const pan = (x0, w, h, seed) => { for (let y = sy - h; y < sy; y++) for (let x = x0; x < x0 + w; x++) { const top = y === sy - h, u = (x - x0 + 0.5) / w; img.px(x, y, TC[cl(2 + (top ? 1 : 0) + (u > 0.75 ? 1 : u < 0.15 ? -1 : 0) - (y === sy - 1 ? 1 : 0), 0, 5)]); } };
  for (let k = 0; k < 6; k++) sdl(7 + k * 3, sy - 6, 1 + Math.floor(H(k, 1, 4) * 3), false);
  pan(5, 19, 6, 1); for (const [x, y] of [[7, 40], [8, 41], [11, 42]]) img.px(x, y, LM[0]);
  for (let y = 31; y < sy - 4; y++) { img.px(20, y, y < 33 ? CR[1] : WD[4]); img.px(21, y, y < 33 ? CR[2] : WD[5]); } scrawl(img, 20, 33, 2, 3, 2, WD[2], WD[3]);
  // three thumb pots
  for (const [k, x] of [[0, 28], [1, 35], [2, 42]]) { if (k === 0) sdl(x, sy - 6, 4, true); if (k === 1) { sdl(x - 1, sy - 6, 2, false); sdl(x + 1, sy - 6, 3, false); }
    if (k === 2) { for (const [dx, dy] of [[0, -7], [0, -8], [1, -9], [2, -10], [3, -10], [4, -9]]) img.px(x + dx, sy + dy, GR[2]); img.px(x + 4, sy - 8, GR[3]); img.px(x + 5, sy - 8, GR[2]); img.px(x + 5, sy - 9, GR[4]); }
    lathe(img, x + 0.5, sy - 6, [[0, 3.2], [1, 3.2], [2, 2.7], [5, 2.2]], TC, 2); }
  // the second pan with its pane laid on it
  pan(47, 13, 5, 2); for (let x = 46; x <= 60; x++) { img.px(x, sy - 6, x > 54 ? GZ[5] : GZ[3]); img.px(x, sy - 7, x > 56 ? GZ[6] : GZ[4]); }
  // the plank, its underside, the rods' nuts
  board(img, 2, sy, 60, 4, WD, 2, { seed: 6 }); for (let x = 3; x < 61; x++) img.px(x, sy + 4, WD[1]);
  for (const x of [5, 58]) nut(img, x - 1, sy + 4, I, 3);
  return []; });

// ------------------------------------------------------------ sc_tie_boss
// two tie-rods down out of the vault's corners and a king rod meeting at a cast ring boss: a solid round boss with a raised moulded ring on its face,
// four cast ribs and a hex bolt head through the middle (no piercing), four eyes cast on its edge (the three rods' and one under it for the acorn drop), each rod's end through its
// eye under a hex nut; painted, flaking, a rust run. An old nest of twigs, straw and moss sits BESIDE it, in the crook of the east rod; a dead briar
// cane caught round the west rod
const tieBoss = () => mk(60, 50, (img) => { const cx = 26, cy = 24, EYE = 8.4;
  const eye = (a) => [cx + Math.cos(a) * EYE, cy + Math.sin(a) * EYE], aNW = -Math.PI * 0.75, aNE = -Math.PI * 0.27, aN = -Math.PI / 2, aS = Math.PI / 2;
  const [wx, wy] = eye(aNW), [ex, ey] = eye(aNE), [nx0, ny0] = eye(aN);
  rod(img, 1, 0, wx, wy, 3, PW, 2); rod(img, 59, 0, ex, ey, 3, PW, 2); rod(img, nx0, 0, nx0, ny0, 3, PW, 2);
  // the four eyes on the boss's edge, then the boss over their roots
  for (const a of [aNW, aNE, aN, aS]) { const [x, y] = eye(a); disc(img, x, y, 2.8, PW, 1); }
  disc(img, cx, cy, 7, PW, 2, { rim: 1.5 }); ring(img, cx, cy, 4.2, 5.4, PW, 3);
  // its face: four cast ribs from the middle out toward the eyes, a hex bolt head through the middle
  for (const a of [-Math.PI * 0.75, -Math.PI * 0.27, -Math.PI / 2, Math.PI / 2]) for (let r = 1.5; r < 4.2; r += 0.5) { const X = Math.round(cx + Math.cos(a) * r - 0.5), Y = Math.round(cy + Math.sin(a) * r - 0.5); img.px(X, Y, PW[3]); }
  nut(img, cx - 2, cy - 2, PW, 3); img.px(cx - 1, cy + 1, PW[1]);
  // each rod's nut on its eye
  for (const a of [aNW, aNE, aN]) { const [x, y] = eye(a); nut(img, Math.round(x - 1.5), Math.round(y - 1.5), PW, 3); }
  // the acorn drop from the south eye: its cup and the nut
  const [sx, sy] = eye(aS); lathe(img, sx, sy + 2, [[0, 1.4], [1, 2.6], [2, 2.2], [3, 3], [5, 3.2], [7, 2.4], [8, 1.2]], PW, 2);
  for (let x = Math.round(sx) - 3; x <= Math.round(sx) + 2; x++) img.px(x, Math.round(sy) + 4, PW[x > sx ? 3 : 1]);
  flake(img, cx - 9, cy - 9, 19, 20, 6, 0.32); flake(img, 0, 0, 60, 18, 9, 0.18); rustRun(img, cx + 3, cy + 5, 6);
  // the nest beside it, in the crook of the east rod: a dark mass, twigs laid round it, straw ends, moss
  const nx = 46, ny = 10;
  for (let y = ny - 4; y <= ny + 4; y++) for (let x = nx - 8; x <= nx + 8; x++) { const e = ((x + 0.5 - nx) / 8) ** 2 + ((y + 0.5 - ny) / 4.5) ** 2; if (e > 1) continue; img.px(x, y, H(x >> 1, y, 7) > 0.5 ? BK[0] : RG[1]); }
  for (let k = 0; k < 26; k++) { const a = (H(k, 1, 3) - 0.5) * 1.1 + (k % 5 === 0 ? 0.5 : 0), L = 4 + Math.floor(H(k, 2, 3) * 5), x0 = nx - 8 + H(k, 3, 3) * 14 - L / 2 * Math.cos(a) + 2, y0 = ny - 4 + H(k, 4, 3) * 8;
    const c = [BK[2], BK[3], RG[2], RG[3], RB[2], BK[1]][Math.floor(H(k, 5, 3) * 6)];
    for (let q = 0; q < L; q++) { const X = Math.round(x0 + Math.cos(a) * q), Y = Math.round(y0 + Math.sin(a) * q); if (((X + 0.5 - nx) / 9.5) ** 2 + ((Y + 0.5 - ny) / 5.5) ** 2 < 1) img.px(X, Y, c); } }
  for (const [x, y, l] of [[nx - 5, ny + 4, 3], [nx + 1, ny + 5, 2], [nx + 6, ny + 3, 4]]) for (let j = 0; j < l; j++) img.px(x + (j > 1 ? 1 : 0), y + j, RB[3]);
  for (const [x, y] of [[nx - 7, ny + 1], [nx - 6, ny + 2], [nx + 7, ny + 1], [nx + 8, ny + 1]]) img.px(x, y, GR[2]);
  // the dead cane on the west rod
  cane(img, [[3, 0], [6, 5], [10, 7], [12, 11], [13, 15], [11, 19], [9, 17]], { w: 2, seed: 5, dead: true });
  return []; });

export const ITEMS = [
  item('sc_fern_basket', 'A sword fern in a hemispherical wire basket lined with moss, on three chains from a ceiling eye, its long fronds arching up and over and hanging past the basket', 'ceil', fernBasket),
  item('sc_hung_pan', 'A terracotta pan in an iron hoop on three scrolled straps from a ring and chain, a striped tradescantia trailing over its rim, the stems hanging with their tips turned up', 'ceil', hungPan),
  item('sc_briar_bar', 'A glazing bar torn from the roof, still bolted to its purlin cleat and snapped at its foot, a shard of glass in its putty; briar canes come down through the gap, loop over it and curl back up', 'ceil', briarBar),
  item('sc_rise_lamp', 'A rise-and-fall paraffin lamp on a chain over two ceiling pulleys: a dim green glass shade, a brass font, the flame low in its chimney; its counterweight a little bronze bell (flames)', 'ceil', riseLamp),
  item('sc_pipe_loop', 'The heating main dropping out of the vault in an expansion loop on two roller hangers, painted marker rings on its legs, a socket on its foot weeping lime and dripping', 'ceil', pipeLoop),
  item('sc_seedling_shelf', 'A plank slung on four iron rods from the roof: a seed pan of pricked-out seedlings with a label stick, three thumb pots (one seedling leggy and flopped), a pan with a pane laid on it', 'ceil', seedlingShelf),
  item('sc_tie_boss', 'The cast ring boss where the roof\'s tie-rods meet: a moulded ring, ribs and a hex bolt head, four eyes on its edge, a hex nut on each rod end, an acorn drop, painted and flaking; an old nest of twigs and moss beside it in the crook of a rod, a dead briar cane caught on another', 'ceil', tieBoss),
];
