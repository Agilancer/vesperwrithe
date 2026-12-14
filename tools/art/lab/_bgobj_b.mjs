// The Alchemist's Laboratory bgobj, part b: 9 hanging_crocodile .. 16 coil_jar (roster: see _bgobj_a.mjs).
import { mk, Tx, W, at, hash, cl, E, lit, pool, Cu, Vd, Ir, Dp, Ea, Hl, Fl, Wd, GB, GA, GR, GVi, Ic, Gn, Wx, St, Lt, Bn, sootBrick, rivets, vpipe, hpipe, collar, tube, gauge, valve, verd, Pf, vessel, cork, bottle, LIQ, gl, crystal, glyph, flame, fireMouth, bulge, dome, cyl, tub, slab, corbel, lampGlass, K, hv, ironPost, braceL, gear, wicker, chainV } from './_bgobj_kit.mjs';
import { croc } from './_parallax_d.mjs';
const fillRect = (T, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = typeof fn === 'function' ? fn(x, y) : fn; if (c) T.px(x, y, c); } };
const timber = (T, x0, y0, w, h, b = 3) => { fillRect(T, x0, y0, x0 + w, y0 + h, (x, y) => at(Wd, b + (y === y0 ? 1.4 : y === y0 + h - 1 ? -1.4 : 0) + (x === x0 ? -0.8 : x === x0 + w - 1 ? 0.8 : 0))); };

// 9 ------------------------------------------------------------------------------------------------------------------------------------
export function hangingCrocodile() { return mk(250, (T, cx) => { const FL = 246;
  // a gallows frame: two posts on sills, a head beam, a diagonal brace each side tenoned into post and beam
  for (const dx of [-108, 96]) { K.post(T, cx + dx, FL - 224, FL - 12, 14, Wd, 3.2); timber(T, cx + dx - 26, FL - 12, 66, 12, 2.6); }
  timber(T, cx - 124, FL - 234, 262, 14, 3); T.rect(cx - 124, FL - 234, 262, 1, at(Wd, 4.8));
  braceL(T, cx - 94, FL - 170, cx - 54, FL - 220, 6, Wd, 3.2); braceL(T, cx + 100, FL - 170, cx + 60, FL - 220, 6, Wd, 3.2);
  for (const dx of [-101, 103]) { T.rect(cx + dx - 3, FL - 232, 8, 4, at(Ir, 3.4)); T.rect(cx + dx - 3, FL - 232, 8, 1, at(Ir, 5)); } for (const y of [FL - 150, FL - 70]) for (const dx of [-108, 96]) { T.rect(cx + dx - 1, y, 16, 4, at(Ir, 3)); T.rect(cx + dx - 1, y, 16, 1, at(Ir, 5)); }
  // the crocodile hung level on two chains, a brass tag at the head
  const x0 = cx - 96, cy = FL - 118; croc(T, x0, cy, 190); for (const x of [x0 + 56, x0 + 130]) { T.rect(x - 3, FL - 220, 7, 4, at(Ir, 3.4)); chainV(T, x, FL - 216, cy - 10, Ir, 3); T.rect(x - 3, cy - 12, 7, 4, at(Ir, 3.2)); }
  chainV(T, x0 + 6, cy - 2, cy + 18, Wd, 2.8); T.rect(x0 + 1, cy + 18, 11, 8, at(Cu, 3.4)); T.rect(x0 + 1, cy + 18, 11, 1, at(Cu, 5)); glyph(T, x0 + 4, cy + 19, 7, at(Dp, 0.8)); }); }

