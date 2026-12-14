// Aqueduct bgobj, batch B: windlass, derelict punt, heron post, drowned statue, tall reeds, root curtain, culvert mouth, crane.
import { basin, Ob, fin, stoneR, plankR, waterR, rack, chainT, wheelR, weedUp, at, hash, vn, lit, moss, lime, weep, tide, archHole, thread, band, bolt, rust, timber, cylV, cylH, slab, lineT, ringT, flangeH, flangeV, shade, St, Dp, Ic, Mi, Mb, Cl, Gr, Lf, Wx, Ir, Wd, Bk, Bz, Vd, Ea, E } from './_bgobj_kit.mjs';
import { Shape, render } from '../deco/_brush.mjs';
const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o }), ball = (R, b, o = {}) => ({ R, b, mode: 'ball', ...o });

// a windlass (216 x 212): two oak standards braced to a stone sill, a drum between them with a crank and ratchet, a chain to a hook and the block it lifts
function windlassChain() {
  const W = 216, H = 212, F = H - 1, T = new Ob(W, H);
  stoneR(T, 8, F - 22, W - 8, H, 3.2, { seed: 5 });
  for (const x of [34, 164]) { timber(T, x, 30, x + 16, F - 22, 2.4); lineT(T, x + (x < 100 ? 16 : 0), F - 60, x + (x < 100 ? 50 : -34), F - 22, 7, Wd, 2.3, { grain: 1 }); }
  // bearings and the drum: a barrel of staves bound by iron, a ratchet wheel at the right end, a crank at the left
  for (const x of [28, 166]) slab(T, x, 36, x + 26, 62, 2, Ir);
  cylH(T, 50, 38, 166, 62, Wd, 2.6, { joints: 0 }); for (const x of [58, 100, 140]) band(T, x, 38, x + 5, 62, Ir, 2.6); for (let x = 54; x < 164; x += 9) T.px(x, 50, at(Wd, 1.4));
  ringT(T, 184, 50, 4, 14, Ir, 3); for (let i = 0; i < 10; i++) { const a = i * 0.628; lineT(T, 184 + Math.cos(a) * 12, 50 + Math.sin(a) * 12, 184 + Math.cos(a) * 16, 50 + Math.sin(a) * 16, 2, Ir, 3.4); } ringT(T, 184, 50, 0, 6, Ir, 3.6);
  lineT(T, 178, 74, 190, 66, 3, Ir, 3.2); T.rect(176, 70, 6, 8, at(Ir, 3)); // the pawl
  lineT(T, 30, 50, 4, 50, 3, Ir, 3.2); lineT(T, 4, 50, 4, 74, 3, Ir, 3.2); lineT(T, 4, 74, 12, 74, 5, Wd, 3.2);
  // chain hangs from the drum, ends in a hook; a dressed stone hangs from it in a sling
  chainT(T, 84, 62, 126, 3); lineT(T, 84, 126, 84, 134, 3, Ir, 3.2); lineT(T, 84, 134, 78, 140, 3, Ir, 3.2);
  lineT(T, 80, 138, 54, 160, 1, E.bark, 3); lineT(T, 80, 138, 116, 160, 1, E.bark, 3.4); stoneR(T, 54, 160, 118, F - 22, 3.4, { seed: 20, bh: 16, bw: 32 });
  rust(T, 28, 36, 190, 80, 0.8, 4); moss(T, 8, F - 22, W - 8, H, { th: 0.7, seed: 2 }); tide(T, 8, W - 8, F - 10, F, { weed: false });
  return fin(T); }

