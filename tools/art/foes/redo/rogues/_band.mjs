// The robbers of the Gallowswood (the Gallows Footpad, the Poacher, the Waylayer, the Hedge-Knife): what the four of
// them share. One camp: the same grey-brown mud to the knee, the same undyed stuff patched with whatever came to hand,
// and one red cloak. It was somebody's. They cut it in four, and each has tied his share to the thing he will hurt you
// with: so wherever there is red on them, that is the place to watch.
//   curve / hide      a bent spine and the mass hung on it, painted in body space so that what is on the cloth stays on it
//   limb(L, a, b, prof, mat, o)   a limb from its own profile [[s 0..1, back, front], ...], shaded by one light and then
//                     marked by a hand-drawn map of steps up and down (muscle, seam, fold), so it is right at any angle
//   fall / tail       cloth that hangs plumb; frond: a spray of dead bracken; rope, rag
//   finish            no lone pixels, the moon along the top, the outline
import { PAL, LIGHT, add, sub, dir, len, clamp, lerp, hash, grid, R, ikp } from '../_kit.mjs';
import { rim, audit } from '../../../bosses/_forge.mjs';
import { clipBelow } from '../../../rig.mjs';
export const INK = PAL.INK, Z = PAL.ZOMBIE;
export const RED = PAL.ENV.carpet, MUD = [PAL.ENV.earth[1], Z.dirt[1], Z.dirt[2], Z.dirt[3], Z.dirt[4]], ROPE = PAL.FOES_DEAD.hemp, HIDE = PAL.FOES_GARRISON.hide, WOOD = PAL.ENV.wood, IRON = PAL.ENV.iron, STEEL = PAL.HERO.steel, LINEN = PAL.ARMS.linen, SKIN = PAL.FOES_DEAD.skin;
export const darker = (Rp, n = 1) => Rp.map((_, i) => Rp[Math.max(0, i - n)]);
export const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
export const mk = (o, pal) => ({ ...o, img: grid(rows(o.px), pal) });
// a palette of digits for one ramp, with more letters laid on: dig(SKIN, { r: RED[3] })
export const dig = (Rp, more = {}) => ({ ...Object.fromEntries(Rp.map((c, i) => [i, c])), k: INK, ...more });

