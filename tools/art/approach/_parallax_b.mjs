// The Castle Approach parallax, part B (opaque 5..8): the gate yard's curtain with its pavise line and crossbow gallery, the Castle Gate's outer barbican, the toll terrace
// and the road's guard line. Near layers at Straker's scale (doorways 64..72 x 40..42, pavises 46 x 26, the toll bar's pivot at 58 (raised open), lantern bottoms at 88+); the castle looms over each.
import * as P from './_parallax_kit.mjs';
const { W, strip, clouds, mist, castle, castleLights, basalt, cyclo, coping, pole, banner, pavise, coals, pane, pn, wrapd, hash, at, lit, Dp, St, Cd, Cp, BS, CY, Ir, Bk, Wd } = P;

// a square window in black stone: a monolithic lintel over it, a stone sill, a mullion; a dim lit pane if `lt`
export function lwin(B, cx, y0, w = 22, h = 28, lt = false) { const x0 = Math.round(cx - w / 2); P.mono(B, x0 - 4, y0 - 7, x0 + w + 4, y0, { R: CY, t: 2.6, seed: cx }); P.mono(B, x0 - 3, y0 + h, x0 + w + 3, y0 + h + 4, { R: CY, t: 2.4, seed: cx + 1 });
  B.rect(x0, y0, w, h, Dp[0]); B.rect(x0 + 1, y0 + 2, w - 2, h - 2, Dp[1]); B.rect(Math.round(cx) - 1, y0, 3, h, at(CY, 2.4)); B.vline(Math.round(cx) + 1, y0, y0 + h - 1, at(CY, 3.4));
  if (lt) B.L.push((T) => { const ww = (w >> 1) - 3; for (const xx of [x0 + 1, Math.round(cx) + 2]) { T.rect(xx, y0 + 3, ww, h - 5, Wd[2]); T.rect(xx, y0 + h - 7, ww, 4, Wd[1]); T.rect(xx + 1, y0 + 4, 2, 3, Wd[3]); } }); }
// a milestone: a round-headed post stone with the leagues to the gate cut in it (roman numerals as cut strokes), its foot at (cx, yb)
// a MILESTONE: a squared stone shaft under a GABLED head (lit right slope, an apex stone), the numeral cut in it, on a footing
export function milestone(B, cx, yb, h = 30, w = 18, num = 'IV') { const x0 = Math.round(cx - w / 2), hw = w / 2, gh = Math.round(hw * 0.75), ys = yb - h;
  for (let y = ys - gh; y < yb; y++) for (let x = x0; x < x0 + w; x++) { const dy = ys - y; if (dy > 0 && Math.abs(x + 0.5 - cx) > hw * (1 - dy / (gh + 0.5))) continue; const u = (x - x0) / w;
    let v = 2.5 + (u > 0.72 ? 1 : u < 0.15 ? -0.8 : 0); if (dy > 0) { const e = hw * (1 - dy / (gh + 0.5)) - Math.abs(x + 0.5 - cx); v = e < 1.5 ? (x + 0.5 > cx ? 4.2 : 3.2) : 2.9; } else if (dy === 0) v = 1.4; B.px(x, y, at(CY, v)); }
  B.rect(Math.round(cx) - 1, ys - gh - 1, 3, 2, at(CY, 4));   let x = Math.round(cx - num.length * 2.5) + 1, y = yb - h + 2; for (const ch of num) { if (ch === 'I') { B.rect(x, y, 2, 8, Dp[0]); B.vline(x + 2, y, y + 7, at(CY, 3.6)); x += 4; } else if (ch === 'V') { for (let j = 0; j < 8; j++) { B.px(x + Math.floor(j / 2.7), y + j, Dp[0]); B.px(x + 5 - Math.floor(j / 2.7), y + j, Dp[0]); } x += 7; } else if (ch === 'X') { for (let j = 0; j < 8; j++) { B.px(x + Math.floor(j * 5 / 7), y + j, Dp[0]); B.px(x + 5 - Math.floor(j * 5 / 7), y + j, Dp[0]); } x += 7; } }
  B.rect(x0 - 2, yb - 3, w + 4, 3, at(CY, 2)); B.hline(x0 - 2, x0 + w + 1, yb - 3, at(CY, 3.4)); }
