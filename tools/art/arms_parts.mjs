// The parts the castle's arms are made of, built as solid lit forms on the forge (tools/art/arms_forge.mjs). Every weapon in src/arms.js is painted here from its `parts`, straight onto
// the grid at the angle it is wanted (never a rotated bitmap): h is the grip (where the fist closes), u runs hilt to
// tip, n is the back of the blade (the edge, the axe's bit, the hammer's face are on -n). k scales lengths and q
// thicknesses: 1 and 1 in the hand; the icons shrink k and keep the parts chunky (q) so they still read at 16 px.
import { clamp, lerp, C } from './px.mjs';
import { ribbon as rb, add, band } from './rig.mjs';
import { HERO, ENV, ZOMBIE, ARMS, INK } from './palette.mjs';
import { Forge, METALLIC, MATTE, POLISH, rid } from './arms_forge.mjs';
import { AFF_RAMP, AFF_GEM } from '../../src/afframps.js';
// an afflicted weapon is edged in its affliction's ramp and its runes burn in it (set while one weapon is painted)
export const AFF = Object.fromEntries(Object.entries(AFF_RAMP).map(([k, r]) => [k, r.map(C)]));
let E = null, CUR = null;
const INK_R = [INK];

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

// ---------------------------------------------------------------- primitives other painters borrow (tools/art/packs/kit.mjs)
export const bar = (L, a, b, w, R, i = 2) => rb(L, [a, b], [w, w], band(R, i, { hi: 0.2, lo: 0.2 }), { flat: true });
export const knob = (L, c, r, R, i = 2) => L.ellipse(c[0], c[1], r, r, (x, y, a, b) => R[clamp(i + (a * 0.5 - b * 0.7 > 0.3 ? 1 : a * 0.5 - b * 0.7 < -0.45 ? -1 : 0), 0, R.length - 1)]);
const P = (h, u, n, a, b = 0) => [h[0] + u[0] * a + n[0] * b, h[1] + u[1] * a + n[1] * b];
const radial = (u, a) => { const c = Math.cos(a), s = Math.sin(a); return [u[0] * c - u[1] * s, u[1] * c + u[0] * s]; };
const bench = (L, h, u, n, fn) => { const F = new Forge(L, h, u, n); fn(F); F.done(); };
const diag = (u) => (Math.abs(Math.abs(u[0]) - Math.abs(u[1])) < 0.03 ? 1 : 0);   // an exact diagonal
let ICON = false; export const asIcon = (v) => { ICON = v; };   // an icon's cell has no room for runes, rings and fullers

// ---------------------------------------------------------------- blades
// The outline of a blade, each side on its own: w(t) scales both halves, lo / hi one of them; tip = the share of the
// length that draws in to the point, bow = how round that is (under 1: an ogive, over 1: a hollow needle), end = how
// broad it stays at the very end; c(t) leans the line of it (px to the back).
const PROF = {
  straight: { w: (t) => 1.02 - t * 0.12, tip: 0.17, bow: 0.8 }, taper: { w: (t) => 1.3 - t * 0.62, tip: 0.16, bow: 0.8 }, leaf: { w: (t) => 0.72 + 0.62 * Math.sin(Math.PI * Math.pow(t, 1.15)), tip: 0.2, bow: 0.9 },
  broad: { w: () => 1.24, tip: 0.13, bow: 0.62 }, spatula: { w: (t) => 0.86 + t * 0.5, tip: 0.07, bow: 0.4, end: 0.35 }, needle: { w: (t) => 1 - t * 0.36, tip: 0.42, bow: 0.9, hi: (t) => 1 - Math.min(0.5, t * 0.9) },
  clip: { w: () => 1.05, tip: 0.05, end: 0.3, hi: (t) => (t > 0.7 ? 1 - Math.pow((t - 0.7) / 0.3, 0.7) * 1.7 : 1), c: () => 0 }, wavy: { w: (t) => 1.02 - t * 0.14, tip: 0.15, wave: [0.8, 9] },
  stepped: { w: (t) => (t < 0.34 ? 1.42 : t < 0.37 ? 1.15 : 0.86), tip: 0.16, bow: 0.8 }, serrate: { w: () => 1, tip: 0.18, teeth: [3.4, 0.42, 0.78] },
  flamberge: { w: (t) => 1 - t * 0.16, tip: 0.13, wave: [1.15, 7.6], flare: 0.16 }, montante: { w: (t) => 1.08 - t * 0.34, tip: 0.1, bow: 0.8, lugs: 0.12 }, blunt: { w: () => 1.04, tip: 0.02, end: 0.86 },
  hooked: { w: (t) => 1 - t * 0.1, tip: 0.13, bow: 0.8, lugs: 0.15 }, triangle: { w: (t) => 1.55 - t * 1.2, tip: 0.1 }, kris: { w: (t) => 1.24 - t * 0.44, tip: 0.18, wave: [0.85, 6.4] },
  spike: { w: (t) => 1.05 - t * 0.5, tip: 0.5 }, stiletto: { w: (t) => 0.86 - t * 0.2, tip: 0.5, ridge: 1 }, rondel: { w: (t) => 1.02 - t * 0.32, tip: 0.34, ridge: 1 }, dirk: { w: (t) => 1.18 - t * 0.5, tip: 0.3 },
  oxtongue: { w: (t) => 1.75 - t * 1.2, tip: 0.14 }, square: { w: (t) => 0.98 - t * 0.16, tip: 0.26, ridge: 1 }, diamond: { w: (t) => 1.1 - t * 0.34, tip: 0.3, ridge: 1 }, hollow: { w: () => 1.04, tip: 0.2, bow: 0.8, fullerT: 0.84 },
  tachi: { w: (t) => 1.06 - t * 0.16, tip: 0.1 }, uchi: { w: (t) => 1 - t * 0.08, tip: 0.1 }, 'long point': { w: (t) => 1.02 - t * 0.1, tip: 0.2 }, slender: { w: (t) => 0.84 - t * 0.06, tip: 0.12 },
};
// half widths and lean from a profile, in px: hw the half width, len the length, q the thickness of what is drawn
function cut(pr, hw, len, q = 1, curve = 0, wk = 1) {
  const tip = clamp(pr.tip || 0.2, 2 / len, 0.6), bow = pr.bow || 0.9, end = pr.end || 0, low = 0.42 / hw;
  const w = (t) => { let k = pr.w(t); if (t > 1 - tip) k *= Math.max(end, Math.pow((1 - t) / tip, bow)); if (pr.flare && t < pr.flare) k *= 1 + (1 - t / pr.flare) * 0.4; return k; };
  const teeth = pr.teeth, tooth = teeth ? (t) => { if (t > teeth[2] || t < 0.08) return 1; const x = ((t * len) / (teeth[0] * q)) % 1; return 1 + teeth[1] * (x - 0.35); } : null;
  const wave = pr.wave, c = (t) => curve * t * t + (wave ? Math.sin((t * len * Math.PI * 2) / (wave[1] * Math.max(0.75, q))) * wave[0] * q * wk * Math.min(1, t * 6) * Math.min(1, (1 - t) * 5) : 0) + (pr.c ? pr.c(t) * q : 0);
  return { lo: (t) => hw * Math.max(low, w(t) * (tooth ? tooth(t) : 1) * (pr.lo ? pr.lo(t) : 1)), hi: (t) => hw * Math.max(pr.hi ? -0.72 : low, w(t) * (tooth ? tooth(t) : 1) * (pr.hi ? pr.hi(t) : 1)), c };
}

// a grip: bound round in a cloth, a hide or a wire, a bead of the trim at either end
function grip(F, a, b, w, R, T, turns = 1.7, o = {}) {
  const wire = R === ARMS.silver || R === HERO.gold; F.rod([[a, 0], [(a + b) / 2, 0], [b, 0]], [w * 0.94, w * 1.08, w * 0.94], R, { tone: wire ? METALLIC : MATTE, i: o.i ?? (wire ? 0 : 1), shade: 0, wrap: (d, s) => ((((d + s * 0.7) / turns) % 1 + 1) % 1 < 0.36 ? -1 : 0) });
}
// pommels, their inner face at a, all of them turned solid
function pommel(F, kind, a, q, T, G) {
  switch (kind) {
    case 'wheel': F.ball(a - 1.9 * q, 0, 2.3 * q, T, { spark: 1 }); F.ball(a - 1.9 * q, 0, 1.05 * q, T, { i: -1, shade: 0 }); break;
    case 'disc': F.ball(a - 1.3 * q, 0, 1.3 * q, T, { rb: 2.9 * q, spark: 1 }); break;
    case 'scent': F.ball(a - 1.8 * q, 0, 2 * q, T, { rb: 1.6 * q, spark: 1 }); F.ball(a - 4 * q, 0, 0.95 * q, T); break;
    case 'fish': for (const s of [-1, 1]) F.rod([[a + 0.3 * q, 0], [a - 3 * q, s * 2.1 * q]], [1.7 * q, 1.5 * q], T, { round: 1, tone: POLISH }); F.ball(a - 0.8 * q, 0, 1.2 * q, T, { spark: 1 }); break;
    case 'ring': { const p = []; for (let i = 0; i <= 10; i++) { const t = (i / 10) * Math.PI * 2; p.push([a - 2.1 * q + Math.cos(t) * 1.9 * q, Math.sin(t) * 1.9 * q]); } F.rod(p, 1.25 * q, T, { tone: POLISH }); break; }
    case 'crescent': F.rod([[a - 3.1 * q, -2.6 * q], [a - 1.5 * q, -1.8 * q], [a - 0.8 * q, 0], [a - 1.5 * q, 1.8 * q], [a - 3.1 * q, 2.6 * q]], [0.9 * q, 1.6 * q, 2.1 * q, 1.6 * q, 0.9 * q], T, { tone: POLISH }); break;
    case 'gem': F.ball(a - 1.8 * q, 0, 2.3 * q, T, { i: -1 }); F.gem(a - 1.8 * q, 0, 1.5 * q, G); break;
    case 'cap': F.plate([[a, -1.5 * q], [a, 1.5 * q], [a - 2 * q, 1.9 * q], [a - 2 * q, -1.9 * q]], T, { k: 0.8 }); break;
    case 'nut': F.plate([[a, -1.2 * q], [a, 1.2 * q], [a - 1.4 * q, 2.1 * q], [a - 2.8 * q, 1.2 * q], [a - 2.8 * q, -1.2 * q], [a - 1.4 * q, -2.1 * q]], T, { k: 0.5 }); break;
    case 'pear': F.rod([[a + 0.4 * q, 0], [a - 1.2 * q, 0], [a - 2.6 * q, 0]], [1.4 * q, 2.2 * q, 3.3 * q], T, { round: 1, tone: POLISH }); break;
    case 'beak': F.rod([[a + 0.4 * q, 0], [a - 1.8 * q, 0.2 * q], [a - 3 * q, -2.6 * q]], [2.2 * q, 2.6 * q, 0.9 * q], T, { tone: POLISH }); F.dot(a - 1.6 * q, 0.6 * q, T, 0); break;
    case 'bird': F.ball(a - 2 * q, 0.2 * q, 1.7 * q, T, { spark: 1 }); F.rod([[a - 2.2 * q, 0], [a - 3.6 * q, -2.4 * q]], [1.8 * q, 0.7], T, { tone: POLISH }); break;
    default: F.ball(a - 1.6 * q, 0, 1.9 * q, T, { spark: 1 });
  }
}
// cross guards and hilts, centred at a: quillons with worked ends, a block in the middle where the tang goes through
function guard(F, kind, a, q, T, o = {}) {
  const r = (pts, w, e = {}) => F.rod(pts.map(([x, y]) => [a + x * q, y * q]), Array.isArray(w) ? w.map((v) => v * q) : w * q, T, { round: 1, tone: POLISH, ...e }), k = (x, y, s, e = {}) => F.ball(a + x * q, y * q, s * q, T, { spark: 1, ...e });
  const block = (s = 1) => F.plate([[a - 1.2 * q * s, -1.5 * q * s], [a - 1.2 * q * s, 1.5 * q * s], [a + 1 * q * s, 1.7 * q * s], [a + 2.3 * q * s, 0], [a + 1 * q * s, -1.7 * q * s]], T, { k: 0.5 });
  switch (kind) {
    case 'cross': r([[0, -4.6], [0, 0], [0, 4.6]], [2.3, 1.8, 2.3]); block(); break;
    case 'long': r([[0, -6.4], [0, 0], [0, 6.4]], [1.4, 2, 1.4]); k(0, -6.2, 1.1); k(0, 6.2, 1.1); block(0.9); break;
    case 'quill': r([[0.3, -6.8], [0, 0], [0.3, 6.8]], [0.9, 1.8, 0.9]); block(0.8); break;
    case 'quillons': r([[0, -5.6], [0, 0], [0, 5.6]], [1.1, 1.6, 1.1]); k(0, -5.4, 0.9); k(0, 5.4, 0.9); break;
    case 'down': r([[2.8, -5], [1, -3.4], [0, 0], [1, 3.4], [2.8, 5]], [1.3, 2, 2, 2, 1.3]); block(); break;
    case 'up': r([[-2.6, -5], [-0.8, -3.4], [0, 0], [-0.8, 3.4], [-2.6, 5]], [1.3, 2, 2, 2, 1.3]); block(); break;
    case 'arched': r([[1.8, -5.2], [0.2, -2.6], [0, 0], [0.2, 2.6], [1.8, 5.2]], [1.5, 1.9, 2.1, 1.9, 1.5]); break;
    case 'disc': F.ball(a + 0.2 * q, 0, 1.5 * q, T, { rb: 3.5 * q, spark: 1 }); r([[1.2, -1.3], [1.2, 1.3]], 1.1, { i: -1 }); break;
    case 'ring': r([[0, -4.6], [0, 4.6]], 1.9); { const p = []; for (let i = 0; i <= 9; i++) { const t = (i / 9) * Math.PI * 2; p.push([1.9 + Math.cos(t) * 1.7, -2.7 + Math.sin(t) * 1.7]); } r(p, 0.95, { round: 0 }); } block(0.8); break;
    case 'sguard': r([[-2.6, -4.6], [-0.4, -3], [0, 0], [0.4, 3], [2.6, 4.6]], [1.2, 1.9, 2, 1.9, 1.2]); k(-2.6, -4.7, 1.15); k(2.6, 4.7, 1.15); break;
    case 'crescent': r([[3.6, -5.2], [1.2, -3.9], [0, 0], [1.2, 3.9], [3.6, 5.2]], [0.9, 2, 2.5, 2, 0.9]); break;
    case 'block': F.plate([[a - 1.5 * q, -3 * q], [a - 1.5 * q, 3 * q], [a + 1.7 * q, 2.6 * q], [a + 1.7 * q, -2.6 * q]], T, { k: 0.6 }); break;
    case 'winged': for (const s of [-1, 1]) F.plate([[a - 0.9 * q, 0], [a - 0.7 * q, s * 3.6 * q], [a + 0.6 * q, s * 6 * q], [a + 3 * q, s * 5.4 * q], [a + 1.5 * q, s * 3 * q], [a + 1.3 * q, 0]], T, { k: 0.5 }); block(0.95); break;
    case 'wheel': r([[0, -4.6], [0, 4.6]], 1.6); k(0, -4.7, 1.6); k(0, 4.7, 1.6); block(0.9); break;
    case 'bar': r([[0, -3.2], [0, 3.2]], 2); break;
    case 'none': r([[0, -1.7], [0, 1.7]], 1.3); break;
    case 'shell': r([[0, -4.6], [0, 4.6]], 1.4); for (const s of [-1, 1]) { F.ball(a + 1.1 * q, s * 2.1 * q, 2.1 * q, T); F.line([a + 0.2 * q, s * 1.4 * q], [a + 2.6 * q, s * 2.7 * q], 0.7 * q, T, 1); } break;
    // the sabre hilts: a bow from the guard back round the knuckles (on +b, over the fist) to the pommel
    case 'dguard': r([[0, -2.6], [0, 1.6], [-0.5, 4.2], [-3.6, 4.8], [-6.4, 1.8]], [1.5, 2, 1.8, 1.5, 1.3]); break;
    case 'knuckle': r([[0, -2.6], [0, 2], [-2.8, 4.2], [-6.4, 1.6]], [1.7, 1.8, 1.4, 1.2]); break;
    case 'stirrup': r([[0, -3.4], [0, 2.4], [-1, 4.9], [-4.8, 4.9], [-6.4, 1.8]], [1.6, 2, 1.7, 1.7, 1.5]); break;
    case 'basket': F.ball(a - 2.4 * q, 3.1 * q, 3.9 * q, T, { rb: 2.4 * q, i: -1 }); r([[0, -3.4], [0.3, 2.2], [-0.8, 5], [-4.2, 5.4], [-6.6, 1.8]], [1.6, 1.9, 1.5, 1.5, 1.3]); r([[0, 3], [-2.6, 3.4], [-6, 2.2]], 1, { i: 1 }); r([[-2.2, 1.6], [-2.6, 5]], 0.9, { i: 1 }); break;
    // rapier hilts: wire bars, swept back over the hand
    case 'swept': r([[0, -5.4], [0, 5.4]], [1.4, 1.4]); r([[0.4, 1.4], [-1.6, 4.6], [-4.6, 4.9], [-6.8, 1.6]], 1.1); r([[0.6, 1.4], [2.5, 3.4], [1.3, 5.2], [-1.6, 4.6]], 1); r([[0.6, -1.4], [2.4, -3.2], [0.4, -4.2]], 1); break;
    case 'cup': r([[0, -5.8], [0, 5.8]], 1.1); F.plate([[a - 0.4 * q, -4.1 * q], [a + 1.6 * q, -3.6 * q], [a + 3 * q, -1.7 * q], [a + 3.3 * q, 0], [a + 3 * q, 1.7 * q], [a + 1.6 * q, 3.6 * q], [a - 0.4 * q, 4.1 * q]], T, { k: 1.1 }); r([[-0.2, -4.1], [-0.2, 4.1]], 1, { i: 1 }); break;
    case 'bell': F.plate([[a - 1 * q, -4.6 * q], [a + 1.4 * q, -4.1 * q], [a + 3.2 * q, -1.6 * q], [a + 3.6 * q, 0], [a + 3.2 * q, 1.6 * q], [a + 1.4 * q, 4.1 * q], [a - 1 * q, 4.6 * q]], T, { k: 1.2 }); break;
    case 'pappen': r([[0, -5.4], [0, 5.4]], 1.1); F.plate([[a - 0.2 * q, -4 * q], [a + 2 * q, -3.3 * q], [a + 3 * q, 0], [a + 2 * q, 3.3 * q], [a - 0.2 * q, 4 * q]], T, { k: 1 }); for (const s of [-1, 1]) F.dot(a + 1.4 * q, s * 1.7 * q, T, 0); break;
    case 'loop': r([[0, -5.4], [0, 5.4]], 1.3); r([[0.6, -1], [2.8, -2.2], [2.8, -4], [0.6, -4.4]], 1); r([[0.3, 1.2], [-2, 4.4], [-5.2, 4.2], [-6.8, 1.6]], 1.1); break;
  }
}
const gemOf = (p) => GEM[p.gem] || (CUR && CUR.aff && GEM[AFF_GEM[CUR.aff]]) || GEM[{ fire: 'ruby', ice: 'sapphire', storm: 'sapphire', holy: 'pearl', dark: 'jet', blood: 'ruby', wind: 'emerald', earth: 'amber' }[p.el]] || GEM.ruby;
const GLYPH = [['#.#', '.#.', '.#.'], ['##.', '#.#', '#..'], ['.#.', '###', '.#.'], ['#..', '##.', '#.#'], ['.##', '.#.', '##.']];
// runes and inlay down a blade: cut signs two pixels long that burn, a drawn line of the trim, a stone set at the root
function inlay(F, kind, from, to, q, R, G, c) {
  const at = (d) => (c ? c((d - from) / (to - from)) : 0);
  if (kind === 'runes' && q > 1.5) {   // a giant's blade: a few signs, each three by three, set square to the grid so they stay signs at any angle
    const T = E || R, end = lerp(from, to, E ? 0.7 : 0.58), N = Math.max(3, Math.min(4, Math.round((end - from) / 8))), at0 = from + 5; for (let i = 0; i < N; i++) { const d = lerp(at0, end, i / (N - 1)), g = GLYPH[(i + Math.round(to)) % GLYPH.length], x = F.h[0] + F.u[0] * d + F.n[0] * at(d), y = F.h[1] + F.u[1] * d + F.n[1] * at(d); for (let j = 0; j < 3; j++) for (let m = 0; m < 3; m++) if (g[j][m] === '#') { const X = Math.floor(x) + m - 1 + 0.5 - F.h[0], Y = Math.floor(y) + j - 1 + 0.5 - F.h[1]; F.dot(X * F.u[0] + Y * F.u[1], X * F.n[0] + Y * F.n[1], T, j ? 3 : 4); } }
  } else if (kind === 'runes') { const T = E || R, g = 4.6 * Math.max(0.8, q); let i = 0; for (let d = from + 3 * q; d < lerp(from, to, E ? 0.76 : 0.6); d += g, i++) F.line([d, at(d)], [d + (i % 3 === 1 ? 0.6 : 1.9) * q, at(d)], 1.15 * Math.max(1, q * 0.8), T, 4); }
  else if (kind === 'line') F.line([from + 1.5 * q, at(from + 1.5 * q)], [lerp(from, to, 0.6), at(lerp(from, to, 0.6))], 0.95 + diag(F.u) * 0.55, R, 3);
  else if (kind === 'gem') F.gem(from + 2 * q, at(from + 2 * q), 1.35 * q, G, R);
}

