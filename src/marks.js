// Tracking marks: while a scenario runs (src/scenario.js scenMarks), everything he still has to deal with is marked. On
// screen, a mark stands three pixels over the top of what is painted (a crest, a plume, a bell's crown; two over any bar
// of its own): a red barb over a foe, a gold lozenge over a thing to do, a small dark barb over the escort of the one
// that matters (nothing off screen); a foe at the edge with eight pixels of it showing counts as in sight, and marks in
// sight of one kind within twelve pixels go up as one with their number. Off screen, a dart stands at the edge of the view,
// seated on a small ink tab cut like the notice's pointed end (a deep rim, a rule of its kind's colour), and points at it.
// Its point is held inside the safe margins and its body off the HUD, the minimap (and ten pixels under it), the notice,
// the banner, the phone's stick and keys (with a thumb's margin), his body, every foe of it in sight and the prompt over his head; it slides along
// its edge to a clear place and keeps the edge's way unless the thing really lies off a corner. On a phone the bottom
// band is the thumbs': an arrow for something below goes to the side edge over the keys. Darts of one kind on one edge
// within 48 px go up as one with their number inside the tab; gold is set above red. A thing in sight but under the HUD,
// the notice or a key gets a dart from the nearest place wholly in view and clear of it (or one at the side edge). What only keeps coming (in a kind whose goal is
// something else) is marked only while it is in sight, so the gold of the goal is never buried in red arrows.
// The one that matters (the hunted man, the warded one, the king that comes last, the thing kept, the place to reach) has
// a larger dart with a second, smaller one close behind it (the chevron of the mark over it in sight, which is larger,
// gold-rimmed for a foe, with a chevron over it); it is never merged into a crowd and is set clear first.
// The shapes are drawn in code on the HUD canvas, in its own pixels, from the master ramps. A dart has ONE sharp point:
// a cardinal's flanks rise one across for two back (1:2), a diagonal's run 1:3 and 3:1 (the same 53-degree point in clean
// steps), and its back is notched two deep. KILL is solid red; DO is gold, on a cardinal hollow, its inside ink with a heart on its line (two along and
// one across, so it sits on the line); on a diagonal a solid head with a 2 x 2 ink slot on its line.
// Eight ways, each its own raster, never a turned bitmap. No alpha: the blink is a step up the ramp, four beats in
// thirty-two. Every raster is cached; a frame is a few lookups and blits.
import { G, clamp } from './state.js';
import { canvasOf } from './assets.js';
import { text, textW } from './font.js';
import { touchUI, touchActive } from './input.js';
import { scenMarks } from './scenario.js';

