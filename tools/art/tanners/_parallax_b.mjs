// Tanners' Steps parallax, part B (opaque): the hide frames on a terrace edge, the lime-pit yard, the currier lane of stepped shop fronts, the dye-waste culvert,
// and two interiors (the dye cellar's brick arcade, the tannery shed of posts and beams). Roster in _parallax_a.mjs.
import * as P from './_parallax_kit.mjs';
const { K, W, strip, lane, at, hash, pn, mix, St, Ls, Dp, Ea, Wd, Ir, Cp, Gl, Fc, Bk, Rb, Lm, Bn, Mi, Cd, Fl, Fs, Hl, Po, DYE, rubble, terrace, tannery, house, flight, door, louvres, loftWall, stack, steam, hideFrame, hideHung, gable, eave, vent, hoist, coping, quoins, skeinPole, skeinRun, post, beam, brace, dyeHouse, crookLantern, barkStack, heap, pitKerb, render, brick, brickArch, boiler, weep, win, ember } = P;

// 7: hide frames along a terrace edge: the terrace's weeping retaining wall, on its coping a row of tall stretching frames of unequal width with hides laced in, a
// drying shed behind them; a flight up the wall from the lane; at the lane, hides over a rail; drying lofts in the haze above
export const hideFrames = strip(200, { shift: 30, clouds: [[54, 10, 8, 1.1]], stars: 26, starsY: 36 }, (ctx, H) => { const yb = H - 1, yE = 122;
  ctx.layer(0.74, (B) => { for (const [x0, w, n, sd] of [[10, 90, 2, 1], [140, 76, 1, 2], [250, 104, 2, 3], [400, 84, 1, 4]]) tannery(B, { x0, w, yb: yE - 10, g: 46, lofts: Array(n).fill(36), far: 2, roof: sd & 1 ? 'gable' : 'vent', rise: 18, seed: sd + 90 }); });
  ctx.layer(0.5, (B) => { for (const [x0, x1] of [[60, 230], [300, 470]]) { for (let x = x0; x <= x1 - 4; x += 56) post(B, x, yE - 80, x + 4, yE, { b: 1.5 }); post(B, x1 - 4, yE - 80, x1, yE, { b: 1.5 }); eave(B, x0 - 6, x1 + 6, yE - 86, 5); rubble(B, x0, yE - 80, x1, yE, { ref: yE, seed: x0, base: 1.4 }); } });
  ctx.layer(0.4, (B) => { terrace(B, 0, W, yE, H, { seed: 6, wstep: 44, wq: 0.3 });
    [[70, 128, 94, 1], [140, 206, 86, 2], [226, 284, 96, 3], [312, 384, 90, 4], [404, 462, 84, 5]].forEach(([a, b, h, sd]) => hideFrame(B, a, b, yE - h, yE, { seed: sd, foot: 10, b: sd === 3 ? 1.6 : 2 })); });
  ctx.layer(0.34, (B) => flight(B, 6, yb, 60, yE, { rise: 13, seed: 3, rh: 32 }));
  lane(ctx.T, 5, { seed: 11 }); });

