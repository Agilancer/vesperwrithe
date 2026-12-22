// The Tithe Purse: a fat money bag of red leather that walks on its coins. Its drawn neck and its frill are the topknot, tied with a
// gold cord whose long end is its tail; the clasp of a coin purse, let into the belly, is its jaws, and it cannot quite close them on
// what it has taken. One eye. The bag is turned like a pot (a profile round a leaning axis), so that pleats and seams run round it.
import { Pad, C, INK, clamp, lerp, crv, lit, step, hash } from './_pad.mjs'; import * as PAL from '../../../palette.mjs'; import { clip, mix } from './_clips.mjs';
const RED = PAL.ENV.carpet, GOLD = PAL.ENV.gold, EYE = PAL.FOES_DEAD.soul.slice(2), MAW = [INK, RED[0], RED[1]];
const W = 104, H = 64, OX = 46, OY = 52;
// how wide the bag is at each height above its foot: a sagging belly, the drawn neck at 18, the frill over it
const PROF = [[0, 6], [1.2, 9.6], [3.4, 12], [6.4, 13], [9.4, 12.6], [12.4, 10.6], [15, 7], [16.6, 4.2], [18.6, 3.4], [19.8, 5.2], [21.6, 7.8], [24.2, 9.2]];
// its strings pulled: the neck pinched to a stalk, the frill a tight tuft over it, the bag a ball
const TIGHT = [[0, 7], [1.2, 10.4], [3.4, 12.8], [6.4, 13.6], [9.4, 13], [12, 10.8], [14, 7.4], [15.4, 3.6], [16.8, 2.2], [20.4, 2.1], [21.8, 3.2], [25, 5]];
const profOf = (PROF) => (h) => { if (h < 0 || h > PROF[PROF.length - 1][0]) return 0; let i = 0; while (i < PROF.length - 2 && h > PROF[i + 1][0]) i++; const [a, b] = [PROF[i], PROF[i + 1]]; return lerp(a[1], b[1], (h - a[0]) / (b[0] - a[0])); }, LOOSE = profOf(PROF), DRAWN = profOf(TIGHT);
// x: the bag's middle; up: how high its foot is over the floor; sq: squashed (<1) or drawn up (>1); lean: how far the neck goes over (+ forward);
// gape: the clasp, 0 shut on its coins .. 1 wide; roll: how far the coins have turned (px); look: the pupil; lid: 0 open .. 1 shut; tail: its points from the knot
export const IDLE = { x: 0, up: 4.4, sq: 1, lean: -1.6, gape: 0, roll: 0, look: 1, lid: 0.3, tail: [[-3, 2], [-9, -1], [-14, 5], [-19, 3]], frill: 0, coins: [-7, 4, -2, 9] };
export const TELL = { ...IDLE, x: -3, sq: 0.94, lean: -7.5, gape: 1, lid: 0, look: 1, roll: 3, tail: [[-3, 1], [-8, -5], [-14, -6], [-18, -11]], frill: -1.5, coins: [-10, 1, -4, 6] };

