// The Gallery of Mirrors scenery: WALL pieces (this part and _scenery_x), CEILING pieces (_scenery_y) and FRONT-layer pieces (_scenery_z).
// Kit: _scenery_kit2.mjs. Silver, black lacquer, glass and crape; one light from the upper right; outline ENV.deep[0].
// ROSTER (key, title, size w x h px as baked, [foot over the floor when not the default 48], what it is and why it belongs)
// wall (sw_, mounted on the back wall; no side over 72; each shows how it is fixed)
//  sw_witch_ball     Convex mirror               36x50  a convex glass (a fish-eye ghost of the room, one hard window spot) in a reeded silver frame,
//                                                        silver balls in a black lacquer hollow; hung on a picture cord from a nail, an acorn pendant below
//  sw_bras           Two-light wall bracket      43x43  a lacquer cartouche plate screwed to the wall, two S-scroll silver arms with drip pans and
//                                                        smoked-glass chimneys round the candles (flames 85 over the floor), a pendant drop
//  sw_star_crack     Star-cracked glass          32x45  a lacquer frame with a silver bead on a picture cord: the glass star-cracked from a blow, the
//                                                        shards a tone apart, one shard gone to show the backing boards and torn paper
//  sw_bell_plaque    The bell tablet             32x46  a black lacquer tablet with re-entrant corners on a ring and nail: the castle's bell laid in
//                                                        silver leaf, cracked from the lip, the leaf tarnished in patches; a gloss at the upper right
//  sw_etched_glass   Venetian glass              30x63  a Venetian mirror: border panes of mirror etched with scrolls, a twisted glass rope, glass
//                                                        rosettes over the screws, a scrolled, pierced glass crest; a ring and a link to a wall screw
//  sw_veiled_glass   Mirror veiled in crape      35x59  a mirror with silver corner blocks under black crape caught on its hook: folds from the knot,
//                                                        the crape slid off the right corner, a wedge of glass showing, one tail
//  sw_crooked_frame  Empty silver frame, askew   42x61  a carved silver-leaf frame with nothing in it, slipped askew on its cord: leaf-and-dart, a
//                                                        shell crest, tarnish black in the hollows, the leaf rubbed to the gesso where hands lifted it
//  (wall pieces 8..13 in _scenery_x)
import * as LK from './_large_kit.mjs';
import { Img, mk, item, lift, over, block, screw, ring, link, chain, chainS, hook, cord, path, flameStub, solid, ball, lathe, moulding, mouldingRing, profile, mirror, starCrack,
  foldTone, crimp, segD, circD, ellD, boxD, smin, vn, keepClusters, step, stepAt, shade, H, idx, cl, frac, lerp, clamp, LX, LY,
  OL, SV, LQ, MG, CY, CR, FX, VL, SK, ST, MB, I, WD, BK, DP, FL, MO, MS, GL, PO, HL, LM, RB, RG, DT, HR, SH, HM, WX } from './_scenery_kit2.mjs';

