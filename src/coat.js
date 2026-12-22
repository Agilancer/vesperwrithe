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
//   fx = { theme, full (the whole show) or light, glow (ramp), trail ([rim, body]), air ([shape, ramp], a set's own),
//          n, rate (its phases and the ticks each lasts) }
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
// a coat never outshines his face: the last step of a ramp a coat may use is the lightest that is still under the light on his skin
const CAPS = new Map(), capOf = (ramp) => { let k = CAPS.get(ramp); if (k === undefined) { const R = rampOf(ramp); k = 5; while (k > 1 && lum(R[k]) > 0.72) k--; CAPS.set(ramp, k); } return k; };

// a device worked on the near skirt: a small picture in the cloth's own rows and columns ('#' the device, '+' its accent)
const MARKS = {
  cross: ['..#..', '.###.', '..#..', '..#..', '..#..', '..#..'], flame: ['..#..', '..#..', '.##..', '.#+#.', '##+##', '.###.'], feather: ['...##', '..#+.', '.#+..', '#+...', '#....'],
  bell: ['..#..', '.###.', '.###.', '#####', '..+..'], shell: ['.###.', '#####', '#+#+#', '.###.', '..#..'], rose: ['.##..', '#++#.', '#++#.', '.##..', '..#..', '.##..'],
  rib: ['####.', '.....', '####.', '.....', '.###.'], eclipse: ['.###.', '#...+', '#...+', '#...+', '.#++.'],
  lozenge: ['..#..', '.#+#.', '#+++#', '.#+#.', '..#..'], chevron: ['#...#', '##.##', '.###.', '..#..'], saltire: ['#...#', '.#.#.', '..+..', '.#.#.', '#...#'], crescent: ['.##..', '#....', '#....', '#....', '.##..'], key: ['.##..', '#..#.', '.##..', '..#..', '..##.', '..#..', '..##.'],
  crown: ['#.#.#', '#####', '#+#+#', '#####'], chalice: ['#####', '#+++#', '.###.', '..#..', '..#..', '.###.'], tower: ['#.#.#', '#####', '.###.', '.#+#.', '.#+#.', '.###.'], eye: ['.###.', '#.+.#', '#.+.#', '.###.'], sun: ['#.#.#', '.###.', '##+##', '.###.', '#.#.#'],
};
const BADGES = ['lozenge', 'chevron', 'saltire', 'crescent', 'key'];
// a relic's own device, its metal and its stone, by its place among the relics (four to a band of tiers: no two of a band share a metal)
const RELIC_MARK = ['crown', 'key', 'chalice', 'tower', 'sun', 'eye', 'crescent', 'saltire', 'lozenge', 'chevron', 'crown', 'chalice'], RELIC_METAL = ['ENV.gold', 'ARMS.silver', 'GARRISON.brass', 'ARMS.copper'];
// -> 1 the device, 2 its accent, 3 the plain field left round it (so it reads on a busy cloth), 0 elsewhere
const markAt = (c, bm, t0 = 0.24, f0 = -0.05) => { if (c.p !== 2) return 0; const w = bm[0].length, col = Math.floor((c.f - f0) / 0.24 + w / 2), row = Math.floor((c.t - t0) / 0.042); if (row < -1 || row > bm.length || col < -1 || col > w) return 0; const ch = row >= 0 && row < bm.length && col >= 0 && col < w ? bm[row][col] : '.'; return ch === '#' ? 1 : ch === '+' ? 2 : 3; };

// plate: the painter's steps read harder (no soft body tone between shadow and light), a step up where the metal is dark
const plate = (c, L, d = 0) => [L.M, c.i < 1 ? 0 : Math.min(c.i + L.pl + d, L.cap)];
const ridge = (c, L) => (!L.glare && within(c.f, 0.12, 0.42) ? 1 : 0);   // the breast's ridge of light (a pale metal is bright enough without it)
// mail: the shadow under each link, two pixels by one, a ramp step under the cloth, every other row of them set half a link across
const mail = (c, R, dim = 0) => { if (c.i < 1) return [R, 0]; const q = Math.floor(c.t * 17 * (c.skirt ? 1.5 : 1)) & 3; if (q & 1) return [R, c.i - dim];
  return [R, c.i - dim - (cols(c, c.far ? 1 : c.trunk ? 4.6 : c.sleeve ? 1.4 : 2, q ? 0.5 : 0)[1] < 0.5 ? 1 : 0)]; };
// the skirts of a coat below its plates: cloth that falls in folds to the hem (a pleat of shadow every four pixels of it, from the hip down)
const folds = (c, R, d = 0) => [R, c.i + d - (c.i >= 1 && c.t > 0.3 && cols(c, c.far ? 1 : 2, 0.2)[1] < 0.28 ? 1 : 0)];
// a cape on the shoulders: an upper layer of the cloth; its own lower edge is in shade and it throws a line of shadow on the coat
const onCape = (c, lo = 0.4, hi = 0.62) => (c.sleeve && c.t < lo) || (c.trunk && c.t > hi);
const capeEdge = (c, lo = 0.4, hi = 0.62) => (c.sleeve && within(c.t, lo, lo + 0.08)) || (c.trunk && within(c.t, hi - 0.07, hi));
const capeLip = (c, lo = 0.4, hi = 0.62) => (c.sleeve && within(c.t, lo - 0.1, lo)) || (c.trunk && within(c.t, hi, hi + 0.08));

