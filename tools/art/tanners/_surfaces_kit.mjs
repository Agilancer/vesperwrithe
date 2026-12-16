// Tanners' Steps surface kit: painting on a square torus (64 or 128), master ramps only (ENV, ZOMBIE, HERO), one light from the
// upper right (tops +, east faces +, feet and west faces -), hard bands, clusters never single pixels. The Steps are terraces of
// rubble and flags where everything is SOAKED, SCRAPED, STRETCHED, DYED or STAINED: dyes run DOWN from weep-holes and joints,
// liquor leaves LEVEL tide rings, lime and salt crust the tops. Dyes stay dull (madder, woad, weld) and keep the value of the
// stone they stain, so the light still reads through them.
import { Img, hash } from '../px.mjs';
import { ENV as E, ZOMBIE as Z, HERO as HP } from '../palette.mjs';
import { idx } from '../env.mjs';
export { Img, hash, idx, E, Z, HP };

// ---- ramps of the quarter
export const LS = E.lampstone, ST = E.stone, WD = E.wood, EA = E.earth, BK = E.bark, IR = E.iron, LM = E.limeH, DT = Z.dirt, DP = E.deep;
export const BN = Z.bone, FC = Z.fleshC, GM = Z.gambeson, LT = HP.leather, RB = Z.ragB, CP = E.carpet, CPP = E.carpetPool, GL = E.glass;
export const PO = E.pool, GD = E.gold, CU = HP.rust, VG = HP.verdigris, GR = E.grass, SK = E.sky, WA = E.water, HL = E.hall, MI = E.mist;
// the three dull dyes and spent tan liquor, four values each (darkest, dark, mid, lit) ordered by value so a soak keeps the light:
// madder (wine to dusky rose), woad (indigo to slate), weld (umber to khaki), liquor (bark brown)
export const MADDER = [CPP[0], CPP[1], CPP[2], CPP[3]],   /* madder is carpetPool: carpet is the blood ramp */ WOAD = [GL[0], PO[1], GL[1], PO[3]], WELD = [GD[0], RB[1], GD[1], RB[2]], LIQUOR = [EA[1], WD[1], WD[2], WD[3]];
export const MADDER_P = [CPP[0], CPP[1], CPP[2], CPP[3]];   // madder gone violet with alum, where a run meets a lime crust
// the same dyes long dried into the stone: duller and browner (an old stain under a fresh run)
export const MADDER_O = [EA[1], HL[2], HL[3], HL[4]], WOAD_O = [DP[1], PO[1], PO[2], PO[3]], WELD_O = [EA[2], RB[0], RB[1], RB[2]], LIQUOR_O = [EA[1], EA[2], WD[2], DT[3]];   // madder gone violet with alum, where a run meets a lime crust
// ---- the torus
export const wrap = (a, n) => ((Math.round(a) % n) + n) % n;
export const mkI = (S, R, t) => { const im = new Img(S, S); if (R) im.d.fill(idx(R, t)); return im; };
export const P = (im, x, y, c) => { const w = im.w; im.d[wrap(y, w) * w + wrap(x, w)] = c; };
export const G = (im, x, y) => im.d[wrap(y, im.w) * im.w + wrap(x, im.w)];
export const rect = (im, x, y, w, h, c) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) P(im, x + i, y + j, typeof c === 'function' ? c(i, j) : c); };
export function line(im, x0, y0, x1, y1, c) {
  x0 = Math.round(x0); y0 = Math.round(y0); x1 = Math.round(x1); y1 = Math.round(y1);
  const dx = Math.abs(x1 - x0), dy = -Math.abs(y1 - y0), sx = x0 < x1 ? 1 : -1, sy = y0 < y1 ? 1 : -1; let e = dx + dy;
  for (;;) { P(im, x0, y0, typeof c === 'function' ? c(x0, y0) : c); if (x0 === x1 && y0 === y1) break; const e2 = 2 * e; if (e2 >= dy) { e += dy; x0 += sx; } if (e2 <= dx) { e += dx; y0 += sy; } }
}
// shift a painted pixel along its own ramp (stays on the palette)
const RAMPS = [...Object.values(E), ...Object.values(HP), ...Object.values(Z)].filter(Array.isArray), MAP = new Map();
for (const R of RAMPS) R.forEach((c, i) => { if (!MAP.has(c)) MAP.set(c, [R, i]); });
export const lift = (im, x, y, d) => { const c = G(im, x, y), e = MAP.get(c); if (e) P(im, x, y, idx(e[0], e[1] + d)); };
export const lum = (c) => 0.3 * (c & 255) + 0.59 * ((c >> 8) & 255) + 0.11 * ((c >> 16) & 255);
// a dye or liquor soaked into whatever is there: the pixel keeps its value band, the hue becomes the dye's; bias darkens (-) or
// lightens (+) by whole steps (a wet core is one step darker than its fringe)
export function soak(im, x, y, D, bias = 0, cut = [30, 52, 80]) { const L = lum(G(im, x, y)); let k = 0; while (k < cut.length && L >= cut[k]) k++; k = Math.max(0, Math.min(D.length - 1, Math.round(k * (D.length - 1) / cut.length) + bias)); P(im, x, y, D[k]); }
// a list of whole widths that sum to exactly S; pat(k, q) or an array
export function fit(S, pat, seed = 1) {
  const out = []; let t = 0, k = 0;
  while (t < S) { let w = typeof pat === 'function' ? pat(k, hash(k, 3, seed)) : pat[k % pat.length]; k++; if (t + w > S) w = S - t; out.push(w); t += w; }
  if (out.length > 1 && out[out.length - 1] < 6) { const l = out.pop(); out[out.length - 1] += l; }
  return out;
}
// a smooth periodic field in about [-1, 1] over an S torus (whole-number frequencies): used only thresholded into steps
export function field(seed, S, n = 4, mf = 3) {
  const T = []; for (let k = 0; k < n; k++) { let fx = Math.round((hash(k, 1, seed) * 2 - 1) * mf), fy = Math.round((hash(k, 2, seed) * 2 - 1) * mf); if (!fx && !fy) fx = 1; T.push([fx, fy, hash(k, 3, seed) * 6.2832, 1 / (1 + 0.3 * (Math.abs(fx) + Math.abs(fy)))]); }
  const norm = T.reduce((s, t) => s + t[3], 0);
  return (x, y) => { let s = 0; for (const [fx, fy, ph, a] of T) s += a * Math.cos((6.2832 * (fx * x + fy * y)) / S + ph); return s / norm; };
}

