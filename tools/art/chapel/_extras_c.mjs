import { Img, Shape, render, M, BZ, WD, E, idx, hash, mk, bx, cy, cH, ba, done, inLancet, outline, blob, GR } from '../cloister/_extras_kit.mjs';
import { D } from './_extras_a.mjs';
const I = (k, title, at, w, h, fn) => ({ k, title, at, layer: 'back', paint: fn });
const dimBZ = (img) => img;
// altar-step edge cap: a limestone slab with a brass nosing, the end rounded
const stepCap = () => mk(40, 14, (s) => { s.rect(0, 0, 38, 10, 1); s.rect(2, 10, 36, 4, 2); s.rect(0, 0, 40, 3, 3); }, { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 3), 3: bx(BZ, 4, { hi: 1 }) }, (img) => {
  img.vline(20, 3, 9, M[3]); img.hline(2, 37, 10, M[2]); for (let x = 4; x < 38; x += 7) img.px(x, 1, BZ[6]); img.px(39, 0, BZ[0]); img.px(39, 2, BZ[2]); for (let y = 10; y < 14; y++) img.px(2, y, M[6]); });
// pew end with a poppy-head finial and a shoulder
const pewEnd = () => mk(20, 44, (s) => { s.rect(8, 0, 4, 3, 1); s.ell(10, 5, 4, 4, 2); s.rect(8, 8, 4, 3, 3); s.rect(2, 11, 16, 3, 4); s.rect(3, 14, 14, 26, 5); s.rect(0, 40, 20, 4, 6); },
  { 1: bx(WD, 3), 2: ba(WD, 3), 3: cy(WD, 3), 4: bx(WD, 3, { hi: 1 }), 5: bx(WD, 2), 6: bx(WD, 2, { hi: 1 }) }, (img) => {
    for (const [x, y] of [[7, 4], [10, 2], [12, 6], [9, 7]]) img.px(x, y, WD[1]);       // the poppy seed head's petals
    img.hline(5, 14, 18, WD[1]); img.vline(5, 18, 36, WD[1]); img.vline(14, 18, 36, WD[4]); img.hline(5, 14, 36, WD[4]); img.hline(6, 13, 19, WD[4]); for (let y = 22; y < 33; y++) img.px(9 + (y & 1), y, WD[1]); });
// pointed-arch doorway frame: a stone surround with ring, jambs and a hood
const archFrame = () => { const W = 56, H = 84, img = new Img(W, H); const x0 = 10, S = 36, ys = 36, R = 34;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const out = inLancet(x, y, 0, W, ys + 4, 44) || (y >= ys + 4 && x >= 0 && x < W), inn = inLancet(x, y, x0, S, ys + 6, R);
    if (!out || inn) continue; const edge = x < 3 ? 1 : x > W - 4 ? 5 : 3, ringN = !inLancet(x, y, 3, W - 6, ys + 4, 41); img.px(x, y, M[ringN ? 5 : x > W / 2 ? 4 : 3]); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!img.a(x, y)) continue; const inn2 = inLancet(x + 1, y, x0, S, ys + 6, R) || inLancet(x, y + 1, x0, S, ys + 6, R); if (inn2 && !inLancet(x, y, x0, S, ys + 6, R)) img.px(x, y, M[1]); }
  for (let y = 40; y < H - 6; y += 9) for (const x of [0, 46]) { img.hline(x, x + 9, y, M[2]); } for (let y = 0; y < 18; y++) for (let x = 20; x < 36; x++) if (img.a(x, y) && y < 3 + (x === 27 || x === 28 ? 0 : 1) + 0 && false) img.px(x, y, M[7]);
  img.hline(0, 9, H - 1, M[2]); img.hline(46, 55, H - 1, M[2]); for (let y = H - 6; y < H; y++) for (const x of [0, 1, 2, 53, 54, 55]) img.px(x, y, M[x < 3 ? 6 : 2]); return outline(img, M[0], {}); };
const lintel = () => mk(60, 12, (s) => { s.rect(0, 0, 60, 3, 1); s.rect(2, 3, 56, 7, 2); s.rect(4, 10, 52, 2, 3); }, { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 4, { hi: 1 }), 3: bx(M, 3) }, (img) => {
  for (const x of [20, 40]) img.vline(x, 3, 9, M[2]); for (let x = 6; x < 56; x += 6) { if (x > 17 && x < 44) continue; img.px(x, 6, M[2]); img.px(x + 1, 5, M[6]); }
  for (let j = 0; j < 5; j++) for (let i = 0; i < 5; i++) { const d = Math.abs(i - 2) + Math.abs(j - 2); if (d < 3) img.px(28 + i, 3 + j + 1, M[d === 0 ? 7 : d === 1 ? 5 : 2]); } });
const springer = () => mk(26, 22, (s) => { s.rect(0, 0, 26, 4, 1); s.poly([[0, 4], [26, 4], [26, 9], [21, 13], [15, 17], [8, 20], [0, 22]], 2); }, { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 4, { hi: 1 }) }, (img) => {
  for (const [x, y] of [[26, 9], [21, 13], [15, 17], [8, 20]]) img.px(x - 1, y, M[7]); for (let i = 0; i < 8; i++) { img.px(i * 3 + 1, 21 - Math.round(i * 1.3), M[6]); } img.hline(0, 25, 4, M[2]);
  for (const [x0, y0, x1, y1] of [[9, 5, 6, 17], [17, 5, 14, 13], [24, 6, 22, 10]]) img.line(x0, y0, x1, y1, M[2]); for (const y of [6, 10]) img.hline(0, 4, y, M[2]); });
