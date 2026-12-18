// The Ossuary Catacombs parallax kit: strips of 512 that wrap left-right (every Cv write wraps, every texture is keyed on x modulo 512). UNDERGROUND: there is no sky
// and no moon disc. The far layers are DEEPER GALLERIES: what lies farther is darker and cooler (fogged toward the catacomb's own dark, snapping to master colours),
// and the only moonlight is the thin cold shafts dropping from the lucernaria (`shaft`, always under the shaft's mouth in the vault). The galleries are painted with the
// bgobj kit's own builders (one landmark, one design: the arcosolium, the loculus, the chandelier, the arms in bone, the bell-cote, the ossuary are the same in both).
// Opaque strips fill the whole band (vault at the top, floor at the foot: usable as r.par far layers and r.bands back walls). Silhouettes are wrapping masks in three
// depth values (the FAR one nearest the dust-lit dark) with a cold rim on tops and right edges, an opaque foot and alpha above, for laying over a farther strip.
// Far doorways and gallery mouths stay near life size (60..80 tall, never under 56); far lamps are a dim wick, never a glow.
import * as K from './_bgobj_kit.mjs';
import { mix, bayer } from '../px.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, hash, hx, pn, L, Dp, St, Lp, Lm, Hl, Mo, Mi, Wd, Ir, Bz, Fl, Cp, Fs, Mb, Wt, Po, Ea, Fc, Dt, Bn, Gb, Rb, Ru, Bt, TU, BN, PL, TL, OS, W } = K;
export const R = (a, b) => Array.from({ length: b - a }, (_, i) => a + i);

// ---- depth: fog a painted layer toward the catacomb dark, snapping to master colours (warm tufa keeps its family, bone its plum, stone its blue) ---------------------
const SET = []; for (const Rr of [Dp, St, Lp, Hl, Dt, Fc, Ea, TU, BN, PL.slice(0, 4), OS, Mb.slice(0, 5), Wd.slice(0, 4), Ir.slice(0, 4), Mi, Ru.slice(0, 3), Fs.slice(0, 4), Bt.slice(0, 4), Rb, Wt, Po.slice(0, 5)]) for (const c of Rr) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); export const nearest = (c) => { let r = NN.get(c); if (r) return r; const R0 = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R0) ** 2 + (b - G) ** 2 + (d - B) ** 2; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export const DARK = Dp[1], DUST = Hl[1];
export function fog(B, t, tone = DARK) { const cache = new Map(); for (let i = 0; i < B.d.length; i++) { const c = B.d[i]; if (!(c >>> 24)) continue; const w = K.lit(c, 0); let r = cache.get(c); if (r === undefined) { r = isFlame(c) ? c : nearest(mix(c, tone, t) | 0xff000000); cache.set(c, r); } B.d[i] = r; } }
const FL = new Set(Fl); const isFlame = (c) => FL.has(c);
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// an opaque strip: ctx.layer(t, fn) paints fn(B, H) on a clear wrapping layer, fogs it by t toward the dark and lays it over what is there (B.L lights after the fog)
export const room = (H, fn, o = {}) => () => { const T = new Cv(W, H, true); T.rect(0, 0, W, H, o.bg ?? Dp[0]);
  const ctx = { H, T, layer(t, f) { const B = new Cv(W, H, true); f(B, H); if (t > 0) fog(B, t, o.tone ?? DARK); comp(T, B); for (const l of B.L) l(T); return B; } };
  fn(ctx, H, T); if (o.foot !== false) foot(T, o.ft ?? 4); return T; };
// the floor line at the strip's foot: a step darker, worn
export function foot(T, n = 4) { for (let y = T.h - n; y < T.h; y++) for (let x = 0; x < W; x++) { const c = T.get(x, y); if (c >>> 24 && hx(x >> 2, y, 3) < 0.45 + (y - (T.h - n)) / n) T.px(x, y, K.lit(c, -1)); } }
// a gallery floor band (yTop..H): trodden tufa grit, the lit top edge where the shaft light or the lamps fall, a foot-worn channel
export function floor(T, yTop, H, o = {}) { const b = o.b ?? 3; for (let y = yTop; y < H; y++) for (let x = 0; x < W; x++) { const d = y - yTop; let t = d === 0 ? b + 1 : d === 1 ? b : b - 1 - (d > 4 ? 0.6 : 0); if (d > 1 && pn(x, y, 16, 4, 61) > 0.66) t += 0.6; if (d > 1 && hx(x >> 1, y >> 1, 62) > 0.92) t -= 1; T.px(x, y, at(TU, t)); } }
// the vault at the top (0..yb): the tufa soffit seen from below, its lower edge a soft arris; o.luc: lucernaria mouths [[cx, w]] cut up through it
export function vaultBand(T, yb, o = {}) { const b = o.b ?? 2; K.tufa(T, 0, 0, W, yb, { b, seed: o.seed ?? 71, ref: yb, picks: 0.6 }); for (let x = 0; x < W; x++) { T.px(x, yb - 1, at(TU, b - 1)); T.px(x, yb, at(TU, b - 2)); }
  for (const [cx, w] of o.luc || []) K.lucMouth(T, cx, 0, yb, w); }
