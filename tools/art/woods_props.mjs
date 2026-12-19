// The Gallowswood's set pieces, authored one by one at the hero's scale (he is 62 px tall: a door is 72, a storey 80 to
// 96, a cage hangs well over his head). PROPS[stretch][name]() returns [img, ox, oy] with the foot on the ground line.
// Fire and lantern light is painted into the piece itself (`warm`: close to the flame, ends where the thing ends); the
// flame is the game's own (src/woods.js FLAMES says where each piece burns).
import { vnoise, fbm, moonOn, domeN, stoneAt, slab } from './woods_kit.mjs';
import { Img, hash, rng, clamp, lerp, idx, cylTone, bayer, trunk, branch, roots, mass, lobe, leaves, fringe, hang, boulder, menhir, drystone, logSide, logEnd, logWall, post, beam, boards, thatch, rope, chain, noose, crow, warm, outline, knot,
  EA, GR, ST, NW as WD, IR, BK, LF, RT, MO, CL, FOL, OLV, BIR, YEW, CHAR, ASH, GRAVE, AUT, ROPE, GROT, BONE, RAG, DIRT, FLAME, EMB, HEATH, THATCH, LICH, WAT, HIDE, WOLF, SACK, OL, E, FB, Z } from './woods_kit.mjs';
import { bellDevice } from './env.mjs';
import { PACK } from './palette.mjs';
// straw, canvas and cloth with no flame near them: by the moon they are dun, not gold (a master ramp)
const DUN = PACK.dun;
import { cart as bmCart, wheel as bmWheel } from './bm_props.mjs';

const R = (img, x, y, w, h, c) => img.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h), c);
// dressed stone block: lit top and east edge, dark foot
const block = (img, x, y, w, h, b = 3, RR = ST) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, y + j, idx(RR, j === 0 ? b + 2 : i >= w - 2 ? b + 1 : j === h - 1 ? b - 2 : i === 0 ? b - 1 : (hash((x + i) >> 2, (y + j) >> 2, 7) > 0.84 ? b - 1 : b))); };
const skull = (img, x, y) => { for (const [i, j, t] of [[1, 0, 3], [2, 0, 3], [3, 0, 2], [0, 1, 3], [1, 1, 3], [2, 1, 3], [3, 1, 3], [4, 1, 2], [0, 2, 2], [1, 2, 0], [2, 2, 3], [3, 2, 0], [4, 2, 2], [1, 3, 2], [2, 3, 1], [3, 3, 2], [1, 4, 1], [2, 4, 2], [3, 4, 1]]) img.px(x + i, y + j, BONE[t]); };
// an iron lantern, 9 x 13, its panes alight; (x, y) its top middle
const lantern = (img, x, y) => { for (let j = 0; j < 13; j++) for (let i = -4; i <= 4; i++) { const e = Math.abs(i) === 4 || j === 0 || j === 12 || j === 3; if (j < 3 && Math.abs(i) > 2 - 0) { if (j === 2 || Math.abs(i) < 4) img.px(x + i, y + j, IR[3]); continue; } img.px(x + i, y + j, e ? IR[i > 0 ? 4 : 2] : i === 0 ? IR[2] : FLAME[j < 8 ? 3 : 2]); } img.px(x, y - 1, IR[4]); img.px(x, y - 2, IR[3]); };
// smoke standing up from (x, y), h tall, leaning east on the wind: a plume in two or three flat values (its east side
// lit by the moon, its west and under its billows a step down), widening as it rises and narrowing again to wisps that
// break up toward its head; its edges torn by the wind. R a ramp (b its body's step), or one colour. Lay it after the
// piece's outline, behind what's there already.
const smoke = (img, x, y, h, R = ASH, w0 = 4, b = 2) => { const one = !Array.isArray(R), sd = x * 7 + y;
  for (let j = 0; j < h; j++) { const f = j / h, cx = x + j * 0.3 + Math.sin(j / 10) * 2 + (fbm(0, j, 14, sd) - 0.5) * 5, hw = (w0 + j * 0.13) * (1 - Math.max(0, f - 0.55) * 1.6);
    for (let i = -Math.ceil(hw + 3); i <= hw + 3; i++) { const X = Math.round(cx + i), Y = y - j, e = Math.abs(i) / Math.max(0.6, hw) + (fbm(X, Y, 7, sd + 1) - 0.5) * 1.1; if (e > 1 || img.a(X, Y)) continue;
      if (f > 0.5 && fbm(X, Y, 5, sd + 3) < (f - 0.5) * 1.4) continue;   // its head breaking into wisps
      if (one) { img.px(X, Y, R); continue; }
      const g = fbm(X + 1, Y - 1, 6, sd + 2) - fbm(X - 1, Y + 1, 6, sd + 2); img.px(X, Y, idx(R, b - 1 + (i > hw * 0.2 ? 1 : 0) + (g > 0.05 ? 1 : 0) - (f > 0.7 ? 1 : 0))); } } };
const adiff = (a, b) => Math.abs((((a - b) % 6.2832) + 9.4248) % 6.2832 - 3.1416);
// The sawn end of a log (rx by ry), lit from the upper right: a ring of bark of its own thickness (fissured, the moon on
// its upper right), the pale sapwood in it, and the end grain: rings round a pith set off the middle (the tree grew
// leaning), a step darker on each ring's late wood, a check or two split out from the pith, the face a step paler
// toward the moon. o.sector [a0, a1]: a split piece, only that wedge of it, its split faces raw and pale.
function logFace(img, cx, cy, rx, ry, seed, o = {}) {
  const R = o.R || RT, BR = o.BR || BK, b = o.b ?? 3, r = rng(seed), sec = o.sector, px = sec ? 0 : (r() - 0.5) * rx * 0.5, py = sec ? 0 : (r() - 0.5) * ry * 0.5, bt = 1.1 + r() * 1.2;
  const checks = Array.from({ length: sec ? 0 : 1 + Math.floor(r() * 2.4) }, () => [r() * 6.2832, 0.45 + r() * 0.45]);
  const inSec = (a) => !sec || ((((a - sec[0]) % 6.2832) + 6.2832) % 6.2832) <= sec[1] - sec[0];
  for (let y = Math.floor(cy - ry - 1); y <= cy + ry + 1; y++) for (let x = Math.floor(cx - rx - 1); x <= cx + rx + 1; x++) {
    const dx = (x + 0.5 - cx) / rx, dy = (y + 0.5 - cy) / ry, a = Math.atan2(dy, dx), rr = Math.hypot(dx, dy), re = 1 + (vnoise(a * 2.2 + 20, 3, 1, seed) - 0.5) * 0.16;
    if (rr > re || !inSec(a)) continue;
    const rim = (re - rr) * Math.min(rx, ry), lit = Math.cos(a + 0.85);
    let face = 99; if (sec) for (const s of sec) face = Math.min(face, Math.abs(-(x + 0.5 - cx) * Math.sin(s) + (y + 0.5 - cy) * Math.cos(s)));
    let c;
    if (rim < bt && face > 0.9) { let t = 2 + (lit > 0.45 ? 2 : lit > -0.15 ? 1 : 0); if (hash(Math.floor((a + 3.2) * rx * 0.6), 1, seed) > 0.72) t -= 1; c = idx(BR, t); }
    else if (rim < bt + 1 && face > 0.9) c = idx(R, b + 1 + (lit > 0.3 ? 1 : 0));   // the sapwood
    else { const qx = x + 0.5 - cx - px, qy = (y + 0.5 - cy - py) * (rx / ry), d = Math.hypot(qx, qy), ring = (d + (fbm(x, y, 4, seed) - 0.5) * 1.8) / 1.9, fr = ring - Math.floor(ring);
      let t = b + (fr < 0.3 ? -1 : 0) + (dx - dy > 0.95 ? 1 : 0) - (dx - dy < -0.95 ? 1 : 0);
      for (const [ca, cl] of checks) if (adiff(Math.atan2(qy, qx), ca) * d < 0.7 && d > 1 && d < cl * rx) t = b - 2;
      if (d < 1.1) t = b - 2;
      if (face < 1.1) t = b - 1;   // the split, in shadow
      c = idx(R, t); }
    img.px(x, y, c); }
}
// Logs stacked end on from x0 to x1 above yb, rows of them rowH apart: sawn ends of their own sizes (rad0 to
// rad0 + rspan), some split in two, packed as they came, the dark deep between them; gaps (0..1) of the top row left
// out; ash and dust on the top logs. Every log's rim is in reach of the top of its row.
function logStack(img, x0, x1, yb, rows, rad0, rspan, rowH, seed, gaps = 0) { const r = rng(seed), logs = [];
  // every row under the top one set half a log over, its logs in the saddles of the row under it; the top row starts at
  // the stake, so its tops stand level with the block's
  for (let row = 0; row < rows; row++) { const top = row === rows - 1; let x = x0 + (top ? 0 : (row & 1) * rad0) + r() * 1.5; const y0 = yb - row * rowH;
    if (!top && (row & 1)) { const hr = rad0 * 0.55; logs.push([x0 + hr, y0 - hr - 1, hr, true]); }   // a split half against the stake, where the row starts half a log over
    for (;;) { let rad = rad0 + r() * rspan; const left = x1 - x; if (left < rad0 * 1.1) break;
      if (x + rad * 2 > x1) rad = left / 2;   // the row's last log: one that fits what's left to the stake, no slot by it
      if (top && r() < gaps && x + rad * 4 < x1) { x += rad * 2 + 1; continue; } logs.push([x + rad, y0 - rad + (r() - 0.5) * 1.4, rad]); x += rad * 2 - 0.5 + r() * 0.9; } }
  for (let y = Math.round(yb - (rows - 1) * rowH - rad0 * 0.5); y <= yb; y++) for (let x = x0 + 1; x < x1; x++) img.px(x, y, BK[0]);   // the dark between them up to the top row's middle, so nothing shows through the pile; over that the gaps are sky
  for (const [x, y, rad] of logs) img.ellipse(x, y + 0.5, rad + 1.4, rad + 1.6, BK[0]);
  // the end grain in the moon's dun: no flame near a woodpile
  const G = { R: DUN, b: 2 };
  for (const [i, [x, y, rad, half]] of logs.entries()) { const q = 0.94 + hash(i, 6, seed) * 0.1, sd = seed * 13 + i * 3;
    if (half) { logFace(img, x, y, rad, rad, sd, { ...G, sector: [-Math.PI / 2, Math.PI / 2] }); continue; }
    if (hash(i, 5, seed) > 0.8) { const s = hash(i, 7, seed) * 6.28; for (const h of [0, 1]) { const a = s + h * Math.PI; logFace(img, x + Math.cos(a + 1.5708) * 0.7, y + Math.sin(a + 1.5708) * 0.7, rad * q, rad, sd + h, { ...G, sector: [a, a + Math.PI] }); } }
    else logFace(img, x, y, rad * q, rad, sd, G); }
  for (let x = x0 - 2; x < x1 + 2; x++) { let y = 0; while (y < img.h && !img.a(x, y)) y++; if (y >= img.h - 4) continue; if (hash(x, 1, seed) > 0.35) img.px(x, y, ASH[x > (x0 + x1) / 2 ? 4 : 3]); if (hash(x, 2, seed) > 0.7) img.px(x, y + 1, ASH[2]); } }
// The woodpile in the poachers' camp, a block he climbs (src/woods.js lays it 80 by 48): sawn and split billets four
// rows high between two stakes, the top row full, so its logs' tops stand at the block's top.
export function woodpile() { const W = 82, H = 50, img = new Img(W, H); logStack(img, 2, W - 2, H - 1, 4, 5.4, 1.1, 11.6, 55);
  for (const [x, sd] of [[1, 6], [W - 2, 7]]) trunk(img, x, 4, H, 3, { wb: 4, seed: sd, style: 'oak' });
  outline(img, OL); return [img, 1, H - 1]; }
// a billet seen side on from (x0, y0) to (x1, y1), d thick: bark, round across its thickness and lit on its upper side;
// o.burn: the end at (x1, y1) charred and alight
function billet(img, x0, y0, x1, y1, d, seed, o = {}) { const R = o.R || BK, L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, nx = -uy, ny = ux;
  for (let s = 0; s <= L; s += 0.5) for (let q = -d / 2; q <= d / 2; q += 0.5) { const X = Math.round(x0 + ux * s + nx * q), Y = Math.round(y0 + uy * s + ny * q), v = (q + d / 2) / d, up = ny < 0 ? 1 - v : v;
    let c = idx(R, 2 + (up > 0.7 ? 2 : up > 0.4 ? 1 : 0) - (hash(Math.floor(s / 4), Math.floor(v * 3), seed) > 0.78 ? 1 : 0));
    if (o.burn && s > L - 5) c = s > L - 2 ? EMB[up > 0.5 ? 3 : 2] : CHAR[up > 0.5 ? 2 : 0];
    img.px(X, Y, c); } }

// Sods laid in courses over a mound (a charcoal clamp, a turf hut), painted where inside(x, y): the courses run round
// it (course(x, y) the height up the surface), wandering, each sod a length along its course (arc(x, y): narrower
// toward the edges, where the surface turns away) with its own wobbling ends. Nothing is laid true: a seam shows only
// here and there, a step darker than the sod, and every sod is lumpy (a field of bumps, each lit on its upper right
// and shadowed under). mat(x, y, id, L, lip, seam, bump) gives each pixel's colour: L the moon on the surface there
// (from nrm(x, y)), lip the sod's upper edge, seam where it meets the next, bump -1..1 its lumps.
function sods(img, inside, nrm, course, arc, mat, o = {}) {
  const CH = o.ch ?? 8, SW = o.sw ?? 13, sd = o.seed ?? 1;
  const id = (x, y) => { const cc = (course(x, y) + (fbm(x, y, 14, sd) - 0.5) * 6) / CH, ci = Math.floor(cc), w = SW * (0.75 + hash(ci, 1, sd) * 0.6);
    return ci * 4096 + Math.floor((arc(x, y) + (fbm(x, y, 5, sd + ci) - 0.5) * 7 + hash(ci, 2, sd) * w) / w) + 2048; };
  const hgt = (x, y) => fbm(x, y, 5, sd + 61);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { if (!inside(x, y)) continue; const k = id(x, y), [nx, ny, nz] = nrm(x, y), L = moonOn(nx, ny, nz);
    const g = (hgt(x + 1, y - 1) - hgt(x - 1, y + 1)) * 9, bump = g > 0.55 ? 1 : g < -0.55 ? -1 : 0;
    const seam = ((inside(x + 1, y) && id(x + 1, y) !== k) || (inside(x, y + 1) && id(x, y + 1) !== k)) && hash(x >> 1, y >> 1, sd + 3) > 0.3;
    img.px(x, y, mat(x, y, k, L, !seam && inside(x, y - 1) && id(x, y - 1) !== k, seam, bump)); } }
