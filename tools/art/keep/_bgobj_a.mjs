// The Castle Keep's large background objects, part A. ROSTER (30 in all; foot at bottom centre, sized for a 288 to 336 px hall: a doorway is 72)
//   high_table      330x150  the high table on its two-step dais: cloth to the floor, plate and goblets, three carved chairs, a pointed oak arch behind the lord's
//   hooded_hearth   150x240  a colossal hooded hearth: opening 84x44, carved frieze, the hood climbing to a flue, arms in the overmantel, logs on firedogs
//   ring_chandelier 190x215  an iron-hoop chandelier, edge-on: chains to a crown ring and a hook, candle cups on the hoop, pendants below
//   antler_chandelier 160x150 a crown of antlers on an iron hub, candle cups at the tines, a bell pendant
//   heraldic_window 150x215  three lancets under a pointed head, a roundel and two trefoils; each light holds a different charge; sill on corbels
//   rose_window     190x190  a twelve-spoke rose in a stone ring, twelve glass petals alternately red and blue, the bell on the hub
//   hunt_tapestry   160x240  a double-height tapestry hung from a rod on two brackets: huntsman and hounds, the white horned beast, trees
//   stair_tower     150x330  a round stair tower in section: newel, treads alternating each side, slit lights, an arched door, a torch
//   gatehouse_arch  200x190  a gatehouse arch under a machicolated parapet, portcullis half lowered on its chains, a gilded boss with the bell
//   shield_supporters 260x200 a carved shield (oxblood and black, the bell) held up by two horned hounds, one rampant and one seated
import { Tx, mk, puff, P, Ee, bar, disc, block, W, E, hash, at, cl, lit, Dp, St, Hl, Wd, Ir, Sk, CP, Gd, Fl, Ea, Bz, Ste, Lt, Bn, Gl, GR, GG, Rg, Wx, Mb, HP, bayer, ashlar, bricks, boards, planksH, beam, post, strap, brace, stroke, lancet, roundArch, segArch, inside, ring, quarry, drape, bell, chainV, flame, torch, lamp, shaft, heater, plinth, cornice, pool, shade, sink, rect, spr } from './_bgobj_kit.mjs';
import { tap, Sc, man, hound, tree } from './_parallax_b.mjs';
const Gn = E.grass;
const chain = (T, x0, y0, x1, y1, R = Ir, b = 3) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 3); for (let i = 0; i <= n; i++) { const x = Math.round(x0 + (x1 - x0) * i / n), y = Math.round(y0 + (y1 - y0) * i / n); if (i % 2) T.rect(x - 1, y, 3, 2, at(R, b + 1)); else T.rect(x, y - 1, 2, 3, at(R, b - 1)); } };
const cup = (T, x, y, R = Ir) => { T.rect(x - 3, y, 7, 2, at(R, 3.6)); T.rect(x - 2, y + 2, 5, 1, at(R, 2)); };

