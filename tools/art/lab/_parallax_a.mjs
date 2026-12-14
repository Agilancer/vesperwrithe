// The Alchemist's Laboratory: parallax roster (36 strips, 512 px wide, seamless; Straker 64 px; floor line near the foot of each).
// Parts: a (1-6) b (7-12) c (13-18) d (19-24) opaque back walls; e, f silhouettes (alpha above).
// OPAQUE (24)
//  1 still_hall        distilling hall: four copper stills on brick seats with fire doors, swan-neck lyne arms into cooling tubs, receivers
//  2 alembic_wall      sooted brick wall with three slate shelves on iron corbels: long-necked matrasses, alembic heads with spouts, cones
//  3 bottle_bays       arched stone bays floor to vault, slate shelves of unlike bottles (green, amber, blue, rare violet), glyph plates on the piers
//  4 furnace_row       four brick furnaces of unlike size with banked fire in arched mouths, ash grilles, hoods narrowing into flues, soot fans
//  5 flue_stacks       great square brick flues full height with iron tie bands, soot doors, a bridging flue, a damper lever and verdigris
//  6 crystal_vault     basalt columns with green fissure glints, split geodes with violet and teal crystal, hanging clusters and a crystal-strewn foot
//  7 specimen_cellar   brick wall of arched niches each with a sealed jar and a pale specimen (eel, root, frog, owl) and a brass tag
//  8 pipe_forest       a soot wall of copper pipes with collars, valves, gauges, a manifold and verdigris at the joints
//  9 bellows_gallery   a row of great bellows on timber frames working into furnace tuyeres, a rocking beam above, leather tones
// 10 diagram_wall      slate-black wall covered with chalked circles, triangles and sigil dots, a framed slate board, wiped smears
// 11 herb_loft         beams hung with drying herb bunches over a long bench of mortars, baskets and jars, a window of night
// 12 glassblower_arcade round arches each with a glory-hole furnace, blowpipe rack, marver table and a cooling oven
// 13 retort_racks      iron racks of three tiers, retorts in ring clamps with necks into receiving flasks, lamps under
// 14 vault_ribs        sooted brick vault with stone ribs and iron tie-rods with turnbuckles, hung lamps
// 15 copper_wall       copper-sheathed wall in riveted plates, verdigris seams and drips, iron bands, bolted hatches
// 16 drawer_wall       dark stone and bronze cabinets of reagent drawers, glyph plates, a few pulled out with coloured powder
// 17 obsidian_cavern   faceted obsidian with thin green fissures, a stalagmite and a rock shelf of crystal
// 18 conservatory      iron-and-glass lean-to with condensation, plant benches of slate, a copper cistern and sprinkler pipe over night
// 19 study_wall        the alchemist's study: mantel with skull and hourglass, astrolabe, chart, folios, a slope desk and a candle
// 20 croc_vault        brick vault crown with a stuffed crocodile on chains, a hung ray, a whale-rib arch, strings of bones, a shelf of skulls
// 21 vat_hall          brass-ringed oak vats on stone plinths with sight glasses, taps, a catwalk and a manifold of pipes
// 22 bench_row         benches of slate on trestles with spirit burners, retorts on stands, lamps and stools against a brick wall
// 23 observation_windows  a brick wall pierced by iron-framed windows looking on a green vat room with pipes and a vat
// 24 gauge_wall        an iron panel wall of dials, levers, valves and a pipe manifold above a gutter
// SILHOUETTES (12, alpha above)
// 25 sil_stills        far still heads, swan-neck pipes and condenser tubs
// 26 sil_flasks        a forest of flasks, retorts and cylinders on stands
// 27 sil_chimneys      chimney crowns, pots and cowls, a weathervane of a flask
// 28 sil_scales        beam balances hung from a rail on chains with pans and weights
// 29 sil_gantry        overhead rails with pulleys, hoists, hooks and buckets
// 30 sil_spouts        a corbelled cornice with gargoyle pipe spouts and a drain
// 31 sil_athanors      beehive athanor domes with flues, a tower with a vent
// 32 sil_retort_rack   an iron A-frame hung with retorts and a drying line
// 33 sil_cranes        jib cranes with chains, hooks and hung cauldrons
// 34 sil_worm_coils    spiral worm-tube condensers in tubs with feed pipes
// 35 sil_walkways      two towers with a pipe bridge, a catwalk on posts, ladders
// 36 sil_bat_rafters   rafters hung with bats and strings of bones, a chain and hook
import { facets, gl, Tx, W, at, hash, cl, E, lit, pool, Cu, Vd, Ir, Dp, Ea, Hl, Fl, Wd, GB, GA, GR, GVi, Ic, Gn, Wx, St, sootBrick, sootFan, streak, plates, rivets, skirt, girderI, vpipe, hpipe, collar, tube, gauge, valve, verd, Pf, vessel, cork, bottle, LIQ, crystal, glyph, flame, fireMouth, bulge, dome, cyl, tub, slab, corbel, lampGlass, rockPoly, K, hv, roundArch, rect } from './_parallax_kit.mjs';

