// The familiar at his shoulder, playing its moves (src/famkin.js says which each knows and how it grows).
//   a Sworn Arm (kind 'blade') hovers point-up behind his shoulder and turns through the forty angles it was painted at
//     (tools/art/packs/famarms.mjs), easing a step at a time, never a bitmap turned; on the move it leaves ghosts of itself in
//     its ramp, and an afflicted one is ringed in its light like the arms in his hand (src/techs.js drawGlow)
//   a creature flies, floats or runs as it always did, with its new moves played by the same engine
//   every blow it lands is experience for it; a level shows over it in gold, and a move it learns is named as it comes
import { G, rnd, irnd, clamp, overlap } from './state.js';
import { FAMILIARS } from './gear.js';
import { MOVES, famLevel, famPow, famRest, movesAt, armLen } from './famkin.js';
import { AFFLICT } from './arms.js';
import { AFF_RAMP, PLAIN_RAMP } from './afframps.js';
import { ART, draw, need, canvasOf } from './assets.js';
import { floorAt, wallAt, solid } from './world.js';
import { spawnFx, number } from './fx.js';
import { sfx } from './audio.js';
import { smite, foes, foeBox } from './enemies.js';
import { burst, mote, arc, hazard, NCOL } from './afflict.js';
import { drawGlow, band } from './techs.js';
import { stat, shoot, fxArt, heal, grant, owns } from './magic.js';

const RAMP = (aff) => AFF_RAMP[aff] || PLAIN_RAMP;
const GOLD = '#f2c94c';
const FX = () => G.famfx || (G.famfx = []);
// the forty angles of the arms painter (tools/art/hero.mjs ANGLES): ten pitches a quadrant, counter-clockwise from the right
const RATIOS = [[1, 0], [4, 1], [3, 1], [2, 1], [3, 2], [1, 1], [2, 3], [1, 2], [1, 3], [1, 4]];
const ANG = []; for (let q = 0; q < 4; q++) for (const [x, y] of RATIOS) { const v = [[x, y], [-y, x], [-x, -y], [y, -x]][q], l = Math.hypot(v[0], v[1]); ANG.push({ deg: (Math.atan2(v[1], v[0]) * 180) / Math.PI, u: [v[0] / l, -v[1] / l] }); }
const snap = (deg) => { let b = 0, bd = 999; for (let i = 0; i < ANG.length; i++) { const d = Math.abs(((deg - ANG[i].deg + 540) % 360) - 180); if (d < bd) { bd = d; b = i; } } return b; };
const aimAt = (dx, dy) => snap((Math.atan2(-dy, dx) * 180) / Math.PI);
const UP = snap(90), DOWN = snap(270), FLAT_R = snap(0), FLAT_L = snap(180);
// one step of a turn toward an angle (the short way round)
const turn = (ai, to, n = 1) => { for (let k = 0; k < n && ai !== to; k++) { const d = (to - ai + 40) % 40; ai = (ai + (d <= 20 ? 1 : 39)) % 40; } return ai; };

const mid = (z) => { const b = foeBox(z); return [b[0] + b[2] / 2, b[1] + b[3] / 2]; };
const live = (z) => z && !z.dead && !z.dying && z.state !== 'death' && z.hp > 0;
function nearestFoe(x, y, range) { let best = null, bd = range; for (const z of foes()) { const [mx, my] = mid(z), d = Math.hypot(mx - x, my - y); if (d < bd) { bd = d; best = z; } } return best; }
function nearFoes(x, y, range, n) { return foes().map((z) => [z, Math.hypot(mid(z)[0] - x, mid(z)[1] - y)]).filter((q) => q[1] < range).sort((a, b) => a[1] - b[1]).slice(0, n).map((q) => q[0]); }

// ---------------------------------------------------------------- growing
const xpOf = (id) => (G.save.famXp || {})[id] || 0;
export const famLv = (id) => famLevel(xpOf(id));
export const famStruck = (m, n) => gain(m, n);
function gain(m, n) {
  const s = G.save; s.famXp = s.famXp || {}; const lv0 = famLevel(s.famXp[m.id] || 0); s.famXp[m.id] = (s.famXp[m.id] || 0) + n; const lv = famLevel(s.famXp[m.id]);
  if (lv === lv0) return; m.lv = lv; number(m.x, m.y - 16, 'LV ' + lv, GOLD, true); sfx('level'); for (let i = 0; i < 6; i++) spawnFx('spark', m.x + rnd(-8, 8), m.y + rnd(-8, 8));
  const was = movesAt(m.kit, lv0), now = movesAt(m.kit, lv); for (const k of now) if (!was.includes(k)) m.learn = { text: 'LEARNS ' + MOVES[k], t: 0 };
  keepOath(m);
}

// a sworn blade grown to level 50 lets itself be held: its weapon (oath_<id>, src/arms.js) is his from then on, and it flies on beside him
function keepOath(m) { if (m.blade && m.lv >= 50 && !owns('oath_' + m.id) && grant('oath_' + m.id)) { number(m.x, m.y - 36, 'THE OATH IS KEPT', GOLD, true); if (m.F.aff) burst(m.F.aff, m.x, m.y, 14, 12); } }
// the ward it laid on him has turned a blow and breaks (src/player.js hurtPlayer)
export function wardBroke(x, y) { FX().push({ kind: 'ring', x, y, r: 44, aff: 'radiance', t: 0, life: 14 }); burst('radiance', x, y, 14, 16); }
// ---------------------------------------------------------------- calling it up
function summon() {
  const p = G.player, id = G.save.eq.fam, F = FAMILIARS[id]; if (!F) { G.fam = null; return; }
  const blade = F.kind === 'blade', ground = F.kind === 'ground';
  G.fam = { id, F, blade, ground, kit: F.moves || [], lv: famLv(id), x: p.x - p.face * 18, y: ground ? p.y : p.y - 60, vx: 0, vy: 0, face: p.face, t: 0, cd: 50, mv: null, ai: UP, trail: [], len: blade ? armLen(id) : 0, last: null };
  if (blade) need('famarms'); puffAt(G.fam.x, G.fam.y - (ground ? 8 : 0), F.aff); keepOath(G.fam);
}
const puffAt = (x, y, aff) => { for (let i = 0; i < 4; i++) spawnFx('spark', x + rnd(-6, 6), y + rnd(-6, 6)); if (aff) burst(aff, x, y, 4, 6); };
export const resetFam = () => { G.fam = null; G.famfx = []; };

