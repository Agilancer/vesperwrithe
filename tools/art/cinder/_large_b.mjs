// Cinder large B: yards and the stack.
//  lg_coal_wagon_yard 230x118 a coal heap with a shovel, a brick hopper with a stepped iron spout, a coal wagon (bed 32, sides 52, load to ~60, wheels 40) and a cast lamp post (flames)
//  lg_trough_set      226x132 a wall with a long cast-iron cooling trough (rim 24), a hand pump, a quench tub, hung tongs and a ribbed fire basket on a bracket (flames)
//  lg_ash_yard        230x114 ash drifts banked against a brick wall with a half-bricked window, two sieve frames, a barrow and sacks
//  lg_stack_foot      196x222 a tapered banded smelter stack with iron hoops, a corbelled cap, a door in its base (72 x 42, stoops outside), a flue run from a smoke box and a lamp (flames)
import { Img, mk, lg, put, box, cylV, cylH, bar, rod, rim, bricks, slagBlocks, heap, rust, soot, cage, basket, chainDrop, hook, wheel, oak, charPlanks, sack, barrel, crucible, drift, water, tongs, ladle, link,
  shade, wallPanel, doorFrame, anvil, hood, lampBracket, sieve, H, idx, cl, DP, EA, BK, I, WD, ST, HL, FL, CP, SK, WT, MS, CL } from './_large_kit.mjs';
import { handPump } from './_scenery_c.mjs';
import { quenchTub } from './_scenery_b.mjs';
import { ashBarrow, ashSacks } from './_scenery_d.mjs';
import { basketBracket, windowBricked } from './_scenery_e.mjs';

const COAL = [DP[0], DP[1], DP[2], DP[3], I[2], I[3]];

const wagonYard = () => mk(230, 118, (img) => {
  const fl = [];
  // the coal heap with a shovel stuck in it
  heap(img, 0, 118, 48, 46, COAL, 2, { cs: 4, seed: 5, prof: (u) => Math.pow(Math.sin(Math.pow(u, 0.9) * Math.PI), 0.8) });
  for (let t = 0; t < 46; t++) { const x = 26 + Math.round(t * 22 / 46); img.px(x, 90 - t, WD[3]); img.px(x + 1, 90 - t, WD[4]); } for (let j = 0; j < 8; j++) for (let i = 0; i < 9; i++) { if (j < 2 && (i < 1 || i > 7)) continue; img.px(22 + i, 90 + j, I[cl(2 + (i > 6 ? 2 : 0) + (j === 0 ? 1 : 0), 0, 5)]); }
  // the hopper: a brick bin with iron straps and a cap beam, a sliding hatch, a stepped iron spout
  bricks(img, 52, 30, 28, 88, { ch: 7, bw: 14, seed: 41 }); box(img, 49, 26, 34, 5, I, 3, { hi: 1 }); for (const y of [50, 92]) box(img, 50, y, 32, 4, I, 3, { hi: 1 });
  box(img, 58, 68, 16, 12, I, 2, { hi: 1 }); bar(img, 64, 80, 4, 6, 4); img.px(66, 86, I[5]);
  for (const [x0, x1, y] of [[80, 90, 60], [90, 100, 64], [100, 112, 68]]) { box(img, x0, y, x1 - x0, 5, I, 3, { hi: 1 }); for (let i = x0 + 1; i < x1 - 1; i++) img.px(i, y + 1, DP[1]); }
  rod(img, 82, 63, 78, 78, I, 3, 2); rust(img, 56, 55, 8);
  // the coal wagon: a low oak box (bed 22, sides to 36) with iron straps, heaped load, two spoked wheels of 30, a draw pole and a prop at the left end
  heap(img, 108, 82, 108, 18, COAL, 2, { cs: 4, seed: 9, prof: (u) => Math.pow(Math.sin(u * Math.PI), 0.55) });
  for (let j = 0; j < 14; j++) for (let i = 0; i < 114; i++) { const p = j % 5; let t = 3 - (p === 4 ? 2 : 0) + (p === 0 ? 1 : 0); if (H(i >> 4, j >> 2, 3) > 0.8) t -= 1; if (j === 0) t += 1; img.px(104 + i, 82 + j, idx(WD, t)); }
  for (let j = 0; j < 14; j++) { img.px(104, 82 + j, WD[1]); img.px(217, 82 + j, WD[2]); }
  for (const x of [112, 140, 168, 196, 212]) bar(img, x, 80, 4, 18, 3); bar(img, 102, 80, 118, 2, 4); bar(img, 102, 95, 118, 2, 2);
  bar(img, 118, 98, 100, 3, 2); for (const cx of [132, 200]) { wheel(img, cx, 103, 15, { n: 8, R: WD, b: 3, rt: 3 }); }
  rod(img, 106, 96, 90, 106, WD, 3, 3); bar(img, 88, 104, 4, 4, 4); rod(img, 96, 106, 96, 117, WD, 2, 3); box(img, 92, 116, 10, 2, I, 2);
  rust(img, 150, 84, 7); rust(img, 180, 86, 6);
  // a cast lamp post at the right: the lantern hangs over the load, bottom edge at 90 over the floor
  box(img, 219, 112, 9, 6, I, 2, { hi: 1 }); cylV(img, 221, 8, 5, 104, I, 3); for (const y of [40, 80]) bar(img, 219, y, 9, 3, 4);
  rod(img, 222, 10, 212, 7, I, 3, 2); fl.push(cage(img, 210, 8, 10, 18));
  return fl; });

