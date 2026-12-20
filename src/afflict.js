// Afflictions: what an afflicted blow leaves in a foe (src/arms.js AFFLICT), and how it looks while it lasts.
//   burn      alight: a tick of fire every 20 for two and a half seconds, flames licking up off it
//   frost     chill builds with each blow and slows it; full, it freezes solid (held, iced over) and the next blow shatters it
//   shock     the blow arcs on to the two nearest others; a short stun
//   radiance  a flare of light a moment after the blow, twice as hard on the dead
//   curse     a sigil over its head: every blow on it lands a quarter harder for five seconds
//   bleed     blood builds in it; full, it bursts (a share of its life at once) in fountains
//   gust      a gust throws it back
//   quake     the floor shakes it: a chance to stagger it, and chips of stone
//   poison    stacks of venom (five at most), each a slow tick for five seconds; green bubbles
//   acid      its armour is eaten (no defence, an eighth more damage) and the acid drips and smokes
//   stone     grey climbs it with each blow and slows it; full, it is stone (held) until it cracks free
//   void      each blow siphons mana from it into him; dark motes stream to him
// Two afflictions MEET (react below): a blow of one on a foe that holds another sets it off, once a foe every second and a half.
//   SCALD     fire on the chilled or frozen, frost on the burning: both end in a burst of steam
//   IGNITE    fire on the poisoned (or venom on the burning): the venom goes up, and those beside it are caught
//   CONDUCT   lightning on the chilled or frozen: it arcs on to four, further and harder
//   SUNDER    a quake under one turning to stone: the stone cracks, harder still if it was stone all through
//   PURGE     radiance on the cursed: the curse is burnt out of it in a taller light (hardest on the dead)
//   WILDFIRE  a gust on the burning: the fire is blown on to those near
//   MIASMA    a gust on the poisoned: the venom is blown off it into a cloud that hangs there
// A lord never freezes, petrifies or staggers: it only slows. Everything is drawn in the master ramps (src/afframps.js), in
// clusters of three to six pixels, never one; nothing here is random in a way the game's state depends on.
import { G, WEAPONS, rnd, irnd, clamp, pickOf } from './state.js';
import { AFF_RAMP } from './afframps.js';
import { number, jet, blood, spawnFx } from './fx.js';
import { floorAt, solid } from './world.js';
import { sfx } from './audio.js';

export const RAMP = AFF_RAMP;
const UNDEAD = new Set(['bones', 'spectres', 'citydead', 'ghouls', 'wisps', 'wake']);
const isUndead = (e) => !e.fam || UNDEAD.has(e.fam);
// the world box of a foe, as each kind of foe keeps it (set by afflictHooks)
let boxOf = (e) => [e.x - 10, e.y - 40, 20, 40], hurt = () => false;
export const afflictHooks = (box, smite) => { boxOf = box; hurt = smite; };
const AF = (e) => e.af || (e.af = {});
const alive = (e) => e && !e.dead && !e.dying && e.state !== 'death' && e.hp > 0;

