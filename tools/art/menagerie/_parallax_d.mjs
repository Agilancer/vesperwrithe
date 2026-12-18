// The Menagerie's parallax, part D (the roster is at the top of `_parallax_a.mjs`): silhouettes. Castle Velscour far off (the approach's one design, `castleSil`),
// the aviary domes, the giraffe house, the big-top's peak. No strip paints a moon: the engine's sky has it, and these take its cold rim on their upper edges.
import { silStrip, Sil, fromPaint, domeSil, K, W, Cv, at, hash, hx, pn, pmod, archHole, Dp, Sk, Wd, St, Hl } from './_parallax_kit.mjs';
import { castleSil, castleParts } from '../approach/_parallax_kit.mjs';

// a dead tree grown into the mask (the kit's `perchTree`/`branch` on a scratch canvas): its pixels as value v
export function treeSil(S, x, yb, h, o = {}) { const w = Math.round(h * 1.1), C = new Cv(w, h + 4), ox = Math.round(x - w / 2); K.perchTree(C, w >> 1, h + 3, h, { seed: o.seed ?? 3, w0: o.w0 ?? 5, b: 2, limbs: o.limbs ?? 5 });
  for (let y = 0; y < C.h; y++) for (let xx = 0; xx < w; xx++) if (C.a(xx, y)) S.set(ox + xx, yb - h - 3 + y, o.v ?? 2); }
// iron railings along a wall top: bars with spear tips at an uneven pitch (some bent, one gone), a top rail
// (o.w: bar and rail thickness, o.pitch: bar spacing; near strips use w 2 so nothing in them is a 1 px line)
export function railSil(S, x0, x1, y, h, o = {}) { const w = o.w ?? 1, p = o.pitch ?? 5; let x = x0, i = 0; while (x < x1) { if (hash(i, 1, o.seed ?? 2) > 0.07) { const lean = hash(i, 2, o.seed ?? 2) > 0.92 ? 2 : 0; if (w > 1) S.rect(x, y - h, x + w, y, o.v ?? 1); else S.seg(x, y, x + lean, y - h, 1, o.v ?? 1); S.set(x + lean, y - h - 1, o.v ?? 1); } x += p + (hash(i, 3, o.seed ?? 2) > 0.8 ? 1 : 0); i++; } S.rect(x0, y - h + 2, x1, y - h + 2 + w, o.v ?? 1); }

