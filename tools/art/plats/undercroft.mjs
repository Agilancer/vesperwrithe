// The Undercroft's ledges: what a cellar is built with. Oak planks on trestles, a plank laid over two staves, crates,
// a slab the roots have taken, a pallet hung on the hoist's chain, a hogshead on its side, a scaffold on putlogs, a
// brick shelf on corbels, a wine rack, sacks under a board. Earth, hall stone, oak and black iron; one light, upper right.
//   node tools/art/plats.mjs undercroft out.png
import { Img, Shape, render, outline, sphere, idx, E, Z, hash, box, cyl, slab, fin } from './_kit.mjs';

export const chain = [E.iron[1], E.iron[2], E.iron[2], E.iron[3], E.iron[3], E.iron[4]];
const Bz = E.bronze, Ea = E.earth, Hh = E.hall, Wd = E.wood, I = E.iron, Rg = Z.ragB, Gl = E.leaf, Gr = E.grass, WX = E.wax, OL = Ea[0];
const WOOD_TOP = [5, 4, 3, 3, 2, 1];                                   // an oak plank seen on its edge: lit lip, face, shadow
// board joints and nails along a plank deck: the seams recur every 16 px so any run lays from the same frames
const deckMark = (rows) => (x, y) => { const lx = x % 16;
  if (y >= 1 && y < rows - 1 && (lx === 7)) return -2;                  // the gap between two boards
  if (y >= 1 && y < rows - 1 && (lx === 8)) return 1;                   // the lit edge of the board after it
  if (y === 0 && lx === 7) return -2;
  if (y === 1 && (lx === 3 || lx === 12)) return -3;                    // a nail head, set below the lip
  return 0; };
const grain = (img, W, y0, y1, seed, R) => { for (let y = y0; y < y1; y++) for (let x = 1; x < W - 1; x++) if ((x % 16) !== 7 && (x % 16) !== 8 && hash(Math.floor(x / 5), y, seed) < 0.13 && img.a(x, y)) img.px(x, y, R[Math.max(0, R.indexOf(img.get(x, y)) - 1)]); };
const strap = (img, x, y0, y1, c0 = I[4], c1 = I[2]) => { for (let y = y0; y < y1; y++) { img.px(x, y, c0); img.px(x + 1, y, c1); } };

