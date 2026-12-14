// Cinder bgobj, part A (1..10): the smelter hall, the smithy front, the founder's shed, the coal shed, the coal merchant's yard, the bellows-house, the great stack, the twin stacks,
// the kiln house, the brickworks. Flat side-on facades at Straker's scale: doorway 72 x 42 inside the jambs (frames only; leaves come from tools/art/door.mjs), ground storey 92,
// upper storey 84, window 26 x 34, hoods / signs / lamps with their bottom at 90 or more. ONE clinker-brick family per wall; at most one lit window per facade.
import * as K from './_bgobj_kit.mjs';
const { mk, brick, door, win, mouth, stack, eave, course, levels, rim, beam, slab, boards, plate, lean, heap, ash, barrel, crate, sack, trough, chainV, lamp, sign, wheel, ladder, frame, sawtooth, gable,
  at, hash, lit, Dp, Ea, Bk, Ir, St, Cd, Wd, Fl, Cp, Hl, Mi, Wt } = K;

// a brick body of n storeys (ground 92, upper 84, 4 px string courses) with an eave; returns the floor lines and the top
export function body(T, x0, x1, yb, n, o = {}) { const L = levels(yb, n), sd = o.seed ?? 3; L.forEach(({ y0, y1 }, i) => { brick(T, x0, y0, x1, y1, { ref: y1, seed: sd + i, bw: 16, fam: o.fam }); if (i < n - 1) course(T, x0 - 2, x1 + 2, y0 - 4, 4); });
  const top = L[n - 1].y0; if (o.eave !== false) eave(T, x0 - 6, x1 + 6, top - 5, 5); rim(T, x0 - 6, top - 5, x1 + 6, yb); return { L, top }; }
// a louvred vent row: panels of slats between brick piers
export function louvres(T, x0, x1, y0, h = 9, pier = 24) { for (let x = x0; x < x1; x += pier + 5) { const xe = Math.min(x + pier, x1); for (let y = y0; y < y0 + h; y++) for (let xx = x; xx < xe; xx++) T.px(xx, y, (y - y0) % 3 === 2 ? Bk[3] : Dp[0]); T.hline(x, xe - 1, y0 - 1, Bk[2]); T.hline(x, xe - 1, y0 + h, Bk[1]); } }
// a flat brick buttress pier with a cast-iron tie plate
export function pier(T, cx, y0, yb, w = 14) { brick(T, cx - w / 2, y0, cx + w / 2, yb, { ref: yb, seed: cx, bw: 14, base: 2.3, hi: 4 }); slab(T, cx - w / 2 - 2, y0 - 4, cx + w / 2 + 2, y0, 3, Ea); T.rect(cx - 3, y0 + 22, 6, 6, Ir[2]); T.hline(cx - 3, cx + 2, y0 + 22, Ir[3]); }

// 1: the smelter hall front: one tall storey (116 to the eave) with a louvred clerestory row, four arched furnace mouths of unequal width on stone aprons (one dim and flagged), buttress piers, a side door 72 x 42 and the great stack behind
export const smelterHall = () => mk(420, 372, (T, W, H) => { const yb = H - 2, x0 = 12, x1 = 404, hh = 118;
  stack(T, 78, yb - 96, 36, 24, 250, { seed: 3, hp: 28 }); brick(T, x0, yb - hh, x1, yb, { ref: yb, seed: 4, bw: 16 }); eave(T, x0 - 6, x1 + 6, yb - hh - 6, 6); louvres(T, x0 + 8, x1 - 8, yb - hh + 6, 10, 26);
  for (const px of [28, 108, 190, 272, 338]) pier(T, px, yb - hh + 20, yb, 14); [[68, 44, 48, false], [149, 40, 44, true], [231, 48, 50, false], [305, 36, 42, false]].forEach(([cx, w, h, lt], i) => mouth(T, cx, yb, w, h, { lit: lt, seed: i + 2 }));
  door(T, 376, yb, { kind: 'corbel', stoop: { h: 4, d: 10 } }); rim(T, x0, yb - hh, x1, yb); });

