// Gallowswood scenery C (floor 21..30): the poachers' snares and the river's edge: hide frame, gin trap, snare, fish rack, net and creel,
// beached punt, reeds, bulrush, stepping stones, cairn.
//  hide_frame 40x50 | gin_trap 30x18 | snare_springe 34x42 | fish_rack 62x50 | net_creel 46x70
//  beached_punt 72x34 | reed_clump 38x58 | bulrush_clump 32x64 | stepping_stones 68x24 | cairn_small 32x42
import { Img, idx, H, E, LF, GR, BK, WD, EA, ST, WX, I, FL, HL, WA, GL, MS, lump, foot, trunkV, logH, limb, rope, blades, clump, board, post, mossCrown, mossSide, rock, rod, blade, done, mk, cylTone, rockPts } from './_scenery_kit.mjs';

function hideFrame() { return mk(40, 50, (img) => {
  post(img, 1, 2, 3, 48, 3, { seed: 1 }); post(img, 36, 2, 3, 48, 4, { seed: 2 }); board(img, 1, 2, 38, 3, 4, { seed: 3 }); board(img, 1, 40, 38, 3, 3, { seed: 4 });
  // the hide: a flayed deer skin stretched, scalloped where the legs were, flesh side pale
  const pts = [[5, 7], [12, 6], [17, 8], [25, 6], [34, 7], [36, 14], [34, 18], [37, 26], [34, 32], [36, 37], [30, 38], [22, 38], [15, 37], [7, 38], [4, 33], [7, 27], [4, 20], [7, 14]];
  lump(img, pts, WD, 3, { band: 1, tone: (x, y) => ((x * 3 + y) % 17 < 3 ? 1 : 0) + (x > 14 && x < 24 ? 0 : 0) - (y > 30 ? 1 : 0) });
  for (let y = 8; y < 36; y++) { img.px(20 + (y % 3 === 0 ? 1 : 0), y, WD[2]); }
  for (let k = 0; k < 7; k++) { const y = 8 + k * 5; rope(img, 4, y, 8, y + 1, 0, 4, EA); rope(img, 35, y, 31, y + 1, 0, 4, EA); }
  rope(img, 10, 38, 10, 41, 0, 4, EA); rope(img, 22, 38, 22, 41, 0, 4, EA); rope(img, 31, 37, 31, 41, 0, 4, EA);
  foot(img, 0, 40, 50, 2); }); }

function ginTrap() { return mk(30, 18, (img) => {
  // plate, springs, two toothed jaws sprung wide open, a chain to a stake
  for (let x = 9; x < 21; x++) { img.px(x, 15, I[x > 16 ? 4 : 3]); img.px(x, 16, I[2]); img.px(x, 14, I[x > 14 ? 5 : 3]); }
  for (let x = 12; x < 18; x++) { img.px(x, 13, I[x > 14 ? 4 : 2]); }
  for (const s of [-1, 1]) { for (let k = 0; k < 10; k++) { const x = 15 + s * (3 + k * 0.9), y = 14 - k * 1.05; img.px(Math.round(x), Math.round(y), I[s > 0 ? 4 : 3]); img.px(Math.round(x), Math.round(y) + 1, I[s > 0 ? 3 : 2]); if (k > 1 && k % 2 === 0) img.px(Math.round(x - s * 1), Math.round(y) - 1 + 0, I[5]); } }
  for (const s of [-1, 1]) for (let k = 0; k < 4; k++) { img.px(15 + s * (4 + k), 15, I[2]); }
  for (let k = 0; k < 6; k++) { img.px(21 + k, 16 + (k % 2 ? 0 : -1), I[k % 2 ? 3 : 4]); } for (let j = 0; j < 8; j++) img.px(28, 10 + j, WD[j === 0 ? 5 : 4]); img.px(27, 10, WD[3]);
  for (let x = 0; x < 30; x++) if (H(x >> 1, 3, 1) > 0.5) img.px(x, 17, EA[2]);
  foot(img, 0, 30, 18, 2, 1); }); }

function snareSpringe() { return mk(34, 42, (img) => {
  // a hazel sapling bent over and pegged, a cord down to a noose of wire hung low over a run
  limb(img, 6, 41, 7, 18, 4, 3, BK, 3); limb(img, 7, 18, 14, 6, 3, 2, BK, 3); limb(img, 14, 6, 24, 5, 2, 1, BK, 3); limb(img, 24, 5, 28, 8, 1, 1, BK, 3);
  rope(img, 28, 8, 28, 27, 0, 3); post(img, 26, 27, 3, 14, 3, { seed: 1 }); for (let x = 25; x < 30; x++) img.px(x, 27, WD[5]);
  for (let a = 0; a < 20; a++) { const an = a / 20 * Math.PI * 2, x = 17 + Math.cos(an) * 5.5, y = 33 + Math.sin(an) * 6; if (a % 6 !== 5) img.px(Math.round(x), Math.round(y), I[a < 10 ? 5 - (a % 2) : 3]); }
  rope(img, 22, 33, 28, 28, 0, 3, I);
  for (let k = 0; k < 4; k++) { img.px(6 + k, 12 - k, GR[3]); img.px(9 + k, 8 - (k >> 1), GR[4]); }
  clump(img, 8, 15, 3, 2, GR, 3, 2); clump(img, 11, 10, 3, 2, GR, 3, 5); foot(img, 0, 34, 42, 3); }); }