// stoop steps OUTSIDE the jambs of a doorway: n steps of rise 5 on each side
export const steps = (B, x0, x1, yb, n = 2, d = 8) => { for (let i = 0; i < n; i++) { for (const [a, b] of [[x0 - d * (n - i), x0], [x1, x1 + d * (n - i)]]) P.mono(B, a, yb - 5 * (i + 1), b, yb - 5 * i, { R: CY, t: 2.3 + i * 0.3, seed: a + i }); } };
// a horn lantern hung from an iron bracket out of a wall at x (side 1 right, -1 left): the lantern's bottom at yb (>= 88 over the road)
export function bracketLamp(B, x, yb, side = 1) { const ya = yb - 20; for (let i = 0; i < 14; i++) { B.px(x + side * i, ya, Ir[3]); B.px(x + side * i, ya + 1, Ir[1]); } for (let k = 0; k < 7; k++) B.px(x + side * (k + 1), ya + 2 + k, Ir[1]); P.lantern(B, x + side * 11, ya + 2, { w: 7, h: 12, lit: 2.4 }); B.L.push((T) => { T.rect(x + side * 11 - 2, ya + 6, 2, 5, Wd[3]); T.rect(x + side * 11 + 1, ya + 6, 1, 5, Wd[2]); }); }

// ---- the landmarks shared with the bgobj (one landmark, one design) ----------------------------------------------------------------------------------------------------
// a DRUM TOWER of the outer barbican: a battered cyclopean base (yB..yb), the drum of cyclopean work shaded round with three bands of black rock-faced basalt, a spiked
// coping, a tall cone of slab courses with the flame horns in iron on its finial, a lit window, two slits and a long banner down its face. sd 1 the left tower, 2 the right.
export function drumTower(B, cx, yb, top, sd, o = {}) { const w = o.w ?? 76, x0 = cx - w / 2, yB = o.yB ?? yb - 54, side = sd === 1 ? 1 : -1;
  P.cyclo(B, x0 - 10, yB, x0 + w + 10, yb, { sz: 24, szy: 16, seed: 50 + sd, base: 2.2, mask: (x, y) => Math.abs(x + 0.5 - cx) < w / 2 + (y - yB) / (yb - yB) * 10, vol: (x) => { const u = (x - x0 + 10) / (w + 20); return u < 0.2 ? -1 : u > 0.78 ? 1.1 : u > 0.55 ? 0.4 : 0; } });
  P.drumWall(B, cx, w, top, yB - 4, { seed: 60 + sd, t: o.t ?? 2.1 });   // black rock-faced gate-stone round the drum, its blocks narrowing to both edges
  for (let x = x0 - 2; x < x0 + w + 2; x++) for (let y = yB - 4; y < yB + 1; y++) B.px(x, y, y === yB - 4 ? at(CY, 3.6) : y === yB ? Dp[0] : at(CY, 2.4 + P.drumBand((x + 0.5 - cx) / (w / 2 + 2)) * 0.8 - (y - yB + 4) * 0.2));
  P.coping(B, x0 - 5, x0 + w + 5, top - 7, 7, { R: CY, seed: 70 + sd, bw: 16 }); P.spikes(B, x0 - 4, x0 + w + 4, top - 7, { pitch: 6, h: 8, dull: true });
  P.cone(B, cx, top - 15, w / 2 + 3, 47, { t: o.ct ?? 2.6 }); for (let x = x0 - 3; x < x0 + w + 3; x++) B.px(x, top - 15, Dp[0]);
  B.rect(cx - 1, top - 72, 2, 10, Ir[2]); P.horns(B, cx, top - 80, 0, Ir[2], Ir[4]);
  lwin(B, cx + side * 12, top + 46, 14, 22, sd === 2); for (const sy of [top + 22, yB - 50]) B.rect(cx - 2 - side * 18, sy, 4, 16, Dp[0]);
  const bx = sd === 1 ? x0 + w - 30 : x0 + 6; B.rect(bx - 3, top + 2, 3, 3, Ir[2]); B.rect(bx + 24, top + 2, 3, 3, Ir[3]); banner(B, bx, top + 6, 24, o.bl ?? 104, { tail: 'swallow', dull: 0.8, seed: sd + 4, folds: 3 }); }
