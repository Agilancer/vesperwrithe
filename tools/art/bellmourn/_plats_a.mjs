// Bellmourn ledges, part A (roofs, galleries, signs):
//  balcony_oak_apron | jetty_bressummer | slate_eave | pantile_eave | thatch_eave | shop_awning_frame | inn_sign_beam | sign_gallows_bracket | porch_hood | stable_roof_gutter
import { mk, slab, fillR, rc, idx, hash, planks, post, blocks, nail, strap, cloth, rope, WD, BK, IR, HA, ST, DP, EA, GR, LF, CP, GL, BZ, WX, OLW } from './_plats_kit.mjs';
const ln = (img, x0, y0, x1, y1, f, th = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); for (let k = 0; k < th; k++) img.px(x + k, y, f(i / n, k)); } };
const OL = OLW;
// a quarter-round of scallops hanging from row y: each `w` wide, `d` deep, in oak
const scallops = (img, x0, x1, y, w, d, R, b) => { for (let c = x0; c < x1; c += w) for (let i = 0; i < w && c + i < x1; i++) { const u = (i + 0.5 - w / 2) / (w / 2), dep = Math.round(Math.sqrt(Math.max(0, 1 - u * u)) * d); for (let j = 0; j < dep; j++) img.px(c + i, y + j, idx(R, b + (i > w / 2 ? 0.5 : -0.3) - (j === dep - 1 ? 1 : 0))); } };

