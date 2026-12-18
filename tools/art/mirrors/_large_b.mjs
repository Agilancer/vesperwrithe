// The Gallery of Mirrors, LARGE builder, part b: the candle stand before a mirror, the veiled easel, the restorer's easel (roster in _large_a.mjs).
import { vnoise, RB, Shape, drape, bow, mk, lg, hl, vl, rc, on, clr, stamp, box, shape, bx, cy, ba, step, shade, archMask, inset, mould, PROF, tarnish, glass, fox, crackStar, runCrack,
  lacquer, hang, cupCandle, drop, turned, rod, rail, screw, bell, H, idx, lerp, SV, LQ, GL, CR, BL, ST, WD, BK, I, WX, FL, MO, DP, STL, FX, E, Z, Img } from './_large_kit.mjs';

// ---------------------------------------------------------------- the candle stand before a Venetian mirror
// a Venetian mirror: a central plate in a border of separate glass strips, each etched with a running leaf (scratched lines a step paler),
// held at the joints by silver rosettes, the border's outer edge a thin silver moulding; a crest of glass leaves at the top
function venetian(img, x, y, w, h, o = {}) { const B = 7, mask = archMask(x, y, w, h, 10, 'round'), sight = inset(x, y, w, h, 10, B), edge = inset(x, y, w, h, 10, 2);
  mould(img, mask, [x, y, w, h], [[0, 1], [1, 1], [-2, 0]], SV, 3, {});
  // the etched border strips: darker glass with an etched vine (a wave with leaf pairs), the strips' joints a dark line
  for (let Y = y; Y < y + h; Y++) for (let X = x; X < x + w; X++) { if (!edge(X, Y) || sight(X, Y)) continue; const side = X - x < B ? 0 : x + w - 1 - X < B ? 1 : 2, u = side === 2 ? X - x : Y - y, v = side === 0 ? X - x - 2 : side === 1 ? x + w - 3 - X : (Y - y - 2);
    let t = 4; const wave = Math.round(2 + Math.sin(u * 0.42) * 1.3); if (v === wave) t = 6; else if (v === wave + 1) t = 3;
    if (!sight(X - 1, Y) && !sight(X + 1, Y) && !sight(X, Y - 1) && !sight(X, Y + 1) && (sight(X - 2, Y) || sight(X + 2, Y) || sight(X, Y + 2) || sight(X, Y - 2))) t = 2;
    img.px(X, Y, idx(GL, t - (side === 0 ? 1 : 0))); }
  for (const [rx, ry] of o.rosettes || []) stamp(img, ['.ab.', 'acdb', 'bdec', '.bc.'], { a: SV[4], b: SV[6], c: SV[2], d: SV[5], e: SV[7] }, rx - 2, ry - 2);
  return sight; }
function gueridon(img, cx, yb, top) {   // a silver candle stand: three scrolled feet, a baluster shaft with knops, a dished top; returns nothing
  // the feet: two splay out left and right in scrolls, the third comes forward under the shaft (its toe seen end-on)
  for (const s of [-1, 1]) { for (let k = 0; k <= 10; k++) { const X = cx + s * (2 + k), Y = yb - 6 + Math.round(Math.pow(k / 10, 1.6) * 5); for (let j = 0; j < 2; j++) img.px(X, Y + j, idx(SV, (j === 0 ? 5 : 2) + (s > 0 ? 1 : 0))); }
    stamp(img, s > 0 ? ['ab', 'cb'] : ['ba', 'bc'], { a: SV[6], b: SV[4], c: SV[2] }, cx + s * 12 - (s > 0 ? 0 : 1), yb - 1); }
  stamp(img, ['.abc.', 'abdcc', '.eee.'], { a: SV[3], b: SV[5], c: SV[6], d: SV[7], e: SV[2] }, cx - 2, yb - 2);
  turned(img, cx, [[yb - 9, 2], [yb - 8, 3.5], [yb - 6, 4], [yb - 4, 2]], SV, 3);
  // the shaft: a baluster of knops and a vase, then the dish
  turned(img, cx, [[top, 6], [top + 1, 7], [top + 2, 5], [top + 3, 1.6], [top + 6, 1.4], [top + 7, 2.6], [top + 8, 1.4], [top + 18, 2.2], [top + 22, 3.6], [top + 26, 3.8], [top + 28, 2], [top + 30, 1.3],
    [yb - 14, 1.3], [yb - 13, 2.6], [yb - 12, 1.6], [yb - 9, 1.6]], SV, 4); }
