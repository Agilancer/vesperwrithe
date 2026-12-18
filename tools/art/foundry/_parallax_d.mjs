// The Foundry's parallax, part D (the roster is at the top of `_parallax_a.mjs`): the bell tower going up in the works yard, the inscription shop, the
// loam mill; the trusses of a new casting shed being raised (near silhouette).
import * as P from './_parallax_kit.mjs';
const { K, W, room, floorBand, doorway, silStrip, TIER, silFoot, MS, LIT, ell, night, at, cl, hash, hx, pn, pf, Dp, St, Lp, Ea, Ch, Gb, FB, TB, ML, LO, SA, BZ, IR, OK, Sk, Cd, Rg } = P;

// ---- 12 the belfry works: the bell tower going up, under the night ------------------------------------------------------------------------------------
// the tower's stone stage in squared rubble with long-and-short quoins and its arched opening, the oak bell frame going up on it (a post still lying on the
// stage), scaffold at its left face, the gin pole at its right hoisting a bell; in the yard squared blocks stacked for the next lift, the banker with a block
// on it; the night over all (its bands placed unlike the scrap yard's)
const belfryWorks = room(256, (c, H) => { const yf = H - 8;
  // ONE layer: the tower going up fills the strip, its scaffold carried on across the whole yard on both sides of it; the night only in the gaps
  // the night over the works is overcast, a low mist over the town's roofs (no moon): mist blues in bands, dithered where they meet
  for (let y = 0; y < yf; y++) { const q = y / yf; for (let x = 0; x < W; x++) c.T.px(x, y, q > 0.62 && (q > 0.7 || ((x + y) & 1)) ? K.Mi[1] : K.Mi[0]); }
  { const T = c.T, m = St[1], r = St[2]; for (let x = 0; x < W; x++) { const top = yf - 46 - Math.round(pn(x, 0, 64, 1, 13) * 18); for (let y = top; y < yf; y++) T.px(x, y, y === top ? r : m); } }
  c.layer(0.12, (B) => {
    // the scaffold: standards (each its own height), ledgers lashed across at each side's own lifts, boarded where men work, a brace in each bay its own
    // way, ladders between the lifts; the right side's ledgers run on round to the standard at the left (the strip wraps)
    const L = [[6, 0], [36, 26], [70, 10]], R = [[352, 12], [392, 40], [438, 2], [474, 24], [500, 34]];
    for (const [x, top] of [...L, ...R]) for (let y = top; y < yf; y++) { B.px(x, y, at(OK, 2)); B.px(x + 1, y, at(OK, 3)); B.px(x + 2, y, at(OK, 1.6)); }
    const ledger = (xa, xb, y, board) => { for (let x = xa; x <= xb; x++) { B.px(x, y, at(OK, 3.2)); B.px(x, y + 1, at(OK, 2.2)); B.px(x, y + 2, at(OK, 1.2)); if (board) for (let j = -5; j < 0; j++) B.px(x, y + j, at(OK, j === -5 ? 3.8 : (x % 23 === 0 ? 1.4 : 2.6))); } };
    for (const [y, bd] of [[yf - 44, false], [yf - 96, true], [yf - 152, false], [yf - 206, true]]) ledger(6, 74, y, bd);
    for (const [y, bd] of [[yf - 58, true], [yf - 118, false], [yf - 170, true], [yf - 222, false]]) ledger(352, W + 8, y, bd);
    for (const [xa, ya, xb, yb2] of [[8, yf - 2, 36, yf - 44], [70, yf - 96, 38, yf - 152], [354, yf - 2, 392, yf - 58], [440, yf - 58, 474, yf - 118], [500, yf - 118, 474, yf - 170], [394, yf - 170, 438, yf - 222]]) K.strut(B, xa, ya, xb, yb2, 3, { b: 2.2 });
    for (const [x, ya, yb2] of [[48, yf - 2, yf - 101], [410, yf - 58, yf - 123], [452, yf - 170, yf - 227]]) { for (let y = yb2; y < ya; y++) { B.px(x, y, at(OK, 2.6)); B.px(x + 9, y, at(OK, 3.2)); } for (let y = yb2 + 3; y < ya; y += 6) for (let xx = x + 1; xx < x + 9; xx++) B.px(xx, y, at(OK, 2.4)); }
    // the tower: the stone stage going up, the oak frame on it, its own scaffold and the gin pole hoisting a bell
    K.belfry(B, 214, yf, { w: 196, stage: 150, frame: 74, b: 2.3, bell: 30 });
    // the next lift of stone stacked at the foot of the right scaffold; the banker with a block being worked; a tub of lime mortar
    for (const [x, y, w, h] of [[372, yf - 12, 30, 12], [403, yf - 12, 22, 12], [426, yf - 12, 26, 12], [378, yf - 22, 24, 10], [404, yf - 22, 30, 10]]) K.block(B, x, y, x + w, y + h, St, 2.8 + hash(x, y, 2) * 0.6, { lt: 1.2 });
    for (const x of [460, 492]) K.block(B, x, yf - 22, x + 10, yf, St, 2.4); K.block(B, 454, yf - 28, 508, yf - 22, St, 3.2, { lt: 1.2 }); K.block(B, 466, yf - 42, 494, yf - 28, St, 3, { lt: 1.4 });
    K.block(B, 20, yf - 16, 46, yf, OK, 2.4, { lt: 1.2 }); for (let x = 21; x < 45; x++) B.px(x, yf - 17, at(ML, 4)); for (const y of [yf - 12, yf - 5]) B.hline(20, 45, y, at(IR, 2.2)); });
  floorBand(c.T, yf, H, { R: ML, b: 1.9, seed: 34 });
});

