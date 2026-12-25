// The Sump Puddle, remade (painted by tools/art/foes/redo/slimes/puddle.mjs): black sump water that drags itself along by one wet hand. As it did,
// it runs under him as water, where no blade finds it, stops, seethes (the place is marked: step off it, and it may go a little on from where it
// seemed to stop) and stands up out of itself on an arm of water, and slaps; and every third time it does not stop at all, but draws itself up
// and washes through him at the ankles, and comes up at his back. New:
//   reach   the hand goes up and back, and over, and down as far off as it will go; and then it rakes everything home along the floor. Over it, or in
//   guard   drawn in tight and round: a light blade goes in at one side and out at the other with nothing on it. A heavy one bursts it
import { own, rest, begin, play, sgn } from './_own.js';
const WET = ['#285676', '#84bccc', '#c6eaee'], level = (e, F) => Math.abs(F.dy(e)) < 30;
const boil = (e, F, sly = 0) => { play(e, F, 'boil'); e.sly = sly; e.marked = 0; };
export default own('puddle', {
  poise: 0.3, ring: 'squelch', fell: 'squelch', lands: 'squelch', wide: 20, guard: { odds: 0.34, r: 66, cd: [260, 380] }, init(e, F) { e.cd = F.irnd(16, 44); e.ncd = F.irnd(30, 110); },
  each(e, F) { e.harmless = true; e.untargetable = e.state === 'slide' || e.state === 'boil'; if (e.state === 'jolt' && e.tm === 4) F.debris(e.x, e.y - 16, 7, WET); if (e.state === 'rise' && e.tm === 31) F.debris(e.x + e.face * 38, e.y - 5, 6, WET); if (e.state === 'reach' && e.fi === 7 && !e.hooked) { e.hooked = 1; F.telegraph(e, 'glint', 7, { hold: false, tip: [56, -10, 10, 10], socket: true }); } if (e.state !== 'reach') e.hooked = 0; if (e.state === 'reach' && e.tm === 35) { F.debris(e.x + e.face * 62, e.y - 5, 7, WET); F.shake(2); } },
  // running, it is only water; it stops when it is under him
  slide(e, F) { F.face(e); if (!F.walk(e, 2.4) || e.tm > 120 || !level(e, F)) return rest(e, F, F.irnd(30, 60)); if (Math.abs(F.dx(e)) < 10) boil(e, F, Math.random() < 0.35 ? sgn(F.p.vx || e.face) : 0); },
  boil(e, F) {
    if (e.sly && e.tm < 12) F.step(e, e.sly * 2.6); else if (!e.marked) { e.marked = e.tm; F.rune(e.x, e.y, 28, { w: 26 }); F.telegraph(e, 'glint', 26, { hold: false }); }
    if (e.marked && e.tm > e.marked + 26) { F.face(e); play(e, F, 'rise'); }
  },
  rise(e, F) { if (F.done(e)) { rest(e, F, F.irnd(34, 64)); e.spent = 30; } },
  reach(e, F) { if (F.done(e)) play(e, F, 'rake'); },
  rake(e, F) { if (F.done(e)) { rest(e, F, F.irnd(34, 60)); e.spent = 26; } },
  shiver(e, F) { if (e.tm < 14) F.face(e); if (F.done(e)) { play(e, F, 'wash'); e.past = 0; F.sfx('dash'); } },
  wash(e, F) {
    if (!e.hd && F.strike(e, [-14, -11, 34, 11])) e.hd = true; const x = e.x; F.step(e, e.face * 3.3); if ((e.x - F.p.x) * e.face > 34) e.past++;
    if (e.past > 4 || e.tm > 64 || Math.abs(e.x - x) < 0.5) { if (level(e, F) && Math.abs(F.dx(e)) < 64) boil(e, F); else { rest(e, F, F.irnd(24, 44)); e.spent = 18; } }
  },
  free(e, F) {
    const d = Math.abs(F.dx(e)); if (!e.ground) return; if (e.spent > 0) { e.spent--; return; } F.face(e);
    if (e.cd <= 0 && level(e, F) && F.seen(e)) {
      if (e.ncd <= 0 && d > 30 && d < 82 && F.p.onGround && begin(e, F, 'reach', 'melee', 200, F.irnd(260, 420))) return;
      if (d < 190) { e.turns = (e.turns || 0) + 1; if (e.turns % 3 === 0 && d > 40 && d < 150) { if (begin(e, F, 'shiver', 'melee', 200)) return; } else if (begin(e, F, 'slide', 'melee', 260)) return; }
    }
    if (d < 34 && !F.step(e, -e.face * 0.6)) { if (e.anim !== 'walk') F.anim(e, 'walk'); }   // too near for its arm: it hauls itself off
    else if (d > 62 && d < 230 && F.walk(e, 0.6)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
