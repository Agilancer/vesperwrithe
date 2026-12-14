// Chainmarket scenery D (floor): lamps, water, rails, boards and the kiosk.
//  sc_lamp_post 28x110 (flames) | sc_lamp_standard 26x110 (flames) | sc_well_head 66x110 | sc_fountain_bowl 46x64 | sc_hitching_rail 68x44
//  sc_horse_trough 72x28 | sc_mounting_block 42x30 | sc_notice_board 52x92 | sc_guild_standard 40x110 | sc_milestone 26x38 | sc_kiosk 62x70
import { mk, item, box, cylV, cylH, bar, rod, oak, boards, blob, padlock, hasp, verd, rust, chalk, slab, lime, rim, rows, chainDrop, chainSag, link, wheel, lamp, hooded, canvas,
  H, idx, cylTone, ST, HL, DP, I, WD, BK, EA, GR, LF, WX, BZ, VG, GO, SK, CP, LM, WT, MS, FL, cl, GL } from './_scenery_kit.mjs';

const lampPost = () => mk(30, 110, (img) => {
  // an oak lamp post 100 tall on a limestone plinth: a turned shaft with a brass collar, a crook bracket carrying a hooded brass lantern on a short chain (flame at about 96); two climbing pegs
  slab(img, 3, 96, 14, 14, 4, 0); lime(img, 3, 97, 14, 13, { ch: 7, b: 4, bw: 14, seed: 4 }); rim(img, 3, 96, 14, 14, true, true);
  cylV(img, 6, 22, 8, 74, WD, 3, { grain: true }); box(img, 5, 92, 10, 4, WD, 4, { hi: 1 }); for (let j = 0; j < 3; j++) for (let i = 0; i < 9; i++) img.px(5 + i, 58 + j, BZ[j === 0 ? 5 : i > 5 ? 5 : 3]);
  for (const y of [74, 84]) { img.px(14, y, I[4]); img.px(15, y, I[4]); img.px(16, y, I[3]); }
  box(img, 7, 17, 5, 6, WD, 4, { hi: 2 });
  rod(img, 9, 15, 23, 15, I, 3, 2); rod(img, 10, 26, 20, 16, I, 3, 2); for (let j = 0; j < 3; j++) { img.px(21 + j, 14 - (j > 1 ? 1 : 0), I[4]); }
  img.px(22, 13, I[5]); img.px(23, 13, I[4]); chainDrop(img, 23, 15, 20, { s: 4, sp: 2.5 });
  const f = lamp(img, 23, 22, 10, 17); return [f];
});

const lampStandard = () => mk(28, 110, (img) => {
  // an iron lamp standard: a cast foot with three claws, a slim fluted shaft with two collars, scroll brackets and a hooded tin lamp on top (flame at about 98)
  for (let j = 0; j < 12; j++) { const hw = 3 + (j > 5 ? (j - 5) * 0.9 : 0); for (let i = Math.round(13 - hw); i < Math.round(13 + hw); i++) img.px(i, 98 + j, I[cl(2 + (i > 13 ? 1 : i < 11 ? -1 : 0) + (j === 0 ? 1 : 0), 0, 5)]); }
  box(img, 3, 107, 22, 3, I, 3, { hi: 1 }); box(img, 8, 103, 12, 4, I, 4, { hi: 1 });
  cylV(img, 11, 24, 5, 74, I, 3); for (const y of [30, 62, 90]) { box(img, 9, y, 9, 3, BZ, 3, { hi: 1 }); }
  for (let j = 24; j < 98; j += 6) img.px(13, j, I[5]);
  rod(img, 13, 50, 4, 44, I, 3, 2); rod(img, 15, 50, 24, 44, I, 3, 2); for (const x of [3, 23]) { img.px(x, 42, I[4]); img.px(x + 1, 42, I[3]); img.px(x, 43, I[3]); }
  box(img, 8, 22, 11, 3, I, 4, { hi: 1 });
  const f = hooded(img, 13, 6, 14); return [f];
});

