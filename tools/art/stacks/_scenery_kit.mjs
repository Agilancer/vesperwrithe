// The Long Library's prop kit: oak, brass, leather, book spines, shelving, ladders, lamp glass. Master ramps only.
export * from '../keep/_scenery_kit.mjs';
import { Img, Shape, render, idx, hash, E, Z, HP, Wd, I, BR, G, W, HL, CP, Lt, DP, St, FL, OL, done, block, bx, cy, cH, ba, mk, rod, postV, beamH, rivets, chainV, flame, cord } from '../keep/_scenery_kit.mjs';
export const OAK = E.wood, BRS = E.bronze, GRN = E.grass, PAR = E.wax;
// muted cloth and leather covers: [ramp, tone]
export const BKS = [[E.carpet, 1], [E.carpet, 2], [E.sky, 3], [E.sky, 4], [E.grass, 2], [E.grass, 3], [E.earth, 3], [E.earth, 4], [E.hall, 2], [E.hall, 3], [E.bronze, 2], [E.bronze, 3], [Z.shroud, 1], [Z.shroud, 2], [E.wood, 2], [HP.leather, 3], [Z.ragB, 2], [E.verdigris, 1], [E.deep, 4], [E.iron, 3]];
const gild = E.gold[2];
// one standing spine, x..x+w, ending at row yb, h tall; opts: lean (px the top shifts right), tone, bands, label
export function spine1(img, x, yb, w, h, set, o = {}) {
  const [R, b0] = set, b = b0 + (o.tone || 0), lean = o.lean || 0;
  for (let j = 0; j < h; j++) { const sh = Math.round(lean * (1 - j / (h - 1))) * 1, X = x + sh;
    for (let i = 0; i < w; i++) { let t = b + (i === 0 ? -1 : w >= 3 && i === w - 1 ? 1 : 0); if (j === 0) t += 1; if (j === h - 1) t -= 1;
      let c = idx(R, t); const r = j; if (w >= 3 && o.bands !== false && i > 0 && (r === 2 || r === h - 3) && h > 6) c = gild;
      if (o.label && w >= 3 && i > 0 && i < w - 0 && r >= 4 && r <= 5 && h >= 10) c = E.wax[i === w - 1 ? 0 : 1];
      img.px(X + i, yb - h + j, c); } } }
// a run of standing books across x0..x1 on a shelf whose board is at row yb; leaves a leaning book and gaps when asked
export function bookRow(img, x0, x1, yb, hmin, hmax, seed = 1, o = {}) {
  let x = x0, k = 0; const end = o.lean ? x1 - o.lean - 1 : x1;
  while (x < end) { if (o.gap && hash(k, seed, 5) < o.gap) { x += 2 + ((hash(k, seed, 6) * 3) | 0); k++; continue; }
    let w = 2 + ((hash(k, seed, 1) * 3) | 0) % 3 + (hash(k, seed, 9) > 0.82 ? 1 : 0); if (x + w > end) w = end - x; if (w < 2) break;
    // runs of a set: neighbours often share a binding
    const set = k > 0 && hash(k, seed, 11) > 0.7 ? BKS[(hash(k - 1, seed, 3) * BKS.length) | 0] : BKS[(hash(k, seed, 3) * BKS.length) | 0];
    const h = Math.min(o.max ?? 99, hmin + Math.round(hash(k, seed, 2) * (hmax - hmin)));
    spine1(img, x, yb, w, h, set, { tone: hash(k, seed, 4) > 0.7 ? 1 : hash(k, seed, 4) < 0.2 ? -1 : 0, bands: hash(k, seed, 8) > 0.2, label: hash(k, seed, 12) > 0.55 });
    x += w; k++; }
  if (o.lean && end + o.lean + 1 <= x1) { const h = hmax; spine1(img, x + 1, yb, 3, h, BKS[(hash(77, seed, 3) * BKS.length) | 0], { lean: Math.min(o.lean, x1 - x - 4) }); }
  return x; }
