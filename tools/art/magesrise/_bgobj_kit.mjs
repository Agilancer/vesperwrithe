// Mages' Rise painter kit, shared by the background objects (`_bgobj_*.mjs`) and the parallax strips (`_parallax_kit.mjs` re-exports it), so a landmark
// drawn in both (the Wardwright's tower, the loggia, the ward-gate, the bell frame, the blasted tower, the crystal) is ONE construction wherever it stands.
// Everything is a FLAT side-on elevation at Straker's scale (64 px tall): a doorway 72 x 42 inside its jambs (parallax may go to 60, never under 56), a storey
// 88..96, a window 22..28 x 30..38, hung things clear 88. The Rise is WARDS: ablaq banding (pale blue-grey courses against violet-black ones), round drums
// whose block joints crowd toward their edges (roundness from the joints, never a 3/4 view), conical caps hung with LOZENGE slates (diamonds, not scales),
// pointed horseshoe arches of alternating voussoirs with a glyph keystone, glyphs cut in the stone with a faint violet glow in the cut (ENV.glassV 2..3, a
// lift, never a halo), brass ward-nails in constellations joined by etched lines, pierced interlace screens, standing ward-stones (tall, faceted, brass-capped:
// never a round-headed slab, which is a headstone), bronze ward-bells, crystal breaking from the bedrock (dim violet and ice), the Duke's ochre chains and padlocks.
// Light: the MOON, upper right, cold: a lift on top edges and right faces in each material's own ramp; the only other light is a few blue lamp panes and the
// faint glyph glow. Master ramps only (ENV, ZOMBIE). Outline ink ENV.deep[0].
import { Img, hash as H0, vnoise, bayer, mix } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, bayer, vnoise, mix };
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const Pl = E.pool, St = E.stone, Dp = E.deep, Ir = E.iron, Go = E.gold, Bz = E.bronze, Gv = E.glassV, Gl = E.glass, Ic = E.ice, Sk = E.sky, Cd = E.cloud, Mo = E.moon, Mi = E.mist, Mb = E.marble, Wd = E.wood, Bk = E.bark, Ea = E.earth;
export const Rb = Z.ragB, Rg = Z.rag, Bn = Z.bone, Ru = Z.rust, Dt = Z.dirt;
const WH = new Map(); for (const R of [Pl, St, Dp, Ir, Go, Bz, Gv, Gl, Ic, Sk, Cd, Mi, Mb, Wd, Bk, Ea, Rb, Rg, Bn, Ru, Mo, Dt]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
// step a colour up (+) or down (-) its own ramp
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };
export const OL = Dp[0];
export const pmod = (a, n) => ((a % n) + n) % n;

// periodic value noise over the 512 wrap of a strip (scale must divide 512); harmless on a plain canvas
export const PW = 512;
export const pn = (x, scale, seed = 0, y = 0) => { const n = PW / scale, xi = Math.floor(x / scale), f = x / scale - xi, s = f * f * (3 - 2 * f), a = H0(pmod(xi, n), y, seed), b = H0(pmod(xi + 1, n), y, seed); return a + (b - a) * s; };

// a canvas whose writes may wrap left-right (strips); `flames` collects burning-flame points, `L` late passes (lit panes, painted after a strip's fog)
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.flames = []; this.L = []; }
  px(x, y, c) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = pmod(x, this.w); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = Math.floor(x); y = Math.floor(y); if (this.wrap) x = pmod(x, this.w); return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, f ? c(x + i, y + j) : c); return this; }
  hline(x0, x1, y, c) { if (x1 < x0) [x0, x1] = [x1, x0]; for (let x = x0; x <= x1; x++) this.px(x, y, c); return this; }
  vline(x, y0, y1, c) { if (y1 < y0) [y0, y1] = [y1, y0]; for (let y = y0; y <= y1; y++) this.px(x, y, c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) { const col = f ? c(x, y) : c; if (col) this.px(x, y, col); } } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) { const r = fn(c, x, y); if (r) this.px(x, y, r); } } }
}
export const shade = (T, x0, y0, x1, y1, d = 1) => T.map(x0, y0, x1, y1, (c) => lit(c, -d));
// the moon on the silhouette of what is painted in a box: top edges and right faces lifted (two steps on the tops, one on the right) in their own ramps
export function sheen(T, x0, y0, x1, y1, o = {}) { const out = [], up = o.up ?? 2, rt = o.rt ?? 1;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; if (!T.a(x, y - 1) && T.a(x, y + 2)) out.push([x, y, lit(c, up)]); else if (!T.a(x + 1, y) && T.a(x - 2, y) && T.a(x, y - 1)) out.push([x, y, lit(c, rt)]); }
  for (const [x, y, c] of out) T.px(x, y, c); }

// ---- the ward runes: cut in the stone, the cut holding a faint violet glow (a 1..2 step lift on the stroke, never a halo) ----------------------------------------
const G5 = [
  ['..#..', '.###.', '#.#.#', '..#..', '..#..', '.#.#.', '#...#'], ['.###.', '#...#', '#.#.#', '#...#', '.###.', '..#..', '.###.'],
  ['#...#', '.#.#.', '..#..', '..#..', '.###.', '#.#.#', '..#..'], ['#####', '#...#', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'],
  ['#...#', '.#.#.', '..#..', '.#.#.', '#...#', '..#..', '.###.'], ['###..', '#.#..', '#.###', '#...#', '#####', '..#..', '..#..'],
  ['#...#', '#####', '#...#', '#####', '#...#', '..#..', '..#..'], ['.##..', '#..#.', '#....', '#..##', '.##.#', '....#', '..##.'],
  ['..#..', '#.#.#', '.###.', '#####', '.###.', '#.#.#', '..#..'], ['..#..', '..#..', '#.#.#', '.###.', '..#..', '.#.#.', '#...#']];
const G3 = [['.#.', '###', '.#.', '#.#', '.#.'], ['###', '#.#', '.#.', '.#.', '###'], ['#.#', '.#.', '###', '.#.', '#.#'], ['.#.', '#.#', '.#.', '###', '.#.'], ['##.', '.#.', '.##', '.#.', '##.'], ['#.#', '###', '#.#', '.#.', '.#.']];
export const NG = G5.length, NS = G3.length;
// one rune at (x, y) (top left): o.small = the 3 x 5 set; c the stroke (default the glow), core a brighter step where strokes cross
export function rune(T, x, y, id, o = {}) { const g = (o.small ? G3 : G5)[pmod(id, o.small ? G3.length : G5.length)], c = o.c ?? Gv[2], core = o.core ?? Gv[3];
  for (let j = 0; j < g.length; j++) for (let i = 0; i < g[j].length; i++) { if (g[j][i] !== '#') continue; const n = (g[j][i - 1] === '#') + (g[j][i + 1] === '#') + ((g[j - 1] || '')[i] === '#') + ((g[j + 1] || '')[i] === '#'); T.px(x + i, y + j, n >= 3 && o.core !== false ? core : c); } }
// a column (or row) of runes down a face, spaced by `gap`
export function runeCol(T, x, y0, y1, o = {}) { const h = o.small ? 5 : 7, gap = o.gap ?? 3; let k = o.id ?? 0; for (let y = y0; y + h <= y1; y += h + gap) rune(T, x, y, k++ * (o.step ?? 3) + (o.seed ?? 0), o); }
export function runeRow(T, x0, x1, y, o = {}) { const w = o.small ? 3 : 5, gap = o.gap ?? 3; let k = o.id ?? 0; for (let x = x0; x + w <= x1; x += w + gap) rune(T, x, y, k++ * (o.step ?? 7) + (o.seed ?? 0), o); }

// ---- brass ward-nails driven in constellations, joined by lines etched in the stone ------------------------------------------------------------------------------
export function nail(T, x, y, o = {}) { const R = o.R ?? Go, b = o.b ?? 2; T.px(x, y, at(R, b)); T.px(x + 1, y, at(R, b + 1)); T.px(x, y + 1, at(R, b - 1)); T.px(x + 1, y + 1, at(R, b - 0.5)); }
// a constellation of n nails in a box joined by etched lines (the line a step under the stone it is cut in)
export function nails(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 1, n = o.n ?? 5, P = [];
  for (let i = 0; i < n; i++) P.push([Math.round(x0 + 1 + hash(i, 1, sd) * (x1 - x0 - 3)), Math.round(y0 + 1 + hash(i, 2, sd) * (y1 - y0 - 3))]);
  P.sort((a, b) => a[0] - b[0]);
  if (o.lines !== false) for (let i = 0; i + 1 < P.length; i++) { const [ax, ay] = P[i], [bx, by] = P[i + 1], L = Math.max(Math.abs(bx - ax), Math.abs(by - ay)); for (let k = 2; k < L - 1; k++) { const x = Math.round(ax + (bx - ax) * k / L), y = Math.round(ay + (by - ay) * k / L); const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, -1)); } }
  for (const [x, y] of P) nail(T, x, y, o); return P; }

// ---- dressed stone ------------------------------------------------------------------------------------------------------------------------------------------------
// courses of dressed stone counted up from `ref` (`ch` tall), blocks of varying length whose joints wrap at 512 on a strip; each block's top arris lit, its right end
// lit and its left end dark, ink-violet joints, tooling chips in 2..4 px clusters. o.band(row) -> [R, b] chooses each course's stone (ablaq); o.sh(x, y) shifts value.
export function courseAt(d, chs) { if (typeof chs === 'number') { const row = Math.floor(d / chs); return { row, ry: chs - 1 - (d - row * chs), ch: chs }; } let L = 0; for (const c of chs) L += c; const cyc = Math.floor(d / L); let r = d - cyc * L, i = 0; while (r >= chs[i]) { r -= chs[i]; i++; } return { row: cyc * chs.length + i, ry: chs[i] - 1 - r, ch: chs[i] }; }
export function masonry(T, x0, y0, x1, y1, o = {}) { const chs = o.chs ?? o.ch ?? 8, sd = o.seed ?? 1, ref = o.ref ?? y1, bw0 = o.bw ?? 26, J = o.joint;
  for (let y = y0; y < y1; y++) { const { row, ry, ch } = courseAt(ref - 1 - y, chs), [R, b] = o.band ? o.band(row) : [o.R ?? St, o.b ?? 3];
    const bw = Array.isArray(bw0) ? bw0[pmod(row, bw0.length)] : bw0, n = Math.max(1, Math.round(512 / bw)), bwx = 512 / n, off = Math.floor(hash(row, 3, sd) * bwx), jit = (k) => Math.round((hash(pmod(k, n), row, sd + 1) - 0.5) * bwx * 0.5);
    for (let x = x0; x < x1; x++) { const u = pmod(x + off - (o.ox ?? 0), 512); let k = Math.floor(u / bwx); if (u < k * bwx + jit(k)) k--; const s0 = k * bwx + jit(k), s1 = (k + 1) * bwx + jit(k + 1), lx = u - s0, len = s1 - s0;
      const hv = hash(pmod(k, n), row, sd + 2); let t = b + (hv < 0.22 ? -0.35 : hv > 0.82 ? 0.3 : 0);
      if (ry === 0) t += 0.9; else if (ry === 1 && ch > 5) t += 0.25; if (lx >= len - 1.5) t += 0.6; else if (lx < 2.5 && lx >= 1) t -= 0.4;
      // a worn arris: now and then a block's top right corner is knocked off (a 3 x 2 notch, dark, its lower lip lit)
      if (hv > 0.9 && lx >= len - 4 && ry < 2) t -= 1.2; else if (hv > 0.9 && lx >= len - 4 && ry === 2) t += 0.5;
      if (o.sh) t += o.sh(x, y);
      T.px(x, y, (ry === ch - 1 || lx < 1) ? (J ?? R[0]) : at(R, t)); } } }
// the ablaq: pale blue-grey courses alternating with violet-black ones; `pat` is the rhythm read upward from the ref line (1 pale, 0 dark)
export const ABLAQ = { pale: [Mb, 2.7], dark: [Pl, 1.5], chs: [9, 6] };
export const ablaqBand = (pat = [1, 0], pale = ABLAQ.pale, dark = ABLAQ.dark) => (row) => (pat[pmod(row, pat.length)] ? pale : dark);
export function ablaq(T, x0, y0, x1, y1, o = {}) { masonry(T, x0, y0, x1, y1, { chs: ABLAQ.chs, ...o, band: o.band ?? ablaqBand(o.pat, o.pale, o.dark) }); }

