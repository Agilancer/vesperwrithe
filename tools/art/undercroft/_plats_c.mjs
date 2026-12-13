// The Undercroft's ledges, part C: loose brick, an earth shelf on pit props, a cistern coping, a butcher's block, wicker baskets, a platform scale, a pierced-tin meat safe, ice in straw.
import { Shape, render, box, mk, slab, fillR, gl, rc, jt, idx, hash, E, Z, HP, bev, up, dn } from './_plats_kit.mjs';
const WD = E.wood, IR = E.iron, EA = E.earth, HL = E.hall, ST = E.stone, CP = E.carpet, RG = Z.ragB, FC = Z.fleshC, BN = Z.bone, GM = Z.gambeson, DP = E.deep, GR = E.grass, ICE = E.ice;
const OAK = [5, 4, 4, 3, 2];

export function partC() {
  const kinds = [];
  // 17. a fallen heap of vault brick: a bed of mortar-crusted bricks laid flat on top, the loose ones tumbled below, whole, broken, and on edge
  kinds.push(mk('brick_rubble', 'Heap of fallen brick', 22, HL[0], (img, n, W, T) => {
    for (let y = 0; y < 22; y++) for (let x = 0; x < W; x++) { const prof = 14 + Math.round(5 * Math.sin(x * 0.45) + 3 * Math.sin(x * 1.1 + 1)) ; if (y > 8 && y > prof + 3) continue; const row = Math.floor(y / 4), bx = (x + row * 5) % 9, hv = hash(Math.floor((x + row * 5) / 9), row, 6); let t = 4 + (hv < 0.3 ? -1 : hv > 0.75 ? 1 : 0); if (y % 4 === 3 || bx === 8) t = 1; else if (y % 4 === 0) t += 1; if (y === 0) t = 4; if (hv > 0.9 && y > 6) t = 5 - (y % 4); img.px(x, y, idx(HL, t)); }
    T((x0, role, t) => { rc(img, x0 + 2 + t % 3 * 3, 17, 3, 2, ST[2]); img.px(x0 + 4, 16, BN[1]); });
  }));
  // 18. a shelf of packed earth held by pit props: vertical lagging boards behind, a squared prop with a wedge, a cap-piece under the lip
  kinds.push(mk('prop_shelf', 'Earth shelf on pit props', 30, EA[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 3, 2], EA, (x, y) => (hash(x >> 2, y, 3) > 0.8 ? -1 : 0));
    for (let y = 5; y < 30; y++) for (let x = 0; x < W; x++) { const lx = x % 8; img.px(x, y, idx(WD, 1 + (lx === 0 ? -1 : lx === 7 ? 1 : 0) + (hash(x >> 3, 4, 3) > 0.6 ? 1 : 0) - (y < 8 ? 1 : 0))); }
    T((x0) => { rc(img, x0 + 6, 5, 5, 2, WD[2]); rc(img, x0 + 6, 5, 5, 1, WD[4]); for (let y = 7; y < 30; y++) { img.px(x0 + 7, y, WD[3]); img.px(x0 + 8, y, WD[4]); img.px(x0 + 9, y, WD[2]); } rc(img, x0 + 6, 26, 5, 4, WD[1]); rc(img, x0 + 10, 22, 2, 4, WD[3]); img.px(x0 + 11, 22, WD[5]); });
    for (let x = 0; x < W; x++) { img.px(x, 5, EA[1]); }
  }));
  // 19. the coping of a cistern: pale limestone slabs on a wall of damp ashlar, moss in the joints, a green-stained overflow pipe on the middle tile
  kinds.push(mk('cistern_coping', 'Cistern coping, mossed', 18, ST[0], (img, n, W, T) => {
    slab(img, n, [6, 5, 5, 4], ST, jt);
    for (let y = 4; y < 18; y++) for (let x = 0; x < W; x++) { const c = Math.floor((y - 4) / 7), ly = (y - 4) % 7, lx = (x + c * 8) % 16; let t = 3 + (hash(Math.floor((x + c * 8) / 16), c, 2) < 0.3 ? -1 : 0) - (y > 12 ? 1 : 0); if (ly === 6 || lx === 15) t = 1; else if (ly === 0) t += 1; let col = idx(ST, t); if (y > 11 && (ly === 6 || lx === 15) ) col = GR[1]; if (y > 13 && hash(x >> 1, y >> 1, 5) > 0.7) col = GR[2]; img.px(x, y, col); }
    T((x0, role) => { if (role === 'c' || role === 's') { rc(img, x0 + 5, 7, 6, 4, IR[2]); rc(img, x0 + 5, 7, 6, 1, IR[4]); rc(img, x0 + 6, 8, 4, 2, DP[0]); for (let y = 11; y < 17; y++) { img.px(x0 + 7, y, E.verdigris[2]); img.px(x0 + 8, y, E.verdigris[1]); } } });
  }));
  // 20. a butcher's block: a slab of glued end-grain strips, cleaver scars, a worn dip, on stout splayed legs with a low shelf
  kinds.push(mk('butcher_block', "Butcher's block", 32, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 4, 3, 3, 3, 2, 2, 1], WD, (x, y) => (x % 16 === 15 && y > 0 ? -2 : 0));
    for (let y = 1; y < 10; y++) for (let x = 0; x < W; x++) if (x % 3 === 2 && y > 0 && y < 9) img.px(x, y, dn(img.get(x, y), 1));
    T((x0, role, t) => { for (const [a, b] of [[x0 + 3 + t % 2 * 5, 3], [x0 + 9, 6]]) { img.px(a, b, WD[5]); img.px(a + 1, b + 1, WD[1]); }
      if (role === 'w' || role === 's') for (let y = 10; y < 32; y++) rc(img, x0 + 1 + ((y - 10) > 14 ? 0 : 0), y, 5, 1, idx(WD, y > 28 ? 0 : (y - 10) % 22 === 0 ? 4 : 2));
      if (role === 'e' || role === 's') for (let y = 10; y < 32; y++) rc(img, x0 + 10, y, 5, 1, idx(WD, y > 28 ? 0 : 3));
      if (role !== 's') { rc(img, x0, 10, 16, 3, WD[2]); rc(img, x0, 10, 16, 1, WD[4]); rc(img, x0, 25, 16, 3, WD[3]); rc(img, x0, 25, 16, 1, WD[5]); } });
  }));
  // 21. a bank of wicker baskets under a board: woven courses in two tones, a rim ring, a loop handle at the side of each
  kinds.push(mk('basket_bank', 'Wicker basket bank', 28, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt);
    for (let y = 5; y < 28; y++) for (let x = 0; x < W; x++) { const lx = x % 16, pin = y > 22 ? y - 22 : 0; if (lx < 1 + pin || lx > 14 - pin) { img.px(x, y, WD[0]); continue; } const row = Math.floor((y - 5) / 2), wv = ((x + (row % 2) * 2) % 4) < 2; let t = wv ? 4 : 3; if (y < 7 || (y > 18 && y < 20)) t = 5; if (lx > 12) t += 1 - 0; if (lx < 2) t -= 1; img.px(x, y, idx(WD, t - (y > 24 ? 1 : 0))); }
  }));
  // 22. a platform scale: an iron-bound deck, an iron housing with a pivot, the lever arm below, and a cone of iron weights on each tile
  kinds.push(mk('weigh_deck', 'Platform scale', 34, IR[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 2], WD, jt); fillR(img, 0, W, 5, [3], IR);
    for (let y = 6; y < 22; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(IR, y === 6 ? 4 : y > 19 ? 1 : 2 + (x % 16 > 13 ? 1 : 0) - (x % 16 === 0 ? 1 : 0)));
    T((x0, role, t) => { for (const dx of [3, 12]) { img.px(x0 + dx, 9, IR[5]); img.px(x0 + dx + 1, 9, IR[1]); img.px(x0 + dx, 16, IR[5]); }
      for (let k = 0; k < 6; k++) { img.px(x0 + 2 + k * 2, 11 + k, IR[4]); img.px(x0 + 3 + k * 2, 11 + k, IR[3]); }
      for (let y = 22; y < 34; y++) { img.px(x0 + 7, y, IR[3]); img.px(x0 + 8, y, IR[2]); } rc(img, x0 + 3, 31, 10, 3, IR[2]); rc(img, x0 + 3, 31, 10, 1, IR[4]);
      if (t % 2 === 0) { for (let j = 0; j < 4; j++) rc(img, x0 + 1 + j, 22 + j * 2, 5 - j, 2, idx(IR, 3 - (j > 1 ? 1 : 0))); rc(img, x0 + 2, 21, 2, 1, IR[5]); } });
  }));
  // 23. a meat safe: an oak lid, two doors with panels of pierced tin, a turn-button, the feet in saucers of water
  kinds.push(mk('meat_safe', 'Meat safe, pierced tin', 36, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt); fillR(img, 0, W, 5, [2], WD);
    T((x0, role, t) => { rc(img, x0, 6, 16, 26, (i, j) => idx(WD, i < 2 ? 2 : i > 13 ? 4 : 3));
      rc(img, x0 + 2, 8, 12, 21, IR[3]); rc(img, x0 + 2, 8, 12, 1, IR[4]); rc(img, x0 + 2, 28, 12, 1, IR[1]);
      for (let y = 10; y < 27; y += 3) for (let x = x0 + 3 + (y % 6 === 1 ? 0 : 1); x < x0 + 13; x += 2) img.px(x, y, IR[0]);
      rc(img, x0 + 12, 16, 2, 3, WD[2]); img.px(x0 + 12, 16, WD[5]);
      for (const fx of role === 'm' ? [] : [x0 + 1]) { rc(img, fx, 32, 3, 3, WD[2]); rc(img, fx - 1, 35, 5, 1, IR[2]); rc(img, fx, 34, 3, 1, E.water[3]); } });
  }));
  // 24. blocks of cut ice packed in straw: a board over three layers, straw laid between, sawdust at the foot
  kinds.push(mk('icehouse_stack', 'Ice blocks in straw', 34, ICE[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt);
    for (let y = 5; y < 34; y++) for (let x = 0; x < W; x++) { const L = Math.floor((y - 5) / 10), ly = (y - 5) % 10; if (ly >= 8) { img.px(x, y, idx(RG, ly === 8 ? 3 : 2) ); continue; } const lx = (x + (L % 2) * 8) % 16; let t = 3 + (ly < 2 ? 1 : 0) - (ly > 5 ? 1 : 0) + (lx > 12 ? 1 : 0); if (lx === 15 || lx === 0) t = 1; if (hash(Math.floor((x + (L % 2) * 8) / 16), L, 4) > 0.7 && ly > 2 && ly < 5 && lx > 3 && lx < 9) t += 1; img.px(x, y, idx(ICE, t - (y > 28 ? 1 : 0))); }
    T((x0, role, t) => { for (let i = 0; i < 6; i++) img.px(x0 + 2 + i * 2, 13 + (i % 2), RG[3]); });
  }));
  return kinds;
}
