// Small pieces the six district bosses of Phobos share (barbican, cinder, rookeries, chainmarket, wharf, tanners).
// Pure functions, no imports: like the boss modules themselves, this loads in node as well as in the game, and every
// game helper still comes in through F at run time.

const ZB = { x: 0, y: 0, face: 1 };
// a box in world space [x, y, w, h] that hurts him if he is in it; fromX: where the blow comes from (knock-back)
export const zap = (F, x, y, w, h, dmg, fromX) => { ZB.x = fromX; ZB.y = 0; return F.strike(ZB, [x - fromX, y, w, h], dmg); };
// is he inside the box (without hurting him)?
export const inBox = (F, x, y, w, h) => { const p = F.p; return p.x + 6 > x && p.x - 6 < x + w && p.y > y && p.y - 54 < y + h; };
// an anchor of the current frame ([x, y] from the feet, facing right) in world space (eased toward the next frame's if asked)
export function anchor(e, F, key, ease = false) {
  const visual=e.counterArt&&F.displayFrame(e);
  const an = visual?.track || F.an(e); if (!an || !an[key]) return [e.x, e.y - 100];
  const i = visual?.i ?? F.frame(e), a = an[key][i] || [0, -100]; let x = a[0], y = a[1];
  if (ease && i + 1 < an.frames.length && an[key][i + 1]) {
    const d = Array.isArray(an.dur) ? an.dur : an.frames.map(() => an.dur); let t0 = 0; for (let k = 0; k < i; k++) t0 += d[k];
    const k = Math.min(1, Math.max(0, ((visual?.tick ?? e.at) - t0) / d[i])), b = an[key][i + 1]; x += (b[0] - x) * k; y += (b[1] - y) * k;
  }
  return [e.x + e.face * x, e.y + y];
}
// the tick frame i of the current animation starts on
export function frameStart(F, e, i) { const an = F.an(e); if (!an) return 0; let t = 0; for (let k = 0; k < i; k++) t += Array.isArray(an.dur) ? an.dur[k] : an.dur; return t; }

// ---------------------------------------------------------------- a chain of verlet nodes
// n nodes, `seg` px apart, from (x, y). The first node is held by whoever holds the chain.
export function makeChain(n, seg, x, y) { const c = { seg, n: [] }; for (let i = 0; i < n; i++) c.n.push({ x, y: y + i * seg, px: x, py: y + i * seg }); return c; }
// one tick: hold the head at (hx, hy), the tail at tail ([x, y]) if given; gravity g; the floor at `floor` (y) and the
// room's ends keep the links in. damp: how much speed survives a tick.
export function stepChain(c, hx, hy, o = {}) {
  const N = c.n, g = o.g ?? 0.32, damp = o.damp ?? 0.985, fl = o.floor ?? 1e9, x0 = o.x0 ?? -1e9, x1 = o.x1 ?? 1e9;
  for (let i = 1; i < N.length; i++) { const q = N[i], vx = (q.x - q.px) * damp, vy = (q.y - q.py) * damp; q.px = q.x; q.py = q.y; q.x += vx; q.y += vy + g; }
  N[0].px = N[0].x; N[0].py = N[0].y; N[0].x = hx; N[0].y = hy;
  const len = o.len ?? N.length;   // links past `len` lie where they are, slack (a chain paid out shorter)
  for (let it = 0; it < (o.iters ?? 8); it++) {
    for (let i = 1; i < N.length; i++) {
      const a = N[i - 1], b = N[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001, s = i < len ? c.seg : c.seg * 0.35;
      if (d <= s && i >= len) continue; const f = (d - s) / d;
      if (i === 1) { b.x -= dx * f; b.y -= dy * f; } else { a.x += dx * f * 0.5; a.y += dy * f * 0.5; b.x -= dx * f * 0.5; b.y -= dy * f * 0.5; }
    }
    if (o.tail) { const t = N[N.length - 1]; t.x = o.tail[0]; t.y = o.tail[1]; }
    N[0].x = hx; N[0].y = hy;
    for (let i = 1; i < N.length; i++) { const q = N[i]; if (q.y > fl) { q.y = fl; q.px += (q.x - q.px) * 0.3; } if (q.x < x0) q.x = x0; if (q.x > x1) q.x = x1; }
  }
}
// how fast a node is moving (px a tick)
export const nodeSpeed = (q) => Math.hypot(q.x - q.px, q.y - q.py);
// draw the links between the nodes from i0 on: two links a gap, face on and edge on in turn, each at its own angle
// (frames `link<face>_<0..15>` of the boss's atlas, sixteen angles over a half turn)
export function drawChain(ctx, F, e, c, sx, sy, i0 = 0, tint = null) {
  const N = c.n; let k = 0;
  for (let i = i0; i + 1 < N.length; i++) {
    const a = N[i], b = N[i + 1], dx = b.x - a.x, dy = b.y - a.y; let ang = Math.atan2(dy, dx) * 180 / Math.PI; ang = ((ang % 180) + 180) % 180;
    const ai = Math.round(ang / 11.25) % 16;
    for (const t of [0.25, 0.75]) { F.drawFrame(ctx, e, `link${k & 1}_${ai}`, a.x + dx * t - e.x + sx, a.y + dy * t - e.y + sy, false, tint); k++; }
  }
}
// the index (0..n-1) of the direction (vx, vy) among n round the clock, 0 = +x, y down
export const dirIndex = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / (Math.PI * 2)) * n) % n) + n) % n;

// ---------------------------------------------------------------- little things that fly and fall
// a list of plain particles {x, y, vx, vy, g, t, life, c (colour), s (size)} stepped and drawn as squares
export function stepBits(list, floor) { for (const b of list) { b.t++; b.vy += b.g ?? 0.2; b.x += b.vx; b.y += b.vy; if (floor !== undefined && b.y > floor) { b.y = floor; b.vy *= -0.3; b.vx *= 0.6; } } for (let i = list.length - 1; i >= 0; i--) if (list[i].t > list[i].life) list.splice(i, 1); }
export function drawBits(ctx, list, e, sx, sy) { for (const b of list) { if (b.t > b.life - 6 && b.t & 1) continue; ctx.fillStyle = b.c; ctx.fillRect(Math.round(b.x - e.x + sx), Math.round(b.y - e.y + sy), b.s || 2, b.s || 2); } }
export const burst = (list, x, y, n, cols, o = {}) => { for (let i = 0; i < n; i++) list.push({ x, y, vx: (Math.random() - 0.5) * (o.sx ?? 3), vy: -Math.random() * (o.sy ?? 3), g: o.g ?? 0.2, t: 0, life: (o.life ?? 30) + Math.random() * 20, c: cols[(Math.random() * cols.length) | 0], s: Math.random() < 0.5 ? 2 : 3 }); };
// a shock that runs along the floor both ways from x (jump it). Returns the two runners to step with stepShock.
export const shock = (list, x, y, sp = 4, life = 70, h = 16) => { list.push({ x, y, d: 1, sp, t: 0, life, h }, { x, y, d: -1, sp, t: 0, life, h }); };
export function stepShock(list, F, dmg, fromX, x0, x1) {
  for (const s of list) { s.t++; s.x += s.d * s.sp; if (s.x < x0 || s.x > x1) s.t = s.life; else if (zap(F, s.x - 10, s.y - s.h, 20, s.h, dmg, s.x - s.d * 20)) s.t = s.life; }
  for (let i = list.length - 1; i >= 0; i--) if (list[i].t >= list[i].life) list.splice(i, 1);
}
