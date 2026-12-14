// Cinder parallax, part C (opaque layers 17..24): the shanty hill, the castle crag through smoke, the slag-glass cliffs, the far Pennyless gate arch, the mid band of workshop
// eaves with hanging tools, the lamp-lit lean-to lane, the stack bases and flue pipes, the moonlit rusting sheet-iron roofs.
import * as P from './_parallax_kit.mjs';
import { pmouth, louvres } from './_parallax_a.mjs';
const { K, W, strip, pwin, ember, glowMouth, smoke, stack, brick, door, win, eave, sawtooth, gable, lean, plate, boards, heap, ash, ground, beam, slab, course, wheel, chainV, lamp, barrel, sack, crate,
  at, hash, pn, fb, haze, smokeBand, lit, Dp, Ea, Bk, Ir, St, Cd, Sk, Wd, Mi, Wt, Cp, Fl } = P;

// 17: tin-roof shanties stepped up a rubble hill: four terraces of rubble, plank and sheet-iron shanties on each with a low door (68) and a flat iron lean roof, stove pipes, ladders between
export const shantyHill = strip(232, { top: 0.9, bot: 4.0, moon: [60, 44, 8], smoke: [[56, 18, 4]] }, { t: 0.4 }, (B, H) => { const yb = H - 2;
  const terr = [[0, 150, 0], [150, 270, 44], [270, 380, 84], [380, 450, 44], [450, 512, 0]];
  for (const [xa, xb, ty] of terr) for (let x = xa; x < xb; x++) { const sl = Math.round(10 * Math.abs(Math.sin(x / 9)) * 0), top = yb - ty; for (let y = top; y < yb; y++) { const cell = hash(Math.floor(x / 6), Math.floor(y / 4), 4), d = y - top; B.px(x, y, d < 2 ? (x % 6 < 3 ? St[3] : Bk[4]) : cell > 0.92 ? at(Bk, 4) : at(Ea, 1.3 + Math.floor(cell * 3) * 0.6 + (d < 8 ? 0.6 : 0))); } }
  const shanty = (x0, w, ty, kd, sd) => { const yy = yb - ty, wh = 76; if (kd === 'plank') boards(B, x0, yy - wh, x0 + w, yy, { seed: sd }); else plate(B, x0, yy - wh, x0 + w, yy, { seed: sd });
    for (let x = x0 - 3; x < x0 + w + 3; x++) { for (let j = 0; j < 5; j++) B.px(x, yy - wh - 5 + j, j === 0 ? St[3] : j === 4 ? Dp[0] : at(Ir, 1.8 + (x > x0 + w ? 0.8 : 0))); }
    K.door(B, x0 + (sd % 2 ? w - 30 : 30), yy, { kind: kd === 'plank' ? 'timber' : 'iron', h: 68, w: 38, j: 6 }); stack(B, x0 + (sd % 2 ? 14 : w - 14), yy - wh - 4, 9, 7, 26, { seed: sd }); if (w > 80) pwin(B, x0 + (sd % 2 ? 36 : w - 36), yy - 62, 20, 26, { kind: 'slit', lit: sd === 3, dim: 0.5 }); };
  shanty(10, 98, 0, 'plate', 1); shanty(160, 100, 44, 'plank', 2); shanty(284, 86, 84, 'plate', 3); shanty(392, 52, 44, 'plank', 4); shanty(458, 46, 0, 'plate', 5);
  for (const [lx, ty] of [[118, 22], [372, 64], [440, 22]]) { for (const rx of [lx, lx + 11]) B.vline(rx, yb - ty - 46, yb - 2, at(Wd, 1.8)); for (let y = yb - ty - 42; y < yb - 4; y += 9) B.hline(lx, lx + 11, y, at(Wd, 2.2)); } ash(B, 0, W, yb + 2, 4, 5); });

