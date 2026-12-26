// The Two-Headed Hound, remade (painted by tools/art/foes/redo/beasts/twinhound.mjs). As it did: close to, one head snaps at his legs and the other at his throat, one after the other, and which goes first
// is the one with the light on its teeth (jump the red one, go down under the grey one); from further off it gets down and runs straight through him. New:
//   tug, snapped   they find a bone, and both have it: neither will let go. It breaks, and the half that nobody has any more comes at him head high; go down under it
//   guard          the grey head has the blade in its teeth: one light blow gets no further
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const HALF = set('twinhound', 'half', 8), CHIP = ['#8e8692', '#bdb6b4', '#e2dccc'];
export default own('twinhound', {
  ring: 'stab', knell: 'squeal', lands: 'thud', wide: 24, poise: 0.1, guard: { odds: 0.28, r: 82 },
  each(e) { e.liveCycle = true; e.harmless = /^(spent|crouch|tug|snapped|nip|tear)$/.test(e.state) || (e.state === 'rush' && !!e.hd); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) { F.debris(x, y, 6, CHIP); F.shake(2); F.shoot(e, { x, y, vx: e.face * 3.1, vy: 0, r: 5, life: 96, dmg: Math.ceil(F.st(e).atk * 0.8), frames: HALF, dur: 3, flip: e.face < 0, parry: true, token: true }); },
  // two snaps: the second is always the other head's
  nip(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) after(e, F, 'tear'); },
  tear(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) after(e, F, 'nip'); },
  crouch(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { play(e, F, 'rush'); F.sfx('dash'); e.passed = 0; } },
  rush(e, F) { const go = F.walk(e, 3.4); if (e.tm % 6 === 0) F.spawnFx('dust', e.x - e.face * 20, e.y, { front: false }); if ((e.x - F.p.x) * e.face > 0) e.passed += 3.4; if (!go || e.passed > 50 || e.tm > 54) tired(e, F, 24); },
  tug(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) play(e, F, 'snapped'); },
  snapped(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 70)); },
  spent(e, F) { if (e.tm > e.rt) rest(e, F, F.irnd(44, 80)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && dy < 50) {
      if (e.ncd <= 0 && d > 60 && d < 190 && F.seen(e)) { if (begin(e, F, 'tug', 'ranged', 200, F.irnd(420, 640))) return; }
      else if (d < 58) { e.turn = !e.turn; if (begin(e, F, e.turn ? 'nip' : 'tear', 'melee', 240)) { e.second = 0; return; } }
      else if (d > 84 && d < 180 && begin(e, F, 'crouch', 'melee', 160)) return;
    }
    const v = d > 140 ? 2.5 : 0.8; if (d > 46 && F.walk(e, v)) { const w = v > 1 ? 'run' : 'walk'; if (e.anim !== w) F.anim(e, w); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
const tired = (e, F, n) => { F.releaseToken(e); play(e, F, 'spent'); e.rt = n; };
function after(e, F, other) { if (e.second || Math.abs(F.dx(e)) > 110) { tired(e, F, 26); return; } e.second = 1; play(e, F, other); }
