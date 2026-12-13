// The Royal Chapel's strip / bgobj kit: the Cloister's wrapping canvas and masonry kit plus what a consecrated, souring nave needs:
// a region-map STAINED GLASS painter (leads where regions meet, a quarry overlay, one light), clustered piers with leaf capitals, painted
// ribs, roof bosses, ravens, candle stands, oak, gilding. Master ramps only; one light from the upper right; hard bands.
import * as C from '../cloister/_parallax_kit.mjs';
export * from '../cloister/_parallax_kit.mjs';
export { mk, puff, P, Ee, bar, disc, block } from '../keep/_bgobj_kit.mjs';
const { Tx, W, at, hash, E, lit, Mb, Ir, Gd, Bz, Wd, Fl, Sk, Dp, lancet, roundArch, shaft } = C;
export const Hl = E.hall, Pl = E.pool, St = E.stone, Cp = E.carpet, CPl = E.carpetPool, Wx = E.wax, Ic = E.ice;
export const mod = (x) => ((Math.floor(x) % W) + W) % W;
export const fillP = (T, pred, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (pred(x, y)) { const c = fn(x, y); if (c) T.px(x, y, c); } };
export const rectP = (x0, y0, x1, y1) => (x, y) => x >= x0 && x < x1 && y >= y0 && y < y1;
export const ogee = (cx, ys, hw, rise) => (x, y) => { const dx = Math.abs(x + 0.5 - cx); if (dx >= hw) return false; if (y + 0.5 >= ys) return true; const t = dx / hw, h = rise * (t < 0.5 ? 1 - 2 * t * t * 0.9 : 2 * (1 - t) * (1 - t) * 1.1 - 0.0); return ys - y - 0.5 < Math.max(0.5, h); };
// ---------------------------------------------------------------- STAINED GLASS
// A Glass is a region map: paint shapes with ids, then render with a palette { id: [ramp, base, quarry?] }. Leads (black iron) run wherever two
// regions meet; a quarry region also gets diamond leads; light bands lean to the upper right.
export class Glass {
  constructor(w, h) { this.w = w; this.h = h; this.id = new Uint8Array(w * h); }
  get(x, y) { return x < 0 || y < 0 || x >= this.w || y >= this.h ? 0 : this.id[y * this.w + x]; }
  set(x, y, i) { if (x >= 0 && y >= 0 && x < this.w && y < this.h) this.id[y * this.w + x] = i; }
  pred(p, i) { for (let y = 0; y < this.h; y++) for (let x = 0; x < this.w; x++) if (p(x, y)) this.id[y * this.w + x] = i; return this; }
  rect(x, y, w, h, i) { for (let j = 0; j < h; j++) for (let k = 0; k < w; k++) this.set(x + k, y + j, i); return this; }
  ell(cx, cy, rx, ry, i) { return this.pred((x, y) => ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 < 1, i); }
  poly(pts, i) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }
    for (let y = Math.max(0, Math.floor(y0)); y <= Math.min(this.h - 1, Math.ceil(y1)); y++) { const yc = y + 0.5, xs = []; for (let k = 0; k < pts.length; k++) { const a = pts[k], b = pts[(k + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + (yc - a[1]) / (b[1] - a[1]) * (b[0] - a[0])); }
      xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, i); } return this; }
  render(T, x0, y0, pal, o = {}) { const { w, h } = this, p = o.p || 6, lead = o.lead ?? 1, dim = o.dim ?? 0;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = this.id[y * w + x]; if (!i) continue; const pi = pal[i]; if (!pi) continue;
      const edge = this.get(x + 1, y) !== i || this.get(x, y + 1) !== i || this.get(x - 1, y) !== i && this.get(x - 1, y) === 0 || this.get(x, y - 1) !== i && this.get(x, y - 1) === 0;
      let c; if (edge) c = at(Ir, lead); else if (pi[2] && (((x + y) % p === 0) || (((x - y) % p) + p) % p === 0)) c = at(Ir, lead);
      else { const u = (x - w / 2) / w, v = (y - h / 2) / h, cell = pi[2] ? hash(Math.floor((x + y) / p) * 9 + Math.floor((x - y) / p), 3, o.seed || 5) : 0;
        let t = pi[1] + dim + (u * 1.1 - v * 0.9 > 0.32 ? 0.9 : u * 1.1 - v * 0.9 < -0.4 ? -0.8 : 0) + (cell > 0.8 ? 0.8 : cell < 0.15 ? -0.7 : 0); if (o.fn) t += o.fn(x, y, i) || 0; c = at(pi[0], t); }
      T.px(x0 + x, y0 + y, c); } }
}
export const GP = (R, b, q = false) => [R, b, q];
// a plain stone-ringed lancet of glass: frame ring is drawn by the caller; here the field only. Returns the Glass with a diamond field in colours c
export function lancetGlass(T, cx, ys, hw, y1, o = {}) { const apex = Math.floor(ys - Math.sqrt(3) * hw) - 1, x0 = Math.floor(cx - hw), w = Math.ceil(hw * 2) + 1, h = y1 - apex, g = new Glass(w, h), L = lancet(cx, ys, hw);
  g.pred((x, y) => L(x + x0, y + apex), 1); const m = g.id.slice(); if (o.paint) { o.paint(g, x0, apex); for (let i = 0; i < m.length; i++) if (!m[i]) g.id[i] = 0; }
  g.render(T, x0, apex, o.pal || GPAL, { seed: o.seed || 5, dim: o.dim ?? 0, p: o.p || 6 }); return { g, x0, y0: apex }; }