// 2: the smithy front: an open forge bay (a timber lintel at 100, the hood's lowest edge at 88 over a 32 high hearth bed), an anvil face at 34 on a stump, a quench tub, a lit ember pane and a door 72 x 42
export const smithyFront = () => mk(300, 232, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = 262; const g = body(T, x0, x1, yb, 1, { seed: 6 }); gable(T, x0 + 18, x1 - 18, g.top - 5, 30, { seed: 7 });
  const bx0 = 34, bx1 = 128; for (let y = yb - 92; y < yb; y++) for (let x = bx0; x < bx1; x++) T.px(x, y, at(Dp, 0.2 + (yb - y) / 92 * 0.3)); beam(T, bx0 - 8, yb - 102, bx1 + 8, yb - 92, { seed: 5, b: 2 }); beam(T, bx0 - 8, yb - 92, bx0, yb, { seed: 6, b: 2 }); beam(T, bx1, yb - 92, bx1 + 8, yb, { seed: 7, b: 2 });
  // hearth bed 32, hood lowest edge 88 with its flue
  slab(T, 82, yb - 32, 124, yb, 2.2, Ea); for (let x = 82; x < 124; x++) T.px(x, yb - 32, St[3]); T.rect(90, yb - 30, 26, 4, Dp[0]); T.rect(98, yb - 36, 4, 4, Fl[0]); T.flames.push([100, yb - 36]);
  T.poly([[78, yb - 88], [128, yb - 88], [116, yb - 98], [90, yb - 98]], at(Ir, 2)); T.rect(100, yb - 130, 10, 32, at(Ir, 1.8)); T.hline(78, 127, yb - 88, Ir[3]); T.rect(96, yb - 87, 2, 1, Fl[0]); T.px(96+1, yb - 87+1, Wd[3]); T.rect(112, yb - 87, 2, 1, Fl[0]); T.px(112+1, yb - 87+1, Wd[3]); T.rect(56, yb - 35, 2, 1, Fl[0]); T.px(56+1, yb - 35+1, Wd[3]);
  slab(T, 46, yb - 34, 66, yb - 30, 3, Ir); T.rect(52, yb - 30, 8, 8, at(Ir, 2)); T.rect(50, yb - 22, 12, 22, at(Bk, 2.2)); T.rect(66, yb - 38, 8, 4, Ir[3]); barrel(T, 140, yb, 26, 24);
  door(T, 202, yb, { kind: 'lintel', stoop: { h: 5, d: 12 } }); win(T, 160, yb - 76, 26, 34, { kind: 'lit' }); stack(T, 232, g.top - 3, 18, 14, 50, { seed: 9 }); });

// 3: the founder's shed: an open-sided casting shed on four charred posts under a flat tarred roof, a hoist beam run out on the right with its chain and a crucible hung at 92, clay crucibles on iron stands, a furnace mouth glowing at the back
export const foundersShed = () => mk(360, 260, (T, W, H) => { const yb = H - 2, x0 = 20, x1 = 310;
  brick(T, x0 + 8, yb - 112, x1 - 8, yb, { ref: yb, seed: 8, bw: 16, base: 1.2 }); mouth(T, 165, yb, 44, 50, { lit: true, seed: 5 }); for (let x = x0 + 8; x < x1 - 8; x++) for (let y = yb - 112; y < yb; y++) if (T.a(x, y) && (x < 60 || x > 262)) T.px(x, y, lit(T.get(x, y), -1));
  slab(T, x0, yb - 4, x1, yb, 1.8, Ir, { flat: true }); for (let x = x0 + 4; x < x1; x += 10) T.rect(x, yb - 3, 5, 2, Dp[0]);
  for (const px of [x0, 106, 218, x1 - 10]) { beam(T, px, yb - 124, px + 10, yb, { seed: px, b: 1.8 }); for (let i = 0; i < 12; i++) { T.rect(px + 10 + i, yb - 124 + i, 1, 1, Bk[2]); T.rect(px - 1 - i, yb - 124 + i, 1, 1, Bk[2]); } }
  beam(T, x0 - 8, yb - 136, x1 + 8, yb - 124, { seed: 11, b: 1.8 }); eave(T, x0 - 12, x1 + 12, yb - 143, 7); beam(T, x1 - 4, yb - 150, x1 + 40, yb - 144, { seed: 3, b: 2 }); T.rect(x1 + 30, yb - 144, 4, 6, Ir[2]); chainV(T, x1 + 32, yb - 138, yb - 108); slab(T, x1 + 22, yb - 108, x1 + 42, yb - 92, 1.8, Ir); T.hline(x1 + 24, x1 + 40, yb - 108, Ir[4]);
  [[60, 1], [130, 0], [208, 1], [262, 0]].forEach(([cx, tall]) => { const h = tall ? 20 : 15; slab(T, cx - 10, yb - 18, cx + 10, yb - 14, 2.6, Ir); beam(T, cx - 9, yb - 14, cx - 6, yb - 4, { seed: cx, R: Ir }); beam(T, cx + 6, yb - 14, cx + 9, yb - 4, { seed: cx + 1, R: Ir });
    for (let y = yb - 18 - h; y < yb - 18; y++) { const q = (y - (yb - 18 - h)) / h, hw = 5 + q * 2.5; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) T.px(x, y, at(Hl, 2.2 + ((x - cx) / hw > 0.3 ? 0.9 : -0.3))); } T.hline(cx - 6, cx + 6, yb - 18 - h, Hl[4]); });
  rim(T, x0 - 12, yb - 143, x1 + 40, yb); });