// 10 -----------------------------------------------------------------------------------------------------------------------------------
export function dissectingTable() { return mk(170, (T, cx) => { const FL = 166, ty = FL - 46;
  // the slab: grey stone, a raised lip, a slight fall to the right where a spout drains into a bucket; two stone pedestals
  for (const dx of [-84, 60]) { fillRect(T, cx + dx, ty + 8, cx + dx + 28, FL, (x, y) => at(St, 2.3 + (x < cx + dx + 3 ? -0.6 : x > cx + dx + 24 ? 0.9 : 0) + (y > FL - 6 ? -0.5 : 0))); fillRect(T, cx + dx - 4, ty + 6, cx + dx + 32, ty + 12, (x, y) => at(St, y === ty + 6 ? 4.4 : 2.6)); }
  T.poly([[cx - 112, ty], [cx + 104, ty + 4], [cx + 104, ty + 12], [cx - 112, ty + 8]], (x, y) => at(St, 3.2 + (y < ty + 3 ? 1.4 : y > ty + 9 ? -1.2 : 0) + (x > cx + 90 ? 0.6 : 0))); for (let x = cx - 112; x < cx + 104; x++) { const yy = ty + Math.round((x - cx + 112) / 216 * 4); T.px(x, yy - 2, at(St, 4.6)); T.px(x, yy - 1, at(St, 2)); }
  hpipe(T, cx + 104, cx + 118, ty + 8, 5, Cu, 3.2); T.rect(cx + 114, ty + 10, 5, 8, at(Cu, 3.2)); fillRect(T, cx + 104, FL - 30, cx + 134, FL, (x, y) => at(Wd, 2.6 + (x < cx + 108 ? -0.6 : x > cx + 130 ? 0.8 : 0) + (y === FL - 30 ? 1.6 : 0))); T.rect(cx + 104, FL - 22, 30, 2, at(Cu, 3.4)); T.rect(cx + 104, FL - 8, 30, 2, at(Cu, 3));
  // a dissection set on a copper tray: liver, heart, a pair of lungs and a coil of gut, a pinned flap of skin, a jar beside it
  const fx = cx - 78, fy = ty - 4; fillRect(T, fx, fy, fx + 92, fy + 3, (x, y) => at(Cu, y === fy ? 5 : y === fy + 2 ? 1.4 : 3.2)); T.rect(fx - 1, fy - 3, 2, 4, at(Cu, 4.4)); T.rect(fx + 91, fy - 3, 2, 4, at(Cu, 3));
  T.poly([[fx + 4, fy], [fx + 8, fy - 9], [fx + 24, fy - 12], [fx + 34, fy - 6], [fx + 32, fy]], (x, y) => at(E.blood, 1.4 + (x > fx + 22 ? 0.8 : 0) + (y < fy - 8 ? 0.8 : 0))); bulge(T, fx + 44, fy - 7, 7, 7, E.blood, 2.2); T.rect(fx + 44, fy - 17, 2, 6, at(E.blood, 1.6));
  bulge(T, fx + 58, fy - 9, 5, 9, Hl, 5.2); bulge(T, fx + 67, fy - 9, 5, 9, Hl, 5.6);
  for (let i = 0; i < 18; i++) { const x = fx + 74 + i, y = fy - 4 + Math.round(Math.sin(i * 0.9) * 3); T.rect(x, y - 2, 1, 4, at(Hl, 4.6 + (i % 4 < 2 ? 0.6 : -0.4))); }
  T.poly([[fx + 10, fy - 14], [fx + 30, fy - 20], [fx + 38, fy - 16]], at(Gn, 2.4)); for (const dx of [10, 30, 38]) T.px(fx + dx, fy - (dx === 10 ? 14 : dx === 30 ? 20 : 16), at(Ir, 5));
  for (const [x, l] of [[cx + 30, 26], [cx + 62, 20]]) { T.rect(x, ty - 2, l, 2, at(Ir, 4.8)); T.rect(x + l, ty - 3, 10, 3, at(Wd, 3.8)); T.px(x + 1, ty - 3, at(Ir, 5)); }
  // a tool tray on a stand at the left: saw, forceps, scalpels laid in it
  K.post(T, cx - 150, ty + 6, FL, 5, Ir, 3); K.post(T, cx - 128, ty + 6, FL, 5, Ir, 3); fillRect(T, cx - 158, ty + 2, cx - 118, ty + 6, (x, y) => at(Ir, y === ty + 2 ? 4.8 : 2.4)); T.rect(cx - 154, ty - 3, 28, 1, at(Ir, 5)); T.rect(cx - 126, ty - 3, 10, 1, at(Wd, 4)); T.rect(cx - 154, ty - 6, 12, 1, at(Ir, 4)); for (let q = 0; q < 8; q++) T.px(cx - 150 + q * 2, ty - 8 + (q & 1), at(Ir, 4.4)); T.rect(cx - 140, ty - 11, 2, 8, at(Ir, 4)); T.rect(cx - 122, ty - 10, 2, 7, at(Ir, 3.6));
  // a lamp on a jointed arm: an iron post at the back, an upper and a lower arm, a copper shade with a flame, a counterweight
  const lx = cx + 76; for (let y = ty - 112; y < ty + 4; y++) { T.px(lx - 3, y, at(Ir, 2.4)); T.px(lx - 2, y, at(Ir, 3.4)); T.px(lx - 1, y, at(Ir, 4.6)); } T.rect(lx - 7, ty + 3, 12, 3, at(Ir, 3.4));
  T.line(lx - 2, ty - 108, lx - 56, ty - 98, at(Ir, 4.2)); T.line(lx - 2, ty - 107, lx - 56, ty - 97, at(Ir, 2.4)); bulge(T, lx - 2, ty - 108, 4, 4, Ir, 3.8); T.line(lx - 56, ty - 98, lx - 62, ty - 84, at(Ir, 3.6)); T.line(lx - 55, ty - 98, lx - 61, ty - 84, at(Ir, 2.4)); T.rect(lx - 65, ty - 87, 7, 3, at(Ir, 4)); bulge(T, lx + 8, ty - 108, 5, 5, Ir, 3.6); T.line(lx - 2, ty - 108, lx + 8, ty - 108, at(Ir, 3.6));
  T.poly([[lx - 76, ty - 70], [lx - 48, ty - 70], [lx - 56, ty - 83], [lx - 68, ty - 83]], (x, y) => at(Cu, 3.2 + (x > lx - 56 ? 1.4 : -0.6))); T.rect(lx - 77, ty - 71, 31, 2, at(Cu, 4.8)); flame(T, lx - 62, ty - 72, 8, 1); pool(T, lx - 62, ty - 40, 56, 40, 3, { under: true });
  // an open folio on a slope-top lectern to the right
  const fx2 = cx + 148; K.post(T, fx2, ty - 4, FL, 5, Wd, 2.8); K.post(T, fx2 + 22, ty - 4, FL, 5, Wd, 2.8); T.poly([[fx2 - 6, ty - 4], [fx2 + 32, ty - 4], [fx2 + 32, ty - 14], [fx2 - 6, ty - 8]], (x, y) => at(Wd, 3.6 + (y < ty - 8 ? 0.6 : 0))); T.poly([[fx2, ty - 7], [fx2 + 28, ty - 7], [fx2 + 28, ty - 13], [fx2, ty - 9]], (x, y) => at(Wx, 1.4 + (x > fx2 + 14 ? 0.4 : 0))); }); }