// ---------------------------------------------------------------- the types
const D = {};
const FULL = { none: 0, short: 0.4, long: 0.7, ridge: 0, twin: 0.62, back: 0.66 };
// swords, sabres, rapiers, estocs, daggers, great swords: a grip, a pommel, a guard, and a blade ground from a profile
function sword(L, w, h, u, n, k, q, o = {}) {
  const p = w.parts, M = METAL[p.metal] || METAL.steel, T = TRIM(p.trim), Wr = WRAP[p.wrap] || HERO.leather, gR = gemOf(p); let pr = o.prof || PROF[p.prof] || PROF.straight;
  const big = (p.w || o.w || 3.2) * (o.fat || 1.2), waved = pr.wave && big > 4.6;   // a broad waved blade: long slow waves as deep as it is wide, in two calm tones
  if (waved) pr = { ...pr, wave: [big * 0.2, big * 1.55 + 3.4] };
  if (ICON) o = { ...o, gs: 1, ps: 0.86, after: null }; if (ICON && w.type === 'colossal' && !waved) pr = { ...PROF.straight, tip: 0.16 };
  const gl = ICON ? 4.6 * q : (p.grip || o.grip || 4.6) * k, ga = -gl * 0.55, gb = gl * 0.45, reach = w.reach * k, from = gb + 0.4 * q, hw = Math.min(((p.w || o.w || 3.2) * q * (o.fat || 1.2)) / 2, ICON ? Math.max(1.15, (reach - from) * 0.145) : 99);
  if (waved && ICON) pr = { ...pr, wave: [0.9 / q, (reach - from) / 2.1 / Math.max(0.75, q)] };
  bench(L, h, u, n, (F) => {
    if (p.ricasso) F.blade({ from, to: from + 5 * k, lo: () => hw * 0.72, hi: () => hw * 0.72, R: M, bare: 1, shade: 0 });
    const f0 = from + (p.ricasso ? 4 * k : 0), sh = cut(pr, hw, reach - f0, q, (p.curve || 0) * k, waved ? 1 : o.wave || 1), full = ICON || waved ? 0 : pr.fullerT || FULL[p.fuller || 'none'] || 0, runes = p.inlay === 'runes' && !ICON && !waved;
    F.blade({ from: f0, to: reach, ...sh, kind: o.single ? 'single' : 'double', R: M, E, fuller: runes ? 0 : full, groove: runes ? (E ? 0.8 : 0.64) : 0, calm: waved, twin: p.fuller === 'twin', ridge: !waved && (pr.ridge || p.fuller === 'ridge'), fw: o.fw, shade: 0 });
    if (pr.lugs) for (const s of [-1, 1]) F.plate([[f0 + 2.2 * k, s * hw * 0.8], [f0 + 3.4 * k, s * (hw + 2.4 * q)], [f0 + 4.6 * k, s * (hw + 1.6 * q)], [f0 + 6 * k, s * hw * 0.8]], M, { k: 0.4 });
    if (!ICON && !waved && p.inlay && p.inlay !== 'none') inlay(F, p.inlay, f0, reach, q * (o.gs || 1), T, gR, sh.c);
    F.under(from, from + 2.2 * q, -9 * q, 9 * q, () => true, 0.01);   // the guard's shade across the root of the blade
    grip(F, ga, gb, (o.gw || 2.5) * q, Wr, T, 1.8 * q);
    pommel(F, p.pommel || 'knob', ga, q * (o.ps || 1), T, gR);
    if (!o.noGuard) guard(F, ICON && w.type === 'colossal' && p.guard === 'winged' ? 'cross' : p.guard || p.hilt || 'cross', gb + 0.2 * q, ICON ? Math.min(1.1, Math.max(q * 0.95, (hw + 2.5) / 5)) : q * (o.gs || 1), T);
    if (o.after) o.after(F, from, hw, M, T, gR);
  });
}
D.sword = (L, w, h, u, n, k, q) => sword(L, w, h, u, n, k, q);
D.greatsword = (L, w, h, u, n, k, q) => sword(L, w, h, u, n, k, q, { grip: 9, gw: 2.8, gs: 1.35, ps: 1.25, wave: 1.25, fat: 1.16 });
// colossal swords: the great sword's grammar at a giant's width, a longer grip and a heavier guard
D.colossal = (L, w, h, u, n, k, q) => sword(L, w, h, u, n, k, q, { grip: 11, gw: 3.2, gs: 2, ps: 1.7, wave: 1.9, fat: 1.08, fw: 0.24, after: (F, from, hw, M, T, G) => { for (const s of [-1, 1]) F.plate([[from + 2.6 * k, s * hw * 0.98], [from + 2.6 * k, s * hw * 0.3], [from + 6.4 * k, s * hw * 0.5], [from + 9.4 * k, s * hw * 0.98]], T, { k: 0.5 }); } });
// a gyre blade: two blades hooked back the same way round a hoop the hand goes through, so it turns like a wheel
// in the air (never a short sword: its outline is a pinwheel). The guard names how hard the blades hook; the profile, fuller,
// metal and trim are the sword grammar's own. In the hand the grip is h; in flight the hoop is the centre.
const CROOK = { winged: 1.5, crescent: 2.7, disc: 1.1, quill: 0.7, up: 2.1, ring: 1.8, cross: 1.3, sguard: 2.4 };
function gyre(L, w, h, u, n, k, q, len) {
  const p = w.parts, M = METAL[p.metal] || METAL.steel, T = TRIM(p.trim), Wr = WRAP[p.wrap] || HERO.leather, pr = PROF[p.prof] || PROF.straight, hw = (p.w || 3) * 0.62 * q, crook = CROOK[p.guard] ?? 1.6, r = (p.guard === 'disc' ? 4 : 3.4) * q, fl = { long: 0.6, twin: 0.5 }[p.fuller] || 0;
  for (const s of [1, -1]) bench(L, h, [u[0] * s, u[1] * s], [n[0] * s, n[1] * s], (F) => {
    const to = (s > 0 ? len : len * 0.76) * k, sh = cut({ ...pr, tip: Math.max(0.3, pr.tip || 0.2) }, hw, to - r, q, 0, 0.6);
    F.blade({ from: r - 0.6 * q, to, lo: sh.lo, hi: sh.hi, c: (t) => sh.c(t) - crook * k * t * t * 2.6, kind: 'single', R: M, E, fuller: fl, bevel: 0.2, shade: 0 });
  });
  bench(L, h, u, n, (F) => {
    F.rod([[0, -r + 0.6 * q], [0, r - 0.6 * q]], 2.1 * q, Wr, { tone: MATTE, i: 1, wrap: (d) => ((d / (1.6 * q)) % 1 < 0.36 ? -1 : 0) });
    const pts = []; for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI * 2; pts.push([Math.cos(a) * r, Math.sin(a) * r]); } F.rod(pts, 1.7 * q, T, { tone: POLISH });
    if (p.guard === 'winged' || p.guard === 'quill') for (const s of [-1, 1]) F.plate([[1.2 * q, s * (r - 0.4 * q)], [-2.6 * q, s * (r + 3 * q)], [-1.6 * q, s * (r - 0.4 * q)]], T, { k: 0.4 });
    if (p.guard === 'disc') for (const s of [-1, 1]) F.ball(0, s * r, 1.3 * q, T, { spark: 1 });
    F.gem(r * 0.98, 0, 1.25 * q, gemOf(p), T);
  });
}
D.glaive = (L, w, h, u, n, k, q) => gyre(L, w, h, u, n, k, q, 15);
// the sabre's kin: a spine to the back, one ground edge
const SABRE = {
  sabre: { w: (t) => 1.04 - t * 0.14, tip: 0.2, bow: 0.8 }, falchion: { w: (t) => 0.9 + t * 0.34, tip: 0.05, end: 0.3, lo: (t) => 1 + t * 0.7, hi: (t) => (t > 0.76 ? 1 - Math.pow((t - 0.76) / 0.24, 0.8) * 1.6 : 1) }, scimitar: { w: (t) => 0.86 + 0.5 * Math.sin(Math.min(1, t * 1.15) * Math.PI * 0.62), tip: 0.24, bow: 0.95 },
  cutlass: { w: () => 1.24, tip: 0.16, bow: 0.6 }, messer: { w: (t) => 1.1 + t * 0.06, tip: 0.04, end: 0.3, hi: (t) => (t > 0.8 ? 1 - ((t - 0.8) / 0.2) * 1.5 : 1) }, yataghan: { w: (t) => 1.16 - t * 0.28, tip: 0.18, bow: 0.8 }, shashka: { w: (t) => 1 - t * 0.06, tip: 0.13, bow: 0.7 },
  cleaver: { w: (t) => 1.02 + t * 0.5, tip: 0.03, end: 0.8, lo: (t) => 1 + t * 0.5 },
};
D.sabre = (L, w, h, u, n, k, q) => { const p = w.parts, curve = p.prof === 'yataghan' ? -p.curve * 0.7 : p.prof === 'scimitar' ? p.curve * 1.35 : p.prof === 'cleaver' ? 1 : p.curve; sword(L, { ...w, parts: { ...p, curve } }, h, u, n, k, q, { prof: SABRE[p.prof] || SABRE.sabre, single: true, gw: 2.5 }); };
const HAMON = { wave: (t) => 0.24 + Math.sin(t * 38) * 0.22, straight: () => 0.24, clove: (t) => (Math.floor(t * 17) % 3 === 0 ? -0.08 : 0.34), none: () => 0.62 };
D.katana = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal] || METAL.steel, T = TRIM(p.trim), Wr = WRAP[p.wrap] || HERO.leather, gl = p.grip * k, ga = -gl * 0.6, gb = gl * 0.4, hw = ({ tachi: 2.9, uchi: 2.9, 'long point': 2.8, straight: 2.8, broad: 3.6, slender: 2.5 }[p.prof] * q * 1.2) / 2, pr = PROF[p.prof] || PROF.uchi, from = gb + 1.4 * q, to = w.reach * k, g = gb + 0.6 * q;
  // the point is cut on the back's side alone: a curved edge that rises to meet the spine
  const curve = p.curve * k, tp = p.prof === 'long point' ? 0.18 : 0.09, sh = { lo: (t) => hw * Math.max(0.3, pr.w(t) * (t > 1 - tp ? Math.pow((1 - t) / tp, 0.62) * 1.7 - 0.7 : 1)), hi: (t) => hw * pr.w(t) * 0.92, c: (t) => curve * t * t };
  bench(L, h, u, n, (F) => {
    F.blade({ from, to, lo: (t) => Math.max(sh.lo(t), -sh.hi(t) + 0.8), hi: sh.hi, c: sh.c, kind: 'hamon', hamon: HAMON[p.hamon], R: M, E, shade: 0 });
    F.under(from, from + 1.4 * q, -9, 9, () => true, 0.01);
    // the grip: ray skin showing in lozenges between the crossings of the cord
    F.rod([[ga, 0], [gb, 0]], 2.7 * q, Wr, { tone: MATTE, i: 1, shade: 0 }); for (let d = ga + 1.3 * q, i = 0; d < gb - 0.6 * q; d += 2.1 * q, i++) F.line([d - 0.35 * q, (i % 2 ? 0.35 : -0.35) * q], [d + 0.35 * q, (i % 2 ? 0.35 : -0.35) * q], 0.95 * q, ARMS.ray, 3);
    F.rod([[ga - 1.7 * q, 0], [ga + 0.3 * q, 0]], 2.9 * q, T, { tone: POLISH, round: 1 }); F.rod([[gb + 0.6 * q, 0], [from + 1 * q, 0]], 2.7 * q, T, { tone: POLISH, i: 1 });   // the cap, the collar
    switch (p.tsuba) {
      case 'round': F.ball(g, 0, 1.1 * q, T, { rb: 3.7 * q, spark: 1 }); break;
      case 'square': F.plate([[g - 1 * q, -3.6 * q], [g - 1 * q, 3.6 * q], [g + 1 * q, 3.6 * q], [g + 1 * q, -3.6 * q]], T, { k: 0.5 }); break;
      case 'lobed': for (const s of [-2.9, 0, 2.9]) F.ball(g, s * q, 1.35 * q, T, { rb: 1.7 * q, spark: 1 }); break;
      case 'petal': for (const s of [-1, 1]) F.rod([[g, s * 0.8 * q], [g + 1.1 * q, s * 2.8 * q], [g - 0.6 * q, s * 4 * q]], [2 * q, 2.2 * q, 0.9 * q], T, { tone: POLISH, round: 1 }); break;
      case 'ring': F.rod([[g, -4 * q], [g, 4 * q]], 1.3 * q, T, { tone: POLISH }); for (const s of [-1, 1]) { F.ball(g, s * 3.2 * q, 1.5 * q, T, { spark: 1 }); F.dot(g, s * 3.2 * q, T, 0); } break;
      default: F.ball(g, 0, 1.3 * q, T, { rb: 2.9 * q, spark: 1 });
    }
  });
};
D.rapier = (L, w, h, u, n, k, q) => sword(L, { ...w, parts: { ...w.parts, prof: 'needle', guard: w.parts.hilt } }, h, u, n, k, q, { gw: 2.2, fat: 1.3, ps: 0.95 });
D.estoc = (L, w, h, u, n, k, q) => sword(L, w, h, u, n, k, q, { gw: 2.5, fat: 1.2 });
D.dagger = (L, w, h, u, n, k, q) => { const p = w.parts, ro = p.prof === 'rondel'; sword(L, { ...w, parts: { ...p, pommel: ro ? 'disc' : p.pommel, guard: ro ? 'disc' : p.guard, inlay: p.pommel === 'gem' ? 'none' : 'none' } }, h, u, n, k, q, { grip: 4, gw: 2.4, gs: 0.86, ps: 0.92, fat: 1.28 }); };
// knives: a slab of handle riveted to the tang, one edge
const KNIFE = {
  seax: { w: (t) => 1 + t * 0.28, tip: 0.02, end: 0.3, hi: (t) => (t > 0.56 ? 1 - Math.pow((t - 0.56) / 0.44, 0.9) * 1.75 : 1) }, clip: { w: () => 1.08, tip: 0.05, end: 0.3, hi: (t) => (t > 0.58 ? 1 - Math.pow((t - 0.58) / 0.42, 0.55) * 1.6 : 1) }, cleaver: { w: () => 1.95, tip: 0.05, end: 0.78, lo: () => 1.3, hi: () => 0.72 },
  skinner: { w: (t) => 0.9 + Math.sin(t * Math.PI) * 0.62, tip: 0.24, bow: 0.8, lo: (t) => 1 + t * 0.3 }, curved: { w: (t) => 1.12 - t * 0.2, tip: 0.3, bow: 0.8, lean: (t) => -t * t * 4.2 }, sickle: { w: (t) => 1.05 - t * 0.1, tip: 0.34, bow: 0.8, lean: (t) => -t * t * 9 + t * 2.4 }, hook: { w: (t) => 1.14 - t * 0.2, tip: 0.24, bow: 0.8, lean: (t) => (t > 0.55 ? (t - 0.55) * 9.4 : 0) },
};
D.knife = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Hd = WOOD[p.handle] || WOOD.wood, T = TRIM(p.trim), r = w.reach * k, from = 2.4 * q;
  bench(L, h, u, n, (F) => {
    if (p.prof === 'nail') {   // a coffin nail: a forged square head struck flat, a square shank that tapers all its length, a bright point
      const sh = cut({ w: (t) => 1 - t * 0.5, tip: 0.24, ridge: 1 }, 2 * q, r + 2.6 * k, q); F.blade({ from: -2.6 * k, to: r, ...sh, R: M, E, ridge: 1 }); F.plate([[-4.9 * k, -2.9 * q], [-4.9 * k, 2.9 * q], [-2.6 * k, 3.7 * q], [-2.2 * k, 0], [-2.6 * k, -3.7 * q]], T, { k: 0.6 }); return;
    }
    const pr = KNIFE[p.prof] || KNIFE.curved, pt = { drop: (t) => (t > 0.66 ? -(t - 0.66) * 2 : 0), spear: () => 0, tanto: (t) => (t > 0.84 ? -(t - 0.84) * 5 : 0) }[p.point] || (() => 0), sh = cut({ ...pr, tip: Math.max(pr.tip, p.point === 'spear' ? 0.3 : pr.tip) }, 1.95 * q, r - from, q);
    F.blade({ from, to: r, lo: sh.lo, hi: sh.hi, c: (t) => ((pr.lean ? pr.lean(t) : 0) + pt(t)) * q * 1.1, kind: 'single', R: M, E, shade: 0 });
    F.under(from, from + 1.6 * q, -5, 5, () => true, 0.01);
    F.rod([[-4 * k, -0.5 * q], [-2.4 * k, 0.1 * q], [0, 0.2 * q], [2.4 * q, 0]], [3.2 * q, 2.6 * q, 3 * q, 2.7 * q], Hd, { tone: MATTE, i: 1, round: 1, shade: 0 });
    for (let i = 0; i < p.rivets; i++) F.dot(-2.8 * k + i * 1.9 * q, 0, T, 4); if (p.bolster) F.rod([[1.6 * q, -0.1], [3 * q, -0.1]], 3.4 * q, T, { tone: POLISH });
  });
};

