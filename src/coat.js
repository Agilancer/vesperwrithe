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
// A boot is a dozen pixels wide and every one is a decision. The canvas: a SHAFT that runs knee (t 0) to ankle (1), f +1
// down the shin and -1 at the calf, and a FOOT that runs heel (0) to toe (1), f +1 at the sole. Standing, the shaft is
// about six pixels by seventeen and the foot nine by four, so a pair is designed on a GRID read off the cloth map:
//   the shaft's rows 2..16 (row 2 is the rounded top at the knee, three pixel rows that share t 0; the breaks between
//   the rest, BROW, fall between his pixel rows as he stands, so a line set on a row is one crisp row of pixels there),
//   its six columns (Z.x, 0 at the calf to 5 on the shin) and the three bands of the painter's light (Z.k: calf, side, shin);
//   the foot's four rows (0 the top of the instep .. 3 the sole) and, along it, the heel, the waist, the toe and its tip.
// The hero's painter also left three rings on his own boots (a lit lip under the knee, its shadow, a strap at the
// ankle). zone() finds them pixel for pixel, takes them out of the light (Z.b: the painter's step as a bare leg would
// have it) and hands them to the pair to use or not: they are the crispest lines there are, in every frame he has.
// A pair is MADE from its parts like a coat: the shape says how high it stands and how it is built (hose shows above a
// shoe, plates ride a greave, a bucket top folds over a cavalier's boot), the metal what it is made of and how that
// takes the light, the trim its hardware and second colour, the detail one more thing, and the tier how much is made of
// all of it, each step only ADDING to the one before: plain and dull at the gate, a fitting from 5, piping from 8, metal
// fittings from 11, an ornament from 12, and from 15 the whole late grammar: a worked cuff band, two metals, a lit sole
// that travels heel to toe, and the pair's own show. A set's pair is in its livery, each house built its own way.
// The off side of the leg stays in shade under every pattern (they are laid on the painter's step, never over it), so
// the leg stays a cylinder; a stuff as dark and cold as his trousers is rimmed in slate down the shin and over the toe.
import { LIVERY as SET_LIVERY } from './kit.js';   // (an import of the boots' own, kept with them: imports are hoisted)
const HOSE = 'HERO.trouser';
// what a pair is made of (a master ramp each): the first forging's ten and the second's
const BOOT_METAL = { ...METAL, leather: 'HERO.leather', morocco: 'ARMS.crimson', doeskin: 'GARRISON.birch', sealskin: 'GARRISON.tails', wolfskin: 'FOLK.grey', snakeskin: 'ARMS.jade', kid: 'ARMS.ivory', cordovan: 'ZOMBIE.boot', obsidian: 'ARMS.obsidian' };
// how a stuff is worked: plate, cloth (a quilting seam down the side), scale (rows), or hide
const BOOT_KIND = { steel: 'plate', iron: 'plate', bronze: 'plate', silver: 'plate', gold: 'plate', copper: 'plate', blued: 'plate', verdigris: 'plate', rust: 'plate', obsidian: 'plate', linen: 'cloth', plum: 'cloth', teal: 'cloth', snakeskin: 'scale' };
const BOOT_TRIM = { ...TRIM, ebony: 'ENV.iron', crimson: 'ARMS.crimson', bone: 'ARMS.ivory', verdigris: 'ENV.verdigris+HERO.verdigris' }, BOOT_TCLOTH = { ...TCLOTH, bone: 'ARMS.ivory', verdigris: 'ARMS.teal' };
// below tier 8 the loud stuffs are dull, so nothing early in the road is brighter than what comes after it
const BOOT_MUTED = { bronze: 'GARRISON.hide', silver: 'ARMS.ray', steel: 'ZOMBIE.helm', gold: 'ARMS.ochre', copper: 'GARRISON.copper', morocco: 'ZOMBIE.tabard', kid: 'ARMS.linen', verdigris: 'FOLK.teal', teal: 'FOLK.teal', snakeskin: 'GARRISON.moss', blued: 'FOLK.slate' };
const FUR = { gold: 'ARMS.ochre', brass: 'ARMS.ash', iron: 'FOLK.grey', silver: 'ARMS.ray', copper: 'ZOMBIE.rust', ebony: 'ARMS.ebony', crimson: 'ARMS.horn', bone: 'ARMS.ivory', verdigris: 'GARRISON.ash' };
// The painter's five steps of light as a stuff takes them, and a sixth: the GLINT (the moon's run down the shin, a lame's
// lip), asked for by name. A bright stuff sits a step down and keeps its top step for the glint; a bright AND loud one
// (gilt, candle gold) sits two down, so his feet never outshine his face. A stuff as dark and cold as his trousers
// (black hide, slate, sealskin, black glass) takes its lit steps in slate and steel: the rim that reads it on dark stone.
const LUT = { full: [0, 1, 2, 3, 4, 4], low: [0, 0, 1, 2, 3, 4], dim: [0, 0, 0, 1, 2, 4] };
const lumC = (q) => q[0] * 0.3 + q[1] * 0.59 + q[2] * 0.11, STUFFS = new Map();
function stuff(ramp) {   // made once the palette is here (a look may be asked for before it)
  let o = STUFFS.get(ramp); if (o) return o; let f = null;
  const make = () => { const R = rampOf(ramp, 5), a = R[3], sat = Math.max(...a) - Math.min(...a), cold = lumC(R[4]) < 80 || rampOf(HOSE, 4).some((b) => Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 46);
    const lut = cold ? LUT.full : lumC(a) > 150 && sat > 90 ? LUT.dim : lumC(R[4]) > 200 || lumC(a) > 150 ? LUT.low : LUT.full;
    f = (q) => (cold && q >= 4 ? (q >= 5 ? ['HERO.steel', 2] : ['HERO.iron', 3]) : [ramp, lut[q]]); f.cold = cold; f.pale = lumC(a) > 150; };
  o = (s) => { if (!f) make(); return f(cl(s, 0, 5)); }; o.cold = () => { if (!f) make(); return f.cold; }; o.pale = () => { if (!f) make(); return f.pale; };
  STUFFS.set(ramp, o); return o;
}
const BROW = [0.039, 0.102, 0.161, 0.233, 0.298, 0.361, 0.42, 0.486, 0.553, 0.62, 0.682, 0.745, 0.812, 0.878];
const cyl = (c) => (c.f > 0.42 ? 4 : c.f < -0.36 ? 2 : 3) - (c.far ? 1 : 0);   // the painter's light on a bare shaft
const Z = { r: 0, k: 0, x: 0, b: 0, lip: false, ul: false, strap: false, fr: 0, heel: false, toe: false, tip: false };
function zone(c) {
  if (c.shaft) { const t = c.t, cy = cyl(c); let r = 2; while (r < 16 && t >= BROW[r - 2]) r++; Z.r = r; Z.k = c.f < -0.36 ? 0 : c.f > 0.42 ? 2 : 1; Z.x = Math.min(5, Math.floor((c.f + 1) * 3));
    Z.lip = t > 0.04 && t < 0.11 && (c.i > cy || Z.k === 2); Z.ul = t > 0.1 && t < 0.21 && (c.i < cy || (Z.k === 0 && t < 0.165)); Z.strap = t > 0.74 && t < 0.87 && (c.i < cy || (Z.k === 0 && t > 0.76 && t < 0.82));
    Z.b = Z.lip || Z.ul || Z.strap ? cy : c.i; }
  else { Z.b = c.i; Z.fr = c.f < -0.36 ? 0 : c.f < 0.1 ? 1 : c.f < 0.54 ? 2 : 3; Z.heel = c.t < 0.21; Z.toe = c.t > 0.69; Z.tip = c.t > 0.76; }
}
const merlon = (c) => (Math.floor((c.f + 1) * 1.5) & 1) === 0;   // two pixels on, two off, two on across the shaft: a dagged or ragged edge
const hose = () => [HOSE, cl(Z.b - 1, 0, 3)];
const band3 = (L) => L.t(Z.k === 2 ? 4 : Z.k === 1 ? 3 : 1);     // the trim's metal round the leg: lit on the shin, dark at the calf
const glint = (c) => c.f > 0.62 && Z.r >= 6 && Z.r <= 11;        // the moon on the shin: one pixel wide, six long
// the stuff itself over a broad part: the moon's run down the shin, a cold dark stuff's slate rim, a cloth's seam, a snake's rows
const body = (c, L, d = 0) => { let s = Z.b + d; if (c.shaft) { if (glint(c)) s = Z.r === 6 || Z.r === 11 ? 4 : 5; else if (c.f > 0.62 && !c.far && L.m.cold()) s = Math.max(s, 4); else if (L.kind === 'cloth' && Z.x === 2) s--; else if (L.kind === 'scale' && (Z.r & 1) && Z.k < 2) s--; } return L.m(s); };
const foot = (c, L, m = L.m) => (Z.fr === 3 ? m(0) : Z.heel && Z.fr === 2 ? m(1) : m(Z.b + (L.kind === 'scale' && (Z.fr & 1) ? -1 : 0)));   // a dark sole that parts him from the floor, a heel under it
const TOP = { tall: 2, cavalier: 2, greave: 2, sabaton: 2, cop: 2, fur: 2, chausse: 2, wrapped: 3, spats: 3, sandal: 3, hunter: 4, buskin: 5, boot: 6, poulaine: 9, shoe: 14, clog: 15 };   // the row a pair begins at
const BOOTS = {
  // to the knee: a turned top (the top and the lip under it a step up, the lip's shadow below), a crease where it breaks at the ankle
  tall: (c, L) => (c.foot ? foot(c, L) : Z.r <= 3 ? L.m(Z.b + 1) : Z.ul ? L.m(1) : Z.r === 13 && Z.k < 2 ? L.m(Z.b - 1) : body(c, L)),
  // to the calf: hose above it, a rolled top
  boot: (c, L) => (c.foot ? foot(c, L) : Z.r < 6 ? L.h(c) : Z.r === 6 ? L.m(Z.b + 1) : Z.r === 13 && Z.k < 2 ? L.m(Z.b - 1) : body(c, L)),
  // a low shoe: hose to the ankle (banded, parted or striped on a better pair), a lit collar
  shoe: (c, L) => (c.foot ? foot(c, L) : Z.r < 14 ? L.h(c) : Z.r === 14 ? L.m(Z.b + 1) : body(c, L)),
  // a plate down the shin over leather: a knee band, the plate with its dark rim top and bottom, two straps round the calf, a leather foot
  greave: (c, L) => { if (c.foot) return L.tier >= 6 && Z.toe && Z.fr < 3 ? L.lipm(Z.b + 1) : foot(c, L, L.u);
    if (Z.r <= 2) return L.lipm(Z.b + 1); if (Z.lip) return L.m(1); if (Z.r === 16) return L.u(Z.b + 1); if (Z.k === 0) return Z.r === 6 || Z.r === 11 ? L.u(0) : L.u(Z.b + 1);
    return Z.r === 15 ? L.lipm(Z.b - 1) : body(c, L); },
  // lames, knee to toe: a cop at the knee, then each lame four rows deep: its lit lip (a glint on the shin), two rows of its face, and the ink of the gap under it
  sabaton: (c, L) => { if (c.foot) return Z.fr === 3 ? L.m(0) : (c.t > 0.34 && c.t < 0.45) || (c.t > 0.56 && c.t < 0.67) ? L.m(0) : L.m(Z.b + (Z.toe && Z.fr < 2 ? 1 : 0));
    if (Z.r <= 2) return L.lipm(Z.b + 1); const q = (Z.r - 3) & 3; return q === 3 ? L.m(0) : q === 0 ? (c.f > 0.62 ? L.lipm(5) : L.lipm(Z.b + 1)) : c.f > 0.62 && !c.far && L.m.cold() ? L.m(4) : L.m(Z.b); },
  // a sole, a heel cup and two straps over hose; a thong up the shin and three straps round the leg from it, a cuff at the ankle
  sandal: (c, L) => { if (c.foot) return Z.fr === 3 ? L.m(0) : Z.heel || (c.t > 0.3 && c.t < 0.42) || (c.t > 0.58 && c.t < 0.8) ? L.th(Z.b) : L.h(c);
    if (Z.r >= 15) return L.th(Z.b); if (Z.r < 4) return L.h(c); return c.f > 0.62 || Z.r === 5 || Z.r === 9 || Z.r === 13 ? L.th(Z.b) : L.h(c); },
  // puttees: cloth wound to the knee, the dark edge of each turn a stepped diagonal two pixels to a step, tied with a tape
  wrapped: (c, L) => { if (c.foot) return Z.fr === 3 ? L.m(0) : c.t > 0.4 && c.t < 0.52 ? L.m(Z.b - 1) : L.m(Z.b); if (Z.lip) return L.c(Z.b);
    return Z.r > 3 && (Z.r + (Z.x >> 1)) % 3 === 0 ? L.m(Z.b - 1) : body(c, L); },
  // a soft long-toed shoe to the ankle bone, its top dagged, its toe in the trim
  poulaine: (c, L) => { if (c.foot) return Z.fr === 3 ? L.m(0) : Z.toe ? L.t(Z.fr === 0 || c.t > 0.86 ? 4 : 3) : L.m(Z.b);
    return Z.r < 9 ? L.h(c) : Z.r === 9 ? (merlon(c) ? L.m(Z.b + 1) : L.h(c)) : body(c, L); },
  // a cavalier's boot: a bucket top folded over (lined, on a rich pair, in the trim's cloth), its deep shadow, a spur leather over the instep, a stacked heel
  cavalier: (c, L) => { if (c.foot) return Z.fr === 3 ? L.m(0) : Z.heel && Z.fr >= 1 ? L.m(1) : Z.fr === 0 ? L.m(Z.b + 1) : L.m(Z.b);
    if (Z.r <= 6) return L.lin(Z.b + (Z.r <= 2 ? 1 : 0)); if (Z.r === 7) return L.m(1); if (Z.r >= 15 && Z.k === 2) return L.m(Z.b + 1); return body(c, L); },
  // a hunter's boot: a padded collar, laced up the shin like a ladder, a welt and a lugged sole
  hunter: (c, L) => { if (c.foot) return Z.fr === 3 ? L.m(Math.floor(c.t * 9.2) % 3 === 2 ? 1 : 0) : Z.fr === 2 && !Z.heel ? L.m(Z.b + 1) : L.m(Z.b);
    if (Z.r < 4) return L.h(c); if (Z.r === 4) return L.m(Z.b + 1); if (Z.k === 2 && Z.r <= 13) return Z.r & 1 ? L.c(3) : L.m(1); return body(c, L); },
  // spatterdashes: a pale gaiter buttoned down the side (three buttons, each two pixels) over a dark shoe
  spats: (c, L) => { if (c.foot) return Z.fr === 3 ? L.m(0) : Z.toe || (Z.heel && Z.fr === 2) ? L.m(Z.b) : L.g(Z.b);
    if (Z.r < 3) return L.h(c); if (Z.lip) return L.g(Z.b + 1); if (Z.x === 3 && Z.r >= 5 && Z.r <= 12 && (Z.r - 5) % 3 < 2) return L.m((Z.r - 5) % 3 ? 0 : 1); return L.g(Z.b); },
  // a war boot: a cop on the knee and its rim, a splint down the shin, a band at the ankle and a capped toe, all in the trim's metal over hide
  cop: (c, L) => { if (c.foot) return L.tier >= 4 && Z.toe && Z.fr < 3 ? L.p(Z.b + 1) : foot(c, L);
    if (Z.r <= 2) return L.p(c.i + 1); if (Z.lip) return L.p(1); if (Z.k === 2 && Z.r <= 12) return L.p(Z.b); if (Z.strap) return L.p(Z.k === 0 ? 1 : 3); return body(c, L); },
  // pattens: a low shoe on a wooden sole that stands on two stilts (the dark under its waist), a sock rolled at the ankle
  clog: (c, L) => { if (c.foot) return Z.fr === 3 ? (c.t > 0.36 && c.t < 0.6 ? [L.W, 0] : [L.W, 2]) : Z.fr === 2 ? [L.W, Z.heel ? 2 : 3] : c.t > 0.3 ? L.m(Z.b) : L.h(c);
    return Z.r < 14 ? L.h(c) : Z.r === 14 ? L.c(Z.b) : body(c, L); },
  // a winter boot: a deep fur top that hangs ragged over the hide, thongs bound round the calf
  fur: (c, L) => { if (c.foot) return foot(c, L); if (Z.r <= 3) return L.f(Z.b + 1); if (Z.r === 4) return L.f(merlon(c) ? Z.b + 1 : Z.b - 1);
    if (Z.r === 5) return merlon(c) ? L.f(Z.b) : L.m(1); if (Z.r === 9 || Z.r === 12) return L.m(Z.b - 1); return body(c, L); },
  // buskins: a soft boot to the calf with a scalloped top, open down the shin over a tongue of the trim's cloth and laced across it
  buskin: (c, L) => { if (c.foot) return foot(c, L); if (Z.r < 5) return L.h(c); if (Z.r === 5) return merlon(c) ? L.m(Z.b + 1) : L.h(c);
    if (Z.k === 2 && Z.r <= 13) return Z.r & 1 ? L.t(3) : L.c(Z.b - 1); return body(c, L); },
  // mail chausses: the rings as bricks two pixels by one, each row offset from the last, a step of light apart; a strap under the knee, a leather sole
  chausse: (c, L) => { if (c.foot) return Z.fr === 3 ? L.u(1) : L.tier >= 8 && Z.toe ? L.lipm(Z.b + 1) : L.m(Z.b - (((Math.floor(c.t * 9.2) + 2 * (Z.fr & 1)) & 3) < 2 ? 0 : 1));
    if (Z.lip) return L.u(Z.b); return c.f > 0.62 && !c.far && L.m.cold() ? L.m(4) : L.m(Z.b - (((Z.x + 2 * (Z.r & 1)) & 3) < 2 ? 0 : 1)); },
};
// three things of two pixels each, three rows apart down the side from row a (buttons, rivets): -> 0 the upper pixel, 1 the lower, -1 none
const pips = (a) => (Z.x === 3 && Z.r >= a && Z.r <= Math.min(14, a + 7) && (Z.r - a) % 3 < 2 ? (Z.r - a) % 3 : -1);
// One more thing a pair carries, anchored on its own top line (L.top) or on the painter's rings. On a LOW pair (a shoe,
// pattens) each becomes a thing at the ankle, so no two shoes are the same shoe: a square buckle, a tongue, a pom, a frill.
const BOOT_DETAILS = {
  plain: (c, L) => (L.low && c.foot && Z.toe && Z.fr < 3 ? L.c(Z.b) : null),   // (a low pair's toe cap in the second colour)
  // a strap at the ankle (the painter's own ring) and a square buckle on the shin, two pixels by two
  buckle: (c, L) => (!c.shaft ? null : Z.strap && Z.k < 2 ? L.u(1) : Z.k === 2 && (Z.r === 14 || Z.r === 15) ? L.t(Z.r === 14 ? 4 : 2) : null),
  // a spur: its strap round the foot of the shaft, the neck and rowel bright at the back of the heel
  spur: (c, L) => (c.shaft ? (Z.r === 16 ? L.t(Z.k === 2 ? 3 : 1) : null) : Z.heel && Z.fr < 2 ? L.t(Z.fr === 0 ? 4 : 2) : null),
  // a cuff of the trim's cloth turned over the top (round the knee of a low shoe: a garter)
  cuff: (c, L) => (!c.shaft ? null : L.low ? (Z.lip ? L.c(Z.b + 1) : Z.ul ? L.c(1) : null) : L.top === 2 ? (Z.r <= 3 ? L.c(Z.b + (Z.r === 3 ? 1 : 0)) : Z.ul ? L.c(1) : null) : Z.r === L.top ? L.c(Z.b + 1) : Z.r === L.top + 1 ? L.c(Z.b) : Z.r === L.top + 2 ? L.c(1) : null),
  // laced up the shin: the thong crossing left and right, two pixels to a rung (on plate: three rivets; on a low pair: a tongue and its lace)
  laces: (c, L) => { if (!c.shaft) return null; if (L.low) return Z.k === 2 && Z.r >= 13 ? (Z.r === 15 ? L.t(3) : L.c(Z.b)) : null; if (Z.r <= L.top || Z.r > 13) return null;
    if (L.hard) { const k = pips(Math.max(L.top + 2, 5)); return k < 0 ? null : L.t(k ? 1 : 3); } return L.laced ? null : (Z.r & 1 ? Z.x === 3 || Z.x === 4 : Z.x >= 4) ? L.c(4) : null; },
  // hobnails: two pixels of them at the toe and two at the heel, nowhere between
  studs: (c, L) => (c.foot && Z.fr === 3 && (Z.heel || Z.tip) ? L.t(3) : L.low && c.foot && Z.toe && Z.fr < 3 ? L.t(Z.fr === 0 || c.t > 0.86 ? 3 : 2) : null),
  // a wing at the heel: two quills swept up and back from the ankle, each a stepped diagonal, lit above and shaded under
  wing: (c, L) => { if (!c.shaft || Z.x > 3) return null; const d = Z.r - Z.x; return d === 10 || (d === 12 && Z.x >= 1 && Z.x <= 2) ? [L.wing, 4 - (c.far ? 1 : 0)] : d === 11 || (d === 13 && Z.x >= 1 && Z.x <= 2) ? [L.wing, 2 - (c.far ? 1 : 0)] : null; },
  // two bands of the trim's metal round the calf (on a low pair: one, over a band of the second colour in the hose)
  bands: (c, L) => (!c.shaft ? null : L.low ? (Z.r === 13 ? band3(L) : null) : (Z.r === 7 || Z.r === 11) && Z.r > L.top ? band3(L) : null),
  // a tassel hung from the top at the shin: its knot in the metal, its threads in the cloth (on a low pair: a pom on the instep)
  tassel: (c, L) => (!c.shaft || Z.k !== 2 ? null : L.low ? (Z.r === 14 || Z.r === 15 ? L.c(Z.r === 14 ? 4 : 2) : null) : Z.r > L.top && Z.r <= L.top + 3 ? (Z.r === L.top + 1 ? L.t(4) : L.c(Z.r === L.top + 2 ? 4 : 2)) : null),
  // buttoned down the side: three buttons, each two pixels (on a low pair: one, at the ankle)
  buttons: (c, L) => { if (!c.shaft) return null; if (L.low) return Z.x === 3 && Z.r >= 14 && Z.r <= 15 ? L.t(Z.r === 14 ? 4 : 2) : null; const k = pips(Math.max(L.top + 1, 5)); return k < 0 || Z.r <= L.top ? null : L.t(k ? 2 : 4); },
  // a chain at the ankle: links as bricks two pixels by one over two rows, the second row offset
  chain: (c, L) => (c.shaft && (Z.strap || Z.r === 15) ? (((Z.x >> 1) + (Z.strap ? 0 : 1)) & 1 ? L.t(Z.k === 2 ? 4 : 3) : L.t(1)) : null),
  // boot-hose: lace spilling over the top, its edge in points (on a low pair: a frill at the ankle)
  lace: (c, L) => (!c.shaft ? null : L.low ? (Z.r === 13 && merlon(c) ? L.lace(Z.b) : null) : L.top === 2 ? (Z.r <= 3 ? L.lace(Z.b - 1) : Z.ul && merlon(c) ? L.lace(Z.b - 1) : null) : Z.r === L.top - 1 ? L.lace(Z.b - 1) : Z.r === L.top && merlon(c) ? L.lace(Z.b - 1) : null),
  // red heels
  redheel: (c) => (c.foot && Z.heel && Z.fr >= 2 ? ['ARMS.crimson', Z.fr === 3 ? 2 : 3] : null),
  // a seam down the side, unbroken, a step under the stuff (on a low pair: a welt of the trim's thread round the sole)
  stitch: (c, L) => (L.low ? (c.foot && Z.fr === 2 && !Z.heel ? L.c(3) : null) : c.shaft && Z.x === 3 && Z.r > L.top && Z.r <= 13 ? L.m(Z.b - 1) : null),
};
// a set's mark, worked small on the side of the shaft in the livery's metal (a row from the mark's top, a column 0..5 from calf to shin): -> its step, or -1.
// Every one is a single joined motif of three pixels or more, never loose points.
const MARKS = {
  cross: (r, x) => (x === 3 && r <= 3) || (r === 1 && x >= 2 && x <= 4) ? 4 : -1,                               // a grave cross
  flame: (r, x) => (r === 0 && x === 3 ? 4 : r === 1 && (x === 2 || x === 3) ? 3 : (r === 2 || r === 3) && x === 3 ? 9 : -1),   // a candle: its flame, and (9) its wax in the second colour
  feather: (r, x) => (r === 0 && x === 4) || (r === 1 && (x === 3 || x === 4)) || (r === 2 && (x === 2 || x === 3)) || (r === 3 && x === 2) ? (x + r === 4 ? 4 : 3) : -1,   // a quill laid across
  bell: (r, x) => (r === 0 && (x === 2 || x === 3) ? 4 : r === 1 && x >= 1 && x <= 4 ? 3 : r === 2 && x === 3 ? 4 : -1),         // a bell and its clapper
  shell: (r, x) => (r === 0 && x >= 1 && x <= 4 ? 4 : r === 1 && (x === 2 || x === 3) ? 3 : -1),                                   // a pilgrim's scallop
  rose: (r, x) => (r <= 1 && (x === 2 || x === 3) ? 4 - r - (x === 2 ? 1 : 0) : -1),                                               // a rose
  rib: (r, x) => ((r === 0 || r === 2) && x >= 2 ? 4 - (r >> 1) : -1),                                                             // two ribs across the shin
  eclipse: (r, x) => ((r === 0 || r === 2) && (x === 2 || x === 3) ? 3 : r === 1 && x === 2 ? 4 : -1),                             // the dark moon's lit edge, one joined crescent
};
// how each set finishes the edge under its cuff, so no two liveries are the same boot
const EDGES = { sexton: (c, L) => L.m(1), vigil: (c, L) => band3(L), rookery: () => null, founder: (c, L) => band3(L), pilgrim: (c, L) => L.m(1),
  widow: (c, L) => band3(L), ossuary: (c, L) => L.t(Z.k === 2 ? 3 : 1), starless: (c, L) => (Z.k === 2 ? L.t(3) : L.m(1)) };
