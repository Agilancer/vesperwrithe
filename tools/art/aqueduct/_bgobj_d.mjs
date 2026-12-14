// Aqueduct bgobj, batch D: sunken gate, tide gauge, lead pipe stack, moss boulder, broken span, capstan.
import { basin, Ob, fin, stoneR, plankR, waterR, rack, chainT, wheelR, weedUp, at, hash, vn, lit, moss, lime, weep, tide, archHole, thread, band, bolt, rust, timber, cylV, cylH, slab, lineT, ringT, flangeH, flangeV, shade, St, Dp, Ic, Mi, Mb, Cl, Gr, Lf, Wx, Ir, Wd, Bk, Bz, Vd, Fl, Ea, E } from './_bgobj_kit.mjs';

// a sunken gate (292 x 176): a timber gate leaf tipped out of its stone slot, one corner in the silt, weed on it, the water at its middle
function sunkenGate() {
  const W = 292, H = 176, F = H - 1, T = new Ob(W, H);
  stoneR(T, 0, 10, 54, H, 3.0, { seed: 91 }); for (let y = 0; y < 10; y++) for (let x = 0; x < 62; x++) T.px(x, y, at(St, y === 0 ? 5.4 : 3.8));
  for (let y = 22; y < F - 10; y++) for (let x = 38; x < 54; x++) T.px(x, y, at(Dp, 0.4));                         // the empty groove the gate ran in
  // the silt bank under the leaf
  for (let x = 40; x < W - 4; x++) { const h = 12 + Math.round(vn(x, 3, 36, 4) * 12); for (let y = F - h; y < H; y++) T.px(x, y, at(Ea, 2 + (y < F - h + 2 ? 1 : 0) + (hash(x >> 2, y >> 1, 5) < 0.14 ? 0.7 : 0))); }
  // the leaf: a 176 x 104 plank panel rotated 16 degrees about its lower left corner, painted per pixel in the leaf's own frame
  const a = -0.28, ca = Math.cos(a), sa = Math.sin(a), ox = 66, oy = F - 12;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const dx = x + 0.5 - ox, dy = y + 0.5 - oy, u = dx * ca + dy * sa, v = -dx * sa + dy * ca; if (u < 0 || u >= 176 || v > 0 || v < -104) continue; const k = Math.floor(u / 12), r = Math.floor(u) % 12; let t = 2 + (hash(k, 3, 6) < 0.2 ? -0.5 : hash(k, 4, 6) > 0.8 ? 0.5 : 0); if (r === 0) t -= 1.6; else if (r === 11) t -= 0.6; else if (r === 1) t += 0.5; else if (hash(Math.floor(v / 6), k, 7) < 0.1) t -= 0.7; if (v > -3) t += 1.4; else if (v < -101) t -= 1.4; if (Math.abs(v + 70) < 3 || Math.abs(v + 26) < 3) t = Ir.indexOf(Ir[3]) >= 0 ? -99 : t; T.px(x, y, t === -99 ? at(Ir, Math.abs(v + 70) < 1 ? 4 : 2.4) : at(Wd, t)); }
  // a missing board and a broken strap
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const dx = x + 0.5 - ox, dy = y + 0.5 - oy, u = dx * ca + dy * sa, v = -dx * sa + dy * ca; if (u > 100 && u < 112 && v < -40 && v > -104) T.px(x, y, 0); }
  // the water: stands at the leaf's mid height; weed and mud lines above it
  waterR(T, 54, F - 52, W, F + 1, { seed: 5 }); for (let k = 0; k < 8; k++) weedUp(T, 74 + k * 26, F - 12, 20 + (k % 3) * 8, k);
  moss(T, 0, 10, 54, H, { th: 0.7, seed: 2 }); tide(T, 0, 54, F - 54, F - 12, { weed: true });
  return fin(T); }

