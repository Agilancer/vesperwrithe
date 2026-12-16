// Thorn Conservatory extras, part b: trims. All cast iron painted white and flaking to black iron and rust (the hot pipes are left black),
// the edging terracotta gone dark with the damp.
import { D, H, hl, vl, rc, on, box, drum, bolt, flake, rustRun, pipeH, pipeV, idx, cylTone, step, painted, paintedCol,
  DP, ST, IR, GR, LF, MS, MO, FS, DT, RU, BN, PW, GZ, TC, VG } from './_extras_kit.mjs';

// a painted iron disc of tone by its lit side (for bosses and roundels)
const litOf = (x, y, cx, cy) => (x + 0.5 - cx) * 0.6 - (y + 0.5 - cy) * 0.8;

// ---- 1. the cast-iron door frame: two sunk-panel pilasters on plinths, capitals at the springing (72 over the floor, 42 clear between),
// a transom, and a fanlight of old glass in radial bars under a moulded arch with its keystone. Frame only: the opening stays clear.
const doorFrame = D('ex_iron_door_frame', 'Cast-iron door frame with fanlight', 'floor', 58, 106, (img) => { const F = 105, X0 = 8, X1 = X0 + 42, cx = (X0 + X1) / 2, sp = F - 72;
  for (const px of [X0 - 7, X1]) { painted(img, px, sp, 7, 72, { b: 2, seed: px + 3, dens: 0.12 });
    rc(img, px + 2, sp + 8, 3, 54, idx(PW, 1)); vl(img, px + 2, sp + 8, 54, idx(PW, 0)); vl(img, px + 4, sp + 8, 54, idx(PW, 3)); hl(img, px + 2, sp + 62, 3, idx(PW, 4)); hl(img, px + 2, sp + 7, 3, idx(PW, 0));
    box(img, px - 1, F - 6, 9, 7, PW, 1, { hi: 2 }); hl(img, px - 1, F - 7, 9, idx(PW, 3)); flake(img, px - 1, F - 6, 9, 6, { seed: px, dens: 0.3 });
    box(img, px - 1, sp - 4, 9, 4, PW, 2, { hi: 2 }); hl(img, px, sp, 7, idx(PW, 0)); for (const x of [px, px + 3, px + 6]) { img.px(x, sp - 2, idx(PW, 1)); }
    for (let x = px - 1; x < px + 8; x++) if (H(x >> 1, 2, px) > 0.4) { img.px(x, F, GR[1]); if (H(x, 3, px) > 0.6) img.px(x, F - 1, GR[2]); }
    rustRun(img, px + 5, F - 12, 6, { drift: 0 }); }
  // the transom, under the fanlight
  painted(img, X0, sp - 3, 42, 3, { b: 2, seed: 5, dens: 0.14 }); hl(img, X0, sp, 42, DT[2]);
  // the fanlight: a hub, six bars, old glass between, the arch ring round with its bead, a keystone
  const fy = sp - 3, R0 = 21, R1 = 28;
  for (let y = fy - R1 - 3; y < fy; y++) for (let x = X0 - 8; x < X1 + 8; x++) { const dx = x + 0.5 - cx, dy = fy - (y + 0.5), r = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (r > R1 || dy < 0) continue;
    if (r > R0) { const lit = Math.cos(a - 0.9); let t = 2 + (lit > 0.55 ? 1 : lit < -0.4 ? -1 : 0); if (r > R1 - 1) t += 1; if (r > 24.2 && r < 25.2) t -= 1; img.px(x, y, idx(PW, t)); continue; }
    if (r < 4.5) { img.px(x, y, idx(PW, r > 3.5 ? (dx > 0 ? 3 : 1) : 2)); continue; }
    const k = a / (Math.PI / 6), near = Math.abs(k - Math.round(k)) * (Math.PI / 6) * r; if (near < 0.75 && Math.round(k) > 0 && Math.round(k) < 6) { img.px(x, y, idx(PW, dx > 0.5 ? 3 : 2)); continue; }
    const band = r > R0 - 2 ? 1 : r < 8 ? 2 : 3, gl = H(Math.floor(a * 9), Math.floor(r / 4), 3) > 0.8; img.px(x, y, gl ? GZ[4] : GZ[band]); if (r > R0 - 1.2 && dx > 2) img.px(x, y, MS[0]); }
  // condensation in the lower panes, a lit line along the glass under the arch's east, algae at the panes' feet
  for (let x = X0 + 2; x < X1 - 2; x++) { const dx = x + 0.5 - cx; if (Math.abs(dx) > 5 && H(x >> 1, 1, 7) > 0.4) { img.px(x, fy - 1, GR[1]); if (H(x, 2, 7) > 0.6) img.px(x, fy - 2, LF[2]); } }
  for (let a = 0.2; a < 1.2; a += 0.04) { const X = Math.round(cx + Math.cos(a) * (R0 - 1.6)), Y = Math.round(fy - Math.sin(a) * (R0 - 1.6)); if (img.get(X, Y) !== idx(PW, 3) && img.get(X, Y) !== idx(PW, 2)) img.px(X, Y, MO[0]); }
  box(img, Math.round(cx) - 3, fy - R1 - 3, 6, 8, PW, 2, { hi: 2 }); hl(img, Math.round(cx) - 2, fy - R1 + 4, 4, idx(PW, 0)); flake(img, Math.round(cx) - 3, fy - R1 - 3, 6, 8, { seed: 7, dens: 0.3 });
  flake(img, X0 - 8, fy - R1, 58, R1 - 2, { seed: 13, dens: 0.09 });
  rustRun(img, Math.round(cx) + 1, fy - R1 + 5, 5, { w2: false });
});

