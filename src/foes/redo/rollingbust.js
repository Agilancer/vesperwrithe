// The Marble Bust, remade (painted by tools/art/foes/redo/heads/rollingbust.mjs). As it did, it rocks toward him on its foot; its eyes
// light, it leans back, and it throws itself down and rolls at him to the wall, rebounds once, and rights itself. New:
//   stamp   it rocks on its foot, side to side, three times and harder each time, leaps, and comes down flat: a run of chips goes out
//           along the floor both ways and dies sixty paces off. Jump it, or be further away
//   guard   it turns its marble back on him: one light blow skids off the cloak
import { own, play, rest, begin, set } from './_own.js';
const WAVE = set('rollingbust', 'wave', 4), ROLL = [-12, -28, 24, 28];
// the lane a roll will take, dotted along the floor to the wall (or a long way on)
function lane(e, F, dir, ticks) { let x = e.x; for (let i = 0; i < 30 && !F.solid(x + dir * 12, e.y - 8) && F.floorAt(x + dir * 12, e.y - 12, e.y + 12) !== null; i++) x += dir * 10; F.rune(e.x + dir * 12, e.y - 2, ticks, { to: [x, e.y - 2] }); }
function chips(e, F, dir) {
  F.shoot(e, { x: e.x + dir * 12, y: e.y - 5, vx: dir * 2.5, vy: 0, r: 5, life: 22, ghost: true, frames: WAVE, dur: 3, flip: dir < 0, dmg: Math.ceil(F.st(e).atk * 0.7), think(s, G) { const f = G.floorAt(s.x, s.y - 8, s.y + 14); if (f === null || G.solid(s.x + dir * 4, s.y - 4)) s.dead = true; else s.y = f - 5; } });
}
export default own('rollingbust', {
  ring: 'clank', lands: 'door', fell: 'door', guard: { odds: 0.3, r: 76 },
  tip(e, F) { if (F.done(e)) { play(e, F, 'roll'); e.run = 0; e.dir = e.face; e.rb = 0; F.sfx('thud'); } },
  roll(e, F) {
    e.run++; e.face = e.dir; const r = F.step(e, e.dir * 3.4, false); if (!e.hd && F.strike(e, ROLL)) e.hd = true; if (e.run % 12 === 0) F.sfx('step');
    if (r === 1 && !e.rb && e.run > 10) { e.state = 'rebound'; e.rb = 20; F.sfx('thud'); F.shake(3); F.spawnFx('dust', e.x + e.dir * 10, e.y); F.jump(e, 2.2, -e.dir * 0.6); F.telegraph(e, 'glint', 20, { hold: false, tip: [-6, -32, 6, 6] }); lane(e, F, -e.dir, 20); return; }
    if (r || e.run > 90) { play(e, F, 'rise'); F.releaseToken(e); if (r === 1) { F.sfx('thud'); F.shake(3); F.spawnFx('dust', e.x + e.dir * 10, e.y); } }
  },
  rebound(e, F) { e.at = 0; if (--e.rb <= 0 && e.ground) { e.dir = -e.dir; e.face = e.dir; e.state = 'roll'; e.run = 0; e.rb = 1; e.hd = false; F.sfx('dash'); } },
  rise(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  stamp(e, F) { if (F.done(e)) { rest(e, F, F.irnd(60, 100)); } },
  ev(e, F, v) {
    if (v === 'knock') { F.sfx('knock'); F.spawnFx('dust', e.x, e.y); }
    else if (v === 'leap') { F.jump(e, 3.4, e.face * 0.5); F.sfx('jump'); }
    else if (v === 'slam') { if (!e.ground) { e.at -= 2; e.fi--; return; } F.sfx('door'); F.shake(5); for (const x of [-15, -8, 8, 15]) F.spawnFx('dust', e.x + x, e.y); chips(e, F, 1); chips(e, F, -1); }
  },
  free(e, F) {
    F.face(e); const ad = Math.abs(F.dx(e));
    if (e.cd <= 0 && ad < 200 && Math.abs(F.dy(e)) < 24 && F.seen(e) && e.ground) { if (e.ncd <= 0 && ad < 62) { if (begin(e, F, 'stamp', 'melee', 170, F.irnd(660, 880))) return; } else if (begin(e, F, 'tip', 'melee', 200)) { lane(e, F, e.face, 22); return; } }
    const go = ad > 90 ? 1 : ad < 40 ? -1 : 0; if (go && e.cornered <= 0 && e.ground) { if (e.anim !== 'walk') { F.anim(e, 'walk', true); e.state = 'walk'; } if (F.step(e, e.face * go * 0.4)) e.cornered = 40; } else if (e.anim !== 'idle') { F.anim(e, 'idle'); e.state = 'idle'; }
  },
  steady: (e, a) => a.cls !== 'heavy' && /roll|tip|rebound|stamp/.test(e.state) || e.state === 'roll' || e.state === 'rebound',
  init(e) { e.cornered = 0; },
}, { agile: false });
