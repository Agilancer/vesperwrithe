// Cinder parallax, part E: the brick-row strips redone with unequal bays. Each building has its own width, height, roof (gable / parapet / flat eave / sawtooth), door kind
// (lintel / timber / corbel / arch / iron), its own window groups (singles, pairs, triples) and chimneys, so no two doors or windows repeat at an even pitch.
import * as P from './_parallax_kit.mjs';
const { K, W, strip, pwin, glowMouth, stack, brick, eave, sawtooth, gable, lean, plate, beam, slab, course, chainV, lamp, barrel, sack, ash, smoke, pn, hash, at, Dp, Ea, Bk, Ir, St, Cd, Wd, Fl, Cp } = P;

// ember glints on ironwork: two dim specks painted after the fog
export const glint = (B, x, y) => B.L.push((T) => { T.rect(x, y, 2, 1, at(Fl, 0)); T.px(x + 1, y + 1, at(Wd, 3)); });
// a building: x0 w wh roof(gable|parapet|flat|saw) rise sd, door [dx, kind, stoop?], wins [[dx, kind, lit, topOffset?]], chim [[dx, h]], slits [[dx, n, litIdx]], lean [dx0, dx1], tools
export function bld(B, yb, o) { const { x0, w, wh } = o, x1 = x0 + w, sd = o.sd ?? 1, rise = o.rise ?? 26;
  brick(B, x0, yb - wh, x1, yb, { ref: yb, seed: 40 + sd, bw: 16 });
  if (o.roof === 'gable') { gable(B, x0 - 2, x1 + 2, yb - wh, rise, { seed: 41 + sd }); eave(B, x0 - 4, x1 + 4, yb - wh - 1, 4); }
  else if (o.roof === 'parapet') slab(B, x0 - 3, yb - wh - 7, x1 + 3, yb - wh, 3.0, Ea);
  else if (o.roof === 'saw') { K.course(B, x0 - 2, x1 + 2, yb - wh - 3, 3); sawtooth(B, x0, x1, yb - wh - 3, o.tw ?? 26, o.th ?? 16); }
  else eave(B, x0 - 7, x1 + 7, yb - wh - 6, 6);
  for (const [dx, h] of o.chim ?? []) { const cx = x0 + dx, base = o.roof === 'gable' ? yb - wh - Math.round(rise * (1 - Math.abs(cx - (x0 + w / 2)) / (w / 2))) + 8 : yb - wh - 5; stack(B, cx, base, 15, 11, h, { seed: dx }); }
  if (o.door) { const [dx, kd, st] = o.door; if (o.lean) lean(B, x0 + o.lean[0], x0 + o.lean[1], yb - 92, 12, yb, { posts: [x0 + o.lean[0] + 1, x0 + o.lean[1] - 6] }); K.door(B, x0 + dx, yb, { kind: kd, h: 70, w: 40, stoop: st ? { h: 4, d: 10 } : undefined }); }
  for (const [dx, kd, lt, top] of o.wins ?? []) pwin(B, x0 + dx, yb - (top ?? 78), 24, 34, { kind: kd, lit: lt, soot: true });
  for (const [dx, n, li] of o.slits ?? []) for (let i = 0; i < n; i++) { const x = x0 + dx + i * 10; B.rect(x, yb - 100, 6, 30, Dp[0]); B.rect(x - 1, yb - 102, 8, 2, Bk[3]); B.vline(x + 6, yb - 100, yb - 71, Cd[3]); if (li === i) B.L.push((T) => T.rect(x, yb - 90, 6, 20, at(Wd, 2.2))); }
  if (o.tools && wh >= 118) { const r = yb - wh + 6; B.hline(x0 + 4, x1 - 4, r, Ir[2]); B.L.push((T) => o.tools.forEach(([dx, t]) => { const hx = x0 + dx; T.vline(hx, r, r + 3, Ir[3]);
      if (t === 0) { T.vline(hx, r + 3, r + 20, at(Wd, 1.6)); T.rect(hx - 3, r + 20, 7, 10, Ir[2]); } else if (t === 1) { T.rect(hx - 5, r + 8, 11, 12, Ir[2]); T.hline(hx - 5, hx + 5, r + 8, Ir[3]); } else if (t === 2) chainV(T, hx, r + 3, r + 26); else { T.vline(hx, r + 3, r + 22, at(Wd, 1.6)); T.rect(hx - 5, r + 22, 11, 2, Ir[2]); for (let q = -4; q <= 4; q += 2) T.vline(hx + q, r + 24, r + 28, Ir[1]); } })); } }

