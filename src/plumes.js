// The smoke of a far city, going up: each plume is a file of billows (tools/art/smoke.mjs, a picture for every size) that
// leave its fire one after another, swell as they climb, lean off east with the wind and roll to this side and that; the
// oldest shrink away and part into flat wisps. All of it is read off the simulation clock, and it stands
// still when the system asks for less motion. A plume: { x, y } its fire in the strip's own px, w how thick it starts, h how
// high it goes, s how near it is (it leans less the nearer).
import { G } from './state.js';
import { ART, draw, need } from './assets.js';

const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const { exp, log, floor, round, max, min } = Math, frac = (v) => v - floor(v), hash = (a, b) => frac(Math.sin(a * 127.1 + b * 311.7) * 43758.5453);
const T = 46;   // ticks from one billow to the next
export function drawPlumes(g, atlas, plumes, x0, y0) {
  if (!need(atlas)) return; const F = ART.atlases[atlas].frames; if (!F.smlo2_0) return; const t = motion?.matches ? 0 : G.tick;
  plumes.forEach((P, n) => { const X0 = x0 + P.x, Y0 = y0 + P.y; if (X0 > G.ww + 60 || X0 + P.h < -80) return;
    const c = (0.68 * P.w) / P.h, Q = log(3.8) / (2.1 * c), b0 = floor(t / T), f = t / T - b0;   // a billow stands 0.68 of its own radius over the one after it, so u(q) runs on an exponential
    for (let k = floor(Q); k >= 0; k--) { const q = k + f, u = (0.75 / 2.1) * (exp(2.1 * c * q) - 1); if (u > 1) continue; const id = b0 - k + n * 37, j = u * P.h;
      let r = P.w * (0.75 + u * 2.1) * (0.8 + 0.4 * hash(id, 5)); const x = X0 + j * 0.2 + (j * j * 0.0046) / P.lean + (id & 1 ? 1 : -1) * r * (0.25 + 0.35 * hash(id, 6)), y = Y0 - j;
      if (u > 0.8) { const e = (u - 0.8) / 0.2, l = [6, 12, 18, 26, 36], z = min(4, max(0, round((r * 2.2 * Math.sin(Math.PI * min(1, e * 0.9 + 0.1)) - 6) / 8))); if (id % 2 === 0) draw(g, atlas, 'smw' + l[z], round(x + e * r * 1.4), round(y - r * 0.4)); r *= 1 - e * e; }
      const fray = P.fray && u > 0.16, wisp = (s, X, Y) => draw(g, atlas, 'smw' + [6, 12, 18, 26, 36][min(4, max(0, round((s - 6) / 8)))], round(X), round(Y));
      if (P.fray && G.moonSX != null) { const m = Math.hypot(x - G.moonSX, y - G.moonSY); if (m < 34 + r) { if (id % 4 === 0) wisp(r * 1.8, x, y - r * 0.3); if (m < 26 + r * 0.6) continue; r *= 0.7; } }   // over the moon it parts into wisps: never a bite out of the disc
      if (fray && id % 3 === 0) wisp(r * 1.3, x + (id & 1 ? 1 : -1) * r * 1.15, y + r * 0.3);
      r = round(r); if (r < 2) continue; const kind = u < 0.45 && r <= 16 || r < 4 ? 'lo' : 'hi'; draw(g, atlas, `sm${kind}${min(r, 27)}_${((id % 3) + 3) % 3}`, round(x), round(y)); } });
}