// 11 -----------------------------------------------------------------------------------------------------------------------------------
export function bellowsLung() { return mk(262, (T, cx) => { const FL = 258, bx = cx - 20, bw = 46, yb = FL - 34, yt = yb - 108, N = 8;
  // the timber stand under the lower board
  for (const dx of [-bw, bw - 8]) { K.post(T, bx + dx, yb, FL, 10, Wd, 2.8); } timber(T, bx - bw - 10, FL - 14, 2 * bw + 28, 6, 2.6); timber(T, bx - bw - 6, yb - 2, 2 * bw + 20, 8, 3);
  // the accordion: eight folds, ridges out and valleys in, three leather tones
  for (let j = 0; j < yb - 2 - (yt + 8); j++) { const y = yt + 8 + j, ph = (j % 14) / 14, hw = Math.round(bw - 4 - Math.abs(Math.sin(ph * Math.PI)) * 0 - (ph > 0.5 ? (ph - 0.5) * 14 : (0.5 - ph) * 14) * 0.9);
    for (let i = -hw; i <= hw; i++) { const u = i / hw; T.px(bx + i, y, at(Lt, 2 + (ph < 0.18 ? 1.2 : ph < 0.5 ? 0.4 : ph < 0.8 ? -0.5 : -1.4) + (u > 0.55 ? 0.8 : u < -0.6 ? -0.6 : 0))); } }
  // the top board: heavy planks with iron straps and a handle ring, loaded with stones
  timber(T, bx - bw - 4, yt, 2 * bw + 8, 10, 3.2); T.rect(bx - bw - 4, yt, 2 * bw + 8, 1, at(Wd, 5)); for (const dx of [-30, 24]) { T.rect(bx + dx, yt - 1, 5, 12, at(Ir, 3)); T.rect(bx + dx + 3, yt - 1, 1, 12, at(Ir, 4.8)); }
  rockPile(T, bx, yt); T.rect(bx + bw - 6, yt + 3, 9, 4, at(Ir, 3.8));
  // the nozzle from the lower board to a little hearth on the right
  const ny = yb - 20; for (let x = bx + bw - 4; x < bx + bw + 52; x++) { const w = Math.max(1, 4 - Math.floor((x - bx - bw) / 14)); for (let j = -w; j <= w; j++) T.px(x, ny + j, at(Ir, 3.4 + (j < 0 ? 1.2 : j > 0 ? -1 : 0.3))); }
  const hx = bx + bw + 46; sootBrick(T, hx, FL - 60, hx + 50, FL, 3.3, { R: Hl, seed: 4 }); slab(T, hx - 3, hx + 53, FL - 63, 4, Ea, 4.6); fireMouth(T, hx + 14, FL - 46, 22, 24, { heat: 2.2 }); pool(T, hx + 24, FL - 36, 40, 30, 3);
  // the lever: a long beam on a post at the left, pivoting; one end linked down to the top board by a rod, the other carrying a bag of stones as counterweight
  const px2 = bx - bw - 44; K.post(T, px2 - 4, yt - 70, FL, 9, Wd, 3.2); T.rect(px2 - 8, yt - 72, 17, 5, at(Ir, 3)); K.beam(T, px2 - 70, yt - 82, px2 + 56, 8, Wd, 3.2); bulge(T, px2, yt - 78, 5, 5, Ir, 4);
  for (let y = yt - 74; y < yt - 2; y++) { T.px(px2 + 42, y, at(Ir, 3.4)); T.px(px2 + 43, y, at(Ir, 4.6)); } T.rect(px2 + 38, yt - 3, 10, 4, at(Ir, 3.6)); T.rect(px2 + 38, yt - 3, 10, 1, at(Ir, 5));
  chainV(T, px2 - 64, yt - 74, yt - 40, Ir, 3); bulge(T, px2 - 64, yt - 28, 13, 15, Lt, 2.6); T.rect(px2 - 70, yt - 44, 13, 4, at(Lt, 1.6)); T.rect(px2 - 68, yt - 48, 8, 5, at(Wd, 3)); }); }
