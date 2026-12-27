// Crookjaw, remade (painted by tools/art/foes/redo/vigil/crookjaw.mjs). As it did: at his legs from off its elbows; at his throat from off its hind legs; and it leaps, and it runs at him. New:
//   wind, roll, dizzy   what a crocodile does with a thing it has hold of, done without having hold of it: over and over along the floor, through him and past him. Jump it. It comes to rest on its back with the ceiling still going round, and what he
//                       gets to it then tells double (longer if a wall stopped it)
//   guard               flat to the floor, every plate on end
import { sentry, play, rest, begin, lane } from './_sentry.js';
export default sentry('crookjaw', { drill: { gnash: 81, pounce: 98 }, speed: 1.33, cool: 2.2, breath: 80 }, {
  fell: 'growl', wide: 28, each(e) { e.harmless = e.state === 'dazed' || e.state === 'rouse'; if (e.secT !== e.sec0) { e.secT += e.secT - (e.sec0 || 0) > 80 ? 170 : 0; e.sec0 = e.secT; } },   // (the core's own leap, run and second bite come half as often as they might: it has enough of its own)
  start: (e, F, d) => d > 58 && d < 200 && lane(e, F) && begin(e, F, 'wind', 'melee', 260, F.irnd(460, 700)),
  wind(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) { const d = Math.abs(F.dx(e)); e.run = F.clamp(Math.round((d + 74) / 3.6), 30, 74); F.sfx('dash'); play(e, F, 'roll'); } },
  roll(e, F) { e.straight = true; const r = F.step(e, e.face * 3.6); e.straight = false; if (e.tm % 5 === 0) F.spawnFx('dust', e.x - e.face * 26, e.y); if (r || e.tm > e.run) { F.releaseToken(e); e.rt = r === 1 ? 92 : 66; if (r === 1) { F.shake(4); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 28, e.y); } play(e, F, 'dizzy', 'dazed'); } },
  dazed(e, F) { if (e.tm < 10) F.step(e, e.face * (1.6 - e.tm * 0.16)); if (e.tm > e.rt) play(e, F, 'rouse'); },
  rouse(e, F) { if (F.done(e)) rest(e, F, F.irnd(44, 64)); },
});