// ---- 13 the inscription shop: lime plaster on lath between oak studs -------------------------------------------------------------------------------------
// the plaster warm and worn (the studs showing where it has come away), a narrow window; carved frieze boards hung on the wall (running vines, never
// letters); the long bench with a wax pot on a banked brazier, ornament moulds and cut strips of wax; the false bell on its hearth at the right with its
// band of wax ornament going on round the shoulder, the turning board stood by it
const PL = [Dp[1], Lp[1], Lp[1], Lp[2], Lp[3]];
const inscriptionShop = room(208, (c, H) => { const yf = H - 6;
  c.layer(0.3, (B) => { const studs = [0, 58, 104, 170, 222, 300, 344, 430, 468];
    for (let y = 0; y < yf; y++) for (let x = 0; x < W; x++) { const f = pn(x, y, 32, 32, 41); let t = 2 + (pf(x, y, 40) - 0.5) * 0.9 - (y > yf - 30 ? 0.6 : 0); B.px(x, y, at(PL, t)); }
    for (const x of studs) { let x0 = x; for (let y = 0; y < yf; y++) { const show = pn(x, y, 8, 24, 43) < 0.42; if (show) { B.px(x0, y, at(OK, 2.1)); B.px(x0 + 1, y, at(OK, 2.6)); B.px(x0 + 2, y, at(OK, 3)); B.px(x0 + 3, y, at(OK, 1.6)); } } }
    K.beam(B, 0, 0, W, 8, { b: 2.2, seed: 41 });
    // the narrow window: a tall light in a wooden frame, the night in it, its sill
    for (let y = 22; y < 88; y++) for (let x = 120; x < 136; x++) B.px(x, y, at(Sk, y < 50 ? 2 : 3)); for (const x of [117, 136]) K.post(B, x, 20, x + 3, 90, { b: 2.6 }); K.block(B, 115, 88, 141, 92, OK, 3); K.block(B, 115, 18, 141, 22, OK, 2.6); B.hline(120, 135, 54, at(OK, 2.4)); });
  c.layer(0.14, (B) => {
    // the frieze boards: a running vine carved along a board (a sinuous stem, leaves alternating), two boards unlike in length
    for (const [x0, x1, y] of [[176, 300, 40], [20, 96, 64]]) { K.beam(B, x0, y, x1, y + 14, { b: 2.2, seed: y, checks: false }); for (let x = x0 + 4; x < x1 - 4; x++) { const v = Math.round(y + 7 + Math.sin((x - x0) / 7) * 3); B.px(x, v, at(OK, 4)); B.px(x, v + 1, at(OK, 1.2)); if ((x - x0) % 14 === 3) { const s = Math.sin((x - x0) / 7) > 0 ? -1 : 1; B.px(x + 1, v + s * 2, at(OK, 4)); B.px(x + 2, v + s * 2, at(OK, 3.4)); B.px(x + 2, v + s * 3, at(OK, 1.4)); } } }
    // the bench and what is on it
    K.beam(B, 8, yf - 46, 300, yf - 38, { b: 2.7, seed: 3 }); for (const x of [16, 150, 284]) K.post(B, x, yf - 38, x + 7, yf, { b: 2.2 }); K.beam(B, 16, yf - 14, 290, yf - 10, { b: 2.2 });
    // the brazier (iron bowl on legs, banked: its coals dark) and the wax pot on it
    K.block(B, 40, yf - 60, 66, yf - 52, IR, 1.8, { lt: 1.2 }); for (let x = 42; x < 64; x++) B.px(x, yf - 61, at(Rg, (x & 3) === 0 ? 2 : 1)); K.block(B, 44, yf - 76, 62, yf - 61, IR, 2.2, { lt: 1.4 }); K.rod(B, 46, yf - 52, 42, yf - 46, { w: 2 }); K.rod(B, 60, yf - 52, 64, yf - 46, { w: 2 }); K.rod(B, 62, yf - 72, 72, yf - 80, { w: 2, b: 2.4 });
    // moulds (boxwood blocks, their cut hollows dark) of unlike size, and cut strips of wax laid along the bench
    for (const [x, w, h] of [[90, 18, 8], [112, 12, 10], [128, 22, 7]]) { K.block(B, x, yf - 46 - h, x + w, yf - 46, OK, 3.2, { lt: 1 }); B.rect(x + 3, yf - 46 - h + 2, w - 6, 2, Dp[0]); }
    for (const [x, l] of [[176, 34], [214, 18], [236, 44]]) for (let i = 0; i < l; i++) { B.px(x + i, yf - 47, at(Ch, 0)); B.px(x + i, yf - 48, at(Gb, 1)); }
    // the false bell on its hearth: loam, a band of wax ornament round its shoulder (cream, raised), the turning board stood by it
    K.block(B, 360, yf - 10, 476, yf, FB, 2.2, { lt: 1.2 }); const g = K.bell(B, 418, yf - 10, 92, { kind: 'pattern', seed: 13, canons: false });
    for (let y = g.top + 16; y < g.top + 22; y++) { const hw = g.hw((y - g.top) / 92); for (let x = Math.round(418 - hw) + 1; x < 418 + hw - 1; x++) { const u = (x - 418) / hw, k = (x + (y - g.top) * 3) % 9; B.px(x, y, at(Ch, (y === g.top + 16 ? 1 : k < 3 ? 0.6 : 0) + (u > 0.4 ? 0.4 : 0))); if (y === g.top + 21) B.px(x, y, at(Gb, 0)); } }
    K.strickleBoard(B, 486, yf - 2, 98, { k: 18, b: 2.4 });
    // the founder's drawing board leaned on the wall between bench and hearth: deal planks, the bell's half section set out full size in chalk on it
    // (the outer profile, the inner, the axis, the marks of the mouldings), the setting-out square hung on its corner
    { const bx = 304, bw = 50, bt = yf - 96, lean = (y) => Math.round((y - bt) / (yf - bt) * 7);
      for (let y = bt; y < yf - 1; y++) for (let x = 0; x < bw; x++) { const X = bx + x + 7 - lean(y), seam = x % 17 === 16; B.px(X, y, at(OK, seam ? 2 : 3.4 + (x === bw - 1 ? 0.8 : x === 0 ? -1 : 0) + (pf(X, y, 38) - 0.5) * 0.4)); }
      for (let x = 0; x < bw; x++) { B.px(bx + x + 7, bt, at(OK, 4.4)); B.px(bx + x, yf - 2, at(OK, 1.6)); }
      const ph = 76, pt = bt + 9, ax = 6; const D2 = ph * 1.25 / 2 * 0.9;
      for (let y = pt; y < pt + ph; y++) { const t = (y - pt) / ph, xo = ax + Math.round(K.bellF(t) * D2 * 0.98), th = t < 0.62 ? 3 : 3 + Math.round((t - 0.62) * 14), xi = xo - th;
        for (const [x, c] of [[xo, Ch[2]], [xo - 1, Ch[1]], [xi, Ch[1]]]) if (x > 1 && x < bw - 1) B.px(bx + x + 7 - lean(y), y, c);
        if (y % 3 === 0) B.px(bx + ax + 7 - lean(y), y, Ch[1]); }
      for (const m of [0.085, 0.24, 0.64, 0.86]) { const y = Math.round(pt + m * ph), xo = ax + Math.round(K.bellF(m) * D2 * 0.98); for (let x = xo + 2; x < Math.min(bw - 2, xo + 6); x++) B.px(bx + x + 7 - lean(y), y, Ch[1]); }
      for (let i = 0; i < 18; i++) { B.px(bx + bw + 4 - lean(bt + 4) - i, bt + 4 + Math.round(i * 0.15), at(IR, 3)); } for (let j = 0; j < 14; j++) B.px(bx + bw + 4 - lean(bt + 4 + j), bt + 4 + j, at(IR, 2.6)); }
    // a high shelf on two brackets over the hearth: the boxes of letter stamps and ornament moulds, each its own size, a roll of wax sheet
    K.beam(B, 336, 50, 476, 55, { b: 2.6, seed: 9, checks: false }); for (const x of [346, 456]) { K.block(B, x, 55, x + 4, 66, OK, 2.2); K.strut(B, x + 2, 64, x + 12, 56, 2, { b: 2 }); }
    for (const [x, w, h, R, b2] of [[340, 22, 12, OK, 2.6], [364, 14, 18, OK, 3.2], [382, 30, 9, OK, 2], [418, 10, 14, IR, 2.2], [434, 26, 11, OK, 2.8]]) { K.block(B, x, 50 - h, x + w, 50, R, b2, { lt: 1.2 }); B.hline(x + 2, x + w - 3, 50 - h + 3, at(R, b2 - 1.4)); }
    for (let y = 40; y < 50; y++) for (let x = 462; x < 472; x++) { const d = Math.hypot(x + 0.5 - 467, y + 0.5 - 45); if (d < 5) B.px(x, y, at(Ch, d < 1.5 ? 0 : x > 467 ? 1.4 : 0.6)); } });
  floorBand(c.T, yf, H, { R: OK, b: 1.6, seed: 37 });
});

