// Dukes' Row scenery: WALL pieces, second part (the roster is in _scenery_w.mjs). Kit: _scenery_kit2.mjs.
import { mk, item, lift, over, block, bar, bolt, bead, shade, shift, path, spiral, line1, tube, blade, turned, ball, ring, flameS, candleCup,
  gScroll, beadRow, acanthus, acanthusL, rubbed, mossy, soot, H, idx, cl, OL, G, BZ, I, ST, LS, CR, LM, CP, GV, LF, GR, BK, WD, FS, GG, FL, CL, MO, MS, WT, PL, VG, HL,
  DP, WX, BN, RG, RB, RU, DT, FC } from './_scenery_kit2.mjs';
import { E, lerp } from './_scenery_kit2.mjs';
const IC = E.ice;

// ------------------------------------------------------------ sw_cartel_clock
// a cartel clock: a wall clock in an asymmetric case of gilt bronze, a big C-scroll down its west side and a small one with a leaf on its east, an
// acorn finial on a rocaille crest, a round enamel dial with a gilt bezel (hour marks, the hands stopped at ten past ten), a small arched glass
// below it showing the pendulum bob, and an acanthus drop for a foot
const cartelClock = () => mk(30, 50, (img) => { const cx = 15, dy = 18, r = 7;
  // the case behind the dial: a violin-shaped body of gilt bronze, narrowing to a waist over the pendulum glass, then to the drop
  const prof = [[7, 3], [9, 7], [11, 9.5], [14, 10.5], [20, 10.5], [24, 9], [27, 6], [29, 5], [32, 6], [36, 5.5], [39, 3.5], [41, 2]];
  turned(img, cx, prof, G, 1, { tone: (x, y, i, w) => ((i + 0.5) / w < 0.56 ? -1 : 0) + (H(x >> 1, y >> 1, 4) > 0.8 ? -1 : 0) });
  // the crest: a rocaille shell and an acorn finial
  for (let k = -3; k <= 3; k++) { const a = -Math.PI / 2 + k * 0.32, len = 5.5 - Math.abs(k) * 0.4; tube(img, [[cx + Math.cos(a), 8 + Math.sin(a)], [cx + Math.cos(a) * len, 8 + Math.sin(a) * len]], { R: G, b: k > 0 ? 2 : 1, w: 1 }); }
  turned(img, cx, [[0, 0.6], [1, 1.6], [2, 2], [3, 1.6], [4, 1]], G, 2); for (let x = cx - 2; x < cx + 2; x++) img.px(x, 2, BZ[x >= cx ? 4 : 2]);
  // the scrolls: a big C down the west side, a smaller one on the east with a leaf
  gScroll(img, [[cx - 6, 8], [cx - 11, 12], [cx - 12, 19], [cx - 10, 26], [cx - 5, 29]], { b: 2, w: 2, v0: [2.2, 1], v1: [2, -1] });
  gScroll(img, [[cx + 7, 10], [cx + 10, 14], [cx + 10, 21], [cx + 8, 26]], { b: 2, w: 2, v0: [1.8, -1], v1: [1.8, 1] });
  acanthusL(img, [[cx + 9, 25], [cx + 12, 28], [cx + 13, 31]], 1.8, { lobes: 2 });
  // the dial: a gilt bezel, the enamel (lit upper right), hour marks, the hands at ten past ten
  ring(img, cx, dy, r - 0.6, r + 1.1, G, 2);
  for (let y = dy - r; y <= dy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const ddx = x + 0.5 - cx, ddy = y + 0.5 - dy, d = Math.hypot(ddx, ddy); if (d > r - 0.6) continue; const l = ddx * 0.6 - ddy * 0.8; img.px(x, y, CR[l > 3 ? 2 : l < -2.5 ? 0 : 1]); }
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
// an ancestor in grey stone on a gilt console: a full-bottomed periwig in rows of tight carved curls framing a heavy face (blank eyes under a
// strong brow, the nose chipped, a set mouth), a lace jabot at the throat, a cloak knotted on one shoulder, a turned socle; the console a gilt
// scrolled bracket with an acanthus down its face, volutes at its shoulders and a curl at its foot. Dull stone, mid values: not a figure, a thing.
const bustConsole = () => mk(26, 50, (img) => { const cx = 13;
  const T = [ST[2], LM[0], E.limeH[1], LM[2]];  const S = (t) => T[cl(t, 0, 3)];            // stone tones: 0 deep .. 3 lit (never the pale top of the ramp)
  // the console: a shelf with a gilt bead, the bracket tapering under it with its volutes and leaf
  for (let x = cx - 10; x <= cx + 10; x++) { img.px(x, 31, G[x > cx + 5 ? 3 : 2]); img.px(x, 32, G[1]); img.px(x, 33, G[x > cx + 6 ? 2 : 1]); img.px(x, 34, G[0]); }
  beadRow(img, cx - 9, cx + 9, 35, 3);
  for (let y = 37; y < 47; y++) { const hw = Math.round(7 - (y - 37) * 0.45); for (let x = cx - hw; x <= cx + hw; x++) img.px(x, y, G[x >= cx + hw - 1 ? 2 : x <= cx - hw ? 0 : 1]); }
  tube(img, spiral(cx - 6, 39.5, 2.6, Math.PI, 0.9, 1, 0.35), { R: G, b: 2, w0: 2, w1: 1 }); tube(img, spiral(cx + 6, 39.5, 2.6, 0, 0.9, -1, 0.35), { R: G, b: 2, w0: 2, w1: 1 });
  acanthusL(img, [[cx, 37], [cx + 0.5, 41], [cx, 45]], 2.4, { lobes: 2, base: true });
  tube(img, spiral(cx + 0.5, 47.5, 1.6, -Math.PI, 0.8, -1, 0.4), { R: G, b: 2, w0: 2, w1: 1 });
  // the socle
  turned(img, cx, [[27, 3.5], [28, 2.5], [29, 3], [30, 5]], [ST[2], LM[0], LM[1], LM[2], LM[2]], 1);
  // the shoulders under the cloak: broad, its folds running down from the knot on the east shoulder
  for (let y = 19; y < 27; y++) { const hw = 9.4 + (y - 19) * 0.35 - (y > 23 ? (y - 23) * (y - 23) * 0.9 : 0); for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw), fold = ((x - cx - (y - 19) * 0.6) % 4 + 4) % 4;
      let t = 1 + (u > 0.72 ? 1 : u < 0.18 ? -1 : 0) + (fold < 1 && y > 20 ? -1 : 0); if (y === 19) t += 1; img.px(x, y, S(t)); } }
  bead(img, cx + 5, 19); img.px(cx + 4, 21, S(0)); img.px(cx + 6, 21, S(0));
  // the periwig: a crown of rolled curls on top, then long ringlets falling to the shoulders on both sides (each ringlet a 2 px twist, lit on its
  // east edge, notched every two rows), the whole mass darker on the west and deeper where it meets the face
  const inFace = (x, y) => y >= 6 && y <= 16 && Math.abs(x + 0.5 - cx) <= 4.3 - (y > 13 ? (y - 13) * 0.7 : 0);
  for (let y = 2; y < 22; y++) { const hw = y < 6 ? 8.6 - (6 - y) * 1.5 : y > 17 ? 8.8 - (y - 17) * 0.5 : 8.8; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { if (inFace(x, y)) continue;
      const side = x < cx ? -1 : 1, l = (x - cx) / 8.8 * 0.6 - (y - 9) / 11 * 0.8; let t = l > 0.3 ? 2 : l < -0.35 ? 0 : 1;
      if (y < 6) { const k = ((x + (y % 2 ? 1 : 0)) % 3 + 3) % 3; t += k === 2 ? 1 : k === 0 ? -1 : 0; }
      else { const k = ((x - cx + 20) % 2), notch = (y + (((x - cx + 20) >> 1) % 2)) % 3 === 0; t += k === (side > 0 ? 1 : 0) ? 1 : 0; if (notch && k !== (side > 0 ? 1 : 0)) t -= 1; }
      if (Math.abs(x + 0.5 - cx) <= 5.2 && y >= 6 && y <= 16) t = Math.min(t, 1); if (x === cx && y < 6) t = 0; img.px(x, y, S(t)); } }
  // the face: forehead, brow, blank eyes, the nose (its tip chipped away), a set mouth, a heavy chin; lit on its east
  for (let y = 6; y <= 16; y++) for (let x = cx - 5; x <= cx + 5; x++) { if (!inFace(x, y)) continue; const u = (x + 0.5 - cx) / 4.3; img.px(x, y, S(2 + (u > 0.4 ? 1 : u < -0.45 ? -1 : 0))); }
  for (let x = cx - 3; x <= cx + 3; x++) img.px(x, 9, S(x === cx ? 2 : 1)); img.px(cx - 2, 10, S(0)); img.px(cx + 2, 10, S(1));
  for (let y = 10; y < 13; y++) { img.px(cx, y, S(3)); img.px(cx - 1, y, S(1)); } img.px(cx, 13, S(1)); img.px(cx - 1, 13, S(0));
  img.px(cx - 1, 14, S(0)); img.px(cx, 14, S(0)); img.px(cx + 1, 14, S(1)); img.px(cx - 1, 16, S(1)); img.px(cx, 16, S(1));
  // the jabot: lace falling in two tiers at the throat
  for (let y = 17; y < 22; y++) { const hw = 1 + (y - 17) * 0.45; for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) img.px(x, y, S(y === 19 ? 1 : x > cx ? 3 : 2)); }
  // moss on the west shoulder, a lichen stain on the wig
  mossy(img, cx - 7, 19, 4, 2); over(img, cx - 6, 5, VG[1]); over(img, cx - 5, 5, VG[2]); over(img, cx - 6, 6, VG[1]);
  return []; });