const fillRect = (T, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) T.px(x, y, fn(x, y)); };

// ---------------------------------------------------------------------------------------------------------------------------------------
// 1 a distilling hall: each still is a copper pot in a brick seat with a fire door, a domed head, a swan-neck into a cooling tub and a receiver
function still(T, cx, FL, o = {}) { const pr = o.pr ?? 24, seat = o.seat ?? 30, py = FL - seat - pr + 6, hh = o.hh ?? 15, hx = cx;
  // brick seat (warm brick against the dark wall) with an arched fire door and an ash slot
  sootBrick(T, cx - pr - 6, FL - seat, cx + pr + 7, FL, 3.4, { R: Hl, seed: o.seed || 1, bw: 12, bh: 6 });
  slab(T, cx - pr - 8, cx + pr + 9, FL - seat - 1, 3, Ea, 4.4);
  fireMouth(T, cx - 22, FL - 22, 14, 15, { heat: 1.8 });
  for (let i = 0; i < 14; i++) { T.px(cx - 22 + i, FL - 23, at(Ir, 3)); } T.rect(cx - 23, FL - 23, 1, 16, at(Ir, 2)); T.rect(cx - 8, FL - 23, 1, 16, at(Ir, 4));
  T.rect(cx + 6, FL - 8, 14, 4, at(Ir, 1.4)); for (let i = 0; i < 14; i += 3) T.rect(cx + 6 + i, FL - 8, 1, 4, at(Fl, 1.4));
  // the pot: a bulging copper belly in the seat, a riveted waist band, a neck collar
  bulge(T, cx, py, pr, pr - 2, Cu, 3.3); T.map(cx - pr, py + pr - 4, cx + pr + 1, FL - seat, (c) => c);
  for (let x = cx - pr + 2; x < cx + pr - 1; x++) { const k = (x - cx) / pr; if (Math.abs(k) < 0.97) { T.px(x, py - 2, at(Cu, 4.6 + (k > 0.3 ? 0.6 : 0))); T.px(x, py - 1, at(Cu, 2)); } } rivets(T, cx - pr + 5, cx + pr - 2, py + 2, 8, Cu, 3.2);
  verd(T, cx - pr + 6, py + 3, 8, 1); verd(T, cx + 6, py + 4, 10, 2);
  cyl(T, cx - 8, py - pr - 3, 17, 7, Cu, 3.2, { hoops: [] }); T.rect(cx - 10, py - pr + 3, 21, 2, at(Cu, 4.4)); T.rect(cx - 10, py - pr + 5, 21, 1, at(Cu, 1.8));
  // the head (a Moor's head dome) on the collar, the swan neck arching over to a tub
  const hy = py - pr - 3; bulge(T, hx, hy - 3, 12, hh, Cu, 3.4); T.rect(hx - 6, hy - 3 + hh - 3, 13, 4, at(Cu, 2.8)); T.rect(hx - 8, hy + hh - 7, 17, 2, at(Cu, 4.2));
  const tx = cx + pr + 14, ty = FL - (o.tubH ?? 62), top = hy - hh - 6 - (o.col ? 44 : 0); if (o.col) { cyl(T, hx - 8, top + 4, 17, 46, Cu, 3.2, { hoops: [10, 28], HR: Cu, hb: 3.8 }); T.rect(hx - 10, top + 2, 21, 3, at(Cu, 4.6)); } tube(T, [[hx + 1, top + 2], [hx + 3, top - 12], [hx + 14, top - 20], [hx + 30, top - 16], [tx + 5, ty - 18], [tx + 12, ty - 2]], 5, Cu, 3.4);
  collar(T, hx + 2, top - 6, 5, true, Cu, 3.4); collar(T, tx + 12, ty - 8, 5, true, Cu, 3.4);
  // the condenser: a cooling tub of copper with a lid, hoops, a water gauge and a tap with a receiver under it
  const tw = 30; cyl(T, tx - 2, ty, tw, FL - ty, Cu, 2.9, { hoops: [6, FL - ty - 12], HR: Cu, hb: 3.4 }); T.rect(tx - 3, ty - 3, tw + 2, 4, at(Cu, 4.2)); T.rect(tx - 3, ty + 1, tw + 2, 1, at(Cu, 1.6));
  T.rect(tx + tw - 14, ty + 14, 6, 2, at(Cu, 4)); const sg = FL - 34; vessel(T, tx + 5, sg, Pf.cyl(2, 18), { R: GB, b: 3.2, LR: Ic, lb: 3.4, fill: 10 });
  T.rect(tx + tw - 4, FL - 18, 7, 3, at(Cu, 3.2)); T.rect(tx + tw + 1, FL - 15, 3, 5, at(Cu, 2.6)); T.rect(tx + tw - 2, FL - 21, 3, 3, at(Ir, 3.4));
  const rx = tx + tw + 5; vessel(T, rx, FL - 20, Pf.flask(5, 1, 6), { R: GB, b: 3, LR: Gn, lb: 3.2, fill: 7 }); T.px(rx + 1, FL - 21, at(Wd, 4)); T.rect(rx - 1, FL - 4, 3, 4, at(Ir, 0)); }
