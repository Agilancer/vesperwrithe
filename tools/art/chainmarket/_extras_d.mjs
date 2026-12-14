// columns and posts, at floor, 100..130 tall (roster in _extras_a.mjs). Pier, chain post, signpost, lamp post, hitching post, stall pole.
import { D, Img, Shape, render, ST, HL, DP, IR, WD, BK, EA, GR, BZ, WX, SK, FL, GD, hash, idx, hl, vl, rc, over, lineC, lm, LT, stud, bolt, oak, peg, done, CL, bx, cy, ba, linkChain, ring, rustRun, dampFoot } from './_extras_kit.mjs';

// ---------------------------------------------------------------- arcade_pier: a limestone pier 16 wide in dressed drums, a moulded base, an abacus capital, a chain-staple and a brass-pinned plate
const pier = (img) => {
  // base: a moulded plinth 24 wide
  lm(img, 2, 98, 24, 8, { alt: false, b: 4, rim: true }); hl(img, 3, 101, 22, ST[6]); hl(img, 3, 102, 22, ST[2]); lm(img, 4, 94, 20, 4, { alt: false, b: 5, rim: true });
  // shaft 16 wide x 80: drums 11 tall, alternating stone, joints dark under each
  for (let c = 0, y = 14; y < 94; c++) { const hh = Math.min(11, 94 - y), warm = hash(c, 6, 4) > 0.86; lm(img, 6, y, 16, hh, { alt: warm, b: 5 }); y += hh; }
  vl(img, 6, 14, 80, ST[2]); vl(img, 21, 14, 80, CL[3]);
  // capital: neck, echinus, abacus 24 wide
  lm(img, 5, 10, 18, 4, { alt: false, b: 4 }); lm(img, 3, 6, 22, 4, { alt: false, b: 5, rim: true }); lm(img, 2, 2, 24, 4, { alt: false, b: 5, rim: true }); hl(img, 3, 5, 22, ST[2]);
  for (let x = 7; x < 22; x += 4) hl(img, x, 12, 2, ST[2]);
  // a chain-staple at 62 over the floor and the rust under it
  rc(img, 12, 48, 5, 2, IR[3]); hl(img, 12, 48, 5, IR[5]); vl(img, 12, 49, 5, IR[2]); vl(img, 16, 49, 5, IR[4]); hl(img, 12, 54, 5, IR[1]); rc(img, 13, 51, 3, 2, ST[0]);
  rustRun(img, 13, 55, 14, 2, 4); rustRun(img, 10, 55, 8, 1, 7);
  // a brass-pinned plate (a price table) at eye height
  rc(img, 9, 68, 10, 12, BZ[2]); hl(img, 9, 68, 10, BZ[5]); vl(img, 18, 69, 11, BZ[4]); hl(img, 9, 79, 10, BZ[1]); stud(img, 10, 69); stud(img, 16, 69); stud(img, 10, 77); stud(img, 16, 77);
  for (const y of [72, 74, 76]) hl(img, 11, y, 6, BZ[1]);
  // damp and moss at the plinth
  dampFoot(img, 2, 25, 2, 3); for (const x of [4, 12, 20]) { hl(img, x, 96, 3, GR[3]); }
  rustRun(img, 14, 20, 6, 2, 2);
  return done(img); };

