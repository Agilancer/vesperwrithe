// Stacks scenery A: cases, cabinets, desks, a lectern.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, OL, done, block, bx, cy, cH, ba, rod, postV, beamH, rivets, OAK, BRS, BKS, spine1, bookRow, flatStack, bookcase, brassH, dial } from './_scenery_kit.mjs';
import { dn, up } from '../deco/_brush.mjs';

function bookcaseTall() { const img = new Img(46, 84); bookcase(img, 2, 2, 42, 80, { shelves: 5, seed: 3 });
  for (const [x, y] of [[4, 0], [41, 0]]) { img.hline(x, x + 2, y + 1, OAK[4]); img.px(x + 1, y, OAK[5]); }
  img.hline(18, 28, 3, BRS[4]); img.px(23, 3, BRS[6]); return done(img); }
function bookcaseGlazed() { const img = new Img(50, 88); const rows = bookcase(img, 2, 2, 46, 84, { shelves: 5, seed: 8, side: 5 });
  // two glass doors: oak stiles and muntins, books seen dimmed through the glass
  const x0 = 7, x1 = 42, y0 = 7, y1 = 78, mid = 24;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (img.a(x, y) && img.get(x, y) !== 0) img.px(x, y, dn(img.get(x, y), 1));
  for (const [a, b] of [[x0, mid - 1], [mid + 1, x1 - 1]]) { for (let y = y0; y < y1; y++) { img.px(a, y, OAK[4]); img.px(b, y, OAK[3]); } img.hline(a, b, y0, OAK[5]); img.hline(a, b, y1 - 1, OAK[2]);
    for (let y = y0 + 14; y < y1 - 6; y += 14) img.hline(a, b, y, OAK[3]); for (let x = Math.round((a + b) / 2); x <= Math.round((a + b) / 2); x++) img.vline(x, y0, y1 - 1, OAK[3]); }
  img.vline(mid, y0, y1 - 1, OAK[4]); img.vline(mid + 1, y0, y1 - 1, OAK[2]);
  for (const [x, y] of [[11, 12], [12, 11], [13, 10], [30, 24], [31, 23], [32, 22]]) { const c = img.get(x, y); if (c) img.px(x, y, up(c, 1)); }
  img.rect(mid - 2, 44, 5, 6, BRS[4]); img.px(mid, 46, BRS[1]); img.px(mid, 47, BRS[1]); img.px(mid - 1, 44, BRS[6]); img.px(mid + 1, 44, BRS[6]);
  for (const x of [mid - 4, mid + 4]) { img.px(x, 40, BRS[6]); img.px(x, 41, BRS[4]); }
  return done(img); }
function bookcaseNarrow() { const img = new Img(28, 76); bookcase(img, 2, 2, 24, 72, { shelves: 5, seed: 21, side: 3, gap: 0.12 }); img.hline(7, 20, 3, OAK[5]);
  // a card-holder plate on the plinth
  img.rect(10, 69, 8, 3, BRS[4]); img.hline(10, 17, 69, BRS[6]); img.px(12, 70, OAK[1]); img.px(15, 70, OAK[1]); return done(img); }
function folioCase() { const img = new Img(62, 66); bookcase(img, 2, 2, 58, 62, { shelves: 3, seed: 14, side: 5, flat: { 1: [3, 22], 2: [2, 18] } });
  // pull-out atlas slides: two brass knobs under the lowest shelf
  for (const x of [18, 44]) { img.px(x, 56, BRS[6]); img.px(x + 1, 56, BRS[5]); img.px(x, 57, BRS[3]); img.px(x + 1, 57, BRS[3]); }
  return done(img); }
function pigeonholeCabinet() { const img = new Img(50, 66), sh = new Shape(50, 66);
  sh.rect(2, 2, 46, 58, 1); sh.rect(0, 0, 50, 4, 2); sh.rect(1, 58, 48, 6, 3); sh.rect(4, 62, 6, 4, 4); sh.rect(40, 62, 6, 4, 4);
  render(img, sh, { 1: bx(OAK, 3, { hi: 1 }), 2: bx(OAK, 4), 3: bx(OAK, 3), 4: bx(OAK, 2) });
  const cw = 10, ch = 12;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const x = 5 + c * 10 + (c > 1 ? 0 : 0), y = 7 + r * 13, k = hash(r, c, 6);
    img.rect(x, y, 8, ch - 1, OAK[0]); img.hline(x, x + 7, y, OAK[1]);
    if (k < 0.45) { for (let q = 0; q < 2; q++) { const cx = x + 2 + q * 3, cyy = y + 5 + (q * 2); for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) if (i * i + j * j <= 5) img.px(cx + i, cyy + j, E.wax[i > 0 ? 2 : j < -1 ? 1 : 0]); img.px(cx, cyy, E.earth[2]); img.px(cx + 1, cyy, E.earth[3]); } }
    else if (k < 0.75) { img.rect(x + 1, y + 4, 6, 6, E.wax[1]); img.hline(x + 1, x + 6, y + 4, E.wax[2]); img.vline(x + 7, y + 5, y + 9, E.wax[0]); img.hline(x + 1, x + 6, y + 7, E.carpet[3]); }
    else if (k < 0.9) { img.rect(x + 1, y + 7, 6, 3, E.wax[1]); img.hline(x + 1, x + 6, y + 7, E.wax[2]); img.rect(x + 2, y + 5, 5, 2, E.wax[0]); }
    img.hline(x + 1, x + 6, y + ch - 1, OAK[5]); img.rect(x + 2, y + ch, 4, 1, BRS[5]); }
  return done(img); }
