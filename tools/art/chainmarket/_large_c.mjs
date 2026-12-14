// Chainmarket large C: the pawnbroker's corner, the cage-and-chain trader's yard, the Chain Duke's gate-banner set, the lane at curfew.
//  lg_pawnbroker 196x134 | lg_trader_yard 206x128 (flames) | lg_duke_gate 192x150 (flames) | lg_lane_curfew 230x124 (flames)
import { mk, lg, box, cylV, cylH, bar, rod, oak, boards, lime, rim, frame, mouth, slab, wall, doorway, eave, crowStep, shutterWall, fascia, banner, litPane, brassBall, padlock, hasp, verd, rust, chalk, chainSag, chainDrop, chainPath, link, lamp, hooded, pan, weight, balance, canvas, blob, wheel, sackP, barrelP, crateP, baleP,
  H, idx, cl, cylTone, ST, HL, DP, I, WD, BK, EA, GR, WX, BZ, VG, GO, SK, CP, LM, FL, MS, WT } from './_large_kit.mjs';

const pawnbroker = () => mk(196, 134, (img) => {
  const FY = 134;
  wall(img, 0, 12, 196, 122, { seed: 41, bw: 24 }); eave(img, 0, 0, 196, 12);
  // the three balls: an iron bracket out of the wall carrying three brass balls on short links, two over one, the lowest ball's foot at 99 over the floor
  box(img, 6, 8, 5, 30, I, 3, { hi: 1 }); rod(img, 8, 14, 50, 14, I, 3, 2); rod(img, 10, 36, 30, 15, I, 3, 2); box(img, 48, 12, 4, 6, I, 4, { hi: 1 });
  for (const x of [24, 38]) { chainDrop(img, x, 16, 20, { s: 4, sp: 2 }); brassBall(img, x, 25, 5); } chainDrop(img, 31, 25, 29, { s: 4, sp: 2 }); brassBall(img, 31, 34, 5);
  verd(img, 22, 22, 4); verd(img, 36, 21, 3);
  // the shop window: a surround, a dim lit pane behind iron bars 3 wide, a stone sill at 36; the name board above it (lower edge at 92)
  frame(img, 74, 60, 44, 38, 6, 10, { dark: true }); litPane(img, 78, 64, 36, 30); for (let x = 79; x < 114; x += 6) for (let j = 64; j < 94; j++) { img.px(x, j, I[3]); img.px(x + 1, j, I[4]); img.px(x + 2, j, I[2]); } bar(img, 78, 78, 36, 2, 3);
  box(img, 68, 98, 56, 5, ST, 5, { hi: 2 }); fascia(img, 70, 28, 52, 16, CP, 2, { len: 32 });
  // the padlocked hatch at the left: a stone-framed oak hatch with strap hinges, a hasp and a padlock
  lime(img, 8, 78, 46, 40, { ch: 40, b: 5, bw: 46, seed: 77 }); rim(img, 8, 78, 46, 40, true, true); oak(img, 14, 84, 34, 28, 3, { vert: true, bw: 7, seed: 5 }); box(img, 14, 84, 34, 2, WD, 4, { hi: 1 });
  for (const y of [88, 104]) { bar(img, 14, y, 28, 3, 3); for (const x of [17, 28, 40]) img.px(x, y + 1, I[5]); } hasp(img, 32, 94, 16, 5); padlock(img, 38, 98, 8); box(img, 6, 112, 50, 4, ST, 5, { hi: 2 });
  // the door: frame for a 42 x 72 opening with stoop steps outside the jambs
  doorway(img, 136, FY, { w: 42, h: 72 });
  rust(img, 18, 90, 6); verd(img, 38, 99, 4);
});

