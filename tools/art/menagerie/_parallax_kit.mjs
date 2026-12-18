// The Menagerie parallax kit: strips of 512 that wrap left-right (every Cv write wraps; every texture keyed on x modulo 512; every repeat pitch divides 512). The
// strips are painted with the bgobj kit's own builders (one landmark, one design: the big-top, the cage alcove, the aviary dome, the bird-cage tower, the keepers'
// bell tower, the wagon, the crane, the elephant arch, the fresco frieze, the tank, the kennel bay are the same in both).
// Depth is VALUE: a layer is fogged toward the wing's dark and snapped to master colours (`room(..., { fog })`), the farther the flatter and cooler.
// OPAQUE strips fill the whole band (bottom row and top-left corner opaque: r.par far layers and r.bands back walls). SILHOUETTES are wrapping masks over alpha sky
// on an opaque foot, painted in one of three depth palettes (far mean ~15, middle ~23, near ~30) with a third, lit value along their upper and right edges (the
// moon is the engine's: no strip paints one), interior structure kept as a step-lighter line where the builder drew a lit edge (`fromPaint`).
// Far doorways stay life size (never under 56); far lights are a dim pane, never a glow; one wind (from the right: pennants and smoke stream LEFT).
import * as K from './_bgobj_kit.mjs';
import { mix, bayer } from '../px.mjs';
export * from './_bgobj_kit.mjs';
export { K, mix, bayer };
const { Cv, archHole, at, hash, hx, pn, L, lit, W, Dp, Sk, Mi, St, Hl, Ir, Wd, Lp, Cp, Rb, Gb, Fc, Dt, Ru, Gl, Wt, Bz, Mo, Cd, Lf, Bk, Ea, Gd, Vg, Lt, Bn, GR, FS, SW, SA, CR, CO, FR, CY } = K;
export const Tx = (h) => new Cv(W, h, true);

// ---- depth: fog a painted layer toward a tone, snapping to master colours (warm stays in its family where it can) -----------------------------------------------------
const SET = []; for (const R of [Hl, Lp, Dp, St, Sk, Mi, Ir, Wd, Cp, Rb, Gb, Fc, Dt, Ru, Ea, Bk, Cd]) for (const c of R) SET.push([c, c & 255, (c >> 8) & 255, (c >> 16) & 255]);
const NN = new Map(); export const nearest = (c) => { let r = NN.get(c); if (r) return r; const R0 = c & 255, G = (c >> 8) & 255, B = (c >> 16) & 255; let best = 1e9; r = c; for (const [cc, a, b, d] of SET) { const e = (a - R0) ** 2 + (b - G) ** 2 + (d - B) ** 2; if (e < best) { best = e; r = cc; } } NN.set(c, r); return r; };
export const DARK = Dp[1];
export function fog(B, t, tone = DARK) { if (t <= 0) return; const cache = new Map(); for (let i = 0; i < B.d.length; i++) { const c = B.d[i]; if (!(c >>> 24)) continue; let r = cache.get(c); if (r === undefined) { r = nearest(mix(c, tone, t) | 0xff000000); cache.set(c, r); } B.d[i] = r; } }
export function comp(T, B) { for (let i = 0; i < B.d.length; i++) if (B.d[i] >>> 24) T.d[i] = B.d[i]; }
// an OPAQUE strip: ctx.layer(t, f) paints f(B, H) on a clear wrapping layer, fogs it by t, lays it over what is there, then its lights (B.L)
export const room = (H, fn, o = {}) => () => { const T = Tx(H); T.rect(0, 0, W, H, o.bg ?? Dp[0]);
  const ctx = { H, T, layer(t, f, tone) { const B = Tx(H); f(B, H); fog(B, t, tone ?? o.tone ?? DARK); comp(T, B); for (const l of B.L) l(T); return B; } };
  fn(ctx, H, T); if (o.foot !== false) foot(T, o.ft ?? 3); return T; };
