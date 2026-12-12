// The Throne Spire's props: the Dark Lord's own tower, kept in black, violet and gold, in velvet and bone. The
// tileset's black-violet ashlar, soot black, dark gold and the magenta glass (tools/art/tiles.mjs TH.spire); light from the upper right.
import { Img } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { decoPack } from './_kit.mjs';
import { prop, Shape, render, ol, stamp, idx, chainV, chainS, candle, cloth, box, skull, skullS, bone } from './_craft.mjs';

const SV = Z.shroud, HR = Z.hair, G = E.gold, V = E.glassV, BL = E.blood, B = [HR[2], Z.bone[0], Z.bone[1], Z.bone[2]], I = E.iron, OL = HR[0];
const BLK = [HR[0], HR[1], HR[2], SV[0], SV[1], SV[2]];   // black stone and black iron, lit to violet
const WAXV = [SV[1], SV[2], SV[3]];                        // the spire's candles are a dark lilac wax
const SIGIL = ['x.......x', '.x.....x.', '..xxxxx..', '.x..x..x.', '.x.xxx.x.', '.x..x..x.', '..xxxxx..', '....x....', '...xxx...'];
const sigil = (img, cx, y, c1, c2) => SIGIL.forEach((row, j) => { for (let i = 0; i < 9; i++) if (row[i] === 'x') img.px(cx - 4 + i, y + j, i > 4 ? c2 : c1); });
// a bat's wing: a fan of fingers with the membrane scalloped between them; s = -1 west wing, 1 east wing
function wing(sh, x, y, s, span, p, q) { const tips = [[span, -span * 0.45], [span * 0.95, span * 0.05], [span * 0.7, span * 0.45], [span * 0.35, span * 0.55]];
  for (const [tx, ty] of tips) sh.line(x, y, x + s * tx, y + ty, q, 1);
  for (let k = 0; k < tips.length - 1; k++) { const a = tips[k], b = tips[k + 1]; sh.poly([[x, y], [x + s * a[0], y + a[1]], [x + s * (a[0] + b[0]) * 0.42, y + (a[1] + b[1]) * 0.42], [x + s * b[0], y + b[1]]], p); }
  sh.poly([[x, y], [x + s * tips[3][0], y + tips[3][1]], [x, y + span * 0.3]], p); for (const [tx, ty] of tips) sh.line(x, y, x + s * tx, y + ty, q, 1); }