// ---- cells: a map of stone (or board, or slab) ids over the torus, -1 for a joint; each cell is shaded as a block lit from the
// upper right by looking at its own edges, so any shape (rubble, a crescent of bark, a skein) gets the same light.
export const cellMap = (S) => { const M = new Int32Array(S * S).fill(-1); M.S = S; return M; };
export const cid = (M, x, y) => M[wrap(y, M.S) * M.S + wrap(x, M.S)];
export const cset = (M, x, y, k) => { M[wrap(y, M.S) * M.S + wrap(x, M.S)] = k; };
// look(k) -> { R, t, f?(x, y, ex) } ; o.J [ramp, tone] for the joints (or o.joint(x, y) -> colour); o.hi, o.hi2, o.lo, o.e, o.w
export function paintCells(im, M, look, o = {}) {
  const S = im.w, hi = o.hi ?? 1.4, hi2 = o.hi2 ?? 0.45, lo = o.lo ?? 1.1, e = o.e ?? 0.8, w = o.w ?? 0.45;
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    const k = cid(M, x, y);
    if (k < 0) { if (o.joint) { const c = o.joint(x, y); if (c) P(im, x, y, c); } else if (o.J) P(im, x, y, idx(o.J[0], o.J[1] + (cid(M, x, y - 1) >= 0 ? -0.4 : 0))); continue; }
    const L = look(k); if (!L) continue;
    const up = cid(M, x, y - 1) !== k, up2 = !up && cid(M, x, y - 2) !== k, dn = cid(M, x, y + 1) !== k, dn2 = !dn && cid(M, x, y + 2) !== k, rt = cid(M, x + 1, y) !== k, lf = cid(M, x - 1, y) !== k;
    let v = L.t; if (up) v += hi; else if (up2) v += hi2; else if (dn) v -= lo; else if (dn2) v -= o.lo2 ?? 0; if (rt && !up) v += e; else if (lf && !up && !dn) v -= w;
    if (L.f) v += L.f(x, y, { up, dn, rt, lf }) || 0;
    P(im, x, y, idx(L.R, v));
  }
}
// coursed rubble: courses of the given heights (summing to S), stones of widths from o.w. A stone sits on its bed and is often a
// little lower than its course (the gap over it is mortar, or a thin pinning stone); its corners are rounded by 1..2 px and its top
// wanders a pixel; a narrow stone in a deep course is sometimes two stacked. o.y0 starts the first course (it wraps).
// Returns { M, stones: [{ k, x, y, w, h }] } (boxes; x may be negative: it wraps).
export function rubbleMap(S, o) {
  const M = cellMap(S), stones = [], sd = o.seed ?? 1, gap = o.gap ?? 1; let y = o.y0 ?? 0, k = 0;
  const put = (sx, sy, sw, sh, kk, rr) => {
    const seg = 3 + Math.floor(hash(kk, 9, sd) * 4);
    for (let i = 0; i < sw; i++) {
      const s = Math.floor(i / seg), t0 = hash(s, kk, sd + 11) < (o.wob ?? 0.3) ? 1 : 0;
      const ce = Math.min(i, sw - 1 - i), cr = ce < rr ? rr - ce : 0;                  // the rounded corner: cr rows off the top and foot
      for (let j = t0 + cr; j < sh - Math.max(0, cr - (o.flatFoot ? rr : 0)); j++) cset(M, sx + i, sy + j, kk);
    }
    stones.push({ k: kk, x: sx, y: sy, w: sw, h: sh });
  };
  o.hs.forEach((h, r) => {
    const ws = fit(S, typeof o.w === 'function' ? (n, q) => o.w(n, q, r) : o.w, sd + r * 17); let x = -Math.floor(hash(r, 5, sd) * ws[0]);
    ws.forEach((ww, n) => {
      const q = hash(n, r, sd + 3), sw = ww - gap, rr = (o.round ?? 1) + (hash(n, r, sd + 6) < (o.round2 ?? 0.35) ? 1 : 0), full = h - gap;
      if (o.pin && h >= 11 && ww < (o.pinW ?? 20) && q < o.pin) {                       // two stacked stones
        const a = Math.floor(full / 2) + (hash(n, r, sd + 4) < 0.5 ? -1 : 1); put(x, y, sw, a, k++, Math.min(rr, 1)); put(x, y + a + gap, sw, full - a - gap, k++, Math.min(rr, 1));
      } else {
        const drop = hash(n, r, sd + 7) < (o.drop ?? 0.4) ? 1 + Math.floor(hash(n, r, sd + 8) * 3) : 0;
        put(x, y + drop, sw, full - drop, k++, rr);
        if (drop >= 3 && sw > 8) { const pw = Math.min(sw - 4, 5 + Math.floor(hash(n, r, sd + 9) * 8)); put(x + 2 + Math.floor(hash(n, r, sd + 10) * (sw - pw - 2)), y, pw, drop - 1, k++, 0); }   // a thin pinning stone in the gap
      }
      x += ww;
    });
    y += h;
  });
  return { M, stones };
}
// a cluster on a face: pits (dark) and chips (light), 2..4 px groups, never a single pixel
export function pit(im, x, y, d = -1, shape = 0) {
  const S = [[[0, 0], [1, 0], [0, 1]], [[0, 0], [1, 0], [1, 1], [2, 1]], [[0, 0], [1, 0], [2, 0], [1, 1]], [[0, 0], [0, 1], [1, 1]]][shape % 4];
  for (const [i, j] of S) lift(im, x + i, y + j, d);
}
// a run of dye from (x, y0) DOWN over len rows: a sheet w0 wide that narrows, its wet core a step darker than its fringe; it
// meanders gently, collects along the foot of every stone it crosses (M: the cell map), and ends in two or three fingers.
export function dyeRun(im, x, y0, len, w0, D, o = {}) {
  const sd = o.seed ?? (x * 7 + y0), M = o.M, fl = Math.round(len * (o.split ?? 0.62));
  const fingers = [[-1, 1], [1, 0.75 + hash(sd, 1, 9) * 0.2], [w0 > 4 ? 3 : 2, 0.45 + hash(sd, 2, 9) * 0.25]];
  for (let j = 0; j < len; j++) {
    const y = y0 + j, f = j / len, cx = x + Math.round(Math.sin(j * 0.09 + sd) * 1.4 + (j > len * 0.4 ? Math.sin(sd * 2.1) * 1.2 : 0));
    if (j < fl) {
      const jl = hash(j >> 1, sd, 21) < 0.3 ? 1 : 0, jr = hash(j >> 1, sd, 22) < 0.3 ? 1 : 0;
      const w = Math.max(2, Math.round(w0 * (1 - f * 0.45)) - jl - jr), l = cx - (Math.round(w0 * (1 - f * 0.45)) >> 1) + jl;
      for (let i = 0; i < w; i++) { const X = l + i, core = i > 0 && i < w - 1 && w > 2;
        const foot = M && cid(M, X, y) >= 0 && cid(M, X, y + 1) !== cid(M, X, y);
        soak(im, X, y, D, (o.bias ?? 0) - (core ? 1 : 0) - (foot ? 1 : 0)); }
      if (M && cid(M, cx, y) >= 0 && cid(M, cx, y + 1) !== cid(M, cx, y)) { soak(im, l - 1, y, D, -1); soak(im, l + w, y, D, -1); }   // it gathers along the stone's foot
    } else { const ft = (j - fl) / Math.max(1, len - fl); for (const [dx, reach] of fingers) { if (ft > reach) continue; soak(im, cx + dx, y, D, (o.bias ?? 0) - 1); if (ft < reach * 0.6) soak(im, cx + dx + 1, y, D, o.bias ?? 0); } }
  }
}
// a soft blot (an irregular ellipse whose rim wobbles): calls f(x, y, e) for each pixel inside (e = 0 at the heart .. 1 at the rim)
export function blot(cx, cy, rx, ry, seed, f, wob = 0.18) {
  for (let y = -ry - 3; y <= ry + 3; y++) for (let x = -rx - 3; x <= rx + 3; x++) { const dx = x / rx, dy = y / ry, a = Math.atan2(dy, dx), e = Math.hypot(dx, dy) * (1 + wob * Math.sin(a * 3 + seed) + wob * 0.6 * Math.sin(a * 5 + seed * 2.3)); if (e < 1) f(cx + x, cy + y, e, x, y); }
}
// a bevelled block lit from the upper right
export function box(im, x, y, w, h, R, b, o = {}) {
  const hi = o.hi ?? 1, lo = o.lo ?? 1, e = o.e ?? 0.7, wt = o.w ?? 0.4;
  rect(im, x, y, w, h, (i, j) => { let t = b; if (j === 0) t += hi; else if (j === h - 1) t -= lo; if (i === w - 1 && j > 0) t += e; else if (i === 0 && j > 0 && j < h - 1) t -= wt; if (o.t) t += o.t(i, j) || 0; return idx(R, t); });
}
// an iron stud or nail head, 2 x 2, lit upper right
export function stud(im, x, y, R = IR, b = 3) { P(im, x, y, idx(R, b)); P(im, x + 1, y, idx(R, b + 1.3)); P(im, x, y + 1, idx(R, b - 1.4)); P(im, x + 1, y + 1, idx(R, b - 0.6)); }
// a horizontal pole or rail of round section, h rows: lit top, dark under, a highlight stripe one row down
export function pole(im, x, y, w, h, R, b, o = {}) { const bands = h <= 3 ? [1.2, 0, -1.2] : h === 4 ? [1.4, 0.6, -0.3, -1.3] : [1.4, 0.8, 0, -0.5, -1.4].concat(Array(Math.max(0, h - 5)).fill(-1.4)); rect(im, x, y, w, h, (i, j) => idx(R, b + bands[Math.min(j, bands.length - 1)] + (o.t ? o.t(i, j) || 0 : 0))); }
// a twisted hank of yarn (a skein) hung over a pole at (x, y): w wide, len long, the twist as diagonal bands in three tones, a
// rounded fold at the foot, lit on its east side. D = [dark, mid, lit, (rim)] colours. Returns nothing; paints on the torus.
export function skein(im, x, y, w, len, D, o = {}) {
  const tw = o.twist ?? 5, sd = o.seed ?? x + y * 3, flip = o.flip ? -1 : 1;
  for (let j = 0; j < len; j++) {
    const f = j / len, foot = j >= len - 3, half = w / 2;
    let hw = half; if (j < 2) hw = half - (j === 0 ? 1.5 : 0.5); if (foot) hw = half - (j - (len - 3) + 1) * (w > 6 ? 1 : 0.8);
    const sway = o.sway ? Math.round(Math.sin(f * 3.1 + sd) * o.sway * f) : 0;
    for (let i = 0; i < w; i++) {
      const dxc = i - (w - 1) / 2; if (Math.abs(dxc) > hw) continue;
      const band = (((i * flip + j) % tw) + tw) % tw, east = dxc > hw - 1.2, west = dxc < -hw + 1.2;
      let k = band === 0 ? 0 : band < tw - 2 ? 1 : 2; if (east) k = Math.min(2, k + 1); if (west) k = Math.max(0, k - 1); if (foot && j === len - 1) k = 0;
      if (j === 0) k = 0;
      P(im, x + i + sway, y + j, D[k]);
    }
  }
  if (o.tie) { const ty = y + Math.round(len * 0.62); for (let i = 1; i < w - 1; i++) P(im, x + i, ty, o.tie[i === w - 2 ? 1 : 0]); }
}
// The texture repeats, so where it is cut is free: roll the picture so the seams fall where the neighbours already agree.
// axes 'xy' for walls and ceilings; 'x' for floors (their row 0 is the walking line and must stay row 0).
const dd = (a, b) => Math.abs((a & 255) - (b & 255)) + Math.abs(((a >> 8) & 255) - ((b >> 8) & 255)) + Math.abs(((a >> 16) & 255) - ((b >> 16) & 255));
export function settle(im, axes = 'xy') {
  const S = im.w, col = (x0, x1) => { let s = 0; for (let y = 0; y < S; y++) s += dd(im.d[y * S + wrap(x0, S)], im.d[y * S + wrap(x1, S)]); return s; };
  const row = (y0, y1) => { let s = 0; for (let x = 0; x < S; x++) s += dd(im.d[wrap(y0, S) * S + x], im.d[wrap(y1, S) * S + x]); return s; };
  let rx = 0, ry = 0, bx = col(S - 1, 0), by = row(S - 1, 0);
  for (let s = 1; s < S; s++) { if (axes.includes('x')) { const c = col(s - 1, s); if (c < bx * 0.7) { bx = c; rx = s; } } if (axes.includes('y')) { const r = row(s - 1, s); if (r < by * 0.7) { by = r; ry = s; } } }
  if (!rx && !ry) return im;
  const out = new Img(S, S); for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) out.d[y * S + x] = im.d[wrap(y + ry, S) * S + wrap(x + rx, S)];
  return out;
}

