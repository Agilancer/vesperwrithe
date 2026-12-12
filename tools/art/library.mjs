// The Library, painted: one tall room of oak cases off the Grand Entrance's gallery, and the man who keeps it.
// Same castle, same candle-warm stone (E.hall) and the same value plan as the hall: the back wall and its cases stay
// two or three steps under anything you can touch; the floor, the low case and the gallery deck carry the lit edges.
// Books are laid by rule but in SETS: runs of like volumes, a gap, a leaner, a few lying flat. No single-pixel noise.
import { Img, rng, grid } from './px.mjs';
import { ENV as E, HERO as HP, ZOMBIE as Z, INK } from './palette.mjs';
import { idx, recessWall, coursed, dressed, heroStone, column, archD, archRing, LightMap, shifter, damp, soot, banner, bellDevice, candlePools } from './env.mjs';
import { lancet } from './hall.mjs';
import { solidPx } from './road.mjs';
import { T, TILE } from '../../src/rooms.js';

const Hh = E.hall, D = E.deep, I = E.iron, G = E.gold, Wd = E.wood, WX = E.wax;
const WALL = { bh: 12, bw: 26, base: 1, seed: 11, gy: 0 };
const stamp = (img, rows, pal, x, y) => img.blit(grid(rows, pal), x, y);

// ---------------------------------------------------------------- books
// [ramp, body tone, weight]: muted leathers and cloths, all from the master ramps
const BOOKS = [[E.carpet, 2, 5], [E.sky, 5, 4], [E.grass, 3, 3], [E.earth, 4, 4], [Hh, 4, 3], [Z.shroud, 1, 2], [E.bronze, 4, 2], [WX, 0, 1]];
const BOOKW = BOOKS.reduce((a, b) => a + b[2], 0);
const pickSet = (rnd, not) => { for (let n = 0; n < 6; n++) { let r = rnd() * BOOKW; for (const b of BOOKS) { r -= b[2]; if (r < 0) { if (b !== not) return b; break; } } } return BOOKS[0]; };
// one standing spine: a separation line on its west side, a lit east edge when it is thick, gilt bands or a label
function book(img, x, yb, w, h, set, lift, band, lean = 0) {
  const [R, b0] = set, b = b0 + lift;
  for (let j = 0; j < h; j++) { const off = lean ? lean * Math.floor((h - 1 - j) / 3) : 0;
    for (let i = 0; i < w; i++) { let c = idx(R, b + (i === 0 ? -1 : w >= 4 && i === w - 1 ? 1 : 0));
      if (w >= 3 && i > 0) { if ((band === 1 || band === 2) && (j === 2 || (band === 2 && j === h - 3))) c = idx(G, 2 + lift); if (band === 3 && (j === 3 || j === 4)) c = idx(WX, lift); }
      img.px(x + off + i, yb - h + j, c); } }
}
// a book lying flat, spine out
function flat(img, x, yb, w, set, lift) { const [R, b0] = set, b = b0 + lift; for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) img.px(x + i, yb - 3 + j, j === 2 ? idx(R, b - 1) : (i === 2 || i === w - 3) ? idx(G, 2 + lift) : idx(R, b)); }
// one shelf between two uprights: books stand on yb, under `clear` pixels of headroom
function shelfRow(img, x0, x1, yb, clear, rnd, lift = 0) {
  let x = x0, prevH = 0, last = null;
  while (x < x1 - 1) {
    const left = x1 - x, r = rnd();
    if (r < 0.06 && left > 7) { x += 3 + ((rnd() * 4) | 0); prevH = 0; continue; }                                  // a gap where one is out on loan
    if (r < 0.14 && left >= 13) { const n = 2 + ((rnd() * 2) | 0), w = 9 + ((rnd() * 3) | 0); x += 1;                  // a few lying flat
      for (let k = 0; k < n; k++) flat(img, x + (k ? 1 : 0), yb - 3 * k, w - (k ? 2 : 0), pickSet(rnd, last), lift); x += w + 2; prevH = 0; continue; }
    if (r < 0.22 && prevH >= 9 && left >= 10) { const h = prevH - 1, o = Math.floor((h - 1) / 3); book(img, x + o, yb, 3, h, pickSet(rnd, last), lift, 0, -1); x += o + 5; prevH = 0; continue; } // a leaner
    const set = pickSet(rnd, last), w = [2, 3, 3, 3, 4][(rnd() * 5) | 0], n = 2 + ((rnd() * 5) | 0), h = clear - 1 - ((rnd() * 5) | 0), band = rnd() < 0.55 ? 1 + ((rnd() * 3) | 0) : 0;
    let k = 0; for (; k < n && x + w <= x1; k++) { book(img, x, yb, w, h, set, lift, band); x += w; }
    if (!k) break; prevH = h; last = set;
  }
}
// goods laid out for sale: a few things to a shelf, well apart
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
function goodsRow(img, x0, x1, yb, list) { const gap = (x1 - x0) / list.length; list.forEach((k, i) => { const g = grid(GOODS[k], GP); img.blit(g, Math.round(x0 + gap * (i + 0.5) - g.w / 2), yb - g.h); }); }

