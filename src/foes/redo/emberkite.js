// The Char Kestrel, remade (painted by tools/art/foes/redo/portent1/emberkite.mjs). As it did, it goes to and fro before him at the height it was hung at and spits three coals, spread; the third time
// four, with the way through straight ahead. New:
//   stoke    it comes down before him, its wings go up over its back until they touch and its feathers' ends burn white; and one stroke of them sends a wave of cinders along the floor each way. Jump it.
//            It has no fire left then: it hangs low on slow wings with its bill open
//   dive     as it did between coals: it stops over him, wings crooked, looking straight down; and stoops, and sits there a moment
//   guard    both wings brought round before it, a tent of feathers with only its brow over the top: one light blow is lost in them
import { portent, play, rest, begin, set, slow, sgn, floorBy } from './_portents.js';
const WAVE = set('emberkite', 'wave', 6);
export default portent('emberkite', { frames: 'coal', n: 2, spread: [-0.23, 0, 0.23], trick: 'gap', speed: 2.8 }, {
  ring: 'swing', wide: 16,
  start(e, F, d) { const p = F.p; if (!p.onGround || d > 190 || floorBy(F, p.x) === null || !begin(e, F, 'walk', 'melee', 280, F.irnd(420, 620))) return false; e.state = 'come'; e.side = sgn(e.x - p.x); return true; },
  come(e, F) { e.side ||= sgn(e.x - F.p.x); const x = F.p.x + e.side * 62, y = (floorBy(F, F.p.x) ?? F.p.y) - 12; F.face(e); F.fly(e, x, y, 0.16, 2.6); if (Math.abs(e.y - y) < 7 && (Math.abs(e.x - x) < 14 || e.tm > 60)) play(e, F, 'stoke'); else if (e.tm > 120) rest(e, F, 40); },
  stoke(e, F) { slow(e, F); if (F.done(e)) play(e, F, 'spent'); },
  ev(e, F, v) {
    if (v !== 'waves') return; const f = floorBy(F, e.x); if (f === null) return; F.shake(2); F.spawnFx('dust', e.x - 12, f); F.spawnFx('dust', e.x + 12, f);
    for (const s of [-1, 1]) F.shoot(e, { x: e.x + s * 9, y: f - 5, vx: s * 2.4, r: 6, ghost: true, pierce: true, token: true, frames: WAVE, dur: 8, life: 47, flip: s < 0, dmg: F.st(e).atk,
      think: (q) => { const g = F.floorAt(q.x + s * 6, q.y - 6, q.y + 16); if (g === null || F.solid(q.x + s * 8, q.y - 4)) { q.dead = true; F.debris(q.x, q.y, 4, ['#d4661c', '#f0a040', '#7a2410']); } else q.y = g - 5; } });
  },
  spent(e, F) { const f = floorBy(F, e.x) ?? F.p.y; e.vx *= 0.9; e.vy = F.clamp((f - 6 - e.y) * 0.05, -0.8, 1.1); F.move(e); if (e.tm > 72) rest(e, F, F.irnd(50, 90)); },
}, { turns: { air: ['swoop'] } });