// what a blow teaches it: by its weight, so a slow heavy blade grows as fast as a quick light one (its rest in ticks over 45)
const XP = (m) => Math.max(1, (m.F.cd || 60) / 45);
// its blow: the power of its level and his INT, its affliction, and what it learns from it
function strike(m, z, o = {}) {
  const F = m.F, dmg = Math.max(1, Math.round((famPow(F.pow || 4, m.lv) + Math.floor(stat('int') * 0.3)) * (o.k || 1)));
  const aff = o.aff !== undefined ? o.aff : F.aff || null, el = aff ? AFFLICT[aff].el : F.el;
  const hit = smite(z, dmg, o.fromX ?? m.x, z.y - 30, { soft: true, fam: true, col: aff ? NCOL(aff) : '#e8dcc0', cls: o.cls || (m.blade ? 'slash' : 'stab'), aff, el, slow: F.slow || o.slow, stun: o.stun, heavy: o.heavy, push: o.push, onKill: () => gain(m, 3 * XP(m)) });
  if (hit) { gain(m, XP(m)); if (aff) burst(aff, mid(z)[0], mid(z)[1], 3, 6); }
  return hit;
}
// everything inside a box, once each in `hits`
function sweep(m, box, hits, o) { let n = 0; for (const z of foes()) { if (hits && hits.has(z)) continue; if (!overlap(box, foeBox(z))) continue; if (hits) hits.add(z); if (strike(m, z, o)) n++; } return n; }
// what a blade cuts: points along it, from grip to point
function bladeBox(m, ext = 0) { const u = ANG[m.ai].u, h = m.len / 2 + ext; const xs = [m.x - u[0] * h, m.x + u[0] * h], ys = [m.y - u[1] * h, m.y + u[1] * h]; return [Math.min(...xs) - 4, Math.min(...ys) - 4, Math.abs(xs[1] - xs[0]) + 8, Math.abs(ys[1] - ys[0]) + 8]; }
const tipOf = (m, s = 1) => { const u = ANG[m.ai].u; return [m.x + u[0] * (m.len / 2) * s, m.y + u[1] * (m.len / 2) * s]; };
// eased flight to a point, at most `sp` a tick; the distance left
function fly(m, x, y, sp, ease = 0.2) { const dx = x - m.x, dy = y - m.y, d = Math.hypot(dx, dy); if (d < 0.5) return 0; const v = Math.min(sp, Math.max(1, d * ease)); m.x += (dx / d) * Math.min(v, d); m.y += (dy / d) * Math.min(v, d); return Math.max(0, d - v); }

