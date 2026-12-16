// The Tolling Bell's great chamber, where Lord Straker wakes: a gentleman's rooms in an old gothic house. Wall posts
// and arch braces, damask hangings over a bog-oak wainscot with a linenfold dado, windows in dressed stone with
// intersecting tracery (both look out on one town), a stone chimney breast and its chimneypiece, a tester bed,
// books, a brass corona, his writing table. Everything is measured against a 64 px man and lit from the upper right
// in hard bands (tools/art/bm_kit.mjs); it is set out by hand in paintLodge (tools/art/bellmourn.mjs). Painted to
// the owner's environmental art directive; two critics approved it (docs/HANDOFF.md).
import { Img, grid } from './px.mjs';
import { ENV as E, FOLK as F, ARMS as A, HERO as H } from './palette.mjs';
import { idx, archD } from './env.mjs';
import { S, W, PL, CL, GL, IR, SKY, h2, rect, line, dressed } from './bm_kit.mjs';

const BZ = E.bronze, IN = F.indigo, CR = A.crimson, LE = H.leather;
// cloth hangs in fixed folds: a tone for each column
const FOLD = [0, 1, 1, 0, -1, 0, 1, 0, 0, -1, 0, 1, 1, 0, -1, 0];

// ---------------------------------------------------------------- joinery
// A ground tone i of a ramp R, a step up where the light takes an arris, a step down in a sunk margin. The wainscot
// on the walls is old bog-dark oak (the bark ramp: umber going to violet), so the furniture, the posts and the stair
// in warm oak stand off it. Panels are pegged into their stiles and left clean.
// a raised and fielded panel: the sunk margin's head and east side in shade, its sill and west side lit; the field
// stands proud inside it, bevelled all round
export function panel(img, x, y, w, h, i = 1, seed = 0, R = W) {
  rect(img, x, y, w, h, idx(R, i - 1)); rect(img, x, y + h - 1, w, 1, idx(R, i + 1)); rect(img, x, y + 1, 1, h - 1, idx(R, i + 1));
  rect(img, x + 2, y + 2, w - 4, h - 4, idx(R, i)); rect(img, x + 2, y + 2, w - 4, 1, idx(R, i + 1)); rect(img, x + w - 3, y + 2, 1, h - 4, idx(R, i + 1));
  if (w > 9 && h > 9) { rect(img, x + 2, y + h - 3, w - 5, 1, idx(R, i - 1)); rect(img, x + 2, y + 3, 1, h - 6, idx(R, i - 1)); }
}
// a linenfold panel: the cloth carved in upright folds, each fold's east flank lit, their ends cut to points that step
// up and down along the head and the foot
export function linenfold(img, x, y, w, h, i = 1, R = W) {
  rect(img, x, y, w, h, idx(R, i - 1)); rect(img, x, y + h - 1, w, 1, idx(R, i + 1)); rect(img, x, y + 1, 1, h - 1, idx(R, i + 1));
  const n = Math.floor((w - 3) / 5), ox = x + 2 + ((w - 3 - n * 5) >> 1);
  for (let k = 0; k < n; k++) { const rx = ox + k * 5, lift = (k % 2) * 2;
    for (let j = 3 + lift; j < h - 3 - (2 - lift); j++) { const e = Math.min(j - 3 - lift, h - 4 - (2 - lift) - j);
      for (let c = 0; c < 4; c++) { if (e === 0 && (c === 0 || c === 3)) continue; img.px(rx + c, y + j, idx(R, c === 2 ? i + 1 : c === 3 ? i : e === 3 && c < 2 ? i - 1 : i)); } } }
}
// a row of panels between stiles, pegged top and bottom. o.kind 'linen': linenfold. o.pw: a panel's width, about.
export function panelRow(img, x, y, w, h, o = {}) {
  const i = o.i ?? 1, R = o.R || W, st = o.st ?? 5, n = Math.max(1, Math.round((w - st) / ((o.pw ?? 30) + st))), cw = (w - st) / n;
  rect(img, x, y, w, h, idx(R, i));
  for (let k = 0; k < n; k++) { const px = Math.round(x + st + k * cw), pe = Math.round(x + (k + 1) * cw), seed = x * 7 + k * 13 + y;
    if (o.kind === 'linen') linenfold(img, px, y + 3, pe - px, h - 6, i, R); else panel(img, px, y + 3, pe - px, h - 6, i, seed, R);
    for (const py of [y + 1, y + h - 2]) rect(img, px - 3, py, 2, 1, idx(R, i - 1)); }
}
// a moulded rail along a wall (a dado, a string, a skirting): a lit nosing, the shade under it
export function moulding(img, x, y, w, h = 4, i = 2, R = W) {
  for (let j = 0; j < h; j++) rect(img, x, y + j, w, 1, idx(R, j === 0 ? i + 1 : j === h - 1 ? i - 2 : j === 1 ? i : i - 1));
}
// a carved band: lozenges cut in the solid, a boss in each, the ground sunk between them
const LOZ = ['.....xx.....', '...xxXXxx...', '.xxXX..XXxx.', 'xXX..xx..XXx', '.xxXX..XXxx.', '...xxXXxx...', '.....xx.....'];
export function lozengeBand(img, x, y, w, i = 2, R = W) {
  rect(img, x, y, w, 9, idx(R, i - 2)); rect(img, x, y, w, 1, idx(R, i - 1)); rect(img, x, y + 8, w, 1, idx(R, i));
  for (let k = 0; k < w; k++) for (let j = 0; j < 7; j++) { const ch = LOZ[j][(x + k) % 12]; if (ch !== '.') img.px(x + k, y + 1 + j, idx(R, ch === 'X' ? i + 1 : i)); }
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
// Damask hangings for one bay of wall: a lozenge medallion a step under its ground, in a half-drop repeat of 24
// set out from the bay's middle (cx), so the cloth is cut to the bay and no medallion is cut by its edges. A braid
// closes it at the head and the foot. It is the wall's quiet: the pattern shows where the light finds it.
const MEDAL = ['.....xx.....', '....xxxx....', '...xx..xx...', '..xx.xx.xx..', '.xx.xxxx.xx.', 'xx.xxxxxx.xx', 'xx.xxxxxx.xx', '.xx.xxxx.xx.', '..xx.xx.xx..', '...xx..xx...', '....xxxx....', '.....xx.....'];
export function damask(P, img, x0, y0, x1, y1, cx, R = CR, b = 1) {
  rect(img, x0, y0, x1 - x0, y1 - y0, idx(R, b));
  const rows = Math.floor((y1 - y0 - 12) / 12), ys = y0 + 6 + ((y1 - y0 - 12 - rows * 12) >> 1);
  (P.dmk ||= []).push({ x0, y0: y0 + 3, x1, y1: y1 - 3, cx: Math.round(cx), cy: ys + 6, set: new Set(R) });
  for (let r = 0; r < rows; r++) for (let i = -20; i <= 20; i++) { const mx = Math.round(cx) + i * 24 + (r & 1 ? 12 : 0) - 6, my = ys + r * 12; if (mx < x0 + 3 || mx + 12 > x1 - 3) continue;
    MEDAL.forEach((row, j) => { for (let k = 0; k < 12; k++) if (row[k] === 'x') img.px(mx + k, my + j, idx(R, b - 1)); }); }
  for (const yy of [y0, y1 - 3]) for (let x = x0; x < x1; x++) { img.px(x, yy, idx(R, b - 1)); img.px(x, yy + 1, (x - x0) % 4 === 3 ? idx(R, b - 1) : BZ[2]); img.px(x, yy + 2, idx(R, b - 1)); }
}

// ---------------------------------------------------------------- books
// three families of binding: oxblood and wine, calf and vellum, and a few in blue
const SPINES = [CR, LE, LE, CL, CL, F.cream, F.ochre, IN, A.plum];
// what a reading man keeps among his books: each a small grid, standing on the shelf
const THINGS = {
  skull: [['.bbbbb.', 'bBBBBBb', 'bBBBBBb', 'boobooB', 'boobooB', 'bbBoBBb', '.bbBBb.', '.b.b.b.'], () => ({ b: PL[2], B: PL[3], o: F.black[0] })],
  glass: [['xXXXx', 'x.g.X', '.gsG.', '..s..', '.gsG.', 'xssGX', 'xXXXx'], () => ({ x: BZ[3], X: BZ[5], g: F.cream[1], G: F.cream[2], s: F.cream[4] })],
  bust: [['..sss..', '.sssSs.', '.sdsSs.', '.sssSs.', '..ssS..', '.sssSs.', 'sssssSs', 'sdsssSs', '.sssSs.', '.ppppP.', 'ppppppP'], () => ({ s: S[5], S: S[6], d: S[3], p: S[4], P: S[5] })],
  casket: [['.xxxxxxxx.', 'xXXXXXXXXx', 'xwwwggwwwx', 'xwwwggwwwx', 'xddddddddx'], () => ({ x: W[2], X: W[4], w: W[3], d: W[1], g: BZ[5] })],
  sphere: [['...xXx...', '..x.g.X..', '.x..g..X.', 'xgggGgggX', '.x..g..X.', '..x.g.X..', '...xXx...', '....x....', '..xxXxx..'], () => ({ x: BZ[3], X: BZ[5], g: BZ[4], G: BZ[6] })],
  scrolls: [['.pP..pP...', 'pppPpppP..', 'pppPpppPpP', 'dddddddddd'], () => ({ p: F.cream[3], P: F.cream[4], d: F.cream[1] })],
  candle: [['..w..', '..w..', '..w..', '.xXx.', '..x..', '..X..', '.xXx.'], () => ({ w: E.wax[1], x: BZ[3], X: BZ[5] })],
};
// A bookcase: its plinth, its shelves (folios at the foot, the small books at the top), a shallow arch cut in its
// head board. Each book is a spine: its west edge shaded, gilt bands on some, a label on the broad ones; some lie
// flat, one leans where a row runs out. things: [[shelf from the foot, name, x within the shelf]].
export function bookcase(img, x, yTop, w, yBot, seed = 0, things = []) {
  const plinth = 8, CLEAR = [17, 16, 15, 15, 14, 14, 14, 14, 14, 14], boards = []; let ys = yBot - plinth - 2;
  for (let k = 0; ys - CLEAR[Math.min(k, 9)] > yTop + 10; k++) { boards.push([ys, CLEAR[Math.min(k, 9)]]); ys -= CLEAR[Math.min(k, 9)] + 2; }
  const top = ys + 2; rect(img, x, yTop, w, yBot - yTop, W[1]); rect(img, x + 3, top, w - 6, yBot - plinth - top, F.black[0]);
  boards.forEach(([by, clear], k) => { rect(img, x + 3, by, w - 6, 1, W[3]); rect(img, x + 3, by + 1, w - 6, 1, W[1]); rect(img, x + 3, by - clear, w - 6, 2, F.black[1]);
    const cls = clear > 16 ? 2 : clear > 14 ? 1 : 0, th = things.find((q) => q[0] === k); let bx = x + 4 + Math.floor(h2(k, 0, seed) * 2), last = null;
    while (bx < x + w - 6) { const r = h2(bx, k, seed + 1), room = x + w - 4 - bx;
      if (r > 0.8 && r <= 0.86 && room > 12) { bx += 5 + Math.floor(h2(bx, k, seed + 11) * 7); last = null; continue; }   // a gap: the dark of the case
      if (th && bx >= x + 3 + th[2] - 1) { const [rows, pal] = THINGS[th[1]], im = grid(rows, pal()); img.blit(im, bx + 2, by - rows.length); bx += rows[0].length + 4; th[2] = 1e6; last = null; continue; }
      if ((r > 0.88 || (k === 0 && r > 0.5)) && room > 15) {   // some lying flat (two to five of them, squared to one end or the other), and the air over them
        const nq = Math.min(Math.floor((clear - 2) / 3), 2 + Math.floor(h2(bx, k, seed + 12) * 4)), west = h2(bx, k, seed + 13) > 0.5;
        for (let q = 0; q < nq; q++) { const R = SPINES[Math.floor(h2(bx, k * 7 + q, seed + 6) * SPINES.length)], lw0 = 12 - Math.floor(h2(bx + q, k, seed + 14) * 3), lw = lw0, off = west ? 0 : 12 - lw0; rect(img, bx + off, by - 3 - q * 3, lw, 3, idx(R, 1)); rect(img, bx + off, by - 3 - q * 3, lw, 1, idx(R, 2)); rect(img, bx + off, by - 1 - q * 3, lw, 1, idx(R, 0)); rect(img, bx + off + (west ? lw - 1 : 0), by - 2 - q * 3, 1, 1, PL[1]); }
        bx += 14; last = null; continue; }
      if (r < 0.07 && last && room > 9) {   // the row runs out: one book leans on the last
        const R = SPINES[Math.floor(h2(bx, k, seed + 8) * SPINES.length)], lh = Math.min(last - 1, 10), fwd = h2(bx, k, seed + 15) > 0.5; for (let j = 0; j < lh; j++) { const lx = fwd ? bx + (j >> 1) : bx + 5 - (j >> 1); rect(img, lx, by - 1 - j, 3, 1, idx(R, 1)); img.px(lx, by - 1 - j, idx(R, 0)); img.px(lx + 2, by - 1 - j, idx(R, 2)); }
        bx += 10; last = null; continue; }
      const bw = Math.min(room, (cls === 2 ? 3 : 2) + Math.floor(h2(bx, k, seed + 2) * 3.4)), bh = clear - 3 - Math.floor(h2(bx, k, seed + 3) * 4), R = SPINES[Math.floor(h2(bx, k, seed + 4) * SPINES.length)], tn = h2(bx, k, seed + 5) > 0.72 ? 2 : 1;
      rect(img, bx, by - bh, bw, bh, idx(R, tn)); rect(img, bx, by - bh, 1, bh, idx(R, tn - 1)); if (bw >= 4) rect(img, bx + bw - 1, by - bh, 1, bh, idx(R, tn + 1));
      if (bw >= 3 && h2(bx, k, seed + 7) > 0.55) rect(img, bx + 1, by - bh + 2, bw - 1, 1, BZ[3]);
      bx += bw; last = bh; } });
  // the carcase's stiles (the east one lit), its plinth, and the head board with its arch
  rect(img, x, yTop, 3, yBot - yTop, W[2]); rect(img, x, yTop, 1, yBot - yTop, W[1]); rect(img, x + w - 3, yTop, 3, yBot - yTop, W[2]); rect(img, x + w - 1, yTop, 1, yBot - yTop, W[3]);
  for (let k = 3; k < w - 3; k++) { const e = Math.min(k - 3, w - 4 - k), sag = e < 12 ? Math.round(9 * (1 - Math.sqrt(1 - Math.pow(1 - e / 12, 2)))) : 0, hb = top - yTop + sag; for (let j = 0; j < hb; j++) img.px(x + k, yTop + j, W[j === hb - 1 ? 0 : j === hb - 2 ? 3 : j === 0 ? 3 : 2]); }
  for (const s of [3, w - 9]) { rect(img, x + s + 1, top + 1, 4, 3, W[0]); rect(img, x + s + 2, top, 2, 5, W[0]); rect(img, x + s + 1, top + 4, 4, 1, W[3]); }
  rect(img, x, yBot - plinth, w, plinth, W[2]); rect(img, x, yBot - plinth, w, 1, W[4]); rect(img, x, yBot - plinth + 2, w, 1, W[1]); rect(img, x, yBot - 1, w, 1, W[0]);
}

// ---------------------------------------------------------------- cloth
// A curtain from its pole to the floor, drawn back to the side it hangs on (side -1: the west one): full at the head,
// pinched to a third where the band holds it to the wall, spreading again to its hem. The band ends in a rosette.
export function curtain(img, x, yTop, yBot, w, side, tie, R = IN) {
  for (let j = 0; j < yBot - yTop; j++) { const y = yTop + j, t = y < tie ? (tie - y) / (tie - yTop) : (y - tie) / (yBot - tie), ww = Math.max(5, Math.round(w * (y < tie ? 0.36 + 0.64 * Math.pow(t, 0.7) : 0.36 + 0.42 * Math.pow(t, 0.6))));
    for (let k = 0; k < ww; k++) { const X = side < 0 ? x + k : x + w - 1 - k; img.px(X, y, idx(R, 2 + FOLD[(k * 3) % FOLD.length] - (j < 2 ? 1 : 0) - (k === ww - 1 ? 1 : 0))); } }
  const tw = Math.max(5, Math.round(w * 0.36)), tx = side < 0 ? x : x + w - tw; rect(img, tx, tie - 1, tw, 2, BZ[4]); rect(img, tx, tie - 1, tw, 1, BZ[5]);
  const rx = side < 0 ? x - 2 : x + w - 1; rect(img, rx, tie - 2, 3, 4, BZ[4]); rect(img, rx + 1, tie - 2, 2, 2, BZ[6]);
  const bw = Math.round(w * 0.78), bx = side < 0 ? x : x + w - bw; rect(img, bx, yBot - 2, bw, 1, BZ[4]);
}
// the brass pole a pair of curtains hangs from: its rings, a knob at each end
export function pole(img, x0, x1, y) {
  rect(img, x0, y, x1 - x0, 2, BZ[3]); rect(img, x0, y, x1 - x0, 1, BZ[5]);
  for (const x of [x0 - 3, x1]) { rect(img, x, y - 1, 3, 4, BZ[4]); rect(img, x + 1, y - 1, 2, 1, BZ[6]); }
}
// A window in dressed stone: n lights between mullions; above the springing each mullion parts in two branches struck
// with the great arch's own radius, so the bars cross and every light has a true pointed head (intersecting tracery).
// A hood mould on two stops, a sill. view(x, y) is what is seen through it; the quarries' leads and the saddle bars
// are laid over that. o: { lights, lw, h, k, transoms: [rows over the sill], roundel: [x, y, r] (a light of coloured
// glass: the bell) }. (cx, ySill): the sill's middle.
export function gothicWindow(P, img, cx, ySill, view, o = {}) {
  const n = o.lights ?? 2, lw = o.lw ?? 20, mw = 4, w = n * lw + (n - 1) * mw, h = o.h ?? 90, k = o.k ?? 0.8, x0 = Math.round(cx - w / 2);
  const r = w * k, ox = w / 2 - r, rise = Math.sqrt(r * r - ox * ox), ySpr = ySill - (h - rise), out = (x, y) => archD(x, y, cx, ySill, w, h, k);
  const mull = []; for (let i = 1; i < n; i++) mull.push(x0 + i * (lw + mw) - mw / 2);
  const bar = (x, y) => { const X = x + 0.5, Y = y + 0.5; for (const m of mull) { if (Y >= ySpr) { if (Math.abs(X - m) < 2) return true; } else for (const sd of [-1, 1]) if (Math.abs(Math.hypot(X - (m + sd * r), Y - ySpr) - r) < 1.6) return true; } return false; };
  const isGlass = (x, y) => out(x, y) <= -1 && !bar(x, y) && !(o.transoms || []).some((tr) => y >= ySill - tr && y < ySill - tr + 3);
  const top = Math.floor(ySill - h - 12), rd = o.roundel;
  for (let y = top; y < ySill; y++) for (let x = x0 - 14; x < x0 + w + 14; x++) { const d = out(x, y), east = x + 0.5 > cx, head = y < ySpr && Math.abs(x + 0.5 - cx) < w * 0.36;
    if (d > 9.5) continue;
    if (d > 7.5) { if (y < ySpr + 5) img.px(x, y, S[d > 8.5 ? (east || head ? 5 : 3) : 1]); continue; }                 // the hood mould, its shade under it
    if (d > 0) {   // the jambs and the arch: a lit reveal on the west, a hollow, a roll, the outer face; jointed stone by stone
      const joint = y >= ySpr ? (ySill - y) % 13 === 0 && d > 1.5 : ((Math.atan2(ySpr - y, Math.abs(x + 0.5 - cx) - ox) * r) % 12) < 1 && d > 1.5;
      img.px(x, y, S[joint ? 1 : d < 1.5 ? (head || east ? 2 : 6) : d < 3 ? 2 : d < 5 ? (east ? 4 : 3) : d < 6.5 ? 3 : east || head ? 4 : 2]); continue; }
    if (isGlass(x, y)) { const dr = rd ? Math.hypot(x + 0.5 - rd[0], y + 0.5 - rd[1]) : 99; let c = view(x, y);
      if (rd && dr < rd[2]) { const u = x + 0.5 - rd[0], v = y + 0.5 - rd[1]; c = dr > rd[2] - 1.2 ? E.glassG[1] : Math.abs(u) < 2.2 - (v < -1 ? 1.2 : 0) && v > -3 && v < 2 ? E.glassG[2] : Math.abs(u) < 1 && v >= 2 && v < 3.2 ? E.glassG[2] : E.glass[u - v > 0 ? 2 : 1]; }
      else { const lead = (((x + y) % 8) + 8) % 8 === 0 || (((x - y) % 8) + 8) % 8 === 0, sad = (ySill - y) % 23 === 11; if ((lead || sad) && SKY.includes(c)) c = SKY[Math.max(0, SKY.indexOf(c) - (sad ? 2 : 1))]; }
      img.px(x, y, c); continue; }
    // the tracery: each bar lit on its east and upper edges, in shade to the west and under
    const gl = (a, c) => isGlass(a, c); img.px(x, y, S[gl(x + 1, y) ? 5 : gl(x, y + 1) ? 1 : gl(x - 1, y) ? 2 : gl(x, y - 1) ? 5 : 3]); }
  // the glass under the head and inside the east jamb lies in their shade
  for (let y = top; y < ySill; y++) for (let x = x0; x < x0 + w; x++) { if (!isGlass(x, y) || (isGlass(x, y - 1) && isGlass(x, y - 2) && isGlass(x + 1, y))) continue; const c = img.get(x, y); if (SKY.includes(c)) img.px(x, y, SKY[Math.max(0, SKY.indexOf(c) - 1)]); }
  // the stops of the hood; the sill, weathered back under its nosing, and its shade down the wall
  for (const sx of [x0 - 11, x0 + w + 7]) { rect(img, sx, Math.round(ySpr) + 4, 5, 6, S[3]); rect(img, sx, Math.round(ySpr) + 4, 5, 1, S[5]); rect(img, sx + 4, Math.round(ySpr) + 5, 1, 5, S[5]); rect(img, sx, Math.round(ySpr) + 9, 5, 1, S[2]); rect(img, sx + 1, Math.round(ySpr) + 6, 2, 2, S[2]); }
  for (let j = 0; j < 8; j++) { const inset = j === 0 ? 1 : j < 5 ? 0 : (j - 4) * 2; for (let x = x0 - 11 + inset; x < x0 + w + 11 - inset; x++) img.px(x, ySill + j, S[j === 0 ? 5 : j === 1 ? 4 : j === 4 ? 2 : j > 4 ? (j === 7 ? 1 : 3) : (x - x0 + 11) % 26 === 25 ? 2 : 4]); }
  P.lm.region(x0 - 6, ySill + 8, x0 + w + 2, ySill + 12, (xx, yy) => (yy < ySill + 10 ? -2 : -1));
}
// The town beyond the wall, one picture for every window in it (each window is a mask over this): the night sky in
// bands, the moon and its clouds, the cathedral's tower with the masons' scaffold up it, a far row of roofs, and the
// houses across the street: their roofs' east slopes in the moon, their fronts dark, a window or two still lit.
// o: { moon: [x, y], sky: the roofs' line, tower: x, clouds: [[x, y, len]], lit: [[x, y]] }
export function townView(o) {
  const N = 640, near = new Float32Array(N), far = new Float32Array(N), ne = new Uint8Array(N), fe = new Uint8Array(N);
  const lay = (arr, east, seed, wmin, wvar, hmin, hvar) => { for (let gx = -10; gx < N;) { const gw = wmin + Math.floor(h2(gx, 1, seed) * wvar), gh = hmin + h2(gx, 2, seed) * hvar; for (let k = 0; k < gw; k++) { const x = gx + k; if (x < 0 || x >= N) continue; const u = (k + 0.5) / gw, hh = gh * (1 - Math.abs(u * 2 - 1)); if (hh > arr[x]) { arr[x] = hh; east[x] = u > 0.5 ? 1 : 0; } } gx += gw - 3 - Math.floor(h2(gx, 3, seed) * 5); } };
  lay(near, ne, 41, 22, 14, 7, 7); lay(far, fe, 57, 16, 12, 5, 6);
  const tx = o.tower, sky = o.sky;
  if (tx !== undefined) for (let x = tx - 9; x < tx + 19; x++) { near[x] = 9; ne[x] = 0; }   // the roof its tower stands behind: a level ridge
  return (x, y) => {
    const ny = sky - near[x];
    if (y >= ny) { const lw = (o.lit || []).find(([lx, ly]) => x >= lx && x < lx + 5 && y >= ly && y < ly + 7); if (lw) return x === lw[0] + 2 || y === lw[1] + 3 ? SKY[0] : GL[y - lw[1] < 3 ? 3 : 2];
      if (y < ny + 2 && ne[x]) return SKY[4]; if (y < sky + 3) return SKY[y === Math.floor(ny) ? 3 : 1];
      return (y - sky) % 30 === 4 ? SKY[2] : x % 17 === 5 && (y - sky) % 30 > 4 ? SKY[2] : SKY[1]; }     // the house fronts: a jetty's line, a post
    if (tx !== undefined) { const top = sky - 18, mid = tx + 5;
      if (y >= top - 34 && y < top - 14) { const hw = (y - (top - 35)) * 0.28; if (Math.abs(x + 0.5 - mid) < hw) return SKY[x + 0.5 - mid > hw - 1.2 ? 6 : 2]; }
      if (y >= top - 14 && x >= tx && x < tx + 10) return x === tx + 9 ? SKY[6] : y > top - 11 && y < top - 2 && x > tx + 2 && x < tx + 7 ? (y > top - 9 && y < top - 4 && x > tx + 3 && x < tx + 6 ? E.bronze[4] : SKY[0]) : y === top ? SKY[3] : SKY[2];
      if ((x === tx - 3 || x === tx + 12) && y >= top - 20) return SKY[1]; if ((y === top - 6 || y === top + 10) && x >= tx - 4 && x < tx + 14) return SKY[1]; }
    const fy = sky - 9 - far[x]; if (y >= fy) return y < fy + 1.5 && fe[x] ? SKY[5] : SKY[3];
    if (o.moon && Math.hypot(x + 0.5 - o.moon[0], y + 0.5 - o.moon[1]) < 9) { const u = (x + 0.5 - o.moon[0]) / 9, v = (y + 0.5 - o.moon[1]) / 9; return E.moon[u - v > 0.2 ? 3 : u - v > -0.7 ? 2 : 1]; }
    for (const [cx, cy, len] of o.clouds || []) { if (y >= cy && y < cy + 2 && x >= cx && x < cx + len) return E.cloud[3]; if (y === cy - 1 && x >= cx + 2 && x < cx + len - 3) return E.cloud[4]; if (y === cy + 2 && x >= cx + 4 && x < cx + len - 1) return E.cloud[2]; }
    return SKY[y > sky - 30 ? 6 : y > sky - 62 ? 5 : 4]; };
}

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
  for (let j = 0; j < ch; j++) for (let k = 0; k < cw; k++) { const d = Math.hypot(cx0 + k + 0.5 - mx, cy0 + j + 0.5 - my); img.px(cx0 + k, cy0 + j, d < 7 ? SKY[5] : SKY[j < ch * 0.36 ? 3 : j < ch * 0.66 ? 4 : 5]); }
  rect(img, mx - 9, my - 2, 17, 4, E.cloud[4]); rect(img, mx - 6, my - 4, 11, 2, E.cloud[5]); rect(img, mx - 7, my + 2, 15, 1, E.cloud[3]);   // the moon is behind the cloud: its edge is silver
  for (const [k, j, len] of [[2, 17, 20], [24, 6, 14], [cw - 26, 22, 18], [30, 14, 10]]) { rect(img, cx0 + k, cy0 + j, len, 2, E.cloud[3]); rect(img, cx0 + k + 2, cy0 + j - 1, len - 6, 1, E.cloud[4]); rect(img, cx0 + k + 4, cy0 + j + 2, len - 5, 1, E.cloud[2]); }
  // the far hills, a step off the sky; then the crag in two planes and the castle on it
  for (let k = 0; k < cw; k++) { const far = ch - 12 - Math.round(4 * Math.sin(k / 11 + 1) + 2 * Math.sin(k / 4.3)); for (let j = far; j < ch; j++) img.px(cx0 + k, cy0 + j, SKY[j === far ? 4 : 3]);
    const c = CRAG[Math.min(CRAG.length - 1, k)], top = ch - 3 - c; for (let j = top; j < ch; j++) img.px(cx0 + k, cy0 + j, j === top ? S[2] : j - top < 3 && CRAG[Math.min(CRAG.length - 1, k + 2)] < c ? S[1] : S[0]); }
  img.blit(grid(KEEP, { k: S[2], l: S[4], L: GL[3] }), cx0 + 22, cy0 + ch - 3 - 19 - KEEP.length + 1);
  // the causeway on its arches, coming up from the west
  for (let k = 0; k < 24; k++) { const yy = ch - 6 - Math.round(k * 0.34); rect(img, cx0 + 2 + k, cy0 + yy, 1, 2, S[k % 6 === 5 ? 1 : 3]); if (k % 6 < 4 && k % 6 > 0) rect(img, cx0 + 2 + k, cy0 + yy + 2, 1, ch - yy - 3, S[2]); }
}
// A likeness in oils: an elder of his house, head and shoulders, in an oxblood coat (the petrol is the hero's alone). The light is the room's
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
  giltFrame(img, x, y, w, h, { crest: 1 }); const cx0 = x + 4, cy0 = y + 4, cw = w - 8, ch = h - 8, mx = cx0 + (cw >> 1), C = LE, SK = H.skin;
  // the ground: umber, paler behind his shaded side
  for (let j = 0; j < ch; j++) for (let k = 0; k < cw; k++) { const pale = Math.hypot((k - cw * 0.12) / (cw * 0.5), (j - ch * 0.42) / (ch * 0.52)) < 1; img.px(cx0 + k, cy0 + j, E.earth[pale ? 2 : 1]); }
  const top = cy0 + Math.round(ch * 0.1), sy = top + FACE.length + 2;
  // the shoulders, sloping from the neck; the coat's body, its near shoulder lit along the top
  for (let j = sy; j < cy0 + ch; j++) { const d = j - sy, hw = Math.min(cw / 2, 6 + 12.5 * Math.sqrt(Math.min(1, d / 6))); for (let k = -Math.floor(hw); k < hw; k++) { const edge = d < 6 && hw - Math.abs(k) < (k > 0 ? 2.2 : 1.2); img.px(mx + k, j, C[edge ? (k > 0 ? 4 : 1) : k > 3 && d < 8 && hw - k < 5 ? 3 : k < -hw * 0.55 ? 1 : 2]); } }
  // the waistcoat in the coat's opening, its buttons; the lapels turned back either side of it
  for (let j = sy + 1; j < cy0 + ch; j++) { const d = j - sy, hw = Math.max(1.5, 6.5 - d * 0.24);
    for (let k = -Math.ceil(hw); k < hw; k++) img.px(mx + k, j, F.black[k === 1 ? 3 : k < -1 ? 1 : 2]);
    for (const s of [-1, 1]) { const e = Math.round(s * hw) - (s < 0 ? 1 : 0); for (let q = 0; q < 4; q++) img.px(mx + e + s * q, j, C[q === 3 ? 1 : s > 0 && q === 0 ? 4 : 3]); } }
  for (let j = sy + 9; j < cy0 + ch - 1; j += 5) rect(img, mx - 1, j, 2, 2, BZ[5]);
  // the neck in the chin's shade, the stock wound round it and its fall, a pin
  rect(img, mx - 3, sy - 3, 6, 3, SK[0]); rect(img, mx, sy - 3, 3, 2, SK[1]);
  rect(img, mx - 4, sy - 1, 8, 4, PL[3]); rect(img, mx - 4, sy - 1, 8, 1, PL[4]); rect(img, mx - 4, sy + 1, 8, 1, PL[2]); rect(img, mx - 4, sy - 1, 1, 4, PL[2]);
  for (let j = 0; j < 6; j++) { const hw = j < 4 ? 3 : 5 - j; rect(img, mx - hw, sy + 3 + j, hw * 2, 1, PL[3]); img.px(mx - 1, sy + 3 + j, PL[2]); img.px(mx + hw - 1, sy + 3 + j, PL[4]); }
  rect(img, mx - 1, sy + 3, 2, 2, BZ[5]);
  img.blit(grid(FACE, { h: H.hair[1], H: H.hair[3], a: H.hair[2], b: SK[0], c: SK[1], d: SK[2], D: SK[3], e: H.hair[0], t: H.hair[1], T: H.hair[2], n: SK[0] }), mx - 6, top);
}
// ---------------------------------------------------------------- furniture
// The tester bed, seen along its side. Four turned posts carry the tester: a moulded cornice with a ball at each
// corner, a valance cut in points with a gilt edge and a tassel at each point. The curtain along its far side is the
// dark the bed is seen against; the head's and the foot's are drawn back to their posts and held by a band. Two
// pillows, the sheet turned down, a coverlet of gold silk falling in three broad folds to a woven border. Under it
// the far rail, the feet, the boards in its shade.
const POSTW = (j) => (j < 4 ? 3 : j < 8 ? 2 : j === 12 || j === 13 ? 3 : j >= 30 && j < 44 ? 2 + Math.round(1.9 * Math.sin(((j - 30) / 14) * Math.PI)) : j === 46 || j === 47 ? 3 : j >= 62 && j < 82 ? 3 : j >= 82 && j < 86 ? 2 : j >= 88 ? 3 : 2);
const PILLOW = ['..pppppppppppppPP.', '.pPPPPPPPPPPPPPPPP', 'pPPPPPPPPPPPPPPPPP', 'pPPPPPPPPPPPPPPPPd', 'pPPPPPpPPPPPPPPPPd', 'ppPPPPPPPPPPPPPPdd', '.pddddddddddddddd.'];
export function testerBed(P, x, y0, len = 92) {
  const img = P.back, top = y0 - 96, G = F.ochre, hang = y0 - 84;
  for (let j = 0; j < 58; j++) for (let k = 0; k < len; k++) img.px(x + k, hang + j, IN[((k * 5 + 3) % 13) < 2 ? 0 : j < 4 ? 0 : 1]);
  // the head's curtain and the foot's: full under the tester, pinched where the band holds them, loose again below
  for (const [px, s, w0, tie] of [[x, 1, 24, 30], [x + len - 1, -1, 17, 34]]) {
    for (let j = 0; j < 68; j++) { const ww = Math.round(j < tie ? w0 - (w0 - 6) * Math.pow(j / tie, 1.4) : 6 + Math.min(6, (j - tie) * 0.22));
      for (let k = 0; k < ww; k++) img.px(px + s * k, hang + j, idx(IN, 2 + FOLD[(k * 3 + (s > 0 ? 2 : 7)) % FOLD.length] - (j < 3 ? 1 : 0) - (k === ww - 1 ? 1 : 0) + (k === ww - 2 && j > 6 ? 1 : 0))); }
    rect(img, px + (s > 0 ? 0 : -5), hang + tie - 1, 6, 2, BZ[4]); rect(img, px + (s > 0 ? 0 : -5), hang + tie - 1, 6, 1, BZ[5]); }
  // under the bed: the boards in its shade, the far rail, a foot at each end; then the near rail
  rect(img, x, y0 - 10, len, 10, W[0]); rect(img, x, y0 - 10, len, 3, F.black[0]); rect(img, x, y0 - 5, len, 1, F.black[1]);
  for (const fx of [x + 8, x + len - 12]) { rect(img, fx, y0 - 7, 4, 7, F.black[1]); rect(img, fx + 3, y0 - 7, 1, 7, W[1]); }
  rect(img, x, y0 - 18, len, 8, W[1]); rect(img, x, y0 - 18, len, 1, W[3]); rect(img, x, y0 - 11, len, 1, W[0]);
  // the mattress and the linen; two pillows, one on the other, a crease in each
  rect(img, x + 1, y0 - 29, len - 2, 11, PL[2]); rect(img, x + 1, y0 - 29, len - 2, 1, PL[4]); rect(img, x + 1, y0 - 28, 34, 3, PL[3]);
  { const pal = { p: PL[2], P: PL[3], d: PL[1] }, pl = grid(PILLOW, pal); img.blit(pl, x + 3, y0 - 36); rect(img, x + 5, y0 - 35, 13, 1, PL[4]); rect(img, x + 3, y0 - 30, 19, 1, PL[1]);
    img.blit(pl, x + 6, y0 - 42); rect(img, x + 8, y0 - 41, 13, 1, PL[4]); rect(img, x + 12, y0 - 39, 5, 1, PL[2]); }
  // the sheet turned down over the coverlet's head
  const cx0 = x + 38; rect(img, cx0 - 8, y0 - 30, 9, 13, PL[3]); rect(img, cx0 - 8, y0 - 30, 9, 1, PL[4]); rect(img, cx0, y0 - 29, 1, 12, PL[2]); rect(img, cx0 - 8, y0 - 18, 9, 1, PL[2]); rect(img, cx0 - 8, y0 - 26, 8, 1, PL[2]);
  // the coverlet: lit along the bed's edge, then its fall in three broad folds to the border and the hem
  for (let k = cx0 + 1; k < x + len - 1; k++) { const q = k - cx0, u = q / (x + len - 1 - cx0), fold = (u > 0.14 && u < 0.2) || (u > 0.47 && u < 0.54) || (u > 0.8 && u < 0.86) ? -1 : (u > 0.2 && u < 0.26) || (u > 0.54 && u < 0.6) || (u > 0.86 && u < 0.92) ? 1 : 0, drop = y0 - 8 + (fold < 0 ? 1 : 0);
    for (let Y = y0 - 30; Y < drop; Y++) { const j = Y - (y0 - 30), bd = drop - Y; img.px(k, Y, j === 0 ? G[4] : j === 1 ? G[3] : bd === 1 ? BZ[4] : bd === 4 || bd === 7 ? G[1] : bd === 5 || bd === 6 ? ((q % 8) < 4 ? BZ[5] : G[3]) : idx(G, 2 + fold - (j < 4 && fold > 0 ? 1 : 0))); } }
  // the posts: turned, a vase at the middle, a square block where the rail is tenoned in, a foot
  for (const px of [x - 3, x + len + 2]) for (let j = 8; j < 96; j++) { const hw = POSTW(j), blk = j >= 62 && j < 82; for (let k = -hw; k < hw; k++) img.px(px + k, top + j, W[k === hw - 1 ? 4 : k === -hw ? 1 : blk && j > 65 && j < 78 && k > -2 && k < 1 ? 1 : k < 0 ? 2 : 3]); if (hw === 3 && !blk) { img.px(px - 3, top + j, W[2]); img.px(px + 2, top + j, W[5]); } }
  // the tester and its valance
  for (let k = -8; k < len + 8; k++) { const q = (k + 8) % 14, dep = 8 + (q < 7 ? q : 13 - q); for (let j = 0; j < dep; j++) img.px(x + k, top + 8 + j, j === dep - 1 ? BZ[q === 6 || q === 7 ? 5 : 4] : idx(IN, 2 + FOLD[(k + 64) % FOLD.length] - (j < 2 ? 1 : 0)));
    if (q === 6) { rect(img, x + k, top + 8 + dep, 2, 3, BZ[4]); rect(img, x + k, top + 8 + dep, 2, 1, BZ[5]); } }
  rect(img, x - 10, top, len + 20, 8, W[2]); rect(img, x - 9, top, len + 18, 1, W[3]); rect(img, x - 10, top + 1, len + 20, 1, W[2]); rect(img, x - 10, top + 7, len + 20, 1, W[0]); rect(img, x + len + 9, top + 1, 1, 6, W[4]); rect(img, x - 10, top + 1, 1, 6, W[1]);
  for (let k = -8; k < len + 8; k += 6) rect(img, x + k, top + 3, 3, 3, W[1]);
  for (const fx of [x - 8, x + len + 4]) { rect(img, fx, top - 6, 4, 4, W[3]); rect(img, fx + 2, top - 6, 2, 2, W[5]); rect(img, fx, top - 3, 1, 1, W[1]); rect(img, fx + 1, top - 2, 2, 2, W[2]); rect(img, fx + 1, top - 7, 2, 1, W[4]); }
  // its shade on the wall west of it
  P.lm.region(x - 14, top + 2, x - 7, y0 - 1, () => -1);
}
// a travelling trunk: dark hide over a domed lid, two straps with their buckles, a carrying handle on its end, a
// small plate with his initial
export function trunk(img, x, y0, w = 36, h = 18) {
  for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const dome = j === 0 && (k < 2 || k > w - 3); if (dome) continue; img.px(x + k, y0 - h + j, idx(LE, j === 0 ? 4 : j === 1 ? 3 : j === h - 1 || k === 0 ? 0 : j === 5 ? 0 : j === 6 ? 2 : k >= w - 2 ? 3 : j < 5 ? 2 : 1)); }
  for (const k of [7, w - 10]) { rect(img, x + k, y0 - h, 3, h, CL[2]); rect(img, x + k + 2, y0 - h, 1, h, CL[4]); rect(img, x + k, y0 - h, 3, 1, CL[4]); rect(img, x + k, y0 - h + 7, 3, 2, BZ[4]); img.px(x + k + 1, y0 - h + 7, BZ[6]); }
  rect(img, x + (w >> 1) - 2, y0 - h + 8, 5, 4, BZ[3]); rect(img, x + (w >> 1) - 2, y0 - h + 8, 5, 1, BZ[5]); rect(img, x + (w >> 1) - 1, y0 - h + 10, 3, 1, LE[0]);
  rect(img, x + w, y0 - h + 7, 1, 5, CL[2]); rect(img, x + w + 1, y0 - h + 8, 1, 3, CL[4]);
}
// A wing chair in oxblood leather, seen from the side (side -1: it faces west). x is its west edge; 40 wide, 52 tall.
// A raked back, the wing standing forward of it at the head, a rolled arm on its scroll, a deep cushion, brass nails
// along the rail, turned feet. A book left open on the arm.
export function wingChair(img, x, y0, side = -1) {
  const im = new Img(40, 52), L = LE;
  im.poly([[28, 2], [36, 2], [38, 5], [36, 42], [26, 42], [27, 5]], (xx, yy) => L[yy < 4 ? 4 : 3]);
  for (let j = 5; j < 42; j++) { const xr = Math.round(37.4 - (j - 5) * 0.05); im.px(xr, j, L[4]); im.px(xr - 1, j, L[4]); im.px(xr - 2, j, L[j % 9 === 4 ? 2 : 3]); }
  im.poly([[29, 4], [21, 4], [17, 7], [15, 13], [15, 19], [17, 24], [21, 27], [28, 27]], (xx, yy) => L[yy > 22 ? 2 : xx < 18 ? 4 : 3]);
  im.line(28, 4, 21, 4, L[4]); im.line(28, 5, 21, 5, L[4]); im.line(21, 4, 17, 7, L[4]); im.line(21, 5, 18, 7, L[4]); for (let j = 6; j < 27; j++) im.px(28, j, L[1]); im.line(19, 9, 19, 21, L[2]); im.line(23, 8, 23, 23, L[2]);
  rect(im, 9, 27, 19, 7, L[3]); rect(im, 9, 27, 19, 1, L[4]); rect(im, 9, 33, 19, 1, L[1]);
  im.ellipse(9, 30.5, 4.5, 4.5, (xx, yy, u, v) => L[v < -0.35 ? 4 : v > 0.5 ? 2 : 3]);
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
  rect(img, x, yb - 7, 6, 7, R[1]); rect(img, x, yb - 5, 6, 5, R[2]); rect(img, x, yb - 5, 6, 1, R[3]); rect(img, x + 4, yb - 7, 1, 6, R[4]); rect(img, x, yb - 7, 1, 7, R[0]);
  rect(img, x + 2, yb - 11, 2, 4, R[1]); rect(img, x + 3, yb - 11, 1, 4, R[3]); rect(img, x + 1, yb - 13, 4, 2, BZ[5]); rect(img, x + 1, yb - 12, 4, 1, BZ[3]);
}
// a pewter cup on its foot
export function glass(img, x, yb) { const SV = A.silver; rect(img, x, yb - 7, 4, 4, SV[1]); rect(img, x, yb - 7, 4, 1, SV[3]); rect(img, x + 3, yb - 6, 1, 3, SV[3]); rect(img, x + 1, yb - 3, 2, 2, SV[1]); rect(img, x, yb - 1, 4, 1, SV[2]); }
// A longcase clock, 22 wide. The hood: a broken pediment with three brass balls, the dial between two little
// columns. The waist: a long glazed door, the dark of the case behind it, the two weights on their lines at their
// different heights; the pendulum itself (its rod from the pivot, the brass bob, the rating nut) is the game's, so it
// swings: src/hearths.js draws it by `clock` (src/town.js LODGE_CLOCK: the pivot, the rod's length, the bob's
// throw), and this painter leaves the glass clear for it. The plinth on bracket feet. (x, y0): its west edge at the
// floor. Returns nothing; the glass is [x + 5, y0 - 58] to [x + 17, y0 - 24].
export function longcase(img, x, y0, clock) {
  const h = 88, top = y0 - h, w = 22, mx = x + 11, wt = y0 - 62, wb = y0 - 20;
  // the plinth
  rect(img, x, wb, w, 17, W[2]); rect(img, x, wb, w, 1, W[4]); rect(img, x + w - 1, wb + 1, 1, 16, W[3]); rect(img, x, wb + 1, 1, 16, W[1]); panel(img, x + 4, wb + 3, w - 8, 11, 2, 0);
  rect(img, x - 1, y0 - 5, w + 2, 2, W[3]); rect(img, x - 1, y0 - 5, w + 2, 1, W[4]); for (const fx of [x - 1, x + w - 4]) { rect(img, fx, y0 - 3, 5, 3, W[2]); rect(img, fx, y0 - 3, 5, 1, W[3]); } rect(img, x + 4, y0 - 3, w - 8, 3, F.black[0]);
  // the waist, a moulding where it meets the plinth and the hood
  rect(img, x + 3, wt, w - 6, wb - wt, W[2]); rect(img, x + w - 4, wt, 1, wb - wt, W[4]); rect(img, x + 3, wt, 1, wb - wt, W[1]);
  rect(img, x + 1, wb - 3, w - 2, 3, W[3]); rect(img, x + 1, wb - 3, w - 2, 1, W[4]); rect(img, x + 1, wb - 1, w - 2, 1, W[1]);
  // the door: a bead round the glass, the case's dark inside, its back board, the weights on their lines
  const gx = x + 5, gt = y0 - 58, gb = y0 - 24;
  rect(img, gx - 1, gt - 1, 14, gb - gt + 2, W[1]); rect(img, gx - 1, gb, 14, 1, W[4]); rect(img, gx - 1, gt, 1, gb - gt, W[4]); rect(img, gx + 12, gt - 1, 1, gb - gt + 2, W[0]);
  rect(img, gx, gt, 12, gb - gt, F.black[1]); rect(img, gx, gt, 12, 2, F.black[0]); rect(img, gx + 11, gt, 1, gb - gt, F.black[0]); rect(img, gx, gb - 2, 12, 2, F.black[2]);
  for (const [wx, wy] of [[gx + 1, gt + 16], [gx + 8, gt + 7]]) { rect(img, wx + 1, gt, 1, wy - gt, BZ[2]); rect(img, wx, wy, 3, 8, BZ[3]); rect(img, wx + 2, wy, 1, 8, BZ[4]); rect(img, wx, wy, 1, 8, BZ[2]); rect(img, wx, wy, 3, 1, BZ[4]); rect(img, wx, wy + 7, 3, 1, BZ[2]); }
  rect(img, gx + 12, gt + (gb - gt >> 1) - 1, 1, 3, BZ[5]);                                   // the door's little brass knob
  if (clock) { clock.x = mx; clock.y = gt + 1; }
  // the hood: the dial, a column each side, the cornice, the pediment broken round the middle ball
  rect(img, x, top + 8, w, 18, W[2]); rect(img, x, top + 8, 1, 18, W[1]); rect(img, x + w - 1, top + 8, 1, 18, W[3]); rect(img, x - 1, top + 24, w + 2, 2, W[3]); rect(img, x - 1, top + 24, w + 2, 1, W[4]); rect(img, x - 1, top + 25, w + 2, 1, W[1]);
  rect(img, x + 4, top + 10, w - 8, 13, BZ[2]); for (const cx of [x + 1, x + w - 3]) { rect(img, cx, top + 10, 2, 13, W[3]); rect(img, cx + 1, top + 10, 1, 13, W[5]); rect(img, cx, top + 10, 2, 1, BZ[5]); rect(img, cx, top + 22, 2, 1, BZ[4]); }
  img.ellipse(mx, top + 16.5, 6, 6, (xx, yy, u, v) => { const d = Math.hypot(u, v); return d > 0.84 ? BZ[u - v > 0 ? 5 : 4] : d > 0.62 ? PL[3] : PL[u - v > 0.2 ? 4 : 3]; });
  rect(img, mx, top + 12, 1, 5, F.black[0]); rect(img, mx - 3, top + 16, 4, 1, F.black[0]); rect(img, mx - 1, top + 16, 2, 2, BZ[3]);   // ten to midnight
  for (const [cx, cy] of [[x + 5, top + 11], [x + w - 7, top + 11], [x + 5, top + 21], [x + w - 7, top + 21]]) rect(img, cx, cy, 2, 1, BZ[4]);   // the spandrels' brass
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
  img.ellipse(cx, cy, r, r, (xx, yy, u, v) => { const land = Math.sin(u * 4.2 + 1) + Math.cos(v * 3.4 - u * 2) > 0.75 || (u > 0.1 && u < 0.5 && v > 0.3 && v < 0.75), lit = u - v > 0.5, dk = u - v < -0.75 || Math.hypot(u, v) > 0.93 && u - v < 0.2; return land ? F.ochre[lit ? 4 : dk ? 1 : 3] : IN[lit ? 4 : dk ? 1 : 2]; });
  for (const a of [-0.55, 0, 0.55]) for (let k = -11; k <= 11; k++) { const yy = Math.round(cy + a * 12 + (1 - (k * k) / 121) * a * 2); if (Math.hypot(k / 12, (yy - cy) / 12) < 0.96 && k % 3) { const c = img.get(cx + k, yy); if (IN.includes(c)) img.px(cx + k, yy, IN[Math.max(0, IN.indexOf(c) - 1)]); } }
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
// A low-backed chair for the writing table, from the side (side 1 faces east): a turned back post with a leather
// rest, a stuffed leather seat on its rail, turned front leg, a stretcher. 19 wide, 37 tall.
export function deskChair(img, x, y0, side = 1) {
  const im = new Img(21, 39);
  rect(im, 2, 3, 3, 35, W[2]); rect(im, 4, 3, 1, 35, W[4]); rect(im, 2, 1, 3, 2, W[3]); rect(im, 3, 0, 2, 1, W[5]); rect(im, 1, 16, 5, 2, W[3]);
  rect(im, 5, 4, 3, 11, LE[2]); rect(im, 7, 4, 1, 11, LE[4]); rect(im, 5, 4, 3, 1, LE[3]); rect(im, 5, 14, 3, 1, LE[1]);
  rect(im, 3, 19, 16, 4, LE[3]); rect(im, 4, 18, 14, 1, LE[4]); rect(im, 3, 22, 16, 1, LE[1]); rect(im, 18, 19, 1, 3, LE[4]);
  rect(im, 2, 23, 18, 3, W[2]); rect(im, 2, 23, 18, 1, W[4]); for (let k = 4; k < 19; k += 3) im.px(k, 24, BZ[5]);
  rect(im, 16, 26, 3, 12, W[2]); rect(im, 18, 26, 1, 12, W[4]); rect(im, 15, 30, 5, 2, W[3]); rect(im, 5, 32, 11, 2, W[2]); rect(im, 5, 32, 11, 1, W[3]);
  im.outline(W[0]);
  img.blit(side > 0 ? im : im.flipX(), x, y0 - 39);
}
// The chart of the Long Road, on vellum between two rollers, hung by a cord from a nail. West to east, as he will
// ride it: Bellmourn under its bell; the Gallowswood and the gallows on its hill; the river and its bridge; Phobos
// inside its walls; Castle Velscour on its crag, ringed in red ink. The road is pricked out in red. A coast along the
// north with a ship and a serpent in the sea, mountains behind the castle, a compass rose with rhumb lines, a
// cartouche, a wax seal on a ribbon; old folds, a stain, a corner gone. k ink, m thin ink, p the pale of the vellum,
// g gilt, r red, b the river's blue.
const MAP = {
  town: ['.....k.....', '.....k.....', '....kkk....', '....kgk....', '.k..kkk..k.', 'kkk.kkk.kkk', 'kpk.kpk.kpk', 'kkk.kkk.kkk'],
  city: ['..k...k...k..', '.kkk.kkk.kkk.', '.kpk.kpk.kpk.', 'kkkkkkkkkkkkk', 'kpkpkpkpkpkpk', 'kkkkkkkkkkkkk', 'kkkkkpppkkkkk', 'kkkkkpppkkkkk'],
  keep: ['......kr.....', '......krr....', '......k......', '.....kkk.....', '..k..kpk..k..', '.kkk.kkk.kkk.', '.kpk.kkk.kpk.', '.kkkkkkkkkkk.', '.kkpkkkkkpkk.', '.kkkkkpkkkkk.', '..kkkkpkkkk..'],
  crag: ['...mmmmmmmmm...', '..mm.m.mm.m.m..', '.mm.m..m...m.m.', 'mm.m...m....m.m'],
  tree: ['..k..', '.kkk.', 'kkkkk', 'kkkkk', '.kkk.', '..m..'], fir: ['..k..', '..k..', '.kkk.', '.kkk.', 'kkkkk', '..m..'],
  gallows: ['kkkkk.', 'k..k..', 'k..m..', 'k..m..', 'k.....', 'k.....', 'kkk...'],
  peak: ['....k....', '...kkm...', '..kk.mm..', '.kk.m.mm.', 'kk..m..mm', 'k...m...m'], hill: ['...k...', '..kkm..', '.kk.mm.', 'kk...mm'],
  ship: ['...k...', '..kkp..', '.kkkp..', '...k...', 'kkkkkkk', '.kkkkk.'],
  serpent: ['.kk......kk..', 'k..k....k..k.', '....k..k....k'],
  rose: ['....g....', '....G....', '.m..k..m.', '..m.k.m..', 'kkkkrkkkk', '..m.k.m..', '.m..k..m.', '....k....', '....k....'],
};
export function roadMap(img, x, y, w = 78, h = 54) {
  const V = F.cream, K = E.earth[1], M = W[2], pal = { k: K, m: M, p: V[4], g: BZ[4], G: BZ[5], r: CR[3] }, pw = w - 6, ph = h - 8, px0 = x + 3, py0 = y + 4, mx = x + (w >> 1);
  const put = (name, k, j) => img.blit(grid(MAP[name], pal), px0 + k, py0 + j), ink = (k, j, lw = 1, lh = 1, c = K) => rect(img, px0 + k, py0 + j, lw, lh, c);
  // the nail and the cord
  for (let k = 0; k < 12; k++) { img.px(mx - k * 2, y - 12 + k, CL[3]); img.px(mx - k * 2 - 1, y - 12 + k, CL[3]); img.px(mx + k * 2, y - 12 + k, CL[4]); img.px(mx + k * 2 + 1, y - 12 + k, CL[4]); } rect(img, mx - 1, y - 13, 2, 2, IR[4]);
  // the vellum: paler toward its middle, darker at its edges, a stain, a corner gone
  const gone = (k, j) => k > pw - 8 && j > ph - 6 && (pw - k) + (ph - j) < 10;
  for (let j = 0; j < ph; j++) for (let k = 0; k < pw; k++) { if (gone(k, j)) continue; const e = Math.min(k, pw - 1 - k, j + 2, ph + 1 - j), stain = Math.hypot(k - pw * 0.72, (j - ph * 0.86) * 1.5) < 7; img.px(px0 + k, py0 + j, V[e < 2 ? 1 : stain || e < 4 ? 2 : 3]); }
  // the neat line round the chart, pricked off in degrees along its head and its west side
  for (let k = 2; k < pw - 2; k++) { ink(k, 2); if (!gone(k, ph - 3)) ink(k, ph - 3); if (k % 6 === 4) ink(k, 1, 1, 1, M); } for (let j = 2; j < ph - 2; j++) { ink(2, j); if (!gone(pw - 3, j)) ink(pw - 3, j); if (j % 6 === 4) ink(1, j, 1, 1, M); }
  // the sea along the north: a wash under the neat line, its waves in faded blue; the coast in ink, hatched inside
  const coast = (k) => Math.round(11 + 1.6 * Math.sin(k / 6 + 0.4) + Math.sin(k / 2.6) - (k > 50 ? Math.min(4, (k - 50) * 0.5) : 0));
  for (let k = 3; k < pw - 3; k++) { const c = coast(k); for (let j = 3; j < c; j++) img.px(px0 + k, py0 + j, V[2]); ink(k, c); if (k % 3 === 0) ink(k, c + 1, 1, 1, V[2]); }
  for (const [k, j] of [[5, 5], [12, 8], [26, 5], [33, 8], [40, 4], [47, 8]]) { ink(k, j, 3, 1, A.silver[2]); ink(k + 3, j + 1, 2, 1, A.silver[2]); }
  put('ship', 15, 3); put('serpent', 29, 5);
  // rhumb lines from the rose, faint under everything else
  const rx = 10, ry = ph - 10; for (const [dx, dy] of [[3, -1], [2, -1], [1, -1], [6, -1]]) for (let i = 6; i < 70; i++) { const k = rx + Math.round((i * dx) / Math.hypot(dx, dy)), j = ry + Math.round((i * dy) / Math.hypot(dx, dy)); if (k > pw - 5 || j < coast(k) + 2) break; if (i % 4 !== 3 && img.get(px0 + k, py0 + j) === V[3]) img.px(px0 + k, py0 + j, V[2]); }
  // the mountains in the south-east, hills before them; the river down from them to the sea
  for (const [k, j] of [[44, 27], [53, 29], [60, 26]]) put('peak', k, j); for (const [k, j] of [[40, 33], [50, 35], [58, 34]]) put('hill', k, j);
  for (let j = coast(37) + 1; j < 33; j++) { const k = Math.round(37 + 1.8 * Math.sin((j - 12) / 3) + (j > 26 ? (j - 26) * 0.6 : 0)); ink(k, j, 2, 1, A.silver[2]); ink(k - 1, j, 1, 1, A.silver[1]); }
  // the places, a line of script under each
  put('town', 5, 16); ink(6, 25, 9, 1, M);
  for (const [k, j, f] of [[19, 14, 0], [24, 13, 1], [29, 15, 0], [21, 20, 1], [27, 21, 0], [17, 25, 0]]) put(f ? 'fir' : 'tree', k, j);
  put('gallows', 23, 27); ink(21, 34, 7, 1, M); ink(22, 33, 8, 1, V[2]);
  put('city', 41, 16); ink(43, 25, 9, 1, M);
  put('crag', 54, 22); put('keep', 55, 11); ink(57, 27, 9, 1, M);
  // the road, pricked out in red from the town to the castle's gate, and the ring he drew round the castle
  const R = [[16, 23], [19, 27], [26, 29], [33, 27], [37, 25], [42, 25], [47, 24], [51, 24], [56, 23], [61, 22]];
  for (let q = 0, n = 0; q + 1 < R.length; q++) { const [ax, ay] = R[q], [bx, by] = R[q + 1], len = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); for (let i = 0; i < len; i++, n++) if (n % 3 !== 2) ink(Math.round(ax + ((bx - ax) * i) / len), Math.round(ay + ((by - ay) * i) / len), 1, 1, CR[3]); }
  ink(36, 23, 5); ink(36, 26, 5);                                                             // the bridge's parapets
  for (let a = 0; a < 72; a++) { const t = (a / 72) * Math.PI * 2, k = 61 + Math.round(9.2 * Math.cos(t)), j = 16 + Math.round(8.4 * Math.sin(t)); if (a % 4 !== 3 && k < pw - 1 && j > 0) ink(k, j, 1, 1, CR[3]); }
  // the rose, the cartouche with its lines of script, the scale
  put('rose', rx - 4, ry - 4);
  { const cx = 18, cy = ph - 12, cw = 22; rect(img, px0 + cx, py0 + cy, cw, 8, V[4]); ink(cx, cy, cw); ink(cx, cy + 7, cw); ink(cx - 1, cy + 1, 1, 6); ink(cx + cw, cy + 1, 1, 6); ink(cx - 2, cy + 2, 1, 4, M); ink(cx + cw + 1, cy + 2, 1, 4, M);
    ink(cx + 2, cy + 2, 2, 3, BZ[4]); for (const [k, len] of [[5, 4], [10, 3], [14, 6]]) ink(cx + k, cy + 2, len, 1); for (const [k, len] of [[5, 6], [12, 3], [16, 4]]) ink(cx + k, cy + 4, len, 1, M); }
  for (let k = 0; k < 16; k++) ink(46 + k, ph - 6, 1, 1, (k >> 2) % 2 ? K : V[4]); ink(46, ph - 7, 1, 3); ink(61, ph - 7, 1, 3); ink(46, ph - 5, 16, 1, M);
  // old folds: a crease down it in thirds, lit on its east
  for (const fx of [Math.round(pw / 3), Math.round((2 * pw) / 3)]) for (let j = 1; j < ph - 1; j++) { const c = img.get(px0 + fx, py0 + j); if (V.includes(c) && c !== V[1]) { img.px(px0 + fx, py0 + j, V[V.indexOf(c) - 1]); if (img.get(px0 + fx + 1, py0 + j) === V[3]) img.px(px0 + fx + 1, py0 + j, V[4]); } }
  // the rollers: turned oak, a knob at each end; the vellum's shade under the head roller
  for (const ry2 of [y, y + h - 4]) { rect(img, x + 1, ry2, w - 2, 4, W[3]); rect(img, x + 1, ry2, w - 2, 1, W[5]); rect(img, x + 1, ry2 + 3, w - 2, 1, W[1]); for (const kx of [x - 2, x + w - 1]) { rect(img, kx, ry2 - 1, 3, 6, W[3]); rect(img, kx + 1, ry2 - 1, 2, 2, W[5]); rect(img, kx, ry2 + 4, 3, 1, W[1]); } }
  rect(img, px0, py0, pw, 1, V[1]);
  // the seal on its ribbon, hanging off the foot
  rect(img, x + 9, y + h - 1, 3, 6, CR[2]); rect(img, x + 11, y + h - 1, 1, 6, CR[3]); img.ellipse(x + 10.5, y + h + 7, 3.5, 3.5, (xx, yy, u, v) => CR[u - v > 0.5 ? 4 : Math.hypot(u, v) < 0.45 ? 2 : 3]);
}
// By the door, on a peg rail at a man's reach: his hat, and his sword hung by its belt.
const HAT = ['....kkkkk....', '...kKKKKKk...', '...kKKKKKk...', '...rrrrrrr...', 'kkkkkkkkkkkkk', '.kKKKKKKKKKk.'];
export function pegRail(img, x, y) {
  rect(img, x, y, 26, 4, W[3]); rect(img, x, y, 26, 1, W[4]); rect(img, x, y + 3, 26, 1, W[1]); for (const k of [6, 19]) { rect(img, x + k, y + 1, 2, 3, W[4]); rect(img, x + k, y + 4, 2, 1, W[1]); }
  img.blit(grid(HAT, { k: F.black[1], K: F.black[3], r: CR[2] }), x + 1, y - 3);
  // the belt looped over its peg, the sword hanging in it: a cup hilt and knuckle bow, the scabbard, its chape
  const sx = x + 19; for (let j = 0; j < 7; j++) { img.px(sx - 1 - Math.min(2, j >> 1), y + 4 + j, LE[3]); img.px(sx + 2 + Math.min(2, j >> 1), y + 4 + j, LE[2]); } rect(img, sx - 3, y + 11, 8, 2, LE[2]); rect(img, sx - 3, y + 11, 8, 1, LE[4]); rect(img, sx, y + 11, 2, 2, BZ[5]);
  rect(img, sx, y + 13, 3, 5, BZ[3]); rect(img, sx + 2, y + 13, 1, 5, BZ[5]); rect(img, sx, y + 13, 3, 1, BZ[6]); rect(img, sx - 3, y + 18, 9, 2, BZ[4]); rect(img, sx - 3, y + 18, 9, 1, BZ[6]);
  for (const [k, j] of [[-3, 17], [-4, 16], [-4, 15], [-3, 14], [-2, 13]]) img.px(sx + k, y + j, BZ[4]);
  for (let j = 0; j < 30; j++) { rect(img, sx, y + 20 + j, 3, 1, F.black[2]); img.px(sx + 2, y + 20 + j, F.black[4]); img.px(sx, y + 20 + j, F.black[1]); } rect(img, sx, y + 28, 3, 1, BZ[4]); rect(img, sx, y + 50, 3, 4, BZ[4]); img.px(sx + 2, y + 50, BZ[6]); img.px(sx + 1, y + 54, BZ[3]);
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
  P.lights.push({ x: x + 1, y: y - 13 }); lampPool(P, x + 1.5, y - 9, 22);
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
  lampPool(P, cx, ry - 6, 34, P.lm, false);
}
// a fender before the fire and the two firedogs behind it, on the layer the flames are drawn under
export function fender(img, cx, y0, hw = 31, dog = 19) {
  for (const d of [-22, 21]) { rect(img, cx + d, y0 - dog + 4, 2, dog - 4, IR[2]); rect(img, cx + d + 1, y0 - dog + 4, 1, dog - 4, IR[4]); rect(img, cx + d - 1, y0 - dog, 4, 4, BZ[5]); rect(img, cx + d + 1, y0 - dog, 2, 2, BZ[6]); rect(img, cx + d - 1, y0 - dog + 3, 4, 1, BZ[3]); }
  rect(img, cx - hw, y0 - 6, hw * 2, 2, BZ[4]); rect(img, cx - hw, y0 - 6, hw * 2, 1, BZ[6]); rect(img, cx - hw, y0 - 1, hw * 2, 1, BZ[3]);
  for (let k = -hw; k < hw; k += 5) rect(img, cx + k, y0 - 4, 2, 3, BZ[k % 2 ? 4 : 3]);
  for (const k of [-hw - 1, hw - 1]) { rect(img, cx + k, y0 - 9, 2, 9, BZ[4]); rect(img, cx + k, y0 - 10, 2, 2, BZ[6]); }
}
// A chimneypiece of dressed stone at a man's scale: the shelf at his chest, the opening wider than it is tall under
// a depressed arch (HEARTH: the same arch the fire's light is laid by). A ring of voussoirs under a hood mould on two
// stops, the bell on its keystone; a shaft with a cap and a base worked on each jamb; a trefoil sunk in each
// spandrel; the shelf on a cove, its nosing chamfered.
export const HEARTH = { w: 54, h: 40, k: 0.4 };
const BELL = ['....x....', '...xXx...', '..xxxXx..', '..xxxXx..', '..xxxXx..', '.xxxxXXx.', '.xxxxXXx.', 'xxxxxxXXx', '.........', '...xX....'];
export function chimneypiece(P, cx0, cw, y0) {
  const b = P.back, hx = cx0 + cw / 2, D = (x, y) => archD(x, y, hx, y0, HEARTH.w, HEARTH.h, HEARTH.k), spr = y0 - 19;
  dressed(b, cx0 + 2, y0 - 50, cw - 4, 50, S, { bh: 13, bw: 24, base: 4, seed: 54, gy: y0 });
  for (const sd of [-1, 1]) { const ex = hx + sd * 35, ey = y0 - 40, lobes = [[0, -2.6], [-2.4, 1.6], [2.4, 1.6]], inn = (x, y) => lobes.some(([a, c]) => Math.hypot(x + 0.5 - ex - a, y + 0.5 - ey - c) < 2.5);
    for (let y = ey - 7; y < ey + 7; y++) for (let x = ex - 7; x < ex + 7; x++) { const r = Math.hypot(x + 0.5 - ex, y + 0.5 - ey); if (inn(x, y)) b.px(x, y, S[inn(x, y - 1) && inn(x + 1, y) ? 2 : 1]); else if (r < 6.4) b.px(x, y, S[inn(x, y - 1) ? 5 : r > 5.4 ? (y < ey || x > ex ? 5 : 3) : 4]); } }
  for (let y = y0 - 50; y < y0; y++) for (let x = hx - 40; x < hx + 40; x++) { const d = D(x, y); if (d > 9.5) continue;
    if (d <= 0) b.px(x, y, F.black[y > y0 - 5 ? 2 : 0]);
    else if (d <= 6) b.px(x, y, S[d > 5 ? 5 : d < 1.2 ? 2 : (y < spr ? Math.floor(Math.atan2(spr - y, x - hx) * 5 + 30) % 2 : Math.floor((y0 - y) / 10) % 2) ? 5 : 4]);
    else if (y < spr + 3) b.px(x, y, S[d <= 7 ? 2 : d > 8.5 ? 5 : 4]); }
  for (const sx of [hx - 39, hx + 34]) { rect(b, sx, spr + 3, 5, 5, S[4]); rect(b, sx, spr + 3, 5, 1, S[5]); rect(b, sx, spr + 7, 5, 1, S[2]); rect(b, sx + 1, spr + 5, 3, 1, S[3]); }
  // the keystone, the bell cut on it
  rect(b, hx - 7, y0 - 50, 14, 13, S[4]); rect(b, hx + 6, y0 - 50, 1, 13, S[5]); rect(b, hx - 7, y0 - 50, 1, 13, S[2]); rect(b, hx - 6, y0 - 38, 12, 1, S[2]);
  BELL.forEach((row, j) => { for (let i = 0; i < 9; i++) if (row[i] !== '.') b.px(hx - 5 + i, y0 - 49 + j, S[row[i] === 'X' ? 7 : 6]); });
  // the jamb shafts: a cap under the stop, a base on the plinth
  for (const sx of [cx0 + 4, cx0 + cw - 9]) { for (let y = spr + 8; y < y0 - 7; y++) for (let k = 0; k < 5; k++) b.px(sx + k, y, S[[2, 4, 5, 5, 3][k]]);
    rect(b, sx - 1, spr + 8, 7, 3, S[4]); rect(b, sx - 1, spr + 8, 7, 1, S[5]); rect(b, sx - 1, spr + 10, 7, 1, S[2]);
    rect(b, sx - 2, y0 - 7, 9, 7, S[4]); rect(b, sx - 2, y0 - 7, 9, 1, S[5]); rect(b, sx + 6, y0 - 6, 1, 6, S[5]); rect(b, sx - 2, y0 - 6, 1, 6, S[2]); }
  // the shelf: a slab on a cove, its nosing chamfered, never as light as a floor
  for (const [dx, yy, c] of [[6, y0 - 58, 4], [7, y0 - 57, 4], [7, y0 - 56, 3], [6, y0 - 55, 3], [4, y0 - 54, 4], [3, y0 - 53, 3], [2, y0 - 52, 2], [1, y0 - 51, 1]]) rect(b, cx0 - dx, yy, cw + dx * 2, 1, S[c]);
  for (let x = cx0 - 6; x < cx0 + cw + 6; x += 26) rect(b, x + 25, y0 - 58, 1, 3, S[3]);
  // a chipped arris or two
  rect(b, cx0 + 2, y0 - 24, 2, 3, S[2]); rect(b, hx + 29, y0 - 3, 3, 3, S[2]);
  // The iron basket on its feet; three split logs in it (round in section, bark outside, the pale end grain to the
  // east, embers along the top). The live fire is drawn by src/hearths.js, under the fender and the firedogs.
  for (let k = -18; k < 18; k++) { b.px(hx + k, y0 - 6, IR[3]); if ((k + 18) % 6 === 0) for (let j = 0; j < 6; j++) b.px(hx + k, y0 - 6 + j, IR[2]); }
  for (const [lx, ly, lw] of [[-17, 9, 21], [-3, 9, 20], [-10, 13, 19]]) { for (let k = 0; k < lw; k++) for (let j = 0; j < 4; j++) { if ((j === 0 || j === 3) && (k === 0 || k >= lw - 1)) continue; if (j === 0 && (k < 2 || k >= lw - 2)) continue; b.px(hx + lx + k, y0 - ly + j, j === 0 ? A.ember[k % 5 === 2 ? 2 : 3] : j === 3 ? E.bark[0] : j === 1 ? E.bark[3] : E.bark[1]); }
    b.ellipse(hx + lx + lw - 2, y0 - ly + 2, 2, 2, (xx, yy, u, v) => (Math.hypot(u, v) < 0.5 ? W[3] : W[4])); }
  fender(P.tiles, hx, y0, 31, 14);
}
// the hearthstone: a slab let into the boards before the fire (laid after the floor is painted)
export function hearthstone(t, x0, x1, y0) { for (let x = x0; x < x1; x++) { const jt = (x - x0) % 31 === 30 || x === x0 || x === x1 - 1; for (let j = 0; j < 6; j++) t.px(x, y0 + j, S[jt ? (j === 0 ? 3 : 1) : j === 0 ? 6 : j === 1 ? 5 : j === 5 ? 2 : 4]); } }
// a candlestick in silver with a lit candle: a foot, a knop, a pan. The flame is the game's (P.lights).
export function candlestick(P, x, yb, h = 14, img = P.back) {
  const SV = A.silver; rect(img, x - 3, yb - 2, 7, 2, SV[2]); rect(img, x - 3, yb - 2, 7, 1, SV[4]); rect(img, x - 1, yb - 4, 3, 2, SV[2]); rect(img, x, yb - h + 2, 1, h - 6, SV[2]); rect(img, x + 1, yb - h + 2, 1, h - 6, SV[4]);
  rect(img, x - 1, yb - Math.round(h * 0.55), 3, 2, SV[3]); rect(img, x + 1, yb - Math.round(h * 0.55), 1, 1, SV[4]); rect(img, x - 2, yb - h + 1, 5, 1, SV[4]); rect(img, x - 1, yb - h + 2, 3, 1, SV[1]);
  rect(img, x, yb - h - 6, 2, 7, E.wax[1]); rect(img, x + 1, yb - h - 6, 1, 7, E.wax[2]); rect(img, x - 1, yb - h - 2, 1, 3, E.wax[1]);
  P.lights.push({ x: x + 1, y: yb - h - 14 }); lampPool(P, x + 1.5, yb - h - 10, 22);
}
// a clock for the mantel: a brass dial in an oak case under a little pediment
export function mantelClock(img, x, yb) { rect(img, x, yb - 11, 11, 11, W[3]); rect(img, x, yb - 11, 11, 1, W[5]); rect(img, x + 10, yb - 10, 1, 10, W[4]); rect(img, x, yb - 10, 1, 10, W[1]); rect(img, x - 1, yb - 2, 13, 2, BZ[4]); rect(img, x - 1, yb - 2, 13, 1, BZ[5]);
  for (let j = 0; j < 3; j++) rect(img, x + 3 - j, yb - 14 + j, 5 + j * 2, 1, W[j === 0 ? 5 : 3]);
  img.ellipse(x + 5.5, yb - 6.5, 3.5, 3.5, (xx, yy, u, v) => (Math.hypot(u, v) > 0.75 ? BZ[5] : PL[4])); rect(img, x + 5, yb - 8, 1, 3, F.black[0]); rect(img, x + 5, yb - 6, 3, 1, F.black[0]); }