// 1. the high table, its dais, three carved chairs and an oak arch behind the lord's
export function highTable() { return mk(170, (T, cx) => { const FL = 166, DT = FL - 16;
  block(T, cx - 165, FL - 8, 330, 8, St, 3, { courses: 8 }); block(T, cx - 155, DT, 310, 8, St, 3.6, { courses: 8 }); for (let x = cx - 40; x < cx + 40; x++) { T.px(x, DT, at(CP, 3)); T.px(x, DT + 1, at(CP, 2)); }
  // the arch behind the lord's chair: two pilasters, a pointed head with tracery, the bell in its boss
  const ar = lancet(cx, DT - 62, 26), ao = lancet(cx, DT - 62, 26, 7);
  inside(T, ao, cx - 34, DT - 130, cx + 34, DT, (x, y) => (ar(x, y) ? at(CP, 1.4 + ((x - cx + 40) % 7 < 2 ? -1 : (x - cx + 40) % 7 > 4 ? 1 : 0) + (y < DT - 100 ? -0.4 : 0)) : at(Wd, 3.4 + (x > cx + 20 ? 1 : x < cx - 22 ? -1 : 0))));
  for (const s of [-1, 1]) { post(T, cx + s * 29 - 3, DT - 64, DT, 7, Wd, 3.4); T.rect(cx + s * 29 - 5, DT - 66, 11, 3, at(Gd, 3)); }
  for (let y = DT - 120; y < DT - 62; y++) if (ar(cx, y) === false && y > DT - 125) { } bell(T, cx, DT - 112, Gd, 0.4); T.rect(cx - 1, DT - 132, 3, 8, at(Gd, 3)); disc(T, cx, DT - 134, 3, Gd, 3);
  // three chairs: tall backs, turned posts, gilt finials
  for (const [x, h] of [[cx - 92, 82], [cx, 70], [cx + 92, 82]]) { const x0 = x - 18; post(T, x0, DT - h, DT - 20, 5, Wd, 3.2); post(T, x0 + 31, DT - h, DT - 20, 5, Wd, 3.2); for (const px of [x0 + 2, x0 + 33]) disc(T, px, DT - h - 3, 3, Gd, 3.2);
    T.rect(x0 + 5, DT - h + 6, 26, h - 40, at(Wd, 2)); T.rect(x0 + 5, DT - h + 6, 26, 2, at(Wd, 4)); for (let i = 0; i < 3; i++) T.rect(x0 + 8 + i * 8, DT - h + 14, 5, h - 58, at(Wd, 3 + (i === 2 ? 1 : 0)));
    T.rect(x0 - 1, DT - h, 38, 5, at(Wd, 4)); T.rect(x0 - 1, DT - h, 38, 1, at(Wd, 5)); T.rect(x0 - 2, DT - 26, 40, 7, at(CP, 2.4)); T.rect(x0 - 2, DT - 26, 40, 1, at(CP, 4)); }
  // the table: top slab, a cloth to the dais, a gilt hem and fringe
  const TX = cx - 130, TT = DT - 36; drape(T, TX + 4, TT + 5, 252, 31, CP, 2, { hem: 'straight', fw: 7, seed: 4, trim: true });
  for (let i = 0; i < 252; i += 2) { T.px(TX + 4 + i, TT + 35, at(Gd, 2 + (i % 4 ? 0 : 0.6))); } T.rect(TX, TT, 260, 5, at(Wd, 3.4)); T.rect(TX, TT, 260, 1, at(Wd, 5)); T.rect(TX, TT + 4, 260, 1, at(Wd, 1)); T.rect(TX - 2, TT + 1, 2, 3, at(Wd, 3)); T.rect(TX + 260, TT + 1, 2, 3, at(Wd, 3));
  // laid: goblets, platters, a salt, flagons, loaves
  const gob = (x) => { T.rect(x - 3, TT - 8, 7, 1, at(Gd, 4)); T.rect(x - 3, TT - 7, 7, 3, at(Gd, 2.6)); T.rect(x + 1, TT - 7, 2, 3, at(Gd, 3.6)); T.rect(x - 2, TT - 4, 5, 1, at(Gd, 2)); T.rect(x, TT - 3, 1, 2, at(Gd, 2)); T.rect(x - 2, TT - 1, 5, 1, at(Gd, 3)); };
  const plat = (x, w) => { for (let i = -w; i <= w; i++) { T.px(x + i, TT - 2, at(Ste, i > 0 ? 4 : 2.4)); T.px(x + i, TT - 1, at(Ste, 1.6)); } };
  for (const x of [cx - 104, cx - 80, cx - 30, cx + 28, cx + 60, cx + 100]) gob(x);
  plat(cx - 56, 12); plat(cx + 2, 14); plat(cx + 80, 10); plat(cx - 112, 6);
  for (let j = 0; j < 7; j++) for (let i = -9 + Math.floor(j / 2); i <= 9 - Math.floor(j / 2); i++) T.px(cx + 2 + i, TT - 3 - j, at(Ea, 4 + (i > 2 ? 1 : 0) - (j > 5 ? 0 : 0)));  // a roast under its crust
  for (const [x, k] of [[cx - 56, 0], [cx + 80, 1]]) { for (let i = 0; i < 3; i++) { T.ellipse(x - 5 + i * 5, TT - 5, 3, 2.4, (px, py, u, v) => at(Bz, 4 + (u > 0.3 ? 1 : 0) - (v > 0.4 ? 1 : 0))); } }
  for (const x of [cx - 20, cx + 44]) { T.rect(x - 2, TT - 14, 5, 12, at(Ste, 2.6)); T.rect(x, TT - 14, 3, 12, at(Ste, 3.6)); T.rect(x - 1, TT - 16, 3, 2, at(Ste, 2.6)); T.rect(x + 3, TT - 12, 2, 6, at(Ste, 3)); }
  T.rect(cx - 8, TT - 5, 6, 4, at(Mb, 6)); T.rect(cx - 8, TT - 5, 6, 1, at(Mb, 7));
  }); }