// a derelict punt (312 x 118): a flat-bottomed hull stove in on the silt, ribs showing through the hole, reeds in it, a rotted pole across
function derelictPunt() {
  const W = 312, H = 118, F = H - 1, T = new Ob(W, H);
  // silt bank and a skim of water at the foot
  for (let x = 0; x < W; x++) { const h = 14 + Math.round(vn(x, 3, 40, 2) * 10); for (let y = F - h; y < H; y++) T.px(x, y, at(Ea, 2 - (y - F + h) * -0.02 + (hash(x >> 2, y >> 1, 3) < 0.15 ? 0.8 : 0))); }
  waterR(T, 20, F - 6, 290, F + 1, { seed: 5 });
  // hull: raked bow and stern, six strakes, tilted a little to the right by the bank
  for (let i = 0; i < 256; i++) { const x = 26 + i, e = Math.min(i, 255 - i), rake = e < 26 ? Math.round((26 - e) * 0.55) : 0, tilt = Math.round(i * -0.05) + 6;
    for (let j = 0; j < 44; j++) { if (j < rake) continue; const y = F - 56 + j + tilt; const k = Math.floor((j - rake) / 7), r = (j - rake) % 7; let t = 2 + (hash(k, i >> 4, 5) < 0.2 ? -0.5 : 0) + (r === 0 ? 1 : r === 6 ? -1.4 : 0) + (i > 180 ? 0.4 : 0); if (hash(i >> 3, k, 8) < 0.04) t -= 1; T.px(x, y, at(Wd, t)); } }
  // the stove-in hole in the planking, with the ribs showing through
  for (let y = F - 40; y < F - 14; y++) for (let x = 110; x < 170; x++) { const d = Math.hypot((x - 140) / 30, (y - (F - 27)) / 13); if (d < 1 + (hash(x >> 1, y >> 1, 4) - 0.5) * 0.2) T.px(x, y, at(Dp, 0.4)); }
  for (const x of [118, 134, 150, 164]) for (let y = F - 40; y < F - 14; y++) if (T.get(x, y) && T.get(x, y) === at(Dp, 0.4)) { T.px(x, y, at(Wd, 1.4)); T.px(x + 1, y, at(Wd, 2.4)); T.px(x + 2, y, at(Wd, 1)); }
  // gunwale line, a thwart seen through the break, reeds sprouting from inside
  for (let i = 8; i < 248; i++) { T.px(26 + i, F - 56 + Math.round(i * -0.05) + 6 + 4, at(Wd, 3.8)); } for (const x of [70, 190]) { timber(T, x, F - 68, x + 24, F - 62, 2.2, true); }
  for (let k = 0; k < 9; k++) { const x = 90 + k * 9, h = 32 + Math.round(hash(k, 2, 3) * 40), lean = (hash(k, 3, 3) - 0.5) * 20; for (let j = 0; j < h; j++) { const t = j / h, xx = Math.round(x + lean * t * t); T.px(xx, F - 62 - j + 6, at(Lf, 1.6 + t * 1.2)); T.px(xx + 1, F - 62 - j + 6, at(Gr, 1 + t * 1.2)); } }
  lineT(T, 40, F - 40, 280, F - 76, 3, E.bark, 3.4, { grain: 1 });
  moss(T, 26, F - 60, 280, F - 10, { th: 0.76, seed: 7, min: 0 }); for (let k = 0; k < 12; k++) weedUp(T, 24 + k * 24, F - 8, 8 + (k % 3) * 4, k);
  return fin(T); }