// a black candelabrum, three lights
function candelabra() {
  const w = 26, h = 78, img = new Img(w, h), sh = new Shape(w, h), cx = 13;
  sh.rect(cx - 1, 18, 3, 52, 1); sh.poly([[cx - 9, 78], [cx + 10, 78], [cx + 2, 70], [cx - 1, 70]], 1); sh.ell(cx + 0.5, 46, 3, 4, 1);
  for (const s of [-1, 1]) sh.curve([[cx + 0.5, 30], [cx + s * 10, 30], [cx + s * 10, 18]], 2, 2); for (const x of [cx - 10, cx, cx + 10]) sh.poly([[x - 3, 16], [x + 4, 16], [x + 1, 19]], 3);
  render(img, sh, { 1: { R: BLK, b: 2, mode: 'cyl' }, 2: { R: BLK, b: 2, mode: 'box', hi: 1 }, 3: { R: G, b: 1, mode: 'box', hi: 1 } });
  const fl = [candle(img, cx - 11, 16, 8, WAXV), candle(img, cx - 1, 16, 10, WAXV), candle(img, cx + 9, 16, 8, WAXV)];
  for (const [x, y] of fl) { img.px(x - 1, y + 3, WAXV[2]); img.px(x - 1, y + 4, WAXV[1]); }
  return { img: ol(img, OL), flame: fl };
}
// a font of black stone, full of blood
function font() {
  const w = 32, h = 38, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(11, 16, 10, 18, 1); sh.rect(6, 33, 20, 5, 2); sh.poly([[1, 8], [31, 8], [26, 17], [6, 17]], 3); sh.rect(0, 6, 32, 3, 2);
  render(img, sh, { 1: { R: BLK, b: 2, mode: 'cyl' }, 2: { R: BLK, b: 3, mode: 'box' }, 3: { R: BLK, b: 3, mode: 'cyl' } });
  for (let x = 2; x < 30; x++) img.px(x, 6, BL[x > 22 ? 3 : 2]); for (let x = 3; x < 29; x++) img.px(x, 5, BL[x % 7 === 3 ? 3 : 1]);
  sigil(img, 16, 20, G[1], G[2]); for (const [x, y, l] of [[5, 9, 5], [24, 9, 7]]) for (let j = 0; j < l; j++) img.px(x, y + j, BL[j < l - 1 ? 1 : 2]);
  return ol(img, OL);
}
// the Dark Lord in pale violet stone on a black chair, a sword point-down between his knees
function seated() {
  const w = 38, h = 64, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(3, 54, 32, 10, 1); sh.rect(5, 12, 28, 42, 2); sh.poly([[5, 12], [8, 1], [12, 12]], 2); sh.poly([[26, 12], [30, 1], [33, 12]], 2);
  sh.poly([[9, 22], [29, 22], [29, 52], [9, 52]], 3); sh.ell(11, 24, 4, 3, 3); sh.ell(27, 24, 4, 3, 3); sh.rect(10, 38, 18, 5, 5);
  sh.ell(19, 16, 4, 5, 4); sh.curve([[16, 13], [12, 11], [12, 6]], 4, 2); sh.curve([[22, 13], [26, 11], [26, 6]], 4, 2);
  sh.rect(18, 30, 3, 22, 6); sh.rect(15, 30, 9, 2, 7); sh.ell(19.5, 28, 1.5, 1.5, 7);
  render(img, sh, { 1: { R: BLK, b: 3, mode: 'box' }, 2: { R: BLK, b: 1, mode: 'box' }, 3: { R: SV, b: 0, mode: 'cyl' }, 4: { R: SV, b: 1, mode: 'ball' }, 5: { R: SV, b: 1, mode: 'cylH' }, 6: { R: BLK, b: 4, mode: 'cyl' }, 7: { R: G, b: 1, mode: 'box', hi: 1 } });
  for (const x of [17, 21]) { img.px(x - 1, 16, BL[3]); img.px(x, 16, BL[3]); } img.px(19, 19, SV[0]); sigil(img, 19, 55, G[1], G[2]);
  return ol(img, OL);
}
// a bat-winged gargoyle crouched on a pier
function gargoyle() {
  const w = 40, h = 48, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(10, 30, 20, 18, 1); sh.rect(8, 28, 24, 3, 2);
  wing(sh, 18, 14, -1, 16, 5, 6); wing(sh, 22, 14, 1, 16, 5, 6);
  sh.ell(20, 20, 6, 8, 3); sh.ell(20, 9, 4, 4, 4); sh.poly([[17, 7], [15, 1], [19, 6]], 4); sh.poly([[23, 7], [25, 1], [21, 6]], 4); sh.rect(15, 26, 3, 3, 3); sh.rect(22, 26, 3, 3, 3);
  render(img, sh, { 1: { R: SV, b: 1, mode: 'box' }, 2: { R: SV, b: 2, mode: 'box' }, 3: { R: BLK, b: 3, mode: 'ball' }, 4: { R: BLK, b: 4, mode: 'ball' }, 5: { R: BLK, b: 2, mode: 'flat', tone: (x) => (x > 22 ? 1 : 0) }, 6: { R: BLK, b: 4, mode: 'flat' } });
  img.px(19, 9, V[4]); img.px(21, 9, V[4]); return ol(img, OL);
}
// a prie-dieu, its velvet worn by knees, a candle on its rail
function kneeler() {
  const w = 24, h = 32, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(14, 6, 4, 26, 1); sh.poly([[10, 6], [22, 2], [23, 6], [11, 10]], 2); sh.rect(2, 24, 16, 4, 3); sh.rect(2, 28, 3, 4, 1);
  render(img, sh, { 1: { R: BLK, b: 2, mode: 'box' }, 2: { R: BLK, b: 3, mode: 'box' }, 3: { R: V, b: 2, mode: 'cylH' } });
  const fl = candle(img, 18, 3, 5, WAXV); return { img: ol(img, OL), flame: [fl] };
}
// a chair of bone, its seat in violet velvet
function boneThrone() {
  const w = 34, h = 54, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(4, 36, 26, 5, 2); sh.rect(7, 12, 20, 24, 2);
  render(img, sh, { 2: { R: V, b: 1, mode: 'flat', tone: (x, y) => ((x + y) % 5 === 0 ? 1 : x > 22 ? 1 : 0) } });
  for (const [a, b, c, d] of [[5, 54, 5, 8], [29, 54, 29, 8], [9, 54, 9, 41], [25, 54, 25, 41], [5, 8, 29, 8], [5, 36, 29, 36], [5, 22, 9, 22], [25, 22, 29, 22], [4, 44, 30, 44]]) bone(img, a, b, c, d, B);
  skull(img, 13, 2, B); skullS(img, 3, 3, B); skullS(img, 27, 3, B); for (let x = 7; x < 27; x += 4) skullS(img, x, 46, B);
  return ol(img, OL);
}
// a black urn, skulls carved round its belly
function urn() {
  const w = 22, h = 34, img = new Img(w, h), sh = new Shape(w, h); sh.rect(5, 29, 12, 5, 2); for (let y = 6; y < 29; y++) { const v = (y - 6) / 23, r = Math.round(3.5 + Math.sin(v * Math.PI) * 6); sh.rect(11 - r, y, r * 2, 1, 1); } sh.rect(5, 3, 12, 3, 2);
  render(img, sh, { 1: { R: BLK, b: 2, mode: 'cyl' }, 2: { R: BLK, b: 3, mode: 'box' } }); for (const x of [3, 9, 15]) skullS(img, x, 15, [HR[1], SV[1], SV[2], SV[3]]); for (let x = 2; x < 20; x++) { if (img.get(x, 12) >>> 24) img.px(x, 12, G[2]); if (img.get(x, 21) >>> 24) img.px(x, 21, G[1]); }
  return ol(img, OL);
}
// skulls heaped and candles set in them
function skullCandles() {
  const w = 30, h = 26, img = new Img(w, h); skull(img, 2, 17, B); skull(img, 11, 18, B, true); skull(img, 20, 17, B); skull(img, 7, 10, B); skull(img, 16, 10, B, true);
  const fl = [candle(img, 9, 11, 5, WAXV), candle(img, 18, 11, 7, WAXV), candle(img, 24, 18, 4, WAXV)];
  for (const [x, y] of fl) { img.px(x - 1, y + 2, WAXV[2]); img.px(x - 1, y + 3, WAXV[2]); img.px(x - 1, y + 4, WAXV[1]); }
  return { img: ol(img, OL), flame: fl };
}
// a black coffin stood against the wall, the sigil on its lid
function coffin() {
  const w = 22, h = 58, img = new Img(w, h), sh = new Shape(w, h); sh.poly([[7, 0], [15, 0], [21, 14], [17, 58], [5, 58], [1, 14]], 1); sh.poly([[8, 3], [14, 3], [18, 14], [15, 55], [7, 55], [4, 14]], 2);
  render(img, sh, { 1: { R: BLK, b: 2, mode: 'box' }, 2: { R: BLK, b: 3, mode: 'flat', tone: (x) => (x > 13 ? 1 : x < 8 ? -1 : 0) } });
  sigil(img, 11, 16, G[1], G[2]); for (let y = 4; y < 54; y += 12) { img.px(1 + (y < 14 ? Math.round((14 - y) * 0.4) : 0), y, G[2]); }
  for (let x = 6; x < 16; x++) img.px(x, 34, G[1]); return ol(img, OL);
}
// an hourglass of black iron, its sand the colour of blood
function hourglass() { const w = 20, h = 38, img = new Img(w, h), sh = new Shape(w, h); sh.rect(1, 0, 18, 3, 1); sh.rect(1, 35, 18, 3, 1); for (const x of [2, 16]) sh.rect(x, 3, 2, 32, 2);
  render(img, sh, { 1: { R: BLK, b: 3, mode: 'box' }, 2: { R: BLK, b: 3, mode: 'cyl' } });
  for (let y = 3; y < 35; y++) { const v = Math.abs(y - 18.5) / 16, hw = Math.max(1, Math.round(1 + v * v * 5.5)); for (let x = 10 - hw; x < 10 + hw; x++) { const sand = (y > 27 && y > 35 - (5 - Math.abs(x - 9.5) * 0.7)) || (y < 18 && y > 9) || (y >= 18 && y <= 28 && x === 9); img.px(x, y, sand ? BL[x > 10 ? 3 : 2] : V[x === 10 + hw - 1 ? 2 : 0]); } }
  return ol(img, OL); }
