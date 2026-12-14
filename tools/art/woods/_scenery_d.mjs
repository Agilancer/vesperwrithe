// Gallowswood scenery D (floor 31..40): road and camp litter: waystone, milestone, cart wheel, lantern, bones, wolf skull stake,
// scarecrow, burrow, hunter's bench, molehills.
//  waystone_small 28x46 | milestone 30x50 | cart_wheel_broken 40x38 | dropped_lantern 22x16 (fire) | small_bones 30x14
//  wolf_skull_stake 20x46 | scarecrow 46x86 | rabbit_burrow 40x22 | hunter_bench 58x34 | molehill_row 56x16
import { flame, Img, idx, H, E, LF, GR, BK, WD, EA, ST, WX, I, FL, HL, WA, GL, lump, foot, trunkV, logH, limb, rope, blades, clump, board, post, sackB, mossCrown, mossSide, rock, rod, blade, shelfF, lantern, ringF, done, mk, cylTone } from './_scenery_kit.mjs';

function waystoneSmall() { return mk(30, 48, (img) => {
  // a rough-hewn pointing pillar: leaning, one shoulder chipped away, an arrow cut low on its face, packed round its foot with stones
  lump(img, [[5, 47], [6, 20], [4, 12], [9, 4], [14, 1], [18, 7], [25, 9], [26, 18], [25, 47]], ST, 3, { band: 2, tone: (x, y) => ((x + (y >> 3)) % 9 === 0 ? -1 : 0) + (y > 40 ? -1 : 0) + (y < 9 && x > 15 ? 1 : 0) });
  for (let j = 0; j < 12; j++) { img.px(14, 22 + j, ST[1]); img.px(15, 22 + j, ST[2]); } for (let k = 0; k < 5; k++) { img.px(14 - k, 22 + k, ST[1]); img.px(15 + k, 22 + k, ST[1]); img.px(15 + k, 23 + k, ST[2]); }
  for (let y = 12; y < 18; y++) img.px(9 + (y >> 2), y, ST[1]);
  mossCrown(img, 8, 24, 3, 0.5, 2); mossSide(img, 5, 11, 28, 46, 7, 0.7, GR, 2);
  rock(img, 5, 47, 12, 7, 3, { b: 2, bare: true }); rock(img, 25, 47, 11, 6, 5, { b: 3, bare: true }); rock(img, 15, 47, 10, 4, 6, { b: 2, bare: true }); foot(img, 0, 30, 48, 4); }); }

function milestone() { return mk(34, 38, (img) => {
  // a squat dressed block with a wedge-cut head: the road's mile, strokes on the sloped face, bedded in earth
  lump(img, [[3, 37], [3, 14], [9, 9], [24, 2], [31, 5], [31, 37]], ST, 4, { band: 2, tone: (x, y) => (y > 31 ? -1 : 0) });
  for (let k = 0; k < 18; k++) { img.px(7 + k, 12 - Math.round(k * 0.43), ST[2]); img.px(7 + k, 13 - Math.round(k * 0.43), ST[5]); }
  for (const x of [8, 12, 16, 20]) for (let j = 0; j < 8; j++) { img.px(x, 20 + j, ST[1]); img.px(x + 1, 20 + j, ST[5]); }
  for (let x = 7; x < 28; x++) { img.px(x, 31, ST[2]); img.px(x, 32, ST[5]); }
  mossCrown(img, 6, 30, 9, 0.5, 2); mossSide(img, 4, 8, 22, 36, 3, 0.7, GR, 2);
  for (let x = 0; x < 34; x++) { img.px(x, 36, EA[x % 4 < 2 ? 3 : 2]); img.px(x, 37, EA[1]); } foot(img, 0, 34, 38, 4); }); }