// a heron on a mooring post (120 x 200)
function heronPost() {
  const W = 120, H = 200, F = H - 1, T = new Ob(W, H), cx = 60;
  waterR(T, 0, F - 14, W, F + 1, { seed: 14 });
  timber(T, cx - 8, 64, cx + 8, F - 6, 2.4); for (let y = 66; y < F - 6; y += 22) for (let x = cx - 8; x < cx + 8; x++) if (hash(x, y, 2) < 0.5) T.px(x, y, at(Wd, 1)); band(T, cx - 9, 64, cx + 9, 70, Ir, 2.8); for (let i = 0; i < 6; i++) T.px(cx - 9 + i * 3, 64, at(Ir, 4.6));
  ringT(T, cx + 11, 120, 3, 7, Ir, 3.2); T.rect(cx + 7, 116, 4, 3, at(Ir, 3.4)); for (let j = 0; j < 40; j++) { const x = cx + 14 + Math.round(Math.sin(j * 0.3) * 2), y = 126 + j; T.px(x, y, at(E.bark, 3.6)); T.px(x + 1, y, at(E.bark, 2.6)); }
  tide(T, cx - 8, cx + 8, F - 42, F - 6, { weed: true }); for (let k = 0; k < 3; k++) weedUp(T, cx - 12 + k * 12, F - 8, 12 + k * 5, k);
  // heron, standing on the cap on one leg: grey-blue plumage on the marble ramp
  const bx = cx - 2, by = 40, P = (R, t) => at(Mb, t);
  lineT(T, bx + 2, by + 24, bx + 3, 63, 2, E.bronze, 2.4); lineT(T, bx + 3, 63, bx + 8, 63, 2, E.bronze, 2.4);        // the leg and foot
  lineT(T, bx - 4, by + 18, bx - 9, by + 26, 1, Mb, 2); // tucked leg
  T.poly([[bx - 18, by - 6], [bx - 4, by - 16], [bx + 10, by - 14], [bx + 16, by - 4], [bx + 10, by + 10], [bx - 4, by + 24], [bx - 10, by + 8]], (x, y) => at(Mb, 3.6 + (x > bx + 6 ? 1.4 : 0) + (y < by - 8 ? 0.6 : 0) - (y > by + 12 ? 1.2 : 0)));
  lineT(T, bx - 18, by - 6, bx - 28, by + 6, 3, Mb, 2.4);                                                              // tail plumes
  T.poly([[bx - 10, by - 10], [bx + 6, by - 8], [bx + 2, by + 8], [bx - 12, by + 12]], (x, y) => at(Mb, 4.6 - (y > by + 4 ? 1 : 0) + (x > bx - 2 ? 0.8 : 0)));      // folded wing
  for (let i = 0; i < 5; i++) lineT(T, bx - 10 + i * 4, by - 4, bx - 14 + i * 4, by + 12 + i, 1, Mb, 2.8);
  lineT(T, bx + 12, by - 8, bx + 16, by - 22, 4, Mb, 5); lineT(T, bx + 16, by - 22, bx + 10, by - 30, 3, Mb, 5.2); lineT(T, bx + 10, by - 30, bx + 14, by - 38, 3, Mb, 5.4);
  T.poly([[bx + 9, by - 42], [bx + 18, by - 42], [bx + 19, by - 35], [bx + 10, by - 35]], at(Mb, 6)); lineT(T, bx + 18, by - 39, bx + 32, by - 37, 3, Bz, 5); lineT(T, bx + 9, by - 41, bx + 3, by - 45, 1, Dp, 2); T.px(bx + 14, by - 40, at(Dp, 0.4));
  return fin(T); }

