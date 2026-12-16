// Tanners' Steps painter kit, shared by the background objects (`_bgobj_*.mjs`) and the parallax strips (`_parallax_kit.mjs` re-exports it).
// The Steps are a hill cut in TERRACES: retaining walls of rough-coursed RUBBLE (warm and cool field stones, dressed quoins and lintels, weep-holes each bleeding a
// dull dye run), flights of steps seen side-on against them, tanneries with LOUVRED drying lofts over rubble ground storeys, dye works in Flemish-bond brick with
// burnt headers and square stacks, copper boilers in brick settings, hides laced in frames, dyed skeins as twisted hanks on poles, the Lantern Watch's tarred black
// planking with oxblood frames. Everything is a FLAT side-on facade at Straker's scale (64 px): doorway 72 x 42 INSIDE the jambs (frames only, never a leaf; stoop
// steps OUTSIDE the jambs), ground storey 88..96, upper storey 80..88, window 22..28 x 30..38 with its sill 38..46 over its floor, hung things' lowest edge >= 88.
// One light: the moon, upper right (tops +, right faces +, lefts and feet -). Warmth only in a few dim panes, the Watch lanterns and boiler fires (`flames`).
// Dyes stay DULL (madder carpet 0..2, woad glass 0..2, weld ragB / gold 0..1) and never on a walking row. Outline ink ENV.earth[0]. Master ramps only.
import { Img, hash as H0, vnoise, bayer, mix } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HR } from '../palette.mjs';
import { outline } from '../deco/_brush.mjs';
export { Img, vnoise, bayer, mix };
export const cl = (v, a, b) => (v < a ? a : v > b ? b : v);
export const at = (R, i) => R[cl(Math.round(i), 0, R.length - 1)];
export const hash = (x, y = 0, s = 0) => H0(Math.floor(x), Math.floor(y), s);
export const St = E.stone, Ls = E.lampstone, Dp = E.deep, Ea = E.earth, Bk = E.bark, Wd = E.wood, Ir = E.iron, Sk = E.sky, Cd = E.cloud, Mi = E.mist, Mo = E.moon, Fl = E.flame,
  Cp = E.carpet, Gl = E.glass, Po = E.pool, CPo = E.carpetPool, Gd = E.gold, Gr = E.grass, Lm = E.limeH, Hl = E.hall, Wt = E.water, Fs = E.firestone;
export const Fc = Z.fleshC, Gb = Z.gambeson, Rb = Z.ragB, Bn = Z.bone, Dt = Z.dirt, Lt = HR.leather, Cu = HR.rust, Vg = HR.verdigris;
// the dyes, each three dull tones dark..light (never brighter than this)
export const DYE = { madder: [Cp[0], Cp[1], Cp[2]], woad: [Gl[0], Gl[1], Gl[2]], weld: [Rb[1], Rb[2], Gd[1]], undyed: [Gb[1], Gb[2], Gb[3]], murrey: [CPo[0], CPo[1], CPo[2]], green: [Gr[1], Gr[2], Gr[3]] };
const WH = new Map(); for (const R of [Ea, Dp, Bk, Ir, St, Ls, Cd, Sk, Wd, Fl, Cp, Mi, Hl, Wt, Mo, Lm, Gl, Po, CPo, Gd, Gr, Fs, Fc, Gb, Rb, Bn, Dt, Lt, Cu, Vg]) R.forEach((c, i) => { if (!WH.has(c)) WH.set(c, [R, i]); });
export const lit = (c, d) => { const w = WH.get(c); return w ? at(w[0], w[1] + d) : c; };

// a canvas whose writes may wrap left-right (parallax strips); `flames` collects flame cores, `doors` the openings painted, `L` lights laid after a strip's fog
export class Cv extends Img {
  constructor(w, h, wrap = false) { super(w, h); this.wrap = wrap; this.flames = []; this.doors = []; this.L = []; }
  k(x) { x = Math.floor(x); return this.wrap ? ((x % this.w) + this.w) % this.w : x; }
  px(x, y, c) { x = this.k(x); y = Math.floor(y); if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.d[y * this.w + x] = c; return this; }
  get(x, y) { x = this.k(x); y = Math.floor(y); return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.d[y * this.w + x] : 0; }
  a(x, y) { return this.get(x, y) >>> 24; }
  rect(x, y, w, h, c) { const f = typeof c === 'function'; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.px(x + i, y + j, f ? c(x + i, y + j) : c); return this; }
  hline(x0, x1, y, c) { if (x1 < x0) [x0, x1] = [x1, x0]; for (let x = x0; x <= x1; x++) this.px(x, y, c); return this; }
  vline(x, y0, y1, c) { if (y1 < y0) [y0, y1] = [y1, y0]; for (let y = y0; y <= y1; y++) this.px(x, y, c); return this; }
  poly(pts, c) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } const f = typeof c === 'function';
    for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.px(x, y, f ? c(x, y) : c); } return this; }
  map(x0, y0, x1, y1, fn) { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = this.get(x, y); if (c >>> 24) this.px(x, y, fn(c, x, y)); } }
  // a straight run rasterised at its own angle (never a rotated bitmap), `w` thick downward
  seg(x0, y0, x1, y1, c, w = 1) { const n = Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))) || 1; for (let i = 0; i <= n; i++) { const t = i / n, x = Math.round(x0 + (x1 - x0) * t), y = Math.round(y0 + (y1 - y0) * t); for (let j = 0; j < w; j++) this.px(x, y + j, typeof c === 'function' ? c(j, t) : c); } return this; }
}
export const shade = (T, x0, y0, x1, y1, d = 1) => T.map(x0, y0, x1, y1, (c) => lit(c, -d));
const wrapS = (T, s) => (T.wrap ? ((s % T.w) + T.w) % T.w : s + 2048);

// ---- RUBBLE: rough courses 6..9 tall counted up from `ref`; field stones 6..26 long (joints jittered and some split), warm lampstone with one in four a cool grey;
// each stone lit on its top row and right end, dark on its foot and left end, rounded at the corners by the mortar; chips in 2-px groups; wet darkening where water runs
const courseCache = new Map();
function coursesOf(ref, y0, sd) { const key = ref + ':' + y0 + ':' + sd; let L = courseCache.get(key); if (L) return L; L = []; let y = ref, i = 0; while (y > y0 - 12) { const h = 6 + Math.floor(H0(i, 1, sd + 31) * 4); L.push([y - h, y, i]); y -= h; i++; } courseCache.set(key, L); return L; }
export function rubble(T, x0, y0, x1, y1, o = {}) {
  const sd = o.seed ?? 1, ref = o.ref ?? y1, base = o.base ?? 2.3, cool = o.cool ?? 0.22, P = 16, nK = 32, A = o.R ?? Ls, B = o.R2 ?? St, mort = o.mort ?? Ls[1], wet = o.wet;
  const L = coursesOf(ref, y0, sd);
  for (const [ct, cb, i] of L) { const ya = Math.max(ct, y0), yb = Math.min(cb, y1); if (ya >= yb) continue; const ch = cb - ct, off = Math.floor(H0(i, 3, sd) * P);
    const bnd = (k) => P * k + Math.round((H0(((k % nK) + nK) % nK, i, sd) - 0.5) * 9);
    for (let x = x0; x < x1; x++) { const s = wrapS(T, x + off), k0 = Math.floor(s / P); let k = s < bnd(k0) ? k0 - 1 : s >= bnd(k0 + 1) ? k0 + 1 : k0; let a = bnd(k), b = bnd(k + 1);
      const kk = ((k % nK) + nK) % nK, sp = H0(kk, i, sd + 5); let half = 0; if (sp > 0.5 && b - a > 13) { const m = a + Math.round((b - a) * (0.38 + 0.24 * H0(kk, i, sd + 6))); if (s >= m) { a = m; half = 1; } else b = m; }
      const sw = b - a, lx = s - a, hv = H0(kk * 2 + half, i, sd + 7), fam = hv < cool ? B : A, tv = base + (H0(kk * 2 + half, i, sd + 8) - 0.5) * 1.3 - (fam === B ? 0.7 : 0);
      const ins = sw > 7 && H0(kk * 2 + half, i, sd + 12) > 0.78 ? 1 + Math.floor(H0(kk, i, sd + 13) * 2) : 0;
      for (let y = ya; y < yb; y++) { const ly = y - ct; let c;
        if (ins && ly > 0 && ly <= ins) { c = (lx > 1 && lx < sw - 1 && (lx >> 2) % 2 === 0 && ly === ins) ? at(fam, tv - 0.3) : mort; T.px(x, y, c); continue; }
        if (ly === 0 || lx === 0) c = mort;
        else if ((lx === 1 || lx === sw - 1) && (ly === 1 + ins || ly === ch - 1)) c = mort;
        else { let t = tv + (ly === 1 + ins ? 1 : 0) + (lx === sw - 1 ? 0.55 : 0) - (ly === ch - 1 ? 0.8 : 0) - (lx === 1 ? 0.45 : 0);
          if (sw > 9 && ch > 6 && H0(kk * 2 + half, i, sd + 9) > 0.72) { const px = 2 + Math.floor(H0(kk, i, sd + 10) * (sw - 5)), py = 2 + Math.floor(H0(kk, i, sd + 11) * (ch - 4)); if ((lx === px || lx === px + 1) && ly === py) t -= 1.2; }
          if (wet && wet(x, y)) t -= 0.9; c = at(fam, t); }
        T.px(x, y, c); } } } }
// dressed quoins at a corner: alternating long and short blocks of lighter cut stone, the long ones turned toward `dir` (+1 right / -1 left)
export function quoins(T, x, y0, y1, dir = 1, o = {}) { const R = o.R ?? Ls, b = o.base ?? 3.1; let y = y1, i = 0;
  while (y > y0) { const h = Math.min(y - y0, 9 + (i % 2)), w = i % 2 ? 9 : 15, xa = dir > 0 ? x : x - w + 1; for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) { const xx = xa + k, yy = y - h + j; T.px(xx, yy, j === 0 ? Ls[1] : (dir > 0 ? k === w - 1 : k === 0) ? Ls[1] : at(R, b + (j === 1 ? 0.9 : 0) + (j === h - 1 ? -0.8 : 0) + (k === w - 2 && dir > 0 ? 0.4 : 0))); } y -= h; i++; } }
// a flat coping of dressed slabs on a wall top: `h` thick, overhanging 2, top lit, a drip shadow under
export function coping(T, x0, x1, y, h = 5, o = {}) { const R = o.R ?? Ls, b = o.base ?? 3.1, sd = o.seed ?? 3;
  for (let x = x0 - 2; x < x1 + 2; x++) { const s = wrapS(T, x), j = (s + Math.floor(H0(Math.floor(s / 23), 0, sd) * 7)) % 23 === 0; for (let yy = y; yy < y + h; yy++) T.px(x, yy, j ? Ls[1] : yy === y ? at(R, b + 1.6) : yy === y + h - 1 ? at(R, b - 1.2) : at(R, b + (yy === y + 1 ? 0.6 : 0) + (H0(Math.floor(s / 23), yy, sd) > 0.85 ? -0.6 : 0))); T.px(x, y + h, Dp[0]); } }
