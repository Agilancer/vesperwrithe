// Tracking marks: while a scenario runs (src/scenario.js scenMarks), everything he still has to deal with is marked. On
// screen, a small chevron bobs over it; off screen, an arrow stands at the edge of the view and points at it, its tip
// held inside the safe margins and its body kept off the HUD, the minimap, the notice and the banner, the phone's stick
// and keys, and his own feet. Arrows that come close together on one edge merge into one with a count beside it.
// Two kinds, told apart by colour AND shape: KILL (a foe) a solid red barb; DO (a thing to reach, light, ring, break or
// keep) a hollow gold point with a dot at its heart (over the thing itself, a gold lozenge). The one that matters
// most (the hunted man, the warded one, the king that comes last) has a larger arrow, and a second barb over his head,
// and is never merged into a crowd.
// Shapes are drawn in code on the HUD canvas, in its own pixels, from the master ramps: the eight ways are each their
// own raster (a 90-degree point: the cardinals have 45-degree flanks, the diagonals axis-aligned legs), never a turned
// bitmap. No alpha: the blink is a step up the ramp, four beats in thirty-two. Everything is cached; a frame is a few
// lookups and blits.
import { G, clamp } from './state.js';
import { canvasOf } from './assets.js';
import { text, textW } from './font.js';
import { touchUI, touchActive } from './input.js';
import { scenMarks } from './scenario.js';