const wellHead = () => mk(68, 110, (img) => {
  // the square's well: a limestone kerb 30 high, two oak posts to 100 carrying a windlass roller wound with rope and a crank, a flat gable roof above; a stave bucket hangs just over the kerb
  lime(img, 2, 80, 64, 30, { ch: 10, b: 4, bw: 20, seed: 8, pins: false }); rim(img, 2, 80, 64, 30, true, true); box(img, 0, 78, 68, 4, ST, 5, { hi: 2 });
  for (const x of [5, 57]) { cylV(img, x, 26, 6, 52, WD, 3, { grain: true }); box(img, x - 1, 74, 8, 5, WD, 4, { hi: 1 }); }
  cylH(img, 8, 34, 52, 7, WD, 3, { grain: true });                                          // the windlass roller
  for (let x = 20; x < 46; x += 4) { for (let j = 0; j < 7; j++) img.px(x, 34 + j, BK[3 + (j < 2 ? 1 : 0)]); img.px(x + 1, 36, BK[2]); }
  rod(img, 60, 37, 64, 37, I, 3, 2); rod(img, 64, 37, 64, 50, WD, 3, 2); img.px(64, 51, WD[4]);   // the crank
  for (const x of [3, 59]) box(img, x, 32, 7, 2, I, 4);
  rod(img, 33, 41, 33, 61, BK, 3, 1); rod(img, 34, 41, 34, 61, BK, 2, 1);                   // the rope
  box(img, 26, 61, 14, 13, WD, 3, { hi: 1 }); for (const y of [63, 71]) box(img, 26, y, 14, 2, I, 3, { hi: 1 }); rod(img, 28, 62, 33, 57, I, 3, 1); rod(img, 38, 62, 33, 57, I, 3, 1);
  // the gable end: a flat triangle of boards over the posts, copings lit on the right
  img.poly([[0, 28], [34, 4], [68, 28]], (x, y) => { const k = (y + (x >> 3)) % 4; return WD[cl(3 + (k === 0 ? -1 : 0) + (x > 34 ? 1 : 0), 0, 5)]; });
  for (let i = 0; i < 36; i++) { img.px(i, 28 - Math.round(i * 24 / 34), WD[5]); img.px(i + 34, 4 + Math.round(i * 24 / 34), WD[5]); }
  box(img, 0, 28, 68, 3, WD, 2, { hi: 1 });
  for (let j = 14; j < 22; j++) for (let i = -2; i < 2; i++) img.px(34 + i, j, j === 14 ? WD[2] : DP[1]);
  bar(img, 33, 2, 2, 4, 4);
});

const fountainBowl = () => mk(48, 66, (img) => {
  // a fountain on a pedestal: stepped plinth, a stem, a wide lower bowl lipped at 30 and a small upper bowl at 52 with a brass spout; water falls in two arcs
  slab(img, 4, 58, 40, 8, 4, 0); box(img, 8, 52, 32, 7, ST, 4, { hi: 1 });
  for (let j = 0; j < 22; j++) { const hw = 3.5 + (j < 5 ? 0.5 : 0) + (j > 16 ? (j - 16) * 0.5 : 0); for (let i = Math.round(24 - hw); i < Math.round(24 + hw); i++) { const u = (i + 0.5 - (24 - hw)) / (2 * hw); img.px(i, 32 + j, LM(4 + cylTone(u), 1)); } }
  for (let j = 0; j < 9; j++) { const hw = 20 - (j * 1.1), x0 = Math.round(24 - hw), x1 = Math.round(24 + hw); for (let i = x0; i < x1; i++) { const u = (i + 0.5 - x0) / (x1 - x0); img.px(i, 26 + j, LM(4 + (j === 0 ? 2 : 0) + (u > 0.7 ? 1 : u < 0.2 ? -1 : 0) - (j > 7 ? 1 : 0), 1)); } }
  for (let i = 5; i < 43; i++) { img.px(i, 26, ST[6]); }
  for (let j = 0; j < 6; j++) { const hw = 8 - j * 0.6, x0 = Math.round(24 - hw), x1 = Math.round(24 + hw); for (let i = x0; i < x1; i++) img.px(i, 14 + j, LM(4 + (j === 0 ? 2 : 0) + (i > 26 ? 1 : 0) - (j > 4 ? 1 : 0), 1)); }
  cylV(img, 22, 20, 4, 12, ST, 4);
  box(img, 22, 5, 4, 10, BZ, 4); box(img, 21, 3, 6, 3, BZ, 5, { hi: 1 }); verd(img, 23, 6, 5);
  for (let j = 0; j < 4; j++) { img.px(23, 1 + j, GL[4]); img.px(24, 1 + j, GL[3]); }
  for (const x of [17, 30]) for (let j = 0; j < 12; j++) { img.px(x, 17 + j + (j > 8 ? 0 : 0), GL[3]); img.px(x + 1, 17 + j, GL[2]); }
  for (const x of [8, 38]) for (let j = 0; j < 4; j++) { img.px(x + (j & 1), 22 + j, GL[2]); }
});