export function partA() {
  const K = [];
  // 1. a balcony floor of oak boards, its fascia an apron of sawn scallops, a curved knee-brace at each end and a turned pendant in the middle of a long run
  K.push(mk('balcony_oak_apron', 'Oak balcony floor on a scalloped apron', 27, OL, (img, n, W, T) => {
    slab(img, n, [3.8, 3.4, 3, 2.4, 1.6], WD, (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -1.4 : 0));
    fillR(img, 0, W, 5, [4.4, 2], WD); planks(img, 0, W, 7, 13, 2.7, { seed: 4 }); fillR(img, 0, W, 12, [1.6], WD);
    for (let x = 0; x < W; x += 8) img.px(x + 3, 9, WD[1]);
    scallops(img, 0, W, 13, 8, 4, WD, 2.6);
    T((x0, role) => { if (role === 'c') { post(img, x0 + 6, 13, 21, 4, 2.8); rc(img, x0 + 5, 21, 6, 3, (i, j) => idx(WD, 3 + (i > 3 ? 1 : -0.5) - (j === 2 ? 1 : 0))); } });
    T((x0, role) => { if (role === 'w' || role === 's') { post(img, 0, 5, 27, 3, 2.6); ln(img, 3, 25, 11, 13, (f, k) => idx(WD, 2.8 + k * 0.8), 2); } if (role === 'e' || role === 's') { post(img, W - 3, 5, 27, 3, 2.6); ln(img, W - 5, 25, W - 13, 13, (f, k) => idx(WD, 2.8 + k * 0.8), 2); } });
  }));
  // 2. the front of a jettied storey: a carved bressummer beam, the round-ended joists that carry it, shadowed lime plaster under the overhang and an oak stud
  K.push(mk('jetty_bressummer', 'Jetty bressummer on joist ends over plaster', 30, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [3.8, 3.6, 3, 2.6, 3.4, 2.4, 2.6, 2.2, 1.6, 1], WD);
    for (let j = 1; j < 9; j++) for (let x = 0; x < W; x++) if (hash((x / 7) | 0, j, 6) < 0.16) img.px(x, j, idx(WD, [0, 3.2, 2.6, 2.2, 2.9, 2, 2.2, 1.9, 1.3][j]));
    for (let x = 0; x < W; x++) if (x % 8 < 2 && x % 16 < 12) img.px(x, 4, WD[5]); // the bead of the moulding catches the moon in short runs
    for (let y = 10; y < 30; y++) for (let x = 0; x < W; x++) { const sh = y < 12 ? -2.2 : y < 14 ? -1.4 : y < 17 ? -0.7 : 0; img.px(x, y, idx(HA, 4.6 + sh + (hash(x >> 3, y >> 3, 9) < 0.12 ? -0.5 : 0))); }
    T((x0, role) => { rc(img, x0 + 5, 10, 6, 6, (i, j) => idx(WD, 2.4 + (i === 5 ? 0.8 : 0) - (j === 5 ? 0.8 : 0))); img.px(x0 + 7, 12, WD[1]); img.px(x0 + 8, 12, WD[1]); img.px(x0 + 7, 11, WD[4]); // a joist end with its end grain
      post(img, x0 + 12, 16, 30, 4, 2.4); for (let y = 17; y < 30; y += 6) img.px(x0 + 13, y, WD[0]); });
  }));
  // 3. a slate eave seen edge-on: two courses of slate with fish-tail feet, a fascia board with a drip, the dark under the soffit and the wall below
  K.push(mk('slate_eave', 'Slate eave over a fascia board', 22, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [5.2, 4.4, 3.6], ST); fillR(img, 0, W, 3, [4.2, 3.8, 3.2], ST); fillR(img, 0, W, 6, [1.6], ST);
    for (let x = 0; x < W; x++) { if (x % 8 === 7) for (let y = 0; y < 3; y++) img.px(x, y, ST[2]); if ((x + 4) % 8 === 7) for (let y = 3; y < 6; y++) img.px(x, y, ST[2]); const u = ((x % 8) - 3.5) / 4, d = Math.round((1 - Math.sqrt(Math.max(0, 1 - u * u))) * 2); for (let k = 0; k < d; k++) img.px(x, 5 - k, ST[1]); }
    fillR(img, 0, W, 7, [3.8, 3, 2.6, 2.6, 2.2, 1.6], WD); for (let x = 0; x < W; x++) if (hash(x >> 3, 3, 2) < 0.2) img.px(x, 9, WD[1]);
    fillR(img, 0, W, 13, [0.6, 1.2], HA);
    for (let y = 15; y < 22; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(HA, 3 + (y - 15) * 0.25));
    T((x0) => { post(img, x0 + 5, 7, 15, 3, 2.2); }); // a rafter tail under the board
  }));
  // 4. a pantile eave: the roll and trough of each tile on the edge, the clay a little paler where the rain runs, an eaves board and a half-round iron gutter
  K.push(mk('pantile_eave', 'Pantile eave on an eaves board and gutter', 22, OL, (img, n, W, T) => {
    for (let y = 0; y < 6; y++) for (let x = 0; x < W; x++) { const i = x % 16, prof = [-1.6, -0.9, -0.2, 0.5, 1.2, 1.8, 1.4, 0.7, 0.1, -0.5, -1, -1.3, -1.4, -1.5, -1.6, -1.6][i]; img.px(x, y, idx(EA, 3.9 + prof * 0.6 + (y === 0 ? 1 : y === 5 ? -1.4 : 0) + (hash(x >> 4, 5, 3) < 0.25 ? 0.5 : 0))); }
    fillR(img, 0, W, 6, [1], EA); fillR(img, 0, W, 7, [3.6, 2.8, 2.6, 2.4, 1.8], WD);
    for (let x = 0; x < W; x++) { img.px(x, 12, IR[4]); img.px(x, 13, IR[3]); img.px(x, 14, IR[2]); img.px(x, 15, IR[1]); }
    T((x0) => { rc(img, x0 + 7, 12, 3, 5, (i, j) => IR[i === 0 ? 2 : 3]); for (let y = 17; y < 21; y++) img.px(x0 + 8, y, E_WATER(y)); });
    fillR(img, 0, W, 17, [0.4], HA); for (let y = 18; y < 22; y++) for (let x = 0; x < W; x++) if (!(x % 16 > 6 && x % 16 < 10 && y < 21)) img.px(x, y, idx(HA, 2.4 + (y - 18) * 0.3));
  }));
  // 5. a low thatch eave: the straw laid thick, its butt ragged and trimmed, hazel liggers across it, the shaded wall below
  K.push(mk('thatch_eave', 'Thick thatch eave with liggers', 24, OL, (img, n, W, T) => {
    for (let y = 0; y < 14; y++) for (let x = 0; x < W; x++) { const ragged = 14 + Math.round((hash(x >> 1, 4, 7) - 0.5) * 3); if (y >= ragged) continue; const g = hash(x >> 1, y >> 2, 6); img.px(x, y, idx(WD, 3.4 + (g < 0.25 ? -0.8 : g > 0.75 ? 0.6 : 0) + (y === 0 ? 0.9 : 0) - (y > ragged - 3 ? 0.9 : 0) + (x % 2 ? 0.3 : -0.2))); }
    for (let x = 0; x < W; x++) { img.px(x, 5, WD[1]); img.px(x, 6, idx(WD, x % 8 < 5 ? 3 : 2)); img.px(x, 7, WD[1]); } // a ligger (hazel rod) with its binding
    for (let y = 14; y < 24; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(HA, 2.2 + (y - 14) * 0.25 - (y < 17 ? 1 : 0)));
    T((x0) => { for (let y = 8; y < 14; y++) img.px(x0 + 3, y, WD[0]); });
  }));
  // 6. a shop awning: an oak rail to walk on, a valance of oxblood and cream stripes scalloped at its foot, the front rail on two iron arms
  K.push(mk('shop_awning_frame', 'Shop awning: oak top, striped valance', 28, OL, (img, n, W, T) => {
    slab(img, n, [3.8, 3.4, 2.8, 2.2], WD, (x, y) => (x % 16 === 15 && y > 0 ? -1 : 0));
    cloth(img, 0, W, 4, 21, HA, 6.6, CP, 2.6, 4, 8);
    for (let x = 0; x < W; x++) { const u = ((x % 8) - 3.5) / 4, d = Math.round(Math.sqrt(Math.max(0, 1 - u * u)) * 3); for (let k = 0; k < d; k++) { const band = Math.floor(x / 4) % 2; img.px(x, 21 + k, band ? idx(CP, 2 - k * 0.3) : idx(HA, 5.8 - k * 0.5)); } }
    for (let x = 0; x < W; x++) img.px(x, 4, WD[1]);
    T((x0, role) => { if (role === 'w' || role === 's') { post(img, 0, 4, 28, 2, 2.2, IR); } if (role === 'e' || role === 's') post(img, W - 2, 4, 28, 2, 2.2, IR); });
  }));
  // 7. an inn sign beam: a squared oak arm run out from the wall on iron brackets, a carved ogee on its face, straps and nails, a ring for the sign
  K.push(mk('inn_sign_beam', 'Inn sign beam on iron brackets', 26, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4, 3.8, 3.2, 2.8, 3.4, 2.4, 2.4, 2, 1.4, 1], WD);
    for (let j = 1; j < 9; j++) for (let x = 0; x < W; x++) if (hash((x / 6) | 0, j, 5) < 0.15) img.px(x, j, idx(WD, 2));
    T((x0, role, t) => { strap(img, x0 + 6, 1, 9, 3); // a strap holding the arm to the bracket
      if (role === 'w' || role === 's') { for (let y = 10; y < 26; y++) img.px(0, y, IR[3]); ln(img, 1, 24, 12, 10, (f, k) => IR[k ? 4 : 2], 2); rc(img, 0, 10, 3, 3, IR[4]); }
      if (role === 'e' || role === 's') { for (let y = 10; y < 26; y++) img.px(W - 1, y, IR[3]); ln(img, W - 3, 24, W - 14, 10, (f, k) => IR[k ? 4 : 2], 2); rc(img, W - 3, 10, 3, 3, IR[4]); } });
  }));
  // 8. a sign gallows: an arm on a braced bracket with a painted board hung under it on two short chains, the bell of the Tolling Bell on the board
  K.push(mk('sign_gallows_bracket', 'Gallows arm with a hung bell-sign board', 36, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [3.8, 3.4, 3, 2.4, 1.6], WD);
    T((x0, role) => {
      if (role === 'w') { post(img, 0, 5, 22, 3, 2.4, IR); ln(img, 2, 21, 12, 5, (f, k) => IR[k ? 4 : 2], 2); }
      if (role === 'e') { post(img, W - 3, 5, 22, 3, 2.4, IR); ln(img, W - 4, 21, W - 14, 5, (f, k) => IR[k ? 4 : 2], 2); }
      if (role === 's') post(img, 0, 5, 14, 3, 2.4, IR);
      if (role === 'c' || role === 's') { const X = x0 + (role === 's' ? 3 : 1), SW = role === 's' ? 12 : 14, bx = X + ((SW - 10) >> 1);
        for (const cx of [X + 1, X + SW - 2]) for (let y = 5; y < 10; y++) img.px(cx, y, y % 2 ? IR[4] : IR[2]);
        rc(img, X, 10, SW, 24, (i, j) => idx(WD, 3 + (i === SW - 1 ? 0.7 : i === 0 ? -0.8 : 0) - (j === 23 ? 1 : 0)));
        rc(img, X + 1, 11, SW - 2, 22, (i, j) => idx(GL, 0.9 + (i === SW - 3 ? 0.2 : 0)));
        const bell = ['...XXXX...', '..XXXXXX..', '..XXXXXX..', '..XXXXXX..', '.XXXXXXXX.', '.XXXXXXXX.', 'XXXXXXXXXX', 'XXXXXXXXXX', '....XX....']; bell.forEach((r, j) => { for (let i = 0; i < 10; i++) if (r[i] === 'X') img.px(bx + i, 15 + j, idx(BZ, 4 + (i > 6 ? 1.2 : i < 3 ? -1.2 : 0.2))); }); } });
  }));
  // 9. a porch hood: slates on the top, a barge board sawn into cusps below them, a pair of knee-braces to the wall posts
  K.push(mk('porch_hood', 'Porch hood: slate top, cusped barge board', 24, OL, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.8, 4.2, 3.4, 4, 3.6, 1.8], ST); for (let x = 0; x < W; x++) { if (x % 8 === 7) for (let y = 0; y < 3; y++) img.px(x, y, ST[2]); if ((x + 4) % 8 === 7) for (let y = 3; y < 5; y++) img.px(x, y, ST[2]); }
    fillR(img, 0, W, 6, [4, 3, 2.8, 2.8, 2.6, 2.6, 2.2, 1.8], WD); planks(img, 0, W, 7, 13, 2.8, { seed: 8 });
    // cusps: sawn points hanging off the barge board, each with a pierced trefoil eye
    for (let c = 0; c < W; c += 8) { for (let i = 0; i < 8; i++) { const dep = 5 - Math.round(Math.abs(i - 3.5) * 1.3); for (let j = 0; j < Math.max(1, dep); j++) img.px(c + i, 14 + j, idx(WD, 2.4 + (i > 4 ? 0.6 : -0.3) - (j === dep - 1 ? 1 : 0))); } img.px(c + 3, 10, WD[0]); img.px(c + 4, 10, WD[0]); img.px(c + 3, 11, WD[0]); img.px(c + 4, 11, WD[0]); }
    T((x0, role) => { if (role === 'w' || role === 's') { post(img, 0, 13, 24, 3, 2.4); ln(img, 3, 23, 10, 17, (f, k) => idx(WD, 2.6 + k * 0.8), 2); } if (role === 'e' || role === 's') { post(img, W - 3, 13, 24, 3, 2.4); ln(img, W - 4, 23, W - 11, 17, (f, k) => idx(WD, 2.6 + k * 0.8), 2); } });
  }));
  // 10. a stable roof edge: grey shakes in staggered rows, then a gutter made from a hollowed log on iron hooks with a green slime line where it overflows
  K.push(mk('stable_roof_gutter', 'Stable shingles and a log gutter', 24, OL, (img, n, W, T) => {
    for (let r = 0; r < 3; r++) for (let x = 0; x < W; x++) { const off = (r % 2) * 3, k = Math.floor((x + off) / 6), jt = (x + off) % 6 === 5, hh = hash(k, r, 4); for (let j = 0; j < 3; j++) img.px(x, r * 3 + j, jt ? idx(BK, 0.6) : idx(BK, 3.2 + (hh - 0.5) * 1.4 + (j === 0 ? 0.9 : j === 2 ? -0.9 : 0))); }
    fillR(img, 0, W, 9, [1], BK); fillR(img, 0, W, 10, [3.2, 2.8, 2.4, 2, 1.4], WD);
    for (let x = 0; x < W; x++) img.px(x, 11, idx(WD, x % 6 < 3 ? 3 : 2.4)); // the grain of the log along its length
    for (let x = 0; x < W; x++) if (x % 16 > 4 && x % 16 < 12) img.px(x, 15, idx(GR, 2.2)); // slime where it spills
    T((x0) => { strap(img, x0 + 7, 9, 18, 2); });
    for (let y = 17; y < 24; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(HA, 2.2 + (y - 17) * 0.2 - (y < 19 ? 1 : 0)));
  }));
  return K;
}
const E_WATER = (y) => idx(GL, y === 17 ? 3 : y === 18 ? 2 : 1);