const troughScene = (img, fl) => {
  wallPanel(img, 2, 2, 222, 130, { seed: 33, cap: false });
  // the long cast-iron cooling trough: ribbed flanged plates on two brick piers, water showing over the front lip; rim 24 over the floor, 82 long
  bricks(img, 18, 112, 10, 20, { ch: 4, bw: 7, seed: 5, rim: false }); bricks(img, 90, 112, 10, 20, { ch: 4, bw: 7, seed: 6 });
  for (let j = 0; j < 4; j++) for (let i = 0; i < 84; i++) img.px(18 + i, 108 + j, WT[j < 2 ? 2 : 1]); water(img, 19, 108, 82, 2, 4);
  for (let j = 0; j < 20; j++) for (let i = 0; i < 86; i++) { const p = i % 28; let t = 2 + (j < 2 ? 2 : j < 3 ? 1 : 0) - (j > 17 ? 1 : 0); if (p === 0 || p === 27) t += 1; if (p === 1) t -= 1; img.px(17 + i, 111 + j, I[cl(t, 0, 5)]); }
  for (const x of [17, 45, 73, 101]) bar(img, x, 110, 3, 21, 4); box(img, 12, 112, 6, 5, I, 3, { hi: 1 }); for (let j = 117; j < 128; j++) img.px(13, j, j % 9 > 6 ? MS[0] : WT[2]);
  rust(img, 30, 112, 8); rust(img, 60, 114, 7); rust(img, 88, 111, 6);
  // the pump, the quench tub with a stave ladle
  put(img, handPump(), 118, 78, fl); put(img, quenchTub(), 172, 94, fl);
  // tongs hung from a wall hook with the lowest edge at 94
  rod(img, 52, 12, 56, 12, I, 3, 2); box(img, 46, 8, 6, 10, I, 3, { hi: 1 }); img.px(55, 13, I[4]); tongs(img, 56, 14, 24);
  shade(img, 4, 96, 112, 34, 1); for (let y = 6; y < 52; y++) { const hw = 9 + (52 - y) * 0.45; shade(img, Math.round(150 - hw), y, Math.round(hw * 2), 1, 1); }
  rim(img, 2, 2, 222, 130);
};
const troughSet = () => mk(226, 138, (img) => {
  const fl = [], sc = new Img(226, 132); troughScene(sc, fl); img.blit(sc, 0, 6);
  for (const f of fl) f[1] += 6;
  bricks(img, 2, 8, 222, 2, { ch: 2, bw: 15, seed: 33 }); box(img, 1, 2, 224, 5, I, 3, { hi: 1 }); for (let i = 6; i < 220; i += 24) { img.px(i, 4, I[5]); img.px(i + 1, 4, I[4]); }
  // a ribbed fire basket on its braced bracket high on the wall: bracket foot at 90, flame at ~124
  put(img, basketBracket(), 132, 2, fl);
  return fl; });

