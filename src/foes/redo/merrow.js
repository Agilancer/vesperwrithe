// The Merrow, remade (painted by tools/art/foes/redo/deep/merrow.mjs). As it did, it keeps the trident's length between them, draws it back
// level and drives it in, and steps away when he crowds it. New:
//   dip     down it goes on its heels with the trident on end behind its head, jaws open; then it springs, and comes down on the spot where
//           he stood with the trident under it. Walk off that spot: the prongs are in the floor, and it has to tug them out
//   guard   its crown of shell bowed before it and the shaft stood across: one light blow knocks on the shell
import { own, play, rest, begin } from './_own.js';
const AIR = 42;
export default own('merrow', {
  poise: 0.12, ring: 'knock', fell: 'squeal', lands: 'thud', wide: 18, guard: { odds: 0.3, r: 62 },
  each(e) { e.harmless = e.state === 'rise' || e.state === 'drop' || e.state === 'stuck'; e.straight = e.state === 'rise' || e.state === 'drop'; },
  ev(e, F, v) { if (v === 'stick') { F.shake(3); F.sfx('slam'); F.debris(e.x + e.face * 24, e.y - 3, 7, ['#4a3f55', '#6b5f74', '#9a8ea0']); F.spawnFx('dust', e.x + e.face * 16, e.y); F.spawnFx('dust', e.x + e.face * 32, e.y); } },
  attack(e, F) { if (F.done(e)) rest(e, F, 50); },
  back(e, F) { F.face(e); if (F.step(e, -e.face * 0.8) || e.tm > 24) rest(e, F); },
  dip(e, F) { if (!F.done(e)) return; F.face(e); const q = F.floorAt(F.p.x, F.p.y - 20, F.p.y + 60); F.rune(F.p.x, q ?? e.y, AIR, { w: 24 }); F.jump(e, 5.3, F.clamp((F.dx(e) - e.face * 28) / AIR, -2.7, 2.7)); play(e, F, 'rise'); F.sfx('jump'); },
  rise(e, F) { if (e.vy > -1.2) play(e, F, 'drop'); else if (e.ground && e.tm > 3) play(e, F, 'stuck'); },
  drop(e, F) { if (e.ground || e.tm > 140) { const had = e.hd; play(e, F, 'stuck'); e.hd = had; e.vx = 0; } },
  stuck(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 40 && d < 120 && dy < 20 && F.p.onGround && F.seen(e) && !F.solid(e.x, e.y - 100) && begin(e, F, 'dip', 'melee', 240, F.irnd(480, 700))) return;
    if (e.cd <= 0 && d < 58 && dy < 26 && begin(e, F, 'attack')) return;
    if (d < 26 && e.cd > 0 && F.rnd() < 0.05) { play(e, F, 'move', 'back'); return; }
    if (d > 40 && F.walk(e, 0.4583)) { if (e.anim !== 'move') F.anim(e, 'move'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
