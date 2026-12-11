// Effects: animated one-shots, blood, severed pieces, stains that stay, damage numbers, light pools.
import { ART, draw, animAt, animLen } from './assets.js';
import { G, rnd, irnd, pickOf } from './state.js';
import { floorAt, solid } from './world.js';
import { text } from './font.js';
import { sfx } from './audio.js';

const BLOOD = ['#d42a2a', '#981020', '#981020', '#5e0818'];
export const spawnFx = (name, x, y, o = {}) => G.fx.push({ name, x, y, t: 0, flip: !!o.flip, vx: o.vx || 0, vy: o.vy || 0, front: o.front !== false });
export const number = (x, y, n, color = '#ffffff', big = false) => G.nums.push({ x: x + rnd(-4, 4), y, n: String(n), color, big, t: 0 });
export const stain = (x, y) => { G.decals.push({ k: 'splat_' + irnd(0, 5), x: Math.round(x), y: Math.round(y), flip: Math.random() < 0.5 }); if (G.decals.length > 160) G.decals.shift(); };
export const wallStain = (x, y) => { if (G.room.theme === 'road' && x < 2290) return; G.wallDecals.push({ k: 'wallsplat_' + irnd(0, 2), x: Math.round(x), y: Math.round(y), flip: Math.random() < 0.5 }); if (G.wallDecals.length > 70) G.wallDecals.shift(); };

// blood: square droplets under gravity that stain where they land
export function blood(x, y, n, dir = 0, force = 1) {
  for (let i = 0; i < n; i++) { const a = -Math.PI / 2 + rnd(-1.3, 1.3) + dir * 0.7, s = rnd(0.8, 3.6) * force; G.parts.push({ x, y, vx: Math.cos(a) * s + dir * rnd(0, 1.5) * force, vy: Math.sin(a) * s, c: pickOf(BLOOD), s: Math.random() < 0.3 ? 2 : 1, life: irnd(40, 90), blood: true }); }
  if (G.parts.length > 420) G.parts.splice(0, G.parts.length - 420);
}
export const debris = (x, y, n, colors) => { for (let i = 0; i < n; i++) G.parts.push({ x, y, vx: rnd(-1.8, 1.8), vy: rnd(-3, -0.5), c: pickOf(colors), s: Math.random() < 0.4 ? 2 : 1, life: irnd(24, 50) }); };
export function gib(kind, part, x, y, vx, vy) { const frames = ART.atlases.zombie.kinds[kind].gibs[part]; G.gibs.push({ kind, part, frames, x, y, vx, vy, a: irnd(0, frames.length - 1), spin: (Math.random() < 0.5 ? -1 : 1) * rnd(0.12, 0.3), t: 0, rest: 0, bounces: 0 }); if (G.gibs.length > 46) G.gibs.shift(); }

// a zombie comes apart. how = the weapon class that did it
export function gore(z, how, dir) {
  const k = z.kind, cx = z.x, top = z.y - 56, mid = z.y - 30;
  sfx('gore'); G.shake = Math.max(G.shake, how === 'heavy' ? 9 : 5); G.freeze = Math.max(G.freeze, how === 'heavy' ? 7 : 4);
  spawnFx('burst', cx, mid); spawnFx('burst', cx + dir * 6, top + 8, { flip: true });
  blood(cx, mid, how === 'heavy' ? 70 : 44, dir, how === 'heavy' ? 1.5 : 1.1);
  for (let i = 0; i < (how === 'heavy' ? 4 : 2); i++) wallStain(cx + rnd(-26, 26), z.y - rnd(20, 64));
  for (let i = 0; i < 3; i++) stain(cx + rnd(-22, 22), z.y);
  const f = how === 'heavy' ? 1.5 : 1, toss = (part, px, py, sx, sy) => gib(k, part, px, py, (sx + rnd(-0.8, 0.8)) * f + dir * rnd(0.6, 2.2) * f, (sy + rnd(-1, 0.4)) * f);
  toss('head', cx + 2 * z.face, top, dir * 0.6, -4.2);
  toss('arm', cx + 6 * z.face, mid - 8, 1.6 * z.face, -3.2); toss('arm', cx - 2, mid - 6, -1.2 * z.face, -2.6);
  for (let i = 0; i < (how === 'heavy' ? 7 : 4); i++) toss('chunk', cx + rnd(-6, 6), mid + rnd(-10, 6), rnd(-2, 2), rnd(-4.4, -1.5));
  if (how === 'heavy' || Math.random() < 0.35) { toss('torso', cx, mid, 0, -3.4); toss('leg', cx - 3, z.y - 14, -1, -2.4); toss('leg', cx + 3, z.y - 14, 1, -2.8); }
  else { // the legs stay up a moment, pumping, then fold
    toss('torso', cx, mid - 2, dir * 0.4, -3);
    G.fx.push({ stump: true, kind: k, x: cx, y: z.y, face: z.face, t: 0, front: false });
  }
}

