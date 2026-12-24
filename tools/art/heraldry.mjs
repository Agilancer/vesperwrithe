// Velscour's V, and the things that carry it (docs/HERALDRY.md has the rules and the table of where it belongs).
//
// THE MARK. It is the V of the owner's other games, taken from two places in his repository Agilancer/velscour:
//   tools/phobosdress.py  banner_cloth(): the V woven on every banner of his castle and his city (V_out, a slab-serif V:
//                         two flat serifs, the left stroke lit and the right in shade, the foot drawn down, an arc of
//                         nine thorn studs over it; LIVERIES: gold on blood red, gold on black, blood on black: the war
//                         banner), baked into assets/tiles/phobos/dress.webp (wallbanner_*, standard_*, obelisk)
//   assets/ui/logo.webp, assets/ui/icon.png   the wordmark's V: the heavy left stroke, the lighter right one, the foot
//                         drawn down to a dagger's point
// Here it is set by hand on the pixel grid at six sizes (VEE: 7, 11, 15, 23, 31 and 47 px tall), never a scaled bitmap:
// '#' the stroke's body, '+' its lit arris, '-' the stroke in shade. The one light is upper right, so the LEFT stroke
// (whose inner face looks up at it) is the lit one and the right stroke lies a step down: at every size that is what
// makes it his V and not a chevron. From 23 px up it may wear its crown of thorn studs (o.crown).
//
// THE V AND T RULE: this module is for Velscour's ground only (the Gate of Phobos, the city, the Vesper Road, the
// castle). Never in Bellmourn or the Gallowswood, and never gold on blue (that is Tessariel's blue and gold).
//
//   node tools/art/heraldry.mjs <out dir>     a sheet of every size and every carrier, at 1x and 4x
import { Img, clamp, lerp, hash } from './px.mjs';
import { ENV, INK } from './palette.mjs';
import { cloth, sculpt, trim, rivets, inlay, tone, ix, ON, bar } from './panels/_atelier.mjs';
import { CLOTH } from './cloth.mjs';
import { hornedGrid } from './heraldry_horned.mjs';

