// ROSTER (30 ledges; h = rows from the walking line to the lowest part). The walking row is always quiet pale marble, wood or bronze; the colour is below it.
//  marble, wall-built and standing (A): cusped_arcade 20 | acanthus_corbels 26 | trefoil_parapet 26 | baluster_rail 32 | tomb_loculi 42 | sarcophagus_chest 30 | fallen_shaft 18 | plinth_bell 30 | bead_architrave 18 | attic_base 20
//  weathered stone and masonry (B): buttress_stages 36 | springer_fan 30 | hopper_downspout 32 | ballflower_course 16 | dogtooth_band 14 | votive_niches 28 | basin_gadroons 24 | bench_scrolled 28 | wisteria_trunk 28 | fern_rock 30
//  garden, timber and hung on chains (C, chain: true marked): rose_lattice 32 | chained_planter 22 (chain) | wind_chimes 34 (chain) | censer_beam 38 (chain) | swing_seat 16 (chain) | bronze_lattice_deck 16 (chain)
//    pantile_eaves 24 | stepping_stones 18 | inscription_lintel 18 | mason_scaffold 36
// The Cloister's ledges, part A: ten in white marble (arcade, corbels, parapet, balusters, tomb niches, chest, fallen shaft, plinth, architrave, column base).
import { mk, slab, fillR, gl, rc, jt, idx, hash, E, Z, MB, BZ, VG, GR, LF, TOPM, rnd, ashlar, bellG } from './_plats_kit.mjs';
const OL = MB[0];