// ------------------------------------------------------------ sw_witch_ball
// (round 1: redrawn by the LARGE builder; the beaded ring and its centre spot read as a clock) a convex mirror: a plain reeded silver ring,
// two reeds lit on their upper right; a bell for its finial on a turned socket; the glass bulging, so the room is drawn round in it: a window
// high on its right with its bars bowed, the floor's dark band curving across its lower part, the rim falling dark; nothing at its centre
const witchBall = () => LK.mk(38, 52, (img) => { const { SV, GL, idx, turned, bell } = LK, cx = 19, cy = 33, R0 = 15, RG = 11;
  for (let Y = cy - R0 - 1; Y <= cy + R0 + 1; Y++) for (let X = cx - R0 - 1; X <= cx + R0 + 1; X++) { const dx = X + 0.5 - cx, dy = Y + 0.5 - cy, r = Math.hypot(dx, dy); if (r >= R0) continue;
    const lit = (dx * 0.6 - dy * 0.8) / (r || 1);
    if (r >= RG) { const k = Math.floor(r - RG); const prof = [[2, -1], [4, 1], [3, 0], [5, 1]][Math.min(3, k)]; let t = prof[0] + (prof[1] > 0 ? (lit > 0.35 ? 2 : lit > -0.35 ? 0 : -1) : prof[1] < 0 ? (lit > 0.35 ? -1 : lit < -0.35 ? 1 : 0) : 0);
      img.px(X, Y, idx(SV, t)); continue; }
    const u = dx / RG, v = dy / RG, q = u * u + v * v, nz = Math.sqrt(Math.max(0, 1 - q)), a = u / (0.45 + nz), b = v / (0.45 + nz);
    let t = 3; if (b > 0.12 && b < 0.36) t = 1;                                                                                  // the floor's band
    else if (a > 0.08 && a < 0.52 && b > -0.62 && b < -0.1) t = Math.abs(a - 0.3) < 0.045 || Math.abs(b + 0.36) < 0.05 ? 2 : a > 0.4 ? 5 : 6;   // the window
    else if (b >= 0.36) t = 2; else if (a < -0.35 && b < 0) t = 2;                                                               // the floor; the far wall's shadow
    if (q > 0.62) t -= 1; if (q > 0.86) t -= 1; img.px(X, Y, idx(GL, t)); }
  turned(img, cx, [[cy - R0 - 5, 1.4], [cy - R0 - 3, 2.4], [cy - R0 - 1, 2], [cy - R0 + 1, 3]], SV, 4);                         // the socket
  const by = cy - R0 - 15; turned(img, cx, [[by, 1.5], [by + 1, 2.5], [by + 3, 2.8], [by + 6, 3.2], [by + 8, 4.4], [by + 9, 5.4], [by + 10, 5.2]], SV, 4);   // the bell: crown, waist, lip
  for (let X = cx - 5; X <= cx + 4; X++) if (img.a(X, by + 10)) img.px(X, by + 10, X > cx + 1 ? SV[5] : SV[2]);
  img.px(cx - 1, by - 2, SV[4]); img.px(cx, by - 2, SV[6]); img.px(cx - 2, by - 1, SV[3]); img.px(cx + 1, by - 1, SV[5]);                 // its ring
  turned(img, cx, [[cy + R0 - 1, 2.4], [cy + R0 + 1, 1.6], [cy + R0 + 3, 2.2], [cy + R0 + 4, 1]], SV, 3);                     // a turned drop
  return []; });

// ------------------------------------------------------------ sw_bras
// a two-light wall bracket (bras de lumière): a black lacquer cartouche plate with a silver bead, screwed to the wall top and foot; from a
// silver rosette two S-scroll arms swing out and up, each to a drip pan, a candle cup and a tall chimney of smoked glass round the candle (the
// candle a dim shape through the glass, never a pale stick), the flame inside; a turned drop under the plate
const bras = () => mk(47, 44, (img) => { const cx = 23.5, top = 5, bot = 37;
  // the plate: an ogee head to a knob, straight sides waisted at the arms, a rounded tongue at the foot
  const plate = (X, Y) => { const v = (Y - top) / (bot - top); if (v < 0 || v > 1) return 1; const hw = v < 0.18 ? 1 + v / 0.18 * 4.8 : v < 0.62 ? 5.8 - Math.sin((v - 0.18) / 0.44 * Math.PI) * 1.1 : 5.8 * Math.sqrt(Math.max(0, 1 - ((v - 0.62) / 0.38) ** 2)); return Math.abs(X - cx) - hw; };
  profile(img, plate, [cx - 8, top - 1, cx + 8, bot + 1], [[3, 1], [5, 1], [1, -1], [2, 0], [2, 0], [2, 0], [2, 0]], LQ);
  // the silver bead round the plate (ring 1 of the profile, re-laid in silver)
  for (let y = top; y <= bot; y++) for (let x = Math.floor(cx - 8); x <= Math.ceil(cx + 8); x++) { const s = plate(x + 0.5, y + 0.5); if (s > -1 || s < -2) continue; const g = plate(x + 1, y + 0.5) - plate(x, y + 0.5), gy = plate(x + 0.5, y + 1) - plate(x + 0.5, y);
    const l = g * LX + gy * LY; img.px(x, y, SV[l > 0.3 ? 5 : l < -0.3 ? 2 : (y % 2 ? 3 : 4)]); }
  // a gloss line down the lacquer's east half, the screws, the knob on the head
  for (let y = top + 6; y <= bot - 6; y++) if (H(0, y >> 2, 3) > 0.25) over(img, Math.round(cx + 2), y, LQ[4]);
  screw(img, Math.round(cx) - 1, top + 4); screw(img, Math.round(cx) - 1, bot - 4); ball(img, cx, top - 1.5, 1.5, SV, 4);
  // the arms: an S-scroll each side from the rosette, out low, then up to the cup; a curl under each bend
  const ay = 25, cupY = 17;
  for (const f of [-1, 1]) { const ex = cx + f * 16;
    cord(img, [[cx + f * 2, ay], [cx + f * 7, ay + 3.5], [cx + f * 12, ay + 3], [ex, ay - 1], [ex, cupY + 2.5]], { w: 2, R: SV, b: 4 });
    cord(img, [[cx + f * 10, ay + 3.4], [cx + f * 9.5, ay + 6.5], [cx + f * 11.4, ay + 7.6], [cx + f * 12.6, ay + 6]], { w: 1, R: SV, b: 4 });
    // the drip pan, the cup, the chimney of smoked glass with the candle dim in it and the wick burning
    lathe(img, ex, cupY + 1, [[0, 4.5], [1, 4.5], [2, 1.6]], SV, 4); lathe(img, ex, cupY - 2, [[0, 2.2], [2, 2.4], [3, 1.8]], SV, 3);
    // the chimney: glass you see through (the wall dark behind it), so mostly its rims, its two sides and a streak where it bellies to the light
    const gx0 = ex, gb = cupY - 2, gt = gb - 13, hwAt = (y) => { const v = (y - gt) / (gb - gt); return 2.3 + Math.sin(Math.min(1, v * 1.2) * Math.PI) * 1.4 - (v > 0.92 ? 0.5 : 0); };
    for (let y = gt; y < gb; y++) { const hw = hwAt(y), xa = Math.round(gx0 - hw), xb = Math.round(gx0 + hw) - 1;
      for (let x = xa; x <= xb; x++) { const u = (x + 0.5 - (gx0 - hw)) / (2 * hw); let c = MS[0]; if (x === xa) c = SK[4]; else if (x === xb) c = SK[6]; else if (u > 0.62 && u < 0.8 && y > gt + 2 && y < gb - 4) c = SK[5];
        img.px(x, y, c); } }
    for (let x = Math.round(gx0 - hwAt(gt)); x <= Math.round(gx0 + hwAt(gt)) - 1; x++) img.px(x, gt, SK[x > gx0 ? 7 : 5]);
    // the candle stub inside, dimmed by the smoked glass, its wick
    for (let y = gb - 6; y < gb; y++) { img.px(Math.round(gx0) - 1, y, MS[1]); img.px(Math.round(gx0), y, MS[2]); }
    img.px(Math.round(gx0), gb - 7, DP[1]); }
  // the rosette the arms spring from and the drop under the plate
  ball(img, cx, ay, 2.6, SV, 3, { crown: 0.6 }); img.px(Math.round(cx), ay, SV[1]);
  lathe(img, cx, bot + 1, [[0, 1.8], [1, 2.2], [3, 1.0], [5, 0.5]], SV, 3);
  return [[Math.round(cx - 16), cupY - 10], [Math.round(cx + 16), cupY - 10]]; }, (img) => {
  for (const f of [-1, 1]) { const x = Math.round(23.5 + f * 16); flameStub(img, x, 17 - 10); } });

