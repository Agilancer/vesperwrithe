// The Castle Approach parallax, part B (opaque 5..8): the gate yard's curtain with its pavise line and crossbow gallery, the Castle Gate's outer barbican, the toll terrace
// and the road's guard line. Near layers at Straker's scale (doorways 64..72 x 40..42, pavises 46 x 26, toll bar at 36, lantern bottoms at 88+); the castle looms over each.
import * as P from './_parallax_kit.mjs';
const { W, strip, clouds, mist, castle, castleLights, basalt, cyclo, coping, pole, banner, pavise, coals, pane, pn, wrapd, hash, at, lit, Dp, St, Cd, Cp, BS, CY, Ir, Bk, Wd } = P;

// a square window in black stone: a monolithic lintel over it, a stone sill, a mullion; a dim lit pane if `lt`
export function lwin(B, cx, y0, w = 22, h = 28, lt = false) { const x0 = Math.round(cx - w / 2); P.mono(B, x0 - 4, y0 - 7, x0 + w + 4, y0, { R: CY, t: 2.6, seed: cx }); P.mono(B, x0 - 3, y0 + h, x0 + w + 3, y0 + h + 4, { R: CY, t: 2.4, seed: cx + 1 });
  B.rect(x0, y0, w, h, Dp[0]); B.rect(x0 + 1, y0 + 2, w - 2, h - 2, Dp[1]); B.rect(Math.round(cx) - 1, y0, 3, h, at(CY, 2.4)); B.vline(Math.round(cx) + 1, y0, y0 + h - 1, at(CY, 3.4));
  if (lt) B.L.push((T) => { const ww = (w >> 1) - 3; for (const xx of [x0 + 1, Math.round(cx) + 2]) { T.rect(xx, y0 + 3, ww, h - 5, Wd[2]); T.rect(xx, y0 + h - 7, ww, 4, Wd[1]); T.rect(xx + 1, y0 + 4, 2, 3, Wd[3]); } }); }
// a milestone: a round-headed post stone with the leagues to the gate cut in it (roman numerals as cut strokes), its foot at (cx, yb)
export function milestone(B, cx, yb, h = 30, w = 18, num = 'IV') { const x0 = Math.round(cx - w / 2), hw = w / 2; for (let y = yb - h - hw; y < yb; y++) for (let x = x0; x < x0 + w; x++) { const dy = (yb - h) - y; if (dy > 0 && Math.hypot(x + 0.5 - cx, dy) > hw) continue; const u = (x - x0) / w; B.px(x, y, at(CY, 2.5 + (u > 0.72 ? 1 : u < 0.15 ? -0.8 : 0) + (dy > hw - 2 ? 1.2 : 0) + (P.vnoise(x / 3, y / 4, 5) > 0.72 ? -0.7 : 0))); }
  let x = Math.round(cx - num.length * 2.5) + 1, y = yb - h + 2; for (const ch of num) { if (ch === 'I') { B.rect(x, y, 2, 8, Dp[0]); B.vline(x + 2, y, y + 7, at(CY, 3.6)); x += 4; } else if (ch === 'V') { for (let j = 0; j < 8; j++) { B.px(x + Math.floor(j / 2.7), y + j, Dp[0]); B.px(x + 5 - Math.floor(j / 2.7), y + j, Dp[0]); } x += 7; } else if (ch === 'X') { for (let j = 0; j < 8; j++) { B.px(x + Math.floor(j * 5 / 7), y + j, Dp[0]); B.px(x + 5 - Math.floor(j * 5 / 7), y + j, Dp[0]); } x += 7; } }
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
  const cylV = (x) => { const u = (x - x0) / w; return u < 0.14 ? -1.3 : u < 0.34 ? -0.5 : u > 0.86 ? 1.3 : u > 0.64 ? 0.6 : 0; };
  cyclo(B, x0, top, x0 + w, yB, { sz: 22, szy: 15, seed: 60 + sd, base: 2.1, vol: cylV, ref: yB });
  for (const [ya, yb3] of [[top + 18, top + 30], [top + 74, top + 84], [yB - 46, yB - 36]]) P.rockface(B, x0, ya, x0 + w, yb3, { seed: 62 + sd + ya, ch: yb3 - ya, bw: 16, t: 1.8, m: 2, ref: yb3, mask: (x) => true }), B.map(x0, ya, x0 + w, yb3, (c, x) => lit(c, Math.round(cylV(x))));
  for (let x = x0 - 2; x < x0 + w + 2; x++) for (let y = yB - 4; y < yB + 1; y++) B.px(x, y, y === yB - 4 ? St[4] : y === yB ? Dp[0] : at(CY, 3 - (y - yB + 4) * 0.3 + (x > cx + w * 0.3 ? 0.6 : 0)));
  P.coping(B, x0 - 5, x0 + w + 5, top - 7, 7, { R: CY, seed: 70 + sd, bw: 16 }); P.spikes(B, x0 - 4, x0 + w + 4, top - 7, { pitch: 6, h: 8 });
  B.poly([[x0 - 2, top - 15], [cx, top - 62], [x0 + w + 2, top - 15]], (x, y) => at(BS, (x > cx ? (x > cx + w * 0.22 ? 4.2 : 3.3) : 2) + (((top - 15 - y) % 7) === 0 ? -1 : 0)));
  B.rect(cx - 1, top - 72, 2, 10, Ir[2]); P.horns(B, cx, top - 80, 0, Ir[2], Ir[4]);
  lwin(B, cx + side * 12, top + 46, 14, 22, sd === 2); for (const sy of [top + 22, yB - 50]) B.rect(cx - 2 - side * 18, sy, 4, 16, Dp[0]);
  const bx = sd === 1 ? x0 + w - 30 : x0 + 6; B.rect(bx - 3, top + 2, 3, 3, Ir[2]); B.rect(bx + 24, top + 2, 3, 3, Ir[3]); banner(B, bx, top + 6, 24, o.bl ?? 104, { tail: 'swallow', dull: 0.8, seed: sd + 4, folds: 3 }); }
