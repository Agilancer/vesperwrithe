// Barracks large A: the flagstaff, the parade gate, the curfew bell frame and the mess hall (all scaled to Straker, 64 tall; lamps and lit panes return flames).
//  lg_flagstaff     70x224  a stone socket, a 7 px mast with a truck cap, a 26 wide cross-tree, dull red-and-slate colours (lowest edge 151), a halyard to a cleat at 40
//  lg_parade_gate   212x192 a heavy rusticated wall with a 79 wide x 108 tall passage (segmental head) (no portcullis), a lit guard-room window above, barred slits, coping
//  lg_bell_frame    104x204 a stone bell-cote arch: a headstock beam, a bronze bell, a wheel arm and a rope tail (lowest edge 92), the clapper at 88
//  lg_mess_hall     228x124 a lime-washed mess wall with a timber dado, three lit panes, bare peg rails, and a 176 long mess table at 36 with its bench and plates
import { mk, lg, box, cylV, cylH, bar, rod, ashlar, boards, stoneBox, lime, rope, mug, loaf, put, bigBlocks, coping, plinth, quoin, windowAt, digit, studs, gravel, moss, H, idx, cl, E,
  DP, I, WD, ST, LM, BN, TB, HM, RP, HY, GL, FL, BK, EA } from './_large_kit.mjs';
const BZ = E.bronze;

const flagstaff = () => mk(70, 224, (img) => {
  const cx = 33;
  // the socket: a squared stone block, iron collar, gravel footing
  stoneBox(img, 20, 205, 26, 18, { seed: 5 }); for (let i = 21; i < 45; i++) img.px(i, 205, ST[5]);
  for (let j = 205; j < 222; j += 8) for (let i = 21; i < 45; i++) if ((i + j) % 13 === 0) img.px(i, j + 4, ST[1]);
  box(img, 27, 201, 13, 4, I, 3, { hi: 2 }); for (let i = 28; i < 39; i += 3) img.px(i, 202, I[5]);
  gravel(img, 6, 222, 58, 7);
  // the mast, tapering a hair toward the top (7 wide at the foot, 6 at the head), lit on the right
  cylV(img, 30, 9, 7, 193, WD, 3, { grain: true, seed: 3 }); for (let j = 9; j < 60; j++) { img.px(36, j, WD[4]); }
  for (const y of [60, 130, 190]) bar(img, 29, y, 9, 2, 3);
  // truck cap and the cross-tree with its hounds
  box(img, 29, 4, 9, 5, WD, 4, { hi: 2 }); box(img, 31, 1, 5, 4, WD, 4, { hi: 2 });
  box(img, 21, 20, 26, 4, WD, 4, { hi: 2 }); for (let i = 21; i < 47; i++) img.px(i, 20, WD[5]);
  box(img, 28, 24, 3, 6, WD, 3); box(img, 36, 24, 3, 6, WD, 3); bar(img, 22, 21, 2, 2, 3); bar(img, 44, 21, 2, 2, 3);
  // the colours hang from the cross-tree: red half and slate half, a plain split, a swallow tail; the lowest edge at 72 -> 151 over the floor
  for (let j = 25; j < 73; j++) { const tail = j > 62 ? (j - 62) : 0; for (let x = 22; x < 46; x++) { const dx = Math.abs(x + 0.5 - 34); if (tail && dx < tail * 0.9) continue; const left = x < 34, R = left ? TB : HM; const f = (x + (j >> 4)) % 6, t = (left ? 1 : 2) + (f === 0 ? -1 : f >= 5 ? 1 : 0) + (x === 45 ? 1 : 0); img.px(x, j, idx(R, t)); } }
  for (let x = 22; x < 46; x++) img.px(x, 25, idx(x < 34 ? TB : HM, x < 34 ? 2 : 3)); for (let j = 25; j < 64; j++) img.px(34, j, DP[1]);
  for (const x of [25, 33, 41]) { img.px(x, 24, I[4]); img.px(x, 25, I[3]); }
  // the halyard down the mast's left edge to a double-horn cleat at 40 over the floor, slack coiled below
  for (let j = 8; j < 182; j++) img.px(29, j, RP[j % 4 < 2 ? 2 : 3]);
  box(img, 22, 180, 8, 3, WD, 4, { hi: 1 }); box(img, 24, 178, 2, 3, WD, 4); box(img, 20, 178, 2, 3, WD, 3);
  for (let k = 0; k < 3; k++) for (let i = 0; i < 4; i++) img.px(25 + i, 184 + k, RP[2 + (i === 3 ? 1 : 0)]);
});

