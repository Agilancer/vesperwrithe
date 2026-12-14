// Aqueduct bgobj, batch C: mill-race chute, standpipe tower, mooring quay, eel racks, free arch with threads, lime stalagmites, barnacled column, lantern post.
import { basin, Ob, fin, stoneR, plankR, waterR, rack, chainT, wheelR, weedUp, at, hash, vn, lit, moss, lime, weep, tide, archHole, thread, band, bolt, rust, timber, cylV, cylH, slab, lineT, ringT, flangeH, flangeV, shade, St, Dp, Ic, Mi, Mb, Cl, Gr, Lf, Wx, Ir, Wd, Bk, Bz, Vd, Fl, Ea, E } from './_bgobj_kit.mjs';

// a mill-race chute (300 x 196): a plank launder falling in a slope on oak trestles from a sluice head at the left, its lip throwing the water out in a clean thread into a stone-paved pool
function chute() {
  const W = 300, H = 196, F = H - 1, T = new Ob(W, H), y0 = 62, y1 = 118, x0 = 52, x1 = 232;
  stoneR(T, 0, 40, 52, H, 3.2, { seed: 7 });                                        // the head: a stone abutment with the sluice board
  slab(T, 0, 30, 54, 40, 4.4); plankR(T, 10, 4, 40, 40, 2.2, { pw: 6 }); rack(T, 24, 0, 6, 1); band(T, 8, 16, 42, 20, Ir, 2.6);
  waterR(T, 0, 24, 40, 30, { seed: 3 });
  // trestles: pairs of legs under the launder, tied by sills and braced
  const hy = (x) => Math.round(y0 + (y1 - y0) * (x - x0) / (x1 - x0));
  for (const x of [72, 120, 168, 216]) { const top = hy(x) + 8; timber(T, x - 12, top, x - 5, F - 18, 2.2); timber(T, x + 5, top, x + 12, F - 18, 2.8); timber(T, x - 14, top - 2, x + 14, top + 5, 2.6, true); lineT(T, x - 10, top + 8, x + 10, F - 30, 3, Wd, 2.4); lineT(T, x + 10, top + 8, x - 10, F - 30, 3, Wd, 2.8); timber(T, x - 16, F - 26, x + 16, F - 18, 2, true); }
  // the launder itself, drawn as a sloping box: side board, a lit top rail and the water along its top
  lineT(T, x0, y0 + 6, x1, y1 + 6, 16, Wd, 2.3, { grain: 1 }); lineT(T, x0, y0 - 2, x1, y1 - 2, 3, Wd, 4); lineT(T, x0, y0 - 5, x1, y1 - 5, 2, Ic, 4.4); lineT(T, x0, y0 + 13, x1, y1 + 13, 2, Wd, 0.8);
  for (let x = x0 + 18; x < x1; x += 40) { band(T, x, hy(x) - 2, x + 5, hy(x) + 16, Ir, 2.6); bolt(T, x + 1, hy(x) + 6); }
  // the lip: the launder ends in a stone sill; the thread leaves it in an arc and lands on the paving
  slab(T, x1, y1 + 2, x1 + 14, y1 + 16, 3.4); thread(T, x1 + 14, y1 + 6, F - 22, { w: 4, foam: 10, foot: true, seed: 6 }); thread(T, x1 + 22, y1 + 6, F - 22, { w: 2, foam: 2, foot: false, seed: 7 });
  stoneR(T, 236, F - 22, W, H, 3.0, { seed: 12 }); waterR(T, 236, F - 22, W, F - 12, { seed: 9 }); for (let x = 236; x < W; x++) T.px(x, F - 22, at(Ic, 5.4));
  rust(T, 0, 0, W, F, 0.9, 3); moss(T, 0, 40, 52, H, { th: 0.72, seed: 3 }); moss(T, 236, F - 22, W, H, { th: 0.7, seed: 5 }); tide(T, 0, 52, F - 22, F, { weed: false });
  return fin(T); }

