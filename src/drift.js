// What hangs in a room's air, area by area: embers and ash over the forges, dust in the halls and libraries, rime in the
// Observatory, spores where it is damp and green, violet cinders under the Black Sun. A light layer over the masonry and
// behind everyone in the room (src/main.js), on top of the few rooms that have a set piece of their own (src/accents.js).
// Every speck is a shape of three to five pixels in a master ramp's colours (assets/art.json ENV), never one pixel. Each
// is fixed in the room's air and lives a while, fading in and out, then is born again elsewhere, all from the simulation
// clock (no state: a pause holds them, a room entered again finds them where the clock says). At most 14 specks and 28
// rectangles a frame; nothing at all when the system asks for less motion.
import { G } from './state.js';

const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const FLAME = ['#7a1608', '#c83a0c', '#f47a18', '#ffc23c'], CREAM = ['#7d6b4d', '#aa9670', '#d1c19b', '#f1e7c9'];
const GOLD = ['#d9a633', '#f7d868'], ICE = ['#5296b4', '#8cc4d2', '#cceeee'], GRASS = ['#37733f', '#62984a'], VIO = ['#82248a', '#ae46a8', '#da86c8'];

// per kind: how many, how long one lives (ticks), its drift (px a tick), how far it sways, how strong at its brightest
const KIND = {
  embers: { n: 14, life: 260, vx: 0.05, vy: -0.32, sway: 5, a: 0.95 },
  dust: { n: 12, life: 420, vx: 0.11, vy: 0.04, sway: 3, a: 0.75, indoor: true },
  snow: { n: 14, life: 380, vx: -0.12, vy: 0.3, sway: 7, a: 0.9 },
  spores: { n: 12, life: 460, vx: 0.04, vy: -0.08, sway: 9, a: 0.8 },
  violet: { n: 14, life: 300, vx: 0.02, vy: -0.24, sway: 4, a: 0.9 },
};
const AREA = {
  cinder: 'embers', foundry: 'embers', armoury: 'embers', boneyards: 'embers',
  stacks: 'dust', cloister: 'dust', chapel: 'dust', mirrors: 'dust', keep: 'dust', dukesrow: 'dust', library: 'dust', hall: 'dust',
  observatory: 'snow', conservatory: 'spores', undercroft: 'dust', aqueduct: 'spores', spire: 'violet', magesrise: 'violet', gardens: 'spores', sunken: 'dust', mines: 'dust', carnival: 'embers', inverted: 'dust',
};
export const driftOf = (r) => { const k = r && (r.drift || AREA[r.area] || AREA[r.theme]); return k && !(KIND[k].indoor && r.outdoor) ? k : null; };

const frac = (v) => v - Math.floor(v);
const hash = (a, b) => frac(Math.sin(a * 127.1 + b * 311.7) * 43758.5453);
const PAD = 24;

// a speck: its colours, then its shape from (x, y) as one or two rectangles
function speck(g, kind, i, x, y, a) {
  const r = (c, X, Y, w, h, k = 1) => { g.globalAlpha = a * k; g.fillStyle = c; g.fillRect(X, Y, w, h); };
  if (kind === 'embers') {
    if (i % 3 === 2) { r(CREAM[1 + (i & 1)], x, y, 2, 1); r(CREAM[0], x + 1, y + 1, 1, 1, 0.8); }   // a fleck of ash, falling
    else { r(FLAME[2 + (i & 1)], x, y, 1, 2); r(FLAME[1], x, y + 2, 1, 1, 0.7); }                    // a spark and its cooling tail
  } else if (kind === 'dust') { r(i & 1 ? GOLD[1] : CREAM[3], x, y, 2, 1); r(CREAM[2], x + 1, y + 1, 2, 1, 0.7); }
  else if (kind === 'snow') { const c = ICE[1 + (i & 1)]; if (i % 2 === 0) { r(c, x - 1, y, 3, 1); r(c, x, y - 1, 1, 3); } else { r(c, x, y, 2, 1); r(ICE[0], x, y + 1, 1, 1, 0.8); } }
  else if (kind === 'spores') { r(GRASS[i & 1], x, y, 2, 1); r(GOLD[0], x + (i & 1), y - 1, 1, 1, 0.8); }
  else { r(VIO[1 + (i & 1)], x, y, 1, 2); r(i % 3 ? VIO[0] : CREAM[3], x + 1, y + 1, 1, 1, 0.75); }   // a violet cinder, now and then a bone-pale one
}

export function drawDrift(g, cx, cy) {
  const kind = driftOf(G.room); if (!kind || motion?.matches) return;
  const K = KIND[kind], t = G.tick, W = G.ww + PAD * 2, H = G.wh + PAD * 2;
  g.save();
  for (let i = 0; i < K.n; i++) {
    const life = K.life * (0.8 + 0.4 * hash(i, 1)), off = hash(i, 2) * life, n = Math.floor((t + off) / life), age = (t + off) / life - n;
    // where this life began, in the room's air, wrapped about the view so a field of them fills whatever it shows
    const bx = hash(i, n * 3 + 5) * 4096, by = hash(i, n * 7 + 11) * 4096, s = age * life;
    const wx = bx + K.vx * s + K.sway * Math.sin(s * 0.03 + i), wy = by + K.vy * s;
    const x = Math.round(((wx - cx) % W + W) % W) - PAD, y = Math.round(((wy - cy) % H + H) % H) - PAD;
    speck(g, kind, i, x, y, K.a * Math.sqrt(Math.sin(Math.PI * age)));
  }
  g.restore();
}