const INK = '#140d1f', MOON = '#fffbe6';
const RAMP = { kill: ['#2a0613', '#4d0a1c', '#7a1124', '#a81d2b', '#d2433a', '#ee7a55'], do: ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'] };
// the eight ways, clockwise from east (screen y runs down)
const WAYS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const wayOf = (dx, dy) => (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8;
const NOSAFE = { l: 0, r: 0, t: 0, b: 0 };

// ---- the shapes. A point at (0, 0) facing one of the eight ways. A cardinal: s is how far behind the point a pixel is,
// q how far off its line; its flanks are |q| = s (45 degrees), and its back is s = L. A diagonal: a and b are how far
// back along x and along y; its legs lie on the axes and its back is a + b = L. KILL fills the triangle (a solid barb);
// DO is the same triangle hollow (its three sides two deep, the dark inside showing; a large one has a dot at its heart), so the two
// read apart by shape as well as by colour.
function inside(kind, way, i, j, L) {
  const [ux, uy] = WAYS[way];
  if (kind === 'loz') return Math.abs(i) + Math.abs(j + L) <= L;   // a lozenge, its foot at the point
  if (ux && uy) {
    const a = -i * ux, b = -j * uy; if (a < 0 || b < 0 || a + b > L) return false;
    return kind === 'kill' || a < 2 || b < 2 || a + b >= L - 1 || (L >= 10 && a === 3 && b === 3);
  }
  const s = -(i * ux + j * uy), q = i * uy - j * ux, aq = Math.abs(q); if (s < 0 || s > L || aq > s) return false;
  return kind === 'kill' || aq >= s - 1 || s >= L - 1 || (aq === 0 && s >= Math.ceil(L / 2) && s <= L - 3);
}
const memo = new Map();
// one mark as a small canvas; its point at (ox, oy) of the canvas
function arrow(kind, way, L, hi) {
  const key = kind + way + L + hi; let a = memo.get(key); if (a) return a;
  const [ux, uy] = WAYS[way], R = kind === 'loz' ? L + 1 : L + 2, H = kind === 'loz' ? 2 * L + 2 : R, S = R * 2 + 1, c = canvasOf(S, H * 2 + 1), x = c.getContext('2d'), ramp = RAMP[kind === 'loz' ? 'do' : kind];
  const on = (i, j) => i >= -R && i <= R && j >= -H && j <= H && inside(kind, way, i, j, L);
  for (let j = -H; j <= H; j++) for (let i = -R; i <= R; i++) {
    if (on(i, j)) {
      // lit from the upper left: the half toward it a tone up, its rim a tone more; the far rim a tone down
      const edgeUL = !on(i - 1, j) || !on(i, j - 1), edgeDR = !on(i + 1, j) || !on(i, j + 1);
      let t = (kind === 'loz' ? i + j + L : (i + j) * 0.7 - (ux + uy) * 0.5) < 0 ? 4 : 3; if (edgeUL) t = 5; else if (edgeDR) t = 2;
      t = Math.min(5, t + hi); x.fillStyle = ramp[t]; x.fillRect(i + R, j + H, 1, 1);
    } else if (on(i - 1, j) || on(i + 1, j) || on(i, j - 1) || on(i, j + 1)) { x.fillStyle = INK; x.fillRect(i + R, j + H, 1, 1); }
  }
  a = { c, ox: R, oy: H }; memo.set(key, a); return a;
}
// the size of an edge arrow and of a mark over a thing
const EDGE = { card: 6, diag: 8 }, MAIN = { card: 8, diag: 11 }, CHEV = 4;
const big = (way, main = false) => (WAYS[way][0] && WAYS[way][1] ? (main ? MAIN.diag : EDGE.diag) : main ? MAIN.card : EDGE.card);
// the mark over a thing on screen: a red barb pointing down at a foe, a gold lozenge over a thing to do
const over = (k, hi) => (k === 'do' ? arrow('loz', 2, 4, hi) : arrow('kill', 2, CHEV, hi));

// ---- what an arrow keeps out of, in HUD pixels: [x, y, w, h]
function blocks(safe, extra) {
  const B = [[0, 0, 4 + safe.l + 216, 3 + safe.t + 38], [G.vw - 4 - safe.r - 55, 0, 55 + 4 + safe.r, 4 + safe.t + 30]];   // the HUD and the spell's slot; the minimap
  if (touchActive()) { for (const k of Object.keys(touchUI.btn)) { const b = touchUI.btn[k]; B.push([b.x - 6, b.y - 6, b.w + 12, b.h + 12]); } const st = touchUI.stick, r = st.r + 6; B.push([st.restX - r, st.restY - r, r * 2, r * 2]); if (st.on) B.push([st.x - r, st.y - r, r * 2, r * 2]); }
  for (const e of extra || []) if (e) B.push(e);
  return B;
}
const hits = (a, B) => B.some((b) => a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1]);
// the box an edge arrow covers when its point stands at (x, y) facing `way` (its body lies behind the point)
const body = (x, y, way, main) => { const [ux, uy] = WAYS[way], L = big(way, main), bx = x - ux * (L / 2 + 1), by = y - uy * (L / 2 + 1), h = L + 5; return [bx - h, by - h, h * 2, h * 2]; };

// draw the marks on the HUD canvas. extra: more rectangles to keep off (the notice, the banner: src/ui.js knows them)
export function drawMarks(ctx, extra) {
  const list = scenMarks(); if (!list || !list.length) return;
  const v = G.view, safe = G.safe || NOSAFE, k = v.k, cx = Math.round(G.cam.x), cy = Math.round(G.cam.y), p = G.player;
  const X0 = v.wx, Y0 = v.wy, X1 = v.wx + G.ww * k, Y1 = v.wy + G.wh * k, sx = (x) => X0 + (x - cx) * k, sy = (y) => Y0 + (y - cy) * k;
  const feet = [sx(p.x) - 12, sy(p.y - 58), 24, 62 * k + 4], B = blocks(safe, [...(extra || []), feet]), B0 = blocks(safe).slice(0, 2).concat((extra || []).filter(Boolean));   // B0: the HUD, the minimap, the notice
  const L = Math.max(X0, safe.l) + 7, R = Math.min(X1, G.vw - safe.r) - 8, T = Math.max(Y0, safe.t) + 7, Bt = Math.min(Y1, G.vh - safe.b) - 8;   // where an arrow's point may stand
  const hi = (G.tick & 31) < 4 ? 1 : 0, bob = (G.tick >> 4) & 1, groups = [];
  for (const m of list) {
    const x = sx(m.x), y = sy(m.y);
    if (x >= X0 + 1 && x <= X1 - 1 && y >= Y0 + 1 && y <= Y1 - 1) {   // on screen: a mark over its head
      const tx = Math.round(x), ty = Math.round(Math.max(sy(m.top) - 7 - bob, Y0 + 8 + (m.main ? 6 : 0)));   // clear of a crest or a plume
      if (hits([tx - 5, ty - 10 - (m.main ? 6 : 0), 10, 12 + (m.main ? 6 : 0)], B0)) continue;   // never over the HUD, the map or the notice
      const a = over(m.k, hi); ctx.drawImage(a.c, tx - a.ox, ty - a.oy);
      if (m.main) { const b = over(m.k, 1); ctx.drawImage(b.c, tx - b.ox, ty - b.oy - 6); }
      continue;
    }
    // off screen: its point brought in to the frame. A crowd near one place on the edge goes up as one arrow with its
    // number; the one that matters stands alone
    const ax = clamp(x, L, R), ay = clamp(y, T, Bt), g = !m.main && groups.find((q) => !q.main && q.k === m.k && Math.abs(q.ax - ax) < 18 && Math.abs(q.ay - ay) < 18);
    if (g) { g.n++; g.x += x; g.y += y; } else groups.push({ k: m.k, main: !!m.main, ax, ay, x, y, n: 1 });
  }
  groups.sort((a, b) => b.main - a.main || (a.k === 'do' ? -1 : 1));   // the one that matters takes its place first, then the things to do
  for (const g of groups) {
    // slid along its edge clear of what it must not cover, and of the arrows already placed; then it faces the thing
    const tx = g.x / g.n, ty = g.y / g.n; let ax = g.ax, ay = g.ay;
    if (hits(body(ax, ay, wayOf(tx - ax, ty - ay), g.main), B)) {
      const vert = ax === L || ax === R, lo = vert ? T : L, hi2 = vert ? Bt : R, at = vert ? ay : ax, toward = vert ? ty : tx; let best = null;
      for (let d = 3; d < 260 && !best; d += 3) for (const sg of toward > at ? [1, -1] : [-1, 1]) { const n = at + sg * d; if (n < lo || n > hi2) continue; const bx = vert ? ax : n, by = vert ? n : ay; if (!hits(body(bx, by, wayOf(tx - bx, ty - by), g.main), B)) { best = [bx, by]; break; } }
      if (best) [ax, ay] = best;
    }
    const way = wayOf(tx - ax, ty - ay), [ux, uy] = WAYS[way], Lw = big(way, g.main); ax = Math.round(ax); ay = Math.round(ay);
    B.push(body(ax, ay, way, g.main));
    const a = arrow(g.k, way, Lw, hi); ctx.drawImage(a.c, ax - a.ox, ay - a.oy);
    if (g.n > 1) {   // the count, on the inward side of the arrow's tail
      const s = String(g.n), w = textW(s), back = Lw + 7, nx = ax - ux * back + (ux ? 0 : 7), ny = ay - uy * back + (uy ? 0 : -3);
      text(ctx, s, Math.round(clamp(nx - (ux < 0 ? 0 : ux > 0 ? w : 0), 2, G.vw - w - 2)), Math.round(clamp(ny - (uy > 0 ? 7 : 0) - 3, 2, G.vh - 9)), MOON);
    }
  }
}
// one mark's raster, for the sheets that show them all (the critics' gallery): kind 'kill' | 'do' | 'loz', way 0..7
export const markShape = (kind, way, L, hi = 0) => arrow(kind, way, L, hi);
// the small icons the notice counts with (src/ui.js noteArt): the gold lozenge and the red barb, small
export const markIcon = (kind) => (kind === 'do' ? arrow('loz', 2, 3, 0) : arrow('kill', 2, 3, 0));