// ---------------------------------------------------------------- hafted arms
const BUTT = (F, kind, b0, q, T) => { if (kind === 'ring') pommel(F, 'ring', b0 + 0.4 * q, q * 0.95, T); else if (kind === 'spike') { F.rod([[b0 + 0.8 * q, 0], [b0 - 0.8 * q, 0]], 2.9 * q, T, { tone: POLISH }); F.rod([[b0 - 0.6 * q, 0], [b0 - 4.4 * q, 0]], [2 * q, 0.5], T, { tone: POLISH }); } else if (kind === 'cap') F.rod([[b0 + 0.8 * q, 0], [b0 - 1.6 * q, 0]], [2.9 * q, 3.4 * q], T, { tone: POLISH }); else F.ball(b0 - 0.6 * q, 0, 1.75 * q, T, { spark: 1 }); };
// the haft from its butt to the head: round wood with its grain, the grip bound, the metal's langets and ferrule
function haft(F, w, k, q, to, R, o = {}) {
  const p = w.parts, Wr = p.wrap && p.wrap !== 'none' ? WRAP[p.wrap] : null, b0 = (o.butt ?? -3.8) * k, T = TRIM(p.trim), dg = diag(F.u), hw = (o.w || 2.4) * q + dg * 0.6, oy = dg * 0.34, iron = R === HERO.iron;
  F.rod([[b0, oy], [to, oy]], hw, R, { tone: iron ? METALLIC : MATTE, i: iron ? 0 : 1, shade: 0, wrap: iron ? null : (d, s) => { const x = ((d % 11) + 11) % 11; return x > 2 && x < 6.5 && s > -0.35 && s < 0.25 ? -1 : 0; } });
  if (Wr) { grip(F, -2.8 * q, 3.4 * q, hw + 0.5, Wr, T, 1.7 * q); F.rod([[3.3 * q, 0], [4.3 * q, 0]], hw + 0.8, T, { tone: POLISH }); }
  if (o.wrap2) { grip(F, o.wrap2[0] * k, o.wrap2[1] * k, hw + 0.4, o.wrap2[2], T, 1.8 * q); }
  if (p.butt !== 'none' || !o.bare) BUTT(F, p.butt || 'knob', b0, q, T);
  if (p.langet) { F.rod([[to - 7 * k, 0], [to, 0]], hw + 0.5, T, { tone: POLISH }); F.dot(to - 5.4 * k, 0, T, 0); F.dot(to - 2.6 * k, 0, T, 0); }
  if (p.ferrule) F.rod([[to - 2.8 * q, 0], [to - 0.4 * q, 0]], hw + 1.1, T, { tone: POLISH });
}
// flanges stood round a shaft: each a plate in the plane of the axis, the ones that face the eye foreshortened to a rib
function flanges(F, N, c, prof, M, q) {
  // seen from the side: the near flange end on down the middle and one standing out either way, with a dark slot between
  // each and the next. The middle one runs on past the others at both ends, so the outline is stepped at every angle of
  // the swing and never a square block; each flange is one tone, the lit side's the brighter
  const lit = F.lit(0, 1, 0.4) > F.lit(0, -1, 0.4) ? 1 : -1, a0 = prof[0][0], a1 = prof[prof.length - 1][0], slot = prof[0][1];
  F.rod([[c + a0, 0], [c + a1, 0]], slot * 2, M, { tone: () => 0, shade: 0 });
  for (const s of [-lit, lit]) F.plate(prof.map(([a, r]) => [c + a, s * r]), M, { tone: () => (s === lit ? 3 : 2), bev: 0.01, shade: 0 });
  F.rod([[c + a0 - 0.8, 0], [c + a1 + 1, 0]], 2.1 * q, M, { tone: (v, k) => (k[1] * lit > -0.2 ? 4 : 2), shade: 0 });
}
const spikeAt = (F, a, b, da, db, len, w, R, i = 0) => F.rod([[a, b], [a + da * len, b + db * len]], [w, 0.5], R, { tone: POLISH, i });
D.mace = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.haft], T = TRIM(p.trim), hd = w.head * k, s = p.size * q * 1.12;
  bench(L, h, u, n, (F) => {
    haft(F, w, k, q, hd - s * 0.6, Wd); F.rod([[hd - s * 1.9, 0], [hd - s * 1.2, 0]], 3.2 * q, T, { tone: POLISH });
    switch (p.head) {
      case 'flange': { const R = 1.62 * s, nt = R - 1.15; flanges(F, p.flanges, hd, [[-1.15 * s, 0.7 * s], [-1.2 * s, R * 0.9], [-0.42 * s, R], [-0.3 * s, nt], [0.12 * s, nt], [0.24 * s, R], [1.05 * s, R * 0.94], [1.1 * s, 0.7 * s]], M, q); F.ball(hd + s * 1.1 + 1.6 * q, 0, 1.15 * q, T, { spark: 1 }); } break;
      case 'crown': flanges(F, p.flanges, hd, [[-1.15 * s, 0.7 * s], [-1.1 * s, 1.35 * s], [1.5 * s, 1.8 * s], [0.8 * s, 0.7 * s]], M, q); break;
      case 'knobbed': F.ball(hd, 0, 1.25 * s, M, { rb: 1.2 * s }); for (let i = 0; i < 7; i++) { const a = (i / 7) * Math.PI * 2 + 0.3; F.ball(hd + Math.cos(a) * s * 1.2, Math.sin(a) * s * 1.2, 0.58 * s, M, { spark: 1 }); } F.ball(hd, 0, 0.6 * s, M, { spark: 1 }); break;
      case 'ribbed': F.ball(hd, 0, 1.6 * s, M, { rb: 1.45 * s }); for (const o of [-0.78, -0.28, 0.28, 0.78]) F.rod([[hd - s * 1.5, o * s * 0.5], [hd, o * s * 1.4], [hd + s * 1.5, o * s * 0.5]], 0.9 * q, M, { i: 0, tone: POLISH, shade: 0.9 }); F.ball(hd + s * 1.7, 0, 0.5 * s, T); break;
      case 'pear': F.rod([[hd - s * 1.7, 0], [hd - s * 0.2, 0], [hd + s * 0.5, 0]], [1.2 * s, 2.3 * s, 2.9 * s], M, { round: 1, tone: POLISH }); F.rod([[hd - s * 0.9, 0], [hd - s * 0.6, 0]], 2.2 * s, T, { tone: POLISH }); F.ball(hd + s * 1.9, 0, 0.42 * s, T); break;
      case 'clapper': F.rod([[hd - s * 2.4, 0], [hd - s * 1.2, 0], [hd - s * 0.2, 0], [hd + s * 0.5, 0]], [s, 0.85 * s, 1.9 * s, 2.8 * s], M, { round: 1, tone: POLISH }); F.ball(hd + s * 2.1, 0, s * 0.6, M, { spark: 1 }); F.rod([[hd - s * 2.7, 0], [hd - s * 2, 0]], s * 1.5, T, { tone: POLISH }); break;
      case 'cage': F.gem(hd, 0, 1 * s, gemOf(p)); for (const o of [-1.55, -0.55, 0.55, 1.55]) F.rod([[hd - s * 1.7, 0], [hd - s * 0.7, o * s * 0.86], [hd + s * 0.7, o * s * 0.86], [hd + s * 1.7, 0]], 1.15 * q, M, { tone: POLISH }); F.ball(hd + s * 1.8, 0, 0.5 * s, T); break;
      case 'studded': F.ball(hd, 0, 1.5 * s, M); for (const [a, b] of [[-0.8, -0.55], [-0.8, 0.55], [0, -1.05], [0, 0], [0, 1.05], [0.8, -0.55], [0.8, 0.55]]) F.ball(hd + a * s, b * s, 0.3 * s, T, { i: 1, shade: 0.8 }); break;
      case 'disc': F.rod([[hd - s * 1.4, 0], [hd + s * 1.3, 0]], 1.2 * s, M, { i: -1 }); for (const [o, r] of [[-1, 1.3], [-0.1, 1.75], [0.8, 1.3]]) F.ball(hd + o * s, 0, 0.44 * s, M, { rb: r * s, spark: 1 }); F.ball(hd + s * 1.6, 0, 0.45 * s, T); break;
      case 'bulb': F.ball(hd, 0, 1.7 * s, M, { rb: 1.45 * s, spark: 1 }); F.rod([[hd - s * 0.1, -1.45 * s], [hd - s * 0.1, 1.45 * s]], 0.9 * q, T, { tone: POLISH }); F.ball(hd + s * 1.8, 0, 0.4 * s, T); break;
    }
  });
};
D.morningstar = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.haft], T = TRIM(p.trim), hd = w.head * k, s = p.size * q * 0.9, shape = { ball: [1, 1], long: [1.55, 0.85], short: [0.85, 1.2], cluster: [1.1, 1.1], drum: [1.05, 1.15], egg: [1.35, 1] }[p.head], ra = s * shape[0], rbb = s * shape[1];
  bench(L, h, u, n, (F) => {
    if (p.chain) {   // a flail: a short handle, a chain of links (turned flat and edge-on by turns) that sags a little, and the head on its end
      const hl = hd * 0.44, sag = 1.6 * q; haft(F, w, k, q, hl, Wd); F.rod([[hl - 2 * q, 0], [hl + 0.6, 0]], 3.4 * q, T, { tone: POLISH }); const N = Math.max(3, Math.round((hd - s - hl) / (2.6 * q)));
      for (let i = 0; i < N; i++) { const t = (i + 0.5) / N, a = hl + (hd - s * 0.8 - hl) * t, b = Math.sin(t * Math.PI) * sag; if (i & 1) F.rod([[a - 1.5 * q, b], [a + 1.5 * q, b]], 1.2 * q, T, { tone: POLISH }); else { F.ball(a, b, 1.7 * q, T, { rb: 1.4 * q, spark: 1 }); F.dot(a, b, INK_R, 0); } }
    } else { haft(F, w, k, q, hd - s * 0.5, Wd); F.rod([[hd - ra - 2.4 * q, 0], [hd - ra * 0.8, 0]], 3.2 * q, T, { tone: POLISH }); }
    const ring = [], N = clamp(p.spikes, 6, 8); for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2 + (N & 1 ? 0 : Math.PI / N); ring.push([Math.cos(a), Math.sin(a)]); }
    for (const [x, y] of ring) spikeAt(F, hd + x * ra * 0.8, y * rbb * 0.8, x, y, s * 0.2 + 3.4 * q, 2.5 * q, M, 1);
    if (p.head === 'cluster') { for (const [a, b] of [[-0.45, -0.6], [-0.45, 0.6], [0.55, 0]]) F.ball(hd + a * s, b * s, s * 0.86, M, { spark: 1 }); }
    else if (p.head === 'drum') { F.rod([[hd - ra, 0], [hd + ra, 0]], rbb * 2, M); for (const e of [-0.86, 0.86]) F.rod([[hd + e * ra - 0.5 * q, 0], [hd + e * ra + 0.5 * q, 0]], rbb * 2.15, T, { tone: POLISH }); }
    else F.ball(hd, 0, ra, M, { rb: rbb, spark: 1 });
    if (p.band) F.rod([[hd - 0.5 * q, 0], [hd + 0.5 * q, 0]], rbb * 2.05, T, { tone: POLISH });
    if (N & 1) return; spikeAt(F, hd + ra * 0.8, 0, 1, 0, s * 0.2 + 3.8 * q, 2.6 * q, M, 1);
  });
};
// a socket of the head's own metal that straddles the haft, rimmed in the trim, with the wedge showing at its top
function eye(F, c, half, wd, M, T, q) { F.plate([[c - half, -wd / 2], [c - half, wd / 2], [c + half, wd / 2], [c + half, -wd / 2]], M, { k: 0.9, shade: 0.6 }); F.rod([[c - half - 1.5 * q, 0], [c - half + 0.2, 0]], wd * 0.96, T, { tone: POLISH }); F.rod([[c + half - 0.3, 0], [c + half + 0.9 * q, 0]], wd * 0.84, T, { tone: POLISH }); }
D.hammer = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], Wd = WOOD[p.haft], T = TRIM(p.trim), c = w.head * k;
  const [fl, fh] = { square: [5.6, 5.4], round: [5.4, 5.6], fluted: [5.8, 5], mallet: [7, 6.6], crown: [5.7, 5.8], pronged: [5.9, 6] }[p.face].map((v) => v * q * 1.12);
  bench(L, h, u, n, (F) => {
    haft(F, w, k, q, c + 1.4 * q, Wd);
    const A = (a, b) => [c + a, b], g = q, back = { spike: () => F.plate([A(-2.1 * g, 0.6 * g), A(2.1 * g, 0.6 * g), A(1.5 * g, 2.6 * g), A(0, 6.6 * g), A(-1.5 * g, 2.6 * g)], M, { k: 0.5 }), beak: () => F.rod([A(0, 0), A(0.4 * g, 3.6 * g), A(-2.8 * g, 7 * g)], [3.2 * g, 2.7 * g, 0.5], M), hook: () => F.rod([A(0, 0), A(0.2 * g, 4 * g), A(-3.4 * g, 5.4 * g)], [2.8 * g, 2.2 * g, 0.5], M),
      flat: () => F.plate([A(-2 * g, 1 * g), A(-2.4 * g, 4.2 * g), A(2.4 * g, 4.2 * g), A(2 * g, 1 * g)], M, { k: 0.4 }), claw: () => F.plate([A(-2 * g, 0.6 * g), A(2 * g, 0.6 * g), A(1.5 * g, 3.2 * g), A(-0.6 * g, 6.2 * g), A(-2.2 * g, 6.4 * g), A(-1.7 * g, 3.2 * g)], M, { k: 0.5 }) }[p.back]; back();
    if (p.top === 'short') spikeAt(F, c + 2.2 * g, 0, 1, 0, 3 * g, 2.2 * g, M, 1); if (p.top === 'long') spikeAt(F, c + 2.2 * g, 0, 1, 0, (p.face === 'crown' || p.face === 'pronged' ? 3 : 5.4) * g, 2.3 * g, M, 1);
    const f = -fl, H = fh / 2, neck = H * 0.68;
    if (p.face === 'round') { F.rod([A(0, 0), A(0, f * 0.62)], [neck * 2, neck * 2], M); F.rod([A(0, f * 0.55), A(0, f)], [H * 2, H * 2.1], M, { tone: POLISH }); F.ball(c, f, H * 0.98, M, { rb: 1.2 * g }); }
    else if (p.face === 'mallet') { F.plate([A(-H, 0.8 * g), A(H, 0.8 * g), A(H * 1.05, f), A(-H * 1.05, f)], M, { k: 0.5, bev: 1.3 * g }); for (const e of [0.16, 0.8]) F.rod([A(-H * 1.06, f * e), A(H * 1.06, f * e)], 1.2 * g, T, { tone: POLISH }); }
    else if (p.face === 'crown' || p.face === 'pronged') {   // one heavy block, notched once across the face
      const nt = 1.3 * g, nw = 0.55 * g; F.plate([A(-H, 0.4 * g), A(H, 0.4 * g), A(H, f - nt * 0.5), A(-H, f - nt * 0.5)], M, { k: 0.5, bev: 1.2 * g }); for (const o of [-1, 1]) F.plate([A(o * H, f), A(o * H * (p.face === 'crown' ? 1.05 : 1), f - nt), A(o * nw, f - nt), A(o * nw, f)], M, { k: 0.3, bev: 0.7 * g, shade: 0 }); }
    else { F.plate([A(-neck, 0.6 * g), A(neck, 0.6 * g), A(neck, f * 0.5), A(H, f * 0.68), A(H, f), A(-H, f), A(-H, f * 0.68), A(-neck, f * 0.5)], M, { k: 0.45, bev: 1.1 * g });
      F.line(A(-H * 0.9, f * 0.72), A(H * 0.9, f * 0.72), 0.8, M, 1);
      if (p.face === 'fluted') for (const o of [-0.5, 0, 0.5]) F.line(A(H * o, f * 0.8), A(H * o, f), 0.8, M, 0);
    }
    eye(F, c, 2.5 * q, 4 * q, M, T, q);
  });
};

