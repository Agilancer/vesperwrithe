// Gallowswood scenery B (floor 11..20): the woodcutter's and poachers' yard: woodpile, sawhorse, barrels, crates, sacks, fire, pot, bedroll, trestle.
//  woodpile_shed 66x60 | sawhorse_plank 62x42 | rain_barrel 34x40 | barrel_pair 62x38 | crate_sacking 32x30
//  sack_heap 56x28 | camp_fire 44x46 (fire) | tripod_pot 38x58 (fire) | bedroll 48x18 | trestle_stool 58x40
import { Img, idx, H, E, LF, GR, BK, WD, EA, ST, WX, I, FL, HL, WA, GL, CV, lump, foot, trunkV, logH, disc, limb, rope, blades, clump, board, post, sackB, barrelV, mossCrown, flame, rock, rod, done, mk, cylTone } from './_scenery_kit.mjs';

function woodpileShed() { return mk(66, 60, (img) => {
  // two posts, a sloping plank roof on rafters, end-on split logs racked in rows between them
  for (let r = 0; r < 5; r++) for (let k = 0; k < 8 - (r % 2); k++) { const cx = 8 + k * 7 + (r % 2) * 3.5, cy = 52 - r * 7; disc(img, cx, cy, 3.4, { b: 3 + ((k + r) % 3 === 0 ? 1 : 0), R: (k * 3 + r) % 4 === 0 ? WD : WD, ring: 2 }); for (let a = 0; a < 6; a++) { const x = Math.round(cx - 3 + a), y = Math.round(cy + 3); if (a > 0 && a < 5 && img.a(x, y)) img.px(x, y, BK[1]); } }
  post(img, 2, 8, 5, 52, 3, { seed: 1 }); post(img, 59, 4, 5, 56, 3, { seed: 2 });
  for (let x = 0; x < 66; x++) { const y = Math.round(10 - x * 0.1); board(img, x, y, 1, 4, 3); }
  for (let x = 0; x < 66; x++) { const y = Math.round(9 - x * 0.1); img.px(x, y, WD[x % 11 < 1 ? 1 : 4]); img.px(x, y + 1, WD[x % 11 < 1 ? 1 : 3]); img.px(x, y + 3, WD[1]); }
  mossCrown(img, 0, 66, 4, 0.5, 2);
  for (let x = 6; x < 62; x += 12) { for (let j = 0; j < 6; j++) img.px(x, 14 + j - Math.round(x * 0.1), WD[2]); }
  foot(img, 0, 66, 60, 3); }); }

function sawhorse() { return mk(62, 42, (img) => {
  // sawhorse: a beam on two splayed leg pairs; a rough plank across it, a kerf half-run, sawdust, the saw leaning
  for (const x0 of [10, 44]) { for (const s of [-1, 1]) { limb(img, x0 + 3, 12, x0 + 3 + s * 7, 41, 3, 3, WD, 3); } }
  board(img, 6, 10, 46, 5, 3, { seed: 3 });
  board(img, 2, 5, 54, 5, 4, { seed: 5, flat: true });
  for (let x = 40; x < 58; x++) { img.px(x, 5, WD[2]); } img.px(36, 6, 0); for (let j = 5; j < 10; j++) { img.px(38, j, WD[0]); img.px(39, j, WD[1]); }
  for (let j = 5; j < 10; j++) for (let i = 40; i < 56; i++) if (img.a(i, j)) img.px(i, j, i > 52 ? WD[2] : WD[3] - 0 > 0 ? WD[3] : WD[3]);
  for (const [x, y, w] of [[34, 40, 8], [36, 38, 5], [32, 41, 11]]) for (let i = 0; i < w; i++) img.px(x + i, y, WD[i % 3 ? 5 : 4]);
  rod(img, 50, 40, 58, 21, WD, 3, 2); for (let i = 0; i < 10; i++) img.px(51 + (i >> 2), 22 + i, I[3 + (i % 2)]); // saw: handle and blade
  foot(img, 0, 62, 42, 7, 1); }); }

function rainBarrel() { return mk(34, 40, (img) => { barrelV(img, 17, 4, 28, 36, { water: true, seed: 3 }); mossCrown(img, 5, 29, 2, 0.4, 1);
  for (let j = 0; j < 14; j++) if (H(j, 2, 3) > 0.45) img.px(28 + (j % 2), 12 + j, WA[2]); foot(img, 2, 32, 40, 4); }); }

function barrelPair() { return mk(62, 38, (img) => { barrelV(img, 15, 2, 28, 36, { seed: 1, b: 3 }); barrelV(img, 44, 6, 26, 32, { seed: 2, b: 2, hoops: [2, 9, 21, 28] });
  for (let x = 28; x < 34; x++) for (let j = 8; j < 36; j++) if (!img.a(x, j) && H(x, j, 4) > 0.0 && j > 31) img.px(x, j, EA[2]);
  for (const [x, y] of [[30, 20], [31, 21]]) {} foot(img, 0, 62, 38, 2); }); }

