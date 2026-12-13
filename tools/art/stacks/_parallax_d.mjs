import { Tx, W, at, hash, cl, E, HP, lit, pool, shade, Wd, Bz, Ir, Dp, Gd, Wx, Lt, Hl, Gs, mod, bookcase, shelfRow, book, ladder, rail, lampG, hangLamp, girder, skirting, panels, fillBox, globe, turned, dusk, BK, pile, bundle, ironCol, spr, sheet } from './_parallax_kit.mjs';
import * as K from './_parallax_kit.mjs';

export function typeCases() { const H = 192, T = new Tx(H), FL = 184;
  panels(T, 0, 0, W, H, 1.4, 32);
  // a compositor's frame: a tall stand with a sloped upper and lower case, each a grid of compartments holding lead type
  const frame = (x0, sd) => { const w = 76, ytop = 52;
    for (const [y0, h] of [[ytop, 40], [ytop + 48, 34]]) { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const lx = (x - x0) % 8, ly = (y - y0) % 6, edge = x === x0 || y === y0 || x === x0 + w - 1 || y === y0 + h - 1; let c = at(Wd, edge ? 3.4 : lx === 0 || ly === 0 ? 2.4 : 0.8 + (hash((x - x0) >> 3, (y - y0) / 6 | 0, sd) > 0.3 ? 0 : 0)); if (!edge && lx > 1 && ly > 1 && hash((x - x0) >> 3, (y - y0) / 6 | 0, sd) > 0.25) c = at(Ir, 3 + (hash(x, y, sd) > 0.7 ? 0.8 : 0) - (ly > 3 ? 0.4 : 0)); T.px(x, y, c); } }
    for (const lx of [x0 + 2, x0 + w - 6]) for (let y = ytop + 82; y < FL; y++) for (let i = 0; i < 5; i++) T.px(lx + i, y, at(Wd, 2.8 + (i === 0 ? -1 : i === 4 ? 1 : 0)));
    for (let y = ytop + 82; y < ytop + 86; y++) for (let x = x0 - 2; x < x0 + w + 2; x++) T.px(x, y, at(Wd, [4.4, 3.2, 2.2, 1.2][y - ytop - 82]));
    for (let y = ytop + 86; y < FL - 12; y++) for (let x = x0 + 6; x < x0 + w - 6; x++) T.px(x, y, at(Wd, 0.6)); };
  frame(14, 3); frame(214, 5); frame(386, 9);
  // type cabinets of shallow drawers, label cards and brass pulls
  for (const [x0, cols] of [[100, 4], [292, 3], [474, 2]]) { const w = cols * 24 + 4, ytop = 80; for (let y = ytop; y < FL; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, at(Wd, 1.6));
    for (let r = 0; r < 11; r++) for (let c = 0; c < cols; c++) { const x = x0 + 2 + c * 24, y = ytop + 3 + r * 9; for (let j = 0; j < 8; j++) for (let i = 0; i < 23; i++) T.px(x + i, y + j, at(Wd, j === 0 ? 4 : i === 0 ? 2 : j === 7 ? 1.4 : i === 22 ? 3.6 : 3)); T.rect(x + 9, y + 3, 5, 1, at(Bz, 3.4)); T.rect(x + 3, y + 2, 4, 3, at(Wx, 0.6 + (hash(c, r, 11) > 0.5 ? 0.4 : 0))); } }
  // a cord between two hooks with printed sheets pegged on it
  for (const [xa, xb, y] of [[182, 214, 40], [330, 384, 36]]) { for (let k = 0; k <= xb - xa; k++) { const x = xa + k, yy = y + Math.round(Math.sin(k / (xb - xa) * Math.PI) * 4); T.px(x, yy, at(Wd, 3.6)); } T.rect(xa - 1, y - 2, 3, 3, at(Bz, 3)); T.rect(xb - 1, y - 2, 3, 3, at(Bz, 3)); for (let x = xa + 6; x < xb - 8; x += 11) sheet(T, x, y + 3 + Math.round(Math.sin((x - xa) / (xb - xa) * Math.PI) * 4), 9, 14, x); }
  for (const cx of [60, 262, 444]) { hangLamp(T, cx, 0, 12, { r: 5 }); pool(T, cx, 48, 38, 40, 2); }
  skirting(T, FL, 8); dusk(T, 1); return T; }

