// The Pavise Bones, remade (painted by tools/art/foes/redo/bones/boneshield.mjs). As he did, he marches in behind his pavise, and every light
// blow from the front rings off it; he shoves with it close, chops over the rim of it, and answers two blows with a shove that breaks a guard
// and the chop after it, and is slow to come round then. New:
//   slam    both arms up and the whole pavise over his head; then the foot of it is driven into the floor, and the flags stand up one after
//           another along it. Jump them; he is stuck there behind it, and nothing before him
//   guard   when he comes at it from above, the pavise is laid over his skull like a lid: a light blow from the air rings on it, one from
//           the ground goes in under it
import { own, play, rest, begin, set, ahead, goes, FREE, sgn } from './_own.js';
const SHOCK = set('boneshield', 'shock', 4), OLD = ['#4c4f76', '#6a7095', '#8f98b5'];
const along = (s, F) => { const f = F.floorAt(s.x, s.y, s.y + 14); if (f === null || F.solid(s.x + Math.sign(s.vx) * 4, s.y)) { s.dead = true; return; } s.y = f - 8; if ((s.t & 7) === 0) F.debris(s.x, f - 2, 1, OLD); };
const near = (e, F, r, h) => Math.abs(F.dx(e)) < r && Math.abs(F.dy(e)) < h;
export default own('boneshield', {
  ring: 'thud', fell: 'knock', lands: 'clank', wide: 20, guard: { odds: 0.7, r: 46, cd: [110, 180] },
  may: (e, F) => !F.p.onGround, open: () => true,
  hit(e, dmg, a, F) {
    const i = F.frame(e), s = e.state; if (goes(a)) return undefined;
    if (s === 'guard' && !F.p.onGround) { play(e, F, 'jolt'); F.sfx('thud'); return false; }
    if (ahead(e, F) && (FREE[s] || s === 'block' || (s === 'gbreak' && i < 4) || (s === 'chop' && !e.ctr && i > 4))) {
      F.sfx('thud'); if (s === 'gbreak') return false; F.releaseToken(e); play(e, F, 'block'); e.kb = sgn(e.x - F.p.x) * 0.9; e.blocks = (e.blocks || 0) + 1; if (e.blocks >= 2) { e.blocks = 0; e.counter = true; e.cd = 0; } return false;
    }
    return undefined;
  },
  shaken(e) { e.ctr = false; },
  ev(e, F, v, x) { if (v !== 'shock') return; F.shake(5); F.debris(x, e.y - 4, 6, OLD); F.spawnFx('dust', x, e.y); F.spawnFx('dust', x - e.face * 18, e.y); F.shoot(e, { x, y: e.y - 8, vx: e.face * 2.5, r: 7, life: 52, token: true, frames: SHOCK, dur: 4, dmg: Math.ceil(F.st(e).atk * 0.8), think: along }); },
  block(e, F) { if (F.done(e)) { rest(e, F, Math.min(e.cd, 12)); if (e.counter && near(e, F, 48, 40)) this.answer(e, F); } },
  answer(e, F) { if (!begin(e, F, 'gbreak', 'melee', 200)) return false; e.counter = false; e.sp = 0; return true; },
  lean(e, F) { if (!e.sp) e.sp = 3; F.step(e, e.face * e.sp); e.sp *= 0.85; },   // the answer is put in with his weight
  gbreak(e, F) { const i = F.frame(e); if (i === 4 || i === 5) this.lean(e, F); if (F.done(e)) { e.ctr = true; e.sp = 0; play(e, F, 'chop'); } },
  bash(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 70)); },
  chop(e, F) { const i = F.frame(e); if (e.ctr && (i === 3 || i === 4)) this.lean(e, F); if (!F.done(e)) return; if (!e.ctr) { rest(e, F, F.irnd(40, 70)); return; } e.ctr = false; e.behind = 0; play(e, F, 'idle', 'recover'); },
  recover(e, F) { if (sgn(F.dx(e)) !== e.face) { if (++e.behind >= 26) { e.face = -e.face; e.behind = 0; } } else e.behind = 0; if (e.tm > 36) rest(e, F, 20); },
  slam(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)); if (!e.ground) return; F.face(e);
    if (e.counter && e.cd <= 0 && near(e, F, 48, 40) && this.answer(e, F)) return;
    if (e.cd <= 0 && e.ncd <= 0 && d > 34 && d < 130 && Math.abs(F.dy(e)) < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'slam', 'melee', 220, F.irnd(480, 700))) return;
    if (e.cd <= 0 && near(e, F, 30, 40)) { begin(e, F, 'bash'); return; } if (e.cd <= 0 && near(e, F, 46, 50)) { begin(e, F, 'chop'); return; }
    const go = e.cd > 24 && d < 40 ? !F.step(e, -e.face * 0.28) : d > 26 && F.walk(e, 0.36), a = go ? 'walk' : 'idle'; if (e.anim !== a) F.anim(e, a);
  },
});
