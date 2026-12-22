// The storm over Castle Velscour (src/nightsky.js, a `bolt` layer before the castle's own picture): every seven to twelve
// seconds a thread of lightning comes down behind its towers, a different one each time, there for a sixth of a second and a
// last glimmer after. Never the whole sky lit, never two in a second; none when the system asks for less motion.
import { G } from './state.js';
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const { floor, round, abs, sign } = Math, hash = (a, b) => { const v = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
const EVERY = 560, HOT = ['#dfe1dc', '#94b8f2', '#4f6094', '#38467c'];   // (master ramps: marble, royal, sky)
export function drawBolt(g, cx) {
  if (motion?.matches) return; const n = floor(G.tick / EVERY), t = G.tick - n * EVERY - floor(hash(n, 1) * 150); if (t < 0 || t > 17 || (t > 6 && t < 9)) return;
  const c = t < 2 ? 1 : t < 5 ? 0 : t < 7 ? 1 : t < 12 ? 2 : 3, line = (x, y, to, k, w) => { let i = 0; while (y < to && i < 26) { const h = 5 + floor(hash(n * 31 + k, i) * 9), x1 = x + round((hash(n * 17 + k, i + 40) - 0.5 + (k ? sign(k) * 0.35 : 0)) * 13), d = abs(x1 - x);
      if (w > 1 && c < 2) { g.fillStyle = HOT[2]; g.fillRect(x - 1, y, w + 2, h); } g.fillStyle = HOT[c]; g.fillRect(x, y, w, h); if (d) g.fillRect(Math.min(x, x1), y + h - 1, d + 1, 1); x = x1; y += h; if (!k && (i === 5 || i === 9) && hash(n, i) > 0.3) line(x, y, y + 34 + hash(n, i + 3) * 30, hash(n, i + 5) > 0.5 ? i : -i, 1); i++; } };
  line(cx + round((hash(n, 2) - 0.5) * 380), 0, 170 + hash(n, 3) * 40, 0, 2);
}
