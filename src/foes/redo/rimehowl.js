// The Rimehowl, remade (painted by tools/art/foes/redo/lycans/rimehowl.mjs): the wolf of the frozen Requiem, with icicles for a beard. He fights as he
// did (_moonpack.js), and his own word is still the volley: two darts of ice off his breath, by turns low (jump) and high (duck). And two things more:
//   breath   he fills himself, up and back and wider than he is, and lets all of it go along the floor in a low bank of frost: jump it, or be well
//            off. And his beard has frozen to the flags. He puts his back into it. It goes, and he sits down
//   curl     tail round over his nose and the rime on end, as the sledge dogs lie in the snow: a light blade only knocks ice off him, and he opens
//            one eye. A heavy blow, fire, or one from behind goes in. It ends when the weather is over
import { wolf, glint, done, go, since, fresh, blow } from './_moonpack.js';

const DART = Array.from({ length: 16 }, (_, i) => ['rd_rimehowl_s_dart_' + i]), CHIPS = ['#6cb0d0', '#b4e4ee', '#f4ffff'], MOUTH = [32, -66];
function volley(e, F) {
  const x = e.x + e.face * MOUTH[0], y = e.y + MOUTH[1], low = (e.volleys = (e.volleys || 0) + 1) % 2, a = Math.atan2(F.p.y - (low ? 24 : 48) - y, F.p.x - x), s = F.p.x < x ? -1 : 1;
  for (const g of [a, a + (low ? 0.2 : -0.2) * s]) F.shoot(e, { x, y, vx: 3.3 * Math.cos(g), vy: 3.3 * Math.sin(g), frames: DART[(Math.round((g * 8) / Math.PI) + 16) % 16], parry: true, r: 4, life: 115, onEnd: (q) => F.debris(q.x, q.y, 4, CHIPS) });
  F.sfx('cast');
}
export default wolf('rimehowl', {
  at: 262, daze: 'daze', firm: /^(volley|inhale|breath|snap|dash|attack|bite|upclaw)$/,
  special(e, F) { glint(e, F, 26, [30, -78]); go(e, F, 'volley'); },
  own: { near: 44, far: 112, rest: [440, 620], begin(e, F) { go(e, F, 'inhale'); glint(e, F, 31, [22, -100]); F.sfx('cast'); } },
  guard: {
    odds: 0.4, begin(e, F) { F.face(e); go(e, F, 'curl', 'curlin'); e.guarding = true; e.curlT = F.irnd(64, 92); e.guardCd = F.irnd(280, 400); F.sfx('land'); },
    struck(e, F, a) { F.sfx('clang'); F.debris(e.x + e.face * 8, e.y - 40, 4, CHIPS); if (!(a && (a.echo || a.soft))) F.anim(e, 'curlhit', true); },
  },
  DO: {
    volley(e, F) { if (F.frame(e) < 3) F.face(e); if (fresh(e, F) === 3) volley(e, F); if (F.done(e)) done(e, F); },
    inhale(e, F) { if (F.frame(e) < 3) F.face(e); fresh(e, F); if (F.done(e)) { go(e, F, 'breath'); F.sfx('swingHeavy'); } },
    breath(e, F) { e.harmless = true; if (fresh(e, F) === 2) F.sfx('cast'); blow(e, F, Math.ceil(F.st(e).atk * 1.1)); if (F.done(e)) { F.releaseToken(e); go(e, F, 'spent'); e.spentT = e.rage ? 72 : 92; F.sfx('grind'); } },
    spent(e, F) { e.harmless = true; const n = fresh(e, F); if (n === 1) F.sfx('grind'); if (since(e) >= e.spentT) { go(e, F, 'snap'); F.sfx('clang'); F.debris(e.x + e.face * 30, e.y - 22, 7, CHIPS); } },
    snap(e, F) { e.harmless = true; if (F.frame(e) === 0) F.walk(e, -0.8); if (fresh(e, F) === 1) { F.sfx('thud'); F.spawnFx('dust', e.x - e.face * 14, e.y); } if (F.done(e)) done(e, F, 30); },
    curl(e, F) { e.harmless = true; if (e.anim !== 'curl') { if (F.done(e)) F.anim(e, 'curl', true); } else if (since(e) >= e.curlT) { e.guarding = false; go(e, F, 'land'); e.after = 12; } },
  },
});
