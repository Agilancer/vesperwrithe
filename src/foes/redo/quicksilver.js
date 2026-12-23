// Quicksilver, remade (painted by tools/art/foes/redo/slimes/quicksilver.mjs). As it did, it gathers itself and runs at him faster than he
// can; struck, it bursts into three beads, and they look for one another and run together again. New:
//   pool    he stands close: it lets itself down into a pool, and the pool shivers; then it comes up before it in needles. Step back
//   guard   it sets hard, all planes and edges: one light blow rings on it and does not part it
// A clip that ends in B is a bead's.
import { own, play, rest, begin } from './_own.js';
import { bonus } from '../_beats.js';
const whole = (e) => { e.bead = false; e.suf = ''; e.n = 1; };
export default own('quicksilver', {
  ring: 'clang', fell: 'squelch', lands: 'squelch', wide: 18, guard: { odds: 0.26, r: 60 }, may: (e) => !e.bead,
  size: (e) => (e.bead ? [5, 9] : [12, 20]),
  init(e, F) { e.roused = true; if (e.bead) { e.suf = 'B'; e.n = e.n || 1; F.anim(e, 'idleB'); } },
  each(e) { e.straight = e.state === 'rush'; e.harmless = e.state === 'pool' || e.state === 'spike'; },
  hit(e, dmg, a, F) {
    if (e.joined) bonus(e, F, dmg, a, 0.6);   // just run together, and soft still
    if (e.bead || e.state === 'pool' || e.hp - dmg <= 2 || (e.state === 'guard' && a.cls !== 'heavy' && !a.el && Math.sign(F.dx(e)) === e.face && !/crush|mace/.test(`${a.cls} ${a.kind}`))) return undefined;
    const rem = e.hp - dmg; F.releaseToken(e); e.tg = null; e.bead = true; e.suf = 'B'; e.n = 1; e.hp = Math.ceil(rem / 3) + dmg; F.sfx('squelch');   // it bursts into three
    for (const v of [-1.8, 1.8]) { const o = F.spawn('quicksilver', e.x, e.y, { lv: e.lv, bead: true, n: 1 }); if (o) { if (a.hits) a.hits.add(o); o.hp = Math.max(1, Math.floor(rem / 3)); F.jump(o, 2.6, v); } }
    play(e, F, 'idle'); F.jump(e, 2, 0); return true;
  },
  attack(e, F) { if (F.done(e)) { play(e, F, 'rush'); F.sfx('dash'); } },
  rush(e, F) { if (!F.walk(e, 3.6, true) || e.tm > 50 || F.dx(e) * e.face < -50) { play(e, F, 'skid'); e.cd = F.irnd(50, 90); } },
  // past him it turns on itself and is at him again from the other side, once; and after that one it stands shivering
  skid(e, F) { if (F.done(e)) { const again = !e.back && !e.joined && Math.abs(F.dx(e)) < 150 && Math.abs(F.dy(e)) < 40; e.back = again; e.joined = 0; rest(e, F, again ? 8 : F.irnd(60, 90)); } },
  pool(e, F) { if (F.done(e)) play(e, F, 'spike'); },
  spike(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
  free(e, F) {
    if (e.bead) {
      if (e.anim !== 'idleB') F.anim(e, 'idleB'); if (e.tm < 70) return;
      let o = null, best = 1e9; for (const q of F.G.enemies) if (q !== e && !q.dead && !q.dying && q.kind === 'quicksilver' && q.bead) { const d = Math.abs(q.x - e.x) + Math.abs(q.y - e.y) * 2; if (d < best) { best = d; o = q; } }
      if (!o) { if (e.tm > 160) { whole(e); play(e, F, 'skid'); } return; }
      e.face = o.x > e.x ? 1 : -1; F.walk(e, 1.4, true);
      if (Math.abs(o.x - e.x) < 5 && Math.abs(o.y - e.y) < 8 && e.tm > o.tm - 1) { e.n = (e.n || 1) + (o.n || 1); e.hp += o.hp; o.dead = true; F.sfx('squelch'); if (e.n >= 3) { whole(e); e.joined = 1; play(e, F, 'skid'); } }
      return;
    }
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (e.anim !== 'idle') F.anim(e, 'idle'); F.face(e); if (e.cd > 0 || !e.ground) return;
    if (e.ncd <= 0 && d < 36 && dy < 20 && F.p.onGround && begin(e, F, 'pool', 'melee', 160, F.irnd(420, 620))) return;
    if (d < 200 && dy < 40) begin(e, F, 'attack');
  },
});
