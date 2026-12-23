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
// Try it: ?play=new&prologue   (&prologue=<mark>: tale, home, dead, books, road, town, head, boot, wake). Every word is in script().
import { G, clamp } from './state.js';
import { ART, need, draw, veil, canvasOf, atlasMeta } from './assets.js';
import { sfx, voice, duck } from './audio.js';
import { film, STRAKER } from './cine.js';
import { drawFire } from './hearths.js';
import { slideTone } from './tint.js';
import { GRIBB, sending, sendTick, man, as, goTo, frameAt, evAt, drawMan, manRay, drawHead, mouthOf, manCast, headCast, crackle, ring, wakeBig, fingers, chunk, letGo } from './sending.js';

const SW = 288, SH = 160, FLOOR = 138, BED = [57, 192], INK = '#04030c';                       // a slide; his bed in the room (its left post's foot)
let Q = null, L = null, B = null, W = null;                                                       // the sending; the lantern; the boot; him, waking
const meta = () => (atlasMeta('prologue') || {});
// where everything stands, for this view
function lay() { const bw = Math.ceil(16 / G.view.k), free = G.wh - 2 * bw - SH - 98, px = Math.max(8, G.ww - SW - (G.ww > 560 ? 30 : 8)), py = bw + clamp(Math.round(free / 3), 4, 40); return { bw, px, py, fy: G.wh - bw - 74, mx: 42, my: G.wh - bw + 2, hx: 12, hy: Math.max(bw - 14, G.wh - bw - 268) }; }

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
const HEARTH = { x: 36, y: FLOOR - 4, w: 38, h: 20, rise: 32, halo: 0 };
const chairAnd = (t, c, k) => { pic(t, 'chair', 84, FLOOR); home(t, c, k, 88, FLOOR); };
const PICS = {
  portrait(g) { pic(g, 's_portrait'); live(g, (t) => { const A = ART.atlases.velscour_man; if (!A) return; const k = A.kinds.velscour, n = k.grand.dur.reduce((a, b) => a + b, 0), c = L.t < n ? k.grand : k.idle; draw(t, 'velscour_man', c.frames[frameAt(c, L.t < n ? L.t : L.t - n)], 146, FLOOR - meta().box); }); },
  morning(g, v) {
    const [sx, sy] = meta().sun; pic(g, v.out ? 's_out' : 's_morning'); if (v.hand === undefined) return;
    const h = (t) => pic(t, 'hand_' + Math.round(v.k || 0), sx, sy + Math.round((1 - v.hand) * -150)); if (v.out) live(g, h); else h(g);
    if (v.out) for (let i = 0; i < 9; i++) { const a = ((L.t + i * 17) % 150) / 150; g.fillStyle = a < 0.5 ? '#8a5a30' : '#653c22'; g.fillRect(Math.round(sx + Math.sin(i * 2.4 + a * 5) * (3 + a * 9)), Math.round(sy - a * 74), 3, 2); }   // the wick smokes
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
  climb(g, v) { const c = meta().climb; v.y = v.y === undefined ? c.woods : v.y; const to = c[v.at || 'woods']; v.y += clamp((to - v.y) * 0.09, -5, 5); pic(g, 's_climb', 0, -Math.round(v.y)); },
};
// ---------------------------------------------------------------- the lantern: a slide goes in; the pane; the beam
const slide = (id, v = {}) => { if (!L) return; if (PC && L.id) { OC = OC || canvasOf(SW, SH); const o = OC.getContext('2d'); o.clearRect(0, 0, SW, SH); o.drawImage(PC, 0, 0); } L.had = !!L.id; L.id = id; L.v = v; L.t = 0; L.ch = L.had ? 0 : 99; if (L.had) chunk(); };
function paneArt() {
  PC = PC || canvasOf(SW, SH); if (L.drawn === L.t >> 2 && L.did === L.id) return PC; L.drawn = L.t >> 2; L.did = L.id; const g = PC.getContext('2d'); g.fillStyle = '#170d10'; g.fillRect(0, 0, SW, SH); if (L.id && need('prologue')) PICS[L.id](g, L.v); return PC;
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
  if (Q.head > 0) drawHead(w, Q, A.hx, A.hy, true);
  if (L && L.seen) { const hit = L.hit > 0 ? Math.round(Math.sin(L.hit * 1.7) * L.hit * 0.2) : 0; draw(w, 'prologue', L.lit <= 0 ? 'm_off' : L.ch < 13 && L.had ? 'm_next' : 'm_on', A.mx + hit, A.my); if (L.seen < 1) veil(w, A.mx - 40, A.my - 90, 76, 92, INK, Math.round((1 - L.seen) * 16)); if (L.hit > 0) for (let i = 0; i < 9; i++) { const k = 1 - L.hit / 40, a = i * 0.7 - 2.6; w.fillStyle = i % 3 ? '#ffc23c' : '#fff3a8'; if (k < 0.8) w.fillRect(Math.round(A.mx + 30 + Math.cos(a) * k * 44), Math.round(A.my - 46 + Math.sin(a) * k * 34 + k * k * 40), k < 0.4 ? 2 : 1, 2); } }
  if (B && B.on) { const [x, y] = bootAt(A, B.t / B.n); draw(w, 'prologue', 'boot_' + ((B.t >> 1) & 7), x, y); }
}
const bootAt = (A, t) => { const x0 = A.px + 122, y0 = A.py + 76, x1 = A.mx + 26, y1 = A.my - 50; return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - Math.sin(t * Math.PI) * 26]; };
function tick() {
  if (Q) sendTick(Q); if (L) { L.t++; L.ch++; if (L.on) { L.lit = Math.min(1, L.lit + 0.05); if (G.tick % 9 === 0) voice.noise(0.02, 0.018, 1500, 900, 2, 'bandpass'); } if (L.hit > 0) L.hit--; const v = L.v || {}; if (v.knock > 0) v.knock--; for (const k of ['up', 'ear', 'done']) if (v[k] !== undefined) v[k]++; if (v.shake) v.shake *= 0.985; }
  if (B && B.on) B.t++; if (W) { W.t++; if (W.boot) { const b = W.boot; if (!b.still) { b.v += 0.42; b.y += b.v; b.a++; b.x += b.dx; if (b.y >= BED[1] - 4) { b.y = BED[1] - 4; if (b.v > 2.2) { b.v *= -0.32; b.dx = 0.7; sfx('thud'); G.shake = Math.max(G.shake, 1.4); } else { b.still = true; b.a = 0; } } } } }
}
// him in his bed, and the boot, in the room itself
function world(w, cx, cy) { if (!W || !need('prologue')) return; const A = meta().home[W.c]; if (A) draw(w, 'prologue', A.frames[frameAt(A, W.t)], (W.c === 'bed_edge' ? G.player.x - 8 : BED[0]) - cx, BED[1] - cy); if (W.boot) draw(w, 'prologue', 'boot_' + ((W.boot.a >> 1) & 7), W.boot.x - cx, W.boot.y - 4 - cy); }
const lie = (c) => { W.c = c; W.t = 0; };

