// The kit of the churchyard's dead (the Gravewalker and the Mourner): what the redo stage does not have.
// Both come out of one churchyard, so their earth, their linen and their light are kept here and nowhere else.
//   hide(L, nodes, shade)   a mass hung on a bent spine: nodes [{ p, b, f }] (frame px; b / f: how far it stands out
//                           behind and before the line), every pixel handed to shade in BODY space, so ribs, seams and
//                           knuckles bend with the spine and stay where they were painted
//   curve(p, segs)          the spine itself: segments [length, rig angle] laid end to end, rounded over
//   meat(L, a, b, prof, R, o)  a limb from its own profile [[s 0..1, back, front], ...], with painted marks in (s, t)
//   hang(L, q, w, n, R, o)  a strip of dead cloth hanging plumb from q, torn at its foot
// Flesh and cloth are painted in the ZOMBIE ramps only (src/enemies.js tintedZombies swaps those); bone, earth and the
// eye's light are not.
import { PAL, LIGHT, add, sub, dir, len, clamp, lerp, hash, grid, R } from '../_kit.mjs';
export const Z = PAL.ZOMBIE, INK = PAL.INK;
export const EARTH = [PAL.ENV.earth[1], Z.dirt[1], Z.dirt[2], Z.dirt[3], Z.dirt[4]];
export const BONE = Z.bone, LINEN = Z.gambeson, EYE = Z.eye, GLOW = Z.eyeGlow;
export const pickR = (Rp, v, d = 0) => Rp[clamp(Math.floor(clamp(v) * (Rp.length - 0.001)) + d, 0, Rp.length - 1)];

// the spine: rig angles (180 up, 90 forward, 0 down), one node a pixel
export function curve(p, segs) {
  const raw = [p]; let q = p; for (const [l, a] of segs) { q = add(q, dir(a), l); raw.push(q); }
  const out = []; for (let i = 0; i + 1 < raw.length; i++) {
    const a = raw[Math.max(0, i - 1)], b = raw[i], c = raw[i + 1], d = raw[Math.min(raw.length - 1, i + 2)], n = Math.max(2, Math.ceil(len(sub(c, b)) * 2));
    for (let k = i ? 1 : 0; k <= n; k++) { const t = k / n, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t2 + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t3))); }
  }
  // arc length and the way it faces at every node
  let u = 0; return out.map((o, i) => { const a = out[Math.max(0, i - 1)], b = out[Math.min(out.length - 1, i + 1)], d = sub(b, a), l = len(d) || 1; if (i) u += len(sub(o, out[i - 1])); return { p: o, t: [d[0] / l, d[1] / l], n: [-d[1] / l, d[0] / l], u }; });
}
// how far the mass stands out at u: keyed [[u, back, front], ...]
export const girth = (keys) => (u) => { if (u <= keys[0][0]) return keys[0].slice(1); for (let i = 0; i + 1 < keys.length; i++) { const a = keys[i], b = keys[i + 1]; if (u <= b[0]) { const t = (u - a[0]) / (b[0] - a[0] || 1), s = t * t * (3 - 2 * t); return [lerp(a[1], b[1], s), lerp(a[2], b[2], s)]; } } return keys[keys.length - 1].slice(1); };
export function hide(L, C, g, shade, o = {}) {
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const c of C) { const [b, f] = g(c.u), m = Math.max(b, f) + 1; x0 = Math.min(x0, c.p[0] - m); x1 = Math.max(x1, c.p[0] + m); y0 = Math.min(y0, c.p[1] - m); y1 = Math.max(y1, c.p[1] + m); }
  const last = C[C.length - 1];
  for (let y = Math.floor(y0); y <= Math.ceil(y1); y++) for (let x = Math.floor(x0); x <= Math.ceil(x1); x++) {
    const q = [x + 0.5, y + 0.5]; let best = null, bm = 1e9;
    for (const c of C) { const d = sub(q, c.p), n = d[0] * c.n[0] + d[1] * c.n[1], s = d[0] * c.t[0] + d[1] * c.t[1], r = Math.hypot(d[0], d[1]), [b, f] = g(c.u), w = n >= 0 ? f : b, m = r / (w || 0.01);
      if (Math.abs(s) > 1.2 && !(o.cap && (c === C[0] || c === last))) continue; if (m <= 1 && m < bm) { bm = m; best = { c, n, m: n >= 0 ? m : -m }; } }
    if (!best) continue; const { c, m } = best, nz = Math.sqrt(Math.max(0, 1 - m * m * 0.92)), lit = ((c.n[0] * LIGHT[0] + c.n[1] * LIGHT[1]) * m + nz * LIGHT[2] + 0.34) / 1.3;
    const col = shade({ u: c.u, v: m, d: best.n, lit, x, y }); if (col) L.px(x, y, col);
  }
}
export const nodeAt = (C, u) => { let b = C[0]; for (const c of C) if (Math.abs(c.u - u) < Math.abs(b.u - u)) b = c; return b; };
export const off = (c, d, s = 0) => [c.p[0] + c.n[0] * d + c.t[0] * s, c.p[1] + c.n[1] * d + c.t[1] * s];