// ids: 1 blue quarry ground, 2 blue plain, 3 red quarry, 4 gold, 5 violet quarry, 6 blue light, 7 red light, 8 gold light, 9 green (verdigris), 10 white-gold light
export const GPAL = [0, [E.glass, 2.3, true], [E.glass, 1.8], [E.glassR, 2.1, true], [E.glassG, 2.3], [E.glassV, 2.2, true], [E.glass, 3.4], [E.glassR, 3.1], [E.glassG, 3.5], [E.verdigris, 1.4, true], [E.glassG, 4.4]];
// painted figures and patterns for a lancet's Glass (local coordinates; ground is id 1)
export function glassPaint(kind, sd = 1) { return (g) => { const w = g.w, h = g.h, cx = (w - 1) / 2, mid = (y) => y;
  const flat = (p, i) => { for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g.get(x, y) === 1 && p(x, y)) g.set(x, y, i); };
  if (kind !== 'plain') flat((x) => x < 2 || x >= w - 2, 4);
  if (kind === 'medal') { const r = Math.min(Math.floor(w * 0.3), 11), n = Math.max(1, Math.floor((h - 12) / (r * 2 + 9))); for (let k = 0; k < n; k++) { const cy = 12 + r + k * (r * 2 + 9) + Math.floor((h - 14 - n * (r * 2 + 9)) / 2); flat((x, y) => Math.hypot(x - cx, y - cy) < r + 2, 3); flat((x, y) => Math.hypot(x - cx, y - cy) < r - 1, 6); flat((x, y) => Math.hypot(x - cx, y - cy) < r - 4, k % 2 ? 7 : 8); flat((x, y) => Math.abs(x - cx) < 1.2 && Math.abs(y - cy) < r - 2 || Math.abs(y - cy) < 1.2 && Math.abs(x - cx) < r - 2, 10); } }
  else if (kind === 'diaper') { flat((x, y) => ((Math.floor((x + y) / 10) + Math.floor((x - y + 400) / 10)) & 1) === 0, 3); flat((x, y) => { const a = (x + y) % 10, b2 = (x - y + 400) % 10; return Math.abs(a - 4.5) + Math.abs(b2 - 4.5) < 2.6 && ((Math.floor((x + y) / 10) + Math.floor((x - y + 400) / 10)) & 1) === 1; }, 8); }
  else if (kind === 'bands') { const bh = 14; flat((x, y) => (Math.floor(y / bh) & 1) === 0, 7); flat((x, y) => Math.floor(y / bh) % 4 === 1 && Math.hypot(x - cx, y % bh - 7) < 4, 8); flat((x, y) => Math.floor(y / bh) % 4 === 3 && Math.hypot(x - cx, y % bh - 7) < 4, 10); }
  else if (kind === 'lilies') { for (let k = 0; k * 20 + 14 < h; k++) { const yy = 10 + k * 20, xx = Math.round(cx + (k % 2 ? 2 : -2)); const L = (pts, i) => g.poly(pts.map(([a, b]) => [xx + a, yy + b]), i); L([[0, 0], [-3, 6], [0, 10], [3, 6]], 8); L([[-1, 6], [-6, 2], [-7, 8], [-2, 9]], 8); L([[1, 6], [6, 2], [7, 8], [2, 9]], 8); g.rect(xx - 3, yy + 10, 7, 2, 4); g.rect(xx, yy + 12, 1, 6, 9); } for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g.get(x, y) === 8 && !(m8(g, x, y))) g.set(x, y, 8); }
  else if (kind === 'saint' || kind === 'king' || kind === 'bishop' || kind === 'angel') { const hy = Math.round(h * 0.3), hr = Math.max(5, Math.round(w * 0.1)), ha = hr + 5, robe = kind === 'bishop' ? 7 : kind === 'king' ? 5 : 3, mant = kind === 'king' ? 3 : kind === 'bishop' ? 8 : 5, sw = Math.round(w * 0.2), hw2 = Math.round(w * 0.31);
    flat((x, y) => y > 1 && y < hy - ha + 2 && Math.abs(x - cx) < 3 + (hy - ha - y) * -0.5 + 3, 4);                                    // the little gable of the canopy over the head
    flat((x, y) => Math.hypot(x - cx, y - hy) < ha, 4); flat((x, y) => Math.hypot(x - cx, y - hy) < ha - 2, 6);                              // a halo ring round
    flat((x, y) => Math.hypot(x - cx, y - hy) < hr, 10); flat((x, y) => Math.abs(x - cx) < hr - 2 && y > hy + hr - 3 && y < hy + hr + 2, 10);
    if (kind === 'king') flat((x, y) => y < hy - hr + 2 && y > hy - hr - 3 && Math.abs(x - cx) < hr && (x + y) % 3 !== 0, 4);
    if (kind === 'bishop') flat((x, y) => y > hy - hr - 6 && y < hy - hr + 1 && Math.abs(x - cx) < hr - 1 - (hy - hr - 1 - y) * 0.4, 8);
    const sy = hy + hr + 3, foot = Math.round(h * 0.86);
    g.poly([[cx - 5, sy], [cx + 5, sy], [cx + sw, sy + 7], [cx + hw2, foot], [cx - hw2, foot], [cx - sw, sy + 7]], robe);                         // robe, shoulders to hem
    g.poly([[cx - 5, sy + 1], [cx - sw - 2, sy + 9], [cx - hw2 - 3, foot - 6], [cx - hw2 + 6, foot - 8], [cx - 6, sy + 16]], mant);          // a mantle down the left
    g.poly([[cx + 6, sy + 4], [cx + sw + 2, sy + 12], [cx + sw - 1, sy + 26], [cx + 7, sy + 24]], robe === 3 ? 5 : 3);                       // the right sleeve
    g.rect(cx + sw - 3, sy + 26, 5, 4, 10);                                                                                                // the hand, with a book or lily
    g.rect(cx + sw - 2, sy + 14, 2, 12, kind === 'bishop' ? 4 : 9); if (kind === 'bishop') g.ell(cx + sw - 1, sy + 12, 3, 3, 4); else g.poly([[cx + sw - 1, sy + 4], [cx + sw - 4, sy + 10], [cx + sw + 2, sy + 10]], 8);
    if (kind === 'angel') { g.poly([[cx - sw, sy + 2], [cx - w * 0.47, sy - 10], [cx - w * 0.45, sy + 30], [cx - sw, sy + 24]], 6); g.poly([[cx + sw, sy + 2], [cx + w * 0.47, sy - 10], [cx + w * 0.45, sy + 30], [cx + sw, sy + 24]], 6); }
    g.rect(Math.round(cx - hw2 - 2), foot, hw2 * 2 + 5, 3, 4); }
  else if (kind === 'tracery') { flat((x, y) => y < h * 0.25 && ((x + y) % 8 < 2 || (x - y + 400) % 8 < 2), 3); }
  if (sd % 3 === 0) flat((x, y) => y > h - 9 && y < h - 3 && x > 3 && x < w - 4 && (x % 8 < 4), 7); }; }