// a standpipe tower (120 x 252): a round stone shaft, an iron riser up its face, an overflow spout at the cap, a cone of lead above, a ladder and a gate valve at the foot
function standpipeTower() {
  const W = 120, H = 252, F = H - 1, T = new Ob(W, H), cx = 56;
  cylV(T, cx - 32, 46, cx + 32, H - 12, St, 3.2, { joints: 12 });
  for (let y = 46; y < H - 12; y += 12) for (let x = cx - 32; x < cx + 32; x += 1) { const u = (x - (cx - 32)) / 64; if (hash(Math.floor((x + y * 3) / 14), y, 4) < 0.1 && y % 12 > 1) T.px(x, y + 2, at(St, 3.2 + (u < 0.2 ? -1.4 : u > 0.7 ? 0.8 : 0))); }
  for (let y = H - 12; y < H; y++) for (let x = cx - 38; x < cx + 38; x++) T.px(x, y, at(St, y === H - 12 ? 5.2 : 3 + (x > cx + 20 ? 0.8 : x < cx - 24 ? -0.8 : 0)));
  // the cap: a corbelled gallery, then a lead cone
  for (let y = 36; y < 46; y++) for (let x = cx - 40; x < cx + 40; x++) T.px(x, y, at(St, y === 36 ? 5.4 : y > 42 ? 1.6 : 3.6 + (x > cx + 26 ? 0.8 : x < cx - 26 ? -0.8 : 0)));
  for (let y = 4; y < 36; y++) { const hw = Math.round(34 * (y - 4) / 32); for (let x = cx - hw; x <= cx + hw; x++) { const u = (x - (cx - hw)) / Math.max(1, hw * 2); T.px(x, y, at(Ir, 2.6 + (u < 0.15 ? -1 : u > 0.7 ? 1.4 : 0.2) + (y % 6 === 0 ? -0.6 : 0))); } }
  lineT(T, cx, 4, cx, -0, 2, Ir, 3.6); ringT(T, cx, 5, 0, 3, Ir, 4.4);
  // arrow-slit windows and a louvre
  for (const y of [82, 124, 166]) { for (let j = 0; j < 20; j++) for (let i = -2; i <= 2; i++) T.px(cx - 8 + i, y + j, at(Dp, 0.3)); for (let j = 0; j < 3; j++) T.px(cx - 6, y + j, at(St, 4.6)); }
  // iron riser up the right side with flanges, ending in a gooseneck spout over the gallery; a thread from the spout
  const rx = cx + 38; cylV(T, rx, 28, rx + 8, F - 20, Ir, 3, {}); for (let y = 40; y < F - 20; y += 32) flangeH(T, y, rx - 2, rx + 10);
  for (let j = 0; j < 12; j++) { const a = j / 11 * Math.PI; T.rect(Math.round(rx + 4 + Math.sin(a) * 6), 22 - Math.round((1 - Math.cos(a)) * 5), 4, 3, at(Ir, 3.6)); }
  thread(T, rx + 12, 30, F - 14, { w: 2, foam: 4, foot: true, seed: 4 });
  rust(T, rx, 28, rx + 8, F - 20, 0.7, 6);
  // a rung ladder on the left of the shaft, staples driven in the stone
  for (let y = 60; y < H - 14; y += 12) { for (let x = cx - 40; x < cx - 30; x++) T.px(x, y, at(Ir, 3.6)); T.px(cx - 40, y + 1, at(Ir, 1.6)); }
  // gate valve at the foot: a verdigris body and a handwheel
  slab(T, cx + 22, F - 36, cx + 38, F - 14, 2, Vd); ringT(T, cx + 30, F - 44, 0, 8, Ir, 3.2); ringT(T, cx + 30, F - 44, 5, 8, Ir, 3.6); lineT(T, cx + 22, F - 44, cx + 38, F - 44, 1, Ir, 3);
  moss(T, cx - 32, 46, cx + 32, H, { th: 0.72, seed: 6 }); lime(T, cx - 32, 46, cx + 32, H, { th: 0.85 }); tide(T, cx - 32, cx + 32, F - 36, F - 12, { weed: true });
  waterR(T, 0, F - 8, W, F + 1, { seed: 5 });
  return fin(T); }

