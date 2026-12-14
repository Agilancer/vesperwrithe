// Cinder bgobj, part C (21..30): the clinker tip with its rail and tub, the slag heap with its quench channel, the well, the coal wagon, the bridge pier, the crane gantry,
// the tinsmith's front, the signpost, the sawtooth workshop row, the pit head. Flat side-on, Straker's scale; doorways 72 x 42 inside the jambs (frames only).
import * as K from './_bgobj_kit.mjs';
import { body } from './_bgobj_a.mjs';
const { mk, brick, door, win, stack, eave, course, levels, rim, beam, slab, boards, plate, lean, heap, ash, barrel, crate, sack, trough, chainV, lamp, sign, wheel, ladder, lattice, smoke, sawtooth, gable,
  at, hash, vnoise, lit, Dp, Ea, Bk, Ir, St, Cd, Wd, Fl, Cp, Hl, Mi, Wt } = K;

// 21: a clinker tip: a tall heap of fused lumps (260 wide, 104 high) in tipping strata, a timber trestle carrying a rail track over its crown to a tipping end, an iron tub on the rails with a load of clinker
export const clinkerTip = () => mk(420, 210, (T, W, H) => { const yb = H - 2, cx = 230, hw = 130, hh = 104;
  const cell = 10, pts = (gx, gy) => [gx * cell + (hash(gx, gy, 3) - 0.5) * 8 + (gy & 1) * 4, gy * cell + (hash(gx, gy, 4) - 0.5) * 8];
  for (let x = cx - hw; x < cx + hw; x++) { const q = (x - (cx - hw)) / (2 * hw), top = yb - Math.round(hh * Math.pow(Math.sin(q * Math.PI), 0.8) * (0.75 + 0.25 * vnoise(x / 9, 1, 6)) + (hash(x >> 2, 7, 2) - 0.5) * 8);
    for (let y = top; y < yb; y++) { const gx = Math.round(x / cell), gy = Math.round(y / cell); let best = 1e9, bp = null; for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) { const [px, py] = pts(gx + i, gy + j), d = (x - px) ** 2 + (y - py) ** 2; if (d < best) { best = d; bp = [px, py, gx + i, gy + j]; } }
      const hv = hash(bp[2], bp[3], 9), dx = x - bp[0], dy = y - bp[1], edge = best > 30; let t = 0.5 + hv * 1.0; if (dx > 1 && dy < 2) t += 1.4 + hv * 0.6; else if (dx < -1) t -= 0.5; if (edge) t -= 0.7; if (x < cx - hw * 0.2) t -= 0.5;
      T.px(x, y, y === top ? Ir[3] : t > 2.1 ? at(Ir, t - 0.5) : at(Ea, t)); } }
  const ry = yb - hh - 14; for (let x = 20; x < 380; x += 52) { let by = yb; for (let y = ry; y < yb; y++) if (T.a(x + 3, y)) { by = y; break; } beam(T, x, ry + 4, x + 6, Math.max(by + 4, ry + 8), { seed: x, b: 1.9 }); }
  slab(T, 14, ry, 392, ry + 4, 2.6, Wd); slab(T, 14, ry + 4, 392, ry + 7, 1.2, Bk); for (let x = 20; x < 392; x += 9) T.rect(x, ry + 4, 5, 2, Bk[1]); for (let x = 14; x < 392; x += 26) T.rect(x, ry - 1, 2, 2, Ir[3]);
  const tx = 72; T.poly([[tx, ry - 3], [tx + 52, ry - 3], [tx + 46, ry - 30], [tx + 6, ry - 30]], (x, y) => at(Ir, y < ry - 27 ? 3.4 : 1.8 + (x > tx + 38 ? 0.8 : 0))); heap(T, tx + 26, ry - 28, 48, 14, { kind: 'slag', seed: 4 }); wheel(T, tx + 12, ry - 5, 7, { n: 6 }); wheel(T, tx + 42, ry - 5, 7, { n: 6 }); T.rect(tx + 52, ry - 20, 14, 3, Ir[2]);
  T.rect(388, ry - 22, 10, 22, Ir[1]); slab(T, 384, ry - 26, 402, ry - 22, 2.6, Ir); rim(T, 0, ry - 30, W, yb); });