// a limb a -> b. prof: [[s 0..1, back, front], ...] (px either side of the bone; front is the side a quarter turn on from
// its way down, which for a leg that hangs is the shin). mark({ s, px, t, lit }) may give a colour of its own.
export function meat(L, a, b, prof, Rp, o = {}) {
  const d = sub(b, a), n = len(d) || 1, u = [d[0] / n, d[1] / n], w = [-u[1], u[0]].map((v) => -v), lw = w[0] * LIGHT[0] + w[1] * LIGHT[1], g = girth(prof), c0 = o.cap0 ?? 0.6, c1 = o.cap1 ?? 0.6;
  const m = 8 + Math.max(...prof.map((p) => Math.max(p[1], p[2])));
  for (let y = Math.floor(Math.min(a[1], b[1]) - m); y <= Math.max(a[1], b[1]) + m; y++) for (let x = Math.floor(Math.min(a[0], b[0]) - m); x <= Math.max(a[0], b[0]) + m; x++) {
    const e = [x + 0.5 - a[0], y + 0.5 - a[1]], p = e[0] * u[0] + e[1] * u[1], t = e[0] * w[0] + e[1] * w[1]; if (p < -c0 || p > n + c1) continue;
    const s = clamp(p / n), [bk, fr] = g(s), h = t >= 0 ? fr : bk, k = t / (h || 0.01); if (Math.abs(k) > 1) continue;
    const lit = (lw * k + Math.sqrt(1 - k * k * 0.92) * LIGHT[2] + 0.34) / 1.3 + (o.bias || 0);
    let c = o.mark ? o.mark({ s, px: p, n, t, k, lit, x, y }) : 0; if (!c) c = pickR(Rp, lit, 0); if (c !== -1) L.px(x, y, c);
  }
}
// a strip of dead cloth, w px wide at its head, n px long, hanging plumb; sway: how far its foot lags; rag: its torn foot
export function hang(L, q, w, n, Rp, o = {}) {
  const sw = o.sway || 0, x0 = R(q[0]), y0 = R(q[1]), foot = o.w1 ?? w * 0.7, base = o.base ?? 1;
  for (let j = 0; j < n; j++) { const t = j / (n - 1 || 1), cx = x0 - sw * t * t, ww = lerp(w, foot, t);
    for (let i = 0; i < Math.round(w); i++) { const k = (i + 0.5) / Math.round(w); if (Math.abs(k - 0.5) * w > ww / 2 + 0.01) continue;
      const cut = Math.round(hash(i + (o.seed || 0) * 7, 5) * (o.rag ?? 3)); if (j >= n - cut) continue;
      const fold = (i + (o.seed || 0)) % 3; let c = base + (fold === 1 ? 1 : fold === 2 ? -1 : 0) + (j < 1 ? -1 : 0) + (k > 0.8 ? 1 : 0); if (o.soil && t > 1 - o.soil) { L.px(R(cx - w / 2 + i), y0 + j, EARTH[clamp(1 + (fold === 1 ? 1 : 0) + (t < 1 - o.soil * 0.55 ? 1 : 0), 0, 4)]); continue; }
      L.px(R(cx - w / 2 + i), y0 + j, Rp[clamp(c, 0, Rp.length - 1)]); } }
}
export const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
export const mk = (o, pal) => ({ ...o, img: grid(rows(o.px), pal) });
// in-betweens: a walk key that goes further than `max` px is split, each pose blended exactly as far along as the root
// has moved, so a planted foot stays planted (tools/art/zombie.mjs has the same rule; the engine reads adv)
export function steps(frames, blend, max2 = 2) {
  const out = []; frames.forEach((fr, i) => { const nx = frames[(i + 1) % frames.length], a = fr.adv || 0, n = Math.max(1, Math.ceil(a / max2)); let done = 0, dd = 0;
    for (let j = 0; j < n; j++) { const to = R((a * (j + 1)) / n), dt = R((fr.dur * (j + 1)) / n); out.push({ ...fr, dur: dt - dd, p: j ? blend(fr.p, nx.p, done / a) : fr.p, adv: to - done }); done = to; dd = dt; } });
  return out;
}
// the finishing passes, in the dead's own order: no lone pixels, the moon along the top one step (never on a kept glow),
// no lone pixels again, then the outline. `lone` is what is left of them (per cent of the figure), for the gate.
import { rim, audit } from '../../../bosses/_forge.mjs';
import { clipBelow } from '../../../rig.mjs';
function calm(img, keep) {
  let left = 1; for (let pass = 0; pass < 4 && left; pass++) { const src = img.d.slice(), w = img.w, G = (x, y) => (x < 0 || y < 0 || x >= w || y >= img.h ? 0 : src[y * w + x]); left = 0;
    for (let y = 0; y < img.h; y++) for (let x = 0; x < w; x++) { const c = G(x, y); if (!(c >>> 24) || keep(c)) continue; let same = 0; const seen = new Map();
      for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const q = G(x + i, y + j); if (q === c) same++; else if (q >>> 24 && q !== INK && !keep(q)) seen.set(q, (seen.get(q) || 0) + (!i || !j ? 2 : 1)); }
      if (same || !seen.size) continue; let best = c, n = 0; for (const [q, k] of seen) if (k > n) { n = k; best = q; } img.d[y * w + x] = best; left++; } }
}
// the lit outline's tones are worked out from what they border: each is brought onto the nearest master colour
const MASTER = new Set(), NEAR = new Map(); (function all(v) { if (typeof v === 'number') { if (v >>> 24 === 255) MASTER.add(v >>> 0); } else if (v && typeof v === 'object') for (const q of Object.values(v)) all(q); })(PAL);
const nearest = (c) => { let b = NEAR.get(c); if (b === undefined) { let m = Infinity; for (const q of MASTER) { const d = ((q & 255) - (c & 255)) ** 2 + ((q >> 8 & 255) - (c >> 8 & 255)) ** 2 + ((q >> 16 & 255) - (c >> 16 & 255)) ** 2; if (d < m) { m = d; b = q; } } NEAR.set(c, b); } return b; };
function onRamps(img) { for (let i = 0; i < img.d.length; i++) { const c = img.d[i] >>> 0; if (c >>> 24 && !MASTER.has(c)) img.d[i] = nearest(c); } }
export function finish(st, o = {}) {
  const F = st.frame, keep = o.keep || (() => false); clipBelow(F.img, F.oy);
  calm(F.img, keep); rim(F.img, { cap: 1, keep: (c) => c === INK || keep(c) }); calm(F.img, keep);
  const a = audit(F.img); if (o.smear) F.part(o.smear); F.finish({}); onRamps(F.img); clipBelow(F.img, F.oy); if (o.g) F.g = o.g;
  return { F, boxes: st.boxes, body: o.body, anch: o.anch, fl: o.fl, tip: o.tip || [0, -30], lone: (100 * a.orphan) / a.n, off: a.off };
}
// loose cloth on a bent body does not follow it, it falls: hung from a line (frame px, left to right) and dropping plumb,
// column by column, to a hem given as [x offset, how far below the line] at the same points. folds: a string of ramp
// steps a column (it is the weave of the garment, so it travels with it); o: sway, rag, soil (the share of it that is
// earth), under(x, y) -> steps of shadow, skip(k, j) -> true where it is torn through
export function fall(L, top, hem, Rp, folds, o = {}) {
  const n = top.length, x0 = R(top[0][0]), x1 = R(top[n - 1][0]), W = Math.max(1, x1 - x0), sw = o.sway || 0;
  for (let i = 0; i <= W; i++) {
    const x = x0 + i, k = (i / W), seg = clamp(top.findIndex((q, m) => m && q[0] >= x) - 1, 0, n - 2), a = top[seg], b = top[seg + 1], t = clamp((x - a[0]) / (b[0] - a[0] || 1));
    const yt = R(lerp(a[1], b[1], t)), dp = lerp(hem[seg], hem[seg + 1], t), cut = Math.round(hash(i >> 1, o.seed || 1, 7) * (o.rag ?? 4)), H = Math.max(1, R(dp) - cut);
    for (let j = 0; j < H; j++) { const v = j / Math.max(1, dp), X = R(x - sw * v * v); if (o.skip && o.skip(k, j, v, H)) continue;
      let c = +folds[clamp(Math.floor(i + (j > dp * 0.45 ? 1 : 0)), 0, folds.length - 1)]; if (j === 0) c = Math.max(0, c - 1); else if (j < 3) c = Math.min(3, c + 1); if (o.under) c -= o.under(X, yt + j, v, k);
      const e = o.soil && v > 1 - o.soil + hash(i >> 1, 3, o.seed || 1) * 0.16; L.px(X, yt + j, e ? EARTH[clamp(c + (v > 0.92 ? 0 : 1), 1, 4)] : Rp[clamp(c, 0, Rp.length - 1)]); }
  }
}
// a veil that goes on falling from a hand-pixelled face: every column of the picture's last row runs on down in its own
// tone, a step darker once it hangs free (it is thin there), each fold to its own length and torn at the foot. The folds
// draw together as they fall (gather px), and lag (sway).
export function runOn(L, img, x, y, lens, Rp, o = {}) {
  const row = img.h - 1, W = img.w; let a = 0, b = W - 1; while (a < W && !img.a(a, row)) a++; while (b > 0 && !img.a(b, row)) b--; const mid = (a + b) / 2, n = lens.length;
  for (let i = a; i <= b; i++) { const k = (i - a) / (b - a || 1), m = k * (n - 1), q = Math.floor(m), len2 = R(lerp(lens[q], lens[Math.min(n - 1, q + 1)], m - q)) - R(hash(i >> 1, o.seed || 1, 5) * (o.rag ?? 5)), c0 = Rp.indexOf(img.get(i, row)); if (c0 < 0) continue;
    for (let j = 1; j <= len2; j++) { const v = j / 24, X = R(x + i + (mid - i) * (o.gather ?? 0.2) * Math.min(1, v) - (o.sway || 0) * v * v * 2); const Y = y + row + j, c = Math.min(c0, 3) - (j > (o.thin ?? 6) + ((i >> 1) % 3) * 2 ? 1 : 0) - (j > (o.thin ?? 6) + 7 + ((i >> 1) % 2) * 3 ? 1 : 0); let col = Rp[clamp(c, 0, Rp.length - 1)]; if (o.sheer && j > 5 && c < 2) col = o.sheer(X, Y, col);
      if (o.lace && j > len2 - 2) col = Rp[((i >> 1) & 1) ^ (j === len2 ? 1 : 0) ? 2 : 1];   // the worked edge of it
      L.px(X, Y, col); if (i < b && (o.gather ?? 0.2) < 0) L.px(X + 1, Y, col); } }
}