// a tide gauge (112 x 226): a square stone post carrying an oak staff painted in alternating bands, fixed by two iron brackets, a lead plate with the datum
function tideGauge() {
  const W = 112, H = 226, F = H - 1, T = new Ob(W, H), cx = 52;
  stoneR(T, cx - 22, 70, cx + 22, H, 3.2, { seed: 5, bh: 12, bw: 22 }); for (let y = 58; y < 70; y++) for (let x = cx - 28; x < cx + 28; x++) T.px(x, y, at(St, y === 58 ? 5.4 : y > 66 ? 1.6 : 3.8 + (x > cx + 18 ? 0.6 : 0)));
  // the staff: 14 wide, bands 8 tall alternating pale lime and black oak; a long tick every 5th band and a finial
  const sx = cx - 7; for (let y = 6; y < F - 6; y++) { const bnd = Math.floor((y - 6) / 8), pale = bnd % 2 === 0; for (let x = sx; x < sx + 14; x++) { let t = pale ? 1.2 + (x > sx + 9 ? 0.9 : x === sx ? -0.8 : 0) : 1.4 + (x > sx + 9 ? 1 : 0); T.px(x, y, pale ? at(Wx, t - 0.4) : at(Wd, t)); } }
  for (let y = 6; y < F - 6; y += 40) for (let x = sx - 5; x < sx; x++) T.px(x, y + 2, at(Wx, 1.4));
  for (let y = 46; y < F - 6; y += 40) T.rect(sx + 3, y, 8, 3, at(Dp, 0.4));
  for (let j = 0; j < 6; j++) for (let i = -3 + (j > 3 ? 1 : 0); i <= 3 - (j > 3 ? 1 : 0); i++) T.px(cx + i, 1 + j, at(Bz, 3 + (i > 0 ? 1 : 0)));
  for (const y of [74, 150]) { slab(T, sx - 6, y, sx + 20, y + 8, 2.4, Ir); bolt(T, sx - 3, y + 2); bolt(T, sx + 16, y + 2); }
  // lead plate on the stone with scored marks
  slab(T, cx - 14, 96, cx + 14, 128, 2.6, Ir); for (let y = 102; y < 124; y += 5) for (let x = cx - 10; x < cx + 6 + (y % 10 ? 0 : 4); x++) T.px(x, y, at(Ir, 4.8));
  // water low on the post; the staff below it is dark and green
  T.map(sx, 170, sx + 14, F, (c, x, y) => lit(c, -2)); waterR(T, 0, 170, W, F + 1, { seed: 9 });
  T.map(cx - 22, 160, cx + 22, 170, (c) => (St.includes(c) ? lit(c, -1) : c)); tide(T, cx - 22, cx + 22, 150, 170, { weed: true }); for (let k = 0; k < 4; k++) weedUp(T, 10 + k * 28, F - 6, 12 + k * 3, k);
  moss(T, cx - 22, 70, cx + 22, 170, { th: 0.72, seed: 4 });
  return fin(T); }

// a stack of lead and iron pipes (236 x 156): nine on their ends in a pyramid, one lying across the top, bound by chain, on timber bearers; flanges and a verdigris collar
function pipeStack() {
  const W = 236, H = 156, F = H - 1, T = new Ob(W, H);
  const pipe = (cx, cy, r, sd) => { ringT(T, cx, cy, 0, r + 3, Ir, 2.6); ringT(T, cx, cy, r - 1, r + 3, Ir, 3.4); ringT(T, cx, cy, 0, r - 2, Dp, 0.5); for (let y = cy - r + 3; y < cy + r - 3; y++) for (let x = cx - r + 3; x < cx + r - 3; x++) if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < r - 3 && x - cx > 0 && y - cy < 0) T.px(x, y, at(Dp, 1.2));
    ringT(T, cx, cy, r + 1, r + 3, Ir, 4.4, { a0: -Math.PI * 0.9, a1: -0.1 }); for (let i = 0; i < 6; i++) { const a = i * 1.047 + sd; T.rect(Math.round(cx + Math.cos(a) * (r + 1)) - 1, Math.round(cy + Math.sin(a) * (r + 1)) - 1, 2, 2, at(Ir, 4.4)); } };
  const r = 17, dy = 33;
  for (let c = 0; c < 4; c++) pipe(34 + c * 42, F - 32 - 6, r, c); for (let c = 0; c < 3; c++) pipe(55 + c * 42, F - 32 - 6 - dy + 5, r, c + 4); for (let c = 0; c < 2; c++) pipe(76 + c * 42, F - 32 - 6 - 2 * dy + 10, r, c + 7);
  // timber bearers under the stack and a long length lying on top, on its side
  timber(T, 6, F - 14, 170, F - 4, 2.2, true); timber(T, 14, F - 4, 160, F, 2, true);
  cylH(T, 40, 18, 196, 40, Ir, 3, { joints: 0 }); for (const x of [52, 118, 184]) flangeV(T, x, 15, 43, Ir, 3.4); flangeH(T, 14, 36, 44); flangeH(T, 14, 192, 200);
  for (let y = 18; y < 40; y++) for (let x = 120; x < 132; x++) T.px(x, y, at(Vd, 1.2 + (x > 127 ? 0.8 : 0) + (y < 22 ? 0.8 : 0)));
  // a chain wrapped round the stack, with a turnbuckle
  for (let x = 20; x < 172; x++) { const y = F - 70 + Math.round(Math.sin(x * 0.04) * 2); if (x % 4 < 3) { T.px(x, y, at(Ir, 3 + (x % 8 < 4 ? 0.8 : -0.4))); T.px(x, y + 1, at(Ir, 1.6)); } } slab(T, 98, F - 74, 116, F - 68, 2.4, Bz);
  rust(T, 0, 0, W, H, 0.84, 6); for (let k = 0; k < 14; k++) { const px = 28 + Math.floor(hash(k, 1, 4) * 140), py = F - 12; for (let j = 0; j < 8 + (k % 3) * 3; j++) T.px(px, py - j, at(Vd, 1 + j * 0.07)); }
  return fin(T); }

