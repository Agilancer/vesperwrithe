// The Burning Skull, remade (painted by tools/art/foes/redo/heads/emberskull.mjs). As it did, it hangs back, blazes up, and comes in one
// straight rush, dropping embers behind it. New:
//   spit    its jaw falls open and its fire is drawn down into its throat, till its head is all but bare; then it coughs the lot at the
//           spot he stands on, where it burns on the floor a second. Step off the mark, or knock the ball out of the air
//   guard   it wraps itself in its own fire: one light blow is lost in it (a cold one is not)
import { own, play, rest, begin, hover, slow, set, puff, glow } from './_own.js';
const EMBER = set('emberskull', 'ember', 4), BALL = set('emberskull', 'ball', 4), POOL = set('emberskull', 'pool', 6), RUSH = [-6, -22, 18, 20];
function land(s, F) { const f = F.floorAt(s.x, s.y - 14, s.y + 14); if (s.done || f === null) return; s.done = 1; F.sfx('candle'); F.shoot(s.from, { x: s.x, y: f - 5, r: 7, life: 66, ghost: true, pierce: true, frames: POOL, dur: 11, dmg: Math.ceil(s.dmg * 0.6) }); }
export default own('emberskull', {
  ring: 'hiss', lands: 'knock', guard: { odds: 0.35, r: 84 },
  each(e, F) { glow(e, F, e.x, e.y - 16, !e.dying); },
  flare(e, F) { slow(e, F); if (F.done(e)) { play(e, F, 'dash'); e.run = 0; e.dir = e.face; e.vx = e.vy = 0; F.sfx('dash'); } },
  dash(e, F) {
    e.run++; const nx = e.x + e.dir * 4.2; if (F.solid(nx + e.dir * 7, e.y - 12) || e.run > 70) { const w = e.run <= 70; rest(e, F, F.irnd(60, 100)); e.vx = -e.dir * 1.5; if (w) { F.sfx('thud'); F.shake(2); } return; }
    e.x = nx; if (!e.hd && F.strike(e, RUSH)) e.hd = true; if (e.run % 6 === 0) puff(e, F, EMBER, e.x - e.dir * 10, e.y - 12, { vy: 0.6, g: 0.05 });
  },
  ev(e, F, v, x, y) {
    if (v !== 'cough') return; const p = F.p, t = 40, tx = F.clamp(p.x, e.x - 150, e.x + 150); F.sfx('cast'); F.rune(tx, F.floorAt(tx, p.y - 30, p.y + 40) ?? p.y, t, { w: 20 });
    F.shoot(e, { x, y, vx: (tx - x) / t, vy: (p.y - 4 - y - 0.5 * 0.12 * t * t) / t, g: 0.12, r: 5, life: 90, frames: BALL, dur: 4, parry: true, dmg: F.st(e).atk, onEnd: land });
  },
  spit(e, F) { slow(e, F); if (F.frame(e) < 4) F.face(e); if (F.done(e)) { rest(e, F, F.irnd(70, 110)); e.ncd = F.irnd(420, 600); } },
  free(e, F) {
    hover(e, F, 120, 24, 0.06, 1.4); if (e.cd > 0 || !F.seen(e)) return; const ad = Math.abs(F.dx(e));
    if (e.ncd <= 0 && ad > 50 && ad < 160 && F.p.onGround) { begin(e, F, 'spit', 'ranged'); return; }
    if (Math.abs(F.dy(e) - 22) < 20 && ad < 200 && begin(e, F, 'flare', 'melee', 200)) F.sfx('candle');
  },
  steady: (e) => e.state === 'dash',
}, {}, { flame: undefined });
