// What the ten fliers of the Portents share (the first five, and the five that hang in the air): they keep the height they were hung at and go to and fro before him, and every little while each lets something fly at him, as they always did
// (what it is, how many of it and how fast is its own; the third is never like the two before it). portent(kind, own shot, its new move, stats...) puts that round what is new in each: its own move and its guard.
//   S: { frames: name of its missile, n: pictures to an angle, speed, spread, trick, muzzle by the clip }     M: the table for own() (_own.js); M.start(e, F, d, dy) -> true when its new move has begun
import { own, play, rest, begin, set, slow, sgn, puff } from './_own.js';
import { pays, open } from '../_beats.js';
import { portents } from '../portents.js';
export { play, rest, begin, set, slow, sgn, puff };
const PERIOD = [17, 20, 23, 26, 29], BOB = [8, 12, 7, 10, 6], PACE = [1.6, 1.2, 1.7, 1.1, 1.35];   // in the order of the old family: pinpriest inkray emberkite molarfly rosaryfinch; pearlwidow kelpieflame gibbetmoon mourninglace squidcrown
// the pictures of a thing painted at nine angles (aimed, tools/art/foes/redo/portent1/_sails.mjs), by the way it flies
export const shown = (A, n, vx, vy) => { const k = Math.max(0, Math.min(8, Math.round(Math.atan2(vy, Math.abs(vx)) / 0.3927) + 4)); return A.slice(k * n, k * n + n); };
export function portent(kind, S, M, stats = {}) {
  const row = portents.find((r) => r[0] === kind), j = portents.indexOf(row) % 5, [, , , , , , , REACH, COOL] = row, ALL = set(kind, S.frames, S.n * 9);
  const let1 = (e, F, o) => F.shoot(e, { r: 4, dur: 4, parry: true, life: 128, own: true, ...o, frames: shown(ALL, S.n, o.vx, o.vy), flip: o.vx < 0 });
  const spit = (e, F, x, y) => {
    const p = F.p, aim = Math.atan2(p.y - 27 - y, p.x - x), how = (e.nth = (e.nth || 0) + 1) % 3 === 0 && S.trick, at = (v, a) => ({ x, y, vx: v * Math.cos(a), vy: v * Math.sin(a) });
    if (how === 'back') { const s = F.comeback(e, { r: 4, dur: 4, parry: true, own: true, ...at(3.4, aim), frames: ALL, range: 150, life: 220 }), th = s.think; s.think = (q, FF) => { th(q, FF); q.frames = shown(ALL, S.n, q.vx, q.vy); q.flip = q.vx < 0; }; s.frames = shown(ALL, S.n, s.vx, s.vy); s.flip = s.vx < 0; }
    else if (how === 'lob') for (const off of [-46, 46]) { const s = F.mortar(e, { x, y, r: 4, dur: 4, parry: true, own: true, off, time: 56, frames: ALL }), th = s.think; s.think = (q, FF) => { if (th) th(q, FF); q.frames = shown(ALL, S.n, q.vx, q.vy); q.flip = q.vx < 0; }; s.frames = shown(ALL, S.n, s.vx, s.vy); s.flip = s.vx < 0; }
    else if (how === 'slow') let1(e, F, { ...at(1.8, aim), home: 0.035, life: 190, think: (q) => { q.frames = shown(ALL, S.n, q.vx, q.vy); q.flip = q.vx < 0; } });
    else if (how === 'lead') { const [vx, vy] = F.leadAim(x, y, 3.2, 1); let1(e, F, { x, y, vx, vy }); }
    else for (const a of how === 'gap' ? [-0.42, -0.16, 0.16, 0.42] : how === 'true' ? [0] : S.spread) let1(e, F, at(S.speed, aim + a));
    F.sfx(S.sound || 'tell');
  };
  const B = {
    fell: 'squelch', lands: 'thud', wide: 12, guard: { odds: 0.26, r: 58 }, ...M,
    init(e, F) { e.roost = e.y; if (M.init) M.init(e, F); },
    each(e, F) { e.liveCycle = true; e.harmless = !(e.state === 'idle' || e.state === 'walk'); if (M.each) M.each(e, F); },   // (in a move only the blow itself hurts, never the touch of it)
    hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; },
    ev(e, F, v, x, y) { if (v === 'spit') spit(e, F, x, y); else if (M.ev) M.ev(e, F, v, x, y); },
    cast(e, F) { slow(e, F); if (F.done(e)) rest(e, F, COOL); },
    free(e, F) {
      const p = F.p, d = Math.abs(F.dx(e)), dy = F.dy(e); F.face(e);
      if (!p.dead && e.cd <= 0 && F.seen(e)) { if (e.ncd <= 0 && M.start(e, F, d, dy)) return; if (Math.abs(dy) < 105 && d <= REACH) { if (begin(e, F, 'cast', 'ranged', 144)) return; } }
      const t = e.t / PERIOD[j], dx = F.clamp(p.x - e.face * (95 + 24 * Math.sin(t)) - e.x, -100, 100), up = e.roost + Math.sin(t * 1.7) * BOB[j] - e.y;
      e.vx = F.clamp(dx * 0.03, -PACE[j], PACE[j]); e.vy = F.clamp(up * 0.12, -1, 1); F.move(e); const w = Math.abs(e.vx) > 0.6 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w);
    },
  };
  return own(kind, B, stats);
}
// spent, it draws off from him, so that he can see it to strike it: the way to go to be `n` px from him
export const off = (e, F, n = 38, v = 0.9) => (Math.abs(F.dx(e)) < n ? sgn(e.x - F.p.x) * v : 0);
// the floor he stands over, if there is one near enough under him
export const floorBy = (F, x) => F.floorAt(x, F.p.y - 30, F.p.y + 90);