// 20: eaves with hanging tools: five buildings of unequal width and height, doors of four kinds, windows single / pair / none
export const eavesTools = strip(176, { top: 1.0, bot: 4.0, smoke: [[34, 12, 8]] }, { t: 0.34 }, (B, H) => { const yb = H - 2;
  bld(B, yb, { x0: 10, w: 96, wh: 120, sd: 1, door: [26, 'lintel'], wins: [[72, 'bars', 0]], tools: [[48, 0], [60, 1], [78, 3]] });
  bld(B, yb, { x0: 112, w: 66, wh: 100, roof: 'parapet', sd: 2, door: [33, 'corbel'], slits: [] });
  bld(B, yb, { x0: 184, w: 138, wh: 130, sd: 3, door: [102, 'timber', 1], wins: [[24, 'half', 0], [54, 'bars', 1]], tools: [[20, 2], [40, 0], [70, 1]], chim: [[30, 22]] });
  bld(B, yb, { x0: 328, w: 96, wh: 112, roof: 'gable', rise: 22, sd: 4, door: [70, 'arch'], wins: [[20, 'bars', 0]], chim: [[78, 18]] });
  bld(B, yb, { x0: 430, w: 74, wh: 124, sd: 5, door: [26, 'iron', 1], slits: [[52, 2, -1]], tools: [[54, 3], [66, 2]] }); ash(B, 0, W, yb + 2, 5, 4); });

// 21: a lane of lean-tos: four buildings, two with sheet-iron canopies (lowest edge 92) and lamps on brackets, barrels and sacks only where they fit
export const laneLeantos = strip(184, { top: 1.0, bot: 4.0, stars: 28 }, { t: 0.3 }, (B, H) => { const yb = H - 2;
  bld(B, yb, { x0: 8, w: 120, wh: 138, sd: 1, door: [32, 'timber'], lean: [2, 66], wins: [[100, 'bars', 0]] }); lamp(B, 74, yb - 92, { side: 1, flames: false }); barrel(B, 100, yb, 34, 22);
  bld(B, yb, { x0: 134, w: 84, wh: 112, roof: 'parapet', sd: 2, door: [56, 'corbel'] }); sack(B, 154, yb, 20, 22, Bk);
  bld(B, yb, { x0: 224, w: 150, wh: 128, sd: 3, door: [118, 'lintel'], lean: [88, 148], wins: [[22, 'half', 0], [56, 'bars', 1]], chim: [[134, 24]] }); lamp(B, 224 + 82, yb - 92, { side: -1, flames: false }); barrel(B, 224 + 76, yb, 30, 20);
  bld(B, yb, { x0: 380, w: 124, wh: 106, roof: 'gable', rise: 22, sd: 4, door: [30, 'arch'], wins: [[78, 'half', 0], [104, 'bars', 0]] }); ash(B, 0, W, yb + 2, 5, 3); });

// 2: the stack forest over a low row of unequal workshop fronts
export const stackForest = strip(256, { top: 0.8, bot: 4.0, moon: [96, 60, 8], smoke: [[110, 26, 2]] }, { t: 0.4 }, (B, H) => { const yb = H - 2;
  [[24, 26, 16, 190], [78, 22, 14, 130], [122, 32, 20, 226], [180, 24, 15, 150], [236, 28, 18, 196], [292, 20, 13, 112], [336, 34, 22, 214], [396, 24, 15, 158], [448, 28, 18, 184], [496, 22, 14, 120]].forEach(([cx, w0, w1, h], i) => { smoke(B, cx, yb - 40 - h, 70 + (i % 3) * 20, { seed: i + 1, drift: 0.55, r0: 4, r1: 11 }); stack(B, cx, yb - 40, w0, w1, h, { seed: i, hp: 24 + (i % 3) * 4 }); });
  bld(B, yb, { x0: 6, w: 84, wh: 96, roof: 'gable', rise: 20, sd: 1, door: [56, 'lintel'] });
  bld(B, yb, { x0: 94, w: 64, wh: 86, roof: 'parapet', sd: 2, door: [32, 'timber'] });
  bld(B, yb, { x0: 162, w: 124, wh: 102, sd: 3, door: [30, 'corbel'], wins: [[80, 'half', 1], [108, 'bars', 0]] });
  bld(B, yb, { x0: 290, w: 70, wh: 92, roof: 'gable', rise: 26, sd: 4, door: [35, 'arch'] });
  bld(B, yb, { x0: 364, w: 92, wh: 98, sd: 5, door: [64, 'iron'], wins: [[20, 'bars', 0]] });
  bld(B, yb, { x0: 460, w: 44, wh: 84, roof: 'parapet', sd: 6, slits: [[18, 1, -1]] }); ash(B, 0, W, yb + 2, 7, 5); });

