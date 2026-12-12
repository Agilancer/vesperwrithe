// The Clockwork Tower's props: the works of the castle's great clock and the shop that keeps them going. The
// tileset's bell bronze, black iron, gilt and dial-face wax (tools/art/tiles.mjs TH.clock); light from the upper right.
import { Img } from '../px.mjs';
import { ENV as E } from '../palette.mjs';
import { decoPack } from './_kit.mjs';
import { prop, Shape, render, ol, stamp, idx, chainV, chainS, crate, box, rivet, lumps } from './_craft.mjs';

const Bz = E.bronze, I = E.iron, G = E.gold, WX = E.wax, Wd = E.wood, OL = Bz[0];
// a toothed wheel into a part map: rim, spokes (part p), hub (p + 1)
function gear(sh, cx, cy, r, teeth, p, o = {}) { const tw = o.th ?? 3, rr = r - tw, sp = o.spokes ?? 4;
  for (let y = Math.floor(cy - r - 1); y <= cy + r + 1; y++) for (let x = Math.floor(cx - r - 1); x <= cx + r + 1; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx), f = ((a / (Math.PI * 2)) * teeth + 100 + (o.rot || 0)) % 1;
    const tooth = d <= r && d > rr - 0.5 && f < 0.5, rim = d <= rr && d > rr - (o.rim ?? 3), hub = d < (o.hub ?? Math.max(2, r * 0.22)), spoke = d <= rr && Array.from({ length: sp }, (_, k) => k).some((k) => { const sa = (k / sp) * Math.PI * 2 + (o.srot || 0.3); return Math.abs(dx * Math.sin(sa) - dy * Math.cos(sa)) < (o.sw ?? 1.6) && dx * Math.cos(sa) + dy * Math.sin(sa) > 0; });
    if (hub) sh.set(x, y, p + 1); else if (tooth || rim || spoke || (o.solid && d <= rr)) sh.set(x, y, p); } }
const gearParts = (b = 3, R = Bz) => ({ 1: { R, b, mode: 'box', hi: 1 }, 2: { R: I, b: 3, mode: 'ball' } });

// a great wheel leant on the wall, a chock under it
function bigGear() { const w = 46, h = 46, img = new Img(w, h), sh = new Shape(w, h); gear(sh, 23, 22, 21, 22, 1, { spokes: 6, th: 4, rim: 3, sw: 1.8 }); render(img, sh, gearParts(2));
  box(img, 32, 40, 10, 6, Wd, 2); return ol(img, OL); }
// spare wheels laid flat one on another, seen edge on
function gearStack() { const w = 34, h = 20, img = new Img(w, h);
  for (const [cx, y, r, R] of [[17, 15, 15, Bz], [16, 11, 11, Bz], [18, 7, 8, I], [17, 3, 5, Bz]]) { for (let x = Math.round(cx - r); x < cx + r; x++) { const u = (x - cx + r) / (2 * r), t = u > 0.7 ? 4 : u > 0.3 ? 3 : 2; img.px(x, y, idx(R, t + 1)); img.px(x, y + 1, idx(R, t - 1)); img.px(x, y + 2, (x % 2) ? idx(R, t - 1) : idx(R, t - 2)); img.px(x, y + 3, idx(R, 1)); } }
  return ol(img, OL); }
// counterweights: two drums and a block, each with its ring
function weights() { const w = 34, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 12, 12, 18, 1); sh.rect(15, 16, 16, 14, 2); sh.rect(18, 4, 10, 12, 1);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'box' } });
  for (const [x, y] of [[8, 12], [23, 4], [23, 16]]) { const r = new Shape(w, h); r.ring(x, y - 2, 1.5, 3, 1, -Math.PI, 0.1); render(img, r, { 1: { R: Bz, b: 4, mode: 'flat' } }); }
  for (const [y, x0, x1] of [[16, 2, 14], [24, 2, 14], [8, 18, 28]]) for (let x = x0; x < x1; x++) img.px(x, y, Bz[x > x1 - 4 ? 4 : 3]);
  stamp(img, ['aa.aa', 'a.a.a'], { a: Bz[4] }, 20, 21); return ol(img, OL); }