function rockPile(T, bx, yt) { for (const [dx, w, h] of [[-30, 22, 14], [-6, 26, 18], [22, 20, 12], [-16, 18, 12]]) { T.poly([[bx + dx, yt], [bx + dx + 3, yt - h + 4], [bx + dx + w * 0.4, yt - h], [bx + dx + w * 0.8, yt - h + 3], [bx + dx + w, yt]], (x, y) => at(St, 2.6 + ((x - bx - dx) / w > 0.55 ? 1.2 : -0.3) + (y < yt - h + 4 ? 0.8 : 0))); } }

// 12 -----------------------------------------------------------------------------------------------------------------------------------
export function craneCauldron() { return mk(290, (T, cx) => { const FL = 286, px = cx - 90;
  // the post on a sill with two foot braces, the jib arm with a strut, a pulley at the arm tip
  timber(T, px - 52, FL - 12, 112, 12, 2.6); K.post(T, px - 9, FL - 262, FL - 12, 18, Wd, 3.2); T.rect(px - 11, FL - 264, 22, 4, at(Ir, 3.4)); braceL(T, px - 46, FL - 12, px - 8, FL - 88, 7, Wd, 3); braceL(T, px + 54, FL - 12, px + 10, FL - 88, 7, Wd, 3.2);
  K.beam(T, px - 6, FL - 262, px + 196, 14, Wd, 3.2); braceL(T, px + 8, FL - 150, px + 118, FL - 250, 8, Wd, 3.2); for (const [x, y] of [[px + 8, FL - 154], [px + 112, FL - 252]]) { T.rect(x - 2, y, 12, 4, at(Ir, 3)); T.rect(x - 2, y, 12, 1, at(Ir, 5)); }
  const tx = px + 190; T.ellipse(tx, FL - 244, 9, 9, (x, y, u, v) => (Math.hypot(u, v) > 0.7 ? at(Ir, 3.6 + (u * 0.5 - v * 0.6 > 0.2 ? 1.4 : -0.8)) : at(Ir, 1.4))); T.rect(tx - 2, FL - 248, 5, 5, at(Cu, 4)); T.rect(tx - 3, FL - 258, 7, 12, at(Ir, 2.6));
  // the winch on the post: a drum seen end-on (rope in rings), a crank arm with a grip, a ratchet wheel and its pawl
  const wx = px + 2, wy = FL - 96; T.ellipse(wx, wy, 20, 20, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.86 ? at(Ir, 3.6 + (u * 0.5 - v * 0.6 > 0.2 ? 1.6 : -1)) : at(Wd, 3 + (Math.floor(d * 8) % 2 ? 0.6 : -0.4) + (u * 0.5 - v * 0.6 > 0.3 ? 0.5 : 0)); }); T.ellipse(wx, wy, 4, 4, (x, y, u, v) => at(Ir, 4 + (u * 0.5 - v * 0.6 > 0 ? 1 : -1)));
  T.line(wx + 4, wy + 3, wx + 30, wy + 24, at(Ir, 4)); T.line(wx + 5, wy + 3, wx + 31, wy + 24, at(Ir, 2.6)); T.rect(wx + 28, wy + 24, 8, 4, at(Wd, 4)); gear(T, wx, wy, 26, 14, Ir, 2.8, { spokes: 0 }); K.post(T, wx + 26, wy - 36, wy - 14, 3, Ir, 3.4); T.rect(wx + 14, wy - 30, 14, 3, at(Ir, 4)); for (let q = 0; q < 4; q++) T.px(wx + 14 + q, wy - 28 + q, at(Ir, 4.8));
  // the rope: from the drum up the post, along the arm over the pulley and down to the cauldron's hook
  for (let y = FL - 246; y < wy - 18; y++) T.px(px - 9 + 18 + 2, y, at(Wd, 4)); T.rect(px + 8, FL - 248, 4, 4, at(Ir, 3)); for (let x = px + 10; x < tx; x++) T.px(x, FL - 253, at(Wd, 4.4));
  const cy = FL - 128; for (let y = FL - 250; y < cy - 6; y++) T.px(tx - 8, y, at(Wd, 4.2 + (y & 1))); T.rect(tx - 12, cy - 6, 9, 5, at(Ir, 3.6)); T.rect(tx - 12, cy - 6, 9, 1, at(Ir, 5));
  // the cauldron: a bulging iron pot with a heavy rim, two ears, a bail from the hook, three feet; a fire pit of stones under it
  for (let x = tx - 34; x <= tx + 18; x++) { const k = (x - tx + 8) / 28; T.px(x, cy + 2 - Math.round(Math.sqrt(Math.max(0, 1 - k * k * 0.35)) * 30) , at(Ir, 3)); }
  for (let q = -30; q <= 14; q++) T.px(tx - 8 + q, cy - 6 - Math.round(Math.sin((q + 30) / 44 * Math.PI) * 24), at(Ir, 3.4));
  bulge(T, tx - 8, cy + 30, 40, 34, Ir, 3.2); fillRect(T, tx - 50, cy + 2, tx + 36, cy + 8, (x, y) => at(Ir, y === cy + 2 ? 5 : y === cy + 7 ? 1.2 : 3.2)); for (const dx of [-54, 38]) { T.rect(tx - 8 + dx, cy + 4, 8, 8, at(Ir, 3.6)); T.rect(tx - 8 + dx, cy + 4, 8, 1, at(Ir, 5)); } for (const dx of [-26, 10]) T.rect(tx - 8 + dx, cy + 60, 7, 9, at(Ir, 2.6));
  const fy = FL; for (let x = tx - 56; x < tx + 44; x += 14) { const h = 10; fillRect(T, x, fy - h, x + 14, fy, (X, Y) => at(St, 2.4 + (Y === fy - h ? 2 : 0) + (X === x ? -0.8 : 0) + (X === x + 13 ? 0.4 : 0))); } fillRect(T, tx - 40, fy - 22, tx + 26, fy - 10, (x, y) => at(Fl, 0.4 + (fy - 10 - y) * 0.1));
  for (let q = 0; q < 5; q++) flame(T, tx - 34 + q * 14, fy - 10, 28 - (q % 3) * 6, 3); pool(T, tx - 8, fy - 40, 80, 60, 3, { under: true }); }); }

