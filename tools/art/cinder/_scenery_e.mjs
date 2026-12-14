// Cinder scenery E: wall pieces 1 to 20 (lowest edges in brackets are the ANCHORED foot height over the floor; default mount is 48).
//  sc_w_window_bricked 38x50 half-bricked barred window, dim ember pane [40] | sc_w_slit_trio   three splayed slits in a brick panel [40]
//  sc_w_oculus         a barred round light in a brick ring [60]             | sc_w_furnace_mouth a firebrick-arched furnace mouth with a slag apron (flames) [0]
//  sc_w_tuyere         an iron flange, pipe stub and clay nozzle at 28 (flames) [20] | sc_w_wall_bellows  a flat bellows bag and boards, centre 40 [27]
//  sc_w_sign_bell      cut-iron bell sign on a scroll bracket, bottom 92 [92]  | sc_w_lintel_board a painted fascia board, bottom 96 [96]
//  sc_w_hook_scoop     an iron wall hook holding a long coal scoop [30]       | sc_w_flue_hood    a sheet-iron hood over a door, bottom 90, pipe up [90]
//  sc_w_cage_lamp      a caged wall lamp on an arm, bottom 90 (flames) [90]   | sc_w_basket_bracket a ribbed fire basket on a braced bracket, flame ~102 (flames) [68]
//  sc_w_ring_chain     a leaded iron ring and a heavy chain to 24 [24]        | sc_w_iron_patch   a nailed sheet-iron patch on brick, rusted [40]
//  sc_w_drain_spout    a cast spout with a long wet streak [12]               | sc_w_chimney_breast a sooted breast with a small barred fire opening (flames) [0]
//  sc_w_sally_hole     a low bricked arch 30x28 with a scratched mark above [0] | sc_w_mark_plaque an iron plate with a ring-and-bar mark [56]
//  sc_w_tally_board    a slate soot-board in an oak frame with chalk tallies [52] | sc_w_louvre_vent a louvred iron vent [80]
import { shade, mk, item, lifted, box, cylV, cylH, bar, rod, rim, bricks, slagBlocks, heap, rust, soot, cage, basket, chainDrop, link, hook, wheel, oak,
  H, idx, cl, DP, EA, BK, I, WD, ST, HL, FL, CP, SK, WT, MS, CL, BZ } from './_scenery_kit.mjs';

// the dim ember pane: banded dark red-brown, never bright
function ember(img, x, y, w, h, lit = true) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const v = j / h; let c = v < 0.3 ? DP[0] : v < 0.62 ? EA[0] : CP[0]; if (lit && v > 0.8 && i > w * 0.3 && i < w * 0.7) c = CP[1]; img.px(x + i, y + j, c); } if (lit) { for (let i = 0; i < 3; i++) img.px(x + (w >> 1) - 1 + i, y + h - 2, FL[0]); } }
const barsV = (img, x, y, h, xs) => { for (const bx of xs) bar(img, bx, y, 3, h, 3); };

export const windowBricked = () => mk(40, 52, (img) => {
  bricks(img, 1, 1, 38, 50, { ch: 7, bw: 14, seed: 6, b: 3 });
  // opening 26 wide, 34 tall (sill 6 up from the bottom); recess shadow, iron lintel course above
  ember(img, 7, 9, 26, 22, true); for (let i = 7; i < 33; i++) { img.px(i, 9, DP[0]); img.px(i, 10, DP[0]); } for (let j = 9; j < 31; j++) { img.px(7, j, DP[0]); img.px(8, j, DP[1]); }
  // the half-bricking: new brick infill, set back, lower half of the opening
  bricks(img, 7, 31, 26, 13, { ch: 6, bw: 10, seed: 13, b: 1, rim: false }); for (let i = 7; i < 33; i++) { img.px(i, 31, DP[0]); img.px(i, 32, DP[1]); } for (let j = 31; j < 44; j++) { img.px(7, j, DP[0]); img.px(8, j, DP[1]); }
  barsV(img, 0, 0, 0, []); for (const bx of [10, 18, 26]) { bar(img, bx, 9, 3, 36, 3); } bar(img, 7, 20, 26, 2, 3);
  box(img, 3, 45, 34, 5, I, 2, { hi: 1 }); box(img, 2, 8, 36, 1, I, 3);
  rust(img, 12, 22, 6); shade(img, 5, 1, 30, 6, 1);
  rim(img, 1, 1, 38, 50); return []; });