// ---------------------------------------------------------------- what the whole set of clips needs (stage two)
import { smear as crescent } from '../../../bosses/_forge.mjs';
import { ribbon } from '../../../rig.mjs';
export const BLOOD = PAL.GORE.blood;
// where a piece has been cut away: the skin's edge, the wet, and the bone standing in it. u: the way the cut faces
export function wound(L, q, u, r = 3) {
  const w = [u[1], -u[0]];
  for (let y = Math.floor(q[1] - r - 1); y <= q[1] + r + 1; y++) for (let x = Math.floor(q[0] - r - 1); x <= q[0] + r + 1; x++) { const d = [x + 0.5 - q[0], y + 0.5 - q[1]], a = d[0] * u[0] + d[1] * u[1], b = d[0] * w[0] + d[1] * w[1], k = Math.hypot(a / 1.7, b / r); if (k <= 1) L.px(x, y, k > 0.78 ? Z.rot[0] : a < -0.4 ? BLOOD[1] : b > 0.5 ? BLOOD[3] : BLOOD[2]); }
  const e = add(q, u, 1); L.rect(R(e[0]) - 1, R(e[1]) - 1, 2, 2, BONE[2]); L.px(R(e[0]), R(e[1]) - 1, BONE[3]);
}
// the way a hand hangs from its forearm, read off the arm itself
export const handDir = (el, wr) => { const d = sub(wr, el), a = (Math.atan2(d[0], d[1]) * 180) / Math.PI; return Math.abs(a) < 48 ? 'down' : Math.abs(a) > 128 ? 'up' : a > 0 ? 'fwd' : 'back'; };
export const stampHand = (L, H, kind, el, wr, far) => { const d = handDir(el, wr), k = H[kind] ? kind : d === 'back' ? 'fwd' : d, h = H[k][far ? 'far' : 'near'], flip = !H[kind] && d === 'back'; L.blit(h.img, R(wr[0]) - (flip ? h.img.w - 1 - h.at[0] : h.at[0]), R(wr[1]) - h.at[1], { flip }); };
// a blow through the air: a slim hard crescent in the tones of what moved. m: { pts: [[x, up], ...], w, R (four tones, dark to light), side }
export const blow = (st, list) => (L) => { for (const m of list) { const p = curve3(m.pts.map(([x, y]) => st.P([x, -y]))); crescent(L, p, m.w || 5, m.R || [BONE[0], BONE[1], BONE[2], BONE[3]], { hard: true, side: m.side ?? 1 }); } };
const curve3 = (pts) => { const out = [], n = pts.length - 1; for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(n, i + 2)]; for (let k = 0; k < 6; k++) { const t = k / 6, t2 = t * t, t3 = t2 * t; out.push([0, 1].map((m) => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t2 + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t3))); } } out.push(pts[n]); return out; };
// clods of the grave falling off them: [[x, up, size], ...]
export const clods = (st, list) => (L) => { for (const [x, y, n = 2] of list) { const q = st.P([x, -y]), X = R(q[0]), Y = R(q[1]); L.rect(X, Y, n, 2, EARTH[2]); if (n > 1) L.px(X + n - 1, Y, EARTH[3]); L.px(X, Y + 1, EARTH[1]); if (n > 2) L.rect(X, Y - 1, 2, 1, EARTH[3]); } };
// the earth turned up round what is coming out of it: a broken lip, x0 to x1 on the ground and h px high at its best
export const lip = (st, [x0, x1, h]) => (L) => { const a = R(st.P([x0, 0])[0]), y = R(st.P([0, 0])[1]) - 1, W = x1 - x0; for (let i = 0; i < W; i++) { const k = i / (W - 1), b = Math.min(1, Math.min(k, 1 - k) * 7), n = hash((i + x0) >> 2, 11) , t = R(b * (n < 0.16 ? 0 : n < 0.5 ? h - 1 : h)); for (let j = 0; j < t; j++) L.px(a + i, y - j, EARTH[j === t - 1 ? 3 : ((i + x0) >> 2) % 3 ? 2 : 1]); } };
// the joints the engine asks for, measured from the soles (x on, y down): where blood leaves the body, and which way
export const joints = (st, { neck, up, sh, hip, chest }) => { const f = (q) => [q[0] - st.frame.ox, q[1] - st.frame.oy]; return { neck: f(neck), u2: up, u1: up, hip: f(hip), armN: { sh: f(sh) }, at: () => f(chest) }; };
export { ribbon };

