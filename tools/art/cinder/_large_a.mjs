// Cinder large A: the smelter and its neighbours (the owner's scale: anvil face 34, hood lowest edge 90, doors 72 x 42 with stoops outside the jambs).
//  lg_smelter_furnace  218x154  a clinker furnace slab with an arched firebrick mouth, hoops, a tuyere fed by a bellows, a tapping spout over a slag pot, a crucible stand, a slag spoon (flames)
//  lg_casting_floor    224x104  a casting-house wall with its side door (72 x 42, stoops) and four crucibles on stands over an iron grating, tongs and a ladle (flames)
//  lg_forge_bay        232x124  a workshop front: door 72 x 42, a barred window, and an open forge bay: hood (lowest 90), hearth bed 32, anvil face 34 on a slag plinth, bellows, quench tub (flames)
//  lg_bellows_house    200x116  a timber-framed great bellows on a frame, a counterweighted lever, a stool and a caged lamp on the wall (flames)
import { mk, lg, box, cylV, cylH, bar, rod, rim, bricks, slagBlocks, heap, rust, soot, cage, basket, chainDrop, hook, wheel, oak, charPlanks, sack, barrel, crucible, drift, water, tongs, ladle, link,
  shade, wallPanel, doorFrame, anvil, hood, lampBracket, sieve, H, idx, cl, DP, EA, BK, I, WD, ST, HL, FL, CP, SK, WT, MS, CL } from './_large_kit.mjs';

// an arched furnace mouth: firebrick ring, dark red-brown inside, dull hearth embers. (cx, cy) the arch centre, rx half-width, straight to yb
function mouth(img, cx, cy, rx, ry, yb, ring = 5) { const inside = (x, y, a, b) => (y >= cy ? Math.abs(x + 0.5 - cx) <= a : ((x + 0.5 - cx) / a) ** 2 + ((y + 0.5 - cy) / b) ** 2 <= 1);
  for (let y = cy - ry - ring - 1; y < yb; y++) for (let x = cx - rx - ring - 1; x <= cx + rx + ring; x++) { const inn = inside(x, y, rx, ry), out = inside(x, y, rx + ring, ry + ring);
    if (inn) { const iy = y - (cy - ry); let c = iy < 7 ? DP[0] : iy < 24 ? EA[0] : CP[0]; if (y > yb - 7 && Math.abs(x - cx) < rx - 8) c = CP[1]; if (x < cx - rx + 4) c = DP[0]; img.px(x, y, c); }
    else if (out) { const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), N = 34, sec = Math.floor((a + Math.PI) / (Math.PI * 2) * N), fr = ((a + Math.PI) / (Math.PI * 2) * N) % 1, arc = y < cy;
      let c = HL[cl(3 + (H(sec, 1, 3) > 0.6 ? 1 : H(sec, 1, 3) < 0.25 ? -1 : 0) + (x > cx + rx * 0.5 ? 1 : 0), 0, 7)]; if (arc && fr < 0.12) c = HL[1]; if (!arc && (y - cy) % 8 === 7) c = HL[1]; img.px(x, y, c); } }
  for (const dx of [-12, -2, 9]) { const y = yb - 4 + (dx === -2 ? 1 : 0); img.px(cx + dx, y, FL[0]); img.px(cx + dx + 1, y, FL[0]); img.px(cx + dx + 2, y, CP[2]); } }

