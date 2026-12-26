// The Thornback Basilisk, remade (painted by tools/art/foes/redo/procession/procession_34.mjs). As it did: it keeps to a beat of a hundred and twenty-four pixels round its post till it is struck; it goes back
// off all fours when a blade comes out before it; from off it sheds three hips at him in a fan; at its scales it has the ball on its tail (it turns its back on him to use it, and has to turn round again after:
// that is when to strike); and it opens its ruff to be looked at, and the floor under a man who looks comes up in flower and holds him by the boots (stand off the mark, or turn your back). New:
//   delve, plunge, stuck   the ball straight down into the floor behind it, and three briers come up before it, one after another, on their marks; and there it is, held by its own tail
//   guard                  shut like a cone: one light blow only turns it over
import { own, play, rest, begin, set, FREE } from './_own.js';
import { pays, open } from '../_beats.js';
const POD = set('procession_34', 'pod', 4), BRIER = set('procession_34', 'brier', 6), GLARE = set('procession_34', 'glare', 2), HIP = ['#76122a', '#cc3c3c', '#578147', '#d9a633'], BEAT = 124, UPS = [2, 5, 18, 34, 39, 44];
// a brier: it waits under its mark, comes up all at once, stands a while, and goes down again
function grow(s, F) { const u = s.t - s.wait; if (u < 0) return; s.draw = null; let k = 0; while (k < 6 && u >= UPS[k]) k++; if (k > 5) { s.dead = true; return; } s.frames = [BRIER[k]]; if (u === 0) { F.sfx('squelch'); F.debris(s.x, s.y - 3, 5, ['#45271a', '#8a5a30', '#578147']); F.shake(2); } const p = F.p; if (!s.hitHim && u >= 2 && u < 32 && Math.abs(p.x - s.x) < 17 && p.y > s.y - 28 && p.y - 54 < s.y) { s.hitHim = F.hurt(s.dmg, s.x) !== false; } }
// what flowers under its eye: it catches a man once, and only one who has not turned his back on it
function flower(s, F) { const p = F.p, e = s.from; s.frames = [GLARE[(s.t >> 3) & 1]]; if (!s.hitHim && e && !e.dead && !p.dead && !(p.inv > 0) && Math.abs(p.x - s.x) <= 24 && p.y > s.y - 18 && p.y < s.y + 12 && p.face !== e.face) { s.hitHim = 1; s.hold = 20; F.hurt(s.dmg, s.x); F.debris(s.x, s.y - 4, 6, ['#a7325a', '#ce555e', '#f7d868']); } if (s.hold > 0) { s.hold--; if (p.onGround && p.state !== 'dash') p.vx *= 0.15; } }
export default own('procession_34', {
  ring: 'clang', fell: 'groan', lands: 'slam', wide: 28, guard: { odds: 0.24, r: 84, cd: [280, 400] },
  init(e) { e.home = e.x; e.turn = 0; e.evade = 75; },
  each(e) { e.liveCycle = true; if (e.evade > 0) e.evade--; },
  hit(e, dmg, a, F) { if (e.state === 'shy' && (F.frame(e) === 1 || F.frame(e) === 2)) return false; e.loose = e.t + 180; pays(e, F, dmg, a); if (open(e)) return true; if (!e.turn && !e.answered && FREE[e.state] && a.cls !== 'heavy') { e.answered = true; e.cd = 0; return true; } },   // struck before it has done anything it does not reel, it answers
  steady: (e) => e.state !== 'guard' && (!FREE[e.state] || e.t < (e.stag || 0)),
  shaken(e) { e.stag = e.t + 55; },
  ev(e, F, v, x, y) {
    if (v === 'pods') { const [vx, vy] = F.leadAim(x, y, 2.75, 0.2, 28); F.debris(x, y, 5, HIP); for (const i of [-1, 0, 1]) { const c = Math.cos(i * 0.24), s = Math.sin(i * 0.24); F.shoot(e, { x: x + i * 6 * e.face, y, vx: vx * c - vy * s, vy: vx * s + vy * c, r: 5, dmg: Math.ceil(F.st(e).atk * 0.7), frames: POD, dur: 4, life: 110, token: true, onEnd: (q) => F.debris(q.x, q.y, 4, HIP) }); } }
    else if (v === 'gaze') { const f = F.floorAt(e.mark, e.y - 12, e.y + 12); if (f !== null) F.shoot(e, { x: e.mark, y: f, vx: 0, vy: 0, r: -99, dmg: F.st(e).atk, ghost: true, pierce: true, token: true, frames: GLARE, dur: 8, life: 96, think: flower }); }
    else if (v === 'root') { F.shake(4); F.debris(x, y, 7, ['#45271a', '#8a5a30', '#c59c67']); for (let i = 0; i < 3; i++) { const tx = e.x + e.face * (50 + i * 40), f = F.floorAt(tx, e.y - 20, e.y + 20); if (f === null || F.wallAt(tx, f - 6, 6, 20)) break; const wait = 26 + i * 12; F.rune(tx, f, wait, { w: 32 }); F.shoot(e, { x: tx, y: f, vx: 0, vy: 0, r: -99, dmg: F.st(e).atk, ghost: true, pierce: true, token: true, frames: [BRIER[0]], dur: 99, life: 120, wait, draw() {}, flip: i & 1 ? !(e.face < 0) : e.face < 0, think: grow }); } }
    else { F.shake(4); F.debris(x, y, 12, HIP); F.spawnFx('dust', e.x, e.y); }
  },
  cock(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'lash'); },
  lash(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'round', 'spent'); } },
  swell(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'shed'); },
  shed(e, F) { if (F.done(e)) rest(e, F, F.irnd(22, 36)); },
  bloom(e, F) { if (F.frame(e) < 1) F.face(e); if (F.done(e)) play(e, F, 'stare'); },
  stare(e, F) { if (F.done(e)) rest(e, F, F.irnd(28, 44)); },
  delve(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) play(e, F, 'plunge'); },
  plunge(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'stuck', 'spent'); e.rt = 62; } },
  spent(e, F) { if (e.anim === 'round' ? F.done(e) : e.tm > e.rt) { if (e.anim === 'stuck') { F.debris(e.x - e.face * 52, e.y - 3, 4, ['#45271a', '#8a5a30']); F.sfx('knock'); } rest(e, F, F.irnd(26, 42)); } },
  shy(e, F) { if ((e.tm & 3) === 1 && F.frame(e) > 0 && F.frame(e) < 3) F.afterimage(e); if (F.done(e)) rest(e, F, Math.min(e.cd, 7)); },
  free(e, F) {
    if (!e.ground) return; const p = F.p, d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), walk = () => { if (e.anim !== 'walk') F.anim(e, 'walk'); return F.walk(e, 1.33); }, stand = () => { if (e.anim !== 'idle') F.anim(e, 'idle'); };
    // led off its beat and left there, it goes back to it
    if (Math.abs(e.x - e.home) > BEAT && d > 150 && e.t > (e.loose || 0)) { e.face = Math.sign(e.home - e.x) || 1; if (!walk()) stand(); return; }
    F.face(e);
    if (!e.evade && d < 84 && p.atk && !F.wallAt(e.x - e.face * 40, e.y - 4, 26, 36)) { play(e, F, 'shy'); e.evade = 190; F.spawnFx('dust', e.x, e.y - 2); return; }
    if (e.cd <= 0 && dy < 64 && F.seen(e)) {
      const looks = p.face !== e.face; if (e.ncd <= 0 && d > 40 && d < 150 && dy < 26 && begin(e, F, 'delve', 'ranged', 230, F.irnd(480, 700))) return;
      const m = d < 58 ? (e.turn % 3 === 2 && looks ? 'bloom' : 'cock') : d < 222 ? (e.turn % 3 === 2 && looks ? 'bloom' : 'swell') : null;
      if (m && begin(e, F, m, m === 'cock' ? 'melee' : 'ranged', 170)) { e.turn++; if (m === 'bloom') { e.mark = Math.round(p.x + F.clamp(p.vx * 6, -22, 22)); const f = F.floorAt(e.mark, e.y - 12, e.y + 12); if (f !== null) F.rune(e.mark, f, 35, { w: 48 }); } return; }
    }
    if (d < 46 || d > 310 || dy > 72 || ((e.x - e.home) * e.face > BEAT && e.t > (e.loose || 0)) || !walk()) stand();
  },
}, { turns: false });
