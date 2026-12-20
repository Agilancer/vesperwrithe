// The parts the castle's arms are made of. Every weapon in src/arms.js is painted here from its `parts`, straight onto
// the grid at the angle it is wanted (never a rotated bitmap): h is the grip (where the fist closes), u runs hilt to
// tip, n is the back of the blade (the edge, the axe's bit, the hammer's face are on -n). k scales lengths and q
// thicknesses: 1 and 1 in the hand; the icons shrink k and keep the parts chunky (q) so they still read at 16 px.
import { clamp, lerp, C } from './px.mjs';
import { ribbon as rb, add, LIGHT, band } from './rig.mjs';
import { HERO, ENV, ZOMBIE, ARMS } from './palette.mjs';
import { AFF_RAMP, AFF_GEM } from '../../src/afframps.js';
// an afflicted weapon is edged in its affliction's ramp and its runes burn in it (set while one weapon is painted)
export const AFF = Object.fromEntries(Object.entries(AFF_RAMP).map(([k, r]) => [k, r.map(C)]));
let E = null, CUR = null;

const pick5 = (R, ix) => ix.map((i) => R[i]);
export const METAL = {
  steel: HERO.steel, silver: ARMS.silver, blued: pick5(ENV.glass, [0, 1, 2, 3, 4]), iron: HERO.iron, bronze: pick5(ENV.bronze, [2, 3, 4, 5, 6]), gold: HERO.gold,
  frost: pick5(ENV.ice, [1, 3, 4, 5, 6]), ember: ARMS.ember, crimson: ARMS.crimson, verdigris: [ENV.verdigris[0], ENV.verdigris[1], ENV.verdigris[2], HERO.verdigris[1], HERO.verdigris[2]],
  ivory: ARMS.ivory, obsidian: ARMS.obsidian, rust: ZOMBIE.rust, jade: ARMS.jade, copper: ARMS.copper, brass: ARMS.ochre, ebony: ARMS.ebony,
};
export const WOOD = { wood: pick5(ENV.wood, [1, 2, 3, 4, 5]), ash: ARMS.ash, ebony: ARMS.ebony, horn: ARMS.horn, oak: pick5(ENV.wood, [0, 1, 2, 3, 4]), lacquer: ARMS.crimson, iron: HERO.iron, bone: ARMS.ivory, ivory: ARMS.ivory };
export const WRAP = { leather: HERO.leather, oxblood: ARMS.crimson, black: ARMS.ebony, wine: ARMS.plum, green: ARMS.jade, blue: METAL.blued, cord: ARMS.linen, wire: ARMS.silver, goldwire: HERO.gold, ray: ARMS.ray, plum: ARMS.plum, teal: ARMS.teal, ochre: ARMS.ochre, ivory: ARMS.ivory, none: HERO.leather };
export const GEM = { ruby: ARMS.crimson, sapphire: pick5(ENV.glass, [1, 2, 3, 4, 5]), emerald: ARMS.jade, amber: ARMS.ochre, amethyst: pick5(ENV.glassV, [1, 2, 3, 4, 5]), pearl: ARMS.ivory, jet: ARMS.obsidian };
export const DYE = { red: ARMS.crimson, gold: HERO.gold, white: ARMS.linen, black: ARMS.ebony, blue: METAL.blued, green: ARMS.jade, grey: ARMS.ray };
export const LASH = { leather: HERO.leather, oxblood: ARMS.crimson, black: ARMS.ebony, plaited: ARMS.ash, braided: ARMS.linen, vine: ARMS.jade, sinew: ARMS.ivory, silk: ARMS.plum, hide: ARMS.horn };
const TRIM = (t) => METAL[t] || WOOD[t] || HERO.gold;

