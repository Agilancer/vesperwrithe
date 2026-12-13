// ROSTER (30 ledges; h = rows from the walking line to the lowest part)
//  stone/plaster (A)  corbel_table 18 | grotesque_corbels 24 | turret_landing 25 | dais_edge 26 (carpet falls over its face) | mantel_shelf 22 (bell frieze) | gilt_cornice 14 | shield_course 22 | lion_bench 26
//  oak, wall-built and furniture (B)  minstrel_front 26 | tankard_shelf 22 | antler_rack 28 (tines up) | collar_rail 24 | feast_table 36 | sideboard_top 40 | ledger_chests 38 | pew_backs 34
//  offices and kennels (C)  pigeonhole_desk 40 | exchequer_table 36 | hound_kennel 28 | bed_side 30 | tun_cradle 30 | loft_landing 44 | giant_femur 26
//  hung on chains (D, chain: true)  corona_deck 19 | kettle_beam 34 | fetter_beam 26 | banner_batten 34 | banded_beam 16 ; standing: tilt_barrier 34 | chained_desk 36
// The Keep's ledges, part A: eight in stone and plaster, built into the walls of the halls (corbel table, grotesque corbels,
// turret landing, dais, mantel, cornice, shield course, lion bench). The walking row is always quiet stone; the colour is below it.
import { mk, slab, fillR, gl, rc, jt, idx, hash, E, Z, bellG } from './_plats_kit.mjs';
const HL = E.hall, IR = E.iron, CP = E.carpet, GD = E.gold, BN = Z.bone, GR = E.grass, SKY = E.sky;
const TOPS = [7, 6, 5, 5, 4, 3];

