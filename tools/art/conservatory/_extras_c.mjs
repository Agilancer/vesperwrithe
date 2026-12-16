// Thorn Conservatory extras, part c: the columns (white cast iron, a briar-throttled one, the flue's brick pier, a lattice pier, the water
// standpipe) and the two lights (a glasshouse paraffin lamp on its wall bracket; the stoker's hurricane lantern hung from a purlin clamp).
import { D, H, hl, vl, rc, on, box, drum, bolt, flake, rustRun, pipeH, pipeV, lathe, strut, cane, leaf, hip, headerBond, idx, step, cylTone,
  painted, paintedCol, wickFlame, DP, ST, IR, BK, GR, LF, MS, MO, FL, FS, DT, RU, BN, PW, GZ, SL, LD, BR, CANE } from './_extras_kit.mjs';

const litOf = (x, y, cx, cy) => (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8;
// the column's common parts: a plinth, a torus, the shaft, a collar; returns nothing
function colBase(img, cx, F, sh) { box(img, cx - 7, F - 5, 14, 6, PW, 1, { hi: 2 }); flake(img, cx - 7, F - 5, 14, 6, { seed: cx + F, dens: 0.3 });
  drum(img, cx - 6, F - 8, 12, 3, PW, 2); drum(img, cx - 5, F - 10, 10, 2, PW, 2); paintedCol(img, cx - 3, F - sh, 6, sh - 10, { b: 2, seed: cx * 3, dens: 0.11 });
  for (let x = cx - 7; x < cx + 7; x++) if (H(x >> 1, 4, cx) > 0.45) { img.px(x, F, GR[1]); if (H(x, 5, cx) > 0.6) img.px(x, F - 1, GR[2]); }
  rustRun(img, cx - 5, F - 7, 4, { w2: false }); }
// a cast leaf blade (painted iron): a tapering stroke lit on its upper side
const blade = (img, pts, w = 2.4, b = 2) => cane(img, pts, w, { R: PW, b, thorns: false, taper: 0.75, n: 8 });

// ---- 1. a slim cast-iron column with a palm-leaf capital: plinth, torus, a plain shaft with a collar, the necking, a bell clad in cast
// fronds that curl out and droop, the abacus that takes the roof's purlin
const leafColumn = D('ex_leaf_column', 'Slim iron column with a leaf capital', 'floor', 28, 128, (img) => { const F = 127, cx = 14;
  colBase(img, cx, F, 106); drum(img, cx - 4, F - 46, 8, 3, PW, 2); rustRun(img, cx + 2, F - 43, 7, { w2: false });
  drum(img, cx - 4, F - 108, 8, 2, PW, 2); lathe(img, cx, [[F - 121, 7], [F - 117, 6], [F - 113, 4.5], [F - 109, 3.5]], PW, 2, { smooth: true });
  // the bell's cast palm leaves: ribs up it, a darker cleft between, their tips curled out over the abacus's lip
  for (let y = F - 120; y < F - 109; y++) for (let x = cx - 7; x < cx + 7; x++) { if (!img.a(x, y)) continue; const k = ((x - cx + 9) % 3 + 3) % 3; if (k === 0) img.px(x, y, idx(PW, x < cx ? 0 : 1)); else if (k === 2 && x >= cx) img.px(x, y, idx(PW, 4)); }
  for (const sd of [-1, 1]) { const x0 = sd < 0 ? cx - 9 : cx + 7; rc(img, x0, F - 122, 2, 2, idx(PW, sd > 0 ? 4 : 2)); img.px(sd < 0 ? x0 : x0 + 1, F - 120, idx(PW, sd > 0 ? 3 : 1)); img.px(sd < 0 ? x0 : x0 + 1, F - 119, idx(PW, sd > 0 ? 2 : 0)); }
  for (const x of [cx - 4, cx - 1, cx + 2]) { rc(img, x, F - 123, 2, 1, idx(PW, 3)); }
  box(img, cx - 8, F - 124, 16, 3, PW, 2, { hi: 2 }); box(img, cx - 6, F - 127, 12, 3, PW, 1, { hi: 1 });
  flake(img, cx - 12, F - 124, 24, 16, { seed: 17, dens: 0.16, cw: 3, ch: 2 });
});

// ---- 2. a column the briar has climbed: the plain shaft, a cane spiralling up it (round the back darker, across the front with its
// hooked thorns and leaves), spilling over the capital, its hips dull
const briarColumn = D('ex_briar_column', 'Briar-wrapped iron column', 'floor', 34, 124, (img) => { const F = 123, cx = 17;
  const sp = []; for (let i = 0; i <= 160; i++) { const t = i / 160, a = t * Math.PI * 2 * 2.3 + 0.6; sp.push([cx + Math.sin(a) * 6.5, F - 2 - t * 104, Math.cos(a)]); }
  const runs = (front) => { const out = []; let cur = []; for (const p of sp) { if ((p[2] > 0) === front) cur.push([p[0], p[1]]); else if (cur.length) { out.push(cur); cur = []; } } if (cur.length) out.push(cur); return out.filter((r) => r.length > 2); };
  runs(false).forEach((r, k) => cane(img, r, 3, { raw: true, b: 1, seed: 3 + k, thorns: false }));
  cane(img, [[cx - 9, F], [cx - 10, F - 18], [cx - 8, F - 40], [cx - 11, F - 58]], 2, { seed: 9, b: 1, leaves: 7 });
  colBase(img, cx, F, 104); drum(img, cx - 4, F - 106, 8, 2, PW, 2); lathe(img, cx, [[F - 114, 6], [F - 106, 3.5]], PW, 2); box(img, cx - 8, F - 118, 16, 4, PW, 2, { hi: 2 });
  flake(img, cx - 8, F - 118, 16, 12, { seed: 4, dens: 0.2, cw: 3, ch: 2 });
  runs(true).forEach((r, k) => cane(img, r, 3, { raw: true, seed: 21 + k, tp: 7, leaves: 7, bloom: true }));
  // over the capital and away
  cane(img, [[cx + 6, F - 104], [cx + 9, F - 114], [cx + 4, F - 121], [cx - 6, F - 121], [cx - 13, F - 114], [cx - 15, F - 106]], 2.5, { seed: 31, tp: 7, leaves: 6 });
  cane(img, [[cx + 1, F - 117], [cx + 8, F - 122], [cx + 14, F - 118], [cx + 16, F - 109]], 2, { seed: 33, leaves: 5 });
  for (const [x, y] of [[cx - 15, F - 105], [cx + 15, F - 108], [cx - 11, F - 60], [cx + 7, F - 70]]) hip(img, x, y);
  for (const [x, y] of [[cx - 3, F - 2], [cx + 5, F - 1]]) { rc(img, x, y, 3, 2, BK[1]); img.px(x + 2, y, CANE[2]); }
});

// ---- 3. the flue's brick pier: header bond on a slate plinth, a soot door to sweep it, two iron bands with their cotters, a slate cap and
// the iron flue pipe going on up through the roof
const fluePier = D('ex_flue_pier', 'Brick flue pier', 'floor', 30, 128, (img) => { const F = 127, X0 = 4, W = 22, cx = X0 + W / 2, top = F - 108;
  headerBond(img, X0, top, W, 104, 7); for (let y = top; y < F - 3; y++) { img.px(X0, y, step(img.get(X0, y), -1)); img.px(X0 + W - 1, y, step(img.get(X0 + W - 1, y), 1)); }
  box(img, X0 - 1, F - 3, W + 2, 4, SL, 2, { hi: 2 }); for (let x = X0 - 1; x < X0 + W + 1; x++) if (H(x >> 1, 3, 2) > 0.5) img.px(x, F, GR[1]);
  // soot door: frame, plate, hinge, turn-button; soot licked up the brick over it
  for (let y = F - 40; y < F - 30; y++) for (let x = cx - 6; x < cx + 6; x++) if (H(x >> 1, y >> 1, 4) > 0.3 + (F - 30 - y) * 0.06) img.px(x, y, step(img.get(x, y), -1));
  box(img, cx - 6, F - 30, 12, 11, IR, 1, { hi: 1 }); box(img, cx - 4, F - 28, 8, 7, IR, 2, { hi: 2 }); rc(img, cx - 5, F - 27, 2, 2, IR[3]); rc(img, cx - 5, F - 24, 2, 2, IR[3]); img.px(cx + 2, F - 25, IR[4]); img.px(cx + 3, F - 25, IR[3]);
  for (const [x, y] of [[X0 + 3, F - 10], [X0 + 15, F - 8], [X0 + 9, F - 13]]) { img.px(x, y, BN[0]); img.px(x + 1, y, BN[0]); img.px(x + 1, y + 1, DT[2]); }
  // the iron bands: proud of the brick, a cotter at the east
  for (const by of [F - 56, F - 90]) { for (let x = X0 - 1; x < X0 + W + 1; x++) { img.px(x, by, IR[3]); img.px(x, by + 1, IR[1]); } rc(img, X0 + W, by - 1, 2, 4, IR[2]); img.px(X0 + W + 1, by - 1, IR[4]); rustRun(img, X0 + W - 3, by + 2, 6, { w2: false }); }
  // the cap and the flue pipe on
  box(img, X0 - 2, top - 3, W + 4, 3, SL, 2, { hi: 2 }); box(img, X0, top - 5, W, 2, SL, 1, { hi: 1 });
  pipeV(img, cx - 4, F - 127, 8, 23, IR, 2); drum(img, cx - 5, F - 112, 10, 3, IR, 2); drum(img, cx - 5, F - 124, 10, 2, IR, 2);
  for (const [x, len] of [[cx - 3, 5], [cx + 1, 3]]) for (let j = 0; j < len; j++) on(img, x, top - 5 + j, DP[1]);
});

// ---- 4. a lattice pier: two flat iron uprights, diagonal straps riveted between them, a base plate with gussets, a cap plate
const latticePier = D('ex_lattice_pier', 'Iron lattice pier', 'floor', 22, 130, (img) => { const F = 129, x0 = 2, x1 = 17, y0 = F - 124, y1 = F - 4;
  for (let y = y1 - 2; y > y0 + 8; y -= 12) { strut(img, x0 + 3, y, x1, y - 12, 2.2, PW, 1); }
  for (let y = y1 - 2; y > y0 + 8; y -= 12) { strut(img, x0 + 3, y - 12, x1, y, 2.2, PW, 2); }
  for (const x of [x0, x1]) { box(img, x, y0, 3, y1 - y0, PW, 2, { top: false, foot: false }); for (let y = y1 - 2; y > y0 + 8; y -= 12) { img.px(x + 1, y - 1, idx(PW, 4)); img.px(x + 1, y, idx(PW, 1)); } }
  box(img, 0, F - 3, 22, 4, PW, 1, { hi: 2 }); for (const x of [x0 - 2, x1 + 3]) for (let j = 0; j < 4; j++) { const xx = x < 10 ? x + (j > 1 ? 1 : 0) : x - (j > 1 ? 1 : 0); img.px(xx, F - 4 - j, idx(PW, 1)); }
  box(img, 0, y0 - 3, 22, 3, PW, 2, { hi: 2 }); box(img, 3, y0 - 5, 16, 2, PW, 1, { hi: 1 });
  flake(img, 0, y0 - 5, 22, F - y0 + 6, { seed: 41, dens: 0.14, cw: 3, ch: 3 }); rustRun(img, x1 + 1, F - 40, 8, { w2: false }); rustRun(img, x0 + 1, F - 76, 6, { w2: false });
  for (let x = 0; x < 22; x++) if (H(x >> 1, 7, 3) > 0.5) img.px(x, F, GR[1]);
});

// ---- 5. the water standpipe: black iron up from a floor flange to a tee under the main, a stopcock with its wheel, a bib tap with a drip,
// the hose coiled on its hook, the holdbats that pin it to the wall
const RUB = [DP[1], DP[2], ST[1], ST[2], ST[3]];
const standpipe = D('ex_standpipe_column', 'Water standpipe with tap and hose', 'floor', 38, 130, (img) => { const F = 129, px = 18;
  // the hose behind the pipe first: three loops on the hook, its end hanging with a brass rose
  for (let k = 0; k < 3; k++) { const cx = px - 4 + k * 2, cy = F - 72 + k * 2, rx = 8 - k, ry = 10 - k; for (let a = 0; a < Math.PI * 2; a += 0.03) { const X = Math.round(cx + Math.cos(a) * rx), Y = Math.round(cy + Math.sin(a) * ry), l = Math.cos(a) * 0.6 - Math.sin(a) * 0.8; img.px(X, Y, RUB[l > 0.5 ? 3 : l < -0.4 ? 1 : 2]); img.px(X + 1, Y, RUB[l > 0.5 ? 2 : 1]); } }
  for (let j = 0; j < 16; j++) { img.px(px - 12, F - 70 + j, RUB[1]); img.px(px - 11, F - 70 + j, RUB[2]); } drum(img, px - 13, F - 54, 4, 3, BR, 2);
  pipeV(img, px, F - 122, 6, 120, IR, 2); box(img, px - 3, F - 2, 12, 3, IR, 2, { hi: 1 }); bolt(img, px - 3, F - 2, IR, 2); bolt(img, px + 7, F - 2, IR, 2);
  for (const sy of [F - 44, F - 96]) { drum(img, px - 1, sy, 8, 3, IR, 2); rustRun(img, px + 5, sy + 3, 5, { w2: false }); }
  // holdbats, the hook
  for (const hy of [F - 64, F - 108]) { hl(img, px - 3, hy, 12, IR[3]); hl(img, px - 3, hy + 1, 12, IR[1]); img.px(px - 3, hy, IR[4]); img.px(px + 8, hy, IR[4]); }
  rc(img, px - 6, F - 84, 7, 2, IR[2]); rc(img, px - 7, F - 86, 2, 3, IR[3]);
  // stopcock: its brass body round the pipe, the wheel face-on
  drum(img, px - 2, F - 28, 10, 7, BR, 2); for (let y = F - 30; y < F - 20; y++) for (let x = px - 2; x < px + 9; x++) { const d = Math.hypot(x + 0.5 - (px + 3), y + 0.5 - (F - 25)); if (d > 4.5) continue; if (d > 3.4) img.px(x, y, idx(IR, litOf(x, y, px + 3, F - 25) > 0.5 ? 4 : 2)); else if (d < 1.4) img.px(x, y, IR[3]); else if (Math.abs(x + 0.5 - (px + 3)) < 0.8 || Math.abs(y + 0.5 - (F - 25)) < 0.8) img.px(x, y, IR[2]); else img.px(x, y, BR[1]); }
  // the bib tap: a boss, the body, a spout bent down, its lever, a drip forming and the wet under
  pipeH(img, px + 6, F - 50, 4, 5, BR, 2); box(img, px + 10, F - 52, 5, 7, BR, 2, { hi: 2 }); rc(img, px + 13, F - 45, 3, 3, idx(BR, 2)); img.px(px + 15, F - 45, BR[3]);
  strut(img, px + 12, F - 52, px + 17, F - 58, 2, IR, 2); rc(img, px + 16, F - 60, 3, 2, IR[3]);
  (img._post ||= []).push(() => { img.px(px + 13, F - 41, MS[1]); img.px(px + 14, F - 41, MO[0]); img.px(px + 13, F - 40, MS[0]); img.px(px + 14, F - 40, MS[1]); for (let x = px + 9; x < px + 19; x++) if (H(x >> 1, 2, 8) > 0.35) img.px(x, F, DP[1]); });
  // the tee under the main and its flanged branches
  pipeH(img, 0, F - 127, 38, 6, IR, 2); drum(img, px - 2, F - 128, 10, 9, IR, 2); for (const fx of [0, 36]) box(img, fx, F - 129, 2, 9, IR, 2, { hi: 2 });
  rustRun(img, px + 2, F - 121, 6, { w2: false });
});

// ---- 6. the glasshouse lamp: a white iron backplate with its scroll tail, a tin reflector dished behind, the bracket arm on a scroll brace,
// the lamp in its ring (brass fount, collar, a glass chimney with the flame low in its bulb), a smoke bell over it. Flame 79 over the floor.
const glassLamp = D('ex_glasshouse_lamp', 'Glasshouse oil lamp on a bracket', 'wall', 28, 46, (img) => { const cx = 19;
  painted(img, 2, 4, 4, 36, { b: 2, seed: 3, dens: 0.2 }); for (let y = 0; y < 4; y++) for (let x = 1; x < 7; x++) { const d = Math.hypot(x + 0.5 - 4, y + 0.5 - 2.5); if (d < 2.6) img.px(x, y, idx(PW, litOf(x, y, 4, 2.5) > 0.6 ? 4 : d > 1.8 ? 1 : 2)); }
  for (const [x, y] of [[3, 40], [3, 41], [4, 42], [5, 43], [6, 43], [7, 42], [7, 41], [6, 40]]) img.px(x, y, idx(PW, y > 41 ? 1 : 2)); img.px(4, 44, idx(PW, 0)); img.px(5, 44, idx(PW, 1));
  bolt(img, 3, 8, IR, 2); bolt(img, 3, 34, IR, 2);
  // the reflector: a dished tin disc on a stalk, its rim lit, a warm reflection of the flame in it
  hl(img, 6, 13, 3, LD[2]); for (let y = 5; y < 22; y++) for (let x = 6; x < 20; x++) { const d = Math.hypot(x + 0.5 - 12.5, y + 0.5 - 13.5); if (d > 6.8) continue; const l = litOf(x, y, 12.5, 13.5);
    img.px(x, y, idx(LD, d > 5.8 ? (l > 1 ? 5 : l < -1 ? 2 : 3) : d > 4.2 ? 2 : d > 2.2 ? (l < 0 ? 3 : 1) : 4)); }
  // arm and brace, the ring
  painted(img, 6, 31, 17, 2, { b: 2, flake: false }); cane(img, [[6, 39], [9, 37.5], [13, 35.5], [16, 33]], 2, { R: PW, b: 2, thorns: false, taper: 0, raw: false, n: 6 });
  drum(img, cx - 5, 29, 10, 2, PW, 2);
  // the lamp
  lathe(img, cx, [[21, 2], [23, 3.5], [26, 4], [28, 3.5], [29, 2.5]], BR, 1); drum(img, cx - 2, 19, 5, 2, BR, 2); rc(img, cx - 1, 25, 3, 1, BR[3]);
  lathe(img, cx, [[4, 1.5], [10, 1.5], [12, 2.8], [16, 3.1], [18, 2.5]], GZ, 3);
  for (let y = 12; y < 19; y++) for (let x = cx - 3; x < cx + 3; x++) { const c = img.get(x, y); if (!c) continue; const e = !img.get(x - 1, y) || !img.get(x + 1, y); img.px(x, y, e ? (x >= cx ? MO[0] : FS[2]) : (y < 14 ? FS[3] : FL[0])); }
  for (let y = 4; y < 12; y++) if (img.get(cx, y)) img.px(cx, y, MS[1]);
  // the smoke bell on its crook, sooted under
  hl(img, 6, 1, 12, IR[2]); for (let x = cx - 3; x < cx + 3; x++) { img.px(x, 2, IR[x > cx ? 3 : 2]); } hl(img, cx - 2, 3, 4, DP[0]);
  flake(img, 6, 29, 17, 4, { seed: 8, dens: 0.3, cw: 3, ch: 2 });
  return [wickFlame(img, cx, 17, 4)];
});

// ---- 7. the stoker's hurricane lantern: a clamp on the purlin's flange, a short chain, an S-hook, the bail, the black tin lantern (vented
// cap, the two side tubes, the wire-guarded globe with its flame, the fount and its wick knob)
const stokerLantern = D('ex_stoker_lantern', "Stoker's lantern on a purlin hook", 'ceil', 26, 44, (img) => { const cx = 13;
  for (let x = 0; x < 26; x++) { img.px(x, 0, IR[1]); img.px(x, 1, IR[2]); } box(img, cx - 4, 0, 8, 5, IR, 2, { hi: 1 }); rc(img, cx - 1, 2, 2, 2, IR[4]); img.px(cx + 3, 1, IR[4]);
  for (let k = 0; k < 3; k++) { const y = 5 + k * 4; if (k % 2 === 0) { rc(img, cx - 1, y, 3, 4, IR[3]); img.px(cx, y + 1, 0); img.px(cx, y + 2, 0); img.px(cx + 1, y + 1, IR[4]); } else { vl(img, cx, y, 4, IR[3]); vl(img, cx - 1 + 0, y + 1, 2, IR[1]); } }
  for (const [x, y] of [[cx, 17], [cx + 1, 18], [cx + 1, 19], [cx, 20], [cx - 1, 21], [cx - 1, 22], [cx, 23]]) img.px(x, y, IR[3]);
  for (let a = Math.PI * 1.05; a < Math.PI * 1.95; a += 0.04) img.px(Math.round(cx + Math.cos(a) * 7), Math.round(27 + Math.sin(a) * 4), IR[2]);
  lathe(img, cx, [[24, 1.5], [26, 3.5], [28, 6.5]], IR, 2); hl(img, cx - 2, 25, 4, DP[0]); rc(img, cx + 2, 26, 2, 1, RU[1]);
  for (const x of [cx - 8, cx + 6]) { vl(img, x, 28, 11, IR[x > cx ? 3 : 1]); vl(img, x + 1, 28, 11, IR[x > cx ? 4 : 2]); }
  lathe(img, cx, [[29, 3.5], [31, 5], [34, 5.5], [37, 4.5], [38, 3.5]], GZ, 2);
  for (let y = 29; y < 39; y++) for (let x = cx - 6; x < cx + 6; x++) { const c = img.get(x, y); if (!c || x < cx - 5 || x > cx + 4) continue; const e = !img.get(x + 1, y) || x === cx + 4; const ed = !img.get(x - 1, y) || x === cx - 5; img.px(x, y, e ? MO[0] : ed ? FS[2] : y < 32 ? FS[3] : FL[0]); }
  for (const gy of [32, 36]) hl(img, cx - 5, gy, 10, IR[1]); for (const gx of [cx - 3, cx + 2]) for (let y = 30; y < 38; y++) if (img.get(gx, y)) img.px(gx, y, IR[2]);
  drum(img, cx - 8, 39, 17, 4, IR, 2); hl(img, cx - 8, 43, 17, IR[0]); rc(img, cx + 9, 39, 2, 2, BR[2]); rustRun(img, cx - 4, 40, 3, { w2: false });
  return [wickFlame(img, cx, 36, 4)];
});

export const ITEMS = [leafColumn, briarColumn, fluePier, latticePier, standpipe, glassLamp, stokerLantern];
