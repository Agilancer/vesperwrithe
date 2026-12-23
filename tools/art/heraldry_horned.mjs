// Velscour's horned V: his mark made again (the owner's order, 23 December 2026), after the V on his church's banners in the
// owner's game Bellmourn (repository Agilancer/bm: art/interior/cut/vel_a_0 .. vel_d_1.webp, and the same mark cut in stone in
// cata_9_0, cata_10_0, cata_11_0.webp). docs/VELSCOUR_V_HANDOFF.md says how it is to go up over the rest of the game.
//
// THE MARK. Two forged blades that meet: the heads swept up into horns (they are his own: the sun hangs between them on the
// title), a barb turned in under each, thorns standing off the outer edges, the foot drawn down to a dagger's point with a barb on
// either side of it. Each blade has a ridge down it. The light is upper right, so the LEFT blade shows a lit face and the right
// one a face in shade: never mirror it, never paint both alike. Between the blades a dagger is driven down from above, and
// behind them stands a broken ring of thorns: those two are a second metal, darker than the V. At 23 there is the dagger and no ring,
// at 15 and under neither; `plain` leaves both off where they would crowd it.
//
// It is set by hand on the grid in six sizes, never a scaled bitmap: named 7, 11, 15, 23, 31 and 47 as the old V's are, whose places
// they take; but it is drawn out longer than it is wide, so from 23 up the V alone stands 28, 41 and 58 px, and the dagger `top` rows
// over that. The left half is written out, its last column the middle one: h the horn, # a blade's outer face, + its inner face,
// d the dagger, o the ring. The right half is the same turned about, its inner face and its horn in shade.
//
//   node tools/art/heraldry_horned.mjs <out dir>     the sheet: every size, every carrier, at 1x and 4x
//
// Any carrier of tools/art/heraldry.mjs (shield, seal, banner, standard, tabard, vee, relief) bears this V if it is asked with
// { horned: true }; hornedBanner() below is his great banner whole, as it hangs in his church.
import { Img, clamp, hash } from './px.mjs';
import { ENV } from './palette.mjs';
import { cloth } from './panels/_atelier.mjs';
import { CLOTH } from './cloth.mjs';