// An oak case: cornice with dentils, uprights with a bead, shelves on a 16 px pitch, a panelled plinth.
// o.base = carcass tone, o.lift = book tones up a step (the low case you stand on), o.goods = { shelfIndex: [names] }.
function bookcase(img, x0, x1, yTop, yBot, seed, o = {}) {
  const c = o.base ?? 2, lift = o.lift || 0, rnd = rng(seed), corn = o.cornice ?? 8, pl = o.plinth ?? 10, W = x1 - x0, w = (i) => idx(Wd, c + i);
  img.rect(x0, yTop, W, yBot - yTop, w(0));
  const iy0 = yTop + corn, iy1 = yBot - pl, ns = Math.max(1, Math.floor((iy1 - iy0) / 16)), nb = Math.max(1, Math.round((W - 5) / (o.bay || 40)));
  const ux = []; for (let k = 0; k <= nb; k++) ux.push(Math.round(x0 + ((W - 4) * k) / nb));   // west edge of each upright (4 px ends, 3 px dividers sharing the pitch)
  for (let k = 0; k < nb; k++) { const bx0 = ux[k] + (k ? 3 : 4), bx1 = ux[k + 1];
    img.rect(bx0, iy0, bx1 - bx0, iy1 - iy0, Wd[0]);
    for (let s = 0; s < ns; s++) { const y0 = iy0 + s * 16, lastS = s === ns - 1, yb = lastS ? iy1 : y0 + 14, clear = yb - y0;
      if (!lastS) { for (let x = bx0; x < bx1; x++) { img.px(x, yb, w(1)); img.px(x, yb + 1, w(-1)); } }
      const gl = o.goods && o.goods[s]; if (gl) goodsRow(img, bx0 + 2, bx1 - 2, yb, gl); else shelfRow(img, bx0 + 1, bx1 - 1, yb, Math.min(clear, 19), rnd, lift); } }
  for (let k = 0; k <= nb; k++) { const end = k === 0 || k === nb, uw = end ? 4 : 3; for (let y = iy0; y < iy1; y++) for (let i = 0; i < uw; i++) img.px(ux[k] + i, y, w(i === uw - 1 ? -1 : i === uw - 2 ? 1 : 0)); }
  // cornice
  if (corn >= 8) { for (let x = x0 - 2; x < x1 + 2; x++) { img.px(x, yTop, w(2)); img.px(x, yTop + 1, w(1)); img.px(x, yTop + 2, w(-1)); }
    for (let x = x0; x < x1; x++) { const dn = (x - x0) % 6 < 3; for (let j = 3; j < 6; j++) img.px(x, yTop + j, w(dn ? 1 : -1)); img.px(x, yTop + 6, w(1)); img.px(x, yTop + 7, w(-2)); } }
  else for (let x = x0; x < x1; x++) for (let j = 0; j < corn; j++) img.px(x, yTop + j, w(j === 0 ? 1 : j === corn - 1 ? -2 : 0));
  // plinth
  for (let x = x0 - (pl >= 8 ? 1 : 0); x < x1 + (pl >= 8 ? 1 : 0); x++) for (let j = 0; j < pl; j++) img.px(x, iy1 + j, w(j === 0 ? 2 : j === pl - 1 ? -1 : 0));
  if (pl >= 8) for (let k = 0; k < nb; k++) { const px0 = ux[k] + 5, px1 = ux[k + 1] - 1; for (let y = iy1 + 3; y < yBot - 2; y++) for (let x = px0; x < px1; x++) img.px(x, y, w(y === iy1 + 3 || x === px0 ? -2 : y === yBot - 3 || x === px1 - 1 ? 1 : -1)); }
}