// ---- light: how much of the one key light (upper front) a surface turned this way takes, 0..1
const litOf = (nx, ny, k) => ((nx * LIGHT[0] + ny * LIGHT[1]) * k + Math.sqrt(Math.max(0, 1 - k * k * 0.92)) * LIGHT[2] + 0.34) / 1.3;
const STEP = { '.': 0, '-': -1, '=': -2, '+': 1, '*': 2, ' ': 0 };
const cell = (m, u, v) => { const r = m[clamp(Math.floor(v * m.length), 0, m.length - 1)]; return r[clamp(Math.floor(u * r.length), 0, r.length - 1)]; };
// ---- the spine
export function curve(p, segs) {
  const raw = [p]; let q = p; for (const [l, a] of segs) { q = add(q, dir(a), l); raw.push(q); }
  const out = []; for (let i = 0; i + 1 < raw.length; i++) {
    const a = raw[Math.max(0, i - 1)], b = raw[i], c = raw[i + 1], d = raw[Math.min(raw.length - 1, i + 2)], n = Math.max(2, Math.ceil(len(sub(c, b)) * 2));
    for (let k = i ? 1 : 0; k <= n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t2 + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t3))); }
  }
  let u = 0; return out.map((o, i) => { const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)], d = sub(b, a), l = len(d) || 1; if (i) u += len(sub(o, out[i - 1])); return { p: o, t: [d[0] / l, d[1] / l], n: [-d[1] / l, d[0] / l], u }; });
}
export const spine = (P, p, SP) => { const n = SP.length, tot = SP.reduce((a, b) => a + b, 0); let u = 0; return curve(P([p.hip[0], -p.hip[1]]), SP.map((l) => { const t = (u + l * 0.3) / tot; u += l; return [l, 180 - p.lean - p.curl * t * t * (1.6 - 0.6 * t)]; })); };
export const girth = (keys) => (u) => { if (u <= keys[0][0]) return keys[0].slice(1); for (let i = 0; i + 1 < keys.length; i++) { const a = keys[i], b = keys[i + 1]; if (u <= b[0]) { const t = (u - a[0]) / (b[0] - a[0] || 1), s = t * t * (3 - 2 * t); return [lerp(a[1], b[1], s), lerp(a[2], b[2], s)]; } } return keys[keys.length - 1].slice(1); };
export const nodeAt = (C, u) => { let b = C[0]; for (const c of C) if (Math.abs(c.u - u) < Math.abs(b.u - u)) b = c; return b; };
export const off = (c, d, s = 0) => [c.p[0] + c.n[0] * d + c.t[0] * s, c.p[1] + c.n[1] * d + c.t[1] * s];
// shade({ u, v (-1 back .. 1 front), d (px off the spine), lit, x, y }) -> a colour, or 0
export function hide(L, C, g, shade, o = {}) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const c of C) { const [b, f] = g(c.u), m = Math.max(b, f) + 1; x0 = Math.min(x0, c.p[0] - m); x1 = Math.max(x1, c.p[0] + m); y0 = Math.min(y0, c.p[1] - m); y1 = Math.max(y1, c.p[1] + m); }
  const last = C[C.length - 1];
  for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
    const q = [x + 0.5, y + 0.5]; let best = null, bm = 1e9;
    for (const c of C) { const d = sub(q, c.p), n = d[0] * c.n[0] + d[1] * c.n[1], s = d[0] * c.t[0] + d[1] * c.t[1], r = Math.hypot(d[0], d[1]), [b, f] = g(c.u), w = n >= 0 ? f : b, m = r / (w || 0.01);
      if (Math.abs(s) > 1.2 && !(o.cap && (c === C[0] || c === last))) continue; if (m <= 1 && m < bm) { bm = m; best = { c, n, m: n >= 0 ? m : -m }; } }
    if (!best) continue; const { c, m } = best, col = shade({ u: c.u, v: m, d: best.n, lit: litOf(c.n[0], c.n[1], m), x, y }); if (col) L.px(x, y, col);
  }
}
export const pick = (Rp, lit, d = 0) => Rp[clamp(Math.floor(clamp(lit) * (Rp.length - 0.001)) + d, 0, Rp.length - 1)];
// ---- a limb a -> b (frame px). mat: { R: ramp, map: rows of steps ('.', '+', '-', '*', '=' or a letter of o.key: another
// ramp), base: steps for all of it }. Columns run down the limb, rows from its back to its front.
export function limb(L, a, b, prof, mat, o = {}) {
  const d = sub(b, a), n = len(d) || 1, u = [d[0] / n, d[1] / n], w = [u[1], -u[0]], g = girth(prof), c0 = o.cap0 ?? 0.6, c1 = o.cap1 ?? 0.6, m = 10 + Math.max(...prof.map((p) => Math.max(p[1], p[2]))), base = mat.base || 0;
  for (let y = Math.floor(Math.min(a[1], b[1]) - m); y <= Math.max(a[1], b[1]) + m; y++) for (let x = Math.floor(Math.min(a[0], b[0]) - m); x <= Math.max(a[0], b[0]) + m; x++) {
    const e = [x + 0.5 - a[0], y + 0.5 - a[1]], p = e[0] * u[0] + e[1] * u[1], t = e[0] * w[0] + e[1] * w[1];
    let over = 0; if (p < -c0 || p > n + c1) { if (!o.round) continue; over = p < 0 ? -p : p - n; }
    const s = clamp(p / n), [bk, fr] = g(s), h = t >= 0 ? fr : bk, k = t / (h || 0.01); if (over ? Math.hypot(k, over / Math.max(bk, fr)) > 1 : Math.abs(k) > 1) continue;
    const lit = litOf(w[0], w[1], k); let c = 0, ch = '.';
    if (mat.map) ch = cell(mat.map, s, (k + 1) / 2);
    if (o.mark) c = o.mark({ s, px: p, n, t, k, lit, x, y, ch });
    if (c === -1) continue;
    if (!c) { const q = o.key && o.key[ch]; c = q ? pick(q.R, lit, (q.d || 0)) : pick(mat.R, lit, base + (STEP[ch] || 0)); }
    L.px(x, y, c);
  }
}
// ---- cloth that hangs plumb from a line (frame px, left to right) to a hem [px below it] at the same points
// folds: a digit a column (its place in the ramp); o: sway, rag, soil, seed, skip(k, j, v), pat(i, j, c) -> a step
export function fall(L, top, hem, Rp, folds, o = {}) {
  const n = top.length, x0 = R(top[0][0]), x1 = R(top[n - 1][0]), W = Math.max(1, x1 - x0), sw = o.sway || 0;
  for (let i = 0; i <= W; i++) {
    const x = x0 + i, k = i / W, at = top.findIndex((q, m) => m && q[0] >= x), seg = at < 0 ? n - 2 : clamp(at - 1, 0, n - 2), a = top[seg], b = top[seg + 1], t = clamp((x - a[0]) / (b[0] - a[0] || 1));
    const yt = R(lerp(a[1], b[1], t)), dp = lerp(hem[seg], hem[seg + 1], t), cut = R(hash(i >> 1, o.seed || 1, 7) * (o.rag ?? 4)), H = Math.max(1, R(dp) - cut);
    for (let j = 0; j < H; j++) { const v = j / Math.max(1, dp), X = R(x - sw * v * v + (o.flare || 0) * (k - 0.5) * v); if (o.skip && o.skip(k, j, v, H, i)) continue;
      let c = +folds[clamp(Math.floor(k * (folds.length - 0.01) + (j > dp * 0.5 ? 0.6 : 0)), 0, folds.length - 1)]; if (o.pat) c += o.pat(i, j, c, v);
      const e = o.soil && v > 1 - o.soil + hash(i >> 1, 3, o.seed || 1) * 0.16;
      if (o.edge !== undefined && j >= H - 2 && !e) { L.px(X, yt + j, Rp[clamp(o.edge, 0, Rp.length - 1)]); continue; }
      L.px(X, yt + j, e ? MUD[clamp(c - (v > 0.93 ? 1 : 0), 1, 4)] : Rp[clamp(c, 0, Rp.length - 1)]); if (o.flare && i < W) L.px(X + 1, yt + j, e ? MUD[clamp(c - (v > 0.93 ? 1 : 0), 1, 4)] : Rp[clamp(c, 0, Rp.length - 1)]); }
  }
}
// ---- a strip of cloth from q through the given steps [dx, dy, width], drawn as hard folds; tip: how it ends
export function strip(L, pts, ws, Rp, i = 2, o = {}) {
  const P = []; for (let a = 0; a + 1 < pts.length; a++) { const l = len(sub(pts[a + 1], pts[a])), m = Math.max(1, Math.ceil(l * 2)); for (let t = 0; t < m; t++) P.push([lerp(pts[a][0], pts[a + 1][0], t / m), lerp(pts[a][1], pts[a + 1][1], t / m), lerp(ws[a], ws[a + 1], t / m), a + t / m]); }
  P.push([...pts[pts.length - 1], ws[ws.length - 1], pts.length - 1]);
  for (const [x, y, w, u] of P) { const h = Math.max(1, R(w)), a = Math.min(P.length - 1, P.findIndex((q) => q[3] > u)), nx = a > 0 ? P[a] : P[P.length - 1], d = sub([nx[0], nx[1]], [x, y]), steep = Math.abs(d[1]) >= Math.abs(d[0]);
    for (let j = 0; j < h; j++) { const X = R(x + (steep ? j - h / 2 : 0)), Y = R(y + (steep ? 0 : j - h / 2)), lit = steep ? j === h - 1 : j === 0, dk = steep ? j === 0 && h > 2 : j === h - 1 && h > 1; L.px(X, Y, Rp[clamp(i + (lit ? 1 : dk ? -1 : 0), 0, Rp.length - 1)]); } }
}
// ---- laid rope between points: a lit strand and a dark one turning about each other
export function rope(L, pts, Rp = ROPE, w = 2, o = {}) {
  let u = o.u || 0; for (let a = 0; a + 1 < pts.length; a++) { const d = sub(pts[a + 1], pts[a]), l = Math.max(Math.abs(d[0]), Math.abs(d[1]), 1), steep = Math.abs(d[1]) >= Math.abs(d[0]);
    for (let t = 0; t <= l; t++, u++) { const x = R(pts[a][0] + (d[0] * t) / l), y = R(pts[a][1] + (d[1] * t) / l), q = (u >> 1) % 2; for (let j = 0; j < w; j++) L.px(x + (steep ? j : 0), y + (steep ? 0 : j), Rp[clamp((j === (steep ? w - 1 : 0) ? 4 : 3) - (q === j % 2 ? 0 : 1) - (o.dim || 0), 0, Rp.length - 1)]); } }
}
// ---- a frond of dead bracken, hanging from q at a rig angle: one solid leaf with a saw edge, lit on one side of its rib
export function frond(L, q, a, n, Rp, i, o = {}) {
  const W = o.w || 3.2, u = dir(a), end = add(q, u, n), lit = u[1] * LIGHT[0] - u[0] * LIGHT[1] > 0 ? 1 : -1, up = (k) => k * lit > 0;
  limb(L, q, end, [[0, W * 0.5, W * 0.5], [0.16, W, W], [0.5, W * 0.95, W * 0.95], [0.8, W * 0.6, W * 0.6], [1, 0.7, 0.7]], { R: Rp }, { cap0: 0, mark: ({ px, t, k, s }) => {
    const c = Math.floor((px + Math.abs(t) * 0.9) / 3.2), m = (px + Math.abs(t) * 0.9) / 3.2 - c; if (Math.abs(k) > 0.62 && m > 0.62 && s < 0.92) return o.inner ? Rp[clamp(i - 1, 0, 9)] : -1;   // the saw edge
    return Rp[clamp(i + (Math.abs(t) < 0.55 ? -1 : up(t) ? (s < 0.55 ? 1 : 0) : 0) - (s > 0.8 ? 1 : 0) - (!up(t) && Math.abs(k) > 0.55 ? 1 : 0), 0, Rp.length - 1)]; } });
}
// ---- mud: how high it stands on a leg (s down it), in clots, one colour for all four of them
export const mudAt = (s, t, from, seed = 1) => s > from + (hash(R(t) >> 1, seed, 3) - 0.5) * 0.24;

