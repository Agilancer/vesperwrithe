// The Bone Yards painter kit (the PAR builder's: background objects `byb_` and, re-exported by `_parallax_kit.mjs`, the parallax strips), so ONE landmark has ONE design
// wherever it stands (the mortuary chapel, the pyre house and its chimney, the watch tower, the lych-gate, the columbarium, the yews are the same builders in both groups).
// The place (docs/briefs/art-boneyards.md): the city's OPEN-AIR burial ground of EARTH, KNAPPED FLINT, YEW, ASH and LIME under the moon. Knapped flint is the voice: split
// nodules in rough courses, each a dark glassy face (deep / stone 0..3) lit along its upper-right lip, a 2 px conchoidal gleam (stone 5) on some, a broken white cortex rind
// (bone 1..2) on others, all sunk in pale lime mortar (limeH 0..1) whose shadow falls down-left of each nodule. Freestone dressings (quoins, jambs, copings, labels) are limeH,
// the lit top only on an arris. Brick only as the pyre house's dressings (hall). Roofs are stone slates in DIMINISHING courses (seen square: a band, never a plane).
// Everything is a FLAT side-on elevation at Straker's scale (64 px): doorway 72 x 42 INSIDE the jambs (frames only, a dark opening, never a leaf), a storey 88..120 for a
// chapel, windows 22..28 x 30..38 (lancets 12..18 x 40..60). Light: the MOON, upper right (tops +2, right faces +1, left faces and feet -1), hard bands. Warmth only in the
// Watch's lanterns, a dim lit pane and the pyre's embers (flagged with `flames`, never baked glow). Outline ink ENV.earth[0], selective. Master ramps only.
import { Img, hash as H0, vnoise, bayer, mix } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, bayer, vnoise, mix };
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const Dp = E.deep, St = E.stone, Lm = E.limeH, Ea = E.earth, Gr = E.grass, Lf = E.leaf, Bk = E.bark, Wd = E.wood, Ir = E.iron, Sk = E.sky, Cd = E.cloud, Mo = E.moon,
  Mi = E.mist, Cp = E.carpet, Fl = E.flame, Hl = E.hall, Bz = E.bronze, Vg = E.verdigris;
export const Bn = Z.bone, Dt = Z.dirt, As = Z.fleshB, Ru = Z.rust, Gb = Z.gambeson;
export const OL = Ea[0];
const ALL = [Dp, St, Lm, Ea, Gr, Lf, Bk, Wd, Ir, Sk, Cd, Mi, Mo, Cp, Fl, Hl, Bz, Vg, Bn, Dt, As, Ru, Gb], WH = new Map();
for (const R of ALL) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
// step a colour along its own ramp (d < 0 darker): a hard band of shade, never noise
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };

// ---- canvas: writes may wrap left-right (parallax strips); `flames` collects ember points, `doors` the openings painted (for measuring); `mask` clips every write ------
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.flames = []; this.doors = []; this.L = []; this.mask = null; }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (this.mask && !this.mask(x, y)) return this; if (this.wrap) x = ((x % this.w) + this.w) % this.w; if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = ((x % this.w) + this.w) % this.w; return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, f ? c(x + i, y + j) : c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) { const col = f ? c(x, y) : c; if (col) this.px(x, y, col); } } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) { const n = fn(c, x, y); if (n) this.px(x, y, n); } } }
  // paint fn() with every write clipped to inside(x, y)
  clip(inside, fn) { const m = this.mask; this.mask = m ? (x, y) => m(x, y) && inside(x, y) : inside; fn(); this.mask = m; }
}
export const shade = (T, x0, y0, x1, y1, d = -1) => T.map(x0, y0, x1, y1, (c) => lit(c, d));
// a moon rim on what is painted inside a box: top edges take the cold light, right edges one step under it
export function rim(T, x0, y0, x1, y1, o = {}) { const top = o.top ?? 1, rt = o.rt ?? 1; const pts = [];
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!T.a(x, y)) continue; if (!T.a(x, y - 1)) pts.push([x, y, top]); else if (!T.a(x + 1, y)) pts.push([x, y, rt]); }
  for (const [x, y, d] of pts) T.px(x, y, lit(T.get(x, y), d)); }

// ---- KNAPPED FLINT ------------------------------------------------------------------------------------------------------------------------------------------------
// one split nodule w x h at (x, y): a rounded glassy face, lit lip on top and right, a dark foot and left, a 2 px gleam, sometimes a white cortex rind; its shadow in the mortar
export function nodule(T, x, y, w, h, o = {}) { const sd = o.seed ?? 1, k = hash(x, y, sd + 31), kind = o.kind ?? (k < 0.12 ? 'cortex' : k < 0.45 ? 'grey' : 'black'), F = o.F ?? St;
  const base = (kind === 'grey' ? 2.3 : 1.3) + (o.dk ?? 0), rind = kind === 'cortex' ? 'face' : hash(x, y, sd + 7) < (o.rind ?? 0.3) ? (hash(x, y, sd + 8) < 0.5 ? 'bl' : 'l') : '';
  const k2 = hash(x, y, sd + 33), cut = (i, j) => ((i === 0 || i === w - 1) && (j === 0 || j === h - 1)) || (w >= 6 && h >= 4 && ((i === 1 && j === 0 && k > 0.5) || (i === w - 2 && j === h - 1 && k < 0.5) || (i === 0 && j === 1 && k2 > 0.6) || (i === w - 1 && j === h - 2 && k2 < 0.3) || (i === w - 2 && j === 0 && k2 > 0.8)));
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (cut(i, j)) continue; let t = base; if (j === 0 || (j === 1 && cut(i, 0))) t += 1.2; else if (i === w - 1 || (i === w - 2 && cut(w - 1, j))) t += 0.7; if (j === h - 1) t -= 0.8; else if (i === 0) t -= 0.5;
    let c = at(F, t);
    if (rind === 'face') c = j === 0 ? Bn[2] : j === h - 1 || i === 0 ? Bn[0] : (i >= 1 && i < w - 2 && j >= 1 && j < h - 1 && w >= 6 ? at(F, 1.6) : Bn[1]);
    else if (rind === 'bl' && (j === h - 1 || (i === 0 && j >= h - 3)) && i < w - 2) c = Bn[1];
    else if (rind === 'l' && i === 0 && j > 0 && j < h - 1) c = Bn[1];
    T.px(x + i, y + j, c); }
  if (kind !== 'cortex' && w >= 5 && h >= 4 && hash(x, y, sd + 5) < (o.gleam ?? 0.45)) { T.px(x + w - 3, y + 1, F[5]); T.px(x + w - 2, y + 1, F[4]); }
  if (o.shadow !== false) { for (let i = 1; i < w; i++) { const c = T.get(x + i - 1, y + h); if (WH.get(c)?.[0] === Lm) T.px(x + i - 1, y + h, lit(c, -1)); } } }
// lay `n` widths along a run that closes exactly on `per` px (a wrapping wall), or open-ended
function runs(x0, len, sd, wmin, wmax, gap, per) { const out = []; let x = x0, guard = 0; while (x < x0 + len && guard++ < 999) { const w = wmin + Math.floor(hash(x, sd, 41) * (wmax - wmin + 1)); out.push([x, w]); x += w + gap + (hash(x, sd, 43) > 0.8 ? 1 : 0); }
  if (per && out.length > 1) { const end = x0 + per; const last = out[out.length - 1]; if (last[0] + last[1] + gap > end) { const room = end - gap - last[0]; if (room >= wmin - 1) last[1] = room; else { out.pop(); const p = out[out.length - 1]; p[1] = Math.min(wmax + 2, end - gap - p[0]); } } }
  return out; }
// coursed knapped flint over a box: courses `ch` tall counted up from `ref`, nodules 4..8 wide in lime mortar. o.gal: galleted (wide joints pressed full of 2 px chips);
// o.dk shifts the flint darker (smoke, distance); o.mort the mortar tone on limeH; o.period: close every course exactly on that width (a wall round the whole wrap)
export function flint(T, x0, y0, x1, y1, o = {}) { const ch = o.ch ?? 7, sd = o.seed ?? 1, ref = o.ref ?? y1, gal = !!o.gal, mt = o.mort ?? 1, gap = gal ? 2 : 1;
  T.clip((x, y) => x >= x0 && y >= y0 && y < y1 && x < x1 && (!o.mask || o.mask(x, y)), () => {
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(Lm, mt - (vnoise(x / 5, y / 3, sd + 3) < 0.42 || (o.damp !== false && y > ref - (o.damp ?? 14) + (hash(x >> 2, 5, sd) * 4 | 0)) ? 1 : 0)));
    for (let r = 0; ; r++) { const cb = ref - r * ch, ct = cb - ch; if (cb <= y0) break; if (ct >= y1) continue; const sx = x0 - Math.floor(hash(r, 1, sd) * 6);
      for (const [x, w] of runs(sx, (x1 - x0) + 8, sd * 131 + r, o.wmin ?? 3, o.wmax ?? 9, gap, o.period)) { const big = hash(x, r, sd + 2), jy = big > 0.6 ? 0 : 1, h = ch - 1 - jy - (gal ? 1 : 0) - (w <= 4 && big < 0.4 ? 1 : 0);
        nodule(T, x, ct + jy, w, h, { seed: sd, dk: o.dk, gleam: o.gleam, rind: o.rind });
        if (gal) for (let k = 0; k < 2; k++) if (hash(x, r, sd + 9 + k) < 0.55) { const gx = x + w + (k ? 0 : 0), gy = ct + 1 + Math.floor(hash(x, r, sd + 11 + k) * (ch - 3)); T.px(gx, gy, at(St, 1 + (o.dk ?? 0))); T.px(gx, gy + 1, at(St, 0.6 + (o.dk ?? 0))); } } } }); }
// FLUSHWORK: a chequer of squares (sz) of squared knapped flint and pale freestone, set flush in fine joints
export function flush(T, x0, y0, x1, y1, o = {}) { const sz = o.sz ?? 8, sd = o.seed ?? 2, ref = o.ref ?? y1, ox = o.ox ?? x0, dk = o.dk ?? 0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (o.mask && !o.mask(x, y)) continue; const d = ref - 1 - y, row = Math.floor(d / sz), ry = d - row * sz, s = x - ox + 4096, col = Math.floor(s / sz), rx = s - col * sz;
    const isF = ((row + col) & 1) === 0; let c;
    if (ry === sz - 1 || rx === 0) c = at(Lm, 0 + (dk < 0 ? 0 : 0));
    else if (isF) { const kq = hash(col, row, sd), iy = sz - 2 - ry, sp = 1 + Math.floor(kq * (sz - 3)), jn = kq < 0.5 ? (rx === sp && iy > 0) : (iy === sp - 1 && rx > 1); // a panel of fitted black flint: one fine joint, a lit top, a gleam
      c = jn ? Dp[0] : at(St, 1.1 + (iy === 0 ? 1 : 0) + (rx === sz - 1 ? 0.5 : 0) + (rx === 1 ? -0.4 : 0) + (hash(col, row, sd + 1) < 0.3 ? 0.7 : 0) + dk); if (iy === 1 && (rx === sz - 3 || rx === sz - 2) && hash(col, row, sd + 2) > 0.45) c = St[5]; }
    else c = at(Lm, (o.fs ?? 1.3) + (ry === sz - 2 ? 0.9 : 0) + (ry === 0 ? -0.7 : 0) + (rx === sz - 1 ? 0.4 : 0) + (hash(col, row, sd + 5) > 0.8 ? -0.5 : 0) + dk);
    T.px(x, y, c); } }
// FREESTONE: dressed blocks (ch tall, bw long, broken joint), limeH, weather streaks below some joints; tone `b`; the top arris lit only where o.lit
export function ashlar(T, x0, y0, x1, y1, o = {}) { const ch = o.ch ?? 9, bw = o.bw ?? 22, sd = o.seed ?? 4, ref = o.ref ?? y1, b = o.b ?? 1.6, R = o.R ?? Lm, ox = o.ox ?? x0;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / ch), ry = d - row * ch, off = (row & 1) * Math.round(bw / 2) + Math.floor(hash(row, 3, sd) * 5);
    for (let x = x0; x < x1; x++) { if (o.mask && !o.mask(x, y)) continue; const s = x - ox + off + 4096, k = Math.floor(s / bw), lx = s - k * bw, hv = hash(k, row, sd); let t = b + (hv < 0.2 ? -0.5 : hv > 0.85 ? 0.4 : 0);
      if (ry === ch - 1) t += (o.lit ?? 0.6); if (lx === bw - 1) t += 0.4; if (ry === 0 || lx === 0) t = b - 1.2; else if (o.streak && hash(k, row, sd + 7) > 0.8 && lx > 3 && lx < 6 && ry < ch - 2) t -= 0.8; // a rain streak under the joint above (only where a coping or sill drips: o.streak)
      T.px(x, y, at(R, t)); } } }
// a lit dressed band (a string course, coping, sill, plinth): top row lit, a dark under-row; d px proud (its shadow drops onto the wall under it)
export function band(T, x0, x1, y, h = 3, o = {}) { const R = o.R ?? Lm, b = o.b ?? 1.7; for (let j = 0; j < h; j++) for (let x = x0; x < x1; x++) T.px(x, y + j, at(R, j === 0 ? b + 1.2 : j === h - 1 ? b - 0.9 : b + (x >= x1 - 2 ? 0.5 : 0) + (hash(x >> 3, j, 77) > 0.85 ? -0.5 : 0)));
  if (o.drop !== false) for (let x = x0 + 1; x < x1 - 1; x++) { const c = T.get(x, y + h); if (c >>> 24) T.px(x, y + h, lit(c, -1)); } }
// freestone quoins up a corner (long 12 / short 7 alternating, 8 tall); side 'l' grows right from x, 'r' grows left from x
export function quoins(T, x, y0, yb, side = 'l', o = {}) { const ch = o.ch ?? 8, lw = o.lw ?? 12, sw = o.sw ?? 7, b = o.b ?? 1.3, R = o.R ?? Lm;
  for (let r = 0, y = yb; y > y0; r++, y -= ch) { const w = r & 1 ? sw : lw, top = Math.max(y0, y - ch); for (let yy = top; yy < y; yy++) for (let i = 0; i < w; i++) { const X = side === 'l' ? x + i : x - 1 - i; let t = b; if (yy === top) t += 1; if (yy === y - 1) t = b - 1.1; if (side === 'r' && i === 0) t += 0.8; if (side === 'l' && i === 0) t -= 0.5; if ((side === 'l' && i === w - 1) || (side === 'r' && i === w - 1)) t = b - 1.1; T.px(X, yy, at(R, t)); } } }
// soot-dark brick dressings (the pyre house): courses 4, bricks 9, hall ramp
export function brick(T, x0, y0, x1, y1, o = {}) { const ch = o.ch ?? 4, bw = o.bw ?? 9, sd = o.seed ?? 9, ref = o.ref ?? y1, b = o.b ?? 2.4, ox = o.ox ?? x0;
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / ch), ry = d - row * ch, off = (row & 1) * (bw >> 1); for (let x = x0; x < x1; x++) { if (o.mask && !o.mask(x, y)) continue; const s = x - ox + off + 4096, k = Math.floor(s / bw), lx = s - k * bw, hv = hash(k, row, sd);
    T.px(x, y, ry === 0 || lx === 0 ? Dp[1] : at(Hl, b + (hv < 0.25 ? -0.8 : hv > 0.85 ? 0.6 : 0) + (ry === ch - 1 ? 0.3 : 0))); } } }