const m8 = () => false;
// ---------------------------------------------------------------- STONE
// a leaf capital band: crocket leaves splayed, lit on the right
export function leafCap(T, cx, y, w, h, R, b, sd = 1) { const x0 = Math.round(cx - w / 2);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = Math.floor((i + 1) / 3), q = (i + 1) % 3, hv = hash(k, 1, sd), notch = j > h * 0.45 && q === 1 && hv > 0.25, tip = j > h * 0.75 && q === 2;
    if (notch || tip && hv > 0.5) continue; let t = b + (q === 2 ? 1 : q === 0 ? -0.6 : 0.2) + (j < 2 ? 0.8 : j > h - 2 ? -1 : 0); T.px(x0 + i, y + j, at(R, t)); } }
// a clustered pier: a core shaft, a slim shaft each side, leaf capital, moulded base. Returns nothing; w is the core width
export function pier(T, cx, y0, y1, o = {}) { const R = o.R || E.marble, b = o.b ?? 4, w = o.w ?? 8, cap = o.cap ?? 10, bs = o.bs ?? 8, sd = o.seed || 1;
  for (const s of [-1, 1]) { const sx = cx + s * (w / 2 + 1); for (let y = y0 + cap - 2; y < y1 - bs + 2; y++) for (let i = 0; i < 3; i++) T.px(Math.round(sx - 1.5) + i, y, at(R, b - 0.5 + (i === 0 ? -1.2 : i === 2 ? 0.9 : 0.1))); }
  shaft(T, cx, y0, y1, w, R, b, { cap: 0, base: bs });
  for (let j = 0; j < cap; j++) { const gw = j < 2 ? w + 6 : j < cap - 2 ? w + 6 - Math.max(0, 2 - j) * 0 : w + 2; for (let i = 0; i < gw; i++) { const x = Math.round(cx - gw / 2) + i; if (j >= 3 && j < cap - 2) { const k = Math.floor(i / 3), q = i % 3, hv = hash(k, 2, sd); if (q === 1 && j > cap * 0.55 && hv > 0.3) continue; T.px(x, y0 + j, at(R, b + (q === 2 ? 1.2 : q === 0 ? -0.8 : 0.3) + (j === 3 ? 0.6 : 0))); } else T.px(x, y0 + j, at(R, b + (j === 0 ? 1.8 : j === 1 ? 0.8 : j === cap - 1 ? -1.8 : -0.6) + (i > gw * 0.7 ? 0.6 : 0))); } } }
