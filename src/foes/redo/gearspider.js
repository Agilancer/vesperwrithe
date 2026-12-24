// The Gear Spider, remade (painted by tools/art/foes/redo/constructs/gearspider.mjs). As it did, it scuttles up on its eight pins and leaps
// at him. New:
//   rear    near him it goes up on its hind legs, both forelegs over its head like picks, the great wheel racing; then it drives them into
//           the floor in front of it. Step back; its pins are stuck for a moment
//   guard   it folds down behind its own wheel: one light blow skids off the teeth
import { bonus } from '../_beats.js';
import { own, play, rest, begin } from './_own.js';
export default own('gearspider', {
  ring: 'clang', fell: 'clang', lands: 'clang', wide: 16, guard: { odds: 0.28, r: 60 },
  each(e) { e.harmless = e.state === 'stab' || e.state === 'rear'; },
  hit(e, dmg, a, F) { if (e.state === 'stab' && F.frame(e) >= 1) bonus(e, F, dmg, a); },
  ev(e, F, v) { if (v === 'jump') { F.jump(e, 4.2, F.clamp((F.dx(e) + (e.over ? e.face * 54 : 0)) / 34, -3.2, 3.2)); F.sfx('jump'); } },
  // every other leap is meant to go clean over him, and it turns where it lands with its picks already up
  leap(e, F) { if (F.frame(e) === 1 && e.tm < 21) { e.at--; return; } if (F.frame(e) >= 3 && e.ground) { play(e, F, 'land'); F.sfx('land'); } else if (F.done(e)) rest(e, F, F.irnd(24, 44)); },
  land(e, F) { if (F.done(e)) { const d = Math.abs(F.dx(e)), again = e.over && d < 58 && Math.abs(F.dy(e)) < 16; rest(e, F, F.irnd(16, 34)); if (again) begin(e, F, 'rear', 'melee', 160, F.irnd(320, 460)); } },
  rear(e, F) { if (F.done(e)) play(e, F, 'stab'); },
  stab(e, F) { if (F.frame(e) === 2 && e.tm < 34) e.at--; if (F.done(e)) rest(e, F, F.irnd(36, 60)); },   // its pins are fast in the floor a while
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d < 46 && dy < 16 && F.p.onGround && begin(e, F, 'rear', 'melee', 160, F.irnd(420, 620))) return;
    if (e.cd <= 0 && d < 110 && dy < 60 && F.seen(e) && begin(e, F, 'leap')) { e.over = d < 40 || !e.over; return; }
    if (d > 30 && F.walk(e, 1.33)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
