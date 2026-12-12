// The Frozen Observatory's props: the instruments of a tower that watched the stars until the cold came in. The
// tileset's night stone, deep blue, rime and ice, moonlight and gilt (tools/art/tiles.mjs TH.observatory); light from the upper right.
import { Img } from '../px.mjs';
import { ENV as E, ZOMBIE as Z } from '../palette.mjs';
import { decoPack } from './_kit.mjs';
import { prop, Shape, render, ol, stamp, idx, chainV, candle, barrel, box, lumps, crate } from './_craft.mjs';

const St = E.stone, D = E.deep, IC = E.ice, MN = E.moon, G = E.gold, S = E.sky, Wd = E.wood, M = E.marble, OL = D[0];
// rime along the top of whatever is under it: short hanging teeth and a pale crust
function rime(img, x0, x1, o = {}) { for (let x = x0; x <= x1; x++) { let y = 0; while (y < img.h && !(img.get(x, y) >>> 24)) y++; if (y >= img.h) continue; img.px(x, y, IC[6]); if ((x * 7) % 5 < 2) img.px(x, y + 1, IC[5]); if (o.drip && (x * 5) % 7 === 0) for (let j = 1; j < 4; j++) if (img.get(x, y + j) >>> 24) img.px(x, y + j, IC[j < 2 ? 5 : 4]); } }
// icicles hanging from a row: [x, length]
function icicles(img, y, list) { for (const [x, l] of list) for (let j = 0; j < l; j++) { const w = j < l * 0.4 ? 2 : 1; img.px(x, y + j, IC[j < 2 ? 5 : j > l - 2 ? 3 : 4]); if (w === 2) img.px(x + 1, y + j, IC[6]); } }