// ---------------------------------------------------------------- particles: clusters of 3-6 pixels in a ramp
// shape: 'dot' (a 2x2 less a corner), 'tongue' (a flame lick, 2 wide, 3-4 tall), 'bubble' (a ring of 4), 'flake' (a plus),
// 'spark' (a 3-long dash along its motion), 'drip' (1 wide, 3 tall), 'chip' (an L of 3), 'wisp' (a 3-wide bar), 'flame' (a lick
// 3 wide at the root and up to 6 tall, a hot core)
const P = () => G.aparts || (G.aparts = []);
export function mote(x, y, aff, o = {}) {
  const R = RAMP[aff] || RAMP.burn, a = P(); if (a.length > 420) a.splice(0, a.length - 420);
  a.push({ x, y, vx: o.vx ?? rnd(-0.3, 0.3), vy: o.vy ?? rnd(-0.9, -0.3), g: o.g ?? 0, life: o.life ?? irnd(16, 30), t: 0, big: o.big || 0, sh: o.sh || 'dot', c: o.c ?? R[irnd(2, 4)], c2: o.c2 ?? R[1], c3: o.c3, drag: o.drag ?? 0.98 });
}
function drawMote(ctx, m, x, y) {
  const c = m.t > m.life * 0.7 ? m.c2 : m.c; ctx.fillStyle = c;
  switch (m.sh) {
    case 'tongue': { const h = m.t < m.life * 0.5 ? 4 : 3; ctx.fillRect(x, y - h + 1, 2, h); ctx.fillStyle = m.c2; ctx.fillRect(x + (m.t & 2 ? 0 : 1), y - h, 1, 1); ctx.fillRect(x, y + 1, 2, 1); break; }
    case 'flame': {   // a lick of fire in three tones (deep at the root and rim, the ramp's fire, a hot core), leaning left, upright, right by turns as it burns down; `big` is a flame nine or ten tall
      const k = m.t / m.life, B = m.big ? 1 : 0, h = (k < 0.35 ? 6 : k < 0.7 ? 5 : 3) + (B ? (k < 0.35 ? 4 : k < 0.7 ? 3 : 1) : 0), sw = ((m.t >> 2) % 3) - 1;
      ctx.fillStyle = m.c2; ctx.fillRect(x - 1 - B, y - 1, 3 + B * 2, 2); ctx.fillRect(x - 1 + (sw > 0 ? 1 : 0), y - h + 3, 2 + B, h - 4); ctx.fillRect(x + sw, y - h + 1, 1 + B, 2);
      ctx.fillStyle = m.c; ctx.fillRect(x - B, y - Math.max(2, h - 3), 1 + B, Math.max(1, h - 4)); ctx.fillRect(x + sw, y - h + 2, 1, 1);
      if (k < 0.6) { ctx.fillStyle = m.c3 || m.c; ctx.fillRect(x - B, y - 2, 1 + B, 2 + (B && k < 0.35 ? 1 : 0)); } break; }
    case 'bubble': ctx.fillRect(x, y - 1, 2, 1); ctx.fillRect(x - 1, y, 1, 2); ctx.fillRect(x + 2, y, 1, 2); ctx.fillRect(x, y + 2, 2, 1); break;
    case 'flake': ctx.fillRect(x, y - 1, 1, 3); ctx.fillRect(x - 1, y, 3, 1); break;
    case 'spark': { const dx = Math.sign(m.vx) || 1, dy = Math.abs(m.vy) > Math.abs(m.vx) ? Math.sign(m.vy) : 0; ctx.fillRect(x, y, 1, 1); ctx.fillRect(x - (dy ? 0 : dx), y - dy, 1, 1); ctx.fillRect(x - (dy ? 0 : dx * 2), y - dy * 2, 1, 1); ctx.fillStyle = m.c2; ctx.fillRect(x - (dy ? 0 : dx * 3), y - dy * 3, 1, 1); break; }
    case 'drip': ctx.fillRect(x, y - 2, 1, 3); ctx.fillStyle = m.c2; ctx.fillRect(x, y + 1, 1, 1); break;
    case 'chip': ctx.fillRect(x, y, 2, 1); ctx.fillRect(x, y + 1, 1, 1); ctx.fillStyle = m.c2; ctx.fillRect(x + 1, y + 1, 1, 1); break;
    case 'wisp': ctx.fillRect(x - 1, y, 3, 1); ctx.fillStyle = m.c2; ctx.fillRect(x, y + 1, 2, 1); break;
    default: ctx.fillRect(x, y, 2, 1); ctx.fillRect(x, y + 1, 1, 1); ctx.fillStyle = m.c2; ctx.fillRect(x + 1, y + 1, 1, 1);
  }
}
// the motes of each affliction, as it lives on a foe or bursts off a blow
const STYLE = {
  burn: (x, y) => mote(x, y, 'burn', { sh: 'flame', vy: rnd(-1, -0.5), vx: rnd(-0.2, 0.2), life: irnd(12, 20), c: RAMP.burn[3], c2: RAMP.burn[2], c3: RAMP.burn[4], drag: 0.97 }),
  flame: (x, y) => mote(x, y, 'burn', { sh: 'flame', big: 1, vy: rnd(-0.7, -0.4), vx: rnd(-0.12, 0.12), life: irnd(16, 24), c: RAMP.burn[3], c2: RAMP.burn[2], c3: RAMP.burn[4], drag: 0.97 }),
  frost: (x, y) => mote(x, y, 'frost', { sh: 'flake', vy: rnd(-0.2, 0.4), vx: rnd(-0.4, 0.4), life: irnd(20, 34), drag: 0.95 }),
  shock: (x, y) => mote(x, y, 'shock', { sh: 'spark', vx: rnd(-2.4, 2.4), vy: rnd(-2.4, 1.2), life: irnd(6, 11), drag: 0.86 }),
  radiance: (x, y) => mote(x, y, 'radiance', { sh: 'flake', vy: rnd(-1, -0.4), vx: rnd(-0.2, 0.2), life: irnd(18, 30), c: RAMP.radiance[4], c2: RAMP.radiance[3] }),
  curse: (x, y) => mote(x, y, 'curse', { sh: 'wisp', vy: rnd(0.2, 0.6), vx: rnd(-0.2, 0.2), life: irnd(18, 28) }),
  bleed: (x, y) => mote(x, y, 'bleed', { sh: 'drip', vy: rnd(0.4, 1), vx: 0, g: 0.08, life: irnd(14, 22) }),
  gust: (x, y) => mote(x, y, 'gust', { sh: 'wisp', vx: rnd(-2, 2), vy: rnd(-0.8, 0.2), life: irnd(10, 18), drag: 0.92 }),
  quake: (x, y) => mote(x, y, 'quake', { sh: 'chip', vx: rnd(-1.6, 1.6), vy: rnd(-3, -1.4), g: 0.2, life: irnd(18, 28) }),
  poison: (x, y) => mote(x, y, 'poison', { sh: 'bubble', vy: rnd(-0.7, -0.3), vx: rnd(-0.15, 0.15), life: irnd(18, 30) }),
  acid: (x, y) => mote(x, y, 'acid', { sh: 'drip', vy: rnd(0.3, 0.8), vx: 0, g: 0.06, life: irnd(14, 24) }),
  stone: (x, y) => mote(x, y, 'stone', { sh: 'chip', vx: rnd(-0.8, 0.8), vy: rnd(-1.6, -0.6), g: 0.16, life: irnd(14, 24) }),
  void: (x, y) => mote(x, y, 'void', { sh: 'dot', vy: rnd(-0.6, 0.2), vx: rnd(-0.6, 0.6), life: irnd(16, 26) }),
};
export const burst = (aff, x, y, n = 6, spread = 8) => { const f = STYLE[aff]; if (f) for (let i = 0; i < n; i++) f(x + rnd(-spread, spread), y + rnd(-spread, spread)); };

// ---------------------------------------------------------------- arcs: a jagged bolt between two points, drawn for a few ticks
// a bolt between two points: a bright hairline that re-jags every two ticks, a flank of the ramp's light on one side, one or
// two short forks, and broken at the end. Never the ramp's dark steps: lightning is the brightest thing on the screen.
export function arc(x0, y0, x1, y1, aff = 'shock', life = 9) { (G.arcs || (G.arcs = [])).push({ x0, y0, x1, y1, t: 0, life, aff, seed: (Math.random() * 1e6) | 0 }); }
function drawArc(ctx, a, cx, cy) {
  const R = RAMP[a.aff] || RAMP.shock, fade = a.t > a.life * 0.6, dx = a.x1 - a.x0, dy = a.y1 - a.y0, len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len;
  let sd = (a.seed + (a.t >> 1) * 7919) >>> 0; const rr = () => ((sd = (sd * 1664525 + 1013904223) >>> 0) / 4294967296) * 2 - 1;
  const n = Math.max(2, Math.round(len / 9)), pts = [[a.x0, a.y0]]; for (let i = 1; i < n; i++) { const t = i / n, j = rr() * Math.min(7, len * 0.18); pts.push([a.x0 + dx * t + nx * j, a.y0 + dy * t + ny * j]); } pts.push([a.x1, a.y1]);
  const seg = (p, q, core, flank) => { const m = Math.max(1, Math.round(Math.max(Math.abs(q[0] - p[0]), Math.abs(q[1] - p[1])))); for (let k = 0; k <= m; k++) { if (fade && ((k >> 1) & 1)) continue; const x = Math.round(p[0] + ((q[0] - p[0]) * k) / m - cx), y = Math.round(p[1] + ((q[1] - p[1]) * k) / m - cy); if (flank) { ctx.fillStyle = flank; ctx.fillRect(x, y + 1, 1, 1); } ctx.fillStyle = core; ctx.fillRect(x, y, 1, 1); } };
  for (let i = 0; i + 1 < pts.length; i++) seg(pts[i], pts[i + 1], fade ? R[3] : R[4], fade ? null : R[3]);
  if (!fade && len > 24) for (let f = 0; f < (len > 70 ? 2 : 1); f++) { const p = pts[1 + Math.floor(Math.abs(rr()) * (pts.length - 2))], l = 6 + Math.abs(rr()) * 4, s = rr() > 0 ? 1 : -1; seg(p, [p[0] + (dx / len) * l * 0.6 + nx * s * l, p[1] + (dy / len) * l * 0.6 + ny * s * l], R[3], null); }
}

