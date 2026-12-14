// Bellmourn's parallax kit: strips of 512 that wrap (everything is painted with the wrapping canvas Tx), a dusk sky, a far layer
// pulled into the cold `deep` ramp, a mid layer of real houses built with the same kit as the large objects (scaled 0.8 so a doorway is 58),
// silhouette painters. Light from the upper right. Master ramps only.
import { Tx } from '../armoury/_parallax_kit.mjs';
import * as K from './_bgobj_kit.mjs';
import { stack } from './_bgobj_house.mjs';
import * as P from './_bgobj_parts.mjs';
export { Tx, K, P, stack };
export const { at, hash, lit, vn, WASH, E, W, rampOf, Hl, Cd, St, Dp, Ea, Wd, Bk, Ir, Fl, Gd, Cp, Gl, Gr, Lf, Sk, Mo, Bz, Wx, Mi, Wt } = K;
const WS = [WASH.cream, WASH.rose, WASH.lime, WASH.umber, WASH.dusk, WASH.bone];

// ---- sky ------------------------------------------------------------------------------------------------------------------------
// banded dusk sky from y0 to y1 (dark above, a warm low band at the horizon), a few long cloud streaks
export function sky(T, y0, y1, o = {}) {
  const n = y1 - y0;
  for (let y = y0; y < y1; y++) { const t = (y - y0) / n, k = Math.floor(t * 7) / 7; const base = 1.0 + k * 4.6;
    for (let x = 0; x < W; x++) T.px(x, y, at(Sk, base + (t > 0.84 ? 0.4 : 0)));
    if (t > 0.88) for (let x = 0; x < W; x++) T.px(x, y, at(Hl, 0.7 + (t - 0.88) * 9)); }
  if (o.clouds !== false) for (let k = 0; k < 4; k++) { const cy = y0 + Math.round(n * (0.18 + k * 0.17)), th = 3 + (k % 2) * 2;
    for (let x = 0; x < W; x++) { const v = vn(x, cy, 32, 20 + k); if (v < 0.58) continue; const h = Math.round((v - 0.58) * th * 5); for (let j = 0; j < Math.max(1, h); j++) T.px(x, cy + j, at(Cd, 1.4 + (j === 0 ? 1 : 0) + (k * 0.3))); } }
}
// a dark cobbled street band at the foot: lit edge, kerb, a darker run
export function street(T, y0, y1) { for (let y = y0; y < y1; y++) for (let x = 0; x < W; x++) { const r = y - y0; let t = r === 0 ? 4 : r === 1 ? 3.2 : 2.2 - r * 0.12; if (r > 1 && ((x + (r % 4 < 2 ? 0 : 6)) % 12 === 0)) t -= 0.7; if (r === 3 && x % 24 < 12) t -= 0.4; T.px(x, y, at(St, t)); } }
// recolour a painted layer into the cold deep ramp by luminance (atmosphere); lit windows keep a dim warm
export function farTone(L, d = 0) {
  for (let i = 0; i < L.d.length; i++) { const c = L.d[i]; if (!(c >>> 24)) continue; const R = rampOf(c);
    if (R === Fl) { L.d[i] = at(Fl, K.idx(c) - 0.8); continue; } if (R === Sk) continue;
    const lum = ((c & 255) + ((c >> 8) & 255) + ((c >> 16) & 255)) / 765; L.d[i] = at(Dp, 0.2 + lum * 6.4 + d); } }
// paint on a transparent layer, tone it, lay it on T
export function layer(T, fn, o = {}) { const L = new Tx(T.h); fn(L); if (o.far !== undefined) farTone(L, o.far); if (o.shade) L.map(0, 0, W, T.h, (c) => lit(c, -o.shade)); T.blit(L, 0, 0); }
// full-width ashlar that wraps (bw divides 512)
export function ashlarW(T, y0, y1, b = 3.5, o = {}) {
  const bw = o.bw || 32, bh = o.bh || 11, n = W / bw, R = o.R || St, sd = o.seed || 3;
  for (let y = y0; y < y1; y++) { const r = Math.floor((y - y0) / bh), ry = (y - y0) % bh, off = (r & 1) ? bw / 2 : 0;
    for (let x = 0; x < W; x++) { const q = x + off, bx = Math.floor(q / bw) % n, lx = q % bw, hv = hash(bx, r, sd); let t = b + (hv < 0.2 ? -0.7 : hv > 0.8 ? 0.7 : 0) + (vn(x, y, 16, sd + 2) > 0.85 ? 0.5 : 0);
      if (ry === bh - 1 || lx === 0) t = b - 1.9; else if (ry === 0) t = b + 0.9; T.px(x, y, at(R, t)); } } }
