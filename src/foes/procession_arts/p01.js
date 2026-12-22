// The Coffin Stag (Black Procession 1): its moves at run time. The roster gives it the gore (antler), the coffin
// brought down like a hammer (bier) and the hand out of the coffin (clutch). It adds:
//   wake    the corpse-candles: it bells, the flames and the light in its ribs swell, and three soul-wisps leave the
//           tines one after another and drift at him, turning a little (his blade puts one out)
//   hearse  it scrapes the ground twice, crouches, and gallops straight through, afterimages behind, to a skid
//   bow     its ward: as he swings at its face it lowers rack and coffin before it like a tower shield; blows from
//           the front clang off while it holds, and a blow so turned is answered at once with the gore. From behind
//           it is open, and it cannot bow again for a while
// Pure data and behaviour (nothing here imports the engine): F is the core's helpers, X the family's.
const PALL = ['#2a0613', '#4d0a1c', '#7a1124', '#a81d2b', '#d2433a'], GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868'];
const CRAPE = ['#1d1b2f', '#2e2b47', '#454266', '#6c6b80', '#a8a6c0'], IRON = ['#090a14', '#141828', '#232a40', '#3a4560', '#5d6c88'], BRONZE = ['#2b1919', '#48291c', '#8f662a', '#b58d3e', '#dcbf6c'];
const WISP = ['wisp0', 'wisp1', 'wisp2', 'wisp3'];
const free = (e) => e.action === 'idle' || e.action === 'march';
// a point the bake wrote for the key that is showing (its feet's space -> the room)
const spot = (e, F, name) => { const an = F.an(e), l = an && an.cl && an.cl[name], q = l && l[Math.min(F.frame(e), l.length - 1)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : [e.x + e.face * 30, e.y - 110]; };
function wisp(e, F, X, i) {
  const [x, y] = spot(e, F, 'w' + i), [ax, ay] = F.leadAim(x, y, 1, 0.3, 30);
  // up off the tine first, then it finds him: it gathers speed as it comes
  X.shoot(e, F, x, y, ax * 0.5 + e.face * 0.25, ay * 0.3 - 0.9, { frames: WISP, dur: 5, r: 5, life: 190, home: 0.06, parry: true, dmg: Math.max(1, Math.ceil(F.st(e).atk * 0.75)),
    think(s) { const v = Math.hypot(s.vx, s.vy) || 1, to = Math.min(2.5, 1 + s.t * 0.022); s.vx *= to / v; s.vy *= to / v; s.flip = s.vx < 0; if (s.t % 9 === 0) F.debris(s.x, s.y, 1, ['#228480', '#56c8ac']); },
    onEnd(s) { F.debris(s.x, s.y, 5, ['#12485a', '#228480', '#56c8ac', '#b6f8e0']); } });
  F.sfx('cast');
}
export default {
  n: 1,
  drill: ['wake', 'hearse'],
  ranged: ['wake'],
  range: { wake: 236, hearse: 156 },
  impacts: { bier: 7 },
  // (it bears five moves and a ward now: the roster's 27 was four blows of his first sword, gone before it had shown two)
  stats: { hp: 44, xp: 26, bits: ['#1f234a', '#7a1124', '#cab19f', '#56c8ac'] },
  cloth: [
    // the pall's two tattered tails off the croup, a gold hem on each
    { at: 'pallF', w: [5, 5, 4, 4, 4, 3, 3, 2], seg: 3, ramp: PALL, alt: GOLD, hem: 2, layer: 'back', g: 0.3, drag: 0.86, behind: -24, hold: 34 },
    { at: 'pallN', w: [6, 6, 5, 5, 5, 4, 4, 3, 2], seg: 3, ramp: PALL, alt: GOLD, hem: 2, layer: 'front', g: 0.32, drag: 0.86, behind: -22, hold: 34 },
    // the mourning ribbon at the coffin's head, the cracked bell under the throat
    { at: 'ribbon', w: [3, 3, 3, 3, 3, 2, 2, 3, 3], seg: 3, ramp: CRAPE, fork: true, layer: 'front', g: 0.12, hold: 12 },
    { at: 'bell', w: [1, 1, 1, 1, 1], seg: 2, ramp: IRON, bob: { r: 3, ramp: BRONZE }, layer: 'front', g: 0.3, drag: 0.9, hold: 20 },
  ],
  flame: { wicks: 'fl', size: 1, rate: 0.5, embers: 0.03, cap: 10 },
  init(e) { e.bowCd = 36; e.wisps = 0; },
  // what suits the ground between them: the candles from afar, the long arm or the charge in the middle, horn and
  // coffin up close
  pick(e, F, k, aim, adx) {
    const odd = e.turn & 1, lane = X_lane(e, F), melee = aim === 'antler' || aim === 'bier', belled = e.wakeTurn === e.turn;   // (it has just belled: it comes on instead of belling again)
    if (adx > 156) return belled ? 'hearse' : 'wake';
    if (adx > 104) return melee || (aim === 'wake' && belled) ? (lane && (odd || adx > 124) ? 'hearse' : adx < 124 ? 'clutch' : 'wake') : aim === 'hearse' && !lane ? (belled ? 'clutch' : 'wake') : aim === 'clutch' && adx > 122 ? (lane ? 'hearse' : 'wake') : aim;
    if (adx > 78) return aim === 'antler' || (aim === 'clutch' && adx > 96) || (aim === 'bier' && adx < 92) ? aim : 'antler';
    return 'bier';   // under its horns: the hooves and the coffin come down on him
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim !== 'wake') return false;
    wisp(e, F, X, 0); e.wisps = 2; e.wispAt = e.t + 7; e.wakeTurn = e.turn; return true;
  },
  hit(e, dmg, a, F) {
    if (e.action !== 'bow' || (a && (a.quiet || a.pierce))) return;
    const fr = F.frame(e);
    if (fr < 1 || fr > 5 || (F.p.x - e.x) * e.face <= 0) return;
    // turned on the coffin: a clang, sparks off the iron, and the gore is owed
    e.bowHit = 1; const [x, y] = spot(e, F, 'ward');
    F.sfx('clang'); F.shake(2); F.spawnFx('hit_stab', x, y, { flip: e.face > 0 }); F.debris(x, y, 6, ['#5d6c88', '#f7d868', '#b6f8e0', '#fff6c4']);
    return false;
  },
  tick(e, F, k, X) {
    const p = F.p;
    if (e.bowCd > 0) e.bowCd--;
    if (e.action === 'wake' && e.wisps > 0) { if (e.t >= e.wispAt) { wisp(e, F, X, 3 - e.wisps); e.wisps--; e.wispAt = e.t + 7; } } else e.wisps = 0;
    if (e.action === 'hearse') { const fr = F.frame(e); if (fr >= 5 && fr <= 8) F.afterimage(e, 'ghost', 10); if (fr === 5 && !e.hsS) { e.hsS = 1; F.sfx('swingHeavy'); F.spawnFx('dust', e.x - e.face * 20, e.y - 1); } if (fr === 9 && e.hsS === 1) { e.hsS = 2; F.sfx('grind'); F.spawnFx('dust', e.x + e.face * 28, e.y - 1); } } else e.hsS = 0;
    if (e.action === 'bow') {
      // a blow was turned: it comes up out of the bow straight into the gore
      if (e.bowHit && F.frame(e) >= 6) { e.bowHit = 0; F.claimToken(e, 1, 125, 'melee'); e.action = 'antler'; e.turn++; X.play(e, F, 'antler'); return true; }
      return false;
    }
    // he swings at its face from close: the ward comes down
    if (free(e) && !e.bowCd && p.atk && !p.dead && Math.abs(p.x - e.x) < 84 && Math.abs(p.y - e.y) < 44 && (p.x - e.x) * e.face > 0) {
      e.bowCd = 220; e.bowHit = 0; e.evade = Math.max(e.evade || 0, 70); X.act(e, F, 'bow'); F.sfx('creak'); return true;
    }
    return false;
  },
  landed(e, F) {
    if (e.action === 'clutch') F.sfx('creak'); else if (e.action === 'bier') F.shake(5);
  },
  die(e, F, k, X) {
    e.wisps = 0;
    // the skeleton the controller calls up belongs in the coffin, and the coffin comes down a way in front: it is
    // kept out of sight until the lid bursts, then stands up where the box lies (a ride on the missiles' clock, since
    // nothing else of this module is called while it dies)
    let x = e.x + e.face * 72; const fy = F.floorAt(x, e.y - 16, e.y + 18);
    if (fy === null || F.wallAt(x, fy, 9, 41)) x = e.x;
    const free1 = (o) => { if (o) { o.asleep = false; o.severed = false; } };
    X.shoot(e, F, e.x, -120, 0, 0, { frames: null, token: true, draw() {}, r: 0, dmg: 0, parry: false, ghost: true, life: 60,
      think(s) {
        const o = s.o || (s.o = F.G.enemies.find((q) => q.maker === e && q.kind === 'knitbones' && !q.dead && !q.dying));
        if (!o) { if (s.t > 2) s.dead = true; return; }
        if (s.t < 24) { o.asleep = true; o.severed = true; o.x = x; if (fy !== null && x !== e.x) o.y = fy; return; }
        free1(o); s.o = null; s.dead = true; F.face(o); F.sfx('rise'); F.debris(x, o.y - 12, 8, ['#12485a', '#56c8ac', '#b6f8e0', '#cab19f']);
      },
      onEnd(s) { free1(s.o); } });
  },
};
// the way ahead is level and open for the length of the charge
function X_lane(e, F) { for (const d of [30, 60, 90]) { const x = e.x + e.face * d; if (F.wallAt(x, e.y, 20, 50) || F.floorAt(x, e.y - 2, e.y + 3) !== e.y) return false; } return true; }
