// Drowned Wharf large B (roster in _large_a.mjs): the tide post, the boat shelter, the fish-drying stage, the moored barge.
import { mk, lg, Img, Z, H, cl, idx, lerp, cylTone, TAR, OAK, BLE, BK, WD, CL, IR, RU, BN, RG, RB, DP, OL, ST, LF, GR, FS, WT, MS, MO, FL, GD, BZ, VG, EA, DT,
  hl, vl, rc, over, line, along, sag, timber, pole, spar, beam, bolt, strap, weep, gear, rope, lash, chain, net, meshNet, tint, barnacles, weed, tideGreen, waterBand, silt, bell, shipLantern } from './_large_kit.mjs';
import { E } from './_large_kit.mjs';
const LM = E.limeH;

// ---------------------------------------------------------------- the tide post
// the gauge's painted figures, 3 x 5
const DIG = { 1: ['.x.', 'xx.', '.x.', '.x.', 'xxx'], 2: ['xx.', '..x', '.x.', 'x..', 'xxx'], 3: ['xx.', '..x', '.x.', '..x', 'xx.'], 4: ['x.x', 'x.x', 'xxx', '..x', '..x'], 5: ['xxx', 'x..', 'xx.', '..x', 'xx.'],
  6: ['.xx', 'x..', 'xx.', 'x.x', '.x.'], 7: ['xxx', '..x', '.x.', '.x.', '.x.'], 8: ['.x.', 'x.x', '.x.', 'x.x', '.x.'], 9: ['.x.', 'x.x', '.xx', '..x', 'xx.'] };