// a drowned statue (150 x 236): a robed figure on a plinth, water at its waist, one arm broken at the elbow, weed on the hem
function drownedStatue() {
  const W = 150, H = 236, F = H - 1, T = new Ob(W, H), cx = 75;
  const sh = new Shape(W, H);
  sh.turn(cx, [[34, 9], [38, 12], [46, 14], [58, 18], [90, 22], [130, 28], [164, 34], [172, 36]], 1);          // the robe
  sh.turn(cx, [[18, 4], [20, 8], [28, 9], [36, 8], [38, 4]], 2);                                               // the head and hood
  sh.poly([[cx - 20, 58], [cx - 34, 92], [cx - 26, 110], [cx - 18, 100], [cx - 14, 70]], 3);                    // left arm folded across
  sh.poly([[cx + 18, 58], [cx + 28, 76], [cx + 22, 90], [cx + 14, 80]], 3);                                       // right arm broken at the elbow
  sh.rect(cx - 34, 164, 68, 12, 4); sh.rect(cx - 44, 176, 88, 60, 5);                                         // plinth cap and block
  render(T, sh, { 1: cyl(St, 3, {}), 2: ball(St, 3.6), 3: box(St, 3.2), 4: box(St, 3.8), 5: box(St, 3.2) });
  // face: a pale smoothed oval with the hood's shadow above it
  for (let y = 21; y < 34; y++) for (let x = cx - 5; x < cx + 6; x++) { const e = Math.hypot((x - cx) / 5.5, (y - 28) / 6.5); if (e < 1) T.px(x, y, at(St, y < 24 ? 2.2 : 4 + (x > cx + 1 ? 0.8 : 0) - (y > 31 ? 0.8 : 0))); }
  for (let k = 0; k < 6; k++) lineT(T, cx - 14 + k * 5, 60, cx - 18 + k * 6, 160, 1, St, 2, {});        // robe folds
  // the inscription plate on the plinth: a lead plaque with worn lines
  slab(T, cx - 24, 196, cx + 24, 220, 2.4, Ir); for (let y = 202; y < 216; y += 4) for (let x = cx - 18; x < cx + 18; x++) if (hash(x >> 1, y, 3) < 0.7) T.px(x, y, at(Ir, 4));
  // the water: it stands at the statue's hip, a crisp row; weed hangs on the hem; green moss above
  T.map(40, 176, 110, 200, (c, x, y) => (St.includes(c) ? lit(c, -1) : c)); waterR(T, 0, 200, W, F + 1, { seed: 19 }); for (let x = 34; x < 116; x += 1) if (vn(x, 8, 12, 3) > 0.5) { const L = 4 + Math.round(vn(x, 2, 6, 4) * 10); for (let j = 0; j < L; j++) T.px(x, 192 + j, at(Gr, 1 + j * 0.05)); }
  moss(T, 20, 30, 130, 170, { th: 0.7, seed: 8, min: 2 }); lime(T, 30, 30, 120, 170, { th: 0.86 }); tide(T, 32, 118, 184, 200, { weed: false });
  for (let k = 0; k < 4; k++) weedUp(T, 40 + k * 22, F - 6, 12 + k * 4, k + 2);
  return fin(T); }

// stalks of reed for the big picture: width w, curving, with blade leaves
function stalk(T, x, yb, h, lean, w, b) { let px = x, py = yb; for (let j = 1; j <= h; j++) { const t = j / h, xx = Math.round(x + lean * t * t), yy = yb - j; for (let i = 0; i < w; i++) T.px(xx + i, yy, at(Lf, b + (i === w - 1 ? 1.2 : i === 0 ? -0.5 : 0.3) + t * 0.6)); px = xx; py = yy; } return [px, py]; }
// a clump of tall reeds (180 x 216): thick stems, long arching blades, cattail heads on three, a mud foot
function reedTall() {
  const W = 180, H = 216, F = H - 1, T = new Ob(W, H);
  for (let x = 20; x < 160; x++) { const h = 8 + Math.round(Math.sin((x - 20) / 140 * Math.PI) * 12); for (let y = F - h; y < H; y++) T.px(x, y, at(Ea, 2 + (y < F - h + 2 ? 1 : 0) - (y - F + h) * 0.04)); }
  for (let k = 0; k < 16; k++) { const x = 30 + Math.round(hash(k, 1, 4) * 110), h = 96 + Math.round(hash(k, 2, 4) * 100), lean = (hash(k, 3, 4) - 0.5) * 50; const [tx, ty] = stalk(T, x, F - 12, h, lean, 2, 1 + (k % 3) * 0.5);
    if (k % 5 === 1) for (let j = 0; j < 16; j++) { for (let i = 0; i < 5; i++) if (Math.abs(i - 2) < 2.5 - (j > 13 ? 1 : 0)) T.px(tx - 1 + i, ty + 4 + j, at(Bk, 2 + (i > 2 ? 1.4 : -0.4) + (j % 4 === 0 ? -0.4 : 0))); lineT(T, tx + 1, ty + 4, tx + 1, ty - 8, 1, Lf, 3); }
    else for (let q = 0; q < 2; q++) lineT(T, tx, ty, tx + (q ? 18 : -14), ty + 26 + q * 6, 2, Lf, 1.8 + q * 0.5);
    // blades from lower on the stem, rising and arching over
    for (let q = 0; q < 2; q++) { const by = F - 12 - Math.round(h * (0.1 + q * 0.2)), bx = Math.round(x + lean * (0.1 + q * 0.2) ** 2), sg = (k + q) % 2 ? 1 : -1, len = 70 + q * 20 + (k % 3) * 8; let ox = bx, oy = by;
      for (let i = 1; i <= 8; i++) { const t = i / 8, nx = Math.round(bx + sg * len * 0.7 * t), ny = Math.round(by - len * 0.9 * t + len * 1.1 * t * t); lineT(T, ox, oy, nx, ny, i < 6 ? 2 : 1, Lf, 2.2 + q * 0.4); ox = nx; oy = ny; } }
  }
  waterR(T, 0, F - 6, W, F + 1, { seed: 23 });
  return fin(T); }

