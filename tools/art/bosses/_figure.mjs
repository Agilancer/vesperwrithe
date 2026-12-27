// What the lords built on the solids engine (_solid.mjs) share, from the Burnt Chandler on: a hand, cracks that ride with a
// limb, the tidying of a finished picture, a smear, layers taken as differences, and the painting of all a lord's poses on
// several cores at once. Skipped by tools/bake_packs.mjs (the leading underscore).
import { Worker } from 'node:worker_threads';
import os from 'node:os';
import { Img, C, clamp, lerp } from '../px.mjs';
import { V, cone, box, rad } from './_solid.mjs';

const num = (c) => (typeof c === 'number' ? c : C(c));
export const pt = (o, D, d) => V.add(o, D, d);

// ---------------------------------------------------------------- a hand
// w the wrist, D the way it points, N the way the palm looks, c how far the fingers are shut (0 open, 1 a fist), k its size
export function hand(w, D, N, c, k = 1, o = {}) {
  const X = V.unit(V.cross(D, N)), at = (d, s, n) => V.add(V.add(V.add(w, D, d * k), X, s * k), N, n * k), O = [], fr = { F: D, U: X, N }, t = o.thin ?? 1, L0 = o.long ?? 1;
  O.push(box(at(6, 0, 0), [6 * k, 5.6 * k, 3 * k], fr, 2, 2));
  for (let i = 0; i < 4; i++) { const s = (i - 1.5) * 3, L = [6.2, 7, 6.6, 5.2][i] * k * L0, a1 = (12 + 76 * c) * rad, a2 = (22 + 165 * c) * rad, b = at(11, s, 0.4), d1 = V.add(V.mul(D, Math.cos(a1)), N, Math.sin(a1)), d2 = V.add(V.mul(D, Math.cos(a2)), N, Math.sin(a2)), m = V.add(b, d1, L), e = V.add(m, d2, L * 0.86);
    O.push(cone(b, m, 2.1 * k * t, 1.9 * k * t, 0)); O.push(cone(m, e, 1.9 * k * t, (o.claw ? 0.7 : 1.4) * k, 0)); }
  const b = at(3.5, -5, 1.4), m = V.add(V.add(b, D, 4.6 * k), N, (3.4 + c * 1.6) * k), e = V.add(V.add(m, D, (3.6 - c) * k), X, (2.2 + c * 3.4) * k);
  O.push(cone(b, m, 2.6 * k * t, 2.2 * k * t, 0)); O.push(cone(m, V.add(e, N, 0.8 * k), 2.1 * k * t, 1.5 * k * t, 0));
  return O;
}

// ---------------------------------------------------------------- cracks: the edges of cells laid on a skin (u, w in px of it)
const h2 = (x, y, s) => { let n = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1274126177); n = Math.imul(n ^ (n >>> 13), 1103515245); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
// how far (px) a point is from the nearest crack, and which cell it lies in
export function crack(u, w, size, seed) {
  const a = u / size, b = w / size, i = Math.floor(a), j = Math.floor(b); let d1 = 9, d2 = 9, id = 0;
  for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { const cx = i + x + 0.15 + 0.7 * h2(i + x, j + y, seed), cy = j + y + 0.15 + 0.7 * h2(i + x, j + y, seed + 7), d = Math.hypot(a - cx, b - cy); if (d < d1) { d2 = d1; d1 = d; id = h2(i + x, j + y, seed + 13); } else if (d < d2) d2 = d; }
  return [(d2 - d1) * size * 0.5, id];
}
export const noise = (x, y, s = 0) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(h2(i, j, s), h2(i + 1, j, s), u), lerp(h2(i, j + 1, s), h2(i + 1, j + 1, s), u), v); };
// a limb's own skin: how far along it from a, and how far round it, in px
export function skinOf(a, b, r) { const d = V.unit(V.sub(b, a)), e1 = V.unit(V.cross(d, [0.02, 0.05, 1])), e2 = V.cross(d, e1); return (q) => { const v = V.sub(q, a); return [V.dot(v, d), Math.atan2(V.dot(v, e2), V.dot(v, e1)) * r]; }; }

