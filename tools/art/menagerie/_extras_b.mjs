// The Menagerie extras, part B: trims, 6 (roster in _extras_a.mjs). Built things carrying the ENV.hall[0] selective outline: the cage-house
// doorway, the ring kerb's end, a show wagon's carved border, a stockade log's cap, the bear-pit coping's end, the beast fresco's border.
// Gritstone in 8 px courses; timber, iron, the show's faded red and dull gilt; one light from the upper right.
import { ex, grit, claws, rustRun, bell, ring, gnaw, rivet, strap, hl, vl, rc, on, dk, H, cl, idx, step, cylTone, lerp,
  GS, WD, I, RU, ST, RP, OC, DG, WS, SD, DP, E, Z } from './_extras_kit.mjs';

// ---- the cage-house doorway: a gritstone frame round an opening 42 clear and 72 to the springing, left empty for the dark. Gibbs jambs
// (quoins alternately long and short, in 8 px courses) on chamfered plinths, moulded imposts, a round arch of radial voussoirs that answer
// the quoins long and short, and a plain dressed keystone dropped a pixel below the intrados. The cage door is gone: its
// two pintles stay leaded in the left jamb (the upper one bent and bleeding rust); the right jamb is clawed at a lion's reach, and the left
// arris rubbed smooth and greasy where flanks pushed through.
const DOOR = { Q: 17, q: 11, pad: 1 };
const doorOpen = (img, x, y) => { const xo = DOOR.pad + DOOR.Q, cx = xo + 21, ys = img.h - 72; return x >= xo && x < xo + 42 && (y >= ys || Math.hypot(x + 0.5 - cx, ys - (y + 0.5)) < 21); };
const cageHouseDoor = (img) => {
  const { Q, q, pad } = DOOR, xo = pad + Q, cx = xo + 21, yb = img.h - 1, ys = img.h - 72, r0 = 21;
  for (const s of [-1, 1]) { const at = (w) => (s < 0 ? xo - w : xo + 42);
    // the plinth: one block 12 high, a step proud on its outer face, its top chamfered
    grit(img, at(Q + 1) + (s < 0 ? 0 : 0), yb - 11, Q + 1, 12, { b: 4, seed: 60 + s, chips: s < 0 ? { tl: 1 } : { tr: 1 } });
    hl(img, at(Q + 1), yb - 10, Q + 1, GS[5]); hl(img, at(Q + 1), yb - 12, Q + 1, GS[1]);
    // the quoins: seven courses of 8, long and short by turns
    for (let k = 0; k < 7; k++) { const y0 = ys + 4 + k * 8, w = k % 2 === 0 ? Q : q, x0 = at(w);
      hl(img, x0, y0, w, GS[1]); grit(img, x0, y0 + 1, w, 7, { b: 4, seed: 70 + k * 3 + s, chips: k === 3 && s > 0 ? { tr: 2 } : k === 5 && s < 0 ? { bl: 2 } : {} });
      if (w === Q) for (let j = 1; j < 8; j++) on(img, s < 0 ? x0 + Q - q - 1 : x0 + q, y0 + j, step(img.get(s < 0 ? x0 + Q - q - 1 : x0 + q, y0 + j), -1)); }  // the long quoin's face set back a hair from the short
    // the impost: a fillet, an ovolo, a cavetto in shade, a fillet; a pixel proud of the jamb on its outer side only
    const iw = Q + 1, ix = s < 0 ? xo - iw : xo + 42; [6, 5, 2, 4].forEach((t, j) => { for (let i = 0; i < iw; i++) img.px(ix + i, ys + j, idx(GS, t + (i === iw - 1 && j !== 2 ? 1 : i === 0 && j !== 2 ? -1 : 0))); }); }
  // the arch: eleven voussoirs, the long ones answering the long quoins; the extrados lit where it faces the light, the intrados where it
  // faces up and right (the left haunch), joints dark
  const n = 11, span = Math.PI / n;
  for (let y = 0; y < ys; y++) for (let x = 0; x < img.w; x++) { const dx = x + 0.5 - cx, dy = ys - (y + 0.5), r = Math.hypot(dx, dy); if (r < r0) continue;
    const a = Math.atan2(dy, dx), k = Math.min(n - 1, Math.floor((Math.PI - a) / span)), Rk = r0 + (k % 2 === 0 ? 13 : 10); if (r >= Rk || k === 5) continue;
    const ca = dx / r, sa = dy / r, lo = ca * 0.6 + sa * 0.8, fr = ((Math.PI - a) / span) - k;
    let t = 4; if (r > Rk - 1.2) t += lo > 0.55 ? 2 : lo > 0 ? 1 : 0; else if (r < r0 + 1) t += -lo > 0.3 ? 1 : -1;
    if (H((x + (k & 1) * 3) >> 1, y >> 1, 80 + k) < 0.12 && r > r0 + 1.5 && r < Rk - 1.5) t -= 1;
    if (H(k, Math.floor(r / 5), 81) < 0.15 && r > r0 + 2 && r < Rk - 2) t -= 1;                                    // a weathered patch
    img.px(x, y, fr * span * r < 0.9 && k > 0 ? GS[1] : (1 - fr) * span * r < 0.9 && k < n - 1 ? step(idx(GS, t), 1) : idx(GS, t)); }
  // the keystone: a wedge through the ring and 4 px above the long voussoirs, dropped a pixel below the intrados
  const kTop = ys - r0 - 17, kBot = ys - r0 + 1;
  for (let y = kTop; y <= kBot; y++) { const hw = 4.5 + (kBot - y) * 0.11, x0 = Math.round(cx - hw), x1 = Math.round(cx + hw) - 1;
    for (let x = x0; x <= x1; x++) { let t = 4; if (y === kTop) t = 6; else if (y === kTop + 1) t = 5; else if (x === x1) t = 5; else if (x === x0) t = 3; if (y === kBot) t = 2; img.px(x, y, idx(GS, t)); } }
  // dressed plain: a tooled margin a step darker inside its lit arrises, and one old chip off its west shoulder
  for (let y = kTop + 2; y < kBot - 1; y++) { const hw = 4.5 + (kBot - y) * 0.11, x0 = Math.round(cx - hw) + 1, x1 = Math.round(cx + hw) - 2; img.px(x0, y, GS[3]); img.px(x1, y, GS[5]); }
  for (let x = Math.round(cx - 4.5); x <= Math.round(cx + 4.5) - 2; x++) img.px(x + 1, kBot - 1, GS[3]);
  for (const [x, y, c] of [[-5, 0, 0], [-4, 0, GS[3]], [-5, 1, GS[3]]]) img.px(Math.round(cx) + x, kTop + y, c);
  // the pintles: leaded into the left jamb's face by the arris, the lower sound, the upper bent down and bleeding rust
  for (const [h, bent] of [[16, false], [58, true]]) { const y = yb + 1 - h, x = xo - 6;
    rc(img, x - 1, y - 1, 3, 3, I[1]); img.px(x, y - 1, I[2]);                                                       // the lead
    hl(img, x + 1, y, 5, I[3]); hl(img, x + 1, y + 1, 5, I[1]);
    if (!bent) { vl(img, xo - 1, y - 3, 3, I[3]); img.px(xo - 2, y - 3, I[2]); } else { img.px(xo - 1, y + 2, I[3]); img.px(xo - 1, y + 3, I[2]); rustRun(img, x, y + 2, 13, { b: 2 }); rustRun(img, x + 3, y + 2, 7, { b: 1, jog: 0 }); } }
  // a lion's claws down the right jamb at its reach; the left arris greasy and rubbed round where flanks pushed through
  claws(img, xo + 42 + 7, yb - 50, { n: 4, len: 15, gap: 3, ang: 1.38, fan: 0.06, seed: 17, lip: GS[6] });
  for (let y = yb - 40; y <= yb - 13; y++) { on(img, xo - 1, y, GS[5]); on(img, xo - 2, y, y > yb - 34 && y < yb - 18 ? DG[2] : step(img.get(xo - 2, y), 1)); }
};

