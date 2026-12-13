// Armoury ledges, part C: shot, kegs, marble, stone, the quintain, spear and ladder work.
import { Shape, render, block, slab, box, cyl, mk, fillR, vline, idx, hash, E, Z, HP, bellG, sphere } from './_plats_kit.mjs';
const I = E.iron, Wd = E.wood, St = HP.steel, Bz = E.bronze, Gd = E.gold, Cp = E.carpet, Hl = Z.helm, Mb = E.marble, Ha = E.hall, Lt = HP.leather, Gb = Z.gambeson;
const dim = (img, x, y, R, d = 1) => { const c = img.get(x, y); const i = R.indexOf(c); if (i >= 0) img.px(x, y, R[Math.max(0, i - d)]); };

export function partC() {
  const kinds = [];
  // 17. a board on a pyramid of round shot: four, three and two balls over an oak sill
  kinds.push(mk('shotpile', 'Board on cannon-ball pyramid', 22, I[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 2, 1], Wd, (x, y) => (y >= 1 && y < 3 && x % 16 === 7 ? -2 : y === 1 && (x % 16 === 3 || x % 16 === 12) ? -3 : 0));
    for (let y = 1; y < 3; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 4) < 0.14 && x % 16 !== 7) dim(img, x, y, Wd);
    for (let x = 0; x < W; x++) { img.px(x, 17, Wd[3]); img.px(x, 18, Wd[2]); img.px(x, 19, Wd[1]); img.px(x, 20, Wd[1]); img.px(x, 21, Wd[0]); }
    T((x0) => { for (let r = 0; r < 3; r++) { const cnt = 2 + r, y = 5 + r * 4 - (r ? 0 : 0); for (let k = 0; k < cnt; k++) { const cx = x0 + 8 + (k - (cnt - 1) / 2) * 4; sphere(img, cx, y + 6 - 0.0 + (r === 0 ? 0 : 0) - 2 * 0 - 1 + 0, 2, I, 3); } } });
    for (const x of [1, W - 3]) for (let y = 17; y < 21; y++) { img.px(x, y, I[3]); img.px(x + 1, y, I[5]); }
  }));

  // 18. a row of upended kegs of powder under a board, a bell stencilled on a red band round each
  kinds.push(mk('kegrow', 'Board on stencilled kegs', 24, Wd[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 0 && x ? -2 : y === 1 && (x % 16 === 4 || x % 16 === 11) ? -3 : 0));
    for (let y = 1; y < 4; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 6) < 0.14) dim(img, x, y, Wd);
    for (let x = 0; x < W; x++) img.px(x, 5, Wd[0]);
    T((x0) => { const sh = new Shape(W, 24); for (let j = 0; j < 19; j++) { const bulge = Math.sin((j / 18) * Math.PI), hw = 5 + bulge * 1.4; const L = Math.round(x0 + 8 - hw), R = Math.round(x0 + 8 + hw); for (let x = L; x < R; x++) sh.set(x, 5 + j, j === 3 || j === 4 || j === 14 || j === 15 ? 2 : j >= 7 && j <= 11 ? 3 : 1); }
      render(img, sh, { 1: cyl(Wd, 3, { hi: 1, lo: 1 }), 2: cyl(I, 3, { hi: 1, lo: 1 }), 3: cyl(Cp, 3, { hi: 0, lo: 0 }) });
      for (let y = 7; y < 22; y++) if (img.get(x0 + 5, y) && Wd.includes(img.get(x0 + 5, y))) dim(img, x0 + 5, y, Wd);
      bellG(img, x0 + 8, 8, Gd, 3); for (let i = 4; i < 12; i++) { dim(img, x0 + i, 6, Wd, 0); } img.px(x0 + 8, 20, I[1]); });
  }));

  // 19. a cracked marble dais with a gold inlay, its plinth stepped in at the ends
  kinds.push(mk('dais', 'Cracked marble dais', 22, Mb[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 5, 5, 4, 3], Mb, (x, y) => (y >= 1 && y < 5 && x % 16 === 8 ? -2 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 6, Mb[2]); img.px(x, 7, Mb[1]); }
    for (let x = 1; x < W - 1; x++) { img.px(x, 3, Gd[x % 16 === 8 ? 2 : 3]); }
    T((x0, role) => { if (role === 'c' || role === 's') bellG(img, x0 + 8, 0, Gd, 3), img.px(x0 + 8, 0, Mb[7]); });
    for (let y = 8; y < 21; y++) for (let x = 0; x < W; x++) { const inset = y < 12 ? 1 : 3; if (x < inset || x >= W - inset) continue; const lx = x % 16; let t = y < 11 ? 4 : y < 12 ? 2 : 4; if (y >= 12) t = (lx > 2 && lx < 13 && y > 12 && y < 19) ? (lx === 3 || y === 13 ? 3 : lx === 12 || y === 18 ? 5 : 4) : 4; if (y === 20) t = 2; if (x === inset) t -= 1; if (x === W - 1 - inset) t += 1; img.px(x, y, Mb[t]); }
    T((x0) => { for (const [dx, dy, c] of [[4, 8, 1], [5, 9, 1], [5, 10, 1], [6, 11, 1], [6, 12, 1], [7, 13, 1], [7, 14, 1], [8, 15, 1], [8, 16, 1], [9, 17, 1]]) if (dy < 11 || (dx > 4 && x0 >= 0)) img.px(x0 + dx, dy, Mb[c + (dy % 2 ? 0 : 1)]); });
    for (let y = 5; y < 8; y++) { img.px(0, y, Mb[3]); img.px(W - 1, y, Mb[5]); }
  }));

  // 20. the lip of a horse-trough in dressed stone, water-stained, a bronze spout and tie-rings
  kinds.push(mk('trough', 'Horse-trough lip', 20, Ha[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 5, 4], Ha, (x, y) => 0);
    for (let x = 1; x < W - 1; x++) { img.px(x, 4, Ha[2]); img.px(x, 5, Ha[1]); }
    for (let y = 6; y < 14; y++) for (let x = 0; x < W; x++) { const e = (x === 0 || x === W - 1) ? 1 : 0; if (e && y < 6) continue; let t = y < 8 ? 4 : y < 12 ? 3 : 2; if (x === 0) t -= 1; if (x === W - 1) t += 1; if (y === 6) t = 3; img.px(x, y, Ha[t]); }
    T((x0) => { for (const dx of [7]) for (let y = 6; y < 14; y++) img.px(x0 + dx, y, y === 6 ? Ha[1] : Ha[2]); });
    T((x0) => { for (const dx of [3, 11]) for (let j = 0; j < 6; j++) { if (hash(dx, j, 2) < 0.8) img.px(x0 + dx, 6 + j, E.water[j < 3 ? 1 : 2]); } img.px(x0 + 4, 6, E.water[2]); });
    for (const cx of n === 1 ? [8] : [4, W - 5]) { const sh = new Shape(W, 20); sh.ring(cx, 9, 1.5, 3, 1); render(img, sh, { 1: { R: Bz, b: 4, mode: 'cyl', hi: 1 } }); img.px(cx, 6, Bz[5]); }
    T((x0, role) => { if (role === 'c' || role === 's') { const sh = new Shape(W, 20); sh.rect(x0 + 6, 8, 4, 3, 1); sh.rect(x0 + 7, 11, 2, 2, 1); render(img, sh, { 1: cyl(Bz, 4, { hi: 1 }) }); img.px(x0 + 7, 9, Bz[1]); img.px(x0 + 8, 9, Bz[1]); } });
    for (let x = 0; x < W; x++) if ((x % 16) > 0 && (x % 16) < 15) { img.px(x, 14, Ha[1]); }
    for (const x0 of [0]) T((x0) => { for (const dx of [1, 11]) for (let y = 15; y < 19; y++) for (let i = 0; i < 4; i++) img.px(x0 + dx + i, y, Ha[y === 15 ? 4 : i === 0 ? 2 : i === 3 ? 4 : 3]); });
  }));

  // 21. the arm of a quintain: oak arm on an iron pivot, the ringed target at one end, a sand-bag at the other
  kinds.push(mk('quintain', 'Quintain arm', 30, E.deep[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 2, 1], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 8 ? -2 : 0));
    for (let y = 1; y < 4; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 7) < 0.14) dim(img, x, y, Wd);
    T((x0) => { for (const dx of [3, 12]) for (let y = 0; y < 5; y++) { img.px(x0 + dx, y, I[y === 0 ? 5 : 3]); img.px(x0 + dx + 1, y, I[y === 0 ? 5 : 4]); } });
    T((x0, role) => {
      if (role === 'w' || (role === 's' && false)) { const cx = x0 + 8, cy = 14; for (let j = 5; j < 8; j++) { img.px(cx, j, I[j % 2 ? 3 : 4]); img.px(cx + 1, j, I[2]); }
        for (let y = 8; y < 21; y++) for (let x = cx - 6; x < cx + 6; x++) { const u = (x + 0.5 - cx) / 6, v = (y + 0.5 - 14.5) / 6.5, d = Math.hypot(u, v); if (d > 1) continue; const l = u * 0.5 - v * 0.6;
          const R = d < 0.22 ? I : d < 0.5 ? Cp : d < 0.75 ? Gd : Wd, b = d < 0.22 ? 4 : d < 0.5 ? 3 : d < 0.75 ? 3 : 3; img.px(x, y, idx(R, b + (l > 0.45 ? 1 : l < -0.45 ? -1 : 0) + (d > 0.93 ? -1 : 0))); } }
      else if (role === 'e') { const cx = x0 + 8; for (let y = 5; y < 8; y++) { img.px(cx, y, Gb[2]); img.px(cx + 1, y, Gb[1]); }
        const sh = new Shape(W, 30); sh.poly([[cx - 2, 8], [cx + 3, 8], [cx + 5, 12], [cx + 6, 17], [cx + 5, 22], [cx + 3, 25], [cx - 3, 25], [cx - 5, 22], [cx - 6, 17], [cx - 5, 12]], 1);
        render(img, sh, { 1: { R: Lt, b: 3, mode: 'cyl', hi: 1, lo: 0 } }); for (let x = cx - 3; x < cx + 3; x++) { img.px(x, 8, idx(Gb, x > cx ? 3 : 2)); img.px(x, 9, Gb[1]); } for (let y = 12; y < 24; y += 3) img.px(cx - 1 + (y % 2), y, Lt[2]); }
      else if (role === 'c' || role === 's') { const sh = new Shape(W, 30); sh.rect(x0 + 5, 5, 6, 25, 1); render(img, sh, { 1: cyl(Wd, 3, { hi: 0, lo: 0 }) });
        for (const y of [7, 8, 20, 21]) for (let x = 4; x < 12; x++) img.px(x0 + x, y, I[x > 8 ? 4 : x < 6 ? 2 : 3]); for (let y = 6; y < 28; y += 5) img.px(x0 + 7, y, Wd[1]); } });
  }));

  // 22. a fence of spears hung point-down under an iron rail: a palisade that does not wound the walker
  kinds.push(mk('spearfence', 'Spear-point fence rail', 26, I[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 2], I, (x, y) => (y === 1 && x % 16 === 7 ? 1 : 0));
    for (let x = 2; x < W; x += 8) img.px(x, 1, I[5]);
    T((x0) => { for (const bx of [1, 5, 9, 13]) { for (let y = 4; y < 19; y++) { img.px(x0 + bx, y, Wd[y % 7 === 0 ? 2 : 3]); img.px(x0 + bx + 1, y, Wd[y % 7 === 0 ? 3 : 4]); }
        for (let y = 19; y < 26; y++) { const w = y < 20 ? 4 : y < 23 ? 4 : y < 24 ? 2 : 2; const hw = [4, 4, 4, 4, 2, 2, 0][y - 19]; for (let i = 0; i < Math.max(hw, 2) ; i++) { if (y === 25 && i > 0) continue; if (y === 24 && hw === 2 && i > 1) continue; }
          const rows = [[0, 4], [0, 4], [0, 4], [1, 3], [1, 3], [1, 2], [1, 2]][y - 19]; for (let i = rows[0]; i < rows[1]; i++) img.px(x0 + bx - 1 + i, y, idx(St, i === rows[0] ? 1 : i === rows[1] - 1 ? 3 : 2)); } img.px(x0 + bx, 19, I[2]); img.px(x0 + bx + 1, 19, I[2]); } });
    for (const y of [9, 10]) for (let x = 0; x < W; x++) img.px(x, y, idx(I, y === 9 ? 4 : 2));
    T((x0) => { for (const bx of [3, 11]) { img.px(x0 + bx, 9, I[5]); } });
  }));

  // 23. a stack of spears criss-crossed under a lashed board, their steel heads at the foot
  kinds.push(mk('spearstack', 'Stacked-spears bridge', 21, Wd[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 2], Wd, (x, y) => (y >= 1 && y < 3 && x % 16 === 7 ? -2 : y === 1 && (x % 16 === 3 || x % 16 === 12) ? -3 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 4, Wd[1]); img.px(x, 5, Wd[0]); }
    T((x0) => { const sh = new Shape(W, 21), sh2 = new Shape(W, 21); sh.line(x0 + 2, 6, x0 + 13, 17, 1, 2); sh2.line(x0 + 13, 6, x0 + 2, 17, 1, 2);
      render(img, sh, { 1: { R: Wd, b: 3, mode: 'box', hi: 1 } }); render(img, sh2, { 1: { R: Wd, b: 4, mode: 'box', hi: 1 } });
      for (const [dx, dy] of [[1, 16], [2, 17], [2, 18], [13, 16], [12, 17], [12, 18], [1, 17], [13, 17]]) img.px(x0 + dx, dy, St[dx < 8 ? 2 : 3]);
      for (const [dx, dy] of [[2, 18], [12, 18]]) img.px(x0 + dx, dy + 1, St[1]);
      for (let j = 9; j < 14; j++) for (let i = 6; i < 10; i++) img.px(x0 + i, j, Z.ragB[(j + i) % 2 ? 3 : 2]); img.px(x0 + 6, 9, Z.ragB[1]); img.px(x0 + 9, 13, Z.ragB[1]); });
  }));

  // 24. a siege ladder laid on its side: rails, rungs, an iron cleat at each end
  kinds.push(mk('siegeladder', 'Siege ladder laid flat', 14, Wd[0], (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3, 2], Wd); fillR(img, 0, W, 10, [4, 3, 2, 1], Wd);
    for (let x = 1; x < W - 1; x++) if (hash(x >> 1, 1, 8) < 0.15) dim(img, x, 1, Wd);
    T((x0) => { for (const bx of [3, 11]) for (let y = 4; y < 10; y++) { img.px(x0 + bx, y, Wd[y > 5 ? 2 : 3]); img.px(x0 + bx + 1, y, Wd[y > 5 ? 3 : 4]); }
      for (const bx of [3, 11]) { img.px(x0 + bx, 2, I[4]); img.px(x0 + bx, 11, I[3]); } });
    for (const x0 of [0, W - 3]) for (let y = 0; y < 14; y++) { if (y > 3 && y < 10) { if (!(y > 4 && y < 9)) { } } for (let i = 0; i < 3; i++) img.px(x0 + i, y, idx(I, y === 0 ? 5 : i === 2 ? 4 : i === 0 ? 2 : 3)); }
    for (const x of [1, W - 2]) { img.px(x, 3, I[5]); img.px(x, 6, I[1]); img.px(x, 10, I[5]); }
    for (let y = 4; y < 10; y++) { img.px(7, y, 0); }
  }));
  return kinds;
}