// a round DRUM of courses: block joints spaced by equal angle (they crowd toward the limbs: the roundness), each column shaded by the angle of its face to the moon
// (upper right), the lit arris of each course only on the moon side, a dark limb on the left
export const drumShade = (u) => (u <= -0.86 ? -1.4 : u < -0.45 ? -0.9 : u < 0.02 ? -0.35 : u < 0.42 ? 0.15 : u < 0.84 ? 0.6 : u < 1 ? 0.3 : -1.4);
export function drum(T, cx, w, y0, y1, o = {}) { const r = w / 2, ref = o.ref ?? y1, sd = o.seed ?? 1, nb = o.nb ?? Math.max(8, Math.round(w / 5)), J = o.joint;
  const A = (x) => Math.asin(cl((x - cx) / r, -1, 1)) / (Math.PI * 2) * nb;
  for (let x = Math.floor(cx - r); x < Math.ceil(cx + r); x++) { const u = (x + 0.5 - cx) / r; if (Math.abs(u) > 1) continue; const sh = drumShade(u), a0 = A(x), a1 = A(x + 1);
    for (let y = y0; y < y1; y++) { const { row, ry, ch } = courseAt(ref - 1 - y, o.chs ?? o.ch ?? 8), [R, b] = o.band ? o.band(row) : [o.R ?? St, o.b ?? 3], off = (row & 1) * 0.5 + hash(row, 4, sd) * 0.25;
      const joint = Math.floor(a0 + off) !== Math.floor(a1 + off), k = Math.floor(a0 + off), hv = hash(k, row, sd + 2); let t = b + sh * 1.1 + (hv < 0.2 ? -0.3 : hv > 0.85 ? 0.25 : 0);
      if (ry === 0 && sh > -0.3) t += 0.8; if (o.sh) t += o.sh(x, y);
      T.px(x, y, ry === ch - 1 || joint ? (J ?? at(R, Math.min(1, b - 1.6 + sh * 0.3))) : at(R, t)); } } }
// a carved string course round a drum (cx, r given) or along a wall: a lit weathered top, a face cut with runes, a dark drip under it and its shadow on the wall
export function stringCourse(T, x0, x1, y, o = {}) { const h = o.h ?? 9, R = o.R ?? St, b = o.b ?? 3.6, cx = o.cx, r = o.r;
  for (let x = x0; x < x1; x++) for (let j = 0; j < 2; j++) { const c = T.get(x, y + h + j); if (c >>> 24) T.px(x, y + h + j, lit(c, j ? -0.5 : -1)); }
  for (let x = x0; x < x1; x++) { const sh = cx !== undefined ? drumShade((x + 0.5 - cx) / r) : 0; for (let j = 0; j < h; j++) { let t = b + sh + (j === 0 ? 1.6 : j === 1 ? 0.6 : j === h - 1 ? -1.5 : j === h - 2 ? -0.5 : 0); if (x === x1 - 1) t += 0.5; T.px(x, y + j, at(R, t)); } }
  if (o.runes !== false) { const small = o.small ?? h < 10, rw = small ? 3 : 5, rh = small ? 5 : 7, ry = y + Math.round((h - rh) / 2), g = o.gap ?? 3, grp = o.grp ?? 3, panel = grp * (rw + g) + 9; let k = 0;
    for (let x = x0 + (o.off ?? 4); x + panel < x1 - 2; x += o.span ?? panel) { for (let i = 0; i < grp; i++) { const xx = x + i * (rw + g), sh = cx !== undefined ? drumShade((xx + rw / 2 - cx) / r) : 0; if (sh < -0.8) continue; rune(T, xx, ry, (k++) * 3 + (o.seed ?? 0), { small, c: sh < -0.4 ? Gv[1] : Gv[2], core: sh < -0.4 ? Gv[2] : Gv[3] }); }
      const nx = x + grp * (rw + g) + 2, sh = cx !== undefined ? drumShade((nx - cx) / r) : 0; if (sh > -0.8) { const ny = y + Math.round(h / 2) - 1; nail(T, nx, ny); T.px(nx - 1, ny, at(R, b - 1)); } } } }
// a corbel table: stepped corbels every `p` px under a band, the shadow between them
export function corbels(T, x0, x1, y, o = {}) { const p = o.p ?? 8, h = o.h ?? 7, R = o.R ?? St, b = o.b ?? 3.2, cx = o.cx, r = o.r;
  for (let x = x0; x < x1; x++) { const k = pmod(x - x0 - 2, p), sh = cx !== undefined ? drumShade((x + 0.5 - cx) / r) : 0;
    for (let j = 0; j < h; j++) { const wdt = j < h * 0.45 ? 4 : j < h * 0.8 ? 3 : 2; if (k < wdt) T.px(x, y + j, at(R, b + sh + (k === wdt - 1 ? 0.7 : k === 0 ? -0.6 : 0) + (j === h - 1 ? -0.6 : 0))); else { const c = T.get(x, y + j); T.px(x, y + j, c >>> 24 ? lit(c, -1.5) : Dp[1]); } } } }

// ---- stains with a cause ---------------------------------------------------------------------------------------------------------------------------------------------
// rain run-off from under an overhang at y (a coping, a sill, a string course): streaks a step darker, 1..2 px wide, tapering, longest under the drips
export function streaks(T, x0, x1, y, len = 18, o = {}) { const sd = o.seed ?? 5, dens = o.dens ?? 0.3;
  for (let x = x0; x < x1; x++) { const v = pn(x, 8, sd), L = Math.round(len * (0.3 + 0.7 * pn(x, 32, sd + 1)) * (0.55 + 0.45 * hash(x, 0, sd)) * (v > 1 - dens ? 1 : 0)); if (L < 3) continue;
    for (let j = 0; j < L; j++) { const c = T.get(x, y + j); if (c >>> 24) T.px(x, y + j, lit(c, -1)); } } }
// rising damp at the foot of a wall: a band a step darker with a ragged, tide-like top
export function damp(T, x0, x1, yb, h = 10, o = {}) { const sd = o.seed ?? 7; for (let x = x0; x < x1; x++) { const top = yb - Math.round(h * (0.5 + 0.5 * pn(x, 16, sd))); for (let y = top; y < yb; y++) { const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, y === top ? -0.6 : -1)); } } }
// a ward-burn: where a ward was struck, the stone round a glyph is seared a step darker in a ragged ring, the glyph itself still holding its glow
export function seared(T, cx, cy, r = 8, o = {}) { const sd = o.seed ?? 3; for (let y = Math.floor(cy - r - 2); y <= cy + r + 2; y++) for (let x = Math.floor(cx - r - 2); x <= cx + r + 2; x++) { const d = Math.hypot(x + 0.5 - cx, (y + 0.5 - cy) * 1.15) / (r * (0.8 + 0.4 * vnoise(x / 3, y / 3, sd))); if (d > 1) continue; const c = T.get(x, y); if (c >>> 24 && WH.has(c) && WH.get(c)[0] !== Gv) T.px(x, y, lit(c, d < 0.55 ? -2 : -1)); } }

// ---- arches ------------------------------------------------------------------------------------------------------------------------------------------------------------
// the POINTED HORSESHOE arch of the Rise: two arcs of radius r meet over an opening w wide; their centres lie hs below the springing ys, so the curve swells past
// the jambs (the horseshoe) before the jambs step in by `inset`. inside(x, y) tests the opening; o.yb closes it at the foot.
export function archShape(cx, ys, w, o = {}) { const r = o.r ?? w * 0.9, d = r - w / 2, hs = o.hs ?? Math.round(w * 0.16), yc = ys + hs, inset = o.inset ?? Math.max(1, Math.round(w * 0.06)), jw = w / 2 - inset;
  const apex = yc - Math.sqrt(r * r - d * d);
  const inside = (x, y) => { const px = x + 0.5 - cx, py = y + 0.5; if (o.yb !== undefined && py >= o.yb) return false;
    if (py >= yc) { const cr = py - yc < r ? -d + Math.sqrt(Math.max(0, r * r - (py - yc) ** 2)) : 0; return Math.abs(px) < Math.max(jw, Math.min(w / 2, cr)); }
    return Math.hypot(px + d, py - yc) < r && Math.hypot(px - d, py - yc) < r; };
  return { r, d, yc, apex, jw, inside, cx, w, ys }; }
// the voussoir ring round an arch: thickness t, blocks by angle from their own centre, alternating pale and dark (the ablaq), a keystone at the apex cut with a rune;
// o.pale / o.dark = [R, b]; returns the shape
export function voussoirs(T, cx, ys, w, o = {}) { const A = archShape(cx, ys, w, o), t = o.t ?? Math.max(6, Math.round(w * 0.2)), n = o.n ?? 15, pale = o.pale ?? ABLAQ.pale, dark = o.dark ?? ABLAQ.dark, nn = n / 2;
  const ro = A.r + t, full = Math.atan2(Math.sqrt(A.r * A.r - A.d * A.d), A.d), x0 = Math.floor(cx - w / 2 - t - 4), x1 = Math.ceil(cx + w / 2 + t + 4), y0 = Math.floor(A.apex - t - 4);
  // the springing: where the curve comes back to the jamb (the foot of the horseshoe); the impost is set there
  const yImp = Math.round(A.yc + Math.sqrt(Math.max(0, A.r * A.r - (A.jw + A.d) ** 2))), step = o.stepped ?? t >= 5;
  const corner = (k, side) => { const a = (k / nn) * full, ccx = side > 0 ? -A.d : A.d; return [ccx + side * ro * Math.cos(a), A.yc - ro * Math.sin(a)]; };
  for (let y = y0; y < yImp; y++) for (let x = x0; x < x1; x++) { const px = x + 0.5 - cx, py = y + 0.5, side = px >= 0 ? 1 : -1, ccx = side > 0 ? -A.d : A.d, dd = Math.hypot(px - ccx, py - A.yc);
    if (A.inside(x, y) || dd < A.r - 0.01) continue; if (py < A.yc && Math.hypot(px + side * A.d, py - A.yc) < A.r) continue;
    const ang = Math.atan2(A.yc - py, Math.abs(px - ccx)), q = cl(ang / full, 0, 1), sv = q * nn, kk = Math.min(Math.floor(sv), Math.ceil(nn) - 1), key = q > 1 - 0.75 / nn;
    let inRing = dd <= ro && (py >= A.yc || Math.hypot(px + side * A.d, py - A.yc) < ro);
    if (!inRing && step && !key && py < A.yc + 1) { const [ax_, ay_] = corner(kk, side), [, by_] = corner(kk + 1, side); inRing = Math.abs(px) <= Math.abs(ax_) + 0.5 && py >= by_ - 0.5 && dd < ro + t * 0.8; }
    if (!inRing && key && step) inRing = Math.abs(px) < Math.max(3, t * 0.55) && py > A.apex - t - Math.round(t * 0.35) - 0.5;
    if (!inRing) continue;
    const [R, b] = key ? (o.key ?? pale) : (kk & 1 ? dark : pale), edge = !key && Math.abs(sv - Math.round(sv)) * (Math.min(dd, ro) * full / nn) < 0.55 && Math.round(sv) > 0;
    const tt = b + (dd > ro - 1.2 && dd <= ro ? 0.8 : dd < A.r + 1.2 ? -0.6 : 0) + (side > 0 ? 0.3 : -0.2); T.px(x, y, edge ? R[0] : at(R, tt)); }
  const sw = o.soffitW ?? 0.3;   // the soffit's width past the intrados: 0.3 leaves a hairline, ~1.8 a solid 2 px band
  if (o.soffit) for (let y = Math.floor(A.apex) - 1; y < yImp; y++) for (let x = x0; x < x1; x++) { const px = x + 0.5 - cx, py = y + 0.5, side = px >= 0 ? 1 : -1, ccx = side > 0 ? -A.d : A.d; if (A.inside(x, y)) continue; if (Math.hypot(px - ccx, py - A.yc) < A.r + sw && (py >= A.yc || Math.hypot(px + side * A.d, py - A.yc) < A.r + sw)) T.px(x, y, o.soffit === true ? Pl[0] : o.soffit); }
  if (o.keyRune !== false && t >= 6) rune(T, Math.round(cx - 1.5), Math.round(A.apex - t + Math.max(0, (t - 6) >> 1)), o.keyRune ?? 4, { small: true, c: Gv[2], core: Gv[3] });
  if (o.impost !== false && t >= 4) for (const side of [-1, 1]) { const xa = side < 0 ? Math.round(cx - w / 2 - t - 1) : Math.round(cx + A.jw - 1), xb = side < 0 ? Math.round(cx - A.jw + 1) : Math.round(cx + w / 2 + t + 1), ih = t >= 6 ? 4 : 3;
    for (let y = yImp; y < yImp + ih; y++) for (let x = xa; x < xb; x++) T.px(x, y, at(pale[0], pale[1] + (y === yImp ? 1 : y === yImp + ih - 1 ? -1.2 : 0) + (x === xb - 1 ? 0.5 : 0))); }
  A.t = t; A.yImp = yImp; return A; }
// fill an arch opening with a dark recess (deeper toward its head)
export function recess(T, A, yb, o = {}) { const x0 = Math.floor(A.cx - A.w / 2 - 2), x1 = Math.ceil(A.cx + A.w / 2 + 2), top = Math.floor(A.apex);
  for (let y = top; y < yb; y++) for (let x = x0; x < x1; x++) { if (!A.inside(x, y)) continue; const q = (y - top) / Math.max(1, yb - top), lx = x + 0.5 - A.cx; T.px(x, y, at(Dp, (q < 0.22 ? 0 : q > 0.92 ? 1.6 : 0.8) + (lx < -A.w / 2 + 4 ? -0.5 : 0) + (o.lift ?? 0))); } }