// ---- 14 the loam mill: rammed earth in lifts --------------------------------------------------------------------------------------------------------------
// a wall of rammed earth built in lifts (each a band of its own tone, the lift lines dark, the putlog holes of the shuttering in rows at no even pitch);
// the pan mill (the bgobj design) driven off the line shaft from the right; loam heaped by it, a bale of hair and a tub of water for the mix, the barrow
const loamMill = room(224, (c, H) => { const yf = H - 6;
  c.layer(0.42, (B) => { const lifts = []; let y = yf; while (y > 0) { const h = 28 + Math.floor(hash(lifts.length, 1, 51) * 3) * 4; lifts.push([y - h, y]); y -= h; }
    lifts.forEach(([y0, y1], i) => { for (let yy = Math.max(0, y0); yy < y1; yy++) for (let x = 0; x < W; x++) { let t = 3 + (hash(i, 2, 52) - 0.5) * 0.6 + (pf(x, yy, 53) - 0.5) * 0.8 + ((yy - y0) % 7 === 0 ? -0.35 : 0) + (yy - y0 < 2 ? -0.5 : 0); if (yy === y1 - 1) t = 1.8; const pb = hash(Math.floor(x / 3), Math.floor(yy / 2), 57); if (pb > 0.985) t = 4.2; else if (pb > 0.975) t = 2; B.px(x, yy, at(Ea, t - 0.9)); }
      let x = Math.floor(hash(i, 3, 55) * 40); while (x < W) { if (y1 - y0 > 6) { B.rect(x, y1 - 6, 4, 3, Dp[1]); B.px(x + 3, y1 - 4, at(Ea, 4)); } x += 52 + Math.floor(hash(x, i, 56) * 50); } });
    doorway(B, 52, yf, { w: 40, h: 74, b: 2.2 }); });
  c.layer(0.14, (B) => {
    K.beam(B, 0, 36, W, 44, { b: 2.2, seed: 5 }); for (const x of [196, 330, 468]) K.rod(B, x, 44, x, 60, { w: 2, b: 2.2 });
    const m = K.panMill(B, 230, yf, { w: 100, r: 16, shaft: true });
    // the line shaft on, out to the right, its drum and the belt going up through the floor of the shed above
    for (let x = 330; x < W; x++) { B.px(x, m.fy + 8, at(IR, 3)); B.px(x, m.fy + 9, at(IR, 1.4)); } for (const x of [330, 468]) B.rect(x - 2, m.fy + 4, 5, 8, at(IR, 2.2)); K.block(B, 400, m.fy + 1, 412, m.fy + 17, IR, 2, { lt: 1.4 }); for (let y = 44; y < m.fy + 1; y++) { B.px(401, y, at(Rg, 2)); B.px(410, y, at(Rg, 3)); }
    // loam heaped, the hair bale (bound in two cords), the water tub (staves and hoops), a barrow with its legs and handle
    K.sandHeap(B, 128, yf, 64, 22, { R: LO, b: 3, seed: 8 }); K.block(B, 356, yf - 20, 388, yf, Gb, 1, { lt: 1 }); for (const x of [364, 380]) for (let y = yf - 20; y < yf; y++) B.px(x, y, at(Rg, 2.4));
    for (let y = yf - 22; y < yf; y++) for (let x = 404; x < 430; x++) B.px(x, y, at(OK, 2.4 + (x === 429 ? 1 : x === 404 ? -1 : 0) + ((x - 404) % 5 === 0 ? -0.5 : 0))); for (const y of [yf - 19, yf - 6]) B.hline(403, 430, y, at(IR, 2.6));
    K.block(B, 440, yf - 18, 478, yf - 8, OK, 2.4); K.pulley(B, 470, yf - 6, 5, { b: 2.4 }); K.rod(B, 440, yf - 14, 420, yf - 4, { w: 2, b: 2.6 }); });
  floorBand(c.T, yf, H, { R: LO, b: 1.8, seed: 41 });
});

