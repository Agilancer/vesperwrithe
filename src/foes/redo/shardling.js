// The Shardling, remade (painted by tools/art/foes/redo/frost/shardling.mjs). As it did, it trots about, rolls itself up and comes at him, and
// where it stops it opens and lets four quills go up and out; rolling, only a heavy blow or a mace gets through. New:
//   bounce   rolled up small and flat, and quivering; then up like a ball off a wall, and down where he stood. Walk out from under it
//   guard    its nose goes under and its quills stand up at him: one light blow is turned on the points
import { own, play, rest, begin, set } from './_own.js';
const SPINE = set('shardling', 'spine', 16), UP = 5.6;
const hard = (a) => a.cls === 'heavy' || /crush|mace/.test(`${a.cls} ${a.kind}`);
const fly = (s) => { s.frames = [SPINE[((Math.round((Math.atan2(s.vy, s.vx) / Math.PI) * 8) % 16) + 16) % 16]]; };
export default own('shardling', {
  ring: 'knock', fell: 'squeal', lands: 'knock', wide: 9, guard: { odds: 0.26, r: 52, cd: [240, 360] },
  init(e, F) { e.ncd = F.irnd(40, 120); },
  each(e) { e.liveCycle = true; },
  hit(e, dmg, a, F) { if ((e.state === 'roll' || e.state === 'drop') && !hard(a)) { F.sfx('knock'); return false; } },
  ev(e, F, v, x, y) { for (const a of [-135, -105, -75, -45]) { const r = (a * Math.PI) / 180, s = { x: x + Math.cos(r) * 5, y, vx: Math.cos(r) * 3, vy: Math.sin(r) * 3.4, g: 0.12, r: 3, life: 90, parry: true, token: true, dur: 4, dmg: Math.ceil(F.st(e).atk * 0.7), think: fly }; fly(s); F.shoot(e, s); } },
  curl(e, F) { if (F.done(e)) { play(e, F, 'roll'); F.sfx('dash'); } },
  roll(e, F) { const past = (F.p.x - e.x) * e.face < -40; if (!F.walk(e, 3, true) || past || e.tm > 80) { play(e, F, 'uncurl'); F.sfx('thud'); } },
  uncurl(e, F) { if (F.done(e)) { F.face(e); play(e, F, 'attack'); } },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 64)); },
  // where he stands as it leaves the floor is where it comes down
  bounce(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) { const T = 44; e.go = F.clamp((F.p.x - e.x) / T, -2.4, 2.4); play(e, F, 'drop'); F.jump(e, UP, 0); } },
  drop(e, F) { F.step(e, e.go, true); if (e.tm > 4 && e.ground) { play(e, F, 'splat'); F.shake(1); F.debris(e.x, e.y - 3, 4, ['#99b5d9', '#cbe4ec', '#755fcb']); } else if (e.tm > 140) rest(e, F, 60); },
  splat(e, F) { if (F.done(e)) rest(e, F, F.irnd(70, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), lvl = Math.abs(F.dy(e)) < 24; if (!e.ground) return;
    if (e.cd <= 0 && lvl && F.seen(e)) {
      if (e.ncd <= 0 && d > 44 && d < 120 && F.p.onGround && !F.solid(e.x, e.y - 84) && begin(e, F, 'bounce', 'melee', 200, F.irnd(260, 380))) return;
      if (d > 50 && d < 200 && begin(e, F, 'curl', 'melee', 200)) return;
      if (d <= 50 && e.cd <= 0) { if ((e.nigh = !e.nigh)) { if (begin(e, F, 'attack', 'melee', 120)) return; } else { e.off = 50; e.cd = 8; } }   // he is on top of it: it bristles where it is; or it trots off for a run at him
    }
    if (e.off > 0) { e.off--; e.face = -(Math.sign(F.dx(e)) || 1); if (d > 74 || !F.walk(e, 1.1)) { e.off = 0; F.face(e); } else if (e.anim !== 'walk') F.anim(e, 'walk'); return; }
    F.face(e); if (d > (e.anim === 'idle' ? 48 : 40) && F.walk(e, 0.9)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