// the strip's foot: the last rows a step darker in broken clusters (the floor line he stands before)
export function foot(T, n = 3) { for (let y = T.h - n; y < T.h; y++) for (let x = 0; x < W; x++) { const c = T.get(x, y); if (c >>> 24 && hx(x >> 2, y, 3) < 0.5 + (y - (T.h - n)) / n) T.px(x, y, lit(c, -1)); } }
// a floor band in SECTION at the foot (yTop..H): o.kind 'flags' (a 3 px lit slab layer with joints at varied pitch over bedding), 'sand', 'straw', 'boards'
export function floorBand(T, yTop, H, o = {}) { const sd = o.seed ?? 5, kind = o.kind ?? 'flags';
  if (kind === 'flags') { let x = 0, i = 0; const js = new Set(); while (x < W) { js.add(x); x += 24 + Math.floor(hash(i++, 1, sd) * 30); if (W - x < 18) break; }
    for (let y = yTop; y < H; y++) for (let x2 = 0; x2 < W; x2++) { const d = y - yTop; let c; if (d < 4) c = js.has(x2) ? at(FS, 1) : at(FS, d === 0 ? 3.4 : d === 3 ? 1.6 : 2.4); else c = at(CY, 1 + (hash(x2 >> 1, y >> 1, sd) > 0.8 ? -1 : 0)); T.px(x2, y, c); } }
  else if (kind === 'sand') { for (let y = yTop; y < H; y++) for (let x2 = 0; x2 < W; x2++) { const d = y - yTop; T.px(x2, y, at(SA, d === 0 ? 2.6 : 1.4 - (d > 3 ? 0.6 : 0) + (hash(x2 >> 1, y, sd) > 0.85 ? -1 : 0) + (pn(x2, y, 16, 4, sd) > 0.7 ? 0.6 : 0))); } }
  else if (kind === 'straw') { for (let y = yTop; y < H; y++) for (let x2 = 0; x2 < W; x2++) T.px(x2, y, at(CY, 1)); K.straw(T, 0, W, H, H - yTop + 2, { seed: sd, b: 2 }); }
  else if (kind === 'boards') { for (let y = yTop; y < H; y++) for (let x2 = 0; x2 < W; x2++) { const d = y - yTop; T.px(x2, y, at(Wd, d === 0 ? 3 : d === 1 ? 2 : 1.4 - (hash(x2 >> 3, y, sd) > 0.8 ? 0.6 : 0))); } } }