export const VEE_SIZES = [7, 11, 15, 23, 31, 47];
export const VEE = {
  7: [
    '##...--',
    '##...--',
    '.##.--.',
    '.##.--.',
    '..##-..',
    '..##-..',
    '...#...'],
  11: [
    '++++.####',
    '.###.---.',
    '.##+..--.',
    '.##+..--.',
    '..##+--..',
    '..##+--..',
    '...##+-..',
    '...##+...',
    '...##+...',
    '....##...',
    '....#....'],
  15: [
    '+++++...#####',
    '.####...----.',
    '.###+.....--.',
    '.###+.....--.',
    '..###+...--..',
    '..###+...--..',
    '...###+.--...',
    '...###+.--...',
    '....###+--...',
    '....###+-....',
    '....###+-....',
    '.....##+.....',
    '.....##+.....',
    '......#+.....',
    '......#......'],
  23: [
    '++++++++...########',
    '########...--------',
    '.######+....------.',
    '..####+.......--#..',
    '..####+.......--#..',
    '...####+.....--#...',
    '...####+.....--#...',
    '...####+.....--#...',
    '....####+...--#....',
    '....####+...--#....',
    '....####+...--#....',
    '.....####+.--#.....',
    '.....####+.--#.....',
    '.....####+.--#.....',
    '......####+-#......',
    '......####+-#......',
    '......####+-#......',
    '.......####+.......',
    '.......####+.......',
    '.......####+.......',
    '........##+........',
    '........##+........',
    '.........#+........'],
  31: [
    '++++++++++.....##########',
    '##########.....----------',
    '##########.....----------',
    '.########+......--------.',
    '..######+..........---#..',
    '..######+..........---#..',
    '...######+........---#...',
    '...######+........---#...',
    '...######+........---#...',
    '....######+......---#....',
    '....######+......---#....',
    '....######+......---#....',
    '.....######+....---#.....',
    '.....######+....---#.....',
    '.....######+....---#.....',
    '......######+..---#......',
    '......######+..---#......',
    '.......######+.---#......',
    '.......######+---#.......',
    '.......######+---#.......',
    '........######+-#........',
    '........######+-#........',
    '........######+-#........',
    '.........######+.........',
    '.........######+.........',
    '.........######+.........',
    '..........####+..........',
    '..........####+..........',
    '...........###+..........',
    '...........##+...........',
    '............#+...........'],
  47: [
    '+++++++++++++++.......###############',
    '###############.......---------------',
    '###############.......---------------',
    '###############.......---------------',
    '.#############+........-------------.',
    '...#########+...............-----#...',
    '...#########+...............-----#...',
    '....#########+.............-----#....',
    '....#########+.............-----#....',
    '....#########+.............-----#....',
    '.....#########+...........-----#.....',
    '.....#########+...........-----#.....',
    '.....#########+...........-----#.....',
    '......#########+.........-----#......',
    '......#########+.........-----#......',
    '......#########+.........-----#......',
    '......#########+.........-----#......',
    '.......#########+.......-----#.......',
    '.......#########+.......-----#.......',
    '.......#########+.......-----#.......',
    '........#########+.....-----#........',
    '........#########+.....-----#........',
    '........#########+.....-----#........',
    '.........#########+...-----#.........',
    '.........#########+...-----#.........',
    '.........#########+...-----#.........',
    '..........#########+.-----#..........',
    '..........#########+.-----#..........',
    '..........#########+.-----#..........',
    '...........#########+----#...........',
    '...........#########+----#...........',
    '...........#########+----#...........',
    '............#########+--#............',
    '............#########+--#............',
    '............#########+--#............',
    '.............#########+#.............',
    '.............#########+#.............',
    '.............#########+#.............',
    '.............#########+..............',
    '..............########+..............',
    '..............########+..............',
    '...............######+...............',
    '...............######+...............',
    '................#####+...............',
    '................####+................',
    '.................###+................',
    '.................##+.................'],
};
// the crown of thorns: solid spikes standing on the two serifs (the reference's grow off the head of the V), the
// tallest at the outer ends, each a point over a foot of three so none is a lone pixel. From 15 px up; never under it.
const CROWN = { 15: [2, 3], 23: [2, 4], 31: [3, 5], 47: [4, 6] };   // spikes a serif, the tallest's height
export function veeGrid(size, o = {}) {
  if (o.horned) return hornedGrid(size, o);   // the mark made again (tools/art/heraldry_horned.mjs, docs/VELSCOUR_V_HANDOFF.md): any carrier here bears it if asked with { horned: true }
  const s = VEE_SIZES.filter((v) => v <= size).pop() || 7, body = VEE[s], w = body[0].length, cr = o.crown && CROWN[s];
  if (!cr) return { rows: body, w, h: body.length, top: 0, size: s };
  const [n, tall] = cr, g = Array.from({ length: tall }, () => Array(w).fill('.')), sw = body[0].indexOf('.');
  for (const side of [0, 1]) for (let q = 0; q < n; q++) { const hgt = Math.max(2, tall - q * (s >= 31 ? 1 : 2)), xo = 1 + Math.round(q * (sw - 3) / Math.max(1, n - 1 + (n === 2 ? 0 : 0))), x = side ? w - 1 - xo : xo, lit = side ? '-' : '#';
    for (let j = 0; j < hgt; j++) g[tall - 1 - j][x] = side ? (j === hgt - 1 ? '#' : '-') : j === hgt - 1 ? '+' : '#';
    for (const i of [-1, 1]) if (x + i >= 0 && x + i < w && g[tall - 1][x + i] === '.') g[tall - 1][x + i] = lit; }
  return { rows: [...g.map((r) => r.join('')), ...body], w, h: tall + body.length, top: tall, size: s };
}
// which stroke a pixel of a V placed with its middle on cx and its head (crown and all) on row `top` belongs to:
// '#', '+', '-' or undefined. For a dye function (cloth) or any painter that wants to weave it in.
export function veeAt(size, cx, top, o = {}) { const g = veeGrid(size, o), x0 = Math.round(cx - g.w / 2); return Object.assign((x, y) => { const ch = g.rows[y - top]?.[x - x0]; return ch && ch !== '.' ? ch : undefined; }, { x0, y0: top, w: g.w, h: g.h, size: g.size }); }

