// How the thirty spells look and what they do once he lets them go. The table of them is spells.js; their frames are
// the lazy atlases spell_<id> (painted by tools/art/packs/spells.mjs). Every cast runs the same five stages:
//   wind-up    the spell's floor glyph is written under him, a small ring turns at his palm, light gathers to it
//   release    the glyph flares, the palm throws out a burst
//   the spell  its own layered effect (a core, a rim or halo, trailing embers or shards, afterimages), lighting the room
//   impact     a burst, with shake and hit-stop on the heavy ones, and a dithered flash over the view on the biggest
//   aftermath  scorch, frost, stains and motes left on the floor that fade out in dithered steps
// No alpha anywhere: flashes and darkenings are dither screens, lights are dithered discs, decals fade by frames painted
// in checker steps. Nothing is rotated or scaled: every angle and size is a frame of its own.
// Phones: particles, decals and lights are capped, and nothing makes a canvas per frame (light discs and lazy frames are
// made once and kept).
import { G, rnd, irnd, clamp, overlap } from './state.js';
import { SPELLS } from './spells.js';
import { ART, draw, need, veil, swept } from './assets.js';
import { floorAt, solid } from './world.js';
import { smite, foes, foeBox } from './enemies.js';
import { voice } from './audio.js';
import { number } from './fx.js';
import { drawTechsUnder } from './techs.js';   // (a cycle, but only called at run time)

// ---------------------------------------------------------------- colours (master palette, as the painters use them)
// particle ramps run bright to dark: a particle walks down its ramp as it ages
const RAMP = {
  fire: ['#ffffff', '#fff3a8', '#ffc23c', '#f47a18', '#c83a0c', '#7a1608'],
  coal: ['#ffc23c', '#f47a18', '#c83a0c', '#7a1608', '#2a0613'],
  smoke: ['#4c4f76', '#353558', '#24223f', '#17152a'],
  ice: ['#cceeee', '#8cc4d2', '#5296b4', '#2e6c94', '#1c4874'],
  storm: ['#ffffff', '#cfeeff', '#8fb4ee', '#5b63c8', '#3d6cc0', '#24408c'],
  holy: ['#fffbe6', '#fff6c4', '#f7d868', '#d9a633', '#a8721c', '#6e4312'],
  dark: ['#da86c8', '#ae46a8', '#82248a', '#581466', '#350a42', '#1a0624'],
  blood: ['#ff7a6a', '#d42a2a', '#981020', '#5e0818', '#2a0410'],
  wind: ['#fffbe6', '#cceeee', '#7fc4b4', '#3c8d8a', '#1c4a48'],
  earth: ['#b9c4d6', '#8f98b5', '#6a7095', '#4c4f76', '#353558'],
  dust: ['#84603a', '#634027', '#44291f', '#2a1a1c'],
};
// lights: [core, rim]; the dark's light is a darkness, with a violet edge
const LIT = { fire: ['#f47a18', '#c83a0c'], ice: ['#5296b4', '#2e6c94'], storm: ['#74a8e8', '#3d6cc0'], holy: ['#f7d868', '#a8721c'], dark: ['#04030c', '#581466'], blood: ['#d42a2a', '#7a1124'], wind: ['#7fc4b4', '#346e5f'], earth: ['#b58d3e', '#6b4421'], white: ['#cfeeff', '#74a8e8'] };
const VEIL = { fire: '#c83a0c', ice: '#cceeee', storm: '#ffffff', holy: '#fff6c4', dark: '#da86c8', blood: '#d42a2a', wind: '#cceeee', earth: '#84603a' };
const PALM = { fire: '#ffc23c', ice: '#8cc4d2', storm: '#cfeeff', holy: '#f7d868', dark: '#ae46a8', blood: '#d42a2a', wind: '#7fc4b4', earth: '#b58d3e' };

// ---------------------------------------------------------------- the view, the dead, the frames
const VW = () => G.ww || G.vw, VH = () => G.wh || G.vh;
let FZ = [];                                                 // the foes, once a tick
let CX = 0, CY = 0;                                          // the camera, while drawing
const AT = (id) => 'spell_' + id;
const N = (a, part) => { const m = ART.atlases[a]; return (m && m.parts && m.parts[part]) || 1; };
const fr = (ctx, a, part, i, x, y, flip = false) => draw(ctx, a, part + '_' + i, x - CX, y - CY, flip);
const floorY = (x, y, down = 220) => floorAt(x, y - 30, y + down, true);
const phone = () => G.phone ?? (G.phone = typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches);

// ---------------------------------------------------------------- particles: a fixed pool, capped
const P = [], FREE = [];
const PCAP = () => (phone() ? 170 : 340);
// k: 0 square, 1 streak (drawn back along its motion), 2 mote (a small cross), 3 ember (a square that flickers)
function spawn(x, y, vx, vy, ramp, life, o = {}) {
  if (P.length >= PCAP()) return null;
  const q = FREE.pop() || {};
  q.x = x; q.y = y; q.vx = vx; q.vy = vy; q.r = RAMP[ramp] || ramp; q.life = life; q.t = 0; q.k = o.k ?? 0; q.s = o.s ?? 2; q.g = o.g ?? 0; q.dr = o.dr ?? 1; q.fy = o.fy ?? null; q.home = o.home || null; q.r0 = o.r0 ?? 0;
  P.push(q); return q;
}
function burst(x, y, n, ramp, o = {}) {
  const sp = o.sp ?? 2.4, life = o.life ?? 26;
  for (let i = 0; i < n; i++) { const a = o.a !== undefined ? o.a + rnd(-(o.spread ?? 0.6), o.spread ?? 0.6) : rnd(0, Math.PI * 2), v = sp * rnd(0.35, 1); spawn(x + rnd(-2, 2), y + rnd(-2, 2), Math.cos(a) * v + (o.vx || 0), Math.sin(a) * v + (o.vy || 0), ramp, life * rnd(0.6, 1), o); }
}
function updateParts() {
  for (let i = P.length - 1; i >= 0; i--) {
    const q = P[i]; q.t++;
    if (q.home) { const h = q.home, dx = h.hx - q.x, dy = h.hy - q.y, d = Math.hypot(dx, dy) || 1; q.vx += (dx / d) * 0.55; q.vy += (dy / d) * 0.55; q.vx *= 0.88; q.vy *= 0.88; if (d < 4) q.t = q.life; }
    q.vy += q.g; q.vx *= q.dr; q.vy *= q.dr; q.x += q.vx; q.y += q.vy;
    if (q.fy !== null && q.y > q.fy) { q.y = q.fy; q.vy *= -0.35; q.vx *= 0.6; }
    if (q.t >= q.life) { P[i] = P[P.length - 1]; P.pop(); FREE.push(q); }
  }
}
function drawParts(ctx) {
  for (const q of P) {
    const r = q.r, i = clamp(q.r0 + Math.floor((q.t / q.life) * (r.length - q.r0)) + (q.k === 3 && (q.t >> 2) & 1 ? 1 : 0), 0, r.length - 1), x = Math.round(q.x) - CX, y = Math.round(q.y) - CY;
    if (x < -12 || y < -12 || x > VW() + 12 || y > VH() + 12) continue;
    ctx.fillStyle = r[i];
    if (q.k === 1) { const v = Math.hypot(q.vx, q.vy) || 1, ux = q.vx / v, uy = q.vy / v, l = clamp(Math.round(v * 2), 3, 10); ctx.fillRect(x, y, 2, 2); for (let j = 2; j < l; j++) ctx.fillRect(Math.round(x - ux * j), Math.round(y - uy * j), 1, 1); }
    else if (q.k === 2) { ctx.fillRect(x - 1, y, 3, 1); ctx.fillRect(x, y - 1, 1, 3); }
    else if (q.s > 2) { const s = q.t > q.life * 0.7 ? q.s - 1 : q.s; ctx.fillRect(x, y + 1, s + 1, s - 1); ctx.fillRect(x + 1, y, s - 1, s + 1); }   // a lump: its corners knocked off
    else { ctx.fillRect(x, y, q.s, q.s); if (!q.k && q.vx * q.vx + q.vy * q.vy > 1.4) { const v = Math.hypot(q.vx, q.vy); ctx.fillRect(Math.round(x - (q.vx / v) * 2), Math.round(y - (q.vy / v) * 2), q.s, q.s); } }   // a drop or a crumb, drawn out while it is quick
  }
}

// ---------------------------------------------------------------- lights: dithered discs pushed into G.lights
// Each spell light lives one tick (the casts push them afresh); lights that outlast a moment decay from TL.
let LQ = [], TL = [];
const RB = [10, 14, 20, 28, 38, 50, 64, 82, 104, 130, 160];
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
const DISCS = new Map(); swept(() => DISCS.clear());   // (docs/MEMORY.md)
function disc(R, c1, c2, dark) {
  const key = R + c1 + c2; let c = DISCS.get(key); if (c) return c;
  const S = R * 2; c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'), im = x.createImageData(S, S), d = im.data;
  const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)], A = rgb(c1), B = rgb(c2);
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
    const r = Math.hypot(i + 0.5 - R, j + 0.5 - R) / R; if (r >= 1) continue;
    const b = BAYER[(j & 3) * 4 + (i & 3)], big = R >= 50, core = dark ? (r < 0.55 ? 9 : r < 0.8 ? 5 : 0) : big ? (r < 0.18 ? 6 : r < 0.4 ? 2 : 0) : (r < 0.28 ? 8 : r < 0.5 ? 3 : 0), rim = dark ? (r > 0.86 && r < 0.94 ? 4 : 0) : big ? (r < 0.7 ? 1 : 0) + (r < 0.4 ? 1 : 0) : (r < 0.8 ? 1 : 0);
    let col = null; if (b < core) col = A; else if (b >= 15 - rim) col = B; if (!col) continue;
    const k = (j * S + i) * 4; d[k] = col[0]; d[k + 1] = col[1]; d[k + 2] = col[2]; d[k + 3] = 255;
  }
  x.putImageData(im, 0, 0); DISCS.set(key, c); return c;
}
function drawSpellLight(ctx, l, cx, cy) {
  const R = RB.find((b) => b >= l.r) || RB[RB.length - 1], c = disc(R, l.c[0], l.c[1], l.c[0] === '#04030c');
  const x = ((Math.round(l.x) - R) & ~3) - cx, y = ((Math.round(l.y) - R) & ~3) - cy; if (x > VW() || y > VH() || x < -2 * R || y < -2 * R) return;
  ctx.drawImage(c, x, y);
}
const lite = (x, y, r, el) => { if (LQ.length < (phone() ? 6 : 10)) LQ.push({ x, y, r, c: LIT[el] || el, sl: 1, draw: drawSpellLight }); };
const glow = (x, y, r, el, life) => TL.push({ x, y, r, el, t: 0, life });
function syncLights() {
  for (const l of TL) { l.t++; lite(l.x, l.y, l.r * (1 - l.t / l.life) + 8, l.el); }
  TL = TL.filter((l) => l.t < l.life);
  if (G.lights) { const keep = G.lights.filter((l) => !l.sl); keep.push(...LQ); G.lights = keep; }
  LQ = [];
}

// ---------------------------------------------------------------- screen moments
let FL = null;   // a flash over the whole view, coming down in dithered steps
const flash = (col, lv = 12, step = 2) => { const now = FL ? FL.lv - 4 * Math.floor((G.tick - FL.t0) / FL.step) : 0; if (lv >= now) FL = { col, lv: Math.min(col === '#ffffff' || col === '#fffbe6' ? 8 : col === '#fff3a8' || col === '#fff6c4' || col === '#cfeeff' ? 8 : 6, lv), step, t0: G.tick }; };   // counted in G.tick, so it fades through a hit-stop
const shake = (n) => { G.shake = Math.max(G.shake || 0, n); };
const freeze = (n) => { G.freeze = Math.max(G.freeze || 0, n); };

// ---------------------------------------------------------------- one-shot sprites and decals
let FX = [], DEC = [];
// a sprite animation: part of atlas a at (x, y). o: dur, loop (ticks), under, flip, vx vy g fy (a thrown piece), idx (a fixed frame)
function play(a, part, x, y, o = {}) { const f = { a, part, x, y, t: 0, dur: o.dur ?? 3, loop: o.loop || 0, under: !!o.under, flip: !!o.flip, vx: o.vx || 0, vy: o.vy || 0, g: o.g || 0, fy: o.fy ?? null, idx: o.idx ?? null, follow: o.follow || null, top: !!o.top }; if (FX.length < 90) FX.push(f); return f; }
function updateFx() {
  for (const f of FX) {
    f.t++; if (f.follow) { const [x, y] = f.follow(); f.x = x; f.y = y; }
    if (f.vx || f.vy || f.g) { f.vy += f.g; f.x += f.vx; f.y += f.vy; if (f.fy !== null && f.y > f.fy) { f.y = f.fy; f.vy *= -0.3; f.vx *= 0.55; if (Math.abs(f.vy) < 0.6) { f.vy = 0; f.g = 0; f.vx = 0; } } }
    const n = N(f.a, f.part); f.dead = f.loop ? f.t >= f.loop : f.idx !== null ? f.t >= 40 : f.t >= n * f.dur;
  }
  FX = FX.filter((f) => !f.dead);
  for (const d of DEC) d.t++;
  DEC = DEC.filter((d) => d.t < d.life);
}
function drawFxList(ctx, under) {
  for (const f of FX) { if (f.under !== under || f.top) continue; const n = N(f.a, f.part), i = f.idx !== null ? f.idx : f.loop ? Math.floor(f.t / f.dur) % n : Math.min(n - 1, Math.floor(f.t / f.dur)); fr(ctx, f.a, f.part, i, f.x, f.y, f.flip); }
}
// a decal on the floor: frame 0 while it is fresh, then down its dithered steps, then gone
function decal(a, part, x, y, life = 360, flip = false) { if (DEC.length >= (phone() ? 16 : 28)) DEC.shift(); DEC.push({ a, part, x, y, t: 0, life, flip }); }
function decalAt(a, part, x, y, reach = 60, life) { for (const d of [0, -12, 12, -24, 24]) { const f = floorY(x + d, y, reach); if (f !== null && f >= y - 14) { decal(a, part, x + d, f, life); return f; } } return null; }   // at the foot of the wall it broke on, never on the wall's head
function drawDecals(ctx) {
  for (const d of DEC) { const n = N(d.a, d.part), u = d.t / d.life, i = n === 1 ? 0 : u < 0.45 ? 0 : Math.min(n - 1, 1 + Math.floor(((u - 0.45) / 0.55) * (n - 1))); fr(ctx, d.a, d.part, i, d.x, d.y, d.flip); }
}

