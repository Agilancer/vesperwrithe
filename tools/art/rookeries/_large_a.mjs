// Rookeries large A: the stair tower, a roof shack with a washing line, the pigeon loft on stilts, the great roof cistern.
//  lg_stair_tower   a two-storey tenement stair tower: street door 72 x 42, an outside flight of six 16 px steps to a gallery deck and an upper door
//  lg_roof_shack    a rooftop lodger's shack (door 72 x 42, tin roof, stovepipe) with a washing line to a forked pole
//  lg_pigeon_loft   a pigeon loft on stilts: 7 holes, landing board, grey pigeons, a ladder to a hatch
//  lg_roof_cistern  a roof cistern on a timber stand: iron-banded tank, ladder, tap and pail, an overflow pipe
import { mk, lg, box, boards, rimOn, post, beam, bar, rod, rope, coil, barrel, pail, heap, cloth, stoneBlock, moss, tarpaper, tin, bricks, clayPot, pigeon, ladder, wheel, litPane, wallBB, eave, tinRoof, doorFrame, win, forkPole, arc,
  H, idx, cl, cylTone, BK, WD, I, ST, EA, GR, LF, FL, HL, DP, GM, FB, SHR, RG, RU, SV, TAR, WT } from './_large_kit.mjs';

const stairTower = () => mk(206, 224, (img) => {
  const FY = 223, X0 = 106, TW = 94;                         // the tower: x 106..200, floor row 231
  const gTop = FY - 92, deck = FY - 96, uTop = gTop - 88;    // ground storey 92, deck top at 96 (the stair's 6 x 16), upper storey 88
  wallBB(img, X0, gTop, TW, 92, { seed: 3, patches: [[60, 40, 14, 20], [10, 8, 10, 12]], runs: [22, 74], runY: 56 });
  wallBB(img, X0 - 4, uTop, TW + 8, 88, { seed: 8, off: 5, patches: [[70, 50, 16, 24]], runs: [30, 18], runY: 54 });    // jettied 4 px each side
  box(img, X0 - 5, gTop - 2, TW + 10, 5, SV, 2, { hi: 1 });                        // the jetty bressummer
  // roof edge: tarpaper over an eave board, a chimney of brick with two pots
  eave(img, X0 - 6, uTop - 12, TW + 12);
  bricks(img, X0 + 62, uTop - 28, 18, 18, { seed: 5 }); for (let j = 0; j < 18; j++) img.px(X0 + 79, uTop - 28 + j, EA[5]); box(img, X0 + 60, uTop - 32, 22, 5, SV, 3, { hi: 2 });
  clayPot(img, X0 + 63, uTop - 32, 6, 8, { b: 3 }); clayPot(img, X0 + 72, uTop - 32, 6, 6, { b: 3 });
  // ground storey: a window with one shutter folded, the street door (opening 42 x 72, head 82 incl. lintel), a vent
  const fl = [];
  win(img, X0 + 12, FY - 78, 22, 34, { shut: 'left' });
  const dX = X0 + 49; doorFrame(img, dX, FY, { w: 42 - 0, kind: 'corbel' });
  // upper storey: a lit window on the left, the gallery door above the deck at the same bay, a round vent
  fl.push(...win(img, X0 + 10, deck - 62, 22, 34, { lit: true }));
  const uX = dX; doorFrame(img, uX, deck, { stoop: false });
  // the gallery deck: a plank deck 8 thick on three iron-strapped brackets, in front of the face, x from the stair head to past the door; rail with a gap at the door
  const dx0 = X0 - 10, dx1 = X0 + TW + 4; box(img, dx0, deck, dx1 - dx0, 8, SV, 4, { hi: 2 }); rimOn(img, dx0, deck, dx1 - dx0, 1, SV, true, true); for (let i = 3; i < dx1 - dx0 - 2; i += 14) img.px(dx0 + i, deck + 3, SV[1]);
  for (const bx of [X0 + 2, X0 + 40, X0 + 78]) { rod(img, bx + 5, deck + 8, bx, deck + 22, SV, 3, 3); }
  for (const px of [dx0 + 2, X0 + 28, dX - 12, dX + 42 + 12, dx1 - 6]) post(img, px, deck - 32, 4, 32, SV, 3, { grain: false });
  rope(img, dx0 + 3, deck - 30, X0 + 29, deck - 30, 1, { th: 2 }); rope(img, dX + 54, deck - 30, dx1 - 5, deck - 30, 1, { th: 2 });
  // the outside stair: six treads, rise 16, run 16, the top tread flush with the deck; open under, risers boarded, two lashed legs, a hand rope at 34
  const sx = 4, rise = 16, run = 16;
  for (let k = 0; k < 6; k++) { const top = FY - (k + 1) * rise, x = sx + k * run; box(img, x - (k === 0 ? 0 : 0), top, run + (k === 5 ? 6 : 0), 5, SV, 4, { hi: 2 }); rimOn(img, x, top, run, 1, SV, true, k === 5); box(img, x + 1, top + 5, 4, rise - 5, SV, 3, { hi: 0 }); }
  for (let k = 0; k < 96; k++) { const top = FY - Math.round((k + 1) * 16 / 16) , x = sx + k; if (k % 1 === 0 && top < FY - 1) { img.px(x, top + 11, SV[2]); img.px(x, top + 12, SV[1]); img.px(x, top + 13, SV[1]); } }   // the stringer, as stepped runs
  for (const [lx, lh] of [[sx + 34, 36], [sx + 66, 66]]) { post(img, lx, FY - lh, 4, lh, SV, 3, { grain: false }); }
  rod(img, sx + 36, FY - 30, sx + 20, FY - 2, SV, 3, 2); rod(img, sx + 68, FY - 52, sx + 56, FY - 20, SV, 3, 2);
  for (const k of [0, 2, 4]) post(img, sx + k * run + 4, FY - (k + 1) * rise - 30, 3, 30, SV, 3, { grain: false });
  post(img, sx + 94, deck - 32, 3, 32, SV, 3, { grain: false });
  rope(img, sx + 5, FY - 16 - 30, sx + 95, deck - 30, 0, { th: 2 });
  moss(img, X0 + 4, FY - 1, 40, 3, 2); moss(img, 10, FY - 1, 40, 3, 5);
  return fl; });

