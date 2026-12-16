// Dukes' Row scenery: WALL pieces, second part (the roster is in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
import { mk, item, lift, over, block, bar, bolt, bead, shade, shift, path, spiral, line1, tube, blade, turned, ball, ring, flameS, candleCup,
  gScroll, beadRow, acanthus, acanthusL, rubbed, mossy, soot, H, idx, cl, OL, G, BZ, I, ST, LS, CR, LM, CP, GV, LF, GR, BK, WD, FS, GG, FL, CL, MO, MS, WT, PL, VG, HL,
  DP, WX, BN, RG, RB, RU, DT, FC } from './_scenery_kit2.mjs';
import { E } from './_scenery_kit2.mjs';
const IC = E.ice;

// ------------------------------------------------------------ sw_cartel_clock
// a cartel clock: a wall clock in an asymmetric case of gilt bronze, a big C-scroll down its west side and a small one with a leaf on its east, an
// acorn finial on a rocaille crest, a round enamel dial with a gilt bezel (hour marks, the hands stopped at ten past ten), a small arched glass
// below it showing the pendulum bob, and an acanthus drop for a foot
const cartelClock = () => mk(30, 50, (img) => { const cx = 15, dy = 18, r = 7;
  // the case behind the dial: a violin-shaped body of gilt bronze, narrowing to a waist over the pendulum glass, then to the drop
  const prof = [[7, 3], [9, 7], [11, 9.5], [14, 10.5], [20, 10.5], [24, 9], [27, 6], [29, 5], [32, 6], [36, 5.5], [39, 3.5], [41, 2]];
  turned(img, cx, prof, G, 1, { tone: (x, y) => (H(x >> 1, y >> 1, 4) > 0.8 ? -1 : 0) });
  // the crest: a rocaille shell and an acorn finial
  for (let k = -3; k <= 3; k++) { const a = -Math.PI / 2 + k * 0.32, len = 5.5 - Math.abs(k) * 0.4; tube(img, [[cx + Math.cos(a), 8 + Math.sin(a)], [cx + Math.cos(a) * len, 8 + Math.sin(a) * len]], { R: G, b: k > 0 ? 2 : 1, w: 1 }); }
  turned(img, cx, [[0, 0.6], [1, 1.6], [2, 2], [3, 1.6], [4, 1]], G, 2); for (let x = cx - 2; x < cx + 2; x++) img.px(x, 2, BZ[x >= cx ? 4 : 2]);
  // the scrolls: a big C down the west side, a smaller one on the east with a leaf
  gScroll(img, [[cx - 6, 8], [cx - 11, 12], [cx - 12, 19], [cx - 10, 26], [cx - 5, 29]], { b: 2, w: 2, v0: [2.2, 1], v1: [2, -1] });
  gScroll(img, [[cx + 7, 10], [cx + 10, 14], [cx + 10, 21], [cx + 8, 26]], { b: 2, w: 2, v0: [1.8, -1], v1: [1.8, 1] });
  acanthusL(img, [[cx + 9, 25], [cx + 12, 28], [cx + 13, 31]], 1.8, { lobes: 2 });
  // the dial: a gilt bezel, the enamel (lit upper right), hour marks, the hands at ten past ten
  ring(img, cx, dy, r - 0.6, r + 1.1, G, 2);
  for (let y = dy - r; y <= dy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const ddx = x + 0.5 - cx, ddy = y + 0.5 - dy, d = Math.hypot(ddx, ddy); if (d > r - 0.6) continue; const l = ddx * 0.6 - ddy * 0.8; img.px(x, y, CR[l > 2.5 ? 3 : l < -3.5 ? 1 : 2]); }
  for (let k = 0; k < 12; k++) { const a = k / 12 * 2 * Math.PI - Math.PI / 2, rr = r - 1.9, x = Math.round(cx - 0.5 + Math.cos(a) * rr), y = Math.round(dy - 0.5 + Math.sin(a) * rr); img.px(x, y, HL[k % 3 === 0 ? 1 : 3]); if (k % 3 === 0) img.px(x + (k === 3 ? -1 : k === 9 ? 1 : 0), y + (k === 0 ? 1 : k === 6 ? -1 : 0), HL[2]); }
  line1(img, [[cx - 0.5, dy - 0.5], [cx - 3.5, dy - 2]], () => HL[1]); line1(img, [[cx - 0.5, dy - 0.5], [cx + 3.6, dy - 3.4]], () => HL[1]); img.px(cx, dy, G[3]);
  // the pendulum glass: a small arched window with the bob behind it
  for (let y = 31; y < 37; y++) for (let x = cx - 2; x <= cx + 2; x++) { if (y === 31 && Math.abs(x - cx) === 2) continue; img.px(x, y, x === cx + 2 ? PL[2] : PL[1]); }
  img.px(cx, 31, CL[3]); img.px(cx - 1, 34, G[2]); img.px(cx, 34, G[3]); img.px(cx - 1, 35, G[1]); img.px(cx, 35, G[2]); img.px(cx - 1, 32, BZ[3]); img.px(cx - 1, 33, BZ[3]);
  for (let x = cx - 3; x <= cx + 3; x++) img.px(x, 37, G[x > cx ? 3 : 2]);
  // the acanthus drop
  acanthusL(img, [[cx, 38], [cx + 1, 42], [cx, 46], [cx - 1, 48]], 2.2, { lobes: 2.2 });
  rubbed(img, cx - 8, 9, 16, 22, 5, 3);
  return []; });

