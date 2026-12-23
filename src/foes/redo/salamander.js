// The Forge Salamander, remade (painted by tools/art/foes/redo/drakes/salamander.mjs). As it did, it creeps up to a breath's length, rears back
// while the coals come up along its back, and pours fire over the floor. New:
//   burst   its back goes up like a cat's, and burns white; then it all goes up out of it, and three lumps of it come down where the floor
//           is marked: before him, on him, behind him. Stand between them. Burnt out, it lies there grey
//   guard   flat to the stones with its coals gone out: one light blow knocks on slag
import { own, rest, begin, set, puff } from './_own.js';
const FLAME = set('salamander', 'flame', 6), CINDER = set('salamander', 'cinder', 4), SPLASH = set('salamander', 'splash', 4);
// (the air takes the way off a lump as it climbs, so that it comes down all but plumb on its mark)
const SPREAD = 48, FALL = 64, HG = 0.15, AIR = 0.955, DRIFT = (AIR * (1 - AIR ** FALL)) / (1 - AIR);
const over = (x, y, tx, ty) => [(tx - x) / DRIFT, (ty - y - 0.5 * HG * FALL * (FALL + 1)) / FALL];
export default own('salamander', {
  poise: 0.14, ring: 'knock', fell: 'hiss', lands: 'thud', wide: 22, guard: { odds: 0.28, r: 60 },
  each(e, F) {
    e.harmless = e.state === 'burst'; const i = F.frame(e);
    if (e.state === 'attack' && i >= 3 && i <= 8 && e.t % 4 === 0) { F.shoot(e, { x: e.x + e.face * 29, y: e.y - 6, vx: e.face * (2.6 + F.rnd(0, 0.5)), vy: F.rnd(-0.3, 0.05), g: -0.01, r: 6, life: 24, token: true, frames: FLAME, dur: 4, flip: e.face < 0, dmg: Math.ceil(F.st(e).atk * 0.6) }); if (e.t % 12 === 0) F.sfx('candle'); }
  },
  ev(e, F, v, x, y) {
    if (v !== 'burst') return; const p = F.p; F.shake(4); F.spawnFx('dust', e.x - 16, e.y); F.spawnFx('dust', e.x + 16, e.y);
    for (const d of [-SPREAD, 0, SPREAD]) { const tx = p.x + d, ty = F.floorAt(tx, p.y - 20, p.y + 40); if (ty === null) continue; const [vx, vy] = over(x, y, tx, ty); F.rune(tx, ty, FALL, { w: 28 });
      F.shoot(e, { x, y, vx, vy, g: HG, r: 4, parry: true, token: true, life: 160, frames: CINDER, dur: 4, dmg: Math.ceil(F.st(e).atk * 0.8), think(s) { s.vx *= AIR; if (s.vy > 0 && s.y >= ty - 4) s.dead = true; }, onEnd: (s, F) => { if (s.vy > 0) { puff(e, F, SPLASH, s.x, s.y + 3); if (Math.abs(d) < 1) F.sfx('candle'); } } }); }
  },
  attack(e, F) { if (F.done(e)) rest(e, F, 110); },
  burst(e, F) { if (F.done(e)) rest(e, F, F.irnd(80, 120)); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e)); if (!e.ground) return; F.face(e);
    if (e.cd <= 0 && e.ncd <= 0 && d > 40 && d < 170 && dy < 16 && F.p.onGround && F.seen(e) && !F.solid(e.x, e.y - 90) && !F.solid(F.p.x, F.p.y - 90) && begin(e, F, 'burst', 'ranged', 200, F.irnd(480, 700))) return;
    if (e.cd <= 0 && d < 80 && dy < 24 && begin(e, F, 'attack', 'ranged')) return;
    if (d > 50 && F.walk(e, 0.55)) { if (e.anim !== 'walk') F.anim(e, 'walk'); } else if (e.anim !== 'idle') F.anim(e, 'idle');
  },
});