// ---------------------------------------------------------------- chain_post: a stout iron-banded oak post, a stone foot, an iron cap; two heavy chains leave it link by link
const chainPost = (img) => {
  oak(img, 25, 10, 14, 90, { vert: true, seed: 5, b: 3 });
  for (const y of [12, 40, 70, 92]) { rc(img, 24, y, 16, 4, IR[3]); hl(img, 24, y, 16, IR[5]); vl(img, 39, y + 1, 3, IR[4]); hl(img, 24, y + 3, 16, IR[1]); bolt(img, 26, y + 1); bolt(img, 36, y + 1); }
  // the cap: a turned iron cup and a ball
  rc(img, 22, 4, 20, 6, IR[3]); hl(img, 22, 4, 20, IR[5]); vl(img, 41, 5, 5, IR[4]); hl(img, 22, 9, 20, IR[1]); rc(img, 28, 1, 8, 3, IR[3]); hl(img, 28, 1, 8, IR[5]);
  // the foot: a limestone block 28 wide
  lm(img, 18, 100, 28, 12, { alt: false, b: 4, rim: true }); hl(img, 19, 104, 26, ST[2]); vl(img, 32, 105, 6, ST[1]);
  // two eye-bolts and the chains leaving left and right, sagging a little, lowest end at 94 over the floor
  for (const [ex, dir] of [[23, -1], [41, 1]]) { ring(img, ex + dir * 0, 21, 3); }
  linkChain(img, [[20, 21], [12, 22], [6, 24], [0, 27]], IR); linkChain(img, [[44, 21], [52, 22], [58, 24], [63, 27]], IR);
  // wear: rope-polished rub on the post at the chain and soot-free damp at the foot
  hl(img, 26, 62, 3, WD[5]); hl(img, 31, 66, 4, WD[5]); dampFoot(img, 18, 45, 2, 5);
  return done(img); };

// ---------------------------------------------------------------- signpost: a pale-oak post on a stone foot, an arrow board (bell glyph) and a hung guild board (scales glyph), lowest edges at 94 and 90
const signpost = (img) => {
  oak(img, 26, 6, 8, 98, { vert: true, seed: 3, b: 3 });
  lm(img, 21, 104, 18, 14, { alt: false, b: 4, rim: true }); hl(img, 22, 108, 16, ST[2]);
  rc(img, 25, 2, 10, 4, IR[3]); hl(img, 25, 2, 10, IR[5]); vl(img, 34, 3, 3, IR[4]); rc(img, 28, 0, 4, 2, IR[3]);
  // the right board: an arrow of plank, indigo painted with an undyed border and a bell glyph; lowest edge at height 98
  for (let y = 10; y < 24; y++) { const tip = y < 13 ? 0 : y > 20 ? 0 : 0; for (let x = 34; x < 55; x++) { const edgeX = x > 49 ? (Math.abs(y - 16.5) > 6 - (x - 49) * 1.2 ? 1 : 0) : 0; if (edgeX) continue;
      const border = y === 10 || y === 23 || x === 34; img.px(x, y, border ? WX[0] : (y === 11 || y === 22 ? SK[3] : SK[4])); } }
  for (let y = 12; y < 22; y++) img.px(34, y, WD[3]);
  // bell glyph in undyed paint: a dome, a flare, a clapper
  rc(img, 40, 13, 6, 3, WX[1]); rc(img, 39, 16, 8, 2, WX[1]); hl(img, 38, 18, 10, WX[1]); img.px(42, 19, WX[0]); img.px(43, 19, WX[0]); hl(img, 41, 12, 4, WX[0]);
  rc(img, 34, 15, 2, 3, IR[3]); bolt(img, 35, 11); bolt(img, 35, 20);
  // the left board hangs from an arm on two chain-eyes: 22 wide, lowest edge at height 90
  rc(img, 10, 12, 16, 3, WD[3]); hl(img, 10, 12, 16, WD[5]); hl(img, 10, 14, 16, WD[1]); rc(img, 22, 14, 4, 7, IR[2]); rc(img, 10, 15, 2, 3, IR[3]);
  for (const x of [13, 21]) { vl(img, x, 15, 3, IR[4]); vl(img, x + 1, 15, 3, IR[2]); }
  for (let y = 18; y < 32; y++) for (let x = 4; x < 26; x++) { const border = y === 18 || y === 31 || x === 4 || x === 25; img.px(x, y, border ? BZ[2] : (y === 19 || y === 30 || x === 5 || x === 24) ? GR[2] : GR[3]); }
  vl(img, 25, 19, 12, BZ[4]); hl(img, 5, 18, 20, BZ[4]);
  // scales glyph in brass: a post, a beam, two pans
  rc(img, 14, 21, 2, 8, BZ[4]); hl(img, 7, 22, 16, BZ[5]); hl(img, 6, 26, 6, BZ[4]); hl(img, 18, 26, 6, BZ[4]); vl(img, 7, 23, 3, BZ[3]); vl(img, 22, 23, 3, BZ[3]); hl(img, 12, 29, 6, BZ[3]);
  dampFoot(img, 21, 38, 2, 4);
  return done(img); };