// 16: a long soot wall in four runs of unequal length and height, slit groups of one to four, doors of four kinds
export const sootWall = strip(176, { top: 1.0, bot: 4.0, stars: 30, smoke: [[40, 16, 6]] }, { t: 0.36 }, (B, H) => { const yb = H - 2;
  bld(B, yb, { x0: 8, w: 132, wh: 122, roof: 'parapet', sd: 1, door: [44, 'arch'], slits: [[90, 3, 1]] });
  bld(B, yb, { x0: 146, w: 92, wh: 106, roof: 'parapet', sd: 2, door: [58, 'timber', 1], slits: [[18, 2, -1]] });
  bld(B, yb, { x0: 244, w: 140, wh: 132, roof: 'parapet', sd: 3, door: [108, 'corbel'], slits: [[16, 3, -1]], wins: [[62, 'bars', 0]], chim: [[10, 26]] });
  bld(B, yb, { x0: 390, w: 116, wh: 112, roof: 'parapet', sd: 4, door: [28, 'lintel', 1], slits: [[68, 4, 2]] }); lamp(B, 140, yb - 92, { side: 1, flames: false }); ash(B, 0, W, yb + 2, 5, 9); });

// 14: two coke-oven banks of different length with different door kinds between, ovens at uneven pitch, iron plates with ember-glinting handles, one ajar
const oven = (B, cx, yb, ajar) => { const w = 34, h = 46, hw = w / 2, spring = yb - (h - hw);
  for (let y = yb - h - 4; y < yb; y++) for (let x = cx - hw - 4; x < cx + hw + 4; x++) { const dx = x + 0.5 - cx, dy = spring - y, r = Math.hypot(dx, dy); if (dy > 0 ? r > hw + 4 : Math.abs(dx) > hw + 4) continue; const inn = dy > 0 ? r <= hw : Math.abs(dx) <= hw; B.px(x, y, inn ? at(Ir, 2.0 + (dx > 4 ? 0.8 : 0) + (y > spring && (y - spring) % 11 === 0 ? 0.9 : 0)) : at(Ea, 3.2 + (dx > 0 ? 0.4 : 0))); }
  B.vline(cx, yb - h + 6, yb - 2, Ir[4]); B.rect(cx - 8, yb - 30, 5, 3, Ir[4]); B.rect(cx + 3, yb - 30, 5, 3, Ir[4]); glint(B, cx - 7, yb - 31); glint(B, cx + 5, yb - 31);
  if (ajar) B.L.push((T) => { T.rect(cx + 6, yb - h + 14, 3, h - 18, at(Cp, 0)); T.rect(cx + 6, yb - 10, 3, 3, at(Fl, 0)); }); };
export const cokeOvens = strip(200, { top: 1.0, bot: 4.1, stars: 30, smoke: [[60, 18, 5]] }, { t: 0.38 }, (B, H) => { const yb = H - 2;
  brick(B, 6, yb - 120, 236, yb, { ref: yb, seed: 71, bw: 16 }); slab(B, 2, yb - 127, 240, yb - 120, 3.0, Ea); for (const y of [yb - 112, yb - 106]) B.hline(8, 233, y, Ir[2]); for (const cx of [30, 78, 118, 170, 212]) stack(B, cx, yb - 127, 15, 11, 18 + (cx % 3) * 9, { seed: cx });
  [30, 74, 122, 166].forEach((cx, i) => oven(B, cx, yb, i === 2)); brick(B, 192, yb - 80, 236, yb, { ref: yb, seed: 5, bw: 16 }); K.door(B, 214, yb, { kind: 'timber', h: 70, w: 40 });
  bld(B, yb, { x0: 244, w: 262, wh: 104, roof: 'parapet', sd: 9, door: [34, 'corbel', 1], chim: [[150, 30], [210, 22]] }); [110, 160, 204, 244].forEach((dx, i) => oven(B, 244 + dx, yb, false)); ash(B, 0, W, yb + 2, 5, 2); });

