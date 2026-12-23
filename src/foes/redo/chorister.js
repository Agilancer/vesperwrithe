// The Ghost Chorister, remade (painted by tools/art/foes/redo/spectres/chorister.mjs). As it did, it keeps off from him, takes a breath and
// sings, and three notes come after him. New:
//   raise   it comes gliding in, shuts the great book, and lifts it over its head in both hands; then it claps it down on him. Step back out
//           from under; it hangs there bent over its book
//   guard   the book open before its face, the cross on its boards toward him: one light blow lands on the leather
import { own, play, rest, begin, set, slow } from './_own.js';
const NOTE = set('chorister', 'note', 4);
export default own('chorister', {
  ring: 'paper', fell: 'candle', lands: 'cloth', wide: 16, guard: { odds: 0.32, r: 60 },
  each(e) { e.harmless = e.state === 'raise' || e.state === 'clap'; },
  ev(e, F, v, x, y) {
    if (v !== 'sing') return;
    for (let i = 0; i < 3; i++) F.shoot(e, { x, y: y - i * 6, vx: e.face * (0.8 + i * 0.3), vy: -0.6 + i * 0.3, r: 3, frames: NOTE, dur: 7, ghost: true, home: 0.035, life: 220 + i * 20, parry: true, dmg: Math.ceil(F.st(e).atk * 0.8) }); F.sfx('candle');
  },
  sing(e, F) { slow(e, F, 0.85); if (F.done(e)) rest(e, F, F.irnd(110, 160)); },
  near(e, F) { const p = F.p, s = Math.sign(e.x - p.x) || 1, tx = p.x + s * 34; F.fly(e, tx, p.y - 1, 0.09, 1.7); F.face(e); if (Math.abs(e.x - tx) < 9 && Math.abs(e.y - p.y + 1) < 12) { slow(e, F, 0.4); play(e, F, 'raise'); } else if (e.tm > 130) rest(e, F, 50); },
  raise(e, F) { slow(e, F, 0.8); if (F.done(e)) { play(e, F, 'clap'); e.vx = e.face * 2.6; } },
  clap(e, F) { e.vx *= 0.84; e.vy *= 0.8; F.move(e); if (F.done(e)) rest(e, F, F.irnd(80, 120)); },
  free(e, F) {
    const p = F.p, d = Math.abs(F.dx(e)), s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * 120, p.y - 14, 0.04, 0.8); const go = e.vx * (Math.sign(F.dx(e)) || 1), w = go > (e.anim === 'walk' ? 0.2 : 0.6) && (d > 136 || e.anim === 'walk') ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w); F.face(e);
    if (e.cd > 0 || d > 200 || !F.seen(e, 4)) return;
    if (e.ncd <= 0 && p.onGround && begin(e, F, 'walk', 'melee', 300, F.irnd(560, 780))) { e.state = 'near'; return; }
    begin(e, F, 'sing', 'ranged');
  },
});