// a moss-covered boulder (236 x 140): a heavy rounded rock fallen from the arch above, moss on its crown, lime streaks down the lit face, reeds at its foot
function mossBoulder() {
  const W = 236, H = 160, F = H - 1, T = new Ob(W, H), cx = 118, cy = 90;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, an = Math.atan2(dy, dx * 0.7), rr = 1 + 0.07 * Math.sin(3 * an + 1) + 0.05 * Math.sin(5 * an + 2) + 0.03 * Math.sin(9 * an); const e = Math.hypot(dx / (104 * rr), dy / (70 * rr)); if (e > 1 || y > F - 4) continue;
    const nx = dx / (104 * rr), ny = dy / (70 * rr), nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), l = nx * 0.55 - ny * 0.7 + nz * 0.45; let t = 2.4 + (l > 0.7 ? 2 : l > 0.45 ? 1.2 : l > 0.15 ? 0.3 : l > -0.15 ? -0.6 : -1.4); const g = vn(x, y, 6, 3); if (g > 0.66) t -= 0.7; T.px(x, y, at(St, t)); }
  // fracture lines
  for (const [x0, y0, x1, y1] of [[70, 60, 96, 98], [150, 40, 170, 80], [112, 100, 140, 120]]) lineT(T, x0, y0, x1, y1, 1, St, 0.8);
  // moss over the crown, thicker toward the upper right where the light sits; lime streaks down
  T.map(0, 0, W, H, (c, x, y) => { if (!St.includes(c)) return c; const top = (90 - y) / 70, v = vn(x, y, 7, 5) + top * 0.4 + ((x - cx) / 200); return v > 0.88 ? at(Gr, 1.4 + (v - 0.88) * 8 + (hash(x >> 1, y >> 1, 4) < 0.3 ? 0.7 : 0)) : c; });
  lime(T, 20, 40, 220, 130, { th: 0.86 }); for (let k = 0; k < 6; k++) weep(T, 70 + k * 18, 70, 120);
  // water and reeds at the foot, a young fern on top
  waterR(T, 0, F - 8, W, F + 1, { seed: 5 }); for (let k = 0; k < 14; k++) { const x = 6 + k * 16 + (k % 3) * 4, h = 14 + Math.round(hash(k, 3, 3) * 26), lean = (hash(k, 4, 3) - 0.5) * 10; for (let j = 0; j < h; j++) { const xx = x + Math.round(lean * (j / h) ** 2), yy = F - 8 - j; if (!(T.get(xx, yy) >>> 24)) T.px(xx, yy, at(Lf, 1.4 + j / h * 1.6)); } }
  for (let k = 0; k < 6; k++) { const a = -2.2 + k * 0.55; lineT(T, 150, 36, 150 + Math.cos(a) * 18, 36 + Math.sin(a) * 18, 2, Gr, 2 + (k > 3 ? 0.8 : 0)); }
  return fin(T); }

