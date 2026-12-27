// The Lantern Wyrm, remade (painted by tools/art/foes/redo/vigil/lanternwyrm.mjs): eight paper lanterns on a string, and a lacquer head to them. As it did: low, and out, at his legs; head and all at his face, with a ball of fire out of it; and it may run
// in, or bite twice. New:
//   fold, spring, slack, reel   it folds itself up, lantern into lantern, and every light it has goes up to the head; and it is let go like a spring, the whole length of it along the floor. Jump it, or be behind it. It lies there run out, with its lights
//                               gone, and what he gets to any part of it then tells double; and is wound in again
//   guard                       packed flat, with the lid on
import { sentry, play, rest, begin, set } from './_sentry.js';
const EMBER = set('lanternwyrm', 'ember', 3), LONG = 178;
const open = (e, F) => { const s = Math.sign(F.dx(e)) || 1; for (let i = 12; i <= LONG; i += 14) { const f = F.floorAt(e.x + s * i, e.y - 8, e.y + 8); if (f === null || Math.abs(f - e.y) > 2 || F.wallAt(e.x + s * i, e.y, 4, 34)) return false; } return true; };   // there is floor enough before it to lie along
export default sentry('lanternwyrm', { drill: { bite: 96, flare: 216 }, ranged: 'flare', speed: 0.9, cool: 1.1 }, {
  ring: 'clang', fell: 'screech', lands: 'clank', wide: 26, each(e) { e.harmless = /^(spring|spent|reel)$/.test(e.state); },
  start: (e, F, d) => d > 40 && d < 165 && open(e, F) && begin(e, F, 'fold', 'melee', 260, F.irnd(440, 660)),
  ev(e, F, v, x, y) { let [vx, vy] = F.leadAim(x, y, 2.6, 0.24, 27); if (vx * e.face < 1.2) { vx = e.face * 2.5; vy = 0.6; } F.shoot(e, { x, y, vx, vy, r: 5, parry: true, life: 100, frames: EMBER, dur: 5, flip: vx < 0 }); },
  fold(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) { F.shake(2); play(e, F, 'spring'); } },
  spring(e, F) { if (F.frame(e) === 1 && e.tm % 2 === 0) F.debris(e.x + e.face * (60 + e.tm * 12), e.y - 3, 2, ['#f08a22', '#e4bb68']); if (F.done(e)) { F.releaseToken(e); F.sfx('thud'); for (const i of [30, 80, 126]) F.spawnFx('dust', e.x + e.face * i, e.y); play(e, F, 'slack', 'spent'); } },
  spent(e, F) { if (e.tm > 72) play(e, F, 'reel'); },
  reel(e, F) { if (F.done(e)) rest(e, F, F.irnd(24, 40)); },
});