// a coin on its edge, its face to the eye: 7 px across; the slot in it shows how far it has rolled
const SLOT = [['   ', 'sss', '   '], ['s  ', ' s ', '  s'], [' s ', ' s ', ' s '], ['  s', ' s ', 's  ']];
function coin(D, x, roll, far) {
  const G = far ? [GOLD[0], GOLD[0], GOLD[1], GOLD[1], GOLD[2]] : [GOLD[1], GOLD[2], GOLD[3], GOLD[4], GOLD[5]], c = Math.round(x) + 0.5;
  D.lay([c - 4, -8, c + 4, 0], (X, Y) => { const dx = X - c, dy = Y + 3.5, r = Math.hypot(dx, dy); if (r > 3.7) return 0; const l = (dx * 0.6 - dy * 0.8) / (r || 1); return r > 2.5 ? (l > 0.72 ? G[4] : l > 0 ? G[3] : l > -0.6 ? G[2] : G[1]) : G[1]; }, { line: INK, keep: 1 });
  D.set(SLOT[((Math.round(roll / 1.4) % 4) + 4) % 4], { s: G[3] }, c - 1.5, -5);
}
// a coin by itself, its middle at (x, y): on its face, turned three quarters, edge on, turned the other way; 4: lying on the floor
const CO = { a: GOLD[5], b: GOLD[4], c: GOLD[3], d: GOLD[2], e: GOLD[1] }, LONE = [[' cbaa ', 'cdddba', 'cdbdbb', 'edbddb', 'eddddc', ' eedc '], [' ba ', 'cdba', 'cdbb', 'edbb', 'eddc', ' ec '], ['ba', 'ca', 'cb', 'db', 'dc', 'ed'], [' ab ', 'abdc', 'bbdc', 'bbde', 'cdde', ' ce '], ['       ', '       ', ' bbaab ', 'cddddbb', ' eedcc '], ['         ', '         ', '  bbaab  ', ' cddddba ', 'cdbbbbddb', ' eedddcc ']];
function lone(D, x, y, k, line = 1) { const R = LONE[k], w = R[0].length; if (line) D.lay([x - w / 2 - 0.5, y - R.length / 2, x + w / 2 + 0.5, y + R.length / 2], (X, Y) => { const c = R[Math.floor(Y - Math.round(y - R.length / 2))]?.[Math.floor(X - Math.round(x - w / 2))]; return c && c !== ' ' ? CO[c] : 0; }, { line: INK, keep: 1 }); D.set(R, CO, Math.round(x - w / 2), Math.round(y - R.length / 2)); }
export function draw(p0 = {}) {
  const p = { ...IDLE, ...p0 }, prof = p.shut ? DRAWN : LOOSE, D = new Pad(W, H, OX, OY), axis = (h) => p.x + p.lean * Math.pow(clamp(h / 18, 0, 1.3), 1.5), top = (h) => -(p.up + h * p.sq), wide = Math.min(1.24, 1 / Math.sqrt(p.sq)) * (p.fat || 1);
  const spill = (front) => { for (const [x, y, k, f] of p.spill || []) if (!!f === front) lone(D, x, y, k); }; spill(false);
  if (p.coins[2] !== null) { coin(D, p.coins[2], p.roll + 1.4, 1); coin(D, p.coins[3], p.roll, 1); }
  // the tail end of the cord goes behind the bag
  const K = [axis(18), top(18)], tail = p.tail.map(([x, y]) => [K[0] + x, K[1] + y]);
  D.tube(tail, () => 0.95, ({ t, s }) => (s > 0.1 ? GOLD[4] : GOLD[2]), { line: INK });
  { const [x, y] = tail[tail.length - 1]; D.lay([x - 4, y - 4, x + 4, y + 4], (X, Y) => { const u = X - x + 0.4, v = Y - y, r = Math.hypot(u, v); if (r > 2.6) return 0; const l = u * 0.6 - v * 0.8; return l > 1.5 ? GOLD[5] : l > 0.2 ? GOLD[4] : l > -1.3 ? GOLD[3] : GOLD[2]; }, { line: INK, keep: 1 }); }
  // the bag
  const at = (x, y) => { const h = (-y - p.up) / p.sq, w = prof(h) * wide; return w ? [h, (x - axis(h)) / w, w] : null; };
  D.lay([-30, -34, 30, 0], (x, y) => { const q = at(x, y); if (!q || Math.abs(q[1]) > 1) return 0; const [h, s] = q;
    if (h > (p.shut ? 20.8 : 18.8)) { // the frill: folds that open upward, its lip scalloped
      const f = s * 2 + 0.5, a = f - Math.floor(f); if (h > 24 - (a < 0.26 || a > 0.92 ? 1.2 : 0) - (Math.abs(s) > 0.86 ? 1.2 : 0)) return 0; return a < 0.26 ? RED[1] : a > 0.6 ? RED[s > -0.2 ? 5 : 4] : RED[s < -0.4 ? 2 : 3]; }
    const sl = (prof(Math.min(18, h + 0.8)) - prof(Math.max(0, h - 0.8))) / 1.6, c = 1 / Math.hypot(1, sl), z = Math.sqrt(Math.max(0, 1 - s * s)); let v = lit(s * c, -(-sl) * c * 1, z * c); v = s * c * 0.48 + sl * -c * -0 + z * c * 0.62 + (sl < 0 ? -sl * c * 0.62 : -sl * c * 0.62);
    let i = step(v, [0.12, 0.38, 0.68, 0.985]) + 1;
    // pleats run down out of the neck and die away on the belly
    const f = Math.asin(clamp(s, -1, 1)) * 2.1 + 0.15, n = Math.floor(f), a = f - n, low = (p.shut ? 6.4 : 9.5) + hash(n + 9, 3) * 3; if (h > low) { if (a < 0.26) i -= 2; else if (a < 0.62 && h > low + 1) i += 1; }
    if (h < 2.8) i = Math.min(i, 2) - (s < 0 ? 1 : 0); return RED[clamp(i, 1, 5)]; }, { line: INK });
  // the seam up its back, laced in gold thread
  for (let i = 0, y0 = Math.round(top(1.6)), y1 = Math.round(top(12.6)); y0 - i > y1; i++) { const y = y0 - i - 0.5, h = (-y - p.up) / p.sq, x = Math.floor(axis(h) - prof(h) * wide * 0.56) + 0.5; D.dot(x, y, RED[0], { on: 1 }); if (i % 3 === 1) { D.dot(x - 1, y, GOLD[2], { on: 1 }); D.dot(x, y, GOLD[3], { on: 1 }); D.dot(x + 1, y, GOLD[3], { on: 1 }); } }
  // the clasp shut to: one line of gold and the dark under it, no lip, no tooth
  if (p.shut) { const A = [], x0 = Math.round(axis(8) - 4), x1 = Math.round(axis(8) + prof(8) * wide) - 2; for (let x = x0; x <= x1; x++) { const u = (x - x0) / (x1 - x0), y = Math.round(top(8.6) + Math.sin(Math.pow(u, 0.8) * Math.PI) * 2.6 - u * 1.4); A.push([x, y, u]); } for (const [x, y, u] of A) { D.dot(x + 0.5, y + 0.5, GOLD[u > 0.55 ? 5 : u > 0.15 ? 4 : 3]); D.dot(x + 0.5, y + 1.5, RED[0], { on: 1 }); } }
  else {
  // the clasp: two gold rims hinged at the back of the cheek, a leather lip behind each
  const g = p.gape, xh = Math.round(axis(8) - lerp(3, 5, g)), xf = Math.round(axis(8) + 13), n = xf - xh, up = (u) => lerp(top(11) + Math.sin(Math.pow(u, 0.75) * Math.PI) * 3.4 + u * 0.8, top(9 + u * 6.4) - Math.sin(u * Math.PI) * 1.2, g), lo = (u) => lerp(up(u) + 2, top(8.4 - u * 4.6) + Math.sin(u * Math.PI) * 1.6, g);
  const P0 = []; for (let x = xh; x <= xf + Math.round(g * 2); x++) { const u = Math.min(1, (x - xh) / n); P0.push([x + 0.5, Math.round(up(u)), Math.round(lo(u)), u]); }
  if (g > 0.3) { // jaws apart: each lip carries its own leather out with it
    D.lay([xh, -40, xf + 3, 0], (x, y) => { const u = clamp((x - xh) / n), a = up(u), w = 7.4 - 5.6 * u; if (y > a || y < a - w || x < xh || x > xf) return 0; const v = (a - y) / w; return RED[v > 0.76 ? 5 : v > 0.36 ? 4 : 3]; }, { line: INK });
    D.lay([xh, -40, xf + 3, 0], (x, y) => { const u = clamp((x - xh) / n), a = lo(u), w = 5 - 2.6 * u; if (y < a || y > a + w || x < xh || x > xf) return 0; return RED[(y - a) / w > 0.55 ? 1 : 2]; }, { line: INK });
  }
  for (const [x, a, b, u] of P0) for (let y = a + 1; y < b; y++) if (g > 0.3 && u > 0.6 + 0.4 * Math.pow(Math.abs((2 * (y - a)) / (b - a) - 1), 2)) D.clear(x, y + 0.5); else D.dot(x, y + 0.5, g > 0.3 && u < 0.62 && (y - a) % 3 === 1 ? RED[1] : MAW[g > 0.3 ? 1 : 0]);
  let hang; { // what it has taken: coins, on their edges between the lips, or heaped in the open jaw
    const pal = { a: GOLD[5], b: GOLD[4], c: GOLD[3], d: GOLD[2], e: GOLD[1], i: INK };
    if (g < 0.3) hang = () => { for (const u of [0.34, 0.68]) { const x = Math.round(lerp(xh, xf, u)), y = Math.round(up(u)); D.set(['icbbi', 'idcbi', 'ieddi', ' iii '], pal, x - 2, y + 1.5); } };
    else for (const u of [0.38, 0.6, 0.84]) { const x = Math.round(lerp(xh, xf, u)), y = Math.round(lo(u)) - 4; D.set([' iii ', 'icbbi', 'idcbi', 'iddci'], pal, x - 2, y + 0.5); } }
  for (const [x, a, b, u] of P0) { D.dot(x, a + 0.5, GOLD[u > 0.55 ? 5 : u > 0.12 ? 4 : 3]); if (g > 0.3) D.dot(x, a + 1.5, GOLD[2]); else D.dot(x, a - 0.5, RED[1], { on: 1 }); D.dot(x, b + 0.5, GOLD[u > 0.6 ? 4 : 3]); D.dot(x, b + 1.5, g > 0.3 ? GOLD[2] : GOLD[1]); }
  hang?.();
  { const kn = { a: GOLD[5], b: GOLD[4], c: GOLD[3], d: GOLD[2], e: GOLD[1], i: INK }, [x, a, b] = P0[P0.length - 1]; D.set([' iii ', 'icbai', 'idcbi', ' eed '], kn, x - 1.5, a - 1.5); D.set(g < 0.3 ? ['icbbi', 'iedci', ' iii '] : ['icbbi', 'idcci', 'iedii', ' iii '], kn, x - 2.5, b + (g < 0.3 ? 0.5 : -0.5)); }
  { const [x, a, b] = P0[0]; D.set(['cb', 'dc'], { b: GOLD[4], c: GOLD[3], d: GOLD[2] }, x - 1.5, (a + b) / 2 - 0.5); }
  }
  // the eye: one, large, under a heavy lid
  { const g = p.gape, x = Math.round(p.shut ? axis(11) + 4 : lerp(axis(13) + 4, axis(13) + 6, g)), y = Math.round(p.shut ? top(14) : lerp(top(17), top(11) + 2.6 - 8, g)), l = p.lid, pal = { r: RED[4], R: RED[5], d: RED[1], k: INK, w: EYE[3], t: EYE[2], g: EYE[1], G: EYE[0] };
    D.set(l > 0.8 ? ['       ', ' rRRRr ', 'rrRRRRr', 'dkkkkkd', ' ddddd '] : l > 0.2 ? [' rRRRr ', 'rrRRRRr', 'kkkkkkk', 'kttkkwk', 'kgtkkwk', ' kgttk '] : [' rRRr  ', 'rkkkkr ', 'kttwwwk', 'kttkkwk', 'kgtkkwk', ' kggtk '], pal, x - 3, y); }
  // the cord round its neck, the knot and its two loops
  { const [x, y] = K.map(Math.round), G = { a: GOLD[5], b: GOLD[4], c: GOLD[3], d: GOLD[2], e: GOLD[1], i: INK }; for (let i = p.shut ? -2 : -4; i <= (p.shut ? 2 : 4); i++) { D.dot(x + i + 0.5, y - 0.5, i < -2 ? GOLD[2] : i > 0 ? GOLD[4] : GOLD[3], { on: 1 }); D.dot(x + i + 0.5, y + 0.5, i < 0 ? GOLD[1] : GOLD[2], { on: 1 }); } D.set(['bba', 'cbb', 'dcc'], G, x, y - 1); D.set(['cb ', ' cb', ' dc', ' ed'], G, x + 2, y + 2); }
  if (p.coins[0] !== null) { coin(D, p.coins[0], p.roll, 0); coin(D, p.coins[1], p.roll + 2.8, 0); } spill(true);
  return D.done();
}