// an arch on its jambs: voussoirs, the opening dark to yb (or left empty: o.hole), plain dressed jambs the ring springs from
export function archway(T, cx, yb, w, hJ, o = {}) { const ys = yb - hJ, A = voussoirs(T, cx, ys, w, o); if (!o.hole) recess(T, A, yb, o); return A; }

// ---- openings ------------------------------------------------------------------------------------------------------------------------------------------------------
export function opening(T, x0, y0, x1, y1, o = {}) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = (y - y0) / (y1 - y0); T.px(x, y, at(Dp, (q < 0.12 ? 0 : q > 0.88 ? 1.4 : 0.8) + (x < x0 + 3 ? -0.5 : 0))); } if (o.floor !== false) T.hline(x0, x1 - 1, y1 - 1, Dp[2]); }
// the Rise's DOORWAY: long-and-short dressed jambs round a dark opening w x h (42 x 72), a lintel cut with runes, over it a pointed relieving arch of alternating
// voussoirs round a blind tympanum with a rune in a blind niche; stoop steps OUTSIDE the jambs. returns the frame box. The head is varied so no two buildings
// share it: o.lintel 'runes' (default) / 'plain' / 'cracked' (plain, cracked through: no relieving arch spared it); o.tymp 'nails' (a nail constellation) /
// 'jali' (the tympanum pierced as a fanlight); o.head 'joggle' (a joggled flat arch and no relieving arch)
export function doorway(T, cx, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, J = o.j ?? 7, LH = o.lh ?? 10, x0 = Math.round(cx - w / 2), x1 = x0 + w, top = yb - h, pale = o.pale ?? ABLAQ.pale, dark = o.dark ?? ABLAQ.dark, sd = o.seed ?? Math.round(cx);
  opening(T, x0, top, x1, yb, o);
  for (const s of [-1, 1]) for (let y = top; y < yb; y++) { const k = Math.floor((yb - 1 - y) / 12), long = (k & 1) === 0, jw = long ? J + 3 : J, xa = s < 0 ? x0 - jw : x1, xb = s < 0 ? x0 : x1 + jw, ry = (yb - 1 - y) % 12;
    for (let x = xa; x < xb; x++) { const [R, b] = (k % 4 === 1) && o.ablaqJamb !== false ? dark : pale; const t = b + (ry === 11 ? 0.9 : 0) + (x === xb - 1 ? 0.6 : x === xa ? -0.6 : 0); T.px(x, y, ry === 0 ? R[0] : at(R, t)); } }
  const lx0 = x0 - J - 4, lx1 = x1 + J + 4; for (let y = top - LH; y < top; y++) for (let x = lx0; x < lx1; x++) { const j = y - (top - LH); T.px(x, y, at(pale[0], pale[1] + (j === 0 ? 1.2 : j === LH - 1 ? -1.2 : 0) + (x === lx1 - 1 ? 0.5 : 0))); }
  if (o.head === 'joggle') { const n = 7, sw = (lx1 - lx0) / n, hh = LH + 6, j0 = Math.round(hh * 0.3), j1 = Math.round(hh * 0.7);
    // each stone's tooth (3 px) locks into the next stone's flank across the middle of the lintel, so every joint steps
    for (let y = top - hh; y < top; y++) for (let x = lx0; x < lx1; x++) { const j = y - (top - hh), mid = j >= j0 && j < j1, u = x - lx0 - (mid ? 3 : 0), k = Math.floor(u / sw), lxx = u - k * sw, [R, b] = (pmod(k, 2) === 1) ? dark : pale;
      const xb = lx0 + Math.round((Math.floor((x - lx0) / sw) + 1) * sw), step = (j === j0 || j === j1) && x >= xb && x < xb + 3 && x < lx1 - 1, edge = (lxx < 1 && x > lx0 + 1 && x < lx1 - 2) || step;
      T.px(x, y, edge ? R[0] : at(R, b + (j === 0 ? 1.1 : j === hh - 1 ? -1.1 : 0) + (lxx >= sw - 1.5 ? 0.5 : 0))); }
    nail(T, Math.round(cx) - 1, top - Math.round(hh / 2) - 1); return { x0, x1, top: top - hh, lx0, lx1, A: null }; }
  const lint = o.lintel ?? 'runes';
  if (lint === 'runes') { const small = LH < 10, rw = small ? 3 : 5; for (let x = x0 - J + 1, k = 0; x + rw <= x1 + J - 1; x += rw + 4, k++) rune(T, x, top - LH + Math.round((LH - (small ? 5 : 7)) / 2), k * 3 + sd, { small, c: Gv[2], core: Gv[3] }); }
  else if (lint === 'cracked') { let xc = Math.round(cx) + 4;   // from the soffit up across the face to the top bed: dark, two px where it gapes, its west lip catching the moon
    for (let j = 0; j < LH; j++) { const y = top - 1 - j; if (j > 0 && hash(j, 1, sd) < 0.55) xc -= 1; const gape = j >= 2 && j < LH - 3; T.px(xc, y, Dp[0]); if (gape) T.px(xc + 1, y, Dp[1]); T.px(xc - 1, y, at(pale[0], pale[1] + 0.9)); } }
  const plainHead = lint !== 'runes' || o.tymp; let A = null;
  if (o.relieve !== false) { const ys = top - LH, aw = w + 2 * J - 2; A = voussoirs(T, cx, ys, aw, { t: o.vt ?? 7, n: 13, hs: 0, inset: 0, r: aw * 0.8, pale, dark, keyRune: plainHead ? false : 1 + pmod(sd, 5) });
    for (let y = Math.floor(A.apex); y < ys; y++) for (let x = Math.floor(cx - aw / 2); x < cx + aw / 2; x++) if (A.inside(x, y)) T.px(x, y, at(pale[0], pale[1] - 0.9 + (y === ys - 1 ? -0.6 : 0)));
    if (o.tymp === 'nails') nails(T, Math.round(cx - aw * 0.26), Math.round(A.apex + 5), Math.round(cx + aw * 0.26), ys - 2, { n: 4, seed: sd });
    else if (o.tymp === 'jali') { const inn = (x, y) => y < ys - 1 && A.inside(x, y), xa = Math.floor(cx - aw / 2), xb = Math.ceil(cx + aw / 2);   // a fanlight: dark behind, the pierced stone over it
      for (let y = Math.floor(A.apex); y < ys - 1; y++) for (let x = xa; x < xb; x++) if (inn(x, y)) T.px(x, y, at(Dp, y < A.apex + 4 ? 0.2 : 0.9));
      lattice(T, xa, Math.floor(A.apex), xb, ys - 1, inn, { p: o.jp ?? 10, R: pale[0], b: pale[1] - 0.4, ox: Math.round(cx) - (o.jp ?? 10) / 2, oy: ys - 1 }); }
    else { const ty = Math.round((A.apex + ys) / 2) - 3; for (let y = ty - 2; y < ty + 9; y++) for (let x = Math.round(cx) - 5; x < cx + 5; x++) { const e = Math.abs(x + 0.5 - cx) / 5 + Math.max(0, (ty + 1 - y) / 4); if (e > 1) continue; T.px(x, y, at(pale[0], pale[1] - (e > 0.78 ? 1.8 : 1.2))); } rune(T, Math.round(cx) - 2, ty, 4 + pmod(sd, 7), { c: Gv[2], core: Gv[3] }); } }
  if (o.stoop) for (let k = 0; k < o.stoop; k++) for (const s of [-1, 1]) { const sx = s < 0 ? x0 - J - 3 - 10 - k * 7 : x1 + J + 3 + k * 7, sy = yb - (o.stoop - k) * 5; for (let y = sy; y < yb; y++) for (let x = sx; x < sx + 10; x++) T.px(x, y, at(St, 3.2 + (y === sy ? 1.2 : 0) + (x === sx + 9 ? 0.4 : 0))); }
  return { x0, x1, top, lx0, lx1, A }; }
// a LANCET window: a pointed opening w x h (its sill at y0 + h), a hood of alternating voussoirs, a pale sill; dark inside with an interlace grille, or lit by a blue
// lamp (o.lit, painted late on strips so the fog does not grey it)
export function lancet(T, cx, y0, w = 24, h = 34, o = {}) { const ys = y0 + Math.round(w * 0.62), yb = y0 + h, A = voussoirs(T, cx, ys, w, { t: o.t ?? 4, n: 9, hs: Math.round(w * 0.1), inset: 1, r: w * 0.85, keyRune: false, pale: o.pale, dark: o.dark });
  const inn = (x, y) => y < yb && (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw));
  const fill = (TT) => { for (let y = Math.floor(A.apex); y < yb; y++) for (let x = Math.floor(cx - w / 2); x < cx + w / 2; x++) { if (!inn(x, y)) continue; const q = (y - A.apex) / (yb - A.apex);
      TT.px(x, y, o.lit ? at(Gl, (o.litB ?? 2.3) - q * 1.2 - (o.dim ?? T.dim ?? 0)) : at(Dp, q < 0.2 ? 0.2 : 1)); }
    if (o.grille !== false) lattice(TT, Math.floor(cx - w / 2), Math.floor(A.apex), Math.ceil(cx + w / 2), yb, inn, { p: o.p ?? 12, R: o.gR ?? Mb, b: o.lit ? 2.2 - (o.dim ?? T.dim ?? 0) * 0.6 : (o.gB ?? 2.2), ox: Math.round(cx) - 6, oy: yb - 2 });
    else for (let y = Math.floor(A.apex) + 2; y < yb; y++) { TT.px(Math.round(cx) - 1, y, St[2]); TT.px(Math.round(cx), y, St[3]); } };
  if (o.lit && T.L && o.late !== false) T.L.push(fill); else fill(T);
  for (let x = Math.round(cx - w / 2 - 3); x < cx + w / 2 + 3; x++) { T.px(x, yb, St[5]); T.px(x, yb + 1, St[3]); T.px(x, yb + 2, St[1]); }
  return A; }

// an arrow-slit / stair light: a narrow dark slot with a pointed head in a dressed surround (pale stone, its right reveal lit), a sloped sill under it
export function slit(T, cx, y0, w = 4, h = 16, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, R = o.R ?? Mb, b = o.b ?? 2.6;
  for (let y = y0 - 2; y < y0 + h + 2; y++) for (let x = x0 - 2; x < x1 + 2; x++) { const head = y < y0 + w / 2 + 1 ? Math.abs(x + 0.5 - cx) > (y - y0 + 2) + 1 : false; if (head) continue; T.px(x, y, at(R, b + (x >= x1 ? 0.7 : x < x0 ? -0.5 : 0) + (y === y0 - 2 ? 0.6 : 0))); }
  for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x1; x++) { if (y < y0 + w / 2 && Math.abs(x + 0.5 - cx) > (y - y0) + 0.5) continue; T.px(x, y, x === x1 - 1 && w > 3 ? Dp[1] : Dp[0]); }
  for (let x = x0 - 3; x < x1 + 3; x++) { T.px(x, y0 + h + 2, at(R, b + 1.1)); T.px(x, y0 + h + 3, at(R, b - 1)); } }

// ---- the ward-lattice: a pierced stone screen (a jali) of eight-point stars (a square and a diamond laid over each other), each star's outline a stone strap
// joined to the next star's at the diamond tips; the star holes and the cross holes between them dark (or lamp-lit). p = the cell (12 or 16 best)
export function jali(X, Y, p = 16) { const dx = pmod(X, p) - p / 2 + 0.5, dy = pmod(Y, p) - p / 2 + 0.5, rs = p * 0.36, rd = p * 0.5, ax = Math.abs(dx), ay = Math.abs(dy), m = Math.max(ax, ay), l1 = ax + ay;
  const inU = m < rs || l1 < rd + 0.5, inU2 = m < rs - 2 || l1 < rd - 2.4; return { on: inU && !inU2, outer: !(m < rs - 1 || l1 < rd - 1), dx, dy }; }
export function lattice(T, x0, y0, x1, y1, inside, o = {}) { const p = o.p ?? 16, R = o.R ?? Mb, b = o.b ?? 3, ox = o.ox ?? 0, oy = o.oy ?? 0;
  if (o.edge) { const on = (x, y) => jali(x - ox, y - oy, p).on; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (inside && !inside(x, y)) continue; if (!on(x, y)) continue; const lt = !on(x + 1, y) || !on(x, y - 1), dk = !on(x - 1, y) || !on(x, y + 1); T.px(x, y, at(R, b + (lt && !dk ? 1 : dk && !lt ? -1 : 0))); } return; }
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (inside && !inside(x, y)) continue; const q = jali(x - ox, y - oy, p); if (!q.on) continue; const up = q.dx > 0 || q.dy < 0;
    T.px(x, y, at(R, b + (q.outer ? (up ? 0.8 : -0.3) : (up ? -0.3 : -0.9)))); } }

