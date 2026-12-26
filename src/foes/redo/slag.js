// The Slag Heap, remade (painted by tools/art/foes/redo/slimes/slag.mjs). As it did, it drags itself along and leaves fire behind it, spits a gob of melt that
// burns where it lands (beside it he gets two short ones, one to either side), and between, it heaves itself up and drops, fire to the left and right of
// it, and is crusted over a while. Frost does that to it at once. New:
//   gush    its chin goes up, the melt stands white behind its teeth; and out it comes along the floor before it. Leap it, or step back
//   guard   it lets its skins close over the cracks: one light blow rings on them
import { own, play, rest, begin, set } from './_own.js';
const GLOB = set('slag', 'glob', 4), BURN = set('slag', 'burn', 4), HOT = ['#3c1a22', '#8f2f1c', '#e0701e', '#ffd36a'], clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
// where melt lies it burns a while: his feet, if they are in it
const burn = (e, F, x, y, life = 110) => { const f = F.floorAt(x, y - 20, y + 40); if (f === null) return; F.shoot(e, { x, y: f - 1, vx: 0, vy: 0, r: 7, life, ghost: true, pierce: true, token: true, frames: BURN, dur: 5, dmg: Math.round(F.st(e).atk * 0.5), think(s) { s.r = s.t < 8 || s.t > life - 10 ? -99 : 7; s.fr0 = 0; } }); };
const spit = (e, F, x, y, tx, ty, T) => { const g = 0.16; F.shoot(e, { x, y, vx: (tx - x) / T, vy: (ty - y) / T - (g * T) / 2, g, r: 5, life: 140, parry: true, token: true, frames: GLOB, dur: 4, dmg: F.st(e).atk, onEnd: (s) => { F.sfx('squelch'); burn(e, F, s.x, s.y); } }); };
export default own('slag', {
  poise: 0.2, ring: 'clang', fell: 'groan', lands: 'slam', wide: 20, guard: { odds: 0.3, r: 62 },
  each(e) { e.liveCycle = true; e.harmless = /^(gather|stuck|gush|dazed)$/.test(e.state); },
  hit(e, dmg, a, F) { if (a.el === 'ice' && e.hp > dmg && e.ground && e.state !== 'dazed') { F.releaseToken(e); play(e, F, 'dazed'); F.sfx('hiss'); return true; } if (e.state === 'dazed') return true; },
  ev(e, F, v, x, y) {
    const p = F.p; if (v === 'glob') { F.sfx('squelch'); spit(e, F, x, y, p.x, p.y - 10, F.clamp(Math.abs(p.x - x) / 2.8, 22, 58)); }
    else if (v === 'globs') { F.sfx('squelch'); for (const d of [30, -44]) spit(e, F, x, y, e.x + e.face * d, e.y - 6, 34); }
    else if (v === 'gush') { F.shake(3); F.debris(x, e.y - 6, 8, HOT); }
  },
  gather(e, F) { if (!F.done(e)) return; F.face(e); const T = 3.2 / 0.125, dx = F.dx(e) + F.clamp((F.p.vx || 0) * T * 0.35, -30, 30); F.jump(e, 3.2, F.clamp(dx / T, -2.6, 2.6)); F.sfx('jump'); play(e, F, 'leap'); },
  leap(e, F) { if (e.vy >= 0) play(e, F, 'drop', 'leap'); if (e.ground && e.anim === 'drop') { F.releaseToken(e); play(e, F, 'stuck'); F.shake(3); F.debris(e.x, e.y - 4, 8, HOT); for (const d of [-30, 30]) burn(e, F, e.x + d, e.y, 100); } },
  stuck(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  spit(e, F) { if (F.done(e)) rest(e, F, F.irnd(80, 120)); },
  belch(e, F) { if (F.done(e)) rest(e, F, F.irnd(80, 120)); },
  gush(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 110)); },
  dazed(e, F) { if (e.tm > 90) rest(e, F, F.irnd(20, 40)); },
  die(e, F) { burn(e, F, e.x, e.y, 110); },
  free(e, F) {
    if (!e.ground) return; const p = F.p, d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && d < 230 && F.seen(e, 0)) {
      if (e.ncd <= 0 && d < 74 && dy < 16 && p.onGround && begin(e, F, 'gush', 'melee', 200, F.irnd(480, 700))) return;
      if (e.dumpT !== 1 && dy < 30 && d > 34 && d < 120 && begin(e, F, 'gather', 'melee', 220)) { e.dumpT = 1; return; }
      if (begin(e, F, d < 46 && dy < 30 ? 'belch' : 'spit', 'ranged')) e.dumpT = 0; return;
    }
    if (d > 44 && F.walk(e, 0.45)) { clip(e, F, 'walk'); if ((e.trod = (e.trod || 0) + 1) % 60 === 0) burn(e, F, e.x - e.face * 18, e.y, 140); } else clip(e, F, 'idle');
  },
}, {}, { flame: undefined });