// a mainspring on its edge in a cradle
function spring() { const w = 34, h = 34, img = new Img(w, h), sh = new Shape(w, h);
  for (let k = 0; k < 900; k++) { const t = k / 900, a = t * Math.PI * 2 * 5, r = 3 + t * 11.5; sh.set(17 + Math.cos(a) * r, 15 + Math.sin(a) * r, 1); sh.set(17.5 + Math.cos(a) * r, 15 + Math.sin(a) * r, 1); }
  sh.rect(4, 29, 26, 5, 2); sh.poly([[6, 29], [10, 24], [12, 29]], 2); sh.poly([[22, 29], [24, 24], [28, 29]], 2);
  render(img, sh, { 1: { R: I, b: 3, mode: 'flat', tone: (x, y) => (x > 19 && y < 15 ? 1 : x < 14 && y > 16 ? -1 : 0) }, 2: { R: Wd, b: 2, mode: 'box' } }); img.px(17, 15, Bz[4]);
  return ol(img, OL); }
// oil cans: a tall one with its spout, a squat one
function oil() { const w = 26, h = 24, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(3, 9, 9, 15, 1); sh.poly([[4, 9], [11, 9], [8, 4], [7, 4]], 1); sh.line(10, 10, 16, 1, 2, 1); sh.rect(15, 14, 10, 10, 3); sh.rect(18, 11, 4, 3, 2); sh.ring(20, 12, 3, 4, 2, -Math.PI, 0);
  render(img, sh, { 1: { R: Bz, b: 3, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box', hi: 1 }, 3: { R: I, b: 2, mode: 'cyl' } });
  for (let x = 3; x < 12; x++) img.px(x, 18, Bz[1]); for (let x = 15; x < 25; x++) img.px(x, 19, G[x > 21 ? 3 : 2]);
  stamp(img, ['b', 'a'], { a: E.earth[1], b: E.earth[3] }, 16, 2);
  return ol(img, OL); }
// the clockmaker's bench: a movement in pieces, a vise, a lamp
function bench() { const w = 50, h = 40, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(1, 22, 48, 4, 1); sh.rect(3, 26, 3, 14, 2); sh.rect(43, 26, 3, 14, 2); sh.rect(3, 34, 43, 2, 2);
  render(img, sh, { 1: { R: Wd, b: 3, mode: 'box' }, 2: { R: Wd, b: 2, mode: 'box' } });
  const v = new Shape(w, h); v.rect(38, 14, 8, 8, 1); v.rect(36, 12, 4, 4, 1); v.line(46, 17, 49, 17, 2, 1); render(img, v, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: I, b: 4, mode: 'flat' } });
  const g = new Shape(w, h); gear(g, 12, 15, 7, 10, 1, { spokes: 3, th: 2, rim: 2, sw: 1 }); gear(g, 24, 18, 4, 7, 1, { solid: true }); render(img, g, gearParts(3));
  box(img, 28, 17, 7, 5, Bz, 3); for (const [x, y] of [[31, 21], [33, 21], [6, 21]]) img.px(x, y, G[4]);
  stamp(img, ['.cc.', 'cCCc', 'cCCc', 'bbbb'], { c: G[2], C: G[3], b: I[2] }, 18, 9);
  return ol(img, OL); }
// a great hourglass in a bronze frame, its sand half run
function hourglass() { const w = 22, h = 44, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(1, 0, 20, 4, 1); sh.rect(1, 40, 20, 4, 1); for (const x of [2, 18]) sh.rect(x, 4, 2, 36, 2);
  render(img, sh, { 1: { R: Bz, b: 3, mode: 'box' }, 2: { R: Bz, b: 3, mode: 'cyl' } });
  for (let y = 4; y < 40; y++) { const v = Math.abs(y - 21.5) / 18, hw = Math.max(1, Math.round(1 + v * v * 6.5)); for (let x = 11 - hw; x < 11 + hw; x++) { const sand = (y > 30 && y > 40 - (6 - Math.abs(x - 10.5) * 0.7)) || (y < 21 && y > 12 && true) || (y >= 21 && y <= 30 && x === 10); img.px(x, y, sand ? G[y < 21 ? 2 : (x > 11 ? 3 : 2)] : E.glass[x === 11 + hw - 1 ? 3 : 1]); } }
  return ol(img, OL); }
// the jack: a bronze man-at-arms who strikes the hours, his hammer at his shoulder
function jack() { const w = 26, h = 56, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(5, 50, 16, 6, 5); sh.rect(9, 32, 3, 18, 1); sh.rect(14, 32, 3, 18, 1); sh.poly([[7, 16], [19, 16], [20, 34], [6, 34]], 2); sh.ell(13, 10, 4.5, 5, 3); sh.poly([[8, 8], [18, 8], [16, 4], [10, 4]], 4);
  sh.line(18, 18, 21, 27, 1, 3); sh.line(8, 18, 7, 27, 1, 3); sh.line(20, 27, 21, 6, 6, 2); sh.rect(18, 3, 7, 4, 4);
  render(img, sh, { 1: { R: Bz, b: 2, mode: 'cyl' }, 2: { R: Bz, b: 3, mode: 'cyl' }, 3: { R: Bz, b: 3, mode: 'ball' }, 4: { R: Bz, b: 4, mode: 'box' }, 5: { R: I, b: 2, mode: 'box' }, 6: { R: Wd, b: 3, mode: 'cyl' } });
  for (let x = 7; x < 20; x++) img.px(x, 33, G[3]); img.px(14, 10, Bz[0]); img.px(11, 10, Bz[0]); img.px(13, 22, G[4]);
  return ol(img, OL); }
// a crate of wheels, more than it holds
function cogCrate() { const w = 34, h = 32, img = new Img(w, h); const sh = new Shape(w, h); gear(sh, 10, 9, 7, 10, 1, { solid: true, hub: 1.5 }); gear(sh, 23, 7, 6, 9, 1, { spokes: 3, th: 2, rim: 2 }); render(img, sh, gearParts(3));
  crate(img, 2, 12, 30, 20, Wd, 3); const f = new Shape(w, h); gear(f, 31, 27, 4, 7, 1, { solid: true, hub: 1 }); render(img, f, gearParts(3)); return ol(img, OL); }
// the winding drum, its crank and the chain wound on it
function winder() { const w = 40, h = 34, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(2, 8, 4, 26, 1); sh.rect(30, 8, 4, 26, 1); sh.rect(0, 30, 36, 4, 1); sh.rect(6, 10, 24, 12, 2);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: I, b: 2, mode: 'cylH' } });
  for (let x = 7; x < 29; x += 2) { img.px(x, 11, I[4]); img.px(x, 13, I[3]); img.px(x + 1, 12, I[2]); img.px(x, 15, I[3]); img.px(x + 1, 16, I[2]); }
  const c = new Shape(w, h); c.ell(32, 16, 3, 3, 1); c.line(33, 16, 37, 4, 2, 2); c.rect(35, 1, 4, 4, 3); render(img, c, { 1: { R: Bz, b: 3, mode: 'ball' }, 2: { R: I, b: 3, mode: 'flat' }, 3: { R: Wd, b: 3, mode: 'box' } });
  chainS(img, 18, 22, 18, 30, I, 0); return ol(img, OL); }
