// What his harness looks like on him: the coat of every piece of body armour and the boots of every pair, laid over the
// baked hero a frame at a time. Nothing of his shape changes: only pixels of the coat's own ramp, the gold's, the
// lining's and the boot leather's are repainted, each step of a ramp with a step of another master ramp, so the
// painter's light stands. A pattern needs to know where on the cloth a pixel lies: the bake writes that beside every
// frame (the cloth map, tools/art/hero.mjs CLOTH: which piece, how far along it, how far across), so a border stays on
// the hem, stripes fan with the skirts and plates ride the cloth as it flies.
//
// A look is MADE from the piece itself, the way its icon and its story are (src/kit.js `parts`): the shape gives the
// pattern (a gambeson is quilted, a harness is plate, a tabard is parted in two colours), the metal the ramp, the trim
// the braid and the second colour, the detail one more thing (a sash, a cross, pauldrons), and the tier how much is
// made of it: plain at the gate, bordered and lined by the middle of the castle, alive at the end of it (a hem that
// burns, stars in black glass, the tide in a drowned man's coat), with a glow, things shed in the air and a trail.
//   coat look = { key, base, trim, lining, shade(c) -> [ramp, step], phase(tick) -> n or -1, fx }
//   boot look = { key, base, trim, shade(c) -> [ramp, step], fx }
//   c = { p (CLOTH part), skirt, sleeve, trunk, far, shaft, foot, t (0..1 along), f (-1..1 across), i (the painter's
//         step), j (the same in three tones: shadow, body, lit), ph (phase, or -1) }
//   fx = { theme, full (the whole show) or light, glow (ramp), trail ([rim, body]), motes }   (src/coatfx.js plays it)
// Ramps are 'GROUP.name' of assets/art.json's palette ('A+B' joins two short ramps); nothing here invents a colour.
import { ALL_ARMOUR, ALL_BOOTS } from './gear.js';

let PAL = null; export const setPalette = (p) => { PAL = p; };
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const RAMPS = new Map();
// any master ramp as n steps: a longer one is thinned evenly, a shorter gives its top step to what is left
export const rampOf = (key, n = 6) => { const k = key + '/' + n; let r = RAMPS.get(k); if (r) return r;
  const R = key.split('+').flatMap((q) => { const [g, m] = q.split('.'); return PAL[g][m]; }).map(hex), L = R.length;
  r = Array.from({ length: n }, (_, i) => (L > n ? R[Math.round((i * (L - 1)) / (n - 1))] : R[Math.min(i, L - 1)])); RAMPS.set(k, r); return r; };
export const hexOf = (key, i, n = 6) => { const c = rampOf(key, n)[Math.max(0, Math.min(n - 1, i))]; return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); };