// a soft column of steam: mist dithered on what lies behind it (haze, never blocks), widening as it rises
const steam = (T, cx, y0, h, w0) => { for (let y = y0 - h; y < y0; y++) { const q = (y0 - y) / h, hw = w0 * (0.5 + q * 0.8); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const edge = 1 - Math.abs(x - cx) / hw, thr = edge * (1 - q * 0.85), n = vnoise(x / 6, y / 6, 3) * 0.5 + K.bayer(x, y) * 0.5; if (n < thr * 0.95 && T.a(x, y)) T.px(x, y, thr > 0.55 ? Mi[2] : Mi[1]); } } };
// a standpipe at x with a spout over the channel and a real water jet: a falling arc of water (three widths, a bright core), splash flecks where it lands
const jet = (T, x, y, dir) => { T.rect(x - 4, y - 42, 8, 42, Ir[2]); T.vline(x + 3, y - 42, y - 1, Ir[3]); T.rect(x - 7, y - 46, 14, 4, Ir[3]); T.rect(x - 4 + dir * 10, y - 38, 10, 4, Ir[2]); const sx = x + dir * 14, sy = y - 36; for (let k = 0; k <= 30; k++) { const t = k / 30, px = sx + dir * Math.round(t * 22), py = sy + Math.round(t * t * 34); T.rect(px - 1, py, 3, 2, at(Wt, 2.6)); T.px(px, py, at(Mi, 2)); } for (const d of [-6, 0, 5]) T.rect(sx + dir * 22 + d, y - 4 - Math.abs(d) % 3, 2, 2, at(Mi, 2)); };
// 22: the slag heap with its quench channel: a long dark heap of glazed lumps (370 wide, 92 high), at its foot a cast-iron quench channel on brick piers carrying water (level), a standpipe with a tap, soft steam above the channel
export const slagQuench = () => mk(420, 190, (T, W, H) => { const yb = H - 2, cx = 210, hw = 195;
  heap(T, cx, yb - 16, hw * 2, 92, { kind: 'lump', seed: 8 });
  for (let y = yb - 16; y < yb; y++) for (let x = 24; x < 396; x++) T.px(x, y, at(Ea, 1.2 + (hash(x >> 3, y >> 2, 4) > 0.8 ? 0.6 : 0)));
  const cy = yb - 20; for (let x = 34; x < 340; x++) { const y0 = cy - 14; for (let y = y0; y < cy; y++) { const edge = y < y0 + 3 || y === cy - 1; T.px(x, y, y === y0 ? Ir[4] : edge ? at(Ir, 2.8) : (y === y0 + 3 ? at(Wt, 2.6) : at(Ir, 1.3 + ((x - 34) % 38 === 0 ? 1 : 0) + (x > 330 ? 0.5 : 0)))); } }
  for (const px of [44, 120, 196, 272, 330]) { brick(T, px, cy, px + 12, yb, { ref: yb, seed: px, bw: 12, base: 2 }); slab(T, px - 2, cy - 1, px + 14, cy + 2, 2.8, Ea); }
  for (let x = 36; x < 338; x++) T.px(x, cy - 12, at(Wt, 2.8 + ((x >> 3) & 1) * 0.4)); T.rect(344, cy - 64, 8, 62, at(Ir, 2)); T.vline(350, cy - 64, cy - 3, Ir[3]); T.rect(340, cy - 66, 16, 4, Ir[3]); T.rect(352, cy - 36, 12, 4, Ir[2]); T.rect(362, cy - 36, 4, 10, Ir[2]);
  jet(T, 100, cy - 14, -1); jet(T, 236, cy - 14, -1); steam(T, 100, cy - 18, 26, 8); rim(T, 0, 0, W, yb); });

