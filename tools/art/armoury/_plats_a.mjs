// Armoury ledges, part A: the ones that hang on chains (grate, ingots, drawbridge, portcullis, windlass, bell-frame, banner pole, mail rail).
import { Shape, render, block, slab, box, cyl, mk, fillR, vline, idx, hash, E, Z, HP, bellG, outline } from './_plats_kit.mjs';
const I = E.iron, Wd = E.wood, St = HP.steel, Bz = E.bronze, Gd = E.gold, Cp = E.carpet, Hl = Z.helm, Rg = Z.ragB, OLi = E.deep[0];

export function partA() {
  const kinds = [];
  // 1. a hung iron grate: a diagonal lattice of flat bars in a riveted frame, eye lugs for the chains
  kinds.push(mk('trellis', 'Hung lattice grate', 10, I[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3], I); fillR(img, 0, W, 8, [3, 2], I);
    for (let y = 3; y < 8; y++) for (let x = 0; x < W; x++) { const a = (x + y) % 8, b = (x - y + 64) % 8; if (a < 2 || b < 2) img.px(x, y, idx(I, a < 2 && b < 2 ? 5 : a < 2 ? 4 : 3)); }
    for (let y = 3; y < 8; y++) { img.px(0, y, I[2]); img.px(1, y, I[3]); img.px(W - 2, y, I[4]); img.px(W - 1, y, I[3]); }
    for (const x of [2, W - 5]) { img.px(x, 1, I[5]); img.px(x + 1, 1, I[5]); img.px(x, 2, I[2]); img.px(x + 1, 2, I[2]); }   // the eyes the chains are made fast in
    T((x0) => { img.px(x0 + 7, 0, I[3]); img.px(x0 + 7, 1, I[2]); });                                                 // a rivet-seam each tile
  }, { chain: true }));

  // 2. a cargo pallet of ingots: steel, bronze and iron bars in running bond on an oak pallet, a rope round it
  kinds.push(mk('ingots', 'Pallet of ingots', 18, I[0], (img, n, W, T) => {
    const course = (y0, R, b, off, lit) => { for (let y = 0; y < 4; y++) for (let x = 0; x < W; x++) { const lx = (x + off) % 8; let t = y === 0 ? b + lit : y === 3 ? b - 2 : b; if (lx === 7) t -= 2; else if (lx === 6 && y > 0) t -= 0; else if (lx === 0 && y > 0) t += 1; img.px(x, y0 + y, idx(R, t)); } };
    course(0, St, 1, 0, 2); course(4, Bz, 4, 4, 1); course(8, I, 3, 0, 1);
    for (let x = 0; x < W; x++) { img.px(x, 12, Wd[2]); img.px(x, 13, Wd[3]); img.px(x, 14, Wd[1]); }
    T((x0) => { for (const dx of [1, 6, 11]) for (let y = 15; y < 18; y++) for (let i = 0; i < 4; i++) img.px(x0 + dx + i, y, idx(Wd, y === 15 ? 4 : 3 - (i === 0 ? 1 : 0) + (i === 3 ? 1 : 0))); });
    T((x0) => { img.px(x0 + 3, 13, I[4]); img.px(x0 + 12, 13, I[4]); });
    for (const x of [4, W - 6]) for (let y = 1; y < 14; y++) { img.px(x, y, Z.ragB[(y >> 1) % 2 ? 3 : 2]); img.px(x + 1, y, Z.ragB[1]); }   // the rope sling
  }, { chain: true }));

  // 3. a drawbridge leaf: oak planks laid lengthwise, a chain along its lower edge, iron cheek-plates at the ends
  kinds.push(mk('drawleaf', 'Drawbridge leaf', 12, Wd[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 3, 2, 2, 1], Wd, (x, y) => (y === 3 && x % 16 > 3 && x % 16 < 12 ? -1 : 0));
    for (let y = 1; y < 8; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 33) < 0.1) img.px(x, y, idx(Wd, Wd.indexOf(img.get(x, y)) - 1));
    T((x0) => { for (const dx of [3, 12]) { img.px(x0 + dx, 1, I[4]); img.px(x0 + dx, 5, I[3]); } });
    for (let x = 0; x < W; x++) { const l = x % 4; img.px(x, 8, idx(I, l < 3 ? 4 : 2)); img.px(x, 9, idx(I, l === 0 || l === 3 ? 3 : 1)); img.px(x, 10, idx(I, l < 3 ? 2 : 1)); }
    for (const x0 of [0, W - 3]) for (let y = 0; y < 11; y++) for (let i = 0; i < 3; i++) img.px(x0 + i, y, idx(I, y === 0 ? 5 : i === 2 ? 4 : i === 0 ? 2 : 3));
    for (const [x, y] of [[1, 3], [1, 7], [W - 2, 3], [W - 2, 7]]) img.px(x, y, I[5]);
    for (const x of [2, W - 5]) { img.px(x, 11, I[3]); img.px(x + 1, 11, I[3]); }
  }, { chain: true }));

  // 4. a portcullis let half down: a baulk of oak, iron bars with cross-rails, the spikes at their feet
  kinds.push(mk('portcullis', 'Half-lowered portcullis', 30, I[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2, 1], Wd, (x, y) => (y === 2 && x % 16 === 7 ? -2 : 0));
    T((x0) => { for (const dx of [3, 12]) { img.px(x0 + dx, 1, I[4]); img.px(x0 + dx, 4, I[2]); } });
    fillR(img, 0, W, 6, [4, 3], I);
    T((x0, role) => { for (const bx of [1, 9]) { const x = x0 + bx;
      for (let y = 6; y < 26; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[5]); }
      img.px(x, 26, I[2]); img.px(x + 1, 26, I[4]); img.px(x + 1, 27, I[4]); img.px(x, 27, I[1]); img.px(x + 1, 28, I[5]); img.px(x + 1, 29, I[3]); img.px(x, 28, I[1]); }
      for (const y of [11, 19]) for (let i = 0; i < 16; i++) { img.px(x0 + i, y, I[4]); img.px(x0 + i, y + 1, I[2]); }
      for (const bx of [1, 9]) for (const y of [11, 19]) img.px(x0 + bx + 1, y, I[5]); });
  }, { chain: true }));

  // 5. a hoist: the oak crossbeam with a windlass drum wound in rope under it, a hook let down at the middle
  kinds.push(mk('windlass', 'Hoist windlass beam', 24, Wd[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 3, 2, 1], Wd, (x, y) => (y >= 1 && y < 6 && x % 16 === 8 ? -1 : y === 1 && x % 16 === 3 ? -2 : 0));
    for (let y = 1; y < 5; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 5) < 0.12) img.px(x, y, idx(Wd, Wd.indexOf(img.get(x, y)) - 1));
    for (let y = 7; y < 15; y++) for (let x = 0; x < W; x++) { const v = (y - 7) / 7, ring = (x % 3 === 2), t = v < 0.2 ? 3 : v < 0.45 ? 3 : v < 0.7 ? 2 : 1; img.px(x, y, idx(Z.gambeson, t + (ring ? -1 : 0) + (v < 0.2 ? 0 : 0))); }
    for (const x0 of [0, W - 3]) for (let y = 6; y < 16; y++) for (let i = 0; i < 3; i++) img.px(x0 + i, y, idx(I, y === 6 ? 5 : i === 2 ? 4 : i === 0 ? 2 : 3));
    img.px(W - 1, 4, I[5]); img.px(0, 10, I[2]);
    T((x0, role) => { if (role === 'c' || role === 's') { const x = x0 + 8; for (let y = 15; y < 19; y++) { img.px(x, y, Z.gambeson[2]); img.px(x + 1, y, Z.gambeson[1]); }
      for (const [dx, dy, t] of [[-1, 19, 3], [0, 19, 4], [1, 19, 3], [-2, 20, 3], [2, 20, 2], [-2, 21, 3], [2, 21, 2], [-1, 22, 2], [0, 22, 3], [1, 22, 1], [0, 23, 4]]) img.px(x + dx, dy, idx(I, t)); } });
  }, { chain: true }));

  // 6. a bronze bell-frame: a cast beam, a bell hung from a yoke under it in every tile
  kinds.push(mk('bellframe', 'Bronze bell-frame', 30, Bz[0], (img, n, W, T) => {
    slab(img, n, [6, 5, 5, 4, 3, 2], Bz, (x, y) => (y === 2 && x % 16 === 8 ? -1 : y === 1 && x % 16 === 1 ? -2 : 0));
    for (const x of [2, W - 4]) { img.px(x, 2, Bz[1]); img.px(x + 1, 2, Bz[1]); }
    T((x0) => { const sh = new Shape(W, 30);
      sh.rect(x0 + 6, 6, 4, 2, 1); sh.rect(x0 + 5, 8, 6, 2, 2);
      sh.poly([[x0 + 5, 10], [x0 + 11, 10], [x0 + 12, 15], [x0 + 13, 20], [x0 + 14, 24], [x0 + 15, 26], [x0 + 1, 26], [x0 + 2, 24], [x0 + 3, 20], [x0 + 4, 15]], 3);
      sh.rect(x0 + 1, 25, 14, 2, 4);
      render(img, sh, { 1: box(Bz, 4, { hi: 1 }), 2: box(Bz, 3, { hi: 1 }), 3: cyl(Bz, 4, { hi: 1 }), 4: cyl(Gd, 3, { hi: 1 }) });
      img.px(x0 + 8, 5, I[3]); img.px(x0 + 8, 6, I[4]); img.px(x0 + 8, 4, Bz[2]); img.px(x0 + 7, 4, Bz[2]);
      for (const [dx, dy] of [[6, 14], [6, 15], [10, 17], [7, 22], [9, 22]]) img.px(x0 + dx, dy, Bz[2]);                // the cast bands
      for (let i = 3; i < 13; i++) { img.px(x0 + i, 20, Bz[i > 9 ? 5 : 3]); }
      for (let i = 4; i < 12; i++) img.px(x0 + i, 27, Bz[1]);
      img.px(x0 + 8, 28, I[3]); img.px(x0 + 7, 28, I[2]); img.px(x0 + 8, 29, I[4]); img.px(x0 + 9, 28, I[2]); });
  }, { chain: true }));

  // 7. a banner pole: a gilt-capped staff, the garrison's oxblood banner under it in each tile, the bell upon it
  kinds.push(mk('bannerpole', 'Banner pole', 30, Cp[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3, 2], Wd);
    for (let x = 0; x < W; x++) if (x % 16 === 4 || x % 16 === 11) img.px(x, 2, Wd[2]);
    for (const x0 of [0, W - 3]) for (let y = 0; y < 5; y++) for (let i = 0; i < 3; i++) img.px(x0 + i, y, idx(Gd, y === 0 ? 4 : y > 2 ? 2 : 3 + (i === 2 ? 1 : i === 0 ? -1 : 0)));
    T((x0) => {
      for (const dx of [3, 12]) { img.px(x0 + dx, 4, Z.ragB[3]); img.px(x0 + dx, 5, Z.ragB[2]); }                       // the tabs it hangs by
      const sh = new Shape(W, 30);
      sh.poly([[x0 + 2, 5], [x0 + 14, 5], [x0 + 14, 26], [x0 + 8, 21], [x0 + 2, 26]], 1);
      render(img, sh, { 1: { R: Cp, b: 3, mode: 'cyl', hi: 0, lo: 0, tone: (x, y, lx, w) => (lx > 0 && lx < 3 && (y % 7 > 2) ? 0 : 0) } });
      for (let y = 6; y < 26; y++) { img.px(x0 + 7, y, idx(Cp, 2)); img.px(x0 + 8, y, idx(Cp, y > 20 ? 2 : 2)); }       // a fold down the middle
      for (let y = 6; y < 22; y++) img.px(x0 + 2, y, Cp[2]);
      for (let y = 6; y < 22; y++) { img.px(x0 + 13, y, Cp[4]); }
      for (let x = 3; x < 14; x++) { img.px(x0 + x, 6, Gd[x > 8 ? 4 : 3]); } for (let y = 7; y < 21; y++) { img.px(x0 + 3, y, Gd[2]); img.px(x0 + 13, y, Gd[3]); }
      img.px(x0 + 4, 23, Gd[2]); img.px(x0 + 5, 24, Gd[2]); img.px(x0 + 11, 23, Gd[3]); img.px(x0 + 10, 24, Gd[3]); img.px(x0 + 3, 21, Gd[2]); img.px(x0 + 12, 21, Gd[3]);
      bellG(img, x0 + 8, 9, Gd, 3); });
  }, { chain: true }));

  // 8. a mail rail: a steel bar, hauberks hung from wooden shoulders, ring by ring
  kinds.push(mk('mailrail', 'Rail of hung mail', 24, Hl[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3, 2], Hl);
    for (const x of [2, W - 4]) { img.px(x, 1, Hl[5]); img.px(x + 1, 1, Hl[4]); }
    T((x0) => { const sh = new Shape(W, 24);
      sh.rect(x0 + 5, 4, 6, 2, 3); sh.rect(x0 + 1, 6, 14, 5, 1); sh.rect(x0 + 3, 11, 10, 11, 1); sh.rect(x0 + 6, 6, 4, 1, 2);
      render(img, sh, { 1: { R: Hl, b: 3, mode: 'flat', tone: (x, y, lx, w) => (((x + y) % 2 ? 0 : -1) + (x - x0 > 10 ? 1 : x - x0 < 4 ? -1 : 0)) }, 2: { R: Hl, b: 1, mode: 'flat' }, 3: box(Wd, 3, { hi: 1 }) });
      for (let i = 3; i < 13; i += 2) { img.px(x0 + i, 22, Hl[2]); }
      for (let x = 3; x < 13; x++) img.px(x0 + x, 21, (x % 2) ? Hl[2] : Hl[1]);
      for (const y of [8, 9, 10]) { img.px(x0 + 1, y, Hl[1]); img.px(x0 + 14, y, Hl[4]); } });
  }, { chain: true }));
  return kinds;
}
