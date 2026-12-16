// Dukes' Row parallax kit: strips of 512 that wrap left-right (the Cv canvas wraps every write), drawn with the SAME painters as the background objects
// (`_bgobj_kit.mjs`, re-exported here), so a mansion front, a clipped yew, a pleached lime, the belvedere and the dovecote are one design wherever they stand.
// The night: a deep blue sky warming to a faint plum at the horizon (the district's lamps on the haze), level stratus, sparse stars; the MOON in one strip
// only (par_roofline_moon, the farthest), Castle Velscour in one only (par_sil_velscour). Depth is VALUE: each layer is painted on its own transparent canvas,
// rimmed per material where it meets the sky (stucco takes limeH, yew takes grass, lead takes iron...), then FOGGED toward the horizon's violet with every
// colour snapped back to a master ramp; lit panes are laid again after the fog, dim (glassG 0..1 behind plum curtains). Near layers keep life size (storeys
// 96..110, doorways 72 x 42), far ones are the same size, only darker and quieter. Every repeat pitch divides 512 (bays 64, piers 128, hedges 32), and a
// wrapping run starts and ends on a pier or a die so the seam falls on a joint. ONE WIND: from the right (the vanes point into it), so smoke and free branches
// lean LEFT everywhere.
import * as K from './_bgobj_kit.mjs';
export * from './_bgobj_kit.mjs';
export { K };
const { Cv, at, hash, lit, pn, Dp, St, Cd, Sk, Mi, Mo, Ir, Bk, Ea, Wd, Lf, Gr, Hl, Pl, GG, Gd, Ls, Cr, Lm, DR, STU, YEW, BOX, Fs, Fc, Gv, bayer, mix } = K;
export const W = 512;
const { WIND } = K;
export const Tx = (h) => new Cv(W, h, true);
export const fb = (x, seed = 0, y = 0) => pn(x, 128, seed, y) * 0.5 + pn(x, 32, seed + 3, y) * 0.3 + pn(x, 8, seed + 7, y) * 0.2;

// ---- the sky ------------------------------------------------------------------------------------------------------------------------------------------------------------
const SKYR = [Sk[0], Sk[1], Sk[2], Sk[3], Dp[3], Hl[2]];
export function sky(T, H, o = {}) { const t0 = o.top ?? 0.5, t1 = o.bot ?? 4.6, y1 = o.y1 ?? H * 0.9;
  for (let y = 0; y < H; y++) { const q = Math.min(1, y / y1), v = t0 + (t1 - t0) * Math.pow(q, o.pow ?? 1.5), k = Math.floor(v), fr = v - k; for (let x = 0; x < W; x++) T.px(x, y, at(SKYR, k + (fr > bayer(x, y) ? 1 : 0))); }
  if (o.stars !== false) stars(T, 2, o.starY ?? Math.round(H * 0.42), o.nStars ?? 20, o.seed ?? 1);
  if (o.moon) moon(T, ...o.moon);
  for (const c of o.clouds ?? []) stratus(T, ...c, !!o.moon); }
// sparse stars: most a single cold point with a dimmer neighbour, a few brighter with a cross
export function stars(T, y0, y1, n, seed = 1) { for (let i = 0; i < n; i++) { const x = Math.floor(hash(i, 1, seed) * W), y = y0 + Math.floor(hash(i, 2, seed) * (y1 - y0));
    if (hash(i, 3, seed) > 0.84) { T.px(x, y, Mo[0]); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) T.px(x + dx, y + dy, Cd[3]); } else { T.px(x, y, Cd[4]); if (hash(i, 4, seed) > 0.5) T.px(x + 1, y, Cd[2]); } } }