function fishRack() { return mk(62, 50, (img) => {
  for (const x of [4, 55]) { post(img, x, 5, 4, 45, 3, { seed: x }); limb(img, x + 2, 8, x - 3, 2, 2, 2, WD, 3); limb(img, x + 2, 8, x + 6, 3, 2, 2, WD, 4); }
  limb(img, 0, 6, 62, 6, 3, 3, WD, 3);
  for (const [x, l] of [[12, 15], [20, 17], [28, 14], [36, 18], [44, 15]]) { rope(img, x, 7, x, 11, 0, 3, EA); for (let j = 0; j < l; j++) { const t = j / l, hw = Math.round(2.6 * Math.sin(Math.min(1, 0.15 + t * 0.95) * 2.4) + 0.6); for (let i = -hw; i <= hw; i++) { const lit = i > 0; img.px(x + i, 11 + j, i === hw ? ST[5] : lit ? ST[4] : ST[2]); } if (j > 2 && j < l - 6) img.px(x, 11 + j, WX[1]); }
    img.px(x - 2, 11 + l, ST[3]); img.px(x + 2, 11 + l, ST[4]); img.px(x, 11 + l, ST[2]); img.px(x - 1, 13, LF[0]); }
  foot(img, 0, 62, 50, 6); }); }

function netCreel() { return mk(46, 70, (img) => {
  post(img, 2, 2, 3, 68, 3, { seed: 3 }); post(img, 41, 4, 3, 66, 4, { seed: 5 });
  // net: a drooping mesh of diamond cells hung from a head-rope, with a cork float row
  for (let y = 7; y < 52; y++) for (let x = 6; x < 41; x++) { const sag = y < 12 ? 0 : Math.round(Math.sin((x - 6) / 35 * Math.PI) * 5); if (y > 46 + sag - 4 + (x % 6 < 3 ? 0 : 3)) continue; if ((x + y) % 5 === 0 || (x - y + 100) % 5 === 0) img.px(x, y, WD[x > 22 ? 4 : 3 - (y > 38 ? 1 : 0)]); }
  rope(img, 5, 6, 42, 6, 2, 3, WD); for (let x = 9; x < 40; x += 6) { img.px(x, 7, WX[1]); img.px(x + 1, 7, WX[2]); img.px(x, 8, WX[0]); img.px(x + 1, 8, WX[1]); }
  // creel at the foot: a wicker fish basket with a hinged lid and a strap
  lump(img, [[12, 69], [10, 60], [14, 53], [28, 53], [32, 60], [30, 69]], WD, 3, { band: 1, tone: (x, y) => (((y >> 1) + (x >> 1)) % 2 ? 0 : -1) });
  for (let x = 14; x < 28; x++) { img.px(x, 53, WD[5]); img.px(x, 54, WD[4]); } rope(img, 13, 60, 26, 53, 0, 2, EA); rope(img, 13, 53, 5, 44, 2, 3, EA);
  foot(img, 0, 46, 70, 3); }); }

function beachedPunt() { return mk(72, 34, (img) => {
  // a flat-bottomed river punt hauled onto the bank: raked ends, strakes, a thwart, a pole across the gunwales
  const top = (x) => 4 + Math.round(Math.pow(Math.abs(x - 36) / 36, 3) * -0) + (x < 6 ? 6 - x : x > 65 ? x - 65 : 0) * -1;
  lump(img, [[2, 4], [14, 12], [58, 12], [70, 3], [66, 24], [58, 30], [14, 30], [6, 24]], WD, 2, { band: 1, hi: 1 });
  for (const y of [15, 20, 25]) for (let x = 8; x < 66; x++) if (img.a(x, y)) img.px(x, y, WD[x % 13 === 0 ? 0 : 1]);
  for (let x = 12; x < 60; x++) { img.px(x, 12, WD[4]); img.px(x, 13, WD[3]); } board(img, 24, 11, 4, 8, 3, { seed: 5, flat: true });
  rod(img, 6, 7, 62, 3, WD, 3, 2); for (let i = 0; i < 6; i++) img.px(12 + i * 8, 29, EA[1]);
  mossSide(img, 10, 58, 22, 30, 3, 0.4, GR, 2); foot(img, 0, 72, 34, 5, 1); }); }

function reedClump() { return mk(38, 58, (img) => {
  blades(img, 19, 58, 18, 54, 28, { seed: 5, b: 3, fan: 10 }); blades(img, 19, 58, 10, 36, 22, { seed: 8, b: 2, fan: 12 });
  for (const [x, y, l] of [[8, 36, 3], [30, 30, 3]]) { for (let j = 0; j < 8; j++) img.px(x + (j > 3 ? l : 0), y + j, EA[3]); }
  foot(img, 4, 34, 58, 5); }); }

