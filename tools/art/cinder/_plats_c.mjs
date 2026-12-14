// Cinder ledges, part C: iron work, shelves and pipes (ten).
//  cip_crucible_shelf | cip_hopper_lip | cip_rib_walkway | cip_pipe_bundle | cip_stair_landing | cip_chute_hatch | cip_girder_deck | cip_lattice_stringer | cip_picket_top | cip_flue_pipe
import { mk, slab, fillR, rc, idx, hash, brick, plate, nail, upright, brace, disc, jt, ST, DP, IR, WD, BK, EA, WA, CLAY, E, OLE, OLB, OLI, OLW, OLD } from './_plats_kit.mjs';

const legRole = (role) => role === 'w' || role === 'e' || role === 's' || role === 'c';

export function partC() {
  const K = [];
  // 21. a crucible rack: an oak top plank over iron uprights, a lower shelf under it carrying a clay crucible to each tile (a pot, 8 wide at the foot, a lipped mouth)
  K.push(mk('cip_crucible_shelf', 'Crucible rack: clay crucibles on a lower shelf under an oak top', 41, OLW, (img, n, W, T) => {
    slab(img, n, [3.4, 3, 2.4, 1.6], WD, jt); fillR(img, 0, W, 28, [3, 2.4, 1.8, 0.8], WD); fillR(img, 0, W, 4, [1], WD);
    T((x0, role, t) => { const h = 12 + (t % 2); const cx = x0 + 8;
      for (let j = 0; j < h; j++) { const w = j < 2 ? 4 : 3 + Math.round((j / h) * 2.4) + (j > h - 3 ? 0 : 0), y = 27 - h + j + 1; for (let i = -w; i < w + (j < 2 ? 1 : 0); i++) img.px(cx + i, y, idx(CLAY, 2.4 + (i >= w - 2 ? 0.9 : i <= -w + 1 ? -1 : 0) + (j < 2 ? 0.6 : 0) - (j > h - 3 ? 0.8 : 0))); }
      rc(img, cx - 3, 27 - h - 0, 6, 1, idx(CLAY, 1)); if (legRole(role)) { const ux = role === 'e' ? x0 + 12 : role === 'w' ? x0 : x0 + 6; upright(img, ux, 4, 37, 3, 3); rc(img, ux - 1, 37, 5, 4, (i, j) => IR[j === 0 ? 4 : j === 3 ? 1 : i === 4 ? 3 : 2]); } });
  }));
  // 22. the lip of a coal hopper: a rolled iron rim, a chute plate folded in stepped runs (the chute drawn side-on), coal dust smeared down it, a heavy lower rim
  K.push(mk('cip_hopper_lip', 'Coal hopper lip over a stepped chute plate', 32, OLI, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.4, 2.4], IR, jt);
    for (let y = 4; y < 28; y++) for (let x = 0; x < W; x++) { const xi = x % 16, fold = ((y - 4) - Math.floor(xi / 2)) % 8; let t = 2.3 + (fold === 0 ? 1.1 : fold === 7 ? -1 : 0) + (y > 18 ? -0.6 : 0) + (y > 23 ? -0.5 : 0); img.px(x, y, idx(IR, t)); }
    fillR(img, 0, W, 28, [3.4, 2.4, 1.6, 0.6], IR);
  }));
  // 23. a ribbed cast walkway: a plate with cast webs under it every 8, held off the wall on a gusseted post: a stem with a brace each side
  K.push(mk('cip_rib_walkway', 'Cast ribbed walkway on gusseted posts', 28, OLI, (img, n, W, T) => {
    slab(img, n, [4.4, 4, 3.2, 2.2], IR, jt);
    for (let y = 4; y < 11; y++) for (let x = 0; x < W; x++) { const xi = x % 8; if (xi < 3) img.px(x, y, idx(IR, [1.4, 3, 3.6][xi] - (y === 10 ? 0.8 : 0))); }
    fillR(img, 0, W, 4, [1.2], IR);
    T((x0, role) => { if (legRole(role)) { const px = role === 'w' ? x0 + 4 : role === 'e' ? x0 + 8 : x0 + 6; upright(img, px, 11, 28, 4, 3); rc(img, px - 1, 25, 6, 3, (i, j) => IR[j === 0 ? 4 : j === 2 ? 1 : i === 5 ? 3 : 2]);
        brace(img, px - 3, 12, px, 18, 2, IR, 3); brace(img, px + 4, 12, px + 3, 18, 1, IR, 3); } });
  }));
  // 24. a bundle of blast pipes: a fat main on top, a middling one clamped under it, a thin one under that, three strap clamps to a tile
  K.push(mk('cip_pipe_bundle', 'Three blast pipes strapped one over another', 28, OLI, (img, n, W, T) => {
    const pipe = (y0, d, b) => { for (let j = 0; j < d; j++) { const f = j / (d - 1), t = f < 0.2 ? b + 1.6 : f < 0.45 ? b + 0.6 : f < 0.7 ? b - 0.4 : b - 1.4; for (let x = 0; x < W; x++) img.px(x, y0 + j, idx(IR, t + (x % 16 === 15 ? 0.5 : 0))); } };
    pipe(0, 11, 3.6); pipe(11, 9, 3); pipe(20, 7, 2.4);
    T((x0, role, t) => { for (const x of (t % 2 ? [x0 + 7] : [x0 + 3, x0 + 12])) { rc(img, x, 0, 3, 27, (i, j) => idx(IR, 4 + (i === 2 ? 0.8 : -0.8) - (j % 11 === 0 && j > 0 ? 0 : 0))); nail(img, x, 5, 4.6); nail(img, x, 15, 4.6); } });
    rc(img, 0, 0, 0, 0, 0);
  }));
  // 25. a brick landing: an iron nosing plate along the lip, three courses of clinker, an anchor plate bedded in every second tile
  K.push(mk('cip_stair_landing', 'Brick stair landing with an iron nosing plate', 25, OLE, (img, n, W, T) => {
    fillR(img, 0, W, 0, [4.8, 4.2, 3.2, 1.6], IR); for (let x = 0; x < W; x++) if (x % 16 === 15) for (let y = 1; y < 3; y++) img.px(x, y, idx(IR, 2.4));
    brick(img, 0, W, 4, 22, { bh: 6, tones: [1.6, 2.2, 2.8], seed: 23 }); fillR(img, 0, W, 22, [0.8, 0.5, 0.3], EA);
    T((x0, role, t) => { if (t % 2 === 0) { plate(img, x0 + 5, 9, 6, 6, 3.2); nail(img, x0 + 7, 11, 4.4); } });
  }));
  // 26. a coal-chute hatch laid open flat: a plate lid on its oak frame, a hasp and staple on the front, a ring pull hung from it
  K.push(mk('cip_chute_hatch', 'Coal-chute hatch lid with hasp and ring', 19, OLI, (img, n, W, T) => {
    slab(img, n, [4.6, 4.2, 3.4, 2.4], IR, jt); fillR(img, 0, W, 4, [1.4], IR);
    for (let y = 5; y < 17; y++) for (let x = 0; x < W; x++) { const xi = x % 16; img.px(x, y, idx(BK, 2 + (xi === 0 ? -1 : xi === 15 ? 0.6 : 0) + (y === 5 ? 0.8 : y > 14 ? -0.8 : 0) + (hash(xi >> 2, y >> 2, 26) < 0.15 ? -0.5 : 0))); }
    fillR(img, 0, W, 17, [0.8, 0.4], BK);
    T((x0, role, t) => { if (t % 2 === 0) { rc(img, x0 + 6, 5, 4, 7, (i, j) => idx(IR, 3 + (i === 3 ? 1 : 0) - (j === 6 ? 1.2 : 0))); for (let a = 0; a < 16; a++) { const ang = (a / 16) * 6.283; img.px(x0 + 7 + Math.round(Math.cos(ang) * 2.4), 13 + Math.round(Math.sin(ang) * 2.4), idx(IR, 4 + Math.cos(ang))); } } });
  }));
  // 27. a girder deck: top flange, a web pierced with lightening holes, a bottom flange, a stiffener plate across the web every 32
  K.push(mk('cip_girder_deck', 'Plain I-girder deck with lightening holes', 21, OLI, (img, n, W, T) => {
    slab(img, n, [4.6, 4, 3.2, 2.2], IR, jt);
    for (let y = 4; y < 17; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(IR, 2 + (y === 4 ? -0.6 : 0)));
    fillR(img, 0, W, 17, [3.4, 2.8, 2, 0.8], IR);
    T((x0, role, t) => { disc(img, x0 + 8, 10, 3, (l, d) => idx(DP, d > 0.75 ? (l > 0 ? 2.6 : 0.8) : 0.5)); if (t % 2 === 0) rc(img, x0, 4, 3, 13, (i) => idx(IR, 2.8 + (i === 2 ? 1 : 0) - (i === 0 ? 0.8 : 0))); });
  }));
  // 28. a lattice stringer: top and bottom chords joined by zigzag diagonals, open between (a warren truss, the sections 16 wide)
  K.push(mk('cip_lattice_stringer', 'Warren-lattice girder, open between the chords', 22, OLI, (img, n, W, T) => {
    slab(img, n, [4.6, 4, 3.2, 2.2], IR, jt); fillR(img, 0, W, 19, [3.2, 2.2, 1.2], IR);
    T((x0) => { brace(img, x0 - 1, 4, x0 + 7, 18, 3, IR, 3.2); brace(img, x0 + 8, 18, x0 + 16, 4, 3, IR, 3.2); });
  }));
  // 29. an iron picket fence top: a flat top rail, plain square pickets 2 wide every 4, a mid rail and a foot rail they end in, blunt
  K.push(mk('cip_picket_top', 'Iron picket fence on its rails', 30, OLI, (img, n, W, T) => {
    slab(img, n, [4.8, 4.2, 3.2, 2], IR, jt);
    for (let y = 4; y < 27; y++) for (let x = 0; x < W; x++) { const xi = x % 4; if (xi < 2) img.px(x, y, idx(IR, xi === 0 ? 2.4 : 3.6)); }
    fillR(img, 0, W, 14, [3.8, 3, 1.4], IR); fillR(img, 0, W, 26, [3.8, 3, 2, 0.8], IR);
  }));
  // 30. a flue pipe run: a round pipe 13 across (banded value from lit top to dark foot), a collar at the end of each tile, strap hangers under
  K.push(mk('cip_flue_pipe', 'Horizontal flue pipe with collars and hanger straps', 16, OLI, (img, n, W, T) => {
    const prof = [4.8, 4.4, 4, 3.6, 3.2, 2.8, 2.4, 2, 1.6, 1.2, 0.9, 0.6, 0.4];
    for (let j = 0; j < 13; j++) for (let x = 0; x < W; x++) { const xi = x % 16; let t = prof[j]; if (xi >= 13) t = xi === 13 ? prof[j] - 1.2 : xi === 14 ? Math.min(5, prof[j] + 0.9) : prof[j] - 0.5; img.px(x, j, idx(IR, t)); }
    T((x0, role, t) => { if (t % 2 === 0) { rc(img, x0 + 4, 13, 4, 3, (i, j) => idx(IR, 3.4 + (i === 3 ? 0.8 : -0.4) - (j === 2 ? 1 : 0))); } });
    for (let x = 0; x < W; x++) if (x % 16 > 4 && x % 16 < 10) { const y = 6; img.px(x, y, idx(EA, 3.6)); }
    T((x0) => { rc(img, x0 + 9, 7, 2, 3, idx(EA, 3.4)); rc(img, x0 + 9, 10, 2, 1, idx(EA, 2)); });
  }));
  return K;
}
