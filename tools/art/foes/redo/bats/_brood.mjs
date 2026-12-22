// What the Gallowswood's bats share (the Vampire Bat, the Screech Bat, the Bat Cloud and the Brood Mother): one skin, one
// set of teeth, one hot colour, and one wing.
//   wing(L, o)     a real bat's wing: an arm, a thumb with a claw, long fingers you can count, and a skin stretched
//                  between them, pixel by pixel. Every pixel of the skin knows which bay it lies in, how far across it (u)
//                  and how far out toward the free edge (t), so its light, its pleats, its veins, its holes and the band
//                  the moon shines through stay in the skin as the wing opens and shuts. -> its joints, to hang things on
//   pline(L, pts, c)  a thin bone: a run of pixels with no doubled corners
//   finish(F, o)   no lone pixels, the moon along the top, the outline (a flier's wings go below its feet: nothing is cut)
// World space as the stage has it: the feet on y = 0, facing right. The wing on the LEFT is the near one.
import { PAL, LIGHT, Img, grid, clamp, lerp, hash, R, INK } from '../_kit.mjs';
import { Frame } from '../../../rig.mjs';
import { rim, audit } from '../../../bosses/_forge.mjs';
const { FOES_BEASTS: Z, FOES_DEAD: D, FOES_ELEMENTS: EL } = PAL;

export const SKIN = Z.petal.slice(1);   // the web of every one of them: raw rose, the one warm mass against the mist, the night and the trunks
export const THIN = [Z.petal[2], Z.petal[3], Z.petal[4], Z.petal[5], Z.petal[6]];                 // where the light comes through it
export const RAY = [Z.grub[1], Z.grub[2], Z.grub[3], Z.grub[4], Z.grub[5]];   // the finger bones under the skin
export const HOT = D.gaze;                                                 // the brood's one colour: what is in their mouths
export const TOOTH = Z.tusk, NAIL = Z.tusk;
export { Z, D, EL, Frame, Img, grid, clamp, lerp, hash, R, INK, LIGHT };

const RAD = Math.PI / 180, { sin, cos, PI, abs, min, max, floor, ceil, hypot } = Math;
export const mixP = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
export const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
export const mk = (o, pal) => ({ ...o, img: grid(rows(o.px), pal) });
export const stamp = (L, g, q, flip = false) => L.blit(g.img, R(q[0]) - (flip ? g.img.w - 1 - g.pivot[0] : g.pivot[0]), R(q[1]) - g.pivot[1], { flip });

// a run of pixels along pts with the doubled corners taken out
export function run(pts) {
  const q = []; const put = (x, y) => { const l = q[q.length - 1]; if (l && l[0] === x && l[1] === y) return; q.push([x, y]); };
  for (let i = 0; i + 1 < pts.length; i++) { const [x0, y0] = pts[i].map(R), [x1, y1] = pts[i + 1].map(R), n = max(abs(x1 - x0), abs(y1 - y0), 1); for (let k = 0; k <= n; k++) put(R(lerp(x0, x1, k / n)), R(lerp(y0, y1, k / n))); }
  for (let i = 1; i + 1 < q.length; i++) { const a = q[i - 1], b = q[i], c = q[i + 1]; if (abs(a[0] - c[0]) === 1 && abs(a[1] - c[1]) === 1 && (a[0] === b[0] || a[1] === b[1]) && (c[0] === b[0] || c[1] === b[1])) q.splice(i--, 1), i = max(i, 0); }
  return q;
}
export const pline = (L, pts, c) => { const q = run(pts); q.forEach(([x, y], i) => { const v = typeof c === 'function' ? c(i / max(1, q.length - 1), x, y) : c; if (v) L.px(x, y, v); }); return q; };
export const bend = (a, k, b, n = 12) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, s = 1 - t; return [0, 1].map((m) => { const c = 2 * k[m] - (a[m] + b[m]) / 2; return s * s * a[m] + 2 * s * t * c + t * t * b[m]; }); });
const along = (pts, t) => { let tot = 0; const l = [0]; for (let i = 0; i + 1 < pts.length; i++) { tot += hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]); l.push(tot); } const s = t * tot; for (let i = 0; i + 1 < pts.length; i++) if (s <= l[i + 1] + 1e-6) return mixP(pts[i], pts[i + 1], (s - l[i]) / (l[i + 1] - l[i] || 1)); return pts[pts.length - 1]; };