// ---------------------------------------------------------------- its clips. A coin makes a quarter of a turn's eighth for every 3 px it goes, and never slides: roll follows the way
const C0 = IDLE.coins, go = (x, o = {}) => ({ x, roll: (x / 3) * 1.4, coins: C0.map((c) => c + x), ...o }), body = (p) => { const h = Math.max(8, p.up + 19 * p.sq); return [p.x - 12 + Math.min(0, p.lean * 0.3), -h, 24 + Math.abs(p.lean) * 0.3, h]; };
const T0 = IDLE.tail, sway = (k, a = 1) => T0.map(([x, y], i) => [x, y + Math.sin(k - i * 0.9) * a * (i + 1) * 0.5]);
const c = (keys, o) => clip(draw, IDLE, body, keys, o), REAR = { ...TELL, x: -3 };
export const clips = () => ({
  idle: c([[12, {}], [10, { sq: 0.98, tail: sway(1) }], [10, { sq: 0.95, tail: sway(2), frill: -0.5 }], [5, { sq: 0.96, tail: sway(3), lid: 1 }], [12, { sq: 0.98, tail: sway(4) }], [10, { sq: 1.01, tail: sway(5) }]], { loop: true }),
  // 24 px a round: eight keys of 3 px, the coins turning an eighth at each, the bag rocking over them
  walk: c(Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2; return [3, { roll: i * 1.4, up: 4.4 + Math.abs(Math.sin(a)) * 1.2, sq: 1 + Math.cos(a * 2) * 0.03, lean: 0.4 + Math.sin(a) * 1.8, lid: 0.3, tail: T0.map(([x, y], j) => [x - 1, y - 1 + Math.sin(a - j) * (j + 1) * 0.6]) }]; }), { loop: true }),
  // jaws: it rolls back and gapes, holds it, rolls at you with the clasp wide and snaps; then it has to roll all the way back
  attack: c([[4, go(-1, { lean: -4, gape: 0.35, lid: 0, sq: 0.98 })], [4, go(-3, { ...mix(IDLE, TELL, 0.7), x: -3, coins: C0.map((v) => v - 3), roll: -1.4, lid: 0 })], [13, go(-3, { lean: TELL.lean, gape: 1, lid: 0, sq: 0.94, tail: TELL.tail, frill: -1.5 })], [7, go(-5, { lean: -8.6, gape: 1, lid: 0, sq: 0.9, tail: [[-3, 1], [-7, -6], [-12, -9], [-16, -14]], frill: -1.5 })],
    [3, go(4, { lean: 2, gape: 1, lid: 0, sq: 1.02, tail: [[-4, 1], [-10, -2], [-16, -3], [-21, -6]] })], [2, go(13, { lean: 8, gape: 0.95, lid: 0, tail: [[-4, 0], [-10, 0], [-16, -1], [-22, -1]] })], [2, go(17, { lean: 9.4, gape: 0.5, lid: 0, sq: 0.98, tail: [[-4, 0], [-10, 1], [-16, 1], [-22, 0]] })], [4, go(17, { lean: 9, gape: 0, lid: 0.3, sq: 0.94, tail: [[-4, 1], [-9, 4], [-14, 5], [-19, 7]] })],
    [6, go(16, { lean: 6, gape: 0, lid: 0.5, sq: 0.9 })], [4, go(13, { lean: 2, sq: 0.96 })], [4, go(8, { lean: -1 })], [4, go(4, { lean: -2 })], [3, go(1, { lean: -2 })]],
    { tell: [2, 'glint', 14, [12, -20]], hit: { 5: [8, -22, 26, 18], 6: [12, -20, 25, 16], 7: [12, -18, 24, 14] }, ev: { 7: 'snap' }, pt: { 7: [34, -10] } }),
  // three coins: it swells, cheeks full and the cord hanging, and spits them low, one after another, a little emptier each time
  spit: c([[4, { sq: 0.9, lean: -1, lid: 0.5 }], [6, { sq: 1.12, fat: 1.08, lean: -5, lid: 0, tail: [[-3, 3], [-8, 6], [-13, 9], [-18, 10]] }], [18, { sq: 1.2, fat: 1.18, lean: -5, lid: 0, tail: [[-3, 3], [-8, 7], [-13, 11], [-18, 13]] }], [4, { sq: 1.26, fat: 1.24, lean: -5.6, lid: 0, tail: [[-3, 3], [-8, 8], [-13, 13], [-18, 16]] }],
    [3, { sq: 1.06, lean: 3, gape: 0.7, lid: 0, tail: [[-4, 0], [-9, 1], [-14, 0], [-18, 4]] }], [6, { sq: 0.9, lean: 0, gape: 0.45, lid: 0, tail: sway(2, 1.6) }], [3, { sq: 1.06, lean: 3, gape: 0.7, lid: 0 }], [6, { sq: 0.9, lean: 0, gape: 0.45, lid: 0, tail: sway(4, 1.6) }], [3, { sq: 1.06, lean: 3, gape: 0.7, lid: 0 }], [7, { sq: 0.92, lean: 1, gape: 0.35, lid: 0.3 }], [12, { sq: 0.9, lean: 2, gape: 0, lid: 0.5, tail: [[-3, 3], [-7, 6], [-11, 10], [-15, 11]] }], [6, { sq: 0.97 }]],
    { tell: [2, 'glint', 14, [14, -12]], ev: { 4: 'coin', 6: 'coin', 8: 'coin' }, pt: { 4: [22, -12], 6: [22, -12], 8: [22, -12] } }),
  // its strings pulled tight: the one end of the cord stands up as if a hand had hold of it
  shut: c([[3, { sq: 0.92, lean: 0, lid: 0.6 }], [4, { shut: 1, up: 3.4, sq: 0.9, lean: 0, lid: 1, tail: [[-2, -3], [-4, -8], [-3, -13], [-4, -17]] }], [11, { shut: 1, up: 2.4, sq: 0.84, lean: 0.6, lid: 1, tail: [[0, -4], [0, -9], [1, -14], [0, -19]] }], [11, { shut: 1, up: 2.4, sq: 0.82, lean: -0.4, lid: 1, tail: [[0, -4], [1, -9], [0, -14], [1, -19]] }], [11, { shut: 1, up: 2.4, sq: 0.84, lean: 0.6, lid: 1, tail: [[0, -4], [0, -9], [1, -14], [0, -19]] }]], {}),
  // and undone again: the cord drops, the neck falls open, it gasps
  untie: c([[5, { sq: 0.84, lean: -2, lid: 1, tail: [[-3, -2], [-8, -4], [-12, 0], [-14, 6]] }], [9, { sq: 1.08, lean: -5, lid: 0, gape: 0.7, tail: [[-3, 3], [-8, 6], [-12, 11], [-15, 12]] }], [9, { sq: 0.98, lean: -3, lid: 0.3, gape: 0.5, tail: [[-3, 3], [-8, 6], [-12, 11], [-15, 12]] }], [7, { sq: 0.96, lean: -2, lid: 0.3 }]], {}),
  hurt: c([[4, go(-2, { sq: 0.8, lean: -7, gape: 0.6, lid: 1, tail: [[-1, -3], [2, -8], [7, -10], [12, -8]] })], [5, go(-3, { sq: 1.08, lean: -6, gape: 0.35, lid: 1, tail: [[-3, -2], [-7, -5], [-12, -6], [-17, -4]] })], [5, go(-1, { sq: 0.95, lean: -3, lid: 0.5 })]], {}),
  // it splits: what it swallowed goes out by the seam, and the empty leather folds down over it
  death: c([[4, { sq: 0.8, lean: -6, gape: 0.8, lid: 0, x: -2 }], [3, { sq: 1.16, lean: -3, gape: 1, lid: 0, tail: [[-3, -3], [-6, -9], [-10, -14], [-15, -17]], spill: [[15, -20, 1, 1], [-15, -19, 3, 1], [20, -9, 0, 1]] }], [3, { sq: 0.9, lean: 2, gape: 0.8, lid: 1, coins: [-13, 8, null, null], up: 3, spill: [[20, -26, 2, 1], [-21, -21, 1, 1], [26, -11, 1, 1], [12, -31, 0, 1]] }],
    [3, { sq: 0.66, lean: 7, gape: 0.35, lid: 1, coins: [null, null, null, null], up: 1, spill: [[-14, -3, 3, 1], [24, -22, 0, 1], [-25, -12, 2, 1], [29, -4, 3, 1], [14, -18, 1, 1], [9, -3, 0, 1]], tail: [[-3, 0], [-9, -3], [-14, 2], [-18, 8]] }],
    [4, { sq: 0.68, lean: 5, lid: 1, coins: [null, null, null, null], up: 0, spill: [[-13, -4, 3, 1], [31, -9, 2, 1], [36, -2, 4, 1], [22, -5, 0, 1], [-36, -4, 1, 1]], tail: [[-6, 2], [-13, 3], [-20, 6], [-26, 8]] }],
    [4, { sq: 0.58, lean: 7, lid: 1, coins: [null, null, null, null], up: 0, spill: [[-13, -2, 5, 1], [32, -3, 1, 1], [39, -2, 4, 1], [22, -2, 5, 1], [-38, -2, 4, 1]], tail: [[-7, 4], [-15, 6], [-23, 8], [-30, 7.6]] }],
    [30, { sq: 0.62, lean: 7, lid: 1, coins: [null, null, null, null], up: 0, spill: [[-13, -2, 5, 1], [32, -2, 4, 1], [39, -2, 4, 1], [22, -2, 5, 1], [-38, -2, 4, 1]], tail: [[-7, 4], [-15, 7], [-23, 9], [-30, 8.6]] }]], { ev: { 1: 'burst', 4: 'ring' } }),
  jump: c([[3, { sq: 0.76, lean: 0, lid: 0 }], [3, { sq: 1.14, lean: 2, up: 5, lid: 0, tail: [[-3, 3], [-7, 9], [-10, 14], [-12, 17]] }], [3, { sq: 1.04, lean: -1, up: 5, lid: 0, gape: 0.25, tail: [[-3, -3], [-8, -8], [-12, -11], [-15, -16]] }]], {}),
  land: c([[3, { sq: 0.72, lean: 1, lid: 1, up: 3.6 }], [3, { sq: 0.86, lean: 0, lid: 0.5 }], [3, { sq: 1.03 }]], {}),
});
// a coin in the air: never less than three wide, in the palest of the gold, a hard ring round it and two short bars of light behind
const PALE = { a: PAL.PHOBOS.bone[5], b: GOLD[5], c: GOLD[4], d: GOLD[3] }, FLY = [[' bbab ', 'bcccab', 'bcdcbb', 'bcdcbb', 'bccccb', ' cbbc '], [' ba ', 'bcab', 'bcbb', 'bcbb', 'bccb', ' cb '], ['bab', 'bab', 'bbb', 'bbb', 'cbb', 'ccb'], [' ab ', 'babc', 'bbbc', 'bbcc', 'bccc', ' cb ']];
const shot = (k) => { const D = new Pad(24, 16, 14, 8), R = FLY[k], w = R[0].length; D.set(R, PALE, -Math.floor(w / 2), -3); const f = D.done(false), at = (x, y, c) => { const i = (y + 8) * 24 + x + 14; if (!f.img.d[i]) f.img.d[i] = c; }; for (let x = 1; x <= 7; x++) { const X = -Math.floor(w / 2) - 1 - x; if (x <= 7) at(X, -1, x < 4 ? GOLD[4] : GOLD[3]); if (x <= 5) at(X, 0, x < 3 ? GOLD[4] : GOLD[3]); } return f; };
export const bakeKind = () => ({ clips: clips(), shots: { coin: [0, 1, 2, 3].map(shot), ring: [1, 0, 3, 1, 4, 4].map((k) => { const D = new Pad(16, 16, 8, 12); lone(D, 0, k === 4 ? -2 : -3, k); return D.done(); }) } });
