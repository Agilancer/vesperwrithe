// Cloth on the foes: pennons, tabards, palls, plumes, ribbons, thongs and hung chains that fall from a point of the
// body and follow it, the way Straker's scarf follows him (src/player.js): verlet nodes on a chain of fixed links,
// pulled down by their weight, left behind by a charge, thrown forward by a halt, swung by a blow that lands on the
// body, and drawn in hard pixels from master ramps. Cosmetic only: nothing the fight reads. A kind opts in with
//
//   cloth: [{ at, w, seg, ramp, alt, bands, device, fork, fringe, layer, g, drag, behind, bob, lift }, ...]
//     at      the name of a per-frame point of its clips: an.cl[at][frame] = [x, y] from its feet, facing right (the bake
//             writes them; a clip without the point keeps the last one it had)
//     w       its width at each node, hoist first (so its length is the number of nodes); seg: px between nodes (3)
//     ramp    five tones dark to light ('#rrggbb'): under, shade, body, crest, glint.  alt: a second ramp, for
//             bands (a stripe of alt every `bands` px along it) or a device ([[d, j, tone], ...]: px along, px across)
//     fork    a swallow-tailed tip;  fringe: n px of tassels at the tip, every other column
//     layer   'back' (drawn before the body, the default) or 'front'
//     g       weight (0.17: the scarf's; 0.3 a wet pall, 0.1 silk);  drag (0.88): what a tick keeps of its speed
//     behind  the farthest forward of the foe's middle a node may come (px, facing right), so a pall never crosses a
//             face; leave it out for a thing that may swing anywhere (a censer chain)
//     bob     a weight at the tip: { r, ramp }: a round bob of that radius is drawn there (a bell, a seal, a censer)
//     lift    px a tick it is carried up (a plume's barbs, smoke-light): set against g
//     when    (e) => false while the strip is not worn (a second form's own strips; a cloak that has been thrown)
// A foe that turns carries its cloth round; one that dies lets it go, and it falls and lies where it lands.
import { G } from './state.js';
import { ART, animAt } from './assets.js';

const INK = '#140d1f', SEG = 3, MAXV = 4;
const flashTone = (i, hot) => (hot ? (i >= 2 ? '#ffffff' : '#ff7a6a') : i >= 2 ? '#ff7a6a' : '#981020');

