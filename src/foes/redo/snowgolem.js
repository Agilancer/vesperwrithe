// The Snow Golem, remade (painted by tools/art/foes/redo/frost/snowgolem.mjs). As it did: it lumbers; tears a lump of old snow off its own shoulder and hurls it; close to, it brings both fists down;
// and it stoops, and rolls two balls of itself at him along the floor, one after the other, and is short of breath then. New:
//   sink     it lets itself go and is a drift, and the drift runs along the floor to where he stands, and stops, and shakes; and there it stands up again. Be off the mark
//   guard    its forearms up before its face: one light blow only knocks snow off
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const BALL = set('snowgolem', 'ball', 4), SNOW = ['#6781bc', '#99b5d9', '#cbe4ec', '#efffff'];
const burst = (s, F) => { F.debris(s.x, s.y, 7, SNOW); F.sfx('thud'); };
const along = (s, F) => { const f = F.floorAt(s.x, s.y - 6, s.y + 20); if (f === null || F.wallAt(s.x + Math.sign(s.vx) * 8, f, 4, 14)) s.dead = true; else { s.y = f - 9; if (s.t % 8 === 0) F.debris(s.x, f - 2, 1, SNOW); } };
export default own('snowgolem', {
  ring: 'thud', knell: 'thud', fell: 'groan', lands: 'slam', wide: 18, poise: 0.2, guard: { odds: 0.28, r: 70 },
  each(e) { e.liveCycle = true; e.harmless = /^(spent|sink|burrow|swell|slam)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v === 'throw') { const dx = Math.abs(F.p.x - x), vx = e.face * F.clamp(dx / 45, 1.4, 3), t = Math.max(1, dx / Math.abs(vx)); F.shoot(e, { x, y, vx, vy: F.clamp((F.p.y - 24 - y) / t - 0.07 * t, -5, 3), g: 0.14, r: 6, parry: true, life: 150, frames: BALL, dur: 5, flip: e.face < 0, onEnd: burst }); }
    else if (v === 'roll' || v === 'roll2') { const f = F.floorAt(x, e.y - 20, e.y + 20) ?? e.y; F.shoot(e, { x, y: f - 9, vx: e.face * (v === 'roll' ? 2.4 : 3.1), vy: 0, r: 7, life: 90, frames: BALL, dur: 4, flip: e.face < 0, ghost: true, think: along, onEnd: burst }); }
    else if (v === 'slam') { F.shake(6); F.spawnFx('dust', x, e.y); F.spawnFx('dust', x + e.face * 16, e.y); F.debris(x, e.y - 3, 8, SNOW); }
    else { F.debris(x, y, v === 'burst' ? 14 : 8, SNOW); if (v === 'burst') { F.shake(5); F.spawnFx('dust', e.x + 18, e.y); F.spawnFx('dust', e.x - 18, e.y); } }
  },
  throw(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) rest(e, F, F.irnd(70, 100)); },
  slam(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) rest(e, F, F.irnd(80, 110)); },
  stoop(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'bowl'); },
  bowl(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); e.rt = 50; } },
  spent(e, F) { if (e.tm > e.rt) rest(e, F, F.irnd(40, 60)); },
  sink(e, F) { if (F.done(e)) play(e, F, 'drift', 'burrow'); },
  burrow(e, F) {   // (not `drift`, which the core takes for liberty, nor `under`, which is a drawing of its own)
    const d = F.dx(e); if (Math.abs(d) > 3) e.face = Math.sign(d); if (e.tm % 7 === 0) F.debris(e.x - e.face * 14, e.y - 2, 1, SNOW);
    if (Math.abs(d) < 6 || e.tm > 130 || !F.walk(e, 2)) { play(e, F, 'swell'); F.rune(e.x, e.y, 36, { w: 44 }); F.telegraph(e, 'heavy', 34, { hold: false, tip: [-4, -36, 8, 8] }); }
  },
  swell(e, F) { if (e.tm > 34) play(e, F, 'burst'); },
  burst(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); e.rt = 46; } },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0) {
      if (d < 46 && dy < 40) { if (begin(e, F, 'slam', 'melee', 170)) return; }
      else if (e.ncd <= 0 && d > 56 && d < 200 && dy < 16 && F.seen(e)) { if (begin(e, F, 'sink', 'melee', 320, F.irnd(460, 700))) return; }
      else if (d > 60 && d < 190 && dy < 24 && F.seen(e) && (e.n = (e.n || 0) + 1) % 2 === 0) { if (begin(e, F, 'stoop', 'ranged', 200)) return; }
      else if (d > 70 && d < 230 && F.seen(e) && begin(e, F, 'throw', 'ranged', 160)) return;
    }
    if (d > 40 && F.walk(e, 0.32)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