// ---------------------------------------------------------------- the finished picture
// a pixel that agrees with none of its eight neighbours goes over to what most of them are; keep: a Set of tones let be
export function settle(L, keep) {
  const { w: W, h: H } = L;
  for (let t = 0; t < 4; t++) { const S = L.d.slice(); let n = 0;
    for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x, c0 = S[k]; if (!c0 || (keep && keep.has(c0))) continue; const cn = new Map(); let same = 0;
      for (let j = -1; j <= 1 && !same; j++) for (let i = -1; i <= 1; i++) { if (!i && !j) continue; const c = S[k + j * W + i]; if (c === c0) { same = 1; break; } if (c) cn.set(c, (cn.get(c) || 0) + 1); }
      if (same) continue; let b = c0, m = 0; for (const [c, q] of cn) if (q > m) { m = q; b = c; } if (b !== c0) { L.d[k] = b; n++; } }
    if (!n) break; }
}
export const stepUp = (ramps) => { const M = new Map(); for (const R of ramps) R.forEach((c, i) => M.set(num(c), num(R[Math.min(R.length - 1, i + 1)]))); return M; };
// the light along the top of him: one step more where nothing stands over the pixel
export function rim(L, STEP) { const { w: W, h: H } = L, S = L.d.slice(); for (let y = 2; y < H; y++) for (let x = 1; x < W - 1; x++) { const k = y * W + x; if (!S[k] || S[k - W] || S[k - 2 * W]) continue; const c = STEP.get(S[k]); if (c) L.d[k] = c; } }
// the way a thing came: a crescent r px at its thickest, dying to nothing, hard tones, only where the picture is empty
export function smear(L, pts, tones, OX, OY, r0 = 2.6) {
  const at = (t) => { const f = t * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(f)), u = f - i, a = pts[Math.max(0, i - 1)], b = pts[i], c = pts[i + 1], d = pts[Math.min(pts.length - 1, i + 2)], q = (n) => 0.5 * (2 * b[n] + (c[n] - a[n]) * u + (2 * a[n] - 5 * b[n] + 4 * c[n] - d[n]) * u * u + (3 * b[n] - a[n] - 3 * c[n] + d[n]) * u * u * u); return [q(0), q(1)]; };
  const T = new Img(L.w, L.h), R = Math.ceil(r0); for (let i = 0; i <= 700; i++) { const t = i / 700, [x, h] = at(t), r = r0 * t * Math.min(1, (1 - t) * 9 + 0.3), c = tones[t > 0.72 ? 2 : t > 0.4 ? 1 : 0]; if (r < 0.5) continue; for (let b = -R; b <= R; b++) for (let a = -R; a <= R; a++) if (a * a + b * b <= r * r) T.px(Math.round(OX + x + a), Math.round(OY - h + b), c); }
  for (let k = 0; k < T.d.length; k++) if (T.d[k] && !L.d[k]) L.d[k] = T.d[k];
}
// a layer: what `over` has that `under` has not; islands of fewer than `min` px are given back
export function layerOf(over, under, min = 14) {
  const { w: W, h: H } = over, O = new Img(W, H), D = O.d; for (let k = 0; k < D.length; k++) if (over.d[k] && over.d[k] !== under.d[k]) D[k] = over.d[k];
  const seen = new Uint8Array(W * H);
  for (let k = 0; k < D.length; k++) { if (!D[k] || seen[k]) continue; const c = [k]; seen[k] = 1; for (let i = 0; i < c.length; i++) for (const s of [1, -1, W, -W]) { const j = c[i] + s; if (D[j] && !seen[j]) { seen[j] = 1; c.push(j); } } if (c.length < min) for (const i of c) { D[i] = 0; over.d[i] = under.d[i]; } }
  return O;
}