// books lying in a stack, fore-edges toward us: n volumes of width about w, with cover boards above and below the pages
export function flatStack(img, cx, yb, w, n, seed = 1, hs = 4) {
  let y = yb;
  for (let k = 0; k < n; k++) { const ww = w - ((hash(k, seed, 1) * 5) | 0), off = Math.round((hash(k, seed, 2) - 0.5) * 4), h = hs + (hash(k, seed, 3) > 0.6 ? 1 : 0), set = BKS[(hash(k, seed, 4) * BKS.length) | 0], x0 = cx - (ww >> 1) + off;
    for (let j = 0; j < h; j++) for (let i = 0; i < ww; i++) { const cover = j === 0 || j === h - 1; let c;
      if (cover) c = idx(set[0], set[1] + (j === 0 ? 1 : -1)); else c = E.wax[i === ww - 1 ? 0 : 1];
      if (i === 0) c = idx(set[0], set[1] - 1); if (j === 1 && i > 0 && h >= 5 && !cover) c = E.wax[2];
      img.px(x0 + i, y - h + j, c); }
    y -= h; } return y; }
// a bookcase body: oak sides, plinth, cornice, a back board, shelves with books. Returns the shelf board rows.
export function bookcase(img, x, y, w, h, o = {}) {
  const seed = o.seed ?? 1, n = o.shelves ?? 4, side = o.side ?? 4, plinth = o.plinth ?? 5, top = o.top ?? 4;
  const inner = { x: x + side, y: y + top, w: w - side * 2, h: h - top - plinth }, pitch = inner.h / n;
  // dark back board, lit light-fall: a shadow under each shelf
  for (let j = 0; j < inner.h; j++) for (let i = 0; i < inner.w; i++) img.px(inner.x + i, inner.y + j, OAK[(i + ((j / pitch) | 0)) % 9 === 0 ? 0 : 1]);
  const rows = [];
  for (let s = 0; s < n; s++) { const yb = Math.round(inner.y + (s + 1) * pitch) - 3, ytop = Math.round(inner.y + s * pitch);
    rows.push(yb);
    if (!(o.empty && o.empty.includes(s))) {
      if (o.flat && o.flat[s]) { const [cnt, wid] = o.flat[s]; bookRow(img, inner.x + 1, inner.x + inner.w - wid - 3, yb, Math.max(5, pitch - 9), pitch - 6, seed + s * 7, { gap: 0.04, max: yb - ytop - 3 }); flatStack(img, inner.x + inner.w - (wid >> 1) - 2, yb, wid, cnt, seed + s); }
      else bookRow(img, inner.x + 1, inner.x + inner.w - 1, yb, Math.max(6, pitch - 11), pitch - 5, seed + s * 7, { gap: o.gap ?? 0.05, lean: s % 2 ? 4 : 0, max: yb - ytop - 3 }); }
    // the board: lit front edge over a dark underside
    img.hline(inner.x, inner.x + inner.w - 1, yb, OAK[5]); img.hline(inner.x, inner.x + inner.w - 1, yb + 1, OAK[4]); img.hline(inner.x, inner.x + inner.w - 1, yb + 2, OAK[1]); }
  // sides
  postV(img, x, y, side, h, OAK, 3, { grain: (i, j) => (hash(i, j >> 3, seed) > 0.8 ? -1 : 0) }); postV(img, x + w - side, y, side, h, OAK, 3, { grain: (i, j) => (hash(i + 5, j >> 3, seed) > 0.8 ? -1 : 0) });
  // cornice and plinth
  block(img, x - 1, y, w + 2, top, OAK, 4); img.hline(x - 1, x + w, y + top - 1, OAK[1]); img.hline(x, x + w - 1, y + top, OAK[0]);
  block(img, x - 1, y + h - plinth, w + 2, plinth, OAK, 3, { hi: 1 }); img.hline(x - 1, x + w, y + h - plinth + 1, OAK[2]);
  return rows; }
// a ladder seen from the front: two rails with rungs every `pitch` px; lean shifts the top by lean px
export function ladder(img, x0, yb, w, h, lean = 0, pitch = 15, R = OAK, b = 4) {
  const X = (y) => Math.round(lean * (yb - y) / h);
  for (let y = yb; y > yb - h; y--) { const s = X(y); postV(img, x0 + s, y, 3, 1, R, b); postV(img, x0 + w - 3 + s, y, 3, 1, R, b); }
  for (let y = yb - 8; y > yb - h + 4; y -= pitch) { const s = X(y); for (let i = 3; i < w - 3; i++) { img.px(x0 + s + i, y, R[b + 1]); img.px(x0 + s + i, y + 1, R[b - 1]); } img.px(x0 + s + 1, y, BRS[5]); img.px(x0 + s + w - 2, y, BRS[5]); } }
