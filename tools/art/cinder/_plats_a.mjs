// Cinder ledges, part A: wall tops and roofs of the fired and cast district (ten).
//  cip_brick_coping | cip_slag_ledge | cip_corbel_shelf | cip_furnace_hood | cip_eave_board | cip_lean_to_sheet | cip_sawtooth_run | cip_kiln_top | cip_shed_roof | cip_charred_beam
import { mk, slab, fillR, rc, idx, hash, brick, slag, tarred, plate, nail, upright, jt, ST, DP, IR, WD, BK, EA, SK, OLE, OLB, OLI, OLD } from './_plats_kit.mjs';

export function partA() {
  const K = [];
  // 1. the coping of a clinker wall: a lit cap course a hair proud of the face, a drip line under it, two courses of brick
  K.push(mk('cip_brick_coping', 'Clinker wall coping over two courses', 18, OLE, (img, n, W, T) => {
    slab(img, n, [3.8, 3.4, 3, 2.2], EA, jt); fillR(img, 0, W, 4, [0.6], EA);
    brick(img, 0, W, 5, 17, { bh: 6, tones: [1.6, 2.2, 2.8] }); fillR(img, 0, W, 17, [0.5], EA);
    fillR(img, 0, W, 5, [1], EA);
  }));
  // 2. cast slag blocks, 16 x 10, the glaze a black streak on each upper face; one course under a cap
  K.push(mk('cip_slag_ledge', 'Cast slag-block ledge with glazed faces', 17, OLI, (img, n, W, T) => {
    slab(img, n, [4.2, 3.8, 3.2, 2.4], IR, jt); slag(img, 0, W, 4, 15, { bh: 11 }); fillR(img, 0, W, 15, [1, 0.5], IR);
  }));
  // 3. a chimney-base shelf: the brick steps IN course by course underneath (an inverted stair), each step 2 px, four courses
  K.push(mk('cip_corbel_shelf', 'Stepped brick corbel shelf at a chimney foot', 22, OLE, (img, n, W, T) => {
    slab(img, n, [3.8, 3.4, 3, 2.2], EA, jt);
    for (let c = 0; c < 4; c++) { const inset = c * 2, y0 = 4 + c * 5;
      for (let y = y0; y < y0 + 5; y++) for (let x = inset; x < W - inset; x++) { const j = y - y0, xi = (x + c * 5) % 16, q = hash(Math.floor((x + c * 5) / 16), c, 11);
        img.px(x, y, j === 4 ? idx(ST, 1.4) : xi === 0 ? idx(ST, 1.6) : idx(EA, [1.7, 2.3, 2.9][q < 0.34 ? 0 : q < 0.7 ? 1 : 2] + (j === 0 ? 0.9 : 0) + (x === W - inset - 1 ? 0.6 : 0))); } }
  }));
  // 4. the flat brick roof of a furnace hood: a cap, brick, a riveted-free iron angle along the hood's lip, and under it the dark throat with soot
  K.push(mk('cip_furnace_hood', 'Brick furnace-hood roof over a sooted throat', 24, OLE, (img, n, W, T) => {
    slab(img, n, [3.8, 3.4, 3, 2.2], EA, jt); brick(img, 0, W, 4, 12, { bh: 8, tones: [1.4, 2, 2.6] });
    fillR(img, 0, W, 12, [4.4, 3.4, 2.4, 0.8], IR);
    for (let y = 16; y < 23; y++) for (let x = 2; x < W - 2; x++) img.px(x, y, idx(EA, 0.5 + (y < 18 ? 0.6 : 0) + (x === W - 3 ? 0.5 : 0)));
    rc(img, 0, 16, 2, 7, (i, j) => idx(EA, 2 + (i === 1 ? 0.4 : 0))); rc(img, W - 2, 16, 2, 7, (i, j) => idx(EA, 2 + (i === 1 ? 0.6 : 0)));
    T((x0) => { for (let i = 4; i < 12; i++) img.px(x0 + i, 22, idx(ST, 1)); });
  }));
  // 5. a workshop eave: a thick tarred board over the brick brackets that carry it, a bracket every 16 stepping out in three courses
  K.push(mk('cip_eave_board', 'Tarred eave board on stepped brick brackets', 20, OLB, (img, n, W, T) => {
    slab(img, n, [3.6, 3.2, 2.6, 1.8], BK, jt); tarred(img, 0, W, 4, 9, { bh: 5, b: 2.2 });
    T((x0) => { for (let c = 0; c < 3; c++) rc(img, x0 + 4 + (c === 0 ? 2 : c === 1 ? 1 : 0), 9 + c * 3, 8 - (c === 0 ? 4 : c === 1 ? 2 : 0), 3, (i, j) => idx(EA, 2.4 + (j === 0 ? 0.8 : 0) + (i === 7 - (c === 0 ? 4 : c === 1 ? 2 : 0) ? 0.5 : 0) - (j === 2 ? 0.9 : 0))); });
    fillR(img, 0, W, 9, [0.8], BK);
  }));
  // 6. a sheet-iron lean-to roof: one lapped sheet, its edge rolled into a bead, rafter ends under it with their nails
  K.push(mk('cip_lean_to_sheet', 'Sheet-iron lean-to roof with a rolled edge', 13, OLI, (img, n, W, T) => {
    slab(img, n, [4.4, 3.6, 2.8, 1.8], IR, (x, y) => (x % 16 === 15 && y < 3 ? -1 : 0));
    T((x0, role) => { rc(img, x0 + 5, 4, 6, 7, (i, j) => idx(BK, 2.6 + (i === 5 ? 0.7 : 0) - (i === 0 ? 0.8 : 0) - (j === 6 ? 1 : 0))); nail(img, x0 + 7, 5, 4);
      if (role === 'w' || role === 's') rc(img, 0, 3, 3, 3, (i, j) => IR[(i === 0 || j === 2) ? 1 : 4]); if (role === 'e' || role === 's') rc(img, W - 3, 3, 3, 3, (i, j) => IR[(j === 2) ? 1 : 4]); });
    fillR(img, 0, W, 4, [1.2], IR); fillR(img, 0, W, 11, [0.8], IR);
  }));
  // 7. the sawtooth of a workshop roof in section: ridge cap over a row of north lights (a framed dim glazed face, then the sheet slope in steps)
  K.push(mk('cip_sawtooth_run', 'Sawtooth workshop roof: glazed faces and sheet slopes', 22, OLI, (img, n, W, T) => {
    slab(img, n, [4.2, 3.6, 3, 2], IR, jt);
    T((x0) => { for (let y = 4; y < 20; y++) for (let i = 0; i < 16; i++) { const d = y - 4;
        let c; if (i < 6) c = (i === 0 || i === 5 || d % 8 === 7 || d < 1) ? idx(BK, 2.6 - (i === 0 ? 1.2 : 0)) : idx(SK, 1.6 + (d > 9 ? -0.4 : 0.3) + (i > 3 ? 0.4 : 0));
        else { const sl = Math.floor((i - 6) * 1.4), line = (d - sl + 20) % 5; c = line === 0 ? idx(IR, 4) : line === 4 ? idx(IR, 1.2) : idx(IR, 2.4 + (i > 12 ? 0.4 : 0)); }
        img.px(x0 + i, y, c); } });
    fillR(img, 0, W, 20, [1.2, 0.6], IR);
  }));
  // 8. the lid of a kiln: a flat brick dome with chamfered ends, an iron hoop round it, a row of vent slots
  K.push(mk('cip_kiln_top', 'Brick kiln lid with an iron hoop and vent slots', 26, OLE, (img, n, W, T) => {
    slab(img, n, [3.6, 3.2, 2.8, 2.2], EA, jt); brick(img, 0, W, 4, 24, { bh: 5, tones: [1.5, 2.1, 2.7], seed: 17 });
    fillR(img, 0, W, 12, [4.2, 3.2, 1.6], IR);
    T((x0) => { rc(img, x0 + 5, 17, 6, 3, (i, j) => idx(EA, 0.2 + (i === 5 ? 1 : 0))); rc(img, x0 + 5, 20, 6, 1, idx(ST, 2)); rc(img, x0 + 6, 6, 4, 1, idx(EA, 0.3)); });
    fillR(img, 0, W, 24, [1, 0.5], EA);
  }));
  // 9. a coal-shed roof: tarred boards lapped, the charred beam ends showing in a row under the eave
  K.push(mk('cip_shed_roof', 'Tarred coal-shed roof with charred beam ends', 17, OLB, (img, n, W, T) => {
    slab(img, n, [3.4, 3, 2.4, 1.6], BK, jt); tarred(img, 0, W, 4, 10, { bh: 3, b: 2 });
    T((x0) => { rc(img, x0 + 3, 10, 7, 7, (i, j) => idx(BK, 1.8 + (j === 0 ? 0.8 : 0) + (i === 6 ? 0.8 : 0) - (i === 0 || j === 6 ? 1 : 0))); rc(img, x0 + 5, 12, 3, 3, (i, j) => idx(BK, 0.8 + (i === 2 ? 0.6 : 0))); });
    fillR(img, 0, W, 10, [0.6], BK);
  }));
  // 10. a burnt oak beam used as a ledge: deep, the char crazed in squares, a long split down it, the end grain black at each end
  K.push(mk('cip_charred_beam', 'Burnt oak beam, crazed char and a long split', 17, OLB, (img, n, W, T) => {
    for (let y = 0; y < 16; y++) for (let x = 0; x < W; x++) { const sq = hash(Math.floor((x + (y >> 2) * 3) / 4), y >> 2, 6) < 0.3; let t = (y === 0 ? 3.8 : y === 1 ? 3.2 : y < 12 ? 2.6 : y < 14 ? 2 : 1.2) + (sq && y > 1 ? -0.7 : 0); if (x === 0) t -= 1; if (x === W - 1) t += 0.6; if (y > 0 && x % 16 === 15) t -= 0.4; img.px(x, y, idx(BK, t)); }
    for (let x = 2; x < W - 2; x++) img.px(x, 8 + (Math.floor(x / 5) % 2), idx(BK, 0.3)); for (let x = 3; x < W - 2; x++) img.px(x, 7 + (Math.floor(x / 5) % 2), idx(BK, 3.4));
    fillR(img, 0, W, 16, [0.5], BK);
    T((x0, role) => { if (role === 'c' || role === 's') rc(img, x0 + 6, 3, 4, 3, (i, j) => idx(IR, 2.6 + (i === 3 ? 1 : 0))); });
  }));
  return K;
}
