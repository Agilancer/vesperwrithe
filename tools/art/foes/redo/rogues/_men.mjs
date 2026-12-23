// The robbers of the Gallowswood (Footpad, Poacher, Waylayer, Hedge-Knife): what the four of them share. They are the
// four men of the old atlas, drawn again on Straker's measure: a skeleton of real lengths under the clothes, hands that
// close on things, and each stuff in its own hard-edged planes.
//   bodyOf(P, p)      the trunk's own space: x forward, y up from the hips, exactly the screen's pixels as he stands,
//                     carried round by his lean and curl, so what is drawn on the cloth stays on the cloth
//   shape(L, m, out, M, i, o)   a form drawn as an artist lassoes it: an outline, planes of tone, folds and seams, a lit
//                     edge toward the light and a shadow edge away from it
//   tube(L, a, b, prof, M, o)   a limb from its profile [[s, back, front], ...], lit by the one light at any angle, with a
//                     hand-drawn map of folds laid on it
//   rag(L, pts, w, M, o)   a tail of cloth along a line: folds that run its length and a torn end
//   lock(...)         a lock of fur; hand, boot, leg, arm; finish: no lone pixels, the moon down the back, the outline
import { PAL, LIGHT, add, sub, dir, len, clamp, lerp, hash, grid, R, ikp, Img, INK, stage, clip } from '../_kit.mjs';
import { turned } from '../servants/_springs.mjs';
import { rim, audit } from '../../../bosses/_forge.mjs';
import { clipBelow } from '../../../rig.mjs';
export { PAL, LIGHT, add, sub, dir, len, clamp, lerp, hash, grid, R, ikp, Img, INK };
const { PHOBOS: PH, FOLK, ENV, HERO, ARMS, FOES_GARRISON: FG, FOES_DEAD: FD, FOES_BEASTS: FB } = PAL;
// ---- the stuffs, each from its deepest shadow to its glint
export const GREEN = PH.forest, LEATHER = FOLK.apron, BOOT = PH.leather, JERKIN = PH.leather, WOOD = ENV.wood, SKIN = HERO.skin, LINEN = FG.linen, STEEL = HERO.steel, IRON = ENV.iron, BRASS = ENV.bronze, PEWTER = PH.bone, HIDE = FG.hide, BIRCH = FG.birch, SLATE = PH.plate, NIGHT = PH.black, MOSS = FG.moss, TEAL = HERO.coat, BLUE = PH.frost, RED = PH.blood, HAIR = HERO.hair, CREAM = FOLK.cream, GOLD = ENV.gold, FURB = [...PH.leather, FOLK.skinD[5]], FURG = PH.plate, PAD = PH.ash, SATCHEL = HERO.leather, BLACK = PH.black, GLOVE = PH.rag, ROPE = PH.rope;
export const at = (M, i) => M[clamp(Math.round(i), 0, M.length - 1)];
export const down = (M, n = 1) => M.map((_, i) => M[Math.max(0, i - n)]);
export const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
export const key = (o) => Object.fromEntries(Object.entries(o).flatMap(([k, [M, i0]]) => k.split('').map((c, i) => [c, M[i0 + i]])));   // { abc: [GREEN, 1] } -> a: GREEN[1], b: GREEN[2] ...
export const mk = (px, pal, piv) => ({ img: grid(rows(px), pal), piv });
export const stamp = (L, g, q, dx = 0, dy = 0) => L.blit(g.img, R(q[0]) - g.piv[0] + dx, R(q[1]) - g.piv[1] + dy);

// ---- the trunk's space
const rot = (x, y, a) => { const r = (a * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r); return [x * c + y * s, -x * s + y * c]; };
export function bodyOf(P, p, waist = 3) {
  const H = P([p.hip[0], -p.hip[1]]), curl = p.curl || 0, lean = p.lean || 0;
  const m = (x, y) => { let q = [x, y]; if (curl) { const k = clamp((y - waist) / 9); q = rot(x, y - waist, curl * k); q[1] += waist; } if (lean) q = rot(q[0], q[1], lean); return [H[0] + q[0], H[1] - q[1]]; };
  m.tilt = lean + curl; return m;
}
export const frameAt = (o, a = 0, flip = 1) => (x, y) => { const q = rot(x * flip, y, a); return [o[0] + q[0], o[1] - q[1]]; };   // a rigid part's own space: x forward, y up, a degrees pitched forward

