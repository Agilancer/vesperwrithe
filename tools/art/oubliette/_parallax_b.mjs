// Oubliette parallax, part B: opaque walls (charnel niches, seeping rock, pillar hall, stairwells, guardroom, tally wall, hatches, sump, tiers).
import { Tx, W, hash, at, cl, lit, Dp, St, Wd, Ir, Gr, Mi, Ea, Hl, Fl, Wt, Gl, Bn, Rs, Lt, Rg, Pl, glow, shaftOn, shade, sink, masonry, strata, moss, streak, strap, bolt, post, beam, oak, chain, chainF, swag, hoop, bar, lantern, torch, ladder, water, skull, bone, archRing, pier, pn, damp } from './_parallax_kit.mjs';

export function boneNiches() { const T = new Tx(208), FL = 192;
  masonry(T, 0, 0, W, FL, Dp, 2, { bh: 8, seed: 61, wmin: 14, wmax: 26 });
  for (let x = 0; x < W; x++) { for (let y = 14; y < 24; y++) T.px(x, y, at(St, y === 14 ? 3.4 : y < 22 ? 2 : 1)); }
  for (let x = 4; x < W; x += 10) skull(T, x, 15, 0, 0.6 + (hash(x, 1, 5) < 0.3 ? 0.6 : 0));
  for (let k = 0; k < 8; k++) { const bx = k * 64, cx = bx + 32, hw = 21 + (k % 3);
    archRing(T, cx, 76, hw, 22, 6, { R: St, base: 2.3, n: 7, legs: FL - 76, fill: (x, y) => { const j = Math.floor((y - 60) / 8), f = ((y - 60) % 8 + 8) % 8, r = j % 3; if (r === 1) { const xo = x - cx + 60 + k * 3 + j * 4, s = Math.floor(xo / 9), lx = xo % 9; return lx < 7 && f < 7 ? at(Bn, -0.5 + (lx > 4 ? 0.6 : 0) + (f < 2 ? 0.5 : 0)) : at(Dp, 0); } const s = Math.floor((x - cx + 80) / 4), lx = (x - cx + 80) % 4; return f > 5 ? at(Dp, 0.2) : lx < 3 ? at(Bn, -0.6 + (lx === 2 ? 0.8 : 0) + hash(s, j, k) * 0.5) : at(Dp, 0.2); } });
    pier(T, bx - 3, 26, FL, 6, St, 2.1, { seed: k });
    for (let y = 70; y < FL; y += 8) for (let i = 0; i < 4; i++) { if (r2(k, y, i) && (y - 60) % 24 === 8) { const e = cx - hw + 3 + i * 10; T.rect(e + 2, y + 2, 2, 3, at(Dp, 0)); T.rect(e + 6, y + 2, 2, 3, at(Dp, 0)); T.rect(e + 3, y + 4, 4, 1, at(Dp, 0)); } } }
  for (const x of [96, 352]) { const f = lantern(T, x, 120, { len: 16 }); glow(T, f[0], f[1], 40, 56, 3); }
  sink(T, 0, 60, 2); sink(T, 160, 208, 2, false); for (let x = 0; x < W; x++) { T.px(x, FL, at(St, 3.2)); for (let y = FL + 1; y < 208; y++) T.px(x, y, at(St, y < FL + 3 ? 1.8 : 1)); } return T; }
const r2 = (k, y, i) => hash(k * 7 + i, y, 3) < 0.55;

