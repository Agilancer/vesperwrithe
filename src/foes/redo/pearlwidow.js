// The Pearl Widow, remade (painted by tools/art/foes/redo/portent3/pearlwidow.mjs). As it did, it claps along before him and spits one of the small pearls off its lip; the third time it tosses two up, one to
// come down on either side of him: stand still. New:
//   fling    it takes its own pearl out of its shell on a thread of silk, draws it back up behind it, higher and higher; and lets it go by underneath, along the floor, to the end of the silk. Jump it, or be
//            farther off than the silk is long. It lies out there on the floor then and does not know itself, till it is wound in
//   guard    shut, arms and all: one light blow knocks on the shell
import { portent, play, rest, begin, slow, sgn, floorBy } from './_portents.js';
const OFF = 48;
export default portent('pearlwidow', { frames: 'pearl', n: 1, spread: [0], trick: 'lob', speed: 3, sound: 'coin' }, {
  ring: 'knock', fell: 'gasp', lands: 'knock', wide: 15, low: (e) => e.state === 'spent' || e.state === 'fling',
  start(e, F, d) { const p = F.p; if (!p.onGround || d > 180 || floorBy(F, p.x) === null || !begin(e, F, 'walk', 'melee', 320, F.irnd(420, 620))) return false; e.state = 'come'; e.side = sgn(e.x - p.x); return true; },
  come(e, F) {
    const p = F.p, f = floorBy(F, p.x) ?? p.y; e.side ||= sgn(e.x - p.x); F.face(e); F.fly(e, p.x + e.side * OFF, f - 3, 0.16, 2.7);
    if (Math.abs(e.y - f + 3) < 6 && Math.abs(e.x - p.x - e.side * OFF) < 14) { e.spot = floorBy(F, e.x) ?? f; play(e, F, 'wind'); } else if (e.tm > 130) rest(e, F, 40);
  },
  wind(e, F) { slow(e, F, 0.6); e.spot ??= floorBy(F, e.x) ?? F.p.y; e.y += (e.spot - e.y) * 0.24; if (F.done(e)) { e.vx = e.vy = 0; e.y = e.spot; play(e, F, 'fling'); } },
  fling(e, F) { e.vx = e.vy = 0; if (e.spot != null) e.y = e.spot; if (F.done(e)) { play(e, F, 'out', 'spent'); F.releaseToken(e); } },
  spent(e, F) { e.vx = e.vy = 0; if (e.tm > 78) play(e, F, 'reel'); },
  reel(e, F) { e.vx = 0; e.vy = -0.6; F.move(e); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
});