const digit = (img, x, y, d, c) => DIG[d].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === 'x') img.px(x + i, y + j, c); });
const tidePost = () => mk(64, 200, (img) => { const F = 199, y = (h) => F - h, px0 = 28;
  // ---- the post: tarred oak, 12 wide, driven into the silt; an iron cap; an iron fish for a vane
  timber(img, px0, y(184), 12, 185, TAR, 3, { seed: 13, vert: true });
  for (let j = 0; j < 4; j++) for (let x = px0 - 1 + j; x < px0 + 13 - j; x++) img.px(x, y(185) - j, IR[cl(2 + (x > px0 + 6 ? 1 : 0) + (j === 3 ? 2 : 0), 0, 5)]);
  for (let h = 189; h <= 197; h++) img.px(px0 + 6, y(h), IR[h > 195 ? 4 : 3]);
  const FISH = ['..xxxxx..x', '.xXXXXXxxx', 'xXXXXXXX.x', '.xxxxxxx..']; FISH.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== '.') img.px(px0 + 1 + i, y(196) + j, r[i] === 'X' ? IR[j === 1 ? 4 : 3] : IR[2]); }); img.px(px0 + 3, y(196) + 1, IR[1]);
  // ---- the gauge board: lime-white paint in the moonlight, a black mark every foot (11 px) and a tick at the half, figures 1..9, the paint
  // flaked in clusters to the tar, two iron straps; below the flood line (h 64) silt-stained, greened at the foot, barnacles low down
  const bx = px0 - 1, bw = 14, b0 = 6, b1 = 118;
  // the paint is old and dirty: the bleached-rag ramp's top step, a step down on the west column; the moon only on a 2 px line down the east
  for (let h = b0; h < b1; h++) for (let i = 0; i < bw; i++) { let c = i >= bw - 2 ? (i === bw - 1 ? LM[3] : LM[2]) : i === 0 ? RB[2] : RB[3]; if (h === b1 - 1 && i < bw - 2) c = RB[3]; if (h === b0) c = RB[1]; img.px(bx + i, y(h), c); }
  for (let f = 0; f <= 9; f++) { const h = 10 + f * 11; for (let i = 0; i < 6; i++) { img.px(bx + 1 + i, y(h), BK[0]); img.px(bx + 1 + i, y(h) + 1, BK[1]); } if (f < 9) for (let i = 0; i < 3; i++) img.px(bx + 1 + i, y(h + 5), BK[1]);
    if (f > 0) { const gx = bx + 8, gy = y(h) - 7; digit(img, gx, gy, f, BK[0]); DIG[f].forEach((r, j) => { for (let i = 0; i < 3; i++) if (r[i] === 'x' && r[i + 1] !== 'x') img.px(gx + i + 1, gy + j, LM[3]); }); } }
  for (const [x, h, w, hh] of [[bx + 9, 32, 3, 3], [bx + 2, 79, 3, 2], [bx + 10, 97, 2, 3], [bx + 3, 56, 3, 2], [bx + 11, 110, 2, 2], [bx + 1, 42, 2, 3], [bx + 6, 88, 2, 2]]) { rc(img, x, y(h), w, hh, TAR[2]); hl(img, x, y(h) + hh, w, LM[0]); }
  for (const h of [26, 94]) { strap(img, bx - 1, y(h), bw + 2, 3, { b: 2 }); bolt(img, bx + 1, y(h) + 1); bolt(img, bx + bw - 3, y(h) + 1); }
  tint(img, px0 - 1, y(63), 15, 58, [BK[0], RB[0], RB[0], RB[1], RB[1], RB[2], RB[2]], { cut: [12, 30, 52, 80, 112, 150] });
  for (const [x, h0, l] of [[bx + 3, 63, 9], [bx + 8, 63, 14], [bx + 12, 63, 6], [bx + 5, 58, 7]]) for (let j = 0; j < l; j++) over(img, x, y(h0) + j, j < l - 2 ? RB[1] : RB[0]);
  tideGreen(img, px0 - 1, y(22), 15, 17, {});
  for (let x = px0 - 1; x < px0 + 13; x++) { img.px(x, y(64), RB[2]); img.px(x, y(63), RB[0]); }
  weed(img, px0 - 1, px0 + 13, y(63), 5, { seed: 3, gap: 0.45 }); barnacles(img, px0, y(22), 12, 12, { seed: 5, n: 3, dim: true }); barnacles(img, px0, y(11), 12, 6, { seed: 9, n: 2, dim: true });
  // ---- step irons up the post's east face to the bell
  for (let h = 70; h <= 166; h += 16) { img.px(px0 + 12, y(h), IR[4]); img.px(px0 + 13, y(h), IR[5]); img.px(px0 + 14, y(h), IR[4]); img.px(px0 + 14, y(h) + 1, IR[3]); img.px(px0 + 14, y(h) + 2, IR[2]); img.px(px0 + 12, y(h) + 2, IR[1]); img.px(px0 + 13, y(h) + 2, IR[2]); weep(img, px0 + 12, y(h) + 3, 4); }
  // ---- the little gallows: an oak arm out west with a raking brace; the bell hangs from an iron strap near its end
  timber(img, 3, y(172), px0 - 2, 5, BLE, 2, { seed: 4, vert: false }); rc(img, 2, y(173), 3, 6, BLE[2]); hl(img, 2, y(173), 3, BLE[4]);
  beam(img, px0, y(150), 16, y(168), 4, BLE, 2, { seed: 6 }); strap(img, px0 - 4, y(174), 6, 8, { b: 2 }); bolt(img, px0 - 3, y(171));
  for (let h = 162; h <= 168; h++) { img.px(9, y(h), IR[3]); img.px(10, y(h), IR[4]); } rc(img, 7, y(168), 6, 2, IR[3]); hl(img, 7, y(168), 6, IR[4]);
  bell(img, 10, y(161), 13, { w: 14, b: 2 });
  // ---- the bell rope: from the clapper's ring to a fairlead eye on the post, down the post's west edge to a cleat at hand height, the tail coiled
  rope(img, [[10, y(146)], [12, y(138)], [px0 - 2, y(110)]], { w: 1, b: 2 }); rc(img, px0 - 3, y(111), 2, 2, IR[3]);
  rope(img, [[px0 - 2, y(109)], [px0 - 2, y(46)]], { w: 1, b: 2 });
  rc(img, px0 - 5, y(46), 7, 2, IR[3]); hl(img, px0 - 5, y(46), 7, IR[4]); rc(img, px0 - 2, y(44), 2, 2, IR[2]);
  for (const [dx, dh] of [[-4, 45], [-3, 44], [-1, 44], [0, 45], [-4, 43], [-2, 43]]) img.px(px0 + dx, y(dh), RG[3]);
  rope(img, [[px0 - 5, y(44)], [px0 - 7, y(38)], [px0 - 6, y(32)], [px0 - 4, y(36)], [px0 - 3, y(42)]], { w: 1, b: 2 });
  // ---- the silt round its foot, shells and a weed fringe
  silt(img, 8, F, 50, 7, { seed: 4 }); weed(img, px0 - 1, px0 + 13, y(7), 4, { seed: 8, gap: 0.2 });
});