// ---- the ring kerb's end stone: the kerb of mn_floor_ring_kerb in its own course (oak capping rail on rows 0..3 over a dark quirk, the kerb boards
// on rows 5..15 in olive and dull blue stripes of their own widths, the paint kicked off low, a dark foot, ring sand from row 16), run a short way and
// stopped against a dressed gritstone end block flush with the rail: its top and east face lit, its arrises chamfered, the boards' ends and the
// rail's end grain dark against it; the sand banked up its foot and spilling off its east side
const kerbEnd = (img) => {
  const W = img.w, K0 = Z.ragB, KB = E.glass, KS = Z.fleshC, r = (R, t) => R[cl(Math.round(t), 0, R.length - 1)], sx0 = 33, sx1 = 46;
  // the capping rail and its quirk
  for (let x = 0; x < sx0; x++) { img.px(x, 0, r(WD, 4.4)); img.px(x, 1, r(WD, 3.6)); img.px(x, 2, r(WD, 2.6)); img.px(x, 3, r(WD, 1.2)); img.px(x, 4, r(DP, 0.6)); }
  for (let k = 0; k < 4; k++) img.px(9 + k * 2, k, r(WD, 1)); rivet(img, 13, 1, I, 3);
  // the kerb boards: olive, blue, olive, each its own width, edges and top and foot rows as the floor's; the paint kicked off low
  let x = 0, c = 0; for (const w of [11, 13, 9]) { for (let i = 0; i < w && x + i < sx0; i++) for (let y = 5; y < 16; y++) { const X = x + i, kicked = (y > 12 && H(X >> 1, y, 6502) < 0.35) || (y === 5 && H(X, 5, 6503) < 0.3), ed = i === w - 1 ? 0.6 : i === 0 ? -0.6 : 0;
      img.px(X, y, kicked ? r(WD, 2 + ed) : r(c ? KB : K0, (c ? 1.4 : 2.2) + ed + (y === 5 ? 0.6 : y === 15 ? -0.6 : 0))); } x += w; c ^= 1; }
  for (let y = 5; y < 16; y++) img.px(24, y, r(WD, 0.6)); img.px(25, 7, I[3]); img.px(23, 13, I[2]);                        // a board joint and its nails
  for (let X = 0; X < sx0; X++) { img.px(X, 16, r(WD, 0.6)); img.px(X, 17, r(DP, 0.6)); }
  // the rail's end grain and the boards' ends, dark where they butt the stone
  for (let y = 0; y < 18; y++) img.px(sx0 - 1, y, y < 4 ? r(WD, y === 0 ? 3 : 1) : r(DP, 1));
  // the end stone: dressed gritstone, its top lit like the rail, the east face lit, chamfered at the top corners, laid in two courses
  for (let y = 0; y < 24; y++) for (let X = sx0; X <= sx1; X++) { const i = X - sx0, ch = (y === 0 && (i === 0 || X === sx1)) || (y === 1 && X === sx1); if (ch) continue;
    let t = 4; if (y === 0) t = 6; else if (y === 1) t = 5; else if (X === sx1 || X === sx1 - 1) t = 5; else if (i === 0) t = 3; img.px(X, y, GS[t]); }
  for (const [X, y, t] of [[sx0 + 1, 1, 6], [sx1 - 1, 0, 7], [sx1, 2, 6]]) img.px(X, y, GS[t]);
  for (let X = sx0 + 2; X < sx1 - 1; X++) img.px(X, 9, GS[3]);                                                       // the bed joint of its two courses
  // the sand: banked against the kerb's foot as the floor's is, deepest at the stone, spilling down off its east side
  for (let X = 0; X < W; X++) { const h = X <= sx1 ? 18 - Math.round(1.5 + Math.sin(X * 0.17) * 1.2) - (X > sx0 - 4 ? 1 : 0) : 15 + Math.round((X - sx1) * 1.4);
    for (let y = h; y < 24; y++) img.px(X, y, r(KS, y === h ? 2.6 : y < h + 2 ? 2 : 1.2)); }
  for (const [X, y] of [[6, 20], [19, 21], [29, 19], [41, 20]]) { img.px(X, y, r(KS, 2.4)); img.px(X + 1, y, r(KS, 2)); }
};