const slitTrio = () => mk(38, 44, (img) => {
  bricks(img, 1, 1, 36, 42, { ch: 7, bw: 13, seed: 8 });
  for (const [x, lit] of [[6, false], [16, true], [26, false]]) { for (let j = 0; j < 28; j++) for (let i = 0; i < 7; i++) { const splay = i < 1 || i > 5; img.px(x + i, 8 + j, splay ? EA[2] : (lit && j > 14 && j < 24 ? CP[0] : DP[0])); } for (let i = 0; i < 7; i++) img.px(x + i, 8, DP[0]); if (lit) for (let j = 21; j < 24; j++) { img.px(x + 3, 8 + j, CP[1]); img.px(x + 4, 8 + j, CP[1]); } }
  for (const x of [5, 15, 25]) { for (let i = 0; i < 9; i++) img.px(x + i, 36, BK[3]); }
  shade(img, 4, 36, 30, 6, 1); rim(img, 1, 1, 36, 42); return []; });

const oculus = () => mk(34, 34, (img) => {
  const cx = 17, cy = 17;
  for (let y = 0; y < 34; y++) for (let x = 0; x < 34; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > 16.5) continue; if (d > 9.5) { const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), k = Math.floor((a + Math.PI) / (Math.PI * 2) * 16), joint = Math.abs(((a + Math.PI) / (Math.PI * 2) * 16) - Math.round((a + Math.PI) / (Math.PI * 2) * 16)) < 0.07; img.px(x, y, joint ? BK[3] : EA[cl(2 + (H(k, 2, 5) > 0.6 ? 1 : H(k, 2, 5) < 0.3 ? -1 : 0) + (x + 0.5 - cx - (y + 0.5 - cy) > 6 ? 1 : 0), 0, 5)]); } else if (d > 8.2) img.px(x, y, I[cl(2 + (x > cx ? 1 : 0) - (y > cy + 2 ? 1 : 0), 0, 5)]); else img.px(x, y, d < 5 && y > cy + 1 ? CP[0] : DP[0]); }
  bar(img, 8, 16, 18, 2, 3); bar(img, 16, 8, 2, 18, 3); img.px(17, 17, I[5]);
  for (let y = 0; y < 34; y++) { for (let x = 33; x >= 0; x--) if (img.a(x, y)) { img.px(x, y, ST[3]); break; } }
  return []; });