// 23: a well: a brick kerb (32 high, 64 wide) with a coping, two timber posts carrying a windlass with its crank and the rope running down behind the kerb, a small gable roof of boards over it (peak 134), a bucket on the kerb
export const well = () => mk(160, 160, (T, W, H) => { const yb = H - 2, cx = 80, kh = 32;
  for (const px of [cx - 30, cx + 22]) beam(T, px, yb - 108, px + 8, yb - kh + 4, { seed: px, b: 1.9 }); brick(T, cx - 32, yb - kh, cx + 32, yb, { ref: yb, seed: 6, bw: 14, base: 2.3, hi: 4 }); slab(T, cx - 36, yb - kh - 5, cx + 36, yb - kh, 3.4, Ea);
  beam(T, cx - 40, yb - 96, cx + 44, yb - 88, { seed: 4, b: 2 }); for (let x = cx - 24; x < cx + 24; x += 3) T.vline(x, yb - 92, yb - 90, Bk[4]); T.rect(cx + 44, yb - 94, 12, 3, Ir[3]); T.rect(cx + 54, yb - 94, 3, 12, Ir[3]); T.rect(cx + 53, yb - 83, 5, 3, Ir[2]);
  for (let y = yb - 88; y < yb - kh - 5; y++) { T.px(cx - 1, y, at(Wd, 2.2)); T.px(cx, y, at(Wd, 1.4)); } for (let k = 0; k < 14; k++) { const hw = 50 - k * 3.4; T.hline(Math.round(cx - hw), Math.round(cx + hw) - 1, yb - 120 - k + 12, k === 0 ? St[3] : at(Bk, 1.6 + (k % 3 === 0 ? 0.6 : 0))); }
  slab(T, cx - 52, yb - 112, cx + 52, yb - 108, 2.2, Bk); beam(T, cx - 3, yb - 134, cx + 3, yb - 108, { seed: 3, b: 1.8 });
  const bx = cx + 10; for (let y = yb - kh - 17; y < yb - kh - 5; y++) { const q = (y - (yb - kh - 17)) / 12, hw = 6 + q * 1.5; for (let x = Math.round(bx - hw); x < Math.round(bx + hw); x++) T.px(x, y, at(Wd, 1.5 + (x > bx + 2 ? 0.7 : 0))); } T.hline(bx - 6, bx + 6, yb - kh - 17, Ir[3]); T.hline(bx - 7, bx + 7, yb - kh - 12, Ir[2]); rim(T, 0, 0, W, yb); });

// 24: a coal wagon: a planked bed at 36 (140 long) on iron-strapped sides to 52, the load heaped to 58, four spoked wheels 42 across (twelve spokes, iron tyres), two long shafts sloping to the ground, a tailboard chain, a brake block
export const coalWagon = () => mk(300, 140, (T, W, H) => { const yb = H - 2, x0 = 40, x1 = 190;
  for (let y = yb - 52; y < yb - 30; y++) for (let x = x0; x < x1; x++) { const pl = Math.floor((yb - y) / 7), px = (yb - y) % 7; T.px(x, y, px === 0 ? Bk[1] : at(Wd, 1.5 + (hash(x >> 4, pl, 4) > 0.7 ? 0.5 : 0) + (x > x1 - 5 ? 0.6 : 0) + (y < yb - 49 ? 0.8 : 0))); } for (const sx of [x0 + 6, x0 + 52, x0 + 98, x1 - 10]) { T.rect(sx, yb - 52, 5, 22, Ir[2]); T.vline(sx + 4, yb - 52, yb - 31, Ir[3]); }
  slab(T, x0 - 2, yb - 31, x1 + 2, yb - 27, 2.4, Ir); heap(T, (x0 + x1) / 2, yb - 52, x1 - x0 - 8, 12, { kind: 'coal', seed: 7 }); beam(T, x0 + 18, yb - 27, x1 - 24, yb - 22, { seed: 2, b: 1.6 });
  wheel(T, x0 + 26, yb - 19, 19, { n: 12 }); wheel(T, x1 - 26, yb - 19, 19, { n: 12 }); beam(T, x1 + 2, yb - 40, x1 + 78, yb - 36, { seed: 8, b: 1.9 }); T.line(x1 + 70, yb - 36, x1 + 100, yb - 4, Wd[2]); T.line(x1 + 70, yb - 35, x1 + 100, yb - 3, Wd[1]); T.line(x1 + 71, yb - 36, x1 + 101, yb - 4, Wd[2]);
  for (let i = 0; i < 6; i++) { T.rect(x1 + 2 + i * 12, yb - 36 + (i > 4 ? 2 : 0), 12, 5, at(Wd, 1.8)); } T.rect(x1 + 76, yb - 38, 5, 8, Ir[2]); T.rect(x0 - 8, yb - 40, 8, 4, Ir[2]); T.vline(x0 - 6, yb - 36, yb - 24, Ir[3]); T.rect(x0 + 40, yb - 36, 8, 8, Wd[2]);
  rim(T, 0, 0, W, yb); });

