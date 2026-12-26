// The five birds on foot of the Portents (Choir Dodo, Fleam Heron, Gallows Ibis, Key Strider, Velvet Fan; painted by tools/art/foes/redo/portent5/), and what is one with all of them: they
// walk up to him with their heads held still, strike once with the bill (`attack`, the old blow: drawn back, and out), and have each one move of its own (o.move) and one guard. After its own move a bird
// is limp (spent, dazed), hurts nobody, and pays double. The core's own second blows (`turns` in ../portents.js) run on the clip `attack`.
// The five four-footed Portents (Briar Hart, Fen Lynx, Pall Steed, Salt Bison, Shiver Hare; painted by tools/art/foes/redo/portent4/) live by the same table.
//   o { peck how near for the bill, gap how near it comes, lag [lo, hi] its rest after a blow, move, from, to how far off he may be for it, kind of token, lap [lo, hi] before it may do it again }
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
export { play, rest, set, puff } from './_own.js';
export const wader = (kind, o, B) => own(kind, {
  ring: 'step', fell: 'caw', lands: 'thud', wide: 14, guard: { odds: 0.28, r: 58 },
  each(e) { e.liveCycle = true; e.harmless = open(e); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(...o.lag)); },
  [o.move](e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), v = o.speed || F.st(e).speed || 1; if (!e.ground) return; F.face(e);
    // too near for its own move, and that one due: a few steps back for room, and only a few; not into a wall
    const due = e.ncd <= 0 && d < o.from && dy < 14 && (e.bk || 0) < 80;
    if (e.cd <= 0) {
      if (e.ncd <= 0 && d >= o.from && d < o.to && dy < 14 && F.seen(e) && begin(e, F, o.move, o.kind || 'melee', 220, F.irnd(...o.lap))) { e.bk = 0; return; }
      if (!due && d < o.peck && dy < 26 && begin(e, F, 'attack')) return;
    }
    if (due && e.cd < 50) { e.bk = (e.bk || 0) + 1; if (F.step(e, -e.face * v)) e.bk = 80; if (e.bk >= 80) { e.bk = 0; e.ncd = F.irnd(120, 200); } if (e.anim !== 'walk') F.anim(e, 'walk'); return; }
    if (d > o.gap && F.walk(e, v)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  }, ...B });