// THE MOON (one strip only): a full disc in the moon ramp, its limb darkened low left, three seas, a two-step halo lifted out of the sky (dithered: sky is where dither belongs)
export function moon(T, cx, cy, r) { const halo = r * 2.5;
  for (let y = Math.floor(cy - halo); y <= cy + halo; y++) for (let x = Math.floor(cx - halo); x <= cx + halo; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d <= r || d >= halo) continue; const q = 1 - (d - r) / (halo - r), k = q > 0.62 ? 2 : q > 0.3 ? 1 : q > bayer(x, y) * 0.3 + 0.06 ? 1 : 0; if (k) T.px(x, y, lit(T.get(x, y), k)); }
  for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > r) continue; const sh = (x - y * 0.6) / r; let t = 2 + (sh > 0.3 ? 1 : sh < -0.55 ? -1 : 0) - (d > r - 1.2 && sh < 0 ? 1 : 0);
    for (const [a, b2, c] of [[-0.3, -0.2, 0.28], [0.25, 0.32, 0.2], [-0.05, 0.52, 0.15], [0.38, -0.35, 0.12]]) if (Math.hypot(x / r - a, y / r - b2) < c) t -= 1; T.px(cx + x, cy + y, at(Mo, t)); } }
// a level bank of stratus: a flat bottom at y, a ragged top up to `thick`, lit along the top where the moon is up, never brighter than cloud[3]
export function stratus(T, y, thick, seed = 3, x0 = 0, len = W, moonUp = false) { for (let i = 0; i < len; i++) { const x = x0 + i, e = Math.min(i, len - i) / 22, h = Math.round(thick * Math.min(1, e) * (0.3 + 0.7 * fb(x, seed))); if (h < 1) continue;
    for (let j = 0; j < h; j++) T.px(x, y - j, j === h - 1 ? Cd[moonUp ? 3 : 2] : j === 0 ? Dp[2] : at(Cd, 1 + (pn(x, 16, seed + 2) > 0.62 ? 0.6 : 0) - (j < 2 ? 0.6 : 0))); } }
// lift a band of what is painted by up to k dithered steps (night haze between two depths)
export function haze(T, y0, y1, k = 1, seed = 4) { for (let y = y0; y < y1; y++) { const q = 1 - Math.abs((y - (y0 + y1) / 2) / ((y1 - y0) / 2)); for (let x = 0; x < W; x++) { const c = T.get(x, y); if (!(c >>> 24)) continue; const v = q * k * (0.6 + fb(x, seed, y >> 3) * 0.8); const n = Math.floor(v) + (v - Math.floor(v) > bayer(x, y) ? 1 : 0); if (n > 0) T.px(x, y, lit(c, n)); } } }

// ---- depth: fog a painted layer toward the horizon's violet, every colour snapped back to a master ramp --------------------------------------------------------------------
const SET = []; for (const R of [Dp, Sk, Cd, Hl, St, Ir, Ls, STU, Lm, Cr, DR, Bk, Ea, Lf, Gr, Pl, Fc, Fs, Wd, Mi, Gd]) for (const c of R) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); const nearest = (c) => { let r = NN.get(c); if (r) return r; const R = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R) ** 2 * 0.8 + (b - G) ** 2 + (d - B) ** 2 * 0.7; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export const FOG = Dp[3];
export function fog(T, t, target = FOG) { const cache = new Map(); for (let i = 0; i < T.d.length; i++) { const c = T.d[i]; if (!(c >>> 24)) continue; let r = cache.get(c); if (r === undefined) { r = nearest(mix(c, target, t) | 0xff000000); cache.set(c, r); } T.d[i] = r; } }
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// build a strip: the sky, then each layer far to near on its own transparent canvas: painted, rimmed per material, fogged by t; then its late passes (lit panes)
// layers: { t, fn(B, H, T), sheen? } | { haze: [y0, y1, k, seed] } | { post: fn(T, H) }
export const strip = (H, so, layers) => () => { const T = Tx(H); sky(T, H, so);
  for (const Lr of layers) { if (Lr.haze) { haze(T, ...Lr.haze); continue; } if (Lr.post) { Lr.post(T, H); continue; }
    const B = Tx(H); B.L = []; B.late = (Lr.t ?? 0) > 0.3 ? 'dim' : 'lit'; Lr.fn(B, H, T); if (Lr.sheen !== false) K.sheen(B, 0, 0, W, H); if (Lr.t) fog(B, Lr.t, Lr.target ?? FOG); comp(T, B); for (const f of B.L) f(T); }
  return T; };
