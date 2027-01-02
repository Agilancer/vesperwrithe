// A LONG, LONG TIME AGO: what is seen when a new journey begins. Lord Velscour, by the wrong lens, walks out of the left of the dark and tells
// how Lord Straker came to Bellmourn, with pictures. GRIBB works both machines and is never seen. Halfway he snaps his fingers and finishes it
// as the great head; and the last picture wakes up and throws a boot. Then Straker does wake, in his bed at the Tolling Bell, and it begins.
//
// The stage is black and is laid out by the view (lay()): the man paces a floor of his own with his words under his feet, Gribb's magic
// lantern stands bottom left, and throws a slide (288 x 160) on the dark at the right. The slides are the pack `prologue` (tools/art/packs/
// prologue.mjs), painted already in a slide's few colours; what moves in them is drawn live from the game's own pictures and brought down
// to the same colours (src/tint.js). ONE of them keeps all of its own: the morning.
//
// It plays once, on a journey begun from the title (src/main.js start). Any button hurries a line, MENU skips to his waking, and again to play.
// Try it: ?play=new&prologue   (&prologue=<mark>: tale, nine, home, dead, books, road, town, head, boot, wake). Every word is in script().
import { G, clamp } from './state.js';
import { ART, need, draw, veil, canvasOf, atlasMeta } from './assets.js';
import { sfx, playerSfx, voice, duck } from './audio.js';
import { film, STRAKER } from './cine.js';
import { drawFire } from './hearths.js';
import { slideTone, LAMP } from './tint.js';
import { GRIBB, sending, sendTick, man, as, goTo, frameAt, evAt, drawMan, manRay, drawHead, mouthOf, manCast, headCast, crackle, ring, wakeBig, fingers, chunk, letGo } from './sending.js';

const SW = 288, SH = 160, FLOOR = 138, BED = [57, 192], INK = '#04030c';                       // a slide; his bed in the room (its left post's foot)
let Q = null, L = null, B = null, W = null;                                                       // the sending; the lantern; the boot; him, waking
const meta = () => (atlasMeta('prologue') || {});
// where everything stands, for this view
function lay() { const bw = Math.ceil(16 / G.view.k), free = G.wh - 2 * bw - SH - 98, px = Math.max(8, G.ww - SW - (G.ww > 560 ? 30 : 8)), py = bw + clamp(Math.round(free / 3), 4, 40); return { bw, px, py, fy: G.wh - bw - 74, mx: 42, my: G.wh - bw + 2, hx: clamp(px - 178, 6, 34), hy: Math.max(bw - 4, G.wh - bw - 268) }; }

