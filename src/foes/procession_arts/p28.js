// The Leech Duelist (Black Procession 28, the Drowned Aqueduct): what he does beside the roster's fence, latch and whip.
//   riposte  his guard. Struck from the front while he stands or walks he takes the blow on the forte of his blade
//            (steel rings: nothing lands), brings the point round over his head and holds it there, and answers from
//            above. Step back out of it, or get behind him: after it he is stretched out with his point down, and any
//            blow lands. A piercing blow is not parried. The leech out, it is she who gives way: down inside the
//            collar, the blow goes through where she was, she looks out, and out again at your face.
//   spring   she is pressed down into the ruff like a cork and lets go of him altogether: a flying mouth. Strike her
//            out of the air, or let her go by. Either way he stands there with nobody in his collar, holding out his
//            hat, until she has inched home along the floor; every blow on him bites half as deep again till then.
//   doff     fed (his latch has had blood out of you), or at half his life, he takes off his hat to you; and it comes
//            out. Nothing touches him until he has finished being polite.
// Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const FEATHER = ['#5e0818', '#5e0818', '#981020', '#d42a2a', '#ff7a6a'];               // the drowned end of the plume
const SLIME = ['#474335', '#646838', '#8a923c', '#c1be5e', '#f5efa0'];                 // strings of it, a bead at the end
const BITS = ['#562054', '#7c3a6e', '#981020', '#c6b896'], WET = ['#76122a', '#cc3c3c', '#c1be5e'], SPARKS = ['#f2f8ff', '#c4d2e2', '#f4d470', '#8a9cb6'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const suf = (e) => (e.changed ? '2' : '');
// not while the suit lies in a heap (from this tick of each clip): the ropes would hang across the boots and the hand
const HEAPED = { await2: 0, bare2: 0, spring2: 43, bare: 32, death: 36, death2: 30 }, up = (e) => !(e.at >= HEAPED[e.anim] || (e.anim === 'catch2' && e.at < 10));
const spot = (e, F, at) => { const an = F.an(e), p = an && an.cl && an.cl[at] && an.cl[at][F.frame(e)]; return p ? [e.x + e.face * p[0], e.y + p[1]] : [e.x, e.y - 40]; };

// she is out of him: a flying mouth, and then a long way home on her belly
function fly(e, F, x, y, X) {
  const big = e.changed, name = big ? 'wor' : 'lee', [vx, vy] = F.leadAim(x, y, 4.6, 0.2, 30);
  e.away = { x, y };
  X.shoot(e, F, x, y, vx, F.clamp(vy, -1.1, 1.3) - 0.5, { r: big ? 8 : 6, g: 0.035, life: big ? 46 : 42, dur: 4, frames: [0, 1, 2, 3].map((i) => name + i),
    think(s) { if (e.dead) s.dead = true; s.flip = s.vx < 0; if (s.t % 9 === 4) F.debris(s.x - Math.sign(s.vx) * 14, s.y, 1, WET); },
    onEnd(s) { if (!e.dead) crawl(e, F, s.x - Math.sign(s.vx) * 6, s.y, s.t < s.life ? 34 : 14, X); } });
}
function crawl(e, F, x, y, daze, X) {
  const big = e.changed, name = big ? 'winch' : 'inch', lie = big ? 'wors' : 'lees', step = [0, 1, 2, 3].map((i) => name + i);
  let fx = x; for (let i = 0; i < 24 && F.solid(fx, y); i++) fx += Math.sign(e.x - fx) * 3;                              // out of the wall she met
  e.away = X.shoot(e, F, fx, y, 0, 0, { r: 0, dmg: 0, ghost: true, parry: false, pierce: true, life: 900, dur: 5, frames: [lie], flip: e.x < fx,
    think(s) {
      const fy = F.floorAt(s.x, s.y - 4, s.y + 9);
      if (e.dead || (e.dying && s.down && ++s.gone > 70)) { s.dead = true; return; }
      if (!s.down) { s.vy = Math.min(4.5, s.vy + 0.3); s.vx = 0; if (fy != null && fy - 5 <= s.y + s.vy) { s.y = fy - 5; s.vy = 0; s.down = 1; s.wake = s.t + daze; s.gone = 0; F.sfx('squeal'); F.spawnFx('dust', s.x, fy - 1); } else if (s.t > 240) { s.dead = true; } return; }
      if (e.dying) { s.frames = [lie]; s.vx = 0; return; }
      if (s.t < s.wake) return;
      s.frames = step; const dx = e.x + e.face * 8 - s.x, d = Math.sign(dx) || 1; s.flip = d < 0;
      const k = ((s.t / 5) | 0) % 4; s.vx = d * (k === 3 || k === 0 ? 2.2 : 0.7);
      const ny = F.floorAt(s.x + s.vx, s.y - 14, s.y + 40); if (ny != null) s.y = ny - 5;
      if (Math.abs(dx) < (big ? 26 : 18) || s.t > 420) { s.dead = true; s.home = true; }
    },
    onEnd() { e.away = null; if (!e.dying && !e.dead) e.back = 1; } });
}

// what is heard and felt on a key (once, as it comes)
function beat(e, F, j) {
  const a = e.action, dust = (dx) => F.spawnFx('dust', e.x + e.face * dx, e.y - 1), big = e.changed;
  if (a === 'fence') { if (j === 1 && !big) F.sfx('swing'); if (j === 3) F.sfx('glint'); if (j === 7) { dust(big ? 6 : 22); F.shake(2); F.sfx('knock'); } }
  else if (a === 'latch') { if (j === 2) F.sfx('hiss'); if (j === 6) F.sfx('squeal'); }
  else if (a === 'whip') { if (j === 1) F.sfx('creak'); if (j === 3) F.sfx('hiss'); if (j === 8) { const q = spot(e, F, 'sA'); F.spawnFx('dust', q[0], e.y - 1); F.debris(q[0], e.y - 5, 4, WET); } }
  else if (a === 'spring') { if (j === 1) F.sfx('creak'); if (j === 3) F.sfx('hiss'); if (j === 6) { F.sfx('squeal'); F.shake(3); dust(-14); } if (j === 8 && big) { F.sfx('thud'); dust(0); } }
  else if (a === 'riposte') { if (j === 3) F.sfx(big ? 'hiss' : 'glint'); if (j === 6) F.sfx(big ? 'squeal' : 'swing'); if (j === 7) { dust(20); F.shake(2); } }
  else if (a === 'doff') { if (j === 3) F.sfx('swing'); if (j === 6) { F.sfx('creak'); F.shake(1); } if (j === 7) { F.sfx('squeal'); F.shake(5); const q = spot(e, F, 'sA'); F.debris(q[0], q[1] + 10, 12, WET); F.debris(e.x, e.y - 40, 6, BITS); } if (j === 8) { F.sfx('groan'); F.shake(4); dust(-12); dust(12); } }
  else if (a === 'catch') { if (j === 2) F.sfx('squeal'); if (j === 4 && !big) F.sfx('knock'); }
}

export default {
  n: 28,
  drill: ['spring'],
  ranged: ['spring'],
  range: { spring: 178 },
  stats: { bits: BITS },
  // the plume's drowned end (off the hat on its head, or off the one in his hand, along the floor), and slime in ropes:
  // off the lip, off the brim (or the ruff), off the cuff
  cloth: [
    { at: 'pl', when: up, w: [4, 4, 3, 3, 1], seg: 3, ramp: FEATHER, g: 0.16, drag: 0.88 },
    { at: 'sA', when: up, layer: 'front', w: [2, 1, 1, 1, 1, 2], seg: 2, ramp: SLIME, g: 0.24, drag: 0.84, bob: { r: 1, ramp: SLIME } },
    { at: 'sB', w: [1, 1, 1, 1, 2], seg: 2, ramp: SLIME, g: 0.24, drag: 0.84, bob: { r: 1, ramp: SLIME } },
    { at: 'sC', when: up, layer: 'front', w: [2, 1, 1, 1, 1, 1, 2], seg: 2, ramp: SLIME, g: 0.24, drag: 0.84, bob: { r: 1, ramp: SLIME } },
  ],
  init(e) { e.parryAt = e.t + 60; e.beatAt = ''; e.away = null; e.back = 0; e.fed = 0; },
  die(e) { e.lost = e.away ? 1 : 0; e.fed = 0; },
  pick(e, F, k, aim, adx) {
    if (aim === 'spring' && (adx < 66 || e.away || e.t < (e.springAt || 0))) aim = adx < 66 ? 'fence' : 'whip';   // too near for her to get up any speed
    if (aim === 'fence' && adx > 112) aim = 'whip';
    return aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim !== 'spring') return false;
    e.springAt = e.t + 420; e.back = 0; fly(e, F, x, y, X); return true;
  },
  hit(e, dmg, a, F, X) {
    const j = F.frame(e), sharp = a && (a.pierce || a.quiet || a.echo), front = (F.p.x - e.x) * e.face >= -4;
    if (e.action === 'doff') return false;                                                       // never while a man has his hat off
    if (e.action === 'riposte' && j < (e.changed ? 5 : 3) && !sharp && front) { if (!e.changed) ring(e, F); return false; }
    if (dmg > 0 && (e.action === 'await' || (e.action === 'spring' && j > 6) || (e.action === 'catch' && j < 3))) { e.hp -= Math.ceil(dmg * 0.5); return; }   // nobody in: it bites deeper
    if (dmg > 0 && dmg < e.hp && free(e) && !sharp && front && e.t >= e.parryAt) {
      e.parryAt = e.t + 400; X.act(e, F, 'riposte' + suf(e)); e.action = 'riposte'; if (!e.changed) ring(e, F); return false;
    }
  },
  landed(e, F, k, X) { if (e.action === 'latch' && !e.doffed) { e.changed = false; e.fed = 1; } },   // (the controller has her out at once: he has his manners first)
  tick(e, F, k, X) {
    const j = F.frame(e), key = e.anim + j;
    if (key !== e.beatAt) { e.beatAt = key; beat(e, F, j); }
    // he sees it coming, and stands to it: a man with his guard ready does not skip away from the blow he means to turn
    if (free(e) && F.p.atk && e.t >= e.parryAt && Math.abs(F.dx(e)) < 92 && (F.p.x - e.x) * e.face > -4) e.evade = Math.max(e.evade || 0, 20);
    if (e.action === 'doff' && j >= 7 && !e.changed) { X.change(e, F, true); e.doffed = 1; e.parryAt = e.t + 150; }
    const done = free(e) || F.done(e);
    if (e.action === 'spring' && F.done(e) && (e.away || e.back)) { X.act(e, F, 'await' + suf(e)); e.action = 'await'; return true; }
    if (e.action === 'await' && !e.back) { if (e.at >= F.len(e, e.anim) - 1) e.at = 0; if (e.t > e.springAt + 240) { if (e.away) e.away.dead = true; e.back = 1; } }   // (however long she is about it)
    if (e.action === 'await' && e.back) { e.back = 0; X.act(e, F, 'catch' + suf(e)); e.action = 'catch'; return true; }
    if (!e.doffed && !e.away && done && e.action !== 'spring' && (e.fed || e.hp / e.hpMax <= 0.5)) { e.fed = 0; F.face(e); X.act(e, F, 'doff'); return true; }
  },
  // struck down with nobody in his collar: that death is another clip
  under(ctx, e) { if (e.dying && e.lost && !/^bare/.test(e.anim)) e.anim = 'bare' + suf(e); },
};
function ring(e, F) { const x = e.x + e.face * 26, y = e.y - 56; F.sfx('clang'); F.shake(2); F.spawnFx('hit_stab', x, y, { flip: e.face > 0 }); F.debris(x, y, 6, SPARKS); }