// 2. the hooded hearth
export function hoodedHearth() { return mk(250, (T, cx) => { const FL = 246, ox = cx, oy = FL - 8 - 44;
  block(T, cx - 76, FL - 8, 152, 8, St, 3.4, { courses: 8 });
  // the firebox
  T.rect(cx - 42, oy, 84, 44, at(Dp, 0)); bricks(T, cx - 42, oy + 8, cx + 42, FL - 8, Ir, 1, { bw: 12, bh: 5, seed: 3 }); for (let y = oy; y < oy + 8; y++) for (let x = cx - 42; x < cx + 42; x++) T.px(x, y, at(Dp, 0));
  for (let y = oy + 6; y < FL - 8; y++) for (let x = cx - 42; x < cx + 42; x++) { const d = Math.hypot((x - cx) / 38, (y - (FL - 8)) / 38); if (d < 0.6) T.px(x, y, at(Fl, 1.2 + (0.6 - d) * 3.6)); }
  for (const [lx, ly, lw] of [[-26, 10, 52], [-20, 17, 40], [-16, 23, 32]]) { for (let j = 0; j < 6; j++) for (let i = 0; i < lw; i++) { const u = j / 5; T.px(cx + lx + i, FL - 8 - ly + j, at(Wd, 2 + (u < 0.3 ? 2 : u > 0.7 ? -1 : 1))); } T.ellipse(cx + lx, FL - 8 - ly + 3, 2, 3, at(Wd, 1)); }
  flame(T, cx - 14, FL - 28, 30, 7); flame(T, cx + 12, FL - 28, 26, 6); flame(T, cx, FL - 28, 36, 8);
  for (const s of [-1, 1]) { T.rect(cx + s * 32 - 1, FL - 28, 3, 20, at(Ir, 3)); disc(T, cx + s * 32, FL - 30, 3, Ir, 3.6); T.rect(cx + s * 32 - 2, FL - 12, 5, 4, at(Ir, 3)); T.rect(cx + s * 20, FL - 22, s * -14 + (s > 0 ? 0 : 0) + 0, 0, 0); for (let i = 0; i < 10; i++) T.px(cx + s * (32 - i), FL - 20, at(Ir, 3)); }
  // jambs, lintel, frieze, mantel
  for (const s of [-1, 1]) for (let y = oy - 8; y < FL - 8; y++) for (let x = 0; x < 16; x++) { const xx = s < 0 ? cx - 58 + x : cx + 42 + x; T.px(xx, y, at(Hl, 3 + (x > 12 ? 1 : x < 3 ? -1 : 0) - ((y - oy) % 8 === 7 ? 2 : 0))); }
  block(T, cx - 58, oy - 14, 116, 14, Hl, 3.4, { courses: 0 }); for (let i = 0; i < 7; i++) { const bx = cx - 52 + i * 16; T.rect(bx, oy - 11, 12, 8, at(Hl, 2)); if (i % 2 === 0) bell(T, bx + 6, oy - 11, Gd, -1.4); else { T.rect(bx + 4, oy - 9, 4, 4, at(Hl, 4)); } }
  block(T, cx - 66, oy - 22, 132, 8, Hl, 4, { courses: 0 }); T.rect(cx - 66, oy - 22, 132, 1, at(Hl, 6));
  // the hood
  const top = oy - 22, hh = 76; for (let y = 0; y < hh; y++) { const t = y / hh, hw = Math.round(60 - t * 32); for (let x = -hw; x < hw; x++) { const u = (x + hw) / (2 * hw); T.px(cx + x, top - 1 - y, at(Hl, 3 + (u > 0.8 ? 1 : u < 0.14 ? -1 : 0) - ((y) % 8 === 7 ? 2 : 0) + (y === hh - 1 ? 1 : 0))); } }
  for (let y = 0; y < 100; y++) for (let x = -28; x < 28; x++) { const u = (x + 28) / 56; T.px(cx + x, top - hh - 1 - y, at(Hl, 3 + (u > 0.8 ? 1 : u < 0.14 ? -1 : 0) - ((y + 3) % 8 === 7 ? 2 : 0))); }
  for (let x = -32; x < 32; x++) { T.rect(cx + x, top - hh - 108, 1, 8, at(Hl, 4 + (x > 22 ? 1 : x < -26 ? -1 : 0))); } T.rect(cx - 32, top - hh - 108, 64, 1, at(Hl, 6));
  // the overmantel: arms of the household on the hood, flanked by iron straps
  heater(T, cx, top - 62, 34, 42, CP, 2, { rim: Gd, f: (i, j) => (Math.abs(i) < 2 || Math.abs(j - 14) < 2 ? [Ir, 2] : null) }); bell(T, cx, top - 52, Gd, 0.4);
  for (const y of [top - hh + 6, top - hh - 40]) strap(T, cx - 30, y, cx + 30, y + 4, Ir, 2.4);
  }); }

// 3. an iron-hoop chandelier hung on chains
export function ringChandelier() { return mk(225, (T, cx) => { const HY = 140, HW = 84;
  T.ellipse(cx, 6, 6, 6, (x, y, u, v) => (Math.hypot(u, v) > 0.5 ? at(Ir, 3.4 + (u > 0 ? 1 : 0)) : 0)); chain(T, cx, 12, cx, 56); T.ellipse(cx, 60, 7, 6, (x, y, u, v) => (Math.hypot(u, v) > 0.45 ? at(Ir, 3 + (u > 0.3 ? 1.4 : 0)) : 0));
  // three chains spread to the hoop: left, right and the near one (foreshortened)
  chain(T, cx - 4, 64, cx - HW + 4, HY - 4); chain(T, cx + 4, 64, cx + HW - 4, HY - 4); chain(T, cx, 66, cx, HY - 8);
  // the hoop edge-on: a band, a dark underside, scalloped drip pans
  for (let x = -HW; x <= HW; x++) { const e = Math.min(HW - Math.abs(x), 6); const k = HY; T.px(cx + x, k, at(Ir, 5)); T.px(cx + x, k + 1, at(Ir, 4)); T.px(cx + x, k + 2, at(Ir, 3)); T.px(cx + x, k + 3, at(Ir, 2)); T.px(cx + x, k + 4, at(Ir, 1)); }
  for (let x = -HW + 4; x <= HW - 4; x += 8) for (let j = 0; j < 5; j++) T.rect(cx + x - 2 + (j > 2 ? 1 : 0), HY + 5 + j, 5 - Math.floor(j / 2.2) * 1, 1, at(Ir, 3 - (j > 3 ? 1 : 0)));
  T.rect(cx - HW - 3, HY - 2, 4, 8, at(Ir, 4)); T.rect(cx + HW, HY - 2, 4, 8, at(Ir, 4));
  // eleven candle cups on the hoop, wax and a flame on each
  for (let i = 0; i <= 10; i++) { const x = Math.round(cx - HW + 6 + i * (HW * 2 - 12) / 10); cup(T, x, HY - 3); T.rect(x - 1, HY - 15, 3, 12, at(Wx, 1)); T.rect(x + 1, HY - 15, 1, 12, at(Wx, 2)); flame(T, x, HY - 15, 8, 2); }
  for (let j = 0; j < 22; j++) { T.rect(cx - 1, HY + 5 + j, 3, 1, at(Ir, 2.6 + (j % 5 < 2 ? 1.4 : 0))); } disc(T, cx, HY + 30, 6, Ir, 3); T.rect(cx - 1, HY + 36, 3, 8, at(Ir, 3)); bell(T, cx, HY + 40, Bz, 1.6);
  }); }