// a gallery seen deep through a mouth: the far wall at depth (dimmer, finer), its loculi, the floor, maybe a farther mouth; painted on the mouth's own canvas
export const deepGallery = (o = {}) => (B, w, h) => { const b = o.b ?? 1.6; K.tufa(B, 0, 0, w, h, { b, seed: o.seed ?? 5, picks: 0.6, ref: h });
  if (o.loc !== false) K.loculi(B, 2, w - 2, Math.round(h * 0.18), h - 14, { h: 12, gap: 4, wmin: 28, wmax: 40, sep: 5, child: 0, b, v: -1.5, seed: o.seed ?? 5 });
  if (o.far) K.mouth(B, w / 2 + (o.farX ?? 0), h - 4, Math.round(w * 0.42), Math.round(h * 0.6), { b: b - 0.6, kind: o.farKind ?? 'round' });
  for (let x = 0; x < w; x++) { B.px(x, h - 4, at(TU, b)); for (let y = h - 3; y < h; y++) B.px(x, y, at(TU, b - 1)); }
  fog(B, o.fog ?? 0.4); };

// ---- silhouettes: a wrapping mask coloured in one pass; values 1 middle, 2 far, 3 near, 4 a hollow (sockets, niches: darker than the mass), a cold rim on tops and
// right edges against anything farther; `lights` are painted after (a dim wick); `shafts` are laid over the alpha as cold haze in thin bands
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); this.lights = []; }
  set(x, y, v = 1) { x = ((Math.floor(x) % W) + W) % W; y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = ((Math.floor(x) % W) + W) % W; return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  // an arch opening cut back out of a mass: the hole set to `v` (0 = alpha), round head
  arch(cx, ys, hw, yb, v = 0) { for (let y = Math.floor(ys - hw); y < yb; y++) for (let x = Math.floor(cx - hw); x <= Math.ceil(cx + hw); x++) { const dx = Math.abs(x + 0.5 - cx); if (dx > hw) continue; if (y < ys && dx * dx + (ys - y - 0.5) ** 2 > hw * hw) continue; this.set(x, y, v); } }
  // a rough rock line from the foot up to base - amp * noise (a talus, a rubble bank)
  ridge(base, amp, v = 1, sd = 1, sc = 64) { for (let x = 0; x < W; x++) { const top = Math.round(base - amp * pn(x, 0, sc, 1, sd) - amp * 0.4 * pn(x, 0, 16, 1, sd + 1)); for (let y = top; y < this.h; y++) this.set(x, y, v); } }
  // o.rock: each mass painted as ROCK (three lit values: the mass, a LIT FACE 2..4 px in from every upper or right-hand edge (the light is up to the right), the cold
  // rim on the edge itself; and the BEDS of the tuff, broken wavy lines of uneven spacing running through it, a step darker; on a lit face a bed is a notch)
  paint(T, o = {}) { const B = { 1: o.base ?? Dt[1], 2: o.base2 ?? Lp[2], 3: o.base3 ?? Dp[1], 4: o.hollow ?? Dp[0] }, RT = { 1: o.rimT ?? St[3], 2: o.rimT2 ?? Fc[1], 3: o.rimT3 ?? St[2], 4: Dp[0] }, RR = { 1: o.rimR ?? Hl[3], 2: o.rimR2 ?? Lp[3], 3: o.rimR3 ?? Dt[1], 4: Dp[0] }, rank = { 0: -1, 2: 0, 1: 1, 3: 2, 4: 3 };
    const rock = o.rock, LF = { 1: o.lit1 ?? Dt[2], 2: o.lit2 ?? Lp[3], 3: o.lit3 ?? Dp[2] }, BD = { 1: o.bed1 ?? Dt[0], 2: o.bed2 ?? Lp[1], 3: o.bed3 ?? Dp[0] }, sd = o.seed ?? 3, noBed = o.noBed ?? {};
    const inH = o.inHollow ?? {}, out = (x, y, v) => { const u = this.get(x, y); return u === 4 ? !!inH[v] : rank[u] < rank[v]; };
    const beds = new Uint8Array(this.h + 8); for (let y = 3, k = 0; y < this.h + 8; k++) { beds[y] = 1; y += 9 + Math.floor(hash(k, 7, sd) * 14); }
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; let c = B[v];
      if (v !== 4) { if (out(x, y - 1, v)) c = RT[v]; else if (out(x + 1, y, v)) c = RR[v];
        else if (rock) { const fw = 2 + Math.floor(pn(x, y, 64, 9, sd + 3) * 3); let face = false; for (let k = 2; k <= fw && !face; k++) if (out(x + k, y, v)) face = k < fw || bayer(x, y) < 0.5;
          if (!face && (out(x, y - 2, v) || (out(x, y - 3, v) && bayer(x, y) < 0.5))) face = true;
          const off = Math.round(2 * pn(x, 0, 64, 1, sd) + pn(x, 0, 16, 1, sd + 1)), yy = y - off, bed = !noBed[v] && yy >= 0 && beds[yy] && pn(x, yy, 32, 1, sd + 2) > 0.4;
          c = bed ? (face ? B[v] : BD[v]) : face ? LF[v] : B[v]; } }
      T.px(x, y, c); } }
}
export const silStrip = (H, fn, o = {}) => () => { const T = new Cv(W, H, true), S = new Sil(H), post = fn(S, T, H); S.paint(T, o); for (const l of S.lights) l(T); if (typeof post === 'function') post(T, H, S); return T; };
// a shaft of moonlight over ALPHA (a silhouette strip): never a solid bar. A lit DITHER (ordered, cold) that thins from the mouth toward the floor, a little denser
// along its core; where it crosses rock the rock is lifted a step in the same dither instead; a few 2 px motes. Falls toward the lower left from (xm, ym).
export function airShaft(T, xm, ym, yEnd, w, o = {}) { const sl = o.slant ?? 0.22, sd = o.seed ?? 4, len = Math.max(1, yEnd - ym), d0 = o.d0 ?? 0.56;
  for (let y = ym; y < yEnd; y++) { const q = (y - ym) / len, cx = xm - (y - ym) * sl, hw = w / 2 * (1 + q * 0.35), dens = d0 * Math.pow(1 - q, 1.4) + 0.04 * (1 - q);
    for (let x = Math.floor(cx - hw - 1); x <= cx + hw + 1; x++) { const dx = x + 0.5 - cx, e = Math.abs(dx) / hw; if (e > 1) continue; const core = Math.abs(dx - hw * 0.15) < hw * 0.35, d = dens * (core ? 1.25 : 1) * (1 - e * e * 0.6);
      if (bayer(x, y) >= d) continue; const c = T.get(x, y);
      if (c >>> 24) { if (!FL.has(c)) T.px(x, y, K.lit(c, 1)); } else T.px(x, y, core && d > 0.22 ? Mi[1] : Mi[0]); } }
  for (let i = 0; i < (o.motes ?? 5); i++) { const y = ym + 8 + Math.floor(hash(i, 1, sd) * len * 0.7), xx = Math.round(xm - (y - ym) * sl + (hash(i, 2, sd) - 0.5) * w * 0.7); if (T.a(xx, y)) continue; T.px(xx, y, Mi[2]); T.px(xx + 1, y, Mi[1]); } }
