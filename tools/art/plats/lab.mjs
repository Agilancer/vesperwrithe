// The Alchemist's Laboratory's kinds of ledge (see ../plats.mjs): a reagent shelf on iron knees, a copper pipe that
// elbows down at each end, an oak workbench, a slab of the floor's green glaze, an iron rack of flasks hung from the
// vault, a plank laid over stacks of folios, a riveted copper boiler with the house's bell on its maker's plate, a
// brick hearth with its fire-doors, a bronze drip tray hung on chains, and a stone dissecting slab with its straps.
// The tileset's ramps: bronze, verdigris, glass, iron, oak, the furnace brick (E.hall). One light, upper right.
import { Img, Shape, render, sphere, bellG, glassVessel, idx, E, Z, HP, archD, box, cyl, slab, fin } from './_kit.mjs';

const Bz = E.bronze, VG = [E.verdigris[0], HP.verdigris[0], E.verdigris[2], HP.verdigris[1], HP.verdigris[2]], I = E.iron, Wd = E.wood, Hh = E.hall, St = E.stone,
  GL = E.glass, GG = E.glassG, GR = E.glassR, FL = E.flame, Bn = Z.bone, OL = Bz[0];
export const chain = E.iron;

// which frame tile t of a run becomes (plats.mjs cutPlat): the frames are cut from run(5) as l, m, c, a, r and from run(1)
// as s; the game then lays m and a in turn, so each may carry its own detail inside its own 16 px
const role = (t, n) => (n === 1 ? 's' : t === 0 ? 'l' : t === n - 1 ? 'r' : n % 2 && t === (n - 1) / 2 ? 'c' : t === 3 || t % 2 === 0 ? 'a' : 'm');
const tiles = (n, fn) => { for (let t = 0; t < n; t++) fn(t * 16, role(t, n), t); };
// a 2 x 2 rivet lit on its upper right
const rivet = (img, x, y, R, b) => { img.px(x, y, idx(R, b + 1)); img.px(x + 1, y, idx(R, b + 2)); img.px(x, y + 1, idx(R, b - 1)); img.px(x + 1, y + 1, idx(R, b)); };
const over = (img, x, y, c) => { if (img.a(x, y)) img.px(x, y, c); };

