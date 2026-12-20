// The Drowned Wharf parallax, part B: the boat-shed, the river wall, the warehouse hold and the fish market (roster in _parallax_a.mjs).
import * as P from './_parallax_kit.mjs';
import { farRoofs } from './_parallax_a.mjs';
const { K, W, strip, pwin, ember, Cv, at, hash, pn, lit, Dp, St, Cd, Sk, Mi, Wt, Mo, Ir, Bk, Ea, Wd, Lf, Gr, Rb, Rg, Bn, Sl, Dt, Ru } = P;

// a king-post roof truss in elevation between xa and xb: tie beam at yT, principal rafters to the ridge, king post, two struts; the roof boarding above it
export function truss(B, xa, xb, yT, rise, o = {}) { const xc = (xa + xb) / 2, yr = yT - rise; K.brace(B, xa, yT, xc, yr, 6, { R: o.R ?? Wd, b: 1.5 }); K.brace(B, xb, yT, xc, yr, 6, { R: o.R ?? Wd, b: 1.7 }); K.timber(B, xc - 4, yr, xc + 4, yT, { R: o.R ?? Wd, b: 1.6 });
  K.brace(B, xc - 3, yT - 8, (xa + xc) / 2, yT - rise / 2 - 2, 4, { R: Wd, b: 1.4 }); K.brace(B, xc + 3, yT - 8, (xb + xc) / 2, yT - rise / 2 - 2, 4, { R: Wd, b: 1.6 }); K.timber(B, xa - 6, yT, xb + 6, yT + 8, { R: o.R ?? Wd, b: 1.7, end: true }); K.strap(B, xc - 6, yT + 1, xc + 6, yT + 6, { step: 6 }); }
// the underside of roof boarding over trusses, from the top of the strip down to the rafters' line (purlins as dark bars)
export function roofBoards(B, yTop, yb) { for (let y = yTop; y < yb; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Bk, 1 + (((x + 2) % 9) === 0 ? -0.8 : 0) + (((y - yTop) % 22) < 4 ? 0.8 : 0) + (((y - yTop) % 22) === 3 ? -1 : 0))); }