// 13 -----------------------------------------------------------------------------------------------------------------------------------
export function specimenTank() { return mk(196, (T, cx) => { const FL = 190, tw = 104, th = 96, tb = FL - 18, tt = tb - th, x0 = cx - tw / 2;
  // stone plinth; the tank (green liquor to just under the lid, a bright vertical glint on the glass), iron frame with corner posts and bolted bands
  fillRect(T, cx - 76, FL - 18, cx + 76, FL, (x, y) => at(St, y === FL - 18 ? 4.6 : 2.2 + (x > cx + 70 ? 0.8 : x < cx - 70 ? -0.5 : 0) + (y > FL - 6 ? -0.5 : 0)));
  fillRect(T, x0, tt, x0 + tw, tb, (x, y) => { const u = (x - x0) / tw, v = (y - tt) / th; return at(Gn, 1.4 + v * 2.2 + (u > 0.86 ? 0.8 : u < 0.1 ? -0.5 : 0) + (v < 0.06 ? 0.8 : 0)); });
  fillRect(T, x0 + tw - 14, tt + 6, x0 + tw - 11, tb - 8, at(GB, 5)); fillRect(T, x0 + tw - 9, tt + 14, x0 + tw - 8, tt + 60, at(GB, 4));
  // gravel and a stone at the foot
  for (let x = x0 + 4; x < x0 + tw - 4; x++) { const h = 3 + Math.round(hv(x >> 2, 3, 6) * 3); for (let j = 0; j < h; j++) T.px(x, tb - 1 - j, at(Hl, 2 + (hv(x, j, 7) > 0.8 ? 1 : 0) + (j === h - 1 ? 0.8 : 0))); }
  // the specimen: a pale salamander curled in the middle, feathery gills, four short legs, a tail going round
  const sx = cx + 4, sy = tt + 52; for (let i = 0; i < 60; i++) { const t = i / 60, bx2 = sx - 24 + i * 0.9, by2 = sy + Math.round(Math.sin(t * Math.PI * 1.6) * 12), hh = Math.max(1, Math.round((1 - t) * 6 + 1)); for (let j = -hh; j <= hh; j++) T.px(Math.round(bx2), by2 + j, at(Wx, j < -hh * 0.4 ? 2 : j > hh * 0.4 ? 0.2 : 1.1)); }
  T.ellipse(sx - 28, sy - 2, 11, 8, (x, y, u, v) => at(Wx, 1.2 + (u * 0.5 - v * 0.6 > 0.2 ? 0.9 : -0.8))); T.px(sx - 33, sy - 4, at(Dp, 0)); T.px(sx - 32, sy - 4, at(Dp, 0)); T.px(sx - 24, sy - 4, at(Dp, 0)); for (const dy of [-8, -3, 2]) { T.line(sx - 36, sy - 4 + dy, sx - 48, sy - 12 + dy * 2, at(GR, 3.2)); T.line(sx - 22, sy - 6 + dy, sx - 18, sy - 18 + dy * 2, at(GR, 2.6)); }
  for (const dx of [-14, 12]) { T.line(sx + dx, sy + 6, sx + dx - 4, sy + 20, at(Wx, 1)); T.line(sx + dx + 1, sy + 6, sx + dx - 3, sy + 20, at(Wx, 0.4)); T.rect(sx + dx - 7, sy + 20, 6, 2, at(Wx, 1.4)); }
  // bubbles rising from an air-stone: rings with a bright speck
  for (const [bx2, by2, r] of [[x0 + 16, tb - 20, 3], [x0 + 18, tb - 44, 4], [x0 + 15, tb - 66, 3], [x0 + 20, tb - 84, 3]]) { T.ellipse(bx2, by2, r, r, (x, y, u, v) => (Math.hypot(u, v) > 0.55 ? at(Gn, 4.6) : null)); T.px(bx2 + 1, by2 - 1, at(GB, 5)); } T.rect(x0 + 16, tb - 5, 9, 4, at(Cu, 3));
  // iron frame: corner posts, a heavy top and bottom band, a middle tie, bolts; a brass lid with two pipes and a gauge
  for (const px of [x0 - 6, x0 + tw]) { for (let y = tt - 8; y < tb + 4; y++) for (let i = 0; i < 6; i++) T.px(px + i, y, at(Ir, 3 + (i === 0 ? -1.2 : i === 5 ? 0.6 : i === 4 ? 1.6 : 0))); rivets(T, px + 1, px + 5, tt + 30, 8, Ir, 4.4); rivets(T, px + 1, px + 5, tt + 70, 8, Ir, 4.4); }
  for (const y of [tt - 10, tb - 2]) { fillRect(T, x0 - 8, y, x0 + tw + 8, y + 10, (x, yy) => at(Ir, yy === y ? 5 : yy === y + 9 ? 1 : 3)); rivets(T, x0 - 4, x0 + tw + 6, y + 5, 12, Ir, 4.6); }
  fillRect(T, x0 - 4, tt - 18, x0 + tw + 4, tt - 10, (x, y) => at(Cu, y === tt - 18 ? 5.4 : y === tt - 11 ? 1.4 : 3.4 + (x > x0 + tw - 20 ? 0.8 : 0))); vpipe(T, cx - 30, tt - 52, tt - 18, 8, Cu, 3.4); hpipe(T, cx - 30, cx + 28, tt - 52, 8, Cu, 3.4); vpipe(T, cx + 28, tt - 52, tt - 18, 8, Cu, 3.4); valve(T, cx - 30, tt - 24); gauge(T, cx + 6, tt - 34, 10, -1.2); collar(T, cx + 28, tt - 30, 8, true, Cu, 3.4); }); }

