// Velscour's own copies of the forms the Marble Warden's painter worked out (tools/art/bosses/cloister.mjs: the dome,
// the plate lit to its front and top edges, cloth hung in two drops, the hard four-tone smear), kept here so that his
// two painters (_spire_lord.mjs, _spire_unbound.mjs) share them and no other lord's file is touched.
import { Img, clamp, lerp } from '../px.mjs';
import { sub, len, LIGHT } from '../rig.mjs';
import { tone, ON } from './_forge.mjs';
export const R = (q) => [Math.round(q[0]), Math.round(q[1])];
export const maskOf = (L, shape) => { const m = new Img(L.w, L.h); if (typeof shape === 'function') shape(m); else m.poly(shape, ON); return m; };
// a dome of polished stone, lit as an ellipsoid set in the part's own frame (c its crown, A and B its axes, ra and rb
// their half-lengths): a small specular cluster where it faces the light, the lit plane, a half-tone, the core shadow,
// and reflected light back along the far rim. sh: steps darker (a far limb); spec false: no glint
export function dome(L, shape, c, A, B, ra, rb, Rm, o = {}) {
  const m = maskOf(L, shape), b = m.bounds(); if (!b) return m; const sh = o.sh || 0, top = Rm.length - 1, cut = o.cut || [0.9, 0.45, 0.18, -0.04];
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue;
    const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1]; let a = (dx * A[0] + dy * A[1]) / ra, q = (dx * B[0] + dy * B[1]) / rb; const r2 = a * a + q * q;
    if (r2 > 0.999) { const k = Math.sqrt(0.999 / r2); a *= k; q *= k; }
    const nz = Math.sqrt(Math.max(0, 1 - a * a - q * q)), lit = (a * A[0] + q * B[0]) * LIGHT[0] + (a * A[1] + q * B[1]) * LIGHT[1] + nz * LIGHT[2];
    let i = lit > cut[0] ? top : lit > cut[1] ? top - 1 : lit > cut[2] ? top - 2 : lit > cut[3] || r2 > 0.6 ? top - 3 : top - 4;
    if (o.spec === false && i === top) i = top - 1;
    L.px(x, y, Rm[Math.max(0, Math.min(top, i - sh))]);
  }
  return m;
}
// a plate of polished stone, lit as plate is and not as a ball: the light comes from the upper front, so the lit plane runs
// out to the front and top edges, the top that faces up takes the brightest step, and there is a small specular cluster
// high on the front; the back third turns away into the core shadow behind a hard terminator (no ring of half-tones);
// the reflected light lies only along the lower back rim, and the underside turns away a step. Measured per row (back to
// front) and per column (top to bottom) of the part's own silhouette. o: back (how much is in shadow), top (rows of the
// lit top), spec [x, y] (where the glint sits, 0..1 of the bounds), sh (steps darker: a far limb)
export function plate(L, shape, Rm, o = {}) {
  const m = maskOf(L, shape), b = m.bounds(); if (!b) return m; const sh = o.sh || 0, top = Rm.length - 1, back = o.back ?? 0.32, tb = o.top ?? 2;
  const xl = [], xr = [], yt = [], yb = [];
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) if (m.a(x, y)) { xl[y] ??= x; xr[y] = x; yt[x] ??= y; yb[x] = y; }
  const sp = o.spec ?? [0.7, 0.24], sx = b.x + b.w * sp[0], sy = b.y + b.h * sp[1];
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue;
    const w = xr[y] - xl[y] + 1, s = (x - xl[y] + 0.5) / w, t = (y - b.y + 0.5) / b.h, fromTop = y - yt[x], fromBot = yb[x] - y;
    let i;
    const bk = back * (0.8 + 0.5 * t);                                      // the terminator leans: the form turns away more below
    if (s < bk) i = s < 0.16 && t > 0.55 ? top - 2 : top - 3;            // the core shadow; the reflected band on the lower back rim
    else if (t > 0.62 && s < bk + 0.16) i = top - 2;                          // the half-tone where the lower back turns
    else if (fromTop < tb) i = top;                                         // the top, facing up into the light
    else if (fromBot < 1) i = top - 2;                                      // the underside turning away
    else i = top - 1;                                                       // the lit plane, out to the front edge
    if (o.spec !== false && i === top - 1 && ((x + 0.5 - sx) / 2.4) ** 2 + ((y + 0.5 - sy) / 1.5) ** 2 < 1) i = top;
    L.px(x, y, Rm[Math.max(0, Math.min(top, i - sh))]);
  }
  return m;
}
// cloth hung in two drops, from `top` to the knee line `mid` and from there to the `hem` (polylines of as many points,
// back to front). folds: [{ u: [at the top, at the knee, at the hem] (0..1 across), w: its half-width }]: each has a lit
// flank toward the light, a crest and a shadowed flank, with a dark channel to the next; the folds kink where they
// cross the knee line (the break) and the hem rises into a V at every channel. o: base, notch (px), trim + trimW,
// lining (a ramp seen in the channels: the dark backing of a cloak), knee [x, y, r] (the cloth drawn tight over it)
export function cloth(L, top, mid, hem, Rm, folds, o = {}) {
  const n = top.length, m = new Img(L.w, L.h); m.poly([...top, mid[n - 1], ...hem.slice().reverse(), mid[0]], ON);
  const b = m.bounds(), out = new Img(L.w, L.h); if (!b) return out;
  const L1 = (len(sub(mid[0], top[0])) + len(sub(mid[n - 1], top[n - 1]))) / 2, L2 = (len(sub(hem[0], mid[0])) + len(sub(hem[n - 1], mid[n - 1]))) / 2, vm = L1 / (L1 + L2 || 1);
  const lit = Math.sign(top[n - 1][0] - top[0][0]) || 1, base = o.base ?? 0.5, notch = o.notch ?? 3, tw = o.trimW ?? 0;
  const uvIn = (A, B, x, y) => { let best = null; for (let i = 0; i + 1 < n; i++) { const a = A[i], bb = A[i + 1], c = B[i], d = B[i + 1];
    for (let it = 0, v = 0.5; it < 2; it++) { const p0 = [lerp(a[0], c[0], v), lerp(a[1], c[1], v)], p1 = [lerp(bb[0], d[0], v), lerp(bb[1], d[1], v)], e = sub(p1, p0), l2 = e[0] * e[0] + e[1] * e[1] || 1, t = ((x - p0[0]) * e[0] + (y - p0[1]) * e[1]) / l2;
      const m0 = [lerp(a[0], bb[0], clamp(t)), lerp(a[1], bb[1], clamp(t))], m1 = [lerp(c[0], d[0], clamp(t)), lerp(c[1], d[1], clamp(t))], f = sub(m1, m0), f2 = f[0] * f[0] + f[1] * f[1] || 1; v = ((x - m0[0]) * f[0] + (y - m0[1]) * f[1]) / f2;
      if (it === 1) { const err = Math.abs(t - clamp(t)) + Math.abs(v - clamp(v)); if (!best || err < best[2]) best = [(i + clamp(t)) / (n - 1), clamp(v), err]; } } }
    return best; };
  for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) {
    if (!m.a(x, y)) continue; const q1 = uvIn(top, mid, x + 0.5, y + 0.5), q2 = uvIn(mid, hem, x + 0.5, y + 0.5);
    const lower = !!q2 && (!q1 || q2[2] < q1[2]); const [u, v] = lower ? q2 : q1, V = lower ? vm + v * (1 - vm) : v * vm;
    let d = 9; for (const f of folds) { const c = V < vm ? lerp(f.u[0], f.u[1], V / vm) : lerp(f.u[1], f.u[2], (V - vm) / (1 - vm || 1)), k = (u - c) / f.w; if (Math.abs(k) < Math.abs(d)) d = k; }
    const pr = Math.abs(d) < 1 ? Math.cos((d * Math.PI) / 2) : 0, toHem = lower ? (1 - v) * L2 : 99, lift = notch * (1 - pr);
    if (toHem < lift) continue;
    let val = base + pr * 0.2 + (Math.abs(d) < 1 ? (d * lit > 0 ? 0.12 : -0.12) * Math.min(1, Math.abs(d) * 1.8) : 0) - (Math.abs(d) >= 0.9 ? 0.28 : 0) - V * 0.05;
    if (o.knee) { const kd = Math.hypot(x + 0.5 - o.knee[0], y + 0.5 - o.knee[1]); if (kd < o.knee[2]) val += 0.14 * (1 - kd / o.knee[2]); }
    let c = tone(Rm, val);
    if (o.lining && Math.abs(d) >= 0.9 && V > 0.2) c = tone(o.lining, 0.3 + V * 0.3);
    if (o.trim && tw && toHem - lift < tw) c = tone(o.trim, 0.45 + pr * 0.3 + (d * lit > 0 ? 0.12 : -0.08));
    L.px(x, y, c); out.px(x, y, ON);
  }
  return out;
}

