// The Cheval Glass, remade (painted by tools/art/foes/redo/mimics/mirror.mjs). As it did, it keeps its distance and bursts: five long shards
// out of the frame at him; and then it hangs empty, hurting nobody, till the glass has gathered itself together again. New:
//   reach   the lady in it comes up to the glass, both palms against it, and looks at him; and then she is out of it to the waist, at the
//           height of his throat. Duck under her, or step back out of her reach
//   guard   the glass turns over on its pins and shows him its boards: one light blow lands on wood
import { own, play, rest, begin, set } from './_own.js';
const SHARD = set('mirror', 'shard', 4);
export default own('mirror', {
  ring: 'knock', fell: 'hit', lands: 'knock', wide: 22, guard: { odds: 0.32, r: 58 },
  each(e) { e.harmless = e.state === 'empty' || e.state === 'mend' || e.state === 'reach' || (e.state === 'burst' && e.shed); },
  shaken(e) { e.shed = 0; },
  ev(e, F, v, x, y) {
    if (v !== 'shards') return; e.shed = 1; F.sfx('hit'); F.shake(2); const a0 = Math.atan2(F.p.y - 30 - y, F.p.x - x);
    for (let i = -2; i <= 2; i++) { const a = a0 + i * 0.16; F.shoot(e, { x, y: y + i * 4, vx: Math.cos(a) * 3.6, vy: Math.sin(a) * 3.6, r: 3, life: 100, token: true, frames: SHARD, dur: 3, flip: Math.cos(a) < 0, dmg: Math.ceil(F.st(e).atk * 0.6) }); }
  },
  burst(e, F) { if (F.done(e)) play(e, F, 'empty'); },
  empty(e, F) { if (e.tm >= 70) play(e, F, 'mend'); },
  mend(e, F) { if (F.done(e)) { e.shed = 0; rest(e, F, F.irnd(60, 100)); } },
  reach(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e); e.shed = 0;
    if (e.cd <= 0 && e.ncd <= 0 && d < 50 && dy < 24 && begin(e, F, 'reach', 'melee', 200, F.irnd(320, 500))) return;
    if (e.cd <= 0 && d < 200 && dy < 60 && F.seen(e) && begin(e, F, 'burst', 'ranged')) return;
    const go = d < 90 ? -1 : d > 140 ? 1 : 0; if (go && !F.step(e, e.face * go * F.st(e).spd)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