export function bindery() { const H = 224, T = new Tx(H), FL = 216;
  panels(T, 0, 0, W, H, 1.2, 32);
  // the peg board with tools: a plank with pegs and small tools hanging on them
  const P = { a: at(Ir, 4), b: at(Ir, 2.6), c: at(Wd, 3.8), d: at(Wd, 2.4), e: at(Wx, 1), f: at(Bz, 3.4), g: at(Ir, 5.2) };
  const tools = [['..g.', '..g.', '..a.', '..b.', '..b.', '.cc.', '.cd.', '.cd.'], ['.f.', '.f.', 'gga', '.b.', '.b.', '.b.'], ['.ee.', 'eeee', 'eeee', '.ee.', '.ee.', '.ee.'], ['gg.gg', 'g.a.g', '.gag.', '..a..', '.dcd.', '.dcd.'], ['.aa.', 'a..a', '.ab.', '..b.', '.cd.', '.cd.', '.cd.'], ['....a', '...ab', '..ab.', '.ab..', 'cd...', 'cd...']];
  const board = (x0, y0, w, sd) => { for (let y = y0; y < y0 + 44; y++) for (let x = x0; x < x0 + w; x++) T.px(x, y, at(Wd, y === y0 ? 3.8 : x === x0 || x === x0 + w - 1 ? 1.4 : 1.8)); for (let q = 0; q < Math.floor((w - 8) / 12); q++) { const tx = x0 + 6 + q * 12, tl = tools[Math.floor(hash(q, sd, 3) * tools.length)]; T.rect(tx + 1, y0 + 4, 2, 2, at(Bz, 3)); spr(T, tx, y0 + 6 + (q % 2) * 2, tl, P); } };
  board(10, 80, 100, 1); board(250, 76, 90, 2);
  // hides on a rod: three leather skins with a ragged hem, one over the other
  const hide = (x0, y0, w, R, b, sd) => { for (let j = 0; j < 4; j++) for (let x = x0 - 3; x < x0 + w + 3; x++) T.px(x, y0 + j, at(Wd, [4, 3.2, 2.2, 1.2][j])); for (let i = 0; i < w; i++) { const L = 70 + Math.round(Math.sin(i / 5 + sd) * 6 + (hash(i >> 2, 1, sd) - 0.5) * 8) - (i < 3 || i > w - 4 ? 14 : 0); for (let j = 0; j < L; j++) T.px(x0 + i, y0 + 4 + j, at(R, b + (((i + Math.round(Math.sin(j / 9 + sd) * 1.4)) % 7) < 2 ? -0.9 : ((i + Math.round(Math.sin(j / 9 + sd) * 1.4)) % 7) > 4 ? 0.9 : 0) - (j > L - 3 ? 0.8 : 0))); } };
  hide(130, 20, 34, Lt, 2.4, 1); hide(172, 24, 30, E.grass, 2.2, 2); hide(210, 20, 30, E.carpet, 1.8, 3); hide(360, 22, 34, E.earth, 3.4, 4); hide(402, 20, 28, Lt, 3, 5); hide(438, 24, 30, E.hall, 2.6, 6);
  // boards: pasteboards leaning in stacks; a sewing frame with tapes and a half-sewn book; a nipping press on a bench
  const bench = (x0, x1) => { for (let j = 0; j < 5; j++) for (let x = x0; x < x1; x++) T.px(x, FL - 42 + j, at(Wd, [4.8, 4, 3, 2, 1][j])); for (const lx of [x0 + 6, x1 - 12]) for (let y = FL - 37; y < FL; y++) for (let i = 0; i < 6; i++) T.px(lx + i, y, at(Wd, 2.6 + (i === 0 ? -1 : i === 5 ? 1 : 0))); for (let y = FL - 37; y < FL - 30; y++) for (let x = x0 + 12; x < x1 - 12; x++) T.px(x, y, at(Wd, y === FL - 37 ? 1.2 : 2)); };
  bench(6, 166); bench(180, 330); bench(344, 520);
  const BY = FL - 42;
  for (let q = 0; q < 6; q++) { const x = 20 + q * 6, h = 36 + (q % 2) * 4; for (let j = 0; j < h; j++) { const xx = x + Math.round(j * 0.12); T.px(xx, BY - j, at(Wd, 0.6)); T.px(xx + 1, BY - j, at(E.earth, 3 + (q % 3) * 0.5)); T.px(xx + 2, BY - j, at(E.earth, 4)); } }
  for (let j = 0; j < 14; j++) for (let i = 0; i < 28; i++) T.px(64 + i, BY - 14 + j, at(Wx, j === 0 ? 1.2 : 0.7 + (j % 3 === 2 ? -0.3 : 0)));
  T.rect(64, BY - 14, 28, 2, at(Lt, 2.4)); T.rect(64, BY - 2, 28, 2, at(Lt, 2.4));
  for (const [x, h] of [[100, 16], [118, 22]]) { T.rect(x, BY - 4, 4, 4, at(Wd, 2.4)); for (let j = 0; j < h; j++) T.px(x + 1, BY - 4 - j, at(Bz, 3.2)); T.px(x, BY - 4 - h, at(Bz, 4.4)); }
  { const x0 = 194; for (const px of [x0, x0 + 46]) for (let y = BY - 60; y < BY; y++) for (let i = 0; i < 6; i++) T.px(px + i, y, at(Wd, 2.8 + (i === 0 ? -1 : i === 5 ? 1 : 0.2))); for (let y = BY - 60; y < BY - 56; y++) for (let x = x0 - 2; x < x0 + 54; x++) T.px(x, y, at(Wd, [4.4, 3.4, 2.2, 1.2][y - BY + 60]));
    for (let k = 0; k < 7; k++) for (let y = BY - 56; y < BY - 8; y++) T.px(x0 + 8 + k * 6, y, at(Wx, 0.8 + (y % 6 === 0 ? 0.4 : 0))); for (let j = 0; j < 10; j++) for (let i = 0; i < 44; i++) T.px(x0 + 4 + i, BY - 14 + j, at(Wd, 3.8 - 0.4 * (j > 7 ? 1 : 0))); for (let j = 0; j < 4; j++) for (let i = 0; i < 44; i++) T.px(x0 + 4 + i, BY - 36 + j, at(Wx, 0.9)); }
  { const x0 = 262; for (let j = 0; j < 6; j++) for (let i = 0; i < 40; i++) T.px(x0 + i, BY - 12 + j, at(Wd, [4.2, 3.4, 2.6, 2, 1.6, 1][j])); for (const px of [x0 + 2, x0 + 32]) for (let y = BY - 34; y < BY - 12; y++) for (let i = 0; i < 6; i++) T.px(px + i, y, at(Wd, 2.8 + (i === 0 ? -1 : i === 5 ? 1.2 : 0)));
    for (let j = 0; j < 5; j++) for (let x = x0 - 2; x < x0 + 42; x++) T.px(x, BY - 38 + j, at(Wd, [4.4, 3.6, 2.6, 2, 1.2][j])); for (let j = 0; j < 26; j++) { T.px(x0 + 20, BY - 52 + j, at(Ir, 3.4)); T.px(x0 + 21, BY - 52 + j, at(Ir, 4.6)); } for (let i = -9; i <= 9; i++) { T.px(x0 + 20 + i, BY - 54, at(Ir, 3.6)); T.px(x0 + 20 + i, BY - 53, at(Ir, 2)); } T.rect(x0 + 10, BY - 58, 3, 6, at(Ir, 3)); T.rect(x0 + 28, BY - 58, 3, 6, at(Ir, 3)); }
  for (const cx of [90, 300, 440]) { hangLamp(T, cx, 0, 8, { r: 5 }); pool(T, cx, 70, 42, 50, 2); }
  skirting(T, FL, 8);  return T; }

