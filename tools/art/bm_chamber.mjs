// The Tolling Bell's great chamber, where Lord Straker wakes: a gentleman's rooms. Oak wainscot under damask, books, a
// carved chimneypiece, a tester bed, pictures in gilt, drapes. Everything is measured against a 62 px man and lit from
// the upper right, in hard bands (tools/art/bm_kit.mjs). Set out by hand in paintLodge (tools/art/bellmourn.mjs).
import { Img, grid } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H } from './palette.mjs';
import { idx, archD, soot } from './env.mjs';
import { S, W, PL, CL, GL, IR, SKY, h2, rect, line, glow, dressed } from './bm_kit.mjs';

const BZ = E.bronze, IN = F.indigo, CR = A.crimson, LE = H.leather;
// cloth hangs in fixed folds: a tone for each column
const FOLD = [0, 1, 1, 0, -1, 0, 1, 0, 0, -1, 0, 1, 1, 0, -1, 0];

// ---------------------------------------------------------------- oak
// The room's joinery is one oak: a ground tone i, a step up where the light takes an arris, a step down in a sunk
// margin. Panels are pegged into their stiles; one in three shows the figure of its board, the rest are left quiet.
const CATH = ['....xx....', '...x..x...', '..x....x..', '.x..xx..x.', 'x..x..x..x', '..x....x..', '.x......x.'];   // the cathedral of a plain-sawn board
function figure(img, x, y, w, h, i, seed) {
  const r = h2(seed, 3, 71); if (w < 14 || h < 22) return;
  if (r < 0.3) { const fx = x + ((w - 10) >> 1), fy = y + h - 12 - Math.floor(h2(seed, 4, 72) * (h * 0.4)); CATH.forEach((row, j) => { for (let k = 0; k < 10; k++) if (row[k] === 'x') img.px(fx + k, fy + j, idx(W, i - 1)); });
    rect(img, fx + 4, fy - 9, 1, 7, idx(W, i - 1)); rect(img, fx + 5, fy - 16, 1, 6, idx(W, i - 1)); }
  else if (r < 0.42) { const kx = x + 3 + Math.floor(h2(seed, 5, 73) * (w - 9)), ky = y + 6 + Math.floor(h2(seed, 6, 74) * (h - 14)); rect(img, kx, ky, 3, 2, idx(W, i - 1)); rect(img, kx - 1, ky + 2, 5, 1, idx(W, i - 1)); rect(img, kx + 1, ky - 1, 2, 1, idx(W, i + 1)); }
  else if (r < 0.55) { const sx = x + 2 + Math.floor(h2(seed, 7, 75) * (w - 4)), sy = y + 3 + Math.floor(h2(seed, 8, 76) * (h * 0.4)), len = 8 + Math.floor(h2(seed, 9, 77) * 12); rect(img, sx, sy, 1, len, idx(W, i - 1)); rect(img, sx + 1, sy + 2, 1, len - 5, idx(W, i + 1)); }   // a check down the grain, its east lip lit
}
// a raised and fielded panel: the sunk margin's head and east side in shade, its sill and west side lit; the field
// stands proud inside it, bevelled all round
export function panel(img, x, y, w, h, i = 1, seed = 0) {
  rect(img, x, y, w, h, idx(W, i - 1)); rect(img, x, y + h - 1, w, 1, idx(W, i + 1)); rect(img, x, y + 1, 1, h - 1, idx(W, i + 1));
  rect(img, x + 2, y + 2, w - 4, h - 4, idx(W, i)); rect(img, x + 2, y + 2, w - 4, 1, idx(W, i + 1)); rect(img, x + w - 3, y + 2, 1, h - 4, idx(W, i + 1));
  if (w > 9 && h > 9) { rect(img, x + 2, y + h - 3, w - 5, 1, idx(W, i - 1)); rect(img, x + 2, y + 3, 1, h - 6, idx(W, i - 1)); }
  figure(img, x + 4, y + 4, w - 8, h - 8, i, seed);
}
// a linenfold panel: the cloth carved in upright folds, each fold's east flank lit, their ends cut to points that step
// up and down along the head and the foot
export function linenfold(img, x, y, w, h, i = 1) {
  rect(img, x, y, w, h, idx(W, i - 1)); rect(img, x, y + h - 1, w, 1, idx(W, i + 1)); rect(img, x, y + 1, 1, h - 1, idx(W, i + 1));
  const n = Math.floor((w - 3) / 5), ox = x + 2 + ((w - 3 - n * 5) >> 1);
  for (let k = 0; k < n; k++) { const rx = ox + k * 5, lift = (k % 2) * 2;
    for (let j = 3 + lift; j < h - 3 - (2 - lift); j++) { const e = Math.min(j - 3 - lift, h - 4 - (2 - lift) - j);
      for (let c = 0; c < 4; c++) { if (e === 0 && (c === 0 || c === 3)) continue; img.px(rx + c, y + j, idx(W, c === 2 ? i + 1 : c === 3 ? i : e === 3 && c < 2 ? i - 1 : i)); } } }
}
// a row of panels between stiles, pegged top and bottom. o.kind 'linen': linenfold. o.pw: a panel's width, about.
export function panelRow(img, x, y, w, h, o = {}) {
  const i = o.i ?? 1, st = o.st ?? 5, n = Math.max(1, Math.round((w - st) / ((o.pw ?? 30) + st))), cw = (w - st) / n;
  rect(img, x, y, w, h, idx(W, i));
  for (let k = 0; k < n; k++) { const px = Math.round(x + st + k * cw), pe = Math.round(x + (k + 1) * cw), seed = x * 7 + k * 13 + y;
    (o.kind === 'linen' ? linenfold : panel)(img, px, y + 3, pe - px, h - 6, i, seed);
    for (const py of [y + 1, y + h - 2]) rect(img, px - 3, py, 2, 1, idx(W, i - 1)); }
}
// a moulded rail along a wall (a dado, a string, a skirting): a lit nosing, the shade under it
export function moulding(img, x, y, w, h = 4, i = 2) {
  for (let j = 0; j < h; j++) rect(img, x, y + j, w, 1, idx(W, j === 0 ? i + 1 : j === h - 1 ? i - 2 : j === 1 ? i : i - 1));
}
// a carved band: lozenges cut in the solid, a boss in each, the ground sunk between them
const LOZ = ['.....xx.....', '...xxXXxx...', '.xxXX..XXxx.', 'xXX..xx..XXx', '.xxXX..XXxx.', '...xxXXxx...', '.....xx.....'];
export function lozengeBand(img, x, y, w, i = 2) {
  rect(img, x, y, w, 9, idx(W, i - 2)); rect(img, x, y, w, 1, idx(W, i - 1)); rect(img, x, y + 8, w, 1, idx(W, i));
  for (let k = 0; k < w; k++) for (let j = 0; j < 7; j++) { const ch = LOZ[j][(x + k) % 12]; if (ch !== '.') img.px(x + k, y + 1 + j, idx(W, ch === 'X' ? i + 1 : i)); }
}
// a cornice under the ceiling: a shaded cove, a row of dentils, a lit bead
export function cornice(img, x, y, w) {
  rect(img, x, y, w, 5, W[1]); rect(img, x, y + 4, w, 1, W[3]);
  for (let k = 0; k < w; k++) for (let j = 0; j < 4; j++) img.px(x + k, y + 5 + j, W[((x + k) % 8) < 4 ? 2 : 0]);
  for (let k = 0; k < w; k++) if (((x + k) % 8) === 3) rect(img, x + k, y + 5, 1, 4, W[3]);
  rect(img, x, y + 9, w, 1, W[1]); rect(img, x, y + 10, w, 1, W[3]); rect(img, x, y + 11, w, 2, W[1]); rect(img, x, y + 13, w, 1, W[0]);
}
// a wall post: a roll worked down its face, a moulded cap where the braces spring, a plinth
export function wallPost(img, x, y, w, h, o = {}) {
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, y + j, W[k === w - 1 ? 3 : k === 0 ? 1 : k === (w >> 1) - 1 ? 3 : k === (w >> 1) ? 1 : 2]);
  for (const cy of o.caps || []) { rect(img, x - 2, cy, w + 4, 6, W[2]); rect(img, x - 2, cy, w + 4, 1, W[4]); rect(img, x - 1, cy + 2, w + 2, 1, W[1]); rect(img, x - 2, cy + 5, w + 4, 1, W[0]); rect(img, x + w + 1, cy + 1, 1, 4, W[3]); }
  if (!o.noplinth) { rect(img, x - 2, y + h - 12, w + 4, 12, W[2]); rect(img, x - 2, y + h - 12, w + 4, 1, W[4]); rect(img, x - 1, y + h - 10, w + 2, 1, W[1]); rect(img, x + w + 1, y + h - 11, 1, 11, W[3]); rect(img, x - 2, y + h - 11, 1, 11, W[1]); }
}
// An arch brace: a curved timber from the post's face at (px, py) up and out to the beam at (px + dx, py - dy), dx
// either way. Its soffit is in shade, its back takes the light; the spandrel behind it is a solid board pierced with
// a trefoil.
export function archBrace(img, px, py, dx, dy, t = 5) {
  const s = Math.sign(dx), ax = Math.abs(dx), cx = px + dx, x0 = Math.min(px, cx), tr = [px + s * ax * 0.3, py - dy * 0.72];
  for (let y = py - dy; y <= py; y++) for (let x = x0; x <= x0 + ax; x++) { const r = Math.hypot((x + 0.5 - cx) / ax, (y + 0.5 - py) / dy); if (r < 1) continue;
    const d = (r - 1) * Math.min(ax, dy);
    if (d < t) { img.px(x, y, W[d < 1 ? 0 : d > t - 1.2 ? 3 : 2]); continue; }
    // the spandrel, and the trefoil cut through it: three round eyes, lit along their sills
    const eye = [[0, -3], [-3, 2], [3, 2]].some(([ex, ey]) => Math.hypot(x + 0.5 - tr[0] - ex, y + 0.5 - tr[1] - ey) < 2.6), under = [[0, -3], [-3, 2], [3, 2]].some(([ex, ey]) => Math.hypot(x + 0.5 - tr[0] - ex, y - 0.5 - tr[1] - ey) < 2.6);
    img.px(x, y, eye ? F.black[0] : under ? W[3] : d < t + 1 ? W[0] : W[1]); }
}
// Damask hangings: an ogee lattice a step under its ground, a fleur in every ogee, in a half-drop repeat. The cloth
// hangs in widths (a seam every 96 px). It is the wall's quiet: the pattern shows where the light finds it.
const FLEUR = ['...xx...', '..xxxx..', '..xxxx..', 'x..xx..x', 'xx.xx.xx', 'xxxxxxxx', '.xxxxxx.', '..xxxx..', '...xx...', '..xxxx..', '.xx..xx.'];
export function damask(img, x, y, w, h, R = CR, b = 1) {
  const CW = 24, CH = 36, hw = (v) => 11.4 * Math.pow(Math.sin((Math.PI * v) / CH), 0.75);
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const X = x + k, Y = y + j, u = X % CW, v = Y % CH; let on = Math.abs(Math.abs(u + 0.5 - 12) - hw(v + 0.5)) < 0.85;
    // the fleurs: one in the ogee, one in the half-dropped ogee between
    for (const [fx, fy] of [[8, 12], [-4, 30], [20, 30], [-4, -6], [20, -6]]) { const a = u - fx, c = v - fy; if (a >= 0 && a < 8 && c >= 0 && c < 11 && FLEUR[c][a] === 'x') on = true; }
    img.px(X, Y, idx(R, on || X % 96 === 95 ? b - 1 : b)); }
}

