// The Outer Ramparts' props: a wall walk kept for war under the open sky, half of it broken. The tileset's cold night
// stone, weeds in its joints, old timber, black iron and the castle's red (tools/art/tiles.mjs TH.ramparts); the light
// from the upper right. Out of doors: the sky stands behind, so nothing is hung on a wall here, only stood or hung from beams.
import { Img } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { decoPack } from './_kit.mjs';
import { prop, Shape, render, ol, stamp, idx, chainV, chainS, rope, barrel, lumps, box, crate, cloth, bellDevice } from './_craft.mjs';

const St = E.stone, Gr = E.grass, Wd = E.wood, I = E.iron, CP = E.carpet, G = E.gold, OL = St[0];
const fletch = (img, x, y) => { img.px(x, y, E.wax[1]); img.px(x + 1, y, E.wax[0]); img.px(x, y + 1, E.wax[0]); };
// weeds: tufts in a joint
const tuft = (img, x, yb, h, flip) => { for (let k = 0; k < 4; k++) { const dx = [-2, -1, 1, 2][k] * (flip ? -1 : 1), hh = h - Math.abs(dx) * 1.5; for (let j = 0; j < hh; j++) img.px(x + Math.round(dx * (j / hh) * 1.5), yb - j, Gr[j > hh - 2 ? 5 : j > hh * 0.5 ? 4 : 3]); } };

// a fire basket on its pole
function cresset() {
  const w = 18, h = 60, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(8, 16, 2, 40, 1); sh.poly([[3, 56], [15, 56], [11, 52], [7, 52]], 1);
  for (const x of [2, 6, 11, 15]) sh.line(x, 6, 9 + (x - 8.5) * 0.3, 16, 2, 1); sh.rect(1, 5, 16, 2, 2); sh.rect(5, 12, 8, 1, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box', hi: 1 } });
  lumps(img, [[6, 5, 3, 2], [11, 5, 3, 2]], I, 0); for (let x = 3; x < 15; x++) img.px(x, 4, E.flame[x % 3 ? 1 : 2]);
  return { img: ol(img, OL), flame: [[5, 4], [9, 3], [13, 4]] };
}
// a mangonel, its arm snapped and the sling hanging
function catapult() {
  const w = 64, h = 42, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 34, 58, 4, 1); sh.line(14, 34, 22, 14, 1, 3); sh.line(34, 34, 24, 14, 1, 3); sh.rect(18, 12, 10, 4, 2);
  sh.line(22, 16, 44, 30, 3, 3); sh.line(23, 14, 12, 4, 3, 3);
  sh.ell(8, 38, 5, 5, 4); sh.ell(52, 38, 5, 5, 4);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: Wd, b: 3, mode: 'flat', tone: (x, y) => (y % 3 === 0 ? -1 : 0) }, 4: { R: Wd, b: 2, mode: 'ball' } });
  stamp(img, ['ab.', '.ab', 'b.a', '.b.'], { a: Wd[4], b: Wd[1] }, 11, 2);
  rope(img, 44, 30, 47, 38, E.earth, 4); const c = new Shape(w, h); c.ell(48, 39, 3, 2, 1); render(img, c, { 1: { R: E.earth, b: 3, mode: 'ball' } });
  for (const x of [8, 52]) { img.px(x, 38, I[3]); img.px(x + 1, 38, I[4]); }
  lumps(img, [[56, 30, 4, 4]], St, 3);
  return ol(img, OL);
}
// sheaves of arrows in a wicker basket
function arrows() {
  const w = 20, h = 34, img = new Img(w, h);
  for (const [x, t] of [[5, 2], [7, 0], [9, 3], [11, 1], [13, 2], [15, 4]]) { for (let y = t + 3; y < 22; y++) img.px(x, y, Wd[4]); fletch(img, x - 1, t + 1); img.px(x, t, I[4]); }
  const sh = new Shape(w, h); sh.poly([[3, 18], [17, 18], [16, 34], [4, 34]], 1); render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl', tone: (x, y) => ((x + y) % 4 < 2 ? 0 : -1) } });
  for (let x = 3; x < 17; x++) img.px(x, 18, Wd[4]); return ol(img, OL);
}
// stone shot stacked for the engines
function shot() { const img = new Img(34, 20); lumps(img, [[5, 16, 4.5], [14, 16, 4.5], [23, 16, 4.5], [10, 9, 4.5], [19, 9, 4.5], [14.5, 3.5, 3.5], [30, 17, 3]], St, 3); return ol(img, OL); }
// a cauldron of pitch over its fire, the ladle in it
function pitch() {
  const w = 30, h = 32, img = new Img(w, h), sh = new Shape(w, h);
  sh.ell(15, 13, 11, 9, 1); sh.rect(4, 5, 22, 6, 1); sh.rect(3, 4, 24, 2, 2); for (const x of [6, 23]) sh.line(x, 20, x + (x < 15 ? -2 : 2), 30, 3, 2);
  sh.line(20, 4, 27, -4, 4, 2);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box' }, 3: { R: I, b: 2, mode: 'flat' }, 4: { R: Wd, b: 3, mode: 'cyl' } });
  for (let x = 5; x < 25; x++) img.px(x, 4, x % 5 === 0 ? I[2] : E.earth[0]);
  lumps(img, [[11, 30, 3, 2], [17, 30, 3, 2]], Wd, 1);
  return { img: ol(img, OL), flame: [[11, 29], [15, 28], [19, 29]] };
}
// a rack of spears
function spears() {
  const w = 34, h = 54, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(1, 20, 32, 3, 1); sh.rect(1, 44, 32, 3, 1); sh.rect(2, 20, 3, 34, 1); sh.rect(29, 20, 3, 34, 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' } });
  for (const [x, t] of [[8, 6], [13, 2], [18, 5], [23, 1], [27, 7]]) { for (let y = t + 6; y < 52; y++) img.px(x, y, Wd[y < 21 ? 4 : 3]); const s = new Shape(w, h); s.poly([[x - 1.5, t + 6], [x + 2.5, t + 6], [x + 0.5, t]], 1); render(img, s, { 1: { R: I, b: 3, mode: 'box', hi: 2 } }); }
  return ol(img, OL);
}
// stakes lashed into a barricade
function stakes() {
  const w = 44, h = 28, img = new Img(w, h), sh = new Shape(w, h);
  sh.line(2, 27, 14, 3, 1, 3); sh.line(12, 27, 24, 5, 1, 3); sh.line(22, 27, 34, 2, 1, 3); sh.line(42, 27, 30, 4, 2, 3); sh.line(32, 27, 20, 6, 2, 3); sh.rect(1, 18, 42, 3, 3);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'flat', tone: (x, y) => (y < 8 ? 1 : 0) }, 2: { R: Wd, b: 2, mode: 'flat' }, 3: { R: Wd, b: 3, mode: 'box' } });
  for (const x of [8, 19, 29, 37]) rope(img, x, 17, x + 2, 21, E.earth, 4);
  return ol(img, OL);
}
// a crate of crossbow bolts
function bolts() { const w = 28, h = 26, img = new Img(w, h); for (const x of [5, 8, 11, 14, 17, 20, 23]) { for (let y = 2; y < 10; y++) img.px(x, y, Wd[4]); img.px(x, 1, I[4]); img.px(x - 1, 2, I[3]); fletch(img, x, 8); }
  crate(img, 1, 8, 26, 18, Wd, 3); return ol(img, OL); }