// a quay wall with a row of bollards (336 x 118): iron bollards on the coping, a sagging mooring chain between them, rope coils, rings low in the wall, the water at its foot
function bollardQuay() {
  const W = 336, H = 142, F = H - 1, T = new Ob(W, H);
  stoneR(T, 0, 46, W, F - 12, 3.1, { seed: 61, bh: 12, bw: 28 }); for (let x = 0; x < W; x++) for (let y = 36; y < 46; y++) T.px(x, y, at(St, y === 36 ? 5.4 : y < 40 ? 4.4 : y > 43 ? 1.6 : 3.6 + (x % 56 === 0 ? -1 : 0)));
  const xs = [34, 112, 190, 268];
  for (const x of xs) { // bollard: a flared iron body with a rounded cap, bolted to the coping
    for (let y = 8; y < 36; y++) { const t = (y - 8) / 28, hw = Math.round(7 + (t < 0.35 ? Math.sin(t / 0.35 * 1.5) * 2 : 0) - (t > 0.35 && t < 0.6 ? 1.5 : 0) + (t > 0.8 ? 3 : 0)); for (let i = -hw; i <= hw; i++) T.px(x + i, y, at(Ir, 2.6 + (i > hw * 0.4 ? 1.6 : i < -hw * 0.5 ? -1 : 0.2))); }
    for (let i = -9; i <= 9; i++) { T.px(x + i, 8, at(Ir, 4.6)); T.px(x + i, 9, at(Ir, 3.8)); } for (let i = -11; i <= 11; i += 22) { bolt(T, x + i, 33); } rust(T, x - 10, 8, x + 10, 36, 0.72, x); }
  // chain looped between the bollards
  for (let k = 0; k < 3; k++) { const xa = xs[k] + 6, xb = xs[k + 1] - 6, sag = 14; let pxo = xa, pyo = 14; for (let i = 1; i <= 24; i++) { const t = i / 24, x = Math.round(xa + (xb - xa) * t), y = Math.round(14 + sag * 4 * t * (1 - t)); if (i % 2) { lineT(T, pxo, pyo, x, y, 2, Ir, 3.4); } else { T.px(x, y, at(Ir, 4.4)); T.px(x, y + 1, at(Ir, 1.6)); } pxo = x; pyo = y; } }
  // a rope coil lying on the coping beside the second bollard and a hawser trailing into the water
  for (let r = 0; r < 3; r++) for (let x = 130; x < 160; x++) { const e = Math.abs(x - 145) / 15; if (e < 1 - r * 0.0) T.px(x, 33 - r * 3 - Math.round(e * 1.5), at(E.bark, 3.6 + (x > 148 ? 0.6 : -0.4) + (x % 4 === 0 ? -0.5 : 0))); }
  for (let j = 0; j < 80; j++) { const x = 160 + Math.round(Math.sin(j * 0.1) * 3) + Math.round(j * 0.05), y = 34 + j; T.px(x, y, at(E.bark, 3.4)); T.px(x + 1, y, at(E.bark, 2.4)); }
  for (const x of [72, 150, 232, 308]) { ringT(T, x, 70, 3, 7, Ir, 3.2); T.rect(x - 3, 62, 6, 4, at(Ir, 3.4)); }
  moss(T, 0, 36, W, F, { th: 0.74, seed: 4 }); lime(T, 0, 36, W, F - 14, { th: 0.85 }); tide(T, 0, W, F - 34, F - 12, { weed: true }); waterR(T, 0, F - 12, W, F + 1, { seed: 8 });
  for (let k = 0; k < 8; k++) weep(T, 18 + k * 42, 50, 90);
  return fin(T); }