// ---------------------------------------------------------------- the skin
// a net of points P(u, v), nu x nv, laid into the buffers: every pixel learns its bay, its u and its t
function net(B, id, P, nu, nv) {
  const G = []; for (let i = 0; i <= nu; i++) { G.push([]); for (let j = 0; j <= nv; j++) G[i].push([...P(i / nu, j / nv), i / nu, j / nv]); }
  const tri = (a, b, c) => { const ar = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]); if (abs(ar) < 1e-6) return;
    for (let y = max(0, floor(min(a[1], b[1], c[1]))); y <= min(B.h - 1, ceil(max(a[1], b[1], c[1]))); y++) for (let x = max(0, floor(min(a[0], b[0], c[0]))); x <= min(B.w - 1, ceil(max(a[0], b[0], c[0]))); x++) {
      const px = x + 0.5, py = y + 0.5, w1 = ((px - a[0]) * (c[1] - a[1]) - (py - a[1]) * (c[0] - a[0])) / ar, w2 = ((b[0] - a[0]) * (py - a[1]) - (b[1] - a[1]) * (px - a[0])) / ar, w0 = 1 - w1 - w2; if (w0 < -1e-4 || w1 < -1e-4 || w2 < -1e-4) continue;
      const i = y * B.w + x; B.id[i] = id; B.u[i] = w0 * a[2] + w1 * b[2] + w2 * c[2]; B.t[i] = w0 * a[3] + w1 * b[3] + w2 * c[3]; } };
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { tri(G[i][j], G[i + 1][j], G[i + 1][j + 1]); tri(G[i][j], G[i + 1][j + 1], G[i][j + 1]); }
}

const buf = (L) => ({ w: L.w, h: L.h, id: new Int8Array(L.w * L.h), u: new Float32Array(L.w * L.h), t: new Float32Array(L.w * L.h) });
const cutAt = (w, i, u) => (w.torn || []).reduce((v, [b, c, r, d]) => (b === i ? max(v, d * max(0, 1 - abs(u - c) / r)) : v), 0);
// the skin between two fingers a and b: it is cut back in a scallop between their tips (and torn where w.torn says)
// (w.lead: how late the first one's scallop begins, so that the skin runs out along the leading finger)
const bay = (w, i, a, b) => (u, v) => { const z = v * (1 - (w.sag ?? 0.26) * (i === 0 && w.lead ? sin(PI * u ** w.lead) ** 1.5 : sin(PI * u) ** 0.8) - cutAt(w, i, u)); return mixP(along(a, z), along(b, z), u); };

