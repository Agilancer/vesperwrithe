// The forge the arms are made on. A weapon is built here as solid forms (blades ground to a ridge or a fuller, turned
// pommels, rods, plates with bevels, blocks) in its own space, then set down on the grid at the angle it is wanted:
// every form is sampled sixteen times a pixel, each sample takes a step of its own master ramp from the way its surface
// faces the one light, and the pixel takes the step most of its samples hold. So nothing is ever a turned bitmap, no
// colour is ever mixed, and a facet that faces the moon at one angle of the swing falls into shade at another.
//
// Local space: a runs hilt to tip along u, b along n (the back of the blade; the edge is on -b). A form's surface faces
// (na, nb, nz), nz towards the eye. A shade is a step 0..4 on a ramp, given as code = ramp id * 8 + step.
import { clamp } from './px.mjs';
import { LIGHT } from './rig.mjs';

const S = 4, NEED = 7;                       // samples a side; how many of the sixteen a pixel must hold to be drawn
const ramps = [], ids = new Map();
export const rid = (R) => { let i = ids.get(R); if (i === undefined) { i = ramps.length; ramps.push(R); ids.set(R, i); } return i * 16; };
let buf = new Uint16Array(0), BW = 0, BH = 0;
const cnt = new Uint8Array(65536), seen = [];
// steps of tone from the light on a surface: hard worked metal runs the whole ramp, hide and wood never blaze
export const METALLIC = (v) => (v > 0.93 ? 4 : v > 0.7 ? 3 : v > 0.32 ? 2 : v > -0.12 ? 1 : v > -0.45 ? 0 : 1);
export const MATTE = (v) => (v > 0.88 ? 3 : v > 0.38 ? 2 : v > -0.1 ? 1 : 0);
export const POLISH = (v) => (v > 0.86 ? 4 : v > 0.6 ? 3 : v > 0.22 ? 2 : 1);