// an armillary sphere of gilt rings on a stand
function armillary() {
  const w = 32, h = 50, img = new Img(w, h), sh = new Shape(w, h), c = [16, 16];
  sh.rect(15, 30, 3, 14, 3); sh.poly([[7, 50], [26, 50], [21, 44], [12, 44]], 3);
  sh.ring(16, 16, 12, 14, 1); for (let a = 0; a < 200; a++) { const t = (a / 200) * Math.PI * 2; sh.set(16 + Math.cos(t) * 13, 16 + Math.sin(t) * 4.5, 2); sh.set(16 + Math.cos(t) * 4.5, 16 + Math.sin(t) * 13, 2); sh.set(16 + Math.cos(t) * 12 * Math.cos(0.5) + Math.sin(t) * 4, 16 + Math.sin(t) * 12 * 0.5 + Math.cos(t) * 6, 2); }
  sh.ell(16, 16, 2.5, 2.5, 4);
  render(img, sh, { 1: { R: G, b: 2, mode: 'box', hi: 1 }, 2: { R: G, b: 2, mode: 'flat', tone: (x, y) => (x > 16 ? 1 : 0) - (y > 20 ? 1 : 0) }, 3: { R: G, b: 1, mode: 'cyl' }, 4: { R: E.glass, b: 3, mode: 'ball' } });
  rime(img, 2, 30);
  return ol(img, OL);
}
// a long glass on its pier, aimed at the east, rimed along its back
function refractor() {
  const w = 48, h = 48, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(14, 26, 8, 18, 1); sh.rect(11, 44, 14, 4, 1); sh.rect(12, 22, 12, 5, 2);
  sh.line(4, 34, 44, 6, 3, 6); sh.line(40, 9, 46, 4, 4, 7); sh.line(2, 36, 7, 32, 4, 3);
  render(img, sh, { 1: { R: St, b: 3, mode: 'box' }, 2: { R: G, b: 1, mode: 'box' }, 3: { R: G, b: 1, mode: 'flat', tone: (x, y) => { const d = (y + x * 0.7) - 37; return d < -2 ? 1 : d > 1 ? -1 : 0; } }, 4: { R: G, b: 1, mode: 'flat', tone: (x, y) => ((y + x * 0.7) < 37 ? 2 : 0) } });
  for (const x of [16, 28]) { const y = Math.round(34 - (x - 4) * 0.7); for (let k = -3; k <= 3; k++) img.px(x + Math.round(k * 0.55), y + k, G[0]); }
  rime(img, 4, 46, { drip: true });
  return ol(img, OL);
}
// an urn split open by the ice that grew inside it
function frostUrn() {
  const w = 24, h = 34, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(4, 28, 16, 6, 2); for (let y = 6; y < 28; y++) { const v = (y - 6) / 22, r = Math.round(4 + Math.sin(v * Math.PI) * 5.5); sh.rect(12 - r, y, r * 2, 1, 1); } sh.rect(6, 4, 12, 3, 1);
  render(img, sh, { 1: { R: M, b: 3, mode: 'cyl' }, 2: { R: M, b: 3, mode: 'box' } });
  for (let y = 4; y < 28; y++) { const x = 12 + Math.round(Math.sin(y * 0.7) * 1.2) + (y > 16 ? 1 : 0); img.px(x, y, D[0]); img.px(x + 1, y, IC[4]); }
  const ic = new Shape(w, h); ic.poly([[9, 6], [11, 0], [13, 4], [15, 1], [17, 6]], 1); ic.poly([[12, 14], [16, 12], [14, 20]], 1); render(img, ic, { 1: { R: IC, b: 4, mode: 'box', hi: 2 } });
  lumps(img, [[19, 32, 3, 1.5], [5, 33, 2, 1]], M, 3);
  return ol(img, OL);
}
// a gilt quadrant on its stand, its plumb line frozen stiff
function quadrant() {
  const w = 34, h = 44, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(15, 26, 3, 14, 2); sh.poly([[7, 44], [26, 44], [21, 40], [12, 40]], 2);
  sh.ring(6, 26, 21, 24, 1, -Math.PI / 2, 0); sh.line(6, 2, 6, 26, 1, 2); sh.line(6, 26, 30, 26, 1, 2); sh.line(6, 26, 23, 9, 1, 1);
  render(img, sh, { 1: { R: G, b: 2, mode: 'box', hi: 1 }, 2: { R: Wd, b: 2, mode: 'cyl' } });
  for (let a = 0; a < 9; a++) { const t = -Math.PI / 2 + (a / 8) * (Math.PI / 2), x = Math.round(6 + Math.cos(t) * 20), y = Math.round(26 + Math.sin(t) * 20); img.px(x, y, G[0]); }
  for (let y = 4; y < 20; y++) img.px(10, y, IC[5]); stamp(img, ['.a.', 'aba', '.a.'], { a: IC[4], b: IC[6] }, 9, 20);
  rime(img, 4, 30); return ol(img, OL);
}
// the astronomer's chair, high-backed, frost on its seat
function chair() {
  const w = 26, h = 46, img = new Img(w, h), sh = new Shape(w, h);
  sh.rect(3, 2, 4, 44, 1); sh.rect(5, 26, 18, 4, 2); sh.rect(20, 30, 3, 16, 1); sh.rect(7, 30, 2, 16, 1); sh.rect(6, 6, 2, 20, 3);
  sh.poly([[2, 2], [5, 0], [8, 2]], 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl' }, 2: { R: Wd, b: 3, mode: 'box' }, 3: { R: E.carpet, b: 1, mode: 'cylH' } });
  const fur = new Shape(w, h); fur.poly([[8, 22], [20, 24], [22, 27], [9, 28]], 1); render(img, fur, { 1: { R: S, b: 5, mode: 'box', hi: 1, tone: (x) => (x % 3 === 0 ? -1 : 0) } });
  rime(img, 2, 24, { drip: true }); icicles(img, 30, [[10, 4], [15, 6], [21, 3]]);
  return ol(img, OL);
}
// books frozen to one another, a candle stub iced into their top
function books() {
  const w = 26, h = 22, img = new Img(w, h);
  for (const [x, y, ww, R, b] of [[1, 16, 22, E.carpet, 2], [3, 12, 19, E.sky, 4], [0, 8, 20, E.earth, 4], [4, 4, 16, E.grass, 3]]) box(img, x, y, ww, 4, R, b, { hi: 1 });
  for (const [x, y] of [[1, 17], [3, 13], [0, 9], [4, 5]]) for (let j = 0; j < 2; j++) img.px(x + (x > 2 ? 0 : 1), y + 1 + j, E.wax[0]);
  candle(img, 13, 4, 4, E.wax); rime(img, 0, 25, { drip: true }); icicles(img, 20, [[22, 2]]);
  return ol(img, OL);
}
// a lectern, a brass sextant left on it
function lectern() {
  const w = 24, h = 44, img = new Img(w, h), sh = new Shape(w, h);
  sh.poly([[2, 16], [20, 10], [21, 14], [3, 20]], 2); sh.rect(10, 18, 4, 22, 1); sh.poly([[4, 44], [20, 44], [16, 40], [8, 40]], 1);
  render(img, sh, { 1: { R: Wd, b: 2, mode: 'cyl' }, 2: { R: Wd, b: 3, mode: 'box' } });
  const sx = new Shape(w, h); sx.ring(12, 13, 6, 7.5, 1, -Math.PI, -Math.PI * 0.1); sx.line(12, 6, 12, 13, 1, 1); sx.line(12, 6, 16, 12, 1, 1); render(img, sx, { 1: { R: G, b: 3, mode: 'flat' } });
  rime(img, 1, 22); return ol(img, OL);
}
// a warming brazier, still kept alight
function brazier() {
  const w = 24, h = 30, img = new Img(w, h), sh = new Shape(w, h);
  sh.poly([[2, 10], [22, 10], [18, 17], [6, 17]], 1); for (const [a, b] of [[6, 17], [18, 17]]) sh.line(a, b, a + (a < 12 ? -4 : 4), 29, 2, 2); sh.line(12, 17, 12, 29, 2, 2);
  render(img, sh, { 1: { R: E.iron, b: 2, mode: 'box' }, 2: { R: E.iron, b: 2, mode: 'flat' } });
  lumps(img, [[7, 10, 3, 2], [12, 9, 3, 2], [17, 10, 3, 2]], E.iron, 0); for (const [x, y] of [[8, 9], [13, 8], [16, 9]]) img.px(x, y, E.flame[2]);
  for (let x = 3; x < 21; x++) img.px(x, 11, E.flame[x % 4 ? 1 : 2]);
  return { img: ol(img, OL), flame: [[8, 9], [12, 8], [16, 9]] };
}
// a case of lenses left open
function lenses() {
  const w = 32, h = 22, img = new Img(w, h); box(img, 1, 10, 30, 12, Wd, 2); box(img, 2, 0, 28, 3, Wd, 2); for (let y = 3; y < 10; y++) { img.px(2, y, Wd[1]); img.px(29, y, Wd[2]); }
  for (let x = 3; x < 29; x++) img.px(x, 10, E.carpet[1]);
  for (const [x, r] of [[7, 3], [14, 2.5], [21, 3.5], [27, 2]]) { const s = new Shape(w, h); s.ell(x, 9, r, r * 0.6, 1); render(img, s, { 1: { R: E.glass, b: 3, mode: 'ball' } }); }
  rime(img, 1, 31); return ol(img, OL);
}
// a water butt frozen solid, its ice domed out of the top and its hoop burst
function butt() { const w = 22, h = 32, img = new Img(w, h); barrel(img, 11, 32, 18, 22, Wd, E.iron, { hoops: [14, 28] }); const s = new Shape(w, h); s.ell(11, 10, 8, 5, 1); render(img, s, { 1: { R: IC, b: 4, mode: 'ball' } });
  for (let y = 10; y < 30; y++) { const x = 8 + Math.round(Math.sin(y * 0.5)); img.px(x, y, D[0]); img.px(x + 1, y, IC[3]); } return ol(img, OL); }
// a star chart pinned up, frost in its corners
function starChart() {
  const w = 32, h = 26, img = new Img(w, h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) img.px(x, y, (x === w - 1 || y === 0) ? S[5] : S[3]);
  for (const fig of [[[4, 6], [9, 4], [14, 8], [12, 14]], [[18, 16], [23, 12], [28, 15], [26, 21], [20, 22]], [[5, 19], [9, 21]]]) { for (let i = 1; i < fig.length; i++) { const [a, b] = fig[i - 1], [c, d] = fig[i], n = 12; for (let k = 0; k <= n; k++) img.px(Math.round(a + (c - a) * k / n), Math.round(b + (d - b) * k / n), S[5]); } for (const [x, y] of fig) { img.px(x, y, MN[2]); img.px(x + 1, y, MN[1]); } }
  for (let x = 0; x < w; x++) img.px(x, h - 1, S[1]); for (const [x, y] of [[0, 0], [1, 0], [0, 1], [30, 24], [31, 24], [31, 23], [31, 0]]) img.px(x, y, IC[5]);
  return ol(img, OL);
}
// the moon in her phases, on a strip of slate
function phases() { const w = 46, h = 14, img = new Img(w, h); box(img, 0, 0, w, h, D, 2, { hi: 1 });
  [0.85, 0.35, 0, -0.45, -1.2].forEach((t, k) => { const cx = 5 + k * 9; for (let y = 3; y < 11; y++) for (let x = cx - 4; x < cx + 4; x++) { const u = (x + 0.5 - cx) / 4, v = (y + 0.5 - 7) / 4; if (u * u + v * v > 1) continue; const lit = u > t * Math.sqrt(Math.max(0, 1 - v * v)); img.px(x, y, lit ? MN[u > 0.4 && v < 0 ? 1 : 0] : D[1]); } });
  rime(img, 0, w - 1); return ol(img, OL); }
// a zodiac roundel: a gilt ring of signs about the sun
function zodiac() { const w = 32, h = 32, img = new Img(w, h), sh = new Shape(w, h); sh.ell(16, 16, 15, 15, 1); render(img, sh, { 1: { R: G, b: 1, mode: 'ball' } });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = Math.hypot(x + 0.5 - 16, y + 0.5 - 16); if (d < 12.5) img.px(x, y, d > 8.5 ? D[3] : S[3]); }
  for (let k = 0; k < 12; k++) { const a = (k / 12) * Math.PI * 2, x = Math.round(16 + Math.cos(a) * 10.5), y = Math.round(16 + Math.sin(a) * 10.5); img.px(x, y, G[3]); img.px(x + (k % 2), y + 1 - (k % 2), G[2]); }
  const s = new Shape(w, h); s.ell(16, 16, 4, 4, 1); render(img, s, { 1: { R: G, b: 3, mode: 'ball' } }); for (let k = 0; k < 8; k++) { const a = (k / 8) * Math.PI * 2; img.px(Math.round(16 + Math.cos(a) * 6), Math.round(16 + Math.sin(a) * 6), G[3]); }
  rime(img, 2, 30); return ol(img, OL); }
