// Thorn Conservatory parallax kit (PAR builder): strips of 512 that wrap left-right (every Cv write wraps), painted with the bgobj kit's own constructions
// (ONE design for the palm house, a glazed wall, the water tower, the campanile chimney, the bell-house, a palm, a tree fern, the briar) so a landmark that shows
// in a strip and as a bgobj is the same thing. Indoors the strips are the far side of a glasshouse: white-painted iron bays of lapped green glass, and THROUGH
// that glass the castle's night with other glasshouses in it (`farView`, tinted by the panes, held dim, never a bright sky). Depth is VALUE: a far layer is
// painted, then stepped down its own ramps (`layer(T, fn, dim)`), so far = darker and lower in contrast. No strip paints a MOON (the engine draws
// its own); Velscour's towers (`towersSil`, one design) show in one strip only (par_sil_castle).
// Silhouettes are masks: what a colour painter draws becomes a shape in depth values (`fromPaint`: its glass a dim pane tone, its iron the frame tone), with a
// cold green rim on top and right edges, over alpha sky, on an opaque foot. One wind (from the right: smoke drifts left).
import * as K from './_bgobj_kit.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, hash, pmod, lit, darken, comp, bayer, GL, PI, SK, Dp, E, Z, MO, night, glassIdx } = K;
export const W = 512;
export const Tx = (h) => new Cv(W, h, true);
// smooth in y as well: fb interpolated between rows of `sy` px
export const fb2 = (x, y, seed = 0, sy = 16) => { const yi = Math.floor(y / sy), f = y / sy - yi, s = f * f * (3 - 2 * f); return fb(x, seed, yi) * (1 - s) + fb(x, seed, yi + 1) * s; };
export const fb = (x, seed = 0, y = 0) => K.pn(x, 128, seed, y) * 0.5 + K.pn(x, 32, seed + 3, y) * 0.3 + K.pn(x, 8, seed + 7, y) * 0.2;
// paint fn on a wrapping layer, step it `dim` steps down its ramps, lay it on T
export function layer(T, fn, dim = 0) { const B = new Cv(W, T.h, true); fn(B); if (dim) darken(B, dim); comp(T, B); return B; }
// an opaque strip: fn(T, H) paints the whole of it (its top-left corner and bottom row must end opaque)
export const strip = (H, fn) => () => { const T = Tx(H); K.FLK.k = 0.35; try { fn(T, H); } finally { K.FLK.k = 1; } for (let i = 0; i < T.d.length; i++) if (!(T.d[i] >>> 24)) T.d[i] = Dp[0]; return T; };

// ---- the moon (one strip only) and stars -------------------------------------------------------------------------------------------------------------------------
export function moon(T, cx, cy, r) { const halo = r * 2.2;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy), c = T.get(x, y); if (!(c >>> 24) || d <= r || d >= halo) continue; const q = 1 - (d - r) / (halo - r), k = Math.floor(q * 1.8 + (bayer(x, y) - 0.5) * 0.7); if (k > 0) T.px(x, y, lit(c, k)); }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { if (Math.hypot(x + 0.5, y + 0.5) > r) continue; let t = 1.2 + (x - y * 0.6) / r * 0.9; if ([[-0.3, -0.2, 0.28], [0.25, 0.35, 0.22], [-0.2, 0.45, 0.15]].some(([a, b, c]) => Math.hypot((x + 0.5) / r - a, (y + 0.5) / r - b) < c)) t -= 0.9; T.px(cx + x, cy + y, at(MO, t)); } }
export function stars(T, y0, y1, n, seed = 1) { for (let i = 0; i < n; i++) { const x = Math.floor(hash(i, 1, seed) * W), y = y0 + Math.floor(hash(i, 2, seed) * (y1 - y0)); if (SK.indexOf(T.get(x, y)) < 0) continue;
    if (hash(i, 3, seed) > 0.8) { T.px(x, y, SK[6]); T.px(x + 1, y, SK[5]); T.px(x, y + 1, SK[5]); } else { T.px(x, y, SK[5]); T.px(x + 1, y, SK[4]); } } }

