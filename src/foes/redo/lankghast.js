// The Lank Ghast, remade (painted by tools/art/foes/redo/ghouls/lankghast.mjs). A long hunger on long arms. What it did it does still: up out
// of the ground, hand by hand; it bounds, high and far, at where you stand (the place is marked), and rakes where it lands. New:
//   reach   it draws one arm back behind its shoulder till the elbow stands up over its spine, and shoots it out at the height of your
//           chest, a sword's length and more. Duck under it, or be behind it
//   bend    it hears the blade and bends back out of its way, hands trailing on the ground: a standing swing goes by before its face. It
//           comes up out of that with the arm drawn. Strike low, where its legs still are, or wait it out
import { ghoul, go, since, rest, level, near, fresh, blow, hears, footsies, toward, tok, busy } from './_ghouls.js';

const rake = (e, F) => { F.face(e); go(e, F, 'attack'); F.telegraph(e, 'glint', 20, { hold: false, tip: [-24, -110, 10, 10], socket: true }); };
const bound = (e, F) => { F.face(e); go(e, F, 'crouch'); e.boundT = F.G.tick + F.irnd(70, 120); F.telegraph(e, 'glint', 18, { hold: false, tip: [18, -40, 10, 10], socket: true }); };
const reach = (e, F, i = 0) => { F.face(e); go(e, F, 'reach'); e.reachT = F.G.tick + F.irnd(130, 210); F.telegraph(e, 'glint', 25, { hold: false, tip: [-56, -80, 10, 10], socket: true }); };
export default ghoul('lankghast', {
  stats: { w: 11, h: 58, speed: 0.694 }, rake: { after: [38, 56], step: 6 }, leap: [5.4, 4], land: [28, 44], poise: 44,
  dies(e, F, i) { if (i === 1) F.sfx('groan'); if (i === 4) { F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 10, e.y); } },
  // it comes down with its hands before it, and if you are still there they go up again
  then(e, F) { if (near(e, F, 56, 30) && tok(e, F)) { rake(e, F); return true; } return false; },
  DO: {
    reach(e, F) { const i = F.frame(e); if (i < 2) F.face(e); blow(e, F); const n = fresh(e, F); if (n === 3) F.sfx('swingHeavy'); if (F.done(e)) { F.releaseToken(e); rest(e, F, F.irnd(44, 64)); } },
    bend(e, F) { e.harmless = true; if (F.done(e)) { if (near(e, F, 92, 24) && tok(e, F)) reach(e, F); else rest(e, F, 14); } },
  },
  // bent back, its legs stay where they were: a low blow finds them
  init(e, F) { const seen = Object.getOwnPropertyDescriptor(e, 'box').get; Object.defineProperty(e, 'box', { configurable: true, enumerable: true, set() {}, get() { const a = F.p && F.p.atk; return e.state === 'bend' && a && a.stance === 'crouch' ? [e.x + (e.face > 0 ? -18 : -22), e.y - 30, 40, 30] : seen.call(e); } }); },
  hunt(e, F) {
    const dx = Math.abs(F.dx(e)), g = e.ground, now = F.pressed(e), T = F.G.tick;
    if (g && hears(e, F, 80, now ? 0.24 : 0.46)) { F.face(e); go(e, F, 'bend'); e.guardCd = F.irnd(150, 230); F.sfx('dash'); return; }
    if (e.cd <= 0 && g && near(e, F, 70, 34)) return tok(e, F) ? rake(e, F) : busy(e, F, 72, 118, 0.6);
    if (e.cd <= 0 && g && dx >= 70 && dx < 104 && level(e, F, 18) && !(e.reachT > T)) return tok(e, F) ? reach(e, F) : busy(e, F, 72, 118, 0.6);
    if (e.cd <= 0 && g && dx > 60 && dx < 230 && level(e, F, 90) && F.seen(e, -10) && !(e.boundT > T)) return tok(e, F) ? bound(e, F) : busy(e, F, 72, 118, 0.6);
    if (e.cd > 0 && g && dx < 134 && level(e, F, 40) && footsies(e, F, 68, 116, 0.6)) return;
    toward(e, F, 0.694, 58);
  },
});