export function rockSeep() { const T = new Tx(224);
  strata(T, 0, 0, W, 224, St, 1.5, { seed: 71, band: 15, amp: 14, N: 9, cracks: 10 });
  for (let k = 0; k < 11; k++) { const x = 20 + k * 46 + ((k * 7) % 13), y0 = 24 + ((k * 37) % 70), len = 44 + (k % 4) * 22, w = 4 + (k % 3);   // slime and lime stains running down the face
    for (let j = 0; j < len; j++) { const ww = Math.max(2, w - Math.floor(j / 22)), xx = x + Math.round(Math.sin(j / 13 + k) * 1.5); for (let i = 0; i < ww; i++) { const c = T.get(xx + i, y0 + j); if (!(c >>> 24)) continue; if (j % 19 > 14) continue; T.px(xx + i, y0 + j, i === 0 ? lit(c, -1) : k % 2 && i === 1 ? at(Gr, 0.8 + (j < len / 2 ? 0.6 : 0)) : i === ww - 1 ? at(St, 3.4) : lit(c, -1)); } }
    if (k % 3 === 0) { const L = 22 + (k % 4) * 6; for (let j = 0; j < L; j++) { const hw = Math.round(5 * (1 - j / L)); for (let i = -hw; i <= hw; i++) T.px(x + 3 + i, y0 + len + j - 18, at(St, 2.2 + (i > 0 ? 1.6 : i < -hw * 0.5 ? -0.8 : 0.4))); } }   // flowstone lobe
    moss(T, x - 6, y0 + len - 3, 14, 6, 70 + k, { up: true }); }
  for (let k = 0; k < 24; k++) { const x = Math.floor(hash(k, 1, 77) * W), y = 20 + Math.floor(hash(k, 2, 77) * 150), L = 3 + (k % 4) * 2; for (let j = 0; j < L; j++) for (let i = 0; i < 3 - (j >> 1); i++) T.px(x + i, y + j, at(St, 3.4 - j * 0.3 - i * 0.4)); }   // drip stones under the ledges
  for (let k = 0; k < 5; k++) { const x = 40 + k * 100 + (k % 2) * 17; T.rect(x, 198, 30, 3, at(Wt, 1)); T.rect(x + 4, 198, 14, 1, at(Mi, 1.6)); T.rect(x + 6, 201, 18, 1, at(Wt, 2)); T.rect(x + 30, 190, 2, 2, at(Gr, 4)); T.rect(x + 33, 192, 2, 2, at(Gr, 3.4)); }
  for (let x = 0; x < W; x++) { const off = Math.round(pn(x, 12, 5) * 6); for (let y = 204 - off; y < 224; y++) T.px(x, y, at(Ea, y < 206 - off ? 3 : 1.4 + (hash(x >> 3, y >> 2, 4) < 0.2 ? 0.8 : 0))); }
  for (let x = 0; x < W; x++) for (let y = 198; y < 204; y++) if (T.get(x, y) === at(Ea, 3)) {}
  sink(T, 0, 50, 3); sink(T, 180, 224, 2, false); return T; }

export function pillarLamps() { const T = new Tx(240), FL = 224;
  masonry(T, 0, 0, W, FL, Dp, 1.5, { bh: 8, seed: 81, wmin: 14, wmax: 24, vary: 0 });
  for (let k = 0; k < 16; k++) { const cx = k * 32 + 16; archRing(T, cx, 118, 11, 12, 4, { R: Dp, base: 2, n: 5, legs: 96, fill: () => at(Dp, 0.1) }); }
  for (let k = 0; k < 4; k++) { const pc = k * 128, ac = pc + 64;
    archRing(T, ac, 76, 44, 40, 8, { R: St, base: 2.4, n: 10, fill: () => at(Dp, 0.3) });
    const w = 24 + (k % 2) * 4, x0 = pc - w / 2; for (let y = 76; y < FL; y++) for (let x = 0; x < w; x++) { const u = (x + 0.5) / w; T.px(x0 + x, y, at(St, 2.4 + (u < 0.18 ? -1 : u > 0.8 ? 1 : u > 0.5 ? 0.4 : 0) + ((y - 76) % 8 === 7 ? -1.4 : 0))); }
    T.rect(pc - 22, 68, 44, 9, at(St, 3.2)); T.rect(pc - 22, 68, 44, 1, at(St, 4.4)); T.rect(pc - 20, 77, 40, 3, at(St, 2)); T.rect(pc - 22, 76, 44, 1, at(Dp, 0.3)); T.rect(x0 - 4, FL - 10, w + 8, 10, at(St, 2)); T.rect(x0 - 4, FL - 10, w + 8, 1, at(St, 3.4)); for (let y = 110; y < 170; y += 28) hoop(T, pc, y, 3, 1, Ir, 2.4);
    const ly = [96, 120, 100, 112][k], lx = ac + (k % 2 ? 14 : -14); const f = lantern(T, lx, ly, { len: ly - 4 }); glow(T, f[0], f[1], 26, 30, 3, { under: true }); }
  sink(T, 0, 40, 3); sink(T, 190, 240, 2, false); for (let x = 0; x < W; x++) T.px(x, FL, at(St, 3)); for (let y = FL + 1; y < 240; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, 1)); return T; }