// a root curtain (268 x 232): a broken lip of masonry above and the roots of a tree standing over it hanging to the floor in a veil, an earth mound at its foot
function rootCurtain() {
  const W = 268, H = 232, F = H - 1, T = new Ob(W, H);
  stoneR(T, 4, 0, W - 4, 34, 3.0, { seed: 31, bh: 12 }); for (let x = 4; x < W - 4; x++) { const e = Math.round(vn(x, 5, 20, 3) * 6); for (let y = 34; y < 34 + e; y++) T.px(x, y, at(St, 2.4)); }
  for (let x = 4; x < W - 4; x++) for (let y = 0; y < 3; y++) T.px(x, y, at(Ea, 3));
  // an earth mound at the foot, with stones
  for (let x = 10; x < W - 10; x++) { const h = Math.round(Math.sin((x - 10) / (W - 20) * Math.PI) * 26) + 4; for (let y = F - h; y < H; y++) T.px(x, y, at(Ea, 2.4 + (y < F - h + 3 ? 1 : 0) + (hash(x >> 2, y >> 1, 3) < 0.14 ? 0.7 : 0))); }
  // roots: thick strands that fork, each a polyline of segments of decreasing width
  for (let k = 0; k < 9; k++) { let x = 24 + k * 27 + Math.round(hash(k, 1, 5) * 10), y = 24, w = 9 - (k % 3) * 2; const L = 150 + Math.round(hash(k, 2, 5) * 40), ph = hash(k, 3, 5) * 6;
    for (let s = 0; s < 14; s++) { const nx = x + Math.round(Math.sin(s * 0.6 + ph) * 9), ny = Math.min(F - 6, y + Math.round(L / 14)), ww = Math.max(2, Math.round(w * (1 - s / 16))); lineT(T, x, y, nx, ny, ww, Bk, 2.6, { grain: 1 }); if (s % 4 === 2) lineT(T, nx, ny, nx + (k % 2 ? 22 : -22), Math.min(F - 6, ny + 34), 2, Bk, 2.4); x = nx; y = ny; } }
  // fine rootlets in a veil between them
  for (let x = 8; x < W - 8; x += 6) { const L = 30 + Math.round(vn(x, 3, 14, 5) * 80); for (let j = 0; j < L; j++) T.px(x + Math.round(Math.sin(j * 0.12 + x) * 2), 34 + j, at(Bk, 1.4 + (x % 12 ? 0.6 : 0))); }
  moss(T, 4, 0, W - 4, 34, { th: 0.7, seed: 4 }); lime(T, 4, 0, W - 4, 34, { th: 0.86 });
  return fin(T); }

