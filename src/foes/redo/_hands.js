// The five workmen of the Unquiet Wake (the Glass Lung, the Gutspool, the Hive Sexton, the Toll Husk, the Brineclaw; painted by tools/art/foes/redo/wake0/ to wake3/), and what is one with all of them: as they did, each keeps
// to his post, comes on at a dead man's walk, and from as far off as his tool reaches does what he did (`attack`). New to each is one move (o.move) and one guard. After his own move he is `spent`: he hurts nobody and what he gets tells double.
//   o { peck how far his old blow reaches, gap how near he comes, pace his walk (0.6), leash how far he leaves his post before he has been struck (100), lag [lo, hi] his rest after a blow, move, from, to how far off he may be for it, lap [lo, hi] before he does it again, road how much level floor it wants, kind of token }
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
export { play, rest, begin, set, puff } from './_own.js';
// a level floor as far as `far` px before him, and no wall in it
export const road = (e, F, far) => { const s = Math.sign(F.dx(e)) || e.face; for (let k = 18; k <= far; k += 18) { const x = e.x + s * k, f = F.floorAt(x, e.y - 8, e.y + 8); if (f === null || Math.abs(f - e.y) > 2 || F.solid(x, e.y - 12) || F.solid(x, e.y - 34)) return false; } return true; };
// a thing that goes along the floor: over at a wall or an edge
export const along = (s, F) => { const d = Math.sign(s.vx), f = F.floorAt(s.x + d * 6, s.y - 1, s.y + 22); if (f === null || F.solid(s.x + d * 10, s.y - 6)) s.dead = true; else s.y = f - 9; };
export const hand = (kind, o, B = {}, stats = {}) => own(kind, {
  wide: 16, fell: 'groan', lands: 'thud', guard: { odds: 0.28, r: 68 },
  each(e, F) { e.liveCycle = true; e.harmless = open(e); if (B.tick) B.tick(e, F); },
  hit(e, dmg, a, F) { e.stung = true; pays(e, F, dmg, a); if (open(e)) return true; },
  attack(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) rest(e, F, F.irnd(...o.lag)); },
  [o.move](e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > (o.tired || 72)) rest(e, F, F.irnd(18, 36)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && dy < 30 && F.seen(e)) {
      if (e.ncd <= 0 && d >= o.from && d < o.to && dy < 14) { if (o.road && !road(e, F, o.road)) e.ncd = 40; else if (begin(e, F, o.move, o.kind || 'melee', 240, F.irnd(...o.lap))) return; }
      if (d < o.peck && begin(e, F, 'attack', o.old || 'melee')) return;
    }
    if (d > o.gap && d < 312 && dy < 90 && (e.x - e.home) * e.face < (e.stung ? 260 : o.leash || 100) && F.walk(e, o.pace || 0.6)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  }, ...B, init(e, F) { e.home = e.x; e.cd = 32; if (B.init) B.init(e, F); } }, stats, { turns: false });
