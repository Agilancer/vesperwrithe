// Armoury ledges, part C: shot, kegs, marble, stone, the quintain, spear and ladder work.
import { Shape, render, block, slab, box, cyl, mk, topLine, fillR, vline, idx, hash, E, Z, HP, bellG, sphere } from './_plats_kit.mjs';
const I = E.iron, Wd = E.wood, St = HP.steel, Bz = E.bronze, Gd = E.gold, Cp = E.carpet, Hl = Z.helm, Mb = E.marble, Ha = E.hall, Lt = HP.leather, Gb = Z.gambeson;
const dim = (img, x, y, R, d = 1) => { const c = img.get(x, y); const i = R.indexOf(c); if (i >= 0) img.px(x, y, R[Math.max(0, i - d)]); };

const lugs = (img, W, y1) => { for (const x of [3, W - 5]) { for (let y = 1; y < y1; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[2]); } img.px(x, 1, I[5]); img.px(x + 1, 1, I[4]); } };
const r1 = (x0, W) => x0 + 16 < W;
export function partC() {
  const kinds = [];
  // 17. a board on a stack of round shot: three courses of balls laid in bond, continuous along the run, over an oak sill
  kinds.push(mk('shotpile', 'Board on cannon-ball stack', 25, I[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 4, 3, 2], Wd, (x, y) => (y === 1 && x % 16 === 3 ? -3 : y === 1 && x % 16 === 11 ? -3 : 0));
    for (let y = 2; y < 4; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 4) < 0.14) dim(img, x, y, Wd);
    for (let x = 0; x < W; x++) { img.px(x, 20, Wd[3]); img.px(x, 21, Wd[2]); img.px(x, 22, Wd[1]); img.px(x, 23, Wd[1]); img.px(x, 24, Wd[0]); }
    T((x0) => { for (const [cx, cy] of [[4, 8.5], [12, 8.5], [8, 15.5], [16, 15.5]]) { const X = x0 + cx; if (X + 3.5 > W || X - 3.5 < 0) continue; sphere(img, X, cy, 3.5, I, 3); } });
    for (const x of [1, W - 3]) for (let y = 20; y < 24; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[5]); }
  }));

  // 18. a row of upended kegs of powder under a board: oak staves, iron hoops, a bell burnt into each head, all on an oak sill
  kinds.push(mk('kegrow', 'Board on oak powder-kegs', 24, Wd[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 3, 2], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 0 && x ? -2 : y === 1 && (x % 16 === 4 || x % 16 === 11) ? -3 : 0));
    for (let y = 1; y < 4; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 6) < 0.14) dim(img, x, y, Wd);
    for (let x = 0; x < W; x++) { img.px(x, 5, Wd[0]); img.px(x, 21, Wd[3]); img.px(x, 22, Wd[2]); img.px(x, 23, Wd[0]); }
    T((x0) => { const sh = new Shape(W, 24); for (let j = 0; j < 16; j++) { const hw = 5 + Math.sin((j / 15) * Math.PI) * 1.4; const L = Math.round(x0 + 8 - hw), R = Math.round(x0 + 8 + hw); for (let x = L; x < R; x++) sh.set(x, 5 + j, j === 1 || j === 2 || j === 13 || j === 14 || j === 7 || j === 8 ? 2 : 1); }
      render(img, sh, { 1: cyl(Wd, 3, { hi: 0, lo: 1 }), 2: cyl(I, 3, { hi: 1, lo: 1 }) });
      bellG(img, x0 + 8, 9, Wd, 0); });
    lugs(img, W, 8);
  }, { chain: true }));

  // 19. a cracked marble dais with a gold inlay, its plinth stepped in at the ends
  kinds.push(mk('dais', 'Cracked marble dais', 22, Mb[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 5, 6, 4, 3], Mb, (x, y) => (y >= 1 && y < 5 && x % 16 === 8 ? -2 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 6, Mb[2]); img.px(x, 7, Mb[1]); img.px(x, 9, Mb[1]); img.px(x, 10, Mb[6]); }
    for (let x = 1; x < W - 1; x++) { img.px(x, 3, Gd[x % 16 === 8 ? 2 : 3]); }
    
    for (let y = 8; y < 21; y++) for (let x = 0; x < W; x++) { const inset = y < 12 ? 1 : 3; if (x < inset || x >= W - inset) continue; const lx = x % 16; let t = y === 9 ? 1 : y === 10 ? 6 : y < 11 ? 4 : y < 12 ? 2 : 4; if (y >= 12) t = (lx > 2 && lx < 13 && y > 12 && y < 19) ? (lx === 3 || y === 13 ? 3 : lx === 12 || y === 18 ? 5 : 4) : 4; if (y === 20) t = 2; if (x === inset) t -= 1; if (x === W - 1 - inset) t += 1; img.px(x, y, Mb[t]); }
    T((x0, role) => { if (role === 'c' || role === 's') { for (let y = 10; y < 19; y++) for (let x = 3; x < 13; x++) img.px(x0 + x, y, Mb[y < 12 ? 3 : 4]); bellG(img, x0 + 8, 10, Gd, 3); return; } for (const [dx, dy, c] of [[4, 8, 1], [5, 9, 1], [5, 10, 1], [6, 11, 1], [6, 12, 1], [7, 13, 1], [7, 14, 1], [8, 15, 1], [8, 16, 1], [9, 17, 1]]) if (dy < 11 || (dx > 4 && x0 >= 0)) img.px(x0 + dx, dy, Mb[c + (dy % 2 ? 0 : 1)]); });
    for (let y = 5; y < 8; y++) { img.px(0, y, Mb[3]); img.px(W - 1, y, Mb[5]); }
  }));

  // 20. a horse-trough hewn from an oak log: iron bands and tie-rings, a round-bellied body, chocks under it
  kinds.push(mk('trough', 'Hewn oak horse-trough', 22, Wd[0], (img, n, W, T) => {
    for (let y = 0; y < 15; y++) for (let x = 0; x < W; x++) { const v = y / 14, ink = y < 3, t = y === 0 ? 5 : y === 1 ? 4 : y === 2 ? 2 : y < 6 ? 4 : y < 9 ? 3 : y < 12 ? 2 : 1; img.px(x, y, idx(Wd, t - (x === 0 && y > 0 ? 1 : 0) + (x === W - 1 && y > 0 && y < 12 ? 1 : 0))); }
    for (let y = 3; y < 13; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 21) < 0.13) dim(img, x, y, Wd);
    for (let x = 0; x < W; x++) { const d = Math.min(x, W - 1 - x); if (d < 2) { img.px(x, 14, 0); img.px(x, 13, d === 0 ? 0 : img.get(x, 13)); } }
    T((x0) => { for (const dx of [3, 11]) for (let y = 3; y < 14; y++) { img.px(x0 + dx, y, I[y < 5 ? 5 : 3]); img.px(x0 + dx + 1, y, I[y < 5 ? 4 : 2]); } for (const dx of [3, 11]) { img.px(x0 + dx, 5, I[5]); img.px(x0 + dx, 11, I[5]); } });
    for (const cx of n === 1 ? [8] : [8]) { /* the ring is set per end below */ }
    for (const cx of n === 1 ? [8] : [8, W - 8]) { const sh = new Shape(W, 22); sh.ring(cx, 8, 1.2, 2.6, 1); render(img, sh, { 1: { R: Bz, b: 4, mode: 'cyl', hi: 1 } }); }
    T((x0) => { for (const dx of [2, 10]) for (let y = 15; y < 21; y++) for (let i = 0; i < 4; i++) { if (i > 3 - Math.floor((y - 15) / 3) - 0 && false) continue; img.px(x0 + dx + i, y, idx(Wd, y === 15 ? 4 : i === 0 ? 2 : i === 3 ? 4 : 3)); } });
    for (let x = 0; x < W; x++) img.px(x, 21, Wd[0]);
  }));

  // 21. the arm of a quintain: oak arm on an iron pivot, the ringed target at one end, a sand-bag at the other
  kinds.push(mk('quintain', 'Quintain arm', 30, E.deep[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 2, 1], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 8 ? -2 : 0));
    for (let y = 1; y < 4; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 7) < 0.14) dim(img, x, y, Wd);
    T((x0) => { for (const dx of [3, 12]) for (let y = 0; y < 5; y++) { img.px(x0 + dx, y, I[y === 0 ? 5 : 3]); img.px(x0 + dx + 1, y, I[y === 0 ? 5 : 4]); } });
    T((x0, role) => {
      if (role === 'w' || (role === 's' && false)) { const cx = x0 + 8, cy = 15; for (let j = 5; j < 8; j++) { img.px(cx, j, I[j % 2 ? 3 : 4]); img.px(cx + 1, j, I[2]); }
        for (let y = 8; y < 23; y++) for (let x = cx - 7; x < cx + 7; x++) { const u = (x + 0.5 - cx) / 7, v = (y + 0.5 - 15.5) / 7.5, d = Math.hypot(u, v); if (d > 1) continue; const l = u * 0.5 - v * 0.6;
          const R = d < 0.22 ? I : d < 0.5 ? Cp : d < 0.75 ? Gd : Wd, b = d < 0.22 ? 4 : d < 0.5 ? 3 : d < 0.75 ? 3 : 3; img.px(x, y, idx(R, b + (l > 0.45 ? 1 : l < -0.45 ? -1 : 0) + (d > 0.93 ? -1 : 0))); } }
      else if (role === 'e') { const cx = x0 + 8; for (let y = 5; y < 8; y++) { img.px(cx, y, Gb[2]); img.px(cx + 1, y, Gb[1]); }
        const sh = new Shape(W, 30); sh.poly([[cx - 2, 8], [cx + 3, 8], [cx + 5, 12], [cx + 6, 17], [cx + 5, 22], [cx + 3, 25], [cx - 3, 25], [cx - 5, 22], [cx - 6, 17], [cx - 5, 12]], 1);
        render(img, sh, { 1: { R: Lt, b: 3, mode: 'cyl', hi: 1, lo: 0 } }); for (let x = cx - 3; x < cx + 3; x++) { img.px(x, 8, idx(Gb, x > cx ? 3 : 2)); img.px(x, 9, Gb[1]); } for (let y = 12; y < 24; y += 3) img.px(cx - 1 + (y % 2), y, Lt[2]); }
      else if (role === 'c' || role === 's') { const sh = new Shape(W, 30); sh.rect(x0 + 5, 1, 6, 29, 1); render(img, sh, { 1: cyl(Wd, 4, { hi: 0, lo: 0 }) });
        for (const y of [2, 3, 4, 10, 11]) for (let x = 4; x < 12; x++) img.px(x0 + x, y, I[y === 2 || y === 10 ? 5 : x > 8 ? 4 : x < 6 ? 2 : 3]); for (let y = 13; y < 29; y += 5) img.px(x0 + 7, y, Wd[2]); } });
  }));

  // 22. a spear rack: an iron-capped oak rail with spears clipped to its face, heads up, shafts hanging, blunt iron ferrules at the foot
  kinds.push(mk('spearfence', 'Spear rack rail', 25, I[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2], I, () => 0);
    for (let y = 4; y < 13; y++) for (let x = 0; x < W; x++) img.px(x, y, Wd[y === 4 ? 3 : y > 10 ? 1 : 2 - (x % 7 === 3 ? 1 : 0)]);
    for (let x = 0; x < W; x++) { img.px(x, 13, I[3]); img.px(x, 14, I[1]); }
    T((x0) => { for (const bx of [3, 11]) { const x = x0 + bx;
      [[0, 1], [0, 2], [0, 3], [0, 3], [0, 3], [0, 2]].forEach(([o, w], j) => { for (let i = 0; i < w; i++) img.px(x + o + i - (w > 2 ? 1 : 0), 5 + j, idx(St, i === 0 ? 2 : i === w - 1 ? 4 : 3)); });
      img.px(x - 1, 11, I[4]); img.px(x, 11, I[5]); img.px(x + 1, 11, I[3]);
      for (let y = 12; y < 23; y++) { img.px(x, y, Wd[y % 7 === 0 ? 3 : 4]); img.px(x + 1, y, Wd[y % 7 === 0 ? 2 : 3]); }
      for (let i = 0; i < 3; i++) { img.px(x - 1 + i, 15, I[i === 2 ? 4 : 3]); } img.px(x, 22, I[3]); img.px(x + 1, 22, I[4]); img.px(x, 23, I[2]); img.px(x + 1, 23, I[3]); } });
  }));

  // 23. a stack of spears criss-crossed under a lashed board, their steel heads at the foot
  kinds.push(mk('spearstack', 'Stacked-spears bridge', 21, Wd[0], (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 3, 2], Wd, (x, y) => (y >= 2 && y < 4 && x % 16 === 7 ? -2 : y === 1 && (x % 16 === 3 || x % 16 === 12) ? -3 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 5, Wd[1]); img.px(x, 6, Wd[0]); }
    T((x0) => { const sh = new Shape(W, 21), sh2 = new Shape(W, 21); sh.line(x0 + 2, 7, x0 + 12, 16, 1, 2); sh2.line(x0 + 12, 7, x0 + 2, 16, 1, 2);
      render(img, sh, { 1: { R: Wd, b: 3, mode: 'box', hi: 1 } }); render(img, sh2, { 1: { R: Wd, b: 4, mode: 'box', hi: 1 } });
      for (const [dx, dy, t] of [[12, 15, 2], [13, 15, 3], [12, 16, 2], [13, 16, 3], [14, 16, 3], [13, 17, 2], [14, 17, 3], [14, 18, 2], [14, 19, 3]]) { img.px(x0 + dx, dy, St[t]); img.px(x0 + 15 - dx, dy, St[t - 1]); }
      for (let j = 10; j < 14; j++) for (let i = 6; i < 10; i++) img.px(x0 + i, j, Z.ragB[j % 2 ? 3 : 2]); });
  }));

  // 24. a beam hung with horseshoes: iron crescents on oak pegs, two to a tile, the lucky way up
  kinds.push(mk('horseshoes', 'Beam of horseshoes', 17, Wd[0], (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 3, 2, 1], Wd, (x, y) => (y === 1 && x % 16 === 7 ? -3 : 0));
    for (let y = 1; y < 5; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 24) < 0.13 && x % 16 !== 7) dim(img, x, y, Wd);
    T((x0) => { for (const cx of [4, 12]) { const sh = new Shape(W, 17); sh.ring(x0 + cx, 10, 1.8, 3.5, 1, -Math.PI, 0); sh.rect(x0 + cx - 3, 10, 2, 4, 1); sh.rect(x0 + cx + 1, 10, 2, 4, 1);
      render(img, sh, { 1: { R: I, b: 4, mode: 'cyl', hi: 1, lo: 0 } }); img.px(x0 + cx, 5, I[5]); img.px(x0 + cx, 6, I[3]); img.px(x0 + cx, 7, I[4]); for (const dx of [-3, 2]) img.px(x0 + cx + dx, 12, I[1]); } });
  }));
  return kinds;
}
