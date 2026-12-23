// The Gaunt Hound, remade (painted by tools/art/foes/redo/beasts/hound.mjs). As it did, it runs him down, flattens itself, and springs at his
// throat; then it wheels off and comes again. Two or more hunt together: the one nearest him feints from the front while the one behind it
// goes over his head to his back, and the rest hold off a length apiece. New:
//   heel    it goes down with its nose on the floor and its haunches up, and then it comes for his heels, flat out and all teeth. Jump it
//   guard   head down behind the iron of its collar, hackles up: one light blow rings on it
import { own, play, rest, begin, sgn } from './_own.js';
const pack = (o, F) => o.kind === 'wolf' || o.kind === 'hound' || o.fam === 'lycans' || F.st(o).was === 'lycans';
const clip = (e, F, name) => { if (e.anim !== name) F.anim(e, name); };
// a stride at him; a step in his way is jumped
function stride(e, F, v) {
  if (F.walk(e, v)) return true; if (!e.ground) return false; const nx = e.x + e.face * (v + F.st(e).w + 1);
  if (F.solid(nx, e.y - 4) && !F.solid(nx, e.y - 22) && !F.solid(nx, e.y - 36)) { F.jump(e, 3.6, e.face * Math.max(1.2, v)); return true; } return false;
}
// how many of the pack are nearer him than it on its side, and the nearest of those
function rank(e, F) {
  const p = F.p, side = sgn(e.x - p.x), d0 = Math.abs(e.x - p.x); let n = 0, ahead = null, ad = 60;
  for (const o of F.G.enemies) { if (o === e || o.dead || o.dying || !pack(o, F) || Math.abs(o.y - p.y) > 60) continue; const d = Math.abs(o.x - p.x); if (d > 260 || sgn(o.x - p.x) !== side || d > d0 || (d === d0 && o.t <= e.t)) continue; n++; if (d0 - d < ad) { ad = d0 - d; ahead = o; } }
  return [n, ahead];
}
// where a flanker comes down on that side of him: on clear floor, not on another body
function landing(e, F, side) {
  const p = F.p; for (const d of [48, 56, 40, 64, 72]) { const x = F.clamp(p.x + side * d, 24, F.G.rw - 24); if (!F.G.enemies.some((o) => o !== e && !o.dead && !o.dying && Math.abs(o.x - x) < 22 && Math.abs(o.y - p.y) < 40)) return x; }
  return F.clamp(p.x + side * 52, 24, F.G.rw - 24);
}
const wheel = (e, F) => { F.releaseToken(e); play(e, F, 'run', 'back'); e.face = -sgn(F.dx(e)); };
export default own('hound', {
  ring: 'clang', fell: 'squeal', wide: 18, guard: { odds: 0.2, r: 54, cd: [280, 420] },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'heel'; },   // no painted cuts laid over its jaws; and in that rush its teeth are the blow
  attack(e, F) { if (F.frame(e) >= 3 && e.ground) { F.face(e); F.jump(e, 4.4, F.clamp(F.dx(e) / 34, -4, 4)); play(e, F, 'pounce'); F.sfx('jump'); } },
  pounce(e, F) { if (!e.hd && F.strike(e, [0, -28, 28, 24])) e.hd = true; if (e.ground && e.tm > 2) { F.spawnFx('dust', e.x, e.y); F.releaseToken(e); play(e, F, 'land'); } },
  land(e, F) { if (F.done(e)) { e.cd = F.irnd(50, 100); wheel(e, F); } },
  feint(e, F) { F.face(e); if (F.frame(e) >= 2) { e.cd = Math.max(e.cd, F.irnd(30, 50)); F.sfx('groan'); wheel(e, F); } },
  heel(e, F) { if (F.done(e)) { e.cd = F.irnd(60, 110); wheel(e, F); } },
  back(e, F) { if (!stride(e, F, 2.6) || e.tm > 34) rest(e, F); },
  free(e, F) {
    const p = F.p, dx = F.dx(e), d = Math.abs(dx), dy = Math.abs(p.y - e.y), k = e.rally > F.G.tick ? 1.15 : 1; if (!e.ground) return; F.face(e);
    const [n, mate] = rank(e, F), hold = n ? 70 + 34 * n : 0;
    // a mate in front of it: over the two of them, to his back
    if (mate && d < 150 && dy < 50 && !(e.flankT > F.G.tick) && /idle|walk|attack/.test(mate.state) && F.vault(e, landing(e, F, sgn(dx)))) { e.flankT = F.G.tick + 200; e.mv.after = (q) => { rest(q, F, Math.min(q.cd, 12)); F.face(q); }; if (mate.kind === 'hound' && mate.state !== 'attack' && mate.cd > 0 && mate.ground) play(mate, F, 'attack', 'feint'); return; }
    if (d > hold + 8) { const run = d > 150; clip(e, F, run ? 'run' : 'walk'); if (!stride(e, F, (run ? 2.667 : 0.8) * k)) clip(e, F, 'idle'); }
    else { const to = p.x - sgn(dx) * (hold + Math.sin(e.t * 0.05) * 10), g = to - e.x; let m = false; if (Math.abs(g) > 3) { e.face = sgn(g); m = F.walk(e, 0.48); } F.face(e); clip(e, F, m ? 'walk' : 'idle'); }   // its length off him, to and fro
    if (e.cd < 40 && e.ncd <= 0 && d > 84 && d < 130 && dy < 14 && p.onGround && begin(e, F, 'heel', 'melee', 170, F.irnd(420, 660))) return;
    if (e.cd <= 0 && d < 130 && d > 44 && dy < 60) begin(e, F, 'attack'); else if (d < 26) { play(e, F, 'run', 'back'); e.face = -sgn(dx); }
  },
});
