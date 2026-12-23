// The Haunted Chair, remade (painted by tools/art/foes/redo/mimics/chair.mjs). As it did, it walks up on its four paws, rears, and stamps
// down on him. New:
//   scrape  its crest goes down and one hind paw rakes the floor; then it comes at a gallop, crest first, and cannot stop: past him, into
//           a wall, or to the end of its legs. Go over it, or bring it down; it skids, and stands there blown
//   guard   round it goes and shows him its back, solid oak: one light blow raps on it
import { own, play, rest, begin } from './_own.js';
export default own('chair', {
  ring: 'knock', fell: 'door', lands: 'door', wide: 18, guard: { odds: 0.3, r: 66 },
  init(e, F) { e.ncd = F.irnd(20, 60); },
  each(e) { e.straight = e.state === 'gallop'; e.harmless = e.state === 'gallop' || e.state === 'skid'; },   // (the charge strikes once, by itself)
  steady: (e, a) => a.cls !== 'heavy' && /^(back|scrape|gallop|buck)$/.test(e.state),   // four oak legs already on their way
  ev(e, F, v) { if (v === 'stamp') { F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x + e.face * 16, e.y); } },
  buck(e, F) { if (F.done(e)) rest(e, F, F.irnd(24, 54)); },
  // too close to run at him: it scuttles backward first, its face to him
  back(e, F) { const d = Math.abs(F.dx(e)); F.face(e); if (F.step(e, -e.face * 1.5) || d > 88 || e.tm > 60) { F.face(e); play(e, F, 'scrape'); } },
  scrape(e, F) { if (F.frame(e) % 2 && F.G.tick % 5 === 0) F.spawnFx('dust', e.x - e.face * 14, e.y); if (F.done(e)) { play(e, F, 'gallop'); e.run = 0; F.sfx('dash'); } },
  gallop(e, F) {
    e.run += 3.2; if (F.G.tick % 6 === 0) F.spawnFx('dust', e.x - e.face * 12, e.y); if (F.G.tick % 15 === 0) F.sfx('step');
    if (F.step(e, e.face * 3.2)) { F.sfx('door'); F.shake(1); e.kb = -e.face * 1.4; play(e, F, 'skid'); } else if (e.run > 230 || (F.dx(e) * e.face < -56 && e.run > 70)) { e.kb = e.face * 2.2; play(e, F, 'skid'); }
  },
  skid(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)); F.face(e); if (!e.ground) return;
    if (e.cd <= 0 && e.ncd <= 0 && d < 170 && Math.abs(F.dy(e)) < 14 && F.p.onGround && F.seen(e) && begin(e, F, d > 64 ? 'scrape' : 'back', 'melee', 220, F.irnd(520, 740))) return;
    if (d < 32) { if (e.anim !== 'idle') F.anim(e, 'idle'); if (e.cd <= 0 && Math.abs(F.dy(e)) < 50) begin(e, F, 'buck'); return; }
    if (F.walk(e, 0.6)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