const paradeGate = () => mk(212, 192, (img) => {
  const yb = 186, cx = 105.5, W0 = 66, W1 = 145, sp = yb - 92, crown = yb - 108, R = 56.75, yc = crown + R;
  // the heavy wall: 16 x 16 rusticated blocks in running bond, a plinth, a plain coping in two courses
  bigBlocks(img, 4, 20, 204, 158, { seed: 6 }); plinth(img, 4, 178, 204, 8); coping(img, 2, 14, 208, { h: 6 }); coping(img, 24, 8, 164, { h: 6, shift: 7 });
  for (let j = 14; j < 20; j++) img.px(209, j, ST[4]);
  // the passage: 79 wide, straight to 92 then a segmental head to 108; a ring of long voussoirs 10 thick, radial joints
  for (let y = crown - 12; y < yb; y++) for (let x = W0 - 12; x < W1 + 12; x++) { const dx = x + 0.5 - cx, d = Math.hypot(dx, y + 0.5 - yc), inside = x >= W0 && x < W1 && (y >= sp || d < R);
    if (inside) { const iy = y - crown; img.px(x, y, iy < 4 ? DP[0] : x < W0 + 2 || x >= W1 - 3 ? DP[0] : DP[1]); continue; }
    if (y < sp && d >= R && d < R + 10) { const a = Math.atan2(dx, -(y + 0.5 - yc)), sec = Math.floor((a + 1.2) / 0.1), fr = ((a + 1.2) / 0.1) % 1; const t = 3 + (H(sec, 1, 7) > 0.6 ? 1 : H(sec, 1, 7) < 0.25 ? -1 : 0); img.px(x, y, fr < 0.1 ? ST[1] : d < R + 1.5 ? ST[2] : d > R + 8.5 ? idx(ST, t + 1) : idx(ST, t)); } }
  for (const jx of [W0 - 11, W1]) quoin(img, jx, sp, 11, yb - sp - 8, { ch: 14, seed: jx, right: jx > cx });
  for (let y = sp; y < 178; y++) img.px(W1 + 10, y, ST[4]);
  // the guard-room window above the keystone and two barred slits in the flanking walls
  const fl = windowAt(img, Math.round(cx) - 13, 30, { mode: 'lit' });
  for (const sx of [28, 176]) { for (let j = 0; j < 28; j++) for (let i = 0; i < 7; i++) img.px(sx + i, 100 + j, i === 0 || j === 0 ? DP[0] : DP[1]); for (let i = 0; i < 9; i++) img.px(sx - 1 + i, 99, ST[5]); bar(img, sx - 1, 108, 9, 1, 3); bar(img, sx - 1, 118, 9, 1, 3); for (let j = 100; j < 128; j++) { img.px(sx - 1, j, ST[2]); img.px(sx + 7, j, ST[4]); } }
  return fl; });