// a black vase of roses, dead and dry
function roses() { const w = 22, h = 40, img = new Img(w, h), sh = new Shape(w, h); for (let y = 18; y < 40; y++) { const v = (y - 18) / 22, r = Math.round(3 + Math.sin(v * Math.PI) * 4); sh.rect(11 - r, y, r * 2, 1, 1); } sh.rect(7, 16, 8, 3, 1);
  for (const [x1, y1] of [[4, 4], [10, 0], [16, 3], [19, 9], [2, 11]]) sh.line(11, 17, x1, y1 + 3, 2, 1);
  render(img, sh, { 1: { R: BLK, b: 2, mode: 'cyl' }, 2: { R: E.leaf, b: 3, mode: 'flat' } });
  for (const [x, y] of [[4, 4], [10, 0], [16, 3], [19, 9], [2, 11]]) stamp(img, ['.ab', 'abc', '.c.'], { a: BL[3], b: BL[2], c: BL[1] }, x - 1, y + 1); for (let x = 5; x < 18; x++) if (img.get(x, 26) >>> 24) img.px(x, 26, G[2]);
  return ol(img, OL); }
// a banner of the spire on the wall: violet, the sigil, a bat's wing hem
function batBanner() { const w = 28, h = 54, img = new Img(w, h); for (let x = 0; x < 28; x++) { img.px(x, 0, G[3]); img.px(x, 1, G[1]); } cloth(img, 2, 2, 24, 50, V, 1, { bottom: 'scallop', trim: G });
  sigil(img, 14, 14, G[2], G[3]); return ol(img, OL); }