const furnaceMouth = () => mk(62, 68, (img) => {
  // the slab: clinker brick under an iron lintel beam, a cast-slag apron at the foot
  bricks(img, 1, 6, 60, 52, { ch: 7, bw: 15, seed: 3 });
  box(img, 0, 2, 62, 5, I, 3, { hi: 1 }); for (let x = 5; x < 58; x += 17) { img.px(x, 4, I[5]); img.px(x + 1, 4, I[4]); }
  slagBlocks(img, 0, 58, 62, 8, { ch: 8, bw: 20, seed: 4 }); for (let i = 0; i < 62; i++) img.px(i, 58, ST[3]);
  // the mouth: arch top (rx 22, ry 12 about (31, 30)), straight sides to the hearth at y 56, firebrick ring 5 thick
  const cx = 31, cy = 30, inside = (x, y, rx, ry) => (y >= cy ? Math.abs(x + 0.5 - cx) <= rx : ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1);
  for (let y = 8; y < 58; y++) for (let x = 0; x < 62; x++) { const inn = inside(x, y, 22, 12), out = inside(x, y, 27, 17); if (inn) { const ix = x - 9, iy = y - 18, h = 56 - 18; let c = iy < 6 ? DP[0] : iy < 20 ? EA[0] : CP[0]; if (y > 51 && x > 17 && x < 46) c = CP[1]; if (x < 12) c = DP[0]; if (x > 49) c = CP[0]; void ix; void h; img.px(x, y, c); }
    else if (out && y < 57) { const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), sec = Math.floor((a + Math.PI) / (Math.PI * 2) * 30), frac = ((a + Math.PI) / (Math.PI * 2) * 30) % 1; const arc = y < cy; let t = 3 + (H(sec, 1, 3) > 0.6 ? 1 : H(sec, 1, 3) < 0.25 ? -1 : 0) + (x > cx + 12 ? 1 : 0); let c = HL[cl(t, 0, 7)]; if (arc && (frac < 0.12)) c = HL[1]; if (!arc && ((y - cy) % 8 === 7)) c = HL[1]; img.px(x, y, c); } }
  // heat-glazed hearth embers: groups of two or three dull points
  for (const [x, y] of [[20, 54], [32, 55], [40, 53]]) { img.px(x, y, FL[0]); img.px(x + 1, y, FL[0]); img.px(x + 2, y, CP[2]); }
  shade(img, 5, 8, 52, 8, 1); rim(img, 1, 6, 60, 52);
  return [[24, 48], [38, 48]]; });

const tuyere = () => mk(30, 26, (img) => {
  // an iron flange plate leaded into the wall, a pipe stub with a collar, a clay nozzle with a dark hole
  box(img, 2, 2, 8, 22, I, 3, { hi: 1 }); for (const y of [5, 19]) { img.px(4, y, I[5]); img.px(5, y, I[4]); }
  box(img, 10, 7, 10, 12, I, 3, { hi: 1 }); bar(img, 14, 5, 3, 16, 4);
  for (let j = 0; j < 10; j++) for (let i = 0; i < 9; i++) { const hw = 5 - i * 0.28; if (Math.abs(j - 4.5) > hw) continue; img.px(20 + i, 8 + j, HL[cl(3 + (j < 3 ? 1 : 0) - (j > 6 ? 1 : 0) + (i > 5 ? 0 : 0), 0, 7)]); }
  for (let j = 0; j < 4; j++) img.px(28, 11 + j, j === 1 || j === 2 ? CP[1] : DP[0]); img.px(28, 12, FL[0]); soot(img, 22, 8, 7, 3, DP[1]);
  rust(img, 12, 8, 6); return [[28, 13]]; });

const wallBellows = () => mk(56, 30, (img) => {
  // two oak boards hinged at the left, leather between in pleats, a nozzle pipe into the wall at the left, a handle ring at the right
  box(img, 6, 2, 40, 4, WD, 3, { hi: 2 }); box(img, 6, 22, 40, 4, WD, 2, { hi: 1 });
  for (let j = 6; j < 22; j++) for (let i = 6; i < 46; i++) { const p = (i - 6) % 8, t = p === 0 ? 0 : p < 3 ? 3 : p < 5 ? 2 : 1; img.px(i, j, BK[cl(t + (j > 17 ? -1 : 0) + (j < 8 ? 0 : 0), 0, 4)]); }
  for (let i = 6; i < 46; i += 8) for (let j = 6; j < 22; j++) img.px(i, j, BK[0]);
  box(img, 0, 11, 8, 6, I, 3, { hi: 1 }); bar(img, 4, 9, 3, 10, 4);
  box(img, 44, 4, 6, 20, WD, 2, { hi: 1 }); bar(img, 44, 2, 7, 3, 3); rod(img, 49, 8, 53, 8, I, 3, 2); chainDrop(img, 53, 10, 28, { s: 6, sp: 4 });
  rust(img, 8, 22, 4);
  return []; });

