// Armoury extras, trims (roster in _extras_a.mjs): a riveted iron door frame, an oak lintel, an iron-shod skirting, a ledge end cap, an oak
// corbel and a shield-boss newel. Built the way the garrison's carpenters and smiths build: oak with its grain along its length, plates
// riveted where they meet, straps bolted through. Selective stone-black outline; light from the upper right.
import { D, Img, Shape, render, ST, IR, WD, SL, RU, DP, BK, LS, E, idx, hash, hl, vl, rc, rivet, stud, plate, oakH, oakV, done, bx, cy, cH, ba } from './_extras_kit.mjs';

// ---------------------------------------------------------------- iron door frame: two jambs and a lintel of riveted plate round a 42 x 72
// opening (measured inside the outline). Each jamb: a face plate with a rivet row every course (8 px), a raised angle-iron bead on its outer
// edge, butt-straps where its plates meet, a drop-bar keeper at belt height, a heavier kick shoe at the foot. No leaf: the door is the game's.
const doorFrame = () => {
  const W = 64, H = 85, img = new Img(W, H), L0 = 1, JW = 9, R0 = 54, top = 1, LH = 11, foot = H - 1;
  const jamb = (x0, inner) => {                                                                                  // inner: the side facing the opening
    for (let y = top + LH; y <= foot; y++) for (let i = 0; i < JW; i++) { const x = x0 + i, bead = inner === 'r' ? i < 2 : i >= JW - 2; let t = 2;
      if (bead) t = (inner === 'r' ? i === 1 : i === JW - 1) ? 4 : 3; else if (inner === 'r' ? i === JW - 1 : i === 0) t = inner === 'r' ? 3 : 1; else if (inner === 'r' ? i === 2 : i === JW - 3) t = 1;
      img.px(x, y, IR[t]); }
    const rx = inner === 'r' ? x0 + 5 : x0 + 3;
    for (let y = top + LH + 4; y < foot - 8; y += 8) stud(img, rx + 1, y);
    for (const sy of [top + LH + 24, top + LH + 48]) { hl(img, x0 + (inner === 'r' ? 2 : 0), sy, JW - 2, IR[0]); hl(img, x0 + (inner === 'r' ? 2 : 0), sy + 1, JW - 2, IR[3]);   // a plate joint,
      for (let y = sy - 3; y <= sy + 4; y++) for (let i = 0; i < JW - 3; i++) img.px(x0 + (inner === 'r' ? 3 : 0) + i, y, IR[y === sy - 3 ? 4 : y === sy + 4 ? 1 : i === JW - 4 ? 3 : 2]);      // and the butt-strap over it
      stud(img, rx + 1, sy - 2); stud(img, rx + 1, sy + 2); }
    // the kick shoe: a heavier plate a pixel proud of the jamb, its top edge scuffed bright
    for (let y = foot - 6; y <= foot; y++) for (let i = -1; i <= JW; i++) img.px(x0 + i, y, IR[y === foot - 6 ? 4 : y === foot ? 1 : i === JW ? 3 : i === -1 ? 1 : 2]);
    hl(img, x0 + 1, foot - 6, 4, SL[2]); stud(img, x0 + 2, foot - 4); stud(img, x0 + JW - 2, foot - 4);
    for (const [dx, len] of [[inner === 'r' ? 6 : 4, 4]]) for (let j = 0; j < len; j++) img.px(x0 + dx, foot - 7 - len + j, j === len - 1 ? RU[0] : RU[1]);   // rust weeping from the last rivet down to the shoe
  };
  jamb(L0, 'r'); jamb(R0, 'l');
  // drop-bar keepers: an iron stirrup on each jamb's face at belt height (36 over the floor)
  for (const x0 of [L0 + 2, R0 + 2]) { const y = foot - 38; rc(img, x0, y, 5, 2, IR[4]); hl(img, x0, y, 5, IR[5]); vl(img, x0, y + 2, 4, IR[3]); vl(img, x0 + 4, y + 2, 4, IR[4]); hl(img, x0, y + 6, 5, IR[3]); hl(img, x0 + 1, y + 2, 3, DP[0]); hl(img, x0 + 1, y + 5, 3, DP[1]); vl(img, x0 + 1, y + 3, 2, DP[0]); vl(img, x0 + 3, y + 3, 2, DP[1]); }
  // the lintel: two plates butted at the middle under a riveted strap, a raised bottom flange, two rows of rivets on the course pitch
  plate(img, 0, top, W - 1, LH, IR, 2, { hi: 2, lo: 1 }); hl(img, 0, top + LH - 2, W - 1, IR[1]); hl(img, 1, top + LH - 3, W - 3, IR[3]);
  for (let x = 4; x < W - 4; x += 8) { if (Math.abs(x - 31) < 5) continue; stud(img, x + 1, top + 3); stud(img, x + 1, top + 6); }
  for (let y = top; y < top + LH - 2; y++) for (let x = 27; x < 36; x++) img.px(x, y, IR[y === top ? 5 : x === 35 ? 4 : x === 27 ? 2 : 3]);
  rivet(img, 28, top + 2); rivet(img, 33, top + 2); rivet(img, 28, top + 5); rivet(img, 33, top + 5);
  for (const x of [22, 46]) { img.px(x, top + 8, RU[1]); img.px(x, top + 9, RU[0]); }                                       // rust run from a lintel rivet down its face
  for (let y = top + LH + 1; y < top + LH + 9; y++) { img.px(L0 + JW, y, IR[1]); img.px(R0 - 1, y, IR[1]); }                     // the shadow under the lintel on the jamb tops
  return done(img); };