// 8: the lime-pit yard behind its low wall: over the coping, lime heaps, pole-hooks standing in the pits, a sheer-legs hoist, the long beamhouse with its
// ridge vent and the kiln breathing steam far off;
// the yard wall of rubble with lime blooms under its weep-holes, a gateway (piers and a beam, 72 x 48 clear) showing the pit kerbs inside, a lime barrow
export const limeYard = strip(176, { shift: 200, clouds: [[50, 9, 12, 1.1]], stars: 24, starsY: 34 }, (ctx, H) => { const yb = H - 1, yw = yb - 50;
  ctx.layer(0.74, (B) => { for (const [x0, w, sd] of [[0, 100, 1], [130, 80, 2], [420, 92, 3]]) house(B, { x0, w, yb: yb - 30, g: 56, u: 0, far: 2, roof: 'gable', rise: 18, seed: sd + 110 }); });
  ctx.layer(0.58, (B) => { const kx = 440, kb = yb - 26; for (let y = kb - 100; y < kb; y++) { const q = (y - (kb - 100)) / 100, hw = 38 + q * 16; rubble(B, Math.round(kx - hw), y, Math.round(kx + hw), y + 1, { ref: kb, seed: 4, base: 2.2 }); }
    coping(B, kx - 40, kx + 40, kb - 104, 4); beam(B, kx - 46, kb - 110, kx + 46, kb - 106, { b: 1.8 }); for (const px of [kx - 46, kx - 6, kx + 42]) post(B, px, kb - 134, px + 4, kb - 110, { b: 1.6, seed: px }); beam(B, kx - 48, kb - 136, kx + 48, kb - 133, { b: 2 }); beam(B, kx - 46, kb - 123, kx + 46, kb - 121, { b: 1.6 }); B.L.push((T) => { for (let y = kb - 30; y < kb; y++) for (let x = kx - 12; x < kx + 12; x++) { const dy = kb - 18 - y; if (dy > 0 && Math.hypot(x + 0.5 - kx, dy) > 12) continue; T.px(x, y, y > kb - 8 ? at(Cp, 1.4) : at(Dp, 0.4)); } T.rect(kx - 4, kb - 5, 3, 2, Fl[1]); T.rect(kx + 2, kb - 4, 3, 2, Fl[0]); });
    steam(B, kx - 20, kb - 112, 50, { seed: 4, drift: 0.35, r0: 6, r1: 15, base: 3.3, R: St }); });
  // the beamhouse over the pits: long and low, rubble, a louvred ridge vent breathing the limes' damp
  ctx.layer(0.52, (B) => tannery(B, { x0: 140, w: 200, yb: yb - 24, g: 74, lofts: [], far: 1, roof: 'vent', vx: 0.45, wins: [[34, 'dark'], [96, 'shutter'], [166, 'dark', true]], seed: 61 }));
  ctx.layer(0.48, (B) => { for (const [cx, w, h, sd] of [[60, 70, 30, 1], [196, 90, 40, 2], [420, 80, 34, 3]]) heap(B, cx, yw + 8, w, h, { R: Lm, b: 1.6, seed: sd });
    for (const hx of [110, 256, 300, 470]) { B.seg(hx, yw + 4, hx + 10, yw - 64, (j) => (j === 0 ? Wd[3] : Wd[1]), 2); B.rect(hx + 9, yw - 68, 2, 5, Ir[3]); B.px(hx + 11, yw - 64, Ir[3]); }
    const sx = 360; P.K.brace(B, sx - 26, yw + 4, sx, yw - 74); P.K.brace(B, sx + 26, yw + 4, sx + 1, yw - 74); B.rect(sx - 3, yw - 78, 7, 5, Ir[2]); B.vline(sx, yw - 73, yw - 30, at(Rb, 2)); B.rect(sx - 2, yw - 30, 5, 3, Ir[3]); });
  ctx.layer(0.3, (B) => { rubble(B, 0, yw, W, yb, { ref: yb, seed: 8, base: 2.1 }); coping(B, 0, W, yw - 5, 5);
    for (let x = 18, i = 0; x < W; x += 44, i++) { if (x > 120 && x < 230) continue; const wy = yw + 18 + (i % 2) * 8; P.K.weep(B, x, wy, 8 + (i % 3) * 3, [Lm[0], Lm[1], Lm[2]], { seed: x }); }
    const gx = 176, gw = 56; for (const px of [gx - gw / 2 - 14, gx + gw / 2]) { rubble(B, px, yb - 86, px + 14, yb, { ref: yb, seed: px, base: 2.5 }); quoins(B, px, yb - 86, yb, 1); coping(B, px, px + 14, yb - 90, 4); }
    B.rect(gx - gw / 2, yw - 4, gw, yb - yw + 4, (x, y) => at(Dp, 0.4 + (y - yw) / 90)); beam(B, gx - gw / 2 - 16, yb - 82, gx + gw / 2 + 16, yb - 76, { b: 1.8 }); B.doors.push({ cx: gx, yb, w: gw, h: 76, kind: 'gate' });
    pitKerb(B, gx - gw / 2, gx + gw / 2, yb - 6, 10, { liquor: Lm[2] }); heap(B, gx + 10, yb - 16, 30, 10, { R: Lm, b: 2, seed: 7 });
    const bx = 250; beam(B, bx, yb - 26, bx + 40, yb - 20, { b: 1.8 }); heap(B, bx + 20, yb - 25, 36, 9, { R: Lm, b: 2.2, seed: 9 }); for (let yy = -7; yy <= 7; yy++) for (let xx = -7; xx <= 7; xx++) { const d = Math.hypot(xx, yy); if (d <= 7) B.px(bx + 8 + xx, yb - 8 + yy, d > 5.5 ? Ir[2] : d < 2 ? Ir[3] : at(Wd, 1.8)); } beam(B, bx + 40, yb - 24, bx + 62, yb - 20, { b: 1.6 }); post(B, bx + 34, yb - 20, bx + 37, yb, { b: 1.6 }); });
  lane(ctx.T, 4, { seed: 12, dye: Lm[1] }); });