// the Dark Lord's likeness in a black frame
function portrait() { const w = 28, h = 36, img = new Img(w, h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.min(i, j, w - 1 - i, h - 1 - j); if (e < 3) img.px(i, j, e === 0 ? (j === 0 || i === w - 1 ? G[2] : G[0]) : e === 1 ? BLK[3] : HR[0]); else img.px(i, j, idx(V, 0 + (i > 20 ? 1 : 0))); }
  const sh = new Shape(w, h); sh.poly([[4, 33], [24, 33], [22, 22], [19, 18], [9, 18], [6, 22]], 1); sh.ell(14, 13, 4.5, 5.5, 2); sh.poly([[10, 10], [6, 4], [11, 8]], 3); sh.poly([[18, 10], [22, 4], [17, 8]], 3); sh.poly([[5, 18], [14, 30], [23, 18], [23, 22], [14, 33], [5, 22]], 4);
  render(img, sh, { 1: { R: BLK, b: 2, mode: 'cyl' }, 2: { R: Z.fleshB, b: 2, mode: 'ball' }, 3: { R: BLK, b: 4, mode: 'box' }, 4: { R: BL, b: 1, mode: 'flat' } });
  img.px(12, 13, BL[3]); img.px(16, 13, BL[3]); return ol(img, OL); }
// a gilt sconce in the shape of a bat, one candle
function batSconce() { const w = 26, h = 22, img = new Img(w, h), sh = new Shape(w, h); wing(sh, 11, 10, -1, 10, 1, 2); wing(sh, 15, 10, 1, 10, 1, 2); sh.ell(13, 12, 3, 4, 3); sh.rect(12, 16, 2, 4, 3); sh.rect(9, 19, 8, 2, 3);
  render(img, sh, { 1: { R: BLK, b: 2, mode: 'flat', tone: (x) => (x > 14 ? 1 : 0) }, 2: { R: G, b: 1, mode: 'flat' }, 3: { R: G, b: 1, mode: 'ball' } });
  const fl = candle(img, 12, 19, 6, WAXV); return { img: ol(img, OL), flame: [fl] }; }