// ---------------------------------------------------------------- hazards: a pool, a cloud or a fire on the floor that bites what stands in it
// { x, y (floor), w, h, aff, dmg, t, life, every, kind: 'pool' | 'cloud' | 'fire' | 'rime' | 'storm' | 'light' }
export function hazard(x, y, aff, dmg, o = {}) {
  const f = floorAt(x, y - 30, y + 60, true), fy = f ?? y, kind = o.kind || { burn: 'fire', frost: 'rime', shock: 'storm', radiance: 'light', poison: 'cloud', curse: 'cloud', void: 'cloud', gust: 'cloud', acid: 'pool', bleed: 'pool', stone: 'pool', quake: 'pool' }[aff] || 'pool';
  const old = (G.hazards || []).find((q) => q.aff === aff && q.kind === kind && Math.abs(q.x - x) < 28 && Math.abs(q.y - fy) < 12);   // a new pool on an old one of its kind makes the old one fresh: they never pile
  if (old) { old.t = Math.min(old.t, 6); old.life = Math.max(old.life, o.life || 150); old.dmg = Math.max(old.dmg, Math.max(1, Math.round(dmg))); old.w = Math.max(old.w, o.w || 64); return; }
  (G.hazards || (G.hazards = [])).push({ x, y: fy, w: o.w || 64, h: o.h || (kind === 'cloud' ? 44 : 30), aff, dmg: Math.max(1, Math.round(dmg)), t: 0, life: o.life || 150, every: o.every || 22, kind, hits: new Map() });
  if (G.hazards.length > 12) G.hazards.shift();
}
function drawHazard(ctx, h, cx, cy) {
  const R = RAMP[h.aff], x0 = Math.round(h.x - h.w / 2 - cx), y = Math.round(h.y - cy), fade = h.t > h.life - 30 ? (h.life - h.t) / 30 : Math.min(1, h.t / 8), w = Math.round(h.w * (0.5 + 0.5 * fade));
  const xs = Math.round(h.x - w / 2 - cx);
  if (h.kind === 'pool' || h.kind === 'rime' || h.kind === 'fire' || h.kind === 'light') {   // the stain on the floor: a lens of the ramp's darks, a lit lip
    for (let i = 0; i < w; i++) { const e = Math.min(i, w - 1 - i), d = e < 3 ? 1 : 2; ctx.fillStyle = R[h.kind === 'rime' || h.kind === 'light' ? 2 : 1]; ctx.fillRect(xs + i, y - d + 1, 1, d); if (e > 3 && (i + (h.t >> 3)) % 7 < 2) { ctx.fillStyle = R[3]; ctx.fillRect(xs + i, y - d, 1, 1); } }
  }
  if (h.kind === 'cloud') {   // puffs of the ramp that roll and thin
    for (let k = 0; k < 7; k++) { const px = xs + ((k * 37 + h.t * (k % 2 ? 0.4 : -0.3)) % Math.max(8, w)) | 0, py = y - 6 - ((k * 13 + (h.t >> 1)) % (h.h - 8)), r = 3 + (k % 3); if (Math.abs(px - xs - w / 2) > w / 2) continue;
      ctx.fillStyle = R[k % 2 ? 1 : 2]; ctx.fillRect(px - r, py - 1, r * 2, 3); ctx.fillRect(px - r + 1, py - 2, r * 2 - 2, 5); ctx.fillStyle = R[k % 2 ? 3 : 4]; ctx.fillRect(px - r + 1, py - 2, r, 1); ctx.fillRect(px - r, py - 1, 1, 2); }   // (each puff lit along its top, so a dark cloud reads on a dark wall)
  }
}