// ---- 15: CASTLE VELSCOUR far off on its crag over the Menagerie's outer wall -----------------------------------------------------------------------------------------
const silCastle = silStrip(224, 'far', (S, T, H) => { const cx = 300, s = 0.62, yb = H - 72;
  S.ridge(H - 34, 18, 2, 5, 128);
  for (let x = cx - 190; x < cx + 190; x++) { const d = x - cx, a = Math.abs(d), top = a < 116 ? yb + Math.round(2 * pn(x, 0, 16, 1, 3)) : yb + Math.round((a - 116) * 0.55 + 10 * pn(x, 0, 32, 1, 4) + (a > 150 ? (a - 150) * 0.4 : 0)); for (let y = top; y < H; y++) S.set(x, y, 1); if (a > 120 && hx(x >> 2, 1, 5) > 0.7) S.det(x, top + 6); }
  for (const [x, y, l] of [[cx - 140, yb + 22, 16], [cx + 132, yb + 16, 20], [cx - 60, yb + 10, 26]]) for (let k = 0; k < l; k++) S.det(x + k, y + Math.round(k * 0.35));
  castleSil(S, cx, yb, s, { v: 1, vb: 2 });
  // the design's belfry is placed in unscaled numbers (right at s = 1): far off it would float over its tower, so it is taken out of the sky and opened in the
  // tower at the same proportion (the round-headed opening, the headstock, the bell)
  for (const p of castleParts(s)) if (p.bel) { const bx = cx + p.x, x0 = Math.round(bx - p.w / 2), yt = Math.round(yb - p.h), bw = Math.round(p.w * 0.5); S.rect(x0 - 2, yb - p.bel[0] - p.bel[1] - bw - 2, x0 + p.w + 2, yt - p.ch - 6 * s - 1, 0);
    const by = Math.round(yb - p.bel[0] * s), bh = Math.round(p.bel[1] * s), bl = Math.round(bh * 0.55); S.rect(bx - bw / 2, by - bh, bx + bw / 2, by, 0); S.ell(bx, by - bh, bw / 2, bw / 2, 0); S.rect(bx - bw / 2, by - bh + 1, bx + bw / 2, by - bh + 1 + Math.round(2 * s), 1);
    S.poly([[bx - bl * 0.45, by - bh + 3 * s + bl], [bx - bl * 0.25, by - bh + 3 * s], [bx + bl * 0.25, by - bh + 3 * s], [bx + bl * 0.45, by - bh + 3 * s + bl]], 1); }
  // the Menagerie's outer wall along the foot, its two towers unlike (one capped, one broken)
  S.rect(0, H - 16, W, H, 1); for (let x = 0; x < W; x += 6) S.rect(x, H - 19, x + 3, H - 16, 1);
  S.rect(54, H - 44, 70, H, 1); S.poly([[51, H - 44], [62, H - 64], [73, H - 44]], 1); S.rect(61, H - 70, 63, H - 64, 1);
  S.rect(420, H - 38, 440, H, 1); S.poly([[420, H - 38], [424, H - 44], [428, H - 39], [433, H - 46], [440, H - 40], [440, H - 38]], 1);
  return (T2) => { for (const [x, y] of [[cx - 1, yb - 40], [cx + 12, yb - 26], [cx - 30, yb - 18]]) { T2.rect(x, y, 2, 3, at(Wd, 2)); T2.px(x, y + 2, at(Wd, 1)); T2.px(x + 1, y + 2, at(Wd, 1)); } }; });

// ---- 16: THE AVIARY DOMES: two cages of revolution unlike in size against the sky, dead trees, the garden wall and its railings -----------------------------------------
const silDomes = silStrip(224, 'far', (S, T, H) => { const yb = H - 14;
  S.ridge(H - 26, 6, 2, 7, 64);
  treeSil(S, 262, yb, 92, { seed: 6, w0: 5, v: 2 }); treeSil(S, 480, yb, 64, { seed: 11, w0: 4, v: 2, limbs: 4 });
  domeSil(S, 146, yb, { R: 58, plinth: 10, hw: 44, hd: 78, n: 18, seed: 4, doorAt: 0.3 });
  domeSil(S, 380, yb, { R: 40, plinth: 9, hw: 30, hd: 56, n: 14, seed: 7, door: false });
  // a keeper's lean-to against the small dome's plinth, its stovepipe
  S.rect(424, yb - 30, 458, yb, 1); S.poly([[420, yb - 30], [424, yb - 38], [462, yb - 30]], 1); S.rect(450, yb - 46, 453, yb - 34, 1); S.rect(432, yb - 22, 440, yb - 6, 4);
  S.rect(0, yb, W, H, 1); for (let x = 0; x < W; x++) if (hx(x >> 3, 2, 3) > 0.6) S.det(x, yb + 2);
  railSil(S, 0, 84, yb, 14, { seed: 3 }); railSil(S, 212, 330, yb, 14, { seed: 4 }); railSil(S, 466, 512, yb, 12, { seed: 5 }); }, { 1: Dp[1], 2: Hl[0], 4: Sk[1], det: Dp[2], rim: Dp[2], foot: Dp[0] });