const hitchingRail = () => mk(70, 46, (img) => {
  // a hitching rail: two oak posts 42 high with iron tie rings, a round rail pinned across at 34, a rope tail looped on it
  for (const x of [4, 60]) { cylV(img, x, 4, 7, 42, WD, 3, { grain: true }); box(img, x - 1, 42, 9, 4, WD, 3, { hi: 1 }); box(img, x, 2, 7, 3, WD, 4, { hi: 2 }); }
  cylH(img, 2, 12, 66, 6, WD, 4, { grain: true }); for (const x of [6, 62]) { img.px(x + 1, 14, I[4]); img.px(x + 1, 15, I[2]); }
  for (const x of [20, 44]) { for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const d = Math.hypot(i - 2, j - 2); if (d > 1.4 && d < 2.8) img.px(x + i, 18 + j, I[i > 2 && j < 3 ? 5 : 3]); } }
  for (let j = 0; j < 12; j++) { img.px(33, 14 + j, BK[3]); img.px(34, 14 + j, BK[2]); } for (let i = 0; i < 4; i++) { img.px(32 + i, 26, BK[3]); }
});

const horseTrough = () => mk(72, 28, (img) => {
  // a limestone horse trough: a long block 22 high with a chamfered lip, two foot blocks, a green waterline stain, a lead pipe and brass tap at one end
  box(img, 6, 22, 14, 6, ST, 3, { hi: 1 }); box(img, 52, 22, 14, 6, ST, 3, { hi: 1 });
  lime(img, 2, 4, 68, 19, { ch: 19, b: 4, bw: 34, seed: 12 }); rim(img, 2, 4, 68, 19, true, true); box(img, 0, 2, 72, 3, ST, 5, { hi: 2 });
  for (let i = 8; i < 60; i += 1) img.px(i, 6, ST[2]);
  for (let i = 12; i < 40; i++) { if (i % 9 < 5) { img.px(i, 14, VG[1]); img.px(i, 15, VG[0]); } }
  box(img, 64, 8, 7, 4, I, 3, { hi: 1 }); box(img, 69, 9, 2, 8, BZ, 4); box(img, 68, 16, 4, 2, BZ, 3);
});

const mountingBlock = () => mk(44, 32, (img) => {
  // a mounting block: two limestone steps, 14 and 28 high, the top worn hollow, an iron ring bolt in the face
  lime(img, 0, 18, 44, 14, { ch: 14, b: 4, bw: 22, seed: 5 }); rim(img, 0, 18, 44, 14, true, true); box(img, 0, 16, 44, 3, ST, 4, { hi: 2 });
  lime(img, 16, 2, 28, 16, { ch: 14, b: 4, bw: 28, seed: 6 }); rim(img, 16, 2, 28, 16, true, true); box(img, 15, 0, 29, 3, ST, 5, { hi: 2 });
  for (let i = 20; i < 38; i++) img.px(i, 2, ST[3]); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { const d = Math.hypot(i - 1.5, j - 1.5); if (d > 0.9 && d < 2.1) img.px(34 + i, 8 + j, I[i > 2 ? 5 : 3]); }
  img.px(23, 24, ST[2]); img.px(24, 24, ST[2]); img.px(25, 24, ST[2]);
});

const noticeBoard = () => mk(54, 94, (img) => {
  // a notice board: two posts, a board with a little cap roof at 90, bills pinned in rows (tiny bars for the writing), a torn corner, a tally of ruled lines
  for (const x of [4, 44]) { cylV(img, x, 4, 6, 90, WD, 3, { grain: true }); box(img, x - 1, 86, 8, 8, WD, 2); }
  box(img, 2, 8, 50, 3, WD, 4, { hi: 2 }); box(img, 0, 6, 54, 3, WD, 5, { hi: 2 });
  oak(img, 6, 11, 42, 32, 2, { vert: true, bw: 7, seed: 5 }); box(img, 4, 43, 46, 3, WD, 3, { hi: 1 });
  const bill = (x, y, w, h, t) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, WX[j === 0 ? 2 : i === w - 1 ? 1 : 1 - (t ? 0 : 0)]); img.px(x + (w >> 1), y, I[4]); for (let r = 2; r < h - 1; r += 3) for (let i = 2; i < w - 2; i++) if ((i + r) % 5 !== 0) img.px(x + i, y + r, BK[2 + ((r + t) % 2)]); };
  bill(9, 13, 12, 14, 1); bill(23, 14, 11, 10, 2); bill(36, 13, 10, 15, 3); bill(10, 29, 10, 12, 2); bill(23, 27, 14, 13, 1); bill(39, 31, 8, 10, 3);
  img.px(11, 40, 0); img.px(12, 40, 0); img.px(9, 41, 0); img.px(10, 41, 0);
});