// the broken aqueduct span (420 x 236): two piers, each holding a haunch of ring and a stub of the channel above, a gap, the fallen voussoirs in the water below
function brokenSpan() {
  const W = 420, H = 236, F = H - 1, T = new Ob(W, H), yb = 118;
  waterR(T, 0, F - 30, W, F + 1, { seed: 21 });
  stoneR(T, 0, yb + 10, 72, F - 30, 3.1, { seed: 3, bh: 12 }); stoneR(T, W - 72, yb + 10, W, F - 30, 3.3, { seed: 4, bh: 12 });
  const lc = (y) => 140 + Math.round(hash(Math.floor(y / 6), 2, 5) * 22), rc = (y) => W - 140 - Math.round(hash(Math.floor(y / 6), 3, 5) * 22);
  const tl = new Ob(W, H), tr = new Ob(W, H); archHole(tl, 172, yb, 100, yb, () => 0, { t: 14, b: 3.7, n: 15, rise: 94 }); archHole(tr, W - 172, yb, 100, yb, () => 0, { t: 14, b: 3.7, n: 15, rise: 94 });
  for (let y = 0; y < yb + 1; y++) for (let x = 0; x < W; x++) { if (x <= lc(y) && (tl.get(x, y) >>> 24)) T.px(x, y, tl.get(x, y)); if (x >= rc(y) && (tr.get(x, y) >>> 24)) T.px(x, y, tr.get(x, y)); }
  // impost courses on the piers and the channel's stone trough above, cut ragged at the gap
  for (const [x0, x1] of [[0, 84], [W - 84, W]]) for (let y = yb; y < yb + 10; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(St, y === yb ? 5.6 : y < yb + 4 ? 4.4 : y > yb + 7 ? 1.6 : 3.4));
  const lEnd = 190, rEnd = W - 190; stoneR(T, 0, 22, lEnd, 54, 3.0, { seed: 8, bh: 8 }); stoneR(T, rEnd, 22, W, 54, 3.1, { seed: 9, bh: 8 });
  for (let x = 0; x < W; x++) for (let y = 14; y < 22; y++) if (x < lEnd || x >= rEnd) T.px(x, y, at(St, y === 14 ? 5.6 : y < 18 ? 4.4 : y > 19 ? 1.6 : 3.6));
  for (let y = 14; y < 54; y++) { const cut = Math.round(hash(Math.floor(y / 5), 6, 3) * 18); for (let x = lEnd - 18 + cut; x < lEnd; x++) T.px(x, y, 0); for (let x = rEnd; x < rEnd + 18 - cut; x++) T.px(x, y, 0); }
  // spandrel infill between the ring and the channel on each pier
  for (const [x0, x1] of [[0, 150], [W - 150, W]]) for (let y = 54; y < yb; y++) for (let x = x0; x < x1; x++) { if (T.get(x, y) >>> 24) continue; const dx = x + 0.5 - (x0 === 0 ? 172 : W - 172), dy = y + 0.5 - yb; if (Math.hypot(dx / 1.0, dy * 100 / 94) < 114) continue; const cut = x0 === 0 ? x > 140 + Math.round(hash(Math.floor(y / 6), 2, 5) * 22) : x < W - 140 - Math.round(hash(Math.floor(y / 6), 3, 5) * 22); if (cut) continue; T.px(x, y, at(St, 3 + ((y - 54) % 12 === 0 ? 1.4 : (y - 54) % 12 === 11 ? -1.4 : 0))); }
  // fallen voussoirs in the shallows: wedge blocks tumbled, one on its side
  for (const [x, y, w, h, b] of [[170, F - 40, 28, 22, 3.4], [206, F - 34, 24, 18, 3.8], [240, F - 44, 30, 24, 3.2], [196, F - 54, 22, 16, 3.6], [150, F - 30, 22, 14, 3.0], [262, F - 32, 26, 16, 3.4]]) { T.poly([[x, y + h], [x + 3, y], [x + w - 2, y + 1], [x + w, y + h]], (px, py) => at(St, b + (py < y + 3 ? 1.4 : px > x + w - 5 ? 0.8 : py > y + h - 3 ? -1.2 : 0))); }
  waterR(T, 130, F - 22, 290, F + 1, { seed: 22 });
  moss(T, 0, 14, W, F - 30, { th: 0.72, seed: 7 }); lime(T, 0, 14, W, F - 30, { th: 0.84 }); tide(T, 0, 72, F - 52, F - 30, { weed: true }); tide(T, W - 72, W, F - 52, F - 30, { weed: true });
  return fin(T); }