const band = (L) => (L > 0.62 ? 2 : L > 0.32 ? 1 : L > -0.05 ? 0 : -1);   // the moon on a round surface, in hard bands

// ================================================================ 1. the wood's edge
// A post-and-rail fence along the road (src/woods.js fence lays it), a piece to a column, so it follows the ground: level
// ('f'), raked up ('u') or down ('d') over a bank a row to the column, three split-oak rails kept at their heights over
// the ground (lit along the top, a dark belly, the grain in short splits), and where the piece has one, a riven post at
// its west end (40 px, lower and lighter than the gate's), its top weathered to a slant, the rails let into it. Three
// variants: v1's low rail sags, v2's middle rail is split along and moss sits on its top rail, v0's post has lichen.
// Nothing is outlined where a piece meets the next (the rails run on); only the rails' own top and belly, and the post.
// fcE: the last post, where the fence ends against a hedge. Origin: the ground at the piece's west end.
export function fencePiece(kind, hasPost, v = 0) {
  const W = 19, H = 66, G0 = kind === 'd' ? 46 : 62, img = new Img(W, H), X = (px) => px + 1;
  const g = (px) => G0 + (kind === 'u' ? -px : kind === 'd' ? px : 0);
  const RAILS = [12, 23, 34];
  if (kind !== 'e') for (const [ri, h] of RAILS.entries()) for (let px = 0; px <= 16; px++) {
    const sag = v === 1 && ri === 0 && px > 4 && px < 12 ? 1 : 0, yT = g(px) - h - 1 + sag;
    const split = v === 2 && ri === 1 && px > 2 && px < 13, moss = v === 2 && ri === 2 && px > 5 && px < 11;
    img.px(X(px), yT - 1, OL); img.px(X(px), yT, moss ? MO[px === 6 || px === 10 ? 3 : 4] : WD[hash(px >> 2, ri, v + 40) > 0.5 ? 4 : 5]);
    img.px(X(px), yT + 1, split ? WD[1] : WD[hash((px + ri * 5) >> 1, ri, v + 41) > 0.82 ? 2 : 3]); img.px(X(px), yT + 2, WD[1]); img.px(X(px), yT + 3, OL); }
  if (hasPost || kind === 'e') { const top = g(0) - 40, foot = g(0) + 3, cut = (i) => top + (i >= 3 ? 1 : 0);   // the top falls a px to the east
    for (let i = -1; i <= 5; i++) for (let y = cut(Math.max(0, Math.min(4, i))) - 1; y <= foot; y++) {
      const ii = Math.max(0, Math.min(4, i)), c = i === -1 || i === 5 || y === cut(ii) - 1 ? OL : y === cut(ii) ? WD[ii >= 3 ? 4 : 5] : WD[ii === 0 ? 1 : ii === 4 ? 4 : ii === 1 ? 2 : 3];
      img.px(X(i), y, c); }
    for (let y = top + 6; y < top + 16 + v * 4; y++) img.px(X(2), y, WD[1]);   // the riven crack down it
    if (v === 0) { R(img, X(1), top + 22, 3, 2, LICH[2]); img.px(X(2), top + 24, LICH[1]); } }
  return [img, 1, G0];
}
export function fenceSet() { const out = {};
  for (const k of ['f', 'u', 'd']) for (const p of [0, 1]) for (let v = 0; v < 3; v++) out['fc' + k + (p ? 'P' : 'N') + v] = () => fencePiece(k, !!p, v);
  out.fcE = () => fencePiece('e', true, 1); return out; }
const P1 = {
  // the wayside cross where the Long Road enters the trees: a wheel-headed cross on three worn steps
  cross() { const W = 64, H = 128, img = new Img(W, H), cx = 32;
    for (let k = 0; k < 3; k++) block(img, cx - 28 + k * 7, H - 9 * (k + 1), 56 - k * 14, 9, 3);
    for (let y = 34; y < H - 27; y++) { const w = 7 + Math.round((y - 34) / 22); for (let i = -w; i < w; i++) img.px(cx + i, y, idx(ST, 3 + (i >= w - 3 ? 1 : i < -w + 2 ? -1 : 0) - (hash(i >> 1, y >> 3, 3) > 0.85 ? 1 : 0))); }
    img.ellipse(cx, 26, 17, 17, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.72 ? idx(ST, 3 + (u - v > 0.5 ? 2 : u - v < -0.6 ? -1 : 0)) : 0; });
    for (let y = 6; y < 46; y++) for (let i = -5; i < 5; i++) img.px(cx + i, y, idx(ST, y === 6 ? 6 : i >= 3 ? 5 : i < -3 ? 2 : 4)); for (let x = cx - 20; x < cx + 20; x++) for (let j = 0; j < 9; j++) img.px(x, 21 + j, idx(ST, j === 0 ? 6 : j === 8 ? 2 : x >= cx + 18 ? 5 : 4));
    for (let y = 60; y < 84; y++) if (fbm(0, y, 6, 61) > 0.55) img.px(cx - 2 + Math.round(fbm(1, y, 14, 61) * 3), y, ST[2]);   // a weathered crack (no marks cut in it)
    for (let x = 6; x < 58; x++) if (hash(x >> 2, 1, 5) > 0.45) { img.px(x, H - 1, MO[3]); img.px(x, H - 2, MO[4]); } for (const [x, y] of [[cx - 5, 90], [cx + 2, 76], [cx - 3, 50]]) { R(img, x, y, 3, 2, LICH[2]); R(img, x + 1, y + 2, 2, 1, LICH[1]); }
    outline(img, ST[0]); return [img, cx, H - 1]; },
  // a five-bar field gate, shut, hung in the fence by the road (src/woods.js fence): the hanging post at its west end and
  // the shutting post at its east, both standing in the ground (the fence's own posts are lower and lighter), a brace
  // from the foot of the hanging stile up to the top of the shutting one, two iron straps on their pins and a hasp.
  // Its origin is the foot of the hanging post's west face, on the ground: the shutting post stands 80 px east, on the
  // fifth column's line, where the fence goes on.
  gate5() { const W = 88, H = 54, G = H - 3, img = new Img(W, H); post(img, 1, 2, 7, H - 2, { b: 2 }); post(img, 81, 6, 6, H - 6, { b: 2 });
    for (let k = 0; k < 5; k++) beam(img, 8, 10 + k * 8, 73, 4, { b: 2 }); for (const x of [8, 43, 77]) post(img, x, 8, 4, 38, { b: 3 });
    for (let i = 0; i < 65; i++) { img.px(10 + i, 44 - Math.round(i * 0.5), WD[4]); img.px(10 + i, 45 - Math.round(i * 0.5), WD[2]); }
    for (const y of [11, 43]) { R(img, 3, y, 12, 2, IR[2]); R(img, 3, y, 12, 1, IR[3]); R(img, 5, y - 1, 2, 4, IR[1]); img.px(5, y - 1, IR[4]); }
    R(img, 76, 27, 8, 2, IR[2]); R(img, 76, 27, 8, 1, IR[4]); R(img, 82, 26, 2, 4, IR[1]);
    for (const [x, y] of [[82, 18], [3, 30]]) { R(img, x, y, 3, 2, LICH[2]); R(img, x + 1, y + 2, 2, 1, LICH[1]); }
    outline(img, OL); return [img, 1, G]; },
  // A scarecrow left standing in the last field: a pole and a cross-stick, a sack head (its mouth stitched, two dark
  // buttons) under a slouch hat, a coat gone to rags: its cloth hangs in folds (each lit on its east side), its hem in
  // strips of no two lengths, a patch sewn on, straw out of its cuffs and its collar; a crow on the stick.
  scarecrow() { const W = 70, H = 112, img = new Img(W, H), cx = 35; post(img, cx - 2, 26, 4, H - 26, { b: 1 }); beam(img, 6, 40, 58, 4, { b: 1 });
    const hem = (x) => 78 + Math.round(fbm(x, 0, 3, 21) * 14) + (hash(x >> 1, 1, 22) > 0.7 ? 4 : 0);
    img.poly([[cx - 16, 40], [cx + 16, 40], [cx + 21, 96], [cx - 21, 96]], (x, y) => { if (y > hem(x)) return 0; const f = fbm(x * 3, y * 0.4, 6, 23), fl = fbm(x * 3 + 2, y * 0.4, 6, 23);
      let t = 2 + (x > cx + 6 ? 1 : x < cx - 10 ? -1 : 0) + (f > 0.62 ? 1 : f < 0.36 ? -1 : 0) + (fl - f > 0.06 ? 1 : 0); if (y > hem(x) - 2) t -= 1; return idx(DUN, t); });   // folds hanging, their lips lit
    for (const [x0, s] of [[6, -1], [64, 1]]) { R(img, x0 - (s < 0 ? 0 : 12), 38, 14, 8, DUN[2]); R(img, x0 - (s < 0 ? 0 : 12), 38, 14, 1, DUN[3]); for (let k = 0; k < 7; k++) { const y = 41 + k, L = 4 + (k * 5) % 4; for (let i = 0; i < L; i++) img.px(x0 + s * i, y + (i >> 2), DUN[1 + ((k + i) % 3)]); } }   // straw from the cuffs
    for (let y = 58; y < 70; y++) for (let x = cx + 2; x < cx + 12; x++) img.px(x, y, y === 58 || y === 69 || x === cx + 2 || x === cx + 11 ? ((x + y) & 1 ? DUN[3] : DUN[0]) : idx(ASH, 2 + (x > cx + 8 ? 1 : 0)));   // the patch
    img.ellipse(cx, 26, 8, 9, (x, y, u, v) => idx(DUN, 3 + (u > 0.3 ? 1 : u < -0.5 ? -1 : 0) - (v > 0.55 ? 1 : 0) - (hash(x, y, 24) > 0.85 ? 1 : 0))); R(img, cx - 4, 24, 2, 2, DUN[0]); R(img, cx + 2, 24, 2, 2, DUN[0]); for (let x = cx - 3; x < cx + 4; x++) img.px(x, 30 + ((x & 1) ? 1 : 0), SACK[0]);
    R(img, cx - 14, 16, 28, 3, RAG[0]); R(img, cx - 14, 16, 28, 1, RAG[2]); img.poly([[cx - 8, 16], [cx - 5, 5], [cx + 6, 7], [cx + 8, 16]], (x, y) => idx(RAG, x > cx + 2 ? 2 : 1)); R(img, cx - 7, 13, 15, 2, RAG[0]);   // the hat, its band
    for (let k = 0; k < 7; k++) { const x = cx - 7 + k * 2 + (k & 1); for (let j = 0; j < 3 + (k % 3); j++) img.px(x + (j > 2 ? (k & 1 ? 1 : -1) : 0), 34 + j, DUN[3 + (k & 1)]); }   // straw at the collar
    crow(img, cx + 22, 39, true); outline(img, OL); return [img, cx, H - 1]; },
  // A stook: sheaves stood head to head in a tent, seen side on (the outer two leaning in over the rest), each tied at
  // its waist, the ears splayed out at the crown, the cut butts at the foot. No flame near it: the straw is dun by the
  // moon, its east faces lit and its west in shade. v: three, each its own lean.
  stook(v) { const W = 36, H = 46, img = new Img(W, H), r = rng(60 + v), cx = 18 + (v - 1);
    const sh = [[-2, -0.02, 0], [2, 0.03, 0], [0, (r() - 0.5) * 0.08, 0], [-7, 0.17 + r() * 0.04, 1], [7, -0.17 - r() * 0.04, 1]];
    for (const [i, [off, lean, front]] of sh.entries()) { const L = 36 + Math.floor(r() * 4) - (front ? 0 : 2), sd = 61 + v * 7 + i, side = Math.sign(off) || (i & 1 ? 1 : -1);
      const tie = Math.round(L * 0.55);
      for (let j = 0; j < L; j++) { const ear = j - (L - 9), hw = j < 5 ? 3.2 : Math.abs(j - tie) < 2 ? 2.2 : ear > 0 ? 2.6 + ear * 0.35 : 2.8, c0 = cx + off + lean * j + (ear > 0 ? side * ear * 0.35 : 0);
        for (let q = -Math.ceil(hw); q < hw; q++) { const X = Math.round(c0 + q), y = H - 2 - j, u = (q + hw) / (2 * hw), stalk = hash(X - Math.round(lean * j), sd, 25);
          let t = 2 + (u > 0.62 ? 1 : u < 0.3 ? -1 : 0) + (stalk > 0.8 ? 1 : 0) - (front ? 0 : 1);
          if (j === tie) t = 1;   // the tie, one row
          else if (ear > 0) { if (ear > 3 && Math.abs(u - 0.5) < 0.16) continue; t = 2 + (u > 0.55 ? 1 : 0) - (front ? 0 : 1); }   // the ears, in two tufts a sheaf
          else if (j < 3) t = hash(X, y, 28) > 0.5 ? 1 : 3;   // the cut butts
          img.px(X, y, idx(DUN, Math.max(1, Math.min(4, t)))); } } }
    for (let y = 0; y < H; y++) { let x = W - 1; while (x >= 0 && !img.a(x, y)) x--; if (x >= 0 && y < H - 3) img.px(x, y, DUN[5]); }   // the moon down its east edge, one pixel
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // a milestone of the Long Road, worn
  waystone() { const img = new Img(30, 50); menhir(img, 15, 49, 22, 44, 17, { lean: 0.02 });   // worn: a cup pecked in its face, a ring round it half gone, a lesser cup under (no letter, no sign anyone could read)
    for (const [cx, cy, rr, ring] of [[14, 23, 2.2, 5.2], [20, 33, 1.6, 0]]) { img.ellipse(cx, cy, rr, rr, (x, y, u, v) => (u - v > 0.4 ? ST[1] : u - v < -0.5 ? ST[4] : ST[2]));   // a hollow: dark on its moon side, lit on the far
      if (ring) for (let a = 0; a < 64; a++) { const t = (a / 64) * Math.PI * 2; if (Math.sin(t * 3 + 1) < -0.55) continue; const x = Math.round(cx + Math.cos(t) * ring), y = Math.round(cy + Math.sin(t) * ring); img.px(x, y, ST[1]); if (Math.sin(t) - Math.cos(t) > 0) img.px(x - 1, y + 1, ST[5]); } }
    outline(img, ST[0]); return [img, 15, 49]; },
};
// a hide or a pelt (stretched, or hung): its fur in short strokes that lie one way, mottled darker and paler in
// patches, its east side to the moon, the edge thinner and darker where it was cut
const hideAt = (RR, x, y, u, sd) => { const m = fbm(x, y, 7, sd), st = hash(x, Math.floor((y + hash(x, 0, sd) * 4) / 3), sd + 1);
  return idx(RR, 3 + (u > 0.68 ? 1 : u < 0.22 ? -1 : 0) + (m > 0.64 ? 1 : m < 0.34 ? -1 : 0) + (st > 0.86 ? 1 : st < 0.1 ? -1 : 0)); };

