// Armoury ledges, part B: oak and iron (strapped plank, steel deck, stone corbel table, lance bridge, shield boards, plank on anvils, sword shelf, ballista bed).
import { Shape, render, block, slab, box, cyl, mk, topLine, fillR, vline, idx, hash, E, Z, HP, bellG } from './_plats_kit.mjs';
const I = E.iron, Wd = E.wood, St = HP.steel, Bz = E.bronze, Gd = E.gold, Cp = E.carpet, Hl = Z.helm, Sn = E.stone, Lt = HP.leather;
const dim = (img, x, y, d = 1) => { const c = img.get(x, y); if (c >>> 24) for (const R of [Wd, I, Sn, Hl, Bz]) { const i = R.indexOf(c); if (i >= 0) { img.px(x, y, R[Math.max(0, i - d)]); return; } } };

export function partB() {
  const kinds = [];
  // 9. a thick oak deck bound in iron straps, carried on plain oak knee-brackets braced in iron
  kinds.push(mk('strapdeck', 'Strapped oak on knee brackets', 22, Wd[0], (img, n, W, T) => {
    slab(img, n, [5, 5, 4, 4, 3, 3, 3, 2, 2, 1], Wd, (x, y) => (y === 3 && x % 16 > 8 && x % 16 < 15 ? -1 : 0));
    for (let y = 1; y < 9; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 9) < 0.13 && x % 16 !== 3 && x % 16 !== 4) dim(img, x, y);
    T((x0) => { for (const dx of [3, 11]) for (let y = 1; y < 10; y++) { img.px(x0 + dx, y, idx(I, 3)); img.px(x0 + dx + 1, y, idx(I, 4)); }
      for (const [dx, y] of [[3, 2], [4, 7], [11, 7], [12, 2]]) img.px(x0 + dx, y, I[5]); });
    T((x0) => { const sh = new Shape(W, 22); sh.rect(x0 + 2, 10, 3, 11, 1); sh.poly([[x0 + 5, 10], [x0 + 14, 10], [x0 + 5, 19]], 2);
      render(img, sh, { 1: box(Wd, 4, { hi: 1 }), 2: box(Wd, 3, { hi: 1 }) });
      for (let i = 0; i < 8; i++) { img.px(x0 + 13 - i, 10 + Math.round(i * 1.1), I[i % 2 ? 4 : 3]); img.px(x0 + 12 - i, 10 + Math.round(i * 1.1), I[2]); }
      img.px(x0 + 3, 12, I[5]); img.px(x0 + 3, 17, I[5]); });
  }));

  // 10. a deck of riveted steel plate on a girder with lightening holes
  kinds.push(mk('platedeck', 'Riveted steel deck', 16, Hl[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2], Hl, (x, y) => (y >= 1 && x % 16 === 7 ? -2 : y >= 1 && x % 16 === 8 ? 1 : 0));
    T((x0) => { for (const dx of [2, 5, 10, 13]) { img.px(x0 + dx, 1, Hl[5]); img.px(x0 + dx, 2, Hl[1]); } });
    for (let x = 0; x < W; x++) { img.px(x, 5, Hl[1]); img.px(x, 6, Hl[3]); img.px(x, 7, Hl[2]); img.px(x, 13, Hl[3]); img.px(x, 14, Hl[2]); img.px(x, 15, Hl[0]); for (let y = 8; y < 13; y++) img.px(x, y, Hl[x % 16 === 0 ? 1 : 2]); }
    T((x0) => { for (const dx of [1, 6, 11]) { img.px(x0 + dx, 6, Hl[5]); } for (let y = 8; y < 13; y++) { img.px(x0 + 15, y, Hl[3]); }
      block(img, x0 + 3, 8, 10, 5, Hl, 3, { hi: 1 }); for (const [dx, dy] of [[4, 9], [11, 9], [4, 11], [11, 11]]) img.px(x0 + dx, dy, Hl[5]); });
    for (const x0 of [0, W - 3]) for (let y = 1; y < 15; y++) for (let i = 0; i < 3; i++) img.px(x0 + i, y, idx(Hl, i === 2 ? 4 : i === 0 ? 2 : 3));
    for (const y of [3, 7, 11, 14]) { img.px(1, y, Hl[5]); img.px(W - 2, y, Hl[5]); }
  }));

  // 11. a stone slab on a row of turned balusters, two to a tile, a collar of moulding under the slab
  kinds.push(mk('balusters', 'Slab on balusters', 24, Sn[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 5, 5, 4, 4, 3], Sn, (x, y) => (y >= 2 && y < 6 && x % 16 === 7 ? -2 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 7, Sn[2]); img.px(x, 8, Sn[4]); img.px(x, 9, Sn[1]); }
    T((x0) => { for (const cx of [4, 12]) { const sh = new Shape(W, 24); sh.turn(x0 + cx, [[10, 3.5], [11, 3.5], [12, 2], [14, 2], [16, 3.5], [19, 3.5], [20, 2], [21, 2], [22, 3.5], [23, 3.5]], 1);
      render(img, sh, { 1: cyl(Sn, 5, { hi: 1, lo: 0 }) }); for (const y of [16, 17]) img.px(x0 + cx + 1, y, Sn[6]); img.px(x0 + cx - 1, 14, Sn[3]); } });
    for (let x = 0; x < W; x++) img.px(x, 23, Sn[1]);
  }));

  // 12. lances laid in a rack as a bridge: three shafts bound with straps, steel heads at the west, ferrules at the east, on two trestles
  kinds.push(mk('lancebridge', 'Lance-rack bridge', 22, Wd[0], (img, n, W, T) => {
    for (let r = 0; r < 3; r++) { const y0 = r * 3, end = W - (r === 1 ? 3 : 0);
      for (let x = 0; x < end; x++) { img.px(x, y0, idx(Wd, 5 - (r > 1 ? 1 : 0))); img.px(x, y0 + 1, idx(Wd, 4 - (r > 1 ? 1 : 0) - (hash(x >> 3, r, 3) < 0.15 ? 1 : 0))); img.px(x, y0 + 2, Wd[0]); }
      const hd = [5, 4, 6][r];                                                                                  // the steel head, west
      for (let i = 0; i < hd; i++) { const lo = i === 0 ? 0 : 1; if (i === 0) { img.px(0, y0 + 1, St[2]); img.px(0, y0, 0); } else { img.px(i, y0, idx(St, 3)); img.px(i, y0 + 1, idx(St, 2)); } img.px(i, y0 + 2, i ? Wd[0] : 0); }
      img.px(hd, y0, I[5]); img.px(hd, y0 + 1, I[3]);                                                          // the socket ring
      img.px(end - 1, y0, I[5]); img.px(end - 1, y0 + 1, I[3]); img.px(end - 2, y0, I[4]); img.px(end - 2, y0 + 1, I[2]); }
    img.px(0, 0, St[3]); img.px(0, 1, St[2]);
    T((x0) => { for (const dx of [8, 13]) for (let y = 1; y < 9; y++) if (y % 3 !== 2) { img.px(x0 + dx, y, Z.ragB[y % 3 === 0 ? 3 : 2]); img.px(x0 + dx + 1, y, Z.ragB[1]); } });
    T((x0, role) => { if (role === 'm') return; const cx = x0 + 8, sh = new Shape(W, 22);
      sh.line(cx - 5, 10, cx + 4, 20, 1, 2); sh.line(cx + 5, 10, cx - 4, 20, 2, 2);
      render(img, sh, { 1: box(Wd, 4, { hi: 1 }), 2: box(Wd, 3, { hi: 1 }) });
      img.px(cx, 15, I[4]); img.px(cx + 1, 15, I[3]); img.px(cx, 16, I[2]); });
  }));

  // 13. upturned shields laid rim-up along an oak stringer: a shallow dish, its lit rim the way, its boss touching the beam
  kinds.push(mk('shieldrow', 'Upturned shields', 20, E.deep[0], (img, n, W, T) => {
    T((x0, role) => { const R = role === 'm' ? Cp : role === 'c' || role === 's' ? Gd : Sn, b = role === 'm' ? 3 : role === 'c' || role === 's' ? 3 : 4, rimR = role === 'm' ? Gd : role === 'c' || role === 's' ? Cp : Hl;
      for (let x = 0; x < 16; x++) { img.px(x0 + x, 0, idx(rimR, 5)); img.px(x0 + x, 1, idx(rimR, x % 8 === 3 ? 1 : 3)); }
      const sh = new Shape(W, 20); for (let y = 2; y < 7; y++) { const hw = Math.round(7.5 * Math.sqrt(1 - ((y - 2) / 5.2) ** 2)); for (let x = x0 + 8 - hw; x < x0 + 8 + hw; x++) sh.set(x, y, 1); }
      render(img, sh, { 1: { R, b, mode: 'cylH', side: 1 } });
      for (const dx of [-1, 0]) img.px(x0 + 8 + dx, 7, idx(Gd, dx ? 4 : 2));
      for (const dx of [-5, 4]) img.px(x0 + 8 + dx, 3, idx(rimR, 4)); });
    for (let x = 0; x < W; x++) { img.px(x, 8, Wd[4]); img.px(x, 9, Wd[3]); img.px(x, 10, Wd[3]); img.px(x, 11, Wd[2]); img.px(x, 12, Wd[1]); }
    T((x0, role) => { if (role === 'm') return; for (const dx of [3, 9]) for (let y = 13; y < 20; y++) { img.px(x0 + dx, y, Wd[2]); img.px(x0 + dx + 1, y, Wd[3]); img.px(x0 + dx + 2, y, Wd[4]); } });
  }));

  // 14. an oak plank on a stringer over two anvils (one at each end, one at the middle of a long run)
  kinds.push(mk('anvilplank', 'Plank over anvils', 24, E.deep[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 7 ? -2 : y === 1 && (x % 16 === 3 || x % 16 === 12) ? -3 : 0));
    for (let y = 1; y < 4; y++) for (let x = 1; x < W - 1; x++) if (hash(x >> 2, y, 3) < 0.13 && x % 16 !== 7) dim(img, x, y);
    for (let x = 0; x < W; x++) { img.px(x, 5, Wd[1]); img.px(x, 6, Wd[2]); img.px(x, 7, Wd[0]); }
    T((x0, role) => { if (role === 'm') return; const flip = role === 'e', sh = new Shape(16, 24), X = (x) => (flip ? 15 - x : x);
      sh.poly([[1, 8], [10, 8], [15, 10], [14, 12], [10, 12], [9, 13], [9, 18], [12, 19], [12, 22], [3, 22], [3, 19], [6, 18], [6, 13], [4, 12], [1, 12]].map(([x, y]) => [X(x) + (flip ? 0 : 0), y]), 1);
      const t = new (img.constructor)(16, 24); render(t, sh, { 1: { R: I, b: 3, mode: 'box', hi: 2, rt: 1 } });
      for (let y = 0; y < 24; y++) for (let x = 0; x < 16; x++) if (t.a(x, y)) img.px(x0 + x, y, t.get(x, y));
      for (let x = 1; x < 10; x++) img.px(x0 + X(x), 8, I[5]); img.px(x0 + X(5), 10, I[1]); img.px(x0 + X(6), 10, I[1]);
      for (let x = 4; x < 12; x++) img.px(x0 + X(x), 21, I[2]); });
  }));

  // 15. a shelf of oak with a peg rail under it; swords and hatchets hung on the pegs
  kinds.push(mk('armshelf', 'Weapon-rack shelf', 28, E.deep[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2, 1], Wd, (x, y) => (y >= 1 && y < 4 && x % 16 === 7 ? -2 : y === 2 && x % 16 === 12 ? -2 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 6, Wd[3]); img.px(x, 7, Wd[2]); img.px(x, 8, Wd[0]); }
    T((x0) => { for (const dx of [4, 11]) { img.px(x0 + dx, 7, I[4]); img.px(x0 + dx, 8, I[2]); } });
    T((x0) => {                                                                                                                   // a sword
      const x = x0 + 4; img.px(x, 9, Gd[3]); img.px(x, 10, Lt[3]); img.px(x, 11, Lt[2]); img.px(x - 2, 12, I[3]); for (let i = -2; i <= 2; i++) img.px(x + i, 12, idx(I, i < 0 ? 3 : 5)); img.px(x - 3, 12, I[4]); img.px(x + 3, 12, I[2]);
      for (let y = 13; y < 24; y++) { img.px(x, y, St[y % 5 === 0 ? 2 : 3]); img.px(x - 1, y, St[1]); } img.px(x, 24, St[2]); img.px(x - 1, 24, St[1]); img.px(x, 25, St[3]);
      const h = x0 + 11;                                                                                                          // a hatchet
      for (let y = 9; y < 26; y++) { img.px(h, y, idx(Wd, 4)); img.px(h + 1, y, idx(Wd, 3)); }
      for (const [dx, dy, t] of [[-3, 18, 3], [-3, 19, 2], [-2, 17, 3], [-2, 18, 4], [-2, 19, 3], [-2, 20, 2], [-2, 21, 1], [-1, 17, 4], [-1, 18, 4], [-1, 19, 3], [-1, 20, 3], [-1, 21, 2], [-1, 22, 1], [0, 17, 3]]) img.px(h + dx, dy, idx(St, t));
      img.px(h + 2, 18, I[3]); img.px(h + 2, 19, I[2]); img.px(h, 26, Wd[2]); img.px(h + 1, 26, Wd[1]); });
  }));

  // 16. the bed of a ballista: a slider track on a carriage beam, a ratchet rack under it, a spoked wheel at each end
  kinds.push(mk('ballista', 'Ballista bed', 26, Wd[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2, 2, 1], Wd, (x, y) => (y === 3 && x % 16 > 2 && x % 16 < 13 ? -1 : 0));
    for (let x = 0; x < W; x++) { img.px(x, 1, Wd[x % 16 > 1 && x % 16 < 14 ? 3 : 4]); }
    for (let x = 0; x < W; x++) { img.px(x, 7, I[3]); if (x % 4 < 2) { img.px(x, 8, I[2]); img.px(x, 9, I[1]); } }
    T((x0) => { for (const dx of [1, 8]) { img.px(x0 + dx, 2, I[5]); img.px(x0 + dx, 5, I[4]); } });
    T((x0, role) => { if (role === 'm' || role === 'c') return; const cx = 8, sh = new Shape(16, 26), cy = 17;
      sh.ring(cx, cy, 5, 7, 4); sh.ring(cx, cy, 3.5, 5, 1); for (let a = 0; a < 6; a++) { const t = (a * Math.PI) / 6; sh.line(cx - Math.cos(t) * 3.6, cy - Math.sin(t) * 3.6, cx + Math.cos(t) * 3.6, cy + Math.sin(t) * 3.6, 2, 1); } sh.ell(cx, cy, 1.8, 1.8, 3);
      const t = new (img.constructor)(16, 26); render(t, sh, { 1: { R: Wd, b: 3, mode: 'box', hi: 2 }, 2: { R: Wd, b: 3, mode: 'flat' }, 3: { R: I, b: 4, mode: 'ball' }, 4: { R: I, b: 3, mode: 'cyl', hi: 1 } });
      for (let y = 10; y < 26; y++) for (let x = 0; x < 16; x++) if (t.a(x, y)) img.px(x0 + x, y, t.get(x, y)); });
  }));
  return kinds;
}
