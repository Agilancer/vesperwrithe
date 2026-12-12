// Kinds of ledge for an area: more ways to paint the one-way ledges of a room (collision T.PLAT; src/castle.js lays them,
// src/world.js composeRoom paints them) than the tileset's plain one. A kind is painted as a whole run of n tiles and
// cut into 16 px frames: l (west end), m and a (two middles, laid in turn), c (the middle tile of an odd run of three
// or more), r (east end), s (a ledge one tile long). Every frame is 16 wide and `h` tall, its top row the walking line,
// so any run can be laid from them; the seams between tiles carry only the kind's plain section.
//   { k, h, run(n) -> Img(16 n, h), chain: true (hangs from the vault on chains: composeRoom draws them) }
// tools/art/tiles.mjs bakeTheme puts them in the area's tileset as q<i>l ... q<i>s with meta.plats = [{ deep, chain }]
// (deep: rows of air a run of the kind needs under it). Master ramps only; the light is upper right.
//   node tools/art/plats.mjs cloister out.png      a sheet of every kind at one, two, three and five tiles
import { Img, Shape, render, outline, sphere, leaf, bellG, ivyMass, idx, E, Z, lerp, hash } from './deco/_brush.mjs';

const box = (R, b, o = {}) => ({ R, b, mode: 'box', ...o }), cyl = (R, b, o = {}) => ({ R, b, mode: 'cyl', ...o });
// the walking slab: `rows` of colour from the top, the west end a step darker, the east a step lighter under the top row
function slab(img, n, rows, R, mark) { const W = n * 16; rows.forEach((t, y) => { for (let x = 0; x < W; x++) { let v = t; if (y > 0 && x === 0) v -= 1; if (y > 0 && y < rows.length - 1 && x === W - 1) v += 1; if (mark) v += mark(x, y) || 0; img.px(x, y, idx(R, v)); } }); }
const fin = (img, OL) => outline(img, OL, { only: (x, y) => y >= 1 });   // the walking line stays clean: nothing is drawn over it