// 4. a crown of antlers on an iron hub
export function antlerChandelier() { return mk(160, (T, cx) => { const HY = 70;
  T.ellipse(cx, 5, 5, 5, (x, y, u, v) => (Math.hypot(u, v) > 0.5 ? at(Ir, 3.4) : 0)); chain(T, cx, 10, cx, HY - 12);
  const A = new Tx(160), beamP = (pts, w0, w1) => { for (let i = 0; i < pts.length - 1; i++) { const t = i / (pts.length - 1), w = w0 + (w1 - w0) * t; const [a, b] = pts[i], [c, d] = pts[i + 1]; puff(A, [bar(a, b, c, d, w)], Bn, 3, { r: 2 }); } };
  const horn = (s, k) => { const pts = []; for (let t = 0; t <= 1.001; t += 0.1) pts.push([cx + s * (10 + t * (44 + k * 10)), HY + 2 - Math.sin(t * Math.PI * 0.62) * (34 + k * 8) + (t < 0.2 ? 6 * (1 - t / 0.2) : 0)]); beamP(pts, 6, 2.4);
    // tines: three short branches
    for (const t of [0.45, 0.65, 0.85]) { const i = Math.round(t * 10), [x, y] = pts[i]; const dx = s * 6, dy = -12 - t * 6; puff(A, [bar(x, y, x + dx, y + dy, 3)], Bn, 3, { r: 1 }); cupAt(x + dx, y + dy); }
    const [ex, ey] = pts[10]; cupAt(ex + s * 3, ey - 3); };
  const cups = []; const cupAt = (x, y) => cups.push([Math.round(x), Math.round(y)]);
  for (const [s, k] of [[-1, 0], [1, 0], [-1, 1], [1, 1]]) horn(s, k * 0.4 - 0.2 + 0.2);
  T.blit(A, 0, 0); for (const [x, y] of cups) { T.rect(x - 2, y, 5, 2, at(Ir, 3.6)); T.rect(x - 1, y + 2, 3, 1, at(Ir, 2)); T.rect(x - 1, y - 6, 3, 6, at(Wx, 1.4)); T.rect(x + 1, y - 6, 1, 6, at(Wx, 2.2)); flame(T, x, y - 6, 6, 2); }
  // hub and pendant bell
  puff(T, [Ee(cx, HY, 12, 9)], Ir, 3.2, { r: 5 }); puff(T, [P([[cx - 5, HY + 8], [cx + 5, HY + 8], [cx + 2, HY + 28], [cx - 2, HY + 28]])], Ir, 3, { r: 2 }); bell(T, cx, HY + 26, Bz, 1.6); for (let i = -9; i <= 9; i += 6) T.rect(cx + i - 1, HY - 3, 3, 2, at(Ir, 4.6));
  }); }

// 5. a heraldic window of three lancets
export function heraldicWindow() { return mk(230, (T, cx) => { const y1 = 200, hw = 52, ys = 100, outer = lancet(cx, ys, hw);
  inside(T, lancet(cx, ys, hw, 14), cx - hw - 15, 10, cx + hw + 15, y1 + 6, (x, y) => at(Hl, 3));
  ring(T, 'lancet', cx, ys, hw, 14, y1 + 6, Hl, 3, { seed: 7 });
  inside(T, outer, cx - hw, 10, cx + hw, y1, (x, y) => at(Hl, 3.4 + (x > cx + hw - 6 ? 0.6 : x < cx - hw + 5 ? -1 : 0) - ((y - 10) % 8 === 7 ? 1.4 : 0)));
  const rd = (px, py, r) => (x, y) => Math.hypot(x + 0.5 - px, y + 0.5 - py) < r, sx = [cx - 33, cx, cx + 33];
  const bellIn = (px, y0, h) => (x, y) => { const v = (y + 0.5 - y0) / h; if (v < 0 || v > 1) return false; const w = v < 0.09 ? 0.07 : v < 0.2 ? 0.13 + (v - 0.09) * 0.9 : v < 0.84 ? 0.23 + Math.pow((v - 0.2) / 0.64, 1.5) * 0.25 : 0.5 + (v - 0.84) * 0.5; return Math.abs(x + 0.5 - px) < w * h; };
  const charges = [(x, y) => { const u = x - sx[0]; return y > 140 && y < 180 && Math.abs(Math.abs(u) * 0.9 - (170 - y)) < 2.6 ? GG : y > 134 && y < 186 ? GR : null; }, (x, y) => (y > 132 && y < 188 ? (bellIn(sx[1], 140, 34)(x, y) ? GG : GR) : null), (x, y) => { const u = x - sx[2]; return y > 134 && y < 186 ? ((Math.abs(u) < 3 || Math.abs(y - 156) < 3) ? GR : GG) : null; }];
  sx.forEach((x, i) => { const o = lancet(x, 124, 14); inside(T, lancet(x, 124, 14, 3), x - 17, 100, x + 17, y1 + 2, (px, py) => (o(px, py) ? 0 : at(Hl, 1))); quarry(T, o, x - 14, 100, x + 15, y1, Gl, 2, { seed: 3 + i, pick: (px, py) => charges[i](px, py) || Gl }); });
  quarry(T, rd(cx, 74, 13), cx - 13, 60, cx + 13, 88, GR, 2, { seed: 9, pick: (x, y) => (Math.hypot(x - cx, y - 74) < 6 ? GG : GR) }); for (const s of [-1, 1]) quarry(T, rd(cx + s * 28, 90, 7), cx + s * 28 - 7, 82, cx + s * 28 + 7, 98, s > 0 ? Gl : GG, 1, { seed: 12, p: 6 });
  for (const x of [cx - 17, cx + 17]) for (let y = 120; y < y1; y++) T.px(x, y, at(Hl, 1)); for (let y = 150; y < 152; y++) for (let x = cx - hw; x < cx + hw; x++) if (outer(x, y)) T.px(x, y, at(Hl, 1));
  // the sill, on three corbels
  block(T, cx - 72, y1 + 6, 144, 8, Hl, 4.4, { courses: 0 }); for (const s of [-1, 0, 1]) for (let j = 0; j < 14; j++) T.rect(cx + s * 52 - 7 + Math.floor(j / 3), y1 + 14 + j, 14 - Math.floor(j / 1.5), 1, at(Hl, 3.4 - (j > 9 ? 1 : 0)));
  }); }

