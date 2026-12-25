// The Blowfly, remade (painted by tools/art/foes/redo/insects/blowfly.mjs). As it did, it lurches about over him in jerks, rears in the air with its legs out before it, and drops on him. New:
//   retch   it comes right over his head and hangs there, its belly swelling, its mouth coming down on its stalk with something on the end of it; and lets it go. Step aside: what it brought up lies
//           on the floor awhile and burns. It is empty after, and hangs low, wiping its face
//   guard   its legs crossed before its eyes: one light blow glances off them
import { own, play, rest, begin, set, slow, sgn } from './_own.js';
import { pays, open } from '../_beats.js';
const GOB = set('blowfly', 'gob', 3), POOL = set('blowfly', 'pool', 4);
export default own('blowfly', {
  ring: 'tick', fell: 'squelch', lands: 'squelch', wide: 9, guard: { odds: 0.24, r: 50 }, low: (e) => e.state === 'spent',
  init(e) { e.tx = e.x; e.ty = e.y; },
  each(e) { e.liveCycle = true; e.harmless = /^(attack|over|retch|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  attack(e, F) { e.vx *= 0.85; e.vy = e.vy * 0.85 - 0.05; F.move(e); F.face(e); if (F.done(e)) { const ax = F.p.x - e.x, ay = F.p.y - 26 - (e.y - 12), d = Math.hypot(ax, ay) || 1; play(e, F, 'dive'); e.vx = (ax / d) * 3.6; e.vy = (ay / d) * 3.6; e.run = Math.min(38, d / 3.6 + 8); F.sfx('dash'); F.trail(e, 16); } },
  dive(e, F) { const x = e.x, y = e.y; F.move(e); if (e.tm > e.run || (e.tm > 3 && Math.abs(e.x - x) + Math.abs(e.y - y) < 1.4) || F.solid(e.x, e.y + 2)) play(e, F, 'skid'); },
  skid(e, F) { e.vx *= 0.9; e.vy = e.vy * 0.86 - 0.12; F.move(e); if (F.done(e)) rest(e, F, F.irnd(60, 110)); },
  // up over his head; and then it hangs on the spot it has chosen
  over(e, F) { const p = F.p; F.fly(e, p.x, p.y - 104, 0.26, 2.8); if (Math.abs(F.dx(e)) > 6) F.face(e); if (Math.abs(e.x - p.x) < 9 && e.y < p.y - 90) play(e, F, 'retch'); else if (e.tm > 110) rest(e, F, 50); },
  retch(e, F) { if (e.tm < 16) F.fly(e, F.p.x - e.face * 7, F.p.y - 104, 0.12, 1.2); else slow(e, F, 0.7); if (F.done(e)) play(e, F, 'spent'); },
  ev(e, F, v, x, y) {
    if (v !== 'gob') return; const atk = F.st(e).atk;
    F.shoot(e, { x, y, vx: 0, vy: 1, g: 0.2, r: 4, frames: GOB, dur: 4, life: 120, parry: true, token: true, dmg: atk, onEnd: (s) => {
      const f = F.solid(s.x, s.y + s.vy + 2) ? F.floorAt(s.x, s.y - 12, s.y + 14) : null; if (f === null) { F.debris(s.x, s.y, 4, ['#6c7a2c', '#a2ac4a', '#d2d47c']); return; } F.sfx('squelch');
      F.shoot(e, { x: s.x, y: f, r: -99, dmg: 0, ghost: true, pierce: true, token: true, frames: POOL, dur: 26, life: 103, think: (q) => { if (q.t > 8 && q.t % 16 === 0 && Math.abs(F.p.x - q.x) < 16 && Math.abs(F.p.y - f) < 5) F.hurt(Math.ceil(atk * 0.5), q.x); } }); } });
  },
  spent(e, F) { const f = F.floorAt(F.p.x, F.p.y - 4, F.p.y + 60) ?? F.p.y; e.vx *= 0.9; e.vy = F.clamp((f - 12 - e.y) * 0.05, -0.8, 1.8); F.move(e); if (e.tm > 96) rest(e, F, F.irnd(50, 90)); },
  free(e, F) {
    const p = F.p; if (e.tm % 36 === 0) { e.tx = p.x + F.rnd(-70, 70); e.ty = p.y - F.rnd(56, 96); }
    F.fly(e, e.tx, e.ty, 0.22, 2.2); if (Math.abs(e.vx) > 0.3) e.face = sgn(e.vx); const w = Math.abs(e.vx) > 0.9 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w);
    if (e.cd > 0 || !F.seen(e, -10) || Math.abs(F.dx(e)) > 120) return;
    if (e.ncd <= 0 && p.onGround && begin(e, F, 'walk', 'melee', 260, F.irnd(400, 620))) { e.state = 'over'; return; }
    begin(e, F, 'attack');
  },
});
