// What hangs from the repainted three (p03 the Legionnaire's cape and crest, p05 the yoke's cages, p06 the Saint's robe):
// chains of points with weight and drag, run through a whole clip tick by tick from the body's own movement, so a hem
// lags, overshoots and settles. And the fight each of them had before he was repainted, held fixed (_fights.json).
import fs from 'node:fs';
import { movement } from '../timing.mjs';
const { hypot, min, max, atan2, PI } = Math;
export const FIGHTS = JSON.parse(fs.readFileSync(new URL('./_fights.json', import.meta.url), 'utf8'));
// the boxes, the blow and the point it lands of a key, as they were
export function sameFight(n, f, out) {
  const c = FIGHTS[n][f.name + (n === 3 && f.second ? '2' : '')], j = f.j; if (!c) return out;
  return { ...out, body: c.body[j], boxes: (c.hit[j] || []).map((b) => b.slice()), tip: c.tip[j] || out.tip };
}
export const fightOf = (n, f) => { const c = FIGHTS[n][f.name + (n === 3 && f.second ? '2' : '')]; return c ? { hit: c.hit[f.j] || [], tip: c.tip[f.j] } : { hit: [] }; };

// keys: [{ d ticks, p root (world), r [[x, y], ...] where each point would rest from the root, lim [x, ...] the farthest forward each may
// come, fl the floor }]. loop: run round until it repeats. from: { p, at } the root and points it starts from; to: points the last keys come
// home to. k: how stiffly each point holds its rest (0 hangs free). Returns, for every key, its points from the root at the key's middle.
export function swing(keys, { loop = false, from, to, g = 0.3, drag = 0.92, k = () => 0, home = 3, wrap = 0 } = {}) {
  const n = keys[0].r.length, reps = loop ? 6 : 1, seq = []; let t = 0;
  if (!loop && from) seq.push({ t: -3, p: from.p, r: keys[0].r, lim: keys[0].lim, fl: keys[0].fl, j: -1 });
  for (let q = 0; q < reps; q++) keys.forEach((s, j) => { seq.push({ t: t + s.d / 2, p: [s.p[0] + wrap * q, s.p[1]], r: s.r, lim: s.lim, fl: s.fl, j, q }); t += s.d; });
  const mixp = (a, b, u) => a.map((v, i) => v + (b[i] - v) * u), at = (T) => { let i = 0; while (i + 1 < seq.length && seq[i + 1].t <= T) i++; const a = seq[i], b = seq[i + 1]; if (!b || T <= a.t) return a; const u = (T - a.t) / (b.t - a.t), e = u * u * (3 - 2 * u) * 0.5 + u * 0.5; return { p: mixp(a.p, b.p, e), r: a.r.map((v, m) => mixp(v, b.r[m], u)), lim: a.lim && b.lim ? mixp(a.lim, b.lim, u) : a.lim || b.lim, fl: a.fl }; };
  const T0 = seq[0].t, s0 = at(T0), st = (from?.at || s0.r).map(([x, y]) => [s0.p[0] + x, s0.p[1] + y]), pv = st.map((v) => v.slice()), out = [];
  let nx = !loop && from ? 1 : 0;
  for (let T = T0; nx < seq.length; T += 0.5) {
    const s = at(T); while (nx < seq.length && seq[nx].t <= T) { if (!loop || seq[nx].q === reps - 1) out[seq[nx].j] = st.map(([x, y]) => [x - s.p[0], y - s.p[1]]); nx++; }
    for (let i = 0; i < n; i++) { const c = st[i], q = pv[i], kk = k(i, n) * 0.5, vx = (c[0] - q[0]) * drag ** 0.5, vy = (c[1] - q[1]) * drag ** 0.5; pv[i] = c.slice(); c[0] += vx + kk * (s.p[0] + s.r[i][0] - c[0]); c[1] += vy + g * 0.25 + kk * (s.p[1] + s.r[i][1] - c[1]); }
    for (let it = 0; it < 5; it++) for (let i = 0; i < n; i++) { const a = i ? st[i - 1] : s.p, ra = i ? s.r[i - 1] : [0, 0], l = hypot(s.r[i][0] - ra[0], s.r[i][1] - ra[1]), c = st[i], dx = c[0] - a[0], dy = c[1] - a[1], d = hypot(dx, dy) || 0.001, w = i ? 0.5 : 0; c[0] -= (dx * (d - l) * (1 - w)) / d; c[1] -= (dy * (d - l) * (1 - w)) / d; if (i) { a[0] += (dx * (d - l) * w) / d; a[1] += (dy * (d - l) * w) / d; }
      if (s.lim && c[0] - s.p[0] > s.lim[i]) c[0] = s.p[0] + s.lim[i]; if (s.fl != null && c[1] > s.fl) { c[1] = s.fl; pv[i][0] += (c[0] - pv[i][0]) * 0.3; } }
  }
  if (to) for (let i = 0; i < home; i++) { const j = keys.length - home + i, w = (i + 1) / (home + 0.35); if (out[j]) out[j] = out[j].map((v, m) => mixp(v, to[m], w)); }
  return out;
}
// how far each length of a chain stands off the plumb, in degrees (+ back), and that read anywhere along it (v 0..1)
export const leans = (pts) => pts.map((q, i) => { const a = i ? pts[i - 1] : [0, 0]; return (atan2(a[0] - q[0], q[1] - a[1]) * 180) / PI; });
export const along = (a, v) => { const x = max(0, min(a.length - 1, v * a.length - 0.5)), i = Math.floor(x), b = a[min(a.length - 1, i + 1)]; let d = b - a[i]; return a[i] + d * (x - i); };
// a smooth curve through a chain (its root first), n steps
export function curve(pts, n) { const q = [[0, 0], ...pts], m = q.length - 1, out = []; for (let i = 0; i <= n; i++) { const x = (i / n) * m, k = min(m - 1, Math.floor(x)), t = x - k, a = q[max(0, k - 1)], b = q[k], c = q[k + 1], d = q[min(m, k + 2)]; out.push([0, 1].map((e) => 0.5 * (2 * b[e] + (c[e] - a[e]) * t + (2 * a[e] - 5 * b[e] + 4 * c[e] - d[e]) * t * t + (3 * b[e] - a[e] - 3 * c[e] + d[e]) * t ** 3))); } return out; }