// 5: the boat-shed: a hull in frame on the stocks. The back wall is hull planking crossed by ribs (the shed is built out of a broken-up hull), dark and cool behind;
// king-post trusses overhead; the keel on stacked keel blocks, the sternpost and the stem up, the lower strakes hung (clinker, lit), the bare frames above them
// with the sheer clamp along their heads, shores under the bilge, a trestle and plank staging, a ladder at the stem
export const boatShed = strip(224, { top: 0.6, bot: 1.2 }, [
  { t: 0.42, rim: false, fn: (B, H) => { const fl = 210; K.hullIn(B, 0, 46, W, fl, { seed: 2, pitch: 32, f0: 6, bend: 5, R: Bk, b: 1.6, FR: Wd, fb: 1.4 }); roofBoards(B, 0, 46);
    for (const x0 of [0, 128, 256, 384]) truss(B, x0, x0 + 128, 46, 40);
    for (const px of [0, 128, 256, 384]) K.timber(B, px - 5, 54, px + 5, fl, { R: Wd, b: 1.5, seed: px });
    for (const cx of [66, 322, 450]) { K.window(B, cx, 84, 22, 28, { lit: false }); B.L.push((T) => { for (let y = 84; y < 112; y++) for (let x = cx - 11; x < cx + 11; x++) T.px(x, y, at(Mi, (y - 84) / 28 * 1.4 + 0.2)); T.vline(cx, 84, 111, Dp[1]); T.hline(cx - 11, cx + 10, 96, Dp[1]); }); }
    for (let x = 0; x < W; x++) for (let y = fl; y < H; y++) B.px(x, y, at(Ea, y === fl ? 3 : 1.4 + (((x >> 3) + (y >> 2)) % 5 === 0 ? -0.6 : 0))); } },
  { t: 0.1, rim: false, fn: (B, H) => { const fl = 210, kb = 190, k0 = 106, k1 = 400, sheer = (x) => 100 - 24 * Math.pow(Math.abs((x - 250) / 160), 2.2) - (x > 250 ? 8 * (x - 250) / 150 : 0), PL = 0.5;
    for (const sy of [fl - 3]) K.timber(B, 0, sy, W, sy + 4, { R: Wd, b: 1.6, seed: 9 }); for (let x = k0 + 10; x < k1 - 8; x += 44) { K.timber(B, x, kb + 6, x + 20, kb + 12, { R: Rb, b: 1.8 }); K.timber(B, x + 3, kb + 12, x + 17, fl - 3, { R: Rb, b: 1.5 }); }
    // the bare frames (lit heads), then the planking over their feet
    // each frame stands a little proud of the sheer at its own height (top timbers not yet cut down) and tapers to its head: 4 px, then 3, then 2
    const gaps = [[176, 214], [296, 326]], inGap = (x) => gaps.some(([a, b]) => x >= a && x < b);
    for (let x = k0 + 12; x < k1 - 4; x += 12) { const sy = Math.round(sheer(x)) - 2, hd = sy - (inGap(x) ? 7 + Math.floor(hash(x, 3, 11) * 6) : 2 + Math.floor(hash(x, 3, 11) * 3)); for (let y = hd; y < kb; y++) { const v = (kb - y) / (kb - sy); if (v < PL - 0.04) continue;
        const d = y - hd, w = d < 3 ? 2 : d < 6 ? 3 : 4, o = 4 - w; for (let i = 0; i < w; i++) { const ii = i + o; B.px(x + ii, y, at(Wd, 2 + (ii === 3 ? 1 : ii === o ? -1 : 0.3) + (d < 2 ? 1 : 0))); } } }
    for (let x = k0; x < k1; x++) { const sy = sheer(x), span = kb - sy; for (let y = Math.ceil(sy); y < kb; y++) { const v = (kb - y) / span; if (v > PL) continue; const sv = v * 12, si = Math.floor(sv), f = sv - si, top = v > PL - 1 / 12 && f > 0.5;
        const lap = f < 0.14 ? 0.2 : f > 0.84 ? 3.2 : 2.1 + (f - 0.5) * 0.6; B.px(x, y, top ? Wd[1] : at(Wd, lap + (x > k1 - 20 ? 0.4 : 0) + (K.vnoise(x / 11, si * 3.3, 5) > 0.74 ? -0.8 : 0))); }
      const ny = Math.round(kb - span * PL * 0.5); if ((x - k0) % 9 === 0) { B.px(x, ny, Ir[3]); B.px(x + 1, ny, Ir[2]); } }
    // the ribband along the frame heads, broken in two places (one length not yet fitted, the other sprung): its ends scarfed on the slant
    for (let x = k0 + 6; x < k1 - 2; x++) { const y = Math.round(sheer(x)) - 3; for (let j = 0; j < 4; j++) { if (gaps.some(([a, b]) => x >= a - j && x < b + 3 - j)) continue; B.px(x, y + j, at(Wd, 3 - j * 0.8)); } }
    for (const [a, b] of gaps) for (const [ex, sgn] of [[a - 1, -1], [b + 3, 1]]) for (let j = 0; j < 4; j++) { const xx = ex - j, y = Math.round(sheer(xx)) - 3 + j; B.px(xx + (sgn > 0 ? 0 : 0), y, Wd[1]); }
    // keel, sternpost, stem
    K.timber(B, k0 - 6, kb - 2, k1 + 8, kb + 6, { R: Wd, b: 2, end: true }); K.brace(B, k0, kb + 2, k0 - 16, Math.round(sheer(k0)) - 8, 8, { R: Wd, b: 2 });
    for (let i = 0; i <= 60; i++) { const t = i / 60, x = k1 + 4 + 34 * Math.pow(t, 1.7), y = kb + 4 - (kb - sheer(k1) + 22) * t; for (let j = -4; j <= 3; j++) B.px(Math.round(x) + j, Math.round(y), at(Wd, 2 + (j > 1 ? 1 : j < -2 ? -0.9 : 0.2))); }
    // shores under the bilge, trestle staging with a plank, a ladder at the stem
    for (const [fx, hx] of [[146, 172], [238, 258], [350, 334]]) K.brace(B, fx, fl - 3, hx, kb - 22, 5, { R: Rb, b: 1.7 });
    for (const tx of [176, 312]) { K.brace(B, tx - 8, fl - 3, tx, 150, 3, { R: Rb, b: 1.5 }); K.brace(B, tx + 8, fl - 3, tx, 150, 3, { R: Rb, b: 1.7 }); } K.timber(B, 160, 147, 332, 151, { R: Rb, b: 2.4, end: true });
    for (let y = 104; y < fl - 3; y++) { const lx = 446 - Math.round((fl - y) * 0.16); B.px(lx, y, Rb[2]); B.px(lx + 1, y, Rb[1]); B.px(lx + 12, y, Rb[3]); B.px(lx + 13, y, Rb[1]); if ((y - 104) % 10 === 5) B.hline(lx + 1, lx + 12, y, Rb[3]); }
    for (const lx of [192, 320]) { B.vline(lx, 54, 74, Ir[2]); K.lantern(B, lx, 74, { lit: false }); B.L.push((T) => { T.rect(lx - 2, 79, 5, 7, at(Wd, 3)); T.rect(lx - 1, 81, 3, 4, at(Wd, 4)); T.vline(lx, 79, 85, Ir[2]); }); }
    for (const cx of [40, 488]) K.barrel(B, cx, fl - 3, 28, 20); K.bale(B, 54, fl - 3, 26, 16, { R: Rg, b: 1.2 }); } },
]);