// the span of one rib along a pointed arc: draws a rib of thickness t on whatever is there (stone ramp R, base b)
export function ribArc(T, cx, ys, hw, t, R, b, o = {}) { const L = lancet(cx, ys, hw), L2 = lancet(cx, ys, hw, t), y1 = o.y1 ?? ys;
  for (let y = Math.floor(ys - Math.sqrt(3) * (hw + t) - 2); y < y1; y++) for (let x = Math.floor(cx - hw - t - 1); x <= Math.ceil(cx + hw + t); x++) { if (!L2(x, y) || L(x, y)) continue; if (y + 0.5 >= ys && !o.legs) continue; const edgeIn = L(x - 1, y) || L(x + 1, y) || L(x, y + 1), edgeOut = !L2(x - 1, y) || !L2(x + 1, y) || !L2(x, y - 1);
    let tn = b + (x > cx ? 0.6 : -0.2) + (edgeIn ? 0.7 : 0) - (edgeOut && !edgeIn ? 1.2 : 0); if (!L(x, y - 1) && L2(x, y - 1) && x > cx - hw * 0.3) tn += 0.4; T.px(x, y, at(R, tn)); } }
// a roof boss: a rosette with a lily or a mask, hung on the rib crossing. r radius.
export function boss(T, cx, cy, r, R, b, o = {}) { T.ellipse(cx, cy, r, r, (x, y, u, v) => at(R, b + (u * 0.5 - v * 0.7 > 0.3 ? 1 : u * 0.5 - v * 0.7 < -0.4 ? -1.2 : 0) - (Math.hypot(u, v) > r - 1.2 ? 1 : 0)));
  const k = o.petals ?? 6; for (let i = 0; i < k; i++) { const a = i * Math.PI * 2 / k - Math.PI / 2, px = cx + Math.cos(a) * r * 0.55, py = cy + Math.sin(a) * r * 0.55; T.px(Math.round(px), Math.round(py), at(o.R2 || R, (o.b2 ?? b) + 1.6)); T.px(Math.round(px + Math.cos(a)), Math.round(py + Math.sin(a)), at(o.R2 || R, (o.b2 ?? b) + 0.6)); } T.px(cx, cy, at(o.R2 || Gd, o.R2 ? b + 2 : 4)); }
