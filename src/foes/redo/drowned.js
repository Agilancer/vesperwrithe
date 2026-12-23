// The Drowned, remade (painted by tools/art/foes/redo/citydead/drowned.mjs). As it did, it wades at him with its arms out, lifts both over
// its head and brings them down. New:
//   wave    a little way off it goes down like a swimmer on the edge, both arms back; then it throws the water at him: one low wave along the
//           floor. Jump it
//   guard   it draws its weed round before it like a curtain and stands behind it: one light blow is lost in the wet of it
import { own, rest, begin, set } from './_own.js';
const SURF = set('drowned', 'surf', 6), WET = ['#30608e', '#5290b0', '#94c6d6'];
// it runs along the floor it was thrown on, and is gone where that ends
const roll = (s, F) => { s.frames = [SURF[s.t < 4 ? 0 : s.t < 8 ? 1 : s.t > s.life - 5 ? 5 : s.t > s.life - 10 ? 4 : 2 + ((s.t >> 2) & 1)]]; if (s.t % 5 === 0) F.debris(s.x - Math.sign(s.vx) * 8, s.y + 3, 1, WET); if (F.floorAt(s.x + Math.sign(s.vx) * 8, s.y - 4, s.y + 14) === null) s.life = Math.min(s.life, s.t + 5); };
export default own('drowned', {
  poise: 0.2, ring: 'squelch', fell: 'groan', lands: 'squelch', wide: 18, guard: { odds: 0.28, r: 58 },
  ev(e, F, v, x, y) { if (v === 'surf') { F.shoot(e, { x, y, vx: e.face * 2.5, vy: 0, r: 6, pierce: true, token: true, frames: [SURF[0]], dur: 4, life: 46, flip: e.face < 0, think: roll }); F.debris(x, y, 5, WET); F.sfx('hiss'); } },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(24, 52)); },
  wave(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 44 && d < 110 && Math.abs(dy) < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'wave', 'ranged', 190, F.irnd(480, 700))) return;
    if (e.cd <= 0 && d < 32 && dy > -36 && dy < 24 && begin(e, F, 'attack')) return;
    if (d > 24 && F.walk(e, 0.2813)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
