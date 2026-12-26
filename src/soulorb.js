// The soul a lord leaves when he falls, after the spirit orbs of the old castle games. It shoots up out of the body
// trailing light, bursts at the top of its flight (a flash, two rings, a spray of sparks), then sinks slowly and hangs
// over the floor at the height of his chest, turning and shedding sparks, until he walks into it. While it hangs there
// the arena's portcullis stays down (src/enemies.js updateBar, src/doors.js). Touched, it bursts into motes that fly
// out, wheel round wildly and pour back into him, and he takes in a lord's worth of experience: one to three levels, by
// the lord's standing (levelsFor). A soul not yet taken is kept on the save (`orbs`) and waits where it hung.
// Master ramps only, no alpha (the glow and the flashes are dithered discs about the soul), nothing rotated or scaled;
// capped on phones. What it gives comes in order: the motes pour in, LEVEL UP and the experience, and only then the
// portcullis rises (orbHolds).
import { G, rnd, irnd, clamp, overlap, storeSave, xpFor, pickOf } from './state.js';
import { floorAt, solid } from './world.js';
import { hbox, gainXp, liquidAt } from './player.js';
import { canvasOf, BAYER } from './assets.js';
import { sfx } from './audio.js';
import { number } from './fx.js';

// ---------------------------------------------------------------- colours (tools/art/palette.mjs)
const W = ['#ffffff', '#fffbe6', '#fff6c4', '#f7d868', '#d9a633', '#a8721c'];   // holy gold: white down to amber
const V = ['#c995ff', '#9a57d8', '#6a30a6', '#3f1b6e', '#24103f'];             // his scarf's violet (the soul becomes his)
const M = ['#ffffff', '#cceeee', '#8cc4d2', '#5296b4', '#2e6c94'];             // the moon's teal, for glints
const MIX = [W, W, V, M];
const phone = () => G.phone ?? (G.phone = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches);

// how many levels a lord's soul is worth: the first lords of the road and the city one, the later city lords two, the
// castle's three (they are small steps each: src/state.js raise; and what the road is reckoned to make him counts them)
export const levelsFor = (lv) => (lv <= 2 ? 1 : lv <= 6 ? 2 : 3);
// the arena stays shut while the soul hangs untaken, and until its gift has been told
const GATE_AT = 70;   // ticks after LEVEL UP that the portcullis rises
export const orbHolds = () => !!(G.orb && !(G.orb.st === 'done' && G.orb.t >= GATE_AT));

// ---------------------------------------------------------------- sparks: a capped list
// k: 0 a square, 1 a streak drawn back along its flight, 2 a twinkling cross
const P = [];
const CAP = () => (phone() ? 150 : 300);
function spark(x, y, vx, vy, R, life, o = {}) {
  if (P.length >= CAP()) return null;
  const q = { x, y, vx, vy, R, life, t: 0, k: o.k ?? 0, s: o.s ?? 2, g: o.g ?? 0, dr: o.dr ?? 0.96, ph: irnd(0, 7) }; P.push(q); return q;
}
function stepSparks() {
  for (const q of P) { q.t++; q.vx *= q.dr; q.vy = q.vy * q.dr + q.g; q.x += q.vx; q.y += q.vy; }
  for (let i = P.length - 1; i >= 0; i--) if (P[i].t >= P[i].life) P.splice(i, 1);
}
const colAt = (R, f) => R[Math.min(R.length - 1, Math.floor(f * R.length))];
function cross(ctx, x, y, c, core, arm) {
  ctx.fillStyle = c; ctx.fillRect(x - arm, y, arm, 1); ctx.fillRect(x + 1, y, arm, 1); ctx.fillRect(x, y - arm, 1, arm); ctx.fillRect(x, y + 1, 1, arm);
  ctx.fillStyle = core; ctx.fillRect(x, y, 1, 1);
}
function drawSparks(ctx, cx, cy) {
  for (const q of P) {
    const f = q.t / q.life, c = colAt(q.R, f), x = Math.round(q.x - cx), y = Math.round(q.y - cy);
    if (f > 0.75 && (q.t + q.ph) & 1) continue;   // the last of a spark flickers out
    if (q.k === 1) { const n = clamp(Math.round(Math.hypot(q.vx, q.vy) * 1.6), 1, 8); ctx.fillStyle = c; ctx.fillRect(x, y, 2, 2); ctx.fillStyle = colAt(q.R, Math.min(1, f + 0.25)); for (let i = 1; i <= n; i++) ctx.fillRect(Math.round(q.x - (q.vx * i) / 1.6 - cx), Math.round(q.y - (q.vy * i) / 1.6 - cy), 1, 1); }
    else if (q.k === 2) cross(ctx, x, y, c, f < 0.5 ? '#ffffff' : c, ((q.t + q.ph) >> 2) % 3 === 0 ? 2 : 1);
    else if (q.k === 3) { const arm = f < 0.4 ? 4 : f < 0.7 ? 3 : 2; cross(ctx, x, y, colAt(q.R, Math.min(1, f + 0.3)), q.R[0], arm); cross(ctx, x, y, c, q.R[0], Math.max(1, arm - 2)); }   // a star: a long cross with a bright heart
    else { ctx.fillStyle = c; ctx.fillRect(x, y, q.s, q.s); }
  }
}

