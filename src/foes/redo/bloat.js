// The Bloat, remade (painted by tools/art/foes/redo/deep/bloat.mjs). As it did, it paddles after him, and close to it fills itself and throws its spines out all round; struck while it fills, it is let down, and is off
// backward whistling. New:
//   swell   it fills to the skin with its nose up, and lets itself go: down it drops like a ball, and like a ball it rolls at him, spines and all. Go over it. It fetches up flat, and pants
//   guard   it tucks its nose under and stands its spines out: one light blow is pricked, and that is all
import { own, play, rest, begin, set, slow, sgn } from './_own.js';
import { pays, open } from '../_beats.js';
const SPINE = set('bloat', 'spine', 16);
const down = (e, F) => { const f = F.floorAt(e.x, e.y - 4, e.y + Math.max(1, e.vy) + 1); if (f !== null && e.vy >= 0) { e.y = f; const v = e.vy; e.vy = 0; return v || 1; } e.vy = Math.min(5.4, e.vy + 0.26); e.y += e.vy; return 0; };
export default own('bloat', {
  ring: 'tick', fell: 'squeal', lands: 'squelch', wide: 7, guard: { odds: 0.2, r: 46 }, low: (e) => e.state === 'bowl' || e.state === 'spent',
  steady: (e) => e.state === 'bowl' || e.state === 'burst',
  each(e) { e.liveCycle = true; e.harmless = /^(inflate|burst|deflate|swell|bowl|squash|spent)$/.test(e.state); },
  hit(e, dmg, a, F) {
    pays(e, F, dmg, a); if (open(e)) return true;
    if ((e.state === 'inflate' || e.state === 'swell') && !a.quiet && e.hp - dmg > 0) { F.releaseToken(e); e.vx = sgn(e.x - F.p.x) * 3.4; e.vy = -1.4; play(e, F, 'deflate'); F.sfx('squeal'); return true; }
  },
  inflate(e, F) { slow(e, F, 0.9); F.move(e); if (F.done(e)) play(e, F, 'burst'); },
  ev(e, F, v, x, y) { if (v !== 'spines') return; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a); F.shoot(e, { x: x + c * 19, y: y + s * 19, vx: c * 2.6, vy: s * 2.6, r: 3, life: 70, parry: true, token: true, frames: [SPINE[((Math.round(a / (Math.PI / 8)) % 16) + 16) % 16]] }); } },
  burst(e, F) { if (F.done(e)) play(e, F, 'deflate'); },
  deflate(e, F) { e.vx *= 0.95; e.vy *= 0.95; F.move(e); if (F.done(e)) rest(e, F, 120); },
  swell(e, F) { slow(e, F, 0.9); F.move(e); if (e.tm < 26) F.face(e); if (F.done(e)) { play(e, F, 'bowl'); e.vx = e.vy = 0; e.run = e.flat = 0; } },
  // down; and then along
  bowl(e, F) {
    const v = down(e, F); if (!v) { if (e.y > F.G.rh + 30) F.gone(e); return; } if (v > 1.5) { F.sfx('thud'); F.shake(2); F.spawnFx('dust', e.x - 10, e.y); F.spawnFx('dust', e.x + 10, e.y); if (!e.run) { F.face(e); F.anim(e, 'squash', true); e.flat = 5; } }
    if (e.flat > 0) { if (--e.flat === 0) F.anim(e, 'bowl', true); return; }
    e.run++; const n = e.x + e.face * 2.7; if (F.solid(n + e.face * 13, e.y - 14) || e.run > 60) { if (e.run <= 60) { F.sfx('knock'); e.kb = -e.face * 1.6; } F.releaseToken(e); play(e, F, 'spent'); return; } e.x = n; if (e.run % 9 === 0) F.spawnFx('dust', e.x - e.face * 12, e.y);
  },
  spent(e, F) { down(e, F); if (e.tm > 66) { e.vy = -1.6; rest(e, F, F.irnd(60, 100)); } },
  free(e, F) {
    F.face(e); F.fly(e, F.p.x - e.face * 20, F.p.y - 40, 0.04, 0.7); if (e.anim !== 'idle') F.anim(e, 'idle'); if (e.cd > 0 || !F.seen(e)) return; const d = Math.abs(F.dx(e));
    if (e.ncd <= 0 && F.p.onGround && d > 30 && d < 130) { const f = F.floorAt(e.x, e.y, e.y + 90); if (f !== null && Math.abs(f - F.p.y) < 14 && begin(e, F, 'swell', 'melee', 260, F.irnd(480, 720))) return; }
    if (F.dist(e) < 70) begin(e, F, 'inflate', 'ranged', 120);
  },
});