// 4: the coal shed: a long tarred-board front with a cart door (64 wide x 72), a side door 72 x 42, a chute hatch with its lid propped, a coal heap spilling at the end, a flat tarred eave
export const coalShed = () => mk(400, 200, (T, W, H) => { const yb = H - 2, x0 = 10, x1 = 318;
  boards(T, x0, yb - 98, x1, yb, { seed: 5 }); for (const bx of [x0, 112, 222, x1 - 8]) { beam(T, bx, yb - 98, bx + 8, yb, { seed: bx, b: 1.8 }); } eave(T, x0 - 6, x1 + 6, yb - 106, 8); for (let x = x0; x < x1; x += 14) T.rect(x, yb - 100, 6, 2, Bk[3]);
  door(T, 70, yb, { kind: 'timber', w: 64, h: 72, stoop: { h: 4, d: 12 } }); door(T, 248, yb, { kind: 'arch' }); const hx = 150; for (let y = yb - 76; y < yb - 46; y++) for (let x = hx; x < hx + 38; x++) T.px(x, y, at(Dp, 0.4)); beam(T, hx - 3, yb - 80, hx + 41, yb - 76, { seed: 3, b: 2 }); beam(T, hx - 3, yb - 76, hx, yb - 44, { seed: 4, b: 2 }); beam(T, hx + 38, yb - 76, hx + 41, yb - 44, { seed: 5, b: 2 });
  boards(T, hx + 4, yb - 100, hx + 34, yb - 84, { seed: 9 }); for (let i = 0; i < 12; i++) { T.rect(hx + 8 + i * 2, yb - 46 + (i >> 1), 2, 6, at(Ea, 1.4)); }
  heap(T, 350, yb, 100, 46, { kind: 'coal', seed: 3 }); rim(T, x0 - 6, yb - 106, x1 + 6, yb); });

// 5: the coal merchant's yard front: a brick wall with a gate arch (72 x 44) beside a lean-to over the bins (its lowest edge at 92), a weigh post with its beam and hook, black sacks, an iron flame sign on a bracket at 94
export const coalMerchant = () => mk(340, 220, (T, W, H) => { const yb = H - 2, x0 = 10, x1 = 190;
  const g = body(T, x0, x1, yb, 1, { seed: 12, eave: false }); brick(T, x0, yb - 136, x1, g.top - 4, { ref: yb, seed: 13, bw: 16 }); course(T, x0 - 2, x1 + 2, g.top - 4, 4); slab(T, x0 - 4, yb - 142, x1 + 4, yb - 136, 3.2, Ea); door(T, 74, yb, { kind: 'arch', w: 44, h: 72, stoop: { h: 4, d: 12 } }); win(T, 148, yb - 76, 26, 34, { kind: 'half' }); sign(T, 110, yb - 94, { side: 1, mark: 'flame', w: 28, h: 20 });
  lean(T, 190, 300, yb - 92, 14, yb, { posts: [192, 292] }); T.rect(196, yb - 80, 96, 80, Dp[0]); for (const [bx, bw] of [[198, 44], [250, 42]]) { heap(T, bx + bw / 2, yb, bw, 34, { kind: 'coal', seed: bx }); beam(T, bx - 2, yb - 40, bx + 2, yb, { seed: bx, b: 2 }); }
  sack(T, 232, yb, 22, 24, Bk); sack(T, 218, yb, 22, 24, Bk); sack(T, 225, yb - 22, 20, 22, Bk);
  beam(T, 312, yb - 126, 318, yb, { seed: 5 }); beam(T, 296, yb - 126, 332, yb - 120, { seed: 6, b: 2 }); T.rect(300, yb - 120, 2, 6, Ir[2]); chainV(T, 328, yb - 120, yb - 100); T.rect(322, yb - 100, 14, 3, Ir[3]); T.rect(324, yb - 97, 10, 5, Ir[2]); rim(T, x0 - 4, yb - 142, 334, yb); });