export function partA() {
  const kinds = [];
  // 1. a slab on an arched corbel table: little stepped corbels, a blind round arch between each pair
  kinds.push(mk('corbel_table', 'Arched corbel table', 18, HL[0], (img, n, W, T) => {
    slab(img, n, TOPS, HL, jt); fillR(img, 0, W, 6, [2], HL);
    for (let x = 0; x < W; x++) { const lx = x % 8;
      for (let y = 7; y < 17; y++) {
        let c = HL[4];
        if (lx < 3 && y < 11) c = lx === 0 ? HL[3] : lx === 2 ? HL[6] : HL[5];
        else if (lx === 1 && y < 13) c = HL[3];
        else if (lx >= 3) { const u = (lx - 5.5) / 2.6, v = (y - 13) / 6.4; if ((u * u + v * v < 1 && y <= 13) || (y > 13 && lx >= 3 && lx <= 7 && y < 17)) c = (lx === 3 || y === 16) ? HL[2] : HL[1]; else if (lx === 7) c = HL[3]; }
        img.px(x, y, c);
      } }
    for (let x = 0; x < W; x++) img.px(x, 17, HL[2]);
  }));

  // 2. a slab carried on grotesque heads, face on: horned brow, hollow eyes, a snarl with two fangs
  kinds.push(mk('grotesque_corbels', 'Grotesque corbels', 24, HL[0], (img, n, W, T) => {
    slab(img, n, TOPS, HL, jt); fillR(img, 0, W, 6, [4, 2, 1], HL);
    const face = ['.H......H.', 'HHEEEEEEHH', 'HEEEEEEEEh', '.EDEEEEDE.', '.EkkEEkkE.', '.EDEEEEDE.', '..EEdddEE.', '..EdBdBdE.', '..EdBdBdE.', '...EdddE..', '....EEE...'];
    T((x0, role) => { if (role === 'm') return; gl(img, x0 + 3, 9, face.join('|'), { H: HL[3], E: HL[5], e: HL[6], h: HL[6], D: HL[2], d: HL[1], k: IR[0], B: BN[2] });
      for (let y = 9; y < 20; y++) { img.px(x0 + 12, y, img.get(x0 + 12, y) ? HL[6] : 0); } });
  }));

  // 3. the landing of a stair turret: a flag on a band of masonry, stepped out of the wall on inverted courses
  kinds.push(mk('turret_landing', 'Stair-turret landing', 25, HL[0], (img, n, W, T) => {
    slab(img, n, TOPS, HL, jt); fillR(img, 0, W, 6, [2], HL);
    for (let y = 7; y < 11; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(HL, y === 7 ? 5 : y === 10 ? 2 : (x % 16 === 8 ? 2 : 4)));
    T((x0, role) => { if (role === 'm') return; for (let k = 0; k < 3; k++) { const hw = 7 - k * 2, y0 = 11 + k * 4;
      for (let y = y0; y < y0 + 4; y++) for (let x = x0 + 8 - hw; x < x0 + 8 + hw; x++) img.px(x, y, idx(HL, y === y0 ? 6 : y === y0 + 3 ? 2 : x === x0 + 7 + hw ? 5 : x === x0 + 8 - hw ? 3 : 4)); }
      for (let y = 23; y < 25; y++) { img.px(x0 + 7, y, HL[3]); img.px(x0 + 8, y, HL[2]); } });
  }));

  // 4. the edge of a dais: a stone slab nosed over two courses of ashlar, a stepped plinth, the carpet falling over the front at the middle
  kinds.push(mk('dais_edge', 'Dais edge, carpeted', 26, HL[0], (img, n, W, T) => {
    slab(img, n, TOPS, HL, jt);
    for (let y = 6; y < 22; y++) for (let x = 0; x < W; x++) { const c = (y - 6) >> 3, ly = (y - 6) % 8, lx = (x + (c ? 8 : 0)) % 16; img.px(x, y, idx(HL, ly === 7 ? 1 : lx === 15 ? 1 : ly === 0 ? 5 : lx === 14 ? 5 : 4)); }
    for (let x = 0; x < W; x++) { img.px(x, 22, HL[6]); img.px(x, 23, HL[3]); img.px(x, 24, HL[3]); img.px(x, 25, HL[1]); }
    for (const x of [0, W - 1]) for (let y = 6; y < 25; y++) img.px(x, y, idx(HL, x === 0 ? 2 : 5));
    T((x0, role) => { if (role !== 'c' && role !== 's') return;
      for (let y = 1; y < 25; y++) for (let x = x0 + 4; x < x0 + 12; x++) { const e = Math.min(x - x0 - 4, x0 + 11 - x); img.px(x, y, e === 0 ? GD[1] : e === 1 ? (y % 6 < 3 ? GD[2] : CP[1]) : idx(CP, 2 + (x > x0 + 8 ? 1 : 0) - (y > 21 ? 1 : 0))); }
      for (let x = x0 + 4; x < x0 + 12; x += 2) { img.px(x, 25, GD[1]); img.px(x + 1, 25, GD[0]); } });
  }));

  // 5. a chimney mantel: the shelf, a fluted frieze with the bell on it, a row of dentils, a console at each end
  kinds.push(mk('mantel_shelf', 'Chimney mantel', 22, HL[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 6, 5, 4, 2], HL, jt);
    for (let y = 6; y < 14; y++) for (let x = 0; x < W; x++) { const lx = x % 4; img.px(x, y, idx(HL, y === 6 ? 2 : lx === 0 ? 2 : lx === 3 ? 5 : 4)); }
    for (let x = 0; x < W; x++) { const lx = x % 4; img.px(x, 14, lx < 2 ? HL[6] : HL[1]); img.px(x, 15, lx < 2 ? HL[3] : HL[1]); }
    T((x0, role) => {
      if (role === 'c' || role === 's') { rc(img, x0 + 3, 6, 10, 8, HL[2]); bellG(img, x0 + 8, 6, GD, 2); }
      if (role === 'w' || role === 's') { for (let y = 16; y < 22; y++) for (let x = x0 + 1; x < x0 + 6 - (y > 18 ? 2 : 0); x++) img.px(x, y, idx(HL, y === 16 ? 6 : x === x0 + 1 ? 3 : x >= x0 + 4 - (y > 18 ? 2 : 0) ? 5 : 4)); img.px(x0 + 2, 21, HL[2]); }
      if (role === 'e' || role === 's') { for (let y = 16; y < 22; y++) for (let x = x0 + 10 + (y > 18 ? 2 : 0); x < x0 + 15; x++) img.px(x, y, idx(HL, y === 16 ? 6 : x === x0 + 10 + (y > 18 ? 2 : 0) ? 3 : x >= x0 + 13 ? 5 : 4)); img.px(x0 + 13, 21, HL[2]); } });
  }));

  // 6. a plaster cornice: the lip, an egg-and-dart band picked out in gilt, a bead, a row of dentils
  kinds.push(mk('gilt_cornice', 'Cornice, egg-and-dart', 14, HL[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 5, 4], HL, jt); fillR(img, 0, W, 4, [1], HL);
    for (let x = 0; x < W; x++) { const lx = x % 4;
      for (let y = 5; y < 9; y++) { let c = HL[3]; if (lx < 3 && !((lx === 0 || lx === 2) && (y === 5 || y === 8))) c = lx === 2 ? GD[3] : lx === 0 ? GD[1] : GD[2]; else if (lx === 3 && y > 5 && y < 8) c = HL[1]; img.px(x, y, c); }
      img.px(x, 9, x % 2 ? HL[3] : GD[2]);
      for (let y = 10; y < 14; y++) img.px(x, y, lx < 2 ? idx(HL, y === 10 ? 6 : y === 13 ? 3 : 5) : HL[1]); }
  }));

  // 7. a string course with a carved shield on each tile of its face: the bell on gules, a chevron on sable, a bend on vert
  kinds.push(mk('shield_course', 'String course of shields', 22, HL[0], (img, n, W, T) => {
    slab(img, n, TOPS, HL, jt);
    for (let y = 6; y < 22; y++) for (let x = 0; x < W; x++) { const ly = (y - 6) % 8, lx = (x + (y > 13 ? 8 : 0)) % 16; img.px(x, y, idx(HL, ly === 7 ? 1 : lx === 15 ? 1 : ly === 0 ? 4 : 3)); }
    T((x0, role, t) => { const k = t % 3, cx = x0 + 8;
      const inside = (x, y) => { const j = y - 8; if (j < 0 || j > 12) return false; const hw = j < 6 ? 4.8 : 4.8 * (1 - (j - 5.5) / 7.5); return Math.abs(x - cx + 0.5) < hw; };
      for (let y = 7; y < 22; y++) for (let x = cx - 7; x < cx + 7; x++) { if (inside(x, y)) { const ring = !inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1); let c = k === 0 ? CP[2] : k === 1 ? IR[1] : GR[3]; if (ring) c = !inside(x, y - 1) || !inside(x + 1, y) ? HL[6] : HL[2]; img.px(x, y, c); } else if (inside(x + 1, y) || inside(x, y - 1)) img.px(x, y, HL[1]); }
      if (k === 0) bellG(img, cx, 10, GD, 3); if (k === 1) for (let q = 0; q < 3; q++) { rc(img, cx - 3 + q, 10 + q, 2, 1, BN[2]); rc(img, cx + 2 - q, 10 + q, 2, 1, BN[1]); rc(img, cx - 3 + q, 13 + q, 2, 1, BN[2]); rc(img, cx + 2 - q, 13 + q, 2, 1, BN[1]); }
      if (k === 2) for (let q = 0; q < 7; q++) { img.px(cx - 3 + q, 10 + Math.round(q * 0.9), GD[3]); img.px(cx - 2 + q, 10 + Math.round(q * 0.9), GD[2]); } });
  }));

  // 8. a stone bench on lion-paw pedestals: the seat a slab, the legs thighed and ending in claws
  kinds.push(mk('lion_bench', 'Stone bench on lion-paw legs', 26, HL[0], (img, n, W, T) => {
    slab(img, n, [7, 6, 5, 5, 4, 3, 2], HL, jt); fillR(img, 0, W, 7, [3, 1], HL);
    T((x0, role) => { if (role === 'm') return;
      const leg = ['.EEEEEEEE.', '.EEEEEEEE.', '..EEEEEE..', '..eEEEEE..', '..eEEEEd..', '...EEEd...', '...eEEd...', '...eEEd...', '..eEEEEd..', '.eEEEEEEd.', 'eEEEEEEEEd', 'EEeEEeEEdd', 'EDDEEDDEDd'];
      gl(img, x0 + 3, 9, leg.join('|'), { E: HL[4], e: HL[6], d: HL[2], D: HL[1] }); });
  }));
  return kinds;
}