// ---------------------------------------------------------------- applying
const LORD = (e) => !!e.boss;
// the colour of a number an affliction throws up: its ramp's light, and for the two dark ramps (curse, void) the pale ghost of it
export const NCOL = (aff) => (aff === 'curse' || aff === 'void' ? '#d9c8f0' : RAMP[aff][4]);
// pow: the damage of the blow that carried it; o.heavy: a heavy blow builds harder; o.from: where it came from (x);
// o.share: the blow against his own attack (a gauge fills by the weight of the blow, not the count of them); o.light: a tick,
// an echo or a pool's bite: it keeps an affliction alive but builds no gauge, leaps no arc and siphons nothing; o.hand: his own blow, or
// his weapon itself thrown or shot (only these drink for void). A burn, a venom or an acid already on a foe keeps the
// strongest bite laid on it while it is fed: a weak tick after a big blow never lowers it.
// ---- two afflictions meeting. Returns the name of what happened, or null. The damage is by the blow (p), never by a share
// of the foe's life, so a lord's fight keeps its numbers. `MEETS` is what the book says of each affliction.
export const MEETS = { burn: 'FROST, VENOM', frost: 'FIRE', shock: 'THE CHILLED', quake: 'STONE', radiance: 'THE CURSED', gust: 'FIRE, VENOM', poison: 'FIRE', curse: 'RADIANCE', stone: 'A QUAKE' };
// what two afflictions make when they meet (whichever is laid first), or null: for the book
const MEET_OF = { 'burn+frost': 'SCALD', 'burn+poison': 'IGNITE', 'frost+shock': 'CONDUCT', 'quake+stone': 'SUNDER', 'curse+radiance': 'PURGE', 'burn+gust': 'WILDFIRE', 'gust+poison': 'MIASMA' };
export const meetOf = (a, b) => (a && b ? MEET_OF[[a, b].sort().join('+')] || null : null);
const near = (e, x, y, r) => G.enemies.filter((z) => { if (z === e || !alive(z)) return false; const zb = boxOf(z); return Math.hypot(zb[0] + zb[2] / 2 - x, zb[1] + zb[3] / 2 - y) < r; });
const meet = (x, y, a1, a2, name, top = y - 26, o = {}) => { (G.meets || (G.meets = [])).push({ x, y, a1, a2, name, top, t: 0, life: 18, dir: Math.sign(x - G.player.x) || 1, ...o }); number(x, top - 20, name, RAMP[a1 === 'curse' || a1 === 'void' ? a2 : a1][4], true); G.shake = Math.max(G.shake, 4); G.freeze = Math.max(G.freeze || 0, 3); };
function react(e, a, aff, p0, b, mx, my) {
  let other = 0; for (const [k, v] of Object.entries(a.laidBy || {})) if (k !== aff && v[1] + 300 > G.tick) other = Math.max(other, v[0]);
  const p = Math.max(p0, other);   // sized by the larger of the two blows that met
  if ((a.metAt || 0) > G.tick || (G.metTick || -99) + 10 > G.tick) return null;   // (one meeting a blow: a swing through three of them sets off the first)
  const cold = a.frozen > 0 || (a.chill || 0) >= 30, grey = a.stoned > 0 || (a.grey || 0) >= 40, dead = isUndead(e);
  const hit = (z, d, col) => hurt(z, Math.max(1, Math.round(d)), mx, my - 30, { soft: true, quiet: true, col, big: true });
  let name = null;
  if ((aff === 'burn' && cold) || (aff === 'frost' && a.burn)) {
    name = 'SCALD'; const was = a.frozen > 0; a.burn = null; a.chill = 0; a.frozen = 0; a.thawAt = G.tick + 240; meet(mx, my, 'frost', 'burn', name, b[1]); sfx('squelch');
    for (let i = 0; i < 12; i++) mote(mx + rnd(-8, 8), my + rnd(-10, 10), 'gust', { sh: 'wisp', vx: rnd(-0.8, 0.8), vy: rnd(-1.8, -0.5), life: irnd(18, 30), drag: 0.95 });
    hit(e, p * (was ? 1.3 : 0.9), RAMP.frost[4]);
  } else if ((aff === 'burn' && a.poison) || (aff === 'poison' && a.burn)) {
    name = 'IGNITE'; const v = a.poison ? a.poison.dmg * a.poison.n * Math.ceil(a.poison.t / 30) : 0; a.poison = null; meet(mx, my, 'burn', 'poison', name, b[1]); sfx('boom');
    burst('burn', mx, my, 16, 16); for (let i = 0; i < 6; i++) STYLE.flame(mx + rnd(-14, 14), my + rnd(-6, 10));
    for (const z of near(e, mx, my, 60)) { hit(z, p * 0.5, RAMP.burn[3]); if (alive(z)) AF(z).burn = { t: 150, dmg: Math.max(1, Math.round(p * 0.1), (AF(z).burn && AF(z).burn.dmg) || 0), n: 0 }; }
    hit(e, p * 0.6 + v, RAMP.burn[4]);
  } else if (aff === 'shock' && cold) {
    name = 'CONDUCT'; const pts = [[mx, my]]; sfx('tick'); a.zap = 30;
    for (const z of near(e, mx, my, 160).slice(0, 4)) { const zb = boxOf(z), zx = zb[0] + zb[2] / 2, zy = zb[1] + zb[3] / 2; pts.push([zx, zy]); arc(mx, my, zx, zy, 'shock', 12); arc(mx, my - 4, zx, zy + 4, 'frost', 12); hurt(z, Math.max(1, Math.round(p * 0.6)), mx, zy - 30, { soft: true, quiet: true, col: RAMP.shock[4], aff: 'shock', chained: true }); }
    meet(mx, my, 'shock', 'frost', name, b[1], { pts }); hit(e, p * 0.4, RAMP.shock[4]);
  } else if (aff === 'quake' && grey) {
    name = 'SUNDER'; const was = a.stoned > 0; a.stoned = 0; a.grey = 0; a.crackAt = G.tick + 240; meet(mx, my, 'stone', 'quake', name, b[1], { box: b.slice() }); sfx('thud'); G.shake = Math.max(G.shake, 6);
    for (let i = 0; i < 12; i++) mote(mx + rnd(-6, 6), my + rnd(-10, 10), 'stone', { sh: 'chip', vx: rnd(-2.8, 2.8), vy: rnd(-3.6, -0.8), g: 0.22, life: irnd(18, 30), c: RAMP.stone[4], c2: RAMP.stone[2] });
    hit(e, p * (was ? 1.6 : 0.9), RAMP.stone[4]);
  } else if (aff === 'radiance' && a.curse > 0) {
    name = 'PURGE'; a.curse = Math.floor(a.curse / 2); meet(mx, b[1], 'radiance', 'curse', name, b[1]); sfx('level');
    (G.flares || (G.flares = [])).push({ x: mx, y: b[1] + b[3], h: b[3] + 60, t: 0, wide: true }); burst('curse', mx, b[1], 8, 10);
    hit(e, p * (dead ? 1.4 : 0.8), RAMP.radiance[4]);
  } else if (aff === 'gust' && a.burn) {
    name = 'WILDFIRE'; meet(mx, my, 'burn', 'gust', name, b[1]); sfx('swingHeavy');
    for (const z of near(e, mx, my, 90)) { const zb = boxOf(z), zx = zb[0] + zb[2] / 2, zy = zb[1] + zb[3] / 2; AF(z).burn = { t: 150, dmg: Math.max(a.burn.dmg, (AF(z).burn && AF(z).burn.dmg) || 0), n: 0 }; for (let i = 0; i < 5; i++) { const u = i / 5; STYLE.flame(mx + (zx - mx) * u, my + (zy - my) * u); } burst('burn', zx, zy, 6, 8); }
    a.burn.t = 150; hit(e, p * 0.4, RAMP.burn[4]);
  } else if (aff === 'gust' && a.poison) {
    name = 'MIASMA'; meet(mx, my, 'poison', 'gust', name, b[1]); sfx('swingHeavy');
    hazard(mx, b[1] + b[3], 'poison', Math.max(1, a.poison.dmg * a.poison.n), { life: 200, w: 76, kind: 'cloud' }); burst('poison', mx, my, 12, 14);
  }
  if (name) { a.metAt = G.tick + 90; G.metTick = G.tick; }
  return name;
}
export function afflict(e, aff, pow, o = {}) {
  if (!aff || !alive(e)) return;
  const a = AF(e), b = boxOf(e), mx = b[0] + b[2] / 2, my = b[1] + b[3] / 2, p = Math.max(1, pow), k = o.light ? 0 : (o.heavy ? 1.5 : 1) * clamp(o.share ?? 1, 0.15, 1.2);
  if (!o.light && !o.chained && !o.lay) { const met = react(e, a, aff, p, b, mx, my);   // only his own blows and arts set a meeting off: a familiar, a kindled kill and an arc only lay
    if (!alive(e)) return; if (met === 'SCALD' || met === 'SUNDER') return; if (met === 'CONDUCT') o = { ...o, chained: true }; if (met === 'IGNITE' && aff === 'poison') return; }
  if (!o.light) { const L = a.laidBy || (a.laidBy = {}); L[aff] = [p, G.tick]; }   // what each affliction was last laid with: a meeting is sized against the OTHER one's blow, never his own crit
  // a lord shrugs off the stun, the push and the arc: every fourth such blow of his own lands half as hard again instead
  if (LORD(e) && !o.light && !o.chained && !o.lay && (aff === 'shock' || aff === 'gust' || aff === 'quake') && (a.beat = (a.beat || 0) + 1) % 4 === 0) { burst(aff, mx, my, 12, 12); hurt(e, Math.max(1, Math.round(p * 0.5)), mx, my - 30, { soft: true, quiet: true, col: RAMP[aff][4], big: true }); if (!alive(e)) return; }
  switch (aff) {
    case 'burn': a.burn = { t: 150, dmg: Math.max(1, Math.round(p * 0.12), (a.burn && a.burn.dmg) || 0), n: (a.burn && a.burn.n) || 0 }; burst('burn', mx, my, 5, 6); break;
    // (one just thawed, or just cracked free of the stone, takes that gauge half as fast for four seconds; a familiar's gust
    // draws a foe in to him, never out of his reach; a void familiar sips one mana, and what it strikes goes quiet a moment)
    case 'frost':
      if (a.frozen) break; a.chill = Math.min(LORD(e) ? 99 : 100, (a.chill || 0) + 34 * k * ((a.thawAt || 0) > G.tick ? 0.5 : 1)); e.slow = Math.max(e.slow || 0, LORD(e) ? 24 : 50); burst('frost', mx, my, 4, 8);
      if (a.chill >= 100) { a.frozen = 130; a.chill = 0; e.vx = 0; sfx('clang'); burst('frost', mx, my, 10, 12); }
      break;
    case 'shock': {
      if (!LORD(e) && !o.light) e.stun = Math.max(e.stun || 0, 10); a.zap = 20; burst('shock', mx, my, 6, 6);
      if (o.chained || o.light) break;
      let n = 0; for (const z of G.enemies) { if (n >= 2 || z === e || !alive(z)) continue; const zb = boxOf(z), zx = zb[0] + zb[2] / 2, zy = zb[1] + zb[3] / 2; if (Math.hypot(zx - mx, zy - my) > 110) continue;
        arc(mx, my, zx, zy); n++; hurt(z, Math.max(1, Math.round(p * 0.45)), mx, zy - 30, { soft: true, quiet: true, col: RAMP.shock[4], aff: 'shock', chained: true }); }
      if (n) sfx('tick');
      break; }
    case 'radiance': (a.flares || (a.flares = [])).push({ t: 8, dmg: Math.max(1, Math.round(p * (isUndead(e) ? 0.6 : 0.3))) }); burst('radiance', mx, my, 4, 6); break;
    case 'curse': a.curse = 300; burst('curse', mx, b[1] - 6, 4, 6); break;
    case 'bleed': if (a.burst > 0 || !k) break; a.blood = (a.blood || 0) + 28 * k; burst('bleed', mx, my, 3, 6);
      if (a.blood >= 100) { a.blood = 0; a.burst = 40; const d = Math.max(1, Math.round(LORD(e) ? p * 2 : p * 1.1 + (e.hpMax || e.hp || 0) * 0.08));   // a lord bleeds by the blow, never by a share of the life his fight is tuned on
        for (const s of [-1, 1]) jet(mx, my, s * 0.55, -0.84, 4.6, 18); blood(mx, my, 24, 0, 1.4); hurt(e, d, mx, my - 30, { soft: true, quiet: true, col: RAMP.bleed[4], big: true }); G.shake = Math.max(G.shake, 4); sfx('squelch'); }
      break;
    case 'gust': if (!LORD(e)) e.vx = o.fam ? Math.sign(G.player.x - e.x || 1) * 2.6 : Math.sign(e.x - (o.from ?? G.player.x) || 1) * 4.2; for (let i = 0; i < 6; i++) mote(mx + rnd(-6, 6), my + rnd(-10, 10), 'gust', { sh: 'wisp', vx: Math.sign(e.x - (o.from ?? G.player.x) || 1) * rnd(1.2, 2.6), vy: rnd(-0.6, 0.2), life: irnd(10, 16), drag: 0.9 }); break;
    case 'quake': if (!LORD(e) && Math.random() < 0.35 * k) e.stun = Math.max(e.stun || 0, 22); burst('quake', mx, e.y - 2, 6, 6); G.shake = Math.max(G.shake, 2); spawnFx('dust', e.x, e.y, { front: false }); break;
    case 'poison': a.poison = { t: 300, n: Math.min(5, ((a.poison && a.poison.n) || 0) + (o.light ? 0 : 1)) || 1, dmg: Math.max(1, Math.round(p * 0.05), (a.poison && a.poison.dmg) || 0), next: (a.poison && a.poison.next) || 30 }; burst('poison', mx, my, 4, 6); break;
    case 'acid': a.acid = { t: 240, dmg: Math.max(1, Math.round(p * 0.06), (a.acid && a.acid.dmg) || 0), next: (a.acid && a.acid.next) || 24 }; burst('acid', mx, b[1] + 6, 5, 6); break;
    case 'stone':
      if (a.stoned) break; a.grey = Math.min(LORD(e) ? 99 : 100, (a.grey || 0) + 26 * k * ((a.crackAt || 0) > G.tick ? 0.5 : 1)); e.slow = Math.max(e.slow || 0, LORD(e) ? 24 : 60); burst('stone', mx, my, 3, 8);
      if (a.grey >= 100) { a.stoned = 170; a.grey = 0; e.vx = 0; sfx('thud'); burst('stone', mx, my, 10, 12); }
      break;
    case 'void': { if ((!o.hand && !o.fam) || (a.siphon || 0) > G.tick) break; a.siphon = G.tick + 60; const s = G.save, m = o.fam ? 1 : clamp(Math.round(p * 0.05), 1, 4); if (o.fam && !LORD(e)) e.stun = Math.max(e.stun || 0, 8); if (s.mp < s.mpMax) { s.mp = Math.min(s.mpMax, s.mp + m); number(G.player.x, G.player.y - 66, '+' + m, RAMP.void[4]); }
      for (let i = 0; i < 5; i++) (G.streams || (G.streams = [])).push({ x: mx + rnd(-6, 6), y: my + rnd(-8, 8), t: 0, life: irnd(24, 40), aff: 'void' }); break; }
  }
}
// the damage a foe takes is multiplied by this (a curse, acid), and acid takes its armour away
export const afflictMult = (e) => (e.af ? (e.af.curse > 0 ? 1.25 : 1) * (e.af.acid ? 1.125 : 1) * (e.af.stoned ? 1.25 : 1) : 1);
export const armourGone = (e) => !!(e.af && e.af.acid);
// a blow on a foe frozen solid shatters it: a burst of ice and half again of the blow
export function struck(e, dmg, blow) {
  const a = e.af; if (!a || !a.frozen) return 0;
  const aff = blow && (blow.aff || (blow.id && WEAPONS[blow.id] && WEAPONS[blow.id].aff));   // fire and lightning do not shatter the ice: they MEET it (scald, conduct), and an echo never breaks its own freeze
  if ((blow && blow.echo) || aff === 'burn' || aff === 'shock') return 0;
  a.frozen = 0; a.thawAt = G.tick + 240; const b = boxOf(e), mx = b[0] + b[2] / 2, my = b[1] + b[3] / 2;
  burst('frost', mx, my, 16, 12); for (let i = 0; i < 8; i++) mote(mx, my, 'frost', { sh: 'chip', vx: rnd(-2.6, 2.6), vy: rnd(-3.4, -0.6), g: 0.2, life: irnd(18, 28), c: RAMP.frost[4], c2: RAMP.frost[2] }); sfx('clang'); G.shake = Math.max(G.shake, 3);
  return Math.round(dmg * 0.5);
}
// once a tick for every living foe: the burns and venoms tick, the holds count down. True while it is held fast.
export function afflictTick(e) {
  const a = e.af; if (!a) return false; const b = boxOf(e), mx = b[0] + b[2] / 2, onScreen = mx > G.cam.x - 20 && mx < G.cam.x + G.ww + 20;
  const tick = (dmg, col) => hurt(e, dmg, mx, b[1] + b[3] / 2 - 30, { soft: true, quiet: true, col });
  if (a.burn) { if (--a.burn.t <= 0) a.burn = null; else { if (a.burn.t % 20 === 0) tick(a.burn.dmg, RAMP.burn[4]); if (onScreen && G.tick % 3 === 0) STYLE.flame(b[0] + rnd(2, b[2] - 2), b[1] + rnd(1, b[3] * 0.22)); if (onScreen && G.tick % 7 === 0) STYLE.burn(b[0] + rnd(2, b[2] - 2), b[1] + rnd(b[3] * 0.35, b[3] * 0.8)); } }
  if (!alive(e)) return false;
  if (a.poison) { if (--a.poison.t <= 0) a.poison = null; else { if (--a.poison.next <= 0) { a.poison.next = 30; tick(a.poison.dmg * a.poison.n, RAMP.poison[4]); } if (onScreen && G.tick % (8 - a.poison.n) === 0) STYLE.poison(b[0] + rnd(2, b[2] - 2), b[1] + rnd(0, b[3] * 0.6)); } }
  if (!alive(e)) return false;
  if (a.acid) { if (--a.acid.t <= 0) a.acid = null; else { if (--a.acid.next <= 0) { a.acid.next = 24; tick(a.acid.dmg, RAMP.acid[4]); } if (onScreen && G.tick % 5 === 0) STYLE.acid(b[0] + rnd(2, b[2] - 2), b[1] + rnd(0, b[3] * 0.5)); if (onScreen && G.tick % 11 === 0) mote(b[0] + rnd(2, b[2] - 2), b[1] + 4, 'acid', { sh: 'wisp', vy: -0.5, c: RAMP.acid[1], c2: RAMP.acid[0], life: 20 }); } }
  if (!alive(e)) return false;
  if (a.flares) { for (const f of a.flares) if (--f.t === 0) { tick(f.dmg, RAMP.radiance[4]); for (let i = 0; i < 8; i++) mote(mx + rnd(-3, 3), b[1] + b[3], 'radiance', { sh: 'flake', vx: rnd(-0.3, 0.3), vy: rnd(-3, -1.4), life: irnd(14, 22), c: RAMP.radiance[4], c2: RAMP.radiance[3] }); (G.flares || (G.flares = [])).push({ x: mx, y: b[1] + b[3], h: b[3] + 16, t: 0 }); } a.flares = a.flares.filter((f) => f.t > 0); if (!a.flares.length) a.flares = null; }
  if (!alive(e)) return false;
  if (a.zap > 0) { a.zap--; if (onScreen && a.zap % 4 === 0) { const x0 = b[0] + rnd(2, b[2] - 2), y0 = b[1] + rnd(2, b[3] - 2); arc(x0, y0, x0 + rnd(-12, 12), y0 + rnd(-12, 12), 'shock', 4); } }
  if (a.curse > 0) { a.curse--; if (onScreen && G.tick % 9 === 0) STYLE.curse(mx + rnd(-6, 6), b[1] - 4); }
  if (a.chill > 0) { a.chill = Math.max(0, a.chill - 0.3); if (onScreen && G.tick % 7 === 0) STYLE.frost(b[0] + rnd(0, b[2]), b[1] + rnd(0, b[3])); }
  if (a.grey > 0) a.grey = Math.max(0, a.grey - 0.25);
  if (a.blood > 0) { a.blood = Math.max(0, a.blood - 0.15); if (onScreen && a.blood > 40 && G.tick % 6 === 0) STYLE.bleed(b[0] + rnd(2, b[2] - 2), b[1] + rnd(b[3] * 0.2, b[3] * 0.7)); }
  if (a.burst > 0) a.burst--;
  if (a.frozen > 0) { if (--a.frozen === 0) { a.thawAt = G.tick + 240; burst('frost', mx, b[1] + b[3] / 2, 10, 10); sfx('clang'); } e.vx = 0; return true; }
  if (a.stoned > 0) { if (--a.stoned === 0) { a.crackAt = G.tick + 240; burst('stone', mx, b[1] + b[3] / 2, 10, 10); sfx('thud'); } e.vx = 0; return true; }
  return false;
}
// the tint a held foe is drawn in, or null (the two-tone tints are made by whoever draws it: frozen, stoned)
export const heldTint = (e) => (e.af ? (e.af.frozen ? 'frozen' : e.af.stoned ? 'stoned' : null) : null);
export const HELD_TONES = { frozen: [RAMP.frost[4], RAMP.frost[1], 70], stoned: [RAMP.stone[3], RAMP.stone[0], 70] };