// 18: a far crag of the castle through smoke: a dark rock crag with a curtain wall, round and square towers and a gatehouse, two dim embers, banks of smoke across its flank
export const castleCrag = strip(208, { top: 0.8, bot: 3.8, moon: [430, 44, 9], stars: 40, smoke: [[96, 20, 2]] }, { t: 0.0, rim: false }, (B, H, T) => { const yb = H;
  const prof = (x) => { const q = Math.max(0, 1 - Math.abs(x - 256) / 230); return Math.round(40 + 82 * Math.pow(q, 0.8) + 10 * pn(x, 32, 3) + 5 * pn(x, 8, 5)); };
  for (let x = 0; x < W; x++) { const hh = prof(x); for (let y = yb - hh; y < yb; y++) B.px(x, y, at(Dp, 1.2 + (y > yb - hh + 6 ? 0.6 : 0) + (hash(x >> 3, y >> 3, 2) > 0.8 ? 0.8 : 0))); }
  const cw = (x0, x1, ytop) => { for (let y = ytop; y < yb - 30; y++) for (let x = x0; x < x1; x++) B.px(x, y, at(Dp, 2.4 + ((yb - y) % 9 === 0 ? -0.6 : 0))); for (let x = x0; x < x1; x += 8) B.rect(x, ytop - 5, 5, 5, Dp[2]); };
  cw(150, 366, yb - 118); const tw = (cx, w, top, round) => { for (let y = top; y < yb - 30; y++) for (let x = cx - w / 2; x < cx + w / 2; x++) B.px(x, y, at(Dp, 2.6 + ((x - cx) / (w / 2) > 0.3 ? 0.5 : 0))); for (let x = cx - w / 2 - 2; x < cx + w / 2 + 2; x += 7) B.rect(x, top - 6, 5, 6, Dp[2]); if (round) { for (let k = 0; k < 10; k++) B.hline(cx - w / 2 - 2 + k, cx + w / 2 + 1 - k, top - 12 - k, at(Dp, 2.2)); } };
  tw(168, 22, yb - 156, true); tw(256, 30, yb - 176, false); tw(340, 24, yb - 150, true); tw(210, 18, yb - 136, false); for (let y = yb - 100; y < yb - 30; y++) for (let x = 242; x < 270; x++) { const dy = (yb - 100 + 14) - y; if (dy > 0 && Math.hypot(x + 0.5 - 256, dy) > 14) continue; B.px(x, y, Dp[0]); }
  P.fog(B, 0.55, Cd[2]); smokeBand(B, yb - 30, 40, { seed: 8, base: 1.1, R: Cd, alpha: true }); smokeBand(B, yb - 6, 26, { seed: 11, base: 0.5, R: Cd, alpha: true });
  K.rim(B, 0, 0, W, H); B.L.push((T) => { for (const [x, y] of [[256, yb - 160], [168, yb - 140]]) { T.rect(x - 1, y, 2, 4, at(Wd, 1.7)); } }); });

// 19: cooled slag-glass cliffs: stepped cliffs of fused slag in violet-black with vertical flow runs, glassy sheen streaks on their right faces, a cold moon rim, a dark ravine
export const glassCliffs = strip(232, { top: 0.9, bot: 4.0, moon: [130, 46, 9], smoke: [[72, 20, 5]] }, { t: 0.32 }, (B, H) => { const yb = H - 2;
  const prof = (x) => { const q = x / W; return Math.round(96 + 60 * Math.pow(Math.max(0, Math.sin(q * Math.PI * 2 + 0.7)), 1.4) + 40 * Math.max(0, Math.sin(q * Math.PI * 4 + 2)) * 0.6); };
  let x = 0; while (x < W) { const cw = 12 + Math.floor(hash(x, 1, 3) * 14), hh = Math.round(prof(x) / 12) * 12 + Math.round((hash(x, 2, 3) - 0.5) * 8), xe = Math.min(W, x + cw);
    for (let xx = x; xx < xe; xx++) { const q = (xx - x) / cw, face = q > 0.7 ? 1.1 : q < 0.25 ? -0.8 : 0.1; for (let y = yb - hh; y < yb; y++) { const run = pn(xx, 4, 7 + x, y >> 4); let t = 1.4 + face + (run > 0.66 ? 0.6 : 0) + (y < yb - hh + 3 ? 1.1 : 0), c = at(Dp, t);
        if (q > 0.7 && hash(x, y >> 4, 9) > 0.55 && (y % 16) < 6) c = at(St, 2.2 + (q > 0.85 ? 0.8 : 0)); B.px(xx, y, c); } } x = xe; }
  K.door(B, 118, yb, { kind: 'iron', h: 70, w: 40, stoop: { h: 4, d: 10 } }); brick(B, 90, yb - 90, 146, yb - 70, { ref: yb, seed: 4 }); ash(B, 0, W, yb + 2, 6, 3); });

