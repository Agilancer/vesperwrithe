// The Garrotter, remade (painted by tools/art/foes/redo/cutpurses/garrotter.mjs). As he did, he waits in a doorway with the wire against his breast;
// come close, and it is up over his brow and he goes in with it to the reach of both arms. New:
//   snare   he drops on a knee and slings the lead at the wire's end along the stones, past him: it lies there slack, all its length, and then he
//           rips it up. Be in the air, or off the end of it, or behind him; he is down on that knee a good while after
//   guard   the wire taut on both fists before his face: one light blow slides off it
import { own, play, rest, begin } from './_own.js';
export default own('garrotter', {
  poise: 0.15, ring: 'glint', fell: 'hurt', wide: 18, guard: { odds: 0.3, r: 56 },
  init(e, F) { if (!e.spawned || e.placed || e.spawned === 'place') { play(e, F, 'lurk'); e.tm = F.irnd(0, 30); } },
  each(e, F) { if (e.state === 'snare') { const i = F.frame(e); if ((i === 6 || i === 7) && F.G.tick % 3 === 0) F.spawnFx('dust', e.x + e.face * F.irnd(24, 84), e.y); } },
  lurk(e, F) { if (!F.p.dead && Math.abs(F.dx(e)) < 70 && Math.abs(F.dy(e)) < 30) { F.face(e); if (begin(e, F, 'attack')) return; } if (e.state === 'lurk' && Math.abs(F.dx(e)) < 26) rest(e, F, 6); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(54, 84)); },
  snare(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 34 && d < 82 && dy < 12 && F.p.onGround && F.seen(e) && begin(e, F, 'snare', 'melee', 180, F.irnd(460, 700))) return;
    if (e.cd <= 0 && d < 42 && dy < 30 && begin(e, F, 'attack')) return;
    if (d > 34 && F.walk(e, 0.82)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