// ================================================================ 2. the old oakwood: the poachers' camp
const P2 = {
  // A lean-to open to the fire: the ridge pole laid in the fork of a stake at its mouth, its back a roof of bark slabs in
  // two overlapping layers down to the ground, dead bracken and moss heaped over them (the fronds hung over its edge),
  // the cross poles' ends under it; in the dark inside, the far end's brush wall, a bed of bracken with a hide over it,
  // a blanket rolled, a pack by the door, and the fire's light reaching in from the east.
  leanto() { const W = 176, H = 108, img = new Img(W, H), gx = 156, T = 13, yS = (x) => H - 1 - ((x - 8) / (gx - 8)) * (H - 15), SL = Math.hypot(gx - 8, H - 15) / (gx - 8);
    img.poly([[8, H - 1], [gx, 14], [gx, H - 1]], (x, y) => (fbm(x * 0.7 + y * 0.7, y - x * 0.4, 5, 71) > 0.62 ? EA[1] : EA[0]));
    const DK = [EA[0], EA[1], EA[1], EA[2], EA[2], EA[2]];
    for (const [x0, y0, x1, y1] of [[40, H - 2, 70, H - 40], [70, H - 2, 98, H - 54], [100, H - 3, 122, H - 70], [128, H - 4, 140, H - 80], [60, H - 30, 120, H - 38]]) branch(img, [[x0, y0], [x1, y1]], 2, 1, { R: DK, b: 1 });
    for (let x = 34; x < gx - 2; x++) { const hh = 5 + Math.round(fbm(x, 0, 6, 72) * 4); for (let j = 0; j < hh; j++) { const y = H - 1 - j; if (y < yS(x) + 2) continue; img.px(x, y, j === hh - 1 ? idx(RT, 3 + (hash(x, 1, 73) > 0.6 ? 1 : 0)) : hash(x, j, 74) > 0.55 ? RT[2] : RT[1]); } }
    for (let x = 64; x < 132; x++) { const top = H - 8 - Math.round(Math.sin(((x - 64) / 68) * Math.PI) * 2 + fbm(x, 0, 9, 75) * 2); for (let y = top; y < H - 3; y++) img.px(x, y, hideAt(HIDE, x, y, (x - 64) / 68, 76)); img.px(x, top, HIDE[4]); }
    img.ellipse(50, H - 12, 6, 5, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.8 ? RAG[0] : Math.floor(d * 3.2 + Math.atan2(v, u) / 6.283 + 1) % 2 ? RAG[2] : RAG[1]; });
    img.ellipse(138, H - 9, 13, 7, (x, y, u, v) => idx(SACK, 2 + band(moonOn(u * 0.3, v, Math.sqrt(Math.max(0, 1 - u * u * 0.1 - v * v)))) - (hash(x >> 1, y, 84) > 0.85 ? 1 : 0)));   // a bundle in sacking
    for (const x of [131, 145]) for (let y = H - 16; y < H - 2; y++) if (img.get(x, y) >>> 24) { img.px(x, y, ROPE[2 + ((y >> 1) & 1)]); img.px(x + 1, y, ROPE[1]); }
    for (let x = 8; x <= gx; x++) { const yb = yS(x), s = (x - 8) * SL;
      for (let d = 0; d < T; d++) { const y = Math.round(yb - d); if (y < 0) continue; let c;
        if (d >= T - 4) { const g = fbm(x, y, 6, 77); c = g > 0.55 ? idx(MO, 2 + (d === T - 1 ? 1 : 0) + (g > 0.68 ? 1 : 0)) : idx(RT, 2 + (d === T - 1 ? 1 : 0) + (hash(x >> 1, d, 78) > 0.6 ? 1 : 0)); }
        else if (d < 2) c = d === 0 ? OL : BK[1];
        else { const layer = d < 6 ? 0 : 1, dl = layer ? d - 6 : d - 2, sl = s + layer * 8 + hash(layer, 0, 79) * 6, k = Math.floor(sl / 17), q = sl - k * 17;
          let t = 3 - (dl === 0 ? 1 : 0) + (dl >= (layer ? 4 : 3) ? 1 : 0) - (hash(Math.floor(s / 2), k, 80) > 0.8 ? 1 : 0);
          if (q < 1.2) t = layer ? 1 : 0; else if (q < 2.4) t = 5;
          c = idx(BK, t); }
        img.px(x, y, c); } }
    for (let x = 10; x < gx - 3; x++) { if (hash(x, 0, 81) < 0.45) continue; const y0 = Math.round(yS(x) - T + 1), L = 1 + Math.floor(hash(x, 1, 81) * hash(x, 3, 81) * 6), lean = hash(x, 2, 81) * 1.2 - 0.9;
      for (let i = 1; i <= L; i++) img.px(x + Math.round(lean * i * 0.6), y0 - i, i === L ? idx(RT, 4 + (hash(x, 4, 81) > 0.6 ? 1 : 0)) : hash(x, 5, 81) > 0.7 ? MO[3] : RT[3]); }   // dead bracken standing out of the heap
    for (const x of [44, 88, 130]) logFace(img, x, yS(x) + 2, 2.6, 2.6, 82 + x);
    trunk(img, gx, 10, H, 6, { wb: 7, seed: 5, style: 'oak', rim: false }); branch(img, [[gx - 1, 14], [gx - 7, 3]], 3, 2, { R: BK, b: 3 }); branch(img, [[gx + 1, 14], [gx + 7, 2]], 3, 2, { R: BK, b: 3 });
    logFace(img, gx, 11, 4.2, 4.2, 83);
    rope(img, gx + 5, 18, 46); img.ellipse(gx + 5, 50, 5, 5, (x, y, u, v) => (v < -0.5 ? 0 : idx(IR, 2 + (u > 0.3 ? 2 : u > -0.2 ? 1 : 0) - (v > 0.6 ? 1 : 0)))); R(img, gx, 47, 11, 1, IR[4]); R(img, gx + 1, 48, 9, 1, IR[1]);
    // the fire (src/woods.js: its ring 72 px east of the stake) lights only what faces it: the stake and what hangs on it,
    // and under the roof the bed, the hide, the bundle (never the roof's back, which is to the moon, nor the earth inside)
    warm(img, W + 52, H - 10, 100, { core: 0.45, only: (x, y) => { const c = img.get(x, y); if (c === EA[0] || c === EA[1] || c === EA[2]) return false; return x >= gx - 7 || y > yS(x) + 1; } }); outline(img, OL); return [img, gx, H - 1]; },
  // The fire ring: stones of their own sizes, sooted on their inner faces, round a bed of ash and embers; three billets
  // laid in to burn from their ends; a crossbar on two forked stakes, a pot hung from it on its chain. The flame is the
  // game's.
  firering() { const W = 76, H = 62, img = new Img(W, H), cx = 38;
    for (const x of [8, 66]) { trunk(img, x, 10, H - 3, 3, { wb: 4, seed: x, style: 'oak' }); branch(img, [[x, 12], [x - 4, 4]], 2, 1, { R: BK, b: 3 }); branch(img, [[x, 12], [x + 4, 4]], 2, 1, { R: BK, b: 3 }); }
    billet(img, 4, 11, 72, 11, 3, 61); chain(img, cx - 1, 14, 34);
    img.ellipse(cx, 41, 10, 8, (x, y, u, v) => (v < -0.55 ? 0 : idx(IR, 1 + band(moonOn(u, v, Math.sqrt(Math.max(0, 1 - u * u - v * v)))) - (hash(x, y >> 1, 62) > 0.82 ? 1 : 0))));
    R(img, cx - 9, 35, 18, 2, IR[3]); R(img, cx - 9, 35, 18, 1, IR[5]); img.px(cx - 10, 36, IR[1]); img.px(cx + 9, 36, IR[4]);
    for (let x = cx - 18; x <= cx + 18; x++) { const hh = 3 - Math.round(Math.abs(x - cx) / 9); for (let j = 0; j < hh; j++) img.px(x, H - 2 - j, hash(x, j, 63) > 0.8 ? EMB[2 + (hash(x, j, 64) > 0.6 ? 1 : 0)] : ASH[j === hh - 1 ? 3 : 2]); }
    billet(img, cx - 20, H - 4, cx - 2, H - 9, 4, 65, { burn: true }); billet(img, cx + 20, H - 3, cx + 3, H - 8, 4, 66, { burn: true }); billet(img, cx - 6, H - 2, cx + 1, H - 10, 3, 67, { burn: true });
    warm(img, cx, H - 16, 36, { core: 0.4 });
    for (const [i, [dx, w, h]] of [[-25, 9, 7], [-17, 8, 6], [-9, 9, 4], [0, 9, 4], [9, 8, 5], [17, 9, 6], [25, 8, 7]].entries()) { const x = cx + dx - (w >> 1), y = H - h, s = new Img(W, H);
      boulder(s, x, y, w, h, 69 + i, { b: 3, moss: false, n: 6 + (i % 3) });
      for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) if (s.a(xx, yy) && (xx - (x + w / 2)) * Math.sign(dx) < -1 && yy > y + 1 && hash(xx, yy, 70) > 0.3) s.px(xx, yy, ASH[1]);   // soot on its inner face
      warm(s, cx, H - 8, 13, { core: 0.3 }); s.outline(OL); for (let yy = 0; yy < H; yy++) for (let xx = 0; xx < W; xx++) if (s.a(xx, yy)) img.px(xx, yy, s.get(xx, yy)); }
 outline(img, OL); return [img, cx, H - 1]; },
  // game hung on a pole between two forked stakes, out of a fox's reach: hares by their heels, a brace of pheasant
  gamepole() { const W = 124, H = 122, img = new Img(W, H);
    for (const x of [10, 112]) { post(img, x - 2, 12, 5, H - 12, { R: BK, b: 3 }); branch(img, [[x, 14], [x - 6, 4]], 3, 2, {}); branch(img, [[x, 14], [x + 6, 4]], 3, 2, {}); } beam(img, 4, 13, 116, 4, { R: BK, b: 3 });
    const hare = (x, RR) => { rope(img, x, 17, 24, ROPE, 2); for (let j = 0; j < 34; j++) { const hw = j < 6 ? 1.5 : j < 22 ? 3 + Math.sin((j - 6) / 16 * Math.PI) * 3 : j < 28 ? 3.5 : 2; for (let i = -Math.round(hw); i <= hw; i++) img.px(x + i, 24 + j, idx(RR, 3 + (i > 1 ? 1 : i < -1 ? -1 : 0) - (j > 30 ? 1 : 0))); } for (let j = 0; j < 9; j++) { img.px(x - 3, 56 + j, idx(RR, 2)); img.px(x + 2, 57 + j, idx(RR, 4)); } };
    hare(30, WOLF); hare(48, HIDE); hare(92, WOLF);
    for (const x of [66, 76]) { rope(img, x, 17, 22, ROPE, 2); for (let j = 0; j < 22; j++) { const hw = j < 4 ? 1 : 2 + Math.sin(j / 22 * Math.PI) * 3; for (let i = -Math.round(hw); i <= hw; i++) img.px(x + i, 22 + j, j > 14 ? FB.forest ? FB.forest[3] : YEW[4] : idx(HIDE, 3 + (i > 0 ? 1 : 0))); } for (let j = 0; j < 22; j++) { img.px(x + (j >> 3), 44 + j, HIDE[4]); img.px(x + 1 + (j >> 3), 44 + j, HIDE[2]); } }
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // a snare: a hazel rod bent over and pegged, the noose set across a run
  snare() { const W = 60, H = 70, img = new Img(W, H); branch(img, [[8, H - 1], [10, 30], [24, 10], [44, 14], [50, 34]], 4, 2, { b: 3 }); for (let y = 34; y < H - 8; y++) img.px(50, y, ROPE[2 + ((y >> 1) & 1)]); for (const [i, j] of [[0, 0], [-2, 1], [2, 1], [-3, 3], [3, 3], [-2, 5], [2, 5], [0, 6]]) { img.px(50 + i, H - 9 + j, ROPE[3]); } R(img, 54, H - 8, 3, 8, BK[3]);
    outline(img, OL); return [img, 30, H - 1]; },
  // a hide laced on a frame of poles to cure
  hideframe() { const W = 78, H = 100, img = new Img(W, H); for (const x of [6, 68]) post(img, x, 4, 4, H - 4, { R: BK, b: 3 }); for (const y of [10, 78]) beam(img, 2, y, 74, 4, { R: BK, b: 3 });
    img.poly([[24, 20], [34, 24], [44, 24], [54, 20], [56, 34], [62, 40], [56, 50], [58, 66], [50, 72], [39, 68], [28, 72], [20, 66], [22, 50], [16, 40], [22, 34]], (x, y) => hideAt([WOLF[0], WOLF[0], WOLF[1], WOLF[1], WOLF[2], WOLF[3]], x, y, (x - 16) / 46, 31));
    for (const [x0, y0, x1, y1] of [[24, 20, 10, 14], [54, 20, 68, 14], [16, 40, 10, 40], [62, 40, 68, 40], [20, 66, 10, 78], [58, 66, 68, 78], [39, 24, 39, 14], [39, 68, 39, 78]]) img.line(x0, y0, x1, y1, ROPE[3]);
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // A bender: canvas over hazel hoops bent into the ground. Each hoop stands up as a ridge (lit on its east, a shade off
  // its west), the canvas sagging between them so its outline scallops; lashed to each hoop near its foot, its hem
  // weighted with stones, a darned patch, the mouth with its flap rolled up, guys out to pegs. No flame near it: the
  // canvas is dun by the moon, its east flank lit.
  bender() { const W = 140, H = 84, img = new Img(W, H), CX = 70, RX = 66, RY = 78, hoops = [16, 34, 52, 70, 88, 106, 124];
    const near = (x) => hoops.reduce((m, h) => (Math.abs(x - h) < Math.abs(m) ? x - h : m), 99), sagAt = (x) => { const d = Math.abs(near(x)); return d <= 1 ? 0 : Math.round(Math.sin(Math.min(1, d / 8) * Math.PI / 2) * 2.4); };
    const UV = (x, y) => [(x + 0.5 - CX) / RX, (y + 0.5 - H) / RY], inside = (x, y) => { const [u, v] = UV(x, y - sagAt(x)); return y < H && u * u + v * v <= 1; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!inside(x, y)) continue; const [u, v] = UV(x, y), L = moonOn(...domeN(u, v)), dn = near(x);
      const ht = H - y + (fbm(x, 0, 23, 41) - 0.5) * 6, pk = Math.floor(ht / 21), pq = ht - pk * 21;   // the sheets, laid from the hem up, each lapping the one under
      let t = 1 + band(L) + [0, -1, 0, 0, -1][pk % 5]; if (pq < 1) t -= 1; else if (pq < 2) t += 1;   // the lap's shadow under it, its lit edge
      if (dn === 0 || dn === 1) t += dn === 1 ? 2 : 1; else if (dn === -1) t -= 1; else if (dn >= 2 && dn <= 4) t -= 1;   // the hoop's ridge, its lit east face, the shade either side of it
      if (!inside(x, y - 1) && u > -0.3) t += 1;   // the moon along its back
      if (H - y < 6 + fbm(x, 0, 8, 6) * 4) t -= 1;   // damp up its foot
      img.px(x, y, idx(DUN, t)); }
    for (let y = 44; y < 56; y++) for (let x = 30; x < 44; x++) { if (!img.a(x, y)) continue; img.px(x, y, y === 44 ? ((x & 1) ? DUN[1] : DUN[3]) : y === 55 ? DUN[0] : x === 43 ? DUN[3] : DUN[2]); }   // a patch of the same cloth, stitched along its top, its loose foot in shadow
    img.ellipse(96, H, 17, 60, (x, y, u, v) => (y >= H ? 0 : Math.hypot(u, v) > 0.88 ? DUN[1] : x > 104 ? EA[1] : EA[0]));   // the mouth
    for (let x = 80; x < 113; x++) { const y = H - 58 + Math.round(((x - 96) / 17) ** 2 * 9); for (let j = 0; j < 4; j++) img.px(x, y + j, idx(DUN, 4 - j + (x > 98 ? 1 : 0))); }   // its flap, rolled up
    for (const h of hoops) { if (h > 78 && h < 114) continue; const y = H - 11; R(img, h - 2, y, 5, 2, ROPE[2]); R(img, h - 2, y, 5, 1, ROPE[3]); }   // lashed to the hoops
    for (let x = 4, k = 0; x < W - 10; k++) { const w = 7 + Math.floor(hash(k, 1, 9) * 5); if (x + w < 80 || x > 112) boulder(img, x, H - 5, w, 5, 90 + k, { b: 1, moss: false, n: 6 }); x += w + 2 + Math.floor(hash(k, 2, 9) * 6); }   // stones on its hem
    for (const x of [8, 132]) { R(img, x, H - 8, 2, 8, BK[3]); img.line(x, H - 7, x + (x < 70 ? 12 : -12), H - 30, ROPE[2]); }
    outline(img, OL); return [img, 70, H - 1]; },
  // the chopping block: a stump, its top's rings and checks, an axe left in it, split billets thrown down by it
  chop() { const W = 60, H = 44, img = new Img(W, H); trunk(img, 26, H - 24, H - 1, 26, { wb: 30, seed: 9 }); logFace(img, 26, H - 24, 13, 4, 98);
    for (let i = 0; i < 20; i++) { img.px(30 + i, H - 28 - i, WD[4]); img.px(31 + i, H - 28 - i, WD[2]); img.px(30 + i, H - 27 - i, WD[1]); }
    img.poly([[21, H - 33], [31, H - 32], [32, H - 25], [22, H - 27]], (x, y) => (x > 29 ? IR[5] : y < H - 31 ? IR[4] : x < 24 ? IR[2] : IR[3]));
    billet(img, 41, H - 3, 57, H - 4, 4, 981); billet(img, 44, H - 7, 58, H - 6, 4, 982); billet(img, 3, H - 2, 9, H - 16, 4, 983);
    for (const [x, y] of [[57, H - 4], [58, H - 6]]) { img.px(x, y - 1, RT[5]); img.px(x, y, RT[4]); img.px(x, y + 1, RT[3]); }   // their split ends, raw
    outline(img, OL); return [img, 26, H - 1]; },
  // a gin trap set in the leaves
  trap() { const W = 30, H = 12, img = new Img(W, H); for (let i = 0; i < 24; i++) { const y = H - 3 - Math.round(Math.sin((i / 23) * Math.PI) * 6); img.px(3 + i, y, IR[4]); img.px(3 + i, y + 1, IR[2]); if (i % 4 === 1) { img.px(3 + i, y - 1, IR[5]); img.px(3 + i, y - 2, IR[3]); } } R(img, 2, H - 3, 26, 2, IR[3]); return [img, 15, H - 1]; },
};
// ================================================================ 3. the river: the mill and the bridge that fell
const P3 = {
  // the ruined mill (about 210 tall): rubble walls two storeys high where the gable stands, broken down toward the land,
  // a doorway 72 high, window holes, the roof's last rafters, ivy over the corner
  mill() { const W = 260, H = 216, img = new Img(W, H), top = (x) => (x < 70 ? 14 + Math.abs(x - 40) * 0.9 : x < 150 ? 60 + Math.floor((x - 70) / 26) * 14 + hash(x >> 3, 1, 4) * 6 : 108 + Math.floor((x - 150) / 30) * 22 + hash(x >> 3, 2, 4) * 8);
    drystone(img, 10, 0, 236, H, 14, { b: 3, foot: 22, mask: (x, y) => y >= top(x) && y < H });
    for (let x = 10; x < 246; x++) { const t = Math.round(top(x)); img.px(x, t, ST[6]); img.px(x, t + 1, ST[5]); }
    const hole = (x, y, w, h, arch) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const dx = Math.abs(i + 0.5 - w / 2), inA = !arch || j > w / 2 || Math.hypot(dx, w / 2 - j) < w / 2; if (inA) img.px(x + i, y + j, i > w - 4 ? ST[1] : EA[0]); } for (let i = -3; i < w + 3; i++) { img.px(x + i, y + h, ST[6]); } for (let j = 0; j < h; j++) { img.px(x - 1, y + j, ST[2]); img.px(x + w, y + j, ST[5]); } };
    hole(112, H - 73, 38, 72, true); hole(34, 64, 20, 30, true); hole(40, 136, 18, 26, false); hole(184, 150, 18, 24, false);
    for (let k = 0; k < 6; k++) R(img, 100 + k * 9, 100, 5, 5, EA[0]);   // the joist sockets of the lost floor
    for (const [x0, y0, x1, y1] of [[40, 14, 104, 58], [58, 30, 120, 74]]) branch(img, [[x0, y0], [x1, y1]], 6, 5, { R: CHAR, b: 2 });
    beam(img, 96, H - 80, 70, 7, { R: WD, b: 1 });
    for (const [x, y, rx, ry] of [[22, 60, 20, 30], [30, 110, 22, 34], [18, 160, 16, 30], [60, 22, 22, 12]]) lobe(img, x, y, rx, ry, x + y, { b: 1, size: 4 });
    R(img, 126, H - 20, 12, 20, ST[2]);   // a quern stone leant in the doorway
    img.ellipse(210, H - 15, 15, 15, (x, y, u, v) => { const d = Math.hypot(u, v); return d < 0.2 ? ST[1] : idx(ST, 4 + (u - v > 0.5 ? 1 : u - v < -0.6 ? -1 : 0)); });   // a millstone against the wall
    outline(img, ST[0]); return [img, W >> 1, H - 1]; },
  // the mill's wheel (104 across), stopped forty years: two rims, eight arms, paddles, a quarter of it rotted away
  millwheel() { const D = 108, img = new Img(D + 20, D), c = D / 2, cx = c + 10;
    img.ellipse(cx, c, c - 1, c - 1, (x, y, u, v) => { const d = Math.hypot(u, v) * (c - 1), a = Math.atan2(v, u); if (a > -2.5 && a < -1.5 && d > 22) return 0; const f = ((a / (Math.PI * 2)) * 8 + 8.5) % 1, arm = Math.abs(f - 0.5) * (Math.PI * 2 * d / 8) < 2.6, lit = u - v > 0.3;
      if (d > c - 7) return idx(WD, lit ? 3 : 1); if (d > c - 14 && d < c - 9) return idx(WD, lit ? 2 : 1); if (d < 7) return idx(IR, lit ? 4 : 2); if (arm) return idx(WD, lit ? 3 : 2); if (d > c - 22 && Math.abs(f - 0.5) > 0.4) return idx(WD, 1); return 0; });
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2; if (a > 3.7 && a < 4.9) continue; R(img, cx + Math.cos(a) * (c - 4) - 3, c + Math.sin(a) * (c - 4) - 3, 7, 7, WD[Math.cos(a) - Math.sin(a) > 0 ? 3 : 1]); }
    for (let x = cx - 30; x < cx + 30; x += 5) if (hash(x, 1, 2) > 0.5) for (let j = 0; j < 10 + hash(x, 2, 2) * 14; j++) img.px(x, c * 2 - 30 + j - 60, 0);
    for (const [a0, n] of [[0.3, 5], [2.6, 4]]) for (let k = 0; k < n; k++) { const a = a0 + k * 0.12; R(img, cx + Math.cos(a) * (c - 5) - 2, c + Math.sin(a) * (c - 5) - 1, 5, 3, MO[3]); }
    beam(img, 0, c - 4, 26, 8, { R: WD, b: 1 }); outline(img, OL); return [img, cx, D - 1]; },
  // the packhorse bridge's west springing: dressed voussoirs curving out over the water and broken off (laid OVER the bank)
  abut() { const W = 104, H = 92, img = new Img(W, H);
    drystone(img, 0, 6, 50, H - 6, 8, { b: 3 }); for (let x = 0; x < 52; x++) { img.px(x, 6, ST[6]); img.px(x, 7, ST[5]); }
    for (let k = 0; k < 7; k++) { const a0 = Math.PI - k * 0.2, a1 = a0 - 0.18, r0 = 52, r1 = 66, cx = 104, cy = 76; img.poly([[cx + Math.cos(a0) * r0, cy - Math.sin(a0) * r0], [cx + Math.cos(a0) * r1, cy - Math.sin(a0) * r1], [cx + Math.cos(a1) * r1, cy - Math.sin(a1) * r1], [cx + Math.cos(a1) * r0, cy - Math.sin(a1) * r0]], (x, y) => idx(ST, 4 + (k % 2) - (Math.hypot(x - cx, y - cy) < r0 + 3 ? 2 : 0) + (Math.hypot(x - cx, y - cy) > r1 - 2 ? 1 : 0))); }
    for (let x = 50; x < 80; x++) { const yt = 6 + Math.max(0, x - 62) * 0.5 + hash(x >> 2, 1, 3) * 4; for (let y = Math.round(yt); y < 22 + (x - 50) * 0.2; y++) if (!img.a(x, y)) img.px(x, y, idx(ST, y < yt + 2 ? 5 : 3 - (hash(x >> 2, y >> 2, 6) > 0.7 ? 1 : 0))); }
    for (const [x, y] of [[8, 30], [30, 52], [14, 70]]) { R(img, x, y, 8, 3, MO[3]); R(img, x + 2, y + 3, 5, 2, MO[2]); }
    outline(img, ST[0]); return [img, 50, 7]; },
  // a length of its parapet still standing on the bank, the coping gone at one end
  parapet() { const W = 86, H = 34, img = new Img(W, H); drystone(img, 0, 5, W - 4, H - 5, 5, { b: 3, mask: (x, y) => y > 5 + Math.max(0, x - 58) * 0.8 }); for (let x = 0; x < 58; x++) { for (let j = 0; j < 5; j++) img.px(x, j, idx(ST, j === 0 ? 6 : j === 4 ? 2 : (x % 19 === 18 ? 3 : 5))); } outline(img, ST[0]); return [img, 0, H - 1]; },
  // a cutwater pier left standing in the stream, capped with grass
  pier() { const W = 60, H = 84, img = new Img(W, H); drystone(img, 8, 10, 44, H - 10, 11, { b: 3, mask: (x, y) => y > 10 + hash(x >> 3, 2, 8) * 10 }); for (let j = 0; j < 30; j++) for (let i = 0; i < 8 - j * 0.26; i++) { img.px(8 - i, H - 1 - j, ST[2]); img.px(51 + i, H - 1 - j, ST[5]); }
    for (let x = 8; x < 52; x++) if (hash(x >> 1, 3, 8) > 0.3) { const y = 10 + Math.round(hash(x >> 3, 2, 8) * 10); img.px(x, y, GR[4]); img.px(x, y - 1, GR[5]); if (x % 3 === 0) img.px(x, y - 2, GR[4]); }
    outline(img, ST[0]); return [img, 30, H - 1]; },
  // an eel weir: stakes driven across the shallows, wattle woven between, a basket trap
  weir() { const W = 120, H = 60, img = new Img(W, H); for (let x = 4; x < W; x += 14) post(img, x, 6 + Math.round(hash(x, 1, 2) * 8), 4, H - 10, { R: BK, b: 3 });
    for (let y = 26; y < H - 8; y += 5) for (let x = 2; x < W - 2; x++) { const up = Math.floor(x / 14) % 2 === (y / 5) % 2; img.px(x, y + (up ? 0 : 1), RT[3 + (up ? 1 : 0)]); img.px(x, y + (up ? 1 : 2), RT[2]); }
    img.ellipse(96, 20, 12, 7, (x, y, u, v) => ((x + y) % 3 === 0 ? RT[2] : RT[4])); outline(img, OL); return [img, W >> 1, H - 17]; },
  // a punt drawn up half out of the water, its pole laid in it
  punt() { const W = 120, H = 30, img = new Img(W, H); img.poly([[2, 8], [118, 12], [108, 26], [14, 26]], (x, y) => { const top = 8 + x * 0.034, k = Math.floor((y - top) / 4.2); if (y < top + 2) return WD[4]; if (y > 23) return WD[1];
      const g = hash(Math.floor(x / 3), k, 41); return idx(WD, 2 + (k & 1 ? 0 : 1) - ((y - top) % 4.2 < 1 ? 1 : 0) - (g > 0.85 ? 1 : 0) - (fbm(x, y, 10, 42) < 0.3 ? 1 : 0)); });   // strakes along it, each its own tone, the seams between, grain, the wet
    for (let x = 20; x < 100; x += 26) R(img, x, 11, 4, 14, WD[1]); img.line(10, 6, 116, 2, WD[4]); img.line(10, 7, 116, 3, WD[2]); outline(img, OL); return [img, 60, H - 10]; },
  // bulrushes standing in the margin (three sizes)
  rush(v) { const W = 40, H = 54 + v * 8, img = new Img(W, H), r = rng(30 + v); for (let k = 0; k < 9 + v * 2; k++) { const x = 4 + Math.floor(r() * 32), hh = 24 + Math.floor(r() * (H - 28)), lean = (r() - 0.5) * 10; for (let j = 0; j < hh; j++) { const xx = Math.round(x + lean * (j / hh) * (j / hh)); img.px(xx, H - 1 - j, idx(GR, j > hh - 5 ? 4 : 3)); if (j < hh * 0.7) img.px(xx + 1, H - 1 - j, GR[2]); }
      if (k % 3 === 0) { const xx = Math.round(x + lean); for (let j = 0; j < 8; j++) { img.px(xx, H - hh + j - 2, RT[2]); img.px(xx + 1, H - hh + j - 2, RT[4]); } } } return [img, W >> 1, H - 1]; },
};
// ================================================================ 4. Gallows Hill
const cage = (img, x, y, o = {}) => { for (let j = 0; j < 52; j++) { const hw = j < 8 ? 3 + j : j > 44 ? 11 - (j - 44) : 11; for (let i = -hw; i <= hw; i++) { const bar = Math.abs(i) === hw || i === -5 || i === 0 || i === 5, hoop = j === 8 || j === 26 || j === 44 || j === 51; if (bar || hoop) img.px(x + i, y + j, IR[i > 3 ? 4 : i < -3 ? 2 : 3]); } }
  if (o.bones) {
    // A keeper of the watch. His head has fallen to his right shoulder,
    // one gauntlet still hooked round the cage and the other hanging free.
    const P = (i, j, c) => img.px(x + i, y + j, c);
    const L = (a, b, u, v, c) => img.line(x + a, y + b, x + u, y + v, c);
    const bone = (a, b, u, v) => { L(a, b + 1, u, v + 1, BONE[0]); L(a, b, u, v, BONE[2]); P(u, v, BONE[3]); };
    for (let j = 7; j <= 49; j++) for (let i = -9; i <= 9; i++)
      if (j < 45 || Math.abs(i) < 54 - j) P(i, j, i === -5 || i === 4 ? IR[1] : IR[0]);
    // The knees catch on the broken lower hoop, shins and toes hang clear.
    img.poly([[-7,21],[5,22],[3,37],[6,46],[1,42],[0,52],[-3,43],[-7,49],[-5,35]].map(([i,j])=>[x+i,y+j]),RAG[1]);
    L(4,40,5,44,RAG[3]); L(-6,45,-5,37,RAG[2]);
    for (const [side,knee,ankle,end] of [[-1,-4,-6,67],[1,3,6,64]]) {
      bone(side*3,35,knee,49);
      bone(knee,49,knee+side,51);
      L(knee-side,52,ankle-side,end-1,BONE[1]);
      bone(knee,52,ankle,end);
      bone(ankle,end,ankle+side*3,end+2);
      bone(ankle+side*3,end+2,ankle+side*5,end+2);
      P(knee,50,BONE[3]); P(ankle-side,end,BONE[2]);
    }
    for (let j=19;j<=33;j++) R(img,x + Math.round((j-25)/6),y+j,2,1,BONE[j%3===1?0:1]);
    bone(-5,32,-2,35); bone(4,32,1,35); bone(-3,35,1,35);
    for (let j=0;j<4;j++) {
      const w=5-(j>>1), z=22+2*j;
      L(-w,z-1,-w+1,z+1,BONE[1]); bone(1-w,z+1,-1,z+2);
      bone(1,z+2,w,z); P(w,z-1,BONE[3]);
    }
    bone(-6,21,-1,22); bone(0,22,5,20);
    bone(-6,22,-8,29); bone(-8,29,-10,23);
    bone(6,20,7,29); bone(7,30,5,36);
    for(let j=0;j<3;j++) L(4+j,36,3+j,38+(j&1),BONE[1]);
    const skullRows=['...122332.','..12233332','.122223332','.112222232','.100021002','..00020001','..1110012.','...212122.','...10101..','....1212..'];
    skullRows.forEach((row,j)=>[...row].forEach((v,i)=>{if(v!=='.')P(i-7,10+j,v==='0'?IR[0]:BONE[+v])}));
    // Tarnished brass circlet, front hoops and knuckles above the iron.
    L(-7,13,2,10,DUN[3]); L(-7,12,-7,10,DUN[3]); L(-2,11,-3,8,DUN[4]); P(-2,11,DUN[4]);
    for(const i of [-8,8]){ L(i,9,i,43,IR[2]); L(i,10,i,19,IR[4]); L(i,44,i>0?4:-4,50,IR[3]); }
    for(const j of [8,31,44]) { L(-10,j,10,j,IR[2]); L(-10,j+1,10,j+1,IR[0]); for(const i of [-8,0,8]) P(i,j,IR[5]); }
    for(let j=0;j<3;j++)bone(-12,21+j*2,-10,21+j*2);
  }
  if (o.open) for (let j = 10; j < 46; j++) { img.px(x + 12 + ((j - 10) >> 3), y + j, IR[4]); if (j % 12 === 0) for (let i = 0; i < 5; i++) img.px(x + 12 + i, y + j, IR[3]); } };