const ashYard = () => mk(230, 114, (img) => {
  const fl = [];
  wallPanel(img, 2, 2, 224, 112, { seed: 47, cap: true });
  put(img, windowBricked(), 28, 22, fl); put(img, windowBricked(), 150, 22, fl);
  // a long ash drift banked against the foot of the wall, higher at the left, with a smaller one by the sacks
  for (let i = 2; i < 226; i++) { const u = i / 230, h = Math.round(9 + 8 * Math.exp(-(((i - 20) / 26) ** 2)) + 6 * Math.exp(-(((i - 168) / 30) ** 2)) + 2 * Math.sin(i / 9)); for (let j = 0; j < h; j++) { const y = 114 - h + j; let t = 3 + (j === 0 ? 1 : 0) - (j > h - 3 ? 1 : 0); if (j < 2 && (i >> 3) % 3 === 0) t += 0; if (((i >> 2) + (j >> 1)) % 6 === 0 && j > 2) t -= 1; img.px(i, y, BK[cl(t, 0, 4)]); } img.px(i, 114 - h, ST[3]); }
  sieve(img, 18, 114, 40, 26, { leg: 22 }); sieve(img, 66, 114, 32, 22, { leg: 18 });
  for (let k = 0; k < 6; k++) { const x = 24 + k * 5; for (let j = 0; j < 6 - (k % 3); j++) img.px(x, 70 + j, BK[4]); }
  put(img, ashBarrow(), 96, 74, fl); put(img, ashSacks(), 168, 76, fl);
  // a pail of ash and a scoop at the left of the sacks
  rim(img, 2, 2, 224, 112);
  return fl; });