// ------------------------------------------------------------ sw_bust_console
// an ancestor in grey stone on a gilt console: a full-bottomed periwig in rows of tight curls framing a heavy face (blank eyes, the nose chipped),
// a lace jabot at the throat, a cloak knotted on one shoulder, a turned socle; the console a gilt scrolled bracket with an acanthus down its face,
// volutes at its shoulders and a curl at its foot. Dull stone, mid values: not a figure, a thing.
const bustConsole = () => mk(26, 50, (img) => { const cx = 13;
  const S = (t) => LM[cl(t, 0, 2)], Sd = (t) => (t <= 0 ? ST[2] : t === 1 ? LM[0] : S(t - 1));    // stone tones: 0 deep .. 3 lit
  // the console: a shelf with a gilt bead, the bracket tapering under it with its volutes and leaf
  for (let x = cx - 10; x <= cx + 10; x++) { img.px(x, 31, G[x > cx + 5 ? 3 : 2]); img.px(x, 32, G[1]); img.px(x, 33, G[x > cx + 6 ? 2 : 1]); img.px(x, 34, G[0]); }
  beadRow(img, cx - 9, cx + 9, 35, 3);
  for (let y = 37; y < 47; y++) { const hw = Math.round(7 - (y - 37) * 0.45); for (let x = cx - hw; x <= cx + hw; x++) img.px(x, y, G[x >= cx + hw - 1 ? 2 : x <= cx - hw ? 0 : 1]); }
  tube(img, spiral(cx - 6, 39.5, 2.6, Math.PI, 0.9, 1, 0.35), { R: G, b: 2, w0: 2, w1: 1 }); tube(img, spiral(cx + 6, 39.5, 2.6, 0, 0.9, -1, 0.35), { R: G, b: 2, w0: 2, w1: 1 });
  acanthusL(img, [[cx, 37], [cx + 0.5, 41], [cx, 45]], 2.4, { lobes: 2, base: true });
  tube(img, spiral(cx + 0.5, 47.5, 1.6, -Math.PI, 0.8, -1, 0.4), { R: G, b: 2, w0: 2, w1: 1 });
  // the socle
  turned(img, cx, [[27, 3.5], [28, 2.5], [29, 3], [30, 5]], LM, 1);
  // the shoulders and the cloak: broad, falling in folds, knotted on the east shoulder
  for (let y = 18; y < 27; y++) { const hw = 7 + (y - 18) * 0.35 - (y > 24 ? (y - 24) * 1.4 : 0); for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw), fold = Math.sin((x - cx) * 0.9 + (y - 18) * 0.5);
      let t = 1 + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) + (fold > 0.75 && y > 20 ? 1 : fold < -0.75 && y > 20 ? -1 : 0); if (y === 18) t += 1; img.px(x, y, Sd(t)); } }
  for (const [x, y] of [[cx + 5, 19], [cx + 6, 19], [cx + 5, 20], [cx + 6, 20]]) img.px(x, y, S(2)); img.px(cx + 4, 20, LM[0]); img.px(cx + 5, 21, LM[0]);
  // the jabot: a little cascade of lace at the throat
  for (let y = 16; y < 22; y++) { const hw = 1 + (y - 16) * 0.4; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) img.px(x, y, S((x + y) % 2 ? 2 : 1)); }
  // the periwig: a mass of tight curls in rows, parted on the crown, falling to the shoulders on both sides
  for (let y = 2; y < 21; y++) { const top = y < 5 ? 6 - (5 - y) * 1.7 : 8.5, hw = y > 16 ? 8.5 - (y - 16) * 0.3 : top; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) {
      const inFace = y >= 5 && y <= 15 && Math.abs(x + 0.5 - cx) <= 4.2 - (y > 13 ? (y - 13) * 0.6 : 0); if (inFace) continue; const cxl = ((x + (y >> 1)) % 3 + 3) % 3, cyl = y % 2;
      let t = (cxl === 0 ? 1 : cxl === 1 ? 2 : 0) + (x > cx + 3 ? 1 : x < cx - 4 ? -1 : 0) - (cyl ? 0 : 0); if (y === 2) t += 1; if (x === cx && y < 6) t = 0; img.px(x, y, Sd(t)); } }
  // the face: heavy brow, shaded west side, a lit east cheek, the nose (its tip chipped away), blank eyes, a set mouth, a double chin
  for (let y = 5; y <= 15; y++) for (let x = cx - 4; x <= cx + 4; x++) { if (Math.abs(x + 0.5 - cx) > 4.2 - (y > 13 ? (y - 13) * 0.6 : 0)) continue; const u = (x + 0.5 - cx) / 4.2;
    let t = 2 + (u > 0.45 ? 1 : u < -0.4 ? -1 : 0); if (y === 8) t -= 1; if (y === 14) t -= 1; img.px(x, y, Sd(t)); }
  for (const x of [cx - 3, cx - 2, cx + 1, cx + 2]) img.px(x, 9, Sd(1)); img.px(cx + 2, 9, Sd(2));
  for (let y = 9; y < 13; y++) { img.px(cx, y, Sd(3)); img.px(cx - 1, y, Sd(1)); } img.px(cx, 12, ST[3]); img.px(cx + 1, 12, Sd(2));
  img.px(cx - 1, 13, Sd(0)); img.px(cx, 13, Sd(1)); img.px(cx + 1, 13, Sd(1));
  // moss on the west shoulder, a lichen stain on the wig
  mossy(img, cx - 7, 18, 4, 2); over(img, cx - 6, 6, VG[1]); over(img, cx - 5, 6, VG[2]); over(img, cx - 6, 7, VG[1]);
  return []; });

