// columns and posts (at: floor): see the roster in _extras_a.mjs
import { D, Img, Shape, render, ST, HL, DP, GR, LF, WD, BK, IR, EA, hash, idx, up, dn, hl, vl, rc, over, lineC, oak, peg, ashlar, mossCap, done, bx, cy, ba } from './_extras_kit.mjs';

const stoneBlock = (img, x, y, w, h, b = 4) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b; if (j === 0) t = b + 2; else if (i === w - 1) t = b + 1; if (j === h - 1) t = b - 2; else if (i === 0) t = b - 2; img.px(x + i, y + j, ST[t]); } };
// lean the face: left strip darker, right strip lighter, over what is already drawn
const faceShade = (img, x0, x1, y0, y1) => { for (let y = y0; y <= y1; y++) { for (let i = 0; i < 3; i++) if (img.a(x0 + i, y)) img.px(x0 + i, y, dn(img.get(x0 + i, y), 1)); for (let i = 0; i < 2; i++) if (img.a(x1 - i, y)) img.px(x1 - i, y, up(img.get(x1 - i, y), 1)); } };

function postJetty() {
  const img = new Img(26, 118);
  oak(img, 8, 12, 10, 94, { vert: true, seed: 2 }); oak(img, 0, 0, 26, 11, { vert: false, seed: 3 });
  for (let x = 0; x < 26; x++) img.px(x, 10, WD[1]);
  for (let y = 11; y < 26; y++) { const w = Math.round(8 - (y - 11) * 0.53); for (let i = 0; i < w; i++) { img.px(8 - 1 - i, y, idx(WD, i === 0 ? 3 : 3 + (i === w - 1 ? 1 : 0))); img.px(18 + i, y, idx(WD, i === w - 1 ? 4 : 3)); } }
  for (let y = 11; y < 26; y++) { const w = Math.round(8 - (y - 11) * 0.53); img.px(8 - w, y, WD[2]); img.px(17 + w, y, WD[5]); }
  peg(img, 3, 3); peg(img, 21, 3); peg(img, 12, 16); vl(img, 8, 26, 78, WD[2]); vl(img, 17, 26, 78, WD[4]);
  for (let y = 44; y < 100; y += 14) hl(img, 9, y, 8, WD[2]);
  stoneBlock(img, 5, 106, 16, 6, 4); stoneBlock(img, 3, 112, 20, 6, 4); hl(img, 4, 117, 18, ST[1]);
  for (let x = 8; x < 18; x++) { img.px(x, 105, ST[2]); img.px(x, 104, WD[1]); }
  return done(img); }

function pierStone() {
  const img = new Img(28, 112);
  ashlar(img, 4, 9, 20, 91, { ch: 10, bw: 20, b: 4, seed: 4 }); faceShade(img, 4, 23, 9, 99);
  for (const [y, x, w, h] of [[0, 3, 22, 3], [3, 1, 26 - 0, 3], [6, 3, 22, 3]]) stoneBlock(img, x, y, Math.min(w, 28 - x), h, 5);
  for (const [y, x, w, h] of [[100, 3, 22, 4], [104, 1, 26, 8]]) stoneBlock(img, x, y, w, h, 4);
  hl(img, 1, 108, 26, ST[2]);
  for (let y = 70; y < 100; y++) for (let x = 4; x < 12; x++) if (img.a(x, y) && hash(x >> 1, y >> 1, 5) > 0.72 - (y - 70) * 0.004) img.px(x, y, GR[2]);
  return done(img); }

function lampStandard() {
  const img = new Img(22, 124), sh = new Shape(22, 124);
  sh.rect(8, 22, 4, 82, 1); sh.rect(5, 100, 10, 6, 2); sh.rect(3, 106, 14, 18, 3); sh.rect(2, 120, 16, 4, 3); sh.rect(6, 17, 8, 5, 2);
  render(img, sh, { 1: cy(IR, 3), 2: bx(IR, 3, { hi: 2 }), 3: bx(IR, 3, { hi: 2 }) });
  for (const y of [24, 60, 98]) { rc(img, 6, y, 8, 3, IR[3]); hl(img, 6, y, 8, IR[5]); hl(img, 6, y + 2, 8, IR[1]); }
  for (let y = 108; y < 120; y++) { img.px(7, y, IR[2]); img.px(12, y, IR[4]); }
  hl(img, 3, 106, 14, IR[5]); hl(img, 2, 120, 16, IR[4]);
  // the lamplighter's ladder bar, a finial, and the scroll that carries the lantern hook
  rc(img, 1, 34, 20, 2, IR[4]); hl(img, 1, 34, 20, IR[5]); rc(img, 0, 33, 2, 4, IR[4]); rc(img, 20, 33, 2, 4, IR[5]);
  for (let y = 5; y < 17; y++) { const w = Math.round(3.5 - (y - 5) * 0.2); for (let i = -w; i < w; i++) img.px(10 + i, y, IR[i < 0 ? 3 : 5]); }
  rc(img, 9, 0, 2, 5, IR[4]); img.px(10, 0, IR[5]);
  for (let k = 0; k < 8; k++) { img.px(12 + k, 20 - Math.round(k * 0.4), IR[5]); img.px(12 + k, 21 - Math.round(k * 0.4), IR[3]); }
  rc(img, 19, 16, 2, 3, IR[4]); img.px(20, 19, IR[5]);
  return done(img); }