// a horned skull of something that was not a beast
function demonSkull() { const w = 34, h = 28, img = new Img(w, h), sh = new Shape(w, h); sh.poly([[10, 8], [24, 8], [24, 20], [17, 27], [10, 20]], 1); render(img, sh, { 1: { R: BLK, b: 2, mode: 'box' } });
  const hn = new Shape(w, h); hn.curve([[13, 7], [3, 6], [1, 0]], 1, 3); hn.curve([[21, 7], [31, 6], [33, 0]], 1, 3); hn.ell(17, 12, 6, 6, 2); hn.poly([[13, 15], [21, 15], [19, 22], [15, 22]], 2);
  render(img, hn, { 1: { R: B, b: 1, mode: 'box', hi: 1 }, 2: { R: B, b: 2, mode: 'ball' } }); stamp(img, ['dd..dd', 'dd..dd', '......', '..dd..'], { d: HR[0] }, 14, 10); img.px(15, 11, V[4]); img.px(20, 11, V[4]); for (let x = 15; x < 20; x += 2) img.px(x, 20, HR[0]);
  return ol(img, OL); }
// a shield of the spire, the sigil on it
function sigilShield() { const w = 24, h = 28, img = new Img(w, h), sh = new Shape(w, h); sh.poly([[1, 1], [23, 1], [23, 16], [12, 27], [1, 16]], 1); render(img, sh, { 1: { R: V, b: 1, mode: 'box' } });
  for (let y = 1; y < 17; y++) { img.px(1, y, G[1]); img.px(22, y, G[3]); } for (let x = 1; x < 23; x++) img.px(x, 1, G[3]); sigil(img, 12, 7, G[2], G[3]); return ol(img, OL); }
// a swag of violet velvet, black tassels
function swag() { const w = 56, h = 28, img = new Img(w, h);
  for (let x = 3; x < 53; x++) { const t = (x - 3) / 50, sag = Math.round(Math.sin(t * Math.PI) * 9); for (let j = 0; j < 5 + sag; j++) { const f = [0, 1, 1, 0, -1][Math.floor(x / 4) % 5]; img.px(x, 2 + j, idx(V, 1 + f + (j === 4 + sag ? -1 : j < 2 ? 1 : 0))); } img.px(x, 2, G[2]); }
  for (const x of [3, 52]) { const sh = new Shape(w, h); sh.ell(x, 3, 3, 3, 1); sh.rect(x - 1, 6, 2, 6, 2); sh.ell(x, 13, 2, 2, 1); sh.poly([[x - 1, 14], [x + 1, 14], [x + 3, 24], [x - 3, 24]], 3); render(img, sh, { 1: { R: G, b: 2, mode: 'ball' }, 2: { R: BLK, b: 2, mode: 'cyl' }, 3: { R: BLK, b: 2, mode: 'cyl', tone: (xx) => ((xx + 20) % 2 ? -1 : 0) } }); }
  return ol(img, OL); }
// a chandelier of black iron with bat's wings for arms
function batChandelier() { const w = 60, h = 56, img = new Img(w, h), cx = 30; chainV(img, cx, 0, 20, BLK);
  const sh = new Shape(w, h); wing(sh, cx - 3, 30, -1, 24, 1, 2); wing(sh, cx + 3, 30, 1, 24, 1, 2); sh.ell(cx, 32, 4, 7, 3); sh.poly([[cx - 2, 38], [cx + 2, 38], [cx, 46]], 3);
  for (const x of [cx - 24, cx - 13, cx + 13, cx + 24]) sh.rect(x - 2, x === cx - 24 || x === cx + 24 ? 17 : 22, 5, 2, 4);
  render(img, sh, { 1: { R: BLK, b: 1, mode: 'flat', tone: (x) => (x > cx ? 1 : 0) }, 2: { R: BLK, b: 3, mode: 'flat' }, 3: { R: BLK, b: 3, mode: 'ball' }, 4: { R: G, b: 2, mode: 'box', hi: 1 } });
  const fl = []; for (const x of [cx - 24, cx - 13, cx + 13, cx + 24]) fl.push(candle(img, x - 1, x === cx - 24 || x === cx + 24 ? 17 : 22, 6, WAXV));
  return { img: ol(img, OL), flame: fl }; }