// ---- a show wagon's carved border: a laurel garland in dull gilt relief on the faded red ground between two gilt beads, its two halves bound
// at the middle with a ribbon and running out to square paterae at the ends; leaves in pairs along the stem, each its own length and slant,
// berries here and there; the relief casts its shadow down and left; the gilt rubbed dull where hands caught the wagon's side, the red flaked
// to the wood along a split
const wagonBorder = (img) => {
  const W = img.w, Hh = img.h, mid = (Hh >> 1), end = 6, x0 = end + 1, x1 = W - end - 2, xm = W >> 1;
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) img.px(x, y, y < 2 ? OC[y === 0 ? 3 : 2] : y >= Hh - 2 ? OC[y === Hh - 2 ? 2 : 1] : RP[2]);
  const gilt = new Set(), G = (x, y) => { x = Math.round(x); y = Math.round(y); if (x < x0 || x > x1 || y < 3 || y > Hh - 4) return; gilt.add(x + y * W); };
  for (let x = x0; x <= x1; x++) G(x, mid);
  for (const dir of [-1, 1]) for (let k = 0; ; k++) { const xs = xm + dir * (5 + k * 4.2); if (xs < x0 + 2 || xs > x1 - 2) break;
    for (const up of [-1, 1]) { const L = 2.3 + H(k * dir, up, 131) * 0.8, a = 0.62 + H(k * dir, up + 3, 132) * 0.25, cxl = xs + dir * (up < 0 ? 1.5 : 3.2) , cyl = mid + up * 2.1, ux = dir * Math.cos(a), uy = up * Math.sin(a);
      for (let y = Math.floor(cyl - 4); y <= cyl + 4; y++) for (let x = Math.floor(cxl - 4); x <= cxl + 4; x++) { const dx = x + 0.5 - cxl, dy = y + 0.5 - cyl, u = dx * ux + dy * uy, v = -dx * uy + dy * ux; if ((u / L) ** 2 + (v / 1.05) ** 2 < 1) G(x, y); } }
    if (H(k, dir, 133) > 0.62) { const bx = xs + dir * 1, by = mid + (k % 2 ? 1 : -1) * 3; G(bx, by); G(bx + 1, by); } }
  // the ribbon binding the halves: a knot and two tails fluttering down
  for (let y = mid - 3; y <= mid + 3; y++) for (let x = xm - 2; x <= xm + 1; x++) if (Math.abs(y - mid) + Math.abs(x + 0.5 - xm) < 4) G(x, y);
  // carve: lit where the light reaches it, its shadow cast down and left on the red
  for (const k of gilt) { const x = k % W, y = Math.floor(k / W), lit = !gilt.has(x + 1 + (y - 1) * W) && !gilt.has(x + (y - 1) * W); img.px(x, y, lit ? OC[3] : OC[2]); }
  for (const k of gilt) { const x = k % W, y = Math.floor(k / W); if (!gilt.has(x - 1 + (y + 1) * W) && y + 1 < Hh - 3 && x - 1 >= x0) img.px(x - 1, y + 1, RP[1]); }
  for (const [x, y] of [[xm - 1, mid], [xm, mid - 1]]) img.px(x, y, OC[1]);                                        // the knot's fold
  for (const xs of [0, W - end]) { rc(img, xs, 0, end, Hh, OC[2]); hl(img, xs, 0, end, OC[3]); vl(img, xs + end - 1, 1, Hh - 1, OC[3]); hl(img, xs, Hh - 1, end, OC[1]); vl(img, xs, 1, Hh - 2, OC[1]);
    const my = (Hh >> 1) - 1; rc(img, xs + 2, my, 2, 2, OC[3]); img.px(xs + 2, my + 1, OC[1]); img.px(xs + 3, my - 1, OC[4]); hl(img, xs + 1, my + 2, 3, OC[1]); }
  // the wear: the gilt rubbed dull where hands caught the wagon's side; the red flaked to the wood along a split
  for (const [cx, w] of [[27, 8], [66, 5]]) for (let x = cx - (w >> 1); x <= cx + (w >> 1); x++) for (let y = 0; y < Hh - 2; y++) { if (H(x >> 1, y >> 1, 98) < 0.35) continue; const c = img.get(x, y); if (c === OC[3]) img.px(x, y, OC[2]); else if (c === OC[2] && y >= 2) img.px(x, y, OC[1]); }
  for (let y = 2; y < Hh - 2; y++) { const x = 77 + (y > Hh / 2 ? 1 : 0); img.px(x, y, RP[0]); if (y > 4 && y < Hh - 4) { img.px(x + 1, y, WD[2]); if (y < Hh / 2 + 1) img.px(x + 2, y, WD[3]); } }
};

