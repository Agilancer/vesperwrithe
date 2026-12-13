// The Undercroft's ledges, part A: eight in cooper's oak and the vintner's furniture (kegs, tubs, a vat, a hoop rack, a press bed, a ladder plank, a grain bin, a cheese rack).
//
// ROSTER (40 ledges; h = rows from the walking line to the lowest part)
//  A  keg_row 26 plank on lying kegs | tub_row 22 coopered tubs | vat_rim 40 fermenting vat | hoop_rack 26 shelf, hoops hung | press_bed 22 press bed and spout | ladder_planks 40 plank on two ladders | grain_bin 34 slatted bin | cheese_rack 40 cheese trays
//  B  straw_bales 30 | crib_stack 32 timber cribbing | trolley_deck 21 caster trolley | gutter_grate 14 iron grating over a drain | arcade_slab 22 slab on brick arches | lintel_bricked 30 | lagar_rim 30 treading trough | slate_larder 24 slate on iron brackets
//  C  brick_rubble 22 | prop_shelf 30 earth shelf, pit props | cistern_coping 18 | butcher_block 32 | basket_bank 28 wicker | weigh_deck 34 platform scale | meat_safe 36 pierced tin | icehouse_stack 34 ice in straw
//  D  mushroom_beds 30 | crock_bank 30 | chain-hung: ham_beam 36 | hoist_sling 22 | bell_yoke 38 | funnel_beam 30
//  E  (extras) chain-hung: lamp_hooks, stave_cradle, rope_net, scale_pans, sausage_pole, cask_swing | standing: sill_pews, bottle_binn, rat_run, well_curb
import { Shape, render, box, cyl, mk, slab, fillR, gl, rc, jt, idx, hash, E, Z, HP, eyes, bev, up, dn } from './_plats_kit.mjs';
const WD = E.wood, IR = E.iron, EA = E.earth, HL = E.hall, CP = E.carpet, RG = Z.ragB, FC = Z.fleshC, BN = Z.bone, GM = Z.gambeson, LE = HP.leather;
const OAK = [5, 4, 4, 3, 2];
const cylH = (R, b) => ({ R, b, mode: 'cylH' });

