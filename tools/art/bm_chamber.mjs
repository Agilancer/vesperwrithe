// The Tolling Bell's great chamber, where Lord Straker wakes: a gentleman's rooms. Oak wainscot under damask, books, a
// carved chimneypiece, a tester bed, pictures in gilt, drapes. Everything is measured against a 62 px man and lit from
// the upper right, in hard bands (tools/art/bm_kit.mjs). Set out by hand in paintLodge (tools/art/bellmourn.mjs).
import { Img, grid } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H } from './palette.mjs';
import { idx } from './env.mjs';
import { S, W, PL, CL, GL, IR, SKY, h2, rect, line, glow } from './bm_kit.mjs';

const BZ = E.bronze, IN = F.indigo, CR = A.crimson, LE = H.leather;
// cloth hangs in fixed folds: a tone for each column
const FOLD = [0, 1, 1, 0, -1, 0, 1, 0, 0, -1, 0, 1, 1, 0, -1, 0];

// ---------------------------------------------------------------- the walls
// a raised and fielded panel: the sunk margin's head and east side in shade, its sill and west side lit; the field
// stands proud inside it, its head and east arris lit
export function panel(img, x, y, w, h, i = 1, seed = 0) {
  rect(img, x, y, w, h, idx(W, i - 1)); rect(img, x, y + h - 1, w, 1, idx(W, i + 1)); rect(img, x, y + 1, 1, h - 1, idx(W, i + 1));
  rect(img, x + 2, y + 2, w - 4, h - 4, idx(W, i)); rect(img, x + 2, y + 2, w - 4, 1, idx(W, i + 1)); rect(img, x + w - 3, y + 2, 1, h - 4, idx(W, i + 1));
}
// oak panelling: stiles and rails round a row of panels
export function wainscot(img, x, y, w, h, o = {}) {
  const i = o.i ?? 1, st = o.st ?? 5, n = Math.max(1, Math.round((w - st) / ((o.pw ?? 38) + st))), cw = (w - st) / n;
  rect(img, x, y, w, h, idx(W, i));
  for (let k = 0; k < n; k++) { const px = Math.round(x + st + k * cw), pe = Math.round(x + (k + 1) * cw); panel(img, px, y + st, pe - px, h - 2 * st, i, x * 7 + k * 13 + y); }
}
// a moulded rail along a wall (a dado, a string, a skirting): a lit nosing, the shade under it
export function moulding(img, x, y, w, h = 4, i = 2) {
  for (let j = 0; j < h; j++) rect(img, x, y + j, w, 1, idx(W, j === 0 ? i + 1 : j === h - 1 ? i - 2 : j === 1 ? i : i - 1));
}
// a cornice under the ceiling: a shaded cove, a row of dentils, a lit bead
export function cornice(img, x, y, w) {
  rect(img, x, y, w, 5, W[1]); rect(img, x, y + 4, w, 1, W[3]);
  for (let k = 0; k < w; k++) for (let j = 0; j < 4; j++) img.px(x + k, y + 5 + j, W[((x + k) % 8) < 4 ? 2 : 0]);
  for (let k = 0; k < w; k++) if (((x + k) % 8) === 3) rect(img, x + k, y + 5, 1, 4, W[3]);
  rect(img, x, y + 9, w, 1, W[1]); rect(img, x, y + 10, w, 1, W[3]); rect(img, x, y + 11, w, 2, W[1]); rect(img, x, y + 13, w, 1, W[0]);
}
// damask: a woven lozenge a step under its ground, in a half-drop repeat
const DMK = ['...xx...', '..xxxx..', '.xxxxxx.', 'xxx..xxx', 'xxx..xxx', '.xxxxxx.', '..xxxx..', '...xx...', '...xx...', '..xxxx..'];
export function damask(img, x, y, w, h, R = CR, b = 1) {
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const X = x + k, Y = y + j, row = Math.floor(Y / 12), u = (X + (row & 1) * 8) % 16, v = Y % 12;
    img.px(X, Y, idx(R, v < 10 && u < 8 && DMK[v][u] === 'x' ? b - 1 : b)); }
}
// a fluted pilaster on its plinth, a moulded cap
export function pilaster(img, x, y, w, h) {
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, y + j, W[k === w - 1 ? 3 : k === 0 ? 1 : (k % 3) === 1 ? 1 : 2]);
  for (const [yy, hh] of [[y, 5], [y + h - 9, 9]]) { rect(img, x - 1, yy, w + 2, hh, W[2]); rect(img, x - 1, yy, w + 2, 1, W[3]); rect(img, x - 1, yy + hh - 1, w + 2, 1, W[1]); rect(img, x + w, yy + 1, 1, hh - 2, W[3]); }
}