// ---- slate: LOZENGE slates hung on a cone or a tower skin (the exposed diamonds point down, their lower edges throwing a dark line on the slate below) ---------------
export function lozenge(s, y, o = {}) { const sw = o.sw ?? 10, sh = o.sh ?? 6; let best = null;
  for (const r of [Math.floor(y / sh), Math.floor(y / sh) + 1]) { const off = (r & 1) * sw / 2, k = Math.round((s - off) / sw), cs = k * sw + off, ds = s - cs, dy = y - r * sh, L = Math.abs(ds) / (sw / 2) + Math.abs(dy) / sh; if (!best || L < best.L) best = { L, ds, dy, k, r }; }
  const { L, ds, dy, k, r } = best; return { edge: L > 0.8 && dy > -0.5, lit: ds > 0 && dy < 0, dark: ds < 0 && dy > 0, k, row: r, L }; }
// a CONICAL CAP seen side-on: a flat triangle w at its base (a little bell-cast flare at the eave), h tall, hung with lozenge slates whose pitch closes up toward the
// limbs (the roundness), the moon on its right slope, a moulded eave, an iron finial with a brass knop and a crystal point
export function cone(T, cx, yb, w, h, o = {}) { const flare = o.flare ?? Math.max(2, Math.round(w * 0.06)), R = o.R ?? Ir, b = o.b ?? 2.1, sd = o.seed ?? 1, apex = yb - h;
  const hw = (y) => { const q = (yb - y) / h; return (w / 2) * (1 - q) + flare * Math.max(0, 1 - q / 0.16) ** 2; };
  for (let y = Math.floor(apex); y < yb; y++) { const half = hw(y + 0.5); if (half <= 0.4) continue;
    for (let x = Math.floor(cx - half); x < Math.ceil(cx + half); x++) { const u = (x + 0.5 - cx) / half; if (Math.abs(u) > 1) continue; const sh = drumShade(u), phi = Math.asin(cl(u, -1, 1)), s = phi * half + 1000;
      const L = lozenge(s, yb - y + 600, { sw: o.sw ?? 10, sh: o.sh ?? 6 }); let t = b + sh * 0.9 + (L.lit ? 0.45 : 0) + (L.dark ? -0.35 : 0) + (hash(L.k, L.row, sd) > 0.92 ? -0.5 : 0); const c = L.edge ? at(R, Math.min(t - 1.4, b - 0.6)) : at(R, t); T.px(x, y, c); } }
  for (let y = Math.floor(apex) + 1; y < yb; y++) { const half = hw(y + 0.5), x = Math.ceil(cx + half) - 1; if (half > 1) T.px(x, y, at(R, b + 2.2)); }
  if (o.eave !== false) { const ew = w / 2 + flare + 3; for (let x = Math.floor(cx - ew); x < Math.ceil(cx + ew); x++) { const u = (x + 0.5 - cx) / ew, sh = drumShade(u * 0.98); for (let j = 0; j < 4; j++) T.px(x, yb + j, at(St, 3.4 + sh + (j === 0 ? 1.3 : j === 3 ? -1.4 : 0))); } }
  if (o.finial !== false) finial(T, cx, Math.round(apex), o.fin ?? Math.max(10, Math.round(h * 0.16))); }
// an iron finial standing on an apex: a rod, a brass knop, a small crystal point (dim violet, lit on its right facet)
export function finial(T, cx, y, len = 16) { const x = Math.round(cx); for (let j = 1; j <= len; j++) { T.px(x - 1, y - j, Ir[1]); T.px(x, y - j, Ir[3]); }
  const ky = y - Math.round(len * 0.45); T.rect(x - 2, ky - 1, 4, 3, Go[1]); T.px(x, ky - 1, Go[3]); T.px(x + 1, ky - 1, Go[2]); T.px(x + 1, ky, Go[2]);
  for (let j = 0; j < 6; j++) { const ww = j < 2 ? 0 : j < 5 ? 1 : 0; for (let i = -ww; i <= ww; i++) T.px(x + i, y - len - 6 + j, i > 0 ? Gv[4] : i < 0 ? Gv[2] : Gv[3]); } }

// ---- standing WARD-STONES: tall dressed blocks with faceted or pointed heads (never a round-headed slab), a brass cap or band, runes down the face -----------------
// kinds: 'needle' (a tall tapering shaft with a pyramid head), 'blade' (a slab whose head is cut to a chamfered point), 'holed' (a slab pierced by a round eye,
// chamfered shoulders), 'capped' (a square shaft under a brass cap), 'rough' (a raw menhir with a dressed face), 'twin' (two shafts bound by a brass band)
export function wardStone(T, cx, yb, h, w, o = {}) { const kind = o.kind ?? 'blade', R = o.R ?? Pl, b = o.b ?? 2.8, sd = o.seed ?? 1, top = yb - h;
  const half = (y) => { const q = (yb - y) / h; if (kind === 'needle') return w / 2 * (1 - q * 0.42) - (q > 0.86 ? (q - 0.86) / 0.14 * w * 0.29 : 0); if (kind === 'blade') return q > 0.78 ? w / 2 * (1 - (q - 0.78) / 0.22 * 0.9) : w / 2 * (1 - q * 0.08);
    if (kind === 'holed') return q > 0.9 ? w / 2 * (1 - (q - 0.9) / 0.1 * 0.35) : w / 2; if (kind === 'rough') return w / 2 * (1 - q * 0.22) * (0.88 + 0.12 * vnoise(y / 9, 1, sd)) - (q > 0.84 ? (q - 0.84) / 0.16 * w * 0.3 : 0); return w / 2; };
  const parts = kind === 'twin' ? [[cx - w * 0.26, w * 0.44], [cx + w * 0.26, w * 0.44]] : [[cx, w]];
  for (const [pcx, pw] of parts) for (let y = top; y < yb; y++) { const hh = kind === 'twin' ? pw / 2 * (y < top + pw * 0.5 ? 0.35 + (y - top) / (pw * 0.5) * 0.65 : 1) : half(y); if (hh < 0.6) continue;
    const xa = Math.round(pcx - hh), xb = Math.round(pcx + hh) + (kind === 'rough' ? Math.round((vnoise(y / 7, 3, sd) - 0.5) * 2) : 0), headZ = (kind === 'needle' ? 0.14 : kind === 'blade' ? 0.22 : kind === 'holed' ? 0.1 : kind === 'rough' ? 0.16 : 0.12) * h;
    for (let x = xa; x < xb; x++) { const u = (x + 0.5 - xa) / Math.max(1, xb - xa); let t = b + (u > 0.62 ? 1 : u < 0.34 ? -1 : 0) + (u > 0.88 ? 0.3 : 0);
      if (y < top + headZ && kind !== 'capped') t += u > 0.5 ? 0.9 : -0.7;
      if (kind === 'rough' && vnoise(x / 4, y / 5, sd + 2) > 0.72) t -= 0.6; T.px(x, y, at(R, t)); } }
  if (kind === 'holed') { const hy = top + Math.round(h * 0.22), hr = Math.max(2, Math.round(w * 0.17)); for (let y = hy - hr - 1; y <= hy + hr + 1; y++) for (let x = Math.round(cx - hr - 1); x <= cx + hr + 1; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - hy); if (d < hr) T.px(x, y, 0); else if (d < hr + 1.2) T.px(x, y, at(R, b + ((x + 0.5 < cx && y + 0.5 > hy) ? 1.2 : -1.2))); } }
  if (kind === 'capped' || kind === 'twin') { const by = kind === 'twin' ? top + Math.round(h * 0.4) : top, bw = kind === 'twin' ? w + 2 : w + 4, bh = kind === 'twin' ? 4 : 5;
    for (let y = by; y < by + bh; y++) for (let x = Math.round(cx - bw / 2); x < cx + bw / 2; x++) T.px(x, y, at(Bz, 3.2 + (y === by ? 1.6 : y === by + bh - 1 ? -1.4 : 0) + (x > cx + bw / 2 - 3 ? 0.8 : x < cx - bw / 2 + 2 ? -1 : 0)));
    if (kind === 'capped') for (let j = 0; j < 4; j++) for (let x = Math.round(cx - bw / 2 + 2 + j * 1.6); x < cx + bw / 2 - 2 - j * 1.6; x++) T.px(x, by - 1 - j, at(Bz, 3.4 + (x > cx ? 0.8 : -0.5) + (j === 3 ? 0.6 : 0))); }
  if (o.runes !== false) { const small = w < 16 || o.small, rw = small ? 3 : 5, ry0 = top + Math.round(h * (kind === 'holed' ? 0.38 : kind === 'needle' ? 0.2 : 0.24)), ry1 = yb - Math.max(6, Math.round(h * 0.12));
    if (kind === 'twin') for (const [pcx] of parts) runeCol(T, Math.round(pcx - 1.5), top + Math.round(h * 0.4) + 7, ry1, { small: true, seed: sd + Math.round(pcx), gap: 3, c: o.c ?? Gv[2], core: o.core ?? Gv[3] });
    else runeCol(T, Math.round(cx - rw / 2), ry0, ry1, { small, seed: sd, gap: small ? 3 : 4, c: o.c ?? Gv[2], core: o.core ?? Gv[3] }); }
  if (o.nails) nails(T, Math.round(cx - w / 2 + 2), top + Math.round(h * 0.06) + (kind === 'needle' ? Math.round(h * 0.12) : 1), Math.round(cx + w / 2 - 2), top + Math.round(h * 0.18) + 3, { n: 3, seed: sd, lines: false });
  if (o.socket !== false) { const sw = Math.round(w + 6), sh = Math.max(4, Math.round(h * 0.07)); for (let y = yb - sh; y < yb; y++) for (let x = Math.round(cx - sw / 2); x < cx + sw / 2; x++) T.px(x, y, at(St, 2.8 + (y === yb - sh ? 1.2 : 0) + (x > cx + sw / 2 - 2 ? 0.5 : x < cx - sw / 2 + 1 ? -0.6 : 0))); } }

// ---- CRYSTAL breaking from the bedrock: hexagonal prisms rasterised at their own angle (three faces as bands along the prism, the right face lit by the moon, a
// pointed termination of two facets), dim violet (glassV) or cold (ice): the dark-to-mid of their ramps, the top value only on the lit arris ----------------------
export function prism(T, xb, yb, len, ang, w, o = {}) { const R = o.R ?? Gv, b = o.b ?? 1.4, dx = Math.sin(ang), dy = -Math.cos(ang), nx = Math.cos(ang), ny = Math.sin(ang), tip = Math.max(3, w * (o.tipK ?? 0.9));
  const x0 = Math.floor(Math.min(xb, xb + dx * len) - w), x1 = Math.ceil(Math.max(xb, xb + dx * len) + w), y0 = Math.floor(Math.min(yb, yb + dy * len) - w), y1 = Math.ceil(Math.max(yb, yb + dy * len) + w);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const px = x + 0.5 - xb, py = y + 0.5 - yb, al = px * dx + py * dy, ac = px * nx + py * ny; if (al < -1 || al > len) continue; const hw = al > len - tip ? (w / 2) * (len - al) / tip : w / 2; if (Math.abs(ac) > hw) continue;
    const q = (ac + hw) / (2 * hw); let t;
    if (al > len - tip) t = b + (ac > 0 ? 1.3 : -0.4);
    else t = b + (q > 0.8 ? 1.1 : q > 0.42 ? 0.3 : -0.6) + (al < 2 ? -0.8 : 0);
    if (q > 0.9 && al < len - tip && al > 2) t += 0.8; if (o.inner && Math.abs(q - 0.5) < 0.06 && al > len * 0.3 && al < len - tip - 2) t += 0.6;
    T.px(x, y, at(R, t + (o.sh ?? 0))); } }
// a cluster: prisms fanning from a socket in the rock at (cx, yb), the tallest near the middle; o.R the ramp, o.mix with o.R2, o.n count, o.spread the fan (radians)
export function cluster(T, cx, yb, size, o = {}) { const n = o.n ?? 5, sd = o.seed ?? 1, sp = o.spread ?? 1.1, L = [];
  for (let i = 0; i < n; i++) { const q = n === 1 ? 0 : i / (n - 1) - 0.5, ang = q * sp + (hash(i, 1, sd) - 0.5) * 0.25 + (o.lean ?? 0), len = size * (1 - Math.abs(q) * 0.9) * (0.7 + 0.3 * hash(i, 2, sd)), w = Math.max(3, Math.round(size * (o.wk ?? 0.2) * (0.7 + 0.5 * hash(i, 3, sd)) * (1 - Math.abs(q) * 0.5)));
    L.push([Math.abs(q), ang, len, w, i]); }
  L.sort((a, b) => b[0] - a[0]);
  for (const [, ang, len, w, i] of L) { const R = o.mix && hash(i, 7, sd) > 0.55 ? (o.R2 ?? Ic) : (o.R ?? Gv); prism(T, cx + (hash(i, 4, sd) - 0.5) * size * 0.18, yb + 1, len, ang, w, { R, b: (o.b ?? 1.4) + (R === Ic ? 0.3 : 0), sh: o.sh, inner: w >= 6 }); } }