// ---------------------------------------------------------------- hitting them
function heal(n) { const s = G.save; if (n <= 0 || s.hp >= s.hpMax || G.player.dead) return; const v = Math.min(n, s.hpMax - s.hp); s.hp += v; number(G.player.x, G.player.y - 60, '+' + v, '#7fe08a'); }
// a blow of the spell: k of its power. The hit-stop and the shake are the spell's own (soft), not one per foe struck.
function hit(c, z, k = 1, o = {}) {
  if (o.again === undefined && c.hits.has(z)) return false; c.hits.add(z);
  return smite(z, Math.max(1, Math.round(c.dmg * k)), o.fx ?? G.player.x, o.y ?? z.y - 30, { cls: o.heavy ? 'heavy' : o.cls || 'stab', soft: true, slow: c.sp.slow, stun: o.hold ?? c.sp.hold, push: o.push ?? c.sp.push, el: c.el, onKill: c.sp.leech ? () => heal(c.sp.leech) : null });
}
// a blow that may land again every `every` ticks (fields, flames, gales)
function tickHit(c, z, k, every, o = {}) { const last = c.cool.get(z) ?? -999; if (c.t - last < every) return false; c.cool.set(z, c.t); return hit(c, z, k, { ...o, again: true }); }
const inBox = (b) => FZ.filter((z) => overlap(b, foeBox(z)));
const mid = (z) => { const b = foeBox(z); return [b[0] + b[2] / 2, b[1] + b[3] / 2, b]; };
function ahead(c, range, n = 1) {
  const p = G.player, f = c.face, list = FZ.filter((z) => (Math.sign(z.x - p.x) === f || Math.abs(z.x - p.x) < 16) && Math.abs(z.x - p.x) < range && Math.abs(z.y - p.y) < 140);
  list.sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x)); return n === 1 ? list[0] || null : list.slice(0, n);
}
const onView = () => FZ.filter((z) => z.x > G.cam.x - 10 && z.x < G.cam.x + VW() + 10 && z.y > G.cam.y && z.y < G.cam.y + VH() + 60);

// ---------------------------------------------------------------- sound: a voice for each element
function hear(el, what) {
  const T = voice.tone, Nz = voice.noise;
  if (what === 'gather') { const f = { fire: 220, ice: 880, storm: 440, holy: 660, dark: 110, blood: 180, wind: 520, earth: 90 }[el] || 300; T('sine', f, f * 2, 0.35, 0.06); Nz(0.3, 0.06, 400, 2400, 2); return; }
  if (what === 'cast') { ({ fire: () => { Nz(0.35, 0.3, 300, 1400, 0.8, 'lowpass'); T('sawtooth', 120, 60, 0.25, 0.08); }, ice: () => { T('triangle', 1600, 2400, 0.14, 0.1); Nz(0.2, 0.2, 5000, 8000, 3); }, storm: () => { Nz(0.18, 0.4, 3000, 800, 1); T('square', 90, 40, 0.15, 0.1); }, holy: () => { [880, 1320, 1760].forEach((f, i) => T('sine', f, 0, 0.6, 0.08, { at: i * 0.03 })); }, dark: () => { T('sawtooth', 110, 55, 0.4, 0.09); Nz(0.4, 0.2, 200, 80, 1, 'lowpass'); }, blood: () => { Nz(0.25, 0.3, 700, 120, 3, 'lowpass'); T('sine', 200, 80, 0.2, 0.15); }, wind: () => { Nz(0.5, 0.3, 400, 2600, 1.5); }, earth: () => { T('sine', 70, 35, 0.4, 0.3); Nz(0.3, 0.3, 300, 80, 0.8, 'lowpass'); } }[el] || (() => {}))(); return; }
  if (what === 'boom') { ({ fire: () => { Nz(0.7, 0.55, 900, 60, 0.7, 'lowpass'); T('sine', 80, 30, 0.6, 0.4); }, storm: () => { Nz(0.9, 0.6, 2400, 60, 0.6, 'lowpass'); T('square', 60, 25, 0.5, 0.2); }, holy: () => { [523, 659, 784, 1047].forEach((f, i) => T('triangle', f, 0, 1.2, 0.1, { at: i * 0.02 })); Nz(0.5, 0.2, 2000, 400, 1); }, dark: () => { T('sawtooth', 60, 25, 0.8, 0.25); Nz(0.8, 0.4, 600, 50, 0.7, 'lowpass'); }, earth: () => { T('sine', 55, 25, 0.7, 0.45); Nz(0.6, 0.5, 500, 60, 0.7, 'lowpass'); } }[el] || (() => { Nz(0.4, 0.4, 1200, 200, 1); T('sine', 120, 50, 0.3, 0.2); }))(); return; }
  if (what === 'hit') { ({ fire: () => Nz(0.2, 0.25, 900, 200, 0.8, 'lowpass'), ice: () => { T('triangle', 2200, 1400, 0.08, 0.08); Nz(0.12, 0.2, 6000, 3000, 2); }, storm: () => Nz(0.12, 0.3, 4000, 900, 1), holy: () => T('sine', 1320, 0, 0.3, 0.08), dark: () => T('sawtooth', 90, 45, 0.18, 0.1), blood: () => Nz(0.15, 0.3, 600, 100, 3, 'lowpass'), wind: () => Nz(0.1, 0.2, 2600, 4800, 2), earth: () => { T('sine', 90, 40, 0.15, 0.25); Nz(0.1, 0.2, 400, 100, 0.8, 'lowpass'); } }[el] || (() => {}))(); return; }
  if (what === 'bell') { const f = 660 * Math.pow(2, irnd(0, 4) / 5); T('sine', f, 0, 0.9, 0.12); T('sine', f * 2.76, 0, 0.5, 0.04); }
}

// ---------------------------------------------------------------- things in flight (inside a cast)
// q: x y vx vy g, part, dur, r (half size), life, pierce, ghost (afterimages), seek (turn rate) / sp (top speed),
//    idx(q) a frame of its own choosing, emit(c, q) each tick, onHit(c, q, z), onEnd(c, q, how) how: wall floor out foe
function proj(c, o) { const q = { t: 0, vx: 0, vy: 0, g: 0, dur: 3, r: 5, life: 90, ghost: true, tr: [], hit: new Set(), ...o }; c.ps.push(q); return q; }
function updateProj(c) {
  for (const q of c.ps) {
    q.t++;
    if (q.seek) { const z = q.target && !q.target.dead && FZ.includes(q.target) ? q.target : (q.target = nearestTo(q.x, q.y, 200)); if (z) { const [mx, my] = mid(z), dx = mx - q.x, dy = my - q.y, d = Math.hypot(dx, dy) || 1; q.vx += (dx / d) * q.seek; q.vy += (dy / d) * q.seek; } const v = Math.hypot(q.vx, q.vy); if (v > q.sp) { q.vx *= q.sp / v; q.vy *= q.sp / v; } }
    q.vy += q.g; q.x += q.vx; q.y += q.vy;
    if (q.t % 2 === 0) { q.tr.unshift(q.x, q.y); if (q.tr.length > 8) q.tr.length = 8; }
    if (q.emit) q.emit(c, q);
    if (!q.ghostly && solid(q.x, q.y)) { end(c, q, 'wall'); continue; }
    if (q.vy > 0 && !q.ghostly) { const f = floorAt(q.x, q.y - 6, q.y + 2, true); if (f !== null && q.y >= f - 1) { q.y = f; end(c, q, 'floor'); continue; } }
    const box = [q.x - q.r - (q.long || 0) * (q.vx > 0 ? 1 : 0), q.y - q.r, q.r * 2 + (q.long || 0), q.r * 2];
    if (q.onHit) for (const z of FZ) { if (q.hit.has(z) || !overlap(box, foeBox(z))) continue; q.hit.add(z); q.onHit(c, q, z); if (!q.pierce) { end(c, q, 'foe', z); break; } }
    if (q.dead) continue;
    if (q.t > q.life || q.x < G.cam.x - 120 || q.x > G.cam.x + VW() + 120 || q.y > G.cam.y + VH() + 120) end(c, q, 'out');
  }
  c.ps = c.ps.filter((q) => !q.dead);
}
function end(c, q, how, z) { if (q.dead) return; q.dead = true; if (q.onEnd) q.onEnd(c, q, how, z); }
function drawProj(ctx, c) {
  for (const q of c.ps) {
    if (q.hide) continue;
    const n = N(c.a, q.part), i = q.idx ? q.idx(q) : Math.floor(q.t / q.dur) % n, flip = q.noflip ? false : q.vx < 0;
    if (q.ghost && q.tr.length >= 8) { fr(ctx, c.a, q.part + 'H', i, q.tr[6], q.tr[7], flip); fr(ctx, c.a, q.part + 'G', i, q.tr[2], q.tr[3], flip); }
    fr(ctx, c.a, q.part, i, q.x, q.y, flip);
  }
}
function nearestTo(x, y, range) { let best = null, bd = range; for (const z of FZ) { const [mx, my] = mid(z), d = Math.hypot(mx - x, my - y); if (d < bd) { bd = d; best = z; } } return best; }

// ---------------------------------------------------------------- lightning, drawn on the grid
// a jagged path from a to b by midpoint displacement: its strides are never shorter than nine pixels, so its corners stay sharp
function jag(ax, ay, bx, by, rough = 0.22, depth = 5) {
  const pts = [[ax, ay], [bx, by]];
  for (let d = 0; d < depth; d++) { const out = [pts[0]]; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], l = Math.hypot(x1 - x0, y1 - y0), o = (Math.random() - 0.5) * l * rough * 2.4, m = rnd(0.36, 0.64); if (l > 9) out.push([x0 + (x1 - x0) * m + (-(y1 - y0) / (l || 1)) * o, y0 + (y1 - y0) * m + ((x1 - x0) / (l || 1)) * o]); out.push(pts[i]); } pts.length = 0; pts.push(...out); }
  return pts;
}
// a stroke of lightning along those corners, three hard tones: a deep edge, a pale flank on its shaded side, a white core.
// It is thick at its root and thins from `tip` (a share of its length) to its point; size 0 is a fork: flank and core alone.
const STROKE = { storm: ['#24408c', '#8fb4ee', '#ffffff'], holy: ['#a8721c', '#f7d868', '#fffbe6'], dark: ['#581466', '#da86c8', '#fffbe6'] };
function bolt(ctx, pts, size = 1, el = 'storm', tip = 0.5) {
  const c = STROKE[el] || STROKE.storm, n = pts.length - 1;
  for (let pass = size ? 0 : 1; pass < 3; pass++) { ctx.fillStyle = c[pass];
    for (let i = 0; i < n; i++) {
      const u = i / n, w = Math.max(1, Math.round((1 + size) * (u < tip ? 1 : 1 - 0.7 * ((u - tip) / (1 - tip))))), g = pass === 0 ? w + 2 : pass === 1 ? w + 1 : w, o = pass === 1 ? w >> 1 : g >> 1, [x0, y0] = pts[i], [x1, y1] = pts[i + 1], m = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
      for (let k = 0; k <= m; k++) { const t = k / m; ctx.fillRect(Math.round(x0 + (x1 - x0) * t) - CX - o, Math.round(y0 + (y1 - y0) * t) - CY - o, g, g); }
    } }
}
const branch = (pts, n, len) => { const out = [], e = pts[pts.length - 1], a0 = Math.atan2(e[1] - pts[0][1], e[0] - pts[0][0]); for (let k = 0; k < n; k++) { const [x, y] = pts[irnd(1, Math.max(1, pts.length - 2))], a = a0 + (Math.random() < 0.5 ? -1 : 1) * rnd(0.45, 1.2), l = len * rnd(0.6, 1.2); out.push(jag(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l, 0.3, 3)); } return out; };   // forks leave it forward, never back
// a filled disc, in rows
function disc0(ctx, x, y, R, style) { ctx.fillStyle = style; for (let dy = -Math.floor(R); dy <= R; dy++) { const w = Math.floor(Math.sqrt(R * R - dy * dy)); ctx.fillRect(Math.round(x) - w - CX, Math.round(y) + dy - CY, w * 2, 1); } }
// a turning ring of light or shadow: n arcs, each thick in its middle and pointed at both ends, lit along its upper edge.
// o.half: only its far side (-1) or its near side (1), so a thing can stand inside it; cols: [body, lit edge]
function sweep(ctx, x, y, rx, ry, w, cols, n = 3, fill = 0.8, turn = 0, o = {}) {
  const per = (Math.PI * 2) / n, m = Math.max(5, Math.ceil(((rx + ry) * 1.6 * fill) / n));
  for (let pass = 0; pass < 2; pass++) { ctx.fillStyle = cols[pass];
    for (let k = 0; k < n; k++) for (let i = 0, px = null, py = 0; i <= m; i++) {
      const v = i / m, a = turn + k * per + v * per * fill, sn = Math.sin(a); if (o.half && (sn >= 0 ? 1 : -1) !== o.half) { px = null; continue; }
      const t = Math.max(1, Math.round(w * Math.sin(Math.PI * (0.06 + v * 0.88)) * (sn < 0 ? 0.7 : 1))), X = Math.round(x + Math.cos(a) * rx) - CX, Y = Math.round(y + sn * ry) - CY, x0 = px === null ? X : Math.min(X, px), y0 = px === null ? Y : Math.min(Y, py), wd = px === null ? 1 : Math.abs(X - px) + 1, up = px === null ? 0 : Math.abs(Y - py);   // each stride joins the last one: never a row of beads
      if (!pass) ctx.fillRect(x0, y0 - (t >> 1), wd, t + up); else if (t > 1) ctx.fillRect(x0, y0 - (t >> 1), wd, 1); px = X; py = Y;
    } }
}