const guildStandard = () => mk(42, 110, (img) => {
  // a guild standard: a stone socket, an oak pole with an iron collar, a crossbar at 104 carrying a banner in dull green with an undyed stripe, its lower edge swallow-tailed at 88; a brass bell finial
  box(img, 6, 100, 16, 10, ST, 4, { hi: 2 }); lime(img, 6, 101, 16, 9, { ch: 9, b: 4, bw: 16, seed: 9 }); rim(img, 6, 100, 16, 10, true, true);
  cylV(img, 12, 10, 4, 90, WD, 3, { grain: true }); box(img, 11, 86, 6, 3, I, 3, { hi: 1 }); box(img, 11, 100, 6, 3, I, 3, { hi: 1 });
  cylH(img, 5, 14, 32, 3, WD, 4); for (const x of [5, 35]) { img.px(x, 14, BZ[5]); img.px(x, 15, BZ[3]); }
  for (let i = 0; i < 28; i++) { const ph = i % 9; for (let j = 0; j < 26 - (Math.abs(i - 13.5) < 3 ? 0 : 0) - Math.round(Math.abs(i - 13.5) > 6 ? 0 : 0); j++) { if (j >= 20 + Math.round(Math.abs(i - 13.5) / 13.5 * -0) ) {} } }
  for (let i = 0; i < 28; i++) { const cutDepth = Math.round(8 * (1 - Math.abs(i - 13.5) / 13.5)), hh = 22 + (i < 13.5 ? Math.round((13.5 - i) / 13.5 * 5) : Math.round((i - 13.5) / 13.5 * 5)) - Math.round(cutDepth * 0.0);
    const bottom = 17 + 22 - Math.round(7 * (1 - Math.abs(i - 13.5) / 13.5)) + (i > 20 || i < 7 ? 0 : 0);
    for (let j = 17; j < bottom; j++) { const stripe = j > 21 && j < 26; const R = stripe ? WX : GR; const b = stripe ? 0 : 3; img.px(8 + i, j, idx(R, b + ((i + 3) % 9 < 2 ? 1 : (i + 3) % 9 > 5 ? -1 : 0) + (j === 17 ? 1 : 0))); } }
  for (let j = 0; j < 9; j++) { const hw = j < 2 ? 1 : 2 + (j > 5 ? 1 : 0); for (let i = 14 - hw; i < 14 + hw; i++) img.px(i, 1 + j, BZ[cl(3 + (i >= 14 ? 1 : -1) + (j < 2 ? 1 : 0), 0, 6)]); } img.px(14, 10, BZ[2]); for (let i = 12; i < 16; i++) img.px(i, 11, BZ[2]);
  for (let j = 24; j < 29; j++) for (let i = 0; i < 0; i++) img.px(i, j, 0);
});

const milestone = () => mk(28, 40, (img) => {
  // a market standard stone: a squared pillar with a rounded top, an incised bell, three measure ticks and the carved ell line, set on a footing
  box(img, 0, 34, 28, 6, ST, 3, { hi: 2 });
  lime(img, 4, 6, 20, 30, { ch: 30, b: 4, bw: 20, seed: 14 });
  for (let i = 0; i < 20; i++) { const cut = i < 2 || i > 17 ? 3 : i < 4 || i > 15 ? 2 : i < 6 || i > 13 ? 1 : 0; for (let j = 0; j < 3 - (cut > 2 ? 3 : 0); j++) { /* round top */ } }
  for (let j = 0; j < 6; j++) { const hw = 10 - Math.round(Math.pow(5 - j, 2) / 4); for (let i = 14 - hw; i < 14 + hw; i++) img.px(i, j + 1, LM(j < 1 ? 6 : 5 - (i < 8 ? 1 : 0) + (i > 17 ? 1 : 0), 1)); }
  rim(img, 4, 7, 20, 30, false, true);
  for (let j = 0; j < 10; j++) { const hw = j < 2 ? 1 : j < 6 ? 2 + (j >> 2) : 3 + (j > 7 ? 1 : 0); for (let i = 14 - hw; i < 14 + hw; i++) if (j < 9) img.px(i, 12 + j, ST[2]); } img.px(14, 22, ST[2]);   // the incised bell
  for (const y of [26, 29, 32]) for (let i = 8; i < 8 + (y === 29 ? 12 : 8); i++) img.px(i, y, ST[2]);
});

