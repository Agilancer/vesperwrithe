// The Pitcher Plant, remade (painted by tools/art/foes/redo/plants/pitcher.mjs). As it did, it stands where it grows, lifts its lid, leans back and spits three gobs of acid high
// over, each on a place it marks: past him, short of him, and then between the two, where he has gone to be out of the way. His blade can knock one out of the air. One who has come in
// under its lip has it slop over at its own foot, twice. Empty, it hangs its head and drinks, and a blow goes deep. New:
//   gulp     the neck goes right back with the lip standing open; and the whole mouth of it comes down on what is before it. Step back, or be through to the other side of it
//   guard    its leaves shut up round it: one light blow is lost in them
import { own, play, rest, begin, set } from './_own.js';
import { pays, open } from '../_beats.js';
const GOB = set('pitcher', 'gob', 4), SPLAT = set('pitcher', 'splat', 3), BURST = set('pitcher', 'burst', 3), PAST = [40, -40, 0], FOOT = [0, 26];
// on the floor it makes a crown; on a man, or a blade, it only bursts and runs
const splash = (q, F) => { if (F.seen(q, 20)) F.sfx('squelch'); const down = F.solid(q.x, q.y + 7) || F.solid(q.x + (q.vx || 0), q.y + (q.vy || 0) + 5) || q.life <= 0; F.shoot(q.from, { x: q.x, y: q.y - 4, frames: down ? SPLAT : BURST, dur: 5, life: 14, r: -99, dmg: 0, ghost: true, token: true }); };
const lob = (e, F, x, y, near) => { const n = Math.floor(F.frame(e) / 3) - 1, s = Math.sign(F.dx(e)) || e.face; F.mortar(e, { x, y, time: near ? 36 + n * 8 : 50, off: (near ? FOOT[n] || 0 : PAST[n] || 0) * s, lead: n === 2 ? 0.5 : 0.2, g: 0.16, w: 24, frames: GOB, dur: 4, r: 5, token: true, onEnd: splash }); };
const spat = (e, F) => { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } };
export default own('pitcher', {
  ring: 'knock', fell: 'groan', lands: 'squelch', wide: 18, guard: { odds: 0.3, r: 62 },
  init(e) { Object.defineProperty(e, 'kb', { configurable: true, get: () => 0, set() {} }); },   // it has a root
  each(e) { e.liveCycle = true; e.harmless = /^(attack|slop|gulp|spent)$/.test(e.state); },
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
  ev(e, F, v, x, y) { lob(e, F, x, y, v === 'drop'); },
  attack: spat, slop: spat,
  gulp(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  spent(e, F) { if (e.tm > 46) rest(e, F, F.irnd(4, 18)); },   // it drinks
  free(e, F) {
    const d = Math.abs(F.dx(e)); F.face(e); if (e.anim !== 'idle') F.anim(e, 'idle'); if (e.cd > 0) return;
    if (e.ncd <= 0 && d > 8 && d < 56 && Math.abs(F.dy(e)) < 34 && F.seen(e) && begin(e, F, 'gulp', 'melee', 170, F.irnd(420, 640))) return;
    if (d < 290 && F.seen(e, 0)) begin(e, F, d < 40 ? 'slop' : 'attack', 'ranged', 260);
  },
});
