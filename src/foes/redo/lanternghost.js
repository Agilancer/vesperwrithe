// The Lamplighter, remade (painted by tools/art/foes/redo/spectres/lanternghost.mjs). As it did, it hangs back with its lamp held out, swings
// the pole up and over, and the corpse-lights spill from the lamp, sink, and burn a while on the floor. New:
//   shaft   it draws the lamp in to its face, and the lamp goes out; then the light is let go all at once, one long shaft of it at the height
//           of his head. Duck; the lamp is dark a while after
//   guard   the pole stood up across it in both hands: one light blow knocks on the wood
import { own, rest, begin, set, slow, glow } from './_own.js';
const WISP = set('lanternghost', 'wisp', 8), FALL = WISP.slice(0, 4), LIE = WISP.slice(4);
// down it sinks, and burns where it comes to the floor
const sink = (s, F) => { if (s.lies) { if (--s.lies <= 0) s.dead = true; return; } const f = F.floorAt(s.x, s.y - 4, s.y + 8); if (f !== null && s.vy > 0) { s.y = f - 5; s.vx = s.vy = s.g = 0; s.lies = 50; s.frames = LIE; } };
const dark = (e, F) => { const i = F.frame(e); return (e.state === 'shaft' && ((i > 0 && i < 5) || i === 8)) || (e.state === 'swing' && i === 5); };
export default own('lanternghost', {
  ring: 'knock', fell: 'groan', lands: 'step', wide: 16, guard: { odds: 0.26, r: 58, cd: [260, 380] },
  each(e, F) { glow(e, F, e.x + e.face * 20, e.y - 34, !e.dying && !dark(e, F)); },
  ev(e, F, v, x, y) {
    if (v !== 'spill') return; F.sfx('candle');
    for (let i = 0; i < 3; i++) F.shoot(e, { x, y, vx: e.face * (0.8 + i * 0.7), vy: -1 - i * 0.3, g: 0.05, r: 4, life: 220, ghost: true, token: true, frames: FALL, dur: 5, think: sink, dmg: Math.ceil(F.st(e).atk * 0.8) });
  },
  swing(e, F) { slow(e, F, 0.85); if (F.done(e)) rest(e, F, F.irnd(100, 150)); },
  // it holds itself at the height his head is at while the lamp is dark
  shaft(e, F) { if (F.frame(e) < 4) F.fly(e, e.x, F.p.y - 1, 0.06, 1); else slow(e, F, 0.7); if (F.done(e)) rest(e, F, F.irnd(90, 140)); },
  free(e, F) {
    const p = F.p, dx = F.dx(e), d = Math.abs(dx), dy = Math.abs(F.dy(e)), s = Math.sign(e.x - p.x) || 1; F.fly(e, p.x + s * 70, p.y - 10 + Math.sin(e.t * 0.05) * 4, 0.04, 0.8); const w = Math.abs(e.vx) > 0.5 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w); F.face(e);
    if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && d > 30 && d < 92 && dy < 22 && p.onGround && begin(e, F, 'shaft', 'ranged', 200, F.irnd(520, 760))) return;
    if (d < 110 && dy < 80) begin(e, F, 'swing', 'ranged');
  },
});