export function stairWells() { const T = new Tx(240), FL = 232;
  masonry(T, 0, 0, W, FL, Dp, 1.8, { bh: 8, seed: 91, wmin: 14, wmax: 26 });
  for (let y = FL; y < 240; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y === FL ? 3 : 1));
  const bay = (x0, flip, yt, door) => { const L = (x) => (flip ? x0 + 240 - x : x0 + x), n = 13, run = 12, rise = 7, xl = 40, xr = xl + n * run;
    const step = (xa, ya, dir) => { for (let i = 0; i < n; i++) { const x = xa + dir * i * run, y = ya + i * rise, xs = Math.min(L(x), L(x + dir * run)); T.rect(xs, y, run, 3, at(St, 3.6)); T.rect(xs, y, run, 1, at(St, 4.6)); T.rect(xs, y + 3, run, 4, at(St, 2.2)); T.rect(xs + (flip === (dir > 0) ? 0 : run - 1), y + 3, 1, 4, at(St, 1.2)); T.rect(xs, y + 7, run, 9, at(St, 1.5)); } };
    const y1 = yt + n * rise, y2 = y1 + n * rise;
    for (const [lx0, lx1] of [[0, 28], [212, 240]]) { const a = Math.min(L(lx0), L(lx1)), b = Math.max(L(lx0), L(lx1)); T.rect(a, 0, b - a, FL, at(Dp, 0)); }
    const pierW = (a, b) => { for (let y = 0; y < FL; y++) for (let x = a; x < b; x++) { const u = (x - a + 0.5) / (b - a); T.px(x, y, at(St, 2.3 + (u < 0.2 ? -1 : u > 0.8 ? 1 : 0) + (y % 8 === 7 ? -1.3 : 0))); } };
    pierW(Math.min(L(0), L(24)), Math.max(L(0), L(24))); pierW(Math.min(L(216), L(240)), Math.max(L(216), L(240)));
    step(xl, yt, 1); step(xr, y1, -1);
    const slab = (a, b, y) => { const xa = Math.min(L(a), L(b)), w = Math.abs(L(b) - L(a)); T.rect(xa, y, w, 4, at(St, 3.4)); T.rect(xa, y, w, 1, at(St, 4.6)); T.rect(xa, y + 4, w, 8, at(St, 1.8)); };
    slab(24, xl, yt); slab(xr, 216, y1); slab(24, xl, y2);
    const rail = (xa, ya, xb, yb) => { bar(T, L(xa), ya - 24, L(xb), yb - 24, 2, Ir, 2.8); for (let i = 0; i <= 5; i++) { const t = i / 5; T.rect(Math.round(L(xa + (xb - xa) * t)), Math.round(ya + (yb - ya) * t) - 24, 2, 24, at(Ir, 2.2)); } };
    rail(xl, yt, xr, y1); rail(xr, y1, xl, y2);
    T.rect(L(xr) - 1, y1 - 30, 4, 30, at(Wd, 2)); T.rect(L(xl) - 1, y2 - 30, 4, 30, at(Wd, 2));  // newel posts at the turns
    const dx = Math.min(L(0 + 4), L(0 + 4 + 0)); const da = L(26) + (flip ? 0 : 0);
    archRing(T, L(0) + (flip ? -10 : 10) + 4, yt, 0, 0, 0, {}); };
  bay(8, false, 52); bay(264, true, 44);
  for (const [x, y] of [[96, 70], [352, 150]]) { const f = lantern(T, x, y, { len: 10 }); glow(T, f[0], f[1], 26, 30, 3); }
  shaftOn(T, [[410, 40], [418, 40], [440, 120], [424, 120]], 3, { fall: (x, y) => 1 - (y - 40) / 90 });
  sink(T, 0, 36, 2); return T; }