// ---------------------------------------------------------------- pictures made once and kept
// a dithered disc of light: denser toward the middle
const DISCS = new Map();
function disc(R, col, lv) {
  const key = R + col + lv; let c = DISCS.get(key); if (c) return c;
  const S = R * 2 + 1; c = canvasOf(S, S); const x = c.getContext('2d'); x.fillStyle = col;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const d = Math.hypot(i - R, j - R) / R; if (d <= 1 && BAYER[((j & 3) << 2) | (i & 3)] < lv * (1 - d) * (1 + d)) x.fillRect(i, j, 1, 1); }
  DISCS.set(key, c); return c;
}
// the soul: a white heart set up and to the left (the one light), gold round it, a shell of violet and a plum line
// on its shadow side only
const BODY = new Map();
function bodyArt(R) {
  let c = BODY.get(R); if (c) return c;
  const o = R + 1, S = R * 2 + 3; c = canvasOf(S, S); const x = c.getContext('2d');
  for (let j = -o; j <= o; j++) for (let i = -o; i <= o; i++) {
    const d = Math.hypot(i, j); let col = null;
    if (d <= R + 0.35) {
      const dc = Math.hypot(i + R * 0.3, j + R * 0.3), u = (d * 0.45 + dc * 0.55) / R;
      col = d > R - 0.8 ? V[2] : d > R - 1.9 ? (i + j < 0 ? V[0] : V[1]) : u < 0.22 ? W[0] : u < 0.42 ? W[1] : u < 0.62 ? W[2] : u < 0.8 ? W[3] : V[0];
    } else if (d <= R + 1.3 && i + j > 1) col = V[4];
    if (col) { x.fillStyle = col; x.fillRect(o + i, o + j, 1, 1); }
  }
  BODY.set(R, c); return c;
}
const drawBody = (ctx, x, y, R) => ctx.drawImage(bodyArt(R), x - R - 1, y - R - 1);
// a four-pointed glint: long arms across, shorter ones down, short violet diagonals; the tips flicker
function flare(ctx, x, y, L, t) {
  const arm = (dx, dy, len, cols) => { for (let k = 1; k <= len; k++) { const f = k / (len + 1); if (f > 0.55 && (k + t) & 1) continue; ctx.fillStyle = colAt(cols, f); ctx.fillRect(x + dx * k, y + dy * k, 1, 1); } };
  for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) arm(dx, dy, dy ? Math.round(L * 0.75) : L, W);
  const d = Math.round(L * 0.36); if (d > 1) for (const [dx, dy] of [[1, 1], [-1, -1], [1, -1], [-1, 1]]) arm(dx, dy, d, [W[1], V[0], V[1]]);
}
// a ring of light, dotted as it thins
function ring(ctx, x, y, r, col, gap) {
  const n = Math.max(16, Math.round(r * 7)); ctx.fillStyle = col;
  for (let k = 0; k < n; k++) { if (gap && (k >> 1) % gap) continue; const a = (k / n) * Math.PI * 2; ctx.fillRect(Math.round(x + Math.cos(a) * r), Math.round(y + Math.sin(a) * r * 0.86), 2, 2); }
}
// a flash: a disc of light that opens out from the soul and thins away in four steps (never a screen over everything)
const FLASH = [[12, 15], [22, 11], [32, 7], [40, 3]];   // [radius, density of 16] for each two-tick step