export default () => {
  const kinds = [];

  // 1. a reagent shelf: an oak board on two iron knees, ladles and a flask hung from hooks under it
  kinds.push({ k: 'shelf', h: 16, run(n) { const W = n * 16, img = new Img(W, 16);
    slab(img, n, [5, 4, 3, 3, 1], Wd, (x, y) => (y === 2 && x % 16 > 3 && x % 16 < 8 ? -1 : y === 3 && x % 16 > 9 && x % 16 < 13 ? -1 : 0));
    const knee = (x0, e) => { const sh = new Shape(W, 16), X = (i) => (e ? x0 + 9 - i : x0 + i);   // an iron knee: an upright on the wall, a strut out to the board
      for (let j = 5; j < 16; j++) { sh.set(X(0), j, 1); sh.set(X(1), j, 1); }
      for (let i = 2; i < 10; i++) { const y = 5 + Math.round((i - 2) * 1.2); sh.set(X(i), Math.min(15, y + 1), 1); sh.set(X(i), y, 1); }
      for (let i = 0; i < 10; i++) sh.set(X(i), 5, 1);
      render(img, sh, { 1: box(I, 3, { hi: 1 }) }); };
    const hang = (x, k) => { img.px(x, 5, I[4]); img.px(x + 1, 5, I[2]); img.px(x, 6, I[3]);                                   // a hook
      if (k === 0) { for (let y = 7; y < 11; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[4]); } const sh = new Shape(W, 16); sh.poly([[x - 3, 11], [x + 5, 11], [x + 4, 14], [x + 2, 15], [x, 15], [x - 2, 14]], 1); render(img, sh, { 1: cyl(Bz, 3, { hi: 0 }) });   // a ladle: its handle, an open bowl
        for (let i = -2; i < 4; i++) img.px(x + i, 11, i > 1 ? Bz[6] : Bz[5]); for (let i = -1; i < 3; i++) img.px(x + i, 12, Bz[1]); }
      else { glassVessel(img, x + 1, [[7, 1], [9, 1], [10, 2.5], [12, 3.5], [14, 3.5], [15, 2.5]], VG, 11, { lb: 2, hl: false }); img.px(x, 7, Wd[4]); img.px(x + 1, 7, Wd[5]); } };
    tiles(n, (x0, r) => { if (r === 'l') knee(x0 + 1, 0); else if (r === 'r') knee(x0 + 5, 1); else if (r === 's') { knee(x0 + 1, 0); hang(x0 + 12, 0); } else if (r === 'c') hang(x0 + 7, 1); else hang(x0 + 7, r === 'm' ? 0 : 1); });
    return fin(img, OL); } });

  // 2. a copper pipe laid along the wall, a collar on every length, elbowed down into the floor at each end, a stop valve at its middle
  kinds.push({ k: 'pipe', h: 20, run(n) { const W = n * 16, img = new Img(W, 20), P = [6, 5, 5, 4, 4, 3, 2, 1];
    for (let x = 0; x < W; x++) P.forEach((t, y) => img.px(x, y, Bz[t]));
    tiles(n, (x0, r) => { const coll = (x) => { for (let y = 1; y < 8; y++) { img.px(x, y, Bz[y < 3 ? 6 : y < 6 ? 5 : 2]); img.px(x + 1, y, Bz[y < 3 ? 5 : y < 6 ? 4 : 1]); } };
      if (r === 'm' || r === 'a') { coll(x0 + 7); for (const [x, y, k] of r === 'a' ? [[x0 + 3, 4, 7], [x0 + 12, 5, 4]] : [[x0 + 11, 4, 6]]) for (let j = 0; j < k; j++) { img.px(x, y + j, VG[j < 4 - y + 3 ? 2 : j < k - 1 ? 2 : 1]); img.px(x + 1, y + j, VG[j < k - 2 ? 3 : 1]); } }
      if (r === 'c' || r === 's') { const cx = x0 + 8, sh = new Shape(W, 20); sh.rect(cx - 3, 1, 6, 8, 1); sh.rect(cx - 1, 9, 2, 3, 2); sh.ring(cx, 15.5, 3, 4.6, 3); sh.rect(cx - 3, 15, 6, 1, 3); sh.rect(cx - 1, 12, 2, 7, 3);
        render(img, sh, { 1: box(Bz, 4, { hi: 0 }), 2: box(I, 3), 3: box(I, 4, { hi: 1 }) }); img.px(cx - 1, 15, I[2]); img.px(cx, 15, I[2]); for (let x = cx - 3; x < cx + 3; x++) img.px(x, 0, Bz[6]); }
      if (r === 'l' || r === 'r' || r === 's') for (const e of r === 's' ? [0, 1] : [r === 'r' ? 1 : 0]) {   // the elbow: the pipe turns down through a flange
        const X = (i) => (e ? x0 + 15 - i : x0 + i), sh = new Shape(W, 20);
        for (let i = 0; i < 8; i++) for (let y = 0; y < 20; y++) { const d = Math.hypot(i - 8, y - 8.5); if (y >= 8 ? i < 8 : d > 0 && i < 8 && Math.hypot(i - 8, y - 8) < 8.5) sh.set(X(i), y, 1); }
        for (let y = 14; y < 17; y++) for (let i = 0; i < 10; i++) if (i < 10) sh.set(X(i < 10 ? i : 0), y, 2); sh.rect(Math.min(X(0), X(9)), 14, 10, 3, 2);
        render(img, sh, { 1: { R: Bz, b: 4, mode: 'cyl', hi: 0, lo: 0 }, 2: box(Bz, 4, { hi: 1 }) });
        for (let i = 0; i < 8; i++) for (let y = 0; y < 8; y++) if (Math.hypot(i - 8, y - 8) <= 8.5) img.px(X(i), y, Bz[y === 0 ? 6 : P[y] - (i < 2 ? 1 : 0)]);   // the bend keeps the pipe's own bands
        for (let y = 0; y < 3; y++) img.px(X(0), y, Bz[3]); img.px(X(0), 0, Bz[5]); } });
    return fin(img, OL); } });

  // 3. an oak workbench: a thick top, a drawer under every length, square legs at its ends, a vice at its middle
  kinds.push({ k: 'bench', h: 20, run(n) { const W = n * 16, img = new Img(W, 20);
    slab(img, n, [5, 4, 4, 3, 3, 1], Wd, (x, y) => (y === 2 && x % 16 > 8 && x % 16 < 14 ? -1 : 0));
    const leg = (x) => { const sh = new Shape(W, 20); sh.rect(x, 6, 4, 14, 1); render(img, sh, { 1: box(Wd, 3, { hi: 0 }) }); for (let y = 6; y < 9; y++) for (let i = 0; i < 4; i++) img.px(x + i, y, Wd[y === 6 ? 1 : 2]); };
    const drawer = (x0, x1) => { for (let y = 6; y < 13; y++) for (let x = x0; x < x1; x++) img.px(x, y, y === 6 ? Wd[1] : y === 12 ? Wd[1] : x === x0 ? Wd[2] : x === x1 - 1 ? Wd[4] : y === 7 ? Wd[4] : Wd[3]);
      const cx = (x0 + x1) >> 1; rivet(img, cx - 1, 9, Bz, 4); };
    tiles(n, (x0, r) => { if (r === 'l') { leg(x0 + 1); drawer(x0 + 6, x0 + 16); } else if (r === 'r') { leg(x0 + 11); drawer(x0, x0 + 10); } else if (r === 's') { leg(x0 + 1); leg(x0 + 11); }
      else if (r === 'c') { drawer(x0, x0 + 16); const sh = new Shape(W, 20); sh.rect(x0 + 5, 6, 6, 5, 1); sh.rect(x0 + 7, 11, 2, 6, 2); sh.rect(x0 + 4, 16, 8, 2, 2); render(img, sh, { 1: box(I, 3), 2: box(I, 3, { hi: 1 }) }); }
      else drawer(x0, x0 + 16); });
    for (let x = 0; x < W; x++) if (img.get(x, 13) >>> 24 === 0 && img.a(x, 12)) img.px(x, 12, Wd[1]);
    return fin(img, OL); } });

  // 4. a slab of the floor's green glaze on a bronze bed, a gilt sun on its middle tile, stepped corbels at its ends
  kinds.push({ k: 'glazed', h: 16, run(n) { const W = n * 16, img = new Img(W, 16);
    for (let x = 0; x < W; x++) { img.px(x, 0, Bz[6]); img.px(x, 1, Bz[4]);
      for (let y = 2; y < 9; y++) { const j = x % 8 === 7, u = x % 8; img.px(x, y, j ? Bz[1] : y === 2 ? VG[4] : y === 8 ? VG[1] : u > 3 && u < 6 && y < 6 ? VG[3] : VG[2]); }
      img.px(x, 9, Bz[5]); img.px(x, 10, Bz[3]); img.px(x, 11, Bz[1]); }
    for (let y = 2; y < 12; y++) { img.px(0, y, idx(Bz, 1)); img.px(W - 1, y, y < 9 ? VG[3] : Bz[4]); }
    tiles(n, (x0, r) => { if (r === 'c' || r === 's') { const cx = x0 + 8; for (let y = 2; y < 9; y++) for (let x = x0 + 2; x < x0 + 14; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - 5.5); img.px(x, y, d < 1.6 ? E.gold[3] : d < 2.6 ? Bz[1] : d < 3.7 ? E.gold[x >= cx ? 3 : 2] : VG[y === 2 ? 4 : y === 8 ? 1 : 2]); }   // a gilt sun in a glaze roundel
          for (const [dx, dy] of [[-6, 0], [5, 0], [-5, -3], [4, -3], [-5, 2], [4, 2]]) { img.px(cx + dx, 5 + dy, E.gold[2]); img.px(cx + dx + 1, 5 + dy, E.gold[2]); } }
      if (r === 'l' || r === 'r' || r === 's') for (const e of r === 's' ? [0, 1] : [r === 'r' ? 1 : 0]) { const sh = new Shape(W, 16); for (let s = 0; s < 2; s++) sh.rect(e ? x0 + 16 - 8 + s * 2 : x0 + 1, 12 + s * 2, 7 - s * 2, 2, 1); render(img, sh, { 1: box(Bz, 4, { hi: 1 }) }); } });
    return fin(img, OL); } });

  // 5. an iron rack hung from the vault on two chains, flasks and a pair of tongs hung on its hooks
  kinds.push({ k: 'rack', h: 19, chain: true, run(n) { const W = n * 16, img = new Img(W, 19);
    for (let x = 0; x < W; x++) { img.px(x, 0, I[5]); img.px(x, 1, I[4]); img.px(x, 2, I[3]); img.px(x, 3, I[1]); }
    for (const x of n === 1 ? [2, 10] : [2, W - 6]) { img.px(x + 1, 1, I[1]); img.px(x + 2, 1, I[1]); }                     // the eyes the chains hold
    const hook = (x) => { img.px(x, 4, I[3]); img.px(x, 5, I[3]); img.px(x + 1, 6, I[4]); img.px(x, 7, I[2]); };
    const flask = (x, R, tall) => { hook(x); glassVessel(img, x + 1, tall ? [[8, 1], [11, 1], [13, 3], [16, 4], [18, 3]] : [[8, 1], [10, 1], [11, 3], [14, 3.5], [16, 2]], R, tall ? 13 : 12, { lb: 2, hl: false }); img.px(x + 1, 7, Wd[4]); };
    const tongs = (x) => { hook(x); const sh = new Shape(W, 19); sh.line(x, 8, x - 2, 17, 1, 1); sh.line(x + 1, 8, x + 3, 17, 1, 1); sh.rect(x, 8, 2, 2, 1); render(img, sh, { 1: box(I, 3, { hi: 1 }) }); };
    tiles(n, (x0, r) => { const curl = (e) => { const X = (i) => (e ? x0 + 15 - i : x0 + i); for (let i = 0; i < 3; i++) img.px(X(i), 4, I[2]); img.px(X(0), 5, I[2]); img.px(X(0), 6, I[3]); img.px(X(1), 7, I[3]); img.px(X(2), 6, I[4]); };
      if (r === 'l') { curl(0); flask(x0 + 9, GR, 0); } else if (r === 'r') { curl(1); flask(x0 + 5, GG, 0); } else if (r === 's') { curl(0); curl(1); flask(x0 + 7, VG, 1); }
      else if (r === 'c') tongs(x0 + 7); else if (r === 'm') { flask(x0 + 3, VG, 1); flask(x0 + 10, GR, 0); } else { flask(x0 + 3, GG, 0); flask(x0 + 10, VG, 1); } });
    return fin(img, OL); } });

  // 6. a plank laid across stacks of folios, their spines to us
  kinds.push({ k: 'folios', h: 16, run(n) { const W = n * 16, img = new Img(W, 16);
    slab(img, n, [5, 4, 3, 1], Wd, (x, y) => (y === 2 && x % 16 > 5 && x % 16 < 10 ? -1 : 0));
    const SETS = [[E.carpet, 2], [Z.shroud, 1], [E.grass, 2], [E.earth, 3], [Bz, 3], [E.sky, 3]];
    const book = (x, yb, w, h, s) => { const [R, b] = SETS[s % SETS.length]; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const top = j === 0, bot = j === h - 1, band = (i === 2 || i === w - 3) && !top && !bot;
      img.px(x + i, yb - h + j, band ? E.gold[2] : idx(R, b + (top ? 1 : bot ? -1 : 0) + (i === w - 1 ? 1 : i === 0 ? -1 : 0))); } };
    const stack = (x0, k, w0) => { let y = 16; [[w0, 4], [w0 - 2, 4], [w0 - 1, 4]].forEach(([w, h], j) => { const x = x0 + (j === 1 ? 1 : j === 2 ? (k % 2 ? 0 : 1) : 0); book(x, y, w, h, k + j * 2); y -= h; }); };
    tiles(n, (x0, r, t) => { if (r === 'l' || r === 's') stack(x0 + 1, 0, 12); else if (r === 'r') stack(x0 + 3, 3, 12); else if (r === 'c') stack(x0 + 2, 4, 12); else if (r === 'm') stack(x0 + 2, 1, 12); else stack(x0 + 2, 2, 12); });
    return fin(img, OL); } });

  // 7. a copper boiler on its side: domed ends, courses of rivets, a sight-glass, a maker's plate with the house's bell
  kinds.push({ k: 'boiler', h: 22, run(n) { const W = n * 16, img = new Img(W, 22), body = [6, 5, 5, 4, 4, 4, 3, 3, 3, 2, 2, 2, 1, 1];
    for (let x = 0; x < W; x++) { const d = Math.min(x, W - 1 - x), bot = d >= 7 ? 21 : 14 + Math.round(Math.sqrt(49 - (7 - d - 0.5) ** 2));   // the domed ends round off under the walking line
      for (let y = 0; y <= bot; y++) img.px(x, y, y === 0 ? Bz[6] : y === bot ? Bz[1] : idx(Bz, body[Math.min(body.length - 1, Math.floor(y * body.length / 22))] + (d < 7 && y > 1 ? (x < W / 2 ? -1 : 1) * (d < 3 ? 2 : 1) : 0))); }
    for (let x = 0; x < W; x++) { const seam = x % 16 === 0 && x > 2 && x < W - 3; if (seam) for (let y = 1; y < 21; y++) over(img, x, y, Bz[1]);  if (Math.min(x, W - 1 - x) === 7 && n > 1) for (let y = 1; y < 21; y++) over(img, x, y, x < W / 2 ? Bz[1] : Bz[2]); }
    tiles(n, (x0, r) => { if (r !== 's' && r !== 'l') for (let y = 3; y < 19; y += 5) rivet(img, x0 + 2, y, Bz, 4);
      if (r === 'c' || r === 's') { const cx = x0 + 8; for (let y = 4; y < 17; y++) for (let x = cx - 5; x < cx + 5; x++) img.px(x, y, y === 4 ? Bz[1] : y === 16 ? Bz[1] : x === cx - 5 ? Bz[1] : x === cx + 4 ? Bz[5] : Bz[2]); bellG(img, cx, 5, Bz, 4); }
      else if (r === 'm') { for (let y = 5; y < 15; y++) { img.px(x0 + 8, y, y === 5 || y === 14 ? I[3] : GL[y > 9 ? 0 : 1]); img.px(x0 + 9, y, y === 5 || y === 14 ? I[4] : y > 9 ? VG[2] : GL[3]); img.px(x0 + 7, y, I[2]); img.px(x0 + 10, y, I[4]); } }
      else if (r === 'a') for (const [x, y, k] of [[x0 + 9, 12, 5]]) for (let j = 0; j < k; j++) { over(img, x, y + j, VG[j < k - 2 ? 2 : 1]); over(img, x + 1, y + j, VG[j < k - 1 ? 2 : 1]); } });
    return fin(img, OL); } });

  // 8. a brick hearth: an iron hot-plate on brick, arched fire-doors (one lit in two, the rest shut), brick piers at its ends
  kinds.push({ k: 'hearth', h: 20, run(n) { const W = n * 16, img = new Img(W, 20);
    slab(img, n, [5, 4, 3, 1], I);
    for (let x = 0; x < W; x++) for (let y = 4; y < 20; y++) { const c = Math.floor((y - 4) / 4), jt = (y - 4) % 4 === 3 || (x + (c % 2) * 4) % 8 === 7; img.px(x, y, jt ? Hh[1] : idx(Hh, 3 + (y % 4 === 0 ? 1 : 0) + (x % 8 > 5 ? 1 : 0) - (y === 19 ? 1 : 0))); }
    const door = (cx) => { for (let y = 7; y < 19; y++) for (let x = cx - 5; x < cx + 5; x++) { const d = archD(x, y, cx, 18, 9, 11, 0.5); if (d <= 0) img.px(x, y, d > -1.1 ? I[2] : y > 15 ? FL[2] : y > 12 ? FL[1] : FL[0]); else if (d < 1.2 && y < 18) img.px(x, y, Hh[x >= cx ? 5 : 4]); }
      for (let x = cx - 4; x < cx + 4; x++) img.px(x, 18, I[3]); for (let x = cx - 3; x <= cx + 1; x += 4) { img.px(x, 16, FL[3]); img.px(x + 1, 16, FL[3]); img.px(x, 17, FL[2]); img.px(x + 1, 17, FL[2]); } };
    const shut = (cx) => { const sh = new Shape(W, 20); sh.rect(cx - 4, 9, 8, 9, 1); render(img, sh, { 1: box(I, 2, { hi: 1 }) }); for (let x = cx - 3; x < cx + 3; x++) img.px(x, 12, I[0]); for (let x = cx - 3; x < cx + 3; x++) img.px(x, 13, FL[x < cx ? 0 : 1]); rivet(img, cx + 1, 15, I, 2); };
    tiles(n, (x0, r) => { if (r === 'l' || r === 'r' || r === 's') for (const e of r === 's' ? [0, 1] : [r === 'r' ? 1 : 0]) { const sh = new Shape(W, 20); sh.rect(e ? x0 + 11 : x0, 4, 5, 16, 1); render(img, sh, { 1: box(Hh, 4, { hi: 0 }) }); for (const y of [8, 12, 16]) for (let i = 0; i < 5; i++) img.px((e ? x0 + 11 : x0) + i, y - 1, Hh[1]); }
      if (r === 'a' || r === 'c' || r === 's') door(x0 + 8); else shut(x0 + 8); });   // one fire-door lit in two, the rest shut
    return fin(img, OL); } });

  // 9. a bronze drip tray hung on chains: a rolled lip, its shallow belly curving up at each end, a spout at its middle
  kinds.push({ k: 'tray', h: 12, chain: true, run(n) { const W = n * 16, img = new Img(W, 12);
    for (let x = 0; x < W; x++) { const d = Math.min(x, W - 1 - x), bot = d >= 10 ? 11 : 4 + Math.round(Math.sqrt(Math.max(0, 100 - (10 - d) ** 2)) * 0.7);
      for (let y = 0; y <= bot; y++) { let t = y === 0 ? 6 : y === 1 ? 5 : y === 2 ? 3 : y === bot ? 1 : y > bot - 3 ? 2 : 3; if (y > 2 && d < 10 && y < bot) t += x < W / 2 ? 0 : 1; img.px(x, y, Bz[t]); } }
    for (const x of n === 1 ? [2, 10] : [2, W - 6]) { img.px(x + 1, 2, Bz[1]); img.px(x + 2, 2, Bz[1]); }
    tiles(n, (x0, r) => { if (r === 'm' || r === 'a') for (const [x, k] of r === 'm' ? [[x0 + 4, 7], [x0 + 11, 5]] : [[x0 + 7, 6]]) for (let j = 0; j < k; j++) { over(img, x, 3 + j, VG[j < k - 2 ? 2 : 1]); over(img, x + 1, 3 + j, VG[j < k - 1 ? 3 : 2]); }
      if (r === 'c') { const cx = x0 + 8, sh = new Shape(W, 12); sh.rect(cx - 3, 8, 6, 3, 1); sh.rect(cx - 1, 11, 2, 1, 2); render(img, sh, { 1: box(Bz, 4, { hi: 1 }), 2: box(Bz, 3) }); for (let x = cx - 2; x < cx + 2; x++) img.px(x, 7, Bz[1]); } });   // a spout boss under its middle
    return fin(img, OL); } });

  // 10. a stone dissecting slab: a gutter cut along its face, leather straps buckled under it, stone pedestals at its ends
  kinds.push({ k: 'dissect', h: 18, run(n) { const W = n * 16, img = new Img(W, 18);
    slab(img, n, [6, 5, 4, 1, 4, 3, 2], St, (x, y) => (y === 3 ? 0 : 0));
    const ped = (x) => { const sh = new Shape(W, 18); sh.rect(x, 7, 8, 2, 1); sh.rect(x + 1, 9, 6, 7, 2); sh.rect(x, 16, 8, 2, 1); render(img, sh, { 1: box(St, 4, { hi: 1 }), 2: cyl(St, 3, { hi: 0 }) }); };
    const strap = (x, len) => { const sh = new Shape(W, 18); sh.rect(x, 7, 2, len, 1); sh.rect(x + 6, 7, 2, len - 2, 1); sh.rect(x, 7 + len - 2, 8, 2, 1); sh.set(x + 7, 7 + len - 2, 0); sh.set(x, 7 + len - 1, 0); render(img, sh, { 1: box(E.earth, 3, { hi: 1, lf: 1 }) });   // a leather strap slung in a loop
      const bx = x + 5, by = 7 + len - 3; for (const [i, j, c] of [[0, 0, Bz[5]], [1, 0, Bz[5]], [2, 0, Bz[4]], [0, 1, Bz[3]], [2, 1, Bz[4]], [0, 2, Bz[2]], [1, 2, Bz[3]], [2, 2, Bz[3]]]) img.px(bx + i - 1, by + j - 1, c); img.px(bx, by, E.earth[1]); };   // its buckle
    tiles(n, (x0, r) => { if (r === 'l') ped(x0 + 1); else if (r === 'r') ped(x0 + 7); else if (r === 's') ped(x0 + 4);
      else if (r === 'c') { const cx = x0 + 8; img.px(cx - 1, 3, E.deep[0]); img.px(cx, 3, E.deep[0]); for (let j = 0; j < 5; j++) { img.px(cx - 1, 4 + j, E.blood[j < 3 ? 1 : 0]); img.px(cx, 4 + j, E.blood[j < 2 ? 2 : j < 5 ? 1 : 0]); } }
      else strap(x0 + (r === 'm' ? 3 : 5), r === 'm' ? 9 : 7); });
    return fin(img, OL); } });

  return kinds;
};
