// Master Aldric Pell behind his desk: the npc atlas (tools/bake.mjs). His room is painted by tools/art/castle/library.mjs.
import { Img, grid } from './px.mjs';
import { ENV as E, HERO as HP, INK } from './palette.mjs';
import { idx, bellDevice } from './env.mjs';

const I = E.iron, G = E.gold, Wd = E.wood, WX = E.wax;
const stamp = (img, rows, pal, x, y) => img.blit(grid(rows, pal), x, y);
const GP = { g: E.glass[2], G: E.glass[4], r: E.glassR[2], R: E.glassR[3], c: Wd[4], k: Wd[2], w: WX[1], W: WX[2], x: WX[0], a: G[3], A: G[4], b: G[2], i: I[3], j: I[4], n: I[2], u: E.carpet[2], U: E.carpet[3], s: E.sky[5], S: E.sky[6], e: E.grass[3], E: E.grass[4], t: E.earth[4] };
const GOODS = {
  flaskR: ['.cc.', '.gG.', '.gG.', 'grRG', 'grRG', 'rrRR', '.rr.'],
  flaskB: ['.cc.', '.gG.', 'gggG', 'gsSG', 'gsSG', '.ss.'],
  phial: ['cc', 'gG', 'rR', 'rR', 'rR'],
  candle: ['xW', 'wW', 'wW', 'wW', 'wW', 'wW', 'xw'],
  candles: ['xW.xW', 'wW.wW', 'wW.wW', 'wW.wW', 'wW.wW'],
  box: ['.bAAAb.', 'bkkAkkb', 'bbbbbbb', 'kccaccc', 'kcccccc'],
  stack: ['.uuUUUUu.', '.uuauuau.', '.ttttttt.', 'ssSSSSSSs', 'ssassSasS', 'ttttttttt', '.eeEEEEe.', '.eeaeeae.', '.ttttttt.'],
  scroll: ['xwwwwwWx', 'wWWWWWWW', 'xwwwwwwx'],
  bell: ['..a..', '.bA.', '.bAA.', '.bAA.', 'bbAAA', '..n..'],
};
// ---------------------------------------------------------------- the librarian, behind his desk
// He faces west, toward the door. Bald crown, long white hair, round spectacles that catch the candle; a dark robe
// with a high collar; the quill hand works across the ledger. On the desk: a bell, an inkwell, the ledger, and what
// he has for sale (a flask, a ring box on a short stack of books).
const SK = HP.skin, HR = HP.shirt, RB = HP.trouser, LN = HP.lining;
const HEADP = { S: SK[3], s: SK[2], d: SK[1], L: SK[4], m: SK[0], H: HR[3], h: HR[2], g: HR[1], Y: G[5], y: G[4], G: G[2] };
const LHEAD = [
  '.....sSSSs...',
  '...sSLLSSSs..',
  '..sSLLSSSSSs.',
  '..SSLSSSSSSsg',
  '.sSSSSSSSSsHg',
  '.SSSSSSSSshHh',
  '.hhSShhSsdhHh',
  '.YyGYyGGGhHHh',
  'sYysyySdshHHh',
  'SSSSSSsd.hHHg',
  '.dSSSsd..hHHg',
  '..mmSsd..hHhg',
  '..sSSd...gHhg',
  '...sd....ghg.',
];
const LHAIR = ['hHhg', 'hHhg', 'gHhg', '.hhg', '.gh.'];
function drawDesk(img, F) {
  const top = F - 28, x0 = 5, x1 = 55;
  for (let y = top + 3; y < F; y++) for (let x = x0 + 2; x < x1 - 2; x++) img.px(x, y, idx(Wd, y === top + 3 ? 1 : x === x0 + 2 ? 2 : x === x1 - 3 ? 4 : 3));
  for (const [a, b] of [[x0 + 5, x0 + 19], [x1 - 19, x1 - 5]]) for (let y = top + 7; y < F - 6; y++) for (let x = a; x < b; x++) img.px(x, y, idx(Wd, y === top + 7 || x === a ? 1 : y === F - 7 || x === b - 1 ? 4 : 2));
  bellDevice(img, 30, top + 10, G, 3);
  for (let x = x0 + 1; x < x1 - 1; x++) { img.px(x, F - 3, Wd[4]); img.px(x, F - 2, Wd[3]); img.px(x, F - 1, Wd[1]); }
  for (let x = x0; x < x1; x++) { img.px(x, top, Wd[5]); img.px(x, top + 1, Wd[4]); img.px(x, top + 2, Wd[2]); }
}
export function librarianFrames() {
  const W = 60, H = 68, F = H - 1, top = F - 28, frames = [];
  for (let f = 0; f < 4; f++) {
    const img = new Img(W, H), hx = 20, hy = f === 3 ? 7 : f === 2 ? 9 : 8, q = f === 1 ? 3 : f === 2 ? 1 : 0;
    // robe: narrow shoulders, a little stooped toward the page
    img.poly([[23, 23], [35, 22], [40, 27], [42, top + 1], [18, top + 1], [20, 28]], RB[2]);
    img.poly([[35, 22], [40, 27], [42, top + 1], [37, top + 1], [36, 28]], RB[1]);
    for (let x = 24; x < 35; x++) img.px(x, x < 29 ? 23 : 22, RB[3]);
    // far arm: out over the ledger, quill in hand
    img.poly([[21, 26], [25, 27], [20 + q, top], [15 + q, top], [15 + q, top - 3]], RB[1]);
    for (let i = 0; i < 4; i++) { img.px(15 + q + i, top - 3, LN[2]); img.px(15 + q + i, top - 2, LN[1]); }
    for (let i = 0; i < 3; i++) { img.px(14 + q + i, top - 2, SK[2]); img.px(14 + q + i, top - 1, SK[i === 0 ? 3 : 2]); }
    // the high collar and the throat
    for (let y = 20; y < 25; y++) for (let x = 24; x < 34; x++) img.px(x, y, x < 27 ? (y < 22 ? 0 : SK[1]) : idx(RB, y === 20 ? 3 : 2));
    for (let x = 27; x < 34; x++) img.px(x, 19, LN[2]); for (let y = 20; y < 25; y++) img.px(27, y, LN[2]);
    // near arm: the sleeve falls from the shoulder, the forearm lies along the desk
    img.poly([[33, 24], [39, 25], [41, 33], [40, top], [30, top], [30, top - 4], [35, top - 5]], RB[2]);
    for (let y = 25; y < 34; y++) img.px(34 + ((y - 25) >> 3), y, RB[1]);
    for (let x = 34; x < 39; x++) img.px(x, 24, RB[3]); for (let x = 31; x < 36; x++) img.px(x, top - 5 + (x < 33 ? 1 : 0), RB[3]);
    for (let j = 0; j < 4; j++) { img.px(29, top - 4 + j, LN[1]); img.px(30, top - 4 + j, LN[2]); }
    for (let i = 0; i < 3; i++) { img.px(26 + i, top - 3, SK[3]); img.px(26 + i, top - 2, SK[2]); img.px(26 + i, top - 1, SK[1]); }
    // head, and the long white hair down to the shoulder
    stamp(img, LHAIR, HEADP, hx + 9, hy + 14);
    stamp(img, LHEAD, f === 3 ? { ...HEADP, y: G[5], Y: HR[3] } : HEADP, hx, hy);
    // the desk and what is on it
    drawDesk(img, F);
    stamp(img, ['.xWWWWWxWWWWWx.', 'xWWxxxWxWxxxWWx', 'ttttttttttttttt'], { W: WX[2], x: WX[1], t: E.earth[4] }, 12, top - 3);       // the ledger, open
    stamp(img, GOODS.bell, GP, 6, top - 6);
    stamp(img, ['.nn.', 'njjn', 'nijn', 'nnnn'], GP, 31, top - 4);                                                                // inkwell
    stamp(img, GOODS.flaskR, GP, 37, top - 7);
    stamp(img, GOODS.stack, GP, 43, top - 9); stamp(img, GOODS.box, GP, 44, top - 14);
    // the quill: nib on the page, the feather back toward his shoulder
    for (let k = 0; k < 13; k++) { const x = 13 + q + Math.round(k * 0.34), y = top - 2 - k; img.px(x, y, k < 2 ? I[1] : HR[3]); if (k > 4) img.px(x + 1, y, HR[k > 10 ? 2 : 3]); if (k > 5 && k < 11) img.px(x + 2, y, HR[1]); }
    img.outline(INK);
    frames.push(img);
  }
  return { frames, ox: W >> 1, oy: F, dur: 30 };
}