// a skull pyramid as a mask: rows of skull outlines (7 wide) stepping in, each skull's sockets left as a hollow
export function silSkulls(S, cx, yb, n0, o = {}) { const v = o.v ?? 1, rows = o.rows ?? n0; for (let r = 0; r < rows; r++) { const n = n0 - r; if (n <= 0) break; const y = yb - (r + 1) * 6, x0 = Math.round(cx - n * 4);
  for (let i = 0; i < n; i++) { const x = x0 + i * 8; S.rect(x + 1, y, x + 6, y + 1, v); S.rect(x, y + 1, x + 7, y + 5, v); S.rect(x + 2, y + 5, x + 5, y + 6, v); S.set(x + 1, y + 2, 4); S.set(x + 2, y + 2, 4); S.set(x + 4, y + 2, 4); S.set(x + 5, y + 2, 4); S.set(x + 1, y + 3, 4); S.set(x + 4, y + 3, 4); } } }

// =================================================================================================================================================================
// EACH GALLERY ITS OWN WALL: eight constructions (the long gallery's pick-tooled tufa, the crossing's laced masonry, the stair's bedded tuff, the corridor's drafted ashlar,
// the chapel's limewash, the shored gallery's poling boards, the fall's fractured face, the flooded gallery's tide-marked rock), each in its own master colours, in three
// VALUE TIERS so a far strip never merges with the near band behind the play: FAR (mean <= 35, p90 <= 50) the collapsed and the flooded galleries; MIDDLE (40..46) the
// long gallery, the crossing and the stair; NEAR BAND (50..58) the lamp corridor, the pilgrims' chapel and the shored gallery.
// =================================================================================================================================================================
const { Vg, Ch } = K;
export const RLC = [Dt[0], Ea[2], Ea[3], Ea[4], Ea[5], Lp[4], Lp[5], Lp[6]];          // the corridor's ASHLAR (near)        16 28 40 55 76 97 129 164
export const RCR = [Dt[0], Dt[1], Bz[2], Dt[2], Dt[3], Dt[4], Lp[5], Lp[6]];          // the crossing's TUFELLI (middle)     16 31 49 48 72 102 129 164
export const RBK = [Fs[0], Fs[1], Fs[2], Ru[1], Fs[3], Ru[2], Fs[5], Fs[6]];          // its BRICK lacing                    13 24 39 55 58 89 113 147
export const RST = [Dt[0], Lp[1], Gb[0], Lp[2], Rb[1], Rb[2], Gb[1], Lp[5]];          // the stair's BEDDED TUFF (middle)    16 28 46 44 49 76 84 129
export const RPL = [Dt[1], Ea[3], Ch[0], Gb[1], Lm[1], Gb[2]];                        // the chapel's LIMEWASH (near)        31 40 69 84 106 130
export const RTB = [Wd[0], Wd[1], Wd[2], Wd[3], Wd[4], Wd[5], Lp[5], Lp[6]];          // the shored gallery's BOARDS (near) 16 29 46 69 100 138
export const RCO = [Dt[0], Lp[1], Dt[1], Lp[2], Dt[2], Fc[1], Lp[3], Lp[4]];          // the fall's FRACTURED FACE (far)     16 28 31 44 48 55 68 97
export const RFL = [Dp[0], Dp[1], Rb[0], Bz[1], Lp[2], Rb[1], Lm[0], Lm[1]];          // the flooded gallery's wet ROCK (far) 10 17 27 30 44 49 62 106
// a gallery's vault band and floor in its own ramp (vaultBand / floor take o.R)
export function vaultOf(T, yb, R, o = {}) { const b = o.b ?? 2; K.tufa(T, 0, 0, W, yb, { b, seed: o.seed ?? 71, ref: yb, picks: o.picks ?? 0.6, R }); for (let x = 0; x < W; x++) { T.px(x, yb - 1, at(R, b - 1)); T.px(x, yb, at(R, b - 2)); } }
export function floorOf(T, yTop, H, R, o = {}) { const b = o.b ?? 3, sd = o.seed ?? 61; for (let y = yTop; y < H; y++) for (let x = 0; x < W; x++) { const d = y - yTop; let t = d === 0 ? b + 1 : d === 1 ? b : b - 1 - (d > 4 ? 0.6 : 0); if (d > 1 && pn(x, y, 16, 4, sd) > 0.66) t += 0.6; if (d > 1 && hx(x >> 1, y >> 1, sd + 1) > 0.92) t -= 1; T.px(x, y, at(R, t)); } }

