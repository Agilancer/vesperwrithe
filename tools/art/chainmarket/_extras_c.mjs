// trim: door, window and shutter frames, arch springers, cornices, stoop and coping. Roster in _extras_a.mjs.
// Every doorway here has an opening 42 wide and 72 tall INSIDE the jambs AFTER the outline (the outline eats a pixel at each reveal, so the
// cut is 44 x 73 before it); the cut runs to the foot of the picture, where the floor is. Steps stand OUTSIDE the jambs (stoop_step).
import { D, Img, ST, HL, DP, IR, WD, BK, EA, GR, BZ, WX, SK, hash, idx, hl, vl, rc, over, lineC, lm, LT, ashlar, stud, bolt, oak, peg, padlock, done, CL, OL } from './_extras_kit.mjs';

// a stack of dressed jamb stones x..x+w, from y0 down h px: courses of 12, warm and cool alternating
const jambStack = (img, x, w, y0, h, seed, flip = 0) => {
  const n = Math.round(h / 12), ch = h / n; let y = y0;
  for (let c = 0; c < n; c++) { const hh = Math.round(y0 + (c + 1) * ch) - y, alt = hash(c + flip * 7, seed, 5) > 0.86, b = 5 + (hash(c, seed, 2) > 0.8 ? -1 : 0);
    lm(img, x, y, w, hh, { alt, b }); if (c % 3 === 1) { hl(img, x + 1, y + 3, Math.max(2, w - 3), LT(alt, b - 1)); } y += hh; }
  vl(img, x + w - 1, y0, h, ST[3]); };
// a long lintel stone with two joints and a brass-pinned plaque in its middle
const lintelStone = (img, x, y, w, h, o = {}) => {
  lm(img, x, y, w, h, { alt: !!o.alt, b: 5, hi: 1, rim: true });
  hl(img, x + 1, y + h - 3, w - 2, ST[2]); hl(img, x + 1, y + h - 2, w - 2, ST[1]);          // the soffit chamfer in shade
  for (const jx of o.joints || [Math.round(w * 0.3), Math.round(w * 0.7)]) { vl(img, x + jx, y + 1, h - 4, ST[1]); vl(img, x + jx + 1, y + 1, h - 4, LT(!!o.alt, 6)); }
  if (o.plaque !== false) { const px = x + Math.round(w / 2) - 6, py = y + Math.round((h - 4) / 2) - 3; rc(img, px, py, 12, 6, BZ[3]); hl(img, px, py, 12, BZ[5]); vl(img, px + 11, py + 1, 5, BZ[4]); hl(img, px, py + 5, 12, BZ[1]); stud(img, px + 1, py + 1); stud(img, px + 9, py + 1);
    hl(img, px + 4, py + 2, 4, BZ[1]); hl(img, px + 3, py + 3, 6, BZ[2]); } };
// a projecting cap (cornice board): moon-rim on the top, a shaded underside
const capRow = (img, x, y, w, h = 3, alt = false) => { lm(img, x, y, w, h, { alt, b: 5, hi: 1, rim: true }); hl(img, x, y + h - 1, w, ST[2]); };
// a measure helper for the reader: nothing here

// ---------------------------------------------------------------- door_frame_shop: stone jambs, a plain lintel with a brass-pinned plaque. Cut 44 x 73 pre-outline.
const doorShop = () => {
  const img = new Img(62, 89), W = 62, yo = 16;
  jambStack(img, 1, 8, yo, 73, 3, 0); jambStack(img, 53, 8, yo, 73, 5, 1);
  lintelStone(img, 1, 4, 60, 12, { plaque: true });
  capRow(img, 0, 1, 62, 3);
  hl(img, 9, yo - 1, 44, ST[1]);                                                                   // shadow under the lintel
  for (const y of [yo + 9, yo + 33, yo + 57]) { hl(img, 2, y, 5, ST[2]); }                           // chisel draft nicks
  // a plinth foot: darker, a course of 6
  rc(img, 1, 83, 8, 6, ST[3]); rc(img, 53, 83, 8, 6, ST[3]); hl(img, 1, 83, 8, ST[5]); hl(img, 53, 83, 8, ST[5]);
  stud(img, 3, 46); stud(img, 55, 30);
  return done(img); };