// ---------------------------------------------------------------- the tale
function script() {
  const M = (text, c, o = {}) => ['say', 'M', text, { ...o, on: () => { if (o.to !== undefined) goTo(Q.man, spot(o.to), c || 'talk', o.flip ?? false); else as(Q.man, c || 'talk', o.flip ?? Q.man.look); if (o.on2) o.on2(); }, off: () => { if (Q && Q.man) { if (Q.man.to !== null) Q.man.then = o.then || 'idle'; else as(Q.man, o.then || 'idle'); } } }];
  const V = (text, mood = 'calm', o = {}) => ['say', 'V', text, { ...o, on: () => { Q.mood = mood; if (o.loud) ring(Q, o.loud); if (o.on2) o.on2(); } }];
  const g = (text, o) => ['say', 'G', text, o], S = (text, o) => ['say', 'S', text, o], wait = (n) => ['wait', n], run = (fn) => ['do', fn], pic_ = (id, v) => run(() => slide(id, v)), set = (o) => run(() => Object.assign(L.v, o)), knock = run(() => { sfx('knock'); L.v.knock = 8; });
  const there = ['till', () => !Q.man || Q.man.to === null, 260];
  return [
    ['till', () => { need('velscour_man'); need('gatescene'); return need('prologue') && need('velscour_man'); }, 900], wait(40),
    // out of the left of the dark
    run(() => { Q.man = Object.assign(man('idle'), { x: -34, heel: () => { voice.noise(0.03, 0.16, 900, 300, 2, 'bandpass'); crackle(1); } }); goTo(Q.man, spot(0.42), 'idle', false); }), ['till', () => Q.man.to === null, 420], wait(50),
    M('A LONG, LONG TIME AGO…', 'proud'), g('TWO HUNDRED YEARS, MY LORD.'), run(() => as(Q.man, 'idle', true)), wait(34), M('…THAT IS LONG, GRIBB.', 'aside', { flip: true, small: true }), wait(10),
    M('A LONG, LONG TIME AGO! A GREAT AND TERRIBLE SORCERER STRETCHED OUT HIS HAND, AND PUT OUT THE DAWN!', 'grand', { flip: false, loud: 1, then: 'grand' }), wait(46), M('…GRIBB. THE PICTURES.', 'aside', { flip: true, small: true }),
    // the other machine
    run(() => { L.seen = 0.01; sfx('tick'); }), ['till', (C, t) => { L.seen = Math.min(1, t / 20); return t >= 26; }], run(() => { sfx('tick'); voice.noise(0.05, 0.3, 2400, 800, 4, 'bandpass'); sfx('candle'); L.on = true; slide('portrait'); }), wait(44),
    ['mark'], run(() => { L.seen = 1; L.on = true; if (!L.id) slide('portrait'); }),
    M('YES! LIKE THAT!', 'tell', { to: 1.1, loud: 1, hold: 24 }), there, M('…WHAT IS THAT, UNDER MY FEET?', 'aside'), g('THE BOX, MY LORD.'), wait(24), M('NEXT.', 'huff', { then: 'huff' }),
    pic_('morning'), wait(30), M('THIS WAS A MORNING. THEY CAME EVERY DAY. THERE WAS NO STOPPING THEM.', 'tell', { to: 0.3 }),
    set({ hand: 0, k: 0 }), ['till', (C, t) => { L.v.hand = 1 - (1 - Math.min(1, t / 46)) ** 2; return t >= 56; }], M('UNTIL SOMEBODY DID.', 'proud', { hold: 24 }),
    ['till', (C, t) => { L.v.k = Math.min(3, t / 9); return t >= 30; }], run(() => { L.v.hand = 1; L.v.k = 3; L.v.out = 1; duck(0, 0.05); voice.noise(0.5, 0.26, 4200, 700, 1.5, 'bandpass'); sfx('candle'); G.shake = 3; }), wait(70), ['till', (C, t) => { L.v.hand = Math.max(-0.2, 1 - t / 40); duck(0.06, 1); return t >= 44; }],
    M('OUT! LIKE A CANDLE! AND THERE HAS NOT BEEN ONE SINCE!', 'grand', { loud: 1 }), M('NOBODY THANKED ME.', 'huff', { then: 'huff' }), wait(14),
    // his house
    ['mark'], pic_('lake'), wait(20), M('AND IN THE DARK THAT CAME AFTER, BESIDE A COLD LAKE, IN A COLD HOUSE, THERE LIVED ONE LORD STRAKER.', 'tell', { to: 0.9 }),
    M('LORD OF WHAT, YOU ASK? A LAKE, A ROOF, AND FOUR THOUSAND BOOKS.', 'talk', { to: 0.2, flip: false }), M('HE HAD READ THEM ALL. AND ALL THE OLD ONES HAD THE SAME WORD IN THEM, AND THERE WAS NOBODY LEFT WHO COULD TELL HIM WHAT IT WAS.', 'talk', { to: 1.25 }), there,
    g('WHAT WORD, MY LORD?'), M('…MORNING.', 'sigh', { small: true, then: 'sigh' }), wait(56), M('VERY OVERRATED. I WAS THERE FOR SEVERAL.', 'talk'),
    // his dead
    ['mark'], pic_('garden'), wait(16), M('NOW! WITH NO MORNING TO LIE DOWN FOR, THE DEAD GET UP. IT IS ONE OF MY BETTER TOUCHES.', 'tell', { to: 0.3 }), M('AND WHEN THE DEAD GET UP, THEY GO HOME.', 'talk', { to: 0.75 }), wait(40),
    pic_('hall'), wait(40), M('HIS WERE BURIED AT THE BOTTOM OF THE GARDEN. THEY HAD NOT FAR TO WALK.', 'talk'), wait(20),
    knock, wait(17), knock, wait(17), knock, set({ ear: 0 }), wait(60), g('…THEY KNOCKED, MY LORD?', { small: true }), M('…SO I AM TOLD.', 'sigh', { small: true, then: 'sigh' }), wait(20),
    set({ up: 0 }), wait(200), run(() => { duck(0, 0.6); }), ['till', (C, t) => { L.on = false; L.lit = Math.max(0.001, 1 - t / 40); return t >= 80; }],
    run(() => { slide('graves'); L.ch = 99; }), wait(30), run(() => { L.on = true; }), wait(110), M('HE PUT THEM BACK HIMSELF. PROPERLY. IT TOOK HIM ALL NIGHT.', 'sigh', { small: true, then: 'sigh' }), set({ done: 0 }), wait(60), M('…IT IS ALWAYS ALL NIGHT.', 'sigh', { small: true, then: 'sigh' }), wait(50),
    g('SHALL I CHANGE THE SLIDE, MY LORD?', { small: true }), M('YES. QUICKLY.', 'idle', { small: true }), run(() => duck(0.06, 1)),
    // his books
    ['mark'], run(() => { L.on = true; L.lit = 1; slide('books'); }), wait(18), M('ANY SANE MAN WOULD HAVE TAKEN TO DRINK! THIS ONE WENT INDOORS, AND LOOKED UP WHOSE FAULT IT WAS!', 'tell', { to: 0.2, loud: 1 }), pic_('page'), wait(24),
    M('AND THERE I WAS! PAGE NINE HUNDRED AND FOUR! WITH AN ILLUSTRATION!', 'grand', { to: 1.2, loud: 1 }), there, wait(46), g('THEY HAVE PUT THE BOX IN, MY LORD.'), wait(30), M('NEXT!', 'stamp', { loud: 2, hold: 30 }),
    // the road
    ['mark'], pic_('road'), wait(20), M('SO HE PUT ON HIS COAT, AND HE WALKED EAST, TO KILL ME. ME! WHAT DID I EVER DO TO HIM?', 'talk', { to: 0.3 }), g('THE DAWN, MY LORD. AND HIS FAMILY.'), M('APART FROM THAT!', 'stamp', { loud: 1, hold: 34 }),
    M('FORTY LEAGUES OF THE HUNGRY DEAD, AND HE DID NOT EVEN LOSE HIS PLACE.', 'talk', { to: 1.9, flip: true }), there, wait(40),
    // Bellmourn
    ['mark'], pic_('town'), wait(16), M('WHICH BRINGS US TO BELLMOURN. THE LAST TOWN WITH A LIGHT ON. ONE BELL, ONE INN, AND A WALL THAT I COULD STEP OVER.', 'tell', { to: 0.4 }), g('WITH THE BOX, MY LORD.'), wait(20), M('…WITH THE BOX.', 'huff', { then: 'huff', small: true }), wait(20),
    pic_('bed'), wait(20), M('HE TOOK A ROOM. ONE NIGHT, PAID IN ADVANCE. AND HE SAID TO THE INNKEEPER: WAKE ME AT DAWN.', 'talk', { to: 0.9 }), wait(20), M('HA! WAKE ME! AT DAWN! OH, THAT IS THE BEST PART!', 'laugh', { loud: 1, then: 'laugh' }), wait(30),
    g('HOW LONG HAS HE BEEN THERE, MY LORD?'), M('ONE NIGHT, GRIBB! IT HAS ONLY EVER BEEN ONE NIGHT! THAT IS THE JOKE!', 'laugh', { loud: 1 }), g('HARD ON THE INNKEEPER, MY LORD.'), wait(26),
    // a larger face
    ['mark'], run(() => { if (L.id !== 'bed') slide('bed'); L.on = true; L.lit = 1; }), M('BUT THE END OF A TALE LIKE THIS WANTS A LARGER FACE.', 'proud', { to: 0.4 }), there, run(() => as(Q.man, 'snap', false)), ['till', () => !Q.man || Q.man.t > 200 || evAt(Q.man) === 'snap', 120],
    run(() => { fingers(); G.shake = 4; if (Q.man) Q.man.out = 0.01; duck(0, 0.05); }), ['till', (C, t) => { if (Q.man) Q.man.out = t / 7; return t >= 7; }], run(() => { Q.man = null; Q.mood = 'hard'; }), wait(12), run(wakeBig), ['till', (C, t) => { Q.head = Math.min(1, t / 26); if (t % 6 === 0) crackle(); return t >= 34; }], run(() => { Q.man = null; Q.head = 1; duck(0.06, 0.6); }),
    V('THERE! NOW, WHERE WAS I?', 'hard', { loud: 2 }), g('BELLMOURN, MY LORD.'), pic_('climb'), wait(16),
    V('BEYOND BELLMOURN, THE WOODS!', 'calm', { hold: 14 }), set({ at: 'city' }), V('BEYOND THE WOODS, PHOBOS, WHICH IS ON FIRE!', 'calm', { loud: 1, hold: 14 }), set({ at: 'castle' }), V('AND OVER PHOBOS, MY CASTLE! ELEVEN HUNDRED ROOMS, AND SOMETHING HORRIBLE IN EVERY ONE!', 'hard', { loud: 1 }),
    g('ONE OF THEM IS THE LINEN CUPBOARD, MY LORD.'), V('ESPECIALLY THE LINEN CUPBOARD!', 'rage', { loud: 2 }), wait(20),
    V('AND HE MEANS TO CLIMB IT. ALL OF IT. ONE MAN, ONE COAT, AND A SCARF.', 'calm'), pic_('morning'), V('BECAUSE HE READ ABOUT A MORNING ONCE, AND HE WOULD LIKE TO SEE ONE.', 'calm'), wait(70),
    V('…I REMEMBER THE LAST ONE.', 'shut', { small: true }), wait(50), V('HE WOULD NOT CARE FOR IT.', 'calm', { small: true }), wait(20),
    // and the last picture wakes up
    ['mark'], run(() => { if (Q.man) Q.man = null; Q.head = 1; L.on = true; L.lit = 1; slide('bed'); }), wait(24),
    V('SO SLEEP, STRAKER! SLEEP! NOBODY IS COMING TO WAKE YOU! THERE WILL NEVER BE ANOTHER MORNING!', 'rage', { loud: 2, hold: 8, on2: () => { L.v.shake = 1.4; } }), V('HA HA HA HA HA HA HA—', 'rage', { loud: 2, cut: true, on2: () => { L.v.shake = 2.6; } }),
    run(() => { Object.assign(L.v, { c: 'wake', ct: L.t, shake: 0 }); Q.mood = 'hard'; duck(0, 0.05); }), wait(70), g('MY LORD. YOU HAVE WOKEN HIM.', { small: true }), V('…WHAT?', 'hard', { small: true, hold: 16 }), run(() => { Object.assign(L.v, { c: 'up', ct: L.t }); }), wait(56), run(() => Object.assign(L.v, { c: 'sit', ct: L.t })), wait(40),
    V('HE CANNOT SEE ME. IT IS A PICTURE.', 'hard', { small: true }), wait(34), V('…GRIBB. IT IS A PICTURE?', 'shut', { small: true }), wait(20), S('SOME OF US ARE TRYING TO SLEEP.'), run(() => Object.assign(L.v, { c: 'look', ct: L.t })), wait(64),
    run(() => Object.assign(L.v, { c: 'throw', ct: L.t })), wait(8), run(() => { B = { on: true, t: 0, n: 30 }; sfx('swing'); }), ['till', (C, t) => { Q.tear = B.t > 12 && B.t < 26 ? 0.55 : 0; if (B.t === 13) { crackle(5); Q.mood = 'shut'; } return B.t >= B.n; }],
    run(() => { B = null; Q.tear = 0; Q.mood = 'hard'; L.on = false; L.lit = 0; L.hit = 40; G.shake = 7; sfx('clang'); voice.noise(0.4, 0.3, 6200, 2400, 3, 'bandpass'); voice.tone('triangle', 2600, 900, 0.3, 0.1); voice.noise(0.2, 0.2, 4200, 1800, 5, 'bandpass', 0.22); voice.noise(0.2, 0.14, 5200, 2000, 5, 'bandpass', 0.4); }), wait(70),
    V('…GRIBB? WHAT WAS THAT?', 'hard', { small: true }), g('A BOOT, MY LORD.'), V('IT WAS A PICTURE!', 'rage', { loud: 2 }), g('IT WAS A VERY GOOD PICTURE, MY LORD.'), wait(16), ['till', (C, t) => { Q.shut = Math.min(1, t / 14); if (t === 1) { sfx('glint'); voice.tone('sawtooth', 620, 40, 0.34, 0.2); voice.noise(0.3, 0.32, 5200, 300, 2, 'bandpass'); } if (t > 14) Q.head = 0; return t >= 60; }],
    // the Tolling Bell
    ['mark'], run((C) => { Q.man = null; Q.head = 0; Q = null; L = null; B = null; clean(); C.stage = null; C.dark = 1; W = { c: 'bed_sleep', t: 0, boot: null }; G.fade = 0; }), wait(20), run(() => { sfx('toll'); duck(0.75, 4); }), ['till', (C, t) => { C.dark = clamp(1 - (t - 20) / 90, 0, 1); return t >= 150; }], run((C) => { C.dark = 0; }),
    run(() => lie('bed_wake')), wait(76), run(() => lie('bed_up')), wait(44), run(() => lie('bed_sit')), S('…I DREAMT THAT SOMEBODY WAS SHOUTING.'), wait(26),
    run(() => { W.boot = { x: BED[0] + 104, y: BED[1] - 150, v: 1, a: 0, dx: 0, still: false }; }), ['till', () => W.boot.still, 160], wait(24), run(() => lie('bed_look')), wait(80), run(() => lie('bed_sit')), S('…HM.', { small: true }), wait(14),
    ['till', (C, t) => { C.dark = t < 10 ? t / 10 : Math.max(0, 2.2 - t / 10); if (t === 11) { lie('bed_edge'); W.boot = null; sfx('step'); } return t >= 24; }], wait(20), run(() => { W = null; G.player.gone = false; G.player.face = 1; sfx('land'); }), wait(30), S('STILL NO MORNING.'), wait(20), S('TONIGHT, THEN.'),
    ['mark'], wait(10),
  ];
}
const spot = (k) => { const A = lay(), a = 104, b = Math.max(a + 60, A.px + 8); return Math.round(a + (b - a) * k); };   // where he stands: 0 by the machine, 1 at the edge of the picture

