// What his harness looks like on him: the coat of every piece of body armour and the boots of every pair, laid over the
// baked hero a frame at a time. Nothing of his shape changes: only pixels of the coat's own ramp, the gold's, the
// lining's and the boot leather's are repainted, each step of a ramp with a step of another master ramp, so the
// painter's light stands. A pattern needs to know where on the cloth a pixel lies: the bake writes that beside every
// frame (the cloth map, tools/art/hero.mjs CLOTH: which piece, how far along it, how far across), so a border stays on
// the hem, stripes fan with the skirts and plates ride the cloth as it flies.
//
// A look is MADE from the piece itself, the way its icon and its story are (src/kit.js `parts`): the shape gives the
// construction (a gambeson is quilted, a harness is plate, a greatcoat has its cape), the metal the ramp, the trim the
// braid and the second colour, the detail one more thing (a sash, a fur collar, frogging), and the tier how much is
// made of it: plain, dull and mended at the gate; braided, bordered and lined by the middle of the castle; figured,
// faced and dagged after it; alive at the end of it (a hem that burns, stars in black glass, the tide in a drowned
// man's coat), with a glow, things shed in the air and a trail. A relic carries a stone at its throat at any depth.
// A piece of a SET wears the set's livery whatever its parts say (src/kit.js LIVERY: cloth, second, metal, mark, air),
// so its coat, scarf and boots match; its mark is worked on the skirt and its best show sheds the livery's air.
//   coat look = { key, base, keyed (the base ramp as it is worn), trim, lining, tier, shade(c) -> [ramp, step],
//                 braid(c, g) -> [ramp, step] or null (what the painter's gold on him is: hem braid, buttons),
//                 phase(tick) -> n or -1, fx }
//   boot look = { key, base, trim, shade(c) -> [ramp, step], fx }
//   c = { p (CLOTH part), skirt, sleeve, trunk, far, shaft, foot, t (0..1 along), f (-1..1 across), i (the painter's
//         step), j (the same in three tones: shadow, body, lit), ph (phase, or -1), hot (set by a coat's shade: this
//         pixel is alight, and the ink beside it takes the glow) }
//   fx = { theme, full (the whole show) or light, glow (ramp), trail ([rim, body]), air ([shape, ramp], a set's own) }
//        (src/coatfx.js plays it)
// Ramps are 'GROUP.name' of assets/art.json's palette ('A+B' joins two short ramps, dark to light); nothing here
// invents a colour. See every coat with `node tools/outfit_sheets.mjs <out dir> coats [<old checkout>]`.
import { ALL_ARMOUR, ALL_BOOTS } from './gear.js';
import { LIVERY } from './kit.js';

let PAL = null; export const setPalette = (p) => { PAL = p; };
const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const RAMPS = new Map();
// any master ramp as n steps: a longer one is thinned evenly, a shorter gives its top step to what is left
export const rampOf = (key, n = 6) => { const k = key + '/' + n; let r = RAMPS.get(k); if (r) return r;
  let R = key.split('+').flatMap((q) => { const [g, m] = q.split('.'); return PAL[g][m]; }).map(hex); if (key.includes('+')) { const lm = (c) => c[0] * 0.2126 + c[1] * 0.7152 + c[2] * 0.0722; R = R.sort((p, q) => lm(p) - lm(q)).filter((c, i, a) => !i || lm(c) - lm(a[i - 1]) > 6); }   // two ramps joined run dark to light as one (a step all but the same as the one before is left out)
  const L = R.length;
  r = Array.from({ length: n }, (_, i) => (L === n + 1 && n === 6 ? R[i] : L > n ? R[Math.round((i * (L - 1)) / (n - 1))] : R[Math.min(i, L - 1)])); RAMPS.set(k, r); return r; };   // (a ramp of seven worn as six keeps its first six: its last step is the glare off polished metal, and a coat has none)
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
const MUTED = { gold: 'ARMS.ochre', bronze: 'GARRISON.hide', copper: 'GARRISON.copper', silver: 'ARMS.ray', steel: 'FOLK.slate' };
const BRIGHT = new Set(['steel', 'silver', 'gold', 'linen', 'ivory', 'ash']), DARK = new Set(['iron', 'obsidian', 'black', 'blued']);
const PLATE = new Set(['mail', 'cuirass', 'scale', 'lamellar', 'harness']);   // shapes that are metal to the eye: they take a sheen

// the cloths, metals and trims the second forging brought (src/kit.js FORGE2): added here, so the tables above stay as the boots read them
Object.assign(METAL, { blood: 'ARMS.crimson', jade: 'ARMS.jade', indigo: 'FOLK.indigo', frost: 'GARRISON.frost', moss: 'GARRISON.moss', latten: 'GARRISON.brass', witch: 'GARRISON.witch', shroud: 'ZOMBIE.shroud', saffron: 'GARRISON.mustard' });
Object.assign(TRIM, { ivory: 'ARMS.ivory', steel: 'HERO.steel', jade: 'ARMS.jade', starfire: 'GARRISON.starfire' });
Object.assign(TCLOTH, { ivory: 'ARMS.ivory', steel: 'ARMS.ray', jade: 'ARMS.jade', starfire: 'GARRISON.starfire' });
Object.assign(UNDER, { ivory: 'GARRISON.wine', steel: 'GARRISON.nightblue', jade: 'ARMS.horn', starfire: 'GARRISON.star' });
for (const k of ['ivory', 'frost', 'saffron', 'shroud']) BRIGHT.add(k); for (const k of ['indigo', 'witch']) DARK.add(k);

// ---------------------------------------------------------------- the coat
// How a coat is made, bottom to top:
//   1. its SHAPE lays the construction (a gambeson's channels, a harness's lames, a greatcoat's cape): few forms, each
//      at least two pixels of the cloth, so they come out as clusters and never as noise;
//   2. its DETAIL adds one more thing (a sash, pauldrons, a fur collar), and a piece of a set its livery's MARK;
//   3. its TIER builds it up: a plain hem and dull buttons at the gate; braid from tier 3; a border, a collar and a
//      lining that shows as the skirts fly from 5; cuffs from 7; a dagged or scalloped hem and a faced front from 10;
//      a touch of its theme from 12 (and on a relic at any depth); the whole show from 15;
//   4. the painter's light is kept: a pattern only ever moves a pixel a step up or down its ramp, a ramp is WORN at
//      the exposure that makes its cloth read on dark stone without outshining his face (`keyOf`), and where a dark
//      ramp runs out before the painter's crest the moon finishes it (a silver rim on shoulder and lapel).
const lum = ([r, g, b]) => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
const within = (v, a, b) => v >= a && v < b;
const tri = (v) => Math.abs(fr(v) - 0.5) * 2;   // 1 at each whole number, 0 half way between
// the step a ramp is worn at: a ramp whose body tone would sink into the wall is worn a step up, one that would glare a step down
const keyOf = (ramp) => { const b = lum(rampOf(ramp)[1]); return b < 0.075 ? 2 : b < 0.125 ? 1 : b > 0.42 || ramp === 'ARMS.silver' || ramp === 'HERO.steel' ? -1 : 0; };   // (bright steel as CLOTH is worn dark, its light kept for its edges; as plate it gets its step back)
const tops = (ramp) => { const R = rampOf(ramp); let n = 5; while (n > 0 && R[n][0] === R[n - 1][0] && R[n][1] === R[n - 1][1] && R[n][2] === R[n - 1][2]) n--; return n; };   // its last step that differs from the one before
const MOON = 'ARMS.silver';