// ---- silhouettes ---------------------------------------------------------------------------------------------------------------------------------------------------
// three depth palettes: base mass, a deeper sub-layer behind it (v 2), hollows (v 4: openings, the dark between bars, a cage's dark inside), a lit inner line
// (detail), and the RIM: the moon is up to the right, so every upper and right-hand edge of a mass is one step up its own ramp, 1 px (far: the sky's own blues,
// about 17; mid: the hall's purple-grey, about 24; near: warm bark, about 30). A rope or a bar under 3 px thick takes no rim (it is not lit along its length).
export const SIL = {
  far: { 1: Sk[2], 2: Sk[1], 4: Sk[1], det: Sk[3], rim: Sk[3], foot: Sk[1] },
  mid: { 1: Hl[1], 2: Sk[2], 4: Dp[0], det: Hl[2], rim: Hl[2], foot: Dp[1] },
  near: { 1: Bk[2], 2: Dp[2], 4: Dp[1], det: Bk[3], rim: Bk[3], foot: Bk[1] },
};
export class Sil {
  constructor(H) { this.h = H; this.m = new Uint8Array(W * H); this.dt = new Uint8Array(W * H); }
  set(x, y, v = 1) { x = K.pmod(Math.floor(x), W); y = Math.floor(y); if (y >= 0 && y < this.h) this.m[y * W + x] = v; }
  get(x, y) { x = K.pmod(Math.floor(x), W); y = Math.floor(y); return y >= 0 && y < this.h ? this.m[y * W + x] : 0; }
  det(x, y, v = 1) { x = K.pmod(Math.floor(x), W); y = Math.floor(y); if (y >= 0 && y < this.h && this.m[y * W + x]) this.dt[y * W + x] = v; }
  rect(x0, y0, x1, y1, v = 1) { for (let y = Math.floor(y0); y < Math.ceil(y1); y++) for (let x = Math.floor(x0); x < Math.ceil(x1); x++) this.set(x, y, v); }
  poly(pts, v = 1) { let y0 = 1e9, y1 = -1e9; for (const p of pts) { y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); } for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) { const yc = y + 0.5, xs = []; for (let i = 0; i < pts.length; i++) { const a = pts[i], b = pts[(i + 1) % pts.length]; if ((a[1] <= yc && b[1] > yc) || (b[1] <= yc && a[1] > yc)) xs.push(a[0] + ((yc - a[1]) / (b[1] - a[1])) * (b[0] - a[0])); } xs.sort((p, q) => p - q); for (let k = 0; k + 1 < xs.length; k += 2) for (let x = Math.round(xs[k]); x < Math.round(xs[k + 1]); x++) this.set(x, y, v); } }
  ell(cx, cy, rx, ry, v = 1) { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) { const u = (x + 0.5 - cx) / rx, w = (y + 0.5 - cy) / ry; if (u * u + w * w <= 1) this.set(x, y, v); } }
  seg(x0, y0, x1, y1, w = 2, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 2) + 1; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) this.set(Math.round(x - w / 2 + j), Math.round(y - w / 2 + k), v); } }
  cat(x0, y0, x1, y1, sag, w = 1, v = 1) { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) * 1.5) + 1; for (let i = 0; i <= n; i++) { const t = i / n; for (let j = 0; j < w; j++) this.set(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * sag * t * (1 - t) + j, v); } }
  // a ragged ground line from the foot up to base - amp * noise
  ridge(base, amp, v = 1, sd = 1, sc = 64) { for (let x = 0; x < W; x++) { const top = Math.round(base - amp * pn(x, 0, sc, 1, sd) - amp * 0.35 * pn(x, 0, 16, 1, sd + 1)); for (let y = top; y < this.h; y++) this.set(x, y, v); } }
  paint(T, P, o = {}) { const rank = { 0: -1, 2: 0, 1: 1, 4: 2 };
    for (let y = 0; y < this.h; y++) for (let x = 0; x < W; x++) { const v = this.m[y * W + x]; if (!v) continue; let c = P[v] ?? P[1];
      if (v !== 4) { const up = this.get(x, y - 1), rt = this.get(x + 1, y), lo = (n) => rank[n] < rank[v] && n !== 4, rim = v === 2 ? P[1] : P.rim;
        if (lo(up) && !lo(this.get(x, y + 1)) && !lo(this.get(x, y + 2))) c = rim; else if (lo(rt) && !lo(this.get(x - 1, y)) && !lo(this.get(x - 2, y))) c = rim; else if (this.dt[y * W + x]) c = P.det; }
      T.px(x, y, c); } }
}
// a painted builder turned into a silhouette: every opaque pixel of src at (dx, dy) becomes value v; where the builder put a LIT edge (a pixel clearly lighter than
// the one below-left of it) a detail line; where it is near black, a hollow
export function fromPaint(S, src, dx, dy, v = 1, o = {}) { const th = o.lift ?? 14, hol = o.hollow ?? 13;
  for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) { const c = src.get(x, y); if (!(c >>> 24)) continue; const l = L(c);
    if (l < hol && o.holes !== false) { S.set(dx + x, dy + y, 4); continue; } S.set(dx + x, dy + y, v); const n = src.get(x - 1, y + 1); if (n >>> 24 && l - L(n) > th) S.det(dx + x, dy + y); } }
// a silhouette strip: fn(S, T, H) builds the mask (and may paint extras after via its return), painted in the depth palette, its foot opaque
// (`own`: the strip's own colours of that value, so no two strips at one depth are the same flat fill)
export const silStrip = (H, depth, fn, own = {}) => () => { const T = Tx(H), S = new Sil(H), P = { ...SIL[depth], ...own }, post = fn(S, T, H); for (let x = 0; x < W; x++) S.set(x, H - 1, S.get(x, H - 1) || 1); S.paint(T, P);
  if (typeof post === 'function') post(T, H, S); for (let x = 0; x < W; x++) if (!T.a(x, H - 1)) T.px(x, H - 1, P.foot); return T; };