// 6: the bellows-house: a brick front with a deep arched bay holding the big flat bellows board (leather folds, iron straps), a long lever beam on a post running out over the roof to a hung weight, a door 72 x 42 and a lit pane
export const bellowsHouse = () => mk(340, 260, (T, W, H) => { const yb = H - 2, x0 = 14, x1 = 290; const g = body(T, x0, x1, yb, 1, { seed: 14 });
  const bx = 36, bw = 104, by = yb - 84; for (let y = by - 10; y < yb; y++) for (let x = bx - 8; x < bx + bw + 8; x++) T.px(x, y, at(Dp, 0.3));
  for (let y = by; y < by + 62; y++) for (let x = bx; x < bx + bw; x++) { const ry = (y - by) % 9, r = (x - bx) / bw; T.px(x, y, ry === 0 ? Dp[0] : at(Bk, 1.5 + (ry < 3 ? 0.9 : ry > 6 ? -0.4 : 0.2) + (r > 0.85 ? 0.7 : 0))); }
  slab(T, bx - 4, by - 10, bx + bw + 4, by, 2.4, Wd); slab(T, bx - 4, by + 62, bx + bw + 4, by + 67, 2.2, Wd); for (const sx of [bx + 10, bx + bw / 2 - 2, bx + bw - 14]) { T.rect(sx, by, 4, 62, Ir[2]); T.vline(sx + 3, by, by + 61, Ir[3]); } T.rect(bx + bw + 4, by + 24, 22, 6, Ir[2]); T.rect(bx + bw + 24, by + 22, 5, 10, Ir[3]);
  const ly = g.top - 28; beam(T, x0 - 6, ly, x1 + 44, ly + 7, { seed: 8, b: 1.9 }); beam(T, 94, ly + 7, 102, g.top - 5, { seed: 9, b: 1.9 }); for (let i = 0; i < 14; i++) { T.rect(102 + i, ly + 7 + i, 1, 1, Bk[2]); T.rect(93 - i, ly + 7 + i, 1, 1, Bk[2]); }
  chainV(T, x1 + 34, ly + 7, yb - 100 + 0 + 8); slab(T, x1 + 22, yb - 92 - 18, x1 + 46, yb - 92, 2.0, Ir); T.hline(x1 + 24, x1 + 44, yb - 110, Ir[4]); T.rect(x1 + 33, yb - 99, 2, 7, Ir[1]);
  door(T, 214, yb, { kind: 'corbel', stoop: { h: 4, d: 12 } }); win(T, 262, yb - 76, 20, 34, { kind: 'lit' }); stack(T, 256, g.top - 3, 20, 15, 50, { seed: 2 }); rim(T, x0 - 6, ly, x1 + 46, yb); });

// 7: the great stack: a tapered banded smelter stack (foot 34 to crown 22, iron hoops every 28, a corbelled cap) on a brick base 92 tall with a door 72 x 42 and a flue pipe leaving its foot
export const greatStack = () => mk(180, 372, (T, W, H) => { const yb = H - 2, cx = 90, bh = 96;
  stack(T, cx, yb - bh + 2, 36, 22, 264, { seed: 4, hp: 28 }); brick(T, cx - 38, yb - bh, cx + 38, yb, { ref: yb, seed: 9, bw: 14, base: 2 }); slab(T, cx - 42, yb - bh - 6, cx + 42, yb - bh, 3.0, Ea); for (let j = 0; j < 3; j++) for (let x = cx - 40; x < cx + 40; x++) T.px(x, yb - 30 + j, at(Ir, j === 0 ? 3 : j === 1 ? 2.2 : 1.2));
  door(T, cx, yb, { kind: 'arch', stoop: { h: 5, d: 12 } }); // flue pipe out of the foot's left side, rising into a hooded stub
  for (let x = 12; x < cx - 42; x++) for (let j = 0; j < 10; j++) T.px(x, yb - 52 + j, at(Ir, j < 2 ? 3.2 : j > 7 ? 1 : 2.1)); for (let y = yb - 78; y < yb - 52; y++) for (let k = 0; k < 10; k++) T.px(12 + k, y, at(Ir, k < 2 ? 1.2 : k > 7 ? 3.2 : 2.1)); T.hline(10, 23, yb - 80, Ir[4]); T.rect(8, yb - 84, 18, 4, Ir[2]); for (const cx2 of [24, 44, 62]) T.rect(cx2, yb - 54, 4, 14, Ir[3]); T.rect(26, yb - 53, 2, 1, Fl[0]); T.px(26+1, yb - 53+1, Wd[3]); T.rect(46, yb - 51, 2, 1, Fl[0]); T.px(46+1, yb - 51+1, Wd[3]);
  beam(T, 14, yb - 42, 20, yb, { seed: 3, R: Ir }); rim(T, 0, 0, W, yb); });