const signBell = () => mk(44, 46, (img) => {
  // a scroll bracket: an iron arm from a wall plate, a curl at the end, two short chains to a cut-iron plate with a bell cut out of it
  box(img, 1, 3, 4, 18, I, 3, { hi: 1 }); rod(img, 5, 5, 36, 5, I, 3, 2); rod(img, 5, 18, 30, 6, I, 3, 2); for (let i = 0; i < 3; i++) { img.px(36 + i, 4, I[3]); img.px(38, 5 + i, I[3]); } img.px(37, 8, I[2]);
  for (const x of [14, 30]) { chainDrop(img, x, 7, 15, { s: 5, sp: 3.5 }); }
  const px0 = 9, py0 = 15, W = 28, Hh = 24;
  for (let j = 0; j < Hh; j++) for (let i = 0; i < W; i++) { const cx = Math.abs(i - (W - 1) / 2), cut = (j > 3 && j < 19 && cx < 2 + (j - 3) * 0.55 && j < 18 && cx < 8) || (j >= 18 && j < 20 && cx < 8) || (j >= 20 && j < 22 && cx < 1.5);
    const bell = (() => { const t = (j - 3) / 15; if (j < 3 || j > 20) return false; const hw = j < 8 ? 3 + (j - 3) * 0.8 : 6.4 + (j - 8) * 0.5; return cx < hw && !(j > 17 && cx < 1 && false); })();
    if (bell) continue; void cut; img.px(px0 + i, py0 + j, I[cl(2 + (j === 0 ? 2 : 0) + (i === W - 1 ? 1 : 0) - (i === 0 || j === Hh - 1 ? 1 : 0), 0, 5)]); }
  for (let j = 18; j < 21; j++) for (let i = -1; i < 2; i++) img.px(px0 + 13 + i, py0 + 4 + j - 1, I[3]);
  rust(img, 10, 30, 6); return []; });

const lintelBoard = () => mk(72, 22, (img) => {
  oak(img, 2, 3, 68, 16, 2, { bw: 8, seed: 4 }); for (const i of [2, 3]) for (let j = 3; j < 19; j++) img.px(i, j, WD[1]);
  for (let i = 2; i < 70; i++) { img.px(i, 3, WD[4]); img.px(i, 18, WD[0]); }
  // painted marks in ash-white: a crucible and a row of bars, a ring
  for (let j = 0; j < 9; j++) { const hw = 5 - Math.floor(j / 3) * 0 - (j > 6 ? 2 : 0); for (let i = -hw; i < hw; i++) img.px(14 + i, 7 + j, i === -hw || i === hw - 1 || j === 0 ? ST[5] : WD[2]); }
  for (let i = 0; i < 5; i++) img.px(12 + i, 6, ST[4]);
  for (let k = 0; k < 6; k++) for (let j = 0; j < 8; j++) { img.px(30 + k * 5, 7 + j, ST[5]); img.px(31 + k * 5, 7 + j, ST[3]); } for (let i = 0; i < 28; i++) img.px(30 + i * 1, 15, ST[4]);
  for (let a = 0; a < 20; a++) img.px(Math.round(62 + Math.cos(a / 20 * Math.PI * 2) * 4), Math.round(11 + Math.sin(a / 20 * Math.PI * 2) * 4), ST[4]);
  for (const x of [5, 66]) { bar(img, x, 2, 3, 18, 3); img.px(x + 1, 6, I[5]); img.px(x + 1, 15, I[5]); } soot(img, 6, 3, 60, 4, WD[1]);
  return []; });