// 20: a far Pennyless gate arch in a long wall: a clinker wall with a round-headed gate (62 wide, 84 to the crown) of voussoirs, a low sally-hole and its scratched mark, buttresses, a lamp
export const pennylessArch = strip(200, { top: 1.0, bot: 4.0, stars: 34, smoke: [[50, 18, 3]] }, { t: 0.38 }, (B, H) => { const yb = H - 2;
  brick(B, 0, yb - 130, W, yb, { ref: yb, seed: 91, bw: 16 }); for (let x = 0; x < W; x++) { B.px(x, yb - 134, St[3]); for (let j = 0; j < 4; j++) B.px(x, yb - 133 + j, at(Ea, 3.3 + (x % 6 === 0 ? -1 : 0))); }
  for (const bx of [40, 120, 330, 410, 490]) { brick(B, bx - 7, yb - 132, bx + 7, yb, { ref: yb, seed: bx, bw: 14, base: 2.3 }); slab(B, bx - 9, yb - 136, bx + 9, yb - 132, 2.8, Ea); }
  const cx = 226, hw = 31, hh = 84, spring = yb - (hh - hw);
  for (let y = yb - hh - 14; y < yb; y++) for (let x = cx - hw - 14; x < cx + hw + 14; x++) { const dx = x + 0.5 - cx, dy = spring - y, r = Math.hypot(dx, dy); const outer = dy > 0 ? r <= hw + 14 : Math.abs(dx) <= hw + 14, inn = dy > 0 ? r <= hw : Math.abs(dx) <= hw; if (!outer) continue;
    if (inn) B.px(x, y, at(Dp, 0.2 + (yb - y) / hh * 0.6)); else { const ang = Math.atan2(dy, dx), seam = dy > 0 && Math.abs(ang * 11 / Math.PI - Math.round(ang * 11 / Math.PI)) < 0.07; B.px(x, y, dy > 0 && r > hw + 13 ? St[3] : seam ? Bk[2] : at(Ea, 3.0 + (dx > 0 ? 0.5 : 0) + (hash(Math.round(ang * 11 / Math.PI), 2, 3) > 0.7 ? 0.5 : 0))); } }
  const sx = 320; for (let y = yb - 28; y < yb; y++) for (let x = sx; x < sx + 26; x++) { const dy = (yb - 28 + 13) - y; if (dy > 0 && Math.hypot(x + 0.5 - (sx + 13), dy) > 13) continue; B.px(x, y, at(Dp, 0.3)); } B.rect(sx + 8, yb - 56, 2, 8, Bk[4]); B.rect(sx + 14, yb - 56, 2, 8, Bk[4]); B.rect(sx + 8, yb - 52, 8, 2, Bk[4]);
  K.door(B, 90, yb, { kind: 'timber', h: 70, w: 40 }); K.door(B, 440, yb, { kind: 'iron', h: 70, w: 40, stoop: { h: 4, d: 10 } }); lamp(B, 262, 98, { side: 1, flames: false }); lamp(B, 190, 98, { side: -1, flames: false }); ash(B, 0, W, yb + 2, 5, 6); });

// 21: a mid band of workshop eaves with hanging tools: four shopfronts under deep tarred eaves on rafter ends, each with a hook-rail under the eave (bottom at 96) hung with a shovel, a bucket, a coil of chain, a rake; a dark fringe
export const eavesTools = strip(176, { top: 1.0, bot: 4.0, smoke: [[40, 14, 8]] }, { t: 0.34 }, (B, H) => { const yb = H - 2;
  [[2, 118, 'lintel', 0], [128, 92, 'iron', 1], [228, 150, 'timber', 2], [386, 120, 'arch', 3]].forEach(([x0, w, kd, i]) => { const wh = 100, x1 = x0 + w; brick(B, x0, yb - wh, x1, yb, { ref: yb, seed: 100 + i, bw: 16 }); eave(B, x0 - 8, x1 + 8, yb - wh - 7, 7); for (let x = x0 - 4; x < x1; x += 12) B.rect(x, yb - wh, 5, 4, Bk[2]);
    B.hline(x0 + 4, x1 - 4, yb - 96, Ir[2]); const dx = i % 2 ? x0 + w - 30 : x0 + 30; K.door(B, dx, yb, { kind: kd, h: 70, w: 40 });
    const tx = i % 2 ? x0 + 14 : x0 + 70; const tools = [['shovel', 0], ['bucket', 14], ['chain', 28], ['rake', 42]]; tools.forEach(([t, o], k) => { const hx = tx + o + (k > 1 ? 4 : 0); if (hx > x1 - 8 || (i % 2 ? hx > dx - 28 && hx < dx + 28 : hx > dx - 28 && hx < dx + 28)) return; B.vline(hx, yb - 96, yb - 93, Ir[3]);
      if (t === 'shovel') { B.vline(hx, yb - 93, yb - 70, at(Wd, 1.6)); B.rect(hx - 3, yb - 70, 7, 10, Ir[2]); } else if (t === 'bucket') { B.rect(hx - 5, yb - 93, 11, 12, Ir[2]); B.hline(hx - 5, hx + 5, yb - 93, Ir[3]); } else if (t === 'chain') chainV(B, hx, yb - 93, yb - 72); else { B.vline(hx, yb - 93, yb - 66, at(Wd, 1.6)); B.rect(hx - 5, yb - 66, 11, 2, Ir[2]); for (let q = -4; q <= 4; q += 2) B.vline(hx + q, yb - 64, yb - 60, Ir[1]); } });
    if (w > 100) pwin(B, i % 2 ? x0 + 30 : x0 + w - 30, yb - 78, 24, 34, { kind: 'half', lit: i === 2, soot: true }); });
  ash(B, 0, W, yb + 2, 5, 4); });