// ---------------------------------------------------------------- the boat shelter
// a 4 m clinker skiff (150 long) turned over on two trestles: inverted, her gunwale is the bottom edge (ends lower than midships), her keel
// the top; each land (the proud edge of a strake) faces up and takes the moon. Stem at the west end, transom at the east.
const boatShelter = () => mk(196, 92, (img) => { const F = 91, y = (h) => F - h, X0 = 22, X1 = 172, L = X1 - X0;
  const gun = (x) => { const u = (x - 97) / 75; return 41 - 4 * u * u; };                   // gunwale height (bottom edge)
  const keel = (x) => { const u = (x - 100) / 75; return 66 - 15 * Math.pow(Math.abs(u), 2.6); }; // keel height (top edge)
  const west = (h) => { const v = (h - 36) / 30; return X0 + 3 - 3 * Math.sin(v * Math.PI * 0.9) + v * v * 9; };   // the stem's curve
  const east = (h) => X1 - (h - 36) * 0.18;                                                   // the raked transom
  const NS = 6;                                                                             // strakes from gunwale to keel
  // ---- the trestles: bleached A-frames seen along their beams; the far legs hide behind the near
  for (const tx of [50, 146]) { const top = Math.round(gun(tx)) - 1; for (const s of [-1, 1]) beam(img, tx + s * 1.5, y(top - 2), tx + s * 12, y(0) + 0.5, 3, BLE, 2, { seed: tx + s, sheen: false });
    for (let i = -6; i <= 6; i++) { img.px(tx + i, y(13), BLE[i > 2 ? 3 : 2]); img.px(tx + i, y(12), BLE[1]); }
    rc(img, tx - 3, y(top), 7, 5, BLE[2]); hl(img, tx - 3, y(top), 7, BLE[4]); vl(img, tx + 3, y(top), 5, BLE[3]); for (const [i, j] of [[1, 2], [2, 1], [3, 2]]) img.px(tx - 2 + i, y(top) + j, BLE[1]); }
  // ---- under her, in the shade: two crab pots (net over hoops) on the ground, a coil of line, and a lantern hung from a nail under the gunwale
  for (const [cx, w] of [[72, 18], [92, 16]]) { const h = 12; for (let j = 0; j < h; j++) { const v = j / h, hw = (w / 2) * Math.sqrt(Math.max(0, 1 - Math.pow(1 - v * 1.8, 2))) || 0; for (let x = Math.round(cx - w / 2); x < Math.round(cx + w / 2); x++) { const u = (x - (cx - w / 2)) / w; if (v < 0.55 && Math.abs(x + 0.5 - cx) > (w / 2) * Math.sqrt(1 - Math.pow((0.55 - v) / 0.55, 2))) continue;
      const hoop = Math.abs(x + 0.5 - cx) > w / 2 - 1.2 || (x - Math.round(cx - w / 2)) % 6 === 0, a = ((x + j) % 5 + 5) % 5, d = ((x - j + 50) % 5 + 5) % 5; img.px(x, y(h - j), hoop ? RB[u > 0.6 ? 3 : 2] : a === 0 && d === 0 ? RB[2] : a === 0 ? RB[1] : d === 0 ? RB[0] : DP[0]); } }
    hl(img, Math.round(cx - w / 2), y(0), w, RB[1]); }
  for (let k = 0; k < 4; k++) { const r = 8 - k; for (let i = -r; i <= r; i++) { img.px(110 + i, y(1 + k), RG[i > r - 3 ? 3 : 2]); } hl(img, 110 - r, y(1 + k) + 0, 1, RG[1]); }
  // ---- the hull
  for (let x = X0 - 6; x <= X1 + 2; x++) for (let h = 30; h <= 70; h++) {
    const g = gun(x), k = keel(x); if (h < g || h > k) continue; if (x < west(h) || x > east(h)) continue;
    const f = (h - g) / (k - g), s = Math.min(NS - 1, Math.floor(f * NS)), fs = f * NS - s, band = (k - g) / NS;
    let t = 3 + (s >= NS - 2 ? 1 : 0);                                                       // the upper (inverted: bottom) strakes face the sky
    if (fs > 1 - 1 / band) t = s >= NS - 3 ? 5 : 4;                                          // the land: the lap's proud edge (moon on wet tar where it faces up)
    else if (fs < 1 / band) t = 1;                                                           // the crease under the next lap
    else if (H(x >> 3, s, 4) < 0.2) t -= 1;
    if (x > east(h) - 1.2) t = Math.max(t, 4);                                               // the transom's lit edge
    img.px(x, y(h), TAR[cl(t, 0, 6)]); }
  // the gunwale (rubbing strake) bleached by chafe, the keel and the stem post bleached too, clench nails along each land in pairs
  for (let x = X0; x <= X1; x++) { const g = Math.round(gun(x)); if (x < west(g) - 1 || x > east(g)) continue; img.px(x, y(g), BLE[1]); img.px(x, y(g + 1), BLE[3]); img.px(x, y(g + 2), BLE[2]); }
  for (let x = X0 + 6; x <= X1 - 4; x++) { const k = Math.round(keel(x)); img.px(x, y(k), BLE[4]); img.px(x, y(k) + 1, BLE[2]); img.px(x, y(k + 1), BLE[3]); }
  for (let h = 33; h <= 58; h++) { const x = Math.round(h < 37 ? west(37) - (37 - h) * 0.5 : west(h)); img.px(x - 1, y(h), BLE[1]); img.px(x, y(h), BLE[2]); img.px(x + 1, y(h), BLE[3]); }
  for (let s = 1; s < NS; s++) for (let x = X0 + 10 + s * 3; x < X1 - 6; x += 11) { const g = gun(x), k = keel(x), h = Math.round(g + (k - g) * s / NS) - 1; if (x < west(h) + 3) continue; img.px(x, y(h), TAR[4]); img.px(x + 1, y(h), CL[4]); }
  // a copper tingle nailed over a sprung plank on her bottom, verdigrised; the iron stovepipe through her planks with a collar and a cowl
  for (let j = 0; j < 4; j++) for (let i = 0; i < 7; i++) img.px(84 + i, y(62) + j, VG[j === 0 || i === 6 ? 1 : 0]); for (const i of [1, 5]) { img.px(84 + i, y(62) + 1, TAR[1]); img.px(84 + i, y(62) + 3, TAR[1]); }
  for (let h = 61; h <= 84; h++) { img.px(124, y(h), IR[1]); img.px(125, y(h), IR[2]); img.px(126, y(h), IR[3]); img.px(127, y(h), IR[4]); }
  rc(img, 122, y(64), 8, 2, IR[3]); hl(img, 122, y(64), 8, IR[4]); for (let j = 0; j < 3; j++) for (let i = -2 - j; i < 6 + j; i++) img.px(124 + i, y(85) + j, IR[cl(2 + (j === 0 ? 2 : 0) + (i > 3 ? 1 : 0), 0, 5)]);
  weep(img, 126, y(60), 5);
  // ---- the net: hung over her bow to dry, draped down her side to the ground, cork floats along its head rope
  { const nx0 = 34, nx1 = 66, mid = (nx0 + nx1) / 2;
    meshNet(img, nx0 - 8, y(70), nx1 - nx0 + 16, 70, (i, j) => { const x = nx0 - 8 + i, h = 70 - j, k = keel(x) + 1, g = gun(x); if (h > k || h < 1) return false;
      if (h >= g - 1) { const lo = x < nx0 ? (nx0 - x) * 9 : x > nx1 ? (x - nx1) * 9 : 0; return h >= lo + g - 2 || (x >= nx0 && x <= nx1); }
      const v = h / g, half = (nx1 - nx0) / 2 * (0.7 + 0.3 * v) + (h < 5 ? (5 - h) * 1.8 : 0); return Math.abs(x + 0.5 - mid) <= half; }, { c: 6, R: RG, b: 1 });
    for (const fx of [mid - 9, mid - 1, mid + 7]) for (let h = 3; h < 36; h++) { const x = Math.round(fx + Math.sin(h * 0.35) * 0.8); over(img, x, y(h), RG[2]); }
    for (let x = nx0 - 1; x <= nx1 + 1; x += 4) { const h = Math.round(keel(x)) + 1; rc(img, x, y(h) - 1, 3, 2, RB[3]); img.px(x + 2, y(h) - 1, WD[4]); hl(img, x, y(h) + 1, 3, RB[1]); }
    for (let x = nx0 - 2; x <= nx1 + 2; x++) img.px(x, y(Math.round(keel(x)) + 1), RG[2]);
    // the heap on the ground: lumps of gathered net, each lit on its top and east, creased dark between, the mesh showing in a few holes
    for (let x = Math.round(mid - 24); x <= mid + 24; x++) { const e = Math.abs(x - mid) / 24, lump = Math.sin((x - mid + 24) / 48 * Math.PI * 5), hh = Math.max(0, Math.round(3 * (1 - e * e) + lump * 0.8));
      for (let j = 0; j <= hh; j++) img.px(x, y(j), j === hh ? (lump > 0.2 ? RG[3] : RG[2]) : j === hh - 1 ? RG[2] : RG[1]); if (Math.abs(lump) < 0.25 && hh > 1) img.px(x, y(hh - 1), RG[0]); }
    for (const hx of [mid - 15, mid - 4, mid + 9]) { img.px(hx, y(1), DP[0]); img.px(hx + 1, y(1), DP[0]); } }
  // ---- an oar leant against her transom, blade up
  beam(img, 188, y(1), 160, y(80), 3, BLE, 2, { seed: 2, sheen: false });
  for (let s = 0; s < 22; s++) { const X = lerp(167, 159, s / 22), Y = lerp(y(64), y(86), s / 22), hw = s < 3 ? 1.5 : 2.5; for (let q = -hw; q <= hw; q += 0.5) img.px(Math.round(X + q), Math.round(Y), BLE[q > 1 ? 4 : q < -1 ? 2 : 3]); }
  // a lantern under her, hung on a nail in the gunwale, unlit (dark glass, a burnt wick): the shelter's tenant is out
  const lx = 104, ly = y(Math.round(gun(lx))) + 2; vl(img, lx, ly, 2, IR[3]);
  shipLantern(img, lx, ly + 2, { w: 7, gh: 5, unlit: true });
});

