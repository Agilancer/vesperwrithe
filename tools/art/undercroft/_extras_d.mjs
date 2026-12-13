// Undercroft extras, part D: six columns and pillars, floor to vault.
import { Img, Shape, render, idx, hash, E, Z, Wd, I, St, done, bx, cy, cH, ba, postV, beamH, oak, ashlar, rod, rivets as rv, block, hoop, D, Mo, Lf } from './_extras_kit.mjs';
const H = E.hall, S = E.stone, Dp = E.deep, Ea = E.earth, BR = E.bronze, FL = E.flame;

function bricks(im, x0, y0, w, h, o = {}) { const ch = o.ch ?? 4, bw = o.bw ?? 9, R = o.R || H, b = o.b ?? 3, seed = o.seed ?? 1;
  for (let c = 0; c * ch < h; c++) { let xx = -((c % 2) * (bw >> 1)) - Math.floor(hash(c, seed) * 3);
    while (xx < w) { const ww = bw - 1 + (hash(c, xx, seed) > 0.6 ? 1 : 0), t = b + (hash(xx, c, seed + 2) > 0.7 ? 1 : hash(xx, c, seed + 2) < 0.25 ? -1 : 0);
      for (let j = 0; j < ch; j++) for (let i = 0; i < ww; i++) { const X = xx + i, Y = c * ch + j; if (X < 0 || X >= w || Y >= h) continue;
        let tt = t; if (j === ch - 1 || i === 0) tt = 1; else if (j === 0) tt = t + 1; else if (i === ww - 1) tt = t - 1; im.px(x0 + X, y0 + Y, idx(R, tt)); }
      xx += ww; } } return im; }

const pier_brick = () => { const im = new Img(40, 124);
  bricks(im, 5, 0, 30, 124, { seed: 4 });
  for (let y = 0; y < 124; y++) { if (im.a(5, y)) im.px(5, y, H[1]); im.px(6, y, im.get(6, y) === idx(H, 1) ? H[1] : H[2]); if (im.a(34, y)) im.px(34, y, H[5]); if (im.a(33, y) && im.get(33, y) !== idx(H, 1)) im.px(33, y, H[5]); }
  // the stone impost under the vault (three corbelled courses) and a chamfered footing
  block(im, 0, 0, 40, 5, S, 4); block(im, 2, 5, 36, 4, S, 3); block(im, 3, 9, 34, 3, S, 3);
  im.poly([[0, 124], [40, 124], [40, 113], [36, 109], [4, 109], [0, 113]], (x, y) => (y < 111 ? S[5] : x > 33 ? S[4] : x < 4 ? S[2] : S[3]));
  im.hline(0, 39, 118, S[2]); im.vline(20, 112, 123, S[1]);
  // a pale lime run down one face and damp at the foot
  for (let y = 40; y < 70; y++) { im.px(12, y, S[6]); if (y < 62) im.px(13, y, S[5]); } im.px(12, 70, S[5]); im.px(11, 71, S[4]);
  for (let x = 6; x < 34; x++) if (x % 5 < 3) im.px(x, 107, H[1]);
  return done(im); };
const col_stone = () => { const im = new Img(38, 128), sh = new Shape(38, 128);
  sh.rect(7, 18, 24, 92, 1);                                                       // the shaft
  sh.rect(2, 0, 34, 6, 2); sh.poly([[3, 6], [35, 6], [31, 18], [7, 18]], 3);        // abacus and the swelling cushion capital
  sh.rect(2, 118, 34, 10, 2); sh.rect(5, 110, 28, 4, 4); sh.rect(4, 114, 30, 4, 4); // plinth and the torus rolls of the base
  render(im, sh, { 1: cy(S, 3), 2: bx(S, 4), 3: cy(S, 4), 4: cy(S, 3, { hi: 1 }) });
  // drums: a joint every 23 px and one stone a shade off
  for (const y of [41, 64, 87]) { im.hline(7, 30, y, S[1]); im.hline(7, 30, y + 1, S[2]); }
  for (let y = 42; y < 64; y++) for (let x = 7; x < 31; x++) if (im.a(x, y) && x % 11 !== 3) im.px(x, y, idx(S, 3 + (x > 20 ? 1 : x < 12 ? -1 : 0) + ((x * 7 + y) % 13 === 0 ? 1 : 0)));
  // the capital: a bell cut on the cushion's face and scallops either side
  for (const [cx, s] of [[11, 1], [27, 1]]) { for (let k = 0; k < 4; k++) { im.hline(cx - 3 + k, cx + 3 - k, 8 + k * 2, S[2]); im.hline(cx - 2 + k, cx + 2 - k, 9 + k * 2, S[5]); } }
  bellMark(im, 19, 8);
  im.hline(4, 33, 116, S[1]); im.vline(18, 119, 127, S[2]);
  return done(im); };