// a shelf of instruments under frost
function shelf() { const w = 36, h = 24, img = new Img(w, h); box(img, 0, 18, 36, 3, Wd, 3); for (const x of [3, 31]) { img.px(x, 21, Wd[2]); img.px(x, 22, Wd[1]); img.px(x + 1, 21, Wd[1]); }
  const sh = new Shape(w, h); sh.ell(7, 13, 4, 4, 1); sh.rect(6, 16, 3, 2, 2); sh.rect(13, 6, 3, 12, 3); sh.ell(14.5, 6, 2, 2, 3); sh.poly([[20, 18], [27, 18], [25, 12], [22, 12]], 2); sh.line(28, 17, 33, 9, 2, 2);
  render(img, sh, { 1: { R: E.glass, b: 2, mode: 'ball' }, 2: { R: G, b: 2, mode: 'box' }, 3: { R: G, b: 1, mode: 'cyl' } });
  rime(img, 0, 35, { drip: true }); icicles(img, 21, [[8, 3], [20, 4], [29, 2]]); return ol(img, OL); }
// a round window on the night, frost grown in from its rim
function oculus() { const w = 32, h = 32, img = new Img(w, h), sh = new Shape(w, h); sh.ell(16, 16, 15, 15, 1); render(img, sh, { 1: { R: St, b: 3, mode: 'ball' } });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const d = Math.hypot(x + 0.5 - 16, y + 0.5 - 16); if (d < 11.5) { const a = Math.atan2(y + 0.5 - 16, x + 0.5 - 16), frost = d > 11.5 - (2 + Math.abs(Math.sin(a * 5)) * 3); img.px(x, y, frost ? IC[d > 10.5 ? 5 : 4] : S[y < 14 ? 2 : 3]); } }
  for (const [x, y] of [[12, 10], [19, 13], [15, 19]]) { img.px(x, y, MN[2]); } for (let x = 5; x < 27; x++) if (img.get(x, 16) >>> 24 && Math.abs(x - 16) < 11) img.px(x, 16, St[2]); for (let y = 5; y < 27; y++) if (Math.abs(y - 16) < 11) img.px(16, y, St[2]);
  return ol(img, OL); }