// ---------------------------------------------------------------- primitives
const P = (h, u, n, a, b = 0) => [h[0] + u[0] * a + n[0] * b, h[1] + u[1] * a + n[1] * b];
const lit = (nx, ny) => nx * LIGHT[0] + ny * LIGHT[1];
export const bar = (L, a, b, w, R, i = 2) => rb(L, [a, b], [w, w], band(R, i, { hi: 0.2, lo: 0.2 }), { flat: true });
const rope = (L, pts, ws, R, i = 2) => rb(L, pts, ws, band(R, i, { hi: 0.2, lo: 0.2 }), { flat: true });
export const knob = (L, c, r, R, i = 2) => L.ellipse(c[0], c[1], r, r, (x, y, a, b) => R[clamp(i + (a * 0.5 - b * 0.7 > 0.3 ? 1 : a * 0.5 - b * 0.7 < -0.45 ? -1 : 0), 0, R.length - 1)]);
// a flat plate (an axe's bit, a flange): mid tone, lit towards the light, a bright line along `edge` (indices into pts)
function plate(L, pts, R, i = 2, edge = null) {
  let cx = 0, cy = 0; for (const p of pts) { cx += p[0]; cy += p[1]; } cx /= pts.length; cy /= pts.length;
  let rad = 0; for (const p of pts) rad = Math.max(rad, Math.hypot(p[0] - cx, p[1] - cy)); rad = rad || 1;
  L.poly(pts, (x, y) => { const v = lit(x + 0.5 - cx, y + 0.5 - cy) / rad; return R[clamp(i + (v > 0.28 ? 1 : v < -0.42 ? -1 : 0), 0, 4)]; });
  if (edge) for (const [pull, col] of [[1.6, E ? E[2] : R[3]], [0, E ? E[4] : R[4]]]) for (let k = 0; k + 1 < edge.length; k++) {   // the bevel: a line of the lit step inside the bright cutting edge (both the affliction's, if it has one)
    const a = pts[edge[k]], b = pts[edge[k + 1]], inw = (q) => { const d = Math.hypot(cx - q[0], cy - q[1]) || 1; return [q[0] + ((cx - q[0]) / d) * pull, q[1] + ((cy - q[1]) / d) * pull]; }, a2 = inw(a), b2 = inw(b);
    L.line(a2[0] - 0.5, a2[1] - 0.5, b2[0] - 0.5, b2[1] - 0.5, col); }
}
// a blade: a centre line from `from` to `to` along u, widths by wf(t), the centre pushed along n by cf(t) (px)
function blade(L, h, u, n, o) {
  const N = 18, pts = [], ws = [], R = o.R;
  for (let i = 0; i <= N; i++) { const t = i / N, d = lerp(o.from, o.to, t), rem = o.to - d; pts.push(P(h, u, n, d, o.cf ? o.cf(t) : 0)); const w0 = o.w * (o.wf ? o.wf(t) : 1); ws.push(Math.max(0.6, rem < o.tip ? lerp(o.point ?? 0.8, w0, rem / o.tip) : w0)); }
  rb(L, pts, ws, (s, uu, x, y, nx, ny) => {
    const t = uu / (o.to - o.from);
    if (o.hamon) { if (E && t > 0.6 + 0.1 * Math.abs(s)) return E[s < -0.3 ? 4 : s > 0.55 ? 2 : 3]; const edge = -s > (o.hamon(t) ?? 0.4); if (edge) return E && s < -0.7 ? E[3] : R[4]; return s > 0.55 ? R[2] : R[3]; }
    if (o.single) { if (E && t > 0.6 + 0.1 * Math.abs(s)) return E[s < -0.3 ? 4 : s > 0.6 ? 2 : 3]; if (s < -0.3) return E && s < -0.66 ? E[3] : R[4]; if (o.fuller && s > 0.05 && s < 0.55 && t < o.fuller) return E && t < o.fuller * 0.8 && Math.floor(uu) % 3 === 0 ? E[2] : R[1]; return s > 0.6 ? R[2] : R[3]; }
    if (E && Math.abs(s) > 0.72 && t > 0.12) return E[lit(nx, ny) * s > 0 ? 4 : 3];   // the cutting edges in the affliction's light
    if (E && t > 0.6 + 0.1 * Math.abs(s)) { const l = lit(nx, ny) * s; return E[l > 0.1 ? 4 : l < -0.1 ? 2 : 3]; }   // and its last third is the affliction's own colour, whatever the metal (a chevron where the two meet)
    if (o.fuller && t < o.fuller) { if (o.twin ? Math.abs(Math.abs(s) - 0.4) < 0.16 : Math.abs(s) < 0.24) return R[1]; }
    if (o.ridge && Math.abs(s) < 0.2) return R[4];
    const l = lit(nx, ny) * s; return l > 0.1 ? R[4] : l < -0.1 ? R[o.dark ?? 2] : R[3];
  }, { flat: true });
}
// widths and curves of the blade profiles (t from hilt to tip)
const PROF = {
  straight: { wf: () => 1, tip: 0.18 }, taper: { wf: (t) => 1.18 - t * 0.45, tip: 0.2 }, leaf: { wf: (t) => 0.85 + 0.45 * Math.sin(Math.PI * Math.pow(t, 0.75)), tip: 0.2 },
  broad: { wf: () => 1.25, tip: 0.12, point: 1 }, spatula: { wf: (t) => 1 + t * 0.2, tip: 0.06, point: 2 }, needle: { wf: (t) => 0.8 - t * 0.2, tip: 0.45, point: 0.6 },
  clip: { wf: () => 1, tip: 0.22, cf: (t) => (t > 0.75 ? -(t - 0.75) * 4 : 0) }, wavy: { wf: () => 0.95, tip: 0.16, cf: (t) => Math.sin(t * Math.PI * 7) * 0.7 * Math.min(1, t * 4) },
  stepped: { wf: (t) => (t < 0.32 ? 1.3 : 0.88), tip: 0.2 }, serrate: { wf: (t) => (t < 0.7 && Math.floor(t * 22) % 2 ? 1.18 : 0.98), tip: 0.2 },
  flamberge: { wf: () => 0.95, tip: 0.12, cf: (t) => (t > 0.15 ? Math.sin(t * Math.PI * 9) * 0.8 : 0) }, montante: { wf: (t) => 1 - t * 0.25, tip: 0.1 }, blunt: { wf: () => 1, tip: 0.04, point: 3.5 },
  hooked: { wf: () => 1, tip: 0.12, hooks: 1 }, triangle: { wf: (t) => 1.5 - t * 1.1, tip: 0.1, point: 0.7 }, kris: { wf: (t) => 1.1 - t * 0.3, tip: 0.18, cf: (t) => Math.sin(t * Math.PI * 5) * 0.8 },
  spike: { wf: (t) => 1 - t * 0.5, tip: 0.5, point: 0.6 }, stiletto: { wf: () => 0.7, tip: 0.5, point: 0.5, ridge: 1 }, rondel: { wf: (t) => 1 - t * 0.3, tip: 0.3, ridge: 1 }, dirk: { wf: (t) => 1.1 - t * 0.4, tip: 0.3 },
  oxtongue: { wf: (t) => 1.7 - t * 1.2, tip: 0.15 }, square: { wf: () => 0.85, tip: 0.3, ridge: 1 }, diamond: { wf: (t) => 1 - t * 0.2, tip: 0.3, ridge: 1 }, hollow: { wf: () => 1, tip: 0.25, fullerT: 1 },
  tachi: { wf: () => 1, tip: 0.1 }, uchi: { wf: () => 0.95, tip: 0.1 }, 'long point': { wf: () => 1, tip: 0.18 }, slender: { wf: () => 0.8, tip: 0.12 },
};
// a grip: wrapped in a ramp, with the wrap's turns as darker pixels down the middle
function grip(L, h, u, n, a, b, w, R, i = 2, turns = 1.6) {
  bar(L, P(h, u, n, a), P(h, u, n, b), w, R, i);
  if (turns) for (let d = a + 0.8; d < b - 0.4; d += turns) L.px(...P(h, u, n, d), R[Math.max(0, i - 1)]);
}
function pommel(L, kind, h, u, n, at, k, q, R, gemR) {
  const c = P(h, u, n, at - 1.2 * q);
  switch (kind) {
    case 'knob': knob(L, c, 1.6 * q, R, 2); break;
    case 'wheel': knob(L, c, 2.1 * q, R, 2); L.px(...c, R[1]); break;
    case 'disc': rope(L, [P(h, u, n, at - 1.2 * q, -2.4 * q), P(h, u, n, at - 1.2 * q, 2.4 * q)], [1.8 * q, 1.8 * q], R, 2); break;
    case 'scent': bar(L, P(h, u, n, at), P(h, u, n, at - 3.2 * q), 2.2 * q, R, 2); knob(L, P(h, u, n, at - 3.6 * q), 0.9 * q, R, 3); break;
    case 'fish': rope(L, [P(h, u, n, at, 0), P(h, u, n, at - 2.4 * q, 1.8 * q)], [1.4 * q, 1.4 * q], R, 2); rope(L, [P(h, u, n, at, 0), P(h, u, n, at - 2.4 * q, -1.8 * q)], [1.4 * q, 1.4 * q], R, 2); break;
    case 'ring': rope(L, [P(h, u, n, at, -1.4 * q), P(h, u, n, at - 2.2 * q, -1.6 * q), P(h, u, n, at - 3.4 * q, 0), P(h, u, n, at - 2.2 * q, 1.6 * q), P(h, u, n, at, 1.4 * q)], [1.1 * q, 1.1 * q, 1.1 * q, 1.1 * q, 1.1 * q], R, 2); break;
    case 'crescent': rope(L, [P(h, u, n, at - 2.6 * q, -2.2 * q), P(h, u, n, at - 1 * q, 0), P(h, u, n, at - 2.6 * q, 2.2 * q)], [1.3 * q, 2 * q, 1.3 * q], R, 2); break;
    case 'gem': knob(L, c, 1.7 * q, R, 1); knob(L, c, 1 * q, gemR || GEM.ruby, 3); break;
    case 'cap': bar(L, P(h, u, n, at), P(h, u, n, at - 1.4 * q), 2.8 * q, R, 2); break;
    case 'nut': bar(L, P(h, u, n, at), P(h, u, n, at - 2.4 * q), 3 * q, R, 2); L.px(...P(h, u, n, at - 1.2 * q), R[3]); break;
    case 'pear': rope(L, [P(h, u, n, at), P(h, u, n, at - 1.5 * q), P(h, u, n, at - 3 * q)], [1.4 * q, 3 * q, 1.4 * q], R, 2); break;
    case 'beak': rope(L, [P(h, u, n, at, 0), P(h, u, n, at - 2 * q, -0.6 * q), P(h, u, n, at - 2.6 * q, -2.4 * q)], [2.2 * q, 1.8 * q, 1 * q], R, 2); break;
    case 'bird': rope(L, [P(h, u, n, at, 0), P(h, u, n, at - 2.2 * q, 0.6 * q), P(h, u, n, at - 3 * q, -1.6 * q)], [2.2 * q, 2 * q, 1 * q], R, 2); break;
  }
}
// cross guards and hilts (centred at `at` along u; s is half-span)
function guard(L, kind, h, u, n, at, q, R, gemR) {
  const G = (a, b) => P(h, u, n, at + a * q, b * q), r = (pts, w, i = 2) => rope(L, pts.map(([a, b]) => G(a, b)), pts.map(() => w * q), R, i);
  switch (kind) {
    case 'cross': r([[0, -4.4], [0, 4.4]], 1.8); break;
    case 'long': r([[0, -6], [0, 6]], 1.5); break;
    case 'quill': r([[0, -6.4], [0, 6.4]], 1.1); break;
    case 'quillons': r([[0, -5.4], [0, 5.4]], 1.2); break;
    case 'down': r([[1.8, -4.6], [0, -2], [0, 2], [1.8, 4.6]], 1.6); break;
    case 'up': r([[-1.8, -4.6], [0, -2], [0, 2], [-1.8, 4.6]], 1.6); break;
    case 'arched': r([[1.2, -4.8], [0, 0], [1.2, 4.8]], 1.6); break;
    case 'disc': { const c = G(0, 0); L.ellipse(c[0], c[1], 2.8 * q, 2.8 * q, (x, y, a, b) => R[a * 0.5 - b * 0.7 > 0.2 ? 3 : 2]); break; }
    case 'ring': r([[0, -4.2], [0, 4.2]], 1.5); r([[0, -1.4], [1.2, -2.6], [2.4, -2.2], [2.6, -1], [1.6, -0.6]], 1, 2); break;
    case 'sguard': r([[-1.8, -4.4], [0, -2.6], [0, 2.6], [1.8, 4.4]], 1.4); knob(L, G(-1.8, -4.4), 0.9 * q, R, 3); knob(L, G(1.8, 4.4), 0.9 * q, R, 3); break;
    case 'crescent': r([[2.2, -4.8], [0.6, -2.4], [0, 0], [0.6, 2.4], [2.2, 4.8]], 1.6); break;
    case 'block': r([[0, -2.6], [0, 2.6]], 2.8, 2); break;
    case 'winged': r([[0, -3.2], [0, 3.2]], 1.6); for (const s of [-1, 1]) rope(L, [G(0, s * 3), G(0.8, s * 5.2)], [2.4 * q, 1.2 * q], R, 3); break;
    case 'wheel': r([[0, -4.6], [0, 4.6]], 1.4); knob(L, G(0, -4.6), 1 * q, R, 3); knob(L, G(0, 4.6), 1 * q, R, 3); break;
    case 'bar': r([[0, -3], [0, 3]], 1.4); break;
    case 'none': break;
    case 'shell': for (const s of [-1, 1]) L.ellipse(...G(0.4, s * 2), 1.6 * q, 1.6 * q, (x, y, a, b) => R[a * 0.5 - b * 0.7 > 0.2 ? 3 : 2]); r([[0, -4], [0, 4]], 1); break;
    // the sabre hilts: a bow from the guard back round the knuckles (on +n, over the fist) to the pommel
    case 'dguard': r([[0, -2.2], [0, 1.6], [-0.4, 4], [-3.4, 4.4], [-6, 1.6]], 1.4); break;
    case 'knuckle': r([[0, -2], [0, 2], [-3, 3.6], [-6, 1.4]], 1.2); break;
    case 'stirrup': r([[0, -3], [0, 2], [-1, 4.4], [-4.6, 4.4], [-6, 1.6]], 1.6); break;
    case 'basket': r([[0, -3], [0, 2.4], [-1, 4.8], [-4, 5], [-6, 1.6]], 1.4); r([[0, 2.4], [-3, 3.2], [-5.8, 1.4]], 1); r([[0.2, 3.6], [-2.2, 4.4]], 1, 3); break;
    // rapier hilts: wire bars, swept back over the hand
    case 'swept': r([[0, -5], [0, 5]], 1); r([[0.3, 1.6], [-1.6, 4.4], [-4.4, 4.6], [-6.4, 1.4]], 0.9); r([[0.5, 1.6], [2.2, 3.4], [1.2, 4.8], [-1.4, 4.2]], 0.9); r([[0.5, -1.6], [2, -3], [0.6, -3.8]], 0.9); break;
    case 'cup': rope(L, [G(0.2, -3.6), G(1.8, -2.4), G(2.4, 0), G(1.8, 2.4), G(0.2, 3.6)], [1.6 * q, 2.2 * q, 2.6 * q, 2.2 * q, 1.6 * q], R, 2); r([[0, -5.6], [0, 5.6]], 0.9); break;
    case 'bell': rope(L, [G(-0.2, -4.4), G(1.6, -3.4), G(2.6, 0), G(1.6, 3.4), G(-0.2, 4.4)], [1.6 * q, 2.6 * q, 3 * q, 2.6 * q, 1.6 * q], R, 2); break;
    case 'pappen': rope(L, [G(0.2, -3.6), G(1.8, -2.4), G(2.4, 0), G(1.8, 2.4), G(0.2, 3.6)], [1.6 * q, 2.2 * q, 2.6 * q, 2.2 * q, 1.6 * q], R, 2); L.px(...G(1.6, -1.4), R[0]); L.px(...G(1.6, 1.6), R[0]); r([[0, -5], [0, 5]], 0.9); break;
    case 'loop': r([[0, -5], [0, 5]], 1); r([[0.6, -1.2], [2.6, -2.2], [2.6, -3.8], [0.8, -4]], 0.9); r([[0.3, 1.2], [-2, 3.8], [-5, 3.6], [-6.2, 1.2]], 0.9); break;
    case 'round': case 'oval': case 'square': case 'lobed': case 'petal': break;            // the katana's guards are drawn by katana()
  }
  if (gemR) knob(L, G(0, 0), 0.9 * q, gemR, 3);
}
const gemOf = (p) => GEM[p.gem] || (CUR && CUR.aff && GEM[AFF_GEM[CUR.aff]]) || GEM[{ fire: 'ruby', ice: 'sapphire', storm: 'sapphire', holy: 'pearl', dark: 'jet', blood: 'ruby', wind: 'emerald', earth: 'amber' }[p.el]] || GEM.ruby;
// runes and inlay along a blade: a dotted line of the trim colour down the middle, or a line, or a stone at the base
function inlay(L, kind, h, u, n, from, to, R, gemR) {
  if (kind === 'runes') for (let d = from + 2; d < lerp(from, to, E ? 0.72 : 0.5); d += 2) { L.px(...P(h, u, n, d, 0), E ? E[(d | 0) % 4 < 2 ? 4 : 3] : R[4]); if (E) L.px(...P(h, u, n, d + 1, 0), E[2]); }
  else if (kind === 'line') for (let d = from + 1.5; d < lerp(from, to, 0.6); d += 1) L.px(...P(h, u, n, d, 0), R[3]);
  else if (kind === 'gem') knob(L, P(h, u, n, from + 1.6, 0), 0.9, gemR, 3);
}