// ---- a closed curve through points; a point [x, y, 1] is a corner
export function curved(pts, n = 4) {
  const out = [], m = pts.length, T = (i, o) => { const a = pts[(i + m - 1) % m], b = pts[i % m], c = pts[(i + 1) % m]; if (b[2]) return o ? [c[0] - b[0], c[1] - b[1]] : [b[0] - a[0], b[1] - a[1]]; return [(c[0] - a[0]) / 2, (c[1] - a[1]) / 2]; };
  for (let i = 0; i < m; i++) { const a = pts[i], b = pts[(i + 1) % m], u = T(i, 1), v = T((i + 1) % m, 0); for (let k = 0; k < n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t, h0 = 2 * t3 - 3 * t2 + 1, h1 = t3 - 2 * t2 + t, h2 = -2 * t3 + 3 * t2, h3 = t3 - t2; out.push([h0 * a[0] + h1 * u[0] + h2 * b[0] + h3 * v[0], h0 * a[1] + h1 * u[1] + h2 * b[1] + h3 * v[1]]); } }
  return out;
}
const ON = 0xffffffff;
// o: { planes: [[tone, pts, ramp?], ...], lines: [[tone, pts, ramp?], ...], top, front, back, under: the steps its edges take,
//      sharp: straight sides, only(x, y) }
export function shape(L, m, out, M, base, o = {}) {
  const mp = (l) => l.map((q) => { const r = m(q[0], q[1]); return q[2] ? [r[0], r[1], 1] : r; }), W = L.w, H = L.h, K = new Img(W, H), O = mp(out);
  K.poly(o.sharp ? O : curved(O), ON);
  let x0 = W, y0 = H, x1 = 0, y1 = 0; for (const q of O) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); } x0 = Math.max(1, Math.floor(x0) - 3); y0 = Math.max(1, Math.floor(y0) - 3); x1 = Math.min(W - 2, Math.ceil(x1) + 3); y1 = Math.min(H - 2, Math.ceil(y1) + 3);
  const T = new Map(), id = (x, y) => y * W + x;
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) if (K.a(x, y)) T.set(id(x, y), [base, M]);
  for (const [t, pts, Rp] of o.planes || []) { const Q = new Img(W, H), l = mp(pts); Q.poly(l.length > 3 && !o.sharp ? curved(l) : l, ON); for (const [k] of T) if (Q.d[k]) T.set(k, [t, Rp || M]); }
  const top = o.top ?? 1, fr = o.front ?? 0, bk = o.back ?? -1, un = o.under ?? -1;
  for (const [k, v] of T) { const x = k % W, y = (k / W) | 0; let d = 0; if (!K.a(x, y - 1)) d += top; else if (!K.a(x + 1, y)) d += fr; if (!K.a(x, y + 1)) d += un; else if (!K.a(x - 1, y)) d += bk; if (d) T.set(k, [v[0] + Math.sign(d), v[1]]); }
  for (const [t, pts, Rp] of o.lines || []) { const Q = new Img(W, H), l = mp(pts); for (let i = 0; i + 1 < l.length; i++) Q.line(Math.floor(l[i][0]), Math.floor(l[i][1]), Math.floor(l[i + 1][0]), Math.floor(l[i + 1][1]), ON); for (const [k] of T) if (Q.d[k]) T.set(k, [t, Rp || M]); }
  for (const [k, [t, Rp]] of T) { const x = k % W, y = (k / W) | 0; if (o.only && !o.only(x, y)) continue; L.px(x, y, at(Rp, t)); }
  return K;
}
// ---- light: how much of the key light (upper front) a surface turned this way takes
const litOf = (nx, ny, k) => ((nx * LIGHT[0] + ny * LIGHT[1]) * k + Math.sqrt(Math.max(0, 1 - k * k * 0.92)) * LIGHT[2] + 0.34) / 1.3;
const STEP = { '.': 0, '-': -1, '=': -2, '+': 1, '*': 2 };
const span = (prof, s) => { if (s <= prof[0][0]) return prof[0].slice(1); for (let i = 0; i + 1 < prof.length; i++) { const a = prof[i], b = prof[i + 1]; if (s <= b[0]) { const t = (s - a[0]) / (b[0] - a[0] || 1), e = t * t * (3 - 2 * t); return [lerp(a[1], b[1], e), lerp(a[2], b[2], e)]; } } return prof[prof.length - 1].slice(1); };
// a -> b: frame px. i: the ramp's place of the middle tone (one below it in the shadow, one and two above in the light)
export function tube(L, a, b, prof, M, i, o = {}) {
  const d = sub(b, a), n = len(d) || 1, u = [d[0] / n, d[1] / n], w = [u[1], -u[0]], c0 = o.cap0 ?? 0.5, c1 = o.cap1 ?? 0.5, g = 4 + Math.max(...prof.map((p) => Math.max(p[1], p[2])), c0, c1), th = o.th || [0.42, 0.74, 0.87], map = o.map;
  for (let y = Math.floor(Math.min(a[1], b[1]) - g); y <= Math.max(a[1], b[1]) + g; y++) for (let x = Math.floor(Math.min(a[0], b[0]) - g); x <= Math.max(a[0], b[0]) + g; x++) {
    const e = [x + 0.5 - a[0], y + 0.5 - a[1]], p = e[0] * u[0] + e[1] * u[1], t = e[0] * w[0] + e[1] * w[1], s = clamp(p / n), [bk, fr] = span(prof, s), h = t >= 0 ? fr : bk, k = t / (h || 0.01), ov = p < 0 ? -p / c0 : p > n ? (p - n) / c1 : 0;
    if (ov ? Math.hypot(k, ov) > 1 : Math.abs(k) > 1) continue;
    const lit = litOf(w[0], w[1], k); let v = lit < th[0] ? -1 : lit < th[1] ? 0 : lit < th[2] ? 1 : 2, Rp = M, base = i;
    if (map) { const r = map[clamp(Math.floor(s * map.length), 0, map.length - 1)]; v += STEP[r[clamp(Math.floor(((k + 1) / 2) * r.length), 0, r.length - 1)]] || 0; }
    if (o.mark) { const q = o.mark({ s, p, n, t, k, lit, v }); if (q === -99) continue; if (q) { if (Array.isArray(q)) { Rp = q[0]; base = q[1]; if (q[2] !== undefined) v = q[2]; } else v += q; } }
    L.px(x, y, at(Rp, base + v));
  }
}
// ---- a strip of cloth along pts (frame px): ws the half-width at each point, folds: tones across it (back edge to front
// or, where it lies level, under edge to top), ends: how far down each column of it still hangs (0..1), so it is torn
export function rag(L, pts, ws, M, folds, ends = [1], o = {}) {
  const N = []; for (let a = 0; a + 1 < pts.length; a++) { const p0 = pts[Math.max(0, a - 1)], p1 = pts[a], p2 = pts[a + 1], p3 = pts[Math.min(pts.length - 1, a + 2)], m = Math.max(2, Math.ceil(len(sub(p2, p1)) * 2.5)); for (let k = 0; k < m; k++) { const t = k / m, t2 = t * t, t3 = t2 * t; N.push([...[0, 1].map((c) => 0.5 * (2 * p1[c] + (p2[c] - p0[c]) * t + (2 * p0[c] - 5 * p1[c] + 4 * p2[c] - p3[c]) * t2 + (3 * p1[c] - p0[c] - 3 * p2[c] + p3[c]) * t3)), lerp(ws[a], ws[a + 1], t)]); } }
  const n = N.length, F = folds.length, T = new Img(L.w, L.h); let x0 = 1e9, x1 = 0, y0 = 1e9, y1 = 0;
  for (let j = 0; j < n; j++) { const q = N[j], a = N[Math.max(0, j - 2)], b = N[Math.min(n - 1, j + 2)], d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(...d) || 1, w = [d[1] / l, -d[0] / l], s = j / n, h = q[2];
    for (let t = -h; t <= h; t += 0.3) { const k = (t / (h || 1) + 1) / 2, e = ends[clamp(Math.floor(k * ends.length), 0, ends.length - 1)]; if (s > e) continue; let c = +folds[clamp(Math.floor(k * F), 0, F - 1)]; if (o.shade) c += o.shade(s, k); if (s > e - 0.12) c += o.tip ?? 0; const x = Math.floor(q[0] + w[0] * t), y = Math.floor(q[1] + w[1] * t); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); T.px(x, y, at(M, c)); } }
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { let c = T.get(x, y); if (!c) { const near = [T.get(x - 1, y), T.get(x + 1, y), T.get(x, y - 1), T.get(x, y + 1)].filter(Boolean); if (near.length >= 3) c = near[0]; } if (c) L.px(x, y, c); }
}
// ---- a lock of fur: from its root it swells, bends and comes to a point; the light on its back, a dark root under it
export function lock(L, q, a, n, w, M, i, o = {}) {
  const b = o.bend ?? 14, mid = add(q, dir(a), n * 0.55), end = add(mid, dir(a - b), n * 0.5);
  rag(L, [q, mid, end], [w * 0.75, w, 0.4], M, o.folds || [i - 1, i, i + 1], [1], { shade: o.shade });
}
// ---- a pelt over the shoulders: rings of locks about c (the body's own space), each ring lying over the next one out; a
// lock is broad at its root and comes to a point, lit on the side toward the light, dark in the parting behind it.
// tiers, the innermost first: [r where it begins to narrow, r of its points, degrees to a lock, offset]
export function pelt(L, m, M, i, { c, tiers, a0 = -180, a1 = 180, sx = 1, sy = 1, up = sy, sway = 0 }) {
  const o = m(...c), px = m(c[0] + 1, c[1]), py = m(c[0], c[1] + 1), ex = sub(px, o), ey = sub(py, o), RR = Math.ceil(tiers[tiers.length - 1][1] * Math.max(sx, sy) * 1.2) + 2, edge = ([r0, r1, da, off], th, r) => { const u = (th + off) / da, k = Math.floor(u), e = r1 * (0.92 + 0.16 * hash(k * 7 + 3, da)), q = (r - r0) / (e - r0), fr = u - k - 0.5 + sway * Math.max(0, q); return [q <= 0 || (q <= 1 && Math.abs(fr) <= 0.5 * Math.pow(1 - q, 0.5)), fr, q]; };
  for (let y = Math.floor(o[1]) - RR; y <= o[1] + RR; y++) for (let x = Math.floor(o[0]) - RR; x <= o[0] + RR; x++) {
    const d = [x + 0.5 - o[0], y + 0.5 - o[1]], X = (d[0] * ex[0] + d[1] * ex[1]) / sx, Y0 = d[0] * ey[0] + d[1] * ey[1], Y = Y0 / (Y0 > 0 ? up : sy), r = Math.hypot(X, Y), th = (Math.atan2(X, -Y) * 180) / Math.PI; if (th < a0 || th > a1) continue;
    for (let j = 0; j < tiers.length; j++) { const [on, fr, q] = edge(tiers[j], th, r); if (!on) continue;
      const nl = r > 0.5 ? (X * 0.6 + Y * 0.8) / r : 1; let v = fr > 0.1 ? 1 : fr < -0.24 ? -1 : 0; if (r > 3) v += nl > 0.45 ? 1 : nl < -0.75 ? -1 : 0; if (j && (edge(tiers[j - 1], th, r - 1.2)[0])) v = -1; if (q > 0.6 && v < 0) v = 0; L.px(x, y, at(M, i + v)); break; }
  }
}
// ---- a hem: one pixel of it along the foot of a skirt's own mask (what shape gave back), from its back edge to its front
export function hem(L, K, M, tones, y0) { const xs = []; for (let x = 0; x < K.w; x++) { let b = -1; for (let y = K.h - 1; y >= y0; y--) if (K.a(x, y)) { b = y; break; } if (b >= 0) xs.push([x, b]); } xs.forEach(([x, y], i) => L.px(x, y, at(M, tones[Math.min(tones.length - 1, Math.floor((i / xs.length) * tones.length))]))); }
// ---- a torn strip of cloak: it narrows to a point, with a nick in it
export function strip(L, pts, w, M, folds, o = {}) { const n = pts.length - 1; rag(L, pts, pts.map((_, i) => Math.max(0.5, w * Math.min(0.7 + i * 0.35, 1.05 - 0.9 * Math.max(0, (i / n - 0.45) / 0.55)))), M, folds, [1], o); }
// ---- a part laid over the rest: where it hides something it leaves a line of that thing's own darkest tone on the shadow
// side, and its shadow falls a step deep on what lies just under and behind it
const RAMPS = [PH.forest, PH.leather, FOLK.apron, HERO.coat, PH.blood, PH.frost, FG.linen, HERO.skin, ENV.wood, FOLK.cream, PH.plate, PH.ash, PH.rag, FG.ash, FG.wine, HERO.leather, HERO.hair, ENV.gold, ENV.bronze, FG.steel, PH.black, HERO.steel, PH.bone, FG.hide, FG.birch, FG.moss, FG.teal, FG.mustard, FB.leaf], OF = new Map(); for (const r of RAMPS) r.forEach((c, i) => { if (!OF.has(c)) OF.set(c, [r, i]); });
export function face(st, g, q, o) { lay(st, (L) => stamp(L, g, q), o); st.face = { g: g.img, x: R(q[0]) - g.piv[0], y: R(q[1]) - g.piv[1] }; }   // a head: whatever the finishing does, its pixels are put back as they were drawn (finish)
export function lay(st, draw, o = {}) {
  const F = st.frame, L = F.layer(), W = F.w, H = F.h, I = F.img, A = (x, y) => (x >= 0 && y >= 0 && x < W && y < H ? L.d[y * W + x] >>> 24 : 0), cast = o.cast ?? 1; draw(L);
  if (o.sep) for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const c = I.d[y * W + x]; if (!(c >>> 24) || A(x, y)) continue; const r = OF.get(c);
    if (A(x + 1, y) || A(x, y - 1)) I.d[y * W + x] = r ? r[0][0] : INK; else if (r && cast && (A(x, y - 2) || (cast > 1 && A(x, y - 3)) || A(x + 2, y))) I.d[y * W + x] = r[0][Math.max(0, r[1] - 1)]; }
  I.blit(L, 0, 0);
}
// ---- the air a swung thing has come through: a hard crescent about c (frame px), widest where the thing is now, its inner
// side breaking into rings of speed; T: [edge, body, shade]
export function sweep(L, c, r, a0, a1, w, T) {
  for (let y = Math.floor(c[1] - r - 2); y <= c[1] + r + 2; y++) for (let x = Math.floor(c[0] - r - 2); x <= c[0] + r + 2; x++) {
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1], d = Math.hypot(dx, dy); let a = (Math.atan2(dx, dy) * 180) / Math.PI; while (a < Math.min(a0, a1) - 60) a += 360; const t = (a - a0) / (a1 - a0); if (t < 0 || t > 1) continue;
    const h = w * Math.min(1, 0.12 + t * 1.05), u = r - d; if (u < 0 || u > h) continue; const ring = Math.floor(u); if (ring >= 2 && t < 0.16 + 0.11 * ring + (ring % 2 ? 0.08 : 0)) continue;
    L.px(x, y, ring < 1 ? T[0] : ring < 1 + h * 0.42 ? T[1] : T[2]);
  }
}
// ---- a leg: hip and ankle (frame px), knee forward
// f: [x, height, pitch]: the foot; pitch: degrees the toe is down (heel lifted), minus: the toe is up. A sole never goes into the floor
export const legOf = (P, hip, dx, f, B) => { const a = ((f[2] || 0) * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a), up = Math.max(0, (s > 0 ? 7.4 * s : -3.2 * s) + 4 * c - 4 - f[1]), r = add(hip, [dx, 0]), q = ikp(r, P([f[0], -f[1] - 4 - up]), B.TH, B.SH, f[3] || -1); return { r, kn: q.mid, an: q.end, pitch: f[2] || 0 }; };
export const armTo = (sh, q, B, bend = 1) => { const r = ikp(sh, q, B.UA, B.FA, bend); return { sh, el: r.mid, wr: r.end }; };
// S: { cloth, ci, thigh, tmap, boot, bi, shaft, top (0..1 down the shin where the boot begins), cuff, knee(L, g, far) }
export function leg(L, g, S, far = 0) {
  const D = (M) => (far ? down(M, far) : M), BT = D(S.boot), CL = D(S.cloth), a = add(g.kn, sub(g.an, g.kn), S.top), up = sub(g.an, g.kn), n = len(up);
  tube(L, g.kn, g.an, S.calf || [[0, 3.2, 3], [1, 2.2, 2.2]], CL, S.ci, { cap0: 3 });
  if (S.under) S.under(L, g, far);
  const fm = frameAt(g.an, g.pitch);   // the boot's foot: a heel, an instep that creases, a worn toe
  shape(L, fm, [[-3, 3, 1], [2.8, 3, 1], [3.4, 0.4], [6.2, -0.8], [7.8, -2.2], [8, -4, 1], [-3.2, -4, 1]], BT, S.bi, { planes: [[S.bi - 1, [[-4, 3], [-1.4, 3], [-1.8, -1], [-1, -4], [-4, -4]]], [S.bi + 1, [[3.6, 0.6], [6.8, -0.4], [8.6, -2], [6, -1.8], [3, -0.6]]]], lines: [[S.bi - 1, [[1.4, 1.4], [3.2, 0]]], [0, [[-3.6, -3.4], [8.4, -3.4]]]], top: 1, under: -2, back: -1 });
  tube(L, a, add(g.an, [0, 0.6]), S.shaft, BT, S.bi, { map: S.smap, cap0: 0, cap1: 0.4 });
  if (S.cuff) { const e = add(a, up, S.cuff / n), h = S.shaft[0], z = S.cuffW ?? 0.8; tube(L, add(a, up, -0.6 / n), e, [[0, h[1] + z, h[2] + z], [1, h[1] + z + 0.3, h[2] + z + 0.3]], BT, S.bi + 1, { cap0: 0, cap1: 0, mark: ({ p, n: N }) => (p > N - 1 ? -2 : 0) }); }
  tube(L, g.r, g.kn, S.thigh, CL, S.ci, { th: [0.44, 0.76, 0.9], map: S.tmap, cap0: 3, cap1: S.kcap ?? 2.6 });
  if (S.knee) S.knee(L, g, far);
}
// eight keys of a walk: a planted foot goes straight back s px a key, and is lifted on its way forward
const PACE = [2, 1, 0, -1, -2, -1.5, 0.1, 1.6], LIFT = [0, 0, 0, 0, 1, 4, 5, 2.5], TURN = [-14, 0, 0, 0, 22, 34, 8, -12];
export const walkKey = (j, s, nx, fx, lift = 1) => { const q = (j + 4) % 8; return { fn: [nx + s * PACE[j], LIFT[j] * lift, TURN[j]], ff: [fx + s * PACE[q], LIFT[q] * lift, TURN[q]] }; };