// ---------------------------------------------------------------- books
const SPINES = [CR, IN, A.jade, F.ochre, LE, CL, F.cream, F.teal, A.plum];
// what a reading man keeps among his books: each a small grid, standing on the shelf
const THINGS = {
  skull: [['.bbbbb.', 'bBBBBBb', 'bBBBBBb', 'boobooB', 'boobooB', 'bbBoBBb', '.bbBBb.', '.b.b.b.'], () => ({ b: PL[2], B: PL[3], o: F.black[0] })],
  glass: [['xXXXx', '.ggG.', '.gsG.', '..s..', '.gsG.', '.ssG.', 'xXXXx'], () => ({ x: BZ[3], X: BZ[5], g: E.glass[2], G: E.glass[4], s: F.cream[3] })],
  bust: [['..sss..', '.sssSs.', '.sdsSs.', '.sssSs.', '..ssS..', '.sssSs.', 'sssssSs', 'sdsssSs', '.sssSs.', '.ppppP.', 'ppppppP'], () => ({ s: S[5], S: S[6], d: S[3], p: S[4], P: S[5] })],
  casket: [['.xxxxxxxx.', 'xXXXXXXXXx', 'xwwwggwwwx', 'xwwwggwwwx', 'xddddddddx'], () => ({ x: W[2], X: W[4], w: W[3], d: W[1], g: BZ[5] })],
  sphere: [['...xXx...', '..x.g.X..', '.x..g..X.', 'xgggGgggX', '.x..g..X.', '..x.g.X..', '...xXx...', '....x....', '..xxXxx..'], () => ({ x: BZ[3], X: BZ[5], g: BZ[4], G: BZ[6] })],
  scrolls: [['.pP..pP...', 'pppPpppP..', 'pppPpppPpP', 'dddddddddd'], () => ({ p: F.cream[3], P: F.cream[4], d: F.cream[1] })],
  flask: [['..gG.', '..gG.', '.gggG', 'grrrG', 'grrrG', '.ggG.'], () => ({ g: E.glass[2], G: E.glass[4], r: A.jade[3] })],
};
// A bookcase: its plinth, its shelves (folios at the foot, the small books at the top), a shallow arch cut in its
// head board. Each book is a spine: its west edge shaded, gilt bands on some, a label on the broad ones; some lie
// flat, one leans where a row runs out. things: [[shelf from the foot, name, x within the shelf]].
export function bookcase(img, x, yTop, w, yBot, seed = 0, things = []) {
  const plinth = 8, CLEAR = [24, 20, 19, 17, 16, 16, 15, 15], boards = []; let ys = yBot - plinth - 2;
  for (let k = 0; ys - CLEAR[Math.min(k, 7)] > yTop + 10; k++) { boards.push([ys, CLEAR[Math.min(k, 7)]]); ys -= CLEAR[Math.min(k, 7)] + 2; }
  const top = ys + 2; rect(img, x, yTop, w, yBot - yTop, W[1]); rect(img, x + 3, top, w - 6, yBot - plinth - top, F.black[0]);
  boards.forEach(([by, clear], k) => { rect(img, x + 3, by, w - 6, 1, W[3]); rect(img, x + 3, by + 1, w - 6, 1, W[1]); rect(img, x + 3, by - clear, w - 6, 2, F.black[1]);
    const cls = clear > 21 ? 2 : clear > 17 ? 1 : 0, th = things.find((q) => q[0] === k); let bx = x + 4 + Math.floor(h2(k, 0, seed) * 2), last = null;
    while (bx < x + w - 6) { const r = h2(bx, k, seed + 1), room = x + w - 4 - bx;
      if (th && bx >= x + 3 + th[2] - 1) { const [rows, pal] = THINGS[th[1]], im = grid(rows, pal()); img.blit(im, bx + 2, by - rows.length); bx += rows[0].length + 4; th[2] = 1e6; last = null; continue; }
      if (r > 0.88 && room > 15) {   // three lying flat, and the air over them
        for (let q = 0; q < 3; q++) { const R = SPINES[Math.floor(h2(bx, k * 7 + q, seed + 6) * SPINES.length)], lw = 12 - q - (q === 2 ? 1 : 0); rect(img, bx, by - 3 - q * 3, lw, 3, idx(R, 2)); rect(img, bx, by - 3 - q * 3, lw, 1, idx(R, 3)); rect(img, bx, by - 1 - q * 3, lw, 1, idx(R, 1)); rect(img, bx + lw - 1, by - 2 - q * 3, 1, 1, PL[2]); rect(img, bx + 2, by - 2 - q * 3, 1, 1, BZ[4]); }
        bx += 14; last = null; continue; }
      if (r < 0.07 && last && room > 9) {   // the row runs out: one book leans on the last
        const R = SPINES[Math.floor(h2(bx, k, seed + 8) * SPINES.length)]; for (let j = 0; j < last - 1; j++) { const lx = bx + 5 - Math.round((j * 5) / last); rect(img, lx, by - 1 - j, 3, 1, idx(R, 2)); img.px(lx, by - 1 - j, idx(R, 1)); }
        bx += 10; last = null; continue; }
      const bw = Math.min(room, (cls === 2 ? 4 : cls === 1 ? 3 : 2) + Math.floor(h2(bx, k, seed + 2) * 3.4)), bh = clear - 2 - Math.floor(h2(bx, k, seed + 3) * (cls === 2 ? 6 : 5)), R = SPINES[Math.floor(h2(bx, k, seed + 4) * SPINES.length)], tn = h2(bx, k, seed + 5) > 0.55 ? 2 : 1;
      rect(img, bx, by - bh, bw, bh, idx(R, tn)); rect(img, bx, by - bh, 1, bh, idx(R, tn - 1)); if (bw >= 4) rect(img, bx + bw - 1, by - bh, 1, bh, idx(R, tn + 1));
      if (bw >= 3 && h2(bx, k, seed + 7) > 0.45) { rect(img, bx + 1, by - bh + 2, bw - 1, 1, BZ[4]); if (bh > 13) rect(img, bx + 1, by - 4, bw - 1, 1, BZ[4]); }
      else if (bw >= 5 && h2(bx, k, seed + 9) > 0.4) rect(img, bx + 2, by - bh + 4, bw - 3, 3, F.cream[2]);
      bx += bw; last = bh; } });
  // the carcase's stiles (the east one lit), its plinth, and the head board with its arch
  rect(img, x, yTop, 3, yBot - yTop, W[2]); rect(img, x, yTop, 1, yBot - yTop, W[1]); rect(img, x + w - 3, yTop, 3, yBot - yTop, W[2]); rect(img, x + w - 1, yTop, 1, yBot - yTop, W[3]);
  for (let k = 3; k < w - 3; k++) { const e = Math.min(k - 3, w - 4 - k), sag = e < 12 ? Math.round(9 * (1 - Math.sqrt(1 - Math.pow(1 - e / 12, 2)))) : 0, hb = top - yTop + sag; for (let j = 0; j < hb; j++) img.px(x + k, yTop + j, W[j === hb - 1 ? 0 : j === hb - 2 ? 3 : j === 0 ? 3 : 2]); }
  for (const s of [3, w - 9]) { rect(img, x + s + 1, top + 1, 4, 3, W[0]); rect(img, x + s + 2, top, 2, 5, W[0]); rect(img, x + s + 1, top + 4, 4, 1, W[3]); }
  rect(img, x, yBot - plinth, w, plinth, W[2]); rect(img, x, yBot - plinth, w, 1, W[4]); rect(img, x, yBot - plinth + 2, w, 1, W[1]); rect(img, x, yBot - 1, w, 1, W[0]);
}

