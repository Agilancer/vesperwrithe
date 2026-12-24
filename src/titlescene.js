// What stands behind the game's name on the title (src/title.js): the sun Lord Velscour put out, hanging exactly round the
// bell in the name; himself under it, the size of the sky, the sun between his horns and two embers of eyes just below the
// letters; Phobos on fire at the foot of him, its flames and smoke and sparks alive (src/blaze.js); and near to, on a crag, one man come to fetch the morning back. Painted by
// tools/art/title/scene.mjs, a picture a layer; laid here from the sun's middle, so that wherever a page hangs the name the
// rest of it follows, the nearer the farther. Everything goes on one wind, from the east: the fog, the smoke, the sparks, the
// banner, his coat and his scarf (`w`, the wind's own clock: it gusts when the bell tolls). All of it stands still when the
// system asks for less motion. It is let go of when a journey is taken up (`dropScene`): the game has better things to keep in memory.
import { makeBlaze, sparks, spark } from './blaze.js';
import { askPic } from './assets.js';

const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const { sin, cos, floor, round, min, max, sqrt } = Math, frac = (v) => v - floor(v), hash = (a, b = 0) => frac(sin(a * 127.1 + b * 311.7) * 43758.5453), ease = (v) => v * v * (3 - 2 * v);
const GOLD = ['#a8721c', '#d9a633', '#f7d868', '#fff6c4'], DEEP = '#04030c';
const NAMES = ['sky', 'sun', 'ring0', 'ring1', 'ring2', 'ring3', 'ring_flare', 'ring_dawn', 'cloud0', 'cloud1', 'lord', 'lord_gold', 'lord_dim', 'head', 'eyes', 'haze', 'phobos', 'phobos_lit', 'glow_on', 'sea1', 'crag_l', 'crag_r', 'flag', 'straker', 'straker_dawn', 'crow_sit', 'crow_up', 'crow_mid', 'crow_down'];
let P = {}, blaze = null;
export function loadScene() { for (const n of NAMES) askPic('assets/title/' + n + '.png', (im) => { if (P) P[n] = im; }, () => {}); }
export function dropScene() { P = null; blaze = null; }
// where each picture's own zero is (the same numbers as tools/art/title/scene.mjs and lord.mjs)
const AT = { sky: [360, 112], ring: [150, 104], sun: [44, 44], cloud: [360, 60], lord: [320, 90], head: [92, -34], eyes: [22, -109], phobos: [320, 128], glow_on: [320, -2], crag_l: [118, 30], crag_r: [82, 24], flag: [44, 92], straker: [110, 90] };
const R = 41, BEAD = -0.46, HEAD = [184, 146];
// the fires, as tools/art/title/scene.mjs has them (BLAZE: x in the city's picture, half the width, the height), the row of the city's picture
// their feet stand on, and when a roof goes in under each; and the smoke of the three great ones
const CLOAK = '#080818', HORNS = [[-28, 82], [-64, 80], [-101, 60], [-121, 24], [-117, -8], [-101, -30], [-83, -39], [83, -39], [101, -30], [117, -8], [121, 24], [101, 60], [64, 80], [28, 82]];   // (the middle line of his horns, tip to tip: P in tools/art/title/lord.mjs)
const FIRES = [{ x: 196, y: 88, R: 56, T: 60, heads: 3, seed: 3, every: 660, at: 520 }, { x: 458, y: 88, R: 42, T: 64, heads: 2, seed: 8, every: 820, at: 210 }, { x: 596, y: 90, R: 42, T: 42, heads: 2, seed: 5, every: 1010, at: 700 }, { x: 44, y: 90, R: 42, T: 44, heads: 2, seed: 11, every: 930, at: 60 }];
const SMOKES = [{ w: 236, h: 190, x: 166, y: 188, r: 17, g: 0.2, H: 162, lean: 0.52, T: 26, sx: 0.55, sy: -0.75 }, { w: 190, h: 176, x: 132, y: 174, r: 13, g: 0.17, H: 116, lean: 0.36, T: 27, sx: -0.55, sy: -0.75 }, { w: 150, h: 126, x: 108, y: 124, r: 11, g: 0.18, H: 106, lean: 0.46, T: 25, sx: -0.7, sy: -0.6 }].map((q, i) => ({ ...q, seed: FIRES[i].seed + 2, every: FIRES[i].every, at: FIRES[i].at }));
export const EYES_Y = 113;   // his eyes, under the sun's middle