// ------------------------------------------------------------ sw_star_crack
// a dressing glass in a flat black lacquer frame with a silver bead, hung on a picture cord from a nail: struck once low on the left, it starred
// out to the frame, two rings of chord cracks round the blow, every shard tilted a little its own way; one shard by the blow has fallen out and
// shows the dark backing boards behind and the torn paper that sealed them; a hairline crack in the lacquer at the foot mitre
const starCrack0 = () => mk(32, 46, (img) => { const fx = 1, fy = 10, fw = 30, fh = 34, gx0 = fx + 6, gy0 = fy + 6, gx1 = fx + fw - 7, gy1 = fy + fh - 7;
  moulding(img, fx, fy, fw, fh, [[3, 1], [2, 0], [2, 0], [3, 1], [1, -1]], LQ, { orn: (x, y, side, d, a, t) => (d === 1 && (side === 'T' || side === 'R') && H(a >> 2, d, 5) > 0.35 ? 5 : t) });
  moulding(img, fx + 5, fy + 5, fw - 10, fh - 10, [[4, 1]], SV);
  const inG = (x, y) => x >= gx0 && y >= gy0 && x <= gx1 && y <= gy1;
  mirror(img, inG, gx0, gy0, gx1, gy1, { hz: 0.68, win: [0.72, 0.13, 0.12], pil: [0.3], fox: 0.42, seed: 3, glints: [[gx1 - 2, gy0 + 3, 6], [gx1 - 1, gy0 + 7, 4]] });
  const ix = gx0 + 5.5, iy = gy0 + 15.5;
  // the lost shard: a wedge between two rays by the blow, the backing boards and torn paper behind it
  const lost = (x, y) => { const dx = x + 0.5 - ix, dy = y + 0.5 - iy, r = Math.hypot(dx, dy), a = Math.atan2(dy, dx); return r > 1.8 && r < 7.5 && a > -0.55 && a < 0.42 && inG(x, y); };
  for (let y = gy0; y <= gy1; y++) for (let x = gx0; x <= gx1; x++) if (lost(x, y)) { const board = x < ix + 4 ? 0 : 1, paper = y > iy + 1 + (x - ix) * 0.2 && x < ix + 6; let c = WD[board ? 1 : 2]; if (x === Math.round(ix + 4)) c = WD[0]; if (H(x, y >> 2, 9) > 0.8) c = WD[1];
    if (paper) c = RB[H(x >> 1, y, 4) > 0.5 ? 2 : 1]; img.px(x, y, c); }
  for (let y = gy0; y <= gy1; y++) for (let x = gx0; x <= gx1; x++) if (lost(x, y) && (!lost(x, y - 1) || !lost(x + 1, y))) img.px(x, y, DP[0]);   // the glass's thickness shades the hole at its top and east
  starCrack(img, (x, y) => inG(x, y) && !lost(x, y), ix, iy, [[-2.1, 16], [-1.3, 18], [-0.62, 15], [0.55, 14], [1.25, 9], [1.9, 8], [2.7, 7], [3.4, 8]], { rings: [4.2, 9], seed: 11, box: [gx0, gy0, gx1, gy1] });
  // the lacquer's hairline at the foot mitre
  for (const [x, y] of [[fx + 2, fy + fh - 3], [fx + 3, fy + fh - 4], [fx + 3, fy + fh - 5], [fx + 4, fy + fh - 6]]) img.px(x, y, LQ[0]);
  // the cord: a nail high in the wall, the cord in a V down to the screw eyes behind the top rail
  const nx = Math.round(fx + fw / 2) - 1, ny = 1; screw(img, nx, ny, SV, 4);
  cord(img, [[nx + 0.5, ny + 2], [fx + 6, fy + 0.5]], { w: 1, R: RG, b: 2 }); cord(img, [[nx + 1, ny + 2], [fx + fw - 6, fy + 0.5]], { w: 1, R: RG, b: 3 });
  return []; });