// ---------------------------------------------------------------- every tick: motes, arcs, hazards, streams of siphoned mana, flares
export function updateAfflict() {
  const a = P(); for (const m of a) { m.t++; m.vy += m.g; m.vx *= m.drag; m.vy *= m.g ? 1 : m.drag; m.x += m.vx; m.y += m.vy; } G.aparts = a.filter((m) => m.t < m.life);
  if (G.arcs) G.arcs = G.arcs.filter((r) => ++r.t < r.life);
  if (G.flares) G.flares = G.flares.filter((f) => ++f.t < 14);
  if (G.meets) G.meets = G.meets.filter((m) => ++m.t < (m.life || 14));
  if (G.streams) { const p = G.player; for (const s of G.streams) { s.t++; const dx = p.x - s.x, dy = p.y - 36 - s.y, d = Math.hypot(dx, dy) || 1, v = Math.min(6, 1 + s.t * 0.25); s.x += (dx / d) * v + Math.sin(s.t * 0.5) * 0.6; s.y += (dy / d) * v; if (d < 8) s.t = s.life; } G.streams = G.streams.filter((s) => s.t < s.life); }
  if (G.hazards) {
    for (const h of G.hazards) {
      h.t++;
      if (h.t % 3 === 0 && h.x > G.cam.x - 60 && h.x < G.cam.x + G.ww + 60) { const sx = h.x + rnd(-h.w / 2 + 4, h.w / 2 - 4); if (h.kind === 'fire') STYLE.burn(sx, h.y - rnd(0, 6)); else if (h.kind === 'rime') STYLE.frost(sx, h.y - rnd(2, 20)); else if (h.kind === 'storm') { if (h.t % 9 === 0) arc(sx, h.y - h.h, sx + rnd(-10, 10), h.y, 'shock', 6); } else if (h.kind === 'light') mote(sx, h.y - 2, 'radiance', { sh: 'flake', vy: rnd(-1.6, -0.8), life: irnd(16, 26) }); else if (h.kind === 'pool') { if (h.t % 6 === 0) mote(sx, h.y - 2, h.aff, { sh: 'bubble', vy: -0.3, life: 14 }); } }
      if (h.t % h.every !== 0) continue;
      for (const z of G.enemies) { if (!alive(z)) continue; const zb = boxOf(z); if (zb[0] + zb[2] < h.x - h.w / 2 || zb[0] > h.x + h.w / 2 || zb[1] > h.y + 2 || zb[1] + zb[3] < h.y - h.h) continue;
        const bit = AF(z).bit || (AF(z).bit = {}); if ((bit[h.aff] || 0) > G.tick) continue; bit[h.aff] = G.tick + 20;   // one bite of a kind in twenty ticks, however many pools lie under it
        hurt(z, h.dmg, h.x, zb[1] + zb[3] / 2 - 30, { soft: true, quiet: true, col: NCOL(h.aff), aff: h.aff }); }
    }
    G.hazards = G.hazards.filter((h) => h.t < h.life);
  }
}
export const resetAfflict = () => { G.aparts = []; G.arcs = []; G.hazards = []; G.streams = []; G.flares = []; G.meets = []; };

