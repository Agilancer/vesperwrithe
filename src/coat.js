// The coat he wears over a harness: its colours and its patterns, laid over the baked hero a frame at a time. Nothing
// of his shape changes: only the pixels of the coat's own ramp (and, for the trim and the lining, the gold's and the
// lining's) are repainted, each step of a ramp with the same step of another master ramp, so the painter's light stands.
// A pattern needs to know where on the cloth a pixel lies: the bake writes that beside every frame (the cloth map,
// tools/art/hero.mjs CLOTH: which piece, how far along it, how far across), so a border stays on the hem, stripes fan
// with the skirts and scales ride the cloth as it flies.
//   look = { base, trim?, lining?, shade?(c) -> [ramp, step], sheen? }   ramps are 'GROUP.name' of assets/art.json's palette
//   c = { part: 'tail' | 'near' | 'far' | 'trunk' | 'sleeveN' | 'sleeveF', skirt, sleeve, t (0 hip .. 1 hem), f (-1 back .. 1 front), i (the painter's step, 0..5), ph (sheen, or -1) }
// PROTOTYPE: six looks to judge, chosen with ?coat=1..6 (or G.coat). No harness wears one yet.
import { ART, canvasOf } from './assets.js';
import { G } from './state.js';

const PARTS = [null, 'tail', 'near', 'far', 'trunk', 'sleeveN', 'sleeveF'];
const fr = (v) => v - Math.floor(v), cl = (i) => (i < 0 ? 0 : i > 5 ? 5 : i);
const hem = (c, at) => c.skirt && c.t > at, cuff = (c, at = 0.8) => c.sleeve && c.t > at;

export const COATS = {
  // 1. one dye: the whole coat in another ramp, nothing else touched
  1: { name: 'Oxblood dye', base: 'ARMS.crimson' },
  // 2. dye, trim and lining: the braid, buttons and buckles follow the harness's metal, the lining shows a third colour
  2: { name: 'Bone and silver', base: 'ARMS.ivory', trim: 'ARMS.silver', lining: 'ARMS.crimson' },
  // 3. two cloths: a grey body and sleeves over wine skirts
  3: { name: 'Grey over wine', base: 'ARMS.ray', trim: 'ARMS.silver', lining: 'ARMS.obsidian', shade: (c) => (c.skirt ? ['ARMS.plum', c.i] : null) },
  // 4. a border: a broad band and a line above it round the hem, turned cuffs and a collar to match
  4: { name: 'Bordered green', base: 'ARMS.jade', lining: 'ARMS.ochre', shade: (c) => (hem(c, 0.8) || (c.skirt && c.t > 0.68 && c.t < 0.73) || cuff(c) || (c.part === 'trunk' && c.t > 0.9) ? ['ARMS.ochre', c.i] : null) },
  // 5. heraldry: skirts paly of red and black (the stripes run the length of the cloth and fan at the hem), a dagged
  //    gold border, a gold bar across the chest, black sleeves with gold cuffs
  5: { name: 'Paly, with a bar', base: 'ARMS.crimson', lining: 'ARMS.ochre', shade: (c) => {
    if (c.skirt) { const n = c.part === 'far' ? 2 : 4, x = ((c.f + 1) / 2) * n;
      if (c.t > 0.8 + 0.12 * Math.abs(fr(x) - 0.5) * 2) return ['ARMS.ochre', c.i];
      return Math.floor(x) & 1 ? ['ARMS.ebony', c.i + 1] : ['ARMS.crimson', c.i + 1]; }
    if (c.sleeve) return c.t > 0.82 ? ['ARMS.ochre', c.i] : ['ARMS.ebony', c.i + 1];
    if (c.part === 'trunk' && c.t > 0.56 && c.t < 0.7) return ['ARMS.ochre', c.i];
    return ['ARMS.crimson', c.i + 1]; } },
  // 6. everything: a harness of lames. Night at the shoulder shading through blue to moonlit silver at the hem; the
  //    skirts are rows of plates (each row with its lit lip and the shadow it throws on the row below, the seams
  //    staggered row to row), laminated sleeves under a pale shoulder, a silver border, silver trim, a cold lining,
  //    and now and then the moon running down the whole of it. The painter's light is kept to three tones (shadow,
  //    body, lit) so the plates read as plates.
  6: { name: 'Moonsteel lames', base: 'ARMS.obsidian', trim: 'ARMS.silver', lining: 'ENV.glass', sheen: true, shade: (c) => {
    const j = c.i <= 0 ? 0 : c.i >= 3 ? 2 : 1; let R = 'ARMS.obsidian', i = j + 1;
    if (c.skirt) {
      if (c.t > 0.86) { R = 'ARMS.silver'; i = c.t < 0.9 ? 0 : j + 1; }                               // the border: a dark line and a band of silver
      else { const y = c.t * 5.8, row = Math.floor(y), yl = y - row, x = ((c.f + 1) / 2) * 2 + (row & 1) * 0.5, seam = c.part !== 'far' && Math.abs(fr(x) - 0.5) > 0.4;
        R = row < 2 ? 'ARMS.obsidian' : row < 4 ? 'ENV.glass' : 'ARMS.silver'; const b = row < 2 ? 2 : row < 4 ? 1 : 0;
        i = b + j + (yl < 0.24 || seam ? -1 : yl > 0.74 ? 1 : 0); }
    } else if (c.sleeve) { if (c.t < 0.3) { R = 'ENV.glass'; i = j + 1; } else if (c.t > 0.86) { R = 'ARMS.silver'; i = j; } else { const y = (c.t - 0.3) * 5.4, yl = y - Math.floor(y); i = j + (yl < 0.3 ? 0 : yl > 0.7 ? 2 : 1); } }
    else if (c.t > 0.9) { R = 'ARMS.silver'; i = j; }
    if (c.ph >= 0) { const h = c.skirt ? 0.4 + c.t * 0.6 : c.sleeve ? 0.05 + c.t * 0.45 : (1 - c.t) * 0.4; if (Math.abs(h - c.ph) < 0.06) i += 1; }
    return [R, i]; } },
};