// 25: a bridge pier: two battered brick piers (60 wide at the foot, 46 at the springing) carry a segmental brick arch of 200 clear span, a brick spandrel and an iron girder deck with a lattice rail; Straker walks under the arch
export const bridgePier = () => mk(380, 300, (T, W, H) => { const yb = H - 2, p0 = 14, p1 = 266, sp = yb - 130, deck = yb - 214, cx = 170, hw = 100;
  const pierAt = (xl) => { for (let y = deck; y < yb; y++) { const q = (yb - y) / (yb - deck), w = Math.round(64 - 14 * Math.min(1, q * 1.2)); brick(T, xl + Math.round((64 - w) / 2), y, xl + Math.round((64 - w) / 2) + w, y + 1, { ref: yb, seed: xl, bw: 16, ox: xl }); } for (const sy of [sp, yb - 4]) slab(T, xl - 2, sy, xl + 66, sy + 6, 3, Ea); T.rect(xl + 27, yb - 60, 10, 8, Ir[2]); };
  pierAt(p0); pierAt(p1); const ytop = (x) => sp - Math.round(52 * Math.sqrt(Math.max(0, 1 - Math.pow((x - cx) / hw, 2))));
  for (let x = p0 + 62; x < p1 + 2; x++) { const yt = x >= cx - hw && x <= cx + hw ? ytop(x) : sp; brick(T, x, deck, x + 1, yt - 10, { ref: yb, seed: 9, bw: 16, base: 2, ox: p0 }); for (let y = yt - 10; y < yt; y++) T.px(x, y, y === yt - 10 ? St[3] : ((x - p0) % 7 === 0 ? Bk[2] : at(Ea, 3.3 + (x > cx + 40 ? 0.5 : 0)))); }
  slab(T, p0 - 6, deck - 16, p1 + 72, deck, 2.6, Ir); for (let x = p0 - 4; x < p1 + 70; x += 18) T.rect(x, deck - 14, 3, 12, Ir[1]); T.hline(p0 - 6, p1 + 71, deck - 16, Ir[4]);
  for (let x = p0 - 4; x < p1 + 70; x += 22) { T.rect(x, deck - 44, 3, 28, Ir[2]); } T.rect(p0 - 6, deck - 46, p1 + 78 - p0, 3, Ir[3]); T.rect(p0 - 6, deck - 30, p1 + 78 - p0, 2, Ir[2]);
  for (let y = deck + 6; y < deck + 30; y++) { T.px(cx - 54, y, Dp[2]); T.px(cx - 53, y, Dp[2]); } rim(T, 0, deck - 46, W, yb); });

// 26: a crane gantry: two lattice towers (28 wide, 270 tall) on rail bogies carry a lattice bridge with a trolley and cab; a chain drops from the trolley to a hook at 98, castings stacked beneath
export const craneGantry = () => mk(340, 340, (T, W, H) => { const yb = H - 2, bx0 = 24, bx1 = 286, ty = yb - 290;
  lattice(T, bx0, bx0 + 30, ty, yb - 20, { lw: 4, pit: 18 }); lattice(T, bx1 - 4, bx1 + 26, ty, yb - 20, { lw: 4, pit: 18 });
  for (const x of [bx0 - 6, bx1 - 10]) { slab(T, x, yb - 22, x + 42, yb - 12, 2.2, Ir); wheel(T, x + 10, yb - 8, 7, { n: 6 }); wheel(T, x + 32, yb - 8, 7, { n: 6 }); } slab(T, 4, yb - 2, 330, yb, 1.8, Ir); for (let x = 8; x < 330; x += 16) T.rect(x, yb - 4, 4, 2, Bk[3]);
  const by0 = ty - 34, by1 = ty; T.rect(bx0 - 8, by0, bx1 + 34 - bx0 + 8, 4, Ir[3]); T.rect(bx0 - 8, by1 - 4, bx1 + 34 - bx0 + 8, 4, Ir[2]); for (let x = bx0 - 8, i = 0; x < bx1 + 30; x += 17, i++) { T.line(x, i & 1 ? by0 + 4 : by1 - 4, x + 17, i & 1 ? by1 - 4 : by0 + 4, Ir[2]); T.line(x + 1, i & 1 ? by0 + 4 : by1 - 4, x + 18, i & 1 ? by1 - 4 : by0 + 4, Ir[1]); }
  const tx = 150; slab(T, tx - 22, by0 - 12, tx + 22, by0, 2.4, Ir); T.rect(tx - 16, by0 - 38, 32, 26, at(Ir, 1.8)); T.rect(tx - 12, by0 - 34, 12, 12, Dp[1]); T.hline(tx - 18, tx + 17, by0 - 38, Ir[4]); T.rect(tx + 18, by0 - 20, 3, 8, Ir[2]);
  chainV(T, tx, by1, yb - 106); T.rect(tx - 4, yb - 106, 9, 6, Ir[3]); T.rect(tx - 1, yb - 100, 3, 6, Ir[2]); T.rect(tx - 5, yb - 94, 4, 3, Ir[3]); T.rect(tx - 5, yb - 94, 10, 2, Ir[3]); T.rect(tx - 1, yb - 100, 2, 1, Fl[0]);
  for (let k = 0; k < 3; k++) { slab(T, 110 + k * 34, yb - 36, 140 + k * 34, yb - 20, 1.6, Ir); T.rect(116 + k * 34, yb - 30, 6, 4, Dp[3]); } slab(T, 126, yb - 52, 156, yb - 36, 1.8, Ir); rim(T, 0, by0 - 40, W, yb); });