// ---------------------------------------------------------------- drawing: what lives on each foe, then everything loose
const SIGIL = ['..##..', '.#..#.', '#.##.#', '#.##.#', '.#..#.', '..##..'];
export function drawAfflict(ctx, cx, cy) {
  for (const h of G.hazards || []) drawHazard(ctx, h, cx, cy);
  for (const e of G.enemies) {
    const a = e.af; if (!a || !alive(e)) continue; const b = boxOf(e), x0 = Math.round(b[0] - cx), y0 = Math.round(b[1] - cy);
    if (x0 > G.ww + 40 || x0 + b[2] < -40) continue;
    if (a.frozen) {   // a crust of ice: shards standing out of the outline, lit on the top
      const R = RAMP.frost; for (let k = 0; k < 6; k++) { const sx = x0 + 2 + ((k * 7 + 3) % Math.max(4, b[2] - 4)), sy = y0 + 4 + ((k * 11) % Math.max(6, b[3] - 8)), hgt = 3 + (k % 3); ctx.fillStyle = R[2]; ctx.fillRect(sx, sy - hgt, 2, hgt + 1); ctx.fillStyle = R[4]; ctx.fillRect(sx, sy - hgt, 1, 2); }
      ctx.fillStyle = R[3]; ctx.fillRect(x0 + 1, y0 + b[3] - 2, b[2] - 2, 2);
    }
    if (a.stoned) { const R = RAMP.stone; for (let k = 0; k < 4; k++) { const sx = x0 + 3 + ((k * 9) % Math.max(4, b[2] - 6)), sy = y0 + 6 + ((k * 13) % Math.max(6, b[3] - 10)); ctx.fillStyle = R[0]; ctx.fillRect(sx, sy, 1, 3); ctx.fillRect(sx + 1, sy + 2, 2, 1); } }
    if (a.curse > 0 && (a.curse > 60 || (a.curse >> 2) & 1)) {   // the sigil over its head, turning in its ramp
      const R = RAMP.curse, sx = x0 + Math.round(b[2] / 2) - 3, sy = y0 - 12 + Math.round(Math.sin(G.tick * 0.1) * 1.5), ph = (G.tick >> 3) % 3;
      SIGIL.forEach((row, j) => { for (let i = 0; i < 6; i++) if (row[i] === '#') { ctx.fillStyle = (i + j + ph) % 3 === 0 ? R[4] : R[2]; ctx.fillRect(sx + i, sy + j, 1, 1); } });
    }
    const gauge = LORD(e) ? null : a.chill > 0 && !a.frozen ? ['frost', a.chill] : a.grey > 0 && !a.stoned ? ['stone', a.grey] : a.blood > 0 ? ['bleed', a.blood] : null;
    if (gauge && gauge[1] > 8) {   // how near it is to freezing, turning to stone or bursting: a short bar under its feet
      const R = RAMP[gauge[0]], w = 16, gx = x0 + Math.round(b[2] / 2) - 8, gy = y0 + b[3] + 3, f = Math.round((w * gauge[1]) / 100);
      const ready = (gauge[0] === 'frost' && gauge[1] >= 30) || (gauge[0] === 'stone' && gauge[1] >= 40);   // far enough along for fire, lightning or a quake to MEET it: the bar is rimmed in its light
      ctx.fillStyle = ready && (a.metAt || 0) <= G.tick ? R[4] : '#140d1f'; ctx.fillRect(gx - 1, gy - 1, w + 2, 4); ctx.fillStyle = R[1]; ctx.fillRect(gx, gy, w, 2); ctx.fillStyle = R[gauge[1] > 75 && (G.tick & 4) ? 4 : 3]; ctx.fillRect(gx, gy, f, 2);
    }
  }
  for (const f of G.flares || []) {   // radiance: a column of light standing up out of the floor
    const R = RAMP.radiance, x = Math.round(f.x - cx), y = Math.round(f.y - cy), h = Math.round(f.h * Math.min(1, f.t / 3)), w = (f.t < 8 ? 4 : 2) * (f.wide ? 2 : 1);
    ctx.fillStyle = R[2]; ctx.fillRect(x - w, y - h, w * 2, h); ctx.fillStyle = R[4]; ctx.fillRect(x - 1, y - h, 2, h); if (f.t < 6) { ctx.fillStyle = R[3]; ctx.fillRect(x - 6, y - 2, 12, 2); }
  }
  for (const m of G.meets || []) {   // two afflictions meeting: each its own short picture (never a number alone)
    const x = Math.round(m.x - cx), y = Math.round(m.y - cy), t = m.t, A = RAMP[m.a1], B = RAMP[m.a2], F = RAMP.burn;
    const lick = (fx, fy, h) => { ctx.fillStyle = F[2]; ctx.fillRect(fx - 1, fy - 1, 3, 2); ctx.fillRect(fx - 1 + ((t >> 1) & 1), fy - h + 1, 2, h - 2); ctx.fillStyle = F[3]; ctx.fillRect(fx, fy - h + 2, 1, h - 2); ctx.fillStyle = F[4]; ctx.fillRect(fx, fy - 2, 1, 2); };
    if (t < 3) { ctx.fillStyle = A[4]; ctx.fillRect(x - 4, y - 4, 8, 8); ctx.fillStyle = B[4]; ctx.fillRect(x - 6, y - 1, 12, 2); ctx.fillRect(x - 1, y - 6, 2, 12); }   // the instant of it: a cross of both lights
    switch (m.name) {
      case 'SCALD': { const G2 = RAMP.gust; for (let k = 0; k < 3; k++) { const px = x + (k - 1) * 11 + Math.round(Math.sin((t + k * 5) * 0.4) * 2), py = y + 6 - Math.round(t * (1.6 + k * 0.3)) - k * 3, r = 3 + Math.min(4, t >> 2); if (t > 13 && ((t + k) & 1)) continue;   // three puffs of steam going up off it
        ctx.fillStyle = G2[3]; ctx.fillRect(px - r, py - 1, r * 2, 4); ctx.fillRect(px - r + 2, py - 3, r * 2 - 4, 8); ctx.fillStyle = G2[4]; ctx.fillRect(px - r + 2, py - 3, r, 2); ctx.fillStyle = RAMP.frost[2]; ctx.fillRect(px - r + 2, py + 4, r * 2 - 4, 1); } break; }
      case 'IGNITE': { const r = Math.min(60, 8 + t * 5), n = 14; for (let k = 0; k < n; k++) { const a = (k / n) * Math.PI * 2 + t * 0.1, fx = Math.round(x + Math.cos(a) * r), fy = Math.round(y + Math.sin(a) * r * 0.55 + 6); if (t > 12 && (k & 1)) continue; lick(fx, fy, 6 + (k % 3)); }   // a ring of fire opening to what it catches
        if (t < 8) { ctx.fillStyle = RAMP.poison[3]; for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2, d = 4 + t * 2; ctx.fillRect(Math.round(x + Math.cos(a) * d), Math.round(y + Math.sin(a) * d), 2, 2); } } break; }
      case 'CONDUCT': if (t < 6) for (const [qx, qy] of m.pts || []) { const X = Math.round(qx - cx), Y = Math.round(qy - cy), d = 3 + t; ctx.fillStyle = t < 3 ? '#ffffff' : A[4]; ctx.fillRect(X - d, Y - 1, d * 2, 2); ctx.fillRect(X - 1, Y - d, 2, d * 2); ctx.fillStyle = B[4]; ctx.fillRect(X - 2, Y - 2, 4, 4); } break;   // a white flash on each of the frozen it leaps to
      case 'SUNDER': { const b = m.box || [m.x - 8, m.y - 20, 16, 40], bx = Math.round(b[0] - cx), by = Math.round(b[1] - cy), S = RAMP.stone;   // the stone splits along a crack and comes away in three slabs
        if (t < 5) { ctx.fillStyle = S[0]; let px = bx + (b[2] >> 1); for (let yy = 0; yy < b[3]; yy += 4) { ctx.fillRect(px, by + yy, 2, 4); px += ((yy >> 2) % 3) - 1; } }
        else for (let k = 0; k < 3; k++) { const d = (t - 5) * (1.2 + k * 0.5), sx = bx + [0, b[2] * 0.4, b[2] * 0.1][k] + (k === 1 ? d : -d * (k ? 0.4 : 1)), sy = by + [2, b[3] * 0.3, b[3] * 0.62][k] + (t - 5) * (t - 5) * 0.12 * (k + 1), w = Math.round(b[2] * [0.6, 0.6, 0.8][k]), h = Math.round(b[3] * 0.3); if (t > 14 && ((t + k) & 1)) continue;
          ctx.fillStyle = S[2]; ctx.fillRect(Math.round(sx), Math.round(sy), w, h); ctx.fillStyle = S[4]; ctx.fillRect(Math.round(sx), Math.round(sy), w, 2); ctx.fillRect(Math.round(sx), Math.round(sy), 2, h - 2); ctx.fillStyle = S[1]; ctx.fillRect(Math.round(sx) + 2, Math.round(sy) + h - 2, w - 2, 2); } break; }
      case 'WILDFIRE': for (let k = 0; k < 9; k++) { const d = k * 10 + 6; if (d > t * 9) break; if (t > 12 && (k & 1)) continue; lick(x + m.dir * d, y + 4 - Math.round(Math.sin((k + t) * 0.7) * 3), 7 + (k % 3)); } break;   // one streamer of flame blown ninety pixels downwind
      case 'MIASMA': { const P2 = RAMP.poison; for (let k = 0; k < 5; k++) { const a = (k / 5) * Math.PI * 2 + 0.6, d = Math.min(26, t * 3), px = Math.round(x + Math.cos(a) * d), py = Math.round(y + 8 + Math.sin(a) * d * 0.4), r = 5; if (t > 13 && (k & 1)) continue;   // its venom thrown out in puffs, rimmed in light so it reads on a dark wall
        ctx.fillStyle = P2[2]; ctx.fillRect(px - r, py - 1, r * 2, 4); ctx.fillRect(px - r + 2, py - 3, r * 2 - 4, 8); ctx.fillStyle = P2[4]; ctx.fillRect(px - r + 2, py - 3, r, 1); ctx.fillStyle = P2[3]; ctx.fillRect(px - r, py - 1, 2, 2); } break; }
      default: break;   // PURGE: the tall light is its picture (G.flares)
    }
  }
  for (const s of G.streams || []) { const R = RAMP[s.aff], x = Math.round(s.x - cx), y = Math.round(s.y - cy); ctx.fillStyle = R[3]; ctx.fillRect(x, y, 2, 2); ctx.fillStyle = R[1]; ctx.fillRect(x - 1, y + 1, 1, 1); ctx.fillRect(x + 2, y, 1, 1); }
  for (const r of G.arcs || []) drawArc(ctx, r, cx, cy);
  for (const m of G.aparts || []) drawMote(ctx, m, Math.round(m.x - cx), Math.round(m.y - cy));
}
