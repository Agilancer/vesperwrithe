// The Veil Chameleon, remade (painted by tools/art/foes/redo/drakes/chameleon.mjs). As it did, it goes out like a lamp and comes on as no more than a
// line in the air, which no blade finds; and is suddenly there with its tongue out, and what the tongue takes it hauls in. New:
//   flare   one who comes up to it finds it swollen up and burning in every colour it has; and its tail comes round along the floor. Jump it
//   guard   it turns its casque to him and shuts its eyes: one light blow glances off the bone
import { own, play, rest, begin, slow } from './_own.js';
const unseen = (e) => e.state === 'sneak' || e.state === 'vanish';
export default own('chameleon', {
  poise: 0.14, ring: 'tick', fell: 'hiss', lands: 'thud', wide: 16, guard: { odds: 0.3, r: 58 },
  each(e) { e.liveCycle = true; e.harmless = unseen(e) || e.state === 'flare'; e.untargetable = e.state === 'sneak'; },
  hit(e) { if (e.state === 'sneak') return false; },
  // its tongue takes hold of him: he is thrown towards it, not from it
  attack(e, F) {
    slow(e, F); if (e.tm < 3) e.hauled = 0; if (e.hd && !e.hauled) { e.hauled = 1; const p = F.p; p.vx = -e.face * Math.abs(p.vx); F.sfx('squelch'); }
    if (F.done(e)) rest(e, F, 110);
  },
  vanish(e, F) { if (F.done(e)) play(e, F, 'sneak'); },
  sneak(e, F) { const d = Math.abs(F.dx(e)); F.face(e); const m = d > 48 && F.walk(e, F.st(e).speed || 0.6); if ((!m && d < 90) || e.tm > 260) play(e, F, 'appear'); },
  appear(e, F) { if (F.done(e)) { F.face(e); if (Math.abs(F.dx(e)) > 92 || Math.abs(F.dy(e)) > 24) rest(e, F, 40); else if (!begin(e, F, 'attack')) rest(e, F, 16); } },
  flare(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), near = Math.abs(F.dy(e)) < 24; F.face(e);
    if (e.cd <= 0 && F.seen(e)) {
      if (e.ncd <= 0 && d < 40 && near && begin(e, F, 'flare', 'melee', 160, F.irnd(300, 460))) return;
      if (d > 90) { play(e, F, 'vanish'); F.sfx('dash'); return; }
      if (d < 84 && near && begin(e, F, 'attack')) return;
    }
    if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