function crateSacking() { return mk(32, 30, (img) => {
  for (let j = 0; j < 22; j++) for (let i = 0; i < 26; i++) { const x = 3 + i, y = 8 + j; let t = 3; if (j % 7 === 0) t = 1; else if (j % 7 === 1) t = 4; if (i === 25) t += 1; if (i === 0 || i === 1) t -= 1; if (j === 21) t = 1; img.px(x, y, idx(WD, t)); }
  for (const x of [3, 27]) for (let y = 8; y < 30; y++) img.px(x, y, WD[y % 11 === 5 ? 1 : 4]);
  for (let x = 3; x < 29; x++) { img.px(x, 8, WD[5]); } for (const [x, y] of [[8, 14], [20, 22], [10, 24]]) { img.px(x, y, I[4]); img.px(x + 1, y, I[2]); }
  // sacking thrown over the top and hanging down the west and east faces in folds
  lump(img, [[1, 12], [3, 5], [10, 3], [19, 3], [28, 5], [31, 13], [29, 19], [26, 12], [20, 9], [12, 9], [7, 14], [5, 21], [2, 18]], EA, 5, { band: 2, tone: (x) => ((x >> 2) % 3 === 0 ? -1 : 0) });
  foot(img, 0, 32, 30, 5); }); }

function sackHeap() { return mk(56, 28, (img) => {
  sackB(img, 14, 27, 22, 22, WD, 3, 1); sackB(img, 36, 28, 24, 24, EA, 5, 2); sackB(img, 49, 24, 14, 18, EA, 3, 3);
  sackB(img, 26, 14, 18, 14, EA, 5, 4);
  for (let x = 8; x < 20; x++) img.px(x, 22, EA[2]);
  for (const [x, y] of [[34, 18], [38, 22], [12, 20]]) { img.px(x, y, WX[0]); img.px(x + 1, y, WX[0]); }
  foot(img, 0, 56, 28, 8); }); }

function campFire() { const fl = [22, 28]; return { img: mk(44, 46, (img) => {
  for (let x = 6; x < 38; x++) img.px(x, 45, EA[x % 7 < 3 ? 1 : 2]);
  logH(img, 8, 36, 28, 8, { b: 1, endL: 'cut', endR: 'cut', seed: 3 }); limb(img, 11, 40, 31, 28, 5, 5, BK, 1); limb(img, 33, 40, 14, 26, 5, 4, BK, 2);
  for (let x = 14; x < 30; x++) img.px(x, 37, FL[x % 5 < 2 ? 1 : x % 5 < 4 ? 2 : 0]);
  for (let x = 17; x < 27; x++) img.px(x, 36, FL[x % 3 === 0 ? 3 : 2]);
  flame(img, 22, 36, 26, FL); flame(img, 17, 36, 14, FL); flame(img, 27, 36, 12, FL);
  for (const [cx, w, h, s] of [[6, 10, 9, 1], [14, 9, 8, 2], [30, 9, 8, 3], [38, 10, 9, 4]]) rock(img, cx, 45, w, h, s, { b: 3, moss: 0.2, bare: false });
  for (const x of [2, 40]) { img.px(x, 44, ST[2]); }
  }), flames: [fl] }; }

function tripodPot() { const fl = [19, 49]; return { img: mk(38, 58, (img) => {
  rod(img, 6, 57, 19, 4, WD, 3, 3); rod(img, 32, 57, 19, 4, WD, 4, 3); rod(img, 19, 56, 19, 5, WD, 2, 2);
  for (let k = 0; k < 4; k++) { img.px(18, 5 + k, EA[3]); img.px(19, 5 + k, EA[4]); img.px(20, 5 + k, EA[3]); }
  chainSafe(img, 19, 9, 31);
  // the pot: a round-bellied iron cooking pot with a lip and bale
  for (let j = 0; j < 11; j++) { const t = j / 10, hw = 7 * Math.sin(Math.min(1, 0.45 + t * 0.95) * 1.5), x0 = Math.round(19 - hw), x1 = Math.round(19 + hw); for (let x = x0; x < x1; x++) { const u = (x + 0.5 - (19 - hw)) / (2 * hw); img.px(x, 32 + j, I[Math.max(1, Math.min(5, 2 + cylTone(u) + (j === 0 ? 1 : 0)))]); } }
  for (let x = 11; x < 28; x++) { img.px(x, 32, I[x > 22 ? 5 : 4]); img.px(x, 31, I[2]); }
  for (let j = 33; j < 41; j++) { img.px(24, j, I[5]); }
  for (let x = 8; x < 31; x++) { img.px(x, 56 - (x < 12 || x > 26 ? 0 : 0), EA[x % 5 < 3 ? 1 : 2]); }
  flame(img, 19, 52, 11, FL); flame(img, 14, 53, 6, FL); flame(img, 24, 53, 7, FL);
  for (let x = 12; x < 27; x++) img.px(x, 53, FL[x % 4 < 2 ? 1 : 2]);
  for (const x of [9, 29]) for (let j = 0; j < 4; j++) img.px(x, 54 + j, BK[2]);
  logH(img, 9, 54, 22, 4, { b: 1, seed: 4 });
  }), flames: [fl] }; }