// ---------------------------------------------------------------- the pieces they come apart into
// Every piece is built again at each of its eight angles, lit from the same side: nothing is ever a turned bitmap.
//   gib = { arm, leg, torso (L, u, n, P, rest): u the way the piece points, n a quarter turn on, P(along, across) -> px
//           head(L, deg): the head turned; rest(L): the head as it lies; pal: the chunks' own colours (CHUNKS in zombie.mjs) }
// turned(L, q, deg, f): f(x, y, lit) -> a colour, in the head's own space (its nose on +x, its crown on -y)
export function turned(L, q, deg, f) {
  const a = (deg * Math.PI) / 180, ca = Math.cos(a), sa = Math.sin(a);
  const lit = (x, y, cx, cy, rx, ry) => { const lx = (x - cx) / rx, ly = (y - cy) / ry, wx = lx * ca - ly * sa, wy = lx * sa + ly * ca; return clamp(0.5 + 0.42 * (wx * 0.61 - wy * 0.79)); };
  for (let py = -20; py < 20; py++) for (let px = -20; px < 20; px++) { const wx = px + 0.5, wy = py + 0.5, c = f(wx * ca + wy * sa, -wx * sa + wy * ca, lit); if (c) L.px(q[0] + px, q[1] + py, c); }
}
export const inEll = (x, y, cx, cy, rx, ry) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1;
export const inCap = (x, y, a, b, r) => { const dx = b[0] - a[0], dy = b[1] - a[1], t = clamp(((x - a[0]) * dx + (y - a[1]) * dy) / (dx * dx + dy * dy)); return Math.hypot(x - a[0] - dx * t, y - a[1] - dy * t) <= r; };
// what trails out of a trunk cut through at the waist, and the end of the backbone standing out of it
export function guts(L, P, w, rest) {
  ribbon(L, rest ? [P(-1, w - 1), P(-4.5, w + 1), P(-8.5, w + 2), P(-12, w + 2)] : [P(-1, 1.5), P(-4.5, 4), P(-8.5, 0.5), P(-12, 3.5)], [2.6, 2.4, 2.4, 2], (s, uu) => Z.gut[(uu % 3.2) < 0.8 ? 1 : s > 0.25 ? 3 : s < -0.35 ? 1 : 2]);
  for (let j = 0; j < 4; j++) { const q = P(-j, -0.5); L.rect(R(q[0]), R(q[1]), 2, 2, BONE[j === 3 ? 3 : j === 1 ? 1 : 2]); }
}