// a dial taken down for mending, leant on the wall
function dial() { const w = 40, h = 40, img = new Img(w, h), sh = new Shape(w, h); sh.ell(20, 20, 19, 19, 1); render(img, sh, { 1: { R: Bz, b: 3, mode: 'ball' } });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = Math.hypot(x + 0.5 - 20, y + 0.5 - 20); if (d < 15.5) { const a = Math.atan2(y + 0.5 - 20, x + 0.5 - 20), tick = d > 12 && ((a / (Math.PI * 2)) * 12 + 120) % 1 < 0.16; img.px(x, y, tick ? I[1] : WX[d < 11 && x > 22 && y < 18 ? 2 : 1]); } }
  for (let k = 0; k < 10; k++) img.px(20, 20 - k, I[0]); for (let k = 0; k < 7; k++) img.px(20 - k, 20 + Math.round(k * 0.5), I[0]); img.px(20, 20, G[3]);
  return ol(img, OL); }
// a wall clock in a bronze case
function wallClock() { const w = 20, h = 34, img = new Img(w, h), sh = new Shape(w, h); sh.rect(2, 4, 16, 28, 1); sh.poly([[1, 4], [10, 0], [19, 4]], 2); sh.rect(5, 20, 10, 10, 3);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'box' }, 2: { R: Bz, b: 3, mode: 'box' }, 3: { R: E.glass, b: 0, mode: 'flat' } });
  for (let y = 5; y < 19; y++) for (let x = 3; x < 17; x++) { const d = Math.hypot(x + 0.5 - 10, y + 0.5 - 12); if (d < 6.5) img.px(x, y, d > 5.5 ? Bz[4] : WX[x > 10 && y < 12 ? 1 : 0]); }
  img.px(10, 9, I[0]); img.px(10, 10, I[0]); img.px(10, 11, I[0]); img.px(11, 12, I[0]); img.px(12, 13, I[0]);
  for (let y = 21; y < 27; y++) img.px(10, y, G[2]); stamp(img, ['.a.', 'aba', '.a.'], { a: G[2], b: G[4] }, 9, 26);
  return ol(img, OL); }