// ---------------------------------------------------------------- lamp_post (flames): a slim iron standard, a lamplighter's rung, a scroll arm and a hooded lantern; flame at 100 over the floor
const lampPost = (img) => {
  const sh = new Shape(34, 124);
  sh.rect(14, 38, 5, 74, 1); sh.rect(11, 112, 11, 4, 2); sh.rect(8, 116, 17, 8, 3);                                          // shaft, collar, plinth
  sh.rect(9, 51, 15, 2, 1);                                                                                                   // the lamplighter's rung
  sh.curve([[17, 40], [17, 31], [24, 29]], 4, 2);                                                                             // scroll arm
  render(img, sh, { 1: cy(IR, 3), 2: bx(IR, 3, { hi: 2 }), 3: bx(ST, 4, { hi: 2 }), 4: bx(IR, 3, { hi: 1 }) });
  for (const y of [60, 90]) { rc(img, 13, y, 7, 3, IR[3]); hl(img, 13, y, 7, IR[5]); hl(img, 13, y + 2, 7, IR[1]); }
  hl(img, 8, 116, 17, CL[4]); hl(img, 8, 123, 17, ST[1]); vl(img, 16, 117, 6, ST[1]); rc(img, 17, 53, 3, 2, IR[2]);
  // the lantern: a tin hood, four lit panes in an iron frame, a base cup; body 12 wide 16 tall; the flame sits mid-pane
  rc(img, 22, 20, 3, 4, IR[3]);
  for (let j = 0; j < 7; j++) { const w = 2 + j * 1.4; for (let x = Math.round(23 - w); x < Math.round(23 + w); x++) img.px(x, 14 + j, x >= 23 ? (j > 4 ? IR[4] : IR[5]) : IR[3]); }
  hl(img, 14, 21, 18, IR[5]); hl(img, 14, 22, 18, IR[1]);
  for (let y = 23; y < 35; y++) for (let x = 17; x < 30; x++) { const b = x === 17 || x === 23 || x === 29; img.px(x, y, b ? IR[3] : x > 23 ? GD[3] : GD[2]); }
  for (let y = 23; y < 26; y++) for (let x = 24; x < 29; x++) img.px(x, y, GD[4]);
  hl(img, 16, 35, 15, IR[4]); rc(img, 17, 36, 13, 2, IR[2]); rc(img, 21, 38, 4, 2, IR[3]); hl(img, 21, 40, 4, IR[1]); hl(img, 17, 36, 13, IR[3]);
  return { img: done(img), flames: [[23, 29]] }; };

// ---------------------------------------------------------------- hitching_post: a tall turned oak tether post, two iron rings on staples, a rope's tail, a stone collar worn by rope
const hitching = (img) => {
  // knob head and neck
  for (let y = 0; y < 13; y++) { const w = y < 2 ? 3 : y < 9 ? 6 : y < 11 ? 4 : 5; for (let i = -w; i < w; i++) { const t = i > 2 ? 5 : i > -2 ? 4 : i > -5 ? 3 : 2; img.px(15 + i, y, idx(WD, y < 2 ? t - 1 : t)); } }
  hl(img, 11, 3, 3, WD[5]); hl(img, 12, 11, 7, WD[1]);
  oak(img, 9, 13, 12, 75, { vert: true, seed: 8, b: 3 });
  // the rope-polished bands where tethers rub: pale, and the two staples with rings
  for (const [y, dy] of [[30, 0], [54, 0]]) { rc(img, 9, y + 6, 12, 5, WD[5]); hl(img, 9, y + 6, 12, WD[4]); hl(img, 9, y + 10, 12, WD[2]);
    rc(img, 14, y, 3, 3, IR[3]); hl(img, 14, y, 3, IR[5]); ring(img, 15, y + 7, 4); }
  // the tail of a rope knotted to the lower ring and a cleat
  rc(img, 14, 62, 3, 16, BZ[2]); vl(img, 15, 62, 16, BZ[3]); vl(img, 16, 63, 14, BZ[4]); hl(img, 13, 77, 5, BZ[2]); hl(img, 14, 78, 3, BZ[1]);
  rc(img, 21, 36, 4, 2, WD[3]); hl(img, 21, 36, 4, WD[5]); rc(img, 23, 34, 2, 2, WD[3]);
  // the collar block: limestone 24 wide
  lm(img, 3, 88, 24, 12, { alt: false, b: 4, rim: true }); hl(img, 4, 92, 22, ST[2]); rc(img, 8, 90, 14, 2, ST[3]); hl(img, 9, 90, 12, ST[5]); vl(img, 14, 94, 5, ST[1]);
  dampFoot(img, 3, 26, 2, 6);
  return done(img); };