// ---- DRAFTED ASHLAR (the lamp corridor's revetment): courses 16..22 tall counted up from ref, blocks 34..68 long, each with a 2 px dressed margin (top lit, right a
// step up, left and foot a step down) round a pick-dressed boss; 1 px joints; a second batch of stone in some blocks; a few corners spalled off; damp at the foot
export function ashlar(B, x0, y0, x1, y1, o = {}) { const R = o.R ?? RLC, b = o.b ?? 3, sd = o.seed ?? 1, ref = o.ref ?? y1, hs = o.hs ?? [18, 22, 16, 20, 18], alt = o.alt ?? [0, 0, Hl[3]];
  const M = (x, y) => y >= y0 && y < y1 && (!o.mask || o.mask(x, y));
  for (let r = 0, yb = ref; yb > y0; r++) { const ch = hs[r % hs.length], yt = yb - ch; let x = Math.floor(hash(r, 1, sd) * 48); const end = x + W; let i = 0;
    while (x < end) { let l = 34 + Math.floor(hash(i, r, sd + 1) * 34); if (end - (x + l) < 28) l = end - x;
      const batch = hash(i, r, sd + 2) > 0.7, spall = hash(i, r, sd + 3) > 0.86 ? (hash(i, r, sd + 4) > 0.5 ? 1 : -1) : 0, sv = (hash(i, r, sd + 5) - 0.5) * 0.5;
      for (let j = 0; j < ch; j++) for (let k = 0; k < l; k++) { const X = x + k, Y = yt + j; if (!M(X, Y)) continue; let c;
        if (k === l - 1 || j === ch - 1) c = at(R, 2 - (hx(X >> 2, Y, sd + 6) > 0.75 ? 1 : 0));
        else { let t = b + sv; if (j < 2) t += j === 0 ? 1 : 0.4; else if (j >= ch - 3) t -= 0.45; else if (k >= l - 3) t += 0.6; else if (k < 2) t -= 0.45;
          else { const p = pn(X, Y, 8, 4, sd + 7); t += p > 0.72 ? 0.6 : p < 0.22 ? -0.6 : 0; if (hx((X >> 1) + j * 3, Y >> 1, sd + 8) > 0.9) t -= 0.8; }
          const cr = spall > 0 ? (l - 1 - k) + j : k + (ch - 1 - j); if (spall && cr < 6) t = cr === 5 ? t + 0.8 : b - 1.4;
          if (Y > ref - 12 + 4 * pn(X, 0, 16, 1, sd + 9)) t -= 0.8; c = batch && Math.abs(t - b - sv) < 0.4 ? alt[2] : at(R, t); }
        B.px(X, Y, c); }
      x += l; i++; }
    yb = yt; } }