// ---------------------------------------------------------------- the moves
// start(m, z) sets m.mv up; each tick tick(m, mv) runs until it returns true. A move ends with the familiar's rest.
const BLADE = {
  lunge: {
    start: (m, z) => ({ z, ph: 0, hits: new Set() }),
    tick(m, v) {
      const z = v.z; if (v.ph === 0) { if (!live(z)) return true; const [zx, zy] = mid(z), s = Math.sign(m.x - zx) || -m.face; m.ai = turn(m.ai, aimAt(zx - m.x, zy - m.y), 2); if (fly(m, zx + s * (m.len / 2 + 30), zy - 4, 5) < 4 || v.t > 50) { v.ph = 1; v.t0 = v.t; v.d = [zx - m.x, zy - m.y]; } return false; }
      if (v.ph === 1) { const u = ANG[m.ai].u; m.ai = turn(m.ai, aimAt(...v.d), 2); m.x -= u[0] * 0.8; m.y -= u[1] * 0.8; if (v.t - v.t0 === 3) { const [tx, ty] = tipOf(m); mote(tx, ty, m.F.aff || 'radiance', { sh: 'flake', vx: 0, vy: 0, life: 8 }); sfx('tick'); }
        if (v.t - v.t0 >= 8) { v.ph = 2; v.t0 = v.t; sfx('swing'); } return false; }
      const u = ANG[m.ai].u; m.x += u[0] * 8; m.y += u[1] * 8; m.fast = 1; sweep(m, bladeBox(m, 4), v.hits, { cls: 'stab' }); return v.t - v.t0 > 12 || solid(m.x + u[0] * m.len / 2, m.y + u[1] * m.len / 2);
    } },
  slash: {
    start: (m, z) => ({ z, ph: 0, hits: new Set(), tips: [] }),
    tick(m, v) {
      const z = v.z; if (!live(z) && v.ph === 0) return true;
      if (v.ph === 0) { const [zx, zy] = mid(z); v.s = Math.sign(m.x - zx) || -m.face; v.c = [zx + v.s * (m.len * 0.45 + 6), zy]; const a0 = -100; const px = v.c[0] + Math.cos((a0 * Math.PI) / 180) * (m.len * 0.55) * -v.s, py = v.c[1] + Math.sin((a0 * Math.PI) / 180) * (m.len * 0.55);
        m.ai = turn(m.ai, aimAt(px - v.c[0], py - v.c[1]), 2); if (fly(m, px, py, 5) < 4 || v.t > 50) { v.ph = 1; v.t0 = v.t; sfx('swing'); } return false; }
      const k = (v.t - v.t0) / 11, a = ((-100 + k * 190) * Math.PI) / 180, r = m.len * 0.55, dx = Math.cos(a) * r * -v.s, dy = Math.sin(a) * r; m.x = v.c[0] + dx; m.y = v.c[1] + dy; m.ai = aimAt(dx, dy); m.fast = 1;
      v.tips.push(tipOf(m, 1.05)); if (v.tips.length > 7) v.tips.shift(); FX().push({ kind: 'smear', pts: v.tips.slice(), aff: m.F.aff, t: 0, life: 6 });
      sweep(m, bladeBox(m), v.hits, { cls: 'slash' }); return k >= 1;
    } },
  whirl: {
    start: (m, z) => ({ z, ph: 0, hits: new Set() }),
    tick(m, v) {
      const z = v.z; if (v.ph === 0) { if (!live(z)) return true; const [zx, zy] = mid(z); m.ai = (m.ai + 1) % 40; if (fly(m, zx, zy - 4, 5) < 6 || v.t > 50) { v.ph = 1; v.t0 = v.t; } return false; }
      const k = v.t - v.t0; m.ai = (m.ai + 3) % 40; m.fast = 1; if (live(z)) { const [zx, zy] = mid(z); fly(m, zx, zy - 4, 1.2); }
      if (k % 8 === 0) { v.hits.clear(); sweep(m, [m.x - m.len / 2 - 3, m.y - m.len / 2 - 3, m.len + 6, m.len + 6], v.hits, { cls: 'slash', k: 0.7 }); sfx('swing'); }
      if (k % 2 === 0) { const a = Math.random() * Math.PI * 2; burst(m.F.aff || 'gust', m.x + Math.cos(a) * m.len * 0.5, m.y + Math.sin(a) * m.len * 0.5, 1, 0); }
      return k > (m.lv >= 20 ? 46 : 34);
    } },
  skyfall: { start: (m, z) => ({ z, ph: 0, hits: new Set(), head: false }), tick: (m, v) => fall(m, v) },
  hammerfall: { start: (m, z) => ({ z, ph: 0, hits: new Set(), head: true }), tick: (m, v) => fall(m, v) },
  fan: {
    start: (m, z) => ({ z }),
    tick(m, v) {
      if (v.t === 1) { m.ai = turn(m.ai, UP, 4); }
      if (v.t === 8) { const n = m.lv >= 20 ? 5 : 3, list = nearFoes(m.x, m.y, 220, n); if (!list.length) return true;
        for (let k = 0; k < n; k++) { const z = list[k % list.length], [zx, zy] = mid(z), dx = zx - m.x, dy = zy - m.y, d = Math.hypot(dx, dy) || 1, sp = (k - (n - 1) / 2) * 0.22, ca = Math.cos(sp), sa = Math.sin(sp), vx = ((dx * ca - dy * sa) / d) * 6.5, vy = ((dx * sa + dy * ca) / d) * 6.5;
          FX().push({ kind: 'ghost', id: m.id, x: m.x, y: m.y, vx, vy, ai: aimAt(vx, vy), aff: m.F.aff || 'radiance', t: -k * 2, life: 40, hits: new Set(), m }); }
        sfx('swingHeavy'); }
      return v.t > 16;
    } },
  rend: {
    start: (m, z) => ({ z, ph: 0, hits: new Set() }),
    tick(m, v) {
      const z = v.z; if (v.ph === 0) { if (!live(z)) return true; const [zx, zy] = mid(z); v.s = Math.sign(m.x - zx) || -m.face; m.ai = turn(m.ai, aimAt(-v.s, 0), 2); if (fly(m, zx + v.s * 80, zy - 2, 5.5) < 5 || v.t > 55) { v.ph = 1; v.t0 = v.t; } return false; }
      if (v.ph === 1) { m.ai = turn(m.ai, aimAt(-v.s, 0), 3); m.x += v.s * 0.6; if (v.t - v.t0 === 2) { const [tx, ty] = tipOf(m); mote(tx, ty, m.F.aff || 'radiance', { sh: 'flake', vx: 0, vy: 0, life: 8 }); } if (v.t - v.t0 >= 7) { v.ph = 2; v.t0 = v.t; sfx('dash'); } return false; }
      m.x -= v.s * 10; m.fast = 1; sweep(m, bladeBox(m, 2), v.hits, { cls: 'slash' }); if (v.t % 2 === 0) burst(m.F.aff || 'gust', m.x + v.s * m.len * 0.5, m.y, 1, 2);
      return v.t - v.t0 > 18 || wallAt(m.x - v.s * (m.len / 2 + 6), m.y, 4, 4);
    } },
  flurry: {
    start: (m, z) => ({ z, ph: 0, n: 0, hits: new Set() }),
    tick(m, v) {
      const z = v.z; if (!live(z)) return v.ph > 0 || true; const [zx, zy] = mid(z);
      if (v.ph === 0) { m.ai = turn(m.ai, aimAt(zx - m.x, zy - m.y), 2); if (fly(m, zx, zy, 5) < 40 || v.t > 50) { v.ph = 1; v.t0 = v.t; } return false; }
      const k = (v.t - v.t0) % 7; if (k === 0) { if (v.n >= 5) return true; v.n++; v.hits.clear(); const a = rnd(-Math.PI, 0) + (Math.random() < 0.3 ? Math.PI : 0); v.from = [zx + Math.cos(a) * (m.len * 0.5 + 18), zy + Math.sin(a) * (m.len * 0.5 + 12)]; m.x = v.from[0]; m.y = v.from[1]; m.ai = aimAt(zx - m.x, zy - m.y); burst(m.F.aff || 'radiance', m.x, m.y, 2, 4); }
      else if (k < 4) { const u = ANG[m.ai].u; m.x += u[0] * 6; m.y += u[1] * 6; m.fast = 1; sweep(m, bladeBox(m, 3), v.hits, { cls: 'stab', k: 0.55 }); if (k === 1) sfx('tick'); }
      return false;
    } },
  boomerang: {
    start: (m, z) => { const [zx, zy] = mid(z), dx = zx - m.x, dy = zy - m.y, d = Math.hypot(dx, dy) || 1; return { z, s: [m.x, m.y], d: [(dx / d) * (d + 40), (dy / d) * (d + 40)], hits: new Set() }; },
    tick(m, v) {
      const k = v.t / 46, p = G.player, home = [p.x - p.face * 20, p.y - 64], o = [v.s[0] + (home[0] - v.s[0]) * k, v.s[1] + (home[1] - v.s[1]) * k], n = [-v.d[1], v.d[0]], nl = Math.hypot(...n) || 1;
      m.x = o[0] + v.d[0] * Math.sin(Math.PI * k) + (n[0] / nl) * Math.sin(2 * Math.PI * k) * 18; m.y = o[1] + v.d[1] * Math.sin(Math.PI * k) + (n[1] / nl) * Math.sin(2 * Math.PI * k) * 18;
      m.ai = (m.ai + 4) % 40; m.fast = 1; if (Math.abs(k - 0.5) < 0.02) v.hits.clear(); sweep(m, [m.x - m.len / 2, m.y - m.len / 2, m.len, m.len], v.hits, { cls: 'slash' });
      if (v.t % 3 === 0) { sfx('tick'); if (m.F.aff) burst(m.F.aff, m.x, m.y, 1, m.len / 3); }
      return k >= 1;
    } },
  orbit: {
    start: () => ({ a: 0, cd: new Map() }),
    tick(m, v) {
      const p = G.player; v.a += 0.13; const tx = p.x + Math.cos(v.a) * 38, ty = p.y - 32 + Math.sin(v.a) * 18; if (v.t < 10) fly(m, tx, ty, 6, 0.4); else { m.x = tx; m.y = ty; }
      m.ai = aimAt(-Math.sin(v.a) * 38, Math.cos(v.a) * 18); m.fast = 1;
      for (const z of foes()) { if ((v.cd.get(z) || 0) > G.tick || !overlap(bladeBox(m), foeBox(z))) continue; v.cd.set(z, G.tick + 22); strike(m, z, { cls: 'slash', k: 0.6, push: 2.4 }); }
      return v.t > (m.lv >= 20 ? 150 : 100);
    } },
};
// skyfall and hammerfall: up over it point (or head) down, a hang, the drop, the floor
function fall(m, v) {
  const z = v.z;
  const pose = v.head ? (m.face < 0 ? FLAT_L : FLAT_R) : DOWN, half = v.head ? 6 : m.len / 2;   // hammerfall falls flat, the whole blade a hammer
  if (v.ph === 0) { if (!live(z)) return true; const [zx] = mid(z), b = foeBox(z); m.ai = turn(m.ai, pose, 2); if (fly(m, zx, Math.max(G.cam.y + half + 10, b[1] - half - 40), 6) < 4 || v.t > 60) { v.ph = 1; v.t0 = v.t; } return false; }
  if (v.ph === 1) { m.ai = pose; m.x += (v.t & 2 ? 0.5 : -0.5); if (live(z)) m.x += clamp(mid(z)[0] - m.x, -1.5, 1.5); if (v.t - v.t0 === 2) { mote(m.x, m.y + half, m.F.aff || 'radiance', { sh: 'flake', vx: 0, vy: 0, life: 9 }); sfx('tick'); }
    if (v.t - v.t0 >= 10) { v.ph = 2; v.t0 = v.t; v.vy = 2; } return false; }
  if (v.ph === 2) {
    v.vy = Math.min(12, v.vy + 1.3); m.y += v.vy; m.fast = 1; sweep(m, bladeBox(m), v.hits, { cls: v.head ? 'heavy' : 'stab', heavy: v.head });
    const tipY = m.y + half, fy = floorAt(m.x, tipY - 14, tipY + 14, true);
    if ((fy !== null && tipY >= fy - 2) || tipY > G.rh || v.t - v.t0 > 40) {
      const gy = fy ?? tipY; m.y = gy - half + (v.head ? 1 : 6); v.ph = 3; v.t0 = v.t; G.shake = Math.max(G.shake, v.head ? 5 : 3); sfx(v.head ? 'land' : 'thud');
      sweep(m, [m.x - 22, gy - 34, 44, 36], v.hits, { cls: 'heavy', heavy: true, k: 1.2 }); spawnFx('dust', m.x, gy, { front: true }); burst(m.F.aff || 'quake', m.x, gy - 4, 10, 10);
      if (v.head) { G.shake = Math.max(G.shake, 7); for (const d of [-1, 1]) FX().push({ kind: 'wave', x: m.x + d * (m.len / 2), y: gy, vx: d * 4.4, aff: m.F.aff || 'quake', t: 0, life: 24, big: true, hits: new Set(), m }); }
      else if (m.F.aff && ['burn', 'frost', 'poison', 'acid', 'radiance', 'shock'].includes(m.F.aff) && m.lv >= 10) hazard(m.x, gy, m.F.aff, Math.max(1, Math.round(famPow(m.F.pow, m.lv) * 0.3)), { life: 120, w: 54 });
    }
    return false;
  }
  if (v.t - v.t0 < 12) return false; m.y -= 2.2; return v.t - v.t0 > 22;
}