// ---------------------------------------------------------------- stall_pole: an oak pole 9 wide in a stone socket, an iron cap and ring, a half-lap for the stall's top rail, a cleat at 90, tally nicks
const stallPole = (img) => {
  oak(img, 9, 8, 9, 90, { vert: true, seed: 9, b: 3 });
  rc(img, 8, 2, 11, 6, IR[3]); hl(img, 8, 2, 11, IR[5]); vl(img, 18, 3, 5, IR[4]); hl(img, 8, 7, 11, IR[1]); rc(img, 11, 0, 5, 2, IR[3]); ring(img, 13, 12, 3);
  // half-lap tenon of the top rail, pegged
  rc(img, 0, 16, 9, 5, WD[3]); hl(img, 0, 16, 9, WD[5]); hl(img, 0, 20, 9, WD[1]); peg(img, 11, 17, 2); peg(img, 3, 17, 2);
  // the cleat for the awning cord at height 90, wrapped cord tail
  rc(img, 18, 17, 6, 2, WD[4]); hl(img, 18, 17, 6, WD[5]); rc(img, 18, 19, 3, 2, WD[2]); vl(img, 22, 20, 4, BZ[3]); vl(img, 23, 20, 3, BZ[2]);
  // a guild band in dull ochre paint, tally nicks cut in the lower pole
  rc(img, 9, 52, 9, 6, BZ[2]); hl(img, 9, 52, 9, BZ[4]); hl(img, 9, 57, 9, BZ[1]); hl(img, 10, 54, 7, BZ[1]);
  for (const y of [66, 70, 74, 78]) { hl(img, 10, y, 4, WD[0]); img.px(14, y, WD[5]); }
  // the stone socket and an iron-strapped wedge
  lm(img, 4, 98, 19, 10, { alt: false, b: 4, rim: true }); hl(img, 5, 102, 17, ST[2]); rc(img, 18, 94, 4, 4, WD[2]); hl(img, 18, 94, 4, WD[4]); peg(img, 19, 95, 2);
  dampFoot(img, 4, 22, 2, 9);
  return done(img); };

export const ITEMS_D = [
  D('arcade_pier', 'Limestone arcade pier: drums, moulded base, abacus capital, chain-staple and a brass-pinned price plate', 'floor', 28, 108, pier),
  D('chain_post', 'Iron-banded oak chain post on a stone foot, two heavy chains leaving link by link', 'floor', 64, 112, chainPost),
  D('signpost', 'Fingerpost: an arrow board with a bell glyph and a hung guild board with scales', 'floor', 56, 118, signpost),
  D('lamp_post', 'Slim iron lamp standard with a lamplighter rung and a hooded lantern (flame at 100)', 'floor', 34, 124, lampPost),
  D('hitching_post', 'Tall turned oak tether post with two iron rings, a rope tail and a stone collar', 'floor', 30, 100, hitching),
  D('stall_pole', 'Oak stall pole in a stone socket: iron cap and ring, half-lap for the top rail, awning cleat, tally nicks', 'floor', 26, 108, stallPole),
];