// 9: the currier lane: shop fronts of curriers and cordwainers each a step higher than the last (16 px treads), wide shop openings with oak frames and stall
// boards (frames only), doorways 72 x 42, iron sign brackets with cut-iron boots and hides hung at 96; a long flight back down closes the loop
const shop = (B, x0, w, yb, o) => { const x1 = x0 + w, g = 92, u = o.u ?? 76, top = yb - g - 4 - u, sd = o.sd ?? 1; rubble(B, x0, top, x1, yb, { ref: yb, seed: sd, base: 2.1 }); quoins(B, x0, top, yb, 1); quoins(B, x1 - 1, top, yb, -1); coping(B, x0, x1, yb - g - 4, 3, { base: 2.8 });
  if (o.render) K.wash(B, x0 + 1, top, x1 - 1, yb - g - 4, { seed: sd });
  const sx = x0 + o.shop, sw = 52; B.rect(sx, yb - 74, sw, 40, (x, y) => at(Dp, 0.4 + (y - (yb - 74)) / 60)); for (const px of [sx - 5, sx + sw]) post(B, px, yb - 80, px + 5, yb - 26, { b: 1.7 }); beam(B, sx - 8, yb - 84, sx + sw + 8, yb - 76, { R: Cp, b: 0.9 }); B.hline(sx - 8, sx + sw + 7, yb - 84, at(Cp, 2));
  beam(B, sx - 6, yb - 34, sx + sw + 6, yb - 28, { b: 2 }); for (const bx2 of [sx + 4, sx + sw - 8]) { B.rect(bx2, yb - 28, 4, 8, at(Wd, 1.4)); } P.K.rubble(B, sx, yb - 28, sx + sw, yb, { ref: yb, seed: sd + 3, base: 1.8 });
  B.L.push((T) => { for (let k = 0; k < 4; k++) { const hx = sx + 6 + k * 12; T.rect(hx, yb - 70, 8, 14 + (k % 2) * 6, k % 3 === 1 ? at(Fc, 1.6) : at(P.Lt, 1.4 + (k & 1) * 0.6)); T.rect(hx + 6, yb - 68, 2, 12 + (k % 2) * 6, k % 3 === 1 ? Fc[2] : P.Lt[2]); T.hline(hx, hx + 7, yb - 70, Ir[2]); } });
  door(B, x0 + o.door, yb, { kind: o.dk ?? 'lintel' }); for (const [dx, kd] of o.wins ?? []) win(B, x0 + dx, top + 24, 24, 32, { kind: kd });
  eave(B, x0 - 4, x1 + 4, top - 5, 5); const sgx = x0 + o.sign; B.hline(sgx, sgx + 18, yb - 114, Ir[2]); B.seg(sgx + 1, yb - 106, sgx + 10, yb - 114, Ir[2]); B.vline(sgx + 15, yb - 113, yb - 110, Ir[3]);
  if (o.mark === 'boot') { B.rect(sgx + 11, yb - 110, 7, 10, Ir[1]); B.rect(sgx + 11, yb - 100, 12, 4, Ir[1]); B.hline(sgx + 11, sgx + 17, yb - 110, Ir[3]); B.hline(sgx + 18, sgx + 22, yb - 100, Ir[3]); }
  else { B.poly([[sgx + 8, yb - 110], [sgx + 22, yb - 110], [sgx + 24, yb - 104], [sgx + 21, yb - 98], [sgx + 9, yb - 98], [sgx + 6, yb - 104]], at(P.Lt, 2.4)); B.hline(sgx + 8, sgx + 21, yb - 110, at(P.Lt, 4)); } };
