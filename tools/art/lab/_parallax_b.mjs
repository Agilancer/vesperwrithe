// The Alchemist's Laboratory parallax, part b: 7 specimen_cellar .. 12 glassblower_arcade (roster: see _parallax_a.mjs).
import { facets, gl, Tx, W, at, hash, cl, E, lit, pool, Cu, Vd, Ir, Dp, Ea, Hl, Fl, Wd, GB, GA, GR, GVi, Ic, Gn, Lf, Wx, St, Lt, sootBrick, sootFan, streak, plates, rivets, skirt, girderI, vpipe, hpipe, collar, elbowRound, tube, gauge, valve, verd, Pf, vessel, cork, bottle, LIQ, GLS, crystal, glyph, chalkCircle, chalkPoly, chalkLine, flame, fireMouth, bulge, dome, cyl, tub, slab, corbel, lampGlass, K, hv, roundArch, chainV, post } from './_parallax_kit.mjs';

const fillRect = (T, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = typeof fn === 'function' ? fn(x, y) : fn; if (c) T.px(x, y, c); } };
const px2 = (T, x, y, c) => T.px(x, y, c);

// ---------------------------------------------------------------------------------------------------------------------------------------
// 7 specimen cellar: a sealed jar in every arched niche, a pale thing floating in the liquor, a brass tag on the lid cord
const PALE = (t) => at(Wx, t);
function specimen(T, cx, y0, kind) { // inside a jar whose liquor spans about cx-10..cx+10, y0..y0+44
  const p = (x, y, t) => T.px(x, y, PALE(t));
  if (kind === 0) { for (let j = 0; j < 38; j++) { const x = Math.round(cx + 6.5 * Math.sin(j / 38 * Math.PI * 3.2)); for (let i = 0; i < 3; i++) p(x + i - 1, y0 + 3 + j, i === 2 ? 1.5 : i === 0 ? 0.2 : 0.9); } T.px(cx + 1, y0 + 4, at(Dp, 0)); }
  else if (kind === 1) { for (let j = 0; j < 30; j++) for (let i = 0; i < 4; i++) p(cx - 2 + i + (j > 20 ? Math.round((j - 20) * 0.1) : 0), y0 + 6 + j, i === 3 ? 1.4 : i === 0 ? 0.1 : 0.8); for (const [dx, dy, L] of [[-1, 12, 10], [1, 18, 11], [0, 28, 8]]) for (let q = 0; q < L; q++) { const s = dx < 0 ? -1 : 1; p(cx + s * (2 + q * 0.7), y0 + dy - Math.round(q * 0.4), 0.6 + (s > 0 ? 0.5 : 0)); p(cx + s * (2 + q * 0.7), y0 + dy - Math.round(q * 0.4) + 1, 0.2); } }
  else if (kind === 2) { bulge(T, cx, y0 + 34, 8, 5, Wx, 1.2); bulge(T, cx + 6, y0 + 29, 4, 3, Wx, 1.3); T.px(cx + 8, y0 + 28, at(Dp, 0)); for (const s of [-1, 1]) for (let q = 0; q < 8; q++) { p(cx + s * (6 + Math.round(q * 0.8)), y0 + 35 + Math.round(Math.abs(q - 3) * 0.5) + (q > 3 ? 1 : 0), 0.7 + (s > 0 ? 0.4 : 0)); } }
  else if (kind === 3) { bulge(T, cx, y0 + 24, 7, 10, Wx, 1.1); for (const s of [-1, 1]) for (let j = 0; j < 4; j++) p(cx + s * (4 - Math.floor(j / 2)), y0 + 12 + j, 0.6 + (s > 0 ? 0.6 : 0)); T.rect(cx - 5, y0 + 21, 3, 2, at(GA, 3.4)); T.rect(cx + 2, y0 + 21, 3, 2, at(GA, 3.4)); T.px(cx - 4, y0 + 21, at(Dp, 0)); T.px(cx + 3, y0 + 21, at(Dp, 0)); T.px(cx, y0 + 24, at(GA, 1.4)); for (let q = 0; q < 7; q++) { p(cx - 4 + q, y0 + 33, 0.5); } }
  else { bulge(T, cx - 1, y0 + 28, 9, 4, Wx, 1.2); for (let j = 0; j < 7; j++) for (let i = 0; i < 1 + Math.floor(j * 0.9); i++) p(cx + 8 + i, y0 + 25 + j - 3 + (j > 3 ? 0 : 0), 0.7); T.px(cx - 6, y0 + 27, at(Dp, 0)); for (let q = 0; q < 8; q++) p(cx - 4 + q, y0 + 25, 1.6); } }