export function updateFx() {
  for (const f of G.fx) {
    f.t++; f.x += f.vx || 0; f.y += f.vy || 0;
    if (f.stump) { if (f.t < 46 && f.t % 3 === 0) blood(f.x, f.y - 30, 3, 0, 1.25); if (f.t === 46) { gib(f.kind, 'leg', f.x - 3, f.y - 14, -0.8, -1.6); gib(f.kind, 'leg', f.x + 3, f.y - 14, 0.9, -2); stain(f.x, f.y); sfx('squelch'); f.dead = true; } continue; }
    const an = ART.atlases.props.anims[f.name]; if (f.t >= animLen(an)) f.dead = true;
  }
  G.fx = G.fx.filter((f) => !f.dead);
  for (const p of G.parts) {
    p.vy += 0.2; p.x += p.vx; p.y += p.vy; p.life--;
    if (p.blood && p.vy > 0 && solid(p.x, p.y)) { if (Math.random() < 0.1) stain(p.x, floorAt(p.x, p.y - 12, p.y + 4, false) ?? p.y); p.life = 0; }
    else if (!p.blood && p.vy > 0 && solid(p.x, p.y)) { p.vy *= -0.4; p.vx *= 0.6; p.y -= 2; }
  }
  G.parts = G.parts.filter((p) => p.life > 0);
  for (const g of G.gibs) {
    g.t++;
    if (!g.rest) {
      g.vy += 0.22; g.x += g.vx; g.y += g.vy; g.a += g.spin;
      if (g.t % 4 === 0 && g.bounces < 2) G.parts.push({ x: g.x, y: g.y, vx: rnd(-0.3, 0.3), vy: rnd(-0.4, 0.3), c: pickOf(BLOOD), s: 1, life: 30, blood: true });
      if (solid(g.x + Math.sign(g.vx) * 5, g.y - 6)) { g.vx *= -0.5; g.x += g.vx * 2; }
      const fl = g.vy > 0 ? floorAt(g.x, g.y - 8, g.y + 5) : null;
      if (fl !== null) { g.y = fl - 3; if (g.vy > 2 && g.bounces < 3) { g.vy *= -0.38; g.vx *= 0.6; g.spin *= 0.6; g.bounces++; stain(g.x, fl); if (g.bounces === 1) sfx('thud'); } else { g.rest = 1; g.vx = g.vy = 0; stain(g.x, fl); } }
      if (g.y > G.rh + 40) g.rest = 500;
    } else g.rest++;
  }
  G.gibs = G.gibs.filter((g) => g.rest < 420);
  for (const n of G.nums) n.t++; G.nums = G.nums.filter((n) => n.t < 46);
}

export function drawDecals(ctx, list, cx, cy) { for (const d of list) { if (d.x - cx < -40 || d.x - cx > G.vw + 40) continue; draw(ctx, 'props', d.k, d.x - cx, d.y - cy + (list === G.decals ? 3 : 0), d.flip); } }
export function drawGibs(ctx, cx, cy) { for (const g of G.gibs) { if (g.rest > 330 && (g.rest >> 2) & 1) continue; const n = g.frames.length; draw(ctx, 'zombie', g.frames[((Math.floor(g.a) % n) + n) % n], g.x - cx, g.y - cy); } }
export function drawFx(ctx, cx, cy, front) {
  for (const f of G.fx) { if (f.front !== front) continue; if (f.stump) { draw(ctx, 'zombie', ART.atlases.zombie.kinds[f.kind].gibs.stand, f.x - cx + (f.t > 30 ? Math.sin(f.t) * 1 : 0), f.y - cy, f.face < 0); continue; } const an = ART.atlases.props.anims[f.name], [i] = animAt(an, f.t); draw(ctx, 'props', an.frames[i], f.x - cx, f.y - cy, f.flip); }
  if (!front) return;
  for (const p of G.parts) { ctx.fillStyle = p.c; ctx.fillRect(Math.round(p.x - cx), Math.round(p.y - cy), p.s, p.s); }
  for (const n of G.nums) { const k = n.t / 46, y = n.y - cy - 18 * (1 - (1 - k) * (1 - k)) - (n.t < 5 ? (5 - n.t) : 0); if (n.t > 36 && n.t & 1) continue; text(ctx, n.n, n.x - cx, y, n.color, { align: 0.5, scale: n.big ? 2 : 1 }); }
}
// warm pools of light around every flame, laid on additively with a slow gutter
export function drawLights(ctx, lights, cx, cy) {
  ctx.globalCompositeOperation = 'lighter';
  for (const l of lights) { const x = l.x - cx, y = l.y - cy; if (x < -60 || x > G.vw + 60 || y < -60 || y > G.vh + 60) continue; const fl = ((G.tick + l.x * 7) >> 3) % 5 === 0 ? 0.62 : 0.8; ctx.globalAlpha = fl * (l.a || 1); draw(ctx, 'props', l.big ? 'glow_warm' : 'glow_small', x, y); }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
}