// ---- bedrock of the Rise: dark beds stepping back, split by joints, each bed's top lit, cracks in 2..3 px clusters (top may be a function of x) ------------------------
export function bedrock(T, x0, x1, top, yb, o = {}) { const sd = o.seed ?? 3, R = o.R ?? St, b = o.b ?? 1.7, bed = o.bed ?? 11;
  for (let x = x0; x < x1; x++) { const t0 = Math.floor(typeof top === 'function' ? top(x) : top); for (let y = t0; y < yb; y++) { const by = y - (o.ref ?? 0) + Math.round((pn(x, 64, sd) - 0.5) * 6 + (x - x0) * (o.dip ?? 0) + (o.warp ? o.warp(x) : 0)), row = Math.floor(by / bed), ry = by - row * bed, jo = pn(x + row * 47, 16, sd + row) > 0.86;
      let t = b + (hash(row, 1, sd) - 0.5) * 0.7 + (ry === 0 ? 1 : ry === 1 ? 0.35 : ry >= bed - 2 ? -0.7 : 0) + (y === t0 ? 1.4 : y === t0 + 1 ? 0.6 : 0);
      if (jo && ry > 0) t -= 1.1; if (vnoise(x / 6, y / 4, sd + 9) > 0.8) t -= 0.6; T.px(x, y, at(R, t)); } } }

// ---- timber (the bell frames, the scaffold): squared dark oak, lit top and right face, checks along the grain ---------------------------------------------------------
export function timber(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? Wd, b = o.b ?? 1.7, sd = o.seed ?? 1, hz = o.hz ?? (x1 - x0) >= (y1 - y0), w = hz ? y1 - y0 : x1 - x0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const a = hz ? y - y0 : x - x0, q = hz ? x : y; let t = b;
    if (hz) { if (a === 0) t += 1.2; else if (a === w - 1) t -= 1; if (o.end && x === x1 - 1) t += 0.6; } else { if (a === w - 1) t += 0.9; else if (a === 0) t -= 0.9; }
    if (a > 0 && a < w - 1 && hash(Math.floor((q + a * 3) / 7), a, sd) > 0.88 && pmod(q + a * 3, 7) < 4) t -= 1; T.px(x, y, at(R, t)); } }
export function brace(T, xa, ya, xb, yb, w = 6, o = {}) { const R = o.R ?? Wd, b = o.b ?? 1.7, dx = xb - xa, dy = yb - ya, L = Math.hypot(dx, dy); let ux = -dy / L, uy = dx / L; if (uy > 0) { ux = -ux; uy = -uy; }
  for (let y = Math.floor(Math.min(ya, yb) - w); y <= Math.max(ya, yb) + w; y++) for (let x = Math.floor(Math.min(xa, xb) - w); x <= Math.max(xa, xb) + w; x++) { const px = x + 0.5 - xa, py = y + 0.5 - ya, al = (px * dx + py * dy) / L, ac = px * ux + py * uy; if (al < 0 || al > L || Math.abs(ac) > w / 2) continue;
    const q = (ac + w / 2) / w; T.px(x, y, at(R, b + (q > 0.78 ? 1.1 : q > 0.5 ? 0.3 : q < 0.22 ? -0.9 : 0))); } }

// ---- iron, brass and the Duke's chain -----------------------------------------------------------------------------------------------------------------------------
export function bolt(T, x, y) { T.px(x, y, Ir[2]); T.px(x + 1, y, Ir[4]); T.px(x, y + 1, Ir[1]); T.px(x + 1, y + 1, Ir[2]); }
export function strap(T, x0, y0, x1, y1, o = {}) { const hz = (x1 - x0) >= (y1 - y0), R = o.R ?? Ir, b = o.b ?? 1.8; for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const a = hz ? y - y0 : x - x0, w = hz ? y1 - y0 : x1 - x0; T.px(x, y, at(R, b + (a === 0 ? (hz ? 1.2 : -0.6) : a === w - 1 ? (hz ? -0.8 : 1) : 0))); }
  if (o.bolts !== false) { const st = o.step ?? 10; if (hz) for (let x = x0 + 2; x < x1 - 2; x += st) bolt(T, x, y0 + ((y1 - y0) >> 1) - 1); else for (let y = y0 + 2; y < y1 - 2; y += st) bolt(T, x0 + ((x1 - x0) >> 1) - 1, y); } }
// an iron chain hanging straight: alternate face-on (open) and edge-on links; s = link length
export function chainV(T, x, y0, y1, o = {}) { const s = o.s ?? 5, R = o.R ?? Ir, b = o.b ?? 2;
  for (let y = y0, i = 0; y < y1; y += s - 1, i++) { if (i & 1) { for (let j = 0; j < s && y + j < y1; j++) { T.px(x, y + j, at(R, b + 1)); T.px(x + 1, y + j, at(R, b - 0.6)); } }
    else for (let j = 0; j < s && y + j < y1; j++) { const e = j === 0 || j === s - 1; if (e) T.hline(x, x + 1, y + j, at(R, b + 0.6)); else { T.px(x - 1, y + j, at(R, b - 0.4)); T.px(x + 2, y + j, at(R, b + 1)); } } } }
// THE DUKE'S CHAIN: heavy ochre links (the rag-brown ramp, dull gold lights) sagging between two points, alternate links face-on (an open oval) and edge-on (a bar)
export function dukeChain(T, xa, ya, xb, yb, sag = 10, o = {}) { const s = o.s ?? 6, L = Math.hypot(xb - xa, yb - ya) + sag * 1.5, n = Math.max(2, Math.round(L / (s - 1))), R = Rb, b = o.b ?? 2.1;
  const P = (t) => [xa + (xb - xa) * t, ya + (yb - ya) * t + 4 * sag * t * (1 - t)];
  for (let i = 0; i < n; i++) { const [ax, ay] = P(i / n), [bx, by] = P((i + 1) / n), mx = (ax + bx) / 2, my = (ay + by) / 2, ddx = bx - ax, ddy = by - ay, l = Math.hypot(ddx, ddy) || 1, ux = ddx / l, uy = ddy / l;
    if (i & 1) { for (let k = -s / 2; k <= s / 2; k += 0.5) { T.px(mx + ux * k, my + uy * k, at(R, b + 0.6)); T.px(mx + ux * k, my + uy * k + 1, at(R, b - 1)); } }
    else for (let a = 0; a < 24; a++) { const an = a / 24 * Math.PI * 2, rx = s / 2 + 0.5, ry = s >= 6 ? 2 : 1.5, x = mx + ux * Math.cos(an) * rx - uy * Math.sin(an) * ry, y = my + uy * Math.cos(an) * rx + ux * Math.sin(an) * ry; T.px(x, y, Math.sin(an) < -0.3 ? (o.hi ?? Go[1]) : Math.cos(an) > 0.3 ? at(R, b + 0.5) : at(R, b - 0.7)); } } }
export function dukeChainV(T, x, y0, y1, o = {}) { const s = o.s ?? 6; for (let y = y0, i = 0; y < y1; y += s - 1, i++) { if (i & 1) for (let j = 0; j < s && y + j < y1; j++) { T.px(x, y + j, at(Rb, 2.7)); T.px(x + 1, y + j, Rb[1]); }
    else for (let j = 0; j < s && y + j < y1; j++) { const e = j === 0 || j === s - 1; if (e) T.hline(x - 1, x + 2, y + j, j === 0 ? Go[1] : Rb[1]); else { T.px(x - 2, y + j, Rb[1]); T.px(x + 3, y + j, at(Rb, 2.6)); } } } }
// the Duke's PADLOCK: a heavy iron shackle over a squat ochre body, the keyhole, a dull gold top line (never a bright dot)
export function padlock(T, cx, y, s = 12) { const w = s, h = Math.round(s * 0.85), x0 = Math.round(cx - w / 2), by = y + Math.round(s * 0.55), r = w * 0.32;
  for (let a = 0; a <= 28; a++) { const an = Math.PI + a / 28 * Math.PI; for (let k = 0; k < 2; k++) T.px(Math.round(cx - 0.5 + Math.cos(an) * (r - k)), Math.round(by + Math.sin(an) * (r - k) * 1.3), k ? Ir[1] : (Math.cos(an) > 0.2 ? Ir[4] : Ir[2])); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const u = i / (w - 1); T.px(x0 + i, by + j, at(Rb, 2.2 + (j === 0 ? 1 : j === h - 1 ? -1.2 : 0) + (u > 0.75 ? 0.6 : u < 0.15 ? -0.8 : 0))); }
  T.hline(x0 + 1, x0 + w - 2, by, Go[1]); const kx = Math.round(cx) - 1, ky = by + Math.round(h * 0.3); T.rect(kx, ky, 2, 2, Dp[0]); T.vline(kx, ky + 2, ky + 3, Dp[0]); }

// ---- BRONZE WARD-BELLS: a bell side-on (crown loop, shoulder, waist, flared lip, the sound bow lit on the moon side), two bead lines round the waist ----------------
export function bell(T, cx, y, h, o = {}) { const R = o.R ?? Bz, b = o.b ?? 3, w = h * (o.wk ?? 0.92);
  const half = (j) => { const q = j / h; return q < 0.12 ? w * (0.17 + q * 1.1) : q < 0.72 ? w * (0.3 + (q - 0.12) * 0.17) : w * (0.4 + Math.pow((q - 0.72) / 0.28, 1.7) * 0.12); };
  T.rect(Math.round(cx) - 2, y - 3, 4, 4, at(R, b - 0.5)); T.px(Math.round(cx) - 1, y - 2, Dp[0]); T.px(Math.round(cx), y - 2, Dp[0]); T.px(Math.round(cx) + 1, y - 3, at(R, b + 1));
  const by = Math.round(h * 0.55);
  for (let j = 0; j < h; j++) { const hw = half(j); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / hw; let t = b + (u > 0.55 ? 1 : u > 0.15 ? 0.3 : u < -0.6 ? -1 : -0.4); if (j < 2) t += 0.5; if (j >= h - 2) t += j === h - 1 ? -1.2 : 0.8;
      if (o.band !== false && h >= 10 && (j === by || j === by + 3)) t -= 0.9; T.px(x, y + j, at(R, t)); } }
  if (o.runes && h >= 16) for (let x = Math.round(cx - half(by) + 2); x < cx + half(by) - 3; x += 4) { T.px(x, y + by + 1, Gv[2]); T.px(x + 1, y + by + 2, Gv[2]); }
  if (o.clapper !== false && h >= 12) { const cy = y + h - 1; T.hline(Math.round(cx) - 1, Math.round(cx), cy, Dp[0]); T.rect(Math.round(cx) - 1, cy + 1, 2, 2, Ir[1]); } }

// ---- royal-blue cloth: a banner hung from an iron rod by loops, folds in three tones falling straight, a swallow-tail hem, a pale ward-eye device --------------------
export function banner(T, x0, y0, w, h, o = {}) { const R = o.R ?? Gl, b = o.b ?? 1.7, fw = o.fw ?? 7, tail = o.tail ?? Math.round(w * 0.4);
  for (let x = x0; x < x0 + w; x++) { const u = (x - x0) / Math.max(1, w - 1), f = Math.sin((x - x0) / fw * Math.PI * 2 + (o.ph ?? 0)), hem = h - Math.round(tail * (1 - Math.abs(u - 0.5) * 2)) + Math.round(f);
    for (let y = y0 + 2; y < y0 + hem; y++) { let t = b + (f > 0.5 ? 0.7 : f < -0.5 ? -0.8 : 0) + (u > 0.88 ? 0.3 : u < 0.08 ? -0.5 : 0); if (y > y0 + hem - 3) t -= 0.4; T.px(x, y, at(R, t)); } T.px(x, y0 + hem, at(R, b - 1.2)); }
  for (let x = x0 + 1; x < x0 + w - 1; x += 4) { T.rect(x, y0, 2, 3, at(R, b - 0.3)); T.px(x + 1, y0, at(R, b + 0.6)); }
  for (let x = x0 - 3; x < x0 + w + 3; x++) { T.px(x, y0 - 1, Ir[3]); T.px(x, y0, Ir[1]); } T.rect(x0 - 5, y0 - 2, 3, 3, Go[1]); T.rect(x0 + w + 2, y0 - 2, 3, 3, Go[1]);
  if (o.device !== false && w >= 14) { const cx = x0 + w / 2, cy = y0 + Math.round(h * 0.3), aw = Math.max(5, Math.round(w * 0.36)), ah = Math.max(3, Math.round(aw * 0.5));
    const inA = (x, y) => { const u = (x + 0.5 - cx) / aw, v = (y + 0.5 - cy) / ah; return Math.abs(u) <= 1 && Math.abs(v) <= 1 - u * u; };
    for (let y = Math.floor(cy - ah - 1); y <= cy + ah + 1; y++) for (let x = Math.floor(cx - aw - 1); x <= cx + aw + 1; x++) if (inA(x, y) && (!inA(x - 1, y) || !inA(x + 1, y) || !inA(x, y - 1) || !inA(x, y + 1))) T.px(x, y, at(Bn, 1.5 + (x > cx ? 0.5 : 0)));
    T.rect(Math.round(cx - 1), Math.round(cy - 1), 2, 2, Bn[2]); T.px(Math.round(cx), Math.round(cy - 1), Dp[0]); } }