const candleStand = () => mk(70, 128, (img) => {
  const yb = 127, fl = [];
  // the Venetian mirror stood on the floor on a lacquer block, leant back on the wall
  box(img, 6, yb - 5, 58, 6, LQ, 2, { hi: 2 }); hl(img, 7, yb - 5, 56, SV[3]);
  const mx = 8, my = 6, mw = 54, mh = yb - 5 - 6;
  const sight = venetian(img, mx, my, mw, mh, { rosettes: [[mx + 3, my + 18], [mx + mw - 4, my + 18], [mx + 3, my + mh - 4], [mx + mw - 4, my + mh - 4], [mx + mw / 2, my + mh - 4]] });
  glass(img, sight, [mx, my, mw, mh], { win: null, pil: [0.15, 0.78], floor: 0.8, cornice: 0.16, glints: [[0.78, 0.22, 0.25], [0.7, 0.6, 0.2]], fox: 1, seed: 31 });
  // the crest: three glass leaves in silver mounts over the arch
  for (const [lx, ly, w, h] of [[35, 0, 6, 8], [27, 3, 5, 6], [43, 3, 5, 6]]) { shape(img, (s) => s.ell(lx, ly + h / 2, w / 2, h / 2, 1), { 1: { R: GL, b: 4, mode: 'ball' } }); img.px(lx, ly + h, SV[4]); img.px(lx - 1, ly + h, SV[2]); }
  // the gueridon, its dish top 46 over the floor, and on it a three-light candlestick (a stem, two arms, cups, short candles): painted on a
  // layer first, so that the glass can hold its ghost, flipped and shifted, in one dim cool tone with three pale spots for its flames
  const L = new Img(img.w, img.h), sx = 46, top = yb - 46; gueridon(L, sx, yb, top);
  turned(L, sx, [[top - 3, 3], [top - 1, 4], [top, 3.5]], SV, 4);
  rod(L, sx - 1, top - 20, top - 3, 2, SV, 4, [[top - 12, 2]]);
  for (const s of [-1, 1]) for (let k = 0; k <= 8; k++) { const X = sx + s * k, Y = top - 12 - Math.round(Math.sin(k / 8 * Math.PI * 0.5) * 4) - (k > 6 ? k - 6 : 0); L.px(X, Y, SV[s > 0 ? 6 : 4]); L.px(X, Y + 1, SV[2]); }
  fl.push(cupCandle(L, sx - 9, top - 19, 5)); fl.push(cupCandle(L, sx + 9, top - 19, 5)); fl.push(cupCandle(L, sx, top - 22, 6));
  // the story: a snuffer hung from the dish's rim on its hook
  vl(L, sx - 7, top + 2, 13, SV[3]); L.px(sx - 7, top + 1, SV[5]); L.px(sx - 6, top + 1, SV[4]);
  stamp(L, ['.a.', '.ab', 'abb', 'cbb', 'ccd'], { a: SV[5], b: SV[4], c: SV[2], d: SV[1] }, sx - 9, top + 15);
  const gx = 30;                                                                                   // the ghost's axis
  for (let Y = 0; Y < L.h; Y++) for (let X = 0; X < L.w; X++) { if (!L.a(X, Y)) continue; const gY = Y - 3, mX = gx - (X - sx); if (sight(mX, gY)) img.px(mX, gY, GL[2]); }
  for (const [fx, fy] of fl) { const mX = gx - (fx - sx); if (sight(mX, fy - 3)) img.px(mX, fy - 3, GL[6]); if (sight(mX, fy - 4)) img.px(mX, fy - 4, MO[0]); }
  img.blit(L, 0, 0);
  return fl; });