// the GATE BLOCK between the drums: black rock-faced gate-stone with a spiked coping, the trilithon gate (64 x 100) with its relieving triangle, two banners on rods
export function gateBlock(B, gx, yb, top) { P.rockface(B, gx - 66, top, gx + 66, yb - 44, { seed: 7, bw: 46, t: 2.2, ref: yb - 44 }); cyclo(B, gx - 66, yb - 44, gx + 66, yb, { sz: 30, szy: 20, seed: 9, base: 2.1, ref: yb });
  P.coping(B, gx - 70, gx + 70, top - 6, 6, { R: CY, seed: 8, bw: 24 }); P.spikes(B, gx - 70, gx + 70, top - 6, { pitch: 6, h: 8, dull: true });
  P.trilithon(B, gx, yb, { w: 64, h: 100, j: 14, lh: 18, th: 34, R: CY });
  for (const [bx, sd] of [[gx - 52, 1], [gx + 30, 2]]) { B.rect(bx - 3, top + 10, 3, 3, Ir[2]); B.rect(bx + 22, top + 10, 3, 3, Ir[3]); banner(B, bx, top + 14, 22, 62, { tail: 'swallow', dull: 0.7, seed: sd }); } }
// the black-stone TOLL HOUSE: rock-faced walls hx0..hx1 from the eave down to the terrace (ter - 5), a flat stone gable of slab courses, a chimney, the trilithon door
// (42 x 72) with steps outside its jambs, a lit window, a lantern on a bracket (bottom 90 over the floor), the notice board of the Gate
export function tollHouse(B, hx0, hx1, ter, eave) { const mx = (hx0 + hx1) / 2, f = ter - 5;
  P.rockface(B, hx0, eave, hx1, f - 26, { seed: 83, bw: 30, t: 2.0, ref: f - 26 }); cyclo(B, hx0, f - 26, hx1, f, { sz: 24, szy: 15, seed: 85, base: 2.1, ref: f }); for (let y = eave; y < f; y++) { B.px(hx1 - 1, y, at(BS, 4.2)); B.px(hx0, y, Dp[0]); }
  P.gable(B, hx0 - 8, hx1 + 8, eave + 1, 52, { t: 2.0 }); B.rect(Math.round(mx) - 4, eave - 30, 8, 10, Dp[0]); B.rect(Math.round(mx) - 3, eave - 28, 6, 8, Dp[1]);   // the gable end, a vent in it
  const cx = hx0 + 124; P.rockface(B, cx, eave - 64, cx + 18, eave - 20, { seed: 84, bw: 18, t: 2.2 }); P.mono(B, cx - 3, eave - 68, cx + 21, eave - 64, { R: CY, t: 2.8 });
  const dx = hx0 + 44; P.trilithon(B, dx, f, { w: 42, h: 72, j: 9, lh: 12, th: 20, R: CY }); steps(B, dx - 30, dx + 30, f, 1, 7);
  lwin(B, hx0 + 122, f - 78, 24, 30, true); bracketLamp(B, hx1, f - 90, 1);
  const nb = hx0 + 84; B.rect(nb, ter - 60, 16, 20, at(Wd, 2)); B.hline(nb, nb + 15, ter - 60, Wd[4]); for (const [yy, ww] of [[ter - 56, 10], [ter - 52, 12], [ter - 48, 8]]) B.rect(nb + 3, yy, ww, 1, Wd[1]); B.rect(nb - 2, ter - 61, 2, 2, Ir[2]); B.rect(nb + 16, ter - 61, 2, 2, Ir[3]); }