// ---- a pattern for every shape of armour: each returns [ramp, step] for a pixel of the coat
// (M the piece's own ramp, U the cloth under or beside it, S the cloth of its skirts below the plates, T the trim's metal, TC the trim as cloth)
// Plates END at the hip: below them the skirts are cloth in vertical folds, so the coat keeps its taper and its flare.
const SHAPES = {
  // quilted: channels down the skirts and the trunk, rings round the sleeves; a richer one is cross-stitched into squares
  jack: (c, L) => { if (c.sleeve) return [L.M, c.i - (c.t > 0.12 && rows(c, 4)[1] < 0.24 ? 1 : 0)]; if (c.trunk) return [L.M, c.i - (c.t < 0.84 && cols(c, 3)[1] < 0.24 ? 1 : 0)];
    return [L.M, c.i - (cols(c, 3)[1] < 0.2 || (L.tier >= 6 && c.t < 0.42 && rows(c, 5)[1] < 0.15) ? 1 : 0)]; },
  mail: (c, L) => mail(c, L.M, L.bright || !L.pl ? 0 : -1),
  // a brigandine: cloth over plates to the hip, a seam at every row of them and the nail heads along it; plain skirts in folds
  brig: (c, L) => { if (c.sleeve) return [L.M, c.i]; if (c.skirt && c.t > 0.42) return folds(c, L.M);
    const [, yl] = rows(c, c.skirt ? 5.2 : 2.6), k = c.skirt ? 0.2 : 0.26; if (yl > k * 2) return [L.M, c.i]; if (yl > k) return [L.M, c.i - 1]; return !c.far && cols(c, 3, 0.2)[1] < 0.5 ? (L.tier < 5 ? [L.M, c.i + 1] : [L.T, L.ts]) : [L.M, c.i]; },
  // a breastplate over cloth: the plate with its ridge, a fauld at the hip, a pauldron and an elbow cop, cloth sleeves and skirts
  cuirass: (c, L) => { if (c.trunk) return c.t < 0.1 ? [L.M, c.j] : plate(c, L, ridge(c, L));
    if (c.sleeve) return c.t < 0.3 ? (c.t > 0.24 ? [L.M, c.j] : plate(c, L)) : within(c.t, 0.46, 0.58) ? plate(c, L) : [L.S, c.i];
    return c.t < 0.13 ? plate(c, L) : c.t < 0.17 ? [L.M, 0] : folds(c, L.S); },
  // scales to the hip: rows of them, each lit along its top where it comes out from under the row above, a notch of shadow between their tips
  scale: (c, L) => { if (c.skirt && c.t > 0.46) return c.t < 0.5 ? [L.S, c.i - 1] : folds(c, L.S);
    const n = c.skirt ? 6.4 : c.sleeve ? 4 : 3.4, [r, yl] = rows(c, n), u = fr(((c.f + 1) / 2) * (c.far ? 1.5 : 3) + (r & 1) * 0.5), tip = 0.62 + 1.4 * u * (1 - u);
    return [L.M, c.i < 1 ? 0 : Math.min(c.i + L.pl + (yl < 0.24 ? 1 : yl >= tip ? -1 : 0), L.cap)]; },
  // lamellar to the hip: rows of tall plates set like bricks, every other row hung by a band of lacing in the trim's cloth
  lamellar: (c, L) => { if (c.skirt && c.t > 0.36) return c.t < 0.4 ? [L.S, c.i - 1] : folds(c, L.S); if (c.sleeve && c.t > 0.52) return plate(c, L);
    const [r, yl] = rows(c, c.skirt ? 5.6 : c.sleeve ? 3.9 : 2.4); if (yl < 0.2) return r & 1 ? [L.TC, c.i + L.bd] : [L.M, Math.max(0, c.i - 1)];
    return plate(c, L, c.skirt && cols(c, c.far ? 1.5 : 3, (r & 1) * 0.5)[1] < 0.22 ? -1 : yl < 0.5 ? 1 : 0); },
  // a robe: one cloth, an orphrey down the front, a broad border and deep cuffs in the trim's cloth
  robe: (c, L) => { if (c.sleeve) return [c.t > 0.7 ? L.TC : L.M, c.i + (c.t > 0.7 ? L.bd : 0)]; if (c.trunk) return within(c.f, 0.05, 0.42) && c.t < 0.84 ? [L.TC, c.i + L.bd] : [L.M, c.i];
    return (c.t > 0.78 && !(c.hw < 5)) || (c.p === 2 && c.f > 0.5) ? [L.TC, c.i + L.bd] : folds(c, L.M); },
  // a coat of plates: great plates under the cloth to the hip, their edges standing through it, two nails in each; skirts in folds
  coat: (c, L) => { if (c.sleeve) return [L.M, c.i]; if (c.skirt && c.t > 0.36) return c.t < 0.4 ? [L.M, c.i - 1] : folds(c, L.M);
    const [, yl] = rows(c, c.skirt ? 2.8 : 2), xl = cols(c, 2)[1]; return !c.far && within(xl, 0.34, 0.66) && within(yl, 0.25, 0.5) ? [L.T, L.ts] : [L.M, c.i - (yl < 0.14 || xl < 0.13 ? 1 : 0)]; },
  // full plate: a breast with its ridge, laminated arms under a pauldron, two scalloped lames of tassets at the hip and an arming skirt in folds below
  harness: (c, L) => { if (c.trunk) return c.t < 0.1 ? [L.M, c.j] : plate(c, L, ridge(c, L));
    if (c.sleeve) { if (c.t < 0.3) return c.t > 0.24 ? [L.M, c.j] : plate(c, L); const yl = rows(c, 5)[1]; return plate(c, L, yl < 0.3 ? -1 : yl > 0.72 ? 1 : 0); }
    if (c.t > 0.34) return c.t < 0.38 ? [L.S, c.i - 1] : folds(c, L.S);
    const [r, yl] = rows(c, 5.9), u = fr(((c.f + 1) / 2) * (c.far ? 1 : 2) + (r & 1) * 0.5), tip = 0.66 + 1.3 * u * (1 - u);
    return yl < 0.14 ? [L.M, 0] : yl >= tip ? [L.S, c.i - 1] : L.tier >= 8 && yl >= tip - 0.2 ? [L.T, L.ts] : plate(c, L, yl < 0.42 ? 1 : 0); },
  // a tabard over mail: two tinctures, parted one of eight ways by the piece itself
  tabard: (c, L) => { if (c.sleeve) return mail(c, L.mailR, L.mailR === L.M ? 0 : -2); const k = L.div ?? (L.tier >= 6 ? L.h % 8 : L.h % 4); let two;   // (a poor man's tabard is parted the plain ways)
    if (k === 0) two = c.skirt ? cols(c, 4)[0] & 1 : c.f > 0.2;                                   // paly
    else if (k === 1) two = c.skirt ? c.f > 0 : c.f > 0.2;                                         // per pale
    else if (k === 2) two = c.skirt && c.t > 0.48;                                                 // per fess
    else if (k === 3) two = (c.skirt ? c.f > 0 : c.f > 0.2) !== (c.skirt && c.t > 0.48);           // quarterly
    else if (k === 4) two = c.skirt ? c.t * 0.9 + (c.f + 1) * 0.3 > 0.78 : c.f > 0.3;              // per bend
    else if (k === 5) two = c.skirt && fr(c.t * 2.6 + (c.f + 1) * 0.55) < 0.5;                     // bendy
    else if (k === 6) two = c.skirt && within(c.t - 0.3 + Math.abs(c.f) * 0.2, 0.16, 0.34);        // a chevron
    else two = c.skirt ? Math.abs(c.f) < 0.36 && c.p === 2 : within(c.f, 0.05, 0.4);               // a pale
    return two ? [L.U, c.i] : [L.M, c.i]; },
  // the Ossuary Hauberk: ribs wired over the chest, bone on bone; the skirts are plain bone with a seam or two
  ribs: (c, L) => { if (c.trunk) return [L.M, c.i - (c.t < 0.84 && rows(c, 4.4)[1] < 0.4 ? 2 : 0)]; if (c.sleeve) return [L.M, c.i - (c.t > 0.1 && rows(c, 5)[1] < 0.34 ? 1 : 0)]; return folds(c, L.M, c.t < 0.06 ? -1 : 0); },
  // the Moonsteel Harness: lames shading from night through blue to silver at the hem, no two the same depth, each stepped where the cloth folds
  moon: (c) => { let R = 'GARRISON.star', i = c.j + 2;
    if (c.skirt) { const t = c.t + (c.f > 0.3 ? -0.04 : c.f < -0.4 ? 0.035 : 0), E = [0, 0.2, 0.31, 0.55, 0.66, 0.86, 1.2], k = E.findIndex((e) => t < e) - 1, yl = (t - E[k]) / (E[k + 1] - E[k]);
      R = k < 2 ? 'GARRISON.star' : k < 4 ? 'ENV.glass' : 'ARMS.silver'; i = k > 4 ? (yl < 0.2 ? 0 : c.j + 1) : (k < 2 ? 2 : k < 4 ? 1 : 0) + c.j + (yl * (E[k + 1] - E[k]) < 0.04 ? -1 : yl > 0.72 ? 1 : 0); }
    else if (c.sleeve) { if (c.t < 0.3) { R = 'ENV.glass'; i = c.j + 1; } else if (c.t > 0.86) { R = 'ARMS.silver'; i = c.j; } else { const yl = rows({ t: c.t - 0.3 }, 5.4)[1]; i = c.j + 1 + (yl < 0.3 ? 0 : yl > 0.7 ? 2 : 1); } }
    else if (c.t > 0.9) { R = 'ARMS.silver'; i = c.j; }
    return [R, i]; },
  // ---- the second forging's
  // a caped greatcoat: a cape over the shoulders in the coat's own cloth, its edge in shade; two rows of buttons; deep turned cuffs
  greatcoat: (c, L) => { if (capeEdge(c)) return [L.M, c.i - 2]; if (onCape(c)) return [L.M, c.i - (capeLip(c) ? 1 : 0)];
    if (c.sleeve) return c.t > 0.74 ? [L.M, c.i - (c.t < 0.8 ? 1 : 0)] : [L.M, c.i]; if (c.trunk) return L.tier >= 3 && within(c.f, 0.4, 0.58) && rows(c, 6)[1] < 0.4 ? [L.T, L.ts] : [L.M, c.i];
    return folds(c, L.M); },
  // a duster of oiled leather: a storm flap over the shoulders, a strap at the forearm, the light sliding down its front
  duster: (c, L) => { if (c.trunk) return [L.M, c.i - (within(c.t, 0.66, 0.73) ? 1 : 0)]; if (c.sleeve) return within(c.t, 0.6, 0.7) ? (c.f > 0.2 && L.tier >= 5 ? [L.T, L.ts] : [L.M, c.i - 1]) : [L.M, c.i];
    return [L.M, c.i + (c.p === 2 && within(c.f, 0.1, 0.5) && c.t < 0.8 && c.i >= 2 ? 1 : 0) - (within(c.f, -0.5, -0.28) ? 1 : 0)]; },
  // a doublet over long skirts: paned sleeves showing the cloth beneath, tabs at the waist, the skirts falling in folds below them
  doublet: (c, L) => { if (c.trunk) return [L.M, c.i]; if (c.sleeve) return L.tier >= 5 && within(c.t, 0.08, 0.5) && cols(c, 1.5, 0.2)[1] < 0.42 ? [L.TC, c.i + L.bd] : [L.M, c.i];
    return c.t < 0.2 ? (c.t > 0.12 && cols(c, 3)[1] < 0.26 ? [L.S, c.i - 1] : [L.M, c.i]) : c.t < 0.25 ? [L.S, c.i - 1] : folds(c, L.S); },
  // a cassock: buttons from the throat to the hem, a broad band at the waist with its end hanging, a short cape piped in the trim
  cassock: (c, L) => { if (c.trunk) return c.t > 0.7 && c.t < 0.76 ? [L.TC, c.i + L.bd] : [L.M, c.i]; if (c.sleeve) return within(c.t, 0.2, 0.27) ? [L.TC, c.i + L.bd] : [L.M, c.i];
    if (c.t < 0.11 || (c.p === 2 && c.f < -0.3 && c.t < 0.44)) return [L.TC, c.i + L.bd];
    return L.tier >= 3 && c.p === 2 && c.f > 0.56 && rows(c, 6)[1] < 0.34 ? [L.T, L.ts] : folds(c, L.M); },
  // brocade: one cloth figured all over with its own lighter thread, lozenge by lozenge (a poor one is the plain cloth)
  brocade: (c, L) => { if (L.tier < 5) return folds(c, L.M); const [r, yl] = rows(c, c.skirt ? 6.2 : c.sleeve ? 4 : 2.8), xl = cols(c, c.far ? 1.5 : 3, (r & 1) * 0.5)[1]; return [L.M, c.i + (c.i >= 1 && Math.abs(xl - 0.5) + Math.abs(yl - 0.5) < 0.36 ? 1 : 0)]; },
  // a pelisse: a coat edged in fur at the collar, the cuffs, the front and the hem
  pelisse: (c, L) => { const fur = (d = 0) => [L.fur, c.i + d + (L.bd < 0 ? -1 : 0)]; if (c.trunk) return c.t > 0.78 ? fur() : [L.M, c.i]; if (c.sleeve) return c.t < 0.1 || c.t > 0.74 ? fur(c.t > 0.74 && c.t < 0.79 ? -1 : 0) : [L.M, c.i];
    const top = c.hw < 5 ? 0.94 : 0.84 - (cols(c, c.far ? 1 : 2)[0] & 1 ? 0.04 : 0); return c.t > top ? fur(c.t < top + 0.04 ? -1 : 0) : c.p === 2 && c.f > 0.62 ? fur() : folds(c, L.M); },
  // splint: long strips of plate riveted to leather, down the skirts and the forearms, a plate at the breast
  splint: (c, L) => { if (c.trunk) return c.t > 0.74 ? [L.S, c.i] : plate(c, L, cols(c, 4)[1] < 0.25 ? -1 : 0); if (c.sleeve) return c.t < 0.5 ? [L.S, c.i] : cols(c, 2)[1] < 0.3 ? [L.S, c.i - 1] : plate(c, L);
    if (c.t < 0.07 || c.t > 0.9) return [L.S, c.i]; const xl = cols(c, c.far ? 2 : 4)[1]; return xl < 0.26 ? [L.S, c.i - 1] : L.tier >= 5 && within(rows(c, 3)[1], 0.06, 0.16) ? [L.T, L.ts] : plate(c, L); },
  // a dalmatic: two stripes from shoulder to hem, a worked panel above the hem and at the sleeve
  dalmatic: (c, L) => { if (c.sleeve) return within(c.t, 0.58, 0.76) ? [L.TC, c.i + L.bd] : [L.M, c.i]; if (c.trunk) return within(c.f, 0.02, 0.24) ? [L.TC, c.i + L.bd] : [L.M, c.i];
    if (within(c.t, 0.64, 0.86) && !c.far && !(c.hw < 5)) return L.tier >= 5 && (c.t < 0.68 || c.t >= 0.82) ? [L.T, L.ts] : [L.TC, c.i + L.bd];
    return c.p !== 3 && (within(c.f, -0.52, -0.26) || within(c.f, 0.26, 0.52)) ? [L.TC, c.i + L.bd] : [L.M, c.i]; },
};
// one more thing a piece carries (laid over its pattern)
const CLOTHY = new Set(['robe', 'jack', 'tabard', 'greatcoat', 'duster', 'doublet', 'cassock', 'brocade', 'pelisse', 'dalmatic']);   // shapes that are cloth to the eye: a piece of plate on one is in the trim's metal
const hard = (c, L, d = 0) => (CLOTHY.has(L.shape) ? [L.TM, Math.max(0, (c.i < 1 ? 0 : c.i) + d + L.tmk)] : plate(c, L, d));
const DETAILS = {
  plain: () => null,
  belt: (c, L) => (c.skirt && c.t < 0.09 ? [L.TC, c.i + L.bd] : null),                                                   // a girdle of the trim's cloth under the belt
  cross: (c, L) => { const k = markAt(c, MARKS.cross, 0.2); return k === 3 ? [L.M, c.i] : k ? [L.TC, c.i + L.bd] : null; },
  studs: (c, L) => { if (!c.skirt || c.far || c.hw < 5 || !within(c.t, 0.72, 0.8)) return null; return cols(c, 2, 0.25)[1] < 0.5 ? [L.T, L.ts] : null; },   // a row of studs above the hem
  sash: (c, L) => (c.trunk && Math.abs(c.t - 0.55 - c.f * 0.3) < 0.1 ? [L.TC, c.i + L.bd] : c.p === 2 && c.f < -0.35 && c.t < 0.46 ? [L.TC, c.i + L.bd] : null),   // across the chest, its end hanging at the hip
  pauldrons: (c, L) => (c.sleeve && c.t < 0.32 ? (c.t > 0.26 ? [CLOTHY.has(L.shape) ? L.TM : L.M, 0] : hard(c, L, L.tier < 6 ? 0 : 1)) : null),
  // a fauld: a girdle two rows deep with scalloped tassets hung from it, in the coat's own ramp; only the girdle's edge is the trim's metal
  fauld: (c, L) => { if (!c.skirt || c.t > 0.2) return null; if (c.t < 0.045) return [L.T, c.far ? 1 : L.ts]; const u = fr(((c.f + 1) / 2) * (c.far ? 1 : 2)), tip = 0.13 + 0.26 * u * (1 - u); return c.t >= tip ? (c.t < tip + 0.04 ? [L.M, c.i - 1] : null) : [L.M, c.i + (c.t < 0.09 && c.i >= 1 ? 1 : 0)]; },
  // ---- the second forging's
  collar: (c, L) => (c.trunk && c.t > 0.8 ? [L.TC, c.i + L.bd] : c.sleeve && c.t < 0.07 ? [L.TC, c.i + L.bd] : null),      // a standing collar in the trim's cloth
  cape: (c, L) => (capeEdge(c, 0.34, 0.66) ? [L.M, c.i - 2] : onCape(c, 0.34, 0.66) ? [L.TC, c.i + L.bd - (capeLip(c, 0.34, 0.66) ? 1 : 0)] : null),   // a shoulder cape in the trim's cloth, shaded under its edge
  facing: (c, L) => (c.p === 2 && c.f > 0.56 ? [L.TC, c.i + L.bd] : c.trunk && within(c.f, 0.04, 0.3) && c.t > 0.3 ? [L.TC, c.i + L.bd] : null),   // the front edges turned back to show their facing
  frogging: (c, L) => (c.trunk && within(c.t, 0.3, 0.78) && c.f > -0.1 && rows(c, 6.4)[1] < 0.42 ? (L.tier < 5 ? [L.M, c.i - 1] : [L.T, c.f > 0.3 ? Math.max(1, L.ts - 1) : L.ts]) : null),   // braid in bars across the chest
  slashes: (c, L) => (c.sleeve && within(c.t, 0.08, 0.5) && cols(c, 1.5, 0.2)[1] < 0.42 ? [L.TC, c.i + L.bd] : null),      // the upper sleeves paned: a stripe of the cloth beneath down each
  fur: (c, L) => (c.trunk && c.t > 0.78 ? [L.fur, c.i + (L.bd < 0 ? -1 : 0)] : c.sleeve && (c.t < 0.08 || c.t > 0.78) ? [L.fur, c.i - (c.t > 0.78 && c.t < 0.83 ? 1 : 0) + (L.bd < 0 ? -1 : 0)] : null),   // fur at the collar and the cuffs
  gorget: (c, L) => (c.trunk && c.t > 0.76 ? (c.t < 0.81 ? [L.TM, 0] : [L.TM, Math.max(1, c.i + L.tmk)]) : null),         // a plate at the throat
  badge: (c, L) => { const k = markAt(c, MARKS[BADGES[L.h % BADGES.length]], 0.26); return k === 3 ? [L.M, c.i] : k ? [k > 1 ? L.T : L.TC, k > 1 ? L.ts : c.i + L.bd] : null; },   // a device on the skirt
};