const INK = '#140d1f', MOON = '#fffbe6', DEEP = ['#0a0814', '#110e20', '#1a1730', '#252342', '#333358', '#45486e'];
const RAMP = { kill: ['#2a0613', '#4d0a1c', '#7a1124', '#a81d2b', '#d2433a', '#ee7a55'], do: ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'] };
const GOLD = RAMP.do;
// the eight ways, clockwise from east (screen y runs down)
const WAYS = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]];
const wayOf = (dx, dy) => (Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8;
const NOSAFE = { l: 0, r: 0, t: 0, b: 0 };
// depth of a dart: a cardinal's from point to back, a diagonal's in steps along x plus steps along y
const SIZE = { card: 10, diag: 14, mcard: 11, mdiag: 15 };
const depth = (way, main) => (way & 1 ? (main ? SIZE.mdiag : SIZE.diag) : main ? SIZE.mcard : SIZE.card);

// ---- the shapes, as masks on a grid round the point (0, 0). In a cardinal's own frame s runs back from the point and q
// across; in a diagonal's, a and b run back along x and along y
const frameOf = (way, i, j) => { const [ux, uy] = WAYS[way]; return ux && uy ? [-i * ux, -j * uy, true] : [-(i * ux + j * uy), Math.abs(i * uy - j * ux), false]; };
// a dart facing `way`, D deep, notched two at its back
function dart(way, D, i, j) {
  const [a, b, diag] = frameOf(way, i, j);
  if (diag) { if (a < 0 || b < 0 || 3 * b < a || 3 * a < b) return false; const n = Math.abs(a - b); return a + b <= D - (n === 0 ? 2 : n === 1 ? 1 : 0); }
  return a >= 0 && b <= a >> 1 && a <= D - Math.max(0, 2 - b);
}
// the main's second chevron: a smaller dart close behind the first, its point a pixel behind the first one's notch
const CHEV = { card: 7, diag: 10 };
const chevAt = (way, D) => (way & 1 ? Math.ceil((D - 2) / 2) + 1 : D);
function chev(way, D, i, j) { const [ux, uy] = WAYS[way], o = chevAt(way, D); return dart(way, way & 1 ? CHEV.diag : CHEV.card, i + o * ux, j + o * uy); }
const chevBack = (way, D) => (way & 1 ? 2 * chevAt(way, D) + CHEV.diag : D + CHEV.card);   // how far back it reaches
// the tab an edge dart is seated on, cut like the notice slip's pointed end: a point (a right angle) three pixels ahead
// of the dart's, sides that run straight back along its line, a square back. `back`: how far back it runs
const TIP = 3;
const tabH = (way, D) => (way & 1 ? (D >> 1) + 4 : (D >> 1) + 3);   // the half width: three past the dart's widest
function tab(way, D, back, i, j) {
  const [a, b, diag] = frameOf(way, i, j), H = tabH(way, D);
  if (diag) return a >= -TIP && b >= -TIP && Math.abs(a - b) <= H && a + b <= back;
  return a >= -TIP && b <= a + TIP && b <= H && a <= back;
}
// which of its pixels carry the rule of the kind's colour: one in from the rim, along the straight sides
function rule(way, D, back, i, j) {
  const [a, b, diag] = frameOf(way, i, j), H = tabH(way, D);
  if (diag) return Math.abs(a - b) === H - 1 && a > -TIP && b > -TIP && a + b < back;
  return b === H - 1 && b < a + TIP && a < back;
}
// a raster from a mask function over [-R, R]^2: { c, ox, oy } with the point at (ox, oy)
const memo = new Map();
function raster(key, R, paint) {
  let a = memo.get(key); if (a) return a;
  if (memo.size > 400) memo.clear();
  const S = R * 2 + 1, c = canvasOf(S, S), x = c.getContext('2d'); paint(x, R);
  a = { c, ox: R, oy: R, w: S, h: S }; memo.set(key, a); return a;
}
const put = (x, R, col, i, j) => { x.fillStyle = col; x.fillRect(i + R, j + R, 1, 1); };
// shade a solid shape: lit from the upper left, its rim toward the light a tone up and the far rim a tone down; `half`
// says which side of its line a pixel lies on (the lit half a tone over the other)
function shade(x, R, inn, ramp, hi, half) {
  for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
    if (!inn(i, j)) continue;
    const ul = !inn(i - 1, j) || !inn(i, j - 1), dr = !inn(i + 1, j) || !inn(i, j + 1);
    let t = half(i, j) ? 4 : 3; if (ul) t = 5; else if (dr) t = 2;
    put(x, R, ramp[Math.max(0, Math.min(5, t + hi))], i, j);
  }
}
// a hollow shape: its rim one pixel thick, a tone up where it faces the light and a tone down where it faces away, its
// inside ink. The rim is read from the solid shape, so a pixel is never lit and shaded at once
function hollow(x, R, inn, ramp, hi) {
  for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) {
    if (!inn(i, j)) continue;
    const l = !inn(i - 1, j), u = !inn(i, j - 1), r = !inn(i + 1, j), d = !inn(i, j + 1);
    if (!(l || u || r || d)) { put(x, R, INK, i, j); continue; }
    put(x, R, ramp[Math.min(5, ((l || u) && !(r || d) ? 4 : (r || d) && !(l || u) ? 3 : 4) + hi)], i, j);
  }
}
const grow = (inn, n) => (i, j) => { for (let dj = -n; dj <= n; dj++) for (let di = -n; di <= n; di++) if (inn(i + di, j + dj)) return true; return false; };
const ring = (inn) => (i, j) => inn(i, j) && (!inn(i - 1, j) || !inn(i + 1, j) || !inn(i, j - 1) || !inn(i, j + 1));
// the heart of a hollow dart, with ink all round it: on a diagonal 2 x 2 on its line; on a cardinal (an odd width) two
// along its line and one across, so it sits on the line. [x, y, w, h]
function heartAt(way, D) {
  const [ux, uy] = WAYS[way];
  if (ux && uy) { const h = 4; return [ux > 0 ? -h - 1 : h, uy > 0 ? -h - 1 : h, 2, 2]; }
  const s0 = (D - 1) >> 1, n = ux > 0 || uy > 0 ? -s0 - 1 : s0;
  return ux ? [n, 0, 2, 1] : [0, n, 1, 2];
}
// an edge arrow: the dart (and the main one's chevron) on its tab, with the count of a merged crowd inside the tab two
// pixels behind the dart's back
function edgeArrow(kind, way, main, n, hi) {
  const D = depth(way, main), [ux, uy] = WAYS[way], diag = !!(ux && uy), cnt = n > 1 ? String(n) : '', cw = cnt ? textW(cnt) : 0;
  const tail = main ? chevBack(way, D) - D : 0;   // what the chevron adds behind the dart
  let box = null, back = D + tail + 3;
  if (cnt) {   // the count's box, its near edge two pixels behind the dart (or the chevron), on the dart's line
    const g = D + tail + 3;
    if (!diag) { box = ux > 0 ? [-g - cw + 1, -3, cw, 7] : ux < 0 ? [g, -3, cw, 7] : uy > 0 ? [-(cw >> 1), -g - 6, cw, 7] : [-(cw >> 1), g, cw, 7]; back = g + (ux ? cw : 7) + 2; }
    else { const h = Math.ceil((D + tail) / 2) + 1; box = [ux > 0 ? -h - cw : h, uy > 0 ? -h - 7 : h, cw, 7]; back = 2 * h + cw + 7 + 2; }
  }
  const R = back + 6;
  return raster('e' + kind + way + (main ? 'm' : '') + cnt + hi, R, (x, R) => {
    const T = (i, j) => tab(way, D, back, i, j), rim = ring(T), ramp = RAMP[kind];
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) if (T(i, j)) put(x, R, rim(i, j) ? DEEP[4] : rule(way, D, back, i, j) ? ramp[2] : INK, i, j);
    const half = (i, j) => (i + j) * 0.7 - (ux + uy) * 0.5 < 0, body = (i, j) => dart(way, D, i, j), ch = (i, j) => main && chev(way, D, i, j);
    if (kind === 'kill') { shade(x, R, body, ramp, hi, half); shade(x, R, ch, ramp, hi, half); }
    else { if (diag) shade(x, R, body, ramp, hi, half); else hollow(x, R, body, ramp, hi); shade(x, R, ch, ramp, hi - 1, half); const [hx, hy, hw, hh] = heartAt(way, D); x.fillStyle = diag ? INK : ramp[4 + hi]; x.fillRect(hx + R, hy + R, hw, hh); }   // (a diagonal is a solid gold head with an ink slot: a one-pixel rim on the slant reads as a line drawing)
    if (cnt) text(x, cnt, box[0] + R, box[1] + R, MOON, { shadow: null });
  });
}
// the mark over a thing in sight, its point at (0, 0) and its body above: KILL a barb (13 x 7; the main one 19 x 10 with a
// gold rim), DO a lozenge (9 x 9; the main one 11 x 11); the main ones with a second chevron over them; a 2 px ink halo.
// MINOR (an escort of the one that matters) a small barb a tone darker (7 x 4) with a 1 px halo. n > 1: a crowd of
// them in one place, its number beside the mark
const barbOf = (w, h) => (i, j) => j <= 0 && j > -h && Math.abs(i) <= Math.round((-j * w) / (h - 1));
function overMark(kind, main, hi, n = 1) {
  const cnt = n > 1 ? String(n) : '';
  return raster('o' + kind + (main ? 'm' : '') + hi + cnt, 24, (x, R) => {
    const kill = kind !== 'do', minor = kind === 'minor', w = minor ? 3 : kill ? (main ? 9 : 6) : main ? 5 : 4, h = minor ? 4 : kill ? w + 1 : 2 * w + 1;
    const body = kill ? barbOf(w, h) : (i, j) => Math.abs(i) + Math.abs(j + w) <= w;
    const vb = barbOf(w - 2, w - 1), vee = (i, j) => vb(i, j) && !vb(i, j + 2), ch = main ? (i, j) => vee(i, j + h + 1) : () => false;   // a chevron is a barb less itself raised two
    const all = (i, j) => body(i, j) || ch(i, j), halo = grow(all, minor ? 1 : 2), ramp = RAMP[kill ? 'kill' : 'do'], half = (i) => i < 0, rim = ring(body);
    for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) if (halo(i, j) && !all(i, j)) { x.fillStyle = INK; x.fillRect(i + R, j + R, 1, 1); }
    shade(x, R, body, ramp, minor ? hi - 1 : hi, half);
    if (main && kill) for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) if (rim(i, j)) { x.fillStyle = GOLD[Math.min(5, (j <= 1 - h || i < 0 ? 4 : 3) + hi)]; x.fillRect(i + R, j + R, 1, 1); }   // the gold rim of the one that matters
    if (main) shade(x, R, ch, kill ? GOLD : ramp, hi, half);
    if (cnt) { const cw = textW(cnt), x0 = w + 3, y0 = -h - (kill ? 0 : 1); x.fillStyle = INK; x.fillRect(x0 - 1 + R, y0 - 1 + R, cw + 2, 9); text(x, cnt, x0 + R, y0 + R, MOON, { shadow: null }); }   // the crowd's number on ink, beside it
  });
}