// paint a builder on a scratch canvas (non-wrapping, w x h) so its picture can be turned into a silhouette
export function scratch(w, h, f) { const C = new Cv(w, h); f(C); return C; }
// a far DIM PANE (a lit window far off): two warm values, mullioned, never a glow
export function dimPane(T, x, y, w, h, o = {}) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) T.px(x + i, y + j, at(Wd, (j > h * 0.55 ? 2 : 1.6) + (o.b ?? 0))); if (w >= 5) for (let j = 0; j < h; j++) T.px(x + (w >> 1), y + j, Dp[1]); if (h >= 8) T.hline(x, x + w - 1, y + (h >> 1) - 1, Dp[1]); }
// a night sky painted opaque (for openings in opaque strips: held dim, banded, never a moon)
export function nightSky(T, x0, y0, x1, y1, o = {}) { const t0 = o.top ?? 1.2, t1 = o.bot ?? 3.2; for (let y = y0; y < y1; y++) { const q = (y - y0) / Math.max(1, y1 - y0), v = t0 + (t1 - t0) * q, k = Math.floor(v), fr = v - k; for (let x = x0; x < x1; x++) T.px(x, y, at(Sk, k + (fr > bayer(x, y) ? 1 : 0))); } }
// random RUBBLE walling (uncoursed gritstone: lumps of every size laid in rough lifts, pinned with small stones, clay mortar) - the kennels' and the pit-head's walls
export function rubble(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 8, per = o.period, b = o.b ?? 2.7, R = o.R ?? GR, M = o.mask, ok = (x, y) => y >= y0 && y < y1 && (per || (x >= x0 && x < x1)) && (!M || M(x, y));
  for (let y = y0; y < y1; y++) for (let x = per ? 0 : x0; x < (per ? per : x1); x++) if (ok(x, y)) T.px(x, y, at(CY, 1));
  let row = 0; for (let yb = y1; yb > y0 - 4; row++) { const lh = 7 + Math.floor(hash(row, 1, sd) * 7); let x = (per ? 0 : x0) - Math.floor(hash(row, 2, sd) * 10); const end = per ? x + per : x1 + 6;
    while (x < end) { let w = 8 + Math.floor(Math.pow(hash(x, row, sd + 3), 1.3) * 26); if (per && end - (x + w) < 8) w = end - x; const h = lh - Math.floor(hash(x, row, sd + 4) * 3), tilt = (hash(x, row, sd + 5) - 0.5) * 0.25, bv = b + (hash(x, row, sd + 6) > 0.8 ? 0.6 : hash(x, row, sd + 6) < 0.2 ? -0.6 : 0) + (pn(x, yb, 128, 64, sd + 7) - 0.5);
      for (let j = 0; j < h; j++) for (let i = 1; i < w; i++) { const xx = x + i, yy = yb - h + j + Math.round(tilt * (i - w / 2)); const ci = (i < 2 || i > w - 3) && (j < 1 || j > h - 2); if (ci || !ok(xx, yy)) continue;
        const u = i / w, v = j / h, s = 0.8 * (0.5 - v) + 0.6 * (u - 0.5) + 0.3 * (hash(xx >> 1, yy >> 1, sd + 8) - 0.5); T.px(xx, yy, at(R, bv + (s > 0.3 ? 1 : s < -0.32 ? -1 : 0))); }
      if (hash(x, row, sd + 9) > 0.7) { const px = x + w - 1, py = yb - Math.floor(h / 2); if (ok(px, py)) { T.px(px, py, at(R, b - 0.4)); T.px(px, py + 1, at(R, b - 1)); } }
      x += w + 1; } yb -= lh - 1; } }
// a timber ROOF TRUSS line at the top of a strip: a tie beam, joists or rafters seen end-on as dark mortises with the ends lit, boards over
export function joistBand(T, y, h, o = {}) { const sd = o.seed ?? 4, p = o.p ?? 32; for (let yy = 0; yy < y; yy++) for (let x = 0; x < W; x++) T.px(x, yy, at(Wd, 1 + ((x + yy * 0) % 23 === 0 ? -1 : 0) + (hash(x >> 4, yy >> 2, sd) > 0.85 ? -0.6 : 0)));
  K.beam(T, 0, W, y, h, { seed: sd, b: 2 }); for (let x = Math.floor(hash(1, 1, sd) * p); x < W; x += p) { K.box(T, x, y - 8, 9, 8, Wd, 1.8); T.hline(x, x + 8, y - 9, at(Wd, 0)); } }