// ---------------------------------------------------------------- cloth
// a curtain from its pole to the floor, gathered and held back at `tie` to the side it hangs on (side -1: the west one)
export function curtain(img, x, yTop, yBot, w, side, tie, R = IN) {
  for (let j = 0; j < yBot - yTop; j++) { const y = yTop + j, t = y < tie ? (tie - y) / (tie - yTop) : (y - tie) / (yBot - tie), ww = Math.round(w * (y < tie ? 0.62 + 0.38 * t : 0.62 + 0.24 * t));
    for (let k = 0; k < ww; k++) { const X = side < 0 ? x + k : x + w - 1 - k; img.px(X, y, idx(R, 2 + FOLD[(k * 3) % FOLD.length] - (j < 2 ? 1 : 0) - (k === ww - 1 ? 1 : 0))); } }
  const tw = Math.round(w * 0.62), tx = side < 0 ? x : x + w - tw; rect(img, tx, tie - 1, tw, 3, BZ[4]); rect(img, tx, tie - 1, tw, 1, BZ[5]); rect(img, side < 0 ? tx : tx + tw - 2, tie + 2, 2, 5, BZ[4]);
  const bw = Math.round(w * 0.86), bx = side < 0 ? x : x + w - bw; rect(img, bx, yBot - 2, bw, 1, BZ[4]);
}
// the brass pole a pair of curtains hangs from: its rings, a knob at each end
export function pole(img, x0, x1, y) {
  rect(img, x0, y, x1 - x0, 2, BZ[3]); rect(img, x0, y, x1 - x0, 1, BZ[5]);
  for (const x of [x0 - 3, x1]) { rect(img, x, y - 1, 3, 4, BZ[4]); rect(img, x + 1, y - 1, 2, 1, BZ[6]); }
}
// A window in dressed stone: n lights under pointed heads between mullions, foiled eyes in the head, a hood mould on
// two stops, a sill. view(x, y) is what is seen through it; the quarries' leads and the saddle bars are laid over
// that. o: { lights, lw, h, k, transoms: [rows over the sill], eye(x, y, cx, cy) }. (cx, ySill): the sill's middle.
export function gothicWindow(P, img, cx, ySill, view, o = {}) {
  const n = o.lights ?? 2, lw = o.lw ?? 20, mw = 4, w = n * lw + (n - 1) * mw, h = o.h ?? 90, k = o.k ?? 0.8, x0 = Math.round(cx - w / 2);
  const r = w * k, ox = w / 2 - r, rise = Math.sqrt(r * r - ox * ox), ySpr = ySill - (h - rise), lrise = lw * 0.806, yLS = ySpr + 5, lh = ySill - yLS + lrise;
  const out = (x, y) => archD(x, y, cx, ySill, w, h, k), lcx = (i) => x0 + lw / 2 + i * (lw + mw);
  // the eyes of the tracery: one over each pair of lights, one more in the point if there is room
  const eyes = []; for (let i = 0; i + 1 < n; i++) eyes.push([(lcx(i) + lcx(i + 1)) / 2, yLS - lrise * 0.55 - lw * 0.18, lw * 0.36]);
  if (n === 3) eyes.push([cx, ySill - h + lw * 0.95, lw * 0.34]); if (n === 1) eyes.length = 0;
  const foil = (x, y, [ex, ey, er]) => { const q = er * 0.62; return [[q, 0], [-q, 0], [0, q], [0, -q]].some(([a, c]) => Math.hypot(x + 0.5 - ex - a, y + 0.5 - ey - c) < q * 1.05); };
  const isGlass = (x, y) => { if (out(x, y) > -1) return false; if ((o.transoms || []).some((tr) => y >= ySill - tr && y < ySill - tr + 3)) return false;
    for (let i = 0; i < n; i++) if (archD(x, y, lcx(i), ySill, lw, lh, 0.9) <= 0) return true;
    return eyes.some((e) => foil(x, y, e)) && out(x, y) < -2; };
  const top = Math.floor(ySill - h - 12);
  for (let y = top; y < ySill; y++) for (let x = x0 - 14; x < x0 + w + 14; x++) { const d = out(x, y), east = x + 0.5 > cx, head = y < ySpr && Math.abs(x + 0.5 - cx) < w * 0.36;
    if (d > 9.5) continue;
    if (d > 7.5) { if (y < ySpr + 5) img.px(x, y, S[d > 8.5 ? (east || head ? 6 : 4) : 2]); continue; }                 // the hood mould, its shade under it
    if (d > 0) {   // the jambs and the arch: a reveal, a hollow, a roll, the outer face; jointed stone by stone
      const joint = y >= ySpr ? (ySill - y) % 13 === 0 && d > 1.5 : ((Math.atan2(ySpr - y, Math.abs(x + 0.5 - cx) - ox) * r) % 12) < 1 && d > 1.5;
      img.px(x, y, S[joint ? 2 : d < 1.5 ? (head || east ? 2 : 5) : d < 3 ? 3 : d < 5 ? (east ? 6 : 5) : d < 6.5 ? 4 : east || head ? 5 : 3]); continue; }
    if (isGlass(x, y)) { const eye = eyes.find((e) => foil(x, y, e)); let c = eye && o.eye ? o.eye(x, y, eye[0], eye[1]) : view(x, y);
      const lead = (((x + y) % 8) + 8) % 8 === 0 || (((x - y) % 8) + 8) % 8 === 0, bar = !eye && (ySill - y) % 23 === 11;
      if (!eye && (lead || bar)) c = SKY.includes(c) ? SKY[Math.max(0, SKY.indexOf(c) - (bar ? 2 : 1))] : E.moon.includes(c) ? E.moon[E.moon.indexOf(c) > 1 ? 1 : 0] : c;
      img.px(x, y, c); continue; }
    // the tracery: each bar lit on its east and upper edges, in shade to the west and under
    const gl = (a, c) => isGlass(a, c); img.px(x, y, S[gl(x + 1, y) ? 6 : gl(x, y + 1) ? 2 : gl(x - 1, y) ? 2 : gl(x, y - 1) ? 6 : 4]); }
  // the glass under the head and inside the east jamb lies in their shade
  for (let y = top; y < ySill; y++) for (let x = x0; x < x0 + w; x++) { if (!isGlass(x, y) || (isGlass(x, y - 1) && isGlass(x, y - 2) && isGlass(x + 1, y))) continue; const c = img.get(x, y); if (SKY.includes(c)) img.px(x, y, SKY[Math.max(0, SKY.indexOf(c) - 1)]); }
  // the stops of the hood, the sill and the apron under it
  for (const sx of [x0 - 11, x0 + w + 7]) { rect(img, sx, Math.round(ySpr) + 4, 5, 6, S[4]); rect(img, sx, Math.round(ySpr) + 4, 5, 1, S[6]); rect(img, sx + 4, Math.round(ySpr) + 5, 1, 5, S[6]); rect(img, sx, Math.round(ySpr) + 9, 5, 1, S[2]); rect(img, sx + 1, Math.round(ySpr) + 6, 2, 2, S[2]); }
  for (let j = 0; j < 8; j++) { const inset = j < 5 ? 0 : (j - 4) * 2; for (let x = x0 - 11 + inset; x < x0 + w + 11 - inset; x++) img.px(x, ySill + j, S[j === 0 ? 7 : j === 1 ? 6 : j === 4 ? 3 : j > 4 ? (j === 7 ? 2 : 4) : (x - x0 + 11) % 26 === 25 ? 3 : 5]); }
  P.lm.region(x0 - 6, ySill + 8, x0 + w + 2, ySill + 12, (xx, yy) => (yy < ySill + 10 ? -2 : -1));
}
// the night through a window: banded sky, clouds, a far row of roofs and a near one, their east slopes in the moon.
// o: { moon: [x, y], clouds: [[x, y, len]], far: [[x, w, h]], near: [[x, w, h]], base, lit: [[x, y]], extra(x, y),
// lift: the sky a step lighter (a wide window to the moon's side), band: the height of a band of sky }
export function nightView(o) {
  const ridge = (L, x) => { let top = 0, east = false; for (const [gx, gw, gh] of L) { const u = (x + 0.5 - gx) / gw; if (u < 0 || u > 1) continue; const hh = gh * (1 - Math.abs(u * 2 - 1)); if (hh > top) { top = hh; east = u > 0.5; } } return [top, east]; };
  return (x, y) => {
    const ex = o.extra && o.extra(x, y); if (ex) return ex;
    const [nt, ne] = ridge(o.near || [], x), ny = o.base - 6 - nt; if (y >= ny) return (o.lit || []).some(([lx, ly]) => x >= lx && x < lx + 2 && y >= ly && y < ly + 3) ? GL[3] : y < ny + 2 && ne ? SKY[4] : y === Math.floor(ny) ? SKY[3] : SKY[1];
    const [ft, fe] = ridge(o.far || [], x), fy = o.base - 16 - ft; if (y >= fy) return y < fy + 1.5 && fe ? SKY[5] : SKY[3];
    if (o.moon && Math.hypot(x + 0.5 - o.moon[0], y + 0.5 - o.moon[1]) < 9) { const u = (x + 0.5 - o.moon[0]) / 9, v = (y + 0.5 - o.moon[1]) / 9; return E.moon[u - v > 0.2 ? 3 : u - v > -0.7 ? 2 : 1]; }
    for (const [cx, cy, len] of o.clouds || []) { if (y >= cy && y < cy + 2 && x >= cx && x < cx + len) return E.cloud[3]; if (y === cy - 1 && x >= cx + 2 && x < cx + len - 3) return E.cloud[4]; if (y === cy + 2 && x >= cx + 4 && x < cx + len - 1) return E.cloud[2]; }
    return SKY[(o.lift || 0) + (y > o.base - (o.band || 34) ? 5 : y > o.base - (o.band || 34) * 2.1 ? 4 : 3)]; };
}
// a small light of coloured glass for a tracery eye: a ring of blue, the bell in gold at its heart
export const bellEye = (x, y, cx, cy) => { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); return d < 1.6 ? E.glassG[2] : E.glass[d < 3.2 ? 1 : x + 0.5 > cx && y + 0.5 < cy ? 3 : 2]; };

// ---------------------------------------------------------------- pictures
// a carved and gilt frame: a bevel, a dark sight edge, a leaf at each corner; o.crest: a scrolled crest on its head and
// a small cartouche at its foot
export function giltFrame(img, x, y, w, h, o = {}) {
  rect(img, x, y, w, h, BZ[3]); rect(img, x, y, w, 1, BZ[5]); rect(img, x + w - 1, y, 1, h, BZ[5]); rect(img, x, y + h - 1, w, 1, BZ[2]); rect(img, x, y + 1, 1, h - 1, BZ[2]);
  rect(img, x + 1, y + 1, w - 2, 1, BZ[4]); rect(img, x + w - 2, y + 1, 1, h - 2, BZ[4]); rect(img, x + 2, y + h - 2, w - 4, 1, BZ[2]);
  rect(img, x + 3, y + 3, w - 6, h - 6, BZ[1]);                                            // the sight edge, in shade
  for (const [cx, cy, sx, sy] of [[x, y, -1, -1], [x + w - 3, y, 1, -1], [x, y + h - 3, -1, 1], [x + w - 3, y + h - 3, 1, 1]]) { rect(img, cx, cy, 3, 3, BZ[4]); rect(img, cx + 1, cy, 2, 2, BZ[sy < 0 && sx > 0 ? 6 : 5]); img.px(cx + 1 + sx * 2, cy + 1 + sy * 2, BZ[sy < 0 ? 5 : 3]); img.px(cx + 1 + sx, cy + 1 + sy * 2, BZ[sy < 0 ? 5 : 3]); img.px(cx + 1 + sx * 2, cy + 1 + sy, BZ[sx > 0 ? 5 : 3]); }
  if (o.crest) { const mx = x + (w >> 1);
    img.blit(grid(['....xXXx....', '.xx.XXXX.xx.', 'xXXxxXXxxXXx', '.xxxxxxxxxx.'], { x: BZ[4], X: BZ[5] }), mx - 6, y - 4); img.px(mx, y - 4, BZ[6]);
    img.blit(grid(['.xxxxxx.', 'xxXXXXxx', '.xxxxxx.'], { x: BZ[3], X: BZ[5] }), mx - 4, y + h - 2); }
}
// Castle Velscour on its crag by night, the bell tower over the rest, the causeway climbing to it: where he is going.
// k the mass of it against the sky, l its east faces in the moon, L a lit window.
const KEEP = [
  '.................k..............', '.................k..............', '................kkl.............', '................kkl.............', '...............kkkkl............', '...............kLkkl......k.....',
  '...............kkkkl.....kkl....', '........k.k....kkkkl.....kkl....', '........kkl....kkkkl....kkkkl...', '...k.k..kkl.k.kkkkkl....kkLkl...', '...kkl..kkkkkkkkkkkl.k.kkkkkl...', '...kkl.kkkkkkkkkkkklkkkkkkkkl...',
  '..kkkkkkkkkLkkkkkkkkkkkkkkkkl...', '..kkkkkkkkkkkkkkkkkkkkkkkkkkl...', '.kkkkkkkkkkkkkkkkkkkkkkkkkkkkl..', 'kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkl.'];