// a device worked on the near skirt: a small picture in the cloth's own rows and columns ('#' the device, '+' its accent)
const MARKS = {
  cross: ['..#..', '.###.', '..#..', '..#..', '..#..', '..#..'], flame: ['..#..', '..#..', '.##..', '.#+#.', '##+##', '.###.'], feather: ['...##', '..#+.', '.#+..', '#+...', '#....'],
  bell: ['..#..', '.###.', '.###.', '#####', '..+..'], shell: ['.###.', '#####', '#+#+#', '.###.', '..#..'], rose: ['.##..', '#++#.', '#++#.', '.##..', '..#..', '.##..'],
  rib: ['####.', '.....', '####.', '.....', '.###.'], eclipse: ['.###.', '#...+', '#...+', '#...+', '.#++.'],
  lozenge: ['..#..', '.#+#.', '#+++#', '.#+#.', '..#..'], chevron: ['#...#', '##.##', '.###.', '..#..'], saltire: ['#...#', '.#.#.', '..+..', '.#.#.', '#...#'], crescent: ['.##..', '#....', '#....', '#....', '.##..'], key: ['.##..', '#..#.', '.##..', '..#..', '..##.', '..#..', '..##.'],
};
const BADGES = ['lozenge', 'chevron', 'saltire', 'crescent', 'key'];
// -> 1 the device, 2 its accent, 3 the plain field left round it (so it reads on a busy cloth), 0 elsewhere
const markAt = (c, bm, t0 = 0.24, f0 = -0.05) => { if (c.p !== 2) return 0; const w = bm[0].length, col = Math.floor((c.f - f0) / 0.24 + w / 2), row = Math.floor((c.t - t0) / 0.042); if (row < -1 || row > bm.length || col < -1 || col > w) return 0; const ch = row >= 0 && row < bm.length && col >= 0 && col < w ? bm[row][col] : '.'; return ch === '#' ? 1 : ch === '+' ? 2 : 3; };

// plate: the painter's steps read harder (no soft body tone between shadow and light), a step up where the metal is dark
const plate = (c, L, d = 0) => [L.M, c.i < 1 ? 0 : Math.min(c.i + L.pl + d, L.cap)];
const ridge = (c, L) => (!L.glare && within(c.f, 0.12, 0.42) ? 1 : 0);   // the breast's ridge of light (a pale metal is bright enough without it)
// mail: rows of links two pixels deep, the top of each lit, every other row's light broken into links
const mail = (c, R, dim = 0) => { if (c.i < 1) return [R, 0]; const [r, yl] = rows(c, c.skirt ? 12.5 : c.sleeve ? 8.5 : 5.5); return [R, c.i - dim - (yl < 0.5 ? (r & 1 && cols(c, c.far ? 2 : 4)[1] < 0.5 ? 1 : 0) : 1)]; };
// a cape on the shoulders: an upper layer of the cloth, its edge in shadow
const onCape = (c, lo = 0.4, hi = 0.62) => (c.sleeve && c.t < lo) || (c.trunk && c.t > hi);
const capeEdge = (c, lo = 0.4, hi = 0.62) => (c.sleeve && within(c.t, lo, lo + 0.08)) || (c.trunk && within(c.t, hi - 0.07, hi));