export function cloisterPlats() {
  const M = E.marble, Bz = E.bronze, Gr = E.grass, Lf = E.leaf, VG = E.verdigris, Sh = Z.shroud, OL = M[0];
  const joint = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : 0), TOP = [7, 6, 5, 4, 2];
  const kinds = [];
  // 1. a slab on two scrolled consoles, dentils under it
  kinds.push({ k: 'console', h: 17, run(n) { const W = n * 16, img = new Img(W, 17); slab(img, n, TOP, M, joint);
    for (let x = 3; x < W - 3; x++) { img.px(x, 5, M[3]); if (x % 4 < 2) { img.px(x, 6, M[5]); img.px(x, 7, M[3]); } }
    if (n === 1) { const sh = new Shape(W, 17); sh.poly([[3, 5], [13, 5], [11, 11], [10, 16], [6, 16], [5, 11]], 1); sh.ell(8, 9.5, 3, 3, 2); render(img, sh, { 1: box(M, 4, { hi: 0 }), 2: { R: M, b: 5, mode: 'ball' } }); img.px(7, 9, M[2]); img.px(8, 9, M[2]); img.px(7, 10, M[2]); for (let y = 12; y < 16; y++) img.px(8, y, M[3]); return fin(img, OL); }
    for (const e of [0, 1]) { const X = (i) => (e ? W - 1 - i : i), sh = new Shape(W, 17);
      for (let i = 1; i < 11; i++) for (let y = 5; y < 16; y++) { const top = 5, bot = i < 5 ? 15 : 15 - Math.round((i - 4) * 1.6); if (y >= top && y <= bot) sh.set(X(i), y, 1); }
      sh.ell(e ? W - 4.5 : 4.5, 12.5, 3.5, 3.5, 2);
      render(img, sh, { 1: box(M, 4, { hi: 0 }), 2: { R: M, b: 5, mode: 'ball' } });
      img.px(X(4), 12, M[2]); img.px(X(5), 12, M[2]); img.px(X(4), 13, M[2]);                                   // the eye of the scroll
      for (let i = 2; i < 10; i++) img.px(X(i), 6, M[6]); for (let i = 6; i < 10; i++) img.px(X(i), 8 + Math.round((10 - i) * 0.2), M[3]); }
    return fin(img, OL); } });
  // 2. a length of entablature: cornice, a frieze of swags (the bell at its middle), a bed mould on two blocks
  kinds.push({ k: 'frieze', h: 20, run(n) { const W = n * 16, img = new Img(W, 20); slab(img, n, TOP, M, joint);
    for (let x = 1; x < W - 1; x++) { for (let y = 5; y < 14; y++) img.px(x, y, M[y === 5 ? 2 : 3]); img.px(x, 14, M[5]); img.px(x, 15, M[2]); }
    for (let t = 0; t < n; t++) { const mid = n === 1 || (n >= 3 && n % 2 && t === (n - 1) / 2), x0 = t * 16;
      if (mid) bellG(img, x0 + 8, 5, M, 5); else for (let i = 1; i < 15; i++) { const y = Math.round(7 + Math.sin((i / 15) * Math.PI) * 4); img.px(x0 + i, y, M[5]); img.px(x0 + i, y + 1, M[i > 8 ? 6 : 4]); }
      if (!mid) { img.px(x0, 7, M[6]); img.px(x0 + 15, 7, M[6]); img.px(x0, 8, M[5]); img.px(x0 + 15, 8, M[5]); } }
    for (let y = 5; y < 16; y++) { img.px(1, y, M[2]); img.px(W - 2, y, M[5]); }
    for (const x0 of [2, W - 8]) { const sh = new Shape(W, 20); sh.rect(x0, 16, 6, 2, 1); sh.rect(x0 + 1, 18, 4, 2, 1); render(img, sh, { 1: box(M, 4, { hi: 1 }) }); }
    return fin(img, OL); } });
  // 3. a bronze grating hung from the vault on two chains
  kinds.push({ k: 'grille', h: 9, chain: true, run(n) { const W = n * 16, img = new Img(W, 9);
    for (let x = 0; x < W; x++) { const e = x < 2 || x >= W - 2, bar = e || x % 4 < 2; img.px(x, 0, Bz[6]); img.px(x, 1, Bz[5]); img.px(x, 2, Bz[3]); img.px(x, 7, Bz[x === W - 1 ? 4 : 3]); img.px(x, 8, Bz[1]);
      for (let y = 3; y < 7; y++) img.px(x, y, bar ? Bz[x % 4 === 1 || x === W - 1 ? 4 : 3] : Bz[0]); }                 // plain slots, dark within
    for (const x of [3, W - 5]) { img.px(x, 1, Bz[2]); img.px(x + 1, 1, Bz[2]); }                                   // the eyes the chains are made fast in
    return fin(img, OL); } });
  // 4. a lintel left on two capitals, their columns broken off under them
  kinds.push({ k: 'colonnade', h: 23, run(n) { const W = n * 16, img = new Img(W, 23); slab(img, n, TOP, M, joint);
    for (let x = 0; x < W; x++) { img.px(x, 5, M[4]); img.px(x, 6, M[4]); img.px(x, 7, M[3]); img.px(x, 8, M[1]); }
    const one = (cx) => { const sh = new Shape(W, 23); sh.rect(cx - 6, 9, 12, 2, 1); sh.ell(cx - 4, 13.5, 2.5, 2.5, 2); sh.ell(cx + 4, 13.5, 2.5, 2.5, 2); sh.rect(cx - 3, 11, 6, 5, 3); sh.rect(cx - 5, 16, 10, 2, 4);
      sh.poly([[cx - 4, 18], [cx + 4, 18], [cx + 4, 20], [cx + 1, 22], [cx - 1, 20], [cx - 4, 22]], 5);                                           // the column snapped just under its necking
      render(img, sh, { 1: box(M, 5), 2: { R: M, b: 5, mode: 'ball' }, 3: box(M, 4, { hi: 0 }), 4: box(M, 5), 5: cyl(M, 4, { hi: 0, lo: 0 }) });
      img.px(cx - 4, 13, M[2]); img.px(cx - 5, 13, M[2]); img.px(cx + 4, 13, M[3]); img.px(cx + 3, 13, M[3]); };
    if (n === 1) one(8); else if (n === 2) one(16); else { one(8); one(W - 8); }
    return fin(img, OL); } });
  // 5. a bronze pergola rail, wisteria let down from it
  kinds.push({ k: 'pergola', h: 22, run(n) { const W = n * 16, img = new Img(W, 22);
    slab(img, n, [6, 5, 4, 2], Bz, (x, y) => (y === 1 && x % 8 === 3 ? 1 : 0));
    for (let x = 2; x < W; x += 8) { const sh = new Shape(W, 22); sh.rect(x, 4, 3, 3, 1); render(img, sh, { 1: box(Bz, 3, { hi: 1 }) }); }   // rafter ends
    for (let t = 0; t < n; t++) for (const [dx, len] of n === 1 ? [[8, 12]] : [[5, 9 + ((t * 7) % 3) * 2], [12, 6 + ((t * 5) % 2) * 4]]) { const x = t * 16 + dx;
      for (let j = 0; j < len; j++) { const hw = Math.max(0, Math.round(2.6 * (1 - j / len))), y = 7 + j; for (let i = -hw; i <= hw; i++) img.px(x + i, y, i < 0 || (i === 0 && hw === 0 && j % 4 > 1) ? Sh[(j >> 1) % 3 === 2 ? 1 : 2] : i > 0 ? Sh[j < len * 0.4 ? 4 : 3] : Sh[(j >> 1) % 2 ? 3 : 2]); }
      leaf(img, x - 2, 6, t, Gr, Lf, 3); leaf(img, x + 2, 5, t + 1, Gr, Lf, 4); }
    for (const e of [0, 1]) { const x = e ? W - 2 : 1; for (let j = 4; j < 12; j++) img.px(x, j, Bz[e ? 4 : 2]); for (let k = 1; k < 6; k++) img.px(e ? x - k : x + k, 11 - k, Bz[3]); }   // a strut at each end
    return fin(img, OL); } });
  // 6. an old marble ledge that the ivy has taken
  kinds.push({ k: 'ivied', h: 24, run(n) { const W = n * 16, img = new Img(W, 24); slab(img, n, TOP, M, joint);
    for (const cx of n === 1 ? [8] : [4, W - 5]) { const sh = new Shape(W, 24); for (let s = 0; s < 3; s++) sh.rect(cx - 3 + s, 5 + s * 2, 7 - s * 2, 2, 1); render(img, sh, { 1: box(M, 4, { hi: 1 }) }); }
    for (let t = 0; t < n; t++) { const big = (t * 5 + n) % 3; ivyMass(img, t * 16 + 5, 3, 8, 8 + big * 5, t * 7 + n, Gr, Lf); if (n === 1 || (t + n) % 2) ivyMass(img, t * 16 + 11, 3, 5, 5 + ((t + 1) % 3) * 4, t * 3 + 11, Gr, Lf); }
    for (let x = 1; x < W - 1; x++) if ((x >> 2) % 3 !== 1) { img.px(x, 2, Gr[4]); if (x % 4 < 2) img.px(x, 3, Gr[5]); }   // where it lies over the lip, under the two lit rows
    return fin(img, OL); } });
  // 7. a grave slab, its lines worn, a bronze lion's mask with a ring at each end
  kinds.push({ k: 'ledger', h: 19, run(n) { const W = n * 16, img = new Img(W, 19);
    slab(img, n, [7, 6, 5, 4, 4, 2], M, (x, y) => (y === 3 && x > 3 && x < W - 4 && x % 6 < 4 ? -2 : 0));
    for (const cx of n === 1 ? [8] : [7, W - 8]) { const sh = new Shape(W, 19); sh.rect(cx - 5, 6, 10, 2, 1); sh.rect(cx - 4, 7, 2, 3, 2); sh.rect(cx + 2, 7, 2, 3, 2); sh.ell(cx, 11.5, 4, 3.6, 3); sh.rect(cx - 1, 13, 2, 2, 4);
      render(img, sh, { 1: box(M, 5, { hi: 1 }), 2: box(Bz, 4, { hi: 1 }), 3: { R: Bz, b: 4, mode: 'ball' }, 4: box(Bz, 5, { hi: 0 }) });                 // a marble boss, the mask's ears, its face, its muzzle
      img.px(cx - 2, 10, Bz[1]); img.px(cx + 1, 10, Bz[1]); for (const dx of [-4, 3]) { img.px(cx + dx, 12, Bz[2]); img.px(cx + dx, 13, Bz[2]); }                       // eyes, the mane's notches
      const rg = new Shape(W, 19); rg.ring(cx, 15, 1.5, 3, 1, 0.05, Math.PI - 0.05); render(img, rg, { 1: box(Bz, 3, { hi: 0 }) }); }
    return fin(img, OL); } });
  // 8. a little bridge: the slab on a low arch of cut stones, its haunches on corbels
  kinds.push({ k: 'bridge', h: 24, run(n) { const W = n * 16, img = new Img(W, 24); slab(img, n, TOP, M, joint);
    const under = (x) => { const d = Math.min(x, W - 1 - x); if (n === 1) return x > 2 && x < 13 ? (x > 4 && x < 11 ? 15 : 12) : 9; return d >= 15 ? 9 : Math.round(9 + 11 * ((15 - d) / 15) ** 1.5); };
    for (let x = 0; x < W; x++) { const u = under(x), d = Math.min(x, W - 1 - x); for (let y = 5; y < u; y++) { const edge = y >= u - 3; img.px(x, y, edge ? M[y === u - 1 ? 3 : y === u - 3 ? 6 : 5] : M[y === 5 ? 2 : (y - 5) % 5 === 4 || (x + ((y - 5) / 5 | 0) * 6) % 12 === 0 ? 3 : 4]); if (edge && y === u - 2 && (d < 15 ? d % 4 === 1 : x % 8 === 3)) img.px(x, y, M[3]); } }
    if (n >= 3 && n % 2) { const cx = W / 2, sh = new Shape(W, 24); sh.poly([[cx - 4, 5], [cx + 4, 5], [cx + 3, 12], [cx - 3, 12]], 1); render(img, sh, { 1: box(M, 5, { hi: 0 }) }); img.px(cx - 1, 8, M[3]); img.px(cx, 8, M[3]); img.px(cx - 1, 9, M[3]); img.px(cx, 9, M[3]); }
    if (n > 1) for (const e of [0, 1]) { const sh = new Shape(W, 24); for (let s = 0; s < 2; s++) sh.rect(e ? W - 6 + s : 0, 20 + s * 2, 6 - s, 2, 1); render(img, sh, { 1: box(M, 5, { hi: 1 }) }); for (let y = 6; y < 20; y++) img.px(e ? W - 1 : 0, y, M[e ? 5 : 2]); }
    return fin(img, OL); } });
  // 9. a bronze beam between stone sockets, the house's bell hung under its middle
  kinds.push({ k: 'bellbeam', h: 23, run(n) { const W = n * 16, img = new Img(W, 23);
    slab(img, n, [6, 5, 4, 4, 3, 1], Bz, (x, y) => (y === 2 && x % 8 === 4 ? 2 : y === 3 && x % 8 === 4 ? -1 : 0));
    for (const [x, y] of [[9, 3], [10, 4], [W - 12, 2], [W - 11, 3]]) if (x > 6 && x < W - 6) { img.px(x, y, VG[2]); img.px(x, y + 1, VG[1]); }
    for (const x0 of n === 1 ? [] : [0, W - 6]) { const sh = new Shape(W, 23); sh.rect(x0, 1, 6, 8, 1); sh.rect(x0 + 1, 9, 4, 2, 1); render(img, sh, { 1: box(M, 4, { hi: 1 }) }); for (let x = x0; x < x0 + 6; x++) img.px(x, 0, M[7]); }
    if (n === 1 || (n >= 3 && n % 2)) { const cx = W / 2, sh = new Shape(W, 23); sh.rect(cx - 1, 6, 2, 3, 1); sh.turn(cx, [[9, 2], [11, 3], [15, 4], [18, 5.5], [19, 5.5]], 2); render(img, sh, { 1: box(Bz, 3), 2: cyl(Bz, 4) }); sphere(img, cx, 20.5, 1.5, Bz, 3); for (let x = cx - 4; x < cx + 4; x++) if (img.a(x, 16)) img.px(x, 16, Bz[2]); }
    return fin(img, OL); } });
  // 10. a length of cornice left where the wall fell from under it: dentils, two modillions, broken ends with the fresh marble showing
  kinds.push({ k: 'cornice', h: 14, run(n) { const W = n * 16, img = new Img(W, 14); slab(img, n, TOP, M, joint);
    const cut = (x, y) => (x < W / 2 ? x < [0, 0, 0, 0, 0, 2, 5, 4, 7, 6, 8, 9][y] : W - 1 - x < [0, 0, 0, 0, 0, 1, 2, 2, 3, 4, 4, 5][y]);   // the west end broke off further
    for (let x = 0; x < W; x++) for (let y = 5; y < 12; y++) if (!cut(x, y)) img.px(x, y, y < 7 ? M[5] : y === 7 ? M[3] : y < 10 ? M[4] : y === 10 ? (x % 4 < 2 ? M[5] : M[2]) : (x % 4 < 2 ? M[3] : 0));
    for (let y = 5; y < 12; y++) for (const e of [0, 1]) for (let i = 0; i < 11; i++) { const x = e ? W - 1 - i : i; if (!cut(x, y) && cut(e ? x + 1 : x - 1, y) && img.a(x, y)) img.px(x, y, M[e ? 7 : 3]); }
    for (const cx of n === 1 ? [8] : n === 2 ? [10, W - 11] : [11, W - 12]) { const sh = new Shape(W, 14); sh.rect(cx - 2, 9, 5, 2, 1); sh.rect(cx - 1, 11, 3, 2, 1); render(img, sh, { 1: box(M, 5, { hi: 1 }) }); img.px(cx, 12, M[2]); }   // a modillion under each end
    return fin(img, OL); } });
  return kinds;
}
// a link and a half of bronze chain, 4 x 16, that stacks
export function chainTile(R = E.bronze) { const img = new Img(4, 16); for (let y = 0; y < 16; y += 8) { img.px(1, y, R[5]); img.px(2, y, R[5]); img.px(0, y + 1, R[3]); img.px(3, y + 1, R[5]); img.px(0, y + 2, R[3]); img.px(3, y + 2, R[4]); img.px(0, y + 3, R[2]); img.px(3, y + 3, R[4]); img.px(1, y + 4, R[2]); img.px(2, y + 4, R[3]); for (let j = 4; j < 8; j++) { img.px(1, y + j, R[j === 4 ? 3 : 2]); img.px(2, y + j, R[4]); } } return img; }
// cut a kind into its frames
export function cutPlat(kd) { const five = kd.run(5), two = kd.run(2), one = kd.run(1), f = (im, t) => im.crop(t * 16, 0, 16, kd.h);
  return { l: f(five, 0), m: f(five, 1), c: f(five, 2), a: f(five, 3), r: f(five, 4), s: one, l2: f(two, 0), r2: f(two, 1) }; }
