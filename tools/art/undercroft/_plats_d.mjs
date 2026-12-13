// The Undercroft's ledges, part D: mushroom beds, a crock bank, and the first four hung from the vault (ham beam, hoist sling, bell yoke, funnel beam); part E (extras) is below.
import { Shape, render, box, cyl, mk, slab, fillR, gl, rc, jt, idx, hash, E, Z, HP, eyes, bev, up, dn, bellG } from './_plats_kit.mjs';
const WD = E.wood, IR = E.iron, EA = E.earth, HL = E.hall, ST = E.stone, CP = E.carpet, RG = Z.ragB, FC = Z.fleshC, BN = Z.bone, GM = Z.gambeson, DP = E.deep, BZ = E.bronze, LE = HP.leather;
const OAK = [5, 4, 4, 3, 2], HUNG = [5, 4, 3, 3, 2, 1];
const ball = { mode: 'ball' };

export function partD() {
  const kinds = [];
  // 25. mushroom beds: trays of black compost on posts under a board, pale button mushrooms along the front lip of each tray
  kinds.push(mk('mushroom_beds', 'Mushroom beds in trays', 30, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt);
    for (const ty of [6, 18]) for (let y = ty; y < ty + 10; y++) for (let x = 0; x < W; x++) { const k = y - ty; img.px(x, y, k < 3 ? idx(EA, 1 + (hash(x >> 1, y, 4) > 0.7 ? 1 : 0)) : idx(WD, k === 3 ? 4 : k > 8 ? 1 : 3)); }
    for (let x = 0; x < W; x++) { img.px(x, 28, WD[1]); img.px(x, 29, WD[0]); }
    T((x0, role, t) => { for (const [ty, o] of [[6, 0], [18, 3]]) for (const dx of [2 + o % 5, 8 + (t + o) % 3]) { const mx = x0 + dx, my = ty + 2; rc(img, mx, my - 1, 4, 1, BN[1]); rc(img, mx - 1, my, 6, 1, BN[2]); rc(img, mx + 1, my - 2, 2, 1, BN[1]); rc(img, mx + 1, my + 1, 2, 1, EA[3]); img.px(mx + 3, my - 1, BN[2]); }
      if (role !== 'm') { rc(img, role === 'e' ? x0 + 13 : x0 + 1, 5, 2, 25, (i) => WD[i ? 4 : 2]); } });
  }));
  // 26. a bank of salt-glazed crocks under a slate: banded bodies, a rim, a wooden lid with a stone on it, a glaze run, a bell stencilled on some
  kinds.push(mk('crock_bank', 'Stoneware crock bank', 30, FC[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2], ST, jt);
    const sh = new Shape(W, 30);
    T((x0) => { sh.poly([[x0 + 2, 5], [x0 + 13, 5], [x0 + 14, 9], [x0 + 15, 15], [x0 + 14, 25], [x0 + 12, 29], [x0 + 3, 29], [x0 + 1, 25], [x0, 15], [x0 + 1, 9]], 1); });
    render(img, sh, { 1: cyl(FC, 3, { hi: 0, lo: 0 }) });
    T((x0, role, t) => { for (let x = x0 + 1; x < x0 + 15; x++) { img.px(x, 11, FC[1]); img.px(x, 12, FC[1]); img.px(x, 24, FC[1]); }
      for (let y = 13; y < 22; y++) img.px(x0 + 4 + (t % 3) * 2, y, dn(img.get(x0 + 4 + (t % 3) * 2, y), 1));
      if (t % 2 === 0) gl(img, x0 + 6, 15, '..xx..|.xxxx.|xxxxxx|xxxxxx|......|..xx..', { x: FC[0] });
      rc(img, x0 + 3, 5, 10, 2, WD[3]); rc(img, x0 + 3, 5, 10, 1, WD[4]); });
  }));
  // 27. a smoke-black beam, hung: a ham on a cord from each third tile, a festoon of sausages, a pair of stockfish
  kinds.push(mk('ham_beam', 'Ham beam', 36, WD[0], (img, n, W, T) => {
    slab(img, n, HUNG, WD, (x, y) => (y === 2 && x % 16 === 9 ? -1 : 0)); eyes(img, W, 1);
    T((x0, role, t) => { const k = t % 3, cx = x0 + 8;
      if (k === 0) { rc(img, cx, 6, 1, 4, RG[2]); const sh = new Shape(W, 36); sh.ell(cx + 0.5, 20, 5.2, 9.8, 1); sh.rect(cx - 1, 10, 3, 3, 2); render(img, sh, { 1: { R: LE, b: 3, mode: 'ball' }, 2: cyl(BN, 2) }); rc(img, cx - 3, 18, 7, 1, RG[1]); rc(img, cx - 3, 23, 7, 1, RG[1]); rc(img, cx - 2, 26, 3, 3, FC[3]); }
      else if (k === 1) { for (let i = 0; i < 6; i++) { const u = (i + 0.5) / 6, x = x0 + 1 + u * 14, y = 8 + Math.sin(u * Math.PI) * 7; const sh = new Shape(W, 36); sh.ell(x, y, 2.8, 2, 1); render(img, sh, { 1: { R: LE, b: 3 - (i % 2), mode: 'ball' } }); } rc(img, x0 + 1, 5, 1, 4, RG[2]); rc(img, x0 + 14, 5, 1, 4, RG[2]); }
      else { for (const fx of [cx - 4, cx + 1]) { rc(img, fx + 1, 6, 1, 4, RG[2]); const sh = new Shape(W, 36); sh.ell(fx + 1.5, 19, 2.7, 8.5, 1); render(img, sh, { 1: { R: GM, b: 2, mode: 'ball' } }); } } });
  }, { chain: true }));
  // 28. a platform slung from rope falls: two planks, rope bridles round each end with splices and an iron thimble, lashings along the plank
  kinds.push(mk('hoist_sling', 'Rope-slung platform', 22, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 2, 1], WD, jt); eyes(img, W, 1);
    for (let x = 0; x < W; x++) { img.px(x, 6, WD[2]); img.px(x, 7, WD[3]); img.px(x, 8, WD[1]); }
    T((x0, role, t) => { for (const x of [x0 + 5, x0 + 10]) { rc(img, x, 5, 2, 5, RG[3]); img.px(x, 5, RG[2]); img.px(x + 1, 7, RG[1]); img.px(x, 9, RG[1]); } });
    for (const [x0, d] of [[0, 1], [W - 8, -1]]) { for (let k = 0; k < 16; k++) { const y = 9 + k; img.px(x0 + 1 + (d > 0 ? k >> 2 : 7 - (k >> 2)), y > 21 ? 21 : y, k % 3 ? RG[3] : RG[2]); } for (let i = 0; i < 8; i++) img.px(x0 + i, 21, RG[2 + (i % 2)]); }
  }, { chain: true }));
  // 29. a yoke beam, hung: a bronze bell beneath the middle tile on its bracket, a bell-rope with a woollen sally on the west end
  kinds.push(mk('bell_yoke', 'Bell yoke', 38, WD[0], (img, n, W, T) => {
    slab(img, n, HUNG, WD, jt); eyes(img, W, 1);
    T((x0, role) => { const cx = x0 + 8;
      if (role === 'c' || role === 's') { rc(img, cx - 1, 6, 3, 3, IR[3]); const sh = new Shape(W, 38); sh.turn(cx, [[9, 2], [11, 3], [14, 3.4], [18, 4.6], [22, 6], [26, 7.4], [28, 7.6]], 1); render(img, sh, { 1: cyl(BZ, 4, { hi: 1, lo: 1 }) }); rc(img, cx - 8, 28, 16, 1, BZ[2]); rc(img, cx - 1, 29, 3, 3, IR[2]); rc(img, cx - 1, 32, 3, 3, IR[3]); img.px(cx, 34, IR[5]); }
      else if (role === 'w') { rc(img, x0 + 8, 5, 1, 22, RG[3]); rc(img, x0 + 7, 27, 3, 8, RG[1]); for (let y = 27; y < 35; y += 2) rc(img, x0 + 7, y, 3, 1, y % 4 === 3 ? CP[1] : RG[2]); }
      else if (role === 'e') { rc(img, x0 + 4, 5, 2, 2, IR[3]); for (let k = 0; k < 5; k++) rc(img, x0 + 4, 8 + k * 3, 2, 2, IR[3 + (k % 2)]); } });
  }, { chain: true }));
  // 30. a beam of oak pegs hung with the cellarman's tin: a funnel on every other tile, a tasting cup on the rest
  kinds.push(mk('funnel_beam', 'Funnel and tasting-cup beam', 30, WD[0], (img, n, W, T) => {
    slab(img, n, HUNG, WD, jt); eyes(img, W, 1);
    T((x0, role, t) => { const cx = x0 + 8; rc(img, cx - 1, 6, 3, 2, WD[4]); rc(img, cx, 8, 1, 2, RG[2]);
      if (t % 2 === 0) { const sh = new Shape(W, 30); sh.poly([[cx - 5, 12], [cx + 5, 12], [cx + 1, 20], [cx + 1, 27], [cx - 1, 27], [cx - 1, 20]], 1); render(img, sh, { 1: cyl(IR, 4, { hi: 1, lo: 0 }) }); rc(img, cx - 5, 11, 11, 1, IR[5]); rc(img, cx - 5, 12, 1, 1, IR[2]); img.px(cx - 6, 10, IR[3]); img.px(cx - 6, 9, IR[3]); }
      else { rc(img, cx, 10, 1, 4, IR[3]); const sh = new Shape(W, 30); sh.poly([[cx - 4, 14], [cx + 4, 14], [cx + 3, 19], [cx - 3, 19]], 1); render(img, sh, { 1: cyl(IR, 4, { hi: 1, lo: 1 }) }); rc(img, cx - 4, 14, 9, 1, IR[5]); rc(img, cx - 3, 19, 7, 1, IR[1]); } });
  }, { chain: true }));
  return kinds;
}