// ---- masks (silhouettes) ------------------------------------------------------------------------------------------------------------------------------------------
// depth tones: [frame, pane, top rim, right rim]: 1 near, 2 mid, 3 far, 4 farthest; 9 a pane-less near shape (leaves)
export const SILPAL = { 1: [E.leaf[0], GL[1], GL[4], GL[3]], 2: [Dp[1], E.grass[1], GL[3], GL[2]], 3: [SK[2], E.leaf[2], E.leaf[3], GL[3]], 4: [SK[3], E.verdigris[0], SK[4], SK[4]], 5: [E.bark[0], GL[1], Z.rot[0], E.bark[2]] };
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); this.g = new Uint8Array(W * H); }
  i(x, y) { x = pmod(Math.floor(x), W); y = Math.floor(y); return y >= 0 && y < this.h ? y * W + x : -1; }
  set(x, y, v = 1, pane = 0) { const i = this.i(x, y); if (i >= 0) { this.m[i] = v; this.g[i] = pane; } }
  get(x, y) { const i = this.i(x, y); return i >= 0 ? this.m[i] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { const C = new Cv(W, this.h, true); C.poly(pts, 0xff000000); this.fromImg(C, v); }
  fn(x0, x1, top, yb, v = 1) { for (let x = Math.floor(x0); x < Math.ceil(x1); x++) { const t = Math.round(top(x)); for (let y = t; y < yb; y++) this.set(x, y, v); } }
  // every opaque pixel of an image becomes mask v; its glass pixels (the green glass ramp) become panes (paint a dimmer pane tone)
  fromImg(C, v = 1, o = {}) { const glass = new Set(GL.slice(1)), sky = new Set(o.holes === false ? [] : SK); for (let y = 0; y < Math.min(C.h, this.h); y++) for (let x = 0; x < W; x++) { const c = C.get(x, y); if (!(c >>> 24) || sky.has(c)) continue; this.set(x, y, v, o.panes !== false && glass.has(c) ? 1 + (GL.indexOf(c) >= 5 ? 1 : 0) : 0); } }
  // a glazed shape as mask: inside(x, y) is the shape; bars every p (bw wide) from ox, rails at ys, a frame round its edge; panes between; holes [x, y, r] open
  glass(inside, x0, y0, x1, y1, v, o = {}) { const p = o.p ?? 16, bw = o.bw ?? 2, ox = o.ox ?? 0, ys = o.ys ?? [], holes = (o.holes ?? []).map(([hx, hy, r]) => K.jag(hx, hy, r, hx + hy));
    for (let y = Math.floor(y0); y < y1; y++) for (let x = Math.floor(x0); x < x1; x++) { if (!inside(x, y)) continue; if (holes.some((h) => K.pip(h, x + 0.5, y + 0.5))) { if (o.keepHole) this.set(x, y, 0); continue; }
      const edge = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1) || !inside(x - 2, y) || !inside(x + 2, y) || !inside(x, y - 2), bar = pmod(x - ox, p) < bw || ys.some((r) => y >= r && y < r + 2);
      this.set(x, y, v, edge || bar ? 0 : 1); } }
  paint(T, pal = SILPAL) { for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const i = y * W + x, v = this.m[i]; if (!v) continue; const P = pal[v] ?? pal[1]; let c = this.g[i] ? (this.g[i] === 2 ? lit(P[1], 1) : P[1]) : P[0];
      if (!this.get(x, y - 1) && this.get(x, y + 1)) c = P[2]; else if (!this.get(x + 1, y) && this.get(x - 1, y) && this.get(x, y - 1)) c = P[3]; T.px(x, y, c); } }
}
// paint fn in colour on a scratch canvas and take its shape as mask v (glass kept as panes): one design for a landmark as a body or as a silhouette
export function fromPaint(S, fn, v = 1, o = {}) { const C = new Cv(W, S.h, true); fn(C); S.fromImg(C, v, o); return C; }
export const silTx = (H, fn, o = {}) => () => { const T = Tx(H), S = new Sil(H), post = fn(S, T, H); S.paint(T, o.pal ?? SILPAL); if (typeof post === 'function') post(T, H, S); return T; };

// ---- VELSCOUR's towers (ONE design, far layers only): the keep with corner turrets, the bell tower with its open belfry and bell, a needle spire, a coned
// drum, the curtain between them; as a mask at scale s (1 = about 150 px to the keep's top)
export function towersSil(S, cx, yb, s = 1, v = 3) { const R = (x0, y0, x1, y1) => S.rect(cx + x0 * s, yb - y1 * s, cx + x1 * s, yb - y0 * s, v), P = (pts) => S.poly(pts.map(([x, y]) => [cx + x * s, yb - y * s]), v);
  R(-120, 0, 120, 40); for (let x = -120; x < 120; x += 8) R(x, 40, x + 4, 45);
  R(-30, 0, 20, 128); for (let x = -30; x < 20; x += 7) R(x, 128, x + 4, 134); for (const tx of [-34, 16]) { R(tx, 110, tx + 8, 142); P([[tx - 1, 142], [tx + 4, 160], [tx + 9, 142]]); }
  R(40, 0, 62, 150); P([[38, 150], [51, 178], [64, 150]]); S.rect(cx + 50 * s, yb - 186 * s, cx + 52 * s, yb - 176 * s, v); S.rect(cx + 45 * s, yb - 140 * s, cx + 57 * s, yb - 118 * s, 0); S.poly([[cx + 51 * s - 4 * s, yb - 122 * s], [cx + 51 * s - 2 * s, yb - 134 * s], [cx + 51 * s + 2 * s, yb - 134 * s], [cx + 51 * s + 4 * s, yb - 122 * s]], v);
  R(-78, 0, -64, 196); P([[-79, 196], [-71, 236], [-63, 196]]); R(-72, 236, -70, 244);
  R(86, 0, 106, 92); P([[84, 92], [96, 116], [108, 92]]); R(-108, 0, -92, 70); P([[-110, 70], [-100, 90], [-90, 70]]); }