// vee(img, cx, top, size, R, o): the V in the metal R, its middle on cx, its head on row `top`.
// o: b (the body's step on R; default two under its top), crown, flat (one tone: for 7 px and for far things),
//    shadow (a colour: its shadow thrown one px down and left on what it lies on), ink (a colour: a keyline round it),
//    only(x, y) -> false to leave a pixel alone. Returns { x, y, w, h }.
export function vee(img, cx, top, size, R, o = {}) {
  const at = veeAt(size, cx, top, o), b = o.b ?? R.length - 3, ok = o.only || (() => true);
  const each = (fn) => { for (let j = 0; j < at.h; j++) for (let i = 0; i < at.w; i++) { const ch = at(at.x0 + i, top + j); if (ch) fn(at.x0 + i, top + j, ch); } };
  if (o.ink != null) each((x, y) => { for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!at(x + dx, y + dy) && ok(x + dx, y + dy)) img.px(x + dx, y + dy, o.ink); });
  if (o.shadow != null) each((x, y) => { if (!at(x - 1, y + 1) && ok(x - 1, y + 1)) img.px(x - 1, y + 1, o.shadow); });
  each((x, y, ch) => { if (ok(x, y)) img.px(x, y, ix(R, ch === 'd' || ch === 'D' || ch === 'o' ? 0 : o.flat ? b : ch === '+' ? b + 1 : ch === '-' ? b - 1 : b)); });
  return { x: at.x0, y: top, w: at.w, h: at.h };
}
// the V cut INTO stone or metal (o.raised: standing out of it), on what is already painted there: the cut two steps
// down the surface's own ramp R from its face b, its upper and east walls in the dark, a lit lip along its foot and
// west side where the far wall of the cut looks up at the light. Never a lone pixel: the lips are the V's own edges.
export function relief(img, cx, top, size, R, b, o = {}) {
  const at = veeAt(size, cx, top, o);
  for (let j = -1; j <= at.h; j++) for (let i = -1; i <= at.w; i++) { const x = at.x0 + i, y = top + j, me = at(x, y);
    if (o.only && !o.only(x, y)) continue;
    if (o.raised) { if (me) img.px(x, y, ix(R, !at(x + 1, y) || !at(x, y - 1) ? b + 2 : b + 1)); else if (at(x + 1, y) || at(x, y - 1)) img.px(x, y, ix(R, b - 1)); }
    else if (me) img.px(x, y, ix(R, !at(x + 1, y) || !at(x, y - 1) ? b - 3 : b - 2)); else if (at(x + 1, y) || at(x, y - 1)) img.px(x, y, ix(R, b + 1)); }
  return { x: at.x0, y: top, w: at.w, h: at.h };
}

// ---------------------------------------------------------------- his colours
// field: the cloth or the paint; metal: the V and the borders; ink: the keyline. Blood red and gold is his own (the
// foes' shields already wear it: tools/art/foes/_redshield.mjs); black and gold his household's; blood on black the
// war banner. A district may hang him on its own colour (livery(field, metal)): any but gold on blue.
const sub = (R, a, n) => R.slice(a, a + n);
export const LIVERY = {
  red: { field: sub(ENV.carpet, 0, 5), metal: sub(ENV.gold, 1, 5), ink: ENV.carpet[0] },
  gold: { field: sub(ENV.iron, 0, 5), metal: sub(ENV.gold, 1, 5), ink: ENV.iron[0] },
  war: { field: sub(ENV.iron, 0, 4), metal: sub(ENV.carpet, 1, 5), ink: ENV.iron[0] },
};
export const livery = (field, metal = sub(ENV.gold, 1, 5), ink = field[0]) => ({ field, metal, ink });
const liv = (l) => (typeof l === 'string' ? LIVERY[l] : l) || LIVERY.red;
// the largest V that stands in a space w wide and h tall
export const veeFit = (w, h, o = {}) => VEE_SIZES.filter((s) => { const g = veeGrid(s, o); return g.w <= w && g.h <= h; }).pop() || 7;

