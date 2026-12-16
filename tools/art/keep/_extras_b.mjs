// The Keep's trims: a carved door frame, a dado end, a cornice, a picture rail, a corbel and a newel. Roster in _extras_a.mjs.
// A doorway's opening is 42 wide x 72 tall INSIDE the jambs AFTER the outline (cut 44 x 73 before it), and the cut runs to the foot of the picture.
import { X, Img, idx, hash, Wd, HL, G, GD, CP, DP, BR, I, E, rc, hl, vl, gridHit, relief, sunk, linenfold, houndHead, heater, bellS, bellG, tassel, seg } from './_extras_kit.mjs';

// a vertical moulding run in oak across a jamb: o lists the tones from west to east (as steps of the wood ramp); grain broken in clusters
const run = (img, x, y, h, o, seed) => { for (let j = 0; j < h; j++) o.forEach((t, i) => { let tt = t; if (t >= 3 && hash(x + i, (y + j) >> 2, seed) > 0.86) tt -= 1; img.px(x + i, y + j, idx(Wd, tt)); }); };

// ---------------------------------------------------------------- ex_door_frame_oak: moulded jambs on plinth blocks, scrolled consoles, a frieze of hounds coursing to the bell boss, a cornice
const HOUNDRUN = ['..............x...', '.............xxx..', 'xx...xxxxxxxxxxxxx', '.xxxxxxxxxxxxxx...', '....xxxxxxxxxx....', '...xxx..xxxxx.....', '..xx......xxx.....', '.xx.........xx....', 'xx...........xx...'];
const CONSOLE = ['xxxxxxx', 'x.xxx.x', 'xxxxxxx', '.xxxxx.', '..xxx..', '..xxx..', '..xxx..', '..xxx..', '...x...'];
const doorFrame = (img) => {
  const JW = [2, 3, 3, 3, 4, 2, 4, 3, 2], JE = [2, 3, 4, 2, 4, 3, 3, 3, 3];                                        // west jamb: fascia, bead, hollow, fillet; east jamb mirrored
  run(img, 2, 21, 61, JW, 1); run(img, 55, 21, 61, JE, 2);
  for (const [x, w] of [[1, 11], [54, 11]]) { rc(img, x, 82, w, 12, Wd[2]); hl(img, x, 82, w, Wd[4]); hl(img, x, 83, w, Wd[3]); vl(img, x + w - 1, 84, 9, Wd[3]); vl(img, x, 84, 9, Wd[1]); hl(img, x, 93, w, Wd[1]);
    const hit = gridHit(['..x..', '.xxx.', 'xxxxx', '.xxx.', '..x..'], x + 3, 86); sunk(img, hit, x + 3, 86, x + 7, 90, Wd, 1); }   // plinth blocks, a sunk lozenge
  for (const x of [2, 55]) { rc(img, x + 3, 76, 3, 1, Wd[1]); hl(img, x + 3, 77, 3, Wd[4]); }                     // the moulding's stops above the plinth
  // the architrave over the opening, the frieze, the cornice
  rc(img, 2, 18, 62, 3, Wd[3]); hl(img, 2, 18, 62, Wd[4]); hl(img, 2, 20, 62, Wd[1]); for (let x = 3; x < 63; x += 3) img.px(x, 19, Wd[5]);   // bead
  rc(img, 2, 8, 62, 10, Wd[2]); hl(img, 2, 8, 62, Wd[1]); vl(img, 63, 8, 10, Wd[3]); vl(img, 2, 8, 10, Wd[1]);
  relief(img, gridHit(HOUNDRUN, 6, 9), 6, 9, 23, 17, Wd, 3); relief(img, gridHit(HOUNDRUN, 42, 9, 'x', true), 42, 9, 59, 17, Wd, 3);   // two hounds coursing to the boss
  for (const [x, y] of [[20, 11], [44, 11]]) img.px(x, y, Wd[1]);                                                   // their eyes
  for (let y = 7; y < 20; y++) for (let x = 26; x < 40; x++) { const d = Math.hypot(x + 0.5 - 33, (y + 0.5 - 13.5) * 1.15); if (d < 6.6) img.px(x, y, d > 5.4 ? idx(GD, x > 33 && y < 13 ? 3 : 1) : idx(CP, 1 + (x > 34 ? 1 : 0))); }
  bellS(img, 33, 10, GD, 2);                                                                                        // the gilt boss with the bell on oxblood
  rc(img, 0, 0, 66, 8, Wd[3]); hl(img, 0, 0, 66, Wd[5]); hl(img, 0, 1, 66, Wd[4]); hl(img, 0, 3, 66, Wd[2]); hl(img, 1, 4, 64, Wd[4]);   // cornice: fillet, cyma, a bead
  for (let x = 1; x < 65; x += 3) { rc(img, x, 5, 2, 2, Wd[3]); img.px(x + 1, 5, Wd[4]); img.px(x + 2, 5, Wd[1]); img.px(x + 2, 6, Wd[1]); }   // dentils
  hl(img, 1, 7, 64, Wd[1]);
  for (const x of [3, 56]) { for (let j = 0; j < 9; j++) { const hw = j < 3 ? 3 : j < 8 ? 1 + (j < 4 ? 1 : 0) : 0; img.px(x + 2 - hw, 22 + j, Wd[1]); } hl(img, x, 30, 4, Wd[1]);   // its shadow, cast down and to the west
    relief(img, gridHit(CONSOLE, x, 21), x, 21, x + 6, 29, Wd, 4); img.px(x + 1, 22, Wd[2]); img.px(x + 5, 22, Wd[2]); }   // scrolled consoles: a pair of volutes, a tapering tongue
  return img;
};