export function partA() {
  const kinds = [];
  // 1. a slab over a cloister arcade in miniature: pointed trefoil-headed arches on twin colonnettes
  kinds.push(mk('cusped_arcade', 'Cusped arcade under a slab', 20, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    for (let x = 0; x < W; x++) { const lx = x % 8;
      for (let y = 8; y < 19; y++) {
        let c = null;
        if (lx === 0 || lx === 1) c = y === 8 || y === 9 ? MB[6] : lx === 0 ? MB[4] : MB[6];        // colonnette
        else { const u = lx - 4.5, top = 10 + Math.abs(u) * 1.6; if (y >= top - (Math.abs(u) < 0.6 ? 0.8 : 0)) c = lx === 2 ? MB[3] : lx === 7 ? MB[1] : MB[1]; if (y >= 10 && y <= 11 && Math.abs(u) >= 1.5 && Math.abs(u) < 2.6 && y < top + 1.2) c = MB[6]; }
        if (c === null) c = MB[4]; if (y >= 16) c = lx < 2 ? MB[6] : y === 16 ? MB[7] : y === 17 ? MB[5] : MB[3]; img.px(x, y, c); }
      img.px(x, 19, MB[2]); }
    for (let x = 0; x < W; x += 8) { img.px(x, 18, MB[2]); img.px(x + 1, 18, MB[3]); }
  }));

  // 2. a slab on acanthus corbels: a block, a leaf scrolling outward each side, a drop below
  kinds.push(mk('acanthus_corbels', 'Acanthus corbels', 20, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    const g = ['..AAAAAAAAAA..', '..ABBBBBBBBC..', '..ABBBBBBBBC..', '..aAABBBBCCd..', '.aaaAABBCCddd.', '.aa.aABBCd.dd.', '.a..aABBCd..d.', '.....ABBBC....', '.....ABBBC....', '.....aABCd....', '.....aAACd....', '......aad.....'];
    T((x0, role) => { if (role === 'm') return; gl(img, x0 + 1, 7, g.join('|'), { A: MB[7], B: MB[5], C: MB[3], a: MB[6], d: MB[2] }); });
  }));

  // 3. a parapet pierced with trefoils: the night shows through the holes
  kinds.push(mk('trefoil_parapet', 'Parapet pierced with trefoils', 26, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [2], MB);
    for (let y = 7; y < 22; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, y === 7 ? 3 : (x % 16 === 0) ? 3 : (x % 16 === 15) ? 6 : 5));
    T((x0) => { const holes = [[8, 10, 2.6], [5.4, 14.4, 2.6], [10.6, 14.4, 2.6]];
      for (let y = 8; y < 21; y++) for (let x = 2; x < 14; x++) { let inn = false; for (const [cx, cy, r] of holes) if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < r) inn = true; if (x >= 7 && x <= 8 && y >= 12 && y <= 15) inn = true; if (inn) img.px(x0 + x, y, E.sky[x < 8 && y > 14 ? 3 : 2]); }
      for (let y = 8; y < 21; y++) for (let x = 2; x < 14; x++) { const here = img.a(x0 + x, y) && img.get(x0 + x, y) === E.sky[2] || img.get(x0 + x, y) === E.sky[3]; if (here && (img.get(x0 + x, y + 1) !== E.sky[2] && img.get(x0 + x, y + 1) !== E.sky[3])) img.px(x0 + x, y + 1, MB[7]); } });
    fillR(img, 0, W, 22, [6, 5, 3, 2], MB);
  }));

  // 4. a balustrade: a handrail slab on turned vase balusters, a plinth rail below
  kinds.push(mk('baluster_rail', 'Vase-baluster rail', 32, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    const prof = [1.5, 2, 2.5, 2.5, 2, 1.5, 1.5, 2.5, 3.5, 4, 4, 3.5, 3, 2.2, 1.6, 1.5, 2.2, 2.8, 2.8, 2.2];
    for (let k = 0; k < W / 8; k++) { const cx = k * 8 + 4; prof.forEach((hw, j) => { const y = 8 + j; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { const u = (x - (cx - hw)) / (2 * hw); img.px(x, y, idx(MB, rnd(u) + (j === 0 ? -1 : 0))); } }); }
    fillR(img, 0, W, 28, [6, 5, 4, 3], MB);
    for (let x = 0; x < W; x += 16) for (let y = 28; y < 32; y++) img.px(x, y, MB[2]);
  }));

  // 5. wall tombs: a cornice over two tiers of burial niches, each shut by an inscribed slab with a cross
  kinds.push(mk('tomb_loculi', 'Wall tombs in two tiers', 42, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 1], MB);
    for (let y = 8; y < 41; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, (x % 16 === 0) ? 3 : (x % 16 === 15) ? 6 : 4));
    for (const y0 of [9, 25]) T((x0) => {
      for (let y = y0; y < y0 + 13; y++) for (let x = x0 + 2; x < x0 + 14; x++) { const e = x === x0 + 2 || y === y0 || x === x0 + 13 || y === y0 + 12; img.px(x, y, e ? (y === y0 || x === x0 + 2 ? MB[1] : MB[6]) : MB[5]); }
      for (let k = 0; k < 6; k++) img.px(x0 + 8, y0 + 2 + k, MB[2]); img.px(x0 + 6, y0 + 4, MB[2]); img.px(x0 + 7, y0 + 4, MB[2]); img.px(x0 + 9, y0 + 4, MB[2]); img.px(x0 + 10, y0 + 4, MB[2]);
      for (let k = 0; k < 3; k++) { fillR(img, x0 + 4, x0 + 12 - k * 2, y0 + 9 + (k > 1 ? 1 : 0), [3], MB); } });
    fillR(img, 0, W, 22, [6, 3], MB); fillR(img, 0, W, 38, [6, 5, 2], MB);
  }));

  // 6. a stone chest: a moulded lid, a front with a quatrefoil in a panel (a bronze bell in it), ball feet
  kinds.push(mk('sarcophagus_chest', 'Sarcophagus chest', 30, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [6, 5, 3, 2], MB);
    for (let y = 10; y < 26; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, y === 10 ? 2 : 4));
    T((x0, role) => { for (let y = 12; y < 25; y++) for (let x = 2; x < 14; x++) { const e = x === 2 || y === 12 || x === 13 || y === 24; img.px(x0 + x, y, e ? (y === 12 || x === 2 ? MB[2] : MB[6]) : MB[3]); }
      for (const [cx, cy] of [[8, 15.2], [5.4, 18.5], [10.6, 18.5], [8, 21.8]]) for (let y = 12; y < 25; y++) for (let x = 2; x < 14; x++) if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < 2.9) img.px(x0 + x, y, MB[x + 0.5 < cx ? 5 : 6]);
      if (role === 'c' || role === 's') bellG(img, x0 + 8, 14, BZ, 3); });
    fillR(img, 0, W, 26, [5, 3, 2, 1], MB);
    for (let x = 1; x < W; x += 16) { for (const dx of [0, 12]) if (x + dx < W) { img.px(x + dx, 28, MB[5]); img.px(x + dx + 1, 28, MB[6]); img.px(x + dx, 29, MB[3]); img.px(x + dx + 1, 29, MB[3]); } }
  }));

  // 7. a fallen column shaft, lying: flutes along it, drum joints, a broken end
  kinds.push(mk('fallen_shaft', 'Fallen fluted shaft', 18, OL, (img, n, W, T) => {
    const ty = [7, 7, 6, 6, 6, 5, 5, 5, 4, 4, 4, 3, 3, 3, 2, 2, 1, 1];
    for (let y = 0; y < 18; y++) for (let x = 0; x < W; x++) { let t = ty[y] + (y % 3 === 2 ? -1 : 0) + (y > 0 && y % 3 === 0 ? 0 : 0); if ((x + 6) % 24 === 0) t = 1; else if ((x + 6) % 24 === 23) t += 1; img.px(x, y, idx(MB, t)); }
    for (let k = 0; k < 4; k++) { const x = Math.floor(hash(k, 1, 7) * (W - 6)) + 2; for (let j = 0; j < 4; j++) img.px(x + j, 4 + k * 3 + (j >> 1), MB[ty[4 + k * 3] - 2 < 0 ? 0 : ty[4 + k * 3] - 2]); }
    for (let y = 1; y < 18; y++) { const cut = Math.round(2 + 2 * Math.sin(y * 1.3)); for (let x = 0; x < cut; x++) img.px(x, y, 0); }
    for (let x = 6; x < W - 4; x += 20) for (let j = 0; j < 3; j++) { img.px(x, 17 - j, GR[2 + (j === 0 ? 1 : 0)]); img.px(x + 1, 17 - j, GR[2]); img.px(x + 2, 17 - j, GR[3]); }
  }));

  // 8. a statue plinth: a cap, a die with a panel, a stepped base; the bell in a roundel at the middle
  kinds.push(mk('plinth_bell', 'Plinth with a bell roundel', 30, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [6, 5, 3, 2], MB);
    for (let y = 10; y < 25; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(MB, (x % 16 === 0) ? 3 : (x % 16 === 15) ? 6 : y === 10 ? 3 : 4));
    T((x0, role) => { if (role === 'c' || role === 's') { for (let y = 11; y < 24; y++) for (let x = 2; x < 14; x++) { const d = Math.hypot(x + 0.5 - 8, y + 0.5 - 17.5); if (d < 5.6) img.px(x0 + x, y, d > 4.4 ? MB[6 - (x < 8 ? 3 : 0)] : MB[3]); } bellG(img, x0 + 8, 13, BZ, 3); }
      else { for (let k = 0; k < 3; k++) fillR(img, x0 + 3, x0 + 13 - (k === 2 ? 4 : 0), 13 + k * 3, [3], MB); } });
    fillR(img, 0, W, 25, [6, 4, 3], MB); fillR(img, 0, W, 28, [5, 3], MB);
  }));

  // 9. an architrave of three stepped fasciae and a bead-and-reel
  kinds.push(mk('bead_architrave', 'Architrave, fasciae and bead-and-reel', 18, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt);
    fillR(img, 0, W, 6, [6, 4, 3], MB); fillR(img, 0, W, 9, [6, 5, 3], MB); fillR(img, 0, W, 12, [6, 5, 4, 2], MB);
    for (let x = 0; x < W; x++) { const lx = x % 6; img.px(x, 16, lx < 2 ? MB[7] : lx < 4 ? MB[3] : MB[5]); if (lx < 2) img.px(x, 17, MB[4]); else img.px(x, 17, MB[1]); }
    for (let x = 15; x < W; x += 16) for (let y = 6; y < 16; y++) img.px(x, y, MB[2]);
  }));

  // 10. an Attic base: two tori on a scotia, a plinth beneath
  kinds.push(mk('attic_base', 'Attic column base', 20, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt);
    fillR(img, 0, W, 6, [5, 7, 6, 5, 3], MB); fillR(img, 0, W, 11, [1, 2, 3, 2], MB); fillR(img, 0, W, 15, [5, 7, 6, 4, 3], MB);
    for (let x = 0; x < W; x += 16) { for (let y = 6; y < 20; y++) img.px(x + 15, y, MB[y > 10 && y < 15 ? 1 : 3]); }
    fillR(img, 0, W, 19, [2], MB);
  }));
  return kinds;
}