const roofShack = () => mk(222, 150, (img) => {
  const FY = 149, X0 = 4, SW = 112, SH = 96;
  wallBB(img, X0, FY - SH, SW, SH, { seed: 12, patches: [[8, 50, 18, 12], [74, 14, 10, 22]], runs: [70, 94], runY: 46 });
  tinRoof(img, X0 + 2, FY - SH - 8, SW - 4, { seed: 5 });
  const fl = [];
  doorFrame(img, X0 + 18, FY, { w: 42, stoop: true });
  fl.push(...win(img, X0 + 82, FY - 74, 22, 30, { shut: 'left', lit: true }));
  // lashed corner poles rising above the roof; the stovepipe through the tin
  for (const px of [X0 - 3, X0 + SW - 3]) { post(img, px, FY - SH - 30, 6, SH + 30, SV, 3, { grain: false }); for (const ly of [FY - 30, FY - 64, FY - SH]) { rope(img, px - 1, ly, px + 6, ly, 0, { th: 3 }); } }
  post(img, X0 + 36, FY - SH - 36, 8, 30, I, 3, { grain: false }); box(img, X0 + 34, FY - SH - 40, 12, 5, I, 3, { hi: 2 }); bar(img, X0 + 35, FY - SH - 20, 10, 2, 3);
  for (let i = 0; i < 5; i++) img.px(X0 + 38 + i, FY - SH - 41, BK[2]);
  // a bar of weight stones on the roof edge, a hung pail, the line to a free wash-pole on the right
  const poleX = X0 + SW + 80; forkPole(img, poleX, FY, 128);
  const ly = FY - 117 + 8;          // line row, 124 over nothing: line tied 8 under the fork tops
  rope(img, X0 + SW + 3, FY - SH - 28, poleX + 2, FY - 128 + 8, 5, { th: 2 });
  const lx0 = X0 + SW + 8, lyAt = (x) => { const t = (x - (X0 + SW + 3)) / (poleX + 2 - (X0 + SW + 3)); return Math.round((FY - SH - 28) + (FY - 128 + 8 - (FY - SH - 28)) * t + 5 * 4 * t * (1 - t)); };
  cloth(img, lx0 + 4, lyAt(lx0 + 10) + 2, 20, 24, GM, 1, { ph: 1 }); cloth(img, lx0 + 32, lyAt(lx0 + 38) + 2, 14, 16, FB, 1, { ph: 4 }); cloth(img, lx0 + 54, lyAt(lx0 + 60) + 2, 18, 22, SHR, 1, { ph: 2 });
  pail(img, X0 + SW + 4, FY, 14, 14, { R: SV }); barrel(img, X0 + SW + 22, FY, 24, 32, { R: SV, b: 3, hoops: [3, 14, 27], seed: 9 });
  return fl; });