// ------------------------------------------------------------ sw_dolphin_spout
// a garden wall fountain: a lead dolphin seen side-on, head down (a bulging brow, an eye under a heavy lid, the beak open in a gape), its scaled
// body arching up and over its back into a tail fluke; gilt left on its fins. A thread of water falls from its mouth into a half-round lead cistern
// cast with a gilt swag and the year, the water lying level at the rim with one cold sheen row; green weed where it overflows the lip
const dolphinSpout = () => mk(34, 58, (img) => { const sh = new Map(), put = (x, y, p) => sh.set(x + ',' + y, p), has = (x, y) => sh.has(x + ',' + y);
  // the body: a tapering tube from the back of the head up, over and down into the fluke
  const body = [[20, 29], [23, 23], [22, 16], [18, 11], [13, 9], [9, 11], [8, 15]];
  { const P = path(body, 0.3), L = P[P.length - 1][2]; for (const [x, y, s, tx, ty] of P) { const w = lerp(4.6, 1.2, s / L); for (let k = -w; k <= w; k += 0.5) put(Math.round(x - ty * k), Math.round(y + tx * k), 1); } }
  // the head in profile, facing west: brow, beak, the jaws open
  const head = [[17, 24], [22, 25], [25, 30], [24, 35], [20, 39], [15, 40], [11, 40], [8, 38], [8, 36], [11, 33], [13, 28]];
  { let y0 = 23, y1 = 41; for (let y = y0; y <= y1; y++) { const xs = []; for (let i = 0; i < head.length; i++) { const a = head[i], b = head[(i + 1) % head.length]; if ((a[1] <= y + 0.5 && b[1] > y + 0.5) || (b[1] <= y + 0.5 && a[1] > y + 0.5)) xs.push(a[0] + (y + 0.5 - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); } xs.sort((a, b) => a - b); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) put(x, y, 1); } }
  // shade the lead: bevel lit where the upper right is open, dark where the lower left is open; scales in arcs along the body
  for (const key of sh.keys()) { const [x, y] = key.split(',').map(Number); let t = 3; if (!has(x + 1, y - 1) || !has(x, y - 1)) t = 4; else if (!has(x + 1, y)) t = 4; if (!has(x - 1, y + 1) || !has(x, y + 1)) t = 2; else if (!has(x - 1, y)) t = 2;
    if (!has(x - 2, y + 2) && t === 3) t = 2; if (y < 24 && t === 3 && ((x * 2 + y) % 5 === 0)) t = 2; img.px(x, y, I[t]); }
  // the gape: the lower jaw dropped, the mouth dark, the lip rolled and lit
  for (const [x, y] of [[9, 37], [10, 37], [11, 37], [12, 37], [13, 36], [10, 38], [11, 38], [12, 38], [13, 37], [14, 37]]) img.px(x, y, HL[0]);
  for (const [x, y] of [[9, 36], [10, 36], [11, 36], [12, 35], [13, 35]]) img.px(x, y, I[4]);
  // the eye under a heavy lid, the brow ridge
  img.px(17, 30, HL[0]); img.px(18, 30, HL[0]); img.px(17, 31, HL[0]); img.px(18, 31, I[1]); img.px(19, 30, I[4]); for (const x of [16, 17, 18, 19]) img.px(x, 29, I[x > 17 ? 5 : 4]); img.px(16, 31, I[2]);
  // gilt fins: the pectoral fin off the throat, the dorsal fin on the arch, the fluke spreading at the tail's end
  acanthusL(img, [[22, 35], [25, 38], [27, 41]], 1.8, { lobes: 2 }); acanthusL(img, [[22, 15], [26, 13], [28, 15]], 1.6, { lobes: 2 });
  acanthusL(img, [[8, 15], [5, 13], [3, 10]], 1.8, { lobes: 2 }); acanthusL(img, [[8, 15], [5, 17], [3, 20]], 1.8, { lobes: 2 });
  for (const [x, y] of [[16, 26], [20, 19], [12, 11]]) { over(img, x, y, LM[1]); over(img, x + 1, y, LM[2]); over(img, x, y + 1, LM[0]); }                 // lead bloom
  // the cistern: a half-round lead tank, a rolled rim, a gilt swag between two gilt rosettes, the year in raised figures
  const cy0 = 45, cw = 12, cx = 17;
  for (let y = cy0; y < cy0 + 11; y++) { const v = (y - cy0) / 11, hw = y < cy0 + 3 ? cw : cw * Math.sqrt(Math.max(0, 1 - ((y - cy0 - 3) / 8.5) ** 2)); for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / (hw + 0.5);
      img.px(x, y, I[y === cy0 ? 4 : y < cy0 + 3 ? (y === cy0 + 2 ? 1 : 3) : 2 + (u > 0.55 ? 1 : u < -0.6 ? -1 : 0)]); } }
  for (let x = cx - 6; x <= cx + 6; x++) { const y = cy0 + 5 + Math.round(Math.sin((x - cx + 6) / 12 * Math.PI) * 2); img.px(x, y, G[x > cx ? 2 : 1]); img.px(x, y + 1, G[0]); }
  bead(img, cx - 8, cy0 + 4, true); bead(img, cx + 6, cy0 + 4, true);
  for (const x of [cx - 3, cx - 1, cx + 1, cx + 3]) { img.px(x, cy0 + 8, I[3]); img.px(x, cy0 + 9, I[1]); }
  for (let x = cx - cw + 1; x <= cx + cw - 1; x++) img.px(x, cy0 - 1, x % 6 === 1 || x % 6 === 2 ? IC[3] : WT[3]);                                   // the water at the rim, level
  for (let y = cy0 + 1; y < cy0 + 7; y++) { over(img, cx - cw + 1, y, y % 3 ? GR[2] : LF[3]); over(img, cx - cw + 2, y, y < cy0 + 4 ? GR[3] : GR[2]); }       // weed where it spills
  return []; }, (img) => {
  for (let y = 40; y < 44; y++) { img.px(10, y, IC[3]); img.px(11, y, IC[5]); } img.px(9, 43, IC[4]); img.px(12, 43, IC[4]);
  });