// ---- ROOFS: stone slates in diminishing courses (a band seen square), crested ridge, eave shadow ------------------------------------------------------------------
// band from yTop to yb between x0 and x1 (o.hip insets the top for a hipped end); o.R the slate ramp (stone), o.moss tufts on the lower courses
export const SL = [Dp[0], Dp[2], Ea[3], Lm[0], Lm[1], Lm[2]]; // the stone-slate ramp: warm grey limestone slates with dark lips (all master colours)
export function slates(T, x0, x1, yTop, yb, o = {}) { const sd = o.seed ?? 6, R = o.R ?? SL, b = o.b ?? 2.7, hipL = o.hipL ?? o.hip ?? 0, hipR = o.hipR ?? o.hip ?? 0, H = yb - yTop;
  const rows = []; { let y = yb, ch = o.ch0 ?? 7; while (y > yTop) { const c = Math.max(3, Math.round(ch)); rows.push([Math.max(yTop, y - c), y]); y -= c; ch -= o.dim ?? 0.5; } }
  rows.forEach(([ya, yz], r) => { const sw = Math.max(5, 12 - r), off = Math.floor(hash(r, 2, sd) * sw);
    for (let y = ya; y < yz; y++) { const q = (yb - y) / Math.max(1, H), xa = x0 + Math.round(hipL * q), xb = x1 - Math.round(hipR * q);
      for (let x = xa; x < xb; x++) { if (o.mask && !o.mask(x, y)) continue; const s = x - x0 + off + 4096, k = Math.floor(s / sw), lx = s - k * sw, hv = hash(k, r, sd); let t = b + (hv < 0.25 ? -0.5 : hv > 0.85 ? 0.4 : 0);
        if (y === yz - 1) t = 1.2; else if (lx === 0) t = b - 1.2; else if (y === ya && hv > 0.4) t += 0.6; if (x >= xb - 2) t += 0.6;
        let c = at(R, t); if (o.moss && r < 4 && hash(x >> 2, r, sd + 4) > 0.86 && y >= yz - 3 && lx > 1) c = at(Gr, 1 + (y === yz - 3 ? 1 : 0)); T.px(x, y, c); } } });
  if (o.ridge !== false) { const xa = x0 + hipL, xb = x1 - hipR; for (let x = xa - 1; x <= xb; x++) { const k = ((x - xa) % 8 + 8) % 8; if (k < 7) T.px(x, yTop - 3, at(R, k >= 4 ? 4.4 : 3.6)); T.px(x, yTop - 2, at(R, k === 7 ? 2 : 3.4 + (k >= 5 ? 0.6 : 0))); T.px(x, yTop - 1, at(R, k === 7 ? 1 : 2.6)); } }
  if (o.eave !== false) for (let x = x0 - 1; x < x1 + 1; x++) { T.px(x, yb, Dp[0]); const c = T.get(x, yb + 1); if (c >>> 24) T.px(x, yb + 1, lit(c, -1)); } }

// a flat gable end: a triangle from (x0, yb) to (x1, yb) with its apex `h` higher, filled by fill(xa, ya, xb, yb, mask), freestone coping on the rakes, kneelers, a finial
export function gable(T, x0, x1, yb, h, o = {}) { const cx = (x0 + x1) / 2, hw = (x1 - x0) / 2, top = yb - h, inside = (x, y) => y < yb && y >= top + Math.abs(x + 0.5 - cx) / hw * h;
  (o.fill ?? ((a, b, c, d, m) => flint(T, a, b, c, d, { seed: o.seed ?? 5, mask: m })))(Math.floor(x0), top, Math.ceil(x1), yb, inside);
  const cw = o.cope ?? 3; for (let x = Math.floor(x0) - 2; x < x1 + 2; x++) { const ye = top + Math.abs(x + 0.5 - cx) / hw * h; for (let j = 0; j < cw + 1; j++) { const y = Math.round(ye) - cw + j; if (y > yb - 1) continue; T.px(x, y, j === 0 ? at(Lm, 2.6) : j === cw ? at(Lm, 0.3) : at(Lm, x > cx ? 2 : 1.5)); } }
  for (const s of [-1, 1]) { const kx = s < 0 ? Math.floor(x0) - 4 : Math.ceil(x1) - 3; ashlar(T, kx, yb - 7, kx + 7, yb, { ch: 7, bw: 7, b: 1.8, seed: 3 }); T.hline(kx, kx + 6, yb - 7, Lm[3]); }
  if (o.finial === 'cross') { T.rect(Math.round(cx) - 1, top - cw - 12, 3, 12, Lm[1]); T.rect(Math.round(cx) - 4, top - cw - 9, 9, 3, Lm[1]); T.vline(Math.round(cx) + 1, top - cw - 12, top - cw - 1, Lm[2]); T.hline(Math.round(cx) - 4, Math.round(cx) + 4, top - cw - 9, Lm[3]); }
  else if (o.finial === 'ball') { T.rect(Math.round(cx) - 2, top - cw - 4, 5, 4, Lm[1]); T.poly([[cx - 3.5, top - cw - 10], [cx + 3.5, top - cw - 10], [cx + 3.5, top - cw - 5], [cx - 3.5, top - cw - 5]], (x, y) => at(Lm, 1.4 + (x > cx ? 1 : 0) + (y < top - cw - 8 ? 0.8 : 0))); }
  return { top, cx, inside }; }

// ---- OPENINGS (frames round a dark opening; never a leaf) --------------------------------------------------------------------------------------------------------
// the dark inside of an opening: deepest under the head, a dull floor glint at the foot
export const darkIn = (T, x0, y0, x1, y1, topFn, o = {}) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (topFn && y < topFn(x)) continue; const q = (y - y0) / Math.max(1, y1 - y0); T.px(x, y, o.lit ? at(Wd, (q > 0.6 ? 2.2 : 1.5) - (x < x0 + 2 ? 0.6 : 0)) : at(Dp, q < 0.35 ? 0 : q > 0.9 ? 1.6 : 1)); } };
// the head profile of the arches the yards use: 'tudor' (four-centred), 'pointed' (two-centred, k scales the rise), 'round', 'flat'
export function archTop(kind, cx, hw, ys, o = {}) { const rise = o.rise ?? (kind === 'tudor' ? Math.round(hw * 0.62) : kind === 'round' ? hw : kind === 'pointed' ? Math.round(0.866 * 2 * hw * (o.k ?? 1)) : 0);
  if (kind === 'tudor') { const r1 = Math.min(hw * 0.4, rise * 0.5), c1 = hw - r1; return (x) => { const dx = Math.abs(x + 0.5 - cx); if (dx >= c1) return Math.round(ys - Math.sqrt(Math.max(0, r1 * r1 - (dx - c1) ** 2))); return Math.round(ys - r1 - (rise - r1) * (1 - dx / c1)); }; }
  if (kind === 'round') return (x) => { const dx = Math.abs(x + 0.5 - cx); return Math.round(ys - Math.sqrt(Math.max(0, hw * hw - dx * dx)) * rise / hw); };
  if (kind === 'pointed') { const R = 2 * hw; return (x) => { const dx = Math.min(hw, Math.abs(x + 0.5 - cx)); return Math.round(ys - Math.sqrt(Math.max(0, R * R - (hw + dx) ** 2)) * (o.k ?? 1)); }; }
  return () => ys; }
// an ARCH OF VOUSSOIRS (opaque, radial joints, long and short stones so the walling is cut round a stepped extrados, a keystone, a mortar joint outside it) on
// IMPOSTS at the springing (ys). kind 'round' (rise o.rise: under hw it is segmental-looking) or 'pointed'; o.imp false for a relieving arch. Returns the intrados.
export function voussoirs(T, cx, ys, hw, o = {}) { const kind = o.kind ?? 'round', vw = o.vw ?? 6, R = o.R ?? Lm, b = o.b ?? 1.3, k = o.k ?? 1;
  const rise = o.rise ?? (kind === 'pointed' ? Math.round(0.866 * 2 * hw * k) : hw), ry = kind === 'pointed' ? k : rise / hw, tf = archTop(kind, cx, hw, ys, { rise, k });
  const r0 = kind === 'pointed' ? 2 * hw : hw, span = kind === 'pointed' ? 2 * Math.PI / 3 : Math.PI, n = o.n ?? (2 * Math.round(span * (r0 + vw / 2) / 2 / (o.sw ?? 7)) + 1), L = span * (r0 + vw / 2);
  const polar = (x, y) => { const dx = x + 0.5 - cx, dy = (ys - y - 0.5) / ry; if (kind === 'pointed') { const ax = hw + Math.abs(dx), r = Math.hypot(ax, dy), a = Math.atan2(dy, ax) / (Math.PI / 3); return [r, dx < 0 ? a * 0.5 : 1 - a * 0.5]; } return [Math.hypot(dx, dy), 1 - Math.atan2(dy, dx) / Math.PI]; };
  const ext = (i) => (i === (n >> 1) ? 3 : (i & 1) ? 0 : 2), top = Math.floor(ys - (kind === 'pointed' ? Math.sqrt(Math.max(0, (r0 + vw + 4) ** 2 - hw * hw)) * k : (r0 + vw + 4) * ry)) - 1;
  for (let y = top; y < ys; y++) for (let x = Math.floor(cx - hw - vw - 4); x < cx + hw + vw + 4; x++) { if (y >= tf(x) && Math.abs(x + 0.5 - cx) < hw) continue; const [r, t] = polar(x, y); if (r < r0 || t < 0 || t > 1) continue;
    const i = Math.min(n - 1, Math.floor(t * n)), ro = r0 + vw + ext(i); if (r >= ro + 1) continue; if (r >= ro) { T.px(x, y, at(R, b - 1.3)); continue; } // the joint round the extrados
    const jt = Math.abs(t * n - Math.round(t * n)) * L / n < 0.55 && Math.round(t * n) > 0 && Math.round(t * n) < n; let v = b + (hash(i, 3, o.seed ?? 5) - 0.5) * 0.7 + (i === (n >> 1) ? 0.3 : 0);
    if (r >= ro - 1 && t > 0.3) v += 0.9; else if (r < r0 + 1) v = b - 0.8; T.px(x, y, jt ? at(R, b - 1.3) : at(R, v)); }
  if (o.imp !== false) for (const s of [-1, 1]) { const xa = s < 0 ? Math.round(cx - hw - vw - 2) : Math.round(cx + hw), xb = s < 0 ? Math.round(cx - hw) : Math.round(cx + hw + vw + 2);
    for (let j = 0; j < 4; j++) for (let x = xa; x < xb; x++) T.px(x, ys + j, at(R, j === 0 ? b + 1.2 : j === 3 ? b - 1.1 : b + 0.2 + (x === xb - 1 ? 0.5 : 0))); }
  return tf; }
// a FLAT GABLE END in one value (a pediment, a gablet, a cap): its right verge lit, its left verge a step up, a shadow line under it
export function flatTri(T, x0, x1, yb, h, o = {}) { const R = o.R ?? Lm, b = o.b ?? 1.4, cx = (x0 + x1) / 2, hw = (x1 - x0) / 2;
  for (let y = Math.floor(yb - h); y < yb; y++) { const e = (y + 0.5 - (yb - h)) / h * hw; for (let x = Math.round(cx - e); x < Math.round(cx + e); x++) T.px(x, y, at(R, x >= Math.round(cx + e) - 1 ? b + 1 : x === Math.round(cx - e) ? b + 0.5 : b)); }
  if (o.under !== false) T.hline(Math.round(x0), Math.round(x1) - 1, yb, at(R, b - 1.2)); }
// a DRUM in flint: the walling laid on the unrolled face and wrapped round (nodules and courses narrow toward both edges), its value banded across the width
// (the shade side two steps down, a lit band on the moon side, the limb a step down again); o.bands: freestone courses at these heights above yb
export function drumFlint(T, cx, yTop, yb, d, o = {}) { const r = d / 2, U = Math.round(Math.PI * r), tmp = new Cv(U, yb - yTop + 1);
  flint(tmp, 0, 0, U, yb - yTop, { seed: o.seed ?? 3, ref: yb - yTop, ch: o.ch ?? 6, gal: o.gal, wmin: o.wmin, wmax: o.wmax, dk: o.dk, mort: o.mort });
  for (const by of o.bands ?? []) band(tmp, 0, U, yb - yTop - by, 3, { b: 1.3 });
  const x0 = Math.round(cx - r); for (let x = x0; x < x0 + d; x++) { const u = cl((x + 0.5 - cx) / r, -0.999, 0.999), s = Math.floor((Math.asin(u) / Math.PI + 0.5) * U), dd = u < -0.78 ? -2 : u < -0.3 ? -1 : u < 0.5 ? 0 : u < 0.86 ? (o.lift ?? 1) : (o.lift ?? 1) - 1;
    for (let y = yTop; y < yb; y++) { const c = tmp.get(s, y - yTop); if (c >>> 24) T.px(x, y, lit(c, dd)); } }
  return { x0, x1: x0 + d }; }
// a doorway FRAME: the opening is w x h INSIDE freestone jambs (J wide, chamfered), head `kind`, a square label with label stops over a tudor head, voussoirs round a round one.
// Records the opening in T.doors. o.lit: a dim warm interior.
export function doorway(T, cx, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, kind = o.kind ?? 'tudor', J = o.J ?? 6, hw = w / 2, x0 = Math.round(cx - hw), x1 = x0 + w, top = yb - h;
  const rise = o.rise ?? (kind === 'tudor' ? 15 : kind === 'round' ? hw : kind === 'pointed' ? Math.round(1.6 * hw) : 0), ys = top + rise, tf = archTop(kind, cx, hw, ys, { rise }); T.doors.push({ cx, yb, w, h, kind, x0, x1, y0: top });
  const R = o.R ?? Lm, b = o.b ?? 1.3;
  // jambs: stones of 8..12 rows, the opening's lit chamfer on the left jamb, a dark chamfer on the right
  for (const s of [-1, 1]) { const ja = s < 0 ? x0 - J : x1; let y = yb, r = 0; while (y > ys - 2) { const c = 8 + Math.floor(hash(r, s, 5) * 5), ya = Math.max(ys - 2, y - c); for (let yy = ya; yy < y; yy++) for (let i = 0; i < J; i++) { let t = b + (yy === ya ? 0.8 : 0); if (yy === y - 1) t = b - 1; if (s < 0 && i === J - 1) t = b + 1.4; if (s > 0 && i === 0) t = b - 1.2; if (s > 0 && i === J - 1) t += 0.6; T.px(ja + i, yy, at(R, t)); } y = ya; r++; } }
  if (kind === 'tudor' || kind === 'flat') { const hy = top - (o.head ?? 7); // the head stone carved with the arch, sunk spandrels
    for (let y = hy; y < ys; y++) for (let x = x0 - J; x < x1 + J; x++) { if (x >= x0 && x < x1 && y >= tf(x)) continue; const inSp = x >= x0 - 1 && x < x1 + 1 && y > hy + 1 && y < tf(x) - 1; let t = inSp ? b - 0.6 : b + 0.1; if (y === hy) t = b + 1.2; if (inSp && y === tf(x) - 2) t = b + 0.8; if (x >= x1 + J - 1) t += 0.6; T.px(x, y, at(R, t)); }
    if (o.label !== false) { const ly = hy - 3; for (let x = x0 - J - 3; x < x1 + J + 3; x++) { T.px(x, ly, at(R, b + 1.5)); T.px(x, ly + 1, at(R, b + 0.4)); T.px(x, ly + 2, at(R, b - 0.9)); } for (const sx of [x0 - J - 3, x1 + J]) for (let y = ly; y < ly + 9; y++) for (let i = 0; i < 3; i++) T.px(sx + i, y, at(R, (i === 2 ? b + 0.6 : b) + (y === ly + 8 ? -1 : 0))); } }
  else if (kind === 'round' || kind === 'pointed') voussoirs(T, cx, ys, hw, { kind, rise, vw: o.vw ?? 6, R, b, n: o.vn, k: kind === 'pointed' ? rise / (0.866 * 2 * hw) : 1 });
  darkIn(T, x0, top, x1, yb, tf, { lit: o.lit });
  return { x0, x1, top, tf }; }
