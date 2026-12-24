// The Dust Devil, remade (painted by tools/art/foes/redo/sky/dustdevil.mjs). As it did: it wanders at him, draws in to a thread and stands, for it has
// picked its line; tears along that and nowhere else, turns once and tears back, and falls slack. A wall breaks it. To a man who stands right by it
// it opens out instead, and pulls, and claps shut. New:
//   fling   the slates it carries go up round its head and it stands on its toe under them; then one goes along the floor, and one at the height
//           of his face. Over the first; under the second
//   guard   squat and shut, hardly a gap between one ribbon and the next: one light blow is spun off it
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const SLATE = set('dustdevil', 'slate', 4);
const drag = (F, v) => { const p = F.p; if (!p.dead && !p.dashT && !F.wallAt(p.x + v * 3, p.y, 7, 50, 18)) p.x += v; };
export default own('dustdevil', {
  ring: 'dash', fell: 'dash', lands: 'step', wide: 18, guard: { odds: 0.3, r: 62 },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  each(e) { e.liveCycle = true; e.harmless = /^(spin|gulp|spent)$/.test(e.state); },
  ev(e, F, v, x, y) { if (v !== 'slate') return; const low = y > e.y - 24; F.shoot(e, { x, y: e.y - (low ? 8 : 42), vx: e.face * 3.3, vy: 0, r: 4, parry: true, life: 110, dmg: Math.ceil(F.st(e).atk * 0.8), frames: SLATE, dur: 3, flip: e.face < 0 }); F.sfx('swing'); },
  // it stands to a thread, and he may see which way it is leaning
  thread(e, F) { if (e.tm < 16) F.face(e); if (e.tm % 6 === 0) F.spawnFx('dust', e.x - e.face * 10, e.y); if (e.tm >= e.wd) { play(e, F, 'spin'); F.sfx('dash'); } },
  spin(e, F) {
    const s = e.tm, r = F.step(e, e.face * Math.min(3.6, 1.4 + s * 0.2)); if (!e.hd && F.strike(e, [-15, -44, 30, 44])) e.hd = true; if (s % 7 === 0) F.spawnFx('dust', e.x - e.face * 12, e.y);
    if (r) { F.debris(e.x, e.y - 14, 8, F.st(e).bits); F.shake(2); e.passes = 9; }
    if (r || s > 50) { if (e.passes++ < 1) { F.face(e); play(e, F, 'thread'); e.wd = 22; F.telegraph(e, 'glint', 20, { hold: false }); } else { F.releaseToken(e); play(e, F, 'spent'); e.rn = r ? 64 : 44; } }
  },
  gulp(e, F) {
    const p = F.p, s = e.tm, d = Math.abs(F.dx(e)); if (d < 110 && d > 10 && Math.abs(F.dy(e)) < 40 && s < 38) drag(F, -Math.sign(p.x - e.x) * Math.min(1.2, s * 0.05)); if (s % 6 === 0 && s < 44) F.spawnFx('dust', e.x + (s % 12 ? 34 : -34), e.y);
    if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); e.rn = 40; }
  },
  spent(e, F) { if (e.tm >= (e.rn || 44)) rest(e, F, F.irnd(30, 60)); },
  fling(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)); F.face(e); const ok = F.walk(e, 0.9 + Math.sin(e.t * 0.05) * 0.3); if (!ok) e.face = -e.face; if (e.anim !== 'walk') F.anim(e, 'walk');
    if (e.cd > 0 || !F.seen(e) || Math.abs(F.dy(e)) > 44 || !e.ground) return;
    if (e.ncd <= 0 && d > 70 && d < 190) { if (begin(e, F, 'fling', 'ranged', 140, F.irnd(400, 620))) e.last = 'fling'; return; }
    if (d < 58 && e.last !== 'gulp' && !F.pressed(e)) { if (begin(e, F, 'gulp', 'melee', 110)) { e.last = 'gulp'; F.telegraph(e, 'heavy', 36, { hold: false }); } return; }
    if (d < 190 && begin(e, F, 'thread', 'melee', 220)) { e.last = 'spin'; e.passes = 0; e.wd = 28; F.telegraph(e, 'glint', 26, { hold: false }); }
  },
});
