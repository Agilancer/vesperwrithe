// The Roller Beetle, remade (painted by tools/art/foes/redo/insects/roller.mjs). As it did, it shuts into a ball and comes rolling: the first wall
// sends it back and the second leaves it on its back with its legs in the air; close to, it bounces over his head and comes at him from behind.
// Rolling, its shell turns everything but a heavy blow. New:
//   kick    it turns its back on him, rump up, and scrapes; then three stones come over it, one for where he stands and two for behind him, and each
//           place is marked. Walk in under them, or knock one away
//   guard   it sits down flat with all of itself in under the rim: one light blow rings off; a heavy one gets under it and it goes over
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const PEB = set('roller', 'peb', 4), hard = (a) => a.cls === 'heavy' || a.cls === 'crush' || a.kind === 'mace';
export default own('roller', {
  ring: 'clank', fell: 'squeal', lands: 'thud', wide: 16, guard: { odds: 0.34, r: 60 },
  hit(e, dmg, a, F) {
    const s = e.state, live = e.hp - dmg > 0;
    if (s === 'roll' || s === 'turnabout' || s === 'bounce') { if (!hard(a)) { F.sfx('clank'); return false; } if (live) { F.releaseToken(e); play(e, F, 'hurtB', 'opens'); } return true; }
    if (live && s === 'guard' && hard(a)) { F.releaseToken(e); play(e, F, 'tip'); e.kb = (Math.sign(e.x - F.p.x) || 1) * 1.6; return true; }
    pays(e, F, dmg, a); if (open(e)) return true;
  },
  each(e) { e.liveCycle = true; e.harmless = /^(dazed|tip|right|opens)$/.test(e.state); },
  // the first where he stands, the others behind him: each place is marked as they go up
  ev(e, F, v, x, y) {
    if (v !== 'peb') return; F.sfx('swing'); const p = F.p, T = 62, g = 0.24;
    for (const off of [0, 48, 96]) { const tx = F.clamp(p.x + e.face * off, 12, F.G.rw - 12), f = F.floorAt(tx, p.y - 40, p.y + 80) ?? p.y; F.rune(tx, f, T, { w: 20 }); F.shoot(e, { x, y, vx: (tx - x) / T, vy: (f - y) / T - 0.5 * g * T, g, r: 4, parry: true, life: T + 40, frames: PEB, dur: 4, flip: e.face < 0 }); }
  },
  // shut: rolling at him, or up over him
  attack(e, F) {
    if (!F.done(e)) return; F.face(e); F.sfx('dash'); const dx = F.dx(e);
    if (e.over) { F.jump(e, 4.3, F.clamp((dx + Math.sign(dx || 1) * 62) / 68, -2.4, 2.4)); play(e, F, 'roll', 'bounce'); } else play(e, F, 'roll');
  },
  bounce(e, F) { if (!e.hd && F.strike(e, [-10, -20, 20, 20])) e.hd = true; if (e.ground && e.tm > 4) { F.shake(2); F.sfx('thud'); F.spawnFx('dust', e.x, e.y); play(e, F, 'roll', 'turnabout'); } },
  turnabout(e, F) { if (e.tm > 18) { F.face(e); e.walls = 1; F.sfx('dash'); play(e, F, 'roll'); } },   // it spins where it is
  roll(e, F) {
    if (e.tm % 22 === 0) e.hd = false; if (!e.hd && F.strike(e, [-12, -20, 24, 20])) e.hd = true; if (e.tm % 10 === 0) F.spawnFx('dust', e.x - e.face * 10, e.y);
    if (!F.walk(e, 3.2, true)) { if (++e.walls >= 2) { F.releaseToken(e); F.shake(3); F.sfx('thud'); play(e, F, 'dazed'); return; } e.face = -e.face; F.shake(2); F.sfx('thud'); }
    if (e.tm > (e.walls ? 60 : 130) && (F.p.x - e.x) * e.face < -60) { F.releaseToken(e); play(e, F, 'open', 'opens'); }
  },
  opens(e, F) { if (!F.done(e)) return; if (e.anim === 'hurtB') play(e, F, 'open', 'opens'); else rest(e, F, F.irnd(40, 80)); },
  tip(e, F) { if (F.done(e)) play(e, F, 'dazed'); },
  dazed(e, F) { if (e.tm > 60) play(e, F, 'right'); },
  right(e, F) { if (F.done(e)) rest(e, F, F.irnd(30, 60)); },
  kick(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 90)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e);
    if (e.cd <= 0 && e.ground && dy < 40 && d < 240) {
      if (e.ncd <= 0 && d > 64 && d < 190 && F.seen(e) && begin(e, F, 'kick', 'ranged', 150, F.irnd(440, 680))) return;
      if (begin(e, F, 'attack', 'melee', 240)) { e.over = d < 60; e.walls = 0; F.telegraph(e, e.over ? 'heavy' : 'glint', 26, { hold: false, tip: e.over ? [0, -28] : [14, -12] }); return; }
    }
    if (d > 30 && F.walk(e, 0.72)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
