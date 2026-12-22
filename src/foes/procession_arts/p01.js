// The Coffin Stag (Black Procession 1): its moves at run time. The roster gives it the gore (antler), the coffin
// brought down like a hammer (bier) and the hand out of the coffin (clutch). It adds:
//   wake    it calls to the sky, the seam of the coffin opens a crack, and three corpse-lights come out of it one after
//           another and drift at him, turning a little (his blade puts one out)
//   hearse  it scrapes the ground twice, gets down behind the box and gallops straight through, to a skid: jump it
//   bow     its ward: as he swings at its face it kneels and sets the coffin down before it like a door; light blows from
//           the front ring off while it stands there, and a blow so turned is answered with the gore. It gets up by its
//           own clock whatever lands on it; from behind it is open; a heavy blow, a crushing one or fire breaks it
//   halt, turn   no moves: he stops or comes round, and what he carries goes on a while without him. They give way at once
//           to a blow, his own or another's, so that he fights as if they were not there
// Pure data and behaviour (nothing here imports the engine): F is the core's helpers, X the family's.
const WISP = ['wisp0', 'wisp1', 'wisp2', 'wisp3'], COLD = ['#12485a', '#228480', '#56c8ac', '#b6f8e0'];
const SWAY = { halt: 1, turn: 1 };
const free = (e) => e.action === 'idle' || e.action === 'march';
const breaks = (a) => !!a && (a.pierce || a.cls === 'heavy' || a.cls === 'crush' || a.kind === 'mace' || a.el === 'fire');
// a point the bake wrote for the key that is showing (its feet's space -> the room)
const spot = (e, F, name) => { const an = F.an(e), l = an && an.cl && an.cl[name], q = l && l[Math.min(F.frame(e), l.length - 1)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : [e.x + e.face * 20, e.y - 90]; };
function wisp(e, F, X, i) {
  const [x, y] = spot(e, F, 'w' + i), [ax, ay] = F.leadAim(x, y, 1, 0.3, 30);
  // up off the seam first, then it finds him: it gathers speed as it comes
  X.shoot(e, F, x, y, ax * 0.5 + e.face * 0.25, ay * 0.3 - 0.9, { frames: WISP, dur: 5, r: 5, life: 190, home: 0.06, parry: true, dmg: Math.max(1, Math.ceil(F.st(e).atk * 0.75)),
    think(s) { const v = Math.hypot(s.vx, s.vy) || 1, to = Math.min(2.5, 1 + s.t * 0.022); s.vx *= to / v; s.vy *= to / v; s.flip = s.vx < 0; if (s.t % 9 === 0) F.debris(s.x, s.y, 1, ['#228480', '#56c8ac']); },
    onEnd(s) { F.debris(s.x, s.y, 5, COLD); } });
  F.debris(x, y, 3, COLD); F.sfx('cast');
}
// the way ahead is level and open for the length of the charge
const lane = (e, F) => { for (const d of [30, 60, 90]) { const x = e.x + e.face * d; if (F.wallAt(x, e.y, 20, 50) || F.floorAt(x, e.y - 2, e.y + 3) !== e.y) return false; } return true; };
export default {
  n: 1,
  drill: ['wake', 'hearse'],
  ranged: ['wake'],
  range: { wake: 236, hearse: 156 },
  impacts: { bier: 7 },
  // (it bears five moves and a ward: the roster's 27 was four blows of his first sword, gone before it had shown two)
  stats: { hp: 44, xp: 26, bits: ['#23264f', '#4b5486', '#f0dfbc', '#56c8ac'] },
  init(e) { e.bowCd = 36; e.wisps = 0; e.swayAt = 0; e.was = 'idle'; e.wasFace = e.face; },
  // what suits the ground between them: the lights from afar, the long arm or the charge in the middle, horn and
  // coffin up close
  pick(e, F, k, aim, adx) {
    const odd = e.turn & 1, open = lane(e, F), melee = aim === 'antler' || aim === 'bier', belled = e.wakeTurn === e.turn;   // (it has just called: it comes on instead of calling again)
    if (adx > 156) return belled ? 'hearse' : 'wake';
    if (adx > 104) return melee || (aim === 'wake' && belled) ? (open && (odd || adx > 124) ? 'hearse' : adx < 124 ? 'clutch' : 'wake') : aim === 'hearse' && !open ? (belled ? 'clutch' : 'wake') : aim === 'clutch' && adx > 122 ? (open ? 'hearse' : 'wake') : aim;
    if (adx > 78) return aim === 'antler' || (aim === 'clutch' && adx > 96) || (aim === 'bier' && adx < 92) ? aim : 'antler';
    if (adx > 46 && (aim === 'antler' || aim === 'clutch' || aim === 'hearse' && open && adx >= 70)) return aim;   // (a man who stands his ground still meets all of it in turn)
    return 'bier';   // under its horns: the hooves and the coffin come down on him
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim !== 'wake') return false;
    wisp(e, F, X, 0); e.wisps = 2; e.wispAt = e.t + 7; e.wakeTurn = e.turn; return true;
  },
  hit(e, dmg, a, F, X) {
    if (SWAY[e.action]) { e.action = 'idle'; return; }
    if (e.action !== 'bow' || (a && a.quiet)) return;
    const fr = F.frame(e);
    if (fr < 1 || fr > 5 || (F.p.x - e.x) * e.face <= 0) return;
    const [x, y] = spot(e, F, 'ward');
    if (breaks(a)) { F.sfx('clang'); F.shake(4); F.debris(x, y, 10, ['#713f39', '#af8251', '#f7d564', '#56c8ac']); e.bowHit = 0; e.stagger = e.t + 55; X.act(e, F, 'hurt'); return; }   // the box is knocked aside, and the blow lands
    // turned on the coffin: a clang, sparks off its bands, and the gore is owed
    e.bowHit = 1; e.ring = e.t + 2; F.sfx('clang'); F.shake(2); F.debris(x, y, 6, ['#af8251', '#f7d564', '#b6f8e0', '#fff7c2']);
    return false;
  },
  tick(e, F, k, X) {
    const p = F.p, adx = Math.abs(p.x - e.x);
    if (e.bowCd > 0) e.bowCd--;
    // the star of a turned blow is set by the core at his middle: it belongs on the lid that turned it
    if (e.ring) { const [x, y] = spot(e, F, 'ward'); for (const f of F.G.fx) if (f.t < 2 && !f.onLid && (f.name === 'hit_stab' || f.name === 'burst') && Math.abs(f.x - e.x) < 9) { f.onLid = 1; f.x = x + (f.name === 'burst' ? e.face * 3 : 0); f.y = F.clamp(f.y, y - 12, y + 12); } if (e.t >= e.ring) e.ring = 0; }
    if (e.action === 'wake' && e.wisps > 0) { if (e.t >= e.wispAt) { wisp(e, F, X, 3 - e.wisps); e.wisps--; e.wispAt = e.t + 7; } } else e.wisps = 0;
    // the bell at his throat speaks as he makes ready
    if (k.drill.includes(e.action)) { if (F.frame(e) >= 3 && e.rang !== e.turn) { e.rang = e.turn; F.sfx('orbChime'); } }
    if (e.action === 'hearse') { const fr = F.frame(e); if (fr >= 5 && fr <= 8) F.afterimage(e, 'ghost', 10); if (fr === 5 && !e.hsS) { e.hsS = 1; F.sfx('swingHeavy'); F.spawnFx('dust', e.x - e.face * 40, e.y - 1); } if (fr === 9 && e.hsS === 1) { e.hsS = 2; F.sfx('grind'); F.spawnFx('dust', e.x + e.face * 30, e.y - 1); } } else e.hsS = 0;
    if (e.action === 'bow') {
      // a blow was turned: it comes up out of the bow straight into the gore
      if (e.bowHit && F.frame(e) >= 6) { e.bowHit = 0; F.claimToken(e, 1, 125, 'melee'); e.action = 'antler'; e.turn++; X.play(e, F, 'antler'); return true; }
      return false;
    }
    if (SWAY[e.action]) {
      if (e.cd > 0) e.cd--;
      if (F.done(e) || e.cd <= 1 || p.atk && adx < 96 || p.dead) { e.action = 'idle'; X.play(e, F, 'idle'); e.key = 0; e.was = 'idle'; e.wasFace = e.face; }
      else { const [u, v, w, h] = F.an(e).body[F.frame(e)]; e.box = [e.x + (e.face === 1 ? u : -u - w), e.y + v, w, h]; return true; }
    }
    // he swings at its face from close: the ward comes down
    if (free(e) && !e.bowCd && p.atk && !p.dead && adx < 84 && Math.abs(p.y - e.y) < 44 && (p.x - e.x) * e.face > 0) {
      e.bowCd = 220; e.bowHit = 0; e.evade = Math.max(e.evade || 0, 70); X.act(e, F, 'bow'); F.sfx('creak'); return true;
    }
    // he has come round, or stopped: the load goes on without him
    const round = e.face !== e.wasFace, stop = e.action === 'idle' && e.was === 'march'; e.was = e.action; e.wasFace = e.face;
    if (free(e) && e.cd > 9 && e.t >= e.swayAt && (round || stop) && F.seen(e)) { e.swayAt = e.t + 50; X.act(e, F, round ? 'turn' : 'halt'); return true; }
    return false;
  },
  landed(e, F) {
    if (e.action === 'clutch') F.sfx('creak'); else if (e.action === 'bier') F.shake(5);
  },
  die(e, F, k, X) {
    e.wisps = 0;
    // the skeleton the controller calls up belongs in the coffin, and the coffin comes down a way in front: it is kept
    // out of sight until the box has come to rest, then stands up where it lies (a ride on the missiles' clock, since
    // nothing else of this module is called while it dies)
    let x = e.x + e.face * 68; const fy = F.floorAt(x, e.y - 16, e.y + 18);
    if (fy === null || F.wallAt(x, fy, 9, 41)) x = e.x;
    const free1 = (o) => { if (o) { o.asleep = false; o.severed = false; } };
    X.shoot(e, F, e.x, -120, 0, 0, { frames: null, token: true, draw() {}, r: 0, dmg: 0, parry: false, ghost: true, life: 60,
      think(s) {
        const o = s.o || (s.o = F.G.enemies.find((q) => q.maker === e && q.kind === 'knitbones' && !q.dead && !q.dying));
        if (!o) { if (s.t > 2) s.dead = true; return; }
        if (s.t < 34) { o.asleep = true; o.severed = true; o.x = x; if (fy !== null && x !== e.x) o.y = fy; return; }
        free1(o); s.o = null; s.dead = true; F.face(o); F.sfx('rise'); F.debris(x, o.y - 12, 8, ['#12485a', '#56c8ac', '#b6f8e0', '#cab19f']);
      },
      onEnd(s) { free1(s.o); } });
  },
};