// the buffers into colour. H(i, u, t): how far the skin stands out toward us; o: { w (the build), s, dim, base, k: { back } , n }
//   bays 1 .. n - 1 lie between fingers, n is the arm's own, n + 1 the web before the elbow
function lit(L, B, H, o) {
  const { w, k, n } = o, web = w.web, Rr = o.dim ? web.map((_, i) => web[max(0, i - o.dim)]) : web, th = w.thin || THIN, Th = o.dim ? th.map((_, i) => th[max(0, i - o.dim)]) : th, base = o.base ?? 0.46, gl = w.glow ?? 0.24, con = w.con ?? 0.5;
  const hole = (i, u, t) => (w.holes || []).some(([b, c, d, r, q]) => b === i && ((u - c) / r) ** 2 + ((t - d) / q) ** 2 < 1);
  for (let y = 1; y < L.h - 1; y++) for (let x = 1; x < L.w - 1; x++) {
    const p = y * L.w + x, i = B.id[p]; if (!i) continue; const u = B.u[p], t = B.t[p]; if (hole(i, u, t)) continue;
    const same = (q) => B.id[q] === i, hh = (q) => H(i, B.u[q], B.t[q]), h0 = H(i, u, t), W = L.w;
    const hx = same(p + 1) && same(p - 1) ? (hh(p + 1) - hh(p - 1)) / 2 : same(p + 1) ? hh(p + 1) - h0 : same(p - 1) ? h0 - hh(p - 1) : 0, hy = same(p + W) && same(p - W) ? (hh(p + W) - hh(p - W)) / 2 : same(p + W) ? hh(p + W) - h0 : same(p - W) ? h0 - hh(p - W) : 0;
    let v = base + ((-hx * LIGHT[0] - hy * LIGHT[1] + LIGHT[2]) / hypot(hx, hy, 1) - LIGHT[2]) * con - (k.back ? 0.1 : 0); if (i === n + 1) v = base + 0.12; if (i === n) v -= 0.06 * u;
    const c = clamp(floor(v * 5), 0, 4), m = sin(PI * u), e = i > n ? -9 : t - (0.985 - gl * m ** 1.4 * (k.back ? 0.45 : 1)), out = !B.id[p + W] || !B.id[p - 1] || !B.id[p + 1];
    // the light through it: a half moon in every scallop, widest at its middle, none where a bone backs it
    let col = Rr[c]; if (e > 0) col = Th[clamp(c + (e > gl * 0.45 ? 1 : 0), 0, 4)]; else if (e > -0.13 * m) col = Rr[clamp(c + 1, 0, 5)]; if (i <= n && t > 0.9 && m > 0.3 && out) col = Th[clamp(c + (k.back ? 1 : 2), 1, 4)];
    L.px(x, y, col);
  }
  return { Rr, Th };
}
// one step darker, whatever skin it is
const darker = (Rr, Th) => (L, x, y) => { const c = L.get(x, y); if (!(c >>> 24)) return; const j = Rr.indexOf(c), g = Th.indexOf(c); L.px(x, y, j >= 0 ? Rr[max(0, j - 1)] : g >= 0 ? Rr[max(1, g)] : c); };
// the finger bones laid over it: each a pale run with its shadow on the skin behind it, a knuckle halfway
function rays(L, fg, o, dk) {
  const bd = (o.dim || 0) + (o.bone || 0), ry = o.w.ray || RAY, bn = bd ? ry.map((_, i) => ry[max(0, i - bd)]) : ry, big = o.w.thick > 1, steep = (f) => abs(f[f.length - 1][1] - f[0][1]) > abs(f[f.length - 1][0] - f[0][0]);
  // (w.quiet: a hand whose fan is under so many degrees is shut: two of its bones catch the light, the rest are the skin's own, a dark pleat between each two)
  const shut = o.w.quiet && (o.k?.fan ?? 180) < o.w.quiet, hush = (f) => shut && fg.indexOf(f) % 2 === 1;
  if (shut) for (let i = 0; i + 1 < fg.length; i++) { const l = fg[i].map((p, j) => mixP(p, fg[i + 1][j], 0.5)); for (const [x, y] of run(l.slice(2, 13))) { dk(L, x, y); dk(L, x, y); } }
  for (const f of fg.slice().reverse()) for (const [x, y] of run(f)) dk(L, x - (steep(f) ? 1 : 0), y + (steep(f) ? 0 : 1));
  for (const f of fg.slice().reverse()) { const q = run(f), N = q.length, st = steep(f);
    if (hush(f)) { q.forEach(([x, y], j) => { if (j > N * 0.2) L.px(x, y, o.w.web[j < N * 0.6 ? 3 : 4]); }); continue; }
    q.forEach(([x, y], j) => { const t = j / N; L.px(x, y, bn[t < 0.46 ? 3 : t < 0.58 ? 4 : t < 0.86 ? 2 : 3]); if (big && t < 0.62) L.px(x - (st ? 1 : 0), y + (st ? 0 : 1), bn[t < 0.5 ? 1 : 2]); });
    const K = q[floor(N * 0.52)]; if (K) { L.px(K[0], K[1], bn[4]); L.px(K[0], K[1] - 1, bn[3]); if (big) { L.px(K[0] + 1, K[1], bn[3]); L.px(K[0] + 1, K[1] + 1, bn[1]); L.px(K[0], K[1] + 1, bn[2]); L.px(K[0] - 1, K[1], bn[2]); } } }
  return bn;
}
const veins = (L, list, dk, at) => { for (const [i, u0, u1, t0, t1] of list || []) { const pts = []; for (let q = 0; q <= 10; q++) pts.push(at(i, lerp(u0, u1, (q / 10) ** 1.5), lerp(t0, t1, q / 10))); for (const [x, y] of run(pts)) dk(L, x, y); } };
// the thumb and its claw, from the wrist, toward elevation a
export function thumb(L, W, s, a, cl, o = {}) {
  const at = (q, d, r) => [q[0] + s * r * cos(d * RAD), q[1] - r * sin(d * RAD)], A = at(W, a, cl * 0.62), B = at(A, a - 46, cl * 0.62), nl = o.dim ? NAIL : [NAIL[1], NAIL[2], NAIL[3]];
  if (o.big) { pline(L, [[W[0], W[1] + 1], [A[0] + (s < 0 ? 1 : -1), A[1] + 1]], nl[0]); pline(L, [[W[0] - s, W[1]], [A[0] - s, A[1]]], nl[1]); }
  pline(L, [W, A], nl[1]); pline(L, [A, B], (t) => nl[t > 0.5 ? 2 : 1]);
}
// a hand by itself: skin and bones over finger lines given outright (frame px), wrist first (a wing shut like a hand)
export function hand(L, fg, o) {
  const B = buf(L), { w } = o, k = o.k || {}, n = fg.length, amp = (o.amp ?? 9);
  const each = o.order || fg.slice(1).map((_, i) => i); for (const i of each) net(B, i + 1, bay(w, i, fg[i], fg[i + 1]), 9, 14);
  const { Rr, Th } = lit(L, B, (i, u, t) => amp * ((k.fill ?? 0.6) * sin(PI * u) * sin(PI * min(1, 0.12 + t * 0.62)) + (k.fold ?? 0) * 0.4 * abs(sin(2 * PI * u + 0.25))), { ...o, k, n });
  const dk = darker(Rr, Th); veins(L, w.veins, dk, (i, u, t) => bay(w, i - 1, fg[i - 1], fg[i])(u, t)); rays(L, fg, o, dk);
}

