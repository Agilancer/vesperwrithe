// The Fettered Soul, remade (painted by tools/art/foes/redo/spectres/fettered.mjs). As it did, it drifts to the length of its chain from
// him, swings the ball about its head and lets it out at him. New:
//   haul    it sinks, the ball lying out behind it at the end of the chain; then it hauls the whole of it through along the floor. Jump it
//   guard   the chain drawn tight between its fists before its face: one light blow rings on it
import { own, rest, begin, slow } from './_own.js';
const SPARK = ['#5d6c88', '#93a3b8', '#dfe8ff'];
export default own('fettered', {
  ring: 'clang', fell: 'clank', lands: 'clang', wide: 18, guard: { odds: 0.28, r: 64, cd: [240, 340] },
  each(e, F) { e.straight = e.state === 'haul' && F.frame(e) > 0; },
  ev(e, F, v) { if (v === 'drag') { F.shake(2); for (const d of [24, 40, 56]) F.debris(e.x + e.face * d, e.y - 3, 2, SPARK); } else if (v === 'rung') F.debris(e.x + e.face * 18, e.y - 30, 4, SPARK); },
  lash(e, F) { slow(e, F, 0.85); if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  // it goes down to the floor he stands on for it
  haul(e, F) { if (e.hd && !e.drawn) { e.drawn = 1; const p = F.p; if (!p.dead) p.vx = -e.face * 4; F.sfx('chainrun'); } const f = F.floorAt(e.x, e.y - 6, e.y + 26); e.vx *= 0.8; e.vy = f === null ? e.vy * 0.8 : (f - 1 - e.y) * 0.2; F.move(e); if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const p = F.p, d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), s = Math.sign(e.x - p.x) || 1; const up = e.cd <= 0; F.fly(e, p.x + s * 40, p.y - 2, up ? 0.07 : 0.03, up ? 1.7 : 0.6);   // ready, it comes down on him with its irons dragging
    const w = Math.abs(e.vx) > 0.5 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w); F.face(e);
    if ((e.t & 63) === 0 && F.seen(e)) F.sfx('tick'); if (e.cd > 0) return;
    if (e.ncd <= 0 && d < 58 && dy < 14 && p.onGround && F.floorAt(e.x, e.y - 6, e.y + 26) !== null && begin(e, F, 'haul', 'melee', 190, F.irnd(300, 440))) { e.drawn = 0; return; }   // caught by it, he is hauled in: jump the chain
    if (d < 64 && dy < 30 && begin(e, F, 'lash')) return;
  },
});