const CRAG = [0, 0, 1, 1, 1, 2, 4, 4, 5, 5, 5, 7, 8, 8, 9, 12, 13, 13, 14, 14, 16, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 19, 18, 18, 18, 17, 15, 15, 14, 12, 11, 11, 9, 8, 8, 6, 5, 5, 4, 3, 3, 3, 2, 2, 1, 1, 1, 0, 0];
export function castleView(img, x, y, w, h) {
  giltFrame(img, x, y, w, h, { crest: 1 }); const cx0 = x + 4, cy0 = y + 4, cw = w - 8, ch = h - 8, mx = cx0 + 14, my = cy0 + 10;
  for (let j = 0; j < ch; j++) for (let k = 0; k < cw; k++) { const d = Math.hypot(cx0 + k + 0.5 - mx, cy0 + j + 0.5 - my); img.px(cx0 + k, cy0 + j, d < 4.2 ? E.moon[(k - 14) - (j - 10) > 0 ? 2 : 1] : d < 7 ? SKY[5] : SKY[j < ch * 0.36 ? 3 : j < ch * 0.66 ? 4 : 5]); }
  for (const [k, j, len] of [[2, 17, 20], [24, 6, 14], [cw - 26, 22, 18], [30, 14, 10]]) { rect(img, cx0 + k, cy0 + j, len, 2, E.cloud[3]); rect(img, cx0 + k + 2, cy0 + j - 1, len - 6, 1, E.cloud[4]); rect(img, cx0 + k + 4, cy0 + j + 2, len - 5, 1, E.cloud[2]); }
  // the far hills, a step off the sky; then the crag in two planes and the castle on it
  for (let k = 0; k < cw; k++) { const far = ch - 12 - Math.round(4 * Math.sin(k / 11 + 1) + 2 * Math.sin(k / 4.3)); for (let j = far; j < ch; j++) img.px(cx0 + k, cy0 + j, SKY[j === far ? 4 : 3]);
    const c = CRAG[Math.min(CRAG.length - 1, k)], top = ch - 3 - c; for (let j = top; j < ch; j++) img.px(cx0 + k, cy0 + j, j === top ? S[2] : j - top < 3 && CRAG[Math.min(CRAG.length - 1, k + 2)] < c ? S[1] : S[0]); }
  img.blit(grid(KEEP, { k: S[2], l: S[4], L: GL[3] }), cx0 + 22, cy0 + ch - 3 - 19 - KEEP.length + 1);
  // the causeway on its arches, coming up from the west
  for (let k = 0; k < 24; k++) { const yy = ch - 6 - Math.round(k * 0.34); rect(img, cx0 + 2 + k, cy0 + yy, 1, 2, S[k % 6 === 5 ? 1 : 3]); if (k % 6 < 4 && k % 6 > 0) rect(img, cx0 + 2 + k, cy0 + yy + 2, 1, ch - yy - 3, S[2]); }
}
// A likeness in oils: an elder of his house, head and shoulders, in the family's petrol coat. The light is the room's
// (upper right): the east of the brow, the nose's ridge and the near shoulder take it; the west cheek is in shade.
// h hair, H its lit crest; a b c d the skin, deep shade to light, D the ridge of the nose; e the eyes; t T the beard;
// n the mouth. An old picture: its lights are kept a step under a living face's.
const FACE = [
  '..hhhhHHh..',
  '.hhhhhHHHh.',
  'hhhhhhhHHhh',
  'hhbbcccddhh',
  'hbbccccdddh',
  'hbbccccdddh',
  'hbhhbcdhhdh',
  'tbaebcDaedt',
  'tbbcbDccddt',
  'tbbcbDccddt',
  'tbbcaabcddT',
  'ttttttttTTT',
  '.tttannttT.',
  '.ttttttTTT.',
  '..tttttTT..',
  '...ttttT...',
];
export function portrait(img, x, y, w, h) {
  giltFrame(img, x, y, w, h, { crest: 1 }); const cx0 = x + 4, cy0 = y + 4, cw = w - 8, ch = h - 8, mx = cx0 + (cw >> 1), C = H.coat, SK = H.skin;
  // the ground: umber, paler behind his shaded side
  for (let j = 0; j < ch; j++) for (let k = 0; k < cw; k++) { const pale = Math.hypot((k - cw * 0.12) / (cw * 0.5), (j - ch * 0.42) / (ch * 0.52)) < 1; img.px(cx0 + k, cy0 + j, E.earth[pale ? 2 : 1]); }
  const top = cy0 + Math.round(ch * 0.1), sy = top + FACE.length + 2;
  // the shoulders, sloping from the neck; the coat's body, its near shoulder lit along the top
  for (let j = sy; j < cy0 + ch; j++) { const d = j - sy, hw = Math.min(cw / 2, 6 + 12.5 * Math.sqrt(Math.min(1, d / 6))); for (let k = -Math.floor(hw); k < hw; k++) { const edge = d < 6 && hw - Math.abs(k) < (k > 0 ? 2.2 : 1.2); img.px(mx + k, j, C[edge ? (k > 0 ? 3 : 0) : k > 3 && d < 8 && hw - k < 5 ? 2 : k < -hw * 0.55 ? 0 : 1]); } }
  // the waistcoat in the coat's opening, its buttons; the lapels turned back either side of it
  for (let j = sy + 1; j < cy0 + ch; j++) { const d = j - sy, hw = Math.max(1.5, 6.5 - d * 0.24);
    for (let k = -Math.ceil(hw); k < hw; k++) img.px(mx + k, j, CR[k === 1 ? 2 : k < -1 ? 0 : 1]);
    for (const s of [-1, 1]) { const e = Math.round(s * hw) - (s < 0 ? 1 : 0); for (let q = 0; q < 4; q++) img.px(mx + e + s * q, j, C[q === 3 ? 0 : s > 0 && q === 0 ? 3 : 2]); } }
  for (let j = sy + 9; j < cy0 + ch - 1; j += 5) rect(img, mx - 1, j, 2, 2, BZ[5]);
  // the neck in the chin's shade, the stock wound round it and its fall, a pin
  rect(img, mx - 3, sy - 3, 6, 3, SK[0]); rect(img, mx, sy - 3, 3, 2, SK[1]);
  rect(img, mx - 4, sy - 1, 8, 4, PL[3]); rect(img, mx - 4, sy - 1, 8, 1, PL[4]); rect(img, mx - 4, sy + 1, 8, 1, PL[2]); rect(img, mx - 4, sy - 1, 1, 4, PL[2]);
  for (let j = 0; j < 6; j++) { const hw = j < 4 ? 3 : 5 - j; rect(img, mx - hw, sy + 3 + j, hw * 2, 1, PL[3]); img.px(mx - 1, sy + 3 + j, PL[2]); img.px(mx + hw - 1, sy + 3 + j, PL[4]); }
  rect(img, mx - 1, sy + 3, 2, 2, BZ[5]);
  img.blit(grid(FACE, { h: H.hair[1], H: H.hair[3], a: H.hair[2], b: SK[0], c: SK[1], d: SK[2], D: SK[3], e: H.hair[0], t: H.hair[1], T: H.hair[2], n: SK[0] }), mx - 6, top);
}
// a small likeness in an oval
export function miniature(img, cx, cy, rx = 8, ry = 10) {
  img.ellipse(cx, cy, rx, ry, (xx, yy, u, v) => { const d = Math.hypot(u, v); return d > 0.78 ? BZ[u - v > 0.3 ? 5 : u - v < -0.5 ? 2 : 3] : E.earth[1]; });
  rect(img, cx - 3, cy + 2, 6, ry - 4, CR[1]); rect(img, cx + 1, cy + 2, 2, ry - 4, CR[2]); rect(img, cx - 2, cy - 4, 4, 5, F.skinD[3]); rect(img, cx - 2, cy - 5, 4, 2, H.hair[1]); rect(img, cx - 2, cy + 1, 4, 1, PL[3]);
}
// a hanging in the town's colours: the bell in gold on indigo, a border, lozenges, a fringe; from a brass rod
const BELL2 = ['.......xx.......', '......xXXx......', '.....xxxXXx.....', '....xxxxxXXx....', '....xxxxxXXx....', '....xxxxxXXx....', '....xxxxxXXx....', '...xxxxxxXXXx...', '...xxxxxxXXXx...', '..xxxxxxxxXXXx..', '.xxxxxxxxxxXXXx.', 'xxxxxxxxxxxxXXXx', '................', '......xxXX......', '......xxXX......'];
export function hanging(img, x, y, w, h) {
  pole(img, x - 3, x + w + 3, y - 4);
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const edge = k < 3 || k >= w - 3 || j < 3 || j >= h - 3, line2 = k === 4 || k === w - 5 || j === 4 || j === h - 5; img.px(x + k, y + j, edge ? (k === 1 || k === w - 2 || j === 1 || j === h - 2 ? BZ[4] : CR[2]) : line2 ? BZ[3] : IN[1]); }
  for (let j = 44; j < h - 12; j += 14) for (let k = 9; k < w - 12; k += 12) { const ox = ((j - 44) / 14) % 2 ? 6 : 0; if (k + ox > w - 14) continue; for (let q = 0; q < 7; q++) { const hw = 3 - Math.abs(q - 3); rect(img, x + k + ox + 3 - hw, y + j + q, hw * 2 + 1, 1, IN[2]); } }
  img.blit(grid(BELL2, { x: BZ[4], X: BZ[5] }), x + (w >> 1) - 8, y + 14);
  for (let k = 1; k < w - 1; k += 3) rect(img, x + k, y + h, 2, 3, BZ[k % 2 ? 4 : 3]);
  rect(img, x, y, w, 1, IN[0]); rect(img, x, y, 1, h, IN[0]);
}