export class Forge {
  constructor(L, h, u, n) {
    this.L = L; this.h = h; this.u = u; this.n = n; this.W = L.w * S; this.H = L.h * S;
    if (buf.length < this.W * this.H) buf = new Uint16Array(this.W * this.H);
    this.x0 = this.y0 = 1e9; this.x1 = this.y1 = -1; this.keep = new Set();   // pixels set singly on purpose
    // the light in the weapon's own space
    this.la = LIGHT[0] * u[0] + LIGHT[1] * u[1]; this.lb = LIGHT[0] * n[0] + LIGHT[1] * n[1]; this.lz = LIGHT[2];
    this.back = this.lb >= -0.08 ? 1 : -1;   // which side of a blade the light is on (a tie goes to its back)
  }
  lit(a, b, z) { return a * this.la + b * this.lb + z * this.lz; }
  // run fn(a, b) -> code (0 = nothing) over every sample of the box a0..a1, b0..b1
  each(a0, a1, b0, b1, fn) {
    const { h, u, n, W, H } = this, c = [[a0, b0], [a1, b0], [a0, b1], [a1, b1]].map(([a, b]) => [(h[0] + u[0] * a + n[0] * b) * S, (h[1] + u[1] * a + n[1] * b) * S]);
    const X0 = Math.max(0, Math.floor(Math.min(...c.map((q) => q[0])))), X1 = Math.min(W - 1, Math.ceil(Math.max(...c.map((q) => q[0])))), Y0 = Math.max(0, Math.floor(Math.min(...c.map((q) => q[1])))), Y1 = Math.min(H - 1, Math.ceil(Math.max(...c.map((q) => q[1]))));
    const da = u[0] / S, db = n[0] / S;
    for (let Y = Y0; Y <= Y1; Y++) {
      const py = (Y + 0.5) / S - h[1], a = (0.5 / S - h[0]) * u[0] + py * u[1], b = (0.5 / S - h[0]) * n[0] + py * n[1];
      let s0 = X0, s1 = X1; const cut = (v, d, lo, hi) => { if (Math.abs(d) < 1e-9) { if (v < lo || v > hi) s1 = -1; return; } const p = (lo - v) / d, q = (hi - v) / d; s0 = Math.max(s0, Math.ceil(Math.min(p, q))); s1 = Math.min(s1, Math.floor(Math.max(p, q))); };
      cut(a, da, a0, a1); cut(b, db, b0, b1); if (s1 < s0) continue;
      let hit = false; for (let X = s0; X <= s1; X++) { const v = fn(a + da * X, b + db * X, X, Y); if (v) { buf[Y * W + X] = v; hit = true; } }
      if (hit) { if (s0 < this.x0) this.x0 = s0; if (s1 > this.x1) this.x1 = s1; if (Y < this.y0) this.y0 = Y; if (Y > this.y1) this.y1 = Y; }
    }
  }
  // the shade a form throws on what lies under it: whatever is already there within `d` px of the shape goes a step down
  under(a0, a1, b0, b1, inside, d = 0.8) {
    // (thrown away from the light: down and back)
    const sa = -this.la * d, sb = -this.lb * d, W = this.W;
    this.each(a0 - d, a1 + d, b0 - d, b1 + d, (a, b, X, Y) => { if (!inside(a - sa, b - sb)) return 0; const w = buf[Y * W + X] - 1; return w > 0 && w & 7 ? ((w - 1) & ~8) + 1 : 0; });
  }
  // a round bar or a string of them: pts [[a, b]...], widths, in R; o.tone, o.i (steps up or down), o.round (its ends),
  // o.wrap (a, side) -> steps down where a binding turns
  rod(pts, ws, R, o = {}) {
    if (typeof ws === 'number') ws = pts.map(() => ws);
    const m = Math.max(...ws) / 2 + 0.1, as = pts.map((p) => p[0]), bs = pts.map((p) => p[1]), a0 = Math.min(...as) - m, a1 = Math.max(...as) + m, b0 = Math.min(...bs) - m, b1 = Math.max(...bs) + m, code = rid(R) + 1, tone = o.tone || METALLIC, up = o.i || 0, top = R.length - 1;
    const segs = []; let acc = 0; for (let i = 0; i + 1 < pts.length; i++) { const p = pts[i], q = pts[i + 1], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1e-3; segs.push([p[0], p[1], dx / l, dy / l, l, ws[i] / 2, ws[i + 1] / 2, acc]); acc += l; }
    const probe = (a, b) => { let best = null, bm = 1.0001; for (let i = 0; i < segs.length; i++) { const g = segs[i]; let t = (a - g[0]) * g[2] + (b - g[1]) * g[3]; if (!o.round && ((i === 0 && t < 0) || (i === segs.length - 1 && t > g[4]))) continue; t = t < 0 ? 0 : t > g[4] ? g[4] : t; const ea = a - g[0] - g[2] * t, eb = b - g[1] - g[3] * t, r = g[5] + ((g[6] - g[5]) * t) / g[4], d = Math.hypot(ea, eb) / (r || 1e-3); if (d < bm) { bm = d; best = [ea / (r || 1), eb / (r || 1), g[7] + t]; } } return best; };
    if (o.shade !== 0) this.under(a0, a1, b0, b1, probe, o.shade || 0.7);
    this.each(a0, a1, b0, b1, (a, b) => {
      const q = probe(a, b); if (!q) return 0; const nz = Math.sqrt(Math.max(0, 1 - q[0] * q[0] - q[1] * q[1])); let k = tone(this.lit(q[0], q[1], nz), q) + up;
      if (o.wrap) k += o.wrap(q[2], (q[1] * 1 + q[0] * 0)); return code + clamp(k, 0, top);
    });
    return this;
  }
  // a turned ball or an egg, with its own spark of light
  ball(a, b, ra, R, o = {}) {
    const rb = o.rb || ra, code = rid(R) + 1, tone = o.tone || POLISH, up = o.i || 0, top = R.length - 1, ins = (x, y) => ((x - a) / ra) ** 2 + ((y - b) / rb) ** 2 <= 1;
    if (o.shade !== 0) this.under(a - ra, a + ra, b - rb, b + rb, ins, o.shade || 0.7);
    this.each(a - ra, a + ra, b - rb, b + rb, (x, y) => { const p = (x - a) / ra, q = (y - b) / rb, d = p * p + q * q; if (d > 1) return 0; const v = this.lit(p, q, Math.sqrt(1 - d)); return code + (o.spark && v > 0.955 ? 8 + top : clamp(tone(v) + up, 0, top)); });
    return this;
  }
  // a cut stone in a bezel: dark at the rim, a deep heart, its glow on the side away from the light, one hard spark
  gem(a, b, r, G, T = null) {
    if (T) this.ball(a, b, r + 0.8, T, { i: -1 }); const code = rid(G) + 1;
    this.each(a - r, a + r, b - r, b + r, (x, y) => { const p = (x - a) / r, q = (y - b) / r, d = p * p + q * q; if (d > 1) return 0; const v = p * this.la + q * this.lb; return code + (v > 0.24 && d < 0.6 ? 8 + 4 : v < -0.38 ? 3 : d > 0.55 ? 1 : 2); });
    return this;
  }
  // a plate of metal cut to an outline (an axe's bit, a flange, a block): pts in order, its faces ground back `bev` px
  // from the outline. o.edge: which sides (index of their first point) are ground keen; o.k: how hard the plate is domed
  plate(pts, R, o = {}) {
    const N = pts.length, as = pts.map((p) => p[0]), bs = pts.map((p) => p[1]), a0 = Math.min(...as), a1 = Math.max(...as), b0 = Math.min(...bs), b1 = Math.max(...bs), code = rid(R) + 1, up = o.i || 0, top = R.length - 1, bev = o.bev ?? 0.9, keen = o.keen ?? 1.9, tone = o.tone || METALLIC, eR = o.ER ? rid(o.ER) + 1 : code;
    let ar = 0; for (let i = 0; i < N; i++) { const p = pts[i], q = pts[(i + 1) % N]; ar += p[0] * q[1] - q[0] * p[1]; } const w = ar > 0 ? 1 : -1;
    const E = pts.map((p, i) => { const q = pts[(i + 1) % N], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1e-3; return [p[0], p[1], dx / l, dy / l, l, (dy / l) * w, (-dx / l) * w, o.edge && o.edge.includes(i)]; });
    const inside = (a, b) => { let c = false; for (let i = 0, j = N - 1; i < N; j = i++) { const p = pts[i], q = pts[j]; if (p[1] > b !== q[1] > b && a < ((q[0] - p[0]) * (b - p[1])) / (q[1] - p[1]) + p[0]) c = !c; } return c; };
    const ca = (a0 + a1) / 2, cb = (b0 + b1) / 2, ha = (a1 - a0) / 2 || 1, hb = (b1 - b0) / 2 || 1, dome = o.k ?? 0.3;
    if (o.shade !== 0) this.under(a0, a1, b0, b1, inside, o.shade || 0.8);
    this.each(a0, a1, b0, b1, (a, b) => {
      if (!inside(a, b)) return 0; let d = 1e9, g = null, dk = 1e9, gk = null;
      for (const e of E) { let t = (a - e[0]) * e[2] + (b - e[1]) * e[3]; t = t < 0 ? 0 : t > e[4] ? e[4] : t; const x = Math.hypot(a - e[0] - e[2] * t, b - e[1] - e[3] * t); if (e[7]) { if (x < dk) { dk = x; gk = e; } } else if (x < d) { d = x; g = e; } }
      if (gk && dk < keen) { const v = this.lit(gk[5] * 0.6, gk[6] * 0.6, 0.8); return eR + (dk < keen * 0.48 ? 8 + top : clamp((v > 0.35 ? 3 : 2) + (o.ER ? 0 : 0), 0, top)); }
      let na = ((a - ca) / ha) * dome, nb = ((b - cb) / hb) * dome, nz = 1; if (g && d < bev) { na += g[5] * 1.2; nb += g[6] * 1.2; } const l = Math.hypot(na, nb, nz); na /= l; nb /= l; nz /= l;
      if (o.mark) { const m = o.mark(a, b, d); if (m === -1) return 0; if (m !== null && m !== undefined) return code + clamp(m, 0, top); }
      return code + clamp(tone(this.lit(na, nb, nz)) + up, 0, top);
    });
    return this;
  }
  // a blade: lo(t), hi(t) its half widths on the edge's side and the back's, c(t) how far its line leans to the back.
  // kind 'double' (a ridge down the middle or a fuller), 'single' (one bevel, a spine), 'hamon' (a tempered edge).
  // E: an affliction's ramp, burning in from the edges to the point round a core of the blade's own metal
  blade(o) {
    const { from, to } = o, len = to - from, R = o.R, code = rid(R) + 1, eC = o.E ? rid(o.E) + 1 : 0, N = 40, lo = [], hi = [], ce = []; let m0 = 0, m1 = 0;
    for (let i = 0; i <= N; i++) { const t = i / N; lo.push(o.lo(t)); hi.push(o.hi(t)); ce.push(o.c ? o.c(t) : 0); m0 = Math.max(m0, lo[i] - ce[i]); m1 = Math.max(m1, hi[i] + ce[i]); }
    const at = (T, t) => { const x = t * N, i = Math.min(N - 1, x | 0); return T[i] + (T[i + 1] - T[i]) * (x - i); }, back = this.back, g0 = o.gleam ?? 0.3, slant = 1.1, hard = o.bare ? 0 : 1;
    const wide = Math.max(...lo.map((v, i) => v + hi[i])), fine = wide < 2.6;
    if (o.shade !== 0) this.under(from, to, -m0, m1, (a, b) => { const t = (a - from) / len; if (t < 0 || t > 1) return false; const y = b - at(ce, t); return y > -at(lo, t) && y < at(hi, t); }, o.shade || 0.6);
    this.each(from, to, -m0, m1, (a, b) => {
      const t = (a - from) / len; if (t < 0 || t > 1) return 0; const y = b - at(ce, t), l = at(lo, t), h = at(hi, t); if (y < -l || y > h) return 0;
      const s = y < 0 ? y / l : y / h, as = Math.abs(s), q = s * back + (wide < 4.6 && o.kind !== 'single' && o.kind !== 'hamon' ? clamp((4.9 - wide) * 0.3, 0, 0.55) + (wide < 3.4 && Math.abs(Math.abs(this.u[0]) - Math.abs(this.u[1])) < 0.03 ? 0.15 : 0) : 0);   // on a slim blade the lit side is the broader of the two, so no angle loses it
      let k, strong = 0;
      // the sky slides along polished steel: two slanted patches a step brighter, a dark reach between them
      const g = t * len + b * slant, w = len * 0.13 + 1.2, p1 = Math.abs(g - len * g0), p2 = Math.abs(g - len * (g0 + 0.44)), sheen = hard && !o.calm && (p1 < w || p2 < w * 0.62) ? 1 : 0, dull = hard && !o.calm && Math.abs(g - len * (g0 + 0.23)) < w * 0.7 ? 1 : 0;
      if (o.kind === 'hamon') {
        const edge = -s > (o.hamon ? o.hamon(t) : 0.3); if (edge) { k = as > 0.55 || sheen ? 4 : 3; if (k === 4) strong = 8; } else if (s > 0.62) k = back > 0 ? 3 : 1; else k = 2 + (sheen && s < 0.3 ? 1 : 0) - (dull && s < 0 ? 1 : 0);
        if (eC && (t > 0.9 || as > 1.16 - t * 1.05 || edge)) return eC + (edge ? (as > 0.5 ? 12 : 3) : s > 0.4 ? 1 : 2);
        return code + clamp(k, 0, 4) + strong;
      }
      if (o.kind === 'single') {
        const L = back < 0, bev = o.bevel ?? 0.3;   // the ground bevel on the edge's side, the spine at the back
        if (s < -bev) { k = as > 0.66 || L ? 4 : 3; strong = k === 4 ? 8 : 0; }
        else if (s > 0.6) k = L ? 1 : 2 + (sheen ? 1 : 0); else { k = L ? 2 : 2; if (sheen) k++; if (o.fuller && t < o.fuller && t > 0.05 && s > 0.0 && s < 0.6) { k = o.twin && s > 0.24 && s < 0.36 ? 2 : 0; strong = fine ? 0 : 8; } }
        if (eC && (t > 0.9 || s < -bev || as > 1.12 - t * 1.0)) return eC + (s < -bev ? (as > 0.62 || sheen ? 12 : 3) : s > 0.6 ? (L ? 1 : 3) : 2);
        return code + clamp(k, 0, 4) + strong;
      }
      // a double edge: the half that faces the light and the half that does not, a keen bevel on either. A narrow blade is
      // kept to those two halves (a lane under a pixel and a half breaks into a checkerboard on the diagonal)
      const edge = as > (wide < 4.6 ? 0.52 : 0.66), slim = wide < 4.6;
      if (q > 0) { k = edge || sheen ? 4 : 3; if (dull) k = edge && !slim ? 4 : 3; } else { k = edge ? 1 : 2; if (sheen) k = slim ? 2 : k + 1; else if (dull) k = 1; }
      if (edge && q > 0 && !slim) strong = 8;
      if (o.groove && t > 0.05 && t < o.groove) { if (slim ? q < 0.12 : as < 0.42) { k = 1; strong = 8; } }
      else if (o.fuller && t < o.fuller && t > 0.03) {
        if (slim) { if (q < 0) k = 1; }
        else if (o.twin && wide > 6) { const e = Math.abs(as - 0.44); if (e < 0.19) { k = q > 0 ? 1 : 0; strong = 8; } else if (as < 0.25) k = 3; }
        else { const f = Math.max(o.fw ?? 0.3, 1.5 / wide); if (as < f) { k = q > 0 ? 0 : 1; strong = 8; } else if (as < f + 0.2 && q < 0) k = 3; }
      } else if (o.ridge && as < 0.7 / wide * 1.4 && wide > 3.4) { k = 4; strong = 8; }
      if (eC && t > 0.04 && (t > 0.9 || as > 1.1 - t * 1.02)) { if (q > 0) return eC + (edge || sheen ? 12 : 3); return eC + (edge ? 1 : sheen ? 3 : 2); }
      return code + clamp(k, 0, 4) + strong;
    });
    return this;
  }
  // a few loose samples: a line of px-wide detail (an inlay, a seam, a string), laid flat in one step of a ramp
  line(p, q, w, R, k, strong = 1) { const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1e-3, ux = dx / l, uy = dy / l, r = w / 2, c = rid(R) + 1 + k + (strong ? 8 : 0); this.each(Math.min(p[0], q[0]) - r, Math.max(p[0], q[0]) + r, Math.min(p[1], q[1]) - r, Math.max(p[1], q[1]) + r, (a, b) => { const t = (a - p[0]) * ux + (b - p[1]) * uy; return t >= -r * 0.5 && t <= l + r * 0.5 && Math.abs((a - p[0]) * -uy + (b - p[1]) * ux) <= r ? c : 0; }); return this; }
  // one whole pixel, for a rivet or a rune: snapped to the grid, so it is always one pixel and never a smear of two
  dot(a, b, R, k, w = 1, hh = 1) { const x = Math.floor(this.h[0] + this.u[0] * a + this.n[0] * b), y = Math.floor(this.h[1] + this.u[1] * a + this.n[1] * b), c = rid(R) + 1 + k + 8; for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) this.keep.add((y + j) * 4096 + x + i); for (let j = 0; j < hh * S; j++) for (let i = 0; i < w * S; i++) { const X = x * S + i, Y = y * S + j; if (X < 0 || Y < 0 || X >= this.W || Y >= this.H) continue; buf[Y * this.W + X] = c; } this.x0 = Math.min(this.x0, x * S); this.x1 = Math.max(this.x1, Math.min(this.W - 1, (x + w) * S)); this.y0 = Math.min(this.y0, y * S); this.y1 = Math.max(this.y1, Math.min(this.H - 1, (y + hh) * S)); return this; }
  // set it all down on the grid, and clear the bench. A pixel left standing alone among its neighbours (a lane too thin for
  // the angle, a corner of a facet) takes the nearest tone of its own metal beside it: only what was set down as a single
  // pixel on purpose (dot, a ball's spark) stays one
  done() {
    const { L, W } = this; if (this.x1 < 0) { this.keep.clear(); return; }
    const px0 = Math.max(0, (this.x0 / S) | 0), px1 = Math.min(L.w - 1, (this.x1 / S) | 0), py0 = Math.max(0, (this.y0 / S) | 0), py1 = Math.min(L.h - 1, (this.y1 / S) | 0), w = px1 - px0 + 3, h = py1 - py0 + 3;
    let map = new Int32Array(w * h).fill(-1);
    for (let y = py0; y <= py1; y++) for (let x = px0; x <= px1; x++) {
      let tot = 0; seen.length = 0;
      for (let j = 0; j < S; j++) { let i0 = (y * S + j) * W + x * S; for (let i = 0; i < S; i++, i0++) { const v = buf[i0]; if (!v) continue; buf[i0] = 0; tot++; const base = ((v - 1) & 8) ? v - 8 : v; if (!cnt[base]) seen.push(base); cnt[base] += (v - 1) & 8 ? 3 : 2; } }
      let best = 0, bn = 0; for (const c of seen) { if (cnt[c] > bn) { bn = cnt[c]; best = c; } cnt[c] = 0; }
      if (tot >= NEED) map[(y - py0 + 1) * w + x - px0 + 1] = best - 1;
    }
    const near = [-1, 1, -w, w, -w - 1, -w + 1, w - 1, w + 1];
    for (let pass = 0; pass < 3; pass++) {
      const out = map.slice(); let moved = 0;
      for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) {
        const i = y * w + x, c = map[i]; if (c < 0 || this.keep.has((y + py0 - 1) * 4096 + x + px0 - 1)) continue;
        if ((x + y + pass) & 1) continue;                      // two neighbours never swap tones with each other in one pass
        let same = 0, best = -1, bd = 1e9; for (let k = 0; k < 8; k++) { const o = map[i + near[k]]; if (o < 0) continue; if (o === c) { same = 1; break; } const d = (o >> 4 === c >> 4 ? Math.abs((o & 7) - (c & 7)) : 6) + (k > 3 ? 0.5 : 0); if (d < bd) { bd = d; best = o; } }
        if (!same && best >= 0) { out[i] = best; moved++; }
      }
      map = out; if (!moved && pass) break;
    }
    for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) { const c = map[y * w + x]; if (c >= 0) L.d[(y + py0 - 1) * L.w + x + px0 - 1] = ramps[c >> 4][c & 7]; }
    this.keep.clear(); this.x0 = this.y0 = 1e9; this.x1 = this.y1 = -1;
  }
}