// ------------------------------------------------------------ sw_bell_plaque
// a tablet of black lacquer with re-entrant corners, its edge moulded and laid in silver, hung on a ring from a silver-headed nail; on its field
// the castle's bell in silver leaf (crown loops, shoulder, waist, a flared lip with its sound-bow, the clapper's ball just showing), cracked up
// from the lip as the great bell is; the leaf gone black with tarnish round the crack and in the hollows; the window caught in the lacquer's
// gloss high on the east
const bellPlaque = () => mk(32, 46, (img) => { const x0 = 1.5, y0 = 6.5, x1 = 30.5, y1 = 44.5, rc = 5.2, cx = 16, corners = [[x0, y0], [x1, y0], [x0, y1], [x1, y1]];
  const tab = (X, Y) => { let d = boxD(X, Y, x0, y0, x1, y1); for (const [qx, qy] of corners) d = Math.max(d, rc - Math.hypot(X - qx, Y - qy)); return d; };
  profile(img, tab, [0, 4, 31, 45], [[5, 1], [3, -1], [1, -1], ...Array(14).fill([2, 0])], LQ);
  // the silver edge: an arris and a cove, laid over the lacquer's first two rings
  for (let y = 4; y < 46; y++) for (let x = 0; x < 32; x++) { const s = tab(x + 0.5, y + 0.5); if (s > 0 || s < -2) continue; const gx = tab(x + 1, y + 0.5) - tab(x, y + 0.5), gy = tab(x + 0.5, y + 1) - tab(x + 0.5, y), l = (gx * LX + gy * LY) * (s > -1 ? 1 : -1);
    img.px(x, y, SV[(s > -1 ? 4 : 3) + (l > 0.3 ? 1 : l < -0.3 ? -1 : 0) + (s > -1 && l > 0.85 ? 1 : 0)]); }
  // the gloss: the window twice in the lacquer, short hard bars high on the east, clear of the bell
  for (const [x, y, L] of [[27, 9, 5], [27, 12, 3], [24, 9, 2]]) for (let k = 0; k < L; k++) { img.px(x - k, y + k, LQ[k === 0 || k === L - 1 ? 4 : 5]); if (k < L - 1) img.px(x - k, y + k + 1, LQ[3]); }
  // the bell in silver leaf: a lathe profile on its own layer (so the sound-bow and the tarnish stay on it)
  const bell = new Set(), by = 14, prof = [[0, 2.2], [1, 3.4], [2, 4.2], [4, 4.6], [9, 5.0], [12, 6.2], [14, 7.6], [15, 8.4], [16, 8.4]];
  lathe(img, cx, by, prof, SV, 4, { tone: (x, y, t) => { bell.add(x + ',' + y); return t; } });
  const onB = (x, y) => bell.has(x + ',' + y);
  for (let x = cx - 9; x <= cx + 9; x++) { if (onB(x, by + 13)) img.px(x, by + 13, SV[x > cx + 1 ? 6 : x > cx - 4 ? 5 : 3]); if (onB(x, by + 14)) img.px(x, by + 14, SV[2]); }
  ring(img, cx - 2, by - 1.6, 0.5, 1.7, SV, 4); ring(img, cx + 2, by - 1.6, 0.5, 1.7, SV, 4); ring(img, cx, by - 2.4, 0.5, 1.7, SV, 5);
  ball(img, cx + 0.5, by + 18.4, 1.6, SV, 3);
  // the crack up from the lip on the west side, its east lip catching the light; tarnish blooms round its root and in the waist's hollow
  for (const [x, y] of [[cx - 4, by + 16], [cx - 4, by + 15], [cx - 3, by + 14], [cx - 3, by + 13], [cx - 3, by + 12], [cx - 2, by + 11], [cx - 2, by + 10], [cx - 2, by + 9]]) { img.px(x, y, SV[0]); if (onB(x + 1, y)) img.px(x + 1, y, SV[5]); }
  for (const [x, y] of [[cx - 6, by + 15], [cx - 5, by + 15], [cx - 6, by + 14], [cx - 5, by + 14], [cx - 4, by + 6], [cx - 4, by + 7], [cx - 3, by + 7], [cx - 4, by + 8]]) if (onB(x, y)) img.px(x, y, SV[2]);
  // the ring the tablet hangs by, through a loop on its head, on a silver-headed nail
  ring(img, cx, 4.5, 1.3, 2.6, SV, 4); screw(img, cx - 1, 0, SV, 5);
  // small silver rosettes in the four re-entrant corners
  for (const [qx, qy] of [[x0 + 3.6, y0 + 3.6], [x1 - 3.6, y0 + 3.6], [x0 + 3.6, y1 - 3.6], [x1 - 3.6, y1 - 3.6]]) ball(img, qx, qy, 1.4, SV, 3);
  return []; });