function cartWheel() { return mk(40, 38, (img) => {
  const cx = 19, cy = 19, r = 18;
  // felloe: wooden ring, an iron tyre over it, half the spokes snapped, the hub; sunk in mud at the foot
  for (let y = 0; y < 38; y++) for (let x = 0; x < 40; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), l = ((x + 0.5 - cx) - (y + 0.5 - cy)) / (d * 1.41 + 0.01); if (d > r) continue;
    if (d > r - 1.2) img.px(x, y, I[l > 0.2 ? 4 : 2]); else if (d > r - 5) img.px(x, y, WD[l > 0.5 ? 4 : l > -0.3 ? 3 : 2]); }
  for (let k = 0; k < 8; k++) { const a = 0.3 + k * Math.PI / 4, broken = k === 1 || k === 4 || k === 6, len = broken ? 6.5 : r - 5; for (let t = 3; t < len; t += 0.5) { const x = Math.round(cx + Math.cos(a) * t - 0.5), y = Math.round(cy + Math.sin(a) * t - 0.5); const lit = Math.cos(a) - Math.sin(a) > 0; img.px(x, y, WD[lit ? 4 : 2]); img.px(x + 1, y, WD[lit ? 3 : 1]); } }
  for (let y = -3; y <= 3; y++) for (let x = -3; x <= 3; x++) if (x * x + y * y <= 10) img.px(Math.round(cx - 0.5) + x, Math.round(cy - 0.5) + y, x - y > 0 ? WD[4] : WD[2]);
  img.px(cx - 1, cy - 1, I[4]); img.px(cx, cy - 1, I[3]);
  for (let y = 0; y < 3; y++) for (let x = 2; x < 38; x++) if (H(x, y, 4) > 0.2 && !img.a(x, 36 + y - 0)) img.px(x, 35 + y, EA[y === 0 ? 3 : 2]);
  for (let x = 3; x < 36; x++) { img.px(x, 37, EA[1]); if (x % 3) img.px(x, 36, EA[2]); }
  mossCrown(img, 8, 30, 3, 0.4, 1); foot(img, 0, 40, 38, 5, 1); }); }

function droppedLantern() { return mk(24, 16, (img) => {
  // a horn lantern lying on its side, put out: dull glass, a cold wick, lamp oil run out onto the ground
  for (let x = 4; x < 16; x++) for (let j = 4; j < 13; j++) { const edge = x === 4 || x === 15 || j === 4 || j === 12 || x === 9; if (edge) img.px(x, j, I[x === 15 || j === 4 ? 4 : 2]); else img.px(x, j, (x + j) % 5 === 0 ? E.glass[2] : E.glass[1]); }
  for (let j = 4; j < 13; j++) for (let i = 0; i < 3; i++) img.px(16 + i, j, I[i === 2 ? 3 : i === 0 ? 4 : 5 - (j > 9 ? 2 : 0)]);
  for (let j = 5; j < 12; j++) img.px(2 + (j & 1 ? 0 : 1), j, I[2]); img.px(3, 8, I[3]);
  ringF(img, 11, 3, 3, I, 3, 1); for (let x = 3; x < 20; x++) img.px(x, 13, I[1]);
  for (let x = 0; x < 11; x++) { img.px(x, 14, WA[x % 4 < 3 ? 0 : 1]); if (x > 1 && x < 9) img.px(x, 13, WA[1]); } img.px(5, 13, GL[2]); img.px(6, 13, GL[3]); }); }

function smallBones() { return mk(30, 14, (img) => {
  const bone = (x0, y0, x1, y1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.4); for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t); img.px(x, y, WX[i % 5 < 3 ? 2 : 1]); img.px(x, y + 1, WX[0]); } for (const [x, y] of [[x0, y0], [x1, y1]]) { img.px(x, y - 1, WX[2]); img.px(x + 1, y, WX[2]); } };
  bone(2, 11, 16, 9); bone(10, 12, 24, 12); bone(18, 7, 26, 9);
  for (let k = 0; k < 4; k++) { const x = 5 + k * 3; for (let j = 0; j < 4; j++) img.px(x + (j > 1 ? 1 : 0), 4 + j + (k === 0 ? 1 : 0), WX[j === 0 ? 2 : 1]); img.px(x, 8 - 0, WX[0]); }
  for (let x = 4; x < 16; x++) img.px(x, 8 - 0, WX[x % 3 ? 0 : 1]);
  for (let j = 0; j < 4; j++) for (let i = 0; i < 6 - j; i++) img.px(20 + i, 3 + j, WX[j === 0 ? 2 : j < 3 ? 1 : 0]); img.px(22, 5, LF[0]); img.px(23, 5, LF[0]);
  for (let i = 0; i < 3; i++) img.px(26 + i, 5 + (i >> 1), WX[1]); foot(img, 0, 30, 14, 3, 1); }); }

function wolfSkullStake() { return mk(20, 46, (img) => {
  limb(img, 11, 45, 10, 12, 3, 3, WD, 2); for (let x = 8; x < 13; x++) img.px(x, 14, WD[1]);
  // a wolf's skull, nose to the left, jaw hanging a little open on a stake through the back of the skull
  lump(img, [[1, 9], [3, 5], [9, 3], [14, 3], [17, 6], [17, 11], [12, 12], [8, 11]], WX, 1, { band: 1, hi: 1, tone: (x, y) => (x > 12 ? 1 : 0) });
  lump(img, [[1, 10], [2, 8], [8, 11], [13, 13], [9, 15], [3, 14]], WX, 0, { band: 1, hi: 1 });
  for (const x of [2, 4, 6]) { img.px(x, 10 + (x > 4 ? 1 : 0), WX[2]); img.px(x, 11 + (x > 4 ? 0 : 0), WX[2]); }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) img.px(10 + i, 5 + j, LF[j === 2 ? 1 : 0]);
  img.px(13, 4, WX[2]); img.px(14, 4, WX[2]); for (let x = 3; x < 8; x++) img.px(x, 6, WX[0]);
  foot(img, 0, 20, 46, 3); }); }