const traderYard = () => { const fl = []; const img = mk(208, 128, (img) => {
  const FY = 128;
  // the gibbet-lite post: a short oak post 120 high on a limestone footing, a braced arm at 118, one small strongcage (empty) hung by a chain, its foot at 92 over the floor
  lime(img, 2, FY - 12, 26, 12, { ch: 12, b: 4, bw: 13, seed: 4 }); box(img, 1, FY - 14, 28, 3, ST, 5, { hi: 2 });
  cylV(img, 9, 4, 11, FY - 18, WD, 3, { grain: true, seed: 3 }); box(img, 8, 4, 13, 5, WD, 4, { hi: 2 }); box(img, 8, 4, 44, 6, WD, 4, { hi: 2 }); rod(img, 20, 40, 44, 10, WD, 3, 4);
  bar(img, 12, 4, 3, 10, 3); bar(img, 46, 4, 3, 7, 3);
  chainDrop(img, 40, 10, 16, { s: 6, sp: 4.5 });
  for (let j = 0; j < 5; j++) { const hw = 3 + j * 1.6; for (let i = Math.round(40 - hw); i < Math.round(40 + hw); i++) img.px(i, 16 + j, I[i > 40 ? 4 : 2]); }
  for (let j = 5; j < 18; j++) for (let i = -11; i <= 11; i += 4) img.px(40 + i, 16 + j, I[i > 4 ? 4 : i < -4 ? 2 : 3]);
  for (const y of [21, 26, 32]) for (let i = -12; i <= 12; i++) { img.px(40 + i, y, I[i > 0 ? 5 : 3]); img.px(40 + i, y + 1, I[i > 0 ? 3 : 2]); }
  for (let i = -12; i <= 12; i++) img.px(40 + i, 34, I[1]); box(img, 34, 22, 12, 9, DP[1], 1); for (const x of [34, 45]) bar(img, x, 22, 1, 9, 4); hasp(img, 44, 25, 5, 3);
  // the chain rack: an oak frame 46 wide and 74 high, a top rail with hooks; many lengths of chain hung from it, one on a hook at the side with a hanging brass scale-pan weight
  box(img, 62, FY - 74, 6, 74, WD, 3); box(img, 108, FY - 74, 6, 74, WD, 3); box(img, 60, FY - 78, 56, 6, WD, 4, { hi: 2 }); box(img, 60, FY - 10, 56, 4, WD, 2, { hi: 1 });
  for (let k = 0; k < 7; k++) { const x = 72 + k * 5, len = [44, 54, 36, 58, 40, 50, 30][k]; box(img, x - 1, FY - 72, 3, 3, I, 4); chainDrop(img, x, FY - 70, FY - 70 + len, { s: 6, sp: 4.5 }); for (let j = 0; j < 4; j++) img.px(x + (j > 1 ? 1 : 0), FY - 70 + len + j, I[3]); }
  rust(img, 66, FY - 60, 12);
  // a lamp post with a hooded lantern at the right of the rack: an oak post 104 high, a crook, the lantern (flame about 96)
  cylV(img, 128, 28, 7, FY - 36, WD, 3, { grain: true }); box(img, 125, FY - 12, 13, 12, ST, 4, { hi: 2 }); rod(img, 131, 26, 144, 26, I, 3, 2); rod(img, 132, 40, 142, 27, I, 3, 1); fl.push(lamp(img, 146, 28, 10, 17));
  // the trader's cart: a plank bed at 30, two shafts, an iron-tyred wheel, loaded with an iron-banded crate and two coils of chain
  rod(img, 150, FY - 40, 207, FY - 34, WD, 3, 3); box(img, 150, FY - 34, 46, 6, WD, 4, { hi: 2 }); oak(img, 151, FY - 28, 44, 3, 2, { bw: 3 }); box(img, 150, FY - 42, 3, 9, WD, 3); box(img, 194, FY - 42, 3, 9, WD, 3);
  wheel(img, 172, FY - 16, 16, { rt: 3, n: 8, rot: 0.25 }); box(img, 156, FY - 28, 34, 3, I, 3, { hi: 1 }); rod(img, 152, FY - 28, 150, FY - 2, WD, 3, 3); box(img, 148, FY - 3, 8, 3, WD, 2);
  crateP(img, 156, FY - 64, 26, 22, { seed: 6, band: true }); for (const [cx, cy] of [[188, FY - 52], [190, FY - 44]]) { for (let j = 0; j < 8; j++) for (let i = 0; i < 12; i++) { const d = Math.hypot((i - 5.5) / 6, (j - 3.5) / 4); if (d < 1 && d > 0.55) img.px(cx - 6 + i, cy - 4 + j, I[i > 6 && j < 4 ? 4 : 3]); } }
  rust(img, 160, FY - 60, 5);
  }); return { img, flames: fl }; };

