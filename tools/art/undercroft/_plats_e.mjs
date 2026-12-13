// The Undercroft's ledges, part E (the owner's extra ten): six hung from the vault (cheese cloths, stave cradle, rope net, weight beam, sausage pole, cask swing)
// and four standing (bottle binn, sawhorse planks, well curb, rat run).
import { Shape, render, box, cyl, mk, slab, fillR, gl, rc, jt, idx, hash, E, Z, HP, eyes, dn } from './_plats_kit.mjs';
const WD = E.wood, IR = E.iron, EA = E.earth, HL = E.hall, ST = E.stone, CP = E.carpet, RG = Z.ragB, FC = Z.fleshC, BN = Z.bone, GM = Z.gambeson, DP = E.deep, LE = HP.leather, GR = E.grass;
const OAK = [5, 4, 4, 3, 2], HUNG = [5, 4, 3, 3, 2, 1];

export function partE() {
  const kinds = [];
  // 31. cheeses in muslin: a bundle hung by its knot from a peg on every tile, the cloth gathered over the top, dripping whey
  kinds.push(mk('cloth_cheeses', 'Beam of muslin-wrapped cheeses', 30, WD[0], (img, n, W, T) => {
    slab(img, n, HUNG, WD, jt); eyes(img, W, 1);
    T((x0, role, t) => { const cx = x0 + 8; rc(img, cx - 1, 6, 3, 2, WD[4]); rc(img, cx, 8, 1, 3, RG[2]); const sh = new Shape(W, 30); sh.ell(cx + 0.5, 20, 6, 8, 1); sh.poly([[cx - 1, 10], [cx + 2, 10], [cx + 3, 14], [cx - 2, 14]], 2); render(img, sh, { 1: { R: BN, b: 2, mode: 'ball' }, 2: cyl(BN, 2) });
      for (let y = 14; y < 26; y += 4) for (let x = cx - 5; x < cx + 6; x++) if ((x + y) % 5 === 0) img.px(x, y, BN[0]); rc(img, cx - 1, 14, 3, 1, RG[1]); if (t % 2) { img.px(cx + 1, 29, E.water[3]); } });
  }, { chain: true }));
  // 32. a cradle of two bent staves hung on strap loops, a bundle of staves strapped under it
  kinds.push(mk('stave_cradle', 'Stave bundle cradle', 28, WD[0], (img, n, W, T) => {
    slab(img, n, HUNG, WD, jt); eyes(img, W, 1);
    for (let y = 6; y < 20; y++) for (let x = 0; x < W; x++) { const lx = x % 3; img.px(x, y, idx(WD, 3 + (lx === 0 ? -2 : lx === 2 ? 1 : 0) + (hash(x / 3 | 0, 2, 3) > 0.7 ? 1 : 0) - (y > 16 ? 1 : 0))); }
    T((x0) => { for (const x of [x0 + 3, x0 + 11]) { rc(img, x, 5, 3, 17, IR[3]); rc(img, x, 5, 3, 1, IR[5]); rc(img, x + 2, 6, 1, 15, IR[1]); img.px(x + 1, 12, IR[5]); } });
    for (let x = 0; x < W; x++) { img.px(x, 20, WD[1]); img.px(x, 21, WD[0]); } for (let x = 1; x < W - 1; x++) img.px(x, 22, WD[0]);
  }, { chain: true }));
  // 33. boards with a rope net hung below them, its diamond mesh knotted, bulging with onions
  kinds.push(mk('rope_net', 'Rope net under boards', 30, WD[0], (img, n, W, T) => {
    slab(img, n, HUNG, WD, jt); eyes(img, W, 1);
    T((x0, role, t) => { for (let k = 0; k < 4; k++) { const x = x0 + 1 + k * 4; for (let y = 6; y < 26; y++) { const w = Math.round(Math.sin(((y - 6) / 20) * Math.PI) * 1.5); img.px(x + w, y, (y + k) % 3 === 0 ? RG[2] : RG[3]); img.px(x + 4 - w, y, (y + k) % 3 === 1 ? RG[2] : RG[3]); } }
      for (let i = 0; i < 3; i++) { const sh = new Shape(W, 30); sh.ell(x0 + 3 + i * 5 + (t % 2), 21 + (i % 2) * 2, 2.9, 2.7, 1); render(img, sh, { 1: { R: HP.leather, b: 3, mode: 'ball' } }); } });
    for (let x = 1; x < W - 1; x++) { img.px(x, 27, RG[2]); img.px(x, 28, RG[1]); }
  }, { chain: true }));
  // 34. a beam with iron weights hung by hooks, one a tile: bell-shaped cast weights with a ring, lead plugs, a stamped mark
  kinds.push(mk('weight_beam', 'Beam of cast weights', 34, WD[0], (img, n, W, T) => {
    slab(img, n, HUNG, WD, jt); eyes(img, W, 1);
    T((x0, role, t) => { const cx = x0 + 8, s = 5 + (t % 3); rc(img, cx - 1, 6, 3, 3, IR[3]); rc(img, cx, 8, 1, 3, IR[4]); const sh = new Shape(W, 34); sh.poly([[cx - 2, 11], [cx + 2, 11], [cx + s, 24], [cx + s, 29], [cx - s, 29], [cx - s, 24]], 1); render(img, sh, { 1: cyl(IR, 3, { hi: 1, lo: 1 }) }); rc(img, cx - s, 28, 2 * s, 1, IR[1]); rc(img, cx - 1, 20, 3, 3, IR[1]); rc(img, cx - 1, 20, 3, 1, IR[4]); });
  }, { chain: true }));
  // 35. a pole hung with strings of sausages: a loop between pegs on each tile, tied at the knots
  kinds.push(mk('sausage_pole', 'Sausage pole', 28, WD[0], (img, n, W, T) => {
    slab(img, n, [4, 4, 3, 2, 1], WD, jt); eyes(img, W, 1);
    T((x0, role, t) => { for (let k = 0; k < 2; k++) { const xa = x0 + 1, xb = x0 + 15; for (let i = 0; i < 5; i++) { const u = (i + 0.5) / 5, x = xa + u * (xb - xa), y = 7 + k * 9 + Math.sin(u * Math.PI) * 7; const sh = new Shape(W, 28); sh.ell(x, y, 2.6, 2, 1); render(img, sh, { 1: { R: LE, b: 3 - ((i + k) % 2), mode: 'ball' } }); } rc(img, x0 + 1, 5, 1, 4 + k * 9 - 0, RG[2]); } });
  }, { chain: true }));
  // 36. a swing seat: a plank on rope slings, a lashed keg beneath it, knotted slings at the ends
  kinds.push(mk('cask_swing', 'Plank with a lashed keg', 30, WD[0], (img, n, W, T) => {
    slab(img, n, HUNG, WD, jt); eyes(img, W, 1);
    T((x0, role, t) => { const sh = new Shape(W, 30); sh.poly([[x0 + 3, 8], [x0 + 13, 8], [x0 + 15, 14], [x0 + 15, 21], [x0 + 13, 27], [x0 + 3, 27], [x0 + 1, 21], [x0 + 1, 14]], 1); render(img, sh, { 1: { R: WD, b: 3, mode: 'cylH' } });
      for (const x of [x0 + 5, x0 + 11]) { rc(img, x, 8, 2, 20, IR[3]); rc(img, x, 8, 1, 20, IR[4]); } rc(img, x0 + 7, 15, 2, 2, WD[0]); for (let y = 5; y < 9; y++) { img.px(x0 + 2, y, RG[3]); img.px(x0 + 13, y, RG[2]); } });
  }, { chain: true }));
  // 37. a brick wine binn: a slate cap on a brick bay, the bottle bases laid in rows behind a front rail of oak
  kinds.push(mk('bottle_binn', 'Brick binn of laid-down bottles', 32, HL[0], (img, n, W, T) => {
    slab(img, n, [4, 3, 3, 2], ST, jt);
    for (let y = 4; y < 32; y++) for (let x = 0; x < W; x++) { const lx = x % 16, pier = lx < 2 || lx > 13; if (pier || y > 29) { img.px(x, y, idx(HL, ((y - 4) % 6 === 5 || (lx === 7 && 0)) ? 1 : 4 - (lx === 0 ? 1 : 0))); continue; } img.px(x, y, DP[0]); }
    T((x0, role, t) => { for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const bx = x0 + 3 + c * 4 + (r % 2) * 2, by = 6 + r * 6; if (bx > x0 + 11) continue; const g = (r + c + t) % 5 === 0; rc(img, bx, by, 3, 3, g ? E.glassG[1] : E.leaf[3]); img.px(bx + 1, by, g ? E.glassG[2] : E.grass[2]); img.px(bx + 1, by + 1, DP[0]); } });
  }));
  // 38. a plank on two sawhorses: crossed legs pegged at the fork, a stretcher, the plank bearing on the fork
  kinds.push(mk('sawhorse_planks', 'Plank on sawhorses', 34, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt); fillR(img, 0, W, 5, [2], WD);
    T((x0, role) => { if (role === 'm') return; for (let k = 0; k < 28; k++) { const y = 6 + k, f = Math.floor(k / 4); img.px(x0 + 6 - f, y, WD[3]); img.px(x0 + 7 - f, y, WD[4]); img.px(x0 + 9 + f, y, WD[2]); img.px(x0 + 8 + f, y, WD[3]); } rc(img, x0 + 4, 16, 8, 2, WD[2]); rc(img, x0 + 4, 16, 8, 1, WD[4]); img.px(x0 + 7, 8, IR[4]); });
  }));
  // 39. the curb of a well: a round coping, a drum of ashlar with rope-worn grooves, a stone step at the foot
  kinds.push(mk('well_curb', 'Well curb', 30, ST[0], (img, n, W, T) => {
    slab(img, n, [6, 5, 5, 4, 3], ST, jt);
    for (let y = 5; y < 26; y++) for (let x = 0; x < W; x++) { const c = Math.floor((y - 5) / 7), ly = (y - 5) % 7, lx = (x + c * 8) % 16, u = (x / W); let t = 3 + (hash(Math.floor((x + c * 8) / 16), c, 3) < 0.3 ? -1 : 0) + (u > 0.66 ? 1 : u < 0.25 ? -1 : 0); if (ly === 6 || lx === 15) t = 1; else if (ly === 0) t += 1; img.px(x, y, idx(ST, t)); }
    for (let y = 26; y < 30; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(ST, y === 26 ? 5 : y === 29 ? 1 : 3));
    T((x0, role, t) => { if (t % 3 === 0) for (let y = 5; y < 14; y++) { img.px(x0 + 6 + (y > 9 ? 1 : 0), y, ST[1]); img.px(x0 + 7 + (y > 9 ? 1 : 0), y, ST[2]); } });
  }));
  // 40. a rat run: a plank on stone piers, a tin rat-guard collar on each pier (a flared sheet-iron cone), the way a larder is kept from rats
  kinds.push(mk('rat_run', 'Plank on guarded piers', 26, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt);
    T((x0, role, t) => { const cx = x0 + 8; for (let y = 5; y < 26; y++) for (let x = cx - 3; x < cx + 3; x++) img.px(x, y, idx(ST, y > 23 ? 1 : 3 + (x >= cx + 1 ? 1 : 0) - (x === cx - 3 ? 1 : 0) + ((y - 5) % 7 === 6 ? -2 : 0)));
      const sh = new Shape(W, 26); sh.poly([[cx - 3, 11], [cx + 3, 11], [cx + 7, 16], [cx - 7, 16]], 1); render(img, sh, { 1: cyl(IR, 3, { hi: 1, lo: 1 }) }); rc(img, cx - 7, 16, 14, 1, IR[1]); rc(img, cx - 3, 11, 6, 1, IR[5]); });
  }));
  return kinds;
}