// ---- a stockade log's top: the log (barked off, weathered grey-brown, round and banded) sharpened to a point and the point sheathed in
// a riveted iron cap; an iron band below it with rust bled down; a bite gnawed out of the log's west side under the band
const stockadeCap = (img) => {
  const yb = img.h - 1, lw = 14, x0 = 3, ct = 2, cb = 7;
  for (let y = cb; y <= yb; y++) for (let i = 0; i < lw; i++) { const t = 2 + cylTone((i + 0.5) / lw) + (i > 3 && i < 6 && H(i, y >> 3, 101) > 0.6 ? -1 : 0); img.px(x0 + i, y, idx(WD, t)); }
  // the cap: a shallow forged dome over the log's sawn end, its rim turned down a pixel proud all round and nailed through
  for (let y = ct; y <= cb; y++) { const w = [6, 10, 13, 15, 16, 16][y - ct], xs = x0 + ((lw - w) >> 1) - (w > lw ? 0 : 0); for (let i = 0; i < w; i++) { const u = (i + 0.5) / w; img.px(xs + i, y, idx(I, 2 + cylTone(u) + (y === ct ? 1 : 0) + (y === cb ? -1 : 0))); } }
  rc(img, x0 + 6, ct - 2, 2, 2, I[3]); img.px(x0 + 7, ct - 2, I[4]);                                               // the cap's boss
  for (const x of [x0 + 1, x0 + 6, x0 + 11]) { img.px(x, cb - 1, I[4]); img.px(x, cb, I[1]); }                      // nails through the rim
  for (let x = x0; x < x0 + lw; x++) on(img, x, cb + 1, WD[1]);                                                    // its shadow on the log
  strap(img, x0 - 1, cb + 8, lw + 2, { h: 3, b: 1, pitch: 0 }); rivet(img, x0 + 9, cb + 8, I, 3); rivet(img, x0 + 3, cb + 8, I, 2);
  rustRun(img, x0 + 10, cb + 11, 8, { b: 2 }); rustRun(img, x0 + 4, cb + 11, 4, { b: 1, jog: 0 }); rustRun(img, x0 + 8, cb + 2, 5, { b: 1, jog: 0 });
  gnaw(img, x0 - 0.5, cb + 17, 3.4, { dir: -2, seed: 7, n: 3 });
};