const dukeGate = () => { const fl = []; const img = mk(192, 150, (img) => {
  const FY = 150;
  wall(img, 0, 6, 192, 144, { seed: 51, bw: 28 }); eave(img, 0, 6, 192, 10);
  // the gate frame: a doorway for a 42 x 72 opening with jambs 9 and a lintel 14, stoop steps outside; two pilasters with cap blocks flank it
  doorway(img, 75, FY, { w: 42, h: 72, jw: 9, lh: 14 });
  for (const x of [44, 132]) { lime(img, x, 16, 16, 134, { ch: 16, b: 5, bw: 16, seed: x }); box(img, x - 2, 16, 20, 6, ST, 6, { hi: 2 }); box(img, x - 2, 142, 20, 8, ST, 4, { hi: 1 }); for (let j = 22; j < 142; j++) img.px(x + 15, j, ST[5]); }
  // a row of stone chain links carved across the frieze between the pilasters
  for (let k = 0, x = 66; x < 124; k++, x += 6) link(img, x, 34, 'h', k % 2 === 0, 8, ST, 4);
  // the lintel chain, an iron one strung between two eyes in the pilasters at 96 over the floor
  for (const x of [58, 130]) for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) { const d = Math.hypot(i - 2.5, j - 2.5); if (d > 1.4 && d < 3.1) img.px(x + i, 50 + j, I[i > 3 && j < 3 ? 5 : 3]); }
  chainSag(img, 62, 53, 133, 53, 6, { s: 8, sp: 6 });
  // the Duke's banners: forest green with a grey-gold stripe on the left, grey with a green stripe and gold edge on the right; crossbars under the eave, lower edges at 90
  banner(img, 6, 24, 26, 36, GR, 3, { tail: 8, stripe: [11, 17, ST, 5], ph: 1 }); for (let i = 6; i < 32; i++) { img.px(i, 17 + 24 - 0 - 24 + 0, 0); } for (let i = 8; i < 30; i++) img.px(i, 28, GO[2]);
  banner(img, 160, 24, 26, 36, ST, 4, { tail: 8, stripe: [11, 17, GR, 3], ph: 4 }); for (let i = 162; i < 184; i++) img.px(i, 28, GO[2]);
  // a lamp on a bracket beside the left pilaster (flame about 96), a brass boss over the lintel
  box(img, 38, 40, 4, 22, I, 3, { hi: 1 }); rod(img, 38, 44, 36, 44, I, 3, 2); fl.push(hooded(img, 33, 36, 14)); rod(img, 38, 58, 35, 45, I, 3, 1);
  box(img, 89, 68, 14, 8, BZ, 3, { hi: 2 }); for (let i = 91; i < 101; i++) img.px(i, 71, BZ[5]);
  rust(img, 70, 90, 6);
  }); return { img, flames: fl }; };