// a wrapping mask for the shared painters (clipped greenery, statues)
export const wm = (H) => new K.Mask(W, H, true);

// ---- silhouettes: wrapping masks in depth values, a cold rim on top and right edges, alpha sky above, an opaque foot -----------------------------------------------------
// 1 far masonry, 2 middle, 3 near; 4 far clipped green, 5 near clipped green; 6 dull gilt; 7 a dim lit pane (no rim); 8 water; 9 a thin line (no rim); 10 lead
export const SILPAL = { 1: [Dp[2], Cd[2], Cd[1]], 2: [Dp[1], Cd[3], Cd[2]], 3: [Dp[0], Cd[3], Cd[1]], 4: [Lf[2], Gr[3], Gr[2]], 5: [Lf[0], Gr[2], Gr[1]], 6: [Gd[1], Gd[2], Gd[1]], 7: [GG[0], 0, 0], 8: [Mi[0], Mi[2], Mi[1]], 9: [Dp[1], 0, 0], 10: [Ir[1], Ir[3], Ir[2]], 11: [Dp[3], Cd[3], Cd[2]], 12: [Lf[1], Gr[2], Gr[1]], 13: [Mi[1], 0, 0] };
export class Sil extends K.Mask {
  constructor(H) { super(W, H, true); }
  paint(T, pal = SILPAL) { for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; const P = pal[v] ?? pal[1]; let c = P[0];
      if (P[1] && !this.get(x, y - 1) && this.get(x, y + 1)) c = P[1]; else if (P[2] && !this.get(x + 1, y) && this.get(x - 1, y) && this.get(x, y - 1)) c = P[2]; T.px(x, y, c); } }
}
// a silhouette strip: fn(S, T, H) draws the masks (it must fill the foot) and may return a late pass (smoke, panes, gilt glints) painted over the masks
export const silTx = (H, fn, o = {}) => () => { const T = Tx(H), S = new Sil(H), post = fn(S, T, H); S.paint(T, o.pal ?? SILPAL); if (typeof post === 'function') post(T, H, S); return T; };

// ---- smoke (one wind): a column off a chimney pot that leans LEFT, widens and breaks into puffs, lit on the top right, dithered only in its thin tail --------------------
export function smoke(T, x, y, len = 60, o = {}) { const sd = o.seed ?? 1, sh = o.shade ?? Cd[1], lt = o.lit ?? Cd[2], rim = o.rim ?? Cd[3], neck = Dp[2];
  // a thin neck off the pot (1 px, then 2), then 3..5 separate round puffs growing as they rise, the wind bending the line of them LEFT, the gaps between them
  // widening; each puff lit on its upper right with a rim, shaded under-left; only the last (the tail) is dithered away
  const nk = 9; for (let j = 0; j < nk; j++) { const xx = x + Math.round(WIND * (j / nk) ** 2 * 1.4), yy = y - j; T.px(xx, yy, neck); if (j > 4) T.px(xx - WIND, yy, j > 6 ? sh : neck); }
  const n = Math.max(3, Math.min(5, Math.round(len / 17))), P = []; let d = 0;
  for (let i = 0; i < n; i++) { const r = 2.3 + i * 1.7 * Math.min(1.3, len / 64) + hash(i, 1, sd) * 0.8; d = i === 0 ? r * 0.6 : d + P[i - 1].r + r + (i < 2 ? -1.5 : (i - 1) * 1.6 + hash(i, 2, sd) * 2);
    const q = d / len; P.push({ cx: x + WIND * (Math.pow(q, 1.5) * len * 0.8 + 1), cy: y - nk - d * 0.9, r }); }
  P.forEach((p, i) => { const last = i === n - 1, rx = p.r * 1.15;
    for (let yy = Math.floor(p.cy - p.r - 1); yy <= p.cy + p.r + 1; yy++) for (let xx = Math.floor(p.cx - rx - 1); xx <= p.cx + rx + 1; xx++) { const u = (xx + 0.5 - p.cx) / rx, v = (yy + 0.5 - p.cy) / p.r, dd = Math.hypot(u, v), an = Math.atan2(v, u), bump = 1 + 0.11 * Math.sin(an * 3 + sd + i * 2) + 0.07 * Math.sin(an * 5 + i); if (dd > bump) continue;
      if (last && bayer(xx, yy) < 0.25 + dd * 0.45) continue;
      const ur = u - v; T.px(xx, yy, dd > bump - 1.2 / p.r && ur > 0.4 ? rim : ur > -0.75 || dd < bump - 1.6 / p.r ? lt : sh); } }); }