import { bellG } from './_extras_kit.mjs';
function bellMark(im, cx, y) { bellG(im, cx, y, S, 3); }

const post_oak = () => { const im = new Img(88, 114), X = 18;
  // two cross-joists lie over a beam that runs on through both sides; knee braces rise from the post to the beam
  rod(im, X + 20, 44, X + 4, 22, Wd, 3, 5); rod(im, X + 32, 44, X + 48, 22, Wd, 3, 5);
  oak(im, X + 20, 20, 12, 84, 3, { bs: 6, seed: 7 });
  beamH(im, 0, 12, 88, 12, Wd, 3, { grain: (i, j) => (hash(Math.floor(i / 9), j, 3) > 0.8 ? -1 : 0) });
  for (const x of [10, 62]) { block(im, x, 2, 16, 10, Wd, 3, { hi: 1 }); for (let j = 3; j < 11; j++) for (let i = 1; i < 15; i++) { const d = Math.max(Math.abs(i - 7.5) / 7, Math.abs(j - 7) / 4); if (Math.floor(d * 3) % 2 === 1 && d < 1) im.px(x + i, j + 0, Wd[2]); } }
  for (const y of [36, 62, 88]) { block(im, X + 19, y, 14, 4, I, 3); rv(im, [[X + 21, y + 1], [X + 29, y + 1]]); }
  block(im, X + 17, 40, 18, 8, I, 3, { hi: 1 }); rv(im, [[X + 19, 43], [X + 30, 43]]); block(im, X + 16, 100, 20, 6, I, 3); rv(im, [[X + 18, 102], [X + 31, 102]]);
  block(im, X + 12, 106, 28, 8, St, 3);
  for (const x of [X + 3, X + 45]) { block(im, x, 22, 4, 4, I, 3); }
  return done(im); };
const pillar_barrels = () => { const im = new Img(40, 120), sh = new Shape(40, 120);
  const cx = 20, prof = (y0) => [[y0, 12], [y0 + 4, 15.5], [y0 + 17, 18], [y0 + 31, 15.5], [y0 + 35, 12]];
  for (const y0 of [8, 46, 84]) sh.turn(cx, prof(y0), 1);
  sh.rect(3, 43, 34, 3, 2); sh.rect(3, 81, 34, 3, 2); sh.rect(4, 5, 32, 3, 2); sh.rect(2, 119, 36, 1, 2);
  render(im, sh, { 1: cy(Wd, 3, { tone: (x, y, lx) => ((lx + (x % 2)) % 5 === 4 ? -1 : 0) }), 2: bx(Wd, 3) });
  for (const y0 of [8, 46, 84]) { for (const o of [4, 10, 24, 30]) hoop(im, y0 + o, 0, 40, I, 3, 2); }
  // the casks are chocked and the top one is wedged to the vault with two timbers
  for (const [x, f] of [[1, 1], [31, -1]]) for (let i = 0; i < 8; i++) { const col = f > 0 ? 7 - i : i; for (let j = 7 - col; j < 8; j++) im.px(x + i, 112 + j, idx(Wd, j === 7 - col ? 5 : 3)); }
  for (let j = 0; j < 5; j++) for (let i = 0; i < 24 - j * 2; i++) im.px(8 + j + i, j, idx(Wd, j === 0 ? 5 : 3));
  for (const y of [38, 76]) im.px(26, y - 4, Dp[0]);
  return done(im); };
