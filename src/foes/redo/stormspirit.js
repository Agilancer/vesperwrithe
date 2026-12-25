// The Storm Spirit, remade (painted by tools/art/foes/redo/sky/stormspirit.mjs). As it did, it goes where he goes and stops where he stops; stand still too long and it gathers lightning between its
// hands till it is too bright to look at, draws the line the bolt will take, and hurls it down that line (hurt, twice). Come close and it lets go of all it holds, about itself, and hangs there dim. New:
//   clap     it comes round before him, throws its two arms as wide as they go, and claps them together at the height of his head. Duck, or be out of its arms; it has rained half of itself away after
//   guard    it draws itself in, grey and shut, with the lightning crawling on the outside: one light blow is lost in the cloud
import { own, play, rest, begin, set, hover, slow, sgn } from './_own.js';
import { pays, open } from '../_beats.js';
const BOLT = set('stormspirit', 'bolt', 32), way = (vx, vy) => { const k = ((Math.round(Math.atan2(vy, vx) / (Math.PI / 8)) % 16) + 16) % 16; return [BOLT[k * 2], BOLT[k * 2 + 1]]; };
const ceil = (F, y) => Math.max(y, F.G.cam.y + 40, 34), floorBy = (F) => F.floorAt(F.p.x, F.p.y - 30, F.p.y + 140) ?? F.p.y;
export default own('stormspirit', {
  ring: 'hiss', fell: 'die', lands: 'hiss', wide: 20, guard: { odds: 0.26, r: 64 }, low: (e) => e.state === 'spent',
  init(e, F) { e.ncd = F.irnd(120, 300); e.still = 0; },
  each(e) { e.liveCycle = true; e.harmless = /^(attack|burst|come|clap|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) {
    if (v !== 'bolt') return; const dx = e.tx - x, dy = e.ty - y, d = Math.hypot(dx, dy) || 1, vx = (dx / d) * 5.4, vy = (dy / d) * 5.4;
    F.shoot(e, { x, y, vx, vy, r: 4, ghost: true, token: true, life: 90, frames: way(vx, vy), dur: 2 }); F.shake(2);
  },
  attack(e, F) {
    slow(e, F, 0.85); F.move(e); const p = F.p, s = e.tm; if (s < 13) F.face(e);
    if (s === 14 || (!e.drawn9 && s > 14)) { e.drawn9 = 1; const x = e.x + e.face * 27, y = e.y - 37; e.tx = p.x; e.ty = p.y - 28; const k = 260 / (Math.hypot(e.tx - x, e.ty - y) || 1); F.rune(x, y, 26, { to: [x + (e.tx - x) * k, y + (e.ty - y) * k] }); }
    if (F.done(e)) { if (e.hp < e.hpMax * 0.5 && !e.twice) { e.twice = true; e.drawn9 = 0; play(e, F, 'attack'); return; } rest(e, F, F.irnd(60, 90)); }
  },
  // (it settles onto the stones as it fills: what it lets go of runs out along them)
  burst(e, F) { slow(e, F); F.move(e); const f = e.tm < 34 ? F.floorAt(e.x, e.y - 4, e.y + 90) : null; if (f !== null) e.y += F.clamp(f - 1 - e.y, -2, 2); if (e.tm === 34) F.shake(3); if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  come(e, F) { const p = F.p; e.y0 = floorBy(F) - 3; F.face(e); F.fly(e, p.x + e.side * 44, e.y0, 0.12, 2.4); if ((Math.abs(e.y - e.y0) < 3 && Math.abs(Math.abs(F.dx(e)) - 44) < 16) || e.tm > 90) { if (Math.abs(e.y - e.y0) < 14) play(e, F, 'clap'); else rest(e, F, 50); } },
  clap(e, F) { e.y0 ??= e.y; if (e.tm < 30) { F.face(e); F.fly(e, F.p.x - e.face * 42, e.y0, 0.09, 1.1); } else { slow(e, F, 0.7); F.move(e); e.y += F.clamp(e.y0 - e.y, -1, 1); } if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { slow(e, F); F.move(e); if (e.tm > 48) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    const p = F.p, d = F.dist(e), dx = Math.abs(F.dx(e)), go1 = Math.abs(p.vx || 0) > 0.5 || !p.onGround; F.face(e); e.still = go1 ? 0 : (e.still || 0) + 1;
    if (go1 || dx < 70 || dx > 150) F.fly(e, p.x - e.face * 104, ceil(F, p.y - 58) + Math.sin(e.t * 0.05) * 4, 0.07, 1.6); else { slow(e, F, 0.92); F.move(e); }
    const w = Math.abs(e.vx) > 0.6 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w); if (e.cd > 0 || !F.seen(e)) return; e.dry9 = (e.dry9 || 0) + 1;
    if (d < 74) { if (begin(e, F, 'burst', 'melee')) { F.telegraph(e, 'heavy', 34, { hold: false }); e.dry9 = 0; } return; }
    if (e.ncd <= 0 && p.onGround && dx < 170 && begin(e, F, 'walk', 'melee', 260, F.irnd(420, 640))) { e.state = 'come'; e.side = F.solid(p.x + sgn(e.x - p.x) * 54, p.y - 24) ? -sgn(e.x - p.x) : sgn(e.x - p.x); e.dry9 = 0; return; }
    if ((e.still > 16 || e.dry9 > 90 || e.roused || F.pressed(e)) && begin(e, F, 'attack', 'ranged')) { e.twice = false; e.drawn9 = 0; e.dry9 = 0; }
  },
});