const hookScoop = () => mk(26, 40, (img) => {
  box(img, 2, 2, 8, 10, I, 3, { hi: 1 }); img.px(5, 5, I[5]); rod(img, 9, 6, 13, 6, I, 3, 2); img.px(14, 7, I[3]); img.px(14, 8, I[3]);
  for (let j = 0; j < 22; j++) { img.px(12, 9 + j, WD[3]); img.px(13, 9 + j, WD[4]); } for (let j = 0; j < 4; j++) img.px(11, 9 + j, I[3]);
  // the scoop: iron, a deep bowl with a rolled lip and a back
  for (let j = 0; j < 9; j++) for (let i = 0; i < 16; i++) { const e = i < 1 + (j > 6 ? 1 : 0) || i > 14; if (e && j > 1) continue; const hw = 8 - (j > 6 ? 2 : 0); if (Math.abs(i - 7.5) > hw) continue; img.px(5 + i, 30 + j, I[cl(2 + (j === 0 ? 2 : 0) + (i > 10 ? 1 : 0) - (j > 6 ? 1 : 0), 0, 5)]); }
  for (let i = 4; i < 20; i++) img.px(i, 29, I[4]); for (let j = 31; j < 34; j++) for (let i = 7; i < 18; i++) img.px(i, j, COAL(j, i));
  rust(img, 8, 32, 4); return []; });
const COAL = (j, i) => [DP[1], DP[2], DP[3]][(i + j) % 3 === 0 ? 2 : (i >> 1) % 2];

const flueHood = () => mk(56, 66, (img) => {
  // a sheet-iron hood, flat-fronted, its lower lip over the door at the bottom; a collar and pipe up; two iron stays to the wall
  const top = 22; for (let j = 0; j < 20; j++) { const t = j / 19, hw = 8 + 20 * t; for (let x = Math.round(28 - hw); x < Math.round(28 + hw); x++) { const u = (x - (28 - hw)) / (2 * hw); img.px(x, top + j, I[cl(2 + (u > 0.8 ? 2 : u > 0.5 ? 1 : u < 0.15 ? -1 : 0) + (j === 19 ? 1 : 0) - (j === 18 ? 0 : 0), 0, 5)]); } }
  for (let x = 0; x < 56; x++) { img.px(x, 42, I[x > 28 ? 4 : 2]); img.px(x, 43, I[1]); }
  box(img, 22, 14, 12, 8, I, 3, { hi: 1 }); cylV(img, 23, 2, 10, 14, I, 3); bar(img, 22, 12, 12, 2, 4); bar(img, 22, 5, 12, 2, 4);
  rod(img, 2, 43, 2, 50, I, 3, 2); rod(img, 52, 43, 52, 50, I, 3, 2); rust(img, 18, 30, 8);
  return []; });

export const cageLamp = () => mk(26, 34, (img) => {
  box(img, 1, 4, 5, 18, I, 3, { hi: 1 }); rod(img, 6, 7, 17, 7, I, 3, 2); rod(img, 6, 18, 14, 8, I, 3, 2); img.px(17, 8, I[3]);
  const fl = cage(img, 17, 9, 10, 18); return [fl]; });

export const basketBracket = () => mk(36, 46, (img) => {
  // an L bracket from a wall plate: a horizontal arm and a diagonal brace, the basket set on the arm's end
  box(img, 1, 16, 5, 30, I, 3, { hi: 1 }); bar(img, 6, 28, 22, 3, 3); rod(img, 6, 44, 24, 31, I, 3, 2); rod(img, 6, 36, 20, 31, I, 3, 1);
  const fl = basket(img, 19, 14, 18, 13); return [fl]; });

const ringChain = () => mk(22, 44, (img) => {
  bricks(img, 1, 1, 20, 14, { ch: 5, bw: 9, seed: 5, rim: false }); box(img, 5, 3, 12, 9, I, 3, { hi: 1 }); img.px(7, 5, I[5]); img.px(14, 9, I[1]);
  for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2, x = Math.round(11 + Math.cos(t) * 5), y = Math.round(13 + Math.sin(t) * 5); img.px(x, y, I[Math.cos(t) - Math.sin(t) > 0.4 ? 4 : Math.cos(t) < -0.3 ? 2 : 3]); }
  chainDrop(img, 11, 17, 43, { s: 8, sp: 5.5 }); rust(img, 5, 3, 4);
  return []; });

