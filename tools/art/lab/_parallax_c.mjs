// The Alchemist's Laboratory parallax, part c: 13 retort_racks .. 18 conservatory (roster: see _parallax_a.mjs).
import { facets, gl, Tx, W, at, hash, cl, E, lit, pool, Cu, Vd, Ir, Dp, Ea, Hl, Fl, Wd, GB, GA, GR, GVi, Ic, Gn, Lf, Wx, St, Lt, Sk, sootBrick, sootFan, streak, plates, rivets, skirt, girderI, vpipe, hpipe, collar, elbowRound, tube, gauge, valve, verd, Pf, vessel, cork, bottle, LIQ, GLS, crystal, glyph, flame, fireMouth, bulge, dome, cyl, tub, slab, corbel, lampGlass, rockPoly, leaf, fern, pot, K, hv, roundArch, lancet, chainV, post, bell } from './_parallax_kit.mjs';
const fillRect = (T, x0, y0, x1, y1, fn) => { for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const c = typeof fn === 'function' ? fn(x, y) : fn; if (c) T.px(x, y, c); } };

// ---------------------------------------------------------------------------------------------------------------------------------------
// 13 retort racks: iron racks of three tiers; on each shelf a retort sits in a ring stand over a spirit lamp, its neck running down into a receiving flask
function retortUnit(T, x0, sy, sd) { const [gR, gb] = gl(hv(x0, sy, 4) * 7), L = LIQ[Math.floor(hv(x0, sy, 8) * LIQ.length)], r = 9 + (sd & 1), by = sy - 25 - r;
  // base plate, rod, ring
  T.rect(x0 + 2, sy - 3, 14, 3, at(Ir, 3.2)); T.rect(x0 + 2, sy - 3, 14, 1, at(Ir, 4.8)); for (let y = sy - 24; y < sy - 3; y++) { T.px(x0 + 4, y, at(Ir, 2.4)); T.px(x0 + 5, y, at(Ir, 4)); }
  // the spirit lamp: a brass body, a wick and a small flame under the bulb
  const lx = x0 + 12; T.rect(lx - 3, sy - 8, 7, 5, at(Cu, 3)); T.rect(lx - 3, sy - 8, 7, 1, at(Cu, 4.8)); T.rect(lx + 2, sy - 8, 2, 5, at(Cu, 4)); T.rect(lx - 1, sy - 11, 3, 3, at(Cu, 2.6)); flame(T, lx, sy - 11, 7, 1);
  // the bulb of the retort in a ring clamp, a long neck running up, over and down
  const bx = x0 + 14; vessel(T, bx, by - r, Pf.round(r), { R: gR, b: gb, LR: L[0], lb: L[1], fill: Math.round(r * 0.9) });
  T.rect(bx - r - 2, by + r - 5, 2 * r + 5, 2, at(Ir, 3.6)); T.rect(bx - r - 2, by + r - 5, 2 * r + 5, 1, at(Ir, 5)); for (let y = by + r - 4; y < sy - 24; y++) T.px(bx - r - 1, y, at(Ir, 2.6));
  const nx = bx + Math.round(r * 0.6), ny = by - Math.round(r * 0.8), ex = bx + 30, ey = sy - 22; tube(T, [[nx, ny], [nx + 6, ny - 7], [nx + 14, ny - 6], [ex - 4, ey - 24], [ex, ey - 7]], 3, gR, gb + 0.4);
  vessel(T, ex, ey - 4, Pf.flask(6, 2, 7), { R: gR, b: gb, LR: L[0], lb: L[1] - 0.4, fill: 6 + (sd % 3) * 2 }); cork(T, bx, by - r - 1, 0, 0); }