// ---------------------------------------------------------------- what the best of them do (the cloth's part; src/coatfx.js does the air's)
// each: cloth(c, L) -> [ramp, step] over everything else ([null, step]: the cloth under it, moved to that step), or null;
// n phases at `rate` ticks; a glow (the ink round the cloth that is alight takes it), a trail and motes. `bright`: it is
// fire or lightning and may be lighter than his face; every other look is held under it like the cloth itself.
// A narrow strip of skirt (a tail flying, the far skirt: c.hw < 5) takes one row of a hem's light, never a detached lump of it.
const thin = (c) => c.hw < 5;
const flameEdge = (c, ph, n, lo, span) => (thin(c) ? 0.94 : lo + span * (0.5 + 0.5 * Math.sin(c.f * 4.2 + (ph / n) * 6.283 + c.p * 1.7)) * (0.6 + 0.4 * Math.sin(c.f * 9 - (ph / n) * 12.566)));
// a light worked into the cloth: a block of four pixels in one cell in four of a coarse grid, at fixed places, coming and going
const star = (c, ramp, seed, top = 5) => { const nx = c.far ? 1 : 2, ny = c.skirt ? 5 : c.sleeve ? 3 : 2.6, x = ((c.f + 1) / 2) * nx, y = c.t * ny, gx = Math.floor(x), gy = Math.floor(y), h = hash2(gx + c.p * 7, gy, seed); if (h > 0.28) return null;
  const tw = (Math.floor(h * 400) + c.ph) % 8; if (tw > 4 || Math.abs(x - gx - 0.5) > 0.25 || Math.abs(y - gy - 0.5) > 0.22) return null; return [ramp, tw < 2 ? top : top - 1]; };
