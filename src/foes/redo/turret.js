// The Hatch Turret, remade (painted by tools/art/foes/redo/constructs/turret.mjs). As it did, it lies shut in the floor, and nothing hurts it there; it comes up and holds its aim on him three times, or opens a fan of
// five up from the floor; and one who stands over the hatch has the lids clapped on his shins. New:
//   rain    it looks straight up, and three bolts go up out of the room; the places they will come down in are marked: his, and one to either side of it. It hangs its head after, wound
//           right out, with the lids open
//   guard   it ducks, and the two lids stand up either side of it: one light blow rings on them
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const BOLT = set('turret', 'bolt', 16), idx = (x, y) => ((Math.round(Math.atan2(y, x) / (Math.PI / 8)) % 16) + 16) % 16, steer = (s) => { if (!s.stuck && (s.vx || s.vy)) s.frames = [BOLT[idx(s.vx, s.vy)]]; };
const FROM = [[12, -14], [14, -17], [15, -21], [14, -25], [11, -28]];
const shut = (e, F) => e.state === 'idle' || e.state === 'walk' || e.state === 'sink' || (e.state === 'snap' && F.frame(e) < 4);
function aim(e, F) {
  if (e.sweep) { e.ang = (e.sw - 2) * 15; if (!e.sw) F.face(e); play(e, F, `aim${e.sw}`, 'aiming'); if (e.sw) e.at = 4; e.wait = e.sw ? 0 : 14; F.telegraph(e, 'glint', 10, { hold: false, tip: tipOf(e.sw), socket: true }); e.sw++; return; }
  F.face(e); const i = F.clamp(Math.round((Math.atan2(e.y - 20 - (F.p.y - 30), Math.abs(F.dx(e))) * 180) / Math.PI / 15) + 2, 0, 4); e.ang = (i - 2) * 15; e.wait = 16; play(e, F, `aim${i}`, 'aiming'); F.telegraph(e, 'glint', 26, { hold: false, tip: tipOf(i), socket: true });
}
const tipOf = (i) => [FROM[i][0] + 3, FROM[i][1]];
export default own('turret', {
  ring: 'clang', fell: 'clang', lands: 'clank', wide: 20,
  init(e, F) { Object.defineProperty(e, 'kb', { configurable: true, get: () => 0, set() {} }); e.near = 20; e.shots = 0; e.n = F.irnd(0, 1); },   // it is let into the floor
  each(e) { e.liveCycle = true; e.harmless = true; },
  hit(e, dmg, a, F) { if (shut(e, F)) { F.sfx('clank'); return false; } pays(e, F, dmg, a, 0.8); if (open(e)) return true; if (e.state !== 'guard' && a.cls !== 'heavy' && e.hp - dmg > 0) return true; },
  ev(e, F, v, x, y) {
    if (v === 'fire') { const a = (e.ang * Math.PI) / 180, i = e.ang / 15 + 2; F.shoot(e, { x: e.x + e.face * FROM[i][0], y: e.y + FROM[i][1], vx: e.face * Math.cos(a) * 5, vy: -Math.sin(a) * 5, r: 4, stick: 40, parry: true, token: true, frames: [BOLT[idx(e.face * Math.cos(a), -Math.sin(a))]], think: steer, life: 150 }); F.sfx('shot'); e.shots++; }
    if (v === 'up') { const k = e.rained || 0; e.rained = k + 1; F.sfx('shot'); F.mortar(e, { x, y, time: 72 + k * 6, off: [0, 46, -46][k % 3], lead: k ? 0 : 0.3, g: 0.2, w: 20, r: 4, token: true, frames: [BOLT[12]], think: steer, onEnd: (s, F) => { if (F.seen(s, 20)) F.sfx('stab'); F.debris(s.x, s.y, 3, ['#8a5c30', '#c4cce0', '#7683ab']); } }); }
  },
  rise(e, F) { if (!F.done(e)) return; if (e.next === 'rain') { e.rained = 0; F.face(e); play(e, F, 'rain'); } else aim(e, F); },
  sink(e, F) { if (F.done(e)) rest(e, F, F.irnd(60, 100)); },
  aiming(e, F) {
    if (duck(e, F)) return; if (e.wait > 0 && F.frame(e) === 0) { e.wait--; e.at = Math.min(e.at, 5); } if (e.sweep && F.frame(e) === 2 && e.at > 16) e.at = 99;
    if (F.done(e)) { if (e.shots >= (e.sweep ? 5 : 3) || F.dist(e) > 320) { F.releaseToken(e); play(e, F, 'sink'); } else aim(e, F); }
  },
  rain(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 72) play(e, F, 'sink'); },
  snap(e, F) { if (F.done(e)) rest(e, F, Math.min(e.cd, 30)); },
  free(e, F) {
    if (e.anim !== 'idle') F.anim(e, 'idle'); if (Math.abs(F.dx(e)) < 30 && Math.abs(F.dy(e)) < 40 && --e.near < 0) { e.near = 80; if (begin(e, F, 'snap')) return; }
    if (e.cd > 0 || F.dist(e) > 280 || !F.seen(e, 10)) return; const rain = e.ncd <= 0 && F.p.onGround && Math.abs(F.dx(e)) > 34 && Math.abs(F.dy(e)) < 50;
    if (!begin(e, F, 'rise', 'ranged', 400)) return; e.next = rain ? 'rain' : 'aim'; if (rain) e.ncd = F.irnd(520, 760); else { e.shots = 0; e.sweep = !e.sweep; e.sw = 0; }
  },
});
// it will duck from a blow only while it is up
function duck(e, F) { const a = F.p.atk; if (!a || a === e.sawA || e.gcd > 0 || Math.abs(F.dx(e)) > 58 || Math.abs(F.dy(e)) > 50) return false; e.sawA = a; if (Math.random() > 0.34) return false; F.releaseToken(e); F.face(e); play(e, F, 'guard'); e.gcd = F.irnd(220, 320); return true; }