// 6: the river wall: the quay's coping with cast bollards and a timber jib crane, the fendered face with cramps, iron rungs and rings, a drain mouth; a sunk barge
// at its moorings, the deckhouse roof and hatch coaming awash, a stump mast listing, its hull a shadow under the still water
export const riverWall = strip(192, { top: 1.0, bot: 4.2, y1: 70, moon: [140, 22, 8], stars: [50, 16, 12] }, [
  { t: 0.6, fn: (B, H) => farRoofs(B, 66, { seed: 21, h0: 14, dh: 22 }) },
  { mist: [66, 14, 3, 1] },
  { t: 0.12, fn: (B, H) => { const top = 66, yW = 150;
    K.quay(B, 0, top + 8, W, H, { ref: H, tide: 138, fp: 34, f0: 8, seed: 12, fTop: top + 10, skip: [[86, 100], [300, 316]] });
    for (let x = 0; x < W; x++) for (let y = top; y < top + 8; y++) { const k = (x + 20) % 58; B.px(x, y, y === top ? St[5] : y === top + 1 ? St[4] : y === top + 7 ? St[0] : k === 0 ? St[1] : at(St, 2.6 + (k > 54 ? 0.6 : 0))); }
    for (const rx of [92, 308]) for (let y = top + 10; y < yW + 6; y += 9) { B.rect(rx - 4, y, 9, 2, Ir[3]); B.px(rx - 4, y + 2, Ir[1]); B.px(rx + 4, y + 2, Ir[1]); B.hline(rx - 3, rx + 3, y + 2, Ru[1]); }
    for (const [rx, ry] of [[48, 112], [196, 104], [262, 114], [430, 108]]) K.ring(B, rx, ry, 4);
    { const dx = 372, dy = 116; for (let y = -7; y <= 7; y++) for (let x = -8; x <= 8; x++) { const d = Math.hypot(x + 0.5, (y + 0.5) * 1.1); if (d < 8) B.px(dx + x, dy + y, d < 6 ? Dp[0] : St[3]); } for (let y = dy + 7; y < yW; y++) for (let x = dx - 3; x < dx + 3; x++) { const c = B.get(x, y); if (c >>> 24) B.px(x, y, (x + y) % 3 ? Sl[1] : Sl[2]); } }
    // cast bollards on the coping, a timber jib crane
    for (const bx of [40, 168, 248, 404, 470]) { const HW = [3, 5, 5, 3, 3, 3, 4, 4, 4, 5, 5, 6, 6]; for (let j = 0; j < 13; j++) { const y = top - 13 + j, hw = HW[j]; for (let x = bx - hw; x < bx + hw; x++) { const u = (x + 0.5 - bx) / hw; B.px(x, y, at(Ir, 1.5 + (u > 0.35 ? 1.2 : u < -0.5 ? -0.8 : 0) + (j === 0 || j === 1 ? 0.8 : 0) + (j === 3 ? -0.6 : 0))); } } }
    K.timber(B, 326, top - 96, 334, top, { R: Wd, b: 1.6 }); K.brace(B, 330, top - 92, 392, top - 116, 6, { R: Wd, b: 1.8 }); K.brace(B, 334, top - 50, 380, top - 110, 4, { R: Wd, b: 1.5 }); K.block(B, 388, top - 114, 7); K.rope(B, 387, top - 104, 387, top - 40, 0); K.hook(B, 387, top - 40); K.timber(B, 318, top - 8, 346, top, { R: Wd, b: 2 });
    for (const [a, b2] of [[40, 214], [470, 376]]) K.rope(B, a, top - 6, b2, yW - 10, 12, { w: 2 }); } },
  { water: { y: 150, depth: 30, seed: 8 } },
  { t: 0.1, rim: false, fn: (B, H) => { const yW = 150;
    for (let x = 196; x < 400; x++) { const q = (x - 196) / 204, yt = yW + 4 + Math.round(18 * Math.pow(Math.abs(q - 0.5) * 2, 3)); for (let y = yt; y < H - 2; y++) { if (y > yt + 2 || ((y & 1) === 0 && K.hash(Math.floor(x / 16), y, 44) < 0.55)) B.px(x, y, Wt[0]);   /* flat, its top in level dashes */ } }
    for (let x = 200; x < 396; x++) { B.px(x, yW - 1, at(Wd, 1.5)); B.px(x, yW, at(Bk, 1.4)); }
    for (let x = 232; x < 300; x++) for (let y = yW - 16; y < yW; y++) B.px(x, y, at(Bk, 1.4 + (y === yW - 16 ? 1.4 : 0) + (x > 296 ? 0.6 : 0) + (((x - 232) % 9) === 0 ? -0.8 : 0))); K.window(B, 264, yW - 13, 12, 9, {});
    for (let x = 322; x < 364; x++) for (let y = yW - 6; y < yW; y++) B.px(x, y, at(Wd, 1.6 + (y === yW - 6 ? 1.2 : 0))); K.spar(B, 214, yW, 196, yW - 62, 5, 3, { R: Rb, b: 1.5 }); K.spar(B, 196, yW - 50, 226, yW - 54, 2, 2, { R: Rb });
    K.weed(B, 200, 396, yW, 3, { seed: 4, dens: 0.6 }); K.weed(B, 232, 300, yW - 1, 4, { seed: 5, dens: 0.5 }); for (let x = 200; x < 396; x += 3) if (pn(x, 8, 4) > 0.55) { B.px(x, yW + 1, Mo[0]); B.px(x + 1, yW + 1, Mi[2]); } } },
]);