// ---------------------------------------------------------------- the casts
G.casts = G.casts || [];
const handOf = (p) => (p.over && p.over !== 'castCrouch' ? [p.x + 27 * p.face, p.y - 43] : p.state === 'crouch' ? [p.x + 20 * p.face, p.y - 24] : [p.x + 16 * p.face, p.y - 38]);
const S = {};   // the spells' scripts: w (wind-up ticks), go(c) at release, tick(c) after it, draw / under(c, ctx), end(c) when done

export function castSpell(p, id, dmg) {
  const sp = SPELLS[id], s = S[id]; if (!sp || !s) return false;
  const [hx, hy] = handOf(p), c = { id, sp, el: sp.el, a: AT(id), t: 0, w: s.w, face: p.face, hx, hy, x: p.x, y: p.y, dmg, hits: new Set(), cool: new Map(), ps: [], dk: 0, live: true };
  need(c.a); G.casts.push(c); hear(c.el, 'gather');
  return s.w;
}
export function resetSpells() { G.casts = []; P.length = 0; FX = []; DEC = []; TL = []; LQ = []; FL = null; if (G.lights) G.lights = G.lights.filter((l) => !l.sl); }
let warm = null;
export function updateSpells() {
  const p = G.player, eq = G.save && G.save.eq && G.save.eq.spell; FZ = foes();
  if (eq && SPELLS[eq]) { const a = AT(eq); if (need(a)) { prewarm(a); if (eq === 'nighttide' && VH() < 240 && (ART.atlases[a] || {}).warm && need(LOW)) prewarm(LOW); } }
  for (const c of G.casts) {
    c.t++; need(c.a);
    if (c.t < c.w) { windup(c, p); continue; }
    if (c.t === c.w) { release(c, p); S[c.id].go(c, p); continue; }
    if (S[c.id].tick) S[c.id].tick(c, p);
    updateProj(c);
    if (c.t > c.w + (c.dur ?? 200) && !c.ps.length && !c.hold) c.live = false;
  }
  G.casts = G.casts.filter((c) => c.live);
  updateWard(p); updateParts(); updateFx(); syncLights();
}
// the frames of a new spell are cut out a few at a time while it waits, so the first cast does not stall
function prewarm(a) {
  const at = ART.atlases[a]; if (!at || !at.fc || at.warm) return;
  if (!warm || warm.a !== a || warm.fc !== at.fc) warm = { a, fc: at.fc, keys: Object.keys(at.frames), i: 0, ctx: (warm && warm.ctx) || document.createElement('canvas').getContext('2d') };
  for (let k = 0; k < 4 && warm.i < warm.keys.length; k++, warm.i++) { draw(warm.ctx, a, warm.keys[warm.i], -999, -999, false); draw(warm.ctx, a, warm.keys[warm.i], -999, -999, true); }
  if (warm.i >= warm.keys.length) at.warm = true;
}
function windup(c, p) {
  const [hx, hy] = handOf(p); c.hx = hx; c.hy = hy; c.face = p.face; c.x = p.x; c.y = p.y;
  const u = c.t / c.w;
  if (c.t % 2 === 0) for (let k = 0; k < (phone() ? 1 : 2); k++) { const a = rnd(0, Math.PI * 2), r = rnd(20, 34); spawn(hx + Math.cos(a) * r, hy + Math.sin(a) * r, -Math.sin(a) * 1.2, Math.cos(a) * 1.2, c.el === 'earth' ? 'dust' : c.el, 30, { k: 2, home: c }); }
  lite(hx, hy, 10 + 22 * u, c.el); lite(p.x, p.y - 4, 18 + 18 * u, c.el);
  if (S[c.id].wind) S[c.id].wind(c, p, u);
}
function release(c, p) {
  burst(c.hx, c.hy, phone() ? 8 : 14, c.el === 'earth' ? 'dust' : c.el, { sp: 2.6, life: 18, k: 1 });
  glow(c.hx, c.hy, 46, c.el, 10); hear(c.el, 'cast'); c.rel = c.t;
}
const since = (c) => c.t - c.w;   // ticks since he let it go

export function drawSpellsUnder(ctx, cx, cy) {
  CX = cx; CY = cy;
  let dk = 0, tint = null; for (const c of G.casts) { dk = Math.max(dk, c.dk || 0); if (c.tint) tint = c.tint; }
  if (dk > 0) veil(ctx, 0, 0, VW(), VH(), '#04030c', dk);   // the light drunk out of the room (behind him and the dead)
  if (tint) veil(ctx, 0, 0, VW(), VH(), tint[0], tint[1]);
  if (FL) { const lv = FL.lv - 4 * Math.floor((G.tick - FL.t0) / FL.step); if (lv <= 0) FL = null; else veil(ctx, 0, 0, VW(), VH(), FL.col, lv); }   // the flash lights the room, never him or the dead
  drawDecals(ctx);
  const p = G.player;
  for (const c of G.casts) {
    // the floor glyph: written on through the wind-up, flares at the release, then breaks up in two frames
    const k = c.t < c.w ? Math.min(2, Math.floor((c.t / c.w) * 3.2)) : c.t < c.w + 5 ? 3 : c.t < c.w + 10 ? 4 : c.t < c.w + 15 ? 5 : -1;
    if (k >= 0) { if (c.t < c.w && p.onGround) { c.lx = p.x; c.ly = p.y; } if (c.lx !== undefined) fr(ctx, c.a, 'glyphF', k, c.lx, c.ly + 1); }
    if (S[c.id].under) S[c.id].under(c, ctx);
  }
  drawFxList(ctx, true); drawTechsUnder(ctx, cx, cy); drawWardUnder(ctx);
}
export function drawSpells(ctx, cx, cy) {
  CX = cx; CY = cy;
  for (const c of G.casts) {
    if (c.t < c.w) { fr(ctx, c.a, 'glyphH', (c.t >> 2) % 4, c.hx, c.hy, c.face < 0); if (S[c.id].windDraw) S[c.id].windDraw(c, ctx); continue; }
    if (S[c.id].draw) S[c.id].draw(c, ctx); drawProj(ctx, c);
  }
  drawFxList(ctx, false); drawParts(ctx); drawWard(ctx);
}
// over everything, the front layer too: the top sprites
export function drawSpellsTop(ctx, cx, cy) {
  CX = cx; CY = cy;
  for (const c of G.casts) if (c.t >= c.w && S[c.id].top) S[c.id].top(c, ctx);
  for (const f of FX) if (f.top) { const n = N(f.a, f.part), i = f.loop ? Math.floor(f.t / f.dur) % n : Math.min(n - 1, Math.floor(f.t / f.dur)); fr(ctx, f.a, f.part, i, f.x, f.y, f.flip); }
}

// ---------------------------------------------------------------- shared moments
function impact(c, x, y, part, o = {}) {
  if (part) play(c.a, part, x, y, { dur: o.dur ?? 3, flip: o.flip ?? c.face < 0, under: o.under });
  burst(x, y, Math.round((o.n ?? 12) * (phone() ? 0.6 : 1)), o.ramp || c.el, { sp: o.sp ?? 2.6, life: o.life ?? 24, k: o.k ?? 3, g: o.g ?? 0.04, dr: 0.96 });
  glow(x, y, o.lite ?? 40, o.el || c.el, o.liteT ?? 16); if (o.shake) shake(o.shake); if (o.freeze) freeze(o.freeze); if (o.sound !== false) hear(c.el, o.heavy ? 'boom' : 'hit');
}
// motes that drift up off a place for a while (the aftermath that is not on the floor)
function motes(x, y, w, n, ramp, up = 0.5) { for (let i = 0; i < n; i++) spawn(x + rnd(-w, w), y - rnd(0, 6), rnd(-0.2, 0.2), -rnd(up * 0.5, up), ramp, rnd(30, 60), { k: 2, r0: 1 }); }

// ================================================================ FIRE
S.ember = {
  w: 9,
  windDraw: (c, ctx) => fr(ctx, c.a, 'hand', (c.t >> 1) % 3, c.hx, c.hy + 4, c.face < 0),
  go(c) {
    proj(c, { x: c.hx, y: c.hy, vx: c.face * 5.4, part: 'ball', dur: 3, life: 80,
      emit: (c, q) => { if (q.t % 2 === 0) spawn(q.x - c.face * 8, q.y + rnd(-3, 3), -c.face * rnd(0.2, 0.8), -rnd(0.2, 0.7), 'fire', 22, { k: 3, r0: 1 }); lite(q.x, q.y, 28, 'fire'); },
      onHit: (c, q, z) => hit(c, z, 1),
      onEnd: (c, q) => { impact(c, q.x, q.y, 'burst', { n: 16, lite: 50, shake: 3 }); decalAt(c.a, 'scorch', q.x, q.y, 50); motes(q.x, q.y, 6, 4, 'fire'); } });
  },
};
// the meteor: the sky reddens, a burning stone comes down out of the top of the view onto them and the floor goes up
const FALL = [0.5, 0.866];
S.cinderrain = {
  w: 26,
  wind: (c, p, u) => { c.tint = ['#2a0613', Math.round(u * 6)]; },
  go(c, p) {
    const z = ahead(c, 300), tx = z ? z.x : p.x + c.face * 150, ty = floorY(tx, p.y) ?? p.y, fx = FALL[0] * c.face, fy = FALL[1], d = Math.max(240, ty - G.cam.y + 60);
    c.tint = ['#2a0613', 6]; c.dur = 160;
    proj(c, { x: tx - fx * d, y: ty - fy * d, vx: fx * 7.5, vy: fy * 7.5, part: 'meteor', dur: 3, ghost: false, ghostly: true, life: 200, r: 10, noflip: true, flip: c.face < 0,
      emit: (c, q) => { for (let k = 0; k < (phone() ? 1 : 2); k++) spawn(q.x + rnd(-6, 6), q.y + rnd(-6, 6), -fx * rnd(1, 2.5), -fy * rnd(1, 2.5), 'fire', 28, { k: 3 }); if (q.t % 3 === 0) spawn(q.x - fx * 30, q.y - fy * 30, -fx, -fy - 0.4, 'smoke', 40, { s: 3 }); lite(q.x, q.y, 70, 'fire'); if (q.y >= ty) { q.y = ty; end(c, q, 'floor'); } },
      onEnd: (c, q) => {
        const x = q.x, y = ty; flash('#fff3a8', 16, 2); freeze(9); shake(16); hear('fire', 'boom'); c.tint = null;
        play(c.a, 'blast', x, y, { dur: 4 }); play(c.a, 'land', x, y, { dur: 3, under: true });
        for (const o of [-1, 1]) for (let k = 1; k <= 3; k++) { const fxx = x + o * k * 22, f = floorY(fxx, y, 30); if (f !== null) play(c.a, 'fire', fxx, f, { dur: 4, loop: 120 - k * 12, under: true }); }
        for (let k = 0; k < 7; k++) { const vx = rnd(-4, 4), f = y; play(c.a, 'rock', x + rnd(-10, 10), y - 10, { idx: k % 4, vx, vy: -rnd(4, 7), g: 0.3, fy: f }); }
        burst(x, y - 20, phone() ? 18 : 36, 'fire', { sp: 5, life: 40, k: 3, g: 0.08, dr: 0.97 }); burst(x, y - 10, 10, 'smoke', { sp: 1.5, life: 70, s: 3, vy: -0.8 });
        decal(c.a, 'crater', x, y, 600); decal(c.a, 'scorch', x, y, 520); glow(x, y - 40, 160, 'fire', 60);
        for (const z2 of inBox([x - 80, y - 110, 160, 112])) hit(c, z2, 1, { heavy: true, fx: x });
        c.burn = { x, y, t: 0 };
      } });
    // a few cinders come down with it
    for (let k = 0; k < 4; k++) { const cx2 = tx + rnd(-110, 110), cy2 = floorY(cx2, p.y) ?? ty, dd = d * rnd(0.7, 1.2); proj(c, { x: cx2 - fx * dd, y: cy2 - fy * dd, vx: fx * 6, vy: fy * 6, part: 'cinder', dur: 3, ghost: false, ghostly: true, life: 200, noflip: true, flip: c.face < 0, emit: (c, q) => { if (q.t % 2) spawn(q.x, q.y, -fx, -fy, 'fire', 18, { k: 3, r0: 1 }); if (q.y >= cy2) { q.y = cy2; end(c, q, 'floor'); } }, onEnd: (c, q) => { impact(c, q.x, q.y - 4, null, { n: 10, lite: 30, sound: false }); decal(c.a, 'scorch', q.x, q.y, 300); for (const z2 of inBox([q.x - 16, q.y - 40, 32, 40])) hit(c, z2, 0.3); } }); }
  },
  tick(c) { if (c.burn) { const b = c.burn; b.t++; lite(b.x, b.y - 20, 60 - b.t * 0.3, 'fire'); if (b.t < 110) for (const z of inBox([b.x - 70, b.y - 40, 140, 40])) tickHit(c, z, 0.12, 24); if (b.t % 4 === 0 && b.t < 100) spawn(b.x + rnd(-60, 60), b.y - 4, 0, -rnd(0.5, 1.2), 'fire', 30, { k: 3, r0: 1 }); } },
  top(c, ctx) { for (const q of c.ps) if (q.part === 'meteor') { const n = N(c.a, 'meteor'); fr(ctx, c.a, 'meteor', Math.floor(q.t / 3) % n, q.x, q.y, c.face < 0); } },
};
// draw the meteor in the top pass only (over the front layer: it comes out of the sky)
S.cinderrain.draw = (c, ctx) => { for (const q of c.ps) if (q.part === 'meteor') q.hide = true; };
S.pyre = {
  w: 18,
  go(c, p) {
    const z = ahead(c, 220), x = z ? z.x : p.x + c.face * 80, y = floorY(x, p.y) ?? p.y; c.px = x; c.py = y; c.dur = 80;
    play(c.a, 'sigil', x, y, { dur: 3, under: true });
  },
  tick(c) {
    const s = since(c), x = c.px, y = c.py;
    if (s === 10) { hear('fire', 'boom'); shake(9); freeze(4); flash('#f47a18', 8, 2); play(c.a, 'pillar', x, y, { dur: 5 }); decal(c.a, 'scorch', x, y, 600); for (const z of inBox([x - 26, y - 176, 52, 178])) hit(c, z, 1, { heavy: true, fx: x }); }
    if (s > 10 && s < 55) { lite(x, y - 60, 90, 'fire'); lite(x, y - 2, 50, 'fire'); for (const z of inBox([x - 22, y - 170, 44, 172])) tickHit(c, z, 0.15, 14); if (s % 2 === 0) spawn(x + rnd(-14, 14), y - rnd(20, 150), rnd(-0.6, 0.6), -rnd(1, 2.4), 'fire', 30, { k: 3 }); }
    if (s === 40) for (let k = 0; k < 3; k++) play(c.a, 'smoke', x + rnd(-12, 12), y - 150 - k * 10, { dur: 6, vy: -0.6 });
    if (s === 60) motes(x, y, 14, 8, 'fire');
  },
};
S.coalring = {
  w: 16,
  go(c, p) {
    const y = floorY(p.x, p.y) ?? p.y; c.px = p.x; c.py = y; c.dur = 60;
    play(c.a, 'ring', p.x, y, { dur: 3, under: true }); flash('#f47a18', 6, 2); shake(6); hear('fire', 'boom');
    c.walls = [-1, 1].map((d) => ({ x: p.x + d * 14, d, t: 0 }));
    for (let k = 0; k < 8; k++) play(c.a, 'coal', p.x + rnd(-30, 30), y - 20, { idx: k & 1, vx: rnd(-3, 3), vy: -rnd(2, 4), g: 0.25, fy: y });
  },
  tick(c) {
    lite(c.px, c.py - 8, 70 - since(c), 'fire');
    for (const w of c.walls) { if (w.dead) continue; w.t++; w.x += w.d * 4; const f = floorY(w.x, c.py, 24); if (f === null || solid(w.x, f - 10) || w.t > 34) { w.dead = true; continue; } w.y = f;
      lite(w.x, f - 10, 36, 'fire'); if (w.t % 6 === 0) decal(c.a, 'scorch', w.x, f, 300); if (w.t % 2 === 0) spawn(w.x + rnd(-8, 8), f - rnd(4, 20), -w.d * 0.3, -rnd(0.5, 1.5), 'fire', 22, { k: 3 });
      for (const z of inBox([w.x - 14, f - 34, 28, 34])) hit(c, z, 1, { push: 3, fx: w.x - w.d * 20 }); }
  },
  draw(c, ctx) { for (const w of c.walls || []) if (!w.dead && w.y !== undefined) fr(ctx, c.a, 'wall', (w.t >> 1) % N(c.a, 'wall'), w.x, w.y, w.d < 0); },
};