// ---------------------------------------------------------------- the veiled easel
const veiledEasel = () => mk(66, 114, (img) => {
  const yb = 113, ax = 33, ay = 2, ly = yb - 34;                                        // the apex and the ledge (34 over the floor)
  // the back leg, behind everything: from the apex straight down to the floor, a step darker
  for (let Y = ay + 3; Y <= yb; Y++) { img.px(ax - 1, Y, BK[1]); img.px(ax, Y, BK[2]); img.px(ax + 1, Y, BK[1]); }
  // the front legs: splayed from the apex to the floor, square oak, lit on their right faces; pegs through them carry the ledge
  for (const s of [-1, 1]) rail(img, ax + s * 2, ay, ax + s * 27, yb - 2, 1, BK, 3);
  for (const s of [-1, 1]) for (let Y = ay; Y <= yb; Y++) { const v = (Y - ay) / (yb - ay), X = Math.round(ax + s * (2 + v * 25)); for (let i = 0; i < 4; i++) img.px(X + i - 2, Y, idx(BK, 2 + (i === 3 ? 2 : i === 0 ? -1 : i === 2 ? 1 : 0))); }
  box(img, ax - 6, ay - 1, 12, 4, BK, 3, { hi: 2 }); img.px(ax, ay + 1, I[3]); img.px(ax + 1, ay + 1, I[4]);
  // the ledge: a board across the legs on two iron pegs, a lip at its front
  box(img, 6, ly, 54, 4, BK, 3, { hi: 2 }); hl(img, 6, ly + 4, 54, BK[1]); for (const X of [10, 55]) { rc(img, X, ly + 4, 2, 2, I[2]); img.px(X + 1, ly + 4, I[4]); }
  // the cross brace low between the front legs
  box(img, 14, yb - 14, 38, 3, BK, 2, { hi: 1 });
  // the mirror stood on the ledge, leant back on the legs: a lacquered frame with a silver sight edge
  const fx = 11, fy = 12, fw = 44, fh = ly - 12, mask = archMask(fx, fy, fw, fh);
  mould(img, mask, [fx, fy, fw, fh], [[0, 1], [1, 1], [0, 0], [-1, -1], [1, 1, true], [2, 1, true], [-2, 0]], LQ, 3, { R2: SV });
  const sight = inset(fx, fy, fw, fh, 0, 7);
  glass(img, sight, [fx, fy, fw, fh], { win: [0.2, 0.2, 0.3, 0.4], pil: [0.7], floor: 0.82, cornice: 0.1, glints: [[0.78, 0.7, 0.2]], fox: 0.8, seed: 41 });
  // the crape veil: thrown over the frame's head so it hangs from its two top corners, the folds fanning from them; the hem falls lowest
  // at the left where a long end trails down past the ledge to the floor, and rises to the right where it is caught up on a silver tie
  const hem = (X) => X < fx + 6 ? yb - 2 - Math.round((X - fx + 8) * 1.6) : Math.round(lerp(ly - 6, fy + 30, (X - fx - 6) / (fw - 6)));
  drape(img, fx - 7, fx + fw, (X) => (X < fx ? fy + 2 + (fx - X) * 2 : fy - 3), hem, [[fx + 6, fy - 44, 34, 4], [fx + fw - 8, fy - 36, 30, 4], [fx + fw - 3, fy + 30, 10, 1]], CR, 3, { seed: 5, inside: (X, Y) => X >= fx || Y < yb - 1 });
  for (let X = fx; X < fx + fw; X++) img.px(X, fy - 4, img.a(X, fy - 3) ? CR[1] : 0);                                   // the cloth rounds over the head
  const tx = fx + fw - 3, ty = fy + 30; stamp(img, ['.ab.', 'acdb', '.ee.'], { a: SV[4], b: SV[6], c: SV[5], d: SV[7], e: SV[2] }, tx - 2, ty - 1);
  for (let j = 0; j < 10; j++) { img.px(tx + 1, ty + 2 + j, CR[2]); img.px(tx + 2, ty + 2 + j, CR[4]); } img.px(tx + 1, ty + 11, 0);     // the gathered end under the tie
  // the story: a black-edged mourning card tucked into the frame's lower corner, blank
  rc(img, fx + fw - 15, ly - 13, 8, 6, Z.gambeson[2]); for (let i = 0; i < 8; i++) { img.px(fx + fw - 15 + i, ly - 13, DP[0]); img.px(fx + fw - 15 + i, ly - 8, DP[0]); } vl(img, fx + fw - 15, ly - 13, 6, DP[0]); vl(img, fx + fw - 8, ly - 13, 6, DP[0]);
  img.px(fx + fw - 9, ly - 12, Z.gambeson[3]); hl(img, fx + fw - 13, ly - 11, 3, Z.gambeson[1]);
});