// spanners and files on a board
function toolBoard() { const w = 36, h = 26, img = new Img(w, h); box(img, 0, 0, 36, 26, Wd, 1, { hi: 1 });
  const sh = new Shape(w, h); for (const [x, l] of [[5, 18], [11, 14], [17, 20]]) { sh.rect(x, 4, 2, l, 1); sh.ring(x + 1, 4, 1.5, 3.5, 1, -Math.PI * 1.1, 0.1); }
  for (const [x, l] of [[24, 18], [28, 14], [32, 16]]) { sh.rect(x, 4, 2, l, 2); sh.rect(x, 4 + l, 2, 3, 3); }
  render(img, sh, { 1: { R: I, b: 3, mode: 'cyl' }, 2: { R: I, b: 2, mode: 'flat', tone: (x, y) => (y % 2 ? 1 : 0) }, 3: { R: Wd, b: 4, mode: 'flat' } });
  return ol(img, OL); }
// a panel of three levers
function levers() { const w = 24, h = 32, img = new Img(w, h); box(img, 0, 12, 24, 20, Bz, 2); for (const [x, y] of [[1, 13], [21, 13], [1, 29], [21, 29]]) rivet(img, x, y, Bz, 4);
  const sh = new Shape(w, h); sh.line(6, 24, 4, 4, 1, 2); sh.line(12, 24, 12, 2, 1, 2); sh.line(18, 24, 21, 8, 1, 2); for (const [x, y] of [[4, 3], [12, 1], [21, 7]]) sh.ell(x, y, 2, 2, 2);
  for (const x of [6, 12, 18]) sh.rect(x - 2, 22, 5, 4, 3);
  render(img, sh, { 1: { R: I, b: 3, mode: 'cyl' }, 2: { R: E.carpet, b: 2, mode: 'ball' }, 3: { R: I, b: 2, mode: 'box' } }); return ol(img, OL); }
// two wheels meshing on a plate
function gearTrain() { const w = 40, h = 30, img = new Img(w, h); box(img, 0, 2, 40, 26, I, 1, { hi: 1 }); for (const [x, y] of [[2, 4], [36, 4], [2, 24], [36, 24]]) rivet(img, x, y, I, 3);
  const sh = new Shape(w, h); gear(sh, 14, 15, 11, 14, 1, { spokes: 4, th: 3, rim: 2, sw: 1.3 }); gear(sh, 30, 13, 7, 9, 1, { spokes: 3, th: 3, rim: 2, sw: 1.2, rot: 0.25 }); render(img, sh, gearParts(3)); return ol(img, OL); }