const stringCourse = () => mk(64, 9, (s) => { s.rect(0, 0, 64, 2, 1); s.rect(0, 2, 64, 5, 2); s.rect(2, 7, 60, 2, 3); }, { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 4, { hi: 1 }), 3: bx(M, 3) }, (img) => {
  for (let x = 4; x < 62; x += 8) { img.px(x + 1, 3, M[6]); img.px(x + 2, 3, M[7]); img.px(x, 4, M[5]); img.px(x + 1, 4, M[7]); img.px(x + 2, 4, M[4]); img.px(x + 3, 4, M[2]); img.px(x + 1, 5, M[2]); img.px(x + 2, 5, M[1]); } img.hline(0, 63, 2, M[2]); });
const skirting = () => mk(48, 12, (s) => { s.rect(0, 0, 48, 2, 1); s.rect(0, 2, 48, 3, 2); s.rect(0, 5, 48, 7, 3); }, { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 4), 3: bx(M, 4, { hi: 1 }) }, (img) => { for (const x of [16, 32]) img.vline(x, 5, 11, M[2]); img.hline(0, 47, 5, M[2]); for (let x = 3; x < 44; x += 9) { img.px(x, 8, M[5]); img.px(x + 1, 8, M[2]); } img.hline(0, 47, 11, M[2]); });
const bracket = () => mk(18, 22, (s) => { s.rect(0, 0, 18, 4, 1); s.poly([[1, 4], [17, 4], [15, 9], [12, 14], [8, 18], [4, 22], [1, 22]], 2); }, { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 4, { hi: 1 }) }, (img) => {
  for (let i = 0; i < 5; i++) img.px(2 + i * 2, 5 + i * 3, M[7 - (i & 1)]); img.hline(0, 17, 4, M[2]); img.vline(3, 5, 21, M[2]); img.px(10, 9, M[1]); img.px(10, 10, M[1]); img.px(9, 10, M[6]); });
const railPost = () => mk(12, 32, (s) => { s.rect(0, 0, 12, 3, 1); s.rect(2, 3, 8, 2, 2); s.turn(6, [[5, 3], [8, 4.5], [12, 3], [17, 4.5], [22, 2.2], [26, 3.2], [28, 4]], 3); s.rect(0, 28, 12, 4, 4); }, { 1: bx(M, 5, { hi: 1 }), 2: cH(M, 4), 3: cy(M, 4), 4: bx(M, 4, { hi: 1 }) });
const newel = () => mk(18, 44, (s) => { s.ell(9, 5, 5, 5, 1); s.rect(6, 10, 6, 2, 2); s.rect(5, 12, 8, 24, 3); s.rect(3, 36, 12, 8, 4); }, { 1: ba(WD, 3), 2: bx(WD, 4, { hi: 1 }), 3: cy(WD, 3), 4: bx(WD, 3, { hi: 1 }) }, (img) => { img.hline(5, 12, 16, WD[1]); img.hline(5, 12, 17, WD[4]); img.hline(5, 12, 30, WD[1]); for (let y = 20; y < 28; y++) { img.px(8, y, WD[1]); img.px(10, y, WD[4]); } img.hline(3, 14, 40, WD[1]); });
const corniceReturn = () => mk(30, 16, (s) => { s.rect(0, 0, 30, 3, 1); s.rect(0, 3, 30, 4, 2); s.poly([[0, 7], [30, 7], [30, 10], [26, 12], [20, 16], [0, 16]], 3); }, { 1: bx(M, 5, { hi: 1 }), 2: bx(M, 6, { hi: 1 }), 3: bx(M, 4, { hi: 1 }) }, (img) => { img.hline(0, 29, 7, M[1]); for (let x = 2; x < 22; x += 4) { img.px(x, 10, M[2]); img.px(x + 1, 10, M[6]); } img.vline(21, 11, 15, M[2]); img.hline(0, 29, 3, M[3]); });
const hoodStop = () => mk(20, 22, (s) => { s.poly([[0, 0], [19, 0], [19, 5], [16, 12], [11, 18], [8, 22], [0, 22]], 1); }, { 1: bx(M, 4, { hi: 1 }) }, (img) => {
  img.hline(0, 18, 0, M[7]); img.vline(0, 1, 21, M[2]);
  const lobe = (cx, cy, r) => { for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) if (x * x + y * y <= r * r + 1) img.px(cx + x, cy + y, M[x + y > 0 ? 3 : y < 0 && x > 0 ? 7 : 6]); };
  lobe(6, 7, 3); lobe(13, 7, 3); lobe(9, 3, 2); for (let j = 0; j < 8; j++) { img.px(9, 10 + j, M[5]); img.px(10, 10 + j, M[3]); } img.px(8, 17, M[3]); img.px(11, 17, M[2]); img.hline(6, 11, 14, M[2]); });
export const ITEMS_C = [
  I('step_cap', 'altar-step edge cap with brass nosing', 'floor', 40, 14, stepCap), I('pew_end', 'oak pew end with poppy-head finial', 'floor', 20, 44, pewEnd), I('arch_frame', 'pointed-arch doorway frame', 'wall', 56, 84, archFrame),
  I('lintel', 'carved lintel', 'wall', 60, 12, lintel), I('springer', 'arch springer stone', 'wall', 26, 22, springer), I('string_course', 'lily string course', 'wall', 64, 9, stringCourse),
  I('skirting', 'moulded skirting', 'wall', 48, 12, skirting), I('bracket', 'stepped stone bracket', 'wall', 18, 22, bracket), I('rail_post', 'gallery rail post', 'floor', 12, 32, railPost),
  I('newel', 'oak stair newel with ball finial', 'floor', 18, 44, newel), I('cornice_return', 'cornice return', 'wall', 30, 16, corniceReturn), I('hood_stop', 'hood mould stop with curled leaves', 'wall', 20, 22, hoodStop),
];