export function guardRacks() { const T = new Tx(216), FL = 200;
  masonry(T, 0, 0, W, FL, St, 1.5, { bh: 8, seed: 101, wmin: 16, wmax: 30 }); shade(T, 0, 0, W, FL, 0);
  oak(T, 0, FL - 8, W, 216, 1.6, { pw: 16, seed: 3 });
  for (let k = 0; k < 4; k++) { const bx = k * 128;
    if (k === 0 || k === 2) { oak(T, bx + 10, 40, bx + 118, 150, 1.7 + (k ? 0.3 : 0), { pw: 12, seed: k }); strap(T, bx + 8, 38, bx + 120, 42, Ir, 2.4); strap(T, bx + 8, 148, bx + 120, 152, Ir, 2.2);
      for (let r = 0; r < 4; r++) for (let i = 0; i < 9; i++) { const hx = bx + 18 + i * 11, hy = 52 + r * 24; T.rect(hx, hy, 2, 2, at(Ir, 3)); const kl = 6 + ((i + r * 3) % 4) * 2; T.rect(hx, hy + 2, 2, kl, at(Ir, 2.2 + (i % 3) * 0.4)); T.rect(hx - 1, hy + 2 + kl, 4, 3, at(Ir, 2.6)); T.px(hx, hy + 3 + kl, at(Dp, 0)); }
      if (k === 2) { T.rect(bx + 50, 14, 28, 22, at(Lt, 1.6)); T.rect(bx + 50, 14, 28, 2, at(Lt, 2.8)); } }
    if (k === 1) { post(T, bx + 14, 44, FL, 6, Wd, 2); post(T, bx + 108, 44, FL, 6, Wd, 2); beam(T, bx + 10, 74, bx + 118, 5, Wd, 2.2); beam(T, bx + 10, 150, bx + 118, 5, Wd, 2.2); for (let i = 0; i < 7; i++) { const sx = bx + 24 + i * 12, top = 46 + (i % 3) * 3; T.rect(sx, top + 11, 2, FL - top - 11 - 0, at(Wd, 1.8 + (i % 2) * 0.4)); T.rect(sx, top + 10, 2, 1, at(Ir, 3)); T.poly([[sx + 1, top], [sx + 3, top + 10], [sx - 1, top + 10]], at(Ir, 3.2)); } }
    if (k === 3) { T.rect(bx + 14, 120, 100, 6, at(Wd, 2.4)); T.rect(bx + 14, 120, 100, 1, at(Wd, 3.6)); T.rect(bx + 20, 126, 6, 74, at(Wd, 1.6)); T.rect(bx + 102, 126, 6, 74, at(Wd, 1.6)); T.rect(bx + 40, 100, 18, 20, at(Wd, 2.4)); T.rect(bx + 40, 100, 18, 1, at(Wd, 3.4)); T.rect(bx + 40, 108, 18, 2, at(Ir, 2.6)); T.rect(bx + 70, 108, 12, 12, at(Dp, 0.8)); T.rect(bx + 70, 108, 12, 1, at(Ir, 3)); T.rect(bx + 92, 112, 14, 8, at(Rg, 1.6)); const f = lantern(T, bx + 86, 66, { len: 66 }); glow(T, f[0], f[1], 52, 70, 3, { under: true }); }
    if (k === 0) { const f = lantern(T, bx + 64, 26, { len: 12 }); glow(T, f[0], f[1], 40, 44, 2); } }
  sink(T, 0, 40, 2); sink(T, 170, 216, 2, false); return T; }

export function tallyWall() { const T = new Tx(200), FL = 184;
  masonry(T, 0, 0, W, FL, Dp, 2.6, { bh: 8, seed: 111, wmin: 20, wmax: 38 });
  for (let g = 0; g < 38; g++) { const x = Math.floor(hash(g, 1, 112) * 480) + 8, y = 24 + Math.floor(hash(g, 2, 112) * 130), n = 1 + (g % 5), c = at(St, 4.2 - hash(g, 4, 112) * 0.8);
    for (let i = 0; i < Math.min(n, 4); i++) { for (let j = 0; j < 7; j++) T.px(x + i * 3 + (j > 5 ? -1 : 0), y + j, c); } if (n === 5) for (let i = -1; i < 12; i++) T.px(x + i, y + 6 - Math.floor(i * 0.5), c); }
  for (let k = 0; k < 6; k++) { const x = 30 + k * 84, y = 20 + (k * 29) % 60; for (let j = 0; j < 22 + k * 3; j++) T.px(x + (j >> 3), y + j, at(St, 4.4)); for (let i = 0; i < 12; i++) T.px(x - 4 + i, y + 8 - (i >> 2), at(St, 4)); }
  for (const x of [84, 340]) { const f = torch(T, x, 70, { h: 12 }); glow(T, f[0], f[1], 52, 64, 3, { under: true }); }
  for (const [x, y, w] of [[20, 120, 26], [200, 132, 30], [430, 118, 28]]) { post(T, x, y, 184, 5, Wd, 1.8); beam(T, x - 8, y, x + w, 5, Wd, 2.4); }
  masonry(T, 0, FL, W, 200, St, 1.4, { bh: 8, seed: 5, wmin: 30, wmax: 50 }); for (let x = 0; x < W; x++) T.px(x, FL, at(St, 3)); sink(T, 0, 50, 2); return T; }