const stackFoot = () => mk(198, 222, (img) => {
  const fl = [];
  const cx = 120, w = (y) => 84 + (y - 14) * (144 - 84) / (222 - 14);
  bricks(img, cx - 74, 14, 148, 208, { ch: 8, bw: 16, seed: 11, rim: false });
  for (let y = 14; y < 222; y++) { const hw = w(y) / 2, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); for (let x = cx - 74; x < x0; x++) img.px(x, y, 0); for (let x = x1; x < cx + 74; x++) img.px(x, y, 0); if (y > 16) img.px(x1 - 1, y, ST[3]); }
  // banding by value: a lit right third, a shaded left third (a round stack seen square)
  for (let y = 14; y < 222; y++) { const hw = w(y) / 2, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw); for (let x = x0; x < x0 + 10; x++) if (img.a(x, y) && H(x, y >> 3, 3) > 0.3) img.px(x, y, DP[1]); for (let x = x1 - 12; x < x1 - 1; x++) if (img.a(x, y) && ((x + (y >> 3)) & 3) !== 0) { const c = img.get(x, y); void c; } }
  // iron hoops every 28
  for (let y = 40; y < 205; y += 28) { const hw = w(y) / 2, x0 = Math.round(cx - hw) - 3, x1 = Math.round(cx + hw) + 3; box(img, x0, y, x1 - x0, 5, I, 3, { hi: 1 }); for (let x = x0 + 6; x < x1 - 4; x += 20) { img.px(x, y + 2, I[5]); img.px(x + 1, y + 2, I[4]); } box(img, x1 - 9, y - 2, 8, 9, I, 4, { hi: 1 }); }
  // the corbelled cap: two overhanging courses, a dark mouth
  box(img, cx - 54, 8, 108, 6, I, 3, { hi: 1 }); box(img, cx - 58, 3, 116, 6, EA, 3, { hi: 1 }); for (let x = cx - 56; x < cx + 56; x += 15) { img.px(x, 6, EA[1]); img.px(x + 1, 6, EA[1]); } for (let i = 0; i < 110; i++) img.px(cx - 55 + i, 2, DP[0]);
  shade(img, cx - 60, 14, 120, 40, 2); shade(img, cx - 64, 54, 128, 50, 1);
  for (let y = 14; y < 222; y++) { const hw = w(y) / 2, x0 = Math.round(cx - hw); shade(img, x0, y, 12, 1, 1); }
  // the plinth, broken by the doorway: slag blocks left and right of the door and its stoops
  slagBlocks(img, cx - 76, 208, 40, 14, { ch: 14, bw: 20, seed: 4, rim: false }); slagBlocks(img, cx + 36, 208, 40, 14, { ch: 14, bw: 20, seed: 5 });
  doorFrame(img, cx - 21, 222, { iron: true });
  // the lamp on a bracket right of the door: cage bottom 90 over the floor
  fl.push(lampBracket(img, cx + 42, 109));
  // the flue run: a cast smoke box, a collared riser, a horizontal run into the stack, a stay rod
  box(img, 2, 198, 28, 24, I, 2, { hi: 1 }); box(img, 8, 204, 12, 12, DP, 1, { hi: 1 }); img.px(18, 210, I[5]); bar(img, 2, 210, 28, 1, 3); rim(img, 2, 198, 28, 24);
  cylV(img, 10, 104, 11, 96, I, 3); for (const y of [128, 160, 186]) bar(img, 9, y, 13, 2, 4);
  box(img, 8, 98, 15, 14, I, 3, { hi: 1 }); cylH(img, 20, 100, 48, 10, I, 3); for (const x of [34, 54]) bar(img, x, 98, 3, 14, 4);
  rod(img, 22, 150, 72, 124, I, 3, 2); rust(img, 12, 140, 8); rust(img, 40, 102, 5);
  // a drift of ash at the foot, left
  for (let i = 30; i < 70; i++) { const h = Math.round(7 * Math.sin((i - 30) / 40 * Math.PI) ** 0.8); for (let j = 0; j < h; j++) img.px(i, 222 - h + j, BK[cl(3 + (j === 0 ? 1 : 0) - (j > h - 2 ? 1 : 0), 0, 4)]); }
  return fl; });

export const ITEMS = [
  lg('lg_coal_wagon_yard', 'The coal wagon yard: a coal heap with a shovel in it, a brick hopper with a stepped iron spout over a coal wagon (oak box, bed 22, rail 36, load heaped to ~48, two spoked wheels of 30) and a cast lamp post whose lantern hangs over the load at 90 (flames)', 'floor', wagonYard),
  lg('lg_trough_set', 'The cooling-trough set: a long cast-iron trough (rim 24, ribbed flanged plates, water over the lip) on brick piers, a hand pump, a quench tub, tongs hung from a hook (lowest 94) and a ribbed fire basket on a braced bracket high on the wall, bracket foot 90 (flames)', 'floor', troughSet),
  lg('lg_ash_yard', 'The ash yard: ash banked in drifts against a clinker wall with two half-bricked windows, two sieve frames on trestle legs, an ash barrow and grey sacks', 'floor', ashYard),
  lg('lg_stack_foot', "The great stack's foot: a tapered banded stack with iron hoops and a corbelled cap, a door in its base (72 x 42, iron lintel, stoops outside the jambs), a smoke box with a collared riser and a flue run, a stay rod and a caged lamp at 90 (flames)", 'floor', stackFoot),
];
