// Oubliette ledges, part B: timber (10). 11 chainplank (chain) 12 ropedeck (chain) 13 hatchleaf (chain) 14 stocksbeam 15 toolbench
// 16 barrelstack 17 cartbed 18 scaffold (rotted) 19 rackbed (the torture rack) 20 haybale
import { Shape, render, mk, fillR, bx, topRow, idx, hash, Img, E, Z, HP } from './_plats_kit.mjs';
const St = E.stone, Dp = E.deep, I = E.iron, Wd = E.wood, Bn = Z.bone, Rg = Z.ragB, Ru = HP.rust, OL = E.deep[0];
const plank = (img, W, y0, h, b, seed) => { for (let j = 0; j < h; j++) for (let x = 0; x < W; x++) img.px(x, y0 + j, idx(Wd, j === 0 ? b + 1 : j === h - 1 ? b - 2 : b)); for (let x = 0; x < W; x++) if (x % 16 === 15) for (let j = 0; j < h; j++) img.px(x, y0 + j, Wd[0]); };
const eye = (img, x, y) => { img.px(x, y, I[5]); img.px(x + 1, y, I[4]); img.px(x, y + 1, I[2]); img.px(x + 1, y + 1, I[3]); };

export function partB() {
  const k = [];
  k.push(mk('chainplank', 'Planks hung on chains', 10, OL, (img, n, W, T) => {
    plank(img, W, 0, 5, 4, 1); for (let x = 0; x < W; x++) if (x % 8 === 3) img.px(x, 2, Wd[2]);
    for (let x = 0; x < W; x++) { img.px(x, 5, Wd[1]); img.px(x, 6, Wd[0]); }
    for (const x of [2, W - 5]) { for (let y = 0; y < 8; y++) for (let i = 0; i < 3; i++) img.px(x + i, y, I[i === 2 ? 4 : i === 0 ? 2 : 3]); eye(img, x + 1, 8); }
    for (let x = 6; x < W - 6; x += 8) { img.px(x, 1, I[4]); img.px(x + 1, 1, I[2]); }
  }, { chain: true }));
  k.push(mk('ropedeck', 'Boards lashed with rope', 12, OL, (img, n, W, T) => {
    plank(img, W, 0, 4, 4, 2); for (let x = 0; x < W; x++) { img.px(x, 4, Wd[1]); }
    for (const x of [1, W - 6]) for (let x2 = x; x2 < x + 5; x2++) for (let y = 0; y < 8; y++) img.px(x2, y, idx(Rg, y % 2 ? 1 : 3));
    T((x0) => { for (let y = 5; y < 9; y++) { img.px(x0 + 5, y, Wd[0]); img.px(x0 + 6, y, Wd[2]); img.px(x0 + 12, y, Wd[0]); img.px(x0 + 13, y, Wd[2]); } });
    for (const x of [2, W - 5]) { eye(img, x + 1, 8); eye(img, x + 1, 10); }
  }, { chain: true }));
  k.push(mk('hatchleaf', 'Oubliette trapdoor leaf', 14, OL, (img, n, W, T) => {
    plank(img, W, 0, 5, 4, 3); fillR(img, 0, W, 5, [2, 2, 1, 1, 0], Wd);
    for (let y = 0; y < 5; y++) for (let x = 0; x < W; x++) if (x % 8 === 0) img.px(x, y, Wd[1]);
    T((x0) => { for (let y = 5; y < 10; y++) { img.px(x0 + 3, y, Wd[4]); img.px(x0 + 4, y, Wd[3]); img.px(x0 + 5, y, Wd[0]); } });
    for (const x0 of [0, W - 10]) { for (let i = 0; i < 10; i++) { img.px(x0 + i, 2, I[3]); img.px(x0 + i, 3, I[1]); } img.px(x0 + (x0 ? 8 : 1), 2, I[5]); }
    for (const x of [3, W - 6]) eye(img, x, 10); eye(img, Math.floor(W / 2) - 1, 10);
  }, { chain: true }));
  k.push(mk('stocksbeam', 'Stocks beam with a hasp', 26, OL, (img, n, W, T) => {
    // the hinged top board
    plank(img, W, 0, 5, 4, 4); for (let x = 0; x < W; x++) { img.px(x, 5, Wd[0]); }
    // the fixed lower board with half-round notches; the hinge side is on the left
    for (let x = 0; x < W; x++) for (let y = 6; y < 12; y++) img.px(x, y, Wd[y === 6 ? 1 : y > 9 ? 1 : 2]);
    T((x0) => { for (let i = 3; i < 13; i++) for (let y = 5; y < 12; y++) { const dx = i - 7.5, hole = (dx * dx) / 12 + ((y - 5) ** 2) / 22 < 1; if (hole) img.px(x0 + i, y, Dp[0]); }
      img.px(x0 + 3, 7, Wd[5]); img.px(x0 + 12, 7, Wd[5]); img.px(x0 + 4, 6, Wd[5]); img.px(x0 + 11, 6, Wd[5]); });
    for (const x of [0, W - 5]) for (let y = 0; y < 26; y++) for (let i = 0; i < 5; i++) img.px(x + i, y, i === 0 ? Wd[1] : i === 4 ? Wd[4] : Wd[3]);
    // hinge pins: two iron knuckles on the left post, through both boards
    for (const y of [1, 8]) { for (let j = 0; j < 4; j++) { img.px(1, y + j, I[3]); img.px(2, y + j, I[5]); img.px(3, y + j, I[1]); } }
    const lx = W - 9; for (let y = 2; y < 11; y++) for (let i = 0; i < 4; i++) img.px(lx + i, y, I[i === 0 ? 2 : y === 2 ? 5 : 3]); img.px(lx + 1, 8, I[0]); img.px(lx + 2, 9, I[5]); img.px(lx + 1, 5, I[1]); img.px(lx + 2, 5, I[4]);
  }));
  k.push(mk('toolbench', 'Bench with tools on its shelf', 26, OL, (img, n, W, T) => {
    plank(img, W, 0, 5, 4, 5); fillR(img, 0, W, 5, [1, 0], Wd);
    for (const x of [1, W - 5]) for (let y = 7; y < 26; y++) for (let i = 0; i < 4; i++) img.px(x + i, y, Wd[i === 0 ? 1 : i === 3 ? 4 : 3]);
    for (let x = 0; x < W; x++) { img.px(x, 17, Wd[4]); img.px(x, 18, Wd[2]); img.px(x, 19, Wd[0]); }
    T((x0) => { // on the lower shelf: a hammer, tongs laid flat, a mallet
      for (let i = 0; i < 6; i++) img.px(x0 + 3 + i, 15, Wd[3]); for (let j = 13; j < 17; j++) { img.px(x0 + 9, j, I[4]); img.px(x0 + 10, j, I[3]); img.px(x0 + 11, j, I[2]); }
      for (let i = 0; i < 5; i++) { img.px(x0 + 5 + i, 16, I[3]); } });
  }));
  k.push(mk('barrelstack', 'Barrels stacked heads-out', 30, OL, (img, n, W, T) => {
    plank(img, W, 0, 3, 4, 6);
    const head = (cx, cy) => { for (let y = -7; y <= 7; y++) for (let x = -7; x <= 7; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > 7.5) continue; const l = (x - y) / 10;
      let c = d > 6.3 ? I[2] : d > 5.4 ? Wd[1] : (Math.abs(x) % 4 === 0 ? Wd[2] : l > 0.2 ? Wd[4] : Wd[3]); if (d > 6.3 && l > 0.3) c = I[4]; img.px(cx + x, cy + y, c); }
      img.px(cx - 1, cy, I[3]); img.px(cx, cy, I[3]); img.px(cx - 1, cy + 1, I[1]); img.px(cx, cy + 1, I[1]); };
    for (let x = 8; x < W; x += 16) head(x, 23);
    for (let x = 16; x < W - 4; x += 16) head(x, 11);
    if (n === 1) head(8, 11);
    for (let x = 0; x < W; x++) img.px(x, 3, Wd[0]);
  }));
  k.push(mk('cartbed', 'Cart bed on a spoked wheel', 24, OL, (img, n, W, T) => {
    plank(img, W, 0, 5, 3, 7); for (let x = 0; x < W; x++) { img.px(x, 5, I[2]); img.px(x, 6, I[1]); }
    for (let x = 4; x < W - 4; x += 8) { img.px(x, 1, I[4]); img.px(x + 1, 1, I[2]); }
    // the axle beam under the bed and a rail along its lower edge between the wheels
    for (let x = 0; x < W; x++) { img.px(x, 8, Wd[4]); img.px(x, 9, Wd[3]); img.px(x, 10, Wd[1]); }
    for (let x = 0; x < W; x++) { img.px(x, 7, Wd[0]); }
    const wheel = (cx) => { const cy = 15, R = 7.6;
      for (let y = -8; y <= 8; y++) for (let x = -8; x <= 8; x++) { const d = Math.hypot(x + 0.5, y + 0.5); if (d > R || d < R - 1.8) continue; img.px(cx + x, cy + y, d > R - 1 ? I[2] : Wd[3]); }
      for (let a = 0; a < 8; a++) { const th = a * Math.PI / 4 + 0.2; for (let r = 2; r < 6; r++) { const x = Math.round(Math.cos(th) * r - 0.5), y = Math.round(Math.sin(th) * r - 0.5); img.px(cx + x, cy + y, Wd[x > 0 ? 4 : 2]); } }
      for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) img.px(cx + x, cy + y, y < 0 ? Wd[4] : Wd[2]); img.px(cx, cy, I[4]); };
    if (n === 1) wheel(8); else { wheel(8); wheel(W - 8); }
  }));
  k.push(mk('scaffold', 'Rotted scaffold on putlogs', 34, OL, (img, n, W, T) => {
    plank(img, W, 0, 4, 3, 8); for (let x = 0; x < W; x++) if (hash(x >> 3, 2, 8) < 0.2) img.px(x, 2, Wd[1]);
    for (let x = 0; x < W; x++) { img.px(x, 4, Wd[0]); }
    for (const x0 of [3, W - 8]) for (let y = 5; y < 34; y++) for (let i = 0; i < 5; i++) img.px(x0 + i, y, idx(Wd, i === 0 ? 1 : i === 4 ? 3 : 2));
    for (let y = 14; y < 17; y++) for (let x = 0; x < W; x++) img.px(x, y, Wd[y === 14 ? 3 : 1]);
    if (n > 1) for (let t = 0; t < 14; t++) { img.px(8 + t, 30 - t, Wd[2]); img.px(9 + t, 30 - t, Wd[3]); }
    for (const [x, y] of [[4, 15], [W - 5, 15]]) { img.px(x, y, Rg[3]); img.px(x + 1, y + 1, Rg[3]); }
  }));
  k.push(mk('rackbed', 'Torture rack bed and roller', 30, OL, (img, n, W, T) => {
    plank(img, W, 0, 6, 4, 9); for (let x = 0; x < W; x++) { img.px(x, 6, Wd[0]); }
    for (const x of [0, W - 5]) { for (let y = 3; y < 17; y++) for (let i = 0; i < 5; i++) img.px(x + i, y, idx(Wd, i < 2 ? 2 : 3 + (i > 3 ? 1 : 0)) + 0 === 0 ? Wd[2] : Wd[2 + (i > 2 ? 1 : 0)]); img.px(x + 2, 9, I[5]); img.px(x + 2, 10, I[3]); for (let d = -4; d <= 4; d++) img.px(x + 2 + d, 10 - Math.abs(d) * 0 + 1 - 1, d === 0 ? I[4] : I[2]); }
    for (const x of [3, W - 4]) for (let y = 17; y < 30; y++) for (let i = 0; i < 4; i++) img.px(x + i, y, Wd[i === 0 ? 1 : i === 3 ? 4 : 3]);
    for (let x = 7; x < W - 7; x += 6) { img.px(x, 7, Rg[3]); img.px(x, 8, Rg[2]); }
    for (let x = 6; x < W - 6; x++) { img.px(x, 18, Wd[2]); img.px(x, 19, Wd[0]); }
  }));
  k.push(mk('haybale', 'Straw bales, twine-tied', 28, OL, (img, n, W, T) => {
    // horizontal straw strokes in three tans, each a run of 3 to 7 px
    for (let y = 0; y < 28; y++) { let x = -((y * 5) % 7); while (x < W) { const L = 3 + Math.floor(hash(x, y, 5) * 5), t = hash(x, y, 7); const c = t < 0.3 ? Rg[2] : t < 0.75 ? Rg[3] : Rg[1]; for (let i = 0; i < L; i++) img.px(x + i, y, y % 4 === 3 ? Rg[1] : c); x += L; } }
    for (let y = 13; y < 15; y++) for (let x = 0; x < W; x++) img.px(x, y, Rg[0]);
    // the top row: a pale straw line, with the second row shaded under it; corners worn dark
    for (let x = 0; x < W; x++) { img.px(x, 0, Z.bone[3]); img.px(x, 1, Rg[3]); }
    img.px(0, 1, Rg[1]); img.px(1, 2, Rg[1]); img.px(W - 1, 1, Rg[1]); img.px(W - 2, 2, Rg[1]);
    // two dark twine bands per bale, tied round both bales
    T((x0) => { for (const dx of [4, 11]) for (let y = 1; y < 28; y++) if (y !== 13 && y !== 14) { img.px(x0 + dx, y, Wd[0]); img.px(x0 + dx + 1, y, Wd[1]); } });
    for (const x of [0, W - 1]) for (let y = 2; y < 28; y++) img.px(x, y, Rg[0]);
  }));
  return k;
}