// ================================================================ ICE
S.frostshard = {
  // a star of frost in the palm; three long splinters fanned out, each dragging a wake of frost mist and glitter; where
  // one breaks, a white star and a burst of crystal, and rime crystals left standing on the floor
  w: 9,
  windDraw: (c, ctx) => fr(ctx, c.a, 'hand', Math.min(2, (c.t * 3 / c.w) | 0), c.hx, c.hy),
  go(c) {
    shake(2);
    [-14, 0, 14].forEach((deg, k) => { const a = (deg * Math.PI) / 180; proj(c, { x: c.hx, y: c.hy, vx: c.face * Math.cos(a) * 6.6, vy: Math.sin(a) * 6.6, part: 'shard', idx: (q) => k * 2 + ((q.t >> 2) & 1), life: 60, r: 6, long: 20,
      emit: (c, q) => { if (q.t % 2 === 0) spawn(q.x - q.vx * 3 + rnd(-3, 3), q.y + rnd(-4, 4), -q.vx * 0.05, rnd(-0.3, 0.3), 'ice', 22, { k: 2, r0: 0 }); lite(q.x, q.y, 30, 'ice'); },
      onHit: (c, q, z) => hit(c, z, 1, { again: true }),
      onEnd: (c, q) => { impact(c, q.x, q.y, 'shatter', { n: 14, lite: 56, k: 2, shake: 4, flip: false, dur: 3 }); for (let n = 0; n < 6; n++) spawn(q.x, q.y, rnd(-2.6, 2.6), -rnd(1, 3.4), 'ice', 30, { g: 0.18, s: 2, k: 0 }); decalAt(c.a, 'rime', q.x, q.y, 60, 480); } }); });
  },
};
S.rimelance = {
  w: 20,
  windDraw: (c, ctx) => fr(ctx, c.a, 'grow', Math.min(6, Math.floor((c.t / c.w) * 7)), c.hx - (c.face < 0 ? 0 : 0), c.hy, c.face < 0),
  go(c) {
    const len = 66; freeze(2);
    proj(c, { x: c.hx + c.face * len, y: c.hy, vx: c.face * 8.5, part: 'fly', dur: 4, pierce: true, long: len, r: 4, life: 70,
      emit: (c, q) => { if (q.t % 2 === 0) spawn(q.x - c.face * rnd(10, 60), q.y + rnd(-3, 3), 0, rnd(-0.3, 0.3), 'ice', 20, { k: 2, r0: 1 }); lite(q.x - c.face * 30, q.y, 40, 'ice'); },
      onHit: (c, q, z) => { hit(c, z); const [mx, my] = mid(z); impact(c, mx, my, 'mist', { n: 10, lite: 30, k: 0, freeze: 3, shake: 3, flip: false }); },
      onEnd: (c, q) => { impact(c, q.x, q.y, 'burst', { n: 14, lite: 56, k: 0, shake: 4, flip: c.face < 0 }); decalAt(c.a, 'rime', q.x, q.y, 60, 480); motes(q.x, q.y, 8, 5, 'ice', 0.3); } });
  },
};
S.hailfall = {
  w: 16,
  go(c, p) {
    const z = ahead(c, 260), x = z ? z.x : p.x + c.face * 110, fy = floorY(x, p.y) ?? p.y, top = Math.max(G.cam.y + 34, fy - 128);
    c.cx = x; c.cy = top; c.fy = fy; c.dur = 110; c.tint = ['#0a1430', 6];
  },
  tick(c) {
    const s = since(c); lite(c.cx, c.cy + 20, 60, 'ice'); lite(c.cx, c.fy - 10, 50, 'ice');
    if (s > 12 && s < 92 && s % 3 === 0) { const x = c.cx + rnd(-70, 70), y = c.cy + 12, f = floorY(x, c.fy - 20, 120) ?? c.fy;
      proj(c, { x, y, vx: c.face * 0.6, vy: 6.5, part: 'stone', idx: () => 0, noflip: true, life: 90, r: 4, ghostly: true,
        emit: (c, q) => { if (q.t % 2 === 0) spawn(q.x, q.y - 6, q.vx * 0.5, q.vy * 0.5, 'ice', 6, { k: 1 }); if (q.y >= f) { q.y = f; end(c, q, 'floor'); } },
        onHit: (c, q, z) => hit(c, z, 1, { again: true, fx: q.x }),
        onEnd: (c, q) => { play(c.a, 'chips', q.x, q.y, { dur: 3 }); burst(q.x, q.y - 2, 3, 'ice', { a: -Math.PI / 2, spread: 1.2, sp: 2, g: 0.2, life: 16, k: 0 }); if (q.y >= f - 1 && Math.random() < 0.35) decal(c.a, 'frost', q.x, q.y, 400); if (q.t % 2) hear('ice', 'hit'); } }); }
    if (s === 100) c.tint = null;
  },
  under(c, ctx) {},
  draw(c, ctx) { const s = since(c); if (s < 9) fr(ctx, c.a, 'gather', Math.min(2, s / 3 | 0), c.cx, c.cy); else if (s < 100) fr(ctx, c.a, 'cloud', (s >> 3) % 4, c.cx, c.cy); else fr(ctx, c.a, 'gather', clamp(2 - ((s - 100) / 4 | 0), 0, 2), c.cx, c.cy); },
};
S.wintersbreath = {
  w: 14,
  windDraw: (c, ctx) => fr(ctx, c.a, 'swirl', (c.t >> 1) % 4, c.hx, c.hy),
  go(c) { c.dur = 56; },
  tick(c, p) {
    const s = since(c); if (s > 50) return; const [hx, hy] = handOf(p); c.hx = hx; c.hy = hy; c.face = p.face;
    lite(hx + c.face * 60, hy, 60, 'ice'); if (s % 2 === 0) for (let k = 0; k < 2; k++) spawn(hx, hy + rnd(-4, 4), c.face * rnd(3, 6), rnd(-1.2, 1.2), 'ice', 26, { k: 1 });
    const b = c.face > 0 ? [hx, hy - 30, 150, 60] : [hx - 150, hy - 30, 150, 60];
    for (const z of inBox(b)) { if (tickHit(c, z, 0.34, 16, { fx: hx })) { const [mx, my] = mid(z); play(c.a, 'chip', mx + rnd(-6, 6), my + rnd(-10, 10), { dur: 4 }); } }
    if (s % 8 === 0) { const x = hx + c.face * rnd(30, 140), f = floorY(x, p.y, 40); if (f !== null) decal(c.a, 'frost', x, f, 420); }
  },
  // the gale blows behind the dead; before them only its mouth at his palm and one knife of ice in three
  under(c, ctx) { const s = since(c); if (s >= 0 && s <= 50) fr(ctx, c.a, 'gale', (s >> 2) % 4, c.hx, c.hy, c.face < 0); },
  draw(c, ctx) { const s = since(c), i = (s >> 2) % 4; if (s > 50) return; for (let k = 0; k < 3; k++) fr(ctx, c.a, 'knife', i * 3 + k, c.hx, c.hy, c.face < 0); fr(ctx, c.a, 'mouth', i, c.hx, c.hy, c.face < 0); },
};

