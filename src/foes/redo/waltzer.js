// The Ballroom Shade, remade (painted by tools/art/foes/redo/spectres/waltzer.mjs). As it did, it takes its steps to and fro before him, curtseys, and
// goes through him spinning, low and then high (jump the one, duck the other), and comes back again if it is hurt; and it is giddy after. New:
//   fan     her fan comes open with a crack and she bends right back with it up behind her; then all of it goes along the floor before her, and a
//           leaf of cold air stands up off it and runs at his ankles. Jump it
//   guard   the fan spread before her face: one light blow is turned on its ribs
import { own, play, rest, begin, set, slow } from './_own.js';
import { pays, open } from '../_beats.js';
const GUST = set('waltzer', 'gust', 4), sink = (e, F, up, k = 0.8) => { e.vx *= k; e.vy = F.clamp((F.p.y - up - e.y) * (up > 9 ? 0.2 : 0.1), -3, 3); F.move(e); };
export default own('waltzer', {
  ring: 'tick', fell: 'groan', lands: 'step', wide: 14, guard: { odds: 0.32, r: 62 },
  each(e, F) { e.liveCycle = true; e.x = F.clamp(e.x, 18, F.G.rw - 18); e.harmless = /^(spin|spent|sink)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x) {
    if (v !== 'gust') return; const f = F.floorAt(e.x, e.y - 12, e.y + 60) ?? e.y; F.spawnFx('dust', x, f);
    F.shoot(e, { x, y: f - 9, vx: e.face * 2.9, vy: 0, r: 7, life: 62, token: true, frames: GUST, dur: 4, flip: e.face < 0, dmg: Math.ceil(F.st(e).atk * 0.8), think(s) { const g = F.floorAt(s.x, s.y - 4, s.y + 24); if (g === null) s.dead = true; else s.y = g - 9; } });
  },
  step(e, F) { if (++e.run > 18) { rest(e, F, 4); e.vx *= 0.5; return; } e.vx = e.dir * 2.4 * Math.sin((e.run / 18) * Math.PI); e.vy = F.clamp((F.p.y - 2 - e.y) * 0.08, -2, 2); F.move(e); F.face(e); },
  bow(e, F) { sink(e, F, e.hi ? 40 : 2, e.hi ? 0.8 : 0.85); if (F.done(e)) { play(e, F, 'spin'); e.run = 0; e.dir = Math.sign(F.dx(e)) || e.face; F.trail(e, 30); F.sfx('dash'); } },
  lift(e, F) { this.bow(e, F); },
  sink(e, F) { const f = F.floorAt(e.x, e.y - 4, e.y + 70); e.vx *= 0.86; e.vy = 1.7; F.move(e); if (f === null || f - e.y < 3 || e.tm > 30) { play(e, F, 'spent'); F.sfx('step'); } },
  spin(e, F) {
    e.run++; e.vx = e.dir * 3.2; e.vy = e.hi ? 0 : F.p.onGround ? (F.p.y - e.y) * 0.04 : 0; const x = F.clamp(e.x + e.vx, 20, F.G.rw - 20), end = x !== e.x + e.vx; e.vx = x - e.x; F.move(e);   // (the room's end stops it: it does not waltz out through the wall)
    if (end || e.run > 56 || (F.dx(e) * e.dir < -70 && e.run > 20)) { e.vx = 0; if (!e.back && e.hp < e.hpMax * 0.6) { e.back = 1; F.face(e); play(e, F, e.hi ? 'lift' : 'bow'); return; } e.back = 0; play(e, F, e.hi ? 'sink' : 'spent'); F.releaseToken(e); }
  },
  spent(e, F) { const f = F.floorAt(e.x, e.y - 4, e.y + 60); e.vx *= 0.8; e.vy = f === null ? 0 : F.clamp((f - e.y) * 0.16, -2, 2.6); F.move(e); if (e.tm > 38) { e.beat = 0; rest(e, F, F.irnd(20, 40)); } },
  fan(e, F) { if (F.frame(e) < 4) sink(e, F, 0); else slow(e, F, 0.8); if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  shaken(e) { e.back = 0; },
  free(e, F) {
    const p = F.p, s = Math.sign(e.x - p.x) || 1, ad = Math.abs(F.dx(e)); F.fly(e, F.clamp(p.x + s * 80, 30, F.G.rw - 30), p.y, 0.05, 1); const w = Math.abs(e.vx) > 0.5 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w); F.face(e);
    if (e.cd > 0 || ad > 180 || Math.abs(F.dy(e)) > 66) return; const f = F.floorAt(e.x, e.y - 12, e.y + 40);
    if (e.ncd <= 0 && ad > 44 && ad < 130 && p.onGround && f !== null && Math.abs(f - p.y) < 8 && F.seen(e) && begin(e, F, 'fan', 'ranged', 200, F.irnd(460, 680))) return;
    if (!F.pressed(e) && (e.beat = (e.beat || 0) + 1) < 3) { play(e, F, 'step'); e.run = 0; e.dir = (Math.sign(F.dx(e)) || 1) * (ad > 100 ? 1 : ad < 56 ? -1 : e.beat & 1 ? 1 : -1); F.sfx('step'); return; }
    if (begin(e, F, e.hi ? 'bow' : 'lift', 'melee', 200)) { e.beat = 0; e.hi = !e.hi; }
  },
});