// ---- what a mark keeps out of, in HUD pixels: [x, y, w, h]
const MAP_W = 49, MAP_H = 27;   // the minimap (src/ui.js miniMap: five cells by three)
function frame(safe, o) {
  const top = [[0, 0, 4 + safe.l + 214, 3 + safe.t + 38], [G.vw - 4 - safe.r - MAP_W - 2, 0, MAP_W + 6 + safe.r, 4 + safe.t + MAP_H + 10]];   // the HUD and the spell's slot; the minimap and ten pixels under it
  for (const r of [o.note, o.banner, o.get]) if (r) top.push(r);
  const keys = [];
  if (touchActive()) {   // a thumb covers more than the key it presses
    for (const k of Object.keys(touchUI.btn)) { const b = touchUI.btn[k]; keys.push([b.x - 14, b.y - 14, b.w + 28, b.h + 28]); }
    const st = touchUI.stick, r = st.r + 14; keys.push([st.restX - r, st.restY - r, r * 2, r * 2]); if (st.on) keys.push([st.x - r, st.y - r, r * 2, r * 2]);
  }
  return { top, keys };
}
const hit = (a, b) => a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
const hits = (a, B) => B.some((b) => b && hit(a, b));
// the part of a raster that is painted (its canvas is square; the dart fills only a corner of it)
const painted = new WeakMap();
function tight(a, x, y) {
  let t = painted.get(a); if (!t) { const d = a.c.getContext('2d').getImageData(0, 0, a.w, a.h).data; let x0 = a.w, y0 = a.h, x1 = -1, y1 = -1; for (let j = 0; j < a.h; j++) for (let i = 0; i < a.w; i++) if (d[(j * a.w + i) * 4 + 3]) { x0 = Math.min(x0, i); x1 = Math.max(x1, i); y0 = Math.min(y0, j); y1 = Math.max(y1, j); } t = [x0 - a.ox, y0 - a.oy, x1 - x0 + 1, y1 - y0 + 1]; painted.set(a, t); }
  return [x + t[0], y + t[1], t[2], t[3]];
}