// a culvert mouth (252 x 204): a stone headwall with a barred round-headed bore, stepped wing walls, a pool at its foot, reeds
function culvertMouth() {
  const W = 252, H = 204, F = H - 1, T = new Ob(W, H), cx = 126, yb = 94;
  stoneR(T, 40, 20, 212, F - 14, 3.2, { seed: 41, bh: 12 }); for (let x = 36; x < 216; x++) for (let y = 12; y < 20; y++) T.px(x, y, at(St, y === 12 ? 5.4 : y > 16 ? 1.6 : 4));
  // wing walls: three steps down each side
  for (const s of [-1, 1]) for (let k = 0; k < 3; k++) { const x0 = s < 0 ? 4 + k * 12 : 212 + 0, x1 = s < 0 ? 40 - 0 : 248 - k * 12, y0 = 56 + k * 40; if (s < 0) stoneR(T, 4 + (2 - k) * 12 * 0 + k * 12 * 0, y0, 40, F - 14, 3, { seed: 3 + k }); }
  stoneR(T, 4, 70, 40, F - 14, 3.0, { seed: 6 }); stoneR(T, 0, 110, 12, F - 14, 2.8, { seed: 7 }); stoneR(T, 212, 70, 248, F - 14, 3.3, { seed: 8 }); stoneR(T, 240, 110, 252, F - 14, 3.1, { seed: 9 });
  archHole(T, cx, yb, 46, F - 14, (x, y) => at(St, 0.3 + (y > 120 ? 0.3 : 0) + (x > cx + 14 && y < 120 ? 0.3 : 0)), { t: 12, b: 3.8, n: 11, key: true });
  // bars: round iron rods 6 apart, three rails; flood wrack caught low
  for (let x = cx - 44; x < cx + 46; x += 6) for (let y = 40; y < F - 14; y++) if (T.get(x, y) === at(St, 0.3) || T.get(x, y) === at(St, 0.6)) { T.px(x, y, at(Ir, 2.8)); T.px(x + 1, y, at(Ir, 4.2)); }
  for (const y of [70, 110, 150]) for (let x = cx - 46; x < cx + 46; x++) if (T.get(x, y) && !St.includes(T.get(x, y)) || (T.get(x, y) === at(St, 0.3))) { T.px(x, y, at(Ir, 4)); T.px(x, y + 1, at(Ir, 2.4)); }
  rust(T, cx - 46, 40, cx + 46, F - 14, 0.8, 5);
  for (let q = 0; q < 14; q++) lineT(T, cx - 30 + q * 3, F - 22, cx - 20 + q * 3 + (q % 3) * 4, F - 36 - (q % 4) * 3, 2, E.bark, 2.6 + (q % 2));
  // the pool in front and the thin falls through the bars
  waterR(T, 12, F - 14, W - 12, F + 1, { seed: 3 }); for (const dx of [-18, 20]) thread(T, cx + dx, F - 52, F - 14, { w: 2, foam: 5, foot: true, seed: dx });
  moss(T, 40, 12, 212, F - 14, { th: 0.7, seed: 7 }); lime(T, 40, 12, 212, F - 14, { th: 0.84 }); tide(T, 40, 212, F - 34, F - 14, { weed: true });
  for (let k = 0; k < 10; k++) { const x = 14 + k * 24 + (k % 2) * 6, h = 20 + Math.round(hash(k, 4, 2) * 22); for (let j = 0; j < h; j++) T.px(x + Math.round(Math.sin(j * 0.2 + k) * 1.4), F - 8 - j, at(Lf, 1.4 + j / h * 1.4)); }
  return fin(T); }