// ------------------------------------------------------------ sw_etched_glass
// a Venetian mirror, all glass: a round-headed plate of mirror in a border of mirror panes cut to shape, every pane bevelled and ETCHED with a
// running vine of scrolls (matte strokes on the dark silvering), a twisted glass rope between plate and border, glass rosettes over the screws
// at the joints, a scrolled glass crest pierced at its eyes, a shallow apron; it hangs by a silver ring and a link from a screw in the wall
const etchedGlass = () => mk(38, 66, (img) => { const cx = 19, ay = 33, ar = 8, px0 = cx - 8.5, px1 = cx + 8.5, py1 = 53, B = 5;
  const plate = (X, Y) => Y < ay ? Math.hypot(X - cx, Y - ay) - ar - 0.5 : boxD(X, Y, px0, ay - 1, px1, py1);
  const outer = (X, Y) => plate(X, Y) - B;
  // the crest (two scrolls and a fan with a knop) and the apron: glass pieces that join the border
  const crest = (X, Y) => { let d = ellD(X, Y, cx, 15.5, 6.2, 6.8); d = Math.min(d, circD(X, Y, cx - 7, 18.5, 3.4), circD(X, Y, cx + 7, 18.5, 3.4), circD(X, Y, cx, 7.5, 1.9)); return Math.max(d, Y - 24); };
  const apron = (X, Y) => Math.max(ellD(X, Y, cx, py1 + B - 1, 8.5, 5), py1 + B - 2 - Y);
  const all = (X, Y) => Math.min(outer(X, Y), crest(X, Y), apron(X, Y));
  const along = (X, Y) => Y < ay ? Math.atan2(Y - ay, X - cx) * (ar + 3) : Math.abs(X - cx) > 7.5 ? (Y - ay) + 30 : (X - cx) * 1.2 + 70;
  // glass everywhere first (border, crest, apron): bevelled at its cut edge, dark silvered body
  profile(img, all, [0, 0, 37, 65], [[4, 1], [3, 0], ...Array(30).fill([2, 0])], MG);
  // the etching: a running vine down each border strip, round the head and along the foot (matte strokes, never a broken speckle), a leaf at
  // each swell; radial flutes on the crest's fan, a ring round each scroll eye, a wave along the apron
  const vine = (pts) => { cord(img, pts, { w: 1, R: MG, b: 4 }); };
  const sideV = (x0, ph) => { const pts = []; for (let y = ay - 1; y <= py1 + 1; y += 1) pts.push([x0 + 1.0 * Math.sin((y + ph) / 1.7), y]); vine(pts);
    for (let y = ay + 1; y < py1; y += 6) { const xx = Math.round(x0 + 1.0 * Math.sin((y + ph) / 1.7) + (Math.sin((y + ph) / 1.7) > 0 ? 1 : -1)); img.px(xx, y, FX[1]); img.px(xx, y + 1, MG[4]); } };
  sideV(px0 - 2.5, 0); sideV(px1 + 2.0, 2.6);
  { const pts = []; for (let a = Math.PI; a <= 2 * Math.PI + 0.001; a += 0.08) { const r = ar + 3 + 0.9 * Math.sin(a * 9); pts.push([cx + Math.cos(a) * r, ay + Math.sin(a) * r]); } vine(pts); }
  { const pts = []; for (let x = px0 - 1; x <= px1 + 1; x += 1) pts.push([x, py1 + 3 + 0.9 * Math.sin(x / 1.6)]); vine(pts); }
  for (let y = 0; y < 66; y++) for (let x = 0; x < 38; x++) { const X = x + 0.5, Y = y + 0.5; if (crest(X, Y) > -1.2 || outer(X, Y) < 0.5) continue; const r1 = Math.hypot(X - cx + 7, Y - 18.5), r2 = Math.hypot(X - cx - 7, Y - 18.5), rf = Math.hypot(X - cx, (Y - 21) * 0.8), af = Math.atan2(Y - 21, X - cx);
    if (Math.abs(r1 - 2.0) < 0.5 || Math.abs(r2 - 2.0) < 0.5) img.px(x, y, MG[4]); else if (rf > 2.5 && rf < 7.5 && frac((af + 4) * 9 / Math.PI) < 0.22) img.px(x, y, MG[af > -1.5 ? 4 : 3]); }
  // the twisted glass rope round the plate
  for (let y = 0; y < 66; y++) for (let x = 0; x < 38; x++) { const pd = plate(x + 0.5, y + 0.5); if (pd < 0 || pd >= 1.6) continue; const tw = ((x + y) >> 1) % 2; img.px(x, y, MG[tw ? 5 : 2]); }
  // the plate: the ghost room, a window ghost, foxing at the foot, glints high on the east
  const inP = (x, y) => plate(x + 0.5, y + 0.5) < 0;
  mirror(img, inP, Math.floor(px0), ay - ar - 1, Math.ceil(px1), py1, { hz: 0.7, win: [0.32, 0.14, 0.12], pil: [0.72], fox: 0.36, seed: 5, glints: [[cx + 6, ay - 2, 5], [cx + 7, ay + 2, 4]] });
  // rosettes of glass over the screws where the panes meet, each a little flower with a silver pin
  for (const [x, y] of [[px0 - 0.5, ay], [px1 + 0.5, ay], [px0 - 0.5, ay + 10], [px1 + 0.5, ay + 10], [px0 - 0.5, py1 + 0.5], [px1 + 0.5, py1 + 0.5], [cx, ay - ar - 1], [cx, py1 + 0.8]]) {
    for (const [dx, dy, t] of [[0, -1, 4], [1, 0, 5], [-1, 0, 3], [0, 1, 3]]) img.px(Math.round(x - 0.5) + dx, Math.round(y - 0.5) + dy, MG[t]); img.px(Math.round(x - 0.5), Math.round(y - 0.5), SV[6]); }
  // the piercings at the crest's scroll eyes (the wall shows through)
  for (const [qx, qy] of [[cx - 7, 18.5], [cx + 7, 18.5]]) for (let y = qy - 2; y <= qy + 1; y++) for (let x = qx - 2; x <= qx + 1; x++) if (Math.hypot(x + 0.5 - qx, y + 0.5 - qy) < 1.0) img.px(x, y, 0);
  return []; }, (img) => { const cx = 19; ring(img, cx, 4.6, 0.6, 1.9, SV, 4); link(img, cx, 1.5, false, 3, 4); screw(img, cx - 1, 0, SV, 5); });