// a weep-hole in a retaining wall and the dye run bleeding from it, kept low in contrast (see below)
export function weep(T, x, y, len, dye = DYE.madder, o = {}) { const sd = o.seed ?? x;
  // a weep-hole and its run kept LOW in contrast and all of a piece: the slot (3 x 2) one step under the wall with no lip (a lip reads as a hat brim), the stain
  // leaving it at the slot's own width and narrowing as it runs (3, 2, then 1 px), dye only for its first rows, then wet stone a step dark: never a head on a body
  for (let j = 0; j < 2; j++) for (let i = 0; i < 3; i++) if (T.a(x + i, y + j)) T.px(x + i, y + j, lit(T.get(x + i, y + j), -1));
  let cx = x; for (let j = 2; j < len; j++) { const yy = y + j, q = j / len; if (j % 6 === 5) cx += H0(j, 1, sd) > 0.65 ? 1 : H0(j, 1, sd) < 0.3 ? -1 : 0; const cw = q < 0.25 ? 3 : q < 0.6 ? 2 : 1, ox = cw === 3 ? 0 : cw === 2 ? 0 : 1;
    for (let i = 0; i < cw; i++) { const xx = cx + ox + i; if (!T.a(xx, yy)) continue; T.px(xx, yy, j < 5 && i > 0 ? dye[0] : lit(T.get(xx, yy), -1)); } } }
// ---- BRICK (dye works and boiler settings): Flemish bond, courses 5 (4 brick + 1 joint), a stretcher 11 and a burnt header 5 a period of 16, headers centred over stretchers
export function brick(T, x0, y0, x1, y1, o = {}) { const ref = o.ref ?? y1, sd = o.seed ?? 1, R = o.R ?? Fs, b = o.base ?? 2.2, mort = o.mort ?? Ls[2];
  for (let y = y0; y < y1; y++) { const d = ref - 1 - y, row = Math.floor(d / 5), ry = d - row * 5;
    for (let x = x0; x < x1; x++) { const s = wrapS(T, x + (row & 1) * 8), lx = s % 16, hdr = lx >= 11, k = Math.floor(s / 16) * 2 + (hdr ? 1 : 0), hv = H0(k, row, sd); let c;
      if (ry === 4 || lx === 0 || lx === 11) c = mort;
      else if (hdr) c = ry === 3 ? at(Hl, 2.4) : at(Hl, hv > 0.7 ? 2 : 1.2 + (ry === 0 ? 0.6 : 0));
      else c = at(R, b + (hv < 0.2 ? -0.7 : hv > 0.85 ? 0.6 : 0) + (ry === 3 ? 0.8 : 0) + (ry === 0 ? -0.5 : 0) + (lx === 10 ? 0.4 : 0));
      if (o.soot && vnoise(x / 9, y / 44, sd + 4) > 0.8) c = lit(c, -1); T.px(x, y, c); } } }
// a square stack in Flemish brick: straight sides, a band of three oversailing courses every `band`, a corbelled crown and a dark flue mouth; lit right, dark left
export function stack(T, cx, yb, w, h, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, top = yb - h; brick(T, x0, top + 9, x1, yb, { ref: yb, seed: o.seed ?? 3 });
  for (let y = top + 9; y < yb; y++) { T.px(x0, y, Dp[1]); T.px(x0 + 1, y, lit(T.get(x0 + 1, y), -1)); T.px(x1 - 1, y, lit(T.get(x1 - 1, y), 1)); }
  for (let by = yb - (o.band ?? 40); by > top + 20; by -= o.band ?? 40) for (let j = 0; j < 3; j++) for (let x = x0 - 1; x < x1 + 1; x++) T.px(x, by + j, j === 0 ? at(Fs, 3.4) : j === 1 ? at(Fs, 2.2 + (x > x1 - 3 ? 0.8 : 0)) : Dp[1]);
  for (let j = 0; j < 9; j++) { const sp = j < 3 ? 2 : j < 6 ? 1 : 0; for (let x = x0 - sp; x < x1 + sp; x++) T.px(x, top + j, j === 0 ? at(Fs, 3.6) : j === 2 || j === 5 ? Dp[1] : at(Fs, 2.4 + (x >= x1 + sp - 2 ? 0.8 : x < x0 - sp + 2 ? -0.7 : 0))); }
  T.rect(x0 + 3, top, w - 6, 2, Dp[0]); return top; }

// ---- TIMBER: oak posts and beams, lit right / top, with split checks in short runs
export function post(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? Wd, b = o.b ?? 1.8, sd = o.seed ?? x0, w = x1 - x0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const u = (x - x0) / Math.max(1, w - 1); let t = b + (u > 0.66 ? 0.9 : u < 0.25 ? -0.7 : 0); if (w > 3 && x === x0 + 1 + (sd % Math.max(1, w - 2)) && H0(Math.floor(y / 9), sd, 3) > 0.7 && y % 9 < 6) t = b - 1.3; T.px(x, y, at(R, t)); } }
export function beam(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? Wd, b = o.b ?? 1.8, sd = o.seed ?? y0, h = y1 - y0;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const u = (y - y0) / Math.max(1, h - 1); let t = b + (u < 0.3 ? 0.9 : u > 0.75 ? -0.8 : 0); if (h > 3 && y === y0 + 1 + (sd % Math.max(1, h - 2)) && H0(Math.floor(x / 11), sd, 5) > 0.7 && x % 11 < 7) t = b - 1.2; T.px(x, y, at(R, t)); } }
// an angle brace between two points, 3 px thick (stepped run, lit on its upper face)
export function brace(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? Wd, b = o.b ?? 1.8; T.seg(x0, y0, x1, y1, (j) => at(R, j === 0 ? b + 0.9 : j === 2 ? b - 0.8 : b), 3); }

// ---- LOUVRES: the drying lofts' open boarding, one design with the tn_loft_louvres surface: full-bay boards at ONE pitch from post to post, each a lit top edge,
// a face, a shaded lip, then the dark gap; hides glimpsed WHOLE behind the gaps (tall tapered skins on their poles, raw, tawed or tanned); at each bay's left end
// the blade is housed slanting in the post (its section a lit sloping edge over a dark wedge). o.span: the bay pitch (posts `pw` wide at x0 + k * span)
export function louvres(T, x0, y0, x1, y1, o = {}) { x0 = Math.round(x0); x1 = Math.round(x1); const p = Math.max(4, o.pitch ?? 5), R = o.R ?? Wd, b = o.b ?? 1.4, sd = o.seed ?? 1, hides = o.hides ?? 0.4, sp = o.span ?? 0, pw = o.pw ?? 4;
  const nb = p >= 7 ? 4 : 3, FACE = nb === 4 ? [1.8, 1.1, 0.7, 0.2] : [1.6, 0.8, 0.1], HR = [[Fc, 0.6], [Gb, 0.4], [Lt, 1]], cw = 32, hh0 = y1 - y0;
  const hide = (s, y) => { if (!hides) return -1; const c = Math.floor(s / cw); for (const k of [c - 1, c]) { if (H0(k, 5, sd) > hides * 1.5) continue;
      const hx = k * cw + Math.floor(H0(k, 6, sd) * 12), hw = 12 + Math.floor(H0(k, 7, sd) * 10), hy = y0 + Math.floor(H0(k, 8, sd) * hh0 * 0.25), hh = Math.round(hh0 * (0.55 + 0.35 * H0(k, 9, sd))), j = y - hy; if (j < 0 || j >= hh) continue;
      const ww = Math.round(hw * (j < 3 ? 0.9 : 1 - Math.max(0, j - hh * 0.7) / hh * 0.8)), i = s - hx - ((hw - ww) >> 1); if (i >= 0 && i < ww) return Math.floor(H0(k, 10, sd) * 3) * 4 + (i < 2 ? 0 : i > ww - 3 ? 2 : 1); } return -1; };
  for (let y = y0; y < y1; y++) { const j = (y - y0) % p, row = Math.floor((y - y0) / p);
    for (let x = x0; x < x1; x++) { const s = wrapS(T, x), xi = sp ? ((x - x0) % sp) - pw : x - x0, bw = sp ? sp - pw : x1 - x0; let c;
      if (j >= nb) { const h = hide(s, y), deep = j === nb; c = h >= 0 ? at(HR[h >> 2][0], b - 1.1 + HR[h >> 2][1] + (h & 3) * 0.4 - (deep ? 0.8 : 0)) : Ea[deep ? 0 : 1]; }
      else if (xi >= 0 && xi < 3 && j > xi) c = Ea[j === xi + 1 ? 1 : 0];
      else { let t = b + FACE[j] + (xi === bw - 1 ? 0.4 : xi === 0 ? -0.6 : 0) + (xi >= 0 && xi < 3 && j === xi ? 0.8 : 0); if (j > 0 && j < nb - 1 && H0(Math.floor((s + row * 5) / 6), row, sd + 2) < 0.15) t -= 0.6; c = at(R, t); }
      T.px(x, y, c); } } }
// a full loft panel run: louvres between oak posts, a sill beam at the foot and a head beam at the top
export function loftWall(T, x0, y0, x1, y1, o = {}) { const sp = o.span ?? 30; louvres(T, x0, y0 + 4, x1, y1 - 4, { ...o, span: sp });
  for (let x = x0; x <= x1 - 4; x += sp) post(T, x, y0, x + 4, y1, { seed: x, b: o.pb ?? 1.6 }); post(T, x1 - 4, y0, x1, y1, { seed: x1, b: o.pb ?? 1.6 });
  beam(T, x0 - 2, y0, x1 + 2, y0 + 4, { seed: y0 }); beam(T, x0 - 2, y1 - 4, x1 + 2, y1, { seed: y1, b: 1.5 }); }