export function stillHall() { const H = 224, FL = 214, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 1.7, { seed: 3 });
  // vault shadow at the top and cold arches in the dark wall behind
  for (let k = 0; k < 4; k++) { const cx = 52 + k * 128; fillRect(T, cx - 36, 26, cx + 36, 130, (x, y) => (roundArch(cx, 62, 36)(x, y) ? at(Ea, 0.6 + (x > cx + 30 ? 0.8 : 0)) : null) || T.get(x, y)); }
  T.map(0, 0, W, 40, (c, x, y) => lit(c, -2 + (y > 22 ? 1 : 0)));
  still(T, 52, FL, { pr: 26, seat: 30, seed: 1, tubH: 70, hh: 16 }); still(T, 180, FL, { pr: 20, seat: 26, seed: 2, tubH: 74, hh: 14, col: 1 }); still(T, 308, FL, { pr: 26, seat: 30, seed: 3, tubH: 66, hh: 17 }); still(T, 436, FL, { pr: 20, seat: 40, seed: 4, tubH: 48, hh: 12 });
  for (const cx of [52, 180, 308, 436]) pool(T, cx - 15, FL - 14, 40, 28, 3);
  skirt(T, FL, 10, { b: 2.4, nose: false });
  for (let x = 0; x < W; x += 4) {} return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 2 an alembic wall: slate shelves on corbels carrying long-necked matrasses, alembic heads that spout into receivers, conical flasks
function matrass(T, cx, yb, r, nl, fill, liq) { const p = Pf.flask(r, 2, nl, 1), [gR, gb] = gl(hv(cx, yb, 4) * 7); vessel(T, cx, yb - p.length, p, { R: gR, b: gb, LR: liq[0], lb: liq[1], fill }); cork(T, cx, yb - p.length - 2, 2, 3); return p.length; }
function alembicHead(T, cx, yb, rx, spoutLen, liq) { // a glass cap (a dome with a rim) on a copper ring, a spout running out and down into a small receiver
  T.rect(cx - rx - 1, yb - 4, rx * 2 + 3, 4, at(Cu, 3)); T.rect(cx - rx - 1, yb - 4, rx * 2 + 3, 1, at(Cu, 4.6)); T.rect(cx - rx - 1, yb - 1, rx * 2 + 3, 1, at(Cu, 1.6));
  const r = rx, p = Pf.round(r).slice(0, r + 1); vessel(T, cx, yb - 4 - p.length, p, { R: GB, b: 3 });
  const sx = cx + rx - 1, sy = yb - 4 - Math.round(r * 0.5); tube(T, [[sx, sy], [sx + spoutLen, sy + 2], [sx + spoutLen + 3, sy + 12]], 3, GB, 3.2);
  const fx = sx + spoutLen + 3; vessel(T, fx, yb - 15, Pf.flask(4, 1, 5), { R: GB, b: 3, LR: liq[0], lb: liq[1], fill: 5 }); }