// lay a run of n from the frames, as the game does (src/world.js)
export function layPlat(fr, n) { const img = new Img(n * 16, fr.l.h); for (let t = 0; t < n; t++) img.blit(n === 1 ? fr.s : t === 0 ? fr.l : t === n - 1 ? fr.r : n % 2 && t === (n - 1) / 2 ? fr.c : t % 2 ? fr.m : fr.a, t * 16, 0); return img; }
export const PLATS = { cloister: cloisterPlats };

if (import.meta.url === `file://${process.argv[1]}`) {
  const kinds = PLATS[process.argv[2]](), S = 3, runs = [1, 2, 3, 5], ch = chainTile(), out = new Img(16 * 13 + 50, kinds.reduce((s, k) => s + k.h + 14 + (k.chain ? 32 : 0), 10));
  out.rect(0, 0, out.w, out.h, 0xff3e2525); let y = 10;
  for (const kd of kinds) { const fr = cutPlat(kd); if (kd.chain) y += 32; let x = 10; for (const n of runs) { out.blit(layPlat(fr, n), x, y); if (kd.chain) for (const cx of n === 1 ? [x + 2, x + 10] : [x + 2, x + n * 16 - 6]) { out.blit(ch, cx, y - 16); out.blit(ch, cx, y - 32); } x += n * 16 + 10; } y += kd.h + 14; }
  out.save(process.argv[3] || '/tmp/plats.png', S); console.log('wrote', process.argv[3] || '/tmp/plats.png', kinds.length, 'kinds');
}