// ---- finishing: the same passes for all four
function calm(img, keep) {
  let left = 1; for (let pass = 0; pass < 5 && left; pass++) { const src = img.d.slice(), w = img.w, G = (x, y) => (x < 0 || y < 0 || x >= w || y >= img.h ? 0 : src[y * w + x]); left = 0;
    for (let y = 0; y < img.h; y++) for (let x = 0; x < w; x++) { const c = G(x, y); if (!(c >>> 24) || keep(c)) continue; let same = 0; const seen = new Map();
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const q = G(x + i, y + j); if (q === c) same++; else if (q >>> 24 && !keep(q)) seen.set(q, (seen.get(q) || 0) + (!i || !j ? 2 : 1)); }
      if (same || !seen.size) continue; let best = c, n = 0; for (const [q, k] of seen) if (k > n) { n = k; best = q; } img.d[y * w + x] = best; left++; } }
}
const MOON = [HERO.steel[1], HERO.steel[2]];
// the moon behind him: a cold line down his back, broken where the form turns under; never on what he carries (keep)
function moon(img, oy, keep, o) {
  const src = Img.from(img), on = new Map(), ok = (x, y) => src.a(x, y) && !src.a(x - 1, y) && !src.a(x - 2, y) && src.a(x + 1, y) && src.a(x + 2, y) && src.a(x, y + 1) && !keep(src.get(x, y)) && src.get(x, y) !== INK;
  for (let y = oy - (o.nape ?? 46); y < oy - (o.foot ?? 27); y++) for (let x = 2; x < Math.min(img.w - 3, o.max ?? 1e9); x++) if (ok(x, y)) on.set(y * img.w + x, 0);
  for (const [k] of on) { if (on.get(k)) continue; const run = [k]; on.set(k, 1); for (let q = k; ;) { const nx = [q + img.w, q + img.w - 1, q + img.w + 1].find((z) => on.get(z) === 0); if (nx === undefined) break; on.set(nx, 1); run.push(nx); q = nx; } if (run.length < 4 || Math.abs((run[run.length - 1] % img.w) - (k % img.w)) > run.length * 0.45) continue;
    run.forEach((q, i) => { if (i % 10 > 6) return; const x = q % img.w, y = (q / img.w) | 0; img.px(x, y, MOON[oy - y > (o.bright ?? 52) && i > 0 && i < run.length - 1 ? 1 : 0]); }); }
}
export function finish(st, o = {}) {
  const F = st.frame, keep = o.keep || (() => false), hold = o.hold || (() => false), under = F.oy + (o.low || 0); clipBelow(F.img, under);   // (low: how far below its feet a flying kind's wing tips may hang)
  const own = [], hd = st.face; if (hd) for (let y = 0; y < hd.g.h; y++) for (let x = 0; x < hd.g.w; x++) { const c = hd.g.d[y * hd.g.w + x], X = hd.x + x, Y = hd.y + y; if (c >>> 24 && F.img.get(X, Y) === c) own.push([X, Y, c]); }
  calm(F.img, keep); rim(F.img, { cap: 1, keep: (c) => c === INK || keep(c) || hold(c) }); moon(F.img, F.oy, (c) => keep(c) || hold(c), { max: F.ox + (o.back ?? 2), bright: o.bright, nape: o.nape, foot: o.foot }); calm(F.img, keep); for (const [x, y, c] of own) F.img.px(x, y, c);
  const a = audit(F.img); F.finish({}); if (o.after) o.after(F.img); if (o.air) { const L = new Img(F.img.w, F.img.h); o.air(L); F.img.blit(L, 0, 0, { under: true }); } clipBelow(F.img, under);
  return { F, boxes: st.boxes, body: o.body, anch: o.anch, tip: o.tip || [0, -30], lone: (100 * a.orphan) / a.n, off: a.offs };
}