// ---------------------------------------------------------------- the fish-drying stage
// tarred posts, bleached rails, rope lashings, stockfish hung in pairs over two rails (tails tied, the near fish whole to see, its twin behind),
// eel pots of split lath stacked under it (side-on: hoops, laths with gaps between, a flared mouth, the tail bunged), a ladder to the top rail
const FC = Z.fleshC;
// a stockfish hung by its tail from yTop: a forked tail fin, the narrow wrist, the split body widening to the cut head-end; skin dark on the west,
// the opened flesh lit tan on the east, a dark seam down the split
// a stockfish (split, dried flat) hung by its tail from yTop: a forked tail fin, a short wrist, the flat body, the head tapering to the snout with
// a dark gill line; flat-shaded (one tone, a lit east edge, a dark west edge), a dark seam down the split. far = the twin behind, a step darker
function stockfish(img, x, yTop, len, w, s, far) { const hd = len - Math.round(len * 0.24), d = far ? -1 : 0;
  for (let j = 0; j < len; j++) { let a, b; if (j === 0) { a = -3; b = 3; } else if (j === 1) { a = -2; b = 2; } else if (j < 4) { a = -1; b = 1; }
    else if (j < hd) { const v = (j - 4) / Math.max(1, hd - 5), h = Math.min(w / 2, 1.5 + v * w); a = -Math.round(h); b = Math.round(h); }
    else { const v = (j - hd + 1) / (len - hd), h = (w / 2) * (1 - v * 0.6); a = -Math.round(h); b = Math.max(a + 1, Math.round(h) - (v > 0.5 ? 1 : 0)); }
    for (let i = a; i < b; i++) { if (j === 0 && i > -2 && i < 1) continue; let t = i === a ? 1 : i === b - 1 ? 3 : 2; if (j > 5 && j < hd - 1 && i === a + Math.round((b - a) * 0.5) && (j + s) % 8 > 1) t = 1; if (j === hd) t = 1; if (j > hd && i === b - 1) t = 3;
      img.px(x + i, yTop + j, FC[cl(t + d, 0, 4)]); } } }