// a capstan (184 x 130): a stone footing, a barrel drum with whelps and a cap, two bars shipped through its head, rope coiled on the drum, a pawl ring at the foot
function capstan() {
  const W = 184, H = 156, F = H - 1, T = new Ob(W, H), cx = 92;
  stoneR(T, 20, F - 38, 164, H, 3.1, { seed: 14 }); slab(T, 40, F - 46, 144, F - 38, 4);
  // the barrel: waisted drum of staves with iron hoops; the rope wound round its middle
  for (let y = 30; y < F - 46; y++) { const t = (y - 30) / (F - 76), hw = Math.round(24 - Math.sin(t * Math.PI) * 5 + (t < 0.1 ? -4 : 0)); for (let i = -hw; i <= hw; i++) { const u = (i + hw) / (2 * hw); T.px(cx + i, y, at(Wd, 2.6 + (u < 0.15 ? -1.4 : u < 0.4 ? -0.4 : u < 0.62 ? 0.3 : u < 0.85 ? 0.9 : 1.6) + (hash(i, y >> 3, 4) < 0.1 ? -0.5 : 0))); } }
  for (const y of [36, F - 58]) band(T, cx - 26, y, cx + 27, y + 4, Ir, 2.6);
  for (let k = 0; k < 7; k++) { const y = 56 + k * 5; for (let i = -22 + Math.abs(k - 3) * 1; i <= 22 - Math.abs(k - 3); i++) T.px(cx + i, y, at(E.bark, 3.6 + (i > 6 ? 0.6 : 0) + (i % 4 === 0 ? -0.5 : 0))); for (let i = -22; i <= 22; i++) if (T.get(cx + i, y + 1) && hash(i, k, 3) < 0.6) T.px(cx + i, y + 1, at(E.bark, 2)); }
  // the head: a cap with square holes, two bars through them, one pointing each way
  for (let y = 18; y < 32; y++) for (let x = cx - 28; x < cx + 28; x++) T.px(x, y, at(Wd, y === 18 ? 4.4 : y > 29 ? 1 : 2.6 + (x > cx + 16 ? 1 : x < cx - 18 ? -0.8 : 0)));
  timber(T, 0, 22, W, 28, 2.4, true); for (const x of [0, W - 8]) band(T, x, 22, x + 8, 28, Ir, 2.8); for (const x of [cx - 20, cx + 14]) { T.rect(x, 18, 6, 12, at(Ir, 3)); }
  // a short rope trailing from the drum to the right
  for (let j = 0; j < 70; j++) { const x = cx + 22 + j, y = 66 + Math.round(Math.sin(j * 0.09) * 3) + Math.round(j * j * 0.004); T.px(x, y, at(E.bark, 3.6)); T.px(x, y + 1, at(E.bark, 2.4)); T.px(x, y + 2, at(E.bark, 1.6)); }
  // pawl ring: a toothed iron ring at the foot of the drum with a pawl
  for (let x = cx - 30; x < cx + 30; x++) { T.px(x, F - 48, at(Ir, 4.6)); T.px(x, F - 47, at(Ir, 3)); if (x % 6 === 0) { T.px(x, F - 49, at(Ir, 4)); T.px(x + 1, F - 49, at(Ir, 3)); } } lineT(T, cx + 36, F - 62, cx + 24, F - 49, 3, Ir, 3.4);
  moss(T, 20, F - 38, 164, H, { th: 0.7, seed: 3 }); rust(T, cx - 28, 30, cx + 28, F - 46, 0.9, 3); tide(T, 20, 164, F - 6, F, { weed: false });
  return fin(T); }

export const D = [
  { k: 'sunken_gate', title: 'Sunken gate leaf tipped in the silt', paint: sunkenGate },
  { k: 'tide_gauge', title: 'Tide gauge staff on a stone post', paint: tideGauge },
  { k: 'lead_pipe_stack', title: 'Stack of lead and iron pipes on bearers', paint: pipeStack },
  { k: 'moss_boulder', title: 'Moss-covered fallen boulder', paint: mossBoulder },
  { k: 'broken_span', title: 'Broken aqueduct span with fallen voussoirs', paint: brokenSpan },
  { k: 'capstan', title: 'Capstan with bars and rope on a footing', paint: capstan },
];