const laneCurfew = () => { const fl = []; const img = mk(230, 124, (img) => {
  const FY = 124;
  wall(img, 0, 10, 174, 114, { seed: 61, bw: 24 }); eave(img, 0, 0, 174, 10);
  // three shuttered shop fronts divided by limestone piers: each closed with barred plank leaves; fascia boards (lower edge 90 over the floor) over two of them
  for (const [x, R, b, len] of [[10, SK, 3, 26], [118, CP, 2, 30]]) fascia(img, x + 2, 16, 40, 15, R, b, { len });
  for (const x of [10, 64, 118]) shutterWall(img, x, 36, 44, 78, 2, { seed: x });
  for (const x of [0, 54, 108, 162]) { lime(img, x, 10, 10, 114, { ch: 14, b: 5, bw: 10, seed: x }); box(img, x - 1, 10, 12, 4, ST, 5, { hi: 2 }); }
  // the middle shop's sign: a brass balance hung off a bracket on the left pier, its low pan edge at 92 over the floor
  box(img, 62, 13, 3, 10, I, 3, { hi: 1 }); rod(img, 64, 14, 94, 14, I, 3, 2); rod(img, 64, 22, 72, 15, I, 3, 1); chainDrop(img, 84, 15, 19, { s: 4, sp: 2 });
  balance(img, 84, 22, 16, 5, { pw: 11, tilt: 0 }); verd(img, 76, 23, 3);
  // a lamp standard (iron) at the right: foot, shaft, collar, a hooded tin lamp, flame about 96 over the floor
  for (let j = 0; j < 10; j++) { const hw = 2.5 + (j > 4 ? (j - 4) * 0.9 : 0); for (let i = Math.round(184 - hw); i < Math.round(184 + hw); i++) img.px(i, FY - 10 + j, I[cl(2 + (i > 184 ? 1 : i < 182 ? -1 : 0) + (j === 0 ? 1 : 0), 0, 5)]); } box(img, 176, FY - 3, 16, 3, I, 3, { hi: 1 });
  cylV(img, 182, 36, 5, FY - 46, I, 3); box(img, 180, 60, 9, 3, BZ, 3, { hi: 1 }); box(img, 180, 100, 9, 3, BZ, 3, { hi: 1 }); fl.push(hooded(img, 184, 20, 14)); box(img, 178, 34, 13, 3, I, 4, { hi: 1 });
  // a barrow beside the lamp: a shallow tray at 24 on two long handles, a front wheel, one leg behind, a crate and a sack on the tray
  const BX = 196; rod(img, BX + 24, FY - 24, 228, FY - 30, WD, 3, 3); rod(img, BX + 24, FY - 21, 227, FY - 27, WD, 2, 2);
  box(img, BX + 2, FY - 26, 30, 4, WD, 4, { hi: 2 }); box(img, BX + 2, FY - 33, 3, 8, WD, 3); box(img, BX + 29, FY - 33, 3, 8, WD, 3);
  rod(img, BX + 26, FY - 22, BX + 30, FY - 1, WD, 3, 2); wheel(img, BX + 6, FY - 10, 10, { rt: 2, n: 6, rot: 0.4 }); rod(img, BX + 4, FY - 23, BX + 6, FY - 10, I, 4, 2);
  crateP(img, BX + 6, FY - 42, 16, 16, { seed: 8 }); sackP(img, BX + 26, FY - 26, 13, 11, WX, 0);
  rust(img, 30, 90, 7); rust(img, 140, 88, 5);
  }); return { img, flames: fl }; };

export const ITEMS = [
  lg('lg_pawnbroker', 'The pawnbroker\'s corner: three brass balls on an iron bracket (the lowest foot at 99 over the floor), an oxblood name board, a barred shop window with a dim lit pane, a padlocked oak hatch in a stone frame, a door frame round a 42 x 72 opening with stoop steps outside the jambs', 'floor', pawnbroker),
  lg('lg_trader_yard', 'The cage-and-chain trader\'s yard: a short gibbet-lite post with one small empty strongcage hung with its foot at 93, a rack of hanging chain lengths, a hooded lamp post (flames) and the trader\'s hand cart loaded with a banded crate and chain coils', 'floor', traderYard),
  lg('lg_duke_gate', 'The Chain Duke\'s gate set: a limestone frame round a 42 x 72 opening with stoops outside the jambs, pilasters, a carved frieze of stone chain links, an iron chain at 96, forest-green and grey banners with a gold edge hung with their lower edges at 90, a hooded lamp (flames)', 'floor', dukeGate),
  lg('lg_lane_curfew', 'The lane at curfew: three shuttered shop fronts with padlocked leaves and fascia boards, a brass balance sign over the middle one (foot at 92), an iron lamp standard (flames) and a barrow with a crate and a sack', 'floor', laneCurfew),
];
