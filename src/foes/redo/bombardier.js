// The Bombardier Beetle, remade (painted by tools/art/foes/redo/insects/bombardier.mjs). As it did, it turns its back on him, cocks its rear up and fires three boiling gobs over at him, far, near and between,
// each of which scalds the floor where it comes down; at one who is close it lets all of it go at once behind it; and then it takes to its legs. New:
//   brace   it faces him, digs all its feet in, and does not let it out; and then it does, and goes with it, head first along the floor. Leap it, or be off its line. It sits on its smoking end after
//   guard   everything drawn in under the cases: one light blow is lost on them
import { own, play, rest, begin, set, sgn } from './_own.js';
import { pays, open } from '../_beats.js';
const GOB = set('bombardier', 'gob', 3), SCALD = set('bombardier', 'scald', 4), OFF = [38, -38, 0];
const clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
const away = (e, F) => { e.face = -sgn(F.dx(e)) || e.face; };
// a boiling patch on the floor: it hurts him if he stands in it, for a little while
function scald(s, F) {
  const f = F.floorAt(s.x, s.y - 10, s.y + 20); if (f === null) return; const e = s.from, dmg = Math.ceil(F.st(e).atk * 0.6); F.sfx('hiss');
  F.shoot(e, { x: s.x, y: f - 4, frames: SCALD, dur: 5, r: -99, dmg: 0, life: 100, token: true, ghost: true, pierce: true, think: (q) => { const p = F.p; if (q.t % 16 === 0 && !p.dead && Math.abs(p.x - q.x) < 14 && p.y > q.y - 2 && p.y < q.y + 10) F.hurt(dmg, q.x); } });
}
export default own('bombardier', {
  ring: 'tick', fell: 'squeal', lands: 'thud', wide: 14, guard: { odds: 0.28, r: 58 }, steady: (e) => e.state === 'rocket',
  each(e) { e.liveCycle = true; e.harmless = /^(attack|blast|scurry|brace|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v !== 'gob') return; const p = F.p, k = e.shots9 = ((e.shots9 ?? -1) + 1) % 3, off = OFF[k], T = F.clamp(Math.abs(p.x + off - x) / 3, 26, 54) + (k === 2 ? 8 : 0);
    F.mortar(e, { x, y, time: T, off, lead: k === 2 ? 0.5 : 0.1, g: 0.2, w: 22, frames: GOB, dur: 4, r: 5, onEnd: scald });
  },
  attack(e, F) { if (e.tm < 3) { away(e, F); e.shots9 = -1; } if (F.done(e)) { away(e, F); play(e, F, 'scurry'); } },
  blast(e, F) { if (e.tm < 3) away(e, F); if (F.done(e)) { F.releaseToken(e); away(e, F); play(e, F, 'scurry'); } },
  // (never off the screen: he must see where it is while its shot comes down)
  scurry(e, F) { if (e.tm > 26 || !F.seen(e, -20) || !F.walk(e, 2.1)) rest(e, F, F.irnd(44, 70)); },
  brace(e, F) { if (F.done(e)) { e.gone = 0; play(e, F, 'rocket'); F.shake(2); for (let i = 1; i < 4; i++) F.spawnFx('dust', e.x - e.face * i * 12, e.y); } },
  rocket(e, F) {
    e.kb = 0; e.gone += 4.4; const past = (e.x - F.p.x) * e.face;
    if (!F.walk(e, 4.4) || e.gone > 190 || past > 50) { F.releaseToken(e); play(e, F, 'spent'); F.sfx('thud'); F.spawnFx('dust', e.x - e.face * 26, e.y); }
  },
  spent(e, F) { if (e.tm > 54) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && F.seen(e, -8)) {
      if (d < 54 && dy < 40) { if (begin(e, F, 'blast', 'melee')) return; }
      else if (e.ncd <= 0 && d > 60 && d < 150 && dy < 16 && begin(e, F, 'brace', 'melee', 220, F.irnd(420, 640))) return;
      else if (d < 230 && begin(e, F, 'attack', 'ranged', 200)) return;
    }
    clip(e, F, d > 100 && F.walk(e, F.st(e).speed || 0.8) ? 'walk' : 'idle');
  },
});