function scarecrow() { return mk(46, 86, (img) => {
  // a leaning pole and cross-bar, a sack head stuffed with straw, a rag coat hung on the bar, straw spilling from the cuffs and hem
  limb(img, 22, 85, 22, 8, 4, 3, WD, 3); limb(img, 2, 25, 44, 27, 3, 3, WD, 3);
  lump(img, [[19, 16], [18, 11], [20, 6], [25, 4], [29, 7], [29, 13], [27, 18]], WD, 3, { band: 2, tone: (x, y) => (y > 14 ? -1 : 0) });
  for (let x = 20; x < 28; x++) { img.px(x, 17, WD[2]); img.px(x, 18, WD[3]); }
  for (const x of [21, 25]) { img.px(x, 10, WX[2]); img.px(x + 1, 10, WX[1]); img.px(x, 11, WX[1]); img.px(x + 1, 11, LF[0]); }
  for (let k = 0; k < 5; k++) img.px(21 + k, 14 + (k & 1), LF[1]);
  lump(img, [[14, 7], [16, 5], [34, 5], [35, 8]], BK, 2, { band: 1, hi: 2 }); lump(img, [[20, 5], [20, 0], [24, -1], [29, 0], [29, 5]], BK, 2, { band: 2, hi: 2 }); for (let x = 20; x < 30; x++) img.px(x, 4, EA[3]);
  for (let k = 0; k < 7; k++) { img.px(19 + k, 3 - (k % 3 === 0 ? 1 : 0), WD[4 + (k % 2)]); img.px(28 + (k > 4 ? 1 : 0), 5 + (k % 3), WD[4]); }
  lump(img, [[9, 24], [14, 21], [20, 20], [26, 20], [32, 21], [38, 24], [37, 37], [33, 50], [34, 58], [31, 56], [28, 60], [24, 56], [20, 61], [16, 56], [12, 58], [12, 48], [10, 38]], EA, 4, { band: 2, tone: (x, y) => (((x + (y >> 3)) % 11 === 0) ? -1 : 0) + (y > 44 ? -1 : 0) });
  for (let y = 22; y < 56; y += 6) for (let x = 14; x < 32; x++) if (img.a(x, y) && (x % 7 < 3)) img.px(x, y, EA[2]);
  for (const [x, y] of [[20, 24], [25, 24], [20, 28], [25, 28]]) { img.px(x, y, I[5]); img.px(x + 1, y + 1, I[2]); } rope(img, 18, 22, 28, 30, 0, 3); rope(img, 28, 22, 18, 30, 0, 3);
  for (const x of [5, 40]) for (let k = 0; k < 8; k++) { img.px(x + (k % 3) - 1, 26 + k, WD[4 + (k % 2)]); }
  for (const [x, y] of [[8, 56], [33, 58], [14, 60]]) for (let k = 0; k < 5; k++) img.px(x + (k % 2), y + k, WD[4 + (k % 2)]);
  rope(img, 14, 46, 30, 46, 0, 2, EA);
  foot(img, 14, 32, 86, 3); }); }

function rabbitBurrow() { return mk(40, 22, (img) => {
  lump(img, [[1, 21], [4, 14], [11, 7], [20, 4], [30, 7], [37, 14], [39, 21]], EA, 3, { band: 2, tone: (x, y) => (H(x >> 1, y >> 1, 5) > 0.82 ? -1 : 0) });
  for (let j = 0; j < 8; j++) for (let i = 0; i < 10 - Math.abs(j - 3); i++) { const x = 13 + i, y = 13 + j; if (img.a(x, y)) img.px(x, y, j < 1 ? LF[2] : LF[0]); }
  for (let x = 10; x < 25; x++) { img.px(x, 21, EA[4]); if (x % 3) img.px(x, 20, EA[3]); }
  mossCrown(img, 4, 36, 2, 0.8, 2); blades(img, 30, 7, 4, 7, 6, { seed: 2, b: 3, fan: 4 }); foot(img, 0, 40, 22, 5, 1); }); }