// axe bits, on -b (the striking side) from the head's centre, in units of its size. A point is [a, b]; an arc runs from the
// last point to its own, bulging `by` out to -b, and is ground keen.
const arc = (a, b, by) => ({ a, b, by });
const BITS = {
  bearded: [[1.7, 0.4], [1.9, -2], [4, -5], arc(-4.8, -5.6, 1.1), [-3.4, -3.4], [-1.9, -2.4], [-1.7, 0.4]], crescent: [[1.5, 0.4], [1.7, -1.8], [4.9, -4.2], arc(-4.9, -4.2, 2.8), [-1.7, -1.8], [-1.5, 0.4]],
  broad: [[1.8, 0.4], [2, -1.6], [4.3, -5], arc(-4.3, -5, 1.2), [-2, -1.6], [-1.8, 0.4]], hatchet: [[1.7, 0.4], [1.9, -1.8], [3.2, -4.8], arc(-3.6, -5.2, 0.8), [-2, -2.2], [-1.7, 0.4]], tomahawk: [[1.3, 0.4], [1.3, -2.8], [2.8, -5.6], arc(-2.8, -5.8, 0.7), [-1.4, -2.8], [-1.3, 0.4]],
  double: [[1.6, 0.4], [1.8, -1.6], [4.1, -4.4], arc(-4.1, -4.4, 1.5), [-1.8, -1.6], [-1.6, 0.4]], cleaver: [[1.6, 0.4], [3.4, -0.8], [3.8, -5.3], arc(-3, -5.6, 0.4), [-2.6, -1.8], [-1.6, 0.4]], spiked: [[1.6, 0.4], [1.8, -1.8], [3.4, -4.6], arc(-3.4, -4.6, 1), [-1.8, -1.8], [-1.6, 0.4]],
  fan: [[1.2, 0.4], [1.3, -1.9], [5.4, -4.6], arc(-5.4, -4.6, 2.1), [-1.3, -1.9], [-1.2, 0.4]], hooked: [[1.6, 0.4], [1.9, -1.9], [3.8, -4.7], arc(-2.4, -5.6, 0.9), [-5.4, -4.6], [-4.4, -3.4], [-2.6, -3], [-1.6, 0.4]],
  dane: [[1.6, 0.4], [1.5, -2.4], [5.7, -6.4], arc(-4.9, -7.2, 1.3), [-2.2, -2.8], [-1.6, 0.4]], bardiche: [[1.6, 0.4], [2.8, -1.6], [8.6, -2.2], arc(-6.8, -3, 2.8), [-4, -1.6], [-1.6, 0.4]],
  headsman: [[1.7, 0.4], [2.4, -1.2], [3.6, -7.2], arc(-4.2, -7.4, 0.7), [-3, -2.6], [-1.7, 0.4]], moon: [[1.5, 0.4], [2.6, -1.6], [5.6, -3.2], [6, -7.4], arc(-6, -7.4, -2.1), [-5.6, -3.2], [-2.6, -1.6], [-1.5, 0.4]],
};
function bitOf(kind, c, S, side = 1) {
  const pts = [], edge = []; for (const s of BITS[kind]) { if (Array.isArray(s)) { pts.push([c + s[0] * S, s[1] * S * side]); continue; }
    const [a0, b0] = pts[pts.length - 1], a1 = c + s.a * S, b1 = s.b * S * side; for (let i = 1; i <= 6; i++) { const t = i / 6; edge.push(pts.length - 1); pts.push([lerp(a0, a1, t), lerp(b0, b1, t) - Math.sin(t * Math.PI) * s.by * S * side]); } }
  return { pts, edge };
}
function axeHead(F, kind, c, S, M, q, o = {}) {
  const put = (side, s) => { const b = bitOf(kind, c, s, side), B = b.pts, thin = s * 1; let bm = 0; for (const p of B) bm = Math.max(bm, Math.abs(p[1]));
    F.plate(B, M, { edge: b.edge, keen: Math.max(1.7, 1.15 * thin), ER: E || null, k: 0.55, bev: 1.1, shade: side > 0 ? 0 : 0.8,
      mark: o.hole && side > 0 === false ? (a, y) => { const da = a - c, d = Math.hypot(da, y + bm * 0.56); return d < 0.62 * s ? -1 : d < 0.62 * s + 0.8 ? 1 : null; } : null });
    // a line cut along the cheek, following the edge
    if (!o.hole && s > 1.15) { const e = b.edge.map((i) => B[i]).concat([B[b.edge[b.edge.length - 1] + 1]]), ins = e.slice(1, -1).map(([a, y]) => [c + (a - c) * 0.72, y - Math.sign(y) * (2.6 * s * 0.62 + 1.4)]); for (let i = 0; i + 1 < ins.length; i++) F.line(ins[i], ins[i + 1], 0.85, M, 1); } };
  if (kind === 'double') put(-1, S * 0.94); if (kind === 'spiked') F.rod([[c, 0.6], [c + 0.3 * S, 3 * S], [c - 0.6 * S, 5.6 * S]], [2.9 * S, 2 * S, 0.5], M);
  else if (kind !== 'double' && kind !== 'moon') F.plate([[c - 1.3 * S, 0.4], [c - 1.1 * S, 2 * S], [c + 1.1 * S, 2 * S], [c + 1.3 * S, 0.4]], M, { k: 0.5 });   // the poll behind the haft
  put(1, S);
}
D.axe = (L, w, h, u, n, k, q) => { const p = w.parts, M = METAL[p.metal], T = TRIM(p.trim), c = w.head * k, S = p.size * q * 1.55; bench(L, h, u, n, (F) => { haft(F, w, k, q, c + 1.9 * S + 1.6 * q, WOOD[p.haft]); axeHead(F, p.head, c, S, M, q, { hole: p.hole }); eye(F, c, 1.75 * S, 3.7 * q, M, T, q); }); };
D.greataxe = (L, w, h, u, n, k, q) => { const p = w.parts, M = METAL[p.metal], T = TRIM(p.trim), c = (w.reach - 6) * k, S = p.size * q * 1.75; bench(L, h, u, n, (F) => { haft(F, w, k, q, c + 1.8 * S + 2 * q, WOOD[p.haft], { butt: -8, w: 2.7 }); if (p.head !== 'bardiche') spikeAt(F, c + 1.8 * S + q, 0, 1, 0, 4.6 * q, 2.6 * q, M, 1); axeHead(F, p.head, c, S, M, q, { hole: p.hole }); eye(F, c, 1.8 * S, 4.2 * q, M, T, q); }); };
D.greathammer = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], T = TRIM(p.trim), c = (w.reach - 5) * k, s = (0.55 + p.size * 0.45) * q * 2, [ln, ht, bk] = { maul: [5, 4.4, 5], block: [6, 5.4, 6], round: [5.6, 5, 5.6], spiked: [5, 4.4, 5], mallet: [6.6, 6, 6.6], bell: [4, 6.6, 4], anvil: [7, 3.6, 4.4] }[p.head], f = -ln * s * 0.57, b = bk * s * 0.57, H = (ht * s) / 2;
  bench(L, h, u, n, (F) => {
    haft(F, w, k, q, c + H + 1.4 * q, WOOD[p.haft], { butt: -8, w: 2.8 }); F.ball(c + H + 1.2 * q, 0, 1.6 * q, T, { spark: 1 });
    const A = (a, y) => [c + a, y];
    if (p.head === 'round') { F.rod([A(0, b), A(0, f)], H * 2, M); for (const e of [f, b]) F.rod([A(0, e * 0.72), A(0, e * 1.02)], H * 2.24, M, { tone: POLISH }); F.ball(c, f * 1.02, H * 1.1, M, { rb: 1.4 * q }); }
    else if (p.head === 'bell') { F.plate([A(-H * 0.52, b), A(H * 0.52, b), A(H * 0.6, b * 0.1), A(H * 0.95, f * 0.7), A(H, f), A(-H, f), A(-H * 0.95, f * 0.7), A(-H * 0.6, b * 0.1)], M, { k: 1, bev: 1.2 * q }); F.rod([A(-H * 0.98, f * 0.82), A(H * 0.98, f * 0.82)], 1.3 * q, T, { tone: POLISH }); }
    else if (p.head === 'anvil') { F.plate([A(-H, f * 0.55), A(-H * 0.8, f), A(H * 0.9, f), A(H, f * 0.6), A(H * 0.95, b * 0.5), A(H * 0.3, b * 1.5), A(-H * 0.4, b * 0.9), A(-H, b * 0.3)], M, { k: 0.5, bev: 1.3 * q }); F.line(A(H * 0.45, f * 0.9), A(H * 0.45, b * 0.8), 0.9, M, 1); }
    else { const c1 = p.head === 'mallet' ? 1 : 0.86; F.plate([A(-H * c1, b), A(H * c1, b), A(H, b * 0.7), A(H, f * 0.7), A(H * c1, f), A(-H * c1, f), A(-H, f * 0.7), A(-H, b * 0.7)], M, { k: 0.45, bev: 1.4 * q });
      for (const e of [f, b]) F.line(A(-H * 0.96, e * 0.72), A(H * 0.96, e * 0.72), 0.9, M, 1);
      if (p.head === 'block') F.plate([A(-H * 0.45, f * 0.4), A(0, f * 0.62), A(H * 0.45, f * 0.4), A(0, f * 0.18)], T, { k: 0.4 });
      if (p.head === 'spiked') for (const [e, d] of [[f, -1], [b, 1]]) for (const o of [-0.55, 0.55]) F.rod([A(o * H, e * 0.94), A(o * H, e + d * 3.2 * q)], [2.3 * q, 0.5], M, { tone: POLISH, i: 1 });
      if (p.head === 'maul') for (const o of [-0.5, 0, 0.5]) F.line(A(o * H * 1.4, f * 0.8), A(o * H * 1.4, f * 0.98), 0.8, M, 0); }
    for (let i = 0; i < p.bands; i++) { const o = (i ? -1 : 1) * 0.42 * (i ? f : b) * (i ? -1 : 1); F.rod([A(-H * 1.06, o), A(H * 1.06, o)], 1.7 * q, T, { tone: POLISH }); F.dot(c, o, T, 0); }
    F.rod([A(-H - 2 * q, 0), A(-H + 0.4 * q, 0)], 4 * q, T, { tone: POLISH });
  });
};

