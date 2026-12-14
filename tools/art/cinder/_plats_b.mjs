// Cinder ledges, part B: water, wagons, heaps and timber (ten).
//  cip_trough_rim | cip_quench_tub | cip_wagon_bed | cip_rail_truck | cip_coal_heap | cip_clinker_tip | cip_ash_crest | cip_workbench | cip_bellows_board | cip_stump_row
import { mk, slab, fillR, rc, idx, hash, brick, plate, nail, upright, disc, jt, ST, DP, IR, WD, BK, EA, WA, E, OLE, OLB, OLI, OLW, OLD } from './_plats_kit.mjs';

const legRole = (role) => role === 'w' || role === 'e' || role === 's' || role === 'c';

export function partB() {
  const K = [];
  // 11. a cooling trough: a cast-iron lip, a body of cast panels with plain upright ribs every 8, wet at the foot, two stub feet at the ends
  K.push(mk('cip_trough_rim', 'Cast-iron cooling trough on stub feet', 28, OLI, (img, n, W, T) => {
    slab(img, n, [4.6, 4, 3.2, 2.2], IR, jt);
    for (let y = 4; y < 23; y++) for (let x = 0; x < W; x++) { const xi = x % 8; let t = 2.2 + (xi === 0 ? -1.2 : xi === 1 ? 1.2 : xi === 2 ? 0.4 : xi === 7 ? -0.5 : 0) + (y === 4 ? -1 : 0) + (y > 18 ? -0.5 : 0); img.px(x, y, idx(IR, t)); }
    fillR(img, 0, W, 23, [1.2, 0.6], IR);
    T((x0, role, t) => { for (const x of [x0 + 3, x0 + 11]) { img.px(x, 5, idx(WA, 1.5)); for (let y = 6; y < 6 + 4 + (x % 3) * 2; y++) img.px(x, y, idx(WA, y % 5 === 4 ? 0.4 : 1)); }
      if (legRole(role)) rc(img, role === 'e' ? x0 + 8 : x0 + 2, 25, 6, 3, (i, j) => IR[j === 2 ? 1 : i === 5 ? 3 : 2]); });
  }));
  // 12. a quench tub: oak staves 4 wide, two iron hoops, a lip of bare oak on top, a wet streak down one stave
  K.push(mk('cip_quench_tub', 'Oak quench tub with two iron hoops', 31, OLW, (img, n, W, T) => {
    slab(img, n, [3.4, 3, 2.4, 1.6], WD, jt);
    for (let y = 4; y < 30; y++) for (let x = 0; x < W; x++) { const xi = x % 4, st = Math.floor(x / 4), q = hash(st, 1, 14); let t = 1.7 + (q < 0.3 ? -0.5 : q > 0.75 ? 0.4 : 0) + (xi === 0 ? -1 : xi === 3 ? 0.6 : 0) + (y < 7 ? 0.3 : 0) + (y > 26 ? -0.6 : 0); img.px(x, y, idx(WD, t)); }
    for (const y of [8, 22]) { fillR(img, 0, W, y, [3.8, 3, 2, 0.8], IR); }
    fillR(img, 0, W, 30, [0.6], WD);
    T((x0, role, t) => { const sx = x0 + 2 + (t % 2) * 4; for (let y = 12; y < 20; y++) img.px(sx, y, idx(WA, y === 19 ? 2 : 1.2)); });
  }));
  // 13. a coal-wagon bed: three side-boards behind a plain iron corner strap, the iron under-frame, and a flat wheel (tyre, spokes, hub) under every other tile
  K.push(mk('cip_wagon_bed', 'Coal-wagon bed on an iron frame, one wheel to each pair of tiles', 35, OLW, (img, n, W, T) => {
    slab(img, n, [3.4, 3, 2.4, 1.6], WD, jt);
    for (let y = 4; y < 18; y++) for (let x = 0; x < W; x++) { const b = y < 8 ? 0 : y < 13 ? 1 : 2, st = (b * 7 + x) % 16 === 0, q = hash(Math.floor((x + b * 7) / 16), b, 15); let t = [2.2, 1.9, 2.4][b] + (q < 0.3 ? -0.5 : 0) + (y === [4, 8, 13][b] ? 0.7 : 0) + (y === [7, 12, 17][b] ? -1.1 : 0); if (st && y !== 4) t -= 1; img.px(x, y, idx(WD, t)); }
    fillR(img, 0, W, 18, [3.8, 3, 2.2, 0.8], IR);
    T((x0, role, t) => { rc(img, x0 + 6, 5, 4, 12, (i, j) => idx(IR, 2.6 + (i === 3 ? 1 : 0) - (i === 0 ? 0.8 : 0))); nail(img, x0 + 7, 7, 4.4); nail(img, x0 + 7, 14, 4.4);
      if (role === 'w' || role === 'e' || role === 's') { const cx = role === 'w' ? x0 + 9 : role === 'e' ? x0 + 7 : x0 + 8, cy = 28;
        disc(img, cx, cy, 7, (l, d) => (d > 0.78 ? idx(IR, 3 + l * 1.4 - (d > 0.94 ? 0.6 : 0)) : idx(WD, 1.6 + (d < 0.22 ? 1.4 : 0))));
        for (let a = 0; a < 8; a++) { const ang = (a * Math.PI) / 4; for (let r = 2; r < 5.6; r += 0.5) img.px(cx + Math.round(Math.cos(ang) * r - 0.5), cy + Math.round(Math.sin(ang) * r - 0.5), idx(WD, 2.8 + Math.cos(ang) * 0.6)); }
        rc(img, cx - 1, cy - 1, 2, 2, idx(IR, 4.4)); } });
  }));
  // 14. a rail truck: a plain iron deck, its channel frame, two axle boxes and small flanged wheels, the rail and its sleepers beneath
  K.push(mk('cip_rail_truck', 'Iron rail truck on its wheels, rail and sleepers', 28, OLI, (img, n, W, T) => {
    slab(img, n, [4.6, 4.2, 3.4, 2.4], IR, jt); fillR(img, 0, W, 4, [3.4, 2.6, 2, 1.2, 0.8], IR);
    T((x0, role) => { const xs = role === 'w' ? [x0 + 8] : role === 'e' ? [x0 + 8] : role === 's' ? [x0 + 4, x0 + 12] : [];
      for (const cx of xs) { rc(img, cx - 3, 9, 6, 3, (i, j) => idx(IR, 2.8 + (i === 5 ? 1 : 0) - (j === 2 ? 1 : 0))); disc(img, cx, 17, 5, (l, d) => (d > 0.82 ? idx(IR, 4 + l) : d < 0.25 ? idx(IR, 4.6) : idx(IR, 2 + l * 0.8))); } });
    for (let x = 0; x < W; x++) { img.px(x, 21, idx(IR, 4.4)); img.px(x, 22, idx(IR, 3.2)); img.px(x, 23, idx(IR, 1.8)); }
    T((x0) => rc(img, x0 + 1, 24, 14, 3, (i, j) => idx(WD, 1.6 + (j === 0 ? 0.8 : 0) + (i === 13 ? 0.5 : 0) - (j === 2 ? 0.8 : 0))));
  }));
  // 15. a heap of coal: the packed top, lumps of black in three close values, the foot ragged, a charred kerb board at each end
  K.push(mk('cip_coal_heap', 'Coal heap with a ragged foot and charred kerb boards', 26, OLB, (img, n, W, T) => {
    for (let y = 0; y < 24; y++) for (let x = 0; x < W; x++) { const depth = 19 + Math.floor(hash(Math.floor(x / 3), 3, 16) * 5); if (y > depth) continue;
      const lw = 4 + (hash(Math.floor(y / 4), 9, 16) < 0.5 ? 1 : 0), lx = Math.floor((x + Math.floor(y / 4) * 3) / lw), ly = y % 4, q = hash(lx, Math.floor(y / 4), 17);
      let t = (q < 0.34 ? 1.7 : q < 0.7 ? 2.4 : 3) + (ly === 0 ? 0.8 : ly === 3 ? -0.8 : 0) + ((x + Math.floor(y / 4) * 3) % lw === lw - 1 ? 0.5 : 0); if (y === 0) t = 3.2; else if (y === 1) t = 2.6;
      img.px(x, y, idx(BK, t)); }
    T((x0, role) => { if (role === 'w' || role === 's') rc(img, 0, 0, 3, 24, (i, j) => idx(BK, 1.6 + (i === 2 ? 0.8 : 0) + (j === 0 ? 1.6 : 0)) ); if (role === 'e' || role === 's') rc(img, W - 3, 0, 3, 24, (i, j) => idx(BK, 1.6 + (i === 2 ? 0.8 : 0) + (j === 0 ? 1.6 : 0))); });
  }));
  // 16. a clinker tip: a bank in terraces, each four columns deeper than the last, lumps fused in bands, glazed black here and there
  K.push(mk('cip_clinker_tip', 'Clinker tip in fused terraces', 32, OLE, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const xi = x % 16, depth = 22 + Math.floor(xi / 4) * 3;
      for (let y = 0; y <= depth; y++) { const xi5 = (x % 16) < 5 ? 0 : (x % 16) < 10 ? 1 : 2, cg = xi5 + 3 * Math.floor(x / 16) * 0, sh = Math.floor(hash(cg, 2, 18) * 5), band = Math.floor((y + sh) / 5), lw = 5, lx = cg, q = hash(lx, band, 18), j = (y + sh) % 5;
        let c = idx(EA, (q < 0.34 ? 1.4 : q < 0.7 ? 2 : 2.7) + (j === 0 ? 0.8 : j === 4 ? -0.8 : 0) + ([4, 9, 15].includes(x % 16) ? 0.5 : [0, 5, 10].includes(x % 16) ? -0.6 : 0));
        if (q > 0.95 && j > 0 && j < 3 && ![0, 5, 10, 4, 9, 15].includes(x % 16)) c = idx(DP, 1.8 + (j === 1 ? 1.2 : 0));
        if (y === 0) c = idx(EA, 3.6); else if (y === 1) c = idx(EA, 3); if (y === depth) c = idx(EA, 0.6); img.px(x, y, c); } }
  }));
  // 17. the crest of an ash drift: a soft dune, its foot a long scallop, ripples running along it
  K.push(mk('cip_ash_crest', 'Ash-drift crest with a scalloped foot', 21, OLD, (img, n, W, T) => {
    for (let x = 0; x < W; x++) { const depth = 14 + 2 * Math.round(1.2 * Math.sin((x / 16) * Math.PI * 2 + 0.5));
      for (let y = 0; y <= depth; y++) { const rip = (y + Math.round(1.4 * Math.sin((x / 16) * Math.PI * 2 + y * 0.3))) % 6; let t = y === 0 ? 4.4 : y === 1 ? 3.8 : 3 + (rip === 0 ? 0.6 : rip === 5 ? -0.6 : 0) - (y > depth - 3 ? 0.8 : 0); img.px(x, y, idx(ST, t)); } }
  }));
  // 18. a scorched oak workbench: a thick top knife-scored and burnt black in patches, an apron board, two stout legs shod in iron, a stretcher
  K.push(mk('cip_workbench', 'Scorched oak workbench on shod legs', 39, OLW, (img, n, W, T) => {
    slab(img, n, [3.6, 3.2, 2.8, 2.2, 1.4], WD, jt);
    T((x0, role, t) => { rc(img, x0 + 2 + (t % 3) * 3, 2, 5, 2, idx(BK, 1.4)); for (const x of [x0 + 9 + (t % 2), x0 + 3]) img.px(x, 1, idx(WD, 2.4)); });
    fillR(img, 0, W, 5, [2.4, 2.4, 2.2, 2, 1.4], WD); for (let x = 0; x < W; x++) if (x % 16 === 0) for (let y = 5; y < 10; y++) img.px(x, y, idx(WD, 0.8));
    T((x0, role) => { if (legRole(role)) { const lx = role === 'e' ? x0 + 9 : role === 'w' ? x0 + 3 : x0 + 6; rc(img, lx, 10, 4, 25, (i, j) => idx(WD, 2.3 + (i === 3 ? 0.8 : 0) - (i === 0 ? 0.8 : 0))); rc(img, lx - 1, 35, 6, 4, (i, j) => IR[j === 0 ? 4 : j === 3 ? 1 : i === 5 ? 3 : 2]); } });
    fillR(img, 0, W, 24, [2.4, 2, 1.2], WD);
  }));
  // 19. a bellows board: a plank over a pleated leather bag banded in oak ribs, the lower board, a flat strap and ring at the lever end
  K.push(mk('cip_bellows_board', 'Plank over a pleated leather bellows bag', 29, OLB, (img, n, W, T) => {
    slab(img, n, [3.4, 3, 2.4, 1.6], WD, jt);
    for (let y = 4; y < 22; y++) for (let x = 1; x < W - 1; x++) { const band = Math.floor((y - 4) / 6), j = (y - 4) % 6, rib = j < 2; let c;
      if (rib) c = idx(WD, 2 + (j === 0 ? 0.8 : -0.4)); else { const xx = (x + band * 3) % 8; c = idx(EA, 1.6 + (j === 2 ? 0.4 : j === 5 ? -0.8 : 0) + (xx < 2 ? -0.6 : xx > 5 ? 0.5 : 0)); } img.px(x, y, c); }
    fillR(img, 0, W, 22, [2.4, 2, 1.6, 0.8], WD);
    T((x0, role) => { if (role === 'w' || role === 's') { rc(img, 2, 5, 3, 17, (i, j) => idx(IR, 2.6 + (i === 2 ? 1 : 0))); rc(img, 1, 22, 5, 5, (i, j) => (i === 0 || j === 4 || (i === 4) || j === 0 ? idx(IR, 3.4) : idx(IR, 0.4))); } });
  }));
  // 20. a plank laid on charred stumps: every stump its own height, bark furrowed, a root flare at the foot
  K.push(mk('cip_stump_row', 'Plank laid across charred stumps', 27, OLB, (img, n, W, T) => {
    slab(img, n, [3.4, 3, 2.4, 1.6], WD, jt);
    T((x0, role, t) => { const h = 15 + Math.floor(hash(t, 5, 19) * 7), w0 = 3 + (t % 2);
      for (let y = 4; y < 4 + h; y++) { const fl = y > 4 + h - 4 ? (y - (4 + h - 4)) : 0; for (let x = x0 + w0 - fl; x < x0 + 13 + fl - (t % 2) * 1; x++) { const xi = x - x0, furrow = (xi + y * 0) % 3 === 0 && hash(xi, y >> 2, 20) < 0.6; let c = idx(BK, 2 + (xi > 10 ? 0.7 : 0) - (xi < w0 + 1 ? 0.8 : 0) - (furrow ? 0.9 : 0) + (y === 4 ? -0.8 : 0) - (y >= 4 + h - 1 ? 1 : 0)); img.px(x, y, c); } } });
  }));
  return K;
}
