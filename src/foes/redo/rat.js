// The Larder Rat, remade (painted by tools/art/foes/redo/small/rat.mjs). As it did, it comes in a run of three or four, by fits and
// starts, rears, darts in teeth first, and skitters off. New:
//   lash    it turns its back on him and cocks its tail over it; then the tail comes round along the floor. Jump it, step off, or hit it
//   third   they take turns at him, and every third of them to go does not dart: it jumps for his face
//   guard   flat to the boards with its ears down: one light blow goes over it
import { own, play, rest, begin } from './_own.js';
const NIP = [0, -10, 14, 10];
let turn = 0;
const run = (e, F, v) => (F.walk(e, v) ? 1 : 0);
export default own('rat', {
  ring: 'squeal', fell: 'squeal', guard: { odds: 0.16, r: 44, cd: [300, 460] },
  init(e, F) { e.bite = F.irnd(0, 30); e.flee = 0; e.halt = 0; e.stop = F.irnd(30, 90); if (!e.pup && e.zone) for (let i = 0, n = F.irnd(2, 3); i < n; i++) { const r = F.spawn('rat', e.x - e.face * (12 + i * 14), e.y, { lv: e.lv, pup: true }); if (r) { r.face = e.face; r.stop = F.irnd(10, 60); } } },
  attack(e, F) {
    const i = F.frame(e); if (e.tm === 1) { e.high = (turn = (turn + 1) % 3) === 0; F.telegraph(e, e.high ? 'heavy' : 'glint', 18, { hold: false, tip: [8, -14] }); } if (e.tm < 20 && i > 0) e.at = Math.min(e.at, 12); if (e.tm >= 20 && !e.leapt && e.ground) { e.leapt = true; F.jump(e, e.high ? 3.2 : 1.6, e.face * (e.high ? 1.7 : 2.6)); F.sfx('step'); }
    if (e.leapt && (i <= 3 || !e.ground) && !e.hd && F.strike(e, NIP)) e.hd = true;
    if (F.done(e) && e.ground) { e.leapt = false; e.flee = F.irnd(24, 50); e.bite = F.irnd(40, 80); rest(e, F, 0); e.face = -e.face; }
  },
  shaken(e) { e.leapt = false; e.flee = 20; },
  lash(e, F) { if (F.done(e)) { e.flee = F.irnd(20, 40); e.bite = F.irnd(50, 90); rest(e, F, 0); e.face = -e.face; } },
  free(e, F) {
    const p = F.p, dx = F.dx(e), d = Math.abs(dx);
    if (e.halt > 0) { e.halt--; if (e.anim !== 'idle') F.anim(e, 'idle'); return; }
    if (--e.stop <= 0) { e.stop = F.irnd(30, 90); e.halt = F.irnd(6, 22); }
    if (e.flee > 0) e.flee--; else if (d > 6) e.face = Math.sign(dx);
    if (e.anim !== 'walk') F.anim(e, 'walk'); if (!run(e, F, 1.4)) { e.face = -e.face; }
    if (e.bite > 0) { e.bite--; return; }
    if (!e.ground || e.flee > 0 || Math.abs(p.y - e.y) > 24) return;
    if (e.ncd <= 0 && d < 30 && d > 12 && begin(e, F, 'lash', 'melee', 120, F.irnd(520, 760))) return;
    if (d < 34 && d > 6 && begin(e, F, 'attack', 'melee', 60)) e.face = Math.sign(dx) || e.face;
  },
});
