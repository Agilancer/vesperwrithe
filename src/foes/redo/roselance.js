// The Roselance, remade (painted by tools/art/foes/redo/vigil/roselance.mjs): a rose with one eye to it, and a lance. As it did: it opens, all at once, in his face; it couches the lance and runs it at his chest, or, low, at his ankles. New:
//   plant, vault, drop, dizzy, gather   it sets the lance in the floor, and bends it, and is over: root and all, up, and down on the place that is marked, lance first. Step off the mark. It has come down on its face, and what he gets to it then tells double
//   guard                               a bud, with its sepals shut
import { sentry, play, rest, begin, lane } from './_sentry.js';
const HIGH = 156, T = 36;   // the room it wants over it, and how long it is in the air
const PETALS = ['#d46a8c', '#8a2c58', '#e4bb68'];
export default sentry('roselance', { drill: { bloom: 72, lance: 99 }, speed: 1, cool: 1.1 }, {
  ring: 'knock', fell: 'squeal', lands: 'thud', wide: 16, each(e) { e.harmless = /^(vault|drop|spent|gather)$/.test(e.state); },
  start: (e, F, d) => d > 56 && d < 190 && lane(e, F) && !F.solid(e.x, e.y - HIGH) && !F.solid(F.p.x, e.y - HIGH) && !F.solid((e.x + F.p.x) / 2, e.y - HIGH) && begin(e, F, 'plant', 'melee', 260, F.irnd(440, 660)),
  plant(e, F) {
    if (F.frame(e) < 3) F.face(e); if (!F.done(e)) return;
    const p = F.p, x = p.x + F.clamp((p.vx || 0) * 10, -20, 20); e.x0 = e.x; e.tx = e.x + e.face * F.clamp((x - e.x) * e.face, 50, 200);
    while (Math.abs(e.tx - e.x) > 50 && (F.floorAt(e.tx, e.y - 4, e.y + 4) === null || F.wallAt(e.tx, e.y, F.st(e).w, 60) || F.solid(e.tx, e.y - HIGH))) e.tx -= e.face * 6;
    F.rune(e.tx, e.y, T + 1, { w: 30 }); F.debris(e.x + e.face * 30, e.y - 2, 4, ['#8c7c60', '#64524c']); play(e, F, 'vault');
  },
  vault(e, F) { const u = Math.min(1, e.tm / (T - 5)), x = e.x0 + (e.tx - e.x0) * u * u * (3 - 2 * u);   // (slow off the ground: the point of the lance is still in the floor)
    e.straight = true; F.step(e, x - e.x); e.straight = false; if ((e.tm & 3) === 1 && e.tm < 24) F.afterimage(e); if (e.tm >= T) { F.shake(3); F.sfx('thud'); F.debris(e.x, e.y - 4, 8, PETALS); F.spawnFx('dust', e.x - 12, e.y); F.spawnFx('dust', e.x + 12, e.y); play(e, F, 'drop'); } },
  drop(e, F) { if (F.done(e)) { F.releaseToken(e); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 16, e.y); play(e, F, 'dizzy', 'spent'); } },
  spent(e, F) { if (e.tm > 70) play(e, F, 'gather'); },
  gather(e, F) { if (F.done(e)) rest(e, F, F.irnd(20, 36)); },
});