// ---------------------------------------------------------------- oak lintel: a beam with its grain along it, chamfered arrises, two iron
// band-straps that wrap it (seen proud at the top and the foot) with a bolt through each, iron wall dogs at the ends, an assembly mark
const oakLintel = () => {
  const W = 72, H = 16, img = new Img(W, H), y0 = 2, bh = 12;
  oakH(img, 3, y0, W - 6, bh, { b: 3, seed: 6, checks: 3 });
  hl(img, 3, y0 + bh - 2, W - 6, WD[2]); hl(img, 3, y0 + bh - 1, W - 6, WD[1]); hl(img, 4, y0 + 1, W - 8, WD[4]);        // the chamfers: lit above, shaded below
  for (const sx of [16, 51]) { for (let y = y0 - 1; y <= y0 + bh; y++) for (let i = 0; i < 4; i++) img.px(sx + i, y, IR[y === y0 - 1 ? 4 : y === y0 + bh ? 1 : i === 3 ? 4 : i === 0 ? 2 : 3]);
    rc(img, sx, y0 + 4, 4, 4, IR[2]); hl(img, sx, y0 + 4, 4, IR[4]); vl(img, sx + 3, y0 + 4, 4, IR[4]); img.px(sx + 2, y0 + 5, IR[5]); hl(img, sx, y0 + 7, 4, IR[1]);   // bolt head on a square washer
    stud(img, sx + 2, y0 + 1); stud(img, sx + 2, y0 + bh - 3); }
  for (const dx of [0, W - 3]) { for (let y = 0; y < H; y++) for (let i = 0; i < 3; i++) img.px(dx + i, y, IR[y === 0 ? 4 : y === H - 1 ? 1 : i === 2 ? 3 : i === 0 ? 1 : 2]); stud(img, dx + 2, 1); stud(img, dx + 2, H - 4); }   // wall dogs
  for (const [x, y] of [[33, 7], [35, 9], [37, 7], [33, 9], [37, 9], [35, 8]]) img.px(x, y, WD[1]);   // the carpenter's chiselled assembly mark
  return done(img); };

