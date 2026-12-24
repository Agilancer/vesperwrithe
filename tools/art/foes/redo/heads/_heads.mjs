// What the five heads remade here share (Chattering Skull, Burning Skull, Cyclops Head, Bell-Head, Marble Bust): clay models
// (../_clay.mjs), the finishing, and a table of keys baked into clips.
import { clip, PAL, INK, Img, clamp, lerp, R, stage } from '../_kit.mjs';
import { finish } from '../rogues/_men.mjs';
import { followAll, toHead } from '../_trunk.mjs';
export * from '../_clay.mjs';
export { PAL, INK, Img, clamp, lerp, R, stage };
export const S = Math.sin, TAU = Math.PI * 2;
// a mark given as nought ticks is shown till the blow lands, or the thing leaves its hand (a clip with neither: as long as its key). The game no
// longer holds the pose of a clip that has a mark of its own: `wind: [key, ticks]` is how much longer that key is held, so he has the time he had
const markOf = (tell, keys, blow) => { const at = Object.keys(blow || {}).map(Number).filter((j) => j > tell[0]), to = at.length ? Math.min(...at) : tell[0] + 1; return [tell[0], tell[1], keys.slice(tell[0], to).reduce((n, q) => n + q[0], 0), ...tell.slice(3)]; };
// table: { clip: { keys: [[dur, pose] ...], loop, ev, hit, tell, ... } }; paint(st, f, pose) -> what finish wants
export function bakeTable(K, paint, table, only) {
  const clips = {};
  for (const [name, c] of Object.entries(table)) { if (only && !only.includes(name)) continue; const { keys: K0, wind, loop, ev, hit, pt, live, ...rest } = c, keys = wind ? K0.map((q, i) => (i === wind[0] ? [q[0] + wind[1], q[1]] : q)) : K0;
    if (rest.tell && !rest.tell[2]) rest.tell = markOf(rest.tell, keys, hit || ev);
    const r = clip({ canvas: { w: 220, h: 190, ox: 110 }, ...K }, name, keys.length, keys.map((q) => q[0]), (st, f) => { const p = keys[f.j][1]; return finish(st, { back: K.back ?? 0, low: p.lies ? 0 : K.low, ...paint(st, f, p) }); }, { loop, ev, live: live || (hit ? Object.keys(hit).map(Number) : []) });
    if (hit) r.hit = hit; if (pt) r.pt = { ...r.pt, ...pt }; clips[name] = Object.assign(r, rest); }
  followAll(clips, (v) => (j, x, y) => { const f = v.frames[j]; return f.img.a(x + f.ox, y + f.oy) > 0; });
  if (K.fore || K.top) for (const [k, v] of Object.entries(clips)) if (!/^death/.test(k) && v.body) v.body = toHead(v.body, K, (j) => { const q = v.frames[j], b = q.img.bounds(); return b ? [b.x + b.w - q.ox, b.y - q.oy] : [-99, 0]; });
  return { clips };
}
// ---- fire: tongues that rise from a root, one body with an outline of its own, hot in the middle. T: [[x, y, lean, len, w] ...]
// in frame px; each tongue is a teardrop that bends as it climbs. The bands are cut hard: no haze, no lone spark
export function fire(L, T, M, o = {}) {
  const pts = []; for (const [x, y, lean, len, w, wag = 0] of T) for (let t = 0; t <= 1; t += 0.06) pts.push([x + lean * t * len + S(t * 3.4 + wag) * w * 0.35 * t, y - t * len * (o.up ?? 1), w * Math.pow(1 - t, 0.72) * (0.72 + 0.5 * S(Math.min(1, t * 2.2) * Math.PI * 0.5))]);
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const [x, y, r] of pts) { x0 = Math.min(x0, x - r); x1 = Math.max(x1, x + r); y0 = Math.min(y0, y - r); y1 = Math.max(y1, y + r); }
  for (let y = Math.floor(y0); y <= y1; y++) for (let x = Math.floor(x0); x <= x1; x++) { let v = -9; for (const [a, b, r] of pts) { const d = r - Math.hypot(x + 0.5 - a, y + 0.5 - b); if (d > v) v = d; } if (v <= 0) continue; const h = o.hot ?? 1, i = v * h > 3.1 ? 4 : v * h > 2 ? 3 : v * h > 1 ? 2 : 1; L.px(x, y, M[clamp(i + (o.d || 0), 0, M.length - 1)]); }
}
