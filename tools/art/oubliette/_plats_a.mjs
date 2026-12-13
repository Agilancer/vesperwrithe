// Oubliette ledges, part A: stone, bone and root (10). Every top row is a quiet lit walking line; everything is held up.
//  1 rubbleshelf  rock slab on rubble piers      2 drainsill   stone sill on corbels with a drain spout   3 mossslab  slab propped on stacked stones
//  4 flowstone    calcite-draped shelf on a pier 5 cistern     curb over black water, mooring ring       6 culvert   slab bridge over a drain arch
//  7 pierslab     slab on a squat vault pier     8 coffin      oak coffin on stone chocks                 9 bonedeck  planks on stacked leg bones
// 10 rootledge    a root shelf grown into rock
import { Shape, render, mk, fillR, bx, topRow, idx, hash, Img, E, Z, HP } from './_plats_kit.mjs';
const St = E.stone, Dp = E.deep, Gr = E.grass, I = E.iron, Wd = E.wood, Bn = Z.bone, Bk = E.bark, Wa = E.water, Mi = E.mist, OL = E.deep[0];

export function partA() {
  const k = [];
  const stoneTop = (img, W, rows = [5, 4, 3]) => fillR(img, 0, W, 0, rows, St);
  k.push(mk('rubbleshelf', 'Rock shelf on rubble piers', 24, OL, (img, n, W, T) => {
    stoneTop(img, W, [5, 4, 4, 3, 3, 2]); for (let x = 0; x < W; x++) if (hash(x >> 2, 1, 3) < 0.4) img.px(x, 3, St[3]);
    for (const cx of n === 1 ? [8] : [4, W - 5]) { const w = n === 1 ? 10 : 8; for (let y = 6; y < 24; y++) for (let i = 0; i < w; i++) { const x = cx - (w >> 1) + i, c = (Math.floor(y / 4) + i + (cx & 3)) % 5; img.px(x, y, idx(St, y % 4 === 3 || i === 0 ? 1 : i === w - 1 ? 4 : c === 0 ? 2 : 3)); } }
    if (n >= 4) for (let y = 6; y < 12; y++) for (let x = W / 2 - 3; x < W / 2 + 3; x++) img.px(x, y, St[(y + x) % 5 === 0 ? 1 : 2]);
  }));
  k.push(mk('drainsill', 'Stone sill with a drain spout', 20, OL, (img, n, W, T) => {
    stoneTop(img, W, [6, 5, 4, 4, 3]); for (let x = 0; x < W; x++) { img.px(x, 5, St[1]); if (x % 16 === 15) for (let y = 0; y < 5; y++) img.px(x, y, St[1]); }
    for (let x = 0; x < W; x++) for (let y = 6; y < 11; y++) img.px(x, y, St[y === 6 ? 3 : 2]);
    for (let x = 1; x < W - 1; x++) img.px(x, 10, St[1]);
    for (const cx of n === 1 ? [8] : [4, W - 5]) for (let y = 11; y < 20; y++) for (let i = -2; i < 3; i++) img.px(cx + i, y, St[i < 0 ? 1 : i > 1 ? 3 : 2]);
    T((x0, role) => { if (role === 'c' || role === 's' || (n === 2 && x0 === 0)) { const x = x0 + 8; for (let y = 7; y < 10; y++) { img.px(x - 1, y, I[0]); img.px(x, y, I[0]); img.px(x + 1, y, I[0]); } for (let y = 10; y < 19; y++) { img.px(x, y, Mi[1]); if (y % 4 < 2) img.px(x + 1, y, Mi[2]); } } });
  }));
  k.push(mk('mossslab', 'Mossy slab on stacked stones', 20, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4, 4, 3, 3, 2], Gr); for (let x = 0; x < W; x++) { img.px(x, 2, idx(St, 4)); if (x % 5 < 3) img.px(x, 3, St[3]); }
    for (let x = 0; x < W; x++) { img.px(x, 0, Gr[4]); img.px(x, 1, x % 7 < 4 ? Gr[3] : St[4]); }
    for (let x = 0; x < W; x++) { img.px(x, 5, St[1]); if (x % 6 < 3) img.px(x, 6, Gr[2]); }
    for (const cx of n === 1 ? [8] : [4, W - 5]) { for (let y = 6; y < 20; y++) for (let i = -3; i < 4; i++) { const j = Math.floor((y - 6) / 4), o = j % 2 ? 1 : 0; img.px(cx + i, y, (y - 6) % 4 === 3 ? St[0] : idx(St, i === -3 ? 1 : i === 3 ? 4 : (i + o) % 4 === 0 ? 2 : 3)); } for (let y = 9; y < 13; y++) img.px(cx - 3, y, Gr[3]); }
  }));
  k.push(mk('flowstone', 'Flowstone shelf on a pier', 26, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [6, 5, 5, 4], St);
    for (let x = 0; x < W; x++) { const d = 1 + Math.round(Math.abs(Math.sin(x / 3.4)) * 2); for (let y = 4; y < 4 + d; y++) img.px(x, y, idx(St, y === 4 ? 4 : x % 7 < 3 ? 5 : 4)); img.px(x, 4 + d, St[2]); }
    for (const cx of n === 1 ? [8] : [5, W - 6]) for (let y = 8; y < 26; y++) for (let i = -3; i < 4; i++) img.px(cx + i, y, i < -1 ? St[2] : i > 1 ? St[4] : St[3]);
    for (const cx of n === 1 ? [8] : [5, W - 6]) { for (let i = -4; i < 5; i++) { img.px(cx + i, 8, St[4]); } img.px(cx, 14, St[1]); }
  }));
  k.push(mk('cistern', 'Cistern curb over black water', 22, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [6, 5, 4, 4, 3, 3], St); for (let x = 0; x < W; x++) { if (x % 16 === 7) for (let y = 0; y < 6; y++) img.px(x, y, St[1]); img.px(x, 6, St[0]); }
    for (let y = 7; y < 22; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(Wa, y < 10 ? 1 : y < 16 ? 0 : 0));
    for (let x = 0; x < W; x += 1) { if (x % 9 < 4) img.px(x, 9, Mi[1]); if (x % 13 === 4) { img.px(x, 12, Mi[2]); img.px(x + 1, 12, Mi[2]); } }
    for (let x = 0; x < W; x++) for (let y = 7; y < 9; y++) img.px(x, y, St[y === 7 ? 3 : 2]);
    T((x0, role) => { if (role !== 'w' && role !== 'e' || n === 1) { const x = x0 + 8; img.px(x, 7, I[4]); img.px(x + 1, 7, I[3]); img.px(x - 1, 8, I[3]); img.px(x + 2, 8, I[2]); img.px(x - 1, 9, I[3]); img.px(x + 2, 9, I[2]); img.px(x, 10, I[2]); img.px(x + 1, 10, I[1]); } });
    for (const x of [0, W - 3]) for (let y = 6; y < 22; y++) for (let i = 0; i < 3; i++) img.px(x + i, y, St[i === 2 ? 4 : i === 0 ? 2 : 3]);
  }));
  k.push(mk('culvert', 'Slab bridge over a drain arch', 28, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3, 3], St); for (let x = 0; x < W; x++) { img.px(x, 4, St[1]); }
    const under = (x) => { const d = Math.min(x, W - 1 - x), c = n === 1 ? 7 : 11; return d < 3 ? 27 : Math.round(8 + Math.max(0, 1 - ((x - W / 2) / (W / 2 - 3)) ** 2) ** 0.5 * 12); };
    for (let x = 0; x < W; x++) { const u = x < 3 || x >= W - 3 ? 28 : 28 - Math.round(Math.sqrt(Math.max(0, 1 - ((x - W / 2 + 0.5) / (W / 2 - 3)) ** 2)) * 17);
      for (let y = 5; y < 28; y++) { if (y < u) img.px(x, y, idx(St, y === u - 1 ? 1 : y === u - 2 && x % 4 === 1 ? 4 : (y + (x >> 3)) % 5 === 0 ? 2 : 3)); else img.px(x, y, y > 25 ? Wa[2] : Wa[0]); } }
    for (let x = 4; x < W - 4; x += 5) img.px(x, 26, Mi[2]);
  }));
  k.push(mk('pierslab', 'Slab on a squat vault pier', 30, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [6, 5, 4, 4], St); for (let x = 0; x < W; x++) { img.px(x, 4, St[1]); }
    for (const cx of n === 1 ? [8] : [5, W - 6]) {
      bx(img, cx - 6, 5, 12, 3, St, 4); bx(img, cx - 5, 8, 10, 2, St, 3);
      for (let y = 10; y < 26; y++) for (let i = -3; i < 4; i++) img.px(cx + i, y, St[i < -1 ? 1 : i > 1 ? 3 : 2]);
      bx(img, cx - 5, 26, 10, 4, St, 3, { hi: 1 });
      for (let y = 12; y < 24; y += 5) img.px(cx - 2, y, St[1]);
    }
  }));
  k.push(mk('coffin', 'Oak coffin on stone chocks', 26, OL, (img, n, W, T) => {
    // the lid overhangs the body by a pixel, its ends chamfered 2 px
    for (let y = 0; y < 5; y++) for (let x = 0; x < W; x++) { const cham = y === 4 ? 2 : y === 3 ? 1 : 0; if (x < cham || x >= W - cham) continue; img.px(x, y, Wd[y === 0 ? 5 : y === 1 ? 4 : y === 4 ? 1 : 3]); }
    for (let x = 1; x < W - 1; x++) for (let y = 5; y < 15; y++) img.px(x, y, Wd[y === 5 ? 0 : y > 12 ? 1 : 2]);
    for (let x = 1; x < W - 1; x++) img.px(x, 8, Wd[3]);
    for (let x = 3; x < W - 3; x += 5) { img.px(x, 2, I[4]); img.px(x + 1, 2, I[2]); }
    for (const x of [4, W - 5]) for (let y = 5; y < 15; y++) img.px(x, y, Wd[1]);
    for (const cx of [5, W - 6]) for (let y = 15; y < 26; y++) for (let i = -3; i < 4; i++) img.px(cx + i, y, y === 15 ? St[3] : i < -1 ? St[1] : i > 1 ? St[3] : St[2]);
  }));
  k.push(mk('bonedeck', 'Planks on stacked leg bones', 24, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3, 2], Wd); for (let x = 0; x < W; x++) if (x % 16 === 11) img.px(x, 1, Wd[2]);
    for (const cx of n === 1 ? [8] : [3, W - 4]) { const w = n === 1 ? 12 : 6; for (let r = 0; r < 4; r++) { const y = 5 + r * 4; for (let i = 0; i < w; i++) for (let j = 0; j < 4; j++) { const x = cx - (w >> 1) + i; img.px(x, y + j, idx(Bn, (j === 0 ? 1 : j === 3 ? 0 : 0 + (i > w - 3 ? 1 : 0))) ); } } }
    for (let x = 0; x < W; x++) { if (n > 1 && x > 8 && x < W - 8) { img.px(x, 5, Dp[1]); img.px(x, 6, Dp[0]); } }
  }));
  k.push(mk('rootledge', 'Root shelf grown into rock', 20, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3, 3], Bk); for (let x = 0; x < W; x++) { if (x % 7 < 3) img.px(x, 1, Bk[3]); }
    for (let x = 0; x < W; x++) { const d = 2 + Math.round(Math.abs(Math.sin(x / 4.2)) * 1.5); for (let y = 4; y < 4 + d; y++) img.px(x, y, Bk[y === 4 ? 2 : 1]); img.px(x, 4 + d, Bk[0]); }
    for (const cx of [0, W - 6]) for (let y = 3; y < 20; y++) for (let i = 0; i < 6; i++) { const e = cx === 0 ? i : 5 - i; if (y < 10 + e * 2) img.px(cx + i, y, y < 4 ? Bk[4] : St[(y + i) % 5 === 0 ? 1 : 2 + (e > 2 ? 0 : 1)]); }
  }));
  return k;
}