// ---------------------------------------------------------------- pole arms: the head sits at the end of a long shaft
// a tassel hangs straight down, whatever way the shaft lies: a knot and three tails of dyed cord
function tassel(L, c, R, q) { if (!R) return; const x = Math.floor(c[0]), y = Math.floor(c[1]); for (let i = 0; i < 6; i++) for (let j = -1; j <= 1; j++) { if (i === 0 && j) continue; if (i > 3 && (j + i) % 2) continue; L.px(x + j, y + i, R[i < 2 ? (j > 0 ? 4 : 3) : j > 0 ? 3 : j < 0 ? 1 : 2]); } }
D.spear = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], T = TRIM(p.trim), r = w.reach * k, hl = { leaf: 13, lugged: 12, partisan: 14, trident: 11, boar: 13, ranseur: 12, pike: 10, fork: 10, flame: 14 }[p.head] * Math.min(1, k * 1.4), b = r - hl;
  bench(L, h, u, n, (F) => {
    haft(F, w, k, q, b + 0.8, WOOD[p.shaft], { butt: -10, w: 2.4, wrap2: [w.reach * 0.32, w.reach * 0.32 + 5, HERO.leather] });
    const bl = (from, to, hw, pr, o = {}) => { const sh = cut(pr, hw * q, to - from, q, 0, o.wave || 1), c = o.off ? (t) => o.off(t) * q : sh.c; F.blade({ from, to, lo: sh.lo, hi: sh.hi, c, R: M, E, ridge: o.ridge ?? 1, fuller: o.fuller || 0, gleam: 0.36, shade: 0 }); };
    const pike = { w: (t) => 1 - t * 0.3, tip: 0.5, bow: 1 };
    switch (p.head) {
      case 'leaf': bl(b, r, 2.9, { w: (t) => 0.42 + 0.84 * Math.sin(Math.PI * Math.pow(t, 0.62)), tip: 0.4, bow: 0.9 }); break;
      case 'pike': bl(b, r, 1.7, pike); break;
      case 'lugged': bl(b, r, 2.3, { w: (t) => 1.1 - t * 0.35, tip: 0.36 }); for (const s of [-1, 1]) F.rod([[b - 0.6, 0], [b, s * 2.6 * q], [b + 1.6 * q, s * 4.4 * q]], [2 * q, 1.7 * q, 0.7], M, { tone: POLISH }); break;
      case 'partisan': for (const s of [-1, 1]) F.plate([[b - 0.6 * q, 0], [b + 0.4 * q, s * 3 * q], [b + 4.6 * q, s * 5 * q], [b + 3.4 * q, s * 2.2 * q], [b + 3.4 * q, 0]], M, { k: 0.4, edge: [1], keen: 1.2, ER: E }); bl(b, r, 2.4, { w: (t) => 1.1 - t * 0.35, tip: 0.36 }); break;
      case 'trident': F.rod([[b + 2.6 * q, -3.6 * q], [b + 0.6 * q, -2.6 * q], [b, 0], [b + 0.6 * q, 2.6 * q], [b + 2.6 * q, 3.6 * q]], 1.9 * q, M, { tone: POLISH }); bl(b, r, 1.35, pike); for (const s of [-1, 1]) bl(b + 1.6 * q, b + hl * 0.84, 1.15, pike, { off: () => s * 3.6 }); break;
      case 'boar': bl(b, r, 2.8, { w: (t) => 0.6 + 0.62 * Math.sin(Math.PI * Math.pow(t, 0.8)), tip: 0.38 }); F.rod([[b - 1.6 * q, -4.4 * q], [b - 1.2 * q, 0], [b - 1.6 * q, 4.4 * q]], [1.4 * q, 2 * q, 1.4 * q], T, { round: 1, tone: POLISH }); break;
      case 'ranseur': for (const s of [-1, 1]) F.rod([[b, 0], [b + 1 * q, s * 3 * q], [b + 3 * q, s * 4.8 * q], [b + 6.4 * q, s * 5 * q]], [1.9 * q, 1.9 * q, 1.6 * q, 0.5], M, { tone: POLISH, i: 1 }); bl(b, r, 1.5, pike); break;
      case 'fork': F.rod([[b + 2.4 * q, -2.7 * q], [b + 0.4 * q, -1.7 * q], [b, 0], [b + 0.4 * q, 1.7 * q], [b + 2.4 * q, 2.7 * q]], 1.9 * q, M, { tone: POLISH }); for (const s of [-1, 1]) bl(b + 1.4 * q, r, 1.25, pike, { off: (t) => s * (2.7 - t * 0.7) }); break;
      case 'flame': bl(b, r, 2.4, { w: (t) => 1.16 - t * 0.4, tip: 0.26, wave: [1, 5.6] }, { ridge: 0 }); break;
    }
    F.rod([[b - 3 * q, 0], [b + 0.6 * q, 0]], [3.2 * q, 2.6 * q], T, { tone: POLISH }); F.line([b - 1.8 * q, -2 * q], [b - 1.8 * q, 2 * q], 0.7, T, 1);
  });
  if (p.tassel && p.tassel !== 'none') tassel(L, P(h, u, n, b - 3.4 * q), DYE[p.tassel], q);
};
D.halberd = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], T = TRIM(p.trim), r = w.reach * k, m = Math.min(1, k * 1.4), c = r - 8 * m, S = q * 1.5;
  bench(L, h, u, n, (F) => {
    haft(F, w, k, q, r - 6 * m, WOOD[p.shaft], { butt: -10, w: 2.4, wrap2: [w.reach * 0.3, w.reach * 0.3 + 5, HERO.leather] });
    const tip = (len, hw) => { const sh = cut({ w: (t) => 1 - t * 0.3, tip: 0.5, bow: 1 }, hw * q, len, q); F.blade({ from: r - len * m, to: r, ...sh, R: M, E, ridge: 1, shade: 0 }); }, B = (pts, w0 = 2.4) => F.rod(pts.map(([a, b]) => [c + a * S, b * S]), pts.map((_, i) => (i === pts.length - 1 ? 0.5 : w0 * q)), M, {}), one = (from, hw, pr, lean) => { const sh = cut(pr, hw * q, r - from, q); F.blade({ from, to: r, lo: sh.lo, hi: sh.hi, c: lean, kind: 'single', R: M, E, shade: 0 }); };
    switch (p.head) {
      case 'halberd': tip(9, 1.5); B([[0, 0.4], [0.5, 3.4], [-2, 5.6]]); axeHead(F, 'broad', c, S, M, q); break;
      case 'glaive': B([[-1, 0.4], [-0.2, 2.4], [1.4, 3.6]], 1.9); one(r - 15 * m, 2.5, { w: (t) => 0.8 + 0.5 * Math.sin(Math.min(1, t * 1.2) * Math.PI * 0.6), tip: 0.26, bow: 0.8 }, (t) => -t * t * 2.6 * q + 0.4 * q); break;
      case 'bill': B([[-2, 0.4], [-1.4, 4.6]], 2); one(r - 13 * m, 2.4, { w: (t) => 1.1 - t * 0.1, tip: 0.24, bow: 0.8 }, (t) => (t > 0.55 ? -(t - 0.55) * 11 * q : 0)); break;
      case 'voulge': tip(7, 1.3); axeHead(F, 'cleaver', c, S * 1.25, M, q); break;
      case 'guisarme': tip(10, 1.4); B([[-1.4, 0.4], [0.6, 3.6], [3.4, 3.8], [3.2, 1.6]], 1.9); axeHead(F, 'hatchet', c, S * 0.95, M, q); break;
      case 'poleaxe': tip(8, 1.4); axeHead(F, 'hatchet', c, S * 1.12, M, q); F.plate([[c - 1.7 * S, 1.4 * S], [c - 2 * S, 4 * S], [c + 2 * S, 4 * S], [c + 1.7 * S, 1.4 * S]], M, { k: 0.4 }); F.line([c - 1.8 * S, 3 * S], [c + 1.8 * S, 3 * S], 0.8, M, 1); break;
      case 'scythe': { const pts = [[c + 1.6 * S, 0.8 * S], [c + 3.4 * S, -2.4 * S], [c + 3.2 * S, -6 * S], [c + 1.4 * S, -9.2 * S], [c - 2.8 * S, -12 * S], [c - 0.4 * S, -8 * S], [c + 0.6 * S, -5 * S], [c + 0.5 * S, -2.2 * S], [c - 1 * S, 0.8 * S]]; F.plate(pts, M, { edge: [4, 5, 6], keen: 1.8, ER: E, k: 0.2, bev: 1 }); break; }
      case 'bec': tip(7, 1.3); B([[0, 0.4], [0.7, 3.4], [-1.8, 6.4]], 2.8); F.plate([[c - 1.3 * S, 0.2], [c - 1.2 * S, -2.4 * S], [c - 2 * S, -2.9 * S], [c - 2 * S, -4.2 * S], [c + 2 * S, -4.2 * S], [c + 2 * S, -2.9 * S], [c + 1.2 * S, -2.4 * S], [c + 1.3 * S, 0.2]], M, { k: 0.4 }); break;
    }
    F.rod([[c - 3 * q, 0], [c + 1.6 * q, 0]], 3.3 * q, T, { tone: POLISH }); F.dot(c - 0.6 * q, 0, T, 0);
  });
  if (p.tassel && p.tassel !== 'none') tassel(L, P(h, u, n, c - 3.6 * q), DYE[p.tassel], q);
};
// a rod: a staff with a worked head that holds a stone
D.rod = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], T = TRIM(p.trim), g = GEM[p.gem], hd = w.head * k, s = p.size * q * 1.1;
  bench(L, h, u, n, (F) => {
    haft(F, w, k, q, hd - 1.6 * s, WOOD[p.haft], { w: 2.2 });
    const C = (a, b) => [hd + a * s, b * s], r = (pts, wd, o = {}) => F.rod(pts.map(([a, b]) => C(a, b)), Array.isArray(wd) ? wd.map((v) => v * q) : wd * q, M, { tone: POLISH, round: 1, ...o }), stone = (a, b, z, T0 = null) => F.gem(hd + a * s, b * s, z * s, g, T0);
    F.rod([C(-3.2, 0), C(-1.5, 0)], [2.7 * q, 3.4 * q], T, { tone: POLISH });
    if (p.wings) for (const o of [-1, 1]) { F.plate([C(-2, o * 0.5), C(-0.4, o * 2.6), C(-0.6, o * 4.6), C(-1.8, o * 3.6), C(-2.8, o * 4), C(-3, o * 1.6)], T, { k: 0.4 }); F.line(C(-1.6, o * 1.4), C(-1.2, o * 3.4), 0.7, T, 1); }
    switch (p.head) {
      case 'orb': for (const o of [-1, 1]) r([[-1.6, 0], [-0.4, o * 2.1], [1.4, o * 2.5], [2.9, o * 1.5]], [2, 1.5, 1.3, 0.6]); stone(1, 0, 2.05); break;
      case 'cage': stone(1, 0, 1.4); for (const o of [-2.3, -0.75, 0.75, 2.3]) r([[-1.6, 0], [-0.1, o], [2, o], [3.6, 0]], 1); F.ball(hd + 3.9 * s, 0, 0.7 * s, T); break;
      case 'crescent': r([[3.4, -2.9], [1.2, -3], [-0.6, -1.8], [-1.2, 0], [-0.6, 1.8], [1.2, 3], [3.4, 2.9]], [0.6, 1.6, 2.1, 2.4, 2.1, 1.6, 0.6]); stone(1.1, 0, 1.45, T); break;
      case 'star': for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, ln = i % 2 ? 2.4 : 4; spikeAt(F, hd + 1 * s, 0, Math.cos(a), Math.sin(a), ln * s, 2 * q, M, 1); } stone(1, 0, 1.35, T); break;
      case 'eye': F.plate([C(-1.4, 0), C(0, -2.3), C(1.2, -2.7), C(2.5, -2.2), C(4, 0), C(2.5, 2.2), C(1.2, 2.7), C(0, 2.3)], M, { k: 0.7 }); stone(1.2, 0, 1.4, ARMS.ivory); F.line(C(0.4, 0), C(2, 0), 0.9, GEM.jet, 0); break;
      case 'flame': F.plate([C(-1.4, -1), C(0, -2.3), C(1.6, -1.7), C(2.6, -2.5), C(3.2, -1), C(5, -0.2), C(3.4, 0.7), C(3, 2.2), C(1.5, 1.7), C(0.2, 2.3), C(-1.4, 1)], M, { k: 0.7 }); stone(0.8, 0, 1.3, T); break;
      case 'antler': for (const o of [-1, 1]) { r([[-1.4, 0], [0.6, o * 2.2], [2.6, o * 2.7], [4.6, o * 2]], [1.9, 1.5, 1.3, 0.6]); r([[0.8, o * 2.3], [1.4, o * 4.2]], [1.2, 0.5]); r([[2.5, o * 2.7], [3.6, o * 4.3]], [1.1, 0.5]); } stone(1, 0, 1.25, T); break;
      case 'bell': F.plate([C(-1.2, -0.8), C(0.4, -1.5), C(1.9, -1.9), C(2.8, -2.8), C(2.8, 2.8), C(1.9, 1.9), C(0.4, 1.5), C(-1.2, 0.8)], M, { k: 1.1 }); F.line(C(2, -2.1), C(2, 2.1), 0.9, M, 1); stone(3.3, 0, 1.1, T); break;
      case 'crook': r([[-1.6, 0], [1.6, 0], [3.5, -1], [4, -2.8], [2.8, -4.3], [1, -4], [0.6, -2.6]], [2.2, 2.2, 2, 1.8, 1.6, 1.3, 0.8]); stone(1.9, -2.4, 1.15, T); break;
      case 'hand': r([[-1.6, 0], [0, 0]], 3); for (const [o, l] of [[-1.7, 2.6], [-0.6, 3.6], [0.6, 3.6], [1.7, 2.6]]) r([[0, o * 0.8], [l * 0.6, o * 1.5], [l, o * 1.05]], [1.3, 1.1, 0.7]); stone(1.7, 0, 1.3); break;
    }
    F.dot(hd - 2.4 * s, 0, T, 0);
  });
};

// ---------------------------------------------------------------- whips and chains
// only the stock is rigid; the lash is drawn per frame (lashLine)
D.whip = (L, w, h, u, n, k, q) => {
  const p = w.parts, Wr = WRAP[p.stock] || HERO.leather, T = TRIM(p.cap), sl = (p.stocklen || 6) * k, kb = p.knob || 'ball';
  bench(L, h, u, n, (F) => {
    F.rod([[-2.8 * k, 0], [sl * 0.4, 0], [sl, 0]], [2.7 * q, 2.4 * q, 2 * q], Wr, { tone: MATTE, i: 1, shade: 0, wrap: (d, s) => ((((d + s) / (1.7 * q)) % 1 + 1) % 1 < 0.38 ? -1 : 0) });
    if (kb === 'ball') F.ball(-3.6 * k, 0, 1.9 * q, T, { spark: 1 }); else if (kb === 'ring') pommel(F, 'ring', -2.6 * k, q, T); else if (kb === 'flare') F.rod([[-2.4 * k, 0], [-4.4 * k, 0]], [2.6 * q, 4 * q], T, { tone: POLISH }); else F.rod([[-2.4 * k, 0], [-3.8 * k, 0]], 3 * q, T, { tone: POLISH });
    F.rod([[sl - 0.8 * q, 0], [sl + 0.9 * q, 0]], 2.8 * q, T, { tone: POLISH });
  });
};
D.chain = (L, w, h, u, n, k, q) => { const p = w.parts; D.whip(L, { ...w, parts: { ...p, stocklen: 4, knob: p.ring ? 'ring' : 'ball' } }, h, u, n, k, q); };