// ---------------------------------------------------------------- the pictures: each draws itself on the pane's canvas; v is what the script has asked of it
let PC = null, OC = null, TC = null; const tone = new Map();
const clean = () => { for (const c of [PC, OC, TC]) if (c) c.width = c.height = 0; PC = OC = TC = null; tone.clear(); letGo(); };
// what moves, brought down to the slide's colours
function live(g, fn) {
  const c = TC || (TC = canvasOf(SW, SH)), t = c.getContext('2d', { willReadFrequently: true }); t.clearRect(0, 0, SW, SH); fn(t); const im = t.getImageData(0, 0, SW, SH), d = im.data;
  for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 110) { d[i + 3] = 0; continue; } const k = (d[i] << 16) | (d[i + 1] << 8) | d[i + 2]; let q = tone.get(k); if (!q) { q = slideTone(d[i], d[i + 1], d[i + 2], {}); if (tone.size < 900) tone.set(k, q); } d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; d[i + 3] = 255; }
  t.putImageData(im, 0, 0); g.drawImage(c, 0, 0);
}
const pic = (g, n, x = 0, y = 0, f = false) => draw(g, 'prologue', n, x, y, f);
const home = (g, c, t, x, y, f = false) => { const A = meta().home && meta().home[c]; if (A) pic(g, A.frames[frameAt(A, t)], x, y, f); };
const dead = (g, kind, c, t, x, y, f) => { const A = ART.atlases.zombie, k = A && A.kinds[kind][c]; if (k) draw(g, 'zombie', k.frames[frameAt(typeof k.dur === 'number' ? { ...k, dur: k.frames.map(() => k.dur) } : k, t)], x, y, f); };
// the dead, going home past a dark window: shapes, with only the bone of them catching what is left of the light, behind its bars and what stands on the sill
function pass(g, n, [x, y, w, h]) {
  const c = TC || (TC = canvasOf(SW, SH)), t = c.getContext('2d', { willReadFrequently: true }); t.clearRect(0, 0, SW, SH); for (const [k, at, v] of [['walker', 0, 0.42], ['mourner', 70, 0.36], ['walker', 190, 0.42], ['mourner', 330, 0.4], ['walker', 430, 0.42]]) { const q = (n - at) * v; if (q > 0 && q < w + 60) dead(t, k, 'walk', n - at, x + w + 24 - q, y + h + 9, true); }
  const im = t.getImageData(x, y, w, h), d = im.data; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 110) { d[i + 3] = 0; continue; } const l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11, q = LAMP[l > 150 ? 5 : l > 104 ? 4 : l > 70 ? 1 : 0]; d[i] = q[0]; d[i + 1] = q[1]; d[i + 2] = q[2]; d[i + 3] = 255; } t.putImageData(im, x, y); g.drawImage(c, x, y, w, h, x, y, w, h); pic(g, 'nine_win_x');
}
const HEARTH = { x: 36, y: FLOOR - 4, w: 38, h: 20, rise: 32, halo: 0 };
const chairAnd = (t, c, k) => { pic(t, 'chair', 84, FLOOR); home(t, c, k, 88, FLOOR); };
const PICS = {
  portrait(g) { pic(g, 's_portrait'); live(g, (t) => { const A = ART.atlases.velscour_man; if (!A) return; const k = A.kinds.velscour, n = k.grand.dur.reduce((a, b) => a + b, 0), c = L.t < n ? k.grand : k.idle; draw(t, 'velscour_man', c.frames[frameAt(c, L.t < n ? L.t : L.t - n)], 146, FLOOR - meta().box); }); },
  morning(g, v) {
    const [sx, sy] = meta().sun; pic(g, v.out ? 's_out' : 's_morning'); if (v.hand === undefined) return;
    const h = (t) => pic(t, 'hand_' + Math.round(v.k || 0), sx, sy + Math.round((1 - v.hand) * -150)); if (v.out) live(g, h); else h(g);
    if (v.out) for (let i = 0; i < 9; i++) { const a = ((L.t + i * 17) % 150) / 150; g.fillStyle = a < 0.5 ? '#8a5a30' : '#653c22'; g.fillRect(Math.round(sx + Math.sin(i * 2.4 + a * 5) * (3 + a * 9)), Math.round(sy - a * 74), 3, 2); }   // the wick smokes
  },
  // the sickroom. v.light: when the candles began to be lit, one a night, eight of them, NIGHT ticks apart, and with each of them she is worse (kid_0 .. kid_8); v.dawn 0..1 the sun; v.bow: they have seen; v.dark: he has put it out; v.alone: one stool is empty
  nine(g, v) {
    const N = meta().nine, n = v.light === undefined || v.dark ? 0 : v.dawn !== undefined ? 8 : Math.min(8, Math.floor((L.t - v.light) / NIGHT) + 1), day = v.dawn || 0; if (n > (v.n || 0)) { v.n = n; sfx('candle'); }
    const all = (t, e) => { const b = e === '_d' ? 'b_d' : v.dark ? 'x' : 'w'; pic(t, 's_nine' + e); if (e === '_x' && v.go !== undefined) pass(t, v.go, N.glass); if (!v.alone) pic(t, 'nl_' + b, ...N.her); pic(t, 'nine_bed' + e); if (!e) pic(t, 'kid_' + n); pic(t, 'nh_' + b, ...N.him); };   // (her face is a night older with every candle)
    all(g, v.dark ? '_x' : ''); const dim = v.dark ? 0 : Math.round(4 - n * 0.5); if (dim > 0) { veil(g, 0, 0, SW, SH, '#170d10', dim); pic(g, 'kid_' + n); }   // (her face is never lost in the dark of the room)
    if (day > 0) { const c = TC || (TC = canvasOf(SW, SH)), t = c.getContext('2d', { willReadFrequently: true }); t.clearRect(0, 0, SW, SH); all(t, '_d'); g.save(); g.globalAlpha = Math.round(day * 12) / 12; g.drawImage(c, 0, 0); g.restore(); }
    for (let i = 0; i < n; i++) { const [x, y] = N.sill[i], f = ((L.t >> 2) + i * 5) % 7, h = f === 0 ? 6 : f < 4 ? 5 : 4, dx = f === 2 ? 1 : 0;
      if (day > 0.12 + i * 0.09) { const a = ((L.t + i * 23) % 120) / 120; if (day < 1) { g.fillStyle = '#8a5a30'; g.fillRect(Math.round(x + Math.sin(i + a * 5) * 2), Math.round(y - 2 - a * 22), 2, 2); } continue; }   // out, one after another, as it gets light
      g.fillStyle = '#c83a0c'; g.fillRect(x - 1, y - 2, 3, 3); g.fillStyle = '#ffc23c'; g.fillRect(x + dx, y - h, 1, 2); g.fillRect(x - 1, y - h + 2, 3, h - 2); g.fillStyle = '#fff3a8'; g.fillRect(x, y - h + 3, 1, h - 3); }
  },
  lake(g) { pic(g, 's_lake'); const r = meta().read; live(g, (t) => pic(t, 'reader_' + (L.t % 170 > 150 ? 1 : 0), r.x, r.y + r.h)); },
  garden(g) { pic(g, 's_garden'); const s = meta().stones; live(g, (t) => { for (const [i, k, at] of [[0, 'walker', 60], [1, 'mourner', 104]]) { const n = L.t - at; if (n < 0) continue; const R = ART.atlases.zombie.kinds[k].rise, len = typeof R.dur === 'number' ? R.dur * R.frames.length : R.dur.reduce((a, b) => a + b, 0); if (n < len) dead(t, k, 'rise', n, s[i], FLOOR + 1, true); else dead(t, k, 'walk', n - len, s[i] - (n - len) * 0.32, FLOOR + 1, true); } }); },
  hall(g, v) {
    const dx = v.knock > 0 && (v.knock >> 1) & 1 ? 1 : 0; pic(g, 's_hall'); if (dx) { const c = g.canvas; g.drawImage(c, 221, 66, 30, 72, 222, 66, 30, 72); }
    live(g, (t) => { drawFire(t, HEARTH, 0, 0); if (v.up === undefined) chairAnd(t, v.ear !== undefined ? 'listen' : 'read', v.ear ?? L.t); else { pic(t, 'chair', 84, FLOOR); const x = Math.min(212, 104 + v.up * 0.667), on = x < 212; home(t, on ? 'walk' : 'stand', on ? v.up : v.up - 162, x, FLOOR); } });
  },
  graves(g, v) { pic(g, 's_graves'); live(g, (t) => home(t, v.done !== undefined ? 'spade' : 'dig', v.done ?? L.t, v.done !== undefined ? 112 : 206, FLOOR, v.done === undefined)); },
  books(g) { pic(g, 's_books'); live(g, (t) => { drawFire(t, HEARTH, 0, 0); chairAnd(t, 'read', L.t); }); },
  page(g) { pic(g, 's_page'); },
  road(g, v) {
    const s = Math.round(L.t * 0.667), W0 = 576; pic(g, 's_far'); g.save(); for (let x = -(s % W0); x < SW; x += W0) pic(g, 's_near', x, 0); g.restore();
    live(g, (t) => { let cut = 0; for (const [i, at] of [110, 330, 560].entries()) { const met = at + 118, n = L.t - at; if (n < 0) continue; const x = 300 - n * 1.02 + Math.max(0, L.t - met) * 0.35, down = L.t >= met + 5; if (x < -40) continue; dead(t, i === 1 ? 'mourner' : 'walker', down ? 'death' : 'walk', down ? L.t - met - 5 : n, x, FLOOR + 1, true); if (L.t >= met && L.t < met + 18) cut = L.t - met + 1; }
      if (cut) home(t, 'swat', cut - 1, 146, FLOOR + 1); else home(t, 'stroll', L.t, 146, FLOOR + 1); });
    for (const at of [110, 330, 560]) if (v.said !== at && L.t >= at + 118 && L.t < at + 130) { v.said = at; sfx('swing'); voice.noise(0.08, 0.2, 900, 240, 1, 'lowpass', 0.09); }
  },
  town(g) { pic(g, 's_town'); const x = 70 + L.t * 0.667, gx = meta().gate + 1; live(g, (t) => { if (x < gx) home(t, 'walk', L.t, x, FLOOR + 1); else if (x < gx + 26) { t.save(); t.beginPath(); t.rect(gx - 14, 0, 30, SH); t.clip(); home(t, 'walk', L.t, gx, FLOOR - Math.round((x - gx) / 13)); t.restore(); } }); },
  bed(g, v) { const j = v.shake ? Math.round(Math.sin(L.t * 1.9) * v.shake) : 0; pic(g, 's_bed', j, 0); live(g, (t) => home(t, 'bed_' + (v.c || 'sleep'), v.ct !== undefined ? L.t - v.ct : L.t, BED[0] + j, BED[1] - meta().bed.y)); },
  climb(g, v) { const c = meta().climb; v.y = v.y === undefined ? c.woods : v.y; const to = c[v.at || 'woods']; v.y += clamp((to - v.y) * 0.09, -5, 5); pic(g, 's_climb', 0, -Math.round(v.y));
    const k = clamp((v.y - c.city - 20) / (c.woods - c.city - 20), 0, 1), h = Math.round(372 - v.y); if (k > 0.02 && h > 0) { veil(g, 0, 0, SW, h, '#170d10', Math.round(k * 15)); veil(g, 0, h, SW, 6, '#170d10', Math.round(k * 9)); veil(g, 0, h + 6, SW, 6, '#170d10', Math.round(k * 4)); } },   // (what burns behind the woods is not shown until it is spoken of)
};
// ---------------------------------------------------------------- the lantern: a slide goes in; the pane; the beam
const slide = (id, v = {}) => { if (!L) return; if (PC && L.id) { OC = OC || canvasOf(SW, SH); const o = OC.getContext('2d'); o.clearRect(0, 0, SW, SH); o.drawImage(PC, 0, 0); } L.had = !!L.id; L.id = id; L.v = v; L.t = 0; L.ch = L.had ? 0 : 99; if (L.had) chunk(); };
function paneArt() {
  PC = PC || canvasOf(SW, SH); if (L.drawn === L.t >> 2 && L.did === L.id) return PC; L.drawn = L.t >> 2; L.did = L.id; const g = PC.getContext('2d'); g.fillStyle = '#170d10'; g.fillRect(0, 0, SW, SH); if (L.id && need('prologue')) { g.save(); if (L.v.over) { g.translate(0, SH); g.scale(1, -1); } PICS[L.id](g, L.v); g.restore(); } return PC;
}
function drawPane(w, A) {
  if (!L || !L.id || L.lit <= 0) return; const { px, py } = A, im = paneArt(), k = clamp(L.ch / 15, 0, 1), e = k * k * (3 - 2 * k), jy = L.ch < 20 && L.ch > 14 ? 1 : 0;
  w.save(); w.beginPath(); w.rect(px, py, SW, SH); w.clip(); w.fillStyle = '#170d10'; w.fillRect(px, py, SW, SH); const off = Math.round((1 - e) * (SW + 16)); if (off > 0 && OC && L.had) w.drawImage(OC, px + off - SW - 16, py); w.drawImage(im, px + off, py + jy); w.restore();
  // the edge of the light: soft, its corners round
  for (let i = 0; i < 3; i++) { const lv = [9, 5, 2][i], a = i * 3; veil(w, px + a, py + a, SW - 2 * a, 3, INK, lv); veil(w, px + a, py + SH - a - 3, SW - 2 * a, 3, INK, lv); veil(w, px + a, py + a + 3, 3, SH - 2 * a - 6, INK, lv); veil(w, px + SW - a - 3, py + a + 3, 3, SH - 2 * a - 6, INK, lv); }
  w.fillStyle = INK; for (const [a, n] of [[0, 6], [1, 4], [2, 3], [3, 2], [4, 1], [5, 1]]) for (const [x, y] of [[px, py + a], [px + SW - n, py + a], [px, py + SH - 1 - a], [px + SW - n, py + SH - 1 - a]]) w.fillRect(x, y, n, 1);
  const fl = L.lit < 1 ? Math.round((1 - L.lit) * 16) : (G.tick >> 2) % 23 === 0 || (G.tick >> 1) % 61 === 3 ? 1 : 0; if (fl) veil(w, px, py, SW, SH, INK, fl);
}
function drawBeam(w, A) {
  if (!L || L.lit <= 0) return; const [ex, ey] = meta().eye || [25, -44], x0 = A.mx + ex + 4, y0 = A.my + ey, x1 = A.px, lv = L.lit < 1 ? 1 : (G.tick >> 3) % 9 === 0 ? 1 : 2;
  for (let x = x0; x < x1; x += 2) { const t = (x - x0) / (x1 - x0), a = y0 - 4 + (A.py - y0 + 4) * t, b = y0 + 4 + (A.py + SH - y0 - 4) * t; veil(w, x, Math.round(a), 2, Math.round(b - a), '#653c22', t < 0.12 ? lv + 3 : t < 0.3 ? lv + 1 : lv); }
  for (let i = 0; i < 7; i++) { const t = ((i * 0.147 + G.tick * 0.0006 * (1 + (i % 3))) % 1), x = x0 + (x1 - x0) * (0.12 + t * 0.86), k = (x - x0) / (x1 - x0), y = y0 + (A.py + SH / 2 - y0) * k + Math.sin(i * 2.1 + G.tick * 0.013) * SH * 0.42 * k; w.fillStyle = i & 1 ? '#b3824a' : '#8a5a30'; w.fillRect(Math.round(x), Math.round(y), 2, 1); w.fillRect(Math.round(x), Math.round(y) + 1, 1, 1); }   // dust in it
}
function stage(w) {
  w.fillStyle = INK; w.fillRect(0, 0, G.ww, G.wh); if (!Q) return; const A = lay();
  drawPane(w, A); drawBeam(w, A);
  if (Q.man) { manRay(w, Math.round(Q.man.x), A.fy, -4, A.bw + 34); drawMan(w, Q.man, Q.man.x, A.fy); }
  if (Q.head > 0) { w.save(); w.beginPath(); w.rect(0, 0, L && L.lit > 0 && L.id ? A.px - 2 : G.ww, G.wh); w.clip(); drawHead(w, Q, A.hx, A.hy, true); w.restore(); }   // (his glow stops at the picture)
  if (L && L.seen) { const hit = L.hit > 0 ? Math.round(Math.sin(L.hit * 1.7) * L.hit * 0.2) : 0; draw(w, 'prologue', L.lit <= 0 ? 'm_off' : L.ch < 13 && L.had ? 'm_next' : 'm_on', A.mx + hit, A.my); if (L.seen < 1) veil(w, A.mx - 40, A.my - 90, 76, 92, INK, Math.round((1 - L.seen) * 16)); if (L.hit > 0) for (let i = 0; i < 9; i++) { const k = 1 - L.hit / 40, a = i * 0.7 - 2.6; w.fillStyle = i % 3 ? '#ffc23c' : '#fff3a8'; if (k < 0.8) w.fillRect(Math.round(A.mx + 30 + Math.cos(a) * k * 44), Math.round(A.my - 46 + Math.sin(a) * k * 34 + k * k * 40), k < 0.4 ? 2 : 1, 2); } }
  if (B && B.on) { const [x, y] = bootAt(A, B.t / B.n); draw(w, 'prologue', 'boot_' + ((B.t >> 1) & 7), x, y); }
}
const bootAt = (A, t) => { const far = B && B.far, x0 = far ? A.px + 200 : A.px + 122, y0 = A.py + 76, x1 = far ? A.hx + 126 : A.mx + 26, y1 = far ? A.hy + 150 : A.my - 50; return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * 26]; };
function tick() {
  if (Q) sendTick(Q); if (L) { L.t++; L.ch++; if (L.on) { L.lit = Math.min(1, L.lit + 0.05); if (G.tick % 9 === 0) voice.noise(0.02, 0.018, 1500, 900, 2, 'bandpass'); } if (L.hit > 0) L.hit--; const v = L.v || {}; if (v.knock > 0) v.knock--; for (const k of ['up', 'ear', 'done', 'go']) if (v[k] !== undefined) v[k]++; if (v.shake) v.shake *= 0.985; }
  if (B && B.on) B.t++; if (W) { W.t++; for (const b of W.boots) if (!b.still) { b.v += 0.42; b.y += b.v; b.a++; b.x += b.dx; if (b.y >= BED[1] - 4) { b.y = BED[1] - 4; if (b.v > 2.2) { b.v *= -0.32; b.dx = 0.7; sfx('thud'); G.shake = Math.max(G.shake, 1.4); } else { b.still = true; b.a = 0; } } } }
}
// him in his bed, and the boot, in the room itself
function world(w, cx, cy) { if (!W || !need('prologue')) return; const A = meta().home[W.c]; if (A) draw(w, 'prologue', A.frames[frameAt(A, W.t)], (W.c === 'bed_edge' ? G.player.x - 8 : BED[0]) - cx, BED[1] - cy); for (const b of W.boots) draw(w, 'prologue', 'boot_' + ((b.a >> 1) & 7), b.x - cx, b.y - 4 - cy); }
const lie = (c) => { W.c = c; W.t = 0; };