// small kit: a wall-top row of merlons across x0..x1
export function merlons(T, x0, x1, y, mh = 12, mw = 12, gap = 8, R = St, b = 3.6) { for (let x = x0; x < x1; x += mw + gap) for (let j = 0; j < mh; j++) for (let i = 0; i < mw; i++) T.px(x + i, y - mh + j, at(R, b + (i === mw - 1 ? 1.1 : i === 0 ? -1 : 0) + (j === 0 ? 1.4 : 0))); }

// ---- a house of the strip scale ---------------------------------------------------------------------------------------------------
// o: seed, S, floors, bays, wash, roof ('gable'|'eave'), kind (tile), door (bool), litP, stone (ground), chim, shop
export function house(T, xc, yb, o = {}) {
  const S = o.S ?? 0.95, sd = o.seed ?? 1, rr = (k) => hash(sd, k, 11), nb = o.bays ?? 2 + Math.floor(rr(1) * 3), nf = o.floors ?? (rr(2) < 0.45 ? 3 : 2), wash = o.wash || WS[Math.floor(rr(3) * WS.length)];
  const di = o.doorAt ?? Math.floor(rr(4) * nb), lp = o.litP ?? 0.5;
  const gb = []; for (let i = 0; i < nb; i++) gb.push(i === di && o.door !== false ? { k: 'door', w: Math.round(48 * S) } : { k: o.shop && i === (di + 1) % nb ? 'shop' : 'win', ...(o.shop && i === (di + 1) % nb ? { w: Math.round(64 * S), ww: Math.round(54 * S), goods: o.shop } : {}), lit: rr(10 + i) < lp + 0.2, shut: rr(20 + i) < 0.3 ? 'open' : undefined, shR: rr(30 + i) < 0.5 ? Gr : Cp });
  const floors = [{ plinth: 8, bays: gb, stone: o.stone ? 'ashlar' : undefined }];
  for (let f = 1; f < nf; f++) { const ub = []; for (let i = 0; i < nb; i++) ub.push(rr(40 + f * 7 + i) < 0.22 && nb > 2 && i % 2 === 1 ? { k: 'blank', brace: rr(60 + i) < 0.5 ? 1 : -1, studs: 1 } : { k: 'win', lit: rr(50 + f * 5 + i) < lp, shut: rr(70 + i) < 0.3 ? 'open' : undefined, shR: Gr }); floors.push({ jet: o.jet ?? (rr(80) < 0.5 ? 6 : 0), bays: ub }); }
  const r = stack(T, xc, yb, floors, { S, wash });
  const x0 = r.tx0, x1 = r.tx1, hw = Math.round((x1 - x0) / 2), top = r.top, kind = o.kind || (rr(5) < 0.5 ? 'clay' : rr(6) < 0.5 ? 'slate' : 'pan');
  if (o.roof === 'eave' || (o.roof === undefined && rr(7) < 0.45)) { const rise = Math.round((o.rise ?? 52) * S); K.roofEave(T, x0 - 9, x1 + 9, top + 1, top + 1 - rise, { kind, cast: 5 }); for (let c = 0; c < (o.chim ?? 1); c++) K.chimney(T, xc + (c ? 18 : -hw * 0.5) + 0 | 0, top + 1 - rise + 6, Math.round(44 * S), { w: 14, pots: 2 }); r.rise = rise; r.roofTop = top - rise; r.chims = []; for (let c = 0; c < (o.chim ?? 1); c++) r.chims.push([(xc + (c ? 18 : -hw * 0.5) + 0 | 0) + 7, top + 1 - rise + 6 - Math.round(44 * S) - 11]); }
  else { const rise = Math.round(Math.min(hw * 0.95, 56) * (o.riseK ?? 1)); K.gableTri(T, xc, top, hw, rise, { kind, ov: 8, vt: 5, wash, chim: (o.chim ?? 1) ? { x: xc + (rr(9) < 0.5 ? 6 : -hw * 0.5), h: Math.round(rise + 34 * S), w: 13, pots: 1 } : undefined }); r.rise = rise; r.roofTop = top - rise; r.chims = []; if (o.chim ?? 1) { const cxx = xc + (rr(9) < 0.5 ? 6 : -hw * 0.5), cm = cxx + 6.5; r.chims.push([cm | 0, Math.round(top - rise * (1 - Math.abs(cm - xc) / hw) + 24 - (rise + 34 * S) - 10)]); } }
  r.hw = hw; return r;
}
// a row of houses along y = yb: pitch p, x from x0, count n; each gets a seed and a height class
export function row(T, yb, n, p, o = {}) { const out = []; for (let i = 0; i < n; i++) { const xc = Math.round(o.x0 + i * p + (hash(i, 5, o.seed ?? 1) - 0.5) * (o.jit ?? 0)); out.push(house(T, xc, yb, { ...o, seed: (o.seed ?? 1) * 17 + i, floors: o.floorsOf ? o.floorsOf(i) : o.floors, bays: o.baysOf ? o.baysOf(i) : o.bays })); } return out; }

