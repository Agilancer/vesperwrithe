// The Star Warden, remade (painted by tools/art/foes/redo/vigil/starwarden.mjs): an orrery on two feet, and the sun of it looks at him. As it did: all its worlds round at the ends of their arms; the same, with three small stars thrown up to come down where he
// is going and to either side of it; and it may run in, or hold its hand. New:
//   gather, burst, dim, light   its eye goes out, and black; everything there is begins to come to it, and he does. He is quicker than it draws. Then all of it is let go at once. With nothing left it stands there and hangs, and what he gets to it then
//                               tells double
// (The first of them is `whirl`, which was called `orbit`: the core takes a state of that name for one that is at its ease, ../../foes.js.)
//   guard                       every hoop come round and shut: a globe
import { sentry, play, rest, begin, set } from './_sentry.js';
const STAR = set('starwarden', 'star', 4), PULL = 190;
export default sentry('starwarden', { drill: { whirl: 78, eclipse: 216 }, ranged: 'eclipse', speed: 1, cool: 1.15 }, {
  ring: 'clang', fell: 'clang', lands: 'slam', wide: 22, each(e) { e.harmless = /^(gather|spent|light)$/.test(e.state); },
  start: (e, F, d) => d < 130 && begin(e, F, 'gather', 'melee', 260, F.irnd(480, 720)),
  ev(e, F, v, x, y) { for (let i = 0; i < 3; i++) F.mortar(e, { x, y, time: i ? 72 : 52, off: i ? (i === 1 ? -48 : 48) : 0, lead: 0.35, w: 24, r: 6, frames: STAR, dur: 4 }); },
  // a pixel a tick, along the floor he stands on: never into a wall, and never off an edge
  gather(e, F) {
    const p = F.p, dx = e.x - p.x, d = Math.sign(dx); if (e.tm > 8 && Math.abs(dx) < PULL && Math.abs(dx) > 16 && Math.abs(p.y - e.y) < 40 && p.onGround && !p.dead && !p.dashT && !F.wallAt(p.x + d * 3, p.y, 7, 50, 18) && F.floorAt(p.x + d * 9, p.y - 6, p.y + 6) !== null) p.x += d;
    if (e.tm > 6 && e.tm % 5 === 0) { const s = e.tm % 10 ? 1 : -1; F.spawnFx('dust', e.x + s * (120 - e.tm), e.y); } if (F.done(e)) { F.shake(5); play(e, F, 'burst'); }
  },
  burst(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'dim', 'spent'); } },
  spent(e, F) { if (e.tm > 72) play(e, F, 'light'); },
  light(e, F) { if (F.done(e)) rest(e, F, F.irnd(22, 38)); },
});
