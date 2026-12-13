// Undercroft extras, part C: twelve edge and trim pieces (caps, skirting, doorway frames, lintel, springer, straps, hatch, newel, drain, chocks, jamb).
import { Img, Shape, render, idx, hash, E, Z, Wd, I, St, HL, BR, done, bx, cy, cH, ba, mk, paint, postV, beamH, oak, ashlar, rod, rivets, bellG, block, D, Mo, Wa, ringF, hoop, rivets as rv } from './_extras_kit.mjs';
const H = E.hall, S = E.stone, Ea = E.earth, Dp = E.deep;

// running-bond brick in a rect: courses ch high, bricks bw long, wine-brown with dark mortar, lit top and east edges
function bricks(im, x0, y0, w, h, o = {}) { const ch = o.ch ?? 4, bw = o.bw ?? 9, R = o.R || H, b = o.b ?? 3, seed = o.seed ?? 1;
  for (let c = 0; c * ch < h; c++) { let xx = -((c % 2) * (bw >> 1)) - Math.floor(hash(c, seed) * 3);
    while (xx < w) { const ww = bw - 1 + (hash(c, xx, seed) > 0.6 ? 1 : 0), t = b + (hash(xx, c, seed + 2) > 0.7 ? 1 : hash(xx, c, seed + 2) < 0.25 ? -1 : 0);
      for (let j = 0; j < ch; j++) for (let i = 0; i < ww; i++) { const X = xx + i, Y = c * ch + j; if (X < 0 || X >= w || Y >= h) continue;
        let tt = t; if (j === ch - 1 || i === 0) tt = 1; else if (j === 0) tt = t + 1; else if (i === ww - 1) tt = t - 1; im.px(x0 + X, y0 + Y, idx(R, tt)); }
      xx += ww; } } return im; }

const cap_stone = () => { const im = new Img(24, 18);
  block(im, 0, 0, 24, 8, S, 4); block(im, 2, 8, 19, 5, S, 3); block(im, 5, 13, 12, 4, S, 3);
  for (const [x, y] of [[23, 0], [23, 1], [22, 0]]) im.px(x, y, 0); im.px(23, 2, S[3]);
  for (let x = 4; x < 20; x += 5) { im.px(x, 3, S[3]); im.px(x + 1, 4, S[3]); } for (const [x, y] of [[8, 10], [12, 15], [17, 11]]) im.px(x, y, S[1]);
  im.vline(12, 8, 12, S[1]); return { img: done(im) }.img; };
const cap_oak = () => { const im = new Img(24, 16);
  oak(im, 0, 0, 24, 4, 4, { vert: false, bs: 4, seed: 3 }); block(im, 0, 3, 24, 1, Wd, 2);
  // the bearer's sawn end: square end-grain with rings, held by an iron band and two nails
  block(im, 4, 4, 15, 11, Wd, 3, { hi: 1 });
  for (let j = 5; j < 14; j++) for (let i = 5; i < 18; i++) { const d = Math.max(Math.abs(i - 11.5) / 6.5, Math.abs(j - 9.5) / 4.5); if (Math.floor(d * 4) % 2 === 1 && d < 1) im.px(i, j, Wd[2]); else im.px(i, j, Wd[d > 0.1 ? 4 : 5]); }
  im.px(11, 9, Wd[2]); im.hline(18, 18, 6, Wd[2]);
  block(im, 3, 7, 17, 3, I, 3); rv(im, [[6, 8], [15, 8]]); im.hline(3, 19, 10, I[1]); return done(im); };
const skirt_corner = () => { const im = new Img(26, 52);
  for (let c = 0; c < 5; c++) { const long = c % 2 === 0, w = long ? 17 : 11, y = c * 8;
    block(im, 3, y, w, 8, St, long ? 4 : 3, { hi: 1 }); if (!long) block(im, 14, y, 6, 8, E.hall, 3, { hi: 1 }); }
  for (let c = 0; c < 5; c++) { const y = c * 8; im.px(5 + (c % 2) * 3, y + 3, S[3]); im.px(6 + (c % 2) * 3, y + 4, S[2]); }
  // plinth: a chamfered footing standing proud of the corner
  im.poly([[0, 52], [26, 52], [26, 43], [22, 40], [4, 40], [0, 43]], (x, y) => (y < 42 ? S[5] : x > 20 ? S[4] : x < 4 ? S[2] : S[3]));
  im.hline(0, 25, 49, S[2]); im.hline(2, 24, 45, S[2]); im.vline(14, 43, 49, S[1]); return done(im); };