// ---- 17: THE GIRAFFE HOUSE: a long house with the tall glazed lantern over its middle (its own hipped roof and a vane with a giraffe on it), two tall giraffe doors,
// the paddock fence, a hay rack high on its pole, dead trees
const silGiraffe = silStrip(240, 'far', (S, T, H) => { const yb = H - 12, x0 = 132, x1 = 392, yE = yb - 66, lx0 = 236, lx1 = 290, yL = yb - 140;
  S.ridge(H - 22, 8, 2, 9, 128); treeSil(S, 40, yb, 110, { seed: 4, w0: 6, v: 2 }); treeSil(S, 452, yb, 84, { seed: 8, w0: 5, v: 2, limbs: 4 });
  S.rect(x0, yE, x1, yb, 1); S.poly([[x0 - 6, yE], [x0 + 20, yE - 30], [x1 - 20, yE - 30], [x1 + 6, yE]], 1); for (let y = yE - 28; y < yE; y += 5) S.det(x0 + 30 + ((y * 7) % 13), y);
  S.rect(x1, yb - 40, x1 + 46, yb, 1); S.poly([[x1, yb - 52], [x1 + 50, yb - 38], [x1, yb - 38]], 1);
  S.rect(lx0, yL, lx1, yE - 20, 1); for (const wx of [lx0 + 7, lx0 + 22, lx0 + 37]) S.rect(wx, yL + 14, wx + 9, yE - 32, 4); S.rect(lx0 - 3, yL - 4, lx1 + 3, yL, 1); S.poly([[lx0 - 4, yL - 4], [lx0 + 14, yL - 26], [lx1 - 14, yL - 26], [lx1 + 4, yL - 4]], 1);
  for (const [dx, dh] of [[176, 84], [340, 76]]) { const hole = archHole(dx, yb - dh + 11, 11, yb); for (let y = yb - dh; y < yb; y++) for (let x = dx - 11; x < dx + 11; x++) if (hole(x, y)) S.set(x, y, 4); }
  for (const wx of [150, 206, 312, 368]) if (Math.abs(wx - 176) > 20 && Math.abs(wx - 340) > 20) S.rect(wx, yE + 12, wx + 6, yE + 30, 4);
  // the vane: a rod, an arrow into the wind, the giraffe standing on it (the frieze's giraffe, cut in iron)
  { const vx = (lx0 + lx1) / 2, vy = yL - 22; S.rect(vx, vy - 26, vx + 1, vy, 1); S.rect(vx - 16, vy - 20, vx + 14, vy - 19, 1); S.poly([[vx + 14, vy - 23], [vx + 19, vy - 20], [vx + 14, vy - 17]], 1); S.poly([[vx - 16, vy - 22], [vx - 22, vy - 23], [vx - 20, vy - 20], [vx - 22, vy - 17], [vx - 16, vy - 18]], 1);
    const C = new Cv(30, 40); K.beast(C, 'giraffe', 15, 39, { s: 0.52 }); for (let y = 0; y < 40; y++) for (let x = 0; x < 30; x++) if (C.a(x, y)) S.set(vx - 15 + x, vy - 59 + y, 1); }
  // the paddock fence (posts at uneven pitch, two rails, a gap where it is down), the hay rack on its tall pole
  for (const [a, b] of [[0, 128], [440, 512]]) { let x = a + 4, i = 0; while (x < b) { S.rect(x, yb - 24, x + 3, yb, 1); x += 16 + Math.floor(hash(i++, 1, a) * 12); } S.rect(a, yb - 21, b, yb - 19, 1); S.rect(a, yb - 11, b, yb - 9, 1); }
  // the high feeding stage: a trestle of four legs (two seen) with braces, its platform and the hay heaped on it, straggling over the edge
  { const fx = 84, fy = yb - 96; S.seg(fx, yb, fx + 6, fy, 2, 1); S.seg(fx + 30, yb, fx + 24, fy, 2, 1); S.seg(fx + 2, yb - 30, fx + 28, yb - 70, 1, 1); S.seg(fx + 28, yb - 30, fx + 4, yb - 70, 1, 1); S.rect(fx - 4, fy - 3, fx + 34, fy + 1, 1);
    for (let x = fx - 2; x < fx + 32; x++) { const h = Math.round(9 * Math.sin((x - fx + 2) / 34 * Math.PI) + 2 * pn(x, 0, 8, 1, 3)); S.rect(x, fy - 3 - h, x + 1, fy - 3, 1); if (hash(x, 1, 4) > 0.75) S.set(x + 1, fy - 4 - h, 1); } for (const x of [fx - 3, fx + 33]) S.seg(x, fy, x + (x < fx ? -2 : 2), fy + 5, 1, 1); }
  S.rect(0, yb, W, H, 1); for (let x = 0; x < W; x++) if (hx(x >> 2, 4, 6) > 0.7) S.det(x, yb + 3); }, { 1: St[0], 2: Sk[1], det: St[1], rim: St[1], foot: Dp[0] });

