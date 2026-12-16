// The Drowned Wharf background objects, part C (roster at the top of _bgobj_a.mjs): the boat shed, the fish hall, the sunk cog's bow.
import * as K from './_bgobj_kit.mjs';
const { mk, at, hash, pn, Bk, Wd, Dp, St, Cd, Mi, Wt, Ir, Ea, Rg, Rb, Bn, Dt } = K;

// 8: an open boat-shed seen along its side: the roof as a band of tarred boards under its ridge, the eave plate on four posts with knees, the dark far wall; on the
// stocks a ship half built: clinker strakes run from the stem to amidships, aft of that only the frames stand (the garboards begun), the keel on its blocks,
// raking shores, a staging plank on trestles, a ladder, one lantern lit under the plate
export const boatShed = () => mk(404, 236, (T) => { const yb = 235, fl = 216, kl = 196, xs = 30, xe = 382, N = 13, open = 156;
  K.strakes(T, 4, 18, 400, 46, { sh: 6, seed: 2, b: 1.3 }); for (let x = 4; x < 400; x++) T.px(x, 18, Cd[3]); K.eave(T, 0, 404, 44, 5);
  K.boards(T, 8, 49, 396, fl, { R: Bk, b: 0.6, bw: 9, seed: 5, wear: 0.93 }); for (let x = 8; x < 396; x++) { T.px(x, 49, Bk[0]); T.px(x, 50, Bk[0]); }
  const sheer = (x) => 96 - 26 * ((x - 206) / 176) ** 2, bot = (x) => x < 60 ? kl - (60 - x) * 4.2 : x > 320 ? kl - (x - 320) ** 2 / 30.5 : kl;
  // the far side's frames seen through the open part, then the near side: planking or frames
  for (let fx = xs + 10; fx < open; fx += 12) for (let y = Math.ceil(sheer(fx)); y < bot(fx + 3); y++) { const t = (y - sheer(fx)) / (bot(fx) - sheer(fx)), off = Math.round(3 * Math.sin(t * Math.PI)) + 3; for (let i = 0; i < 4; i++) T.px(fx + off + i, y, at(Wd, 0.8 + (i === 3 ? 0.6 : 0))); }
  for (let x = xs; x <= xe; x++) { const s0 = sheer(x), b0 = bot(x); if (b0 <= s0) continue; for (let y = Math.ceil(s0); y < b0; y++) { const t = (y - s0) / (b0 - s0), k = Math.floor(t * N), f = t * N - k;
      if (x < open && k < N - 3 - Math.floor((open - x) / 60)) continue; let tn = 2 + (t > 0.7 ? -0.5 : t < 0.15 ? 0.3 : 0) + (hash(Math.floor((x + k * 37) / 90), k, 3) > 0.7 ? 0.3 : 0);
      if (f > 0.86) tn += 1.3; else if (f < 0.14) tn = 0.5; let c = at(Bk, tn); if (f > 0.4 && f < 0.6 && ((x + k * 5) % 15) === 0) c = Ir[3]; T.px(x, y, c); } }
  for (let fx = xs + 8; fx < open; fx += 12) for (let y = Math.ceil(sheer(fx)); y < bot(fx); y++) { const t = (y - sheer(fx)) / (bot(fx) - sheer(fx)), off = Math.round(3 * Math.sin(t * Math.PI)); if (t * N > N - 3 - Math.floor((open - fx) / 60)) continue; for (let i = 0; i < 5; i++) T.px(fx + off + i, y, at(Wd, 1.8 + (i === 4 ? 1 : i === 0 ? -0.9 : i === 3 ? 0.4 : 0))); }
  for (let x = xs; x <= xe; x++) { const s0 = Math.round(sheer(x)); if (bot(x) <= s0) continue; for (let j = 0; j < 4; j++) T.px(x, s0 - 1 + j, at(Wd, j === 0 ? 3 : j === 3 ? 0.9 : 1.9)); }
  // stem and sternpost, the keel, the keel blocks and wedges
  for (let y = 58; y < kl + 8; y++) { const x = y > 70 ? 320 + Math.sqrt(Math.max(0, (kl - y) * 30.5)) : 382 + (70 - y) * 0.2; for (let i = 0; i < 7; i++) T.px(Math.round(x) - 3 + i, y, at(Wd, 1.6 + (i > 4 ? 1 : i === 0 ? -0.8 : 0))); }
  for (let y = 62; y < kl + 8; y++) { const x = y < 70 ? 30 - (70 - y) * 0.6 : 60 - (kl - y) / 4.2; for (let i = 0; i < 7; i++) T.px(Math.round(x) - 3 + i, y, at(Wd, 1.5 + (i > 4 ? 1 : i === 0 ? -0.8 : 0))); }
  K.timber(T, 58, kl, 326, kl + 8, { R: Wd, b: 1.4, end: true });
  for (let x = 72; x < 320; x += 42) { K.timber(T, x, kl + 8, x + 22, kl + 14, { R: Wd, b: 1.6, end: true }); K.timber(T, x + 2, kl + 14, x + 20, fl, { R: Bk, b: 2.2, end: true }); for (let i = 0; i < 5; i++) T.hline(x + 22, x + 26 - i, kl + 9 + i, Wd[2]); }
  // shores to the bilge, the staging and its ladder
  for (const x of [96, 176, 252, 316]) K.brace(T, x - 16, fl, x, bot(x) - 34, 5, { R: Rb, b: 0.9, seed: x });
  for (const x of [168, 284]) { K.timber(T, x, 148, x + 5, fl, { R: Bk, b: 2.2 }); K.timber(T, x - 4, 144, x + 9, 148, { R: Bk, b: 2.4 }); } K.timber(T, 156, 140, 300, 145, { R: Rb, b: 1.1, end: true });
  for (let y = 140; y < fl; y++) { T.px(310, y, Rb[0]); T.px(311, y, Rb[1]); T.px(320, y, Rb[1]); T.px(321, y, Rb[2]); if ((y - 140) % 9 === 5) T.hline(312, 319, y, Rb[1]); }
  // the near posts with their knees, a lantern lit under the plate, the slip's floor of greased ways
  K.timber(T, 2, 49, 402, 56, { R: Bk, b: 2.3, end: true });
  for (const px of [2, 128, 262, 392]) { K.timber(T, px, 56, px + 10, fl, { R: Bk, b: 2.2, seed: px }); if (px > 2) K.knee(T, px - 1, 56, 12, -1); if (px < 392) K.knee(T, px + 10, 56, 12, 1); }
  K.lantern(T, 212, 56);
  for (let y = fl; y < yb + 1; y++) for (let x = 0; x < 404; x++) { const d = y - fl; T.px(x, y, d === 0 ? Wd[3] : d < 6 ? at(Wd, 1.5 - (d === 5 ? 0.8 : 0)) : at(Ea, 1.2 + (((x >> 3) + (y >> 2)) % 5 === 0 ? -0.6 : 0))); } for (let x = 0; x < 404; x += 60) K.bolt(T, x + 20, fl + 2); });