// the moves of the creatures
const BEAST = {
  dive: {
    start: (m, z) => ({ z }),
    tick(m, v) { const z = v.z; if (!live(z) || v.t > 70) return true; const [zx, zy] = mid(z), dx = zx - m.x, dy = zy - m.y, d = Math.hypot(dx, dy) || 1; m.x += (dx / d) * 4.4; m.y += (dy / d) * 4.4; m.face = Math.sign(dx) || m.face; m.fast = 1; if (d < 10) { strike(m, z); return true; } return false; } },
  swoop: {
    start: (m, z) => ({ z, ph: 0, hits: new Set() }),
    tick(m, v) {
      const z = v.z; if (v.ph === 0) { if (!live(z)) return true; const [zx, zy] = mid(z); v.s = Math.sign(m.x - zx) || -m.face; if (fly(m, zx + v.s * 70, zy - 26, 5) < 5 || v.t > 55) { v.ph = 1; v.t0 = v.t; v.y0 = zy; } return false; }
      m.fast = 1;
      if (v.ph === 1) { const k = (v.t - v.t0) / 20; m.x -= v.s * 7; m.y = v.y0 - 26 + Math.sin(Math.PI * k) * 26; m.face = -v.s; sweep(m, [m.x - 9, m.y - 9, 18, 18], v.hits, { cls: 'slash' });
        if (k >= 1 || wallAt(m.x - v.s * 8, m.y, 4, 4)) { v.ph = 2; v.t0 = v.t; v.c = [m.x, m.y - 24]; } return false; }
      if (v.ph === 2) { const k = (v.t - v.t0) / 16, a = Math.PI / 2 + k * Math.PI * 2 * -v.s; m.x = v.c[0] + Math.cos(a) * 24 * -v.s; m.y = v.c[1] + Math.sin(a) * 24; m.face = Math.cos(a + Math.PI / 2) * -v.s > 0 ? 1 : -1;   // the loop over
        if (k >= 1) { v.ph = 3; v.t0 = v.t; v.hits.clear(); } return false; }
      const k = (v.t - v.t0) / 20; m.x += v.s * 7; m.y = v.y0 - 26 + Math.sin(Math.PI * k) * 26; m.face = v.s; sweep(m, [m.x - 9, m.y - 9, 18, 18], v.hits, { cls: 'slash' }); if (v.t % 2 === 0) burst(m.F.aff || 'gust', m.x - v.s * 8, m.y, 1, 2);   // and the rake back
      return k >= 1 || wallAt(m.x + v.s * 8, m.y, 4, 4);
    } },
  peck: {
    start: (m, z) => ({ z, ph: 0, n: 0 }),
    tick(m, v) {
      const z = v.z; if (!live(z)) return true; const [zx, zy] = mid(z); m.face = Math.sign(zx - m.x) || m.face;
      if (v.ph === 0) { if (fly(m, zx - m.face * 14, zy - 8, 5) < 4 || v.t > 50) { v.ph = 1; v.t0 = v.t; } return false; }
      const k = (v.t - v.t0) % 6; if (k === 0) { if (v.n >= (m.lv >= 14 ? 6 : 4)) return true; v.n++; } m.x = zx - m.face * (14 - (k < 3 ? k * 3 : (6 - k) * 3)); m.y = zy - 8 + rnd(-2, 2); m.fast = 1;
      if (k === 2) strike(m, z, { k: 0.5 }); return false;
    } },
  cry: {
    start: () => ({}),
    tick(m, v) {
      if (v.t === 4) { const r = 120, list = foes().filter((z) => Math.hypot(mid(z)[0] - m.x, mid(z)[1] - m.y) < r); FX().push({ kind: 'ring', x: m.x, y: m.y, r, aff: m.F.aff || (m.id === 'bell' ? 'radiance' : 'gust'), t: 0, life: 18 }); sfx(m.id === 'bell' ? 'level' : 'tick');
        for (const z of list) { if (!z.boss && !((z.deaf || 0) > G.tick)) { z.stun = Math.max(z.stun || 0, 28 + Math.floor(m.lv / 5)); z.deaf = G.tick + 240; gain(m, 1); } if (m.id !== 'bell' || m.lv >= 15) strike(m, z, { k: 0.4, aff: m.id === 'bell' ? 'radiance' : null }); } if (!list.length) return true; }
      return v.t > 14;
    } },
  host: {
    start: () => ({}),
    tick(m, v) {
      if (v.t === 4) { const n = m.lv >= 20 ? 4 : 3, list = nearFoes(m.x, m.y, 200, n); if (!list.length) return true;
        for (let k = 0; k < n; k++) FX().push({ kind: 'imp', id: m.id, x: m.x + rnd(-10, 10), y: m.y + rnd(-8, 8), z: list[k % list.length], aff: m.F.aff || 'curse', t: -k * 4, life: 60, face: m.face, m }); sfx('cast'); }
      return v.t > 12;
    } },
  bolt: { start: (m, z) => ({ z }), tick(m, v) { if (v.t === 3 && live(v.z)) loose(m, v.z, 0); return v.t > 6; } },
  spread: { start: (m, z) => ({ z }), tick(m, v) { if (v.t === 3 && live(v.z)) for (const a of [-0.26, 0, 0.26]) loose(m, v.z, a); return v.t > 8; } },
  beam: {
    start: (m, z) => ({ z, hits: new Set() }),
    tick(m, v) {
      if (v.t === 8) { if (!live(v.z)) return true; const [zx, zy] = mid(v.z), dx = zx - m.x, dy = zy - m.y, d = Math.hypot(dx, dy) || 1, ux = dx / d, uy = dy / d, L = 240; let end = L; for (let s = 8; s < L; s += 4) if (solid(m.x + ux * s, m.y + uy * s)) { end = s; break; }
        FX().push({ kind: 'beam', x: m.x, y: m.y, x1: m.x + ux * end, y1: m.y + uy * end, aff: m.F.aff || 'radiance', t: 0, life: 12 });
        for (let s = 6; s < end; s += 6) sweep(m, [m.x + ux * s - 5, m.y + uy * s - 5, 10, 10], v.hits, { k: 1.1 }); sfx('cast'); G.shake = Math.max(G.shake, 2); }
      if (v.t < 8 && v.t % 2 === 0) burst(m.F.aff || 'radiance', m.x + rnd(-6, 6), m.y + rnd(-6, 6), 1, 0);
      return v.t > 14;
    } },
  pool: { start: (m, z) => ({ z }), tick(m, v) { if (v.t === 6 && live(v.z)) { const b = foeBox(v.z), aff = m.F.aff || 'poison'; hazard(b[0] + b[2] / 2, b[1] + b[3], aff, Math.max(1, Math.round(famPow(m.F.pow || 5, m.lv) * 0.35)), { life: 150, w: 56 }); burst(aff, b[0] + b[2] / 2, b[1] + b[3] - 6, 8, 14); sfx('squelch'); } return v.t > 10; } },
  bite: {
    start: (m, z) => ({ z }),
    tick(m, v) { const z = v.z; if (!live(z) || v.t > 60) return true; const [zx] = mid(z); m.face = Math.sign(zx - m.x) || m.face; m.vx = clamp((zx - m.face * 10 - m.x) * 0.25, -3, 3); m.moving = true; if (Math.abs(zx - m.x) < 20 && Math.abs(z.y - m.y) < 30) { strike(m, z); return true; } return false; } },
  pounce: {
    start: (m, z) => ({ z, ph: 0, hits: new Set() }),
    tick(m, v) {
      const z = v.z; if (v.ph === 0) { if (!live(z)) return true; const [zx] = mid(z); m.face = Math.sign(zx - m.x) || m.face; m.vy = -4.6; m.vx = clamp((zx - m.x) / 18, -4.2, 4.2); m.air = true; v.ph = 1; sfx('jump'); return false; }
      m.fast = 1; sweep(m, [m.x - 10, m.y - 22, 20, 22], v.hits, { k: 1.3 }); return !m.air && v.t > 4;
    } },
  spit: { start: (m, z) => ({ z }), tick(m, v) { if (v.t === 5 && live(v.z)) { if (m.id === 'skeleton') toss(m, v.z); else loose(m, v.z, 0, -10); } return v.t > 9; } },
  web: { start: (m, z) => ({ z }), tick(m, v) { if (v.t === 5 && live(v.z)) { const b = foeBox(v.z); hazard(b[0] + b[2] / 2, b[1] + b[3], 'poison', Math.max(1, Math.round(famPow(m.F.pow || 4, m.lv) * 0.25)), { life: 160, w: 50, kind: 'pool' }); for (const z of foes()) if (Math.abs(mid(z)[0] - b[0] - b[2] / 2) < 30) z.slow = Math.max(z.slow || 0, z.boss ? 24 : 120); FX().push({ kind: 'web', x: b[0] + b[2] / 2, y: b[1] + b[3], t: 0, life: 160 }); sfx('squelch'); } return v.t > 9; } },
  grasp: {
    start: (m, z) => ({ z }),
    tick(m, v) { const z = v.z; if (!live(z) || v.t > 70) return true; const [zx] = mid(z); if (v.t < 20 && Math.abs(zx - m.x) > 6) { m.vx = clamp((zx - m.x) * 0.3, -3.4, 3.4); m.moving = true; return false; } m.x = zx; m.vx = 0; if (!z.boss) { z.stun = Math.max(z.stun || 0, 6); z.vx = 0; } if (v.t % 20 === 0) strike(m, z, { k: 0.6 }); return false; } },
  hammerfall: { start: (m, z) => ({ z, ph: 0, hits: new Set(), head: true }), tick: (m, v) => drop(m, v) },
  mend: { start: () => ({}), tick(m, v) { if (v.t === 2) { const n = Math.round((m.F.mend || 3) * (1 + m.lv * 0.06)); heal(n); puffAt(G.player.x, G.player.y - 40, 'radiance'); gain(m, 4); } return v.t > 6; } },
  bless: { start: () => ({}), tick(m, v) { if (v.t === 2) { const s = G.save, n = 1 + Math.floor(m.lv / 6); if (s.mp < s.mpMax) { s.mp = Math.min(s.mpMax, s.mp + n); number(G.player.x, G.player.y - 66, '+' + n, RAMP('void')[4]); } FX().push({ kind: 'ring', x: G.player.x, y: G.player.y - 30, r: 26, aff: 'void', t: 0, life: 14 }); gain(m, 4); } return v.t > 6; } },
  // (a ward turns the next ordinary blow whole, and breaks: src/player.js hurtPlayer)
  ward: { start: () => ({}), tick(m, v) { if (v.t === 2) { if (!G.buffs.ward) G.buffs.ward = { t: 360 + m.lv * 6, pow: 2 + Math.floor(m.lv / 5), thorns: 0, el: 'holy', id: 'fam', turn: 1 }; FX().push({ kind: 'ring', x: G.player.x, y: G.player.y - 30, r: 30, aff: 'radiance', t: 0, life: 16 }); sfx('level'); gain(m, 4); } return v.t > 6; } },
};
// a creature's hammerfall (the gargoyle): up, a hang, the drop, and the floor broken both ways
function drop(m, v) {
  const z = v.z; if (v.ph === 0) { if (!live(z)) return true; const [zx] = mid(z), b = foeBox(z); if (fly(m, zx, b[1] - 50, 5) < 4 || v.t > 60) { v.ph = 1; v.t0 = v.t; } return false; }
  if (v.ph === 1) { m.x += (v.t & 2 ? 0.5 : -0.5); if (v.t - v.t0 > 9) { v.ph = 2; v.vy = 2; } return false; }
  if (v.ph === 2) { v.vy = Math.min(11, v.vy + 1.2); m.y += v.vy; m.fast = 1; sweep(m, [m.x - 10, m.y - 10, 20, 20], v.hits, { heavy: true }); const fy = floorAt(m.x, m.y - 12, m.y + 14, true);
    if ((fy !== null && m.y >= fy - 8) || m.y > G.rh) { const gy = fy ?? m.y; m.y = gy - 8; v.ph = 3; v.t0 = v.t; G.shake = Math.max(G.shake, 4); sfx('land'); spawnFx('dust', m.x, gy, { front: true }); burst(m.F.aff || 'stone', m.x, gy - 4, 10, 10);
      for (const d of [-1, 1]) FX().push({ kind: 'wave', x: m.x + d * 8, y: gy, vx: d * 4, aff: m.F.aff || 'stone', t: 0, life: 18, hits: new Set(), m }); } return false; }
  return v.t - v.t0 > 14;
}
// a bone, lobbed end over end (the sworn skeleton): it falls on the foe and clatters
function toss(m, z) {
  const [zx, zy] = mid(z), dx = zx - m.x, t = clamp(Math.abs(dx) / 3.2, 14, 40), vx = dx / t, vy = (zy - (m.y - 14)) / t - 0.16 * t * 0.5;
  m.face = Math.sign(dx) || m.face; FX().push({ kind: 'bone', x: m.x + m.face * 4, y: m.y - 14, vx, vy, t: 0, life: 70, hits: new Set(), m, aff: m.F.aff || null }); sfx('swing');
}
// a bolt from a shooter (or a spit from a creature on the ground), its affliction carried
function loose(m, z, spin = 0, dy = 0) {
  const [zx, zy] = mid(z), y0 = m.y + dy, dx = zx - m.x, dyy = zy - y0, d = Math.hypot(dx, dyy) || 1, ca = Math.cos(spin), sa = Math.sin(spin), vx = ((dx * ca - dyy * sa) / d) * 3.8, vy = ((dx * sa + dyy * ca) / d) * 3.8, F = m.F, aff = F.aff || null;
  const el = aff ? AFFLICT[aff].el : F.el || 'holy'; let art; try { art = fxArt('orb', el); } catch (e) { art = fxArt('orb', 'holy'); }
  m.face = Math.sign(dx) || m.face; shoot({ x: m.x + m.face * 6, y: y0, vx, vy, dmg: famPow(F.pow || 5, m.lv) + Math.floor(stat('int') * 0.3), el, aff, once: true, art, life: 90, r: 4, soft: true, fam: m });
  sfx('tick');
}

