// The kit for a kind remade from scratch (tools/art/foes/redo/<family>/<kind>.mjs): the Procession's redo stage and
// forge (see tools/art/foes/procession/redo/HANDBOOK.md), and clip(): one clip from a key painter.
export * from '../procession/redo/_stage.mjs';
import { stage } from '../procession/redo/_stage.mjs';
// clip(K, name, n, dur, paint, o): n keys; paint(st, f) draws key f on the stage st and returns st.done({ body, anch, fl }).
//   K: { w, h } the kind's half-width and height (and anything else you like); dur: ticks a key, or a list
//   f: { name, j, n, t (0..1 along the clip), a (phase of a loop, radians), live (1 on the keys in o.live) }
//   o: { loop, live: [keys whose st.hit() slices are the blow], ev: { key: 'name' } events its controller reads }
// -> { frames, dur, loop, body: [box per key], hit: { key: [x, y, w, h] }, pt: { key: [x, y] } (the muzzle on live and
//    event keys), ev, cl: { name: [point per key] } (cloth hoists), fl: [wicks per key] }
export function clip(K, name, n, dur, paint, o = {}) {
  const out = { frames: [], dur: Array.isArray(dur) ? dur : Array.from({ length: n }, () => dur), loop: !!o.loop, body: [], hit: {}, pt: {}, ev: o.ev || {}, cl: {}, fl: [] };
  for (let j = 0; j < n; j++) {
    const f = { name, j, n, t: n > 1 ? j / (n - 1) : 0, a: (j * 2 * Math.PI) / n, live: o.live && o.live.includes(j) ? 1 : 0 };
    const d = paint(stage({ w: K.w, h: K.h, n: K.n || 7, elite: !!K.big }, f, K.canvas), f);
    out.frames.push({ img: d.F.img, ox: d.F.ox, oy: d.F.oy }); out.body.push(d.body);
    if (f.live && d.boxes.length) { const x0 = Math.min(...d.boxes.map((b) => b[0])), y0 = Math.min(...d.boxes.map((b) => b[1])), x1 = Math.max(...d.boxes.map((b) => b[0] + b[2])), y1 = Math.max(...d.boxes.map((b) => b[1] + b[3])); out.hit[j] = [x0, y0, x1 - x0, y1 - y0]; }
    if (f.live || out.ev[j]) out.pt[j] = d.tip;
    for (const [q, p] of Object.entries(d.anch || {})) (out.cl[q] ??= [])[j] = p.map(Math.round);
    out.fl[j] = (d.fl || []).map((p) => p.map(Math.round));
  }
  if (!Object.keys(out.hit).length) delete out.hit; if (!Object.keys(out.cl).length) delete out.cl; if (!out.fl.some((l) => l.length)) delete out.fl;
  return out;
}