// ---------------------------------------------------------------- all his poses, on several cores
// url: the module whose paint(pose) gives { layers: { name: Img }, at: { key: [x, y] } }; the answer comes back in order
export async function paintAll(url, poses, cores = Math.max(1, Math.min(6, os.cpus().length))) {
  const out = new Array(poses.length), todo = poses.map((_, i) => i);
  await Promise.all(Array.from({ length: Math.min(poses.length, cores) }, () => new Promise((end, fail) => {
    const w = new Worker(new URL('./_figure_worker.mjs', import.meta.url), { workerData: { figure: url } }), next = () => { if (!todo.length) { w.terminate(); end(); return; } const i = todo.shift(); w.postMessage({ i, p: poses[i] }); };
    w.on('error', fail); w.on('message', (m) => { const L = {}; for (const [n, q] of Object.entries(m.layers)) { const I = new Img(m.w, m.h); I.d.set(q); L[n] = I; } out[m.i] = { layers: L, at: m.at }; next(); }); next();
  })));
  return out;
}
// every clip's poses, each different one painted once: { clip: [{ layers, at }] }
export async function paintClips(url, CLIPS) {
  const at = new Map(), poses = []; for (const c of Object.values(CLIPS)) for (const p of c.p) { const k = JSON.stringify(p); if (!at.has(k)) { at.set(k, poses.length); poses.push(p); } }
  const R = await paintAll(url, poses); return Object.fromEntries(Object.entries(CLIPS).map(([n, c]) => [n, c.p.map((p) => R[at.get(JSON.stringify(p))])]));
}
// ---------------------------------------------------------------- a lord too big for one picture a pose
// A long weapon held out makes a picture mostly of nothing. So a pose is cut, level or plumb, into up to n pieces that
// between them hold every pixel of it and as little else as may be; the biggest (the man) comes first, the rest are drawn
// with it at the same feet. -> [{ x, y, w, h }]
export function pieces(L, n = 4, gain = 700) {
  const W = L.w, D = L.d, box = (x0, y0, x1, y1) => { let a = 1e9, b = 1e9, c = -1, d = -1; for (let y = y0; y < y1; y++) for (let x = x0, k = y * W + x0; x < x1; x++, k++) if (D[k]) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; } return c < 0 ? null : { x: a, y: b, w: c - a + 1, h: d - b + 1 }; }, area = (b) => (b ? (b.w + 1) * (b.h + 1) : 0), all = box(0, 0, W, L.h); if (!all) return [];
  const P = [all]; while (P.length < n) { let best = null; P.forEach((p, i) => { const X = p.x + p.w, Y = p.y + p.h, take = (a, b) => { if (!a || !b) return; const g = area(p) - area(a) - area(b); if (!best || g > best.g) best = { g, i, a, b }; };
      for (let x = p.x + 8; x < X - 8; x += 3) take(box(p.x, p.y, x, Y), box(x, p.y, X, Y)); for (let y = p.y + 8; y < Y - 8; y += 3) take(box(p.x, p.y, X, y), box(p.x, y, X, Y)); }); if (!best || best.g < gain) break; P.splice(best.i, 1, best.a, best.b); }
  return P.sort((a, b) => b.w * b.h - a.w * a.h);
}
// an atlas for very many pieces: each goes where it leaves the least waste (the free rectangles are kept, longest first)
export class Tight {
  constructor(W = 2048, H = 2048) { this.W = W; this.H = H; this.items = []; }
  add(name, img, meta = {}) { const b = img.bounds() || { x: 0, y: 0, w: 1, h: 1 }; this.items.push({ name, img: img.crop(b.x, b.y, b.w, b.h), ox: (meta.ox ?? 0) - b.x, oy: (meta.oy ?? 0) - b.y }); return this; }
  build() {
    let F = [{ x: 0, y: 0, w: this.W + 1, h: this.H + 1 }]; const pos = new Map(); let W = 0, H = 0;
    for (const it of [...this.items].sort((a, b) => Math.max(b.img.w, b.img.h) - Math.max(a.img.w, a.img.h) || b.img.w * b.img.h - a.img.w * a.img.h)) { const w = it.img.w + 1, h = it.img.h + 1; let q = null, s = 1e9, s2 = 1e9;
      for (const f of F) if (f.w >= w && f.h >= h) { const a = Math.min(f.w - w, f.h - h), b = f.y + h; if (a < s || (a === s && b < s2)) { s = a; s2 = b; q = f; } } if (!q) throw new Error(`the lord's pictures do not fit ${this.W} x ${this.H}: ${it.name} (${w} x ${h}) is left over`);
      const r = { x: q.x, y: q.y, w, h }; pos.set(it, r); W = Math.max(W, r.x + w - 1); H = Math.max(H, r.y + h - 1); const N = [];
      for (const f of F) { if (r.x >= f.x + f.w || r.x + r.w <= f.x || r.y >= f.y + f.h || r.y + r.h <= f.y) { N.push(f); continue; } if (r.x > f.x) N.push({ x: f.x, y: f.y, w: r.x - f.x, h: f.h }); if (r.x + r.w < f.x + f.w) N.push({ x: r.x + r.w, y: f.y, w: f.x + f.w - r.x - r.w, h: f.h }); if (r.y > f.y) N.push({ x: f.x, y: f.y, w: f.w, h: r.y - f.y }); if (r.y + r.h < f.y + f.h) N.push({ x: f.x, y: r.y + r.h, w: f.w, h: f.y + f.h - r.y - r.h }); }
      F = N.filter((a, i) => a.w > 3 && a.h > 3 && !N.some((b, j) => j !== i && b.x <= a.x && b.y <= a.y && b.x + b.w >= a.x + a.w && b.y + b.h >= a.y + a.h && (j < i || b.w * b.h > a.w * a.h))); }
    const img = new Img(W, H), frames = {}; for (const it of this.items) { const r = pos.get(it); img.blit(it.img, r.x, r.y); frames[it.name] = { x: r.x, y: r.y, w: it.img.w, h: it.img.h, ox: it.ox, oy: it.oy }; } return { img, frames };
  }
}
void clamp;