// ------------------------------------------------------------ sw_dolphin_spout
// a garden wall fountain: a lead dolphin, head down (a bulging brow, a round eye, an open mouth), its scaled body arching up and over into a curled
// tail, gilt left on its fins; a thin thread of water falls from its mouth into a stone scallop basin on a corbel, the water lying level at the rim
// with one cold sheen row; green weed where it overflows the lip
const dolphinSpout = () => mk(36, 60, (img) => {
  // the basin: a scallop shell seen from the front, its ribs fanning from the hinge to a scalloped lip, the water level at its rim
  const bx = 17, by0 = 43, bw = 13, bh = 11;
  for (let y = by0; y <= by0 + bh; y++) { const v = (y - by0) / bh, hw = bw * Math.sqrt(Math.max(0, 1 - v * v * 0.95)); for (let x = Math.round(bx - hw); x <= Math.round(bx + hw); x++) {
      const a = Math.atan2(x + 0.5 - bx, by0 + bh + 2 - y), rib = Math.cos(a * 11), u = (x + 0.5 - bx) / (hw + 0.5); let t = 4 + (rib > 0.55 ? 1 : rib < -0.55 ? -1 : 0) + (u > 0.55 ? 1 : u < -0.6 ? -1 : 0) - (v > 0.8 ? 1 : 0); img.px(x, y, LS[cl(t, 2, 6)]); } }
  for (let x = bx - bw; x <= bx + bw; x++) { const k = Math.cos((x - bx) * 11 / bw * 0.75); img.px(x, by0, LS[k > 0.3 ? 6 : 5]); }
  for (let x = bx - bw + 1; x <= bx + bw - 1; x++) img.px(x, by0 - 1, x % 5 === 2 || x % 5 === 3 ? IC[3] : WT[3]);                                         // the water at the rim, level
  // weed and a green stain where it overflows the lip on the west, and drips
  for (let y = by0 + 1; y < by0 + 8; y++) { over(img, bx - 9, y, y % 3 ? GR[2] : LF[3]); over(img, bx - 8, y, y < by0 + 5 ? GR[3] : GR[2]); } over(img, bx - 10, by0 + 1, GR[2]);
  // the corbel under the hinge
  for (let y = by0 + bh + 1; y < by0 + bh + 5; y++) { const hw = 4 - (y - by0 - bh - 1); for (let x = bx - hw; x <= bx + hw; x++) img.px(x, y, LS[x >= bx + hw ? 5 : x === bx - hw ? 2 : 4]); }
  // the dolphin: body from behind the head arching up and over to the tail, tapering, lit along its upper right
  const body = [[12, 28], [12, 21], [14, 14], [19, 9], [25, 8], [28, 11], [27, 15], [24, 15]];
  tube(img, body, { R: I, b: 2, w0: 8, w1: 2 });
  // scales: little arcs in a darker tone along the body's middle
  const P = path(body, 1); P.forEach(([x, y, s, tx, ty], i) => { if (i % 3 || i < 3 || i > P.length - 6) return; const nx = -ty, ny = tx; over(img, Math.round(x + nx), Math.round(y + ny), I[1]); over(img, Math.round(x + nx + tx), Math.round(y + ny + ty), I[1]); });
  // the tail fin: two gilt lobes spreading at the end of the curl
  acanthusL(img, [[24, 15], [21, 13], [18, 14]], 2, { lobes: 2.5 }); acanthusL(img, [[24, 15], [22, 18], [19, 20]], 1.8, { lobes: 2.5 });
  // the head: a big rounded brow, an open mouth at the bottom facing down and east, a round eye under a heavy brow, gill fin
  for (let y = 25; y < 38; y++) for (let x = 6; x < 22; x++) { const u = (x + 0.5 - 13) / 7, v = (y + 0.5 - 31) / 6.5; if (u * u + v * v > 1) continue; const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * 0.6 - v * 0.8 + nz * 0.5;
    img.px(x, y, I[l > 0.85 ? 4 : l > 0.45 ? 3 : l > 0 ? 2 : 1]); }
  for (let y = 35; y < 39; y++) for (let x = 12; x < 19; x++) { const d = Math.hypot((x + 0.5 - 15.5) / 3.2, (y + 0.5 - 37) / 2); if (d < 1) img.px(x, y, d < 0.6 ? HL[0] : I[1]); }       // the mouth
  for (let x = 12; x <= 19; x++) img.px(x, 35, x > 16 ? I[4] : I[3]); img.px(19, 36, I[3]); img.px(19, 37, I[2]); img.px(12, 37, I[1]);
  img.px(15, 30, HL[0]); img.px(16, 30, HL[0]); img.px(15, 29, I[1]); img.px(16, 29, I[4]); img.px(17, 29, I[3]); for (const x of [14, 15, 16, 17, 18]) img.px(x, 28, I[x > 15 ? 4 : 3]);     // the eye and its brow
  acanthusL(img, [[10, 32], [6, 34], [4, 37]], 1.8, { lobes: 2 });                                                                                          // the gill fin, gilt
  // lead bloom: pale oxide in patches where the rain sits
  for (const [x, y] of [[13, 19], [20, 10], [9, 27]]) { over(img, x, y, LM[2]); over(img, x + 1, y, LM[1]); over(img, x, y + 1, LM[1]); }
  return []; }, (img) => {
  // the thread of water from the mouth to the basin: two px, falling in a slight arc, a splash ring at the rim
  for (let y = 38; y < 42; y++) { const x = 16 + Math.round((y - 38) * 0.3); img.px(x, y, IC[3]); img.px(x + 1, y, IC[5]); }
  for (const [x, y, c] of [[15, 41, IC[4]], [19, 41, IC[4]], [14, 42, IC[3]], [20, 42, IC[3]]]) img.px(x, y, c);
  });