// the GATE BLOCK between the drums: black rock-faced gate-stone with a spiked coping, the trilithon gate (64 x 100) with its relieving triangle, two banners on rods
export function gateBlock(B, gx, yb, top) { P.rockface(B, gx - 66, top, gx + 66, yb, { seed: 7, ch: 20, bw: 34, t: 2.2 }); P.coping(B, gx - 70, gx + 70, top - 6, 6, { R: CY, seed: 8, bw: 24 }); P.spikes(B, gx - 70, gx + 70, top - 6, { pitch: 6, h: 8 });
  P.trilithon(B, gx, yb, { w: 64, h: 100, j: 14, lh: 18, th: 34, R: CY });
  for (const [bx, sd] of [[gx - 52, 1], [gx + 30, 2]]) { B.rect(bx - 3, top + 10, 3, 3, Ir[2]); B.rect(bx + 22, top + 10, 3, 3, Ir[3]); banner(B, bx, top + 14, 22, 62, { tail: 'swallow', dull: 0.7, seed: sd }); } }
// the black-stone TOLL HOUSE: rock-faced walls hx0..hx1 from the eave down to the terrace (ter - 5), a flat stone gable of slab courses, a chimney, the trilithon door
// (42 x 72) with steps outside its jambs, a lit window, a lantern on a bracket (bottom 90 over the floor), the notice board of the Gate
export function tollHouse(B, hx0, hx1, ter, eave) { const mx = (hx0 + hx1) / 2, f = ter - 5;
  P.rockface(B, hx0, eave, hx1, f, { seed: 83, ch: 16, bw: 28, t: 2.0, ref: f }); for (let y = eave; y < f; y++) { B.px(hx1 - 1, y, at(BS, 4.2)); B.px(hx0, y, Dp[0]); }
  B.poly([[hx0 - 8, eave + 1], [mx, eave - 52], [hx1 + 8, eave + 1]], (x, y) => at(CY, ((eave - y) % 8 === 0 ? 1.4 : 2.5) + (x > mx ? 0.8 : -0.2) + (((x + ((eave - y) >> 3) * 9) % 22) === 0 ? -1.2 : 0)));
  for (let k = 0; k < 54; k++) { const x0 = Math.round(hx0 - 8 + k * (mx - hx0 + 8) / 54), x1 = Math.round(hx1 + 8 - k * (hx1 + 8 - mx) / 54); B.px(x0, eave - k + 1, at(CY, 4)); B.px(x1, eave - k + 1, at(CY, 4.6)); }
  const cx = hx0 + 124; P.rockface(B, cx, eave - 64, cx + 18, eave - 20, { seed: 84, ch: 10, bw: 18, t: 2.2 }); P.mono(B, cx - 3, eave - 68, cx + 21, eave - 64, { R: CY, t: 2.8 });
  const dx = hx0 + 44; P.trilithon(B, dx, f, { w: 42, h: 72, j: 9, lh: 12, th: 20, R: CY }); steps(B, dx - 30, dx + 30, f, 1, 7);
  lwin(B, hx0 + 122, f - 78, 24, 30, true); bracketLamp(B, hx1, f - 90, 1);
  const nb = hx0 + 84; B.rect(nb, ter - 60, 16, 20, at(Wd, 2)); B.hline(nb, nb + 15, ter - 60, Wd[4]); for (const [yy, ww] of [[ter - 56, 10], [ter - 52, 12], [ter - 48, 8]]) B.rect(nb + 3, yy, ww, 1, Wd[1]); B.rect(nb - 2, ter - 61, 2, 2, Ir[2]); B.rect(nb + 16, ter - 61, 2, 2, Ir[3]); }