const ironPatch = () => mk(36, 30, (img) => {
  bricks(img, 1, 1, 34, 28, { ch: 7, bw: 13, seed: 4, rim: false });
  const P = [[5, 4], [30, 3], [32, 25], [4, 26]]; img.poly(P, (x, y) => I[cl(2 + (y < 7 ? 1 : 0) + (x > 28 ? 1 : 0) - (x < 7 ? 1 : 0) - (y > 23 ? 1 : 0) + (H(x >> 3, y >> 3, 6) > 0.7 ? 1 : 0), 0, 5)]);
  for (const [x, y] of [[8, 7], [26, 6], [28, 22], [7, 22], [17, 15]]) { img.px(x, y, I[5]); img.px(x + 1, y, I[3]); img.px(x, y + 1, I[1]); }
  for (let k = 0; k < 4; k++) rust(img, 10 + k * 6, 6 + (k % 2) * 3, 12 - (k % 2) * 3, 2); rust(img, 6, 20, 5);
  rim(img, 1, 1, 34, 28); return []; });

const drainSpout = () => mk(24, 46, (img) => {
  box(img, 3, 2, 18, 4, I, 3, { hi: 1 }); box(img, 5, 6, 14, 10, I, 3, { hi: 1 }); for (let j = 8; j < 14; j++) for (let i = 7; i < 17; i++) img.px(i, j, DP[0]); box(img, 2, 15, 20, 3, I, 2, { hi: 1 });
  for (let j = 18; j < 46; j++) { const w = j < 30 ? 4 : 3; for (let i = 0; i < w; i++) img.px(9 + i + (j > 36 ? 1 : 0), j, j % 9 > 6 ? MS[0] : WT[2]); }
  rust(img, 6, 8, 6); return []; });

const chimneyBreast = () => mk(60, 72, (img) => {
  bricks(img, 1, 1, 58, 70, { ch: 7, bw: 14, seed: 22 });
  // a soot fan over the fire opening, then the opening: an iron lintel, three bars, a dark red-brown inside on a raised hearth slab
  shade(img, 6, 2, 48, 30, 1); shade(img, 12, 2, 36, 16, 1);
  box(img, 14, 28, 32, 5, I, 3, { hi: 1 }); for (let j = 33; j < 58; j++) for (let i = 18; i < 42; i++) img.px(i, j, j < 38 ? DP[0] : (i < 21 || i > 38 ? EA[0] : j > 52 ? CP[1] : CP[0]));
  for (const x of [23, 30, 37]) bar(img, x, 33, 2, 25, 3); bar(img, 18, 44, 24, 2, 3);
  for (const [x, y] of [[25, 56], [31, 55], [36, 56]]) { img.px(x, y, FL[0]); img.px(x + 1, y, FL[0]); }
  box(img, 11, 58, 38, 4, I, 2, { hi: 1 }); slagBlocks(img, 8, 62, 44, 9, { ch: 9, bw: 14, seed: 6 });
  rim(img, 1, 1, 58, 70);
  return [[30, 51]]; });

