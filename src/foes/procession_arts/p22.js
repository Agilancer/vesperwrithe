// Nine-Nail Jack (Black Procession 22, the Gallowswood): his moves at run time. The roster gives him the thrown nail
// (nail), the fence wire (wire) and the stiff-legged kick (kick). As he is painted now:
//   nail   he wrenches the ninth nail out of the top of his own skull and throws it. It is GONE from his hat (every clip
//          has a second form without it: e.changed) until he hammers another in. Step off its line, or strike it down
//   wire   a strand drawn out taut from his claw to his hand, its loop thrown to the marked place: it lies there as a
//          coil of barbs for a while and snaps shut on whoever steps in it (jump it, or cut it with a blow)
//   drive  the hammer brought down on the nail in his own skull: every other nail in him leaps out at once, before and
//          behind. The tell is the hammer straight up over the hat: be a stride away when it falls. He does it from afar
//          too, to put the lost nail back, and then it is a gift
//   fence  his ward: swung at from the front he turns his back, and the blow goes into the palings; they come round with
//          him as he turns again (step back), and then he stands open. From behind there is no fence
// Pure data and behaviour (nothing here imports the engine): F is the core's helpers, X the family's.
const RUST = ['#2e1612', '#5a2c18', '#8a4a22', '#b86c2c', '#dc9a48'], IRON = ['#1c2030', '#343c54', '#5d6c88', '#93a3b8', '#c3d1e4'];
const WOOL = ['#221025', '#3d2034', '#5a3441', '#794c4a', '#9a6a54'], CHIPS = ['#47314a', '#796466', '#9c8576', '#c5b6a7'], FLAKES = ['#5a2c18', '#8a4a22', '#b86c2c', '#dc9a48'];
const LOOPS = ['loop0', 'loop1', 'loop2', 'loop3'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const live = (s) => s && !s.dead;
// the picture of a nail that flies along (vx, vy)
const slope = (vx, vy) => { const a = Math.atan2(vy, Math.abs(vx)) * 8 / Math.PI, i = Math.max(-4, Math.min(4, Math.round(a))); return i === 0 ? 'nl0' : i < 0 ? 'nlu' + -i : 'nld' + i; };

export default {
  n: 22,
  drill: ['drive'],
  range: { wire: 178, drive: 46 },
  impacts: { drive: 6, drive2: 6 },
  stats: { bits: ['#3d2034', '#794c4a', '#b86c2c', '#c3d1e4'], fluid: 'oil' },   // nothing red is left in him
  cloth: [
    // the strand that has come away from its paling, and the rags of the coat
    { at: 'wire', w: [1, 1, 1, 1, 1, 1, 1, 1, 1], seg: 3, ramp: RUST, alt: IRON, bands: 5, layer: 'back', g: 0.24, drag: 0.9, behind: -16, hold: 17, when: (e) => !e.dying && !e.action.startsWith('fence') },
    { at: 'ragA', w: [4, 3, 3, 2], seg: 3, ramp: WOOL, layer: 'back', g: 0.38, drag: 0.78, behind: -8, hold: 12, when: (e) => !e.dying },
    { at: 'ragB', w: [3, 2, 2], seg: 3, ramp: WOOL, layer: 'back', g: 0.38, drag: 0.78, behind: -5, hold: 12, when: (e) => !e.dying },
  ],
  init(e) { e.fenceCd = 40; e.nailAt = 0; e.snare = null; },
  // far off the nail and the wire, by turns; close to, the boot and the hammer. Without his nail he comes on
  pick(e, F, k, aim, adx) {
    const odd = e.turn & 1;
    if (adx < 56) return odd ? 'drive' : 'kick';
    if (adx < 92) return !live(e.snare) && odd ? 'wire' : 'kick';
    if (e.changed) return live(e.snare) ? 'kick' : 'wire';
    return odd && !live(e.snare) ? 'wire' : 'nail';
  },
  cast(e, F, k, key, aim, x, y, X) {
    const p = F.p;
    if (aim === 'nail' || aim === 'nail2') {
      const [vx, vy] = F.leadAim(x, y, 4.6, 0.2, 28);
      X.shoot(e, F, x, y, vx, vy, { r: 5, life: 120, stick: 80, draw(ctx, s, sx, sy, F2) { F2.drawFrame(ctx, e, slope(s.vx, s.vy), sx, sy, s.vx < 0, null); }, onEnd(s) { F.debris(s.x, s.y, 4, FLAKES); } });
      X.change(e, F, true); e.nailAt = e.t + 300; return true;
    }
    if (aim === 'wire') {
      const mx = e.marks ? e.marks[0] : p.x, fy = F.floorAt(mx, e.y - 60, e.y + 60) ?? e.y, T = 24, g = 0.2, y1 = fy - 5;
      e.snare = X.shoot(e, F, x, y, (mx - x) / T, (y1 - y - 0.5 * g * T * T) / T, { g, r: 7, life: 170, ghost: true, token: true,
        think(s) {
          if (e.dead) { s.dead = true; return; }
          if (s.t === T) { s.down = 1; s.g = s.vx = s.vy = 0; s.x = mx; s.y = y1; s.r = 9; F.sfx('chainrun'); F.spawnFx('dust', mx, fy - 1); }
        },
        draw(ctx, s, sx, sy, F2) { if (!s.down) F2.drawFrame(ctx, e, LOOPS[(s.t >> 1) & 3], sx, sy, false, null); else if (s.t < 158 || s.t & 2) F2.drawFrame(ctx, e, 'snare' + ((s.t >> 4) & 1), sx, sy + 5, false, null); },
        onEnd(s) {
          F.debris(s.x, s.y, 7, FLAKES);
          if (s.t < 168 && Math.abs(p.x - s.x) < 22 && Math.abs(p.y - s.y) < 40 && p.inv > 0) { e.pinned = 26; F.sfx('clank'); X.shoot(e, F, s.x, s.y + 5, 0, 0, { r: 0, dmg: 0, life: 24, ghost: true, pierce: true, parry: false, token: true, draw(ctx, q, sx, sy, F2) { F2.drawFrame(ctx, e, 'snare2', sx, sy, false, null); }, think(q) { q.x = p.x; } }); }   // shut on him
        } });
      return true;
    }
    if (aim === 'drive' || aim === 'drive2') { if (e.changed) X.change(e, F, false); F.sfx('clang'); F.debris(e.x + e.face * 10, e.y - 88, 8, FLAKES); return true; }
    return aim.startsWith('fence');
  },
  hit(e, dmg, a, F) {
    if (!e.action.startsWith('fence') || (a && (a.quiet || a.pierce))) return;
    const j = F.frame(e); if (j < 1 || j > 5 || (F.p.x - e.x) * e.face <= 0) return;
    F.sfx('knock'); F.shake(2); e.jolt = 7; F.debris(e.x + e.face * 26, e.y - 56, 8, CHIPS); F.spawnFx('hit_stab', e.x + e.face * 28, e.y - 54, { flip: e.face > 0 });
    return false;
  },
  landed(e, F) { if (e.action === 'kick') { F.p.vx = e.face * 5.2; F.shake(3); } },
  tick(e, F, k, X) {
    const p = F.p, adx = Math.abs(p.x - e.x), j = F.frame(e), act = e.action;
    if (e.fenceCd > 0) e.fenceCd--; if (e.jolt > 0) e.jolt--;
    // what is heard: a joint catching, and giving
    if (!free(e) && act !== 'hurt' && act !== 'dodge') { if (j !== e.heard) { e.heard = j; if (j === 2 && act !== 'fence') F.sfx('creak'); if (j === 5 && act === 'kick') F.sfx('swingHeavy'); if (j === 1 && act.startsWith('fence')) F.sfx('creak'); } } else e.heard = -1;
    if (free(e) && !p.dead) {
      const front = (p.x - e.x) * e.face > 0;
      if (!e.fenceCd && p.atk && front && adx < 66 && Math.abs(p.y - e.y) < 44) { e.fenceCd = 250; e.evade = Math.max(e.evade || 0, 90); X.act(e, F, 'fence' + (e.changed ? '2' : '')); return true; }
      if (e.changed && e.t > e.nailAt && adx > 70 && F.seen(e) && !e.cd) { e.cd = 30; X.act(e, F, 'drive2'); return true; }   // he puts a nail back
    }
    return false;
  },
};