// where he can be struck in this key: from his hips out to the front of his face, as high as his crown (the kind's own
// narrow box stays the one that touches; see e.box in src/foes/redo/_rogues.js). nk: where the head is pinned
export const bodyBox = (K, st, nk, g) => { const hi = clamp(R(nk[0]) - st.frame.ox + g.img.w - g.piv[0] - 1, K.w, 24), lo = Math.max(-K.w, hi - 24), top = clamp(st.frame.oy - R(nk[1]) + g.piv[1], 26, K.h); return [lo, -top, hi - lo, top]; };

// ---- cloth lies on the floor, it does not go through it
export const onFloor = (st, l, h = 1.5) => l.map((q) => [q[0], Math.min(q[1], st.frame.oy - h)]);
// a hand-pixelled part laid over by whole quarters (a man on his back): q quarter turns clockwise, its pivot with it
export const quarter = (g, q) => { let [x, y] = g.piv, w = g.img.w, h = g.img.h; for (let k = 0; k < (q & 3); k++) { [x, y] = [h - 1 - y, x]; [w, h] = [h, w]; } return { img: turned(g.img, q), piv: [x, y] }; };
export const mirrored = (g) => { const o = new Img(g.img.w, g.img.h); for (let y = 0; y < o.h; y++) for (let x = 0; x < o.w; x++) o.d[y * o.w + o.w - 1 - x] = g.img.d[y * o.w + x]; return { img: o, piv: [o.w - 1 - g.piv[0], g.piv[1]] }; };
// the air behind a thing driven straight: a hard wedge n px long, w wide at the thing, its tail in two broken lines
export function dart(L, tip, a, n, w, T) {
  const u = dir(a), v = [u[1], -u[0]]; for (let y = Math.floor(tip[1] - n - 3); y <= tip[1] + n + 3; y++) for (let x = Math.floor(tip[0] - n - 3); x <= tip[0] + n + 3; x++) {
    const d = [x + 0.5 - tip[0], y + 0.5 - tip[1]], s = -(d[0] * u[0] + d[1] * u[1]), t = d[0] * v[0] + d[1] * v[1]; if (s < 0 || s > n) continue; const h = (w / 2) * (1 - 0.55 * (s / n)), k = Math.abs(t) / h; if (k > 1) continue;
    if (s > n * 0.55 && k < 0.45) continue; if (s > n * 0.8 && t > 0) continue; L.px(x, y, k > 0.55 && s < n * 0.5 ? T[0] : s < n * 0.3 ? T[1] : T[2]);
  }
}
// dust kicked out of the road, a hard-edged puff in three tones: q frame px, r its size, on the floor
export function puff(L, q, r, T) { for (const [dx, dy, k, c] of [[0, 0, 1, 0], [-1.1, 0.2, 0.7, 0], [1.2, 0.1, 0.75, 0], [0.2, -0.5, 0.66, 1], [-0.9, -0.1, 0.42, 1], [1.1, -0.3, 0.42, 1], [0.4, -0.8, 0.34, 2]]) { const x0 = q[0] + dx * r, y0 = q[1] + dy * r - r * 0.4, h = k * r; for (let y = Math.floor(y0 - h); y <= Math.min(q[1], y0 + h); y++) for (let x = Math.floor(x0 - h); x <= x0 + h; x++) if (Math.hypot(x + 0.5 - x0, (y + 0.5 - y0) * 1.2) < h) L.px(x, y, T[c]); } }
// ---- a missile painted at n angles round the circle (0 along +x, then clockwise as he sees it); draw(L, middle, dir angle)
export const missile = (n, draw) => Array.from({ length: n }, (_, i) => { const st = stage({ w: 8, h: 58, n: 7 }, { name: 's', j: i }), c = st.P([0, -60]); st.part((L) => draw(L, c, 90 - (i * 360) / n, i)); st.frame.finish({}); return { img: st.frame.img, ox: st.frame.ox, oy: st.frame.oy - 60 }; });
// ---- a table of clips to what the pack wants. c: { keys: [{ dur, p }], loop, ev: { key: name }, hit: { key: box }, pt: { key: point },
// adv, ... }; boxes come from the slices the painter lays along the smear unless the table names them
export function bakeClips(K, paint, table) {
  const out = {}; for (const [name, c] of Object.entries(table)) { const { keys, loop, ev, hit, pt, live, ...rest } = c;
    const r = clip(K, name, keys.length, keys.map((q) => q.dur), (st, f) => paint(st, f, keys[f.j].p), { loop, ev, live: live || (hit ? Object.keys(hit).map(Number) : []) });
    if (hit) r.hit = hit; if (pt) r.pt = { ...r.pt, ...pt }; out[name] = Object.assign(r, rest); }
  return out;
}
