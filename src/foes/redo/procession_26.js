// The Keelborn, remade (painted by tools/art/foes/redo/procession/procession_26.mjs). As he did: he keeps to a beat of a hundred and twenty-four pixels round his post till he is struck; he shies back when a blade
// comes out before him; and he has three blows in their order: the anchor out to the end of its chain (inside it, or past it), a fistful of his own planking thrown at a man, and the whole of her bows reared up and
// let fall. After the first and the last he hangs over his own rail and is open. New:
//   lasso, hurl, taut, plough   the anchor goes over his man's head into the floor beyond, and he comes up the chain to it, laid along the bow. Leap him, or go through him
//   guard                       the anchor stood up before his face: one light blow rings off it
import { own, play, rest, begin, set, FREE } from './_own.js';
import { pays, open } from '../_beats.js';
const SPL = set('procession_26', 'splint', 16), ANC = set('procession_26', 'anchor', 6), LINK = set('procession_26', 'link', 2), OAK = ['#45271a', '#8a5a30', '#c59c67', '#d9a633'], TURN = [-50, -20, 10, 40, 66, 36];
const HAND = { hurl: [29, -58], taut: [22, -47], plough: [43, -43] }, dir = (vx, vy) => ((Math.round(Math.atan2(vy, vx) / (Math.PI / 8)) % 16) + 16) % 16;
const REACH = { heft: [46, 106, 'melee'], wrench: [44, 222, 'ranged'], rear: [0, 82, 'melee'] }, ORDER = ['heft', 'wrench', 'rear'], BEAT = 124;
// how far out he may throw it: floor under it the whole way, no wall, and no further than lets him stop on his beat
function cast(e, F, d) { const s = e.face, far = Math.min(200, d + 58, e.t < (e.loose || 0) ? 200 : BEAT + 46 - (e.x - e.home) * s); let L = 20; while (L < far && !F.wallAt(e.x + s * (L + 22), e.y - 4, 8, 40) && F.floorAt(e.x + s * (L + 10), e.y - 6, e.y + 6) !== null) L += 6; return L; }
// the anchor in the air: over him, down, and there it stays till he has come up to it
function fly(s, F) { const e = s.from; if (!e || e.dead || e.dying || !HAND[e.state]) { s.dead = true; return; } if (s.down) { s.vx = s.vy = 0; return; } const k = s.t / s.T; if (k >= 1) { s.down = 1; s.g = 0; s.vx = s.vy = 0; s.x = s.tx; s.y = s.ty; s.turn = 5; s.frames = [ANC[5]]; F.shake(3); F.sfx('clang'); F.spawnFx('dust', s.x + s.dir * 10, e.y); F.debris(s.x + s.dir * 10, e.y - 3, 5, ['#525e7c', '#7e8ca8', '#3a3044']); play(e, F, 'taut'); return; } s.turn = Math.min(4, Math.floor(k * 5)); s.frames = [ANC[s.turn]]; }
export default own('procession_26', {
  ring: 'clang', fell: 'groan', lands: 'slam', wide: 24, guard: { odds: 0.24, r: 84, cd: [280, 400] },
  init(e) { e.home = e.x; e.turn = 0; e.evade = 75; },
  each(e) { e.liveCycle = true; if (e.evade > 0) e.evade--; if (e.hook && e.hook.dead) e.hook = null; },
  hit(e, dmg, a, F) { if (e.state === 'shy' && (F.frame(e) === 1 || F.frame(e) === 2)) return false; e.loose = e.t + 180; pays(e, F, dmg, a); if (open(e)) return true; if (!e.turn && !e.answered && FREE[e.state] && a.cls !== 'heavy') { e.answered = true; e.cd = 0; return true; } },   // struck before it has done anything it does not reel, it answers
  steady: (e) => e.state !== 'guard' && (!FREE[e.state] || e.t < (e.stag || 0)),
  shaken(e) { e.stag = e.t + 55; },
  shell(e, F) { F.debris(e.x, e.y - 26, 16, OAK); F.debris(e.x + e.face * 14, e.y - 50, 8, OAK); },   // killed: his own planking flies, and bilge, not a man's blood
  ev(e, F, v, x, y) {
    if (v === 'splint') { const [vx, vy] = F.leadAim(x, y, 2.75, 0.2, 28); for (const i of [-1, 0, 1]) { const c = Math.cos(i * 0.24), s = Math.sin(i * 0.24), u = vx * c - vy * s, w = vx * s + vy * c; F.shoot(e, { x, y, vx: u, vy: w, r: 4, dmg: Math.ceil(F.st(e).atk * 0.7), frames: [SPL[dir(u, w)]], dur: 99, life: 110, token: true, onEnd: (q) => F.debris(q.x, q.y, 3, OAK) }); } }
    else if (v === 'anchor') { const T = 27, g = 0.3, tx = e.x + e.face * e.L, ty = e.y - 16; e.hook = F.shoot(e, { x, y, vx: (tx - x) / T, vy: (ty - y) / T - 0.5 * g * T, g, r: -99, dmg: 0, ghost: true, pierce: true, token: true, frames: [ANC[0]], dur: 99, life: 600, dir: e.face, flip: e.face < 0, T, tx, ty, turn: 0, think: fly }); }
    else if (v === 'bite') { F.shake(3); F.spawnFx('dust', x, e.y); F.debris(x, e.y - 3, 5, ['#525e7c', '#7e8ca8', '#3a3044']); }
    else if (v === 'bow') { F.shake(5); F.spawnFx('dust', x - e.face * 18, e.y); F.spawnFx('dust', x + e.face * 14, e.y); F.debris(x, e.y - 4, 7, OAK); }
    else { F.shake(3); F.debris(x, y, 14, OAK); }
  },
  // the chain from his hand to its ring, wherever that has got to
  draw(ctx, e, sx, sy, F) { const s = e.hook, h = HAND[e.state]; if (!s || s.dead || !h || e.dying) return; const a = (TURN[s.turn || 0] * Math.PI) / 180, ax = e.face * h[0], ay = h[1], bx = s.x - e.x - s.dir * Math.cos(a) * 18, by = s.y - e.y - Math.sin(a) * 18, l = Math.hypot(bx - ax, by - ay), n = Math.floor(l / 3.2), sag = e.state === 'hurl' ? 7 : 1; for (let i = 0; i <= n; i++) { const t = i / Math.max(1, n); F.drawFrame(ctx, e, LINK[i & 1], sx + Math.round(ax + (bx - ax) * t), sy + Math.round(ay + (by - ay) * t + Math.sin(t * Math.PI) * sag), false, null); } },
  heft(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'fling'); },
  fling(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'drag', 'spent'); e.rt = 40; } },
  wrench(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'strew'); },
  strew(e, F) { if (F.done(e)) rest(e, F, F.irnd(28, 44)); },
  rear(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'crash'); },
  crash(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'sag', 'spent'); e.rt = 44; } },
  lasso(e, F) { if (F.frame(e) < 5) F.face(e); if (F.done(e)) { e.L = Math.max(84, cast(e, F, Math.abs(F.dx(e)))); play(e, F, 'hurl'); } },
  hurl(e, F) { if (e.tm > 60) rest(e, F, 40); },
  taut(e, F) { if (F.done(e)) { play(e, F, 'plough'); F.sfx('grind'); } },
  plough(e, F) { const s = e.hook, l = s ? (s.x - e.x) * e.face : 0; if (e.tm % 5 === 1) F.spawnFx('dust', e.x - e.face * 20, e.y); const v = Math.min(5, Math.max(1, l - 54)), was = e.x; if (!s || l <= 56 || F.step(e, e.face * v) || Math.abs(e.x - was) < 0.4 || e.tm > 70) { if (s) s.dead = true; e.hook = null; F.releaseToken(e); F.shake(3); play(e, F, 'weigh', 'spent'); e.rt = 56; } },
  spent(e, F) { if (F.done(e) && e.anim === 'weigh') { const t = e.tm; play(e, F, 'sag', 'spent'); e.tm = t; } if (e.tm > e.rt) rest(e, F, F.irnd(26, 42)); },
  shy(e, F) { if ((e.tm & 3) === 1 && F.frame(e) > 0 && F.frame(e) < 3) F.afterimage(e); if (F.done(e)) rest(e, F, Math.min(e.cd, 7)); },
  free(e, F) {
    if (!e.ground) return; const p = F.p, d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), walk = () => { if (e.anim !== 'walk') F.anim(e, 'walk'); const j = F.frame(e); return j > 4 || F.walk(e, 0.84); }, stand = () => { if (e.anim !== 'idle') F.anim(e, 'idle'); };
    // led off his beat and left there, he goes back to it
    if (Math.abs(e.x - e.home) > BEAT && d > 150 && e.t > (e.loose || 0)) { e.face = Math.sign(e.home - e.x) || 1; if (!walk()) stand(); return; }
    F.face(e);
    if (!e.evade && d < 82 && p.atk && !F.wallAt(e.x - e.face * 34, e.y - 4, 26, 40)) { play(e, F, 'shy'); e.evade = 190; F.spawnFx('dust', e.x, e.y - 2); return; }
    if (e.cd <= 0 && dy < 64 && F.seen(e)) {
      if (e.ncd <= 0 && d > 66 && d < 176 && cast(e, F, d) > 90 && begin(e, F, 'lasso', 'melee', 260, F.irnd(480, 700))) return;
      let m = ORDER[e.turn % 3]; if (d < REACH[m][0]) m = 'rear'; const [, far, how] = REACH[m];
      if (d <= far) { if (begin(e, F, m, how, 170)) { e.turn++; return; } }
      else if ((e.x - e.home) * e.face > BEAT && e.t > (e.loose || 0)) { e.turn++; e.cd = 14; }
    }
    if (d < 66 || d > 310 || dy > 72 || ((e.x - e.home) * e.face > BEAT && e.t > (e.loose || 0)) || !walk()) stand();
  },
}, { turns: false, fluid: 'oil' });