export function alembicWall() { const H = 192, FL = 184, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 2.1, { seed: 5 }); T.map(0, 0, W, 22, (c) => lit(c, -1));
  for (let k = 0; k < 8; k++) sootFan(T, 20 + k * 64, 170, 150, 4, 14, 1);
  const rows = [58, 108, 158];
  rows.forEach((sy, ri) => { slab(T, 0, W, sy, 4, St, 3.2); for (let x = 8; x < W; x += 64) { corbel(T, x, sy + 4, 10); }
    for (let s = 0; s < 16; s++) { const cx = s * 32 + 14, k = Math.floor(hv(s, ri, 21) * 6), L = LIQ[Math.floor(hv(s, ri, 22) * LIQ.length)];
      if (k === 0) matrass(T, cx, sy, 8, 22, 9 + (s % 3) * 4, L); else if (k === 1) matrass(T, cx, sy, 6, 16, 8, L);
      else if (k === 2) alembicHead(T, cx - 6, sy, 8, 9, L); else if (k === 3) { vessel(T, cx - 6, sy - 16, Pf.cone(7, 14, 1, 2), { R: GB, b: 3, LR: L[0], lb: L[1], fill: 7 }); vessel(T, cx + 8, sy - 12, Pf.cone(5, 10, 1, 2), { R: GB, b: 3 }); }
      else if (k === 4) { matrass(T, cx - 6, sy, 7, 20, 7, L); matrass(T, cx + 8, sy, 5, 12, 5, LIQ[(s + 3) % LIQ.length]); } else { for (let q = 0; q < 3; q++) { vessel(T, cx - 9 + q * 9, sy - 13, Pf.bottle(3, 9, 1, 3), { R: GB, b: 3, LR: LIQ[(s + q) % LIQ.length][0], lb: LIQ[(s + q) % LIQ.length][1], fill: 5 }); } } } });
  pool(T, 120, 100, 90, 60, 2); pool(T, 380, 120, 80, 60, 2);
  skirt(T, FL, 8, { b: 2.2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 3 bottle bays: stone piers, round-arched bays, slate shelves of bottles, glyph plates on the piers
export function bottleBays() { const H = 224, FL = 216, T = new Tx(H), KINDS = ['wine', 'sq', 'flask', 'tall', 'jar', 'cone', 'sm', 'wine', 'tall'], WD = { wine: 9, sq: 11, flask: 15, tall: 7, jar: 13, cone: 15, sm: 7 };
  sootBrick(T, 0, 0, W, H, 2.5, { seed: 8 });
  for (let k = 0; k < 8; k++) { const x0 = k * 64 + 7, x1 = k * 64 + 57, cx = (x0 + x1) / 2, ys = [46, 38, 54, 44, 58, 40, 50, 36][k], arch = roundArch(cx, ys, 25);
    fillRect(T, x0, ys - 26, x1, FL - 8, (x, y) => (y >= ys || arch(x, y) ? at(Dp, 0.8 + (x > x1 - 4 ? 0.5 : 0)) : T.get(x, y)));
    // a stone voussoir ring around the arch
    for (let y = ys - 28; y < ys; y++) for (let x = x0 - 3; x < x1 + 3; x++) { if (!roundArch(cx, ys, 28)(x, y) || arch(x, y)) continue; const e = !roundArch(cx, ys, 28)(x, y - 1) || x > cx + 20 ? 1.2 : 0; T.px(x, y, at(St, 2.4 + e + (((x * 3 + y) >> 3) % 2 ? 0.3 : -0.3))); }
    const sh = k % 3 === 1 ? [56, 90, 124, 158, 192] : k % 4 === 3 ? [48, 84, 120, 156, 192] : [44, 76, 108, 140, 172, 204];
    sh.forEach((sy, ri) => { slab(T, x0, x1, sy, 3, St, 3.4); let x = x0 + 3, i = 0; const lim = ri === 0 ? 14 : 29;
      while (x < x1 - 4 && i < 20) { const kd = ri === 0 ? 'sm' : KINDS[Math.floor(hv(k * 7 + i, ri, 31) * KINDS.length)], w = WD[kd], g = Math.floor(hv(i, k + ri, 33) * 4); if (hv(i, ri + k * 3, 34) < 0.1) { x += 8; i++; continue; }
        if (x + w > x1 - 3) break; const L = LIQ[Math.floor(hv(k + i * 5, ri, 35) * LIQ.length)], fill = [0, 0.4, 0.7, 0.9][Math.floor(hv(i, ri + k, 36) * 4)];
        if (!(ri === 0 && Math.abs(x + w / 2 - cx) > 16)) bottle(T, x + (w >> 1), sy, kd, L, fill); x += w + g; i++; } });
    // a bronze plate with a glyph on the pier to the right of each bay
    T.rect(x1 + 2, 112, 3, 14, at(Cu, 3)); }
  for (let k = 0; k < 8; k++) { const px = k * 64 + 60; T.rect(px - 1, 108, 5, 11, at(Cu, 3.2)); T.rect(px + 2, 108, 2, 11, at(Cu, 4.2)); T.px(px, 110, at(Cu, 1)); glyph(T, px - 1, 109, k, at(Cu, 0.4)); }
  fillRect(T, 0, FL - 8, W, FL, (x, y) => at(Ea, y === FL - 8 ? 3.2 : 1.6)); skirt(T, FL, 8, { b: 2.2 });
  for (const c of [96, 288, 416]) pool(T, c, 150, 40, 60, 2); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 4 a furnace row: brick furnaces, banked fire in arched mouths, ash grilles, hoods narrowing into flues, soot fans
function furnace(T, x0, w, FL, bh, o = {}) { const cx = x0 + w / 2, hoodTop = FL - bh - 52, fw = o.fw ?? 28, seed = o.seed || 1;
  // flue stack up to the vault
  sootBrick(T, cx - fw / 2, 0, cx + fw / 2, hoodTop + 4, 3.1, { R: Hl, seed: seed + 3 });
  for (let y = 20; y < hoodTop; y += 44) { T.rect(cx - fw / 2 - 1, y, fw + 2, 3, at(Ir, 3.4)); T.rect(cx - fw / 2 - 1, y, fw + 2, 1, at(Ir, 4.8)); rivets(T, cx - fw / 2 + 2, cx + fw / 2 - 1, y + 1, 9, Ir, 4); }
  // hood: trapezoid of brick narrowing to the flue
  const tr = (x, y) => { const t = (y - hoodTop) / 52, hw = fw / 2 + (w / 2 - fw / 2) * Math.min(1, Math.max(0, t)); return y >= hoodTop && y < FL - bh && Math.abs(x + 0.5 - cx) < hw; };
  sootBrick(T, x0, hoodTop, x0 + w, FL - bh, 3.2, { R: Hl, seed: seed + 9, pred: tr });
  // the furnace body, a lit slab cap, an iron frame round the mouth
  sootBrick(T, x0, FL - bh, x0 + w, FL, 3.4, { R: Hl, seed });
  slab(T, x0 - 2, x0 + w + 2, FL - bh - 1, 3, Ea, 4.6);
  const mw = o.mw ?? 28, mh = o.mh ?? 30, mx = Math.round(cx - mw / 2), my = FL - bh + 8;
  fireMouth(T, mx, my, mw, mh, { heat: 1.8 }); for (let y = my - 1; y < my + mh; y++) { T.px(mx - 1, y, at(Ir, 2)); T.px(mx - 2, y, at(Ir, 1.4)); T.px(mx + mw, y, at(Ir, 4)); T.px(mx + mw + 1, y, at(Ir, 3)); }
  for (let x = mx - 2; x < mx + mw + 2; x++) { T.px(x, my - 2, at(Ir, 4.4)); T.px(x, my - 1, at(Ir, 2.4)); }
  // an ash grille under the mouth, glowing between the bars
  const gy = my + mh + 2; for (let x = mx + 2; x < mx + mw - 2; x++) { T.px(x, gy, at(Ir, 4)); for (let j = 1; j < 5; j++) T.px(x, gy + j, ((x - mx) % 4 === 0) ? at(Ir, 3) : at(Fl, 0.4 + j * 0.15)); }
  // soot fan rising from the hood's edges and the flue top
  sootFan(T, cx, hoodTop, hoodTop - 4, fw / 2 + 2, fw / 2 + 12, 1);
  pool(T, cx, my + mh - 8, w * 0.7, 36, 3, { under: true }); }
export function furnaceRow() { const H = 224, FL = 214, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 1.5, { seed: 11 }); T.map(0, 0, W, 20, (c) => lit(c, -1));
  furnace(T, 12, 112, FL, 46, { seed: 2, mw: 26, mh: 28 }); furnace(T, 140, 124, FL, 40, { seed: 5, mw: 32, mh: 34, fw: 32 }); furnace(T, 284, 100, FL, 50, { seed: 7, mw: 22, mh: 26, fw: 24 }); furnace(T, 398, 108, FL, 42, { seed: 9, mw: 28, mh: 28 });
  // a coal heap between two furnaces and a poker leaning on a hook-rail
  for (const hx of [130, 278]) { for (let j = 0; j < 12; j++) for (let i = -10 + j; i <= 10 - j; i++) T.px(hx + i, FL - 12 + j - 1, at(Dp, 0.4 + (i > 2 ? 1 : 0) + (hv(i, j, 4) > 0.8 ? 0.6 : 0))); }
  for (const x of [380]) { for (let y = FL - 78; y < FL - 6; y++) T.px(x, y, at(Ir, 3)); T.px(x + 1, FL - 78, at(Ir, 5)); T.rect(x - 2, FL - 82, 5, 3, at(Ir, 2)); T.px(x + 1, FL - 82, at(Ir, 4)); }
  skirt(T, FL, 10, { b: 2.2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 5 flue stacks: great square brick flues, tie bands, soot doors, a bridging flue, a damper lever, verdigris
export function flueStacks() { const H = 224, FL = 214, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 1.3, { seed: 14 });
  const xs = [[20, 44], [150, 38], [262, 48], [392, 40]];
  xs.forEach(([x0, w], k) => { sootBrick(T, x0, 0, x0 + w, FL, 3.0, { R: Hl, seed: 20 + k, bw: 11 }); for (let y = 0; y < FL; y++) { T.px(x0, y, at(Hl, 1.2)); T.px(x0 + w - 1, y, at(Hl, 4.4)); }
    for (let y = 18 + k * 7; y < FL - 20; y += 48) { T.rect(x0 - 2, y, w + 4, 4, at(Ir, 3)); T.rect(x0 - 2, y, w + 4, 1, at(Ir, 5)); T.rect(x0 - 2, y + 3, w + 4, 1, at(Ir, 1)); rivets(T, x0 + 2, x0 + w, y + 2, 10, Ir, 4); }
    // an iron soot door low on the face
    const dy = FL - 44; T.rect(x0 + (w >> 1) - 7, dy, 14, 18, at(Ir, 2.4)); T.rect(x0 + (w >> 1) - 7, dy, 14, 1, at(Ir, 4.6)); T.rect(x0 + (w >> 1) + 6, dy, 1, 18, at(Ir, 3.8)); T.rect(x0 + (w >> 1) - 7, dy + 17, 14, 1, at(Ir, 0.8)); T.rect(x0 + (w >> 1) + 1, dy + 8, 4, 2, at(Cu, 3.6)); T.rect(x0 + (w >> 1) - 5, dy + 14, 10, 1, at(Fl, 0.6));
    sootFan(T, x0 + (w >> 1), dy, FL - 56, 5, w / 2 + 3, 1); });
  // a bridging flue: a square brick duct carried across the gap between two stacks on iron corbels, tied with bands
  for (const [xa, xb] of [[64, 150], [300, 392]]) { const y0 = 60, y1 = 90; sootBrick(T, xa, y0, xb, y1, 3.1, { R: Hl, seed: 41 }); slab(T, xa, xb, y0 - 1, 2, Ea, 4.8);
    for (let x = xa + 10; x < xb - 6; x += 26) { T.rect(x, y0, 4, y1 - y0, at(Ir, 3)); T.rect(x, y0, 1, y1 - y0, at(Ir, 4.8)); } for (const x of [xa + 14, xb - 20]) corbel(T, x, y1, 12); sootFan(T, (xa + xb) >> 1, y0, 56, 14, 26, 1); }
  // a damper lever at the foot of the third stack: a rod through the wall with a counterweight
  const lx = 282; T.rect(lx, FL - 18, 20, 2, at(Ir, 3.6)); T.rect(lx, FL - 18, 20, 1, at(Ir, 5)); bulge(T, lx + 22, FL - 16, 4, 4, Ir, 3.4); T.rect(lx - 3, FL - 22, 5, 10, at(Ir, 2.6)); T.px(lx - 1, FL - 22, at(Ir, 4.4));
  // verdigris drips from a copper cap on the second stack
  T.rect(148, 100, 42, 5, at(Cu, 3)); T.rect(148, 100, 42, 1, at(Cu, 5)); for (const dx of [152, 163, 178]) verd(T, dx, 105, 18 + (dx % 5) * 3, 2);
  skirt(T, FL, 10, { b: 2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 6 crystal vault: basalt columns, green fissure glints (inside fissures only), split geodes, hanging clusters, a crystal-strewn foot
export function crystalVault() { const H = 224, FL = 214, T = new Tx(H);
  facets(T, 0, FL, { cw: 64, ch: 52, seed: 6, b: 1.2 });
  // a split geode: a ragged rock rim round a hollow; crystals grow up from the lower lip and down from the upper lip, leaning inward
  const geode = (cx, cy, rx, ry, R, b, sd) => { T.ellipse(cx, cy, rx + 4, ry + 4, (x, y, u, v) => at(Dp, 2.4 + (u * 0.5 - v * 0.6 > 0.3 ? 1.2 : u * 0.5 - v * 0.6 < -0.4 ? -0.8 : 0) + (hv(Math.round(Math.atan2(v, u) * 5), 1, sd) > 0.6 ? 0.5 : 0)));
    T.ellipse(cx, cy, rx, ry, (x, y, u, v) => { const d = Math.hypot(u, v); return at(R, d < 0.4 ? b + 1.2 : d < 0.62 ? b + 0.2 : d < 0.82 ? b - 1 : b - 2.2 + (u * 0.5 - v * 0.6 > 0.2 ? 0.5 : 0)); });
    for (let i = -rx + 5; i <= rx - 4; i += 6) { const e = Math.sqrt(Math.max(0, 1 - (i / rx) ** 2)), hh = Math.round(ry * e * 0.45); crystal(T, cx + i, Math.round(cy + ry * e) - 2, 5, hh, R, b + 0.6, { lean: -Math.sign(i) }); } };
  geode(66, 84, 26, 34, GVi, 3, 1); geode(228, 122, 22, 28, Ic, 3.2, 2); geode(352, 76, 28, 32, GVi, 3, 3); geode(468, 126, 22, 30, Ic, 3.2, 4);
  // clusters hanging from the vault, points down
  for (const [cx, n, hh] of [[132, 4, 54], [276, 5, 70], [410, 3, 44], [14, 4, 58]]) { for (let q = 0; q < n; q++) { const R = q % 3 === 1 ? Ic : GVi; crystal(T, cx + (q - (n >> 1)) * 8, 0, 8 + (q & 1) * 2, hh - Math.abs(q - (n >> 1)) * 11 - 4, R, 3.1 + (q & 1) * 0.5, { down: true, lean: (q - (n >> 1)) * 2 }); } fillRect(T, cx - (n >> 1) * 8 - 6, 0, cx + (n >> 1) * 8 + 10, 8, () => at(Dp, 0.7)); }
  // the foot: clusters of shards standing from the rubble
  for (const cx of [30, 100, 180, 258, 330, 400, 480]) for (let q = -1; q <= 1; q++) { const h = 22 + hv(cx, q, 5) * 22 - Math.abs(q) * 9, R = (cx + q) % 3 ? GVi : Ic; crystal(T, cx + q * 7, FL, 7 + (q === 0 ? 2 : 0), Math.round(h), R, 3 + (q === 1 ? 0.5 : 0), { lean: q * 2 }); }
  for (let y = FL; y < H; y++) for (let xx = 0; xx < W; xx++) T.px(xx, y, at(Dp, y === FL ? 2 : 0.6 + ((xx >> 5) + (y >> 2)) % 2 * 0.4));
  return T; }
