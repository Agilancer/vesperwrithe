// The Bone Cantor, remade (painted by tools/art/foes/redo/bones/bonecantor.mjs). As it did, it goes in procession at a distance, lifts its bell
// and rings it, and three grave-lights rise off it and hunt him. New:
//   psalm   it throws its arms wide, the bell out behind it, its head back; and then it beats the time, high, low and high, and at each beat
//           a note goes out flat at the height of his head or along the floor: duck, jump, duck
//   guard   its mantle swept round before it to the eyes: one light blow is lost in the feathers. The dead have no patience with holy things
import { own, rest, begin, set } from './_own.js';
const NOTE = set('bonecantor', 'note', 6), LIGHT = set('bonecantor', 'soul', 4);
export default own('bonecantor', {
  ring: 'step', fell: 'knock', lands: 'knock', wide: 22, guard: { odds: 0.32, r: 58 },
  ev(e, F, v, x, y) {
    const atk = F.st(e).atk;
    if (v === 'soul') { F.sfx('cast'); for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + (k - 1) * 0.9; F.shoot(e, { x, y, vx: Math.cos(a) * 1.6 + e.face * 0.4, vy: Math.sin(a) * 1.6, r: 4, ghost: true, home: 0.045 + k * 0.01, life: 200 + k * 30, parry: true, token: true, frames: LIGHT, dur: 5, dmg: Math.ceil(atk * 0.8) }); } return; }
    F.sfx('toll'); F.shoot(e, { x, y, vx: e.face * 2.6, vy: 0, r: 5, life: 110, parry: true, token: true, frames: NOTE, dur: 4, flip: e.face < 0, dmg: Math.ceil(atk * 0.7) });
  },
  cast(e, F) { const i = F.frame(e); if (i >= 2 && i < 6 && (e.at & 7) === 0) F.sfx('candle'); if (F.done(e)) rest(e, F, F.irnd(140, 200)); },
  psalm(e, F) { if (F.done(e)) rest(e, F, F.irnd(100, 150)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 50 && d < 190 && dy < 20 && F.seen(e) && begin(e, F, 'psalm', 'ranged', 260, F.irnd(520, 780))) return;
    if (e.cd <= 0 && d < 240 && F.seen(e) && begin(e, F, 'cast', 'ranged')) return;
    const go = d < 90 ? -1 : d > 170 ? 1 : 0; if (go && !F.step(e, e.face * go * F.st(e).spd)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