// ---------------------------------------------------------------- the types
const D = {};
// swords, sabres, katanas, rapiers, estocs, daggers, great swords: grip, pommel, guard and a blade from a profile
function sword(L, w, h, u, n, k, q, o = {}) {
  const p = w.parts, M = METAL[p.metal] || METAL.steel, T = TRIM(p.trim), Wr = WRAP[p.wrap] || HERO.leather, gR = gemOf(p), pr = PROF[p.prof] || PROF.straight;
  const gl = (p.grip || o.grip || 4.6) * k, ga = -gl * 0.55, gb = gl * 0.45, reach = w.reach * k, bw = (p.w || o.w || 3.2) * q;
  grip(L, h, u, n, ga, gb, (o.gw || 2) * q, Wr, 2, 1.6 * q);
  pommel(L, p.pommel || 'knob', h, u, n, ga, k, q, T, gR);
  const from = gb + 0.6 * q;
  if (p.ricasso) blade(L, h, u, n, { from, to: from + 4 * k, w: bw * 0.7, tip: 0.01, R: M, dark: 1 });
  const curve = (p.curve || 0) * k, cf = pr.cf ? (t) => pr.cf(t) * q * (o.wave ?? 1) + curve * t * t : curve ? (t) => curve * t * t : null;
  const fl = { none: 0, short: 0.38, long: 0.7, ridge: 0, twin: 0.6, back: 0.65 }[p.fuller || 'none'];
  blade(L, h, u, n, { from: from + (p.ricasso ? 3.6 * k : 0), to: reach, w: bw, wf: pr.wf, cf, tip: Math.max(2, (pr.tip || 0.2) * reach), point: (pr.point ?? 0.8) * q, R: M, fuller: fl, twin: p.fuller === 'twin', ridge: pr.ridge || p.fuller === 'ridge', single: o.single, hamon: o.hamon });
  if (pr.hooks) for (const s of [-1, 1]) rope(L, [P(h, u, n, from + 3 * k, s * bw * 0.4), P(h, u, n, from + 5 * k, s * bw * 1.2)], [1.4 * q, 1 * q], M, 3);
  if (p.inlay && p.inlay !== 'none') inlay(L, p.inlay, h, u, n, from, reach, T, gR);
  if (!o.noGuard) guard(L, p.guard || p.hilt || 'cross', h, u, n, gb + 0.2 * q, q * (o.gs || 1), T, p.inlay === 'gem' ? null : null);
  if (o.after) o.after(from);
}
D.sword = (L, w, h, u, n, k, q) => sword(L, w, h, u, n, k, q);
D.greatsword = (L, w, h, u, n, k, q) => sword(L, w, h, u, n, k, q, { grip: 9, gw: 2.3, gs: 1.3, wave: 1.2 });
// colossal swords: the great sword's grammar at a giant's width, a longer grip and a heavier guard
D.colossal = (L, w, h, u, n, k, q) => sword(L, w, h, u, n, k, q, { grip: 11, gw: 2.8, gs: 2.1, wave: 1.6 });
// a gyre blade: two blades hooked back the same way round a hoop the hand goes through, so it turns like a wheel
// in the air (never a short sword: its outline is a pinwheel). The guard names how hard the blades hook; the profile, fuller,
// metal and trim are the sword grammar's own. In the hand the grip is h; in flight the hoop is the centre.
const CROOK = { winged: 1.5, crescent: 2.7, disc: 1.1, quill: 0.7, up: 2.1, ring: 1.8, cross: 1.3, sguard: 2.4 };
function gyre(L, w, h, u, n, k, q, len) {
  const p = w.parts, M = METAL[p.metal] || METAL.steel, T = TRIM(p.trim), Wr = WRAP[p.wrap] || HERO.leather, pr = PROF[p.prof] || PROF.straight, bw = (p.w || 3) * 0.95 * q, crook = CROOK[p.guard] ?? 1.6, r = (p.guard === 'disc' ? 3.8 : 3.2) * q;
  const fl = { none: 0, long: 0.6, twin: 0.5 }[p.fuller || 'none'] || 0;
  for (const s of [1, -1]) {
    const uu = [u[0] * s, u[1] * s], nn = [n[0] * s, n[1] * s], to = (s > 0 ? len : len * 0.74) * k;
    blade(L, h, uu, nn, { from: r - 0.4 * q, to, w: bw, wf: pr.wf, cf: (t) => -crook * k * t * t * 2.4 + (pr.cf ? pr.cf(t) * q * 0.55 : 0), tip: Math.max(2, (pr.tip || 0.2) * to), point: (pr.point ?? 0.8) * q, R: M, single: true, fuller: fl });
  }
  // the hoop, in the trim, and the grip across it where the fingers close
  const pts = []; for (let i = 0; i <= 14; i++) { const a = (i / 14) * Math.PI * 2; pts.push(P(h, u, n, Math.cos(a) * r, Math.sin(a) * r)); }
  for (let i = 0; i < 14; i++) rope(L, [pts[i], pts[i + 1]], [1.3 * q, 1.3 * q], T, 2);
  bar(L, P(h, u, n, 0, -r + 0.6 * q), P(h, u, n, 0, r - 0.6 * q), 1.6 * q, Wr, 2);
  if (p.guard === 'winged' || p.guard === 'quill') for (const s of [-1, 1]) rope(L, [P(h, u, n, 0, s * r), P(h, u, n, -1.6 * q, s * (r + 2.2 * q))], [1.4 * q, 0.8 * q], T, 3);
  const gR = gemOf(p); if (gR) knob(L, P(h, u, n, r * 0.7, r * 0.7), 1 * q, gR, 3);
}
D.glaive = (L, w, h, u, n, k, q) => gyre(L, w, h, u, n, k, q, 15);
D.sabre = (L, w, h, u, n, k, q) => {
  const p = w.parts, prof = { sabre: null, falchion: (t) => 1 + t * 0.45, scimitar: (t) => 0.9 + t * 0.35, cutlass: () => 1.2, messer: () => 1.1, yataghan: (t) => 1 - t * 0.2, shashka: () => 0.95, cleaver: (t) => 1.1 + t * 0.6 }[p.prof];
  const curve = p.prof === 'yataghan' ? -p.curve * 0.6 : p.prof === 'scimitar' ? p.curve * 1.4 : p.prof === 'cleaver' ? 1 : p.curve;
  sword(L, { ...w, parts: { ...p, curve, prof: 'straight', pommel: p.pommel } }, h, u, n, k, q, { single: true, w: p.w, gw: 2 });
  if (prof && p.prof !== 'sabre') { const M = METAL[p.metal]; blade(L, h, u, n, { from: 3 * k, to: w.reach * k, w: p.w * q, wf: prof, cf: (t) => curve * k * t * t - 0.3 * p.w * q * (prof(t) - 1), tip: (p.prof === 'cleaver' ? 0.08 : 0.2) * w.reach * k, point: p.prof === 'cleaver' ? 3 * q : 0.7, R: M, single: true, fuller: p.fuller === 'none' ? 0 : 0.6 }); }
};
const HAMON = { wave: (t) => 0.35 + Math.sin(t * 40) * 0.15, straight: () => 0.42, clove: (t) => (Math.floor(t * 18) % 3 === 0 ? 0.15 : 0.45), none: () => 2 };
D.katana = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal] || METAL.steel, T = TRIM(p.trim), Wr = WRAP[p.wrap], gl = p.grip * k, ga = -gl * 0.6, gb = gl * 0.4, bw = { tachi: 2.8, uchi: 2.6, 'long point': 2.6, straight: 2.6, broad: 3.2, slender: 2.2 }[p.prof] * q;
  bar(L, P(h, u, n, ga), P(h, u, n, gb), 2.1 * q, Wr, 2); for (let d = ga + 0.8; d < gb - 0.3; d += 1.6 * q) { L.px(...P(h, u, n, d, 0.5 * q), ARMS.ray[3]); }
  bar(L, P(h, u, n, ga - 0.2), P(h, u, n, ga - 1.4 * q), 2.4 * q, T, 2);
  blade(L, h, u, n, { from: gb + 1.2 * q, to: w.reach * k, w: bw, wf: PROF[p.prof].wf, cf: (t) => p.curve * k * t * t, tip: (p.prof === 'long point' ? 0.2 : 0.08) * w.reach * k, point: 0.7, R: M, hamon: HAMON[p.hamon] });
  bar(L, P(h, u, n, gb + 0.2), P(h, u, n, gb + 1.4 * q), 2.6 * q, T, 3);  // the collar
  const c = P(h, u, n, gb + 0.6 * q), sh = (x, y, a, b) => T[a * 0.5 - b * 0.7 > 0.2 ? 3 : 2];
  switch (p.tsuba) {
    case 'round': rope(L, [P(h, u, n, gb + 0.6 * q, -3 * q), P(h, u, n, gb + 0.6 * q, 3 * q)], [1.6 * q, 1.6 * q], T, 2); knob(L, P(h, u, n, gb + 0.6 * q, -3 * q), 0.9 * q, T, 2); knob(L, P(h, u, n, gb + 0.6 * q, 3 * q), 0.9 * q, T, 2); break;
    case 'square': rope(L, [P(h, u, n, gb + 0.6 * q, -3.2 * q), P(h, u, n, gb + 0.6 * q, 3.2 * q)], [2.4 * q, 2.4 * q], T, 2); break;
    case 'lobed': for (const s of [-2.4, 0, 2.4]) L.ellipse(...P(h, u, n, gb + 0.6 * q, s * q), 1.3 * q, 1.3 * q, sh); break;
    case 'petal': for (const s of [-1, 1]) rope(L, [P(h, u, n, gb + 0.6 * q, s * 1 * q), P(h, u, n, gb + 1.4 * q, s * 2.6 * q), P(h, u, n, gb + 0.2 * q, s * 3.4 * q)], [1.6 * q, 1.8 * q, 1 * q], T, 2); break;
    case 'ring': rope(L, [P(h, u, n, gb + 0.6 * q, -3.2 * q), P(h, u, n, gb + 0.6 * q, 3.2 * q)], [1.2 * q, 1.2 * q], T, 2); L.ellipse(...P(h, u, n, gb + 0.6 * q, -2.8 * q), 1.2 * q, 1.2 * q, sh); L.ellipse(...P(h, u, n, gb + 0.6 * q, 2.8 * q), 1.2 * q, 1.2 * q, sh); break;
    case 'oval': L.ellipse(c[0], c[1], 2.4 * q, 2.4 * q, sh); break;
  }
};
D.rapier = (L, w, h, u, n, k, q) => sword(L, { ...w, parts: { ...w.parts, prof: 'needle', guard: w.parts.hilt } }, h, u, n, k, q, { w: w.parts.w, gw: 1.8 });
D.estoc = (L, w, h, u, n, k, q) => sword(L, w, h, u, n, k, q, { gw: 2.1 });
D.dagger = (L, w, h, u, n, k, q) => {
  const p = w.parts; sword(L, { ...w, parts: { ...p, pommel: p.prof === 'rondel' ? 'wheel' : p.pommel, guard: p.prof === 'rondel' ? 'disc' : p.guard, inlay: 'none' } }, h, u, n, k, q, { grip: 4, gw: 1.9, gs: 0.75, w: p.w });
};
D.knife = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Hd = WOOD[p.handle] || WOOD.wood, T = TRIM(p.trim), r = w.reach * k, from = 2.6 * q;
  if (p.prof === 'nail') {   // a coffin nail: a forged square head struck flat, a square shank that tapers all its length, a bright point
    rope(L, [P(h, u, n, -3.4 * k, -3.2 * q), P(h, u, n, -3.4 * k, 3.2 * q)], [2.4 * q, 2.4 * q], T, 2); L.line(...P(h, u, n, -3.4 * k - 1.2 * q, -3 * q), ...P(h, u, n, -3.4 * k - 1.2 * q, 2 * q), T[4]);
    blade(L, h, u, n, { from: -2.6 * k, to: r, w: 3.4 * q, wf: (t) => 1 - t * 0.55, tip: r * 0.22, point: 0.6, R: M, ridge: 1 }); return;
  }
  bar(L, P(h, u, n, -3.2 * k), P(h, u, n, 2.4 * q), 2.4 * q, Hd, 2); knob(L, P(h, u, n, -3.4 * k), 1.2 * q, Hd, 2);
  for (let i = 0; i < p.rivets; i++) L.px(...P(h, u, n, -2.2 * k + i * 1.8 * q), T[3]);
  if (p.bolster) bar(L, P(h, u, n, 1.8 * q), P(h, u, n, 2.8 * q), 2.8 * q, T, 2);
  const pt = { drop: (t) => (t > 0.7 ? -(t - 0.7) * 2.2 : 0), spear: () => 0, tanto: (t) => (t > 0.82 ? -(t - 0.82) * 4 : 0) }[p.point];
  const pr = { seax: { wf: (t) => (t < 0.6 ? 1 + t * 0.4 : 1.24 - (t - 0.6) * 1.2), cf: (t) => (t < 0.6 ? 0 : -(t - 0.6) * 2.4) }, clip: { wf: () => 1.05, cf: (t) => (t > 0.65 ? -(t - 0.65) * 3 : 0) }, cleaver: { wf: () => 1.9, cf: () => -0.8, point: 3 },
    skinner: { wf: (t) => 1 + Math.sin(t * Math.PI) * 0.5, cf: (t) => Math.sin(t * Math.PI) * 0.7 }, curved: { wf: () => 1, cf: (t) => -t * t * 3 }, sickle: { wf: () => 0.9, cf: (t) => -t * t * 7 }, hook: { wf: () => 1, cf: (t) => (t > 0.7 ? (t - 0.7) * 9 : 0) } }[p.prof];
  blade(L, h, u, n, { from, to: r, w: 2.8 * q, wf: pr.wf, cf: (t) => (pr.cf(t) + pt(t)) * q * 1.3, tip: 0.25 * r, point: (pr.point ?? 0.7) * q, R: M, single: true });
};
// hafted arms: the haft from the butt to the head, then the head
function haft(L, w, h, u, n, k, q, to, R, o = {}) {
  const p = w.parts, Wr = p.wrap && p.wrap !== 'none' ? WRAP[p.wrap] : null, b0 = (o.butt ?? -3.6) * k;
  bar(L, P(h, u, n, b0), P(h, u, n, to), (o.w || 2) * q, R, 2);
  if (Wr) grip(L, h, u, n, -2.6 * q, 3 * q, (o.w || 2) * q + 0.3, Wr, 2, 1.4 * q);
  const T = TRIM(p.trim), bt = p.butt || 'knob';
  if (bt === 'knob' || bt === 'none') knob(L, P(h, u, n, b0 - 0.4 * q), 1.3 * q, T, 2);
  else if (bt === 'ring') rope(L, [P(h, u, n, b0, -1.2 * q), P(h, u, n, b0 - 1.8 * q, -1.2 * q), P(h, u, n, b0 - 1.8 * q, 1.2 * q), P(h, u, n, b0, 1.2 * q)], [1 * q, 1 * q, 1 * q, 1 * q], T, 2);
  else if (bt === 'spike') rope(L, [P(h, u, n, b0), P(h, u, n, b0 - 3 * q)], [2 * q, 0.6], T, 3);
  else if (bt === 'cap') bar(L, P(h, u, n, b0), P(h, u, n, b0 - 1.6 * q), 2.8 * q, T, 2);
  if (p.langet) bar(L, P(h, u, n, to - 6 * k), P(h, u, n, to), (o.w || 2) * q + 0.4, T, 3);
  if (p.ferrule) bar(L, P(h, u, n, to - 2.4 * q), P(h, u, n, to - 0.6 * q), (o.w || 2) * q + 1, T, 3);
}
const radial = (u, a) => { const c = Math.cos(a), s = Math.sin(a); return [u[0] * c - u[1] * s, u[1] * c + u[0] * s]; };
D.mace = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.haft], T = TRIM(p.trim), hd = w.head * k, c = P(h, u, n, hd), s = p.size * q;
  haft(L, w, h, u, n, k, q, hd - s * 0.6, Wd);
  const flanges = (N, r0, r1, wd, spikeTop) => { for (let i = 0; i < N; i++) { const d = radial(u, (i / N) * Math.PI * 2), l = lit(...d); rb(L, [add(c, d, r0), add(c, d, r1)], [wd, wd * 0.7], () => M[l > 0.35 ? 3 : l > -0.2 ? 2 : 1], { flat: true }); if (l > 0.5) L.px(...add(c, d, r1 - 0.4), M[4]); } };
  switch (p.head) {
    case 'flange': flanges(p.flanges, 0.8 * s, 1.75 * s, 1.1 * s); knob(L, c, 0.9 * s, M, 1); break;
    case 'crown': flanges(p.flanges, 0.8 * s, 1.6 * s, 1.1 * s); rope(L, [add(c, u, s), add(c, u, s * 2.4)], [1.4 * q, 0.6], M, 3); break;
    case 'knobbed': knob(L, c, s, M, 2); for (let i = 0; i < 6; i++) knob(L, add(c, radial(u, (i / 6) * Math.PI * 2), s * 1.05), 0.75 * q, M, 2); break;
    case 'ribbed': L.ellipse(c[0], c[1], 1.2 * s, 1.2 * s, (x, y, a, b) => M[a * 0.5 - b * 0.7 > 0.25 ? 3 : 2]); for (const o of [-0.6, 0, 0.6]) L.line(...add(add(c, n, o * s), u, -s), ...add(add(c, n, o * s), u, s), M[1]); break;
    case 'pear': rope(L, [add(c, u, -s * 1.3), add(c, u, s * 0.2), add(c, u, s * 0.9)], [s * 1.2, s * 2.3, s * 1.2], M, 2); break;
    case 'clapper':   // the tongue of a bell: a waisted drop swelling to its ball, a flight-nub under it, hung by an eye (the ring at its butt)
      rope(L, [add(c, u, -s * 2.2), add(c, u, -s * 1.2), add(c, u, -s * 0.2), add(c, u, s * 0.7), add(c, u, s * 1.3)], [s * 0.9, s * 0.7, s * 1.9, s * 2.5, s * 1.5], M, 2);
      knob(L, add(c, u, s * 1.9), s * 0.55, M, 3); bar(L, add(c, u, -s * 2.6), add(c, u, -s * 2.1), s * 1.3, T, 3); break;
    case 'cage': for (const o of [-1, -0.35, 0.35, 1]) rope(L, [add(c, u, -s * 1.1), add(add(c, n, o * s), u, 0), add(c, u, s * 1.1)], [0.9 * q, 1 * q, 0.9 * q], M, 2); knob(L, c, 0.7 * q, gemOf(p), 3); break;
    case 'studded': knob(L, c, 1.25 * s, M, 2); for (let i = 0; i < 8; i++) L.px(...add(c, radial(u, (i / 8) * Math.PI * 2 + 0.3), s * 0.8), M[i % 2 ? 4 : 1]); break;
    case 'disc': for (const o of [-0.7, 0, 0.7]) rope(L, [add(add(c, u, o * s), n, -s * 1.4), add(add(c, u, o * s), n, s * 1.4)], [1 * q + 0.2, 1 * q + 0.2], M, 2); break;
    case 'bulb': knob(L, c, 1.35 * s, M, 2); bar(L, add(c, u, -s * 1.4), add(c, u, -s * 1.8), 2.8 * q, T, 2); break;
  }
  if (p.butt === 'spike' || p.head === 'crown') {} else bar(L, add(c, u, -s * 1.5), add(c, u, -s * 1.2), 2.4 * q, T, 3);
};
D.morningstar = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.haft], T = TRIM(p.trim), hd = w.head * k, c = P(h, u, n, hd), s = p.size * q;
  if (p.chain) {   // a flail: a short handle, a chain of links (rings turned flat and edge-on by turns) that sags a little, and the head on its end
    const hl = hd * 0.44, sag = 1.6 * q; haft(L, w, h, u, n, k, q, hl, Wd); bar(L, P(h, u, n, hl - 1.6 * q), P(h, u, n, hl + 0.4), 3 * q, T, 3);
    const N = Math.max(3, Math.round((hd - s - hl) / (2.6 * q))); for (let i = 0; i < N; i++) { const t = (i + 0.5) / N, at = P(h, u, n, hl + (hd - s * 0.8 - hl) * t, Math.sin(t * Math.PI) * sag); if (i & 1) bar(L, add(at, u, -1.3 * q), add(at, u, 1.3 * q), 1.1 * q, T, 2); else knob(L, at, 1.3 * q, T, 3); }
  } else
  haft(L, w, h, u, n, k, q, hd - s * 0.5, Wd);
  const shape = { ball: [1, 1], long: [1.5, 0.8], short: [0.8, 1.1], cluster: [1, 1], drum: [1.1, 1.2], egg: [1.3, 0.95] }[p.head];
  for (let i = 0; i < p.spikes; i++) { const a = (i / p.spikes) * Math.PI * 2 + 0.2, d = radial(u, a), e = [d[0] * shape[0] * Math.abs(Math.cos(a)) + d[0] * shape[1] * Math.abs(Math.sin(a)), d[1] * shape[0] * Math.abs(Math.cos(a)) + d[1] * shape[1] * Math.abs(Math.sin(a))]; rb(L, [add(c, e, s * 0.7), add(c, e, s * 1.75)], [1.4 * q, 0.5], () => M[lit(...d) > 0.2 ? 4 : 3], { flat: true }); }
  if (p.head === 'cluster') { for (const o of [-1, 1]) knob(L, add(c, n, o * s * 0.5), s * 0.75, M, 2); knob(L, add(c, u, s * 0.5), s * 0.75, M, 2); }
  else if (p.head === 'drum') rope(L, [add(c, u, -s * 0.9), add(c, u, s * 0.9)], [s * 2.2, s * 2.2], M, 2);
  else rope(L, [add(c, u, -s * shape[0]), add(c, u, 0), add(c, u, s * shape[0])], [s * shape[1] * 1.2, s * shape[1] * 2, s * shape[1] * 1.2], M, 2);
  rb(L, [add(c, u, s * shape[0]), add(c, u, s * shape[0] + 2.2 * q)], [1.4 * q, 0.5], () => M[4], { flat: true });
  if (p.band) bar(L, add(c, u, -s * 0.2), add(c, u, s * 0.2), s * 2.1, T, 3);
};
D.hammer = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.haft], T = TRIM(p.trim), hd = w.head * k, c = P(h, u, n, hd);
  haft(L, w, h, u, n, k, q, hd + 1.2 * q, Wd);
  const face = { square: [3.2, 3.4], round: [3, 3.6], fluted: [3.4, 3.2], mallet: [4.6, 4.2], crown: [3, 3], pronged: [3, 3] }[p.face].map((v) => v * 1.5);   // (a head half again as big: it must read as a hammer at his arm's length)
  rope(L, [add(c, n, -0.5 * q), add(c, n, -face[0] * q)], [face[1] * q, face[1] * q], M, 2);
  if (p.face === 'fluted') L.line(...add(add(c, n, -face[0] * q + 0.4), u, -1.2 * q), ...add(add(c, n, -face[0] * q + 0.4), u, 1.2 * q), M[1]);
  if (p.face === 'round') knob(L, add(c, n, -face[0] * q), face[1] * q * 0.5, M, 3);
  if (p.face === 'pronged') for (const o of [-1, 1]) L.px(...add(add(c, n, -face[0] * q - 0.8), u, o * 1.2 * q), M[4]);
  if (p.face === 'crown') for (const o of [-1, 0, 1]) L.px(...add(add(c, n, -face[0] * q - 0.8), u, o * 1.1 * q), M[3]);
  const back = { spike: () => rope(L, [add(c, n, 0.5), add(c, n, 4.6 * q)], [2.4 * q, 0.6], M, 2), beak: () => rope(L, [add(c, n, 0.5), add(add(c, n, 3.4 * q), u, -0.6 * q), add(add(c, n, 5.4 * q), u, -2.6 * q)], [2.4 * q, 1.6 * q, 0.6], M, 2),
    hook: () => rope(L, [add(c, n, 0.5), add(c, n, 3.2 * q), add(add(c, n, 4 * q), u, -2.2 * q)], [2 * q, 1.4 * q, 0.6], M, 2), flat: () => rope(L, [add(c, n, 0.5), add(c, n, 2.6 * q)], [2.6 * q, 2.6 * q], M, 2),
    claw: () => { for (const o of [-0.8, 0.8]) rope(L, [add(c, n, 0.5), add(add(c, n, 3.6 * q), u, o * q - 1.4 * q)], [1.4 * q, 0.6], M, 2); } }[p.back]; back();
  if (p.top === 'short') rope(L, [add(c, u, 1.4 * q), add(c, u, 3.6 * q)], [1.6 * q, 0.6], M, 3); if (p.top === 'long') rope(L, [add(c, u, 1.4 * q), add(c, u, 6 * q)], [1.8 * q, 0.6], M, 3);
  L.line(...add(add(c, n, -face[0] * q), u, -face[1] * q * 0.4), ...add(add(c, n, -face[0] * q), u, face[1] * q * 0.4), M[1]);   // the strike face, in shadow
  eye(L, c, u, 2.4 * q, 3.4 * q, M, T);
};
// axe bits, drawn on -n (the striking side) from a head centre c; S scales them. Edge indices mark the bright cutting edge.
const BITS = {
  bearded: [[1.6, 0], [2.4, -2.2], [4, -5.2], [-3.4, -6.4], [-4.6, -4], [-2.6, -2.2], [-1.4, 0]], crescent: [[1.4, 0], [3.4, -3], [4.4, -6.2], [0, -5.4], [-4.4, -6.2], [-3.4, -3], [-1.4, 0]],
  broad: [[1.6, 0], [3.6, -5.4], [-3.6, -5.4], [-1.6, 0]], hatchet: [[1.5, 0], [3.6, -4.8], [-3, -5.2], [-1.5, 0]], tomahawk: [[1.2, 0], [2.6, -5.4], [-2.4, -5.6], [-1.2, 0]],
  double: [[1.4, 0], [3.4, -4.4], [-3.4, -4.4], [-1.4, 0]], cleaver: [[1.4, 0], [3.4, -1], [3.4, -5.2], [-2.2, -5.2], [-1.4, 0]], spiked: [[1.4, 0], [3, -4.6], [-3, -4.6], [-1.4, 0]],
  fan: [[1, 0], [4.6, -5.4], [2, -6], [-2, -6], [-4.6, -5.4], [-1, 0]], hooked: [[1.4, 0], [3.4, -4.6], [-2.4, -5.2], [-4.4, -3], [-2.4, -2.6], [-1.4, 0]],
  dane: [[1.6, 0], [4, -4], [5.6, -7.4], [-4.4, -7.2], [-3, -3], [-1.6, 0]], bardiche: [[1.4, 0], [8, -2.6], [7, -5.2], [-6, -5], [-4, -2.6], [-1.4, 0]],
  headsman: [[1.6, 0], [3, -2], [3, -7.6], [-3.6, -7.6], [-2.4, -2], [-1.6, 0]], moon: [[1.4, 0], [5, -2.6], [5.2, -7], [0, -5.6], [-5.2, -7], [-5, -2.6], [-1.4, 0]],
};
const BIT_EDGE = (pts) => { const e = []; for (let i = 1; i < pts.length - 1; i++) if (pts[i][1] < -2) e.push(i); return e; };
// the eye of an axe or a hammer: a socket of the head's own metal that straddles the haft, a band of trim under it
function eye(L, c, u, half, wd, M, T) { bar(L, add(c, u, -half), add(c, u, half), wd, M, 2); bar(L, add(c, u, -half - 1.6), add(c, u, -half - 0.2), wd, T, 3); }
function axeHead(L, kind, c, u, n, S, M, o = {}) {
  const root = 1.7;   // a bit is rooted on the haft by a neck as deep as its eye, never hung from a corner
  const pts = BITS[kind].map(([a, b]) => add(add(c, u, a * S * (b === 0 ? root : 1)), n, b * S)); plate(L, pts, M, 2, BIT_EDGE(BITS[kind]));
  if (kind === 'double' || o.both) { const q2 = BITS[kind].map(([a, b]) => add(add(c, u, a * S * (b === 0 ? root : 1)), n, -b * S * 0.8)); plate(L, q2, M, 2, BIT_EDGE(BITS[kind])); }
  if (kind === 'spiked' || o.spike) rope(L, [add(c, n, 1), add(c, n, 4 * S)], [2 * S, 0.6], M, 3);
  if (o.hole) L.px(...add(add(c, n, -2.6 * S), u, 0.2 * S), M[0]);
}
D.axe = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.haft], T = TRIM(p.trim), hd = w.head * k, c = P(h, u, n, hd);
  const S = p.size * q * 1.5;
  haft(L, w, h, u, n, k, q, hd + 2.6 * S + 2 * q, Wd); axeHead(L, p.head, c, u, n, S, M, { hole: p.hole }); eye(L, c, u, 2.6 * S, 3.6 * q, M, T);
};
D.greataxe = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.haft], T = TRIM(p.trim), hd = (w.reach - 6) * k, c = P(h, u, n, hd);
  const S = p.size * q * 1.7;
  haft(L, w, h, u, n, k, q, hd + 2.6 * S + 2 * q, Wd, { butt: -8, w: 2.2 }); axeHead(L, p.head, c, u, n, S, M, { hole: p.hole, both: p.head === 'moon' && false }); eye(L, c, u, 2.6 * S, 4 * q, M, T);
  if (p.head !== 'bardiche') rope(L, [add(c, u, 2.6 * S + 2 * q), add(c, u, 2.6 * S + 5 * q)], [1.6 * q, 0.6], M, 3);
};
D.greathammer = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.haft], T = TRIM(p.trim), hd = (w.reach - 5) * k, c = P(h, u, n, hd), s = (0.55 + p.size * 0.45) * q * 2;   // (a block a hand and a half long: 12 x 11 px at the least)
  haft(L, w, h, u, n, k, q, hd + 2 * q, Wd, { butt: -8, w: 2.4 });
  const shapes = { maul: [5, 4.4, 5], block: [6, 5.4, 6], round: [5.6, 5, 5.6], spiked: [5, 4.4, 5], mallet: [6.6, 6, 6.6], bell: [4, 6.6, 4], anvil: [7, 3.6, 4.4] }[p.head];
  rope(L, [add(c, n, shapes[0] * s * -0.55), add(c, n, 0), add(c, n, shapes[2] * s * 0.55)], [shapes[1] * s, shapes[1] * s * (p.head === 'bell' ? 0.7 : 1), shapes[1] * s * (p.head === 'anvil' ? 0.6 : 1)], M, 2);
  if (p.head === 'round') { knob(L, add(c, n, -shapes[0] * s * 0.55), shapes[1] * s * 0.5, M, 2); knob(L, add(c, n, shapes[2] * s * 0.55), shapes[1] * s * 0.5, M, 2); }
  if (p.head === 'spiked') for (const o of [-1, 1]) rope(L, [add(c, n, o * shapes[0] * s * 0.6), add(c, n, o * (shapes[0] * s * 0.6 + 2.4 * q))], [1.6 * q, 0.6], M, 3);
  if (p.head !== 'round' && p.head !== 'bell') for (const e of [-1, 1]) L.line(...add(add(c, n, e * shapes[e < 0 ? 0 : 2] * s * 0.55), u, -shapes[1] * s * 0.42), ...add(add(c, n, e * shapes[e < 0 ? 0 : 2] * s * 0.55), u, shapes[1] * s * 0.42), M[e < 0 ? 1 : 3]);   // its two faces: the one that strikes in shadow
  for (let i = 0; i < p.bands; i++) { const o = (i ? -1 : 1) * 1.6 * s; bar(L, add(add(c, n, o), u, -shapes[1] * s * 0.52), add(add(c, n, o), u, shapes[1] * s * 0.52), 1 * q, T, 3); }
};
// pole arms: the head sits at the end of a long shaft
function tassel(L, c, R, q) { if (!R) return; for (let i = 0; i < 4; i++) for (let j = -1; j <= 1; j++) if (Math.abs(j) + (i > 2 ? 1 : 0) < 2) L.px(c[0] + j * q, c[1] + i, R[i < 2 ? 3 : 2]); }
D.spear = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.shaft], T = TRIM(p.trim), r = w.reach * k, hl = { leaf: 13, lugged: 12, partisan: 14, trident: 11, boar: 13, ranseur: 12, pike: 10, fork: 10, flame: 14 }[p.head] * Math.min(1, k * 1.4), b = r - hl;
  haft(L, w, h, u, n, k, q, b + 0.6, Wd, { butt: -10 });
  bar(L, P(h, u, n, b - 2.2 * q), P(h, u, n, b + 0.8), 2.6 * q, T, 2);
  const spike = (s0, len, wd, off = 0, cf) => blade(L, h, u, n, { from: b + s0, to: b + s0 + len, w: wd * 1.35, tip: len * 0.5, point: 0.6, R: M, ridge: 1, cf: cf || (off ? () => off : null) });
  switch (p.head) {
    case 'leaf': blade(L, h, u, n, { from: b, to: r, w: 4.6 * q, wf: (t) => 0.5 + 0.7 * Math.sin(Math.PI * Math.pow(t, 0.7)), tip: hl * 0.4, point: 0.6, R: M, ridge: 1 }); break;
    case 'pike': spike(0, hl, 2 * q); break;
    case 'lugged': spike(0, hl, 2.8 * q); for (const s of [-1, 1]) rope(L, [P(h, u, n, b - 0.4, s * 1), P(h, u, n, b + 0.6, s * 3.2 * q)], [1.6 * q, 0.8], M, 3); break;
    case 'partisan': spike(0, hl, 3.2 * q); for (const s of [-1, 1]) rope(L, [P(h, u, n, b, s * 1), P(h, u, n, b + 1.2 * q, s * 3.6 * q), P(h, u, n, b + 3.4 * q, s * 3.8 * q)], [2 * q, 1.4 * q, 0.6], M, 3); break;
    case 'trident': spike(0, hl, 1.6 * q); for (const s of [-1, 1]) { rope(L, [P(h, u, n, b, 0), P(h, u, n, b + 0.4, s * 3 * q)], [1.4 * q, 1.4 * q], M, 2); spike(0.2, hl * 0.75, 1.4 * q, s * 3 * q); } break;
    case 'boar': blade(L, h, u, n, { from: b, to: r, w: 4.3 * q, wf: (t) => 0.6 + 0.6 * Math.sin(Math.PI * t), tip: hl * 0.4, point: 0.6, R: M, ridge: 1 }); bar(L, P(h, u, n, b - 1, -3.6 * q), P(h, u, n, b - 1, 3.6 * q), 1.4 * q, T, 2); break;
    case 'ranseur': spike(0, hl, 1.8 * q); for (const s of [-1, 1]) rope(L, [P(h, u, n, b + 0.4, 0), P(h, u, n, b + 2.4 * q, s * 3.2 * q), P(h, u, n, b + 5 * q, s * 4.4 * q)], [1.6 * q, 1.2 * q, 0.6], M, 3); break;
    case 'fork': for (const s of [-1, 1]) { rope(L, [P(h, u, n, b, 0), P(h, u, n, b + 1, s * 2 * q)], [1.4 * q, 1.4 * q], M, 2); spike(1, hl - 1, 1.4 * q, s * 2 * q); } break;
    case 'flame': blade(L, h, u, n, { from: b, to: r, w: 3.8 * q, wf: (t) => 1 - t * 0.4, cf: (t) => Math.sin(t * Math.PI * 4) * 0.8 * q, tip: hl * 0.3, point: 0.6, R: M }); break;
  }
  if (p.tassel && p.tassel !== 'none') tassel(L, P(h, u, n, b - 2.6 * q), DYE[p.tassel], q);
};
D.halberd = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.shaft], T = TRIM(p.trim), r = w.reach * k, c = P(h, u, n, r - 8 * Math.min(1, k * 1.4)), S = q * 1.45;
  haft(L, w, h, u, n, k, q, r - 6 * Math.min(1, k * 1.4), Wd, { butt: -10 });
  const tip = (len, wd) => blade(L, h, u, n, { from: r - 8 * Math.min(1, k * 1.4), to: r, w: wd * q, tip: len * 0.5, point: 0.6, R: M, ridge: 1 });
  const back = (pts) => rope(L, pts.map(([a, b]) => add(add(c, u, a * S), n, b * S)), pts.map((_, i) => (i === pts.length - 1 ? 0.6 : 1.6 * q)), M, 2);
  switch (p.head) {
    case 'halberd': tip(8, 2); axeHead(L, 'broad', c, u, n, S, M); back([[0, 1], [0.4, 3.6], [-1.6, 5.4]]); break;
    case 'glaive': blade(L, h, u, n, { from: r - 14 * Math.min(1, k * 1.4), to: r, w: 3.6 * q, wf: (t) => 0.8 + t * 0.4, cf: (t) => -t * t * 2.4 * q, tip: 4 * k, point: 0.7, R: M, single: true }); back([[-1, 1], [-0.4, 2.8]]); break;
    case 'bill': blade(L, h, u, n, { from: r - 12 * Math.min(1, k * 1.4), to: r, w: 3.4 * q, cf: (t) => (t > 0.65 ? -(t - 0.65) * 10 * q : 0), tip: 3 * k, point: 0.7, R: M, single: true }); back([[-2, 1], [-1, 3.6]]); break;
    case 'voulge': axeHead(L, 'cleaver', c, u, n, S * 1.2, M); tip(6, 1.6); break;
    case 'guisarme': tip(9, 1.8); back([[-1, 1], [1, 3.4], [3, 3.2], [2.2, 1.6]]); axeHead(L, 'hatchet', c, u, n, S, M); break;
    case 'poleaxe': tip(7, 1.8); axeHead(L, 'hatchet', c, u, n, S * 1.1, M); rope(L, [add(c, n, 0.6), add(c, n, 3 * S)], [2.6 * q, 2.6 * q], M, 2); break;
    case 'scythe': rope(L, [add(c, u, 1), add(add(c, n, -3 * S), u, 2.6 * S), add(add(c, n, -8 * S), u, 1 * S), add(add(c, n, -11 * S), u, -2.6 * S)], [3.4 * q, 3.6 * q, 2.8 * q, 0.6], M, 3); L.line(...add(add(c, n, -3 * S), u, 1.6 * S), ...add(add(c, n, -9 * S), u, -0.4 * S), M[4]); break;
    case 'bec': tip(6, 1.6); back([[0, 1], [0.4, 3.6], [-1.4, 6]]); rope(L, [add(c, n, -0.6), add(c, n, -3 * S)], [2.8 * q, 3 * q], M, 2); break;
  }
  bar(L, add(c, u, -2.4 * q), add(c, u, 0.6 * q), 2.6 * q, T, 2);
  if (p.tassel && p.tassel !== 'none') tassel(L, add(c, u, -3 * q), DYE[p.tassel], q);
};
// a rod: a staff with a worked head that holds a stone
D.rod = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.haft], T = TRIM(p.trim), g = GEM[p.gem], hd = w.head * k, c = P(h, u, n, hd), s = p.size * q;
  haft(L, w, h, u, n, k, q, hd - 1.6 * s, Wd, { w: 1.8 });
  const C = (a, b) => add(add(c, u, a * s), n, b * s), r = (pts, wd, i = 2) => rope(L, pts.map(([a, b]) => C(a, b)), pts.map(() => wd * q), M, i);
  if (p.wings) for (const o of [-1, 1]) rope(L, [C(-1.6, o * 0.6), C(-0.6, o * 3), C(-2.6, o * 3.4)], [1.4 * q, 1.2 * q, 0.6], T, 3);
  switch (p.head) {
    case 'orb': r([[-1.6, 0], [-0.8, 0]], 2.6); for (const o of [-1, 1]) r([[-1, o * 0.6], [0.4, o * 2.2], [1.8, o * 1.2]], 0.9); knob(L, C(0.6, 0), 1.7 * s, g, 3); break;
    case 'cage': for (const o of [-1.8, 0, 1.8]) r([[-1.4, 0], [0.6, o], [2.6, 0]], 0.9); knob(L, C(0.6, 0), 1.1 * s, g, 3); break;
    case 'crescent': r([[1.6, -2.8], [-0.4, -1.6], [-0.8, 0], [-0.4, 1.6], [1.6, 2.8]], 1.3); knob(L, C(0.8, 0), 1.2 * s, g, 3); break;
    case 'star': for (let i = 0; i < 5; i++) { const d = radial(u, (i / 5) * Math.PI * 2); rb(L, [add(C(0.8, 0), d, 0.8 * s), add(C(0.8, 0), d, 3 * s)], [1.4 * q, 0.5], () => M[lit(...d) > 0.2 ? 4 : 3], { flat: true }); } knob(L, C(0.8, 0), 1.1 * s, g, 3); break;
    case 'eye': rope(L, [C(-1, 0), C(0.8, 0), C(2.6, 0)], [0.8 * q, 3.6 * s, 0.8 * q], M, 2); knob(L, C(0.8, 0), 1 * s, g, 3); break;
    case 'flame': rope(L, [C(-1, 0), C(0.4, 1), C(1.8, -0.6), C(3.4, 0.4)], [2.4 * s, 2.2 * s, 1.4 * s, 0.5], M, 3); knob(L, C(0, 0), 0.9 * s, g, 3); break;
    case 'antler': r([[-1.4, 0], [2.4, 0]], 1.2); for (const o of [-1, 1]) { r([[0, 0], [1.4, o * 2.4], [3, o * 2.8]], 1); r([[1.4, o * 2.4], [1.8, o * 1]], 0.8); } knob(L, C(-0.4, 0), 0.9 * s, g, 3); break;
    case 'bell': rope(L, [C(-0.8, 0), C(0.8, 0), C(2.2, 0)], [1.6 * s, 2.6 * s, 3.4 * s], M, 2); knob(L, C(2.8, 0), 0.8 * s, g, 3); break;
    case 'crook': r([[-1.4, 0], [1.6, 0], [2.8, -1.2], [2.4, -2.6], [1.2, -2.6]], 1.4); knob(L, C(0.4, -1.4), 0.9 * s, g, 3); break;
    case 'hand': r([[-1.4, 0], [0, 0]], 2.4); for (const o of [-1.2, -0.4, 0.4, 1.2]) r([[0, o], [1.6, o * 1.3]], 0.8); knob(L, C(1.2, 0), 1.2 * s, g, 3); break;
  }
};
// whips and chains: only the stock is rigid; the lash is drawn per frame (lashLine)
D.whip = (L, w, h, u, n, k, q) => {
  const p = w.parts, Wr = WRAP[p.stock] || HERO.leather, T = TRIM(p.cap), sl = (p.stocklen || 6) * k;
  grip(L, h, u, n, -2.6 * k, sl, 2.1 * q, Wr, 2, 1.4 * q);
  const kb = p.knob || 'ball', e = P(h, u, n, -3.2 * k);
  if (kb === 'ball') knob(L, e, 1.5 * q, T, 2); else if (kb === 'ring') rope(L, [P(h, u, n, -2.8 * k, -1 * q), P(h, u, n, -4.4 * k, -1 * q), P(h, u, n, -4.4 * k, 1 * q), P(h, u, n, -2.8 * k, 1 * q)], [1 * q, 1 * q, 1 * q, 1 * q], T, 2);
  else if (kb === 'flare') bar(L, P(h, u, n, -2.6 * k), P(h, u, n, -3.8 * k), 3 * q, T, 2); else bar(L, P(h, u, n, -2.6 * k), P(h, u, n, -3.2 * k), 2.4 * q, T, 2);
  bar(L, P(h, u, n, sl - 0.6 * q), P(h, u, n, sl + 0.6 * q), 2.4 * q, T, 3);
};
D.chain = (L, w, h, u, n, k, q) => { const p = w.parts; D.whip(L, { ...w, parts: { ...p, stocklen: 4, knob: p.ring ? 'ring' : 'ball' } }, h, u, n, k, q); };
// the lash on one frame: the line through the keyed points (as the hero's bake keys them), in the lash's own pattern
export function lashLine(img, cells, w, INK, crack, TR) {
  const p = w.parts, chain = w.type === 'chain', R = chain ? METAL[p.link] : LASH[p.lash] || HERO.leather;
  for (const [x, y] of cells) for (let j = -1; j <= 2; j++) for (let i = -1; i <= 1; i++) img.px(x + i, y + j, INK);
  cells.forEach(([x, y], k) => {
    let a = 3, b = 1;
    if (chain) { const ph = Math.floor(k / (p.links === 'long' ? 3 : 2)) % 2; a = ph ? 4 : 2; b = ph ? 1 : 2; if (p.links === 'twisted') { a = k % 3 ? 3 : 4; b = k % 3 === 1 ? 2 : 1; } }
    else if (p.lash === 'plaited' || p.lash === 'braided') { a = k % 2 ? 4 : 2; b = k % 2 ? 1 : 2; }
    else if (p.lash === 'vine') { a = 2; b = 1; }
    img.px(x, y, R[a]); img.px(x, y + 1, R[b]);
    if (p.lash === 'vine' && k % 6 === 3) { img.px(x, y - 1, ARMS.jade[3]); img.px(x + 1, y - 1, ARMS.jade[2]); }
    if (p.tip === 'barbs' && k % 7 === 5) { img.px(x, y - 1, R[4]); img.px(x, y + 2, R[1]); }
  });
  const [tx, ty] = cells[cells.length - 1], [px, py] = cells[Math.max(0, cells.length - 5)], dx = Math.sign(tx - px), dy = Math.sign(ty - py);
  const blob = (r, Rr) => { for (let j = -r; j <= r + 1; j++) for (let i = -r; i <= r + 1; i++) { if ((i === -r || i === r + 1) && (j === -r || j === r + 1)) continue; img.px(tx + i, ty + j, INK); } for (let j = -r + 1; j <= r; j++) for (let i = -r + 1; i <= r; i++) img.px(tx + i, ty + j, i + j < 1 ? Rr[4] : Rr[2]); };
  if (chain) {
    const M = METAL[p.link];
    switch (p.end) {
      case 'weight': blob(1, M); break; case 'ball': blob(2, M); img.px(tx - 2, ty - 2, M[3]); break;
      case 'censer': blob(2, HERO.gold); img.px(tx, ty, ENV.flame[2]); img.px(tx + 1, ty + 1, ENV.flame[1]); break;
      case 'bell': for (let j = -1; j <= 3; j++) for (let i = -1 - (j > 0 ? 1 : 0); i <= 2 + (j > 0 ? 1 : 0); i++) img.px(tx + i, ty + j, j === 3 || Math.abs(i - 0.5) > 1.5 + (j > 0 ? 1 : 0) - 0.5 ? INK : HERO.gold[i < 1 ? 3 : 2]); break;
      case 'hook': for (const [i, j] of [[0, 0], [1, 0], [2, 1], [2, 2], [1, 3], [0, 3], [-1, 2]]) { img.px(tx + i, ty + j, M[4]); img.px(tx + i, ty + j + 1, INK); } break;
      case 'sickle': for (let s = 0; s < 6; s++) { const x = tx + dx * s - dy * Math.round(s * s * 0.15), y = ty + dy * s + dx * Math.round(s * s * 0.15); img.px(x, y - 1, INK); img.px(x, y, M[4]); img.px(x, y + 1, M[2]); img.px(x, y + 2, INK); } break;
      case 'none': break;
    }
  } else switch (p.tip) {
    case 'popper': for (let s = 1; s <= 3; s++) { img.px(tx + dx * s, ty + dy * s, ARMS.linen[4]); img.px(tx + dx * s, ty + dy * s + 1, INK); } break;
    case 'knot': blob(1, R); break;
    case 'tails': for (const o of [-1, 1]) for (let s = 1; s <= 3; s++) img.px(tx + dx * s, ty + dy * s + o * s, R[3]); break;
  }
  if (crack) for (const [i, j, c] of [[2, 0, 3], [3, 0, 3], [4, 0, 2], [1, -2, 2], [2, -3, 1], [1, 2, 2], [2, 3, 1], [5, 0, 1], [0, 0, 3]]) img.px(tx + i, ty + j, TR[c]);
}
// thrown arms, in the hand and in flight (spin = the angle the piece has turned through, rasterised fresh each time)
function thrownShape(L, w, c, u, n, s, spin = 0) {
  const p = w.parts, M = METAL[p.metal], T = TRIM(p.trim), Wr = WRAP[p.wrap], ru = radial(u, spin), rn = [ru[1], -ru[0]];
  const arm = (d, len, wd, R = M) => { rb(L, [c, add(c, d, len * 0.6), add(c, d, len)], [wd, wd * 0.9, p.edge === 'serrate' ? 1.4 : 0.6], band(R, 2, { hi: 0.2, lo: 0.2 }), { flat: true }); if (p.edge === 'hooked') rb(L, [add(c, d, len), add(add(c, d, len - 1.4 * s), [d[1], -d[0]], 1.8 * s)], [1 * s, 0.5], () => R[3], { flat: true }); };
  switch (p.kind) {
    case 'boomerang': { const a = radial(ru, -0.5), b = radial(ru, 0.5 + Math.PI * 0.55); rb(L, [add(c, a, 6 * s), c, add(c, b, 6 * s)], [2 * s, 2.8 * s, 2 * s], band(M, 2, { hi: 0.2, lo: 0.2 }), { flat: false }); bar(L, add(c, a, 1), add(c, a, 2.6 * s), 2.9 * s, Wr, 2); break; }
    case 'crossblade': case 'star': { const N = p.arms < 3 ? 4 : p.arms; for (let i = 0; i < N; i++) arm(radial(ru, (i / N) * Math.PI * 2), (p.kind === 'star' ? 4.4 : 5.6) * s, (p.kind === 'star' ? 2.4 : 2) * s); break; }
    case 'knife': rb(L, [add(c, ru, -4 * s), add(c, ru, -0.6 * s)], [1.8 * s, 1.8 * s], band(Wr, 2, { hi: 0.2, lo: 0.2 }), { flat: true }); rb(L, [add(c, ru, -0.6 * s), add(c, ru, 3 * s), add(c, ru, 6 * s)], [2.4 * s, 2 * s, 0.6], band(M, 3, { hi: 0.2, lo: 0.2 }), { flat: true }); knob(L, add(c, ru, -4.4 * s), 0.9 * s, T, 2); break;
    case 'axe': { rb(L, [add(c, ru, -4.4 * s), add(c, ru, 3 * s)], [1.6 * s, 1.6 * s], band(WOOD.wood, 2, { hi: 0.2, lo: 0.2 }), { flat: true }); axeHead(L, p.arms > 3 ? 'bearded' : 'hatchet', add(c, ru, 2.4 * s), ru, rn, s * 0.8, M); break; }
    case 'disc': { const N = 16, pts = []; for (let i = 0; i <= N; i++) pts.push(add(c, radial(ru, (i / N) * Math.PI * 2), 4.6 * s)); rb(L, pts, pts.map(() => 2 * s), (sv, uu, x, y, nx, ny) => M[lit(nx, ny) * sv > 0.1 ? 4 : 2], {}); for (let i = 0; i < p.arms; i++) rb(L, [add(c, radial(ru, (i / p.arms) * Math.PI * 2), 4.6 * s), add(c, radial(ru, (i / p.arms) * Math.PI * 2 + 0.4), 6.2 * s)], [1.4 * s, 0.5], () => M[3], { flat: true }); break; }
  }
  if (p.kind !== 'knife' && p.kind !== 'axe') { if (p.hub === 'boss') knob(L, c, 1.4 * s, T, 2); else if (p.hub === 'ring') { knob(L, c, 1.5 * s, T, 2); L.px(c[0], c[1], T[0]); } }
}
D.throw = (L, w, h, u, n, k, q) => thrownShape(L, w, P(h, u, n, 3.6 * q), u, n, q);
// javelins: a light spear, held at the balance
D.javelin = (L, w, h, u, n, k, q) => D.spear(L, { ...w, reach: 30 }, h, u, n, k, q);
// flasks: glass rasterised at the angle it is held (u runs base to neck), the liquid in its affliction's ramp
const GLASS = ENV.glass, STOP = { cork: ARMS.ash, wax: ARMS.crimson, cloth: ARMS.linen, iron: HERO.iron, gold: HERO.gold };
function flaskShape(L, w, c, u, n, s) {
  const p = w.parts, Lq = AFF[w.aff] || AFF.burn, T = TRIM(p.trim), S = STOP[p.stopper] || ARMS.ash, nk = p.neck === 'long' ? 2.4 : 1.2;
  const circ = (a, b, ca, r) => (a - ca) * (a - ca) + b * b <= r * r, ell = (a, b, ra, rb) => (a * a) / (ra * ra) + (b * b) / (rb * rb) <= 1;
  const body = { round: [(a, b) => circ(a, b, 0, 3.4), 3.2], tall: [(a, b) => ell(a, b, 4.6, 2.5), 4.4], squat: [(a, b) => ell(a, b, 2.7, 4.1), 2.5], gourd: [(a, b) => circ(a, b, -1.3, 2.9) || circ(a, b, 2.3, 1.9), 4],
    skull: [(a, b) => circ(a, b, 0.4, 3.3) || (a > -3.8 && a < -1.6 && Math.abs(b) < 2.1), 3.4], heart: [(a, b) => ((a - 0.9) ** 2 + (Math.abs(b) - 1.45) ** 2 <= 3.6) || (a <= 1 && a > -3.6 && Math.abs(b) <= (a + 3.6) * 0.72), 2.6],
    vial: [(a, b) => Math.abs(b) <= 1.4 && a > -4.4 && a < 3.4 && (a > -3.6 || Math.abs(b) <= 0.8), 3.4] }[p.glass];
  const [inBody, top] = body, lvl = p.glass === 'squat' ? 0.4 : p.glass === 'vial' ? 0.8 : 0.2, R = 9 * s;
  const loc = (x, y) => { const dx = x + 0.5 - c[0], dy = y + 0.5 - c[1]; return [(dx * u[0] + dy * u[1]) / s, (dx * n[0] + dy * n[1]) / s]; };
  L.fill(c[0] - R, c[1] - R, c[0] + R, c[1] + R, (x, y) => {
    const [a, b] = loc(x, y);
    if (a >= top + nk + 0.6 && a < top + nk + 2 && Math.abs(b) <= (p.stopper === 'cloth' ? 1.6 : 1.1)) return S[a > top + nk + 1.3 ? 3 : 2];                 // the stopper
    if (a >= top + nk && a < top + nk + 0.6 && Math.abs(b) <= 1.5) return GLASS[3];                                                                      // the lip
    if (a >= top - 0.4 && a < top + nk && Math.abs(b) <= 0.9) return b * LIGHT[0] > 0 ? GLASS[4] : GLASS[2];                                              // the neck
    if (!inBody(a, b)) return 0;
    if (p.glass === 'skull' && ((a - 0.6) ** 2 + (Math.abs(b) - 1.3) ** 2 < 0.7)) return GLASS[0];                                                       // the eyes
    if (p.cage && (Math.abs(Math.abs(b) - 1.6) < 0.45 || Math.abs(a + 0.4) < 0.4)) return T[(a + b) > 0 ? 3 : 2];                                      // the cage
    const rim = !inBody(a + 0.9, b) || !inBody(a, b + 0.9) || !inBody(a - 0.9, b) || !inBody(a, b - 0.9), hi = (a - top * 0.35) * 0.5 - b * 0.6 > 0.8 && a > -1;
    if (a < top * lvl) return rim ? Lq[1] : hi ? Lq[4] : a < top * lvl - 2.2 ? Lq[2] : Lq[3];                                                            // the liquid
    return rim ? GLASS[3] : hi ? GLASS[5] : GLASS[1];                                                                                                       // the glass above it
  });
}
D.flask = (L, w, h, u, n, k, q) => flaskShape(L, w, P(h, u, n, 3 * q), u, n, q * 1.3);
// the frames a thrown arm flies in: a gyre blade turning through eight, a javelin at three pitches, a flask tumbling through four
export const flyCount = (w) => (w.type === 'glaive' ? 8 : w.type === 'javelin' ? 3 : w.parts.kind === 'knife' ? 1 : 4);
export const flyBox = (w) => (w.type === 'javelin' ? [64, 28, 32, 14] : w.type === 'glaive' ? [48, 48, 24, 24] : [40, 40, 20, 20]);
export const flyFrame = (L, w, c, k) => { E = w.aff && w.type !== 'flask' ? AFF[w.aff] : null; CUR = w; try { flyOne(L, w, c, k); } finally { E = null; CUR = null; } };
function flyOne(L, w, c, k) {
  if (w.type === 'glaive') { const a = (k * Math.PI * 2) / 8, u = [Math.cos(a), Math.sin(a)], n = [u[1], -u[0]]; return gyre(L, w, c, u, n, 1, 1, 13); }
  if (w.type === 'javelin') { const a = [-0.28, 0, 0.28][k], u = [Math.cos(a), Math.sin(a)], n = [u[1], -u[0]]; return D.spear(L, { ...w, reach: 30 }, add(c, u, -8), u, n, 1, 1); }
  if (w.type === 'flask') { const a = (k * Math.PI) / 2 + 0.5, u = [Math.cos(a), Math.sin(a)], n = [u[1], -u[0]]; return flaskShape(L, w, c, u, n, 1.3); }
  return thrownShape(L, w, c, [1, 0], [0, -1], 1, (k * Math.PI) / 2 / (w.parts.kind === 'crossblade' || w.parts.kind === 'star' ? Math.max(3, w.parts.arms) / 2 : 1));
}
// pistols: barrel on u, the grip hanging on -n
D.pistol = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.stock] || WOOD.wood, T = TRIM(p.trim), bl = { short: 7.4, long: 10.6, flared: 9 }[p.barrel] * k;
  const Bt = P(h, u, n, -1.4 * q, -3.6 * q); rope(L, [Bt, P(h, u, n, -0.4 * q, -1 * q), P(h, u, n, 1.6 * q, 0.4 * q), P(h, u, n, 3.4 * q, 0.6 * q)], [2.6 * q, 2.4 * q, 2.4 * q, 2 * q], Wd, 2);
  if (p.butt === 'ball' || p.kind === 'dag') knob(L, Bt, 1.6 * q, T, 2); else if (p.butt === 'bird') rope(L, [Bt, add(Bt, u, -1.8 * q)], [2 * q, 1], T, 2); else rope(L, [Bt, add(add(Bt, n, -1 * q), u, -1.4 * q)], [2.2 * q, 1.2 * q], T, 2);
  const B0 = P(h, u, n, 1.2 * q, 1 * q);
  if (p.kind === 'double') { for (const o of [-0.8, 0.8]) bar(L, add(B0, n, o * q), add(add(B0, u, bl), n, o * q), 1.5 * q, o < 0 ? M : METAL.iron, 2); }
  else if (p.kind === 'pepper') { bar(L, B0, add(B0, u, bl * 0.8), 3.2 * q, M, 2); for (let d = 1.2; d < bl * 0.8; d += 2.4) L.px(...add(B0, u, d), M[1]); }
  else if (p.kind === 'cannon') { bar(L, B0, add(B0, u, bl * 0.8), 3.4 * q, M, 2); for (const d of [0.3, 0.75]) bar(L, add(B0, u, bl * 0.8 * d - 0.6), add(B0, u, bl * 0.8 * d + 0.6), 3.8 * q, T, 3); }
  else bar(L, B0, add(B0, u, bl), 2 * q, M, 2);
  if (p.kind === 'blunder' || p.barrel === 'flared') rope(L, [add(B0, u, bl - 2 * q), add(B0, u, bl)], [2 * q, 3.6 * q], M, 3);
  if (p.kind === 'wheel') knob(L, add(add(B0, u, 0.6 * q), n, -0.6 * q), 1.4 * q, T, 2); else if (p.kind !== 'pepper') rope(L, [add(add(B0, u, 0.4), n, 0.6), add(add(B0, u, -0.8 * q), n, 2.2 * q)], [1.2 * q, 0.9 * q], T, 3);
  rope(L, [add(add(B0, n, -1.6 * q), u, 0.2), add(add(B0, n, -2.4 * q), u, 1.4 * q)], [0.8 * q, 0.8 * q], T, 2);
};
// crossbows: stock along u, the prod across the front, the string drawn back to the nut and a bolt laid on
D.crossbow = (L, w, h, u, n, k, q) => {
  const p = w.parts, Wd = WOOD[p.stock] || WOOD.wood, Pr = METAL[p.prod] || WOOD[p.prod] || METAL.steel, T = TRIM(p.trim), len = { hand: 9, latch: 10, arbalest: 11, stone: 9.6, repeater: 10 }[p.kind] * k;
  rope(L, [P(h, u, n, -1 * q, -3.2 * q), P(h, u, n, 0, -0.6 * q), P(h, u, n, len, 0.2 * q)], [2.6 * q, 2.6 * q, 2.2 * q], Wd, 2);
  const f = P(h, u, n, len - 1 * q, 0.6 * q), sp = (p.kind === 'arbalest' ? 6.6 : 5.6) * q, back = { straight: 0, recurve: 1.6, deep: 3 }[p.lath] * q;
  const tips = [-1, 1].map((s) => add(add(f, n, s * sp), u, -back)), mids = [-1, 1].map((s) => add(add(f, n, s * sp * 0.55), u, back * 0.3 + (p.lath === 'recurve' ? 0.8 * q : 0)));
  for (const s of [0, 1]) rope(L, [f, mids[s], tips[s]], [2 * q, 1.6 * q, 1 * q], Pr, 2);
  const nut = P(h, u, n, len * 0.35, 0.8 * q); for (const t of tips) L.line(t[0] - 0.5, t[1] - 0.5, nut[0] - 0.5, nut[1] - 0.5, ARMS.linen[3]);
  bar(L, P(h, u, n, len * 0.3, 1.2 * q), P(h, u, n, len + 1.6 * q, 1.2 * q), 1 * q, ARMS.ash, 3); L.px(...P(h, u, n, len + 2 * q, 1.2 * q), METAL.steel[4]);
  if (p.stirrup) rope(L, [add(f, n, -1.2 * q), add(add(f, u, 2 * q), n, -1.6 * q), add(add(f, u, 2.4 * q), n, 1.6 * q), add(f, n, 1.2 * q)], [1 * q, 1 * q, 1 * q, 1 * q], T, 2);
  if (p.kind === 'latch') rope(L, [P(h, u, n, 2 * q, 1.4 * q), P(h, u, n, -2.6 * q, 3.8 * q)], [1.2 * q, 1 * q], T, 3);
  if (p.kind === 'repeater') bar(L, P(h, u, n, len * 0.35, 2.2 * q), P(h, u, n, len * 0.75, 2.2 * q), 2.6 * q, Wd, 3);
  if (p.kind === 'stone') knob(L, P(h, u, n, len * 0.3, 1.6 * q), 1.1 * q, ARMS.linen, 2);
  if (p.sight) L.px(...P(h, u, n, len * 0.15, 2.2 * q), T[4]);
  rope(L, [P(h, u, n, 0.4 * q, -1.4 * q), P(h, u, n, 1.8 * q, -2.6 * q)], [0.8 * q, 0.8 * q], T, 2);
};
// fist weapons, worn over the striking hand (they show on the knuckles and point the way the punch goes)
D.fist = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], T = TRIM(p.trim), Wr = WRAP[p.wrap], r = Math.max(w.reach * k, 14 * q);
  // (worn pieces are built a size over his fist, so they read in his hand and not only on the icon)
  // a plate across the knuckles, lit along its top, with the strap that holds it behind
  const plateK = (at, half, deep) => { bar(L, P(h, u, n, -2.4 * q), P(h, u, n, at - deep * 0.5), 4.2 * q, Wr || T, 2); rope(L, [P(h, u, n, at, -half), P(h, u, n, at + deep * 0.35, 0), P(h, u, n, at, half)], [deep, deep * 1.15, deep], M, 2); L.line(...P(h, u, n, at - deep * 0.3, -half), ...P(h, u, n, at + deep * 0.3, -half * 0.4), M[4]); };
  // a tine: a curved claw two pixels wide, lit on its upper edge, dark under
  const tine = (o, len, bend) => { const N = 6, pts = [], ws = []; for (let i = 0; i <= N; i++) { const t = i / N; pts.push(P(h, u, n, 2.4 * q + len * t, o - bend * t * t)); ws.push(i === N ? 0.7 : 2 * q); } rb(L, pts, ws, (sv) => (E ? E[sv < -0.2 ? 4 : 3] : M[sv < -0.2 ? 4 : sv > 0.5 ? 2 : 3]), { flat: true }); };
  switch (p.kind) {
    case 'knuckles': plateK(2.6 * q, 3.4 * q, 2.6 * q); for (const o of [-2.7, -0.9, 0.9, 2.7]) knob(L, P(h, u, n, 4.6 * q, o * q), 1 * q, M, 3); break;
    case 'cestus': bar(L, P(h, u, n, -4.4 * q), P(h, u, n, 3 * q), 5 * q, Wr, 2); for (const d of [-3.2, -1.2, 0.8]) L.line(...P(h, u, n, d * q, -2.4 * q), ...P(h, u, n, (d + 1.4) * q, 2.4 * q), Wr[1]); for (const o of [-1.9, 0, 1.9]) knob(L, P(h, u, n, 3.6 * q, o * q), 1.1 * q, M, 3); break;
    case 'claws': plateK(1.6 * q, 3.2 * q, 2.2 * q); for (const o of [-2.6, 0, 2.6]) tine(o * q, r - 2.4 * q, 2.2 * q); break;
    case 'katar': for (const o of [-1.8, 1.8]) bar(L, P(h, u, n, -2.6 * q, o * q), P(h, u, n, 1.6 * q, o * q), 1 * q, T, 2); blade(L, h, u, n, { from: 1.6 * q, to: r, w: 3.4 * q, wf: (t) => 1 - t * 0.6, tip: r * 0.3, point: 0.6, R: M, ridge: 1 }); break;
    case 'gauntlet': rope(L, [P(h, u, n, -5.6 * q), P(h, u, n, 0.4 * q), P(h, u, n, 3 * q)], [5 * q, 4.8 * q, 4.4 * q], M, 2); rope(L, [P(h, u, n, -7.4 * q), P(h, u, n, -5.4 * q)], [7.4 * q, 5.6 * q], T, 3);   // the flared cuff
      for (const d of [-3, -0.6]) L.line(...P(h, u, n, d * q, -2.2 * q), ...P(h, u, n, d * q, 2.2 * q), M[1]);
      for (const d of [3.4, 5.4]) rope(L, [P(h, u, n, d * q, -2.2 * q), P(h, u, n, d * q, 2.2 * q)], [1.8 * q, 1.8 * q], M, d > 4 ? 3 : 2); break;   // two lames over the fingers
    case 'spiked': plateK(2.6 * q, 3.4 * q, 2.6 * q); for (const o of [-2.6, 0, 2.6]) rope(L, [P(h, u, n, 3.6 * q, o * q), P(h, u, n, 8 * q, o * q)], [2 * q, 0.6], M, 3); break;
    case 'talon': bar(L, P(h, u, n, -1.6 * q), P(h, u, n, 1.4 * q), 3 * q, Wr, 2); for (const o of [-1.2, 1.2]) blade(L, h, u, n, { from: 1.2 * q, to: r, w: 1.4 * q, cf: (t) => o * q - t * t * 3 * q, tip: r * 0.5, point: 0.5, R: M }); break;
  }
  for (let i = 0; i < p.spikes; i++) L.px(...P(h, u, n, 0.6 * q + i * 1.2 * q, -2.4 * q), M[4]);
  if (p.band) bar(L, P(h, u, n, -3 * q), P(h, u, n, -2 * q), 3.8 * q, T, 3);
};
// bows: the stave across u (the way the arrow flies), the string back to `pull` (a point in the same space, or null = at rest)
export function bowShape(L, w, h, u, n, q, pull = null, arrow = false) {
  const p = w.parts, St = WOOD[p.stave] || WOOD.wood, Wr = WRAP[p.wrap] || HERO.leather, T = TRIM(p.tips), F = DYE[p.fletch];
  const sp = { short: 9, recurve: 9.6, reflex: 9, flat: 9.4, horse: 8.4, long: 12, composite: 9 }[p.kind] * q, bend = { short: 2.4, recurve: 2.2, reflex: 1.6, flat: 2, horse: 2.4, long: 2.4, composite: 2.2 }[p.kind] * q;
  const lim = (s) => { const pts = [P(h, u, n, 0.4 * q, 0), P(h, u, n, -bend * 0.4 + 0.4, s * sp * 0.5), P(h, u, n, -bend, s * sp * 0.9)]; if (p.kind === 'recurve' || p.kind === 'composite' || p.kind === 'horse') pts.push(P(h, u, n, -bend + 1.6 * q, s * sp * 1.05)); else if (p.kind === 'reflex') pts.push(P(h, u, n, -bend + 1 * q, s * sp)); return pts; };
  const ends = [-1, 1].map((s) => { const pts = lim(s); rope(L, pts, pts.map((_, i) => (i === 0 ? 2.2 * q : i === pts.length - 1 ? 1 * q : 1.6 * q)), St, 2); return pts[pts.length - 1]; });
  for (const e of ends) { knob(L, e, 0.8 * q, T, 3); if (p.nock === 'hook') L.px(...add(e, u, -1), T[3]); if (p.nock === 'curl') L.px(...add(e, u, 1), T[3]); }
  bar(L, P(h, u, n, 0.4 * q, -1.6 * q), P(h, u, n, 0.4 * q, 1.6 * q), 2.6 * q, Wr, 2);
  const s0 = pull || P(h, u, n, -bend - 0.4 * q, 0);
  for (const e of ends) L.line(e[0] - 0.5, e[1] - 0.5, s0[0] - 0.5, s0[1] - 0.5, ARMS.linen[3]);
  if (arrow) {
    const tail = pull || P(h, u, n, -6 * q, 0), head = P(h, u, n, 4 * q, 0);
    L.line(tail[0] - 0.5, tail[1] - 0.5, head[0] - 0.5, head[1] - 0.5, ARMS.ash[3]);
    rope(L, [head, add(head, u, (p.arrow === 'bodkin' ? 2.2 : 2) * q)], [p.arrow === 'broad' ? 2.4 * q : 1.4 * q, 0.5], METAL.steel, 3);
    if (p.arrow === 'fork') L.px(...add(add(head, u, 1.6 * q), n, 1), METAL.steel[4]);
    for (const o of [-1, 1]) L.px(...add(add(tail, u, 1), n, o), F[3]);
  }
}
D.bow = (L, w, h, u, n, k, q) => bowShape(L, w, h, u, n, q, null, false);
// the flying shot of a crossbow (a bolt) or a bow (an arrow): pointing along +x
export function shotShape(L, w, c) {
  const p = w.parts, F = DYE[p.fletch] || ARMS.linen, bow = w.type === 'bow', l = bow ? 12 : 8;
  bar(L, [c[0] - l, c[1]], [c[0], c[1]], 1, ARMS.ash, 3);
  rb(L, [[c[0], c[1]], [c[0] + 3, c[1]]], [p.arrow === 'broad' ? 3 : 1.8, 0.6], band(METAL.steel, 3, { hi: 0.2, lo: 0.2 }), { flat: true });
  for (const o of [-1, 1]) { L.px(c[0] - l + 1, c[1] + o, F[3]); L.px(c[0] - l + 2, c[1] + o, F[2]); }
}
export const DRAW = D;
// a signature arm's own mark (w.mark, src/arms.js): one thing no other blade has, set where the outline shows it
const MARK_FROM = { colossal: 6, greatsword: 5, katana: 3.5 };
function mark(L, w, h, u, n, k, q) {
  const M = METAL[w.parts.metal] || METAL.steel, T = TRIM(w.parts.trim), A = E || T, a = (MARK_FROM[w.type] || 3) * k, b = w.reach * k, at = (t) => a + (b - a) * t, bw = (w.parts.w || 3) * q * 0.5, big = w.type === 'colossal' ? 1.6 : w.type === 'greatsword' ? 1.3 : 1, Q = q * big;
  switch (w.mark) {
    case 'twin': blade(L, h, u, n, { from: at(0.12), to: at(0.86), w: 1.7 * Q, cf: () => -(bw + 2.6 * Q), tip: 4 * k, point: 0.6, R: M }); bar(L, P(h, u, n, at(0.12)), P(h, u, n, at(0.12), -(bw + 2.6 * Q)), 1.6 * Q, T, 2); break;
    case 'crest': rope(L, [P(h, u, n, at(0.12), bw), P(h, u, n, at(0.28), bw + 3.4 * Q), P(h, u, n, at(0.42), bw + 2.4 * Q), P(h, u, n, at(0.52), bw)], [1.2 * Q, 2.2 * Q, 1.6 * Q, 0.7], A, 2); break;
    case 'thorns': for (const t of [0.3, 0.5, 0.7]) rope(L, [P(h, u, n, at(t), bw), P(h, u, n, at(t) + 1.8 * Q, bw + 3.4 * Q)], [1.5 * Q, 0.6], E || M, 3); break;
    case 'hook': rope(L, [P(h, u, n, at(0.74), -bw), P(h, u, n, at(0.7), -bw - 3.2 * Q), P(h, u, n, at(0.62), -bw - 3.6 * Q)], [1.7 * Q, 1.3 * Q, 0.6], M, 3); break;
    case 'fork': for (const s of [-1, 1]) rope(L, [P(h, u, n, b - 6 * k, 0), P(h, u, n, b + 1.2 * Q, s * 2.8 * Q)], [1.5 * Q, 0.6], E || M, 3); break;
    case 'crown': for (const s of [-1, 1]) for (const [o, l] of [[4.2, 3.6], [2.4, 2.4]]) rope(L, [P(h, u, n, a - 0.4 * k, s * o * Q), P(h, u, n, a + l * Q, s * (o + 0.4) * Q)], [1.4 * Q, 0.6], T, 3); break;
    case 'halo': { const c = at(0.62), r = 4.4 * Q, pts = []; for (let i = 0; i <= 14; i++) { const t = (i / 14) * Math.PI * 2; pts.push(P(h, u, n, c + Math.cos(t) * r * 0.55, Math.sin(t) * r)); } for (let i = 0; i < 14; i++) rope(L, [pts[i], pts[i + 1]], [1.1 * Q, 1.1 * Q], A, 3); break; }
    case 'wings': for (const s of [-1, 1]) { rope(L, [P(h, u, n, a, s * 2 * Q), P(h, u, n, a - 3 * Q, s * 6.4 * Q), P(h, u, n, a - 7 * Q, s * 7.2 * Q)], [1.8 * Q, 1.5 * Q, 0.6], E || ARMS.ivory, 3); rope(L, [P(h, u, n, a - 1 * Q, s * 3 * Q), P(h, u, n, a - 5 * Q, s * 5 * Q)], [1.2 * Q, 0.6], E || ARMS.ivory, 2); } break;
    case 'eye': for (const s of [-1, 1]) knob(L, P(h, u, n, at(0.22), s * (bw + 1.4 * Q)), 1.4 * Q, T, 2); knob(L, P(h, u, n, at(0.22), 0), 1.3 * Q, gemOf(w.parts) || T, 3); break;
    case 'chain': { const c0 = P(h, u, n, -4.6 * k); for (let i = 1; i <= 4; i++) { const c = [c0[0] - u[0] * 0.5 * i, c0[1] + 2.3 * i * Q]; knob(L, c, i === 4 ? 1.5 * Q : 0.9 * Q, i === 4 ? gemOf(w.parts) || T : T, 2); } break; }
  }
}
export const drawArm = (L, w, h, u, n, k = 1, q = 1) => { E = w.aff && w.type !== 'flask' ? AFF[w.aff] : null; CUR = w; try { (D[w.type] || D.sword)(L, w, h, u, n, k, q); if (w.mark) mark(L, w, h, u, n, k, q); } finally { E = null; CUR = null; } };
// a whip or chain on a hook, for its icon: the lash coiled beside the handle (the lash itself is drawn by the swing)
export function coil(L, w, h, u, n, k) {
  const chain = w.type === 'chain', R = chain ? METAL[w.parts.link] || METAL.steel : LASH[w.parts.lash] || HERO.leather, sl = (w.type === 'chain' ? 4 : w.parts.stocklen || 6) * k, c = P(h, u, n, sl + 4.2 * k, -3.4 * k);
  for (const [r, d] of [[4.6, 0], [3.8, 0.9], [3, 1.8]]) { const pts = []; for (let i = 0; i <= 12; i++) { const t = (i / 12) * Math.PI * 2; pts.push([c[0] + Math.cos(t) * r * k + d * k, c[1] + Math.sin(t) * r * k * 0.8]); } for (let i = 0; i < 12; i++) rope(L, [pts[i], pts[i + 1]], [1.2 * k, 1.2 * k], R, chain && i & 1 ? 3 : 2); }
  rope(L, [P(h, u, n, sl, 0), add(c, [0, 4 * k], 1)], [1.3 * k, 1.1 * k], R, 2);
}