// ---- what shows through the glass: the castle's night, other glasshouses in it (ranges with ridge-and-furrow roofs, a dome, a chimney), dark and low;
// o.towers / o.moon only in the far strip. Painted in plain night tones: glazing() tints it.
export function farView(T, y0, y1, o = {}) { const H = T.h; night(T, 0, y0, W, y1, { top: o.top ?? 1.6, bot: o.bot ?? 4.6, hard: o.hard ?? true, band: o.band ?? 0.35 });
  if (o.stars) stars(T, y0 + 2, y0 + (y1 - y0) * 0.5, o.stars, o.seed ?? 3);
  if (o.moon) moon(T, o.moon[0], o.moon[1], o.moon[2] ?? 9);
  const S = new Sil(H); if (o.towers) towersSil(S, o.towers[0], y1 - (o.towers[2] ?? 30), o.towers[1] ?? 0.5, 3);
  // the other houses: ranges whose ridge-and-furrow roofs make a low sawtooth, a dome, the campanile chimney
  const g = o.ground ?? y1 - 10, sd = o.seed ?? 5; let x = Math.floor(hash(0, 1, sd) * 40);
  while (x < W) { const w = 60 + Math.floor(hash(x, 2, sd) * 70), h = 18 + Math.floor(hash(x, 3, sd) * 16), kd = hash(x, 4, sd); S.rect(x, g - h, x + w, y1, 2); if (kd < 0.55) for (let k = x; k + 12 <= x + w; k += 12) S.poly([[k, g - h], [k + 6, g - h - 6], [k + 12, g - h]], 2); else { const R2 = Math.min(w / 2, 28); for (let yy = 0; yy < R2 * 0.8; yy++) { const hw = R2 * Math.sqrt(1 - (yy / (R2 * 0.8)) ** 2); S.rect(x + w / 2 - hw, g - h - yy - 1, x + w / 2 + hw, g - h - yy, 2); } }
    x += w + 6 + Math.floor(hash(x, 5, sd) * 30); }
  if (o.chimney) S.rect(o.chimney - 4, g - 80, o.chimney + 4, g, 2);
  const pal = { 2: [SK[1], SK[2], SK[4], SK[2]], 3: [SK[1], SK[1], SK[3], SK[2]] }; for (let y = y0; y < y1; y++) for (let xx = 0; xx < W; xx++) { const v = S.get(xx, y); if (!v) continue; const P = pal[v]; let c = P[0]; if (!S.get(xx, y - 1)) c = P[2]; else if (!S.get(xx + 1, y)) c = P[3]; T.px(xx, y, c); }
  // their own glazing bars, faint: every 6 px a lighter stroke in the ranges
  for (let y = y0; y < y1; y++) for (let xx = 0; xx < W; xx += 8) if (S.get(xx, y) === 2 && S.get(xx, y - 2) === 2) T.px(xx, y, SK[2]);
  if (o.lit) for (const [lx, ly] of o.lit) { T.rect(lx, ly, 3, 4, SK[4]); T.px(lx + 1, ly + 1, SK[5]); } }
// a strip-wide BAY of glazing (the far wall of a house) between y0 and y1: mullions every p (cast-iron columns with leaf capitals when o.cols), sash bars
// every sp, a transom at o.rail; what shows through is farView(o.far) plus o.inner(T) (plants pressing on the glass, painted dark); returns the holes
export function glassBay(T, y0, y1, o = {}) { const p = o.p ?? 128, sp = o.sp ?? 16, xs = [], ms = []; for (let x = o.ox ?? 0; x < W + (o.ox ?? 0); x += sp) (pmod(x - (o.ox ?? 0), p) === 0 ? ms : xs).push(pmod(x, W));
  xs.sort((a, b) => a - b);
  const behind = (T2) => { farView(T2, y0, y1, o.far ?? {}); if (o.inner) { const C = new Cv(W, T2.h, true); o.inner(C); darken(C, o.innerDim ?? 1); for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const c = C.get(x, y); if (c >>> 24) T2.px(x, y, c); } } };
  const holes = K.glazing(T, 0, y0, W, y1, { xs: [...xs, ...ms], ys: o.rails ?? [], bw: 3, th: 4, lap: o.lap ?? 15, seed: o.seed ?? 3, smash: o.smash ?? 0.03, holes: o.holes, behind, crack: o.crack ?? 0.1, fog: o.fog, max: o.max, lift: o.lift });
  for (const x of ms) { if (o.cols) K.column(T, x + 2, y1, y1 - y0 + 2, { w: 7 }); else K.barV(T, x - 1, y0, x + 4, y1, { hi: true, seed: x }); K.footRust(T, x - 1, x + 5, y1, 6, x); }
  return holes; }
// the hot-water pipes and dwarf wall at the foot of a house wall, across the strip
export function footWall(T, yb, h = 16, o = {}) { K.brick(T, 0, yb - h + 3, W, yb, { yb, tile: true, seed: o.seed ?? 4, damp: 5, blue: [[yb - h + 3, yb - h + 7]] }); for (let x = 0; x < W; x++) { T.px(x, yb - h, at(K.DR, 3)); T.px(x, yb - h + 1, at(K.DR, 2)); T.px(x, yb - h + 2, at(K.DR, 1)); }
  if (o.pipes !== false) K.pipes(T, 0, W, yb - h - 14, { n: o.n ?? 2, p: 64, cp: 128, coff: 40, chairH: 4 }); }