// oak panelling: rail, stiles and sunk panels (the plain wall behind the librarian's desk)
function panelling(img, x0, x1, yTop, yBot, c = 2) {
  const w = (i) => idx(Wd, c + i), W = x1 - x0, n = Math.max(1, Math.round(W / 30));
  for (let y = yTop; y < yBot; y++) for (let x = x0; x < x1; x++) img.px(x, y, w(y === yTop ? 2 : y === yTop + 1 ? 1 : y === yTop + 3 ? -1 : y >= yBot - 6 ? (y === yBot - 6 ? 1 : y === yBot - 1 ? -1 : 0) : 0));
  for (let k = 0; k < n; k++) { const a = Math.round(x0 + 4 + ((W - 4) * k) / n), b = Math.round(x0 + ((W - 4) * (k + 1)) / n), ya = yTop + 8, yb = yBot - 10;
    for (let y = ya; y < yb; y++) for (let x = a; x < b; x++) img.px(x, y, w(y === ya || x === a ? -2 : y === yb - 1 || x === b - 1 ? 1 : -1)); }
}
// stone wainscot panel, as in the hall
function panel(img, x, y, w, h, R, b) { if (h < 8 || w < 8) return; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(R, j === 0 || i === 0 ? b - 2 : j === h - 1 || i === w - 1 ? b + 1 : b - 1)); }

// timber balustrade: a moulded handrail, square balusters, newels at the ends
function rail(img, x0, x1, yTop, yBot, c = 3) {
  const w = (i) => idx(Wd, c + i);
  for (let x = x0 + 9; x < x1 - 8; x += 8) for (let y = yTop + 4; y < yBot - 2; y++) { img.px(x, y, w(0)); img.px(x + 1, y, w(-2)); }
  for (let x = x0; x < x1; x++) { img.px(x, yTop, w(1)); img.px(x, yTop + 1, w(0)); img.px(x, yTop + 2, w(0)); img.px(x, yTop + 3, w(-2)); img.px(x, yBot - 2, w(0)); img.px(x, yBot - 1, w(-2)); }
}
function newel(img, x, yTop, yBot, c = 3) { const w = (i) => idx(Wd, c + i);
  for (let y = yTop; y < yBot; y++) for (let i = 0; i < 6; i++) img.px(x + i, y, w(i === 0 ? -1 : i === 4 ? 1 : i === 5 ? -2 : 0));
  for (let i = -1; i < 7; i++) { img.px(x + i, yTop - 2, w(1)); img.px(x + i, yTop - 1, w(-1)); } for (let i = 1; i < 5; i++) { img.px(x + i, yTop - 4, w(1)); img.px(x + i, yTop - 3, w(0)); } }