const kiosk = () => mk(64, 72, (img) => {
  // a shuttered kiosk: a small closed booth on a hand-cart (two wheels, tipped on a prop), plank shutter down and padlocked, a pent roof of tarred boards, an undyed price board on its side
  wheel(img, 14, 61, 11, { rt: 3, n: 8, rot: 0.2 }); wheel(img, 50, 61, 11, { rt: 3, n: 8, rot: 0.6 });
  box(img, 4, 46, 56, 4, WD, 3, { hi: 1 }); box(img, 10, 48, 44, 3, I, 3, { hi: 1 });                    // the chassis
  box(img, 6, 20, 52, 27, WD, 3, { hi: 1 });
  oak(img, 8, 24, 48, 22, 3, { bw: 7, seed: 3, vert: true });                                              // the shutter
  for (const y of [26, 42]) bar(img, 8, y, 48, 3, 3); for (let i = 12; i < 56; i += 12) { img.px(i, 27, I[5]); img.px(i, 43, I[5]); }
  hasp(img, 24, 33, 14, 4); padlock(img, 28, 36, 6); box(img, 6, 20, 52, 3, WD, 2); box(img, 6, 22, 52, 2, WD, 4, { hi: 1 });
  box(img, 2, 12, 60, 8, BK, 3, { hi: 2 }); for (let i = 3; i < 62; i += 9) img.px(i, 17, BK[1]); box(img, 0, 10, 64, 3, BK, 4, { hi: 2 });
  box(img, 56, 24, 6, 18, WX, 1, { hi: 1 }); chalk(img, 56, 26, 6, 3, 8, BK[2]);                         // a price board
  rod(img, 3, 50, 1, 70, WD, 3, 2);
  for (let j = 0; j < 8; j++) { img.px(30, 3 + j, WD[3]); } box(img, 22, 0, 18, 4, WD, 4, { hi: 1 });
});

export const ITEMS = [
  item('sc_lamp_post', 'Lamp post: oak shaft on a limestone plinth with a brass collar, an iron crook carrying a hooded brass lantern on a chain, flame about 96 over the floor', 'floor', lampPost),
  item('sc_lamp_standard', 'Iron lamp standard: cast foot, fluted shaft with brass collars, scroll brackets and a hooded tin lamp on top, flame about 98', 'floor', lampStandard),
  item('sc_well_head', 'The square\'s well: limestone kerb 30 high, oak posts, a windlass roller wound with rope and a crank, a flat gable roof, a stave bucket over the kerb', 'floor', wellHead),
  item('sc_fountain_bowl', 'Fountain on a pedestal: stepped plinth, stem, wide lower bowl lipped at 30, a small upper bowl with a brass spout and two arcs of water', 'floor', fountainBowl),
  item('sc_hitching_rail', 'Hitching rail: two oak posts with iron tie rings, a round rail at 34, a rope tail looped on it', 'floor', hitchingRail),
  item('sc_horse_trough', 'Limestone horse trough 22 high on foot blocks, a green waterline stain, a lead pipe and brass tap at one end', 'floor', horseTrough),
  item('sc_mounting_block', 'Mounting block of two limestone steps, the top worn hollow, an iron ring bolt', 'floor', mountingBlock),
  item('sc_notice_board', 'Notice board on two posts with a cap board: bills pinned in rows with ruled lines for writing, a torn corner', 'floor', noticeBoard),
  item('sc_guild_standard', 'Guild standard: stone socket, oak pole with iron collars and a brass bell finial, a crossbar with a dull green banner and undyed stripe whose swallow tail ends at 88', 'floor', guildStandard),
  item('sc_milestone', 'Market standard stone: a squared limestone pillar with an incised bell, three measure ticks and a footing', 'floor', milestone),
  item('sc_kiosk', 'Shuttered kiosk: a booth on a two-wheeled hand-cart, plank shutter down with a hasp and padlock, a tarred pent roof, an undyed price board on its side', 'floor', kiosk),
];