// an eel pot of split laths lying on its side: laths with dark gaps between (it is open work), three hoops, the funnel mouth's flared rim
// at the west, the tail tapering east to a neck closed by a wooden bung
function eelPot(img, x0, yb, w, h) { const R = BLE, cy = yb - h / 2;
  for (let i = 0; i < w; i++) { const u = i / (w - 1), taper = u > 0.66 ? (u - 0.66) / 0.34 : 0, hw = (h / 2) * (1 - taper * 0.6) + (i < 2 ? 1 : 0);
    for (let y = Math.round(cy - hw); y < Math.round(cy + hw); y++) { const r = y - Math.round(cy - hw), v = (y + 0.5 - (cy - hw)) / (2 * hw), hoop = (i === 7 || i === 15 || i === Math.round(w * 0.82)) && i > 2;
      let c; if (i < 2) c = R[i === 0 ? 2 : 4]; else if (hoop) c = R[v < 0.35 ? 4 : v < 0.7 ? 3 : 1]; else if (r % 3 === 2) c = v < 0.5 ? BK[1] : BK[0]; else c = R[cl((v < 0.25 ? 3 : v < 0.55 ? 2 : 1) + (r % 3 === 0 ? 1 : 0), 0, 5)];
      img.px(x0 + i, y, c); } }
  const ny = Math.round(cy); rc(img, x0 + w, ny - 1, 3, 2, WD[2]); img.px(x0 + w + 2, ny - 1, WD[3]); hl(img, x0 + w, ny + 1, 3, WD[1]); }
