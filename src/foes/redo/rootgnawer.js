// The Root-Gnawer, remade (painted by tools/art/foes/redo/ghouls/rootgnawer.mjs). A digger with a stump for a crown. What it did it does
// still: it comes at you on its knuckles; it goes down into the ground, runs along under the turf (the stump goes along above it) and comes
// up beneath you jaws first; and close to it drags a spade back along the floor and brings it up through whatever stands there. New:
//   roots   both arms into the ground to the elbow, and the roots come up in a row, one after another, from its hands out to where you are:
//           the turf cracks at each place before it does. Jump the one that comes to you, or go through behind it
//   husk    it hears the blade and rolls itself up in its own bark. Light blows clack off it; heavy ones, fire, and a heel from above do
//           not. It unrolls straight into the spade
import { ghoul, go, since, rest, level, near, fresh, blow, hears, footsies, toward, tok, busy, breaks } from './_ghouls.js';

const ROOT = [0, 1, 2, 3, 4, 5].map((i) => `rd_rootgnawer_s_root_${i}`);
const spade = (e, F) => { F.face(e); go(e, F, 'attack'); F.telegraph(e, 'glint', 18, { hold: false, tip: [-46, -14, 10, 10], socket: true }); F.sfx('grind'); };
const pierces = (a) => breaks(a) || a.cls === 'heavy' || a.el === 'fire' || a.heel || a.kind === 'heel';
function plunge(e, F) { F.face(e); go(e, F, 'roots'); e.rootT = F.G.tick + F.irnd(180, 270); F.telegraph(e, 'heavy', 18, { hold: false, tip: [16, -70, 10, 10], socket: true }); }
// a row of them out from its hands along the floor, each told by the crack in the turf; the row stops at a wall or where the floor does
function sprout(e, F) {
  const x0 = e.x + e.face * 38, n = 6; for (let i = 0; i < n; i++) {
    const x = x0 + e.face * i * 21, y = F.floorAt(x, e.y - 14, e.y + 14); if (y === null || F.wallAt(x, y, 2, 24, 4)) break; const at = 12 + i * 7;
    F.shoot(e, { x, y: y - 12, vx: 0, vy: 0, r: 7, wide: true, ghost: true, pierce: true, life: at + 34, dmg: Math.ceil(F.st(e).atk * 0.9), flip: e.face < 0,
      think: (q) => { const t = q.t - at; q.wide = q.gone || t < 5 || t > 18; if (t === 4) { F.sfx('grind'); F.spawnFx('dust', x, y); } q.fr = t < 0 ? 0 : t < 4 ? 1 : t < 8 ? 2 : t < 20 ? 3 : t < 27 ? 4 : 5; },
      draw: (ctx, q, sx, sy, F2) => { if (q.t > 2) F2.drawFrame(ctx, { atlas: q.atlas, face: q.flip ? -1 : 1, x: 0, y: 0 }, ROOT[q.fr || 0], sx, sy + 12); } });
  }
}
export default ghoul('rootgnawer', {
  stats: { w: 12, h: 40, speed: 0.583 }, rake: { after: [40, 58], step: 7 }, leap: [3.4, 2], land: [30, 44], poise: 44,
  dies(e, F, i) { if (i === 1) F.sfx('groan'); if (i === 4) { F.sfx('grind'); F.spawnFx('dust', e.x, e.y); } },
  DO: {
    roots(e, F) { const i = F.frame(e), n = fresh(e, F); if (i < 2) F.face(e); if (n === 3) { F.sfx('slam'); F.shake(2); F.spawnFx('dust', e.x + e.face * 20, e.y); sprout(e, F); } if (F.done(e)) { F.releaseToken(e); rest(e, F, F.irnd(44, 62)); } },
    husk(e, F) {
      e.harmless = true; if (e.anim === 'huskout') { if (F.done(e)) { if (near(e, F, 76, 30) && tok(e, F)) spade(e, F); else if (near(e, F, 150, 22) && F.claimToken(e, 1, 130, 'ranged')) plunge(e, F); else rest(e, F, 10); } return; }
      if (e.anim !== 'husk' && F.done(e)) F.anim(e, 'husk', true); if (since(e) > e.lieT && e.anim === 'husk') F.anim(e, 'huskout', true);
    },
    sink(e, F) { const n = fresh(e, F); if (n === 1) { F.sfx('grind'); F.spawnFx('dust', e.x + e.face * 8, e.y); } e.harmless = F.frame(e) > 1; if (F.done(e)) go(e, F, 'under'); },
    under(e, F) {
      e.harmless = true; if (since(e) % 9 === 0) F.spawnFx('dust', e.x - e.face * 10, e.y); if (since(e) % 24 === 4) F.sfx('grind');
      const d = F.p.x - e.x; if (e.anim === 'swell') { if (F.done(e)) { go(e, F, 'burst'); F.sfx('rise'); F.sfx('slam'); F.shake(3); F.spawnFx('dust', e.x - 14, e.y); F.spawnFx('dust', e.x + 14, e.y); } return; }
      let stuck = false; if (Math.abs(d) > 14) { e.face = Math.sign(d); stuck = !F.walk(e, 1.9); }
      if (since(e) > 26 && (Math.abs(d) < 16 || stuck || since(e) > 110)) { F.anim(e, 'swell', true); F.rune(e.x, e.y, 18, { w: 40 }); F.sfx('grind'); }   // it has stopped under you: off that place
    },
    burst(e, F) { blow(e, F, Math.ceil(F.st(e).atk * 1.15)); if (F.done(e)) { F.releaseToken(e); rest(e, F, F.irnd(46, 66)); } },
  },
  hit(e, dmg, a, F) {
    if (e.state === 'under') return false;
    if (e.state === 'husk' && a && e.anim !== 'huskout') { if (!pierces(a)) { F.sfx('knock'); if (e.anim === 'husk') F.anim(e, 'huskhit', true); return false; } e.guardCd = 240; }
  },
  hunt(e, F) {
    const dx = Math.abs(F.dx(e)), g = e.ground, now = F.pressed(e), T = F.G.tick;
    if (g && hears(e, F, 76, now ? 0.24 : 0.44)) { F.face(e); go(e, F, 'husk', 'huskin'); e.lieT = F.irnd(38, 58); e.guardCd = e.lieT + F.irnd(160, 240); F.sfx('knock'); return; }
    if (e.cd <= 0 && g && near(e, F, 60, 30)) return tok(e, F) ? spade(e, F) : busy(e, F, 62, 106, 0.55);
    if (e.cd <= 0 && g && dx >= 60 && dx < 150 && level(e, F, 22) && F.seen(e) && !(e.rootT > T) && F.rnd() < 0.5) return F.claimToken(e, 1, 130, 'ranged') ? plunge(e, F) : busy(e, F, 62, 106, 0.55);
    if (e.cd <= 0 && g && dx > 56 && dx < 230 && level(e, F, 30) && !(e.digT > T)) { if (!tok(e, F)) return busy(e, F, 62, 106, 0.55); e.digT = T + F.irnd(200, 300); F.face(e); return go(e, F, 'sink'); }
    if (e.cd > 0 && g && dx < 118 && level(e, F, 40) && footsies(e, F, 60, 104, 0.55)) return;
    toward(e, F, 0.583, 50);
  },
});