// 19: a far Pennyless gate arch among wall runs of different heights, a bricked sally-hole under its scratched mark, doors of three kinds
const gate = (B, cx, yb) => { const hw = 31, hh = 84, spring = yb - (hh - hw);
  for (let y = yb - hh - 14; y < yb; y++) for (let x = cx - hw - 14; x < cx + hw + 14; x++) { const dx = x + 0.5 - cx, dy = spring - y, r = Math.hypot(dx, dy); const outer = dy > 0 ? r <= hw + 14 : Math.abs(dx) <= hw + 14, inn = dy > 0 ? r <= hw : Math.abs(dx) <= hw; if (!outer) continue;
    if (inn) B.px(x, y, at(Dp, 0.2 + (yb - y) / hh * 0.6)); else { const ang = Math.atan2(dy, dx), seam = dy > 0 && Math.abs(ang * 11 / Math.PI - Math.round(ang * 11 / Math.PI)) < 0.07; B.px(x, y, dy > 0 && r > hw + 13 ? St[3] : seam ? Bk[2] : at(Ea, 3.0 + (dx > 0 ? 0.5 : 0))); } } };
export const pennylessArch = strip(200, { top: 1.0, bot: 4.0, stars: 34, smoke: [[50, 18, 3]] }, { t: 0.38 }, (B, H) => { const yb = H - 2;
  bld(B, yb, { x0: 8, w: 118, wh: 116, roof: 'parapet', sd: 1, door: [34, 'timber'], slits: [[80, 2, 0]] });
  bld(B, yb, { x0: 130, w: 124, wh: 142, roof: 'parapet', sd: 2 }); gate(B, 192, yb);
  bld(B, yb, { x0: 258, w: 72, wh: 98, roof: 'gable', rise: 18, sd: 3, door: [36, 'corbel'] });
  bld(B, yb, { x0: 334, w: 104, wh: 126, roof: 'parapet', sd: 4, door: [76, 'lintel', 1] }); const sx = 346; for (let y = yb - 28; y < yb; y++) for (let x = sx; x < sx + 26; x++) { const dy = (yb - 28 + 13) - y; if (dy > 0 && Math.hypot(x + 0.5 - (sx + 13), dy) > 13) continue; B.px(x, y, at(Dp, 0.3)); } B.rect(sx + 8, yb - 54, 2, 8, Bk[4]); B.rect(sx + 14, yb - 54, 2, 8, Bk[4]); B.rect(sx + 8, yb - 50, 8, 2, Bk[4]);
  bld(B, yb, { x0: 444, w: 60, wh: 106, sd: 5, wins: [[30, 'half', 0, 66]], slits: [] }); lamp(B, 258, yb - 92, { side: -1, flames: false }); ash(B, 0, W, yb + 2, 5, 6); });