const pigeonLoft = () => mk(150, 190, (img) => {
  const FY = 189, LX = 30, LW = 78, LH = 60, bot = FY - 92, top = bot - LH;
  // four stilts 92 tall with X bracing, a floor frame on them
  for (const x of [LX + 4, LX + 24, LX + 46, LX + 66]) post(img, x, bot, 8, 92, SV, 3, { grain: false });
  for (const [a, b] of [[LX + 4, LX + 24], [LX + 46, LX + 66]]) { rod(img, a + 8, FY - 20, b, FY - 64, SV, 2, 2); rod(img, b, FY - 20, a + 8, FY - 64, SV, 3, 2); }
  beam(img, LX - 4, FY - 50, LW + 8, 5, SV, 3); for (const x of [LX + 4, LX + 24, LX + 46, LX + 66]) rope(img, x - 1, FY - 49, x + 9, FY - 49, 0, { th: 3 });
  // the loft: boards, a flat gable end under a tarpaper top, a floor board, 7 holes in a band with a landing board, a hatch
  box(img, LX - 4, bot - 5, LW + 8, 6, SV, 2, { hi: 1 });
  wallBB(img, LX, top, LW, LH, { seed: 21, patches: [[50, 36, 14, 14]], runs: [20, 60], runY: 38 });
  for (let k = 0; k < 14; k++) { const hw = Math.round((LW / 2 + 4) * (1 - k / 14)); }
  for (let j = 0; j < 14; j++) { const hw = Math.round((LW / 2 + 3) * (1 - j / 14)); for (let i = -hw; i <= hw; i++) { img.px(LX + LW / 2 + i, top - 1 - j, idx(SV, 3 + (i > hw - 3 ? 1 : 0) - (i < -hw + 2 ? 1 : 0) + (j % 5 === 4 ? -1 : 0))); } }
  rod(img, LX - 4, top, LX + LW / 2, top - 15, TAR, 2, 3); rod(img, LX + LW / 2, top - 15, LX + LW + 4, top, TAR, 3, 3);
  rimOn(img, LX + LW / 2, top - 15, 3, 1, SV, true, false);
  const holes = 7; for (let c = 0; c < holes; c++) { const hx = LX + 5 + c * 10; for (let j = 0; j < 8; j++) for (let i = 0; i < 7; i++) { if (j < 2 && (i < 1 || i > 5)) continue; img.px(hx + i, top + 8 + j, DP[j > 5 ? 1 : 0]); } }
  box(img, LX - 3, top + 17, LW + 6, 4, SV, 4, { hi: 2 }); rimOn(img, LX - 3, top + 17, LW + 6, 1, SV, true, true);
  for (const [px, fl] of [[LX + 4, 0], [LX + 24, 1], [LX + 40, 0], [LX + 58, 1]]) pigeon(img, px, top + 17, !!fl);
  // the hatch: 22 x 24 with a plank leaf on strap hinges, a landing plank below it on pegs
  const hX = LX + LW / 2 - 11 + 18, hY = top + 28; box(img, hX - 3, hY - 3, 28, 30, SV, 3, { hi: 1 }); boards(img, hX, hY, 22, 24, { bw: 5, seed: 7, nonail: true }); bar(img, hX, hY + 4, 22, 2, 3); bar(img, hX, hY + 17, 22, 2, 3); arc(img, hX + 17, hY + 12, 2, 2, 0, Math.PI * 2, I[4], null);
  box(img, LX - 4, bot - 8, LW + 8, 4, SV, 3, { hi: 1 });
  // the ladder: 100 tall, leaning on the stilts, rungs 10 apart, reaching the loft floor
  ladder(img, LX + LW + 14, FY, 16, 100, { lean: -10 });
  heap(img, 6, FY, 30, 3, DT0(), 2, { seed: 4 });
  moss(img, LX, FY - 1, 70, 3, 3);
});
function DT0() { return BK; }

