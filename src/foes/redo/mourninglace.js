// The Mourning Lace, remade (painted by tools/art/foes/redo/portent3/mourninglace.mjs). As it did, it drifts to and fro before him with its lace behind it; and it breaks a sliver out of its own glass and
// lets that go at him; the third time four, with the way through straight ahead. New:
//   embrace  it stands off from him and opens its arms, wide as a door; and comes, all at once, and shuts them. Step back out of it, or duck under. There is never anybody in them: and it stands there with its
//            face in its hands and weeps
//   guard    it is covered over, as a glass is in a house where somebody has died: one light blow is lost in the cloth
import { portent, play, rest, begin, slow, sgn, off, floorBy } from './_portents.js';
const UP = 15, OFF = 92, FAST = 6.2, GO = 13;   // its waist's feet over the floor; from him; and how fast and how long it comes
export default portent('mourninglace', { frames: 'sliver', n: 2, spread: [0], trick: 'gap', speed: 3.35, sound: 'ting' }, {
  ring: 'flap', fell: 'gasp', lands: 'flap', wide: 16,
  start(e, F, d) { const p = F.p; if (!p.onGround || d > 190 || floorBy(F, p.x) === null || !begin(e, F, 'walk', 'melee', 320, F.irnd(420, 620))) return false; e.state = 'come'; e.side = sgn(e.x - p.x); return true; },
  come(e, F) {
    const p = F.p, f = floorBy(F, p.x) ?? p.y; e.side ||= sgn(e.x - p.x); F.face(e); F.fly(e, p.x + e.side * OFF, f - UP, 0.16, 2.6);
    if (Math.abs(e.y - f + UP) < 6 && (Math.abs(e.x - p.x - e.side * OFF) < 12 || (e.tm > 60 && Math.abs(F.dx(e)) > 50))) { e.spot = f; play(e, F, 'arms'); } else if (e.tm > 130) rest(e, F, 40);
  },
  arms(e, F) { slow(e, F, 0.7); e.spot ??= floorBy(F, e.x) ?? F.p.y; e.y += (e.spot - UP - e.y) * 0.2; if (F.done(e)) { e.vy = 0; play(e, F, 'rush'); } },
  rush(e, F) { e.vx = e.face * FAST * Math.min(1, 0.4 + e.tm * 0.2); e.vy = 0; const x = e.x; if (!F.solid(e.x + e.face * 16, e.y - 24)) e.x += e.vx; if (e.hd || e.tm >= GO || e.x === x) { const h = e.hd; play(e, F, 'hug'); e.hd = h; } },
  hug(e, F) { e.vx *= 0.7; e.vy = 0; F.move(e); if (F.done(e)) { play(e, F, 'weep', 'spent'); F.releaseToken(e); } },
  spent(e, F) { const f = e.spot ?? floorBy(F, e.x) ?? F.p.y; e.vx = e.vx * 0.8 + off(e, F) * 0.2; e.vy = F.clamp((f - UP - 2 - e.y) * 0.05, -0.5, 0.5); F.move(e); if (e.tm > 78) play(e, F, 'dry'); },
  dry(e, F) { e.vx = 0; e.vy = -0.9; F.move(e); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
});