export function specimenCellar() { const H = 224, FL = 214, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 2.2, { seed: 21 }); T.map(0, 0, W, 26, (c) => lit(c, -1));
  const liq = [[GA, 2.1], [Gn, 2.7], [Ic, 2.2], [GA, 1.9], [Gn, 2.3], [Ic, 2.6], [GA, 2.2], [Gn, 2.9]];
  for (let k = 0; k < 8; k++) { const cx = 32 + k * 64, hw = [25, 21, 25, 19, 25, 22, 24, 19][k], ys = [70, 62, 76, 66, 70, 58, 74, 64][k], jh = [56, 46, 58, 42, 56, 50, 60, 40][k], arch = roundArch(cx, ys, hw), y1 = 176;
    // the niche: a round-headed hole with a stone surround and a slab shelf
    for (let y = 36; y < y1 + 6; y++) for (let x = cx - hw - 5; x < cx + hw + 5; x++) { const out = y < ys ? roundArch(cx, ys, hw + 5)(x, y) : Math.abs(x + 0.5 - cx) < hw + 5; if (!out) continue; const inn = y < ys ? arch(x, y) : Math.abs(x + 0.5 - cx) < hw; if (inn) T.px(x, y, at(Dp, 0.7 + (x > cx + hw - 4 ? 0.6 : 0) + (x < cx - hw + 3 ? -0.4 : 0))); else T.px(x, y, at(St, 2.5 + (y < ys && !roundArch(cx, ys, hw + 5)(x, y - 1) ? 1.5 : 0) + (x > cx + hw ? 0.8 : x < cx - hw - 2 ? -0.5 : 0))); }
    slab(T, cx - hw - 6, cx + hw + 6, y1, 6, St, 3); for (const sx of [cx - hw - 2, cx + hw - 6]) corbel(T, sx, y1 + 6, 8);
    // the jar: lead-capped, liquor to the shoulder, the specimen floating in it; a tag on a cord
    const L = liq[k], [gR, gb] = [GB, 3], pf = Pf.jar(k % 2 ? 11 : 13, jh, 8, 3), jy = y1 - pf.length;
    vessel(T, cx, jy, pf, { R: k % 2 ? Gn : GB, b: k % 2 ? 2.6 : 3, LR: L[0], lb: L[1], fill: jh - 6 }); specimen(T, cx, jy + 12, k % 5);
    T.rect(cx - 9, jy - 2, 19, 3, at(Ir, 3)); T.rect(cx - 9, jy - 2, 19, 1, at(Ir, 4.6)); T.rect(cx - 9, jy + 1, 19, 1, at(Ir, 1)); T.rect(cx - 5, jy - 4, 11, 2, at(Ir, 3.4));
    for (let j = 0; j < 14; j++) T.px(cx + 9 + (j > 8 ? 1 : 0), jy + j, at(Wd, 3)); T.rect(cx + 8, jy + 14, 6, 7, at(Cu, 3.2)); T.rect(cx + 8, jy + 14, 6, 1, at(Cu, 4.8)); glyph(T, cx + 8, jy + 15, k * 3 + 1, at(Cu, 0.6));
    pool(T, cx + 6, y1 - 20, 34, 40, 2); }
  // an iron channel (drain) along the foot and a worn stone kerb
  fillRect(T, 0, FL - 14, W, FL - 10, (x, y) => at(Ea, y === FL - 14 ? 3 : 1)); skirt(T, FL - 10, 8 + 10, { b: 2.2 }); T.map(0, FL - 4, W, FL + 6, (c) => c);
  for (let x = 0; x < W; x += 16) T.rect(x + 2, FL - 6, 10, 2, at(Dp, 0.4));
  return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 8 pipe forest: verticals of unlike bore with collars, headers across the whole strip, tees, gauges, valves, wall clips, verdigris at the joints