// the TOLL BAR (the same design as lg_toll_bar): a bascule standing OPEN. A tarred square beam bound with iron bands, pinned in an iron fork on a cyclopean pier and
// thrown up at 35 degrees, its short arm down over the pier's lower stage where the iron basket of stones has come to rest, the pull chain made fast on a cleat;
// across the road the rest post stands empty, its crutch open. The beam is rasterised along its axis pixel by pixel (never a rotated bitmap).
export function tollBar(B, px, yb, len = 140) { const A = 35 * Math.PI / 180, dx = Math.cos(A), dy = -Math.sin(A), L1 = 30, L2 = Math.min(118, len - 20), PY = yb - 57.5, PX = px + 0.5;
  cyclo(B, px - 32, yb - 28, px - 8, yb, { sz: 12, szy: 9, seed: 37, base: 2.1, ref: yb });   // the lower stage, where the counterweight rests
  cyclo(B, px - 9, yb - 52, px + 10, yb, { sz: 14, szy: 10, seed: 31, base: 2.3, ref: yb, mask: (x, y) => Math.abs(x + 0.5 - px) < 9.5 - (y - (yb - 52)) * 0.02 + 0 });
  P.mono(B, px - 11, yb - 56, px + 12, yb - 52, { R: CY, t: 2.9, seed: 8 }); B.hline(px - 32, px - 9, yb - 29, at(CY, 3.6));
  // the beam: tarred black, its top face catching the moon, iron bands, an iron shoe on the tip; thinning from 7 to 5 along the long arm
  const th = (u) => (u < 0 ? 7 : 7 - 2 * u / L2), bands = [-26, -12, 9, 34, 60, 86, 110].filter((b) => b < L2 - 6);
  for (let y = Math.floor(PY - L2 * 0.6) - 6; y < PY + L1 * 0.6 + 6; y++) for (let x = Math.floor(PX - L1 * dx) - 6; x < PX + L2 * dx + 6; x++) { const rx = x + 0.5 - PX, ry = y + 0.5 - PY, u = rx * dx + ry * dy, v = -rx * dy + ry * dx, t = th(u);
    if (u < -L1 || u > L2 || Math.abs(v) > t / 2) continue; const vt = v + t / 2, top = vt < 1.2, bot = vt > t - 1.2, band = bands.some((b) => u >= b && u < b + 3);
    let c; if (u > L2 - 4 || u < -L1 + 3 || band) c = top ? Ir[4] : bot ? Ir[1] : Ir[2]; else if (top) c = Bk[3]; else if (bot) c = Dp[0]; else c = vt < 2.4 ? Bk[2] : Bk[1];
    B.px(x, y, c); }
  // the fork: an iron cheek on the cap in front of the beam, the pivot pin
  for (let y = yb - 64; y < yb - 55; y++) for (let x = px - 4; x <= px + 4; x++) { if (y < yb - 60 && Math.hypot(x + 0.5 - PX, y + 0.5 - (yb - 60)) > 4.6) continue; B.px(x, y, x === px + 4 ? Ir[4] : x === px - 4 ? Ir[1] : Ir[2]); }
  B.px(px, yb - 59, Dp[0]); B.px(px + 1, yb - 60, Ir[4]);
  // the counterweight: an iron basket of stones on two straps from the short arm, come down to rest on the lower stage
  for (let k = 0; k < 6; k++) { const sx = px - 28 + k * 3.2, sy = yb - 35 + (k & 1) * 2; P.mono(B, Math.round(sx), sy, Math.round(sx) + 4, sy + 4, { R: CY, t: 2.4 + (k % 3) * 0.3, seed: k + 40 }); }
  for (const y of [yb - 38, yb - 30]) for (let x = px - 29; x <= px - 11; x++) B.px(x, y, y === yb - 38 ? Ir[4] : Ir[2]); for (const x of [px - 29, px - 20, px - 11]) for (let y = yb - 38; y <= yb - 30; y++) B.px(x, y, x === px - 11 ? Ir[4] : Ir[2]);
  for (const x of [px - 26, px - 14]) { const y0 = Math.round(PY + (x + 0.5 - PX) * (dy / dx) + 3.4); for (let y = y0; y < yb - 38; y++) { B.px(x, y, Ir[2]); B.px(x + 1, y, Ir[3]); } }
  // the pull chain from the long arm, made fast on a cleat in the pier's face
  { const cx = px + 13, y0 = Math.round(PY + (cx + 0.5 - PX) * (dy / dx) + 4); for (let y = y0; y < yb - 26; y++) B.px(cx, y, (y - y0) % 3 === 2 ? Ir[1] : Ir[3]); B.rect(cx - 3, yb - 26, 5, 2, Ir[3]); B.hline(cx - 3, cx + 1, yb - 26, Ir[4]); }
  // the rest post across the road: a squared post on a footing stone, its iron crutch open and EMPTY
  const rx = px + len; P.mono(B, rx - 7, yb - 5, rx + 8, yb, { R: CY, t: 2.5, seed: 9 });
  for (let y = yb - 38; y < yb - 5; y++) for (let i = 0; i < 6; i++) B.px(rx - 3 + i, y, i === 0 ? Dp[0] : i === 5 ? at(Wd, 2.6) : i === 4 ? at(Wd, 2) : at(Bk, 2)); B.rect(rx - 3, yb - 14, 6, 2, Ir[2]);
  B.hline(rx - 4, rx + 3, yb - 39, Ir[3]); B.hline(rx - 4, rx + 3, yb - 38, Ir[1]); for (let y = yb - 46; y < yb - 39; y++) { B.px(rx - 4, y, Ir[2]); B.px(rx + 3, y, Ir[4]); } }