// the smear: the crescent the blade's head swept (frame pixels, tail first), `w` px at its fullest, in the four hard
// tones of the ramp (the body, two paler bands, the white rim on the outer side: `side` +1 / -1). It grows from a hard
// point at the tail and is cut square at the head: no stipple
export function smear(L, pts, w, Rm, o = {}) {
  const side = o.side ?? 1, n = pts.length - 1, acc = [0]; let tot = 0; for (let i = 0; i < n; i++) { tot += len(sub(pts[i + 1], pts[i])); acc.push(tot); }
  const wAt = (t) => w * Math.min(1, t * (o.grow ?? 1.7)) ** 0.85 * (t > 0.94 ? 0.55 + 0.45 * (1 - t) / 0.06 : 1);
  let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9; for (const p of pts) { x0 = Math.min(x0, p[0]); y0 = Math.min(y0, p[1]); x1 = Math.max(x1, p[0]); y1 = Math.max(y1, p[1]); }
  for (let y = Math.floor(y0 - w); y <= Math.ceil(y1 + w); y++) for (let x = Math.floor(x0 - w); x <= Math.ceil(x1 + w); x++) {
    let best = null;
    for (let i = 0; i < n; i++) { const a = pts[i], b = pts[i + 1], e = sub(b, a), l2 = e[0] * e[0] + e[1] * e[1] || 1, t = clamp(((x + 0.5 - a[0]) * e[0] + (y + 0.5 - a[1]) * e[1]) / l2), q = [a[0] + e[0] * t, a[1] + e[1] * t], d = Math.hypot(x + 0.5 - q[0], y + 0.5 - q[1]);
      if (!best || d < best.d) { const l = Math.sqrt(l2), nn = [(-e[1] / l) * side, (e[0] / l) * side]; best = { d, k: (x + 0.5 - q[0]) * nn[0] + (y + 0.5 - q[1]) * nn[1], t: (acc[i] + t * l) / tot }; } }
    const hw = wAt(best.t) / 2; if (best.t <= 0 || best.t >= 1 || Math.abs(best.k) > hw) continue;
    const k = best.k / (hw || 1);   // -1 the inner edge .. +1 the outer rim
    L.px(x, y, Rm[k > 0.68 ? 3 : k > 0.3 ? 2 : k > -0.2 ? 1 : 0]);
  }
}

// where a planted blade bites the flags: the floor cracked round it and a lip of broken stone heaved up on both sides,
