// The Quill Hog, remade (painted by tools/art/foes/redo/beasts/quillhog.mjs). As it did, it waddles after him; near, it puts its head between its feet and comes through him as a ball of quills, and is
// on its back after, with its legs going; at one who keeps off it turns its back, rattles its quills up and looses five of them. While they are up they prick whoever strikes it. New:
//   burst   it goes flat on its belly with every quill laid close, and shivers; and then they are all out at once on every side of it, half as long again. Step back
//   guard   its nose under it and the quills combed ahead: one light blow is lost in the hedge
import { own, play, rest, begin, set, sgn } from './_own.js';
import { pays, open } from '../_beats.js';
const QUILL = set('quillhog', 'quill', 16), dir = (vx, vy) => [QUILL[((Math.round(Math.atan2(vy, vx) / (Math.PI / 8)) % 16) + 16) % 16]], steer = (s) => { s.frames = dir(s.vx, s.vy); };
const UP = /^(bristle|fan|roll|curl)$/;
export default own('quillhog', {
  ring: 'tick', fell: 'squeal', lands: 'thud', wide: 16, guard: { odds: 0.28, r: 58 },
  each(e, F) { e.liveCycle = true; e.harmless = /^(spent|burst|curl)$/.test(e.state); void F; },
  hit(e, dmg, a, F) {
    if (UP.test(e.state) && a && !a.quiet && Math.abs(F.dx(e)) < 60) { F.hurt(Math.ceil(F.st(e).atk * 0.5), e.x); return false; }   // the quills are up
    pays(e, F, dmg, a); if (open(e)) return true;
  },
  ev(e, F, v) {
    if (v !== 'fan') return; const p = F.p, x = e.x - e.face * 10, y = e.y - 18, a0 = Math.atan2(p.y - 30 - y, p.x - x);
    for (let i = -2; i <= 2; i++) { const a = a0 + i * 0.28, vx = Math.cos(a) * 3.4, vy = Math.sin(a) * 3.4 - 0.6; F.shoot(e, { x, y, vx, vy, g: 0.05, frames: dir(vx, vy), dur: 99, r: 4, life: 110, parry: true, think: steer }); }
  },
  curl(e, F) { if (F.done(e)) { e.x0 = e.x; F.face(e); play(e, F, 'roll'); F.sfx('dash'); } },
  roll(e, F) {
    const past = (e.x - F.p.x) * e.face; e.kb = 0;
    if (!F.walk(e, 3.1) || e.tm > 62 || past > 60) { F.releaseToken(e); play(e, F, 'spent'); F.sfx('thud'); F.spawnFx('dust', e.x, e.y); }
  },
  spent(e, F) { if (e.tm > 48) { play(e, F, 'land', 'righted'); } },
  righted(e, F) { if (F.done(e)) rest(e, F, F.irnd(40, 80)); },
  bristle(e, F) { if (F.done(e)) play(e, F, 'fan'); },
  fan(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 90)); },
  burst(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    const p = F.p, d = Math.abs(F.dx(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && Math.abs(p.y - e.y) < 80) {
      if (e.ncd <= 0 && d < 40 && Math.abs(p.y - e.y) < 30 && begin(e, F, 'burst', 'melee', 200, F.irnd(360, 560))) return;
      if (d < 116) { if (begin(e, F, 'curl', 'melee', 220)) return; } else if (d < 210 && begin(e, F, 'bristle', 'ranged')) { e.face = -sgn(F.dx(e)); return; }
    }
    if (d > 40 && F.walk(e, F.st(e).speed || 0.5)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
