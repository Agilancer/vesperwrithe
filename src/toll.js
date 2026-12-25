// What a bell sends out: a ring that goes from it through air and stone alike, and does its work on every foe as it passes.
//   rouse   red, the Bell-ringer's (src/foes/redo/bellringer.js): whoever hears it goes a quarter faster, and rung twice a third,
//           for ROUSE ticks (e.redT, e.redN: src/foes.js lets it take a tick over again). A little red bell hangs over its head
//   stun    gold, a bell he has struck (`bell` in src/gins.js), or the ringer's own rack coming down on him: whoever hears it
//           stands stock still and hums for STUN ticks (e.stun, e.numb), and forgets that it was in a hurry. A lamp on a rope
//           that it passes is shaken loose (`drop` in src/gins.js reads G.tolls)
// A lord hears no bells but his own.
import { G } from './state.js';
import { sfx } from './audio.js';
import { ART } from './assets.js';

export const ROUSE = 420, STUN = 110, PACE = 5.2;
const { round, sqrt, floor, max, min, hypot, sin, cos, PI } = Math, INK = '#140d1f';
const TONES = { rouse: ['#ff7a6a', '#c23b3b', '#5e0818'], stun: ['#fff7d6', '#ffd84a', '#8a5a1e'] };
export const reset = () => { G.tolls = []; };
export function tollOut(x, y, kind, R = 190, by = null) { (G.tolls ||= []).push({ x, y, kind, R, by, r: 6, t: 0, met: new Set() }); if (G.tolls.length > 6) G.tolls.shift(); sfx(kind === 'stun' ? 'bellgold' : 'bellred'); }
export const numb = (e, n = STUN) => { if (e.boss || e.dead || e.dying) return false; e.stun = max(e.stun || 0, n); e.numb = e.stun; e.redT = 0; e.redN = 0; return true; };
function hear(q, e) {
  if (e === q.by || e.boss || e.dead || e.dying || e.untargetable) return;
  if (q.kind === 'stun') { numb(e); e.awake = true; return; }
  if (e.harmless && e.kind === 'bellringer') return; e.redN = e.redT > G.tick ? min(2, (e.redN || 1) + 1) : 1; e.redT = G.tick + ROUSE;
}
export function stepTolls() {
  const L = G.tolls; if (!L || !L.length) return;
  for (const q of L) { q.t++; q.r = min(q.R, q.r + PACE * (1 - 0.45 * (q.r / q.R))); for (const e of G.enemies) if (!q.met.has(e) && hypot(e.x - q.x, e.y - 24 - q.y) < q.r + 6) { q.met.add(e); hear(q, e); } if (q.r >= q.R - 0.5) q.out = (q.out || 0) + 1; }
  G.tolls = L.filter((q) => !(q.out > 6));
}
// ---- what is seen of it: two broken rings, the second in the wake of the first, thinning as they go
function ring(c, x, y, r, w, col, skip) {
  const H = G.wh || 360, W = G.ww || 640; c.fillStyle = col; const r0 = max(0, r - w);
  for (let j = max(-floor(r), -y); j <= min(floor(r), H - y); j++) {
    const a = sqrt(max(0, r * r - j * j)), b = Math.abs(j) < r0 ? sqrt(r0 * r0 - j * j) : 0, k = floor((j + 1000) / skip) & 1, n = max(1, round(a - b)); if (k && skip < 90) continue;
    if (n > 9) { for (let i = round(b); i < a; i += 9) { const l = min(5, round(a) - i); if (l > 0) { if (x + i < W) c.fillRect(x + i, y + j, l, 1); if (x - i > 0) c.fillRect(x - i - l, y + j, l, 1); } } continue; }
    if (x + round(b) < W) c.fillRect(x + round(b), y + j, n, 1); if (x - round(b) - n > -n) c.fillRect(x - round(b) - n, y + j, n, 1);
  }
}
// the little bell over a hurried head: its rows as [from, how long], light from the left, inked round its own shape
const BELL = [[3, 3], [2, 5], [2, 5], [2, 5], [2, 5], [1, 7], [0, 9]];
function mark(c, x, y, d) {
  c.fillStyle = INK; BELL.forEach(([a, n], j) => c.fillRect(x + a - 1, y + j, n + 2, 1)); c.fillRect(x + 3, y - 2, 3, 2); c.fillRect(x - 1, y + 7, 11, 1); c.fillRect(x + 2 + d, y + 8, 5, 2);
  const T = TONES.rouse; c.fillStyle = T[0]; c.fillRect(x + 4, y - 1, 1, 1); BELL.forEach(([a, n], j) => { c.fillStyle = T[1]; c.fillRect(x + a, y + j, n, 1); c.fillStyle = T[0]; c.fillRect(x + a, y + j, j > 5 ? 5 : 2, 1); c.fillStyle = T[2]; c.fillRect(x + a + n - 1, y + j, 1, 1); }); c.fillStyle = T[0]; c.fillRect(x + 3 + d, y + 8, 3, 1);
}
export function drawTolls(c, cx, cy, headOf) {
  for (const q of G.tolls || []) {
    const T = TONES[q.kind], x = round(q.x - cx), y = round(q.y - cy), u = q.r / q.R; if (q.out && q.t & 1) continue; const w = u < 0.8 ? 2 : 1, skip = u < 0.5 ? 99 : u < 0.8 ? 7 : 4;
    ring(c, x, y, q.r + 1, 1, INK, skip); ring(c, x, y, q.r - w, 1, INK, skip); ring(c, x, y, q.r, w, T[u < 0.8 ? 0 : 1], skip); if (q.r > 22) ring(c, x, y, q.r - 9, 1, T[u < 0.6 ? 1 : 2], 5);
  }
  for (const e of G.enemies) {
    if (e.dead || e.dying || !e.fam || !ART.atlases[e.atlas]) continue; const x = round(e.x - cx); if (x < -20 || x > (G.ww || 640) + 20) continue;
    if (e.numb > 0 && e.stun > 0) { if (e.numb < 30 && (e.numb >> 2) & 1) continue; const y = round(e.y - headOf(e) - cy) - 7; for (let i = 0; i < 3; i++) { const a = G.tick * 0.12 + (i * PI * 2) / 3, sx = x + round(cos(a) * 11), sy = y + round(sin(a) * 3), k = TONES.stun[sin(a) < 0 ? 2 : 1]; c.fillStyle = k; c.fillRect(sx - 1, sy, 3, 1); c.fillRect(sx, sy - 1, 1, 3); if (sin(a) >= 0) { c.fillStyle = TONES.stun[0]; c.fillRect(sx, sy, 1, 1); } } }
    else if (e.redT > G.tick && !(e.redT - G.tick < 60 && (G.tick >> 2) & 1)) {   // the bell over its head, rocking; two strokes at its side for a second ringing
      const y = round(e.y - headOf(e) - cy) - 15; mark(c, x - 4, y, [0, 1, 0, -1][(G.tick >> 2) & 3]);
      if (e.redN > 1) { c.fillStyle = TONES.rouse[0]; for (const q of [-8, 8]) { c.fillStyle = INK; c.fillRect(x + q - 1, y, 3, 6); c.fillStyle = TONES.rouse[0]; c.fillRect(x + q, y + 1, 1, 4); } }
    }
  }
}
