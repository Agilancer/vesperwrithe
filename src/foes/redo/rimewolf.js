// The Rime Wolf, remade (painted by tools/art/foes/redo/frost/rimewolf.mjs). As it did, it runs him down; at a little distance it throws its
// head back for breath and blows frost along the floor; close to, it bites. New:
//   stamp   up on its hind legs, and down with both forepaws: a line of ice breaks up out of the floor and runs at him. Jump it
//   guard   it curls down behind the hedge of ice on its back: one light blow breaks on that
import { own, play, rest, begin, set, puff } from './_own.js';
const FROST = set('rimewolf', 'frost', 4), TEETH = set('rimewolf', 'teeth', 4);
export default own('rimewolf', {
  ring: 'glint', fell: 'squeal', lands: 'thud', wide: 18, guard: { odds: 0.24, r: 54, cd: [260, 400] },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'stamp'; },
  ev(e, F, v, x, y) {
    if (v === 'frost') { F.shoot(e, { x, y, vx: e.face * 2.4, vy: 0.15, r: 7, life: 26, frames: FROST, dur: 7, token: true, dmg: Math.ceil(F.st(e).atk * 0.6) }); return; }
    F.shake(2); F.debris(x, e.y - 3, 5, ['#405495', '#99b5d9', '#cbe4ec']);
    F.shoot(e, { x, y: e.y - 8, vx: e.face * 3, vy: 0, r: 7, ghost: true, pierce: true, token: true, life: 58, frames: TEETH, dur: 4, dmg: Math.ceil(F.st(e).atk * 1.1),
      think: (s) => { const f = F.floorAt(s.x, s.y - 6, s.y + 16); if (f === null || F.solid(s.x + Math.sign(s.vx) * 6, f - 6)) { s.life = 0; return; } s.y = f - 8; if (s.t % 12 === 0) F.debris(s.x, f - 2, 2, ['#99b5d9', '#cbe4ec']); }, onEnd: (s) => { F.sfx('stab'); F.debris(s.x, s.y + 4, 5, ['#755fcb', '#99b5d9', '#cbe4ec']); } });
  },
  attack(e, F) { const k = F.frame(e); if (k === 3 || k === 4) F.walk(e, 1.6); if (F.done(e)) rest(e, F, 60); },
  breath(e, F) { if (F.done(e)) rest(e, F, 110); },
  stamp(e, F) { if (F.done(e)) rest(e, F, F.irnd(80, 110)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = F.dy(e), lvl = Math.abs(dy) < 26; if (!e.ground) return;
    if (e.cd <= 0 && d < 40 && lvl) { F.face(e); begin(e, F, 'attack'); return; }
    if (e.cd <= 0 && d > 56 && d < 150 && Math.abs(dy) < 24 && F.seen(e)) {
      F.face(e); if (e.ncd <= 0 && d > 64 && F.p.onGround && begin(e, F, 'stamp', 'ranged', 170, F.irnd(420, 660))) return;
      if (d < 120 && begin(e, F, 'breath', 'ranged')) return;
    }
    F.face(e); const slow = e.cd > 30 && d < 90, a = slow ? 'walk' : 'move';
    if (d > (e.anim === 'idle' ? 36 : 28) && F.walk(e, slow ? 0.8 : 2.2)) { if (e.anim !== a) F.anim(e, a); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