const bellFrame = () => mk(106, 214, (img) => {
  const cx = 53, yb = 206;
  plinth(img, 2, 198, 102, 8); ashlar(img, 10, 14, 86, 184, { seed: 7 }); coping(img, 6, 8, 94, { h: 6 }); for (let j = 8; j < 14; j++) img.px(99, j, ST[4]);
  // the arch opening: straight sides from the floor to the spring at 60, a semicircle of radius 24 above; a ring of voussoirs round it
  for (let y = 28; y < 198; y++) for (let x = 20; x < 90; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - 60; const d = Math.hypot(dx, dy), inside = Math.abs(dx) < 24 && (y >= 60 || d < 24); if (inside) img.px(x, y, 0);
    else if (y < 60 && d >= 24 && d < 32) { const a = Math.atan2(dx, -dy), sec = Math.floor((a + 1.7) / 0.2618), fr = ((a + 1.7) / 0.2618) % 1; img.px(x, y, fr < 0.1 ? ST[1] : d < 25.5 ? ST[2] : idx(ST, 3 + (H(sec, 2, 5) > 0.6 ? 1 : 0) + (dx > 8 ? 0 : 0))); } }
  for (let j = 60; j < 198; j++) { img.px(cx - 25, j, ST[1]); img.px(cx + 24, j, ST[4]); }
  // the headstock beam resting in the piers, an iron-strapped yoke, the bell, the wheel arm and rope
  box(img, 24, 62, 58, 8, WD, 3, { hi: 2 }); for (let i = 24; i < 82; i++) img.px(i, 62, WD[5]); for (let i = 28; i < 80; i += 9) img.px(i, 66, WD[2]);
  box(img, 47, 70, 12, 5, WD, 4, { hi: 1 }); bar(img, 46, 66, 14, 2, 3); bar(img, 49, 70, 2, 6, 3); bar(img, 55, 70, 2, 6, 3);
  for (let j = 0; j < 36; j++) { const t = j / 35, hw = 6 + 11 * Math.pow(t, 2.1) + (j > 32 ? 1 : 0); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - (cx - hw)) / (2 * hw); img.px(x, 76 + j, BZ[cl(3 + (u < 0.14 ? -2 : u < 0.38 ? -1 : u < 0.62 ? 0 : u < 0.86 ? 1 : 0) - (j > 33 ? 1 : 0) + (j === 0 ? 1 : 0), 1, 5)]); } }
  for (let x = 34; x < 73; x++) img.px(x, 108, BZ[x > 53 ? 4 : 2]); for (let x = 42; x < 66; x++) img.px(x, 92, BZ[2]); for (let x = 39; x < 69; x++) img.px(x, 100, BZ[x > 53 ? 4 : 2]);
  for (let j = 112; j < 108 + 3; j++) img.px(cx, j, I[2]); for (let j = 0; j < 4; j++) { img.px(cx, 109 + j, I[2]); img.px(cx - 1, 109 + j, I[1]); } box(img, cx - 3, 112, 6, 3, I, 3, { hi: 1 });
  rod(img, 59, 66, 72, 78, WD, 3, 2); for (let y = 78; y < 106; y++) { img.px(72, y, RP[y % 4 < 2 ? 2 : 3]); img.px(73, y, RP[3]); } for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(71 + i, 100 + j, RP[3]);
  for (let y = 104; y < 108; y++) { img.px(71, y, RP[2]); img.px(72, y, RP[3]); img.px(74, y, RP[2]); }
});

