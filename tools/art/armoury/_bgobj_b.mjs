// bgobj batch B: banners, glass, the portcullis arch, polearms, the bellows, the water-wheel.
import { Img, Shape, render, sphere, chainV, chainS, cord, planks, bellG, flame, idx, hash, E, Z, HP, bricks, bar, ring, wheel, rivets, rivet, cloth, swallow, pennant, wall, glow, bigBell, done, fin, dim, box, cyl, cylH, ball, flat, roundIn, lancetIn, fillIn, Wd, I, St, Dp, S, CP, G, Lt, Hm, Rg, Ea, WX, FL, Hh, Bn, GL, OL } from './_bgobj_kit.mjs';

// a wall of hanging banners: the Company's colours and its allies', each cut differently, on one iron rod
function bannerWall() {
  const W = 370, H = 260, img = new Img(W, H);
  const bell = (i, x, y, w, h) => bigBell(i, x + w / 2, y + 22, 30, G, 3);
  const chev = (i, x, y, w, h) => { for (let k = 0; k < 3; k++) for (let d = -1; d <= 1; d += 2) bar(i, x + w / 2, y + 38 + k * 14, x + (d > 0 ? w - 3 : 3), y + 24 + k * 14, 3, G, 3, { ext: 0 }); };
  const bands = (i, x, y, w, h) => { for (const f of [0.3, 0.45, 0.6]) bar(i, x + 2, y + h * f, x + w - 2, y + h * f, 4, G, 2, { ext: 0 }); };
  const diamond = (i, x, y, w, h) => { const cx = x + w / 2, cy = y + 56, r = w / 2 - 4; i.poly([[cx, cy - r - 8], [cx + r, cy], [cx, cy + r + 8], [cx - r, cy]], G[2]); i.poly([[cx, cy - r + 1], [cx + r - 7, cy], [cx, cy + r - 1], [cx - r + 7, cy]], idx(CP, 2)); sphere(i, cx, cy, 5, G, 3); };
  const cross = (i, x, y, w, h) => { bar(i, x + w / 2, y + 12, x + w / 2, y + h - 30, 6, G, 3, { ext: 0 }); bar(i, x + 6, y + 56, x + w - 6, y + 56, 6, G, 3, { ext: 0 }); };
  const list = [[10, 44, 176, CP, 2, swallow, bell], [62, 30, 224, E.glass, 1, pennant, bands], [100, 56, 150, CP, 1, null, chev], [164, 42, 206, G, 1, swallow, null], [214, 52, 168, Z.shroud, 1, null, diamond], [274, 34, 236, CP, 2, pennant, null], [316, 44, 140, Z.ragB, 2, swallow, cross]];
  for (const [x, w, h, R, b, shape, emb] of list) { cloth(img, x, 16, w, h, R, b, { shape: shape || ((i, j, w, h) => !(j > h - 6 && (i + j) % 6 < 3)), fold: 6 + (x % 3), seed: x, emb: emb ? (i, xx, yy, ww, hh) => emb(i, xx, yy, ww, hh) : null }); if (R === G) for (const f of [0.35, 0.5]) for (let i = 4; i < w - 4; i++) img.px(x + i, 16 + Math.round(h * f), CP[3]); for (let i = 3; i < w - 3; i += 6) bar(img, x + i, 12, x + i, 20, 2, Lt, 3); }
  bar(img, 2, 12, 368, 12, 6, I, 3, { ext: 1 }); sphere(img, 4, 12, 6, I, 3); sphere(img, 366, 12, 6, I, 3); chainV(img, 52, 0, 10); chainV(img, 318, 0, 10);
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
// a stone arch with the portcullis half raised, chains running up into the wall
function portcullis() {
  const W = 310, H = 320, cx = 155, img = new Img(W, H), sy = 160, hw = 100;
  const op = (x, y) => y >= 56 && roundIn(cx, sy, hw)(x, y), outerArch = roundIn(cx, sy, hw + 38);
  fillIn(img, (x, y) => (y >= 20 && (y > sy ? x < cx + hw + 38 && x > cx - hw - 38 : outerArch(x, y))) || (y > 40 && (x < 52 || x > W - 52)), (x, y) => { const k = Math.floor((y + (x < cx ? 0 : 6)) / 13); return idx(St, 3 + (hash(Math.floor((x + (k % 2) * 13) / 26), k, 4) > 0.86 ? 1 : 0) + ((y % 13) === 0 ? 1 : (y % 13) === 12 || (x + (k % 2) * 13) % 26 === 25 ? -1.5 : 0)); }, 0, H);
  for (let y = 0; y < 20; y++) { }
  for (let x = 14; x < W - 6; x += 38) { fillIn(img, () => true, (xx, yy) => idx(St, 3 + (yy === 0 ? 1 : xx === x + 25 ? -1 : 0)), 0, 18, x, x + 26); }
  // voussoir joints
  for (let k = 0; k <= 15; k++) { const a = Math.PI + (k * Math.PI) / 15; for (let r = hw; r < hw + 38; r++) img.px(Math.round(cx + Math.cos(a) * r), Math.round(sy + Math.sin(a) * r), idx(St, 1.4)); }
  for (let a = Math.PI; a <= Math.PI * 2; a += 0.012) { img.px(Math.round(cx + Math.cos(a) * (hw + 36)), Math.round(sy + Math.sin(a) * (hw + 36)), idx(St, 4.4)); }
  // the passage
  // beyond the gate: a far wall of dark blocks, a smaller lit arch, a flagged floor running back
  fillIn(img, op, (x, y) => { const k = Math.floor(y / 12); return idx(St, 1 + (y % 12 === 11 || (x + (k % 2) * 11) % 22 === 21 ? -0.9 : 0) + (Math.abs(x - cx) < 60 ? 0.4 : 0)); }, 0, H);
  const far = roundIn(cx, 214, 38); fillIn(img, (x, y) => y > 176 && y < 262 && far(x, y), (x, y) => idx(E.hall, 2.6 + (y > 236 ? 0.8 : 0) + (Math.hypot(x - cx, y - 240) < 22 ? 1 : 0)));
  for (let a = Math.PI; a <= 2 * Math.PI; a += 0.03) img.px(Math.round(cx + Math.cos(a) * 38), Math.round(214 + Math.sin(a) * 38), St[4]);
  for (let y = 262; y < H; y++) for (let x = cx - hw; x < cx + hw; x++) if (op(x, y)) { const k = Math.floor((y - 262) / 7), f = (x - cx) / (hw * (0.25 + (y - 262) / 90)); img.px(x, y, idx(St, 1.6 + (k % 2 ? 0.5 : 0) + ((y - 262) % 7 === 0 ? 0.6 : 0) + (Math.abs(f) < 0.5 ? 0.5 : 0))); }
  // the grate: set in grooves, lifted to y = 214
  const bot = 206; fillIn(img, op, (x, y) => { if (y > bot + (Math.abs((x - 6) % 14 - 7) < 1 ? 0 : -0) + (((x - 6) % 14 === 6 || (x - 6) % 14 === 7) ? 14 : 0)) return 0; const vx = (x - 6) % 14;
    if (vx === 6 || vx === 7) return idx(I, 3.4 + (vx === 7 ? 1 : 0)); const hy = (y - 66) % 36; if (y > 62 && hy >= 0 && hy < 5 && y <= bot) return idx(I, 3 + (hy === 0 ? 1.4 : hy === 4 ? -1 : 0)); return 0; }, 0, H);
  for (let x = cx - hw; x < cx + hw; x++) if ((x - 6) % 14 === 6 && op(x, bot + 14)) { img.px(x, bot + 14, I[4]); img.px(x + 1, bot + 15, I[2]); img.px(x, bot + 15, I[3]); }
  for (let y = 66; y < bot; y += 36) for (let x = 6 + 6; x < W - 6; x += 14) if (op(x, y + 2)) img.px(x, y + 1, I[4]);
  bar(img, cx - hw, 56, cx + hw, 56, 7, I, 2, { ext: 0 });
  // the chains and the slot
  for (const x of [cx - 62, cx + 62]) { img.rect(x - 7, 26, 15, 34, Dp[0]); chainV(img, x, 30, 66); }
  bar(img, cx - 70, 52, cx + 70, 52, 4, I, 2, { ext: 0 });
  return done(img, 1);
}
// a wall of polearms, six metres tall, in a rack of oak: spear, halberd, bill, glaive, partisan, bardiche, pike
function polearmWall() {
  const W = 310, H = 350, img = new Img(W, H); const tops = [14, 40, 22, 60, 30, 10, 48, 26, 52, 18, 38, 8, 44, 24, 58], N = 15;
  const sh = (x, y0, y1, w = 3) => bar(img, x, y0, x, y1, w, Wd, 3, { grain: 1, seed: x, ext: 0 });
  for (let i = 0; i < N; i++) { const x = 24 + i * 18.4 + (i % 2 ? 1 : 0), t = tops[i]; sh(Math.round(x), t + 24, H - 10, 3);
    const k = i % 7, hx = Math.round(x), c = (R, b) => idx(R, b);
    if (k === 0) { img.poly([[hx - 1, t + 26], [hx - 4, t + 14], [hx + 0.5, t - 2], [hx + 5, t + 14], [hx + 3, t + 26]], c(S, 2)); bar(img, hx + 0.5, t, hx + 0.5, t + 22, 1, S, 4, { ext: 0 }); }
    else if (k === 1) { img.poly([[hx - 1, t + 10], [hx + 2, t - 6], [hx + 4, t + 10]], c(S, 3)); img.poly([[hx + 3, t + 2], [hx + 13, t + 5], [hx + 12, t + 22], [hx + 3, t + 20]], c(S, 2)); bar(img, hx + 12, t + 6, hx + 12, t + 20, 1, S, 4, { ext: 0 }); img.px(hx + 7, t + 10, I[1]); img.px(hx + 7, t + 11, I[1]); }
    else if (k === 2) { img.poly([[hx - 1, t + 24], [hx - 2, t + 4], [hx + 2, t - 8], [hx + 4, t - 1], [hx + 8, t + 6], [hx + 5, t + 14], [hx + 3, t + 24]], c(S, 2)); bar(img, hx + 4, t + 2, hx + 7, t + 6, 1, S, 4, { ext: 0 }); }
    else if (k === 3) { for (let j = 0; j < 32; j++) { const w2 = Math.round(Math.sin((j / 32) * Math.PI) * 4.5); for (let q = -1; q <= w2; q++) img.px(hx - 1 + q, t - 10 + j + Math.round(j * j * 0.004), c(S, q === w2 ? 4 : 2)); } }
    else if (k === 4) { img.poly([[hx + 1, t - 14], [hx + 7, t + 6], [hx + 1, t + 24], [hx - 5, t + 6]], c(S, 2)); img.poly([[hx - 6, t + 14], [hx + 8, t + 14], [hx + 4, t + 20], [hx - 2, t + 20]], c(S, 2)); bar(img, hx + 1, t - 12, hx + 5, t + 8, 1, S, 4, { ext: 0 }); }
    else if (k === 5) { img.poly([[hx - 2, t + 30], [hx - 12, t + 22], [hx - 14, t + 6], [hx - 6, t - 2], [hx, t + 2], [hx + 3, t + 30]], c(S, 2)); bar(img, hx - 13, t + 8, hx - 6, t - 1, 1, S, 4, { ext: 0 }); }
    else { img.poly([[hx - 1, t + 28], [hx + 0.5, t - 12], [hx + 2, t + 28]], c(S, 3)); }
    for (let y = t + 24; y < t + 40; y++) { img.px(hx - 1, y, c(S, 2)); img.px(hx + 1, y, c(S, 3)); }
  }
  bar(img, 6, 120, 304, 120, 8, Wd, 3, { grain: 1 }); bar(img, 6, 246, 304, 246, 8, Wd, 3, { grain: 1 }); bar(img, 8, 70, 8, H - 2, 10, Wd, 2, { grain: 1 }); bar(img, 302, 70, 302, H - 2, 10, Wd, 3, { grain: 1 });
  bar(img, 0, H - 10, 310, H - 10, 10, Wd, 2, { grain: 1 }); rivets(img, [[8, 116], [302, 116], [8, 242], [302, 242], [8, 76], [302, 76]]);
  for (let x = 20; x < 296; x += 38) { bar(img, x, 116, x, 124, 3, I, 3, { ext: 0 }); bar(img, x, 242, x, 250, 3, I, 3, { ext: 0 }); }
  return done(img, 1);
}
// a giant bellows on its stone bench: pleated leather between boards, a counterweighted lever, the nozzle into a glowing tuyere
function bellows() {
  const W = 316, H = 216, img = new Img(W, H);
  bricks(img, 20, 176, 250, 216, St, 2, { bw: 26, bh: 13, seed: 3 }); bar(img, 14, 176, 256, 176, 5, St, 4, { ext: 0 });
  bricks(img, 262, 108, 316, 216, St, 2, { bw: 22, bh: 12, seed: 9 }); bar(img, 258, 108, 316, 108, 5, St, 4, { ext: 0 });
  img.rect(268, 130, 48, 18, Ea[0]); for (let y = 132; y < 146; y++) for (let x = 270; x < 316; x++) { const d = Math.hypot((x - 316) / 46, (y - 139) / 8); if (d < 1) img.px(x, y, idx(FL, d < 0.3 ? 4 : d < 0.55 ? 3 : d < 0.8 ? 2 : 1)); }
  bar(img, 40, 168, 214, 168, 10, Wd, 2, { grain: 1, seed: 4 });
  const hx = 44, hy = 162, ux = 214, uy = 96;                                                       // the hinge, the upper board's tip
  img.poly([[hx, hy], [ux, uy + 4], [212, 164]], idx(Lt, 1.6));
  for (let k = 0; k < 5; k++) { const a0 = k / 5, a1 = (k + 1) / 5; img.poly([[hx, hy], [212, uy + 4 + (164 - uy - 4) * a0], [212, uy + 4 + (164 - uy - 4) * a1]], idx(Lt, k % 2 ? 2.4 : 1.2)); }
  for (let k = 1; k < 5; k++) bar(img, hx, hy, 212, uy + 4 + (164 - uy - 4) * (k / 5), 1, Lt, 0, { ext: 0 });
  bar(img, 40, 156, 216, 92, 10, Wd, 3, { grain: 1, seed: 8 }); bar(img, 38, 160, 46, 160, 6, I, 3);
  bar(img, 212, 160, 266, 146, 10, I, 2, { ext: 0 }); bar(img, 262, 138, 262, 156, 12, I, 3, { ext: 0 }); rivets(img, [[262, 140], [262, 150], [212, 150]]);
  // the lever, post and counterweight
  bar(img, 232, 28, 232, 176, 9, Wd, 2, { grain: 1 }); bar(img, 46, 34, 292, 18, 8, Wd, 3, { grain: 1, seed: 6 }); bar(img, 220, 104, 232, 40, 5, Wd, 2); bar(img, 244, 104, 232, 40, 5, Wd, 2);
  sphere(img, 232, 26, 7, I, 3); cord(img, 214, 94, 62, 40, Rg, 2, 4); sphere(img, 50, 56, 14, Lt, 2); bar(img, 50, 40, 50, 52, 3, Rg, 2); for (let k = 0; k < 3; k++) img.px(44 + k * 5, 52, Lt[4]);
  chainV(img, 288, 18, 84); sphere(img, 288, 92, 6, I, 3); bar(img, 200, 176, 200, 168, 4, Wd, 1);
  glow(img, 316, 139, 60, 40, 3); return done(img, 1);
}
// the water-wheel: buckets on its rim, the chain off its axle to the hoist, the quench trough beside it
function waterwheel() {
  const W = 330, H = 290, cx = 124, cy = 138, img = new Img(W, H);
  fillIn(img, (x, y) => y > 234 && x < 232, (x, y) => idx(E.water, 1 + (y > 244 ? 1 : 0) + (((x >> 3) + (y >> 1)) % 7 === 0 ? 1 : 0) + (y === 235 ? 1 : 0)));
  for (let k = 0; k < 14; k++) { const a = (k * Math.PI * 2) / 14 + 0.1; bar(img, cx + Math.cos(a) * 96, cy + Math.sin(a) * 96, cx + Math.cos(a) * 114, cy + Math.sin(a) * 114, 6, Wd, 2, { grain: 1 }); }
  for (let k = 0; k < 14; k++) { const a = (k * Math.PI * 2) / 14 + 0.1; bar(img, cx, cy, cx + Math.cos(a) * 98, cy + Math.sin(a) * 98, 5, Wd, 3, { grain: 1, seed: k }); }
  ring(img, cx, cy, 94, 100, Wd, 3, { grain: 1 }); ring(img, cx, cy, 100, 104, I, 3); ring(img, cx, cy, 82, 86, Wd, 2); ring(img, cx, cy, 0, 16, Wd, 3); ring(img, cx, cy, 11, 16, I, 3); sphere(img, cx, cy, 8, I, 3);
  // the cog and the chain
  ring(img, cx, cy, 20, 28, I, 3); for (let k = 0; k < 12; k++) { const a = (k * Math.PI * 2) / 12; bar(img, cx + Math.cos(a) * 28, cy + Math.sin(a) * 28, cx + Math.cos(a) * 33, cy + Math.sin(a) * 33, 4, I, 3, { ext: 0 }); }
  const px_ = 270, py_ = 42; chainS(img, cx + 18, cy - 24, px_ - 10, py_ + 10, I, 0); chainS(img, cx + 30, cy + 12, px_ + 10, py_ + 8, I, 0); ring(img, px_, py_, 6, 14, I, 3); sphere(img, px_, py_, 6, I, 3);
  bar(img, px_, py_ + 14, px_, H - 30, 8, Wd, 2, { grain: 1 }); bar(img, 238, 60, 304, 60, 6, Wd, 3); chainV(img, 296, 62, 118); planks(img, 284, 118, 24, 18, Wd, 2, { bh: 5, seed: 2 }); bar(img, 284, 118, 308, 118, 3, I, 3, { ext: 0 });
  // the flume
  bar(img, 90, 18, 230, 24, 9, Wd, 3, { grain: 1 }); for (let x = 96; x < 128; x++) img.px(x, 20 + Math.round((x - 90) * 0.04), idx(E.water, 3)); bar(img, 126, 22, 134, 34, 3, E.water, 2); bar(img, 224, 40, 230, 120, 9, Wd, 2, { grain: 1 });
  // the pit and the trough
  bricks(img, 0, 240, 236, H, St, 2, { bw: 26, bh: 13, seed: 5 }); bar(img, 0, 240, 236, 240, 5, St, 4, { ext: 0 });
  bricks(img, 236, 196, W, H, St, 2, { bw: 24, bh: 12, seed: 6 }); bar(img, 236, 196, W, 196, 6, St, 4, { ext: 0 });
  fillIn(img, (x, y) => x > 250 && x < W - 8 && y > 204 && y < 250, (x, y) => idx(E.water, 2 + (y > 230 ? -0.8 : 0) + (y === 205 ? 1.4 : 0) + ((x * 3 + y) % 13 === 0 ? 1 : 0)));
  bar(img, 256, 150, 300, 214, 4, S, 3, { ext: 0 }); bar(img, 262, 148, 258, 156, 6, Wd, 3); bar(img, 290, 204, 306, 232, 4, S, 2); img.poly([[250, 196], [256, 190], [262, 196]], S[3]);
  return done(img, 1);
}
export const B = [
  { k: 'bannerwall', title: 'Wall of hanging banners', paint: bannerWall },
  { k: 'greatwindow', title: 'Great hall window, the bell crest', paint: greatWindow },
  { k: 'portcullisarch', title: 'Arch with the portcullis half raised', paint: portcullis },
  { k: 'polearmwall', title: 'Six-metre polearm rack wall', paint: polearmWall },
  { k: 'bellows', title: 'Giant bellows', paint: bellows },
  { k: 'waterwheel', title: 'Water-wheel with chain and quench trough', paint: waterwheel },
];