// a merlon that fell from the parapet, its arrow slit still in it
function merlon() { const w = 30, h = 28, img = new Img(w, h), sh = new Shape(w, h); sh.poly([[2, 6], [26, 2], [29, 26], [1, 28]], 1); render(img, sh, { 1: { R: St, b: 3, mode: 'box', tone: (x, y) => ((Math.floor((y + x * 0.15) / 9)) % 2 ? 0 : -1) } });
  for (let y = 9; y < 22; y++) { img.px(14, y, St[0]); img.px(15, y, St[1]); } for (let k = 0; k < 9; k++) img.px(4 + k * 2, 16 + Math.round(Math.sin(k) * 1.5), St[1]);
  tuft(img, 4, 27, 4); lumps(img, [[27, 27, 2, 1]], St, 3); return ol(img, OL); }
// the watch bell on its frame, to call the wall to arms
function alarm() {
  const w = 30, h = 48, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(3, 2, 3, 46, 1); sh.rect(24, 2, 3, 46, 1); sh.rect(1, 0, 28, 4, 1); sh.line(4, 47, 1, 47, 1, 1);
  for (let y = 6; y < 26; y++) { const v = (y - 6) / 20, r = 3 + v * 4 + (v > 0.8 ? (v - 0.8) * 12 : 0); sh.rect(Math.round(15 - r), y, Math.round(r * 2), 1, 2); }
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: E.bronze, b: 3, mode: 'cyl' } }); bellDevice(img, 15, 11, G, 2);
  rope(img, 15, 26, 17, 44, E.earth, 4); for (const x of [14, 16]) img.px(x, 4, I[3]); img.px(15, 5, I[3]);
  return ol(img, OL);
}
// a weather vane on its mast: the bell for a cock, the letters of the winds
function vane() {
  const w = 30, h = 78, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(14, 14, 2, 60, 1); sh.poly([[9, 78], [21, 78], [18, 72], [12, 72]], 2); sh.rect(5, 26, 20, 1, 1);
  sh.rect(3, 6, 22, 2, 1); sh.poly([[24, 4], [29, 7], [24, 10]], 1); sh.poly([[1, 4], [5, 4], [5, 10], [1, 10], [3, 7]], 1);
  render(img, sh, { 1: { R: I, b: 3, mode: 'box', hi: 1 }, 2: { R: St, b: 3, mode: 'box' } });
  bellDevice(img, 15, 0, E.bronze, 4); stamp(img, ['a.a', 'aaa', 'a.a'], { a: I[4] }, 2, 22); stamp(img, ['aa.', 'a.a', 'aa.'], { a: I[4] }, 25, 22);
  return ol(img, OL);
}
// a rain butt
function rainButt() { const img = new Img(22, 30); barrel(img, 11, 30, 18, 24, Wd, I); for (let x = 4; x < 18; x++) img.px(x, 6, E.water[x > 13 ? 3 : 2]); tuft(img, 3, 29, 4, true); return ol(img, OL); }
// shields stacked against the parapet, a helm on top
function shields() {
  const w = 34, h = 26, img = new Img(w, h), sh = new Shape(w, h);
  sh.poly([[2, 8], [16, 8], [16, 18], [9, 26], [2, 18]], 1); sh.poly([[14, 6], [28, 6], [28, 17], [21, 25], [14, 17]], 2); sh.ell(27, 8, 6, 6, 3); sh.rect(21, 8, 12, 3, 3);
  render(img, sh, { 1: { R: CP, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: I, b: 3, mode: 'ball' } });
  bellDevice(img, 9, 11, G, 2); for (let x = 22; x < 33; x++) img.px(x, 9, I[0]); for (let y = 7; y < 23; y++) img.px(21, y, I[3]);
  return ol(img, OL);
}
// a pennon on a lance, the lance stood in a block
function pennon() {
  const w = 22, h = 84, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(5, 6, 2, 72, 1); sh.poly([[4, 6], [8, 6], [6, 0]], 2); sh.rect(1, 76, 10, 8, 3);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box', hi: 2 }, 3: { R: St, b: 3, mode: 'box' } });
  for (let j = 0; j < 12; j++) for (let i = 0; i < 15; i++) { const tail = i > 8 ? Math.abs(j - 5.5) < (15 - i) * 0.6 + (j > 5 ? -1 : 0) : true; const wave = Math.round(Math.sin(i * 0.6) * 1); if (tail) img.px(7 + i, 9 + j + wave, CP[2 + (j < 2 ? 1 : 0) + (i % 5 === 3 ? -1 : 0) - (j > 9 ? 1 : 0)]); }
  return ol(img, OL);
}
// a great crossbow on a stand, spanned
function arbalest() {
  const w = 40, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.line(8, 30, 16, 16, 1, 2); sh.line(26, 30, 18, 16, 1, 2); sh.rect(4, 12, 32, 4, 2); sh.curve([[34, 2], [38, 14], [34, 26]], 3, 2); sh.ell(6, 14, 3, 3, 4);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: I, b: 2, mode: 'box', hi: 1 }, 4: { R: I, b: 3, mode: 'ball' } });
  for (let y = 3; y < 26; y++) img.px(Math.round(34 - Math.sin(((y - 3) / 23) * Math.PI) * 0), y, E.wax[0]);
  for (let x = 14; x < 34; x++) img.px(x, 11, Wd[4]); img.px(34, 11, I[4]); fletch(img, 14, 10);
  return ol(img, OL);
}
// a war banner hung from a beam, torn
function bannerHung() { const w = 26, h = 76, img = new Img(w, h); for (let x = 0; x < w; x++) { img.px(x, 0, Wd[3]); img.px(x, 1, Wd[1]); }
  cloth(img, 3, 2, 20, 70, CP, 2, { bottom: 'tatter', trim: G }); bellDevice(img, 13, 18, G, 2);
  for (const [x, y] of [[7, 40], [15, 52], [10, 60]]) { img.px(x, y, OL); img.px(x + 1, y, OL); img.px(x, y + 1, OL); }
  return ol(img, OL); }