function bulrush() { return mk(32, 64, (img) => {
  blades(img, 16, 64, 10, 38, 22, { seed: 3, b: 3, fan: 8 });
  for (const [x, top, lean] of [[10, 12, -2], [15, 5, 0], [21, 14, 2], [26, 24, 3]]) { for (let y = top + 8; y < 62; y++) { const xo = Math.round(lean * ((62 - y) / 56) * 0); img.px(x, y, GR[3]); img.px(x + 1, y, GR[4]); }
    for (let j = 0; j < 9; j++) for (let i = 0; i < 3; i++) img.px(x - (i === 0 ? 0 : 0) + i - 1 + 0, top + j, idx(EA, 2 + (i === 2 ? 1 : i === 0 ? -1 : 0) + (j === 0 || j === 8 ? -1 : 0))); img.px(x, top - 1, GR[3]); img.px(x, top - 2, GR[2]); }
  foot(img, 4, 28, 64, 6); }); }

function steppingStones() { return mk(68, 30, (img) => {
  for (let x = 0; x < 68; x++) { for (let y = 26; y < 30; y++) img.px(x, y, WA[y === 26 ? (x % 9 < 6 ? 2 : 3) : y === 27 ? 2 : y === 28 ? 1 : 0]); }
  for (const [x0, x1, top, seed] of [[1, 22, 8, 3], [26, 43, 12, 5], [48, 67, 6, 8]]) { const pts = [[x0, 26], [x0 - 1, top + 7], [x0 + 5, top], [(x0 + x1) / 2 + 2, top + 2], [x1 - 2, top + 3], [x1 + 1, top + 8], [x1, 26]]; lump(img, pts, ST, 3, { band: 2, tone: (x, y) => (y > 22 ? -1 : 0) }); mossCrown(img, x0, x1, seed, 0.45, 1); for (let x = x0 + 4; x < x1 - 3; x += 7) { img.px(x, top + 4, ST[1]); img.px(x + 1, top + 5, ST[1]); } for (let x = x0; x < x1; x++) img.px(x, 25, ST[x % 5 < 3 ? 1 : 2]); }
  for (const x of [23, 24, 44, 45]) { img.px(x, 26, GL[3]); img.px(x + 1, 26, GL[4]); }
  for (let x = 4; x < 66; x++) if (img.a(x, 26) === 0 && x % 6 < 2) img.px(x, 26, GL[2]);
  }); }

function cairnSmall() { return mk(34, 38, (img) => {
  // heaped, not stacked: a rubble pile of rounded river stones with a taller capstone, lichened
  const st = (cx, cy, rx, ry, b, s) => { const pts = []; for (let a = 0; a < 12; a++) { const an = a / 12 * Math.PI * 2, j = 0.86 + 0.14 * H(a, s, 3); pts.push([cx + Math.cos(an) * rx * j, cy + Math.sin(an) * ry * j]); } lump(img, pts, ST, b, { band: 2 }); };
  st(9, 33, 8, 5, 2, 1); st(22, 34, 10, 4, 3, 2); st(30, 33, 5, 4, 2, 3); st(15, 28, 8, 5, 3, 4); st(26, 27, 7, 5, 2, 5); st(18, 21, 7, 5, 3, 6); st(13, 17, 5, 4, 3, 7); st(20, 12, 5, 5, 4, 8); st(17, 6, 4, 3, 4, 9);
  mossCrown(img, 6, 28, 5, 0.3, 1); foot(img, 0, 34, 38, 4); }); }

export const ITEMS = [
  { k: 'hide_frame', title: 'Stretching frame of two posts and two bars with a deer hide laced into it', at: 'floor', paint: hideFrame },
  { k: 'gin_trap', title: 'Iron gin trap sprung open, toothed jaws up, chained to a stake', at: 'floor', paint: ginTrap },
  { k: 'snare_springe', title: 'Hazel springe: bent sapling, cord, peg and a wire noose low over a run', at: 'floor', paint: snareSpringe },
  { k: 'fish_rack', title: 'Drying rack of two forked posts and a pole with five split fish hung by cords', at: 'floor', paint: fishRack },
  { k: 'net_creel', title: 'Fishing net hung to dry between two poles, cork floats, a wicker creel at the foot', at: 'floor', paint: netCreel },
  { k: 'beached_punt', title: 'Flat-bottomed river punt hauled up the bank with a pole laid across it', at: 'floor', paint: beachedPunt },
  { k: 'reed_clump', title: 'Clump of river reeds, tall blades arching, some dead and buff', at: 'floor', paint: reedClump },
  { k: 'bulrush_clump', title: 'Bulrush clump: four stems with brown cigar heads among sedge blades', at: 'floor', paint: bulrush },
  { k: 'stepping_stones', title: 'Three flat stepping stones standing out of dark water, glints between', at: 'floor', paint: steppingStones },
  { k: 'cairn_small', title: 'Waist-high cairn of five graded river stones, lichened', at: 'floor', paint: cairnSmall },
];