const messHall = () => mk(230, 126, (img) => {
  const yb = 122, fl = [];
  // the wall: scrubbed lime-wash chipped to stone at the plinth, a timber dado panelled 34 high, a coping
  lime(img, 2, 14, 226, 108, { seed: 4, chip: 9 }); coping(img, 0, 8, 230, { h: 6 });
  boards(img, 2, yb - 34, 226, 25, { vert: true, bw: 9, seed: 6, R: BK, b: 3, rimR: false }); box(img, 0, yb - 38, 230, 4, BK, 4, { hi: 1 }); for (let i = 0; i < 230; i++) img.px(i, yb - 38, BK[4]); box(img, 0, yb - 12, 230, 2, BK, 2);
  // lit panes in two pairs and a single, each 26 wide overall (opening 18 x 29, sill at 44), and two short bare peg rails at 56
  for (const x of [28, 58, 110, 160, 190]) fl.push(...windowAt(img, x, yb - 44 - 29, { mode: 'lit' }));
  for (const [x, n] of [[84, 4], [138, 3]]) { box(img, x, yb - 64, n * 6 + 4, 8, WD, 3, { hi: 1 }); for (let k = 0; k < n; k++) { const px = x + 3 + k * 6; for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) { if ((i === 0 || i === 3) && (j === 0 || j === 3)) continue; img.px(px + i, yb - 63 + j, WD[cl(3 + (i > 1 && j < 2 ? 2 : i > 1 ? 1 : 0), 1, 5)]); } } }
  // the long table: 176 at 36 over the floor, trestle ends, a stretcher; and the bench in front at 20, shorter and set in
  const tx = 28, tw = 176, ty = yb - 36;
  for (const x of [tx + 10, tx + 94, tx + tw - 22]) for (let j = ty + 4; j < yb; j++) { const sp = Math.floor((j - ty) / 11); img.px(x - sp, j, WD[2]); img.px(x - sp + 1, j, WD[3]); img.px(x - sp + 2, j, WD[3]); img.px(x - sp + 3, j, WD[4]); img.px(x + 8 + sp, j, WD[2]); img.px(x + 9 + sp, j, WD[3]); img.px(x + 10 + sp, j, WD[4]); }
  box(img, tx + 8, ty + 4, tw - 16, 3, WD, 2, { hi: 0 }); bar(img, tx + 14, yb - 12, tw - 28, 2, 2, WD);
  boards(img, tx, ty, tw, 4, { vert: false, bw: 4, seed: 9, b: 3, rimR: false }); for (let i = tx; i < tx + tw; i++) img.px(i, ty, WD[5]); for (let j = 1; j < 4; j++) img.px(tx + tw - 1, ty + j, WD[4]);
  boards(img, tx + 10, yb - 21, tw - 20, 4, { vert: false, bw: 4, seed: 3, b: 4, rimR: false }); for (let i = tx + 10; i < tx + tw - 10; i++) img.px(i, yb - 21, WD[5]);
  for (const x of [tx + 22, tx + 70, tx + 120, tx + 148]) { box(img, x, yb - 17, 4, 17, WD, 2, { hi: 1 }); }
  // the table's things: tin mugs in twos, loaves, plates, one jug, a salt box
  for (const x of [tx + 6, tx + 12, tx + 40, tx + 46, tx + 76, tx + 108, tx + 114, tx + 150, tx + 160]) mug(img, x, ty);
  for (const x of [tx + 22, tx + 60, tx + 98, tx + 132]) loaf(img, x, ty, 9);
  for (const x of [tx + 30, tx + 86, tx + 124, tx + 168]) for (let i = 0; i < 9; i++) { img.px(x + i, ty - 1, HM[i > 5 ? 5 : 4]); if (i > 0 && i < 8) img.px(x + i, ty - 2, HM[2]); }
  for (let j = 0; j < 9; j++) for (let i = 0; i < 6; i++) { const hw = 2.5 + (j > 5 ? 0.5 : 0); if (Math.abs(i - 2.5) < hw) img.px(tx + 52 + i, ty - 9 + j, HM[cl(3 + (i > 3 ? 1 : i < 1 ? -1 : 0) + (j < 2 ? 1 : 0), 1, 5)]); } img.px(tx + 58, ty - 6, HM[3]); img.px(tx + 59, ty - 5, HM[3]); img.px(tx + 58, ty - 3, HM[3]);
  box(img, tx + 142, ty - 5, 8, 5, WD, 4, { hi: 1 });
  return fl; });

export const ITEMS = [
  lg('lg_flagstaff', 'The Parade Ground flagstaff: stone socket, 7 px mast, cross-tree, dull red-and-slate colours (lowest edge 151) and a halyard to a cleat at 40', 'floor', flagstaff),
  lg('lg_parade_gate', 'The parade gate: a rusticated wall with a 79 x 108 passage (segmental head), no portcullis, a lit guard-room window and two barred slits (flames)', 'floor', paradeGate),
  lg('lg_bell_frame', 'The curfew bell frame: a stone bell-cote arch with a headstock beam, a bronze bell (clapper at 88) and a rope tail ending at 92', 'floor', bellFrame),
  lg('lg_mess_hall', 'The great mess hall: lime-washed wall, dado, five lit panes in two pairs and a single, two peg rails and a 176 long mess table at 36 with bench, mugs, plates and loaves (flames)', 'floor', messHall),
];