// ---------------------------------------------------------------- door_frame_transom: jambs, a transom stone, a barred fanlight above it, a head lintel
const doorTransom = () => {
  const img = new Img(62, 109), yo = 36;
  jambStack(img, 1, 8, 14, 95, 7, 1); jambStack(img, 53, 8, 14, 95, 9, 0);
  lintelStone(img, 1, 4, 60, 10, { plaque: false, joints: [18, 42] });
  capRow(img, 0, 1, 62, 3);
  // the fanlight: a dark pane 44 wide x 14 tall behind three iron bars
  rc(img, 9, 14, 44, 14, DP[1]); hl(img, 9, 14, 44, DP[0]); hl(img, 9, 15, 44, DP[0]); hl(img, 9, 27, 44, ST[1]);
  for (const x of [17, 26, 35, 44]) { vl(img, x, 14, 14, IR[3]); vl(img, x + 1, 14, 14, IR[5]); }
  hl(img, 9, 20, 44, IR[2]); hl(img, 9, 21, 44, IR[4]);
  // the transom stone over the door, with a lit right edge and a drip groove
  lm(img, 1, 28, 60, 8, { alt: false, b: 5, rim: true }); hl(img, 2, 33, 58, ST[2]); hl(img, 2, 34, 58, ST[1]); vl(img, 30, 29, 4, HL[3]);
  hl(img, 9, yo - 1, 44, ST[1]);
  rc(img, 1, 103, 8, 6, ST[3]); rc(img, 53, 103, 8, 6, ST[3]); hl(img, 1, 103, 8, ST[5]); hl(img, 53, 103, 8, ST[5]);
  stud(img, 55, 52); stud(img, 3, 70);
  return done(img); };

// ---------------------------------------------------------------- door_arch_head: a segmental arch, voussoirs round it, springing at 64 and crowning at 72
const doorArch = () => {
  const W = 62, H = 87, img = new Img(W, H), yc = H - 73, R = (22 * 22 + 8 * 8) / 16, cx = 31, cyc = yc + R;
  jambStack(img, 1, 8, yc + 8, 65, 11, 0); jambStack(img, 53, 8, yc + 8, 65, 13, 1);
  // the head: a rectangular dressed surround of small ashlar with the arch ring (voussoirs, 9 thick) cut into it
  const rad = (x, y) => Math.hypot(x + 0.5 - cx, y + 0.5 - cyc), ring = (x, y) => { const d = rad(x, y); return d >= R && d < R + 9 && y < yc + 9; };
  const ang = (x, y) => Math.atan2(x + 0.5 - cx, cyc - (y + 0.5)), k = (x, y) => Math.floor((ang(x, y) + 2) / 0.30);
  for (let y = 3; y < H; y++) for (let x = 1; x < 61; x++) {
    const d = rad(x, y);
    if (d < R) continue;                                                                           // the opening (cut)
    if (y > yc + 8 && (x < 9 || x > 52)) continue;                                                  // below the springing the jambs hold
    if (ring(x, y)) { const kk = k(x, y), key = Math.abs(ang(x, y)) < 0.15; let t = (kk % 2 ? 5 : 6);
      if (!ring(x, y - 1)) t += 1; if (k(x - 1, y) !== kk && ring(x - 1, y)) t = 2; if (d < R + 1.2) t -= 2; if (d > R + 7.8) t -= 1;
      img.px(x, y, key ? HL[Math.max(4, t)] : LT(false, t)); }
    else if (y < yc + 12) { // spandrel: small ashlar courses, a dull tone behind the bright ring
      const c = Math.floor((y - 3) / 8), jx = (x + (c % 2) * 7) % 14, top = (y - 3) % 8 === 0, left = jx === 0, bot = (y - 3) % 8 === 7, warm = hash(c, Math.floor((x + (c % 2) * 7) / 14), 3) > 0.7;
      img.px(x, y, LT(warm, bot || left ? 2 : top ? 5 : 4)); } }
  capRow(img, 0, 1, 62, 3);
  stud(img, 30, yc - 6); hl(img, 29, yc - 3, 4, ST[2]);
  rc(img, 1, H - 6, 8, 6, ST[3]); rc(img, 53, H - 6, 8, 6, ST[3]); hl(img, 1, H - 6, 8, ST[5]); hl(img, 53, H - 6, 8, ST[5]);
  return done(img); };

