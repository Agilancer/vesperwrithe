// The Pin Priest, remade (painted by tools/art/foes/redo/portent1/pinpriest.mjs). As it did, it goes to and fro before him and gives him a pin for a blessing; the third time four, with the way
// through straight ahead. New:
//   stitch   it turns its needle to the floor, and three marks come up there, one before him, one where he stands, one past him: it sews them, one after another. Stand between two of them.
//            The last will not come out, and it pulls at it with both hands
//   guard    it bows till there is only thimble to be seen: one light blow rings on it
import { portent, play, rest, begin, set, slow, sgn, puff, floorBy } from './_portents.js';
const STITCH = set('pinpriest', 'stitch', 4), STEP = 44, TIP = 5;   // from hole to hole; and the needle's point, ahead of it
export default portent('pinpriest', { frames: 'pin', n: 1, spread: [0], trick: 'gap', speed: 3, sound: 'ting' }, {
  ring: 'ting', fell: 'squeal', lands: 'ting', wide: 14, low: (e) => e.state === 'stuck',
  start(e, F, d) {
    const p = F.p, s = sgn(e.x - p.x), f = floorBy(F, p.x); if (!p.onGround || d > 180 || f === null) return false;
    for (const i of [-1, 0, 1]) if (F.floorAt(p.x + i * STEP, f - 3, f + 4) === null || F.solid(p.x + i * STEP, f - 12)) return false;   // (it needs a whole piece of floor to sew)
    if (!begin(e, F, 'walk', 'melee', 320, F.irnd(420, 620))) return false; e.state = 'come'; e.side = s; return true;
  },
  come(e, F) { e.side ||= sgn(e.x - F.p.x);
    const p = F.p, f = floorBy(F, p.x) ?? p.y, x = p.x + e.side * (STEP + TIP); F.face(e); F.fly(e, x, f - 6, 0.18, 2.7);
    if (Math.abs(e.x - x) < 8 && Math.abs(e.y - f + 6) < 7) { e.face = -e.side; e.seam = p.x; e.spot = f; e.nst = 0; play(e, F, 'point'); [0, 1, 2].forEach((i) => F.rune(p.x + e.side * STEP * (1 - i), f, 55 + i * 24, { w: 14 })); }
    else if (e.tm > 120) rest(e, F, 40);
  },
  point(e, F) { e.x += (e.seam + e.side * (STEP + TIP) - e.x) * 0.2; e.y += (e.spot - e.y) * 0.2; e.vx = e.vy = 0; if (F.done(e)) play(e, F, 'stab', 'sews'); },
  sews(e, F) {
    const x = e.seam + e.side * (STEP * (1 - e.nst) + TIP), k = Math.min(1, e.tm / 10); e.vx = e.vy = 0; e.x += (x - e.x) * k; e.y = e.spot;
    if (e.tm === 14) { F.debris(e.x + e.face * TIP, e.spot - 2, 3, ['#c995ff', '#d8a838', '#6a30a6']); if (e.nst) puff(e, F, STITCH, e.x + e.face * TIP + e.side * STEP / 2, e.spot, { dur: 14 }); }
    if (e.nst === 2 && e.tm >= 19) return play(e, F, 'stuck'); if (F.done(e)) { e.nst++; play(e, F, 'stab', 'sews'); }
  },
  stuck(e, F) { e.vx = e.vy = 0; e.y = e.spot; if (e.tm > 76) play(e, F, 'wrest'); },
  wrest(e, F) { e.vx = -e.face * 0.8; e.vy = -1.6; F.move(e); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
});
void slow;