function hunterBench() { return mk(58, 34, (img) => {
  logH(img, 0, 16, 58, 7, { endL: 'cut', endR: 'cut', seed: 6, b: 3 });
  for (let x = 1; x < 57; x++) { img.px(x, 16, WD[x % 9 < 5 ? 3 : 4]); }
  for (const x of [8, 45]) { limb(img, x, 23, x - 3, 33, 4, 3, BK, 2); limb(img, x + 4, 23, x + 8, 33, 4, 3, BK, 3); }
  // a dark green cloak rolled and strapped on the seat, one fold hanging, a horn-handled knife-belt beside it
  lump(img, [[17, 16], [16, 10], [20, 5], [30, 4], [38, 6], [41, 11], [40, 16]], GR, 2, { band: 2, tone: (x, y) => (((x >> 2) + (y >> 2)) % 3 === 0 ? -1 : 0) });
  for (const x of [22, 34]) for (let j = 5; j < 16; j++) if (img.a(x, j)) img.px(x, j, WD[j % 3 ? 3 : 2]);
  lump(img, [[34, 16], [35, 22], [38, 27], [41, 22], [41, 16]], GR, 1, { band: 1 });
  foot(img, 0, 58, 34, 7, 1); }); }

function molehills() { return mk(56, 16, (img) => {
  for (const [cx, w, h] of [[9, 16, 8], [27, 20, 11], [46, 14, 7]]) { lump(img, [[cx - w / 2, 15], [cx - w * 0.32, 15 - h * 0.7], [cx - w * 0.08, 15 - h], [cx + w * 0.2, 15 - h * 0.9], [cx + w / 2, 15]], EA, 3, { band: 2, hi: 2, tone: (x, y) => (H(x >> 1, y >> 1, 3) > 0.75 ? 1 : 0) }); mossCrown(img, cx - w / 2, cx + w / 2, cx, 0.12, 1, EA); }
  for (let x = 14; x < 22; x++) img.px(x, 15, EA[3]); foot(img, 0, 56, 16, 3, 1); }); }

function torchStake() { return { img: mk(22, 92, (img) => {
  // a pine stake driven in at the roadside: a head of rag wound on and soaked in pitch, bound with cord, a flame above
  limb(img, 10, 91, 10, 36, 4, 3, WD, 3); for (let x = 8; x < 13; x++) img.px(x, 90, WD[1]);
  for (let j = 0; j < 17; j++) { const hw = j < 3 ? 2 + j : j > 13 ? 6 - (j - 13) : 5; for (let x = 11 - hw; x < 11 + hw; x++) { const u = (x + 0.5 - (11 - hw)) / (2 * hw); img.px(x, 22 + j, idx(EA, 1 + (u > 0.65 ? 1 : 0) + (j % 5 === 2 ? 1 : 0) - (u < 0.2 ? 1 : 0))); } }
  for (const y of [26, 33]) for (let x = 6; x < 16; x++) img.px(x, y, WD[x > 11 ? 4 : 2]);
  for (let k = 0; k < 4; k++) img.px(6 + k * 3, 21, EA[3]);
  flame(img, 11, 22, 18, FL); flame(img, 8, 22, 9, FL); }), flames: [[11, 12]] }; }

export const ITEMS = [
  { k: 'waystone_small', title: 'Squat waystone with an incised pointing arrow and a worn bar, mossed on its north face', at: 'floor', paint: waystoneSmall },
  { k: 'milestone', title: 'Dressed milestone with a rounded head and a band of chiselled stroke numerals', at: 'floor', paint: milestone },
  { k: 'cart_wheel_broken', title: 'Cart wheel sunk in the rut: iron tyre, snapped spokes, split hub', at: 'floor', paint: cartWheel },
  { k: 'dropped_lantern', title: 'Horn lantern fallen on its side in the leaves, put out, its oil spilled', at: 'floor', paint: droppedLantern },
  { k: 'small_bones', title: 'Scatter of small animal bones: a jaw, ribs and long bones', at: 'floor', paint: smallBones },
  { k: 'wolf_skull_stake', title: 'Wolf skull set on a driven stake as a warning mark', at: 'floor', paint: wolfSkullStake },
  { k: 'scarecrow', title: 'Leaning field scarecrow on a pole and cross-bar: sack head, rag coat, straw', at: 'floor', paint: scarecrow },
  { k: 'rabbit_burrow', title: 'Grassy bank with a rabbit hole and a fan of scratched earth', at: 'floor', paint: rabbitBurrow },
  { k: 'hunter_bench', title: 'Half-log bench on splayed legs with a rolled green cloak strapped on it', at: 'floor', paint: hunterBench },
  { k: 'molehill_row', title: 'Three molehills of fresh earth in a line', at: 'floor', paint: molehills },
  { k: 'torch_stake', title: 'Roadside torch: a driven pine stake with a rag head wound on, pitch-soaked and corded, burning', at: 'floor', paint: torchStake },
];