// the ROOF seen from under it (a band across the top of an interior): rafters every p (T-bars, 4 px), purlins at o.purlins, lapped glass with the night
// over it (no houses: we look up), smashed at o.holes; a stone wall plate under it (o.plate false: none) with an iron shoe at every rafter foot
export function roofBand(T, y0, y1, o = {}) { const p = o.p ?? 32, xs = []; for (let x = 0; x < W; x += p) xs.push(pmod(x + (o.ox ?? 0), W)); xs.sort((a, b) => a - b);
  const holes = K.glazing(T, 0, y0, W, y1, { xs, ys: o.purlins ?? [], bw: 4, th: 3, lap: o.lap ?? 12, seed: o.seed ?? 9, holes: o.holes, smash: o.smash ?? 0, crack: o.crack ?? 0.08, glint: 0.3, fog: o.fog, lift: o.lift, max: o.max,
    behind: (T2) => { farView(T2, y0, y1, { top: o.top ?? 0.6, bot: o.bot ?? 1.8, stars: o.stars ?? 0, ground: y1 + 60, seed: o.seed ?? 9 }); if (o.inner) o.inner(T2); } });
  if (o.plate !== false) { plate(T, y1, o.plateR); for (const x of xs) { T.rect(x - 1, y1 - 2, 6, 3, IR[1]); T.hline(x - 1, x + 4, y1 - 2, IR[3]); } }
  return holes; }
// a stone string course / wall plate, 6 px: a lit top arris, a face, a shadow line under
export function plate(T, y, R = K.DR) { for (let x = 0; x < W; x++) { T.px(x, y, at(R, 3)); T.px(x, y + 1, at(R, 2)); T.px(x, y + 2, at(R, 2)); T.px(x, y + 3, at(R, 1)); T.px(x, y + 4, at(R, 1)); T.px(x, y + 5, E.bark[0]); }
  for (let x = 0; x < W; x += 32) { const v = hash(x, y, 5); if (v < 0.5) T.px(x + 7 + Math.floor(v * 20), y + 2, at(R, 1)); T.vline(x, y + 1, y + 4, at(R, 0)); } }
const IR = K.IR;
// a briar cane HANGING from (x, y): it falls len px, swinging dx aside, its tip curling up (o.curl)
export function hang(T, x, y, len, o = {}) { const sd = o.seed ?? 1, dx = o.dx ?? (hash(sd, 1, 7) - 0.5) * 24, P = K.bez([x, y], [x + dx * 0.4, y + len * 0.25], [x + dx, y + len * 0.65], [x + dx * 0.85 + (o.curl ?? 5), y + len], 26);
  K.cane(T, P, { w0: o.w0 ?? 3.2, w1: 1.1, seed: sd, dim: o.dim ?? 0, leaves: o.leaves, hips: o.hips ?? 1, kink: 1 }); }
// a BANANA (Musa) in a tub: a sheathed pseudostem, broad paddle leaves on stout midribs arching out, their blades torn into strips by age (gaps from the
// rim to the rib), an old leaf hanging dead against the stem
export function banana(T, x, yb, o = {}) { const h = o.h ?? 90, sd = o.seed ?? 4, dim = o.dim ?? 0, L = o.L ?? 52, Lf = K.LF.map((c) => lit(c, -dim)), Dw = K.DW.map((c) => lit(c, -dim)), top = [x + (o.lean ?? 2), yb - h];
  K.tube(T, [[x, yb], [x + (o.lean ?? 2) * 0.5, yb - h * 0.5], top], (t) => 9 - t * 3, K.FN.map((c) => lit(c, -dim - 1)), { b: 1, hi: 1 });
  for (let y = yb - h + 4; y < yb - 2; y += 7 + Math.floor(hash(y, 1, sd) * 4)) { const q = (yb - y) / h; T.hline(Math.round(x - 4 + q * 1.5), Math.round(x + 2 + q * 1.5), y, at(Lf, 0)); }
  K.tube(T, K.bez([top[0] - 1, top[1] + 10], [top[0] - 8, top[1] + 18], [top[0] - 9, top[1] + 34], [top[0] - 6, top[1] + 46]), (t) => 5 - t * 2, Dw, { b: 1, hi: 1 });
  const n = o.n ?? 6; for (let i = 0; i < n; i++) { const q = i / (n - 1), a = -Math.PI / 2 + (q - 0.5) * 2.7 + (hash(i, 2, sd) - 0.5) * 0.2, ln = L * (0.75 + 0.35 * hash(i, 3, sd)) * (Math.abs(q - 0.5) < 0.2 ? 0.8 : 1), ca = Math.cos(a), sa = Math.sin(a);
    const P = K.qbez([top[0], top[1]], [top[0] + ca * ln * 0.55, top[1] + sa * ln * 0.55 - 6], [top[0] + ca * ln, top[1] + sa * ln * 0.4 + ln * 0.35 * Math.abs(ca)], 22), back = i % 2 === 1, R = back ? Lf.map((c) => lit(c, -1)) : Lf;
    K.walk(P, 1).forEach(([px, py, tx, ty], k, S) => { const u = k / S.length; if (u < 0.12) return; const wd = 9 * Math.sin(Math.PI * Math.min(1, (u - 0.08) * 1.05)) + 1; let nx = -ty, ny = tx; if (ny > 0) { nx = -nx; ny = -ny; }
      for (const side of [1, -1]) { if (hash(Math.floor(k / 3), side + 5, sd + i) < 0.3 && u > 0.3) continue; const ww = side > 0 ? wd * 0.8 : wd; for (let j = 1; j <= ww; j++) T.px(px + nx * side * j, py + ny * side * j + (side < 0 ? j * 0.25 : 0), at(R, side > 0 ? (j > ww - 1.5 && !back ? 3 : 2) : 1)); } });
    K.tube(T, P, (t) => 2.2 - t, R, { b: 3, hi: 1 }); } }