// the lash on one frame: the line through the keyed points (as the hero's bake keys them). Two pixels deep, lit along its
// top: leather is plaited, turn over turn, and thins to a cord for its last third; a chain runs link by link, one
// seen flat and the next edge-on
export function lashLine(img, cells, w, INK, crack, TR) {
  const p = w.parts, chain = w.type === 'chain', R = chain ? METAL[p.link] : LASH[p.lash] || HERO.leather, N = cells.length, long = p.links === 'long' ? 4 : 3, thin = (k) => !chain && k > N * 0.68, Ea = w.aff ? AFF[w.aff] : null;
  cells.forEach(([x, y], k) => { for (let j = -1; j <= (thin(k) ? 1 : 2); j++) for (let i = -1; i <= 1; i++) img.px(x + i, y + j, INK); });
  cells.forEach(([x, y], k) => {
    if (chain) {
      const per = long + 2, f = k % per, tw = p.links === 'twisted';
      if (f < long) { img.px(x, y, R[f === 0 ? 4 : 3]); img.px(x, y + 1, R[f === long - 1 ? 1 : 2]); if (tw && f === 1) { img.px(x, y, R[2]); img.px(x, y + 1, R[3]); } }
      else img.px(x, f === long ? y + 1 : y, R[f === long ? 1 : 2]);
    } else {
      let a = 3, b = 1; const f = k % 4;
      if (p.lash === 'plaited' || p.lash === 'braided' || p.lash === 'leather' || p.lash === 'hide') { a = f < 2 ? 4 : 2; b = f === 1 || f === 2 ? 2 : 1; } else if (p.lash === 'vine') { a = f < 3 ? 3 : 2; b = 1; } else { a = k % 7 < 3 ? 4 : 3; b = k % 7 < 3 ? 2 : 1; }
      img.px(x, y, R[a]); if (!thin(k)) img.px(x, y + 1, R[b]);
    }
    if (Ea && k > N * 0.62 && (chain ? Math.floor(k / (long + 2)) % 2 === 1 : k % 6 < (k > N * 0.82 ? 4 : 2))) { img.px(x, y, Ea[k % 3 ? 3 : 4] || Ea[3]); if (k > N * 0.82 && !thin(k)) img.px(x, y + 1, Ea[2]); }   // an afflicted lash burns in its last third
    if (p.lash === 'vine' && k % 9 < 2) { const s = Math.floor(k / 9) % 2; img.px(x, s ? y - 1 : y + 2, ARMS.jade[k % 9 ? 3 : 4]); if (k % 9) img.px(x + 1, s ? y - 1 : y + 2, ARMS.jade[2]); }
    if (p.tip === 'barbs' && k % 8 === 5 && k < N - 3) { img.px(x, y - 1, METAL.steel[4]); img.px(x + 1, y - 1, METAL.steel[2]); img.px(x, y + 2, METAL.steel[2]); }
  });
  const [tx, ty] = cells[N - 1], [px, py] = cells[Math.max(0, N - 5)], dx = Math.sign(tx - px), dy = Math.sign(ty - py);
  const stamp = (rows, ox, oy, map) => { const has = (i, j) => rows[j] && rows[j][i] && rows[j][i] !== '.'; for (let j = -1; j <= rows.length; j++) for (let i = -1; i <= rows[0].length; i++) if (!has(i, j) && (has(i - 1, j) || has(i + 1, j) || has(i, j - 1) || has(i, j + 1))) img.px(tx + ox + i, ty + oy + j, INK); rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') img.px(tx + ox + i, ty + oy + j, map[c]); })); };
  const T5 = (Rr) => ({ 0: Rr[0], 1: Rr[1], 2: Rr[2], 3: Rr[3], 4: Rr[4] });
  if (chain) {
    const M = METAL[p.link], G = HERO.gold, m = T5(M);
    switch (p.end) {
      case 'weight': stamp(['.34.', '2343', '1223', '.12.'], -1, -1, m); break;
      case 'ball': stamp(['4.33.4', '.2344.', '323443', '122343', '.1123.', '1.11.2'], -2, -2, m); break;
      case 'censer': stamp(['..3..', '.234.', '2f3g4', '1gfg3', '.123.'], -2, -1, { ...T5(G), f: ENV.flame[2], g: ENV.flame[4] }); break;
      case 'bell': stamp(['..34.', '.2334', '.1234', '12234', '11223', '..3..'], -2, -1, T5(G)); break;
      case 'hook': stamp(['34..', '.34.', '..34', '..23', '2.12', '.21.'], 0, 0, m); break;
      case 'sickle': stamp(dx < 0 ? ['..344', '.34..', '34...', '43...', '42...', '.3...'] : ['443..', '..43.', '...43', '...34', '...24', '...3.'], dx < 0 ? -4 : 0, -1, m); break;
    }
  } else switch (p.tip) {
    case 'popper': for (let s = 1; s <= 4; s++) for (const o of s > 2 ? [-1, 1] : [0]) { img.px(tx + dx * s, ty + dy * s + o, ARMS.linen[s > 2 ? 3 : 4]); if (!o) img.px(tx + dx * s, ty + dy * s + 1, INK); } break;
    case 'knot': stamp(['.33.', '3432', '2321', '.21.'], -1, -1, T5(R)); break;
    case 'tails': for (const o of [-1, 0, 1]) for (let s = 1; s <= 5; s++) img.px(tx + (dx || 1) * s, ty + dy * s + Math.round((o * s * 2) / 3), R[s > 3 ? 2 : 3]); break;
  }
  if (crack) for (const [i, j, c] of [[2, 0, 3], [3, 0, 3], [4, 0, 2], [5, 0, 1], [6, 0, 1], [1, -2, 2], [2, -3, 2], [3, -4, 1], [1, 2, 2], [2, 3, 2], [3, 4, 1], [0, 0, 3], [1, 0, 3], [1, -1, 2], [1, 1, 2]]) img.px(tx + i, ty + j, TR[c]);
}

// ---------------------------------------------------------------- thrown arms
// in the hand and in flight (spin = the angle the piece has turned through, built fresh each time)
function thrownShape(L, w, c, u, n, s, spin = 0) {
  const p = w.parts, M = METAL[p.metal] || METAL.steel, T = TRIM(p.trim), Wr = WRAP[p.wrap] || HERO.leather, ru = radial(u, spin), rn = [ru[1], -ru[0]];
  bench(L, c, ru, rn, (F) => {
    // a blade that stands out from the hub at angle f: ground both sides, one side in the light and one out of it
    const arm = (f, from, len, hw) => { const uu = radial(ru, f), H = new Forge(L, c, uu, [uu[1], -uu[0]]), teeth = p.edge === 'serrate';
      const sh = cut(teeth ? { w: (t) => 1.1 - t * 0.2, tip: 0.3, teeth: [2.4, 0.5, 0.74] } : p.edge === 'hooked' ? { w: (t) => 0.86 + t * 0.6, tip: 0.05, end: 0.3, hi: (t) => (t > 0.5 ? 1 - (t - 0.5) * 2.4 : 1) } : { w: (t) => 0.8 + 0.5 * Math.sin(Math.PI * Math.pow(t, 0.8)), tip: 0.36 }, hw * s, len * s - from, s, 0);
      H.blade({ from, to: len * s, ...sh, R: M, E, shade: 0, gleam: 0.3 }); if (p.edge === 'hooked') H.rod([[len * s - 1.6 * s, -hw * 0.8 * s], [len * s - 2.6 * s, -(hw + 2) * s]], [1.8 * s, 0.6], M, { tone: POLISH, i: 1 }); H.done(); };
    switch (p.kind) {
      case 'boomerang': {   // two wings bent at the elbow: broad there, drawn out and swept back to the tips, the outer edge ground keen, the elbow bound
        const el = -3 * s, half = 0.98, W = (sg, r, o) => [el + (Math.cos(half) * r + Math.sin(half) * o) * s, sg * (Math.sin(half) * r - Math.cos(half) * o) * s], g = 8.6;
        const side = (sg) => [W(sg, 2.4, -1.75), W(sg, 5.6, -1.7), W(sg, 7.8, -0.9), W(sg, g, 0.9), W(sg, 6.4, 1.1), W(sg, 3.6, 1.5)], up = side(1), dn = side(-1);
        const out = [[el - 1.9 * s, 0], up[0], up[1], up[2], up[3], up[4], up[5], [el + 2.2 * s, 0], dn[5], dn[4], dn[3], dn[2], dn[1], dn[0]];
        F.plate(out, M, { edge: [0, 1, 2, 3], keen: 1.3 * s, ER: E || (p.lit ? METAL[p.lit] : null), k: 0.4, bev: 1.1 });
        const b0 = W(1, 1.4, 0), b1 = W(1, 4, 0); F.rod([b0, b1], 3.7 * s, Wr, { tone: MATTE, i: 1, wrap: (d) => ((d / (1.5 * s)) % 1 < 0.4 ? -1 : 0) });
        if (p.hub !== 'open') F.ball(el + 0.3 * s, 0, 1.35 * s, T, { spark: 1 }); break; }
      case 'crossblade': case 'star': { F.done(); const N = p.arms < 3 ? 4 : p.arms || 4, star = p.kind === 'star'; for (let i = 0; i < N; i++) arm((i / N) * Math.PI * 2, 0.6 * s, star ? 5.4 : 6.6, star ? 1.6 : 1.5); break; }
      case 'knife': { const sh = cut({ w: (t) => 1.1 - t * 0.2, tip: 0.5 }, 1.5 * s, 8 * s, s); F.blade({ from: -0.8 * s, to: 7.2 * s, ...sh, R: M, E, ridge: 1, shade: 0 }); F.rod([[-4.4 * s, 0], [-0.6 * s, 0]], 2.2 * s, Wr, { tone: MATTE, i: 1, wrap: (d) => ((d / (1.5 * s)) % 1 < 0.4 ? -1 : 0) }); pommel(F, 'ring', -4 * s, 0.85 * s, T); F.rod([[-0.4 * s, -1.6 * s], [-0.4 * s, 1.6 * s]], 1.3 * s, T, { tone: POLISH }); break; }
      case 'axe': F.rod([[-5.4 * s, 0], [4.4 * s, 0]], 2.1 * s, WOOD.wood, { tone: MATTE, i: 1 }); F.ball(-5.4 * s, 0, 1.3 * s, T, { spark: 1 }); axeHead(F, p.arms > 3 ? 'bearded' : 'hatchet', 2.6 * s, s * 0.98, M, s); F.rod([[1.2 * s, 0], [4 * s, 0]], 2.9 * s, T, { tone: POLISH }); break;
      case 'disc': { const pts = []; for (let i = 0; i <= 18; i++) { const a = (i / 18) * Math.PI * 2; pts.push([Math.cos(a) * 4.7 * s, Math.sin(a) * 4.7 * s]); }
        const N = spokes(p); for (let i = 0; i < N; i++) { const a = (i / N) * Math.PI * 2, z = Math.min(0.62, 2.4 / N), q = (f, r) => [Math.cos(f) * r * s, Math.sin(f) * r * s]; F.plate([q(a - z * 0.3, 4.2), q(a + z, 4.6), q(a + z * 1.15, 8.4)], M, { i: 1, shade: 0 }); }
        F.rod(pts, 2.1 * s, M, { tone: POLISH }); if (p.hub !== 'open') F.line([-4 * s, 0], [4 * s, 0], 1.3 * s, T, 2); break; }   // a clear ring, a bar across it to hold it by
    }
  });
  if (p.kind !== 'knife' && p.kind !== 'axe' && p.kind !== 'boomerang' && p.kind !== 'disc') bench(L, c, ru, rn, (F) => { if (p.hub === 'ring') { F.ball(0, 0, 2 * s, T, { spark: 1 }); F.dot(0, 0, INK_R, 0); } else if (p.hub !== 'open') { F.ball(0, 0, 1.9 * s, T, { spark: 1 }); } else if (p.kind !== 'disc') F.ball(0, 0, 1.5 * s, M, { spark: 1 }); });
}
D.throw = (L, w, h, u, n, k, q) => thrownShape(L, w, P(h, u, n, 3.6 * q), u, n, q);
// javelins: a light spear, held at the balance
D.javelin = (L, w, h, u, n, k, q) => D.spear(L, { ...w, reach: 30 }, h, u, n, k, q);
// flasks: blown glass with its own thickness, the liquid in its affliction's ramp, settled to the base it was poured to
const GLASS = ENV.glass, STOP = { cork: ARMS.ash, wax: ARMS.crimson, cloth: ARMS.linen, iron: HERO.iron, gold: HERO.gold };
function flaskShape(L, w, c, u, n, s) {
  const p = w.parts, Lq = AFF[w.aff] || AFF.burn, T = TRIM(p.trim), S = STOP[p.stopper] || ARMS.ash, nk = p.neck === 'long' ? 2.6 : 1.3;
  // each body: how far a sample stands inside it (0 at the skin, 1 at its heart), and where the neck starts
  const cir = (a, b, ca, ra, rb = ra) => 1 - Math.hypot((a - ca) / ra, b / rb), [body, top] = {
    round: [(a, b) => cir(a, b, 0, 3.7), 3.3], tall: [(a, b) => cir(a, b, 0, 4.9, 2.8), 4.5], squat: [(a, b) => Math.min(cir(a, b, 0, 3.1, 4.5), (a + 2.6) / 2), 2.7], gourd: [(a, b) => Math.max(cir(a, b, -1.4, 3.2), cir(a, b, 2.6, 2.2)), 4.4],
    skull: [(a, b) => Math.max(cir(a, b, 0.6, 3.6), Math.min((a + 4.2) / 2, (0.2 - a) / 2, (2.3 - Math.abs(b)) / 2)), 3.8], heart: [(a, b) => Math.max(1 - Math.hypot(a - 1, Math.abs(b) - 1.6) / 2.15, Math.min((1.2 - a) / 2.4, ((a + 4.3) * 0.74 - Math.abs(b)) / 2.4)), 2.7],
    vial: [(a, b) => Math.min((1.75 - Math.abs(b)) / 1.75, (a + 4.8) / 1.4, (3.8 - a) / 1.4), 3.6] }[p.glass];
  const lvl = top * { squat: 0.3, vial: 0.72 }[p.glass] || top * 0.22, gl = rid(GLASS) + 1, lq = rid(Lq) + 1, st = rid(S) + 1, tr = rid(T) + 1;
  bench(L, c, u, n, (F) => {
    const cork = p.stopper === 'cloth' ? 2 : 1.35, at = top + nk;
    F.each(-6 * s, (at + 4) * s, -6 * s, 6 * s, (A, B) => {
      const a = A / s, b = B / s, lt = (a * F.la + b * F.lb) * 0.3;
      if (a >= at + 0.7 && a < at + 2.5 && Math.abs(b) <= cork) return st + (b * F.back > 0.5 ? 3 : b * F.back < -0.6 ? 1 : 2) + (a > at + 1.9 ? 1 : 0);   // the stopper
      if (a >= at && a < at + 0.8 && Math.abs(b) <= 1.8) return tr + (b * F.back > 0 ? 4 : 2);                                    // the lip, bound in the trim
      if (a >= top - 0.6 && a < at && Math.abs(b) <= 1.15) return gl + (b * F.back > 0.35 ? 5 : b * F.back < -0.5 ? 2 : 1);          // the neck
      const d = body(a, b); if (d <= 0) return 0; const wall = d < 0.2;
      if (p.glass === 'skull' && Math.hypot(a - 0.9, Math.abs(b) - 1.45) < 0.95) return lq + 0; if (p.glass === 'skull' && a < -1.9 && Math.abs(Math.abs(b) - 0.75) < 0.3) return lq + 0;   // the sockets, the teeth
      if (p.cage && (Math.abs(Math.abs(b) - 1.9 * Math.sqrt(Math.max(0, d * 1.6))) < 0.4 || Math.abs(a + 0.6) < 0.45)) return tr + (lt > 0.1 ? 3 : 2);              // the cage
      const hi = Math.hypot(a - (F.la * 1.7 + (p.glass === 'tall' ? 0.8 : 0.4)), b - F.lb * 1.7) < 0.95; if (hi && !wall) return gl + 5 + 8;                    // the window in the glass
      if (a < lvl) return wall ? lq + (lt > 0.35 ? 3 : 1) : a > lvl - 0.8 ? lq + 4 : lt < -0.42 ? lq + 1 : lt < 0.12 ? lq + 2 : lq + 3;                    // the liquid, its bright skin on top
      return wall ? gl + (lt > 0 ? 4 : 2) : gl + 1;                                                                                                        // the glass above it
    });
    if (p.stopper === 'cloth') F.rod([[(at + 2.2) * s, 0], [(at + 3.6) * s, 0.9 * s]], [1.8 * s, 0.7], ARMS.linen, { tone: MATTE, i: 1 });
  });
}
D.flask = (L, w, h, u, n, k, q) => flaskShape(L, w, P(h, u, n, 3 * q), u, n, q * 1.3);
// the frames a thrown arm flies in: a gyre blade turning through eight, a javelin at three pitches, a flask tumbling through four
export const flyCount = (w) => (w.type === 'glaive' ? 8 : w.type === 'javelin' ? 3 : w.parts.kind === 'knife' ? 1 : 4);
export const flyBox = (w) => (w.type === 'javelin' ? [64, 28, 32, 14] : w.type === 'glaive' ? [48, 48, 24, 24] : [40, 40, 20, 20]);
export const flyFrame = (L, w, c, k) => { E = w.aff && w.type !== 'flask' ? AFF[w.aff] : null; CUR = w; try { flyOne(L, w, c, k); } finally { E = null; CUR = null; } };
const spokes = (p) => (p.kind === 'crossblade' || p.kind === 'star' || p.kind === 'disc' ? (p.arms < 3 ? 4 : p.arms || 4) : 1);   // a turn of one spoke's room brings the picture round to itself
function flyOne(L, w, c, k) {
  if (w.type === 'glaive') { const a = (k * Math.PI * 2) / 8, u = [Math.cos(a), Math.sin(a)], n = [u[1], -u[0]]; return gyre(L, w, c, u, n, 1, 1, 13); }
  if (w.type === 'javelin') { const a = [-0.28, 0, 0.28][k], u = [Math.cos(a), Math.sin(a)], n = [u[1], -u[0]]; return D.spear(L, { ...w, reach: 30 }, add(c, u, -8), u, n, 1, 1); }
  if (w.type === 'flask') { const a = (k * Math.PI) / 2 + 0.5, u = [Math.cos(a), Math.sin(a)], n = [u[1], -u[0]]; return flaskShape(L, w, c, u, n, 1.3); }
  return thrownShape(L, w, c, [1, 0], [0, -1], 1, (k * Math.PI * 2) / 4 / spokes(w.parts));
}

// ---------------------------------------------------------------- pistols, crossbows, bows
// pistols: the barrel on u, the grip hanging on -n: a carved stock run under the barrel, a lock with its cock and its pan,
// a brass bow round the trigger, a worked butt
D.pistol = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal] || METAL.iron, Wd = WOOD[p.stock] || WOOD.wood, T = TRIM(p.trim), bl = ({ short: 8.4, long: 11.4, flared: 9.8 }[p.barrel] || 9.4) * k, y = 1.5 * q, x0 = 0.4 * q;
  bench(L, h, u, n, (F) => {
    const fore = Math.min(bl * 0.62, 7 * q), B = [-2.6 * q, -4.4 * q];
    F.rod([B, [-1.4 * q, -1.8 * q], [0.4 * q, 0.1 * q], [2.6 * q, 0.7 * q], [x0 + fore, 0.6 * q]], [3.1 * q, 2.9 * q, 3.2 * q, 2.8 * q, 2 * q], Wd, { tone: MATTE, i: 1, round: 1, shade: 0, wrap: (d, s) => (((d * 0.3 + s * 0.3) % 1 + 1) % 1 < 0.15 ? -1 : 0) });
    F.rod([[1 * q, -1.2 * q], [1.6 * q, -3 * q], [3.6 * q, -2.8 * q], [4 * q, -0.9 * q]], 1.05 * q, T, { tone: () => 1, round: 1, shade: 0 });   // the trigger in its bow
    if (p.butt === 'ball' || p.kind === 'dag') F.ball(B[0] - 0.4 * q, B[1] - 0.7 * q, 2.1 * q, T, { spark: 1 }); else if (p.butt === 'bird') F.rod([[B[0] + 0.4 * q, B[1]], [B[0] - 1.4 * q, B[1] - 0.6 * q], [B[0] - 3 * q, B[1] + 0.8 * q]], [3 * q, 2.6 * q, 0.8], T, { tone: POLISH }); else F.rod([[B[0] + 0.3 * q, B[1] + 0.3 * q], [B[0] - 0.8 * q, B[1] - 1.3 * q]], [3.1 * q, 4 * q], T, { tone: POLISH });
    const tube = (b, wd, R = M, to = bl) => { F.rod([[x0, b], [to, b]], wd * q, R, { tone: (v, s) => (s[1] * F.back > 0.3 ? 4 : s[1] * F.back > -0.35 ? 2 : 1) }); F.rod([[to - 1.1 * q, b], [to, b]], (wd + 0.9) * q, R, { tone: () => 3, shade: 0 }); }, ring = (a, b, wd, z = 1.1) => F.rod([[a - z * 0.5 * q, b], [a + z * 0.5 * q, b]], wd * q, T, { tone: POLISH });
    if (p.kind === 'double') { tube(y - 0.9 * q, 1.9, METAL.iron); tube(y + 0.9 * q, 1.9); ring(bl * 0.55, y, 4); }
    else if (p.kind === 'pepper') { F.rod([[x0, y], [bl * 0.84, y]], 4.6 * q, M); for (const o of [-1.1, 0.4]) F.line([x0 + 1.6 * q, y + o * q], [bl * 0.84, y + o * q], 0.7, M, 0); ring(x0 + 0.8 * q, y, 5); F.rod([[bl * 0.84 - 1.1 * q, y], [bl * 0.84, y]], 5 * q, M, { tone: () => 3, shade: 0 }); }
    else if (p.kind === 'cannon') { F.rod([[x0 - 0.6 * q, y], [bl * 0.9, y]], [5 * q, 4 * q], M); for (const d of [0.2, 0.55]) ring(bl * d + 0.6 * q, y, 5.2 - d); F.rod([[bl * 0.82, y], [bl * 0.96, y]], [4 * q, 5.2 * q], M, { tone: POLISH }); F.rod([[bl * 0.96 - 0.9 * q, y], [bl * 0.96, y]], 5.4 * q, M, { tone: () => 3, shade: 0 }); }
    else { tube(y, 2.7); ring(bl * 0.62, y - 0.4 * q, 3.2); }
    if (p.kind === 'blunder' || p.barrel === 'flared') { F.rod([[bl - 3.4 * q, y], [bl - 1 * q, y], [bl + 0.4 * q, y]], [2.7 * q, 3.8 * q, 5.4 * q], M, { tone: POLISH }); F.rod([[bl - 0.5 * q, y], [bl + 0.5 * q, y]], 5.6 * q, M, { tone: () => 3, shade: 0 }); }
      if (p.kind === 'wheel') { F.ball(1.6 * q, 0.9 * q, 2 * q, T, { spark: 1 }); F.dot(1.6 * q, 0.9 * q, T, 0); F.rod([[2.8 * q, y + 1 * q], [1.4 * q, y + 3.2 * q]], [1.5 * q, 1 * q], M, { tone: POLISH }); }
    else if (p.kind !== 'pepper') { F.ball(1.2 * q, 0.5 * q, 1.6 * q, T, { rb: 1.1 * q }); F.rod([[-0.8 * q, 1.2 * q], [-2.1 * q, 4.2 * q]], [2.2 * q, 2 * q], M, { tone: () => 2, shade: 0 }); }
    else F.rod([[-0.8 * q, y + 1.4 * q], [-1.8 * q, y + 3.4 * q]], [1.6 * q, 1.2 * q], T, { tone: POLISH, round: 1 });
  });
};
// crossbows: the stock along u, the prod across the front, the string drawn back to the nut and a bolt laid on
D.crossbow = (L, w, h, u, n, k, q) => {
  const p = w.parts, Wd = WOOD[p.stock] || WOOD.wood, Pr = METAL[p.prod] || WOOD[p.prod] || METAL.steel, T = TRIM(p.trim), len = { hand: 9.6, latch: 10.4, arbalest: 11.6, stone: 10, repeater: 10.6 }[p.kind] * k, woody = !METAL[p.prod];
  bench(L, h, u, n, (F) => {
    F.rod([[-3.6 * q, -3.6 * q], [-1.6 * q, -1.4 * q], [1 * q, -0.2 * q], [len, 0.2 * q]], [3.4 * q, 3 * q, 3 * q, 2.4 * q], Wd, { tone: MATTE, i: 1, round: 1, shade: 0, wrap: (d, s) => (((d * 0.25 + s * 0.3) % 1 + 1) % 1 < 0.15 ? -1 : 0) });
    F.rod([[-4 * q, -4 * q], [-3.2 * q, -3.2 * q]], 3.8 * q, T, { tone: POLISH });
    F.rod([[0.8 * q, -1.8 * q], [2.6 * q, -3.2 * q], [4 * q, -1.6 * q]], 0.95 * q, T, { tone: POLISH, round: 1 });
    const fx = len - 1 * q, fy = 0.8 * q, sp = (p.kind === 'arbalest' ? 7.6 : 6.6) * q, bk = { straight: 0.6, recurve: 1.8, deep: 3.4 }[p.lath] * q, tips = [];
    for (const s of [-1, 1]) { const pts = [[fx, fy], [fx + 0.9 * q, fy + s * sp * 0.34], [fx + (p.lath === 'recurve' ? 0.9 : 0.1) * q - bk * 0.3, fy + s * sp * 0.68], [fx - bk, fy + s * sp]]; if (p.lath === 'recurve') pts.push([fx - bk + 1.5 * q, fy + s * (sp + 1 * q)]); tips.push(pts[pts.length - 1]); F.rod(pts, pts.map((_, i) => [2.9, 2.6, 2, 1.3, 1][i] * q), Pr, { tone: woody ? MATTE : POLISH, i: woody ? 1 : 0, round: 1 }); }
    const nut = [len * 0.34, fy + 0.4 * q]; for (const t of tips) F.line(t, nut, 0.8, ARMS.linen, 3);
    F.rod([[fx - 1.2 * q, fy - 1.6 * q], [fx - 1.2 * q, fy + 1.6 * q]], 1.7 * q, T, { tone: POLISH });
    if (p.stirrup) F.rod([[len, fy - 1.5 * q], [len + 2.2 * q, fy - 2 * q], [len + 3 * q, fy], [len + 2.2 * q, fy + 2 * q], [len, fy + 1.5 * q]], 1.1 * q, T, { tone: POLISH, round: 1 });
    if (p.kind !== 'stone') { F.line([len * 0.3, fy + 0.8 * q], [len + 1.4 * q, fy + 0.8 * q], 1, ARMS.ash, 4); F.plate([[len + 0.8 * q, fy - 0.6 * q], [len + 3.6 * q, fy + 0.8 * q], [len + 0.8 * q, fy + 2.2 * q]], METAL.steel, { i: 1, shade: 0 }); F.line([len * 0.3, fy + 1.7 * q], [len * 0.3 + 2 * q, fy + 1.7 * q], 0.9, ARMS.crimson, 3); }
    F.ball(nut[0], nut[1], 1.35 * q, T, { spark: 1 });
    if (p.kind === 'latch') { F.rod([[2.6 * q, 1.4 * q], [-0.6 * q, 3 * q], [-3.6 * q, 4.6 * q]], [1.7 * q, 1.4 * q, 1.2 * q], T, { tone: POLISH, round: 1 }); F.ball(-3.8 * q, 4.7 * q, 1.2 * q, T, { spark: 1 }); }
    if (p.kind === 'repeater') { F.plate([[len * 0.3, 1.6 * q], [len * 0.36, 5 * q], [len * 0.82, 5 * q], [len * 0.88, 1.6 * q]], Wd, { tone: MATTE, k: 0.6, i: 1 }); F.rod([[len * 0.34, 4.6 * q], [len * 0.84, 4.6 * q]], 1.1 * q, T, { tone: POLISH }); }
    if (p.kind === 'stone') { F.ball(len * 0.42, fy + 1.7 * q, 1.9 * q, ENV.stone ? ARMS.linen : ARMS.linen, { tone: POLISH, i: -1, spark: 1 }); }
    if (p.sight) { F.rod([[len * 0.1, 1.4 * q], [len * 0.1 - 0.4 * q, 4 * q]], 1.1 * q, T, { tone: POLISH }); F.dot(len * 0.1 - 0.4 * q, 3.6 * q, T, 4); }
  });
};
// fist weapons, worn over the striking hand (they show on the knuckles and point the way the punch goes), built a size
// over his fist so they read in his hand and not only on the icon
D.fist = (L, w, h, u, n, k, q) => {
  const p = w.parts, M = METAL[p.metal], T = TRIM(p.trim), Wr = WRAP[p.wrap] || HERO.leather, r = Math.max(w.reach * k, 15 * q);
  bench(L, h, u, n, (F) => {
    const cuff = (a, b, wd = 5) => { F.rod([[a * q, 0], [b * q, 0]], [wd * 0.92 * q, wd * q], Wr, { tone: MATTE, i: 1, shade: 0, wrap: (d, s) => ((((d + s * 0.8) / (1.8 * q)) % 1 + 1) % 1 < 0.36 ? -1 : 0) }); }, knuckle = (at, half, deep) => { F.plate([[at - deep * 0.6, -half * 0.94], [at + deep * 0.24, -half], [at + deep * 0.6, 0], [at + deep * 0.24, half], [at - deep * 0.6, half * 0.94], [at - deep * 0.75, 0]], M, { k: 0.7, bev: 1.1 * q }); };
    // a claw: rooted in the plate, curving to a point, keen along its under side
    const claw = (o, len, bend, wd = 2.5) => { const sh = cut({ w: (t) => 1.06 - t * 0.3, tip: 0.5, bow: 0.8 }, (wd * q) / 2, len, q); F.blade({ from: 2.2 * q, to: 2.2 * q + len, lo: sh.lo, hi: sh.hi, c: (t) => o - bend * t * t + bend * 0.5 * t, R: M, E, kind: 'single', bevel: 0.05, gleam: 0.2 }); };
    switch (p.kind) {
      case 'knuckles': cuff(-3, 1.4); knuckle(2.4 * q, 4 * q, 3 * q); for (const o of [-3, -1, 1, 3]) F.ball(4.8 * q, o * q, 1.35 * q, M, { spark: 1 }); break;
      case 'cestus': cuff(-5, 3.4, 5.8); F.rod([[-5.4 * q, 0], [-4.2 * q, 0]], 6.2 * q, T, { tone: POLISH }); for (const o of [-2.4, 0, 2.4]) F.ball(4.2 * q, o * q, 1.6 * q, M, { spark: 1 }); for (const [a, b] of [[0.6, -1.4], [0.6, 1.4]]) F.ball(a * q, b * q, 0.8 * q, M, { spark: 1 }); break;
      case 'claws': cuff(-3.4, 0.8); for (const o of [-3, 0, 3]) claw(o * q, r - 2.2 * q, 3 * q); knuckle(1.8 * q, 3.9 * q, 2.7 * q); break;
      case 'katar': for (const o of [-2.6, 2.6]) F.rod([[-4.2 * q, o * q], [2 * q, o * q]], 1.5 * q, T, { tone: POLISH }); F.rod([[-0.4 * q, -2.6 * q], [-0.4 * q, 2.6 * q]], 1.6 * q, Wr, { tone: MATTE, i: 1 }); { const sh = cut({ w: (t) => 1.2 - t * 0.55, tip: 0.36, bow: 0.95 }, 2.4 * q, r - 2 * q, q); F.blade({ from: 2 * q, to: r, ...sh, R: M, E, ridge: 1 }); } F.rod([[2 * q, -3.6 * q], [2 * q, 3.6 * q]], 1.9 * q, T, { tone: POLISH, round: 1 }); break;
      case 'gauntlet': F.plate([[-8.4 * q, -4.4 * q], [-8.4 * q, 4.4 * q], [-4.4 * q, 2.9 * q], [-4.4 * q, -2.9 * q]], M, { k: 1, bev: 1.2 * q }); F.rod([[-8.4 * q, -4.4 * q], [-8.4 * q, 4.4 * q]], 1.4 * q, T, { tone: POLISH });   // the flared cuff
        F.rod([[-5 * q, 0], [0.6 * q, 0]], [5 * q, 5.6 * q], M); for (const d of [-2.8, -0.6]) F.line([d * q, -2.8 * q], [d * q, 2.8 * q], 0.8, M, 0); knuckle(2.2 * q, 3.4 * q, 3 * q); for (const o of [-2.4, -0.8, 0.8, 2.4]) F.rod([[3.4 * q, o * q], [6.6 * q, o * 0.94 * q]], [1.8 * q, 1.4 * q], M, { tone: POLISH, round: 1 }); break;
      case 'spiked': for (const o of [-2.9, 0, 2.9]) F.rod([[3 * q, o * q], [9 * q, o * 1.1 * q]], [2.7 * q, 0.5], M, { tone: POLISH }); cuff(-3, 1.4); knuckle(2.6 * q, 4.1 * q, 3 * q); for (const o of [-2.9, 0, 2.9]) F.ball(3 * q, o * q, 0.85 * q, T, { spark: 1, shade: 0 }); break;
      case 'talon': cuff(-3.4, 1.8, 4.6); for (const o of [-1.7, 1.7]) claw(o * q, r - 1.6 * q, 4 * q, 2.6); F.rod([[1.8 * q, -2.8 * q], [1.8 * q, 2.8 * q]], 2.3 * q, T, { tone: POLISH, round: 1 }); break;
    }
    for (let i = 0; i < p.spikes; i++) F.rod([[(-0.4 + i * 2.2) * q, 2.4 * q], [(-1.2 + i * 2.2) * q, 5 * q]], [1.9 * q, 0.5], M, { tone: POLISH, i: 1 });
    if (p.band) F.rod([[-3.6 * q, 0], [-2 * q, 0]], 5.4 * q, T, { tone: POLISH });
  });
};
// bows: the stave across u (the way the arrow flies), the string back to `pull` (a point in the same space, or null = at rest)
// (its string is laid by strings(), once the frame has its outline: one pixel broad and without an outline of its own, so
// the air shows between it and the stave)
let STRUNG = null;
export function strings(img) { if (!STRUNG) return; for (const [a, b] of STRUNG) { const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])))); for (let i = 0; i <= n; i++) { const x = Math.floor(lerp(a[0], b[0], i / n)), y = Math.floor(lerp(a[1], b[1], i / n)), c = img.get(x, y); if (!(c >>> 24) || c === INK) img.px(x, y, ARMS.linen[2]); } } STRUNG = null; }
export function bowShape(L, w, h, u, n, q, pull = null, arrow = false) {
  const p = w.parts, St = WOOD[p.stave] || WOOD.wood, Wr = WRAP[p.wrap] || HERO.leather, T = TRIM(p.tips), Fl = DYE[p.fletch], iron = p.stave === 'iron';
  const sp = { short: 9.6, recurve: 10.4, reflex: 10, flat: 10, horse: 9, long: 13, composite: 9.8 }[p.kind] * q, bend = ({ short: 2.8, recurve: 2.6, reflex: 2, flat: 2.4, horse: 2.8, long: 3, composite: 2.6 }[p.kind] + (pull ? 2.6 : 2)) * q, thick = { flat: 1.24, long: 0.96, short: 1.06 }[p.kind] || 1;
  const loc = (z) => [(z[0] - h[0]) * u[0] + (z[1] - h[1]) * u[1], (z[0] - h[0]) * n[0] + (z[1] - h[1]) * n[1]], rest = [-bend - 0.2 * q, 0], s0 = pull ? loc(pull) : rest;
  bench(L, h, u, n, (F) => {
    const ends = [-1, 1].map((s) => {
      const pts = p.kind === 'recurve' || p.kind === 'composite' || p.kind === 'horse' ? [[0.4 * q, 0], [0.9 * q, s * sp * 0.24], [0.1 * q, s * sp * 0.52], [-bend, s * sp * 0.84], [-bend + 0.4 * q, s * sp * 0.96], [-bend + 2.3 * q, s * sp * 1.07]] : p.kind === 'reflex' ? [[0, 0], [1.5 * q, s * sp * 0.3], [0.5 * q, s * sp * 0.62], [-bend, s * sp * 0.92], [-bend + 1.3 * q, s * sp * 1.03]] : [[0.5 * q, 0], [0.2 * q, s * sp * 0.33], [-bend * 0.45, s * sp * 0.68], [-bend, s * sp]];
      const N = pts.length; F.rod(pts, pts.map((_, i) => lerp(2.9, 1.25, i / (N - 1)) * q * thick), St, { tone: iron ? POLISH : MATTE, i: iron ? 0 : 1, round: 1, shade: 0 });
      if (p.kind === 'composite') F.line([pts[1][0] - 1 * q, pts[1][1]], [pts[2][0] - 1 * q, pts[2][1]], 0.9, ARMS.horn, 4);   // the horn laid on its belly
      if (p.kind === 'flat' || p.kind === 'composite') { const [a, b] = pts[1]; F.rod([[a, b - s * 0.7 * q], [a, b + s * 0.7 * q]], 3 * q * thick, T, { tone: POLISH }); }
      const e = pts[N - 1], e1 = pts[N - 2], dl = Math.hypot(e[0] - e1[0], e[1] - e1[1]) || 1, d = [(e[0] - e1[0]) / dl, (e[1] - e1[1]) / dl]; F.rod([[e[0] - d[0] * 1.4 * q, e[1] - d[1] * 1.4 * q], [e[0] + d[0] * 0.8 * q, e[1] + d[1] * 0.8 * q]], [1.9 * q, 1.3 * q], T, { tone: POLISH, round: 1 });
      if (p.nock === 'hook') F.rod([[e[0], e[1]], [e[0] - 1.8 * q, e[1] + s * 1 * q]], [1.2 * q, 0.8], T, { tone: POLISH, round: 1 }); if (p.nock === 'curl') F.rod([[e[0], e[1]], [e[0] + 1.5 * q, e[1] + s * 1 * q], [e[0] + 2.2 * q, e[1] - s * 0.6 * q]], [1.2 * q, 1.1 * q, 0.8], T, { tone: POLISH, round: 1 }); return e;
    });
    
    F.rod([[0.4 * q, -2.3 * q], [0.6 * q, 0], [0.4 * q, 2.3 * q]], [2.9 * q, 3.3 * q, 2.9 * q], Wr, { tone: MATTE, i: 1, wrap: (d) => ((d / (1.6 * q)) % 1 < 0.36 ? -1 : 0) });
    for (const s of [-1, 1]) F.rod([[0.4 * q, s * 2 * q], [0.4 * q, s * 2.9 * q]], 3.3 * q, T, { tone: POLISH });
    STRUNG = ends.map((e) => [[h[0] + u[0] * e[0] + n[0] * e[1], h[1] + u[1] * e[0] + n[1] * e[1]], [h[0] + u[0] * s0[0] + n[0] * s0[1], h[1] + u[1] * s0[0] + n[1] * s0[1]]]);
    if (arrow) {
      const tl = pull ? s0 : [-6 * q, 0], hd = [5 * q, 0]; F.line(tl, hd, 1, ARMS.ash, 4);
      if (p.arrow === 'fork') for (const o of [-1, 1]) F.rod([[hd[0] - 0.4, 0], [hd[0] + 1.4 * q, o * 1.7 * q], [hd[0] + 3.4 * q, o * 1.4 * q]], [1.3 * q, 1.2 * q, 0.6], METAL.steel, { tone: POLISH, i: 1 }); else F.plate(p.arrow === 'broad' ? [[hd[0] - 1.2 * q, -2 * q], [hd[0] + 3.6 * q, 0], [hd[0] - 1.2 * q, 2 * q], [hd[0] - 0.2 * q, 0]] : [[hd[0] - 0.4 * q, -1.05 * q], [hd[0] + 3.8 * q, 0], [hd[0] - 0.4 * q, 1.05 * q]], METAL.steel, { k: 0.7, i: 1, shade: 0 });
      const dl = Math.hypot(hd[0] - tl[0], hd[1] - tl[1]) || 1, ax = [(hd[0] - tl[0]) / dl, (hd[1] - tl[1]) / dl]; for (const o of [-1, 1]) F.plate([[tl[0] + ax[0] * 0.8, tl[1] + ax[1] * 0.8 + o * 0.5], [tl[0] - 0.4, tl[1] + o * 2 * q], [tl[0] + ax[0] * 2.6 * q, tl[1] + ax[1] * 2.6 * q + o * 1.9 * q], [tl[0] + ax[0] * 4 * q, tl[1] + ax[1] * 4 * q + o * 0.5]], Fl, { tone: MATTE, i: o * F.lb > 0 ? 2 : 1, shade: 0 });
    }
  });
}
D.bow = (L, w, h, u, n, k, q) => bowShape(L, w, h, u, n, q, null, false);
// the flying shot of a crossbow (a bolt) or a bow (an arrow): pointing along +x
export function shotShape(L, w, c) {
  const p = w.parts, Fl = DYE[p.fletch] || ARMS.crimson, bow = w.type === 'bow', l = bow ? 14 : 9;
  bench(L, c, [1, 0], [0, -1], (F) => {
    F.line([-l + 1, 0], [0, 0], 1, ARMS.ash, 4); F.line([-l + 1, 0], [-l * 0.5, 0], 1, ARMS.ash, 2);
    if (p.arrow === 'fork') for (const o of [-1, 1]) F.rod([[-0.4, 0], [1.4, o * 1.7], [3.6, o * 1.5]], [1.3, 1.2, 0.6], METAL.steel, { tone: POLISH, i: 1 }); else if (p.arrow === 'broad') F.plate([[-1.4, -2.1], [4, 0], [-1.4, 2.1], [-0.2, 0]], METAL.steel, { k: 0.8, i: 1, shade: 0 }); else F.plate([[-0.6, -1.3], [4.2, 0], [-0.6, 1.3]], METAL.steel, { k: 0.8, i: 1, shade: 0 });
    for (const o of [-1, 1]) F.plate([[-l + 1, o * 0.5], [-l - 0.6, o * 2], [-l + 2.6, o * 2], [-l + 4.6, o * 0.5]], Fl, { tone: MATTE, i: o > 0 ? 2 : 1, shade: 0 });
  });
}
export const DRAW = D;

