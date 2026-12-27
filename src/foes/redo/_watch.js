// The sentries of the Red Vigil who go in full harness (../vigil.js, ../vigil_roster.js; painted by tools/art/foes/redo/vigil/ on the red line's
// bones), remade: how each of them keeps his post, as he always did (./_sentry.js has it for those that are no men). He stands to a beat of a hundred
// and twenty-two pixels round the place he was set at, follows off it for four seconds after a blow (his or yours), and walks home when he is led off
// and left; he goes back out of the way of a blade, and a blow goes through him as he does; and he has three blows that he goes through in their order.
// The core's second blows (`turns`, ../vigil.js) run on those. To that each has one thing more, now and then, and a guard of his own.
//   watch(kind, S, B)   S { drill: { clip: how far off he may be for it }, cool: how much longer he rests than he did, breath: and after he has gone back out of the way, near: how near he comes, far: the least room his new move wants }
//   B is the table for soldier() (./_soldiery.js); B.start(e, F, d, dy) -> true when his new move has begun
import { soldier, play, rest, close, swungAt, guard, whole, FREE, sgn } from './_soldiery.js';
import { pays, open } from '../_beats.js';
import { vigil } from '../vigil_roster.js';
export { play, rest, whole, swungAt, sgn, set, dmgOf, force, level } from './_soldiery.js';
const BEAT = 122, room = (e, F) => { const w = F.st(e).w, x = e.x - 44 * e.face; return !F.wallAt(x, e.y, w, 36) && F.floorAt(x, e.y - 4, e.y + 4) !== null; };
export function watch(kind, S, B, stats = {}) {
  const K = vigil.find((k) => k.id === kind), drill = Object.keys(S.drill), cool = Math.round((S.cool || 1) * K.cool);
  const M = soldier(kind, {
    poise: 0.24, guard: [46, 62], gcd: [240, 360], dmg: {}, raise: (e, F) => swungAt(e, F, S.odds ?? 0.32, 92), turned(e) { if (e.gn >= 2) e.gu = Math.min(e.gu, e.t + 9); },
    shy(e, F) { if ((e.t & 3) === 1 && F.frame(e) > 0 && F.frame(e) < 4) F.afterimage(e); if (F.done(e)) { rest(e, F, e.keen ? 2 : Math.max(e.cd, S.breath || 6)); e.keen = 0; } },
    spent(e, F) { if (F.done(e)) rest(e, F, Math.max(e.cd, 10)); },
    ...B, cd: [cool, cool + 12],
    init(e, F) { e.home = e.x; e.esc = Infinity; e.anchored = true; e.evade = 65; e.turn = 0; e.loose = 0; if (B.init) B.init(e, F); },
    each(e, F) { if (e.evade > 0) e.evade--; if (e.ncd <= 0 && e.t < 30) e.ncd = 150; if (B.each) B.each(e, F); },
    ev(e, F, v, x, y) { if (v === 'again') { e.hd = false; return true; } if (v === 'fell') { if (F.seen(e, 20)) { F.shake(2); F.spawnFx('dust', x, y); F.sfx('thud'); } return true; } return B.ev ? B.ev(e, F, v, x, y) : false; },
    free(e, F, T) {
      if (!e.ground) return; const p = F.p, d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), stand = () => { if (e.state !== 'idle') rest(e, F); };
      if (dy > 112 || !F.seen(e, 38)) return stand();
      // led off his beat and left there, he goes back to it
      if (Math.abs(e.x - e.home) > BEAT && d > 150 && e.t > e.loose) { const s = Math.sign(e.home - e.x) || 1; if (e.bump) { e.bump = 0; e.wait = 24; stand(); } if (e.wait > 0) { e.wait--; return; } e.face = s; if (e.state !== 'walk') play(e, F, 'walk'); return; }
      if (!e.evade && d < 72 && (p.atk || d < F.st(e).w + 17) && room(e, F)) { F.face(e); if (play(e, F, 'shy')) { e.evade = 145; F.spawnFx('dust', e.x, e.y); F.sfx('swing'); return; } }
      if (e.gcd <= 0 && dy < 40 && T.raise(e, F, d) && guard(e, F, T)) return;
      if (e.cd <= 0 && F.seen(e)) {
        // (S.far: what he has in mind wants room, and he makes it: back, and then at once)
        if (S.far && e.ncd <= 0 && d < S.far && d > S.far - 42 && !e.evade && dy < 20 && room(e, F)) { F.face(e); if (play(e, F, 'shy')) { e.evade = 145; e.keen = 1; F.spawnFx('dust', e.x, e.y); F.sfx('swing'); return; } }
        if (e.ncd <= 0 && dy < 20 && p.onGround && B.start(e, F, d, dy)) { e.loose = e.t + 240; e.cd = F.irnd(cool, cool + 12); return; }
        const n = drill[e.turn % drill.length]; if (dy < 58 && d <= S.drill[n]) { F.face(e); if (play(e, F, n)) { e.turn++; e.loose = e.t + 240; e.cd = F.irnd(cool, cool + 12); return; } }
      }
      const near = Math.min(S.drill[drill[e.turn % drill.length]] - 8, S.near || 60);
      if (d > near && dy < 66 && d < 295 && ((e.x - e.home) * sgn(F.dx(e)) < BEAT || e.t < e.loose)) { close(e, F, near - 4); e.want = 0; } else { stand(); F.face(e); }
    },
  }, stats);
  return { ...M, hit(e, dmg, a = {}, F) { if (e.state === 'shy' && F.frame(e) >= 1 && F.frame(e) <= 3) return false; e.loose = e.t + 240; if (open(e)) { pays(e, F, dmg, a); return true; } return M.hit(e, dmg, a, F); }, think(e, F) { M.think(e, F); e.harmless = open(e) || !!(B.over && B.over(e, F)); } };
}
void [FREE, whole];