// ---------------------------------------------------------------- iron-shod skirting: an oak skirting with a beaded top over a riveted iron kick
// plate (the gear dragged along the wall dents it and scrapes it bright), a scarf joint in the oak, a cover strap over the plate's butt joint
const skirting = () => {
  const W = 72, H = 14, img = new Img(W, H);
  oakH(img, 0, 2, W, 7, { b: 3, seed: 11 }); hl(img, 0, 0, W, WD[5]); hl(img, 0, 1, W, WD[4]); hl(img, 0, 2, W, WD[1]);   // the bead, its quirk below it
  for (let k = 0; k < 6; k++) img.px(43 + Math.round(k * 0.8), 3 + k, WD[0]); for (let k = 1; k < 5; k++) img.px(44 + Math.round(k * 0.8), 3 + k, WD[4]);   // a scarf joint
  plate(img, 0, 9, W, 5, IR, 2, { hi: 2, lo: 1 }); for (let x = 5; x < W - 2; x += 12) { if (Math.abs(x - 35) < 4) continue; stud(img, x + 1, 10); }
  for (let y = 9; y < 14; y++) for (let x = 33; x < 38; x++) img.px(x, y, IR[y === 9 ? 5 : y === 13 ? 1 : x === 37 ? 4 : 3]); stud(img, 35, 10);
  for (const [x, w] of [[12, 5], [24, 3], [50, 6], [61, 3]]) hl(img, x, 11, w, SL[1]); hl(img, 52, 12, 3, SL[2]);           // scrapes, bright
  for (const x of [20, 58]) { hl(img, x, 10, 2, IR[0]); hl(img, x, 11, 2, IR[4]); }                                       // dents
  for (const [x, w] of [[3, 3], [27, 4], [44, 2], [66, 3]]) hl(img, x, 13, w, RU[0]);                                     // rust where the floor-wash stands
  return done(img); };

// ---------------------------------------------------------------- plate end cap: the riveted iron shoe on the end of an oak ledge beam: a
// side plate with a rounded nose wrapping the end, a strap edge, four rivets, a bolt through the nose
const endCap = () => {
  const W = 22, H = 20, img = new Img(W, H), sh = new Shape(W, H);
  sh.poly([[8, 3], [17, 3], [19, 4], [20, 6], [20, 13], [19, 15], [17, 16], [8, 16]], 2);
  oakH(img, 1, 4, 9, 12, { b: 3, seed: 8, lit: false }); render(img, sh, { 2: bx(IR, 2, { hi: 2 }) });
  for (let y = 4; y < 16; y++) { img.px(8, y, IR[1]); img.px(9, y, IR[4]); }                                               // the strap edge, folded back
  for (const [x, y] of [[11, 6], [16, 6], [11, 12], [16, 12]]) rivet(img, x, y);
  rc(img, 18, 8, 2, 3, IR[4]); img.px(19, 8, IR[5]); img.px(18, 10, IR[1]);                                                  // the bolt end through the nose
  img.px(11, 9, RU[1]); img.px(11, 10, RU[0]); img.px(16, 15, RU[1]);
  return done(img); };

// ---------------------------------------------------------------- oak corbel, seen face-on as it stands out of the wall: three oak blocks
// stepped out one over the other (each a course tall), the soffit of each overhang in shadow, ogee-cut ends, an iron strap down the
// middle with a forelock bolt, a turned oak boss at the foot, an iron bearing plate on top for the beam it carries
const corbel = () => {
  const W = 28, H = 32, img = new Img(W, H), blocks = [[1, 3, 26], [5, 11, 18], [9, 19, 10]];
  hl(img, 0, 1, W - 1, IR[4]); hl(img, 0, 2, W - 1, IR[2]); stud(img, 3, 1); stud(img, 24, 1);
  for (const [x0, y0, w] of blocks) { for (let j = 0; j < 8; j++) { const cut = j >= 5 ? [0, 1, 2][j - 5] : 0, cut2 = j >= 6 ? j - 4 : 0;
      for (let i = cut + cut2; i < w - cut - cut2; i++) { let t = 3; if (j === 0) t = 5; else if (j === 7) t = 1; else if (i === w - 1 - cut - cut2) t = 4; else if (i === cut + cut2) t = 2; else if (hash(Math.floor((i + y0) / 5), j, 3) < 0.2) t = 2;
        img.px(x0 + i, y0 + j, idx(WD, t)); } } }
  for (const [x0, y0, w] of blocks.slice(0, 2)) { const nx = blocks[blocks.findIndex((b) => b[1] === y0) + 1]; for (let x = x0 + 2; x < x0 + w - 2; x++) if (x < nx[0] || x >= nx[0] + nx[2]) img.px(x, y0 + 7, WD[0]); }   // soffits
  for (let y = 3; y < 27; y++) { img.px(13, y, IR[3]); img.px(14, y, IR[4]); }
  for (const y of [5, 21]) stud(img, 14, y);
  rc(img, 12, 13, 4, 4, IR[3]); hl(img, 12, 13, 4, IR[5]); vl(img, 15, 14, 3, IR[4]); hl(img, 12, 16, 4, IR[1]); vl(img, 16, 14, 2, IR[2]); img.px(17, 15, IR[3]);   // the forelock bolt and its wedge
  const sh = new Shape(W, H); sh.turn(14, [[27, 3], [28, 4], [29, 4], [30, 3], [31, 1.5]], 1); render(img, sh, { 1: cy(WD, 3) });
  return done(img); };