export default function undercroftPlats() {
  const kinds = [];
  // 1. a gangway: oak boards on two stringers, a trestle at each end, a lashed brace
  kinds.push({ k: 'gangway', h: 22, run(n) { const W = n * 16, img = new Img(W, 22);
    slab(img, n, WOOD_TOP, Wd, deckMark(WOOD_TOP.length)); grain(img, W, 1, 5, 11, Wd);
    for (let x = 0; x < W; x++) { img.px(x, 6, Wd[1]); }
    const stringer = new Shape(W, 22); stringer.rect(0, 7, W, 3, 1); render(img, stringer, { 1: box(Wd, 3, { hi: 1 }) });
    for (let x = 4; x < W - 3; x += 16) { img.px(x, 8, I[4]); img.px(x + 1, 8, I[2]); }           // a bolt through the stringer at each seam
    const legs = n === 1 ? [[6, 4]] : [[1, 4], [W - 5, 4]]; if (n >= 3 && n % 2) legs.push([W / 2 - 2, 4]);
    for (const [x0, w] of legs) { const sh = new Shape(W, 22); sh.rect(x0, 10, w, 11, 1); sh.rect(x0 - 1, 20, w + 2, 2, 2); sh.rect(x0 - 1, 9, w + 2, 2, 2);
      render(img, sh, { 1: box(Wd, 3, { hi: 1 }), 2: box(Wd, 4, { hi: 1 }) }); strap(img, x0 + 1, 13, 15); }
    if (n >= 2) for (const e of [0, 1]) { const sh = new Shape(W, 22); const xa = e ? W - 6 : 5, xb = e ? W - 15 : 14; sh.line(xa, 11, xb, 19, 1, 2); render(img, sh, { 1: box(Wd, 3, { hi: 0 }) }); img.px(e ? xa - 1 : xa + 1, 12, Rg[3]); img.px(e ? xb + 1 : xb - 1, 18, Rg[2]); }   // a brace, rope at both ends
    img.recolor((c) => { const i = Wd.indexOf(c); return i >= 0 ? Ea[Math.min(5, i + 1)] : c; }); return fin(img, OL); } });

  // 2. the cooper's: a plank laid across two staved barrels, hooped in iron, a bung in each
  kinds.push({ k: 'cooperage', h: 24, run(n) { const W = n * 16, img = new Img(W, 24);
    slab(img, n, WOOD_TOP.slice(0, 5), Wd, deckMark(5)); grain(img, W, 1, 4, 14, Wd);
    const barrel = (cx) => { const sh = new Shape(W, 24), w = 10; for (let j = 0; j < 17; j++) { const v = j / 16, b = Math.round(Math.sin(v * Math.PI) * 1.6), c = j === 3 || j === 13 ? 2 : 1; sh.rect(cx - w / 2 - b, 5 + j, w + b * 2, 1, c); }
      render(img, sh, { 1: cyl(Wd, 3), 2: cyl(I, 2) });
      for (let y = 6; y < 21; y++) { const x = cx - 2, c = img.get(x, y); if (Wd.includes(c)) img.px(x, y, Wd[Math.max(0, Wd.indexOf(c) - 1)]); }   // one stave seam
      for (let x = cx - 6; x < cx + 6; x++) { img.px(x, 5, Wd[x > cx + 1 ? 5 : 4]); }                    // the lit lip of the head
      if (img.a(cx + 1, 13)) { img.px(cx + 1, 12, E.bronze[5]); img.px(cx + 2, 12, E.bronze[4]); img.px(cx + 1, 13, I[1]); } };
    barrel(8); if (n > 1) barrel(W - 8);
    return fin(img, OL); } });

  // 3. a deck of crates: slatted lids, a stencilled bell, a rope-bound corner
  kinds.push({ k: 'crates', h: 21, run(n) { const W = n * 16, img = new Img(W, 21);
    for (let t = 0; t < n; t++) { const x0 = t * 16, kind = n === 1 ? 1 : (t === (n >> 1) ? 0 : t % 2 ? 2 : 1);
      for (let y = 0; y < 21; y++) for (let x = 0; x < 16; x++) { let v;
        if (y === 0) v = 5; else if (y === 1) v = 4; else if (y === 20) v = 0; else if (x === 0) v = 2; else if (x === 15) v = 4;
        else if (y < 4) v = 3; else if (y === 4) v = 0;                                       // the lid, then the gap under it
        else if (x < 3 || x > 12) v = x === 2 || x === 13 ? 1 : 2;                            // the corner posts
        else v = (y - 5) % 5 === 4 ? 0 : 2 + (hash(x >> 2, y, t + 3) < 0.12 ? -1 : 0);       // the slats
        if (y > 0 && y < 20 && x === 15) v = Math.max(v, 2) + 0;
        img.px(x0 + x, y, idx(Wd, v)); }
      for (const [x, y] of [[1, 2], [14, 2], [1, 17], [14, 17]]) img.px(x0 + x, y, I[4]);                 // nails
      if (kind === 2) { for (let y = 7; y < 18; y += 5) for (let x = 4; x < 12; x++) img.px(x0 + x, y, Wd[1]); }
      else if (kind) { for (let i = 0; i < 12; i++) { img.px(x0 + 2 + i, 6 + Math.round(i * 0.9), Wd[2]); img.px(x0 + 2 + i, 6 + Math.round(i * 0.9) + 1, Wd[5]); } }   // an X-brace
      else { const s = new Shape(16, 21); s.poly([[8, 8], [10, 10], [10, 14], [12, 17], [4, 17], [6, 14], [6, 10]], 1); s.rect(7, 7, 2, 2, 1);                // the bell stencilled in oxblood
        const c = new Img(16, 21); render(c, s, { 1: { R: E.carpet, b: 2, mode: 'flat' } }); for (let y = 0; y < 21; y++) for (let x = 0; x < 16; x++) if (c.a(x, y)) img.px(x0 + x, y, E.gold[x > 8 ? 4 : 3]); } }
    if (n > 1) { for (const [x, y0, y1] of [[W - 4, 4, 20]]) { for (let y = y0; y < y1; y++) { img.px(x, y, Rg[(y >> 1) % 2 ? 3 : 2]); img.px(x + 1, y, Rg[1]); } } }
    img.recolor((c) => { const i = Wd.indexOf(c); return i >= 0 ? E.carpet[Math.max(0, Math.min(5, i - 1 + (i > 3 ? 0 : 1)))] : c; }); return fin(img, OL); } });

  // 4. a flag the roots have taken: a rough-cut slab, cracked, the roots of the garden above wound under it
  kinds.push({ k: 'rootslab', h: 26, run(n) { const W = n * 16, img = new Img(W, 26), TOP = [7, 6, 4, 3, 3, 2];
    slab(img, n, TOP, Hh, (x, y) => (y === 3 && x % 16 > 3 && x % 16 < 12 && (x % 16) % 4 < 2 ? -1 : y === 2 && x % 16 === 11 ? -2 : 0));
    for (let x = 0; x < W; x++) { const d = Math.round(Math.sin(x * 0.7 + 1) + hash(x >> 1, 4, 2) * 1.5); for (let y = 6; y < 8 + Math.max(0, d); y++) img.px(x, y, idx(Hh, y === 6 ? 2 : 1)); }   // the rough underside
    const root = (x0, len, seed, flip) => { let x = x0, y = 6; const lo = Math.floor(x0 / 16) * 16 + 2, hi = lo + 10; for (let j = 0; j < len; j++) { y++; if (hash(j, seed, 5) < 0.4) x += flip ? -1 : 1; if (hash(j, seed, 9) < 0.2) x += flip ? 1 : -1; x = Math.max(lo, Math.min(hi, x));
      const w = j < len * 0.5 ? 3 : 2; for (let i = 0; i < w; i++) img.px(x + i, y, Wd[i === 0 ? 2 : i === w - 1 ? 4 : 3]);
      } img.px(x, y + 1, Wd[1]); img.px(x + 1, y + 1, Wd[2]); };
    for (let t = 0; t < n; t++) { const x0 = t * 16; root(x0 + 4, 14 + ((t * 5) % 3) * 3, t + 7, t % 2); if (t % 2 === 0 || n === 1) root(x0 + 11, 7 + ((t * 3) % 3) * 3, t + 21, 1); }
    for (let t = 0; t < n; t++) { img.px(t * 16 + 8, 1, Gr[3]); img.px(t * 16 + 9, 1, Gr[4]); img.px(t * 16 + 9, 2, Gr[3]); img.px(t * 16 + 2, 2, Gr[2]); }   // moss in the joint
    return fin(img, OL); } });

  // 5. a pallet on the hoist: planked, rope-slung at the corners, its chain going up
  kinds.push({ k: 'pallet', h: 14, chain: true, run(n) { const W = n * 16, img = new Img(W, 14), R = [5, 4, 3, 2];
    slab(img, n, R, Wd, deckMark(4)); grain(img, W, 1, 3, 15, Wd);
    for (let x = 0; x < W; x++) { img.px(x, 4, Wd[1]); }
    const sk = new Shape(W, 14); sk.rect(1, 5, W - 2, 3, 1); sk.rect(1, 5, 3, 6, 2); sk.rect(W - 4, 5, 3, 6, 2); render(img, sk, { 1: box(Wd, 3, { hi: 1 }), 2: box(Wd, 3, { hi: 1 }) });
    for (const x of [1, W - 4]) { img.px(x + 1, 11, Wd[1]); img.px(x + 2, 11, Wd[1]); }
    for (let x = 0; x < W; x++) if (img.a(x, 8)) img.px(x, 8, Wd[2]);
    for (const x of [3, W - 5]) { strap(img, x - 1, 0, 1, I[4], I[3]); img.px(x, 1, I[4]); img.px(x + 1, 1, I[2]); for (let y = 2; y < 8; y++) { img.px(x, y, Rg[(y >> 1) % 2 ? 4 : 3]); img.px(x + 1, y, Rg[1]); } img.px(x, 8, I[4]); img.px(x + 1, 8, I[2]); }   // a rope sling round the deck, an iron eye above
    return fin(img, OL); } });

  // 6. a hogshead laid on its side: crowned staves, iron hoops, the bung, chocks to hold it
  kinds.push({ k: 'hogshead', h: 22, run(n) { const W = n * 16, img = new Img(W, 22);
    for (let y = 0; y < 18; y++) { const v = y / 17, bl = Math.round((1 - Math.sin(Math.min(1, v * 1.15 + 0.02) * Math.PI / 2)) * 0), e = y === 0 ? 0 : 0;
      for (let x = e; x < W - e; x++) { const lx = x % 16, hoop = lx === 3 || lx === 4 || lx === 11 || lx === 12;
        let t; if (y === 0) t = 5; else if (y === 1) t = 4; else if (y > 14) t = 1 + (y === 17 ? -1 : 0); else t = y === 2 ? 3 : y < 6 ? 4 : y < 10 ? 3 : y < 13 ? 3 : 2;
        if (hoop) t = y === 0 ? 4 : lx === 3 || lx === 11 ? I[0] && 4 : 2; const R = hoop ? I : Wd;
        let tone = hoop ? (y === 0 ? 4 : y < 4 ? 3 : y < 9 ? 3 : y < 14 ? 2 : 1) : t;
        if (!hoop && y > 1 && y < 15 && (y === 5 || y === 9 || y === 12) && hash(x >> 2, y, 4) < 0.55) tone -= 1;      // the line between two staves, run along the cask
        img.px(x, y, idx(R, tone)); } }
    for (let x = 0; x < W; x++) img.px(x, 17, Wd[0]);
    img.px(W - 1, 0, 0); for (let y = 1; y < 17; y++) { img.px(W - 1, y, Wd[y < 12 ? 4 : 3]); img.px(0, y, Wd[1]); }
    for (let t = 0; t < n; t++) { const x = t * 16 + 8, cap = t === 0; img.px(x, 8, I[1]); img.px(x + 1, 8, I[3]); img.px(x, 9, E.bronze[3]); img.px(x + 1, 9, E.bronze[5]); img.px(x, 10, I[0]); if (t % 2) { img.px(x - 1, 8, Wd[2]); img.px(x - 1, 9, Wd[2]); } if (cap && n > 1) { /* its end */ } }
    for (const x0 of n === 1 ? [2] : [2, W - 12]) { const sh = new Shape(W, 22); sh.poly([[x0, 21], [x0 + 3, 17], [x0 + 9, 17], [x0 + 10, 21]], 1); render(img, sh, { 1: box(Wd, 3, { hi: 1 }) }); }   // the chocks it stands in
    return fin(img, OL); } });

  // 7. a scaffold plank on putlogs: the log ends poked out of the wall, lashed in rope
  kinds.push({ k: 'scaffold', h: 20, run(n) { const W = n * 16, img = new Img(W, 20), R = [5, 5, 4, 3, 2];
    slab(img, n, R, Wd, deckMark(5)); grain(img, W, 1, 4, 18, Wd);
    img.recolor((c) => { const i = Wd.indexOf(c); return i > 0 ? E.hall[Math.min(7, i + 1)] : c; });
    for (let x = 0; x < W; x++) img.px(x, 5, Hh[1]);
    const logs = n === 1 ? [8] : n === 2 ? [5, 27] : []; if (n >= 3) for (let x = 5; x < W - 3; x += 22) logs.push(x); if (n >= 3 && logs.length < 2) logs.push(W - 6);
    if (n >= 3) { logs.length = 0; for (let t = 0; t < n; t += 2) logs.push(t * 16 + 6); if (n % 2 === 0) logs.push(W - 6); else logs.push(W - 6); }
    for (const cx of logs) { const sh = new Shape(W, 20); sh.rect(cx - 3, 6, 7, 9, 1); render(img, sh, { 1: box(Wd, 3, { hi: 1 }) });
      for (const [dx, dy, v] of [[0, 0, 1], [1, 0, 1], [-1, 1, 2], [0, 1, 2], [1, -1, 0]]) img.px(cx + dx, 11 + dy, Wd[v]);                      // the rings of the log's cut end
      for (let i = -3; i <= 3; i++) img.px(cx + i, 7, Rg[i < 0 ? 2 : 4]); for (let i = -3; i <= 3; i++) if ((i + 4) % 2) img.px(cx + i, 8, Rg[1]); }       // the lashing, wound round
    for (const x of [2, W - 3]) img.px(x, 2, I[4]);
    return fin(img, OL); } });

  // 8. a shelf of brick, stepped out on corbels, a clay drain-spout at its middle
  kinds.push({ k: 'brickledge', h: 19, run(n) { const W = n * 16, img = new Img(W, 19);
    const row = (y, off, c) => { for (let x = 0; x < W; x++) { const j = (x + off) % 8 === 7; img.px(x, y, j ? idx(Ea, 1) : idx(Hh, c)); } };
    for (let x = 0; x < W; x++) { img.px(x, 0, Hh[7]); img.px(x, 1, Hh[5]); img.px(x, 2, Hh[4]); }
    for (let x = 0; x < W; x++) if (x % 16 === 7) { img.px(x, 1, Hh[3]); img.px(x, 2, Hh[2]); }
    [[3, 0, 3], [4, 0, 2]].forEach(([y, off, c]) => row(y, off, c));
    row(5, 4, 3); row(6, 4, 2); row(8, 0, 3); row(9, 0, 2); row(11, 4, 2); row(12, 4, 1);
    for (const y of [4, 7, 10]) for (let x = 0; x < W; x++) img.px(x, y, Ea[1]);
    // each lower course steps in from both ends: the corbel
    const inset = [0, 0, 0, 0, 0, 1, 1, 2, 3, 4, 5, 6, 8];
    for (let y = 3; y < 13; y++) { const k = inset[y] * (n === 1 ? 0.6 : 1); for (let x = 0; x < Math.round(k) && x < W / 2; x++) { img.px(x, y, 0); img.px(W - 1 - x, y, 0); } }
    for (let y = 3; y < 13; y++) { for (let x = 0; x < W; x++) if (img.a(x, y) && (x === W - 1 || !img.a(x + 1, y))) img.px(x, y, idx(Hh, 4)); }
    for (let y = 3; y < 13; y++) for (let x = 0; x < W; x++) if (img.a(x, y) && !img.a(x - 1, y) && x > 0) img.px(x, y, idx(Ea, 2));
    for (const cx of n === 1 ? [8] : [W / 2]) { const sh = new Shape(W, 19); sh.rect(cx - 3, 8, 6, 5, 1); sh.rect(cx - 2, 13, 4, 4, 2); sh.rect(cx - 1, 17, 2, 2, 3);
      render(img, sh, { 1: { R: Bz, b: 3, mode: 'cylH', side: 0 }, 2: { R: Bz, b: 2, mode: 'cyl' }, 3: { R: I, b: 1, mode: 'flat' } }); img.px(cx, 9, Ea[0]); img.px(cx, 10, Ea[0]); for (let y = 11; y < 14; y++) img.px(cx - 1, y, Ea[1]);
      img.px(cx, 18, Gl[2]); }
    for (const x of n === 1 ? [] : [3, W - 4]) { img.px(x, 6, Gr[3]); img.px(x + 1, 7, Gr[2]); }
    return fin(img, OL); } });

  // 9. a wine rack: bottle bases in a lattice of oak, a plank across its top
  kinds.push({ k: 'winerack', h: 25, run(n) { const W = n * 16, img = new Img(W, 25);
    slab(img, n, [5, 4, 4, 3, 2], Wd, deckMark(5)); grain(img, W, 1, 4, 21, Wd);
    for (let y = 5; y < 25; y++) for (let x = 0; x < W; x++) { const lx = x % 16, edge = x === 0 || x === W - 1; let c = Wd[edge ? (x === 0 ? 1 : 3) : 0]; if (y === 5) c = Wd[1]; img.px(x, y, c); }
    const cell = (cx, cy) => { for (let y = cy - 3; y <= cy + 3; y++) for (let x = cx - 3; x <= cx + 3; x++) { const d = Math.hypot(x - cx, y - cy); if (d > 3.2) continue;
        const ang = Math.atan2(cy - y, x - cx), lit = ang > 0.2 && ang < 2.1 ? 1 : 0, rim = d > 2.1; img.px(x, y, rim ? (lit ? Gl[3] : Gl[1]) : d < 1.3 ? (lit ? Gr[2] : Gl[2]) : Gl[2] + 0 ? Gl[2] : Gl[1]); }
      img.px(cx - 1, cy - 1, E.glass[3]); img.px(cx, cy - 2, E.glass[4]); };
    // two rows of cells per tile, the lattice of laths between them, offset on the second row
    for (let t = 0; t < n; t++) for (const [dx, y] of [[4, 10], [12, 10], [0, 18], [8, 18]]) { const cx = t * 16 + dx; if (cx > 1 && cx < W - 2) { if ((t + dx + y) % 7 === 3) { for (let j = -2; j <= 2; j++) for (let i = -2; i <= 2; i++) img.px(cx + i, y + j, Wd[0]); } else cell(cx, y); } }
    for (const y of [6, 14, 22, 23]) for (let x = 1; x < W - 1; x++) img.px(x, y, Wd[y === 14 ? 2 : y === 6 ? 4 : 3]);
    for (let x = 0; x < W; x++) { img.px(x, 23, Wd[1]); img.px(x, 24, Wd[0]); }
    for (let y = 5; y < 25; y++) { img.px(0, y, Wd[2]); img.px(1, y, Wd[3]); img.px(W - 2, y, Wd[4]); img.px(W - 1, y, Wd[3]); }
    if (n >= 3) for (let y = 7; y < 14; y++) img.px(W / 2, y, Wd[4]);
    return fin(img, OL); } });

  // 10. sacks laid in two courses under a board: fat bellies, a seam, a tied corner, flour on the shoulder
  kinds.push({ k: 'sackbank', h: 25, run(n) { const W = n * 16, img = new Img(W, 25), SK = [E.bronze[0], E.bronze[1], E.bronze[2], E.bronze[3], E.bronze[4]];
    slab(img, n, [5, 4, 3, 2], Wd, deckMark(4)); grain(img, W, 1, 3, 23, Wd);
    for (let t = 0; t < n; t++) { const x0 = t * 16;
      for (const [y0, off, seed] of [[5, 0, t + 1], [15, 1, t + 6]]) { const sh = new Shape(W, 25), x = x0 + off;
        sh.poly([[x + 1, y0 + 4], [x + 3, y0 + 1], [x + 12, y0], [x + 14, y0 + 3], [x + 15, y0 + 7], [x + 13, y0 + 9], [x + 2, y0 + 9], [x, y0 + 7]], 1);
        render(img, sh, { 1: { R: SK, b: 2, mode: 'cylH', side: 0, tone: (px, py) => ((px - x) === 7 && py > y0 + 1 ? -1 : 0) } });
        for (let i = 3; i < 12; i++) img.px(x + i, y0 + 1, SK[4]);                                          // the lit shoulder
        if ((t + seed) % 2) { img.px(x + 14, y0 + 2, SK[4]); img.px(x + 15, y0 + 1, SK[3]); img.px(x + 15, y0 + 2, SK[1]); }   // the tied corner
        else { img.px(x + 1, y0 + 3, SK[3]); img.px(x, y0 + 2, SK[2]); img.px(x, y0 + 3, SK[1]); }
        for (let i = 4; i < 12; i += 3) img.px(x + i, y0 + 5, SK[1]); } }
    return fin(img, OL); } });
  return kinds;
}