function lowShelf() { const img = new Img(58, 40); const rows = bookcase(img, 2, 12, 54, 26, { shelves: 2, seed: 31, side: 4, top: 3, plinth: 3 });
  // the top: a flat stack and an open volume held by two brass bookends
  flatStack(img, 14, 12, 18, 4, 5, 4); bookRow(img, 28, 46, 12, 8, 10, 40, { gap: 0 });
  for (const x of [26, 46]) { img.vline(x, 4, 11, BRS[4]); img.vline(x + 1, 4, 11, BRS[5]); img.px(x + 1, 4, BRS[6]); }
  return done(img); }
function displayCase() { const img = new Img(46, 64), sh = new Shape(46, 64);
  sh.rect(2, 34, 42, 4, 1); sh.rect(4, 38, 4, 24, 2); sh.rect(38, 38, 4, 24, 2); sh.rect(5, 52, 36, 2, 3); sh.rect(2, 60, 8, 3, 4); sh.rect(36, 60, 8, 3, 4);
  render(img, sh, { 1: bx(OAK, 4), 2: cy(OAK, 3), 3: bx(OAK, 3), 4: bx(OAK, 2) });
  // the vitrine: brass edges, glass over a plum cloth, a book lying open under it, a streak of light
  img.rect(4, 6, 38, 28, E.deep[3]); for (let x = 4; x < 42; x++) img.px(x, 33, E.deep[4]);
  img.rect(5, 31, 36, 3, E.carpet[1]); img.hline(5, 40, 31, E.carpet[2]);
  for (const x0 of [8, 24]) for (let i = 0; i < 15; i++) { const hgt = 7 - Math.round(Math.abs(i - (x0 === 8 ? 14 : 0)) / 14 * 3); img.vline(x0 + i, 31 - hgt, 30, E.wax[i === 14 || i === 0 ? 0 : 1 + ((i + hgt) % 7 === 0 ? 0 : 0)]); img.px(x0 + i, 31 - hgt, E.wax[2]); }
  for (const x0 of [10, 26]) for (let y = 26; y < 30; y += 2) img.hline(x0, x0 + 10, y, E.earth[3]);
  img.vline(23, 22, 30, E.earth[2]);
  img.hline(3, 42, 5, BRS[6]); img.hline(3, 42, 34, BRS[4]); img.vline(3, 5, 34, BRS[4]); img.vline(42, 5, 34, BRS[6]); img.hline(3, 42, 4, BRS[5]); img.vline(23, 5, 20, BRS[3]);
  for (let k = 0; k < 4; k++) { img.px(34 + k, 8 + k, E.glass[3]); img.px(10 + k, 10 + k, E.glass[2]); }
  img.rect(20, 35, 5, 2, BRS[5]); img.px(22, 36, OAK[0]);
  return done(img); }
function bureau() { const img = new Img(48, 88), sh = new Shape(48, 88);
  sh.rect(2, 44, 44, 42, 1); sh.rect(0, 42, 48, 4, 2); sh.rect(3, 4, 42, 38, 3); sh.rect(1, 0, 46, 4, 2); sh.rect(2, 84, 6, 4, 4); sh.rect(40, 84, 6, 4, 4);
  render(img, sh, { 1: bx(OAK, 3, { hi: 1 }), 2: bx(OAK, 4), 3: bx(OAK, 3, { hi: 1 }), 4: bx(OAK, 2) });
  // the upper cabinet: a glazed door with books; the fall-front shut below with a brass escutcheon; three drawers under
  for (let y = 8; y < 38; y++) for (let x = 6; x < 42; x++) img.px(x, y, OAK[0]);
  bookRow(img, 7, 41, 21, 8, 12, 71, { gap: 0.05 }); img.hline(6, 41, 21, OAK[5]); img.hline(6, 41, 22, OAK[1]); bookRow(img, 7, 41, 36, 8, 12, 73, { gap: 0.05, lean: 4 }); img.hline(6, 41, 36, OAK[5]); img.hline(6, 41, 37, OAK[1]);
  for (let y = 7; y < 39; y++) { img.px(5, y, OAK[4]); img.px(42, y, OAK[3]); } img.hline(5, 42, 7, OAK[5]); img.hline(5, 42, 38, OAK[2]); img.vline(23, 8, 37, OAK[3]);
  for (const [x, y] of [[9, 11], [10, 10]]) img.px(x, y, E.glass[3]);
  img.rect(4, 48, 40, 15, OAK[3]); img.hline(4, 43, 48, OAK[5]); img.hline(4, 43, 62, OAK[1]); img.rect(7, 51, 34, 9, OAK[4]); img.hline(7, 40, 51, OAK[5]); img.vline(7, 51, 59, OAK[3]);
  img.rect(22, 54, 4, 4, BRS[5]); img.px(23, 55, OAK[0]); img.px(23, 56, OAK[0]); img.hline(22, 25, 54, BRS[6]);
  for (const y of [66, 74]) { img.rect(5, y, 38, 7, OAK[3]); img.hline(5, 42, y, OAK[5]); img.hline(5, 42, y + 6, OAK[1]); img.rect(20, y + 2, 8, 2, BRS[5]); img.hline(20, 27, y + 2, BRS[6]); }
  return done(img); }