// a lectern seen from the front: the sloped board with an open book, a post, a spread foot
const LECTERN = ['..xWWWWxWWWWx..', '..xWxxWxWxxWx..', '..xWWWWxWWWWx..', '..xWxxWxWxxWx..', '..xWWWWxWWWWx..', '.cxxxxxxxxxxxc.', 'cCCCCCCCCCCCCCk', '.kkkkkkkkkkkkk.', '...kkkkkkkkk...', '......cCk......', '......cCk......', '......cCk......', '......cCk......', '......cCk......', '......cCk......', '......cCk......', '......cCk......', '......cCk......', '......cCk......', '.....ccCkk.....', '...cccCCCkkk...', '...kkkkkkkkk...'];
const LP = { W: WX[1], x: WX[0], C: Wd[4], c: Wd[3], k: Wd[2] };
function readingTable(img, x0, x1, yF) { const yT = yF - 17;
  for (let x = x0; x < x1; x++) { img.px(x, yT, Wd[4]); img.px(x, yT + 1, Wd[3]); img.px(x, yT + 2, Wd[1]); }
  for (const lx of [x0 + 2, x1 - 5]) for (let y = yT + 3; y < yF; y++) { img.px(lx, y, Wd[2]); img.px(lx + 1, y, Wd[3]); img.px(lx + 2, y, Wd[1]); }
  for (let x = x0 + 5; x < x1 - 5; x++) { img.px(x, yF - 6, Wd[3]); img.px(x, yF - 5, Wd[1]); }
  stamp(img, ['xWWWWxWWWWx', 'xWxxWxWxxWx', 'ttttttttttt'], { ...LP, t: E.earth[4] }, x0 + 4, yT - 3);
  flat(img, x1 - 15, yT, 10, BOOKS[1], 0); flat(img, x1 - 14, yT - 3, 8, BOOKS[0], 0);
}
// the rolling ladder: two stiles and rungs hung from a brass rail, leaning a little, small iron wheels at the foot
function ladder(img, xTop, yTop, xBot, yBot) {
  const at = (y) => Math.round(xTop + ((xBot - xTop) * (y - yTop)) / (yBot - yTop));
  for (let y = yTop; y < yBot - 3; y++) { const x = at(y); if ((y - yTop) % 9 === 6 || (y - yTop) % 9 === 7) for (let i = 2; i < 12; i++) img.px(x + i, y, (y - yTop) % 9 === 6 ? Wd[4] : Wd[1]); }
  for (let y = yTop; y < yBot - 3; y++) { const x = at(y); for (const sx of [0, 12]) { img.px(x + sx, y, Wd[4]); img.px(x + sx + 1, y, Wd[2]); } }
  for (const sx of [-1, 11]) { const x = at(yBot - 3) + sx; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) if (!((i === 0 || i === 3) && (j === 0 || j === 2))) img.px(x + i, yBot - 3 + j, I[j === 0 ? 4 : 2]); }
  for (const sx of [0, 12]) { for (let i = 0; i < 2; i++) for (let j = -3; j < 1; j++) img.px(xTop + sx + i, yTop + j, G[i ? 2 : 3]); }
}