export const sallyHole = () => mk(40, 44, (img) => {
  // a bricked-up low arch, a dark hole in it, a scratched ring-and-bar mark above
  bricks(img, 1, 1, 38, 43, { ch: 7, bw: 14, seed: 12 });
  const cx = 20, cy = 28; for (let y = 14; y < 44; y++) for (let x = 3; x < 37; x++) { const inn = y >= cy ? Math.abs(x + 0.5 - cx) <= 10 : ((x + 0.5 - cx) / 10) ** 2 + ((y + 0.5 - cy) / 11) ** 2 <= 1, out = y >= cy ? Math.abs(x + 0.5 - cx) <= 15 : ((x + 0.5 - cx) / 15) ** 2 + ((y + 0.5 - cy) / 15) ** 2 <= 1;
    if (inn) img.px(x, y, x < cx - 7 ? EA[0] : DP[0]); else if (out && y < 44) { const a = Math.atan2(y + 0.5 - cy, x + 0.5 - cx), sec = Math.floor((a + Math.PI) / (Math.PI * 2) * 22), fr = ((a + Math.PI) / (Math.PI * 2) * 22) % 1; img.px(x, y, (y < cy && fr < 0.14) ? BK[3] : EA[cl(2 + (H(sec, 3, 4) > 0.55 ? 1 : 0) + (x > cx + 9 ? 1 : 0), 0, 5)]); } }
  for (let a = 0; a < 16; a++) img.px(Math.round(20 + Math.cos(a / 16 * Math.PI * 2) * 3), Math.round(7 + Math.sin(a / 16 * Math.PI * 2) * 3), ST[4]); for (let j = 3; j < 12; j++) img.px(20, j, ST[3]);
  rim(img, 1, 1, 38, 43); return []; });

export const markPlaque = () => mk(18, 20, (img) => {
  box(img, 2, 2, 14, 16, I, 3, { hi: 1 }); for (const [x, y] of [[4, 4], [13, 4], [4, 15], [13, 15]]) { img.px(x, y, I[5]); }
  for (let a = 0; a < 20; a++) img.px(Math.round(9 + Math.cos(a / 20 * Math.PI * 2) * 3.5), Math.round(8 + Math.sin(a / 20 * Math.PI * 2) * 3.5), I[1]);
  for (let i = 3; i < 15; i++) img.px(i, 8, I[1]); for (let j = 13; j < 17; j++) img.px(9, j, I[1]); rust(img, 6, 11, 5); return []; });

const tallyBoard = () => mk(38, 32, (img) => {
  box(img, 2, 4, 34, 26, WD, 2, { hi: 2 }); for (let j = 7; j < 27; j++) for (let i = 5; i < 33; i++) img.px(i, j, DP[j < 9 ? 2 : j > 24 ? 1 : 2 + (i > 30 ? 1 : 0)]);
  for (const [x, y, n] of [[7, 10, 5], [17, 10, 4], [7, 17, 5], [17, 17, 3], [26, 17, 2], [7, 23, 4]]) { for (let k = 0; k < n; k++) { const xx = x + k * 2 - (n > 4 && k === 4 ? 9 : 0); if (n > 4 && k === 4) { for (let q = 0; q < 8; q++) img.px(x + q, y + 5 - Math.round(q * 4 / 7), ST[5]); continue; } for (let j = 0; j < 5; j++) img.px(xx, y + j, ST[5]); } }
  img.px(7, 2, I[4]); img.px(8, 3, I[3]); img.px(30, 2, I[4]); img.px(29, 3, I[3]); for (let i = 9; i < 29; i++) img.px(i, 3 - (i < 18 ? 0 : 0), I[2]);
  for (const x of [8, 28]) rod(img, x, 4, 18, 1, I, 2, 1);
  return []; });

const louvreVent = () => mk(40, 24, (img) => {
  box(img, 1, 1, 38, 22, I, 2, { hi: 1 }); for (let j = 4; j < 20; j++) for (let i = 4; i < 36; i++) img.px(i, j, DP[0]);
  for (let k = 0; k < 4; k++) { const y = 5 + k * 4; for (let i = 4; i < 36; i++) { img.px(i, y, I[4]); img.px(i, y + 1, I[3]); img.px(i, y + 2, I[1]); } }
  rust(img, 8, 6, 6); rust(img, 28, 12, 7); rim(img, 1, 1, 38, 22); return []; });

