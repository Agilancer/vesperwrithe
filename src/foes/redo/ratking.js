// The Rat King, remade (painted by tools/art/foes/redo/beasts/ratking.mjs). As it did: beside him it swells and comes down flat; from further off it comes over the floor in one ball, and lies there giddy after; and it
// throws one of its own. Struck while it is down, a rat comes away. New:
//   climb, topple  up they go, one on another's shoulders with the crowned one on the top; it was never going to stand, and it comes down along the floor before him: go in under it, or well back
//   guard          nothing of it to be had but backs: one light blow gets no further
import { own, play, rest, begin } from './_own.js';
import { pays, open } from '../_beats.js';
const alive = (k) => k.reduce((n, q) => n + (q.dead ? 0 : 1), 0);
// one of them let go of
function pup(e, F, x, y, vy, vx, flee) {
  for (let i = e.kids.length - 1; i >= 0; i--) if (e.kids[i].dead) e.kids.splice(i, 1);
  const q = F.spawn('rat', x, y, { lv: e.lv, pup: true }); F.sfx('squelch'); if (!q) return; q.face = Math.sign(vx) || 1; F.jump(q, vy, vx); q.bite = 20; q.cd = 40; if (flee) q.flee = flee; e.kids.push(q);
}
export default own('ratking', {
  ring: 'stab', knell: 'squeal', lands: 'squelch', wide: 26, poise: 0.2, fell: 0, guard: { odds: 0.26, r: 70 },
  init(e) { e.kids = []; },
  each(e) { e.liveCycle = true; e.harmless = /^(spent|dazed|swell|flop|gather|heave|climb|topple)$/.test(e.state) || (e.state === 'roll' && !!e.hd); },
  hit(e, dmg, a, F) {
    pays(e, F, dmg, a); const o = open(e);
    if (o && !(e.shed > F.G.tick) && alive(e.kids) < 4) { e.shed = F.G.tick + 50; pup(e, F, e.x + e.face * 8, e.y - 16, 2.8, -e.face * 2, 40); }
    if (o || /^(flop|roll|topple)$/.test(e.state)) return true;
  },
  ev(e, F, v, x, y) {
    if (v === 'thud') { F.shake(3); F.spawnFx('dust', x - 24, e.y); F.spawnFx('dust', x + 24, e.y); }
    if (v === 'pup') pup(e, F, x, y, 2.6, e.face * 2.4);
    if (v === 'free') { F.blood(e.x, e.y - 12, 10, 0, 1); for (let i = 0; i < 3; i++) { const q = F.spawn('rat', e.x + F.rnd(-8, 8), e.y - 12, { lv: e.lv, pup: true }); if (q) { q.face = i & 1 ? 1 : -1; F.jump(q, F.rnd(2.4, 3.6), q.face * F.rnd(1, 2.4)); q.flee = 40; } } }
  },
  swell(e, F) { if (F.done(e)) play(e, F, 'flop'); },
  flop(e, F) { if (F.done(e)) down(e, F, 'spent', 30); },
  gather(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { play(e, F, 'roll'); F.sfx('dash'); e.passed = 0; } },
  roll(e, F) { const go = F.walk(e, 2.8); if (e.tm % 8 === 0) F.spawnFx('dust', e.x - e.face * 14, e.y, { front: false }); if ((e.x - F.p.x) * e.face > 0) e.passed += 2.8; if (!go) { F.shake(3); F.sfx('thud'); } if (!go || e.passed > 46 || e.tm > 70) down(e, F, 'dazed', go ? 46 : 60); },
  heave(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) down(e, F, 'spent', 18); },
  climb(e, F) { if (F.frame(e) < 4) F.face(e); if (F.done(e)) play(e, F, 'topple'); },
  topple(e, F) { if (F.done(e)) down(e, F, 'spent', 44); },
  spent(e, F) { if (e.tm > e.rt) rest(e, F, F.irnd(38, 74)); }, dazed(e, F) { if (e.tm > e.rt) rest(e, F, F.irnd(38, 74)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && d < 260) {
      const level = dy < 40, n = alive(e.kids);
      if (level && e.ncd <= 0 && d > 26 && d < 84 && F.seen(e)) { if (begin(e, F, 'climb', 'melee', 240, F.irnd(400, 620))) return; }
      if (level && d < 48) { if (begin(e, F, 'swell', 'melee', 160)) return; }
      else { e.turn = !e.turn; if (e.turn && level && d < 170 && begin(e, F, 'gather', 'melee', 220)) return; if (n < 3 && begin(e, F, 'heave', 'ranged', 120)) return; }
      e.cd = 20;
    }
    if (d > 34 && F.walk(e, 0.45)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
const down = (e, F, s, n) => { F.releaseToken(e); play(e, F, s === 'dazed' ? 'daze' : 'spent', s); e.rt = n; };