// a dim warm pane (a lamp inside): two warm values, the lower half warmer, a glazing cross; painted after a strip's fog (T.L) so it is never greyed
export function ember(T, x, y, w = 6, h = 9, o = {}) { const d = o.dim ?? 0.4; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Wd, (j > h * 0.55 ? 3.1 : 2.3) - d + (j > h * 0.8 && i > 1 && i < w - 2 ? 0.7 : 0))); if (w >= 8) { for (let j = 0; j < h; j++) T.px(x + (w >> 1), y + j, Dp[1]); T.hline(x, x + w - 1, y + (h >> 1), Dp[1]); } else if (w >= 5) for (let j = 0; j < h; j++) T.px(x + (w >> 1), y + j, Dp[1]); }
// ---- openings ------------------------------------------------------------------------------------------------------------------------------------------------
const opening = (T, x0, y0, x1, y1, topFn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (topFn && y < topFn(x)) continue; T.px(x, y, at(Dp, (y - y0) / (y1 - y0) * 1.3 - 0.2 + (x < x0 + 4 ? -0.4 : 0))); } };
// a doorway FRAME round an opening exactly w x h inside the jambs (never a leaf). kind: lintel (dressed-stone jambs and one long lintel stone under a rough
// relieving arch) | arch (a segmental head of rough voussoirs) | oak (oak posts and a lintel board painted oxblood, iron studs: the Watch and the curriers) |
// loft (plain oak posts and head beam on knees). o.stoop = { h, d }: one stone step each side OUTSIDE the jambs. Records the opening in T.doors.
export function door(T, cx, yb, o = {}) { const w = o.w ?? 42, h = o.h ?? 72, kind = o.kind ?? 'lintel', J = 6, hw = w / 2, ox0 = Math.round(cx - hw), ox1 = ox0 + w, top = yb - h;
  T.doors.push({ cx, yb, w, h, kind, x0: ox0, x1: ox1, y0: top });
  if (kind === 'lintel') { for (const [xa, dir] of [[ox0 - J, -1], [ox1, 1]]) { let y = yb, i = 0; while (y > top) { const bh = Math.min(y - top, 11 + (i % 2) * 2); for (let j = 0; j < bh; j++) for (let k = 0; k < J; k++) { const yy = y - bh + j; T.px(xa + k, yy, j === 0 ? Ls[1] : at(Ls, 3.1 + (j === 1 ? 0.8 : 0) + (k === J - 1 ? 0.5 : 0) - (k === 0 ? 0.6 : 0) - (j === bh - 1 ? 0.6 : 0))); } y -= bh; i++; } }
    const lw = w + 2 * J + 8, lx = ox0 - J - 4; for (let j = 0; j < 9; j++) for (let x = lx; x < lx + lw; x++) T.px(x, top - 9 + j, j === 0 ? Ls[4] : j === 8 ? Ls[1] : at(Ls, 3.2 + (j === 1 ? 0.6 : 0) + (x > lx + lw - 3 ? 0.6 : 0) + (H0(x >> 3, j >> 2, 9) > 0.86 ? -0.7 : 0)));
    const ac = cx, ar = hw + 6; for (let x = Math.round(ac - ar); x <= ac + ar; x++) { const dx = (x + 0.5 - ac) / ar, ty = top - 10 - Math.round(7 * Math.sqrt(Math.max(0, 1 - dx * dx))); for (let y = ty; y < top - 9; y++) T.px(x, y, y === ty ? Ls[4] : ((x - ox0 + 40) % 5 === 0) ? Ls[1] : at(Ls, 2.7 + (y === ty + 1 ? 0.5 : 0))); }
    opening(T, ox0, top, ox1, yb); }
  else if (kind === 'arch') { const rise = 9, topFn = (x) => top + Math.round(rise * Math.pow(cl((x + 0.5 - cx) / hw, -1, 1), 2)); for (const xa of [ox0 - J, ox1]) for (let y = top + rise - 2; y < yb; y++) for (let k = 0; k < J; k++) T.px(xa + k, y, ((yb - y) % 12 === 0) ? Ls[1] : at(Ls, 3.3 + (k === J - 1 ? 0.6 : 0) - (k === 0 ? 0.6 : 0)));
    const n = Math.round(w / 6); for (let x = ox0 - J; x < ox1 + J; x++) { const ty = topFn(x), q = (x - ox0 + J) / (w + 2 * J), v = Math.floor(q * n); for (let y = ty - 10; y < ty; y++) { const edge = Math.abs(q * n - Math.round(q * n)) < 0.5 / (w / 6) * 1.2; T.px(x, y, y === ty - 10 ? Ls[5] : edge ? Ls[1] : at(Ls, 3.4 + (y === ty - 9 ? 0.6 : 0) + (H0(v, 1, 4) > 0.6 ? 0.4 : -0.2))); } }
    opening(T, ox0, top, ox1, yb, topFn); }
  else if (kind === 'oak') { for (const [xa, sg] of [[ox0 - J - 1, -1], [ox1, 1]]) { post(T, xa, top - 2, xa + J + 1, yb, { b: 1.6, seed: xa }); for (let y = top + 4; y < yb; y++) T.px(sg < 0 ? xa + J : xa, y, at(Cp, 1.4)); }
    for (let j = 0; j < 10; j++) for (let x = ox0 - J - 5; x < ox1 + J + 5; x++) T.px(x, top - 10 + j, j === 0 ? at(Cp, 2.9) : j === 9 ? Dp[0] : j === 1 || j === 8 ? at(Wd, 1.8) : at(Cp, 1.6 + (x > ox1 + J + 2 ? 0.6 : 0)));
    for (let x = ox0 - 2; x < ox1 + 2; x += 8) { T.rect(x, top - 6, 2, 2, Ir[4]); T.px(x, top - 4, Dp[0]); T.px(x + 1, top - 4, Dp[0]); } opening(T, ox0, top, ox1, yb); }
  else { post(T, ox0 - J - 1, top, ox0, yb, { b: 1.6, seed: ox0 }); post(T, ox1, top, ox1 + J + 1, yb, { b: 1.9, seed: ox1 }); beam(T, ox0 - J - 4, top - 8, ox1 + J + 4, top, { b: 1.8 });
    for (let i = 0; i < 6; i++) { T.rect(ox0 + i, top + i, 1, 1, Wd[1]); T.rect(ox1 - 1 - i, top + i, 1, 1, Wd[1]); } opening(T, ox0, top, ox1, yb); }
  if (o.stoop) { const sh = o.stoop.h ?? 5, sdp = o.stoop.d ?? 12, lw = kind === 'oak' || kind === 'loft' ? J + 1 : J;
    for (const sg of [-1, 1]) { const xa = sg < 0 ? ox0 - lw - sdp : ox1 + lw; for (let y = yb - sh; y < yb; y++) for (let x = xa; x < xa + sdp; x++) T.px(x, y, y === yb - sh ? Ls[5] : y === yb - sh + 1 ? Ls[4] : at(Ls, 2.6 + (x === xa + sdp - 1 ? 0.6 : 0))); } } }
// a window: (cx, y0) = centre, top of the opening. kind: dark (an oak frame, a dark opening, one bar) | lit (a dim warm pane, glazing bars; few and far) | shutter
// (a louvred shutter closed in the frame) | hatch (a loft's loading hatch, dark, a hoist beam over it). A dressed-stone sill and head when o.stone.
export function win(T, cx, y0, w = 24, h = 34, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, y1 = y0 + h, kind = o.kind ?? 'dark';
  if (o.stone !== false) { for (let y = y0 - 6; y < y0; y++) for (let x = x0 - 4; x < x1 + 4; x++) T.px(x, y, y === y0 - 6 ? Ls[5] : y === y0 - 1 ? Ls[1] : at(Ls, 3.6 + (x > x1 + 1 ? 0.5 : 0))); for (let y = y1; y < y1 + 3; y++) for (let x = x0 - 3; x < x1 + 3; x++) T.px(x, y, y === y1 ? Ls[5] : at(Ls, 2.6)); }
  for (let y = y0; y < y1; y++) { T.px(x0 - 2, y, Wd[1]); T.px(x0 - 1, y, Wd[2]); T.px(x1, y, Wd[2]); T.px(x1 + 1, y, Wd[3]); }
  if (kind === 'lit') { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const q = (y - y0) / h; T.px(x, y, at(Wd, q > 0.55 ? 3 : 2.2) ); } for (let y = y0 + Math.round(h * 0.72); y < y1 - 1; y++) for (let x = x0 + 3; x < x1 - 3; x++) T.px(x, y, Wd[4]);
    const mx = Math.round(cx); for (let y = y0; y < y1; y++) T.px(mx, y, Dp[1]); for (let x = x0; x < x1; x++) T.px(x, y0 + Math.round(h / 2), Dp[1]); return; }
  opening(T, x0, y0, x1, y1);
  if (kind === 'shutter') { const mx = x0 + (w >> 1); for (let y = y0 + 1; y < y1 - 1; y++) for (let x = x0 + 1; x < x1 - 1; x++) { const r = (y - y0) % 4; T.px(x, y, x === mx ? Wd[0] : r === 3 ? Dp[0] : r === 0 ? Wd[3] : Wd[2]); } }
  else if (kind === 'dark') { T.hline(x0, x1 - 1, y0 + (h >> 1), Wd[1]); T.vline(x0 + (w >> 1), y0, y1 - 1, Wd[1]); }
  T.hline(x0, x1 - 1, y0, Dp[0]); }

// ---- the dye works' furniture ---------------------------------------------------------------------------------------------------------------------------------------
// a copper dye boiler in its brick setting seen side-on: the Flemish-brick setting `w` wide and `h` tall (36..44), the copper's rolled lip proud of the top (verdigris
// only under the rim), an arched firebox mouth 16..20 tall with a dim fire on its grate (o.fire: a flame core is recorded), an ash-pit slot under it, a stirring pole
export function boiler(T, cx, yb, w = 56, h = 40, o = {}) { const x0 = Math.round(cx - w / 2), x1 = x0 + w, top = yb - h; brick(T, x0, top, x1, yb, { ref: yb, seed: o.seed ?? 4 });
  for (let x = x0 - 2; x < x1 + 2; x++) { T.px(x, top, at(Fs, 3.4)); T.px(x, top + 1, at(Fs, 2.4)); T.px(x, top + 2, Dp[1]); }
  // the copper: its shoulder standing proud of the setting under a rolled lip, then a domed copper lid with a riveted seam and a vapour pipe; light from the right
  const cw = w - 10, sd = o.seed ?? 4, sh = o.sh ?? 7, dr = o.dome ?? Math.round(cw * 0.16), lipY = top - sh;
  const cu = (x, y, ext = 0) => { const u = (x + 0.5 - (cx - cw / 2 - ext)) / (cw + ext * 2); return u < 0.1 ? 0.2 : u < 0.42 ? 0.9 : u < 0.66 ? 1.4 : u < 0.76 ? 2.3 : u < 0.86 ? 1.5 : 0.7; };
  for (let j = 0; j < sh; j++) { const y = top - 1 - j, hw = cw / 2 - (j < 2 ? 1 : 0); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) T.px(x, y, at(Cu, cu(x, y) - (j < 2 ? 0.6 : 0))); }
  for (let x = Math.round(cx - cw / 2 - 2); x < Math.round(cx + cw / 2 + 2); x++) { T.px(x, lipY, at(Cu, cu(x, lipY, 2) + 0.6)); T.px(x, lipY - 1, at(Cu, cu(x, lipY, 2) + 1)); T.px(x, lipY + 1, Dp[1]); }
  for (let y = lipY - 1 - dr; y < lipY - 1; y++) { const v = (lipY - 1 - y) / dr, hw = (cw / 2) * Math.sqrt(Math.max(0, 1 - v * v)); for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const top1 = y === lipY - 1 - dr || !(((cw / 2) * Math.sqrt(Math.max(0, 1 - ((v + 1 / dr) ** 2)))) >= Math.abs(x + 0.5 - cx)); T.px(x, y, at(Cu, cu(x, y) + (top1 ? 0.8 : 0) - 0.3)); } }
  const sy = lipY - 1 - Math.round(dr * 0.5), shw = Math.round((cw / 2) * Math.sqrt(1 - 0.25)); for (let x = Math.round(cx - shw) + 1; x < Math.round(cx + shw) - 1; x++) T.px(x, sy, at(Cu, cu(x, sy) - 0.9));
  for (let k = 0; k < 3; k++) { const vx = Math.round(cx - cw / 2 + 4 + H0(k, 2, sd) * (cw - 10)), vl = 2 + Math.floor(H0(k, 3, sd) * 4); for (let j = 0; j < vl; j++) { T.px(vx, lipY + 2 + j, j < 1 ? Vg[1] : Vg[0]); if (j < vl - 1) T.px(vx + 1, lipY + 2 + j, Vg[0]); } T.rect(vx - 1, lipY - 2, 3, 1, Vg[1]); }
  const px0 = Math.round(cx + cw * 0.12), pt = o.pipe ?? 26; T.rect(px0, lipY - dr - pt, 4, pt, (x) => at(Cu, x === px0 + 2 ? 2.2 : x === px0 + 3 ? 1.2 : 0.8)); T.rect(px0 - 1, lipY - dr - 1, 6, 2, at(Cu, 1.6)); T.hline(px0 - 1, px0 + 4, lipY - dr - pt + 8, Cu[0]);
  const fw = o.fw ?? 18, fh = o.fh ?? 18, fx = Math.round(cx - fw / 2), fb = yb - 8, spring = fb - fh + fw / 2;
  for (let y = fb - fh - 3; y < fb + 1; y++) for (let x = fx - 3; x < fx + fw + 3; x++) { const dx = x + 0.5 - cx, dy = spring - y, r = Math.hypot(dx, dy), inn = dy > 0 ? r <= fw / 2 : Math.abs(dx) <= fw / 2, out = dy > 0 ? r <= fw / 2 + 3 : Math.abs(dx) <= fw / 2 + 3; if (!out) continue;
    if (inn && y < fb) { const q = (fb - y) / fh; T.px(x, y, o.fire ? (q < 0.3 ? at(Cp, 1.6 - q * 2) : q < 0.55 ? Cp[0] : Dp[0]) : at(Dp, 0.5 + q * 0.4)); } else if (!inn) T.px(x, y, at(Ir, dx > fw / 4 ? 2.6 : 1.6)); }
  if (o.fire) { T.rect(Math.round(cx) - 4, fb - 3, 3, 2, Fl[1]); T.rect(Math.round(cx) + 1, fb - 4, 3, 2, Fl[0]); T.rect(Math.round(cx) - 1, fb - 2, 3, 2, Fl[2]); T.flames.push([Math.round(cx), fb - 4]); }
  T.rect(fx - 1, fb + 1, fw + 2, 1, Ir[3]); T.rect(fx + 2, yb - 6, fw - 4, 4, Dp[0]); T.hline(fx + 2, fx + fw - 3, yb - 2, Ir[2]);
  if (o.pole !== false) { const px = Math.round(cx - cw * 0.3); T.seg(px - 10, lipY - dr - 30, px + 2, lipY - 2, (j) => (j === 0 ? Wd[3] : Wd[1]), 2); } }