// a lancet (or a pair under one label): pointed head, chamfered freestone surround (3), hood mould, diamond-leaded dark glass (or a dim warm pane), sill
export function lancet(T, cx, y0, w, h, o = {}) { const hw = w / 2, rise = Math.round(0.866 * w * (o.k ?? 1)), ys = y0 + rise, y1 = y0 + h, tf = archTop('pointed', cx, hw, ys, { k: o.k ?? 1 }), sw = o.sw ?? 3, R = o.R ?? Lm, b = o.b ?? 1.6;
  const of = archTop('pointed', cx, hw + sw, ys, { k: (o.k ?? 1) }), x0 = Math.round(cx - hw), x1 = x0 + w;
  for (let y = of(cx) - 2; y < y1 + 2; y++) for (let x = x0 - sw; x < x1 + sw; x++) { if (y < of(x)) continue; const inO = x >= x0 && x < x1 && y >= tf(x) && y < y1; if (inO) continue; if (y >= y1) { T.px(x - 1, y, at(R, y === y1 ? b + 1.3 : b - 0.8)); if (x === x1 + sw - 1) T.px(x + 1, y, at(R, y === y1 ? b + 1.3 : b - 0.8)); continue; }
    let t = b + (x >= x1 ? 0.5 : 0); if (y === of(x)) t += 1.1; if (x === x0 - 1 && y > ys) t = b + 1.2; if (x === x1 && y > ys) t = b - 1.1; T.px(x, y, at(R, t)); }
  if (o.hood !== false) { const hf = archTop('pointed', cx, hw + sw + 2, ys, { k: o.k ?? 1 }); for (let x = x0 - sw - 2; x < x1 + sw + 2; x++) { const y = hf(x); T.px(x, y, at(R, b + 1.4)); T.px(x, y + 1, at(R, b - 0.8)); } T.rect(x0 - sw - 3, ys, 2, 4, at(R, b)); T.rect(x1 + sw + 1, ys, 2, 4, at(R, b + 0.6)); }
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (y < tf(x)) continue; const p = o.pitch ?? 5, ld = ((x - x0 + y) % p === 0) || ((x - x0 - y + 400) % p === 0);
    T.px(x, y, o.lit ? (ld ? at(Wd, 0.6) : at(Wd, ((y - y0) / h > 0.6 ? 2.6 : 2) - (o.dim ? 0.7 : 0))) : ld ? Dp[0] : at(St, (x > x0 + w * 0.55 && (y - y0) < h * 0.4) ? 2 : 1)); }
  if (o.bars) for (let x = x0 + 3; x < x1 - 1; x += 5) for (let y = tf(x); y < y1; y++) T.px(x, y, at(Ir, 2.2));
  return { x0, x1, y0, y1, ys }; }
// a square-headed window: freestone lintel and sill, an iron-barred dark light (or a dim warm pane), chamfered reveals
export function sqWin(T, cx, y0, w = 24, h = 32, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, y1 = y0 + h, R = o.R ?? Lm, b = o.b ?? 1.6;
  for (let y = y0 - 6; y < y0; y++) for (let x = x0 - 4; x < x1 + 4; x++) T.px(x, y, at(R, y === y0 - 6 ? b + 1.3 : y === y0 - 1 ? b - 1 : b + (x >= x1 + 2 ? 0.5 : 0) + ((x - x0 + 40) % 11 === 0 ? -1 : 0)));
  for (let y = y1; y < y1 + 3; y++) for (let x = x0 - 3; x < x1 + 3; x++) T.px(x, y, at(R, y === y1 ? b + 1.2 : y === y1 + 2 ? b - 1 : b));
  for (let y = y0; y < y1; y++) { T.px(x0 - 2, y, at(R, b)); T.px(x0 - 1, y, at(R, b + 1)); T.px(x1, y, at(R, b - 1)); T.px(x1 + 1, y, at(R, b + 0.5)); }
  if (o.lit) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, at(Wd, (y - y0) / h > 0.55 ? 3 - (o.dim ? 1 : 0) : 2.2 - (o.dim ? 0.8 : 0))); T.rect(Math.round(cx) - 1, y0, 2, h, Dp[1]); T.rect(x0, y0 + Math.round(h * 0.4), w, 2, Dp[1]); }
  else { darkIn(T, x0, y0, x1, y1); if (o.bars !== false) for (let x = x0 + 3; x < x1 - 1; x += 6) { T.vline(x, y0, y1 - 1, Ir[2]); T.vline(x + 1, y0, y1 - 1, Ir[1]); } if (o.mull) T.rect(Math.round(cx) - 1, y0, 3, h, (x, y) => at(R, x === Math.round(cx) + 1 ? b + 0.6 : b)); } }
// a small dim warm pane in a far wall (painted after the fog): two warm values, a glazing bar
export function ember(T, x, y, w = 4, h = 6, o = {}) { const dim = o.dim ?? 0.5; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Wd, (j > h * 0.5 ? 2.8 : 2.1) - dim)); if (w >= 6) for (let j = 0; j < h; j++) T.px(x + (w >> 1), y + j, Dp[1]); }

// ---- MASSES -------------------------------------------------------------------------------------------------------------------------------------------------------
// a buttress seen square (it projects toward us): flint face between freestone quoined edges, `stages` set-offs with sloped weatherings, a gableted cap
export function buttress(T, cx, yTop, yb, o = {}) { const w = o.w ?? 14, x0 = Math.round(cx - w / 2), x1 = x0 + w, n = o.stages ?? 2, b = o.b ?? 1.05;
  for (let y = yTop + 3; y < yb; y++) for (let k = 1; k <= 3; k++) { const c = T.get(x0 - k, y); if (c >>> 24) T.px(x0 - k, y, lit(c, k === 3 && (y & 1) ? 0 : -1)); } // its shadow on the wall to the left: it stands out toward us
  ashlar(T, x0, yTop, x1, yb, { ch: 8, bw: w, b, seed: o.seed ?? cx, ox: x0 + (o.ox ?? 3), lit: 0.4 }); for (let y = yTop; y < yb; y++) { T.px(x0, y, at(Lm, b - 0.8)); T.px(x1 - 1, y, at(Lm, b + 0.9)); }
  for (let k = 1; k <= n; k++) { const y = Math.round(yb - (yb - yTop) * k / (n + 1)); for (let j = 0; j < 5; j++) for (let x = x0 - 1; x < x1 + 1; x++) T.px(x, y + j, j === 4 ? Dp[1] : at(Lm, j === 0 ? b + 1.5 : b + 1 - j * 0.3 + (x >= x1 - 1 ? 0.5 : 0))); }
  T.rect(x0 - 1, yTop, w + 2, 3, (x, y) => at(Lm, y === yTop ? b + 1.2 : b + 0.3 + (x === x1 ? 0.6 : 0))); flatTri(T, x0 - 1, x1 + 1, yTop, Math.round(3 + w * 0.6), { b: b + 0.3, under: false }); T.hline(x0 - 1, x1, yTop + 3, Dp[1]); }
// a bell hung side-on: crown, shoulder, waist, flared sound-bow and lip, canons on top; bronze lit on the right, verdigris weeping from the shoulder
export function bell(T, cx, y0, h = 12, o = {}) { const w = Math.round(h * (o.wr ?? 0.95)), R = o.R ?? Bz, b = o.b ?? 2.2;
  const prof = (t) => t < 0.12 ? 0.42 : t < 0.55 ? 0.45 + (t - 0.12) * 0.12 : t < 0.8 ? 0.5 + (t - 0.55) * 0.75 : 0.69 + (t - 0.8) * 1.55;
  for (let j = 0; j < h; j++) { const t = (j + 0.5) / h, hw = Math.max(1.5, prof(t) * w); for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; let tt = b + u * 1.1 - (j === h - 1 ? 1 : 0) + (t > 0.78 && t < 0.88 ? 0.6 : 0) + (u > 0.3 && u < 0.65 && t > 0.15 && t < 0.78 ? 0.9 : 0);
    let c = at(R, tt); if (o.vg !== false && j > 1 && j < h - 3 && u < 0.2 && u > -0.75 && ((x * 3 + (j >> 1)) % 4 === 0 || hash(x >> 1, j >> 2, 3) > 0.7)) c = at(Vg, 1 + (u > -0.2 ? 1 : 0)); T.px(x, y0 + j, c); } }
  T.rect(Math.round(cx) - 2, y0 - 2, 4, 2, at(R, b - 0.5)); T.px(Math.round(cx) + 1, y0 - 2, at(R, b + 1)); }

// a bell-cote: a small double-pitched freestone frame on a gable apex, an arched opening with the bell hung on its headstock; returns its top
export function bellcote(T, cx, yb, o = {}) { const w = o.w ?? 22, h = o.h ?? 28, x0 = Math.round(cx - w / 2), x1 = x0 + w, ow = o.ow ?? 12, top = yb - h;
  ashlar(T, x0, top + 6, x1, yb, { ch: 6, bw: 9, b: 1.6, seed: 31 }); const ys = yb - 8 - (o.oh ?? 12), tf = archTop('round', cx, ow / 2, ys);
  flatTri(T, x0 - 2, x1 + 2, top + 7, 11, { b: 1.6 });
  darkIn(T, Math.round(cx - ow / 2), ys - ow / 2 - 1, Math.round(cx + ow / 2), yb - 6, tf); T.rect(Math.round(cx - ow / 2) - 1, ys - 1, ow + 2, 2, at(Wd, 1)); bell(T, cx, ys + 2, o.bh ?? 9);
  T.rect(x0 - 1, yb - 6, w + 2, 2, Lm[2]); T.rect(Math.round(cx) - 1, top - 11, 2, 7, Ir[2]); T.rect(Math.round(cx) - 3, top - 9, 6, 2, Ir[2]); T.px(Math.round(cx), top - 11, Ir[3]); return top - 11; }
// a tall square chimney (the Ashwardens' pyre stacks): flint shaft with brick quoins, freestone bands, a corbelled brick cap, soot darkening upward; returns its mouth y
export function chimney(T, cx, yb, w, h, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, top = yb - h, sd = o.seed ?? cx;
  flint(T, x0, top, x1, yb, { seed: sd, ref: yb, ch: 6, dk: o.dk ?? -0.3, wmax: 6 }); quoins(T, x0, top, yb, 'l', { lw: 7, sw: 4, ch: 6, b: 1.0 }); quoins(T, x1, top, yb, 'r', { lw: 7, sw: 4, ch: 6, b: 1.4 });
  band(T, x0 - 2, x1 + 2, top - 3, 3, { b: 1.5 }); // the cap course the lantern stands on
  const lw = w + 4, lx0 = Math.round(cx - lw / 2), lh = o.lh ?? 14, ly0 = top - 3 - lh; // the lantern ventilator: oak corner posts, louvre boards over the dark, soot above them
  for (let y = ly0; y < top - 3; y++) for (let x = lx0; x < lx0 + lw; x++) { const post = x < lx0 + 3 || x >= lx0 + lw - 3; T.px(x, y, post ? at(Wd, 1.5 + (x === lx0 + lw - 1 ? 1 : x === lx0 ? -0.6 : 0)) : (y - ly0) % 4 < 2 ? Dp[0] : at(Wd, (y - ly0) % 4 === 2 ? 1.6 : 0.9)); }
  T.rect(lx0 - 2, ly0 - 2, lw + 4, 2, (x, y) => at(Wd, y === ly0 - 2 ? 2.4 : 1.2)); const rh = Math.round(lw * 0.42); flatTri(T, lx0 - 3, lx0 + lw + 3, ly0 - 2, rh, { R: SL, b: 2.4 }); // its slate gable, one value
  T.rect(Math.round(cx) - 1, ly0 - 2 - rh - 5, 2, 5, Ir[2]); T.px(Math.round(cx), ly0 - 2 - rh - 6, Ir[3]);
  shade(T, x0, top, x1, top + Math.round(h * 0.3), -1); rim(T, lx0 - 3, ly0 - rh - 8, lx0 + lw + 3, yb, { top: 1, rt: 1 }); return ly0 + 4; }
// a plume of pale pyre smoke (ash with a violet cast, NOT the Cinder's coal smoke) on the district's ONE wind, from the RIGHT (drift < 0 carries it left): an unbroken
// column that widens as it rises and bends downwind, then breaks into 3..4 separate puffs, each bigger and darker than the last; only the thin tail is dithered (haze)
export function smoke(T, x, y, h, o = {}) { const dr = o.drift ?? -1, r0 = o.r0 ?? 3, r1 = o.r1 ?? 12, sd = o.seed ?? 1, R = o.R ?? As, b = o.b ?? 1.8, M = new Map(), key = (a, c) => (a + 4096) * 16384 + (c + 4096);
  const path = (t) => [x + dr * h * (0.1 * t + 0.85 * t * t), y - h * (t - 0.3 * t * t)], rad = (t) => r0 + (r1 - r0) * Math.min(1, t);
  const put = (px, py, r, age, tail) => { for (let yy = Math.floor(py - r); yy <= py + r; yy++) for (let xx = Math.floor(px - r); xx <= px + r; xx++) { const u = (xx + 0.5 - px) / r, v = (yy + 0.5 - py) / r; if (u * u + v * v > 1) continue; const k = key(xx, yy), cur = M.get(k); if (!cur || age < cur[0]) M.set(k, [age, tail]); } };
  const step = (t, dist) => { let s2 = 0, [ax, ay] = path(t); while (s2 < dist && t < 2) { t += 0.002; const [bx, by] = path(t); s2 += Math.hypot(bx - ax, by - ay); ax = bx; ay = by; } return t; };
  const tc = 0.3; for (let t = 0; t <= tc; t += 0.004) { const [px, py] = path(t); put(px, py, rad(t) * (0.9 + 0.2 * hash(Math.round(t * 200), 1, sd)), t * 0.6, false); } // the column
  const n = o.puffs ?? (3 + (hash(sd, 3, 1) > 0.5 ? 1 : 0)); let t = tc, pr = rad(tc), sx = Math.sign(dr) || -1;
  for (let i = 0; i < n; i++) { const r = rad(tc + 0.25 + i * 0.25) * (1 + i * 0.12) * (0.95 + 0.15 * hash(i, 4, sd)); t = step(t, pr * 0.92 + r * 0.92 + 1); const [px, py] = path(t), age = 0.35 + i * 0.22; // a puff: a crown lobe and two under-lobes
    put(px, py, r * 0.8, age, false); put(px - sx * r * 0.45, py + r * 0.25, r * 0.6, age, false); put(px + sx * r * 0.4, py + r * 0.3, r * 0.55, age, false); put(px + sx * r * 0.1, py - r * 0.35, r * 0.55, age, false); pr = r; }
  for (let k = 0; k < 3; k++) { t = step(t, pr * (k === 0 ? 0.9 : 0.4) + 3); const [px, py] = path(t); put(px, py, pr * (0.5 - k * 0.1), 1.2, true); } // the thin tail, haze
  const In = (a, c) => M.has(key(a, c));
  for (const [k, [age, tail]] of M) { const xx = Math.floor(k / 16384) - 4096, yy = (k % 16384) - 4096; if (tail && bayer(xx, yy) > 0.45) continue; const crest = !In(xx + 1, yy - 2) || !In(xx + 2, yy - 1), under = !In(xx - 1, yy + 2);
    T.px(xx, yy, at(R, b - age * 0.9 + (crest ? 1 : under ? -0.6 : 0))); } }