// ---- which look he wears, and where the moon is on it (a sheen runs hip to hem once every few seconds)
const Q = typeof location !== 'undefined' ? new URLSearchParams(location.search).get('coat') : null;
export const coatLook = () => { const k = G.coat ?? Q; return k && COATS[k] ? k : null; };
const SHEEN = { every: 200, steps: 14, step: 3 };
export const coatPhase = (k) => { if (!k || !COATS[k].sheen) return -1; const t = G.tick % SHEEN.every, n = Math.floor(t / SHEEN.step); return n < SHEEN.steps ? n : -1; };

// ---- ramps: any master ramp as the coat's six steps (a five-step ramp gives its top step to both glints)
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const RAMPS = new Map();
const ramp = (key) => { let r = RAMPS.get(key); if (r) return r; const [g, n] = key.split('.'), R = ART.palette[g][n].map(hex); r = [0, 1, 2, 3, 4, 5].map((i) => R[Math.min(i, R.length - 1)]); RAMPS.set(key, r); return r; };
// the outline's lit edge is a tinted dark of the pixel it borders (tools/art/rig.mjs Frame.finish): it follows the dye
const tint = ([r, g, b]) => [(r * 0.3 + 10) | 0, (g * 0.26 + 6) | 0, (b * 0.34 + 14) | 0];
const key3 = (r, g, b) => (r << 16) | (g << 8) | b;

// ---- the cloth map (assets/sprites/hero_cloth.png), fetched the first time a look is worn
let cloth = null, asked = false;
export function clothReady() {
  if (cloth) return true; const a = ART.atlases.hero; if (asked || !a || !a.cloth) return false; asked = true;
  const im = new Image(); im.onload = () => { const c = canvasOf(im.width, im.height), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0); cloth = x; }; im.src = 'assets/' + a.cloth; return false;
}

// repaint one frame's pixels (q: RGBA of the frame as drawn, already mirrored if flip) in look k; f is its atlas rect
const TABLES = new Map();
export function recoat(q, f, flip, k, ph) {
  const L = COATS[k], H = ART.palette.HERO, base = ramp(L.base); let T = TABLES.get(k);
  if (!T) { T = new Map(); H.coat.map(hex).forEach((c, i) => { T.set(key3(...c), [0, i]); if (i >= 2) T.set(key3(...tint(c)), [1, tint(base[i])]); });
    if (L.trim) { const R = ramp(L.trim); H.gold.map(hex).forEach((c, i) => T.set(key3(...c), [1, R[i]])); }
    if (L.lining) { const R = ramp(L.lining); H.lining.map(hex).forEach((c, i) => T.set(key3(...c), [1, R[i]])); }
    TABLES.set(k, T); }
  const m = cloth.getImageData(f.x, f.y, f.w, f.h).data, c = { part: '', skirt: false, sleeve: false, t: 0, f: 0, i: 0, ph: ph < 0 ? -1 : ph / (SHEEN.steps - 1) };
  for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) {
    const o = (y * f.w + x) * 4; if (!q[o + 3]) continue; const e = T.get(key3(q[o], q[o + 1], q[o + 2])); if (!e) continue;
    let to = e[1];
    if (e[0] === 0) { to = base[e[1]]; const mo = (y * f.w + (flip ? f.w - 1 - x : x)) * 4, pt = m[mo + 3] ? m[mo] : 0;
      if (pt && L.shade) { c.part = PARTS[pt]; c.skirt = pt <= 3; c.sleeve = pt >= 5; c.t = m[mo + 1] / 255; c.f = m[mo + 2] / 127 - 1; c.i = e[1]; const s = L.shade(c); if (s) to = ramp(s[0])[cl(s[1])]; } }
    q[o] = to[0]; q[o + 1] = to[1]; q[o + 2] = to[2];
  }
}