export function hatchCeiling() { const T = new Tx(224), FL = 208;
  masonry(T, 0, 0, W, FL, Dp, 2, { bh: 8, seed: 121, wmin: 16, wmax: 28 });
  for (let y = 0; y < 52; y++) for (let x = 0; x < W; x++) T.px(x, y, at(St, y < 44 ? 1.8 + (hash(x >> 3, y >> 3, 3) < 0.2 ? 0.8 : 0) - (y % 8 === 7 ? 1.2 : 0) : y === 44 ? 3 : 0.6));
  for (let x = 0; x < W; x++) { T.px(x, 44, at(St, 3.4)); T.px(x, 52, at(Dp, 0)); }
  for (let k = 0; k < 5; k++) { const x0 = 20 + k * 100 + (k % 2) * 12, w = 34 + (k % 3) * 4; T.rect(x0, 0, w, 44, at(Dp, 0)); T.rect(x0 - 2, 44, w + 4, 8, at(Wd, 2)); T.rect(x0 - 2, 44, w + 4, 1, at(Wd, 3.2));
    if (k !== 3) { const open = k % 2; if (open) { T.poly([[x0 + w, 46], [x0 + w + 26, 70], [x0 + w + 26, 76], [x0 + w, 52]], at(Wd, 2.4)); strap(T, x0 + w + 4, 52, x0 + w + 22, 55, Ir, 2.4); } else { T.rect(x0, 44, w, 4, at(Wd, 2.6)); strap(T, x0 + 2, 44, x0 + w - 2, 46, Ir, 2.8); } }
    if (k % 2 === 0) { chain(T, x0 + w / 2, 52, 110 + k * 12, { b: 2.4 }); hoop(T, x0 + w / 2 + 0.5, 112 + k * 12, 4, 2, Ir, 2.8); }
    else { chainF(T, x0 + 10, 52, 130 + k * 8, Rg, 1.8); T.rect(x0 + 8, 130 + k * 8, 6, 8, at(Wd, 1.8)); }
    shaftOn(T, [[x0, 52], [x0 + w, 52], [x0 + w + 26, 180], [x0 + 12, 180]], 3, { fall: (x, y) => 1 - (y - 52) / 140 }); }
  for (let k = 0; k < 6; k++) { const cx = 20 + k * 84; cellFront(T, cx, k); }
  sink(T, 150, 224, 2, false); for (let x = 0; x < W; x++) { T.px(x, FL, at(St, 3)); for (let y = FL + 1; y < 224; y++) T.px(x, y, at(St, 1)); } return T; }
function cellFront(T, cx, k) { archRing(T, cx + 14, 168, 14, 10, 5, { R: St, base: 2.2, n: 5, legs: 40, fill: () => at(Dp, 0) }); for (let i = 0; i < 5; i++) T.rect(cx + 4 + i * 5, 158, 2, 50, at(Ir, 2 + (i > 2 ? 0.5 : 0))); T.rect(cx + 2, 180, 26, 2, at(Ir, 2.4)); }