// ---------------------------------------------------------------- the restorer's easel, the mirror turned with its backing boards off
// the back of a mirror frame: raw deal with its rebate, the glass's silvered back showing in it (grey amalgam, crystalline, with losses where
// the silver has gone and the glass shows dark), turn-buttons that held the boards, an old paper label
function mirrorBack(img, x, y, w, h) { const R = 5;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const e = Math.min(i, j, w - 1 - i, h - 1 - j); if (e >= R) continue; let t = 2; if (e === 0) t = j === 0 || i === w - 1 ? 3 : 1; else if (e === R - 1) t = 0;
    const along = (j < R || j >= h - R) ? i : j; if (e > 0 && e < R - 1 && H(Math.floor(along / 7), e, 66 + (j < R ? 1 : j >= h - R ? 2 : i < R ? 3 : 4)) < 0.25) t -= 1; img.px(x + i, y + j, idx(BK, t)); }
  for (let k = 0; k < R; k++) for (const [cx0, cy0, dx, dy] of [[x, y, 1, 1], [x + w - 1, y, -1, 1], [x, y + h - 1, 1, -1], [x + w - 1, y + h - 1, -1, -1]]) img.px(cx0 + dx * k, cy0 + dy * k, BK[0]);
  // the amalgam: a dull grey skin of tin and mercury, a step paler toward the light's corner; foxing in small clusters of two to four px, thickest toward the edges where the damp
  // got in; two losses where it has flaked away, their edges angular (it lifts in flakes), the glass dark through them, a lit lip on each
  const gx = x + R, gy = y + R, gw = w - 2 * R, gh = h - 2 * R, sh = new Shape(img.w, img.h);
  sh.poly([[gx + 6, gy + gh - 22], [gx + 13, gy + gh - 25], [gx + 17, gy + gh - 18], [gx + 15, gy + gh - 9], [gx + 9, gy + gh - 6], [gx + 4, gy + gh - 12]], 1);
  sh.poly([[gx + gw - 11, gy + 6], [gx + gw - 5, gy + 5], [gx + gw - 3, gy + 11], [gx + gw - 7, gy + 15], [gx + gw - 12, gy + 12]], 1);
  for (let j = 0; j < gh; j++) for (let i = 0; i < gw; i++) { const X = gx + i, Y = gy + j; img.px(X, Y, sh.get(X, Y) ? GL[2] : idx(FX, j === 0 || i === gw - 1 ? 1 : (gw - i) + j * 0.8 < gw * 0.55 ? 2 : 1)); }
  const SPOTS = [['ab', 'b.'], ['.a', 'ab', 'b.'], ['aab'], ['a.', 'ab'], ['ab', 'ab'], ['.ab', 'ab.']];
  const CL = [[gx + 3, gy + gh - 4, 9], [gx + 4, gy + 4, 6], [gx + gw - 3, Math.round(gy + gh * 0.55), 7], [gx + gw - 9, gy + gh - 3, 5], [Math.round(gx + gw * 0.45), gy + 2, 4]];
  CL.forEach(([cx0, cy0, n], c) => { for (let k = 0; k < n; k++) { const a = H(k, c, 67) * Math.PI * 2, r = Math.pow(H(k, c, 68), 0.7) * 6, X = Math.round(cx0 + Math.cos(a) * r), Y = Math.round(cy0 + Math.sin(a) * r * 0.8);
    if (X < gx || Y < gy || X > gx + gw - 2 || Y > gy + gh - 2 || sh.get(X, Y) || sh.get(X + 1, Y + 1)) continue; stamp(img, SPOTS[(k + c) % SPOTS.length], { a: FX[0], b: r < 2.5 ? DP[0] : FX[0] }, X, Y); } });
  for (let j = 1; j < gh; j++) for (let i = 1; i < gw; i++) { const X = gx + i, Y = gy + j; if (!sh.get(X, Y) && (sh.get(X + 1, Y) || sh.get(X, Y - 1))) img.px(X, Y, FX[4]); else if (!sh.get(X, Y) && (sh.get(X - 1, Y) || sh.get(X, Y + 1))) img.px(X, Y, FX[1]); }
  // turn-buttons left on the rebate (some turned back), nail holes where others were
  for (const [X, Y, open] of [[gx - 3, gy + 8, 1], [gx - 3, gy + gh - 12, 0], [gx + gw + 1, gy + 14, 1], [gx + 10, gy - 3, 1], [gx + gw - 12, gy + gh + 1, 0]]) { rc(img, X, Y, open ? 2 : 3, open ? 3 : 2, I[3]); img.px(X + (open ? 1 : 2), Y, I[4]); }
  for (const [X, Y] of [[gx - 3, gy + 26], [gx + gw + 1, gy + 34], [gx + 26, gy - 3]]) img.px(X, Y, BK[0]);
  return [gx, gy, gw, gh]; }
