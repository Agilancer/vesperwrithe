// The Undercroft's kinds of ledge (see ../plats.mjs): the cellars and larders under the Marble Cloister. Oak shelves and
// trestles, casks and crates, a flag on brick corbels, the brick of the vaults with the house's bell in a keystone, the
// larder's rail on chains, a bin of bottles, the butcher's table and a rough beam. The ramps of the area's tileset
// (tools/art/tiles.mjs TH.undercroft): dark earth, candle-warm stone (E.hall), oak (E.wood), black iron. One light, upper
// right; every walking line a clean lit row the whole length of the run; the seams carry only the plain section.
import { Img, Shape, render, sphere, bellG, idx, E, Z, hash, box, cyl, slab, fin } from './_kit.mjs';

export const chain = E.iron;

export default function undercroftPlats() {
  const Ea = E.earth, Hh = E.hall, Wd = E.wood, I = E.iron, Gr = E.grass, Lf = E.leaf, WX = E.wax, CP = E.carpet, Bz = E.bronze, Rg = Z.ragB, St = E.stone, OL = Ea[0];
  const BOARD = [5, 4, 3, 3, 1];
  const mid = (n, t) => n >= 3 && n % 2 === 1 && t === (n - 1) / 2;                        // the centre tile of an odd run
  // grain on a board: short dark clusters, two px long, the same in every tile (period 16), a butt joint at each seam
  const grain = (x, y) => { const u = x % 16; if (u === 15 && y > 0) return -2; if (y === 2 && (u === 3 || u === 4 || u === 10 || u === 11)) return -1; if (y === 3 && (u === 7 || u === 8)) return -1; return 0; };
  const nail = (img, x, y) => { img.px(x, y, I[3]); img.px(x + 1, y, I[4]); };
  const kinds = [];

  // 1. an oak shelf on wrought brackets; a dipper and a ladle hung under its middle
  kinds.push({ k: 'shelf', h: 16, run(n) { const W = n * 16, img = new Img(W, 16); slab(img, n, BOARD, Wd, grain);
    for (let x = 1; x < W - 1; x++) img.px(x, 5, Wd[1]);                                                  // the batten under the board
    const bracket = (x, dir) => { const sh = new Shape(W, 16); sh.rect(x, 5, 2, 11, 1); sh.line(x + (dir > 0 ? 2 : -1), 14, x + dir * 9, 6, 1, 2); sh.rect(x - 1, 5, 4, 2, 1); render(img, sh, { 1: box(I, 3, { hi: 1 }) }); };
    if (n === 1) { bracket(7, 1); const sh = new Shape(W, 16); sh.line(6, 14, -2, 6, 1, 2); render(img, sh, { 1: box(I, 3, { hi: 1 }) }); }
    else { bracket(3, 1); bracket(W - 5, -1); }
    for (let t = 0; t < n; t++) if (mid(n, t)) { const x0 = t * 16;                                         // a dipper and a ladle on hooks
      for (const x of [x0 + 4, x0 + 11]) { img.px(x, 6, I[3]); img.px(x, 7, I[2]); }
      const sh = new Shape(W, 16); sh.rect(x0 + 4, 8, 1, 4, 1); sh.rect(x0 + 2, 12, 5, 3, 2); sh.rect(x0 + 11, 8, 1, 5, 1); sh.ell(x0 + 11.5, 14, 2.5, 1.6, 3);
      render(img, sh, { 1: box(Wd, 3, { hi: 0 }), 2: cyl(Wd, 3, { hi: 1 }), 3: { R: I, b: 3, mode: 'ball' } }); }
    for (const x of n === 1 ? [3, 11] : [2, W - 4]) nail(img, x, 2);
    return fin(img, OL); } });

  // 2. a board laid over casks racked end on, a wedge under each; the middle cask tapped
  kinds.push({ k: 'casks', h: 18, run(n) { const W = n * 16, img = new Img(W, 18); slab(img, n, [5, 4, 2], Wd, grain);
    const cask = (cx, cy, r) => { for (let y = 3; y < 18; y++) for (let x = Math.floor(cx - r); x <= cx + r; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue;
      const ang = Math.atan2(-dy, dx), lit = ang > -0.5 && ang < 2.2; let c;
      if (d > r - 1.5) c = I[lit ? 4 : 1];                                                                      // the hoop
      else if (d > r - 3) c = Wd[lit ? 4 : 2];                                                                  // the chime
      else c = Wd[(Math.floor(x - cx + r) % 3 === 0) ? 2 : dx > 1.5 ? 4 : 3];                                   // the head, its boards
      img.px(x, y, c); } };
    for (let t = 0; t < n; t++) { const x0 = t * 16, cx = x0 + 8;
      cask(cx, 10.5, 7.5);
      for (const [a, b] of [[x0, x0 + 2], [x0 + 14, x0 + 16]]) for (let x = a; x < b; x++) for (let y = 15; y < 18; y++) if (!img.a(x, y) || y > 16) img.px(x, y, Wd[y === 15 ? 3 : 2]);   // the wedges
      if (n === 1 || mid(n, t)) { const sh = new Shape(W, 18); sh.rect(cx - 1, 9, 3, 2, 1); sh.rect(cx, 11, 2, 3, 1); render(img, sh, { 1: box(Bz, 4, { hi: 1 }) }); }
      else { img.px(cx + 3, 8, WX[0]); img.px(cx + 3, 9, WX[0]); img.px(cx + 4, 8, WX[0]); img.px(cx + 4, 9, WX[0]); } }   // a chalk tally
    for (let y = 1; y < 3; y++) { img.px(0, y, Wd[2]); img.px(W - 1, y, Wd[4]); }
    return fin(img, OL); } });

  // 3. a worn flag of the cellar stone on stepped brick corbels
  kinds.push({ k: 'flag', h: 15, run(n) { const W = n * 16, img = new Img(W, 15);
    slab(img, n, [6, 5, 4, 4, 2], Hh, (x, y) => { const u = x % 16; if (u === 15 && y > 0 && y < 4) return -2; if ((y === 2 || y === 3) && (u === 5 || u === 6)) return -1; if (y === 3 && (u === 11 || u === 12)) return -1; return 0; });
    const brick = (x, y, w) => { for (let j = 0; j < 3; j++) for (let i = 0; i < w; i++) { const X = x + i, lw = (Math.floor((i + (y % 2 ? 2 : 0)) / 4)), joint = j === 2 || (i + (y % 2 ? 2 : 0)) % 4 === 3; img.px(X, y + j, joint ? Hh[1] : Hh[(lw % 2 ? 3 : 4) + (j === 0 ? 0 : 0)]); } };
    const corbel = (e) => { for (const [k, w] of [[0, 12], [1, 8], [2, 4]]) { const y = 5 + k * 3, x = e ? W - w : 0; brick(x, y, w); for (let j = 0; j < 2; j++) img.px(e ? x : x + w - 1, y + j, e ? Hh[2] : Hh[5]); for (let i = 0; i < w; i++) img.px(x + i, y, img.get(x + i, y) === Hh[1] ? Hh[1] : Hh[5]); } };
    if (n === 1) { for (const [k, w] of [[0, 12], [1, 8], [2, 4]]) { const y = 5 + k * 3, x = 8 - w / 2; brick(x, y, w); for (let i = 0; i < w; i++) if (img.get(x + i, y) !== Hh[1]) img.px(x + i, y, Hh[5]); } }
    else { corbel(0); corbel(1); }
    for (let x = 0; x < W; x++) if (!img.a(x, 5)) img.px(x, 5, Hh[1]);                                       // the shade under the flag's lip
    return fin(img, OL); } });

  // 4. the larder rail: an iron-strapped oak beam hung on chains, its hooks under it, a ham on the middle one
  kinds.push({ k: 'rail', h: 22, chain: true, run(n) { const W = n * 16, img = new Img(W, 22);
    slab(img, n, [5, 4, 3, 3, 2, 1], Wd, (x, y) => (x % 16 === 15 && y > 0 && y < 5 ? -1 : y === 2 && (x % 16 === 3 || x % 16 === 4) ? -1 : 0));
    for (let x = 0; x < W; x++) { const u = x % 16; if (u >= 6 && u <= 8) for (let y = 1; y < 6; y++) img.px(x, y, I[u === 8 ? 4 : u === 6 ? 2 : 3]); }   // the straps
    for (let x = 0; x < W; x++) if (x % 16 === 7) { img.px(x, 3, I[1]); img.px(x + 1, 3, I[2]); }                  // a bolt through each
    for (const x of n === 1 ? [3, 11] : [3, W - 5]) { img.px(x, 1, I[1]); img.px(x + 1, 1, I[2]); img.px(x, 2, I[2]); img.px(x + 1, 2, I[3]); }   // the eyes the chains are made fast in
    const hook = (x) => { for (let y = 6; y < 11; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[4]); } img.px(x - 1, 11, I[2]); img.px(x - 1, 12, I[3]); img.px(x, 13, I[3]); img.px(x + 1, 13, I[4]); img.px(x + 2, 12, I[4]); img.px(x + 2, 11, I[3]); };
    for (let t = 0; t < n; t++) { const x0 = t * 16; hook(x0 + 11);
      if (n === 1 || mid(n, t)) { const sh = new Shape(W, 22); sh.rect(x0 + 11, 12, 2, 3, 2); sh.poly([[x0 + 9, 15], [x0 + 13, 15], [x0 + 15, 19], [x0 + 13, 22], [x0 + 9, 22], [x0 + 7, 19]], 1);
        render(img, sh, { 1: { R: Bz, b: 2, mode: 'ball' }, 2: box(Z.bone, 1, { hi: 1 }) }); for (let x = x0 + 8; x < x0 + 15; x++) if (img.a(x, 17)) img.px(x, 17, Rg[x > x0 + 11 ? 3 : 2]); } }
    return fin(img, OL); } });

  // 5. two boards on carpenter's trestles, splayed legs and a cross-rail at each end
  kinds.push({ k: 'trestle', h: 20, run(n) { const W = n * 16, img = new Img(W, 20);
    slab(img, n, [5, 4, 3, 1, 4, 3, 1], Wd, (x, y) => { const u = x % 16; if (u === 15 && y > 0) return -2; if (y === 3 && (u === 9 || u === 10)) return 1; if (y === 5 && (u === 2 || u === 3)) return -1; return 0; });
    const horse = (cx) => { const sh = new Shape(W, 20); sh.rect(cx - 6, 7, 12, 2, 1); sh.line(cx - 2, 9, cx - 6, 19, 2, 2); sh.line(cx + 1, 9, cx + 5, 19, 3, 2); sh.rect(cx - 5, 14, 10, 2, 1);
      render(img, sh, { 1: box(Wd, 3, { hi: 1 }), 2: box(Wd, 2, { hi: 0 }), 3: box(Wd, 3, { hi: 0 }) }); nail(img, cx - 4, 7); nail(img, cx + 2, 7); };
    if (n === 1) horse(8); else { horse(7); horse(W - 8); if (n >= 5 && n % 2) horse(W / 2); }
    for (let x = 0; x < W; x++) if (x % 16 === 6 || x % 16 === 13) nail(img, x, 1);
    return fin(img, OL); } });

  // 6. a row of packing crates, lidded and cross-braced; the middle one branded with the house's bell
  kinds.push({ k: 'crates', h: 16, run(n) { const W = n * 16, img = new Img(W, 16);
    for (let t = 0; t < n; t++) { const x0 = t * 16;
      for (let y = 0; y < 16; y++) for (let i = 0; i < 16; i++) { const x = x0 + i, frame = i < 2 || i > 13 || y < 3 || y > 13; let c;
        if (y === 0) c = Wd[5]; else if (y === 1) c = Wd[4]; else if (y === 2) c = Wd[2];
        else if (frame) c = i < 1 ? Wd[1] : i > 14 ? Wd[4] : y > 14 ? Wd[1] : i < 2 ? Wd[2] : Wd[3];
        else c = Wd[(y - 3) % 4 === 3 ? 1 : (i > 8 ? 3 : 2)];                                                     // the boards of its side
        img.px(x, y, c); }
      if (n === 1 || mid(n, t)) bellG(img, x0 + 8, 4, Wd, 0);
      else for (let s = 0; s < 11; s++) { const x = x0 + 2 + s, y = 13 - s; if (y >= 3) { img.px(x, y, Wd[4]); img.px(x + 1, y, Wd[3]); } }   // the brace across it
      nail(img, x0 + 2, 1); nail(img, x0 + 12, 1); }
    return fin(img, OL); } });

  // 7. a band of the vaults' brick: a stone coping, two courses, a corbel table of little round arches under it; piers at
  //    the ends, and the house's bell on a stone keystone at the middle
  kinds.push({ k: 'arcade', h: 22, run(n) { const W = n * 16, img = new Img(W, 22);
    slab(img, n, [6, 5, 3], Hh, (x, y) => (x % 16 === 15 && y === 1 ? -2 : 0));
    const brickC = (x, y) => { const row = Math.floor((y - 3) / 3), j = (y - 3) % 3, u = (x + (row % 2) * 4) % 8; if (j === 2 || u === 7) return Hh[1]; return Hh[(Math.floor((x + (row % 2) * 4) / 8) + row) % 3 === 0 ? 3 : 4]; };
    for (let y = 3; y < 9; y++) for (let x = 0; x < W; x++) img.px(x, y, brickC(x, y));
    for (let x = 0; x < W; x++) { const u = x % 16, d = Math.abs(u + 0.5 - 8) / 6, rise = u >= 2 && u <= 13 ? Math.round(5 * Math.sqrt(Math.max(0, 1 - d * d))) : -1;   // an arch to each tile, its springing on a corbel at each seam
      for (let y = 9; y < 15; y++) { const top = 14 - rise; if (rise >= 0 && y > top) continue;
        if (rise >= 0 && y >= top - 1) img.px(x, y, Hh[(Math.floor(u / 2) % 2 ? 5 : 4) - (y === top ? 1 : 0)]);                // the voussoirs round its head
        else img.px(x, y, brickC(x, y)); }
      if (u === 15 || u === 0) for (let y = 15; y < 17; y++) img.px(x, y, u === 0 ? Hh[y === 16 ? 3 : 4] : Hh[2]); }    // the corbel's drop
    const pier = (x) => { const sh = new Shape(W, 22); sh.rect(x, 9, 6, 11, 1); sh.rect(x - 1, 20, 8, 2, 2); render(img, sh, { 1: box(Hh, 3, { hi: 0, tone: (X, Y) => ((Y - 9) % 3 === 2 ? -2 : 0) }), 2: box(Hh, 4, { hi: 1 }) }); };
    if (n === 1) pier(5); else { pier(1); pier(W - 7); }
    for (let t = 0; t < n; t++) if (mid(n, t)) { const x0 = t * 16, sh = new Shape(W, 22); sh.poly([[x0 + 2, 3], [x0 + 14, 3], [x0 + 12, 17], [x0 + 4, 17]], 1); render(img, sh, { 1: box(Hh, 5, { hi: 1 }) }); bellG(img, x0 + 8, 5, Hh, 2); }
    return fin(img, OL); } });

  // 8. the top of a bottle bin: a plank on a lattice of slats, the bottoms of bottles laid in the diamonds
  kinds.push({ k: 'bin', h: 18, run(n) { const W = n * 16, img = new Img(W, 18); slab(img, n, [5, 4, 2], Wd, grain);
    for (let y = 3; y < 15; y++) for (let x = 0; x < W; x++) img.px(x, y, Ea[0]);
    for (let x = 0; x < W; x++) for (let y = 3; y < 15; y++) { const u = (x + y) % 8, v = (x - y + 64) % 8; if (u === 0) img.px(x, y, Wd[3]); if (v === 0) img.px(x, y, Wd[2]); }
    for (let x = 0; x < W; x++) for (let y = 3; y < 15; y++) { const cx = x % 8, cy = (y - 3) % 8; if ((x % 8 === 3 || x % 8 === 4) && (y === 6 || y === 7)) img.px(x, y, (x % 8 === 4 && y === 6) ? Gr[3] : Gr[2]); if ((x % 8 === 7 || x % 8 === 0) && (y === 10 || y === 11) && x > 0 && x < W - 1) img.px(x, y, (x % 8 === 0 && y === 10) ? Gr[3] : Gr[1]); }
    for (let x = 0; x < W; x++) { img.px(x, 15, Wd[4]); img.px(x, 16, Wd[3]); img.px(x, 17, Wd[1]); }
    const post = (x) => { for (let y = 3; y < 18; y++) { img.px(x, y, Wd[2]); img.px(x + 1, y, Wd[3]); img.px(x + 2, y, Wd[4]); } };
    if (n === 1) { post(0); post(13); } else { post(0); post(W - 3); }
    return fin(img, OL); } });

  // 9. the butcher's table: a thick top of end-grain blocks, an apron, stout legs; a cleaver hung at the east end, a steel
  //    at the middle, an old stain on the apron
  kinds.push({ k: 'table', h: 20, run(n) { const W = n * 16, img = new Img(W, 20);
    slab(img, n, [5, 4, 4, 3, 3, 1], Wd, (x, y) => { if (y === 0) return 0; const bx = Math.floor(x / 4), by = Math.floor((y - 1) / 2); if (x % 4 === 3 && y < 5) return -1; return (bx + by) % 2 ? -1 : 0; });
    for (let x = 1; x < W - 1; x++) { img.px(x, 6, Wd[3]); img.px(x, 7, Wd[3]); img.px(x, 8, Wd[1]); }
    const leg = (x) => { const sh = new Shape(W, 20); sh.rect(x, 6, 4, 11, 1); sh.rect(x - 1, 9, 6, 2, 2); sh.rect(x, 17, 4, 3, 3); render(img, sh, { 1: cyl(Wd, 3, { hi: 0 }), 2: cyl(Wd, 3, { hi: 1 }), 3: cyl(I, 2, { hi: 1 }) }); };
    if (n === 1) { leg(2); leg(10); } else { leg(2); leg(W - 6); }
    if (n > 1) { const x0 = W - 16, sh = new Shape(W, 20); sh.rect(x0 + 8, 9, 2, 3, 1); sh.poly([[x0 + 6, 12], [x0 + 11, 12], [x0 + 11, 17], [x0 + 6, 17]], 2);                 // the cleaver, by its hole
      render(img, sh, { 1: box(Wd, 2, { hi: 0 }), 2: box(St, 4, { hi: 1 }) }); for (let x = x0 + 6; x < x0 + 11; x++) img.px(x, 16, St[6]); img.px(x0 + 7, 6, I[3]); img.px(x0 + 8, 6, I[4]); img.px(x0 + 8, 7, I[3]); img.px(x0 + 8, 8, I[3]); }
    for (let t = 0; t < n; t++) if (mid(n, t)) { const x0 = t * 16; for (let y = 9; y < 17; y++) { img.px(x0 + 7, y, I[y < 11 ? 2 : 3]); img.px(x0 + 8, y, I[y < 11 ? 3 : 4]); } img.px(x0 + 6, 10, Wd[2]); img.px(x0 + 9, 10, Wd[3]);
      for (const [x, y] of [[3, 6], [4, 6], [4, 7], [5, 7], [11, 7], [12, 7]]) img.px(x0 + x, y, CP[0]); }
    return fin(img, OL); } });

  // 10. a rough oak beam through the wall: hewn flat on top, its bark left on below and lumpy, a knot sawn off at the middle,
  //     the rings of its sawn ends, an iron band where it is made fast
  kinds.push({ k: 'beam', h: 16, run(n) { const W = n * 16, H = 16, img = new Img(W, H), Bk = E.bark;
    const PROF = [13, 13, 14, 14, 15, 15, 14, 13, 13, 13, 14, 15, 15, 14, 14, 13];                              // its underside, the same in every tile
    for (let x = 0; x < W; x++) { const u = x % 16, bot = PROF[u]; for (let y = 0; y < bot; y++) { let c;
      if (y === 0) c = Wd[5]; else if (y === 1) c = Wd[4]; else if (y < 5) c = Wd[(y === 3 && (u === 2 || u === 3 || u === 10 || u === 11 || u === 12)) ? 3 : 4];   // the hewn face, adze marks in it
      else if (y === 5) c = Wd[2];                                                                                // the arris where the axe stopped
      else { const f = (u + 5 * ((y - 6) >> 2)) % 8 < 2; c = Bk[y >= bot - 2 ? 1 : f ? 2 : y < 8 ? 4 : 3]; }   // the bark, its fissures in two-px clusters
      img.px(x, y, c); } }
    const rings = (cx, cy, rx, ry, east) => { for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) { const r = Math.hypot((x + 0.5 - cx) / rx, (y + 0.5 - cy) / ry); if (r > 1 || y < 1) continue;
      img.px(x, y, r > 0.8 ? Bk[east ? 3 : 1] : Wd[(Math.floor(r * 3.2) % 2 ? 3 : 4) + (east ? 1 : -1)]); } };
    for (let y = 1; y < H; y++) for (let i = 0; i < 2; i++) { img.d[y * W + i] = 0; img.d[y * W + W - 1 - i] = 0; }   // round the ends off
    rings(3.5, 8, 3.5, 7, false); rings(W - 3.5, 8, 3.5, 7, true);
    for (let x = 0; x < W; x++) if (img.a(x, 0) === 0 || x < 1 || x > W - 2) img.px(x, 0, Wd[5]);
    for (let t = 0; t < n; t++) if (mid(n, t)) { const x0 = t * 16; rings(x0 + 8.5, 10, 2.6, 2.6, true); }
    if (n > 1) for (let y = 1; y < 14; y++) for (let x = 9; x < 12; x++) img.px(x, y, I[(x === 11 ? 4 : x === 9 ? 2 : 3) + (y === 1 ? 1 : 0) - (y === 13 ? 1 : 0)]);   // the band
    return fin(img, OL); } });

  return kinds;
}