// 4: the soot tenement: three storeys whose windows sit in uneven groups (singles, pairs, a triple), a wing and a shed, chimneys at uneven spacing
export const tenementBlock = strip(256, { top: 1.0, bot: 4.0, moon: [60, 40, 8], smoke: [[60, 20, 6]] }, { t: 0.36 }, (B, H) => { const yb = H - 2, x0 = 24, x1 = 330, f1 = yb - 86, f2 = f1 - 3 - 76, f3 = f2 - 3 - 74;
  brick(B, x0, f3, x1, yb, { ref: yb, seed: 31, bw: 16 }); course(B, x0 - 2, x1 + 2, f1 - 3, 3); course(B, x0 - 2, x1 + 2, f2 - 3, 3); eave(B, x0 - 5, x1 + 5, f3 - 5, 5);
  for (const cx of [60, 82, 168, 236, 300]) stack(B, cx, f3 - 3, 14, 11, 20 + (cx % 5) * 5, { seed: cx });
  [[48, 'bars', 0], [94, 'half', 0], [144, 'bars', 0], [262, 'bars', 1], [296, 'half', 0]].forEach(([cx, k, l]) => pwin(B, cx, yb - 76, 24, 32, { kind: k, lit: l, soot: true }));
  [[44, 'half', 0], [74, 'half', 1], [124, 'bars', 0], [184, 'half', 0], [250, 'half', 0], [280, 'bars', 0], [312, 'half', 0]].forEach(([cx, k, l]) => pwin(B, cx, f1 - 3 - 70, 24, 32, { kind: k, lit: l, soot: true }));
  [[58, 'half', 0], [112, 'half', 0], [140, 'bars', 0], [196, 'half', 0], [232, 'half', 1], [292, 'bars', 0]].forEach(([cx, k, l]) => pwin(B, cx, f2 - 3 - 66, 24, 32, { kind: k, lit: l, soot: true }));
  K.door(B, 212, yb, { kind: 'corbel', h: 70, w: 40, stoop: { h: 5, d: 12 } }); lean(B, 176, 248, yb - 94, 12, yb, { posts: [177, 242] });
  const fw = yb - 165; brick(B, 330, fw, 440, yb, { ref: yb, seed: 33, bw: 16 }); eave(B, 326, 444, fw - 5, 5); course(B, 328, 442, f1 - 3, 3); pwin(B, 352, yb - 76, 24, 32, { kind: 'bars' }); pwin(B, 404, yb - 76, 24, 32, { kind: 'half' }); for (const cx of [350, 372, 404]) pwin(B, cx, f1 - 3 - 70, 24, 32, { kind: 'half', lit: cx === 404, soot: true });
  for (const cx of [344, 426]) stack(B, cx, fw - 4, 14, 11, 34, { seed: cx });
  const sh = yb - 124; brick(B, 440, sh, 498, yb, { ref: yb, seed: 35, bw: 16 }); eave(B, 436, 502, sh - 5, 5); K.door(B, 468, yb, { kind: 'timber', h: 70, w: 40 }); pwin(B, 468, sh + 8, 20, 22, { kind: 'slit' }); ash(B, 0, W, yb + 2, 6, 3); });

// 24: moonlit sheet-iron roofs over brick storeys of unequal width: gables of different pitch, windows singly, in pairs and in a triple, chimneys at different places
export const rustRoofs = strip(232, { top: 0.9, bot: 4.0, moon: [440, 46, 9], smoke: [[48, 18, 6]] }, { t: 0.34 }, (B, H) => { const yb = H - 2;
  const roofed = (x0, w, rise, kd, wins, chimDx, sd, wh, st) => { const x1 = x0 + w, xc = (x0 + x1) / 2, base = yb - wh - 3; brick(B, x0, yb - wh, x1, yb, { ref: yb, seed: 120 + sd, bw: 16 }); course(B, x0 - 3, x1 + 3, base, 3);
    for (let y = base - rise; y < base; y++) { const q = (y - (base - rise)) / rise, hw = (w / 2 + 4) * q; for (let x = Math.round(xc - hw); x < Math.round(xc + hw); x++) { const lx = (((x - x0) % 5) + 5) % 5; let t = lx === 0 ? 1 : lx === 1 ? 2.3 : lx === 2 ? 2.7 : lx === 3 ? 2 : 1.4; const run = pn(x, 8, 20 + sd, y >> 4); if (((x - x0) % 23) < 3 && run > 0.4 && y > base - rise + 10) { B.px(x, y, at(Wd, 1.6 + (lx > 1 ? 0.8 : 0))); continue; } B.px(x, y, at(Ir, t)); } B.px(Math.round(xc - hw), y, Bk[1]); B.px(Math.round(xc + hw) - 1, y, Cd[3]); }
    if (chimDx != null) stack(B, x0 + chimDx, base - Math.round(rise * 0.5), 14, 11, 40, { seed: sd }); K.door(B, x0 + kd[0], yb, { kind: kd[1], h: 70, w: 40, stoop: st ? { h: 4, d: 10 } : undefined }); for (const [dx, k, l] of wins) pwin(B, x0 + dx, yb - 76, 24, 34, { kind: k, lit: l }); };
  roofed(8, 142, 48, [30, 'lintel'], [[84, 'bars', 0], [112, 'half', 0]], 120, 0, 84, 1);
  roofed(156, 92, 36, [62, 'corbel'], [[22, 'bars', 0]], 20, 1, 96);
  roofed(254, 156, 56, [124, 'timber'], [[24, 'half', 0], [52, 'bars', 1], [80, 'bars', 0]], 40, 2, 80, 1);
  roofed(416, 88, 30, [30, 'arch'], [[70, 'half', 0]], null, 3, 90); ash(B, 0, W, yb + 2, 5, 7); });