// 5: the gate yard's curtain: black rock-faced gate-stone below, the wall-walk's coping with a LINE OF PLANTED PAVISES along it, behind them the crossbow gallery (square
// embrasures under a slab roof bristling with spikes), long banners on rods down the curtain, a postern of black voussoirs with its steps, the castle's towers over all
export const gateCurtain = strip(240, { top: 0.4, bot: 3.8, stars: 10, starsY: 20 }, (ctx, H, T) => {
  P.shelf(T, 60, 300, 26, 8, { seed: 3, base: 0.3 });   const walk = 118, gal = 34, yb = H - 6;
  ctx.layer(0.36, (B) => { P.rockface(B, 0, gal, W, walk - 4, { seed: 9, bw: 34, t: 2.1, period: W }); for (let x = 0; x < W; x++) B.px(x, gal, St[4]);
    P.coping(B, -2, W + 2, gal - 6, 6, { R: CY, bw: 30, seed: 4 }); P.spikes(B, 0, W, gal - 6, { pitch: 7, h: 8 });
    for (let x = 18, i = 0; x < W - 20; x += 46 + (i % 3) * 9, i++) { B.rect(x, gal + 12, 16, 24, Dp[0]); B.rect(x + 1, gal + 14, 14, 22, Dp[1]); P.mono(B, x - 4, gal + 6, x + 20, gal + 12, { R: CY, t: 2.7, seed: x }); P.mono(B, x - 2, gal + 36, x + 18, gal + 39, { R: CY, t: 2.5, seed: x + 1 }); if (i % 4 === 1) B.L.push((T) => { T.rect(x + 2, gal + 18, 12, 14, Wd[1]); T.rect(x + 4, gal + 20, 3, 6, Wd[2]); }); } });
  ctx.layer(0.26, (B) => { P.rockcut(B, walk, yb, { seed: 13, t: 2.2, tool: false });   // the curtain's foot is the crag itself, dressed by the pick P.coping(B, -2, W + 2, walk - 6, 7, { R: CY, bw: 36, seed: 6 });
    [30, 62, 176, 208, 300, 400, 432, 464].forEach((cx, i) => pavise(B, cx, walk - 6, { h: 46, w: 26, dull: 0.8, worn: i % 3 === 2, seed: i, prop: true }));
    for (const [bx, w, h, sd] of [[60, 22, 70, 1], [244, 26, 86, 2], [418, 22, 64, 3]]) { B.rect(bx - 3, walk + 2, 3, 3, Ir[2]); B.rect(bx + w, walk + 2, 3, 3, Ir[3]); banner(B, bx, walk + 6, w, h, { tail: sd === 2 ? 'fringe' : 'swallow', dull: 0.8, seed: sd, devY: 0.16 }); }
    P.voussoir(B, 330, yb, { w: 40, h: 68, t: 2.3 }); steps(B, 330 - 20 - 9, 330 + 20 + 9, yb, 2, 7);
    for (const sx of [150, 470]) { B.rect(sx, walk + 18, 8, 5, at(CY, 3)); B.hline(sx, sx + 7, walk + 18, at(CY, 4.4)); B.rect(sx + 2, walk + 23, 4, 2, Dp[0]); for (let y = walk + 25; y < yb; y++) for (let i = 1; i < 6; i++) { if ((i === 1 || i === 5) && hash(sx + i, y >> 2, 2) < 0.5) continue; const c = B.get(sx + i, y); if (c >>> 24 && c !== Dp[0]) B.px(sx + i, y, lit(c, -1)); } }
    P.road(B, 6, { off: 3 }); }); });