// 6. the rose window
export function roseWindow() { return mk(200, (T, cx) => { const cy = 98, R0 = 94;
  for (let y = 0; y < 200; y++) for (let x = cx - 100; x < cx + 100; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy); if (r >= R0) continue; const a = Math.atan2(dy, dx), k = ((Math.floor(((a + Math.PI * 2 + Math.PI / 12) % (Math.PI * 2)) / (Math.PI / 6))) + 12) % 12, ang = ((a + Math.PI * 2) % (Math.PI / 6)) - Math.PI / 12;
    const lightL = dx * 0.48 - dy * 0.62; let c;
    if (r > 80) { const q = Math.floor((a + Math.PI) / (Math.PI / 12)); const mj = Math.abs(((a + Math.PI) % (Math.PI / 12)) * r) < 1.4; c = at(Hl, 3 + (lightL > 20 ? 1 : lightL < -30 ? -1 : 0) + (q % 2 ? 0 : -0.6) - (mj ? 2 : 0) - (r > 92 ? 1 : 0) + (r < 82 ? -1 : 0)); }
    else if (r < 13) c = at(r > 10 ? Hl : CP, r > 10 ? 3 : 1.6 + (lightL > 4 ? 1 : 0));
    else { const spoke = Math.abs(Math.sin(a * 6 + Math.PI / 2 * 0 + 0.0)) ; const dd = Math.abs(((a + Math.PI * 2 + Math.PI / 12) % (Math.PI / 6)) - Math.PI / 12) * r;
      // the petal circles on the ring of radius 58 and the inner trefoil on 34
      const pc = [58, 34].map((rr, i) => { const ccx = cx + Math.cos(((k + 0.0) * Math.PI / 6) + (i ? 0 : 0)) * rr; return null; });
      const ka = Math.round(((a + Math.PI * 2) % (Math.PI * 2)) / (Math.PI / 6)) % 12, ca = ka * Math.PI / 6;
      const o1 = Math.hypot(dx - Math.cos(ca) * 60, dy - Math.sin(ca) * 60), o2 = Math.hypot(dx - Math.cos(ca) * 33, dy - Math.sin(ca) * 33);
      const stone = dd < 1.7 || (r > 76 && r < 80) || Math.abs(r - 20) < 1.2;
      if (stone) c = at(Hl, 3 + (lightL > 10 ? 1 : lightL < -10 ? -1 : 0));
      else if (o1 < 14) c = o1 > 12 ? at(Hl, 3.4) : at(ka % 2 ? GR : Gl, 2 + (lightL > 10 ? 1 : 0) + (o1 < 5 ? 1 : 0) + ((x + y) % 8 === 0 ? -1 : 0));
      else if (o2 < 9) c = o2 > 7 ? at(Hl, 3) : at(GG, 2 + (lightL > 0 ? 1 : 0));
      else c = at(ka % 2 ? Gl : GR, 1.6 + (lightL > 14 ? 1 : lightL < -14 ? -0.6 : 0) + ((x - y) % 8 === 0 || (x + y) % 8 === 0 ? -1.4 : 0)); }
    T.px(x, y, c); }
  bell(T, cx, cy - 5, Gd, 0.4); }); }

