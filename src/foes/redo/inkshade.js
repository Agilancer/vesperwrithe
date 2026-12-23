// The Phantom Scribe, remade (painted by tools/art/foes/redo/spectres/inkshade.mjs). As it did, it keeps to a corner of the room, dips its pen
// and flicks three blots at him, and where one lands it spreads in a pool that hurts to stand in. New:
//   strike  it lets go of the pen, and the pen writes by itself, out across the air at the height of his face; and when the line is written
//           the scribe strikes it out, all of it at once. Duck under the line, or be past the end of it
//   guard   a sheet of vellum held up before it: one light blow goes into the page
import { own, rest, begin, set, slow, hover } from './_own.js';
const INK = set('inkshade', 'ink', 3), POOL = set('inkshade', 'pool', 6);
function blot(s, F) { const e = s.from; if (!e || s.t > s.life) return; const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null) return; F.sfx('squelch'); F.shoot(e, { x: s.x, y: f - 6, vx: 0, vy: 0, r: 6, ghost: true, pierce: true, token: true, frames: POOL, dur: 8, life: 47, dmg: Math.ceil(s.dmg * 0.6) }); }
export default own('inkshade', {
  ring: 'step', fell: 'groan', lands: 'squelch', wide: 18, guard: { odds: 0.3, r: 58, cd: [240, 360] },
  each(e) { e.harmless = e.state === 'strike'; },
  ev(e, F, v, x, y) {
    if (v !== 'ink') return; F.sfx('swing'); const p = F.p;
    for (let i = 0; i < 3; i++) { const t = 34 + i * 7; F.shoot(e, { x, y, vx: F.clamp((p.x + (i - 1) * 20 - x) / t, -3.4, 3.4), vy: (p.y - y) / t - 0.07 * t, g: 0.14, r: 3, life: 160, token: true, frames: INK, dur: 4, dmg: Math.ceil(F.st(e).atk * 0.7), onEnd: blot }); }
  },
  flick(e, F) { slow(e, F, 0.85); if (F.done(e)) rest(e, F, F.irnd(90, 140)); },
  // it comes level with him to write, and then it is still
  strike(e, F) { e.vx *= 0.8; if (F.frame(e) < 2 && e.at < 14) { e.vy = F.clamp(((e.goal ?? e.y) - e.y) * 0.16, -2, 2); F.move(e); } else slow(e, F, 0.6); if (F.done(e)) rest(e, F, F.irnd(80, 130)); },
  free(e, F) {
    const p = F.p, d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); hover(e, F, e.ncd <= 0 && e.cd < 40 ? 82 : 110, 20, 0.04, 0.8);   // it drifts in when it has a line to write
    if (e.cd > 0 || !F.seen(e, 4)) return;
    if (e.ncd <= 0 && d > 30 && d < 96 && dy < 26 && p.onGround && !F.solid(e.x, p.y - 4) && begin(e, F, 'strike', 'ranged', 220, F.irnd(480, 720))) { e.goal = p.y; return; }
    if (d < 200) begin(e, F, 'flick', 'ranged');
  },
});
