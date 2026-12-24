// The Wyvern Hatchling, remade (painted by tools/art/foes/redo/drakes/wyvernling.mjs). As it did, it beats about above him spitting fire,
// and now and then folds its wings and comes down on him feet first. New:
//   whip    it comes down beside him, throws its wings up and draws the long tail over its back like a scorpion; then the tail comes over and
//           down before it. Step back, or go under it to the other side
//   guard   both wings shut before it: one light blow is lost on the leather
import { own, play, rest, begin, set, slow } from './_own.js';
const FIRE = set('wyvernling', 'fire', 10), HIGH = 84, SIDE = 32;
export default own('wyvernling', {
  ring: 'swing', fell: 'squeal', lands: 'thud', wide: 18, guard: { odds: 0.3, r: 64 },
  each(e) { e.harmless = e.state === 'stoop' || e.state === 'whip'; e.liveCycle = true; if (e.climb > 0) e.climb--; },
  ev(e, F, v, x, y) {
    if (v !== 'ball') return; const p = F.p, a = Math.atan2(p.y - 28 - y, p.x - x), vx = Math.cos(a) * 2.6, vy = Math.sin(a) * 2.6, k = F.clamp(Math.round((Math.atan2(vy, Math.abs(vx)) * 57.3 + 64) / 32), 0, 4) * 2;
    F.shoot(e, { x, y, vx, vy, r: 4, parry: true, life: 170, frames: [FIRE[k], FIRE[k + 1]], dur: 3, flip: vx < 0 });
  },
  attack(e, F) { slow(e, F, 0.9); F.move(e); if (F.frame(e) < 4) F.face(e); if (F.done(e)) rest(e, F, 90); },
  dive(e, F) { const dx = e.tx - e.x, dy = e.ty - e.y, l = Math.hypot(dx, dy) || 1; e.vx = (dx / l) * 3.4; e.vy = (dy / l) * 3.4; if (Math.abs(dx) > 3) e.face = Math.sign(dx); F.move(e); if (e.y >= e.ty - 4 || e.tm > 60 || F.solid(e.x, e.y + 4)) { e.climb = 40; e.vy = -1; rest(e, F, 100); } },
  // down to his own height, a tail's length off, before it draws the tail up
  stoop(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * SIDE, p.y - 5, 0.16, 2.4); F.face(e); if (Math.abs(e.x - p.x - s * SIDE) < 9 && Math.abs(e.y - p.y + 5) < 8) { F.face(e); play(e, F, 'whip'); } else if (e.tm > 90) { e.climb = 40; rest(e, F, 50); } },
  whip(e, F) { slow(e, F, 0.8); if (F.done(e)) { e.climb = 40; rest(e, F, F.irnd(90, 130)); } },
  free(e, F) {
    const p = F.p; F.face(e); F.fly(e, p.x - e.face * 76, p.y - (e.climb > 0 ? 110 : HIGH), 0.06, 1.4); const w = Math.abs(e.vx) > 0.7 ? 'walk' : 'idle'; if (e.anim !== w && e.t % 10 === 0) F.anim(e, w);
    if (e.cd > 0 || !F.seen(e)) return; const d = Math.abs(F.dx(e));
    if (e.ncd <= 0 && p.onGround && d < 130 && begin(e, F, 'walk', 'melee', 240, F.irnd(480, 720))) { e.state = 'stoop'; return; }
    if (d < 110 && F.rnd() < 0.35) { if (begin(e, F, 'dive')) { e.tx = p.x; e.ty = p.y - 8; } return; }
    begin(e, F, 'attack', 'ranged');
  },
});