// 8: twin stacks with a flue bridge: two hooped stacks of unequal height on brick bases (a door 72 x 42 in the left one), a flat iron flue duct on a trestle between them with a hooded pipe run and a valve wheel
export const twinStacks = () => mk(300, 372, (T, W, H) => { const yb = H - 2, bh = 92;
  stack(T, 60, yb - bh + 2, 34, 22, 240, { seed: 2 }); stack(T, 232, yb - bh + 2, 30, 20, 196, { seed: 5, hp: 26 });
  brick(T, 20, yb - bh, 100, yb, { ref: yb, seed: 4, bw: 14, base: 2 }); slab(T, 16, yb - bh - 6, 104, yb - bh, 3, Ea); door(T, 60, yb, { kind: 'lintel', stoop: { h: 4, d: 10 } });
  brick(T, 198, yb - bh, 266, yb, { ref: yb, seed: 8, bw: 14, base: 2 }); slab(T, 194, yb - bh - 6, 270, yb - bh, 3, Ea); for (let y = yb - 70; y < yb - 30; y += 8) T.rect(220, y, 24, 4, Dp[0]);
  const dy = yb - 168; for (let y = dy; y < dy + 16; y++) for (let x = 78; x < 214; x++) T.px(x, y, at(Ir, y === dy ? 3.2 : y > dy + 12 ? 1.0 : 2.0 + (x > 205 ? 0.7 : 0))); for (let x = 90; x < 206; x += 24) { T.rect(x, dy - 2, 5, 20, Ir[3]); T.rect(x + 1, dy - 2, 2, 20, Ir[1]); }
  for (const lx of [108, 160]) { beam(T, lx, dy + 16, lx + 7, yb - 4, { seed: lx, R: Ir }); for (let i = 0; i < 14; i++) T.rect(lx + 7 + i, dy + 18 + i, 1, 1, Ir[1]); } slab(T, 120, yb - 8, 176, yb, 2.0, Ea);
  const hx = 150; slab(T, hx - 22, dy - 26, hx + 22, dy - 22, 2.6, Ir); T.rect(hx - 4, dy - 22, 8, 7, Dp[0]); T.rect(hx - 3, dy - 22, 3, 22, Ir[2]); T.rect(hx + 1, dy - 22, 3, 22, Ir[2]); wheel(T, 184, dy - 10, 8, { n: 6 }); T.rect(100, dy + 4, 2, 1, Fl[0]); T.px(100+1, dy + 4+1, Wd[3]); T.rect(172, dy + 6, 2, 1, Fl[0]); T.px(172+1, dy + 6+1, Wd[3]); rim(T, 0, 0, W, yb); });

// 9: the kiln house: three flat-fronted kilns of unequal width (96 / 80 / 104), each with an arched mouth and a stack of its own over a banded cap, a door 72 x 42 between the second and third
export const kilnHouse = () => mk(400, 300, (T, W, H) => { const yb = H - 2, hh = 106;
  [[10, 106, 40, 46, 30, 150, 0], [116, 82, 34, 44, 24, 110, 1], [254, 112, 44, 48, 28, 170, 2]].forEach(([x0, w, mw, mh, sw, sh, i]) => { stack(T, x0 + w / 2, yb - hh + 2, sw, sw - 10, sh, { seed: i + 1, hp: 26 }); brick(T, x0, yb - hh, x0 + w, yb, { ref: yb, seed: 20 + i, bw: 16 }); slab(T, x0 - 4, yb - hh - 6, x0 + w + 4, yb - hh, 3.0, Ea); mouth(T, x0 + w / 2, yb, mw, mh, { lit: i === 2, seed: i }); });
  brick(T, 198, yb - 82, 254, yb, { ref: yb, seed: 28, bw: 16 }); slab(T, 194, yb - 88, 258, yb - 82, 3, Ea); door(T, 226, yb, { kind: 'arch', w: 42 }); eave(T, 192, 260, yb - 93, 5);
  rim(T, 0, 0, W, yb); });