// wing(L, o): o.S the shoulder (frame px), o.s -1 the near (left) wing, 1 the far one; o.proj how much of its width is
// seen; o.hip, o.heel: where the skin is made fast to the flank and the leg (frame px); o.dim ramp steps into shadow
//   o.w  the build: { up, fore, fing: [lengths, the first the longest], thick, claw, sag, sagIn, web (ramp), arm (ramp),
//        arms: [half-widths at shoulder, elbow, wrist], torn: [[bay, u, half-width, depth]], holes: [[bay, u, t, ru, rt]],
//        veins: [[bay, u0, u1, t0, t1]] }  (bay: 0 .. between the fingers, the last the arm's own; holes and veins from 1)
//   o.k  the key: h, f, m elevations in degrees of the upper arm, the forearm and the first finger (0 level, 90 up);
//        fan: degrees from the first finger to the last; curl: how the last joints bend (+ inward and down);
//        fill: how the skin bellies (the down-stroke 1, slack 0); fold: how it hangs in pleats (the up-stroke 1);
//        back: 1 when we see the outside of it (it is down and forward: the light does not come through)
export function wing(L, o) {
  const { S, s, w, k } = o, pj = o.proj ?? 1, n = w.fing.length, big = w.thick > 1, at = (q, a, r) => [q[0] + s * pj * r * cos(a * RAD), q[1] - r * sin(a * RAD)];
  const E = at(S, k.h, w.up), W = at(E, k.f, w.fore), fg = w.fing.map((l, i) => { const a = k.m - (k.fan * i) / (n - 1), c = k.curl ?? 10, K = at(W, a + c * 0.35, l * 0.52), T = at(K, a - c * 0.65, l * 0.48); return bend(W, K, T, 14); });
  const tips = fg.map((f) => f[14]), B = buf(L), top = [W, mixP(W, E, 0.5), E, mixP(E, S, 0.5), S], last = fg[n - 1], G = bend(S, o.hip, o.heel, 10), a0 = last[14], b0 = o.heel, pull = mixP(W, E, 0.65);
  // the arm's own bay: from the last finger in to the flank
  const foot = (u) => mixP(mixP(a0, b0, u), pull, (w.sagIn ?? 0.3) * sin(PI * u) ** 0.85 + cutAt(w, n - 1, u));
  const arm = (u, v) => { const T = along(top, u), F = along(last, v), Q = along(G, v), H = foot(u); return [0, 1].map((m) => (1 - v) * T[m] + v * H[m] + (1 - u) * F[m] + u * Q[m] - ((1 - u) * (1 - v) * W[m] + u * (1 - v) * S[m] + (1 - u) * v * a0[m] + u * v * b0[m])); };
  net(B, n, arm, 14, 12);
  if (w.fore > 6) net(B, n + 1, (u, v) => mixP(along([S, E, W], u), mixP(mixP(S, W, u), E, 0.3 * sin(PI * u)), v), 8, 3);
  for (let i = n - 2; i >= 0; i--) net(B, i + 1, bay(w, i, fg[i], fg[i + 1]), 9, 14);
  const fill = k.fill ?? 0.6, fold = k.fold ?? 0, amp = (i) => (i === n ? w.fing[n - 1] : w.fing[i - 1]) * 0.42;
  const { Rr, Th } = lit(L, B, (i, u, t) => (i === n + 1 ? 0 : amp(i) * (fill * sin(PI * u) * sin(PI * min(1, 0.12 + t * 0.62)) * 0.8 + fold * 0.34 * abs(sin((i === n ? 3 : big ? 2 : 1.5) * PI * u + 0.25)) * (0.35 + t * 0.65))), { ...o, n });
  const dk = darker(Rr, Th); veins(L, w.veins, dk, (i, u, t) => (i === n ? arm(u, t) : bay(w, i - 1, fg[i - 1], fg[i])(u, t))); const bn = rays(L, fg, o, dk);
  // the arm over the skin, and the thumb that stands free of it with its claw
  const fr = o.dim ? w.arm.map((_, i) => w.arm[max(0, i - o.dim)]) : w.arm, [r0, r1, r2] = w.arms;
  if (big) { rod(L, [E[0], E[1] + 1], [W[0], W[1] + 1], r1, r2, [bn[0], bn[1], bn[1]]); } rod(L, E, W, r1, r2, fr); rod(L, S, E, r0, r1, fr);
  thumb(L, W, s, k.thumb ?? k.f + 62, w.claw ?? 4, { big, dim: o.dim });
  return { S, E, W, fg, tips, at };
}