// ---------------------------------------------------------------- every tick
export function updateFam() {
  const p = G.player, s = G.save; if (!s.eq.fam) { G.fam = null; return; } if (!G.fam || G.fam.id !== s.eq.fam) summon(); const m = G.fam; if (!m) return;
  m.t++; m.fast = 0; if (m.cd > 0) m.cd--; if (m.learn && ++m.learn.t === 1) number(m.x, m.y - 26, m.learn.text, GOLD, true);
  updateFx();
  if (p.dead) return;
  const lv = m.lv, kit = movesAt(m.kit, lv), rest = famRest(m.F.cd || 400, lv);
  if (m.mv) { const v = m.mv; v.t++; const done = (m.blade ? BLADE : BEAST)[v.name].tick(m, v); if (done) { m.mv = null; m.cd = rest; } }
  else if (m.cd <= 0 && kit.length) {
    const aid = m.F.kind === 'aid', z0 = nearestFoe(m.x, m.y + (m.ground ? -12 : 20), m.ground ? 120 : 170), z = z0 && Math.abs(z0.y - p.y) < 120 ? z0 : null;   // never a foe on a ledge far over or under him
    if (aid || z) {
      let pick = kit.filter((k) => k !== m.last); if (!pick.length) pick = kit;
      let w = pick.map((k) => want(m, k, z)), sum = w.reduce((a, b) => a + b, 0);
      if (!sum) { pick = kit; w = pick.map((k) => want(m, k, z)); sum = w.reduce((a, b) => a + b, 0); }   // nothing but the move it just made is of use: it makes that one again, never stands idle
      if (sum > 0) { let r = Math.random() * sum, i = 0; while (i < w.length - 1 && (r -= w[i]) > 0) i++; const name = pick[i], table = m.blade ? BLADE : BEAST; if (table[name]) { m.mv = { name, t: 0, ...table[name].start(m, z) }; m.last = name; } else m.cd = 20; }
      else m.cd = 30;
    }
  }
  if (m.ground) groundStep(m); else if (!m.mv) hover(m);
  if (Math.abs(p.x - m.x) > 260 || Math.abs(p.y - m.y) > 180) { m.mv = null; m.x = p.x - p.face * 18; m.y = m.ground ? p.y : p.y - 60; puffAt(m.x, m.y - 8, m.F.aff); }
  if (m.blade) { m.trail.push([m.x, m.y, m.ai]); if (m.trail.length > 6) m.trail.shift(); }
  else if (m.fast) { m.trail.push([m.x, m.y, m.face]); if (m.trail.length > 4) m.trail.shift(); } else m.trail.length = 0;
}
// how much a move is wanted now: by the crowd, the line they stand in, whether its mark is on the floor, and his need
function want(m, k, z) {
  const p = G.player, s = G.save, near = foes().filter((q) => Math.abs(mid(q)[0] - p.x) < 80 && Math.abs(mid(q)[1] - p.y + 30) < 60).length;
  const grounded = z && floorAt(mid(z)[0], z.y - 4, z.y + 8) !== null, line = z ? foes().filter((q) => Math.abs(mid(q)[1] - mid(z)[1]) < 24 && Math.abs(mid(q)[0] - mid(z)[0]) < 160).length : 0;
  switch (k) {
    case 'orbit': return near >= 2 ? 3 : near ? 1 : 0;
    case 'rend': return line >= 2 ? 3 : 1;
    case 'whirl': case 'fan': case 'spread': case 'host': return z ? (line >= 2 || near >= 2 ? 2 : 1) : 0;
    case 'skyfall': case 'hammerfall': return z ? (grounded ? 2 : 0) : 0;
    case 'mend': return s.hp >= s.hpMax ? 0 : s.hp < s.hpMax * 0.5 ? 4 : 1;
    case 'bless': return s.mp >= s.mpMax * 0.8 ? 0 : s.mp < s.mpMax * 0.4 ? 3 : 1;
    case 'ward': return G.buffs && G.buffs.ward ? 0 : s.hp < s.hpMax * 0.5 && m.kit.includes('mend') ? 0.5 : nearestFoe(p.x, p.y - 30, 160) ? 2 : 0.3;   // (mending comes first when he is under half)
    case 'cry': return nearestFoe(m.x, m.y, 120) ? (near >= 2 ? 2 : 1) : 0;
    case 'web': case 'pool': return z ? (grounded ? 1.5 : 0.3) : 0;
    default: return z ? 1 : 0;
  }
}
// at rest: over his shoulder, bobbing; a blade stands point up and leans the way he faces
function hover(m) {
  const p = G.player, hx = p.x - p.face * 22, hy = (m.blade ? p.y - 46 - m.len / 2 : p.y - 66) + Math.sin(m.t * 0.07) * 3, dx = hx - m.x, dy = hy - m.y;
  m.x += clamp(dx * 0.12, -4.5, 4.5); m.y += clamp(dy * 0.12, -4.5, 4.5); if (Math.abs(dx) > 6) m.face = Math.sign(dx); else m.face = p.face;
  if (m.blade && m.t % 2 === 0) m.ai = turn(m.ai, snap(90 - p.face * 18 + Math.sin(m.t * 0.05) * 4), 1);
}
// on the ground: at his heel, falling, leaping
function groundStep(m) {
  const p = G.player;
  if (!m.mv) { const tx = p.x - p.face * 20, dx = tx - m.x; m.vx = Math.abs(dx) > 3 ? clamp(dx * 0.2, -2.5, 2.5) : 0; m.moving = Math.abs(m.vx) > 0.3; }
  if (Math.abs(m.vx) > 0.2) m.face = Math.sign(m.vx);
  if (!wallAt(m.x + m.vx, m.y - 4, 4, 10)) m.x += m.vx; if (m.mv && m.mv.name === 'bite') m.vx *= 0.6;
  if (m.air) { m.vy = Math.min(6, m.vy + 0.32); m.y += m.vy; const f = floorAt(m.x, m.y - 14, m.y + 4, true); if (m.vy > 0 && f !== null && m.y >= f - 1) { m.y = f; m.vy = 0; m.air = false; m.vx = 0; } if (m.y > G.rh + 40) { m.air = false; m.y = p.y; m.x = p.x; } return; }
  const f = floorAt(m.x, m.y - 14, m.y + 8, true); if (f !== null) { m.y = f; m.vy = 0; } else { m.vy = Math.min(6, m.vy + 0.3); m.y += m.vy; if (m.y > G.rh + 40) { m.x = p.x - p.face * 20; m.y = p.y; } }
}
// the things a familiar's moves leave: ghost blades and ghost creatures, the floor's shock, rings of sound, beams, smears, webs
function updateFx() {
  const L = FX();
  for (const o of L) {
    o.t++; if (o.t < 0) continue;
    if (o.kind === 'ghost') { o.x += o.vx; o.y += o.vy; if (solid(o.x, o.y)) { o.t = o.life; burst(o.aff, o.x, o.y, 4, 3); continue; } const h = 10; if (o.m && sweep(o.m, [o.x - h, o.y - h, h * 2, h * 2], o.hits, { k: 0.6, cls: 'stab' })) { o.t = Math.max(o.t, o.life - 6); } if (o.t % 3 === 0) burst(o.aff, o.x, o.y, 1, 2); }
    else if (o.kind === 'imp') { const z = o.z; if (!live(z)) { o.t = o.life; continue; } const [zx, zy] = mid(z), dx = zx - o.x, dy = zy - o.y, d = Math.hypot(dx, dy) || 1; o.x += (dx / d) * 4.6; o.y += (dy / d) * 4.6; o.face = Math.sign(dx) || o.face; if (d < 10) { if (o.m) strike(o.m, z, { k: 0.5, aff: o.m.F.aff || null }); burst(o.aff, o.x, o.y, 5, 4); o.t = o.life; } }
    else if (o.kind === 'bone') { o.vy += 0.16; o.x += o.vx; o.y += o.vy; if (solid(o.x, o.y) || o.y > G.rh) { o.t = o.life; spawnFx('spark', o.x, o.y); sfx('tick'); continue; } if (o.m && sweep(o.m, [o.x - 6, o.y - 6, 12, 12], o.hits, { k: 0.8, cls: 'heavy' })) { o.t = o.life; sfx('thud'); } }
    else if (o.kind === 'wave') { const nx = o.x + o.vx, fy = floorAt(nx, o.y - 16, o.y + 16); if (fy === null || wallAt(nx, fy, 4, 14)) { o.t = o.life; continue; } o.x = nx; o.y = fy; if (o.m) sweep(o.m, [o.x - 8, o.y - 20, 16, 20], o.hits, { k: 0.5, heavy: true }); if (o.t % 2 === 0) burst(o.aff, o.x, o.y - 2, 1, 2); }
  }
  G.famfx = L.filter((o) => o.t < o.life);
}