export const HORNED = {
  7: { top: 0, half: [
    'h...',
    'hh..',
    '.#+.',
    '.##.',
    '..#+',
    '..##',
    '...#',
  ] },
  11: { top: 0, half: [
    'h.....',
    'hh....',
    '.hh+..',
    '..#+..',
    '..#+..',
    '..##+.',
    '..##+.',
    '...#+.',
    '...##+',
    '....#+',
    '.....#',
  ] },
  15: { top: 0, half: [
    'h.......',
    'hh......',
    'hhh.....',
    '.hhh++..',
    '..hh+...',
    '..h#+...',
    '...#+...',
    '...##+..',
    '..###+..',
    '....##+.',
    '....##+.',
    '.....#++',
    '.....##+',
    '......#+',
    '.......#',
  ] },
  23: { top: 6, half: [
    '..........d',
    '..........d',
    '.........dd',
    '..........d',
    '........ddd',
    '.........dd',
    'h.........d',
    'h.........d',
    'hh........d',
    '.hh.......d',
    '.hhhh.++..d',
    '..hhh+++..d',
    '...h##++..d',
    '....###+..d',
    '..#..##+..d',
    '...####++.d',
    '.....##++.d',
    '......##+.d',
    '....#.##++d',
    '.....###++.',
    '......###+.',
    '.......##++',
    '.......##++',
    '........##+',
    '.....#..##+',
    '.....#####+',
    '......####+',
    '........##+',
    '........##+',
    '.........##',
    '.........##',
    '..........#',
    '..........#',
    '..........#',
  ] },
  31: { top: 8, half: [
    '..............d',
    '..............d',
    '..............d',
    '.............dd',
    '..............d',
    '.............dd',
    '............ddd',
    '.............dd',
    '.h...........dd',
    'h.............d',
    'hh............d',
    'hh.........oood',
    'hhh......oo...d',
    '.hhh...oo.....d',
    '.hhhh.o..+++..d',
    '..hhhhh++++...d',
    '...hhhh+++....d',
    '....####+++...d',
    '....o###++....d',
    '....o.##+++...d',
    '...#o.###++...d',
    '....#####+++..d',
    '...o..###+++..d',
    '...o...###++..d',
    '...o...###+++.d',
    '...o.#..##+++.d',
    '...o.##.###++.d',
    '...o..#####+++.',
    '....o....##+++.',
    '....o....###++.',
    '.....o....#+++.',
    '.....o....##+++',
    '......o...###++',
    '.......oo..##++',
    '.......#.o.##++',
    '.......#####+++',
    '.........####++',
    '..........###+#',
    '...........##+#',
    '............#+#',
    '............#+#',
    '.............##',
    '.............##',
    '..............#',
    '..............#',
    '..............#',
    '..............#',
    '..............#',
    '..............#',
  ] },
  47: { top: 11, half: [
    '.....................d',
    '.....................d',
    '.....................d',
    '....................dd',
    '....................dd',
    '.....................d',
    '.....................d',
    '....................dd',
    '..................dddd',
    '...................ddd',
    '....................dd',
    '.h..................dd',
    'h...................dd',
    'h...................dd',
    'hh..................dd',
    'hh...............ooodd',
    'hhh...........ooo...dd',
    '.hhh........oo......dd',
    '.hhhhh....oo........dd',
    '..hhhhhh.o.+++++++..dd',
    '..hhhhhhh+++++++....dd',
    '...hhhhhh++++++......d',
    '....hhhhh#++++.......d',
    '......o####++++......d',
    '......o#####+++......d',
    '.....o..####++++.....d',
    '...ooo..####++++.....d',
    '.....##.#####+++.....d',
    '.....o#######++++....d',
    '.....o..#####++++....d',
    '..........####+++....d',
    '..........####++++...d',
    '.....o.....###++++...d',
    '.....o.....####+++...d',
    '...ooo.....####++++..d',
    '.....o..##..###++++..d',
    '.....o...######++++..d',
    '......o...######++++..',
    '......o.....####++++..',
    '....ooo......####+++..',
    '......o......####++++.',
    '..............###++++.',
    '..............####+++.',
    '........o.....####++++',
    '.........o.....###++++',
    '........ooo....####+++',
    '...........o....###+++',
    '.........##.oo..###+++',
    '..........##..o.####++',
    '...........##########+',
    '.............########+',
    '..............######+#',
    '................####+#',
    '.................###+#',
    '..................##+#',
    '..................##+#',
    '...................#+#',
    '...................#+#',
    '...................#+#',
    '....................##',
    '....................##',
    '....................##',
    '.....................#',
    '.....................#',
    '.....................#',
    '.....................#',
    '.....................#',
    '.....................#',
    '.....................#',
  ] },
};
export const HORNED_SIZES = [7, 11, 15, 23, 31, 47];
const TURN = { h: '-', '+': '-', d: 'D' }, whole = new Map();
// the grid whole, as tools/art/heraldry.mjs veeGrid gives the old one: '#' body, '+' lit, '-' in shade, and 'd', 'D' the dagger
// (lit side, dark side), 'o' the ring. o.plain: the V alone
export function hornedGrid(size, o = {}) {
  const s = HORNED_SIZES.filter((v) => v <= size).pop() || 7, key = s + (o.plain ? 'p' : ''); if (whole.has(key)) return whole.get(key);
  const { top, half } = HORNED[s], n = half[0].length - 1;
  let rows = half.map((r) => { const l = [...r.slice(0, n)]; return [...l.map((c) => (c === 'h' ? '#' : c)), r[n], ...l.reverse().map((c) => TURN[c] || c)].join(''); });
  if (o.plain) rows = rows.slice(top).map((r) => r.replace(/[dDo]/g, '.'));
  const g = { rows, w: n * 2 + 1, h: rows.length, top: o.plain ? 0 : top, size: s }; whole.set(key, g); return g;
}

// ---------------------------------------------------------------- his colours, as his church hangs them
// field: the cloth; band: the strips down its sides; metal: the V's own ramps (body, lit, dim); second: the dagger and the ring.
// Steel on blood red (his great banner), steel on black (his household), blood on black (war). Never on blue, never gold on it.
const M = ENV.marble, I = ENV.iron, C = ENV.carpet, STEEL = { body: [M[3], M[4], M[5]], lit: [M[5], M[6], M[7]], dim: [M[2], M[3], M[4]] };
export const HORNED_LIVERY = {
  blood: { field: C.slice(0, 4), band: I.slice(0, 3), metal: STEEL, second: [I[0], I[0], I[1]], thread: [M[2], M[3], M[4]], edge: [I[2], I[3], I[4]] },
  black: { field: I.slice(0, 3), band: C.slice(0, 4), metal: STEEL, second: [C[1], C[2], C[3]], thread: [C[1], C[2], C[3]], edge: [C[2], C[3], C[4]] },
  war: { field: I.slice(0, 3), band: C.slice(0, 3), metal: { body: [C[2], C[3], C[3]], lit: [C[3], C[4], C[5]], dim: [C[0], C[1], C[2]] }, second: [C[0], C[1], C[1]], thread: [C[0], C[1], C[2]], edge: [C[1], C[2], C[3]] },
};
export const hornedTone = (L, ch) => (ch === '+' ? L.metal.lit : ch === '-' ? L.metal.dim : ch === '#' ? L.metal.body : L.second);