// ---------------------------------------------------------------- guild_double_frame: pilaster jambs 10 wide, a frieze with two brass plaques, dentils and a cornice. Cut 72 x 73 pre-outline
const guildDouble = () => {
  const W = 96, H = 92, img = new Img(W, H), yo = 19;
  for (const [x0, fl, sd, cx0] of [[2, 0, 3, 1], [84, 1, 5, 84]]) { jambStack(img, x0, 10, yo, 73, sd, fl);
    rc(img, cx0, yo, 11, 4, LT(true, 5)); hl(img, cx0, yo, 11, CL[5]); hl(img, cx0, yo + 3, 11, ST[1]);                                // the capital (projects outward only)
    rc(img, cx0, 85, 11, 7, ST[3]); hl(img, cx0, 85, 11, ST[5]); hl(img, cx0, 91, 11, ST[2]); }                                       // the base
  lm(img, 1, 4, 94, 15, { alt: false, b: 5, rim: true });
  hl(img, 1, 16, 94, ST[2]); hl(img, 1, 17, 94, ST[1]);
  for (let x = 3; x < 92; x += 5) { rc(img, x, 14, 3, 2, ST[3]); hl(img, x, 14, 3, ST[6]); }                                        // dentils
  for (const bx0 of [16, 64]) { rc(img, bx0, 6, 16, 6, BZ[3]); hl(img, bx0, 6, 16, BZ[5]); vl(img, bx0 + 15, 7, 5, BZ[4]); hl(img, bx0, 11, 16, BZ[1]); stud(img, bx0 + 1, 7); stud(img, bx0 + 13, 7); hl(img, bx0 + 5, 8, 6, BZ[1]); hl(img, bx0 + 4, 9, 8, BZ[2]); }
  rc(img, 37, 6, 22, 6, ST[4]); hl(img, 37, 6, 22, ST[6]); hl(img, 39, 8, 18, ST[2]); hl(img, 41, 10, 14, ST[2]); hl(img, 46, 9, 4, ST[1]);  // a cut frieze panel
  capRow(img, 0, 1, 96, 3);
  hl(img, 12, yo - 1, 72, ST[1]);
  return done(img); };

// ---------------------------------------------------------------- counting_frame_grille: an oak surround with brass studs, a brass-and-iron grille over the door
const countingFrame = () => {
  const W = 62, H = 108, img = new Img(W, H), yo = 35;
  oak(img, 1, 14, 8, 94, { vert: true, seed: 3, b: 3 }); oak(img, 53, 14, 8, 94, { vert: true, seed: 4, b: 3 });
  for (let y = 16; y < 106; y += 11) { stud(img, 3, y); stud(img, 55, y + 5); }
  oak(img, 1, 28, 60, 7, { vert: false, seed: 5, b: 3 }); hl(img, 9, 34, 44, WD[1]);
  oak(img, 1, 4, 60, 8, { vert: false, seed: 6, b: 4 }); hl(img, 1, 11, 60, WD[1]); hl(img, 0, 1, 62, WD[2]); hl(img, 0, 2, 62, WD[4]); hl(img, 0, 3, 62, WD[5]); hl(img, 1, 12, 60, WD[2]);
  // the name-plate on the head beam: brass, with a scale cut in it
  rc(img, 22, 5, 18, 5, BZ[3]); hl(img, 22, 5, 18, BZ[5]); vl(img, 39, 6, 4, BZ[4]); hl(img, 22, 9, 18, BZ[1]); hl(img, 28, 7, 6, BZ[1]); img.px(30, 6, BZ[1]); img.px(31, 6, BZ[1]);
  // the transom grille 44 x 16: fine iron bars 2 wide, 4 apart, two brass cross-rails, a dark counting-room behind
  rc(img, 9, 12, 44, 16, DP[1]); hl(img, 9, 12, 44, DP[0]); hl(img, 9, 13, 44, DP[0]);
  for (let x = 10; x < 52; x += 6) { vl(img, x, 12, 16, IR[3]); vl(img, x + 1, 12, 16, IR[5]); }
  for (const y of [16, 23]) { hl(img, 9, y, 44, BZ[3]); hl(img, 9, y + 1, 44, BZ[1]); hl(img, 9, y, 44, BZ[4]); }
  for (let x = 10; x < 52; x += 6) { img.px(x + 1, 16, BZ[6]); img.px(x + 1, 23, BZ[6]); }
  hl(img, 9, 27, 44, WD[1]);
  hl(img, 9, yo - 1, 44, WD[1]);
  rc(img, 1, 102, 8, 6, ST[3]); rc(img, 53, 102, 8, 6, ST[3]); hl(img, 1, 102, 8, ST[5]); hl(img, 53, 102, 8, ST[5]);
  return done(img); };

