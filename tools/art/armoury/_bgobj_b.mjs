// bgobj batch B (round 2, real size against Straker): the banner wall, the great window (praised, untouched), the arch with its portcullis,
// the polearm rack, the bellows at its hearth, the water-wheel in its pit.
import { Img, Shape, render, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, dn, up, E, Z, HP, bricks, bar, ring, wheel, rivets, rivet, cloth, swallow, pennant, wall, glow, bigBell, done, fin, dim, box, cyl, cylH, ball, flat, roundIn, lancetIn, fillIn, Wd, I, St, Dp, S, CP, G, Lt, Hm, Rg, Ea, WX, FL, Hh, Bn, GL, OL, masonry, voussoirs, lancetT, sword, bracket, nail, flag } from './_bgobj_kit.mjs';

// a wall of hanging banners, 90 to 130 px long, each on its own leather loops from one iron rod that rests in wall brackets
function bannerWall() {
  const W = 252, H = 150, img = new Img(W, H);
  const bell = (i, x, y, w, h) => bigBell(i, x + w / 2, y + 14, 18, G, 3);
  const chev = (i, x, y, w, h) => { for (let k = 0; k < 3; k++) for (let d = -1; d <= 1; d += 2) bar(i, x + w / 2, y + 30 + k * 9, x + (d > 0 ? w - 3 : 3), y + 22 + k * 9, 2, G, 3, { ext: 0 }); };
  const bands = (i, x, y, w, h) => { for (const f of [0.3, 0.45, 0.6]) bar(i, x + 2, y + h * f, x + w - 2, y + h * f, 3, G, 2, { ext: 0 }); };
  const diamond = (i, x, y, w, h) => { const cx = x + w / 2, cy = y + 36, r = w / 2 - 4; i.poly([[cx, cy - r - 5], [cx + r, cy], [cx, cy + r + 5], [cx - r, cy]], G[2]); i.poly([[cx, cy - r + 1], [cx + r - 4, cy], [cx, cy + r - 1], [cx - r + 4, cy]], idx(CP, 2)); sphere(i, cx, cy, 3, G, 3); };
  const cross = (i, x, y, w, h) => { bar(i, x + w / 2, y + 8, x + w / 2, y + h - 18, 4, G, 3, { ext: 0 }); bar(i, x + 4, y + 34, x + w - 4, y + 34, 4, G, 3, { ext: 0 }); };
  const list = [[8, 28, 112, CP, 2, swallow, bell], [42, 22, 128, E.glass, 1, pennant, bands], [70, 32, 92, CP, 1, null, chev], [108, 26, 120, G, 1, swallow, null], [140, 30, 100, Z.shroud, 1, null, diamond], [176, 24, 126, CP, 2, pennant, null], [206, 30, 96, Z.ragB, 2, swallow, cross]];
  for (const [x, w, h, R, b, shape, emb] of list) { cloth(img, x, 18, w, h, R, b, { shape: shape || ((i, j, w, h) => !(j > h - 4 && (i + j) % 6 < 3)), fold: 5 + (x % 3), seed: x, emb: emb ? (i, xx, yy, ww, hh) => emb(i, xx, yy, ww, hh) : null }); if (R === G) for (const f of [0.35, 0.5]) for (let i = 3; i < w - 3; i++) img.px(x + i, 18 + Math.round(h * f), CP[3]); for (let i = 3; i < w - 2; i += 6) bar(img, x + i, 12, x + i, 20, 2, Lt, 3, { ext: 0 }); }
  bar(img, 6, 12, 246, 12, 5, I, 3, { ext: 1 }); sphere(img, 5, 12, 4, I, 3); sphere(img, 247, 12, 4, I, 3);
  bracket(img, 4, 15, 1); bracket(img, 248, 15, -1); for (const gx of [38, 66, 136, 172, 202]) bracket(img, gx, 15, 1);
  return done(img, 1);
}
// the great hall window: a lancet in leaded glass, red and gold panes, the bell crest in its rose
function greatWindow() {
  const W = 170, H = 344, cx = 85, img = new Img(W, H), sy = 190;
  const outer = lancetIn(cx, sy, 80), inner = lancetIn(cx, sy, 62);
  fillIn(img, outer, (x, y) => idx(St, 3 + ((y % 14 === 13 || (x + (y / 14 | 0) * 9) % 22 === 0) ? -1.6 : (y % 14 === 0 ? 0.6 : 0)) + (x > cx + 40 ? 0.4 : 0)), 0, H - 28);
  img.rect(0, H - 34, W, 34, idx(St, 3)); for (let y = H - 34; y < H; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(St, 3 + (y === H - 34 ? 1 : y > H - 6 ? -1 : 0) + ((x + (y > H - 18 ? 6 : 0)) % 24 === 0 && y > H - 33 ? -1 : 0)));
  // the glass: diamonds of lead, the colour by band
  fillIn(img, inner, (x, y) => { const u = x - cx, a = Math.floor((x + y) / 9), b = Math.floor((x - y + 400) / 9), ra = (x + y) % 9, rb = (x - y + 400) % 9;
    if (ra === 8 || rb === 8) return I[1]; if (Math.abs(u) < 2) return I[2]; const h = hash(a, b, 7); let R = GL, t = 2 + (h > 0.8 ? 1 : 0);
    if (y > 100 && y < 122) { R = Z.rot ? E.glassG : E.glassG; t = 2 + (h > 0.6 ? 1 : 0); } else if (y > 225 && y < 250) { R = E.glassR; t = 2 + (h > 0.6 ? 1 : 0); } if (rb === 0 || ra === 0) t -= 0; if (ra === 0 && rb < 7 && ra < rb) t += 0; if (u > 30) t += 0; return idx(R, t + (ra < 2 && rb < 6 ? 1 : 0) - (u < -35 ? 1 : 0)); }, 0, H - 34);
  fillIn(img, (x, y) => Math.hypot(x + 0.5 - cx, y + 0.5 - 92) < 30, (x, y) => { const d = Math.hypot(x + 0.5 - cx, y + 0.5 - 92); return d > 27 ? St[2] : E.glassR[Math.min(3, 1 + (hash(x >> 2, y >> 2, 3) > 0.6 ? 1 : 0) + (x > cx + 8 ? 1 : 0))]; });
  for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4; bar(img, cx, 92, cx + Math.cos(a) * 28, 92 + Math.sin(a) * 28, 2, St, 3, { ext: 0 }); }
  ring(img, cx, 92, 26, 30, St, 4); bigBell(img, cx, 76, 32, G, 3);
  bar(img, cx, 122, cx, H - 36, 5, St, 4, { ext: 0 }); bar(img, 24, 236, 146, 236, 4, St, 3, { ext: 0 }); bar(img, 22, 150, 148, 150, 4, St, 3, { ext: 0 });
  for (const y of [150, 236]) for (let x = 24; x < 146; x++) if (img.a(x, y - 3) && (img.get(x, y - 3) !== St[3])) img.px(x, y - 3, I[1]);
  return done(img);
}
// an arch with the portcullis half raised: a ring of voussoirs round a 120 px gate, the grid with pointed teeth hung over the passage, chains in their slots, a machicolation course on corbels that spring from the wall
function portcullis() {
  const W = 176, H = 214, F = H - 1, cx = 88, ys = F - 78, hw = 40, img = new Img(W, H), op = roundIn(cx, ys, hw), ou = roundIn(cx, ys, hw + 14);
  masonry(img, 0, 62, W, H, 2.4, { seed: 7, bw: 24 });
  // the corbel course: a projecting course on stepped corbels, a parapet with merlons above it
  for (let y = 36; y < 62; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(St, 1.6 + (x % 24 === 12 ? -0.6 : 0)));                               // the shadowed wall between the corbels
  for (let x = 6; x < W - 10; x += 24) for (let k = 0; k < 3; k++) { const y0 = 38 + k * 8, w = 12 - k * 3; for (let y = y0; y < y0 + 8; y++) for (let xx = x + k * 1.5; xx < x + k * 1.5 + w; xx++) img.px(Math.round(xx), y, idx(St, 3.4 + (y === y0 ? 1.2 : y === y0 + 7 ? -1.4 : 0) + (xx > x + k * 1.5 + w - 3 ? 0.5 : 0))); }
  for (let y = 24; y < 38; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(St, 3.6 + (y === 24 ? 1.4 : y === 37 ? -1.6 : 0) + (x % 22 === 21 ? -1 : 0)));
  for (let x = 2; x < W - 6; x += 24) for (let y = 8; y < 24; y++) for (let xx = x; xx < x + 14; xx++) img.px(xx, y, idx(St, 3.4 + (y === 8 ? 1.4 : y > 21 ? -1 : 0) + (xx > x + 11 ? 0.6 : xx === x ? -0.6 : 0)));
  // the passage beyond: a dark vault, a lit arch at the far end, a flagged floor
  fillIn(img, op, (x, y) => idx(St, 0.6 + (Math.abs(x - cx) < 20 ? 0.5 : 0)));
  const far = roundIn(cx, F - 40, 20); fillIn(img, (x, y) => y > F - 100 && y < F - 6 && far(x, y), (x, y) => idx(E.hall, 2.6 + (y > F - 34 ? 0.8 : 0) + (y > F - 18 ? 0.6 : 0)));
  for (let y = F - 7; y <= F; y++) for (let x = cx - hw; x < cx + hw; x++) if (op(x, y)) img.px(x, y, idx(St, 3 + (y === F - 7 ? 1 : 0) + ((x + (y > F - 4 ? 5 : 0)) % 11 === 0 ? -1.4 : 0)));
  // the grid, raised: bars with pointed teeth hanging below the lowest rail, set in grooves at the jambs; the teeth end 86 px over the floor
  const gb = F - 94, bars = [];
  for (let k = 0; k <= 9; k++) bars.push(cx - 36 + k * 8);
  for (const y of [F - 124, F - 108, gb]) fillIn(img, op, (x, yy) => (yy >= y && yy < y + 3 ? idx(I, 3 + (yy === y ? 1.4 : yy === y + 2 ? -1 : 0)) : 0), 0, H);
  for (const bx of bars) { fillIn(img, op, (x, y) => (y < gb + 3 && x >= bx - 1 && x <= bx + 1 ? idx(I, 3 + (x === bx + 1 ? 1.2 : x === bx - 1 ? -1 : 0)) : 0), 0, H); for (let j = 0; j < 9; j++) { const w = j < 3 ? 1 : j < 6 ? 0.6 : 0.2; for (let x = Math.round(bx - w); x <= Math.round(bx + w); x++) img.px(x, gb + 3 + j, idx(I, 3.4 + (x >= bx ? 0.8 : -0.4))); } }
  for (const sx of [-1, 1]) bar(img, cx + sx * (hw - 1), ys - 40, cx + sx * (hw - 1), F - 7, 3, St, 0.6, { ext: 0 });                                   // the grooves
  // the ring of voussoirs, a hood moulding, a keystone
  voussoirs(img, ou, op, cx, ys, 13, 3.8, { x0: 0, x1: W, seed: 3 }); for (let a = Math.PI; a <= 2 * Math.PI; a += 0.01) img.px(Math.round(cx + Math.cos(a) * (hw + 14.5)), Math.round(ys + Math.sin(a) * (hw + 14.5)), idx(St, 5));
  for (let y = ys - hw - 19; y < ys - hw + 1; y++) for (let x = cx - 5; x < cx + 5; x++) img.px(x, y, idx(St, 4.4 + (y === ys - hw - 19 ? 1 : 0) + (x === cx + 4 ? 0.4 : x === cx - 5 ? -0.8 : 0) + (x === cx ? -1 : 0)));
  for (let y = ys - 1; y < ys + 6; y++) for (const sx of [-1, 1]) for (let x = 0; x < 20; x++) img.px(sx < 0 ? cx - hw - 20 + x : cx + hw + x, y, idx(St, 3.8 + (y === ys - 1 ? 1.2 : y === ys + 5 ? -1.6 : 0)));           // the impost blocks
  // the chains run down into slots over the arch, to the winch loft
  for (const sx of [-1, 1]) { const x = cx + sx * 28; img.rect(x - 4, 66, 9, 14, Dp[0]); chainV(img, x, 66, 80); img.rect(x - 4, 66, 9, 1, St[4]); }
  return done(img, 1);
}
// a rack of polearms: spear, halberd, bill, glaive, partisan, bardiche and pike, poles 110 to 130 px in an oak rack 85 px tall
function polearmWall() {
  const W = 150, H = 134, F = H - 1, img = new Img(W, H), N = 15, lens = [128, 112, 122, 118, 130, 110, 126, 116, 124, 112, 130, 120, 114, 126, 118];
  for (let i = 0; i < N; i++) { const hx = Math.round(14 + i * 8.5), t = F - lens[i], k = i % 7;
    bar(img, hx, F - 5, hx, t + 6, 2, Wd, 3, { grain: 1, seed: i, ext: 0 }); const c = (R, b) => idx(R, b);
    if (k === 0) { img.poly([[hx - 1, t + 9], [hx - 2.6, t + 4], [hx + 0.5, t - 4], [hx + 3.2, t + 4], [hx + 2, t + 9]], c(S, 2.2)); bar(img, hx + 0.5, t - 2, hx + 0.5, t + 7, 1, S, 4, { ext: 0 }); }
    else if (k === 1) { img.poly([[hx - 0.4, t + 4], [hx + 0.5, t - 5], [hx + 1.6, t + 4]], c(S, 3)); img.poly([[hx + 1.6, t + 1], [hx + 7, t + 2], [hx + 7, t + 10], [hx + 1.6, t + 8]], c(S, 2.4)); bar(img, hx + 7, t + 3, hx + 7, t + 9, 1, S, 4.2, { ext: 0 }); img.poly([[hx - 0.4, t + 3], [hx - 4.5, t + 5], [hx - 0.4, t + 7]], c(S, 2)); }
    else if (k === 2) { img.poly([[hx - 1.4, t + 11], [hx - 2, t + 2], [hx, t - 6], [hx + 2.4, t - 2], [hx + 4.6, t + 2], [hx + 3, t + 5], [hx + 2, t + 11]], c(S, 2.2)); bar(img, hx + 3, t - 1, hx + 4, t + 3, 1, S, 4, { ext: 0 }); }
    else if (k === 3) { for (let j = 0; j < 18; j++) { const w2 = Math.round(Math.sin((j / 18) * Math.PI) * 2.6); for (let q = -1; q <= w2; q++) img.px(hx - 1 + q + Math.round(j * j * 0.004), t - 6 + j, c(S, q === w2 ? 4 : 2.2)); } }
    else if (k === 4) { img.poly([[hx + 0.5, t - 8], [hx + 4, t + 1], [hx + 0.5, t + 10], [hx - 3, t + 1]], c(S, 2.2)); img.poly([[hx - 4, t + 6], [hx + 5, t + 6], [hx + 2.4, t + 10], [hx - 1.4, t + 10]], c(S, 2.4)); bar(img, hx + 0.5, t - 6, hx + 3, t + 4, 1, S, 4, { ext: 0 }); }
    else if (k === 5) { img.poly([[hx - 1, t + 15], [hx - 8, t + 11], [hx - 9, t + 2], [hx - 4, t - 3], [hx, t - 1], [hx + 1, t + 15]], c(S, 2.2)); bar(img, hx - 8, t + 3, hx - 4, t - 2, 1, S, 4, { ext: 0 }); }
    else { img.poly([[hx - 1.2, t + 8], [hx + 0.4, t - 6], [hx + 2, t + 8]], c(S, 3)); }
    for (let y = t + 10; y < t + 18; y++) { img.px(hx - 1, y, c(S, 2)); img.px(hx + 1, y, c(S, 3)); }                                             // langets down the shaft
  }
  // the oak rack: two posts, two rails the poles lean on (the rails cut in front of them), a slotted sill
  planks(img, 2, F - 5, 146, 6, Wd, 2, { bh: 6, seed: 2 }); for (let i = 0; i < N; i++) img.rect(Math.round(14 + i * 8.5) - 1, F - 5, 3, 2, OL);
  for (const y of [F - 28, F - 64]) { bar(img, 3, y, 147, y, 4, Wd, 3, { grain: 1, seed: y }); for (let i = 0; i < N; i++) img.px(Math.round(14 + i * 8.5), y - 2, OL); for (let x = 12; x < 144; x += 26) bar(img, x, y - 2, x, y + 2, 2, I, 3, { ext: 0 }); }
  for (const x of [5, 145]) { bar(img, x, F, x, F - 85, 6, Wd, x < 70 ? 2.6 : 3, { grain: 1, seed: x }); img.poly([[x - 3, F - 85], [x + 3, F - 85], [x + 2, F - 88], [x - 2, F - 88]], Wd[4]); rivets(img, [[x - 1, F - 29], [x - 1, F - 65]]); }
  return done(img, 1);
}
// a smith's bellows at its forge: the boards hinged at the nozzle end, the upper board lifted by a counterweighted lever, the pipe through the forge back into the fire on coals; the nozzle is 37 px over the floor
function bellows() {
  const W = 184, H = 104, F = H - 1, img = new Img(W, H), ny = F - 37, hx = 92;
  // the hearth: a stone block with its lip 34 px up, the forge back wall left of the fire, coals heaped on top
  bricks(img, 100, F - 34, 180, H, St, 2.4, { bw: 20, bh: 8, seed: 3, mortar: 1.5 }); bar(img, 98, F - 34, 182, F - 34, 3, St, 4.6, { ext: 0 });
  bricks(img, 100, F - 62, 118, F - 34, St, 2.6, { bw: 18, bh: 8, seed: 5 }); bar(img, 99, F - 62, 119, F - 62, 2, St, 4.4, { ext: 0 });
  for (let y = F - 40; y < F - 34; y++) for (let x = 122; x < 176; x++) { const m = 1 - Math.abs(x - 149) / 27, h2 = Math.round(m * 7); if (y > F - 34 - h2 - 1) img.px(x, y, idx(Ea, 1 + ((x * 3 + y * 5) % 7 === 0 ? 1 : 0))); }
  const coal = [[126, 3], [133, 6], [140, 8], [147, 9], [155, 7], [162, 5], [169, 3]]; for (const [x, h] of coal) for (let j = 0; j < h; j++) for (let i = 0; i < 6; i++) { const e = hash((x + i) >> 1, j >> 1, 7); img.px(x - 2 + i, F - 35 - j, e > 0.62 ? idx(FL, 1 + (j > h - 3 ? 1.4 : 0) + (e > 0.86 ? 1 : 0)) : idx(Ea, 1 + (e < 0.3 ? 1 : 0) + (j > h - 3 ? 1 : 0))); }
  for (const [x, h] of [[135, 10], [147, 16], [158, 12], [168, 7]]) flame(img, x, F - 40, h, FL);
  // the bellows: lower board on two trestles, hinge and pipe at the right; the leather gusset pleated; the upper board rises to the left
  const lby = F - 30; bar(img, 18, F - 30, 90, F - 30, 4, Wd, 2.6, { grain: 1, seed: 4, ext: 0 });
  for (const x of [26, 80]) { bar(img, x, F - 28, x, F, 5, Wd, 2.4, { grain: 1 }); } bar(img, 26, F - 12, 80, F - 12, 3, Wd, 2.6, { grain: 1, ext: 0 }); bar(img, 22, F - 28, 84, F - 28, 3, Wd, 3, { ext: 0 });
  const topL = [18, F - 58], hn = [hx, F - 34]; img.poly([[18, lby], [hn[0], hn[1]], [topL[0], topL[1] + 3]], idx(Lt, 2));
  for (let k = 0; k < 6; k++) { const a0 = k / 6, a1 = (k + 1) / 6, y0 = lby + 3 * (1 - a0) - (lby - topL[1] - 3) * a0 * 0, ya = (yy) => yy; img.poly([[hn[0], hn[1]], [18, topL[1] + 3 + (lby - topL[1] - 3) * a0], [18, topL[1] + 3 + (lby - topL[1] - 3) * a1]], idx(Lt, k % 2 ? 2.6 : 1.4)); }
  for (let k = 1; k < 6; k++) bar(img, hn[0], hn[1], 18, topL[1] + 3 + (lby - topL[1] - 3) * (k / 6), 1, Lt, 0, { ext: 0 });
  bar(img, 18, F - 60, hx + 2, F - 35, 4, Wd, 3, { grain: 1, seed: 8, ext: 0 }); bar(img, 14, F - 31, 20, F - 31, 5, I, 3, { ext: 0 }); bar(img, 14, F - 61, 20, F - 61, 4, I, 3, { ext: 0 }); rivets(img, [[16, F - 32], [16, F - 62]]);
  bar(img, hx + 2, ny + 0, 98, ny, 4, I, 2.6, { ext: 0 }); bar(img, hx, F - 34, hx, F - 30, 6, I, 3, { ext: 0 }); bar(img, 98, ny, 120, ny, 3, I, 3, { ext: 0 }); bar(img, 118, ny - 2, 122, ny - 2, 2, I, 4, { ext: 0 }); bar(img, 118, ny + 2, 122, ny + 2, 2, I, 2, { ext: 0 });          // the nozzle and the tuyere pipe through the back
  // the lever: a post, a beam on its top, a rope to the upper board's tip, a counterweight sack at the other end
  bar(img, 52, F, 52, F - 92, 6, Wd, 2.6, { grain: 1, seed: 6 }); bar(img, 14, F - 92, 96, F - 92, 5, Wd, 3, { grain: 1, seed: 9, ext: 0 }); sphere(img, 52, F - 92, 3, I, 3.4);
  bar(img, 44, F - 86, 52, F - 78, 3, Wd, 2.4, { ext: 0 }); bar(img, 60, F - 86, 52, F - 78, 3, Wd, 2.4, { ext: 0 });
  cord(img, 17, F - 90, 17, F - 62, Rg, 2.4, 0); sphere(img, 17, F - 61, 2, I, 3);
  cord(img, 94, F - 90, 94, F - 80, Rg, 2.4, 0); sphere(img, 94, F - 72, 8, Lt, 2.4); bar(img, 91, F - 79, 97, F - 79, 2, Rg, 2, { ext: 0 });
  glow(img, 150, F - 46, 44, 32, 2);
  return done(img, 1);
}
// the water-wheel in a built-up pit: an overshot wheel seen along its axle, a leat on trestles pouring on its top, the axle on an A-frame, the wheel dipping into the tail-water
function waterwheel() {
  const W = 232, H = 156, F = H - 1, cx = 112, cy = F - 64, R = 50, wl = F - 26, img = new Img(W, H);
  masonry(img, 0, 8, W, F - 36, 1.6, { seed: 5, bw: 24 }); for (let x = 0; x < W; x++) { img.px(x, 8, St[4]); img.px(x, 9, St[3]); }
  fillIn(img, (x, y) => y >= wl && x >= 58 && x < 170, (x, y) => idx(E.water, 1.4 + (y > wl + 8 ? -0.6 : 0) + (y === wl ? 1.6 : 0) + (((x >> 3) + (y >> 1)) % 6 === 0 ? 0.8 : 0)));
  for (let x = 58; x < 170; x += 14) { img.px(x + 3, wl + 3, E.glass[2]); img.px(x + 4, wl + 3, E.glass[2]); img.px(x + 9, wl + 8, E.glass[1]); }
  masonry(img, 0, F - 40, 58, H, 2.6, { seed: 6 }); masonry(img, 170, F - 40, W, H, 2.6, { seed: 7 }); bar(img, 0, F - 40, 60, F - 40, 3, St, 4.6, { ext: 0 }); bar(img, 168, F - 40, W, F - 40, 3, St, 4.6, { ext: 0 });
  // the axle's A-frame behind the wheel: two legs from the pit walls up to the bearing block at the hub
  for (const s of [-1, 1]) bar(img, cx + s * 52, F - 40, cx + s * 5, cy - 4, 8, Wd, s < 0 ? 2.4 : 3, { grain: 1, seed: 11 + s }); bar(img, cx - 12, cy - 4, cx + 12, cy - 4, 12, I, 2.4, { ext: 0 }); rivets(img, [[cx - 8, cy - 6], [cx + 7, cy - 6]]);
  // the wheel (drawn aside, then the part under the water darkened)
  const wh = new Img(W, H);
  for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4 + 0.2; bar(wh, cx, cy, cx + Math.cos(a) * 42, cy + Math.sin(a) * 42, 5, Wd, 2.6, { grain: 1, seed: k }); }
  ring(wh, cx, cy, 20, 22.4, Wd, 2.6, { grain: 1 }); ring(wh, cx, cy, 40, 50, Wd, 2.8, { grain: 1 }); ring(wh, cx, cy, 40, 41.4, Wd, 1);
  for (let k = 0; k < 24; k++) { const a = (k * Math.PI) / 12; bar(wh, cx + Math.cos(a) * 40.5, cy + Math.sin(a) * 40.5, cx + Math.cos(a) * 49.4, cy + Math.sin(a) * 49.4, 1, Wd, 1, { ext: 0 }); bar(wh, cx + Math.cos(a + 0.13) * 49, cy + Math.sin(a + 0.13) * 49, cx + Math.cos(a + 0.13) * 52, cy + Math.sin(a + 0.13) * 52, 2, Wd, 3.4, { ext: 0 }); }
  ring(wh, cx, cy, 0, 9.4, Wd, 3); ring(wh, cx, cy, 7.4, 9.4, I, 3); sphere(wh, cx, cy, 4.4, I, 3.4);
  wh.recolor((c, x, y) => (y > wl ? dn(c, 1) : c)); img.blit(wh, 0, 0);
  for (let x = 58; x < 170; x++) if (img.a(x, wl) && wh.a(x, wl) === 0) img.px(x, wl, idx(E.water, 3));
  // the leat: a timber flume on two trestles, pouring on the top of the wheel just past its crown
  const fy = cy - R - 12; bar(img, 4, fy, cx + 14, fy, 6, Wd, 2.6, { grain: 1, seed: 3, ext: 0 }); bar(img, 4, fy - 3, cx + 14, fy - 3, 2, Wd, 3.8, { ext: 0 }); bar(img, 14, fy - 4, cx + 12, fy - 4, 1, E.glass, 2.4, { ext: 0 }); masonry(img, 0, fy - 8, 14, F - 40, 2.8, { seed: 9 }); bar(img, 0, fy - 8, 14, fy - 8, 2, St, 4.6, { ext: 0 });
  for (const x of [10, 62]) { bar(img, x, fy + 3, x, F - 40 + (x < 58 ? 40 : 0), 6, Wd, 2.4, { grain: 1, seed: x }); bar(img, x - 5, fy + 5, x + 5, fy + 5, 3, Wd, 3, { ext: 0 }); }
  bar(img, 10, F - 16, 62, fy + 22, 3, Wd, 2.4, { ext: 0 }); bar(img, 62, F - 40, 62, fy + 3, 6, Wd, 2.4, { grain: 1 });
  for (let y = fy + 3; y < cy - R + 2; y++) { img.px(cx + 12, y, E.glass[3]); img.px(cx + 13, y, E.glass[2]); img.px(cx + 14, y, y % 3 ? E.glass[1] : E.glass[3]); }
  img.rect(cx + 9, cy - R, 8, 2, E.glass[2]);
  return done(img, 1);
}
export const B = [
  { k: 'bannerwall', title: 'Wall of hanging banners', paint: bannerWall },
  { k: 'greatwindow', title: 'Great hall window, the bell crest', paint: greatWindow },
  { k: 'portcullisarch', title: 'Arch with the portcullis half raised', paint: portcullis },
  { k: 'polearmwall', title: 'Rack of polearms, spear to pike', paint: polearmWall },
  { k: 'bellows', title: 'Smith bellows at its forge hearth', paint: bellows },
  { k: 'waterwheel', title: 'Overshot water-wheel in its pit, leat on trestles', paint: waterwheel },
];