// ------------------------------------------------------------ sw_fire_mark
// a fire-insurance mark: the cast-lead plaque an insurer nails high on a house it covers, so its own firemen know it. An oval, its rolled rim gilt and
// worn to the lead, the field painted black, a raised gilt sun in splendour, the policy number below; two nails, rust weeping from the lower one
const fireMark = () => mk(18, 24, (img) => { const cx = 9, cy = 11.5, rx = 7.5, ry = 10;
  for (let y = 0; y < 24; y++) for (let x = 0; x < 18; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = Math.sqrt(u * u + v * v); if (d > 1) continue; const l = u * 0.6 - v * 0.8;
    let c; if (d > 0.8) { const worn = H(x >> 1, y >> 1, 7) > 0.55; c = worn ? I[l > 0.2 ? 4 : l < -0.3 ? 2 : 3] : G[l > 0.35 ? 3 : l < -0.3 ? 1 : 2]; if (d > 0.93) c = l > 0.2 ? (worn ? I[3] : G[2]) : I[1]; }
    else c = BK[l > 0.3 ? 2 : 1]; img.px(x, y, c); }
  // the sun: a raised disc with eight rays, straight and wavy by turns
  for (let k = 0; k < 8; k++) { const a = k / 8 * 2 * Math.PI, len = k % 2 ? 4.2 : 5.2; line1(img, [[cx - 0.5 + Math.cos(a) * 2.5, 8.5 + Math.sin(a) * 2.5], [cx - 0.5 + Math.cos(a) * len, 8.5 + Math.sin(a) * len]], () => G[Math.cos(a) * 0.6 - Math.sin(a) * 0.8 > 0.2 ? 3 : 2]); }
  ball(img, cx - 0.5, 8.5, 2.4, G, 1);
  // the number plate: a raised strip with three raised figures
  for (let x = cx - 4; x <= cx + 3; x++) { img.px(x, 15, G[x > cx ? 3 : 2]); img.px(x, 18, G[0]); } for (let y = 16; y < 18; y++) { img.px(cx - 4, y, G[1]); img.px(cx + 3, y, G[2]); }
  for (const x of [cx - 2, cx, cx + 2]) { img.px(x - 1, 16, G[3]); img.px(x - 1, 17, G[2]); } img.px(cx, 16, G[2]);
  bolt(img, cx - 1, 1, I, 2); bolt(img, cx - 1, 20, I, 2);
  return []; }, (img) => { for (let y = 22; y < 24; y++) img.px(9, y, RU[1]); });