// steam: a column of round lobes rising, swelling and drifting from (x, y), painted oldest (top) first so each newer lobe overlaps the one above; every lobe in
// three hard tones of its ramp (lit crescent upper right, body, shadowed lower left), the top lobes thinning by dither (haze only there)
export function steam(T, x, y, h, o = {}) { const sd = o.seed ?? 1, drift = o.drift ?? 0.3, R = o.R ?? Cd, b = o.base ?? 3.3, step = o.step ?? 7, n = Math.max(2, Math.ceil(h / step)), L = [];
  for (let i = 0; i < n; i++) { const t = i / n, r = (o.r0 ?? 4) + t * (o.r1 ?? 12) + H0(i, 2, sd) * 2.5, cx = x + i * step * drift + Math.sin(i * 1.3 + sd) * (2 + t * 5) + (H0(i, 1, sd) - 0.5) * 4; L.push([cx, y - i * step, r, t]); if (i > 0 && H0(i, 5, sd) > 0.35) { const sg = H0(i, 6, sd) > 0.5 ? 1 : -1; L.push([cx + sg * r * 0.8, y - i * step + r * 0.25, r * 0.6, t]); } }
  for (let i = L.length - 1; i >= 0; i--) { const [cx, cy, r, t] = L[i], fade = t > 0.7 ? (t - 0.7) / 0.3 : 0;
    for (let yy = Math.floor(cy - r); yy <= cy + r; yy++) for (let xx = Math.floor(cx - r); xx <= cx + r; xx++) { const u = (xx + 0.5 - cx) / r, v = (yy + 0.5 - cy) / r, d = u * u + v * v; if (d > 1) continue;
      const l = u * 0.7 - v * 0.7, inner = Math.hypot(u - 0.35, v + 0.35) < 0.55; if (fade && d > 1 - fade * 0.5) continue; T.px(xx, yy, at(R, b + (inner && l > 0.2 ? 1.2 : l > -0.35 ? 0.4 : -0.6) - t * 0.8)); } } }
// one dyed skein: a twisted hank hung over a pole at (x, y): `w` wide (4..6), `len` long, diagonal twist bands in its three dye tones, a tie at the neck, a rounded loop foot
export function skein(T, x, y, len, dye = DYE.madder, o = {}) { const w = o.w ?? 5, tw = o.tw ?? 3, ph = o.ph ?? 0;
  // a hank folded over its pole: twisted (diagonal bands, each hank its own phase and hand so no chevrons run along a pole), a blunt rounded foot, the tie
  // just a darker band of its own dye (no knot "head")
  for (let j = 0; j < len; j++) { const nar = j < 2 ? 1 : j === len - 1 ? 1 : 0; for (let i = nar; i < w - nar; i++) { const band = Math.floor((j + ph + i * (o.dir ?? 1)) / tw + 30) % 3; let c = dye[band === 0 ? 2 : band === 1 ? 1 : 0]; if (i === w - 1 - nar && band !== 2) c = dye[2]; if (i === nar && band === 0) c = dye[1]; if (j === len - 1) c = dye[0]; T.px(x + i, y + j, c); } }
  T.hline(x + 1, x + w - 2, y + 3, dye[0]); }
// a pole of skeins: `n` hanks from x0 at `pitch`, one dye batch with odd hanks of the next, lengths 18..28
export function skeinPole(T, x0, x1, y, o = {}) { const sd = o.seed ?? 1, dyes = o.dyes ?? ['madder'], pitch = o.pitch ?? 7, L = o.len ?? 22; beam(T, x0 - 3, y - 3, x1 + 3, y, { R: o.R ?? Wd, b: 1.8 });
  for (let x = x0, i = 0; x + 5 <= x1; x += pitch, i++) { const dn = dyes[Math.floor(H0(i >> 2, 1, sd) * dyes.length) % dyes.length], len = L - 4 + Math.floor(H0(i, 2, sd) * 9); skein(T, x, y, len, DYE[dn], { w: H0(i, 3, sd) > 0.7 ? 6 : 5, dir: H0(i, 4, sd) > 0.5 ? 1 : -1, ph: Math.floor(H0(i, 5, sd) * 3) }); } }
// a hide's outline as stretched (cattle): a neck at the top, four legs splayed to the corners, flanks, a tail at the foot; near-symmetric with seeded jitter
export function hidePts(cx, cy, w, h, sd = 1) { const hw = w / 2, hh = h / 2, J = (i) => (H0(i, 7, sd) - 0.5) * 0.12, side = [[0.22, -1.0], [0.34, -0.86], [0.62, -0.8], [0.86, -1.02], [1.04, -0.92], [0.86, -0.6], [0.76, -0.3], [0.8, 0.12], [0.76, 0.48], [0.92, 0.78], [1.04, 1.0], [0.84, 1.04], [0.56, 0.9], [0.28, 0.96], [0.1, 1.0], [0.06, 1.18]];
  const R = side.map(([u, v], i) => [cx + (u + J(i)) * hw, cy + (v + J(i + 20)) * hh]), Lf = side.map(([u, v], i) => [cx - (u + J(i + 40)) * hw, cy + (v + J(i + 60)) * hh]).reverse(); return [...R, ...Lf]; }
// fill a hide: the flesh side pale and scraped (long lighter strokes down its length, a darker curled rim, a faint spine), lit toward the right; or o.R for a tanned one
export function hideFill(T, pts, o = {}) { const R = o.R ?? Fc, b = o.b ?? 2, sd = o.seed ?? 1; let xa = 1e9, xb = -1e9, ya = 1e9; for (const p of pts) { xa = Math.min(xa, p[0]); xb = Math.max(xb, p[0]); ya = Math.min(ya, p[1]); } const mx = (xa + xb) / 2;
  const M = new Cv(T.w, T.h); M.poly(pts, 1); const inM = (x, y) => M.get(x, y) !== 0;
  T.poly(pts, (x, y) => { const u = (x - xa) / (xb - xa), edge = !inM(x - 2, y) || !inM(x + 2, y) || !inM(x, y - 2) || !inM(x, y + 2), stroke = H0(Math.floor(x / 2), Math.floor((y + H0(x >> 1, 0, sd) * 9) / 10), sd) > 0.72;
    let t = b + (u > 0.68 ? 0.6 : u < 0.22 ? -0.6 : 0) + (stroke ? 0.7 : 0); if (edge) t = b - 0.9; if (Math.abs(x - mx) < 1 && (y >> 2) % 3 !== 0) t = b - 0.6; return at(R, t); }); }
// a stretching frame of oak poles (x0..x1 by y0..y1, foot on the floor) with a hide laced into it: thongs from the hide's edge to the poles every 6..8 px
export function hideFrame(T, x0, x1, y0, yb, o = {}) { const sd = o.seed ?? 1, pw = 4, ty = y0, by = yb - (o.foot ?? 14);
  const cx = (x0 + x1) / 2, cy = (ty + by) / 2, hw = (x1 - x0) / 2 - 10, hh = (by - ty) / 2 - 11, pts = hidePts(cx, cy, hw * 2, hh * 2, sd);
  post(T, x0, ty - 6, x0 + pw, yb, { seed: x0 }); post(T, x1 - pw, ty - 6, x1, yb, { seed: x1 }); beam(T, x0 - 3, ty - 2, x1 + 3, ty + 2, { b: 1.8 }); beam(T, x0, by - 2, x1, by + 2, { b: 1.5 });
  for (const [i, [px, py]] of pts.entries()) { if (i % 2 && i !== 4 && i !== 10) continue; const dl = px - (x0 + pw), dr = (x1 - pw) - px, dt = py - (ty + 2), db = (by - 2) - py, m = Math.min(dl, dr, dt, db);
    const [ex, ey] = m === dl ? [x0 + pw, py + 2] : m === dr ? [x1 - pw - 1, py + 2] : m === dt ? [px + 1, ty + 2] : [px + 1, by - 2]; T.seg(px, py, ex, ey, Bn[1]); }
  hideFill(T, pts, { R: o.R ?? Fc, b: o.b ?? 2, seed: sd }); }