// 27: the tinsmith's front: a brick storey under a taller attic wall, a door 72 x 42 with a stoop, a barred window, a trestle bench at 34 with kettles and a stack of pans, an iron cut-out kettle sign on a bracket (bottom 94), a flat sheet-iron roof
export const tinsmith = () => mk(320, 220, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = 236; const g = body(T, x0, x1, yb, 1, { seed: 80, eave: false }); brick(T, x0, yb - 128, x1, g.top - 4, { ref: yb, seed: 81, bw: 16 }); course(T, x0 - 2, x1 + 2, g.top - 4, 4);
  for (let y = yb - 140; y < yb - 128; y++) for (let x = x0 - 6; x < x1 + 6; x++) T.px(x, y, y === yb - 140 ? St[3] : y === yb - 129 ? Dp[0] : at(Ir, 1.8 + ((x - x0) % 5 === 1 ? 0.7 : 0) + (x > x1 + 2 ? 0.7 : 0)));
  door(T, 58, yb, { kind: 'lintel', stoop: { h: 4, d: 12 } }); win(T, 196, yb - 76, 26, 34, { kind: 'bars', soot: true }); win(T, 120, yb - 118, 20, 22, { kind: 'half' });
  slab(T, 104, yb - 36, 176, yb - 32, 2.8, Wd); for (const lx of [108, 170]) beam(T, lx, yb - 32, lx + 4, yb, { seed: lx, b: 1.8 });
  for (const kx of [116, 142]) { for (let y = yb - 48; y < yb - 36; y++) { const q = (y - (yb - 48)) / 12, hw = 5 + q * 2.5; for (let x = Math.round(kx - hw); x < Math.round(kx + hw); x++) T.px(x, y, at(Ir, 2 + (x > kx + 2 ? 0.9 : x < kx - 3 ? -0.6 : 0))); } T.rect(kx + 6, yb - 44, 5, 2, Ir[3]); T.hline(kx - 4, kx + 3, yb - 49, Ir[3]); }
  for (let k = 0; k < 4; k++) { T.rect(156 + k * 2, yb - 36 - (k + 1) * 3, 16 - k * 3, 3, at(Ir, 2 + k * 0.4)); } sign(T, 234, yb - 94, { side: 1, mark: 'kettle', w: 30, h: 22 }); stack(T, 70, yb - 140, 14, 11, 30, { seed: 6 }); rim(T, x0 - 6, yb - 140, 290, yb); });