// a signature arm's own mark (w.mark, src/arms.js): one thing no other blade has, set where the outline shows it
const MARK_FROM = { colossal: 6, greatsword: 5, katana: 3.5 };
function mark(L, w, h, u, n, k, q) {
  const M = METAL[w.parts.metal] || METAL.steel, T = TRIM(w.parts.trim), A = E || T, a = (MARK_FROM[w.type] || 3) * k, b = w.reach * k, at = (t) => a + (b - a) * t, bw = (w.parts.w || 3) * q * 0.6, Q = q * (w.type === 'colossal' ? 1.7 : w.type === 'greatsword' ? 1.4 : 1.1), pol = { tone: POLISH, round: 1 };
  bench(L, h, u, n, (F) => {
    switch (w.mark) {
      case 'twin': { const o = -(bw + 3 * Q), sh = cut({ w: () => 1, tip: 0.2 }, 1.15 * Q, at(0.88) - at(0.1), Q); F.blade({ from: at(0.1), to: at(0.88), ...sh, c: () => o, R: M, E, ridge: 1 }); for (const t of [0.12, 0.5]) F.rod([[at(t), 0], [at(t), o]], 1.7 * Q, T, pol); break; }
      case 'crest': F.plate([[at(0.1), bw * 0.7], [at(0.2), bw + 4 * Q], [at(0.27), bw + 2 * Q], [at(0.36), bw + 4.4 * Q], [at(0.42), bw + 1.8 * Q], [at(0.54), bw + 2.8 * Q], [at(0.58), bw * 0.7]], A, { k: 0.4, shade: 0 }); break;
      case 'thorns': for (const t of [0.24, 0.44, 0.64]) F.rod([[at(t), bw * 0.6], [at(t) + 0.8 * Q, bw + 2 * Q], [at(t) + 3 * Q, bw + 4 * Q]], [2.4 * Q, 1.6 * Q, 0.5], E || M, { tone: POLISH, i: 1 }); break;
      case 'hook': F.rod([[at(0.78), -bw * 0.5], [at(0.76), -bw - 3 * Q], [at(0.62), -bw - 4.8 * Q]], [2.8 * Q, 2.2 * Q, 0.5], M, { tone: POLISH, i: 1 }); break;
      case 'fork': for (const s of [-1, 1]) F.rod([[b - 8 * k, 0], [b - 3 * k, s * 2.6 * Q], [b + 1.4 * Q, s * 2.4 * Q]], [2.4 * Q, 2 * Q, 0.5], E || M, { tone: POLISH, i: 1 }); break;
      case 'crown': for (const s of [-1, 1]) for (const [o, l] of [[5, 4.4], [2.8, 3]]) F.rod([[a - 0.6 * k, s * o * Q], [a + l * Q, s * (o + 0.5) * Q]], [2.1 * Q, 0.5], T, { tone: POLISH, i: 1 }); break;
      case 'halo': { const c = at(0.62), r = 5.2 * Q, pts = []; for (let i = 0; i <= 16; i++) { const t = (i / 16) * Math.PI * 2; pts.push([c + Math.cos(t) * r * 0.55, Math.sin(t) * r]); } F.rod(pts, 1.5 * Q, A, { tone: POLISH, i: 1 }); break; }
      case 'wings': { const R = E || ARMS.ivory; for (const s of [-1, 1]) for (const [x, y, l] of [[0, 6.6, 8.4], [1, 5, 5.6], [2, 3.4, 3]]) F.rod([[a + x * 0.3 * Q, s * 1.4 * Q], [a - 0.6 * Q, s * y * 0.7 * Q], [a - l * Q, s * y * 1.1 * Q]], [2 * Q, 2 * Q, 0.5], R, { tone: POLISH }); break; }
      case 'eye': { const c = at(0.2); F.plate([[c - 4 * Q, 0], [c - 1 * Q, bw + 1.8 * Q], [c + 1.6 * Q, bw + 1.6 * Q], [c + 4.4 * Q, 0], [c + 1.6 * Q, -bw - 1.6 * Q], [c - 1 * Q, -bw - 1.8 * Q]], T, { k: 0.6 }); F.gem(c, 0, 1.75 * Q, gemOf(w.parts) || T); break; }
    }
  });
  if (w.mark === 'chain') { const c0 = P(h, u, n, -4.6 * k); bench(L, [c0[0], c0[1]], [0, 1], [1, 0], (F) => { for (let i = 1; i <= 4; i++) { const y = 2.3 * i * Q, x = -u[0] * 0.5 * i; if (i === 4) F.gem(y + 0.6 * Q, x, 1.5 * Q, gemOf(w.parts), T); else if (i & 1) F.rod([[y - 1.3 * Q, x], [y + 1.3 * Q, x]], 1.1 * Q, T, { tone: POLISH }); else F.ball(y, x, 1.3 * Q, T, { spark: 1 }); } }); }
}
export const drawArm = (L, w, h, u, n, k = 1, q = 1) => { E = w.aff && w.type !== 'flask' ? AFF[w.aff] : null; CUR = w; try { (D[w.type] || D.sword)(L, w, h, u, n, k, q); if (w.mark && !(ICON && w.type === 'colossal')) mark(L, w, h, u, n, k, q); } finally { E = null; CUR = null; } };
// the thirteen road-worn arms he can find first (LEGACY in src/arms.js): the same forge, their parts set by hand
const ROAD = {
  // plain road steel: a brass cross, worn leather, a nick in the edge
  shortsword: { type: 'sword', reach: 33, parts: { prof: 'straight', w: 3.3, fuller: 'short', guard: 'cross', pommel: 'knob', grip: 5, wrap: 'leather', metal: 'steel', trim: 'gold' }, after: (F, k, q) => F.dot(19 * k, -1.6 * q, METAL.steel, 1) },
  // the gallery sabre: a curved single edge with a dark fuller and a brass bow over the knuckles
  saber: { type: 'sabre', reach: 39, parts: { prof: 'sabre', curve: 5.2, w: 3, fuller: 'back', guard: 'dguard', pommel: 'knob', wrap: 'oxblood', metal: 'steel', trim: 'gold' } },
  // the mourner's mace: black iron flanges on an oxblood haft
  mace: { type: 'mace', reach: 34, head: 29, parts: { head: 'flange', flanges: 6, size: 2.7, haft: 'lacquer', metal: 'iron', trim: 'rust', butt: 'knob' } },
  // the vesper rapier: a needle of a blade behind a gilt cup, straight quillons
  rapier: { type: 'rapier', reach: 45, parts: { hilt: 'cup', w: 1.8, pommel: 'pear', wrap: 'black', metal: 'silver', trim: 'gold' } },
  // the undercroft claymore: a long grip in oxblood leather, down-swept iron quillons, a blunt ricasso, a fuller
  claymore: { type: 'greatsword', reach: 56, parts: { prof: 'straight', w: 5, fuller: 'long', guard: 'down', pommel: 'wheel', wrap: 'oxblood', metal: 'steel', trim: 'iron', ricasso: 1, grip: 10 } },
  // the gravedigger's bodkin: a narrow spike on a green-bronze hilt
  dagger: { type: 'dagger', reach: 21, parts: { prof: 'spike', w: 2.8, guard: 'cross', pommel: 'knob', wrap: 'leather', metal: 'steel', trim: 'verdigris' } },
  lash: { type: 'whip', parts: { knob: 'ball', stocklen: 4, stock: 'leather', cap: 'gold' } }, thornchain: { type: 'chain', parts: { stock: 'leather', cap: 'iron' } }, scourge: { type: 'chain', parts: { stock: 'wine', cap: 'gold' } },
  crossblade: { type: 'throw', parts: { kind: 'crossblade', arms: 4, edge: 'plain', hub: 'boss', metal: 'steel', trim: 'gold' } }, ravenwing: { type: 'throw', parts: { kind: 'boomerang', arms: 2, edge: 'plain', hub: 'open', metal: 'iron', lit: 'steel', trim: 'silver', wrap: 'black' } },
  flintlock: { type: 'pistol', parts: { kind: 'flint', barrel: 'short', butt: 'fish', stock: 'wood', metal: 'iron', trim: 'gold' } }, twinbore: { type: 'pistol', parts: { kind: 'double', barrel: 'long', butt: 'ball', stock: 'oak', metal: 'steel', trim: 'gold' } },
};
export const drawRoad = (L, id, h, u, n, k = 1, q = 1) => { const w = ROAD[id]; drawArm(L, { reach: 6, ...w }, h, u, n, k, q); if (w.after) bench(L, h, u, n, (F) => w.after(F, k, q)); };
export const roadFly = (L, id, c, k) => flyFrame(L, { reach: 6, ...ROAD[id] }, c, k);
// a whip or chain on a hook, for its icon: the lash coiled beside the handle (the lash itself is drawn by the swing)
export function coil(L, w, h, u, n, k) {
  const chain = w.type === 'chain', R = chain ? METAL[w.parts.link] || METAL.steel : LASH[w.parts.lash] || HERO.leather, sl = (chain ? 4 : w.parts.stocklen || 6) * k, c = P(h, u, n, sl + 4.2 * k, -3.4 * k);
  bench(L, c, [1, 0], [0, -1], (F) => {
    const e = P(h, u, n, sl, 0), o = [e[0] - c[0], -(e[1] - c[1])]; F.rod([o, [o[0] * 0.5 - 1 * k, o[1] * 0.5 + 2 * k], [0, 4 * k]], 1.6 * k, R, { tone: chain ? POLISH : MATTE, i: chain ? 0 : 1 });
    for (const [r, d] of ICON ? [[5, 0]] : [[5, 0], [3.9, 0.8], [2.8, 1.6]]) { const pts = []; for (let i = 0; i <= 16; i++) { const t = (i / 16) * Math.PI * 2; pts.push([Math.cos(t) * r * k + d * k, Math.sin(t) * r * k * 0.8]); } F.rod(pts, 1.75 * k, R, { tone: chain ? POLISH : MATTE, i: chain ? 0 : 1, shade: 0.9, wrap: chain ? (x) => ((x / (2.2 * k)) % 1 < 0.42 ? -2 : 0) : (x, s) => (((x + s) / (1.9 * k)) % 1 < 0.34 ? -1 : 0) }); }
  });
}
