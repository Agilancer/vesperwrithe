// The Sable Pike, remade (painted by tools/art/foes/redo/officers/sablepike.mjs). The longest reach in the Barbican, and he
// goes through his drill in its old order:
//   impale  drawn back level at his ribs, held; two strides, and all his length behind it. Under it, over it, or past the point
//   hook    up over his brow, hacked down, and the hook hauled home low along the floor
//   vault   down on his hams, up off the butt of it over your head, and the whole length of it comes down with him: go in under
//   dodge   too near, or swung at close: a long hop back, and nothing touches him in it
// and two things of his own:
//   swing   you are inside the pike: he plants it, and goes round it boots first. Crouch
//   guard   the pike whirled before him by its middle: a light blow rings off the wheel. It runs down, and he is open as it stops
import { soldier, play, rest, close, level, swungAt, guard } from './_soldiery.js'; import { pace } from './stagreeve.js';
const CD = [54, 68], OWN = [150, 260], DRILL = ['impale', 'hook', 'vault'], FAR = { impale: 112, hook: 92, vault: 108 };
// the rest he takes is after the blow, not under it
const after = (e, F) => { e.cd = F.an(e).dur.reduce((a, b) => a + b) + F.irnd(...CD); };
const hop = (e, F) => { F.face(e); if (!play(e, F, 'dodge')) return false; e.cd2 = 145; e.cd = Math.min(e.cd, 12); return true; };
const B = {
  poise: 0.16, heavy: true, cd: CD, guard: [40, 58], gcd: [190, 300], frail: { swing: 3 }, dmg: { swing: 0.9 },
  raise: () => false, init(e) { e.cd2 = 65; },
  each(e, F) { if (e.anim === 'dodge' && F.frame(e) >= 2 && F.frame(e) <= 4 && e.t % 3 === 0) F.afterimage(e); },
  free(e, F, B) {
    if (!F.aware(e)) { if (e.state !== 'idle') rest(e, F); return; }
    const adx = Math.abs(F.dx(e)), lv = level(e, F), seen = F.p.atk !== e.sawA && swungAt(e, F, 1, 84), roll = Math.random();
    if (pace(e, F, adx)) return;
    if (e.cd2 <= 0 && lv && e.ground && (adx < 31 || (seen && adx < 72 && roll < 0.6)) && hop(e, F)) return;
    if (seen && e.gcd <= 0 && lv && roll < 0.75 && guard(e, F, B)) return;
    // inside the pike's head: round it, boots first
    if (e.cd <= 0 && e.ncd <= 0 && lv && adx < 62 && F.p.onGround) { F.face(e); if (play(e, F, 'swing')) { e.ncd = F.irnd(...OWN); after(e, F); return; } }
    // between blows he keeps you at the pike's head, not along its haft: he gives ground, face to you, as far as the floor goes and no further
    if (e.gv > 0) e.gv--; if (e.cd > 0 && !e.gv && F.p.onGround && level(e, F, 36) && e.ground && adx < (e.state === 'back' ? 88 : 70)) { F.face(e); e.want = 0; if (e.state !== 'back') play(e, F, 'back'); if (e.state === 'back' && F.step(e, -e.face * 0.8)) { e.gv = 90; rest(e, F); } return; } if (e.state === 'back') rest(e, F);
    const next = DRILL[(e.form || 0) % 3], far = FAR[next];
    if (close(e, F, F.p.onGround && !level(e, F, 36) ? 20 : far - 14)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 60, 36) && adx <= far && play(e, F, next)) { e.form = (e.form || 0) + 1; after(e, F); }
  },
  ev(e, F, v, x, y) {
    if (v === 'whirl') { if (F.seen(e, 20)) F.sfx('swing'); return true; }
    if (v === 'fall' || v === 'banner') { if (F.seen(e, 20)) { F.shake(v === 'fall' ? 3 : 1); F.spawnFx('dust', x, y); F.sfx('thud'); } return true; } return false;
  },
};
const man = soldier('sablepike', B), struck = man.hit;
export default { ...man, hit(e, dmg, a, F) { return e.anim === 'dodge' && F.frame(e) >= 2 && F.frame(e) <= 4 ? false : struck(e, dmg, a, F); } };