// the vaulted doorway frame: brick ring of voussoirs and jambs round an opening 44 wide, 72 high (arch springs at 50)
const vault_doorway = () => { const W = 68, Hh = 84, cx = 34, cyy = 34, ro = 34, ri = 22, im = new Img(W, Hh);
  for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cyy; let inside = false, ang = 0, rr = 0;
    if (y < cyy) { rr = Math.hypot(dx, dy); inside = rr <= ro && rr > ri; ang = Math.atan2(-dy, dx); } else inside = Math.abs(dx) <= ro && Math.abs(dx) > ri;
    if (!inside) continue;
    let t;
    if (y < cyy) { const seg = Math.floor(ang / (Math.PI / 15)), within = ang / (Math.PI / 15) - seg, rowMid = Math.floor((rr - ri) / 6), seg2 = rowMid % 2 ? Math.floor((ang + Math.PI / 30) / (Math.PI / 15)) : seg;
      const edgeA = ((rowMid % 2 ? (ang + Math.PI / 30) : ang) / (Math.PI / 15)) % 1, edgeR = ((rr - ri) % 6);
      t = 3 + (hash(seg2, rowMid, 4) > 0.6 ? 1 : hash(seg2, rowMid, 4) < 0.2 ? -1 : 0); if (edgeA < 0.1 || edgeR < 1) t = 1; else if (edgeR < 2) t = t + 1; else if (dx > 0 && edgeA > 0.86) t -= 1;
      if (Math.abs(dx) < 3 && rr > ro - 7) t = Math.abs(dx) < 1.2 ? 1 : t + 1; }
    else { const c = Math.floor((y - cyy) / 5), col = Math.floor((ro - Math.abs(dx)) / 4.5), off = c % 2 ? 2 : 0; const ex = ((ro - Math.abs(dx)) + off) % 6.5, ey = (y - cyy) % 5;
      t = 3 + (hash(c, col, 6 + (dx > 0)) > 0.6 ? 1 : hash(c, col, 6 + (dx > 0)) < 0.2 ? -1 : 0); if (ey < 1 || ex < 1) t = 1; else if (ey < 2) t += 1; else if (dx > 0 && ex > 5) t -= 1; }
    im.px(x, y, idx(H, t)); }
  // keystone proud, a stone sill and a bell cut in it
  for (let j = 0; j < 9; j++) for (let i = -3; i <= 3; i++) im.px(cx + i, 0 + j, idx(S, 4 + (i > 0 ? 1 : i < -1 ? -1 : 0) + (j === 0 ? 1 : 0)));
  bellG(im, cx, 1, S, 3);
  block(im, 0, Hh - 3, 10, 3, S, 3); block(im, W - 10, Hh - 3, 10, 3, S, 3);
  return done(im); };
const timber_lintel = () => { const im = new Img(64, 16);
  beamH(im, 0, 3, 64, 11, Wd, 3, { grain: (i, j) => (hash(Math.floor(i / 7), j, 8) > 0.8 ? -1 : 0) }); for (let i = 3; i < 62; i += 11) { im.px(i, 6 + (i % 3), Wd[2]); im.px(i + 1, 6 + (i % 3), Wd[2]); }
  block(im, 0, 0, 8, 4, Wd, 3); block(im, 56, 0, 8, 4, Wd, 3);
  // a bell carved in the beam's face, pegs at each end, a chamfered underside
  bellG(im, 32, 4, Wd, 1); for (const x of [5, 58]) { im.px(x, 8, Wd[1]); im.px(x + 1, 8, Wd[5]); im.px(x, 9, Wd[1]); }
  im.hline(0, 63, 13, Wd[1]); im.hline(2, 61, 12, Wd[2]); return done(im); };
