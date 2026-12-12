// The Oubliette's props: the pit where the castle put those it meant to forget, and the room where it asked them
// questions. The tileset's deep night stone, black iron, moss, bone, old oak and the cold mist that comes down the
// grilles (tools/art/tiles.mjs TH.oubliette); light from the upper right.
import { Img } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { decoPack } from './_kit.mjs';
import { prop, Shape, render, ol, stamp, idx, chainV, chainS, rope, barrel, lumps, box, straw, bone, skull, skullS, cloth } from './_craft.mjs';

const D = E.deep, St = E.stone, I = E.iron, Gr = E.grass, B = [E.deep[1], Z.bone[0], Z.bone[1], Z.bone[2]], Wd = E.wood, MS = E.mist, RG = Z.ragB, OL = D[0];
const RAT = ['..aa.....', '.abba.aa.', 'abbbbbbac', '.a..a..cc'];
const rat = (img, x, y, flip) => stamp(img, flip ? RAT.map((r) => [...r].reverse().join('')) : RAT, { a: Z.hair[1], b: Z.hair[2], c: Z.gut[1] }, x, y);
const manacle = (img, cx, cy) => { const s = new Shape(img.w, img.h); s.ring(cx, cy, 1.6, 3.4, 1); render(img, s, { 1: { R: I, b: 3, mode: 'box', hi: 1 } }); };

// a cage on the floor, too low to stand in, and who was left in it
function floorCage() {
  const w = 32, h = 36, img = new Img(w, h), sh = new Shape(w, h);
  for (let y = 6; y < 32; y++) for (let x = 3; x < 29; x++) img.px(x, y, D[0]);
  skull(img, 10, 14, B); bone(img, 10, 24, 20, 22, B); bone(img, 13, 29, 23, 30, B); for (let k = 0; k < 4; k++) { img.px(15 + k * 2, 25, B[2]); img.px(15 + k * 2, 26, B[1]); }
  sh.rect(1, 32, 30, 4, 2); sh.rect(1, 2, 30, 4, 2); for (let x = 3; x < 30; x += 5) sh.rect(x, 6, 2, 26, 1); sh.rect(14, 0, 4, 2, 2);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'box' } });
  return ol(img, OL);
}
// the slop bucket and the water bucket, which look alike
function buckets() { const w = 28, h = 18, img = new Img(w, h); barrel(img, 7, 18, 12, 12, Wd, I, { hoops: [9, 15], lid: 1 }); barrel(img, 20, 18, 12, 10, Wd, I, { hoops: [11, 15], lid: 1 });
  for (let x = 2; x < 12; x++) img.px(x, 6, E.water[1]); for (let x = 15; x < 25; x++) img.px(x, 8, Gr[1]);
  const s = new Shape(w, h); s.ring(7, 6, 4.5, 5.8, 1, -Math.PI, 0); render(img, s, { 1: { R: I, b: 2, mode: 'flat' } }); return ol(img, OL); }
// a rats' nest of straw, rag and bone, eyes in it
function ratNest() { const w = 34, h = 16, img = new Img(w, h); straw(img, 1, 33, 15, 9, Z.ragB); const r = new Shape(w, h); r.poly([[6, 15], [12, 9], [20, 10], [16, 15]], 1); render(img, r, { 1: { R: Z.rag, b: 2, mode: 'box', hi: 1 } });
  bone(img, 20, 9, 28, 12, B); for (const [x, y] of [[9, 12], [24, 13]]) { img.px(x, y, Z.eyeGlow); img.px(x + 2, y, Z.eyeGlow); } rat(img, 24, 2, false); return ol(img, OL); }
// bones, heaped where they were thrown down
function bonePile() { const w = 38, h = 20, img = new Img(w, h); for (const [a, b, c, d] of [[2, 17, 16, 15], [10, 18, 24, 18], [20, 16, 34, 18], [6, 13, 18, 16], [15, 12, 28, 14], [24, 11, 33, 15]]) bone(img, a, b, c, d, B);
  skull(img, 9, 6, B); skull(img, 22, 4, B, true); skullS(img, 30, 11, B); return ol(img, OL); }