// ------------------------------------------------------------ sw_link_snuffer
// a link extinguisher by a mansion door: a wrought-iron trumpet, mouth up, on a scrolled bracket, where the link-boys who lit the dukes home pushed
// their pitch torches in head first to put them out; its mouth is sooted and pitch has run down it; a gilt band at the lip and a ball at its foot
const linkSnuffer = () => mk(20, 34, (img) => { const cx = 13;
  block(img, 1, 8, 3, 20, I, 1, { hi: 1 }); bolt(img, 1, 10, I, 2); bolt(img, 1, 24, I, 2);
  // the bracket: an arm to the cone's waist with a gilt collar, a C-scroll brace under it curling against the plate
  bar(img, 4, 14, 6, 2, 2); img.px(7, 14, G[3]); img.px(7, 15, G[2]);
  tube(img, [[cx - 2, 22], [9, 23], [6.5, 23.5], ...spiral(6.2, 21.2, 2.3, Math.PI / 2, 0.85, 1, 0.35).slice(1)], { R: I, b: 2, w0: 2, w1: 1 });
  // the trumpet: flaring from a narrow throat to a wide lip, turned and banded, black iron
  turned(img, cx, [[2, 6], [3, 5.6], [5, 4.4], [8, 3.2], [12, 2.4], [17, 1.8], [24, 1.4], [26, 1.2]], I, 2);
  for (let x = cx - 6; x < cx + 6; x++) { img.px(x, 2, G[x >= cx + 2 ? 3 : x < cx - 3 ? 1 : 2]); img.px(x, 1, I[x >= cx + 2 ? 2 : 1]); }
  ball(img, cx - 0.5, 27.5, 1.8, G, 1); for (let x = cx - 2; x < cx + 2; x++) img.px(x, 25, G[x >= cx ? 2 : 1]);
  // the soot at the mouth and the pitch run down the throat
  for (const [x, y] of [[cx - 4, 3], [cx - 3, 3], [cx - 2, 4], [cx + 1, 3], [cx + 2, 3], [cx - 1, 5], [cx, 5]]) over(img, x, y, BK[1]);
  for (let y = 4; y < 13; y++) over(img, cx - 1 + (y > 9 ? 1 : 0), y, y > 10 ? BK[2] : BK[1]);
  return []; });