// ---------------------------------------------------------------- the tale
// the words' own hands: who says what, and how
function hands() {
  const M = (text, c, o = {}) => ['say', 'M', text, { ...o, on: () => { if (o.to !== undefined) goTo(Q.man, spot(o.to), c || 'talk', o.flip ?? false); else as(Q.man, c || 'talk', o.flip ?? Q.man.look); if (o.on2) o.on2(); }, off: () => { if (Q && Q.man) { if (Q.man.to !== null) Q.man.then = o.then || 'idle'; else as(Q.man, o.then || 'idle'); } } }];
  const V = (text, mood = 'calm', o = {}) => ['say', 'V', text, { ...o, on: () => { Q.mood = mood; if (o.loud) ring(Q, o.loud); if (o.on2) o.on2(); } }];
  const g = (text, o) => ['say', 'G', text, o], S = (text, o) => ['say', 'S', text, o], wait = (n, still) => ['wait', n, still], drop = (dx) => run(() => { W.boots.push({ x: BED[0] + dx, y: BED[1] - 150, v: 1, a: 0, dx: 0, still: false }); }), run = (fn) => ['do', fn], pic_ = (id, v) => run(() => slide(id, v)), set = (o) => run(() => Object.assign(L.v, o)), knock = run(() => { sfx('knock'); L.v.knock = 8; });
  const there = ['till', () => !Q.man || Q.man.to === null, 260];
  return { M, V, g, S, wait, drop, run, pic_, set, knock, there };
}
function script() {
  const { M, V, g, S, wait, drop, run, pic_, set, knock, there } = hands();
  return [
    ['till', () => { need('velscour_man'); need('gatescene'); return need('prologue') && need('velscour_man'); }, 900], wait(30),
    // out of the left of the dark
    run(() => { Q.man = Object.assign(man('idle'), { x: -34, heel: () => { voice.noise(0.03, 0.16, 900, 300, 2, 'bandpass'); crackle(1); } }); goTo(Q.man, spot(0.42), 'idle', false); }), ['till', () => Q.man.to === null, 420], wait(30),
    M('A LONG, LONG TIME AGO…', 'proud'), g('TWO HUNDRED YEARS, MY LORD.'), run(() => as(Q.man, 'idle', true)), wait(24), M('THAT\'S WHY I SAID LONG TWICE, GRIBB.', 'aside', { flip: true, small: true }),
    M('A LONG, LONG TIME AGO! THERE ROSE A SORCERER! MIGHTY! TERRIBLE! RUINOUSLY HANDSOME! AND TALL!', 'grand', { flip: false, loud: 1, then: 'grand', hold: 50 }), wait(50), M('…GRIBB.', 'grand', { small: true, then: 'grand' }),
    // the other machine. (A slide goes in upside down, to come out the right way up. He put it in the right way up)
    run(() => { L.seen = 0.01; sfx('tick'); }), ['till', (C, t) => { L.seen = Math.min(1, t / 20); return t >= 24; }], run(() => { sfx('tick'); voice.noise(0.05, 0.3, 2400, 800, 4, 'bandpass'); sfx('candle'); L.on = true; slide('portrait', { over: 1 }); }), wait(30),
    ['mark'], run(() => { L.seen = 1; L.on = true; if (!L.id) slide('portrait', { over: 1 }); }),
    M('BEHOLD! TALL!', 'tell', { to: 1.1, loud: 1, hold: 16 }), there, wait(24), M('…I\'M HANGING FROM THE CEILING.', 'aside'), g('THEY GO IN UPSIDE DOWN, MY LORD. I PUT IT IN THE RIGHT WAY UP.'), pic_('portrait'), wait(24),
    M('BETTER! TALL! LIKE A MOUNTAIN! LIKE A… WHAT AM I STANDING ON?', 'talk', { hold: 24 }), g('A BOX.'), wait(30), M('NEXT.', 'huff', { then: 'huff' }),
    pic_('morning'), wait(24), M('THIS WAS A MORNING. BRIGHT. DAMP. FULL OF BIRDS. THEY CAME EVERY SINGLE DAY, AND NOBODY DID A THING ABOUT IT.', 'tell', { to: 0.3 }),
    set({ hand: 0, k: 0 }), ['till', (C, t) => { L.v.hand = 1 - (1 - Math.min(1, t / 46)) ** 2; return t >= 56; }], M('SO I DID.', 'proud', { hold: 20 }),
    ['till', (C, t) => { L.v.k = Math.min(3, t / 9); return t >= 30; }], run(() => { L.v.hand = 1; L.v.k = 3; L.v.out = 1; duck(0, 0.05); voice.noise(0.5, 0.26, 4200, 700, 1.5, 'bandpass'); sfx('candle'); G.shake = 3; }), wait(44), ['till', (C, t) => { L.v.hand = Math.max(-0.2, 1 - t / 40); duck(0.06, 1); return t >= 40; }],
    M('OUT! LIKE A CANDLE! TWO HUNDRED YEARS OF NIGHT! AND DID ONE SOUL WRITE TO THANK ME?', 'grand', { loud: 1 }), g('THERE WAS A CARD FROM THE OWLS, MY LORD.'), wait(16), M('…THE OWLS HAVE MANNERS. NEXT.', 'huff', { then: 'huff', small: true }),
    // the slide that is not in the set. Nothing here is hurried, and nobody is laughed at but Gribb
    ['mark'], run(() => { L.on = true; L.lit = 1; slide('nine'); duck(0, 0.8); as(Q.man, 'idle', false); }), wait(56, 1), M('…THAT ONE ISN\'T IN THE SET.', 'idle', { small: true }), g('IT WAS AT THE BOTTOM OF THE CASE. SHALL I TAKE IT OUT, MY LORD?', { small: true }), wait(40, 1), M('…NO.', 'idle', { small: true }), wait(24, 1),
    M('I WAS A HEALER, ONCE. A GOOD ONE. THE SICK WALKED FOR DAYS TO MY DOOR. THEN THEY BROUGHT ME A LITTLE GIRL.', 'sigh', { small: true, then: 'sigh' }), run(() => { L.v.light = L.t; }), wait(16, 1),
    M('NINE NIGHTS WE SAT UP WITH HER, LISANDRA AND I. WE WERE TO BE MARRIED IN THE SPRING.', 'sigh', { small: true, then: 'sigh' }), M('SHE ONLY WANTED TO SEE THE SUN COME UP. SHE SAID IT WAS THE BEST PART OF THE DAY.', 'sigh', { small: true, then: 'sigh' }), wait(16, 1),
    run(() => { L.v.dawn = 0; voice.tone('sine', 262, 262, 3.4, 0.05, { a: 1.2 }); voice.tone('sine', 392, 392, 3.2, 0.035, { a: 1.6 }); }), ['till', (C, t) => { L.v.dawn = Math.min(1, t / 100); return t >= 120; }], M('…IT CAME UP.', 'sigh', { small: true, then: 'sigh', hold: 44 }), wait(56, 1), M('SHE MISSED IT BY A MINUTE.', 'sigh', { small: true, then: 'sigh', hold: 60 }), wait(80, 1),
    M('SO I PUT IT OUT.', 'idle', { small: true, hold: 26 }), run(() => { Object.assign(L.v, { dawn: 0, dark: 1 }); voice.noise(0.4, 0.2, 2600, 400, 1.5, 'bandpass'); voice.tone('sine', 70, 40, 0.5, 0.2); }), wait(56, 1),
    M('AND I TOLD DEATH IT WOULD HAVE NOBODY ELSE. NOT ONE. NOT EVER.', 'idle'), set({ go: 0 }), wait(80, 1), M('…AND ALL THE DEAD GOT UP.', 'idle', { small: true, hold: 70 }), M('LISANDRA WAS SPEECHLESS.', 'proud', { hold: 30 }),
    g('ISN\'T THAT WHY SHE LEFT YOU, MY LORD?'), run(() => { as(Q.man, 'idle', false); L.v.alone = 1; }), wait(100, 1), M('SHE\'S GONE FOR A WALK.', 'idle', { small: true, hold: 30 }), g('…FOR TWO HUNDRED YEARS?', { small: true }), wait(40, 1),
    M('IT\'S A LONG, LONG WALK, GRIBB.', 'sigh', { small: true, then: 'sigh', hold: 50 }), wait(50, 1), M('NEXT! QUICKLY! SOMETHING CHEERFUL!', 'stamp', { loud: 1, hold: 20 }),
    // his house
    ['mark'], run(() => { L.on = true; L.lit = 1; slide('lake'); duck(0.06, 1); }), wait(20), M('AH! A LONELY MAN IN A COLD HOUSE! MUCH BETTER! THIS IS LORD STRAKER.', 'tell', { to: 0.9 }),
    M('LORD OF WHAT, YOU ASK? A LAKE, A LEAK, AND FOUR THOUSAND BOOKS.', 'talk', { to: 0.2, flip: false }), g('HE\'S READ THEM ALL, MY LORD.'), M('NOBODY READS THEM, GRIBB. ONE STANDS IN FRONT OF THEM.', 'aside'), M('AND IN EVERY OLD BOOK THERE WAS ONE WORD HE DIDN\'T KNOW, AND NOBODY LEFT WHO COULD TELL HIM.', 'talk', { to: 1.25 }), there,
    wait(20), M('…DAWN.', 'sigh', { small: true, then: 'sigh', hold: 60 }), wait(40),
    // his dead
    ['mark'], run(() => { L.on = true; L.lit = 1; }), pic_('garden'), wait(14), M('NOW, YOU RAISE THE DEAD, AND YOU EXPECT AN ARMY! BUT THEY DON\'T WANT TO CONQUER ANYTHING. THEY WANT TO GO HOME.', 'tell', { to: 0.6 }), wait(20),
    pic_('hall'), wait(24), M('HIS FAMILY WERE AT THE BOTTOM OF THE GARDEN. THEY DIDN\'T HAVE FAR TO WALK.', 'idle'),
    knock, wait(17, 1), knock, wait(17, 1), knock, set({ ear: 0 }), wait(50, 1), g('THEY KNOCKED?', { small: true }), M('…NOBODY IS BURIED WITH A KEY, GRIBB.', 'sigh', { small: true, then: 'sigh' }),
    set({ up: 0 }), wait(166, 1), run(() => { duck(0, 0.6); }), ['till', (C, t) => { L.on = false; L.lit = Math.max(0.001, 1 - t / 34); return t >= 56; }],
    run(() => { slide('graves'); L.ch = 99; }), wait(16, 1), run(() => { L.on = true; }), wait(70, 1), M('HE PUT THEM BACK HIMSELF. IT TOOK HIM ALL NIGHT.', 'sigh', { small: true, then: 'sigh' }), set({ done: 0 }), wait(44, 1), M('…THE LAST ONE IS VERY SMALL, GRIBB.', 'sigh', { small: true, then: 'sigh' }), g('YES, MY LORD.', { small: true }), wait(66, 1), M('…CHANGE IT.', 'idle', { small: true }), run(() => duck(0.06, 1)),
    // his books
    ['mark'], run(() => { L.on = true; L.lit = 1; slide('books'); }), wait(16), M('ANY SANE MAN WOULD HAVE TAKEN TO DRINK! THIS ONE WENT INDOORS AND LOOKED ME UP IN AN INDEX!', 'tell', { to: 0.2, loud: 1 }), pic_('page'), wait(16), g('UNDER DAWN, MY LORD. LOSS OF.'),
    M('AND THERE I AM! PAGE NINE HUNDRED AND FOUR! A WHOLE PAGE! WITH AN ENGRAVING!', 'grand', { to: 1.2, loud: 1, hold: 36 }), there, wait(40), M('…THEY\'VE ENGRAVED THE BOX.', 'aside', { small: true }), run(() => as(Q.man, 'stamp', false)), wait(36),
    // the road
    ['mark'], run(() => { L.on = true; L.lit = 1; }), pic_('road'), wait(14), M('SO HE PUT ON A COAT AND A SCARF, AND SET OUT TO KILL ME. A SCARF! WHO WEARS A SCARF TO THE END OF THE WORLD?', 'talk', { to: 0.3 }), g('IT\'S COLD OUT, MY LORD. ON ACCOUNT OF THE SUN.'), M('AND WHAT DID I EVER DO TO HIM?', 'huff'), g('HE HAD TO BURY HIS FAMILY TWICE.'), wait(24), M('…I WITHDRAW THE QUESTION.', 'aside', { small: true }),
    M('FORTY LEAGUES OF THE RESTLESS DEAD! MY FINEST WORK! AND HE DID IT READING!', 'tell', { to: 1.9, flip: true }), there, g('THAT\'S THE BOOK WITH YOU IN IT, MY LORD.'), wait(24), M('…IS HE ENJOYING IT?', 'aside', { small: true }), wait(30),
    // Bellmourn
    ['mark'], run(() => { L.on = true; L.lit = 1; }), pic_('town'), wait(12), M('AND SO TO BELLMOURN. THE LAST TOWN WITH A LIGHT ON, AND PLENTY OF ROOM IN THE CHURCHYARD.', 'tell', { to: 0.4 }), wait(10),
    pic_('bed'), wait(14), M('HE TOOK A ROOM, GOT INTO BED IN HIS BOOTS, AND TOLD THE INNKEEPER: WAKE ME AT DAWN.', 'talk', { to: 0.9 }), M('AT DAWN! HA! HA HA!', 'laugh', { loud: 1, then: 'laugh', hold: 30 }), g('HE ONLY PAID FOR THE ONE NIGHT, MY LORD.'), wait(16), M('IT HAS ONLY EVER BEEN THE ONE NIGHT, GRIBB.', 'aside'), wait(20),
    // he snaps his fingers, and says nothing about it: every light there is goes out. Then an eye; then all of him; and from here on he does not raise his voice
    ['mark'], run(() => { if (L.id !== 'bed') slide('bed'); L.on = true; L.lit = 1; }), M('BUT HE\'LL WAKE. MEN LIKE THAT DO. AND HE\'LL CLIMB EVERY STAIR I OWN, AND TRY TO PUT ME OUT…', 'talk', { to: 0.4, hold: 26 }), there, run(() => as(Q.man, 'snap', false)), ['till', () => !Q.man || Q.man.t > 200 || evAt(Q.man) === 'snap', 120],
    run((C) => { C.noSkip = true; fingers(); Q.man = null; L.on = false; L.lit = 0; L.seen = 0; Q.mood = 'hard'; duck(0, 0.03); }), wait(24, 1), run(() => { Q.head = 1; Q.lum = 0; Q.eye = 1; voice.tone('sine', 46, 52, 2.6, 0.2, { a: 0.6 }); }), wait(26, 1), run(() => { voice.tone('sine', 92, 30, 0.9, 0.42); voice.noise(0.5, 0.16, 320, 60, 1, 'lowpass'); G.shake = 3; }), ['till', (C, t) => { Q.head = 1; Q.lum = Math.min(1, t / 12); return t >= 30; }], run((C) => { C.noSkip = false; Q.man = null; Q.head = Q.lum = 1; }), wait(16, 1),
    V('…LIKE A CANDLE.', 'hard', { small: true, hold: 50 }), wait(44, 1), g('VERY GOOD, MY LORD. WILL YOU STILL WANT THE BOX?', { small: true }), wait(40), V('…LEAVE IT WHERE IT IS, GRIBB.', 'calm', { small: true }), run(() => { sfx('tick'); L.seen = 1; L.on = true; L.lit = 0.05; slide('climb'); duck(0.05, 2); }), wait(30),
    V('FIRST, THE WOODS. THEY\'RE HUNGRY.', 'calm', { hold: 20 }), set({ at: 'city' }), V('THEN THE CITY OF PHOBOS, WHICH IS ON FIRE.', 'calm', { hold: 10 }), g('IS IT MEANT TO BE?'), V('IT IS NOW.', 'calm', { hold: 20 }), set({ at: 'castle' }), V('AND OVER IT ALL, MY CASTLE. ELEVEN HUNDRED ROOMS. AND SOMETHING HORRIBLE, WAITING, IN EVERY ONE.', 'hard', { hold: 16 }),
    g('ONE OF THEM IS THE LINEN CUPBOARD, MY LORD.'), wait(40), V('…I KNOW WHAT I SAID, GRIBB.', 'hard', { small: true, hold: 40 }), pic_('morning'), wait(24),
    V('AND NONE OF IT WILL STOP HIM. HE ONLY WANTS TO SEE THE SUN COME UP.', 'calm', { hold: 40 }), wait(70, 1), V('…SO DID SHE.', 'shut', { small: true, hold: 60 }), wait(60, 1),
    // and the last picture wakes up
    ['mark'], run((C) => { C.noSkip = false; if (Q.man) Q.man = null; Q.head = Q.lum = 1; L.on = true; L.lit = L.seen = 1; slide('bed'); }), wait(24),
    V('SO SLEEP, STRAKER. SLEEP AS LONG AS YOU LIKE. THERE WILL NEVER BE ANOTHER MORNING.', 'calm', { hold: 30 }), V('HEH. HEH HEH.', 'hard', { small: true, hold: 6 }),
    run(() => { Object.assign(L.v, { c: 'wake', ct: L.t }); duck(0, 0.05); }), wait(50), g('YOU HAVE WOKEN HIM, MY LORD.', { small: true }), run(() => { Object.assign(L.v, { c: 'up', ct: L.t }); }), V('HE CAN\'T HEAR ME, GRIBB. HE\'S A PICTURE.', 'hard'), run(() => Object.assign(L.v, { c: 'sit', ct: L.t })), wait(30),
    S('YOU SAID AS LONG AS I LIKED.'), run(() => { Q.mood = 'shut'; }), wait(50), S('AND I CAN SEE THE BOX.'), run(() => Object.assign(L.v, { c: 'look', ct: L.t })), V('YOU WILL LEAVE THE BOX OUT OF TH—', 'hard', { cut: true, on2: () => { L.v.arm = L.t; } }),
    run(() => Object.assign(L.v, { c: 'throw', ct: L.t })), wait(8, 1), run(() => { B = { on: true, t: 0, n: 30 }; sfx('swing'); }), ['till', (C, t) => { Q.tear = B.t > 12 && B.t < 26 ? 0.55 : 0; if (B.t === 13) { crackle(5); Q.mood = 'shut'; } return B.t >= B.n; }],
    run(() => { B = null; Q.tear = 0; Q.mood = 'hard'; L.on = false; L.lit = 0; L.hit = 40; G.shake = 7; sfx('clang'); voice.noise(0.4, 0.3, 6200, 2400, 3, 'bandpass'); voice.tone('triangle', 2600, 900, 0.3, 0.1); voice.noise(0.2, 0.2, 4200, 1800, 5, 'bandpass', 0.22); voice.noise(0.2, 0.14, 5200, 2000, 5, 'bandpass', 0.4); }), wait(60),
    V('…GRIBB? WHAT WAS THAT?', 'hard', { small: true, hold: 20 }), g('A BOOT.'), V('THAT WAS A PICTURE OF A BOOT.', 'hard', { small: true, hold: 24 }), g('NOT ANY MORE, MY LORD.'), V('WELL, HE\'S THROWN IT NOW. HOW MANY BOOTS CAN ONE MAN HAVE, GRI—', 'calm', { cut: true }),
    // he has two feet
    run(() => { B = { on: true, t: 0, n: 16, far: 1 }; sfx('swing'); }), ['till', () => B.t >= B.n, 40], run((C) => { C.noSkip = true; B = null; G.shake = 8; Q.mood = 'shut'; Q.tear = 1; sfx('thud'); sfx('glint'); voice.tone('sawtooth', 620, 40, 0.34, 0.2); voice.noise(0.3, 0.32, 5200, 300, 2, 'bandpass'); }), ['till', (C, t) => { Q.shut = Math.min(1, t / 12); if (t > 12) { Q.head = 0; L.seen = 0; } return t >= 70; }], g('…LIKE A CANDLE, MY LORD.', { small: true, hold: 60 }), wait(24, 1),
    // the Tolling Bell
    ['mark'], run((C) => { C.noSkip = false; Q.man = null; Q.head = 0; Q = null; L = null; B = null; clean(); C.stage = null; C.dark = 1; W = { c: 'bed_sleep', t: 0, boots: [] }; G.fade = 0; }), wait(16), run(() => { sfx('toll'); duck(0.75, 4); }), ['till', (C, t) => { C.dark = clamp(1 - (t - 16) / 70, 0, 1); return t >= 100; }], run((C) => { C.dark = 0; }),
    run(() => lie('bed_wake')), wait(56), run(() => lie('bed_up')), wait(40), run(() => lie('bed_sit')), S('…THAT DREAM WENT ON A LONG, LONG TIME.'), wait(20),
    drop(104), ['till', () => !W.boots[0] || W.boots[0].still, 160], wait(16), run(() => lie('bed_look')), wait(56), drop(84), ['till', () => !W.boots[1] || W.boots[1].still, 160], wait(70), run(() => lie('bed_sit')), wait(20),
    ['till', (C, t) => { C.dark = t < 10 ? t / 10 : Math.max(0, 2.2 - t / 10); if (t === 11) { lie('bed_edge'); W.boots = []; playerSfx('step'); } return t >= 24; }], wait(16), run(() => { W = null; G.player.gone = false; G.player.face = 1; playerSfx('land'); }), wait(24), S('STILL NO MORNING.'), wait(30), S('FINE. I\'LL GO AND FETCH ONE.'),
    ['mark'], wait(10),
  ];
}
const spot = (k) => { const A = lay(), a = 104, b = Math.max(a + 60, A.px + 8); return Math.round(a + (b - a) * k); };   // where he stands: 0 by the machine, 1 at the edge of the picture

