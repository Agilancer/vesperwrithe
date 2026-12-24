// The Cellar Slime, remade (painted by tools/art/foes/redo/slimes/slime.mjs). As it did, it comes in little springs, sinks into itself
// near him and leaps; struck, it splits in two, and the halves again, down to slimes no bigger than a fist. New, for the two larger:
//   rear    it draws itself up tall and thin and leans back; then it comes down ahead of it full length. Step back out of its length, or
//           go over it; it lies there long and slack until it has flowed to its own far end
//   guard   it goes slack and the blade sinks into it: one light blow is swallowed, and does not split it
// Its clips go by its size: idle2, idle1, idle0 (e.suf, which _own.js sets behind every clip's name).
import { own, play, rest, begin, ahead, goes } from './_own.js';
const SPRING = [2.6, 3.2, 3.8], REACH = [0, 26, 38], FLOW = [0, 11, 16], WIDE = [[6, 20], [9, 20], [13, 22]];
const HIT = [[-6, -9, 12, 10], [-10, -15, 20, 16], [-14, -21, 28, 22]];   // what the leap comes down on, by its size
const size = (e, z) => { e.sz = z; e.suf = String(z); };
function spring(e, F, vy, vx) { F.jump(e, vy, vx); e.landed = false; play(e, F, 'air'); }
export default own('slime', {
  ring: 'squelch', fell: 'squelch', lands: 'squelch', wide: 20, guard: { odds: 0.28, r: 60 },
  may: (e) => e.sz > 0, size: (e) => WIDE[e.sz ?? 2],
  init(e, F) { size(e, e.sz ?? 2); e.roused = true; rest(e, F); },   // (roused: the core's answer to a first blow is its splitting, and must not be put back over it)
  each(e) { e.harmless = !/^(idle|air)$/.test(e.state); },   // gathering, landing, fallen: it hurts nobody; the leap and the fall themselves do
  crouch(e, F) { if (!F.done(e)) return; e.leapt = 1; F.face(e); spring(e, F, SPRING[e.sz], F.clamp(F.dx(e) / 30, -2.4, 2.4)); },
  air(e, F) { if (e.leapt && e.wait === undefined && !e.hd && !e.ground && F.strike(e, HIT[e.sz])) e.hd = true; if (e.ground && e.tm > 2) { e.landed = false; play(e, F, 'land'); F.sfx('squelch'); } },
  land(e, F) { if (F.done(e)) { const w = e.wait, two = !e.leapt && (e.pair = !e.pair); rest(e, F, w ?? (e.leapt ? F.irnd(30, 46) : two ? 4 : F.irnd(12, 20))); e.wait = undefined; e.leapt = 0; } },   // it comes on in twos: long, short, and a breath
  rear(e, F) { if (F.done(e)) { play(e, F, 'topple'); F.shake(1); } },
  // it has flowed along to where its head fell
  topple(e, F) { if (!F.done(e)) return; for (let i = 0; i < FLOW[e.sz]; i++) if (F.step(e, e.face)) break; rest(e, F, F.irnd(36, 56)); },
  hit(e, dmg, a, F) {
    if (e.state === 'guard' && ahead(e, F) && !goes(a)) return undefined;   // swallowed whole
    if (!(e.sz > 0) || e.hp - dmg <= 1) return undefined;
    const left = e.hp - dmg, z = e.sz - 1, dir = a.dir || F.p.face || 1, o = F.spawn('slime', e.x, e.y, { lv: e.lv, sz: z });
    F.releaseToken(e); e.tg = null; size(e, z); e.hp = Math.ceil(left / 2) + dmg; F.sfx('squelch'); F.debris(e.x, e.y - 12, 4, F.st(e).bits);
    if (o) { if (a.hits) a.hits.add(o); o.hp = Math.max(1, Math.floor(left / 2)); o.face = -e.face; o.leapt = 1; o.wait = 46; spring(o, F, 3, dir * 1.6); }
    e.leapt = 1; e.wait = 16; spring(e, F, 4, F.clamp((F.p.x - dir * 46 - e.x) / 32, -3.2, 3.2)); return true;   // over his head: one lands before him and one behind, and they come one after the other
  },
  free(e, F) {
    const z = e.sz, d = Math.abs(F.dx(e)), up = F.p.y - e.y;
    if (!e.ground) { play(e, F, 'air'); return; } F.face(e); F.anim(e, 'idle' + z); if (e.cd > 0) return;
    if (z > 0 && e.ncd <= 0 && d < REACH[z] && Math.abs(up) < 14 && F.p.onGround && begin(e, F, 'rear', 'melee', 170, F.irnd(520, 720))) return;
    if (d < 90 + z * 20 && Math.abs(up) < 50) { play(e, F, 'crouch'); return; }
    spring(e, F, SPRING[z] * (F.solid(e.x + e.face * (F.st(e).w + 8), e.y - 6) ? 1.1 : 0.55), e.face * (1 + z * 0.2));   // a lip in its way: a real spring
  },
});