// ---- a hung WARD-ORB lamp: a glass sphere in an iron cage on a chain; dark glass (unlit) or holding a cold blue light (its core flagged as a flame point) ---------
export function orb(T, cx, y, r = 5, o = {}) { const cy = y + r + 3, X = Math.round(cx); T.rect(X - 1, y, 3, 2, Ir[3]); T.hline(Math.round(cx - r + 1), Math.round(cx + r - 1), y + 2, Ir[2]);
  for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) { const d = Math.hypot(xx + 0.5, yy + 0.5); if (d > r) continue; const u = (xx - yy) / r; T.px(X + xx, cy + yy, o.lit ? at(Gl, 2 + (d < r * 0.45 ? 1 : 0) + (u > 0.6 ? 0.5 : u < -0.6 ? -0.8 : 0)) : at(Ic, 1.4 + (u > 0.55 ? 1 : u < -0.5 ? -0.7 : 0))); }
  for (const xx of [-Math.round(r * 0.55), Math.round(r * 0.55)]) for (let yy = -r + 1; yy <= r - 1; yy++) if (Math.hypot(xx, yy) <= r - 0.5) T.px(X + xx, cy + yy, Ir[1]); T.hline(X - r + 1, X + r - 1, cy, Ir[1]); T.rect(X - 1, cy + r, 3, 2, Ir[2]);
  if (o.lit && T.flames) T.flames.push([X, cy]); }

// ---- an object: paint on a canvas, run its late passes, add the moon sheen, crop to its bounds, outline in deep ink, pad to at least 100 x 100 (foot bottom centre) --
export function mk(W, H, fn, o = {}) { const T = new Cv(W, H); fn(T, W, H); for (const f of T.L) f(T); if (o.sheen !== false) sheen(T, 0, 0, W, H); const b = T.bounds(), c = T.crop(b.x - 1, b.y - 1, b.w + 2, b.h + 2); outline(c, OL);
  let f = T.flames.map(([x, y]) => [x - b.x + 1, y - b.y + 1]), out = c; const mw = Math.max(c.w, o.minW ?? 100), mh = Math.max(c.h, o.minH ?? 100);
  if (mw > c.w || mh > c.h) { out = new Img(mw, mh); const ox = (mw - c.w) >> 1, oy = mh - c.h; out.blit(c, ox, oy); f = f.map(([x, y]) => [x + ox, y + oy]); }
  return f.length ? { img: out, flames: f } : out; }

// ==== THE LANDMARKS: one construction each, used by the bgobj and by the strips (fogged there for depth) ==================================================================
// a WARDED TOWER: a slender ablaq drum on a battered plinth, storeys marked by rune string courses, lancets up the shaft, a doorway at the foot, a corbel table under a
// gallery whose WARD-RING of standing stones stands round the foot of the conical slate cap (the stones in front full width, those toward the limbs narrowing
// with the curve, those behind hidden by the cap), the finial's crystal point at the apex. o: w (drum), h (drum height to the gallery), cap (cone height),
// storeys [heights from the foot], wins [[storey, dx, lit]], door (true / false), ring (stones in the ring), chains (the Duke's chains across the door)
export function wardTower(T, cx, yb, o = {}) { const w = o.w ?? 56, h = o.h ?? 240, r = w / 2, sd = o.seed ?? 3, gy = yb - h, capH = o.cap ?? Math.round(w * 1.25), gw = w + 10, band = o.band ?? ablaqBand([1, 0]);
  // the plinth: a battered base two courses tall, a moulded top
  const ph = o.plinth ?? 14; drum(T, cx, w + 6, yb - ph, yb, { chs: [7], band: () => [Mb, 2.4], seed: sd + 1, nb: 14 }); for (let x = Math.round(cx - r - 3); x < cx + r + 3; x++) { const sh = drumShade((x + 0.5 - cx) / (r + 3)); T.px(x, yb - ph, at(Mb, 3.6 + sh)); T.px(x, yb - ph + 1, at(Mb, 2 + sh)); }
  drum(T, cx, w, gy, yb - ph, { chs: ABLAQ.chs, band, seed: sd, ref: yb - ph });
  const st = o.storeys ?? [96, 88, 88]; let y = yb - ph; const levels = [];
  for (let i = 0; i < st.length; i++) { y -= st[i]; if (y <= gy + 16) break; levels.push(y); stringCourse(T, Math.round(cx - r - 1), Math.round(cx + r + 1), y - 9, { cx, r: r + 1, h: 9, seed: sd + i * 5 }); }
  for (const [si, dx, lt] of o.wins ?? [[1, 0, false], [2, 0, true]]) { const fy = si === 0 ? yb - ph : levels[si - 1]; if (fy === undefined) continue; const sill = fy - 42, ww = o.winW ?? 22; if (sill - 34 - Math.round(ww * 0.6) < gy + 6) continue; lancet(T, cx + dx, sill - 34, ww, 34, { lit: lt, t: 4 }); streaks(T, Math.round(cx + dx - ww / 2), Math.round(cx + dx + ww / 2), sill + 3, 14, { seed: sd + si, dens: 0.5 }); }
  if (o.door !== false) { const dr = doorway(T, cx + (o.doorDx ?? 0), yb, { stoop: 0, seed: sd, lh: 10, head: o.doorHead, ...(o.doorO ?? {}) }); if (o.chains) { const x0 = dr.x0 - 2, x1 = dr.x1 + 2, ty = yb - 70; for (const [xa, ya, xb, yb2] of [[x0, ty, x1, yb - 22], [x1, ty, x0, yb - 22]]) dukeChain(T, xa, ya, xb, yb2, 3, { s: 6 }); for (const [ex, ey] of [[x0, ty], [x1, ty], [x0, yb - 22], [x1, yb - 22]]) { T.rect(ex - 2, ey - 2, 4, 4, Ir[1]); T.px(ex, ey - 2, Ir[3]); } padlock(T, cx + (o.doorDx ?? 0), Math.round((ty + yb - 22) / 2) - 10, 12); } }
  damp(T, Math.round(cx - r - 3), Math.round(cx + r + 3), yb, 9, { seed: sd + 9 });
  // the crown: a corbel table, the gallery's parapet band cut with runes, the ward-ring, the cap
  corbels(T, Math.round(cx - gw / 2), Math.round(cx + gw / 2), gy, { cx, r: gw / 2, p: 7, h: 8 });
  const pt = gy - 10; for (let x = Math.round(cx - gw / 2); x < cx + gw / 2; x++) { const sh = drumShade((x + 0.5 - cx) / (gw / 2)); for (let j = 0; j < 10; j++) T.px(x, pt + j, at(j < 7 ? Pl : Mb, (j < 7 ? 2.2 : 2.6) + sh + (j === 0 ? 1.3 : j === 6 ? -1 : j === 9 ? -1.3 : 0))); }
  for (let x = Math.round(cx - gw / 2) + 3, k = 0; x + 3 < cx + gw / 2 - 2; x += 7, k++) { const sh = drumShade((x + 1.5 - cx) / (gw / 2)); if (sh > -0.8) rune(T, x, pt + 1, k + sd, { small: true, c: sh < -0.3 ? Gv[1] : Gv[2], core: Gv[3] }); }
  const capW = o.capW ?? w - 4; cone(T, cx, pt, capW, capH, { seed: sd, fin: o.fin ?? Math.round(capH * 0.2), eave: false });
  // the ward-ring: squat dressed stones with chamfered heads standing on the parapet, a rune glowing on each one that faces us
  const n = o.ring ?? 9, sh0 = o.ringH ?? Math.max(12, Math.round(w * 0.2)); for (let i = 0; i < n; i++) { const phi = (i + 0.5) / n * Math.PI * 2 - Math.PI + (o.ringPh ?? 0.25), c = Math.cos(phi); if (c < 0.15) continue;
    const x = cx + Math.sin(phi) * (gw / 2 - 3), sw = Math.max(3, Math.round((o.ringW ?? 10) * c)), shh = sh0 + Math.round(hash(i, 1, sd) * 4), lsh = drumShade(Math.sin(phi)) * 0.6;
    for (let yy = pt - shh; yy < pt; yy++) { const q = (pt - yy) / shh, hw = q > 0.8 ? sw / 2 * (1 - (q - 0.8) / 0.2 * 0.7) : sw / 2; for (let xx = Math.round(x - hw); xx < Math.round(x + hw); xx++) { const u = (xx + 0.5 - (x - hw)) / (2 * hw); T.px(xx, yy, at(Pl, 2.6 + lsh + (u > 0.7 ? 0.8 : u < 0.25 ? -0.9 : 0) + (q > 0.8 ? (u > 0.5 ? 0.7 : -0.5) : 0))); } }
    if (sw >= 6) rune(T, Math.round(x - 1.5), pt - shh + Math.round(shh * 0.3), i + sd, { small: true, c: c > 0.5 ? Gv[2] : Gv[1], core: Gv[3] }); }
  return { gy, pt, levels, apex: pt - capH }; }

// a slender COLONNETTE (or a pair of them under one impost): a moulded base on a plinth, a banded shaft of ward-stone, a block capital with a corbelled impost
export function colonnette(T, cx, top, yb, o = {}) { const sw = o.sw ?? 5, pair = o.pair ?? false, R = o.R ?? Pl, b = o.b ?? 2.6, gap = pair ? sw + 2 : 0;
  for (const dx of pair ? [-gap / 2, gap / 2] : [0]) { const x0 = Math.round(cx + dx - sw / 2);
    for (let y = top + 7; y < yb - 6; y++) for (let i = 0; i < sw; i++) { const u = (i + 0.5) / sw; T.px(x0 + i, y, at(R, b + (u > 0.72 ? 0.8 : u < 0.3 ? -0.8 : 0) + (pmod(yb - y, 22) < 2 ? -0.7 : 0))); }
    for (let y = yb - 6; y < yb; y++) { const ww = y < yb - 4 ? sw + 2 : sw + 4; for (let i = 0; i < ww; i++) T.px(Math.round(cx + dx - ww / 2) + i, y, at(Mb, 2.6 + (y === yb - 6 || y === yb - 4 ? 1 : 0) + (i === ww - 1 ? 0.5 : i === 0 ? -0.6 : 0))); } }
  const cw = pair ? gap + sw + 6 : sw + 6; for (let y = top; y < top + 7; y++) { const ww = y < top + 3 ? cw + 2 : cw - Math.round((y - top - 3) * 0.9); for (let i = 0; i < ww; i++) T.px(Math.round(cx - ww / 2) + i, y, at(Mb, 2.8 + (y === top ? 1 : y === top + 2 ? -0.8 : 0) + (i >= ww - 2 ? 0.5 : i === 0 ? -0.6 : 0))); }
  if (pair) for (let y = top + 3; y < top + 7; y++) T.px(Math.round(cx) - 1, y, Dp[1]); }