// ---------------------------------------------------------------- window_surround_barred: 26 x 34 opening after the outline; stone jambs, head and a projecting sill; three iron bars and a crossbar
const windowBarred = () => {
  const W = 46, H = 52, img = new Img(W, H);
  lm(img, 1, 1, 44, 10, { alt: false, b: 5, rim: true }); hl(img, 2, 9, 42, ST[2]); for (const x of [14, 30]) { vl(img, x, 2, 6, ST[1]); vl(img, x + 1, 2, 6, ST[6]); }
  jambStack(img, 3, 7, 11, 34, 5, 1); jambStack(img, 36, 7, 11, 34, 7, 0);
  // the glass, 26 x 34: dark, leaded in squares, a few paler panes
  rc(img, 10, 11, 26, 34, DP[1]); hl(img, 10, 11, 26, DP[0]); hl(img, 10, 12, 26, DP[0]);
  for (let y = 19; y < 44; y += 8) hl(img, 10, y, 26, DP[2]); for (let x = 18; x < 35; x += 8) vl(img, x, 13, 32, DP[2]);
  hl(img, 19, 14, 4, DP[3]); hl(img, 27, 30, 5, DP[3]); hl(img, 12, 36, 4, DP[3]);
  for (const x of [14, 21, 29]) { vl(img, x, 11, 34, IR[3]); vl(img, x + 1, 11, 34, IR[4]); vl(img, x + 2, 11, 34, IR[5]); }          // bars 3 wide, 4 to 5 clear between
  rc(img, 10, 26, 26, 2, IR[3]); hl(img, 10, 26, 26, IR[5]); for (const x of [14, 21, 29]) bolt(img, x + 1, 25);
  // the sill: a projecting stone, drip nose, shadow below
  lm(img, 1, 45, 44, 5, { alt: false, b: 5, rim: true }); hl(img, 2, 48, 42, ST[2]); hl(img, 3, 50, 40, ST[1]);
  return done(img); };

// ---------------------------------------------------------------- shutter_pair_barred: two plank leaves, hinge straps, a drop-bar in two brackets, a hasp and padlock
const shutterPair = () => {
  const W = 32, H = 42, img = new Img(W, H);
  for (let i = 0; i < 28; i++) { const slat = Math.floor(i / 7), r = i % 7, tone = 3 + (hash(slat, 4, 2) > 0.6 ? 1 : 0) - (hash(slat, 6, 3) > 0.7 ? 1 : 0);
    for (let j = 0; j < 38; j++) { let t = tone; if (r === 0) t = tone - 2; else if (r === 6) t = tone + 1; else if (hash(i, j >> 2, 3) > 0.84) t = tone - 1; if (j === 0) t = tone + 1; if (j === 37) t = tone - 2; img.px(2 + i, 2 + j, idx(WD, t)); } }
  vl(img, 15, 2, 38, WD[0]); vl(img, 16, 2, 38, WD[0]);                                              // the seam between the leaves
  for (const y of [6, 32]) { for (const [x0, dir] of [[2, 1], [29, -1]]) { const xs = dir > 0 ? x0 : x0 - 9; rc(img, xs, y, 10, 3, IR[3]); hl(img, xs, y, 10, IR[5]); hl(img, xs, y + 2, 10, IR[1]); bolt(img, dir > 0 ? xs + 7 : xs + 1, y); } }
  // the drop-bar: an iron bar over both leaves in two brackets
  rc(img, 3, 18, 26, 3, IR[3]); hl(img, 3, 18, 26, IR[5]); hl(img, 3, 20, 26, IR[1]);
  for (const x of [4, 24]) { rc(img, x, 16, 4, 7, IR[2]); hl(img, x, 16, 4, IR[4]); vl(img, x + 3, 17, 6, IR[4]); bolt(img, x + 1, 17); }
  // hasp across the seam and a padlock
  rc(img, 13, 24, 6, 5, IR[3]); hl(img, 13, 24, 6, IR[5]); padlock(img, 13, 26);
  rc(img, 13, 20, 6, 1, IR[2]);
  return done(img); };