// the rack: a frame, a roller at each end, the ropes to the wrists and ankles
function rack() { const w = 60, h = 28, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 12, 56, 4, 1); for (const x of [4, 52]) sh.rect(x, 16, 4, 12, 1); sh.rect(2, 8, 4, 8, 2); sh.rect(54, 8, 4, 8, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'cylH' } });
  for (const [x, a] of [[4, 0], [56, 1]]) { const s = new Shape(w, h); s.line(x - 3, 9 + a * 3, x + 3, 12 - a * 3, 1, 2); s.line(x - 3, 12, x + 3, 9, 1, 2); render(img, s, { 1: { R: Wd, b: 4, mode: 'flat' } }); }
  rope(img, 6, 10, 18, 11, Z.ragB, 2); rope(img, 54, 10, 42, 11, Z.ragB, 2); manacle(img, 20, 11); manacle(img, 40, 11);
  for (const x of [12, 30, 46]) { img.px(x, 13, I[3]); img.px(x + 1, 13, I[4]); } return ol(img, OL); }
// the questioner's table and his tools laid out on it
function toolTable() { const w = 42, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(1, 14, 40, 4, 1); sh.rect(3, 18, 3, 12, 2); sh.rect(36, 18, 3, 12, 2); sh.rect(3, 25, 36, 2, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 1, mode: 'box' } });
  const t = new Shape(w, h); t.line(4, 13, 12, 10, 1, 1); t.line(4, 11, 12, 13, 1, 1); t.ring(14, 10, 1, 2.6, 1); t.rect(16, 11, 11, 3, 2); t.rect(27, 10, 4, 4, 3); for (let x = 16; x < 27; x += 2) t.set(x, 14, 2); t.rect(33, 8, 2, 6, 1); t.rect(32, 6, 4, 2, 1);
  render(img, t, { 1: { R: I, b: 3, mode: 'flat', tone: (x) => (x % 2 ? 1 : 0) }, 2: { R: I, b: 3, mode: 'box', hi: 1 }, 3: { R: Wd, b: 3, mode: 'box' } });
  for (const [x, y] of [[10, 20], [24, 16], [25, 17]]) { img.px(x, y, E.blood[1]); img.px(x + 1, y, E.blood[1]); } return ol(img, OL); }
// a brazier with the brands left in its coals
function brands() { const w = 26, h = 36, img = new Img(w, h), sh = new Shape(w, h);
  sh.line(6, 12, 2, 2, 2, 1); sh.line(13, 12, 14, 0, 2, 1); sh.line(18, 12, 23, 3, 2, 1); sh.poly([[2, 12], [24, 12], [20, 19], [6, 19]], 1); for (const [a] of [[7], [19]]) sh.line(a, 19, a + (a < 12 ? -4 : 4), 35, 3, 2); sh.line(13, 19, 13, 35, 3, 2);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 3, mode: 'flat' }, 3: { R: I, b: 2, mode: 'flat' } });
  lumps(img, [[8, 12, 3, 2], [13, 11, 3, 2], [18, 12, 3, 2]], I, 0); for (const [x, y] of [[2, 2], [14, 0], [23, 3]]) { img.px(x, y, E.flame[3]); img.px(x + 1, y, E.flame[2]); }
  for (let x = 3; x < 23; x++) img.px(x, 13, E.flame[x % 4 ? 1 : 2]);
  return { img: ol(img, OL), flame: [[9, 11], [16, 11]] }; }
// the stocks, three holes, their staple shut
function stocks() { const w = 42, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 8, 4, 22, 1); sh.rect(36, 8, 4, 22, 1); sh.rect(0, 8, 42, 6, 2); sh.rect(0, 14, 42, 6, 2); sh.rect(0, 26, 42, 4, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box', hi: 1 } });
  for (const [x, r] of [[11, 3], [21, 2], [31, 3]]) for (let y = 14 - r; y < 14 + r; y++) for (let xx = x - r; xx < x + r; xx++) if (Math.hypot(xx + 0.5 - x, y + 0.5 - 14) < r) img.px(xx, y, D[0]);
  for (let x = 0; x < 42; x++) img.px(x, 14, Wd[1]); stamp(img, ['aa', 'ab', 'ab'], { a: I[4], b: I[2] }, 39, 12); return ol(img, OL); }