// ---- YEW ----------------------------------------------------------------------------------------------------------------------------------------------------------
// one needle spray: a flattened dome lit on its upper right, its lower edge broken into drooping needle tufts (2..4 px), dark between sprays
export function spray(T, cx, cy, rw, rh, o = {}) { const sd = o.seed ?? 1, b = o.b ?? 1.6, R1 = o.R1 ?? Lf, R2 = o.R2 ?? Gr;
  const tone = (t) => t < 2.6 ? at(R1, t) : at(R2, t - 2.6 + 0.4); // leaf 0..3 runs on into grass 1..2 for the moonlit tips
  for (let x = Math.floor(cx - rw); x <= Math.ceil(cx + rw); x++) { const u = (x + 0.5 - cx) / rw; if (Math.abs(u) > 1) continue; const top = cy - rh * Math.sqrt(1 - u * u) * (0.75 + 0.25 * hash(x >> 1, 1, sd)), bot = cy + rh * 0.3 * Math.sqrt(1 - u * u) + (hash(x >> 1, 2, sd) > 0.7 ? 1 + Math.floor(hash(x >> 1, 3, sd) * 2) : 0);
    for (let y = Math.floor(top); y <= bot; y++) { const v = (y - top) / Math.max(1, bot - top); let t = b + (v < 0.25 ? 0.8 : v > 0.65 ? -0.9 : 0) + (u > 0.3 && v < 0.4 ? 0.5 : 0) + (u < -0.5 ? -0.5 : 0); if (v < 0.25 && hash(x >> 1, y >> 1, sd + 5) > 0.7) t += 0.5;
      T.px(x, y, tone(t)); } } }
// an ancient yew side-on: a squat fluted red-brown trunk (o.hollow: a dark cleft), great limbs, a crown of sprays in layers (back sprays darker); crutches under propped limbs
export const YB = [Dp[0], Bk[2], Hl[2], Hl[3], Ru[1], Hl[4], Ru[2]]; // yew bark: purple-brown grooves to red-brown ridges (master colours)
export function yew(T, cx, yb, o = {}) { const h = o.h ?? 180, w = o.w ?? 200, tw = o.tw ?? Math.round(w * 0.24), th = o.th ?? Math.round(h * 0.28), sd = o.seed ?? 7, cy0 = yb - th;
  const limbs = o.limbs ?? [[-0.5, 0.5, 8], [0.46, 0.56, 8], [-0.22, 0.9, 7], [0.18, 0.86, 7], [0.02, 1.0, 6]];
  const env = (u) => Math.pow(Math.max(0, 1 - u * u), 0.5) * (0.84 + 0.16 * Math.sin(u * 4.3 + sd));
  const top = yb - h, crownBot = cy0 - 2, props = [];
  // the dark heart of the crown (so the sprays read as one dense evergreen mass, not plates)
  for (let x = Math.floor(cx - w / 2 + 6); x < cx + w / 2 - 6; x++) { const u = (x + 0.5 - cx) / (w / 2), yt = top + (1 - env(u)) * h * 0.62 + 12, yz = crownBot - 4 + Math.round(Math.sin(u * 9 + sd) * 3) - (Math.abs(u) > 0.78 ? (Math.abs(u) - 0.78) * 70 : 0);
    for (let y = Math.round(yt); y < yz; y++) T.px(x, y, vnoise(x / 9, y / 7, sd) > 0.62 ? Lf[1] : Lf[0]); }
  // limbs reaching out of the heart (seen where the crown parts); the low ones run out near level and are propped
  for (const [ex, ey, lw, prop] of limbs) { if (ey > 0.75) continue; const x1 = cx + ex * w * 0.5, y1 = yb - ey * h * 0.72, x0 = cx + ex * tw * 0.35, y0 = cy0 + 10; const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)) * 2, L = (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * 9 + Math.sin(t * 11 + sd) * 1.2, lw * (1.5 - t * 0.9)];
    for (let i = 0; i <= n; i++) { const [xx, yy, ww] = L(i / n); for (let k = -ww / 2; k < ww / 2; k++) { const e = (k + ww / 2) / ww; T.px(Math.round(xx), Math.round(yy + k), at(YB, 2.6 + (e < 0.22 ? 1.4 : e > 0.75 ? -1.4 : Math.sin(i * 0.21 + k) > 0.7 ? -0.8 : 0) + (hash(Math.round(xx) >> 2, Math.round(k) >> 1, sd) > 0.86 ? -0.8 : 0))); } }
    if (prop) { const [px, py, pw] = L(prop); props.push([Math.round(px) - 3, Math.round(py + pw / 2)]); } }
  // sprays in three layers, back to front; the front layer brightest on the moon side; extra sprays ride the envelope so they make the outline
  for (const [layer, n, b] of [[0, o.n0 ?? 60, 0.5], [1, o.n1 ?? 54, 0.9], [2, o.n2 ?? 40, 1.4], [3, o.n3 ?? 34, 1.1]]) for (let i = 0; i < n; i++) { const u = (hash(i, layer, sd) * 2 - 1) * (layer === 2 ? 0.82 : 0.97), ytop = top + (1 - env(u)) * h * 0.62, ybot = crownBot - (layer === 2 ? 14 : 4);
    const sx = cx + u * w * 0.5, sy = layer === 3 ? ytop + 6 + hash(i, 5, sd) * 8 : ytop + 5 + hash(i, layer + 4, sd) * Math.max(4, ybot - ytop - 5), rw = 8 + hash(i, layer + 7, sd) * (layer === 0 ? 12 : 10), rh = 2.5 + hash(i, layer + 9, sd) * 2.5; // flat sprays, wider than tall: a yew, not an oak's cumulus
    if (o.gap && Math.abs(sx - cx - o.gap[0]) < o.gap[1] && sy > o.gap[2]) continue; spray(T, sx, sy, rw, rh, { seed: sd + i * 7 + layer, b: b + (u > 0.3 ? 0.45 : u < -0.4 ? -0.35 : 0) - (sy > crownBot - 20 ? 0.3 : 0) }); }
  // the bole: fused flutes flaring to the roots, knobbly burrs on its edge, bark in long plates
  const tx0 = cx - tw / 2; for (let y = cy0 - 10; y < yb; y++) { const q = Math.max(0, (y - cy0) / th), fl0 = Math.pow(q, 2.5) * tw * 0.3, bur = (hash(y >> 2, 1, sd) > 0.75 ? 2 : 0); const xa = Math.round(tx0 - fl0 - bur), xb = Math.round(tx0 + tw + fl0 + (hash(y >> 2, 2, sd) > 0.75 ? 2 : 0));
    for (let x = xa; x < xb; x++) { const u = (x - xa) / Math.max(1, xb - xa), fl = Math.sin(u * Math.PI * (o.flutes ?? 7) + sd + y * 0.02 + Math.sin(y * 0.05) * 0.6); let t = 2.6 + fl * 1.3 + (u > 0.8 ? 1 : u < 0.18 ? -0.9 : 0); if (hash(x >> 1, y >> 3, sd + 3) > 0.84) t -= 1; T.px(x, y, at(YB, t)); } }
  if (o.hollow) { const hx = cx + (o.hollow.dx ?? -tw * 0.06), hw = o.hollow.w ?? tw * 0.4, hh = o.hollow.h ?? th * 1.05; for (let y = Math.round(yb - hh); y < yb; y++) { const q = (y - (yb - hh)) / hh, hwy = hw / 2 * Math.sqrt(Math.min(1, q * 1.4)) * (0.85 + 0.15 * Math.sin(y * 0.37)); for (let x = Math.round(hx - hwy); x < hx + hwy; x++) T.px(x, y, x >= Math.round(hx + hwy) - 2 ? at(YB, 1.4) : x < hx - hwy + 2 ? at(YB, 2.2) : Dp[q > 0.88 ? 1 : 0]); } }
  for (const [px, py] of props) crutch(T, px, yb, py, { w: 6 }); for (const c of o.crutches ?? []) crutch(T, c[0], yb, c[1], { seed: c[0], w: c[2] ?? 5 }); }
// an oak crutch under a limb: a squared post with a forked head cradling the limb, an iron strap, a stone pad at its foot
export function crutch(T, x, yb, yTop, o = {}) { const w = o.w ?? 5; for (let y = yTop + 4; y < yb - 4; y++) for (let i = 0; i < w; i++) T.px(x + i, y, at(Wd, 1.8 + (i === w - 1 ? 1 : i === 0 ? -0.8 : 0) - (hash(x, y >> 3, 3) > 0.7 && i === 2 ? 0.8 : 0)));
  for (const s2 of [-1, 1]) for (let j = 0; j < 6; j++) { const xx = s2 < 0 ? x - Math.floor(j / 2) : x + w - 1 + Math.floor(j / 2); T.px(xx, yTop + 5 - j, at(Wd, 2.2 + (s2 > 0 ? 0.8 : 0))); T.px(xx + (s2 < 0 ? 1 : -1), yTop + 5 - j, at(Wd, 1.4)); }
  T.rect(x - 1, yTop + 14, w + 2, 3, Ir[2]); T.hline(x - 1, x + w, yTop + 14, Ir[3]); ashlar(T, x - 3, yb - 4, x + w + 3, yb, { ch: 4, bw: w + 6, b: 1.2 }); T.hline(x - 3, x + w + 2, yb - 4, Lm[2]); }

// ---- GROUND AND GRAVES ----------------------------------------------------------------------------------------------------------------------------------------
// a turf skin over grave clay from x0 to x1 with its top at yTop (a lit fringe, clay going darker down)
export function turf(T, x0, x1, yTop, yb, o = {}) { const sd = o.seed ?? 4; for (let x = x0; x < x1; x++) { const lift = o.flat ? 0 : (hash(x >> 2, 1, sd) > 0.7 ? 1 : 0); for (let y = yTop - lift; y < yb; y++) { const d = y - yTop + lift; T.px(x, y, d === 0 ? at(Gr, 2.4 + (hash(x >> 1, 2, sd) > 0.6 ? 0.8 : 0)) : d < 3 ? at(Gr, 1.3 - d * 0.3) : at(Dt, 1.6 - Math.min(1, (d - 3) / 10) + (hash(x >> 2, y >> 1, sd + 2) > 0.88 ? 0.8 : 0))); } } }
// a grave mound: a long low hump of turf over clay
export function mound(T, cx, yb, w, h, o = {}) { const sd = o.seed ?? cx; for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { const u = (x + 0.5 - cx) / (w / 2), top = yb - Math.round(h * Math.pow(Math.max(0, 1 - u * u), 0.6));
    for (let y = top; y < yb; y++) { const d = y - top; T.px(x, y, d === 0 ? at(Gr, 2 + (u > 0.1 ? 1 : 0)) : d < 2 ? at(Gr, 1.2) : at(o.fresh ? Dt : Ea, o.fresh ? 2.2 - d * 0.2 : 3 - d * 0.3)); } } }
// a bed-head grave board: two posts (the head post taller, its top shaped) and a long board between them, weathered oak, a line of cut lettering
export function graveboard(T, x0, yb, len, o = {}) { const hp = o.h ?? 18, R = o.R ?? Gb, b = o.b ?? 1.4, x1 = x0 + len;
  for (const [px, ph] of [[x0, hp], [x1 - 3, hp - 4]]) { for (let y = yb - ph; y < yb; y++) for (let i = 0; i < 3; i++) T.px(px + i, y, at(R, b + (i === 2 ? 0.8 : i === 0 ? -0.6 : 0) + (y === yb - ph ? 1 : 0))); }
  const by = yb - hp + 3, bh = o.bh ?? 6; for (let y = by; y < by + bh; y++) for (let x = x0 + 2; x < x1 - 1; x++) T.px(x, y, at(R, b + 0.3 + (y === by ? 1 : y === by + bh - 1 ? -1 : 0)));
  for (let x = x0 + 6; x < x1 - 6; x += 4) if (hash(x, by, 5) > 0.3) T.rect(x, by + 2, 2, 2, at(R, b - 1));
  T.px(x0 + 1, yb - hp - 1, at(R, b + 1)); }
// a headstone face-on (shape round | shoulder | ogee | gothic | flat), leaning `lean` px over its height, slate (iron) or freestone (limeH); worn lettering
export function headstone(T, cx, yb, w, h, o = {}) { const shape = o.shape ?? 'round', R = o.R ?? Ir, b = o.b ?? 2, lean = o.lean ?? 0, hw = w / 2;
  const topAt = (u) => { const a = Math.abs(u); if (shape === 'round') return h - hw * 0.9 + Math.sqrt(Math.max(0, 1 - a * a)) * hw * 0.9; if (shape === 'shoulder') return a < 0.45 ? h - (1 - Math.sqrt(Math.max(0, 1 - (a / 0.45) ** 2))) * 5 : h - 6 - (a > 0.85 ? (a - 0.85) * 20 : 0);
    if (shape === 'ogee') return h - (a < 0.5 ? a * a * 18 : 4.5 + (a - 0.5) * 6 - Math.sin((a - 0.5) * 6.28) * 2); if (shape === 'gothic') return h - Math.pow(a, 1.3) * hw * 1.1; return h - (a > 0.9 ? 2 : 0); };
  for (let i = 0; i < w; i++) { const u = (i + 0.5 - hw) / hw, th = Math.round(topAt(u)); for (let j = 0; j < th; j++) { const y = yb - 1 - j, x = Math.round(cx - hw + i + lean * j / h); let t = b + (u > 0.6 ? 0.8 : u < -0.7 ? -0.7 : 0) + (j >= th - 1 ? 1.2 : 0) - (j < 3 ? 0.6 : 0);
      if (j > h * 0.3 && j < h * 0.75 && Math.abs(u) < 0.6 && ((h - j) % 4 === 0) && hash(i >> 1, j, cx) > 0.25) t -= 1; if (o.lichen && hash(i >> 1, j >> 1, cx + 3) > 0.9) t -= 0.7; T.px(x, y, at(R, t)); } } }
// a cast-iron grave cross on a stone footing: square stems, a ring round the crossing, knopped ends
export function ironCross(T, cx, yb, h, o = {}) { const aw = o.aw ?? Math.round(h * 0.55), ay = yb - h + Math.round(h * 0.28), lean = o.lean ?? 0, R = o.R ?? Ir;
  const P = (x, y, c) => T.px(Math.round(x + lean * (yb - y) / h), y, c); for (let y = yb - h; y < yb - 3; y++) { P(cx - 1, y, at(R, 1.4)); P(cx, y, at(R, 2.4)); }
  for (let x = cx - aw / 2; x < cx + aw / 2; x++) { P(x, ay, at(R, 2.6)); P(x, ay + 1, at(R, 1.2)); } for (const [x, y] of [[cx - aw / 2 - 1, ay], [cx + aw / 2, ay], [cx, yb - h - 1]]) { P(x, y, at(R, 3)); P(x - 1, y, at(R, 2)); P(x, y + 1, at(R, 1.6)); P(x - 1, y + 1, at(R, 1.2)); }
  if (o.ring !== false) { const r = Math.max(3, Math.round(aw * 0.28)); for (let a = 0; a < 28; a++) { const t = a / 28 * Math.PI * 2; P(cx - 0.5 + Math.cos(t) * r, Math.round(ay + 0.5 + Math.sin(t) * r), at(R, Math.cos(t) - Math.sin(t) > 0.3 ? 3 : 1.6)); } }
  T.rect(cx - 4, yb - 3, 8, 3, at(Lm, 1.2)); T.hline(cx - 4, cx + 3, yb - 3, Lm[2]); }