// ---- OPUS LISTATUM (the crossing's masonry, built where the tufa was weak): two or three courses of small squared tufa blocks, then a band of two brick courses, over
// and over; each tufello lit on top, its joints mortared; bricks 3 px with 1 px beds, some burnt darker, some broken
export function listatum(B, x0, y0, x1, y1, o = {}) { const R = o.R ?? RCR, RB = o.RB ?? RBK, sd = o.seed ?? 3, ref = o.ref ?? y1, b = o.b ?? 3; let yb = ref, r = 0;
  const M = (x, y) => y >= y0 && y < y1 && (!o.mask || o.mask(x, y));
  while (yb > y0) { const nt = 2 + (r % 3 === 1 ? 1 : 0);
    for (let c = 0; c < nt && yb > y0; c++, r++) { const ch = 10 + (hash(r, 1, sd) > 0.6 ? 1 : 0), yt = yb - ch; let x = Math.floor(hash(r, 2, sd) * 24); const end = x + W; let i = 0;
      while (x < end) { let l = 15 + Math.floor(hash(i, r, sd + 3) * 11); if (end - (x + l) < 12) l = end - x; const sv = hash(i, r, sd + 4) > 0.62 ? -1 : 0, ch2 = hash(i, r, sd + 5) > 0.88;
        for (let j = 0; j < ch; j++) for (let k = 0; k < l; k++) { const X = x + k, Y = yt + j; if (!M(X, Y)) continue; let t;
          if (k === l - 1 || j === ch - 1) t = 1 + (hx(X >> 1, Y, sd) > 0.7 ? 1 : 0); else { t = b + sv + (j === 0 ? 1 : k === l - 2 ? 0.5 : k === 0 ? -0.6 : j === ch - 2 ? -0.6 : 0); const p = pn(X, Y, 4, 4, sd + 6 + i); if (j > 0 && j < ch - 2 && p > 0.78) t -= 0.8;
            if (ch2 && k < 5 && j > ch - 6) t = j === ch - 6 ? t : b - 1.6; }
          B.px(X, Y, at(R, t)); }
        x += l; i++; }
      yb = yt; }
    // the brick band: two courses of long thin bricks between mortar beds
    for (let c = 0; c < 2 && yb > y0; c++) { const yt = yb - 4; let x = Math.floor(hash(r, c + 7, sd) * 30); const end = x + W; let i = 0;
      while (x < end) { let l = 18 + Math.floor(hash(i, r * 2 + c, sd + 8) * 14); if (end - (x + l) < 14) l = end - x; const burnt = hash(i, r * 2 + c, sd + 9) > 0.7, broke = hash(i, r * 2 + c, sd + 10) > 0.9;
        for (let j = 0; j < 4; j++) for (let k = 0; k < l; k++) { const X = x + k, Y = yt + j; if (!M(X, Y)) continue; let t;
          if (j === 3 || k === l - 1) t = -1; else { t = (burnt ? 1.6 : 2.4) + (j === 0 ? 1.4 : j === 2 ? -0.8 : 0) + (k === l - 2 && j < 2 ? 0.5 : 0); if (broke && k > l * 0.4 && k < l * 0.4 + 3) t = 0; }
          B.px(X, Y, t < 0 ? at(R, 1 + (hx(X >> 2, Y, sd + 11) > 0.5 ? 1 : 0)) : at(RB, t)); }
        x += l; i++; }
      yb = yt; r++; } } }