// 18: faceted slag-glass cliffs: crystalline peaks of unequal height with a jagged skyline, each peak split into a dark left and a lit right facet at its own slope, strata bands, a door at the foot
export const glassCliffs = strip(232, { top: 0.9, bot: 4.0, moon: [130, 46, 9], smoke: [[72, 20, 5]] }, { t: 0.32 }, (B, H) => { const yb = H - 2;
  const peaks = []; let px = -10; while (px < W + 10) { peaks.push([px, 96 + Math.floor(hash(px, 1, 4) * 96), 0.75 + hash(px, 2, 4) * 0.9, 0.7 + hash(px, 3, 4) * 0.9]); px += 22 + Math.floor(hash(px, 4, 4) * 34); }
  const pk = (x) => { let best = -1, bi = 0; peaks.forEach(([xp, hp, sl, sr], i) => { const xx = (((x - xp + W / 2) % W) + W) % W - W / 2, v = hp - Math.abs(xx) * (xx < 0 ? sl : sr); if (v > best) { best = v; bi = i; } }); return [best, bi]; };
  for (let x = 0; x < W; x++) { const [hh, bi] = pk(x), [xp] = peaks[bi], xx = (((x - xp + W / 2) % W) + W) % W - W / 2, hv = hash(xp, 7, 3); for (let y = yb - hh; y < yb; y++) { const d = yb - y, band = Math.floor(d / 17 + hv * 3) % 3; let t = (xx < 0 ? 0.9 : 2.0 + (xx > 3 ? 0.4 : 0)) + hv * 0.5 + (band === 0 ? 0.5 : band === 1 ? 0 : -0.3) + (y < yb - hh + 2 ? 0.8 : 0); let c = at(Dp, t); if (xx >= 0 && band === 0 && (d % 17) < 2 && hv > 0.3) c = at(St, 2.3); B.px(x, y, c); } }
  K.door(B, 118, yb, { kind: 'corbel', h: 70, w: 40, stoop: { h: 4, d: 10 } }); ash(B, 0, W, yb + 2, 6, 3); });

export const E = [
  { k: 'par_eaves_tools', title: 'Five workshop fronts of unequal width, height and door kind under tarred eaves, tools on hook rails', paint: eavesTools },
  { k: 'par_lane_leantos', title: 'A lane of four unequal buildings, two with sheet-iron canopies on posts and bracket lamps', paint: laneLeantos },
  { k: 'par_stack_forest', title: 'A forest of banded stacks trailing smoke over six unequal workshop fronts', paint: stackForest },
  { k: 'par_soot_wall', title: 'A long soot wall in four runs of different height with grouped slits and four door kinds', paint: sootWall },
  { k: 'par_coke_ovens', title: 'Two coke-oven banks of different length, ovens at uneven pitch, one ajar, a timber door and a corbel door', paint: cokeOvens },
  { k: 'par_pennyless_arch', title: 'A far Pennyless gate arch among wall runs of different heights, a sally-hole and its mark', paint: pennylessArch },
  { k: 'par_tenement_block', title: 'A soot tenement block with windows in uneven groups, one ember pane a row, a wing and a shed', paint: tenementBlock },
  { k: 'par_rust_roofs', title: 'Moonlit corrugated-iron gables of four pitches over unequal brick storeys and four door kinds', paint: rustRoofs },
  { k: 'par_glass_cliffs', title: 'Faceted slag-glass cliffs: crystalline peaks with a jagged skyline and lit right facets', paint: glassCliffs },
];