// ---------------------------------------------------------------- the soul
// G.orb: { st: rise | burst | fall | hover | take | done, t, x, y, vy, tx, base, lv, n, area, trail, rings, flash, motes }
const RISE_G = 0.3, HOVER = 30;   // its slowing as it climbs; how far over the floor it hangs (his chest)
export function resetOrb() { G.orb = null; P.length = 0; }
// a lord has fallen: the soul leaves the body at (x, y)
// clear: where it should come to rest, in open air beside the body on his side of it (not in the carcass, nor among
// what the lord dropped)
export function spawnOrb(x, y, lv, area, clear = x) {
  let top = y; while (top > y - 180 && top > 24 && !solid(x, top - 10)) top -= 4;   // the ceiling over it
  const view = G.cam ? G.cam.y + (G.wh || 360) * 0.3 : 0;   // it bursts a third of the way down the view, clear of the banner
  const h = clamp(Math.min(y - top - 36, y - view, 110), 24, 150);
  G.orb = { st: 'rise', t: 0, x, y, vy: -Math.sqrt(2 * RISE_G * h), tx: x, base: y, clear, lv, n: G.night ? 1 : levelsFor(lv), area, trail: [], rings: [], flash: null, motes: null, glow: 0 };
  (G.save.orbs = G.save.orbs || {})[area] = { lv, x: Math.round(x), y: null };
  sfx('orbRise');
}
// a soul left hanging (the page was closed on it): back where it hung, in the room of its lord
export function restoreOrb(area, fx, fy) {
  const o = G.save.orbs && G.save.orbs[area]; if (!o) return;
  const x = o.x ?? fx, base = o.y ?? (fy - HOVER);
  G.orb = { st: 'hover', t: 0, x, y: base, vy: 0, tx: x, base, lv: o.lv ?? 0, n: G.night ? 1 : levelsFor(o.lv ?? 0), area, trail: [], rings: [], flash: null, motes: null, glow: 0 };
}
// where it may come to rest: over floor he can stand on, clear of walls, out of any liquid; the nearest such place
// (the ground first: a ledge or a gallery a lord has laid in its arena only if there is no ground anywhere near)
function settle(o) {
  for (const plats of [false, true]) for (let k = 0; k < 40; k++) for (const s of k ? [1, -1] : [1]) {
    const x = clamp((o.clear ?? o.x) + s * k * 12, 40, G.rw - 40), f = floorAt(x, o.y - 8, o.y + 700, plats);
    if (f === null || solid(x, f - HOVER) || solid(x, f - HOVER - 10) || liquidAt(x, f - 4)) continue;
    o.tx = x; o.base = f - HOVER; return;
  }
  o.tx = o.x; o.base = o.y + 60;
}
const RINGR = [W[0], W[0], W[1], V[0], V[1], V[2]];   // a ring goes white, lavender, violet as it opens
function burst(o, big) {
  o.flash = { t: 0, x: o.x, y: o.y }; G.shake = Math.max(G.shake, big ? 6 : 7);
  o.rings.push({ r: 4, v: 4.6, t: 0, life: 24, R: RINGR }, { r: 2, v: 2.9, t: 0, life: 34, R: [W[1], W[2], W[3], V[1], V[2]] });
  for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2, sp = rnd(2.6, 3.6); spark(o.x, o.y, Math.cos(a) * sp, Math.sin(a) * sp * 0.86, i & 1 ? [W[0], W[1], V[0], V[1]] : [W[0], W[2], W[3], W[4]], irnd(30, 40), { k: 3, dr: 0.93 }); }   // eight stars thrown out on the ring
  const n = phone() ? 28 : 52;
  for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + rnd(-0.1, 0.1), sp = rnd(1.2, 6.4); spark(o.x, o.y, Math.cos(a) * sp, Math.sin(a) * sp, pickOf(MIX), irnd(26, 52), { k: sp > 4 ? 1 : 2, dr: 0.91, g: 0.03 }); }
}
// the hero walks into it
// the motes: a score of bright beads, each with a short wake, flung out, then wound round him on a tightening spiral
const MOTER = [[W[0], W[1], W[3], W[4]], [W[0], W[2], W[3], W[5]], [W[0], V[0], V[1], V[2]], [M[0], M[1], M[2], M[3]]];
function take(o) {
  const n = phone() ? 16 : 24, p = G.player, dir = Math.random() < 0.5 ? -1 : 1;
  o.st = 'take'; o.t = 0; o.touched = true; o.c = { x: o.x, y: o.y }; o.motes = [];
  for (let i = 0; i < n; i++) o.motes.push({ a: (i / n) * Math.PI * 2 + rnd(-0.12, 0.12), r: 2, vr: rnd(4, 7), w: dir * rnd(0.09, 0.15), ph: rnd(0, 6.3), R: MOTER[i % MOTER.length], big: i % 3 === 0, x: o.x, y: o.y, tr: [], done: false });
  burst(o, true); G.freeze = Math.max(G.freeze, 5); sfx('orbTake');
  if (G.save.orbs) delete G.save.orbs[o.area];
  p.inv = Math.max(p.inv || 0, 60);
}
// every mote is in him: the experience
function award(o) {
  const s = G.save, p = G.player, from = s.lvl; let xp = 0; for (let i = 0; i < o.n; i++) xp += xpFor(s.lvl + i);
  gainXp(xp);
  G.banner = { text: s.lvl - from > 1 ? 'LEVEL UP × ' + (s.lvl - from) : 'LEVEL UP', sub: 'LEVEL ' + (s.lvl - from > 1 ? from + ' → ' : '') + s.lvl, t: 0, gold: true };
  number(p.x, p.y - 74, '+' + xp + ' EXP', W[3], true);
  o.st = 'done'; o.t = 0; o.flash = { t: 0, x: p.x, y: p.y - 34 }; storeSave();
}