// ------------------------------------------------------------ sw_veiled_glass
// a mirror veiled for the death no one mourned: a black lacquer frame with silver corner blocks, black crape thrown over it and caught up in a
// knot on the hook it hangs from; the folds fan out from the knot and widen as they fall, crimped as crape is; the crape has slid off the top
// east corner, so the corner block and a wedge of the glass show, dim and cold, and the cloth falls on the west past the frame to one point
const veiledGlass = () => mk(40, 60, (img) => { const fx = 5, fy = 10, fw = 30, fh = 40, gx = 18.5, gy = 6.5;
  moulding(img, fx, fy, fw, fh, [[3, 1], [2, 0], [2, 0], [1, -1]], LQ, { orn: (x, y, side, d, a, t) => (d === 1 && side === 'R' && H(0, a >> 2, 4) > 0.3 ? 4 : t) });
  moulding(img, fx + 4, fy + 4, fw - 8, fh - 8, [[4, 1]], SV);
  for (const [qx, qy] of [[fx, fy], [fx + fw - 6, fy], [fx, fy + fh - 6], [fx + fw - 6, fy + fh - 6]]) { moulding(img, qx, qy, 6, 6, [[4, 1], [3, 0], [3, 0]], SV); ball(img, qx + 3, qy + 3, 1.3, SV, 4); }
  const inG = (x, y) => x >= fx + 5 && y >= fy + 5 && x <= fx + fw - 6 && y <= fy + fh - 6;
  mirror(img, inG, fx + 5, fy + 5, fx + fw - 6, fy + fh - 6, { hz: 0.7, win: [0.7, 0.14, 0.15], pil: [0.4], fox: 0.45, seed: 9, glints: [[fx + fw - 8, fy + fh - 13, 4]] });
  // the crape: its outline, then folds fanned from the knot (tight and dark near it, wide and lit lower down), crimped, a hem along its edge
  const C = [[gx - 3, gy], [10, 8.5], [5, 9.5], [2.5, 12], [2.2, 22], [2.6, 36], [3.6, 48], [5.5, 58], [8.5, 53.5], [14, 49], [20, 44], [26, 39.5], [32.5, 35.5], [32, 27], [30, 18], [27.5, 12], [23, 8], [gx + 2, gy]];
  const cm = new Img(40, 60); cm.poly(C, 0xff000000); const inC = (x, y) => cm.a(x, y) > 0;
  for (let y = 0; y < 60; y++) for (let x = 0; x < 40; x++) { if (!inC(x, y)) continue; const dx = x + 0.5 - gx, dy = y + 0.5 - gy, r = Math.hypot(dx, dy), a = Math.atan2(dx, dy);
    const ph = a * (2.6 + 3 / (1 + r * 0.08)) + Math.sin(r / 6) * 0.25 + 0.3 + (vn(a * 4 + 3, r / 9, 5) - 0.5) * 1.1 * Math.min(1, r / 14); let t = 2 + (r < 7 ? Math.min(0, foldTone(ph, 1)) : foldTone(ph, r > 18 ? 2 : 1));
    if (r < 4) t = 1; if (t >= 3 && vn(a * 6, r / 5, 8) < 0.3) t -= 1; img.px(x, y, idx(CR, t - (t > 1 ? 0 : 0))); }
  // where the cloth rides over the top-west corner block it bunches: a lit crest and a shadow under it
  for (const [x, y, t] of [[5, 10, 4], [6, 10, 4], [7, 10, 3], [4, 11, 3], [5, 12, 1], [6, 12, 1], [7, 12, 1], [8, 11, 1]]) if (inC(x, y)) img.px(x, y, CR[t]);
  crimp(img, inC, 2, 9, 34, 58, CR, 6);
  // the hem: a turned edge along the bottom of the crape, a dark line under a lit lip, a small tear near the point
  for (let y = 0; y < 60; y++) for (let x = 0; x < 40; x++) { if (!inC(x, y) || inC(x, y + 1) || y < 30) continue; img.px(x, y, CR[1]); if (inC(x, y - 1)) img.px(x, y - 1, CR[3]); }
  for (const [x, y] of [[11, 51], [12, 51], [11, 50]]) img.px(x, y, 0);
  // the knot round the hook, the hook's plate and its screw above
  solid(img, (X, Y) => ellD(X, Y, gx, gy + 0.5, 3.6, 2.4), CR, 2, { box: [gx - 5, gy - 3, gx + 5, gy + 4], hw: 1.6, crown: 0.7 });
  for (const [x, y] of [[gx - 2, gy + 1], [gx + 1, gy - 1]]) img.px(Math.round(x), Math.round(y), CR[1]);
  block(img, Math.round(gx) - 2, 0, 4, 3, I, 2, { hi: 1 }); screw(img, Math.round(gx) - 1, 0, I, 3); img.px(Math.round(gx) - 1, 3, I[2]); img.px(Math.round(gx), 3, I[4]);
  return []; });