// the light under a set's best pair (its livery's own; the pilgrim's dust is no light, so his is his brass)
const SET_SOLE = { sexton: 'ENV.verdigris+HERO.verdigris', vigil: 'ENV.glassG', rookery: 'ARMS.teal', founder: 'ENV.flame', pilgrim: 'GARRISON.brass', widow: 'GARRISON.rose', ossuary: 'ARMS.crimson', starless: 'GARRISON.starfire' };
// the air's part is by what the boots give him (src/coatfx.js), or by its set's livery, or its own if it is signed
const GIFT_FX = { speed: 'dash', jump: 'feather', quick: 'spark', thorns: 'spark', gold: 'coin', firm: 'stomp', con: 'ember', lck: 'clover', mend: 'dew', crit: 'spark', regen: 'dew' };
const SOLE = { dash: 'ENV.glass', feather: 'ARMS.silver', spark: 'ENV.flame', coin: 'ENV.gold', stomp: 'ARMS.ash', ember: 'ARMS.ember', clover: 'ARMS.jade', dew: 'GARRISON.frost', frost: 'ENV.ice', drip: 'ARMS.teal', thorn: 'GARRISON.hex', toll: 'GARRISON.brass', league: 'ENV.glass', moon: 'ARMS.silver', star: 'GARRISON.starfire', lamp: 'ENV.glassG' };
// what a living pair does on the shaft and the foot besides its lit sole (S its light; phases 0..5): each one thing, in two or three flat steps, every piece of it two pixels or more
const SHOW = {
  dash: (c, S) => (c.shaft && Z.k < 2 && Z.r >= 6 && Z.r <= 14 && (Z.r + 6 - c.ph) % 6 === 0 ? [S, Z.k ? 2 : 3] : null),                               // the wind's lines slipping down the calf
  league: (c, S) => (c.shaft && Z.k < 2 && Z.r >= 6 && Z.r <= 14 && (Z.r + 6 - c.ph) % 6 === 0 ? [S, Z.k ? 3 : 4] : null),
  feather: (c, S) => { if (!c.shaft || Z.x > 3) return null; const d = Z.r - Z.x, k = c.ph % 3; return d === 10 ? [S, k === 0 ? 4 : 3] : d === 11 ? [S, k === 1 ? 3 : 2] : d === 12 && Z.x >= 1 && Z.x <= 2 ? [S, k === 2 ? 4 : 3] : null; },   // a wing of light at the heel, its quills flaring in turn
  spark: (c, S) => (c.shaft && Z.strap ? [S, 1 + (c.ph & 1)] : c.shaft && c.f > 0.62 && (Z.r === 12 - (c.ph % 3) * 2 || Z.r === 13 - (c.ph % 3) * 2) ? [S, 2] : null),   // a hot band at the ankle, a spark climbing the shin
  coin: (c, S) => (c.foot && Z.toe && Z.fr < 3 ? [S, (Z.fr + c.ph) % 3 === 0 ? 4 : 3] : c.shaft && Z.strap ? [S, Z.k === 2 ? 4 : 2] : null),              // a gilt toe the light runs over, a gold band
  stomp: (c, S) => (c.foot && Z.fr === 2 ? [S, Z.heel ? 2 : 1 + (c.ph % 3 === 0 ? 1 : 0)] : null),                                                          // a sole like a slab, struck pale on the beat
  ember: (c, S) => (c.shaft && Z.r >= 16 - ((Math.floor((c.f + 1) * 1.5) + c.ph) % 3) ? [S, 2 + (16 - Z.r)] : c.foot && Z.fr === 2 ? [S, 1] : null),      // fire licking up from the ankle
  clover: (c, S) => (c.shaft && Z.r >= 6 && Z.r <= 14 && (Z.x >> 1) === (Z.r + c.ph) % 3 ? [S, Z.r % 3 === 2 ? 4 : 3] : null),                              // a green shoot winding up the leg, two pixels to a turn
  dew: (c, S) => (c.shaft && Z.r >= 13 && Z.r <= 15 && ((Z.x >> 1) + Z.r + c.ph) % 3 === 0 ? [S, 3] : null),
  set: (c, S) => (c.shaft && Z.strap ? [S, 2 + (c.ph % 3 === 0 ? 1 : 0)] : null),
};
const OLD_BOOTS = { gravetreads: { shape: 'tall', detail: 'studs', metal: 'black', trim: 'iron', tier: 3, fx: 'stomp' }, hareboots: { shape: 'boot', detail: 'cuff', metal: 'ash', trim: 'brass', tier: 5, fx: 'dash' },
  bellboots: { shape: 'greave', detail: 'buckle', metal: 'bronze', trim: 'brass', tier: 8, fx: 'ember' }, featherstep: { shape: 'boot', detail: 'wing', metal: 'linen', trim: 'silver', tier: 12, fx: 'feather' } };