// a hide hung over a pole at (x, y), `w` along the pole and falling `h`: hair (or grain) side out; its belly edge uneven and arched up between two SHANKS
// (the legs' skin, wide at the body, tapering, each its own length and swinging outward), the NECK running on past the body along the pole at one end, the
// tail's thin strip at the other; along the pole the paler FLESH side where it is folded over, its lower edge irregular with a shadow under it. Never a
// banner or a curtain: no square corners, no fold lines down it
export function hideHung(T, x, y, w, h, o = {}) { const sd = o.seed ?? 1, R = o.R ?? Fc, b = o.b ?? 2, F = o.F ?? R, fb = o.fb ?? b + 1.4, ns = H0(1, 9, sd) > 0.5 ? 1 : -1, M = new Map(), K = (i, j) => i + ',' + j;
  const bel = (i) => Math.round(h * 0.6 - h * 0.07 * Math.sin(((i + 0.5) / w) * Math.PI) + (vnoise(i / 4, 3, sd) - 0.5) * 5);
  for (let i = 0; i < w; i++) for (let j = 0; j < bel(i); j++) M.set(K(i, j), 1);
  // the shanks, one at each end: 8 wide where they leave the body, tapering to 2, drifting outward as they fall; the hind (away from the neck) the longer
  for (const dir of [-1, 1]) { const hind = dir !== ns, top = Math.round(h * (hind ? 0.38 : 0.46)), len = Math.round(h * ((hind ? 0.6 : 0.5) + H0(2, dir + 2, sd) * 0.12)), edge = dir < 0 ? 0 : w - 1;
    for (let j = 0; j < len; j++) { const q = j / len, ww = Math.max(2, Math.round(8 - q * 6)), out = Math.round(Math.pow(q, 1.5) * 5); for (let k = 0; k < ww; k++) M.set(K(edge + dir * (out - k), top + j), 2); } }
  // the neck past the body along the pole, rounding off below; the tail a strip clear of the body at the other end
  const nw = 7 + Math.floor(H0(2, 3, sd) * 3), nl = Math.round(h * (0.24 + H0(2, 4, sd) * 0.08));
  for (let j = nl + 1; j < Math.round(h * 0.46) + 2; j++) for (let k = 0; k < 2; k++) M.delete(K(ns > 0 ? w - 1 - k : k, j));
  for (let j = 0; j < nl; j++) { const q = j / nl, ww = Math.max(1, Math.round(nw * Math.sqrt(1 - q * q * 0.9))); for (let k = 0; k < ww; k++) M.set(K(ns > 0 ? w + k : -1 - k, j), 1); }
  const tl = Math.round(h * (0.42 + H0(2, 5, sd) * 0.14)), tx = ns > 0 ? -3 : w + 1; for (let j = 0; j < tl; j++) { const dx = j > tl * 0.6 ? -ns : 0; M.set(K(tx + dx, j), 3); if (j < tl - 3) M.set(K(tx + dx + 1, j), 3); if (j < 2) M.set(K(ns > 0 ? -1 : w, j), 3); }
  const fold = (i) => 3 + Math.round(3 * vnoise(i / 5, 7, sd));
  for (const [k, v] of M) { const [i, j] = k.split(',').map(Number), out = !M.has(K(i - 1, j)) || !M.has(K(i + 1, j)) || !M.has(K(i, j + 1)), u = (i + 0.5) / w, fd = fold(i); let c;
    if (j === 0) c = at(F, fb + 0.6); else if (j < fd && v !== 3) c = out ? at(F, fb - 0.6) : at(F, fb); else if (j === fd && v !== 3) c = at(R, b - 1); else if (out) c = at(R, b - 1);
    else c = at(R, b + (u > 0.7 ? 0.5 : u < 0.2 ? -0.5 : 0) - (v === 2 || v === 3 ? 0.4 : 0) + (j < fd + 4 ? -0.3 : 0));
    T.px(x + i, y + j, c); } }
// upright oak boarding (a store's back, never tarred, never laid level): boards 7..10 wide each its own value, a dark joint and a lit right arris, a batten over
// every third joint casting its shadow left, a grain streak or two and a knot per board, the feet rotted a step darker
export function boards(T, x0, y0, x1, y1, o = {}) { const R = o.R ?? Wd, b = o.b ?? 1.5, sd = o.seed ?? 1; let x = x0, k = 0;
  while (x < x1) { const bw = 7 + Math.floor(H0(k, 0, sd) * 4), xe = Math.min(x1, x + bw), bb = b + (H0(k, 1, sd) - 0.5) * 0.7, gx = x + 2 + Math.floor(H0(k, 2, sd) * (bw - 4)), gy = y0 + Math.floor(H0(k, 3, sd) * Math.max(1, y1 - y0 - 24)), gl = 8 + Math.floor(H0(k, 4, sd) * 10), ky = y0 + 6 + Math.floor(H0(k, 5, sd) * Math.max(1, y1 - y0 - 16));
    for (let xx = x; xx < xe; xx++) for (let y = y0; y < y1; y++) { const i = xx - x; let t = bb; if (i === 0) t = 0.3; else if (i === bw - 1) t += 0.7; else if ((xx === gx && y >= gy && y < gy + gl) || ((xx === gx + 2 || xx === gx + 3) && (y === ky || y === ky + 1))) t -= 0.6; if (y > y1 - 6) t -= 0.7; T.px(xx, y, at(R, t)); }
    if (k % 3 === 2 && xe < x1 - 2) for (let y = y0; y < y1; y++) { T.px(xe - 2, y, at(R, 0.6)); T.px(xe - 1, y, at(R, b + 0.4)); T.px(xe, y, at(R, b + 0.2)); T.px(xe + 1, y, at(R, b + 1)); }
    x = xe + (k % 3 === 2 ? 2 : 0); k++; } }
// ---- the Lantern Watch ------------------------------------------------------------------------------------------------------------------------------------------
// tarred black upright planking (iron darks), boards 6 wide, oxblood-painted frames are painted by the caller; iron studs in pairs along the rails
export function tar(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 1; for (let x = x0; x < x1; x++) { const s = wrapS(T, x), k = Math.floor(s / 6), lx = s % 6, hv = H0(k, 0, sd);
    for (let y = y0; y < y1; y++) { let t = 1.2 + (hv < 0.3 ? -0.4 : hv > 0.75 ? 0.5 : 0) + (lx === 5 ? 0.6 : 0); if (lx === 0) t = 0; if (vnoise(x / 3, y / 16, sd + 2) > 0.78 && lx > 1) t += 0.8; T.px(x, y, at(Ir, t)); } } }
export function studs(T, x0, x1, y, step = 9) { for (let x = x0; x < x1; x += step) { T.rect(x, y, 2, 2, Ir[4]); T.px(x + 1, y + 1, Ir[3]); T.hline(x, x + 1, y + 2, Dp[0]); } }
// the Watch's great lantern on an iron crook from a wall at x (side +1 right / -1 left): a curled arm, the lantern body 12 x 20 (oxblood-painted frame,
// dim warm horn panes, a pointed cap, a ring), its bottom at yb (>= 88 over the floor); a flame core recorded
export function crookLantern(T, x, yb, o = {}) { const sg = o.side ?? 1, reach = o.reach ?? 22, ly = yb - 20, lx = x + sg * reach - 6, top = ly - 10;
  for (let i = 0; i <= reach; i++) { T.px(x + sg * i, top - 6, Ir[2]); T.px(x + sg * i, top - 5, Ir[1]); } for (let j = 0; j < 14; j++) T.px(x + sg * 2, top - 6 + j, Ir[2]); T.seg(x + sg * 2, top + 7, x + sg * 12, top - 5, Ir[2]);
  for (let a = 0; a < 10; a++) { const an = a / 10 * Math.PI * 1.6; T.px(x + sg * (reach + 1 + Math.round(Math.cos(an) * 3)), top - 9 + Math.round(Math.sin(an) * 3), Ir[3]); }
  T.vline(lx + 6, top - 5, top - 1, Ir[3]); T.poly([[lx - 1, top + 5], [lx + 6, top - 1], [lx + 13, top + 5]], (xx, yy) => at(Ir, xx > lx + 7 ? 3 : 1.8)); T.rect(lx - 1, top + 5, 14, 2, at(Cp, 1.6)); T.hline(lx - 1, lx + 12, top + 5, at(Cp, 2.6));
  for (let y = ly; y < yb - 2; y++) { T.px(lx, y, at(Cp, 1.4)); T.px(lx + 11, y, at(Cp, 2.2)); T.px(lx + 5, y, Ir[1]); T.px(lx + 6, y, Ir[1]); for (const px of [lx + 1, lx + 2, lx + 3, lx + 4, lx + 7, lx + 8, lx + 9, lx + 10]) T.px(px, y, at(Wd, (o.dim ? 2.2 : 3) + (y > ly + 10 ? 0.6 : 0))); }
  T.rect(lx - 1, ly - 2, 14, 2, at(Cp, 1.8)); T.rect(lx - 1, yb - 2, 14, 2, at(Ir, 2)); T.hline(lx + 2, lx + 9, yb, Ir[1]); if (o.flames !== false) T.flames.push([lx + 6, ly + 11]); }

// ---- stairs: a flight seen side-on rising from (xa, ya) to (xb, yb) [yb above ya], tread rise `rise`: the masonry string under the steps (rubble with a
// dressed-flag tread on every step: a lit top, a nosing that overhangs 1 and its shadow), an iron handrail on standards 34 over the nosings
export function flight(T, xa, ya, xb, yb, o = {}) { const rise = o.rise ?? 14, n = Math.max(1, Math.round((ya - yb) / rise)), dir = Math.sign(xb - xa) || 1, go = Math.abs(xb - xa) / n, sd = o.seed ?? 3, base = o.foot ?? ya, rz = (ya - yb) / n, bl = Math.round(go * 1.6);
  for (let i = 0; i < n; i++) { const sx0 = dir > 0 ? Math.round(xa + go * i) : Math.round(xa - go * (i + 1)), sx1 = dir > 0 ? Math.round(xa + go * (i + 1)) : Math.round(xa - go * i), ty = Math.round(ya - rz * (i + 1));
    const back = dir > 0 ? sx0 : sx1; if (o.shadow !== false) for (let y = ty - 4; y < Math.round(ya - rz * i); y++) for (let k = 1; k <= 4; k++) { const x = back - dir * k; if (T.a(x, y)) T.px(x, y, K_shade(T.get(x, y))); }
    for (let y = ty; y < base; y++) for (let x = sx0 - (dir < 0 ? 1 : 0); x < sx1 + (dir > 0 ? 1 : 0); x++) { const d = ya - 1 - y, c = Math.max(0, Math.floor(d / rz)), ry = d - c * rz, s2 = wrapS(T, x) + (c & 1) * (bl >> 1), lx = s2 % bl, hv = H0(Math.floor(s2 / bl), c, sd), front = dir > 0 ? x === sx1 : x === sx0 - 1;
      let col; if (y === ty) col = at(Ls, 5); else if (y === ty + 1) col = at(Ls, 4); else if (ry < 1 || lx === 0) col = Ls[1]; else col = at(o.R ?? Ls, (o.bb ?? 2.5) + (hv > 0.75 ? 0.5 : hv < 0.2 ? -0.5 : 0) + (ry > rz - 2.5 ? 0.6 : 0) - (y > ty + rz * 1.5 ? 0.5 : 0) + (front && y < ty + rz ? 0.8 : 0)); T.px(x, y, col); }
    T.px(dir > 0 ? sx1 + 1 : sx0 - 2, ty, Ls[1]); }
  if (o.rail !== false) { const rh = o.rh ?? 34, R = o.railR ?? Ir; const nose = (i) => [dir > 0 ? xa + go * (i + 0.5) : xa - go * (i + 0.5), ya - rz * (i + 1)];
    for (let i = 0; i < n; i += o.every ?? 2) { const [px, py] = nose(i); T.rect(Math.round(px), Math.round(py - rh), 2, rh, at(R, 2.2)); T.vline(Math.round(px) + 1, Math.round(py - rh), Math.round(py) - 1, at(R, 3)); }
    const [p0x, p0y] = nose(0), [p1x, p1y] = nose(n - 1); T.seg(p0x - dir * 3, p0y - rh + rz * 3 / go, p1x + dir * 3, p1y - rh, (j) => (j === 0 ? at(R, 4) : at(R, 2)), 2); } }
const K_shade = (c) => lit(c, -1);

