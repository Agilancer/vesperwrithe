// What lives in Bellmourn's air and its stable (src/townair.js moves it): the inn's bay horse at every pose he passes
// through, the chimneys' smoke by moonlight, bats, a lying mist. One small atlas, asked for in the town alone.
import { Img, Atlas } from '../px.mjs';
import { ENV as E, FOLK as F } from '../palette.mjs';
import { horseHead } from '../town_yards.mjs';
import { smoke } from '../smoke.mjs';
import { waltz } from '../waltz.mjs';
import { vnoise } from '../px.mjs';
const { sin, cos, abs, PI, round } = Math;
// his poses: h0 at rest over the half door; h1..h4 rising to a toss of the head, l1..l3 going down to whoever is there;
// then the ears, the lids, the jaw and the nostrils at the places where he uses them
export const POSES = { h0: {}, h0e: { ears: [0.45, 0] }, h0E: { ears: [0.95, 0.1] }, h0f: { ears: [0, 0.7] }, h0b: { ears: [0.8, 0.8] }, h0w: { lid: 1 }, h0W: { lid: 2 }, h0c: { jaw: 1.6, a: 55 }, h0C: { jaw: -1.4, a: 53 }, h0s: { flare: 1, a: 57 },
  h1: { a: 47, dy: -1 }, h2: { a: 40, dy: -3 }, h2e: { a: 40, dy: -3, ears: [0.6, 0] }, h2f: { a: 40, dy: -3, ears: [0, 0.6] }, h2W: { a: 40, dy: -3, lid: 2 }, h2s: { a: 42, dy: -2, flare: 1 }, h3: { a: 32, dy: -4, dx: -1, ears: [0.35, 0.35] }, h4: { a: 23, dy: -5, dx: -2, ears: [0.7, 0.7], lid: 1, flare: 1 },
  l1: { a: 60, dy: 1 }, l1w: { a: 60, dy: 1, lid: 1 }, l1W: { a: 60, dy: 1, lid: 2 }, l2: { a: 66, dy: 3, ears: [0.2, 0.2] }, l3: { a: 73, dy: 5, dx: 1, ears: [0.1, 0.1] }, l3s: { a: 74, dy: 6, dx: 1, flare: 1 }, l3W: { a: 73, dy: 5, dx: 1, lid: 2, ears: [0.3, 0.1] }, l3c: { a: 72, dy: 5, dx: 1, jaw: 1.6 } };
// bats against the night: the wing's leading bone catches the moon (m), its skin a step off the black (w), the body dark (k)
const BATS = { bat0: ['m...............m', 'wm.............mw', 'wwm...k.k.....mww', '.wwmm.kkk..mmmww.', '..wwwwkkkwwwwww..', '...w.w.k.w.w.w...'], bat1: ['................', '......k.k.......', '.mmmmmkkkmmmmmm.', 'mwwwwwkkkwwwwwwm', 'w.ww.wwkww.ww.ww', '......w.w.......'], bat2: ['......k.k.......', '.....mkkkm......', '...mmwkkkwmm....', '.mmwwwwkwwwwmm..', 'mwww.w...w.wwwm.', 'ww...........ww.'] }, BC = { k: F.black[3], w: F.black[4], m: E.moon[0] };
// a bank of ground mist: long flat shelves one over another, thinning at their ends
const fog = (n) => { const w = 150, h = 20, I = new Img(w, h); for (let x = 0; x < w; x++) { const e = sin((x / w) * PI) ** 0.7; for (const [y, t, s] of [[14, 5.4, 1], [8, 3.4, 2], [3, 2, 3]]) { const q = t * e * (0.35 + vnoise(x / 17 + n * 9, s, 5) * 1.3) - 0.6; for (let j = 0; j < q; j++) I.px(x, y - j + round(sin(x / 21 + s + n) * 1.2), E.mist[j > q - 1.6 ? 2 : 1]); } } return I; };
export function bakePack() { const A = new Atlas(512), nose = {}, SM = smoke([E.cloud[1], E.cloud[2], E.cloud[3], E.cloud[4], E.cloud[4]], true); for (const [k, f] of Object.entries(SM)) { const m = /^sm(?:lo|hi)(\d+)_/.exec(k); if (m && +m[1] > 12) continue; const [img, ox, oy] = f(); A.add(k, img, { ox, oy }); }
  for (const [k, p] of Object.entries(POSES)) { const P = { lamps: [{ x: 15, y: 17, z: 20, r: 78, k: 1 }], moon: 0.75, FLY: 400 }, I = horseHead(P, 0, 0, 72, 64, { door: 40, ...p }), J = I.crop(0, 0, 59, 64); for (let y = 0; y < 64; y++) J.px(58, y, J.get(57, y) >>> 24 ? E.wood[1] : 0); A.add('horse_' + k, J, { ox: 0, oy: 0 }); const a = ((p.a ?? 54) * PI) / 180; nose[k] = [round(40 + (p.dx || 0) - cos(a) * 38), round(22 + (p.dy || 0) + sin(a) * 38)]; }
  for (const [k, g] of Object.entries(BATS)) { const I = new Img(17, 6); g.forEach((r, j) => [...r].forEach((c, i) => { if (c !== '.') I.px(i, j, BC[c]); })); A.add(k, I, { ox: 7, oy: 3 }); } for (const n of [0, 1, 2]) A.add('fog' + n, fog(n), { ox: 75, oy: 18 });
  waltz(A);
  return [{ name: 'townair', atlas: A, meta: { nose }, lazy: true }]; }