export const ITEMS = [
  lifted(item('sc_w_window_bricked', 'A half-bricked clinker window: 26 x 34 opening, three 3-wide bars 6 apart, the lower third bricked up, a dim ember pane behind; sill at 40', 'wall', windowBricked), 40),
  lifted(item('sc_w_slit_trio', 'Three splayed ventilation slits 7 x 28 in a brick panel, the middle one dim red behind', 'wall', slitTrio), 40),
  lifted(item('sc_w_oculus', 'A round 16 light with an iron cross of bars in a radiating brick ring, centre at ~78', 'wall', oculus), 60),
  lifted(item('sc_w_furnace_mouth', 'A furnace mouth in a clinker slab: iron lintel, firebrick arch ring, 44 x 40 opening dark red-brown inside, a cast-slag apron; two flame points', 'wall', furnaceMouth), 0),
  lifted(item('sc_w_tuyere', 'An iron flange leaded into the wall, a pipe stub with a collar and a clay nozzle at 28, dim', 'wall', tuyere), 20),
  lifted(item('sc_w_wall_bellows', 'A flat wall bellows: two oak boards, pleated leather, iron nozzle pipe into the wall, a lever ring and chain at the right; centre at 40', 'wall', wallBellows), 27),
  lifted(item('sc_w_sign_bell', 'A scroll bracket with two short chains and a cut-iron plate with a bell cut out of it; lowest edge 92', 'wall', signBell), 92),
  lifted(item('sc_w_lintel_board', 'A painted charred-oak fascia board 68 x 16 with ash-white marks (a crucible, tally bars, a ring), iron end straps; bottom at 96', 'wall', lintelBoard), 96),
  lifted(item('sc_w_hook_scoop', 'An iron wall hook with a long-handled iron coal scoop hanging by its handle, coal dust in the bowl', 'wall', hookScoop), 30),
  lifted(item('sc_w_flue_hood', 'A sheet-iron flue hood (flat front, 56 wide) with a collar and pipe running up, two stays; lower lip at 90', 'wall', flueHood), 90),
  lifted(item('sc_w_cage_lamp', 'A caged wall lamp on an iron arm and plate, bottom 90, flame at ~100 (flames)', 'wall', cageLamp), 90),
  lifted(item('sc_w_basket_bracket', 'A ribbed fire basket on a braced iron wall bracket; bracket foot at 90, basket bottom ~108, flame at ~124 (flames)', 'wall', basketBracket), 90),
  lifted(item('sc_w_ring_chain', 'An iron ring leaded into a brick patch with a heavy chain hanging, its end 90 over the floor', 'wall', ringChain), 90),
  lifted(item('sc_w_iron_patch', 'A sheet-iron patch nailed over a hole in the brick, rust runs down it', 'wall', ironPatch), 40),
  lifted(item('sc_w_drain_spout', 'A cast-iron drain mouth with a flange and a long wet streak below', 'wall', drainSpout), 12),
  lifted(item('sc_w_chimney_breast', 'A sooted brick chimney breast with a soot fan, an iron lintel and a small barred fire opening on a slag hearth (flames)', 'wall', chimneyBreast), 0),
  lifted(item('sc_w_sally_hole', 'A low bricked arch 30 x 28 at the wall foot with a dark hole and a scratched ring-and-bar mark above (the Pennyless)', 'wall', sallyHole), 0),
  lifted(item('sc_w_mark_plaque', 'A small iron plate (14 x 16) with a scratched ring-and-bar mark and four nail heads', 'wall', markPlaque), 56),
  lifted(item('sc_w_tally_board', 'A slate soot-board in an oak frame hung on two nails, chalk tallies in fives', 'wall', tallyBoard), 52),
  lifted(item('sc_w_louvre_vent', 'A louvred iron vent 38 x 22 with four slats, rusted, set under an eave', 'wall', louvreVent), 80),
];
