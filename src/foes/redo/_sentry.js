// The sentries of the Red Vigil that are no knights (../vigil.js, ../vigil_roster.js), remade: how each of them keeps its post, as it always did. It stands to a beat of a hundred and twenty-two pixels round the place it was set at, follows him off it for
// four seconds after a blow (his or its own), and walks home when it is led off and left; it goes back out of the way of a blade, and a blow goes through it as it does; it has two blows of its own, turn about, and reels no oftener than once in a second
// and a half. The core's second blows (`turns`, ../vigil.js) run on those two clips, which hold wind-up, blow and rest in one.
//   sentry(kind, S, M, stats)   S { drill: { clip: how far off it may be for it }, ranged: the one of them that is let go from afar, speed, cool: how much longer it rests after one of them, breath: and after it has gone back out of the way, lap [lo, hi] before it does its new move again, and near: how near it comes }
//   M is the table for own() (_own.js); M.start(e, F, d, dy) -> true when its new move has begun
//   M.far(e, F, d, dy) -> true when it has set off on a run at him from farther off, before either of the two is thought of
import { own, play, rest, begin, FREE } from './_own.js';
import { pays, open } from '../_beats.js';
import { vigil } from '../vigil_roster.js';
export { play, rest, begin, set, puff } from './_own.js';
export { lane } from '../_beats.js';
const BEAT = 122;
const room = (e, F) => { const w = F.st(e).w, x = e.x - 44 * e.face; return !F.wallAt(x, e.y, w, 36) && F.floorAt(x, e.y - 4, e.y + 4) !== null; };
export function sentry(kind, S, M, stats = {}) {
  const cool = (S.cool || 1) * vigil.find((k) => k.id === kind).cool, drill = Object.keys(S.drill), blows = Object.fromEntries(drill.map((n) => [n, (e, F) => { if (F.done(e)) rest(e, F, cool); }]));
  return own(kind, {
    ring: 'clang', fell: 'groan', lands: 'slam', wide: 22, ...blows, ...M, guard: { odds: 0.26, r: 74, cd: [260, 380], ...M.guard },
    init(e, F) { e.home = e.x; e.esc = Infinity; e.cd = 24; e.evade = 65; e.turn = 0; e.loose = 0; e.anchored = true; e.ncd = F.irnd(150, 320); if (M.init) M.init(e, F); },
    each(e, F) { e.liveCycle = true; if (e.evade > 0) e.evade--; if (M.each) M.each(e, F); },
    hit(e, dmg, a, F) { if (e.state === 'shy' && (F.frame(e) === 1 || F.frame(e) === 2)) return false; e.loose = e.t + 240; if (M.hit) { const r = M.hit(e, dmg, a, F); if (r !== undefined) return r; } pays(e, F, dmg, a); if (open(e)) return true; },
    steady: (e) => e.state !== 'guard' && (!FREE[e.state] || e.t < (e.stag || 0)),
    shaken(e, F) { e.stag = e.t + 88; if (M.shaken) M.shaken(e, F); },
    shy(e, F) { if ((e.tm & 3) === 1 && F.frame(e) > 0 && F.frame(e) < 3) F.afterimage(e); if (F.done(e)) rest(e, F, S.breath || 5); },
    free(e, F) {
      if (!e.ground) return; const p = F.p, d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), stand = () => { if (e.anim !== 'idle') F.anim(e, 'idle'); }, walk = () => { if (e.stuckT > e.t) return stand(); if (F.walk(e, S.speed)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else { e.stuckT = e.t + 24; stand(); } };
      if (dy > 112 || !F.seen(e, 38)) return stand();
      // led off its beat and left there, it goes back to it
      if (Math.abs(e.x - e.home) > BEAT && d > 150 && e.t > e.loose) { e.face = Math.sign(e.home - e.x) || 1; return walk(); }
      F.face(e);
      if (!e.evade && d < 72 && (p.atk || d < F.st(e).w + 17) && room(e, F)) { play(e, F, 'shy'); e.evade = 145; F.spawnFx('dust', e.x, e.y); F.sfx('swing'); return; }
      if (e.cd <= 0 && F.seen(e)) {
        if (e.ncd <= 0 && dy < 20 && p.onGround && M.start(e, F, d, dy)) { e.loose = e.t + 240; return; }
        if (M.far && M.far(e, F, d, dy)) { e.loose = e.t + 240; return; }
        const n = drill[e.turn % drill.length], far = S.ranged === n; if (dy < 58 && d <= S.drill[n]) { if (begin(e, F, n, far ? 'ranged' : 'melee', 160)) { e.turn++; e.loose = e.t + 240; return; } }
      }
      const reach = S.drill[drill[e.turn % drill.length]]; if (d > Math.min(reach - 8, 60) && dy < 66 && d < 295 && ((e.x - e.home) * e.face < BEAT || e.t < e.loose)) walk(); else stand();
    },
  }, stats);
}
