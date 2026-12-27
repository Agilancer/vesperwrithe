// The Reliquary Crab, remade (painted by tools/art/foes/redo/vigil/clamprelic.mjs). As it did: one claw drawn back and out; the two of them wide apart, and together; and it shuts, and then it bites. New:
//   hallow, toll, spent   the light in the little house comes up, and it knocks on its own bell, twice: a ring of light goes out from it along the floor either way at each stroke. They are spent at 170 px: jump them, or be off by the time it knocks, or stand on another floor than it does. Then the light is out,
//                         and it is only a crab, and what he gets to it tells double
//   guard                 both claws up before it like the two leaves of a door
import { sentry, play, rest, begin, set } from './_sentry.js';
const RING = set('clamprelic', 'ring', 4), LIGHT = ['#f7d868', '#fff6c4', '#d9a633'];
// a low wave of light: it keeps to its floor, and is over at a wall or a drop
function run(s, F) { const p = F.p, f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null || F.wallAt(s.x, s.y, 4, 14)) { s.dead = true; F.debris(s.x, s.y - 6, 4, LIGHT); return; } s.y = f; if (!s.hitHim && !p.dead && Math.abs(p.x - s.x) < 11 && p.y > s.y - 12 && p.y - 50 < s.y) s.hitHim = F.hurt(s.dmg, s.x) !== false; }
export default sentry('clamprelic', { drill: { pinch: 78, scissors: 78 }, speed: 0.5 }, {
  ring: 'knock', wide: 24, each(e) { e.harmless = e.state === 'spent'; },
  start: (e, F, d) => d < 165 && begin(e, F, 'hallow', 'ranged', 220, F.irnd(400, 620)),
  hallow(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'toll'); },
  ev(e, F) { F.shake(2); F.debris(e.x - e.face * 6, e.y - 40, 5, LIGHT); for (const s of [-1, 1]) F.shoot(e, { x: e.x + s * 30, y: e.y, vx: s * 2.7, vy: 0, r: -99, dmg: F.st(e).atk, ghost: true, pierce: true, token: true, frames: RING, dur: 5, life: 52, flip: s < 0, think: run }); },
  toll(e, F) { if (F.done(e)) { F.releaseToken(e); F.sfx('sigh'); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 70) rest(e, F, F.irnd(24, 40)); },
});