// ---- the quarter's own marks
// a weep-hole: the end of a fired-clay drain pipe built through the wall, seen end-on: a clay ring lit on its upper right, the bore
// black, a dark bed of mortar round it. Returns the y of the ring's lip, where its run spills from.
export function weep(im, x, y, r = 3.6) {
  for (let j = -6; j <= 6; j++) for (let i = -6; i <= 6; i++) { const d = Math.hypot(i + 0.5, j + 0.5) - 0.5;
    if (d > r + 1.2) continue;
    if (d > r) { P(im, x + i, y + j, idx(EA, 1)); continue; }
    if (d > r - 1.7) { const l = ((i + 0.5) - (j + 0.5)) / (r * 1.4); P(im, x + i, y + j, idx(DT, 2.6 + (l > 0.35 ? 1.2 : l > -0.2 ? 0.4 : -0.8))); }
    else P(im, x + i, y + j, idx(EA, j > 0 && i > 0 ? 0.6 : 0)); }
  return y + Math.round(r);
}
// lime bloom: a pale crust in 2..3 px clusters along a lip
export function bloom(im, x, y, w, seed) { for (let i = 0; i < w; i += 2) { const q = hash(i, seed, 41); if (q < 0.4) continue; P(im, x + i, y, idx(BN, 1 + (q > 0.85 ? 0.6 : 0))); P(im, x + i + 1, y, idx(BN, 0.6)); if (q > 0.7) P(im, x + i + 1, y + 1, idx(BN, 0.4)); } }
// an old, broad stain under a hole: on every stone in its path it has dyed the lower part of the face (where the dye gathered
// before it dripped on), so the stain reads as stone after stone, each with a coloured foot; the lit lips stay the stone's own
export function oldStain(im, M, x, y0, len, w, D) {
  for (let j = 0; j < len; j++) { const f = j / len, ww = Math.round(w * (1 - f * 0.4)) + (hash(j >> 2, x, 5) < 0.3 ? 1 : 0), cx = x + Math.round(Math.sin(j * 0.07 + x) * 1.5);
    if (f > 0.8 && hash(j >> 1, x, 6) < (f - 0.8) * 5) continue;
    for (let i = -(ww >> 1); i < ww - (ww >> 1); i++) { const X = cx + i, Y = y0 + j, k = cid(M, X, Y); if (k < 0) continue;
      let up = 0; while (up < 16 && cid(M, X, Y - up - 1) === k) up++; let dn = 0; while (dn < 16 && cid(M, X, Y + dn + 1) === k) dn++;
      const edge = Math.abs(i) >= (ww >> 1) - 1;
      if (up >= 1 && dn <= (edge ? 3 : 6 + ((k * 3) % 4))) soak(im, X, Y, D, dn === 0 ? -1 : 0); } }
}

// A floor's row 0 is the walking line. Its picture repeats under itself when the ground is deep, so the row above row 0 (the
// bottom row) is painted as the walking line's own upper arris: the repeat then reads as one more course top, never a seam.
export function topArris(im, d = 0) { const S = im.w; for (let x = 0; x < S; x++) { P(im, x, S - 1, G(im, x, 0)); lift(im, x, S - 1, d); } return im; }
// roll a floor left-right only (row 0 stays the walking line)
export const settleX = (im) => settle(im, 'x');