// ---------------------------------------------------------------- awning_rail: an oak rail on iron straps, a rolled canvas heading lashed to it with rope
const awningRail = () => {
  const W = 80, H = 22, img = new Img(W, H);
  oak(img, 1, 3, 78, 6, { vert: false, seed: 8, b: 3 }); hl(img, 1, 3, 78, WD[5]);
  // the rolled heading: dull indigo cloth with undyed stripes every 6 px, 5 px thick, rope lashing
  for (let x = 2; x < 78; x++) { const s = Math.floor(x / 6) % 3 === 2; for (let y = 9; y < 14; y++) { const t = y === 9 ? 1 : y === 13 ? -1 : 0; img.px(x, y, s ? idx(WX, 0) : idx(SK, 4 + t)); } if (s) { img.px(x, 9, WX[1]); } }
  for (const x of [8, 27, 46, 65]) { vl(img, x, 9, 5, BZ[4]); vl(img, x + 1, 9, 5, BZ[2]); vl(img, x + 2, 9, 5, BZ[3]); }
  // iron straps clasping rail to wall, bolts, and the hanging rings the cloth's cords run through
  for (const x of [4, 39, 73]) { rc(img, x, 1, 3, 12, IR[3]); hl(img, x, 1, 3, IR[5]); vl(img, x + 2, 2, 11, IR[4]); vl(img, x, 2, 11, IR[1]); bolt(img, x, 3); }
  for (const x of [17, 31, 52, 62]) { hl(img, x, 15, 4, IR[4]); vl(img, x, 16, 3, IR[3]); vl(img, x + 3, 16, 3, IR[4]); hl(img, x, 19, 4, IR[1]); }
  hl(img, 1, 14, 78, WD[0]);
  return done(img); };

// ---------------------------------------------------------------- arcade_springer: a pier capital with the first voussoirs of two arches springing off it
const arcadeSpringer = () => {
  const W = 64, H = 50, img = new Img(W, H), cx = 32, yi = 29, R = 20, T = 8;
  // the pier-head masonry between the two arch feet (they meet over it), a shaft below, an abacus capital 24 wide
  lm(img, 28, yi - 13, 8, 13, { alt: false, b: 4 }); hl(img, 29, yi - 14, 6, ST[5]); vl(img, 28, yi - 13, 13, ST[1]);
  lm(img, 24, yi + 5, 16, 16, { alt: false, b: 4 }); vl(img, 24, yi + 5, 16, ST[1]); vl(img, 39, yi + 5, 16, ST[5]);
  lm(img, 20, yi, 24, 4, { alt: false, b: 5, rim: true }); hl(img, 20, yi + 3, 24, ST[2]);
  hl(img, 22, yi + 4, 20, ST[1]);
  for (let x = 25; x < 40; x += 4) hl(img, x, yi + 6, 2, ST[3]);                                         // a necking band and flutes
  // two arch rings: intrados radius 20 centred on the impost line, 8 thick, voussoirs every 12 degrees, cut off at 75 degrees
  for (const side of [-1, 1]) { const cc = cx + side * (12 + R);
    for (let y = 0; y < yi; y++) for (let x = 0; x < W; x++) { const dx = side * (cc - (x + 0.5)), dy = yi - (y + 0.5), d = Math.hypot(dx, dy), phi = Math.atan2(dy, dx);
      if (d < R || d >= R + T || phi < 0 || phi > 1.31) continue;
      const kk = Math.floor(phi / 0.21), alt = kk === 0; let t = kk % 2 ? 5 : 6;
      const dx2 = side * (cc - (x + 0.5 - side)), phi2 = Math.atan2(dy, dx2), kk2 = Math.floor(phi2 / 0.21);
      if (kk2 !== kk) t = 2; if (d < R + 1.2) t -= 2; if (d > R + T - 1.5) t -= 1; if (Math.hypot(side * (cc - (x + 0.5)), yi - (y - 0.5)) >= R + T) t += 1;
      img.px(x, y, LT(false, t)); } }
  return done(img); };