// ---- BEDDED TUFF (the stair gallery cut down through the deposit): beds of fine ASH with broken laminae, coarse LAPILLI with pumice clasts and dark scoria, a thin red
// PALAEOSOL, and hard WELDED beds that stand proud (a lit top, a shadow cast on the bed under them, cooling joints); the beds dip and swell gently along the wall
export function strata(B, x0, y0, x1, y1, o = {}) { const R = o.R ?? RST, sd = o.seed ?? 5, KINDS = o.kinds ?? ['ash', 'lap', 'ash', 'hard', 'lap', 'soil', 'ash', 'lap', 'hard', 'ash', 'lap'];
  const beds = []; let y = y0 - 4, k = 0; while (y < y1 + 8) { const kind = KINDS[k % KINDS.length], th = kind === 'ash' ? 9 + Math.floor(hash(k, 1, sd) * 12) : kind === 'lap' ? 12 + Math.floor(hash(k, 1, sd) * 14) : kind === 'soil' ? 4 + Math.floor(hash(k, 1, sd) * 3) : 6 + Math.floor(hash(k, 1, sd) * 4); beds.push([y, kind, k]); y += th; k++; }
  const bnd = (i, x) => beds[i][0] + Math.round(5 * (pn(x, i, 128, 1, sd + 1) - 0.5) * 2 + 2 * (pn(x, i, 32, 1, sd + 2) - 0.5) + (x / W) * 0 + 3 * Math.sin((x / W) * Math.PI * 2 + i * 0.3));
  for (let x = 0; x < W; x++) { const tops = beds.map((_, i) => bnd(i, x));
    for (let i = 0; i < beds.length; i++) { const [, kind, kk] = beds[i], a = Math.max(tops[i], y0), z = Math.min(i + 1 < beds.length ? tops[i + 1] : y1, y1), below = i + 1 < beds.length ? beds[i + 1][1] : '', above = i > 0 ? beds[i - 1][1] : '';
      for (let Y = a; Y < z; Y++) { if (o.mask && !o.mask(x, Y)) continue; const d = Y - tops[i]; let t;
        if (kind === 'ash') { t = 3 + (pn(x, Y, 64, 8, sd + kk) > 0.66 ? -0.6 : 0); if (d % 3 === 2 && pn(x, Y, 16, 1, sd + 3 + d) > 0.42) t = 1; }
        else if (kind === 'lap') { t = 2; const cx = Math.floor(x / 4), cy = Math.floor(Y / 3), h0 = hx(cx * 4, cy, sd + 4 + kk), ox = Math.floor(hx(cx * 4, cy, sd + 5) * 2), ix = x - cx * 4 - ox, iy = Y - cy * 3; if (h0 > 0.8 && ix >= 0 && ix < 2 && iy < 2) t = ix === 1 && iy === 0 ? 6 : 5; else if (h0 < 0.1 && ix >= 0 && ix < 2 && iy < 2) t = 0; }
        else if (kind === 'soil') t = 'soil';
        else { t = 4 + (d === 0 ? 1 : 0) - (Y === z - 1 ? 1 : 0); if (hx(x >> 0, kk, sd + 6) > 0.955) t = 0; }
        if (t !== 'soil' && kind !== 'hard' && above === 'hard' && d < 2) t = Math.min(t, d === 0 ? 0 : 1);
        if (t !== 'soil' && kind !== 'hard' && below === 'hard' && Y === z - 1) t -= 1;
        B.px(x, Y, t === 'soil' ? (d === 0 ? Bt[1] : pn(x, Y, 8, 2, sd + 7) > 0.6 ? Bt[1] : Bt[2]) : at(R, t)); } } } }
// ---- FRACTURED FACE (where the gallery fell, the rock left raw): slabs parted on wavy BEDDING cracks every 14..30 px, cut across by JOINTS slanting the same way in a slab,
// so the face breaks into blocky facets of every size; each facet flat, lit along its top lip and right edge, dark at its foot; some facets spalled out (recessed)
export function fractured(B, x0, y0, x1, y1, o = {}) { const R = o.R ?? RCO, sd = o.seed ?? 7, b = o.b ?? 2.6;
  const beds = []; for (let y = y0 - 6, k = 0; y < y1 + 30; k++) { const th = 14 + Math.floor(hash(k, 1, sd) * 17), sl = (hash(k, 2, sd) - 0.5) * 1.2, js = []; let x = Math.floor(hash(k, 3, sd) * 40); const end = x + W;
    while (x < end) { js.push(x); x += 18 + Math.floor(hash(js.length, k, sd + 4) * 54); } beds.push({ y, th, sl, js, end }); y += th; }
  const top = (i, x) => beds[i].y + Math.round(3 * (pn(x, i, 64, 1, sd + 5) - 0.5) * 2);
  const facet = (i, x, Y) => { const B0 = beds[i], xs = ((((x - B0.sl * (Y - B0.y) - B0.js[0]) % W) + W) % W) + B0.js[0]; let j = 0; while (j + 1 < B0.js.length && B0.js[j + 1] <= xs) j++; const a = B0.js[j], z = j + 1 < B0.js.length ? B0.js[j + 1] : B0.end; return [j, xs - a, z - 1 - xs, z - a]; };
  for (let x = 0; x < W; x++) for (let i = 0; i < beds.length; i++) { const a = Math.max(top(i, x), y0), z = Math.min(i + 1 < beds.length ? top(i + 1, x) : y1, y1);
    for (let Y = a; Y < z; Y++) { if (o.mask && !o.mask(x, Y)) continue; const [j, dl, dr, fw] = facet(i, x, Y), d = Y - top(i, x), up = z - 1 - Y, h0 = hash(j, i, sd + 6), rec = h0 > 0.82; let t = b + (h0 < 0.3 ? -0.6 : h0 > 0.62 ? 0.6 : 0);
      if (dl === 0 || d === 0) t = 0; else if (rec) { t = b - 1.4 + (up === 0 ? 1.6 : 0); } else { if (d === 1) t += 1.2; else if (dr <= 1) t += 0.7; else if (dl === 1) t -= 0.8; if (up === 0) t -= 1; if (dl + d < fw * 0.25 && dl < 6 && d > 2) t -= 0.5; if (pn(x, Y, 8, 8, sd + i) > 0.78) t -= 0.6; }
      B.px(x, Y, at(R, t)); } } }