const ease = (k) => k * k * (3 - 2 * k);
// a band of light two rows deep that runs down him and is gone, slow at both ends: one step up the cloth's own ramp, never across his arms
const sheen = (c, k) => (c.sleeve || c.i < 1 || k < 0 || k > 1 || Math.abs(down(c) - ease(k)) >= 0.026 ? null : [null, c.i + 1]);
const THEMES = {
  sun: { n: 12, rate: 5, glow: 'ENV.gold', trail: ['ENV.gold', 4, 2], cloth: (c) => sheen(c, c.ph / 9) },
  stars: { n: 8, rate: 9, glow: 'GARRISON.starfire', trail: ['GARRISON.starfire', 3, 1], cloth: (c) => star(c, 'GARRISON.starfire', 3, 3) },
  // a saint's coat: a band of gold above the hem with the light going round it, and gold lights in the cloth
  halo: { n: 12, rate: 6, bright: true, glow: 'ENV.gold', trail: ['ENV.gold', 4, 2], cloth: (c) => { if (c.skirt && within(c.t, 0.76, 0.88) && !thin(c)) { const w = fr((c.f + 1) / 4 + (c.p === 1 ? 0.5 : 0) - c.ph / 12); return ['ENV.gold', w < 0.25 ? 4 : w < 0.5 ? 3 : 2]; } return star(c, 'ENV.gold', 5, 4); } },
  ember: { n: 8, rate: 4, bright: true, glow: 'ARMS.ochre', trail: ['ARMS.ochre', 4, 2], cloth: (c) => { if (!c.skirt) return null; const e = flameEdge(c, c.ph, 8, 0.58, 0.2); return c.t > e ? ['ENV.flame', cl(Math.floor((c.t - e) * 14), 0, 4)] : c.t > e - 0.05 ? ['ARMS.ember', 0] : null; } },
  candle: { n: 8, rate: 4, bright: true, glow: 'ARMS.ivory', trail: ['ARMS.ivory', 3, 1], cloth: (c) => { if (!c.skirt) return null; const e = flameEdge(c, c.ph, 8, 0.74, 0.14); return c.t > e ? ['ENV.glassG', cl(2 + Math.floor((c.t - e) * 16), 2, 4)] : null; } },
  gravefire: { n: 8, rate: 5, bright: true, glow: 'HERO.verdigris', trail: ['ENV.verdigris+HERO.verdigris', 4, 3], cloth: (c) => { if (!c.skirt) return null; const e = flameEdge(c, c.ph, 8, 0.6, 0.2); return c.t > e ? ['ENV.verdigris+HERO.verdigris', cl(2 + Math.floor((c.t - e) * 10), 2, 4)] : null; } },
  forge: { n: 6, rate: 7, bright: true, glow: 'ARMS.linen', trail: ['ARMS.linen', 3, 1], cloth: (c) => { if (!c.skirt || c.t < 0.5 || thin(c)) return null; const [, yl] = rows(c, 4); if (yl > 0.2) return null; return ['ENV.flame', [0, 1, 2, 2, 1, 0][c.ph % 6] + (c.j > 1 ? 1 : 0)]; } },
  // smoke climbing the skirts in slow curls
  smoke: { n: 12, rate: 6, glow: 'ZOMBIE.shroud', trail: ['ZOMBIE.shroud', 3, 1], cloth: (c) => { if (!c.skirt || c.t < 0.34 || thin(c)) return null; const w = fr(c.t * 2.2 + c.ph / 12 + 0.12 * Math.sin(c.f * 3.4 + c.p * 2)); return w < 0.14 && cols(c, c.far ? 1 : 2, 0.6)[1] < 0.62 ? ['ARMS.ray', c.t > 0.7 ? 2 : 1] : null; } },
  shroud: { n: 10, rate: 6, glow: 'GARRISON.oath', trail: ['GARRISON.oath', 3, 1], cloth: (c) => { if (!c.skirt) return null; const e = thin(c) ? 0.94 : 0.66 + 0.1 * Math.sin(c.f * 3 + (c.ph / 10) * 6.283); return c.t > e ? ['GARRISON.oath', cl(1 + Math.floor((c.t - e) * 12), 1, 3)] : null; } },
  moon: { n: 16, rate: 4, glow: 'ARMS.silver', trail: ['ENV.glass', 5, 3], cloth: (c) => sheen(c, c.ph / 12) },
  tide: { n: 12, rate: 5, glow: 'ARMS.teal', trail: ['ARMS.teal', 4, 2], cloth: (c) => { if (c.sleeve) return null; const w = fr(down(c) * 2.6 - c.ph / 12 + 0.07 * Math.sin(c.f * 3.2)); return w < 0.16 ? ['GARRISON.oath', cl(c.j + 1, 1, 3)] : w < 0.3 ? ['ARMS.teal', c.j + 2] : null; } },
  // roses worked into the skirts, opening one after another
  rose: { n: 8, rate: 9, glow: 'FOLK.pink', trail: ['FOLK.pink', 4, 2], cloth: (c) => { if (!c.skirt || c.t < 0.3 || thin(c)) return null; const [gy, yl] = rows(c, 4.6), [gx, xl] = cols(c, c.far ? 1 : 2, (gy & 1) * 0.5), h = hash2(gx + c.p * 5, gy, 21); if (h > 0.5) return null;
    const open = (Math.floor(h * 64) + c.ph) % 8, d = Math.abs(xl - 0.5) * 0.7 + Math.abs(yl - 0.5); return d < (open < 5 ? 0.36 : 0.22) ? ['FOLK.pink', d < 0.14 ? 4 : open < 5 ? 3 : 2] : null; } },
  // lightning in the lower skirts, seldom: it gathers, strikes pale blue, and dies away
  storm: { n: 16, rate: 4, bright: true, glow: 'GARRISON.storm', trail: ['GARRISON.storm', 3, 1], cloth: (c) => { const k = c.ph % 8; if (k > 2 || !c.skirt || c.t < 0.45 || thin(c)) return null; const z = 0.5 * Math.sin(c.t * 9 + (c.ph >> 3) * 2.4 + c.p) + 0.2 * Math.sin(c.t * 23 + c.p);
    if (Math.abs(c.f - z) >= (c.far ? 0.5 : 0.22) || (k === 0 && c.t > 0.72)) return null; return ['GARRISON.storm', k === 1 ? 3 : 2]; } },
  polish: { n: 16, rate: 4, glow: 'HERO.steel', trail: ['HERO.steel', 4, 2], cloth: (c) => sheen(c, c.ph / 12) },
  // rust eating up from the hem in patches
  flake: { n: 8, rate: 10, glow: 'ZOMBIE.rust', trail: ['ZOMBIE.rust', 4, 2], cloth: (c) => { if (!c.skirt || c.t < 0.5 || thin(c)) return null; const [gy] = rows(c, 8), [gx] = cols(c, c.far ? 1 : 2), h = hash2(gx + c.p * 3, gy, 31); return h < (c.t - 0.45) * 0.9 ? ['ZOMBIE.rust', 2 + ((Math.floor(h * 80) + c.ph) % 8 < 2 ? 1 : 0)] : null; } },
  // it tolls: a ring of light runs down him from the shoulders, and a second after it
  bell: { n: 16, rate: 5, glow: 'GARRISON.brass', trail: ['GARRISON.brass', 4, 2], cloth: (c) => sheen(c, c.ph / 9) || sheen(c, (c.ph - 4) / 9) },
  // ---- the second forging's
  // rime climbing from the hem in points, and ice in the cloth that catches the light in turn
  frost: { n: 8, rate: 9, glow: 'GARRISON.frost', trail: ['GARRISON.frost', 3, 2], cloth: (c) => { if (c.skirt) { const e = thin(c) ? 0.94 : 0.74 + 0.12 * tri(((c.f + 1) / 2) * (c.far ? 1 : 2) + c.p * 0.3); if (c.t > e) return ['GARRISON.frost', cl(2 + Math.floor((c.t - e) * 12), 2, 3)]; } return star(c, 'GARRISON.frost', 11, 3); } },
  // it weeps: two runs of blood down the skirts, a hem that is never dry
  blood: { n: 12, rate: 5, glow: 'ENV.blood', trail: ['ENV.blood', 3, 1], cloth: (c) => { if (!c.skirt) return null; if (c.t > 0.92) return ['ENV.blood', c.j > 1 ? 3 : 2]; if (thin(c) || c.t < 0.3) return null; const [k, xl] = cols(c, c.far ? 1 : 2); if (!within(xl, 0.3, 0.75)) return null;
    const d = 0.3 + 0.7 * fr(c.ph / 12 + hash2(k, c.p, 9)) - c.t; return d > 0 && d < 0.24 ? ['ENV.blood', d < 0.08 ? 3 : 0] : null; } },
  // a briar that climbs the skirts, its flowers opening and closing
  thorn: { n: 8, rate: 9, glow: 'ARMS.jade', trail: ['ARMS.jade', 4, 2], cloth: (c) => { if (!c.skirt || c.t < 0.2 || thin(c)) return null; const z = 0.5 * Math.sin(c.t * 11 + c.p * 2.1), d = c.f - z, [gy, yl] = rows(c, 5);
    if (Math.abs(d) < (c.far ? 0.5 : 0.24) && within(yl, 0.3, 0.7) && (gy + c.ph) % 4 < 2) return ['FOLK.pink', (gy + c.ph) % 4 ? 3 : 4]; return Math.abs(d) < (c.far ? 0.3 : 0.15) ? ['ARMS.jade', c.j + 2] : null; } },
  // a dark band above the hem with signs in it that light one after another, and a light or two higher in the cloth
  hex: { n: 10, rate: 6, glow: 'GARRISON.hex', trail: ['GARRISON.hex', 4, 2], cloth: (c) => { if (c.skirt && within(c.t, 0.74, 0.88) && !thin(c)) { const [k, xl] = cols(c, c.far ? 1 : 2, 0.25); return xl < 0.5 && within(c.t, 0.78, 0.86) ? ['GARRISON.hex', (k + c.p + c.ph) % 5 < 2 ? 4 : 2] : ['GARRISON.witch', 1]; } return star(c, 'GARRISON.hex', 17, 3); } },
  // the northern lights: two veils of colour that drift down the cloth across each other
  aurora: { n: 16, rate: 5, glow: 'ARMS.teal', trail: ['ARMS.teal', 4, 2], cloth: (c) => { const w = fr(down(c) * 1.5 + 0.16 * Math.sin(c.f * 2.6 + (c.ph / 16) * 6.283) - c.ph / 16); return w < 0.1 ? ['ARMS.teal', c.j + 2] : w < 0.19 ? ['GARRISON.starfire', c.j + 1] : null; } },
  // a sheen that runs down the feathers
  feather: { n: 14, rate: 5, glow: 'ARMS.teal', trail: ['ARMS.teal', 4, 2], cloth: (c) => sheen(c, c.ph / 10) },
  // a ring of cold light that widens across the skirts and closes again, the lights in the cloth going out as it passes
  eclipse: { n: 16, rate: 5, glow: 'GARRISON.starfire', trail: ['GARRISON.starfire', 3, 1], cloth: (c) => { if (c.sleeve) return null; const r = Math.hypot((down(c) - 0.6) * 2.4, c.far ? 0.4 : c.f * 0.5), at = c.ph < 9 ? c.ph / 8 : (16 - c.ph) / 8; if (Math.abs(r - at) < 0.04) return ['GARRISON.starfire', 2]; return r > at + 0.05 ? star(c, 'GARRISON.starfire', 23, 3) : null; } },
  // its ribs are dark in the cloth and the blood runs down them one at a time; the hem beats red
  bone: { n: 12, rate: 6, glow: 'ARMS.crimson', trail: ['ARMS.ivory', 3, 1], cloth: (c) => { if (!c.skirt) return null; if (c.t > 0.92) return ['ARMS.crimson', c.ph % 6 < 3 ? 3 : 2]; if (c.p !== 2 || c.t < 0.2 || c.t > 0.86 || Math.abs(c.f) > 0.7) return null;
    const [r, yl] = rows(c, 6.5); if (yl >= 0.34) return null; return r === 1 + (c.ph % 6) ? ['ARMS.crimson', 3] : [null, c.i - 1]; } },
  // the road's dust in its skirts, lifting and settling
  dust: { n: 10, rate: 7, glow: 'ARMS.ash', trail: ['ARMS.ash', 4, 2], cloth: (c) => { if (!c.skirt) return null; const e = thin(c) ? 0.94 : 0.8 + 0.08 * Math.sin(c.f * 3.4 + (c.ph / 10) * 6.283 + c.p); return c.t > e ? ['ARMS.ash', cl(2 + Math.floor((c.t - e) * 14), 2, 3)] : null; } },
  // a pyre's leavings: embers that breathe along the hem, and its smoke climbing the skirts
  pyre: { n: 12, rate: 6, bright: true, glow: 'ARMS.ember', trail: ['ARMS.ember', 3, 1], cloth: (c) => { if (!c.skirt) return null; if (c.t > 0.9) { if (thin(c)) return ['ENV.flame', 0]; const [k, xl] = cols(c, c.far ? 1 : 2, 0.2), hot = (k * 5 + c.p * 3 + c.ph) % 6; return ['ENV.flame', xl < 0.55 ? (hot < 2 ? 2 : hot < 4 ? 1 : 0) : 0]; }
    if (c.t < 0.36 || thin(c)) return null; const w = fr(c.t * 2.2 + c.ph / 12 + 0.12 * Math.sin(c.f * 3.4 + c.p * 2)); return w < 0.13 && cols(c, c.far ? 1 : 2, 0.6)[1] < 0.62 ? ['ARMS.ray', c.t > 0.7 ? 2 : 1] : null; } },
};
const THEME_OF = { gold: 'sun', obsidian: 'stars', copper: 'ember', iron: 'forge', leather: 'smoke', linen: 'shroud', silver: 'moon', teal: 'tide', plum: 'rose', blued: 'storm', steel: 'polish', rust: 'flake', verdigris: 'gravefire', bronze: 'bell',
  blood: 'blood', jade: 'thorn', indigo: 'aurora', frost: 'frost', moss: 'thorn', latten: 'bell', witch: 'hex', shroud: 'shroud', saffron: 'sun', ivory: 'bone', ash: 'dust' };