const fr = (v) => v - Math.floor(v), cl = (v, a, b) => (v < a ? a : v > b ? b : v);
const hashS = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const hash2 = (a, b, s) => { let h = (a * 374761393 + b * 668265263 + s * 2246822519) >>> 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
const rows = (c, n) => { const y = c.t * n, r = Math.floor(y); return [r, y - r]; };
const cols = (c, n, off = 0) => { const x = ((c.f + 1) / 2) * (c.far ? Math.max(1, Math.round(n / 2)) : n) + off, k = Math.floor(x); return [k, x - k]; };
// how far down the whole of him a pixel of the coat lies (0 at the collar, 1 at the hem): what a sheen or a wave runs along
const down = (c) => (c.skirt ? 0.4 + c.t * 0.6 : c.sleeve ? 0.05 + c.t * 0.45 : (1 - c.t) * 0.4);

// ---------------------------------------------------------------- what things are made of
const METAL = { steel: 'HERO.steel', iron: 'ENV.iron', bronze: 'ENV.bronze', silver: 'ARMS.silver', gold: 'ENV.gold', rust: 'ZOMBIE.rust', obsidian: 'GARRISON.black', verdigris: 'ENV.verdigris+HERO.verdigris',
  blued: 'GARRISON.steel', copper: 'ARMS.copper', linen: 'ARMS.linen', leather: 'ARMS.horn', plum: 'GARRISON.wine', teal: 'ARMS.teal', ivory: 'ARMS.ivory', black: 'ARMS.ebony', ash: 'ARMS.ash', horn: 'ARMS.horn', oxblood: 'HERO.leather' };
const TRIM = { gold: 'HERO.gold', brass: 'ARMS.ochre', iron: 'HERO.iron', silver: 'ARMS.silver', copper: 'ARMS.copper', ebony: 'ARMS.ebony', crimson: 'ARMS.crimson' };
// the trim as cloth (a border, a sash, a cuff) and the cloth under a harness (skirts, a second tincture, the lining)
const TCLOTH = { gold: 'ARMS.ochre', brass: 'ARMS.ash', iron: 'FOLK.slate', silver: 'ARMS.ray', copper: 'ARMS.copper', ebony: 'FOLK.black', crimson: 'ARMS.crimson' };
const UNDER = { gold: 'ARMS.crimson', brass: 'ARMS.jade', iron: 'FOLK.slate', silver: 'FOLK.indigo', copper: 'ARMS.teal', ebony: 'FOLK.black', crimson: 'ARMS.crimson' };
// early in the road the loud metals are dull: tarnished gilt is ochre cloth, raw bronze and rust are hide, and bright steel has no polish yet
const MUTED = { gold: 'ARMS.ochre', rust: 'ARMS.horn', bronze: 'GARRISON.hide', copper: 'GARRISON.copper', silver: 'ARMS.ray', steel: 'FOLK.slate' };
const BRIGHT = new Set(['steel', 'silver', 'gold', 'linen', 'ivory', 'ash']), DARK = new Set(['iron', 'obsidian', 'black', 'blued']);
const PLATE = new Set(['mail', 'cuirass', 'scale', 'lamellar', 'harness']);   // shapes that are metal to the eye: they take a sheen

// ---------------------------------------------------------------- the coat: a pattern for every shape of armour
// each returns [ramp, step] for a pixel of the coat (M the metal's ramp, U the cloth under it, T the trim, hi how much is made of it)
const SHAPES = {
  // quilted: channels down the skirts and the trunk, rings round the sleeves; a richer one is cross-stitched into squares
  jack: (c, L) => { if (c.sleeve) return [L.M, rows(c, 4)[1] < 0.22 ? c.i - 1 : c.i]; if (c.trunk) return [L.M, cols(c, 3)[1] < 0.24 || (L.tier >= 6 && rows(c, 3)[1] < 0.16) ? c.i - 1 : c.i];
    return [L.M, cols(c, 3)[1] < 0.2 || (L.tier >= 6 && rows(c, 5)[1] < 0.14) ? c.i - 1 : c.i]; },
  // mail: rows of rings, a step of light apart
  mail: (c, L) => [L.M, c.i < 1 ? 0 : c.i + (rows(c, c.skirt ? 13 : 8)[0] & 1) - (L.bright ? 1 : 0)],
  // a brigandine: cloth over plates, a seam at every row of them and the rivet heads along it
  brig: (c, L) => { if (c.sleeve) return [L.M, c.i]; const [r, yl] = rows(c, c.skirt ? 5 : 3); if (yl > 0.2) return [L.M, c.i]; return Math.abs(cols(c, 2)[1] - 0.5) < 0.2 ? (L.tier < 5 ? [L.M, c.i + 1] : [L.T, 2]) : [L.M, c.i - 1]; },   // (in tidy columns; a poor one's rivets are a step off its cloth, a rich one's are the trim)
  // a breastplate over cloth: the plate with its ridge, a fauld at the hip, a pauldron and an elbow cop, cloth skirts
  cuirass: (c, L) => { if (c.trunk) return [L.M, c.t < 0.1 ? c.j : c.j + 1 + L.pl + (c.f > 0.12 && c.f < 0.42 ? 1 : 0)];
    if (c.sleeve) return c.t < 0.3 ? [L.M, c.t > 0.25 ? c.j : c.j + 1 + L.pl] : Math.abs(c.t - 0.52) < 0.07 ? [L.M, c.j + 1] : [L.U, c.i];
    return c.t < 0.13 ? [L.M, c.j + 1 + L.pl] : c.t < 0.17 ? [L.M, 0] : [L.U, c.i]; },
  // scales: rows of plates, each with its lit lip and the shadow it throws on the row below, the seams staggered
  scale: (c, L) => { const [r, yl] = rows(c, c.skirt ? (L.bright ? 4.6 : 5.8) : c.sleeve ? 4 : 3.6), seam = c.skirt && !c.far && Math.abs(cols(c, 2, (r & 1) * 0.5)[1] - 0.5) > 0.4; return [L.M, c.j + L.pl + (yl < 0.24 || seam ? -1 : yl > 0.74 ? 1 : 0)]; },
  // lamellar: taller plates laced in rows; one row of the lacing is in the trim's cloth
  lamellar: (c, L) => { const [r, yl] = rows(c, c.skirt ? 4 : 3); if (yl < 0.16) return r === 1 && !c.sleeve ? [L.TC, c.j + 1] : [L.M, Math.max(0, c.j - 1 + L.pl)]; return [L.M, c.j + L.pl + (!c.sleeve && cols(c, 3)[1] < 0.18 ? -1 : yl > 0.8 ? 1 : 0)]; },
  // a robe: one cloth, an orphrey down the front, a broad border and deep cuffs in the trim's cloth
  robe: (c, L) => { if (c.sleeve) return [c.t > 0.7 ? L.TC : L.M, c.i]; if (c.trunk) return [c.f > 0.45 ? L.TC : L.M, c.i];
    return c.t > 0.76 || (c.t > 0.66 && c.t < 0.7) || (c.p === 2 && c.f > 0.55) ? [L.TC, c.i] : [L.M, c.i]; },
  // a coat of plates: big plates under cloth, their edges showing, a rivet in each
  coat: (c, L) => { if (c.sleeve) return [L.M, c.i]; const [, yl] = rows(c, c.skirt ? 3 : 2), xl = cols(c, 2)[1]; return !c.far && xl > 0.42 && xl < 0.62 && yl > 0.22 && yl < 0.36 ? [L.T, 2] : [L.M, yl < 0.12 || xl < 0.14 ? c.i - 1 : c.i]; },
  // full plate: a bright breast, tassets in three great lames, laminated arms under a pauldron
  harness: (c, L) => { if (c.trunk) return [L.M, c.t < 0.1 ? c.j : c.j + 1 + L.pl + (c.f > 0.12 && c.f < 0.42 ? 1 : 0)];
    if (c.sleeve) { if (c.t < 0.3) return [L.M, c.t > 0.25 ? c.j : c.j + 1 + L.pl]; const yl = rows(c, 5)[1]; return [L.M, c.j + L.pl - 1 + (yl < 0.28 ? 0 : yl > 0.7 ? 2 : 1)]; }
    const [r, yl] = rows(c, 3); return [L.M, yl < 0.1 ? 0 : yl > 0.8 ? c.j + 2 + L.pl : c.j + L.pl + (r === 0 ? 1 : 0) - (c.p === 1 && Math.abs(c.f) < 0.1 ? 1 : 0)]; },
  // a tabard over mail: two tinctures, parted one of four ways by the piece itself
  tabard: (c, L) => { if (c.sleeve) return ['ENV.iron', c.i < 1 ? 0 : c.i + 1 + (rows(c, 8)[0] & 1)]; const k = L.div ?? L.h % 4; let two;
    if (k === 0) two = c.skirt ? cols(c, 4)[0] & 1 : c.f > 0;                                   // paly
    else if (k === 1) two = c.f > 0;                                                             // per pale
    else if (k === 2) two = c.skirt && c.t > 0.48;                                               // per fess
    else two = (c.f > 0) !== (c.skirt && c.t > 0.48);                                            // quarterly
    return two ? [L.U, c.i + 1] : [L.M, c.i + (L.bright ? 0 : 1)]; },
  // the Ossuary Hauberk: ribs wired over the chest, bone on bone; the skirts are plain bone with a seam or two
  ribs: (c, L) => { if (c.trunk) return [L.M, c.j + (rows(c, 4)[1] < 0.36 ? 0 : 1)]; if (c.sleeve) return [L.M, c.j + (rows(c, 4)[1] < 0.3 ? 0 : 1)]; return [L.M, rows(c, 3)[1] < 0.08 ? c.j : c.j + 1 - (c.i < 1 ? 1 : 0)]; },
  // the Moonsteel Harness: lames shading from night through blue to silver at the hem
  moon: (c) => { let R = 'GARRISON.star', i = c.j + 2;
    if (c.skirt) { if (c.t > 0.86) { R = 'ARMS.silver'; i = c.t < 0.9 ? 0 : c.j + 1; } else { const [r, yl] = rows(c, 5.8), seam = !c.far && Math.abs(cols(c, 2, (r & 1) * 0.5)[1] - 0.5) > 0.4, b = r < 2 ? 2 : r < 4 ? 1 : 0; R = r < 2 ? 'GARRISON.star' : r < 4 ? 'ENV.glass' : 'ARMS.silver'; i = b + c.j + (yl < 0.24 || seam ? -1 : yl > 0.74 ? 1 : 0); } }
    else if (c.sleeve) { if (c.t < 0.3) { R = 'ENV.glass'; i = c.j + 1; } else if (c.t > 0.86) { R = 'ARMS.silver'; i = c.j; } else { const yl = rows({ t: c.t - 0.3 }, 5.4)[1]; i = c.j + 1 + (yl < 0.3 ? 0 : yl > 0.7 ? 2 : 1); } }
    else if (c.t > 0.9) { R = 'ARMS.silver'; i = c.j; }
    return [R, i]; },
};
// one more thing a piece carries (laid over its pattern)
const DETAILS = {
  plain: () => null,
  belt: (c, L) => (c.skirt && c.t < 0.09 ? [L.TC, c.i + 1] : null),                                                   // a girdle of the trim's cloth under the belt
  cross: (c, L) => (c.skirt && !c.far && ((Math.abs(c.f) < 0.2 && c.t > 0.2 && c.t < 0.72) || (Math.abs(c.t - 0.38) < 0.055 && Math.abs(c.f) < 0.62)) ? [L.TC, c.i + 1] : null),
  studs: (c, L) => { if (!c.skirt || c.far || c.t < 0.74 || c.t > 0.84) return null; return Math.abs(cols(c, 3)[1] - 0.5) < 0.22 ? [L.T, 3] : null; },   // a row of studs above the hem
  sash: (c, L) => (c.trunk && Math.abs(c.t - 0.55 - c.f * 0.3) < 0.1 ? [L.TC, c.i + 1] : c.p === 2 && c.f < -0.35 && c.t < 0.46 ? [L.TC, c.i] : null),   // across the chest, its end hanging at the hip
  pauldrons: (c, L) => (c.sleeve && c.t < 0.32 ? (L.tier < 6 ? [L.M, c.t > 0.26 ? c.j : c.j + 1] : [L.shape === 'robe' || L.shape === 'jack' || L.shape === 'tabard' ? L.TM : L.M, c.t > 0.26 ? c.j : c.j + 2]) : null),
  fauld: (c, L) => { if (!c.skirt || c.t > 0.3) return null; const yl = rows(c, 6.6)[1]; return [L.shape === 'robe' || L.shape === 'jack' || L.shape === 'tabard' ? L.TM : L.M, yl < 0.2 ? 0 : yl > 0.72 ? c.j + 3 : c.j + 2]; },
};

// ---------------------------------------------------------------- what the best of them do (the cloth's part; src/coatfx.js does the air's)
// each: cloth(c, L) -> [ramp, step] or null over everything else, n phases at `rate` ticks, a glow, a trail and motes
const flameEdge = (c, ph, n, lo, span) => lo + span * (0.5 + 0.5 * Math.sin(c.f * 4.2 + (ph / n) * 6.283 + c.p * 1.7)) * (0.6 + 0.4 * Math.sin(c.f * 9 - (ph / n) * 12.566));
// a star worked into the cloth: a small cross in one cell in five of a coarse grid, coming and going
const star = (c, ramp, seed) => { const nx = c.far ? 1.5 : 3, ny = c.skirt ? 6 : c.sleeve ? 3 : 3.4, x = ((c.f + 1) / 2) * nx, y = c.t * ny, gx = Math.floor(x), gy = Math.floor(y), h = hash2(gx + c.p * 7, gy, seed); if (h > 0.24) return null;
  const u = Math.abs(x - gx - 0.5), v = Math.abs(y - gy - 0.5), tw = (Math.floor(h * 400) + c.ph) % 8; if (tw > 5 || !((u < 0.14 && v < 0.4) || (v < 0.14 && u < 0.4))) return null; return [ramp, tw < 2 ? 5 : 4]; };
const THEMES = {
  sun: { n: 12, rate: 5, glow: 'ENV.gold', trail: ['ENV.gold', 4, 2], cloth: (c) => (fr(down(c) * 1.6 - c.ph / 12) < 0.11 ? [null, c.i + 1] : null) },
  stars: { n: 8, rate: 9, glow: 'GARRISON.starfire', trail: ['GARRISON.starfire', 3, 1], cloth: (c) => star(c, 'GARRISON.starfire', 3) },
  halo: { n: 8, rate: 9, glow: 'ENV.gold', trail: ['ENV.gold', 4, 2], cloth: (c) => (c.skirt && c.t > 0.8 && c.t < 0.87 ? ['ENV.gold', c.j + 2] : star(c, 'ENV.gold', 5)) },
  ember: { n: 8, rate: 4, glow: 'ARMS.ochre', trail: ['ARMS.ochre', 4, 2], cloth: (c) => { if (!c.skirt) return null; const e = flameEdge(c, c.ph, 8, 0.58, 0.2); return c.t > e ? ['ENV.flame', cl(Math.floor((c.t - e) * 14), 0, 4)] : c.t > e - 0.05 ? ['ARMS.ember', 0] : null; } },
  candle: { n: 8, rate: 4, glow: 'ARMS.ivory', trail: ['ARMS.ivory', 3, 1], cloth: (c) => { if (!c.skirt) return null; const e = flameEdge(c, c.ph, 8, 0.74, 0.14); return c.t > e ? ['ENV.glassG', cl(2 + Math.floor((c.t - e) * 16), 2, 4)] : null; } },
  gravefire: { n: 8, rate: 5, glow: 'HERO.verdigris', trail: ['ENV.verdigris+HERO.verdigris', 5, 3], cloth: (c) => { if (!c.skirt) return null; const e = flameEdge(c, c.ph, 8, 0.6, 0.2); return c.t > e ? ['ENV.verdigris+HERO.verdigris', cl(3 + Math.floor((c.t - e) * 10), 3, 5)] : null; } },
  forge: { n: 6, rate: 7, glow: 'ARMS.linen', trail: ['ARMS.linen', 3, 1], cloth: (c) => { if (!c.skirt || c.t < 0.5) return null; const [, yl] = rows(c, 4); if (yl > 0.2) return null; return ['ENV.flame', [0, 1, 2, 2, 1, 0][c.ph % 6] + (c.j > 1 ? 1 : 0)]; } },
  smoke: { n: 12, rate: 6, glow: 'ZOMBIE.shroud', trail: ['ZOMBIE.shroud', 3, 1], cloth: (c) => { if (!c.skirt || c.t < 0.4) return null; const w = fr(c.t * 2.4 + c.ph / 12 + 0.09 * Math.sin(c.f * 4 + c.p)); return w < 0.2 * (c.t - 0.3) * 2.2 ? ['ARMS.ray', cl(c.j + (c.t > 0.8 ? 2 : 1), 1, 3)] : null; } },
  shroud: { n: 10, rate: 6, glow: 'GARRISON.oath', trail: ['GARRISON.oath', 3, 1], cloth: (c) => { if (!c.skirt) return null; const e = 0.66 + 0.1 * Math.sin(c.f * 3 + (c.ph / 10) * 6.283); return c.t > e ? ['GARRISON.oath', cl(1 + Math.floor((c.t - e) * 12), 1, 4)] : null; } },
  moon: { n: 16, rate: 4, glow: 'ARMS.silver', trail: ['ENV.glass', 5, 3], cloth: (c) => (Math.abs(down(c) - c.ph / 15) < 0.07 ? [null, c.i + 1] : null) },
  tide: { n: 12, rate: 5, glow: 'ARMS.teal', trail: ['ARMS.teal', 4, 2], cloth: (c) => { const w = fr(down(c) * 2.6 - c.ph / 12 + 0.07 * Math.sin(c.f * 3.2)); return w < 0.16 ? ['GARRISON.oath', cl(c.j + 1, 1, 3)] : w < 0.3 ? ['ARMS.teal', c.j + 2] : null; } },
  rose: { n: 1, rate: 60, glow: 'FOLK.pink', trail: ['FOLK.pink', 4, 2], cloth: () => null },
  storm: { n: 10, rate: 3, glow: 'GARRISON.storm', trail: ['GARRISON.storm', 3, 1], cloth: (c) => { if (c.ph > 3) return null; const z = 0.55 * Math.sin(down(c) * 17 + c.ph * 2.1) + 0.25 * Math.sin(down(c) * 41 + c.p); return Math.abs(c.f - z) < (c.far ? 0.5 : 0.24) ? ['GARRISON.storm', c.ph < 2 ? 4 : 3] : null; } },
  polish: { n: 16, rate: 4, glow: 'HERO.steel', trail: ['HERO.steel', 4, 2], cloth: (c) => (Math.abs(down(c) - c.ph / 15) < 0.06 ? [null, c.i + 1] : null) },
  flake: { n: 1, rate: 60, glow: 'ZOMBIE.rust', trail: ['ZOMBIE.rust', 4, 2], cloth: () => null },
  bell: { n: 16, rate: 5, glow: 'ENV.verdigris+HERO.verdigris', trail: ['ENV.verdigris+HERO.verdigris', 4, 2], cloth: (c) => (c.ph < 8 && Math.abs(down(c) - c.ph / 7) < 0.07 ? [null, c.i + 1] : null) },
};
const THEME_OF = { gold: 'sun', obsidian: 'stars', copper: 'ember', iron: 'forge', leather: 'smoke', linen: 'shroud', silver: 'moon', teal: 'tide', plum: 'rose', blued: 'storm', steel: 'polish', rust: 'flake', verdigris: 'gravefire', bronze: 'bell' };
// a few are named for what they do
const SIGNED = { armour51: 'bell', armour57: 'tide', armour60: 'halo', armour59: 'candle', moonplate: 'moon' };
// and a few are not what their metal would make them: the Candlemas cuirass is wax-red lacquer with its gold kept to the edges, the Penitent wears ash
const OVER = { armour59: { M: 'GARRISON.ember', U: 'FOLK.black' }, armour58: { M: 'FOLK.grey', U: 'FOLK.black', div: 2 } };
const FIRE = new Set(['ember', 'forge', 'candle']);
// the pieces the road began with have no `parts` on them: what they are made of, for their coats
const OLD_COATS = { jack: { shape: 'jack', detail: 'plain', metal: 'linen', trim: 'iron', tier: 0 }, mail: { shape: 'mail', detail: 'belt', metal: 'iron', trim: 'iron', tier: 2 }, brigandine: { shape: 'brig', detail: 'plain', metal: 'plum', trim: 'gold', tier: 5 },
  bonecoat: { shape: 'ribs', detail: 'plain', metal: 'ivory', trim: 'silver', tier: 7 }, cuirass: { shape: 'cuirass', detail: 'fauld', metal: 'steel', trim: 'brass', tier: 9 }, moonplate: { shape: 'moon', detail: 'plain', metal: 'obsidian', trim: 'silver', tier: 15 } };

const COATS = new Map();
export function coatLookOf(id) {
  if (COATS.has(id)) return COATS.get(id); const it = ALL_ARMOUR[id]; let look = null;
  if (it && (it.parts || OLD_COATS[id])) {
    const p = it.parts || OLD_COATS[id], tier = it.tier ?? OLD_COATS[id].tier, h = hashS(id);
    const tk = SIGNED[id] || THEME_OF[p.metal], full = tier >= 15, light = !full && (tier >= 12 || it.rare), TH = (full || light) && THEMES[tk];
    const bright = BRIGHT.has(p.metal), dark = DARK.has(p.metal), plate = PLATE.has(p.shape) || p.shape === 'moon';
    const L = { shape: p.shape, tier, h, M: (tier < 5 && MUTED[p.metal]) || METAL[p.metal], T: TRIM[p.trim], TC: TCLOTH[p.trim], TM: TRIM[p.trim] === 'ARMS.ebony' ? 'ENV.iron' : TRIM[p.trim], U: UNDER[p.trim], bright, pl: tier >= 8 && !bright ? 1 : 0 };
    if (L.U === L.M || (p.metal === 'plum' && p.trim === 'crimson') || (p.metal === 'obsidian' && p.trim === 'ebony') || (p.metal === 'teal' && p.trim === 'copper')) L.U = p.metal === 'linen' ? 'FOLK.slate' : 'ARMS.linen';   // the second cloth must part from the first
    if (full && FIRE.has(tk)) L.U = 'FOLK.black';   // what burns is charred
    Object.assign(L, OVER[id]);
    if (L.TC === L.M) L.TC = L.U;
    const shape = SHAPES[p.shape], detail = DETAILS[p.detail] || DETAILS.plain;
    const sheen = !full && plate && tier >= 7, co = p.metal === 'steel' && tier < 5 ? 1 : bright && !plate && tier < 6 ? -1 : 0, collar = p.metal === 'plum' || p.metal === 'obsidian';
    const border = tier >= 5 && p.shape !== 'robe' && p.shape !== 'moon', dag = tier >= 10, cuffs = tier >= 7 && !plate && p.shape !== 'robe';
    look = { key: id, base: L.M, trim: L.T, lining: L.U, tier,
      phase: full ? (t) => Math.floor(t / TH.rate) % TH.n : sheen ? (t) => { const n = Math.floor((t % 220) / 3); return n < 14 ? n : -1; } : null,
      shade: (c) => {
        if (full) { const s = TH.cloth(c, L); if (s) { if (s[0]) return s; const u = look.under(c); return [u[0], u[1] + (s[1] - c.i)]; } }
        const u = look.under(c); if (sheen && c.ph >= 0 && Math.abs(down(c) - c.ph / 13) < 0.06) u[1]++; return u; },
      under: (c) => {
        if (border && c.skirt) { const e = dag ? 0.84 + 0.07 * Math.abs(fr(((c.f + 1) / 2) * (c.far ? 2 : 4)) - 0.5) * 2 : 0.86; if (c.t > e) return [L.TC, c.i + 1]; if (dag && c.t > 0.74 && c.t < 0.78) return [L.TC, c.i + 1]; }
        if (cuffs && ((c.sleeve && c.t > 0.8) || (c.trunk && c.t > 0.9))) return [L.TC, c.i + 1];
        if (collar && c.trunk && c.t > 0.86) return ['FOLK.black', c.i + 1];   // a dark collar, so a coat near his scarf's colour does not swallow it
        const r = detail(c, L) || shape(c, L); if (r[0] === L.M) { r[1] += co; if (dark && !plate && c.i >= 2) r[1]++; } return r; },
      fx: TH ? { theme: tk, full, glow: TH.glow, dim: !full, trail: full ? TH.trail : null } : null };
  }
  COATS.set(id, look); return look;
}

// ---------------------------------------------------------------- boots
// the shaft runs knee (t 0) to ankle (1), f +1 down the shin and -1 at the calf; a foot runs heel (0) to toe (1), f +1 at the sole
const HOSE = 'HERO.trouser';
const hose = (c) => [HOSE, cl(c.i - 1, 0, 3)];
const BOOTS = {
  tall: (c, L) => [L.M, c.shaft && c.t < 0.14 ? c.i + 1 : c.i],                                                  // to the knee, a turned top
  boot: (c, L) => (c.shaft && c.t < 0.3 ? hose(c) : [L.M, c.shaft && c.t < 0.4 ? c.i + 1 : c.i]),                // to the calf
  shoe: (c, L) => (c.shaft && c.t < 0.72 ? hose(c) : [L.M, c.i]),                                                // hose to the ankle, a low shoe
  greave: (c, L) => (c.shaft ? (c.t < 0.1 ? [L.M, c.i + 1] : c.f > -0.15 && c.t < 0.86 ? [L.M, c.i + (c.f > 0.5 ? 1 : 0)] : ['FOLK.black', c.i + 1]) : ['FOLK.black', c.i + 1]),   // a plate down the shin over black leather
  sabaton: (c, L) => { const yl = rows(c, c.shaft ? 4 : 3)[1]; return [L.M, yl < 0.2 ? c.i - 1 : yl > 0.74 ? c.i + 1 : c.i]; },                                            // lames, knee to toe
  sandal: (c, L) => { if (c.foot) return [L.M, c.i]; return (c.t > 0.14 && c.t < 0.3) || (c.t > 0.52 && c.t < 0.68) || c.t > 0.88 ? [L.M, c.i] : hose(c); },              // two broad straps over hose, a whole shoe
  wrapped: (c, L) => (c.foot ? [L.M, c.i] : [L.M, c.i + (fr(c.t * 4.4 + c.f * 0.45) < 0.5 ? 0 : -1)]),                                                                // puttees wound to the knee
  poulaine: (c, L) => (c.foot ? (c.t > 0.66 ? [L.T, c.i] : [L.M, c.i + 1]) : c.t < 0.5 ? hose(c) : [L.M, c.i]),                                                         // a soft long-toed shoe, the toe in the trim
};
const BOOT_DETAILS = {
  plain: () => null,
  buckle: (c, L) => (c.shaft && c.t > 0.74 && c.t < 0.86 ? [L.T, c.f > 0.2 ? 3 : 1] : null),                      // a strap at the ankle, the buckle on the shin
  spur: (c, L) => (c.foot && c.t < 0.2 && c.f < 0.4 ? [L.T, 3] : null),
  cuff: (c, L) => (c.shaft && c.t < 0.2 ? [L.TC, c.i] : null),
  laces: (c, L) => (c.shaft && c.f > 0.35 && c.t > 0.2 && c.t < 0.86 ? (fr(c.t * 5) < 0.45 ? [L.T, 2] : [L.M, c.i - 1]) : null),
  studs: (c, L) => (c.foot && c.f > 0.45 ? (fr(c.t * 3) < 0.5 ? [L.T, 3] : [L.M, 0]) : null),                    // hobnails along the sole
  wing: (c) => (c.shaft && c.f < -0.1 && c.t > 0.5 && c.t < 0.9 ? ['ARMS.ivory', fr(c.t * 6) < 0.5 ? 3 : 2] : null),   // a wing at the heel
};
// the air's part is by what the boots give him (src/coatfx.js): speed streaks, a leaper's feathers, sparks, coins
const GIFT_FX = { speed: 'dash', jump: 'feather', quick: 'spark', thorns: 'spark', gold: 'coin', firm: 'stomp', con: 'ember', lck: 'clover' };
const SOLE = { dash: 'ENV.glass', feather: 'ARMS.silver', spark: 'ENV.flame', coin: 'ENV.gold', stomp: 'ARMS.ash', ember: 'ARMS.ember', clover: 'ARMS.jade' };
const BOOT_MUTED = { bronze: 'GARRISON.hide', silver: 'ARMS.ray', steel: 'FOLK.slate' }, BOOT_DARK = new Set(['black', 'horn', 'iron', 'plum', 'leather']);
const OLD_BOOTS = { gravetreads: { shape: 'tall', detail: 'studs', metal: 'black', trim: 'iron', tier: 3, fx: 'stomp' }, hareboots: { shape: 'boot', detail: 'cuff', metal: 'ash', trim: 'brass', tier: 5, fx: 'dash' },
  bellboots: { shape: 'greave', detail: 'buckle', metal: 'bronze', trim: 'brass', tier: 8, fx: 'ember' }, featherstep: { shape: 'boot', detail: 'wing', metal: 'linen', trim: 'silver', tier: 12, fx: 'feather' } };
const BLOOKS = new Map();
export function bootLookOf(id) {
  if (BLOOKS.has(id)) return BLOOKS.get(id); const it = ALL_BOOTS[id]; let look = null;
  if (it && (it.parts || OLD_BOOTS[id])) {
    const p = it.parts || OLD_BOOTS[id], tier = it.tier ?? OLD_BOOTS[id].tier;
    const L = { tier, M: (tier < 5 && BOOT_MUTED[p.metal]) || METAL[p.metal === 'leather' ? 'oxblood' : p.metal], T: TRIM[p.trim], TC: TCLOTH[p.trim] };
    const shape = BOOTS[p.shape], detail = BOOT_DETAILS[p.detail] || BOOT_DETAILS.plain, metal = ['steel', 'iron', 'bronze', 'silver'].includes(p.metal);
    const gift = OLD_BOOTS[id] ? null : ['speed', 'jump', 'quick', 'thorns', 'gold', 'firm', 'lck', 'con'].find((g) => typeof it[g] === 'number'), fxk = (OLD_BOOTS[id] && OLD_BOOTS[id].fx) || GIFT_FX[gift] || 'stomp';
    const full = tier >= 15, light = !full && (tier >= 10 || it.rare || !!OLD_BOOTS[id]), cap = tier >= 6, glint = metal && tier >= 4, dim = ['steel', 'silver', 'linen', 'ash'].includes(p.metal), darkM = BOOT_DARK.has(p.metal);   // the pale ones a step down, so his feet do not outshine him
    look = { key: id, base: L.M, trim: L.T, tier,
      shade: (c) => {
        if (full && c.foot && c.f > 0.35) return [SOLE[fxk], 2 + ((c.ph + Math.floor(c.t * 3)) & 1)];            // the sole alight
        if (full && c.shaft && c.t > 0.8 && c.t < 0.9) return [SOLE[fxk], 3];                                    // and a band of the same light at the ankle
        const d = detail(c, L); if (d) return d;
        if (cap && c.foot && c.t > 0.7 && c.f < 0.4 && p.shape !== 'poulaine' && p.shape !== 'sandal') return [metal ? L.M : L.T, metal ? c.i + 1 : 2];   // a toe cap
        if (tier >= 3 && c.foot && c.f > 0.5) return [L.M, 0];                                                    // a dark sole
        const s = shape(c, L); if (s[0] === L.M) { if (dim) s[1]--; if (glint && c.shaft && c.f > 0.55) s[1]++; if (darkM && c.shaft && c.t < 0.09 && p.shape !== 'shoe' && p.shape !== 'boot' && p.shape !== 'poulaine') s[1] += 2; } return s; },
      phase: full ? (t) => (t >> 3) & 3 : null,
      fx: full || light ? { theme: fxk, full, glow: full ? SOLE[fxk] : null } : null };
  }
  BLOOKS.set(id, look); return look;
}
// what a look does, in a few words, for the Outfit page
const THEME_WORDS = { sun: 'GILT THAT CATCHES THE LIGHT', stars: 'STARS IN BLACK GLASS', halo: 'A SAINT\'S GOLD STARS', ember: 'A BURNING HEM', candle: 'A HEM OF CANDLE FLAME', gravefire: 'GRAVE-FIRE AT THE HEM', forge: 'SEAMS LIKE A FORGE', smoke: 'SMOKE IN THE CLOTH', shroud: 'A HEM OF GHOST-LIGHT',
  moon: 'THE MOON RUNS DOWN IT', tide: 'THE TIDE RUNS THROUGH IT', rose: 'IT SHEDS PETALS', storm: 'LIGHTNING IN THE PLATES', polish: 'MIRROR-BRIGHT', flake: 'IT SHEDS RUST', bell: 'IT TOLLS' };
const BOOT_WORDS = { dash: 'STREAKS AT A RUN', feather: 'FEATHERS ON A LEAP', spark: 'SPARKS FROM THE STONE', coin: 'GLINTS OF GOLD', stomp: 'DUST WHERE HE LANDS', ember: 'EMBERS UNDERFOOT', clover: 'GREEN MOTES UNDERFOOT' };
export const lookWords = (slot, id) => { const L = slot === 'armour' ? coatLookOf(id) : slot === 'boots' ? bootLookOf(id) : null; if (!L || !L.fx) return ''; const w = (slot === 'armour' ? THEME_WORDS : BOOT_WORDS)[L.fx.theme] || ''; return L.fx.full ? w + (slot === 'armour' ? ', A GLOW AND A TRAIL' : ', LIT SOLES') : 'A TOUCH: ' + w; };
export const COAT_IDS = () => Object.keys(ALL_ARMOUR), BOOT_IDS = () => Object.keys(ALL_BOOTS).filter((id) => bootLookOf(id));

// ---------------------------------------------------------------- repainting a frame
// q: RGBA of the frame as drawn (already mirrored if flip); m: RGBA of the same rect of the cloth map (never mirrored);
// CL / BL: the coat and boot looks (either may be null); cph / bph their phases. Returns q.
const tint = ([r, g, b]) => [(r * 0.3 + 10) | 0, (g * 0.26 + 6) | 0, (b * 0.34 + 14) | 0];   // the outline's lit edge is a tinted dark of the pixel it borders (tools/art/rig.mjs Frame.finish)
const key3 = (r, g, b) => (r << 16) | (g << 8) | b;
let FAM = null;
const families = () => { if (FAM) return FAM; FAM = new Map(); const H = PAL.HERO;
  H.coat.map(hex).forEach((c, i) => { FAM.set(key3(...c), [0, i]); if (i >= 2) FAM.set(key3(...tint(c)), [4, i]); });
  H.gold.map(hex).forEach((c, i) => FAM.set(key3(...c), [1, i])); H.lining.map(hex).forEach((c, i) => FAM.set(key3(...c), [2, i])); H.leather.map(hex).forEach((c, i) => FAM.set(key3(...c), [3, i]));
  FAM.set(key3(0x14, 0x0d, 0x1f), [5, 0]); return FAM; };
const C = { p: 0, skirt: false, sleeve: false, trunk: false, far: false, shaft: false, foot: false, t: 0, f: 0, i: 0, j: 0, ph: -1 };
export function dress(q, m, w, h, flip, CL, BL, cph = -1, bph = -1) {
  const T = families(), base = CL && rampOf(CL.base), ctrim = CL && rampOf(CL.trim, 5), lin = CL && rampOf(CL.lining, 5), btrim = BL && rampOf(BL.trim, 5);
  const glow = (CL && CL.fx && CL.fx.glow) || null, lit = glow ? new Uint8Array(w * h) : null, ink = glow ? [] : null;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = (y * w + x) * 4; if (!q[o + 3]) continue; const e = T.get(key3(q[o], q[o + 1], q[o + 2])); if (!e) continue;
    const mo = (y * w + (flip ? w - 1 - x : x)) * 4, pt = m[mo + 3] ? m[mo] : 0, fam = e[0]; let to = null;
    if (fam === 5) { if (ink) ink.push(o); continue; }
    if (fam === 0 || fam === 3) {
      const boot = pt >= 7; if (fam === 0 ? !CL : !(BL && boot)) continue;
      C.p = pt; C.skirt = pt >= 1 && pt <= 3; C.sleeve = pt === 5 || pt === 6; C.trunk = pt === 4; C.far = pt === 3 || pt === 6 || pt === 8 || pt === 10; C.shaft = pt === 7 || pt === 8; C.foot = pt === 9 || pt === 10;
      C.t = m[mo + 1] / 255; C.f = m[mo + 2] / 127 - 1; C.i = e[1]; C.j = fam === 0 ? (e[1] <= 0 ? 0 : e[1] >= 3 ? 2 : 1) : e[1]; C.ph = fam === 0 ? cph : bph;
      if (fam === 0) { if (lit) lit[y * w + x] = 1; if (!pt || boot) to = base[e[1]]; else { const s = CL.shade(C); to = rampOf(s[0])[cl(s[1], 0, 5)]; } }
      else { const s = BL.shade(C), n = s[0] === HOSE ? 4 : 5; to = rampOf(s[0], n)[cl(s[1], 0, n - 1)]; }
    } else if (fam === 4) { if (CL) to = tint(base[e[1]]); }
    else if (fam === 1) { if (pt >= 7) { if (BL) to = btrim[e[1]]; } else if (CL) to = ctrim[e[1]]; }
    else if (fam === 2) { if (CL) to = lin[Math.min(e[1] + 1, 4)]; }
    if (to) { q[o] = to[0]; q[o + 1] = to[1]; q[o + 2] = to[2]; }
  }
  // a coat that glows: the ink round it takes the light (a step up on the beat)
  if (ink) { const g = rampOf(glow)[CL.fx.dim ? 1 : (cph >= 0 ? cph : 0) % 4 === 0 ? 3 : 2]; for (const o of ink) { const k = o >> 2, x = k % w; if ((x > 0 && lit[k - 1]) || (x < w - 1 && lit[k + 1]) || (k >= w && lit[k - w]) || (k + w < lit.length && lit[k + w])) { q[o] = g[0]; q[o + 1] = g[1]; q[o + 2] = g[2]; } } }
  return q;
}