export function pipeForest() { const H = 192, FL = 182, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 1.9, { seed: 31 }); T.map(0, 0, W, 16, (c) => lit(c, -1));
  const verts = [[18, 8, 3.4], [52, 12, 3], [86, 6, 3.8], [118, 10, 3.2], [158, 8, 2.8], [196, 14, 3.4], [236, 6, 3.6], [270, 10, 3], [308, 8, 3.8], [342, 12, 3.2], [384, 6, 3.4], [416, 10, 2.9], [452, 8, 3.6], [488, 12, 3.2]];
  // wall clips and soot behind each pipe
  verts.forEach(([x, w, b], i) => { sootFan(T, x, 30, 150, w / 2 + 1, w / 2 + 8, 1); vpipe(T, x, 0, FL, w, Cu, b); for (let y = 20 + (i % 4) * 9; y < FL - 6; y += 44) { T.rect(Math.round(x - w / 2) - 1, y, w + 2, 3, at(Ir, 3)); T.rect(Math.round(x - w / 2) - 1, y, w + 2, 1, at(Ir, 4.8)); } });
  // three headers across the whole strip (they wrap), the top in front of the verticals
  hpipe(T, 0, W, 34, 14, Cu, 3.1); for (let x = 12; x < W; x += 64) collar(T, x, 34, 14, false, Cu, 3.2);
  hpipe(T, 0, W, 104, 9, Cu, 3.6); for (let x = 40; x < W; x += 80) collar(T, x, 104, 9, false, Cu, 3.4);
  // a low gutter pipe of verdigris-eaten copper running into a wall drain
  hpipe(T, 0, W, 166, 8, Cu, 2.6); for (let x = 20; x < W; x += 52) { collar(T, x, 166, 8, false, Cu, 2.6); verd(T, x + 1, 170, 8, 2); }
  // tees: round bosses where verticals meet headers, with a drip of verdigris under
  for (const [x] of verts) { T.rect(x - 7, 31, 15, 3, at(Cu, 4.2)); T.rect(x - 7, 36, 15, 2, at(Cu, 1.6)); }
  // valves and gauges on selected verticals
  valve(T, 86, 70); valve(T, 270, 136); valve(T, 416, 78); gauge(T, 52, 60, 9, -0.9); gauge(T, 196, 76, 10, -1.6); gauge(T, 342, 126, 8, -0.4); gauge(T, 488, 66, 9, -2.1);
  for (const [x, y, h] of [[52, 40, 14], [158, 38, 22], [236, 104, 20], [308, 38, 26], [384, 105, 12], [118, 104, 18], [452, 38, 24]]) verd(T, x + 2, y, h, 2);
  // a manifold: a fat horizontal drum low on the wall with six branch stubs rising to the header
  const mx = 150, mw = 150; hpipe(T, mx, mx + mw, 137, 14, Cu, 3);   // (a lying drum is lit across its girth; cyl() lit it along its length and it read as a ghost) for (let x = mx + 14; x < mx + mw - 6; x += 24) { vpipe(T, x, 108, 130, 5, Cu, 3.4); collar(T, x, 112, 5, true, Cu, 3.4); }
  T.rect(mx - 4, 128, 5, 18, at(Cu, 4)); T.rect(mx + mw - 1, 128, 5, 18, at(Cu, 4.4)); for (let j = 0; j < 3; j++) T.rect(mx - 4, 130 + j * 6, 5, 1, at(Cu, 1.4));
  skirt(T, FL, 10, { b: 2.2 }); pool(T, 260, 120, 80, 60, 2); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 9 bellows gallery: four great bellows on timber stands, boards, leather folds, an iron nozzle to a brick tuyere with a glow, chain over a pulley to a stone weight
function bellows(T, x0, FL, o = {}) { const L = o.L ?? 80, lowY = FL - 72, open = o.open ?? 22, hx = x0, tipx = x0 + L;
  // stand: two posts and a stretcher
  for (const px of [x0 + 6, x0 + L - 10]) { K.post(T, px, lowY + 4, FL, 6, Wd, 3); T.rect(px - 1, lowY + 4, 8, 2, at(Wd, 4.2)); } K.beam(T, x0 + 3, FL - 22, x0 + L - 2, 4, Wd, 2.8);
  // lower board (fixed) and upper board (hinged at the back, lifted at the front)
  fillRect(T, x0, lowY, tipx, lowY + 5, (x, y) => at(Wd, y === lowY ? 4.6 : y === lowY + 4 ? 1.4 : 3 + (x > tipx - 3 ? 0.6 : 0)));
  // leather folds between the boards: a pleated skin, three tones
  for (let x = x0 + 2; x < tipx - 1; x++) { const t = (x - x0) / L, ytop = Math.round(lowY - open * t) + 4; const pleat = Math.floor((x - x0) / 6) % 2; for (let y = ytop; y < lowY; y++) { const k = (x - x0) % 6; let tt = 2 + (k === 0 ? -1.6 : k === 5 ? 1.2 : k < 3 ? 0 : 0.5) + (pleat ? 0.5 : -0.3) - (y > lowY - 4 ? 0.8 : 0) + (y < ytop + 2 ? 0.7 : 0); T.px(x, y, at(Lt, tt)); } }
  fillRect(T, x0, lowY - 5, x0 + 4, lowY, at(Wd, 2)); // the back block the boards hinge on
  // upper board: a slanted plank (drawn column by column), an iron strap and a handle eye
  for (let x = x0; x < tipx; x++) { const t = (x - x0) / L, y = Math.round(lowY - open * t) - 1; for (let j = 0; j < 5; j++) T.px(x, y + j - 4 + 4, at(Wd, j === 0 ? 4.6 : j === 4 ? 1.4 : 3.2)); }
  for (const f of [0.28, 0.7]) { const x = Math.round(x0 + L * f), y = Math.round(lowY - open * f) - 6; T.rect(x, y, 3, 8, at(Ir, 3)); T.rect(x + 2, y, 1, 8, at(Ir, 4.6)); }
  const ex = Math.round(x0 + L * 0.5), ey = Math.round(lowY - open * 0.5) - 8; T.rect(ex - 1, ey, 3, 4, at(Ir, 3.4)); // eye
  // the nozzle: an iron cone from the front of the lower board into the tuyere
  const nz = lowY + 1; for (let x = tipx; x < tipx + 26; x++) { const w = Math.max(1, 3 - Math.floor((x - tipx) / 10)); for (let j = -w; j <= w; j++) T.px(x, nz + j, at(Ir, 3.4 + (j < 0 ? 1.2 : j > 0 ? -1 : 0.4))); }
  // the brick tuyere block with a glow
  const bx = tipx + 24, bw = 34; sootBrick(T, bx, nz - 20, bx + bw, FL - 4, 3.3, { R: Hl, seed: o.seed || 1, bw: 11 }); slab(T, bx - 2, bx + bw + 2, nz - 22, 3, Ea, 4.6);
  fireMouth(T, bx + 14, nz - 6, 12, 12, { heat: 2.4 }); T.rect(bx + 13, nz - 1, 1, 7, at(Ir, 3)); pool(T, bx + 20, nz, 34, 30, 3);
  return { ex, ey }; }