// a glass shade of a lamp (turned), amber or green: pts is a lathe profile about cx
export function shade(img, cx, pts, R = E.grass, b = 4) { const sh = new Shape(img.w, img.h); sh.turn(cx, pts, 1); render(img, sh, { 1: { R, b, mode: 'cyl', hi: 1 } }); return sh; }
// a brass band / fitting
export function brassH(img, x0, x1, y, h = 2) { for (let j = 0; j < h; j++) for (let x = x0; x <= x1; x++) img.px(x, y + j, BRS[j === 0 ? 6 : j === h - 1 ? 3 : 5]); }
// a candle in a holder: brass cup on a short stem; returns the wick point
export function candleIn(img, x, yb, h = 6) { for (let j = 0; j < h; j++) { img.px(x, yb - 1 - j, E.wax[1]); img.px(x + 1, yb - 1 - j, E.wax[2]); }
  img.px(x, yb, BRS[4]); img.px(x + 1, yb, BRS[5]); img.px(x - 1, yb, BRS[3]); img.px(x + 2, yb, BRS[4]); img.px(x - 1, yb + 1, BRS[2]); img.px(x, yb + 1, BRS[3]); img.px(x + 1, yb + 1, BRS[4]); img.px(x + 2, yb + 1, BRS[3]);
  img.px(x + 1, yb - h - 1, I[1]); return [x + 1, yb - h - 1]; }
// a round dial face-on, brass rim, parchment face, ticks
export function dial(img, cx, cy, r, o = {}) { for (let y = -r - 1; y <= r + 1; y++) for (let x = -r - 1; x <= r + 1; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r) continue; const l = (x - y) / (d * 1.41 + 0.01);
  if (d > r - 1.6) img.px(cx + x, cy + y, idx(BRS, 4 + (l > 0.4 ? 2 : l > -0.2 ? 1 : -1))); else img.px(cx + x, cy + y, E.wax[d > r - 2.6 ? 0 : (x - y) > r * 0.5 ? 2 : 1]); } }
export { Img, Shape, render, idx, hash, E, Z, HP, Wd, I, BR, G, W, HL, CP, Lt, DP, St, FL, OL, done, block, bx, cy, cH, ba, mk, rod, postV, beamH, rivets, chainV, flame, cord };
// an antique globe: sea in muted blue, land in sepia, one meridian and the equator inked, banded shading under the upper-right light
export function globe(img, cx, cy, r, o = {}) {
  const land = o.land || [[-0.35, -0.15, 0.4, 0.28], [0.3, 0.35, 0.3, 0.22], [0.45, -0.3, 0.2, 0.3], [-0.5, 0.5, 0.2, 0.15], [0.0, -0.7, 0.35, 0.12]];
  for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y++) for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x++) { const u = (x + 0.5 - cx) / r, v = (y + 0.5 - cy) / r; if (u * u + v * v > 1) continue;
    const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = u * 0.5 - v * 0.55 + nz * 0.65, t = l > 0.75 ? 3 : l > 0.45 ? 2 : l > 0.1 ? 1 : 0;
    let isLand = false; for (const [lx, ly, rx, ry] of land) if (((u - lx) / rx) ** 2 + ((v - ly) / ry) ** 2 < 1 && nz > 0.15) isLand = true;
    let c = o.sea ? idx(o.sea[0], o.sea[1] + t) : idx(E.sky, 3 + t); if (isLand) c = idx(o.land2 || E.hall, 2 + t);
    if (Math.abs(v) < 0.07) c = idx(o.land2 && false ? E.hall : E.earth, 2 + (t > 1 ? 1 : 0)); if (Math.abs(u - 0.15 * (v > 0 ? 1 : -1) * 0) - 0.0 < 0.001 && Math.abs(u) < 0.06) c = idx(E.earth, 2 + (t > 1 ? 1 : 0));
    img.px(x, y, c); } }