// 7. the hunt tapestry, double height
export function huntTapestry() { return mk(250, (T, cx) => { const w = 150, h = 226, x0 = cx - 75, y0 = 16;
  tap(T, x0, y0, w, h, (S, ww, hh) => { S.rect(10, hh - 52, ww - 20, 44, Gn, 2.4); S.rect(10, hh - 120, ww - 20, 70, Gn, 1.8);
    for (let i = 0; i < 5; i++) tree(S, 24 + i * 28, 120 + (i % 2) * 20, 70 + (i % 3) * 14, Gn, 2.6 + (i % 2) * 0.4);
    man(S, 56, 190, 58, CP, CP, { horn: 1 }); man(S, 104, 196, 50, Lt, null, { spear: 1 }); hound(S, 78, 200, 0.9, Ea, 4); hound(S, 28, 204, 0.8, Ea, 3.4); hound(S, 122, 206, 0.8, Ea, 3.6);
    const x = 70, yb = 120; S.poly([[x - 26, yb - 24], [x + 18, yb - 28], [x + 26, yb - 22], [x + 20, yb - 10], [x - 24, yb - 10]], Bn, 2.6); S.poly([[x + 14, yb - 26], [x + 26, yb - 46], [x + 36, yb - 44], [x + 38, yb - 36], [x + 24, yb - 20]], Bn, 2.6); for (const lx of [-20, -13, 12, 19]) S.rect(x + lx, yb - 12, 3, 16, Bn, 2.2);
    for (let k = 0; k < 5; k++) { S.line(x + 32 + k * 2, yb - 44, x + 38 + k * 4, yb - 66 - k * 3, Bn, 3, 1); S.line(x + 34 + k * 2, yb - 54 + k * 2, x + 26 + k * 4, yb - 68 - k * 3, Bn, 3, 1); } S.p(x + 34, yb - 40, GR, 2); S.p(x + 35, yb - 40, GR, 2);
    S.ell(30, 36, 6, 6, Gd, 3); for (let i = 0; i < 6; i++) S.line(18 + i * 5, 24 + (i & 1) * 2, 20 + i * 5, 20 + (i & 1) * 2, Gd, 3); }, { seed: 3 });
  for (const s of [-1, 1]) { const bx = cx + s * 80; T.rect(bx - 3, y0 - 6, 6, 10, at(Ir, 3)); T.rect(bx - (s > 0 ? 2 : 4), y0 - 10, 7, 4, at(Ir, 4)); T.rect(bx - 2, y0 - 14, 5, 5, at(Ir, 2)); } }); }

// 8. a round stair tower in section
export function stairTower() { return mk(345, (T, cx) => { const hw = 75, wl = 16, FL = 340, top = 14;
  ashlar(T, cx - hw, top + 8, cx + hw, FL, Dp, 2, { seed: 13 }); for (let y = top + 8; y < FL; y++) for (let x = cx - hw + wl; x < cx + hw - wl; x++) T.px(x, y, at(Dp, 0.6 + ((y - top) % 8 === 7 ? -0.6 : 0) + ((x + (((y - top) >> 3) & 1) * 16) % 32 === 0 ? -0.6 : 0)));
  for (const [y, side] of [[70, -1], [150, 1], [230, -1]]) { const sx = cx + side * 20; T.rect(sx - 2, y, 4, 22, at(Ir, 0)); T.rect(sx - 2, y - 1, 4, 1, at(Hl, 4)); T.rect(sx, y + 4, 2, 12, at(Gl, 1.6)); }
  // the cut walls: ashlar, lit on the cut face
  for (const s of [-1, 1]) { const x0 = s < 0 ? cx - hw : cx + hw - wl; ashlar(T, x0, top + 8, x0 + wl, FL, Hl, 3, { seed: 20 + (s > 0 ? 1 : 0), ws: [16, 8, 16] }); for (let y = top + 8; y < FL; y++) T.px(s < 0 ? x0 + wl - 1 : x0, y, at(Hl, 5)); }
  // the door cut through the left wall at the foot, the width of the wall
  const dr = roundArch(0, 0, 1); for (let y = FL - 78; y < FL; y++) for (let x = cx - hw; x < cx - hw + wl; x++) { const ey = y - (FL - 78), inA = ey > 12 || Math.hypot(0, 0) === 0; const top0 = ey < 22 ? Math.sqrt(Math.max(0, 1 - Math.pow((22 - ey) / 22, 2))) * 17 : 17; if (Math.abs(0) < 1) { } }
  inside(T, (x, y) => y > FL - 74 && x >= cx - hw && x < cx - hw + wl, cx - hw, FL - 74, cx - hw + wl, FL, () => at(Dp, 0)); for (let x = cx - hw; x < cx - hw + wl; x++) { T.px(x, FL - 74, at(Hl, 5)); T.px(x, FL - 75, at(Hl, 6)); }
  // newel and treads: left treads every 28, right treads half a step between
  for (let y = top + 14; y < FL - 4; y++) for (let x = 0; x < 14; x++) { const u = x / 14; T.px(cx - 7 + x, y, at(Hl, 3 + (u < 0.2 ? -1 : u < 0.5 ? 0 : u < 0.8 ? 1 : 0) - ((y - top) % 8 === 7 ? 1 : 0))); }
  for (let k = 0; ; k++) { const y = FL - 16 - k * 14; if (y < top + 24) break; const side = k % 2 ? 1 : -1, x0 = side < 0 ? cx - hw + wl : cx + 7, x1 = side < 0 ? cx - 7 : cx + hw - wl;
    for (let x = x0; x < x1; x++) { T.px(x, y, at(Hl, 6)); T.px(x, y + 1, at(Hl, 5)); T.rect(x, y + 2, 1, 5, at(Hl, 3.4)); T.px(x, y + 7, at(Hl, 1.4)); }
    for (let j = 0; j < 12; j++) { const w = (x1 - x0) * (1 - j / 14); for (let x = 0; x < w; x++) T.px(side < 0 ? x0 + x : x1 - x - 1, y + 8 + j, at(Hl, 1.6 - (j > 7 ? 1 : 0))); } }
  for (let x = cx - 7; x < cx + 7; x++) { T.px(x, FL - 10, at(Hl, 5)); T.px(x, FL - 9, at(Hl, 4)); T.rect(x, FL - 8, 1, 8, at(Hl, 3)); } T.rect(cx - 10, FL - 4, 20, 4, at(Hl, 3));
  // the crown: corbelled courses and merlons either side, a stone vault over the stair
  for (let s = 0; s < 2; s++) { const x0 = s ? cx + hw - 24 : cx - hw - 8; for (let j = 0; j < 8; j++) T.rect(x0 - (s ? 0 : 0) + (s ? 0 : 0) - 0, top + j, 32, 1, at(Hl, 3.4 + (j === 0 ? 2 : 0) - (j > 6 ? 1.4 : 0))); for (let i = 0; i < 2; i++) block(T, x0 + 2 + i * 15, top - 8, 11, 8, Hl, 3.6); }
  for (let x = cx - hw + 8; x < cx + hw - 8; x++) { T.px(x, top + 8, at(Hl, 2)); T.px(x, top + 9, at(Dp, 1)); }
  torch(T, cx - 40, 200, { h: 9 }); torch(T, cx + 40, 110, { h: 9 }); pool(T, cx - 40, 215, 34, 44, 2); pool(T, cx + 40, 125, 34, 44, 2);
  }); }