// ---- 2. ridge cresting: the ridge roll, a run of pierced hoops each with a thorn-leaf spike between, and a finial on the east end
const cresting = D('ex_ridge_cresting', 'Glazing ridge cresting', 'wall', 92, 24, (img) => { const yb = 23;
  for (let i = 0; i < 86; i++) for (let j = 0; j < 4; j++) img.px(i, yb - 3 + j, idx(PW, [4, 3, 2, 1][j]));
  for (let u = 0; u < 84; u += 12) { // a spike: stem, a lozenge leaf with a hooked barb either side
    for (let y = yb - 12; y < yb - 3; y++) { img.px(u + 1, y, idx(PW, 2)); img.px(u + 2, y, idx(PW, 3)); }
    for (let j = 0; j < 6; j++) { const hw = [0, 1, 1.5, 1.5, 1, 0.5][j]; for (let x = Math.round(u + 1.5 - hw); x <= Math.round(u + 1.5 + hw); x++) img.px(x, yb - 18 + j, idx(PW, x > u + 1 ? 3 : 2)); }
    img.px(u, yb - 11, idx(PW, 2)); img.px(u - 1, yb - 12, idx(PW, 1)); img.px(u + 3, yb - 11, idx(PW, 3)); img.px(u + 4, yb - 12, idx(PW, 3));
    // the hoop between this spike and the next
    if (u + 12 < 86) { const hx = u + 7.5, hy = yb - 9; for (let y = hy - 6; y <= hy + 6; y++) for (let x = Math.floor(hx - 6); x <= hx + 6; x++) { const d = Math.hypot(x + 0.5 - hx, (y + 0.5 - hy) * 1.15); if (d < 3.4 || d > 5.1) continue; const l = litOf(x, y, hx, hy); img.px(x, y, idx(PW, l > 1 ? 3 : l < -1.5 ? 1 : 2)); }
      img.px(Math.round(hx) - 1, hy, idx(PW, 2)); img.px(Math.round(hx), hy, idx(PW, 3)); img.px(Math.round(hx) - 1, hy + 1, idx(PW, 1)); img.px(Math.round(hx), hy + 1, idx(PW, 2)); } }
  // the finial: a post, a ball, a spear
  for (let y = 2; y < yb - 3; y++) for (let x = 86; x < 89; x++) img.px(x, y + 6, idx(PW, x === 88 ? 3 : x === 86 ? 1 : 2));
  for (let y = 0; y < 6; y++) for (let x = 84; x < 91; x++) { const d = Math.hypot(x + 0.5 - 87.5, y + 0.5 - 8.5); if (d > 3.2) continue; img.px(x, y + 5, idx(PW, litOf(x, y, 87.5, 8.5) > 0.8 ? 3 : d > 2.4 ? 1 : 2)); }
  for (let j = 0; j < 5; j++) { img.px(87, j, idx(PW, 2)); if (j > 1) img.px(88, j, idx(PW, 3)); }
  box(img, 84, yb - 4, 7, 5, PW, 1, { hi: 2 });
  flake(img, 0, 0, 92, 24, { seed: 21, dens: 0.16, cw: 3, ch: 2 });
  rustRun(img, 41, yb - 2, 3, { w2: false });
});