// ---- bark, the mill and the yards -------------------------------------------------------------------------------------------------------------------------------
// stacked tanbark: oak bark slabs laid convex side up in rows 5 tall, each slab 9..22 long: rough dark bark on its back, the pale tan inner face under its curl,
// a shadow gap beneath, the ends rounded; rows offset, a slab here and there curled up proud
export function barkStack(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 1, IN = o.inner ?? Fc; let yb = y1, row = 0;
  while (yb > y0) { const th = 4 + Math.floor(H0(row, 9, sd) * 3); let x = x0 - Math.floor(H0(row, 1, sd) * 12), k = 0;
    while (x < x1) { const sw = 9 + Math.floor(H0(k, row, sd + 2) * 15), lift = H0(k, row, sd + 4) > 0.7 ? 1 : 0, ty = yb - th - lift, flip = H0(k, row, sd + 5) > 0.82;
      for (let i = 0; i < sw; i++) { const xx = x + i; if (xx < x0 || xx >= x1) continue; const curl = (i === 0 || i === sw - 1) ? 1 : 0, u = i / sw;
        for (let j = 0; j < th; j++) { const yy = ty + j + curl; if (yy < y0 || yy >= yb) continue; let c;
          if (i === sw - 1 && j > 0) c = Dp[0]; else if (j === th - 1) c = Dp[0];
          else if (!flip ? j < 2 : j >= th - 3) c = at(Bk, (j === 0 && !flip ? 3.2 : 2) + (u > 0.75 ? 0.6 : 0) + (H0(Math.floor(xx / 3), row, sd + 6) > 0.72 ? -0.8 : 0));
          else c = at(IN, 2.3 + (j === 2 && !flip ? 0.6 : 0) + (u > 0.7 ? 0.6 : u < 0.15 ? -0.6 : 0)); T.px(xx, yy, c); } }
      x += sw; k++; }
    yb -= th - 1; row++; } }
// a runner stone seen face-on: a dressed gritstone disc of radius r in the COLD stone ramp, split hard on the diagonal into a lit upper-right and a shaded
// lower-left half, a lit and a dark arris; the face tooled in clusters of two or three short parallel chisel strokes (never rings: rings make a log end);
// a square iron eye in its rynd plate with four bolts
export function runner(T, cx, cy, r, o = {}) { const R = o.R ?? St, sd = o.seed ?? 6, b = o.b ?? 2.6, L = (x, y) => (x + 0.5 - cx) - (y + 0.5 - cy) > r * 0.1;
  for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > r) continue; const l = L(x, y);
    T.px(x, y, at(R, d > r - 1.3 ? (l ? b + 1.6 : b - 1.4) : d > r - 3.2 ? (l ? b + 0.9 : b - 0.7) : (l ? b + 0.5 : b - 0.4))); }
  const g = 7; for (let gy = Math.floor((cy - r) / g); gy * g <= cy + r; gy++) for (let gx = Math.floor((cx - r) / g); gx * g <= cx + r; gx++) { if (H0(gx, gy, sd) > 0.55) continue;
    const n = 2 + (H0(gx, gy, sd + 1) > 0.6 ? 1 : 0), sl = H0(gx, gy, sd + 2) > 0.5 ? 1 : -1, ox = gx * g + Math.floor(H0(gx, gy, sd + 3) * 3), oy = gy * g + Math.floor(H0(gx, gy, sd + 4) * 3);
    for (let k = 0; k < n; k++) for (let m = 0; m < 3; m++) { const x = ox + k * 2 + (m === 2 ? sl : 0), y = oy + m; if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) > r - 4.2 || Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < r * 0.3) continue; const l = L(x, y);
      T.px(x, y, at(R, l ? b - 0.4 : b - 1.3)); if (l) T.px(x + 1, y, at(R, b + 1.2)); } }
  const e = Math.round(r * 0.2); for (let y = -e - 1; y <= e + 1; y++) for (let x = -e - 1; x <= e + 1; x++) T.px(Math.round(cx) + x, Math.round(cy) + y, Math.abs(x) > e || Math.abs(y) > e ? Ir[1] : at(Ir, 2 + (x - y > 0 ? 1 : 0)));
  for (const [bx, by] of [[-e, -e], [e - 1, -e], [-e, e - 1], [e - 1, e - 1]]) T.px(Math.round(cx) + bx, Math.round(cy) + by, Ir[4]);
  T.rect(Math.round(cx) - 2, Math.round(cy) - 2, 5, 5, Ir[0]); T.rect(Math.round(cx) - 1, Math.round(cy) - 1, 3, 3, at(Ir, 2)); T.px(Math.round(cx), Math.round(cy) - 1, Ir[4]); }
// a fall of liquor out of a mouth or spout in HARD BANDS: strands 2..3 px, each one of the three values for its whole length (never rippled, never speckled),
// the outer strands darkest, the curl over the lip one row of the lightest, narrowing as it drops; `D` a ramp of three. One design for every outfall
export function fall(T, x0, x1, y0, y1, D, o = {}) { const sd = o.seed ?? 1, w = Math.max(1, x1 - x0), tp = o.taper ?? 10, S = [];
  for (let x = 0, k = 0; x < w; k++) { const sw = 2 + (H0(k, 0, sd) > 0.5 ? 1 : 0); S.push([x, Math.min(w, x + sw), H0(k, 1, sd), k]); x += sw; }
  for (let y = y0; y < y1; y++) { const ins = tp ? Math.min(Math.floor((w - 3) / 2), Math.floor((y - y0) / tp)) : 0, a = x0 + ins, b = x1 - ins;
    for (let x = a; x < b; x++) { const st = S.find((s) => x - x0 >= s[0] && x - x0 < s[1]), u = (x - a + 0.5) / Math.max(1, b - a), edge = x === a || x === b - 1;
      const v = edge ? 0 : y === y0 ? 2 : u > 0.4 && u < 0.75 && st[2] > 0.3 ? 2 : st[2] > 0.45 ? 1 : 0; T.px(x, y, D[Math.min(D.length - 1, v)]); } } }
// a heap (lime / spent bark / hair) with a lumpy profile and a lit top
export function heap(T, cx, yb, w, h, o = {}) { const sd = o.seed ?? 1, R = o.R ?? Lm, b = o.b ?? 1.6; for (let x = Math.round(cx - w / 2); x < Math.round(cx + w / 2); x++) { const q = (x - (cx - w / 2)) / w, hh = Math.round(h * Math.pow(Math.sin(q * Math.PI), 0.8) * (0.85 + 0.15 * vnoise(x / 5, 0, sd)));
    for (let y = yb - hh; y < yb; y++) { const cell = H0(Math.floor((x + (Math.floor(y / 3) & 1) * 2) / 4), Math.floor(y / 3), sd); T.px(x, y, at(R, b + (y < yb - hh + 2 ? 1.2 : 0) + (q > 0.6 ? 0.5 : q < 0.25 ? -0.5 : 0) + (cell > 0.8 ? -0.7 : cell < 0.15 ? 0.5 : 0))); } } }
// a tanning or lime pit's stone kerb standing `h` over the yard, a plank across part of it, a pole-hook leaning in
export function pitKerb(T, x0, x1, yb, h = 14, o = {}) { for (let y = yb - h; y < yb; y++) for (let x = x0; x < x1; x++) { const j = y - (yb - h), blk = Math.floor((wrapS(T, x) + 5) / 16); T.px(x, y, j === 0 ? Ls[5] : j === 1 ? Ls[4] : (wrapS(T, x) + 5) % 16 === 0 ? Ls[1] : y === yb - 1 ? Ls[1] : at(Ls, 2.8 + (H0(blk, 1, 3) > 0.7 ? 0.5 : 0) - (j > h - 4 ? 0.6 : 0))); }
  if (o.liquor) for (let x = x0 + 2; x < x1 - 2; x++) T.px(x, yb - h - 1, o.liquor); if (o.plank) beam(T, o.plank[0], yb - h - 4, o.plank[1], yb - h, { b: 1.8 }); if (o.hook) { const hx = o.hook; T.seg(hx, yb - h - 2, hx + 16, yb - h - 74, (j) => (j === 0 ? Wd[3] : Wd[1]), 2); T.rect(hx + 15, yb - h - 78, 2, 5, Ir[3]); T.px(hx + 17, yb - h - 74, Ir[3]); } }
// a skein-hung bracket pole run: iron brackets out from a wall at x0 and x1, a pole between them at y, loaded with hanks
export function skeinRun(T, x0, x1, y, o = {}) { for (const bx of [x0, x1]) { T.rect(bx - 1, y - 10, 3, 14, Ir[2]); T.vline(bx + 1, y - 10, y + 3, Ir[3]); T.seg(bx - 1, y + 4, bx + (bx === x0 ? 8 : -8), y - 4, Ir[2]); } skeinPole(T, x0 + 3, x1 - 3, y, o); }

// ---- roofs and loft gear --------------------------------------------------------------------------------------------------------------------------------------------
// a flat gable end seen square: a triangle on x0..x1 at y rising `rise`, filled with louvres / rubble / boards, barge boards 3 thick on both slopes (the right one lit)
export function gable(T, x0, x1, y, rise, o = {}) { const xc = (x0 + x1) / 2, hw = (x1 - x0) / 2, fill = o.fill ?? 'louvre', sd = o.seed ?? 2;
  const C = new Cv(T.w, T.h, T.wrap); C.poly([[x0, y], [xc, y - rise], [x1, y]], 1);
  const B = new Cv(T.w, T.h, T.wrap); if (fill === 'louvre') louvres(B, x0, y - rise, x1, y, { seed: sd, pitch: o.pitch ?? 5, b: o.b ?? 1.6, hides: 0.2 }); else if (fill === 'rubble') rubble(B, x0, y - rise, x1, y, { ref: y, seed: sd, R: o.sR, R2: o.sR2 }); else if (fill === 'tar') tar(B, x0, y - rise, x1, y, { seed: sd }); else post(B, x0, y - rise, x1, y, { b: 1.4 });
  for (let yy = y - rise; yy < y; yy++) for (let x = Math.floor(x0); x < x1; x++) if (C.get(x, yy)) T.px(x, yy, B.get(x, yy));
  for (let i = 0; i <= Math.ceil(hw); i++) { const yl = Math.round(y - rise * (i / hw)); for (let j = 0; j < 3; j++) { T.px(Math.round(x0 - 2 + i), yl - 1 + j, at(o.R ?? Wd, j === 0 ? 1.4 : j === 2 ? 0.4 : 1)); T.px(Math.round(x1 + 1 - i), yl - 1 + j, at(o.R ?? Wd, j === 0 ? 3 : j === 2 ? 1 : 2.2)); } }
  if (o.finial !== false) { T.rect(Math.round(xc) - 1, y - rise - 6, 3, 5, at(o.R ?? Wd, 2)); T.px(Math.round(xc) + 1, y - rise - 6, at(o.R ?? Wd, 3)); } }
// a straight eave band (a flat roof edge seen side-on): board fascia with a lit top and an under-shadow
export function eave(T, x0, x1, y, h = 5, o = {}) { const R = o.R ?? Wd; for (let yy = y; yy < y + h; yy++) for (let x = x0; x < x1; x++) T.px(x, yy, yy === y ? at(R, 3) : yy === y + h - 1 ? at(R, 0.6) : at(R, 1.4 + (x > x1 - 4 ? 0.6 : 0))); for (let x = x0 + 1; x < x1 - 1; x++) T.px(x, y + h, Dp[0]); }
// a ridge ventilator: a small louvred box with its own gable riding on a roof line at (cx, y)
export function vent(T, cx, y, w = 30, h = 14, o = {}) { const x0 = Math.round(cx - w / 2); louvres(T, x0, y - h, x0 + w, y, { seed: o.seed ?? 4, pitch: 4, b: 1.5, hides: 0 }); post(T, x0, y - h, x0 + 3, y, { b: 1.5 }); post(T, x0 + w - 3, y - h, x0 + w, y, { b: 1.9 }); gable(T, x0 - 3, x0 + w + 3, y - h, o.rise ?? 9, { fill: 'board', finial: false }); }
// a hoist: a beam out from a wall at (x, y) running `len` toward dir, a sheave block at its end, a rope down to a hook at yHook (>= 88 over the floor below)
export function hoist(T, x, y, len, dir, yHook, o = {}) { const xa = dir > 0 ? x : x - len, xe = x + dir * (len - 3); beam(T, xa, y, xa + len, y + 5, { b: 1.8 }); T.rect(xe - 2, y + 5, 5, 6, at(Wd, 1.4)); T.rect(xe - 1, y + 6, 3, 4, Ir[2]); T.px(xe, y + 7, Ir[4]);
  if (o.rope !== false) { T.vline(xe - 1, y + 11, yHook - 4, at(Rb, 2)); T.vline(xe + 1, y + 11, yHook - 12, at(Rb, 1)); T.rect(xe - 2, yHook - 4, 3, 2, Ir[3]); T.px(xe - 2, yHook - 2, Ir[3]); T.px(xe - 1, yHook - 1, Ir[2]); T.px(xe, yHook - 2, Ir[3]); } }