const restorer = () => mk(126, 108, (img) => {
  const yb = 107, tray = yb - 40;
  // the easel: a sledge base on the floor (a beam with two block feet), two uprights, a crossbar at the head, a crank and its toothed rack
  box(img, 18, yb - 5, 72, 5, BK, 2, { hi: 2 }); for (const X of [18, 84]) box(img, X, yb - 3, 6, 4, BK, 1, { hi: 1 });
  for (const X of [26, 78]) { box(img, X, 2, 5, yb - 7, BK, 3, { hi: 2 }); for (let Y = 20; Y < tray; Y += 4) img.px(X + 1, Y, BK[1]); }
  box(img, 22, 2, 64, 4, BK, 3, { hi: 2 });
  for (const s of [-1, 1]) rail(img, 54 + s * 2, yb - 6, 54 + s * 22, yb - 26, 2, BK, 2);             // the raking braces
  // the crank on the right upright: a wheel and handle (it raises the tray)
  stamp(img, ['.abc.', 'ad.cb', 'b.e.b', 'bd.db', '.bbb.'], { a: I[3], b: I[2], c: I[4], d: I[1], e: I[4] }, 81, tray - 14); rc(img, 86, tray - 12, 3, 1, I[3]); rc(img, 88, tray - 13, 1, 3, WD[3]);
  // the tray: a board on iron brackets across both uprights
  box(img, 20, tray, 70, 4, BK, 3, { hi: 2 }); hl(img, 20, tray + 4, 70, BK[1]); for (const X of [28, 78]) { img.px(X + 1, tray + 4, I[3]); img.px(X + 2, tray + 5, I[2]); }
  // the mirror stood on the tray with its back to us, the head clamp brought down on its top rail
  const mx = 28, my = 8, mw = 52, mh = tray - 8;
  mirrorBack(img, mx, my, mw, mh);
  box(img, 49, 5, 10, 3, BK, 3, { hi: 2 }); vl(img, 53, 2, 3, I[3]); vl(img, 54, 2, 3, I[4]);
  // an old paper label on the back, its corner lifting (blank)
  rc(img, mx + 31, my + 30, 10, 7, Z.gambeson[1]); hl(img, mx + 31, my + 30, 10, Z.gambeson[2]); img.px(mx + 40, my + 30, Z.gambeson[3]); img.px(mx + 40, my + 31, Z.gambeson[0]); hl(img, mx + 33, my + 33, 5, Z.gambeson[0]);
  // the story: a folded letter found behind the boards, still in the rebate, its seal broken
  stamp(img, ['aaaaaab', 'acccccb', 'adcccdb', 'acdedcb', 'aaaaaab'], { a: Z.gambeson[2], b: Z.gambeson[3], c: Z.gambeson[1], d: Z.gambeson[0], e: DP[2] }, mx + 5, my + mh - 13);
  // on the tray: the putty knife and a little pot of whiting
  rail(img, 34, tray - 1, 44, tray - 3, 1, SV, 5); rc(img, 44, tray - 4, 3, 2, WD[3]); img.px(45, tray - 4, WD[4]);
  turned(img, 70, [[tray - 5, 2.5], [tray - 4, 3], [tray - 1, 3], [tray, 2.5]], Z.gambeson, 1); hl(img, 68, tray - 5, 5, Z.gambeson[3]);
  // the backing boards, taken off and leant against the right upright: three boards on two battens, standing on the floor at a slant
  const lean = (Y) => Math.round((yb - Y) * 0.3);
  for (let Y = yb - 54; Y <= yb; Y++) { const L = 84 + lean(Y); for (let i = 0; i < 22; i++) { const X = L + i, b = Math.floor(i / 8), lane = i % 8; let t = 1; if (lane === 7) t = 0; else if (lane === 0) t = 2; else if (H(Math.floor((Y + b * 13) / 7), b * 7 + lane, 5) < 0.14) t = 0; if (Y === yb - 54) t = 3; if (i === 21) t += 1; img.px(X, Y, idx(BK, t)); } }
  for (const by of [yb - 46, yb - 10]) for (let i = 0; i < 22; i++) { const X = 84 + lean(by) + i; img.px(X, by, BK[4]); img.px(X, by + 1, BK[3]); img.px(X, by + 2, BK[0]); if (i % 8 === 4) img.px(X, by + 1, I[3]); }
  // the dark slip of shadow where the boards stand off the upright
  for (let Y = yb - 56; Y <= yb; Y++) { const X = 81 + lean(Y); if (!img.a(X, Y)) img.px(X, Y, DP[1]); }
});

export const ITEMS = [
  lg('lg_candle_stand', 'A silver candle stand before a Venetian mirror: a gueridon on three scrolled feet with a three-light candlestick (candles in cups, flames 74..78 over the floor), set before a mirror bordered in etched glass strips with silver rosettes, its glass holding the stand\u2019s dim flipped ghost and three pale spots for flames; wax run down the shaft, a snuffer on its hook', 'floor', candleStand),
  lg('lg_veiled_easel', 'A great mirror stood on a tall easel and veiled in black crape: the cloth thrown over the frame and falling in folds, caught up on a silver tie at the right to show a corner of the glass, trailing to the floor on the left; a blank black-edged mourning card tucked in the frame', 'floor', veiledEasel),
  lg('lg_restorer_easel', 'A mirror turned on a restorer\u2019s easel with its backing boards off: the frame\u2019s raw back and mitres, the grey crystalline amalgam with its losses gone dark, turn-buttons and an old blank label, a folded letter found in the rebate; the boards leant on the upright, a putty knife and a pot of whiting on the tray', 'floor', restorer),
];
