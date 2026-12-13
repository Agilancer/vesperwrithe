// Oubliette ledges, part C: iron and hung work (10). 21 girder 22 gratehung (chain) 23 draincover 24 ironlanding 25 cageroof (chain)
// 26 cagefloor (chain) 27 sewerpipe 28 winchdrum 29 bracketshelf 30 hurdlebridge
import { mk, fillR, bx, idx, hash, E, Z, HP } from './_plats_kit.mjs';
const St = E.stone, Dp = E.deep, I = E.iron, Wd = E.wood, Ru = HP.rust, Bk = E.bark, Rg = Z.ragB, Mi = E.mist, OL = E.deep[0];
const eye = (img, x, y) => { img.px(x, y, I[5]); img.px(x + 1, y, I[4]); img.px(x, y + 1, I[2]); img.px(x + 1, y + 1, I[3]); };

export function partC() {
  const k = [];
  k.push(mk('girder', 'Rusted beam on corbels', 22, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4, 5, 3, 3, 2, 3, 4, 2, 1], I); for (let x = 0; x < W; x++) { img.px(x, 0, I[5]); img.px(x, 1, I[4]); }
    for (let x = 0; x < W; x++) { img.px(x, 6, I[3]); img.px(x, 7, I[1]); }
    T((x0) => { for (const dx of [3, 11]) { img.px(x0 + dx, 2, I[5]); img.px(x0 + dx + 1, 2, I[3]); } });
    for (let x = 0; x < W; x += 5) if (hash(x, 1, 3) < 0.6) { for (let j = 0; j < 3; j++) img.px(x, 3 + j, Ru[j === 0 ? 1 : 0]); }
    for (let x = 6; x < W - 5; x += 13) { img.px(x, 7, Ru[0]); img.px(x + 1, 7, Ru[1]); img.px(x + 1, 8, Ru[0]); }
    for (const cx of [0, W - 7]) for (let y = 8; y < 22; y++) for (let i = 0; i < 7; i++) { const e = cx === 0 ? i : 6 - i; if (y - 8 < 14 - e * 2) img.px(cx + i, y, St[y === 8 ? 4 : (i + y) % 5 === 0 ? 1 : i > 3 ? 4 : 2 + (i > 1 ? 1 : 0)]); }
  }));
  k.push(mk('gratehung', 'Barred grating on chains', 11, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3], I); fillR(img, 0, W, 8, [3, 2, 1], I);
    for (let x = 0; x < W; x++) for (let y = 3; y < 8; y++) img.px(x, y, x % 4 < 2 ? I[x % 4 === 1 ? 4 : 3] : I[0]);
    for (const x of [0, W - 2]) for (let y = 0; y < 11; y++) for (let i = 0; i < 2; i++) img.px(x + i, y, I[i ? 4 : 2]);
    for (const x of [2, W - 5]) eye(img, x, 1);
    for (let x = 6; x < W - 4; x += 16) { img.px(x, 5, Ru[1]); img.px(x + 1, 6, Ru[0]); }
  }, { chain: true }));
  k.push(mk('draincover', 'Slotted drain cover in a kerb', 18, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3], I);
    for (let x = 0; x < W; x++) if (x % 6 > 1) { img.px(x, 1, Dp[0]); img.px(x, 2, Dp[0]); } else img.px(x, 1, I[4]);
    for (let x = 0; x < W; x++) { img.px(x, 3, I[1]); img.px(x, 4, St[2]); }
    for (let x = 0; x < W; x++) for (let y = 5; y < 8; y++) img.px(x, y, St[y === 5 ? 4 : 3]);
    for (const cx of [0, W - 4]) for (let y = 0; y < 18; y++) for (let i = 0; i < 4; i++) if (y > 3) img.px(cx + i, y, St[i === 3 ? 4 : i === 0 ? 2 : 3]);
    for (let y = 8; y < 18; y++) for (let x = 4; x < W - 4; x++) img.px(x, y, (x + y) % 9 === 0 ? Mi[0] : Dp[0]);
    for (let y = 8; y < 18; y += 2) img.px(W >> 1, y, Mi[1]);
  }));
  k.push(mk('ironlanding', 'Plate landing on angle-iron truss', 26, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3, 2], I); for (let x = 0; x < W; x++) if (x % 8 === 2 || x % 8 === 3) img.px(x, 1, I[5]);
    for (let x = 0; x < W; x++) { img.px(x, 4, I[1]); img.px(x, 5, I[3]); img.px(x, 6, I[0]); }
    for (let x = 3; x < W; x += 8) { img.px(x, 5, I[5]); img.px(x + 1, 5, I[2]); }
    const left = (x0, dir) => { for (let t = 0; t < 16; t++) { const x = x0 + dir * t * 0.5, y = 7 + t; img.px(Math.round(x), y, I[4]); img.px(Math.round(x) + dir, y, I[2]); } for (let y = 7; y < 24; y++) img.px(x0 - (dir > 0 ? 1 : -1), y, I[3]); };
    left(1, 1); left(W - 2, -1);
    for (let y = 22; y < 26; y++) for (const cx of [0, W - 4]) for (let i = 0; i < 4; i++) img.px(cx + i, y, St[2 + (i > 2 ? 2 : 0)]);
    if (n >= 3) for (let t = 0; t < 10; t++) img.px(W / 2 - 5 + t, 7 + (t < 5 ? t : 10 - t), I[3]);
  }));
  k.push(mk('cageroof', 'Gibbet cage roof and bars', 30, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3, 2, 1], I); for (let x = 0; x < W; x++) if (x % 8 === 3) img.px(x, 1, I[5]);
    T((x0) => { for (const dx of [2, 7, 12]) for (let y = 5; y < 28; y++) { img.px(x0 + dx, y, I[3]); img.px(x0 + dx + 1, y, I[1]); }
      for (let y = 5; y < 28; y++) for (let x = x0 + 3; x < x0 + 7; x++) img.px(x, y, Dp[0]);
      for (let y = 5; y < 28; y++) for (let x = x0 + 9; x < x0 + 12; x++) img.px(x, y, Dp[0]); });
    for (const y of [10, 19]) for (let x = 0; x < W; x++) { img.px(x, y, I[4]); img.px(x, y + 1, I[2]); }
    for (let x = 0; x < W; x++) { img.px(x, 28, I[2]); img.px(x, 29, I[0]); }
    for (const x of [2, W - 5]) eye(img, x, 3);
  }, { chain: true }));
  k.push(mk('cagefloor', 'Hung cage floor, riveted bowl', 18, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [5, 4, 3, 2], I);
    for (let x = 0; x < W; x++) { const d = Math.min(x, W - 1 - x), depth = Math.min(11, 3 + d); for (let y = 4; y < 4 + depth && y < 18; y++) img.px(x, y, idx(I, y > 12 ? 1 : x > W - 5 ? 4 : 2 + (y < 7 ? 1 : 0))); }
    for (let x = 4; x < W - 3; x += 8) for (let y = 5; y < 14; y++) if (y % 3) img.px(x, y, I[1]);
    for (let x = 3; x < W - 2; x += 6) { img.px(x, 6, I[5]); img.px(x + 1, 6, I[3]); }
    for (const x of [2, W - 5]) eye(img, x, 1);
  }, { chain: true }));
  k.push(mk('sewerpipe', 'Cast-iron pipe, strapped to cradle posts', 24, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let y = 0; y < 14; y++) { const u = y / 13; img.px(x, y, idx(I, y === 0 ? 5 : u < 0.25 ? 4 : u < 0.55 ? 3 : u < 0.8 ? 2 : 1)); }
    T((x0) => { for (const dx of [0, 15]) for (let y = 0; y < 14; y++) img.px(x0 + dx, y, I[y < 2 ? 4 : 1]); for (let y = 1; y < 13; y += 4) { img.px(x0 + 3, y, I[5]); img.px(x0 + 4, y, I[3]); } });
    for (let x = 4; x < W - 3; x += 11) for (let j = 3; j < 9; j++) img.px(x, j, Ru[j % 2]);
    for (const cx of n === 1 ? [8] : [5, W - 6]) {
      for (let y = 0; y < 14; y++) for (let i = -2; i < 3; i++) img.px(cx + i, y, y === 0 ? I[5] : i === 2 ? I[4] : i === -2 ? I[1] : I[2]);   // the strap round the pipe
      img.px(cx - 3, 4, I[5]); img.px(cx + 3, 4, I[5]); img.px(cx - 3, 9, I[5]); img.px(cx + 3, 9, I[5]);                                   // its bolts
      for (let y = 14; y < 24; y++) for (let i = -4; i < 5; i++) img.px(cx + i, y, y === 14 ? Wd[4] : Wd[i < -2 ? 1 : i > 2 ? 4 : 3]);   // the oak cradle post
      for (let i = -5; i < 6; i++) { img.px(cx + i, 22, I[3]); img.px(cx + i, 23, I[1]); } img.px(cx - 3, 22, I[5]); img.px(cx + 3, 22, I[5]);   // its iron foot plate and bolts
    }
  }));
  k.push(mk('winchdrum', 'Oak winch drum on bearing posts', 24, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let y = 0; y < 14; y++) { const u = y / 13; img.px(x, y, idx(Wd, y === 0 ? 5 : u < 0.3 ? 4 : u < 0.6 ? 3 : u < 0.85 ? 2 : 1)); }
    // chain wound on the drum, link by link
    for (let x = 5; x < W - 5; x += 3) { for (let y = 1; y < 13; y++) img.px(x, y, I[y < 4 ? 4 : y < 9 ? 3 : 1]); img.px(x + 1, 6, I[2]); }
    // iron end plates with the axle stub through them
    for (const x of [0, W - 3]) { for (let y = 0; y < 14; y++) for (let i = 0; i < 3; i++) img.px(x + i, y, I[y < 1 ? 5 : i === 2 ? 4 : i === 0 ? 2 : 3]); }
    // ratchet wheel at the left, pawl on the post
    for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) { const d = Math.hypot(x, y), a = Math.atan2(y, x), tooth = d < 5.6 && d > 3 + (Math.cos(a * 6) > 0.4 ? 1.3 : 0); if (d < 4.4 || (d < 5.6 && Math.cos(a * 6) > 0.4)) img.px(5 + x, 7 + y, d < 2 ? Wd[0] : I[x - y > 2 ? 4 : 2]); }
    for (const cx of [3, W - 6]) { for (let y = 14; y < 24; y++) for (let i = 0; i < 5; i++) img.px(cx + i, y, Wd[i === 0 ? 1 : i === 4 ? 4 : 3]); for (let i = 0; i < 6; i++) { img.px(cx - 1 + i, 12, I[i === 5 ? 3 : 4]); img.px(cx - 1 + i, 13, I[2]); } img.px(cx + 1, 17, I[4]); img.px(cx + 3, 20, I[4]); }
    for (let i = 0; i < 4; i++) { img.px(9 + i, 14 + i, I[4]); img.px(10 + i, 14 + i, I[2]); }
  }));
  k.push(mk('bracketshelf', 'Plank shelf on wall knees', 24, OL, (img, n, W, T) => {
    for (let x = 0; x < W; x++) for (let y = 0; y < 5; y++) img.px(x, y, idx(Wd, y === 0 ? 5 : y === 4 ? 2 : 4)); for (let x = 0; x < W; x++) if (x % 16 === 15) for (let y = 0; y < 5; y++) img.px(x, y, Wd[0]);
    for (const x0 of n === 1 ? [0] : [0, W - 8]) for (let t = 0; t < 16; t++) { const x = x0 + (x0 === 0 ? 1 : 6) + (x0 === 0 ? t * 0.45 : -t * 0.45); img.px(Math.round(x), 5 + t, Wd[3]); img.px(Math.round(x) + 1, 5 + t, Wd[4]); img.px(Math.round(x) - 1, 5 + t, Wd[1]); }
    for (const x of n === 1 ? [0] : [0, W - 3]) for (let y = 5; y < 24; y++) for (let i = 0; i < 3; i++) img.px(x + i, y, Wd[i === 0 ? 1 : i === 2 ? 3 : 2]);
    for (let y = 8; y < 12; y++) img.px(W >> 1, y, I[3]);
  }));
  k.push(mk('hurdlebridge', 'Wattle hurdle on log stringers', 20, OL, (img, n, W, T) => {
    for (let y = 0; y < 5; y++) for (let x = 0; x < W; x++) { const o = ((x >> 2) + (y >> 1)) & 1; img.px(x, y, idx(Wd, y === 0 ? 4 : o ? 3 : 2)); }
    for (let x = 0; x < W; x++) img.px(x, 5, Wd[0]);
    for (const x of [1, W - 4]) for (let y = 4; y < 20; y++) for (let i = 0; i < 3; i++) img.px(x + i, y, Bk[i === 2 ? 4 : i === 0 ? 1 : 3]);
    for (let x = 0; x < W; x++) for (let y = 7; y < 12; y++) { const u = (y - 7) / 4; img.px(x, y, idx(Bk, u < 0.3 ? 4 : u < 0.7 ? 3 : 2)); }
    for (let x = 5; x < W - 5; x += 6) { img.px(x, 12, Rg[3]); img.px(x, 13, Rg[1]); }
  }));
  return k;
}