// wicker eel traps hung to dry (276 x 156): three oak A-frames carry two poles, each pole hung with funnel pots on cords, a net over the lower one
function eelRacks() {
  const W = 276, H = 156, F = H - 1, T = new Ob(W, H);
  stoneR(T, 8, F - 12, W - 8, H, 3.0, { seed: 71, bh: 12 });
  for (const cx of [40, 138, 236]) { lineT(T, cx - 28, F - 12, cx - 3, 18, 8, Wd, 2.2, { grain: 1 }); lineT(T, cx + 28, F - 12, cx + 3, 18, 8, Wd, 2.8, { grain: 1 }); timber(T, cx - 8, 12, cx + 8, 24, 2.6, true); ringT(T, cx, 18, 0, 3, Ir, 3.8); }
  for (const y of [18, 70]) { const h = 6; for (let j = 0; j < h; j++) for (let x = 12; x < W - 12; x++) T.px(x, y + j - 3, at(Wd, j === 0 ? 4 : j === h - 1 ? 1.4 : 2.6 + (hash(x >> 3, y, 3) < 0.15 ? -0.6 : 0))); }
  // the pots: a wicker funnel with hoops, a narrow neck at the top where the cord ties it, a wide mouth below
  const pot = (x, y, L, sd) => { for (let j = 0; j < L; j++) { const t = j / L, hw = Math.round(2 + (t < 0.2 ? t * 20 : 4 + Math.min(t - 0.2, 0.6) * 10 - (t > 0.8 ? (t - 0.8) * 30 : 0))); for (let i = -hw; i <= hw; i++) { const u = i / Math.max(1, hw); let c = 2.6 + (u > 0.4 ? 1.2 : u < -0.5 ? -1.2 : 0); if (j % 7 === 0) c -= 1.2; else if ((i + j) % 3 === 0 && j % 7 > 1) c -= 0.5; T.px(x + i, y + j, at(Wd, c)); } } for (let i = -5; i <= 5; i++) T.px(x + i, y + L - 1, at(Wd, 0.8)); lineT(T, x, y - 6, x, y + 2, 1, E.bark, 3.4); };
  for (let k = 0; k < 6; k++) pot(26 + k * 46, 21, 34 - (k % 2) * 4, k); for (let k = 0; k < 5; k++) pot(52 + k * 46, 73, 38, k + 7);
  // net draped over the lower pole: sagging rows of cord with knots
  for (let j = 0; j < 40; j++) for (let x = 12; x < W - 12; x++) { const sag = Math.round(Math.sin((x - 12) / (W - 24) * Math.PI * 6) * 3); if ((x + j * 2) % 6 < 1 || (x - j * 2) % 6 < 1) if (j > 2 + Math.abs(sag)) T.px(x, 70 + j + sag, at(E.bark, 2.4 + (x % 12 === 0 ? 1 : 0))); }
  // floats along the pole
  for (let x = 20; x < W - 20; x += 36) { T.rect(x, 62, 6, 8, at(Wx, 0.5)); T.rect(x + 5, 62, 1, 8, at(Wx, 1.4)); T.rect(x, 62, 6, 1, at(Wx, 1)); }
  moss(T, 8, F - 12, W - 8, H, { th: 0.7, seed: 7 }); tide(T, 8, W - 8, F - 8, F, { weed: false });
  return fin(T); }