// ---- 18: THE BIG-TOP'S PEAK against the night (the landmark's own painting turned to a silhouette, its sidewall below the strip), a ridge tent at the side, the
// living wagons' roofs along the foot
const silBigtop = silStrip(256, 'mid', (S, T, H) => { const C = new Cv(440, 340); K.bigTop(C, 220, 339, { R: 172, hP: 226, kp: 40, seed: 5 }); const dx = 214 - 220, dy = -42;
  // the ridge tent behind at the right (two poles, a straight ridge, half-cone ends), its own pennant streaming left
  { const ry = H - 96, a = 404, b = 470; S.poly([[a - 34, H - 34], [a, ry], [b, ry], [b + 34, H - 34]], 2); S.rect(a - 1, ry - 18, a + 1, ry, 2); S.rect(b - 1, ry - 22, b + 1, ry, 2); S.poly([[b, ry - 22], [b - 14, ry - 19], [b, ry - 16]], 2); for (let x = a + 8; x < b; x += 13) S.det(x, ry + 6); }
  fromPaint(S, C, dx, dy, 1, { lift: 12 });
  // living wagons: one with a barrel roof and a chimney, one a flat-roofed cage wagon; the ground and the stakes' line
  S.rect(0, H - 14, W, H, 1);
  { const x = 384, y = H - 14; S.rect(x, y - 30, x + 60, y - 8, 1); for (let i = 0; i < 64; i++) { const t = i / 63, h = Math.round(6 * Math.sin(t * Math.PI)); S.rect(x - 2 + i, y - 30 - h, x - 1 + i, y - 30, 1); } S.rect(x + 46, y - 46, x + 49, y - 34, 1); S.rect(x + 45, y - 48, x + 50, y - 46, 1); S.ell(x + 12, y - 6, 7, 7, 1); S.ell(x + 48, y - 6, 6, 6, 1); S.rect(x + 14, y - 26, x + 22, y - 14, 4); }
  { const x = 22, y = H - 14; S.rect(x, y - 26, x + 52, y - 8, 1); S.rect(x - 3, y - 29, x + 55, y - 26, 1); for (let bx = x + 14; bx < x + 40; bx += 5) S.rect(bx, y - 24, bx + 3, y - 12, 4); S.ell(x + 10, y - 6, 6, 6, 1); S.ell(x + 42, y - 6, 6, 6, 1); S.seg(x + 52, y - 10, x + 70, y - 2, 2, 1); } });

export const ITEMS = [
  { k: 'par_sil_castle', title: 'Castle Velscour far off on its crag, over the Menagerie\'s outer wall', paint: silCastle },
  { k: 'par_sil_aviary_domes', title: 'the aviary domes against the night: two cages of revolution, dead trees, railings', paint: silDomes },
  { k: 'par_sil_giraffe_house', title: 'the giraffe house: its tall lantern and giraffe vane, the paddock fence, a hay rack on a pole', paint: silGiraffe },
  { k: 'par_sil_bigtop', title: 'the big-top\'s peak and king pole against the night, a ridge tent, living wagons', paint: silBigtop },
];
