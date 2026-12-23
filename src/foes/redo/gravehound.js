// The Grave-hound, remade (painted by tools/art/foes/redo/citydead/gravehound.mjs). As it did, it comes up out of the earth, fast and low, and
// springs at him from a few lengths off. New:
//   dig     it turns its tail to him and digs like a dog at a rat hole; and three clods of the yard go up behind it and come down where he
//           stood. Step off the spot, or run in under them to the dog (they do no harm till they are up)
//   guard   its skull down like a ram's: one light blow knocks on the bone
import { own, play, rest, begin, set, sgn } from './_own.js';
const CLOD = set('gravehound', 'clod', 4), G = 0.2;
export default own('gravehound', {
  ring: 'knock', fell: 'squeal', lands: 'knock', wide: 16, guard: { odds: 0.2, r: 50, cd: [280, 420] },
  init(e, F) { if (e.spawned === 'earth') { F.face(e); play(e, F, 'rise'); } },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'rise' || e.state === 'dig'; },
  rise(e, F) { if (F.done(e)) rest(e, F, Math.min(e.cd, 30)); },
  ev(e, F, v, x, y) {
    const i = F.frame(e) - 5; if (i <= 0 || e.tx === undefined) { const f = F.floorAt(F.p.x, F.p.y - 8, F.p.y + 60); e.tx = F.p.x; e.ty = f ?? F.p.y; }
    const T = 58 + i * 3, tx = e.tx + [0, 15, -15][i]; F.shoot(e, { x, y, vx: F.clamp((tx - x) / T, -3.4, 3.4), vy: (e.ty - 4 - y) / T - 0.5 * G * T, g: G, r: -99, parry: true, token: true, life: 150, frames: CLOD, dur: 5, think: (s) => { s.r = s.t < 16 ? -99 : 3; }, dmg: Math.ceil(F.st(e).atk * 0.8), onEnd: (s) => { F.sfx('step'); F.debris(s.x, s.y - 2, 3, ['#2d2a4a', '#5e4c5c', '#94877e']); } });
  },
  attack(e, F) {
    if (F.frame(e) === 1 && !e.leapt) { e.leapt = true; F.jump(e, 3.6, e.face * F.clamp(Math.abs(F.dx(e)) / 22, 2, 4.4)); F.sfx('jump'); }
    if (F.frame(e) === 1 && !e.ground && e.vy < 1) e.at--;   // the leap hangs on its stretch till it is on its way down
    if (F.done(e)) { e.leapt = false; rest(e, F, F.irnd(60, 90)); }
  },
  shaken(e) { e.leapt = false; },
  dig(e, F) { if (e.tm === 1) { F.face(e); e.face = -e.face; e.tx = undefined; } if (F.done(e)) { rest(e, F, F.irnd(60, 90)); F.face(e); } },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && d < 110 && d > 30 && dy > -40 && dy < 24) {
      if (e.ncd <= 0 && d > 46 && Math.abs(dy) < 14 && F.p.onGround && begin(e, F, 'dig', 'ranged', 160, F.irnd(420, 640))) return;
      if (begin(e, F, 'attack')) { e.leapt = false; return; }
    }
    if (e.cd <= 0 && e.ncd <= 0 && d <= 46 && dy > -14 && dy < 14 && F.hopBack(e, 1.2)) { e.ncd = 60; e.mv.after = (q) => { if (begin(q, F, 'dig', 'ranged', 160, F.irnd(420, 640))) return; rest(q, F, 20); }; return; }   // too near to dig at: it gives ground first
    if (d > (e.anim === 'walk' ? 22 : 36) && F.walk(e, 2.6)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