// ---------------------------------------------------------------- books
const SPINES = [CR, IN, A.jade, F.ochre, LE, CL, F.cream, F.teal, A.plum];
// a bookcase: a carcase with its cornice and plinth, shelves of books (each a spine: its west edge shaded, a band of
// gilt on some), here and there a few lying flat
export function bookcase(img, x, yTop, w, yBot, seed = 0) {
  const clear = 18, plinth = 7, n = Math.floor((yBot - yTop - plinth - 7) / (clear + 2)), top = yBot - plinth - n * (clear + 2);
  rect(img, x, yTop, w, yBot - yTop, W[1]); rect(img, x + 3, top, w - 6, yBot - plinth - top, F.black[0]);
  for (let k = 0; k < n; k++) { const ys = yBot - plinth - k * (clear + 2) - 2;   // the board's top row
    rect(img, x + 3, ys, w - 6, 1, W[3]); rect(img, x + 3, ys + 1, w - 6, 1, W[1]);
    let bx = x + 4 + Math.floor(h2(k, 0, seed) * 2);
    while (bx < x + w - 6) { const r = h2(bx, k, seed + 1), room = x + w - 4 - bx;
      if (r > 0.86 && room > 14) {   // three lying flat, and the air over them
        for (let q = 0; q < 3; q++) { const R = SPINES[Math.floor(h2(bx, k * 7 + q, seed + 6) * SPINES.length)], lw = 11 - q; rect(img, bx, ys - 3 - q * 3, lw, 3, idx(R, 2)); rect(img, bx, ys - 3 - q * 3, lw, 1, idx(R, 3)); rect(img, bx, ys - 1 - q * 3, lw, 1, idx(R, 1)); rect(img, bx + lw - 2, ys - 2 - q * 3, 1, 1, BZ[4]); }
        bx += 14; continue; }
      const bw = Math.min(room, 2 + Math.floor(h2(bx, k, seed + 2) * 3.6)), bh = clear - 2 - Math.floor(h2(bx, k, seed + 3) * 6), R = SPINES[Math.floor(h2(bx, k, seed + 4) * SPINES.length)], t = h2(bx, k, seed + 5) > 0.55 ? 2 : 1;
      rect(img, bx, ys - bh, bw, bh, idx(R, t)); rect(img, bx, ys - bh, 1, bh, idx(R, t - 1)); if (bw >= 4) rect(img, bx + bw - 1, ys - bh, 1, bh, idx(R, t + 1));
      if (bw >= 3 && h2(bx, k, seed + 7) > 0.45) { rect(img, bx + 1, ys - bh + 2, bw - 1, 1, BZ[4]); if (bh > 13) rect(img, bx + 1, ys - 4, bw - 1, 1, BZ[4]); }
      bx += bw; } }
  // the carcase's stiles (the east one lit), its frieze and cornice, its plinth
  rect(img, x, yTop, 3, yBot - yTop, W[2]); rect(img, x, yTop, 1, yBot - yTop, W[1]); rect(img, x + w - 3, yTop, 3, yBot - yTop, W[2]); rect(img, x + w - 1, yTop, 1, yBot - yTop, W[3]);
  rect(img, x, yTop, w, top - yTop, W[2]); rect(img, x - 1, yTop, w + 2, 2, W[3]); rect(img, x - 1, yTop, w + 2, 1, W[4]); rect(img, x, top - 1, w, 1, W[0]);
  for (let k = 6; k < w - 8; k += 12) rect(img, x + k, yTop + 3, 6, Math.max(1, top - yTop - 5), W[1]);
  rect(img, x, yBot - plinth, w, plinth, W[2]); rect(img, x, yBot - plinth, w, 1, W[3]); rect(img, x, yBot - 1, w, 1, W[0]);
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
// a window with the night in it: leaded lights between a mullion and a transom, an oak architrave, a sill; o.moon
// puts the moon in its upper pane, o.roofs the town's roofs along its foot
export function chamberWindow(img, x, y, w, h, o = {}) {
  rect(img, x - 5, y - 5, w + 10, h + 10, W[1]); rect(img, x - 5, y - 5, w + 10, 1, W[3]); rect(img, x + w + 4, y - 4, 1, h + 9, W[3]); rect(img, x - 2, y - 2, w + 4, h + 4, W[0]);
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, y + j, SKY[j > h - 16 ? 5 : j > h - 40 ? 4 : 3]);
  if (o.moon) img.ellipse(x + o.moon[0], y + o.moon[1], 9, 9, (xx, yy, u, v) => E.moon[u - v > 0.2 ? 3 : u - v > -0.7 ? 2 : 1]);
  for (const [cx, cy, len] of o.clouds || []) { rect(img, x + cx, y + cy, len, 2, E.cloud[3]); rect(img, x + cx + 2, y + cy - 1, len - 5, 1, E.cloud[4]); }
  // the roofs across the street, and a tower over them
  if (o.roofs) { for (let j = h - 14; j < h; j++) for (let k = 0; k < w; k++) { const rf = h - 14 + Math.abs(((k + o.roofs) % 22) - 11) * 0.7; if (j > rf) img.px(x + k, y + j, SKY[j < rf + 2 ? 3 : 1]); }
    if (o.tower) { const tx = x + o.tower; rect(img, tx, y + h - 40, 8, 40, SKY[1]); rect(img, tx + 7, y + h - 40, 1, 30, SKY[3]); for (let j = 0; j < 14; j++) { const hw = Math.ceil((j + 1) * 0.3); rect(img, tx + 4 - hw, y + h - 41 - (13 - j), hw * 2, 1, SKY[1]); img.px(tx + 3 + hw, y + h - 41 - (13 - j), SKY[3]); } rect(img, tx - 1, y + h - 41, 10, 2, SKY[1]); rect(img, tx + 3, y + h - 34, 2, 5, E.bronze[3]); } }
  const tr = Math.round(h * 0.34);
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { if (k === (w >> 1) || k === (w >> 1) - 1 || j === tr || j === tr + 1) img.px(x + k, y + j, W[0]); else if (k % 7 === 6 || j % 8 === 7) { const c = img.get(x + k, y + j); if (SKY.includes(c)) img.px(x + k, y + j, SKY[1]); } }
  // the head's shade down the top of the glass, the sill with its lit nosing
  rect(img, x, y, w, 2, SKY[1]);
  rect(img, x - 8, y + h + 5, w + 16, 4, W[2]); rect(img, x - 8, y + h + 5, w + 16, 1, W[4]); rect(img, x - 8, y + h + 8, w + 16, 1, W[0]);
}