// the moon's dial: night blue, a gilt moon, stars, in a bronze ring
function moonDial() { const w = 28, h = 28, img = new Img(w, h), sh = new Shape(w, h); sh.ell(14, 14, 13, 13, 1); render(img, sh, { 1: { R: Bz, b: 3, mode: 'ball' } });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = Math.hypot(x + 0.5 - 14, y + 0.5 - 14); if (d < 10.5) img.px(x, y, E.sky[d > 9 ? 2 : 4]); }
  const m = new Shape(w, h); m.ell(17, 11, 4, 4, 1); render(img, m, { 1: { R: G, b: 3, mode: 'ball' } }); for (let y = 8; y < 15; y++) for (let x = 13; x < 18; x++) if (Math.hypot(x + 0.5 - 15, y + 0.5 - 10) < 3.5 && img.get(x, y) !== E.sky[4]) img.px(x, y, E.sky[4]);
  for (const [x, y] of [[8, 9], [10, 17], [16, 19], [20, 16]]) { img.px(x, y, G[4]); img.px(x + 1, y, G[2]); }
  for (let x = 4; x < 25; x++) if (Math.hypot(x + 0.5 - 14, 20.5 - 14) < 10.5) img.px(x, 20, Bz[2]); return ol(img, OL); }
// a drawing of an escapement pinned to the wall
function drawing() { const w = 24, h = 28, img = new Img(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) img.px(x, y, WX[(x === w - 1 || y === 0) ? 1 : 0]);
  const sh = new Shape(w, h); gear(sh, 9, 15, 7, 12, 1, { th: 2, rim: 1, spokes: 4, sw: 0.6, hub: 1.2 }); sh.line(5, 5, 19, 5, 1, 1); sh.line(12, 5, 6, 9, 1, 1); sh.line(12, 5, 18, 9, 1, 1); sh.rect(12, 2, 1, 3, 1);
  render(img, sh, { 1: { R: Bz, b: 1, mode: 'flat' }, 2: { R: Bz, b: 1, mode: 'flat' } }); for (let y = 22; y < 26; y++) img.px(19, y, Bz[1]); img.px(19, 21, Bz[1]);
  for (const [x, y] of [[1, 1], [22, 1]]) { img.px(x, y, E.carpet[3]); } img.px(22, 26, Bz[2]); img.px(21, 27, Bz[2]); return ol(img, OL); }
// a pendulum, high, its rod a tower long
function pendulum() { const w = 24, h = 160, img = new Img(w, h), sh = new Shape(w, h); sh.rect(7, 0, 10, 5, 1); sh.rect(11, 5, 2, 130, 2); sh.ell(12, 144, 10, 10, 3);
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: Bz, b: 3, mode: 'cyl' }, 3: { R: G, b: 2, mode: 'ball' } }); bellRing(img, 12, 144); return ol(img, OL); }
const bellRing = (img, cx, cy) => { for (let a = 0; a < 40; a++) { const t = (a / 40) * Math.PI * 2, x = Math.round(cx + Math.cos(t) * 6), y = Math.round(cy + Math.sin(t) * 6); if (img.get(x, y) >>> 24) img.px(x, y, G[Math.cos(t - 0.9) > 0 ? 3 : 1]); } };
// two weights on their chains, at different heights
function weightsHung() { const w = 26, h = 120, img = new Img(w, h); chainV(img, 7, 0, 74, I); chainV(img, 19, 0, 40, I);
  const sh = new Shape(w, h); sh.rect(2, 76, 10, 26, 1); sh.rect(15, 42, 9, 22, 1); sh.rect(5, 73, 4, 3, 2); sh.rect(17, 39, 5, 3, 2);
  render(img, sh, { 1: { R: I, b: 2, mode: 'cyl' }, 2: { R: I, b: 3, mode: 'box' } }); for (const [y, x0, x1] of [[80, 2, 12], [97, 2, 12], [46, 15, 24], [59, 15, 24]]) for (let x = x0; x < x1; x++) img.px(x, y, Bz[x > x1 - 4 ? 4 : 3]); return ol(img, OL); }