// a tapered round of flesh from a to b, r0 to r1 px about its line, in hard tones across it
export function rod(L, a, b, r0, r1, Rp, o = {}) {
  const dx = b[0] - a[0], dy = b[1] - a[1], n = hypot(dx, dy) || 1, ux = dx / n, uy = dy / n, m = max(r0, r1) + 1;
  for (let y = floor(min(a[1], b[1]) - m); y <= max(a[1], b[1]) + m; y++) for (let x = floor(min(a[0], b[0]) - m); x <= max(a[0], b[0]) + m; x++) {
    const ex = x + 0.5 - a[0] - 0.5, ey = y - a[1], p = ex * ux + ey * uy; const c = clamp(p, 0, n), qx = ex - ux * c, qy = ey - uy * c, d = hypot(qx, qy), r = lerp(r0, r1, c / n); if (d > r) continue;
    const kx = qx / (r || 1), ky = qy / (r || 1), z = Math.sqrt(max(0, 1 - kx * kx - ky * ky)), v = (o.base ?? 0.1) + 0.72 * max(0, kx * LIGHT[0] + ky * LIGHT[1] + z * LIGHT[2]);
    const col = o.mark ? o.mark(c, n, v, x, y) : 0; L.px(x, y, col || Rp[clamp(floor(v * Rp.length), 0, Rp.length - 1)]);
  }
}

// ---------------------------------------------------------------- the finish
export function calm(img, keep = () => false) {
  let left = 1; for (let pass = 0; pass < 4 && left; pass++) { const src = img.d.slice(), w = img.w, G = (x, y) => (x < 0 || y < 0 || x >= w || y >= img.h ? 0 : src[y * w + x]); left = 0;
    for (let y = 0; y < img.h; y++) for (let x = 0; x < w; x++) { const c = G(x, y); if (!(c >>> 24) || keep(c)) continue; let same = 0; const seen = new Map();
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const q = G(x + i, y + j); if (q === c) same++; else if (q >>> 24 && !keep(q)) seen.set(q, (seen.get(q) || 0) + (!i || !j ? 2 : 1)); }
      if (same || !seen.size) continue; let best = c, n = 0; for (const [q, k] of seen) if (k > n) { n = k; best = q; } img.d[y * w + x] = best; left++; } }
}
export function finish(F, o = {}) {
  const keep = o.keep || (() => false); calm(F.img, keep); if (o.rim !== false) rim(F.img, { cap: 1, keep: (c) => c === INK || keep(c), only: o.only }); calm(F.img, keep);
  const a = audit(F.img); F.finish({ selout: false });
  return { img: F.img, ox: F.ox, oy: F.oy, body: o.body, lone: (100 * a.orphan) / a.n, off: a.offs, F };
}