const roofCistern = () => mk(118, 100, (img) => {
  const FY = 99, TX = 8, TW = 78, TH = 34, st = 28, tb = FY - st - TH;
  // stand: four posts, two cross-braces, a bearer under the tank
  for (const x of [TX + 4, TX + 22, TX + 48, TX + 66]) post(img, x, FY - st, 8, st, SV, 3, { grain: false });
  rod(img, TX + 12, FY - 2, TX + 22, FY - st + 4, SV, 2, 2); rod(img, TX + 56, FY - 2, TX + 48, FY - st + 4, SV, 3, 2); rod(img, TX + 4, FY - 4, TX + 74, FY - 4, SV, 2, 2);
  beam(img, TX - 2, FY - st - 4, TW + 4, 6, SV, 3);
  // the tank: iron-banded timber staves, a plank lid, a wooden peg, a hatch of two boards
  for (let j = 0; j < TH; j++) for (let i = 0; i < TW; i++) { const u = (i + 0.5) / TW; let t = 3 + (u < 0.08 ? -1 : u > 0.9 ? 1 : 0) + (j === 0 ? 1 : 0) - (j === TH - 1 ? 1 : 0); if (i % 9 === 8) t -= 1; if (j % 11 >= 2 && j % 11 <= 4 && H(Math.floor(i / 9), Math.floor(j / 11), 4) > 0.8 && i % 9 === 3) t -= 1; img.px(TX + i, tb + j, idx(SV, t)); }
  for (const by of [tb + 5, tb + 17, tb + 28]) { for (let i = 0; i < TW; i++) { img.px(TX + i, by, I[i > TW * 0.8 ? 4 : 3]); img.px(TX + i, by + 1, I[i > TW * 0.8 ? 3 : 2]); img.px(TX + i, by + 2, I[1]); } for (const q of [TX + 14, TX + 60]) { img.px(q, by, I[5]); img.px(q + 1, by, I[4]); } }
  box(img, TX - 2, tb - 5, TW + 4, 6, SV, 3, { hi: 2 }); rimOn(img, TX - 2, tb - 5, TW + 4, 1, SV, true, true); box(img, TX + 28, tb - 9, 26, 5, SV, 4, { hi: 2 }); box(img, TX + 38, tb - 12, 6, 3, WD, 3, { hi: 1 });
  rimOn(img, TX, tb, TW, TH, SV, false, true);
  for (let i = 0; i < 10; i++) { img.px(TX + 6 + i, tb + TH - 2, GR[2 + (i % 4 > 1 ? 1 : 0)]); }
  // the tap: a short iron spigot on a plate near the foot of the tank, left; a drip below; a pail on the ground under it
  box(img, TX + 6, tb + TH - 12, 7, 8, I, 3, { hi: 1 }); rod(img, TX + 9, tb + TH - 6, TX + 9, tb + TH + 1, I, 3, 3); rod(img, TX + 3, tb + TH - 8, TX + 12, tb + TH - 8, I, 4, 2);
  for (let j = 0; j < 3; j++) img.px(TX + 9, tb + TH + 4 + j * 5, WT[3]);
  pail(img, TX + 4, FY, 16, 15, { R: SV }); arc(img, TX + 12, FY - 17, 7, 7, Math.PI * 1.05, Math.PI * 1.95, RG[3], RG[2]);
  // the overflow pipe: from the tank's top right corner down the right side on three straps to a splash-stone
  const px = TX + TW + 2; post(img, px, tb - 2, 6, FY - 6 - (tb - 2), I, 3, { grain: false }); for (const y of [tb + 6, tb + 22, tb + 38, FY - 20]) { bar(img, px - 1, y, 8, 2, 3); }
  rod(img, px + 3, tb - 2, TX + TW - 8, tb - 2, I, 3, 4); rod(img, px + 3, FY - 8, px + 10, FY - 5, I, 3, 4); stoneBlock(img, px + 4, FY, 16, 4, 3);
  for (let i = 0; i < 16; i++) { img.px(px + 4 + i, FY - 1, WT[2 + (i % 5 === 0 ? 1 : 0)]); } moss(img, px, FY - 4, 14, 2, 3);
  ladder(img, 98, FY, 14, 88, { lean: 5 });
});

export const ITEMS = [
  lg('lg_stair_tower', 'A tenement stair tower: street door, an outside flight of six steps to a gallery deck and an upper door', 'floor', stairTower),
  lg('lg_roof_shack', 'A rooftop lodger shack with a tin roof, a stovepipe and a washing line to a forked pole', 'floor', roofShack),
  lg('lg_pigeon_loft', 'A pigeon loft on stilts with seven holes, a landing board, grey pigeons and a ladder to its hatch', 'floor', pigeonLoft),
  lg('lg_roof_cistern', 'A roof cistern on a timber stand with iron bands, a tap and pail, an overflow pipe and a ladder', 'floor', roofCistern),
];
