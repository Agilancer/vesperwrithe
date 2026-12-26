// The Lamprey Thing, remade (painted by tools/art/foes/redo/deep/lamprey.mjs). As it did, it humps along the floor to him, rears, and
// strikes low with the sucking mouth; from further off it draws itself up flat and goes over the flags like water, and its mouth sticks to
// them where it stops. New:
//   flail   it stands up on its tail to the height of his head, swaying; then it falls its whole length along the floor. Step back out from
//           under it, or go round behind while it lies there
//   guard   it winds itself down into a coil, mouth inmost: one light blow slides off the slime
import { own, play, rest, begin } from './_own.js';
import { pays, open, lane } from '../_beats.js';
export default own('lamprey', {
  ring: 'squelch', fell: 'squeal', lands: 'squelch', wide: 18, guard: { odds: 0.3, r: 54 },
  ev() {},
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  each(e) { e.harmless = e.state === 'stuck'; },
  flat(e, F) { if (F.done(e)) { play(e, F, 'slither'); F.sfx('dash'); F.trail(e, 30); } },
  slither(e, F) { e.straight = true; const r = F.step(e, e.face * 3.4); e.straight = false; if (r || e.tm > 34 || (F.p.x - e.x) * e.face < -20) { F.releaseToken(e); play(e, F, 'stuck'); } },
  stuck(e, F) { if (F.done(e)) rest(e, F, 24); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(46, 62)); },
  flail(e, F) { if (F.frame(e) < 3) F.face(e); if (F.frame(e) === 6 && !e.sh) { e.sh = 1; F.shake(1.5); F.spawnFx('dust', e.x + e.face * 34, e.y); } if (F.done(e)) { e.sh = 0; rest(e, F, F.irnd(70, 100)); } },
  shaken(e) { e.sh = 0; },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e); if (!e.ground) return;
    if (e.race) {   // it holds a narrow in a race (`race: 1` in the encounter book) and has the measure of what the water brings: it stands up early enough to fall as he comes under it
      const v = (F.p.x - (e.was ?? F.p.x)) * -Math.sign(F.dx(e)); e.was = F.p.x; e.v = (e.v || 0) * 0.8 + v * 0.2;
      if (e.cd <= 0 && dy < 110 && e.v > 0.8 && d > 60 && d - 26 < e.v * 50) begin(e, F, 'flail', 'melee', 170); else if (e.cd <= 0 && d < 44 && dy < 26) begin(e, F, 'attack'); else if (e.anim !== 'idle') F.anim(e, 'idle'); return;
    }
    if (e.cd <= 0 && d < 44 && dy < 26) { if (e.ncd <= 0 && d > 14 && begin(e, F, 'flail', 'melee', 170, F.irnd(460, 700))) return; if (begin(e, F, 'attack')) return; }
    if (e.cd <= 0 && d > 50 && d < 110 && dy < 20 && F.seen(e) && lane(e, F) && begin(e, F, 'flat')) return;
    if (d > 16 && F.walk(e, 0.9)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