// a table tomb: an overhanging ledger slab on a panelled chest with sunk roundels, a plinth
export function tableTomb(T, cx, yb, w = 54, h = 36, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, R = o.R ?? Lm, b = o.b ?? 1.5;
  ashlar(T, x0 - 1, yb - 4, x1 + 1, yb, { ch: 4, bw: 14, b: b - 0.2, R }); for (let y = yb - h + 4; y < yb - 4; y++) for (let x = x0 + 2; x < x1 - 2; x++) T.px(x, y, at(R, b + (x >= x1 - 4 ? 0.6 : 0) + (x < x0 + 4 ? -0.6 : 0)));
  const np = Math.max(1, Math.round((w - 8) / 16)), pw = (w - 8) / np; for (let k = 0; k < np; k++) { const px0 = Math.round(x0 + 4 + k * pw), px1 = Math.round(x0 + 4 + (k + 1) * pw) - 2, py0 = yb - h + 7, py1 = yb - 7;
    for (let y = py0; y < py1; y++) for (let x = px0; x < px1; x++) T.px(x, y, at(R, b - 0.6 + (y === py1 - 1 ? 1 : 0) + (x === px0 ? 1 : 0))); const rx = (px0 + px1) / 2, ry = (py0 + py1) / 2, rr = Math.min(px1 - px0, py1 - py0) / 2 - 2;
    if (rr > 2) for (let y = Math.floor(ry - rr); y <= ry + rr; y++) for (let x = Math.floor(rx - rr); x <= rx + rr; x++) { const d = Math.hypot(x + 0.5 - rx, y + 0.5 - ry); if (d <= rr && d > rr - 1.6) T.px(x, y, at(R, b + ((x - rx) - (y - ry) > 0 ? 0.8 : -0.8))); } }
  for (let y = yb - h; y < yb - h + 4; y++) for (let x = x0 - 3; x < x1 + 3; x++) T.px(x, y, at(o.slab ?? Ir, (y === yb - h ? 3.2 : y === yb - h + 3 ? 1 : 2.2) + (x >= x1 + 1 ? 0.5 : 0))); }
// an obelisk on a stepped base: steps, a die with a sunk panel, a cornice, the tapering shaft with a pyramidion
export function obelisk(T, cx, yb, h, o = {}) { const R = o.R ?? Lm, b = o.b ?? 1.5, bw = o.bw ?? Math.round(h * 0.34), steps = o.steps ?? 3, sh = Math.max(3, Math.round(h * 0.03));
  let y = yb; for (let s = 0; s < steps; s++) { const w = bw - s * Math.round(bw * 0.1); ashlar(T, Math.round(cx - w / 2), y - sh, Math.round(cx + w / 2), y, { ch: sh, bw: 13, b, R }); T.hline(Math.round(cx - w / 2), Math.round(cx + w / 2) - 1, y - sh, at(R, b + 1.3)); y -= sh; }
  const dw = Math.round(bw * 0.62), dh = Math.round(h * 0.17); ashlar(T, Math.round(cx - dw / 2), y - dh, Math.round(cx + dw / 2), y, { ch: dh, bw: dw + 2, b, R }); const px0 = Math.round(cx - dw / 2) + 3, px1 = Math.round(cx + dw / 2) - 3;
  for (let yy = y - dh + 3; yy < y - 3; yy++) for (let x = px0; x < px1; x++) T.px(x, yy, at(R, b - 0.7 + (yy === y - 4 ? 1 : 0) + (x === px0 ? 0.8 : 0) + ((yy - y) % 3 === 0 && x > px0 + 1 && x < px1 - 1 && hash(x >> 1, yy, 3) > 0.3 ? -0.6 : 0))); y -= dh;
  band(T, Math.round(cx - dw / 2) - 2, Math.round(cx + dw / 2) + 2, y - 3, 3, { R, b }); y -= 3; const w0 = Math.round(dw * 0.62), w1 = Math.round(w0 * 0.6), shH = Math.round(h * 0.68) - (yb - y) + Math.round(h * 0.3) - 6, ytop = yb - h + 6;
  for (let yy = ytop; yy < y; yy++) { const q = (yy - ytop) / (y - ytop), hw = (w1 + (w0 - w1) * q) / 2, fw = Math.max(2, Math.round(hw * 0.38)); for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) { const xr = Math.ceil(cx + hw) - 1 - x; // the front face, and the moonlit right face seen past its arris
      T.px(x, yy, at(R, xr < fw ? b + 1.1 + (xr === 0 ? 0.6 : 0) : xr === fw ? b + 1.8 : b + (x === Math.floor(cx - hw) ? -0.7 : 0))); } }
  const band2 = (yc, kind) => { const hw = (w1 + (w0 - w1) * ((yc - ytop) / (y - ytop))) / 2; for (let yy = yc; yy < yc + 7; yy++) for (let x = Math.floor(cx - hw) + 2; x < Math.ceil(cx + hw) - 2; x++) { const i = x - Math.floor(cx - hw), j = yy - yc;
      const cut = kind === 'wreath' ? (j === 0 || j === 6 ? false : ((i + (j < 3 ? j : 6 - j)) % 4 === 0)) : (j === 0 || j === 6 ? false : (j === 2 || j === 4) && ((i * 7 + j) % 5) < 3);
      T.px(x, yy, j === 0 ? at(R, b + 1.3) : j === 6 ? at(R, b - 1) : cut ? at(R, b - 1.1) : at(R, b + 0.2)); } }; // carved: a bay-leaf band low, a lettered band high
  band2(y - 26, 'wreath'); band2(ytop + 14, 'letters');
  flatTri(T, cx - w1 / 2, cx + w1 / 2, ytop, 6, { R, b: b + 0.6, under: false }); }
// a pile of pyre ash: bone-pale with a violet cast, charcoal lumps in 2 x 2 clusters, a crusted lit crown
export function ashHeap(T, cx, yb, w, h, o = {}) { const sd = o.seed ?? cx, b = o.b ?? 2; for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { const u = (x + 0.5 - cx) / (w / 2), top = yb - Math.round(h * Math.pow(Math.max(0, 1 - Math.abs(u) ** 1.6), 0.8) * (0.9 + 0.1 * hash(x >> 2, 1, sd)));
    for (let y = top; y < yb; y++) { const d = y - top; let c = at(As, b + (d === 0 ? 1 : 0) + (u > 0.15 && d < 3 ? 0.5 : u < -0.5 ? -0.6 : 0) - (d > h * 0.6 ? 0.6 : 0)); if (hash(x >> 1, y >> 1, sd + 3) > 0.88 && d > 1) c = Dp[1]; T.px(x, y, c); } } }
// a Watch lantern: an iron-framed square lantern, a pyramid hood with a ring; dim warm glass (or dark)
export function lantern(T, cx, y, o = {}) { const lt = o.lit !== false; T.rect(cx - 1, y - 3, 3, 1, Ir[2]); flatTri(T, cx - 4, cx + 5, y + 2, 4, { R: Ir, b: 1.8, under: false });
  for (let j = 0; j < 7; j++) for (let i = -3; i <= 3; i++) T.px(cx + i, y + 2 + j, i === -3 || i === 3 || j === 0 || j === 6 ? at(Ir, i === 3 ? 2.5 : 1.4) : lt ? at(Wd, j > 3 ? 4 : 3) : at(St, 1.2 + (i > 0 ? 0.6 : 0))); T.rect(cx - 2, y + 9, 5, 1, Ir[1]); if (lt && T.flames) T.flames.push([cx, y + 5]); }
// spear-topped iron railings round a plot: bars `pitch` apart, top and bottom rails, finials
export function railing(T, x0, x1, yb, h = 22, o = {}) { const p = o.pitch ?? 4; for (let x = x0; x < x1; x += p) { T.vline(x, yb - h, yb - 1, Ir[1]); T.px(x, yb - h - 1, Ir[2]); T.px(x, yb - h - 2, Ir[3]); }
  for (const yy of [yb - h + 3, yb - 4]) { T.hline(x0 - 1, x1 - p + 1, yy, Ir[2]); T.hline(x0 - 1, x1 - p + 1, yy + 1, Ir[0]); } }

// ---- an object: paint on a canvas, crop to its bounds, add the tinted outline, pad to at least 100 x 100 (the foot stays bottom centre) ---------------------------
// THE NIGHT GRADE of a background object: it stands behind the play, so its brightest tenth stays under Straker's lit parts (luma ~90). Each colour goes to the master
// colour nearest a compressed value (darks kept, mids and lights pulled down) and nearest its own hue; embers keep their warmth. One table, the same for every piece.
const LUMA = (c) => 0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255);
const NSET = [...new Set([Dp, St, Lm, Ea, Gr, Lf, Bk, Wd, Ir, Sk, Mi, Hl, Bz, Vg, Bn, Dt, As, Ru, Gb].flat())], NL = new Map();
export function night(c) { if (!(c >>> 24)) return c; const w = WH.get(c); if (w && (w[0] === Fl || w[0] === Cp)) return c; let r = NL.get(c); if (r !== undefined) return r;
  const l = LUMA(c), tl = l < 44 ? l : 44 + (l - 44) * 0.42, cr = (c & 255) - l, cb = ((c >> 16) & 255) - l; let bd = 1e9; r = c;
  for (const q of NSET) { const ql = LUMA(q), dd = 3 * (ql - tl) ** 2 + ((q & 255) - ql - cr * 0.8) ** 2 + (((q >> 16) & 255) - ql - cb * 0.8) ** 2; if (dd < bd) { bd = dd; r = q; } }
  NL.set(c, r); return r; }
export function mk(W, H, fn, o = {}) { const T = new Cv(W, H); fn(T, W, H); if (o.rim !== false) rim(T, 0, 0, W, H); if (o.night !== false) for (let i = 0; i < T.d.length; i++) T.d[i] = night(T.d[i]); const b = T.bounds(), c = T.crop(b.x - 1, b.y - 1, b.w + 2, b.h + 2); outline(c, OL);
  let f = T.flames.map(([x, y]) => [x - b.x + 1, y - b.y + 1]), out = c; const mw = Math.max(c.w, o.minW ?? 100), mh = Math.max(c.h, o.minH ?? 100);
  if (mw > c.w || mh > c.h) { out = new Img(mw, mh); const ox = (mw - c.w) >> 1, oy = mh - c.h; out.blit(c, ox, oy); f = f.map(([x, y]) => [x + ox, y + oy]); }
  return f.length ? { img: out, flames: f } : out; }

// =================================================================================================================================================================
// THE YARDS' LANDMARKS: one builder each, used by the bgobj pieces AND the parallax strips (one landmark, one design). (x0 | cx, yb) = where it stands; returns its parts.
// =================================================================================================================================================================
// a soot lick: smoke-stain darkening the wall above a mouth, widest at its foot, rising in 2 px streaks of uneven length (it stains what is there: no new colour)
export function soot(T, cx, yBase, w, h, sd = 1) { for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { const u = Math.abs(x + 0.5 - cx) / (w / 2), len = h * (1 - u * u) * (0.55 + 0.45 * hash(x >> 1, 1, sd));
  for (let j = 0; j < len; j++) { const y = Math.round(yBase - j), c = T.get(x, y); if (!(c >>> 24)) continue; T.px(x, y, lit(c, j < len * 0.45 ? -2 : -1)); } } }
// the flint MORTUARY CHAPEL seen from the south: a nave of `n` bays (buttresses, a lancet in each), a stone-slate roof band, the west gable's BELL-COTE at the left end of
// the ridge, a gabled south porch (flushwork in its gable, a tudor doorway 72 x 42) before bay `porch`, a lower chancel to the east, a flushwork plinth all along
export function chapel(T, x0, yb, o = {}) { const n = o.n ?? 3, bw = o.bw ?? 46, nh = o.nh ?? 100, rr = o.rr ?? 30, cw = o.cw ?? 72, chh = o.chh ?? 82, sd = o.seed ?? 21, x1 = x0 + n * bw + 10, xc1 = x1 + cw;
  const yE = yb - nh, yR = yE - rr, yCE = yb - chh, yCR = yCE - Math.round(rr * 0.8);
  // chancel (behind the nave's east gable: lower)
  flint(T, x1 - 4, yCE, xc1, yb, { seed: sd + 1, ref: yb }); slates(T, x1 - 6, xc1 + 3, yCR, yCE, { seed: sd + 2, moss: true, hipR: 0 }); quoins(T, xc1, yCE, yb, 'r', { b: 1.4 });
  for (let k = 0; k < 2; k++) lancet(T, x1 + 22 + k * 28, yb - 70, 12, 42, { lit: o.litC === k, dim: true });
  // nave
  flint(T, x0, yE, x1, yb, { seed: sd, ref: yb }); quoins(T, x0, yE, yb, 'l', { b: 1.2 }); quoins(T, x1, yE, yb, 'r', { b: 1.5 });
  slates(T, x0 - 4, x1 + 4, yR, yE, { seed: sd + 3, moss: true });
  // the west gable's parapet end and the bell-cote standing on it
  ashlar(T, x0 - 5, yR - 3, x0 + 4, yE + 1, { ch: 6, bw: 9, b: 1.5 }); T.hline(x0 - 5, x0 + 3, yR - 3, Lm[3]);
  const bt = bellcote(T, x0, yR - 2, { w: o.bcw ?? 22, h: o.bch ?? 30, bh: o.bh ?? 10 });
  ashlar(T, x1 - 3, yR - 1, x1 + 5, yE + 1, { ch: 6, bw: 8, b: 1.6 }); T.hline(x1 - 3, x1 + 4, yR - 1, Lm[3]); T.rect(x1, yR - 13, 2, 11, Lm[1]); T.rect(x1 - 3, yR - 10, 8, 2, Lm[2]);
  for (let k = 0; k < n; k++) { const bx = x0 + 10 + k * bw + bw / 2; if (k !== (o.porch ?? 1)) lancet(T, bx, yb - 86, 14, 50, { lit: o.lit === k, dim: true }); }
  for (let k = 1; k < n; k++) buttress(T, x0 + 10 + k * bw, yE + 22, yb, { w: 12, stages: 2, seed: sd + k }); buttress(T, x0 + 6, yE + 14, yb, { w: 12, stages: 2, seed: sd + 9 });
  // flushwork plinth
  flush(T, x0, yb - 10, xc1, yb, { sz: 5, ref: yb }); band(T, x0 - 1, xc1 + 1, yb - 12, 2, { b: 1.4 });
  // the porch: a gabled flint front before one bay, the doorway in it
  const pc = x0 + 10 + (o.porch ?? 1) * bw + bw / 2, pw = o.pw ?? 64, px0 = Math.round(pc - pw / 2), ph = 88;
  for (let y = yb - ph; y < yb; y++) for (let k = 1; k <= 3; k++) { const c = T.get(px0 - k, y); if (c >>> 24) T.px(px0 - k, y, lit(c, -1)); }
  flint(T, px0, yb - ph, px0 + pw, yb, { seed: sd + 5, ref: yb }); quoins(T, px0, yb - ph, yb, 'l', { b: 1.3 }); quoins(T, px0 + pw, yb - ph, yb, 'r', { b: 1.6 });
  gable(T, px0 - 2, px0 + pw + 2, yb - ph, 30, { fill: (a, b, c, d, m) => flush(T, a, b, c, d, { sz: 5, mask: m, ref: yb - ph }), finial: 'cross' });
  const dr = doorway(T, pc, yb, { kind: 'tudor', h: o.dh ?? 72, w: o.dw ?? 42 }); if (o.niche !== false) { T.rect(Math.round(pc) - 4, yb - ph - 20, 8, 14, Dp[1]); T.rect(Math.round(pc) - 5, yb - ph - 7, 10, 2, Lm[2]); }
  return { x1, xc1, yE, yR, bt, door: dr }; }

