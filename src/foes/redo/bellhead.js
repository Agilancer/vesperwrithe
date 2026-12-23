// The Bell-Head, remade (painted by tools/art/foes/redo/heads/bellhead.mjs). As it did, it comes on swinging, swings far back and tolls,
// and the ring of it goes out and hurts where it passes. New:
//   drop    it climbs over him and hangs there quite still, its tongue drawn up, a mark on the floor under it; then it falls. Step off
//           the mark: it stands on the floor ringing, and cannot lift itself for a while
//   guard   it tips its crown at him and shuts its eyes: one light blow rings off the shoulder of the bell
import { own, play, rest, begin, hover, slow, set, puff } from './_own.js';
const RING = set('bellhead', 'toll', 6), LAND = [-13, -30, 26, 30];
// the ring widens as its frames do (8 px out, 6.4 more every 4 ticks) and hurts him once where its edge crosses him
function ring(s, F) { if (s.hit) return; const r = 8 + (s.t / 4) * 6.4, p = F.p, d = Math.hypot(p.x - s.x, (p.y - 27 - s.y) / 0.8); if (Math.abs(d - r) < 8 && r < 42) { s.hit = true; F.hurt(s.dmg, s.x); } }
// how high over him it can hang and still come down on his own floor (0: a ledge or a roof is in the way)
function room(F) { const p = F.p; for (let h = 92; h > 58; h -= 6) { const f = F.floorAt(p.x, p.y - h + 4, p.y + 10); if (f !== null && f > p.y - 10 && !F.solid(p.x, p.y - h - 20)) return h; } return 0; }
export default own('bellhead', {
  ring: 'clang', lands: 'door', fell: 'clang', guard: { odds: 0.35, r: 80 },
  ev(e, F, v) { if (v === 'toll') { puff(e, F, RING, e.x, e.y - 14, { dmg: F.st(e).atk, think: ring }); F.sfx('door'); F.shake(3); } },
  toll(e, F) { slow(e, F); if (F.done(e)) rest(e, F, F.irnd(90, 140)); },
  climb(e, F) {   // up beside him, then over his head; under a low roof it falls from as high as it could get
    const p = F.p; if (!(e.tm % 8) || !e.hi) e.hi = room(F); if (!e.hi) { rest(e, F, 40); e.ncd = 120; return; }
    const up = p.y - e.hi; F.fly(e, e.y > up + 14 ? p.x + Math.sign(e.x - p.x || 1) * 46 : p.x, up, 0.14, 2); if (e.y < up) e.vy *= 0.5; if (e.anim !== 'climb') F.anim(e, 'climb');
    if ((Math.abs(e.x - p.x) < 8 && e.y < up + 10) || e.tm > 90) { const f = F.floorAt(e.x, e.y + 6, e.y + 220); if (f === null || f - e.y < 34) { rest(e, F, 40); return; } e.vx = e.vy = 0; e.flo = f; play(e, F, 'poise'); F.telegraph(e, 'heavy', 28, { hold: false }); F.rune(e.x, f, 36, { w: 30 }); F.sfx('grind'); }
  },
  poise(e, F) { e.vx = e.vy = 0; if (F.done(e)) { play(e, F, 'fall'); e.vy = 1.5; F.sfx('dash'); } },
  fall(e, F) {
    e.vy = Math.min(8, e.vy + 0.55); e.y += e.vy; if (!e.hd && F.strike(e, LAND)) e.hd = true;
    if (e.y >= e.flo || e.tm > 60) { e.y = e.flo; e.vy = 0; play(e, F, 'clang'); F.sfx('door'); F.shake(5); F.spawnFx('dust', e.x - 12, e.y); F.spawnFx('dust', e.x + 12, e.y); }
  },
  clang(e, F) { if (F.done(e)) { e.vy = -1.4; rest(e, F, F.irnd(70, 110)); } },
  free(e, F) {
    hover(e, F, e.cd > 40 ? 62 : 40, 10, 0.03, e.cd > 40 ? 0.8 : 1.1); if (e.cd > 0) return;   // it draws off to swing, and comes in to where its ring will reach
    if (e.ncd <= 0 && Math.abs(F.dx(e)) < 130 && F.p.onGround && F.seen(e) && (e.hi = room(F))) { if (begin(e, F, 'climb', 'melee', 200, F.irnd(720, 940))) return; }
    if (F.dist(e) < 60) begin(e, F, 'toll', 'ranged');
  },
  steady: (e, a) => a.cls !== 'heavy' && /fall|poise|clang/.test(e.state),
});