// 9. a gatehouse arch with the portcullis half lowered
export function gatehouseArch() { return mk(200, (T, cx) => { const FL = 196, hw = 42, ys = FL - 100, W2 = 100;
  ashlar(T, cx - W2, 30, cx + W2, FL, Hl, 3, { seed: 33, ws: [24, 16, 32] });
  const o = roundArch(cx, ys, hw); inside(T, o, cx - hw, ys - hw, cx + hw, FL, (x, y) => at(Dp, 0));
  // inner vault shading and the far darkness
  for (let y = ys - hw; y < FL; y++) for (let x = cx - hw; x < cx + hw; x++) if (o(x, y) && (x < cx - hw + 5)) T.px(x, y, at(Hl, 1.2));
  ring(T, 'round', cx, ys, hw, 12, FL, Hl, 3.6, { seed: 2, n: 10 }); disc(T, cx, ys - hw - 6, 7, Gd, 3); bell(T, cx, ys - hw - 11, Hl, -1.4); T.ellipse(cx, ys - hw - 6, 6, 6, (x, y, u, v) => (Math.hypot(u, v) > 0.8 ? at(Gd, 3 + (u > 0 ? 1 : 0)) : 0));
  // the portcullis: iron bars and crossbars with spiked teeth, lowered a little over half the opening
  const drop = ys + 36; for (let x = cx - hw + 3; x < cx + hw - 3; x += 9) for (let y = ys - hw + 6; y < drop; y++) if (o(x, y)) { T.px(x, y, at(Ir, 4)); T.px(x + 1, y, at(Ir, 3)); T.px(x + 2, y, at(Ir, 1.6)); }
  for (let y = ys - 30; y < drop; y += 14) for (let x = cx - hw + 3; x < cx + hw - 3; x++) if (o(x, y)) { T.px(x, y, at(Ir, 4.6)); T.px(x, y + 1, at(Ir, 3)); T.px(x, y + 2, at(Ir, 1.4)); }
  for (let x = cx - hw + 3; x < cx + hw - 3; x += 9) for (let j = 0; j < 9; j++) { const w = j < 5 ? 3 : j < 7 ? 2 : 1; for (let i = 0; i < w; i++) T.px(x + i + (j > 6 ? 1 : 0), drop + j, at(Ir, 4 - i)); }
  for (const s of [-1, 1]) { for (let y = 36; y < ys - hw + 8; y += 1) { } chain(T, cx + s * 34, 60, cx + s * 34, ys - 20); T.rect(cx + s * 34 - 3, 56, 7, 6, at(Ir, 3)); }
  // the machicolated parapet: corbels, slots between them, merlons over
  for (let x = cx - W2; x < cx + W2; x++) { const slot = ((x - (cx - W2) + 0) % 16) >= 6 && ((x - (cx - W2)) % 16) < 12; for (let j = 0; j < 20; j++) { const sl = slot && j > 3 && j < 17; T.px(x, 30 + j, sl ? at(Dp, 0) : at(Hl, 3.4 + (j === 0 ? 1.4 : 0) - (j > 16 ? 1 : 0) + (x > cx + W2 - 5 ? 0.6 : 0))); } }
  for (let i = 0; i < 6; i++) { const mx = cx - W2 + 4 + i * 34; block(T, mx, 8, 22, 22, Hl, 3.6, { courses: 8 }); T.rect(mx + 8, 14, 4, 9, at(Dp, 0)); }
  for (const s of [-1, 1]) { T.rect(cx + s * 92 - 2, FL - 36, 6, 2, at(Hl, 5)); } block(T, cx - W2 - 6, FL - 6, 2 * W2 + 12, 6, Hl, 3.4);
  torch(T, cx - 70, FL - 100, { h: 9 }); torch(T, cx + 70, FL - 100, { h: 9 }); }); }