export function floodedSump() { const T = new Tx(224), WL = 150;
  masonry(T, 0, 0, W, WL, St, 1.3, { bh: 8, seed: 131, wmin: 16, wmax: 28 });
  for (let k = 0; k < 4; k++) { const cx = k * 128 + 64;
    archRing(T, cx, 112, 24, 24, 7, { R: St, base: 2.2, n: 8, legs: 38, fill: () => at(Dp, 0) });
    if (k !== 2) { T.rect(cx - 26, 84, 52, 6, at(Wd, 2.4)); post(T, cx - 28, 60, 112, 5, Wd, 2); post(T, cx + 24, 60, 112, 5, Wd, 2); T.rect(cx - 24, 90, 48, 24 + 0, at(Wd, 1.6)); for (let x = cx - 24; x < cx + 24; x += 6) T.rect(x, 90, 1, 30, at(Wd, 0.8)); strap(T, cx - 24, 96, cx + 24, 99, Ir, 2.2); chain(T, cx, 64, 90, { b: 2.2 }); T.rect(cx - 4, 56, 8, 8, at(Ir, 2.4)); }
    else { for (let i = 0; i < 6; i++) T.rect(cx - 20 + i * 8, 90, 3, 60, at(Ir, 2.2)); T.rect(cx - 22, 88, 44, 3, at(Ir, 3)); }
    for (let j = 0; j < 7; j++) { T.rect(k * 128 + 12, 30 + j * 14, 6, 1, at(Bn, 1)); T.rect(k * 128 + 12, 30 + j * 14, 2 + (j % 2) * 3, 1, at(Bn, 1.8)); } post(T, k * 128 + 14, 28, WL, 3, Wd, 1.6); for (let y = 28; y < WL; y += 14) T.rect(k * 128 + 18, y, 5, 1, at(Bn, 1.4)); }
  for (let x = 0; x < W; x++) for (let y = 60; y < WL; y++) { const c = T.get(x, y), wl = 128 + Math.round(pn(x, 10, 3) * 4); if (c >>> 24 && y > wl - 4 && y < wl) T.px(x, y, lit(c, -1)); }
  for (const x of [40, 300]) { const f = lantern(T, x, 70, { len: 20 }); glow(T, f[0], f[1], 40, 56, 3, { under: true }); }
  water(T, WL, 224, { seed: 2, gain: 3 }); sink(T, 0, 40, 2); return T; }

export function tieredGalleries() { const T = new Tx(240);
  masonry(T, 0, 0, W, 240, Dp, 1.7, { bh: 8, seed: 141, wmin: 14, wmax: 26 });
  for (let t = 0; t < 3; t++) { const fy = 88 + t * 72 - (t === 0 ? 24 : 0) + 24 * (t === 0 ? 1 : 0);
    const y = 74 + t * 72; T.rect(0, y, W, 6, at(St, 2.4)); T.rect(0, y, W, 1, at(St, 3.6)); for (let x = 0; x < W; x += 32) { T.rect(x + 6, y + 6, 8, 6, at(St, 1.8)); T.rect(x + 8, y + 12, 4, 4, at(St, 1.4)); }
    for (let x = 0; x < W; x += 4) T.rect(x, y - 16, 1, 16, at(Ir, 1.8)); T.rect(0, y - 17, W, 2, at(Ir, 2.8));
    for (let k = 0; k < 8; k++) { const cx = k * 64 + 32 + ((t * 11 + k * 5) % 14) - 6; if ((k + t) % 5 === 4) continue; T.rect(cx - 10, y - 56 + 16, 20, 40, at(Wd, 1.3)); for (let i = 0; i < 20; i += 5) T.rect(cx - 10 + i, y - 40, 1, 40, at(Wd, 0.7)); T.rect(cx - 10, y - 38, 20, 2, at(Ir, 2)); T.rect(cx - 10, y - 12, 20, 2, at(Ir, 2)); T.rect(cx - 3, y - 30, 6, 5, at(Dp, 0)); } }
  for (const x of [48, 304]) for (const y of [30, 102]) { const f = lantern(T, x, y, { len: 8 }); glow(T, f[0], f[1], 28, 34, 2); }
  for (const x of [200, 440]) { ladder(T, x, 74, 218, 12, Ir, 2.2); }
  for (let x = 0; x < W; x++) { T.px(x, 218, at(St, 3.2)); for (let y = 219; y < 240; y++) T.px(x, y, at(St, 1.2)); }
  sink(T, 0, 40, 2); sink(T, 200, 240, 2, false); return T; }

export const B = [
  { k: 'bone_niches', title: 'Charnel niches of skulls and long bones', paint: boneNiches },
  { k: 'rock_seep', title: 'Rough rock with seeping water', paint: rockSeep },
  { k: 'pillar_lamps', title: 'Pillared hall with hanging lamps', paint: pillarLamps },
  { k: 'stair_wells', title: 'Switchback stairwells', paint: stairWells },
  { k: 'guard_racks', title: 'Guardroom key boards and spear racks', paint: guardRacks },
  { k: 'tally_wall', title: 'Wall of scratched tallies', paint: tallyWall },
  { k: 'hatch_ceiling', title: 'Trapdoor hatches in a thick ceiling', paint: hatchCeiling },
  { k: 'flooded_sump', title: 'Flooded sump with sluice boards', paint: floodedSump },
  { k: 'tiered_galleries', title: 'Tiers of cell galleries', paint: tieredGalleries },
];