function anchor(e, spec) {
  const A = ART.atlases[e.atlas], an = A && A.kinds && A.kinds[e.kind] && A.kinds[e.kind][e.anim], list = an && an.cl && an.cl[spec.at];
  if (list) { const [i] = animAt(an, e.at); const p = list[Math.min(i, list.length - 1)]; if (p) return p; }
  return null;
}
function settle(c, spec, ax, ay, face) {
  const n = spec.w.length, seg = spec.seg || SEG;
  c.n = Array.from({ length: n }, (_, i) => ({ x: ax - face * i * 0.6, y: ay + i * seg * 0.9, px: ax - face * i * 0.6, py: ay + i * seg * 0.9 }));
}
function chain(c, spec, e, ax, ay, wind, t, pinned, floor) {
  const N = c.n, n = N.length, seg = spec.seg || SEG, g = spec.g ?? 0.17, drag = spec.drag ?? 0.88, lift = spec.lift || 0;
  if (pinned) { N[0].x = ax; N[0].y = ay; }
  for (let i = pinned ? 1 : 0; i < n; i++) {
    const q = N[i], k = i / n; let vx = (q.x - q.px) * drag, vy = (q.y - q.py) * drag; const sp = Math.hypot(vx, vy); if (sp > MAXV) { vx *= MAXV / sp; vy *= MAXV / sp; }
    q.px = q.x; q.py = q.y;
    q.x += vx + wind[0] * (0.05 + 0.04 * k) + Math.sin(t * 0.07 - i * 0.55 + c.ph) * 0.04 * (0.4 + k);
    q.y += vy + g - lift + wind[1] * 0.06 + Math.cos(t * 0.07 - i * 0.55 + c.ph) * 0.025 * (0.4 + k);
  }
  for (let it = 0; it < 4; it++) for (let i = 1; i < n; i++) {
    const a = N[i - 1], b = N[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001, f = (d - seg) / d;
    if (pinned || i > 1) { b.x -= dx * f; b.y -= dy * f; } else { a.x += dx * f * 0.5; a.y += dy * f * 0.5; b.x -= dx * f * 0.5; b.y -= dy * f * 0.5; }
    if (pinned && spec.behind !== undefined) { const lx = (b.x - e.x) * e.face; if (lx > spec.behind) b.x = e.x + spec.behind * e.face; }
    if (floor !== null && b.y > floor) { b.y = floor; b.x = b.px + (b.x - b.px) * 0.5; }
  }
  if (!pinned && floor !== null && N[0].y > floor) N[0].y = floor;
}

// one tick of every strip a foe wears (the core calls it for a kind with `cloth`, in the view)
export function wearCloth(e, st, F) {
  const specs = st.cloth; if (!specs || !F.seen(e, 64)) return;
  const C = e.cloth || (e.cloth = specs.map((s, i) => ({ n: null, ph: i * 2.1, last: null })));
  const mvx = e.clx === undefined ? 0 : e.x - e.clx, mvy = e.cly === undefined ? 0 : e.y - e.cly; e.clx = e.x; e.cly = e.y;
  const floor = st.fly ? null : (e.ground || e.dying ? e.y - 1 : e.y + 14);
  if (e.flash === 6 && !e.clKick) { e.clKick = 1; const d = Math.sign(e.x - G.player.x) || 1; for (const c of C) if (c.n) for (let i = 1; i < c.n.length; i++) { c.n[i].px -= d * 1.6 * (i / c.n.length); c.n[i].py += 0.8 * (i / c.n.length); } } else if (!e.flash) e.clKick = 0;
  for (let i = 0; i < specs.length; i++) {
    const s = specs[i], c = C[i]; if (s.when && !s.when(e)) { c.n = null; c.last = null; continue; }
    const a = anchor(e, s) || c.last; if (!a) continue; c.last = a;
    const ax = e.x + e.face * a[0], ay = e.y + a[1], pinned = !e.dying || (e.at < (s.hold ?? 10));
    if (!c.n || (pinned && Math.abs(c.n[0].x - ax) + Math.abs(c.n[0].y - ay) > 48)) { settle(c, s, ax, ay, e.face); for (let k = 0; k < 40; k++) chain(c, s, e, ax, ay, [-e.face * 0.5, 0], k, true, floor); }
    chain(c, s, e, ax, ay, [-mvx * 1.3 * (s.windK ?? 1), -mvy * 0.5], G.tick, pinned, floor);
  }
}

function tone(spec, R, i, flash) { return flash ? flashTone(i, flash === 'hit1') : R[i]; }
// a strip as hard pixels: an ink edge, the body tone, a lit crest along the leading edge and the dark under the other;
// a wide one carries a fold or two. Its bands and device ride the cloth (d px along it, j across).
function strip(ctx, c, s, cx, cy, face, flash) {
  const N = c.n, n = N.length, W = s.w, R = s.ramp, A = s.alt || R; let D = 0, d = 0;
  const dev = s.device ? (s._dev || (s._dev = new Map(s.device.map(([a, b, t]) => [a * 64 + b, t])))) : null;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i + 1 < n; i++) {
    const a = N[i], b = N[i + 1], dx = b.x - a.x, dy = b.y - a.y, len = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)))), steep = Math.abs(dy) > Math.abs(dx);
    const cr = i > 0 ? (a.x - N[i - 1].x) * dy - (a.y - N[i - 1].y) * dx : 0, lit = cr * face <= 0.6, last = i === n - 2;
    for (let k = 0; k < len; k++) {
      const t = k / len, x = Math.round(a.x + dx * t - cx), y = Math.round(a.y + dy * t - cy), w = Math.max(1, Math.round(W[i] + (W[i + 1] - W[i]) * t)), h = w >> 1;
      if (pass === 0) { D++; ctx.fillStyle = flash ? flashTone(0, flash === 'hit1') : INK; if (steep) ctx.fillRect(x - h - 1, y - 1, w + 2, 3); else ctx.fillRect(x - 1, y - h - 1, 3, w + 2); continue; }
      d++;
      const fork = s.fork && last && k >= len - 2 && w >= 3, tip = D - d;
      for (let jj = 0; jj < w; jj++) {
        // j: across the cloth from its leading (lit) edge
        const j = steep ? (face > 0 ? w - 1 - jj : jj) : jj;
        if (fork && jj === w >> 1) continue;
        if (s.fringe && tip < s.fringe && (jj & 1)) continue;
        let P = R, ti = lit ? 2 : 1;
        if (s.bands && ((d / s.bands) | 0) % 2 === 1) P = A;
        if (j === 0) ti = lit ? 3 : 2; else if (j === w - 1) ti = lit ? 1 : 0; else if (w >= 6 && (j === ((w * 0.6) | 0) || (w >= 10 && j === ((w * 0.3) | 0)))) ti = lit ? 1 : 0;
        if (s.hem && tip < s.hem) { P = A; ti = Math.min(4, ti + 1); }
        if (dev) { const q = dev.get(d * 64 + j); if (q !== undefined) { P = A; ti = q; } }
        ctx.fillStyle = tone(s, P, ti, flash);
        if (steep) ctx.fillRect(x - h + jj, y, 1, 1); else ctx.fillRect(x, y - h + jj, 1, 1);
      }
    }
  }
  if (s.bob) { const q = N[n - 1], x = Math.round(q.x - cx), y = Math.round(q.y - cy), r = s.bob.r || 2, B = s.bob.ramp || R, lit = face > 0 ? -1 : 1;
    // a round weight, row by row (a disc of 2r px): ink about it, its shadow side low and away from the light, a glint high
    const half = (i) => Math.max(1, Math.round(Math.sqrt(r * r - (i - r + 0.5) * (i - r + 0.5)))), row = (dx, i, w) => ctx.fillRect(x + dx, y - r + i, w, 1);
    ctx.fillStyle = flash ? flashTone(0, flash === 'hit1') : INK;
    for (let i = 0; i < 2 * r; i++) row(-half(i) - 1, i, 2 * half(i) + 2); row(-half(0), -1, 2 * half(0)); row(-half(0), 2 * r, 2 * half(0));
    ctx.fillStyle = tone(s, B, 1, flash); for (let i = 0; i < 2 * r; i++) row(-half(i), i, 2 * half(i));
    ctx.fillStyle = tone(s, B, 2, flash); for (let i = 0; i < 2 * r - 1; i++) row(-half(i) + (lit > 0 ? 1 : 0), i, 2 * half(i) - 1);
    ctx.fillStyle = tone(s, B, 4, flash); if (r > 1) { row(lit < 0 ? -half(0) : 0, 0, half(0)); if (r > 2) row(lit < 0 ? -half(1) + 1 : half(1) - 3, 1, 2); } else row(lit < 0 ? -1 : 0, 0, 1); }
}
// the strips of one layer ('back' before the body, 'front' after it)
export function drawCloth(ctx, e, st, cx, cy, layer, flash) {
  const specs = st.cloth, C = e.cloth; if (!specs || !C) return;
  for (let i = 0; i < specs.length; i++) { const s = specs[i]; if ((s.layer || 'back') !== layer || !C[i].n) continue; strip(ctx, C[i], s, cx, cy, e.face, flash === 'hit1' || flash === 'hit2' ? flash : null); }
}