// 10. a carved shield held up by two horned hounds
export function shieldSupporters() { return mk(214, (T, cx) => { const FL = 210;
  block(T, cx - 128, FL - 14, 256, 14, St, 3.2, { courses: 0 }); block(T, cx - 118, FL - 22, 236, 8, St, 3.8);
  // the shield (heater), quarterly oxblood and black, a gold bell, a gilt rim, a gilt crest-bell over it
  const sy = FL - 148; heater(T, cx, sy, 100, 124, CP, 2.4, { rim: Gd, f: (i, j, w, h) => { const q = (i > 0) !== (j > h * 0.34); if (Math.abs(i) < 2 || Math.abs(j - h * 0.34) < 2) return [Gd, 2.6 - (i < 0 ? 0.6 : 0)]; return q ? [Ir, 2 + (i > 30 ? 1 : 0)] : [CP, 2.2 + (i > 30 ? 1 : 0)]; } });
  bell(T, cx - 28, sy + 20, Gd, 0.6); bell(T, cx + 28, sy + 60, Gd, 0.6); T.rect(cx - 1, sy - 16, 3, 16, at(Gd, 3)); disc(T, cx, sy - 20, 7, Gd, 3.4); bell(T, cx, sy - 24, Gd, 0.4);
  // the left hound rampant, facing the shield
  const L = (pts) => P(pts.map(([x, y]) => [cx - 112 + x, FL - 22 - 112 + y]));
  puff(T, [L([[16, 112], [36, 112], [38, 98], [30, 84], [20, 96]])], St, 3, { r: 4 });
  puff(T, [L([[14, 96], [22, 62], [40, 42], [54, 40], [58, 54], [46, 72], [42, 96]]), Ee(cx - 112 + 26, FL - 22 - 112 + 84, 14, 18)], St, 3.2, { r: 6 });
  puff(T, [L([[40, 42], [48, 24], [60, 16], [72, 18], [78, 24], [68, 30], [60, 36], [54, 48]])], St, 3.4, { r: 4 });
  puff(T, [L([[48, 24], [46, 10], [56, 18]])], St, 3, { r: 2 }); puff(T, [L([[54, 18], [52, 4], [60, 8], [58, 16]])], Bn, 3, { r: 2 });
  puff(T, [L([[46, 50], [62, 46], [76, 40], [82, 36], [84, 42], [78, 50], [62, 58], [50, 58]])], St, 3, { r: 3 });
  puff(T, [L([[14, 92], [0, 80], [-2, 66], [4, 68], [10, 80], [18, 88]])], St, 2.6, { r: 2 }); for (const [x, y] of [[80, 36], [83, 34], [85, 38]]) T.rect(cx - 112 + x, FL - 134 + y, 2, 2, at(Bn, 4));
  T.rect(cx - 112 + 70, FL - 134 + 22, 2, 2, at(Fl, 1.6)); T.rect(cx - 112 + 76, FL - 134 + 26, 4, 2, at(CP, 3));
  // the right hound seated, a fore-paw raised, facing the shield
  const R = (pts) => P(pts.map(([x, y]) => [cx + 112 - x, FL - 22 - 104 + y]));
  puff(T, [R([[8, 104], [8, 88], [14, 78], [26, 74], [38, 78], [44, 104]]), Ee(cx + 112 - 20, FL - 22 - 104 + 84, 16, 18)], St, 3, { r: 6 });
  puff(T, [R([[18, 76], [24, 50], [40, 38], [54, 38], [58, 52], [50, 80]])], St, 3.2, { r: 6 });
  puff(T, [R([[28, 46], [34, 28], [46, 18], [58, 20], [64, 26], [54, 32], [46, 38], [42, 50]])], St, 3.4, { r: 4 }); puff(T, [R([[36, 24], [34, 10], [44, 20]])], St, 3, { r: 2 }); puff(T, [R([[42, 18], [40, 4], [48, 8], [48, 16]])], Bn, 3, { r: 2 });
  puff(T, [R([[50, 56], [58, 58], [64, 46], [66, 36], [62, 34], [56, 40], [52, 50]])], St, 3, { r: 3 }); puff(T, [R([[42, 104], [58, 104], [58, 88], [46, 80]])], St, 3, { r: 3 });
  puff(T, [R([[6, 100], [-6, 98], [-8, 90], [-2, 92], [8, 94]])], St, 2.6, { r: 2 }); T.rect(cx + 112 - 54, FL - 126 + 24, 2, 2, at(Fl, 1.6));
  }); }

export const A = [
  { k: 'high_table', title: 'High table on its dais with carved chairs and arch', paint: highTable },
  { k: 'hooded_hearth', title: 'Colossal hooded hearth with carved overmantel', paint: hoodedHearth },
  { k: 'ring_chandelier', title: 'Iron-hoop chandelier on chains', paint: ringChandelier },
  { k: 'antler_chandelier', title: 'Antler crown chandelier', paint: antlerChandelier },
  { k: 'heraldic_window', title: 'Three-lancet heraldic window', paint: heraldicWindow },
  { k: 'rose_window', title: 'Twelve-petal rose window', paint: roseWindow },
  { k: 'hunt_tapestry', title: 'Double-height tapestry of a hunt', paint: huntTapestry },
  { k: 'stair_tower', title: 'Spiral stair tower in section', paint: stairTower },
  { k: 'gatehouse_arch', title: 'Gatehouse arch with half-lowered portcullis', paint: gatehouseArch },
  { k: 'shield_supporters', title: 'Carved shield held up by two horned hounds', paint: shieldSupporters },
];