function standingDesk() { const img = new Img(46, 52), sh = new Shape(46, 52);
  sh.poly([[1, 12], [44, 6], [44, 11], [1, 17]], 1); sh.rect(3, 17, 40, 4, 2); sh.rect(3, 21, 4, 29, 3); sh.rect(38, 21, 4, 29, 3); sh.rect(7, 22, 31, 2, 4); sh.rect(7, 42, 31, 3, 2); sh.rect(1, 48, 8, 4, 5); sh.rect(36, 48, 8, 4, 5); sh.rect(1, 8, 44, 1, 2);
  render(img, sh, { 1: bx(OAK, 4), 2: bx(OAK, 3), 3: cy(OAK, 3), 4: bx(OAK, 2), 5: bx(OAK, 2) });
  // a ledge lip at the foot of the slope, an inkwell sunk in the lip, a quill, and a ledger held open with a brass rule
  img.hline(1, 44, 15, OAK[5]); img.rect(34, 5, 5, 3, I[3]); img.hline(34, 38, 5, I[5]); img.px(36, 4, E.wax[2]);
  rod(img, 36, 4, 42, -1 + 0, E.wax, 1, 1);
  img.rect(8, 8, 22, 7, E.wax[1]); img.hline(8, 29, 8, E.wax[2]); img.vline(19, 8, 14, E.wax[0]); for (let y = 10; y < 14; y += 2) { img.hline(10, 17, y, E.earth[3]); img.hline(21, 28, y, E.earth[3]); }
  // the shelf below, ledgers upright, a drawer pull
  bookRow(img, 8, 36, 41, 9, 14, 52, { gap: 0 }); img.rect(18, 26, 10, 8, OAK[3]); img.hline(18, 27, 26, OAK[5]); img.rect(21, 29, 4, 2, BRS[5]);
  return done(img); }
function lecternOak() { const img = new Img(36, 48), sh = new Shape(36, 48);
  sh.poly([[2, 6], [32, 0], [34, 4], [4, 10]], 1); sh.rect(5, 10, 24, 5, 2);
  sh.turn(17, [[15, 3], [17, 2.5], [22, 3], [24, 5], [26, 3], [34, 3.5], [36, 5], [38, 3], [40, 3.5]], 3);
  sh.poly([[17, 38], [4, 46], [4, 48], [31, 48], [31, 46]], 4);
  render(img, sh, { 1: bx(OAK, 4), 2: bx(OAK, 3), 3: cy(OAK, 3), 4: bx(OAK, 2) });
  img.hline(2, 33, 8, OAK[5]); img.hline(3, 5, 9, OAK[5]);
  // a book held open on the slope, a ribbon and a brass reading rail
  img.rect(6, 1, 11, 6, E.wax[1]); img.rect(18, 0, 11, 6, E.wax[2]); img.vline(17, 1, 6, E.wax[0]); for (let y = 2; y < 6; y += 2) { img.hline(7, 15, y, E.earth[3]); img.hline(19, 27, y, E.earth[3]); }
  img.vline(23, 6, 11, E.carpet[3]); img.hline(2, 33, 7, BRS[5]);
  return done(img); }
export const ITEMS = [
  { k: 'bookcase_tall', title: 'Tall oak bookcase, five shelves of mixed bindings', at: 'floor', paint: bookcaseTall },
  { k: 'bookcase_glazed', title: 'Glazed double-door bookcase with a brass lock', at: 'floor', paint: bookcaseGlazed },
  { k: 'bookcase_narrow', title: 'Narrow bookcase with gaps and leaning volumes', at: 'floor', paint: bookcaseNarrow },
  { k: 'folio_case', title: 'Broad folio case with atlases on its slides', at: 'floor', paint: folioCase },
  { k: 'pigeonhole_cabinet', title: 'Pigeonhole cabinet of rolled scrolls and papers', at: 'floor', paint: pigeonholeCabinet },
  { k: 'low_shelf', title: 'Low shelf with bookends and a stack on top', at: 'floor', paint: lowShelf },
  { k: 'display_case', title: 'Glass vitrine on an oak table, a book lying open', at: 'floor', paint: displayCase },
  { k: 'bureau', title: 'Bureau-bookcase with a fall-front and drawers', at: 'floor', paint: bureau },
  { k: 'standing_desk', title: "Clerk's standing desk with a ledger and ink", at: 'floor', paint: standingDesk },
  { k: 'lectern_oak', title: 'Turned oak lectern with an open book', at: 'floor', paint: lectern_oakFix() },
];
function lectern_oakFix() { return lecternOak; }