// ---- the bear pit coping's end: a bullnosed coping stone (its top rounded off, its end stopped round as well) on its bed course, set
// back under it so the drip throws water off; an iron cramp leaded into the top across the joint to the next stone, its rust down the face;
// the face scored by claws from below where a bear hung on and slid back
const copingEnd = (img) => {
  const W = img.w, cw = W - 2, ch = 9;
  for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) { const ex = cw - 1 - x, corner = y < 3 && ex < 3 && Math.hypot(3 - ex - 0.5, 3 - y - 0.5) > 3.2; if (corner) continue;
    let t = y === 0 ? 7 : y === 1 ? 6 : y === 2 ? 5 : y === ch - 1 ? 2 : 4; if (ex < 2 && y > 1 && y < ch - 1) t += 1; if (y > 2 && y < ch - 1 && H((x + (y & 1) * 2) >> 1, y >> 1, 111) < 0.12) t -= 1; img.px(x, y, idx(GS, t)); }
  vl(img, 17, 0, ch, GS[1]); vl(img, 18, 1, ch - 2, GS[5]);
  rc(img, 13, 0, 9, 1, I[3]); hl(img, 13, 1, 9, I[1]); img.px(12, 0, WS[1]); img.px(22, 0, WS[1]);                // the cramp, leaded at each end
  rustRun(img, 15, 2, 6, { b: 2 }); rustRun(img, 20, 2, 4, { b: 1, jog: 0 });
  for (let x = 0; x < cw - 4; x++) img.px(x, ch, GS[0]);                                                            // the drip: shadow under the nose
  grit(img, 0, ch + 1, cw - 5, 8, { b: 3, seed: 112, chips: { br: 2 } }); vl(img, 9, ch + 1, 8, GS[1]); for (let j = 1; j < 8; j++) dk(img, 10, ch + 1 + j, 1);
  claws(img, 29, 3, { n: 4, len: 15, gap: 3, ang: 1.45, fan: 0.06, seed: 23, lip: GS[6] });
};