// 22: a lamp-lit lane of sheet-iron lean-tos: a soot wall with four lean-to canopies (lowest edge 92) on posts, caged lamps on brackets, barrels and sacks at the foot, doors of three kinds
export const laneLeantos = strip(184, { top: 1.0, bot: 4.0, stars: 28 }, { t: 0.3 }, (B, H) => { const yb = H - 2;
  brick(B, 0, yb - 136, W, yb, { ref: yb, seed: 111, bw: 16 }); eave(B, -4, W + 4, yb - 142, 6);
  [[10, 112, 'iron', 0], [150, 84, 'timber', 1], [262, 130, 'lintel', 2], [420, 90, 'arch', 3]].forEach(([x0, w, kd, i]) => { lean(B, x0, x0 + w, yb - 92, 14, yb, { posts: [x0 + 2, x0 + w - 7], seed: i }); const dx = i % 2 ? x0 + w - 28 : x0 + 28; K.door(B, dx, yb, { kind: kd, h: 70, w: 40 }); lamp(B, x0 + (i % 2 ? 52 : w - 54), 100, { side: i % 2 ? 1 : -1, flames: false });
    const bx = i % 2 ? x0 + 14 : x0 + w - 24; if (i !== 1) { barrel(B, bx, yb, 34, 22); if (w > 100) sack(B, bx + (i % 2 ? 22 : -22), yb, 20, 22, Bk); } });
  B.L.push((T) => { for (const [x, y] of [[0, 0]]) {} }); for (const px of [128, 380]) { for (let y = yb - 132; y < yb - 100; y++) B.rect(px, y, 6, 1, at(Ir, 1.8)); }
  for (const x of [60, 220, 340, 470]) pwin(B, x, yb - 128 + 0, 20, 16, { kind: 'slit', lit: x === 340, dim: 0.6 }); ash(B, 0, W, yb + 2, 5, 3); });

// 23: stack bases and flue pipes: a mid band of squat banded stack bases (a door 70 in two of them) joined by horizontal flue runs on iron collars and brick piers, a T-junction, a hooded vent
export const stackBases = strip(200, { top: 1.0, bot: 4.0, smoke: [[40, 16, 5]] }, { t: 0.32 }, (B, H) => { const yb = H - 2;
  const baseAt = (cx, w, h, sd, dr) => { for (let y = yb - h; y < yb; y++) for (let x = cx - w / 2; x < cx + w / 2; x++) { const u = (x - cx) / (w / 2); B.px(x, y, at(Ea, (u < -0.5 ? 1.0 : u < 0.3 ? 1.7 : 2.4) + (hash(Math.floor((x - cx + 50) / 12), Math.floor((yb - y) / 7), sd) > 0.9 ? 0.5 : 0)) - 0); if ((yb - y) % 7 === 0) B.px(x, y, Bk[2]); }
    for (let hy = yb - 24; hy > yb - h + 6; hy -= 26) for (let x = cx - w / 2 - 1; x < cx + w / 2 + 1; x++) { B.px(x, hy, Ir[3]); B.px(x, hy + 1, Ir[2]); B.px(x, hy + 2, Ir[1]); } for (let j = 0; j < 8; j++) for (let x = cx - w / 2 - 3; x < cx + w / 2 + 3; x++) B.px(x, yb - h + j, j === 0 ? St[3] : at(Ea, 2.4 + (x > cx + w / 2 - 3 ? 0.8 : 0)));
    if (dr) K.door(B, cx, yb, { kind: dr, h: 70, w: 40 }); };
  baseAt(60, 100, 120, 1, 'iron'); baseAt(214, 70, 104, 2); baseAt(330, 110, 126, 3, 'arch'); baseAt(460, 66, 100, 4);
  for (const [xa, xb, y] of [[110, 180, yb - 92], [250, 296, yb - 80], [384, 426, yb - 86]]) { for (let yy = y; yy < y + 10; yy++) for (let x = xa; x < xb; x++) B.px(x, yy, at(Ir, yy < y + 2 ? 3 : yy > y + 7 ? 1 : 2.1 + (x > xb - 6 ? 0.6 : 0))); for (let x = xa + 8; x < xb - 4; x += 20) { B.rect(x, y - 2, 5, 14, Ir[3]); B.rect(x + 1, y - 2, 2, 14, Ir[1]); } B.hline(xa, xb - 1, y, St[3]); }
  for (const lx of [135, 160, 270]) { beam(B, lx, yb - 82, lx + 6, yb, { seed: lx, R: Ir }); } for (let y = yb - 150; y < yb - 92; y++) B.rect(144, y, 8, 1, at(Ir, 1.8 + (y > yb - 100 ? 0 : 0))); B.rect(140, yb - 152, 16, 4, Ir[3]); ash(B, 0, W, yb + 2, 5, 4); });