// the Ashwardens' PYRE HOUSE: a long low hall of smoke-blackened flint with soot-dark brick dressings, stoking arches (dim embers on the grate: `flames`), a smoke louvre on
// the ridge, a doorway 72 x 42 under a brick segmental head, and its tall square CHIMNEY at the `stack` end
export function pyreHouse(T, x0, yb, o = {}) { const w = o.w ?? 230, h = o.h ?? 92, sd = o.seed ?? 41, x1 = x0 + w, yE = yb - h, rr = o.rr ?? 22, ch = o.ch ?? 170, cxs = o.stack === 'l' ? x0 + 22 : x1 - 22;
  flint(T, x0, yE, x1, yb, { seed: sd, ref: yb, dk: -0.5, mort: 0, damp: false }); brick(T, x0, yE, x0 + 6, yb, { ref: yb, b: 2.1 }); brick(T, x1 - 6, yE, x1, yb, { ref: yb, b: 2.7 });
  slates(T, x0 - 4, x1 + 4, yE - rr, yE, { seed: sd + 2, b: 2.2 });
  const cy = chimney(T, cxs, yE - 2, o.cw ?? 22, o.sh ?? rr + 30, { seed: sd + 9 }); // a short square stack on the ridge carrying a lantern ventilator
  const arches = o.arches ?? [[x0 + 50, 34, 40, true], [x0 + 104, 34, 40, false]];
  for (const [ax, aw, ah, lt] of arches) { const hw = aw / 2, ys = yb - ah + hw * 0.55, tf = archTop('round', ax, hw, ys, { rise: Math.round(hw * 0.55) });
    soot(T, ax, tf(ax) - 4, aw * 1.15, 44, ax); // the soot lick over the mouth
    for (const s2 of [-1, 1]) brick(T, s2 < 0 ? Math.round(ax - hw) - 6 : Math.round(ax + hw), ys, s2 < 0 ? Math.round(ax - hw) : Math.round(ax + hw) + 6, yb, { ref: yb, b: 2.3 + (s2 > 0 ? 0.4 : 0) }); // the brick jambs
    voussoirs(T, ax, ys, hw, { rise: Math.round(hw * 0.55), vw: 6, R: Hl, b: 2.4, sw: 5, seed: ax }); // a segmental arch of brick voussoirs on brick imposts
    for (let y = tf(ax); y < yb; y++) for (let x = Math.round(ax - hw); x < ax + hw; x++) { if (y < tf(x)) continue; const q = (yb - y) / ah; T.px(x, y, q > 0.3 && q < 0.48 && lt ? at(Hl, 1.8 - (q - 0.3) * 5) : at(Dp, q > 0.6 ? 0 : 0.6)); }
    brick(T, Math.round(ax - hw) - 2, yb - 14, Math.round(ax + hw) + 2, yb, { ref: yb, b: 2.2 }); T.hline(Math.round(ax - hw) - 2, Math.round(ax + hw) + 1, yb - 14, Hl[4]); // the raised hearth sill
    T.rect(Math.round(ax - hw), yb - 18, aw, 2, Ir[2]); for (let x = Math.round(ax - hw) + 2; x < ax + hw - 1; x += 4) T.rect(x, yb - 16, 2, 2, Ir[1]); // the grate bars on the sill
    if (lt) { T.rect(Math.round(ax) - 6, yb - 20, 3, 2, Fl[0]); T.rect(Math.round(ax) + 2, yb - 21, 4, 2, Fl[1]); T.rect(Math.round(ax) - 1, yb - 20, 2, 2, Fl[2]); T.flames.push([Math.round(ax), yb - 21]); } }
  const dx = o.door ?? x1 - 60; const dr = doorway(T, dx, yb, { kind: 'round', rise: 10, vw: 6, R: Hl, b: 2.4, vn: 9 }); return { x1, yE, cy, cxs, door: dr }; }

// a grave-robbers' WATCH TOWER: a small ROUND flint tower (shaded as a drum), a doorway 72 x 42, a string course, an upper window looking over the rows (a dim Watch light),
// a conical stone-slate cap with a finial
export function watchTower(T, cx, yb, o = {}) { const d = o.d ?? 70, h = o.h ?? 150, sd = o.seed ?? 51, x0 = Math.round(cx - d / 2), x1 = x0 + d, top = yb - h;
  drumFlint(T, cx, top, yb, d, { seed: sd, ch: 6, bands: [96, h - 4, h - 1] });
  doorway(T, cx, yb, { kind: o.dk ?? 'tudor', label: o.label ?? true }); sqWin(T, cx + (o.wx ?? 0), yb - 136 + 30, 22, 26, { lit: o.lit ?? true, dim: true });
  const ch = o.cap ?? 44; for (let y = top - ch; y < top; y++) { const q = (y - (top - ch)) / ch, hw = (d / 2 + 4) * q; for (let x = Math.floor(cx - hw); x < cx + hw; x++) { const u = (x + 0.5 - cx) / Math.max(1, hw), row = Math.floor((top - y) / 5), lip = (top - y) % 5 === 0; T.px(x, y, at(SL, lip ? 1.2 : 2.6 + (u < -0.78 ? -1.6 : u < -0.3 ? -0.8 : u < 0.5 ? 0 : u < 0.86 ? 0.8 : 0) + (hash(Math.floor((x - cx + 400) / (6 - Math.min(3, row >> 1))), row, sd) > 0.8 ? 0.5 : 0))); } }
  T.rect(Math.round(cx) - 1, top - ch - 8, 3, 9, Lm[1]); T.rect(Math.round(cx) - 2, top - ch - 10, 5, 3, Lm[2]);
  return { x0, x1, top }; }

// the LYCH-GATE seen from the side (he walks THROUGH it, left to right): oak posts on stone pads in `bays`, curved arch-braces to a tie-beam (the arch head at 90+), a
// stone-slate roof band with carved bargeboard pendants at both ends. No sill or bench across the passage.
export function lychgate(T, cx, yb, o = {}) { const bays = o.bays ?? 2, bw = o.bw ?? 58, pw = 8, w = bays * bw + pw, x0 = Math.round(cx - w / 2), x1 = x0 + w, tb = yb - (o.tb ?? 100), rise = o.rr ?? 46;
  const oak = (x, y, ww, hh, vert, sd) => { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) { let t = 2 + (vert ? (i === ww - 1 ? 1 : i === 0 ? -0.8 : i === 1 ? -0.3 : 0) : (j === 0 ? 1 : j === hh - 1 ? -0.9 : 0)); if (hash(vert ? i : (x + i) >> 3, vert ? (y + j) >> 3 : j, sd) > 0.8 && (vert ? i === 3 : j === 2)) t -= 1; T.px(x + i, y + j, at(Wd, t)); } };
  for (let k = 0; k <= bays; k++) { const px = x0 + k * bw; oak(px, tb, pw, yb - tb - 5, true, k); for (const cy of [yb - 22, tb + 26]) { T.px(px, cy, Wd[1]); T.px(px + pw - 1, cy, Wd[3]); } ashlar(T, px - 3, yb - 6, px + pw + 3, yb, { ch: 6, bw: pw + 6, b: 1.1 }); T.hline(px - 3, px + pw + 2, yb - 6, Lm[2]); }
  for (let k = 0; k < bays; k++) { const ax0 = x0 + k * bw + pw, ax1 = x0 + (k + 1) * bw, acx = (ax0 + ax1) / 2, hw = (ax1 - ax0) / 2, ys = tb + 34, tf = archTop('tudor', acx, hw, ys, { rise: 24 });
    for (let x = ax0; x < ax1; x++) { const y = tf(x); for (let j = 0; j < 6; j++) T.px(x, y - j, at(Wd, j === 0 ? 0.6 : j === 5 ? 2.8 : j === 1 ? 1.4 : 2.1)); for (let y2 = tb + 8; y2 < y - 5; y2++) T.px(x, y2, at(Wd, 1 + ((x - ax0) % 7 === 0 ? -0.8 : 0))); } // the curved arch-braces and the pierced boarding over them
    for (let x = ax0 + 6; x < ax1 - 6; x += 7) if (tf(x) - 6 > tb + 12) { T.rect(x + 2, tb + 10, 3, Math.min(6, tf(x) - 16 - tb), Dp[0]); } }
  oak(x0 - 6, tb - 2, w + 12, 9, false, 9); // the tie-beam over the posts
  // the GABLE on the tie-beam: upright oak boarding in one value, a king post on a collar, struts; barge boards and the slate verge on the rakes, a finial at the apex
  const gx0 = x0 - 14, ghw = (w + 28) / 2, gb = tb - 2; for (let y = gb - rise; y < gb; y++) { const e = (y + 0.5 - (gb - rise)) / rise * ghw; for (let x = Math.round(cx - e); x < Math.round(cx + e); x++) { const bx = (((x - gx0) % 6) + 6) % 6; T.px(x, y, at(Wd, bx === 0 ? 0.3 : 1.2 + (bx === 5 ? 0.4 : 0))); } }
  const cy2 = gb - Math.round(rise * 0.42), ce = (cy2 - (gb - rise)) / rise * ghw; T.rect(Math.round(cx - ce) + 3, cy2, Math.round(2 * ce) - 6, 4, (x, y) => at(Wd, y === cy2 ? 2.8 : y === cy2 + 3 ? 1 : 2)); T.rect(Math.round(cx) - 2, gb - rise + 6, 5, rise - 6, (x) => at(Wd, x === Math.round(cx) + 2 ? 2.8 : x === Math.round(cx) - 2 ? 1.2 : 2));
  for (const s2 of [-1, 1]) for (let i = 0; i < 26; i++) { const x = Math.round(cx + s2 * (4 + i)), y = cy2 + 4 + Math.round(i * 0.55); T.px(x, y, Wd[2]); T.px(x, y + 1, Wd[1]); } // raking struts from the king post's foot
  for (let x = gx0 - 2; x < x1 + 16; x++) { const ye = Math.round(gb - rise + Math.abs(x + 0.5 - cx) / ghw * rise); T.px(x, ye - 1, Wd[1]); T.px(x, ye - 2, Wd[2]); T.px(x, ye - 3, Wd[3]); T.px(x, ye - 4, at(SL, 2)); T.px(x, ye - 5, at(SL, 4)); }
  T.rect(Math.round(cx) - 1, gb - rise - 17, 3, 13, at(Wd, 2)); T.rect(Math.round(cx) - 2, gb - rise - 19, 5, 3, Wd[3]); for (const ex of [gx0 - 1, x1 + 13]) { T.rect(ex - 1, gb - 4, 4, 10, at(Wd, 1.8)); T.rect(ex - 2, gb + 6, 6, 2, Wd[2]); } // the finial and the bargeboard feet
  return { x0, x1, tb }; }