const fishStage = () => mk(188, 116, (img) => { const F = 115, y = (h) => F - h;
  // ---- eel pots under the stage: a heap of three in the west bay (two on the ground, one in their groove), two in the east bay
  eelPot(img, 34, y(0), 30, 10); eelPot(img, 20, y(0), 28, 11); eelPot(img, 27, y(9), 30, 10);
  eelPot(img, 118, y(0), 28, 10); eelPot(img, 106, y(0), 26, 9);
  // ---- the frame: three tarred posts, two bleached rails, knee braces, lashings at every joint
  const posts = [12, 92, 172];
  for (const px of posts) timber(img, px - 2, y(108), 5, 109, TAR, 3, { seed: px, vert: true });
  for (const rh of [100, 66]) spar(img, 4, y(rh) - 1, 180, 4, BLE, 2, { seed: rh });
  for (const px of posts) for (const rh of [100, 66]) { lash(img, px - 2, y(rh) - 2, 5, 3); for (const s of [-1, 1]) { if ((px === 12 && s < 0) || (px === 172 && s > 0)) continue; beam(img, px + s * 2, y(rh - 14), px + s * 12, y(rh) + 2, 3, TAR, 2, { seed: px + rh + s }); } }
  // ---- stockfish in pairs over both rails, hung close as a curtain: the twin behind each (darker) shows between the near fish; a few gone
  for (const [rh, seed] of [[100, 3], [66, 7]]) for (const far of [true, false]) { let x = 20 + (far ? 2 : 0);
    while (x < 180) { const near = posts.some((p) => Math.abs(p - x) < 5); if (!near && H(x, seed + (far ? 9 : 0), 2) > 0.08) { const len = 19 + Math.floor(H(x, seed + (far ? 5 : 0), 3) * 7), w = 5 + (H(x, seed, 4) > 0.5 ? 1 : 0);
        stockfish(img, x, y(rh) + 2 + (far ? 1 : 0), len - (far ? 1 : 0), w, x, far); }
      x += 5 + (H(x, seed, 5) > 0.7 ? 1 : 0); } }
  for (const rh of [100, 66]) for (let x = 6; x < 182; x += 5) if (!posts.some((p) => Math.abs(p - x) < 4)) { img.px(x, y(rh) - 2, RG[3]); img.px(x + 1, y(rh) - 2, RG[4]); }
  for (const rh of [100, 66]) spar(img, 4, y(rh) - 1, 180, 4, BLE, 2, { seed: rh });
  for (const px of posts) for (const rh of [100, 66]) lash(img, px - 2, y(rh) - 2, 5, 3);
  // ---- a ladder leant on the west post to the top rail
  for (const dx of [0, 6]) beam(img, 2 + dx, y(0) + 0.5, 9 + dx, y(104), 2, BLE, 2, { seed: 30 + dx, sheen: false });
  for (let h = 10; h < 100; h += 12) { const t = h / 104, x = Math.round(2 + 7 * t); hl(img, x + 1, y(h), 6, BLE[3]); hl(img, x + 1, y(h) + 1, 6, BLE[1]); }
});