// ---- the landmarks as SILHOUETTES, on the painted ones' own geometry (`domeRf`, `ogeeR`, the bell tower's and the cage tower's proportions) ---------------------------
// the AVIARY DOME: plinth and coping solid; the cage a SOLID mass (its dark inside, v4, hides whatever stands behind it): front ribs (v1) and back ribs between them
// (v2) crowding to the limbs, ring bars, its door frame; the bell finial; o.tree: a perch tree inside it as a back-layer shape
export function domeSil(S, cx, yb, o = {}) { const Rr = o.R ?? 70, pl = o.plinth ?? 12, hw = o.hw ?? 84, hd = o.hd ?? 92, n = o.n ?? 18, yW = yb - pl - hw, yD = yW - hd, rf = K.domeRf(Rr, yW, hd), dP = 2 * Math.PI / n;
  for (let y = yD; y < yb - pl; y++) { const r = rf(y); if (r >= 1) S.rect(Math.ceil(cx - r), y, cx + r, y + 1, 4); }
  if (o.tree !== false) { const C = new Cv(2 * Rr + 20, yb - yD + 4), ox = cx - Rr - 10, oy = yD; K.perchTree(C, Rr + 10 - Math.round(Rr * 0.2), yb - pl - oy, Math.round((hw + hd) * 0.72), { seed: o.seed ?? 4, w0: 5, b: 2 });
    for (let y = 0; y < C.h; y++) for (let x = 0; x < C.w; x++) if (C.a(x, y) && Math.abs(x + ox + 0.5 - cx) < rf(y + oy) - 2) S.set(ox + x, oy + y, 2); }
  for (const back of [true, false]) for (let k = 0; k < n; k++) { const phi = (k + (back ? 1 : 0.5)) * dP; if (back ? phi < Math.PI : phi > Math.PI) continue; for (let y = yD; y < yb - pl; y++) S.set(Math.round(cx + rf(y) * Math.cos(phi) - 0.5), y, back ? 2 : 1); }
  for (const ry of [yW, yW + Math.round(hw * 0.5), yD + Math.round(hd * 0.35), yD + Math.round(hd * 0.7)]) { const r = rf(ry); S.rect(Math.ceil(cx - r), ry, cx + r, ry + 2, 1); }
  for (let y = yD; y < yb - pl; y++) { const r = rf(y); if (r < 1) continue; S.set(Math.ceil(cx - r), y, 1); S.set(Math.ceil(cx + r) - 1, y, 1); if (r < 6) S.rect(Math.ceil(cx - r), y, cx + r, y + 1, 1); }
  S.rect(cx - Rr - 3, yb - pl, cx + Rr + 3, yb + 1, 1); S.rect(cx - Rr - 4, yb - pl - 3, cx + Rr + 4, yb - pl, 1); for (let x = cx - Rr; x < cx + Rr; x += 11 + (x % 3)) S.det(x, yb - pl + 4);
  if (o.door !== false) { const dx = cx + Math.round(Rr * (o.doorAt ?? -0.35)), dt = yb - pl - 72; S.rect(dx - 22, dt, dx - 19, yb - pl, 1); S.rect(dx + 20, dt, dx + 23, yb - pl, 1); S.rect(dx - 22, dt - 3, dx + 23, dt, 1); }
  const fy = yD + 2; S.ell(cx, fy - 3, 3, 3, 1); S.poly([[cx - 4, fy - 6], [cx - 2, fy - 13], [cx + 2, fy - 13], [cx + 4, fy - 6]], 1); S.rect(cx - 0.5, fy - 20, cx + 1, fy - 13, 1); return { yD, yW, rf }; }