const P4 = {
  // the crossroads gibbet (about 210 tall): a great post packed round with stones, one arm out over the road (never
  // an arm either way: a gibbet, not a cross), a long brace under it pinned with iron, two iron cages on chains well
  // over a man's head, one with its tenant still in it, a ladder left against the post
  gibbet() { const W = 136, H = 214, img = new Img(W, H), cx = 89;
    for (let i = 0; i < 8; i++) boulder(img, cx - 38 + i * 9 + (i & 1) * 2, H - 14 - (i > 1 && i < 6 ? 8 : 0) - (i & 1) * 3, 16, 16, 40 + i, { b: 2, moss: i % 3 === 0 });
    for (let i = 0; i < 70; i++) { const x = cx - 44 + Math.round(i * 0.42), y = H - 4 - i * 2; for (const dx of [0, 14]) { R(img, x + dx, y, 3, 2, WD[dx ? 3 : 2]); } if (i % 7 === 3) R(img, x, y, 16, 2, WD[4]); }   // the ladder
    trunk(img, cx, 20, H - 8, 15, { wb: 19, seed: 4, R: WD, b: 2, style: 'oak', rim: true });
    beam(img, 14, 16, cx - 14 + 10, 10, { R: WD, b: 2 }); for (let k = 0; k < 24; k++) R(img, cx - 9 - k - 1, 60 - Math.round(k * 1.42), 4, 4, WD[k < 2 ? 2 : 1 + (k & 1 ? 0 : 1)]);   // the arm, out west only, and its brace
    for (let j = 0; j < 4; j++) R(img, cx - 8, 15 + j * 3, 18, 1, WD[j ? 1 : 4]); R(img, cx - 9, 20, 3, 10, IR[2]); R(img, cx - 9, 20, 3, 1, IR[4]); for (const [x, y] of [[cx - 6, 18], [cx + 4, 18], [cx - 34, 22], [cx - 12, 56]]) { R(img, x, y, 3, 3, IR[3]); img.px(x + 1, y, IR[5]); }   // the head of the post under the arm, an iron strap, the pins
    chain(img, 24, 26, 52); cage(img, 25, 52, { bones: true }); chain(img, 49, 26, 36); cage(img, 50, 36, { open: true });
    crow(img, 38, 15); crow(img, 70, 15, true); crow(img, cx + 2, 15);
    outline(img, OL); return [img, cx, H - 1]; },
  // the gallows on the hill's brow, Hangman's Cross: two posts and a beam on stone footings, three ropes, a ladder
  gallows() { const W = 150, H = 200, img = new Img(W, H);
    for (const x0 of [14, 122]) { trunk(img, x0 + 6, 14, H - 10, 12, { wb: 14, seed: x0, R: WD, b: 2, rim: true }); block(img, x0 - 6, H - 12, 24, 12, 3); }
    beam(img, 4, 6, 142, 10, { R: WD, b: 2 }); for (const [a, b] of [[26, 1], [122, -1]]) for (let k = 0; k < 26; k++) R(img, a + b * k - 1, 16 + k, 4, 3, WD[b > 0 ? 3 : 1]);
    noose(img, 52, 16, 70); noose(img, 76, 16, 62); for (let y = 16; y < 44; y++) { img.px(100, y, ROPE[2]); img.px(101, y, ROPE[1]); }
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // The hunter's lodge (264 wide, about 180 tall): a stone footing, log walls a storey of 80 high, a door 72 high with
  // antlers over it, a shuttered window with the lamp lit behind, and over the porch roof (which he can stand on: the
  // room lays the ledge) a loft gable under a steep shingled roof, a stone stack at the east end.
  lodge() { const W = 264, H = 184, img = new Img(W, H), ev = H - 80;
    // the stack
    drystone(img, 204, 8, 26, H - 8, 21, { b: 3 }); R(img, 201, 6, 32, 5, ST[5]); R(img, 201, 6, 32, 1, ST[7]); smoke(img, 217, 4, 4, CL[3], 3);
    // the roof: shingle courses, steep, hipped at each end
    // (each course's shingles of their own widths, their joints wandering; each shingle's butt lit along its foot and
    // the course under it in its shadow; some paler and newer, some gone dark, one or two slipped; moss grown in
    // patches of no shape, heavier toward the eaves)
    img.poly([[4, ev + 2], [44, 18], [214, 18], [258, ev + 2]], (x, y) => { const row = Math.floor((y - 18) / 7), k = (y - 18) % 7, a = (x + row * 5 + hash(row, 1, 9) * 9) / 8 + (vnoise(x, row * 7, 4, 9) - 0.5) * 0.5, c = Math.floor(a), fx = a - c;
      if (k === 6 || fx < 0.1) return WD[0]; if (hash(c, row, 10) > 0.985) return k === 3 ? WD[3] : WD[1];   // a slipped shingle: the lath and the underlayer, never darker than a course's shadow
      let t = 1 + (k === 5 ? 2 : k === 0 ? -1 : 0) + (hash(c, row, 9) > 0.72 ? 1 : 0) - (hash(c, row, 4) > 0.86 ? 1 : 0) - (hash(x, y, 11) > 0.9 ? 1 : 0);
      const m = fbm(x, y, 13, 12) + (y - 18) / (ev - 18) * 0.12 - x / 2600; const me = m + (y - 18) / (ev - 18) * 0.18 - 0.06; if ((k === 5 || k === 0) && me > 0.6 || k === 4 && me > 0.66) return idx(MO, (k === 5 ? 2 : k === 4 ? 2 : 1) + (me > 0.72 ? 1 : 0) - (fx < 0.2 ? 1 : 0));   // moss in cushions along the laps
      return idx(WD, t); });
    for (let x = 44; x < 214; x++) { img.px(x, 17, WD[4]); img.px(x, 18, WD[3]); }
    // the loft gable over the porch: boards, a small shuttered window
    img.poly([[92, ev], [132, 34], [172, ev]], (x, y) => ((x - 92) % 8 === 7 ? WD[0] : idx(WD, 2 - (hash((x - 92) >> 3, 2, 6) > 0.6 ? 1 : 0)))); for (let k = 0; k < 42; k++) { R(img, 90 + k, ev - k * 1.15, 4, 3, WD[3]); R(img, 170 - k, ev - k * 1.15, 4, 3, WD[4]); }
    R(img, 122, ev - 34, 20, 24, EA[0]); boards(img, 122, ev - 34, 9, 24, { b: 2, pw: 5 }); boards(img, 133, ev - 34, 9, 24, { b: 2, pw: 5 }); R(img, 120, ev - 36, 24, 2, WD[4]); R(img, 120, ev - 10, 24, 2, WD[1]);
    // the walls: round logs laid along, corner posts, the stone footing
    logWall(img, 14, ev + 2, 236, 70, { d: 10, b: 3 }); for (const x of [10, 244]) for (let j = 0; j < 7; j++) logEnd(img, x + 4, ev + 7 + j * 10, 5, { k: 1 });
    drystone(img, 8, H - 9, 248, 9, 31, { b: 3 });
    // the door: 72 high, planked, strap hinges; antlers and a skull over it
    R(img, 104, H - 82, 44, 82, WD[1]); boards(img, 108, H - 73, 36, 72, { b: 2, pw: 7 }); for (const y of [H - 62, H - 26]) { R(img, 108, y, 22, 2, IR[3]); R(img, 108, y, 22, 1, IR[5]); } R(img, 138, H - 40, 3, 5, IR[4]);
    for (const s of [-1, 1]) { const bx = (k) => 126 + s * k; branch(img, [[bx(2), ev - 4], [bx(8), ev - 7], [bx(13), ev - 13], [bx(14), ev - 21], [bx(11), ev - 27]], 2.4, 1.2, { R: BONE, b: 2 });   // the beam, curving out and up and in
      for (const [k0, y0, k1, y1] of [[6, ev - 6, 4, ev - 12], [13, ev - 13, 9, ev - 18], [14, ev - 20, 18, ev - 25]]) branch(img, [[bx(k0), y0], [bx(k1), y1]], 1.6, 1, { R: BONE, b: 2 }); }   // its tines
    img.ellipse(126, ev - 3, 3.4, 4, (x, y, u, v) => (v > 0.45 && Math.abs(u) < 0.5 ? BONE[1] : u - v > 0.5 ? BONE[4] : BONE[3]));   // the frontlet it was cut with
    // the window: shutters open, the lamp behind the bars
    R(img, 176, H - 64, 28, 30, WD[1]); for (let j = 0; j < 26; j++) for (let i = 0; i < 24; i++) img.px(178 + i, H - 62 + j, i === 11 || i === 12 || j === 12 || j === 13 ? WD[1] : FLAME[j < 9 ? 3 : 2]);
    boards(img, 164, H - 64, 11, 30, { b: 2, pw: 4 }); boards(img, 205, H - 64, 11, 30, { b: 3, pw: 4 }); R(img, 174, H - 33, 32, 3, WD[4]);
    // a bench, a water butt under the eave
    for (const x of [22, 56]) R(img, x, H - 18, 4, 9, WD[2]); beam(img, 18, H - 22, 48, 4, { b: 3 });
    // the lamplight falls out on the sill and the log under it, no further down the wall the window is in (the wall
    // round the window stays in the night; the ground's share is the room's: src/woods.js `fglowW`)
    warm(img, 190, H - 31, 18, { core: 0.6, only: (x, y) => y >= H - 33 && y <= H - 29 && Math.abs(x - 190) < 17 - (y - (H - 33)) });
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // the porch posts that carry the roof he stands on (set under the ledge, 80 tall)
  porchpost() { const W = 16, H = 82, img = new Img(W, H); post(img, 5, 6, 6, H - 6, { R: WD, b: 2 }); for (let k = 0; k < 10; k++) { R(img, 1 + k * 0.4, 6 + k, 3, 2, WD[1]); R(img, 12 - k * 0.4, 6 + k, 3, 2, WD[3]); } R(img, 3, H - 5, 10, 5, ST[4]); R(img, 3, H - 5, 10, 1, ST[6]); outline(img, OL); return [img, 8, H - 1]; },
  // a trophy pole: wolves' skulls nailed up it, a warning or a boast
  trophy() { const W = 34, H = 104, img = new Img(W, H); post(img, 15, 4, 4, H - 4, { R: BK, b: 3 });
    for (const [y, s] of [[10, 1], [34, -1], [58, 1]]) { const cx = 17 + s * 3; img.ellipse(cx, y + 4, 6, 4.4, (x, yy, u, v) => idx(BONE, 2 + (v < -0.2 ? 1 : 0) - (v > 0.5 ? 1 : 0)));
      for (let i = 0; i < 8; i++) for (let j2 = 0; j2 < 3 - (i > 5 ? 1 : 0); j2++) img.px(cx + s * (5 + i), y + 4 + j2, BONE[j2 === 0 ? 3 : 2]); R(img, cx + s * 1 - 1, y + 2, 3, 2, BONE[0]); for (const i of [7, 10]) { img.px(cx + s * i, y + 7, BONE[3]); img.px(cx + s * i, y + 8, BONE[2]); } R(img, 14, y + 2, 6, 1, ROPE[2]); }
    outline(img, OL); return [img, 17, H - 1]; },
  // the wayside shrine of the Four Watches (about 124 tall): a little stone house for a bell, the bell green and bound
  shrine() { const W = 116, H = 126, img = new Img(W, H), cx = 58;
    drystone(img, 20, 44, 76, H - 44, 17, { b: 3, mask: (x, y) => x < 38 || x >= 78 || y < 60 }); for (let y = 60; y < H; y++) for (let x = 38; x < 78; x++) { const dx = Math.abs(x + 0.5 - cx), inA = y > 80 || Math.hypot(dx, 80 - y) < 20; img.px(x, y, inA ? (x > 72 ? ST[1] : EA[0]) : idx(ST, 3 + ((x + y) % 9 === 0 ? -1 : 0))); }
    for (let a = 0; a < 20; a++) { const t = Math.PI * (a / 19), x = cx - Math.cos(t) * 21, y = 80 - Math.sin(t) * 21; R(img, x - 1, y - 1, 3, 3, ST[a % 2 ? 5 : 4]); }
    { const cs = []; for (let y = 8, k = 0; y < 48; k++) { const h = 5 + Math.floor(hash(k, 1, 18) * 3); cs.push([y, h, k]); y += h; }   // the roof's slabs in courses of their own depths
      img.poly([[10, 46], [cx, 6], [106, 46]], (x, y) => { const [y0, h, k] = y < 8 ? [6, 2, -1] : cs.find(([c0, ch]) => y < c0 + ch), j = y - y0, east = x > cx;
        const w = 8 + Math.floor(hash(k, 2, 18) * 6), off = hash(k, 3, 18) * w, sI = Math.floor((x + off) / w), q = x + off - sI * w, sv = hash(sI, k, 19);
        if (sv > 0.94 && j < h - 1) return j === Math.floor(h / 2) ? WD[1] : ST[1];   // a slab slipped: the dark under it, a lath
        let t = (east ? 4 : 3) + (sv < 0.25 ? -1 : sv > 0.8 ? 1 : 0);
        if (j === h - 1) t = 1; else if (j === h - 2) t += 1; else if (q < 1) t = 2;   // the shadow under a course's butts, their lit edge, the joints
        if (fbm(x, y, 7, 20) > 0.68 && j < h - 1) return idx(MO, 2 + (east ? 1 : 0) + (j === h - 2 ? 1 : 0));
        return idx(ST, t); }); } for (let k = 0; k < 48; k++) { R(img, 10 + k, 45 - Math.round(k * 0.83), 2, 2, ST[6]); } R(img, 8, 45, 100, 3, ST[5]); R(img, 8, 47, 100, 1, ST[2]);
    for (let k = 0; k < 4; k++) R(img, cx - 9 + k * 5, 30, 2, 7, ST[1]);   // the four watch-marks
    R(img, cx - 1, 60, 2, 6, IR[3]); img.poly([[cx - 9, 66], [cx + 9, 66], [cx + 13, 96], [cx - 13, 96]], (x, y) => idx(E.verdigris, x > cx + 3 ? 2 : x > cx - 5 ? 1 : 0)); R(img, cx - 15, 96, 30, 2, E.verdigris[2]); R(img, cx - 1, 96, 2, 8, IR[2]); R(img, cx - 4, 100, 8, 5, RAG[2]); R(img, cx - 4, 100, 8, 1, RAG[3]);
    for (const [x, y] of [[24, 100], [86, 70], [30, 60]]) { R(img, x, y, 7, 3, MO[3]); R(img, x + 1, y + 3, 5, 2, MO[2]); }
    outline(img, ST[0]); return [img, cx, H - 1]; },
  // the shrine's plinth: two courses of dressed blocks of no one length, the joints dark, each block's arris lit and
  // its face weathered (stoneAt), its top worn hollow where feet have stood
  plinth() { const img = new Img(160, 16), joints = [[0, 27, 61, 88, 121, 160], [0, 14, 44, 79, 103, 140, 160]];
    for (let y = 0; y < 16; y++) for (let x = 0; x < 160; x++) { const row = y < 8 ? 0 : 1, J = joints[row], k = J.findIndex((a, i) => x >= a && x < J[i + 1]), x0 = J[k], x1 = J[k + 1], yy = y - row * 8;
      let c = stoneAt(x, y, (x - x0) / (x1 - x0), 80 + k + row * 9, { b: 3, lichen: row === 1 });
      if (x === x1 - 1 || yy === 7) c = ST[1]; else if (yy === 0) c = row === 0 ? ST[6 - (x > 50 && x < 110 && hash(x, 0, 81) > 0.5 ? 1 : 0)] : ST[5]; else if (x === x0) c = ST[4];
      if (y === 15) c = ST[1]; img.px(x, y, c); }
    return [img, 0, 16]; },
  // a cairn at the crossroads, stones of every shape heaped (slabs, rounds, the small on the large), a skull set on its top
  cairn() { const W = 60, H = 50, img = new Img(W, H);
    for (const [x, y, w, h, n, k] of [[1, 37, 17, 13, 7, 0.86], [15, 39, 14, 11, 9, 0.8], [27, 35, 18, 15, 6, 0.92], [43, 38, 16, 12, 8, 0.84], [5, 26, 16, 12, 6, 0.93], [19, 25, 19, 13, 9, 0.82], [36, 27, 17, 11, 7, 0.88], [11, 16, 15, 11, 8, 0.85], [25, 14, 17, 12, 6, 0.9], [19, 6, 15, 10, 9, 0.8]])
      boulder(img, x, y, w, h, x * 3 + y, { b: 3 - (hash(x, y, 7) > 0.7 ? 1 : 0), moss: hash(x, y, 8) > 0.5, n, k });
    skull(img, 25, 2); outline(img, ST[0]); return [img, 30, H - 1]; },
  // a rack by the lodge: a wolf's pelt and a hide scraped pale (grey-buff, so nothing brown that stands by it is lost)
  peltrack() { const W = 70, H = 84, img = new Img(W, H); for (const x of [6, 60]) post(img, x, 6, 4, H - 6, { R: BK, b: 3 }); beam(img, 2, 8, 66, 4, { R: BK, b: 3 });
    for (const [cx, RR] of [[22, WOLF], [46, [BIR[0], BIR[0], BIR[1], BIR[1], BIR[2], BIR[3]]]]) img.poly([[cx - 8, 12], [cx + 8, 12], [cx + 11, 28], [cx + 7, 54], [cx, 62], [cx - 7, 54], [cx - 11, 28]], (x, y) => hideAt(RR, x, y, (x - cx + 11) / 22, 33 + cx));
    outline(img, OL); return [img, W >> 1, H - 1]; },
};
// ================================================================ 5. the barrows
const P5 = {
  men(v) { const hh = [80, 104, 118, 62][v], w = [26, 30, 24, 34][v], img = new Img(w + 30, hh + 8); menhir(img, (w + 30) / 2, hh + 6, w, hh, 300 + v * 7, {}); if (v === 1) for (let k = 0; k < 3; k++) { const y = 40 + k * 16; img.ellipse((w + 30) / 2 + k - 2, y, 6, 5, (x, yy, u, vv) => (Math.abs(Math.hypot(u, vv) - 0.7) < 0.22 ? ST[1] : 0)); }   // ring-marks
    outline(img, ST[0]); return [img, (w + 30) >> 1, hh + 5]; },
  // a trilithon: two uprights and the lintel still on them (the way through is 76 wide and 96 high)
  trili() { const W = 150, H = 132, img = new Img(W, H); menhir(img, 26, H - 2, 30, 106, 61, { lean: 0.02 }); menhir(img, 124, H - 2, 28, 104, 62, { lean: -0.03 });
    slab(img, 6, 15, 138, 22, 64, { wob: 2, rag: 4 });   // the lintel
    outline(img, ST[0]); return [img, W >> 1, H - 1]; },
  // The recumbent stone between the flankers: a long block laid on its side, its top a low ridge lit along, its east end
  // in the moon; cup-marks pecked in its face (the lower lip of each lit), two of them ringed; moss in the hollows of its
  // top; its foot sunk in the turf.
  recum() { const W = 100, H = 36, img = new Img(W, H), top = (x) => { const u = (x - 2) / 96; return 5 + Math.round((u < 0.12 ? (0.12 - u) * 70 : u > 0.9 ? (u - 0.9) * 90 : 0) + (fbm(x, 0, 13, 91) - 0.5) * 5); };
    for (let x = 2; x < 98; x++) { const t0 = top(x), u = (x - 2) / 96; for (let y = t0; y < H; y++) { const j = y - t0; let c = j === 0 ? idx(ST, 5 + (u > 0.5 ? 1 : 0)) : j < 3 ? idx(ST, 4 + (u > 0.6 ? 1 : 0)) : stoneAt(x, y, u, 91, { b: 3 });
        if (j > 0 && j < 4 && fbm(x, y, 6, 92) > 0.62) c = idx(MO, 3 + (j === 1 ? 1 : 0));
        if (x > 94 && j > 0) c = idx(ST, 5);
        if (y > H - 4 && hash(x, y, 93) < 0.4 + (y - H + 4) * 0.2) c = y > H - 2 ? EA[1] : ST[1];
        img.px(x, y, c); } }
    for (const [x, y, ring] of [[28, 17, true], [42, 21, false], [57, 16, true], [70, 21, false]]) {
      if (ring) for (let a = 0; a < 24; a++) { const X = Math.round(x + Math.cos(a / 3.82) * 6), Y = Math.round(y + Math.sin(a / 3.82) * 4.5); if (a % 3) img.px(X, Y, ST[2]); }
      img.ellipse(x, y, 3, 2.4, (xx, yy, u, v) => (v < 0 ? ST[1] : ST[2])); for (let i = -2; i <= 2; i++) img.px(x + i, Math.round(y + 2.6), ST[5]); img.px(x + 3, y + 1, ST[4]); }
    outline(img, ST[0]); return [img, 50, H - 1]; },
  // the barrow's portal, seen from the side at the mouth of its passage: a great jamb stone, the lintel over the way in
  // (the opening under it is 80 high), kerb stones and a skull set in a niche
  portal() { const W = 86, H = 118, img = new Img(W, H); menhir(img, 30, H - 2, 34, 96, 71, { lean: 0.01 });
    slab(img, 2, 14, 82, 20, 72, { wob: 1.5, rag: 3 });   // the lintel
    for (let k = 0; k < 3; k++) img.ellipse(26 + k * 2, 44 + k * 14, 7, 6, (x, y, u, v) => (Math.abs(Math.hypot(u, v) - 0.68) < 0.24 ? ST[1] : 0));   // spirals worn to rings
    boulder(img, 56, H - 20, 26, 20, 5, { b: 3 }); skull(img, 66, H - 24); outline(img, ST[0]); return [img, 30, H - 1]; },
  // orthostats lining the passage (a 64 px run, 80 high), and a capstone of its roof
  // (in the passage's dark: no moon on them, only the stone's planes, its stains and its cracks, and earth packed between)
  ortho() { const W = 64, H = 82, img = new Img(W, H); R(img, 0, 0, W, H, EA[0]); for (const [x, w, hh, sd] of [[1, 20, 76, 3], [22, 18, 80, 4], [41, 22, 72, 5]]) { const top = (i) => hh - Math.round(fbm(x + i, 0, 6, sd) * 5);
      for (let i = 0; i < w; i++) for (let j = 0; j < top(i); j++) { const y = H - 1 - j, u = i / (w - 1), e = i === 0 || i === w - 1; img.px(x + i, y, e ? idx(ST, i ? 1 : 0) : j === top(i) - 1 ? idx(ST, 2) : stoneAt(x + i, y, u, sd + 90, { b: 1.4, lichen: false })); } }
    for (let x = 0; x < W; x++) for (let y = 0; y < H; y++) if (img.get(x, y) === EA[0] && hash(x, y, 7) > 0.8) img.px(x, y, EA[1]);   // the packing between them
    return [img, 0, H - 1]; },
  cap() { const W = 56, H = 16, img = new Img(W, H); slab(img, 1, 0, W - 2, 14, 94, { wob: 0, rag: 3, face: 2 }); outline(img, ST[0]); return [img, 0, 0]; },
  // The mound itself, seen behind the stones: a long low hump of pale barrow turf. Its grass in short upright strokes
  // (each column its own blades, so the turf has a nap and no grid), uneven where the earth has slumped under it, the
  // moon along its back and down its east end, tussocks standing up out of its line against the sky; kerb stones
  // along its foot.
  mound() { const W = 330, H = 84, img = new Img(W, H), CX = W / 2, RX = W / 2 - 4, RY = H + 56, BY = H + 60;
    const UV = (x, y) => [(x + 0.5 - CX) / RX, (y + 0.5 - BY) / RY], inside = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return false; const [u, v] = UV(x, y); return u * u + v * v <= 1; };
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { if (!inside(x, y)) continue; const [u, v] = UV(x, y), L = moonOn(u * 2.2, v * 1.4, Math.sqrt(Math.max(0.05, 1 - u * u - v * v)));
      const slump = fbm(x, y * 2, 22, 51), blade = hash(x, Math.floor((y + hash(x, 0, 52) * 5) / 4), 53);
      let t = 2 + band(L) + (slump > 0.66 ? 1 : slump < 0.32 ? -1 : 0) + (blade > 0.82 ? 1 : blade < 0.14 ? -1 : 0);
      if (!inside(x, y - 1)) t = 4 + (u > 0 ? 1 : 0); else if (!inside(x, y - 2) && u > -0.2) t = 4;   // the moon along its back
      img.px(x, y, idx(GRAVE, t)); }
    for (let x = 4; x < W - 4; x++) { let top = 0; while (top < H && !inside(x, top)) top++; if (top >= H - 4 || hash(x >> 1, 3, 54) < 0.45) continue; const n = 1 + Math.floor(hash(x, 4, 54) * 3);
      for (let j = 1; j <= n; j++) img.px(x + (j > 1 && hash(x, 5, 54) > 0.5 ? 1 : 0), top - j, GRAVE[j === n ? 5 : 4]); }   // tussocks against the sky
    for (let x = 12, k = 0; x < W - 24; x += 20 + Math.floor(hash(k, 1, 9) * 22), k++) { const w = 14 + Math.floor(hash(k, 2, 9) * 12), hh = 10 + Math.floor(hash(k, 3, 9) * 14); boulder(img, x, H - hh, w, hh, x, { b: 2, MR: GRAVE }); } outline(img, YEW[0]); return [img, W >> 1, H - 1]; },
  // offerings at the door: a leaning slab, a pot, bones
  offer() { const W = 60, H = 40, img = new Img(W, H); menhir(img, 16, H - 1, 18, 34, 81, { lean: 0.18 }); img.ellipse(40, H - 8, 7, 8, (x, y, u, v) => idx(RT, 2 + (u > 0.2 ? 1 : 0) - (v > 0.4 ? 1 : 0))); R(img, 36, H - 17, 9, 2, RT[4]); skull(img, 50, H - 6); R(img, 46, H - 2, 10, 2, BONE[2]); outline(img, ST[0]); return [img, 30, H - 1]; },
};
// ================================================================ 6. the blighted wood, the font's clearing, the road in
const P6 = {
  // A charcoal burner's clamp (about 80 tall): the billets stacked in a dome round a central stake and sealed with sods
  // laid grass-down in courses, then dusted over with ash and charcoal dust (paler on the crown, where the wind has had
  // it). It is alight inside: the vents near its foot and up its flanks glow, each with the scorch the heat has left
  // over it; the smoke-hole at the crown round the stake, the smoke standing up from it and from one vent; loose earth
  // and ash raked round its foot. The moon from the upper right takes its crown and its east flank.
  clamp() { const W = 150, H = 150, img = new Img(W, H), cx = 70, RX = 62, RY = 82, BY = H + 6;
    const UV = (x, y) => [(x + 0.5 - cx) / RX, (y + 0.5 - BY) / RY], inside = (x, y) => { if (x < 0 || y < 0 || x >= W || y >= H) return false; const [u, v] = UV(x, y); return u * u + v * v <= 1; };
    sods(img, inside, (x, y) => domeN(...UV(x, y)), (x, y) => BY - y, (x, y) => { const [u, v] = UV(x, y), r = Math.sqrt(Math.max(0.01, 1 - v * v)); return Math.asin(clamp(u / r, -1, 1)) * RX * r; },
      (x, y, k, L, lip, seam, bump) => { const [, v] = UV(x, y), kind = hash(k, 3, 11), ash = fbm(x, y, 12, 21) + (-v - 0.55) * 0.6 + (kind > 0.82 ? -0.25 : 0);
        let t = 1 + band(L) + bump - (hash(k, 4, 11) < 0.22 ? 1 : 0) + (lip && L > 0 ? 1 : 0) - (seam ? 2 : 0);
        if (ash > 0.64) return idx(ASH, t);   // ash lying in patches, most on the crown
        if (kind > 0.82) return idx(CHAR, t + 1);   // a sod burnt black where the fire came near
        if (kind > 0.55 && lip && hash(x, 7, k) > 0.4) return idx(OLV, 1 + (L > 0.3 ? 1 : 0));   // the dead grass at a turf's edge
        return idx(EA, t); },
      { ch: 9, sw: 16, seed: 3 });
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (inside(x, y) && !inside(x, y - 1) && UV(x, y)[0] > -0.35) { img.px(x, y, ASH[UV(x, y)[0] > 0.2 ? 4 : 3]); }   // the moon along its crown
    // the smoke-hole at the crown, the stake standing in it
    img.ellipse(cx, H - 75, 7, 2.5, (x, y, u, v) => (Math.hypot(u, v) > 0.7 ? CHAR[1] : CHAR[0])); R(img, cx - 2, H - 76, 4, 1, EMB[2]); post(img, cx - 2, H - 88, 4, 13, { R: CHAR, b: 2 });
    // the vents, each with its scorch above it
    for (const [dx, dy] of [[-34, -22], [-8, -44], [22, -30], [40, -12], [-48, -8], [8, -14]]) { const x = cx + dx, y = H + dy;
      for (let j = 1; j < 9; j++) for (let i = -2; i < 4; i++) if (inside(x + i, y - j) && 0.75 - j * 0.08 - Math.abs(i - 1) * 0.12 > 0.3) img.px(x + i, y - j, CHAR[j < 3 ? 0 : 1]);   // its scorch, a flat tongue
      for (const [i, j, c] of [[0, 0, CHAR[0]], [1, 0, CHAR[0]], [2, 0, CHAR[0]], [-1, 1, CHAR[0]], [0, 1, EMB[1]], [1, 1, EMB[3]], [2, 1, EMB[2]], [3, 1, CHAR[0]], [0, 2, CHAR[0]], [1, 2, EMB[2]], [2, 2, CHAR[0]], [1, 3, CHAR[0]]]) img.px(x + i, y + j, c); }   // a ragged gap in the sods, the fire seen in it
    // earth and ash raked round its foot, charcoal crumbs in it
    for (let x = cx - RX - 6; x < cx + RX + 6; x++) { const hh = 2 + Math.round(fbm(x, 0, 7, 9) * 3) - (Math.abs(x - cx) > RX ? Math.abs(x - cx) - RX : 0) * 0.5; for (let j = 0; j < hh; j++) img.px(x, H - 1 - j, j === Math.ceil(hh) - 1 ? ASH[x > cx ? 3 : 2] : hash(x, j, 31) > 0.7 ? CHAR[1] : idx(ASH, 1 + (x > cx + 20 ? 1 : 0))); }
    for (let x = 12; x < 128; x += 7) if (hash(x, 3, 3) > 0.5) R(img, x, H - 3 - hash(x, 1, 3) * 2, 3, 2, CHAR[hash(x, 2, 3) > 0.5 ? 2 : 1]);
    for (const [dx, dy] of [[-34, -22], [-8, -44], [22, -30], [40, -12], [-48, -8], [8, -14]]) warm(img, cx + dx + 2, H + dy + 1, 10, { core: 0.4 });
    warm(img, cx, H - 75, 10, { core: 0.4 });
    outline(img, CHAR[0]); smoke(img, cx + 2, H - 78, 70, ST, 5, 3); smoke(img, cx + 30, H - 56, 40, ST, 3, 2); return [img, cx, H - 1]; },   // (the smoke in the stone's cool greys: toward the night sky, never a warm grey)
  // The burners' hut: a cone of poles laid over with turf (about 116 tall), the sods in courses grass-out, moss in their
  // seams and grass hanging over each course's foot; the poles' ends out of its head, its doorway 72 high between two
  // posts under a lintel, a lantern hung by it.
  burnhut() { const W = 124, H = 122, img = new Img(W, H), cx = 60, TOP = 14, half = (y) => 5 + ((y - TOP) / (H - 1 - TOP)) * 50, ax = (y) => cx + 1 + ((y - TOP) / (H - TOP)) * 0.5;
    const inside = (x, y) => y >= TOP && y < H && Math.abs(x + 0.5 - ax(y)) <= half(y), U = (x, y) => clamp((x + 0.5 - ax(y)) / half(y), -1, 1);
    sods(img, inside, (x, y) => { const u = U(x, y); return [u * 0.88, -0.38, Math.sqrt(Math.max(0, 1 - u * u)) * 0.88]; }, (x, y) => H - y, (x, y) => Math.asin(U(x, y)) * half(y),
      (x, y, k, L, lip, seam, bump) => { const t = 1 + band(L) + bump - (hash(k, 4, 12) < 0.25 ? 1 : 0);
        if (seam) return idx(EA, 1 + (L > 0.3 ? 1 : 0));   // earth between the sods
        if (lip) return idx(MO, 2 + band(L) + (hash(x, 5, k) > 0.5 ? 1 : 0));   // the grass along a sod's top, mossed
        return idx(GRAVE, t + (fbm(x, y, 7, 40 + (k & 7)) > 0.66 ? 1 : 0)); },   // the turf, grass-out, dead and dark
      { ch: 9, sw: 13, seed: 7 });
    for (let y = TOP; y < H; y++) for (let x = 0; x < W; x++) if (inside(x, y) && !inside(x, y - 1) || (inside(x, y) && !inside(x + 1, y) && U(x, y) > 0)) img.px(x, y, U(x, y) > 0 ? MO[5] : MO[3]);   // the moon on its east edge
    for (let y = TOP + 8; y < H - 4; y += 9) for (let x = 0; x < W; x++) if (inside(x, y) && hash(x, y, 16) > 0.55) for (let j = 1; j < 2 + hash(x, y, 17) * 3; j++) if (inside(x, y + j)) img.px(x, y + j, idx(GR, 2 + (U(x, y) > 0.3 ? 1 : 0)));   // grass hung over the course under
    for (const dx of [-7, -2, 3, 8]) branch(img, [[cx + dx * 0.4, 18], [cx + dx, 2]], 3, 2, { R: BK, b: 3 });
    img.poly([[cx - 14, H - 1], [cx - 9, H - 74], [cx + 16, H - 74], [cx + 22, H - 1]], (x, y) => (x > cx + 12 ? EA[1] : x > cx + 9 && y < H - 60 ? EA[1] : EA[0])); post(img, cx - 17, H - 76, 4, 76, { R: BK, b: 3 }); post(img, cx + 20, H - 76, 4, 76, { R: BK, b: 3 }); beam(img, cx - 19, H - 79, 46, 4, { R: BK, b: 3 });
    lantern(img, cx + 34, H - 70); warm(img, cx + 34, H - 62, 34, { core: 0.5 });
    outline(img, OL); return [img, cx, H - 1]; },
  // Cordwood stacked for the clamps between two stakes: rows of sawn ends of their own sizes, some split in two, packed
  // as they came, the dark deep between them; ash and charcoal dust settled on the top logs.
  cord() { const W = 120, H = 50, img = new Img(W, H); logStack(img, 6, W - 5, H - 1, 4, 4.7, 1.7, 10.6, 77, 0.28);
    for (const [x, sd] of [[2, 3], [W - 3, 4]]) trunk(img, x, 2, H, 4, { wb: 5, seed: sd, style: 'oak' });
    outline(img, OL); return [img, 0, H - 1]; },
  // Sacks of charcoal, filled and tied: each sags on its bottom and bulges, its neck gathered and tied, the mouth standing
  // up ragged; creases down it, the moon on its east side, black dust on it from what's in it; lumps of charcoal spilled
  // at their feet, a facet of each catching the moon.
  sacks() { const W = 64, H = 40, img = new Img(W, H);
    const sack = (cx, hh, ww, sd, lean) => { const yb = H - 2;
      for (let j = 0; j < hh; j++) { const v = j / hh, hw = (ww / 2) * (v < 0.12 ? 0.86 + v : v < 0.7 ? 0.98 - (v - 0.12) * 0.15 : 0.89 * (1 - (v - 0.7) * 2.3)), c0 = cx + lean * j;
        for (let i = -Math.ceil(hw); i <= hw; i++) { const x = Math.round(c0 + i), y = yb - j, u = i / Math.max(1, hw), cr = Math.sin(u * 5 + fbm(x, y, 8, sd) * 4 + v * 3);
          const L = moonOn(u * 0.9, -0.25 - (v > 0.7 ? 0.4 : 0), Math.sqrt(Math.max(0, 1 - u * u)));
          let c = idx(SACK, 2 + band(L) + (cr > 0.75 ? 1 : cr < -0.8 ? -1 : 0) - (j < 2 ? 1 : 0));
          if (fbm(x, y, 5, sd + 1) < 0.3 + (1 - v) * 0.08) c = idx(CHAR, 2 + band(L));
          img.px(x, y, c); } }
      const nx = Math.round(cx + lean * hh), ny = yb - hh;
      for (let i = -3; i <= 3; i++) { const h = 2 + Math.round(hash(i, sd, 3) * 3); for (let j = 0; j < h; j++) img.px(nx + i + (j > 1 ? Math.sign(i) : 0), ny - j, idx(SACK, 2 + (i > 0 ? 1 : 0) + (j === h - 1 ? 1 : 0))); }
      R(img, nx - 3, ny + 1, 7, 2, ROPE[2]); R(img, nx - 3, ny + 1, 7, 1, ROPE[3]); img.px(nx + 3, ny + 2, ROPE[3]); img.px(nx + 4, ny + 3, ROPE[2]); img.px(nx + 4, ny + 4, ROPE[1]); };
    sack(13, 25, 18, 1, -0.08); sack(32, 30, 20, 2, 0.04); sack(51, 21, 17, 3, 0.12);
    const r = rng(4); for (let k = 0; k < 16; k++) { const x = 6 + Math.floor(r() * 52), w = 2 + Math.floor(r() * 3), h = 1 + Math.floor(r() * 2); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) img.px(x + i, H - 1 - j, i === w - 1 && j === h - 1 ? CHAR[5] : j === h - 1 ? CHAR[3] : CHAR[1]); }
    outline(img, OL); return [img, W >> 1, H - 1]; },
  // the ferry's post on the bank, its rope gone slack into the water; the raft sunk at mid-ford
  ferrypost() { const W = 30, H = 96, img = new Img(W, H); trunk(img, 12, 8, H - 1, 10, { wb: 13, seed: 3, R: WD, b: 2 }); for (let k = 0; k < 4; k++) R(img, 5, 18 + k * 3, 15, 2, ROPE[3 - (k & 1)]); R(img, 6, 6, 13, 3, WD[4]); for (let i = 0; i < 16; i++) { img.px(19 + (i >> 1), 24 + i * 4, ROPE[2]); img.px(19 + (i >> 1), 25 + i * 4, ROPE[2]); img.px(19 + (i >> 1), 26 + i * 4, ROPE[1]); } outline(img, OL); return [img, 12, H - 1]; },
  // The ferry's raft sunk at mid-ford, settling by its east end: three logs side by side, lashed at four places, seen
  // from its side (the near log whole, the tops of the two beyond it over it), slime and weed on them at the water.
  raft() { const W = 100, H = 20, img = new Img(W, H), tilt = (x) => (x - 4) * 0.05;
    for (const [dy, d, b] of [[-4, 5, 1], [-2, 5, 2], [0, 7, 2]]) for (let x = 4 + (dy ? 2 : 0); x < 96 - (dy ? 1 : 0); x++) { const yt = Math.round(8 + dy + tilt(x));
      for (let j = 0; j < d; j++) { const v = (j + 0.5) / d; let c = idx(BK, b + (v < 0.2 ? 2 : v < 0.45 ? 1 : v > 0.8 ? -1 : 0) - (hash(Math.floor(x / 4), j >> 1, 84 + dy) > 0.78 ? 1 : 0));
        if (yt + j >= 13 && hash(x, j, 85) > 0.3) c = idx(GRAVE, 1 + (v < 0.5 ? 1 : 0));
        img.px(x, yt + j, c); } }
    logFace(img, 4, 11.5, 2.6, 3.6, 86, { b: 2 }); logFace(img, 96, 16, 2.6, 3.6, 87, { b: 2 });
    for (const x of [14, 38, 62, 86]) for (let j = 0; j < 9; j++) { const y = Math.round(4 + tilt(x) + j), xx = x + (j >> 1); img.px(xx, y, ROPE[j % 3 === 0 ? 3 : 2]); img.px(xx + 1, y, ROPE[1]); }
    for (let x = 20; x < 80; x += 9) if (hash(x, 1, 88) > 0.4) for (let j = 0; j < 4; j++) img.px(x + (j & 1), Math.round(15 + tilt(x)) + j, GRAVE[3]);
    outline(img, OL); return [img, 50, 14]; },
  // a lantern on a tall iron crook (132 tall): the light is well over his head
  // a lamp on the way: a squared post of oak, weathered, its foot in a slab, and the iron crook strapped to its head
  // with the lantern hung from the crook's end. side: 1 the crook reaches east, -1 west (crookW); the post is lit on
  // its east either way (never mirrored), and the lantern's light falls only on the faces turned to it
  crook(side = 1) { const W = 40, H = 134, img = new Img(W, H), E_ = side > 0, p0 = E_ ? 8 : W - 15, sc = p0 + 2, ax = E_ ? 20 : W - 21, hx = E_ ? 28 : W - 30, lx = E_ ? 29 : W - 30;
    post(img, p0, 16, 7, H - 20, { R: WD, b: 2 });
    for (let y = 22; y < H - 6; y++) if (fbm(0, y, 7, 131) > 0.58) img.px(p0 + 2 + Math.round(fbm(1, y, 19, 131) * 2), y, WD[1]);   // a check down its face
    for (let y = 12; y < 30; y++) { img.px(sc, y, IR[2]); img.px(sc + 1, y, IR[4]); img.px(sc + 2, y, IR[3]); }   // the crook's stem, up the post's head
    for (let a = 0; a < 26; a++) { const t = Math.PI * (a / 25), x = ax - side * Math.cos(t) * 9 - (E_ ? 0 : 1), y = 13 - Math.sin(t) * 9; R(img, x, y, 2, 2, IR[x > ax ? 4 : 3]); } R(img, hx, 13, 2, 6, IR[3]);
    for (const y of [18, 27]) for (let x = p0 - 1; x < p0 + 8; x++) { img.px(x, y, IR[x > p0 + 4 ? 4 : 3]); img.px(x, y + 1, IR[1]); }   // its straps
    for (const y of [18, 27]) img.px(p0 + 1, y, IR[5]);
    lantern(img, lx, 20); slab(img, p0 - 4, H - 6, 15, 6, 132, { wob: 0, rag: 1, face: 1 });
    warm(img, lx, 27, 17, { core: 0.5, only: (x, y) => y < 31 && (x < p0 || x > p0 + 6 || (E_ ? x >= p0 + 4 : x <= p0 + 2)) });   // the post's face toward the lantern and the iron by it
    outline(img, OL); return [img, p0 + 3, H - 1]; },
  // the ring of old stones round the font: low, rounded, sunk, mossed (three of them)
  ringst(v) { const hh = [44, 58, 36][v], w = [30, 26, 38][v], img = new Img(w + 8, hh + 4); boulder(img, 4, 2, w, hh + 2, 500 + v, { b: 3, k: 0.9, MR: GRAVE }); for (let k = 0; k < 2; k++) R(img, 10 + k * 8, 16 + k * 9, 6, 2, ST[1]); outline(img, ST[0]); return [img, (w + 8) >> 1, hh + 3]; },
  // a boundary pier of Phobos on the paved road: dressed stone, the bell cut in its face, a lamp on an iron bracket
  pier6() { const W = 50, H = 116, img = new Img(W, H);
    for (let y = H - 8, k = 0; y > 8; k++) { const ch = 11 + (hash(k, 1, 120) > 0.6 ? 2 : 0), y0 = y - ch, jx = [0, 15, 9, 0, 18, 11][k % 6];   // courses of dressed stone, no joint over another
      for (let yy = Math.max(8, y0); yy < y; yy++) for (let x = 8; x < 34; x++) { const j = yy - y0, seg = jx && x >= 8 + jx ? 1 : 0, sx0 = seg ? 8 + jx : 8;
        let c = stoneAt(x, yy, (x - 8) / 26, 120 + k * 3 + seg, { b: 3, lichen: k < 3 });
        if (j === ch - 1 || (jx && x === 7 + jx)) c = ST[1]; else if (j === 0 || x === 33) c = ST[5]; else if (x === 8) c = ST[2]; else if (seg && x === sx0) c = ST[4];
        img.px(x, yy, c); }
      y = y0; }
    slab(img, 4, H - 8, 34, 8, 131, { wob: 0, rag: 1, face: 2 }); slab(img, 5, 0, 32, 9, 132, { wob: 0, rag: 1, face: 2 });   // its plinth and its cap
    bellDevice(img, 21, H - 70, ST, 5); bellDevice(img, 21, H - 70, ST, 1);
    bellDevice(img, 21, H - 70, [ST[1], ST[1], ST[1], ST[1], ST[6], ST[6]], 3);
    R(img, 34, H - 96, 10, 2, IR[3]); R(img, 42, H - 96, 2, 6, IR[3]); lantern(img, 43, H - 90); warm(img, 43, H - 83, 18, { core: 0.4 }); outline(img, ST[0]); return [img, 21, H - 1]; },
  // the last milestone: PHOBOS, a mile; the bell over the numeral. Weathered stone (stoneAt), its round head and east
  // edge in the moon, the grass and earth at its foot
  milestone() { const W = 34, H = 50, img = new Img(W, H), hwA = (j) => (j < 0 ? -1 : j < 12 ? Math.round(Math.sqrt(144 - (12 - j) * (12 - j))) : 12), inS = (i, j) => j >= 0 && j < 46 && i >= -hwA(j) && i < hwA(j);
    for (let j = 0; j < 46; j++) { const hw = hwA(j); for (let i = -hw; i < hw; i++) { const u = (i + hw) / (2 * hw); let c = stoneAt(17 + i, 4 + j, u, 19, { b: 3 });
      if (!inS(i, j - 1)) c = ST[u > 0.45 ? 6 : 5]; else if (!inS(i + 1, j)) c = ST[5]; else if (!inS(i - 1, j)) c = ST[2]; if (j > 41 && hash(i, j, 20) < 0.5) c = EA[1];
      img.px(17 + i, 4 + j, c); } }
    bellDevice(img, 17, 12, [ST[1], ST[1], ST[1], ST[1], ST[2], ST[2]], 3); R(img, 16, 30, 2, 10, ST[1]); R(img, 12, 30, 2, 3, ST[1]); for (let y = 30; y < 40; y++) img.px(18, y, ST[5]);
    slab(img, 3, H - 5, 28, 5, 21, { wob: 0, rag: 1, face: 1 }); outline(img, ST[0]); return [img, 17, H - 1]; },
  // a carter's wain abandoned on the road, a wheel gone, its load of charcoal spilled
  cart() { const W = 150, H = 66, img = new Img(W, H); bmCart(img, 30, H - 1, { w: 76, r: 18, load: (im, x, bed, w) => { for (let k = 0; k < 5; k++) { const cx = x + 10 + k * 13, cy = bed - 5 - (k % 2) * 3; im.ellipse(cx, cy, 8, 7, (xx, yy, u, v) => { const cr = Math.sin(u * 5 + fbm(xx, yy, 6, 140 + k) * 4); let c = idx(SACK, 1 + band(moonOn(u, v, Math.sqrt(Math.max(0, 1 - u * u - v * v)))) + (cr > 0.8 ? 1 : 0)); if (fbm(xx, yy, 5, 141) < 0.3) c = CHAR[2]; return c; }); im.px(cx - 1, cy - 7, ROPE[3]); im.px(cx, cy - 7, ROPE[2]); im.px(cx, cy - 8, SACK[3]); im.px(cx + 1, cy - 8, SACK[4]); } } });
    bmWheel(img, 18, H - 9, 18); for (let y = H - 7; y < H; y++) for (let x = 0; x < 40; x++) if (img.a(x, y) && y > H - 4) img.px(x, y, 0); R(img, 100, H - 4, 30, 4, CHAR[1]); R(img, 106, H - 6, 16, 2, CHAR[2]);
    outline(img, OL); return [img, 75, H - 1]; },
  // the toll bar across the road, raised and left so: a squared post, checked down its grain; the bar a round pole, its
  // paint in bands flaking back to the grey wood; a stone lashed to its short end for a counterweight
  tollbar() { const W = 150, H = 120, img = new Img(W, H); const P = E.carpet || RAG;
    post(img, 20, 30, 8, H - 30, { R: WD, b: 2 }); for (let y = 36; y < H - 4; y++) if (fbm(0, y, 6, 95) > 0.55) img.px(22 + Math.round(fbm(1, y, 20, 95) * 3), y, WD[1]);
    R(img, 18, 28, 12, 3, WD[3]); R(img, 18, 28, 12, 1, WD[5]); R(img, 18, 30, 12, 1, WD[1]);
    for (let i = 0; i < 124; i++) { const x = 8 + i, y = Math.round(70 - i * 0.52); for (let j = 0; j < 5; j++) { const v = (j + 0.5) / 5, painted = i % 24 < 12 && i > 30 && fbm(x, y + j, 3, 96) < 0.64;
        img.px(x, y + j, painted ? idx(P, Math.min(P.length - 1, 2 + (v < 0.3 ? 1 : 0) - (v > 0.8 ? 1 : 0))) : idx(WD, 2 + (v < 0.25 ? 2 : v < 0.6 ? 1 : v > 0.85 ? -1 : 0))); } }
    boulder(img, 1, 60, 16, 17, 97, { b: 3, moss: false, n: 7 }); for (const y of [64, 71]) for (let x = 1; x < 17; x++) if (img.a(x, y)) { img.px(x, y, ROPE[2 + ((x >> 1) & 1)]); img.px(x, y + 1, ROPE[1]); }
    // what it turns on: two iron straps round the post, over and under the bar, and the pin through post and bar
    // between them, its head and washer in front, lit from the moon's side
    for (const [y0, up] of [[54, 1], [69, 0]]) for (let x = 19; x < 30; x++) { img.px(x, y0, IR[up ? 4 : 3]); img.px(x, y0 + 1, IR[2]); img.px(x, y0 + 2, IR[1]); if (x === 21 || x === 27) img.px(x, y0 + 1, IR[5]); }
    img.ellipse(24.5, 62.5, 3.6, 3.6, (x, y, u, v) => (Math.hypot(u, v) > 0.72 ? IR[1] : idx(IR, 2 + (u - v > 0.3 ? 2 : u - v > -0.3 ? 1 : 0))));
    img.px(25, 61, IR[5]); img.px(23, 64, IR[1]);
    slab(img, 13, H - 6, 22, 6, 98, { wob: 0, rag: 1, face: 1 }); outline(img, OL); return [img, 24, H - 1]; },
};
export const PROPS = { 1: P1, 2: P2, 3: P3, 4: P4, 5: P5, 6: P6 };