// 14 -----------------------------------------------------------------------------------------------------------------------------------
export function tubeOrgan() { return mk(280, (T, cx) => { const FL = 276, n = 15, cw = 14, x0 = cx - (n * cw) / 2, cy = FL - 66;
  // the chest on a stand: a dark timber box with a lid board, four legs with a stretcher, a row of keys across the front, brass stop knobs above them
  for (const dx of [-n * cw / 2 + 4, -n * cw / 2 + 56, n * cw / 2 - 64, n * cw / 2 - 12]) K.post(T, cx + dx, cy + 4, FL, 8, Wd, 2.8); timber(T, cx - n * cw / 2 + 2, FL - 28, n * cw - 4, 5, 2.4);
  fillRect(T, x0 - 6, cy - 38, x0 + n * cw + 6, cy + 4, (x, y) => at(Wd, 2.2 + (y === cy - 38 ? 2.6 : 0) + (x < x0 - 4 ? -0.6 : x > x0 + n * cw + 3 ? 0.8 : 0) + (y > cy ? -0.8 : 0))); T.rect(x0 - 8, cy - 42, n * cw + 16, 5, at(Wd, 4)); T.rect(x0 - 8, cy - 42, n * cw + 16, 1, at(Wd, 5)); 
  for (let k = 0; k < 10; k++) { const kx = x0 + 10 + k * 18; T.rect(kx, cy - 12, 15, 14, at(Wx, 1.6)); T.rect(kx, cy - 12, 15, 1, at(Wx, 2)); T.rect(kx + 14, cy - 12, 1, 14, at(Wx, 0.2)); T.rect(kx, cy + 2, 15, 1, at(Wx, 0.4)); } fillRect(T, x0 - 4, cy - 14, x0 + n * cw + 4, cy - 12, at(Dp, 0.6));
  for (let k = 0; k < 6; k++) bulge(T, x0 + 14 + k * 24, cy - 26, 4, 4, Cu, 4);
  // the tubes: fifteen, rising in length in steps; copper with a mouth (a dark slot under a lip) near the foot, every third one glass holding liquor to its note
  const heights = [60, 70, 76, 88, 94, 106, 118, 126, 140, 148, 160, 172, 184, 198, 208];
  heights.forEach((h, i) => { const x = x0 + i * cw + 2, top = cy - 42 - h; if (i % 3 === 2) { vessel(T, x + 5, top, Pf.cyl(5, h), { R: GB, b: 3, LR: [Gn, GA, Ic, GVi][i % 4], lb: 3, fill: Math.round(h * (0.4 + (i % 4) * 0.12)) }); T.rect(x - 1, top - 2, 13, 3, at(Cu, 4)); } else { cyl(T, x, top, 10, h, Cu, 2.8 + (i % 2) * 0.5, {}); T.rect(x - 1, top - 1, 12, 3, at(Cu, 4.6)); fillRect(T, x + 2, cy - 42 - 24, x + 8, cy - 42 - 18, at(Dp, 0.4)); T.rect(x + 1, cy - 42 - 25, 8, 2, at(Cu, 5)); } T.rect(x - 1, cy - 44, 12, 3, at(Cu, 3)); });
  // a bellows at the foot with a treadle: a lever board on a hinge pressing a leather bag, its pipe up into the chest
  const bx = cx + n * cw / 2 + 6; for (let y = cy - 20; y < FL - 30; y++) { T.px(bx + 18, y, at(Cu, 3)); T.px(bx + 19, y, at(Cu, 4.6)); T.px(bx + 20, y, at(Cu, 3)); } hpipe(T, bx - 10, bx + 21, cy - 21, 5, Cu, 3.4);
  fillRect(T, bx - 4, FL - 30, bx + 46, FL - 24, (x, y) => at(Wd, y === FL - 30 ? 4.8 : 2.6)); for (let j = 0; j < 24; j++) { const hw = 26 - Math.abs(j % 8 - 4) * 1.5; for (let i = -hw; i <= hw; i++) T.px(bx + 20 + i, FL - 54 + j, at(Lt, 2.4 + (j % 8 < 3 ? 0.8 : -0.4) + (i > hw * 0.5 ? 0.6 : 0))); } timber(T, bx - 6, FL - 58, 54, 5, 3.2); timber(T, bx + 10, FL - 24, 70, 6, 3); T.rect(bx + 70, FL - 28, 8, 6, at(Ir, 3.6)); T.rect(bx + 6, FL - 8, 12, 8, at(Wd, 2.6)); }); }