// ------------------------------------------------------------ sw_lit_window
// a mansion's sash window, lamplight behind it: an eared stucco architrave with a gilt fillet round the opening (24 x 34), a keystone, a cornice on
// two small consoles; six-over-six sashes with dark glazing bars against the dim warm panes, a plum velvet curtain half drawn inside, a cold moon
// glint on two upper panes; a projecting sill on blocks over a sunk apron, and a gilt-collared iron guard across the lower sash
const litWindow = () => mk(40, 58, (img) => { const x0 = 8, y0 = 10, w = 24, h = 34, x1 = x0 + w - 1, y1 = y0 + h - 1;
  // the cornice on its consoles
  block(img, x0 - 6, 2, w + 12, 3, LS, 4, { hi: 2 }); for (let x = x0 - 5; x <= x1 + 5; x++) img.px(x, 5, LS[3]);
  for (const x of [x0 - 4, x1 + 2]) { block(img, x, 6, 3, 3, LS, 4, { hi: 1 }); img.px(x, 8, LS[2]); }
  // the architrave: a stucco band round the opening, eared at the top corners, a gilt fillet on its inner edge
  for (let y = y0 - 3; y <= y1 + 1; y++) for (let x = x0 - 3; x <= x1 + 3; x++) { const inside = x >= x0 && x <= x1 && y >= y0 && y <= y1; if (inside) continue; const ear = y < y0 + 5;
    if (!ear && (x < x0 - 3 + 0 || x > x1 + 3)) continue; let t = 4 + (y === y0 - 3 ? 2 : x === x1 + 3 ? 1 : x === x0 - 3 ? -1 : 0) + (H(x >> 1, y >> 1, 9) > 0.86 ? -1 : 0); img.px(x, y, LS[t]); }
  for (const x of [x0 - 4, x1 + 4]) for (let y = y0 - 3; y < y0 + 5; y++) img.px(x, y, LS[x < x0 ? 3 : 5]);
  for (let x = x0 - 1; x <= x1 + 1; x++) { img.px(x, y0 - 1, G[x > x1 - 6 ? 2 : 1]); } for (let y = y0; y <= y1; y++) { img.px(x0 - 1, y, G[1]); img.px(x1 + 1, y, G[2]); }
  // the keystone
  block(img, x0 + w / 2 - 3, y0 - 5, 6, 6, LS, 4, { hi: 2 });
  // the panes: warm behind, brightest east of the middle, the curtain over the west third
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const d = Math.hypot((x - (x0 + 15)) * 0.8, (y - (y0 + 20)) * 0.55); let c = d < 5 ? GG[2] : d < 11 ? GG[1] : BZ[3]; if (d >= 14) c = BZ[2];
    const curtain = x < x0 + 8 + Math.round(Math.sin(y * 0.35) * 0.8 + (y > y0 + 24 ? (y - y0 - 24) * 0.5 : 0)); if (curtain) { const f = Math.sin((x - x0) * 1.3); c = CP[f > 0.4 ? 3 : f < -0.4 ? 1 : 2]; } img.px(x, y, c); }
  // the glazing: two sashes, three panes across and two down in each, a heavier meeting rail
  for (let y = y0; y <= y1; y++) for (const x of [x0 + 7, x0 + 15]) img.px(x, y, WD[1]);
  for (const y of [y0 + 8, y0 + 25]) for (let x = x0; x <= x1; x++) img.px(x, y, WD[1]);
  for (let x = x0; x <= x1; x++) { img.px(x, y0 + 16, WD[2]); img.px(x, y0 + 17, WD[1]); }
  for (const [x, y] of [[x0 + 18, y0 + 2], [x0 + 19, y0 + 2], [x0 + 20, y0 + 3], [x0 + 21, y0 + 11], [x0 + 22, y0 + 11]]) img.px(x, y, CL[3]);
  // the sill on two blocks, the sunk apron under it
  block(img, x0 - 4, y1 + 2, w + 8, 3, LS, 4, { hi: 2 }); for (const x of [x0 - 2, x1 - 1]) block(img, x, y1 + 5, 4, 5, LS, 3, { hi: 1 });
  for (let y = y1 + 6; y < y1 + 10; y++) for (let x = x0 + 4; x <= x1 - 4; x++) img.px(x, y, LS[y === y1 + 6 ? 2 : x === x1 - 4 ? 4 : 3]);
  // the guard: rails across the lower sash, bars with gilt collars, a spear point up on each
  for (let x = x0 - 2; x <= x1 + 2; x++) { img.px(x, y1 - 7, I[3]); img.px(x, y1 - 6, I[1]); img.px(x, y1, I[2]); }
  for (let x = x0; x <= x1; x += 4) { for (let y = y1 - 9; y < y1; y++) img.px(x, y, I[y < y1 - 8 ? 3 : 2]); img.px(x, y1 - 10, I[3]); img.px(x, y1 - 4, G[2]); img.px(x + 1, y1 - 4, G[3]); }
  soot(img, x0 + w / 2, y0 - 6, 4, 3, 3);
  return []; });

