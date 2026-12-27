// The Sluice Guard, remade (painted by tools/art/foes/redo/soldiery/sluiceguard.mjs). A river man in harness, with the bill he goes over ditches on.
//   attack  the bill over his shoulder, held; and the long chop
// and two things of his own:
//   vault   the butt of it set on the flags a stride before him, his weight thrown back; and he comes over it boots first, and on past
//           you. Go under him, or be further back; he comes down on one knee, the bill slapped on the flags, with his back to you
//   guard   he sends the bill round before him like a mill wheel, and light blows are struck aside by it. It does not turn for long
import { soldier, play, rest, whole, swungAt } from './_soldiery.js';
export default soldier('sluiceguard', {
  poise: 0.2, heavy: true, cd: [64, 96], ownCd: [260, 420], guard: [48, 66], gcd: [220, 340],
  raise: (e, F) => swungAt(e, F, 0.4, 92),
  turned(e) { if (e.gn >= 2) e.gu = Math.min(e.gu, e.t + 10); },
  first(e, F, adx) { if (e.ncd > 0 || e.cd > 0 || adx < 50 || adx > 90 || !F.p.onGround || Math.abs(F.dy(e)) > 6) return false; F.face(e); if (!whole(e, F, 142) || !play(e, F, 'vault')) return false; e.ncd = F.irnd(260, 420); e.cd = F.irnd(64, 96); return true; },
  each(e, F) { const i = F.frame(e); e.harmless = e.state === 'vault' && i >= 4 && i <= 9; },   // over your head, he is not in your way
  vault(e, F) { const i = F.frame(e); if (i >= 4 && i <= 9) F.step(e, e.face * 5.4); else if (i > 9 && Math.abs(F.dx(e)) < 22) F.step(e, e.face * (F.dx(e) * e.face > 0 ? -1.4 : 1.4)); if (F.done(e)) rest(e, F); },
  ev(e, F, v, x, y) { if (v === 'whirl') { if (F.seen(e, 20)) F.sfx('swing'); return true; } if (v === 'off') { if (F.seen(e, 20)) { F.spawnFx('dust', x, y); F.sfx('dash'); } return true; } if (v !== 'fell') return false; if (F.seen(e, 20)) { F.shake(3); F.spawnFx('dust', x, y); F.sfx('thud'); } return true; },
});
