// The Dockhook, remade (painted by tools/art/foes/redo/cutpurses/dockhook.mjs). As he did, he closes to his hook's reach, swings it up over
// his shoulder and brings it down into him. New:
//   gaff    he drops on one knee and drags the hook back along the stones behind him; then round it comes along the floor, for his ankles.
//           Jump it, or be out of its reach; he is down on his knee a good while after
//   guard   the hook and both forearms up before his face: one light blow is caught on the iron
import { own, rest, begin } from './_own.js';
export default own('dockhook', {
  poise: 0.15, ring: 'clang', fell: 'hurt', lands: 'thud', wide: 18, guard: { odds: 0.3, r: 60 },
  each(e, F) { const i = F.frame(e); if (e.state === 'gaff' && i > 0 && i < 5 && F.G.tick % 9 === 0 && F.seen(e)) F.spawnFx('spark', e.x - e.face * 30, e.y - 2); if (e.state === 'gaff' && (i === 5 || i === 6) && F.G.tick % 2 === 0) F.spawnFx('dust', e.x + e.face * 12, e.y); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  gaff(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 26 && d < 62 && dy < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'gaff', 'melee', 170, F.irnd(460, 680))) return;
    if (e.cd <= 0 && d < 46 && dy < 34 && begin(e, F, 'attack')) return;
    if (d > 38 && F.walk(e, 0.65)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