// ---- silhouettes -----------------------------------------------------------------------------------------------------------------------------------------
// (near) a new casting shed going up: its first truss raised on its posts (tie beam, king post, principals, struts), the second being hauled up on its foot
// by a gin pole (drawn tilted from its geometry, never a turned bitmap), timbers stacked on trestles
const silTrusses = silStrip(192, (B, H) => { const yf = H - 8;
  const truss = (pts, w) => { for (const [a, b] of pts) K.strut(B, a[0], a[1], b[0], b[1], w, { b: 2.4 }); };
  // the raised truss: posts, tie, principals, king post, struts, the knee braces
  { const x0 = 40, x1 = 250, ty = 82, ry = 22, cx = (x0 + x1) / 2; K.post(B, x0, ty, x0 + 10, yf, { b: 2.3 }); K.post(B, x1 - 10, ty, x1, yf, { b: 2.3 }); K.beam(B, x0 - 6, ty, x1 + 6, ty + 9, { b: 2.4 });
    truss([[[x0 - 4, ty], [cx, ry]], [[x1 + 4, ty], [cx, ry]], [[cx - 1, ry + 4], [cx - 1, ty]], [[cx - 2, ty - 10], [x0 + 46, ty - 32]], [[cx + 2, ty - 10], [x1 - 46, ty - 32]], [[x0 + 8, ty + 40], [x0 + 40, ty + 8]], [[x1 - 8, ty + 40], [x1 - 40, ty + 8]]], 6); }
  // the second truss, tilted up about its left foot (a = 34 degrees), the gin pole behind it and the fall to its apex
  { const fx = 300, fy = yf - 2, a = 34 * Math.PI / 180, R = (x, y) => [Math.round(fx + x * Math.cos(a) + y * Math.sin(a)), Math.round(fy - x * Math.sin(a) + y * Math.cos(a))], sp = 150, rs = 46;
    truss([[R(0, 0), R(sp, 0)], [R(0, 0), R(sp / 2, -rs)], [R(sp, 0), R(sp / 2, -rs)], [R(sp / 2, -rs + 4), R(sp / 2, 0)]], 6); const ap = R(sp / 2, -rs);
    K.strut(B, 440, yf, 426, 18, 6, { b: 2.3 }); K.cord(B, 426, 20, 500, yf, { b: 2.2 }); K.cord(B, 426, 20, 360, 4, { b: 2.2 }); B.rect(418, 22, 12, 10, MS); K.strut(B, 424, 30, ap[0], ap[1], 2, { b: 2.4 }); K.strut(B, 426, 30, 470, yf - 20, 2, { b: 2.4 }); B.rect(466, yf - 26, 14, 12, MS); }
  // timbers on two trestles
  for (const x of [468, 500]) { K.strut(B, x - 8, yf, x, yf - 26, 4, {}); K.strut(B, x + 8, yf, x, yf - 26, 4, {}); } for (let k = 0; k < 3; k++) B.rect(456, yf - 32 - k * 6, 58 - k * 8, 6, MS);
  silFoot(B, H, 8, { seed: 9 });
}, { pal: P.TIERS.near4 });

export const ITEMS = [
  { k: 'par_belfry_works', title: 'The belfry works in one: the bell tower going up fills the strip, its stone stage and oak frame, the gin pole hoisting a bell, the scaffold carried on across the yard in lifts (boarded, braced, laddered), the next stones and the banker; the night only between', paint: belfryWorks },
  { k: 'par_inscription_shop', title: 'The inscription shop: worn lime plaster between oak studs, a narrow window, carved vine friezes, the bench with a wax pot on a banked brazier and ornament moulds, the false bell taking its band of wax ornament, the drawing board with the bell set out full size in chalk, a high shelf of stamp boxes', paint: inscriptionShop },
  { k: 'par_loam_mill', title: 'The loam mill: rammed earth in lifts with the shuttering holes, the pan mill driven off the line shaft, loam heaped, a hair bale and a water tub for the mix, a barrow, the doorway', paint: loamMill },
  { k: 'par_sil_trusses', title: 'Silhouette (near): a new casting shed going up, its first truss raised on posts, the second being hauled up on its foot by a gin pole, timbers on trestles', paint: silTrusses },
];