// ---- a pattern for every shape of armour: each returns [ramp, step] for a pixel of the coat
// (M the piece's own ramp, U the cloth under or beside it, T the trim's metal, TC the trim as cloth)
const SHAPES = {
  // quilted: channels down the skirts and the trunk, rings round the sleeves; a richer one is cross-stitched into squares
  jack: (c, L) => { if (c.sleeve) return [L.M, c.i - (c.t > 0.12 && rows(c, 4)[1] < 0.24 ? 1 : 0)]; if (c.trunk) return [L.M, c.i - (c.t < 0.84 && cols(c, 3)[1] < 0.24 ? 1 : 0)];
    return [L.M, c.i - (cols(c, 3)[1] < 0.2 || (L.tier >= 6 && rows(c, 5)[1] < 0.15) ? 1 : 0)]; },
  mail: (c, L) => mail(c, L.M, L.bright || !L.pl ? 0 : -1),
  // a brigandine: cloth over plates, a seam at every row of them and the nail heads along it in tidy pairs
  brig: (c, L) => { if (c.sleeve) return [L.M, c.i]; const [r, yl] = rows(c, c.skirt ? 5.2 : 2.6), k = c.skirt ? 0.2 : 0.26; if (yl > k * 2) return [L.M, c.i]; if (yl > k) return [L.M, c.i - 1]; return !c.far && cols(c, 3, 0.2)[1] < 0.5 ? (L.tier < 5 ? [L.M, c.i + 1] : [L.T, L.ts]) : [L.M, c.i]; },
  // a breastplate over cloth: the plate with its ridge, a fauld at the hip, a pauldron and an elbow cop, cloth sleeves and skirts
  cuirass: (c, L) => { if (c.trunk) return c.t < 0.1 ? [L.M, c.j] : plate(c, L, ridge(c, L));
    if (c.sleeve) return c.t < 0.3 ? (c.t > 0.24 ? [L.M, c.j] : plate(c, L)) : within(c.t, 0.46, 0.58) ? plate(c, L) : [L.U, c.i];
    return c.t < 0.13 ? plate(c, L) : c.t < 0.17 ? [L.M, 0] : [L.U, c.i]; },
  // scales: rows of them, each lit along its top where it comes out from under the row above, a notch of shadow between their tips
  scale: (c, L) => { const n = c.skirt ? (L.bright ? 4.6 : 5.6) : c.sleeve ? 4 : 3.4, [r, yl] = rows(c, n), u = fr(((c.f + 1) / 2) * (c.far ? 1.5 : 3) + (r & 1) * 0.5), tip = 0.62 + 1.4 * u * (1 - u);
    return [L.M, c.j + L.pl + (yl < 0.24 ? 1 : yl >= tip ? -1 : 0)]; },
  // lamellar: rows of tall plates, every row hung from the one above by a band of lacing in the trim's cloth
  lamellar: (c, L) => { const [r, yl] = rows(c, c.skirt ? 4 : c.sleeve ? 3 : 2.4); if (yl < (c.skirt ? 0.17 : 0.22)) return (r + (c.trunk ? 1 : 0)) & 1 ? [L.TC, c.j + 1] : [L.M, Math.max(0, c.j - 1 + L.pl)];
    return [L.M, c.j + L.pl + (yl < 0.42 ? 1 : yl > 0.84 ? -1 : 0)]; },
  // a robe: one cloth, an orphrey down the front, a broad border and deep cuffs in the trim's cloth
  robe: (c, L) => { if (c.sleeve) return [c.t > 0.7 ? L.TC : L.M, c.i]; if (c.trunk) return [within(c.f, 0.05, 0.42) && c.t < 0.84 ? L.TC : L.M, c.i];
    return c.t > 0.78 || within(c.t, 0.68, 0.72) || (c.p === 2 && c.f > 0.5) ? [L.TC, c.i] : [L.M, c.i]; },
  // a coat of plates: great plates under the cloth, their edges standing through it, two nails in each
  coat: (c, L) => { if (c.sleeve) return [L.M, c.i]; const [, yl] = rows(c, c.skirt ? 3 : 2), xl = cols(c, 2)[1];
    return !c.far && within(xl, 0.34, 0.66) && within(yl, 0.2, 0.34) ? [L.T, L.ts] : [L.M, c.i - (yl < 0.11 || xl < 0.13 ? 1 : 0)]; },
  // full plate: a bright breast with its ridge, tassets in three great lames, laminated arms under a pauldron
  harness: (c, L) => { if (c.trunk) return c.t < 0.1 ? [L.M, c.j] : plate(c, L, ridge(c, L));
    if (c.sleeve) { if (c.t < 0.3) return c.t > 0.24 ? [L.M, c.j] : plate(c, L); const yl = rows(c, 5)[1]; return plate(c, L, yl < 0.3 ? -1 : yl > 0.72 ? 1 : 0); }
    const [, yl] = rows(c, 4); return yl < 0.13 ? [L.M, 0] : yl > 0.8 && L.tier >= 8 ? [L.T, L.ts] : plate(c, L, yl < 0.4 ? 1 : yl > 0.8 ? -1 : 0); },
  // a tabard over mail: two tinctures, parted one of eight ways by the piece itself
  tabard: (c, L) => { if (c.sleeve) return mail(c, 'ENV.iron', -2); const k = L.div ?? (L.tier >= 6 ? L.h % 8 : L.h % 4); let two;   // (a poor man's tabard is parted the plain ways)
    if (k === 0) two = c.skirt ? cols(c, 4)[0] & 1 : c.f > 0.2;                                   // paly
    else if (k === 1) two = c.skirt ? c.f > 0 : c.f > 0.2;                                         // per pale
    else if (k === 2) two = c.skirt && c.t > 0.48;                                                 // per fess
    else if (k === 3) two = (c.skirt ? c.f > 0 : c.f > 0.2) !== (c.skirt && c.t > 0.48);           // quarterly
    else if (k === 4) two = c.skirt && rows(c, 5)[0] & 1;                                          // barry
    else if (k === 5) two = c.skirt && fr(c.t * 2.6 + (c.f + 1) * 0.55) < 0.5;                     // bendy
    else if (k === 6) two = c.skirt && within(c.t - 0.3 + Math.abs(c.f) * 0.2, 0.16, 0.34);        // a chevron
    else two = c.skirt && (cols(c, 3)[0] + rows(c, 5)[0]) & 1;                                     // chequy
    return two ? [L.U, c.i] : [L.M, c.i]; },
  // the Ossuary Hauberk: ribs wired over the chest, bone on bone; the skirts are plain bone with a seam or two
  ribs: (c, L) => { if (c.trunk) return [L.M, c.i - (c.t < 0.84 && rows(c, 4.4)[1] < 0.4 ? 2 : 0)]; if (c.sleeve) return [L.M, c.i - (c.t > 0.1 && rows(c, 5)[1] < 0.34 ? 1 : 0)]; return [L.M, c.i - (rows(c, 4)[1] < 0.1 || (c.p === 2 && within(c.f, -0.1, 0.16)) ? 1 : 0)]; },
  // the Moonsteel Harness: lames shading from night through blue to silver at the hem
  moon: (c) => { let R = 'GARRISON.star', i = c.j + 2;
    if (c.skirt) { if (c.t > 0.86) { R = 'ARMS.silver'; i = c.t < 0.9 ? 0 : c.j + 1; } else { const [r, yl] = rows(c, 5.8), b = r < 2 ? 2 : r < 4 ? 1 : 0; R = r < 2 ? 'GARRISON.star' : r < 4 ? 'ENV.glass' : 'ARMS.silver'; i = b + c.j + (yl < 0.2 ? -1 : yl > 0.74 ? 1 : 0); } }
    else if (c.sleeve) { if (c.t < 0.3) { R = 'ENV.glass'; i = c.j + 1; } else if (c.t > 0.86) { R = 'ARMS.silver'; i = c.j; } else { const yl = rows({ t: c.t - 0.3 }, 5.4)[1]; i = c.j + 1 + (yl < 0.3 ? 0 : yl > 0.7 ? 2 : 1); } }
    else if (c.t > 0.9) { R = 'ARMS.silver'; i = c.j; }
    return [R, i]; },
  // ---- the second forging's
  // a caped greatcoat: a cape over the shoulders, its edge in shadow; two rows of buttons; deep turned cuffs
  greatcoat: (c, L) => { if (capeEdge(c)) return [L.M, c.i - 1]; if (onCape(c)) return [L.M, c.i + (L.tier >= 8 && ((c.sleeve && c.t > 0.32) || (c.trunk && c.t < 0.7)) ? 0 : 1)];
    if (c.sleeve) return c.t > 0.74 ? [L.M, c.i - (c.t < 0.8 ? 1 : 0)] : [L.M, c.i]; if (c.trunk) return within(c.f, 0.4, 0.58) && rows(c, 6)[1] < 0.4 ? [L.T, L.ts] : [L.M, c.i];
    return [L.M, c.i - (c.p === 1 && within(c.f, -0.1, 0.2) ? 1 : 0)]; },
  // a duster of oiled leather: a storm flap over the shoulders, a strap at the forearm, the light sliding down its front
  duster: (c, L) => { if (c.trunk) return [L.M, c.i - (within(c.t, 0.66, 0.73) ? 1 : 0)]; if (c.sleeve) return within(c.t, 0.6, 0.7) ? (c.f > 0.2 && L.tier >= 4 ? [L.T, L.ts] : [L.M, c.i - 1]) : [L.M, c.i];
    return [L.M, c.i + (c.p === 2 && within(c.f, 0.1, 0.5) && c.t < 0.8 ? 1 : 0) - (within(c.f, -0.5, -0.28) ? 1 : 0)]; },
  // a doublet over long skirts: slashed sleeves showing the cloth beneath, tabs at the waist, the skirts in the second colour
  doublet: (c, L) => { if (c.trunk) return [L.M, c.i]; if (c.sleeve) return c.t < 0.5 && c.t > 0.06 && rows(c, 7)[0] & 1 ? [L.U, c.i + 1] : [L.M, c.i];
    return c.t < 0.2 ? (c.t > 0.12 && cols(c, 3)[1] < 0.26 ? [L.U, c.i - 1] : [L.M, c.i]) : c.t < 0.25 ? [L.U, c.i - 1] : [L.U, c.i]; },
  // a cassock: buttons from the throat to the hem, a broad band at the waist with its end hanging, a short cape piped in the trim
  cassock: (c, L) => { if (c.trunk) return c.t > 0.7 && c.t < 0.76 ? [L.TC, c.i + L.bd] : [L.M, c.i + (c.t >= 0.76 ? 1 : 0)]; if (c.sleeve) return within(c.t, 0.2, 0.27) ? [L.TC, c.i + L.bd] : [L.M, c.i + (c.t < 0.2 ? 1 : 0)];
    if (c.t < 0.11 || (c.p === 2 && c.f < -0.3 && c.t < 0.44)) return [L.TC, c.i + (c.t > 0.38 ? 0 : 1)];
    return c.p === 2 && c.f > 0.56 && rows(c, 8)[1] < 0.4 ? [L.T, L.ts] : [L.M, c.i]; },
  // brocade: one cloth figured all over with its own lighter thread, lozenge by lozenge
  brocade: (c, L) => { const [r, yl] = rows(c, c.skirt ? 6.2 : c.sleeve ? 4 : 2.8), xl = cols(c, c.far ? 1.5 : 3, (r & 1) * 0.5)[1]; return [L.M, c.i + (Math.abs(xl - 0.5) + Math.abs(yl - 0.5) < 0.36 ? 1 : 0)]; },
  // a pelisse: a coat edged in fur at the collar, the cuffs, the front and the hem
  pelisse: (c, L) => { const fur = (d = 0) => [L.fur, c.j + 1 + d]; if (c.trunk) return c.t > 0.78 ? fur() : [L.M, c.i]; if (c.sleeve) return c.t < 0.1 || c.t > 0.74 ? fur(c.t > 0.74 && c.t < 0.79 ? -1 : 0) : [L.M, c.i];
    const top = 0.84 - (cols(c, c.far ? 2 : 4)[0] & 1 ? 0.04 : 0); return c.t > top ? fur(c.t < top + 0.04 ? -1 : 0) : c.p === 2 && c.f > 0.62 ? fur() : [L.M, c.i]; },
  // splint: long strips of plate riveted to leather, down the skirts and the forearms, a plate at the breast
  splint: (c, L) => { if (c.trunk) return c.t > 0.74 ? [L.U, c.i] : plate(c, L, cols(c, 4)[1] < 0.25 ? -1 : 0); if (c.sleeve) return c.t < 0.5 ? [L.U, c.i] : cols(c, 2)[1] < 0.3 ? [L.U, c.i - 1] : plate(c, L);
    if (c.t < 0.07 || c.t > 0.9) return [L.U, c.i]; const xl = cols(c, c.far ? 2 : 4)[1]; return xl < 0.26 ? [L.U, c.i - 1] : within(rows(c, 3)[1], 0.06, 0.16) ? [L.T, L.ts] : plate(c, L); },
  // a dalmatic: two stripes from shoulder to hem, a worked panel above the hem and at the sleeve
  dalmatic: (c, L) => { if (c.sleeve) return within(c.t, 0.58, 0.76) ? [L.TC, c.i + L.bd] : [L.M, c.i]; if (c.trunk) return within(c.f, 0.02, 0.24) ? [L.TC, c.i] : [L.M, c.i];
    if (within(c.t, 0.64, 0.86) && !c.far) return c.t < 0.68 || c.t >= 0.82 ? [L.T, L.ts] : [L.TC, c.i + L.bd];
    return c.p !== 3 && (within(c.f, -0.52, -0.26) || within(c.f, 0.26, 0.52)) ? [L.TC, c.i] : [L.M, c.i]; },
};
// one more thing a piece carries (laid over its pattern)
const CLOTHY = new Set(['robe', 'jack', 'tabard', 'greatcoat', 'duster', 'doublet', 'cassock', 'brocade', 'pelisse', 'dalmatic']);   // shapes that are cloth to the eye: a piece of plate on one is in the trim's metal
const hard = (c, L, d = 0) => (CLOTHY.has(L.shape) ? [L.TM, Math.max(0, (c.i < 1 ? 0 : c.i) + d + L.tmk)] : plate(c, L, d));
const DETAILS = {
  plain: () => null,
  belt: (c, L) => (c.skirt && c.t < 0.09 ? [L.TC, c.i + L.bd] : null),                                                   // a girdle of the trim's cloth under the belt
  cross: (c, L) => { const k = markAt(c, MARKS.cross, 0.2); return k === 3 ? [L.M, c.i] : k ? [L.TC, c.i + L.bd] : null; },
  studs: (c, L) => { if (!c.skirt || c.far || !within(c.t, 0.72, 0.8)) return null; return cols(c, 3, 0.25)[1] < 0.5 ? [L.T, L.ts] : null; },   // a row of studs above the hem
  sash: (c, L) => (c.trunk && Math.abs(c.t - 0.55 - c.f * 0.3) < 0.1 ? [L.TC, c.i + L.bd] : c.p === 2 && c.f < -0.35 && c.t < 0.46 ? [L.TC, c.i] : null),   // across the chest, its end hanging at the hip
  pauldrons: (c, L) => (c.sleeve && c.t < 0.32 ? (c.t > 0.26 ? [CLOTHY.has(L.shape) ? L.TM : L.M, 0] : hard(c, L, L.tier < 6 ? 0 : 1)) : null),
  fauld: (c, L) => { if (!c.skirt || c.t > 0.3) return null; const yl = rows(c, 6.6)[1]; return yl < 0.2 ? [CLOTHY.has(L.shape) ? L.TM : L.M, 0] : hard(c, L, yl > 0.72 ? 1 : 0); },
  // ---- the second forging's
  collar: (c, L) => (c.trunk && c.t > 0.8 ? [L.TC, c.i + L.bd] : c.sleeve && c.t < 0.07 ? [L.TC, c.i] : null),          // a standing collar in the trim's cloth
  cape: (c, L) => (capeEdge(c, 0.34, 0.66) ? [L.TC, c.i - 1] : onCape(c, 0.34, 0.66) ? [L.TC, c.i + L.bd] : null),       // a shoulder cape in the trim's cloth
  facing: (c, L) => (c.p === 2 && c.f > 0.56 ? [L.TC, c.i + L.bd] : c.trunk && within(c.f, 0.04, 0.3) && c.t > 0.3 ? [L.TC, c.i] : null),   // the front edges turned back to show their facing
  frogging: (c, L) => (c.trunk && within(c.t, 0.3, 0.78) && c.f > -0.1 && rows(c, 6.4)[1] < 0.42 ? [L.T, c.f > 0.3 ? 2 : 3] : null),   // braid in bars across the chest
  slashes: (c, L) => (c.sleeve && within(c.t, 0.08, 0.5) && rows(c, 7)[0] & 1 ? [L.TC, c.i + L.bd] : null),              // the upper sleeves puffed and slashed
  fur: (c, L) => (c.trunk && c.t > 0.78 ? [L.fur, c.j + 1] : c.sleeve && (c.t < 0.08 || c.t > 0.78) ? [L.fur, c.j + (c.t > 0.78 && c.t < 0.83 ? 0 : 1)] : null),   // fur at the collar and the cuffs
  gorget: (c, L) => (c.trunk && c.t > 0.76 ? (c.t < 0.81 ? [L.TM, 0] : [L.TM, c.i + 1]) : null),                       // a plate at the throat
  badge: (c, L) => { const k = markAt(c, MARKS[BADGES[L.h % BADGES.length]], 0.26); return k === 3 ? [L.M, c.i] : k ? [k > 1 ? L.T : L.TC, k > 1 ? 3 : c.i + L.bd] : null; },   // a device on the skirt
};