// begun as the journey is (src/main.js start). from: a mark to begin at, for trying it
const NIGHT = 46;   // from one of the nine nights' candles to the next: long enough to see what it has done to her
const MARKS = ['', 'tale', 'nine', 'home', 'dead', 'books', 'road', 'town', 'head', 'boot', 'wake'];
export function prologue(from = '', done) {
  const p = G.player, sign = G.banner; if (!p) return; Q = Object.assign(sending(), { clear: true }); L = { seen: 0, on: false, lit: 0, id: '', v: {}, t: 0, ch: 99, hit: 0, had: false }; B = W = null; p.gone = true; G.fade = 0; for (const n of ['prologue', 'velscour_man', 'gatescene']) need(n);
  const at = (x, y) => [G.cam.x + x, G.cam.y + y], C = film(from === 'again' ? again() : script(), {
    long: true, duck: 0.06, tick, world, camera: () => [p.x, p.y + 30],
    cast: { S: { ...STRAKER, at: () => { if (W || !L) return W && W.c !== 'bed_edge' ? [BED[0] + 52, BED[1] - 72] : [p.x, p.y - 62]; const A = lay(); return at(A.px + 108, A.py + 76); }, head: () => (W ? [BED[0] + 40, BED[1] - 72, 26, 26] : null) },
      M: manCast(() => { const A = lay(); return at(clamp(Q && Q.man ? Q.man.x : 160, 100, G.ww - 60), A.fy + 5); }, null, { side: 'down', lean: 0.12, max: 290, pace: 0.68 }),
      V: headCast(Q, () => { const A = lay(), m = mouthOf(A.hx, A.hy, true); return at(m[0] + 6, Math.max(m[1] + 6, A.py + SH + 34)); }, { side: 'right', max: 226, pace: 0.52 }),
      G: { ...GRIBB, side: 'right', max: 220, at: () => { const A = lay(); return Q && Q.head > 0 ? at(mouthOf(A.hx, A.hy, true)[0] + 6, A.my - 12) : at(A.mx + 38, A.my - 34); } } },   // (never over the great face)
    end: () => { Q = L = B = W = null; clean(); p.gone = false; p.face = 1; G.fade = 0; if (sign) { G.banner = sign; sign.t = 0; } if (done) done(); } });
  C.stage = stage; const n = MARKS.indexOf(from); if (n > 0) { let k = 0; C.from = n; while (C.i < C.steps.length && k < n) { const s = C.steps[C.i++]; if (s && s[0] === 'mark') k++; } if (n >= 1) { L.on = true; L.lit = L.seen = 1; Q.man = Object.assign(man('idle'), { x: spot(0.5) }); } if (n >= 9) { Q.man = null; Q.head = Q.lum = 1; } C.t = 0; }
}