// a tannery block: a rubble ground storey (quoins at both corners, a door, windows) under louvred drying-loft storeys, roofed with a louvred gable, an eave and
// a ridge vent, or a flat eave; a loading hatch and hoist in the top loft. o: x0 w yb g lofts:[h..] roof door:[dx, kind, stoop] wins:[[dx, kind]] hatch:dx hoist:dir far
export function tannery(T, o) { const { x0, w, yb } = o, x1 = x0 + w, g = o.g ?? 90, sd = o.seed ?? 1, far = o.far ?? 0, dh = far ? (far > 1 ? 60 : 64) : 72, dw = far ? (far > 1 ? 34 : 38) : 42;
  rubble(T, x0, yb - g, x1, yb, { ref: yb, seed: sd, base: o.base ?? 2.3 }); quoins(T, x0, yb - g, yb, 1); quoins(T, x1 - 1, yb - g, yb, -1);
  for (const [dx, kd, lt] of o.wins ?? []) win(T, x0 + dx, yb - g + (far ? 20 : 24), far ? 20 : 24, far ? 28 : 32, { kind: kd === 'lit' ? 'dark' : kd }), lt && T.L.push(((cx) => (TT) => ember(TT, cx - (far ? 10 : 12), yb - g + (far ? 20 : 24), far ? 20 : 24, far ? 28 : 32))(x0 + dx));
  if (o.door) door(T, x0 + o.door[0], yb, { kind: o.door[1] ?? 'lintel', w: dw, h: dh, stoop: o.door[2] ? { h: 4, d: 9 } : undefined });
  let y = yb - g; beam(T, x0 - 3, y - 5, x1 + 3, y, { b: 1.7, seed: sd }); y -= 5; const L = o.lofts ?? [70];
  L.forEach((h, i) => { loftWall(T, x0, y - h, x1, y, { seed: sd + i * 7, span: o.span ?? (far ? 24 : 30), pitch: o.pitch ?? (far ? 4 : 5), hides: o.hides ?? 0.35, b: o.lb ?? 1.4 }); y -= h; });
  if (o.hatch != null) { const hx = x0 + o.hatch, hy = y + L[L.length - 1] - (far ? 50 : 58); T.rect(hx - (far ? 10 : 12), hy, far ? 20 : 24, far ? 34 : 40, (xx, yy) => at(Dp, 0.3 + (yy - hy) / 60)); post(T, hx - (far ? 13 : 15), hy - 2, hx - (far ? 10 : 12), hy + (far ? 34 : 40), { b: 1.6 }); post(T, hx + (far ? 10 : 12), hy - 2, hx + (far ? 13 : 15), hy + (far ? 34 : 40), { b: 2 }); beam(T, hx - 15, hy - 4, hx + 16, hy, { b: 1.9 }); if (o.hoist) hoist(T, hx, y - 8, far ? 18 : 24, o.hoist, hy + 6 + (far ? 30 : 34)); }
  const roof = o.roof ?? 'gable'; if (roof === 'gable') gable(T, x0 - 2, x1 + 2, y, o.rise ?? Math.round(w * 0.32), { seed: sd + 3, pitch: far ? 4 : 5 }); else { eave(T, x0 - 5, x1 + 5, y - 5, 5); if (roof === 'vent') vent(T, x0 + w * (o.vx ?? 0.5), y - 5, Math.min(36, Math.round(w * 0.3)), far ? 11 : 14, { seed: sd }); }
  return y; }
// a rubble house end: ground storey g and upper storey u (rubble, a string course between), windows per storey, a door, a gable or eave, a stack on the ridge
export function house(T, o) { const { x0, w, yb } = o, x1 = x0 + w, g = o.g ?? 90, u = o.u ?? 82, sd = o.seed ?? 5, far = o.far ?? 0, dh = far ? (far > 1 ? 60 : 64) : 72, dw = far ? (far > 1 ? 34 : 38) : 42, top = yb - g - 4 - (o.u === 0 ? -4 : u);
  rubble(T, x0, top, x1, yb, { ref: yb, seed: sd, base: o.base ?? 2.2, R: o.R, R2: o.R2 }); quoins(T, x0, top, yb, 1, { R: o.R }); quoins(T, x1 - 1, top, yb, -1, { R: o.R }); if (o.u !== 0) coping(T, x0, x1, yb - g - 4, 3, { base: 2.8, R: o.R });
  if (o.render) { const [ra, rb, dye] = o.render; render(T, x0 + ra, top, x0 + rb, dye ? yb - 2 : yb - g - 4, { seed: sd, footH: dye ? 14 : 8, splash: dye ? [yb - 46, yb - 34] : undefined, dye }); }
  if (o.wash) { const [ra, rb, runs, wb] = o.wash; wash(T, x0 + ra, top, x0 + rb, yb, { seed: sd, runs: (runs ?? []).map(([rx, ry, l, d]) => [x0 + rx, ry, l, d]), b: wb }); }
  for (const [dx, kd, lt, st] of o.wins ?? []) { const ty = st ? yb - g - 4 - u + (far ? 22 : 26) : yb - g + (far ? 20 : 24); win(T, x0 + dx, ty, far ? 20 : 24, far ? 28 : 32, { kind: kd }); if (lt) T.L.push(((cx) => (TT) => ember(TT, cx - (far ? 10 : 12), ty, far ? 20 : 24, far ? 28 : 32))(x0 + dx)); }
  if (o.door) door(T, x0 + o.door[0], yb, { kind: o.door[1] ?? 'lintel', w: dw, h: dh, stoop: o.door[2] ? { h: 4, d: 9 } : undefined });
  if (o.roof === 'eave') eave(T, x0 - 4, x1 + 4, top - 5, 5); else gable(T, x0 - 2, x1 + 2, top, o.rise ?? Math.round(w * 0.3), { fill: o.gfill ?? 'rubble', seed: sd + 2, finial: false, sR: o.R, sR2: o.R2 });
  if (o.stack) stack(T, x0 + o.stack[0], top - (o.roof === 'eave' ? 4 : Math.round((o.rise ?? w * 0.3) * (1 - Math.abs(o.stack[0] - w / 2) / (w / 2)))) + 6, o.stack[2] ?? 14, o.stack[1], { seed: sd, band: 24 }); return top; }
const K_vn = (x, y, s) => vnoise(x, y, s);
// lime render over rubble (x0..x1, y0..y1): a pale coat broken away in a few large patches to the stone beneath (the break's upper lip shadowed, lower lip lit),
// streaked darker toward its foot; o.splash adds a dye splash band at vat height (clusters of 2..4 px, dull) with drips under it
export function render(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 1, foot = (x) => y1 - Math.round((o.footH ?? 10) * (0.4 + 0.6 * vnoise(x / 9, 1, sd))), sp = o.spalls ?? 2, SP = [];
  for (let k = 0; k < sp; k++) SP.push([x0 + 8 + H0(k, 1, sd) * (x1 - x0 - 16), y0 + 8 + H0(k, 2, sd) * (y1 - y0 - 24), 6 + H0(k, 3, sd) * 8, 4 + H0(k, 4, sd) * 5]);
  const hole = (x, y) => y >= foot(x) || SP.some(([cx, cy, rx, ry]) => { const u = (x - cx) / rx, v = (y - cy) / ry; return u * u + v * v + (vnoise(x / 3, y / 3, sd + 9) - 0.5) * 0.6 < 1; });
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (hole(x, y)) { if (!hole(x, y - 1) && y > y0) T.px(x, y, Ls[1]); continue; } const q = (y - y0) / (y1 - y0); let t = (o.b ?? 1.05) + (x > x1 - 3 ? 0.4 : 0) - (q > 0.75 ? 0.4 : 0) - (vnoise(x / 2.5, y / 16, sd + 2) > 0.74 ? 0.5 : 0); if (hole(x, y + 1)) t += 0.7; T.px(x, y, at(Lm, Math.min(1.6, t))); }
  if (o.splash) { const [sy0, sy1] = o.splash, D = DYE[o.dye ?? 'madder']; for (let y = sy0; y < sy1; y++) for (let x = x0; x < x1; x++) { if (!T.a(x, y)) continue; const n = vnoise(x / 3, y / 2.5, sd + 5); if (n > 0.7) T.px(x, y, D[n > 0.82 ? 1 : 0]); }
    for (let k = 0; k < (x1 - x0) / 10; k++) { const dx = x0 + 3 + Math.floor(H0(k, 1, sd) * (x1 - x0 - 6)), l = 5 + Math.floor(H0(k, 2, sd) * 12); for (let j = 0; j < l; j++) if (T.a(dx, sy1 + j)) T.px(dx + (j > l * 0.6 && H0(k, 3, sd) > 0.5 ? 1 : 0), sy1 + j, D[j < l * 0.5 ? 1 : 0]); } } }
// a DARK lime-wash over rubble (two steps under a pale render: the Steps are no Bellmourn street): one smooth coat, long paler streaks where the rain runs,
// the coping's shadow at its head, a lit right arris; no plinth, no peeling, no chips. o.runs: dye run down the wash from the skeins above, [x, y, len, dye]
export const LW = [Dp[1], Gb[0], Lm[0], Gb[1], Lm[1]];
export function wash(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 1, b = o.b ?? 1.2;
  for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { if (!T.a(x, y)) continue; const s = wrapS(T, x);
    T.px(x, y, at(LW, b + (x >= x1 - 2 ? 1.4 : 0) - (y < y0 + 2 ? 0.6 : 0) + (vnoise(s / 4, y / 30, sd + 2) > 0.72 ? 0.7 : 0))); }
  for (const [rx, ry, len, dye] of o.runs ?? []) drip(T, rx, Math.max(ry, y0), len - Math.max(0, y0 - ry), dye, sd); }
// a run of dye down a wall from a dripping skein: 3 px, then 2, then 1, wandering a px now and then, its middle a step lighter at the head, its tail wet stone
export function drip(T, rx, ry, len, dye, sd = 1) { const D = DYE[dye] ?? dye; let cx = rx; for (let j = 0; j < len; j++) { const yy = ry + j, q = j / len;
    if (j % 9 === 8) cx += H0(j, rx, sd) > 0.6 ? 1 : H0(j, rx, sd) < 0.3 ? -1 : 0; const cw = q < 0.35 ? 3 : q < 0.7 ? 2 : 1;
    for (let i = 0; i < cw; i++) if (T.a(cx + i, yy)) T.px(cx + i, yy, q > 0.85 ? lit(T.get(cx + i, yy), -1) : D[q < 0.3 && i === 1 ? 1 : 0]); } }