// ---------------------------------------------------------------- the shield
// shield(img, cx, top, o): a shield with the V raised on it. o: w (33), h (about 1.25 w), kind 'heater' | 'kite',
// livery (LIVERY.red) or mono (a ramp: the whole shield of one stuff, a statue's), rim (a ramp for the iron rim:
// ENV.iron), size (the V's; fitted if left out), crown, studs (rivets at the corners). Returns its mask.
export function shieldShape(cx, top, w, h, kind = 'heater') {
  const hw = w / 2, pts = [];
  const prof = kind === 'kite' ? (t) => (t < 0.16 ? 0.72 + 0.28 * Math.sin((t / 0.16) * Math.PI / 2) : Math.pow(1 - (t - 0.16) / 0.84, 0.62)) : (t) => (t < 0.42 ? 1 : Math.sqrt(Math.max(0, 1 - ((t - 0.42) / 0.58) ** 2.1)));
  for (let k = 0; k <= 20; k++) { const t = k / 20; pts.push([cx - hw * prof(t), top + t * h]); }
  for (let k = 20; k >= 0; k--) { const t = k / 20; pts.push([cx + hw * prof(t), top + t * h]); }
  return pts;
}
export function shield(img, cx, top, o = {}) {
  const w = o.w ?? 33, h = o.h ?? Math.round(w * (o.kind === 'kite' ? 1.6 : 1.25)), L = liv(o.livery), mono = o.mono, F = mono || L.field, M = mono || L.metal, RIM = o.rim || mono || ENV.iron;
  const m = sculpt(img, shieldShape(cx, top, w, h, o.kind), F, { bevel: Math.max(2, Math.round(w / 8)), base: mono ? (o.base ?? 0.4) : 0.46, contrast: mono ? 0.42 : 0.34, dome: 0.28, spec: !!mono });
  const rimW = w >= 24 ? 4 : 2;
  // a painted shield wears an iron rim; one of a single stuff (a statue's) a raised border round a field sunk a step
  if (!mono) trim(img, m, RIM, { w: w >= 24 ? 2 : 1, inset: w >= 24 ? 1 : 0, base: 0.6 });
  else if (w >= 16) sculpt(img, shieldShape(cx, top + rimW - 1, w - rimW * 2 + 2, h - Math.round(rimW * 2.4), o.kind), F, { bevel: 2, base: (o.base ?? 0.4) - 0.08, contrast: -0.3, dome: 0.3 });
  const size = o.size ?? veeFit(w - rimW * 2 - 2, h * (o.kind === 'kite' ? 0.5 : 0.62) + (o.horned ? h * 0.16 : 0), o), g = veeGrid(size, o);
  const vy = top + rimW + 1 + (o.horned ? Math.max(0, Math.round((h * (o.kind === 'kite' ? 0.62 : 0.8) - rimW * 2 - g.h) / 2)) : 0);   // (the horned one is drawn down to a point, as the shield is: it stands in its middle, not up under its rim)
  inlay(img, m, (t) => { if (mono) relief(t, cx, vy, size, M, Math.round((o.base ?? 0.4) * (M.length - 1)) + 1, { raised: true, crown: o.crown, horned: o.horned, plain: o.plain }); else vee(t, cx, vy, size, M, { crown: o.crown, horned: o.horned, plain: o.plain, shadow: size >= 11 ? F[0] : undefined }); });
  if (o.studs !== false && w >= 20) rivets(img, [[cx - w / 2 + 3, top + 3], [cx + w / 2 - 5, top + 3], [cx - 1, top + h - 7]], RIM, m);
  return Object.assign(m, { vee: { size, y: vy, h: g.h } });
}