// ---- TIDE-MARKED ROCK (the flooded gallery): dark wet tufa in long beds, three OLD TIDE LINES of lime crust (the higher the older and the more broken), the rock darker and
// glossier under the last one; o.tides = [y, strength 0..1] from the highest
export function tideWall(B, x0, y0, x1, y1, o = {}) { const R = o.R ?? RFL, sd = o.seed ?? 9, tides = o.tides ?? [];
  for (let Y = y0; Y < y1; Y++) for (let x = 0; x < W; x++) { const m = pn(x, Y + Math.round(3 * pn(x, 0, 64, 1, sd + 1)), 64, 10, sd) * 0.7 + pn(x, Y, 16, 4, sd + 2) * 0.3; let t = 2.6 + (m > 0.74 ? 0.8 : m < 0.3 ? -0.8 : 0);
    const last = tides.length ? tides[tides.length - 1][0] + Math.round(2 * pn(x, 0, 32, 1, sd + 3)) : 1e9; if (Y > last + 2) { t -= 0.8; if (pn(x, Y, 8, 3, sd + 4) > 0.8) t += 1.6; }
    B.px(x, Y, at(R, t)); }
  tides.forEach(([ty, s], n) => { for (let x = 0; x < W; x++) { const y = ty + Math.round(2 * pn(x, n, 32, 1, sd + 3 + n)); if (pn(x, n, 16, 1, sd + 7 + n) > 1 - s * 0.9) { B.px(x, y, at(R, 6 - (s < 0.6 ? 1.6 : 0))); B.px(x, y + 1, at(R, 4)); if (s > 0.8 && pn(x, n, 8, 1, sd + 9) > 0.55) B.px(x, y - 1, at(R, 5)); }
      if (s > 0.8 && hx(x >> 1, n, sd + 11) > 0.93) for (let j = 2; j < 4 + Math.floor(hx(x, n, sd + 12) * 4); j++) B.px(x, y + j, at(R, 4)); } }); }
// ---- LIME: a CURTAIN of flowstone hanging from a crack in the vault (wide at its root, tapering, its fringe uneven), soda STRAWS beside it (2 px at the root, a 1 px tip, a
// drip bulb; every one its own length), and the STREAK of crust each leaves running down the wall to the tide line (yEnd), where it spreads
export function limeCurtain(B, cx, yTop, len, yEnd, o = {}) { const sd = o.seed ?? 1, w = o.w ?? 10, R = o.R ?? RFL;
  for (let y = yTop; y < yTop + len; y++) { const q = (y - yTop) / len, hw = (w / 2) * Math.pow(1 - q, 0.8) * (0.8 + 0.4 * hash(y >> 2, 1, sd)); for (let x = Math.round(cx - hw); x <= Math.round(cx + hw); x++) { const u = (x + 0.5 - cx) / Math.max(1, hw); if (hash(x, 3, sd) > 0.6 && q > 0.55 + 0.4 * hash(x, 4, sd)) continue; B.px(x, y, at(R, u > 0.35 ? 7 : u < -0.4 ? 4 : 6)); } }
  for (let k = 0; k < (o.straws ?? 4); k++) { const sx = Math.round(cx + (hash(k, 5, sd) - 0.5) * w * 2.6), sl = 6 + Math.floor(hash(k, 6, sd) * (len * 0.9)); for (let y = yTop; y < yTop + sl; y++) { const q = (y - yTop) / sl; B.px(sx, y, at(R, 6)); if (q < 0.35) B.px(sx + 1, y, at(R, 7)); } B.px(sx, yTop + sl, at(R, 7)); B.px(sx + 1, yTop + sl, at(R, 6)); }
  // the streak: a narrow crust running down from the curtain's tip to the tide line, wandering, broken, wider where it pools on a ledge
  let x = Math.round(cx); for (let y = yTop + len; y < yEnd; y++) { if (hash(y, 7, sd) > 0.7) x += hash(y, 8, sd) > 0.5 ? 1 : -1; const c = B.get(x, y); if (hash(y >> 2, 9, sd) > 0.16) { B.px(x, y, at(R, 5 + (hash(y >> 3, 10, sd) > 0.55 ? 1 : 0))); B.px(x + 1, y, at(R, 4 + (hash(y >> 2, 11, sd) > 0.6 ? 1 : 0))); } }
  for (let i = -3; i <= 4; i++) B.px(x + i, yEnd, at(R, 6)); }