// the COLUMBARIUM wall: freestone pilasters framing tiers of square urn niches (an urn of one of four shapes, a lettered slate plate, or an empty dark niche), a flint plinth,
// an entablature and a stone-slate pent; `tiers` rows of niches 13 wide, the lowest at 26 over the foot
export function urn(T, cx, yb, kind, b = 1.0) { const R = kind === 2 ? Bz : kind === 3 ? Ir : kind === 1 ? As : Lm, bb = kind === 2 ? 1.6 : kind === 3 ? 1.8 : kind === 1 ? 1.4 : b, prof = [[1.5, 2.5, 3.5, 3.5, 3, 2, 3, 1.5], [2, 3.5, 4, 3.5, 2.5, 2, 3, 1], [1.5, 2.5, 3.5, 4, 3.5, 2.5, 2, 3, 1], [2, 3, 3.5, 3.5, 3, 2.5, 3, 1.5]][kind];
  prof.forEach((hw, j) => { const y = yb - 1 - j; for (let x = Math.floor(cx - hw); x < Math.ceil(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; T.px(x, y, at(R, bb + (u > 0.3 ? 1 : u < -0.5 ? -0.7 : 0) + (j === prof.length - 1 ? 0.6 : 0))); } }); }
export function columbarium(T, x0, x1, yb, o = {}) { const tiers = o.tiers ?? 4, nw = 13, nh = 13, gap = 5, pil = 10, sd = o.seed ?? 71, base = 24, top = yb - base - tiers * (nh + gap) - 4;
  flint(T, x0, yb - base, x1, yb, { seed: sd, ref: yb, gal: true }); band(T, x0 - 2, x1 + 2, yb - base - 3, 3, { b: 1.5 });
  ashlar(T, x0, top, x1, yb - base - 3, { ch: nh + gap, bw: 26, b: 1.0, ref: yb - base - 3, seed: sd + 1 });
  const bays = Math.max(1, Math.round((x1 - x0 - pil) / (o.bayW ?? 70))), bwid = (x1 - x0 - pil) / bays;
  for (let k = 0; k < bays; k++) { const bx0 = Math.round(x0 + pil + k * bwid), bx1 = Math.round(x0 + (k + 1) * bwid), cols = Math.max(1, Math.floor((bx1 - bx0 + gap - 4) / (nw + gap))), sx = bx0 + Math.round((bx1 - bx0 - (cols * (nw + gap) - gap)) / 2);
    for (let r = 0; r < tiers; r++) for (let c = 0; c < cols; c++) { const nx = sx + c * (nw + gap), ny = yb - base - 4 - (r + 1) * (nh + gap) + gap, kk = hash(c + k * 7, r, sd);
      for (let y = ny - 2; y < ny + nh + 2; y++) for (let x = nx - 2; x < nx + nw + 2; x++) T.px(x, y, at(Lm, y === ny - 2 ? 1.9 : y === ny + nh + 1 ? 2 : x === nx + nw + 1 ? 1.6 : x === nx - 2 ? 0.6 : 1.2)); // the niche's dressed surround, its sill lit
      if (kk < 0.22) { for (let y = ny; y < ny + nh; y++) for (let x = nx; x < nx + nw; x++) T.px(x, y, at(Ir, 1.8 + (y === ny ? 1 : 0) + (x === nx + nw - 1 ? 0.6 : 0) + ((y - ny) % 3 === 2 && x > nx + 2 && x < nx + nw - 3 && hash(x >> 1, y, sd) > 0.3 ? -1 : 0))); T.rect(nx + 1, ny + 1, 1, 1, Ir[3]); T.rect(nx + nw - 2, ny + nh - 2, 1, 1, Ir[3]); } // a sealed slate plate with lettering
      else { darkIn(T, nx, ny, nx + nw, ny + nh); if (kk < 0.88) urn(T, nx + nw / 2, ny + nh, Math.floor(hash(c, r + k * 5, sd + 3) * 4)); } } }
  for (let k = 0; k <= bays; k++) { const px = Math.round(x0 + k * bwid); for (let y = top; y < yb - base; y++) for (let i = 0; i < pil; i++) T.px(px + i, y, at(Lm, 1.3 + (i === pil - 1 ? 0.9 : i === 0 ? -0.7 : 0) + (i === 3 || i === 6 ? -0.6 : 0))); T.rect(px - 1, yb - base - 6, pil + 2, 3, Lm[2]); T.rect(px - 1, top + 2, pil + 2, 3, Lm[2]); }
  for (let k = 0; k < Math.round((x1 - x0) / 24); k++) { const sx = x0 + 4 + Math.floor(hash(k, 1, sd) * (x1 - x0 - 8)), len = 10 + Math.floor(hash(k, 2, sd) * 26); for (let j = 0; j < len; j++) for (let i = 0; i < 2; i++) { const c = T.get(sx + i, top + j); if (c >>> 24 && WH.get(c)?.[0] === Lm) T.px(sx + i, top + j, lit(c, -1)); } }
  band(T, x0 - 3, x1 + 3, top - 4, 4, { b: 1.6 }); for (let x = x0 - 2; x < x1 + 2; x += 6) T.rect(x, top - 7, 3, 3, at(Lm, 1.5 + (x % 12 === 0 ? 0.5 : 0))); band(T, x0 - 5, x1 + 5, top - 10, 3, { b: 1.7 });
  slates(T, x0 - 6, x1 + 6, top - (o.pent ?? 22), top - 10, { seed: sd + 2, moss: true }); return { top }; }

// a MAUSOLEUM of the rich: kind 'temple' (podium, two columns in antis, pediment with acroteria), 'dome' (drum and a stone dome), 'pyramid', 'egypt' (battered walls, cavetto
// cornice); a BRONZE door FRAME round a dark opening (w x h), weather streaks from the cornice; a flushwork podium (the yards' own)
export function mausoleum(T, cx, yb, o = {}) { const kind = o.kind ?? 'temple', w = o.w ?? 96, hgt = o.h ?? 112, dh = o.dh ?? 72, dw = o.dw ?? 42, x0 = Math.round(cx - w / 2), x1 = x0 + w, sd = o.seed ?? 81, pod = 8;
  const top = yb - hgt, b0 = o.b ?? 1.1; flush(T, x0 - 4, yb - pod, x1 + 4, yb, { sz: 4, ref: yb }); band(T, x0 - 5, x1 + 5, yb - pod - 2, 2, { b: 1.3 });
  const wy0 = yb - pod - 2, bat = kind === 'egypt' ? 6 : 0;
  ashlar(T, x0, top, x1, wy0, { ch: 9, bw: 24, b: b0, seed: sd, mask: (x, y) => x >= x0 + bat * (wy0 - y) / (wy0 - top) && x < x1 - bat * (wy0 - y) / (wy0 - top) });
  for (let k = 0; k < 7; k++) { const sx = x0 + 6 + Math.floor(hash(k, 1, sd) * (w - 12)), len = 14 + Math.floor(hash(k, 2, sd) * 30); for (let j = 0; j < len; j++) for (let i = 0; i < 2; i++) { const c = T.get(sx + i, top + 2 + j); if (c >>> 24 && WH.get(c)?.[0] === Lm) T.px(sx + i, top + 2 + j, lit(c, j < len * 0.6 ? -1 : (j & 1) ? -1 : 0)); } } // black weather streaks from the cornice
  if (kind === 'temple') { const rx0 = Math.round(cx - dw / 2 - 24), rx1 = Math.round(cx + dw / 2 + 24); shade(T, rx0, top + 6, rx1, wy0, -1); for (let y = top + 6; y < wy0; y++) for (let k = 0; k < 3; k++) T.px(rx1 - 1 - k, y, lit(T.get(rx1 - 1 - k, y), k === 0 ? -1 : 0)); // the porch recess between the antae, in shadow
    for (const s of [-1, 1]) { const ccx = cx + s * (dw / 2 + 14); for (let y = top + 6; y < wy0 - 4; y++) for (let x = Math.round(ccx - 5); x < ccx + 5; x++) { const u = (x + 0.5 - ccx) / 5; T.px(x, y, at(Lm, 1.6 + u * 1.1 + ((x - Math.round(ccx - 5)) % 3 === 0 ? -0.4 : 0))); } ashlar(T, Math.round(ccx - 7), wy0 - 4, Math.round(ccx + 7), wy0, { ch: 4, bw: 14, b: 1.6 }); ashlar(T, Math.round(ccx - 7), top + 3, Math.round(ccx + 7), top + 7, { ch: 4, bw: 14, b: 1.8 }); }
    band(T, x0 - 4, x1 + 4, top - 2, 5, { b: 1.6 }); flatTri(T, x0 - 6, x1 + 6, top - 2, 28, { b: 1.5 }); T.hline(x0 - 6, x1 + 5, top - 3, Lm[0]); flatTri(T, x0 + 6, x1 - 6, top - 5, 19, { b: 0.9, under: false }); // the pediment: a raking cornice round a sunk tympanum, one value
    for (const [ax, ay] of [[x0 - 4, top - 2], [cx, top - 30], [x1 + 4, top - 2]]) { T.rect(Math.round(ax) - 3, ay - 7, 6, 7, at(Lm, 1.6)); T.rect(Math.round(ax) - 2, ay - 11, 4, 4, at(Lm, 2)); T.px(Math.round(ax) + 1, ay - 11, Lm[3]); }
    urn(T, cx, top - 12, 1); }
  else if (kind === 'dome') { band(T, x0 - 4, x1 + 4, top - 4, 4, { b: 1.6 }); const dr = w / 2 - 6, dcy = top - 4; for (let y = dcy - dr; y < dcy; y++) for (let x = Math.floor(cx - dr); x < cx + dr; x++) { const u = (x + 0.5 - cx) / dr, v = (dcy - y) / dr; if (u * u + v * v > 1) continue; const rib = Math.abs(Math.asin(cl(u, -1, 1)) * 5 / Math.PI * 2 % 1) < 0.12; T.px(x, y, at(SL, 2.7 + u * 1.2 - v * 0.3 + (rib ? -1 : 0) + ((dcy - y) % 6 === 0 ? -0.6 : 0))); }
    T.rect(Math.round(cx) - 3, dcy - dr - 8, 6, 8, Lm[1]); T.rect(Math.round(cx) - 4, dcy - dr - 3, 8, 2, Lm[2]); bell(T, cx, dcy - dr - 18, 9); }
  else if (kind === 'pyramid') { band(T, x0 - 4, x1 + 4, top - 4, 4, { b: 1.6 }); const ph = Math.round(w * 0.7); for (let y = top - 4 - ph; y < top - 4; y++) { const q = (y - (top - 4 - ph)) / ph, hw = (w / 2 + 2) * q; for (let x = Math.floor(cx - hw); x < cx + hw; x++) { const lip = (top - 4 - y) % 7 === 0; T.px(x, y, at(Lm, lip ? 0.6 : 1.4 + (x >= cx + hw - 1 ? 1 : 0))); } } }
  else { band(T, x0 - 2, x1 + 2, top - 3, 3, { b: 1.7 }); for (let j = 0; j < 8; j++) { const ex = Math.round(j * j * 0.18); for (let x = x0 + bat - 2 - ex; x < x1 - bat + 2 + ex; x++) T.px(x, top - 4 - j, at(Lm, j === 7 ? 2.6 : 1.2 + j * 0.12 + (x >= x1 - bat + ex ? 0.5 : 0))); } T.rect(Math.round(cx) - 10, top - 8, 20, 3, Lm[1]); }
  // the bronze door frame: architrave, its lit right side, a lettered bronze tablet over it; the opening dark
  const ox0 = Math.round(cx - dw / 2), ox1 = ox0 + dw, oy = wy0 - dh; for (let y = oy - 5; y < wy0; y++) for (let x = ox0 - 5; x < ox1 + 5; x++) { if (x >= ox0 && x < ox1 && y >= oy) continue; const e = x < ox0 ? x - ox0 + 5 : x >= ox1 ? ox1 + 4 - x : y - oy + 5; T.px(x, y, (e === 2 || e === 3) && hash(x >> 1, y >> 2, 7) > 0.72 ? at(Vg, 1 + (x >= ox1 ? 1 : 0)) : at(Bz, 1.4 + (e === 0 ? -1 : e === 1 ? 1.2 : e === 4 ? -0.6 : 0.3) + (x >= ox1 ? 0.5 : 0))); }
  darkIn(T, ox0, oy, ox1, wy0); T.doors.push({ cx, yb: wy0, w: dw, h: dh, x0: ox0, x1: ox1, y0: oy });
  if (hgt - dh > 24 && kind !== 'egypt') { for (let y = oy - 13; y < oy - 7; y++) for (let x = ox0 + 6; x < ox1 - 6; x++) T.px(x, y, at(Bz, 1.5 + (y === oy - 13 ? 1 : 0) + ((y - oy) % 2 === 0 && x > ox0 + 8 && x < ox1 - 8 && hash(x >> 1, y, 4) > 0.3 ? -1 : 0))); }
  return { top, x0, x1 }; }

// the DEAD-HOUSE (where the dead wait for the ground): a long low flint range under stone slates, a wide doorway 72 x 42 under a flat freestone lintel with a relieving arch
// of flint voussoirs, slatted air vents high in the wall (the dead want air), a hand-bell on a wrought bracket at 96, a lettered board over the door
export function deadHouse(T, x0, yb, o = {}) { const w = o.w ?? 200, h = o.h ?? 96, sd = o.seed ?? 91, x1 = x0 + w, yE = yb - h;
  flint(T, x0, yE, x1, yb, { seed: sd, ref: yb, gal: true }); quoins(T, x0, yE, yb, 'l', { b: 1.2 }); quoins(T, x1, yE, yb, 'r', { b: 1.5 }); slates(T, x0 - 4, x1 + 4, yE - (o.rr ?? 24), yE, { seed: sd + 1, moss: true, hip: o.hip ?? 0 });
  const dx = o.door ?? x0 + Math.round(w * 0.36), dr = doorway(T, dx, yb, { kind: 'flat', label: false, head: 8 });
  for (let x = dr.x0 - 10; x < dr.x1 + 10; x++) { const u = (x + 0.5 - dx) / 31, ya = yb - 80 - 4 - Math.round(Math.sqrt(Math.max(0, 1 - u * u)) * 9); for (let j = 0; j < 5; j++) T.px(x, ya - j, j === 4 ? Lm[2] : ((x - dx + 60) % 5 === 0) ? Lm[0] : at(St, 1.5 + (j === 3 ? 0.8 : 0))); }
  for (const vx of o.vents ?? [x0 + Math.round(w * 0.68), x0 + Math.round(w * 0.86)]) { for (let y = yE + 12; y < yE + 26; y++) for (let x = vx - 9; x < vx + 9; x++) T.px(x, y, (y - yE - 12) % 3 === 2 ? at(Wd, 1.6) : Dp[0]); band(T, vx - 11, vx + 11, yE + 9, 3, { b: 1.4 }); band(T, vx - 11, vx + 11, yE + 26, 2, { b: 1.4 }); }
  const bx = dr.x1 + 12; T.rect(bx, yb - 116, 2, 8, Ir[2]); for (let i = 0; i < 12; i++) T.px(bx + 2 + i, yb - 112 + Math.round(Math.sin(i * 0.4) * 1), Ir[2]); T.rect(bx + 11, yb - 111, 1, 3, Ir[3]); bell(T, bx + 12, yb - 106, 9);
  return { x1, yE, door: dr }; }
// the BIER-HOUSE: a small gabled flint house end-on, a wide round-headed cart arch (the wheeled bier dim inside), a flushwork panel in the gable, a cross finial, a date stone
export function bierHouse(T, cx, yb, o = {}) { const w = o.w ?? 104, h = o.h ?? 92, sd = o.seed ?? 101, x0 = Math.round(cx - w / 2), x1 = x0 + w, yE = yb - h;
  flint(T, x0, yE, x1, yb, { seed: sd, ref: yb }); quoins(T, x0, yE, yb, 'l', { b: 1.2 }); quoins(T, x1, yE, yb, 'r', { b: 1.6 });
  const g = gable(T, x0 - 3, x1 + 3, yE, Math.round(w * 0.42), { finial: 'cross', fill: (a, b, c, d, m) => flint(T, a, b, c, d, { seed: sd + 1, mask: m, ref: yE }) });
  for (let y = yE - 26; y < yE - 6; y++) for (let x = Math.round(cx) - 10; x < cx + 10; x++) if (g.inside(x, y + 4)) T.px(x, y, Dp[1]); flush(T, Math.round(cx) - 9, yE - 25, Math.round(cx) + 9, yE - 7, { sz: 6, ref: yE - 7, ox: Math.round(cx) - 9 });
  const dr = doorway(T, cx, yb, { kind: 'round', w: o.dw ?? 56, h: o.dh ?? 80, vw: 7, vn: 13, J: 7 });
  const bx = Math.round(cx); T.rect(bx - 20, yb - 34, 40, 3, at(Wd, 1.4)); T.hline(bx - 20, bx + 19, yb - 34, Wd[2]); for (const lx of [bx - 17, bx + 15]) T.rect(lx, yb - 31, 2, 16, Wd[1]); for (let yy = yb - 21; yy <= yb; yy++) for (let xx = bx - 11; xx <= bx + 11; xx++) { const dx = xx + 0.5 - (bx + 0.5), dy = yy + 0.5 - (yb - 10 + 0.5), r = Math.hypot(dx, dy); if (r >= 8.2 && r < 10.4) T.px(xx, yy, r >= 9.6 ? Ir[1] : at(Wd, dx - dy > 2 ? 2.3 : 1.3)); else if (r < 8.2 && (Math.abs(dx) < 0.7 || Math.abs(dy) < 0.7 || Math.abs(Math.abs(dx) - Math.abs(dy)) < 0.8)) T.px(xx, yy, at(Wd, 1.2)); } T.rect(bx - 1, yb - 11, 3, 3, Wd[3]); // the wheel: an iron tyre on a felloe, six spokes, the hub
  T.rect(x1 - 26, yE + 10, 16, 9, Lm[1]); T.hline(x1 - 26, x1 - 11, yE + 10, Lm[2]); for (let x = x1 - 24; x < x1 - 12; x += 3) T.rect(x, yE + 13, 2, 3, Lm[0]);
  return { x0, x1, yE, top: g.top, door: dr }; }
// the grave-diggers' SHED: walls laid of reused grave kerbs and broken headstones (slate and freestone slabs on their sides, scraps of lettering), a stone-slate pent on
// rough posts, an open front (dark) with spades and a mattock on the back wall, and the SPOIL TIP of raw clay beside it with a plank run up it
export function shed(T, x0, yb, o = {}) { const w = o.w ?? 120, h = o.h ?? 84, sd = o.seed ?? 111, x1 = x0 + w, ow = o.ow ?? 56, ox = x0 + (o.ox ?? 14);
  for (let y = yb, r = 0; y > yb - h; r++) { const ch = 6 + Math.floor(hash(r, 1, sd) * 6); let x = x0 - Math.floor(hash(r, 2, sd) * 14); while (x < x1) { const sw = 14 + Math.floor(hash(x, r, sd) * 22), sl = hash(x, r, sd + 3) > 0.45, Rr = sl ? Ir : Lm, b = sl ? 1.5 : 1.0;
      for (let yy = Math.max(yb - h, y - ch); yy < y; yy++) for (let xx = Math.max(x0, x); xx < Math.min(x1, x + sw); xx++) { let t = b + (yy === y - ch ? 1 : 0) + (xx === x + sw - 2 ? 0.6 : 0); if (yy === y - 1 || xx === x + sw - 1) t = b - 1.4; if (!sl && hash(x, r, sd + 5) > 0.6 && (yy - y + ch) === 3 && (xx - x) % 3 !== 2 && xx > x + 3 && xx < x + sw - 4) t -= 0.9; T.px(xx, yy, at(Rr, t)); }
      x += sw; } y -= ch; }
  for (let y = yb - h + 10; y < yb; y++) for (let x = ox; x < ox + ow; x++) T.px(x, y, at(Dp, y > yb - 6 ? 1 : 0.4)); // the open front
  for (const [tx, kind] of [[ox + 10, 'spade'], [ox + 22, 'spade'], [ox + 36, 'mattock'], [ox + 47, 'spade']]) { const ty = yb - h + 22; T.rect(tx, ty, 2, 30, at(Wd, 1.5)); T.px(tx + 1, ty, Wd[2]); if (kind === 'spade') { T.rect(tx - 2, ty + 30, 6, 9, at(Ir, 1.6)); T.rect(tx + 2, ty + 30, 2, 9, Ir[2]); T.rect(tx - 2, ty - 2, 6, 2, at(Wd, 1)); } else { T.rect(tx - 7, ty + 2, 16, 3, at(Ir, 1.7)); T.hline(tx - 7, tx + 8, ty + 2, Ir[3]); } }
  for (const px of [ox - 4, ox + ow]) { for (let y = yb - h + 6; y < yb; y++) for (let i = 0; i < 4; i++) T.px(px + i, y, at(Wd, 1.6 + (i === 3 ? 0.8 : i === 0 ? -0.6 : 0))); }
  for (let y = yb - h - 6; y < yb - h + 8; y++) { const q = (y - (yb - h - 6)) / 14; for (let x = x0 - 6; x < x1 + 6; x++) { if (y < yb - h - 6 + Math.round((x - x0 + 6) * 6 / (w + 12)) * 0) continue; T.px(x, y, at(SL, q > 0.9 ? 1 : 2.6 + (((x + Math.floor(q * 3) * 5) % 9) === 0 ? -1.2 : 0) + (x > x1 + 2 ? 0.6 : 0))); } }
  T.hline(x0 - 6, x1 + 5, yb - h - 6, Lm[1]);
  if (o.tip !== false) { const tx = o.tipX ?? x1 + 50, tw = o.tipW ?? 110, th = o.tipH ?? 46; for (let x = Math.round(tx - tw / 2); x < tx + tw / 2; x++) { const u = (x + 0.5 - tx) / (tw / 2), top = yb - Math.round(th * Math.pow(Math.max(0, 1 - Math.abs(u) ** 1.5), 0.9) * (0.92 + 0.08 * hash(x >> 2, 1, sd)));
      for (let y = top; y < yb; y++) { const d = y - top; let c = at(Dt, 2.4 + (d === 0 ? 1 : 0) + (u > 0.2 && d < 3 ? 0.6 : u < -0.4 ? -0.7 : 0) - (d > 18 ? 0.7 : 0)); if (hash(x >> 1, y >> 1, sd + 7) > 0.93 && d > 2) c = at(Lm, 0.6); if (hash(x >> 2, y >> 2, sd + 8) > 0.9) c = at(Dt, 1.2); T.px(x, y, c); } }
    const p0 = [tx - tw * 0.42, yb - 2], p1 = [tx - 4, yb - th + 6]; const n = Math.ceil(Math.hypot(p1[0] - p0[0], p1[1] - p0[1])); for (let i = 0; i <= n; i++) { const x = Math.round(p0[0] + (p1[0] - p0[0]) * i / n), y = Math.round(p0[1] + (p1[1] - p0[1]) * i / n); T.px(x, y - 1, Wd[3]); T.px(x, y, Wd[2]); T.px(x, y + 1, Wd[1]); } }
  return { x1 }; }
// the sexton's BELL TOWER: a square flint tower of three stages (string courses), angle buttresses, a doorway 72 x 42, a lancet, an OPEN belfry with the bell hung on its
// headstock and wheel, a flushwork battlement with corner pinnacles
export function bellTower(T, cx, yb, o = {}) { const w = o.w ?? 78, h = o.h ?? 270, sd = o.seed ?? 121, x0 = Math.round(cx - w / 2), x1 = x0 + w, top = yb - h, s1 = yb - 108, s2 = top + 74;
  flint(T, x0, top, x1, yb, { seed: sd, ref: yb }); for (const y of [s1, s2]) band(T, x0 - 2, x1 + 2, y, 4, { b: 1.5 });
  buttress(T, x0 + 2, top + 40, yb, { w: 12, stages: 3, seed: sd + 1 }); buttress(T, x1 - 2, top + 40, yb, { w: 12, stages: 3, seed: sd + 2 });
  doorway(T, cx, yb, { kind: 'tudor' }); lancet(T, cx, s2 + 46, 12, 40, {});
  const bo = 26, bys = top + 26, bh = 44; for (const s2 of [-1, 1]) ashlar(T, s2 < 0 ? Math.round(cx - bo / 2) - 5 : Math.round(cx + bo / 2), bys + 16, s2 < 0 ? Math.round(cx - bo / 2) : Math.round(cx + bo / 2) + 5, bys + bh, { ch: 7, bw: 5, b: 1.3 + (s2 > 0 ? 0.4 : 0) }); const tf = voussoirs(T, cx, bys + 16, bo / 2, { kind: 'pointed', k: 0.8, vw: 5, b: 1.4, sw: 6 }); // the belfry opening: pointed voussoirs on imposts
  darkIn(T, Math.round(cx - bo / 2), bys, Math.round(cx + bo / 2), bys + bh, tf); T.rect(Math.round(cx - bo / 2), bys + 14, bo, 3, at(Wd, 1.4)); T.hline(Math.round(cx - bo / 2), Math.round(cx + bo / 2) - 1, bys + 14, Wd[2]);
  for (let a = 0; a < 44; a++) { const t = a / 44 * Math.PI * 2; T.px(Math.round(cx + 7 + Math.cos(t) * 7), Math.round(bys + 15 + Math.sin(t) * 7), at(Wd, Math.cos(t) - Math.sin(t) > 0 ? 2 : 1)); } bell(T, cx, bys + 18, 16); T.rect(Math.round(cx - bo / 2) - 4, bys + bh, bo + 8, 3, Lm[2]);
  flush(T, x0 - 2, top - 14, x1 + 2, top, { sz: 7, ref: top }); for (let x = x0 + 4; x < x1 - 8; x += 14) T.rect(x, top - 14, 7, 7, 0); band(T, x0 - 3, x1 + 3, top - 2, 3, { b: 1.5 });
  for (let x = x0 - 2; x < x1 + 2; x++) if (!T.a(x, top - 15) && T.a(x, top - 14)) T.px(x, top - 14, Lm[2]);
  for (const px of [x0 - 2, x1 - 5]) { T.rect(px, top - 30, 7, 16, (x, y) => at(Lm, 1.4 + (x === px + 6 ? 0.8 : 0))); flatTri(T, px - 1, px + 8, top - 30, 14, { b: 1.5, under: false }); }
  return { top }; }
// the CHARNEL HOUSE end-on: a bone-hole UNDERCROFT half in the ground (its grated lights at the foot, its doorway 72 x 42), a chapel over it lit by a two-light window under
// a label, angle buttresses, a flushwork band between the storeys, a cross on the gable; a lean-to on the moon side
export function charnel(T, cx, yb, o = {}) { const w = o.w ?? 150, h = o.h ?? 168, sd = o.seed ?? 131, x0 = Math.round(cx - w / 2), x1 = x0 + w, yE = yb - h;
  if (o.lean !== false) { const lx1 = x1 + 46; flint(T, x1 - 4, yb - 64, lx1, yb, { seed: sd + 9, ref: yb }); quoins(T, lx1, yb - 64, yb, 'r'); for (let y = yb - 82; y < yb - 62; y++) { const xa = x1 - 4, xb = Math.round(x1 + (y - (yb - 82)) * 2.4); for (let x = xa; x < Math.min(lx1 + 3, xb); x++) T.px(x, y, at(SL, (y - yb + 82) % 5 === 4 ? 1.2 : 2.6 + (x > lx1 - 2 ? 0.6 : 0))); } sqWin(T, x1 + 22, yb - 50, 14, 18, { bars: true }); }
  flint(T, x0, yE, x1, yb, { seed: sd, ref: yb }); quoins(T, x0, yE, yb, 'l', { b: 1.2 }); quoins(T, x1, yE, yb, 'r', { b: 1.5 });
  gable(T, x0 - 3, x1 + 3, yE, Math.round(w * 0.45), { finial: 'cross', seed: sd + 1 });
  flush(T, x0, yb - 80, x1, yb - 72, { sz: 4, ref: yb - 72 }); band(T, x0 - 1, x1 + 1, yb - 82, 2, { b: 1.5 });
  doorway(T, cx, yb, { kind: 'tudor' }); for (const gx of [x0 + 20, x1 - 20]) { sqWin(T, gx, yb - 24, 18, 12, {}); }
  const wh = o.wh ?? 54, wy = yb - 100 - wh; for (const s of [-1, 1]) lancet(T, cx + s * 11, wy, 14, wh, { lit: o.lit && s > 0, dim: true, hood: false }); const hf = archTop('pointed', cx, 26, wy + 26, { k: 0.75 }); for (let x = Math.round(cx) - 26; x < cx + 26; x++) { const y = hf(x); T.px(x, y, Lm[3]); T.px(x, y + 1, Lm[0]); }
  buttress(T, x0 + 4, yE + 24, yb, { w: 12, stages: 2, seed: sd + 2 }); buttress(T, x1 - 4, yE + 24, yb, { w: 12, stages: 2, seed: sd + 3 });
  return { x0, x1, yE }; }

// an Irish (fastigiate) yew: a tall upright column of sprays, rounded crown, lit on the moon side
export function yewCol(T, cx, yb, h, w, o = {}) { const sd = o.seed ?? cx, top = yb - h, prof = (q) => q < 0.12 ? Math.sqrt(q / 0.12) * 0.8 : q < 0.7 ? 0.8 + (q - 0.12) * 0.35 : 1 - (q - 0.7) * 0.7;
  for (let y = top + 4; y < yb - 6; y++) { const q = (y - top) / h, hw = w / 2 * prof(q) - 2; for (let x = Math.round(cx - hw); x < cx + hw; x++) T.px(x, y, Lf[0]); }
  for (let i = 0; i < Math.round(h * w / 70); i++) { const q = 0.04 + hash(i, 1, sd) * 0.88, hw = w / 2 * prof(q), u = (hash(i, 2, sd) * 2 - 1) * 0.85, sx = cx + u * hw, sy = top + q * h;
    spray(T, sx, sy, 4 + hash(i, 3, sd) * 4, 3 + hash(i, 4, sd) * 3, { seed: sd + i, b: 1.3 + (u > 0.3 ? 0.6 : u < -0.4 ? -0.4 : 0) - q * 0.4 }); }
  for (let y = yb - 8; y < yb; y++) for (let x = Math.round(cx - 3); x < cx + 3; x++) T.px(x, y, at(YB, 2.5 + (x > cx ? 1 : -0.5))); }
// the LYCH-GATE end-on, as a far view from inside the yards (the same build as `lychgate`: oak posts on pads, curved tudor braces, stone slates, finials): the passage
// through it is dark, at least 60 x 40
export function lychEnd(T, cx, yb, o = {}) { const w = o.w ?? 58, pw = 7, x0 = Math.round(cx - w / 2), x1 = x0 + w, tb = yb - (o.tb ?? 92), rise = o.rise ?? 40;
  const oak = (x, y, ww, hh, vert) => { for (let j = 0; j < hh; j++) for (let i = 0; i < ww; i++) T.px(x + i, y + j, at(Wd, 2 + (vert ? (i === ww - 1 ? 1 : i === 0 ? -0.8 : 0) : (j === 0 ? 1 : j === hh - 1 ? -0.9 : 0)))); };
  darkIn(T, x0 + pw, tb, x1 - pw, yb); for (const px of [x0, x1 - pw]) { oak(px, tb, pw, yb - tb - 5, true); ashlar(T, px - 2, yb - 5, px + pw + 2, yb, { ch: 5, bw: pw + 4, b: 1.1 }); }
  const acx = cx, hw = w / 2 - pw, ys = tb + 30, tf = archTop('tudor', acx, hw, ys, { rise: 20 }); for (let x = x0 + pw; x < x1 - pw; x++) { const y = tf(x); for (let j = 0; j < 5; j++) T.px(x, y - j, at(Wd, j === 0 ? 0.6 : j === 4 ? 2.8 : 2)); for (let y2 = tb + 7; y2 < y - 4; y2++) T.px(x, y2, at(Wd, 1)); }
  oak(x0 - 5, tb, w + 10, 7, false); const gx0 = x0 - 12, ghw = (w + 24) / 2; // the gable end: upright oak boarding in one value, a king post on a collar, under the slate verge
  for (let y = tb - rise; y < tb; y++) { const e = (y + 0.5 - (tb - rise)) / rise * ghw; for (let x = Math.round(cx - e); x < Math.round(cx + e); x++) { const bx = (((x - gx0) % 6) + 6) % 6; T.px(x, y, at(Wd, bx === 0 ? 0.3 : 1.2 + (bx === 5 ? 0.4 : 0))); } }
  const cy2 = tb - Math.round(rise * 0.42), ce = (cy2 - (tb - rise)) / rise * ghw; T.rect(Math.round(cx - ce) + 3, cy2, Math.round(2 * ce) - 6, 4, (x, y) => at(Wd, y === cy2 ? 2.8 : y === cy2 + 3 ? 1 : 2)); T.rect(Math.round(cx) - 2, tb - rise + 6, 5, rise - 6, (x) => at(Wd, x === Math.round(cx) + 2 ? 2.8 : x === Math.round(cx) - 2 ? 1.2 : 2));
  for (let x = gx0 - 1; x < x1 + 13; x++) { const ye = Math.round(tb - rise + Math.abs(x + 0.5 - cx) / ghw * rise); T.px(x, ye - 5, at(SL, 4)); T.px(x, ye - 4, at(SL, 2)); }
  for (let x = x0 - 12; x < x1 + 12; x++) { const ye = tb - rise + Math.abs(x + 0.5 - cx) / ((w + 24) / 2) * rise; T.px(x, Math.round(ye) - 3, Wd[3]); T.px(x, Math.round(ye) - 2, Wd[2]); T.px(x, Math.round(ye) - 1, Wd[1]); }
  T.rect(Math.round(cx) - 1, tb - rise - 14, 3, 12, at(Wd, 2)); T.rect(Math.round(cx) - 2, tb - rise - 16, 5, 3, Wd[3]); T.doors.push({ cx, yb, w: w - 2 * pw, h: yb - tf(cx), x0: x0 + pw, x1: x1 - pw, y0: tf(cx) }); return { tb }; }
// a flight of stone steps up a retaining wall, side-on: treads `run` deep, risers `rise` high, from (x0, yb) up to the top at yTop (dir +1 climbs to the right)
export function flight(T, x0, yb, yTop, o = {}) { const rise = o.rise ?? 7, run = o.run ?? 9, n = Math.ceil((yb - yTop) / rise), dir = o.dir ?? 1;
  for (let i = 0; i < n; i++) { const y = yb - (i + 1) * rise, xs = x0 + dir * i * run; for (let k = 0; k < run + 2; k++) { const x = dir > 0 ? xs + k : xs - k; for (let yy = Math.max(yTop, y); yy < yb; yy++) T.px(x, yy, yy === Math.max(yTop, y) ? Lm[2] : yy === Math.max(yTop, y) + 1 ? Lm[1] : at(Lm, (yy - y) % rise === rise - 1 ? 0 : 1)); } } }