const pier_rubble = () => { const W = 44, Hh = 104, im = new Img(W, Hh), hw = (y) => 14.5 + (y / Hh) ** 1.5 * 6 + Math.sin(y / 8 + 1) * 1.2;
  for (let y = 0, r = 0; y < Hh;) { const sh = 7 + Math.floor(hash(r, 5) * 5); let x = 22 - hw(y) - 1;
    while (x < 22 + hw(y) + 1) { const w = 8 + Math.floor(hash(r, Math.floor(x), 3) * 8), tone = hash(r, Math.floor(x), 9), R = tone > 0.86 ? H : S, b = tone > 0.86 ? 3 : 3 + (tone > 0.55 ? 1 : tone < 0.2 ? -1 : 0);
      for (let j = 0; j < sh; j++) for (let i = 0; i < w; i++) { const X = Math.round(x) + i, Y = y + j; if (Y >= Hh || Math.abs(X + 0.5 - 22) > hw(Y)) continue;
        if ((i === 0 || i === w - 1) && (j === 0 || j === sh - 1)) continue; let t = b; if (j === sh - 1 || i === 0) t = 1; else if (j === 0) t = b + 1; else if (i === w - 1) t = b - 1; else if (j === 1 && i < w - 2) t = b + 1;
        im.px(X, Y, idx(R, t)); }
      x += w; } y += sh; r++; }
  for (let y = 0; y < Hh; y++) { const x = Math.round(22 + hw(y)) - 1; if (im.a(x, y)) im.px(x, y, S[5]); }
  for (const [x, y, w] of [[8, 98, 7], [27, 99, 8]]) for (let i = 0; i < w; i++) { im.px(x + i, y, Mo[2]); if (i % 3 < 2) im.px(x + i, y - 1, Mo[3]); }
  im.hline(0, W - 1, Hh - 1, S[0]); return done(im); };
const pillar_niche = () => { const im = new Img(38, 122);
  ashlar(im, 4, 12, 30, 98, { ch: 8, bw: 15, seed: 5, b: 4 }); for (let y = 12; y < 110; y++) { im.px(4, y, S[2]); im.px(33, y, S[6]); im.px(32, y, im.get(32, y) === idx(S, 1) ? S[1] : S[5]); }
  block(im, 0, 0, 38, 5, S, 4); block(im, 2, 5, 34, 4, S, 3); block(im, 3, 9, 32, 3, S, 3);
  im.poly([[0, 122], [38, 122], [38, 112], [34, 108], [4, 108], [0, 112]], (x, y) => (y < 110 ? S[5] : x > 31 ? S[4] : x < 4 ? S[2] : S[3])); im.hline(0, 37, 117, S[2]);
  // the lamp niche: a pointed recess, sooted at the crown, a stone sill, a bronze oil lamp with its wick lip
  for (let y = 36; y < 62; y++) { const hw = y < 44 ? Math.sqrt(Math.max(0, 49 - (44 - y) ** 2)) : 7; for (let x = Math.round(19 - hw); x < Math.round(19 + hw); x++) im.px(x, y, y < 41 ? Dp[0] : y < 50 ? Dp[1] : Dp[2]); }
  for (let x = 12; x < 26; x++) im.px(x, 35, S[1]); im.vline(12, 42, 61, S[1]); im.vline(26, 42, 61, S[6]); im.px(25, 40, S[6]); im.px(24, 38, S[6]);
  block(im, 10, 62, 18, 3, S, 4);
  for (let y = 20; y < 35; y++) { im.px(18, y, S[2]); if (y < 30) im.px(19, y, Dp[2]); }
  for (let j = 0; j < 3; j++) for (let i = 0; i < 8 - j * 2 + (j === 0 ? 0 : 0); i++) im.px(15 + i + j, 58 + j, idx(BR, 4 + (i > 4 ? 1 : 0) - (j === 2 ? 1 : 0)));
  im.px(23, 57, BR[5]); im.px(24, 57, BR[3]); im.px(25, 56, I[2]); block(im, 12, 61, 14, 1, BR, 2);
  return { img: done(im), flames: [[25, 56]] }; };

export const ITEMS = [
  { k: 'pier_brick', title: 'Brick pier with stone impost and footing', at: 'floor', layer: 'back', paint: pier_brick },
  { k: 'col_stone', title: 'Stone column, bell cut on the cushion capital', at: 'floor', layer: 'back', paint: col_stone },
  { k: 'post_oak', title: 'Oak post with knee braces and iron bands', at: 'floor', layer: 'back', paint: post_oak },
  { k: 'pillar_barrels', title: 'Pillar of three stacked casks wedged to the vault', at: 'floor', layer: 'back', paint: pillar_barrels },
  { k: 'pier_rubble', title: 'Battered rubble pier', at: 'floor', layer: 'back', paint: pier_rubble },
  { k: 'pillar_niche', title: 'Ashlar pier with a sooted lamp niche', at: 'floor', layer: 'back', paint: pillar_niche },
];