// ---- CASTLE VELSCOUR as a silhouette: the Approach's geometry (tools/art/approach/_parallax_kit.mjs, castleParts / castleSil), copied here line for line so the
// castle stays ONE design across the city; seen from Dukes' Row it rises over the rooftops, far and small, in one strip only (par_sil_velscour) ------------------------------
export function castleParts(s = 1) { const P = [];
  const tw = (x, w, h, cap, ch, o = {}) => P.push({ k: 'tower', x: x * s, w: Math.max(3, Math.round(w * s)), h: h * s, cap, ch: ch * s, ...o });
  tw(-150, 14, 70, 'cone', 24, { round: true, back: true }); tw(122, 16, 84, 'cone', 28, { round: true, back: true, wins: [[30, 1]] }); tw(-16, 34, 112, 'pyr', 16, { back: true, wins: [[20, 2]] });
  P.push({ k: 'hall', x0: -132 * s, x1: -64 * s, h: 50 * s, rise: 30 * s, wins: 5 });
  P.push({ k: 'hall', x0: 40 * s, x1: 98 * s, h: 40 * s, rise: 16 * s, glass: true });
  tw(8, 56, 92, 'flat', 0, { wins: [[22, 3], [50, 3], [74, 2]], turrets: true });
  tw(12, 18, 150, 'needle', 44, { wins: [[34, 1], [64, 1]], red: 136, finial: 'horns' });
  tw(-50, 24, 120, 'pyr', 26, { bel: [98, 20], wins: [[40, 1], [66, 1]], finial: 'bell' });
  tw(70, 18, 104, 'cone', 24, { clock: [82, 6], wins: [[40, 1]] });
  tw(106, 26, 62, 'dome', 13, { round: true, slit: true });
  P.push({ k: 'arcade', x0: 36 * s, x1: 61 * s, y: 62 * s, h: 14 * s, n: 2 });
  P.push({ k: 'wall', x0: -192 * s, x1: 182 * s, h: 24 * s });
  tw(-188, 22, 50, 'cone', 26, { round: true, wins: [[20, 1]] }); tw(-104, 18, 38, 'cone', 20, { round: true }); tw(40, 20, 42, 'cone', 22, { round: true, wins: [[16, 1]] }); tw(178, 22, 54, 'cone', 28, { round: true, wins: [[22, 1]] });
  return P; }