const arch_springer = () => { const im = new Img(30, 32), cx = 28, cyy = 30, ro = 26, ri = 16;
  for (let y = 0; y < 30; y++) for (let x = 0; x < 30; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cyy, rr = Math.hypot(dx, dy), ang = Math.atan2(-dy, -dx); if (rr > ro || rr <= ri || ang < 0 || ang > 1.18) continue;
    const seg = Math.floor(ang / 0.2), ea = (ang % 0.2) / 0.2, er = (rr - ri) % 5; let t = 3 + (hash(seg, Math.floor((rr - ri) / 5), 2) > 0.5 ? 1 : 0); if (ea < 0.09 || er < 1) t = 1; else if (er < 2) t++; im.px(x, y, idx(H, t)); }
  // the corbelled impost under it: three stepped stones jutting from the wall face
  block(im, 0, 22, 14, 3, S, 4); block(im, 0, 25, 11, 3, S, 3); block(im, 0, 28, 8, 4, S, 3); im.vline(0, 22, 31, S[2]); return done(im); };
const door_straps = () => { const im = new Img(42, 46);
  oak(im, 4, 0, 38, 46, 3, { bs: 8, seed: 5 });
  // two strap hinges: a tapering strap, an eye round the pintle at the hanging edge, rivets; and a ring latch with a keep
  for (const y of [7, 31]) { for (let i = 0; i < 38; i++) { const th = i < 24 ? 4 : i < 32 ? 3 : 2; for (let j = 0; j < th; j++) im.px(4 + i, y + j + (4 - th >> 1), idx(I, 3 + (j === 0 ? 1 : j === th - 1 ? -1 : 0))); }
    block(im, 0, y - 1, 6, 6, I, 3); im.px(2, y + 1, I[0]); im.px(3, y + 1, I[1]); rv(im, [[10, y + 1], [17, y + 1], [24, y + 1], [31, y + 1]]); }
  block(im, 24, 19, 14, 3, I, 3); block(im, 20, 18, 5, 5, I, 4); ringF(im, 30, 25.5, 4, I, 3, 2); rv(im, [[35, 20]]); block(im, 38, 16, 4, 12, I, 3);
  return done(im); };
const hatch_frame = () => { const im = new Img(40, 38);
  block(im, 0, 0, 40, 34, Wd, 3, { hi: 1 }); for (let i = 0; i < 40; i++) { im.px(i, 0, Wd[5]); }
  oak(im, 4, 4, 32, 26, 3, { bs: 8, seed: 9 }); block(im, 0, 0, 40, 4, Wd, 4); block(im, 0, 0, 4, 34, Wd, 3); block(im, 36, 0, 4, 34, Wd, 4, { hi: 1 });
  block(im, 4, 14, 32, 2, I, 3); rv(im, [[9, 14], [18, 14], [28, 14], [33, 14]]); ringF(im, 20, 22, 4, I, 3, 2); block(im, 17, 17, 6, 3, I, 3);
  block(im, 0, 30, 40, 4, Wd, 2); block(im, 0, 34, 40, 4, S, 4); for (let x = 3; x < 38; x += 9) im.px(x, 36, S[3]); im.vline(20, 34, 37, S[2]);
  return done(im); };
const newel = () => { const im = new Img(34, 60);
  sh(im); function sh(img) { const s = new Shape(34, 60); s.rect(3, 12, 9, 40, 1); s.rect(1, 52, 13, 8, 2); s.rect(2, 8, 11, 4, 3); s.ell(7.5, 4.2, 4.5, 4.5, 4);
    render(img, s, { 1: cy(Wd, 3), 2: bx(Wd, 3), 3: bx(Wd, 4), 4: ba(Wd, 4) }); }
  for (let y = 15; y < 50; y += 8) { im.hline(3, 11, y, Wd[1]); } im.hline(3, 11, 51, Wd[1]);
  // a handrail stub leaving the post and two balusters down to the string
  rod(im, 12, 30, 33, 38, Wd, 3, 3); for (const x of [19, 27]) { const top = 30 + Math.round((x - 12) * 8 / 21) + 1; for (let y = top + 2; y < 54; y++) for (let i = 0; i < 2; i++) im.px(x + i, y, Wd[i ? 4 : 2]); im.px(x, top + 12, Wd[5]); }
  block(im, 14, 52, 20, 4, Wd, 2); return done(im); };