// a sprocket on a hanger from the vault, its chain hanging in a loop
function sprocket() { const w = 30, h = 100, img = new Img(w, h), sh = new Shape(w, h); sh.rect(13, 0, 4, 10, 1); gear(sh, 15, 18, 10, 12, 2, { spokes: 5, th: 2, rim: 2, sw: 1.2 });
  render(img, sh, { 1: { R: I, b: 2, mode: 'box' }, 2: { R: Bz, b: 3, mode: 'box', hi: 1 }, 3: { R: I, b: 3, mode: 'ball' } });
  chainV(img, 5, 18, 80, I); chainV(img, 25, 18, 92, I); chainS(img, 5, 80, 12, 86, I, 0); return ol(img, OL); }
// little bells of the chime on a bar, their hammers over them
function chime() { const w = 40, h = 46, img = new Img(w, h); chainV(img, 4, 0, 20, I); chainV(img, 36, 0, 20, I);
  const sh = new Shape(w, h); sh.rect(1, 20, 38, 3, 1); render(img, sh, { 1: { R: I, b: 3, mode: 'box' } });
  for (const [x, s] of [[8, 6], [20, 8], [32, 6]]) { const b = new Shape(w, h); for (let y = 0; y < s * 2; y++) { const r = 1.5 + (y / (s * 2)) * s * 0.75 + (y > s * 1.6 ? 1.5 : 0); b.rect(Math.round(x - r), 24 + y, Math.round(r * 2), 1, 1); } render(img, b, { 1: { R: Bz, b: 3, mode: 'cyl' } }); img.px(x, 23, I[3]); img.px(x - 1, 24 + s * 2, Bz[1]); img.px(x, 24 + s * 2, Bz[2]); }
  return ol(img, OL); }
const cogsFront = () => { const img = new Img(32, 8), sh = new Shape(32, 8); gear(sh, 5, 5, 4, 7, 1, { solid: true, hub: 1 }); gear(sh, 24, 5, 3, 6, 1, { solid: true, hub: 0.8 }); render(img, sh, gearParts(3));
  for (const [x, y] of [[12, 6], [16, 5], [29, 6]]) { img.px(x, y, I[4]); img.px(x + 1, y, I[2]); } return ol(img, OL); };
const wrenchFront = () => { const img = new Img(30, 7), sh = new Shape(30, 7); sh.rect(4, 3, 16, 2, 1); sh.ring(3, 4, 1.2, 3, 1); sh.ring(21, 4, 1.2, 2.8, 1); render(img, sh, { 1: { R: I, b: 3, mode: 'box', hi: 1 } });
  for (let k = 0; k < 4; k++) { img.px(24 + k, 5 - (k % 2), Bz[4]); img.px(24 + k, 6 - (k % 2), Bz[2]); } return ol(img, OL); };

export const bake = () => decoPack([
  prop('bigGear', 'floor', bigGear, { weight: 2 }),
  prop('gearStack', 'floor', gearStack, { weight: 2 }),
  prop('weights', 'floor', weights, { weight: 2 }),
  prop('spring', 'floor', spring),
  prop('oil', 'floor', oil, { weight: 2 }),
  prop('bench', 'floor', bench),
  prop('hourglass', 'floor', hourglass),
  prop('jack', 'floor', jack, { weight: 0.6 }),
  prop('cogCrate', 'floor', cogCrate),
  prop('winder', 'floor', winder),
  prop('dial', 'floor', dial),
  prop('wallClock', 'wall', wallClock, { weight: 2, lift: [3, 8] }),
  prop('toolBoard', 'wall', toolBoard, { lift: [2, 5] }),
  prop('levers', 'wall', levers, { lift: [2, 4] }),
  prop('gearTrain', 'wall', gearTrain, { weight: 2, lift: [3, 9] }),
  prop('moonDial', 'wall', moonDial, { lift: [5, 10] }),
  prop('drawing', 'wall', drawing, { lift: [2, 6] }),
  prop('pendulum', 'ceil', pendulum, { weight: 2 }),
  prop('weightsHung', 'ceil', weightsHung, { weight: 2 }),
  prop('sprocket', 'ceil', sprocket),
  prop('chime', 'ceil', chime),
  prop('cogsFront', 'floor', cogsFront, { layer: 'front', weight: 2 }),
  prop('wrenchFront', 'floor', wrenchFront, { layer: 'front' }),
], { density: { floor: 20, wall: 10, ceil: 4, front: 2 } });