// ---- the beast fresco's border: a guilloche of two strands, red and verdigris, plaited over and under on an ochre ground
// between dark red rules, painted flat on lime plaster; the plaster flaked away to the stone in lobes (the flake edges lit, a shadow under
// them), damp has run the lower rule and faded the right end
const frescoBorder = (img) => {
  const W = img.w, Hh = img.h, P = 16, c0 = 7.5, A = 2.5;
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) img.px(x, y, y === 0 || y === Hh - 1 ? WS[1] : y < 3 || y > Hh - 4 ? RP[2] : y === 3 || y === Hh - 4 ? OC[1] : ST[2]);
  const band = (x, s) => c0 + s * A * Math.sin((x + 0.5) / P * Math.PI * 2);
  // two strands plaited: each runs whole; at each crossing one passes over (painted last) and the under strand darkens either side of it
  const cross = (x) => Math.round((x + 0.5) / (P / 2)), over = (x) => (cross(x) % 2 === 0 ? 1 : -1), dc = (x) => Math.abs((x + 0.5) - cross(x) * P / 2);
  const strand = (x, s, dark) => { const y0 = Math.round(band(x, s) - 0.6); img.px(x, y0, dark ? (s > 0 ? RP[1] : E.verdigris[0]) : s > 0 ? RP[3] : E.verdigris[1]); img.px(x, y0 + 1, s > 0 ? (dark ? RP[1] : RP[2]) : E.verdigris[0]); };
  for (let x = 0; x < W; x++) { const o = over(x); strand(x, -o, dc(x) < 2.6); strand(x, o, false); }
  // the damp: the lower rule run down in streaks, the right end faded a step
  for (const x of [21, 22, 47, 70, 71]) for (let j = 0; j < 2 + (x % 3); j++) img.px(x, Hh - 3 + j, RP[1]);
  for (let y = 1; y < Hh - 1; y++) for (let x = W - 18; x < W; x++) if (H(x >> 2, y >> 2, 121) < (x - W + 18) / 22) dk(img, x, y, 1);
  // the flakes: plaster lost in lobes to the stone; the plaster's broken edge lit along the top of each loss, a shadow under its lower lip
  const loss = [[34, 9, 4.5, 3.5], [55, 4, 3, 2.6], [83, 10, 6, 4], [9, 12, 3, 2]];
  const lost = (x, y) => loss.some(([cx, cy, rx, ry], i) => { const u = (x + 0.5 - cx) / rx, v = (y + 0.5 - cy) / ry, a = Math.atan2(v, u); return Math.hypot(u, v) < 0.75 + 0.35 * H(Math.round(a * 2.5), i, 122); });
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { if (!lost(x, y)) continue; const above = !lost(x, y - 1), left = !lost(x - 1, y);
    img.px(x, y, above ? GS[1] : left ? GS[2] : (H(x >> 1, y >> 1, 123) < 0.2 ? GS[2] : GS[3])); if (!lost(x, y + 1) && y + 1 < Hh) img.px(x, y + 1, WS[2]); }
};

export const ITEMS = [
  ex('ex_cage_house_door', 'The cage-house doorway, frame only (42 clear, springing at 72): gritstone Gibbs jambs and voussoirs long and short, moulded imposts, a plain dressed keystone dropped below the arch, the cage door\'s pintles left in the jamb, claws down the other', 'floor', 2 * DOOR.pad + 2 * DOOR.Q + 42, 112, cageHouseDoor, { olo: { only: (x, y) => !doorOpen({ h: 112 }, x, y) } }),
  ex('ex_kerb_end', 'The ring kerb\'s end stone: the kerb in the floor\'s own course (oak capping rail, olive and dull blue boards, ring sand at its foot) stopped against a dressed gritstone end block', 'floor', 54, 24, kerbEnd, { olo: { only: (x) => x > 0 } }),
  ex('ex_wagon_border', 'A show wagon\'s carved border: a laurel garland in dull gilt relief on faded red, bound at the middle with a ribbon, between gilt beads ended in paterae, the gilt rubbed off by hands, a split flaked to the wood', 'wall', 96, 14, wagonBorder),
  ex('ex_stockade_cap', 'A stockade log\'s top: sharpened and sheathed in a riveted iron cap, an iron band below with rust bled down, a bite gnawed from its side', 'wall', 20, 30, stockadeCap),
  ex('ex_pit_coping_end', 'The bear pit coping\'s end: a bullnosed stone stopped round on its set-back bed course, an iron cramp leaded across the joint, the face clawed from below', 'wall', 44, 20, copingEnd),
  ex('ex_fresco_border', 'The beast fresco\'s border: a red and verdigris guilloche plaited over and under between dark red rules, painted on lime plaster flaked to the stone, run with damp', 'wall', 96, 16, frescoBorder, { ol: false }),
];