export const currierLane = strip(208, { shift: 70, clouds: [[46, 9, 14, 1.1]], stars: 26, starsY: 32 }, (ctx, H) => { const yb = H - 1;
  ctx.layer(0.74, (B) => { for (const [x0, w, sd, dy] of [[0, 120, 1, 0], [128, 100, 2, 16], [236, 120, 3, 32], [364, 140, 4, 8]]) house(B, { x0, w, yb: yb - 44 - dy, g: 60, u: 50, far: 2, roof: sd & 1 ? 'gable' : 'eave', rise: 20, seed: sd + 130 }); });
  ctx.layer(0.3, (B) => { const L = [[0, 128, 0], [128, 132, 16], [260, 124, 32]]; for (const [x0, w, dy] of L) { if (dy) { rubble(B, x0, yb - dy, x0 + w, yb, { ref: yb, seed: x0, base: 2 }); B.hline(x0, x0 + w - 1, yb - dy, Ls[5]); B.hline(x0, x0 + w - 1, yb - dy + 1, Ls[4]); } }
    shop(B, 4, 122, yb, { shop: 10, door: 92, sign: 70, mark: 'boot', wins: [[36, 'dark'], [94, 'shutter']], sd: 3 });
    shop(B, 132, 124, yb - 16, { shop: 64, door: 30, sign: 50, mark: 'hide', render: true, wins: [[30, 'dark'], [90, 'dark']], sd: 4 });
    shop(B, 262, 120, yb - 32, { shop: 10, door: 90, sign: 70, mark: 'boot', u: 70, wins: [[40, 'shutter'], [96, 'dark']], sd: 5 }); });
  ctx.layer(0.34, (B) => flight(B, 510, yb, 384, yb - 32, { rise: 16, seed: 9, rh: 34, every: 1, foot: yb }));
  ctx.layer(0.34, (B) => { flight(B, 118, yb, 134, yb - 16, { rise: 16, seed: 6, rail: false }); flight(B, 250, yb - 16, 266, yb - 32, { rise: 16, seed: 7, rail: false, foot: yb }); });
  lane(ctx.T, 4, { seed: 13 }); });