// 28: a signpost: a cast-iron fingerpost 150 tall (a ribbed post 8 wide, a ball finial) on a stone block, three cut-iron finger arms clamped on collars with their lowest edge at 88 or more, scratched mileage dashes
export const signpost = () => mk(140, 170, (T, W, H) => { const yb = H - 2, cx = 70;
  slab(T, cx - 14, yb - 16, cx + 14, yb, 2.4, Ea); for (let x = cx - 14; x < cx + 14; x++) T.px(x, yb - 16, St[3]); T.hline(cx - 14, cx + 13, yb - 8, Bk[2]);
  for (let y = yb - 142; y < yb - 16; y++) for (let k = 0; k < 8; k++) T.px(cx - 4 + k, y, at(Ir, k === 0 ? 1 : k === 7 ? 3.4 : k === 6 ? 2.8 : 2 + (y % 14 === 0 ? 0.8 : 0)));
  for (let y = yb - 152; y < yb - 142; y++) { const dy = y - (yb - 147), hw = Math.round(Math.sqrt(Math.max(0, 25 - dy * dy))); for (let x = cx - hw; x < cx + hw; x++) T.px(x, y, at(Ir, 2 + (x > cx ? 1 : 0))); }
  [[yb - 130, 1, 40], [yb - 114, -1, 34], [yb - 98, 1, 30]].forEach(([ay, dir, len], i) => { const ax0 = dir > 0 ? cx + 4 : cx - 4 - len; for (let y = ay; y < ay + 10; y++) for (let x = 0; x < len; x++) { const tip = dir > 0 ? len - x : x + 1, ey = Math.abs(y - (ay + 4.5)); if (tip < 7 && ey > 5 - tip * 0.7 + 0.4) continue; T.px(ax0 + x, y, y === ay ? Ir[4] : y === ay + 9 ? Ir[1] : at(Ir, 2.2 + (dir > 0 ? 0.2 : -0.2))); }
    for (let d = 0; d < 3; d++) T.vline(ax0 + 6 + d * 5 + (dir > 0 ? 0 : 6), ay + 3, ay + 6, Ir[1]); for (const cy of [ay - 2, ay + 10]) T.hline(cx - 5, cx + 4, cy, Ir[3]); });
  rim(T, 0, 0, W, yb); });

// 29: a sawtooth workshop row: three workshops under one run of sawtooth roofs (teeth 32 wide, 19 tall, glazed edge dim), each with its own door 72 x 42 (lintel, timber, iron), a barred window, brick party piers between, one dim pane
export const sawtoothRow = () => mk(430, 220, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = 410, g = 92;
  brick(T, x0, yb - g, x1, yb, { ref: yb, seed: 90, bw: 16 }); course(T, x0 - 3, x1 + 3, yb - g - 4, 4); sawtooth(T, x0 - 3, x1 + 3, yb - g - 4, 32, 19, { lit: 5 });
  [[x0, 138, 'corbel', 0], [152, 124, 'timber', 1], [276, 134, 'arch', 2]].forEach(([xa, w, kd, i]) => { const dx = i % 2 ? xa + w - 36 : xa + 36; door(T, dx, yb, { kind: kd, stoop: i === 2 ? { h: 4, d: 10 } : undefined }); win(T, i % 2 ? xa + 32 : xa + w - 34, yb - 76, 26, 34, { kind: i === 1 ? 'lit' : 'bars', dim: true, soot: true }); });
  for (const px of [152, 276, x1 - 4]) { brick(T, px - 6, yb - g - 4, px + 6, yb, { ref: yb, seed: px, bw: 12, base: 2.3, hi: 4 }); slab(T, px - 8, yb - g - 8, px + 8, yb - g - 4, 3, Ea); } stack(T, 214, yb - g - 22, 16, 12, 40, { seed: 3 }); rim(T, x0 - 3, yb - g - 70, x1 + 3, yb); });

