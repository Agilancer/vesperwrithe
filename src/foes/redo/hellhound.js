// The Hellhound, remade (painted by tools/art/foes/redo/demons/hellhound.mjs). As it did, it runs him down, bristles, and goes clean through him along the floor, all fire: jump it;
// then it has turned, gathers itself, and is at his throat; and then it must blow a while. New:
//   gout     it plants its feet, and its breast fills and glows; and out it comes, along the floor before it. Leap it, or step back
//   guard    head down, and the mane goes up like a furnace door: one light blow is lost in it
import { own, play, rest, begin } from './_own.js';
const clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
export default own('hellhound', {
  ring: 'hiss', fell: 'squeal', wide: 18, guard: { odds: 0.2, r: 54, cd: [260, 400] },
  each(e) { e.liveCycle = true; e.harmless = /^(bristle|burn|skid|crouch|land|gout)$/.test(e.state); },
  bristle(e, F) { F.face(e); if (F.done(e)) { play(e, F, 'burn'); F.sfx('dash'); } },
  burn(e, F) {
    if (!e.hd && F.strike(e, [0, -26, 34, 26])) e.hd = true; if (e.tm % 5 === 0) F.spawnFx('flame', e.x - e.face * 14, e.y - 2);
    const r = F.step(e, e.face * 3.5); if (r === 1) { F.shake(3); F.sfx('thud'); } if (r || (e.x - F.p.x) * e.face > 66 || e.tm > 44) { F.releaseToken(e); play(e, F, 'skid'); }
  },
  skid(e, F) { if (F.done(e)) rest(e, F, 4); },
  crouch(e, F) { F.face(e); if (F.done(e)) { F.jump(e, 3.6, e.face * Math.min(3.4, Math.max(1.6, Math.abs(F.dx(e)) / 22))); play(e, F, 'air'); F.sfx('jump'); } },
  air(e, F) { if (!e.hd && F.strike(e, [10, -30, 28, 26])) e.hd = true; if (e.ground && e.tm > 3) { F.releaseToken(e); play(e, F, 'land'); } },
  land(e, F) { if (F.done(e)) rest(e, F, e.ran ? 24 : 54); },
  gout(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    if (!e.ground) return; const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), near = e.cd > 0 && d < 80; F.face(e);
    if (e.cd <= 0) {
      if (e.ncd <= 0 && d > 26 && d < 78 && dy < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'gout', 'melee', 190, F.irnd(420, 640))) return;
      if (!e.ran && d > 40 && d < 170 && dy < 20 && F.seen(e) && begin(e, F, 'bristle', 'melee', 200)) { e.ran = 1; return; }
      if (d < 120 && dy < 40) { if (begin(e, F, 'crouch', 'melee', 170)) e.ran = 0; return; }
    }
    if (d > 30 && F.walk(e, near ? 0.6 : 2.4)) clip(e, F, near ? 'walk' : 'run'); else clip(e, F, 'idle');
  },
}, {}, { flame: undefined });