// ================================================================ STORM
S.spark = {
  w: 7,
  go(c) {
    proj(c, { x: c.hx, y: c.hy, vx: c.face * 6.6, part: 'ball', dur: 2, life: 70,
      emit: (c, q) => { lite(q.x, q.y, 24 + (q.t & 3) * 4, 'storm'); if (q.t % 3 === 0) spawn(q.x, q.y, rnd(-2, 2), rnd(-2, 2), 'storm', 10, { k: 1 }); },
      onHit: (c, q, z) => hit(c, z),
      onEnd: (c, q) => { impact(c, q.x, q.y, 'hit', { n: 10, lite: 44, k: 1, shake: 2 }); decalAt(c.a, 'mark', q.x, q.y, 40, 360); } });
  },
  draw(c, ctx) { for (const q of c.ps) if (q.t % 2 === 0) bolt(ctx, jag(q.x, q.y, q.x - c.face * rnd(10, 18), q.y + rnd(-8, 8), 0.4, 2), 0); },
};
// the chain: a bolt to the first of them, and from each one struck to the next, one stroke at a time; each rings
S.bellchain = {
  w: 14,
  windDraw: (c, ctx) => fr(ctx, c.a, 'charge', (c.t >> 1) % 4, c.hx, c.hy),
  go(c, p) {
    c.arcs = []; c.dur = 70; c.struck = new Set(); c.queue = [];
    const z = ahead(c, 260);
    if (z) c.queue.push({ from: [c.hx, c.hy], z, at: 0, d: 0 });
    else c.arcs.push({ pts: jag(c.hx, c.hy, c.hx + c.face * 160, c.hy + rnd(-10, 10)), t: 0, a: [c.hx, c.hy], b: [c.hx + c.face * 160, c.hy] });
    flash('#cfeeff', 6, 2);
  },
  tick(c) {
    const s = since(c);
    for (const j of c.queue) if (!j.done && s >= j.at) {
      j.done = true; if (j.z.dead || c.struck.has(j.z) || c.struck.size >= 6) continue;
      const [mx, my] = mid(j.z); c.struck.add(j.z); c.arcs.push({ pts: jag(j.from[0], j.from[1], mx, my), t: 0, a: j.from, b: [mx, my] });
      hit(c, j.z, j.d ? 0.8 : 1, { fx: j.from[0], hold: 20 }); freeze(3); shake(4); hear('storm', 'hit'); hear('storm', 'bell');
      const bt = foeBox(j.z); play(c.a, 'bell', mx, bt[1] - 30, { dur: 4, flip: false, top: true }); decalAt(c.a, 'mark', mx, j.z.y - 4, 30, 420); glow(mx, my, 60, 'storm', 18);
      burst(mx, my, phone() ? 6 : 12, 'storm', { sp: 3, k: 1, life: 14 });
      const next = FZ.filter((o) => !c.struck.has(o) && Math.hypot(o.x - j.z.x, o.y - j.z.y) < 170).sort((a, b) => Math.hypot(a.x - j.z.x, a.y - j.z.y) - Math.hypot(b.x - j.z.x, b.y - j.z.y)).slice(0, 2);
      for (const n of next) c.queue.push({ from: [mx, my], z: n, at: s + 6, d: j.d + 1 });
    }
    for (const a of c.arcs) { a.t++; if (a.t % 2 === 0) { a.pts = jag(a.a[0], a.a[1], a.b[0], a.b[1]); a.br = branch(a.pts, 2, 18); } lite((a.a[0] + a.b[0]) / 2, (a.a[1] + a.b[1]) / 2, 50, 'storm'); }
    c.arcs = c.arcs.filter((a) => a.t < 14);
  },
  draw(c, ctx) { for (const a of c.arcs) { const sz = a.t < 5 ? 2 : 1; bolt(ctx, a.pts, sz); if (a.br && a.t < 8) for (const b of a.br) bolt(ctx, b, 0); } },
};
// the sky's one bolt
S.stormcall = {
  w: 26,
  wind: (c, p, u) => { c.dk = Math.round(u * 7); },
  windDraw: (c, ctx) => S.stormcall.clouds(c, ctx, Math.floor((c.t / c.w) * 3)),
  clouds(c, ctx, lit) { const n = Math.ceil(VW() / 180) + 2, x0 = Math.floor(G.cam.x / 180) * 180, dy = lit < 2 ? (2 - lit) * 10 : 0; for (let r = 0; r < 2; r++) for (let k = 0; k < n; k++) fr(ctx, c.a, lit === 9 && r ? 'cloudlit' : 'cloud', lit === 9 && r ? 0 : (k + r + (c.t >> 4)) % 4, x0 + k * 180 + r * 90 - 20, G.cam.y + 8 + r * 26 - dy); },
  go(c, p) {
    c.dk = 7; c.dur = 70; const z = ahead(c, 300) || nearestTo(p.x, p.y - 30, 400); c.tx = z ? z.x : p.x + c.face * 90; c.ty = floorY(c.tx, p.y) ?? p.y; c.strikes = [{ x: c.tx, y: c.ty, at: 1, big: 1 }];
    const more = FZ.filter((o) => o !== z && Math.abs(o.x - p.x) < VW() / 2).slice(0, 2); more.forEach((o, k) => c.strikes.push({ x: o.x, y: floorY(o.x, o.y) ?? o.y, at: 14 + k * 10, big: 0 }));
  },
  tick(c) {
    const s = since(c);
    for (const st of c.strikes) {
      if (s === st.at) {
        st.pts = jag(st.x + rnd(-30, 30), G.cam.y + 30, st.x, st.y, 0.16, 6); st.br = branch(st.pts, 4, 40); st.t = 0;
        if (st.big) { flash('#ffffff', 16, 1); freeze(9); shake(18); hear('storm', 'boom'); glow(st.x, st.y - 60, 160, 'white', 40); } else { flash('#cfeeff', 8, 1); shake(8); hear('storm', 'boom'); glow(st.x, st.y - 40, 90, 'storm', 24); }
        play(c.a, st.big ? 'strike' : 'lesser', st.x, st.y, { dur: 3 }); decal(c.a, 'crater', st.x, st.y, 600);
        for (const z of inBox([st.x - (st.big ? 50 : 26), st.y - 90, st.big ? 100 : 52, 92])) hit(c, z, st.big ? 1 : 0.5, { heavy: !!st.big, fx: st.x });
        burst(st.x, st.y - 6, phone() ? 12 : 26, 'storm', { a: -Math.PI / 2, spread: 1.3, sp: 4.5, g: 0.18, k: 1, life: 22 });
      }
      if (st.pts) { st.t++; if (st.t % 2 === 0 && st.t < 12) { st.pts = jag(st.pts[0][0], st.pts[0][1], st.x, st.y, 0.16, 6); st.br = branch(st.pts, 4, 40); } if (st.t < 14) lite(st.x, st.y - 40, 80, 'white'); }
    }
    if (s > 40) c.dk = Math.max(0, 7 - ((s - 40) >> 2));
  },
  draw(c, ctx) { const s = since(c); this.clouds(c, ctx, c.strikes.some((st) => st.pts && st.t < 4) ? 9 : 3); for (const st of c.strikes) if (st.pts && st.t < 14) { bolt(ctx, st.pts, st.t < 6 ? (st.big ? 3 : 2) : 1); if (st.t < 8) for (const b of st.br) bolt(ctx, b, st.big ? 1 : 0); } void s; },
};
S.thunderring = {
  w: 18,
  windDraw: (c, ctx) => fr(ctx, c.a, 'aura', (c.t >> 1) % 4, G.player.x, G.player.y),
  go(c, p) { c.dur = 36; c.cx = p.x; c.cy = p.y - 30; c.fy = floorY(p.x, p.y) ?? p.y; play(c.a, 'burst', c.cx, c.cy, { dur: 3 }); flash('#cfeeff', 8, 2); shake(8); hear('storm', 'boom'); decal(c.a, 'mark', p.x, c.fy, 520); glow(c.cx, c.cy, 110, 'storm', 30); },
  tick(c) {
    const s = since(c), R = Math.min(170, s * 8); c.R = R; if (s % 2 === 0) c.pts = null;
    for (const z of FZ) { const [mx, my] = mid(z), d = Math.hypot(mx - c.cx, (my - c.cy) * 1.4); if (d < R + 10) hit(c, z, 1, { fx: c.cx }); }
    if (R < 170) lite(c.cx, c.cy, R * 0.8 + 20, 'storm');
  },
  draw(c, ctx) {
    const s = since(c), R = c.R || 0; if (s > 28) return;
    if (!c.pts) {   // struck afresh every other tick: the front, forks thrown off it, and the last of the stroke before it
      c.pts = []; c.br = []; const n = 14 + ((R / 7) | 0); for (let k = 0; k < n; k++) { const a = ((k + rnd(-0.34, 0.34)) / n) * Math.PI * 2, r = R * (k & 1 ? 1.02 : 0.94) + (k & 1 ? rnd(1, 7) : -rnd(1, 7)); c.pts.push([c.cx + Math.cos(a) * r, c.cy + Math.sin(a) * r * 0.66]); } c.pts.push(c.pts[0]);
      for (let k = 0; k < (phone() ? 6 : 11); k++) { const p = c.pts[irnd(0, n - 1)], a = Math.atan2(p[1] - c.cy, p[0] - c.cx) + rnd(-0.5, 0.5), l = (k % 3 ? 1 : -1) * rnd(12, 34); c.br.push(jag(p[0], p[1], p[0] + Math.cos(a) * l, p[1] + Math.sin(a) * l, 0.3, 2)); }
    }
    if (s > 3 && s < 20) sweep(ctx, c.cx, c.cy, R * 0.74, R * 0.49, 3, ['#24408c', '#5b63c8'], 7, 0.62, s * 0.4);
    for (const b of c.br) bolt(ctx, b, 0); bolt(ctx, c.pts, s < 6 ? 3 : s < 14 ? 2 : s < 22 ? 1 : 0, 'storm', 2);
  },
};

// ================================================================ HOLY
S.vesperlight = {
  w: 10,
  go(c) {
    proj(c, { x: c.hx, y: c.hy - 4, vx: c.face * 2, vy: -0.4, seek: 0.12, sp: 2.6, part: 'orb', dur: 4, life: 220, r: 6, noflip: true,
      emit: (c, q) => { lite(q.x, q.y, 60, 'holy'); if (q.t % 2 === 0) spawn(q.x + rnd(-6, 6), q.y + rnd(-6, 6), -q.vx * 0.2, -0.3, 'holy', 40, { k: 2, r0: 0 }); },
      onHit: (c, q, z) => hit(c, z),
      onEnd: (c, q) => { impact(c, q.x, q.y, 'flare', { n: 20, lite: 110, liteT: 24, k: 2, shake: 6, freeze: 3, heavy: true, flip: false }); flash('#fff6c4', 3, 2); decalAt(c.a, 'mark', q.x, q.y, 60, 420); motes(q.x, q.y, 18, 10, 'holy', 0.8); } });
  },
};
// the bell tolls once over him, rings of light go out, and holy fire comes down on every one of them in sight
S.sanctus = {
  w: 30,
  windDraw: (c, ctx) => { const p = G.player; fr(ctx, c.a, 'bell', Math.min(3, (c.t / 6) | 0), p.x, p.y - 112); },
  wind: (c, p, u) => { c.tint = ['#3b2010', Math.round(u * 6)]; },
  go(c, p) {
    c.dur = 110; c.bx = p.x; c.by = p.y - 112; c.fy = floorY(p.x, p.y) ?? p.y; flash('#fff6c4', 12, 2); shake(8); hear('holy', 'boom');
    const list = onView(); c.cols = list.map((z, k) => ({ z, x: z.x, y: floorY(z.x, z.y) ?? z.y, at: 12 + k * 5 }));
    if (!c.cols.length) c.cols = [-1, 1].map((d, k) => ({ x: p.x + d * 90, y: floorY(p.x + d * 90, p.y) ?? p.y, at: 12 + k * 5 }));
  },
  tick(c) {
    const s = since(c); if (s === 40) c.tint = null; lite(c.bx, c.by + 20, 50, 'holy');
    for (const k of c.cols) {
      if (s === k.at) { if (k.z && !k.z.dead) { k.x = k.z.x; hit(c, k.z, 1, { heavy: true, fx: k.x }); } freeze(4); shake(10); hear('holy', 'hit'); play(c.a, 'foot', k.x, k.y, { dur: 4 }); decal(c.a, 'mark', k.x, k.y, 600); glow(k.x, k.y - 80, 120, 'holy', 40); }
      if (s > k.at && s < k.at + 40) { lite(k.x, k.y - 60, 80, 'holy'); if (s % 2 === 0) spawn(k.x + rnd(-14, 14), k.y - rnd(0, 120), 0, -rnd(0.8, 2), 'holy', 26, { k: 3 }); for (const z of inBox([k.x - 22, G.cam.y, 44, k.y - G.cam.y])) tickHit(c, z, 0.1, 15); }
      if (s === k.at + 44) motes(k.x, k.y, 16, 8, 'holy');
    }
  },
  draw(c, ctx) {
    const s = since(c);
    if (s < 30) fr(ctx, c.a, 'bell', clamp(3 + (s / 5 | 0), 3, 6), c.bx, c.by);
    if (s < 36) for (let k = 0; k < 3; k++) { const r = (s - k * 6) * 9; if (r > 0) sweep(ctx, c.bx, c.fy - 8, r, r * 0.3, [5, 4, 2][k] * (s > 24 ? 0.6 : 1), [['#f7d868', '#fffbe6'], ['#d9a633', '#f7d868'], ['#a8721c', '#d9a633']][k], 6 + k * 2, s < 18 ? 0.9 : 0.6, k * 0.4 + s * 0.02); }
  },
  // the columns stand behind the dead they fall on; only the light that splashes at their feet is before them
  under(c, ctx) {
    const s = since(c); if (s < 0) return;
    for (const k of c.cols) {
      const u = s - k.at; if (u < 0 || u > 40) continue; const top = G.cam.y - 8, n = N(c.a, 'col');
      if (u < 30 || (u & 1)) { for (let y = k.y - 48; y > top - 48; y -= 48) fr(ctx, c.a, 'col', (u >> 1) % n, k.x, y); fr(ctx, c.a, 'head', (u >> 2) % 4, k.x, Math.max(top + 38, G.cam.y + 38)); }
    }
  },
};
S.benediction = {
  w: 18,
  go(c, p) { c.dur = 70; heal(c.dmg); flash('#fff6c4', 6, 2); hear('holy', 'boom'); glow(p.x, p.y - 30, 100, 'holy', 50); for (let k = 0; k < 8; k++) play(c.a, 'feather', p.x + rnd(-40, 40), G.cam.y + rnd(10, 80), { idx: k % 4, vx: rnd(-0.3, 0.3), vy: rnd(0.6, 1.1), g: 0, fy: (floorY(p.x, p.y) ?? p.y) - 4 }); },
  tick(c, p) { const s = since(c); lite(p.x, p.y - 30, 80 - s * 0.6, 'holy'); if (s % 2 === 0 && s < 50) spawn(p.x + rnd(-14, 14), p.y - rnd(0, 50), 0, -rnd(0.4, 1), 'holy', 40, { k: 2 }); },
  // the light stands behind him, down to the floor at his heels
  under(c, ctx) { const p = G.player, s = since(c), n = N(c.a, 'shaft'); if (s < 0 || s >= 54 || (s > 48 && (s & 1))) return; for (let y = p.y - 48; y > G.cam.y - 96; y -= 48) fr(ctx, c.a, 'shaft', (s >> 1) % n, p.x, y); },
  draw(c, ctx) {
    const p = G.player, s = since(c); if (s > 48 && (s & 1)) return;
    fr(ctx, c.a, 'halo', Math.min(5, s >> 2), p.x, p.y - 62);
  },
};
S.haloward = {
  // a shaft of light pours down on him and a great halo comes down it, breaks in three, and the three turn about him
  w: 16,
  go(c, p) { c.dur = 40; G.buffs.ward = { t: c.sp.time, pow: c.sp.def, thorns: 0, el: 'holy', id: c.id, age: -24 }; play(c.a, 'shaft', p.x, p.y, { dur: 6, under: true, follow: () => [G.player.x, G.player.y] }); flash('#fff6c4', 3, 2); hear('holy', 'boom'); glow(p.x, p.y - 40, 90, 'holy', 30); },
  tick(c, p) { const s = since(c); if (s < 24) { lite(p.x, p.y + HALO + 10, 60, 'holy'); if (s % 2 === 0) spawn(p.x + rnd(-14, 14), p.y - rnd(60, 160), 0, 1.2, 'holy', 30, { k: 2 }); } if (s === 22) { burst(p.x, p.y + HALO, 14, 'holy', { sp: 2.4, k: 2 }); shake(3); } },
  draw(c, ctx) { const s = since(c), p = G.player; if (s < 24) fr(ctx, c.a, 'big', Math.min(5, s >> 2), p.x, p.y + HALO - 68 + s * 2.8); },
};