// a pallet of old straw, a blanket worn to rag
function pallet() { const w = 38, h = 12, img = new Img(w, h); straw(img, 0, 38, 11, 5, Z.ragB); cloth(img, 6, 4, 22, 7, RG, 1, { bottom: 'tatter' }); for (let x = 8; x < 26; x++) img.px(x, 4, RG[3]); return ol(img, OL); }
// the iron chair, its seat and back studded with spikes
function ironChair() { const w = 26, h = 42, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(3, 2, 4, 40, 1); sh.rect(5, 24, 18, 4, 1); sh.rect(19, 28, 3, 14, 1); sh.rect(7, 28, 2, 14, 1); sh.rect(7, 4, 2, 20, 2); sh.rect(6, 16, 16, 2, 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 1, mode: 'flat' } });
  for (let y = 5; y < 24; y += 3) { img.px(9, y, I[4]); img.px(10, y, I[2]); } for (let x = 8; x < 23; x += 3) { img.px(x, 23, I[4]); img.px(x, 22, I[3]); }
  for (const [x, y] of [[20, 16], [6, 26]]) { manacle(img, x, y + 3); } return ol(img, OL); }
// a brine barrel, a rat at its lid
function brine() { const w = 22, h = 32, img = new Img(w, h); barrel(img, 11, 32, 18, 24, Wd, I); rat(img, 6, 4, true); return ol(img, OL); }
// a cartwheel with straps, leant on the wall
function wheel() { const w = 38, h = 38, img = new Img(w, h), sh = new Shape(w, h); sh.ring(19, 19, 15, 18, 1); for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2 + 0.2; sh.line(19, 19, 19 + Math.cos(a) * 16, 19 + Math.sin(a) * 16, 2, 2); } sh.ell(19, 19, 4, 4, 3);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box', hi: 1 }, 2: { R: Wd, b: 2, mode: 'flat', tone: (x, y) => (x > 19 ? 1 : 0) }, 3: { R: I, b: 3, mode: 'ball' } });
  for (const [x, y] of [[4, 12], [33, 24]]) { manacle(img, x, y); } for (let a = 0; a < 40; a++) { const t = (a / 40) * Math.PI * 2, x = Math.round(19 + Math.cos(t) * 18.2), y = Math.round(19 + Math.sin(t) * 18.2); if (a % 5 === 0) img.px(x, y, I[3]); } return ol(img, OL); }
// manacles on short chains from a ring, at wrist height
function manacles() { const w = 26, h = 32, img = new Img(w, h), sh = new Shape(w, h); sh.rect(10, 0, 6, 4, 1); sh.ring(13, 6, 2, 3.8, 2); render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 3, mode: 'box', hi: 1 } });
  chainS(img, 12, 9, 5, 24, I, 2); chainS(img, 14, 9, 21, 22, I, 2); manacle(img, 5, 27); manacle(img, 21, 25); return ol(img, OL); }
// days counted into the stone, in fives
function tally() { const w = 26, h = 16, img = new Img(w, h); box(img, 0, 0, 26, 16, D, 3, { hi: 1 });
  for (const [x0, y0, n] of [[2, 3, 5], [10, 3, 5], [18, 3, 3], [2, 10, 5], [10, 10, 2]]) { for (let k = 0; k < Math.min(n, 4); k++) for (let j = 0; j < 4; j++) { img.px(x0 + k + (k > 0 ? k : 0), y0 + j, D[0]); img.px(x0 + k + (k > 0 ? k : 0) + 1, y0 + j, D[5]); } if (n === 5) for (let k = 0; k < 7; k++) img.px(x0 + k, y0 + 3 - Math.floor(k / 2), D[5]); }
  return ol(img, OL); }