// a lifting crane (272 x 252): a stone plinth, a lattice mast of iron, a jib braced by a tie rod, a pulley and chain to a hook and sling, the winch and counterweight
function ironCrane() {
  const W = 272, H = 252, F = H - 1, T = new Ob(W, H), mx = 96;
  stoneR(T, 40, F - 34, 160, H, 3.2, { seed: 51 }); slab(T, 56, F - 42, 144, F - 34, 4);
  // mast: two rails and zig-zag lacing, 176 high
  const top = 40; for (const x of [mx - 12, mx + 8]) for (let y = top; y < F - 42; y++) { T.px(x, y, at(Ir, 2.4)); T.px(x + 1, y, at(Ir, 3.6)); T.px(x + 2, y, at(Ir, 4.6)); T.px(x + 3, y, at(Ir, 2)); }
  for (let y = top + 6; y < F - 50; y += 22) { lineT(T, mx - 10, y, mx + 10, y + 22, 3, Ir, 3.2); lineT(T, mx + 10, y, mx - 10, y + 22, 3, Ir, 3.4); T.rect(mx - 12, y, 26, 3, at(Ir, 3.6)); }
  // jib: a tapered iron beam from the mast head 150 out to the right, held by a tie rod from the mast's top
  lineT(T, mx - 2, top + 22, mx + 150, top + 6, 8, Ir, 3, {}); lineT(T, mx - 2, top, mx + 150, top - 4, 3, Ir, 4); lineT(T, mx + 4, top - 14, mx + 150, top + 2, 3, Ir, 3.4);
  for (let x = mx + 14; x < mx + 146; x += 16) lineT(T, x, top + 20 - (x - mx) * 0.1, x + 8, top - 2 - (x - mx) * 0.04, 2, Ir, 3.2);
  lineT(T, mx - 2, top - 14, mx + 4, top - 14, 6, Ir, 3.6); ringT(T, mx + 150, top + 6, 0, 8, Ir, 3.4); ringT(T, mx + 150, top + 6, 0, 3, Ir, 4.6);
  // the load line: chain over the pulley, down to a hook with a sling and a stone block
  chainT(T, mx + 150, top + 14, top + 110, 3.2); lineT(T, mx + 150, top + 110, mx + 150, top + 120, 3, Ir, 3.4); lineT(T, mx + 150, top + 120, mx + 144, top + 128, 3, Ir, 3.4);
  lineT(T, mx + 146, top + 126, mx + 128, top + 146, 1, E.bark, 3); lineT(T, mx + 146, top + 126, mx + 172, top + 146, 1, E.bark, 3.6); stoneR(T, mx + 124, top + 146, mx + 176, top + 178, 3.4, { seed: 20, bh: 16, bw: 26 });
  // winch low on the mast: drum, crank, the line from the head to the drum
  cylH(T, mx - 40, F - 100, mx - 14, F - 80, Wd, 2.6, { joints: 0 }); band(T, mx - 40, F - 100, mx - 36, F - 80, Ir, 2.6); band(T, mx - 18, F - 100, mx - 14, F - 80, Ir, 2.6); lineT(T, mx - 40, F - 90, mx - 60, F - 90, 3, Ir, 3.4); lineT(T, mx - 60, F - 90, mx - 60, F - 68, 3, Ir, 3.4); T.rect(mx - 64, F - 68, 8, 4, at(Wd, 3.4));
  slab(T, mx - 46, F - 104, mx - 40, F - 76, 2, Ir); slab(T, mx - 14, F - 104, mx - 8, F - 76, 2, Ir);
  // counterweight: an iron-bound stone box on a short rear arm
  lineT(T, mx - 2, top + 14, mx - 36, top + 28, 6, Ir, 3); slab(T, mx - 58, top + 28, mx - 30, top + 66, 2.4, Ir); rust(T, mx - 58, top + 28, mx - 30, top + 66, 0.68, 3);
  rust(T, mx - 12, top, mx + 150, F - 42, 0.7, 9); moss(T, 40, F - 34, 160, H, { th: 0.72, seed: 2 }); tide(T, 40, 160, F - 10, F, { weed: false });
  return fin(T); }

export const B = [
  { k: 'windlass_chain', title: 'Windlass with chain, hook and hung block', paint: windlassChain },
  { k: 'derelict_punt', title: 'Derelict stove-in punt on the silt', paint: derelictPunt },
  { k: 'heron_post', title: 'Heron on a mooring post', paint: heronPost },
  { k: 'drowned_statue', title: 'Drowned statue of a robed figure', paint: drownedStatue },
  { k: 'reed_tall', title: 'Tall reed clump with cattails', paint: reedTall },
  { k: 'root_curtain', title: 'Curtain of tree roots under a broken lip', paint: rootCurtain },
  { k: 'culvert_mouth', title: 'Culvert mouth with barred bore', paint: culvertMouth },
  { k: 'iron_crane', title: 'Iron lattice crane with hung block', paint: ironCrane },
];