// a glass for the weather in a brass case, its spirit frozen at the bottom
function glassTube() { const w = 12, h = 40, img = new Img(w, h), sh = new Shape(w, h); sh.rect(3, 2, 6, 32, 1); sh.ell(6, 35, 4, 4, 1); sh.poly([[3, 2], [9, 2], [6, 0]], 1);
  render(img, sh, { 1: { R: G, b: 1, mode: 'cyl' } }); for (let y = 5; y < 32; y++) img.px(6, y, y > 26 ? E.glassR[3] : E.glass[3]); const b = new Shape(w, h); b.ell(6, 35, 2, 2, 1); render(img, b, { 1: { R: E.glassR, b: 3, mode: 'ball' } });
  for (let y = 6; y < 30; y += 4) img.px(8, y, G[0]); return ol(img, OL); }
// icicles grown off the vault
function icicleCluster() { const w = 36, h = 46, img = new Img(w, h); for (let x = 0; x < w; x++) { img.px(x, 0, IC[5]); if ((x * 3) % 4) img.px(x, 1, IC[4]); }
  for (const [x, l] of [[2, 10], [5, 22], [8, 14], [12, 40], [15, 18], [19, 30], [22, 12], [26, 26], [29, 8], [32, 16]]) for (let j = 0; j < l; j++) { const ww = j < l * 0.3 ? 3 : j < l * 0.7 ? 2 : 1; for (let i = 0; i < ww; i++) img.px(x + i, 1 + j, IC[i === ww - 1 && ww > 1 ? 6 : j > l - 3 ? 3 : i === 0 && ww > 1 ? 3 : 4]); }
  return ol(img, OL); }