export function retortRacks() { const H = 224, FL = 214, T = new Tx(H);
  plates(T, 0, 0, W, FL, 32, 64, 2.0, { seed: 9 }); T.map(0, 0, W, FL, (c, x, y) => lit(c, -1)); T.map(0, 0, W, 24, (c) => lit(c, -1));
  for (let k = 0; k < 4; k++) { const x0 = k * 128 + 6, w = 116, shelf = [64, 122, 180];
    for (const px of [x0, x0 + w - 5]) { for (let y = 20; y < FL; y++) { T.px(px, y, at(Ir, 2)); T.px(px + 1, y, at(Ir, 3)); T.px(px + 2, y, at(Ir, 4.4)); T.px(px + 3, y, at(Ir, 3)); T.px(px + 4, y, at(Ir, 1.4)); } }
    T.rect(x0, 18, w, 4, at(Ir, 3)); T.rect(x0, 18, w, 1, at(Ir, 5)); rivets(T, x0 + 4, x0 + w - 4, 20, 12, Ir, 4);
    shelf.forEach((sy, ri) => { fillRect(T, x0 + 5, sy, x0 + w - 5, sy + 4, (x, y) => at(Ir, y === sy ? 4.8 : y === sy + 3 ? 1.2 : 3)); for (const bx of [x0 + 5, x0 + w - 12]) corbel(T, bx, sy + 4, 8); rivets(T, x0 + 10, x0 + w - 8, sy + 1, 18, Ir, 3.6);
      if (ri < 3) { retortUnit(T, x0 + 8, sy, k + ri); retortUnit(T, x0 + 60, sy, k + ri + 1); } });
    pool(T, x0 + 60, 120, 70, 90, 2); }
  skirt(T, FL, 10, { b: 2.2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 14 vault ribs: pointed stone ribs over a sooted brick vault, iron tie-rods with turnbuckles across the springing, a hung lamp at each crown
export function vaultRibs() { const H = 192, FL = 182, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 1.6, { seed: 17 });
  for (let k = 0; k < 4; k++) { const cx = 64 + k * 128, hw = 62, ys = 94, outer = lancet(cx, ys, hw, 7), inner = lancet(cx, ys, hw, 0);
    // soot above the lamp and in the crown
    // the vault infill (brick laid in rings, a little lighter than the wall) and the rib stones
    sootBrick(T, cx - hw, 0, cx + hw, ys, 2.5, { seed: 30 + k, bw: 12, bh: 6, pred: inner });
    for (let y = 0; y < FL; y++) for (let x = cx - hw - 8; x < cx + hw + 8; x++) { if (!outer(x, y) || inner(x, y)) continue; if (y > ys + 40) continue; const edgeUp = !outer(x, y - 1) || !outer(x + 1, y) ? 1.4 : 0, stone = Math.floor(Math.atan2(y - ys, x - cx) * 14) % 2 ? 0.35 : -0.35; T.px(x, y, at(St, 2.5 + stone + edgeUp + (x > cx + 20 ? 0.4 : x < cx - 20 ? -0.4 : 0))); }
    // springing corbel and pier shaft below
    for (let y = ys + 2; y < FL; y++) for (let i = -7; i <= 7; i++) { const x = cx - hw + i; T.px(x, y, at(St, 2.6 + (i < -3 ? -0.8 : i > 3 ? 0.9 : 0) + ((y - ys) % 24 === 0 ? -0.7 : 0))); if (false) x; }
    for (let y = ys + 2; y < FL; y++) for (let i = -7; i <= 7; i++) T.px(cx + hw + i, y, at(St, 2.6 + (i < -3 ? -0.8 : i > 3 ? 0.9 : 0) + ((y - ys) % 24 === 0 ? -0.7 : 0)));
    for (const sx of [cx - hw, cx + hw]) { fillRect(T, sx - 10, ys - 2, sx + 11, ys + 4, (x, y) => at(St, y === ys - 2 ? 4.6 : y === ys + 3 ? 1.2 : 3)); }
    // the tie-rod: an iron rod across the springing with a turnbuckle in the middle, plates at both ends
    const ty = ys + 14; for (let x = cx - hw + 8; x < cx + hw - 7; x++) { T.px(x, ty, at(Ir, 4.8)); T.px(x, ty + 1, at(Ir, 2.4)); } T.rect(cx - 7, ty - 2, 15, 5, at(Ir, 3.4)); T.rect(cx - 7, ty - 2, 15, 1, at(Ir, 5)); T.rect(cx - 7, ty + 2, 15, 1, at(Ir, 1.2)); T.rect(cx - 1, ty - 1, 3, 3, at(Ir, 1));
    for (const sx of [cx - hw + 3, cx + hw - 4]) { T.rect(sx - 2, ty - 6, 6, 14, at(Ir, 3)); T.rect(sx - 2, ty - 6, 6, 1, at(Ir, 4.8)); T.rect(sx + 2, ty - 6, 1, 14, at(Ir, 4)); }
    // a hung lamp at the crown on a chain from a ring bolt
    T.rect(cx - 2, 8, 5, 4, at(Ir, 3.6)); lampGlass(T, cx, 12, 36, { R: k % 2 ? GA : Gn }); pool(T, cx, 56, 40, 40, 2); sootFan(T, cx, 8, 10, 4, 12, 1); }
  // a stone string course along the foot and a dado of dark brick
  fillRect(T, 0, 140, W, 146, (x, y) => at(St, y === 140 ? 4.4 : y === 145 ? 1.2 : 2.6));
  skirt(T, FL, 10, { b: 2.2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 15 copper wall: riveted copper plates, verdigris seams and drips, iron bands, bolted hatches, embossed bells
export function copperWall() { const H = 192, FL = 182, T = new Tx(H);
  plates(T, -28, 0, W - 28, FL, 64, 48, 2.3, { seed: 4 }); T.map(0, 0, W, FL, (c) => lit(c, -1)); T.map(0, 0, W, 20, (c) => lit(c, -1));
  // iron bands at two heights, with bolt heads, over the vertical seams
  for (const by of [36, 118]) { fillRect(T, 0, by, W, by + 8, (x, y) => at(Ir, y === by ? 4.8 : y === by + 7 ? 1.2 : y === by + 1 ? 3.6 : 2.8)); rivets(T, 6, W, by + 4, 16, Ir, 4); }
  // seam rivets
  for (let x = 0; x < W; x += 64) for (let y = 4; y < FL - 6; y += 12) { T.px(x + 3, y, at(Cu, 5)); T.px(x + 4, y, at(Cu, 2)); T.px(x + 3, y + 1, at(Cu, 2)); }
  // long verdigris drips from seams and under the bands
  for (const [x, y, h] of [[10, 44, 34], [44, 44, 52], [74, 126, 40], [130, 44, 26], [190, 126, 36], [220, 44, 60], [262, 44, 30], [312, 126, 44], [350, 44, 38], [392, 126, 30], [440, 44, 56], [478, 126, 38]]) verd(T, x, y + 8, h, 2);
  // embossed bells in diamond bosses on three plates
  for (const x of [96, 288, 480]) { T.poly([[x, 62], [x + 15, 78], [x, 94], [x - 15, 78]], (X, Y) => at(Cu, 2.4 + (X > x ? 0.9 : -0.2))); for (let i = 0; i < 15; i++) { T.px(x + i, 62 + i, at(Cu, 5)); T.px(x - i, 62 + i, at(Cu, 3.8)); } bell(T, x, 70, Cu, 0.4); }
  // two round hatches (a ring of bolts, a hand-wheel bar) and a square one
  const hatch = (cx, cy, r) => { T.ellipse(cx, cy, r + 3, r + 3, (x, y, u, v) => at(Ir, 3 + (u * 0.5 - v * 0.6 > 0.3 ? 1.6 : u * 0.5 - v * 0.6 < -0.3 ? -1.4 : 0))); T.ellipse(cx, cy, r, r, (x, y, u, v) => at(Cu, 2.4 + (u * 0.5 - v * 0.6 > 0.3 ? 1 : -0.3))); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4; T.px(Math.round(cx + Math.cos(a) * (r + 1)), Math.round(cy + Math.sin(a) * (r + 1)), at(Cu, 5)); } T.rect(cx - r + 3, cy - 1, 2 * r - 5, 3, at(Ir, 3.6)); T.rect(cx - r + 3, cy - 1, 2 * r - 5, 1, at(Ir, 5)); T.rect(cx - 2, cy - 4, 5, 9, at(Cu, 4)); };
  hatch(176, 84, 11); hatch(392, 84, 9); fillRect(T, 22, 68, 58, 104, (x, y) => at(Ir, (x === 22 || y === 68) ? 4.4 : (x === 57 || y === 103) ? 1.4 : 2.6)); fillRect(T, 26, 72, 54, 100, (x, y) => at(Cu, 2.2 + (y < 74 ? 0.8 : 0))); T.rect(46, 84, 4, 8, at(Ir, 4)); rivets(T, 28, 54, 74, 8, Cu, 4);
  skirt(T, FL, 10, { b: 2.6, R: Ir }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 16 drawer wall: slate-dark cabinets of reagent drawers with bronze pulls and glyph plates, some drawn out
function cabinet(T, x0, x1, y0, FL, cols, rows, sd) { const w = x1 - x0, h = FL - y0 - 8, dw = Math.floor((w - 6) / cols), dh = Math.floor((h - 10) / rows);
  fillRect(T, x0, y0, x1, FL, (x, y) => at(St, 1.4 + (x === x0 ? -0.6 : x === x1 - 1 ? 0.8 : 0) + (y === y0 ? 1.2 : 0)));
  for (let j = 0; j < 4; j++) fillRect(T, x0 - 2, y0 - 4 + j, x1 + 2, y0 - 3 + j, at(St, [4.4, 3.2, 2.2, 1.2][j])); // cornice
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const dx = x0 + 3 + c * dw, dy = y0 + 5 + r * dh, out = hv(c, r, sd) > 0.9 ? 3 : 0, bw = dw - 2, bh = dh - 2;
    fillRect(T, dx, dy, dx + bw, dy + bh, (x, y) => at(St, y === dy ? 4.2 : y === dy + bh - 1 ? 0.8 : x === dx ? 2.2 : x === dx + bw - 1 ? 3.6 : 2.8));
    if (out) { fillRect(T, dx - 1, dy + 1, dx + bw + 1, dy + bh + 2, (x, y) => at(St, y === dy + 1 ? 5 : y > dy + bh ? 0.4 : 3.6)); }
    const gx = dx + (bw >> 1);
    // bronze pull and a verdigris label plate with a glyph
    if (bh >= 14) { T.rect(gx - 3, dy + bh - 6, 7, 2, at(Cu, 4)); T.rect(gx - 3, dy + bh - 6, 7, 1, at(Cu, 5.4)); fillRect(T, gx - 3, dy + 2, gx + 4, dy + 8, at(Vd, 1.2)); T.rect(gx - 3, dy + 2, 7, 1, at(Vd, 2)); glyph(T, gx - 2, dy + 2, c * 7 + r + sd, at(Cu, 4.4)); } else { T.rect(gx - 2, dy + 2, 5, 2, at(Cu, 4)); } }
  // iron lock plate and a foot
  fillRect(T, x0, FL - 8, x1, FL, (x, y) => at(Ir, y === FL - 8 ? 4 : 2)); }
export function drawerWall() { const H = 224, FL = 214, T = new Tx(H);
  sootBrick(T, 0, 0, W, H, 1.7, { seed: 24 }); T.map(0, 0, W, 24, (c) => lit(c, -1));
  cabinet(T, 4, 164, 46, FL, 8, 11, 1); cabinet(T, 174, 318, 66, FL, 3, 5, 2); cabinet(T, 328, 508, 34, FL, 6, 8, 3);
  // jars and a mortar on the cabinet tops, a hung lamp between
  bottle(T, 40, 42, 'jar', LIQ[0], 0.7); bottle(T, 60, 42, 'big', LIQ[4], 0.8, { lid: 0.4 }); bulge(T, 230, 62, 10, 7, Cu, 3); T.rect(219, 56, 22, 3, at(Cu, 4.6)); bottle(T, 276, 62, 'tall', LIQ[3], 0.7); bottle(T, 380, 30, 'flask', LIQ[2], 0.7); bottle(T, 440, 30, 'jar', LIQ[8], 0.5);
  lampGlass(T, 169, 0, 14, { R: GA }); lampGlass(T, 323, 0, 12, { R: Gn }); pool(T, 169, 60, 36, 60, 2); pool(T, 323, 60, 36, 60, 2);
  skirt(T, FL, 10, { b: 2 }); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 17 obsidian cavern: big faceted obsidian, long fissures with a thin green glint inside, stalactites, a rock shelf carrying teal crystal
export function obsidianCavern() { const H = 224, FL = 208, T = new Tx(H);
  facets(T, 0, FL, { cw: 128, ch: 70, seed: 3, b: 1.0, R: Dp });
  // long fissures: a dark zigzag with a bright green core only inside
  for (const [x0, len, sd] of [[40, 130, 1], [170, 100, 2], [300, 150, 3], [430, 110, 4]]) { let x = x0; for (let y = 0; y < len; y++) { if (hv(y >> 3, sd, 7) > 0.55) x += hv(y >> 3, sd, 8) > 0.5 ? 1 : -1; T.px(x - 1, y, at(Dp, 0)); T.px(x, y, at(Gn, y % 17 < 13 ? 3.4 : 2)); T.px(x + 1, y, at(Dp, 0.6)); } }
  // stalactites from the top: dark cones with a lit right edge
  for (const [cx, w, h] of [[20, 16, 40], [88, 12, 28], [152, 20, 52], [236, 14, 34], [322, 18, 46], [380, 12, 24], [460, 20, 58]]) for (let j = 0; j < h; j++) { const hw = Math.round(w / 2 * (1 - j / h)); for (let i = -hw; i <= hw; i++) T.px(cx + i, j, at(Dp, 0.7 + (i > hw * 0.3 ? 1.2 : i < -hw * 0.4 ? -0.4 : 0.3))); }
  // a rock shelf at y 128 carrying a bed of teal crystal, held by a rock buttress below
  for (const [x0, w] of [[196, 120]]) { rockPoly(T, [[x0, 128], [x0 + w, 126], [x0 + w - 8, 140], [x0 + w - 22, 158], [x0 + 20, 158], [x0 + 6, 142]], Dp, 2.2, { s: 3 }); rockPoly(T, [[x0 + 26, 158], [x0 + w - 28, 158], [x0 + w - 40, FL], [x0 + 38, FL]], Dp, 1.8); for (let q = 0; q < 7; q++) crystal(T, x0 + 12 + q * 15, 128, 7 + (q % 3), 22 + (q * 11) % 24, Ic, 3 + (q & 1) * 0.5, { lean: (q - 3) }); }
  // stalagmites at the foot: tall dark cones with facets, lit on the right
  for (const [cx, w, h] of [[24, 30, 62], [76, 22, 40], [140, 34, 74], [356, 28, 52], [410, 36, 80], [478, 24, 44]]) for (let j = 0; j < h; j++) { const hw = Math.round(w / 2 * (j / h) ** 0.8); for (let i = -hw; i <= hw; i++) T.px(cx + i, FL - h + j, at(Dp, 1 + (i > hw * 0.25 ? 1.3 : i < -hw * 0.45 ? -0.6 : 0.3) + (j % 21 === 0 ? -0.6 : 0))); }
  fillRect(T, 0, FL, W, H, (x, y) => at(Dp, y === FL ? 2 : 0.5 + ((x >> 5) + (y >> 2)) % 2 * 0.4)); return T; }

// ---------------------------------------------------------------------------------------------------------------------------------------
// 18 conservatory: an iron-and-glass wall over a night sky, glazing bars of verdigris-painted iron, slate plant benches with ferns and broad-leaved plants, a copper cistern and sprinkler pipe
export function conservatory() { const H = 224, FL = 214, T = new Tx(H);
  // night behind the glass: a deep sky with a low moon-bright patch behind the third pane
  for (let y = 0; y < FL; y++) for (let x = 0; x < W; x++) { const mp = Math.hypot((x - 330) / 70, (y - 60) / 50), md = Math.hypot(x - 330, y - 60); T.px(x, y, md < 13 ? at(E.moon, 2 + (x - 330 > 3 ? 1 : 0)) : at(Sk, 2 + (y > 120 ? 1 : 0) + (y > 70 ? 1 : 0) + (mp < 1 ? 1 : 0) + (mp < 0.55 ? 1 : 0))); }
  // panes: condensation as pale diagonal bands inside some panes (hard edged)
  for (let py = 0; py < 4; py++) for (let px = 0; px < 16; px++) { if (hv(px, py, 9) > 0.45) continue; const x0 = px * 32 + 17, y0 = py * 44 + 6; for (let j = 0; j < 36; j++) for (let i = 0; i < 26; i++) { if ((i + j) % 17 < 3 && i + j > 8) { const c = T.get(x0 + i, y0 + j); if (c >>> 24) T.px(x0 + i, y0 + j, lit(c, 1)); } } }
  // glazing bars: vertical every 32, horizontal every 44, bar tops lit
  for (let x = 14; x < W + 14; x += 32) { for (let y = 0; y < FL; y++) { T.px(x, y, at(Vd, 0.8)); T.px(x + 1, y, at(Vd, 1.8)); T.px(x + 2, y, at(Vd, 2.8)); } }
  for (let y = 2; y < FL; y += 44) { for (let x = 0; x < W; x++) { T.px(x, y, at(Vd, 2.9)); T.px(x, y + 1, at(Vd, 1.9)); T.px(x, y + 2, at(Vd, 0.6)); } }
  // a brass sprinkler pipe under the second transom with nozzles, a drip below each
  hpipe(T, 0, W, 90, 5, Cu, 3.4); for (let x = 12; x < W; x += 64) { collar(T, x, 90, 5, false, Cu, 3.2); T.rect(x - 1, 93, 3, 4, at(Cu, 4)); T.rect(x, 97, 1, 2, at(GB, 4)); }
  // slate benches with plants
  const by = FL - 40; for (let x = 0; x < W; x++) { T.rect(x, by, 1, 4, at(St, 3)); } fillRect(T, 0, by, W, by + 4, (x, y) => at(St, y === by ? 4.6 : y === by + 3 ? 1.4 : 3)); for (let x = 12; x < W; x += 64) { K.post(T, x, by + 4, FL, 5, Ir, 3); K.post(T, x + 40, by + 4, FL, 5, Ir, 3); }
  for (let x = 20; x < W - 10; x += 52) { const k = Math.floor(hv(x, 2, 9) * 5), cx = x + 14;
    if (k === 0) { pot(T, cx, by, 16, 14); fern(T, cx, by - 12, 9, 56, Gn, 2.8); } else if (k === 1) { pot(T, cx, by, 14, 12); for (let q = 0; q < 6; q++) leaf(T, cx, by - 12, 38 + (q % 3) * 5, 12, -1.1 - q * 0.3 + (q > 2 ? 0.2 : 0), Gn, 2.4 + (q & 1)); }
    else if (k === 2) { pot(T, cx, by, 18, 15); for (let q = 0; q < 7; q++) { const a = -1.9 + q * 0.38; leaf(T, cx, by - 15, 28 + (q % 2) * 6, 9, a, Gn, 3); } for (let q = 0; q < 3; q++) bulge(T, cx - 8 + q * 8, by - 36 + (q % 2) * 4, 3, 4, GVi, 2.8); }
    else if (k === 3) { pot(T, cx - 8, by, 14, 11); fern(T, cx - 8, by - 10, 7, 40, Gn, 2.4); pot(T, cx + 12, by, 12, 9); for (let q = 0; q < 5; q++) leaf(T, cx + 12, by - 9, 12 + q % 2 * 3, 4, -1.0 - q * 0.3, Gn, 3.2); }
    else { pot(T, cx, by, 20, 17); for (let q = 0; q < 3; q++) T.rect(cx - 3 + q * 4, by - 36 + q * 4, 3, 30 - q * 4, at(Gn, 2.6 + q * 0.4)); T.rect(cx - 6, by - 25, 3, 18, at(Gn, 2)); } }
  // the copper cistern in the corner on iron legs, a pipe up to the sprinkler line
  cyl(T, 440, 96, 40, 62, Cu, 3, { hoops: [10, 48], HR: Cu, hb: 3.6 }); dome(T, 460, 96, 20, 8, Cu, 3.2); for (const lx of [444, 474]) K.post(T, lx, 158, FL - 0, 4, Ir, 3); T.rect(442, 158, 36, 3, at(Ir, 3.6)); vpipe(T, 436, 96, 158, 4, Cu, 3.4);
  skirt(T, FL, 10, { b: 2.2, R: St }); return T; }