// ---------------------------------------------------------------- shield-boss newel: an oak newel post, chamfered with stops, pegged where the
// handrail's tenon goes in, a moulded collar, an iron cap plate with a ring of rivets, and a domed steel shield boss on top; on an oak plinth
const newel = () => {
  const W = 22, H = 47, img = new Img(W, H), sh = new Shape(W, H);
  sh.rect(2, 40, 18, 7, 1); sh.rect(5, 13, 12, 27, 2); sh.rect(4, 10, 14, 3, 3); sh.rect(3, 8, 16, 2, 4); sh.ell(11, 7.5, 7, 6.5, 5); sh.rect(3, 8, 16, 2, 4);
  render(img, sh, { 1: bx(WD, 3, { hi: 2 }), 2: bx(WD, 3, { hi: 0 }), 3: cH(WD, 3), 4: bx(IR, 3, { hi: 2 }), 5: ba(SL, 1) });
  oakV(img, 5, 13, 12, 27, { b: 3, seed: 4, cham: 2 });
  for (const [y, d] of [[15, 1], [37, -1]]) { img.px(6, y, WD[3]); img.px(15, y, WD[3]); img.px(6, y + d, WD[3]); img.px(15, y + d, WD[3]); }   // chamfer stops
  hl(img, 5, 13, 12, WD[1]); hl(img, 4, 12, 14, WD[1]); hl(img, 4, 10, 14, WD[5]);                                           // the collar: fillet, roll and its shadow
  for (const [x, y] of [[13, 21], [13, 25]]) { img.px(x, y, WD[0]); img.px(x + 1, y, WD[1]); }                                  // the rail's pegs
  for (const x of [4, 8, 13, 17]) stud(img, x + 1, 8);
  for (let y = 2; y < 6; y++) img.px(14, y, SL[3]); img.px(13, 2, SL[3]); hl(img, 5, 7, 12, SL[1]);                                 // the light on the boss
  hl(img, 2, 40, 18, WD[5]); hl(img, 3, 41, 16, WD[4]);
  return done(img); };

export const ITEMS = [
  D('ex_iron_door_frame', 'Riveted iron door frame: plate jambs with angle beads, butt-straps, bar keepers and kick shoes, a riveted lintel; opening 42 x 72, no leaf', 'floor', 64, 85, doorFrame),
  D('ex_oak_lintel', 'Oak lintel with its grain along it, chamfered, two iron band-straps bolted through, wall dogs at the ends', 'wall', 72, 16, oakLintel),
  D('ex_iron_skirting', 'Oak skirting with a beaded top shod with a riveted iron kick plate, dented and scraped bright, rust at the foot', 'floor', 72, 14, skirting),
  D('ex_plate_end_cap', 'Riveted iron shoe capping the end of an oak ledge beam: a rounded nose, a folded strap edge, a bolt through', 'wall', 22, 20, endCap),
  D('ex_oak_corbel', 'Three-stepped oak corbel with ogee-cut ends and shadowed soffits, an iron strap and forelock bolt, a bearing plate on top', 'wall', 28, 32, corbel),
  D('ex_boss_newel', 'Oak newel post, chamfered with stops and pegged for the rail, capped with a riveted plate and a domed steel shield boss', 'floor', 22, 47, newel),
];