// ROCK STRATA (the fernery's Pulhamite, built to look like bedded sandstone): beds bed px deep with wandering tops, each a lit top arris, a face mottled in
// broad patches, darker toward its foot where it is undercut, a black shadow line under the ledge above; vertical joints now and then (a dark crack with a lit
// right lip); moss on the ledges in patches. inside(x, y) says where rock is. Wrap-safe.
export function strata(T, inside, y0, y1, o = {}) { const bed = o.bed ?? 30, sd = o.seed ?? 3, R = o.R ?? K.RK, TW = 2 * Math.PI / W;
  const top = (x, k) => y0 + k * bed + Math.round(3 * Math.sin(x * TW * 3 + k * 2.1) + (fb(x, sd + k) - 0.5) * 18 + (K.pn(x, 16, sd + k * 7) - 0.5) * 4);
  for (let x = 0; x < W; x++) { let k = -1; for (let y = y0; y < y1; y++) { while (y >= top(x, k + 1)) k++; if (!inside(x, y)) continue; const t0 = top(x, k), t1 = top(x, k + 1), j = y - t0, d = t1 - y;
      let c; if (j === 0) c = at(R, 3); else if (j === 1) c = at(R, fb(x, sd + 30 + k, 0) > 0.45 ? 3 : 2); else if (d <= 1) c = at(R, 0); else { const m = fb(x, sd + 40 + k, (y - t0) >> 3) * 0.7 + fb(x, sd + 50, y >> 3) * 0.3; c = at(R, m > 0.58 ? 2 : m > 0.4 ? (d < 5 ? 1 : 2) : 1); if (d < 4 && d > 1) c = at(R, 1); }
      T.px(x, y, c); } }
  // joints: per bed a few cracks through it, jagged, lit on their right lip
  for (let k = -1; k < Math.ceil((y1 - y0) / bed) + 1; k++) for (let i = 0; i < 8; i++) { if (hash(i, k, sd + 60) < 0.45) continue; const x0 = Math.floor((i + hash(i, k, sd + 61) * 0.8) * 64); let x = x0;
    for (let y = top(x0, k) + 1; y < top(x0, k + 1) - 1; y++) { if (!inside(x, y)) continue; if (hash(y >> 2, i, sd + k) > 0.6) x += hash(y, i, sd) > 0.5 ? 1 : -1; T.px(x, y, at(R, 0)); T.px(x + 1, y, at(R, 3)); } }
  // moss on the ledges: where a bed's top arris is, in runs
  for (let x = 0; x < W; x += 2) for (let k = 0; k < Math.ceil((y1 - y0) / bed) + 1; k++) { const y = top(x, k); if (y < y0 || y >= y1 || !inside(x, y) || fb(x, sd + 70 + k) < 0.58) continue; const mh = 1 + (fb(x, sd + 80 + k) > 0.7 ? 1 : 0) + (hash(x >> 1, k, sd) > 0.7 ? 1 : 0);
    for (let q = 0; q < 2; q++) for (let j = 0; j < mh; j++) if (inside(x + q, y + j)) T.px(x + q, y + j, AL[j === 0 ? (hash(x >> 2, k, sd + 90) > 0.6 ? 3 : 2) : 1]); }
  return top; }
const AL = K.AL;

// ==== round 1: every strip its OWN wall (no plum brick shared by five) =============================================================================================
// WHITEWASH on the curtain wall (the lean-to): the castle's 8 px courses under coats of lime wash gone grey in the dark. Flat cool faces, lighter under the
// roof's light and falling off down the wall in two broad bands (no dither); the joints filled flush but showing as a broken line where the wash shrank into
// them; the coat scaling off in sheets to the plum stone, worst under the tide line the damp has drawn along the foot; a scale's edge lit where it faces the
// light (up, right), the bare stone shadowed under it.
export const WW = [E.marble[0], E.marble[1], E.marble[2], E.marble[3]];
export function whitewash(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 33, yb = o.yb ?? y1, tide = o.tide ?? 26, H = y1 - y0;
  K.stone(T, x0, y0, x1, y1, { yb, seed: sd, b: 2, tile: true });
  const tl = (x) => y1 - tide + Math.round(3 * Math.sin(x * 2 * Math.PI / W * 5 + sd) + (fb(x, sd + 9) - 0.5) * 8);
  const bare = (x, y) => { const q = (y - y0) / H, v = fb2(x, y, sd + 5, 12) * 0.65 + fb2(x, y, sd + 6, 5) * 0.35; return v < 0.26 + q ** 3 * 0.12 + (y > tl(x) ? 0.1 : 0); };
  const band = (x, y) => (y - y0) / H + (fb2(x, y, sd + 7, 20) - 0.5) * 0.25;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (bare(x, y)) { if (!bare(x, y - 1) || !bare(x + 1, y)) T.px(x, y, at(K.HS, 0)); continue; }
    const c = T.get(x, y), joint = c === K.HS[0], b = band(x, y), wet = y > tl(x);
    let k = b < 0.42 ? 2 : b < 0.78 ? 2 : 1; if (b < 0.42 && y < y0 + 5) k = 1; 
    if (joint && hash(x >> 2, y, sd + 2) > 0.4) k = Math.max(0, k - 1);
    if (wet) k = Math.max(0, k - 1);
    if (bare(x, y + 1) || bare(x - 1, y)) k = 3; if (bare(x, y - 1) || bare(x + 1, y)) k = Math.min(k, 1);
    T.px(x, y, WW[k]); }
  // the tide line itself: a ragged brown-grey edge of salts and stain, in short runs
  for (let x = x0; x < x1; x++) { const y = tl(x); if (y < y0 || y >= y1 || bare(x, y)) continue; T.px(x, y, hash(x >> 1, 3, sd) > 0.35 ? Z.ragB[1] : WW[1]); if (hash(x >> 2, 4, sd) > 0.7 && !bare(x, y + 1)) T.px(x, y + 1, Z.ragB[0]); }
  return { bare, tl }; }

