// The Gallery of Mirrors' glasses, from the lists its painter bakes beside the picture (tools/art/castle/mirrors.mjs). Drawn on the room's back wall, behind
// its floors, stairs and everyone, and not felt by the game. `air.glass`:
//   mir  [x, y, w, h, sh, kind, veil]   a glass, its middle and its foot; sh 'r' square, 'o' oval, 'a0.72' a pointed arch and its point; veil: what of it is
//                                       hidden, [x, y, w, h] by fours. What it does with him, kind: true (he is in it); late (he was: half a second gone);
//                                       turn (the wrong way about: he comes to meet himself), turnlate; look (true, until he stands still: then it turns
//                                       its head to him); deep (glass in glass: again, further in); none (he is not in it at all)
//   shd  [x0, y0, x1, y1, w, h]         the smoked panes, w by h: something keeps pace with him on the far side of them
//   eye  [x0, y, x1, S]                 a sitter's two eyes, S px to the painter's one: they go with him
// `air.twink`: points on cut glass, a list a chandelier, that catch the light. `air.view` [x, y, r]: the camera's disc: clouds go over in it, upside down.
// `air.flats` [picture, x, y, top, amp, phase]: the stage's sky and sea, hung on their ropes (the pack glassair).
import { G } from './state.js';
import { ART, need } from './assets.js';
const { sin, floor, round, min, max, abs, sqrt, PI } = Math, TAU = 2 * PI, mod = (a, b) => ((a % b) + b) % b, hash = (a, b = 0) => { const v = sin(a * 127.1 + b * 311.7) * 43758.5453; return v - floor(v); };
const motion = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)');
const W = 150, H = 146, FX = 75, FY = 118, N = 14, EV = 3;   // his picture in the silver, and the last fourteen of them, one every third tick: forty ticks
const TINT = 'rgba(58,58,132,0.42)', NIGHT = '#0d0c1c', ROPE = ['#3a3040', '#6a5a5e'];
let now = null, past = null, at = [], stamp = -1, still = 0, room = null, lx = 0, ly = 0;
const cv = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return { c, g: c.getContext('2d') }; };
const box = (g, c, x, y, w, h) => { g.fillStyle = c; g.fillRect(x, y, w, h); };
// he is drawn once a tick, off to one side, and dipped in the glass's own colour
function catchHim(paint) {
  const p = G.player; if (stamp === G.tick) return; stamp = G.tick; now ||= cv(W, H); const g = now.g, td = p.td; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); paint(g, round(p.x) - FX, round(p.y) - FY); p.td = td; g.globalCompositeOperation = 'source-atop'; box(g, TINT, 0, 0, W, H); g.globalCompositeOperation = 'source-over';
  if (room !== G.roomId) { room = G.roomId; at = []; still = 0; } still = abs(p.x - lx) + abs(p.y - ly) < 0.4 ? still + 1 : 0; lx = p.x; ly = p.y;
  if (G.tick % EV === 0) { past ||= cv(W * 7, H * 2); const k = floor(G.tick / EV) % N, x = (k % 7) * W, y = floor(k / 7) * H; past.g.clearRect(x, y, W, H); past.g.drawImage(now.c, x, y); at[k] = { x: round(p.x), y: round(p.y), t: G.tick }; } }