// ---- silhouettes ---------------------------------------------------------------------------------------------------------------------
export const Dk = [Dp[1], Dp[2], Dp[2], Dp[3], Dp[3], St[2], St[3]];
export const dk = (t) => at(Dk, t);
export const fillR = (T, x0, y0, x1, y1, t) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, dk(t)); };
export function rim(T, d = 1) { const src = new Uint32Array(T.d), Hh = T.h, A = (x, y) => y >= 0 && y < Hh && (src[y * W + (((x % W) + W) % W)] >>> 24); for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { if (!(src[y * W + x] >>> 24)) continue; if (!A(x, y - 1) || !A(x + 1, y)) T.d[y * W + x] = lit(src[y * W + x], d); } }
// a gable silhouette: a triangle roof on a block
export function silGable(T, xc, yb, w, h, rise, t = 1.6) { fillR(T, xc - w / 2, yb - h, xc + w / 2, yb, t); T.poly([[xc - w / 2 - 4, yb - h], [xc, yb - h - rise], [xc + w / 2 + 4, yb - h]], () => dk(t + 0.2)); }
export function silChim(T, x, yb, w, h, pots = 1, t = 1.8) { fillR(T, x, yb - h, x + w, yb, t); fillR(T, x - 1, yb - h - 2, x + w + 1, yb - h, t + 0.4); for (let p = 0; p < pots; p++) { const px = x + 2 + p * Math.floor((w - 2) / pots); fillR(T, px, yb - h - 8, px + 3, yb - h - 2, t); } }

// roof tile kinds whose joints divide 512 so a full-width band wraps
export const RF = { slate: { ...K.ROOF.slate, sw: 8 }, clay: K.ROOF.clay, pan: { ...K.ROOF.pan, sw: 8 }, shingle: { ...K.ROOF.shingle, sw: 8 } };
export function roofBand(T, yE, yR, kind = RF.slate, o = {}) { const K0 = kind; for (let y = yR; y < yE; y++) for (let x = 0; x < W; x++) T.px(x, y, K.roofTone(K0, x, y, yE, 0, o.bias ?? 0, o.seed ?? 2));
  for (let x = 0; x < W; x++) { T.px(x, yR, at(K0.R, K0.b + 1.8)); T.px(x, yR + 1, at(K0.R, K0.b + 0.9)); T.px(x, yR + 2, at(K0.R, K0.b - 0.4)); T.px(x, yR + 3, at(K0.R, K0.b - 1.5)); T.px(x, yE, at(Wd, 3.2)); T.px(x, yE + 1, at(Wd, 2.2)); T.px(x, yE + 2, at(Wd, 1)); }
  K.shadow(T, 0, yE + 3, W, yE + 8, 1.6, (c) => !!rampOf(c)); }
// smoke: a leaning column of overlapping puffs in the cloud ramp
export function smoke(T, x, y, h = 60, lean = 0.3, sd = 1) { for (let j = 0; j < h; j += 3) { const r = 2 + j / h * 6, cx = x + j * lean + Math.sin(j * 0.15 + sd) * 2, cy = y - j; for (let yy = -r; yy <= r; yy++) for (let xx = -r; xx <= r; xx++) { if (xx * xx + yy * yy > r * r) continue; const t = 2.8 - j / h * 1.2 + (xx > r * 0.3 ? 0.4 : 0) - (yy > r * 0.4 ? 0.5 : 0); T.px(Math.round(cx + xx), Math.round(cy + yy), at(Cd, t)); } } }
export const scene = (H, fn) => { const T = new Tx(H); sky(T, 0, H); fn(T, H); return T; };