export function updateOrb() {
  const o = G.orb; if (!o) { if (P.length) stepSparks(); return; }
  const p = G.player; o.t++; if (o.flash && ++o.flash.t >= FLASH.length * 2) o.flash = null; if (o.glow > 0) o.glow--;
  for (const r of o.rings) { r.t++; r.r += r.v; r.v *= 0.93; } o.rings = o.rings.filter((r) => r.t < r.life);
  if (o.st === 'rise') {
    o.trail.unshift([o.x, o.y]); if (o.trail.length > 7) o.trail.pop();
    o.vy += RISE_G; o.y += o.vy;
    for (let i = 0; i < 2; i++) spark(o.x + rnd(-3, 3), o.y + rnd(0, 5), rnd(-0.5, 0.5), rnd(0.6, 2.2), pickOf(MIX), irnd(14, 28), { k: 1, dr: 0.94 });
    if (o.vy >= 0) { o.st = 'burst'; o.t = 0; o.trail.length = 0; burst(o, false); sfx('orbBurst'); }
  } else if (o.st === 'burst') {
    if (o.t >= 30) { o.st = 'fall'; o.t = 0; o.vy = 0; settle(o); }
  } else if (o.st === 'fall') {
    o.vy = Math.min(o.vy + 0.012, 0.5); o.y += o.vy; o.x += (o.tx - o.x) * 0.025;
    if (o.t % 3 === 0) spark(o.x + rnd(-5, 5), o.y + rnd(2, 6), rnd(-0.2, 0.2), rnd(0.2, 0.7), pickOf([W, V]), irnd(20, 34), { k: 2, dr: 0.98 });
    if (o.y >= o.base) { o.y = o.base; o.st = 'hover'; o.t = 0; if (G.save.orbs && G.save.orbs[o.area]) { G.save.orbs[o.area].x = Math.round(o.tx); G.save.orbs[o.area].y = Math.round(o.base); } }
  } else if (o.st === 'hover') {
    o.x += (o.tx - o.x) * 0.05; o.y = o.base + Math.sin(o.t * 0.055) * 3;
    if (o.t % 4 === 0) { const a = rnd(0, Math.PI * 2), d = rnd(6, 16); spark(o.x + Math.cos(a) * d, o.y + Math.sin(a) * d, 0, rnd(0.1, 0.35), pickOf(MIX), irnd(18, 32), { k: 2, dr: 1 }); }
    if (o.t % 70 === 35) sfx('orbChime');
  }
  if ((o.st === 'burst' || o.st === 'fall' || o.st === 'hover') && o.t > 4 && p && !p.dead && overlap(hbox(p), [o.x - 10, o.y - 10, 20, 20])) take(o);   // caught as it falls, too
  if (o.st === 'take') {
    // out for a beat, then round and round him on a spiral that tightens to his chest; each comes home when it is close
    const tx = p.x, ty = p.y - 34, c = o.c; let left = 0;
    if (o.t > 10) { c.x += (tx - c.x) * 0.08; c.y += (ty - c.y) * 0.08; }
    for (const m of o.motes) {
      if (m.done) continue; left++;
      m.tr.unshift([m.x, m.y]); if (m.tr.length > 4) m.tr.length = 4;
      if (o.t < 14) { m.r += m.vr; m.vr *= 0.84; m.a += m.w * 0.5; }
      else { const k = o.t - 14, rT = Math.max(0, 46 - k * 0.62) * (0.85 + 0.15 * Math.sin(m.ph + k * 0.2)); m.r += (rT - m.r) * 0.12; m.a += m.w * (1 + k * 0.025); }
      m.x = c.x + Math.cos(m.a) * m.r; m.y = c.y + Math.sin(m.a) * m.r * 0.78;
      if (o.t > 30 && m.r < 6 + (m.ph % 3)) { m.done = true; o.glow = 22; if (G.tick - (o.chimeT || 0) > 2) { o.chimeT = G.tick; sfx('orbIn'); } spark(tx + rnd(-6, 6), ty + rnd(-12, 12), rnd(-0.5, 0.5), rnd(-1.4, -0.3), W, irnd(12, 20), { k: 2 }); }
    }
    if (!left || o.t > 200) award(o);
  } else if (o.st === 'done') {
    if (o.t % 3 === 0 && o.t < 60) spark(p.x + rnd(-12, 12), p.y - rnd(4, 50), rnd(-0.2, 0.2), rnd(-1.6, -0.6), pickOf([W, V]), irnd(18, 30), { k: 2, dr: 0.99 });
    // the gift told, the way out opens
    if (o.t === GATE_AT && G.ents.some((e) => e.type === 'bar' && e.kind === 'portc' && !e.open)) G.msg = { text: 'THE PORTCULLIS RISES.', t: 0 };
    if (o.t > GATE_AT + 4) G.orb = null;
  }
  stepSparks();
}