// VINE WIRES across a wall: galvanised wires at rows ys, held off the wall on vine eyes (hold-fasts) at irregular spacing, each span sagging a little, a rust
// stain run down from a few eyes, one span broken with its two ends hanging
export function vineWires(T, ys, o = {}) { const sd = o.seed ?? 7, gaps = o.gaps ?? [34, 72];
  for (const [r, y] of ys.entries()) { const eyes = []; let x = Math.floor(hash(r, 1, sd) * 30); while (x < W) { eyes.push(x); x += gaps[0] + Math.floor(hash(r, eyes.length, sd + 1) * (gaps[1] - gaps[0])); }
    const brk = o.broken && o.broken[0] === r ? o.broken[1] : -1;
    for (let i = 0; i < eyes.length; i++) { const a = eyes[i], b = i + 1 < eyes.length ? eyes[i + 1] : eyes[0] + W, L = b - a, sag = Math.min(2, L / 40);
      for (let u = 0; u < L; u++) { const xx = a + u, yy = y + Math.round(sag * Math.sin(Math.PI * u / L)); if (i === brk && u > L * 0.4 && u < L * 0.62) continue; if (o.skip && o.skip(xx, yy)) continue; T.px(xx, yy, hash(xx >> 2, r, sd + 3) > 0.88 ? RU[1] : IR[1]); }
      if (i === brk) { for (const [ex, dir] of [[a + Math.floor(L * 0.4), -1], [a + Math.ceil(L * 0.62), 1]]) { const ey = y + Math.round(sag * Math.sin(Math.PI * (ex - a) / L)); for (let j = 1; j < 9 + (dir > 0 ? 5 : 0); j++) T.px(ex + dir * Math.round(Math.sin(j / 3) * 1.5), ey + j, j > 7 ? IR[1] : IR[2]); } }
      if (o.skip && o.skip(a, y)) continue; T.px(a, y - 1, IR[4]); T.px(a + 1, y - 1, IR[3]); T.px(a, y, IR[3]); T.px(a + 1, y, IR[1]); T.px(a - 1, y + 1, o.shade ?? WW[0]);
      if (hash(a, r, sd + 4) > 0.6) { const L2 = 3 + Math.floor(hash(a, r, sd + 5) * 6); for (let j = 1; j <= L2; j++) T.px(a + (j > 3 ? 1 : 0), y + j, j < L2 ? RU[1] : RU[0]); } } } }

// TARRED MATCH-BOARDING (the potting range): upright boards of uneven width tongued and grooved, the whole black with tar; each board's V-groove a dark line
// with the lit chamfer to its right (the light is up and right), the tar's sheen in long vertical runs on the faces, runs and drips; the boards nailed to
// rails behind (the nail heads in rows at the rail heights, rusting); a few boards replaced and never tarred; shrinkage gaps showing a slit of the green
// light of the glass next door; splashed earth at the foot.
export const TB = [E.bark[0], E.bark[1], E.bark[2], E.bark[3], E.bark[4]];
export function tarBoards(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 111, rails = o.rails ?? [], ws = [];
  let x = 0; while (x < W) { const w = 8 + Math.floor(hash(ws.length, 1, sd) * 4); ws.push([x, Math.min(w, W - x < 14 ? W - x : w)]); x += ws[ws.length - 1][1]; }
  for (const [bx, bw] of ws) { const id = bx, fresh = hash(id, 2, sd) > 0.93, gap = !fresh && hash(id, 3, sd) > 0.8, R = fresh ? [E.wood[0], E.wood[1], E.wood[2], E.wood[3], E.wood[3]] : TB;
    const sheen = Math.floor(hash(id, 4, sd) * (bw - 4)) + 2, sh0 = y0 + Math.floor(hash(id, 5, sd) * 40), sh1 = y1 - Math.floor(hash(id, 6, sd) * 60);
    for (let y = y0; y < y1; y++) for (let u = 0; u < bw; u++) { const xx = bx + u; if (xx < x0 || xx >= x1) continue; let c;
      if (u === 0) c = gap && y > y0 + 20 && y < y1 - 30 && hash(id, y >> 3, sd + 7) > 0.3 ? GL[3] : R[0];
      else if (u === 1) c = R[3];
      else if (u === bw - 1) c = R[1];
      else { c = R[2]; if (u === sheen && y > sh0 && y < sh1) c = R[3]; if (P_fbs(xx, y, sd) > 0.7) c = R[1]; }
      T.px(xx, y, c); }
    // a knot, now and then; a drip of tar run down from a nail
    if (hash(id, 8, sd) > 0.7) { const ky = y0 + 20 + Math.floor(hash(id, 9, sd) * (y1 - y0 - 60)), kx = bx + 3 + Math.floor(hash(id, 10, sd) * (bw - 6)); T.px(kx, ky, R[0]); T.px(kx + 1, ky, R[1]); T.px(kx, ky + 1, R[1]); T.px(kx + 1, ky - 1, R[3]); } }
  for (const ry of rails) for (const [bx, bw] of ws) { if (bx < x0 || bx >= x1) continue; for (const nx of [bx + 2, bx + bw - 3]) { if (hash(nx, ry, sd + 11) < 0.12) continue; T.px(nx, ry, IR[3]); T.px(nx, ry + 1, RU[0]); if (hash(nx, ry, sd + 12) > 0.75) { const L = 3 + Math.floor(hash(nx, ry, sd + 13) * 5); for (let j = 2; j < L; j++) T.px(nx, ry + j, RU[0]); } } }
  // earth splashed up the foot
  for (let x2 = x0; x2 < x1; x2++) { const h = 3 + Math.floor(fb(x2, sd + 20) * 9); for (let j = 0; j < h; j++) { const y = y1 - 1 - j; if (j > h - 3 && hash(x2 >> 1, j, sd + 21) > 0.5) continue; T.px(x2, y, at(E.earth, j < 2 ? 1 : 2)); } }
  return ws; }