// planets on wires round a gilt sun, hung from the vault
function planets() { const w = 56, h = 56, img = new Img(w, h); chainV(img, 28, 0, 18, G);
  const sh = new Shape(w, h); sh.rect(4, 20, 48, 2, 1); sh.ell(28, 24, 5, 5, 2); render(img, sh, { 1: { R: G, b: 2, mode: 'box', hi: 1 }, 2: { R: G, b: 3, mode: 'ball' } });
  for (const [x, l, r, R] of [[6, 18, 3, E.glassR], [14, 28, 2, MN], [40, 22, 4, E.glass], [49, 12, 2.5, E.glassG]]) { for (let j = 22; j < 22 + l; j++) img.px(x, j, G[1]); const p = new Shape(w, h); p.ell(x, 22 + l + r, r, r, 1); render(img, p, { 1: { R, b: 2, mode: 'ball' } }); }
  const ring = new Shape(w, h); for (let a = 0; a < 80; a++) { const t = (a / 80) * Math.PI * 2; ring.set(40 + Math.cos(t) * 7, 48 + Math.sin(t) * 1.6, 1); } render(img, ring, { 1: { R: G, b: 2, mode: 'flat' } });
  rime(img, 2, 54); return ol(img, OL); }
// a lantern of pierced brass, stars let out through its sides
function starLantern() { const w = 18, h = 64, img = new Img(w, h); chainV(img, 9, 0, 40, G);
  const sh = new Shape(w, h); sh.poly([[5, 44], [13, 44], [9, 40]], 1); sh.rect(3, 44, 12, 14, 2); sh.poly([[3, 58], [15, 58], [9, 63]], 1); render(img, sh, { 1: { R: G, b: 2, mode: 'box' }, 2: { R: G, b: 1, mode: 'cyl' } });
  for (const [x, y] of [[5, 47], [8, 50], [12, 47], [6, 54], [11, 55]]) { img.px(x, y, E.flame[3]); } for (let y = 46; y < 57; y++) { img.px(8, y, E.flame[y < 50 ? 2 : 1]); img.px(9, y, E.flame[y < 50 ? 3 : 2]); }
  return { img: ol(img, OL), flame: [[9, 46]] }; }