// ================================================================ DARK
S.shadebolt = {
  w: 10,
  windDraw: (c, ctx) => fr(ctx, c.a, 'gather', Math.min(2, (c.t * 3 / c.w) | 0), c.hx, c.hy),
  go(c) {
    proj(c, { x: c.hx, y: c.hy, vx: c.face * 6, part: 'dart', dur: 3, life: 80,
      emit: (c, q) => { lite(q.x, q.y, 30, 'dark'); if (q.t % 2 === 0) spawn(q.x - c.face * 10, q.y + rnd(-3, 3), -c.face * 0.4, rnd(-0.4, 0.4), 'dark', 24, { k: 2, r0: 1 }); },
      onHit: (c, q, z) => hit(c, z),
      onEnd: (c, q) => { impact(c, q.x, q.y, 'implode', { n: 10, lite: 50, k: 2, shake: 4, freeze: 2, flip: false }); decalAt(c.a, 'stain', q.x, q.y, 50, 420); } });
  },
};
// a giant of night stands up out of a pool behind him and brings its blade down across the room
const GT = [6, 6, 6, 16, 3, 3, 4, 20, 8, 8];
// on a low screen (a phone) he would stand with his head over the top of it: there he stands waist deep in his pool, SUNK
// px down in each of his first six pictures, cut off along the water. From the blow on he has pictures of his own (the
// atlas LOW: his arm reaches out flatter from down there), so the sword comes down on the same stones
const LOW = 'spell_nighttide_low', SUNK = [0, 32, 64, 64, 64, 64];
function giantLow(ctx, c) {
  const i = c.gi, own = i > 5 && need(LOW); if (own) { fr(ctx, LOW, 'giant', i - 6, c.gx, c.gy, c.gf < 0); return; }
  const x = Math.round(c.gx - CX), y = Math.round(c.gy - CY); ctx.save(); ctx.beginPath(); ctx.rect(x - 400, y - 400, 800, 400);
  [108, 100, 86, 66, 40].forEach((w, k) => ctx.rect(x - w / 2, y + k, w, 1));
  ctx.clip(); fr(ctx, c.a, 'giant', i, c.gx, c.gy + (SUNK[i] ?? 64), c.gf < 0); ctx.restore();
}
S.nighttide = {
  w: 24,
  wind: (c, p, u) => { c.dk = Math.round(u * 7); c.gx = clamp(p.x - p.face * 40, G.cam.x + 56, G.cam.x + VW() - 56); c.gy = floorY(c.gx, p.y) ?? p.y; c.low = c.gy - G.cam.y < 205; if (c.low) need(LOW); },
  windDraw: (c, ctx) => fr(ctx, c.a, 'pool', Math.min(4, (c.t / 4) | 0), c.gx, c.gy),
  go(c, p) { c.dur = 90; c.gf = c.face; c.dk = 7; },
  tick(c, p) {
    const s = since(c); let acc = 0, i = 0; while (i < GT.length && s >= acc + GT[i]) acc += GT[i++]; c.gi = i;
    lite(c.gx, c.gy - 100, 140, 'dark');
    if (i === 6 && s === acc) {
      flash('#da86c8', 12, 2); freeze(10); shake(18); hear('dark', 'boom');
      const x0 = c.gx + c.gf * 40, x1 = c.gx + c.gf * 260, fy = floorY(c.gx + c.gf * 160, c.gy) ?? c.gy;
      for (const z of inBox([Math.min(x0, x1), fy - 160, Math.abs(x1 - x0), 162])) hit(c, z, 1, { heavy: true, fx: c.gx });
      decal(c.a, 'scar', c.gx + c.gf * 90, fy, 700, c.gf < 0); glow(c.gx + c.gf * 170, fy - 30, 120, ['#cceeee', '#82248a'], 30);
      for (let k = 0; k < (phone() ? 14 : 28); k++) spawn(c.gx + c.gf * rnd(80, 240), fy - rnd(0, 8), c.gf * rnd(0, 2), -rnd(1, 4), 'dark', 40, { k: 3, g: 0.08 });
    }
    if (i === 7 && s % 3 === 0) spawn(c.gx + c.gf * rnd(90, 240), c.gy - 2, 0, -rnd(0.3, 0.9), 'dark', 50, { k: 2, r0: 1 });
    if (i >= 8) c.dk = Math.max(0, 7 - (s - acc));
    if (i >= GT.length) c.done = true;
  },
  under(c, ctx) { if (c.t >= c.w && c.gi < GT.length) { fr(ctx, c.a, 'pool', 4, c.gx, c.gy); if (c.low) giantLow(ctx, c); else fr(ctx, c.a, 'giant', c.gi, c.gx, c.gy, c.gf < 0); } },
};
S.gravehands = {
  w: 16,
  go(c, p) {
    c.dur = 80; const list = ahead(c, 240, 4); c.spots = (list.length ? list : [null]).map((z, k) => { const x = z ? z.x : p.x + c.face * 70; return { z, x, y: floorY(x, z ? z.y : p.y) ?? p.y, at: k * 5 }; });
  },
  tick(c) {
    const s = since(c);
    for (const h of c.spots) { const u = s - h.at; if (u < 0) continue;
      if (u === 14) { if (h.z && !h.z.dead) hit(c, h.z, 1, { fx: h.x, hold: c.sp.hold }); shake(4); hear('dark', 'hit'); burst(h.x, h.y - 20, 8, 'dark', { sp: 2, k: 2, life: 20 }); }
      if (u < 60) lite(h.x, h.y - 10, 36, 'dark'); if (u > 14 && u < 50 && h.z && !h.z.dead) h.x += (h.z.x - h.x) * 0.2; }
  },
  under(c, ctx) { const s = since(c); if (s < 0) return; for (const h of c.spots) { const u = s - h.at; if (u < 0) continue; if (u < 50) fr(ctx, c.a, 'pool', Math.min(4, u >> 1), h.x, h.y); else if (u < 62) fr(ctx, c.a, 'poolfade', Math.min(2, (u - 50) >> 2), h.x, h.y); } },
  draw(c, ctx) { const s = since(c); for (const h of c.spots) { const u = s - h.at - 2; if (u < 0 || u >= 50) continue; const i = u < 20 ? Math.min(4, u >> 2) : u < 38 ? 5 : Math.min(7, 6 + ((u - 38) >> 3)); fr(ctx, c.a, 'hand', i, h.x, h.y); } },
};
// the black sun: it drifts, drinks the light, pulls them in, and falls in on itself
S.umbralorb = {
  w: 20,
  windDraw: (c, ctx) => fr(ctx, c.a, 'born', Math.min(2, (c.t * 3 / c.w) | 0), c.hx, c.hy),
  go(c) {
    c.dur = 150; c.hold = true;
    c.orb = proj(c, { x: c.hx + c.face * 10, y: c.hy - 6, vx: c.face * 1.3, part: 'orb', dur: 4, life: 115, r: 10, pierce: true, ghostly: true, noflip: true,
      emit: (c, q) => {
        q.vx *= 0.995; c.dk = Math.min(9, 2 + (q.t >> 4)); lite(q.x, q.y, 120, 'dark'); lite(q.x, q.y, 20, ['#cceeee', '#ae46a8']);
        if (q.t % 2 === 0) for (let k = 0; k < (phone() ? 1 : 2); k++) { const a = rnd(0, Math.PI * 2), r = rnd(50, 90); spawn(q.x + Math.cos(a) * r, q.y + Math.sin(a) * r * 0.7, -Math.cos(a) * 1.5, -Math.sin(a) * 1.0, 'dark', 26, { k: 1, home: { hx: q.x, hy: q.y } }); }
        for (const z of FZ) { const [mx, my] = mid(z), dx = q.x - mx, d = Math.hypot(dx, q.y - my); if (d < 160 && !z.boss) { const st = Math.sign(dx) * Math.min(1.1, (160 - d) / 60); if (!solid(z.x + st * 8, z.y - 12)) z.x += st; } if (d < 44) tickHit(c, z, 0.5, 14, { fx: q.x }); }
      },
      onHit: () => {},
      onEnd: (c, q) => {
        c.cx = q.x; c.cy = q.y; c.ct = 0; play(c.a, 'collapse', q.x, q.y, { dur: 3, top: true }); hear('dark', 'boom');
        setTimeout0(c, 6, () => { c.ring = c.t; flash('#fffbe6', 16, 2); freeze(9); shake(16); glow(q.x, q.y, 160, 'white', 30); for (const z of FZ) { const [mx, my] = mid(z); if (Math.hypot(mx - q.x, my - q.y) < 120) hit(c, z, 2.2, { heavy: true, fx: q.x, again: true }); } burst(q.x, q.y, phone() ? 16 : 34, 'dark', { sp: 5, k: 1, life: 26 }); decalAt(c.a, 'scar', q.x, q.y, 120, 600); });
        c.dk = 0; c.hold = false;
      } });
  },
  tick(c) { if (c.later) for (const l of c.later) if (!l.done && since(c) >= l.at) { l.done = true; l.fn(); } },
  // round the black sun: a ring of stolen light turning (the far side behind it, the near side across it), and a halo
  draw(c, ctx) {
    if (c.ring) { const u = c.t - c.ring; if (u < 12) { const r = 120 + u * 0.6, w = [9, 8, 7, 5.4, 4, 3][u >> 1]; sweep(ctx, c.cx, c.cy, r, r, w, u < 4 ? ['#ae46a8', '#fffbe6'] : ['#82248a', '#da86c8'], 5, u < 4 ? 0.94 : 0.94 - u * 0.05, u * 0.05); } }   // its last breath goes out as far as it kills
    const q = c.orb; if (!q || q.dead) return; const t = q.t, R = Math.min(30, 12 + t * 0.5);
    sweep(ctx, q.x, q.y, R * 2.1, R * 0.56, 3 + R / 12, ['#350a42', '#82248a'], 3, 0.86, t * 0.16, { half: -1 }); sweep(ctx, q.x, q.y, R * 1.6, R * 0.42, 2 + R / 16, ['#82248a', '#da86c8'], 2, 0.8, t * 0.24, { half: -1 });
    disc0(ctx, q.x, q.y, R * 0.94 + 1.5, '#581466'); disc0(ctx, q.x, q.y, R * 0.94, '#04030c');
  },
  top(c, ctx) {
    const q = c.orb; if (!q || q.dead) return; const t = q.t, R = Math.min(30, 12 + t * 0.5);
    sweep(ctx, q.x, q.y, R * 2.1, R * 0.56, 4 + R / 9, ['#82248a', '#ae46a8'], 3, 0.86, t * 0.16, { half: 1 }); sweep(ctx, q.x, q.y, R * 1.6, R * 0.42, 2 + R / 12, ['#da86c8', '#fffbe6'], 2, 0.8, t * 0.24, { half: 1 });
  },
};
const setTimeout0 = (c, n, fn) => (c.later = c.later || []).push({ at: since(c) + n, fn });