// ---------------------------------------------------------------- cloth: the hanging banner and the long standard
// banner(img, o): a banner hung by rings from a rod, the V woven IN (it folds with the cloth). o: cx, top (the rod's
// row), w (the cloth's width, 62), len (its fall to the longest point), livery, tail 'point' | 'swallow' | 'square',
// crown, size (the V's), rag (px the hem is torn by), folds, lean, seed, rod (a ramp for the rod and its finials:
// ENV.iron; false: none, the cloth hangs from whatever is there), chevrons (how many bars under the V: a standard's).
// Out of doors a cloth waves (src/flags.js): while CLOTH.bare is set (tools/art/cloth.mjs) only the rod and rings are
// painted, so the bake can cut the cloth out; in an area library give the piece a line in SPECS instead.
// Returns the cloth's mask (empty when bare).
export function banner(img, o = {}) {
  const cx = o.cx ?? img.w / 2, ry = o.top ?? 6, w = o.w ?? 62, hw = w / 2, len = o.len ?? Math.round(w * 2.7), L = liv(o.livery), tail = o.tail || 'point', n = 6, RD = o.rod === undefined ? ENV.iron : o.rod;
  if (RD) { bar(img, [cx - hw - 11, ry], [cx + hw + 11, ry], RD, 3, 2);
    for (const s of [-1, 1]) { const x = Math.round(cx + s * (hw + 12)); img.rect(x - 2, ry - 3, 5, 9, L.metal[2]); img.rect(x - 1, ry - 4, 3, 1, L.metal[4]); img.rect(x + 1, ry - 2, 1, 5, L.metal[3]); img.rect(x - 2, ry + 5, 5, 1, L.metal[0]); } }
  const bare = o.bare ?? CLOTH.bare, top = [], hem = [], deep = tail === 'swallow' ? 0.2 : tail === 'point' ? 0.17 : 0;
  for (let k = 0; k <= n; k++) { const u = k / n, e = Math.abs(u - 0.5) * 2; top.push([cx - hw + u * w, ry + 3 + (k % 2 ? 2 : 0)]); hem.push([cx - hw - 1 + u * (w + 2) + (o.blow || 0) * u, ry + len - (tail === 'swallow' ? (1 - e) : tail === 'point' ? e : 0) * len * deep]); }
  const bw = Math.max(2, Math.round(w * 0.07)) / w, fall = len * (1 - deep), size = o.size ?? veeFit(w * 0.62, fall * 0.5, o), g = veeGrid(size, o), vy = ry + 4 + Math.round(fall * (o.chevrons ? 0.1 : 0.16)), at = veeAt(size, cx, vy, o);
  const lit = sub(L.metal, 1, 4), body = sub(L.metal, 0, 4), dim = sub(L.metal, 0, 3), ch0 = vy + g.h + Math.max(4, Math.round(size * 0.3));
  let m = new Img(img.w, img.h);
  if (!bare) m = cloth(img, top, hem, (u, v, x, y) => {
    if (u < bw || u > 1 - bw || v < 0.03) return body;                                               // the border, woven in the metal
    if ((u > bw + 0.03 && u < bw + 0.055) || (u < 1 - bw - 0.03 && u > 1 - bw - 0.055)) return dim;  // and a thread inside it
    const c = at(Math.floor(x), Math.floor(y)); if (c) return c === 'd' || c === 'D' || c === 'o' ? sub(L.field, 0, 1) : c === '+' ? lit : c === '-' ? dim : body;
    if (size >= 11 && at(Math.floor(x) + 1, Math.floor(y) - 1)) return sub(L.field, 0, 2);            // the V's shadow on the cloth
    if (o.chevrons) for (let k = 0; k < o.chevrons; k++) { const d = y - (ch0 + k * 9) + Math.abs(x + 0.5 - cx) * 0.6; if (d >= 0 && d < 3 && Math.abs(x + 0.5 - cx) < hw * 0.62) return k % 2 ? dim : body; }
    return L.field;
  }, { folds: o.folds ?? Math.max(2.4, w / 18), depth: o.depth ?? 0.38, base: 0.5, lean: o.lean ?? 0.14, rag: o.rag || 0, seed: o.seed ?? 3, sway: 0.16, turn: 0.18, fall: 0.08 });
  // the fringe (bm's banners wear one): threads of the metal under the hem, every third column, on a whole hem only
  if (!bare && !o.rag && o.fringe !== false) for (let x = Math.floor(cx - hw - 2); x <= cx + hw + 2 + (o.blow || 0); x++) { let y = ry + len + 2; while (y > ry && !m.a(x, y)) y--; if (y <= ry + 8) continue; const c = (x & 3) === 0 ? 0 : (x & 3) === 2 ? 2 : 1; img.px(x, y + 1, L.metal[1 + c]); if (c) img.px(x, y + 2, L.metal[c]); }
  if (RD) for (let k = 0; k <= n; k += 2) { const x = Math.round(cx - hw + (k / n) * w); img.rect(x - 1, ry + 2, 3, 3, L.metal[3]); img.rect(x, ry + 3, 1, 1, RD[0]); }
  return m;
}
// the long standard: a third as wide as it is long, swallow-tailed, the V at its head and bars under it
export const standard = (img, o = {}) => banner(img, { w: 44, len: 170, tail: 'swallow', chevrons: 3, ...o });