const capPoly = (p, cx, yt) => { const hw = p.w / 2, ov = Math.max(1, Math.round(p.w * 0.12)); if (p.cap === 'cone' || p.cap === 'pyr') return [[cx - hw - ov, yt], [cx, yt - p.ch], [cx + hw + ov, yt]]; if (p.cap === 'needle') return [[cx - hw - 1, yt], [cx - 1, yt - p.ch], [cx + 1, yt - p.ch], [cx + hw + 1, yt]]; return null; };
export function castleSil(S, cx, yb, s = 1, o = {}) { const v = o.v ?? 1, vb = o.vb ?? 2; for (const p of castleParts(s)) { const val = p.back ? vb : v;
    if (p.k === 'tower') { const x0 = Math.round(cx + p.x - p.w / 2), yt = Math.round(yb - p.h); S.rect(x0, yt, x0 + p.w, yb + 4, val); const cp = capPoly(p, cx + p.x, yt); if (cp) S.poly(cp, val); if (p.cap === 'dome') S.ell(cx + p.x, yt, p.w / 2, p.ch, val);
      if (p.cap === 'flat') { for (let x = x0 - 1; x < x0 + p.w + 1; x += Math.max(3, Math.round(4 * s))) S.rect(x, yt - Math.round(3 * s), x + Math.max(1, Math.round(2 * s)), yt, val); if (p.turrets) for (const tx of [x0 + 1, x0 + p.w - 1]) { S.rect(tx - 3 * s, yt - 10 * s, tx + 3 * s, yt, val); S.poly([[tx - 4 * s, yt - 10 * s], [tx, yt - 22 * s], [tx + 4 * s, yt - 10 * s]], val); } }
      if (p.bel) { const by = Math.round(yb - p.bel[0]), bh = Math.round(p.bel[1]), bw = Math.round(p.w * 0.5); S.rect(cx + p.x - bw / 2, by - bh, cx + p.x + bw / 2, by, 0); S.ell(cx + p.x, by - bh, bw / 2, bw / 2, 0); S.rect(cx + p.x - bw / 2, by - bh + 1, cx + p.x + bw / 2, by - bh + 1 + Math.round(2 * s), val); const bl = Math.round(bh * 0.55); S.poly([[cx + p.x - bl * 0.45, by - bh + 3 * s + bl], [cx + p.x - bl * 0.25, by - bh + 3 * s], [cx + p.x + bl * 0.25, by - bh + 3 * s], [cx + p.x + bl * 0.45, by - bh + 3 * s + bl]], val); }
      if (p.finial) S.rect(cx + p.x - 0.5, yt - p.ch - 6 * s, cx + p.x + 1, yt - p.ch, val); }
    else if (p.k === 'wall') { S.rect(cx + p.x0, yb - p.h, cx + p.x1, yb + 4, val); for (let x = cx + p.x0; x < cx + p.x1; x += Math.max(3, Math.round(4 * s))) S.rect(x, yb - p.h - Math.round(3 * s), x + 1, yb - p.h, val); }
    else if (p.k === 'hall') { S.rect(cx + p.x0, yb - p.h, cx + p.x1, yb + 4, val); S.poly([[cx + p.x0 - 1, yb - p.h], [cx + (p.x0 + p.x1) / 2, yb - p.h - p.rise], [cx + p.x1 + 1, yb - p.h]], val); }
    else if (p.k === 'arcade') { S.rect(cx + p.x0, yb - p.y - 3 * s, cx + p.x1, yb - p.y, val); } } }
// the castle's few lights, after the paint: dim warm slits, the throne window a dull red
export function castleLights(T, cx, yb, s = 1) { for (const p of castleParts(s)) { if (p.k !== 'tower' || !p.wins) continue; for (const [dy, n] of p.wins) for (let i = 0; i < n; i++) { if (hash(p.x, dy + i, 7) > 0.45) continue; const x = Math.round(cx + p.x - (n - 1) * 2 * s + i * 4 * s), y = Math.round(yb - dy * s); T.px(x, y, GG[0]); T.px(x, y + 1, Hl[1]); }
    if (p.red) { const x = Math.round(cx + p.x), y = Math.round(yb - p.red * s); T.px(x, y, Fs[2]); T.px(x, y + 1, Fs[1]); } } }

