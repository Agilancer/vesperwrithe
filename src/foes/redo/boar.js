// The Tusk Boar, remade (painted by tools/art/foes/redo/beasts/boar.mjs). As he did, he roots about, rakes the ground when he sees a man, and
// comes at him in a straight line; he runs on past, and skids round, or runs his head into a wall and stands there stunned. New:
//   toss    close to, his snout goes in under the lip of the flags and he sinks behind it; then the whole of him comes up behind his tusks.
//           Step back out of it, or be behind him: it goes higher than a man can jump
//   guard   he sets his feet and puts his skull and his crest between them: one light blow is turned
import { own, play, rest, begin } from './_own.js';
export default own('boar', {
  poise: 0.2, ring: 'knock', fell: 'squeal', lands: 'thud', wide: 18, guard: { odds: 0.2, r: 56, cd: [280, 420] },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'toss'; },
  steady: (e, a) => e.state === 'charge' && a.cls !== 'heavy',
  attack(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { play(e, F, 'charge'); e.sx = e.x; e.far = 0; F.sfx('squeal'); F.trail(e, 40); } },
  charge(e, F) {
    if (e.tm % 9 === 0 && F.seen(e, 20)) F.spawnFx('dust', e.x - e.face * 14, e.y); if ((e.x - F.p.x) * e.face > 0) e.far += 3;
    if (!F.walk(e, 3)) { const wall = F.solid(e.x + e.face * 24, e.y - 14) || F.solid(e.x + e.face * 18, e.y - 14); play(e, F, wall ? 'stun' : 'skid'); if (wall) { F.shake(4); F.debris(e.x + e.face * 20, e.y - 18, 6, ['#6b5a48', '#3d3226', '#8a7a66']); } return; }
    if (e.far > 80 || e.tm > 160) play(e, F, 'skid');
  },
  skid(e, F) { const v = 1.8 - e.tm * 0.08; if (v > 0) F.walk(e, v); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  stun(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  toss(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), lvl = Math.abs(F.dy(e)) < 30; if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && lvl && F.seen(e)) {
      if (d < 46 && e.ncd <= 0 && begin(e, F, 'toss', 'melee', 170, F.irnd(480, 720))) return;
      if (d > 56 && d < 300 && begin(e, F, 'attack', 'melee', 260)) return;
    }
    const back = d < 56 && e.ncd > 0 && e.cd < 30;   // too near for a run at him, he gives ground first
    if (back ? F.step(e, -e.face * 0.75) === 0 : d > (e.anim === 'idle' ? 44 : 36) && F.walk(e, 0.8)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