// pincers, a hook and a saw on the wall
function wallTools() { const w = 38, h = 30, img = new Img(w, h); box(img, 0, 0, 38, 3, Wd, 2);
  const sh = new Shape(w, h); sh.line(5, 3, 3, 24, 1, 1); sh.line(6, 3, 8, 24, 1, 1); sh.ring(5, 4, 1, 2.6, 1); sh.rect(15, 3, 2, 14, 1); sh.ring(13, 18, 2, 3.6, 2, -Math.PI * 0.2, Math.PI * 1.1); sh.rect(22, 3, 5, 3, 3); sh.rect(23, 6, 6, 20, 2); sh.rect(32, 3, 2, 20, 1); sh.poly([[30, 22], [36, 22], [33, 28]], 2);
  render(img, sh, { 1: { R: I, b: 3, mode: 'flat', tone: (x) => (x % 2 ? 1 : 0) }, 2: { R: I, b: 3, mode: 'box', hi: 1 }, 3: { R: Wd, b: 3, mode: 'box' } });
  for (let y = 7; y < 26; y += 2) img.px(23, y, I[1]); return ol(img, OL); }
// a scourge of knotted cords on a hook
function scourge() { const w = 16, h = 36, img = new Img(w, h); img.px(7, 0, I[4]); img.px(8, 1, I[3]); const sh = new Shape(w, h); sh.rect(6, 2, 3, 12, 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' } });
  for (const [dx, l] of [[-5, 20], [-3, 22], [-1, 21], [1, 22], [3, 20], [5, 18]]) { for (let j = 0; j < l; j++) img.px(7 + Math.round(dx * (j / l)), 14 + j, j % 6 === 5 ? RG[3] : RG[1]); } return ol(img, OL); }
// a grating high in the wall, the night's mist breathing in through it
function grille() { const w = 26, h = 22, img = new Img(w, h); box(img, 0, 0, 26, 22, St, 3); for (let y = 4; y < 18; y++) for (let x = 4; x < 22; x++) img.px(x, y, (x + y) % 7 < 2 ? MS[1] : MS[0]);
  for (const x of [7, 12, 17]) for (let y = 4; y < 18; y++) { img.px(x, y, I[2]); img.px(x + 1, y, I[3]); } for (let x = 4; x < 22; x++) { img.px(x, 10, I[3]); img.px(x, 11, I[1]); }
  for (let x = 4; x < 22; x++) img.px(x, 18, St[5]); for (let j = 0; j < 4; j++) img.px(19, 19 + j, Gr[2]); return ol(img, OL); }
// a torch in an iron ring
function torch() { const w = 14, h = 30, img = new Img(w, h), sh = new Shape(w, h); sh.rect(5, 20, 4, 8, 1); sh.rect(3, 26, 8, 2, 1); sh.line(7, 22, 7, 14, 2, 2); sh.poly([[4, 8], [10, 8], [9, 14], [5, 14]], 3);
  render(img, sh, { 1: { R: I, b: 3, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'cyl' }, 3: { R: RG, b: 1, mode: 'box', hi: 1, tone: (x, y) => (y % 2 ? -1 : 0) } }); return { img: ol(img, OL), flame: [[7, 8]] }; }
// chains from the vault, a hook on each
function hookChains() { const w = 24, h = 100, img = new Img(w, h); for (const [x, l] of [[5, 56], [12, 84], [19, 40]]) { chainV(img, x, 0, l, I); const s = new Shape(w, h); s.ring(x, l + 5, 2, 3.6, 1, -Math.PI * 0.15, Math.PI * 1.05); s.rect(x - 1, l, 2, 3, 1); render(img, s, { 1: { R: I, b: 3, mode: 'box', hi: 1 } }); } return ol(img, OL); }
// the strappado: a pulley, its rope and the cuffs at the end
function strappado() { const w = 24, h = 96, img = new Img(w, h), sh = new Shape(w, h); sh.rect(10, 0, 4, 4, 1); sh.rect(6, 4, 12, 12, 2); sh.ell(12, 10, 4, 4, 3);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: I, b: 3, mode: 'ball' } });
  rope(img, 8, 16, 8, 40, RG, 3); rope(img, 16, 16, 16, 84, RG, 3); chainS(img, 14, 85, 10, 92, I, 0); chainS(img, 18, 85, 22, 90, I, 0); manacle(img, 9, 93); manacle(img, 21, 91); return ol(img, OL); }