// a hoist pulley, a bucket of stones on its rope
function hoist() { const w = 24, h = 96, img = new Img(w, h), sh = new Shape(w, h); sh.rect(10, 0, 4, 4, 1); sh.rect(6, 4, 12, 12, 2); sh.ell(12, 10, 4, 4, 3);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' }, 3: { R: I, b: 3, mode: 'ball' } });
  rope(img, 8, 16, 8, 60, E.earth, 4); rope(img, 16, 16, 16, 78, E.earth, 4); chainS(img, 10, 80, 16, 78, I, 0); chainS(img, 16, 78, 22, 80, I, 0);
  const b = new Img(1, 1); const bb = new Img(w, h); barrel(bb, 16, 94, 12, 13, Wd, I, { hoops: [84, 91], lid: 1 }); img.blit(bb, 0, 0); lumps(img, [[13, 81, 2, 1.5], [18, 81, 2, 1.5]], St, 3);
  return ol(img, OL); }
// an iron lantern on a bracket hung from the beam
function lantern() { const w = 16, h = 56, img = new Img(w, h); chainV(img, 8, 0, 36, I); const sh = new Shape(w, h); sh.poly([[4, 40], [12, 40], [8, 36]], 1); sh.rect(3, 40, 10, 2, 1); sh.rect(3, 52, 10, 2, 1); for (const x of [3, 12]) sh.rect(x, 42, 1, 10, 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box', hi: 1 } }); for (let y = 42; y < 52; y++) for (let x = 4; x < 12; x++) img.px(x, y, y > 47 ? E.flame[0] : E.mist[0]); for (let y = 47; y < 52; y++) { img.px(7, y, E.wax[1]); img.px(8, y, E.wax[2]); }
  return { img: ol(img, OL), flame: [[8, 47]] }; }
// a crow cage from the beam: the crows sit on it, not in it
function crowCage() { const w = 24, h = 74, img = new Img(w, h); chainV(img, 12, 0, 32, I); const sh = new Shape(w, h);
  for (let y = 36; y < 70; y++) for (let x = 3; x < 21; x++) { const top = y < 42 && Math.hypot((x + 0.5 - 12) / 9, (y - 42) / 6) > 1; if (top) continue; if (x % 4 === 3 || y === 69 || y === 54) sh.set(x, y, 1); }
  for (let x = 4; x < 21; x++) if (Math.hypot((x + 0.5 - 12) / 9, 0.83) <= 1.05) sh.set(x, 37, 1); render(img, sh, { 1: { R: I, b: 3, mode: 'box', hi: 1 } });
  const crow = (x, y, f) => stamp(img, f ? ['..aa.', '.abba', 'aaaa.', '.aa..', '..a..'] : ['.aa..', 'abba.', '.aaaa', '..aa.', '..a..'], { a: Z.hair[0], b: Z.hair[2] }, x, y);
  crow(4, 31, false); crow(15, 32, true); img.px(6, 32, G[3]); img.px(18, 33, G[3]);
  return ol(img, OL); }
const weeds = () => { const img = new Img(36, 8); tuft(img, 4, 7, 6); tuft(img, 9, 7, 4, true); tuft(img, 22, 7, 7); tuft(img, 30, 7, 4); for (let x = 12; x < 20; x++) img.px(x, 7, Gr[x % 3 ? 2 : 3]); return ol(img, OL); };
const stones = () => { const img = new Img(32, 8); lumps(img, [[5, 5, 4, 3], [13, 6, 3, 2], [24, 5, 5, 3]], St, 3); return ol(img, OL); };
const spent = () => { const img = new Img(40, 6); for (const [x0, y0, x1, y1] of [[2, 4, 16, 3], [12, 5, 24, 5], [26, 3, 38, 4]]) { const n = x1 - x0; for (let k = 0; k <= n; k++) img.px(x0 + k, Math.round(y0 + (y1 - y0) * k / n), Wd[4]); img.px(x1 + 1, y1, I[4]); fletch(img, x0, y0 - 1); } return ol(img, OL); };

export const bake = () => decoPack([
  prop('cresset', 'floor', cresset, { weight: 2 }),
  prop('catapult', 'floor', catapult, { weight: 0.6 }),
  prop('arrows', 'floor', arrows, { weight: 2 }),
  prop('shot', 'floor', shot, { weight: 2 }),
  prop('pitch', 'floor', pitch),
  prop('spears', 'floor', spears),
  prop('stakes', 'floor', stakes),
  prop('bolts', 'floor', bolts),
  prop('merlon', 'floor', merlon, { weight: 2 }),
  prop('alarm', 'floor', alarm, { weight: 0.6 }),
  prop('vane', 'floor', vane, { weight: 0.6 }),
  prop('rainButt', 'floor', rainButt),
  prop('shields', 'floor', shields),
  prop('pennon', 'floor', pennon),
  prop('arbalest', 'floor', arbalest),
  prop('bannerHung', 'ceil', bannerHung, { weight: 2 }),
  prop('hoist', 'ceil', hoist),
  prop('lantern', 'ceil', lantern, { weight: 2 }),
  prop('crowCage', 'ceil', crowCage),
  prop('weeds', 'floor', weeds, { layer: 'front', weight: 3 }),
  prop('stones', 'floor', stones, { layer: 'front' }),
  prop('spent', 'floor', spent, { layer: 'front' }),
], { density: { floor: 12, wall: 0, ceil: 4, front: 3 } });