// 7: the warehouse hold: the floor over it seen from below (joists on a summer beam, the hoist hatch), posts on bolsters with iron knees, a boarded back wall with
// two loopholes open on the moonlit river (a wall crane's jib swung in at one), bales and casks, a bale slung on the hoist rope, a level skin of standing water
const nightView = (T, x0, y0, w, h, sd, moon) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const v = 1.4 + (y - y0) / h * 3; T.px(x, y, at(Sk, Math.floor(v)));   /* flat bands */ }
  const yw = y0 + h - 14; for (let x = x0; x < x0 + w; x++) { const hh = 5 + Math.round(pn(x * 3, 16, sd) * 9); for (let y = yw - hh; y < yw; y++) T.px(x, y, at(Dp, 1.6)); if (pn(x * 3, 8, sd + 4) > 0.8) T.rect(x, yw - hh + 3, 2, 2, at(Wd, 2)); for (let y = yw; y < y0 + h; y++) T.px(x, y, ((y + (x >> 2)) % 4 === 0) ? Mi[2] : Wt[2]); }
  void moon; };   // no moon in a loophole's view: the strip tiles every 512 px, so it would show twice, and the night has one moon
export const warehouseHold = strip(240, { top: 0.5, bot: 1.0 }, [
  { t: 0.28, rim: false, fn: (B, H) => { const fl = 224, bm = 34;
    K.boards(B, 0, bm, W, fl, { seed: 31, bw: 8, b: 1.3 }); K.timber(B, 0, 136, W, 141, { R: Wd, b: 1.4, seed: 2 });
    for (let x = 0; x < W; x++) for (let y = 0; y < bm - 6; y++) { const k = x % 16; B.px(x, y, k < 9 ? at(Wd, 1.5 + (k === 8 ? 0.8 : k === 0 ? -0.8 : 0) + (y > bm - 10 ? 0.5 : 0)) : at(Bk, 0.6 + (y < 4 ? 0 : 0.4))); }
    K.timber(B, 0, bm - 6, W, bm + 4, { R: Wd, b: 1.8, seed: 3 });
    for (let y = 0; y < bm - 6; y++) for (let x = 296; x < 344; x++) B.px(x, y, at(Dp, 0.4)); K.timber(B, 292, 0, 296, bm - 6, { R: Wd, b: 1.6 }); K.timber(B, 344, 0, 348, bm - 6, { R: Wd, b: 2 });
    for (const [cx, sd] of [[96, 1], [416, 2]]) { K.doorway(B, cx, 140, { w: 42, h: 70, j: 6, lh: 8, floor: false }); B.L.push((T) => nightView(T, cx - 21, 70, 42, 70, sd, sd === 2 ? [cx + 8, 84] : null)); }
    for (const px of [0, 192, 320]) { K.timber(B, px - 7, bm + 4, px + 7, H, { R: Wd, b: 1.6, seed: px }); K.timber(B, px - 22, bm + 4, px + 22, bm + 12, { R: Wd, b: 1.9, end: true }); K.knee(B, px + 7, bm + 12, 9, 1); K.knee(B, px - 8, bm + 12, 9, -1); }
    for (let y = 108; y < fl; y++) { B.px(250, y, Rb[2]); B.px(251, y, Rb[1]); B.px(262, y, Rb[3]); B.px(263, y, Rb[1]); if ((y - 108) % 10 === 5) B.hline(251, 262, y, Rb[3]); }
    for (let y = fl; y < H; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Wd, y === fl ? 2.2 : 1.2)); } },
  { t: 0.1, rim: false, fn: (B, H) => { const fl = 224;
    for (const [x0, n, h, R] of [[18, 3, 20, Rb], [136, 2, 22, Rg], [364, 3, 19, Rb]]) for (let r = 0; r < n; r++) for (let c = 0; c < (r === n - 1 ? 1 : 2); c++) K.bale(B, x0 + c * 31 + (r === n - 1 ? 15 : 0), fl - r * h, 29, h, { b: R === Rb ? 1.1 : 1.3, R });
    for (const [cx, by] of [[218, fl], [242, fl], [230, fl - 32]]) K.barrel(B, cx, by, 32, 22);
    for (const cx of [466, 490]) K.barrel(B, cx, fl, 34, 22, { salt: true });
    // a wall crane at the right loophole: an oak post on pivots, a jib, a rope over its sheave down to a hook
    K.timber(B, 444, 64, 450, fl, { R: Wd, b: 1.8 }); K.timber(B, 444, 66, 486, 72, { R: Wd, b: 2, end: true }); K.brace(B, 448, 110, 476, 72, 4, { R: Wd }); K.block(B, 482, 72, 6); K.rope(B, 481, 80, 481, 118, 0); K.hook(B, 481, 118);
    // the hoist: the rope down through the hatch to a hook with a slung bale (its foot well over the floor)
    K.block(B, 320, 0, 8); K.rope(B, 319, 10, 319, 100, 0); K.rope(B, 323, 10, 323, 90, 0); K.hook(B, 319, 100); K.rope(B, 307, 114, 320, 106, 0); K.rope(B, 333, 114, 321, 106, 0); K.bale(B, 304, 134, 32, 22, { b: 1.4 }); } },
  { water: { y: 228, depth: 12, seed: 2 } },
]);

