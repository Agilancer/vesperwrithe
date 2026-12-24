// The Brass Golem, remade (painted by tools/art/foes/redo/constructs/brassgolem.mjs). As it did: it walks him down and drives a fist like a keg at the
// height of his chest; after three blows it is over its pressure, swings its grate open and vents, whoever is by, and stands there empty; and from
// further off it stokes, head down, and comes. New:
//   whirl   both arms straight out from the shoulder, and all of it above the belt goes round. Under them, or out of their reach
//   guard   its steel dome brought round before it: one light blow rings off
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const STEAM = set('brassgolem', 'steam', 5), BRASS = ['#6d3b37', '#995f3f', '#c18b4a', '#ffe49a'], EMPTY = 4;   // the key of `vent` it stands empty from
const near = (e, F, up, down = 24) => { const d = F.dy(e); return d > -up && d < down; };
function scald(s, F) { const p = F.p; if (s.t < 22 && s.t % 10 === 0 && !p.dead && Math.abs(p.x - s.x) < 30 && Math.abs(p.y - 27 - s.y) < 34) F.hurt(s.dmg, s.x); if (s.t >= 25) s.dead = true; }
const run = (e, F) => { play(e, F, 'ram'); e.x0 = F.p.x; F.sfx('dash'); F.trail(e, 40); };
const empty = (e, F) => { F.releaseToken(e); play(e, F, 'spent'); };
export default own('brassgolem', {
  ring: 'clang', fell: 'clang', lands: 'slam', wide: 20, poise: 0.35, guard: { odds: 0.28, r: 74, cd: [260, 380] },
  steady: () => true, init(e) { e.taken = 0; e.cd2 = 200; },
  hit(e, dmg, a, F) { const w = e.state === 'vent' && F.frame(e) >= EMPTY; if (w) { const s = e.state; e.state = 'spent'; pays(e, F, dmg, a, 0.8); e.state = s; return true; } if (!a.quiet && !(e.state === 'guard')) e.taken++; pays(e, F, dmg, a); if (open(e)) return true; },
  each(e) { e.liveCycle = true; e.harmless = e.state === 'spent' || e.state === 'vent' || e.state === 'ram'; if (e.cd2 > 0) e.cd2--; },   // (venting, the steam hurts, not it; ramming, its one blow does, and he can go over that)
  ev(e, F, v, x, y) {
    if (v === 'steam') { F.shoot(e, { x: e.x, y: e.y - 30, r: -999, ghost: true, pierce: true, frames: STEAM, dur: 5, life: 30, dmg: Math.ceil(F.st(e).atk * 0.6), think: scald }); F.sfx('dash'); }
    else if (v === 'burst') { F.debris(x, y, 10, BRASS); F.spawnFx('burst_big', x, y); F.sfx('thud'); } else if (v === 'crash') { F.shake(4); F.debris(x, y, 6, BRASS); }
  },
  punch(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  vent(e, F) { if (F.done(e)) rest(e, F, F.irnd(30, 50)); },
  stoke(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) run(e, F); },
  ram(e, F) { if (!e.hd && F.strike(e, [2, -48, 26, 46])) e.hd = true; if (e.tm % 9 === 0) F.spawnFx('dust', e.x - e.face * 12, e.y); if (!F.walk(e, 2.8, true)) { F.shake(4); F.debris(e.x + e.face * 12, e.y - 30, 8, BRASS); F.sfx('slam'); empty(e, F); } else if (e.tm > 56 || (e.x - e.x0) * e.face > 40) empty(e, F); },
  spent(e, F) { if (e.tm > 56) rest(e, F, F.irnd(40, 70)); },
  whirl(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)); F.face(e);
    if (e.ground && d < 60 && (e.taken >= 3 || e.cd2 <= 0) && near(e, F, 60) && begin(e, F, 'vent', 'melee', 150)) { e.taken = 0; e.cd2 = 260; F.telegraph(e, 'heavy', 26, { hold: false }); return; }
    if (e.cd <= 0 && e.ground) {
      if (e.ncd <= 0 && d < 64 && near(e, F, 60) && F.seen(e)) { if (begin(e, F, 'whirl', 'melee', 150, F.irnd(420, 640))) return; }
      else if (d > 80 && d < 190 && near(e, F, 24) && F.seen(e)) { if (begin(e, F, 'stoke', 'melee', 200)) { F.telegraph(e, 'heavy', 38, { hold: false }); return; } }
      else if (d < 44 && near(e, F, 40) && begin(e, F, 'punch', 'melee', 110)) return;
    }
    if (d > 38 && F.walk(e, 0.56)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
