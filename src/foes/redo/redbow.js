// The Red Crossbowman, remade (painted by tools/art/foes/redo/soldiery/redbow.mjs). He keeps his distance and kneels to shoot.
//   attack     down on one knee, the stock at his cheek, a light on the bolt's head, held; loosed flat at your breast. Jump
//              it, or strike it down
//   span       and then the bow is empty: its nose on the flags, his foot in the stirrup, his back bent over it. Go in now
// and two things of his own:
//   attacklow  from the same knee, the bow's nose brought down to the flags: the bolt skims them at your ankles. Jump it
//   guard      swung at, he may turn that one round shoulder to you behind the bow; it takes a light blow, and then he steps back
// He looses only at what he can see and has a clear way to, and never from off the screen.
import { soldier, play, rest, force, close, level, swungAt, guard, dmgOf, set, drawAngled, clear, nose, sgn } from './_soldiery.js';
const BOLT = set('redbow', 'bolt', 16), V = 5.2;
const way = (e, F, up = 30) => { const x = e.x + e.face * 30, y = e.y - 34, dx = F.p.x - x, dy = F.p.y - up - y, d = Math.hypot(dx, dy) || 1; return [x, y, (dx / d) * V, (dy / d) * V]; };
const sees = (e, F) => clear(F, ...way(e, F), 0);
// for a bolt along the floor: one floor, whole, and nothing on it, from him to a step past you
const flags = (e, F) => { if (!F.p.onGround || Math.abs(F.dy(e)) > 5) return false; const s = sgn(F.dx(e)), n = Math.abs(F.dx(e)) + 12; for (let d = 8; d <= n; d += 8) { const x = e.x + s * d, f = F.floorAt(x, e.y - 6, e.y + 6); if (f === null || Math.abs(f - e.y) > 2 || F.solid(x, e.y - 6)) return false; } return true; };
const off = (e, F) => { if (F.disengage(e, false)) return; e.face = -sgn(F.dx(e)); if (play(e, F, 'walk', 'flee')) e.fleeT = F.irnd(28, 50); };
export default soldier('redbow', {
  poise: 0.1, cd: [90, 130], guard: [34, 48], gcd: [220, 340], dmg: {},
  init(e) { e.cornered = 0; e.fleeT = 0; },
  turned(e) { e.gu = Math.min(e.gu, e.t + 8); },
  free(e, F, B) {
    if (!F.aware(e)) { if (e.state !== 'idle') rest(e, F); return; }
    const adx = Math.abs(F.dx(e)); if (e.gcd <= 0 && swungAt(e, F, 0.45, 60) && guard(e, F, B)) return;
    if (adx < 80 && !(e.cornered > 0)) { off(e, F); return; }
    const see = adx <= 230 && level(e, F, 120, 80) && sees(e, F);
    if (adx > 230 || (!see && adx > 100 && e.cd <= 0)) { close(e, F, adx > 230 ? 220 : 90); e.want = 0; return; }
    if (e.state === 'walk') rest(e, F); F.face(e); e.want = 0;
    if (e.cd > 0 || !see || !F.seen(e, -10)) return;
    const low = e.ncd <= 0 && flags(e, F); if (!play(e, F, low ? 'attacklow' : 'attack')) return; e.cd = F.irnd(90, 130); if (low) e.ncd = F.irnd(260, 420);
  },
  each(e) { if (e.cornered > 0) e.cornered--; },
  flee(e, F) { if (e.t % 5 === 0) e.at--; if (e.bump || --e.fleeT <= 0) { if (e.bump) e.cornered = 60; F.face(e); rest(e, F, Math.min(e.cd, 12)); } },
  attack(e, F) { if (F.done(e)) force(e, F, 'span'); }, attacklow(e, F) { if (F.done(e)) force(e, F, 'span'); },
  ev(e, F, v, x, y) {
    if (v === 'bolt' || v === 'skim') { if (!F.seen(e, 0)) return true; const low = v === 'skim'; if (low) y = e.y - 5; x = nose(e, F, x, y); const dx = F.p.x - x, dy = F.p.y - 30 - y, d = Math.hypot(dx, dy) || 1, on = dx * e.face > 0;
      F.shoot(e, { x, y, vx: low || !on ? e.face * V : (dx / d) * V, vy: low || !on ? 0 : (dy / d) * V, g: 0, r: 3, set: BOLT, draw: drawAngled, stick: 90, parry: true, life: 200, dmg: dmgOf(e, F, low ? 0.8 : 1) }); F.sfx('shot'); return true; }
    if (v === 'kneel') { F.sfx('step'); return true; } if (v === 'nut') { if (F.seen(e, 20)) F.sfx('knock'); return true; } return false;
  },
});