// ------------------------------------------------------------ sw_fire_mark
// a fire-insurance mark: the cast-lead plaque an insurer nails high on a house it covers, so its own firemen know it. An upright oval, its rolled
// rim gilt and worn to the lead, the field painted black, a raised gilt sun in splendour, the policy number's raised figures on a panel below worn past reading;
// two nails, rust weeping from the lower one
const fireMark = () => mk(18, 25, (img) => { const cx = 9, cy = 12, rx = 7.6, ry = 10.6;
  for (let y = 0; y < 25; y++) for (let x = 0; x < 18; x++) { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, d = Math.sqrt(u * u + v * v); if (d > 1) continue; const l = u * 0.6 - v * 0.8;
    let c; if (d > 0.82) { const worn = H(x >> 1, y >> 1, 7) > 0.6; c = worn ? I[l > 0.2 ? 4 : l < -0.3 ? 2 : 3] : G[l > 0.35 ? 3 : l < -0.3 ? 1 : 2]; if (d > 0.94) c = l > 0.2 ? (worn ? I[3] : G[2]) : I[1]; }
    else c = BK[l > 0.3 ? 2 : 1]; img.px(x, y, c); }
  // the sun: a raised disc with twelve rays, long and short by turns
  for (let k = 0; k < 12; k++) { const a = k / 12 * 2 * Math.PI, len = k % 2 ? 4.4 : 5.6; line1(img, [[cx - 0.5 + Math.cos(a) * 2.6, 8.5 + Math.sin(a) * 2.6], [cx - 0.5 + Math.cos(a) * len, 8.5 + Math.sin(a) * len]], () => G[Math.cos(a) * 0.6 - Math.sin(a) * 0.8 > 0.2 ? 3 : 2]); }
  for (let y = 6; y < 12; y++) for (let x = cx - 3; x < cx + 3; x++) { const d = Math.hypot(x + 0.5 - cx + 0.5, y + 0.5 - 8.5); if (d > 2.7) continue; const l = (x + 0.5 - cx) * 0.6 - (y - 8) * 0.8; img.px(x, y, G[l > 0.8 ? 3 : l < -0.8 ? 1 : 2]); }
  // the number panel: its raised figures worn down by eighty winters to stubs of relief (no figure can be read), lead showing through
  for (let x = cx - 6; x <= cx + 5; x++) { img.px(x, 15, I[2]); img.px(x, 21, I[1]); } for (let y = 15; y <= 21; y++) { img.px(cx - 6, y, I[1]); img.px(cx + 5, y, I[3]); }
  for (const [x, y, t] of [[-5, 16, 2], [-5, 17, 1], [-4, 19, 1], [-3, 19, 1], [-1, 17, 2], [0, 17, 1], [1, 18, 2], [1, 19, 1], [3, 16, 1], [3, 17, 1], [4, 18, 2]]) img.px(cx + x, y, G[t]);
  for (const [x, y] of [[-2, 18], [2, 16]]) { img.px(cx + x, y, I[3]); img.px(cx + x, y + 1, I[2]); }
  bolt(img, cx - 1, 1, I, 2); bolt(img, cx - 1, 22, I, 2);
  return []; }, (img) => { img.px(9, 24, RU[1]); img.px(9, 25, RU[0]); });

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
  lift(item('sw_fire_mark', 'A fire-insurance mark nailed high on a house: a cast-lead oval, its rim gilt and worn to the lead, a raised gilt sun in splendour on black, the policy figures below worn past reading, rust weeping from a nail', 'wall', fireMark), 84),
  lift(item('sw_link_snuffer', 'A link extinguisher by a mansion door: a wrought-iron trumpet, mouth up, on a scrolled bracket with a gilt collar and band, where link-boys snuffed their torches; sooted at the mouth, pitch run down its throat', 'wall', linkSnuffer), 48),
  lift(item('sw_lit_window', 'A mansion sash window with lamplight behind it: an eared stucco architrave with a gilt fillet, keystone and cornice; six-over-six sashes, dim warm panes, a plum curtain half drawn, a gilt-collared iron guard; sill and apron', 'wall', litWindow), 34),
];