const P_fbs = (x, y, sd) => fb2(x, y, sd + 30, 24);
const RU = K.RU;

// LIMEWASH over RANDOM RUBBLE (the seed store): rough field stones of every size in no courses, set in lime, the whole washed with a yellow-ochre limewash;
// under the wash each stone still bulges: lit on its upper right, its foot and left in shade, the hollows of the joints dark with the wash pooled in them;
// where the wash has come away the grey stone shows. Stones are cells of a jittered field, flattened, sizes mixed.
export const YW = [Z.ragB[0], Z.ragB[1], Z.ragB[2], Z.ragB[3]];
export function rubbleWash(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 241, cw = o.cw ?? 15, ch = o.ch ?? 10, Pt = [];
  const nc = Math.round(W / cw); for (let r = Math.floor(y0 / ch) - 1; r <= Math.ceil(y1 / ch) + 1; r++) for (let c = 0; c < nc; c++) { const big = hash(c, r, sd + 9) > 0.82;
    if (big && pmod(c + r, 2)) continue; Pt.push([(c + 0.5 + (hash(c, r, sd) - 0.5) * 0.8) * (W / nc), (r + 0.5 + (hash(c, r, sd + 1) - 0.5) * 0.6) * ch, big ? 1.5 : 0.75 + hash(c, r, sd + 2) * 0.5, hash(c, r, sd + 3)]); }
  const off = (x, y) => fb2(x, y, sd + 5, 10) < 0.2 + ((y - y0) / (y1 - y0)) ** 4 * 0.1, shade = o.shade ?? 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { let d1 = 1e9, d2 = 1e9, i1 = -1;
    for (let i = 0; i < Pt.length; i++) { const p = Pt[i]; if (Math.abs(p[1] - y) > ch * 2.5) continue; const dx = pmod(x + 0.5 - p[0] + W / 2, W) - W / 2; if (Math.abs(dx) > cw * 3) continue; const d = Math.hypot(dx / cw, (y + 0.5 - p[1]) / ch) / p[2]; if (d < d1) { d2 = d1; d1 = d; i1 = i; } else if (d < d2) d2 = d; }
    const p = Pt[i1], e = (d2 - d1) * ch * p[2], dx = pmod(x + 0.5 - p[0] + W / 2, W) - W / 2, dy = y + 0.5 - p[1], s = (dx / cw) * 0.7 - (dy / ch) * 0.8, bareH = off(x, y);
    // under the wash the joints are filled: only their shaded side (below and left of a stone) shows dark; a stone's crown up and right takes the light
    let k; if (e < 1.1) k = dy > 0 || dx < 0 ? 0 : 1; else if (s > 0.35 + (p[3] - 0.5) * 0.2) k = 2; else if (e < 2.1 && dy > ch * 0.25 && dx < cw * 0.3) k = 0; else k = 1;
    if (k === 2 && e < 2.2 && dy < 0) k = 3; if (y < y0 + shade) k = Math.max(0, Math.min(k, 2) - 1);
    T.px(x, y, bareH ? at(E.bark, k + 1) : YW[k]); }
  // the edge of the wash where it holds: a lit lip on the bare side's upper right
  for (let y = y0 + 1; y < y1 - 1; y++) for (let x = x0; x < x1; x++) if (!off(x, y) && (off(x - 1, y) || off(x, y + 1))) T.px(x, y, YW[3]); }