// ---------------------------------------------------------------- an ear
// a leaf of gristle from q, len px long and w px wide, leaning a degrees from upright (+ toward the front), its tip bent
// a further `curl` px: a fur back, a lit rim, ridges across the cup as a real bat has, the light through its tip.
//   o: { fur, dim, turn -1..1 (how far the cup is turned from us: 1 we see its back), ridge px apart, notch: [[s, side, depth]] }
export function ear(L, q, a, len, w, o = {}) {
  const u = [sin(a * RAD), -cos(a * RAD)], n = [-u[1], u[0]], O = [R(q[0]), R(q[1])], fur = o.dim ? o.fur.map((_, i) => o.fur[max(0, i - o.dim)]) : o.fur, sk = o.skin || SKIN, th = o.thin || THIN, Sk = o.dim ? sk.map((_, i) => sk[max(0, i - o.dim)]) : sk, Th = o.dim ? th.map((_, i) => th[max(0, i - o.dim)]) : th;
  const prof = [[0, 0.62], [0.16, 0.94], [0.34, 1], [0.56, 0.8], [0.8, 0.4], [1, 0.05]], half = (s) => { for (let i = 0; i + 1 < prof.length; i++) if (s <= prof[i + 1][0]) return (w / 2) * lerp(prof[i][1], prof[i + 1][1], (s - prof[i][0]) / (prof[i + 1][0] - prof[i][0])); return 0; };
  const m = len + w, bk = o.turn > 0.5, rg = o.ridge ?? 3;
  for (let y = floor(O[1] - m); y <= O[1] + m; y++) for (let x = floor(O[0] - m); x <= O[0] + m; x++) {
    const ex = x - O[0], ey = y - O[1], l = ex * u[0] + ey * u[1], s = l / len; if (s < -0.02 || s > 1) continue; const t = ex * n[0] + ey * n[1] - (o.curl || 0) * s * s, h = half(max(0, s)), k = t / (h || 0.1); if (abs(t) > max(0.55, h)) continue;
    if ((o.notch || []).some(([ns, sd, d]) => abs(l - ns * len) < d * 0.8 && k * sd > 1 - (d * (1 - abs(l - ns * len) / (d * 0.8))) / (h || 1))) continue;
    let c; if (bk) c = fur[clamp(floor(1.4 + 2.2 * (0.5 + 0.5 * k) + (s > 0.7 ? 1 : 0)), 0, fur.length - 1)];
    else { const ed = h - abs(t); if (ed < 1.1) c = fur[clamp((t > 0 ? 4 : 3) + (s > 0.6 ? 1 : 0), 0, fur.length - 1)];   // the turned lip
      else { let v = 2.6 - 1.7 * k + (s > 0.5 ? 1 : 0) - (s < 0.22 ? 1.6 : 0); if (s > 0.12 && s < 0.86 && ((l + abs(k) * 1.6) % rg) < 1 && k < 0.62) v -= 1.2; c = s > 0.42 && v > 2.4 ? Th[clamp(floor(v - 1), 0, 4)] : Sk[clamp(floor(v), 0, 4)]; } }
    L.px(x, y, c);
  }
}

// ---------------------------------------------------------------- a clip
// reel(paint, keys, dur, o): the keys painted, with a tick count each; o goes to the controller as it is (loop, hit: the
// key a blow or a shout starts on, box: where a blow is)
export const reel = (paint, keys, dur, o = {}) => ({ frames: keys.map((k) => { const d = paint(k); return { img: d.img, ox: d.ox, oy: d.oy }; }), dur: Array.isArray(dur) ? dur : keys.map(() => dur), loop: false, ...o });
// a key between two others (numbers are mixed, anything else is the nearer one's)
export const tween = (a, b, t, o = {}) => { const k = {}; for (const n of new Set([...Object.keys(a), ...Object.keys(b)])) k[n] = typeof a[n] === 'number' && typeof b[n] === 'number' ? lerp(a[n], b[n], t) : t < 0.5 ? a[n] : b[n]; return { ...k, ...o }; };
