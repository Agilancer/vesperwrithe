// The Lizard Sentinel, remade (painted by tools/art/foes/redo/drakes/lizardman.mjs). As it did, it walks into reach behind the round shield, brings
// the scimitar back over its shoulder and down, and when he swings at its face it may take the blow on the shield and answer at once. New:
//   beat    it goes down behind the shield and beats on it with the flat, twice; then it comes shield first down the length of the floor. Jump
//           it, or let it go by. A wall stops it, and it sits there on its own tail; else it brakes, and stands with its blade in the dust
import { own, play, rest, begin, sgn } from './_own.js';
export default own('lizardman', {
  poise: 0.2, ring: 'clang', fell: 'hurt', wide: 20, guard: { odds: 0.45, r: 78, cd: [90, 150] },
  each(e, F) { e.harmless = /^(rush|brake|dazed)$/.test(e.state); if (e.state === 'rush' && F.G.tick % 6 === 0) F.spawnFx('dust', e.x - e.face * 14, e.y); },
  attack(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 74)); },
  // turned, he comes straight back with the edge: his next blow waits for nothing but its own warning
  jolt(e, F) { if (F.done(e)) { if (Math.abs(F.dx(e)) < 64 && begin(e, F, 'attack')) return; rest(e, F, 0); } },
  beat(e, F) { if (F.done(e)) { play(e, F, 'rush'); e.x0 = e.x; F.sfx('dash'); } },
  rush(e, F) {
    if (!e.hd && F.strike(e, [8, -36, 22, 30], F.st(e).atk)) { e.hd = true; F.sfx('clang'); }
    if (F.step(e, e.face * 3.2)) { play(e, F, 'dazed'); e.kb = -e.face * 2; F.shake(3); F.spawnFx('dust', e.x + e.face * 14, e.y); F.releaseToken(e); return; }
    if ((e.x - F.p.x) * e.face > 40 || Math.abs(e.x - e.x0) > 210 || !e.ground) { play(e, F, 'brake'); e.kb = e.face * 2.6; F.releaseToken(e); }
  },
  brake(e, F) { if (F.done(e)) rest(e, F, F.irnd(30, 50)); }, dazed(e, F) { if (F.done(e)) rest(e, F, F.irnd(30, 50)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 70 && d < 170 && dy < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'beat', 'melee', 190, F.irnd(480, 720))) return;
    if (e.cd <= 0 && d < 54 && dy < 30 && begin(e, F, 'attack')) return;
    // rested, and toe to toe with him: it gives ground behind the shield for the room to run
    if (e.ncd <= 0 && d <= 74 && dy < 14 && e.cd < 30 && !(e.noroom > F.G.tick)) { if (F.walk(e, -0.9)) { if (e.anim !== 'walk') F.anim(e, 'walk'); e.cd = Math.max(e.cd, 1); return; } e.noroom = F.G.tick + 240; }
    if (d > 42 && F.walk(e, 0.9)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
void sgn;