// ---------------------------------------------------------------- the room
export function paintLibrary(room) {
  const W = room.w * TILE, H = room.h * TILE, back = new Img(W, H), tiles = new Img(W, H), front = new Img(W, H), lights = [], lm = new LightMap(W, H);
  const FL = 16 * TILE, GAL = 10 * TILE, GX0 = 40 * TILE, GX1 = 61 * TILE, LC0 = 35 * TILE, LC1 = 38 * TILE, LCT = 13 * TILE;
  const sp = (x, y) => solidPx(room, x, y);
  const PIERS = [58, 238, 342, 530, 638, 808, 956], CT = 60, WIN = 585, WYB = 178;

  // ============ back: the wall, coursed and dark
  coursed(back, 0, 0, W, H, Hh, { ...WALL, shade: (x, y) => (y < 60 ? -1 : 0) });
  for (const [k, x, y] of [['crack', 30, 110], ['chipTR', 610, 200], ['patch', 992, 150], ['hollow', 556, 196]]) heroStone(back, k, x, y, Hh, WALL);
  // stone wainscot along the foot of the wall (the cases and the panelling cover most of it)
  for (let x = 0; x < W; x++) for (let j = 0; j < 30; j++) back.px(x, FL - 30 + j, idx(Hh, j === 0 ? 5 : j === 1 ? 3 : j === 29 ? 1 : 2));
  for (let x = 6; x < W; x += 40) panel(back, x, FL - 25, 34, 20, Hh, 2);
  for (const x of [562, 602]) panel(back, x, FL - 25, 34, 20, Hh, 2);
  // vault ribs down to the pier heads
  const rib = (x0, x1) => { const half = (x1 - x0) / 2; for (const s of [0, 1]) for (let t = 0; t < half * 2; t++) { const a = ((t / (half * 2)) * Math.PI) / 2, x = s ? x1 - (half - Math.cos(a) * half) : x0 + (half - Math.cos(a) * half), y = 50 - Math.sin(a) * 19; if (y < 32) continue; back.px(x, y, Hh[5]); back.px(x, y + 1, Hh[3]); back.px(x, y + 2, Hh[1]); } };
  for (let i = 0; i < PIERS.length - 1; i++) rib(PIERS[i], PIERS[i + 1]); rib(-60, 58); rib(956, 1060);
  for (const cx of PIERS) column(back, cx, 50, FL, 14, Hh, { base: 4, drum: 46 });
  // the one great window, in the bay behind the low case
  lancet(back, WIN, WYB, { variant: 0, h: 140 });
  // the house banner at either end
  banner(back, 25, 74, 18, 78); banner(back, 975, 74, 18, 78);

  // the towering cases, bay by bay between the piers
  bookcase(back, 68, 228, CT, FL, 21, { bay: 40 });
  bookcase(back, 352, 520, CT, FL, 22, { bay: 42 });
  // the librarian's bay: a case of his wares over plain oak panelling
  bookcase(back, 250, 330, CT, 190, 23, { bay: 40, plinth: 4, goods: { 5: ['flaskR', 'box', 'candles'], 6: ['stack', 'phial', 'flaskB'], 4: ['scroll', 'bell', 'scroll'] } });
  panelling(back, 247, 333, 190, FL, 2);
  // east: the upper cases stand on the gallery, the lower ones under it
  bookcase(back, 648, 800, CT, GAL, 24, { bay: 38, plinth: 4 }); bookcase(back, 816, 944, CT, GAL, 25, { bay: 42, plinth: 4 });
  bookcase(back, 648, 800, GAL + 18, FL, 26, { bay: 38, cornice: 3 }); bookcase(back, 816, 944, GAL + 18, FL, 27, { bay: 42, cornice: 3 });
  // brass rail and the rolling ladder on the second great case
  for (let x = 354; x < 518; x++) { back.px(x, CT + 10, G[3]); back.px(x, CT + 11, G[1]); } for (const bx of [356, 436, 514]) for (let j = 0; j < 2; j++) for (let i = 0; i < 2; i++) back.px(bx + i, CT + 8 + j, G[2]);
  ladder(back, 462, CT + 12, 470, FL);

  // the way on to the Marble Cloister: the east door, the passage dark beyond it, its lintel and its jamb (the west door's
  // mirror, lit the same way: the jamb's east face takes the light)
  { const dT = 11 * TILE;
    for (let y = dT; y < FL; y++) for (let x = W - 30; x < W; x++) back.px(x, y, idx(D, y > FL - 7 ? 2 : x >= W - 12 ? 0 : 1));
    recessWall(back, W - 30, W, dT, FL - 7, D);   // the passage's far wall, where the open leaf lies
    for (let x = W - 42; x < W; x++) for (let j = 0; j < 9; j++) back.px(x, dT - 9 + j, idx(Hh, j === 0 ? 6 : j === 8 ? 2 : (W - 1 - x) % 18 === 17 ? 3 : 5));
    for (let j = 0; j < 7; j++) for (let i = 0; i < 7 - j; i++) back.px(W - 30 + i, dT + j, idx(Hh, i === 6 - j ? 2 : 4));
    for (let y = dT; y < FL; y++) for (let i = 0; i < 5; i++) back.px(W - 31 - i, y, idx(Hh, i === 0 ? 6 : i === 4 ? 2 : 4 - ((y - dT) % 14 === 13 ? 1 : 0))); }
  // the way in from the hall's gallery: the passage dark beyond, a lintel, a hanging jamb
  { const dT = 11 * TILE;
    for (let y = dT; y < FL; y++) for (let x = 0; x < 30; x++) back.px(x, y, idx(D, y > FL - 7 ? 2 : x < 12 ? 0 : 1));
    recessWall(back, 0, 30, dT, FL - 7, D);
    for (let x = 0; x < 42; x++) for (let j = 0; j < 9; j++) back.px(x, dT - 9 + j, idx(Hh, j === 0 ? 6 : j === 8 ? 2 : x % 18 === 17 ? 3 : 5));
    for (let j = 0; j < 7; j++) for (let i = 0; i < 7 - j; i++) back.px(29 - i, dT + j, idx(Hh, i === 6 - j ? 2 : 4));
    for (let y = dT; y < FL; y++) for (let i = 0; i < 5; i++) back.px(30 + i, y, idx(Hh, i === 0 ? 2 : i === 4 ? 6 : 4 - ((y - dT) % 14 === 13 ? 1 : 0)));
    bellDevice(back, 21, dT - 22, Hh, 4); }

  // the reading gallery's carriage (all behind the hero): a bressummer on stone corbels at the piers, oak posts with
  // knee braces between them. The deck itself is on the tiles layer.
  const BY = GAL + 11;
  for (let x = GX0 - 2; x < GX1; x++) for (let j = 0; j < 6; j++) back.px(x, BY + j, idx(Wd, j === 0 ? 3 : j === 5 ? 0 : 2));
  for (const cx of [638, 808, 956]) for (let s = 0; s < 3; s++) { const hw = 11 - s * 2; for (let j = 0; j < 4; j++) for (let i = -hw; i < hw; i++) back.px(cx + i, BY + 6 + s * 4 + j, idx(Hh, 4 + (j === 0 ? 1 : j === 3 ? -2 : 0) + (i >= hw - 2 ? 1 : i < -hw + 2 ? -1 : 0))); }
  for (const px of [724, 882]) {
    for (let y = BY + 6; y < FL - 6; y++) for (let i = 0; i < 6; i++) back.px(px - 3 + i, y, idx(Wd, i === 0 ? 2 : i === 4 ? 4 : i === 5 ? 1 : 3));
    for (const s of [-1, 1]) for (let y = BY + 6; y < BY + 30; y++) { const o = 3 + Math.round(((BY + 30 - y) * 20) / 24); for (let i = 0; i < 3; i++) back.px(px + s * (o + i) - (s < 0 ? 1 : 0), y, idx(Wd, i === 0 ? (s > 0 ? 2 : 4) : i === 2 ? (s > 0 ? 4 : 1) : 3)); }
    for (let j = 0; j < 6; j++) for (let i = -5; i < 5; i++) back.px(px + i, FL - 6 + j, idx(Hh, j === 0 ? 6 : j === 5 ? 2 : i > 2 ? 5 : 4));
  }
  // everything under the deck sits a step down, two right under the boards
  { const sm = new LightMap(W, H); sm.region(GX0 + 6, BY + 6, GX1 - 1, FL - 1, (x, y) => (y < BY + 12 ? -2 : -1));
    sm.apply(back, shifter([Hh, Wd, G, E.carpet, E.sky, E.grass, E.earth, Z.shroud, E.bronze, WX]), null); }
  // on the gallery: balustrade at the back, lecterns and a reading table
  rail(back, GX0 + 4, GX1 - 2, GAL - 24, GAL); for (const nx of [GX0 + 1, 805, GX1 - 7]) newel(back, nx, GAL - 28, GAL);
  stamp(back, LECTERN, LP, 670, GAL - LECTERN.length); stamp(back, LECTERN, LP, 772, GAL - LECTERN.length);
  readingTable(back, 860, 896, GAL);

  // ============ tiles: dressed stone, the deck, the low case
  dressed(tiles, 0, 0, W, H, Hh, { bh: 16, bw: 32, base: 3, seed: 9, gy: 0, mask: sp, shade: (x, y) => (y < 32 ? -1 : 0) + (y > FL + 14 ? -1 : 0) + (y > FL + 30 ? -1 : 0) });
  for (const [k, x, y] of [['crack', 180, FL + 10], ['chipTR', 610, FL + 8], ['chipBL', 880, FL + 20]]) heroStone(tiles, k, x, y, Hh, { bh: 16, bw: 32, regular: true, gy: 0, base: 3 });
  const CP = E.carpet, RUN0 = 20, RUN1 = W - 34;
  for (let x = 0; x < W; x++) { const y = FL; if (!sp(x, y) || sp(x, y - 1)) continue;
    for (let j = 0; j < 6; j++) tiles.px(x, y + j, idx(Hh, j === 0 ? 7 : j === 1 ? 6 : j === 5 ? 2 : x % 32 === 31 ? 3 : 4));
    if (x >= RUN0 && x < RUN1) { tiles.px(x, y, CP[x % 7 === 3 ? 5 : 4]); tiles.px(x, y + 1, CP[3]); tiles.px(x, y + 2, CP[x % 11 === 5 ? 2 : 3]); tiles.px(x, y + 3, G[x % 4 === 3 ? 2 : x % 4 === 1 ? 4 : 3]); tiles.px(x, y + 4, CP[1]); tiles.px(x, y + 5, Hh[6]); tiles.px(x, y + 6, Hh[3]); } }
  for (const [ex, s] of [[RUN0, -1], [RUN1 - 1, 1]]) for (let i = 1; i <= 4; i++) { tiles.px(ex + s * i, FL, i % 2 ? G[4] : CP[3]); tiles.px(ex + s * i, FL + 1, i % 2 ? G[3] : Hh[6]); if (i % 2) tiles.px(ex + s * i, FL + 2, G[2]); }
  // soffits: the vault, the head of the west door
  for (let x = 0; x < W; x++) { const y = 31; if (sp(x, y) && !sp(x, y + 1)) { tiles.px(x, y, Hh[0]); tiles.px(x, y - 1, Hh[2]); tiles.px(x, y - 2, x % 8 < 4 ? Hh[3] : Hh[1]); } }
  for (let x = 0; x < TILE; x++) for (const xx of [x, W - 1 - x]) { tiles.px(xx, 11 * TILE - 1, Hh[0]); tiles.px(xx, 11 * TILE - 2, Hh[2]); }
  // the gallery deck: boards with a lit nosing, joist ends in the fascia
  for (let x = GX0; x < GX1; x++) { const u = x - GX0, je = u % 16 >= 6 && u % 16 < 11, end = x === GX1 - 1 ? 1 : x === GX0 ? -1 : 0;
    tiles.px(x, GAL, Wd[5]); tiles.px(x, GAL + 1, idx(Wd, 4 + (u % 28 === 27 ? -1 : 0))); tiles.px(x, GAL + 2, idx(Wd, 3 + (u % 28 === 27 ? -1 : 0))); tiles.px(x, GAL + 3, Wd[1]);
    for (let j = 4; j < 10; j++) tiles.px(x, GAL + j, idx(Wd, (je && j >= 5 && j <= 8 ? (j === 5 ? 4 : u % 16 === 6 ? 2 : 3) : 2) + (j === 4 ? 1 : 0) + (end && !je ? end : 0)));
    tiles.px(x, GAL + 10, Wd[0]); }
  // the low case: a free-standing bookcase, its top the step up
  bookcase(tiles, LC0 + 1, LC1 - 1, LCT + 4, FL, 31, { base: 3, lift: 1, bay: 46, cornice: 1, plinth: 8 });
  for (let x = LC0; x < LC1; x++) { tiles.px(x, LCT, Wd[5]); tiles.px(x, LCT + 1, Wd[5]); tiles.px(x, LCT + 2, Wd[4]); tiles.px(x, LCT + 3, Wd[3]); tiles.px(x, LCT + 4, Wd[1]); }
  for (let j = 0; j < 4; j++) { tiles.px(LC0, LCT + j, Wd[3]); tiles.px(LC1 - 1, LCT + j, Wd[4]); }

  // ============ front: the door jamb the hero passes behind
  { const y0d = 11 * TILE, h = 5 * TILE; dressed(front, 0, y0d - 12, 10, h + 12, Hh, { bh: 12, bw: 20, base: 4, seed: 2, gy: 0 }); for (let y = y0d - 12; y < y0d + h; y++) front.px(9, y, Hh[6]);
    dressed(front, W - 10, y0d - 12, 10, h + 12, Hh, { bh: 12, bw: 20, base: 4, seed: 3, gy: 0 }); for (let y = y0d - 12; y < y0d + h; y++) front.px(W - 10, y, Hh[2]); }

  // ============ light, baked as in the hall: two hard bands round every flame, wrapped on the piers, a lens on the floor
  const SHAFTS = PIERS.map((c) => [c, 7, FL]);
  const form = (x, y, lx) => { if (y < 50) return null;
    for (const [c, hw, yb] of SHAFTS) { if (y >= yb || x < c - hw - 9 || x >= c + hw + 9) continue; const side = Math.max(-1, Math.min(1, (lx - c) / hw)), u = (x + 0.5 - c) / hw;
      if (Math.abs(u) <= 1) return [x + 0.5, y + 0.5, 7 * u * side + 3 * Math.sqrt(1 - u * u) - 4 * Math.abs(side)];
      if (u * side < 0 && Math.abs(side) === 1) return [x + 0.5, y + 0.5, -99]; }
    return null; };
  const LENS = [16, 16, 14, 12, 10, 6];
  // pools centred on the flame (column e.x, row e.y - 33); a candle's own pool is a patch the game shows while it burns
  const pool = (L, e) => { L.disc(e.x + 0.5, e.y - 32.5, [[15, 2], [34, 1]], 1, form); L.region(e.x - 16, e.y, e.x + 16, e.y + 5, (x, y) => (Math.abs(x - e.x) < LENS[y - e.y] ? 1 : 0)); };
  const warmCore = (L, e) => { for (let y = e.y - 48; y < e.y - 16; y++) for (let x = e.x - 16; x <= e.x + 16; x++) if (x >= 0 && x < W && y >= 0 && y < H && Math.hypot(x - e.x, y - (e.y - 33)) <= 15) L.tint[y * W + x] = 0; };
  const candles = room.ents.filter((e) => e.type === 'candle'), braziers = room.ents.filter((e) => e.type === 'brazier');
  for (const e of [...candles, ...braziers]) soot(lm, e.x + 1, e.y - 46);
  for (const e of braziers) pool(lm, e);
  [[30, 34, 0], [600, 34, 1], [990, 34, 3]].forEach(([x, y, k], i) => damp(lm, x, y, k, i % 2 === 1));
  // moonlight through the window: the twin lights rake west down the wall and turn onto the floor (the hall's rule)
  { const cx = WIN, yb = WYB, drop = (FL - yb) >> 1;
    for (let y = yb; y < FL + 7; y++) { const fl = y - FL, shift = fl >= 0 ? drop + fl * 2 : (y - yb) >> 1;
      for (const a0 of [cx - 27, cx + 4]) { const a = a0 - shift, b = a + 23 + (fl > 0 ? fl : 0); for (let x = Math.max(a, fl >= 0 ? 0 : 523); x <= b; x++) { lm.cool(x, y); if (x >= a + 2 && x <= b - 2 && y > yb + 5 && y < FL + 6) lm.add(x, y, 1); } } } }
  for (const e of braziers) warmCore(lm, e);
  const sh = shifter([Hh, E.carpet, G, I, Wd, WX, E.sky, E.grass, E.earth, Z.shroud, E.bronze]), tint = [{ from: Hh, to: E.pool }, { from: E.carpet, to: E.carpetPool }];
  const pools = candlePools({ back, tiles }, lm, candles, (L, e) => { pool(L, e); warmCore(L, e); }, sh, tint);
  return { back, tiles, front, lights, pools };
}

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