// ---- 3. a gutter length and its downpipe: an ogee gutter on fascia brackets, a stop end, the outlet's nozzle, the pipe down in socketed
// lengths held by nailed ears, a shoe kicking out at the foot. A joint that leaks has furred the wall under it green.
const gutter = D('ex_gutter_downpipe', 'Gutter length with downpipe', 'wall', 54, 96, (img) => { const px = 34;
  for (let i = 0; i < 48; i++) { const prof = [4, 3, 3, 2, 1, 2, 2, 1, 0]; for (let j = 0; j < prof.length; j++) img.px(i, j, idx(PW, prof[j])); }
  box(img, 47, 0, 3, 9, PW, 2, { hi: 2 }); for (const bx of [8, 26]) { rc(img, bx, 9, 3, 2, idx(PW, 1)); img.px(bx + 2, 9, idx(PW, 2)); }
  flake(img, 0, 0, 50, 9, { seed: 3, dens: 0.18, cw: 4, ch: 2 });
  // the outlet's nozzle and the pipe down
  box(img, px - 1, 9, 8, 3, PW, 2, { hi: 1 }); paintedCol(img, px, 12, 6, 76, { b: 2, seed: 4, dens: 0.12 });
  for (const sy of [12, 36, 60]) { drum(img, px - 1, sy, 8, 3, PW, 2); for (const ex of [px - 3, px + 7]) { rc(img, ex, sy, 2, 2, idx(PW, ex > px ? 3 : 1)); img.px(ex + (ex > px ? 0 : 1), sy, IR[3]); } rustRun(img, px + 6, sy + 3, 5, { w2: false }); }
  // the shoe
  for (let j = 0; j < 6; j++) for (let i = 0; i < 6 + Math.max(0, j - 1) * 2; i++) { const X = px + i, Y = 88 + j; if (j > 3 && i < 2) continue; img.px(X, Y, idx(PW, j === 0 ? 3 : j > 4 ? 1 : 2)); }
  rc(img, px + 13, 91, 2, 4, DP[0]); hl(img, px + 2, 95, 12, idx(PW, 0));
  // the leaking joint: the wall under it furred green, a rust ring at the lap
  (img._post ||= []).push(() => { for (const [x, len] of [[19, 52], [21, 38], [17, 26], [23, 18]]) for (let j = 0; j < len; j++) { const X = x + (j > 20 && H(x, j >> 3, 2) > 0.5 ? 1 : 0), c = j < 8 ? GR[2] : j < len * 0.6 ? LF[3] : LF[2]; if (!img.a(X, 11 + j)) img.px(X, 11 + j, c); if (j < len * 0.3 && !img.a(X + 1, 11 + j)) img.px(X + 1, 11 + j, c); }
    for (const x of [18, 19, 20, 21, 22]) img.px(x, 8, RU[1]); });
});

// ---- 4. terracotta rope-top edging ending in its post: four lengths of edging set in the floor, their twisted tops, the post's ball
const edging = D('ex_edging_end', 'Terracotta edging with end post', 'floor', 46, 18, (img) => { const F = 17;
  for (let k = 0; k < 4; k++) { const x0 = 1 + k * 9; for (let i = 0; i < 8; i++) { for (let j = 0; j < 6; j++) img.px(x0 + i, F - j, idx(TC, j === 0 ? 0 : i === 7 ? 2 : i === 0 ? 0 : 1));
      for (let j = 6; j < 9; j++) { const tw = (i + j) % 4, c = j === 8 ? (tw < 2 ? idx(TC, 3) : idx(TC, 1)) : tw < 2 ? idx(TC, j === 7 ? 2 : 1) : idx(TC, 0); img.px(x0 + i, F - j, c); } }
    if (k === 1) { img.px(x0 + 5, F - 8, 0); img.px(x0 + 6, F - 8, 0); img.px(x0 + 6, F - 7, idx(TC, 4)); } }
  // the end post: a square shaft, a capping, the ball
  box(img, 37, F - 11, 8, 12, TC, 1, { hi: 1 }); box(img, 36, F - 13, 10, 2, TC, 2, { hi: 2 });
  for (let y = F - 18; y < F - 13; y++) for (let x = 38; x < 44; x++) { const d = Math.hypot(x + 0.5 - 41, (y + 0.5 - (F - 15.5)) * 1.1); if (d > 3) continue; const l = litOf(x, y, 41, F - 15.5); img.px(x, y, idx(TC, l > 0.9 ? 4 : l < -0.8 ? 1 : 2)); }
  for (const [x, y] of [[39, F - 17], [42, F - 9]]) { img.px(x, y, BN[0]); img.px(x + 1, y, BN[0]); }
  for (let x = 0; x < 46; x++) if (H(x >> 1, 5, 2) > 0.5) { on(img, x, F, GR[1]); if (H(x, 6, 2) > 0.65) on(img, x, F - 1, GR[2]); }
});