// 6: the Castle Gate's outer barbican: two drum towers (a battered cyclopean base, basalt-banded drums shaded round, a spiked crown and a steep cap), between them the gate
// block of black rock-faced stone and the TRILITHON gate (opening 64 x 100) with its relieving triangle and the flame horns in relief; long banners down the towers' inner
// faces; the spiked curtain running off both ways with braziers; the castle's spire and bell tower over it
export const outerBarbican = strip(256, { top: 0.4, bot: 3.8, stars: 12, starsY: 30 }, (ctx, H, T) => {
  P.stormHead(T, 120, 110, 100, 90, { seed: 17, base: 0.3, shear: -30 });   const yb = H - 6, gx = 256;
  ctx.layer(0.32, (B) => { P.rockface(B, 0, 140, W, yb - 48, { seed: 41, bw: 52, t: 2.0, ref: yb - 48, period: W }); cyclo(B, 0, yb - 48, W, yb, { sz: 34, szy: 22, seed: 43, period: W, base: 2.0, ref: yb });   // the curtain in black rock-faced gate-stone P.coping(B, -2, W + 2, 134, 6, { R: CY, seed: 42, bw: 26 }); P.spikes(B, 0, W, 134, { pitch: 7, h: 7 });
    for (const bx of [40, 470]) { P.tripod(B, bx, 134, 26); B.L.push((T) => coals(T, bx, 105)); } });
  ctx.layer(0.22, (B) => {
    // the gate block and its gate
    gateBlock(B, gx, yb, 70);
    // the drum towers
    for (const [cx, sd] of [[150, 1], [362, 2]]) drumTower(B, cx, yb, 58, sd);
    P.road(B, 6); }); });

// 7: the toll terrace: a terrace wall of cyclopean blocks; the black-stone toll house on it (a slab-roofed gable end, a trilithon door 72 x 42 with steps outside the jambs,
// a mullioned window with a dim pane, a chimney, a notice board), the counterweighted TOLL BAR across the road at 36 on its stone post, a milestone, a lamp at 90
export const tollTerrace = strip(192, { top: 0.5, bot: 3.9, stars: 10, starsY: 20 }, (ctx, H, T) => {
  P.shelf(T, 230, 470, 30, 8, { seed: 8, base: 0.3 });   ctx.layer(0.52, (B) => { cyclo(B, 0, 84, W, H, { sz: 26, szy: 18, seed: 33, period: W, base: 1.9, ref: H }); P.parapet(B, 0, W, 86, 11, { seed: 34, period: W, sz: 12 });   // the terrace wall behind: cyclopean
    const ra = (x) => 86 + (x - 300) * 0.32; P.rockface(B, 300, 84, 470, H, { seed: 35, bw: 26, t: 2.0, ref: H, mask: (x, y) => x >= 300 && x < 470 && y >= ra(x) - 6 });   // the ramp face: the house's rock-faced bosses for (let x = 300; x < 470; x++) { const y = Math.round(ra(x)) - 7; B.px(x, y, St[4]); B.px(x, y + 1, at(CY, 3.2)); B.px(x, y + 2, at(CY, 2.6)); B.px(x, y + 3, Dp[0]); }
    for (const [px, sd] of [[40, 1], [190, 2]]) { pole(B, px, 30, 76, { w: 3, band: 16 }); banner(B, px + 4, 35, 12, 30, { tail: 'swallow', dull: 1.3, seed: sd, sway: -2 }); } });
  const yb = H - 6, ter = yb - 14, hx0 = 96, hx1 = 262, eave = ter - 112;
  ctx.layer(0.26, (B) => { cyclo(B, 0, ter, W, yb, { sz: 22, szy: 12, seed: 81, period: W, base: 2.2, ref: yb });   // the terrace face: low cyclopean work
    P.coping(B, -2, W + 2, ter - 5, 5, { R: CY, seed: 82, bw: 30 });
    tollHouse(B, hx0, hx1, ter, eave); tollBar(B, 330, yb, 140);
    milestone(B, 486, yb, 26, 18, 'IV');
    P.road(B, 6); }); });