// a free-standing arch with three falling threads (268 x 252): two piers, a ring with a keystone, three lead spouts, a basin below
function archThreads() {
  const W = 268, H = 252, F = H - 1, T = new Ob(W, H), cx = 134, hw = 60, yb = 110;
  waterR(T, 8, F - 44, W - 8, F + 1, { seed: 33 });
  // wing walls and piers
  stoneR(T, 4, yb - 10, cx - hw - 14, F - 44, 3.0, { seed: 5, bh: 12 }); stoneR(T, cx + hw + 14, yb - 10, W - 4, F - 44, 3.3, { seed: 6, bh: 12 });
  archHole(T, cx, yb, hw, F - 44, (x, y) => 0, { t: 14, b: 3.7, n: 13, key: true });
  // spandrels filled above the ring up to a coping
  for (let y = 22; y < yb - 10; y++) for (let x = cx - hw - 14; x <= cx + hw + 14; x++) { if (T.get(x, y) >>> 24) continue; const dx = x + 0.5 - cx, dy = y + 0.5 - yb; if (Math.hypot(dx, dy) < hw + 14) continue; T.px(x, y, at(St, 3.0 + ((y - 22) % 12 === 0 ? 1.4 : (y - 22) % 12 === 11 ? -1.4 : 0) + (x > cx ? 0.3 : -0.2))); }
  for (let x = cx - hw - 20; x < cx + hw + 20; x++) for (let y = 14; y < 22; y++) T.px(x, y, at(St, y === 14 ? 5.6 : y < 18 ? 4.4 : y > 19 ? 1.6 : 3.6));
  // three spouts under the keystone area, a clear gap at the right
  const xs = [cx - 36, cx - 14, cx + 20];
  for (const x of xs) { for (let j = 0; j < 8; j++) for (let i = -5; i <= 5; i++) if (Math.abs(i) <= 5 - (j > 5 ? 1 : 0)) T.px(x + i, yb - 56 + j, at(Ir, j === 0 ? 4.6 : j > 5 ? 1.8 : 3 + (i > 1 ? 0.8 : 0))); }
  for (let i = 0; i < 3; i++) { const x = xs[i]; thread(T, x - 1, yb - 48, F - 46, { w: 3, foam: 8, foot: true, seed: i + 11 });
    for (let q = 0; q < 7; q++) { const y = F - 38 + q * 5, w = 8 - Math.floor(q / 2); if (y > F - 2) break; for (let j = 0; j < 2; j++) for (let u = -w; u <= w; u++) if (!(q % 2 && Math.abs(u) > w - 2)) T.px(x + 1 + u, y + j, at(Ic, q < 2 ? 5 : q < 4 ? 4 : 3.2)); } }
  moss(T, 4, 14, W - 4, F - 44, { th: 0.72, seed: 3 }); lime(T, 4, 14, W - 4, F - 44, { th: 0.84 }); tide(T, 4, cx - hw - 14, F - 70, F - 44, { weed: true }); tide(T, cx + hw + 14, W - 4, F - 70, F - 44, { weed: true });
  for (let k = 0; k < 5; k++) weep(T, 12 + k * 6, yb, F - 80);
  return fin(T); }

// a profile helper: stacked rows of varying half-width, shaded across by the light from the right
const LM = [St[2], St[4], Wx[0], Wx[1], Wx[2]];
function cone(T, cx, yb, h, w0, w1, b, o = {}) { for (let j = 0; j < h; j++) { const t = j / (h - 1), hw = Math.max(1, Math.round((w0 + (w1 - w0) * t ** 0.8) * (o.ridge && j % o.ridge < 2 ? 0.88 : 1))); for (let i = -hw; i <= hw; i++) { const u = (i + hw) / Math.max(1, 2 * hw); T.px(cx + i, yb - j, at(LM, b + (u < 0.15 ? -1.4 : u < 0.35 ? -0.4 : u < 0.62 ? 0.4 : u < 0.85 ? 1 : 1.6) + (o.ridge && j % o.ridge < 2 ? -0.8 : 0))); } } }
// lime flowstone (150 x 128): a lumpy mound of travertine with a fat stalagmite leaning out of it, two stubs, a scalloped skirt and a still puddle with ring ripples
function limeStalagmite() {
  const W = 150, H = 128, F = H - 1, T = new Ob(W, H);
  // irregular body: half-width from layered noise, tone banded by the light from the right
  const body = (cx, yb, h, w0, w1, lean, sd, b) => { for (let j = 0; j < h; j++) { const t = j / (h - 1), n = vn(j, sd, 9, sd) - 0.5, hw = Math.max(1, Math.round(w0 + (w1 - w0) * t ** 0.75 + n * 9 * (1 - t * 0.5))), c = Math.round(cx + lean * t * t + (vn(j, sd + 3, 14, sd) - 0.5) * 6);
    for (let i = -hw; i <= hw; i++) { const u = (i + hw) / Math.max(1, 2 * hw); let tn = b + (u < 0.14 ? -1.4 : u < 0.34 ? -0.4 : u < 0.6 ? 0.4 : u < 0.84 ? 1 : 1.6); if (vn(c + i, yb - j, 5, sd + 7) > 0.74) tn -= 0.9; if (j % 17 < 2 && j > 6) tn -= 0.7; T.px(c + i, yb - j, at(LM, tn)); } } };
  body(46, F - 8, 56, 34, 10, -6, 2, 2.2); body(92, F - 8, 120, 24, 3, 8, 4, 2.4); body(122, F - 6, 38, 12, 3, 4, 6, 2.2);
  // flowstone skirt: scalloped, with drip lines
  for (let x = 6; x < 144; x++) { const e = Math.round(Math.abs(Math.sin(x * 0.28 + vn(x, 1, 20, 3) * 3)) * 4); for (let y = F - 16; y < F - 6 + e; y++) { const c = T.get(x, y); if (!(c >>> 24) || St.includes(c)) T.px(x, y, at(LM, 2.4 + (x > 110 ? 1.2 : x < 40 ? -0.6 : 0.4) + (y > F - 9 ? -0.6 : 0))); } }
  T.px(92, F - 122, at(Ic, 5)); T.px(92, F - 121, at(Ic, 3));
  waterR(T, 0, F - 6, W, F + 1, { seed: 41 }); for (const r of [20, 34]) for (let i = -r; i <= r; i++) if (Math.abs(i) > r - 3) T.px(92 + i, F - 4, at(Ic, 5));
  moss(T, 4, F - 40, W - 4, H, { th: 0.82, seed: 7, min: 2 });
  return fin(T); }