// 15 -----------------------------------------------------------------------------------------------------------------------------------
export function reagentSteps() { return mk(236, (T, cx) => { const FL = 232, rx = cx - 14, rw = 130;
  // an open iron rack: two posts, five iron shelves with a lip, a head rail; bottles on every shelf
  for (const dx of [0, rw - 8]) { ironPost(T, rx + dx - 4, FL - 214, FL, 8, 3); T.rect(rx + dx - 8, FL - 4, 16, 4, at(Ir, 3)); T.rect(rx + dx - 8, FL - 4, 16, 1, at(Ir, 4.8)); }
  fillRect(T, rx - 8, FL - 218, rx + rw + 4, FL - 208, (x, y) => at(Ir, y === FL - 218 ? 5 : y === FL - 209 ? 1 : 3)); rivets(T, rx - 4, rx + rw, FL - 213, 14, Ir, 4.6);
  const sh = [FL - 14, FL - 56, FL - 98, FL - 140, FL - 182], KD = ['wine', 'sq', 'flask', 'tall', 'jar', 'cone', 'sm', 'big'], WD = { wine: 9, sq: 11, flask: 15, tall: 7, jar: 13, cone: 15, sm: 7, big: 19 };
  sh.forEach((y, ri) => { fillRect(T, rx - 2, y, rx + rw - 2, y + 5, (x, yy) => at(Ir, yy === y ? 5 : yy === y + 4 ? 1 : 3)); T.rect(rx - 2, y - 2, 1, 2, at(Ir, 4)); T.rect(rx + rw - 3, y - 2, 1, 2, at(Ir, 4)); let x = rx + 6, i = 0; while (x < rx + rw - 12 && i < 20) { const kd = KD[Math.floor(hv(i, ri, 17) * KD.length)], w = WD[kd]; if (x + w > rx + rw - 8) break; bottle(T, x + (w >> 1), y, kd, LIQ[Math.floor(hv(i, ri, 18) * LIQ.length)], [0, 0.4, 0.7, 0.9][Math.floor(hv(i, ri, 19) * 4)]); x += w + 2 + Math.floor(hv(i, ri, 20) * 3); i++; } });
  // iron library steps on the left: stringers, four treads, a handrail post, castors
  const sx = rx - 78; for (const [dx, h] of [[0, 90], [46, 0]]) { }
  braceL(T, sx, FL - 6, sx + 52, FL - 92, 4, Ir, 3); braceL(T, sx + 36, FL - 6, sx + 52, FL - 92, 4, Ir, 2.6); ironPost(T, sx + 50, FL - 140, FL - 90, 4, 3.4); T.rect(sx + 44, FL - 142, 14, 4, at(Ir, 4.4));
  for (let k = 0; k < 4; k++) { const y = FL - 6 - 22 * (k + 1), x = sx + 12 * (k + 1) - 6; fillRect(T, x - 4, y, x + 26, y + 4, (X, Y) => at(Ir, Y === y ? 5 : Y === y + 3 ? 1.2 : 3)); for (let q = 0; q < 6; q++) T.px(x + q * 5, y + 1, at(Ir, 1.4)); }
  for (const dx of [-2, 42]) { T.ellipse(sx + dx + 3, FL - 3, 3, 3, (x, y, u, v) => at(Cu, 3 + (u * 0.5 - v * 0.6 > 0.2 ? 1.6 : -1))); } }); }