// ---------------------------------------------------------------- the round seal or boss
// seal(img, cx, cy, r, o): a disc with a moulded rim, a sunk field and the V raised on it. o: R (the metal of the rim
// and the V: ENV.bronze), field (a ramp for the sunk field: R itself, lower), size, studs (how many on the rim; 0),
// base (the rim's tone, 0.5). r from 6 (a door boss with the 7 px V) to 40. Returns the rim's mask.
export function seal(img, cx, cy, r, o = {}) {
  const R = o.R || ENV.bronze, Fd = o.field || R, base = o.base ?? 0.5, rw = Math.max(2, Math.round(r * 0.22));
  const disc = (rr) => (M) => M.ellipse(cx + 0.5, cy + 0.5, rr, rr, ON);
  const m = sculpt(img, disc(r), R, { bevel: Math.max(2, rw - 1), base, contrast: 0.5, dome: 0.2, spec: r >= 10 });
  const inner = sculpt(img, disc(r - rw), Fd, { bevel: Math.max(1, Math.round(r / 8)), base: o.field ? 0.34 : base - 0.24, contrast: -0.3, dome: -0.1 });   // sunk: its upper lip in shade
  const fit = (r - rw) * 1.5, mark = { horned: o.horned, plain: true }, size = o.size ?? veeFit(fit * (o.horned ? 1 : 0.86), fit, mark);
  const VMt = o.metal || (o.field ? ENV.gold.slice(1, 6) : R);   // on a coloured field the V is gilt (or o.metal); of one stuff, its two brightest steps
  inlay(img, inner, (t) => vee(t, cx + 0.5, Math.round(cy + 0.5 - veeGrid(size, mark).h / 2 + (size >= 15 ? 1 : 0)), size, VMt, { ...mark, b: VMt.length - 2, shadow: size >= 11 ? ix(Fd, 0) : undefined }));
  if (o.studs) { const pts = []; for (let k = 0; k < o.studs; k++) { const a = (k / o.studs) * Math.PI * 2 + Math.PI / o.studs; pts.push([cx + Math.sin(a) * (r - rw / 2) - 0.5, cy - Math.cos(a) * (r - rw / 2) - 0.5]); } rivets(img, pts, R, m); }
  return m;
}

// ---------------------------------------------------------------- the tabard's front
// tabard(img, cx, top, o): the front of a tabard from the collar to its split hem, the V on the breast. o: w (the
// shoulders' width, 26), h (its fall, about 1.7 w), livery or mono (a statue's), size, belt (a row from the top: the
// cloth is drawn in there under a belt of the metal), seed. A foe's own tabard is his painter's work (docs/
// ENEMY_ART_HANDOFF.md): this one is for statues, effigies, signs and painted panels. Returns its mask.
export function tabard(img, cx, top, o = {}) {
  const w = o.w ?? 26, h = o.h ?? Math.round(w * 1.7), hw = w / 2, L = liv(o.livery), mono = o.mono, F = mono || L.field, M = mono || L.metal, belt = o.belt ?? Math.round(h * 0.5), n = 6;
  const tp = [], hm = [];
  for (let k = 0; k <= n; k++) { const u = k / n, e = Math.abs(u - 0.5) * 2; tp.push([cx - hw + u * w, top + (e < 0.34 ? 3 : 0)]); hm.push([cx - hw * 1.12 + u * w * 1.12, top + h - (e < 0.2 ? 5 : 0) - (k % 2 ? 0 : 2)]); }
  const mark = { horned: o.horned, plain: true }, size = o.size ?? veeFit(w * (o.horned ? 0.9 : 0.7), belt - 5, mark), at = veeAt(size, cx, top + 5, mark), bw = Math.max(1, Math.round(w / 13)) / w;
  const lo = mono ? sub(M, Math.max(0, Math.round((o.base ?? 0.4) * M.length) - 2), 4) : F, hi = mono ? sub(M, Math.min(M.length - 3, Math.round((o.base ?? 0.4) * M.length) + 1), 3) : sub(M, 1, 4), md = mono ? hi : sub(M, 0, 4);
  const m = cloth(img, tp, hm, (u, v, x, y) => {
    if (y - top >= belt && y - top < belt + Math.max(2, Math.round(w / 9))) return md;
    if (u < bw || u > 1 - bw || v > 1 - 3 / h) return md;
    const c = at(Math.floor(x), Math.floor(y)); if (c) return c === '-' ? md : hi;
    return lo;
  }, { folds: o.folds ?? 3, depth: 0.3, base: 0.48, lean: 0.06, seed: o.seed ?? 5, sway: 0.1, turn: 0.2, fall: 0.06 });
  return m;
}