// a segmental brick arch opening (cx, yb, w wide, h to the crown): a ring of burnt headers (radial joints), the inside dark, returns the springing y
export function brickArch(T, cx, yb, w, h, o = {}) { const hw = w / 2, rise = o.rise ?? Math.round(w * 0.22), R = (hw * hw + rise * rise) / (2 * rise), cy = yb - h + R, spring = yb - h + rise, ring = 6;
  for (let y = yb - h - ring - 1; y < yb; y++) for (let x = Math.floor(cx - hw - ring); x < cx + hw + ring; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), inArc = y < spring;
    if (inArc) { if (d <= R) { if (Math.abs(dx) < hw) T.px(x, y, at(Dp, 0.2 + (y - (yb - h)) / h * 0.6)); } else if (d <= R + ring && Math.abs(dx) < hw + ring * 0.9) { const ang = Math.atan2(dx, -dy), k = Math.round(ang * R / 5.2), seam = Math.abs(ang * R / 5.2 - k) < 0.18; T.px(x, y, seam || d > R + ring - 1 ? Ls[2] : at(Hl, 1.6 + (k & 1 ? 0.7 : 0) + (dx > hw * 0.5 ? 0.6 : 0))); } }
    else if (Math.abs(dx) < hw) T.px(x, y, at(Dp, 0.3 + (y - (yb - h)) / h * 0.9 - (Math.abs(dx) > hw - 4 ? 0.3 : 0))); } return spring; }
// the dye works' boiler house front: Flemish brick, an arcade of segmental arches each holding a copper in its setting (o.bays [[cx, w, fire]]), a louvred
// clerestory band, an eave and a long ridge vent breathing steam, an optional door and a square stack behind
export function dyeHouse(T, o) { const { x0, w, yb } = o, x1 = x0 + w, h = o.h ?? 104, ah = o.ah ?? 66, sd = o.seed ?? 3;
  if (o.stack) stack(T, x0 + o.stack[0], yb - h + 8, o.stack[2] ?? 18, o.stack[1] + h - 8, { seed: sd + 1, band: 36 });
  brick(T, x0, yb - h, x1, yb, { ref: yb, seed: sd, soot: true }); for (let y = yb - h; y < yb; y++) { T.px(x0, y, Dp[1]); T.px(x1 - 1, y, lit(T.get(x1 - 1, y), 1)); }
  for (const [cx, bw, fire] of o.bays ?? []) { brickArch(T, x0 + cx, yb, bw, ah); boiler(T, x0 + cx, yb, bw - 14, 38, { fire, seed: sd + cx, pole: !fire }); }
  if (o.door) door(T, x0 + o.door[0], yb, { kind: o.door[1] ?? 'lintel', w: o.far ? 38 : 42, h: o.far ? 64 : 72 });
  const cy = yb - h + 8; for (let x = x0 + 8; x < x1 - 8; x += 26) { louvres(T, x, cy, Math.min(x + 18, x1 - 8), cy + 12, { pitch: 4, hides: 0, seed: x, b: 1.2 }); T.hline(x - 1, Math.min(x + 18, x1 - 8), cy + 12, Ls[3]); }
  if (o.splash) { const D = DYE[o.splash]; for (let y = yb - 46; y < yb - 30; y++) for (let x = x0; x < x1; x++) { const c = T.get(x, y); if (!WH.has(c) || WH.get(c)[0] !== Fs) continue; const n = vnoise(x / 3, y / 2.5, sd + 5); if (n > 0.66) T.px(x, y, D[n > 0.8 ? 1 : 0]); } }
  eave(T, x0 - 5, x1 + 5, yb - h - 5, 5); if (o.vent !== false) { const vw = Math.round(w * 0.55); louvres(T, x0 + (w - vw) / 2, yb - h - 19, x0 + (w + vw) / 2, yb - h - 5, { pitch: 4, hides: 0, b: 1.3 }); eave(T, x0 + (w - vw) / 2 - 4, x0 + (w + vw) / 2 + 4, yb - h - 24, 4);
    if (o.steam !== false) for (let k = 0; k < 3; k++) steam(T, x0 + (w - vw) / 2 + vw * (0.2 + k * 0.3), yb - h - 26, 34 + k * 8, { seed: sd + k, drift: 0.35, r0: 4, r1: 10, base: 3.1, R: St }); } }
// the Lantern Watch house: tarred black planking with oxblood corner boards and frames, an oxblood string rail with iron studs between storeys, the door frame
// (oak, oxblood lintel) with the great lantern on its crook over it, windows (o.wins [[dx, lit, storey]]), and a lantern tower on the roof (o.tower [dx, w, h])
export function watchHouse(T, o) { const { x0, w, yb } = o, x1 = x0 + w, g = o.g ?? 92, u = o.u ?? 84, top = yb - g - (u ? u + 6 : 0), sd = o.seed ?? 4;
  if (o.tower) { const [tx, tw, th] = o.tower, ta = x0 + tx, tb = ta + tw, ty = top - th, ly = ty + 5; tar(T, ta, ty, tb, top, { seed: sd + 3 }); for (const px of [ta, tb - 4]) { post(T, px, ty, px + 4, top, { R: Cp, b: 0.7 }); }
    T.rect(ta + 4, ly, tw - 8, 26, (x, y) => at(Dp, 0.3 + (y - ly) / 40)); post(T, ta + (tw >> 1) - 1, ly, ta + (tw >> 1) + 1, ly + 3, { R: Ir, b: 2 }); beam(T, ta - 2, ly + 26, tb + 2, ly + 30, { R: Cp, b: 0.8 }); for (let x = ta + 6; x < tb - 4; x += 5) T.vline(x, ly + 30, ly + 36, Ir[2]); beam(T, ta - 2, ly + 36, tb + 2, ly + 39, { R: Ir, b: 1.6 });
    const lc = ta + (tw >> 1); T.L.push((TT) => { for (let y = ly + 6; y < ly + 22; y++) for (let x = lc - 5; x < lc + 5; x++) TT.px(x, y, at(Wd, (y > ly + 14 ? 3 : 2.3) - (o.far ? 0.6 : 0))); TT.vline(lc, ly + 6, ly + 21, Cp[1]); TT.hline(lc - 6, lc + 5, ly + 5, Ir[2]); TT.hline(lc - 6, lc + 5, ly + 22, Ir[2]); TT.vline(lc, ly + 3, ly + 5, Ir[3]); });
    if (!o.far) T.flames.push([lc, ly + 14]); gable(T, ta - 4, tb + 4, ty, o.trise ?? 12, { fill: 'tar', R: Ir, finial: true }); }
  tar(T, x0, top, x1, yb, { seed: sd }); for (const px of [x0, x1 - 4]) post(T, px, top, px + 4, yb, { R: Cp, b: 0.5, seed: px });
  if (u) { beam(T, x0 - 2, yb - g - 6, x1 + 2, yb - g, { R: Cp, b: 0.7 }); studs(T, x0 + 4, x1 - 4, yb - g - 4, 9); }
  for (const [dx, lt, st] of o.wins ?? []) { const ty = st ? yb - g - 6 - u + 26 : yb - g + 26, cx = x0 + dx, ww = o.far ? 20 : 24, wh = o.far ? 28 : 32, wx = Math.round(cx - ww / 2);
    for (let y = ty - 3; y < ty + wh + 3; y++) for (let x = wx - 3; x < wx + ww + 3; x++) T.px(x, y, at(Cp, 0.45 + (x >= wx + ww ? 0.7 : 0) + (y < ty ? 0.4 : 0))); T.rect(wx, ty, ww, wh, (x, y) => at(Dp, 0.3 + (y - ty) / wh)); for (let x = wx + 3; x < wx + ww - 2; x += 5) T.vline(x, ty, ty + wh - 1, Ir[2]); if (lt) T.L.push((TT) => ember(TT, wx, ty, ww, wh, { dim: o.far ? 0.8 : 0.4 })); }
  if (o.door != null) { door(T, x0 + o.door, yb, { kind: 'oak', w: o.far ? 38 : 42, h: o.far ? 64 : 72, stoop: o.far ? undefined : { h: 4, d: 9 } }); if (!o.far) crookLantern(T, x0 + o.door + 26, yb - 92, { side: 1, reach: 18 }); }
  if (o.roof === 'gable') gable(T, x0 - 3, x1 + 3, top, o.rise ?? Math.round(w * 0.22), { fill: 'tar', R: Ir }); else eave(T, x0 - 6, x1 + 6, top - 6, 6, { R: Ir }); }
// a run of terrace retaining wall from y (its coping) down to yb, weep-holes every ~40 along a row near the foot, each with its dye run; dyes cycle
export function terrace(T, x0, x1, y, yb, o = {}) { rubble(T, x0, y + 5, x1, yb, { ref: yb, seed: o.seed ?? 7, base: o.base ?? 2.4 }); coping(T, x0, x1, y, 5, { base: o.cb ?? 3.1 });
  const dyes = o.dyes ?? ['madder', 'woad', 'weld', 'murrey']; let i = 0; for (let x = x0 + (o.wo ?? 14); x < x1 - 8; x += o.wstep ?? 38, i++) { const wy = y + 5 + Math.round((yb - y - 5) * (o.wq ?? 0.45)) + (i % 2) * 7; if (wy > yb - 10) continue; weep(T, x, wy, Math.min(yb - wy - 6, 16 + Math.floor(hash(i, x, 3) * 26)), DYE[dyes[i % dyes.length]], { seed: x }); } }

// ---- moon rim, outline and the object wrapper --------------------------------------------------------------------------------------------------------------------
export function rim(T, x0, y0, x1, y1) { for (let x = x0; x < x1; x++) for (let y = y0; y < y1; y++) { if (!T.a(x, y)) continue; if (!T.a(x, y - 1)) T.px(x, y, lit(T.get(x, y), 2)); else if (!T.a(x + 1, y)) T.px(x, y, lit(T.get(x, y), 1)); } }
// paint on a canvas, crop to the bounds, outline in the area's ink (earth 0), pad to at least 100 x 100 with the foot kept at the bottom centre
// o.cap: a luma (0..255) no painted px may pass before the lights are laid: anything brighter goes down the ramp a step at a time (a backdrop stays under Straker)
export const luma = (c) => 0.299 * (c & 255) + 0.587 * ((c >> 8) & 255) + 0.114 * ((c >> 16) & 255);
export function mk(W, H, fn, o = {}) { const T = new Cv(W, H); fn(T, W, H);
  if (o.cap) for (let i = 0; i < T.d.length; i++) { let c = T.d[i]; if (!(c >>> 24)) continue; for (let k = 0; k < 4 && luma(c) > o.cap; k++) { const n = lit(c, -1); if (n === c) break; c = n; } T.d[i] = c; }
  for (const l of T.L) l(T); const b = T.bounds(), c = T.crop(b.x - 1, b.y - 1, b.w + 2, b.h + 2); outline(c, Ea[0]);
  let f = T.flames.map(([x, y]) => [x - b.x + 1, y - b.y + 1]), out = c; const mw = Math.max(c.w, o.minW ?? 100), mh = Math.max(c.h, o.minH ?? 100);
  if (mw > c.w || mh > c.h) { out = new Img(mw, mh); const ox = (mw - c.w) >> 1, oy = mh - c.h; out.blit(c, ox, oy); f = f.map(([x, y]) => [x + ox, y + oy]); }
  out.doorList = T.doors.map((d) => ({ ...d, x0: d.x0 - b.x + 1, x1: d.x1 - b.x + 1, y0: d.y0 - b.y + 1 })); return f.length ? { img: out, flames: f } : out; }