// 10: the dye-waste culvert: a high retaining wall weeping dye, two arched outfalls of rough voussoirs pouring dull dye in banded falls into the stone channel at
// its foot (the water level, foam where it lands), a flight up the wall beside the great arch with its rail, houses on the terrace above in the haze
const outfall = (B, cx, yb, w, h, dye, o = {}) => { const hw = w / 2, inv = yb - (o.inv ?? 22), spring = inv - h + hw; for (let y = inv - h - 10; y < inv + 2; y++) for (let x = Math.round(cx - hw - 10); x < cx + hw + 10; x++) { const dx = x + 0.5 - cx, dy = spring - y, r = Math.hypot(dx, dy); const inA = dy > 0 ? r <= hw : Math.abs(dx) <= hw, ring = dy > 0 ? r <= hw + 10 : Math.abs(dx) <= hw + 6;
    if (inA && y < inv) B.px(x, y, at(Dp, 0.1 + (y - (inv - h)) / h * 0.5)); else if (ring && !inA && y < spring + 2) { const ang = Math.atan2(dx, dy), k = Math.round(ang * (hw + 5) / 7), seam = Math.abs(ang * (hw + 5) / 7 - k) < 0.12 || r > hw + 9; B.px(x, y, seam ? Ls[1] : at(Ls, 3.2 + (k & 1 ? 0.5 : -0.2) + (dx > hw * 0.4 ? 0.5 : 0))); } }
  B.rect(Math.round(cx - hw - 4), inv, w + 8, 3, (x, y) => (y === inv ? Ls[5] : Ls[3])); const fw = Math.round(w * 0.5), fx = Math.round(cx - fw / 2);
  B.L.push((T) => { for (let x = Math.round(cx - hw + 1); x < cx + hw - 1; x++) for (let y = inv - 5; y < inv; y++) T.px(x, y, y === inv - 5 ? dye[1] : dye[0]); P.fall(T, fx, fx + fw, inv - 4, yb - 10, dye, { seed: cx, taper: 6 });
    for (let x = fx - 4; x < fx + fw + 4; x++) { const th = 2 + Math.round(2 * pn(x, 4, cx)); for (let j = 0; j < th; j++) T.px(x, yb - 11 - j, j === th - 1 ? at(Cd, 3) : at(Cd, 2)); } }); };
export const culvert = strip(192, { shift: 150, clouds: [[44, 9, 15, 1.1]], stars: 24, starsY: 30 }, (ctx, H) => { const yb = H - 1, yT = 70;
  ctx.layer(0.74, (B) => { for (const [x0, w, sd] of [[0, 90, 1], [110, 110, 2], [250, 70, 3], [340, 120, 4]]) house(B, { x0, w, yb: yT, g: 56, u: 0, far: 2, wins: [[w >> 1, 'dark', sd === 2]], roof: sd & 1 ? 'gable' : 'eave', rise: 16, seed: sd + 140 }); });
  ctx.layer(0.42, (B) => { terrace(B, 0, W, yT, H, { seed: 12, wstep: 36, wq: 0.32, dyes: ['murrey', 'madder', 'woad'] }); // the terrace rail, broken over the stair head between two stone newels with weathered caps (he steps up off the top tread through the gap)
    const g0 = 276, g1 = 298, inG = (x) => x > g0 && x < g1 + 4; for (let x = 0; x < W; x += 6) if (!inG(x) && !inG(x + 4)) B.vline(x, yT - 26, yT - 1, at(Ir, 2)); for (let x = 0; x < W; x++) if (!inG(x)) { B.px(x, yT - 27, at(Ir, 3)); B.px(x, yT - 26, at(Ir, 1.6)); }
    for (const nx of [g0 - 4, g1]) { for (let y = yT - 32; y < yT; y++) for (let i = 0; i < 6; i++) B.px(nx + i, y, y < yT - 29 ? (y === yT - 32 ? Ls[5] : at(Ls, i > 3 ? 4 : 3)) : i === 5 ? at(Ls, 3.6) : i === 0 ? Ls[1] : at(Ls, 2.6 + (((y - yT) >> 2) & 1 ? 0.4 : 0))); B.hline(nx - 1, nx + 6, yT - 29, at(Ls, 3.4)); }
    outfall(B, 150, yb, 60, 52, [P.CPo[0], P.CPo[1], P.CPo[2]], { inv: 44 }); outfall(B, 360, yb, 40, 36, DYE.woad, { inv: 38 });
    for (let x = 0; x < W; x++) for (let y = yb - 14; y < yb - 10; y++) B.px(x, y, y === yb - 14 ? at(P.Po, 2.6 + ((x >> 3) & 1) * 0.6) : at(P.Po, 1.6)); });
  ctx.layer(0.34, (B) => flight(B, 196, yb - 10, 292, yT, { rise: 14, seed: 5, rh: 32, foot: yb - 10 }));
  ctx.layer(0.26, (B) => { for (let x = 0; x < W; x++) for (let y = yb - 10; y < yb; y++) { const j = y - (yb - 10), blk = ((x + 3) % 16 === 0); B.px(x, y, j === 0 ? Ls[5] : j === 1 ? Ls[4] : blk || y === yb - 1 ? Ls[1] : at(Ls, 2.6 + (hash(x >> 4, 3, 2) > 0.7 ? 0.5 : 0))); } });
  lane(ctx.T, 3, { seed: 14 }); });

