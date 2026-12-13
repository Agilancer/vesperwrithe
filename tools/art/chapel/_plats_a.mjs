// ROSTER (40 ledges; h = rows from the walking line to the lowest part; the walking row is always quiet pale stone, oak or dull iron; colour is below it)
//  A stone, wall-built (10): altar_step_inlay 18 | credence_trefoils 24 | lily_corbels 26 | tomb_chest_weepers 30 | font_plinth_panels 24 | raven_cornice 22 | hood_mould_ledge 28 | graduated_sedilia 32 | relic_niche_shelf 30 | ballflower_course 14
//  B oak and timber (10): choir_stall_ogee 32 | pew_quatrefoil 28 | rood_beam_vine 30 | organ_gallery_pipes 36 | bell_frame_beam 42 | belfry_landing 32 | confessional_cornice 34 | vestment_chests 26 | choir_book_shelf 28 | hassock_bench 24
//  C glass, iron and the ruined (10): glass_sill 26 | iron_hurdle_screen 28 | brass_rail_lilies 24 | lantern_bracket_shelf 30 | tracery_balcony 30 | yew_root_bank 32 | leaded_roof_walk 20 | pew_barricade 36 | fallen_voussoirs 26 | cemetery_coping 22
//  D hung from the vault on black iron chains (10, chain: true): loft_deck_angels 26 | iron_lily_gangway 20 | glass_pane_walk 22 | pulpit_landing 28 | reliquary_shelf_hung 24 | bell_beam_hung 40 | plank_walk_chains 16 | lamp_beam_hung 34 | bell_metal_slab 22 | tracery_panel_hung 30
// The Chapel's ledges, part A: ten of pale stone, built into the wall.
import { mk, slab, fillR, fn, bx, idx, hash, MB, ST, BZ, IR, WD, GD, TOPM, rnd, bellS, rc } from './_plats_kit.mjs';
const OL = MB[0], jt = (x, y) => (x % 16 === 15 && y > 0 && y < 4 ? -2 : 0);