// ---------------------------------------------------------------- ex_linenfold_end: the last two bays of a linenfold dado, its capping and skirting returned on an end post
const dadoEnd = (img) => {
  linenfold(img, 0, 4, 24, 30, Wd, 3, 5); linenfold(img, 23, 4, 24, 30, Wd, 3, 5);
  rc(img, 46, 4, 8, 30, Wd[3]); vl(img, 46, 4, 30, Wd[2]); vl(img, 53, 4, 30, Wd[4]); vl(img, 47, 6, 26, Wd[2]); vl(img, 52, 6, 26, Wd[5]);   // the end post, chamfered both arrises
  for (const y of [6, 31]) { img.px(47, y, Wd[4]); img.px(52, y, Wd[3]); }                                       // the chamfer stops
  const hit = gridHit(['..x..', '.xxx.', 'xx.xx', '.xxx.', '..x..'], 48, 15); sunk(img, hit, 48, 15, 52, 19, Wd, 1);    // a carved rosette on the post
  rc(img, 0, 0, 55, 4, Wd[3]); hl(img, 0, 0, 55, Wd[5]); hl(img, 0, 1, 55, Wd[4]); hl(img, 0, 3, 55, Wd[1]); vl(img, 54, 1, 3, Wd[3]);   // the capping rail, its end returned
  rc(img, 0, 34, 55, 6, Wd[2]); hl(img, 0, 34, 55, Wd[3]); hl(img, 0, 35, 55, Wd[4]); hl(img, 0, 39, 55, Wd[1]); vl(img, 54, 35, 4, Wd[3]);   // the skirting, returned
  return img;
};