// ---------------------------------------------------------------- furniture
// The tester bed, seen along its side. Four turned posts carry the tester: a moulded cornice with a ball at each
// corner, a valance cut in points with a gilt edge and a tassel at each point. The curtain along its far side is the
// dark the bed is seen against; the head's and the foot's are drawn back and tied to their posts. A bolster and two
// pillows, the sheet turned down, a coverlet of gold silk falling in folds to a woven border, a fur across the foot.
const POSTW = (j) => (j < 4 ? 3 : j < 8 ? 2 : j === 12 || j === 13 ? 3 : j >= 30 && j < 44 ? 2 + Math.round(1.9 * Math.sin(((j - 30) / 14) * Math.PI)) : j === 46 || j === 47 ? 3 : j >= 62 && j < 82 ? 3 : j >= 82 && j < 86 ? 2 : j >= 88 ? 3 : 2);
export function testerBed(P, x, y0, len = 92) {
  const img = P.back, top = y0 - 96, G = F.ochre, hang = y0 - 84;
  for (let j = 0; j < 58; j++) for (let k = 0; k < len; k++) img.px(x + k, hang + j, IN[((k * 5 + 3) % 13) < 2 ? 0 : j < 4 ? 0 : 1]);
  // the head's curtain and the foot's: gathered, pinched where the cord ties them, loose again under it
  for (const [px, s, w0, tie] of [[x, 1, 24, 30], [x + len - 1, -1, 17, 34]]) {
    for (let j = 0; j < 68; j++) { const ww = Math.round(j < tie ? w0 - (w0 - 7) * Math.pow(j / tie, 1.6) : j < tie + 4 ? 7 : 8 + Math.min(4, (j - tie - 4) * 0.16));
      for (let k = 0; k < ww; k++) img.px(px + s * k, hang + j, idx(IN, 2 + FOLD[(k * 3 + (s > 0 ? 2 : 7)) % FOLD.length] - (j < 3 ? 1 : 0) - (k === ww - 1 ? 1 : 0) + (k === ww - 2 && j > 6 ? 1 : 0))); }
    rect(img, px + (s > 0 ? 0 : -6), hang + tie, 7, 3, BZ[4]); rect(img, px + (s > 0 ? 0 : -6), hang + tie, 7, 1, BZ[5]); rect(img, px + (s > 0 ? 5 : -6), hang + tie + 3, 2, 6, BZ[4]); rect(img, px + (s > 0 ? 4 : -7), hang + tie + 9, 4, 3, BZ[5]); rect(img, px + (s > 0 ? 4 : -7), hang + tie + 11, 4, 1, BZ[3]); }
  // under the bed; its rail
  rect(img, x, y0 - 10, len, 10, F.black[0]); rect(img, x, y0 - 18, len, 8, W[1]); rect(img, x, y0 - 18, len, 1, W[2]);
  // the mattress and the linen, the bolster end on, two pillows against it
  rect(img, x + 1, y0 - 29, len - 2, 11, PL[2]); rect(img, x + 1, y0 - 29, len - 2, 1, PL[4]); rect(img, x + 1, y0 - 28, 30, 3, PL[3]);
  img.ellipse(x + 8, y0 - 34, 6, 6, (xx, yy, u, v) => PL[Math.hypot(u, v) > 0.8 ? 1 : v < -0.35 ? 4 : u < -0.5 ? 2 : 3]); rect(img, x + 7, y0 - 35, 2, 2, BZ[4]);
  for (const [cx, cy, rx, ry] of [[x + 19, y0 - 41, 9, 5], [x + 22, y0 - 34, 12, 5]]) { img.ellipse(cx, cy, rx, ry, (xx, yy, u, v) => PL[v < -0.4 || u - v > 0.95 ? 4 : v > 0.5 || u < -0.82 ? 2 : 3]); rect(img, cx + rx - 3, cy + 1, 3, 1, PL[2]); }
  // the sheet turned down over the coverlet's head
  const cx0 = x + 36; rect(img, cx0 - 6, y0 - 30, 7, 13, PL[3]); rect(img, cx0 - 6, y0 - 30, 7, 1, PL[4]); rect(img, cx0, y0 - 29, 1, 12, PL[2]); rect(img, cx0 - 6, y0 - 18, 7, 1, PL[2]);
  // the coverlet: lit along the bed's edge, then its fall in broad folds to the border and the hem
  for (let k = cx0 + 1; k < x + len - 1; k++) { const q = k - cx0, fold = [0, 0, 1, 1, 0, 0, 0, -1, -1, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 1, 1, 0, -1][q % 23], drop = y0 - 8 + (fold < 0 ? 1 : 0);
    for (let Y = y0 - 30; Y < drop; Y++) { const j = Y - (y0 - 30), bd = drop - Y; img.px(k, Y, j === 0 ? G[4] : j === 1 ? G[3] : bd === 1 ? BZ[4] : bd === 5 || bd === 8 ? G[1] : bd === 6 || bd === 7 ? (((q + (bd === 7 ? 3 : 0)) % 6) < 3 ? BZ[5] : G[3]) : idx(G, 2 + fold - (j < 5 && fold > 0 ? 1 : 0))); } }
  // a blanket of wine wool laid across the foot: a fold of it on the bed, its end hanging down the side in three soft
  // folds to a fringe
  { const bx = x + len - 26; rect(img, bx, y0 - 33, 20, 3, CR[1]); rect(img, bx + 1, y0 - 34, 18, 1, CR[2]); rect(img, bx, y0 - 31, 20, 1, CR[0]);
    for (let k = 0; k < 20; k++) { const fold = [0, 0, 1, 1, 0, -1, -1, 0, 0, 1, 1, 0, 0, -1, 0, 0, 1, 0, -1, 0][k], end = y0 - 17 + (fold > 0 ? 1 : 0); for (let Y = y0 - 30; Y < end; Y++) img.px(bx + k, Y, Y === end - 2 ? BZ[3] : idx(CR, 1 + fold - (Y === y0 - 30 ? 1 : 0))); if (k % 2) rect(img, bx + k, end, 1, 2, CR[1]); } }
  // the posts: turned, a vase at the middle, a square block where the rail is tenoned in, a foot
  for (const px of [x - 3, x + len + 2]) for (let j = 8; j < 96; j++) { const hw = POSTW(j), blk = j >= 62 && j < 82; for (let k = -hw; k < hw; k++) img.px(px + k, top + j, W[k === hw - 1 ? 4 : k === -hw ? 1 : blk && j > 65 && j < 78 && k > -2 && k < 1 ? 1 : k < 0 ? 2 : 3]); if (hw === 3 && !blk) { img.px(px - 3, top + j, W[2]); img.px(px + 2, top + j, W[5]); } }
  // the tester and its valance
  for (let k = -8; k < len + 8; k++) { const q = (k + 8) % 14, dep = 8 + (q < 7 ? q : 13 - q); for (let j = 0; j < dep; j++) img.px(x + k, top + 8 + j, j === dep - 1 ? BZ[q === 6 || q === 7 ? 5 : 4] : idx(IN, 2 + FOLD[(k + 64) % FOLD.length] - (j < 2 ? 1 : 0)));
    if (q === 6) { rect(img, x + k, top + 8 + dep, 2, 3, BZ[4]); rect(img, x + k, top + 8 + dep, 2, 1, BZ[5]); } }
  rect(img, x - 10, top, len + 20, 8, W[2]); rect(img, x - 10, top, len + 20, 1, W[4]); rect(img, x - 10, top + 1, len + 20, 1, W[3]); rect(img, x - 10, top + 7, len + 20, 1, W[0]); rect(img, x + len + 9, top + 1, 1, 6, W[4]); rect(img, x - 10, top + 1, 1, 6, W[1]);
  for (let k = -8; k < len + 8; k += 6) rect(img, x + k, top + 3, 3, 3, W[1]);
  for (const fx of [x - 8, x + len + 4]) { rect(img, fx, top - 6, 4, 4, W[3]); rect(img, fx + 2, top - 6, 2, 2, W[5]); rect(img, fx, top - 3, 1, 1, W[1]); rect(img, fx + 1, top - 2, 2, 2, W[2]); rect(img, fx + 1, top - 7, 2, 1, W[4]); }
  // its shade on the wall behind and west of it, and on the boards under it
  P.lm.region(x - 14, top + 2, x - 7, y0 - 1, () => -1);
}
// a travelling trunk: leather, brass at the corners and the lock, two straps
export function trunk(img, x, y0, w = 36, h = 18) {
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, y0 - h + j, idx(LE, j === 0 ? 4 : j === h - 1 || k === 0 ? 1 : j === 5 ? 1 : k === w - 1 ? 4 : j < 5 ? 3 : 2));
  for (const k of [6, w - 9]) { rect(img, x + k, y0 - h, 3, h, LE[1]); rect(img, x + k + 2, y0 - h, 1, h, LE[3]); rect(img, x + k, y0 - h + 7, 3, 2, BZ[5]); }
  for (const [k, j] of [[0, 0], [w - 3, 0], [0, h - 3], [w - 3, h - 3]]) rect(img, x + k, y0 - h + j, 3, 3, BZ[j ? 3 : 5]);
  rect(img, x + (w >> 1) - 2, y0 - h + 4, 4, 5, BZ[5]); rect(img, x + (w >> 1) - 1, y0 - h + 6, 2, 2, F.black[0]);
}
// A wing chair in oxblood leather, seen from the side (side -1: it faces west). x is its west edge; 40 wide, 52 tall.
// A raked back, the wing standing forward of it at the head, a rolled arm on its scroll, a deep cushion, brass nails
// along the rail, turned feet. A book left open on the arm.
export function wingChair(img, x, y0, side = -1) {
  const im = new Img(40, 52), L = LE;
  im.poly([[28, 2], [36, 2], [38, 5], [36, 42], [26, 42], [27, 5]], (xx, yy) => L[yy < 4 ? 4 : 3]);
  for (let j = 5; j < 42; j++) { const xr = Math.round(37.4 - (j - 5) * 0.05); im.px(xr, j, L[4]); im.px(xr - 1, j, L[4]); im.px(xr - 2, j, L[j % 9 === 4 ? 2 : 3]); }
  im.poly([[29, 4], [21, 4], [17, 7], [15, 13], [15, 19], [17, 24], [21, 27], [28, 27]], (xx, yy) => L[yy > 22 ? 2 : xx < 18 ? 4 : 3]);
  im.line(28, 4, 21, 4, L[4]); im.line(21, 4, 17, 7, L[4]); for (let j = 6; j < 27; j++) im.px(28, j, L[1]); im.line(19, 9, 19, 21, L[2]); im.line(23, 8, 23, 23, L[2]);
  rect(im, 9, 27, 19, 7, L[3]); rect(im, 9, 27, 19, 1, L[4]); rect(im, 9, 33, 19, 1, L[1]);
  im.ellipse(9, 30.5, 5, 5, (xx, yy, u, v) => L[v < -0.3 ? 4 : v > 0.55 ? 2 : 3]); im.ellipse(8.5, 30.5, 2, 2, L[2]); rect(im, 8, 30, 1, 1, BZ[5]);
  rect(im, 8, 34, 20, 4, L[3]); rect(im, 8, 34, 20, 1, L[4]); rect(im, 8, 37, 20, 1, L[1]); im.ellipse(7, 36.5, 3, 2.5, (xx, yy, u, v) => L[v < -0.2 ? 4 : 3]);
  rect(im, 8, 38, 20, 4, L[2]);
  rect(im, 6, 42, 31, 3, L[1]); rect(im, 6, 42, 31, 1, L[2]); for (let k = 7; k < 36; k += 3) im.px(k, 43, BZ[5]);
  for (const [k, d] of [[7, -1], [32, 1]]) { rect(im, k, 45, 4, 2, W[3]); rect(im, k + 1, 47, 2, 3, W[2]); im.px(k + 2, 47, W[4]); rect(im, k + (d < 0 ? -1 : 0), 50, 5, 2, W[3]); rect(im, k + (d < 0 ? -1 : 0), 50, 5, 1, W[4]); }
  rect(im, 14, 25, 8, 2, PL[3]); rect(im, 14, 25, 8, 1, PL[4]); rect(im, 17, 24, 2, 1, CR[2]);
  im.outline(L[0]);
  img.blit(side < 0 ? im : im.flipX(), x, y0 - 52);
}
// a wine table on its pillar and three feet; a decanter and a glass on it
const TRIPOD = ['......xXX......', '.....xxXXx.....', '....xxx.xXx....', '..xxxx...xXXx..', '.xxx.......xXX.', 'xxx.........xXX'];
export function wineTable(img, x, y0, h = 27) {
  rect(img, x, y0 - h, 18, 2, W[3]); rect(img, x, y0 - h, 18, 1, W[5]); rect(img, x + 2, y0 - h + 2, 14, 1, W[1]); rect(img, x + 17, y0 - h, 1, 2, W[5]);
  for (let j = 3; j < h - 6; j++) { const hw = (j > 8 && j < 14) ? 2 : j === 4 || j === 16 ? 2 : 1; rect(img, x + 9 - hw, y0 - h + j, hw * 2, 1, W[2]); img.px(x + 8 + hw, y0 - h + j, W[4]); }
  img.blit(grid(TRIPOD, { x: W[2], X: W[4] }), x + 1, y0 - 6);
  decanter(img, x + 3, y0 - h); glass(img, x + 12, y0 - h);
}
export function decanter(img, x, yb, R = F.ochre) {
  rect(img, x, yb - 7, 6, 7, E.glass[1]); rect(img, x, yb - 5, 6, 5, R[3]); rect(img, x, yb - 5, 6, 1, R[4]); rect(img, x + 4, yb - 7, 1, 6, E.glass[5]); rect(img, x, yb - 7, 1, 7, E.glass[0]);
  rect(img, x + 2, yb - 11, 2, 4, E.glass[2]); rect(img, x + 3, yb - 11, 1, 4, E.glass[4]); rect(img, x + 1, yb - 13, 4, 2, E.glass[4]);
}
export function glass(img, x, yb) { rect(img, x, yb - 7, 4, 4, E.glass[2]); rect(img, x, yb - 6, 4, 2, CR[3]); rect(img, x + 3, yb - 7, 1, 4, E.glass[5]); rect(img, x + 1, yb - 3, 2, 2, E.glass[3]); rect(img, x, yb - 1, 4, 1, E.glass[4]); }
// A longcase clock: a broken pediment with three brass balls, the dial between two little columns, the long door of
// the waist with a glass on the pendulum, the plinth on bracket feet. (x, y0): its west edge at the floor; 22 wide.
export function longcase(img, x, y0, h = 92) {
  const top = y0 - h, w = 22, mx = x + 11;
  // the plinth
  rect(img, x, y0 - 24, w, 21, W[2]); rect(img, x, y0 - 24, w, 1, W[4]); rect(img, x + w - 1, y0 - 23, 1, 20, W[3]); rect(img, x, y0 - 23, 1, 20, W[1]); panel(img, x + 4, y0 - 20, w - 8, 13, 2, 0);
  rect(img, x - 1, y0 - 5, w + 2, 2, W[3]); rect(img, x - 1, y0 - 5, w + 2, 1, W[4]); for (const fx of [x - 1, x + w - 4]) { rect(img, fx, y0 - 3, 5, 3, W[2]); rect(img, fx, y0 - 3, 5, 1, W[3]); } rect(img, x + 4, y0 - 3, w - 8, 3, F.black[0]);
  // the waist and its door
  rect(img, x + 3, top + 28, w - 6, h - 52, W[2]); rect(img, x + w - 4, top + 28, 1, h - 52, W[3]); rect(img, x + 3, top + 28, 1, h - 52, W[1]); rect(img, x + 1, y0 - 27, w - 2, 3, W[3]); rect(img, x + 1, y0 - 27, w - 2, 1, W[4]); rect(img, x + 1, y0 - 25, w - 2, 1, W[1]);
  rect(img, x + 6, top + 32, w - 12, h - 62, W[1]); rect(img, x + 6, top + 32, w - 12, 1, W[0]); rect(img, x + w - 7, top + 32, 1, h - 62, W[3]); rect(img, x + 6, top + 33, 1, h - 63, W[0]); rect(img, x + 7, y0 - 31, w - 14, 1, W[3]);
  img.ellipse(mx, top + 56, 3.5, 3.5, (xx, yy, u, v) => (Math.hypot(u, v) > 0.72 ? BZ[u - v > 0 ? 5 : 3] : E.glass[0])); rect(img, mx - 1, top + 36, 1, 17, BZ[3]);   // (the bob in the glass is the game's: it swings, src/hearths.js)
  rect(img, x + w - 8, top + 46, 1, 2, BZ[5]);
  // the hood: the dial, a column each side, the cornice, the pediment broken round the middle ball
  rect(img, x, top + 8, w, 20, W[2]); rect(img, x, top + 8, 1, 20, W[1]); rect(img, x + w - 1, top + 8, 1, 20, W[3]); rect(img, x - 1, top + 26, w + 2, 2, W[3]); rect(img, x - 1, top + 26, w + 2, 1, W[4]); rect(img, x - 1, top + 27, w + 2, 1, W[1]);
  rect(img, x + 4, top + 10, w - 8, 15, BZ[2]); for (const cx of [x + 1, x + w - 3]) { rect(img, cx, top + 10, 2, 15, W[3]); rect(img, cx + 1, top + 10, 1, 15, W[5]); rect(img, cx, top + 10, 2, 1, BZ[5]); rect(img, cx, top + 24, 2, 1, BZ[4]); }
  img.ellipse(mx, top + 17.5, 6, 6, (xx, yy, u, v) => { const d = Math.hypot(u, v); return d > 0.84 ? BZ[u - v > 0 ? 5 : 4] : d > 0.62 ? PL[3] : PL[u - v > 0.2 ? 4 : 3]; });
  rect(img, mx, top + 13, 1, 5, F.black[0]); rect(img, mx, top + 17, 4, 1, F.black[0]); rect(img, mx - 1, top + 17, 2, 2, BZ[3]);
  rect(img, x - 2, top + 6, w + 4, 3, W[3]); rect(img, x - 2, top + 6, w + 4, 1, W[5]); rect(img, x - 2, top + 8, w + 4, 1, W[1]);
  for (let k = 0; k < 8; k++) { const hh = Math.round(1 + k * 0.6); rect(img, x - 1 + k, top + 6 - hh, 1, hh, W[3]); img.px(x - 1 + k, top + 6 - hh, W[5]); rect(img, x + w - k, top + 6 - hh, 1, hh, W[3]); img.px(x + w - k, top + 6 - hh, W[5]); }
  for (const [bx, by] of [[mx - 1, top - 2], [x - 1, top + 2], [x + w - 2, top + 2]]) { rect(img, bx, by, 3, 3, BZ[4]); rect(img, bx + 1, by, 2, 2, BZ[6]); rect(img, bx + 1, by + 3, 1, 1, BZ[3]); }
  rect(img, mx - 2, top + 2, 5, 4, W[3]); rect(img, mx - 2, top + 2, 5, 1, W[5]);
}
// A globe in its cradle: the sphere in a brass meridian, a horizon ring of oak round its middle, three turned legs
// (the far one in shade) tied by a stretcher low down.
export function globe(img, cx, y0, h = 50) {
  const r = 12, cy = y0 - h + r + 3;
  for (const [dx, far] of [[1, 1], [-13, 0], [13, 0]]) { for (let y = cy + 1; y < y0 - 2; y++) { const j = y - cy, hw = (j > 6 && j < 12) || j > h - r - 9 ? 2 : 1; for (let k = -hw; k < hw; k++) img.px(cx + dx + k, y, W[far ? 1 : k === hw - 1 ? 4 : k === -hw && hw > 1 ? 1 : 2]); } rect(img, cx + dx - 2, y0 - 2, 4, 2, W[far ? 1 : 3]); }
  rect(img, cx - 13, y0 - 11, 26, 2, W[2]); rect(img, cx - 13, y0 - 11, 26, 1, W[4]); rect(img, cx - 2, y0 - 13, 4, 5, W[3]); rect(img, cx, y0 - 13, 2, 2, W[5]);
  img.ellipse(cx, cy, r, r, (xx, yy, u, v) => { const land = Math.sin(u * 4.2 + 1) + Math.cos(v * 3.4 - u * 2) > 0.75 || (u > 0.1 && u < 0.5 && v > 0.3 && v < 0.75), lit = u - v > 0.5, dk = u - v < -0.75 || Math.hypot(u, v) > 0.93 && u - v < 0.2; return land ? F.ochre[lit ? 4 : dk ? 1 : 3] : F.teal[lit ? 4 : dk ? 1 : 2]; });
  for (const a of [-0.55, 0, 0.55]) for (let k = -11; k <= 11; k++) { const yy = Math.round(cy + a * 12 + (1 - (k * k) / 121) * a * 2); if (Math.hypot(k / 12, (yy - cy) / 12) < 0.96 && k % 3) { const c = img.get(cx + k, yy); if (F.teal.includes(c)) img.px(cx + k, yy, F.teal[Math.max(0, F.teal.indexOf(c) - 1)]); } }
  img.ellipse(cx, cy, r + 2.4, r + 2.4, (xx, yy, u, v) => { const d = Math.hypot(u, v); return d > 0.87 ? BZ[u - v > 0.2 ? 5 : u - v < -0.9 ? 2 : 3] : 0; });
  for (let k = -17; k <= 17; k++) { const e = 1 - (k * k) / 289, yy = cy + 1 + Math.round(3 * Math.sqrt(e)); rect(img, cx + k, yy, 1, 2, W[3]); img.px(cx + k, yy, W[k > 4 ? 5 : 4]); img.px(cx + k, yy + 2, W[1]); }
  rect(img, cx - 1, cy - r - 5, 2, 3, BZ[5]); rect(img, cx - 2, cy - r - 2, 4, 1, BZ[4]);
}
// A writing table seen from its long side: a cupboard at each end with a linenfold door, a drawer over the knee
// hole's arch between them, a moulded top. What he was at when he slept lies on it: a book open on its slope, a
// letter under its seal, the ink and the quill, the sand glass run out, a glass of wine.
const QUILL = ['.....pP', '....pPP', '....pP.', '...pPP.', '...pP..', '..pPP..', '..pP...', '..pP...', '.pP....', '.p.....', '.p.....', 'p......'];
export function desk(img, x, y0, w = 64, h = 31) {
  const t = y0 - h, kx = x + 20, kw = w - 40;
  rect(img, x + 2, t + 3, w - 4, h - 3, F.black[0]); rect(img, kx, t + 3, kw, 9, W[2]); rect(img, kx, t + 3, kw, 1, W[1]); rect(img, kx + 2, t + 5, kw - 4, 5, W[1]); rect(img, kx + 3, t + 6, kw - 6, 3, W[2]); rect(img, kx + 3, t + 6, kw - 6, 1, W[3]);
  rect(img, x + (w >> 1) - 1, t + 7, 3, 1, BZ[5]); rect(img, x + (w >> 1) - 1, t + 8, 1, 2, BZ[4]); rect(img, x + (w >> 1) + 1, t + 8, 1, 2, BZ[4]); rect(img, x + (w >> 1) - 1, t + 10, 3, 1, BZ[4]);
  for (let k = 0; k < kw; k++) { const e = Math.min(k, kw - 1 - k), sag = e < 6 ? 6 - e : e < 10 ? 1 : 0; rect(img, kx + k, t + 12, 1, sag + 1, W[2]); img.px(kx + k, t + 12 + sag, W[0]); }
  for (const px of [x + 2, x + w - 20]) { rect(img, px, t + 3, 18, h - 3, W[2]); rect(img, px, t + 3, 1, h - 3, W[1]); rect(img, px + 17, t + 3, 1, h - 3, W[3]); linenfold(img, px + 2, t + 5, 14, h - 11, 2); rect(img, px + (px === x + 2 ? 14 : 2), t + 14, 1, 3, BZ[5]);
    rect(img, px - 1, y0 - 4, 20, 4, W[2]); rect(img, px - 1, y0 - 4, 20, 1, W[4]); rect(img, px - 1, y0 - 1, 20, 1, W[0]); }
  rect(img, x - 1, t, w + 2, 3, W[3]); rect(img, x - 1, t, w + 2, 1, W[5]); rect(img, x - 1, t + 2, w + 2, 1, W[1]); rect(img, x + w, t, 1, 2, W[5]);
  // the slope and the book open on it
  for (let k = 0; k < 20; k++) { const hh = 1 + Math.round(k * 0.3); rect(img, x + 4 + k, t - hh, 1, hh, W[k === 19 ? 4 : 2]); img.px(x + 4 + k, t - hh, W[4]); }
  for (let k = 0; k < 14; k++) { const yy = t - 3 - Math.round(k * 0.3); rect(img, x + 7 + k, yy, 1, 2, PL[k === 6 || k === 7 ? 2 : 3]); img.px(x + 7 + k, yy, PL[k === 6 || k === 7 ? 3 : 4]); } rect(img, x + 6, t - 2, 1, 2, CR[2]); rect(img, x + 21, t - 7, 1, 2, CR[2]);
  // the letter and its seal; the ink, the quill; the sand glass; the wine
  rect(img, x + 27, t - 1, 12, 1, PL[4]); rect(img, x + 29, t - 2, 8, 1, PL[3]); rect(img, x + 35, t - 2, 2, 2, CR[3]);
  rect(img, x + 42, t - 4, 5, 4, IR[2]); rect(img, x + 42, t - 4, 5, 1, IR[4]); rect(img, x + 46, t - 3, 1, 3, IR[3]); img.blit(grid(QUILL, { p: PL[3], P: PL[4] }), x + 44, t - 15);
  img.blit(grid(THINGS.glass[0], THINGS.glass[1]()), x + 51, t - 7); glass(img, x + 58, t);
}
// An X-chair: two curved frames crossing under a leather seat slung between the arms, a brass boss where they
// cross, a leather back. side 1 faces east. 22 wide, 38 tall.
export function xChair(img, x, y0, side = 1) {
  const im = new Img(24, 40);
  for (const dir of [1, -1]) for (let i = 0; i <= 60; i++) { const s = i / 60, px = Math.round(12 + dir * (-9 + 18 * s)), py = Math.round(38 - 25 * (0.5 - 0.5 * Math.cos(Math.PI * s)) - s * 0); for (let q = 0; q < 2; q++) { im.px(px + q, py, W[q ? (dir > 0 ? 4 : 3) : 2]); } }
  rect(im, 1, 11, 22, 2, W[3]); rect(im, 1, 11, 22, 1, W[5]); for (const kx of [0, 21]) { rect(im, kx, 10, 3, 4, W[3]); rect(im, kx + 1, 10, 2, 2, W[5]); }
  for (let k = 3; k < 21; k++) { const sag = Math.round(2 * Math.sin(((k - 3) / 17) * Math.PI)); rect(im, k, 13 + sag, 1, 3, LE[2]); im.px(k, 13 + sag, LE[4]); im.px(k, 15 + sag, LE[1]); }
  rect(im, 2, 1, 2, 10, W[2]); rect(im, 3, 1, 1, 10, W[4]); rect(im, 1, 2, 5, 7, LE[2]); rect(im, 5, 2, 1, 7, LE[4]); rect(im, 1, 2, 5, 1, LE[3]); rect(im, 2, 0, 2, 1, W[4]);
  rect(im, 11, 24, 3, 3, BZ[4]); rect(im, 12, 24, 2, 2, BZ[6]);
  for (const fx of [1, 19]) { rect(im, fx, 38, 4, 2, W[3]); rect(im, fx, 38, 4, 1, W[4]); }
  im.outline(W[0]);
  img.blit(side > 0 ? im : im.flipX(), x, y0 - 40);
}
// a chart of the Long Road in an oak frame, hung by a cord from a nail: the coast, the road in red, a compass rose
export function chart(img, x, y, w, h) {
  const mx = x + (w >> 1); for (let k = 0; k < 9; k++) { img.px(mx - k, y - 9 + k, CL[3]); img.px(mx + k, y - 9 + k, CL[4]); } rect(img, mx - 1, y - 10, 2, 2, IR[4]);
  rect(img, x, y, w, h, W[2]); rect(img, x, y, w, 1, W[4]); rect(img, x + w - 1, y, 1, h, W[4]); rect(img, x, y + h - 1, w, 1, W[1]); rect(img, x, y + 1, 1, h - 1, W[1]); rect(img, x + 2, y + 2, w - 4, h - 4, F.cream[2]); rect(img, x + 2, y + 2, w - 4, 1, F.cream[1]);
  for (let k = 2; k < w - 2; k++) { const c = Math.round(h * 0.34 + 4 * Math.sin(k / 7) + 2 * Math.sin(k / 3)); for (let j = 2; j < c; j++) img.px(x + k, y + j, F.cream[1]); img.px(x + k, y + c, F.cream[0]); }
  for (let k = 5; k < w - 8; k++) { const yy = Math.round(h * 0.68 - 4 * Math.sin(k / 9)); if (k % 6 < 4) rect(img, x + k, y + yy, 1, 1, CR[3]); }
  for (const k of [8, Math.round(w * 0.45), w - 12]) { const yy = Math.round(h * 0.68 - 4 * Math.sin(k / 9)); rect(img, x + k, y + yy - 2, 2, 2, F.black[1]); }
  img.blit(grid(['..x..', '..x..', 'xxXxx', '..x..', '..x..'], { x: F.cream[0], X: CR[2] }), x + w - 11, y + h - 10);
  rect(img, x + 2, y + h - 3, w - 4, 1, F.cream[3]);
}
// By the door, on a peg rail: his travelling cloak with his scarf looped over its collar, his hat, his sword in its
// scabbard hung by the belt.
const HAT = ['....kkkkk....', '...kKKKKKk...', '...kKKKKKk...', '...rrrrrrr...', 'kkkkkkkkkkkkk', '.kKKKKKKKKKk.'];
export function pegRail(img, x, y, y0) {
  rect(img, x, y, 30, 4, W[3]); rect(img, x, y, 30, 1, W[5]); rect(img, x, y + 3, 30, 1, W[1]); for (const k of [4, 15, 26]) { rect(img, x + k, y + 1, 2, 3, W[4]); rect(img, x + k, y + 4, 2, 1, W[1]); }
  // the cloak: gathered at its collar, three deep folds, a hem that hangs unevenly
  for (let j = 0; j < 62; j++) { const hw = Math.round(3 + Math.min(6, j * 0.16)), Y = y + 4 + j; if (Y > y0 - 9 + (j % 2)) break; for (let k = -hw; k <= hw; k++) { const u = (k + hw) / (2 * hw); if (j > 56 && (k + hw) % 5 === 4) continue; img.px(x + 5 + k, Y, idx(F.grey, k === hw ? 4 : k === -hw ? 0 : (u > 0.28 && u < 0.38) || (u > 0.6 && u < 0.7) ? 1 : u > 0.7 ? 3 : 2)); } }
  rect(img, x + 1, y + 4, 9, 3, H.scarf[2]); rect(img, x + 1, y + 4, 9, 1, H.scarf[3]); rect(img, x + 2, y + 7, 2, 14, H.scarf[2]); rect(img, x + 3, y + 7, 1, 14, H.scarf[3]); rect(img, x + 2, y + 21, 2, 2, H.scarf[1]);
  img.blit(grid(HAT, { k: F.black[1], K: F.black[3], r: CR[2] }), x + 10, y - 3);
  // the belt over its peg, the sword hanging from it: a swept hilt, the scabbard, its chape
  for (let j = 0; j < 8; j++) { img.px(x + 26 - (j >> 2), y + 4 + j, LE[3]); img.px(x + 28 + (j >> 2), y + 4 + j, LE[2]); }
  rect(img, x + 23, y + 12, 8, 2, BZ[4]); rect(img, x + 23, y + 12, 8, 1, BZ[6]); rect(img, x + 26, y + 8, 2, 4, LE[1]); rect(img, x + 26, y + 6, 2, 2, BZ[5]);
  for (const [k, j] of [[23, 14], [22, 15], [22, 16], [23, 17], [24, 18]]) img.px(x + k, y + j, BZ[4]);
  for (let j = 0; j < 44; j++) { rect(img, x + 26, y + 14 + j, 2, 1, F.black[2]); img.px(x + 27, y + 14 + j, F.black[j % 11 === 3 ? 2 : 4]); } rect(img, x + 26, y + 56, 2, 4, BZ[4]); img.px(x + 27, y + 56, BZ[6]); rect(img, x + 26, y + 26, 2, 1, BZ[4]);
}
// fire irons on their stand: a poker, the tongs, a shovel, brass at the handles
export function fireIrons(img, x, y0) {
  rect(img, x, y0 - 2, 11, 2, BZ[3]); rect(img, x, y0 - 2, 11, 1, BZ[5]); rect(img, x + 5, y0 - 34, 1, 32, BZ[3]); rect(img, x + 2, y0 - 30, 7, 1, BZ[4]); rect(img, x + 4, y0 - 37, 3, 3, BZ[5]);
  for (const [k, L] of [[2, 27], [8, 27]]) { rect(img, x + k, y0 - L - 2, 1, L, IR[4]); rect(img, x + k - 1, y0 - L - 4, 3, 3, BZ[5]); }
  rect(img, x + 7, y0 - 8, 3, 5, IR[3]);
}
// A brass sconce: a shield for a back plate, an arm bent out and up, a candle in its pan. The flame is the game's
// (P.lights); its light a lamp's.
export function sconce(P, x, y, img = P.back) {
  img.blit(grid(['.xXx.', 'xXXXx', 'xXoXX', 'xXXXX', 'xXXXX', '.xXX.', '.xXX.', '..X..'], { x: BZ[3], X: BZ[5], o: BZ[2] }), x - 8, y - 3);
  rect(img, x - 4, y + 3, 2, 1, BZ[4]); rect(img, x - 3, y + 4, 3, 1, BZ[4]); rect(img, x - 1, y + 3, 1, 1, BZ[4]); rect(img, x - 2, y + 2, 5, 1, BZ[5]); rect(img, x - 1, y + 3, 3, 1, BZ[3]); rect(img, x + 2, y + 1, 1, 1, BZ[5]);
  rect(img, x, y - 5, 2, 7, E.wax[1]); rect(img, x + 1, y - 5, 1, 7, E.wax[2]); rect(img, x - 1, y - 1, 1, 3, E.wax[1]);
  P.lights.push({ x: x + 1, y: y - 13 }); glow(P, x + 1.5, y - 9, [[13, 2], [30, 1]], 1);
}
// A corona of brass on its chain: a turned stem, three stays down to the ring, five candles round it (the far two a
// step darker), fleurs standing between them, a drop under the middle. Flames are the game's.
const STEM = [1, 2, 3, 3, 2, 1, 1, 1, 2, 3, 4, 4, 3, 2, 1, 1, 2, 2];
export function corona(P, cx, yTop, drop = 30, img = P.back) {
  rect(img, cx - 3, yTop, 7, 2, BZ[3]); rect(img, cx - 2, yTop + 2, 5, 2, BZ[4]); rect(img, cx - 1, yTop + 4, 3, 1, BZ[3]);
  for (let j = 5; j < drop; j++) { if (j % 4 < 2) rect(img, cx, yTop + j, 1, 1, BZ[4]); else { img.px(cx - 1, yTop + j, BZ[3]); img.px(cx + 1, yTop + j, BZ[4]); } }
  const hy = yTop + drop, ry = hy + STEM.length + 12;
  STEM.forEach((hw, j) => { for (let k = -hw; k <= hw; k++) img.px(cx + k, hy + j, BZ[k === hw && hw > 1 ? 6 : k > 0 ? 5 : k === -hw ? 2 : 4]); });
  for (const dx of [-21, 0, 21]) for (let j = 0; j <= 12; j++) img.px(Math.round(cx + (dx * j) / 12), hy + STEM.length - 1 + j, BZ[dx > 0 ? 4 : 3]);
  // the ring: its far side first, then the candles of the far side, its near side, the near candles
  const el = (near) => { for (let a = 0; a < 200; a++) { const t = (a / 200) * Math.PI, x = Math.round(cx + 25 * Math.cos(t)), y = Math.round(ry + (near ? 4 : -3) * Math.sin(t)); for (let q = 0; q < 2; q++) img.px(x, y + q, BZ[near ? (q ? 3 : x > cx ? 6 : 5) : 2]); } };
  const candle = (x, y, far) => { rect(img, x - 2, y, 5, 1, BZ[far ? 3 : 5]); rect(img, x - 1, y + 1, 3, 1, BZ[far ? 2 : 3]); rect(img, x, y - 7, 2, 7, E.wax[far ? 0 : 1]); if (!far) rect(img, x + 1, y - 7, 1, 7, E.wax[2]); P.lights.push({ x: x + 1, y: y - 15 }); };
  el(false); candle(cx - 14, ry - 4, true); candle(cx + 13, ry - 4, true); el(true);
  for (const dx of [-12, 12]) img.blit(grid(['.x.', 'xXx', '.X.', 'xXx'], { x: BZ[4], X: BZ[6] }), cx + dx - 1, ry);
  candle(cx - 24, ry - 1, false); candle(cx, ry + 3, false); candle(cx + 23, ry - 1, false);
  rect(img, cx, ry + 6, 1, 4, BZ[3]); rect(img, cx - 1, ry + 10, 3, 3, BZ[5]); rect(img, cx - 1, ry + 12, 3, 1, BZ[3]); img.px(cx, ry + 13, BZ[4]);
  glow(P, cx + 0.5, ry - 10, [[24, 2], [50, 1]], 0.8);
}
// a rapier on two hooks: the scabbard, the swept hilt in gilt
export function rapier(img, x, y, len = 56) {
  rect(img, x + 10, y, len - 10, 2, F.black[2]); rect(img, x + 10, y, len - 10, 1, F.black[4]); rect(img, x + len - 3, y, 3, 2, BZ[4]);
  rect(img, x, y, 10, 2, BZ[3]); rect(img, x, y, 10, 1, BZ[5]); rect(img, x + 8, y - 3, 2, 8, BZ[4]); rect(img, x + 9, y - 3, 1, 8, BZ[6]); rect(img, x - 2, y - 1, 3, 4, BZ[5]);
  for (const [k, j] of [[7, 3], [6, 4], [5, 5], [4, 5], [3, 5], [2, 4], [1, 3]]) img.px(x + k, y + j, BZ[4]);
  for (const k of [18, len - 12]) { rect(img, x + k, y - 2, 2, 6, BZ[3]); rect(img, x + k, y + 3, 3, 1, BZ[4]); }
}
// a fender before the fire and the two firedogs behind it, on the layer the flames are drawn under
export function fender(img, cx, y0, hw = 31) {
  for (const d of [-22, 21]) { rect(img, cx + d, y0 - 15, 2, 15, IR[2]); rect(img, cx + d + 1, y0 - 15, 1, 15, IR[4]); rect(img, cx + d - 1, y0 - 19, 4, 4, BZ[5]); rect(img, cx + d + 1, y0 - 19, 2, 2, BZ[6]); rect(img, cx + d - 1, y0 - 16, 4, 1, BZ[3]); }
  rect(img, cx - hw, y0 - 6, hw * 2, 2, BZ[4]); rect(img, cx - hw, y0 - 6, hw * 2, 1, BZ[6]); rect(img, cx - hw, y0 - 1, hw * 2, 1, BZ[3]);
  for (let k = -hw; k < hw; k += 5) rect(img, cx + k, y0 - 4, 2, 3, BZ[k % 2 ? 4 : 3]);
  for (const k of [-hw - 1, hw - 1]) { rect(img, cx + k, y0 - 9, 2, 9, BZ[4]); rect(img, cx + k, y0 - 10, 2, 2, BZ[6]); }
}
// A chimneypiece of dressed stone. The arch (the same the fire's light is laid by: 54 wide, 58 high) in its ring of
// voussoirs under a hood mould on two stops; a shaft with a cap and a base worked on each jamb; a trefoil sunk in each
// spandrel; a frieze of quatrefoils, the bell on a shield at its middle; the shelf on a cove. Soot over the crown.
const SHIELD = ['OOOOOOOOOOOOOOO', 'OffffffffffffLO', 'Offff.fffffffLO', 'Offf.b.ffffffLO', 'Off.bbB.fffffLO', 'Off.bbB.fffffLO', 'Off.bbB.fffffLO', 'Of.bbbBB.ffffLO', 'Of.bbbBB.ffffLO', 'O.bbbbbBB.fffLO', 'Offfffffffff.LO', '.Offf.bB.fffLO.', '..OfffffffLLO..', '...OOfffLLOO...', '.....OOLOO.....', '.......O.......'];
export function chimneypiece(P, cx0, cw, y0) {
  const b = P.back, hx = cx0 + cw / 2, D = (x, y) => archD(x, y, hx, y0, 54, 58, 0.6), spr = y0 - 26;
  dressed(b, cx0 + 2, y0 - 78, cw - 4, 78, S, { bh: 13, bw: 24, base: 4, seed: 54, gy: y0 });
  for (const s of [-1, 1]) { const ex = hx + s * 32, ey = y0 - 67, lobes = [[0, -2.6], [-2.4, 1.6], [2.4, 1.6]], inn = (x, y) => lobes.some(([a, c]) => Math.hypot(x + 0.5 - ex - a, y + 0.5 - ey - c) < 2.5);
    for (let y = ey - 7; y < ey + 7; y++) for (let x = ex - 7; x < ex + 7; x++) { const r = Math.hypot(x + 0.5 - ex, y + 0.5 - ey); if (inn(x, y)) b.px(x, y, S[inn(x, y - 1) && inn(x + 1, y) ? 2 : 1]); else if (r < 6.4) b.px(x, y, S[inn(x, y - 1) ? 6 : r > 5.4 ? (y < ey || x > ex ? 6 : 3) : 4]); } }
  for (let y = y0 - 72; y < y0; y++) for (let x = hx - 40; x < hx + 40; x++) { const d = D(x, y); if (d > 9.5) continue;
    if (d <= 0) b.px(x, y, F.black[y > y0 - 6 ? 2 : 0]);
    else if (d <= 6) b.px(x, y, S[d > 5 ? 6 : d < 1.2 ? 2 : Math.floor(Math.atan2(y0 - 20 - y, x - hx) * 4 + 30) % 2 ? 5 : 4]);
    else if (y < spr + 3) b.px(x, y, S[d <= 7 ? 2 : d > 8.5 ? 6 : 5]); }
  for (const sx of [hx - 39, hx + 34]) { rect(b, sx, spr + 3, 5, 6, S[5]); rect(b, sx, spr + 3, 5, 1, S[7]); rect(b, sx, spr + 8, 5, 1, S[2]); rect(b, sx + 1, spr + 5, 3, 2, S[3]); }
  // the jamb shafts: a cap under the stop, a base on the plinth
  for (const sx of [cx0 + 4, cx0 + cw - 9]) { for (let y = spr + 9; y < y0 - 8; y++) for (let k = 0; k < 5; k++) b.px(sx + k, y, S[[2, 4, 5, 6, 3][k]]);
    for (const [yy, hh] of [[spr + 9, 4], [y0 - 12, 4]]) { rect(b, sx - 1, yy, 7, hh, S[5]); rect(b, sx - 1, yy, 7, 1, S[7]); rect(b, sx - 1, yy + hh - 1, 7, 1, S[2]); rect(b, sx + 5, yy + 1, 1, hh - 2, S[6]); }
    rect(b, sx - 2, y0 - 8, 9, 8, S[4]); rect(b, sx - 2, y0 - 8, 9, 1, S[6]); rect(b, sx + 6, y0 - 7, 1, 7, S[5]); rect(b, sx - 2, y0 - 7, 1, 7, S[2]); }
  // the frieze: quatrefoils sunk in a band, lit along their sills
  { const fy = y0 - 88, quat = (x, y) => { const u = ((x - cx0 - 3) % 12) - 5.5, v = y - fy - 4.5; return [[2, 0], [-2, 0], [0, 2], [0, -2]].some(([a, c]) => Math.hypot(u + 0.5 - a - 0.5, v + 0.5 - c - 0.5) < 2.1); };
    for (let x = cx0 + 1; x < cx0 + cw - 1; x++) for (let j = 0; j < 10; j++) { const y = fy + j, q = j > 0 && j < 9 && quat(x, y); b.px(x, y, S[j === 0 ? 6 : j === 9 ? 2 : q ? (quat(x, y - 1) && quat(x + 1, y) ? 2 : 1) : j > 1 && quat(x, y - 1) ? 6 : 4]); }
    b.blit(grid(SHIELD, { O: S[2], f: S[4], L: S[6], '.': S[3], b: S[6], B: S[7] }), hx - 7, fy - 2); }
  // the shelf: a slab on a cove, lit along its nosing
  for (const [dx, yy, c] of [[7, y0 - 96, 7], [7, y0 - 95, 6], [7, y0 - 94, 5], [6, y0 - 93, 3], [4, y0 - 92, 5], [3, y0 - 91, 4], [2, y0 - 90, 3], [1, y0 - 89, 2]]) rect(b, cx0 - dx, yy, cw + dx * 2, 1, S[c]);
  for (let x = cx0 - 7; x < cx0 + cw + 7; x += 23) rect(b, x + 22, y0 - 95, 1, 2, S[4]);
  // chipped arrises, and the soot the fire has left over the crown
  rect(b, cx0 + 2, y0 - 31, 2, 3, S[2]); rect(b, cx0 + cw - 4, y0 - 52, 2, 4, S[2]); rect(b, hx + 28, y0 - 3, 3, 3, S[2]);
  soot(P.lm, hx - 2, y0 - 64, 1);
  // Iron basket and logs. The live fire is drawn by src/hearths.js, under the fender and the firedogs.
  for (let k = -18; k < 18; k++) { b.px(hx + k, y0 - 9, IR[3]); if ((k + 18) % 6 === 0) for (let j = 0; j < 9; j++) b.px(hx + k, y0 - 9 + j, IR[2]); }
  for (const [lx, ly, lw] of [[-16, 13, 22], [-4, 12, 20], [-9, 17, 18]]) for (let k = 0; k < lw; k++) for (let j = 0; j < 5; j++) b.px(hx + lx + k, y0 - ly + j, j === 0 ? A.ember[3] : k === lw - 1 ? W[4] : E.bark[j === 4 ? 1 : 2]);
  fender(P.tiles, hx, y0);
}
// the hearthstone: a slab let into the boards before the fire (laid after the floor is painted)
export function hearthstone(t, x0, x1, y0) { for (let x = x0; x < x1; x++) { const jt = (x - x0) % 31 === 30 || x === x0 || x === x1 - 1; for (let j = 0; j < 6; j++) t.px(x, y0 + j, S[jt ? (j === 0 ? 3 : 1) : j === 0 ? 6 : j === 1 ? 5 : j === 5 ? 2 : 4]); } }
// a candlestick in silver with a lit candle: a foot, a knop, a pan. The flame is the game's (P.lights).
export function candlestick(P, x, yb, h = 14, img = P.back) {
  const SV = A.silver; rect(img, x - 3, yb - 2, 7, 2, SV[2]); rect(img, x - 3, yb - 2, 7, 1, SV[4]); rect(img, x - 1, yb - 4, 3, 2, SV[2]); rect(img, x, yb - h + 2, 1, h - 6, SV[2]); rect(img, x + 1, yb - h + 2, 1, h - 6, SV[4]);
  rect(img, x - 1, yb - Math.round(h * 0.55), 3, 2, SV[3]); rect(img, x + 1, yb - Math.round(h * 0.55), 1, 1, SV[4]); rect(img, x - 2, yb - h + 1, 5, 1, SV[4]); rect(img, x - 1, yb - h + 2, 3, 1, SV[1]);
  rect(img, x, yb - h - 6, 2, 7, E.wax[1]); rect(img, x + 1, yb - h - 6, 1, 7, E.wax[2]); rect(img, x - 1, yb - h - 2, 1, 3, E.wax[1]);
  P.lights.push({ x: x + 1, y: yb - h - 14 }); glow(P, x + 1.5, yb - h - 10, [[10, 2], [24, 1]], 1);
}
// a clock for the mantel: a brass dial in an oak case under a little pediment
export function mantelClock(img, x, yb) { rect(img, x, yb - 11, 11, 11, W[3]); rect(img, x, yb - 11, 11, 1, W[5]); rect(img, x + 10, yb - 10, 1, 10, W[4]); rect(img, x, yb - 10, 1, 10, W[1]); rect(img, x - 1, yb - 2, 13, 2, BZ[4]); rect(img, x - 1, yb - 2, 13, 1, BZ[5]);
  for (let j = 0; j < 3; j++) rect(img, x + 3 - j, yb - 14 + j, 5 + j * 2, 1, W[j === 0 ? 5 : 3]);
  img.ellipse(x + 5.5, yb - 6.5, 3.5, 3.5, (xx, yy, u, v) => (Math.hypot(u, v) > 0.75 ? BZ[5] : PL[4])); rect(img, x + 5, yb - 8, 1, 3, F.black[0]); rect(img, x + 5, yb - 6, 3, 1, F.black[0]); }