// ---------------------------------------------------------------- what the best of them do (the cloth's part; src/coatfx.js does the air's)
// each: cloth(c, L) -> [ramp, step] over everything else ([null, step]: the cloth under it, moved to that step), or null;
// n phases at `rate` ticks; a glow (the ink round the cloth that is alight takes it), a trail and motes
const flameEdge = (c, ph, n, lo, span) => lo + span * (0.5 + 0.5 * Math.sin(c.f * 4.2 + (ph / n) * 6.283 + c.p * 1.7)) * (0.6 + 0.4 * Math.sin(c.f * 9 - (ph / n) * 12.566));
// a star worked into the cloth: a small cross in one cell in five of a coarse grid, coming and going
const star = (c, ramp, seed) => { const nx = c.far ? 1.5 : 3, ny = c.skirt ? 6 : c.sleeve ? 3 : 3.4, x = ((c.f + 1) / 2) * nx, y = c.t * ny, gx = Math.floor(x), gy = Math.floor(y), h = hash2(gx + c.p * 7, gy, seed); if (h > 0.24) return null;
  const u = Math.abs(x - gx - 0.5), v = Math.abs(y - gy - 0.5), tw = (Math.floor(h * 400) + c.ph) % 8; if (tw > 5 || !((u < 0.14 && v < 0.4) || (v < 0.14 && u < 0.4))) return null; return [ramp, tw < 2 ? 5 : 4]; };