// ---- interiors: no sky; the back is painted by so.interior and every layer is fogged toward the cellar's own dark --------------------------------------------------
const DARK = mix(Dp[1], Dp[2], 0.5);
// 11: the dye cellar: a RUBBLE arcade of segmental arches on square rubble piers (bays of unequal width), each arch a ring of voussoirs 9 deep springing from
// moulded imposts, rubble spandrels to the vault; the bay backs (the cellar's far wall, a lead pipe run along it) two steps darker; brick only in the coppers'
// settings; stone dye vats; skeins on poles under the arches (88 clear); the steam over the fired copper a dithered haze lifting what it passes over
const haze = (T, cx, y0, y1, w0, w1, d0, sd) => { for (let y = y0; y < y1; y++) { const q = (y1 - y) / (y1 - y0), hw = w0 + (w1 - w0) * q, ax = cx + Math.sin(y / 13 + sd) * 4 * q + q * q * 10;
    for (let x = Math.floor(ax - hw); x <= ax + hw; x++) { const u = Math.abs(x + 0.5 - ax) / hw, d = (1 - u * u) * d0 * (q < 0.15 ? q / 0.15 : 1 - Math.max(0, q - 0.75) * 2.2) * (0.75 + 0.5 * P.pn(x + y * 3, 16, sd)); if (d > 0.5 || (d > 0.25 && (y & 1) === 0 && P.hash(Math.floor((((x + (y * 23) % 16) % 512) + 512) % 512 / 16), y, 41) < (d - 0.25) * 4)) T.px(x, y, K.lit(T.get(x, y), 1));   /* a flat lift, level wisps at its edge */ } } };