// 10: the brickworks front: a boarded drying shed with a door 72 x 42 and a lit window, three timber racks of stacked bricks on the right, a clamp (a banked pile of bricks under an ash skin) at the end
export const brickworks = () => mk(430, 220, (T, W, H) => { const yb = H - 2, x0 = 10, x1 = 170;
  boards(T, x0, yb - 94, x1, yb, { seed: 9 }); for (const bx of [x0, 90, x1 - 8]) beam(T, bx, yb - 94, bx + 8, yb, { seed: bx, b: 1.9 }); eave(T, x0 - 6, x1 + 6, yb - 102, 8); door(T, 52, yb, { kind: 'timber', stoop: { h: 4, d: 12 } }); win(T, 128, yb - 76, 26, 34, { kind: 'bars' });
  for (let k = 0; k < 3; k++) { const rx = 184 + k * 52; for (const px of [rx, rx + 44]) beam(T, px, yb - 66, px + 5, yb, { seed: px, b: 2 }); for (const ty of [yb - 66, yb - 44, yb - 22]) { slab(T, rx, ty, rx + 49, ty + 3, 2.4, Wd);
      for (let by = ty - 15; by < ty; by += 5) for (let bx = rx + 3 + (((ty - by) / 5 | 0) & 1) * 3; bx < rx + 46; bx += 8) { const w = Math.min(7, rx + 47 - bx); T.rect(bx, by, w, 4, at(Ea, 2.4 + (hash(bx, by, 3) > 0.7 ? 0.8 : 0))); T.hline(bx, bx + w - 1, by, Bk[3]); T.vline(bx + w - 1, by, by + 3, Bk[2]); } } T.hline(rx - 2, rx + 50, yb - 68, Wd[4]); }
  const cx = 376; for (let y = yb - 52; y < yb; y++) { const q = (y - (yb - 52)) / 52, hw = 18 + q * 22; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) T.px(x, y, y < yb - 52 + 4 ? Bk[4] : (hash(x >> 2, y >> 2, 2) > 0.75 ? at(Bk, 2) : at(Bk, 3.0 - (x < cx - hw + 6 ? 0.9 : 0)))); }
  for (let y = yb - 40; y < yb; y += 6) T.hline(cx - 30, cx + 30, y, at(Ea, 2)); rim(T, x0 - 6, yb - 102, 420, yb); });

export const A = [
  { k: 'ci_smelter_hall', title: 'The smelter hall: one tall storey, four arched furnace mouths on aprons, a louvred clerestory, a side door and the great stack behind', paint: smelterHall },
  { k: 'ci_smithy_front', title: 'The smithy front: an open forge bay with hood, hearth and anvil, a quench tub, a door and a lit pane', paint: smithyFront },
  { k: 'ci_founders_shed', title: "The founder's shed: an open casting shed on posts with a hoist beam, chain, crucibles on stands and a glowing furnace behind", paint: foundersShed },
  { k: 'ci_coal_shed', title: 'The coal shed: a long tarred-board front with a cart door, a side door, a chute hatch and a coal heap', paint: coalShed },
  { k: 'ci_coal_merchant', title: "The coal merchant's yard front: a gate arch, a lean-to over the bins, a weigh post and an iron flame sign", paint: coalMerchant },
  { k: 'ci_bellows_house', title: 'The bellows-house: a big flat bellows board in a bay, a lever beam with a hung weight, a door and a lit pane', paint: bellowsHouse },
  { k: 'ci_great_stack', title: 'The great stack: a tapered hooped smelter stack on a brick base with a door and a flue pipe', paint: greatStack },
  { k: 'ci_twin_stacks', title: 'Twin stacks of unequal height joined by a flat flue bridge with a hooded run and a valve wheel', paint: twinStacks },
  { k: 'ci_kiln_house', title: 'The kiln house: three kilns of unequal width, each with a mouth and a stack, a door between', paint: kilnHouse },
  { k: 'ci_brickworks', title: 'The brickworks front: a drying shed with a door, racks of stacked bricks and a clamp under ash', paint: brickworks },
];