// 16 -----------------------------------------------------------------------------------------------------------------------------------
export function coilJar() { return mk(300, (T, cx) => { const FL = 296, jw = 40, jh = 160, jt = FL - 36 - jh;
  // a brass base on a stone plinth, the glass jar (cold water, teal) with a brass cap
  fillRect(T, cx - 62, FL - 14, cx + 62, FL, (x, y) => at(St, y === FL - 14 ? 4.6 : 2.2 + (x > cx + 56 ? 0.8 : 0)));
  cyl(T, cx - jw - 8, FL - 36, 2 * jw + 17, 22, Cu, 3, { hoops: [2, 16], HR: Cu, hb: 3.6 });
  vessel(T, cx, jt, Pf.cyl(jw, jh), { R: GB, b: 3, LR: Ic, lb: 2.6, fill: jh - 12 });
  // the worm: a helical coil of copper tube, front strokes slanting down to the right, ends up through the cap and down through the base
  for (let k = 0; k < 11; k++) { const y = jt + 24 + k * 12; for (let x = -30; x <= 30; x++) { const yb2 = y + 7 + Math.round((30 - x) * 0.12); for (let q = 0; q < 3; q++) T.px(cx + x, yb2 + q, at(Cu, 1.4 + (q === 0 ? 1 : q === 1 ? 0.4 : -0.6))); }
    for (let x = -30; x <= 30; x++) { const yy = y + Math.round((x + 30) * 0.12); for (let q = 0; q < 4; q++) T.px(cx + x, yy + q, at(Cu, 2 + (q === 0 ? 2.6 : q === 1 ? 1.4 : q === 2 ? 0 : -1.2) + (x > 12 ? 0.4 : 0))); } bulge(T, cx - 31, y + 2, 3, 3, Cu, 2.6); bulge(T, cx + 31, y + 9, 3, 3, Cu, 3.4); }
  vpipe(T, cx - 36, jt + 8, jt + 26, 5, Cu, 3); vpipe(T, cx, jt + 150, jt + jh - 2, 5, Cu, 2.6); for (let y = jt + 156; y < FL - 30; y++) { T.px(cx - 3, y, at(Cu, 2)); T.px(cx - 2, y, at(Cu, 3)); T.px(cx - 1, y, at(Cu, 4.6)); T.px(cx, y, at(Cu, 3)); }
  fillRect(T, cx - jw - 6, jt - 12, cx + jw + 6, jt + 2, (x, y) => at(Cu, y === jt - 12 ? 5.4 : y === jt + 1 ? 1.4 : 3.2 + (x > cx + jw - 6 ? 1 : 0))); rivets(T, cx - jw - 2, cx + jw + 4, jt - 5, 10, Cu, 4.2); for (const dx of [-26, 0, 26]) { T.rect(cx + dx - 5, jt - 18, 11, 7, at(Cu, 3.4)); T.rect(cx + dx - 5, jt - 18, 11, 1, at(Cu, 5.2)); }
  // feed pipe from a funnel on the right into the cap, a thermometer tube; drain tap at the left of the base
  vpipe(T, cx + 56, jt - 56, jt - 14, 6, Cu, 3.4); hpipe(T, cx + 20, cx + 59, jt - 56, 6, Cu, 3.4); collar(T, cx + 56, jt - 34, 6, true, Cu, 3.4); T.poly([[cx + 44, jt - 74], [cx + 68, jt - 74], [cx + 62, jt - 58], [cx + 50, jt - 58]], (x, y) => at(Cu, 3.4 + (x > cx + 56 ? 1.2 : -0.6))); T.rect(cx + 43, jt - 76, 26, 3, at(Cu, 4.8)); valve(T, cx + 56, jt - 34);
  hpipe(T, cx - 66, cx - 10, FL - 22, 6, Cu, 3.2); T.rect(cx - 72, FL - 28, 8, 14, at(Cu, 3.6)); T.rect(cx - 70, FL - 14, 4, 10, at(Cu, 2.6)); vessel(T, cx - 68, jt + 40, Pf.cyl(2, 72), { R: GB, b: 3.2, LR: Ic, lb: 3, fill: 40 }); }); }