// ================================================================ BLOOD
S.bloodneedle = {
  w: 10,
  windDraw: (c, ctx) => fr(ctx, c.a, 'bead', Math.min(2, (c.t * 3 / c.w) | 0), c.hx, c.hy),
  go(c) { c.dur = 30; c.n = 0; },
  tick(c, p) {
    const s = since(c); if (s % 3 || c.n >= 5) return; c.n++; const [hx, hy] = handOf(p), dy = [0, -5, 5, -2, 3][c.n - 1];
    proj(c, { x: hx, y: hy + dy, vx: p.face * 9, part: 'needle', idx: () => c.n & 1, life: 50, r: 3,
      emit: (c, q) => { lite(q.x, q.y, 16, 'blood'); },
      onHit: (c, q, z) => { hit(c, z, 1, { again: true }); heal(c.sp.leech); },
      onEnd: (c, q) => { impact(c, q.x, q.y, 'hit', { n: 6, lite: 24, ramp: 'blood', k: 0, g: 0.2, sound: q.t % 2 === 0, flip: false }); } });
  },
};
S.crimsonrain = {
  w: 16,
  go(c, p) { const z = ahead(c, 260), x = z ? z.x : p.x + c.face * 110, fy = floorY(x, p.y) ?? p.y; c.cx = x; c.cy = Math.max(G.cam.y + 34, fy - 128); c.fy = fy; c.dur = 110; c.tint = ['#2a0410', 6]; c.drank = 0; },
  tick(c) {
    const s = since(c); lite(c.cx, c.cy + 20, 60, 'blood'); lite(c.cx, c.fy - 10, 50, 'blood');
    if (s > 10 && s < 92 && s % 2 === 0) { const x = c.cx + rnd(-74, 74), f = floorY(x, c.fy - 20, 120) ?? c.fy;
      proj(c, { x, y: c.cy + 18, vx: 0, vy: 8, part: 'needle', idx: () => 0, noflip: true, life: 60, r: 3, ghostly: true,
        emit: (c, q) => { if (q.y >= f) { q.y = f; end(c, q, 'floor'); } },
        onHit: (c, q, z) => { hit(c, z, 1, { again: true, fx: q.x }); if (c.drank < 8) { c.drank++; heal(1); } },
        onEnd: (c, q) => { play(c.a, 'splash', q.x, q.y, { dur: 3 }); burst(q.x, q.y - 2, 2, 'blood', { a: -Math.PI / 2, spread: 1.2, sp: 1.6, g: 0.2, life: 14, k: 0 }); } }); }
    if (s === 100) c.tint = null;
  },
  draw(c, ctx) { const s = since(c); if (s < 9) fr(ctx, c.a, 'gather', Math.min(2, s / 3 | 0), c.cx, c.cy); else if (s < 100) fr(ctx, c.a, 'cloud', (s >> 3) % 4, c.cx, c.cy); else fr(ctx, c.a, 'gather', clamp(2 - ((s - 100) / 4 | 0), 0, 2), c.cx, c.cy); },
};
S.leech = {
  // a bead of his blood swells in the palm; a fat glossy orb of it flies out, fastens on one of them by a thick cord and
  // drinks, the cord pulsing toward him and dripping; it comes back gorged and breaks over him in a red pulse
  w: 10,
  windDraw: (c, ctx) => fr(ctx, c.a, 'bead', Math.min(2, (c.t * 3 / c.w) | 0), c.hx, c.hy),
  go(c) {
    c.hold = true;
    proj(c, { x: c.hx, y: c.hy, vx: c.face * 3, vy: -0.5, seek: 0.25, sp: 3.6, part: 'orb', dur: 4, life: 160, r: 10,
      emit: (c, q) => { lite(q.x, q.y, 30, 'blood'); if (q.t % 5 === 0) spawn(q.x - q.vx * 2, q.y + 4, 0, 0.5, 'blood', 26, { g: 0.2, s: 2 }); },
      onHit: (c, q, z) => { c.on = { z, t: 0 }; hit(c, z, 1); hear('blood', 'hit'); shake(3); },
      onEnd: (c, q, how) => { if (how !== 'foe') { c.back = { x: q.x, y: q.y, fat: false }; } } });
  },
  cord(c, p, o) { const hx = p.x + p.face * 14, hy = p.y - 38, n = Math.max(10, Math.round(Math.abs(hx - o.x) / 4)), pts = []; for (let k = 0; k <= n; k++) { const u = k / n; pts.push([o.x + (hx - o.x) * u, o.y + (hy - o.y) * u + Math.sin(u * Math.PI) * 16 + Math.sin(u * 8 - o.t * 0.35) * 2.5]); } return pts; },
  tick(c, p) {
    if (c.on) { const o = c.on, z = o.z; o.t++; const [mx, my] = mid(z); o.x = mx; o.y = my - 6; lite(mx, my, 34, 'blood');
      if (o.t % 7 === 0) { const pts = this.cord(c, p, o), q = pts[irnd(2, pts.length - 3)]; spawn(q[0], q[1] + 3, 0, 0.3, 'blood', 40, { g: 0.22, s: 2, fy: floorY(q[0], q[1], 120) ?? null }); }
      if (o.t % 15 === 0 && !z.dead) { hit(c, z, 1, { again: true, fx: mx }); heal(2); hear('blood', 'hit'); play(c.a, 'spurt', mx, my, { dur: 3 }); for (let k = 0; k < 3; k++) spawn(mx, my, rnd(-1.4, 1.4), -rnd(1, 2.4), 'blood', 26, { k: 0, g: 0.18 }); }
      if (o.t > 90 || z.dead || !FZ.includes(z)) { c.back = { x: o.x, y: o.y, fat: true }; c.on = null; } }
    if (c.back) { const b = c.back, tx = p.x, ty = p.y - 36, dx = tx - b.x, dy = ty - b.y, d = Math.hypot(dx, dy) || 1; b.x += (dx / d) * 4.4; b.y += (dy / d) * 4.4; b.f = dx < 0; lite(b.x, b.y, 34, 'blood'); if (c.t % 3 === 0) spawn(b.x, b.y + 6, 0, 0.4, 'blood', 24, { g: 0.2, s: 2 });
      if (d < 8) { if (b.fat) { heal(Math.round(c.dmg * 0.6)); flash('#d42a2a', 3, 2); shake(4); } play(c.a, 'pulse', p.x, p.y - 30, { dur: 3, follow: () => [G.player.x, G.player.y - 30] }); burst(tx, ty, 16, 'blood', { sp: 2.6, k: 2, life: 26 }); glow(tx, ty, 70, 'blood', 18); hear('blood', 'cast'); c.back = null; c.hold = false; } }
  },
  draw(c, ctx) {
    if (c.on) { const o = c.on, pts = this.cord(c, G.player, o), n = pts.length;
      // a vein: thick where it has hold of them, thin at his hand, wet along its top; what it draws goes up it in swallows
      const th = (k) => { const u = k / n, ph = ((n - k + o.t * 0.7) % 11) / 11, g = ph < 0.36 ? Math.sin((ph / 0.36) * Math.PI) : 0; return (3.4 - 2 * u) + g * 2.6; };
      for (const [e, col] of [[1, '#2a0410'], [0, '#981020']]) for (let k = 0; k < n; k++) { const [x, y] = pts[k], q = pts[Math.min(n - 1, k + 1)], r = th(k) + e; disc0(ctx, x, y, r, col); disc0(ctx, (x + q[0]) / 2, (y + q[1]) / 2, r, col); }
      for (let k = 0; k < n - 1; k++) { const r = th(k), [x, y] = pts[k], q = pts[k + 1]; ctx.fillStyle = '#d42a2a'; ctx.fillRect(Math.round(x) - CX - 1, Math.round(y - r * 0.6) - CY, 3, 1); ctx.fillRect(Math.round((x + q[0]) / 2) - CX - 1, Math.round((y + q[1]) / 2 - r * 0.6) - CY, 3, 1); if (r > 4.6) { ctx.fillStyle = '#ff7a6a'; ctx.fillRect(Math.round(x) - CX - 2, Math.round(y - r * 0.6) - CY, 3, 1); } }
      lite(o.x, o.y, 30, 'blood'); fr(ctx, c.a, o.t > 45 ? 'fat' : 'latch', (o.t >> 2) % 4, o.x, o.y); }
    if (c.back) fr(ctx, c.a, c.back.fat ? 'fat' : 'orb', (c.t >> 2) % 4, c.back.x, c.back.y, c.back.f); },
};
S.sanguineward = {
  w: 18,
  windDraw: (c, ctx) => fr(ctx, c.a, 'rise', (c.t >> 2) % 4, G.player.x, G.player.y),
  go(c) { c.dur = 20; G.buffs.ward = { t: c.sp.time, pow: c.sp.def, thorns: c.sp.thorns, el: 'blood', id: c.id }; flash('#d42a2a', 4, 2); },
};

// ================================================================ WIND
S.gust = {
  w: 10,
  windDraw: (c, ctx) => fr(ctx, c.a, 'small', (c.t >> 1) % 3, G.player.x + c.face * 20, G.player.y),
  go(c, p) { c.tw = { x: p.x + c.face * 22, y: floorY(p.x, p.y) ?? p.y, t: 0 }; c.dur = 80; },
  tick(c) {
    const w = c.tw; if (!w || w.dead) return; w.t++; w.x += c.face * 2.8; const f = floorY(w.x, w.y, 30);
    if (f === null || solid(w.x + c.face * 10, w.y - 20) || w.t > 72) { w.dead = true; burst(w.x, w.y - 40, 10, 'wind', { sp: 2, k: 1 }); return; } w.y = f;
    lite(w.x, w.y - 40, 40, 'wind'); if (w.t % 2 === 0) spawn(w.x + rnd(-26, 26), w.y - rnd(0, 80), c.face * rnd(-1, 1) + Math.sin(w.t) * 2, -rnd(0.5, 1.6), w.t % 4 ? 'wind' : 'dust', 18, { k: 1 });
    if (w.t % 6 === 0) decal(c.a, 'swirl', w.x, w.y, 200);
    for (const z of inBox([w.x - 20, w.y - 90, 40, 90])) { if (tickHit(c, z, 0.6, 12, { push: 2.5, fx: w.x - c.face * 20 })) { const [mx, my] = mid(z); burst(mx, my, 4, 'wind', { sp: 2, k: 1 }); } }
  },
  draw(c, ctx) { const w = c.tw; if (w && !w.dead) fr(ctx, c.a, 'twister', (w.t >> 1) % 6, w.x, w.y, c.face < 0); },
};
// a storm of blades: three waves of crescents, at every height, through all of them
S.razorwind = {
  w: 14,
  windDraw: (c, ctx) => fr(ctx, c.a, 'swirl', (c.t >> 1) % 3, c.hx, c.hy),
  go(c, p) { c.dur = 60; c.waves = 0; },
  tick(c, p) {
    const s = since(c); if (s % 7 || c.waves >= 3) return; c.waves++; const [hx] = handOf(p), y0 = p.y, wave = { cut: 0 };
    [['bladeL', -44, 7.6], ['bladeM', -22, 8.4], ['bladeS', -62, 9.2], ['bladeS', -8, 8.8]].forEach(([part, dy, v], k) => {
      proj(c, { x: hx + p.face * k * 6, y: y0 + dy + rnd(-4, 4), vx: p.face * v, part, dur: 2, life: 70, r: part === 'bladeL' ? 12 : part === 'bladeM' ? 9 : 6, pierce: true, hide: k > 1, idx: (q) => (q.t >> 1) % 3,   // four strike; the two great ones are seen, so the dead are too
        emit: (c, q) => { if (k === 0) lite(q.x, q.y, 30, 'wind'); if (k < 2 && q.t % 3 === 0) spawn(q.x - p.face * 14, q.y + rnd(-6, 6), -p.face * 0.5, 0, 'wind', 12, { k: 1 }); },
        onHit: (c, q, z) => { if (hit(c, z, 0.32, { again: true, fx: q.x - q.vx * 4 })) { if (!wave.cut++) { const [mx, my] = mid(z); play(c.a, 'cut', mx, my + rnd(-10, 10), { dur: 2, flip: Math.random() < 0.5 }); } hear('wind', 'hit'); shake(2); } },
        onEnd: (c, q, how) => { if (how === 'wall' && k < 2) { decal(c.a, 'gash', q.x - q.vx, q.y, 420); burst(q.x, q.y, 6, 'wind', { sp: 2, k: 1 }); } } });
    });
    hear('wind', 'cast');
  },
};
S.tailwind = {
  // a gust bursts out along the floor round his feet and throws up leaves; ribbons of wind wind up about him, the leaves
  // caught in them; while it lasts, running leaves his afterimages behind him (player.js) and the wind streaming off him
  w: 12,
  wind: (c, p, u) => { if (c.t % 2 === 0) spawn(p.x + rnd(-30, 30), p.y - rnd(0, 50), p.face * rnd(1, 2.5), -rnd(0, 0.5), 'wind', 16, { k: 1 }); },
  go(c, p) { c.dur = 20; G.buffs.haste = { t: c.sp.time, pow: c.sp.pow, el: 'wind', id: c.id }; flash('#cceeee', 3, 2); hear('wind', 'cast'); shake(3);
    play(c.a, 'ring', p.x, p.y, { dur: 3 }); burst(p.x, p.y - 30, 18, 'wind', { sp: 3.4, k: 1 }); glow(p.x, p.y - 30, 70, 'wind', 16);
    for (let k = 0; k < 8; k++) play(c.a, 'leaf', p.x + rnd(-20, 20), p.y - 4, { loop: 44, dur: 3, vx: rnd(-2.6, 2.6), vy: -rnd(2, 4.5), g: 0.07, fy: p.y }); },
};