// ---------------------------------------------------------------- drawing
const rgb = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
const TINT = new Map();
// a frame of any atlas as a ghost in two tones of a ramp (cached)
function ghostOf(atlas, name, flip, aff) {
  const key = atlas + '|' + name + '|' + aff + (flip ? 'f' : ''); let g = TINT.get(key); if (g) return g;
  const a = ART.atlases[atlas], f = a && a.frames[name]; if (!f || !a.img) return null;
  const c0 = canvasOf(f.w, f.h), x0 = c0.getContext('2d'); x0.drawImage(a.img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h); const d = x0.getImageData(0, 0, f.w, f.h).data, R = RAMP(aff).map(rgb);
  const c = canvasOf(f.w, f.h), x2 = c.getContext('2d'), out = x2.createImageData(f.w, f.h), q = out.data;
  let lo = 255, hi = 0; for (let i = 0; i < d.length; i += 4) if (d[i + 3]) { const l = d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11; lo = Math.min(lo, l); hi = Math.max(hi, l); }   // ranked by the sprite's own tones, so a dark blade's ghost keeps its shape
  for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) { const i = (y * f.w + x) * 4; if (!d[i + 3]) continue; const l = (d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11 - lo) / Math.max(1, hi - lo), col = R[l > 0.6 ? 3 : l > 0.25 ? 2 : 1], o = (y * f.w + (flip ? f.w - 1 - x : x)) * 4; q[o] = col[0]; q[o + 1] = col[1]; q[o + 2] = col[2]; q[o + 3] = 255; }
  x2.putImageData(out, 0, 0); g = { c, ox: flip ? f.w - f.ox : f.ox, oy: f.oy }; if (TINT.size > 500) TINT.delete(TINT.keys().next().value); TINT.set(key, g); return g;
}
// the moon's rim on a frame: its pixels that face up and to the light (the left; the right when it is flipped), in the pale of
// the moon. Drawn over the familiar and its glow, so the darkest blade and the smallest beast are cut out of the wall behind.
// (only where a part is thick enough to keep its own colour under the rim: a haft or a hair-thin blade is left as it is)
function rimOf(atlas, name, flip) {
  const key = 'rim|' + atlas + '|' + name + (flip ? 'f' : ''); let g = TINT.get(key); if (g) return g;
  const a = ART.atlases[atlas], f = a && a.frames[name]; if (!f || !a.img) return null;
  const c0 = canvasOf(f.w, f.h), x0 = c0.getContext('2d'); x0.drawImage(a.img, f.x, f.y, f.w, f.h, 0, 0, f.w, f.h); const d = x0.getImageData(0, 0, f.w, f.h).data, M = rgb(RAMP('gust')[4]), M2 = rgb(RAMP('gust')[3]);
  const on = (x, y) => x >= 0 && y >= 0 && x < f.w && y < f.h && d[(y * f.w + x) * 4 + 3] > 0, c = canvasOf(f.w, f.h), x2 = c.getContext('2d'), out = x2.createImageData(f.w, f.h), q = out.data;
  for (let y = 0; y < f.h; y++) for (let x = 0; x < f.w; x++) { if (!on(x, y)) continue; const dxn = flip ? -1 : 1, run = (ax, ay) => { let n = 1; for (let k = 1; k < 4 && on(x + ax * k, y + ay * k); k++) n++; for (let k = 1; k < 4 && on(x - ax * k, y - ay * k); k++) n++; return n; }, thick = Math.min(run(1, 0), run(0, 1)) >= 4, up = thick && !on(x, y - 1), side = thick && !on(x - dxn, y); if (!up && !side) continue; const col = up && side ? M : up ? M : M2, o = (y * f.w + (flip ? f.w - 1 - x : x)) * 4; q[o] = col[0]; q[o + 1] = col[1]; q[o + 2] = col[2]; q[o + 3] = 255; }
  x2.putImageData(out, 0, 0); g = { c, ox: flip ? f.w - f.ox : f.ox, oy: f.oy }; if (TINT.size > 500) TINT.delete(TINT.keys().next().value); TINT.set(key, g); return g;
}
const put = (ctx, g, x, y) => { if (g) ctx.drawImage(g.c, Math.round(x) - g.ox, Math.round(y) - g.oy); };
const px = (ctx, c, x, y, w = 1, h = 1) => { ctx.fillStyle = c; ctx.fillRect(Math.round(x), Math.round(y), w, h); };
function line(ctx, c, x0, y0, x1, y1, w = 1) { const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)))); for (let k = 0; k <= n; k++) px(ctx, c, x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n, w, w); }