function postCartshed() {
  const img = new Img(24, 104);
  oak(img, 6, 10, 11, 86, { vert: true, seed: 8, b: 2 });
  vl(img, 6, 10, 86, WD[1]); vl(img, 16, 10, 86, WD[4]);
  oak(img, 0, 0, 24, 8, { vert: false, seed: 9, b: 2 }); hl(img, 0, 8, 24, WD[1]);
  for (let y = 8; y < 24; y++) { const w = Math.round(9 - (y - 8) * 0.55); for (let i = 0; i < w; i++) img.px(5 - i, y, WD[i === w - 1 ? 1 : 2]); }
  peg(img, 11, 3); peg(img, 18, 3);
  // iron ring for the hitching rope, and the rope-worn groove under it
  rc(img, 17, 52, 3, 5, IR[4]); hl(img, 17, 52, 3, IR[5]); rc(img, 18, 54, 1, 2, 0);
  hl(img, 7, 58, 9, WD[1]); hl(img, 7, 59, 9, WD[2]);
  for (let y = 96; y < 104; y++) for (let x = 2; x < 22; x++) img.px(x, y, ST[y === 96 ? 5 : y > 101 ? 2 : x > 17 ? 4 : 3]);
  hl(img, 2, 103, 20, ST[1]); for (let x = 8; x < 18; x++) img.px(x, 95, WD[1]);
  return done(img); }

function pillarArcade() {
  const img = new Img(28, 118), sh = new Shape(28, 118), cx = 14;
  sh.turn(cx, [[12, 11], [14, 10], [18, 8.6], [30, 8.2], [70, 8.8], [100, 8.2], [102, 9.5], [104, 11], [106, 12.5], [108, 13], [112, 13], [118, 13]], 1);
  render(img, sh, { 1: cy(ST, 4) });
  for (const y of [28, 52, 76]) { hl(img, 6, y, 16, ST[1]); hl(img, 6, y - 1, 16, ST[5]); }
  for (const y of [101, 104]) { hl(img, 1, y, 26, ST[1]); }
  // cushion capital with scallops and a square abacus
  for (let y = 4; y < 13; y++) { const w = Math.round(8 + (13 - y) * 0.2 + (12 - y) * -0.1 + 4.5 - (y - 4) * 0.0); for (let x = cx - w - 1; x < cx + w + 1; x++) img.px(x, y, ST[x > cx + 3 ? 5 : x < cx - 5 ? 3 : 4]); }
  for (const x of [8, 14, 20]) { vl(img, x, 6, 6, ST[2]); vl(img, x + 1, 6, 5, ST[6]); }
  stoneBlock(img, 0, 0, 28, 4, 5); hl(img, 0, 3, 28, ST[2]);
  stoneBlock(img, 0, 110, 28, 8, 4); hl(img, 0, 109, 28, ST[2]);
  for (let y = 60; y < 110; y++) for (let x = 6; x < 14; x++) if (img.a(x, y) && hash(x >> 1, y >> 1, 8) > 0.82) img.px(x, y, GR[2]);
  return done(img); }

function gatepost() {
  const img = new Img(26, 112), sh = new Shape(26, 112);
  sh.ell(13, 6.5, 6, 6.5, 1);
  render(img, sh, { 1: ba(ST, 4) });
  rc(img, 10, 12, 6, 3, ST[3]); hl(img, 10, 12, 6, ST[5]);
  stoneBlock(img, 1, 14, 24, 6, 5); hl(img, 1, 19, 24, ST[2]);
  ashlar(img, 4, 20, 18, 80, { ch: 10, bw: 18, b: 4, seed: 7 }); faceShade(img, 4, 21, 20, 99);
  stoneBlock(img, 2, 100, 22, 12, 4); hl(img, 2, 106, 22, ST[2]);
  for (const y of [34, 70]) { rc(img, 21, y, 4, 3, IR[4]); hl(img, 21, y, 4, IR[5]); rc(img, 24, y - 1, 2, 5, IR[3]); hl(img, 24, y - 1, 2, IR[5]); }
  for (const y of [36, 72]) vl(img, 22, y + 3, 3, IR[1]);
  for (let y = 80; y < 100; y++) for (let x = 4; x < 10; x++) if (img.a(x, y) && hash(x >> 1, y >> 1, 3) > 0.7) img.px(x, y, GR[2]);
  return done(img); }

export const ITEMS_D = [
  D('post_jetty', 'Oak post under a jetty beam with knee braces, on a stone foot', 'floor', 26, 118, postJetty),
  D('pier_stone', 'Square stone pier in 10 px courses with moulded cap and plinth', 'floor', 28, 112, pierStone),
  D('lamp_standard', 'Cast-iron lamp standard with a ladder bar, no lamp', 'floor', 22, 124, lampStandard),
  D('post_cartshed', 'Hewn cart-shed post on a pad stone, tie beam and hitching ring', 'floor', 24, 104, postCartshed),
  D('pillar_arcade', 'Round arcade pillar with a cushion capital', 'floor', 28, 118, pillarArcade),
  D('gatepost_ball', 'Gate pillar with a ball finial and hinge pintles', 'floor', 26, 112, gatepost),
];