// a small armillary let down on a chain
function hangSphere() { const w = 26, h = 84, img = new Img(w, h); chainV(img, 13, 0, 52, G);
  const sh = new Shape(w, h); sh.ring(13, 66, 9, 11, 1); for (let a = 0; a < 160; a++) { const t = (a / 160) * Math.PI * 2; sh.set(13 + Math.cos(t) * 10, 66 + Math.sin(t) * 3.5, 2); sh.set(13 + Math.cos(t) * 3.5, 66 + Math.sin(t) * 10, 2); } sh.ell(13, 66, 2, 2, 3);
  render(img, sh, { 1: { R: G, b: 2, mode: 'box', hi: 1 }, 2: { R: G, b: 2, mode: 'flat', tone: (x) => (x > 13 ? 1 : 0) }, 3: { R: E.glass, b: 3, mode: 'ball' } }); rime(img, 2, 24); icicles(img, 77, [[12, 4], [16, 2]]); return ol(img, OL); }
// snow blown in and drifted
const drift = () => { const w = 44, h = 9, img = new Img(w, h); for (let x = 0; x < w; x++) { const k = x / w, hh = Math.round(2 + Math.sin(k * Math.PI) * 5 + Math.sin(k * 11) * 1.2); for (let j = 0; j < hh; j++) img.px(x, h - 1 - j, IC[j === hh - 1 ? 6 : j > hh - 3 ? 5 : 4]); } return ol(img, OL); };
const iceShards = () => { const img = new Img(32, 7); for (const [x, y, s] of [[2, 4, 0], [9, 2, 1], [17, 4, 0], [24, 3, 1]]) stamp(img, s ? ['..a', '.ab', 'abc', 'bcc'] : ['ab.', 'bcc', 'ccc'], { a: IC[6], b: IC[5], c: IC[3] }, x, y); return ol(img, OL); };

export const bake = () => decoPack([
  prop('armillary', 'floor', armillary),
  prop('refractor', 'floor', refractor),
  prop('frostUrn', 'floor', frostUrn, { weight: 2 }),
  prop('quadrant', 'floor', quadrant),
  prop('chair', 'floor', chair),
  prop('books', 'floor', books, { weight: 2 }),
  prop('lectern', 'floor', lectern),
  prop('brazier', 'floor', brazier, { weight: 0.7 }),
  prop('lenses', 'floor', lenses),
  prop('butt', 'floor', butt),
  prop('starChart', 'wall', starChart, { weight: 2, lift: [3, 8] }),
  prop('phases', 'wall', phases, { lift: [4, 8] }),
  prop('zodiac', 'wall', zodiac, { lift: [5, 10] }),
  prop('shelf', 'wall', shelf, { lift: [3, 6] }),
  prop('oculus', 'wall', oculus, { lift: [7, 11] }),
  prop('glassTube', 'wall', glassTube, { lift: [3, 6] }),
  prop('icicleCluster', 'ceil', icicleCluster, { weight: 3 }),
  prop('planets', 'ceil', planets),
  prop('starLantern', 'ceil', starLantern, { weight: 2 }),
  prop('hangSphere', 'ceil', hangSphere),
  prop('drift', 'floor', drift, { layer: 'front', weight: 2 }),
  prop('iceShards', 'floor', iceShards, { layer: 'front' }),
], { density: { floor: 20, wall: 10, ceil: 5, front: 2 } });