// a set's best pieces all do the one thing
const SET_THEME = { sexton: 'gravefire', vigil: 'candle', rookery: 'feather', founder: 'forge', pilgrim: 'dust', widow: 'rose', ossuary: 'bone', starless: 'eclipse' };
// how a set finishes its hem: a solid band of its second colour, cut one of these ways ('studs': the band with its metal set in it)
const SET_HEM = { sexton: 'studs', vigil: 'crenel', rookery: 'scallop', founder: 'double', pilgrim: 'scallop', widow: 'studs', ossuary: 'crenel', starless: 'double' };
// a few are named for what they do (a piece may also say so itself: `sign` on it, src/kit.js)
const SIGNED = { armour51: 'bell', armour57: 'tide', armour60: 'halo', armour59: 'candle', moonplate: 'moon', armour58: 'pyre' };
// and a few are not what their metal would make them: the Candlemas cuirass is wax-red lacquer with its gold kept to the edges, the
// Penitent wears ash over a pyre, and Saint Anselm's gambeson is the night sky and gold whatever house keeps it (`wear` on a piece does the same)
const OVER = { armour59: { M: 'GARRISON.ember', U: 'FOLK.black' }, armour58: { M: 'FOLK.grey', U: 'FOLK.black', TC: 'GARRISON.ember', div: 2 }, armour60: { M: 'GARRISON.star', TC: 'ENV.gold', U: 'ARMS.linen', T: 'ENV.gold' } };
const FIRE = new Set(['ember', 'forge', 'candle', 'pyre']);
// a relic carries a stone at the throat
const GEMS = ['ENV.glassR', 'ENV.glass', 'ENV.glassG', 'ENV.glassV', 'ARMS.jade'];
// the fur a trim brings
const FUR = { gold: 'ARMS.ash', brass: 'ARMS.ash', copper: 'ARMS.horn', iron: 'GARRISON.hide', ebony: 'GARRISON.hide', silver: 'ARMS.ivory', ivory: 'ARMS.ivory', crimson: 'ARMS.ivory', steel: 'ARMS.ray', jade: 'ARMS.ash', starfire: 'ARMS.ray' };
// the pieces the road began with have no `parts` on them: what they are made of, for their coats
const OLD_COATS = { jack: { shape: 'jack', detail: 'plain', metal: 'linen', trim: 'iron', tier: 0 }, mail: { shape: 'mail', detail: 'belt', metal: 'iron', trim: 'iron', tier: 2 }, brigandine: { shape: 'brig', detail: 'plain', metal: 'plum', trim: 'gold', tier: 5 },
  bonecoat: { shape: 'ribs', detail: 'plain', metal: 'ivory', trim: 'silver', tier: 7 }, cuirass: { shape: 'cuirass', detail: 'fauld', metal: 'steel', trim: 'brass', tier: 9 }, moonplate: { shape: 'moon', detail: 'plain', metal: 'obsidian', trim: 'silver', tier: 15 } };