// BLUE ENGINEERING BRICK in ENGLISH BOND (the boiler room): courses of 4 px, stretchers (10-11 px) and headers (5-6 px) in alternate courses, hard blue-black
// bricks with a salt-glaze: a glint on the upper right corner of a glazed brick, thin dark joints; soot fanning up the wall over each fire (o.soot [[cx,
// ysource, ytop, half-width]]): bricks a step darker in the fan, two at its heart, the joints in it black.
export const EB = [E.stone[0], E.pool[1], E.pool[2], E.pool[3], E.pool[4]];
export function engBrick(T, x0, y0, x1, y1, o = {}) { const yb = o.yb ?? y1, sd = o.seed ?? 261, soot = o.soot ?? [];
  const SQS = [10, 11, 11], SQH = [5, 6, 5, 5, 6, 5];
  for (let y = y0; y < y1; y++) { const d = yb - 1 - y, row = Math.floor(d / 4), ry = d - row * 4, head = pmod(row, 2) === 1, off = head ? 3 : 0;
    for (let x = x0; x < x1; x++) { const [u, id, LL] = K.seqAt(pmod(x + off, K.PW), head ? SQH : SQS), v = hash(id, row, sd); let c, k;
      // soot: from its source (a boiler's crown) up the wall, widening as it rises, thinning to nothing at its ragged top
      let f = 0; for (const [cx, ys, yt, hw] of soot) { const dxx = Math.abs(pmod(x - cx + W / 2, W) - W / 2), q = (ys - y) / (ys - yt) + (fb(x, sd + 40, y >> 2) - 0.5) * 0.3; if (y > ys || q > 1) continue; const hwq = hw * (0.45 + Math.max(0, q) * 0.55); if (dxx < hwq) f = Math.max(f, dxx < hwq * 0.5 && q < 0.6 ? 2 : 1); }
      if (ry === 3 || u === LL - 1) c = f ? EB[0] : EB[1];
      else { k = (v < 0.3 ? 1 : v > 0.9 ? 3 : 2) - f; if (ry === 0 && u >= LL - 3 && v > 0.78 && !f) k = Math.min(4, k + 1); if (ry === 0 && u === LL - 2 && v > 0.93 && !f) k = 4; c = EB[Math.max(0, k)]; }
      T.px(x, y, c); } } }

// DISTEMPER PLASTER (the head gardener's office): a smooth skim on the castle stone, buff distemper gone dingy; one flat face, a few broad cloud-stains, cracks
// in clusters (from a window corner, over a lintel), a hole where the plaster has fallen to show the coursed stone behind (its lower lip lit, its upper lip
// casting a shadow in); and over the dado a damp tide: the plaster darker under a ragged line, salts blooming white along it.
export const PL = [E.lampstone[1], E.lampstone[2], E.lampstone[3], E.lampstone[4]];
export function plaster(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 341, tide = o.tide ?? 22, holes = o.holes ?? [], cracks = o.cracks ?? [];
  const tl = (x) => y1 - tide + Math.round(4 * Math.sin(x * 2 * Math.PI / W * 3 + sd) + (fb(x, sd + 1) - 0.5) * 10);
  const inHole = (x, y) => holes.some(([hx, hy, rw, rh], i) => { const dx = (pmod(x - hx + W / 2, W) - W / 2 + 0.5) / rw, dy = (y - hy + 0.5) / rh, a = Math.atan2(dy, dx);
    return Math.hypot(dx, dy) < 1 + 0.22 * Math.sin(3 * a + i * 2 + sd) + 0.12 * Math.sin(7 * a + i) - (dy < 0 ? 0.1 : 0); });
  if (holes.length) K.stone(T, x0, y0, x1, y1, { seed: sd + 7, b: 3, tile: true });
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (inHole(x, y)) { if (!inHole(x, y - 1) || !inHole(x, y - 2)) T.px(x, y, K.HS[0]); continue; }
    let k = 1 + (fb2(x, y, sd + 4, 16) > 0.72 ? -1 : 0); if (y > tl(x)) k = 0; if (y >= y0 && y < y0 + 3) k = 0;
    // the broken edge of the coat round a fall: its lower lip faces up into the light, its left lip faces right (lit); the other two in shade
    if (inHole(x + 1, y)) k = 2; if (inHole(x - 1, y) || inHole(x, y + 1)) k = 0; if (inHole(x, y - 1)) k = 3;
    T.px(x, y, PL[k]); }
  for (let x = x0; x < x1; x++) { const y = tl(x); if (y <= y0 || y >= y1 || inHole(x, y)) continue; if (hash(x >> 1, 1, sd) > 0.3) T.px(x, y, PL[2]); if (hash(x >> 2, 2, sd) > 0.6) T.px(x, y - 1, PL[3]); }
  // cracks: from each origin a few jagged runs, branching once, each a dark line with a lit pixel on its upper right now and then
  for (const [cx, cy, n, s0] of cracks) for (let i = 0; i < n; i++) { let x = cx, y = cy, a = (hash(i, 1, s0) - 0.5) * 2.6 + (hash(i, 5, s0) > 0.5 ? 0 : Math.PI) - Math.PI / 2 * 0; const L = 10 + Math.floor(hash(i, 2, s0) * 22);
    for (let j = 0; j < L; j++) { a += (hash(i, j, s0 + 3) - 0.5) * 0.9; x += Math.cos(a); y += Math.sin(a) * 0.8 + 0.25; const xx = Math.round(x), yy = Math.round(y); if (yy < y0 || yy >= y1) break; if (inHole(xx, yy)) break; T.px(xx, yy, PL[0] === T.get(xx, yy) ? E.bark[1] : PL[0]); if (hash(i, j, s0 + 4) > 0.82) T.px(xx + 1, yy - 1, PL[2]);
      if (j === 6 && hash(i, 6, s0) > 0.4) { let bx = x, by = y, ba = a + 0.9; for (let m = 0; m < 8; m++) { ba += (hash(i, m, s0 + 6) - 0.5) * 0.8; bx += Math.cos(ba); by += Math.sin(ba) * 0.8; T.px(Math.round(bx), Math.round(by), PL[0]); } } } } }