// ---------------------------------------------------------------- ex_egg_dart_cornice: fillet, cyma, an egg-and-dart ovolo (gilt darts), dentils, a bead-and-reel
const EGG = ['dlLLLld.', 'dmllLLdg', 'dmmllldG', '.dmmld.G', '..ddd..g'], ET = { d: 1, m: 2, l: 3, L: 4 };
const cornice = (img) => {
  rc(img, 0, 0, 96, 3, Wd[3]); hl(img, 0, 0, 96, Wd[5]); hl(img, 0, 2, 96, Wd[2]);
  for (let x = 0; x < 96; x++) for (let j = 0; j < 5; j++) { const ch = EGG[j][x % 8]; img.px(x, 3 + j, ch === '.' ? Wd[1] : ch === 'g' ? G[2] : ch === 'G' ? G[3] : Wd[ET[ch]]); }
  hl(img, 0, 8, 96, Wd[1]);
  for (let x = 0; x < 96; x++) { const k = x % 6; img.px(x, 9, k < 3 ? (k === 2 ? Wd[4] : Wd[3]) : k === 4 ? Wd[3] : Wd[1]); img.px(x, 10, k < 3 ? Wd[2] : k === 4 ? Wd[2] : Wd[1]); }   // beads and reels
  hl(img, 0, 11, 96, Wd[2]);
  return img;
};

// ---------------------------------------------------------------- ex_picture_rail: a beaded gilt moulding, two brass hooks over it, one with its tasselled cord
const rail = (img) => {
  for (let x = 0; x < 96; x++) { img.px(x, 3, G[3]); img.px(x, 4, x % 3 === 1 ? G[4] : G[2]); img.px(x, 5, x % 3 === 1 ? G[2] : G[1]); img.px(x, 6, G[2]); img.px(x, 7, G[0]); }
  for (const hx of [22, 70]) { hl(img, hx - 1, 1, 3, BR[3]); img.px(hx + 1, 1, BR[4]); vl(img, hx - 2, 2, 2, BR[2]); vl(img, hx + 2, 2, 1, BR[3]);   // the hook's head over the rail
    vl(img, hx + 2, 3, 7, BR[3]); vl(img, hx + 3, 4, 5, BR[2]); hl(img, hx, 10, 3, BR[2]); img.px(hx + 3, 9, BR[3]); vl(img, hx - 1, 8, 2, BR[3]); img.px(hx - 1, 7, BR[4]); }
  seg(img, 70, 10, 66, 14, CP[2]); seg(img, 71, 10, 67, 14, CP[3]); seg(img, 72, 10, 69, 13, CP[2]);              // the cord, cut where the picture went
  tassel(img, 66, 14, G, 3);
  return img;
};

// ---------------------------------------------------------------- ex_heraldic_corbel: a moulded abacus, a hound's mask carved full face (long ears down its cheeks), the house shield, a pendant
const SKULL = ['..xxxxxx..', '.xxxxxxxx.', 'xxxxxxxxxx', 'xxxxxxxxxx', 'xxxxxxxxxx', '.xxxxxxxx.', '..xxxxxx..', '..xxxxxx..', '...xxxx...', '...xxxx...', '....xx....'];
const EARS = ['xxx........xxx', 'xxx........xxx', 'xxx........xxx', 'xxx........xxx', 'xxx........xxx', '.xx........xx.', '.xx........xx.', '.x..........x.'];
const corbel = (img) => {
  rc(img, 4, 4, 14, 14, HL[1]); vl(img, 17, 4, 14, HL[2]);                                                          // the block behind the mask, in shadow
  relief(img, gridHit(SKULL, 6, 4), 6, 4, 15, 14, HL, 5);
  relief(img, gridHit(EARS, 4, 5), 4, 5, 17, 12, HL, 3);                                                            // the ears hang down past the muzzle
  for (const x of [8, 13]) img.px(x, 7, HL[0]); img.px(9, 6, HL[6]); img.px(12, 6, HL[6]);                     // the eyes, sunk
  vl(img, 11, 9, 3, HL[6]); hl(img, 9, 12, 4, HL[1]); hl(img, 10, 13, 2, HL[0]); img.px(11, 12, HL[3]);   // the lit ridge of the muzzle                                     // the nose
  rc(img, 0, 0, 22, 4, HL[4]); hl(img, 0, 0, 22, HL[6]); hl(img, 0, 1, 22, HL[5]); hl(img, 0, 3, 22, HL[2]); vl(img, 21, 1, 2, HL[5]);   // the abacus
  for (let j = 0; j < 8; j++) { const w = 14 - Math.round(j * 0.9), x0 = 11 - w / 2; for (let i = 0; i < w; i++) img.px(Math.round(x0) + i, 18 + j, idx(HL, i === 0 ? 2 : i === w - 1 ? 4 : 3)); }   // the block tapering under
  heater(img, 7, 16, 9, 10, CP, 2, DP, 2, GD); bellS(img, 11, 18, GD, 2);
  rc(img, 9, 26, 4, 2, HL[3]); hl(img, 9, 26, 4, HL[4]); rc(img, 10, 28, 2, 2, HL[3]); img.px(11, 28, HL[5]);      // the pendant
  return img;
};