// ---------------------------------------------------------------- the moored barge
// a river lighter in still water: a tarred carvel hull with bleached wales, a bluff raked stem at the west, a raked transom at the east with
// a barn-door rudder on pintles and a curved tiller; bitts at the bow with the hawser made fast to a pile; a hatch under a tarpaulin with
// battens and wedges; a deckhouse with a lit window and a stovepipe; a ship's lantern on its corner; a water cask lashed by the deckhouse
const barge = () => mk(224, 92, (img) => { const F = 91, y = (h) => F - h, X0 = 20, X1 = 206;
  const sheer = (x) => { const u = (x - 116) / 96; return 25 + 5 * u * u; };
  const bow = (h) => X0 + 10 - (h - 6) * 0.42 + Math.pow(Math.max(0, (h - 6) / 24), 3) * 1.5, stern = (h) => X1 - 2 + (h - 6) * 0.22;
  // ---- the mooring pile at the far west, with the bow hawser
  pole(img, 3, y(44), 8, 39, TAR, 2, { seed: 2 }); for (let i = 0; i < 8; i++) { img.px(3 + i, y(44), BLE[i > 4 ? 4 : 3]); img.px(3 + i, y(43), BLE[2]); }
  tideGreen(img, 3, y(18), 8, 12, {}); barnacles(img, 3, y(14), 8, 8, { seed: 2, n: 1, dim: true });
  // ---- the hull: planking in seams that follow the sheer; two bleached wales; the stem; weed and a barnacle crust on the boot-top
  for (let x = X0 - 10; x <= X1 + 8; x++) for (let h = 4; h <= 32; h++) { const s = sheer(x); if (h > s || x < bow(h) || x > stern(h)) continue;
    const d = s - h, k = Math.floor(d / 5), r = d % 5; let t = 3 - (d > 15 ? 1 : 0); if (r < 1) t = 1; else if (r < 2) t = 4; else if (H(x >> 3, k, 6) < 0.2) t -= 1; if (x > stern(h) - 1.5) t = 4; if (x < bow(h) + 1.5) t = 2;
    img.px(x, y(h), TAR[cl(t, 0, 6)]); }
  for (let x = X0 - 10; x <= X1 + 8; x++) { const s = Math.round(sheer(x)); for (const [dh, c] of [[0, BLE[4]], [-1, BLE[3]], [-2, BLE[2]], [-3, BLE[1]], [-11, BLE[3]], [-12, BLE[2]], [-13, BLE[1]]]) { const h = s + dh; if (x >= bow(h) && x <= stern(h)) img.px(x, y(h), c); } }
  for (let h = 6; h <= 30; h++) { const x = Math.round(bow(h)); img.px(x, y(h), BLE[2]); img.px(x + 1, y(h), BLE[3]); }
  for (let x = X0 - 4; x < X1 + 4; x++) for (let h = 6; h < 9; h++) if (img.a(x, y(h)) && x > bow(h) + 1 && x < stern(h) - 1) img.px(x, y(h), h === 8 ? FS[1] : LF[2]);
  weed(img, X0 + 2, X1, y(6), 3, { seed: 7, gap: 0.5 }); barnacles(img, X0 + 4, y(12), 40, 5, { seed: 6, n: 2, dim: true }); barnacles(img, X1 - 30, y(12), 26, 5, { seed: 4, n: 1, dim: true });
  // ---- the rudder: a barn-door blade of planks hung on two pintle straps off the transom; the stock rises to a curved oak tiller
  for (let h = 8; h <= 34; h++) { const x0 = Math.round(stern(h)) + 1, x1 = 219 - Math.max(0, (h - 26)) * 1; for (let x = x0; x <= x1; x++) { const u = (x - x0) / Math.max(1, x1 - x0); img.px(x, y(h), TAR[cl(3 + (u > 0.85 ? 1 : u < 0.1 ? -1 : 0) - ((x - x0) % 4 === 3 ? 2 : 0), 0, 6)]); } }
  for (let x = 212; x <= 219; x++) img.px(x, y(34) - 0, TAR[5]);
  for (const h of [12, 26]) { for (let x = Math.round(stern(h)) - 4; x <= 219; x++) { img.px(x, y(h), IR[3]); img.px(x, y(h) + 1, IR[1]); } bolt(img, 216, y(h)); }
  for (let h = 30; h <= 40; h++) { img.px(212, y(h), BLE[2]); img.px(213, y(h), BLE[3]); }
  for (let x = 181; x <= 213; x++) { const u = (213 - x) / 32, h = 40 + u * 5 + u * u * 3, th = u > 0.8 ? 2 : 3; for (let j = 0; j < th; j++) img.px(x, Math.round(y(h)) + j, OAK[j === 0 ? 4 : j === th - 1 ? 2 : 3]); }
  rc(img, 179, y(49), 3, 3, OAK[4]); img.px(181, y(49), OAK[5]); rc(img, 211, y(41), 4, 3, IR[2]); hl(img, 211, y(41), 4, IR[4]);
  // ---- deck gear: the bow bitts with the hawser's turns and its lead to the pile
  const sB = Math.round(sheer(34)); rc(img, 30, y(sB + 10), 5, 10, BLE[2]); vl(img, 34, y(sB + 10), 10, BLE[3]); hl(img, 30, y(sB + 10), 5, BLE[4]); rc(img, 27, y(sB + 6), 11, 2, BLE[3]); hl(img, 27, y(sB + 6), 11, BLE[4]);
  for (let k = 0; k < 3; k++) for (let i = 0; i < 7; i++) img.px(29 + i, y(sB + 3 + k * 2), RG[i > 4 ? 4 : 3]);
  rope(img, sag(29, y(sB + 4), 9, y(38), 6, 20), { w: 2 }); for (let k = 0; k < 3; k++) for (let i = 0; i < 10; i++) img.px(2 + i, y(37) - 0 + k * 2, RG[i > 6 ? 4 : 3]);
  // ---- the hatch: a coaming, the hatch boards under a tarred tarpaulin with a moon sheen, iron battens and wedges down the coaming
  const hx0 = 52, hx1 = 120, hs = Math.round(sheer(86));
  for (let x = hx0; x < hx1; x++) for (let h = hs + 1; h <= hs + 6; h++) img.px(x, y(h), TAR[h === hs + 6 ? 4 : h === hs + 1 ? 1 : 3]);
  for (let x = hx0 + 1; x < hx1 - 1; x++) { const u = (x - hx0) / (hx1 - hx0), bulge = Math.round(Math.sin(u * Math.PI) * 2); for (let h = hs + 7; h <= hs + 9 + bulge; h++) img.px(x, y(h), h === hs + 9 + bulge ? (H(x >> 2, 1, 3) > 0.6 ? CL[4] : CL[3]) : RB[h === hs + 7 ? 0 : 1]); }
  for (let x = hx0 + 6; x < hx1 - 4; x += 15) { for (let h = hs + 2; h <= hs + 10; h++) img.px(x, y(h), IR[h > hs + 8 ? 4 : 2]); rc(img, x + 1, y(hs + 4), 2, 2, BLE[3]); }
  // ---- the deckhouse: tarred boards (upright), a cambered roof with a lit edge, a window with a dim lamp inside, a stovepipe with a cowl
  const dx0 = 130, dx1 = 170, ds = Math.round(sheer(150));
  for (let x = dx0; x < dx1; x++) for (let h = ds + 1; h <= ds + 22; h++) { const b = (x - dx0) % 6; img.px(x, y(h), TAR[b === 0 ? 1 : b === 5 ? 4 : 3]); }
  for (let x = dx0 - 2; x < dx1 + 2; x++) { const u = (x - dx0 + 2) / (dx1 - dx0 + 4), c = Math.round(Math.sin(u * Math.PI) * 1.5); img.px(x, y(ds + 24 + c), x > 150 ? CL[4] : CL[3]); img.px(x, y(ds + 23 + c), BLE[3]); img.px(x, y(ds + 23), BLE[2]); if (c > 0) img.px(x, y(ds + 24), BLE[2]); }
  const wx = 140, wy = y(ds + 16); rc(img, wx - 1, wy - 1, 10, 9, BLE[2]); hl(img, wx - 1, wy - 1, 10, BLE[4]); for (let j = 0; j < 7; j++) for (let i = 0; i < 8; i++) img.px(wx + i, wy + j, j < 2 || i > 5 ? FL[0] : FL[1]); vl(img, wx + 3, wy, 7, BLE[1]); hl(img, wx, wy + 3, 8, BLE[1]);
  for (let h = ds + 24; h <= ds + 38; h++) { img.px(160, y(h), IR[1]); img.px(161, y(h), IR[3]); img.px(162, y(h), IR[4]); } for (let j = 0; j < 3; j++) hl(img, 159 - j, y(ds + 40) + j, 5 + j * 2, IR[j === 0 ? 4 : j === 1 ? 3 : 1]); rc(img, 159, y(ds + 28), 5, 2, IR[3]); hl(img, 159, y(ds + 28), 5, IR[4]);
  // a water cask lashed against the deckhouse's after end
  for (let j = 0; j < 12; j++) { const v = (j + 0.5) / 12, hw = 5 + Math.sin(v * Math.PI) * 1; for (let x = Math.round(178 - hw); x < Math.round(178 + hw); x++) { const u = (x + 0.5 - (178 - hw)) / (2 * hw); img.px(x, y(ds + 12) + j, (j === 2 || j === 9) ? IR[2 + (u > 0.6 ? 1 : 0)] : OAK[cl(2 + cylTone(u), 0, 5)]); } }
  // ---- the riding light: a tarred lamp pole stepped on the deckhouse roof (a block under its heel, two iron stays to the roof's ends), an iron
  // arm at its head and the ship's lantern hung from it, high enough to be seen across the water (the game lights it; flame 72 over the foot)
  const lp = 135, rf = ds + 24; rc(img, lp - 2, y(rf + 2), 7, 2, TAR[3]); hl(img, lp - 2, y(rf + 2), 7, TAR[5]);
  for (let h = rf + 3; h <= 88; h++) { img.px(lp, y(h), TAR[1]); img.px(lp + 1, y(h), TAR[3]); img.px(lp + 2, y(h), h % 7 < 4 ? TAR[5] : TAR[4]); }
  for (let i = -1; i <= 3; i++) img.px(lp + i, y(89), TAR[i > 1 ? 5 : 3]);
  for (const [x0, x1] of [[dx0 + 1, lp], [dx1 - 3, lp + 2]]) line(img, x0, y(rf + 1), x1, y(rf + 16), IR[2]);
  for (const h of [rf + 16, 78]) { hl(img, lp - 1, y(h), 5, IR[3]); hl(img, lp - 1, y(h) + 1, 5, IR[1]); }
  for (let x = lp - 10; x <= lp + 1; x++) { img.px(x, y(85), IR[x > lp - 3 ? 4 : 3]); img.px(x, y(84), IR[2]); } line(img, lp - 6, y(84), lp, y(80), IR[2]);
  rc(img, lp - 10, y(85), 2, 3, IR[3]);
  const fl = shipLantern(img, lp - 9, y(83), { w: 7, gh: 5 });
  // ---- the water: level, in front of her boot-top and the pile's foot
  waterBand(img, 0, y(6), 224, 7, { seed: 5 });
  return [fl];
});