const then = (ago) => { const k = mod(floor((G.tick - ago) / EV), N), q = at[k]; return q && G.tick - q.t <= ago + EV * 2 ? { x: q.x, y: q.y, c: past.c, sx: (k % 7) * W, sy: floor(k / 7) * H } : null; };
const here = () => ({ x: round(G.player.x), y: round(G.player.y), c: now.c, sx: 0, sy: 0 });
const show = (g, q, x, y, flip) => { if (!flip) { g.drawImage(q.c, q.sx, q.sy, W, H, round(x) - FX, round(y) - FY, W, H); return; } g.save(); g.translate(round(x), 0); g.scale(-1, 1); g.drawImage(q.c, q.sx, q.sy, W, H, -FX, round(y) - FY, W, H); g.restore(); };
function shape(g, X, Y, w, h, sh) { g.beginPath(); const a = X - w / 2, b = X + w / 2; if (sh === 'r') g.rect(a, Y - h, w, h); else if (sh === 'o') g.ellipse(X, Y - h / 2, w / 2, h / 2, 0, 0, TAU); else { const R = w * +sh.slice(1), s = Y - h + sqrt(max(0, R * R - (R - w / 2) ** 2)), q = Math.acos(min(1, max(-1, (R - w / 2) / R))); g.moveTo(a, Y); g.lineTo(a, s); g.arc(a + R, s, R, PI, PI + q); g.arc(b - R, s, R, -q, 0); g.lineTo(b, Y); g.closePath(); } g.clip(); }
const K = {
  mir(g, [x, y, w, h, sh, kind, veil], cx, cy) {
    const p = G.player, X = x - cx, Y = y - cy; if (kind === 'none' || G.hideHim || X < -w || X > G.ww + w || Y < -4 || Y - h > G.wh || abs(p.y - 40 - (y - h / 2)) > h / 2 + 110) return; const turn = kind.startsWith('turn'), q = kind.endsWith('late') ? then(36) : here(); if (!q) return; const px = turn ? 2 * x - q.x : q.x + 26, d = turn ? 16 : 19; if (abs(px - x) > w / 2 + 60) return;
    g.save(); shape(g, X, Y, w, h, sh); if (veil && veil.length) { g.beginPath(); g.rect(X - w, Y - h - 20, w * 2, h + 40); for (const [a, b, c, e] of veil) g.rect(a - cx, b - cy, c, e); g.clip('evenodd'); }
    const looks = kind === 'look' && still > 110 && !motion?.matches; g.globalAlpha = 0.92; show(g, q, px - cx, q.y - d - cy, turn || (looks && p.face > 0)); if (kind === 'deep') { g.globalAlpha = 0.5; show(g, q, x + (px - x) * 0.45 - cx, q.y - 34 - cy); }
    if (looks && still > 150) { g.globalAlpha = 1; const e = round(px - cx) + (p.face > 0 ? -4 : 1), f = round(q.y - d - cy) - 56; box(g, '#e8604c', e, f, 1, 2); box(g, '#e8604c', e + 3, f, 1, 2); } g.restore(); },
  shd(g, [x0, y0, x1, y1, w, h], cx, cy, t) {
    if (G.hideHim) return; const p = G.player, q = then(27); if (!q) return; const s = shade(q), X = q.x - 44, Y = q.y - 24, i0 = floor((X - 50 - x0) / w), j0 = floor((Y - 110 - y0) / h); g.save(); g.beginPath(); for (let i = i0; i < i0 + 4; i++) for (let j = max(0, j0); j < min(4, j0 + 4); j++) { const a = 16 + i * w + 3; if (a > x0 - 10 && a + w - 6 < x1 + 6) g.rect(a - cx, y0 + j * h + 3 - cy, w - 6, h - 6); } g.clip(); g.globalAlpha = 0.94; g.drawImage(s, round(X) - FX - cx, round(Y) - FY - cy); if (still > 130 && !motion?.matches && mod(t, 190) > 9) { g.globalAlpha = 1; const e = round(X - cx) + (p.face > 0 ? 1 : -6), f = round(Y - cy) - 57; box(g, '#f2a93c', e, f, 2, 1); box(g, '#f2a93c', e + 4, f, 2, 1); } g.restore(); },
  eye(g, [x0, y, x1, S], cx, cy) { const X = (x0 + x1) / 2 - cx, Y = round(y - cy); if (X < -20 || X > G.ww + 20 || Y < 0 || Y > G.wh || G.hideHim) return; const u = (G.player.x - cx - X) / 90, k = u < -0.4 ? -1 : u > 0.4 ? 1 : 0, w = max(3, round(1.9 * S)), h = max(1, round(0.9 * S)), q = max(1, round(0.8 * S)); for (const a of [x0, x1]) { const L = round(a - cx - w / 2); box(g, '#d8cbb8', L, Y, w, h); box(g, '#1a1024', L + (k < 0 ? 0 : k ? w - q : floor((w - q) / 2)), Y, q, h); } },
};
let sh0 = null; const shade = (q) => { sh0 ||= cv(W, H); const g = sh0.g; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, W, H); g.drawImage(q.c, q.sx, q.sy, W, H, 0, 0, W, H); g.globalCompositeOperation = 'source-atop'; box(g, NIGHT, 0, 0, W, H); return sh0.c; };
// what goes over in the camera's picture: clouds, a skein of crows, all of it hung by its feet
const CLOUD = [[[-26, 0, 52, 4], [-20, 4, 38, 4], [-10, 8, 22, 3]], [[-18, 0, 40, 3], [-12, 3, 26, 4], [-4, 7, 12, 2]]];
function view(g, [x, y, r], cx, cy, t) { const X = round(x - cx), Y = round(y - cy); if (X < -r || X > G.ww + r || Y < -r || Y > G.wh + r) return; g.save(); g.beginPath(); g.arc(X, Y, r - 3, 0, TAU); g.clip(); for (let i = 0; i < 4; i++) { const u = mod(t * (0.035 + i * 0.011) + i * 71, r * 2 + 110) - r - 55, v = 26 + ((i * 19) % 38); for (const [a, b, w, h] of CLOUD[i & 1]) box(g, b > 3 ? '#8884c4' : '#6a68ac', X - round(u) + a, Y + v + b, w, h); } const m = floor(t / 700), u = mod(t, 700) * 0.4 - r - 30; if (hash(m, 5) > 0.3) for (let i = 0; i < 5; i++) { const bx = X + round(u - i * 7), by = Y + 14 + abs(i - 2) * 3 + round(6 * hash(m)), f = (floor(t / 7) + i) & 1; box(g, NIGHT, bx, by, 1, 1); box(g, NIGHT, bx - 2, by + (f ? 1 : -1), 2, 1); box(g, NIGHT, bx + 1, by + (f ? 1 : -1), 2, 1); } g.restore(); }
const twink = (g, L, n, cx, cy, t) => { const m = L.length >> 1; if (!m) return; const X0 = L[0] - cx; if (X0 < -200 || X0 > G.ww + 200) return; for (let i = 0; i < 3; i++) { const T = 34 + i * 9, k = floor(t / T + i * 0.37 + n * 0.21), u = (t / T + i * 0.37 + n * 0.21 - k) * T; if (u > 11) continue; const j = floor(hash(k, i + n * 7) * m) * 2, x = round(L[j] - cx), y = round(L[j + 1] - cy), r = u < 3 || u > 8 ? 1 : 2; box(g, '#c9cfe8', x - r, y, r * 2 + 1, 1); box(g, '#c9cfe8', x, y - r, 1, r * 2 + 1); box(g, '#f4f1e4', x, y, 1, 1); } };
function flats(g, L, cx, cy, t) { if (!need('glassair')) return; const A = ART.atlases.glassair; A.used = performance.now(); L.forEach(([k, x, y, top, amp, ph], i) => { const f = A.frames[k]; if (!f) return; const u = sin(t / (150 + i * 23) + ph), v = u * u * u, X = round(x - cx + (k === 'wave' ? 14 * sin(t / 70 + ph) : 0)), Y = round(y - cy + amp * v), a = max(0, round(top - cy)), b = Y - f.oy + 3; if (X < -130 || X > G.ww + 130 || Y < -60 || b - 60 > G.wh) return; if (b > a) for (const s of [-1, 1]) { const r = X + s * round(f.w * 0.3); box(g, ROPE[0], r, a, 2, b - a); box(g, ROPE[1], r, a, 1, b - a); } g.drawImage(A.img, f.x, f.y, f.w, f.h, X - f.ox, Y - f.oy, f.w, f.h); }); }
// (paint: src/player.js drawPlayer, handed in: the world lets this file's pictures go, and must not wait on his)
export function drawGlass(g, cx, cy, paint) {
  const A = G.art?.air; if (!A || !(A.glass || A.twink || A.view || A.flats)) return; const t = motion?.matches ? 0 : G.tick; if (A.glass) { if (!G.hideHim && G.player) catchHim(paint); for (const q of A.glass) K[q[0]]?.(g, q.slice(1), cx, cy, t); }
  if (A.view) view(g, A.view, cx, cy, t); if (A.flats) flats(g, A.flats, cx, cy, t); if (!motion?.matches && A.twink) A.twink.forEach((q, n) => { if (!q.front) twink(g, q, n, cx, cy, t); }); }
// (his likenesses are let go with the last room that had a glass in it: docs/MEMORY.md)
export const dropGlass = () => { for (const q of [now, past, sh0]) if (q) q.c.width = q.c.height = 0; now = past = sh0 = null; at = []; stamp = -1; };