// ---------------------------------------------------------------- preview: node tools/art/library.mjs [outDir]
if (process.argv[1] && process.argv[1].endsWith('library.mjs')) {
  const out = (process.argv[2] || '/tmp/claude-0/s/590596291414/scratchpad').replace(/\/$/, '') + '/';
  const { ROOMS } = await import('../../src/rooms.js');
  const p = paintLibrary(ROOMS.library), lib = librarianFrames(), room = new Img(p.back.w, p.back.h);
  room.blit(p.back, 0, 0).blit(p.tiles, 0, 0);
  const npc = ROOMS.library.ents.find((e) => e.type === 'npc'); if (npc) room.blit(lib.frames[0], npc.x - lib.ox, npc.y - lib.oy);
  room.blit(p.front, 0, 0);
  room.save(out + 'library_room.png'); room.crop(0, 0, 512, room.h).save(out + 'library_w.png', 2); room.crop(512, 0, 512, room.h).save(out + 'library_e.png', 2);
  const sheet = new Img(lib.frames.length * 64 + 4, 76).clear(Hh[1]);
  for (let y = 70; y < 76; y++) for (let x = 0; x < sheet.w; x++) sheet.px(x, y, Hh[y === 70 ? 6 : 4]);
  lib.frames.forEach((f, i) => sheet.blit(f, 4 + i * 64 + 30 - lib.ox, 70 - lib.oy));
  sheet.save(out + 'librarian.png', 4);
  console.log('library preview ->', out, `librarian ${lib.frames[0].w}x${lib.frames[0].h} ox ${lib.ox} oy ${lib.oy} dur ${lib.dur}`);
}