const smelter = () => mk(220, 154, (img) => {
  // the slab, a stack neck above it, a slag apron below
  bricks(img, 44, 34, 120, 112, { ch: 7, bw: 15, seed: 3, b: 2 });
  bricks(img, 82, 12, 44, 24, { ch: 7, bw: 14, seed: 4 }); box(img, 78, 6, 52, 6, I, 3, { hi: 1 }); for (let x = 82; x < 126; x += 14) { img.px(x, 8, I[5]); img.px(x + 1, 8, I[4]); } bar(img, 80, 20, 48, 3, 3);
  for (let i = 0; i < 52; i++) img.px(78 + i, 5, DP[0]);
  for (const y of [48, 64]) { box(img, 40, y, 128, 5, I, 3, { hi: 1 }); for (let x = 50; x < 160; x += 22) { img.px(x, y + 2, I[5]); img.px(x + 1, y + 2, I[4]); } }
  for (const x of [46, 158]) { bar(img, x, 34, 4, 112, 2); box(img, x - 2, 44, 8, 4, I, 4, { hi: 1 }); box(img, x - 2, 130, 8, 4, I, 4, { hi: 1 }); }
  slagBlocks(img, 34, 146, 146, 8, { ch: 8, bw: 24, seed: 11, rim: false }); for (let i = 34; i < 180; i++) img.px(i, 146, ST[3]);
  shade(img, 44, 34, 120, 14, 1); shade(img, 70, 34, 68, 50, 1);
  mouth(img, 104, 104, 24, 14, 140);
  // the tuyere: a clay nozzle in the slab at 26 over the floor, an iron pipe back to a bellows on a timber frame
  for (let j = 0; j < 8; j++) img.px(46, 120 + j, j > 0 && j < 7 ? DP[0] : HL[3]); box(img, 36, 121, 12, 6, I, 3, { hi: 1 }); bar(img, 38, 119, 3, 10, 4);
  for (const x of [8, 28]) { cylV(img, x, 134, 5, 20, WD, 2, { grain: true, seed: x }); } bar(img, 6, 140, 30, 3, 2, WD);
  box(img, 4, 108, 36, 5, WD, 4, { hi: 1 }); box(img, 4, 128, 36, 5, WD, 2, { hi: 1 });
  for (let j = 113; j < 128; j++) for (let i = 4; i < 40; i++) { const p = (i - 4) % 9; img.px(i, j, BK[cl((p === 0 ? 0 : p < 4 ? 3 : p < 6 ? 2 : 1) - (j > 123 ? 1 : 0), 0, 4)]); }
  rod(img, 38, 112, 38, 100, I, 3, 2); box(img, 34, 96, 9, 5, I, 3, { hi: 1 }); chainDrop(img, 12, 108, 96, { s: 6, sp: 4 });
  // the tap hole and the spout: an iron channel stepping down to a slag pot
  box(img, 160, 122, 7, 8, DP, 0, { hi: 1 }); for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(162 + i, 124 + j, CP[0]);
  for (const [x0, x1, y] of [[164, 174, 124], [174, 184, 127], [184, 194, 130]]) { box(img, x0, y, x1 - x0, 5, I, 3, { hi: 1 }); for (let i = x0 + 1; i < x1 - 1; i++) img.px(i, y + 1, DP[0]); }
  rod(img, 166, 129, 178, 140, I, 3, 2); box(img, 174, 140, 10, 3, I, 3, { hi: 1 });
  // the slag pot: an iron pot on a timber cradle with a bail
  box(img, 176, 148, 24, 6, WD, 2, { hi: 1 });
  for (let j = 0; j < 20; j++) { const t = j / 19, hw = 12 * (0.78 + 0.22 * Math.sin(Math.min(1, t * 1.25) * Math.PI * 0.55) * (t > 0.85 ? 0.9 : 1)), x0 = Math.round(188 - hw), x1 = Math.round(188 + hw); for (let x = x0; x < x1; x++) { const u = (x - x0) / (x1 - x0); img.px(x, 130 + j, I[cl(2 + (u > 0.75 ? 2 : u > 0.5 ? 1 : u < 0.18 ? -1 : 0) + (j === 0 ? 1 : 0) - (j > 17 ? 1 : 0), 0, 5)]); } }
  for (let x = 174; x < 203; x++) { img.px(x, 129, I[x > 188 ? 5 : 3]); } for (let x = 178; x < 199; x++) img.px(x, 128, DP[x > 190 ? 3 : 1]);
  for (const x of [176, 199]) { bar(img, x, 134, 3, 3, 4); } for (let a = 0; a < 18; a++) { const t = a / 17 * Math.PI; img.px(Math.round(188 - Math.cos(t) * 12), Math.round(128 - Math.sin(t) * 10), I[3]); }
  rust(img, 184, 138, 8); rust(img, 192, 134, 6);
  // the crucible stand at the far right: a firebrick pedestal and a clay crucible
  bricks(img, 204, 140, 14, 14, { ch: 4, bw: 7, seed: 5, R: HL, b: 2, M: BK, mb: 2, blister: false }); bar(img, 203, 139, 16, 2, 3); crucible(img, 211, 139, 14, 18, { crack: true });
  // a slag spoon hung on two hooks on the slab's right face
  for (const y of [86, 112]) { rod(img, 148, y, 152, y, I, 3, 2); } cylV(img, 150, 70, 3, 52, WD, 3, { grain: true, seed: 2 }); for (let j = 0; j < 6; j++) for (let i = 0; i < 10; i++) { const hw = j < 1 ? 5 : 5 - j * 0.5; if (Math.abs(i - 4.5) > hw) continue; img.px(146 + i, 64 + j, j === 0 ? I[5] : j === 1 ? DP[2] : I[cl(2 + (i > 6 ? 1 : 0), 0, 5)]); }
  rim(img, 44, 34, 120, 112);
  return [[96, 132], [114, 132], [194, 133], [211, 125]]; });

