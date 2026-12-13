// The Undercroft's ledges, round 2 (critic B): seven redrawn (they replace the earlier kinds of the same key) and the ice and funnels toned.
import { Shape, render, box, cyl, mk, slab, fillR, rc, jt, idx, hash, E, Z, HP, eyes, dn } from './_plats_kit.mjs';
const WD = E.wood, IR = E.iron, ST = E.stone, RG = Z.ragB, FC = Z.fleshC, BN = Z.bone, GM = Z.gambeson, LE = HP.leather, CP = E.carpet, DP = E.deep;
const OAK = [5, 4, 4, 3, 2], HUNG = [5, 4, 3, 3, 2, 1];

export function partF() {
  const k = [];
  // two clear bales, tied: flat straw lines along each, two cords, the cut ends bristling at the sides
  k.push(mk('straw_bales', 'Straw bales, corded', 30, RG[0], (img, n, W, T) => {
    for (let y = 0; y < 30; y++) for (let x = 0; x < W; x++) { const ly = y % 15; if (ly === 14) { img.px(x, y, RG[0]); continue; } let t = 3 - (ly > 10 ? 1 : 0) + (ly === 0 ? 1 : 0); if (ly % 3 === 1 && hash(Math.floor(x / 7), y, 3) > 0.3) t -= 1; else if (ly % 3 === 2 && hash(Math.floor(x / 5), y, 4) > 0.6) t += 1; img.px(x, y, idx(RG, y === 0 ? 3 : t)); }
    T((x0) => { for (const by of [0, 15]) for (const cx of [x0 + 3, x0 + 11]) for (let y = by + (by ? 0 : 1); y < by + 14; y++) { img.px(cx, y, WD[2]); img.px(cx + 1, y, WD[3]); } rc(img, x0, 3, 1, 4, RG[3]); rc(img, x0 + 15, 20, 1, 4, RG[1]); });
  }));
  // a lipped bin: boards with a rail on top and a sloping heap of grain (a ramp of gold-tan) running off the lip at the middle tile
  k.push(mk('grain_bin', 'Grain bin with spilling heap', 34, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt);
    for (let y = 5; y < 31; y++) for (let x = 0; x < W; x++) { const j = (y - 5) % 5; img.px(x, y, j === 4 ? WD[0] : idx(WD, j === 0 ? 4 : 3 - (j > 2 ? 1 : 0) + (hash(x >> 4, (y - 5) / 5 | 0, 4) > 0.7 ? 1 : 0))); }
    for (let x = 0; x < W; x++) { img.px(x, 31, WD[1]); img.px(x, 32, WD[0]); img.px(x, 33, WD[0]); }
    T((x0, role, t) => { for (let y = 5; y < 33; y++) { img.px(x0, y, WD[1]); img.px(x0 + 15, y, WD[4]); }
      if (t % 2 === 0) { for (let x = 0; x < 16; x++) { const top = 15 + Math.round(Math.max(0, x - 3) * 0.75) - (x < 3 ? 0 : 0); for (let y = top; y < 33; y++) img.px(x0 + x, y, idx(FC, y === top ? 4 : y < top + 3 ? 3 : 2) ); } rc(img, x0 + 2, 8, 12, 5, DP[0]); } }); 
  }));
  // a real ham: a haunch that tapers to a knuckle and a shank, a twine loop, a band of fat, hung on a cord
  const ham = (img, cx, y0, W) => { rc(img, cx, y0, 1, 4, RG[2]); rc(img, cx - 1, y0 + 3, 3, 1, RG[1]);
    const sh = new Shape(W, 40); sh.poly([[cx - 1, y0 + 4], [cx + 2, y0 + 4], [cx + 3, y0 + 10], [cx + 6, y0 + 14], [cx + 7, y0 + 20], [cx + 4, y0 + 25], [cx - 3, y0 + 25], [cx - 6, y0 + 20], [cx - 5, y0 + 14], [cx - 2, y0 + 10]], 1); render(img, sh, { 1: { R: LE, b: 3, mode: 'ball' } });
    rc(img, cx - 1, y0 + 4, 3, 2, BN[1]); img.px(cx - 1, y0 + 6, BN[2]); for (let x = cx - 5; x < cx + 6; x++) { img.px(x, y0 + 21, FC[3]); img.px(x, y0 + 22, FC[2]); } rc(img, cx - 3, y0 + 14, 7, 1, RG[1]); img.px(cx + 3, y0 + 15, RG[3]); };
  k.push(mk('ham_beam', 'Ham beam', 36, WD[0], (img, n, W, T) => {
    slab(img, n, HUNG, WD, (x, y) => (y === 2 && x % 16 === 9 ? -1 : 0)); eyes(img, W, 1);
    T((x0, role, t) => { const cx = x0 + 8; if (t % 3 !== 1) ham(img, cx, 6, W); else { for (let i = 0; i < 6; i++) { const u = (i + 0.5) / 6, x = x0 + 1 + u * 14, y = 8 + Math.sin(u * Math.PI) * 7, sh = new Shape(W, 36); sh.ell(x, y, 2.8, 2, 1); render(img, sh, { 1: { R: LE, b: 3 - (i % 2), mode: 'ball' } }); } rc(img, x0 + 1, 5, 1, 4, RG[2]); rc(img, x0 + 14, 5, 1, 4, RG[2]); } });
  }, { chain: true }));
  // slate tablets in oak frames under a rail: chalk tallies, a hook, the board pegged to a plank
  k.push(mk('slate_larder', 'Slate tally boards', 24, ST[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2], WD, jt);
    T((x0, role, t) => { rc(img, x0 + 1, 5, 14, 17, (i, j) => idx(WD, i === 0 || j === 0 ? 4 : i === 13 || j === 16 ? 1 : 2)); rc(img, x0 + 3, 7, 10, 13, (i, j) => idx(ST, j === 0 || i === 0 ? 1 : 2 + (hash(i, j, t) > 0.88 ? 1 : 0)));
      if (t % 2 === 0) { for (let g = 0; g < 2; g++) { for (let q = 0; q < 4; q++) rc(img, x0 + 4 + q * 2, 9 + g * 5, 1, 4, BN[2]); for (let q = 0; q < 8; q++) img.px(x0 + 4 + q, 12 - q * 0.3 + g * 5, BN[1]); } } else { rc(img, x0 + 4, 9, 7, 1, BN[1]); rc(img, x0 + 4, 12, 5, 1, BN[1]); rc(img, x0 + 4, 15, 8, 1, BN[0]); img.px(x0 + 8, 20, IR[4]); img.px(x0 + 8, 21, IR[3]); img.px(x0 + 9, 22, IR[3]); } });
  }));
  // a limestone ring: pale coping with a worn lip, courses of cut limestone, a rope groove cut in the coping's face, an iron ring in a staple
  k.push(mk('well_curb', 'Limestone well curb, rope groove', 30, GM[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 3, 2], GM, jt);
    for (let y = 5; y < 27; y++) for (let x = 0; x < W; x++) { const c = Math.floor((y - 5) / 7), ly = (y - 5) % 7, lx = (x + c * 8) % 16, u = x / W; let t = 2 + (hash(Math.floor((x + c * 8) / 16), c, 3) < 0.3 ? -1 : 0) + (u > 0.66 ? 1 : u < 0.25 ? -1 : 0); if (ly === 6 || lx === 15) t = 0; else if (ly === 0) t += 1; img.px(x, y, idx(GM, t)); }
    for (let x = 0; x < W; x++) { img.px(x, 27, GM[3]); img.px(x, 28, GM[1]); img.px(x, 29, GM[0]); }
    T((x0, role, t) => { for (let y = 3; y < 12; y++) { img.px(x0 + 6 + (y > 8 ? 1 : 0), y, GM[0]); img.px(x0 + 7 + (y > 8 ? 1 : 0), y, GM[1]); img.px(x0 + 8, y, RG[2]); }
      if (t % 3 === 1) { rc(img, x0 + 7, 14, 2, 2, IR[3]); for (let a = 0; a < 12; a++) { const an = a / 12 * 6.283; img.px(x0 + 8 + Math.cos(an) * 3, 20 + Math.sin(an) * 3, a < 6 ? IR[4] : IR[2]); } } });
  }));
  // lead-lined cistern edge: grey lead sheet rolled over the lip, nailed, with a drain spout of lead every other tile
  k.push(mk('cistern_coping', 'Lead-lined cistern edge, spouts', 20, IR[0], (img, n, W, T) => {
    slab(img, n, [3, 3, 2, 2, 2], IR, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    for (let y = 5; y < 20; y++) for (let x = 0; x < W; x++) { const j = (y - 5); img.px(x, y, idx(ST, 3 + (j < 2 ? 1 : 0) - (j > 11 ? 1 : 0) + (hash(x >> 3, y >> 3, 4) > 0.8 ? 1 : 0) - (x % 16 === 0 ? 1 : 0))); }
    for (let x = 1; x < W; x += 4) { img.px(x, 6, IR[5]); }
    T((x0, role, t) => { if (t % 2 === 0) { rc(img, x0 + 4, 9, 8, 4, IR[3]); rc(img, x0 + 4, 9, 8, 1, IR[5]); rc(img, x0 + 5, 13, 6, 2, IR[2]); rc(img, x0 + 6, 10, 4, 2, DP[0]); for (let y = 15; y < 20; y++) { img.px(x0 + 7, y, E.verdigris[2]); img.px(x0 + 8, y, E.verdigris[1]); } } });
  }));
  // blocks of ice in a dull slate-blue, straw laid between
  k.push(mk('icehouse_stack', 'Ice blocks in straw', 34, ST[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt);
    for (let y = 5; y < 34; y++) for (let x = 0; x < W; x++) { const L = Math.floor((y - 5) / 10), ly = (y - 5) % 10; if (ly >= 8) { img.px(x, y, idx(RG, ly === 8 ? 3 : 2)); continue; } const lx = (x + (L % 2) * 8) % 16; let t = 3 + (ly < 2 ? 1 : 0) - (ly > 5 ? 1 : 0) + (lx > 12 ? 1 : 0); if (lx === 15 || lx === 0) t = 1; img.px(x, y, idx(ST, t - (y > 28 ? 1 : 0))); }
    T((x0) => { for (let i = 0; i < 6; i++) img.px(x0 + 2 + i * 2, 13 + (i % 2), RG[3]); });
  }));
  // wide short funnels of tin and cups
  k.push(mk('funnel_beam', 'Funnel and tasting-cup beam', 30, WD[0], (img, n, W, T) => {
    slab(img, n, HUNG, WD, jt); eyes(img, W, 1);
    T((x0, role, t) => { const cx = x0 + 8; rc(img, cx - 1, 6, 3, 2, WD[4]); rc(img, cx, 8, 1, 2, RG[2]);
      if (t % 2 === 0) { const sh = new Shape(W, 30); sh.poly([[cx - 6, 11], [cx + 6, 11], [cx + 6, 13], [cx + 3, 21], [cx - 3, 21], [cx - 6, 13]], 1); render(img, sh, { 1: cyl(IR, 4, { hi: 1, lo: 0 }) }); rc(img, cx - 6, 11, 12, 1, IR[5]); rc(img, cx - 3, 21, 7, 2, IR[2]); }
      else { rc(img, cx, 10, 1, 4, IR[3]); const sh = new Shape(W, 30); sh.poly([[cx - 4, 14], [cx + 4, 14], [cx + 3, 20], [cx - 3, 20]], 1); render(img, sh, { 1: cyl(IR, 4, { hi: 1, lo: 1 }) }); rc(img, cx - 4, 14, 9, 1, IR[5]); rc(img, cx - 3, 20, 7, 1, IR[1]); } });
  }, { chain: true }));
  return k;
}