export function partA() {
  const kinds = [];
  // 1. a plank laid over a row of kegs on their sides: stave lines, two hoops, a bung, a chock under each
  kinds.push(mk('keg_row', 'Plank over a row of kegs', 26, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt);
    const sh = new Shape(W, 26), hp = new Shape(W, 26), ck = new Shape(W, 26);
    T((x0) => { sh.poly([[x0 + 2, 6], [x0 + 14, 6], [x0 + 15, 10], [x0 + 15, 18], [x0 + 14, 22], [x0 + 2, 22], [x0 + 1, 18], [x0 + 1, 10]], 1); hp.rect(x0 + 3, 7, 2, 15, 1); hp.rect(x0 + 11, 7, 2, 15, 1); ck.poly([[x0 + 1, 22], [x0 + 8, 22], [x0 + 8, 25], [x0 + 3, 25]], 1); ck.poly([[x0 + 9, 22], [x0 + 15, 22], [x0 + 13, 25], [x0 + 9, 25]], 1); });
    render(img, sh, { 1: cylH(WD, 3) }); render(img, hp, { 1: cylH(IR, 3) }); render(img, ck, { 1: box(WD, 2) });
    T((x0) => { for (const y of [10, 14, 18]) for (let x = x0 + 5; x < x0 + 11; x++) img.px(x, y, dn(img.get(x, y), 1)); rc(img, x0 + 7, 13, 2, 2, WD[0]); img.px(x0 + 8, 13, WD[4]); });
  }));

  // 2. coopered tubs shoulder to shoulder: staves, an iron hoop, a twisted withy hoop, each tub shrinking to its foot
  kinds.push(mk('tub_row', 'Row of coopered tubs', 22, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 3, 3, 2], WD, jt);
    for (let y = 5; y < 22; y++) for (let x = 0; x < W; x++) { const lx = x % 16, pin = y < 16 ? 0 : Math.floor((y - 15) / 2) + 1; if (lx < pin || lx > 15 - pin) continue;
      const st = Math.floor(x / 4), lt = x % 4; let t = 3 + (lt === 0 ? -2 : lt === 3 ? 1 : 0) + (hash(st, 1, 7) < 0.25 ? -1 : hash(st, 1, 7) > 0.8 ? 1 : 0); if (y > 18) t -= 1;
      if (lx === 0 || lx === 15) t = 1; let c = idx(WD, t);
      if (y === 7) c = IR[4]; else if (y === 8) c = IR[2]; else if (y === 15 || y === 16) c = idx(WD, (x + y) % 4 < 2 ? 5 : 3);
      img.px(x, y, c); }
  }));

  // 3. the side of a fermenting vat: tall staves, three iron hoops with rivet plates, a wine stain running from the rim, a tap on the middle tile
  kinds.push(mk('vat_rim', 'Fermenting vat, hooped', 40, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt);
    for (let y = 5; y < 36; y++) for (let x = 0; x < W; x++) { const lx = x % 5, st = Math.floor(x / 5); let t = 3 + (lx === 0 ? -2 : lx === 4 ? 1 : 0) + (hash(st, 2, 9) < 0.25 ? -1 : hash(st, 2, 9) > 0.8 ? 1 : 0); if (y > 30) t -= 1; img.px(x, y, idx(WD, t)); }
    for (let y = 36; y < 40; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, y === 36 ? 2 : 1));
    for (const hy of [9, 21, 32]) for (let x = 0; x < W; x++) { img.px(x, hy, IR[4]); img.px(x, hy + 1, IR[3]); img.px(x, hy + 2, IR[1]); }
    T((x0, role, t) => { for (const hy of [9, 21, 32]) { rc(img, x0 + 3, hy, 3, 3, IR[3]); img.px(x0 + 3, hy, IR[5]); img.px(x0 + 4, hy + 1, IR[1]); }
      if (t % 3 === 1) { for (let y = 5; y < 26; y++) for (const x of [x0 + 7, x0 + 8]) img.px(x, y, y % 9 === 8 ? idx(CP, 2) : y > 22 ? CP[1] : dn(img.get(x, y), 2)); rc(img, x0 + 7, 26, 2, 2, CP[1]); img.px(x0 + 7, 28, CP[2]); }
      if (role === 'c' || role === 's') { rc(img, x0 + 6, 26, 5, 3, IR[3]); rc(img, x0 + 10, 28, 2, 4, IR[2]); img.px(x0 + 6, 26, IR[5]); rc(img, x0 + 5, 25, 2, 5, WD[1]); rc(img, x0 + 11, 32, 1, 3, CP[2]); } });
  }));

  // 4. a shelf on two wall brackets, hoops hung below it from pegs: iron and twisted withy in turn
  kinds.push(mk('hoop_rack', 'Hoop rack', 26, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt); fillR(img, 0, W, 5, [2, 1], WD);
    T((x0, role, t) => { rc(img, x0 + 7, 7, 2, 2, WD[4]); img.px(x0 + 8, 8, WD[2]);
      const iron = t % 2 === 0, cx = x0 + 8, cy = 15;
      for (let y = 7; y < 23; y++) for (let x = cx - 7; x < cx + 7; x++) { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - cy); if (d > 7.2 || d < 5) continue; const l = ((x + 0.5 - cx) * 0.5 - (y + 0.5 - cy) * 0.6) / d;
        img.px(x, y, iron ? idx(IR, 3 + (l > 0.4 ? 2 : l > -0.2 ? 1 : -1)) : idx(WD, (x + y) % 3 === 0 ? 2 : l > 0.2 ? 5 : 4)); }
      if (role === 'w' || role === 's') for (let k = 0; k < 8; k++) { img.px(x0 + 1 + (k >> 1), 6 + k, WD[3]); img.px(x0 + 2 + (k >> 1), 6 + k, WD[2]); }
      if (role === 'e' || role === 's') for (let k = 0; k < 8; k++) { img.px(x0 + 14 - (k >> 1), 6 + k, WD[4]); img.px(x0 + 13 - (k >> 1), 6 + k, WD[3]); } });
  }));

  // 5. the bed of a wine press: thick oak planks strapped in iron, wine-stained on the face, a spout block in the middle
  kinds.push(mk('press_bed', 'Press bed with spout', 22, WD[0], (img, n, W, T) => {
    slab(img, n, [5, 4, 4, 3, 3, 2], WD, jt);
    for (let y = 6; y < 18; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, (y === 6 ? 2 : 3) + (x % 8 === 0 ? -2 : 0) + (hash(x >> 3, y >> 2, 3) > 0.8 ? -1 : 0)));
    for (let y = 18; y < 22; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, y === 18 ? 1 : 2 - (y > 19 ? 1 : 0)));
    T((x0, role, t) => { for (let y = 1; y < 22; y++) { img.px(x0 + 3, y, y < 6 ? WD[3] : IR[4]); img.px(x0 + 4, y, y < 6 ? WD[2] : IR[2]); } rc(img, x0 + 3, 10, 2, 2, IR[5]);
      if (t % 2 === 0) for (let y = 6; y < 18; y++) for (const x of [x0 + 9, x0 + 10, x0 + 11]) img.px(x, y, dn(img.get(x, y), x === x0 + 10 ? 2 : 1));
      if (role === 'c' || role === 's') { rc(img, x0 + 5, 12, 7, 5, WD[2]); rc(img, x0 + 5, 12, 7, 1, WD[4]); rc(img, x0 + 7, 16, 3, 4, WD[1]); rc(img, x0 + 8, 18, 1, 4, CP[1]); img.px(x0 + 8, 21, CP[2]); } });
  }));

  // 6. a plank laid across two ladders: stiles, rungs, a lashing; the plank thickened in the middle by a second board
  kinds.push(mk('ladder_planks', 'Plank on two ladders', 40, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt); fillR(img, 0, W, 5, [3, 2, 1], WD);
    T((x0, role) => { if (role === 'm') return;
      for (let y = 8; y < 40; y++) { img.px(x0 + 2, y, WD[3]); img.px(x0 + 3, y, WD[2]); img.px(x0 + 11, y, WD[4]); img.px(x0 + 12, y, WD[3]); }
      for (let y = 12; y < 40; y += 6) { rc(img, x0 + 4, y, 7, 2, WD[3]); rc(img, x0 + 4, y, 7, 1, WD[5]); }
      rc(img, x0 + 2, 6, 11, 2, RG[2]); rc(img, x0 + 2, 6, 11, 1, RG[3]); img.px(x0 + 5, 8, RG[1]); img.px(x0 + 10, 8, RG[1]); });
  }));

  // 7. a slatted grain bin: a rim board, boards with the gold of the grain between them, a pour of grain at the foot
  kinds.push(mk('grain_bin', 'Slatted grain bin', 34, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt);
    for (let y = 5; y < 31; y++) for (let x = 0; x < W; x++) { const k = (y - 5) % 5; img.px(x, y, k === 4 ? FC[2] : idx(WD, k === 0 ? 4 : 3 - (k > 2 ? 1 : 0) + (hash(x >> 4, (y - 5) / 5 | 0, 4) > 0.7 ? 1 : 0))); }
    for (let x = 0; x < W; x++) { img.px(x, 31, WD[1]); img.px(x, 32, WD[0]); img.px(x, 33, WD[0]); }
    T((x0, role, t) => { for (let y = 5; y < 33; y++) { img.px(x0, y, WD[1]); img.px(x0 + 15, y, WD[4]); } for (const y of [9, 19, 28]) { img.px(x0 + 4, y, IR[3]); img.px(x0 + 11, y, IR[3]); }
      if (t % 3 === 1) { rc(img, x0 + 4, 20, 8, 4, FC[3]); rc(img, x0 + 4, 20, 8, 1, FC[4]); rc(img, x0 + 2, 24, 12, 4, FC[3]); rc(img, x0 + 3, 28, 10, 3, FC[2]); img.px(x0 + 10, 21, FC[4]); } });
  }));

  // 8. a cheese rack: three trays under a board, a wheel to a tile seen edge-on, rind, cloth band, one in red wax; posts at the ends
  kinds.push(mk('cheese_rack', 'Cheese rack', 40, WD[0], (img, n, W, T) => {
    slab(img, n, OAK, WD, jt);
    for (const sy of [15, 26, 37]) { for (let x = 0; x < W; x++) { img.px(x, sy, WD[4]); img.px(x, sy + 1, WD[2]); if (sy < 37) img.px(x, sy + 2, WD[0]); } }
    T((x0, role, t) => { for (const [k, sy] of [[0, 15], [1, 26], [2, 37]]) { const wax = (t + k) % 4 === 1, h = 8, y0 = sy - h; const x1 = x0 + 2 + (k + t) % 2;
        for (let j = 0; j < h; j++) for (let i = 0; i < 12; i++) { const ci = Math.min(i, 11 - i); if (j === 0 && ci < 1) continue; if (j === h - 1 && ci < 1) continue; let c = wax ? idx(CP, j < 2 ? 2 : j < 6 ? 1 : 0) : idx(FC, j < 2 ? 3 : j < 6 ? 2 : 1); if (!wax && (i === 3 || i === 8) && j > 0) c = idx(GM, 2 - (j > 5 ? 1 : 0)); if (i === 11 && !wax) c = FC[3]; img.px(x1 + i, y0 + j, c); } }
      if (role === 'w' || role === 's') rc(img, x0, 5, 2, 35, (i, j) => WD[i ? 2 : 3]); if (role === 'e' || role === 's') rc(img, x0 + 14, 5, 2, 35, (i, j) => WD[i ? 4 : 3]); if (role === 'c') rc(img, x0 + 7, 5, 2, 35, (i) => WD[i ? 4 : 3]); });
  }));
  return kinds;
}
