// The Well Wisher, remade (painted by tools/art/foes/redo/portent2/pailworm.mjs). As it did, it strikes out of its pail at a man in reach of it, and spits a mouthful of the well at one who is not: one at him, step off it; and the next time
// two, one to each side, stand still. New:
//   well     it goes head first down into its own pail, and there is nothing in it but water; and there is water on the floor at his feet, that goes with him, and then it stands still and widens. Off it! for up it comes, all jaws. It
//            has gone too fast, and hangs over the side of its pail with its head going round
//   guard    down, and the lid on: one light blow rings on it
import { stalk, play, rest, begin, set, turning, DMG } from './_stalks.js';
const GOB = set('pailworm', 'gob', 18), MAW = set('pailworm', 'maw', 13), DUR = [4, 4, 4, 4, 4, 4, 4, 3, 4, 6, 4, 4, 4], WAIT = 26, RISE = 30, HALF = 15;   // it goes with him WAIT ticks; it stands RISE more
const floorBy = (F, x) => F.floorAt(x, F.p.y - 30, F.p.y + 60);
// where the puddle's pictures are, t ticks after it stood still: 0-4 it widens (held at the widest), 5-6 the water swells, and there are eyes in it, 7-10 the worm, 11-12 it dries
const pic = (t) => { if (t < 0) return t < -14 ? 0 : 1; if (t < RISE) return t < RISE - 9 ? 2 + (t >> 2) % 3 : t < RISE - 5 ? 5 : 6; let q = t - RISE; for (let i = 7; i < 13; i++) { if (q < DUR[i]) return i; q -= DUR[i]; } return -1; };
export default stalk('pailworm', { toss(e, F, x, y) { for (const off of (e.nth = (e.nth || 0) + 1) % 2 ? [0] : [-44, 44]) turning(F.mortar(e, { x, y, r: 4, dur: 4, parry: true, dmg: DMG(e, F), frames: GOB, off, lead: 0, time: 54 }), GOB, 2); } }, {
  ring: 'clang', knell: 'clang', fell: 'squeal', wide: 16, steady: (e) => e.state === 'well',
  start(e, F, d) { if (d < 30 || d > 210 || !F.p.onGround || floorBy(F, F.p.x) === null || !begin(e, F, 'sink', 'melee', 240, F.irnd(380, 560))) return false; e.spot = null; return true; },
  sink(e, F) { if (F.done(e)) { play(e, F, 'sunk', 'well'); e.spot = { x: F.p.x, y: floorBy(F, F.p.x) ?? F.p.y }; } },
  well(e, F) {
    const q = e.spot, p = F.p, t = e.tm - WAIT; if (!q) return rest(e, F, 40);
    if (t < 0) { const x = q.x + F.clamp(p.x - q.x, -2.4, 2.4), f = floorBy(F, x); if (f !== null && Math.abs(f - q.y) < 40) { q.x = x; q.y = f; } }
    if (t === 0) { F.rune(q.x, q.y, RISE, { w: HALF * 2 + 6 }); F.sfx('bubble'); }
    if (t === RISE) { F.sfx('plunge'); F.shake(2); }
    if (t >= RISE && t < RISE + 13 && !e.hd) { const rel = (q.x - e.x) * e.face, up = t < RISE + 3 ? 26 : 50; if (F.strike(e, [rel - HALF, q.y - e.y - up, HALF * 2, up])) e.hd = true; }
    if (pic(t) < 0) { F.releaseToken(e); e.spot = null; play(e, F, 'rise'); }
  },
  rise(e, F) { if (F.done(e)) play(e, F, 'giddy', 'spent'); },
  spent(e, F) { if (e.tm > 94) rest(e, F, F.irnd(16, 34)); },
  front(ctx, e, sx, sy, F) { const q = e.spot; if (!q || e.state !== 'well') return; const i = pic(e.tm - WAIT); if (i >= 0) F.drawFrame(ctx, e, MAW[i], sx + q.x - e.x, sy + q.y - e.y + 2); }   // (before him: it is at his feet, and it comes up over him),
});