// 9: the fish-market hall seen at its gable end: the broad flat gable on its tie beam, a king post and raking struts, the louvred lantern on the ridge, posts
// with knee braces, the far end boarded dark; stockfish hung in rows on poles in the side bays; the slab counter on trestles in the middle bay with fish boxes,
// creels and a salt tub; the steelyard hung from the tie beam; a lantern lit; the flagged floor
export const fishHall = () => mk(404, 228, (T) => { const fl = 210, yb = 227, tb = 98, cx = 202;
  K.boards(T, 24, tb + 10, 380, fl, { R: Bk, b: 0.8, bw: 8, seed: 5, wear: 0.9 });
  // the gable, the louvred lantern on the ridge, tie beam, king post, struts
  { const l0 = cx - 24, l1 = cx + 24, lb = 40; for (let y = 16; y < lb; y++) for (let x = l0; x < l1; x++) { const k = (y - 16) % 5; T.px(x, y, x < l0 + 3 || x >= l1 - 3 ? at(Bk, 2 + (x >= l1 - 2 ? 0.8 : 0)) : k === 0 ? Bk[3] : k === 1 ? Bk[2] : Dp[0]); } K.gable(T, l0 - 6, l1 + 6, 16, 14, { fill: 'boards', bw: 4, seed: 8 }); K.eave(T, l0 - 8, l1 + 8, 14, 3); }
  K.gable(T, 6, 398, tb, 66, { fill: 'boards', bw: 7, seed: 3, finial: false }); K.eave(T, 2, 402, tb - 2, 4);
  K.timber(T, 12, tb, 392, tb + 10, { R: Bk, b: 2.3, end: true }); K.timber(T, cx - 4, 44, cx + 4, tb, { R: Bk, b: 2.2 }); for (const s of [-1, 1]) K.brace(T, cx + s * 3, tb - 4, cx + s * 78, 64, 6, { R: Bk, b: s > 0 ? 2.3 : 1.9, seed: s + 4 });
  for (const s of [-1, 1]) K.strap(T, cx - 6, tb - 12, cx + 6, tb - 6, { step: 6 });
  // posts and knees
  for (const px of [22, 124, 270, 372]) { K.timber(T, px, tb + 10, px + 10, fl, { R: Bk, b: 2.2, seed: px }); K.knee(T, px - 1, tb + 10, 14, -1); K.knee(T, px + 10, tb + 10, 14, 1); }
  // stockfish on poles in the side bays: split, dried, hung tail up in pairs
  for (const [p0, p1] of [[36, 120], [284, 366]]) for (const py of [118, 146]) { K.timber(T, p0 - 4, py, p1 + 4, py + 3, { R: Rb, b: 1.6 }); for (let x = p0 + 2; x < p1 - 4; x += 7) { const L = 16 + Math.floor(hash(x, py, 2) * 6); for (let j = 0; j < L; j++) { const hw = j < 3 ? 1 : j < L - 4 ? 2 : 1; for (let i = -hw; i <= hw; i++) T.px(x + i + (j > L - 4 ? (j & 1) : 0), py + 3 + j, at(Rb, 1.6 + (i === hw ? 1 : i === -hw ? -0.6 : 0.2) + (j < 3 ? 0.6 : 0))); } } }
  // the slab counter on trestles in the middle bay, boxes of fish, creels, a salt tub
  for (const x of [146, 246]) { K.brace(T, x - 6, fl, x, 172, 4, { R: Bk, b: 2 }); K.brace(T, x + 6, fl, x, 172, 4, { R: Bk, b: 2.3 }); }
  for (let y = 166; y < 174; y++) for (let x = 138; x < 258; x++) T.px(x, y, y === 166 ? St[5] : y === 167 ? St[4] : y === 173 ? St[1] : at(St, 2.6 + (x > 252 ? 0.6 : 0)));
  for (const [bx, bw] of [[144, 34], [184, 28], [218, 34]]) { for (let y = 154; y < 166; y++) for (let x = bx; x < bx + bw; x++) { const e = x === bx || x === bx + bw - 1 || y === 154; T.px(x, y, at(Wd, 1.6 + (e ? 0.8 : 0) + (y === 160 ? -0.8 : 0))); } for (let x = bx + 3; x < bx + bw - 4; x += 5) { T.hline(x, x + 3, 152, Mi[2]); T.hline(x, x + 3, 153, Mi[1]); T.px(x + 4, 153, Wt[2]); } }
  for (const [kx, ky] of [[160, fl], [232, fl]]) { for (let y = ky - 18; y < ky; y++) { const q = (y - ky + 18) / 18, hw = Math.round(9 - q * 2); for (let x = kx - hw; x <= kx + hw; x++) T.px(x, y, at(Rg, 2 + (((x + y) % 4) === 0 ? 0.8 : ((x - y) % 4) === 0 ? -0.8 : 0) + (x > kx + hw - 2 ? 0.6 : 0))); } T.hline(kx - 9, kx + 9, ky - 18, Rg[4]); }
  K.barrel(T, 200, fl, 22, 20, { b: 1.3, salt: true });
  // the steelyard: hung by a short chain, the beam with its notches, the hook and pan on the short arm, the pea on the long
  { const sy = 128, sx = 196; K.chainV(T, sx, tb + 10, sy, { s: 4 }); T.hline(sx - 14, sx + 34, sy, Ir[3]); T.hline(sx - 14, sx + 34, sy + 1, Ir[1]); for (let x = sx + 6; x < sx + 34; x += 4) T.px(x, sy - 1, Ir[2]); K.rope(T, sx - 12, sy + 2, sx - 18, sy + 14, 0, { R: Ir, b: 2 }); K.rope(T, sx - 12, sy + 2, sx - 6, sy + 14, 0, { R: Ir, b: 2 }); T.hline(sx - 21, sx - 3, sy + 14, Ir[3]); T.hline(sx - 20, sx - 4, sy + 15, Ir[1]);
    T.rect(sx + 23, sy + 2, 2, 5, Ir[2]); T.rect(sx + 20, sy + 6, 8, 7, Ir[1]); T.hline(sx + 20, sx + 27, sy + 6, Ir[3]); T.vline(sx + 27, sy + 7, sy + 12, Ir[3]); }
  K.lantern(T, 98, tb + 10); K.lantern(T, 306, tb + 10, { lit: false });
  // the flagged floor
  for (let y = fl; y < yb + 1; y++) for (let x = 6; x < 398; x++) { const d = y - fl, k = Math.floor((x + (d > 8 ? 14 : 0)) / 28); T.px(x, y, d === 0 ? St[4] : ((x + (d > 8 ? 14 : 0)) % 28) === 0 || d === 8 ? St[0] : at(St, 1.8 + (hash(k, d > 8 ? 1 : 0, 6) > 0.6 ? 0.5 : 0) - (d > 12 ? 0.6 : 0))); } });

