// The Barrow Giant, remade (painted by tools/art/foes/redo/bones/bonegiant.mjs). As it did: it lumbers in and the floor shakes; close to, the thighbone comes down out of both its hands and sticks
// there a while; from further off it stamps, and the floor carries that to him. New:
//   doff     it takes off its own head, draws it back and bowls it along the floor. It rolls out, and it rolls home; leap it both ways. Until it has it on again the rest of it stands there blind, and is his
//   guard    the thighbone held across it in both hands: one light blow only rings on it
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const SKULL = set('bonegiant', 'skull', 8), QUAKE = set('bonegiant', 'quake', 4), OLD = ['#5a5262', '#8e8692', '#bdb6b4', '#e2dccc'], EARTH = ['#46556b', '#7a7c79', '#a8ac92'];
const run = (s, F) => { const f = F.floorAt(s.x, s.y - 6, s.y + 14); if (f === null || F.solid(s.x + Math.sign(s.vx) * 4, s.y)) { s.dead = true; return; } s.y = f - 8; if ((s.t & 7) === 0) F.debris(s.x, f - 2, 1, EARTH); };
export default own('bonegiant', {
  ring: 'knock', knell: 'groan', fell: 'knock', lands: 'slam', wide: 14, poise: 0.25, guard: { odds: 0.26, r: 84 },
  each(e, F) {
    e.liveCycle = true; e.harmless = /^(stuck|dazed|doff|bowl|don|smash|stamp)$/.test(e.state);
    if (e.anim === 'walk') { const i = F.frame(e); if ((i === 0 || i === 4) && e.fs !== i && F.seen(e)) F.shake(2); e.fs = i; }
  },
  hit(e, dmg, a, F) { pays(e, F, dmg, a, 0.6); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v === 'slam') { F.shake(6); F.spawnFx('dust', x, e.y - 2); F.spawnFx('dust', x - e.face * 16, e.y - 2); F.debris(x, e.y - 3, 6, EARTH); }
    else if (v === 'quake') { F.shake(6); F.spawnFx('dust', x, e.y - 2); F.spawnFx('dust', x - e.face * 12, e.y - 2); F.shoot(e, { x, y: e.y - 8, vx: e.face * 2.6, vy: 0, r: 7, life: 90, dmg: Math.ceil(F.st(e).atk * 0.7), frames: QUAKE, dur: 4, flip: e.face < 0, ghost: true, think: run }); }
    else if (v === 'skull') {
      const x0 = e.x, dir = e.face; e.out = F.shoot(e, { x, y: e.y - 10, vx: dir * 3.4, vy: 0, r: -99, life: 400, dmg: Math.ceil(F.st(e).atk * 0.8), frames: SKULL, dur: 4, flip: dir < 0, ghost: true, think(s) {   // struck by hand, once on its way out and once on its way home
        if (e.dead || e.dying || !/^(bowl|dazed)$/.test(e.state)) { s.dead = true; F.debris(s.x, s.y, 5, OLD); return; }
        const f = F.floorAt(s.x, s.y - 6, s.y + 16); if (f !== null) s.y = f - 10;
        const p = F.p, way = s.back ? 2 : 1; if (s.hitOn !== way && Math.abs(s.vx) > 0.8 && !p.dead && Math.abs(p.x - s.x) < 14 && p.y > s.y - 6 && p.y - 50 < s.y + 9) { s.hitOn = way; F.hurt(s.dmg, s.x); }
        if (!s.back) { s.vx *= 0.987; const nx = s.x + dir * 12; if (Math.abs(s.vx) < 0.6 || F.wallAt(nx, s.y + 8, 4, 14) || F.floorAt(nx, s.y, s.y + 18) === null) { s.back = 1; s.vx = 0; s.t0 = s.t; } if (s.t % 9 === 0) F.debris(s.x, s.y + 8, 1, EARTH); }
        else if (s.t - s.t0 > 10) { s.vx = Math.max(-3.2, Math.min(3.2, s.vx - dir * 0.16)); if (s.t % 9 === 0) F.debris(s.x, s.y + 8, 1, EARTH); if ((s.x - (x0 + dir * 24)) * dir < 4) { s.dead = true; e.home = 1; } }
      } }) || null;
      if (e.out) F.sfx('knock');
    } else { F.debris(x, y, 10, OLD); F.shake(3); }
  },
  smash(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) { play(e, F, 'stuck'); e.rt = 44; } },
  stuck(e, F) { if (e.tm > e.rt) rest(e, F, F.irnd(40, 70)); },
  stamp(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  doff(e, F) { if (F.frame(e) < 4) F.face(e); if (F.done(e)) { e.home = 0; play(e, F, 'bowl'); } },
  bowl(e, F) { if (F.done(e)) play(e, F, 'blind', 'dazed'); },
  dazed(e, F) { if (e.home || !e.out || e.out.dead || e.tm > 260) { e.out = null; play(e, F, 'don'); } },
  don(e, F) { if (F.done(e)) { F.releaseToken(e); rest(e, F, F.irnd(50, 80)); } },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0) {
      if (d < 80 && dy < 70) { if (begin(e, F, 'smash', 'melee', 170)) return; }
      else if (e.ncd <= 0 && d > 96 && d < 210 && dy < 16 && F.seen(e)) { if (begin(e, F, 'doff', 'ranged', 420, F.irnd(460, 700))) return; }
      else if (d < 220 && dy < 40 && F.seen(e) && begin(e, F, 'stamp', 'ranged', 140)) return;
    }
    if (d > 44 && F.walk(e, 0.4)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