// ---- THE BELVEDERE as a silhouette, from the same numbers as drb_belvedere (K.BELV): the turfed mound, the stylobate's three steps, four columns at their
// foreshortened places with the sky between them, the entablature, the dome, the lantern, its little dome and the pineapple -----------------------------------------
export function belvedereSil(S, cx, yb, s = 1, v = 2, vd = 10) { const B = K.BELV, R = (n) => Math.round(n * s), mr = B.mr * s, mh = B.mh * s;
  for (let x = Math.floor(cx - mr); x < cx + mr; x++) { const q = (x + 0.5 - cx) / mr, top = Math.round(yb - mh * Math.pow(Math.max(0, 1 - q * q), 0.45)); S.rect(x, top, x + 1, yb, 12); }
  let sy = yb - R(B.mh); for (const [hw, h] of B.stylo) { S.rect(cx - R(hw), sy - R(h), cx + R(hw), sy, v); sy -= R(h); }
  for (const a of [-1, -0.5, 0.5, 1]) { const x = cx + Math.round(Math.sin(a * Math.PI / 2) * B.colR * s), w = R(a === 0.5 || a === -0.5 ? 10 : 8); S.rect(x - w / 2, sy - R(B.ch), x + w / 2, sy, v); S.rect(x - w / 2 - 1, sy - R(B.ch), x + w / 2 + 1, sy - R(B.ch) + R(5), v); }
  S.rect(cx - R(4), sy - R(26), cx + R(4), sy, v); S.ell(cx, sy - R(32), R(6), R(7), 6);
  const et = sy - R(B.ch); S.rect(cx - R(B.entW), et - R(B.ent), cx + R(B.entW), et, v); const db = et - R(B.ent);
  for (let y = db - R(B.domeH); y < db; y++) for (let x = cx - R(B.domeR); x < cx + R(B.domeR); x++) { const u = (x + 0.5 - cx) / (B.domeR * s), w2 = (db - y - 0.5) / (B.domeH * s); if (u * u + w2 * w2 <= 1) S.set(x, y, vd); }
  const lt = db - R(B.domeH); S.rect(cx - R(B.lanW), lt - R(B.lanH), cx + R(B.lanW), lt + 2, v); S.rect(cx - R(3), lt - R(B.lanH) + 3, cx - R(1), lt - 1, 0); S.rect(cx + R(1), lt - R(B.lanH) + 3, cx + R(3), lt - 1, 0);
  for (let y = lt - R(B.lanH) - R(B.cap[1]); y < lt - R(B.lanH); y++) for (let x = cx - R(B.cap[0]); x < cx + R(B.cap[0]); x++) { const u = (x + 0.5 - cx) / (B.cap[0] * s), w2 = (lt - R(B.lanH) - y - 0.5) / (B.cap[1] * s); if (u * u + w2 * w2 <= 1) S.set(x, y, vd); }
  const pt = lt - R(B.lanH) - R(B.cap[1]); S.ell(cx, pt - R(B.pine) * 0.45, R(3), R(B.pine) * 0.4, 6); S.rect(cx - 0.5, pt - R(B.pine), cx + 1, pt - R(B.pine) * 0.8, 6); }
// ---- THE DOVECOTE as a silhouette, from K.DOVE and K.doveStages (the bgobj's own stages): plinth, drum, eave, the ogee cap, the glover with its two arched
// lights open to the sky, the little ogee, the ball, the gilt vane -------------------------------------------------------------------------------------------------
export function dovecoteSil(S, cx, yb, s = 1, v = 2, vd = 10) { const St2 = K.doveStages(yb, s), r = St2.r;
  S.rect(cx - r - 3 * s, St2.p, cx + r + 3 * s, yb, v); S.rect(cx - r, St2.d, cx + r, St2.p, v); for (const h of K.DOVE.rats) S.rect(cx - r - 2 * s, St2.p - h * s, cx + r + 2 * s, St2.p - h * s + 3, v); S.rect(cx - r - 4 * s, St2.e, cx + r + 4 * s, St2.d, v);
  const ch = St2.e - St2.c; for (let j = 0; j < ch; j++) { const w = Math.max((r + 2 * s) * K.ogeeW(j / ch), St2.glR * 0.8); S.rect(cx - w, St2.e - 1 - j, cx + w, St2.e - j, vd); }
  S.rect(cx - St2.glR, St2.g, cx + St2.glR, St2.c, v); const oh = Math.round((St2.c - St2.g) * 0.55), ow = Math.max(2, Math.round(5 * s)); for (const ox of [cx - Math.round(6 * s), cx + Math.round(6 * s)]) { S.rect(ox - ow / 2, St2.c - 2 - oh, ox + ow / 2, St2.c - 2, 0); S.ell(ox, St2.c - 2 - oh, ow / 2, ow / 2, 0); }
  const c2 = St2.g - St2.c2; for (let j = 0; j < c2; j++) { const w = (St2.glR + 2) * K.ogeeW(j / c2) + 1; S.rect(cx - w, St2.g - 1 - j, cx + w, St2.g - j, vd); }
  S.ell(cx, (St2.b + St2.c2) / 2, Math.max(2, 3 * s), Math.max(2, 2.6 * s), 6); K.vaneDraw((x, y) => S.set(x, y, 6), cx, St2.b, s); }