// ---------------------------------------------------------------- the sheet
if (process.argv[1] && import.meta.url.endsWith(process.argv[1].replace(/\\/g, '/').split('/').pop()) && process.argv[1].endsWith('heraldry.mjs')) {
  const out = process.argv[2] || '.', fs = await import('node:fs'); fs.mkdirSync(out, { recursive: true });
  const S = new Img(560, 300), wall = ENV.stone; S.rect(0, 0, 560, 300, wall[2]);
  let x = 10; for (const s of VEE_SIZES) { const g = veeGrid(s, { crown: true }); vee(S, x + g.w / 2, 8 + (g.top ? 0 : 0), s, LIVERY.red.metal, { crown: true, shadow: wall[1] }); x += g.w + 8; }
  x = 10; for (const s of VEE_SIZES) { const g = veeGrid(s); S.rect(x - 2, 70, g.w + 4, g.h + 4, wall[4]); relief(S, x + g.w / 2, 72, s, wall, 4); x += g.w + 10; }
  x = 190; for (const s of VEE_SIZES) { const g = veeGrid(s); S.rect(x - 2, 70, g.w + 4, g.h + 4, wall[3]); relief(S, x + g.w / 2, 72, s, wall, 3, { raised: true }); x += g.w + 10; }
  shield(S, 30, 136, { w: 33 }); shield(S, 76, 136, { w: 33, livery: 'gold' }); shield(S, 122, 136, { w: 33, livery: 'war', kind: 'kite' }); shield(S, 164, 136, { w: 25, mono: ENV.bronze }); shield(S, 196, 136, { w: 17 }); shield(S, 240, 136, { w: 47, crown: true });
  seal(S, 290, 150, 8); seal(S, 318, 150, 12, { studs: 6 }); seal(S, 356, 152, 18, { field: LIVERY.red.field, R: ENV.gold }); seal(S, 420, 160, 30, { R: ENV.iron, studs: 10 });
  tabard(S, 300, 200, { w: 26 }); tabard(S, 340, 200, { w: 26, livery: 'gold' }); tabard(S, 376, 200, { w: 20, mono: ENV.stone }); tabard(S, 404, 214, { w: 12, h: 20 });
  const B = new Img(560, 230); B.rect(0, 0, 560, 230, wall[2]);
  banner(B, { cx: 50, top: 10 }); banner(B, { cx: 150, top: 10, livery: 'gold', tail: 'swallow', crown: true }); banner(B, { cx: 250, top: 10, livery: 'war', rag: 12, seed: 8 }); banner(B, { cx: 336, top: 10, w: 40, len: 100, tail: 'square' });
  standard(B, { cx: 410, top: 10 }); standard(B, { cx: 480, top: 10, livery: 'war', rag: 10 }); banner(B, { cx: 536, top: 10, w: 22, len: 60 });
  const all = new Img(560, 530); all.blit(S, 0, 0); all.blit(B, 0, 300); all.save(`${out}/heraldry.png`); all.save(`${out}/heraldry_x4.png`, 4);
  console.log(`heraldry: ${out}/heraldry.png ${out}/heraldry_x4.png`);
}