// 24: moonlit sheet-iron roofs with rust runs: a row of gable roofs of corrugated iron, each a flat triangle with an eave and rust streaks, sooty chimneys, a brick storey and a door under each
export const rustRoofs = strip(232, { top: 0.9, bot: 4.0, moon: [440, 46, 9], smoke: [[48, 18, 6]] }, { t: 0.34 }, (B, H) => { const yb = H - 2;
  [[0, 150, 'lintel', 50, 0], [154, 110, 'iron', 38, 1], [268, 160, 'timber', 54, 2], [432, 76, 'arch', 30, 3]].forEach(([x0, w, kd, rise, i]) => { const wh = 84, x1 = x0 + w, xc = (x0 + x1) / 2; brick(B, x0, yb - wh, x1, yb, { ref: yb, seed: 120 + i, bw: 16 }); course(B, x0 - 3, x1 + 3, yb - wh - 3, 3);
    for (let y = yb - wh - 3 - rise; y < yb - wh - 3; y++) { const q = (y - (yb - wh - 3 - rise)) / rise, hw = (w / 2 + 4) * q; for (let x = Math.round(xc - hw); x < Math.round(xc + hw); x++) { const lx = (x - x0) % 5; let t = lx === 0 ? 1 : lx === 1 ? 2.3 : lx === 2 ? 2.7 : lx === 3 ? 2 : 1.4; const run = pn(x, 8, 20 + i, y >> 4); if (((x - x0) % 23) < 3 && run > 0.4 && y > yb - wh - 3 - rise + 10) { B.px(x, y, at(Wd, 1.6 + (lx > 1 ? 0.8 : 0))); continue; } B.px(x, y, at(Ir, t - (q < 0.1 ? 0 : 0))); } }
    for (let y = yb - wh - 3 - rise; y < yb - wh - 3; y++) { const q = (y - (yb - wh - 3 - rise)) / rise, hw = (w / 2 + 4) * q; B.px(Math.round(xc - hw), y, Bk[1]); B.px(Math.round(xc + hw) - 1, y, Cd[3]); }
    if (i !== 3) stack(B, x1 - 22, yb - wh - 3 - Math.round(rise * 0.55), 14, 11, 40, { seed: i }); const dx = i % 2 ? x0 + w - 28 : x0 + 28; K.door(B, dx, yb, { kind: kd, h: 70, w: 40 }); if (w > 90) pwin(B, i % 2 ? x0 + 30 : x1 - 32, yb - 76, 24, 34, { kind: 'bars', lit: i === 2 }); });
  ash(B, 0, W, yb + 2, 5, 7); });

export const C = [
  { k: 'par_shanty_hill', title: 'Tin-roof shanties stepped up a rubble hill: plank and sheet-iron fronts, low doors, ladders', paint: shantyHill },
  { k: 'par_castle_crag', title: 'A far crag of the castle through smoke: curtain wall, towers, two dim embers', paint: castleCrag },
  { k: 'par_glass_cliffs', title: 'Cooled slag-glass cliffs in violet-black with sheen streaks and a door at the foot', paint: glassCliffs },
  { k: 'par_pennyless_arch', title: 'A far Pennyless gate arch in a long clinker wall, a sally-hole and its scratched mark', paint: pennylessArch },
  { k: 'par_eaves_tools', title: 'Workshop fronts under deep tarred eaves, tools hung on a hook rail', paint: eavesTools },
  { k: 'par_lane_leantos', title: 'A lamp-lit lane of sheet-iron lean-tos on posts, barrels and sacks at the foot', paint: laneLeantos },
  { k: 'par_stack_bases', title: 'Hooped stack bases with doors, joined by flue runs on collars and brick piers', paint: stackBases },
  { k: 'par_rust_roofs', title: 'Moonlit corrugated-iron gable roofs with rust runs over brick storeys', paint: rustRoofs },
];
