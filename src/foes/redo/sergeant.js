// The Red Sergeant, remade (painted by tools/art/foes/redo/soldiery/sergeant.mjs). The big one of the line, and its voice.
//   attack  the mace off his shoulder and down. reap: from the hip, round. rising: up from behind his heel. impale: its head
//           driven straight out. check: both fists and the haft between them, into your breast
//   call    he grounds the mace and sounds his horn: up to two more of the line come in from beyond the screen (as ever);
//           any blow before the horn is well at his lips stops it, and he has not his breath again any the sooner
// and two things of his own:
//   quake   the mace up at the length of both arms, held; then into the flags, and the split runs on along them a short way, all of it marked.
//           Jump it; then he is on one knee, and yours
//   guard   swung at, he may bar the way with the haft: a light blow rings off it, and he puts you off with the `check`
import { soldier, play, swungAt, callUp, dmgOf, set } from './_soldiery.js';
const CRACK = set('sergeant', 'crack', 6), FROM = 50, STEP = 13, MOST = 6, CD = [84, 118], OWN = [380, 560];
// the places the split will run to: one floor, whole, nothing standing on it
const run = (e, F) => { const L = []; for (let i = 0; i < MOST; i++) { const x = e.x + e.face * (FROM + i * STEP), f = F.floorAt(x, e.y - 8, e.y + 8); if (f === null || Math.abs(f - e.y) > 4 || F.solid(x, e.y - 8) || x < 12 || x > F.G.rw - 12) break; L.push([x, f]); } return L; };
// a splinter of the row: it waits its turn, stands up, bites while it stands, and drops back
function splinter(e, F, x, y, i) {
  const wait = i * 3; F.shoot(e, { x, y: -150, vx: 0, vy: 0, g: 0, r: 6, life: wait + 30, ghost: true, pierce: true, dmg: dmgOf(e, F, 0.8), gx: x, gy: y, flip: (i & 1) === 1,
    think(s) { const t = s.t - wait; s.y = t >= 2 && t < 10 ? s.gy - 7 : -150; if (t === 1 && i % 2 === 0) F.sfx('knock'); },
    draw(ctx, s, sx, sy) { const t = s.t - wait; if (t >= 0) F.drawFrame(ctx, s, CRACK[t < 2 ? 0 : t < 4 ? 1 : t < 9 ? 2 : t < 13 ? 3 : t < 21 ? 4 : 5], s.gx - s.x + sx, s.gy - s.y + sy, s.flip, null); } });
}
export default soldier('sergeant', {
  poise: 0.25, heavy: true, cd: CD, forms: ['attack', 'rising', 'reap', 'impale'], own: 'quake', ownCd: OWN, guard: [44, 62], gcd: [220, 340], dmg: { quake: 0.9 },
  raise: (e, F) => swungAt(e, F, 0.45, 76), frail: { call: 1 },
  turned(e) { e.put = 1; e.gu = Math.min(e.gu, e.t + 6); },
  lower(e, F) { if (!e.put) return false; e.put = 0; F.face(e); return Math.abs(F.dx(e)) < 40 && play(e, F, 'check'); },
  first(e, F, adx) {
    if (e.cd2 <= 0 && F.seen(e, -20)) { F.face(e); play(e, F, 'call'); e.cd2 = F.irnd(500, 700); return true; }
    if (e.ncd > 0 || e.cd > 0 || !F.p.onGround || adx < 52 || adx > 100 || Math.abs(F.dy(e)) > 6 || run(e, F).length < MOST) return false;
    F.face(e); if (!play(e, F, 'quake')) return false; e.ncd = F.irnd(...OWN); e.cd = F.irnd(...CD); return true;
  },
  ev(e, F, v, x, y) {
    if (v === 'lane') { F.rune(e.x + e.face * 82, e.y, 27, { w: 78 }); return true; }   // the whole way the split will run, while he holds it up
    if (v === 'call') { F.sfx('ok'); callUp(e, F, ['redspear', 'redsword']); return true; }
    if (v === 'quake') { run(e, F).forEach(([a, b], i) => splinter(e, F, a, b, i)); if (F.seen(e, 40)) { F.shake(4); F.spawnFx('dust', x, y); F.sfx('slam'); } return true; }
    if (v === 'down' || v === 'fall') { if (F.seen(e, 20)) { F.shake(v === 'fall' ? 3 : 2); F.spawnFx('dust', x, y); F.sfx('thud'); } return true; } return false;
  },
});