export function ironTiers() { const H = 256, T = new Tx(H);
  fillBox(T, 0, 0, W, H, () => at(Dp, 1.4));
  // three storeys: iron cases between iron columns, glass-block floors; each 80 px
  const floors = [88, 168, 248];
  floors.forEach((fy, s) => { for (let k = 0; k < 8; k++) bookcase(T, k * 64 + 5, fy - 76, k * 64 + 61, fy, { seed: 300 + s * 10 + k, up: 3, top: 2, plinth: 2, mat: Ir, b: 2.6, dim: 0 }); });
  for (const fy of [88, 168]) for (let j = 0; j < 8; j++) for (let x = 0; x < W; x++) { const g = (x >> 3) % 2; T.px(x, fy + j, j === 0 ? at(Ir, 4.4) : j < 5 ? (x % 8 === 0 ? at(Ir, 2.6) : at(E.verdigris, 1.2 + (g ? 0.6 : 0) + (j === 1 ? 0.4 : 0))) : j === 5 ? at(Ir, 3) : at(Ir, 1.4)); }
  for (const fy of [88, 168]) for (let x = 0; x < W; x += 16) for (let j = 0; j < 2; j++) T.px(x + j, fy + 8, at(Ir, 3));
  for (let k = 0; k <= 8; k++) { const cx = k * 64; for (let y = 0; y < H - 8; y++) for (let i = -2; i < 3; i++) T.px(cx + i, y, at(Ir, 3.2 + (i < 0 ? -1.2 : i > 0 ? 1 : 0.2))); }
  for (const [x, y0, y1] of [[100, 96, 168], [310, 176, 248], [440, 8, 88], [196, 176, 248]]) { ladder(T, x, y1, y1 - y0 - 4, 0, { w: 10, hooks: false }); }
  for (const [cx, y] of [[96, 130], [352, 214], [236, 46]]) { for (let i = 0; i < 9; i++) T.px(cx + i, y, at(Bz, 3)); lampG(T, cx + 12, y - 3, { s: 0.7 }); pool(T, cx + 12, y + 8, 32, 26, 2); }
  skirting(T, 248, 8); dusk(T, 1); return T; }