// a barnacled column (116 x 248): a fluted stone shaft standing in the channel, crusted with barnacles below a tide line, weed on its foot, a cracked capital
function barnacledColumn() {
  const W = 116, H = 248, F = H - 1, T = new Ob(W, H), cx = 58;
  cylV(T, cx - 22, 34, cx + 22, F - 10, St, 3.4, { joints: 0 });
  for (let x = cx - 22; x < cx + 22; x += 7) for (let y = 34; y < F - 10; y++) if (hash(x, y >> 3, 2) < 0.9) { const u = (x - cx + 22) / 44; if (u > 0.1 && u < 0.9 && (x - cx + 22) % 7 === 0) T.px(x, y, at(St, 2.2 + u * 1.5)); }
  for (const y of [78, 122, 166]) for (let x = cx - 22; x < cx + 22; x++) { T.px(x, y, at(St, 1.6)); T.px(x, y + 1, at(St, 4.8)); }
  // base and capital
  for (let y = F - 10; y < H; y++) for (let x = cx - 30; x < cx + 30; x++) T.px(x, y, at(St, y === F - 10 ? 5.2 : 3 + (x > cx + 16 ? 0.8 : x < cx - 20 ? -0.8 : 0)));
  for (let y = 14; y < 34; y++) { const w = 22 + (34 - y) * 0.8; for (let x = Math.round(cx - w); x < cx + w; x++) T.px(x, y, at(St, y === 14 ? 5.4 : y > 30 ? 1.6 : 3.6 + (x > cx + w * 0.6 ? 0.8 : x < cx - w * 0.6 ? -0.8 : 0))); }
  for (let j = 0; j < 20; j++) T.px(cx - 4 + Math.round(Math.sin(j * 0.7) * 2) + j % 3, 14 + j, at(St, 0.8));    // the crack
  // barnacle clusters: little pale cones with a dark mouth, below the tide line at y = 120
  for (let k = 0; k < 62; k++) { const x = cx - 20 + Math.floor(hash(k, 1, 6) * 40), y = 124 + Math.floor(hash(k, 2, 6) * 108); if (!(St.includes(T.get(x, y)))) continue; const r = 2 + (k % 3 === 0 ? 1 : 0); for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) if (i * i + j * j <= r * r + 1) T.px(x + i, y + j, at(Wx, 0.1 + (i > 0 && j < 1 ? 1 : i < 0 ? -0.3 : 0.1))); T.px(x, y, at(Dp, 0.8)); }
  T.map(cx - 22, 118, cx + 22, F - 10, (c, x, y) => (St.includes(c) ? lit(c, -1) : c));
  tide(T, cx - 22, cx + 22, 112, 126, { weed: true }); for (let k = 0; k < 6; k++) weedUp(T, cx - 28 + k * 11, F - 8, 14 + (k % 3) * 8, k);
  moss(T, cx - 22, 34, cx + 22, 112, { th: 0.78, seed: 4 }); waterR(T, 0, F - 8, W, F + 1, { seed: 6 });
  return fin(T); }

