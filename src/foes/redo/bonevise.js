// The Bone Vise, remade (painted by tools/art/foes/redo/vigil/bonevise.mjs). As it did: it shuts on what is before it, and, reared up, on what is over that; it comes down on a man out of its reach, and may hold its jaws open longer than he thinks. New:
//   sink, burrow, teeth, clap, stuck   it sits back on its own screw and is screwed down into the floor; a heap of broken paving comes to him, and stops under his feet; the jaws lie open there, flat, and shut. Walk off them. It is
//                                      held by the floor it dug itself into, and what he gets to it then tells double
//   guard                              shut, and screwed tight, its feet under it
import { sentry, play, rest, begin, lane } from './_sentry.js';
const CHIPS = ['#8c7c60', '#64524c', '#c3b094'];
export default sentry('bonevise', { drill: { trap: 72, snap: 72 }, speed: 0.75, lap: [420, 640] }, {
  ring: 'clang', fell: 'clank', wide: 20,
  each(e) { e.untargetable = e.state === 'burrow'; e.harmless = /^(sink|burrow|teeth|clap|stuck|clear)$/.test(e.state); },
  start: (e, F, d) => d > 46 && d < 190 && lane(e, F) && begin(e, F, 'sink', 'melee', 300, F.irnd(420, 640)),
  sink(e, F) { if (F.frame(e) > 0 && e.tm % 5 === 0) F.debris(e.x, e.y - 3, 3, CHIPS); if (F.done(e)) { F.shake(2); play(e, F, 'burrow'); } },
  burrow(e, F) {
    const p = F.p, dx = p.x - e.x, s = Math.sign(dx) || e.face; e.face = s; e.straight = true; const r = Math.abs(dx) > 3 ? F.step(e, s * Math.min(3, Math.abs(dx))) : 0; e.straight = false;
    if (e.tm % 6 === 0) { F.spawnFx('dust', e.x - s * 10, e.y); F.debris(e.x, e.y - 3, 2, CHIPS); } if (e.tm % 12 === 1) F.sfx('grind');
    if (e.tm > 10 && (Math.abs(dx) < 5 && p.onGround && Math.abs(p.y - e.y) < 20 || r || e.tm > 84)) { F.rune(e.x, e.y, 30, { w: 44 }); play(e, F, 'teeth'); }
  },
  teeth(e, F) { if (F.done(e)) { F.shake(4); F.debris(e.x, e.y - 4, 8, CHIPS); play(e, F, 'clap'); } },
  clap(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'stuck'); } },
  stuck(e, F) { if (e.tm > 68) { F.debris(e.x, e.y - 3, 8, CHIPS); play(e, F, 'clear'); } },
  clear(e, F) { if (F.done(e)) rest(e, F, F.irnd(26, 42)); },
});