// ---------------------------------------------------------------- cornice_string: a string-course: cap, ogee, a row of dentils, a plain band; a brass pin at each end
const cornice = () => {
  const W = 72, H = 18, img = new Img(W, H);
  lm(img, 0, 0, 72, 4, { alt: false, b: 5, hi: 1, rim: true }); hl(img, 0, 3, 72, ST[2]);
  for (let x = 1; x < 71; x++) { img.px(x, 4, ST[6]); img.px(x, 5, ST[4]); img.px(x, 6, x % 6 < 3 ? ST[3] : ST[4]); }
  for (let x = 2; x < 70; x += 6) { rc(img, x, 7, 4, 4, LT(false, 4)); hl(img, x, 7, 4, LT(false, 5)); vl(img, x + 3, 8, 3, LT(false, 3)); vl(img, x - 1, 7, 4, ST[1]); }
  lm(img, 1, 11, 70, 6, { alt: false, b: 5 }); hl(img, 1, 11, 70, ST[2]); hl(img, 1, 16, 70, ST[1]);
  for (const x of [8, 62]) stud(img, x, 13); vl(img, 36, 12, 4, ST[1]); vl(img, 37, 12, 4, ST[6]);
  return done(img); };

// ---------------------------------------------------------------- stoop_step: two treads stepping up toward the jamb, worn dip, outside the jambs (14 deep, 8 high)
const stoop = () => {
  const W = 20, H = 10, img = new Img(W, H);
  lm(img, 1, 6, 8, 4, { alt: false, b: 5, rim: true }); hl(img, 1, 8, 8, ST[2]);
  lm(img, 7, 1, 12, 9, { alt: false, b: 5, rim: true }); hl(img, 8, 5, 10, ST[3]); hl(img, 9, 2, 6, ST[4]);
  vl(img, 7, 3, 7, ST[2]); hl(img, 8, 9, 11, ST[1]);
  return done(img); };

// ---------------------------------------------------------------- crowstep_coping: a stepped coping band (rise 8, tread 11), a coping slab on every tread, masonry beneath it
const crowstep = () => {
  const W = 68, H = 62, img = new Img(W, H), steps = 6, tr = 11, rise = 8, th = 13;
  for (let s = 0; s < steps; s++) { const x0 = 1 + s * tr, ytop = H - 1 - th - (s + 1) * rise + rise, yb = H - th - s * rise + 0;
    // a coping slab on the tread
    lm(img, x0 - (s ? 0 : 0), ytop, tr + 1, 4, { alt: false, b: 5, hi: 1, rim: true }); hl(img, x0, ytop + 3, tr + 1, ST[2]);
    // masonry below the slab: the band's body, running down to the next tread's level
    const bodyH = th - 4 + (s ? rise : 0); for (let c = 0; c * 7 < bodyH; c++) lm(img, x0, ytop + 4 + c * 7, tr + 1, Math.min(7, bodyH - c * 7), { alt: hash(c, s, 4) > 0.8, b: 5 });
    if (s) { vl(img, x0, ytop, 4, ST[1]); }
    if (s % 2 === 1) stud(img, x0 + 4, ytop + 8); }
  return done(img); };

export const ITEMS_C = [
  D('door_frame_shop', 'Shop door frame: stone jambs, brass-pinned lintel; opening 42 x 72', 'wall', 62, 89, doorShop),
  D('door_frame_transom', 'Door frame with a barred fanlight over a transom stone; opening 42 x 72', 'wall', 62, 109, doorTransom),
  D('door_arch_head', 'Segmental arched door head springing at 64, crown 72; opening 42 wide', 'wall', 62, 87, doorArch),
  D('guild_double_frame', 'Guildhall double-door pilaster frame, dentil cornice, brass plaques; opening 72 x 72', 'wall', 96, 92, guildDouble),
  D('counting_frame_grille', 'Counting-house oak surround with a brass-and-iron grille transom; opening 42 x 72', 'wall', 62, 108, countingFrame),
  D('window_surround_barred', 'Barred window surround: opening 26 x 34, three iron bars, stone sill', 'wall', 46, 52, windowBarred),
  D('shutter_pair_barred', 'Pair of plank shutters shut, hinge straps, drop-bar, hasp and padlock', 'wall', 32, 42, shutterPair),
  D('awning_rail', 'Oak awning rail on iron straps with a lashed canvas heading and cord rings', 'wall', 80, 22, awningRail),
  D('arcade_springer', 'Arcade pier capital with the first voussoirs of two arches', 'wall', 64, 50, arcadeSpringer),
  D('cornice_string', 'String-course cornice with dentils and brass pins', 'wall', 72, 18, cornice),
  D('stoop_step', 'Two-tread stoop step, set outside the jamb (14 deep, 8 high)', 'floor', 20, 10, stoop),
  D('crowstep_coping', 'Crow-step coping band: slab on every tread, masonry beneath', 'wall', 68, 62, crowstep),
];
