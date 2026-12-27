// What the five of the second Portents share, that are rooted where they stand (Adder Quill, Clot Rose, King Bolete, Well Wisher, Tripe Pipe): as they did, each bites at a man in reach of its neck, drawn down on itself first, and at one out
// of its reach it throws something, each its own thing. stalk(kind, S, M) puts that round what is new in each: its own move and its guard.
//   S: { toss(e, F, x, y) }     M: the table for own() (_own.js); M.start(e, F, d, dy) -> true when its new move has begun
import { own, play, rest, begin, set, puff } from './_own.js';
import { shown } from './_portents.js';
import { pays, open } from '../_beats.js';
import { portents } from '../portents.js';
export { play, rest, begin, set, puff, shown };
// the blow a warning was for: the core gives it no second one of its own
export function strike(e, F, anim) { play(e, F, anim); e.tgA = anim; e.tgAt = 0; e.tgDone = true; }
export function stalk(kind, S, M, stats = {}) {
  const [, , , , , , , REACH, COOL] = portents.find((r) => r[0] === kind);
  return own(kind, {
    ring: 'knock', fell: 'groan', lands: 'thud', wide: 18, ...M, guard: { odds: 0.28, r: 66, ...M.guard },
    init(e, F) { e.placedStill = e.noNav = true; e.esc = Infinity; e.cd = 32; Object.defineProperty(e, 'kb', { configurable: true, get: () => 0, set() {} }); if (M.init) M.init(e, F); },   // it has a root
    each(e, F) { e.liveCycle = true; e.harmless = e.state !== 'idle'; if (M.each) M.each(e, F); },   // (in a move only the blow itself hurts, never the touch of it)
    hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; if (M.hit) return M.hit(e, dmg, a, F); },
    ev(e, F, v, x, y) { if (v === 'toss') S.toss(e, F, x, y); else if (M.ev) M.ev(e, F, v, x, y); },
    cast(e, F) { if (F.done(e)) rest(e, F, COOL); },
    spit(e, F) { if (F.done(e)) rest(e, F, F.irnd(22, 42)); },
    free(e, F) {
      const p = F.p, d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e); if (e.anim !== 'idle') F.anim(e, 'idle'); if (p.dead || e.cd > 0 || !e.ground || !F.seen(e)) return;
      if (e.ncd <= 0 && dy < 24 && M.start(e, F, d)) return;
      if (dy < 24 && d <= REACH) { if (begin(e, F, 'cast', 'melee', 144)) return; } else if (d > REACH && d < 250 && dy < 90) { if (begin(e, F, 'spit', 'ranged', 144)) return; } else e.cd = 6;
    },
  }, stats, M.front ? { front: M.front } : {});
}
// what a missile of nine angles shows as it turns over in the air: put round a lobbed one
export const turning = (s, A, n) => { const th = s.think, at = (q) => { q.frames = shown(A, n, q.vx, q.vy); q.flip = q.vx < 0; }; at(s); s.think = (q, F) => { if (th) th(q, F); at(q); }; return s; };
export const DMG = (e, F, k = 0.6) => Math.ceil(F.st(e).atk * k);