export const ITEMS = [
  lg('lg_tide_post', 'The tide post: a tarred oak post driven in the silt, an iron cap and an iron fish vane; a painted gauge board in feet (figures 1..9, a foot 11 px) flaking to the tar, stained and greened below the flood line, barnacles low down; step irons; a little oak gallows with a bronze warning bell (lip at 146) and its pull rope led by a fairlead to a cleat at hand height', 'floor', tidePost),
  lg('lg_boat_shelter', 'A 4 m clinker skiff turned over on two bleached trestles as a shelter: lands lit along each lap, clench nails, a copper tingle on her bottom, an iron stovepipe through her planks, a net hung drying over her bow with cork floats, crab pots and a coil of line in her shade, an oar leant on her transom, an unlit lantern on a nail', 'floor', boatShelter),
  lg('lg_fish_stage', 'A fish-drying stage: three tarred posts, two bleached rails with knee braces and rope lashings, a curtain of stockfish hung over both rails, slatted eel pots stacked under it, a ladder to the top rail', 'floor', fishStage),
  lg('lg_moored_barge', 'A river lighter moored in still water: tarred carvel hull with bleached wales, bow bitts with the hawser made fast to a pile, a hatch under a tarpaulin with battens and wedges, a deckhouse with a dim lit window and a stovepipe, a lashed water cask, a barn-door rudder on pintles with a curved tiller, a riding light on a pole off the deckhouse roof (flames, 72 over the foot)', 'floor', barge),
];