export function bellowsGallery() { const H = 224, FL = 214, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 1.7, { seed: 41 }); T.map(0, 0, W, 30, (c) => lit(c, -1));
  K.beam(T, 0, 20, W, 10, Wd, 2.8); for (const x of [0, 170, 340]) { T.rect(x + 2, 30, 8, 40, at(Wd, 2)); T.rect(x + 2, 30, 2, 40, at(Wd, 1)); T.rect(x + 8, 30, 2, 40, at(Wd, 3.6)); }
  const xs = [8, 178, 348];
  xs.forEach((x0, i) => { const { ex, ey } = bellows(T, x0, FL, { L: 96 + (i % 2) * 6, open: 30 + (i * 7) % 10, seed: i + 1 });
    // chain from the eye up over an iron pulley hung under the beam, down to a stone counterweight
    const px = ex + 8, py = 40; chainV(T, ex, py, ey, Ir, 3); T.ellipse(px, py - 4, 7, 7, (x, y, u, v) => (Math.hypot(u, v) > 0.72 ? at(Ir, 3.6 + (u * 0.5 - v * 0.6 > 0.2 ? 1.2 : -0.6)) : at(Ir, 1 + (Math.abs(u) < 0.2 ? 1 : 0)))); T.rect(px - 1, py - 5, 3, 3, at(Cu, 4)); T.rect(px - 1, 30, 3, py - 11 - 30 + 2, at(Ir, 2.6));
    chainV(T, px + 7, py - 3, py + 40 + (i % 2) * 14, Ir, 3); const wy = py + 40 + (i % 2) * 14; for (let j = 0; j < 14; j++) { const hw = 6 - Math.abs(j - 7) * 0.12; T.rect(px + 7 - Math.round(hw), wy + j, Math.round(hw * 2), 1, at(St, j < 2 ? 4 : j > 11 ? 1.4 : 2.8)); } T.rect(px + 7, wy, 1, 14, at(St, 3.6)); });
  skirt(T, FL, 10, { b: 2.2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 10 diagram wall: big slate-dark plaster slabs, chalked circles, hexagrams, pentagrams, rays, small sigil rings, wiped smears, a framed slate board
export function diagramWall() { const H = 192, FL = 182, T = new Tx(H);
  // large plaster slabs, 64 x 32, in running bond, a dull cool dark
  for (let y = 0; y < FL; y++) for (let x = 0; x < W; x++) { const r = Math.floor(y / 32), q = x + (r & 1) * 32, lx = q % 64, ly = y % 32, h = hv(Math.floor(q / 64), r, 12); let t = 1.5 + (h < 0.25 ? -0.5 : h > 0.75 ? 0.4 : 0); if (lx === 0 || ly === 31) t = 0.5; else if (ly === 0) t += 0.6; T.px(x, y, at(Dp, t)); }
  // soot rising behind, wipes made by a cloth: broad lighter bands
  for (const [x, y, w, h] of [[60, 70, 54, 14], [230, 118, 70, 12], [400, 40, 40, 12], [150, 30, 36, 10]]) T.map(x, y, x + w, y + h, (c) => lit(c, 0.9));
  const circ = (cx, cy, r, sd, n) => { chalkCircle(T, cx, cy, r, { seed: sd }); chalkCircle(T, cx, cy, r - 4, { seed: sd + 1, gap: 0.2 }); chalkPoly(T, cx, cy, r - 4, n, -Math.PI / 2, { step: n > 4 ? 2 : 1 });
    for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4 + 0.2, rx = cx + Math.cos(a) * (r + 7), ry = cy + Math.sin(a) * (r + 7); chalkCircle(T, Math.round(rx), Math.round(ry), 4, { seed: sd + k, gap: 0 }); glyph(T, Math.round(rx) - 2, Math.round(ry) - 2, sd * 5 + k, at(Wx, 0.9)); } for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; chalkLine(T, Math.round(cx + Math.cos(a) * (r - 14)), Math.round(cy + Math.sin(a) * (r - 14)), Math.round(cx + Math.cos(a) * (r - 6)), Math.round(cy + Math.sin(a) * (r - 6)), 0.7); } chalkCircle(T, cx, cy, Math.round(r * 0.3), { seed: sd + 3, gap: 0.05 }); };
  circ(62, 78, 38, 2, 6); circ(200, 84, 30, 6, 5); circ(330, 76, 34, 9, 3); circ(452, 84, 28, 12, 4);
  // lines of small circles linked by lines (a diagram of correspondences)
  for (const [x0, y0] of [[128, 20], [384, 22]]) { for (let k = 0; k < 5; k++) { chalkCircle(T, x0 + k * 14, y0 + (k % 2) * 8, 3, { gap: 0 }); if (k) chalkLine(T, x0 + k * 14 - 11, y0 + ((k - 1) % 2) * 8, x0 + k * 14 - 3, y0 + (k % 2) * 8, 0.7); } }
  // a framed slate board with a spiral and rays, on an iron frame with rivets
  const bx = 252, by = 20, bw = 70, bh = 50; fillRect(T, bx, by, bx + bw, by + bh, (x, y) => at(Dp, 0.4)); for (let i = 0; i < bw; i++) { T.px(bx + i, by, at(Ir, 4.4)); T.px(bx + i, by + 1, at(Ir, 3)); T.px(bx + i, by + bh - 1, at(Ir, 1.4)); } for (let j = 0; j < bh; j++) { T.px(bx, by + j, at(Ir, 2)); T.px(bx + bw - 1, by + j, at(Ir, 4)); }
  for (let t = 0; t < 40; t += 0.3) chalkLine(T, Math.round(bx + 35 + Math.cos(t) * t * 0.55), Math.round(by + 26 + Math.sin(t) * t * 0.55), Math.round(bx + 35 + Math.cos(t + 0.3) * (t + 0.3) * 0.55), Math.round(by + 26 + Math.sin(t + 0.3) * (t + 0.3) * 0.55), 1);
  for (let k = 0; k < 4; k++) chalkLine(T, bx + 6, by + 8 + k * 9, bx + 14, by + 8 + k * 9, 0.8); rivets(T, bx + 4, bx + bw - 2, by + 3, 14, Ir, 4);
  // an iron chalk ledge under each circle: a rail with a stub of chalk and a rag
  slab(T, 14, 90, 126, 2, Ir, 3.4); T.rect(60, 124, 5, 2, at(Wx, 1.6)); for (let j = 0; j < 10; j++) T.rect(76, 126 + j, 6, 1, at(Lt, 1.6 + (j % 3) * 0.3));
  // a hung glass lamp each side lights the wall
  for (const cx of [130, 350, 480]) { lampGlass(T, cx, 0, 8, { R: GA }); pool(T, cx, 36, 44, 40, 2); }
  // a dado of soot brick below, with a stone chalk ledge carrying the things used: chalk box, rag, a pot of ink, a lead plumb
  sootBrick(T, 0, 138, W, FL, 1.8, { seed: 71, bw: 16 }); slab(T, 0, W, 136, 3, St, 3);
  for (let x = 30; x < W; x += 104) { T.rect(x, 128, 12, 8, at(Wd, 3)); T.rect(x, 128, 12, 1, at(Wd, 4.6)); T.rect(x + 2, 126, 3, 2, at(Wx, 1.6)); T.rect(x + 6, 126, 4, 2, at(Wx, 1.2)); bottle(T, x + 24, 136, 'sm', [Ic, 2.4], 0.6); T.rect(x + 36, 130, 8, 6, at(Dp, 1)); T.rect(x + 36, 130, 8, 1, at(Ir, 3.6)); }
  skirt(T, FL, 10, { b: 2.2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 11 herb loft: beams hung with drying bunches over a long bench of mortars, baskets and jars; a night window
function bunch(T, cx, y0, len, wid, seed, kind) { const R = kind === 0 ? Gn : kind === 1 ? Gn : kind === 2 ? GVi : Wd, base = kind === 0 ? 2.8 : kind === 1 ? 2.1 : kind === 2 ? 1.9 : 2.8;
  for (let j = 0; j < 4; j++) T.px(cx, y0 + j, at(Wd, 3.4));  // the cord to the beam
  const tie = y0 + 4 + 7;
  for (let j = 0; j < len; j++) { const y = y0 + 4 + j; let hw = j < 7 ? 1 + Math.floor(j * 0.25) : Math.round(wid / 2 * Math.min(1, 0.35 + (j - 7) / (len * 0.55)));
    if (j > len * 0.78) hw = Math.round(hw * (1 - (j - len * 0.78) / (len * 0.22) * 0.8) + (hv(j, seed, 6) - 0.5) * 2);
    for (let i = -hw; i <= hw; i++) { const col = ((i + 20) % 4); let t = base + (col === 0 ? -0.8 : col === 2 ? 0.6 : 0) + (i > hw * 0.5 ? 0.5 : 0) + (j > len * 0.6 && col === 1 ? 0.6 : 0) - (j < 9 ? 0.6 : 0); T.px(cx + i, y, at(R, t)); } }
  T.rect(cx - 2, tie, 5, 2, at(Wd, 3.6)); T.px(cx + 2, tie, at(Wd, 5)); }
export function herbLoft() { const H = 224, FL = 214, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 2.3, { seed: 51 }); T.map(0, 0, W, 20, (c) => lit(c, -1));
  // night window, arched, a lattice of lead, the sky behind
  for (const wx of [90, 346]) { const a = roundArch(wx, 80, 20); for (let y = 36; y < 120; y++) for (let x = wx - 24; x < wx + 24; x++) { if (!(y < 80 ? roundArch(wx, 80, 24)(x, y) : Math.abs(x + 0.5 - wx) < 24)) continue; const inn = y < 80 ? a(x, y) : Math.abs(x + 0.5 - wx) < 20 && y < 118; if (inn) { const lat = (x - wx + 100) % 7 === 0 || (y + (x - wx)) % 9 === 0; T.px(x, y, lat ? at(Ir, 2) : at(E.sky, 2 + (y < 60 ? 0 : 1) + (hv(x >> 3, y >> 3, 3) > 0.9 ? 1 : 0))); } else T.px(x, y, at(St, 2.4 + (x > wx ? 0.8 : -0.2))); } T.rect(wx - 26, 118, 52, 4, at(St, 3.8)); T.rect(wx - 26, 122, 52, 1, at(St, 1)); }
  // beams across the whole strip with posts, and bunches hung from them
  K.beam(T, 0, 22, W, 9, Wd, 2.8); K.beam(T, 0, 82, W, 8, Wd, 2.5);
  for (const x of [0, 128, 256, 384]) { K.post(T, x + 2, 22, FL - 36, 8, Wd, 2.8); }
  for (let k = 0; k < 25; k++) { const x = 8 + k * 20.4 + (k % 3) * 2, len = 30 + Math.floor(hv(k, 2, 5) * 24), w = 10 + Math.floor(hv(k, 3, 5) * 6), kind = Math.floor(hv(k, 4, 5) * 4); if (k % 17 === 8) continue; if (x < 88 || x > 112 && x < 340 || x > 352) { bunch(T, x, 31, len, w, k, kind % 4); } }
  for (let k = 0; k < 18; k++) { const x = 12 + k * 28, len = 22 + Math.floor(hv(k, 6, 5) * 22), w = 9 + Math.floor(hv(k, 7, 5) * 5); bunch(T, x, 90, len, w, k + 40, Math.floor(hv(k, 8, 5) * 4)); }
  // a string of chillies hung from the lower beam
  for (const x of [200, 440]) { chainV(T, x, 90, 110, Wd, 2.6); for (let j = 0; j < 5; j++) { T.rect(x - 2 + (j & 1) * 3, 94 + j * 4, 2, 5, at(GR, 2.4 + (j & 1) * 0.6)); T.px(x - 2 + (j & 1) * 3 + 1, 94 + j * 4, at(GR, 3.4)); } }
  // the long bench: a slab top at belt height on two trestles, mortars, a balance-less scales, baskets and jars
  const by = FL - 38; for (let x = 0; x < W; x++) { T.rect(x, by, 1, 5, at(Wd, 3.2)); } fillRect(T, 0, by, W, by + 5, (x, y) => at(Wd, y === by ? 4.8 : y === by + 4 ? 1.4 : 3 + (x % 80 === 0 ? -1 : 0)));
  for (let x = 14; x < W; x += 96) { K.post(T, x, by + 5, FL, 6, Wd, 2.6); K.post(T, x + 52, by + 5, FL, 6, Wd, 2.6); K.beam(T, x + 6, by + 24, x + 52, 4, Wd, 2.4); }
  for (let x = 20; x < W - 20; x += 48) { const k = Math.floor(hv(x, 1, 8) * 4), cx = x + 10;
    if (k === 0) { bulge(T, cx, by - 7, 9, 8, Cu, 3); T.rect(cx - 10, by - 15, 21, 3, at(Cu, 4)); T.rect(cx + 4, by - 26, 3, 14, at(Wd, 3.8)); T.rect(cx + 3, by - 28, 5, 3, at(Wd, 4.8)); }
    else if (k === 1) { for (let j = 0; j < 12; j++) for (let i = 0; i < 22 - j * 0.2; i++) T.px(cx - 10 + i + Math.floor(j * 0.1), by - 12 + j, at(Wd, j === 0 ? 4.2 : 2.6 + (i < 3 ? -0.6 : i > 17 ? 0.8 : 0) + (j % 3 === 2 ? -0.3 : 0))); for (let q = 0; q < 6; q++) T.rect(cx - 8 + q * 3, by - 15 + (q & 1), 3, 3, at(Lf, 2 + (q % 3) * 0.6)); }
    else if (k === 2) { bottle(T, cx - 6, by, 'jar', LIQ[(x >> 4) % 6], 0.7); bottle(T, cx + 8, by, 'sq', LIQ[(x >> 3) % 6], 0.5); }
    else { bottle(T, cx - 4, by, 'big', [Gn, 2.4], 0.8); T.rect(cx + 9, by - 6, 8, 6, at(Wx, 1.2)); T.rect(cx + 9, by - 6, 8, 1, at(Wx, 2)); T.rect(cx + 9, by - 2, 8, 2, at(Wx, 0.4)); } }
  skirt(T, FL, 10, { b: 2.2 }); pool(T, 256, 190, 220, 30, 2); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 12 glassblower's arcade: round brick arches, each bay a furnace with a glory hole, a rack of blowpipes, a marver, an annealing oven, a pot furnace
export function glassblowerArcade() { const H = 224, FL = 214, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 1.7, { seed: 61 }); T.map(0, 0, W, 20, (c) => lit(c, -1));
  // the arcade: piers 16 wide, bays 112 wide, round arches springing at y=62 (inside the bay the wall is dark)
  for (let k = 0; k < 4; k++) { const x0 = k * 128 + 8, cx = x0 + 56, hw = 54, arch = roundArch(cx, 70, hw);
    for (let y = 10; y < FL - 10; y++) for (let x = x0 - 2; x < x0 + 116; x++) { const out = y < 70 ? roundArch(cx, 70, hw + 6)(x, y) : Math.abs(x + 0.5 - cx) < hw + 6; if (!out) continue; const inn = y < 70 ? arch(x, y) : Math.abs(x + 0.5 - cx) < hw; if (inn) T.px(x, y, at(Ea, 0.6 + (x > cx + hw - 3 ? 0.5 : 0))); else T.px(x, y, at(Hl, 2.6 + (hv(Math.floor(Math.atan2(y - 70, x - cx) * 9), 3, k) > 0.5 ? 0.3 : -0.3) + (y < 70 && !roundArch(cx, 70, hw + 6)(x, y - 1) ? 1.4 : 0) + (x > cx + hw ? 0.6 : x < cx - hw - 3 ? -0.5 : 0))); }
    // a keystone and a bell-shaped boss in it
    T.rect(cx - 2, 10, 5, 8, at(Cu, 3.4)); T.rect(cx - 2, 10, 5, 1, at(Cu, 5));
    // the bay contents differ
    const fy = FL - 10;
    if (k === 0 || k === 2 || k === 3) { const hxm = k === 0 ? cx : k === 2 ? cx - 6 : cx - 10, hw0 = k === 3 ? 40 : k === 2 ? 46 : 34, hy0 = fy - (k === 3 ? 96 : k === 2 ? 74 : 84); T.poly([[hxm - hw0, hy0], [hxm + hw0, hy0], [hxm + 7, hy0 - 24], [hxm - 7, hy0 - 24]], (x, y) => at(Cu, 3 + (x > hxm + 12 ? 1.4 : x < hxm - 16 ? -1.2 : 0) + (y > hy0 - 3 ? -1.2 : 0))); T.rect(hxm - hw0, hy0 - 1, hw0 * 2, 2, at(Cu, 4.8)); vpipe(T, hxm, 14, hy0 - 24, 14, Cu, 3.2); collar(T, hxm, 60, 14, true, Cu, 3.2); verd(T, hxm + 6, hy0 + 1, 10, 2); }
    if (k === 0) { // a glory-hole furnace: a squat brick drum with a round glowing hole, a blowpipe resting in a fork
      sootBrick(T, cx - 30, fy - 60, cx + 30, fy, 3.5, { R: Hl, seed: 3 }); slab(T, cx - 32, cx + 32, fy - 62, 3, Ea, 4.6); T.ellipse(cx, fy - 34, 12, 12, (x, y, u, v) => at(Fl, 1 + (Math.hypot(u, v) < 0.6 ? 2 : 0.8) + (v > 0.4 ? -0.4 : 0))); T.ellipse(cx, fy - 34, 15, 15, (x, y, u, v) => (Math.hypot(u, v) > 0.8 ? at(Ir, 2.6 + (u * 0.5 - v * 0.6 > 0.3 ? 1.5 : 0)) : null)); pool(T, cx, fy - 34, 52, 50, 3);
      for (let i = 0; i < 40; i++) { T.px(cx + 8 + i, fy - 28 + Math.round(i * 0.12), at(Ir, 4.2 + (i % 2 ? 0 : 0.5))); } T.rect(cx + 46, fy - 26, 5, 2, at(Wd, 3.8)); T.rect(cx + 40, fy - 24, 2, 24, at(Ir, 3)); }
    else if (k === 1) { // a marver (a slab on a stand) with a tool rack and an annealing oven
      sootBrick(T, cx + 4, fy - 44, cx + 48, fy, 3.2, { R: Hl, seed: 5 }); slab(T, cx + 2, cx + 50, fy - 46, 3, Ea, 4.6); T.rect(cx + 12, fy - 34, 28, 16, at(Ir, 2)); T.rect(cx + 12, fy - 34, 28, 1, at(Ir, 4.6)); T.rect(cx + 39, fy - 34, 1, 16, at(Ir, 3.6)); T.rect(cx + 34, fy - 27, 3, 2, at(Cu, 4)); pool(T, cx + 20, fy - 28, 24, 22, 2);
      fillRect(T, cx - 44, fy - 24, cx - 8, fy - 20, (x, y) => at(St, y === fy - 24 ? 4.6 : 2.6)); for (const sx of [cx - 40, cx - 14]) K.post(T, sx, fy - 20, fy, 4, Wd, 2.8); for (let q = 0; q < 3; q++) { T.rect(cx - 36 + q * 9, fy - 32, 2, 8, at(Ir, 3.4)); T.rect(cx - 36 + q * 9, fy - 34, 2, 2, at(Wd, 4)); } }
    else if (k === 2) { // two small furnaces side by side with pots glowing in them
      for (const dx of [-26, 14]) { sootBrick(T, cx + dx - 16, fy - 50, cx + dx + 16, fy, 3.4, { R: Hl, seed: 7 + dx }); slab(T, cx + dx - 18, cx + dx + 18, fy - 52, 3, Ea, 4.6); fireMouth(T, cx + dx - 8, fy - 38, 16, 18, { heat: 2.3 }); pool(T, cx + dx, fy - 30, 30, 30, 2); }
      T.rect(cx - 10, fy - 80, 20, 3, at(Ir, 3.4)); for (const dx of [-8, 8]) for (let y = fy - 77; y < fy - 52; y++) T.px(cx + dx, y, at(Ir, 3 + (dx > 0 ? 1 : 0))); }
    else { // a big pot furnace with a ladle rack beside it
      sootBrick(T, cx - 36, fy - 70, cx + 18, fy, 3.4, { R: Hl, seed: 9 }); slab(T, cx - 38, cx + 20, fy - 72, 3, Ea, 4.6); fireMouth(T, cx - 22, fy - 50, 26, 28, { heat: 2.6 }); pool(T, cx - 8, fy - 36, 52, 46, 3);
      for (let q = 0; q < 4; q++) { const x = cx + 26 + q * 6; for (let y = fy - 58; y < fy - 8; y++) T.px(x, y, at(Ir, 3 + (q & 1))); bulge(T, x, fy - 8, 3, 3, Ir, 3.6); }
      T.rect(cx + 22, fy - 62, 28, 3, at(Wd, 3.6)); T.rect(cx + 22, fy - 62, 28, 1, at(Wd, 5)); } }
  skirt(T, FL - 10, 20, { b: 2.2 }); return T; }
