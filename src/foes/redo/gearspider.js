// The Gear Spider, remade (painted by tools/art/foes/redo/constructs/gearspider.mjs). As it did, it scuttles up on its eight pins and leaps
// at him. New:
//   rear    near him it goes up on its hind legs, both forelegs over its head like picks, the great wheel racing; then it drives them into
//           the floor in front of it. Step back; its pins are stuck for a moment
//   guard   it folds down behind its own wheel: one light blow skids off the teeth
import { own, play, rest, begin } from './_own.js';
export default own('gearspider', {
  ring: 'clang', fell: 'clang', lands: 'clang', wide: 16, guard: { odds: 0.28, r: 60 },
  each(e) { e.harmless = e.state === 'stab'; },
  ev(e, F, v) { if (v === 'jump') { F.jump(e, 4.2, F.clamp(F.dx(e) / 34, -3.2, 3.2)); F.sfx('jump'); } },
  leap(e, F) { if (F.frame(e) >= 3 && e.ground) { play(e, F, 'land'); F.sfx('land'); } else if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  land(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  rear(e, F) { if (F.done(e)) play(e, F, 'stab'); },
  stab(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d < 46 && dy < 16 && F.p.onGround && begin(e, F, 'rear', 'melee', 160, F.irnd(420, 620))) return;
    if (e.cd <= 0 && d > 36 && d < 110 && dy < 60 && F.seen(e) && begin(e, F, 'leap')) return;
    if (d > 30 && F.walk(e, 1.33)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
