// The Cistern Octopus, remade (painted by tools/art/foes/redo/deep/cistocto.mjs). As it did, it clings to the vault: ink squirted down at the places it
// has marked, an arm whipped across under it; when it has spat enough and he comes under, its hold goes one arm at a time and it drops on him, and lies
// there of a heap. Struck hard it lets go too. On the floor it comes after him on its arms and brings one of them down. New:
//   sail    on the floor it stands up behind its own skirt, spread, all suckers and the beak in the middle, and holds it; then it is over him: step back
//   guard   it draws in and is a stone: one light blow is lost on it
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const INK = set('cistocto', 'ink', 3);
export default own('cistocto', {
  ring: 'squelch', fell: 'squeal', lands: 'squelch', wide: 18, guard: { odds: 0.34, r: 56 },
  may: (e) => !e.hang, size: () => [9, 26],
  init(e, F) { e.hang = e.spawned === 'ceiling'; e.spits = 0; if (e.hang) play(e, F, 'hang'); },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'stuck'; if (e.hang) e.vx = e.vy = 0; },
  hit(e, dmg, a, F) {
    pays(e, F, dmg, a); if (!e.hang) { if (open(e)) return true; return; } if (e.hp - dmg <= 0) { e.hang = false; return true; }
    if (e.hp - dmg < e.hpMax * 0.55 || a.cls === 'heavy') { F.releaseToken(e); e.hang = false; e.vy = 0; play(e, F, 'fall'); e.hd = true; } else if (e.state !== 'sag') { F.releaseToken(e); play(e, F, 'hurtH'); e.cd = Math.max(e.cd, 14); } return true;
  },
  // two of them, the second to one side of him and then to the other: both places marked
  ev(e, F, v, x, y) {
    if (v !== 'ink') return; const p = F.p, g = 0.05; e.spits++;
    for (let i = 0; i < 2; i++) { const tx = p.x + (i ? (e.spits & 1 ? -44 : 44) : 0), T = 46 + i * 12, f = F.floorAt(tx, p.y - 30, p.y + 60) ?? p.y; F.rune(tx, f, T, { w: 16 }); F.shoot(e, { x, y, vx: (tx - x) / T, vy: (f - 4 - y) / T - 0.5 * g * T, g, r: 5, parry: true, life: T + 30, dmg: Math.ceil(F.st(e).atk * 0.8), frames: INK, dur: 4, flip: tx < x }); }
  },
  hang(e, F) {
    const p = F.p, dx = Math.abs(F.dx(e)), dy = F.dy(e), s = Math.sign(F.dx(e)); if (p.dead) return; F.face(e); e.cd--;
    if (dy > 60 && dx > 8 && dx < 260 && e.spits > 1 && F.solid(e.x + s * 14, e.y - F.st(e).h - 6)) e.x += s * 0.7;
    if (dy > 60 && dx < 26 && dy < 400) { const f = F.floorAt(e.x, e.y + 8, e.y + 420); if (f !== null && begin(e, F, 'sag', 'melee', 160)) { F.rune(e.x, f, 44, { w: 28 }); F.telegraph(e, 'heavy', 28, { hold: false }); } return; }
    if (e.cd > 0) return;
    if (dx < 40 && dy > 0 && dy < 60) { begin(e, F, 'lash'); return; }
    if (dx < 230 && dy > 10 && F.seen(e, 10)) begin(e, F, 'spit', 'ranged');
  },
  spit(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'hang'); e.cd = 60; } },
  lash(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'hang'); e.cd = 50; } },
  hurtH(e, F) { if (F.done(e)) play(e, F, 'hang'); },
  sag(e, F) { if (e.tm & 2) e.x += e.tm & 4 ? 1 : -1; if (e.tm > 28) { e.hang = false; e.vy = 0; play(e, F, 'fall'); } },
  fall(e, F) { if (e.ground && e.tm > 2) { F.releaseToken(e); F.sfx('squelch'); F.shake(2); F.spawnFx('dust', e.x - 14, e.y); F.spawnFx('dust', e.x + 14, e.y); play(e, F, 'stuck'); F.anim(e, 'splat'); } },
  stuck(e, F) { if (e.anim === 'splat' && F.done(e)) F.anim(e, 'stuck'); if (e.tm > 44) rest(e, F, 14); },
  attack(e, F) { if (F.done(e)) rest(e, F, 50); },
  sail(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    if (e.hang) { play(e, F, 'hang'); return; } const d = Math.abs(F.dx(e)), dy = F.dy(e); F.face(e);
    if (e.cd <= 0 && e.ground && dy > -40 && dy < 24) { if (e.ncd <= 0 && d > 26 && d < 76 && F.seen(e)) { if (begin(e, F, 'sail', 'melee', 140, F.irnd(380, 560))) return; } if (d < 36 && begin(e, F, 'attack')) return; }
    if (d > 24 && F.walk(e, 0.8)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