// a rug seen edge on: it lies in the floor's top rows and never stands proud of the line he walks on
export function rug(img, x0, x1, y0) {
  for (let x = x0; x < x1; x++) { const k = x - x0, end = k < 3 || x >= x1 - 3, bord = k < 9 || x >= x1 - 9, u = k % 12;
    img.px(x, y0, end ? PL[3] : bord ? IN[3] : u < 2 ? BZ[5] : CR[4]); img.px(x, y0 + 1, end ? PL[2] : bord ? IN[2] : u < 2 ? BZ[4] : CR[3]); img.px(x, y0 + 2, end ? PL[1] : bord ? IN[1] : CR[1]); }
}
// a cobweb in a corner no broom reaches: (x, y) is the corner, sx the side it spreads to
export function cobweb(img, x, y, sx = -1) {
  for (const [dx, dy] of [[9, 1], [8, 5], [4, 8], [1, 10]]) for (let i = 1; i <= 10; i++) { const px = x + sx * Math.round((dx * i) / 10), py = y + Math.round((dy * i) / 10); if (i % 3) img.px(px, py, S[4]); }
  for (const r of [4, 8]) for (let a = 0; a <= 6; a++) { const t = (a / 6) * (Math.PI / 2); img.px(x + sx * Math.round(r * Math.cos(t) * 0.95), y + Math.round(r * Math.sin(t) * 0.9), S[3]); }
}