// the light it throws on the wall and the floor (drawn with the room's light pools, behind everyone), and its flashes,
// behind him so that he stands dark against them
export function drawOrbUnder(ctx, cx, cy) {
  const o = G.orb; if (!o) return;
  const lit = (x, y, R1, R2, k) => { const a = disc(R1, V[2], Math.round(6 * k)), b = disc(R2, V[1], Math.round(8 * k)); ctx.drawImage(a, Math.round(x - R1 - cx), Math.round(y - R1 - cy)); ctx.drawImage(b, Math.round(x - R2 - cx), Math.round(y - R2 - cy)); };
  if (o.st !== 'take' && o.st !== 'done') lit(o.x, o.y, 32, 17, o.st === 'burst' ? 1 : 0.8 + 0.2 * Math.sin(o.t * 0.1));
  if (o.flash) { const [R, lv] = FLASH[Math.min(FLASH.length - 1, o.flash.t >> 1)]; ctx.drawImage(disc(R, W[1], lv), Math.round(o.flash.x - R - cx), Math.round(o.flash.y - R - cy)); }
}
// the soul itself, its sparks and rings, and the flash (in front of everyone)
export function drawOrb(ctx, cx, cy) {
  const o = G.orb;
  if (o) {
    const x = Math.round(o.x - cx), y = Math.round(o.y - cy);
    for (const r of o.rings) ring(ctx, x, y, r.r, colAt(r.R, r.t / r.life), r.t > r.life * 0.5 ? 2 : 0);
    if (o.st === 'rise') o.trail.forEach(([tx, ty], i) => { if (i) { const R = Math.max(1, 5 - i); ctx.drawImage(disc(R, V[Math.min(4, i >> 1)], 16), Math.round(tx - R - cx), Math.round(ty - R - cy)); } });
    if (o.st === 'rise' || o.st === 'burst' || o.st === 'fall' || o.st === 'hover') {
      const pulse = Math.round(Math.sin(o.t * 0.12)), big = o.st === 'burst' ? Math.max(0, Math.round(5 - o.t / 5)) : 0, R = 8 + pulse * (o.st === 'hover' ? 1 : 0) + big;
      const orbit = (front) => { for (let k = 0; k < 4; k++) { const a = o.t * 0.07 + (k * Math.PI) / 2, f = Math.sin(a) > 0; if (f !== front) continue; cross(ctx, Math.round(x + Math.cos(a) * 17), Math.round(y + Math.sin(a) * 5 + Math.cos(a) * 3), front ? V[0] : V[2], front ? W[1] : V[1], front ? 1 : 1); } };
      orbit(false); drawBody(ctx, x, y, R); flare(ctx, x, y, o.st === 'burst' ? Math.max(12, 40 - o.t) : 12 + Math.round(3 * Math.sin(o.t * 0.15)), o.t); orbit(true);
    }
    if (o.motes) for (const m of o.motes) {
      if (m.done) continue;
      for (let i = m.tr.length - 1; i >= 1; i--) { ctx.fillStyle = m.R[Math.min(3, i)]; ctx.fillRect(Math.round(m.tr[i][0] - cx), Math.round(m.tr[i][1] - cy), 2, 2); }   // its wake, darkening down its ramp
      const mx = Math.round(m.x - cx), my = Math.round(m.y - cy);
      if (m.big) { ctx.fillStyle = m.R[1]; ctx.fillRect(mx - 1, my, 4, 2); ctx.fillRect(mx, my - 1, 2, 4); ctx.fillStyle = m.R[0]; ctx.fillRect(mx, my, 2, 2); }   // a bead of three
      else { ctx.fillStyle = m.R[0]; ctx.fillRect(mx, my, 2, 2); }
    }
  }
  drawSparks(ctx, cx, cy);
}
