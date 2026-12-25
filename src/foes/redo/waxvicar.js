// The Wax Vicar, remade (painted by tools/art/foes/redo/wake1/waxvicar.mjs): a tall vicar of wax with three candles burning on his crown. As he
// did, he lights a flame in his palm and sets it to the floor, and it runs away from him from mark to mark (each is lit first, small, in the order
// it will burn: stand between two, or be over it). Now and then the marks light from the far end, and it comes home to him. New:
//   bow     he draws himself up and all three burn tall; and he makes you his bow, and they are blown out over the floor at the height of a man's
//           breast. Make him yours: duck. Then he has no light left, and stands bent there a good while with his wicks smoking
//   guard   the wax runs down over him and sets: one light blow only chips it. A heavy one breaks it
import { own, rest, begin, set, puff, glow } from './_own.js';
const WICK = set('waxvicar', 'wick', 3), LICK = set('waxvicar', 'lick', 8), GAP = 40, N = 4, FIRST = 36;   // two marks stand far enough apart for a man between them
const burn = (s) => { s.r = s.t > 4 && s.t < 23 ? 10 : -99; };
const snuff = (e) => { for (const s of e.wk || []) s.dead = true; e.marks = e.wk = null; };   // no flame set to the floor: no marks left lying on it
const out = (e, F) => e.state === 'bow' && F.frame(e) > 2 && F.frame(e) < 10;
export default own('waxvicar', {
  poise: 0.26, ring: 'knock', fell: 'groan', lands: 'squelch', wide: 22, guard: { odds: 0.32, r: 72, cd: [260, 380] },
  init(e, F) { e.cd = F.irnd(16, 40); e.ncd = F.irnd(20, 90); },
  each(e, F) {
    const o = out(e, F); glow(e, F, e.x + e.face * 12, e.y - (o ? 50 : 96), !e.dying && !o);
    if (e.marks && e.wk && e.wk.length < e.marks.length && e.wt++ % 5 === 0) { const i = e.wk.length, [x, y] = e.marks[i]; e.wk.push(puff(e, F, WICK, x, y, { dur: 5, life: 30 + i * 4 })); }   // lit one after another, in the order they will burn
    const L = e.line; if (!L) return; L.t++; const w = L.marks[L.n]; if (!w) { e.line = null; return; }   // the fire goes from mark to mark whatever becomes of him
    if (L.t < L.at) return; L.at = L.t + 9; L.n++; if (L.n === 1 || F.seen(e, 60)) F.sfx('candle');
    F.shoot(e, { x: w[0], y: w[1] - 14, r: 10, think: burn, ghost: true, pierce: true, token: true, frames: LICK, dur: 4, life: 31, dmg: Math.ceil(F.st(e).atk) });
  },
  ev(e, F, name) {
    if (name === 'wicks') {
      const M = []; for (let i = 0; i < N; i++) { const x = e.x + e.face * (FIRST + i * GAP), f = F.floorAt(x, e.y - 14, e.y + 14); if (f === null) break; M.push([x, f]); }
      if (e.back) M.reverse(); e.marks = M; e.wk = []; e.wt = 0; return true;
    }
    if (name === 'run') { e.line = { marks: e.marks || [], n: 0, t: 0, at: 0 }; e.marks = e.wk = null; return true; }
  },
  shaken: snuff, die: snuff,
  cast(e, F) { if (F.done(e)) rest(e, F, F.irnd(44, 70)); },
  bow(e, F) { if (F.frame(e) < 2) F.face(e); if (F.done(e)) rest(e, F, F.irnd(34, 58)); },
  free(e, F) {
    if (e.gave > 0) e.gave--;
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && dy < 30 && F.seen(e)) {
      if (e.ncd <= 0 && d > 46 && d < 116 && begin(e, F, 'bow', 'melee', 200, F.irnd(230, 360))) return;
      if (e.ncd <= 0 && d <= 46 && !(e.gave > 0) && F.hopBack(e)) { e.gave = 200; e.cd = 4; return; }   // too near to be bowed to: he gives himself room first
      if (d > 18 && d < 160) { e.back = d > 50 && Math.random() < 0.34; if (begin(e, F, 'cast', 'ranged', 200)) return; }
    }
    if (d > 104 && d < 312 && !F.queued(e, 70) && F.walk(e, 0.7)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (d < 50 && !F.step(e, -e.face * 0.5)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
}, { turns: false });   // his own two blows and no others: the bow is no good to him near to