// draw the marks on the HUD canvas. o: { note, banner, get, prompt } (rectangles src/ui.js knows)
export function drawMarks(ctx, o = {}) {
  const list = scenMarks(); if (!list || !list.length) return;
  const v = G.view, safe = G.safe || NOSAFE, k = v.k, cx = Math.round(G.cam.x), cy = Math.round(G.cam.y), p = G.player, touch = touchActive();
  const X0 = v.wx, Y0 = v.wy, X1 = v.wx + G.ww * k, Y1 = v.wy + G.wh * k, sx = (x) => X0 + (x - cx) * k, sy = (y) => Y0 + (y - cy) * k;
  const { top, keys } = frame(safe, o), hero = [sx(p.x - 9), sy(p.y - 56), 18 * k, 58 * k], B0 = [...top, ...keys], B = [...B0, hero, o.prompt];
  const L = Math.max(X0, safe.l) + 6, R = Math.min(X1, G.vw - safe.r) - 7, T = Math.max(Y0, safe.t) + 6, Bt = Math.min(Y1, G.vh - safe.b) - 7;   // where a dart's point may stand
  const hi = (G.tick & 31) < 4 ? 1 : 0, bob = (G.tick >> 4) & 1, overs = [], groups = [], seen = [], vis = [];
  const e0 = Math.max(X0, safe.l) + 2, e1 = Math.min(X1, G.vw - safe.r) - 2, f0 = Math.max(Y0, safe.t) + 2, f1 = Math.min(Y1, G.vh - safe.b) - 2;
  const inView = (b) => b[0] >= e0 && b[0] + b[2] <= e1 && b[1] >= f0 && b[1] + b[3] <= f1;
  // in sight: its centre on the screen, or (a foe at the edge) eight pixels of its body showing
  const shows = (m, x, y) => {
    if (x >= X0 && x <= X1 && y >= Y0 && y <= Y1) return true; if (!m.bx) return false;
    const [bx, by, bw, bh] = m.bx, l = Math.max(sx(bx - 6), X0), r = Math.min(sx(bx + bw + 6), X1),   // (the painted body is wider than the box that is hit)
      t = Math.max(sy(by), Y0), b = Math.min(sy(by + bh), Y1);
    return r - l >= 8 && b - t >= 8;
  };
  for (const m of list) {
    const x = sx(m.x), y = sy(m.y);
    if (shows(m, x, y)) { if (m.bx && m.k !== 'do') seen.push([sx(m.bx[0] - 6), sy(m.bx[1]), (m.bx[2] + 12) * k, m.bx[3] * k]); vis.push({ m, x, y, n: 1 }); continue; }
    if (m.on || m.k === 'minor') continue;   // what only keeps coming (and an escort) is marked only in sight
    const offL = x < X0, offR = x > X1, offT = y < Y0, offB = y > Y1, edge = offR ? (offT ? 'RT' : offB ? 'RB' : 'R') : offL ? (offT ? 'LT' : offB ? 'LB' : 'L') : offT ? 'T' : 'B';
    const ax = offR ? R : offL ? L : clamp(x, L, R), ay = offT ? T : offB ? Bt : clamp(y, T, Bt);
    const g = !m.main && groups.find((q) => !q.main && !q.pin && q.k === m.k && q.edge === edge && Math.abs(q.ax - ax) <= 48 && Math.abs(q.ay - ay) <= 48);
    if (g) { g.n++; g.sx += x; g.sy += y; g.ax = (g.ax * (g.n - 1) + ax) / g.n; g.ay = (g.ay * (g.n - 1) + ay) / g.n; }
    else groups.push({ k: m.k, main: !!m.main, edge, ax, ay, sx: x, sy: y, n: 1 });
  }
  // marks in sight of one kind within twelve pixels go up as one, their number beside it (never the one that matters)
  const ins = [];
  for (const o of vis) {
    const q = !o.m.main && ins.find((u) => !u.m.main && u.m.k === o.m.k && Math.abs(u.x - o.x) <= 12 && Math.abs(sy(u.m.top) - sy(o.m.top)) <= 12);
    if (q) { q.n++; q.sumx += o.x; q.x = q.sumx / q.n; if (o.m.top < q.m.top) q.m = { ...q.m, top: o.m.top }; } else ins.push({ ...o, sumx: o.x });
  }
  const B1 = [...B, ...seen], laid = [];   // the darts keep off every foe of it he can see
  for (const o of ins) {
    const { m, x, y } = o, a = overMark(m.k, m.main, hi, o.n), b0 = tight(a, Math.round(x), 0);
    const tx = Math.round(x) + Math.max(0, e0 - b0[0]) - Math.max(0, b0[0] + b0[2] - e1);   // a thing half out at the side keeps its whole mark in sight
    let ty = Math.round(sy(m.top)) - bob, box = tight(a, tx, ty);
    if (box[1] < f0) { ty += f0 - box[1]; box = tight(a, tx, ty); }   // (and one whose top is out at the head of the view)
    if (hit(box, hero)) { if (G.prompt) continue; ty = Math.round(hero[1]) - 3 - bob; box = tight(a, tx, ty); }   // over his head, or nowhere while a prompt stands there
    const over = B0.find((b) => b && hit(box, b));
    if (over && y > over[1] + over[3] + 2 && keys.indexOf(over) < 0) { ty += over[1] + over[3] + 1 - box[1]; box = tight(a, tx, ty); }   // clamped under the notice or the HUD, still over it
    if (!hits(box, B0)) { laid.push({ a, tx, ty, box, main: !!m.main }); continue; }
    if (m.k !== 'minor') groups.push({ k: m.k, main: !!m.main, pin: true, tx: x, ty: y, n: o.n });   // under a key or behind the HUD: a dart from outside what covers it
  }
  // three pixels at least between two marks in sight: the lower one is nudged up over the other (the one that matters stays)
  laid.sort((u, w) => w.main - u.main || u.box[1] - w.box[1]);
  for (let i = 1; i < laid.length; i++) for (let j = 0; j < i; j++) {
    const u = laid[j], w = laid[i], g = [u.box[0] - 3, u.box[1] - 3, u.box[2] + 6, u.box[3] + 6];
    if (hit(w.box, g)) { const d = w.box[1] + w.box[3] - (u.box[1] - 3); w.ty -= d; w.box = tight(w.a, w.tx, w.ty); }
  }
  for (const w of laid) { overs.push([w.a, w.tx, w.ty]); B1.push(w.box); }   // (and the darts keep off them)
  // the one that matters takes its place first, then the things to do, then the foes; each slides clear of what is placed
  groups.sort((a, b) => b.main - a.main || (a.k === b.k ? 0 : a.k === 'do' ? -1 : 1));
  const placed = [];
  for (const g of groups) {
    const tx = g.pin ? g.tx : g.sx / g.n, ty = g.pin ? g.ty : g.sy / g.n, cands = [];
    if (g.pin) {   // from the nearest place clear of what covers it (the keys sit in a cluster: over them all, or beside them), pointing at it
      const under = keys.some((r) => r && tx >= r[0] - 2 && tx <= r[0] + r[2] + 2 && ty >= r[1] - 2 && ty <= r[1] + r[3] + 2), sd = tx > G.vw / 2 ? -1 : 1, vd = under ? -1 : 1;
      const rays = [[0, vd], [sd, 0], [sd, vd], [-sd, 0], [-sd, vd], [0, -vd], [sd, -vd], [-sd, -vd]];   // up from the keys, down from the top things; toward the middle first
      for (let d = 2; d < 260; d += 3) for (const [dx, dy] of rays) { const n = dx && dy ? d * 0.71 : d, cxp = clamp(Math.round(tx + dx * n), L, R), cyp = clamp(Math.round(ty + dy * n), T, Bt); cands.push([cxp, cyp, wayOf(tx - cxp, ty - cyp)]); }
    } else {
      const card = { R: 0, B: 2, L: 4, T: 6 }[g.edge], ax = Math.round(g.ax), ay = Math.round(g.ay);
      const way = card !== undefined ? card : wayOf(tx - ax, ty - ay);
      const vert = g.edge[0] === 'R' || g.edge[0] === 'L', lo = vert ? T : L, hi2 = vert ? Bt : R, at = vert ? ay : ax, toward = vert ? ty : tx;
      const down = touch && (g.edge === 'B' || g.edge === 'RB' || g.edge === 'LB'), side = tx > G.vw / 2 ? R : L;
      const sideFirst = down && keys.some((r) => tx >= r[0] && tx <= r[0] + r[2]);   // below a thumb's keys: up the side edge over them
      if (sideFirst) for (let yy = Bt; yy >= T; yy -= 3) cands.push([side, yy, wayOf(tx - side, ty - yy)]);
      cands.push([ax, ay, way]);
      for (let d = 3; d < 300; d += 3) for (const sg of toward > at ? [1, -1] : [-1, 1]) { const n = at + sg * d; if (n >= lo && n <= hi2) cands.push(vert ? [ax, n, way] : [n, ay, way]); }
      if (down && !sideFirst) for (let yy = Bt; yy >= T; yy -= 3) cands.push([side, yy, wayOf(tx - side, ty - yy)]);
    }
    let best = null;
    for (const [px, py, way] of cands) { const a = edgeArrow(g.k, way, g.main, g.n, hi), bx = tight(a, Math.round(px), Math.round(py)); if (!hits(bx, B1) && !hits(bx, placed) && (!g.pin || inView(bx))) { best = [a, Math.round(px), Math.round(py), bx, way]; break; } }   // (a pointer to a thing in sight stands wholly in the view)
    if (!best && g.pin) {   // nowhere clear round it: a dart at the side edge, pointing along it at the thing, like one for a thing off screen
      const side = tx > G.vw / 2 ? R : L, way = side === R ? 0 : 4;
      for (let yy = clamp(Math.round(ty), T, Bt), d = 0; d < 400 && !best; d += 3) for (const py of [yy - d, yy + d]) { if (py < T || py > Bt) continue; const a = edgeArrow(g.k, way, g.main, g.n, hi), bx = tight(a, side, py); if (!hits(bx, B1) && !hits(bx, placed)) { best = [a, side, py, bx, way]; break; } }
      if (!best) continue;
    }
    if (!best) { const [px, py, way] = cands[0], a = edgeArrow(g.k, way, g.main, g.n, hi); best = [a, Math.round(px), Math.round(py), tight(a, Math.round(px), Math.round(py)), way]; }   // nowhere clear: on its edge where it belongs
    if (g.pin && !g.main) {   // within twenty pixels of a dart of its kind: one dart, the count up by its number
      const q = groups.find((h) => h !== g && h.draw && !h.main && h.k === g.k && Math.abs(h.draw[1] - best[1]) <= 20 && Math.abs(h.draw[2] - best[2]) <= 20);
      if (q) { q.n += g.n; q.draw[0] = edgeArrow(q.k, q.draw[4], false, q.n, hi); continue; }
    }
    placed.push(best[3]); g.draw = best;
  }
  // red first, gold over it, the one that matters over all; the marks in sight under the darts
  for (const [a, x, y] of overs) ctx.drawImage(a.c, x - a.ox, y - a.oy);
  for (const pass of ['kill', 'do', 'main']) for (const g of groups) if ((pass === 'main' ? g.main : !g.main && g.k === pass) && g.draw) { const [a, x, y] = g.draw; ctx.drawImage(a.c, x - a.ox, y - a.oy); }
}
// the rasters, for the sheets that show them all (the critics' gallery): an edge dart (kind 'kill' | 'do', way 0..7,
// main, the count of a crowd) and a mark over a thing in sight
export const markShape = (kind, way, main = false, n = 1, hi = 0) => edgeArrow(kind, way, main, n, hi);
export const overShape = (kind, main = false, hi = 0, n = 1) => overMark(kind, main, hi, n);
// the small icons the notice counts with (src/ui.js noteArt): the gold lozenge and the red barb, small, ink round them
export const markIcon = (kind) => raster('i' + kind, 6, (x, R) => {
  const body = kind === 'do' ? (i, j) => Math.abs(i) + Math.abs(j + 3) <= 3 : (i, j) => j <= 0 && j > -4 && Math.abs(i) <= -j;
  const halo = grow(body, 1); for (let j = -R; j <= R; j++) for (let i = -R; i <= R; i++) if (halo(i, j) && !body(i, j)) { x.fillStyle = INK; x.fillRect(i + R, j + R, 1, 1); }
  shade(x, R, body, RAMP[kind], 0, (i) => i < 0);
});