// a lantern post (112 x 218): a stone footing, a tapering iron post with scrolls, a hooked arm and a cage lantern with a small flame inside its panes
function lanternPost() {
  const W = 112, H = 218, F = H - 1, T = new Ob(W, H), cx = 40;
  stoneR(T, cx - 22, F - 26, cx + 22, H, 3.2, { seed: 81 }); slab(T, cx - 18, F - 34, cx + 18, F - 26, 4);
  for (let y = 48; y < F - 34; y++) { const w = 3 + Math.round((y - 48) / (F - 82) * 3); for (let i = -w; i <= w; i++) T.px(cx + i, y, at(Ir, 2.6 + (i > w * 0.3 ? 1.4 : i < -w * 0.5 ? -0.8 : 0.2))); }
  for (const y of [90, 130, F - 40]) { for (let i = -7; i <= 7; i++) { T.px(cx + i, y, at(Ir, 4)); T.px(cx + i, y + 1, at(Ir, 3)); T.px(cx + i, y + 2, at(Ir, 1.6)); } }
  for (const s of [-1, 1]) { ringT(T, cx + s * 11, F - 52, 4, 7, Ir, 3.2); lineT(T, cx + s * 4, F - 44, cx + s * 9, F - 50, 3, Ir, 3.4); }
  lineT(T, cx, 56, cx + 10, 36, 4, Ir, 3.2); lineT(T, cx + 10, 36, cx + 30, 28, 4, Ir, 3.4); lineT(T, cx + 30, 28, cx + 46, 30, 3, Ir, 3.6); ringT(T, cx + 20, 46, 0, 8, Ir, 3, { a0: -Math.PI, a1: 0 }); ringT(T, cx + 20, 46, 6, 8, Ir, 3.4);
  // lantern: top cap, four posts, panes, foot; flame inside
  const lx = cx + 46; for (let y = 30; y < 38; y++) { const hw = 3 + (y - 30) * 1.2; for (let i = -Math.round(hw); i <= Math.round(hw); i++) T.px(lx + i, y, at(Ir, y === 30 ? 4.6 : 3 + (i > 4 ? 1 : 0))); }
  for (let y = 38; y < 66; y++) for (let i = -10; i <= 10; i++) { const edge = Math.abs(i) >= 9 || i === 0; T.px(lx + i, y, edge ? at(Ir, i > 4 ? 4 : 2.6) : at(E.glass, 1 + (i > 3 ? 0.8 : 0) + (y > 60 ? -0.4 : 0))); }
  for (let y = 66; y < 72; y++) for (let i = -9; i <= 9; i++) T.px(lx + i, y, at(Ir, y === 66 ? 4 : 2.2));
  for (let j = 0; j < 14; j++) { const hw = Math.max(0, Math.round(3 - j * 0.22)); for (let i = -hw; i <= hw; i++) T.px(lx - 4 + i, 62 - j, at(Fl, j < 4 ? 2 : j < 9 ? 3 : 4)); }
  for (let i = -3; i <= 3; i++) T.px(lx - 4 + i, 63, at(Ir, 2.6));
  rust(T, cx - 8, 36, cx + 8, F - 34, 0.78, 4); moss(T, cx - 22, F - 34, cx + 22, H, { th: 0.7, seed: 6 }); tide(T, cx - 22, cx + 22, F - 12, F, { weed: false });
  return fin(T); }

export const C = [
  { k: 'millrace_chute', title: 'Mill-race chute on oak trestles', paint: chute },
  { k: 'standpipe_tower', title: 'Round standpipe tower with iron riser', paint: standpipeTower },
  { k: 'bollard_quay', title: 'Quay wall with a row of bollards and chain', paint: bollardQuay },
  { k: 'eel_racks', title: 'Eel-trap racks with pots and net', paint: eelRacks },
  { k: 'arch_threads', title: 'Free arch with three falling threads', paint: archThreads },
  { k: 'lime_stalagmite', title: 'Lime stalagmites with a drip', paint: limeStalagmite },
  { k: 'barnacled_column', title: 'Barnacled column in the channel', paint: barnacledColumn },
  { k: 'lantern_post', title: 'Iron lantern post on a stone footing', paint: lanternPost },
];