function chainSafe(img, x, y0, y1) { for (let y = y0; y < y1; y += 3) { img.px(x, y, I[y % 6 ? 3 : 4]); img.px(x, y + 1, I[2]); } }

function bedroll() { return mk(48, 18, (img) => {
  for (let k = 0; k < 14; k++) { const x = 3 + k * 3; limb(img, x, 17, x + 4 + (k % 3), 15 - (k % 2), 2, 1, GR, 2 + (k % 2)); }
  // rolled blanket: a cylinder tied with two cords, one end showing a spiral of wool
  for (let i = 0; i < 40; i++) for (let j = 0; j < 11; j++) { const x = 4 + i, y = 4 + j, v = (j + 0.5) / 11; let t = 3 + (v < 0.2 ? 2 : v < 0.45 ? 1 : v < 0.7 ? 0 : -1); if ((i + j) % 9 === 4 && v > 0.25) t -= 1; if (i < 1 || i > 38) t -= 1; img.px(x, y, idx(EA, t)); }
  for (let j = 3; j < 7; j++) for (let i = 0; i < 2; i++) { img.px(4 + i, 3 + j + 1, HL[3 - i]); } for (const x of [12, 33]) for (let j = 3; j < 16; j++) img.px(x, 4 + (j - 3), WD[j % 3 ? 3 : 4]);
  for (let j = 5; j < 14; j++) img.px(43, j, EA[1]); foot(img, 0, 48, 18, 4); }); }

function trestleStool() { return mk(58, 40, (img) => {
  // trestle table: a plank top on two A-frame trestles; a tin cup and a loaf; a three-legged stool beside
  board(img, 1, 6, 40, 4, 4, { seed: 2 }); for (let x = 1; x < 41; x++) img.px(x, 9, WD[1]);
  for (const x0 of [5, 31]) { limb(img, x0, 10, x0 - 3, 39, 3, 3, WD, 3); limb(img, x0 + 3, 10, x0 + 6, 39, 3, 3, WD, 3); board(img, x0 - 2, 27, 11, 2, 2, { seed: x0 }); }
  for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++) img.px(12 + i, 2 + j, I[j === 0 ? 5 : i > 2 ? 4 : 3]); img.px(11, 3, I[3]); img.px(11, 4, I[3]);
  lump(img, [[24, 6], [24, 4], [27, 1], [32, 1], [35, 4], [35, 6]], EA, 4, { band: 1 });
  board(img, 44, 21, 12, 3, 4, { seed: 6 }); for (const x of [45, 53]) limb(img, x, 24, x + (x < 50 ? -2 : 2), 39, 2, 2, WD, 3); limb(img, 49, 24, 49, 39, 2, 2, WD, 2);
  foot(img, 0, 58, 40, 9, 1); }); }

export const ITEMS = [
  { k: 'woodpile_shed', title: 'Firewood rack: end-on split logs racked between two posts under a mossy plank roof', at: 'floor', paint: woodpileShed },
  { k: 'sawhorse_plank', title: 'Sawhorse with a rough plank half-ripped, sawdust and the saw leaning on it', at: 'floor', paint: sawhorse },
  { k: 'rain_barrel', title: 'Open stave barrel, hooped in iron, brim-full of rain water', at: 'floor', paint: rainBarrel },
  { k: 'barrel_pair', title: 'Two stave barrels of different sizes standing together, mossed', at: 'floor', paint: barrelPair },
  { k: 'crate_sacking', title: 'Slatted crate with sacking thrown over its top', at: 'floor', paint: crateSacking },
  { k: 'sack_heap', title: 'Heap of four burlap sacks, tied, grain spilt at their foot', at: 'floor', paint: sackHeap },
  { k: 'camp_fire', title: 'Poachers\' cook fire: fieldstone ring, crossed logs, embers and a live flame', at: 'floor', paint: campFire },
  { k: 'tripod_pot', title: 'Iron cooking pot hung by a chain from a lashed three-pole tripod over a small fire', at: 'floor', paint: tripodPot },
  { k: 'bedroll', title: 'Rolled blanket corded in two places on a bed of cut fir twigs', at: 'floor', paint: bedroll },
  { k: 'trestle_stool', title: 'Plank-on-trestles table with a tin cup and a loaf, a three-legged stool beside it', at: 'floor', paint: trestleStool },
];