// ---------------------------------------------------------------- a whole pack of such a figure
// url: its painter; CLIPS: { clip: { p: [pose ...], d: [ticks ...], loop } }; ox, oy: its feet in the picture; keys: the points
// of `at` the game reads, one a frame; most: into how many pieces a picture may be cut; prefix: before every frame's name.
// Each clip has `more`: the other pieces of each frame, drawn with it at the same feet.
// under: the name of a layer that is kept by itself, `under` in the clip, for the game to draw behind the rest (or behind something else)
export async function figurePack(pk, id, url, CLIPS, { ox, oy, keys = [], most = 5, prefix = '', under = '' }) {
  const T = pk.atlas instanceof Tight ? pk.atlas : (pk.atlas = new Tight()), K = pk.kinds[id] || (pk.kinds[id] = {}), done = new Map(), R = await paintClips(url, CLIPS);
  const cut = (img, name) => { if (done.has(img)) return done.get(img); const P = pieces(img, most).map((b, i) => { const key = prefix + name + (i ? '_' + i : ''); T.add(key, img.crop(b.x, b.y, b.w, b.h), { ox: ox - b.x, oy: oy - b.y }); return key; }); done.set(img, P); return P; };
  for (const [name, c] of Object.entries(CLIPS)) { const m = { frames: [], more: [], dur: [...c.d], loop: !!c.loop }; for (const k of keys) m[k] = [];
    R[name].forEach((r, i) => { const img = Object.values(r.layers)[0], P = cut(img, name + '_' + i); m.frames.push(P[0]); m.more.push(P.slice(1)); if (under && r.layers[under]) (m.under || (m.under = []))[i] = r.layers[under].d.some((v) => v) ? cut(r.layers[under], name + '_' + i + '_u') : []; for (const k of keys) m[k].push(r.at[k] ? [Math.round(r.at[k][0]), Math.round(r.at[k][1])] : null); pk.row(name).items.push({ img, ox, oy, name: i + ':' + c.d[i] }); });
    for (const k of keys) if (m[k].every((q) => !q)) delete m[k]; K[name] = m; }
  return pk;
}