// ---------------------------------------------------------------- pictures
export function giltFrame(img, x, y, w, h) {
  rect(img, x, y, w, h, BZ[3]); rect(img, x, y, w, 1, BZ[5]); rect(img, x + w - 1, y, 1, h, BZ[5]); rect(img, x, y + h - 1, w, 1, BZ[2]); rect(img, x, y + 1, 1, h - 1, BZ[2]);
  rect(img, x + 1, y + 1, w - 2, 1, BZ[4]); rect(img, x + w - 2, y + 1, 1, h - 2, BZ[4]);
  rect(img, x + 3, y + 3, w - 6, h - 6, BZ[1]);                                            // the sight edge, in shade
  for (const [cx, cy] of [[x, y], [x + w - 3, y], [x, y + h - 3], [x + w - 3, y + h - 3]]) { rect(img, cx, cy, 3, 3, BZ[4]); rect(img, cx + 1, cy, 2, 2, BZ[cy === y && cx !== x ? 6 : 5]); }
}
// Castle Velscour on its crag by night, the bell tower over the rest: where he is going
export function castleView(img, x, y, w, h) {
  giltFrame(img, x, y, w, h); const cx0 = x + 4, cy0 = y + 4, cw = w - 8, ch = h - 8;
  for (let j = 0; j < ch; j++) for (let k = 0; k < cw; k++) img.px(cx0 + k, cy0 + j, SKY[j < ch * 0.3 ? 3 : j < ch * 0.62 ? 4 : 5]);
  img.ellipse(cx0 + 13, cy0 + 9, 4, 4, (xx, yy, u, v) => E.moon[u - v > 0.1 ? 2 : 1]);
  for (const [k, j, len] of [[4, 15, 16], [26, 7, 12], [cw - 22, 18, 14]]) { rect(img, cx0 + k, cy0 + j, len, 2, E.cloud[3]); rect(img, cx0 + k + 2, cy0 + j - 1, len - 5, 1, E.cloud[4]); }
  // far hills, then the crag climbing to the east with the castle on it
  for (let k = 0; k < cw; k++) { const far = ch - 10 - Math.round(3 * Math.sin(k / 9) + 2 * Math.sin(k / 4 + 1)); for (let j = far; j < ch; j++) img.px(cx0 + k, cy0 + j, SKY[j === far ? 3 : 2]);
    const u = k / cw, crag = Math.round(ch - 4 - Math.max(0, u - 0.3) * ch * 0.62 - (u > 0.5 && u < 0.86 ? 3 : 0)); for (let j = crag; j < ch; j++) img.px(cx0 + k, cy0 + j, j === crag ? S[3] : j < crag + 4 && (k + j) % 5 < 2 ? S[2] : S[1]); }
  const base = cy0 + Math.round(ch * 0.56);
  for (const [k, tw, th, cap] of [[0.5, 6, 9, 0], [0.59, 9, 6, 0], [0.7, 6, 20, 7], [0.79, 8, 8, 0]]) { const tx = cx0 + Math.round(cw * k); rect(img, tx, base - th, tw, th + 6, S[1]); rect(img, tx + tw - 1, base - th, 1, th + 4, S[3]);
    if (cap) for (let j = 0; j < cap; j++) { const hw = Math.ceil((j + 1) * 0.5); rect(img, tx + tw / 2 - hw, base - th - 1 - (cap - 1 - j), hw * 2, 1, S[1]); img.px(tx + tw / 2 + hw - 1, base - th - 1 - (cap - 1 - j), S[3]); }
    else for (let q = 0; q < tw; q += 3) rect(img, tx + q, base - th - 2, 2, 2, S[1]);
    if (cap) { rect(img, tx + 2, base - th + 3, 2, 3, GL[3]); rect(img, tx + 2, base - 7, 2, 3, GL[2]); } }
  // the road winding up to it
  for (let k = 0; k < cw * 0.5; k++) { const yy = ch - 3 - Math.round(k * 0.12 + 1.5 * Math.sin(k / 5)); rect(img, cx0 + 4 + k, cy0 + yy, 1, 1, S[4]); }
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
  giltFrame(img, x, y, w, h); const cx0 = x + 4, cy0 = y + 4, cw = w - 8, ch = h - 8, mx = cx0 + (cw >> 1), C = H.coat, SK = H.skin;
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
// the tester bed, seen along its side: four posts, the tester and its valance, a curtain at the head and one tied to
// the foot post, pillows, the sheet turned down over a coverlet of gold damask that falls to the floor
export function testerBed(img, x, y0, len = 90) {
  const top = y0 - 92, G = F.ochre;
  // the head's hanging, behind the pillows
  for (let j = 0; j < 62; j++) for (let k = 0; k < 20; k++) img.px(x + 1 + k, y0 - 78 + j, idx(IN, 2 + FOLD[(k * 2 + 3) % FOLD.length] - (j < 3 ? 1 : 0)));
  rect(img, x + 1, y0 - 18, 20, 1, BZ[4]);
  // under the bed, its rail and feet
  rect(img, x, y0 - 9, len, 9, F.black[0]); rect(img, x, y0 - 16, len, 6, W[2]); rect(img, x, y0 - 16, len, 1, W[3]);
  // the mattress and the linen; two pillows
  rect(img, x + 1, y0 - 27, len - 2, 11, PL[2]); rect(img, x + 1, y0 - 27, len - 2, 1, PL[4]); rect(img, x + 1, y0 - 26, 26, 3, PL[3]);
  for (const [cx, cy, rx, ry] of [[x + 11, y0 - 37, 9, 5], [x + 14, y0 - 31, 12, 5]]) img.ellipse(cx, cy, rx, ry, (xx, yy, u, v) => PL[v < -0.45 || u - v > 0.9 ? 4 : v > 0.55 || u < -0.8 ? 2 : 3]);
  // the coverlet: its top on the bed, its fall down the near side to a gilt hem, a lozenge woven in it
  for (let k = 27; k < len - 1; k++) for (let j = 0; j < 21; j++) { const Y = y0 - 28 + j, u = (k + (Math.floor(j / 6) & 1) * 5) % 10, v = j % 6, loz = j > 3 && Math.abs(u - 4) + Math.abs(v - 2.5) < 2.6;
    img.px(x + k, Y, j === 0 ? G[4] : j === 1 ? G[3] : j === 20 ? BZ[5] : j === 19 ? G[1] : k === 27 ? G[1] : idx(G, loz ? 3 : 2)); }
  rect(img, x + 23, y0 - 28, 4, 12, PL[3]); rect(img, x + 23, y0 - 28, 4, 1, PL[4]); rect(img, x + 26, y0 - 27, 1, 11, PL[2]);   // the sheet turned down
  // the foot's curtain, tied to its post
  for (let j = 0; j < 64; j++) { const ww = j < 30 ? 9 - Math.round(j * 0.13) : 5 + Math.round((j - 30) * 0.1); for (let k = 0; k < ww; k++) img.px(x + len - 2 - k, y0 - 78 + j, idx(IN, 2 + FOLD[(k * 3 + 1) % FOLD.length] - (k === ww - 1 ? 1 : 0))); }
  rect(img, x + len - 7, y0 - 49, 6, 2, BZ[5]); rect(img, x + len - 7, y0 - 47, 2, 4, BZ[4]);
  // the posts: turned, a block at the rail, a foot
  for (const px of [x - 5, x + len - 1]) { for (let j = 0; j < 92; j++) { const Y = top + j, blk = j > 62 && j < 82, hw = blk ? 3 : (j % 22) > 17 ? 3 : 2; for (let k = -hw; k < hw; k++) img.px(px + 3 + k, Y, W[k === hw - 1 ? 4 : k === -hw ? 1 : blk ? 2 : 3]); }
    rect(img, px, y0 - 3, 6, 3, W[2]); rect(img, px, y0 - 3, 6, 1, W[4]); }
  // the tester: a moulded cornice, a valance cut in scallops with a gilt edge
  for (let j = 0; j < 12; j++) for (let k = -6; k < len + 6; k++) { const sc = 10 + (((k + 6) % 12) < 2 ? 0 : ((k + 6) % 12) < 4 || ((k + 6) % 12) > 9 ? 1 : 2); if (j >= sc) continue; img.px(x + k, top + 6 + j, j === sc - 1 ? BZ[4] : idx(IN, 2 + FOLD[(k + 60) % FOLD.length] - (j < 2 ? 1 : 0))); }
  rect(img, x - 8, top, len + 16, 6, W[2]); rect(img, x - 8, top, len + 16, 1, W[4]); rect(img, x - 8, top + 1, len + 16, 1, W[3]); rect(img, x - 8, top + 5, len + 16, 1, W[0]); rect(img, x + len + 7, top + 1, 1, 4, W[4]);
}
// a travelling trunk: leather, brass at the corners and the lock, two straps
export function trunk(img, x, y0, w = 36, h = 18) {
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) img.px(x + k, y0 - h + j, idx(LE, j === 0 ? 4 : j === h - 1 || k === 0 ? 1 : j === 5 ? 1 : k === w - 1 ? 4 : j < 5 ? 3 : 2));
  for (const k of [6, w - 9]) { rect(img, x + k, y0 - h, 3, h, LE[1]); rect(img, x + k + 2, y0 - h, 1, h, LE[3]); rect(img, x + k, y0 - h + 7, 3, 2, BZ[5]); }
  for (const [k, j] of [[0, 0], [w - 3, 0], [0, h - 3], [w - 3, h - 3]]) rect(img, x + k, y0 - h + j, 3, 3, BZ[j ? 3 : 5]);
  rect(img, x + (w >> 1) - 2, y0 - h + 4, 4, 5, BZ[5]); rect(img, x + (w >> 1) - 1, y0 - h + 6, 2, 2, F.black[0]);
}
// a wing chair in oxblood leather, seen from the side (side -1: it faces west). x is its west edge; 38 wide, 48 tall.
// A raked back, the wing standing forward of it at the head, a rolled arm, the cushion, brass nails along the rail.
export function wingChair(img, x, y0, side = -1) {
  const im = new Img(38, 48), L = LE;
  // the back, raked: its crown and its outer edge take the light
  im.poly([[27, 2], [34, 2], [35, 4], [33, 39], [24, 39], [26, 4]], (xx, yy) => L[yy < 4 ? 4 : 3]);
  for (let j = 4; j < 39; j++) { const xr = Math.round(34.4 - (j - 4) * 0.055); im.px(xr, j, L[4]); im.px(xr - 1, j, L[4]); }
  // the wing, standing forward of the back at the head: lit along its top, shaded where it turns under
  im.poly([[27, 4], [19, 5], [15, 9], [14, 15], [16, 20], [21, 24], [26, 24]], (xx, yy) => L[yy > 19 ? 2 : 3]);
  im.line(26, 4, 19, 5, L[4]); im.line(19, 5, 15, 9, L[4]); im.line(15, 10, 14, 15, L[4]); for (let j = 6; j < 24; j++) im.px(26, j, L[1]);
  // the arm and its roll, the seat's side under it, the cushion's lip, the rail and its nails, the feet
  rect(im, 8, 24, 19, 7, L[3]); rect(im, 8, 24, 19, 1, L[4]); rect(im, 8, 30, 19, 1, L[1]);
  im.ellipse(8, 27.5, 4.5, 4.5, (xx, yy, u, v) => L[v < -0.3 ? 4 : v > 0.55 ? 2 : 3]); rect(im, 7, 27, 2, 2, L[1]);
  rect(im, 7, 31, 20, 7, L[2]); im.ellipse(6.5, 34, 3.5, 3, (xx, yy, u, v) => L[v < -0.3 ? 4 : 3]);
  rect(im, 5, 38, 29, 3, L[1]); rect(im, 5, 38, 29, 1, L[2]); for (let k = 6; k < 34; k += 3) im.px(k, 39, BZ[5]);
  for (const [k, d] of [[6, -1], [30, 1]]) for (let j = 0; j < 7; j++) { const xo = k + (j > 4 ? d : 0); rect(im, xo, 41 + j, 3, 1, W[2]); im.px(xo + 2, 41 + j, W[4]); }
  im.outline(L[0]);
  img.blit(side < 0 ? im : im.flipX(), x, y0 - 48);
}
// a wine table on its pillar and three feet; a decanter and a glass on it
export function wineTable(img, x, y0, h = 27) {
  rect(img, x, y0 - h, 18, 2, W[3]); rect(img, x, y0 - h, 18, 1, W[5]); rect(img, x + 2, y0 - h + 2, 14, 1, W[1]);
  for (let j = 3; j < h - 5; j++) { const hw = (j > 8 && j < 14) ? 2 : 1; rect(img, x + 9 - hw, y0 - h + j, hw * 2, 1, W[2]); img.px(x + 8 + hw, y0 - h + j, W[4]); }
  for (let k = 0; k < 7; k++) { img.px(x + 8 - k, y0 - 5 + Math.round(k * 0.7), W[3]); img.px(x + 8 - k, y0 - 4 + Math.round(k * 0.7), W[1]); img.px(x + 9 + k, y0 - 5 + Math.round(k * 0.7), W[4]); img.px(x + 9 + k, y0 - 4 + Math.round(k * 0.7), W[2]); }
  decanter(img, x + 3, y0 - h); glass(img, x + 12, y0 - h);
}
export function decanter(img, x, yb, R = F.ochre) {
  rect(img, x, yb - 7, 6, 7, E.glass[1]); rect(img, x, yb - 5, 6, 5, R[3]); rect(img, x, yb - 5, 6, 1, R[4]); rect(img, x + 4, yb - 7, 1, 6, E.glass[5]); rect(img, x, yb - 7, 1, 7, E.glass[0]);
  rect(img, x + 2, yb - 11, 2, 4, E.glass[2]); rect(img, x + 3, yb - 11, 1, 4, E.glass[4]); rect(img, x + 1, yb - 13, 4, 2, E.glass[4]);
}
export function glass(img, x, yb) { rect(img, x, yb - 7, 4, 4, E.glass[2]); rect(img, x, yb - 6, 4, 2, CR[3]); rect(img, x + 3, yb - 7, 1, 4, E.glass[5]); rect(img, x + 1, yb - 3, 2, 2, E.glass[3]); rect(img, x, yb - 1, 4, 1, E.glass[4]); }
// a longcase clock: the hood with its dial and a brass ball, the waist with a glass on the pendulum, the plinth
export function longcase(img, x, y0, h = 88) {
  const top = y0 - h, w = 20;
  rect(img, x, y0 - 20, w, 20, W[2]); rect(img, x, y0 - 20, w, 1, W[4]); rect(img, x + w - 1, y0 - 19, 1, 19, W[3]); rect(img, x, y0 - 19, 1, 19, W[1]); rect(img, x - 1, y0 - 3, w + 2, 3, W[2]); rect(img, x - 1, y0 - 3, w + 2, 1, W[3]); panel(img, x + 4, y0 - 16, w - 8, 10, 2);
  rect(img, x + 3, top + 24, w - 6, h - 44, W[2]); rect(img, x + w - 4, top + 24, 1, h - 44, W[3]); rect(img, x + 3, top + 24, 1, h - 44, W[1]);
  rect(img, x + 6, top + 28, w - 12, h - 52, W[1]); rect(img, x + 6, top + 28, w - 12, 1, W[0]); rect(img, x + w - 7, top + 28, 1, h - 52, W[3]);
  img.ellipse(x + w / 2, top + 50, 3, 3, (xx, yy, u, v) => (Math.hypot(u, v) > 0.7 ? BZ[3] : E.glass[1])); rect(img, x + 9, top + 49, 2, 2, BZ[6]); rect(img, x + 10, top + 31, 1, 17, BZ[3]);
  rect(img, x, top + 4, w, 20, W[2]); rect(img, x, top + 4, 1, 20, W[1]); rect(img, x + w - 1, top + 4, 1, 20, W[3]); rect(img, x - 1, top + 22, w + 2, 2, W[3]); rect(img, x - 1, top + 23, w + 2, 1, W[1]);
  rect(img, x - 1, top + 2, w + 2, 3, W[3]); rect(img, x - 1, top + 2, w + 2, 1, W[5]); rect(img, x + 8, top - 2, 4, 4, BZ[5]); rect(img, x + 10, top - 2, 2, 2, BZ[6]); rect(img, x + 9, top + 1, 2, 1, BZ[3]);
  rect(img, x + 3, top + 6, w - 6, 15, BZ[3]);
  img.ellipse(x + w / 2, top + 13.5, 6, 6, (xx, yy, u, v) => (Math.hypot(u, v) > 0.82 ? BZ[5] : PL[u - v > 0.3 ? 4 : 3]));
  rect(img, x + 10, top + 9, 1, 5, F.black[0]); rect(img, x + 10, top + 13, 4, 1, F.black[0]);
}
// a globe in its brass meridian on a turned stand
export function globe(img, cx, y0, h = 48) {
  const r = 12, cy = y0 - h + r + 2;
  rect(img, cx - 1, cy + r, 2, h - 2 * r - 8, W[2]); rect(img, cx, cy + r, 1, h - 2 * r - 8, W[4]); rect(img, cx - 2, cy + r + 6, 4, 4, W[3]);
  for (let k = 0; k < 9; k++) { img.px(cx - 1 - k, y0 - 7 + Math.round(k * 0.75), W[3]); img.px(cx - 1 - k, y0 - 6 + Math.round(k * 0.75), W[1]); img.px(cx + k, y0 - 7 + Math.round(k * 0.75), W[4]); img.px(cx + k, y0 - 6 + Math.round(k * 0.75), W[2]); }
  rect(img, cx - 9, cy + r - 1, 18, 2, BZ[3]); rect(img, cx - 9, cy + r - 1, 18, 1, BZ[5]);
  img.ellipse(cx, cy, r, r, (xx, yy, u, v) => { const land = Math.sin(u * 4.2 + 1) + Math.cos(v * 3.4 - u * 2) > 0.75, lit = u - v > 0.55, dk = u - v < -0.7; return land ? F.ochre[lit ? 4 : dk ? 1 : 3] : F.teal[lit ? 4 : dk ? 1 : 2]; });
  img.ellipse(cx, cy, r + 2, r + 2, (xx, yy, u, v) => { const d = Math.hypot(u, v); return d > 0.86 && (u > 0.2 || v > 0.3 || u < -0.72) ? BZ[u - v > 0.2 ? 5 : 3] : 0; });
  rect(img, cx - 1, cy - r - 4, 2, 3, BZ[5]);
}
// a pedestal desk seen from its side: drawers to the floor at each end, the kneehole dark between; what he was at
// when he slept (a letter under its seal, the ink and the quill, books, a glass) lies on it
export function desk(img, x, y0, w = 64, h = 31) {
  rect(img, x + 2, y0 - h + 3, w - 4, h - 3, F.black[0]); rect(img, x + 22, y0 - h + 3, w - 44, 7, W[1]); rect(img, x + 22, y0 - h + 9, w - 44, 1, W[0]);
  for (const px of [x + 2, x + w - 22]) { rect(img, px, y0 - h + 3, 20, h - 3, W[2]); rect(img, px, y0 - h + 3, 1, h - 3, W[1]); rect(img, px + 19, y0 - h + 3, 1, h - 3, W[3]);
    for (let q = 0; q < 3; q++) { const dy = y0 - h + 5 + q * 8; rect(img, px + 2, dy, 16, 7, W[1]); rect(img, px + 3, dy + 1, 14, 5, W[2]); rect(img, px + 3, dy + 1, 14, 1, W[3]); rect(img, px + 8, dy + 3, 4, 1, BZ[5]); }
    rect(img, px - 1, y0 - 3, 22, 3, W[2]); rect(img, px - 1, y0 - 3, 22, 1, W[3]); }
  rect(img, x, y0 - h, w, 3, W[3]); rect(img, x, y0 - h, w, 1, W[5]); rect(img, x, y0 - h + 2, w, 1, W[1]); rect(img, x + w - 1, y0 - h, 1, 2, W[5]);
  const t = y0 - h;
  // books, one open on the others
  for (const [k, lw, R] of [[4, 14, CR], [5, 12, A.jade]]) { const q = R === CR ? 0 : 1; rect(img, x + k, t - 3 - q * 3, lw, 3, idx(R, 2)); rect(img, x + k, t - 3 - q * 3, lw, 1, idx(R, 3)); rect(img, x + k + lw - 1, t - 2 - q * 3, 1, 2, PL[3]); }
  // the letter and its seal, the inkwell and the quill
  rect(img, x + 24, t - 1, 13, 1, PL[4]); rect(img, x + 26, t - 2, 9, 1, PL[3]); rect(img, x + 33, t - 2, 2, 2, CR[3]);
  rect(img, x + 41, t - 4, 5, 4, IR[2]); rect(img, x + 41, t - 4, 5, 1, IR[4]); line(img, x + 44, t - 5, x + 50, t - 16, PL[4], 1); line(img, x + 45, t - 7, x + 51, t - 16, PL[3], 1); rect(img, x + 50, t - 17, 2, 2, PL[4]);
  glass(img, x + 55, t);
}
// a chair at a desk, from the side: a leather seat and back on turned legs (side -1 faces west)
const CHAIR = ['............kkkk', '...........kLllk', '...........kLllk', '...........kLllk', '...........kLllk', '...........kLllk', '...........kLllk', '...........kLllk', '...........kdddk', '............kwWk', '............kwWk', '............kwWk', '............kwWk', '.kkkkkkkkkkkkwWk', 'kLLLLLLLLLLLLlWk', 'kLllllllllllllWk', 'kddddddddddddwWk', '.kkkkkkkkkkkkwWk', '.kwwwwwwwwwwwwWk', '.kwWk.......kwWk', '.kwWk.......kwWk', '.kwWk.......kwWk', '.kwWk.......kwWk', '.kwWkkkkkkkkkwWk', '.kwWwwwwwwwwwwWk', '.kwWk.......kwWk', '.kwWk.......kwWk', '.kwWk.......kwWk', '.kwWk.......kwWk', '.kwWk.......kwWk', '.kwWk.......kwWk', '.kwWk.......kwWk', '.kwWk.......kwWk', '.kwWk.......kwWk'];
export function sideChair(img, x, y0, side = -1) { const im = grid(CHAIR, { k: W[0], w: W[2], W: W[4], L: LE[4], l: LE[3], d: LE[2] }); img.blit(side < 0 ? im : im.flipX(), x, y0 - CHAIR.length); }
// a chart of the Long Road in a plain oak frame: the coast, the road in red, a compass rose
export function chart(img, x, y, w, h) {
  rect(img, x, y, w, h, W[2]); rect(img, x, y, w, 1, W[4]); rect(img, x + w - 1, y, 1, h, W[4]); rect(img, x, y + h - 1, w, 1, W[1]); rect(img, x + 2, y + 2, w - 4, h - 4, F.cream[2]);
  for (let k = 2; k < w - 2; k++) { const c = Math.round(h * 0.34 + 4 * Math.sin(k / 7) + 2 * Math.sin(k / 3)); for (let j = 2; j < c; j++) img.px(x + k, y + j, F.cream[1]); img.px(x + k, y + c, F.cream[0]); }
  for (let k = 5; k < w - 8; k++) { const yy = Math.round(h * 0.68 - 4 * Math.sin(k / 9)); if (k % 6 < 4) rect(img, x + k, y + yy, 1, 1, CR[3]); }
  for (const k of [8, Math.round(w * 0.45), w - 12]) { const yy = Math.round(h * 0.68 - 4 * Math.sin(k / 9)); rect(img, x + k, y + yy - 2, 2, 2, F.black[1]); }
  rect(img, x + w - 12, y + h - 12, 5, 1, F.cream[0]); rect(img, x + w - 10, y + h - 14, 1, 5, F.cream[0]);
}
// a stand by the door with his travelling cloak and his hat on it, a stick against it
export function coatStand(img, x, y0, h = 76) {
  rect(img, x, y0 - h, 2, h, W[2]); rect(img, x + 1, y0 - h, 1, h, W[4]); rect(img, x - 1, y0 - h - 2, 4, 2, BZ[5]);
  for (let k = 0; k < 7; k++) { img.px(x - k, y0 - 6 + Math.round(k * 0.8), W[3]); img.px(x - k, y0 - 5 + Math.round(k * 0.8), W[1]); img.px(x + 1 + k, y0 - 6 + Math.round(k * 0.8), W[4]); img.px(x + 1 + k, y0 - 5 + Math.round(k * 0.8), W[2]); }
  for (const d of [-5, 5]) { rect(img, x + (d < 0 ? d : 2), y0 - h + 5, 5, 1, BZ[4]); rect(img, x + (d < 0 ? d : d + 1), y0 - h + 3, 1, 2, BZ[5]); }
  // the cloak, hung by its collar: it falls in three deep folds and widens to its hem; his scarf looped over it
  for (let j = 0; j < 54; j++) { const hw = 3 + Math.round(j * 0.13); for (let k = -hw; k <= hw; k++) { const u = (k + hw) / (2 * hw); img.px(x - 4 + k, y0 - h + 6 + j, idx(F.grey, k === hw ? 4 : k === -hw ? 0 : j > 51 ? 1 : (u > 0.3 && u < 0.38) || (u > 0.62 && u < 0.7) ? 1 : u > 0.7 ? 3 : 2)); } }
  rect(img, x - 8, y0 - h + 6, 8, 3, H.scarf[2]); rect(img, x - 8, y0 - h + 6, 8, 1, H.scarf[3]); rect(img, x - 7, y0 - h + 9, 2, 12, H.scarf[2]); rect(img, x - 6, y0 - h + 9, 1, 12, H.scarf[3]);
  // the hat on the other hook: a low crown and a wide brim
  rect(img, x + 3, y0 - h - 2, 9, 5, F.black[2]); rect(img, x + 3, y0 - h - 2, 9, 1, F.black[4]); rect(img, x + 1, y0 - h + 3, 14, 2, F.black[2]); rect(img, x + 1, y0 - h + 3, 14, 1, F.black[4]); rect(img, x + 3, y0 - h + 1, 9, 1, CR[2]);
}
// fire irons on their stand: a poker, the tongs, a shovel, brass at the handles
export function fireIrons(img, x, y0) {
  rect(img, x, y0 - 2, 11, 2, BZ[3]); rect(img, x, y0 - 2, 11, 1, BZ[5]); rect(img, x + 5, y0 - 34, 1, 32, BZ[3]); rect(img, x + 2, y0 - 30, 7, 1, BZ[4]); rect(img, x + 4, y0 - 37, 3, 3, BZ[5]);
  for (const [k, L] of [[2, 27], [8, 27]]) { rect(img, x + k, y0 - L - 2, 1, L, IR[4]); rect(img, x + k - 1, y0 - L - 4, 3, 3, BZ[5]); }
  rect(img, x + 7, y0 - 8, 3, 5, IR[3]);
}
// a brass sconce: a back plate, an arm, a candle in its pan. The flame is the game's (P.lights); its light a lamp's.
export function sconce(P, x, y, img = P.back) {
  rect(img, x - 6, y - 4, 3, 12, BZ[4]); rect(img, x - 4, y - 4, 1, 12, BZ[5]); rect(img, x - 6, y - 5, 3, 1, BZ[5]); rect(img, x - 6, y + 8, 3, 1, BZ[2]);
  rect(img, x - 3, y + 5, 3, 1, BZ[4]); rect(img, x - 1, y + 3, 1, 2, BZ[4]); rect(img, x - 2, y + 2, 5, 1, BZ[5]); rect(img, x - 1, y + 3, 3, 1, BZ[3]);
  rect(img, x, y - 5, 2, 7, E.wax[1]); rect(img, x + 1, y - 5, 1, 7, E.wax[2]);
  P.lights.push({ x: x + 1, y: y - 13 }); glow(P, x + 1.5, y - 9, [[13, 2], [30, 1]], 1);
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
// a clock for the mantel, and a vase
export function mantelClock(img, x, yb) { rect(img, x, yb - 11, 11, 11, W[3]); rect(img, x, yb - 11, 11, 1, W[5]); rect(img, x + 10, yb - 10, 1, 10, W[4]); rect(img, x - 1, yb - 2, 13, 2, BZ[4]); rect(img, x + 2, yb - 13, 7, 2, BZ[5]);
  img.ellipse(x + 5.5, yb - 6.5, 3.5, 3.5, (xx, yy, u, v) => (Math.hypot(u, v) > 0.75 ? BZ[5] : PL[4])); rect(img, x + 5, yb - 8, 1, 3, F.black[0]); rect(img, x + 5, yb - 6, 3, 1, F.black[0]); }
export function vase(img, x, yb, R = F.teal) { for (let j = 0; j < 11; j++) { const hw = j < 2 ? 2 : j < 4 ? 1 : j < 9 ? 3 : 2; for (let k = -hw; k < hw; k++) img.px(x + k, yb - 11 + j, idx(R, k === hw - 1 ? 5 : k === -hw ? 2 : 3)); } rect(img, x - 2, yb - 11, 4, 1, BZ[5]); rect(img, x - 2, yb - 6, 5, 1, BZ[4]); }
// a rug seen edge on: it lies in the floor's top rows and never stands proud of the line he walks on
export function rug(img, x0, x1, y0) {
  for (let x = x0; x < x1; x++) { const k = x - x0, end = k < 3 || x >= x1 - 3, bord = k < 9 || x >= x1 - 9, u = k % 12;
    img.px(x, y0, end ? PL[3] : bord ? IN[3] : u < 2 ? BZ[5] : CR[4]); img.px(x, y0 + 1, end ? PL[2] : bord ? IN[2] : u < 2 ? BZ[4] : CR[3]); img.px(x, y0 + 2, end ? PL[1] : bord ? IN[1] : CR[1]); }
}