// a run of the LOGGIA: pointed horseshoe arches on paired colonnettes, ablaq voussoirs with stepped extrados, a spandrel wall of ablaq set with brass nail
// constellations, a rune frieze over them, and (o.upper) an upper storey: a gallery behind a jali balustrade under small paired lancets and an eave band.
// The arcade's depth: the loggia behind is dark with its back wall in blue-washed ward-plaster stencilled with a glyph border. bays [x centres], bw = the opening
export function loggia(T, x0, x1, yb, o = {}) { const bw = o.bw ?? 44, hJ = o.hJ ?? 74, top = o.top ?? yb - 150, sd = o.seed ?? 4, bays = o.bays, ys = yb - hJ;
  // the back wall of the loggia (seen through the arches): ward-plaster in a dim blue wash, a stencilled border of glyph lozenges at dado height, a bench
  for (let y = top; y < yb; y++) for (let x = x0; x < x1; x++) { const q = (y - top) / (yb - top); T.px(x, y, q < 0.45 ? Dp[0] : q < 0.6 ? Dp[1] : Pl[1]); }
  for (let x = x0; x < x1; x++) { const dy = yb - 34, k = pmod(x, 10); for (let j = 0; j < 7; j++) { const dd = Math.abs(k - 4.5) + Math.abs(j - 3); if (dd < 2.6 || j === 0 || j === 6) T.px(x, dy + j, Gl[1]); } }
  for (let x = x0; x < x1; x++) for (let y = yb - 12; y < yb; y++) T.px(x, y, at(Mb, y === yb - 12 ? 1.6 : 0.8));
  if (o.bayFill) bays.forEach((cx, i) => o.bayFill(T, cx, ys, yb, i));
  // the front wall: ablaq over the whole run, then the arches cut through it
  const front = new Cv(T.w, T.h, T.wrap); ablaq(front, x0, top, x1, yb, { ref: yb, seed: sd });
  for (const cx of bays) { const A = archShape(cx, ys, bw, { hs: Math.round(bw * 0.14), inset: 2, r: bw * 0.86 }); for (let y = Math.floor(A.apex); y < yb; y++) for (let x = Math.floor(cx - bw / 2 - 1); x <= cx + bw / 2 + 1; x++) if (A.inside(x, y) || (y >= A.yc && Math.abs(x + 0.5 - cx) < A.jw)) front.px(x, y, 0); }
  for (let y = top; y < yb; y++) for (let x = x0; x < x1; x++) { const c = front.get(x, y); if (c >>> 24) T.px(x, y, c); }
  for (const cx of bays) { const A = voussoirs(T, cx, ys, bw, { t: 7, n: 13, hs: Math.round(bw * 0.14), inset: 2, r: bw * 0.86, keyRune: false, soffit: o.soffit }); nail(T, Math.round(cx) - 1, Math.round(A.apex) - 5); }
  // the colonnettes stand in front of the piers between bays and carry the imposts
  for (let i = 0; i <= bays.length; i++) { const px = i === 0 ? bays[0] - (bays[1] - bays[0]) / 2 : i === bays.length ? bays[i - 1] + (bays[i - 1] - bays[i - 2]) / 2 : (bays[i - 1] + bays[i]) / 2; colonnette(T, px, ys + Math.round(bw * 0.12), yb, { pair: o.pair ?? true, sw: 4 }); }
  // the frieze: a band of runes under a lit cornice
  const fy = Math.round(ys - bw * 0.82 - 16); stringCourse(T, x0, x1, fy, { h: 10, seed: sd + 3, span: bays.length > 1 ? bays[1] - bays[0] : undefined, off: bays.length > 1 ? Math.round(bays[0] + (bays[1] - bays[0]) / 2 - x0 - 12) : 4 }); streaks(T, x0, x1, fy + 11, 16, { seed: sd, dens: 0.25 });
  if (o.upper) { const uy = fy - 4, uh = o.upper; ablaq(T, x0, uy - uh, x1, uy, { ref: uy, seed: sd + 5, pat: [1, 0] });
    bays.forEach((cx, i) => { const lt = o.litUp && i === (o.litBay ?? 1); lancet(T, cx - 9, uy - 54, 14, 32, { t: 3, lit: lt, p: 12 }); lancet(T, cx + 9, uy - 54, 14, 32, { t: 3, lit: lt, p: 12 }); });
    const by = uy - 12; for (let x = x0; x < x1; x++) for (let y = by; y < uy; y++) T.px(x, y, Dp[1]); lattice(T, x0, by + 1, x1, uy - 1, null, { p: o.latP ?? 12, ox: 0, oy: by - 1, b: 2.8 }); for (let x = x0; x < x1; x++) { T.px(x, by, Mb[4]); T.px(x, by + 1, Mb[2]); T.px(x, uy - 1, Mb[1]); }
    for (let x = x0 - 4; x < x1 + 4; x++) for (let j = 0; j < 6; j++) T.px(x, uy - uh - 6 + j, at(Ir, 2 + (j === 0 ? 1.4 : j === 5 ? -1.4 : 0) + (pmod(x, 12) === 0 ? -0.8 : 0))); }
  return { fy, ys }; }

// a WARD-GATE: a gate arch (o.gw wide, its jambs o.gh tall) through a block of ablaq with a crenel-less coping, a hood of voussoirs, a ward-stone each side, and
// the Duke's padlocked chains swagged across the opening from iron eyes in the jambs (three swags crossing to a padlock at the middle)
export function wardGate(T, cx, yb, o = {}) { const gw = o.gw ?? 64, gh = o.gh ?? 92, bw = o.bw ?? gw + 70, bh = o.bh ?? gh + 70, sd = o.seed ?? 6, top = yb - bh, x0 = Math.round(cx - bw / 2), x1 = x0 + bw;
  ablaq(T, x0, top, x1, yb, { ref: yb, seed: sd }); for (let x = x0 - 3; x < x1 + 3; x++) for (let j = 0; j < 7; j++) T.px(x, top - 7 + j, at(Mb, 2.6 + (j === 0 ? 1.4 : j === 1 ? 0.5 : j === 6 ? -1.3 : 0) + (x >= x1 + 1 ? 0.5 : 0))); streaks(T, x0, x1, top, 20, { seed: sd, dens: 0.3 });
  const A = voussoirs(T, cx, yb - gh, gw, { t: 10, n: 17, hs: Math.round(gw * 0.14), inset: 3, r: gw * 0.88, keyRune: 8 }); recess(T, A, yb);
  // the passage seen through: its far mouth a dim grey of night at the end
  const fw = Math.round(gw * 0.5), fh = Math.round(gh * 0.72); for (let y = yb - fh; y < yb - 2; y++) for (let x = Math.round(cx - fw / 2); x < cx + fw / 2; x++) T.px(x, y, at(Dp, 2.4 - (y - (yb - fh)) / fh * 0.6));
  for (let x = Math.round(cx - gw / 2 + 3); x < cx + gw / 2 - 3; x++) T.px(x, yb - 1, Dp[3]);
  damp(T, x0, x1, yb, 12, { seed: sd + 1 });
  if (o.stones !== false) for (const s of [-1, 1]) wardStone(T, cx + s * (gw / 2 + 20), yb, o.stoneH ?? 58, 16, { kind: s < 0 ? 'blade' : 'needle', seed: sd + s + 3, nails: true });
  if (o.chains !== false) { const ex0 = Math.round(cx - gw / 2 + 2), ex1 = Math.round(cx + gw / 2 - 3), ey = yb - Math.round(gh * 0.86), py = yb - Math.round(gh * 0.5);
    for (const ex of [ex0, ex1]) { T.rect(ex - 2, ey - 2, 5, 5, Ir[1]); T.px(ex + 1, ey - 2, Ir[3]); T.rect(ex - 2, py + 8, 5, 5, Ir[1]); T.px(ex + 1, py + 8, Ir[3]); }
    dukeChain(T, ex0, ey, ex1, ey, Math.round(gw * 0.12), { s: 6 }); dukeChain(T, ex0, ey, cx - 2, py, 2, { s: 6 }); dukeChain(T, ex1, ey, cx + 2, py, 2, { s: 6 }); dukeChain(T, ex0, py + 10, cx - 2, py + 4, 1, { s: 6 }); dukeChain(T, ex1, py + 10, cx + 2, py + 4, 1, { s: 6 }); padlock(T, cx, py - 4, 14); }
  return A; }

// a WARD-BELL FRAME: dark oak posts on stone pads, a head beam, raking braces, and under each cross-beam a row of bronze ward-bells on iron hangers, graded in size;
// a pull-rope from each big bell down to a cleat on the post. bells [[x, size, beamRow]]
export function bellFrame(T, x0, x1, yb, h, o = {}) { const sd = o.seed ?? 2, posts = o.posts ?? [x0, (x0 + x1) / 2, x1], rows = o.rows ?? [yb - h + 10, yb - h + Math.round(h * 0.48)];
  for (const px of posts) { const X = Math.round(px); T.rect(X - 7, yb - 6, 15, 6, at(Mb, 2.4)); T.hline(X - 7, X + 7, yb - 6, Mb[3]); timber(T, X - 4, yb - h, X + 4, yb - 6, { R: Bk, b: 2.6, seed: X }); }
  for (const ry of rows) timber(T, Math.round(x0) - 8, ry, Math.round(x1) + 9, ry + 7, { R: Bk, b: 2.8, end: true, seed: ry });
  for (let i = 0; i + 1 < posts.length; i++) { const a = Math.round(posts[i]), b = Math.round(posts[i + 1]); brace(T, a + 4, rows[0] + 7 + 18, a + 22, rows[0] + 7, 5, { R: Bk, b: 2.6 }); brace(T, b - 4, rows[0] + 7 + 18, b - 22, rows[0] + 7, 5, { R: Bk, b: 2.6 }); }
  for (const [bx, bs, ri] of o.bells ?? []) { const ry = rows[ri] + 7, X = Math.round(bx); T.rect(X - 1, ry, 3, 3, Ir[2]); T.px(X + 1, ry, Ir[4]); bell(T, X, ry + 5, bs, { runes: bs >= 16, b: o.bb });
    if (bs >= 18 && o.ropes !== false) { const rx = X + Math.round(bs * 0.3); for (let y = ry + 5 + bs; y < yb - 30; y++) T.px(rx, y, at(Rg, 2.2 + ((y >> 1) & 1) * 0.6)); T.rect(rx - 1, yb - 30, 3, 4, Rg[1]); } }
  return rows; }

// a POINTED DOME of dressed ward-stone (the reading halls): its profile two arcs of radius k*R struck from either side of the axis so it rises to a point,
// banded across its width like the drums, meridian ribs spaced by equal angle (crowding toward the limbs), each rib lit on its moon side; a rune band at its foot
export function dome(T, cx, yb, R0, o = {}) { const k = o.k ?? 1.3, rho = k * R0, off = rho - R0, H = Math.sqrt(rho * rho - off * off), R = o.R ?? Pl, b = o.b ?? 2.4, nr = o.ribs ?? 12;
  const hw = (y) => { const d = yb - y; return d > H ? 0 : Math.sqrt(Math.max(0, rho * rho - d * d)) - off; };
  for (let y = Math.floor(yb - H); y < yb; y++) { const h = hw(y + 0.5); if (h < 0.5) continue; for (let x = Math.floor(cx - h); x < Math.ceil(cx + h); x++) { const u = (x + 0.5 - cx) / h; if (Math.abs(u) > 1) continue;
      const v = (yb - y) / H; T.px(x, y, at(R, b + drumShade(u) + (v > 0.7 ? (u > 0 ? 0.4 : -0.2) : 0) + (y === Math.floor(yb - H) ? 0.5 : 0))); } }
  for (let i = 0; i < nr; i++) { const phi = -Math.PI / 2 + (i + 0.5) * Math.PI / nr, s = Math.sin(phi); if (Math.abs(s) > 0.94) continue;
    for (let y = Math.floor(yb - H) + 2; y < yb; y++) { const h = hw(y + 0.5), x = Math.round(cx + h * s); if (h < 1.5) continue; const c = T.get(x, y); if (!(c >>> 24)) continue; T.px(x, y, at(R, b + drumShade(s) + 1.1)); if (s > -0.5) T.px(x - 1, y, at(R, b + drumShade(s) - 0.7)); } }
  for (let x = Math.round(cx - R0 - 2); x < cx + R0 + 2; x++) { const u = (x + 0.5 - cx) / (R0 + 2), sh = drumShade(u); for (let j = 0; j < 7; j++) T.px(x, yb + j, at(Mb, 2.6 + sh + (j === 0 ? 1.2 : j === 6 ? -1.3 : 0))); }
  if (o.runes !== false) for (let x = Math.round(cx - R0) + 4, q = 0; x + 3 < cx + R0 - 3; x += 7, q++) { const sh = drumShade((x + 1.5 - cx) / R0); if (sh > -0.8) rune(T, x, yb + 1, q + 3, { small: true, c: sh < -0.3 ? Gv[1] : Gv[2], core: Gv[3] }); }
  return { apex: yb - H }; }

// a SHRINE NICHE cut into the rock: an aedicule of ablaq under a moulded cornice, a horseshoe arch on two colonnettes round a dark niche, a capped ward-stone in it
export function shrineNiche(T, sx, sy, sw = 40) {
  ablaq(T, sx - sw / 2 - 12, sy - 96, sx + sw / 2 + 12, sy, { ref: sy, seed: 31 });
  for (let x = sx - sw / 2 - 14; x < sx + sw / 2 + 14; x++) for (let j = 0; j < 6; j++) T.px(x, sy - 102 + j, at(Mb, 2.6 + (j === 0 ? 1.2 : j === 5 ? -1.2 : 0) + (x >= sx + sw / 2 + 12 ? 0.5 : 0)));
  const A = voussoirs(T, sx, sy - 58, sw, { t: 8, n: 11, hs: 5, inset: 2, r: sw * 0.85, keyRune: 2 }); recess(T, A, sy);
  for (const s of [-1, 1]) colonnette(T, sx + s * (sw / 2 + 4), A.yImp, sy, { sw: 4 });
  wardStone(T, sx, sy - 2, 40, 14, { kind: 'capped', seed: 12, b: 2.5 }); }
