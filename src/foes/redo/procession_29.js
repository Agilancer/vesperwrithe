// The Moth Confessor, remade (painted by tools/art/foes/redo/procession/procession_29.mjs). As he did: he keeps to a beat of a hundred and twenty-four pixels round his post till he is struck; one beat of the wings
// takes him back when a blade comes out before him; and he has three blows in their order: five small moths out of the censer in a fan (between two of them, or over), both wings shut on a man standing close (no blade
// finds him while they go), and a tongue as long as a man, straight out at the height of a head (under it). After that last it hangs out of him and he is open. New:
//   whirl, sweep   the censer round on its chain and along the floor, out and home. Leap it both times, or be further off than it reaches; he is giddy after
//   guard          the wings let down round him like a cope: one light blow slides off them
import { own, play, rest, begin, set, FREE } from './_own.js';
import { pays, open } from '../_beats.js';
const MOTE = set('procession_29', 'mote', 4), DUST = ['#5d378d', '#a170b1', '#d9a633', '#e2dccc'];
const REACH = { swing: [38, 222, 'ranged'], spread: [0, 58, 'melee'], probe: [30, 122, 'melee'] }, ORDER = ['swing', 'spread', 'probe'], BEAT = 124;
const wink = (s) => { s.y += Math.sin(s.t * 0.35 + s.k) * 0.5; };   // they do not fly straight
export default own('procession_29', {
  ring: 'thud', fell: 'groan', lands: 'thud', wide: 18, guard: { odds: 0.24, r: 78, cd: [280, 400] },
  init(e) { e.home = e.x; e.turn = 0; e.evade = 75; },
  each(e) { e.liveCycle = true; if (e.evade > 0) e.evade--; },
  // no blade finds him while his wings go round; one that goes through things does
  hit(e, dmg, a, F) { if (e.state === 'shy' && (F.frame(e) === 1 || F.frame(e) === 2)) return false; if ((e.anim === 'spread' && F.frame(e) > 0 || e.anim === 'clap' && F.frame(e) < 1) && !a.pierce) { F.debris(e.x, e.y - 50, 2, DUST); return false; } e.loose = e.t + 180; pays(e, F, dmg, a); if (open(e)) return true; if (!e.turn && !e.answered && FREE[e.state] && a.cls !== 'heavy') { e.answered = true; e.cd = 0; return true; } },   // struck before it has done anything it does not reel, it answers
  steady: (e) => e.state !== 'guard' && (!FREE[e.state] || e.t < (e.stag || 0)),
  shaken(e) { e.stag = e.t + 55; },
  ev(e, F, v, x, y) {
    if (v === 'motes') { const [vx, vy] = F.leadAim(x, y, 2.75, 0.2, 28); F.debris(x, y, 5, DUST); for (const i of [-2, -1, 0, 1, 2]) { const c = Math.cos(i * 0.24), s = Math.sin(i * 0.24), u = vx * c - vy * s, w = vx * s + vy * c; F.shoot(e, { x, y, vx: u, vy: w, r: 4, dmg: Math.ceil(F.st(e).atk * 0.7), frames: MOTE, dur: 4, life: 110, k: i, token: true, flip: u < 0, think: wink, onEnd: (q) => F.debris(q.x, q.y, 3, DUST) }); } }
    else if (v === 'clap') { F.shake(2); F.debris(x, y, 7, DUST); }
    else if (v === 'spark') F.spawnFx('spark', x, y);
    else { F.debris(x, y, 12, DUST); F.spawnFx('dust', e.x, e.y); }
  },
  swing(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'puff'); },
  puff(e, F) { if (F.done(e)) rest(e, F, F.irnd(28, 44)); },
  spread(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'clap'); },
  clap(e, F) { if (F.done(e)) rest(e, F, F.irnd(30, 46)); },
  probe(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) play(e, F, 'lick'); },
  lick(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'reel', 'spent'); e.rt = 36; } },
  whirl(e, F) { if (F.frame(e) < 5) F.face(e); if (F.done(e)) play(e, F, 'sweep'); },
  sweep(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'sway', 'spent'); e.rt = 48; } },
  spent(e, F) { if (e.tm > e.rt) rest(e, F, F.irnd(26, 42)); },
  shy(e, F) { if ((e.tm & 3) === 1 && F.frame(e) > 0 && F.frame(e) < 3) F.afterimage(e); if (F.done(e)) rest(e, F, Math.min(e.cd, 7)); },
  free(e, F) {
    if (!e.ground) return; const p = F.p, d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)), walk = () => { if (e.anim !== 'walk') F.anim(e, 'walk'); return F.walk(e, 0.75); }, stand = () => { if (e.anim !== 'idle') F.anim(e, 'idle'); };
    // led off his beat and left there, he goes back to it
    if (Math.abs(e.x - e.home) > BEAT && d > 150 && e.t > (e.loose || 0)) { e.face = Math.sign(e.home - e.x) || 1; if (!walk()) stand(); return; }
    F.face(e);
    if (!e.evade && d < 74 && p.atk && !F.wallAt(e.x - e.face * 34, e.y - 4, 26, 60)) { play(e, F, 'shy'); e.evade = 190; return; }
    if (e.cd <= 0 && dy < 64 && F.seen(e)) {
      if (e.ncd <= 0 && d > 24 && d < 96 && dy < 30 && begin(e, F, 'whirl', 'melee', 170, F.irnd(480, 700))) return;
      let m = ORDER[e.turn % 3]; if (m === 'swing' && d < REACH.swing[0]) m = 'spread'; const [near, far, how] = REACH[m];
      if (d >= near && d <= far) { if (begin(e, F, m, how, 170)) { e.turn++; return; } }
      else if (d < near || (e.x - e.home) * e.face > BEAT && e.t > (e.loose || 0)) { e.turn++; e.cd = 14; }
    }
    if (d < 48 || d > 310 || dy > 72 || ((e.x - e.home) * e.face > BEAT && e.t > (e.loose || 0)) || !walk()) stand();
  },
}, { turns: false });