// an iron lamp let down on its chain
function lamp() { const w = 18, h = 62, img = new Img(w, h); chainV(img, 9, 0, 46, I); const sh = new Shape(w, h); sh.poly([[1, 50], [17, 50], [13, 56], [5, 56]], 1); for (const s of [-1, 1]) sh.line(9, 46, 9 + s * 7, 50, 2, 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 3, mode: 'flat' } }); for (let x = 3; x < 15; x++) img.px(x, 50, E.flame[0]); return { img: ol(img, OL), flame: [[6, 50], [12, 50]] }; }
// roots come through the vault, moss hanging off them
function roots() { const w = 36, h = 60, img = new Img(w, h), sh = new Shape(w, h); sh.curve([[6, 0], [4, 14], [9, 30]], 1, 2); sh.curve([[18, 0], [20, 20], [15, 46]], 1, 2); sh.curve([[28, 0], [30, 10], [32, 22]], 1, 2); sh.curve([[20, 20], [26, 26], [27, 36]], 1, 1);
  render(img, sh, { 1: { R: E.bark, b: 3, mode: 'flat', tone: (x, y) => ((x + y) % 5 === 0 ? -1 : 0) } });
  for (const [x, y, l] of [[5, 10, 10], [9, 28, 8], [19, 14, 16], [16, 40, 12], [31, 18, 8], [26, 32, 9]]) for (let j = 0; j < l; j++) { img.px(x, y + j, Gr[j < 2 ? 3 : j > l - 3 ? 1 : 2]); if (j < l - 4) img.px(x + 1, y + j, Gr[j < 3 ? 2 : 1]); }
  return ol(img, OL); }
const bonesFront = () => { const img = new Img(34, 9); bone(img, 2, 6, 14, 5, B); bone(img, 18, 7, 30, 6, B); skullS(img, 12, 3, B); return ol(img, OL); };
const ratFront = () => { const img = new Img(20, 8); bone(img, 1, 6, 12, 6, B); rat(img, 9, 2, false); return ol(img, OL); };

export const bake = () => decoPack([
  prop('floorCage', 'floor', floorCage),
  prop('buckets', 'floor', buckets, { weight: 2 }),
  prop('ratNest', 'floor', ratNest, { weight: 2 }),
  prop('bonePile', 'floor', bonePile, { weight: 2 }),
  prop('rack', 'floor', rack, { weight: 0.6 }),
  prop('toolTable', 'floor', toolTable),
  prop('brands', 'floor', brands),
  prop('stocks', 'floor', stocks),
  prop('pallet', 'floor', pallet, { weight: 2 }),
  prop('ironChair', 'floor', ironChair, { weight: 0.6 }),
  prop('brine', 'floor', brine),
  prop('wheel', 'floor', wheel),
  prop('manacles', 'wall', manacles, { weight: 3, lift: [2, 5] }),
  prop('tally', 'wall', tally, { weight: 2, lift: [2, 4] }),
  prop('wallTools', 'wall', wallTools, { lift: [2, 5] }),
  prop('scourge', 'wall', scourge, { lift: [2, 4] }),
  prop('grille', 'wall', grille, { lift: [8, 12] }),
  prop('torch', 'wall', torch, { weight: 2, lift: [3, 6] }),
  prop('hookChains', 'ceil', hookChains, { weight: 2 }),
  prop('strappado', 'ceil', strappado),
  prop('lamp', 'ceil', lamp),
  prop('roots', 'ceil', roots, { weight: 2 }),
  prop('bonesFront', 'floor', bonesFront, { layer: 'front', weight: 2 }),
  prop('ratFront', 'floor', ratFront, { layer: 'front' }),
], { density: { floor: 20, wall: 10, ceil: 4, front: 2 } });