export function recordVault() { const H = 192, T = new Tx(H), FL = 184;
  K.bricks(T, 0, 0, W, H, E.earth, 3.2, { bw: 12, bh: 4, seed: 31 });
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64, hw = 50, ys = 72, S = new Tx(H);
    fillBox(S, cx - hw, 20, cx + hw, FL, () => at(E.deep, 1));
    for (let sh = 0; sh < 5; sh++) { const yb = FL - 4 - sh * 24; if (yb < 60) continue; for (let x = cx - hw; x < cx + hw; x++) { for (let j = 0; j < 4; j++) S.px(x, yb + j, at(E.stone, [4.4, 3, 2, 1][j])); }
      let x = cx - hw + 3; let q = 0; while (x < cx + hw - 10) { let kind = hash(q + sh * 7, k, 41), w = 12 + Math.floor(hash(q, sh, 42) * 14), h = 14 + Math.floor(hash(q, sh + 1, 43) * 6); q++;
        if (kind < 0.35) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) S.px(x + i, yb - h + j, at(Wd, 2.6 + (j === 0 ? 1.2 : 0) + (i === 0 ? -0.8 : i === w - 1 ? 0.8 : 0) - (j === h - 1 ? 0.8 : 0))); S.rect(x + 2, yb - h + 3, w - 4, 4, at(Wx, hash(q, sh, 44) > 0.5 ? 0.6 : 0.2)); S.rect(x + (w >> 1) - 2, yb - 5, 4, 1, at(Bz, 3)); }
        else if (kind < 0.8) { bundle(S, x, yb, w, h - 2 - Math.floor(hash(q, 2, 45) * 4)); } else { for (let j = 0; j < h - 4; j++) for (let i = 0; i < 9; i++) S.px(x + i, yb - h + 4 + j, at(E.hall, 2 + (i === 0 ? -0.6 : i === 8 ? 0.8 : 0) + (j === 0 ? 0.8 : 0))); w = 9; }
        x += w + 1 + Math.floor(hash(q, 3, 46) * 3); } }
    K.paste(T, S, K.roundArch(cx, ys, hw), cx - hw, 20, cx + hw, FL);
    K.ring(T, 'round', cx, ys, hw, 8, FL, E.earth, 4.2, { seed: k + 20 }); }
  // a lamp in an iron cage between the bays is not needed: a single hung lamp in each arch's crown
  for (const cx of [64, 192, 320, 448]) { hangLamp(T, cx, 26, 40, { r: 5 }); pool(T, cx, 78, 38, 40, 2); }
  skirting(T, FL, 8); dusk(T, 1); return T; }
