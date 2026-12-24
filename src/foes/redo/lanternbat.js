// The Ember Bat, remade (painted by tools/art/foes/redo/bats/lanternbat.mjs). As it did, it hangs over his head till the coal in its claws has
// swollen and lets a drop of it fall, which burns a while where it lies; the next time it goes off to one side, turns its light right up, and
// crosses over him laying a drop at every stride. Struck, it lets fall what it has soon after. New:
//   stoke   it comes down to his own height, takes the coal in its mouth and throws its head back, all its bones alight; then it breathes the whole
//           of it out over him, a horse's length of fire. Get out of its length, or behind it. Its claws are empty a good while after
//   guard   its wings taken round it, coal and all: one light blow is turned
import { own, play, rest, begin, slow, set, puff, glow, sgn } from './_own.js';
const DROP = set('lanternbat', 'drop', 3), POOL = set('lanternbat', 'pool', 4), BREATH = set('lanternbat', 'breath', 5);
function oil(e, F, x, vx = 0) { F.shoot(e, { x, y: e.y + 2, vx, vy: 0.6, g: 0.16, frames: DROP, dur: 4, r: 3, life: 260, stick: 100, dmg: F.st(e).atk, think: burning }); }
function burning(s, F) {
  if (!s.stuck) return; if (!s.lit) { s.lit = true; s.frames = POOL; const f = F.floorAt(s.x, s.y - 10, s.y + 18); if (f !== null) s.y = f - 4; F.sfx('candle'); }
  const q = F.p; if (s.t % 20 === 0 && Math.abs(q.x - s.x) < 10 && s.y + 4 > q.y - 54 && s.y < q.y + 2) F.hurt(s.dmg, s.x);
}
const fly = (e, F, x, y, a, m) => { F.fly(e, x, y, a, m); if (e.anim !== 'fly') F.anim(e, 'fly'); };
export default own('lanternbat', {
  wide: 30, ring: 'swing', guard: { odds: 0.25, r: 64, cd: [260, 380] },
  each(e, F) { e.harmless = /^(stoke|belch|spent)$/.test(e.state); if (!e.dying) glow(e, F, e.x, e.y - 4, e.state !== 'spent' && !(e.state === 'drip' && F.frame(e) > 3)); },
  init(e, F) { e.turn = false; e.cd = F.irnd(20, 50); }, shaken(e, F) { e.cd = Math.min(e.cd, 14); },
  drip(e, F) { slow(e, F, 0.9); if (F.done(e)) { F.releaseToken(e); play(e, F, 'fly', 'away'); } },
  ev(e, F, name, x, y) { if (name === 'drop') oil(e, F, x, e.vx * 0.5); else if (name === 'breath') puff(e, F, BREATH, x + e.face * 22, y - 1, { dur: 4, flip: e.face < 0 }); },
  aside(e, F) { const p = F.p; fly(e, F, p.x + e.side * 104, p.y - 88, 0.2, 2.6); F.face(e); if ((Math.abs(e.x - p.x - e.side * 104) < 16 && e.tm > 10) || e.tm > 70) { e.vx = e.vy = 0; F.face(e); play(e, F, 'flare'); } },
  flare(e, F) { e.side = e.side || -sgn(F.dx(e)); slow(e, F, 0.8); if (F.done(e)) { e.way = -e.side; e.face = e.way; e.x1 = e.x + e.way * 26; play(e, F, 'cross'); F.sfx('dash'); } },
  cross(e, F) { e.vx = e.way * 2.7; e.vy = 0; F.move(e); if ((e.x - e.x1) * e.way >= 0) { oil(e, F, e.x); e.x1 += e.way * 46; } if (e.tm > 78 || F.solid(e.x + e.way * 14, e.y - 8)) { F.releaseToken(e); play(e, F, 'fly', 'away'); } },
  away(e, F) { const p = F.p; fly(e, F, p.x + sgn(e.x - p.x) * 120, p.y - 128, 0.1, 1.9); if (Math.abs(e.vx) > 0.2) e.face = sgn(e.vx); if (e.tm > 54) rest(e, F, F.irnd(10, 36)); },
  // to one side of him, its mouth at the height of his
  level(e, F) { const p = F.p, s = sgn(e.x - p.x); fly(e, F, p.x + s * 54, p.y - 24, 0.18, 2.2); F.face(e); if (Math.abs(e.x - p.x - s * 54) < 10 && Math.abs(e.y - p.y + 24) < 7) { e.vx = e.vy = 0; F.face(e); play(e, F, 'stoke'); } else if (e.tm > 90) rest(e, F, 20); },
  stoke(e, F) { slow(e, F, 0.6); if (F.done(e)) play(e, F, 'belch'); },
  belch(e, F) { e.vx = -e.face * Math.max(0, 0.6 - e.tm * 0.06); e.vy = 0; F.move(e); if (F.done(e)) play(e, F, 'spent'); },
  spent(e, F) { slow(e, F, 0.9); if (e.tm > 60) { F.releaseToken(e); play(e, F, 'fly', 'away'); F.sfx('candle'); } },
  free(e, F) {
    const p = F.p, dx = F.dx(e); fly(e, F, p.x + Math.sin(e.t * 0.02) * 40, p.y - 100, 0.07, 1.3); if (Math.abs(e.vx) > 0.2) e.face = sgn(e.vx);
    if (e.cd > 0 || !F.seen(e, 0)) return;
    if (e.ncd <= 0 && p.onGround && begin(e, F, 'fly', 'melee', 230, F.irnd(620, 880))) { e.state = 'level'; return; }
    if (e.turn) { if (begin(e, F, 'fly', 'ranged', 200)) { e.turn = false; e.side = -sgn(dx); e.state = 'aside'; } }
    else if (Math.abs(dx) < 40 && begin(e, F, 'drip', 'ranged', 90)) { e.turn = true; F.rune(e.x + e.vx * 6, F.floorAt(e.x, e.y, e.y + 200) ?? p.y, 34, { w: 20 }); }
  },
});