// 8: the fish market: an open-sided hall of oak posts with straight knee braces under a deep eave; through it the night river and the far bank; the stalls shut
// for the night (slab counters at belt height, boards stood up against them), fish boxes and creels, a steelyard hung high from the tie beam; flat cross-gables
// and a louvred lantern on the roof; wet flags with a gutter at the foot
export const fishMarket = strip(208, { top: 0.9, bot: 4.4, y1: 190, moon: [400, 22, 8], stars: [60, 18, 3], clouds: [[150, 5, 4, 60, 200]] }, [
  { t: 0.62, fn: (B, H) => { farRoofs(B, 168, { seed: 25, h0: 22, dh: 28 }); } },
  { water: { y: 168, depth: 22, seed: 4 } },
  { mist: [176, 14, 6, 1] },
  { t: 0.12, fn: (B, H) => { const fl = 194, tb = 86, eaveY = 60;
    for (let y = eaveY; y < tb; y++) for (let x = 0; x < W; x++) B.px(x, y, at(Bk, 1.1 + (((x + 4) % 12) === 0 ? -0.8 : 0) + (y === tb - 1 ? -0.6 : 0)));
    K.eave(B, -4, W + 4, eaveY - 6, 6);
    for (const [gx, gw] of [[64, 104], [320, 120]]) K.gable(B, gx - gw / 2, gx + gw / 2, eaveY - 6, 34, { fill: 'strakes', sh: 6, seed: gx });
    { const lx0 = 160, lx1 = 256; for (let x = lx0; x < lx1; x++) for (let y = eaveY - 22; y < eaveY - 6; y++) B.px(x, y, ((y - eaveY + 22) % 4 === 3) ? Bk[0] : at(Bk, 2 + (x > lx1 - 4 ? 0.6 : 0))); for (const px of [lx0, lx1 - 4]) K.timber(B, px, eaveY - 24, px + 4, eaveY - 6, { R: Bk, b: 1.8 }); K.eave(B, lx0 - 6, lx1 + 6, eaveY - 28, 5); }
    K.timber(B, -4, tb, W + 4, tb + 8, { R: Wd, b: 1.9, seed: 7 });
    // the stalls (between the posts), then the posts and braces in front of them
    for (let x0 = 0; x0 < W; x0 += 128) for (const [dx, k0] of [[14, 0], [78, 1]]) { const sx = x0 + dx, cw = 40, kind = sx === 270 ? 2 : sx === 462 ? 3 : k0; K.timber(B, sx, fl - 38, sx + cw, fl - 33, { R: Rb, b: 2.1, end: true }); for (const lx of [sx + 3, sx + cw - 6]) K.timber(B, lx, fl - 33, lx + 3, fl, { R: Wd, b: 1.6 }); K.timber(B, sx + 2, fl - 12, sx + cw - 2, fl - 9, { R: Wd, b: 1.6 });
      if (kind === 0) { K.boards(B, sx + 4, fl - 72, sx + cw - 6, fl - 38, { bw: 6, seed: sx, b: 1.6 }); K.strap(B, sx + 4, fl - 66, sx + cw - 6, fl - 64, { step: 11 }); }
      else if (kind === 2) { for (let r = 0; r < 4; r++) { const by = fl - 38 - r * 9, bx = sx + 4 + (r & 1) * 4; for (let y = by - 9; y < by; y++) for (let xx = bx; xx < bx + 30 - r * 3; xx++) B.px(xx, y, at(Wd, 1.5 + (y === by - 9 ? 1.1 : 0) + (xx === bx + 29 - r * 3 ? 0.6 : 0) + ((y - by + 9) === 4 ? -1 : 0))); } for (let x = sx + 8; x < sx + 28; x += 5) { B.hline(x, x + 2, fl - 75, St[4]); B.hline(x, x + 2, fl - 74, St[3]); } }
      else if (kind === 3) { K.timber(B, sx - 2, fl - 78, sx + cw + 2, fl - 75, { R: Rb, b: 1.6 }); for (let x = sx + 2; x < sx + cw - 2; x += 6) { const L = 14 + Math.floor(hash(x, 3, 9) * 5); for (let j = 0; j < L; j++) { const hw = j < 2 ? 0 : 1; for (let i = -hw; i <= hw; i++) B.px(x + i, fl - 75 + j, at(Rb, 1.5 + (i === hw ? 0.9 : 0) + (j < 2 ? 0.6 : 0))); } } }
      else { for (let r = 0; r < 2; r++) { const by = fl - 38 - r * 9; for (let y = by - 9; y < by; y++) for (let xx = sx + 6 + r * 3; xx < sx + 32 + r * 3; xx++) B.px(xx, y, at(Wd, 1.7 + (y === by - 9 ? 1.2 : 0) + (xx === sx + 31 + r * 3 ? 0.6 : 0) + ((y - by + 9) === 4 ? -1 : 0))); } }
      if (kind !== 3) for (let y = fl - 14; y < fl; y++) for (let x = sx + 8; x < sx + 24; x++) { const q = (y - fl + 14) / 14; if (Math.abs(x - sx - 16) > 6 + q * 2) continue; B.px(x, y, ((x + y) % 3 === 0) ? Rg[1] : at(Rg, 2.4 + (x > sx + 18 ? 0.6 : 0) - (y === fl - 14 ? -0.6 : 0))); } }
    for (let px = 0; px < W; px += 64) { K.timber(B, px - 4, tb + 8, px + 5, fl, { R: Wd, b: 1.9, seed: px }); K.brace(B, px - 4, tb + 30, px - 24, tb + 8, 5, { R: Wd, b: 1.8 }); K.brace(B, px + 5, tb + 30, px + 25, tb + 8, 5, { R: Wd, b: 2 }); K.timber(B, px - 7, fl - 4, px + 8, fl, { R: St, b: 2.2 }); }
    const sx = 224; B.vline(sx, tb + 8, tb + 16, Ir[2]); K.spar(B, sx - 20, tb + 18, sx + 26, tb + 18, 3, 2, { R: Ir, b: 2 }); B.rect(sx + 18, tb + 19, 4, 5, Ir[1]); B.vline(sx - 16, tb + 19, tb + 30, Ir[2]); B.rect(sx - 22, tb + 30, 13, 3, Ir[2]); B.hline(sx - 22, sx - 10, tb + 30, Ir[4]);
    { const lx = 470; B.vline(lx, tb + 8, tb + 14, Ir[2]); K.lantern(B, lx, tb + 14, { lit: false }); }
    for (let x = 0; x < W; x++) for (let y = fl; y < H; y++) { const k = (x + 7) % 40; B.px(x, y, y === fl ? St[3] : y === fl + 1 ? St[2] : k === 0 ? St[0] : y > H - 5 ? Wt[1] : at(St, 1.6)); } } },
]);

export const ITEMS = [
  { k: 'par_boat_shed', title: 'Inside a boat-shed: a hull in frame on the stocks, keel blocks, shores and staging, trusses over a hull-plank back wall', paint: boatShed },
  { k: 'par_river_wall', title: 'The river wall: coping, cast bollards and a jib crane, fenders, rungs and rings, a sunk barge awash at its moorings', paint: riverWall },
  { k: 'par_warehouse_hold', title: 'Inside a drowned warehouse: posts on bolsters, a hoist through the hatch, bales and casks, loopholes on the moon, standing water', paint: warehouseHold },
  { k: 'par_fish_market', title: 'The closed fish market: oak arcade with arched knee braces, stall flaps down, fish boxes, a steelyard hung high, a ridge lantern', paint: fishMarket },
];