const castingFloor = () => mk(228, 106, (img) => {
  // the casting-house wall with its side door at the left
  wallPanel(img, 2, 2, 224, 104, { seed: 8 });
  doorFrame(img, 22, 106, { iron: true });
  // a high louvred vent above the door and a lamp bracket right of it
  for (let k = 0; k < 3; k++) for (let i = 0; i < 24; i++) { img.px(22 + 9 + i, 6 + k * 4, I[3]); img.px(22 + 9 + i, 7 + k * 4, I[1]); }
  // the iron grating in the floor in front of the casting stands: ribbed plate with dark runnels between
  box(img, 92, 98, 130, 6, I, 2, { hi: 1 }); for (let x = 96; x < 220; x += 6) for (let j = 0; j < 3; j++) { img.px(x, 99 + j, DP[0]); img.px(x + 1, 99 + j, DP[0]); } rim(img, 92, 98, 130, 6, true, false);
  // four crucibles on low iron stands with firebrick feet
  for (const [cx, h] of [[106, 18], [136, 20], [166, 16], [196, 19]]) { bricks(img, cx - 8, 84, 16, 14, { ch: 4, bw: 8, seed: cx, R: HL, b: 2, M: BK, mb: 2, blister: false }); bar(img, cx - 9, 83, 18, 2, 3); crucible(img, cx, 83, 14, h, { crack: cx === 136 }); }
  // tongs hung from an iron post at the left of the row and a long ladle leant on a stand at the right end
  cylV(img, 80, 40, 4, 58, I, 3); box(img, 76, 96, 12, 2, I, 2, { hi: 1 }); rod(img, 82, 44, 90, 44, I, 3, 2); tongs(img, 90, 46, 30);
  box(img, 214, 70, 4, 30, I, 3, { hi: 1 }); rod(img, 216, 74, 222, 74, I, 3, 2); ladle(img, 220, 76, 18);
  return [[106, 70], [136, 66], [166, 72], [196, 68]]; });

const forgeBay = () => mk(228, 126, (img) => {
  wallPanel(img, 2, 2, 224, 124, { seed: 14 });
  // the door at the left: 72 x 42 opening, jambs 7, brick lintel 10, stoops outside the jambs
  doorFrame(img, 22, 126, {});
  // a barred window between the door and the bay: 26 wide, 34 tall, sill 44
  bricks(img, 90, 34, 40, 52, { ch: 7, bw: 14, seed: 21, b: 3, rim: false }); for (let j = 0; j < 22; j++) for (let i = 0; i < 26; i++) { const v = j / 22; img.px(97 + i, 42 + j, v < 0.3 ? DP[0] : v < 0.62 ? EA[0] : CP[0]); } for (let i = 0; i < 8; i++) img.px(106 + i, 61, CP[1]);
  bricks(img, 97, 64, 26, 12, { ch: 6, bw: 10, seed: 6, b: 1, rim: false }); for (const x of [100, 108, 116]) bar(img, x, 42, 3, 36, 3); box(img, 94, 78, 32, 5, I, 2, { hi: 1 }); box(img, 94, 36, 32, 5, I, 3, { hi: 1 });
  // the bay: recessed, a darker back wall, an iron beam over it, a clinker pier at each side
  box(img, 140, 18, 84, 5, I, 3, { hi: 1 }); bricks(img, 140, 23, 84, 99, { ch: 7, bw: 15, seed: 30, b: 1, rim: false }); for (let j = 23; j < 100; j++) for (let i = 140; i < 224; i++) if (img.a(i, j) && (i < 143 || j < 28)) img.px(i, j, DP[1]);
  soot(img, 142, 24, 80, 30, DP[0]);
  slagBlocks(img, 140, 118, 84, 8, { ch: 8, bw: 24, seed: 5, rim: false });
  // the hearth: a brick bed at 32 with a dark firebox top, a flat iron hood over it with its lowest edge at 90, a pipe up into the beam
  bricks(img, 160, 94, 60, 24, { ch: 6, bw: 12, seed: 15 }); box(img, 156, 90, 68, 5, I, 3, { hi: 1 }); for (let i = 162; i < 218; i++) img.px(i, 91, DP[0]); for (const x of [176, 192, 206]) { img.px(x, 93, FL[0]); img.px(x + 1, 93, CP[1]); }
  hood(img, 188, 36, 72, 14, 23, {}); for (let j = 36; j < 38; j++) for (let i = 152; i < 224; i++) img.px(i, j, I[i > 188 ? 4 : 2]);
  rod(img, 152, 38, 152, 60, I, 3, 2); rod(img, 220, 38, 220, 60, I, 3, 2);
  // the bellows beside the hearth on the left of the bay, an iron nozzle into the hearth's side
  box(img, 146, 84, 12, 5, WD, 4, { hi: 1 }); box(img, 146, 98, 12, 5, WD, 2); for (let j = 89; j < 98; j++) for (let i = 146; i < 158; i++) img.px(i, j, BK[(i - 146) % 6 < 2 ? 0 : 2]); bar(img, 145, 86, 2, 16, 3);
  // the anvil (face at 34 over the floor) on a slag-block plinth, a quench tub at the far right
  anvil(img, 178, 118, 34); rust(img, 168, 96, 0);
  barrel(img, 208, 96, 24, 22, { R: WD, b: 2, hoops: [1, 8, 17], seed: 6 }); for (let j = 0; j < 3; j++) for (let i = 197; i < 219; i++) img.px(i, 94 + j, WT[j === 0 ? 2 : 1]); for (let i = 201; i < 207; i++) img.px(i, 94, MS[1]);
  rim(img, 2, 2, 224, 124);
  return [[188, 94], [176, 93]]; });