const LACQUER = new Set(['plum', 'linen', 'leather', 'teal', 'blood', 'jade', 'indigo', 'moss', 'witch', 'shroud', 'saffron', 'ivory', 'ash']);   // cloths: plate 'of' one is lacquered in its colour, dark and rich, and is not worn a step up as bare metal is
const NOBORDER = new Set(['robe', 'moon', 'pelisse', 'dalmatic']), NOCUFF = new Set(['robe', 'pelisse', 'greatcoat', 'dalmatic', 'doublet']);   // shapes that finish their own hem, or their own cuffs
const far3 = (a, b) => Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) + Math.abs(a[2] - b[2]);
// the relics in the order of the road, so each can be given a device, a metal and a stone no other of its band has
let RELICS = null; const relicNo = (id) => { if (!RELICS) RELICS = Object.keys(ALL_ARMOUR).filter((k) => ALL_ARMOUR[k].rare).sort((a, b) => (ALL_ARMOUR[a].tier - ALL_ARMOUR[b].tier) || (a < b ? -1 : 1)); return RELICS.indexOf(id); };

const COATS = new Map();
export function coatLookOf(id) {
  if (COATS.has(id)) return COATS.get(id); const it = ALL_ARMOUR[id]; let look = null;
  if (it && (it.parts || OLD_COATS[id])) {
    const p = it.parts || OLD_COATS[id], tier = it.tier ?? OLD_COATS[id].tier, h = hashS(id), W = it.set ? LIVERY[it.set] : null, rare = !!it.rare, rn = rare ? relicNo(id) : -1;
    const tk = it.sign || SIGNED[id] || (W ? SET_THEME[it.set] : THEME_OF[p.metal]), full = tier >= 15 || (!!W && tier >= 13), light = !full && (tier >= 12 || rare), TH = (full || light) && THEMES[tk];
    const bright = BRIGHT.has(p.metal), plated = PLATE.has(p.shape) || p.shape === 'moon' || p.shape === 'splint', clothy = CLOTHY.has(p.shape), low = tier < 5;
    const L = { shape: p.shape, tier, h, rare, bright, M: W ? W.cloth : (low && MUTED[p.metal]) || METAL[p.metal], T: W ? W.metal : TRIM[p.trim], TC: W ? W.second : TCLOTH[p.trim], U: W ? W.second : UNDER[p.trim] };
    L.TM = W ? W.metal : TRIM[p.trim] === 'ARMS.ebony' ? 'ENV.iron' : TRIM[p.trim]; L.fur = W ? (lum(rampOf(W.second)[2]) > 0.2 ? W.second : 'ARMS.ash') : FUR[p.trim] || 'ARMS.ash';
    if (!W && (L.U === L.M || (p.metal === 'plum' && p.trim === 'crimson') || (p.metal === 'obsidian' && p.trim === 'ebony') || (p.metal === 'teal' && p.trim === 'copper'))) L.U = p.metal === 'linen' ? 'FOLK.slate' : 'ARMS.linen';   // the second cloth must part from the first
    if (p.shape === 'tabard' && !W && h % 3) L.U = ['ARMS.linen', 'FOLK.indigo', 'ARMS.jade', 'FOLK.black', 'ARMS.ochre'][(h >>> 4) % 5];   // heralds do not all reach for the same second tincture
    if (full && FIRE.has(tk) && !W) L.U = 'FOLK.black';   // what burns is charred
    const bare = tier < 3 && !rare && !W;   // nothing gilt on a poor man's coat: its hem is the cloth turned up and stitched (and dark with the road), its buttons horn, its fittings iron
    if (bare) L.T = L.TM = 'ENV.iron';
    if (rare) L.T = L.TM = RELIC_METAL[rn % 4];   // a relic's metal: no other relic of its band of tiers has it
    if (W && p.shape === 'tabard') L.div = 7;      // a set's tabard is its own cloth with a pale of its second colour: the house's ground is never parted away
    Object.assign(L, OVER[id], it.wear);
    const b2 = (r) => rampOf(r)[cl(2 + keyOf(r), 0, 5)];
    if (!W && far3(b2(L.U), b2(L.M)) < 70) L.U = far3(b2('ARMS.linen'), b2(L.M)) > far3(b2('FOLK.slate'), b2(L.M)) ? 'ARMS.linen' : 'FOLK.slate';
    // BELOW TIER 5 NOTHING CONTRASTS: the second cloth is undyed stuff, and whatever would be in the trim's cloth (a cape, a
    // collar, a sash, lacing, fur) is the coat's own, a step down. Colour is earned at 5.
    if (low) { if (W) L.U = L.M; else if (!OVER[id] && !it.wear) { const dull = ['FOLK.slate', 'ARMS.horn', 'ARMS.linen', 'GARRISON.hide'].filter((r) => far3(b2(r), b2(L.M)) >= 70); L.U = dull[h % dull.length] || 'ARMS.linen'; } L.TC = L.fur = L.M; }
    else if (L.TC === L.M || far3(b2(L.TC), b2(L.M)) < 70) L.TC = far3(b2(L.U), b2(L.M)) >= 70 ? L.U : far3(b2('ARMS.linen'), b2(L.M)) > far3(b2('FOLK.black'), b2(L.M)) ? 'ARMS.linen' : 'FOLK.black';   // the trim's cloth must part from the piece's own (a border nobody can see is no border)
    if (!low && L.fur === L.M) L.fur = 'ARMS.ash';
    L.S = W ? L.M : L.U;                 // the cloth of the skirts below a harness's plates (a set's are its own ground)
    L.mailR = W ? L.M : 'ENV.iron';      // a tabard's sleeves
    L.bd = low ? -1 : lum(b2(L.TC)) > lum(b2(L.M)) ? 1 : 0;   // a border lighter than the coat is laid a step up to stand off it; a darker one stands off as it is
    const K = { [L.U]: keyOf(L.U), [L.TC]: keyOf(L.TC), [L.fur]: keyOf(L.fur), [L.S]: keyOf(L.S), [L.mailR]: keyOf(L.mailR), [L.M]: keyOf(L.M) + (L.lift || 0) }, sM = K[L.M], top = tops(L.M), bM = rampOf(L.M)[cl(1 + sM, 0, 5)];
    const navy = bM[2] > bM[0] * 1.2 && bM[2] >= bM[1] && lum(bM) < 0.2 && lum(rampOf(L.M)[cl(3 + sM, 0, 5)]) < 0.4;   // a dark blue coat would merge with his trousers and the stone: its lit side is worn a step up, its rim is slate, its hem a pale row
    { const b = lum(bM); L.pl = sM <= 0 && b < 0.2 && !LACQUER.has(p.metal) ? 1 : 0; L.glare = lum(rampOf(L.M)[cl(1 + sM + L.pl, 0, 5)]) > 0.3; L.cap = Math.min(L.glare ? Math.max(3, top - sM - 1) : 5, capOf(L.M) - sM); }   // plate is worn a step up where its metal is dark; a pale metal gets no ridge of light and never its last step
    { const want = lum(bM) + 0.3, R = rampOf(L.T); L.ts = 1; for (let k = 2; k <= capOf(L.T); k++) if (Math.abs(lum(R[k]) - want) < Math.abs(lum(R[L.ts]) - want)) L.ts = k; }   // the step a stud or a nail head is struck in: bright against this cloth, never a glare
    L.tmk = lum(rampOf(L.TM)[2]) > 0.5 ? -1 : 0;   // a pale metal on cloth is worn a step down
    const shape = SHAPES[p.shape], detail = DETAILS[p.detail] || DETAILS.plain, gem = rare ? GEMS[rn % GEMS.length] : null, dev = W ? MARKS[W.mark] : rare ? MARKS[RELIC_MARK[rn % RELIC_MARK.length]] : null;
    const glint = !full && plated && tier >= 7, purple = ['plum', 'obsidian', 'witch'].includes(p.metal) && !W;
    const border = tier >= 5 && !NOBORDER.has(p.shape), hem = !border ? null : W ? SET_HEM[it.set] : tier >= 10 ? ['crenel', 'scallop', 'double'][h % 3] : 'band', motif = hem === 'studs';
    const own = plated || p.shape === 'doublet' ? L.S : L.M;   // the cloth the skirts are in
    const cuffs = (W ? tier >= 12 : tier >= 7) && !plated && !NOCUFF.has(p.shape), lined = tier >= 5 && L.U !== own, faced = tier >= 11 && clothy && p.shape !== 'robe' && p.shape !== 'pelisse' && p.detail !== 'facing' && !!(h & 8);
    const sprigs = tier >= 9 && clothy && p.shape !== 'brocade' && p.shape !== 'tabard' && p.shape !== 'dalmatic' ? (tier >= 13 ? 2 : 1) : 0;   // a rich cloth is figured: sprigs in its own thread, then in the trim's
    const piped = plated && tier >= 5 && p.shape !== 'moon', ringed = p.shape === 'mail' && tier >= 6, necked = (W ? tier >= 12 : tier >= 9) && clothy && p.detail !== 'collar' && p.detail !== 'fur' && p.detail !== 'gorget' && p.shape !== 'pelisse' && p.shape !== 'greatcoat';
    const patch = tier < 2 && !W ? [0.34 + (h % 5) * 0.07, -0.7 + ((h >>> 3) % 4) * 0.25] : null;   // and it has been mended
    // where the border begins on a skirt (t): a solid band, cut square, in two-pixel crenels or in scallops four pixels across
    const edge = (c) => (hem === 'crenel' ? 0.84 + (Math.floor(((c.f + 1) / 2) * (c.far ? 2 : 4)) & 1 ? 0.06 : 0) : hem === 'scallop' ? 0.9 - 0.24 * fr(((c.f + 1) / 2) * (c.far ? 1 : 2)) * (1 - fr(((c.f + 1) / 2) * (c.far ? 1 : 2))) : 0.86);
    // the last word on a pixel: in the deepest shade a pattern is gone (the form comes first); the ramp is worn at its key;
    // where it runs out under the painter's crest the moon finishes it; and nothing is lighter than the light on his face
    const fin = (c, r) => { const R = r[0], s = K[R]; let k = r[1]; if (c.i < 1) k = Math.min(k, s !== undefined ? 0 : 1);
      if (s !== undefined) { k += s; if (R === L.M) { if (navy && c.i >= 2) k++; if (k > top && c.i >= (navy ? 3 : 4)) return [MOON, 2]; } }
      r[1] = cl(k, 0, capOf(R)); if (R === 'ARMS.ivory' && c.skirt && c.i === 2 && r[1] === capOf(R)) return ['ENV.limeH', 2];   // bone is held so far under his face that its body and its light fall on one tone: the body is worn half a step down, or the pleats of a spread skirt are lost
      return r; };
    look = { key: id, base: L.M, trim: L.T, lining: L.U, tier, keyed: null,
      phase: full ? (t) => Math.floor(t / TH.rate) % TH.n : glint ? (t) => { const n = Math.floor((t % 220) / 3); return n < 14 ? n : -1; } : null,
      shade: (c) => {
        c.hot = false;
        if (full) { const s = TH.cloth(c, L); if (s) { c.hot = true; if (s[0]) { if (!TH.bright) s[1] = Math.min(s[1], capOf(s[0])); return s; } const u = look.under(c); u[1] = cl(u[1] + (s[1] - c.i), 0, capOf(u[0])); return u; } }
        else if (TH && c.skirt && c.t > 0.8) c.hot = true;   // a touch of it: only the hem's edge takes its light
        const u = look.under(c); if (glint && c.ph >= 0 && sheen(c, c.ph / 13)) u[1] = Math.min(u[1] + 1, capOf(u[0])); return u; },
      under: (c) => {
        let r = null;
        if (c.skirt) {
          const nar = thin(c);   // a narrow strip of skirt: its hem is one row
          if (hem) { const e = nar ? 0.94 : edge(c);
            if (c.t > e) r = motif && !nar && !c.far && within(c.t, 0.89, 0.95) && cols(c, 2, 0.25)[1] < 0.5 ? [L.T, L.ts] : [L.TC, c.i + L.bd];
            else if (hem === 'double' && !nar && within(c.t, 0.76, 0.8)) r = [L.TC, c.i + L.bd]; }
          if (!r && rare && !nar && within(c.t, hem ? 0.79 : 0.9, hem ? 0.83 : 0.95)) r = [L.T, c.far ? 1 : L.ts];   // a relic's own line of its metal above the hem
          if (!r && lined && c.p === 3) r = [L.U, c.i + 1];                                          // the lining, seen as the skirts fly
          if (!r && bare && c.t > 0.9) r = [own, c.i - 1];                                           // a poor coat's hem, dark with the road
          if (!r && ringed && c.t > 0.92) r = [L.T, c.far ? 1 : L.ts];                               // a row of the trim's rings at a hauberk's hem
          if (!r && faced && c.p === 2 && c.f > 0.58) r = [L.TC, c.i + L.bd];
          if (!r && dev) { const k = markAt(c, dev, W ? 0.24 : 0.3); if (k) { const g = shape(c, L)[0];   // the device: a set's mark in its second colour (its accent in its metal once it has earned it), a relic's in its own metal with its stone
            r = k === 3 ? [g, c.i] : rare ? (k > 1 ? [gem, 3] : [L.T, L.ts]) : g === W.second || (k > 1 && tier >= 6) ? [W.metal, L.ts] : [W.second, c.i + 1]; } }
        }
        else if (c.sleeve) { if (cuffs && c.t > 0.8) r = [L.TC, c.i + L.bd]; else if (ringed && c.t > 0.9) r = [L.T, c.far ? 1 : L.ts]; else if (piped && p.shape !== 'mail' && p.shape !== 'scale' && p.shape !== 'lamellar' && within(c.t, 0.24, 0.3)) r = [L.T, c.far ? 1 : L.ts]; }   // (a plate's edge piped in the trim)
        else { if (gem && within(c.t, 0.6, 0.74) && within(c.f, 0.02, 0.3)) r = [gem, c.t > 0.67 ? 4 : 3];
          else if ((cuffs || necked) && c.t > (necked ? 0.84 : 0.9)) r = [L.TC, c.i + L.bd];
          else if (piped && (p.shape === 'cuirass' || p.shape === 'harness' || p.shape === 'splint') && c.t > 0.86) r = [L.T, L.ts];
          else if (purple && c.t > 0.86) r = ['FOLK.black', c.i + 1]; }   // a dark collar, so a coat near his scarf's colour does not swallow it
        if (!r) r = detail(c, L);
        if (!r && patch && c.p === 2 && within(c.t, patch[0], patch[0] + 0.13) && within(c.f, patch[1], patch[1] + 0.62)) r = [L.M, c.i - 1];
        if (!r) { r = shape(c, L); if (sprigs && c.skirt && !c.far && r[0] === L.M && c.i >= 1 && within(c.t, 0.14, 0.8)) { const [gy, yl] = rows(c, 4.4), xl = cols(c, 2, (gy & 1) * 0.5 + 0.25)[1]; if (Math.abs(xl - 0.5) * 1.6 + Math.abs(yl - 0.5) < 0.3) r = sprigs > 1 ? [L.TC, c.i + L.bd] : [L.M, c.i + 1]; } }
        return fin(c, r); },
      // the painter's gold on him (the hem's braid, the buttons): [ramp, step], or null for the trim as it is. On a narrow strip of
      // skirt the braid is one row, so a flying tail never ends in a lump of it.
      braid: (c, g) => { if (c.skirt && thin(c) && g <= 1) return hem ? [L.TC, cl(1 + L.bd + K[L.TC], 0, 5)] : [own, cl(1 + K[own], 0, 5)];
        if (bare) return c.skirt ? (navy ? [MOON, 1] : [own, cl(1 + K[own] + (g > 2 ? 1 : 0), 0, 5)]) : ['ARMS.horn', g];
        if (c.skirt && navy && lum(rampOf(L.T, 5)[g]) < 0.3) return [MOON, g > 2 ? 2 : 1]; return null; },
      fx: TH ? { theme: tk, full, glow: TH.glow, dim: !full, trail: full ? TH.trail : null, air: W ? W.air : null, n: TH.n, rate: TH.rate } : null };
    look.keyed = rampOf(L.M).map((_, i, R) => R[cl(i + sM + (navy && i >= 2 ? 1 : 0), 0, capOf(L.M))]);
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
const BOOT_FUR = { gold: 'ARMS.ochre', brass: 'ARMS.ash', iron: 'FOLK.grey', silver: 'ARMS.ray', copper: 'ZOMBIE.rust', ebony: 'ARMS.ebony', crimson: 'ARMS.horn', bone: 'ARMS.ivory', verdigris: 'GARRISON.ash' };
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
// hobnails run the whole length of a sole, two pixels of nail and one of its dark: lit at the heel and the toe alone, the dark between them reads as a high heel
const nails = (c, L) => L.t(Math.floor(c.t * 9.2) % 3 === 2 ? 1 : 3);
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
  // pattens: a low shoe on a thick wooden sole, flat to the floor (a shade under its waist, never a gap), a sock rolled at the ankle
  clog: (c, L) => { if (c.foot) return Z.fr === 3 ? (c.t > 0.36 && c.t < 0.6 ? [L.W, 1] : [L.W, 2]) : Z.fr === 2 ? [L.W, Z.heel ? 2 : 3] : c.t > 0.3 ? L.m(Z.b) : L.h(c);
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
  // hobnails, all along the sole
  studs: (c, L) => (c.foot && Z.fr === 3 ? nails(c, L) : L.low && c.foot && Z.toe && Z.fr < 3 ? L.t(Z.fr === 0 || c.t > 0.86 ? 3 : 2) : null),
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
const BOOT_MARKS = {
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
const PLATED = new Set(['greave', 'sabaton', 'chausse']), NO_CAP = new Set(['poulaine', 'sandal', 'clog', 'spats', 'sabaton', 'chausse', 'cop', 'greave']), BOOT_GEMS = ['ARMS.crimson', 'ENV.glass', 'ARMS.jade', 'ENV.glassV'], WARM = new Set(['HERO.gold', 'ARMS.ochre', 'ARMS.copper', 'ENV.gold', 'GARRISON.brass', 'ENV.glassG']);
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
    L.m = stuff(M); L.u = stuff(L.U === M ? 'FOLK.black' : L.U); L.p = stuff(T); L.c = stuff(TC); L.g = stuff(V ? V.second : TC0 === M || TC === 'FOLK.black' ? 'ARMS.linen' : TC); L.f = stuff(V ? (set === 'widow' ? V.cloth : V.second) : BOOT_FUR[p.trim]); L.t = T === 'GARRISON.starfire' ? (s) => [T, cl(s, 0, 3)] : (s) => [T, cl(s, 0, 4)]; L.t2 = (s) => [M2, cl(s, 0, 4)];   // (starfire's top step is all but white: a pair keeps under it)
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
    const piping = tier >= 8, orn = tier >= 12 && !full && !V ? (h >> 4) % 3 : -1, gem = it.rare ? BOOT_GEMS[(h >> 6) & 3] : null, mark = V && tier >= 6 && L.top <= 6 ? BOOT_MARKS[V.mark] : null, m0 = Math.max(L.top + 3, 7);
    const bandS = L.hard && !V ? stuff(M2) : V && set === 'widow' ? L.cw : L.c, banded = full || !!V || !!gem;
    // the rows of a pair's band: its first (the cap at the knee of a tall pair, the hose above a low one), its second, and the edge under them
    const b1 = () => (L.top === 2 ? Z.r <= 2 : low ? Z.r === 11 : Z.r === L.top), b2 = () => (L.top === 2 ? Z.r === 3 : low ? Z.r === 12 : Z.r === L.top + 1), b3 = () => (L.top === 2 ? Z.ul : low ? Z.r === 13 : Z.r === L.top + 2), crest = (c) => (L.top === 2 ? Z.r <= 2 && Math.abs(c.f) > 0.66 : low ? Z.r === 11 : Z.r === L.top);
    const trims = (c) => {
      if (c.foot) { if (Z.fr === 3) return set === 'sexton' && !lit ? nails(c, L) : null;   // (a sexton's pair is hobnailed)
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
export const BOOT_ICON = { METAL: BOOT_METAL, MUTED: BOOT_MUTED, TRIM: BOOT_TRIM, TCLOTH: BOOT_TCLOTH, FUR: BOOT_FUR, PLATED, SIGNED: SIGNED_BOOTS };
const BOOT_SAYS = { dash: 'STREAKS AT A RUN', feather: 'FEATHERS ON A LEAP', spark: 'SPARKS FROM THE STONE', coin: 'GLINTS OF GOLD', stomp: 'DUST WHERE HE LANDS', ember: 'EMBERS UNDERFOOT', clover: 'GREEN MOTES UNDERFOOT', dew: 'DEW WHERE HE STEPS',
  lamp: 'A WICK\'S LIGHT UNDERFOOT', drip: 'MARSH WATER AT HIS HEELS', thorn: 'BRIAR LEAVES UNDERFOOT', frost: 'RIME WHERE HE STEPS', toll: 'A RING OF BRASS WHERE HE LANDS', league: 'THE ROAD STREAMING BEHIND', moon: 'MOONLIGHT UNDERFOOT', star: 'STARS STRUCK FROM THE STONE',
  set_sexton: 'GRAVE-LIGHT AT HIS HEELS', set_vigil: 'CANDLE FLAMES UNDERFOOT', set_rookery: 'BLACK FEATHERS ON A LEAP', set_founder: 'FORGE SPARKS FROM THE STONE', set_pilgrim: 'ROAD DUST AT HIS HEELS', set_widow: 'PETALS WHERE HE STEPS', set_ossuary: 'BONE DUST UNDERFOOT', set_starless: 'STARS GOING OUT UNDERFOOT' };
// what a look does, in a few words, for the Outfit page
const THEME_WORDS = { sun: 'GILT THAT CATCHES THE LIGHT', stars: 'STARS IN BLACK GLASS', halo: 'A SAINT\'S GOLD STARS', ember: 'A BURNING HEM', candle: 'A HEM OF CANDLE FLAME', gravefire: 'GRAVE-FIRE AT THE HEM', forge: 'SEAMS LIKE A FORGE', smoke: 'SMOKE IN THE CLOTH', shroud: 'A HEM OF GHOST-LIGHT',
  moon: 'THE MOON RUNS DOWN IT', tide: 'THE TIDE RUNS THROUGH IT', rose: 'ROSES OPEN IN IT', storm: 'LIGHTNING IN THE PLATES', polish: 'MIRROR-BRIGHT', flake: 'RUST EATS AT ITS HEM', bell: 'IT TOLLS',
  frost: 'RIME CLIMBS ITS HEM', blood: 'IT WEEPS', thorn: 'A BRIAR FLOWERS IN IT', hex: 'ITS SIGNS LIGHT IN TURN', aurora: 'THE NORTHERN LIGHTS', feather: 'A SHEEN DOWN ITS FEATHERS', eclipse: 'A RING OF COLD LIGHT', bone: 'ITS BONES GLEAM', dust: 'THE ROAD\'S DUST IN ITS HEM' };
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
const C = { p: 0, skirt: false, sleeve: false, trunk: false, far: false, shaft: false, foot: false, t: 0, f: 0, i: 0, j: 0, ph: -1, hot: false, hw: 99 };   // hw: how wide (px) the pixel's skirt panel is at its hem in this frame (99 off the skirts)
const HW = [0, 0, 0, 0];
export function dress(q, m, w, h, flip, CL, BL, cph = -1, bph = -1) {
  const T = families(), base = CL && (CL.keyed || rampOf(CL.base)), ctrim = CL && rampOf(CL.trim, 5), lin = CL && rampOf(CL.lining, 5), btrim = BL && rampOf(BL.trim, 5);
  const glow = (CL && CL.fx && CL.fx.glow) || null, lit = glow ? new Uint8Array(w * h) : null, ink = glow ? [] : null;
  if (CL) { HW[1] = HW[2] = HW[3] = 0; for (let k = 0; k < m.length; k += 4) if (m[k + 3] && m[k] >= 1 && m[k] <= 3 && m[k + 1] > 204) HW[m[k]]++; }   // each skirt panel's last fifth, counted: about five rows of it, so a fifth of the count is its width at the hem
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = (y * w + x) * 4; if (!q[o + 3]) continue; const e = T.get(key3(q[o], q[o + 1], q[o + 2])); if (!e) continue;
    const mo = (y * w + (flip ? w - 1 - x : x)) * 4, pt = m[mo + 3] ? m[mo] : 0, fam = e[0]; let to = null;
    if (fam === 5) { if (ink) ink.push(o); continue; }
    if (fam === 0 || fam === 3 || (fam === 1 && pt && pt < 7 && CL && CL.braid)) {
      const boot = pt >= 7; if (fam === 3 ? !(BL && boot) : !CL) continue;
      C.p = pt; C.skirt = pt >= 1 && pt <= 3; C.sleeve = pt === 5 || pt === 6; C.trunk = pt === 4; C.far = pt === 3 || pt === 6 || pt === 8 || pt === 10; C.shaft = pt === 7 || pt === 8; C.foot = pt === 9 || pt === 10;
      C.t = m[mo + 1] / 255; C.f = m[mo + 2] / 127 - 1; C.i = e[1]; C.j = fam === 0 ? (e[1] <= 0 ? 0 : e[1] >= 3 ? 2 : 1) : e[1]; C.ph = fam === 3 ? bph : cph; C.hot = false; C.hw = C.skirt ? HW[pt] / 5 : 99;
      if (fam === 0) { if (!pt || boot) to = base[e[1]]; else { const s = CL.shade(C); to = rampOf(s[0])[cl(s[1], 0, 5)]; if (lit && C.hot) lit[y * w + x] = 1; } }
      else if (fam === 1) { const s = CL.braid(C, e[1]); to = s ? rampOf(s[0])[cl(s[1], 0, 5)] : ctrim[e[1]]; if (lit && C.skirt && CL.fx.dim) lit[y * w + x] = 1; }   // the hem's braid and the buttons, as the coat has them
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