// o: t the clock; w the wind's; vw, vh, safe; x, y the sun's middle; foot the row Phobos stands on; pan 0..1 how far the page has
// turned to the journeys; rise how far he has drawn himself up against the sun; room how wide the margin is beside their plates;
// pose 0..4 the way he looks, west to east; jaw 0..2 how far his mouth is open; talk: he is muttering (src/glower.js, all three);
// open 0..16 how far his eyes are; snap the ticks since they flew open (0: not lately); gone ticks since the crow was startled (0: it sits)
export function drawScene(ctx, o) {
  ctx.fillStyle = DEEP; ctx.fillRect(0, 0, o.vw, o.vh); if (!P) return;
  const still = motion && motion.matches, t = still ? 0 : o.t, wd = still ? 0 : o.w, { vw, vh, x: X, y: Y, foot, pan } = o, sway = (k, a, ph = 0) => round(sin(t / k + ph) * a), put = (n, at, x, y) => { const im = P[n]; if (im) ctx.drawImage(im, round(x) - at[0], round(y) - at[1]); };
  const wrap = (n, x, y) => { const im = P[n]; if (!im) return; const w = im.width; for (let a = ((round(x) % w) + w) % w - w; a < vw; a += w) ctx.drawImage(im, a, round(y)); };
  // the night, the ring (it gutters, and leaps when his eyes open), the dead sun, the clouds
  put('sky', AT.sky, X, Y); const flare = o.snap > 0 && o.snap < 9 && (o.snap < 5 || o.snap === 7); put(flare ? 'ring_flare' : 'ring' + ((floor(t / (o.open > 15 ? 7 : 13))) & 3), AT.ring, X, Y); if (o.dawn > 0) flood(ctx, 'ring_dawn', X - AT.ring[0], Y - AT.ring[1], X, Y, o.dawn); put('sun', AT.sun, X, Y); put('cloud0', AT.cloud, X + sway(420, 3), Y - 4 * pan); put('cloud1', AT.cloud, X + sway(300, 5, 2), Y + 6 * pan);
  // Phobos's smoke goes up behind him, off on the wind; the red air it stands in
  blaze = blaze || makeBlaze(FIRES, SMOKES); const wt = still ? 900 : wd + 900, fy = foot - AT.phobos[1], fx = X - AT.phobos[0], seen = (q, m) => fx + q.x > -m && fx + q.x < vw + m;
  const ly = Y - round(o.rise || 0) + (sin(t / 46) > 0.4 ? 1 : 0); put('haze', AT.phobos, X, foot);
  // (none of it crosses the ring: it is kept out of the round of his horns, and the cut lies behind them)
  ctx.save(); ctx.beginPath(); ctx.rect(0, 0, vw, vh); HORNS.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](X + x, ly + y)); ctx.closePath(); ctx.clip('evenodd');
  SMOKES.forEach((q, i) => { if (seen(FIRES[i], 110)) blaze.smoke(ctx, i, fx + FIRES[i].x, fy + FIRES[i].y + 2, wt); }); ctx.restore();
  // himself (he breathes); the edge the ring draws on him goes down where the name hangs before it, and to gold when the sun comes out
  // his eyes: two embers. Now and then they flare and light his face, and always, open or not, he blinks (but not in the middle of a remark). Awake they burn in a flicker
  // of three; and there is the first look of all. In the morning's light he narrows them, and the dark comes back over his face
  const lid = o.snap > 0 && o.snap < 80 ? 0 : o.dawn > 60 ? 1 : o.talk ? 0 : blink(still ? 0 : o.t), glare = o.open > 0 ? o.open : o.talk ? 9 : still ? 5 : max(5, look(o.t)), lvl = o.dawn > 104 ? 0 : [glare, min(glare, 9), 0, 0][lid];
  // (his head is a picture apart: a column for each way he looks, a row for how it is lit; see tools/art/title/scene.mjs)
  const pose = o.pose ?? 2, head = (row) => { const im = P.head; if (im) ctx.drawImage(im, pose * HEAD[0], row * HEAD[1], HEAD[0], HEAD[1], X - AT.head[0], ly - AT.head[1], HEAD[0], HEAD[1]); };
  if (P.head) { put('lord', AT.lord, X, ly); head(lvl > 12 ? 2 : lvl < 4 ? 0 : o.jaw ? 2 + o.jaw : 1); }
  { const im = P.lord, y = ly - AT.lord[1] + (im ? im.height : 0); ctx.fillStyle = CLOAK; for (let d = 0; im && y + d < foot; d++) { const [l, r] = [-208, 207].map((x, i) => round(x + (i ? 1 : -1) * (d * 1.15 + 3 * sin(d / 7 + i * 2) + 2 * sin(d / 3.1 + i)))); ctx.fillRect(X + l, y + d, r - l + 1, 1); } }   // (where he has drawn himself up so far that his picture ends above the roofs, his cloak falls on)
  if (o.named) { put('lord_dim', AT.lord, X, ly); head(5); } if (o.dawn > 0) flood(ctx, 'lord_gold', X - AT.lord[0], ly - AT.lord[1], X, Y, o.dawn * 1.3 - 20);
  if (P.eyes && lid < 3) { const f = o.snap > 0 && o.snap < 7 ? 4 : lid === 2 ? 6 : glare > 5 ? (lid ? 5 : floor(o.t / 5) % 3) : lid ? 6 : 3; ctx.drawImage(P.eyes, (pose * 7 + f) * 44, 0, 44, 8, X - AT.eyes[0], ly - AT.eyes[1], 44, 8); }
  // the fires, the city before them, and as much of it as a fire at its height lights up
  FIRES.forEach((q, i) => { if (seen(q, 80)) blaze.fire(ctx, i, fx + q.x, fy + q.y + 12, wt, o.calm, o.roof && Math.abs(q.x - AT.phobos[0]) < 160 ? max(24, fy + q.y + 12 - o.roof) : 0); }); put('phobos', AT.phobos, X, foot);
  if (P.phobos_lit) FIRES.forEach((q, i) => { const k = blaze.glow(i, wt); if (k < 0.24 || !seen(q, 90)) return; const w = round((k > 0.5 ? 2.2 : 1.3) * q.R), x0 = max(0, q.x - w), x1 = min(640, q.x + w); ctx.drawImage(P.phobos_lit, x0, 0, x1 - x0, 150, fx + x0, fy, x1 - x0, 150); });
  if (!still) FIRES.forEach((q, i) => { if (seen(q, 90)) sparks(ctx, q, fx + q.x, fy + q.y, wt, [26, 20, 14, 12][i], [X - 40, ly + 60, X + 46, ly + 160]); });
  wrap('sea1', 60 - wd * 0.11, foot - 10 + sway(210, 1, 1)); const low = foot - 10 + 91; if (low < vh) { ctx.fillStyle = '#04040c'; ctx.fillRect(0, low, vw, vh - low); } put('glow_on', AT.glow_on, X + sway(33, 2), foot);
  // embers that have come all this way on the wind, a good deal nearer than the rest
  if (!still) for (let i = 0; i < 9; i++) { const L = 420 + 260 * hash(i, 3), p = (o.w + i * 173) / L, n = floor(p), u = p - n, at = (v) => [vw + 20 - v * (vw + 60), foot - 6 - vh * (0.12 + 0.62 * hash(i, n)) * v - 14 * sin(v * 11 + i) - 30 * hash(n, i)], a = at(u), b = at(u - 0.004); if (Math.abs(a[0] - X) < 46 && Math.abs(a[1] - ly - EYES_Y) < 56) continue;   // (never across his face)
    if ((floor(o.w / 9) + i) % 7) spark(ctx, a[0], a[1], a[0] - b[0], a[1] - b[1], 0.2 + 0.55 * u, i % 3 !== 0); }
}
// how far down his lids are: 0 open, 1 half, 2 a line, 3 shut. A slow heavy blink every few seconds, at no beat, and now and then two
const BLINK = [1, 1, 1, 2, 2, 3, 3, 3, 3, 2, 2, 1, 1, 1];
const blink = (t) => { const n = floor(t / 210), q = t - n * 210 - floor(30 + 120 * hash(n, 4)); return BLINK[q] || (hash(n, 9) < 0.35 && BLINK[q - 20]) || 0; };
// and on the first page, twice in a while, a look: how far his eyes come open (0..16)
const look = (t) => { const q = t % 640 - 470; return q < 0 || q > 58 ? 0 : q < 4 ? 5 : q < 8 ? 10 : q < 46 ? 16 : q < 52 ? 9 : 4; };
// a picture turning to gold from the place where the sun breaks out: that much of the gold one as lies within r of it
function flood(ctx, name, x0, y0, X, Y, r) { const im = P[name]; if (!im || r <= 0) return; const bx = X + round(cos(BEAD) * R), by = Y + round(sin(BEAD) * R); for (let y = max(0, by - r, y0); y < min(by + r, y0 + im.height); y += 2) { const q = round(sqrt(max(0, r * r - (y - by) ** 2)) + 3 * sin(y * 0.6 + r * 0.2)), a = max(x0, bx - q), b = min(x0 + im.width, bx + q); if (b > a) ctx.drawImage(im, a - x0, y - y0, b - a, min(2, y0 + im.height - y), a, y, b - a, min(2, y0 + im.height - y)); } }
// what is nearest, drawn over the name's own fog: his crag with him on it, and the war banner across from him. They stand off as the page turns
export function drawNear(ctx, o) {
  if (!P) return; const still = motion && motion.matches, t = still ? 0 : o.t, w = still ? 0 : o.w, { vw, vh, safe, x: X, pan } = o, fy = vh - max(25, safe.b + 14), k = ease(pan);
  const goL = o.room > 62 ? safe.l + min(46, (o.room >> 1) + 12) : -80, goR = o.room > 62 ? vw - safe.r - min(35, o.room >> 1) : vw + 90, x0 = max(safe.l + 66, X - 176), x1 = min(vw - safe.r - 35, X + 192), xl = round(x0 + (goL - x0) * k), xr = round(x1 + (goR - x1) * k), yl = fy + round(4 * k), yr = fy + 6 + round(4 * k);
  const im = (n, at, x, y, i, w) => { const q = P[n]; if (q) ctx.drawImage(q, i * w, 0, w, q.height, x - at[0], y - at[1], w, q.height); };
  im('flag', AT.flag, xr, yr, floor(w / 8) % (P.flag ? P.flag.width / 92 : 1), 92); if (P.crag_r) ctx.drawImage(P.crag_r, xr - AT.crag_r[0], yr - AT.crag_r[1]);
  { const bx = xr - 26, by = yr - 95, g = o.gone; if (!g) { const c = P.crow_sit, d = floor(t / 260) % 3 === 1; if (c) { ctx.save(); if (d) { ctx.translate(bx * 2 + 9, 0); ctx.scale(-1, 1); } ctx.drawImage(c, bx, by - 7); ctx.restore(); } } else if (g < 170) { const c = P['crow_' + ['up', 'mid', 'down', 'mid'][(g >> 2) & 3]]; if (c) ctx.drawImage(c, round(bx + g * 0.6 + g * g * 0.012), round(by - 7 - g * 0.8 - g * g * 0.004 + 3 * sin(g * 0.3))); } }
  if (P.crag_l) ctx.drawImage(P.crag_l, xl - AT.crag_l[0], yl - AT.crag_l[1]); im(o.dawn > 60 ? 'straker_dawn' : 'straker', AT.straker, xl, yl, floor(w / 6) % 8, 170);
}
// a journey is taken up: at the edge of the dead sun, one bead of the real one. k 0..1
export function drawBead(ctx, X, Y, k) {
  if (k <= 0) return; k = min(1, k); const a0 = BEAD, w = 1.5 * ease(k); for (let r = 0; r < 3; r++) for (let a = -w; a <= w; a += 0.012) { if (r === 2 && Math.abs(a) > w * 0.45) continue; ctx.fillStyle = Math.abs(a) < w * 0.35 ? GOLD[3] : Math.abs(a) < w * 0.7 ? GOLD[2] : GOLD[1]; ctx.fillRect(round(X + cos(a0 + a) * (R - 1 + r)), round(Y + sin(a0 + a) * (R - 1 + r)), 1, 1); }
  const x = round(X + cos(a0) * R), y = round(Y + sin(a0) * R), n = round(3 + 26 * ease(k)), m = round(2 + 6 * k); for (let j = -n; j <= n; j++) { const q = round(m * (1 - Math.abs(j) / n) ** 2.4); ctx.fillStyle = q > 2 ? GOLD[3] : q > 0 ? GOLD[2] : GOLD[1]; ctx.fillRect(x - q, y + j, q * 2 + 1, 1); ctx.fillRect(x + j, y - q, 1, q * 2 + 1); }
  for (let j = -m - 2; j <= m + 2; j++) { const q = m + 2 - Math.abs(j); ctx.fillStyle = GOLD[3]; ctx.fillRect(x - q, y + j, q * 2 + 1, 1); }
}
