// The Chandelier, remade (painted by tools/art/foes/redo/mimics/chandelier.mjs). As it did, it hangs in the vault, and rocks till two of its flames come off and burn where they fall; it lets go of its chain over a man who
// walks beneath it (the floor is marked); and once it is down it gets up on its arms, and goes for him with the fore pair of them. New:
//   wind    its arms drawn in, it winds itself round; and then comes at him along the floor spinning, its four flames one hoop of fire. Go over it. That has put them out, and it
//           does not know which way it is looking
//   guard   its arms shut round it like a cage: one light blow rings on them
import { own, play, rest, begin, set, glow } from './_own.js';
import { pays, open } from '../_beats.js';
const DRIP = set('chandelier', 'drip', 4), BURN = set('chandelier', 'burn', 6), LINK = set('chandelier', 'link', 4), UP = { hang: 1, sway: 1, creak: 1 };
const lit = (s, F) => { if (s.t > s.life) return; const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null) return; F.sfx('candle'); F.shoot(s.from, { x: s.x, y: f - 6, r: 7, life: 59, ghost: true, pierce: true, token: true, frames: BURN, dur: 10, dmg: Math.ceil(s.dmg * 0.6) }); };
export default own('chandelier', {
  poise: 0.14, ring: 'clang', fell: 'clang', lands: 'slam', wide: 24, guard: { odds: 0.26, r: 60 }, low: (e) => !UP[e.state] && e.state !== 'drop' && e.state !== 'down',
  // the chain, from the plate in the vault to the crown of it; and what is left of that when it has let go
  under(ctx, e, sx, sy, F) {
    if (e.cy === undefined) return; const y0 = sy - (e.y - e.cy), hung = UP[e.state], x0 = sx - (e.x - e.cx), i = hung ? F.frame(e) : 0, y1 = sy - (e.state === 'creak' ? 33.6 - i * 1.6 : 34.6), x1 = sx + (e.state === 'creak' ? [-1, 1, -1, 1][i] : e.state === 'sway' ? [-2.4, 0, 2.4, 0][i] : [0, -0.5, 0, 0.5][i] || 0) * e.face, n = hung ? Math.max(1, Math.round((y1 - y0 - 5) / 4)) : 3;
    F.drawFrame(ctx, e, LINK[3], Math.round(x0), Math.round(y0), false, null);
    for (let k = 0; k < n; k++) { const t = (k + 1) / n, y = hung ? y0 + 5 + ((y1 - y0 - 5) / n) * k : y0 + 5 + k * 4; F.drawFrame(ctx, e, LINK[k === 0 && e.state === 'creak' ? 2 : !hung && k === n - 1 ? 2 : k & 1], Math.round(hung ? x0 + (x1 - x0) * t : x0), Math.round(y), false, null); }
  },
  steady: (e) => !!UP[e.state] || e.state === 'drop' || e.state === 'whirl',
  size: (e) => (UP[e.state] ? [14, 26] : [13, 30]),
  init(e, F) {
    if (e.spawned === 'ceiling') { e.cy = e.y - 26; e.cx = e.x; e.y += 28; }   // its chain goes up into the vault
    const f = F.floorAt(e.x, e.y, e.y + 400); if (e.spawned !== 'ceiling' || f === null || f - e.y < 60) { e.cy = undefined; if (f !== null) { e.y = f; e.ground = true; } return; }   // too low a vault: it is already down
    e.fl = f; play(e, F, 'hang'); e.cd = F.irnd(20, 50);
  },
  each(e, F) { e.liveCycle = true; e.harmless = !/^(idle|walk|hurt)$/.test(e.state); const out = e.state === 'spent'; glow(e, F, e.x, e.y - (UP[e.state] ? 20 : 34), !e.dying && !out); if (UP[e.state]) e.kb = 0; else if (e.state !== 'drop' && e.state !== 'down' && !e.dying) { const f = F.floorAt(e.x, e.y - 6, e.y + 5); if (f !== null) { e.y = f; e.ground = true; } else e.y += 4; } },   // it flies for the core's purposes; it does not, though
  hit(e, dmg, a, F) { if (UP[e.state]) { if (e.hp - dmg > 0) drop(e, F); return true; } pays(e, F, dmg, a); if (open(e)) return true; },
  hang(e, F) {
    if (F.p.dead) return; e.cd--; const d = Math.abs(F.dx(e)), under = F.dy(e) > 0 && F.dy(e) < 300; if (!under || !F.aware(e)) return;
    if (d < 34) { play(e, F, 'creak'); F.rune(e.x, e.fl ?? F.p.y, 36, { w: 30 }); F.telegraph(e, 'heavy', 24, { hold: false, tip: [0, -42], socket: true }); F.sfx('creak'); return; }
    if (d < 190 && e.cd <= 0 && F.seen(e, 0) && F.claimToken(e, 1, 90, 'ranged')) { play(e, F, 'sway'); F.telegraph(e, 'glint', 24, { hold: false, tip: [0, -42], socket: true }); }
  },
  sway(e, F) {
    if (e.tm < 28) return; const st = F.st(e); for (let i = 0; i < 2; i++) F.mortar(e, { x: e.x + (i ? 15 : -15), y: e.y - 22, time: 44 + i * 16, off: i ? 40 * (Math.sign(F.p.vx || 0) || Math.sign(F.dx(e)) || 1) : 0, lead: 0.3, g: 0.13, w: 18, r: 4, token: true, frames: DRIP, dur: 4, onEnd: lit, dmg: Math.ceil(st.atk * 0.7) });
    F.sfx('candle'); F.releaseToken(e); play(e, F, 'hang'); e.cd = F.irnd(56, 84);
  },
  creak(e, F) { if (e.tm > 26) drop(e, F); },
  drop(e, F) {
    e.vy = Math.min(6, e.vy + 0.3); const f = F.floorAt(e.x, e.y - 1, e.y + e.vy + 1); if (!e.hd && F.strike(e, [-14, -26, 28, 28])) e.hd = true;
    if (f === null) { e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e); return; } e.y = f; e.vy = 0; e.ground = true; play(e, F, 'idle', 'stuck'); F.sfx('slam'); F.shake(4); F.spawnFx('dust', e.x - 14, e.y); F.spawnFx('dust', e.x + 14, e.y);
  },
  // off a ledge that was in its way, and down to his floor
  down(e, F) { e.vy = Math.min(6, e.vy + 0.3); const f = e.tm > 3 ? F.floorAt(e.x, e.y - 1, e.y + e.vy + 1) : null; if (f === null) { e.y += e.vy; if (e.y > F.G.rh + 40) F.gone(e); return; } e.y = f; e.vy = 0; e.ground = true; F.sfx('clang'); rest(e, F, 20); },
  stuck(e, F) { if (e.tm > 40) rest(e, F, 16); },
  lunge(e, F) { const i = F.frame(e); if (i === 2) F.step(e, e.face * 2); if (F.done(e)) { if (!e.twice && Math.abs(F.dx(e)) < 70 && Math.abs(F.dy(e)) < 30) { e.twice = 1; F.face(e); play(e, F, 'lunge'); return; } e.twice = 0; rest(e, F, F.irnd(44, 70)); } },
  wind(e, F) { if (e.tm < 30) F.face(e); if (F.done(e)) { play(e, F, 'whirl'); e.run = 0; F.sfx('dash'); } },
  whirl(e, F) { const v = Math.min(3, 1.2 + e.tm * 0.12); e.run += v; if (F.G.tick % 5 === 0) F.spawnFx('spark', e.x - e.face * 18, e.y - 22); const b = F.step(e, e.face * v); if (b || e.run > 190 || (F.dx(e) * e.face < -56 && e.run > 60)) { if (b) { F.sfx('clang'); F.shake(2); e.kb = -e.face * 1.4; } F.releaseToken(e); F.sfx('candle'); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 70) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); F.face(e); e.vx = e.vy = 0;
    if (e.cd <= 0 && e.ncd <= 0 && d > 44 && d < 150 && dy < 14 && F.p.onGround && F.seen(e) && begin(e, F, 'wind', 'melee', 260, F.irnd(480, 700))) return;
    if (F.dy(e) > 24 && d < 60 && !F.solid(e.x, e.y + 6) && F.floorAt(e.x, e.y + 8, F.p.y + 8) !== null) { play(e, F, 'drop', 'down'); e.vy = 2; return; }
    if (e.cd <= 0 && d < 46 && dy < 30 && begin(e, F, 'lunge')) return;
    if (d > 40 && F.walk(e, F.st(e).speed || 0.75)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
function drop(e, F) { F.releaseToken(e); play(e, F, 'drop'); e.vy = 0; F.sfx('door'); }