export const dyeCellar = strip(192, { fogTo: DARK, foot: true, interior: (T, H) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1 + (y > H * 0.6 ? 0.5 : 0))); } }, (ctx, H) => { const yb = H - 1, piers = [0, 140, 270, 400], pw = 20, imp = 52, rise = 30, ring = 9;
  ctx.layer(0.55, (B) => { rubble(B, 0, 0, W, yb, { ref: yb, seed: 21, base: 0.9, cool: 0.4 }); for (let x = 0; x < W; x++) for (let y = 62; y < 68; y++) B.px(x, y, y === 62 ? at(Ir, 3) : y === 67 ? Ir[0] : at(Ir, 1.8 + ((x % 40) < 3 ? 0.8 : 0))); for (const vx of [90, 330]) { B.rect(vx - 4, 58, 8, 14, Ir[2]); B.hline(vx - 6, vx + 5, 56, Ir[3]); } });
  ctx.layer(0.3, (B) => { const G = new K.Cv(W, H, true); rubble(G, 0, 0, W, yb + 1, { ref: yb, seed: 23, base: 2.2, cool: 0.3 });
    for (let i = 0; i < piers.length; i++) { const a = piers[i], x0 = a + pw, x1 = i === piers.length - 1 ? W + piers[0] : piers[i + 1], hw = (x1 - x0) / 2, cx = x0 + hw, sy = imp - 5, Rr = (hw * hw + rise * rise) / (2 * rise), cy = sy - rise + Rr;
      // the pier: rubble, its left arris in shadow and right lit, then the impost (lit top, face, drip shadow) standing out 3 each side
      for (let y = 0; y < yb; y++) for (let x = a; x < a + pw; x++) B.px(x, y, x === a ? K.lit(G.get(x, y), -1) : x === a + pw - 1 ? K.lit(G.get(x, y), 1) : G.get(x, y));
      for (let y = sy; y < imp; y++) for (let x = a - 3; x < a + pw + 3; x++) B.px(x, y, y === sy ? Ls[5] : y === imp - 1 ? Ls[1] : at(Ls, 3.1 + (x >= a + pw + 1 ? 0.6 : 0) + (y === sy + 1 ? 0.4 : 0)));
      // the arch: the spandrel rubble outside the ring, the ring of voussoirs (radial joints every ~8 px of its mid-line, the key a step lighter, the intrados
      // arris lit), and the opening under it left clear for the bay back
      for (let x = x0; x < x1; x++) for (let y = 0; y < sy; y++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, r = Math.hypot(dx, dy);
        if (r < Rr && dy < 0) continue; if (r >= Rr + ring || dy >= 0) { B.px(x, y, G.get(x, y)); continue; }
        const s = Math.atan2(dx, -dy) * (Rr + ring / 2), k = s / 8, kk = Math.round(k), seam = Math.abs(k - kk) < 0.13 || r >= Rr + ring - 1, key = Math.abs(dx) < 4.5;
        B.px(x, y, seam ? Ls[1] : at(Ls, 3 + ((Math.floor(k) & 1) ? 0.4 : -0.1) + (key ? 0.6 : 0) + (r < Rr + 1.3 ? 0.9 : 0) + (dx > hw * 0.35 ? 0.4 : 0))); }
      // a shadow along the soffit inside the ring (the arch's depth)
      for (let x = x0; x < x1; x++) { const dx = x + 0.5 - cx; if (Math.abs(dx) >= Rr) continue; const yi = Math.ceil(cy - Math.sqrt(Rr * Rr - dx * dx)); for (let y = Math.max(0, yi); y < Math.min(sy + 2, yi + 3); y++) B.px(x, y, Dp[0]); } } });
  ctx.layer(0.22, (B) => { boiler(B, 79, yb, 70, 42, { fire: true, seed: 2 });
    for (const [cx, w] of [[205, 64], [462, 60]]) { rubble(B, cx - w / 2, yb - 36, cx + w / 2, yb, { ref: yb, seed: cx, base: 2.4 }); B.rect(cx - w / 2 - 2, yb - 40, w + 4, 4, (x, y) => (y === yb - 40 ? Ls[5] : Ls[3])); B.hline(cx - w / 2 + 2, cx + w / 2 - 3, yb - 41, at(Gl, 1)); beam(B, cx - w / 2, yb - 45, cx, yb - 41, { b: 1.8 }); }
    boiler(B, 336, yb, 64, 40, { fire: false, seed: 3 }); skeinRun(B, 150, 262, yb - 112, { dyes: ['woad', 'undyed'], seed: 2, len: 22 }); skeinRun(B, 410, 506, yb - 108, { dyes: ['madder'], seed: 3, len: 24 });
    B.L.push((T) => { haze(T, 84, 0, yb - 58, 7, 46, 0.62, 1); haze(T, 340, 10, yb - 56, 5, 30, 0.34, 4); }); });
  });