// ---------------------------------------------------------------- ex_hound_newel: a chamfered oak newel with stops, a moulded cap, a seated hound on it
const SEAT = ['.......xxx....', '......xxxxx...', '.....xxxxxxxx.', '.....xxxxxxxxx', '.....xxxx.xxx.', '.....xxxx.....', '....xxxxx.....', '...xxxxxxx....', '..xxxxxxxx....', '.xxxxxx.xx....', '.xxxxxx.xx....', 'xxxxxxx.xx....', 'xxxxxxx.xx....', 'xxxxxxxxxxx...'];
const newel = (img) => {
  rc(img, 5, 20, 8, 32, Wd[3]); vl(img, 5, 20, 32, Wd[2]); vl(img, 6, 23, 26, Wd[1]); vl(img, 11, 23, 26, Wd[5]); vl(img, 12, 20, 32, Wd[4]);   // shaft, the chamfers stopped
  for (const y of [22, 49]) { img.px(6, y, Wd[2]); img.px(11, y, Wd[4]); }
  for (let j = 23; j < 49; j++) if (hash(8, j >> 2, 4) > 0.7) img.px(8 + (j >> 3) % 2, j, Wd[2]);                   // grain
  rc(img, 3, 51, 12, 7, Wd[2]); hl(img, 3, 51, 12, Wd[4]); hl(img, 3, 52, 12, Wd[3]); vl(img, 14, 52, 5, Wd[3]); hl(img, 3, 57, 12, Wd[1]);   // the base block
  rc(img, 2, 14, 14, 6, Wd[3]); hl(img, 2, 14, 14, Wd[5]); hl(img, 2, 15, 14, Wd[4]); hl(img, 2, 17, 14, Wd[1]); hl(img, 3, 18, 12, Wd[4]); hl(img, 4, 19, 10, Wd[2]);   // the cap: abacus, cavetto, a bead, the neck
  relief(img, gridHit(SEAT, 2, 0), 2, 0, 15, 13, Wd, 3);
  for (const [x, y] of [[9, 1], [9, 2], [8, 3], [8, 4]]) img.px(x, y, Wd[2]);                                      // the ear hanging
  img.px(11, 2, Wd[1]); img.px(15, 3, Wd[1]); hl(img, 2, 13, 2, Wd[4]); img.px(1, 12, Wd[3]);                     // the eye, the nose, the tail curled round
  return img;
};

export const ITEMS = [
  X('ex_door_frame_oak', 'Carved oak door frame: moulded jambs, hound consoles, the bell boss in the frieze; opening 42 x 72', 'floor', 66, 94, doorFrame, { ol: true }),
  X('ex_linenfold_end', 'The end of a linenfold dado, returned on a carved post', 'floor', 55, 40, dadoEnd, { ol: true }),
  X('ex_egg_dart_cornice', 'Oak cornice with an egg-and-dart, gilt darts and a bead-and-reel', 'wall', 96, 12, cornice, { ol: true }),
  X('ex_picture_rail', 'Gilt picture rail, two brass hooks, a cut cord and its tassel', 'wall', 96, 18, rail, { ol: true }),
  X('ex_heraldic_corbel', 'Heraldic corbel: a hound\'s mask over the house shield', 'wall', 22, 30, corbel, { ol: true }),
  X('ex_hound_newel', 'Oak newel post with a seated hound for its finial', 'floor', 18, 58, newel, { ol: true }),
];