// 8: the road's guard line: sentry houses of dressed basalt (a voussoir doorway 64 x 40, a slab roof with spikes, a horn lantern at 90), banner poles 150 tall, a brazier on its
// tripod, pavises stacked against a wall, a retaining wall and parapet behind, the crag and the castle over it
export const guardRoad = strip(184, { top: 0.5, bot: 3.9, stars: 10, starsY: 18 }, (ctx, H, T) => {
    const yb = H - 6; ctx.layer(0.5, (B) => { P.scree(B, 0, W, H, (x) => 74 + Math.round(16 * pn(x, 64, 91) + 6 * pn(x, 16, 92)), { seed: 91, sz: 8, szy: 5, t: 1.8, period: W }); });   // the battered talus of the crag });
  ctx.layer(0.24, (B) => {
    const hut = (cx, w, h, sd, lamp) => { const x0 = cx - w / 2, top = yb - h; P.rockface(B, x0, top, x0 + w, yb, { seed: sd, bw: 24 + sd * 3, t: 2.5, ref: yb }); for (let y = top; y < yb; y++) { B.px(x0, y, Dp[0]); B.px(x0 + w - 1, y, at(BS, 4.4)); }
      P.mono(B, x0 - 5, top - 8, x0 + w + 5, top, { R: CY, t: 2.8, seed: sd }); P.spikes(B, x0 - 4, x0 + w + 4, top - 8, { pitch: 6, h: 7 }); P.voussoir(B, cx, yb, { w: 40, h: 64, j: 7, ring: 7, t: 2.4, nv: 7 }); if (lamp) bracketLamp(B, x0 + w, yb - 90, 1); };
    P.kerb(B, yb, 14, { seed: 93 });   // the retaining kerb along the road's back edge
    hut(70, 64, 100, 3, true); hut(300, 58, 96, 5, false);
    for (const [px, h, sd, tail] of [[160, 150, 1, 'swallow'], [226, 132, 2, 'point'], [396, 150, 3, 'swallow'], [470, 140, 4, 'fringe']]) { pole(B, px, yb - h, yb, { w: 4, band: 30 }); B.hline(px - 2, px + 28, yb - h + 8, Ir[2]); B.hline(px - 2, px + 28, yb - h + 7, Ir[3]); banner(B, px + 5, yb - h + 10, 22, Math.round(h * 0.46), { tail, dull: 0.7, seed: sd, sway: -3, rod: false }); }
    P.tripod(B, 350, yb, 40); B.L.push((T) => coals(T, 350, yb - 41)); for (const [dx, i] of [[0, 0], [10, 1], [20, 2]]) pavise(B, 112 + dx + 18, yb, { h: 46 - i * 2, w: 26, dull: 1 - i * 0.2, seed: i, prop: false, worn: i === 1 });
    P.road(B, 6, { off: 5 }); }); });

export const ITEMS = [
  { k: 'par_gate_curtain', title: 'The gate yard curtain: a line of planted red pavises on the wall-walk, the crossbow gallery behind under spikes, banners and a postern', paint: gateCurtain },
  { k: 'par_outer_barbican', title: 'The Castle Gate outer barbican: basalt-banded drum towers on cyclopean bases, the trilithon gate with its flame-horn relief, banners', paint: outerBarbican },
  { k: 'par_toll_terrace', title: 'The toll terrace: the black-stone toll house with a lit pane, the bascule toll bar standing open at 35 degrees, a gabled milestone', paint: tollTerrace },
  { k: 'par_guard_road', title: 'The guard line: basalt sentry houses with voussoir doors and a lantern, tall banner poles, a brazier, stacked pavises', paint: guardRoad },
];