// 12: the tannery shed: oak posts on stone pads with knee braces to the tie beams, a louvred clerestory letting the moon in through its slats, hides over poles
// (lowest edge 88 over the floor), a row of tanning pits in their stone kerbs with a plank and a pole-hook, a fleshing beam, the rubble back wall
export const tanneryHall = strip(224, { fogTo: DARK, interior: (T, H) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) T.px(x, y, at(Dp, 1)); } }, (ctx, H) => { const yb = H - 1;
  ctx.layer(0.5, (B) => { rubble(B, 0, 40, W, yb, { ref: yb, seed: 31, base: 1.6, cool: 0.35 }); louvres(B, 0, 10, W, 38, { pitch: 5, hides: 0, b: 1, seed: 5 }); B.L.push((T) => { for (let y = 10; y < 38; y++) for (let x = 0; x < W; x++) if ((y - 10) % 5 === 4 && pn(x, 64, 3) > 0.45) T.px(x, y, at(St, 3 + (pn(x, 16, 5) > 0.6 ? 1 : 0))); }); beam(B, 0, 4, W, 10, { b: 1.4 }); beam(B, 0, 38, W, 44, { b: 1.4 }); });
  ctx.layer(0.28, (B) => { for (const px of [20, 148, 276, 404]) { post(B, px, 44, px + 8, yb - 6, { b: 1.7, seed: px }); B.rect(px - 3, yb - 6, 14, 6, (x, y) => (y === yb - 6 ? Ls[5] : at(Ls, 2.6))); brace(B, px + 8, 72, px + 30, 50); brace(B, px, 72, px - 22, 50); }
    beam(B, 0, 44, W, 52, { b: 1.8 }); for (const [a, b, y, sd] of [[28, 148, 74, 1], [156, 276, 82, 2], [284, 404, 70, 3], [412, 532, 78, 4]]) { beam(B, a, y - 3, b, y, { b: 1.8 }); for (let x = a + 4 + (sd % 2) * 8, k = 0; x < b - 28; k++) { const hw = 24 + Math.floor(hash(k, sd, 3) * 10), hh = Math.min(yb - 88 - y - 8, 30 + Math.floor(hash(k, sd, 4) * 14)), tan = hash(k, sd, 5) > 0.62; hideHung(B, x, y, hw, hh, { seed: sd * 10 + k, R: tan ? P.Lt : Fc, b: tan ? 2.6 : 1.7 }); x += hw + 18 + Math.floor(hash(k, sd, 6) * 10); } } });
  ctx.layer(0.2, (B) => { pitKerb(B, 40, 136, yb, 14, { liquor: at(Rb, 1), plank: [60, 110] }); pitKerb(B, 168, 262, yb, 14, { liquor: at(Rb, 1.4), hook: 236 }); pitKerb(B, 420, 506, yb, 14, { liquor: at(Rb, 1) });
    const fx = 300; B.seg(fx, yb - 22, fx + 64, yb - 38, (j) => at(Wd, j === 0 ? 3 : j < 4 ? 2 : 1), 6); for (const lx of [fx + 6, fx + 50]) post(B, lx, yb - 30 - (lx - fx) / 4, lx + 4, yb, { b: 1.6 }); hideHung(B, fx + 30, yb - 36, 20, 14, { seed: 7 }); });
  });

export const ITEMS = [
  { k: 'par_hide_frames', title: 'A terrace edge lined with tall hide-stretching frames over its weeping retaining wall, a flight up to it', paint: hideFrames },
  { k: 'par_lime_yard', title: 'A lime-pit yard behind a rubble wall: a gateway onto the pit kerbs, lime heaps, pole-hooks, sheer-legs, the kiln steaming', paint: limeYard },
  { k: 'par_currier_lane', title: "A stepped lane of curriers' and cordwainers' shop fronts, each a step higher, signs at 96, a flight back down", paint: currierLane },
  { k: 'par_culvert', title: 'The dye-waste culvert: arched outfalls in a weeping retaining wall pour dull dye into the channel, a stair beside', paint: culvert },
  { k: 'par_dye_cellar', title: "Interior: a dye cellar's rubble arcade on voussoir rings, coppers in brick settings and stone vats in its bays, skeins under the arches, steam haze under the vault", paint: dyeCellar },
  { k: 'par_tannery_hall', title: 'Interior: a tannery shed of posts and beams, hides over poles, pit kerbs and a fleshing beam, a louvred clerestory', paint: tanneryHall },
];