// a censer of red glass on its chain, a flame in it
function censer() { const w = 18, h = 70, img = new Img(w, h); chainV(img, 9, 0, 48, G); const sh = new Shape(w, h); sh.poly([[5, 52], [13, 52], [9, 48]], 1); sh.ell(9, 58, 6, 6, 2); sh.poly([[6, 63], [12, 63], [9, 68]], 1); sh.rect(3, 56, 12, 2, 1);
  render(img, sh, { 1: { R: G, b: 2, mode: 'box', hi: 1 }, 2: { R: E.glassR, b: 1, mode: 'ball' } }); return { img: ol(img, OL), flame: [[9, 60]] }; }
// a long banner from the vault, its hem cut into a bat's wings
function longBanner() { const w = 28, h = 100, img = new Img(w, h); chainS(img, 5, 0, 5, 6, G); chainS(img, 22, 0, 22, 6, G); for (let x = 1; x < 27; x++) { img.px(x, 6, G[3]); img.px(x, 7, G[1]); }
  cloth(img, 3, 8, 22, 90, V, 1, { bottom: 'scallop', trim: G }); sigil(img, 14, 24, G[2], G[3]); for (let x = 5; x < 23; x++) { img.px(x, 60, G[2]); img.px(x, 61, G[1]); }
  return ol(img, OL); }
// a skull for a lantern, a flame in its brainpan
function skullLantern() { const w = 16, h = 66, img = new Img(w, h); chainV(img, 8, 0, 50, BLK); skull(img, 4, 52, B); for (const [x, y] of [[6, 55], [9, 55]]) { img.px(x, y, E.flame[2]); img.px(x + 1, y, E.flame[3]); } return { img: ol(img, OL), flame: [[8, 52]] }; }
// candles burned down to the floor, their wax run together
const stubs = () => { const img = new Img(30, 12); for (let x = 1; x < 29; x++) { const hh = 1 + Math.round(Math.sin((x / 29) * Math.PI) * 2); for (let j = 0; j < hh; j++) img.px(x, 11 - j, WAXV[j === hh - 1 ? 2 : 1]); }
  const fl = [candle(img, 6, 10, 4, WAXV), candle(img, 13, 10, 6, WAXV), candle(img, 21, 10, 3, WAXV)]; return { img: ol(img, OL), flame: fl }; };
// a rose dropped by a bone
const petals = () => { const img = new Img(26, 7); bone(img, 2, 4, 13, 5, B); stamp(img, ['.ab..', 'abccd', '.c...'], { a: BL[3], b: BL[2], c: BL[1], d: E.leaf[3] }, 15, 2); for (const [x, y] of [[22, 5], [9, 6]]) img.px(x, y, BL[2]); return ol(img, OL); };

export const bake = () => decoPack([
  prop('candelabra', 'floor', candelabra, { weight: 3 }),
  prop('font', 'floor', font, { weight: 0.8 }),
  prop('seated', 'floor', seated, { weight: 0.5 }),
  prop('gargoyle', 'floor', gargoyle),
  prop('kneeler', 'floor', kneeler),
  prop('boneThrone', 'floor', boneThrone, { weight: 0.5 }),
  prop('urn', 'floor', urn, { weight: 2 }),
  prop('skullCandles', 'floor', skullCandles),
  prop('coffin', 'floor', coffin),
  prop('hourglass', 'floor', hourglass),
  prop('roses', 'floor', roses),
  prop('batBanner', 'wall', batBanner, { weight: 2, lift: [4, 8] }),
  prop('portrait', 'wall', portrait, { lift: [3, 8] }),
  prop('batSconce', 'wall', batSconce, { weight: 2, lift: [3, 5] }),
  prop('demonSkull', 'wall', demonSkull, { lift: [5, 10] }),
  prop('sigilShield', 'wall', sigilShield, { lift: [4, 9] }),
  prop('swag', 'wall', swag, { lift: [8, 12] }),
  prop('batChandelier', 'ceil', batChandelier, { weight: 2 }),
  prop('censer', 'ceil', censer),
  prop('longBanner', 'ceil', longBanner, { weight: 2 }),
  prop('skullLantern', 'ceil', skullLantern),
  prop('stubs', 'floor', stubs, { layer: 'front', weight: 2 }),
  prop('petals', 'floor', petals, { layer: 'front' }),
], { density: { floor: 20, wall: 10, ceil: 4, front: 2 } });