export const ITEMS = [
  lift(item('sw_cartel_clock', 'A cartel clock in a gilt-bronze rococo case: a big C-scroll on one side and a small one with a leaf on the other, a rocaille crest and acorn finial, an enamel dial with its hands stopped at ten past ten, a pendulum glass, an acanthus drop', 'wall', cartelClock), 64),
  lift(item('sw_bust_console', 'An ancestor\'s bust in grey stone on a gilt console bracket: a full-bottomed periwig in tight curls, a heavy face with blank eyes and a chipped nose, a lace jabot, a cloak knotted on one shoulder; moss on a shoulder', 'wall', bustConsole), 50),
  lift(item('sw_dolphin_spout', 'A garden wall fountain: a lead dolphin head down, its scaled body arching into a curled tail, gilt left on its fins, a thin thread of water falling from its mouth into a stone scallop basin on a corbel; weed where it overflows', 'wall', dolphinSpout), 16),
  lift(item('sw_fire_mark', 'A fire-insurance mark nailed high on a house: a cast-lead oval, its rim gilt and worn to the lead, a raised gilt sun in splendour on black, the policy number below, rust weeping from a nail', 'wall', fireMark), 84),
  lift(item('sw_link_snuffer', 'A link extinguisher by a mansion door: a wrought-iron trumpet, mouth up, on a scrolled bracket with a gilt collar and band, where link-boys snuffed their torches; sooted at the mouth, pitch run down its throat', 'wall', linkSnuffer), 48),
  lift(item('sw_lit_window', 'A mansion sash window with lamplight behind it: an eared stucco architrave with a gilt fillet, keystone and cornice; six-over-six sashes, dim warm panes, a plum curtain half drawn, a gilt-collared iron guard; sill and apron', 'wall', litWindow), 34),
];