// ---- 5. a run of the black hot-water pipe: four-inch iron on cast pipe chairs, flanged and bolted joints, a blanked end with a drain cock
const pipeRun = D('ex_pipe_flange_run', 'Hot-water pipe on its chairs', 'floor', 96, 16, (img) => { const F = 15, py = F - 13, d = 7;
  pipeH(img, 2, py, 88, d, IR, 2);
  for (const cx of [14, 50, 80]) { for (let i = -4; i <= 4; i++) { const yy = py + d - 1 + Math.round(Math.sqrt(Math.max(0, 16 - i * i)) * 0.25); img.px(cx + i, yy, IR[i > 1 ? 3 : 2]); img.px(cx + i, yy + 1, IR[1]); }
    rc(img, cx - 1, py + d + 1, 3, F - py - d - 2, IR[1]); img.px(cx + 1, py + d + 1, IR[2]); box(img, cx - 4, F - 1, 9, 2, IR, 1, { hi: 1 }); }
  for (const fx of [32, 64]) { box(img, fx, py - 2, 4, d + 4, IR, 2, { hi: 2 }); bolt(img, fx + 1, py - 2, IR, 2); bolt(img, fx + 1, py + d, IR, 2); rustRun(img, fx + 2, py + d + 2, 3, { w2: false }); }
  // the socket it comes in by on the west, the blank flange on the east with its cock
  box(img, 0, py - 1, 4, d + 2, IR, 2, { hi: 1 }); box(img, 90, py - 2, 4, d + 4, IR, 2, { hi: 2 }); bolt(img, 91, py - 2, IR, 2);
  rc(img, 92, py + d + 2, 2, 2, IR[3]); img.px(94, py + d + 2, IR[4]); img.px(92, py + d + 4, IR[2]);
  // the hot pipe's dust-browned top and rust at its belly
  for (let x = 4; x < 88; x++) if (H(x >> 2, 3, 5) > 0.7) img.px(x, py, DT[2]); for (let x = 6; x < 88; x += 1) if (H(x >> 1, 9, 5) > 0.82) img.px(x, py + d - 1, RU[0]);
});

// ---- 6. a column's bracket cap: the bearing plate under the beam, the capital block with its necking, a pierced spandrel either side
const bracketCap = D('ex_bracket_cap', "A column's bracket cap", 'wall', 62, 26, (img) => { const cx = 31, top = 0;
  painted(img, 0, top, 62, 4, { b: 2, seed: 2, dens: 0.18 });
  for (const sd of [-1, 1]) { for (let y = 4; y < 22; y++) for (let i = 0; i < 24; i++) { const x = sd < 0 ? cx - 6 - 1 - i : cx + 6 + i, X = 24 - i, r = Math.hypot(X - 0.5, y + 0.5 - 22); if (r < 20) continue;
      let t = 2; if (r < 21.2) t = 1; else if (r < 22.2) t = sd > 0 ? 3 : 2; if (y < 6) t = 3; img.px(x, y, idx(PW, t)); }
    // the piercing: a roundel ring with a leaf boss, a teardrop toward the plate
    const rx = sd < 0 ? cx - 15 : cx + 15, ry = 10; for (let y = ry - 4; y <= ry + 4; y++) for (let x = rx - 4; x <= rx + 4; x++) { const d = Math.hypot(x + 0.5 - rx, y + 0.5 - ry); if (d < 2.6) img.px(x, y, 0); else if (d < 3.6) img.px(x, y, idx(PW, litOf(x, y, rx, ry) > 0 ? 1 : 3)); }
    img.px(rx - 1, ry - 1, idx(PW, 2)); img.px(rx, ry - 1, idx(PW, 3)); img.px(rx - 1, ry, idx(PW, 1)); img.px(rx, ry, idx(PW, 2));
    const tx = sd < 0 ? cx - 22 : cx + 21; for (const [dx, dy] of [[0, 5], [1, 5], [0, 6], [1, 6], [1, 7]]) if (img.a(tx + dx, dy)) img.px(tx + dx, dy, 0); }
  // the capital block: a palm-leaf band, its necking ring
  box(img, cx - 6, 4, 12, 14, PW, 2, { hi: 1 }); for (let i = 0; i < 12; i += 3) { vl(img, cx - 6 + i, 6, 9, idx(PW, 1)); vl(img, cx - 4 + i, 6, 9, idx(PW, 3)); for (let j = 0; j < 2; j++) img.px(cx - 5 + i, 14 + j, idx(PW, 1)); }
  drum(img, cx - 5, 18, 10, 3, PW, 2); drum(img, cx - 4, 21, 8, 4, PW, 2, { top: false });
  flake(img, 0, 0, 62, 26, { seed: 31, dens: 0.14, cw: 4, ch: 3 }); for (const x of [4, 56]) bolt(img, x, 1, IR, 2); rustRun(img, cx + 3, 18, 4, { w2: false });
});

export const ITEMS = [doorFrame, cresting, gutter, edging, pipeRun, bracketCap];
