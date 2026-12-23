// The Flying Folio, remade (painted by tools/art/foes/redo/mimics/folio.mjs). As they did, three come together and wheel about him, each on
// its own beat; one at a time darts in, throws itself open and snaps shut. New:
//   over    it climbs over his head, opens flat, and hangs there burning; then it comes down like a paving slab. Walk out from under it;
//           it lies on the floor winded, its spine to the air
//   guard   shut fast, the clasp home and the board to him: one light blow knocks on the wood
import { own, play, rest, slow } from './_own.js';
export default own('folio', {
  ring: 'knock', fell: 'paper', lands: 'paper', guard: { odds: 0.3, r: 58 },
  init(e, F) { e.ph = F.rnd(0, 6.28); e.rad = F.rnd(50, 80); if (!e.kin) for (let i = 0; i < 2; i++) F.spawn('folio', e.x + (i ? 14 : -14), e.y + (i ? -10 : 8), { kin: 1, lv: e.lv }); },
  each(e) { e.harmless = /^(dart|snap|flat|slab)$/.test(e.state); }, low: (e) => e.state === 'flat',   // (its jaws and its weight strike once, by themselves)
  dart(e, F) { F.fly(e, F.p.x, F.p.y - 30, 0.25, 3); F.face(e); if (F.dist(e) < 34 || e.tm > 50) play(e, F, 'snap'); },
  // open, it hangs where it is; then it is at him, and shuts
  snap(e, F) { const i = F.frame(e); if (i < 2) slow(e, F, 0.8); else if (i < 4) F.fly(e, F.p.x, F.p.y - 30, 0.5, 3.6); else slow(e, F, 0.9); if (F.done(e)) { rest(e, F, F.irnd(120, 220)); e.vx = -e.vx; } },
  climb(e, F) { const p = F.p, ty = p.y - 92; F.fly(e, p.x, ty, 0.2, 2.6); if (Math.abs(e.x - p.x) < 10 && Math.abs(e.y - ty) < 12) { play(e, F, 'over'); const f = F.floorAt(e.x, e.y, e.y + 150); if (f !== null) F.rune(e.x, f, 32, { w: 18 }); e.vx = e.vy = 0; } else if (e.tm > 90) rest(e, F, 50); },
  over(e, F) { e.vx = e.vy = 0; if (F.done(e)) { play(e, F, 'slab'); e.vy = 2; F.sfx('dash'); } },
  slab(e, F) {
    e.vx = 0; e.vy = Math.min(6.4, e.vy + 0.5); const f = F.floorAt(e.x, e.y - 3, e.y + e.vy + 1);
    if (f !== null) { e.y = f; e.vy = 0; F.spawnFx('dust', e.x - 15, f); F.spawnFx('dust', e.x + 15, f); F.shake(1); play(e, F, 'flat'); } else { e.y += e.vy; if (e.tm > 60) rest(e, F, 60); }
  },
  flat(e, F) { e.vx = e.vy = 0; if (F.done(e)) { rest(e, F, F.irnd(90, 150)); e.vy = -1.4; } },
  free(e, F) {
    const a = e.t * 0.035 + e.ph, p = F.p; F.fly(e, p.x + Math.cos(a) * e.rad, p.y - 46 + Math.sin(a * 1.7) * 22, 0.08, 1.6); F.face(e); if (e.anim !== 'walk') F.anim(e, 'walk');
    if (e.cd > 0 || !F.seen(e)) return;
    if (e.ncd <= 0 && p.onGround && F.claimToken(e, 1, 200, 'melee')) { e.ncd = F.irnd(560, 820); play(e, F, 'walk', 'climb'); return; }
    if (F.claimToken(e, 1, 120, 'melee')) { play(e, F, 'walk', 'dart'); F.sfx('swing'); } else e.cd = F.irnd(14, 26);
  },
});