// a band of light that runs down the whole of him and is gone
const sheen = (c, at, w = 0.07) => (Math.abs(down(c) - at) < w ? [null, c.i + 1] : null);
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
  moon: { n: 16, rate: 4, glow: 'ARMS.silver', trail: ['ENV.glass', 5, 3], cloth: (c) => sheen(c, c.ph / 15) },
  tide: { n: 12, rate: 5, glow: 'ARMS.teal', trail: ['ARMS.teal', 4, 2], cloth: (c) => { const w = fr(down(c) * 2.6 - c.ph / 12 + 0.07 * Math.sin(c.f * 3.2)); return w < 0.16 ? ['GARRISON.oath', cl(c.j + 1, 1, 3)] : w < 0.3 ? ['ARMS.teal', c.j + 2] : null; } },
  // petals worked into the skirts, opening one after another
  rose: { n: 8, rate: 9, glow: 'FOLK.pink', trail: ['FOLK.pink', 4, 2], cloth: (c) => { if (!c.skirt || c.t < 0.3) return null; const [gy, yl] = rows(c, 4.6), [gx, xl] = cols(c, c.far ? 1.5 : 3, (gy & 1) * 0.5), h = hash2(gx + c.p * 5, gy, 21); if (h > 0.5) return null;
    const open = (Math.floor(h * 64) + c.ph) % 8, d = Math.abs(xl - 0.5) + Math.abs(yl - 0.5); return d < (open < 5 ? 0.42 : 0.24) ? ['FOLK.pink', d < 0.16 ? 5 : open < 5 ? 3 : 2] : null; } },
  // lightning down the skirts, seldom: a stroke, its afterglow, and then the dark again
  storm: { n: 16, rate: 5, glow: 'GARRISON.storm', trail: ['GARRISON.storm', 3, 1], cloth: (c) => { const k = c.ph % 8; if (k > 1 || !c.skirt) return null; const z = 0.5 * Math.sin(c.t * 9 + (c.ph >> 3) * 2.4 + c.p) + 0.2 * Math.sin(c.t * 23 + c.p); return Math.abs(c.f - z) < (c.far ? 0.5 : 0.2) ? ['GARRISON.storm', k ? 2 : 4] : null; } },
  polish: { n: 16, rate: 4, glow: 'HERO.steel', trail: ['HERO.steel', 4, 2], cloth: (c) => sheen(c, c.ph / 15, 0.06) },
  // rust eating up from the hem in patches
  flake: { n: 8, rate: 10, glow: 'ZOMBIE.rust', trail: ['ZOMBIE.rust', 4, 2], cloth: (c) => { if (!c.skirt || c.t < 0.45) return null; const [gy] = rows(c, 9), [gx] = cols(c, c.far ? 2 : 4), h = hash2(gx + c.p * 3, gy, 31); return h < (c.t - 0.4) * 0.9 ? ['ZOMBIE.rust', 2 + ((Math.floor(h * 80) + c.ph) % 8 < 2 ? 2 : c.j > 1 ? 1 : 0)] : null; } },
  // it tolls: a ring of bronze light runs down him from the shoulders, and a fainter one after it
  bell: { n: 16, rate: 5, glow: 'GARRISON.brass', trail: ['GARRISON.brass', 4, 2], cloth: (c) => { if (c.ph > 10) return null; const d = down(c) - c.ph / 8; return Math.abs(d) < 0.035 ? ['GARRISON.brass', 4] : Math.abs(d + 0.2) < 0.03 ? ['GARRISON.brass', 2] : null; } },
  // ---- the second forging's
  // rime climbing from the hem in points, and ice in the cloth that catches the light in turn
  frost: { n: 8, rate: 9, glow: 'GARRISON.frost', trail: ['GARRISON.frost', 4, 2], cloth: (c) => { if (c.skirt) { const e = 0.72 + 0.14 * tri(((c.f + 1) / 2) * (c.far ? 1 : 2.5) + c.p * 0.3); if (c.t > e) return ['GARRISON.frost', cl(2 + Math.floor((c.t - e) * 16), 2, 5)]; } return star(c, 'GARRISON.frost', 11); } },
  // it weeps: runs of blood down the skirts, a hem that is never dry
  blood: { n: 12, rate: 5, glow: 'ENV.blood', trail: ['ENV.blood', 3, 1], cloth: (c) => { if (!c.skirt) return null; if (c.t > 0.9) return ['ENV.blood', c.j > 1 ? 3 : 2]; const [k, xl] = cols(c, c.far ? 2 : 4); if (!within(xl, 0.25, 0.75) || c.t < 0.3) return null;
    const d = 0.3 + 0.7 * fr(c.ph / 12 + hash2(k, c.p, 9)) - c.t; return d > 0 && d < 0.24 ? ['ENV.blood', d < 0.07 ? 3 : 0] : null; } },
  // a briar that climbs the skirts, its flowers opening and closing
  thorn: { n: 8, rate: 9, glow: 'ARMS.jade', trail: ['ARMS.jade', 4, 2], cloth: (c) => { if (!c.skirt || c.t < 0.2) return null; const z = 0.5 * Math.sin(c.t * 11 + c.p * 2.1), d = c.f - z, [gy, yl] = rows(c, 5);
    if (Math.abs(d) < (c.far ? 0.5 : 0.24) && within(yl, 0.3, 0.7) && (gy + c.ph) % 4 < 2) return ['FOLK.pink', (gy + c.ph) % 4 ? 3 : 4]; return Math.abs(d) < (c.far ? 0.3 : 0.15) ? ['ARMS.jade', c.j + 2] : null; } },
  // a hem of signs that light one after another, and a sign or two higher in the cloth
  hex: { n: 10, rate: 6, glow: 'GARRISON.hex', trail: ['GARRISON.hex', 4, 2], cloth: (c) => { if (c.skirt && within(c.t, 0.74, 0.86)) { const [k, xl] = cols(c, c.far ? 2 : 5), [, yl] = rows({ t: c.t - 0.74 }, 8.4), g = hash2(k, c.p, 41), on = g < 0.5 ? (xl < 0.6 && yl < 0.66) !== (xl < 0.3 && yl > 0.33) : xl < 0.3 || (yl > 0.33 && yl < 0.66 && xl < 0.7);
      return on ? ['GARRISON.hex', (k + c.ph) % 5 < 2 ? 4 : 2] : null; } return star(c, 'GARRISON.hex', 17); } },
  // the northern lights: two veils of colour that drift down the cloth across each other
  aurora: { n: 16, rate: 5, glow: 'ARMS.teal', trail: ['ARMS.teal', 4, 2], cloth: (c) => { const w = fr(down(c) * 1.5 + 0.16 * Math.sin(c.f * 2.6 + (c.ph / 16) * 6.283) - c.ph / 16); return w < 0.1 ? ['ARMS.teal', c.j + 2] : w < 0.19 ? ['GARRISON.starfire', c.j + 1] : null; } },
  // a sheen that runs down the feathers, each row's tips taking it in turn
  feather: { n: 12, rate: 5, glow: 'ARMS.teal', trail: ['ARMS.teal', 4, 2], cloth: (c) => { if (c.ph > 9) return null; const [, yl] = rows(c, c.skirt ? 5.6 : c.sleeve ? 4 : 3.4), d = down(c) - c.ph / 8; return yl > 0.45 && Math.abs(d) < 0.14 ? ['ARMS.teal', Math.abs(d) < 0.06 ? 4 : 3] : null; } },
  // a ring of cold light that widens across him and closes again: the stars in the cloth go out as it passes
  eclipse: { n: 16, rate: 5, glow: 'GARRISON.starfire', trail: ['GARRISON.starfire', 3, 1], cloth: (c) => { const r = Math.hypot((down(c) - 0.55) * 2.2, c.far ? 0.4 : c.f * 0.5), at = c.ph < 9 ? c.ph / 8 : (16 - c.ph) / 8; if (Math.abs(r - at) < 0.045) return ['GARRISON.starfire', c.j + 1]; return r > at + 0.05 ? star(c, 'GARRISON.starfire', 23) : null; } },
  // the bones in it gleam one after another, and the hem is red
  bone: { n: 12, rate: 6, glow: 'ARMS.ivory', trail: ['ARMS.ivory', 3, 1], cloth: (c) => { if (!c.skirt) return null; if (c.t > 0.92) return ['ARMS.crimson', c.j + 2]; if (c.far || c.t < 0.2 || Math.abs(c.f) > 0.72) return null; const [r, yl] = rows(c, 6.5); return yl < 0.34 ? ['ARMS.ivory', r % 6 === c.ph % 6 ? 4 : 2] : null; } },
  // the road's dust in its skirts, lifting and settling
  dust: { n: 10, rate: 7, glow: 'ARMS.ash', trail: ['ARMS.ash', 4, 2], cloth: (c) => { if (!c.skirt) return null; const e = 0.8 + 0.08 * Math.sin(c.f * 3.4 + (c.ph / 10) * 6.283 + c.p); return c.t > e ? ['ARMS.ash', cl(2 + Math.floor((c.t - e) * 14), 2, 4)] : null; } },
};
const THEME_OF = { gold: 'sun', obsidian: 'stars', copper: 'ember', iron: 'forge', leather: 'smoke', linen: 'shroud', silver: 'moon', teal: 'tide', plum: 'rose', blued: 'storm', steel: 'polish', rust: 'flake', verdigris: 'gravefire', bronze: 'bell',
  blood: 'blood', jade: 'thorn', indigo: 'aurora', frost: 'frost', moss: 'thorn', latten: 'bell', witch: 'hex', shroud: 'shroud', saffron: 'sun', ivory: 'bone', ash: 'dust' };