// ------------------------------------------------------------ sw_crooked_frame
// a picture frame with no picture: carved and laid in silver leaf (an arris, a torus, a black hollow, a band of leaf-and-dart, a bead at the
// sight edge), a shell on the top rail and rosettes in the corners; one screw eye has pulled, so it hangs askew on its cord from a picture hook;
// tarnish black in the hollows, the leaf rubbed through to the grey gesso where hands have lifted it; nothing inside (the wall shows through)
const crookedFrame = () => mk(50, 64, (img) => { const cx = 25, cy = 36, W = 36, Hh = 46, th = -0.075, ct = Math.cos(th), sn = Math.sin(th), RL = 8;
  const toL = (x, y) => { const dx = x + 0.5 - cx, dy = y + 0.5 - cy; return [dx * ct + dy * sn, -dx * sn + dy * ct]; };
  const toW = (u, v) => [cx + u * ct - v * sn, cy + u * sn + v * ct];
  // the cord first (the frame hides where it goes behind the top rail): the hook in the wall, the cord to the two screw eyes
  const hk = [27, 3], eL = toW(-11, -Hh / 2 + 7), eR = toW(11, -Hh / 2 + 7);
  cord(img, [[hk[0], hk[1] + 2], eL], { w: 1, R: RG, b: 2 }); cord(img, [[hk[0] + 0.5, hk[1] + 2], eR], { w: 1, R: RG, b: 3 });
  const prof = [[5, 1], [4, 1], [2, -1], [1, 0], [4, 0], [4, 0], [3, -1], [1, 0]];
  for (let y = 0; y < 64; y++) for (let x = 0; x < 50; x++) { const [u, v] = toL(x, y), dT = v + Hh / 2, dB = Hh / 2 - v, dL = u + W / 2, dR = W / 2 - u, d = Math.min(dT, dB, dL, dR); if (d < 0 || d >= RL) continue;
    const ring = Math.floor(d), side = d === dT ? 'T' : d === dB ? 'B' : d === dR ? 'R' : 'L', [b0, f] = prof[ring], lit = { T: 1, R: 1, B: -1, L: -1 }[side] * f; let t = b0 + (lit > 0 ? 1 : lit < 0 ? -1 : 0);
    if (side === 'T' && ring === 0) t += 1;
    const a = side === 'T' || side === 'B' ? u : v, k = ((Math.floor(a + 40) % 5) + 5) % 5;
    if (ring === 4 || ring === 5) { if (k === 0) t = 2; else if (ring === 4 && k === 3) t = 6; else if (ring === 5 && k === 1) t = 3; else if ((side === 'B' || side === 'L') && ring === 5) t = 3; }
    // tarnish in the hollow and the leaf rubbed through low on the east rail and the foot
    if (ring === 3 && vn(a / 3, side.charCodeAt(0), 2) > 0.6) t = 0;
    const rub = (side === 'R' && v > 6) || (side === 'B' && u > 4); if (rub && ring <= 2 && vn(a / 2.5, ring * 2, 7) > 0.52) { img.px(x, y, ring === 0 ? LM[1] : LM[0]); continue; }
    img.px(x, y, idx(SV, t)); }
  // the corner rosettes and the shell on the top rail (fanned ribs, a lit rim)
  for (const [u, v] of [[-W / 2 + 4, -Hh / 2 + 4], [W / 2 - 4, -Hh / 2 + 4], [-W / 2 + 4, Hh / 2 - 4], [W / 2 - 4, Hh / 2 - 4]]) { const [x, y] = toW(u, v); ball(img, x, y, 2.3, SV, 3, { crown: 0.6 }); img.px(Math.round(x - 0.5), Math.round(y - 0.5), SV[1]); }
  for (let y = 0; y < 64; y++) for (let x = 0; x < 50; x++) { const [u, v] = toL(x, y), r = Math.hypot(u, (v + Hh / 2) * 1.15); if (v > -Hh / 2 + 1 || r > 7) continue; const a = Math.atan2(-(v + Hh / 2), u), rib = frac(a * 7 / Math.PI) < 0.3;
    img.px(x, y, SV[r > 6 ? (u > 0 ? 6 : 4) : rib ? 2 : u > 1 ? 5 : 4]); }
  // the picture hook in the wall
  block(img, hk[0] - 1, hk[1] - 2, 3, 3, SV, 3, { hi: 1 }); img.px(hk[0], hk[1] + 1, SV[5]); img.px(hk[0] + 1, hk[1] + 2, SV[4]);
  return []; });

export const ITEMS = [
  item('sw_witch_ball', 'Convex mirror', 'wall', witchBall),
  item('sw_bras', 'Two-light wall bracket', 'wall', bras),
  item('sw_star_crack', 'Star-cracked glass', 'wall', starCrack0),
  item('sw_bell_plaque', 'The bell tablet', 'wall', bellPlaque),
  item('sw_etched_glass', 'Venetian glass', 'wall', etchedGlass),
  item('sw_veiled_glass', 'Mirror veiled in crape', 'wall', veiledGlass),
  item('sw_crooked_frame', 'Empty silver frame, askew', 'wall', crookedFrame),
];