// ---- finishing: the same passes for all four. lone: what is left of single pixels, per cent
function calm(img, keep) {
  let left = 1; for (let pass = 0; pass < 4 && left; pass++) { const src = img.d.slice(), w = img.w, G = (x, y) => (x < 0 || y < 0 || x >= w || y >= img.h ? 0 : src[y * w + x]); left = 0;
    for (let y = 0; y < img.h; y++) for (let x = 0; x < w; x++) { const c = G(x, y); if (!(c >>> 24) || keep(c)) continue; let same = 0; const seen = new Map();
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const q = G(x + i, y + j); if (q === c) same++; else if (q >>> 24 && q !== INK && !keep(q)) seen.set(q, (seen.get(q) || 0) + (!i || !j ? 2 : 1)); }
      if (same || !seen.size) continue; let best = c, n = 0; for (const [q, k] of seen) if (k > n) { n = k; best = q; } img.d[y * w + x] = best; left++; } }
}
export function finish(st, o = {}) {
  const F = st.frame, keep = o.keep || (() => false); clipBelow(F.img, F.oy);
  calm(F.img, keep); rim(F.img, { cap: 1, keep: (c) => c === INK || keep(c) }); calm(F.img, keep);
  const a = audit(F.img); F.finish({}); clipBelow(F.img, F.oy);
  return { F, boxes: st.boxes, body: o.body, anch: o.anch, fl: o.fl, tip: o.tip || [0, -30], lone: (100 * a.orphan) / a.n, off: a.off };
}
// ---- the two bones of a leg (hip, foot, both world) and of an arm
export const legOf = (P, hip, dx, ft, B) => { const r = add(hip, [dx, 0]), q = ikp(r, P([ft[0], -ft[1] - B.ANK]), B.TH, B.SH, -1); return { r, kn: q.mid, an: q.end, pitch: ft[2] || 0 }; };
export const armOf = (sh, a, B) => { const el = add(sh, dir(a[0]), B.UA); return { sh, el, wr: add(el, dir(a[0] + a[1]), B.FA) }; };
export const armTo = (sh, q, B, bend = 1) => { const r = ikp(sh, q, B.UA, B.FA, bend); return { sh, el: r.mid, wr: r.end }; };
// eight keys of a walk: a planted foot goes straight back s px a key, and is lifted on its way forward
const PACE = [2, 1, 0, -1, -2, -1.5, 0.1, 1.6], LIFT = [0, 0, 0, 0, 0, 3, 4, 2], TURN = [-15, 0, 0, 0, 20, 30, 0, -12];
export const walkKey = (j, s, nx, fx, lift = 1) => { const q = (j + 4) % 8; return { fn: [nx + s * PACE[j], LIFT[j] * lift, TURN[j]], ff: [fx + s * PACE[q], LIFT[q] * lift, TURN[q]] }; };
export const parse = (o) => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, rows(v)]));
export { PAL, LIGHT, add, sub, dir, len, clamp, lerp, hash, grid, R, ikp };