// a RING OF WARD-STONES on a stepped round platform: slabs standing along the ring (so toward its sides they turn edge-on and narrow), the far half darker
// and its runes unseen (cut on the outer faces), a tall needle at the centre, a low altar before it with a nail constellation let into its face
export function stoneRing(T, cx, yb, R, o = {}) { const pw = 2 * R + 56, rise = o.rise ?? 12;
  for (const [w, b, dy] of [[pw, 2.2, 7], [pw - 32, 2.4, 14]]) { const y0 = yb - dy; for (let y = y0; y < y0 + 7; y++) for (let x = Math.round(cx - w / 2); x < cx + w / 2; x++) { const u = (x + 0.5 - cx) / (w / 2); T.px(x, y, at(Mb, b + drumShade(u) * 0.8 + (y === y0 ? 1.2 : y === y0 + 6 ? -0.8 : 0))); } }
  // the platform's top seen across to its far rim: a band a little lit, narrowing toward its ends (an ellipse's upper half), its far rim a moulded edge
  const fy = yb - 14, top = (x) => { const u = (x + 0.5 - cx) / ((pw - 32) / 2); return Math.abs(u) >= 1 ? fy : fy - Math.round(rise * Math.sqrt(1 - u * u)); };
  for (let x = Math.round(cx - (pw - 32) / 2); x < cx + (pw - 32) / 2; x++) { const t0 = top(x); for (let y = t0; y < fy; y++) T.px(x, y, y === t0 ? Mb[4] : at(Mb, 1.9 + (y - t0) * 0.05)); }
  const kinds = o.kinds ?? ['blade', 'rough', 'holed', 'blade', 'needle', 'rough', 'blade', 'holed', 'rough', 'blade', 'rough', 'blade', 'needle', 'holed'], n = kinds.length, L = [], hk = o.hk ?? 1;
  for (let i = 0; i < n; i++) { const phi = (i + 0.5) / n * Math.PI * 2 + 0.13, s = Math.sin(phi), c = Math.cos(phi); L.push({ i, x: cx + s * R, s, c, kind: kinds[i] }); }
  L.sort((a, b) => a.c - b.c);
  // the far stones stand back on the platform (higher), a value darker, their runes unseen; the near ones in front, full value; edge-on toward the sides
  const stone = (q) => { const far = q.c < 0, h = Math.round(((far ? 74 : 82) + hash(q.i, 1, 4) * 22) * hk), w = Math.max(9, Math.round((24 + hash(q.i, 2, 4) * 6) * Math.abs(q.c) + 9 * Math.abs(q.s))), base = far ? fy - Math.round(rise * 0.8 * Math.abs(q.c)) - 2 : fy;
    wardStone(T, q.x, base, h, w, { kind: w < 14 && (q.kind === 'holed' || q.kind === 'twin') ? 'blade' : q.kind, seed: 30 + q.i, b: far ? 1.6 : 2.6, runes: !far && w >= 14, c: Gv[1] }); };
  for (const q of L) if (q.c < 0) stone(q);
  wardStone(T, cx, fy - Math.round(rise * 0.5), Math.round(150 * hk), 26, { kind: 'needle', seed: 3, b: 2.1 });
  for (const q of L) if (q.c >= 0) stone(q);
  const aw = 54, ah = 26; for (let y = fy - ah; y < fy; y++) for (let x = cx - aw / 2; x < cx + aw / 2; x++) T.px(x, y, at(Pl, 2.4 + (y === fy - ah ? 1.3 : y === fy - ah + 1 ? 0.5 : 0) + (x >= cx + aw / 2 - 3 ? 1 : x < cx - aw / 2 + 3 ? -1 : 0)));
  for (let x = cx - aw / 2 - 3; x < cx + aw / 2 + 3; x++) for (let j = 0; j < 4; j++) T.px(x, fy - ah - 4 + j, at(Mb, 2.7 + (j === 0 ? 1.2 : j === 3 ? -1.2 : 0) + (x > cx + aw / 2 ? 0.6 : x < cx - aw / 2 ? -0.6 : 0)));
  nails(T, cx - 20, fy - ah + 6, cx + 20, fy - 6, { n: 6, seed: 8 });
  damp(T, cx - pw / 2, cx + pw / 2, yb, 6, { seed: 2 }); }
// a BLASTED WARD-TOWER: a ward-tower whose crown a ward-strike tore away. The break runs low in front and high behind, both edges stepping along whole blocks and
// courses; between them the inside face of the far wall shows (darker, level courses, lit on its left); the front edge fused to a dark glassy lip; scorch rings
// near the strike, a crack running down from the break, a prism grown in the wound. Clears only inside the tower's own columns.
export function blastTower(T, cx, yb, o = {}) { const w = o.w ?? 94, r = w / 2, h = o.h ?? 300, sd = o.seed ?? 91, top = o.top ?? 266, deep = o.deep ?? 46;
  wardTower(T, cx, yb, { w, h, cap: 40, storeys: o.storeys ?? [96, 88], wins: o.wins ?? [], door: o.door ?? true, doorO: o.doorO, seed: sd, ring: 0 });
  const qx = (x) => Math.floor((x - cx + 200) / 9) * 9 + 4.5 + cx - 200, qy = (y) => { const C = courseAt(yb - 14 - y, ABLAQ.chs); return y + C.ry - C.ch + 1; };
  const be0 = (x) => yb - top + pn(x * 4, 64, sd + 5) * 30 + pn(x * 4, 16, sd + 6) * 10 + (x - cx) * 0.25, be = (x) => qy(Math.round(be0(qx(x))));
  const fe = (x) => { const u = (qx(x) - cx) / r; if (Math.abs(u) >= 1) return be(x); const dep = Math.sqrt(1 - u * u) * (40 + deep * Math.exp(-(((u - 0.22) / 0.42) ** 2))) + pn(x * 4, 32, sd + 4) * 5; return Math.max(be(x), qy(Math.round(be0(qx(x)) + dep))); };
  for (let x = Math.floor(cx - r - 14); x <= cx + r + 14; x++) { const bk = be(x), f = fe(x); for (let y = 0; y < yb - 100; y++) {
    if (y < bk) T.px(x, y, 0); else if (y < f && Math.abs(x + 0.5 - cx) < r) { const u = (x + 0.5 - cx) / r, C = courseAt(yb - 14 - y, ABLAQ.chs), pale = (C.row & 1) === 0; T.px(x, y, C.ry === 0 ? Dp[0] : at(pale ? Pl : Dp, (pale ? 1.1 : 1.3) - u * 0.6 + (y === bk ? 1 : 0) - (f - y < 8 ? 0.8 : 0))); } } }
  for (let x = Math.round(cx - r) + 1; x < cx + r - 1; x++) { const f = fe(x); if (T.a(x, f) === 0) continue; const up = fe(x + 1) < f; T.px(x, f, up || x > cx + r * 0.3 ? Gv[1] : Pl[0]); T.px(x, f + 1, Dp[0]); T.px(x, f + 2, Pl[0]); }
  let x = cx + 20; for (let y = fe(cx + 20) + 2; y < yb - 120; y++) { x += hash(y, 2, 7) > 0.66 ? 1 : hash(y, 3, 7) > 0.7 ? -1 : 0; T.px(x, y, Dp[0]); T.px(x + 1, y, Pl[1]); }
  seared(T, cx - 22, fe(cx - 22) + 22, 10); seared(T, cx + 26, fe(cx + 26) + 34, 8);
  cluster(T, cx - 10, fe(cx - 10) + 4, 34, { n: 4, seed: 6, spread: 0.9, lean: -0.15, R: Gv, b: 1.0 });
  return { fe, be }; }
// fallen blocks heaped at a foot: [dx from cx (beyond the radius r when positive, before it when negative), height above yb, w, h, pale]; corners broken
export function rubble(T, cx, yb, r, L) { for (const [dx, up, bw, bh, pale] of L) { const bx = dx >= 0 ? cx + r + dx : cx - r + dx, by = yb - up, ck = 2 + Math.round(hash(bx, by, 2) * 4);
    for (let y = by; y < by + bh; y++) for (let xx = bx; xx < bx + bw; xx++) { if (xx - bx + (y - by) < ck || (bx + bw - 1 - xx) + (y - by) < ck - 2) continue; T.px(xx, y, at(pale ? Mb : Pl, (pale ? 2.4 : 1.6) + (y === by ? 1.2 : 0) + (xx >= bx + bw - 2 ? 0.6 : xx === bx ? -0.6 : 0) + (pale && (y - by) === 6 ? -1.4 : 0))); } } }

// FRACTURED CRYSTALLINE ROCK: angular masses (15..44 px) between two joint sets at right angles, one rising to the right at 37 degrees, one falling to the right at
// 53; each mass a facet with its own tone, its arris toward the moon (upper right) lit, its lower-left arris dark, the joints deep. The skyline is whole masses (it
// breaks on the joints). Periodic over 512 px (12 x 14 masses a period) so a strip wraps. Returns { rock(x, y), joint(x, y), top(x) } for placing what breaks out.
export function crag(T, x0, x1, top, yb, o = {}) { const S = 0.6, C = 0.8, s1 = 512 * S / 12, s2 = 512 * C / 14, R = o.R ?? St, b = o.b ?? 1.8, sd = o.seed ?? 3;
  const jp = (m) => (hash(pmod(m, 12), 7, sd) - 0.5) * s1 * 0.7;
  const cell = (x, y) => { const p = x * S + y * C, q = x * C - y * S; let row = Math.floor(p / s1); if (p < row * s1 + jp(row)) row--; else if (p >= (row + 1) * s1 + jp(row + 1)) row++;
    const pa = row * s1 + jp(row), pz = (row + 1) * s1 + jp(row + 1), k = Math.floor(row / 12), r0 = row - 12 * k, off = hash(r0, 1, sd) * s2, u = q + off - 14 * k * s2;
    const jit = (c) => (hash(r0, pmod(c, 14), sd + 2) - 0.5) * s2 * 0.7; let c = Math.floor(u / s2); if (u - c * s2 < jit(c)) c--; else if (u - (c + 1) * s2 >= jit(c + 1)) c++;
    const a = c * s2 + jit(c), z = (c + 1) * s2 + jit(c + 1); return { r0, c0: pmod(c, 14), lp: p - pa, rh: pz - pa, lq: u - a, w: z - a, pc: (pa + pz) / 2, qc: (a + z) / 2 - off + 14 * k * s2 }; };
  const keep = (x, y) => { const e = cell(x, y), xc = e.pc * S + e.qc * C, yc = e.pc * C - e.qc * S; return yc >= top(xc) || y >= top(x) + 30; };
  for (let x = Math.floor(x0); x < x1; x++) for (let y = Math.max(0, Math.floor(top(x)) - 44); y < yb; y++) { if (!keep(x, y)) continue; const e = cell(x, y), hv = hash(e.r0, e.c0, sd + 5), hf = hash(e.r0, e.c0, sd + 9);
    const f = hv < 0.25 ? -0.7 : hv < 0.6 ? 0 : hv < 0.86 ? 0.4 : 0.8, joint = e.lp < 1 || e.lq < 1, fp = e.lp / e.rh, fq = e.lq / e.w; let t = b + f;
    // most masses are broken across into two faces: the one turned up to the moon a step lighter
    if (hf > 0.35) t += fq > 0.3 + 0.55 * fp ? 0.6 : -0.35;
    if (e.w - e.lq < 2.2) t += 1.1; else if (e.lq < 2.5) t -= 0.8; if (e.lp < 2.2) t += 0.5; else if (e.rh - e.lp < 2) t -= 0.5; T.px(x, y, joint ? (hv > 0.5 ? Dp[0] : at(R, 0)) : at(R, t)); }
  return { rock: (x, y) => y < yb && keep(x, y), joint: (x, y) => { const e = cell(x, y); return e.lp < 1 || e.lq < 1; }, top: (x) => { for (let y = Math.max(0, Math.floor(top(x)) - 44); y < yb; y++) if (keep(x, y)) return y; return yb; } }; }
// crystals breaking out of a rock's fractures: at each site a radiating group of faceted prisms (the longest near the fracture's own line, the rest fanning
// unevenly from it), dim violet; sites [[x, y, size, ang, n]]
export function outbreak(T, sites, o = {}) { for (const [x, y, size, ang, n, sd] of sites) { const k = n ?? 4;
    for (let i = 0; i < k; i++) { const q = k === 1 ? 0 : i / (k - 1) - 0.5, h1 = hash(i, 1, sd ?? x), h2 = hash(i, 2, sd ?? x), a = ang + q * 1.15 + (h1 - 0.5) * 0.3, len = size * (1 - Math.abs(q) * 0.75) * (0.6 + 0.4 * h2), w = Math.max(4, Math.round(size * 0.16 * (1 - Math.abs(q) * 0.4)));
      prism(T, x + (h1 - 0.5) * size * 0.15, y, len, a, w, { R: o.R ?? Gv, b: (o.b ?? 1.1) + (Math.abs(q) < 0.2 ? 0.2 : 0), inner: w >= 6 }); } } }