// the TOLL BAR: a stone post with an iron pivot, the bar (blood red and black bands) across the road at 36..40, its counterweight of stones in an iron box, a rest post
export function tollBar(B, px, yb, len = 140) { P.mono(B, px - 6, yb - 50, px + 6, yb, { R: CY, t: 2.6, seed: 7 }); P.mono(B, px - 8, yb - 54, px + 8, yb - 50, { R: CY, t: 3, seed: 8 });
  for (let x = px - 30; x < px + len; x++) for (let j = 0; j < 5; j++) { const band = Math.floor((x - px + 30) / 14) & 1; B.px(x, yb - 40 + j, j === 0 ? (band ? at(Cp, 3) : Ir[3]) : j === 4 ? Dp[0] : band ? at(Cp, 2 - (j === 3 ? 0.6 : 0)) : at(Ir, 1.6 - (j === 3 ? 0.5 : 0))); }
  B.rect(px - 2, yb - 43, 4, 8, Ir[2]); B.px(px + 1, yb - 42, Ir[4]); B.rect(px - 34, yb - 48, 14, 12, Ir[1]); for (let i = 0; i < 3; i++) P.mono(B, px - 33 + i * 4, yb - 47 + (i & 1) * 2, px - 29 + i * 4, yb - 43 + (i & 1) * 2, { R: CY, t: 2.5, seed: i });
  P.mono(B, px + len - 4, yb - 36, px + len + 4, yb, { R: CY, t: 2.6, seed: 9 }); B.rect(px + len - 6, yb - 38, 12, 3, Ir[2]); }

// 5: the gate yard's curtain: black rock-faced gate-stone below, the wall-walk's coping with a LINE OF PLANTED PAVISES along it, behind them the crossbow gallery (square
// embrasures under a slab roof bristling with spikes), long banners on rods down the curtain, a postern of black voussoirs with its steps, the castle's towers over all
export const gateCurtain = strip(240, { top: 0.4, bot: 3.8, moon: [470, 24, 9], stars: 10, starsY: 20 }, (ctx, H, T) => {
  P.shelf(T, 60, 300, 26, 8, { seed: 3, base: 0.3 }); const lights = []; ctx.layer(0.58, (B) => lights.push(...castle(B, 300, 64, 0.5, { seed: 11, litP: 0.8 }))); castleLights(T, lights);
  const walk = 118, gal = 34, yb = H - 6;
  ctx.layer(0.36, (B) => { P.rockface(B, 0, gal, W, walk - 4, { seed: 9, ch: 16, bw: 30, t: 2.1 }); for (let x = 0; x < W; x++) B.px(x, gal, St[4]);
    P.coping(B, -2, W + 2, gal - 6, 6, { R: CY, bw: 30, seed: 4 }); P.spikes(B, 0, W, gal - 6, { pitch: 7, h: 8 });
    for (let x = 18, i = 0; x < W - 20; x += 46 + (i % 3) * 9, i++) { B.rect(x, gal + 12, 16, 24, Dp[0]); B.rect(x + 1, gal + 14, 14, 22, Dp[1]); P.mono(B, x - 4, gal + 6, x + 20, gal + 12, { R: CY, t: 2.7, seed: x }); P.mono(B, x - 2, gal + 36, x + 18, gal + 39, { R: CY, t: 2.5, seed: x + 1 }); if (i % 4 === 1) B.L.push((T) => { T.rect(x + 2, gal + 18, 12, 14, Wd[1]); T.rect(x + 4, gal + 20, 3, 6, Wd[2]); }); } });
  ctx.layer(0.26, (B) => { P.rockcut(B, walk, yb, { seed: 13, t: 2.2 });   // the curtain's foot is the crag itself, dressed by the pick P.coping(B, -2, W + 2, walk - 6, 7, { R: CY, bw: 36, seed: 6 });
    [30, 62, 176, 208, 300, 400, 432, 464].forEach((cx, i) => pavise(B, cx, walk - 6, { h: 46, w: 26, dull: 0.8, worn: i % 3 === 2, seed: i, prop: true }));
    for (const [bx, w, h, sd] of [[60, 22, 70, 1], [244, 26, 86, 2], [418, 22, 64, 3]]) { B.rect(bx - 3, walk + 2, 3, 3, Ir[2]); B.rect(bx + w, walk + 2, 3, 3, Ir[3]); banner(B, bx, walk + 6, w, h, { tail: sd === 2 ? 'fringe' : 'swallow', dull: 0.8, seed: sd, devY: 0.16 }); }
    P.voussoir(B, 330, yb, { w: 40, h: 68, t: 2.3 }); steps(B, 330 - 20 - 9, 330 + 20 + 9, yb, 2, 7);
    for (const sx of [150, 470]) { B.rect(sx, walk + 18, 8, 5, at(CY, 3)); B.hline(sx, sx + 7, walk + 18, at(CY, 4.4)); B.rect(sx + 2, walk + 23, 4, 2, Dp[0]); for (let y = walk + 25; y < yb; y++) for (let i = 1; i < 6; i++) { if ((i === 1 || i === 5) && hash(sx + i, y >> 2, 2) < 0.5) continue; const c = B.get(sx + i, y); if (c >>> 24 && c !== Dp[0]) B.px(sx + i, y, lit(c, -1)); } }
    P.road(B, 6, { off: 3 }); }); });