// a set's best pieces all do the one thing
const SET_THEME = { sexton: 'gravefire', vigil: 'candle', rookery: 'feather', founder: 'forge', pilgrim: 'dust', widow: 'rose', ossuary: 'bone', starless: 'eclipse' };
// how a set finishes its hem
const SET_HEM = { sexton: 'studs', vigil: 'dag', rookery: 'scallop', founder: 'double', pilgrim: 'scallop', widow: 'lace', ossuary: 'teeth', starless: 'double' };
// a few are named for what they do (a piece may also say so itself: `sign` on it, src/kit.js)
const SIGNED = { armour51: 'bell', armour57: 'tide', armour60: 'halo', armour59: 'candle', moonplate: 'moon' };
// and a few are not what their metal would make them: the Candlemas cuirass is wax-red lacquer with its gold kept to the edges, the Penitent wears ash
const OVER = { armour59: { M: 'GARRISON.ember', U: 'FOLK.black' }, armour58: { M: 'FOLK.grey', U: 'FOLK.black', div: 2 } };
const FIRE = new Set(['ember', 'forge', 'candle']);
// a relic carries a stone at the throat
const GEMS = ['ENV.glassR', 'ENV.glass', 'ENV.glassG', 'ENV.glassV', 'ARMS.jade'];
// the fur a trim brings
const FUR = { gold: 'ARMS.ash', brass: 'ARMS.ash', copper: 'ARMS.horn', iron: 'GARRISON.hide', ebony: 'GARRISON.hide', silver: 'ARMS.ivory', ivory: 'ARMS.ivory', crimson: 'ARMS.ivory', steel: 'ARMS.ray', jade: 'ARMS.ash', starfire: 'ARMS.ray' };
// the pieces the road began with have no `parts` on them: what they are made of, for their coats
const OLD_COATS = { jack: { shape: 'jack', detail: 'plain', metal: 'linen', trim: 'iron', tier: 0 }, mail: { shape: 'mail', detail: 'belt', metal: 'iron', trim: 'iron', tier: 2 }, brigandine: { shape: 'brig', detail: 'plain', metal: 'plum', trim: 'gold', tier: 5 },
  bonecoat: { shape: 'ribs', detail: 'plain', metal: 'ivory', trim: 'silver', tier: 7 }, cuirass: { shape: 'cuirass', detail: 'fauld', metal: 'steel', trim: 'brass', tier: 9 }, moonplate: { shape: 'moon', detail: 'plain', metal: 'obsidian', trim: 'silver', tier: 15 } };
const LACQUER = new Set(['plum', 'linen', 'leather', 'teal', 'blood', 'jade', 'indigo', 'moss', 'witch', 'shroud', 'saffron', 'ivory', 'ash']);   // cloths: plate 'of' one is lacquered in its colour, dark and rich, and is not worn a step up as bare metal is
const NOBORDER = new Set(['robe', 'moon', 'pelisse', 'dalmatic']), NOCUFF = new Set(['robe', 'pelisse', 'greatcoat', 'dalmatic', 'doublet']), OWNSKIRT = new Set(['cuirass', 'doublet']);   // shapes that finish their own hem, their own cuffs, or lay the second cloth in the skirts themselves
const far3 = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);