export function partA() {
  const kinds = [];
  // 1. the step before the altar: a slab, a riser with a brass strip let in (studded), a lily cut in the stone between
  kinds.push(mk('altar_step_inlay', 'Altar step with brass inlay', 18, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [4, 2], MB);
    fn(img, 0, 8, W, 16, (x, y, i, j) => { const lx = x % 16; if (j === 3 || j === 4) return j === 3 ? idx(BZ, 4) : idx(BZ, 2); if (j === 2) return idx(MB, 6); return idx(MB, 4 + (lx === 15 ? 1 : lx === 0 ? -1 : 0) - (j > 4 ? 1 : 0)); });
    for (let x = 4; x < W; x += 16) { img.px(x, 11, BZ[6]); img.px(x + 1, 11, BZ[5]); img.px(x, 12, BZ[3]); }
    T((x0) => { const g = ['..x..', '.xxx.', 'xxxxx', '..x..']; g.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] === 'x') img.px(x0 + 5 + i, 8 + j, MB[7]); }); });
    fillR(img, 0, W, 16, [3, 2], MB);
  }));

  // 2. a credence shelf: a slab over a trefoil-headed arcade on colonnettes, dark in the recesses
  kinds.push(mk('credence_trefoils', 'Credence shelf over trefoil arcade', 24, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    fn(img, 0, 8, W, 23, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5, hd = Math.hypot(u, y - 14);
      if (lx < 2 || lx > 13) return idx(MB, lx === 0 || lx === 15 ? 6 : lx === 1 ? 4 : 5);
      const inn = Math.abs(u) < 5.2 && (y >= 14 || hd < 5.8 || Math.abs(u) < 2.5 + (y - 10) * 0.2 + 0 && y > 9);
      if (inn) { const tr = [[0, 11], [-2.2, 14], [2.2, 14]].some(([a, b]) => Math.hypot(u - a, y - b) < 1.8) && y < 15; return idx(MB, tr ? 4 : lx < 5 ? 2 : 1); }
      return idx(MB, 5); });
    fillR(img, 0, W, 22, [4, 2], MB);
  }));

  // 3. a slab on corbels carved as lily buds: a stepped bracket ending in a rounded bud, a leaf each side
  kinds.push(mk('lily_corbels', 'Lily-bud corbels', 26, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    T((x0, role) => { if (role === 'm' && n > 2) return; const cx = x0 + 8;
      for (let y = 8; y < 24; y++) { const hw = y < 11 ? 6 : y < 15 ? 4.5 : y < 20 ? 3.2 : 2.2; const bud = y > 19; for (let x = Math.ceil(cx - hw - 0.5); x < cx + hw; x++) { const u = (x - (cx - hw)) / (2 * hw); img.px(x, y, idx(MB, bud ? (rnd(u) - 0 > 4 ? 6 : 4) : rnd(u) - 1 + (y < 9 ? 0 : 0))); } }
      for (const s of [-1, 1]) for (let k = 0; k < 5; k++) { img.px(cx + s * (3 + k), 12 + (k >> 1), MB[s > 0 ? 6 : 3]); img.px(cx + s * (3 + k), 13 + (k >> 1), MB[s > 0 ? 4 : 2]); }
      img.px(cx - 1, 20, MB[7]); img.px(cx, 20, MB[7]); });
  }));

  // 4. a tomb chest: a moulded lid, a front of niches holding weepers (little robed figures) between pilasters, a plinth
  kinds.push(mk('tomb_chest_weepers', 'Tomb chest with weepers', 30, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [6, 4, 3], MB);
    fn(img, 0, 9, W, 26, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5; if (lx < 3 || lx > 12) return idx(MB, lx === 2 ? 3 : lx === 13 ? 6 : 5);
      const arch = Math.abs(u) < 3.8 && (y >= 13 || Math.abs(u) < 3.8 - (13 - y) * 0.9); if (!arch) return idx(MB, 5);
      const fig = Math.hypot(u, y - 14.5) < 1.9 || (y >= 16 && y < 25 && Math.abs(u) < 1.6 + (y - 16) * 0.12); return fig ? idx(MB, u > 0 ? 7 : 5) : idx(MB, 2 - (u < -1 ? 0 : 1)); });
    fillR(img, 0, W, 26, [5, 3, 2, 1], MB);
  }));

  // 5. the plinth of a font: a cap, a band of quatrefoil panels, a stepped foot
  kinds.push(mk('font_plinth_panels', 'Font plinth with quatrefoil panels', 24, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [6, 4, 3], MB);
    fn(img, 0, 9, W, 19, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5, v = y - 14; if (lx === 0 || lx === 15) return idx(MB, lx ? 6 : 3); const q = [[0, -2.4], [0, 2.4], [-2.4, 0], [2.4, 0]].some(([a, b]) => Math.hypot(u - a, v - b) < 2.5); return idx(MB, q ? (u < 0 ? 2 : 3) : (j === 0 ? 3 : 5)); });
    fillR(img, 0, W, 19, [6, 5, 3], MB); fillR(img, 0, W, 22, [4, 2], MB);
  }));

  // 6. a cornice with a frieze of raven heads (profile, a beak to the right) over a run of dentils
  kinds.push(mk('raven_cornice', 'Cornice with raven-head frieze', 22, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [5, 3], MB);
    fn(img, 0, 8, W, 12, (x, y, i, j) => (x % 4 < 2 ? idx(MB, j === 0 ? 6 : 4) : idx(MB, 2)));
    fn(img, 0, 12, W, 21, (x, y, i, j) => idx(MB, j === 0 ? 3 : 4));
    T((x0) => { const g = ['..xxxx..', '.xxxxxx.', '.xxxxxxx', '.xxxxxxx', '..xxxxxx', '...xxxx.', '....xx..']; g.forEach((r, j) => { for (let i = 0; i < 8; i++) if (r[i] === 'x') img.px(x0 + 4 + i, 13 + j, idx(IR, 2 + (j < 2 && i > 3 ? 1 : 0))); }); img.px(x0 + 8, 14, MB[7]); });
    fillR(img, 0, W, 20, [3, 2], MB);
  }));

  // 7. a hood-mould ledge: a slab over round dripstone arches, each springing from a carved stop
  kinds.push(mk('hood_mould_ledge', 'Dripstone arches on carved stops', 28, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    fn(img, 0, 8, W, 27, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5, d = Math.hypot(u, y - 17), stop = lx < 3 || lx > 12;
      if (y > 24) return idx(MB, 3 - (y > 25 ? 1 : 0));
      if (d < 7.5 && y <= 24) return idx(MB, 1 + (u < -3 ? 1 : 0)); if (d < 10.5 && y < 19) return idx(MB, u > 0 ? 7 : 5 - (d > 9.4 ? 1 : 0));
      if (stop && y > 17) return idx(MB, lx < 3 ? 4 : 6); return idx(MB, 4 - (y < 9 ? 1 : 0)); });
    T((x0) => { for (const dx of [0, 15]) { img.px(x0 + dx, 20, MB[7]); img.px(x0 + dx, 21, MB[5]); img.px(x0 + dx, 22, MB[3]); } });
  }));

  // 8. sedilia: three seats of stepped heights under cusped heads, the seat tops showing as lit shelves
  kinds.push(mk('graduated_sedilia', 'Graduated sedilia', 32, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [3, 2], MB);
    fn(img, 0, 8, W, 31, (x, y, i, j) => { const lx = x % 16, bay = Math.floor(x / 16), u = lx - 7.5, seat = 22 + (bay % 3) * 2 - 2, hd = Math.hypot(u, y - 15);
      if (lx < 2) return idx(MB, lx === 0 ? 6 : 4); if (lx > 13) return idx(MB, lx === 15 ? 3 : 5);
      if (y >= seat) return y === seat ? idx(MB, 7) : y === seat + 1 ? idx(MB, 5) : idx(MB, 4 - (y > 28 ? 1 : 0));
      const open = Math.abs(u) < 5.4 && (y >= 15 || hd < 5.6); if (!open) return idx(MB, 5);
      return idx(MB, u < -2 ? 2 : 1); });
    fillR(img, 0, W, 30, [3, 2], MB);
  }));

  // 9. a shelf under a pointed niche where a reliquary casket stands (a little house of dull bronze), a dark ground behind
  kinds.push(mk('relic_niche_shelf', 'Shelf with a reliquary niche', 30, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [4, 2], MB);
    fn(img, 0, 8, W, 29, (x, y, i, j) => { const lx = x % 16, u = lx - 7.5; if (lx < 2 || lx > 13) return idx(MB, lx === 0 ? 6 : lx === 15 ? 3 : 5);
      const open = Math.abs(u) < 5.4 && (y >= 16 || Math.abs(u) < 5.4 - (16 - y) * 0.55); if (!open) return idx(MB, 5);
      if (y >= 25) return idx(MB, y === 25 ? 7 : 4);
      const bx0 = Math.abs(u) < 3.6 && y >= 18 && y < 25, roof = y >= 14 && y < 18 && Math.abs(u) < 3.6 - (17 - y) * 0 && Math.abs(u) <= (y - 13.5) * 1.1;
      if (bx0) return idx(BZ, (y === 18 ? 4 : 2) + (u > 1.5 ? 1 : 0) - (u < -2 ? 1 : 0)); if (roof) return idx(BZ, 3 + (u > 0 ? 1 : 0));
      return idx(MB, u < -1 ? 1 : 0); });
    fillR(img, 0, W, 29, [3], MB);
  }));

  // 10. a string course set with ballflowers: three-petalled globes in a hollow moulding
  kinds.push(mk('ballflower_course', 'String course of ballflowers', 14, OL, (img, n, W, T) => {
    slab(img, n, TOPM, MB, jt); fillR(img, 0, W, 6, [4, 2], MB);
    fn(img, 0, 8, W, 13, (x, y, i, j) => idx(MB, j === 0 ? 3 : 2));
    T((x0) => { for (const dx of [4, 12]) for (let j = 0; j < 5; j++) for (let i = -2; i <= 2; i++) { const d = Math.hypot(i, j - 2); if (d < 2.6) img.px(x0 + dx + i, 8 + j, idx(MB, d > 1.9 ? 4 : i > 0 && j < 3 ? 7 : 5)); } });
    fillR(img, 0, W, 13, [3], MB);
  }));
  return kinds;
}