// 6: the Castle Gate's outer barbican: two drum towers (a battered cyclopean base, basalt-banded drums shaded round, a spiked crown and a steep cap), between them the gate
// block of black rock-faced stone and the TRILITHON gate (opening 64 x 100) with its relieving triangle and the flame horns in relief; long banners down the towers' inner
// faces; the spiked curtain running off both ways with braziers; the castle's spire and bell tower over it
export const outerBarbican = strip(256, { top: 0.4, bot: 3.8, moon: [462, 30, 10], stars: 12, starsY: 30 }, (ctx, H, T) => {
  P.stormHead(T, 120, 110, 100, 90, { seed: 17, base: 0.3, shear: -30 }); const lights = []; ctx.layer(0.6, (B) => lights.push(...castle(B, 256, 92, 0.52, { seed: 2, litP: 0.8 }))); castleLights(T, lights);
  const yb = H - 6, gx = 256;
  ctx.layer(0.32, (B) => { P.coursed(B, 140, yb, { boss: true, R: BS, ch: 17, bw: 42, t: 2.0, seed: 41 });   // the curtain in black rock-faced gate-stone P.coping(B, -2, W + 2, 134, 6, { R: CY, seed: 42, bw: 26 }); P.spikes(B, 0, W, 134, { pitch: 7, h: 7 });
    for (const bx of [40, 470]) { P.tripod(B, bx, 134, 26); B.L.push((T) => coals(T, bx, 105)); } });
  ctx.layer(0.22, (B) => {
    // the gate block and its gate
    gateBlock(B, gx, yb, 70);
    // the drum towers
    for (const [cx, sd] of [[150, 1], [362, 2]]) drumTower(B, cx, yb, 58, sd);
    P.road(B, 6); }); });

// 7: the toll terrace: a terrace wall of cyclopean blocks; the black-stone toll house on it (a slab-roofed gable end, a trilithon door 72 x 42 with steps outside the jambs,
// a mullioned window with a dim pane, a chimney, a notice board), the counterweighted TOLL BAR across the road at 36 on its stone post, a milestone, a lamp at 90
export const tollTerrace = strip(192, { top: 0.5, bot: 3.9, moon: [96, 24, 8], stars: 10, starsY: 20 }, (ctx, H, T) => {
  P.shelf(T, 230, 470, 30, 8, { seed: 8, base: 0.3 }); const lights = []; ctx.layer(0.6, (B) => lights.push(...castle(B, 400, 70, 0.34, { seed: 5, litP: 0.86 }))); castleLights(T, lights);
  ctx.layer(0.52, (B) => { P.coursed(B, 84, H, { ch: 10, bw: 34, t: 1.9, seed: 33 }); P.parapet(B, 0, W, 86, 11, { seed: 34, period: W, sz: 12 });
    const ra = (x) => 86 + (x - 300) * 0.32; P.coursed(B, 84, H, { ch: 7, bw: 22, t: 2.3, seed: 35, mask: (x, y) => x >= 300 && x < 470 && y >= ra(x) - 6 }); for (let x = 300; x < 470; x++) { const y = Math.round(ra(x)) - 7; B.px(x, y, St[4]); B.px(x, y + 1, at(CY, 3.2)); B.px(x, y + 2, at(CY, 2.6)); B.px(x, y + 3, Dp[0]); }
    for (const [px, sd] of [[40, 1], [190, 2]]) { pole(B, px, 30, 76, { w: 3, band: 16 }); banner(B, px + 4, 35, 12, 30, { tail: 'swallow', dull: 1.3, seed: sd, sway: -2 }); } });
  const yb = H - 6, ter = yb - 14, hx0 = 96, hx1 = 262, eave = ter - 112;
  ctx.layer(0.26, (B) => { P.coursed(B, ter, yb, { ch: 5, bw: 40, t: 2.2, seed: 81 });   // the terrace's coursed parapet face P.coping(B, -2, W + 2, ter - 5, 5, { R: CY, seed: 82, bw: 30 });
    tollHouse(B, hx0, hx1, ter, eave); tollBar(B, 330, yb, 140);
    milestone(B, 486, yb, 26, 18, 'IV');
    P.road(B, 6); }); });