// horned(img, cx, top, size, o): the mark painted flat on whatever is there (a door, a board, a sign), `top` the row of its
// highest pixel, dagger and all. o: livery, plain, shadow (a colour, thrown one px down and left). Returns { x, y, w, h }
export function horned(img, cx, top, size, o = {}) {
  const L = HORNED_LIVERY[o.livery || 'blood'], g = hornedGrid(size, o), x0 = Math.round(cx - g.w / 2), at = (x, y) => { const c = g.rows[y]?.[x]; return c && c !== '.' ? c : null; };
  if (o.shadow != null) for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) if (at(x, y) && !at(x - 1, y + 1)) img.px(x0 + x - 1, top + y + 1, o.shadow);
  for (let y = 0; y < g.h; y++) for (let x = 0; x < g.w; x++) { const c = at(x, y); if (c) { const R = hornedTone(L, c); img.px(x0 + x, top + y, R[c === 'D' || c === 'o' ? 0 : c === 'd' ? 2 : 1]); } }
  return { x: x0, y: top, w: g.w, h: g.h };
}

// hornedBanner(img, o): his great banner: tabs over a rod with a star of iron at each end, bands down its sides with a thread
// inside them, the mark woven in, and a hem in three tongues gone to tatters. o: cx, top (the rod's row), w (44), len (its fall
// to the longest point), livery, size (the V's; the largest that fits), band (its side strips' width), plain, rag (px of tatter), folds, seed, rod (false: the cloth alone), edge (false: no lit selvedge).
// Out of doors it waves, as banner() does: while CLOTH.bare is set only its rod is painted. Returns the cloth's mask (empty when bare).
const STAR = ['...2...', '...3...', '..232..', '2344321', '..232..', '...2...', '...1...'];
export function hornedBanner(img, o = {}) {
  const cx = o.cx ?? img.w / 2, ry = o.top ?? 6, w = o.w ?? 44, hw = w / 2, len = o.len ?? Math.round(w * 2.2), L = typeof o.livery === 'object' ? o.livery : HORNED_LIVERY[o.livery || 'blood'], tab = 5, seed = o.seed ?? 3, rag = o.rag ?? Math.round(len * 0.1);
  const bw = o.band ?? Math.max(2, Math.round(w * 0.13)), fits = (s) => { const g = hornedGrid(s, o); return g.w <= w - bw * 2 && g.h <= len * 0.74; }, size = o.size ?? HORNED_SIZES.filter(fits).pop() ?? 7, g = hornedGrid(size, o), x0 = Math.round(cx - g.w / 2), y0 = ry + tab + Math.max(3, Math.round((len * 0.8 - tab - g.h) * 0.42));
  const U = [0, 0.09, 0.18, 0.3, 0.5, 0.7, 0.82, 0.91, 1], V = [0.84, 0.94, 0.9, 0.78, 1.04, 0.78, 0.9, 0.94, 0.84], top = [], hem = [], fall = (u) => { let i = 0; while (i < U.length - 2 && U[i + 1] < u) i++; const t = (u - U[i]) / (U[i + 1] - U[i]); return V[i] + (V[i + 1] - V[i]) * t; };
  for (let k = 0; k <= 4; k++) { top.push([cx - hw + (k / 4) * w, ry + 1]); hem.push([cx - hw + (k / 4) * w, ry + len]); }
  if (o.rod !== false) { for (let x = Math.round(cx - hw - 5); x <= cx + hw + 4; x++) { img.px(x, ry, I[4]); img.px(x, ry + 1, I[2]); img.px(x, ry - 1, I[0]); img.px(x, ry + 2, I[0]); }
    for (const s of [-1, 1]) STAR.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') img.px(Math.round(cx + s * (hw + 7)) - 3 + i, ry - 3 + j, I[+c + 1]); })); }
  const at = (x, y) => { const c = g.rows[y - y0]?.[x - x0]; return c && c !== '.' ? c : null; }, tabs = Math.max(3, Math.round(w / 12) | 1);
  if (o.bare ?? CLOTH.bare) return new Img(img.w, img.h);
  return cloth(img, top, hem, (u, v, x, y) => { const X = Math.floor(x), Y = Math.floor(y), e = Math.min(X - Math.round(cx - hw), Math.round(cx + hw) - 1 - X), q3 = (X - Math.round(cx - hw)) / 3 | 0;
    if (Y >= ry + len * fall(clamp(u)) - rag * hash(q3, seed, 11)) return null;   // three tongues, and the tatters between
    if (Y < ry + tab) { const q = (u * (tabs - 0.5)) % 1; return Y >= ry + 3 && q > 0.5 ? null : L.band; }   // the tabs, and the dark between them
    const c = at(X, Y); if (c) return hornedTone(L, c);
    if (size >= 11) { const s = at(X + 1, Y - 1); if (s && !'dDo'.includes(s)) return L.field.slice(0, 2); }   // the V's shadow on the cloth
    if (e < 1 && o.edge !== false && L.edge) return L.edge;   // the selvedge: without it a black band is lost against dark stone
    if (e < bw) return L.band; if (e < bw + 1) return L.thread; if (Y === ry + tab) return L.band;
    return L.field; }, { folds: o.folds ?? Math.max(2.2, w / 17), depth: o.depth ?? 0.34, base: 0.52, lean: 0.08, seed, sway: 0.12, turn: 0.12, fall: 0.1 });
}

// ---------------------------------------------------------------- the sheet (heraldry.mjs is asked for here only: it asks for this module itself)
if (process.argv[1] && process.argv[1].endsWith('heraldry_horned.mjs')) {
  Promise.all([import('./heraldry.mjs'), import('node:fs')]).then(([H, fs]) => { const out = process.argv[2] || '.'; fs.mkdirSync(out, { recursive: true });
  const A = new Img(470, 340), st = ENV.stone; A.rect(0, 0, 470, 340, st[1]); let x = 8;
  for (const s of HORNED_SIZES) { const q = hornedGrid(s); A.rect(x - 3, 4, q.w + 6, 72, C[1]); horned(A, x + q.w / 2, 7 + (66 - q.h), s); A.rect(x - 3, 78, q.w + 6, 72, I[0]); horned(A, x + q.w / 2, 81 + (66 - q.h), s, { livery: 'black' }); x += q.w + 9; }
  x = 196; for (const s of [47, 31, 23, 15, 11, 7]) { const q = hornedGrid(s); A.rect(x - 3, 4, q.w + 6, 72, st[4]); H.relief(A, x + q.w / 2, 7 + (66 - q.h), s, st, 4, { horned: true }); A.rect(x - 3, 78, q.w + 6, 72, st[3]); H.relief(A, x + q.w / 2, 81 + (66 - q.h), s, st, 3, { horned: true, raised: true }); x += q.w + 9; }
  A.rect(0, 156, 312, 184, st[3]); hornedBanner(A, { cx: 38, top: 162, w: 48, len: 160 }); hornedBanner(A, { cx: 112, top: 162, w: 48, len: 160, livery: 'black', seed: 6 }); hornedBanner(A, { cx: 180, top: 162, w: 40, len: 120, livery: 'war', seed: 9 }); hornedBanner(A, { cx: 236, top: 162, w: 28, len: 74 }); hornedBanner(A, { cx: 284, top: 162, w: 22, len: 50, livery: 'black' });
  const P = { horned: true, plain: true }; H.shield(A, 338, 164, { w: 47, ...P }); H.shield(A, 384, 164, { w: 33, ...P, livery: 'gold' }); H.shield(A, 338, 232, { w: 33, ...P, mono: ENV.bronze }); H.shield(A, 376, 232, { w: 17, ...P }); H.seal(A, 420, 180, 18, { ...P, R: I }); H.seal(A, 420, 216, 12, { ...P }); H.seal(A, 420, 240, 8, { ...P }); H.tabard(A, 440, 256, { w: 26, ...P });
  A.save(`${out}/horned.png`); A.save(`${out}/horned_x4.png`, 4); console.log(`the horned V: ${out}/horned.png ${out}/horned_x4.png`); });
}