const COATS = new Map();
export function coatLookOf(id) {
  if (COATS.has(id)) return COATS.get(id); const it = ALL_ARMOUR[id]; let look = null;
  if (it && (it.parts || OLD_COATS[id])) {
    const p = it.parts || OLD_COATS[id], tier = it.tier ?? OLD_COATS[id].tier, h = hashS(id), W = it.set ? LIVERY[it.set] : null, rare = !!it.rare;
    const tk = it.sign || SIGNED[id] || (W ? SET_THEME[it.set] : THEME_OF[p.metal]), full = tier >= 15 || (!!W && tier >= 13), light = !full && (tier >= 12 || rare), TH = (full || light) && THEMES[tk];
    const bright = BRIGHT.has(p.metal), plated = PLATE.has(p.shape) || p.shape === 'moon' || p.shape === 'splint', clothy = CLOTHY.has(p.shape);
    const L = { shape: p.shape, tier, h, rare, M: W ? W.cloth : (tier < 5 && MUTED[p.metal]) || METAL[p.metal], T: W ? W.metal : TRIM[p.trim], TC: W ? W.second : TCLOTH[p.trim], U: W ? W.second : UNDER[p.trim], bright };
    L.TM = W ? W.metal : TRIM[p.trim] === 'ARMS.ebony' ? 'ENV.iron' : TRIM[p.trim]; L.fur = W ? (lum(rampOf(W.second)[2]) > 0.2 ? W.second : 'ARMS.ash') : FUR[p.trim] || 'ARMS.ash';
    if (!W && (L.U === L.M || (p.metal === 'plum' && p.trim === 'crimson') || (p.metal === 'obsidian' && p.trim === 'ebony') || (p.metal === 'teal' && p.trim === 'copper'))) L.U = p.metal === 'linen' ? 'FOLK.slate' : 'ARMS.linen';   // the second cloth must part from the first
    if (p.shape === 'tabard' && !W && h % 3) L.U = ['ARMS.linen', 'FOLK.indigo', 'ARMS.jade', 'FOLK.black', 'ARMS.ochre'][(h >>> 4) % 5];   // heralds do not all reach for the same second tincture
    if (full && FIRE.has(tk) && !W) L.U = 'FOLK.black';   // what burns is charred
    const bare = tier < 3 && !rare && !W;   // nothing gilt on a poor man's coat: its hem is the cloth turned up and stitched (and dark with the road), its buttons horn, its fittings iron
    if (bare) { L.T = L.TM = 'ENV.iron'; if (lum(rampOf(L.TC)[3]) > 0.45 || ['ARMS.crimson', 'ARMS.copper'].includes(L.TC)) L.TC = L.TC === 'ARMS.crimson' ? 'ARMS.horn' : 'ARMS.linen'; }
    if (W && tier >= 6 && (p.shape === 'cuirass' || p.shape === 'splint')) { L.M = W.metal; L.U = W.cloth; }   // a set's breastplate is its metal, over skirts of its cloth (early on it is only painted in the set's colour)
    Object.assign(L, OVER[id], it.wear);
    { const b2 = (r) => rampOf(r)[cl(2 + keyOf(r), 0, 5)]; if (!W && far3(b2(L.U), b2(L.M)) < 70) L.U = far3(b2('ARMS.linen'), b2(L.M)) > far3(b2('FOLK.slate'), b2(L.M)) ? 'ARMS.linen' : 'FOLK.slate'; }
    // the trim's cloth must part from the piece's own too (a border nobody can see is no border)
    const body = (r) => rampOf(r)[cl(2 + keyOf(r), 0, 5)]; if (L.TC === L.M || far3(body(L.TC), body(L.M)) < 70) L.TC = far3(body(L.U), body(L.M)) >= 70 ? L.U : far3(body('ARMS.linen'), body(L.M)) > far3(body('FOLK.black'), body(L.M)) ? 'ARMS.linen' : 'FOLK.black';
    if (L.fur === L.M) L.fur = 'ARMS.ash';
    { const want = lum(body(L.M)) + 0.3, R = rampOf(L.T, 5); L.ts = [1, 2, 3, 4].reduce((a, k) => (Math.abs(lum(R[k]) - want) < Math.abs(lum(R[a]) - want) ? k : a), 1); }   // the step a stud or a nail head is struck in: bright against this cloth, never a glare
    L.tmk = lum(rampOf(L.TM)[2]) > 0.5 ? -1 : 0;   // a pale metal on cloth is worn a step down
    L.bd = lum(body(L.TC)) > lum(body(L.M)) ? 1 : 0;   // a border lighter than the coat is laid a step up to stand off it; a darker one stands off as it is
    const K = { [L.U]: keyOf(L.U), [L.TC]: keyOf(L.TC), [L.fur]: 0, [L.M]: keyOf(L.M) + (L.lift || 0) }, sM = K[L.M], top = tops(L.M); { const b = lum(rampOf(L.M)[cl(1 + sM, 0, 5)]); L.pl = sM <= 0 && b < 0.2 && !LACQUER.has(p.metal) ? 1 : 0; L.glare = lum(rampOf(L.M)[cl(1 + sM + L.pl, 0, 5)]) > 0.3; L.cap = L.glare ? Math.max(3, top - sM - 1) : 5; }   // plate is worn a step up where its metal is dark; a pale metal gets no ridge of light and never its last step
    const shape = SHAPES[p.shape], detail = DETAILS[p.detail] || DETAILS.plain, mark = W && MARKS[W.mark], gem = rare ? GEMS[h % GEMS.length] : null;
    const glint = !full && plated && tier >= 7, purple = ['plum', 'obsidian', 'witch'].includes(p.metal) && !W;
    const border = tier >= 5 && !NOBORDER.has(p.shape), hem = !border ? null : W ? SET_HEM[it.set] : tier >= 10 ? ['dag', 'scallop', 'double'][h % 3] : 'band';
    const sprigs = tier >= 9 && clothy && p.shape !== 'brocade' && p.shape !== 'tabard' && p.shape !== 'dalmatic' ? (tier >= 13 ? 2 : 1) : 0;   // a rich cloth is figured: sprigs in its own thread, then in the trim's
    const piped = plated && tier >= 5 && p.shape !== 'moon', ringed = p.shape === 'mail' && tier >= 6, necked = tier >= 9 && clothy && p.detail !== 'collar' && p.detail !== 'fur' && p.detail !== 'gorget' && p.shape !== 'pelisse' && p.shape !== 'greatcoat';
    const cuffs = tier >= 7 && !plated && !NOCUFF.has(p.shape), lined = tier >= 5 && !OWNSKIRT.has(p.shape), faced = tier >= 11 && clothy && p.shape !== 'robe' && p.shape !== 'pelisse' && p.detail !== 'facing' && !!(h & 8);
    const patch = tier < 2 && !W ? [0.34 + (h % 5) * 0.07, -0.7 + ((h >>> 3) % 4) * 0.25] : null;   // and it has been mended
    // where the border begins on a skirt (t), by the way the hem is finished
    const edge = (c) => { const u = ((c.f + 1) / 2) * (c.far ? 2 : 4);
      return hem === 'dag' ? 0.83 + 0.07 * (1 - tri(u)) : hem === 'scallop' ? 0.9 - 0.28 * fr(u) * (1 - fr(u)) : hem === 'teeth' ? 0.84 + (Math.floor(u * 1.5) & 1 ? 0.06 : 0) : hem === 'double' || hem === 'studs' ? 0.89 : hem === 'lace' ? 0.9 : 0.86; };
    look = { key: id, base: L.M, trim: L.T, lining: L.U, tier, keyed: null,
      phase: full ? (t) => Math.floor(t / TH.rate) % TH.n : glint ? (t) => { const n = Math.floor((t % 220) / 3); return n < 14 ? n : -1; } : null,
      shade: (c) => {
        c.hot = false;
        if (full) { const s = TH.cloth(c, L); if (s) { c.hot = true; if (s[0]) return s; const u = look.under(c); return [u[0], u[1] + (s[1] - c.i)]; } }
        else if (TH && c.skirt && c.t > 0.8) c.hot = true;   // a touch of it: only the hem's edge takes its light
        const u = look.under(c); if (glint && c.ph >= 0 && Math.abs(down(c) - c.ph / 13) < 0.06) u[1]++; return u; },
      under: (c) => {
        let r = null;
        if (c.skirt) {
          if (hem) { const e = edge(c);
            if (c.t > e) r = [L.TC, c.i + L.bd];
            else if ((hem === 'double' || hem === 'dag') && within(c.t, 0.78, 0.82)) r = [L.TC, c.i + L.bd];
            else if (hem === 'studs' && within(c.t, 0.79, 0.85) && !c.far && cols(c, 3, 0.25)[1] < 0.5) r = [L.T, L.ts];
            else if (hem === 'lace' && within(c.t, 0.8, 0.9) && (cols(c, c.far ? 3 : 5)[0] + Math.floor(c.t * 25)) & 1) r = [L.TC, c.i + L.bd]; }
          if (!r && rare && p.detail !== 'studs' && within(c.t, hem ? 0.7 : 0.84, hem ? 0.74 : 0.9)) r = [L.T, Math.max(1, L.ts - 1)];   // a relic's second line of braid
          if (!r && lined && c.p === 3) r = [L.U, c.i + 1];                                          // the lining, seen as the skirts fly
          if (!r && bare && c.t > 0.9) r = [L.M, c.i - 1];                                            // a poor coat's hem, dark with the road
          if (!r && ringed && c.t > 0.92) r = [L.T, c.far ? 1 : L.ts];                                // a row of the trim's rings at a hauberk's hem
          if (!r && faced && c.p === 2 && c.f > 0.58) r = [L.TC, c.i + L.bd];
        }
        else if (c.sleeve) { if (cuffs && c.t > 0.8) r = [L.TC, c.i + L.bd]; else if (ringed && c.t > 0.9) r = [L.T, c.far ? 1 : L.ts]; else if (piped && p.shape !== 'mail' && p.shape !== 'scale' && p.shape !== 'lamellar' && within(c.t, 0.24, 0.3)) r = [L.T, c.far ? 1 : L.ts]; }   // (a plate's edge piped in the trim)
        else { if (gem && within(c.t, 0.6, 0.74) && within(c.f, 0.02, 0.3)) r = [gem, c.t > 0.67 ? 4 : 3];
          else if ((cuffs || necked) && c.t > (necked ? 0.84 : 0.9)) r = [L.TC, c.i + L.bd];
          else if (piped && (p.shape === 'cuirass' || p.shape === 'harness' || p.shape === 'splint') && c.t > 0.86) r = [L.T, L.ts];
          else if (purple && c.t > 0.86) r = ['FOLK.black', c.i + 1]; }   // a dark collar, so a coat near his scarf's colour does not swallow it
        if (!r) r = detail(c, L);
        if (!r && patch && c.p === 2 && within(c.t, patch[0], patch[0] + 0.13) && within(c.f, patch[1], patch[1] + 0.62)) r = [L.M, c.i - 1];
        if (!r) { r = shape(c, L); if (sprigs && c.skirt && !c.far && r[0] === L.M && within(c.t, 0.14, 0.8)) { const [gy, yl] = rows(c, 4.4), xl = cols(c, 2, (gy & 1) * 0.5 + 0.25)[1]; if (Math.abs(xl - 0.5) * 1.6 + Math.abs(yl - 0.5) < 0.3) r = sprigs > 1 ? [L.TC, c.i + L.bd] : [L.M, c.i + 1]; }
          if (mark) { const k = markAt(c, mark); if (k === 3) r = [r[0] === W.second ? W.second : L.M, c.i]; else if (k) r = r[0] === W.second ? [W.metal, k > 1 ? 4 : 2] : k > 1 ? [W.metal, 3] : [W.second, c.i + 1]; } }
        const s = K[r[0]]; if (s !== undefined) { r[1] += s; if (r[0] === L.M && r[1] > top && c.i >= 4) return [MOON, cl(r[1] - top + 1, 2, 4)]; }   // where the ramp runs out under the painter's crest, the moon finishes it
        return r; },
      // the painter's gold on him (the hem's braid, the buttons): [ramp, step], or null for the trim as it is
      braid: (c, g) => (bare ? (c.skirt ? [L.M, cl(1 + sM + (g > 2 ? 1 : 0), 0, 5)] : ['ARMS.horn', g]) : null),
      fx: TH ? { theme: tk, full, glow: TH.glow, dim: !full, trail: full ? TH.trail : null, air: W ? W.air : null } : null };
    look.keyed = rampOf(L.M).map((_, i, R) => R[cl(i + sM, 0, 5)]);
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
  moon: 'THE MOON RUNS DOWN IT', tide: 'THE TIDE RUNS THROUGH IT', rose: 'ROSES OPEN IN IT', storm: 'LIGHTNING IN THE PLATES', polish: 'MIRROR-BRIGHT', flake: 'RUST EATS AT ITS HEM', bell: 'IT TOLLS',
  frost: 'RIME CLIMBS ITS HEM', blood: 'IT WEEPS', thorn: 'A BRIAR FLOWERS IN IT', hex: 'ITS SIGNS LIGHT IN TURN', aurora: 'THE NORTHERN LIGHTS', feather: 'A SHEEN DOWN ITS FEATHERS', eclipse: 'A RING OF COLD LIGHT', bone: 'ITS BONES GLEAM', dust: 'THE ROAD\'S DUST IN ITS HEM' };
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
const C = { p: 0, skirt: false, sleeve: false, trunk: false, far: false, shaft: false, foot: false, t: 0, f: 0, i: 0, j: 0, ph: -1, hot: false };
export function dress(q, m, w, h, flip, CL, BL, cph = -1, bph = -1) {
  const T = families(), base = CL && (CL.keyed || rampOf(CL.base)), ctrim = CL && rampOf(CL.trim, 5), lin = CL && rampOf(CL.lining, 5), btrim = BL && rampOf(BL.trim, 5);
  const glow = (CL && CL.fx && CL.fx.glow) || null, lit = glow ? new Uint8Array(w * h) : null, ink = glow ? [] : null;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = (y * w + x) * 4; if (!q[o + 3]) continue; const e = T.get(key3(q[o], q[o + 1], q[o + 2])); if (!e) continue;
    const mo = (y * w + (flip ? w - 1 - x : x)) * 4, pt = m[mo + 3] ? m[mo] : 0, fam = e[0]; let to = null;
    if (fam === 5) { if (ink) ink.push(o); continue; }
    if (fam === 0 || fam === 3 || (fam === 1 && pt && pt < 7 && CL && CL.braid)) {
      const boot = pt >= 7; if (fam === 3 ? !(BL && boot) : !CL) continue;
      C.p = pt; C.skirt = pt >= 1 && pt <= 3; C.sleeve = pt === 5 || pt === 6; C.trunk = pt === 4; C.far = pt === 3 || pt === 6 || pt === 8 || pt === 10; C.shaft = pt === 7 || pt === 8; C.foot = pt === 9 || pt === 10;
      C.t = m[mo + 1] / 255; C.f = m[mo + 2] / 127 - 1; C.i = e[1]; C.j = fam === 0 ? (e[1] <= 0 ? 0 : e[1] >= 3 ? 2 : 1) : e[1]; C.ph = fam === 3 ? bph : cph; C.hot = false;
      if (fam === 0) { if (!pt || boot) to = base[e[1]]; else { const s = CL.shade(C); to = rampOf(s[0])[cl(s[1], 0, 5)]; if (lit && C.hot) lit[y * w + x] = 1; } }
      else if (fam === 1) { const s = CL.braid(C, e[1]); to = s ? rampOf(s[0])[cl(s[1], 0, 5)] : ctrim[e[1]]; }   // the hem's braid and the buttons, as the coat has them
      else { const s = BL.shade(C), n = s[0] === HOSE ? 4 : 5; to = rampOf(s[0], n)[cl(s[1], 0, n - 1)]; }
    } else if (fam === 4) { if (CL) to = tint(base[e[1]]); }
    else if (fam === 1) { if (pt >= 7) { if (BL) to = btrim[e[1]]; } else if (CL) to = ctrim[e[1]]; }
    else if (fam === 2) { if (CL) to = lin[Math.min(e[1] + 1, 4)]; }
    if (to) { q[o] = to[0]; q[o + 1] = to[1]; q[o + 2] = to[2]; }
  }
  // a coat that is alight: the ink round the cloth that burns takes the light (a step up on the beat); the rest of his outline stays ink
  if (ink) { const g = rampOf(glow)[CL.fx.dim ? 1 : (cph >= 0 ? cph : 0) % 4 === 0 ? 3 : 2]; for (const o of ink) { const k = o >> 2, x = k % w; if ((x > 0 && lit[k - 1]) || (x < w - 1 && lit[k + 1]) || (k >= w && lit[k - w]) || (k + w < lit.length && lit[k + w])) { q[o] = g[0]; q[o + 1] = g[1]; q[o + 2] = g[2]; } } }
  return q;
}