// a star worked in black glass: three joined pixels (an L), -> which of the three stars a pixel is of, or -1
const star3 = () => { const at = (x0, r0) => (Z.x === x0 && (Z.r === r0 || Z.r === r0 + 1)) || (Z.x === x0 + 1 && Z.r === r0); return at(1, 6) ? 0 : at(3, 9) ? 1 : at(1, 12) ? 2 : -1; };
// the signed pairs of the second forging (src/kit.js names them): each has its own air, and a thing no other pair does
const SIGNED_BOOTS = {
  boots64: { fx: 'lamp', lit: true, over: (c) => (c.foot && Z.fr === 2 && !Z.heel ? ['ENV.glassG', 2 + ((Math.floor(c.t * 3) + 6 - c.ph) % 3)] : null) },                                    // Lamplighter's Pattens: a wick's light passing along the wood
  boots73: { fx: 'drip', over: (c, L) => (c.foot && Z.fr < 3 && Z.fr > 0 ? L.m(Z.b - 1) : c.shaft && Z.r === 12 ? ['ARMS.teal', Z.k === 2 ? 4 : 3] : c.shaft && Z.r > 12 ? L.m(Z.b - 1) : null) },   // Bog-Walker Jackboots: wet to the tide-mark, weed along it
  boots82: { fx: 'thorn', over: (c) => (c.shaft && Z.r >= 6 && Z.r <= 14 && Z.k < 2 && (Z.x >> 1) === [0, 1, 1, 0][Z.r & 3] ? ['GARRISON.hex', Z.r % 4 === 2 ? 4 : 1] : null) },                  // Thornroot Buskins: a briar wound up the calf, a bud on every turn
  boots91: { fx: 'frost', lit: true, pale: true, over: (c) => (c.foot && (Z.fr === 3 || (Z.toe && Z.fr === 2)) ? ['ENV.ice', 2 + ((Math.floor(c.t * 3) + 6 - c.ph) % 3)] : c.shaft && Z.r >= 15 && merlon(c) ? ['ENV.ice', 4] : null) },   // Rimewalkers: rime on the soles, creeping over the ankle
  boots100: { fx: 'toll', over: (c) => (c.shaft && (Z.r === 6 || Z.r === 10) ? ['GARRISON.brass', Z.k === 2 ? 5 : Z.k === 1 ? 4 : 2] : c.foot && Z.fr === 2 ? ['GARRISON.brass', Z.heel ? 2 : 3] : null) },   // Bell-Diver's Boots: brass hoops and a brass-shod sole
  boots109: { fx: 'league' },                                                                                                                                                                    // Seven-League Boots: the road's own light under them
  boots108: { fx: 'moon', grade: ['GARRISON.star', 'ENV.glass', 'ARMS.silver'], show: (c, S, L) => (c.shaft && Z.r === 4 + c.ph * 2 && Z.k >= 1 ? L.m(5) : null) },                           // Moonwake Sabatons: night at the knee, silver at the toe, the moon sliding down them
  boots112: { fx: 'ember', show: (c) => (c.shaft && Z.r >= 3 && (Z.r === 15 || Z.lip || (Z.x === 2 && (Z.r + c.ph) % 3 !== 0)) ? ['ARMS.ember', Z.r === 15 || Z.lip ? 3 : 2 + ((Z.r + c.ph) & 1)] : null) },   // Cinderwake Greaves: the fire showing at every edge of the plate
  boots114: { fx: 'feather', S: 'ARMS.ivory' },                                                                                                                                                  // Saint Corvin's Talaria: wings of light
  boots115: { fx: 'star', show: (c, S) => { if (!c.shaft || c.far) return null; const k = star3(); return k < 0 || (k + c.ph) % 3 === 2 ? null : [S, (k + c.ph) % 3 === 0 ? 4 : 2]; } },         // Nightglass Striders: three stars in the glass, each out in its turn
};
const PLATED = new Set(['greave', 'sabaton', 'chausse']), NO_CAP = new Set(['poulaine', 'sandal', 'clog', 'spats', 'sabaton', 'chausse', 'cop', 'greave']), GEMS = ['ARMS.crimson', 'ENV.glass', 'ARMS.jade', 'ENV.glassV'], WARM = new Set(['HERO.gold', 'ARMS.ochre', 'ARMS.copper', 'ENV.gold', 'GARRISON.brass', 'ENV.glassG']);
const lumOf = (ramp, i) => lumC(rampOf(ramp, 5)[i]);
const BLOOKS = new Map();
export function bootLookOf(id) {
  if (BLOOKS.has(id)) return BLOOKS.get(id); const it = ALL_BOOTS[id]; let look = null;
  if (it && (it.parts || OLD_BOOTS[id])) {
    const p = it.parts || OLD_BOOTS[id], tier = it.tier ?? OLD_BOOTS[id].tier, h = hashS(id), set = it.set || null, V = set ? SET_LIVERY[set] : null, plated = PLATED.has(p.shape), SG = SIGNED_BOOTS[id] || null, low = TOP[p.shape] >= 14;
    // a set's pair is in its livery: the hide (its plate lacquered in the hide's colour, the metal kept to its lips and edges), the second colour at its top, the metal for its hardware
    const M = V ? V.hide : (tier < 8 && !(SG && SG.pale) && BOOT_MUTED[p.metal]) || BOOT_METAL[p.metal], T = V ? V.metal : BOOT_TRIM[p.trim], TC0 = V ? V.second : BOOT_TCLOTH[p.trim], TC = TC0 === M ? (M === 'ARMS.linen' ? 'FOLK.slate' : 'ARMS.linen') : TC0;
    const M2 = WARM.has(T) ? 'ARMS.silver' : 'ENV.gold';   // the second metal of a late pair: silver against a warm trim, gold against a cold one
    const L = { tier, h, top: TOP[p.shape], low, M, T, TC, U: V ? V.hide : 'HERO.leather', W: 'ENV.wood', kind: V ? 'hide' : BOOT_KIND[p.metal] || 'hide' };
    L.m = stuff(M); L.u = stuff(L.U === M ? 'FOLK.black' : L.U); L.p = stuff(T); L.c = stuff(TC); L.g = stuff(V ? V.second : TC0 === M || TC === 'FOLK.black' ? 'ARMS.linen' : TC); L.f = stuff(V ? (set === 'widow' ? V.cloth : V.second) : FUR[p.trim]); L.t = T === 'GARRISON.starfire' ? (s) => [T, cl(s, 0, 3)] : (s) => [T, cl(s, 0, 4)]; L.t2 = (s) => [M2, cl(s, 0, 4)];   // (starfire's top step is all but white: a pair keeps under it)
    L.lipm = V && plated && tier >= 10 ? () => band3(L) : L.m;   // the lips and edges of a set's plate, in its metal from the middle of the road
    L.lace = V ? L.c : stuff('ARMS.ivory'); Object.defineProperty(L, 'wing', { get: () => (V ? T : L.m.pale() ? T : 'ARMS.ivory') });
    L.hard = plated || p.shape === 'cop'; L.laced = p.shape === 'hunter' || p.shape === 'buskin' || p.shape === 'sandal'; L.th = (s) => (V || p.detail === 'laces' || L.m.cold() ? L.c(s) : L.m(s));
    L.lin = set === 'rookery' ? L.m : tier >= 8 || V ? L.c : (s) => L.m(s + 1);
    const off = set === 'sexton' || set === 'founder' ? -1 : set === 'widow' ? 1 : 0, hc = (s) => (!V && L.c.cold() ? stuff('ARMS.ray')(s) : L.c(s));   // a set's own pitch for its second colour; and the colour worked into hose, which must part from his trousers
    // the hose over a low pair: his own at the gate; a band of the second colour from 5 (a set's from the first); parted or striped from 10 (and on a jester's at any tier)
    const loud = /Jester|Motley|Fool/.test(it.name || ''), hs = !low && p.shape !== 'poulaine' ? 0 : loud ? 4 : V ? 1 : tier >= 10 ? 2 + ((h >> 8) & 1) : tier >= 5 || p.detail === 'bands' ? 1 : 0;
    L.h = hs === 0 ? hose : hs === 1 ? () => (low && (Z.r === 12 || (Z.r === 11 && set !== 'rookery')) ? (set === 'widow' ? L.cw(Z.b + off) : hc(Z.b + off)) : hose()) : hs === 2 ? () => (Z.x >= 3 ? hc(Z.b - 1) : hose()) : hs === 3 ? () => ((Z.r & 3) < 2 ? hc(Z.b - 1) : hose()) : () => (Z.x >= 3 ? ((Z.r & 3) < 2 ? hc(Z.b) : L.t(2)) : hose());
    L.cw = V ? stuff(V.cloth) : L.c;
    const shape = BOOTS[p.shape], detail = BOOT_DETAILS[p.detail] || BOOT_DETAILS.plain;
    const gift = OLD_BOOTS[id] ? null : ['speed', 'jump', 'quick', 'thorns', 'gold', 'firm', 'lck', 'con', 'mend', 'crit', 'regen'].find((g) => typeof it[g] === 'number');
    const fxk = SG ? SG.fx : V ? 'set_' + set : (OLD_BOOTS[id] && OLD_BOOTS[id].fx) || GIFT_FX[gift] || 'stomp', S = SG && SG.S ? SG.S : V ? SET_SOLE[set] : SOLE[fxk], show = SG && SG.show ? SG.show : SHOW[V ? 'set' : fxk] || null, grade = SG && SG.grade ? SG.grade.map(stuff) : null;
    const full = tier >= 15, light = !full && (tier >= 10 || it.rare || !!OLD_BOOTS[id]), lit = full || !!(SG && SG.lit);
    // What its tier adds, each step keeping all the step before had. From 5: one fitting (a toe cap, a heel counter or a welt, by the pair). From 8: piping
    // along its top. From 11: a second fitting, and both in the trim's metal. From 12: an ornament on the side. From 15, the late grammar: a cuff band of the
    // second colour (the second metal, on plate) worked with the trim's metal two pixels at a time, a capped toe, a counter in the second metal, the lit
    // sole and the show. A relic's stone is two pixels wide and set in a band of its own. A set adds by its own ladder: cuff; edge, cap and mark from 6; the rest late.
    const fits = [0, 1, 2].map((k) => (k + h) % 3), nf = full ? 3 : tier >= 11 ? 2 : tier >= 5 ? 1 : 0, has = (k) => fits.indexOf(k) < nf, rich = tier >= 11;
    const cap = (V ? tier >= 6 : has(0)) && !NO_CAP.has(p.shape), counter = (V ? full : has(1)) && p.shape !== 'sandal' && p.shape !== 'clog', welt = !V && has(2) && p.shape !== 'clog' && p.shape !== 'hunter' && !lit;
    const piping = tier >= 8, orn = tier >= 12 && !full && !V ? (h >> 4) % 3 : -1, gem = it.rare ? GEMS[(h >> 6) & 3] : null, mark = V && tier >= 6 && L.top <= 6 ? MARKS[V.mark] : null, m0 = Math.max(L.top + 3, 7);
    const bandS = L.hard && !V ? stuff(M2) : V && set === 'widow' ? L.cw : L.c, banded = full || !!V || !!gem;
    // the rows of a pair's band: its first (the cap at the knee of a tall pair, the hose above a low one), its second, and the edge under them
    const b1 = () => (L.top === 2 ? Z.r <= 2 : low ? Z.r === 11 : Z.r === L.top), b2 = () => (L.top === 2 ? Z.r === 3 : low ? Z.r === 12 : Z.r === L.top + 1), b3 = () => (L.top === 2 ? Z.ul : low ? Z.r === 13 : Z.r === L.top + 2), crest = (c) => (L.top === 2 ? Z.r <= 2 && Math.abs(c.f) > 0.66 : low ? Z.r === 11 : Z.r === L.top);
    const trims = (c) => {
      if (c.foot) { if (Z.fr === 3) return set === 'sexton' && !lit && (Z.heel || Z.tip) ? L.t(3) : null;   // (a sexton's pair is hobnailed)
        if (set === 'ossuary' && full && Z.heel && Z.fr >= 1) return [S, 2 + ((c.ph % 3) === 0 ? 2 : 1)];     // (the ossuary's last pair: a red heel, lit)
        if (set === 'pilgrim' && tier >= 6 && !Z.toe && Z.fr <= 1) return L.c(Z.b);                           // (the pilgrim's spat over the instep)
        if (cap && Z.toe) return rich || V ? L.t(Z.fr === 0 || c.t > 0.86 ? 4 : 3) : L.m(Z.b + 1); if (counter && Z.heel && Z.fr >= 1) return full ? L.t2(Z.fr === 1 ? 3 : 1) : rich ? L.t(Z.fr === 1 ? 3 : 1) : L.m(1); if (welt && Z.fr === 2 && !Z.heel) return L.c(3); return null; }
      if (gem && b2() && (Z.x === 3 || Z.x === 4)) return [gem, Z.x === 3 ? 2 : 4];
      if (set === 'ossuary' && full && Z.r <= 3) return Z.r === 3 ? L.t(1) : stuff(V.cloth)(c.i + 1);         // (and a knee cop of bone over its rim)
      if (banded) { const one = set === 'rookery';   // the rookery wears ONE band of its sheen; the rest a cuff two rows deep
        if (b1() && !one) return crest(c) && (full || (V && tier >= 8)) ? band3(L) : bandS(Z.b + (L.top === 2 ? 0 : 1) + off);
        if (b2()) return full && merlon(c) ? L.t(Z.k === 0 ? 2 : 3) : bandS(Z.b + off);
        if (V && b3() && !low) { const e = EDGES[set](c, L); if (e) return e; } }
      else if (piping && crest(c)) return rich ? band3(L) : L.c(4);
      if (set === 'rookery' && (tier >= 6 ? !cap : false) && p.detail !== 'chain' && (Z.strap || Z.r === 15)) return BOOT_DETAILS.chain(c, L);   // (a rookery pair that cannot take a silver cap wears a silver chain)
      if (set === 'pilgrim' && tier >= 6 && Z.r >= 12 && Z.r > L.top) return L.c(Z.b);                                             // (the pilgrim's pale spat)
      if (mark && Z.r >= m0 && Z.r < m0 + 4) { const k = mark(Z.r - m0, Z.x); if (k === 9) return L.c(4); if (k >= 0) return L.t(k); }
      if (set === 'pilgrim' && tier >= 6 && Z.x === 3 && Z.r > L.top + 2 && Z.r < 12) return L.t(2);                                 // (and a seam of his brass above it)
      if (Z.r <= L.top + 2 || Z.r > 13) return null;
      if (orn === 0) return (Z.x === 3 && Z.r >= 8 && Z.r <= 10) || (Z.r === 9 && Z.k === 1) ? L.t(Z.r === 9 ? 4 : 3) : null;   // a small cross of the metal on the side
      if (orn === 1) return Z.k === 0 ? L.c(Z.b) : null;                                                                        // the calf in the second colour
      if (orn === 2) return (Z.r === 8 || Z.r === 12) && Z.k >= 1 ? L.t(Z.k === 2 ? 3 : 2) : null;                            // two chased lines
      return null;
    };
    const top = (c) => (L.top === 2 ? Z.r <= 2 && Math.abs(c.f) > 0.66 : Z.r === L.top);
    look = { key: id, base: M, trim: p.detail === 'buckle' || p.detail === 'chain' || p.shape === 'cop' ? T : M, tier, sole: lit ? S : null,
      shade: (c) => {
        zone(c); if (grade) L.m = grade[c.foot || Z.r >= 12 ? 2 : Z.r >= 7 ? 1 : 0];
        if (lit && !(SG && SG.over) && c.foot && Z.fr === 3) return [S, 2 + ((Math.floor(c.t * 3) + 6 - c.ph) % 3)];   // the sole alight: three lengths of it, the light passing heel to toe through three steps
        const s = (SG && SG.over && SG.over(c, L)) || (full && show && show(c, S, L)) || detail(c, L) || trims(c) || shape(c, L);
        return c.shaft && !c.far && s[0] === M && top(c) && L.m.cold() ? L.m(4) : s; },   // (a cold dark pair's top line, a step over his trousers)
      phase: lit ? (t) => (t >> 3) % 6 : null,
      fx: full || light ? { theme: fxk, full, glow: full ? S : null } : null };
  }
  BLOOKS.set(id, look); return look;
}
// what the icons' painter (tools/art/packs/kit.mjs) reads, so a pair's picture is made of the same stuffs as the pair
export const BOOT_ICON = { METAL: BOOT_METAL, MUTED: BOOT_MUTED, TRIM: BOOT_TRIM, TCLOTH: BOOT_TCLOTH, FUR, PLATED, SIGNED: SIGNED_BOOTS };
const BOOT_SAYS = { dash: 'STREAKS AT A RUN', feather: 'FEATHERS ON A LEAP', spark: 'SPARKS FROM THE STONE', coin: 'GLINTS OF GOLD', stomp: 'DUST WHERE HE LANDS', ember: 'EMBERS UNDERFOOT', clover: 'GREEN MOTES UNDERFOOT', dew: 'DEW WHERE HE STEPS',
  lamp: 'A WICK\'S LIGHT UNDERFOOT', drip: 'MARSH WATER AT HIS HEELS', thorn: 'BRIAR LEAVES UNDERFOOT', frost: 'RIME WHERE HE STEPS', toll: 'A RING OF BRASS WHERE HE LANDS', league: 'THE ROAD STREAMING BEHIND', moon: 'MOONLIGHT UNDERFOOT', star: 'STARS STRUCK FROM THE STONE',
  set_sexton: 'GRAVE-LIGHT AT HIS HEELS', set_vigil: 'CANDLE FLAMES UNDERFOOT', set_rookery: 'BLACK FEATHERS ON A LEAP', set_founder: 'FORGE SPARKS FROM THE STONE', set_pilgrim: 'ROAD DUST AT HIS HEELS', set_widow: 'PETALS WHERE HE STEPS', set_ossuary: 'BONE DUST UNDERFOOT', set_starless: 'STARS GOING OUT UNDERFOOT' };
// what a look does, in a few words, for the Outfit page
const THEME_WORDS = { sun: 'GILT THAT CATCHES THE LIGHT', stars: 'STARS IN BLACK GLASS', halo: 'A SAINT\'S GOLD STARS', ember: 'A BURNING HEM', candle: 'A HEM OF CANDLE FLAME', gravefire: 'GRAVE-FIRE AT THE HEM', forge: 'SEAMS LIKE A FORGE', smoke: 'SMOKE IN THE CLOTH', shroud: 'A HEM OF GHOST-LIGHT',
  moon: 'THE MOON RUNS DOWN IT', tide: 'THE TIDE RUNS THROUGH IT', rose: 'IT SHEDS PETALS', storm: 'LIGHTNING IN THE PLATES', polish: 'MIRROR-BRIGHT', flake: 'IT SHEDS RUST', bell: 'IT TOLLS' };
const BOOT_WORDS = BOOT_SAYS;   // (kept with the boots, above)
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