// 8: the road's guard line: sentry houses of dressed basalt (a voussoir doorway 64 x 40, a slab roof with spikes, a horn lantern at 90), banner poles 150 tall, a brazier on its
// tripod, pavises stacked against a wall, a retaining wall and parapet behind, the crag and the castle over it
export const guardRoad = strip(184, { top: 0.5, bot: 3.9, moon: [300, 22, 8], stars: 10, starsY: 18 }, (ctx, H, T) => {
  const lights = []; ctx.layer(0.62, (B) => lights.push(...castle(B, 120, 50, 0.28, { seed: 9, litP: 0.86 }))); castleLights(T, lights);
  const yb = H - 6; ctx.layer(0.5, (B) => { P.scree(B, 0, W, H, (x) => 74 + Math.round(16 * pn(x, 64, 91) + 6 * pn(x, 16, 92)), { seed: 91, sz: 8, szy: 5, t: 1.8, period: W }); });   // the battered talus of the crag });
  ctx.layer(0.24, (B) => {
    const hut = (cx, w, h, sd, lamp) => { const x0 = cx - w / 2, top = yb - h; P.rockface(B, x0, top, x0 + w, yb, { seed: sd, ch: 18, bw: 26, t: 2.7, ref: yb }); for (let y = top; y < yb; y++) { B.px(x0, y, Dp[0]); B.px(x0 + w - 1, y, at(BS, 4.4)); }
      P.mono(B, x0 - 5, top - 8, x0 + w + 5, top, { R: CY, t: 2.8, seed: sd }); P.spikes(B, x0 - 4, x0 + w + 4, top - 8, { pitch: 6, h: 7 }); P.voussoir(B, cx, yb, { w: 40, h: 64, j: 7, ring: 7, t: 2.4, nv: 7 }); if (lamp) bracketLamp(B, x0 + w, yb - 90, 1); };
    P.kerb(B, yb, 14, { seed: 93 });   // the retaining kerb along the road's back edge
    hut(70, 64, 100, 3, true); hut(300, 58, 96, 5, false);
    for (const [px, h, sd, tail] of [[160, 150, 1, 'swallow'], [226, 132, 2, 'point'], [396, 150, 3, 'swallow'], [470, 140, 4, 'fringe']]) { pole(B, px, yb - h, yb, { w: 4, band: 30 }); B.hline(px - 2, px + 28, yb - h + 8, Ir[2]); B.hline(px - 2, px + 28, yb - h + 7, Ir[3]); banner(B, px + 5, yb - h + 10, 22, Math.round(h * 0.46), { tail, dull: 0.7, seed: sd, sway: -3, rod: false }); }
    P.tripod(B, 350, yb, 40); B.L.push((T) => coals(T, 350, yb - 41)); for (const [dx, i] of [[0, 0], [10, 1], [20, 2]]) pavise(B, 112 + dx + 18, yb, { h: 46 - i * 2, w: 26, dull: 1 - i * 0.2, seed: i, prop: false, worn: i === 1 });
    P.road(B, 6, { off: 5 }); }); });

export const ITEMS = [
  { k: 'par_gate_curtain', title: 'The gate yard curtain: a line of planted red pavises on the wall-walk, the crossbow gallery behind under spikes, banners and a postern', paint: gateCurtain },
  { k: 'par_outer_barbican', title: 'The Castle Gate outer barbican: basalt-banded drum towers on cyclopean bases, the trilithon gate with its flame-horn relief, banners', paint: outerBarbican },
  { k: 'par_toll_terrace', title: 'The toll terrace: the black-stone toll house with a lit pane, the counterweighted toll bar across the road, a milestone', paint: tollTerrace },
  { k: 'par_guard_road', title: 'The guard line: basalt sentry houses with voussoir doors and a lantern, tall banner poles, a brazier, stacked pavises', paint: guardRoad },
];