export function drawFam(ctx, cx, cy) {
  const m = G.fam;
  drawFx(ctx, cx, cy, true);
  // the ward a familiar laid on him stands as a ring turning at his feet while it lasts (it flickers as it runs out)
  { const w = G.buffs && G.buffs.ward, p = G.player; if (w && w.id === 'fam' && p && !p.dead && !(w.t < 90 && (w.t & 4))) { const R = RAMP('radiance'); band(ctx, R, p.x - cx, p.y - cy - 2, 15, 3, G.tick / 3, true); for (const k of [1, 2]) { const an = (G.tick / 3) * 0.2 + k * 2.094, bx = Math.round(p.x - cx + Math.cos(an) * 15), by = Math.round(p.y - cy - 2 + Math.sin(an) * 3); ctx.fillStyle = R[4]; ctx.fillRect(bx - 1, by - 1, 3, 3); } } }   // one clean ring, three beads going round it
  if (m) {
    if (m.blade) {
      if (need('famarms')) {
        const aff = m.F.aff || null, name = `a_${m.id}_${m.ai}`;
        if (m.trail.length > 2 && Math.hypot(m.x - m.trail[0][0], m.y - m.trail[0][1]) > 10) for (let k = 0; k < m.trail.length - 1; k += 2) { const [tx, ty, ta] = m.trail[k]; if ((G.tick + k) & 1) put(ctx, ghostOf('famarms', `a_${m.id}_${ta}`, false, aff || 'gust'), tx - cx, ty - cy); }
        if (aff) drawGlow(ctx, 'famarms', name, m.x - cx, m.y - cy, false, aff);
        draw(ctx, 'famarms', name, m.x - cx, m.y - cy, false); put(ctx, rimOf('famarms', name, false), m.x - cx, m.y - cy);   // the moon's rim over all, or the stone swallows a dark blade
      }
    } else if (ART.atlases.fam) {
      const meta = ART.atlases.fam.fams[m.id], still = m.ground && !m.moving && !m.air, i = still ? 0 : Math.floor(m.t / (m.fast ? Math.max(2, meta.dur >> 1) : meta.dur)) % meta.n, name = `${m.id}_${i}`;
      for (let k = 0; k < m.trail.length - 1; k++) { const [tx, ty, tf] = m.trail[k]; if ((G.tick + k) & 1) put(ctx, ghostOf('fam', name, tf < 0, m.F.aff || 'gust'), tx - cx, ty - cy); }
      if (m.F.aff && m.mv) drawGlow(ctx, 'fam', name, m.x - cx, m.y - cy, m.face < 0, m.F.aff);
      draw(ctx, 'fam', name, m.x - cx, m.y - cy, m.face < 0); put(ctx, rimOf('fam', name, m.face < 0), m.x - cx, m.y - cy);
    }
  }
  drawFx(ctx, cx, cy, false);
}
function drawFx(ctx, cx, cy, under) {
  for (const o of G.famfx || []) {
    if (o.t < 0) continue; const R = RAMP(o.aff), x = o.x - cx, y = o.y - cy;
    if (under) { if (o.kind === 'web') { const fade = o.t > o.life - 30 && (o.t & 1); if (fade) continue; for (let k = -3; k <= 3; k++) { line(ctx, '#c8c4d8', x, y - 12, x + k * 7, y); } for (const r of [4, 8, 12]) line(ctx, '#8f8aa6', x - r * 1.6, y - 12 + r, x + r * 1.6, y - 12 + r); } continue; }
    switch (o.kind) {
      case 'ghost': { const g = need('famarms') && ghostOf('famarms', `a_${o.id}_${o.ai}`, false, o.aff); if (o.t < o.life - 6 || (o.t & 1)) put(ctx, g, x, y); break; }
      case 'imp': { if (!ART.atlases.fam) break; const meta = ART.atlases.fam.fams[o.id], g = ghostOf('fam', `${o.id}_${Math.floor(o.t / 3) % meta.n}`, o.face < 0, o.aff); if (o.t < o.life - 8 || (o.t & 1)) put(ctx, g, x, y); break; }
      case 'bone': { const a = Math.floor(o.t / 2) % 8, u = [[1, 0], [2, 1], [1, 1], [1, 2], [0, 1], [-1, 2], [-1, 1], [-2, 1]][a], l = Math.hypot(...u), ux = u[0] / l, uy = u[1] / l;
        line(ctx, '#857c8c', x - ux * 5 + 1, y - uy * 5 + 1, x + ux * 5 + 1, y + uy * 5 + 1, 1); line(ctx, '#efe8d6', x - ux * 5, y - uy * 5, x + ux * 5, y + uy * 5, 2);
        for (const e of [-1, 1]) { px(ctx, '#c2bab4', x + ux * 6 * e - 1, y + uy * 6 * e - 1, 3, 3); px(ctx, '#efe8d6', x + ux * 6 * e - 1, y + uy * 6 * e - 1, 2, 2); } break; }
      case 'wave': if (o.big) { const hgt = 18 - Math.floor(o.t / 3); for (let s = 0; s < 3; s++) { const h2 = Math.max(4, hgt - s * 5), sx = x - Math.sign(o.vx) * s * 6; for (let j = 0; j < h2; j++) { const w = Math.max(1, Math.round((h2 - j) / 4)); px(ctx, j < 2 ? R[1] : j > h2 - 3 ? R[4] : j > h2 - 6 ? R[3] : R[2], sx - w, y - j - 1, w * 2, 1); } } break; }
        for (let s = -1; s <= 1; s++) { const hgt = 9 - Math.abs(s) * 4 + ((o.t + s) % 3); for (let j = 0; j < hgt; j++) { const w = Math.max(1, Math.round((hgt - j) / 3)); px(ctx, j < 2 ? R[1] : j > hgt - 3 ? R[4] : R[2], x + s * 5 - w, y - j - 1, w * 2, 1); } } break;
      case 'ring': { const k = o.t / o.life, r = 6 + k * o.r; if (k > 0.75 && (o.t & 1)) break; band(ctx, o.aff === 'void' || o.aff === 'curse' ? RAMP('gust') : R, x, y, r, r * 0.8, o.t * 2, k < 0.5); break; }   // one solid ring going out (a dark ramp's is drawn in the pale of the moon, so a blessing can be seen)
      case 'beam': { const w = o.t < 4 ? 3 : o.t < 8 ? 2 : 1, x1 = o.x1 - cx, y1 = o.y1 - cy; line(ctx, R[2], x, y - 1, x1, y1 - 1, w + 2); line(ctx, o.t < 6 ? R[4] : R[3], x, y, x1, y1, w); break; }
      case 'smear': { const P = o.pts, thin = Math.max(0, o.t - 3);   // the cut's crescent: broad and bright at its leading end, tapering to a point behind, in the ramp's hard tones; it thins as it goes
        for (const [dw, ci] of [[0, 2], [-2, 3], [-3, 4]]) for (let i = 0; i + 1 < P.length; i++) { const k = (i + 1) / P.length, th = 1 + Math.round(k * 4) + dw - thin; if (th < 1 || (ci === 4 && k < 0.55)) continue; line(ctx, R[ci], P[i][0] - cx - (th >> 1), P[i][1] - cy - (th >> 1), P[i + 1][0] - cx - (th >> 1), P[i + 1][1] - cy - (th >> 1), th); } break; }
    }
  }
}
// for the review sheets (tools/fam_sheets.mjs): play a move now on the nearest foe, whatever its level or rest
export function famForce(name) {
  const m = G.fam; if (!m) return false; const table = m.blade ? BLADE : BEAST; if (!table[name]) return false;
  const z = nearestFoe(m.x, m.y + 20, 400); if (!z && !['cry', 'mend', 'bless', 'ward', 'orbit', 'fan', 'host'].includes(name)) return false;
  m.mv = { name, t: 0, ...table[name].start(m, z) }; m.last = name; return true;
}