// ---- THE SECOND NIGHT (src/night.js): the same lantern, the same man, and a story he would rather not tell. Then the bed again.
function again() {
  const { M, g, S, wait, drop, run } = hands(), n = (G.save.weapons || []).length, nth = (G.save.night && G.save.night.n) || 1, to = (k) => [run(() => goTo(Q.man, spot(k), 'idle', false)), ['till', () => !Q.man || Q.man.to === null, 260]];
  return [
    ['till', () => { need('velscour_man'); need('gatescene'); return need('prologue') && need('velscour_man'); }, 900], wait(30),
    run(() => { Q.man = Object.assign(man('idle'), { x: -34, heel: () => { voice.noise(0.03, 0.16, 900, 300, 2, 'bandpass'); crackle(1); } }); goTo(Q.man, spot(0.42), 'idle', false); }), ['till', () => Q.man.to === null, 420], wait(24),
    M('A LONG, LONG TIME AGO…', 'proud'), g(nth > 1 ? 'IT WAS LAST NIGHT AGAIN, MY LORD.' : 'IT WAS LAST NIGHT, MY LORD.'), run(() => as(Q.man, 'idle', true)), wait(20), M('WHAT WAS?', 'aside', { flip: true }), g('WHEN HE KILLED YOU.'), wait(44),
    M('HE DID NOT KILL ME.', 'talk', { flip: true }), g('HE KILLED YOU FIVE TIMES, MY LORD. I COUNTED THEM IN.'), wait(40), M('…THE BELL HAS STRUCK MIDNIGHT AGAIN, GRIBB. SO NONE OF IT EVER HAPPENED!', 'grand', { flip: false, loud: 1, then: 'grand', hold: 36 }),
    wait(20), g('THEN WHY HAVE WE MOVED ALL THE FURNITURE?'), M('NOT THE FURNITURE! THE MEN! HE KNOWS WHERE EVERY ONE OF THEM WAS STANDING! SO NOW THEY\'RE STANDING SOMEWHERE ELSE!', 'tell', { to: 0.75 }), wait(10), M('AND THEY\'RE STRONGER! AND THEY\'RE ANGRIER! AND I HAVE TAKEN BACK ALL OF HIS TOYS!', 'talk'),
    wait(16), g('HE KEPT THE SWORDS, MY LORD.'), run(() => as(Q.man, 'idle', true)), wait(36), M('…HOW MANY SWORDS?', 'aside', { flip: true, small: true }), g(n > 1 ? 'WE STOPPED COUNTING AT ' + n + '.' : 'ONE. IT\'S A GOOD ONE, THOUGH.'), wait(64),
    ...to(0.1), M('LOCK MY DOOR, GRIBB.', 'aside', { flip: true, small: true }), wait(30),
    ['mark'], run((C) => { C.noSkip = false; Q.man = null; Q.head = 0; Q = null; L = null; B = null; clean(); C.stage = null; C.dark = 1; W = { c: 'bed_sleep', t: 0, boots: [] }; G.fade = 0; }), wait(16), run(() => { sfx('toll'); duck(0.75, 4); }), ['till', (C, t) => { C.dark = clamp(1 - (t - 16) / 70, 0, 1); return t >= 100; }], run((C) => { C.dark = 0; }),
    run(() => lie('bed_wake')), wait(56), run(() => lie('bed_up')), wait(40), run(() => lie('bed_sit')), S('…NO.'), wait(40), S('I ONLY JUST GOT THAT MORNING.'), wait(20),
    drop(104), ['till', () => !W.boots[0] || W.boots[0].still, 160], wait(16), run(() => lie('bed_look')), wait(40), drop(84), ['till', () => !W.boots[1] || W.boots[1].still, 160], wait(50), run(() => lie('bed_sit')), wait(20),
    ['till', (C, t) => { C.dark = t < 10 ? t / 10 : Math.max(0, 2.2 - t / 10); if (t === 11) { lie('bed_edge'); W.boots = []; playerSfx('step'); } return t >= 24; }], wait(16), run(() => { W = null; G.player.gone = false; G.player.face = 1; playerSfx('land'); }), wait(24), S('FINE. I\'LL GO AND FETCH ANOTHER ONE.'),
    ['mark'], wait(10),
  ];
}