const bellowsHouse = () => mk(204, 118, (img) => {
  wallPanel(img, 2, 2, 200, 116, { seed: 22 });
  // the nozzle pipe into the wall on the left, the frame, and the great bellows (two boards, pleated leather)
  box(img, 8, 82, 24, 8, I, 3, { hi: 1 }); bar(img, 14, 80, 4, 12, 4); bar(img, 26, 80, 4, 12, 4);
  for (const x of [26, 124]) { cylV(img, x, 52, 8, 66, WD, 2, { grain: true, seed: x }); } bar(img, 24, 70, 12, 3, 3); bar(img, 122, 70, 12, 3, 3);
  box(img, 26, 96, 106, 6, WD, 3, { hi: 1 }); box(img, 26, 114, 106, 4, WD, 2);
  box(img, 32, 62, 92, 7, WD, 4, { hi: 1 }); box(img, 32, 90, 92, 7, WD, 3, { hi: 1 });
  for (let j = 69; j < 90; j++) for (let i = 32; i < 124; i++) { const p = (i - 32) % 10, t = p === 0 ? 0 : p < 3 ? 3 : p < 6 ? 2 : p < 8 ? 2 : 1; img.px(i, j, BK[cl(t - (j > 84 ? 1 : 0), 0, 4)]); }
  for (let i = 32; i < 124; i += 10) for (let j = 69; j < 90; j++) img.px(i, j, BK[0]); for (const x of [38, 76, 112]) { bar(img, x, 62, 3, 7, 3); bar(img, x, 90, 3, 7, 3); }
  // the lever: an oak beam on a post at the right, a pull rod down to the top board, an iron counterweight hung from its far end
  box(img, 146, 60, 10, 58, WD, 2, { hi: 1 }); bar(img, 144, 60, 14, 3, 3); bar(img, 144, 90, 14, 3, 3); box(img, 128, 38, 70, 7, WD, 3, { hi: 2 }); bar(img, 148, 36, 6, 3, 4); rod(img, 40, 40, 40, 61, I, 3, 2); rod(img, 40, 40, 128, 40, WD, 3, 3);
  chainDrop(img, 192, 46, 70, { s: 7, sp: 5 }); box(img, 184, 70, 16, 18, I, 2, { hi: 1 }); for (let j = 74; j < 84; j++) img.px(190, j, I[1]); rust(img, 186, 72, 8); hook(img, 192, 44);
  // a stool at the left in front, and a caged lamp on a bracket over the bellows: bottom edge at 90 over the floor
  box(img, 56, 98, 20, 4, WD, 3, { hi: 1 }); for (const x of [58, 71]) cylV(img, x, 102, 4, 16, WD, 2);
  const fl = lampBracket(img, 90, 6, {});
  rim(img, 2, 2, 200, 116);
  return [fl]; });

export const ITEMS = [
  lg('lg_smelter_furnace', 'The great furnace set: a clinker slab with an arched firebrick mouth (dark red-brown, 48 x 50), iron hoops and tie rods, a stack neck, a tuyere fed by a timber-framed bellows, a tapping spout stepping down over a slag pot, a crucible stand and a slag spoon on hooks; slag apron at the foot (flames)', 'floor', smelter),
  lg('lg_casting_floor', 'The casting floor: a casting-house wall with its side door (72 x 42, iron lintel, stoops outside the jambs) and four clay crucibles on firebrick feet over an iron grating, tongs hung from a post and a ladle on a stand (flames)', 'floor', castingFloor),
  lg('lg_forge_bay', 'The forge bay: a workshop front with its door (72 x 42), a barred ember-lit window and an open bay: flat iron hood (lowest edge 90), brick hearth bed, bellows, an anvil of forged iron on a slag plinth (face 34) and a quench tub (flames)', 'floor', forgeBay),
  lg('lg_bellows_house', 'The bellows-house: a great bellows of two oak boards and pleated leather on a timber frame, an oak lever on a post with an iron counterweight on a chain, a stool and a caged wall lamp (flames)', 'floor', bellowsHouse),
];
