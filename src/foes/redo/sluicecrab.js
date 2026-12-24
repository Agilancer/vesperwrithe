// The Sluice Crab, remade (painted by tools/art/foes/redo/deep/sluicecrab.mjs). As it did, it comes up and brings the club claw down; from further off
// it turns side on, goes low and runs through under his swing, and has to find its feet after; swung at to its face, the claw comes up before its eyes;
// and a heavy blow or a mace has it over on its back. New:
//   snip    it lies down behind the great claw, laid along the floor and gaping at him; then it goes in with it and the claw shuts. Jump it: it is
//           stretched out behind its own claw a while after
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
export default own('sluicecrab', {
  ring: 'knock', fell: 'squeal', lands: 'knock', wide: 18, guard: { odds: 0.4, r: 70, cd: [150, 230] }, ev() {},
  may: (e, F) => Math.sign(F.dx(e)) === e.face,
  hit(e, dmg, a, F) {
    pays(e, F, dmg, a); if (open(e)) return true;
    if ((a.cls === 'heavy' || a.cls === 'crush') && e.hp - dmg > 0 && e.ground !== false && e.state !== 'flip') { F.releaseToken(e); play(e, F, 'flip'); e.kb = Math.sign(e.x - F.p.x || 1) * 1.6; F.sfx('knock'); return true; }
  },
  each(e) { e.liveCycle = true; e.harmless = /^(scour|stuck|flip|spent)$/.test(e.state); },
  slam(e, F) { if (F.frame(e) === 3 && !e.sh) { e.sh = 1; F.shake(1); F.spawnFx('dust', e.x + e.face * 30, e.y); } if (F.done(e)) { e.sh = 0; rest(e, F, 40); } },
  sidle(e, F) { if (e.tm < 14) F.face(e); if (F.done(e)) { play(e, F, 'scour'); e.x0 = F.p.x; F.sfx('dash'); } },
  scour(e, F) { const wall = F.step(e, e.face * 3.2); if (!e.hd && F.strike(e, [-14, -14, 30, 14])) e.hd = true; if (wall || e.tm > 40 || (e.x - e.x0) * e.face > 40) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 40) rest(e, F, F.irnd(24, 40)); },
  snip(e, F) { if (F.frame(e) < 3) F.face(e); if (F.frame(e) === 5 && !e.sh) { e.sh = 1; F.spawnFx('spark', e.x + e.face * 40, e.y - 6); } if (F.done(e)) { e.sh = 0; rest(e, F, F.irnd(40, 70)); } },
  flip(e, F) { if (F.done(e)) play(e, F, 'stuck'); },
  stuck(e, F) { if (e.tm > 64) { play(e, F, 'land'); F.sfx('knock'); } },
  shaken(e) { e.sh = 0; },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && e.ground && dy < 24 && F.seen(e)) {
      if (e.ncd <= 0 && d > 26 && d < 66 && begin(e, F, 'snip', 'melee', 170, F.irnd(420, 640))) return;
      if (d > 46 && d < 120 && dy < 20 && begin(e, F, 'sidle', 'melee', 170)) return; if (d < 36 && begin(e, F, 'slam')) return;
    }
    if (d > 22 && F.walk(e, 1.1)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