// a rug seen edge on: it lies in the floor's top rows and never stands proud of the line he walks on. A gilt border
// inside each end, the fringe combed out past it.
export function rug(img, x0, x1, y0) {
  for (let x = x0; x < x1; x++) { const k = Math.min(x - x0, x1 - 1 - x), fr = k < 5, bord = k >= 5 && k < 8, u = (x - x0) % 14;
    if (fr) { if (k % 2 === 0) img.px(x, y0, PL[2]); continue; }
    img.px(x, y0, bord ? BZ[5] : u < 2 ? BZ[4] : CR[4]); img.px(x, y0 + 1, bord ? BZ[3] : CR[3]); img.px(x, y0 + 2, CR[1]); }
}
// a cobweb in a corner no broom reaches: (x, y) is the corner, sx the side it spreads to
export function cobweb(img, x, y, sx = -1) {
  for (const [dx, dy] of [[9, 1], [8, 5], [4, 8], [1, 10]]) for (let i = 1; i <= 10; i++) { const px = x + sx * Math.round((dx * i) / 10), py = y + Math.round((dy * i) / 10); if (i % 3) img.px(px, py, S[4]); }
  for (const r of [4, 8]) for (let a = 0; a <= 6; a++) { const t = (a / 6) * (Math.PI / 2); img.px(x + sx * Math.round(r * Math.cos(t) * 0.95), y + Math.round(r * Math.sin(t) * 0.9), S[3]); }
}
// Candle light, one rule for every flame in the room: an octagon of light a step up, warm, with a small heart two
// steps up round the flame; straight edges and 45 degree corners (a cut shape, never a compass line), falling on
// whatever is there. On the damask it is judged by the quarter lozenge of the weave (each is in the light or out of
// it), so its edge runs along the pattern's own diagonals. r: 22 for one candle, more for several together. Fire keeps its
// own key where the two meet.
export function lampPool(P, cx, cy, r, L = P.lm, heart = true) {
  for (let y = Math.floor(cy - r - 12); y <= cy + r + 12; y++) for (let x = Math.floor(cx - r - 12); x <= cx + r + 12; x++) { if (x < 0 || x >= L.w || y < 32 || y >= P.FLY) continue;
    let px = x + 0.5, py = y + 0.5; const bay = (P.dmk || []).find((q) => x >= q.x0 && x < q.x1 && y >= q.y0 && y < q.y1 && q.set.has((P.raw || P).back.get(x, y)) && !((P.raw || P).tiles.get(x, y) >>> 24));
    if (bay) { const a = Math.round((x - bay.cx + (y - bay.cy)) / 12) * 12, c = Math.round((x - bay.cx - (y - bay.cy)) / 12) * 12; px = bay.cx + (a + c) / 2; py = bay.cy + (a - c) / 2; }
    const dx = Math.abs(px - cx), dy = Math.abs(py - cy) * 1.15, d = Math.max(dx, dy, (dx + dy) * 0.72); if (d > r) continue;
    const hx = Math.abs(x + 0.5 - cx), hy = Math.abs(y + 0.5 - cy);
    L.add(x, y, heart && Math.max(hx, hy, (hx + hy) * 0.72) <= Math.min(7, r * 0.3) ? 2 : 1); const i = y * L.w + x; if (L.tint[i] !== 2) L.tint[i] = 1; }
}