// a corbel: stepped, lit on the right
export function corbel(T, cx, y, w, h, R, b) { for (let j = 0; j < h; j++) { const hw = Math.max(1, Math.round(w / 2 * (1 - j / (h + 1) * 0.85))); for (let i = -hw; i <= hw; i++) T.px(cx + i, y + j, at(R, b + (j === 0 ? 1.4 : 0) + (i > hw * 0.3 ? 0.8 : i < -hw * 0.5 ? -0.8 : 0) - (j === h - 1 ? 0.8 : 0))); } }
// a crocketed pinnacle: a square shaft, a pyramid, crockets up the edges, a lily finial; h tall total, foot at yb
export function pinnacle(T, cx, yb, h, w, R, b) { const sh = Math.round(h * 0.42), py = yb - h; for (let j = 0; j < sh; j++) for (let i = 0; i < w; i++) T.px(cx - (w >> 1) + i, yb - sh + j, at(R, b + (i === 0 ? -1 : i >= w - 2 ? 1 : 0) + (j === 0 ? 0.8 : 0)));
  const pyh = h - sh - 4; for (let j = 0; j < pyh; j++) { const hw = Math.max(0, Math.round((w / 2 + 1) * (1 - j / pyh) + 0.3)); const y = yb - sh - pyh + j + 0; for (let i = -hw; i <= hw; i++) T.px(cx + i, y + 0, at(R, b + (i > 0 ? 0.8 : -0.4) + (i === -hw ? -0.6 : 0))); if (j > 1 && j < pyh - 2 && j % 4 === 2) { T.px(cx - hw - 1, y, at(R, b + 0.4)); T.px(cx + hw + 1, y, at(R, b + 1.4)); } }
  for (let j = 0; j < 4; j++) T.px(cx, py + j + 0, at(R, b + 1.4)); T.px(cx - 1, py + 2, at(R, b)); T.px(cx + 1, py + 2, at(R, b + 1)); }