// the BIRD-CAGE TOWER: the base solid (its door a hollow), the cage of round bars over its dark inside (v4: solid, nothing shows through) with its ring bands,
// the ogee cap solid, the hanging ring
export function cageTowerSil(S, cx, yb, o = {}) { const Rr = o.R ?? 34, hb = o.base ?? 84, hc = o.hc ?? 160, hcap = o.hcap ?? 46, n = o.n ?? 22, yC = yb - hb, yT = yC - hc, bw = Rr + 12, dP = 2 * Math.PI / n;
  S.rect(cx - bw, yC, cx + bw, yb + 1, 1); S.rect(cx - bw - 4, yC - 6, cx + bw + 4, yC, 1); const dh = archHole(cx, yb - 52, 20, yb); for (let y = yb - 72; y < yb; y++) for (let x = cx - 20; x < cx + 20; x++) if (dh(x, y)) S.set(x, y, 4);
  S.rect(cx - Rr, yT, cx + Rr, yC - 6, 4); for (let r = 0; r * 10 < hb; r++) S.det(cx - bw + 1, yb - r * 10 - 4); for (const back of [true, false]) for (let k = 0; k < n; k++) { const phi = (k + (back ? 1 : 0.5)) * dP; if (back ? phi < Math.PI : phi > Math.PI) continue; const x = Math.round(cx + Rr * Math.cos(phi) - 0.5); S.rect(x, yT, x + (back ? 1 : 2), yC - 6, back ? 2 : 1); }
  for (const ry of [yT + 4, yT + Math.round(hc * 0.33), yT + Math.round(hc * 0.66), yC - 9]) S.rect(cx - Rr, ry, cx + Rr, ry + 2, 1); S.rect(cx - Rr - 3, yT + 2, cx + Rr + 3, yT + 4, 1);
  for (let y = yT - hcap; y < yT + 2; y++) { const q = (yT + 2 - y) / (hcap + 2), r = K.ogeeR(q, Rr); S.rect(Math.ceil(cx - r), y, cx + r, y + 1, 1); if ((y - yT) % 9 === 0) S.det(cx + Math.round(r * 0.3), y); }
  for (let a = 0; a < 24; a++) { const th = a / 24 * Math.PI * 2; S.set(Math.round(cx + Math.cos(th) * 4), Math.round(yT - hcap - 5 + Math.sin(th) * 5), 1); } return { yT, yC }; }
// the KEEPERS' BELL TOWER: the shaft solid with its door and slits hollow, the belfry OPEN (posts, head beam, braces, rail and the bell on its headstock against the sky),
// the pyramid roof, the finial
export function bellTowerSil(S, cx, yb, o = {}) { const tw = o.w ?? 34, th = o.h ?? 190, bh = o.belfry ?? 46, roofH = o.roof ?? 44, yS = yb - th, yB = yS - 5 - bh;
  S.rect(cx - tw, yS, cx + tw, yb + 1, 1); S.rect(cx - tw - 4, yS - 5, cx + tw + 4, yS, 1); const dh = archHole(cx, yb - 52, 20, yb); for (let y = yb - 72; y < yb; y++) for (let x = cx - 20; x < cx + 20; x++) if (dh(x, y)) S.set(x, y, 4);
  for (const sy of [yb - 120, yb - 160]) if (sy > yS + 10) S.rect(cx - 2, sy - 12, cx + 2, sy + 12, 4); for (let r = 0; yb - r * 8 > yS; r++) if (r % 2) S.det(cx + tw - 2, yb - r * 8);
  for (const px of [cx - tw, cx + tw - 7]) S.rect(px, yB, px + 7, yS - 5, 1); S.rect(cx - tw - 2, yB, cx + tw + 2, yB + 6, 1); S.seg(cx - tw + 7, yB + 6, cx - tw + 18, yB + 17, 3, 1); S.seg(cx + tw - 7, yB + 6, cx + tw - 18, yB + 17, 3, 1);
  S.rect(cx - tw + 7, yS - 16, cx + tw - 7, yS - 12, 1); for (let x = cx - tw + 10; x < cx + tw - 8; x += 7) S.rect(x, yS - 12, x + 2, yS - 5, 1); S.rect(cx - 11, yB + 9, cx + 11, yB + 14, 1);
  const bH = o.bellH ?? 22; for (let j = 0; j < bH; j++) { const q = j / (bH - 1), hw = bH * (0.2 + 0.11 * Math.min(1, q / 0.16) + 0.03 * q + 0.19 * Math.pow(Math.max(0, (q - 0.6) / 0.4), 2)); S.rect(Math.floor(cx - hw), yB + 17 + j, Math.ceil(cx + hw), yB + 18 + j, 1); }
  const rw = tw + 8; S.poly([[cx - rw, yB + 1], [cx, yB - roofH], [cx + rw, yB + 1]], 1); for (let y = yB - roofH + 6; y < yB; y += 4) S.det(cx + Math.round((y - yB + roofH) / roofH * rw * 0.5), y);
  S.ell(cx, yB - roofH - 1, 3, 3, 1); S.poly([[cx - 4, yB - roofH - 3], [cx - 2, yB - roofH - 10], [cx + 2, yB - roofH - 10], [cx + 4, yB - roofH - 3]], 1); S.rect(cx - 0.5, yB - roofH - 18, cx + 1, yB - roofH - 10, 1); return { yB, yS }; }