const drain_outlet = () => { const im = new Img(34, 24);
  block(im, 0, 0, 34, 6, S, 4); block(im, 0, 6, 6, 18, S, 3); block(im, 28, 6, 6, 18, S, 3);
  for (let y = 6; y < 24; y++) for (let x = 6; x < 28; x++) im.px(x, y, y < 8 ? Dp[1] : Dp[0]);
  for (let x = 9; x < 27; x += 4) { im.vline(x, 6, 23, I[2]); im.vline(x + 1, 6, 23, I[4]); } block(im, 6, 12, 22, 2, I, 3); block(im, 6, 20, 22, 2, I, 3);
  for (let x = 7; x < 27; x++) if (x % 5 < 3) im.px(x, 23, Wa[2]); im.hline(10, 24, 22, Wa[1]); im.px(14, 22, Wa[3]); im.px(20, 22, Wa[3]);
  for (let y = 6; y < 12; y++) { im.px(1, y, S[2]); im.px(32, y, S[2]); } im.vline(30, 6, 23, S[2]); return done(im); };
const cask_chocks = () => { const im = new Img(44, 14);
  block(im, 0, 8, 44, 6, Wd, 3); for (let x = 6; x < 40; x += 10) im.vline(x, 9, 13, Wd[1]); rv(im, [[3, 10], [39, 10]]);
  // two wedges (chocks) that cradle a cask: a ramp face toward the cask, nailed to the sleeper
  for (const [x, f] of [[5, 1], [31, -1]]) { const p = []; for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) { const col = f > 0 ? i : 7 - i; if (j < col) continue; const t = j === 0 || (j === col) ? 5 : 3 - (f < 0 ? 0 : 0); im.px(x + i, j, 0); }
    for (let i = 0; i < 8; i++) { const col = f > 0 ? i : 7 - i; for (let j = 7 - col; j < 8; j++) { const rimTop = j === 7 - col; im.px(x + i, j, idx(Wd, rimTop ? 5 : (f > 0 ? (i === 7 ? 4 : 3) : (i === 0 ? 2 : 3)))); } } }
  return done(im); };
const jamb_dressing = () => { const im = new Img(20, 76);
  for (let c = 0; c < 9; c++) { const y = c * 8 + 4, w = c % 2 ? 20 : 14; block(im, 0, y - 4 + (c === 0 ? 4 : 0), w, c === 0 ? 4 : 8, S, c % 2 ? 3 : 4, { hi: 1 }); }
  // a chamfered inner arris with a stop at the foot, and a mason's mark
  for (let y = 0; y < 76; y++) { im.px(0, y, S[5]); }
  block(im, 0, 68, 20, 8, S, 3); im.poly([[0, 62], [20, 62], [20, 68], [0, 68]], (x, y) => (y === 62 ? S[5] : S[3]));
  im.line(6, 22, 9, 28, S[1]); im.line(9, 28, 12, 22, S[1]); im.px(9, 29, S[1]); return done(im); };

export const ITEMS = [
  { k: 'cap_stone', title: 'Stone ledge end cap, corbelled', at: 'floor', layer: 'back', paint: cap_stone },
  { k: 'cap_oak', title: 'Oak ledge end: banded bearer end-grain', at: 'floor', layer: 'back', paint: cap_oak },
  { k: 'skirt_corner', title: 'Quoined corner on a chamfered plinth', at: 'floor', layer: 'back', paint: skirt_corner },
  { k: 'vault_doorway', title: 'Brick vaulted doorway frame', at: 'floor', layer: 'back', paint: vault_doorway },
  { k: 'timber_lintel', title: 'Oak door lintel with a carved bell', at: 'wall', layer: 'back', paint: timber_lintel },
  { k: 'arch_springer', title: 'Brick arch springer on a stepped impost', at: 'wall', layer: 'back', paint: arch_springer },
  { k: 'door_straps', title: 'Iron strap hinges and ring latch on planks', at: 'wall', layer: 'back', paint: door_straps },
  { k: 'hatch_frame', title: 'Cellar chute hatch in an oak frame', at: 'wall', layer: 'back', paint: hatch_frame },
  { k: 'newel', title: 'Stair newel with rail stub', at: 'floor', layer: 'back', paint: newel },
  { k: 'drain_outlet', title: 'Barred drain mouth at the wall foot', at: 'floor', layer: 'back', paint: drain_outlet },
  { k: 'cask_chocks', title: 'Cask chocks on a sleeper', at: 'floor', layer: 'back', paint: cask_chocks },
  { k: 'jamb_dressing', title: 'Dressed stone jamb with a mason mark', at: 'floor', layer: 'back', paint: jamb_dressing },
];
