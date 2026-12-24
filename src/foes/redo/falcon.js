// The Tower Falcon, remade (painted by tools/art/foes/redo/sky/falcon.mjs). As it did, it rides high over him in a ring that draws in, folds over a
// place it has marked and falls on it like a stone, and lies there stunned if it found only the flags; then it comes the other way, level,
// feet first at the height of his breast: duck it, or be over it. New:
//   carry   it comes over with a stone out of the battlements in its feet, and where that will fall is marked and follows him; the mark stands
//           still, and a moment after the stone comes down on it
//   guard   both wings shut before it: one light blow is lost in the feathers
import { own, play, rest, begin, set, slow } from './_own.js';
import { pays, open } from '../_beats.js';
const STONE = set('falcon', 'stone', 4), floorBy = (F, x) => F.floorAt(x, F.p.y - 30, F.p.y + 140) ?? F.p.y, ceil = (F, y) => Math.max(y, F.G.cam.y + 36, 30);
export default own('falcon', {
  ring: 'swing', fell: 'caw', lands: 'thud', wide: 17, guard: { odds: 0.3, r: 60 }, low: (e) => e.state === 'stuck',
  init(e) { e.cd = 20; },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  each(e) { e.liveCycle = true; e.harmless = /^(stuck|rake|level|carry|let)$/.test(e.state); },
  ev(e, F, v, x, y) {
    if (v !== 'stone') return; const f = floorBy(F, x);
    F.shoot(e, { x, y: y + 4, vx: 0, vy: 0.6, g: 0.2, r: 6, life: 130, frames: STONE, dur: 5, onEnd: (s) => { F.shake(1.5); F.sfx('thud'); F.debris(s.x, s.y - 2, 7, ['#3a3f52', '#5c6478', '#8a92a6']); F.spawnFx('dust', s.x, Math.min(s.y + 4, f)); } });
  },
  // over the place, folding; and down
  attack(e, F) { const dx = e.tx - e.x; e.x += F.clamp(dx * 0.12, -3.4, 3.4); e.y += F.clamp((Math.min(e.y0, e.ty - 90) - e.y) * 0.1, -2, 2); if (Math.abs(dx) > 6) e.face = Math.sign(dx); if (F.done(e)) { e.ux = F.clamp(dx / 24, -1.6, 1.6); e.uy = 1; play(e, F, 'stoop'); F.sfx('dash'); F.trail(e, 20); } },
  stoop(e, F) { e.uy = Math.min(6.2, e.uy + 0.5); e.x += e.ux; const f = F.floorAt(e.x, e.y - 2, e.y + e.uy + 1); if (f === null && e.tm < 90) { e.y += e.uy; return; } if (f !== null) { e.y = f; F.spawnFx('dust', e.x - 6, f); F.spawnFx('dust', e.x + 6, f); F.sfx('thud'); F.shake(2); } F.releaseToken(e); play(e, F, 'stuck'); },
  stuck(e, F) { e.vx = e.vy = 0; if (e.tm > 40) { play(e, F, 'walk', 'climb'); } },
  climb(e, F) { e.y -= 1.8; if (e.y <= e.y0 || e.tm > 70 || F.solid(e.x, e.y - 18)) rest(e, F, F.irnd(50, 90)); },
  level(e, F) { const p = F.p; F.fly(e, p.x + e.side * 128, floorBy(F, p.x) - 32, 0.14, 3); F.face(e); if (e.tm > 34 && Math.abs(F.dx(e)) > 60) { play(e, F, 'rake'); e.x0 = p.x; F.sfx('dash'); F.trail(e, 40); } else if (e.tm > 90) rest(e, F, 30); },
  rake(e, F) { e.vx = e.face * Math.min(4.4, 1.6 + e.tm * 0.3); e.vy = 0; const x = e.x; F.move(e); if ((e.x - e.x0) * e.face > 96 || e.tm > 80 || (e.tm > 5 && Math.abs(e.x - x) < 0.5)) { F.releaseToken(e); play(e, F, 'pull'); e.vy = -2.6; } },
  pull(e, F) { e.vy *= 0.95; e.vx = e.face * 1.4; F.move(e); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  // it follows him with the stone; the mark is laid, and it stays over that
  carry(e, F) { const p = F.p; if (!e.mk) { F.fly(e, p.x, ceil(F, p.y - 118), 0.14, 2.8); F.face(e); if (e.tm > 34 && Math.abs(F.dx(e)) < 14) { e.mk = 1; e.tx = p.x; e.tm = 0; F.rune(e.tx, floorBy(F, e.tx), 66, { w: 22 }); F.telegraph(e, 'heavy', 34, { hold: false, tip: [4, -34] }); } else if (e.tm > 150) { e.mk = 0; rest(e, F, 40); } return; } F.fly(e, e.tx, e.y, 0.2, 2); e.x += (e.tx - e.x) * 0.2; if (e.tm > 36) { e.mk = 0; e.x = e.tx; e.vx = e.vy = 0; play(e, F, 'let'); } },
  let(e, F) { slow(e, F); if (F.done(e)) rest(e, F, F.irnd(80, 120)); },
  shaken(e) { e.mk = 0; },
  free(e, F) {
    const p = F.p, R = 70 - Math.min(54, e.tm * 0.5); F.face(e); F.fly(e, p.x + Math.sin(e.t * 0.06) * R, ceil(F, p.y - 118), 0.1, 2.4); if (e.anim !== 'walk') F.anim(e, 'walk');
    if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && p.onGround && begin(e, F, 'carry', 'ranged', 260, F.irnd(480, 720))) { e.mk = 0; return; }
    if (e.last && p.onGround) { if (begin(e, F, 'level')) { e.last = 0; e.side = Math.sign(e.x - p.x) || 1; } return; }
    if (begin(e, F, 'attack', 'melee', 200)) { e.last = 1; e.y0 = e.y; e.tx = F.clamp(p.x + F.clamp((p.vx || 0) * 14, -30, 30), 11, F.G.rw - 11); e.ty = F.floorAt(e.tx, p.y - 30, p.y + 60) ?? p.y; F.rune(e.tx, e.ty, 44, { w: 22 }); }
  },
});