// every clip of a kind run once: make(f, keyFrames) gives the chains' keys; memo by kind. read(f) -> that key's chains
export function simulate(plan, restOf, chains) {
  let memo = null;
  return (k, f) => {
    if (!memo) { memo = {}; const all = movement(k, plan), run = (name) => { const { frames, loop } = all[name], rest = restOf(name, all), o = {}; let x = 0; const X = frames.map((q) => (x += q.adv || 0));
      for (const [id, c] of Object.entries(chains)) { const keys = frames.map((q, j) => { const s = c.key(q, frames[j - 1]); return { ...s, d: q.d, p: [s.p[0] + (c.still ? 0 : X[j]), s.p[1]] }; }); let from, to;
        if (rest && rest.start) { const s = c.key(all[rest.start].frames[0]); from = { p: s.p, at: memo[rest.start][id][0] }; } if (rest && rest.end) to = memo[rest.end][id][0]; o[id] = swing(keys, { loop, from, to, wrap: x, ...c.o }); } memo[name] = o; };
      const names = Object.keys(all), idle = names.filter((q) => /^idle/.test(q)); for (const q of idle) run(q); for (const q of names) if (!idle.includes(q)) run(q); memo.$ = new Map(names.flatMap((q) => all[q].frames.map((w) => [q + '|' + w.j, q]))); }
    const name = memo[f.name + '2'] && f.second && !/2$/.test(f.name) ? f.name + '2' : f.name, o = {}; for (const id of Object.keys(chains)) o[id] = memo[name][id][f.j]; return o;
  };
}