// 30: the pit head: a timber headgear of two inclined legs (100 apart at the foot, 36 at the crown, 230 tall) with cross braces and a sheave wheel, the rope to a winding house, a skip hung in the frame over the brick shaft collar, the house with a door 72 x 42
export const pithead = () => mk(380, 340, (T, W, H) => { const yb = H - 2, cx = 120, top = yb - 250;
  const leg = (xb, xt, w) => { T.poly([[xb - w / 2, yb - 30], [xb + w / 2, yb - 30], [xt + w / 2, top], [xt - w / 2, top]], (x, y) => at(Bk, 1.6 + (x > (xb + xt) / 2 + w / 4 ? 0.9 : 0) + (hash(x >> 2, y >> 3, 3) > 0.9 ? -0.7 : 0))); };
  leg(cx - 50, cx - 17, 12); leg(cx + 50, cx + 17, 12); for (const f of [0.22, 0.5, 0.76]) { const y = yb - 30 - Math.round((yb - 30 - top) * f), hw = 50 - 33 * f; T.rect(Math.round(cx - hw), y, Math.round(2 * hw), 5, at(Bk, 2.2)); T.line(Math.round(cx - hw), y, Math.round(cx + hw), y - 30, Bk[2]); T.line(Math.round(cx + hw), y, Math.round(cx - hw), y - 30, Bk[2]); }
  slab(T, cx - 24, top - 6, cx + 24, top, 2.6, Wd); for (let y = -16; y <= 16; y++) for (let x = -16; x <= 16; x++) { const d = Math.hypot(x, y); if (d <= 16 && d > 3) T.px(cx + x, top - 22 + y, d > 14 ? at(Ir, x > 0 ? 3.4 : 2) : (Math.abs(x) < 2 || Math.abs(y) < 2 || Math.abs(Math.abs(x) - Math.abs(y)) < 2 ? at(Ir, 1.6) : 0)); }
  T.rect(cx - 2, top - 24, 4, 4, Dp[0]); T.vline(cx - 1, top - 6, yb - 118, Bk[4]); T.vline(cx, top - 6, yb - 118, Bk[2]); T.rect(cx - 12, yb - 118, 24, 4, Ir[3]); for (const sx of [cx - 10, cx + 8]) T.rect(sx, yb - 114, 3, 46, Ir[2]); slab(T, cx - 12, yb - 68, cx + 12, yb - 64, 2.6, Ir);
  T.line(cx + 16, top - 22 + 16, 300, yb - 80, Bk[3]); brick(T, cx - 36, yb - 30, cx + 36, yb, { ref: yb, seed: 9, bw: 14, base: 2.2, hi: 4 }); slab(T, cx - 40, yb - 36, cx + 40, yb - 30, 3.2, Ea); T.rect(cx - 16, yb - 24, 32, 24, Dp[0]); for (let x = cx - 14; x < cx + 14; x += 7) T.rect(x, yb - 24, 2, 24, Ir[2]);
  const hx0 = 236, hx1 = 366; const g = body(T, hx0, hx1, yb, 1, { seed: 91 }); door(T, 292, yb, { kind: 'timber', stoop: { h: 4, d: 12 } }); win(T, 340, yb - 76, 18, 34, { kind: 'bars', soot: true }); stack(T, 262, g.top - 3, 18, 14, 54, { seed: 4 }); lamp(T, 244, yb - 92, { side: -1, flames: true });
  rim(T, cx - 70, top - 40, 370, yb); });

export const C = [
  { k: 'ci_clinker_tip', title: 'A clinker tip: a tall heap of fused lumps in strata, a timber trestle with a rail track over its crown and a loaded tub', paint: clinkerTip },
  { k: 'ci_slag_quench', title: 'A long slag heap with a cast-iron quench channel on brick piers at its foot, a standpipe with a tap and soft steam', paint: slagQuench },
  { k: 'ci_well', title: 'A well: a brick kerb, two posts with a windlass and crank, a small board roof, a bucket on the kerb', paint: well },
  { k: 'ci_coal_wagon', title: 'A coal wagon: a planked iron-strapped bed with a heaped load, four spoked wheels and two long shafts', paint: coalWagon },
  { k: 'ci_bridge_pier', title: 'A viaduct: two battered brick piers, a segmental arch over a 200 px span, a spandrel and an iron girder deck with a rail', paint: bridgePier },
  { k: 'ci_crane_gantry', title: 'A lattice crane gantry on rail bogies with a trolley, cab, chain and hook over stacked castings', paint: craneGantry },
  { k: 'ci_tinsmith', title: "The tinsmith's front: a door with a stoop, a barred window, a bench of kettles and pans, an iron kettle sign on a bracket", paint: tinsmith },
  { k: 'ci_signpost', title: 'A cast-iron fingerpost with three cut-iron arms on a stone block', paint: signpost },
  { k: 'ci_sawtooth_row', title: 'A sawtooth workshop row: three workshops under one run of teeth, three kinds of door, party piers', paint: sawtoothRow },
  { k: 'ci_pithead', title: 'A pit head: an inclined timber headgear with sheave wheel, a skip over the brick shaft collar, a winding house with a door and lamp', paint: pithead },
];