// 10: a sunk cog's bow rearing out of the silt: tarred clinker below the tide line, the strakes above it bleached by sun and salt, the straight raked stem with its
// head, the cog's through-beams standing out of her side, the forecastle on top with its battlemented rail, a hole stove in her planking showing the frames,
// a broken mast stump with a shroud trailing; barnacles and weed on a LEVEL tide band across the tilted hull; silt heaped round her and water in front
export const cogBow = () => mk(300, 300, (T) => { const yb = 299, yW = 278, tide = 214, ox = 2, oy = 318, a = Math.atan2(1, 1.9), ca = Math.cos(a), sa = Math.sin(a), N = 12;
  const S = (u, v) => [ox + u * ca - v * sa, oy - u * sa - v * ca], U = (x, y) => [(x - ox) * ca + (oy - y) * sa, -(x - ox) * sa + (oy - y) * ca];
  const sheer = (u) => 118 + 34 * (u / 252) ** 2, bot = (u) => u < 196 ? 0 : (u - 196) * 2.9;
  // the mast stump (behind the forecastle, in front of nothing) and its trailing shroud
  { const [mx0, my0] = S(96, sheer(96) - 6), [mx1, my1] = S(96, sheer(96) + 40); K.spar(T, mx0, my0, mx1, my1, 14, 12, { R: Bk, b: 2 }); for (let i = 0; i < 10; i++) { const h = [0, 3, 1, 5, 2, 6, 3, 1, 4, 0][i]; for (let j = 0; j < h; j++) T.px(Math.round(mx1) - 5 + i, Math.round(my1) - j, at(Wd, 1.4 + (i > 6 ? 1 : 0))); } K.rope(T, mx1 + 2, my1 + 6, mx1 + 52, my1 + 52, 10, { b: 2 }); }
  // the hull: strakes, laps, roves, bleached above the tide, wet tar below; the stove-in hole with frames inside
  for (let y = 0; y < 300; y++) for (let x = 0; x < 300; x++) { const [u, v] = U(x + 0.5, y + 0.5); if (u < -40 || u > 252) continue; const s0 = sheer(u), b0 = bot(u); if (v < b0 || v > s0) continue;
    const t = (s0 - v) / (s0 - b0), k = Math.floor(t * N), f = t * N - k, wet = y > tide, hole = u > 122 && u < 164 && k >= 4 && k <= 7 && !(k === 4 && u > 154) && !(k === 7 && u < 130);
    if (hole) { const fr = ((Math.round(u) % 14) + 14) % 14; T.px(x, y, fr < 4 ? at(Wd, 1.2 + (fr === 3 ? 0.8 : 0)) : at(Dp, 0.5 + (fr === 4 ? -0.5 : 0))); continue; }
    let tn = (wet ? 1.5 : 2.1) + (hash(Math.floor((u + k * 29) / 70), k, 4) > 0.7 ? 0.3 : 0); if (f > 0.84) tn += wet ? 1.1 : 1.4; else if (f < 0.16) tn = wet ? 0.2 : 0.5; let c = at(Bk, tn); if (!wet && f >= 0.16 && f <= 0.84 && K.vnoise(u / 26, k * 1.7, 6) > 0.7) c = at(Wd, tn - 0.6);
    if (f > 0.45 && f < 0.6 && ((Math.round(u) + k * 6) % 16) === 0) c = Ir[2]; T.px(x, y, c); }
  // the hole's ragged edge: broken plank ends sticking out
  for (const u of [126, 142, 158]) { const s0 = sheer(u), vv = s0 - (4 / N) * (s0 - bot(u)), [x, y] = S(u, vv); T.rect(Math.round(x) - 1, Math.round(y), 3, 2, Bk[3]); }
  // sheer strake / gunwale and the through-beams' ends
  for (let u = -40; u < 252; u += 0.5) { const [x, y] = S(u, sheer(u)); for (let j = 0; j < 4; j++) T.px(x, y + j - 1, at(y + j - 1 > tide ? Bk : Wd, j === 0 ? 2.8 : j === 3 ? 0.6 : 1.6)); }
  for (const u of [62, 104, 176, 214]) { const [x, y] = S(u, sheer(u) - 26), X = Math.round(x), Y = Math.round(y); for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) { const w = Y + j > tide, ring = Math.max(Math.abs(i), Math.abs(j)) === 2; T.px(X + i, Y + j, at(w ? Bk : Wd, (w ? 2.2 : 1.4) + (i >= 4 || j <= -4 ? 1.1 : 0) + (ring ? -0.7 : 0))); }
    for (let i = -6; i <= 5; i++) T.px(X + i, Y + 6, Bk[0]); for (let j = -4; j <= 6; j++) T.px(X - 6, Y + j, Bk[0]); }
  // the stem: straight and raked, standing up past the castle to its head
  { const [x0, y0] = S(196, -10), [x1, y1] = S(196 + 196 / 2.9 * 0.95 + 18, 196 * 0.95 + 52); K.spar(T, x0, y0, x1, y1, 10, 9, { R: Wd, b: 1.4 }); }
  // the forecastle: deck beams out past the stem, a boarded front, the battlemented rail (merlons and crenels), a cleat of beam ends below
  { const u0 = 164, u1 = 270, vb = (u) => sheer(Math.min(u, 252)) - 2, H = 30;
    for (let y = 0; y < 300; y++) for (let x = 0; x < 300; x++) { const [u, v] = U(x + 0.5, y + 0.5); if (u < u0 || u > u1) continue; const base = vb(u), h = v - base; if (h < 0 || h > H + 8) continue;
      const m = ((Math.floor((u - u0) / 9)) & 1) === 0; if (h > H && !m) continue; let c; if (h < 5) c = at(Bk, 2.2 + (h > 3.5 ? 1 : h < 1 ? -0.8 : 0)); else { const bd = ((Math.round(u - u0) % 7) + 7) % 7; c = at(Wd, 1.3 + (bd === 0 ? -1 : bd === 6 ? 0.7 : 0) + (h > H - 2 && h <= H ? 0.8 : 0) + (h > H + 6 ? 1.2 : 0)); }
      if (u > u1 - 3) c = at(Wd, 2.4); T.px(x, y, c); }
    for (const u of [178, 214, 250]) { const [x, y] = S(u, vb(u) - 3); for (let j = -3; j <= 3; j++) for (let i = -3; i <= 3; i++) T.px(Math.round(x) + i, Math.round(y) + j, at(Wd, 1.4 + (i === 3 || j === -3 ? 1 : 0))); } }
  // the level tide band: barnacles and weed across the tilted planking
  K.barnacles(T, 0, 300, tide + 1, tide + 22, { seed: 5, dens: 0.55 }); K.weed(T, 0, 300, tide + 1, 9, { seed: 3, dens: 0.6 });
  // silt heaped round her and the water in front
  for (let x = 0; x < 300; x++) { const q = x / 299, top = 254 - Math.round(10 * Math.sin(q * Math.PI * 0.8 + 0.3) * (0.8 + 0.2 * pn(x, 32, 7)) + 82 * Math.max(0, 1 - x / 128) ** 0.75); for (let y = top; y < yW; y++) { const d = y - top; T.px(x, y, d === 0 ? Cd[2] : d === 1 ? Dt[2] : d < 5 ? Dt[1] : K.vnoise(x / 34, y / 9, 9) > 0.74 ? Ea[1] : Dt[0]); } }
  for (const [rx, h, sd] of [[16, 30, 1], [38, 24, 2], [60, 18, 3]]) { const st = 254 - Math.round(82 * Math.max(0, 1 - rx / 128) ** 0.75) + 4; K.spar(T, rx, st, rx - 6, st - h, 6, 4, { R: Bk, b: 2, seed: sd }); K.spar(T, rx - 6, st - h, rx - 4 + sd, st - h - 8, 4, 3, { R: Bk, b: 2.2 }); }
  for (const [bx, by] of [[34, 252], [210, 247], [262, 252]]) { T.hline(bx, bx + 3, by, Bn[1]); T.px(bx + 1, by - 1, Bn[2]); }
  K.water(T, 0, 300, yW, yb + 1, { seed: 8, moonX: 240 }); K.reflect(T, 0, 300, yW, yb + 1 - yW, { seed: 6 }); });

export const ITEMS = [
  { k: 'wb_boat_shed', title: 'An open boat-shed along its side: a ship half built on the stocks (planked forward, in frame aft), keel blocks, shores, staging, a lantern', paint: boatShed },
  { k: 'wb_fish_hall', title: 'The fish-market hall at its gable end: louvred lantern, tie beam and struts, stockfish on poles, the slab counter, the steelyard, a lantern', paint: fishHall },
  { k: 'wb_cog_bow', title: 'A sunk cog\'s bow rearing out of the silt: bleached clinker over tarred, through-beams, the raked stem, the battlemented forecastle, a stove-in hole', paint: cogBow },
];