// ================================================================ EARTH
S.stonefist = {
  // the floor under the nearest of them ahead splits along a seam of fire; a fist of stone the height of two men punches
  // up out of it, flinging the floor's slabs; it hangs, cracks, and goes back into the earth as rubble
  w: 16,
  wind: (c, p, u) => {
    if (c.t === 1) { const z = ahead(c, 190); c.tx = z ? z.x : p.x + c.face * 70; c.ty = floorY(c.tx, p.y) ?? p.y; }
    if (c.t % 3 === 0) spawn(c.tx + rnd(-24, 24) * u, c.ty - 2, rnd(-0.4, 0.4), -rnd(1, 2.4), 'dust', 18, { g: 0.2, s: 2, fy: c.ty });
    lite(c.tx, c.ty - 6, 20 + 26 * u, 'fire'); if (u > 0.5) shake(2);
  },
  windDraw: (c, ctx) => { if (c.tx !== undefined) fr(ctx, c.a, 'seam', Math.min(3, (c.t * 4 / c.w) | 0), c.tx, c.ty); },
  go(c) { c.dur = 60; hear('earth', 'boom'); shake(8); const x = c.tx, f = c.ty;
    for (let k = 0; k < 7; k++) { const sd = k & 1 ? 1 : -1; play(c.a, 'slab', x + sd * rnd(8, 26), f - 6, { loop: 34, dur: 2 + (k % 3), vx: sd * rnd(0.8, 2.8), vy: -rnd(3, 6.5), g: 0.28, fy: f }); }
    for (let k = 0; k < 8; k++) play(c.a, 'chunk', x + rnd(-16, 16), f - 10, { idx: k % 4, vx: rnd(-3, 3), vy: -rnd(3, 7), g: 0.3, fy: f });
    burst(x, f - 6, 16, 'dust', { a: -Math.PI / 2, spread: 0.9, sp: 4, g: 0.16, k: 0, s: 3, life: 34, fy: f });
    play(c.a, 'dust', x, f, { dur: 5 });
  },
  tick(c) {
    const s = since(c), x = c.tx, f = c.ty;
    c.fi = s < 4 ? s : s < 6 ? 4 : s < 26 ? 5 : s < 32 ? 6 : s < 38 ? 7 : s < 42 ? 8 : s < 46 ? 9 : s < 50 ? 10 : -1;
    if (c.fi >= 0 && c.fi < 8) { lite(x, f - 120, 56, 'earth'); lite(x, f - 40, 30, 'fire'); }
    if (s === 3) { for (const z of inBox([x - 32, f - 150, 64, 152])) hit(c, z, 1, { heavy: true, fx: x - c.face * 30, push: 3.2 }); freeze(6); shake(14); flash('#fff3a8', 3, 2); glow(x, f - 140, 90, 'earth', 18); burst(x, f - 140, 10, 'dust', { sp: 3, g: 0.2, k: 0, s: 2, life: 30 }); }
    if (s > 6 && s < 30 && s % 5 === 0) spawn(x + rnd(-22, 22), f - rnd(60, 140), rnd(-0.3, 0.3), 0, 'dust', 40, { g: 0.2, s: 2, fy: f });   // grit off it while it stands
    if (s === 26) { voice.tone('sine', 70, 30, 0.3, 0.3); burst(x, f - 110, 8, 'dust', { sp: 2, g: 0.2, k: 0, s: 2, fy: f }); }
    if (s === 38) { hear('earth', 'hit'); for (let k = 0; k < 9; k++) play(c.a, 'chunk', x + rnd(-20, 20), f - rnd(40, 120), { idx: k % 4, vx: rnd(-1.6, 1.6), vy: -rnd(0, 2), g: 0.3, fy: f }); for (let k = 0; k < 3; k++) play(c.a, 'slab', x + rnd(-14, 14), f - rnd(60, 110), { loop: 30, dur: 3, vx: rnd(-1.4, 1.4), vy: -rnd(1, 3), g: 0.3, fy: f }); play(c.a, 'dust', x, f, { dur: 4 }); shake(5); }
    if (s === 48) decal(c.a, 'crater', x, f, 560);
  },
  draw(c, ctx) { if (c.fi >= 0) fr(ctx, c.a, 'fist', c.fi, c.tx, c.ty); },
};
S.tremor = {
  // the floor heaves up in a wave that runs away from him along it: slabs flung off its crest, the fire under the floor
  // showing through, dust rolling behind, smaller swells after it, cracks left glowing where it passed
  w: 16,
  wind: (c, p, u) => { if (u > 0.4) shake(2); if (c.t % 3 === 0) spawn(p.x + rnd(-30, 30), p.y - 2, rnd(-0.3, 0.3), -rnd(1, 2), 'dust', 16, { g: 0.2, s: 2, fy: p.y }); },
  go(c, p) { c.dur = 110; c.wx = p.x + c.face * 30; c.wy = floorY(p.x, p.y) ?? p.y; c.run = true; c.trail = []; hear('earth', 'boom'); shake(8); },
  tick(c) {
    const s = since(c);
    if (c.run) {
      const nx = c.wx + c.face * 5, f = floorY(nx, c.wy, 40);
      if (f === null || solid(nx + c.face * 30, f - 20) || s > 80 || Math.abs(nx - G.cam.x - VW() / 2) > VW() / 2 + 40) { c.run = false; this.last(c); }
      else {
        c.wx = nx; c.wy = f; shake(4);
        if (s % 2 === 0) c.trail.unshift({ x: c.wx, y: f }); if (c.trail.length > 40) c.trail.length = 40;
        if (s % 6 === 0) { decal(c.a, 'crack', c.wx - c.face * 20, f, 460, c.face < 0); hear('earth', 'hit'); }
        if (s % 4 === 0) { const sd = c.face * (Math.random() < 0.7 ? 1 : -1); play(c.a, 'slab', c.wx + rnd(-16, 16), f - 34, { loop: 36, dur: 2 + irnd(0, 2), vx: sd * rnd(0.5, 2.6), vy: -rnd(3.5, 6.5), g: 0.3, fy: f }); }
        if (s % 3 === 0) { play(c.a, 'chunk', c.wx + rnd(-20, 20), f - 26, { idx: irnd(0, 3), vx: rnd(-2, 2), vy: -rnd(2.5, 5), g: 0.3, fy: f }); spawn(c.wx - c.face * 20, f - 30, -c.face * rnd(0.3, 1.2), -rnd(0.8, 2), 'dust', 30, { g: 0.06, s: 3, k: 0 }); }
        if (s % 12 === 0) play(c.a, 'dust', c.wx - c.face * 30, f, { dur: 4 });
        lite(c.wx, f - 30, 46, 'fire'); lite(c.wx, f - 50, 30, 'earth');
        for (const z of inBox([c.wx - 34, f - 60, 68, 62])) hit(c, z, 1, { heavy: true, fx: c.wx - c.face * 40, push: 3.4 });
      }
    }
    if (c.end !== undefined) c.end++;
  },
  last(c) { c.end = 0; const x = c.wx, f = c.wy; shake(10); hear('earth', 'boom'); play(c.a, 'dust', x, f, { dur: 4 }); for (let k = 0; k < 6; k++) play(c.a, 'slab', x + rnd(-20, 20), f - 30, { loop: 36, dur: 2, vx: rnd(-2.4, 2.4), vy: -rnd(4, 7), g: 0.3, fy: f }); glow(x, f - 30, 70, 'fire', 14); },
  draw(c, ctx) {
    if (c.run) { fr(ctx, c.a, 'heave', (since(c) >> 1) % 6, c.wx, c.wy); const t = c.trail; for (const [k, fi] of [[12, 0], [22, 1], [32, 2]]) if (t[k]) fr(ctx, c.a, 'swell', fi, t[k].x, t[k].y); }
    else if (c.end !== undefined && c.end < 16) fr(ctx, c.a, 'swell', Math.min(3, c.end >> 2), c.wx, c.wy);
  },
};
// bulwark: a wall of stone stands up out of the floor before him and a lower one behind; each blow he takes cracks the
// wall on that side, and at the last blow it comes down
S.bulwark = {
  w: 14,
  wind: (c, p, u) => { if (u > 0.5) shake(2); if (c.t % 3 === 0) for (const dx of [34, -32]) spawn(p.x + dx * c.face + rnd(-14, 14), p.y - 2, 0, -rnd(1, 2), 'dust', 14, { g: 0.2, s: 2, fy: p.y }); },
  go(c, p) {
    c.dur = 24; const f = c.face, walls = [{ dx: 34 * f, hp: 3, max: 3, t: 0 }, { dx: -32 * f, hp: 2, max: 2, t: 0, low: 1 }];
    G.buffs.ward = { t: c.sp.time, pow: c.sp.def, thorns: 0, el: 'earth', id: c.id, slabs: walls }; shake(10); hear('earth', 'boom');
    for (const s of walls) { const x = p.x + s.dx, y = p.y; play(c.a, 'dust', x, y, { dur: 4 }); for (let k = 0; k < 3; k++) play(c.a, 'block', x + rnd(-16, 16), y - 6, { loop: 30, dur: 2 + (k % 2), vx: Math.sign(s.dx) * rnd(0.5, 2.4), vy: -rnd(3, 5.5), g: 0.3, fy: y });
      for (const z of inBox([x - 24, y - 100, 48, 100])) hit(c, z, 0.6, { heavy: true, fx: p.x, push: 4.5 }); glow(x, y - 50, 60, 'earth', 16); }
  },
};
// ---------------------------------------------------------------- wards and the following wind, while they last
function updateWard(p) {
  const w = G.buffs && G.buffs.ward, h = G.buffs && G.buffs.haste; if (!p) return;
  if (w && w.id) { w.age = (w.age || 0) + 1; const el = w.el; if (w.t % 4 === 0 && w.id !== 'fam') lite(p.x, p.y - 30, 30, el);   // (a familiar's ward is a ring at his feet: src/familiars.js)
    if (w.id === 'bulwark') { for (const s of w.slabs) { s.t++; if (s.hp > 0 && s.t > 18) { if (w.age % 4 === 0) lite(p.x + s.dx, p.y - (s.low ? 34 : 52), 26, 'fire'); if (w.age % 9 === 0) spawn(p.x + s.dx + rnd(-18, 18), p.y - (s.low ? 70 : 100), 0, 0, 'dust', 40, { g: 0.2, s: 2, fy: p.y }); } }
      if (w.t === 18) for (const s of w.slabs) if (s.hp > 0) { s.hp = 0; s.gone = 0; }
      if (!w.slabs.some((s) => s.hp > 0 || (s.gone || 0) < 16)) w.t = 1; }
    if (w.id === 'sanguineward' && w.age % 6 === 0) spawn(p.x + rnd(-14, 14), p.y - rnd(10, 50), 0, 0.5, 'blood', 20, { k: 0 });
    if (w.id === 'haloward' && w.age % 10 === 0) spawn(p.x + rnd(-10, 10), p.y + HALO - LIFT, 0, 0.4, 'holy', 30, { k: 2 });
    if (w.id === 'haloward') LIFT += clamp((G.prompt ? 24 : 0) - LIFT, -2, 2); }
  if (h && h.id) { h.age = (h.age || 0) + 1; if (Math.abs(p.vx) > 1 && p.onGround && h.age % 3 === 0) spawn(p.x - p.face * 8, p.y - rnd(6, 44), -p.face * rnd(1, 3), 0, 'wind', 14, { k: 1 }); if (Math.abs(p.vx) > 1 && p.onGround && h.age % 10 === 0) play(AT('tailwind'), 'puff', p.x - p.face * 10, p.y, { dur: 3, flip: p.face < 0 }); }
}
// a foe's missile meeting a standing slab of the Bulwark: the slab takes it (and cracks) instead of him
export function slabCatch(x, y, r) {
  const w = G.buffs && G.buffs.ward, p = G.player; if (!w || w.id !== 'bulwark' || !p || !w.slabs) return false;
  for (const s of w.slabs) { if (s.hp <= 0 || s.t < 10) continue; const sx = p.x + s.dx, top = p.y - (s.low ? 70 : 104);
    if (x + r > sx - 16 && x - r < sx + 16 && y + r > top && y - r < p.y) { wardStruck(p.x + s.dx * 2); return true; } }
  return false;
}
// a blow he took while warded: the ward answers it
export function wardStruck(fromX) {
  const w = G.buffs && G.buffs.ward, p = G.player; if (!w || !w.id || !p) return;
  const a = AT(w.id), d = Math.sign(fromX - p.x) || p.face;
  if (w.id === 'haloward') { play(a, 'flash', p.x + d * 10, p.y - 36, { dur: 3 }); burst(p.x + d * 10, p.y - 36, 10, 'holy', { sp: 2.5, k: 2 }); glow(p.x, p.y - 36, 60, 'holy', 14); for (const z of FZ.filter((o) => Math.abs(o.x - p.x) < 40)) z.vx = Math.sign(z.x - p.x) * 3; }
  if (w.id === 'sanguineward') { play(a, 'burst', p.x + d * 6, p.y - 34, { dur: 3, flip: d < 0 }); glow(p.x, p.y - 36, 50, 'blood', 14); }
  if (w.id === 'bulwark') { const up = w.slabs.filter((o) => o.hp > 0), s = up.find((o) => Math.sign(o.dx) === d) || up[0]; if (s) { const x = p.x + s.dx, top = p.y - (s.low ? 70 : 104); s.hp--; s.hit = 10;
    for (let k = 0; k < 3; k++) play(a, 'chunk', x + rnd(-14, 14), top + rnd(0, 30), { idx: k, vx: rnd(-2, 2), vy: -rnd(1, 3), g: 0.3, fy: p.y }); burst(x, p.y - 50, 8, 'dust', { sp: 2, g: 0.15, k: 0, s: 2, fy: p.y });
    if (!s.hp) { s.gone = 0; play(a, 'dust', x, p.y, { dur: 4 }); for (let k = 0; k < 5; k++) play(a, 'block', x + rnd(-16, 16), p.y - rnd(20, 80), { loop: 30, dur: 2, vx: rnd(-2.4, 2.4), vy: -rnd(1, 4), g: 0.3, fy: p.y }); hear('earth', 'boom'); }
    shake(5); voice.tone('sine', 80, 40, 0.2, 0.3); } }
}
// leaves caught in the wind about him, going up it: the ones on the far side behind him, the near ones before him
function leaves(ctx, p, h, near) { for (let k = 0; k < 6; k++) { const a = h.age * 0.13 + k * 1.05, u = ((h.age * 1.1 + k * 17) % 96) / 96; if ((Math.sin(a) > 0) !== near) continue; fr(ctx, AT('tailwind'), 'leaf', ((h.age >> 2) + k) % 8, p.x + Math.cos(a) * (24 + u * 8), p.y - 8 - u * 92); } }
// the three halos turning over his head: face-on before and behind it, edge-on at its sides. They hang clear of his face,
// and rise out of the way of a prompt that comes up over him
const HALO = -90; let LIFT = 0;
function halos(ctx, p, w, near) { const t = w.age || 0; if (t < 0) return; for (let k = 0; k < 3; k++) { const th = t * 0.06 + (k * Math.PI * 2) / 3; if ((Math.sin(th) > 0) !== near) continue; fr(ctx, AT('haloward'), 'halo', Math.min(3, Math.floor(Math.abs(Math.cos(th)) * 4)), p.x + Math.cos(th) * 24, p.y + HALO - LIFT + Math.sin(th) * 4); } }
// the six thorns standing off him: a wide ring he shows whole inside of, those over his head behind him
function thorns(ctx, p, w, near) { const t = w.age || 0; for (let k = 0; k < 6; k++) { const th = t * 0.06 + (k * Math.PI) / 3, s = Math.sin(th); if ((s >= -0.4) !== near) continue; fr(ctx, AT('sanguineward'), 'thorn', ((Math.round(th / (Math.PI / 4)) % 8) + 8) % 8, p.x + Math.cos(th) * 34, p.y - 36 + s * 38); } }
function drawWardUnder(ctx) {
  const p = G.player, w = G.buffs && G.buffs.ward, h = G.buffs && G.buffs.haste; if (!p || p.dead) return;
  if (h && h.id && (h.age < 60 || h.age % 120 < 36)) { fr(ctx, AT('tailwind'), 'wrapB', (h.age >> 1) % 6, p.x, p.y); leaves(ctx, p, h, false); }
  if (w && w.id === 'bulwark') for (const s of w.slabs) drawSlab(ctx, s, p);   // both walls stand behind the dead: a foe at the wall shows, and so does his tell
  if (w && !(w.t < 90 && (w.t & 4))) { if (w.id === 'haloward') halos(ctx, p, w, false); if (w.id === 'sanguineward') thorns(ctx, p, w, false); }
}
function drawSlab(ctx, s, p) {
  const a = AT('bulwark'), x = p.x + s.dx, y = p.y, L = s.low ? 'low' : '';
  if (s.hp > 0) { if (s.t < 18) fr(ctx, a, L ? 'low' : 'wall', Math.min(L ? 3 : 4, Math.floor((s.t + 8) / 4)), x, y); else if (s.hp === s.max) fr(ctx, a, L ? 'low' : 'wall', L ? 4 : 5, x, y); else fr(ctx, a, L ? 'lowcracked' : 'cracked', L ? 1 : s.hp === 2 ? 0 : 2, x, y); }
  else if ((s.gone = (s.gone || 0) + 1) < 16) fr(ctx, a, L ? 'lowcrumble' : 'crumble', Math.min(L ? 1 : 3, s.gone >> (L ? 3 : 2)), x, y);
}
function drawWard(ctx) {
  const p = G.player, w = G.buffs && G.buffs.ward, h = G.buffs && G.buffs.haste; if (!p || p.dead) return;
  if (w && w.id) {
    const fading = w.t < 90 && (w.t & 4);
    if (w.id === 'haloward' && !fading) halos(ctx, p, w, true);
    if (w.id === 'sanguineward' && !fading) thorns(ctx, p, w, true);
  }
  if (h && h.id && (h.age < 60 || h.age % 120 < 36)) { fr(ctx, AT('tailwind'), 'wrapF', (h.age >> 1) % 6, p.x, p.y); leaves(ctx, p, h, true); }
}
