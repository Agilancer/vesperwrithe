// The Homunculus, remade (painted by tools/art/foes/redo/demons/homunculus.mjs). As it did, he sidles up, stabs twice, and hops back out of reach. New:
//   hoist   the shard up over his head in both fists, teetering under the weight of his own skull; then he throws himself at him and comes down behind
//           it. Step out from under: the point goes in between two flags and he has to haul it out
//   guard   the shard held upright in both fists before his face: one light blow rings off the glass
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
export default own('homunculus', {
  ring: 'glint', fell: 'squeal', lands: 'thud', wide: 9, guard: { odds: 0.3, r: 54 }, ev() {},
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  each(e) { e.liveCycle = true; e.harmless = /^(leap|chop|stuck)$/.test(e.state); },
  stab(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { F.releaseToken(e); play(e, F, 'hop'); F.jump(e, 2.6, -e.face * 1.8); e.cd = 60; } },
  hop(e, F) { if ((e.ground && e.tm > 6) || e.tm > 90) { play(e, F, 'land', 'landed'); } },
  landed(e, F) { if (F.done(e)) rest(e, F); },
  hoist(e, F) { if (F.frame(e) < 4) F.face(e); if (F.done(e)) { const vx = F.clamp(Math.abs(F.dx(e)) / 34, 0.8, 2.6); play(e, F, 'leap'); F.jump(e, 4.2, e.face * vx); } },
  // down behind it: the blow begins as he falls to the height of a man's head
  leap(e, F) { const f = F.floorAt(e.x, e.y - 4, e.y + 60); if (e.tm > 10 && e.vy > 0 && ((f !== null && f - e.y < 26) || e.ground)) play(e, F, 'chop'); else if (e.tm > 120) rest(e, F, 40); },
  // he hangs on the blow till he is down; the point goes in on the tick his feet do
  chop(e, F) { if (!F.frame(e)) { if (!e.ground && e.tm < 60) { if (e.at > 1) e.at = 1; } else { e.at = 3; F.shake(1); F.sfx('knock'); F.spawnFx('spark', e.x + e.face * 20, e.y - 2); } } if (F.done(e)) { F.releaseToken(e); play(e, F, 'stuck'); } },
  stuck(e, F) { if (e.tm > 52) rest(e, F, F.irnd(40, 70)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && e.ground && dy < 24) {
      if (e.ncd <= 0 && d > 30 && d < 90 && F.seen(e) && begin(e, F, 'hoist', 'melee', 190, F.irnd(400, 600))) return;
      if (d < 34 && begin(e, F, 'stab')) return;
    }
    const want = e.cd > 0 ? 60 : 26, on = d > want; if (Math.abs(d - want) > 6 && (on ? F.walk(e, 1.2) : e.cd > 0 && away(e, F))) { const w = on ? 'walk' : 'back'; if (e.anim !== w) F.anim(e, w); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
const away = (e, F) => { const x = e.x; F.step(e, -e.face * 0.8); return Math.abs(e.x - x) > 0.2; };