// begun as the journey is (src/main.js start). from: a mark to begin at, for trying it
const MARKS = ['', 'tale', 'home', 'dead', 'books', 'road', 'town', 'head', 'boot', 'wake'];
export function prologue(from = '', done) {
  const p = G.player, sign = G.banner; if (!p) return; Q = sending(); L = { seen: 0, on: false, lit: 0, id: '', v: {}, t: 0, ch: 99, hit: 0, had: false }; B = W = null; p.gone = true; G.fade = 0; for (const n of ['prologue', 'velscour_man', 'gatescene']) need(n);
  const at = (x, y) => [G.cam.x + x, G.cam.y + y], C = film(script(), {
    duck: 0.06, tick, world, camera: () => [p.x, p.y + 30],
    cast: { S: { ...STRAKER, at: () => { if (W || !L) return W && W.c !== 'bed_edge' ? [BED[0] + 52, BED[1] - 72] : [p.x, p.y - 62]; const A = lay(); return at(A.px + 108, A.py + 76); }, head: () => (W ? [BED[0] + 40, BED[1] - 72, 26, 26] : null) },
      M: manCast(() => { const A = lay(); return at(clamp(Q && Q.man ? Q.man.x : 160, 100, G.ww - 60), A.fy + 5); }, null, { side: 'down', lean: 0.12, max: 290, pace: 0.68 }),
      V: headCast(Q, () => { const A = lay(), m = mouthOf(A.hx, A.hy, true); return at(m[0] + 6, Math.max(m[1] + 6, A.py + SH + 34)); }, { side: 'right', max: 226, pace: 0.52 }),
      G: { ...GRIBB, side: 'right', max: 220, at: () => { const A = lay(); return at(A.mx + 38, A.my - 34); } } },
    end: () => { Q = L = B = W = null; clean(); p.gone = false; p.face = 1; G.fade = 0; if (sign) { G.banner = sign; sign.t = 0; } if (done) done(); } });
  C.stage = stage; const n = MARKS.indexOf(from); if (n > 0) { let k = 0; C.from = n; while (C.i < C.steps.length && k < n) { const s = C.steps[C.i++]; if (s && s[0] === 'mark') k++; } if (n >= 1) { L.on = true; L.lit = L.seen = 1; Q.man = Object.assign(man('idle'), { x: spot(0.5) }); } if (n >= 8) { Q.man = null; Q.head = 1; } C.t = 0; }
}