export const RPT = [Dt[0], Bt[0], Bt[1], Bt[2], Bt[3], Bt[4], Lp[5], Lp[6]];          // the chapel's red tuff where the limewash has gone      16 19 33 51 77 108
// an ARCH RING of radial voussoirs round a mouth (cx, ys springing, r0 intrados, r1 extrados): each voussoir ~5 px on its middle line, joints radial, lit on the upper
// right, the extrados a dark line where it meets the wall; R the stone (or brick) ramp, b its face index
export function ring(B, cx, ys, r0, r1, R, b = 3, sd = 1) { const rm = (r0 + r1) / 2, n = Math.max(8, Math.round(Math.PI * rm / 5));
  for (let y = Math.floor(ys - r1 - 1); y <= ys; y++) for (let x = Math.floor(cx - r1 - 1); x <= Math.ceil(cx + r1 + 1); x++) { const d = Math.hypot(x + 0.5 - cx, ys - y + 0.5); if (d < r0 || d > r1 + 0.6) continue;
    const a = Math.atan2(ys - y + 0.5, x + 0.5 - cx), f = (a / Math.PI) * n, k = Math.floor(f), fr = f - k; let t = b + (hash(k, 1, sd) > 0.7 ? -0.6 : 0);
    if (fr < 0.14) t = 1; else if (fr > 0.86) t += 0.6; if (d > r1 - 0.4) t = 1; else if (d > r1 - 1.5 && a < Math.PI * 0.6) t += 1; else if (d < r0 + 1) t -= 0.8; B.px(x, y, at(R, t)); } }
// POLING BOARDS laid flat against bad rock, across the whole period (the last board closes the wrap): rows 7 px (6 of board, a 1 px shadow), staggered joints, nail heads,
// a board sprung here and there with the tufa spilling through; o.gaps (0..1) leaves rock between boards
export function boards(B, y0, y1, o = {}) { const sd = o.seed ?? 1, R = o.R ?? Wd, rock = o.rock ?? ((x, y) => at(RCO, 4 + (hash(x >> 1, y, 3) > 0.5 ? 1.4 : 0)));
  for (let y = y0, r = 0; y < y1; y += 7, r++) { let x = Math.floor(hash(r, 1, sd) * 30); const end = x + W; let i = 0;
    while (x < end) { let l = 26 + Math.floor(hash(i, r, sd) * 34); if (end - (x + l + 1) < 20) l = end - x - 1; const sprung = hash(i, r, sd + 1) > 0.9, gone = o.gaps && hash(i, r, sd + 3) < o.gaps, tv = hash(i, r, sd + 4) > 0.75 ? -0.6 : hash(i, r, sd + 4) < 0.4 ? 0.4 : 0;
      for (let j = 0; j < 6 && y + j < y1; j++) for (let k = x; k < x + l; k++) { if (gone || (sprung && j > 2 && k > x + 6 && k < x + l - 6)) { B.px(k, y + j, rock(k, y + j)); continue; }
        B.px(k, y + j, at(R, 2.4 + tv + (j === 0 ? 1 : j === 1 ? 0.4 : j === 5 ? -1 : 0) + (k === x + l - 1 ? -1.2 : k === x ? 0.5 : 0) + (j === 3 && pn(k, y, 8, 1, sd) > 0.72 ? -0.6 : 0))); }
      if (!gone) for (const nx of [x + 3, x + l - 4]) B.px(nx, y + 2, Ir[3]); B.px(x + l, y + 2, at(R, 1)); x += l + 1; i++; }
    if (y + 6 < y1) for (let k = 0; k < W; k++) B.px(k, y + 6, hash(k >> 3, r, sd + 2) > 0.3 ? at(R, 1) : rock(k, y + 6)); } }
// LIMEWASH over a whole wall (wrapping: no edge at the strip's ends): where the coat holds, the lime field with its lit broken lip on the upper right and a shadow under
// its lower left; o.keep the threshold (lower keeps more), o.damp the rows over yDamp where it has fallen most; returns has(x, y)
export function limewash(B, y0, y1, o = {}) { const sd = o.seed ?? 4, keep = o.keep ?? 0.25, R = o.R ?? RPL, b = o.b ?? 2, yd = o.yDamp ?? y1, has = (x, y) => y >= y0 && y < y1 && (pn(x, y, 64, 32, sd) * 0.75 + pn(x, y, 8, 6, sd + 1) * 0.25) > keep + Math.max(0, (y - yd) / 30) * 0.5 + (y - y0 < 4 ? (4 - (y - y0)) * 0.08 : 0);
  for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { if (!has(x, y)) continue; let t = b + (pn(x, y, 16, 8, sd + 3) > 0.72 ? -0.6 : 0) + (pn(x, y, 128, 64, sd + 5) > 0.7 ? 0.6 : 0);
    if (!has(x + 1, y) || !has(x, y - 1)) t += 1; else if (!has(x - 1, y) || !has(x, y + 1)) t -= 1; B.px(x, y, at(R, t)); }
  for (let y = y0; y < y1 + 1; y++) for (let x = 0; x < W; x++) { if (has(x, y)) continue; if (has(x + 1, y - 1) && has(x, y - 1)) { const c = B.get(x, y); if (c >>> 24) B.px(x, y, K.lit(c, -1)); } }
  return has; }