// ---------------------------------------------------------------- WOOD, METAL, LIGHT
export const oak = (T, x, y, w, h, b = 3, o = {}) => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { let t = b + (i === 0 ? -1 : i >= w - 1 ? 0.6 : 0) + (j === 0 ? 1.2 : j === h - 1 ? -1.2 : 0); if (o.grain && (i + (o.sd || 0)) % o.grain === 0 && j > 0 && j < h - 1) t -= 0.7; T.px(x + i, y + j, at(Wd, t)); } };
// a perched raven (side view, facing dir): body, tail, head and beak, a blue sheen on the back
export function raven(T, x, y, s = 1, dir = 1) { const P = (px, py, c) => T.px(x + dir * px, y + py, c), I = E.iron;
  const rows = s >= 2 ? [[2, 4], [1, 6], [0, 8], [0, 8], [1, 7], [2, 5], [2, 4]] : [[1, 3], [0, 5], [0, 5], [1, 4], [1, 3]];
  rows.forEach(([a, b2], j) => { for (let i = a; i < b2; i++) P(i - 3, j - 2, at(I, 1 + (j === 0 ? 2 : j === 1 ? 1.2 : 0) + (i > b2 - 3 ? 0.4 : 0))); });
  const hs = s >= 2 ? 3 : 2; for (let j = 0; j < hs + 1; j++) for (let i = 0; i < hs + 1; i++) P(i + (s >= 2 ? 3 : 2), j - 4 + (s >= 2 ? 0 : 1), at(I, 1 + (j === 0 ? 1.6 : 0)));
  P((s >= 2 ? 3 : 2) + hs + 1, (s >= 2 ? -3 : -2), at(Bz, 3)); P((s >= 2 ? 3 : 2) + hs + 1, (s >= 2 ? -2 : -1), at(Bz, 2));
  const tl = s >= 2 ? 4 : 3; for (let i = 0; i < tl; i++) P(-4 - i, -1 + (i >> 1), at(I, 1 + (i === 0 ? 0.6 : 0))); P(-1, 2, at(I, 0.6)); P(1, 2, at(I, 0.6)); }
// a standing votive candle-stand: iron stem, a tray, n candles (each with a wick flame of 2 px); light is only a small warm patch
export function votiveStand(T, cx, yb, h, n, sd = 1) { for (let j = 0; j < h; j++) T.px(cx, yb - j, at(Ir, 2.6)); T.rect(cx - 3, yb - 2, 7, 2, at(Ir, 3)); T.rect(cx - 5, yb - h, 11, 2, at(Ir, 3.2)); T.rect(cx - 5, yb - h, 11, 1, at(Ir, 4.4));
  for (let k = 0; k < n; k++) { const px = cx - 4 + Math.round(k * 8 / Math.max(1, n - 1)), ch = 4 + Math.floor(hash(k, 4, sd) * 4); T.rect(px, yb - h - ch, 2, ch, at(Wx, 1.6 + (k & 1) * 0.5)); T.px(px, yb - h - ch - 1, at(Fl, 3.4)); T.px(px, yb - h - ch - 2, at(Fl, 2.2)); } }
// a pointed lily finial on a staff, etc.: a small gold fleur (5 px)
export const fleur = (T, x, y, R = Gd, b = 3) => { T.px(x, y, at(R, b + 1.2)); T.rect(x - 1, y + 1, 3, 1, at(R, b + 0.6)); T.px(x - 2, y + 2, at(R, b)); T.px(x + 2, y + 2, at(R, b + 1)); T.rect(x - 1, y + 2, 3, 2, at(R, b + 0.4)); T.rect(x - 2, y + 4, 5, 1, at(R, b - 0.8)); T.px(x, y + 5, at(R, b - 0.4)); };
// patches of glass-light thrown on stone: stone / marble / hall pixels inside a slanted parallelogram go to the blue-glass pool ramp (same index)
const POOLIDX = new Map(); for (const R of [E.stone, E.marble, E.hall, E.deep]) R.forEach((c, i) => { if (!POOLIDX.has(c)) POOLIDX.set(c, Math.min(i + (R === E.deep ? 1 : 0), 7)); });
export const toPool = (c, d = 0) => { const i = POOLIDX.get(c); return i === undefined ? c : E.pool[hat(i + d, 0, 7)]; };
export function glassLight(T, x, y, w, h, slant, d = 0) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = x + i + Math.round(j * slant), Y = y + j, c = T.get(X, Y); if (!(c >>> 24)) continue; const bd = (i === 0 || i === w - 1 || j === 0 || j === h - 1); if ((i + j) % 2 && bd) continue; T.px(X, Y, toPool(c, d)); } }
export const hat = (v, a, b) => Math.max(a, Math.min(b, v));
