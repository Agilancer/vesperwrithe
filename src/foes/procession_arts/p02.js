// The Skinwalker (Black Procession 2, the Gallowswood): what he does beside the roster's maul, pelt and bound.
//   howl   his head thrown back to the moon: three empty pelts stand up out of the leaves under his enemy, one after
//          another, each where he stands when its turn comes (the leaves heave over it first, before his boots: step off)
//   crack  he has the pelt off, takes it by the tail and cracks it down along the ground: jump it, or stand inside it
//   shed   (his guard) struck while he stands or goes about in the pelt, the blow takes the empty pelt and not him: it lies
//          where he was, and he is bare, quicker, and hurt a quarter more by every blow, until it is drawn home to him along
//          the ground (jump it) and he takes it up and puts it on (the clips `take` and `don`). A heavy blow, a crushing one or fire goes through pelt
//          and all; so does any blow that finds him at his own, and he cannot do it again for nine seconds
// The pelt he throws flies by itself and comes back (struck out of the air it falls, lies, and is drawn home).
// Out of it (e.changed: the clips with a 2 to their names) he has only his hands: the claw, the leap and the call.
// Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const free = (e) => e.action === 'idle' || e.action === 'march';
const breaks = (a) => !!a && (a.pierce || a.cls === 'heavy' || a.cls === 'crush' || a.kind === 'mace' || a.el === 'fire');
const FUR = ['#35345a', '#786279', '#c5b6a7'], LEAF = ['#5a3328', '#7c4a30', '#3c2428'], ORDER = ['maul', 'crack', 'pelt', 'bound', 'howl'];   // (what he does is shown early: the crack second, the call soon)

// it lies at (x, y) until `wake`, and is then drawn home
const lay = (e, x, y, face, wait) => { e.husk = { x, y, wake: e.t + wait, face, out: false }; };
// the pelt in the air: out from where the hands held it at the height of a man's chest (go under it), and home again along
// the floor (jump it)
function fling(e, F, x, y, d, X) {
  X.shoot(e, F, x, y, d * 2.9, 2.4, { r: 8, frames: ['pelt0', 'pelt1', 'pelt2', 'pelt3'], dur: 4, life: 140, ghost: true,
    think(s) {
      if (e.dead || e.dying) { const fy = F.floorAt(s.x, s.y - 8, s.y + 120); if (fy != null) lay(e, s.x, fy, s.vx < 0 ? -1 : 1, 1e9); s.dead = s.lost = true; return; }
      if (s.t === 10) s.vy = 0;
      if (s.t > 40 && s.t <= 58) { s.vx *= 0.86; s.vy = (e.y - 14 - s.y) * 0.16; }
      if (s.t > 58) { const dx = e.x - s.x, dy = e.y - (Math.abs(dx) < 34 ? 46 : 14) - s.y; s.vx = Math.sign(dx) * Math.min(3.9, 0.6 + (s.t - 58) * 0.16); s.vy = F.clamp(dy, -4, 4); if (Math.abs(dx) < 9) s.dead = s.home = true; }
      if (Math.abs(s.vx) > 0.5) s.flip = s.vx < 0;
    },
    onEnd(s) {
      if (s.lost || e.dead || e.dying) return;
      if (s.home || s.t > 135) { e.peltIn = e.t + 2; return; }
      // struck out of the air: it falls where it was hit, lies, and is drawn home
      const fy = F.floorAt(s.x, s.y - 8, s.y + 120);
      if (fy == null) { e.peltIn = e.t + 40; return; }
      F.debris(s.x, s.y, 6, FUR); lay(e, s.x, fy, s.vx < 0 ? -1 : 1, 46);
    } });
}
// the pelt on the ground comes home along the floor; it cannot be struck, only jumped
function home(e, F, h, X) {
  X.shoot(e, F, h.x, h.y - 5, 0, 0, { r: 6, frames: ['husk1', 'husk2', 'husk3', 'husk4'], dur: 4, life: 200, ghost: true, parry: false,
    think(s) {
      if (e.dead || e.dying) { lay(e, s.x, s.y + 5, s.vx < 0 ? -1 : 1, 1e9); s.dead = s.lost = true; return; }
      const dx = e.x - s.x, to = Math.sign(dx) || 1, sp = Math.min(3.1, 0.6 + s.t * 0.16); s.vx = to * sp; if (Math.abs(dx) < 11 || s.t > 180) s.dead = true;
      const fy = F.floorAt(s.x + s.vx, s.y - 12, s.y + 26); if (fy != null) s.y = fy - 5;
      s.vy = 0; s.flip = s.vx < 0;
    },
    onEnd(s) { if (s.lost) return; e.husk = { x: s.x, y: s.y + 5, wake: 1e9, face: s.vx < 0 ? -1 : 1, out: 'home' }; if (!e.dead && !e.dying) e.peltIn = e.t + 1; } });   // (at his feet until he stoops for it)
}
// what shows first: the leaves over it heave, in front of whatever stands there (G.fx's front row draws over him)
function heave(e, F, b) {
  const G = F.G, an = { frames: ['mark0'], dur: 1e9, wounds: [[0, 0, 0, 0]] };
  b.fx = { an, atlas: e.atlas, x: b.x, y: b.y + 1, t: 0, face: b.x > F.p.x ? -1 : 1, front: true, get dead() { return !!b.done || e.dead || e.dying || !G.enemies.includes(e); } };
  G.fx.push(b.fx); F.debris(b.x + 8, b.y - 5, 2, LEAF);
}
// one of the pelts the call raises: it stands up out of the leaves at (x, y), bows over, and is down again
const UPS = [6, 14, 24, 28, 28, 27, 22];
function rise(e, F, b, X) {
  F.spawnFx('dust', b.x, b.y - 1); F.sfx('rise'); const left = b.x > F.p.x;
  X.shoot(e, F, b.x, b.y - 4, 0, 0, { r: 9, life: 25, ghost: true, parry: false, pierce: true,   // (once: he is not hurt twice in so short a time)
    think(s) { s.vx = s.vy = 0; s.y = b.y - UPS[Math.min(6, s.t >> 2)]; },
    draw(ctx, s, x, y, F2) { F2.drawFrame(ctx, e, 'rise' + (s.t < 3 ? 0 : s.t < 7 ? 1 : s.t < 15 ? 2 : s.t < 21 ? 3 : 4), x, y + (b.y - s.y), left, null); },
    onEnd() { F.debris(b.x, b.y - 8, 5, FUR); F.spawnFx('dust', b.x, b.y - 1); } });
}

export default {
  n: 2,
  drill: ['howl', 'crack'],
  ranged: ['howl'],
  range: { howl: 196, maul: 64, bound: 84, crack: 94 },   // (no farther than each of them finds a man who stands still)
  impacts: { crack: 6, bound: 8 },
  stats: { bits: ['#35345a', '#786279', '#c5b6a7', '#a89cac'] },
  init(e) { e.slipAt = e.t + 20; },
  die(e) { e.marks2 = null; if (e.husk?.out === true) e.husk = null; },
  pick(e, F, k, aim, adx) {
    aim = ORDER[e.turn % 5]; if (adx > 110 && !e.marks2 && e.t >= (e.howlAt || 0)) aim = 'howl';   // (from far off he calls first)
    if (aim === 'howl' && (adx < 44 || e.marks2 || e.t < (e.howlAt || 0))) aim = adx < 44 ? 'maul' : 'crack';
    if (aim === 'maul' && adx > 92) aim = e.turn & 1 ? 'crack' : 'bound';   // too far to claw: the pelt's crack, or the leap
    if (e.changed && (aim === 'crack' || aim === 'pelt')) aim = adx > 60 ? 'bound' : 'maul';   // bare, he has only his hands
    if (aim === 'crack' && adx < 44) aim = 'maul';
    if (aim === 'bound' && adx < 36) aim = 'maul';
    return aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    const p = F.p;
    if (aim === 'pelt') { if (e.changed) return true; X.change(e, F, true); e.returnAt = e.t + 420; e.peltIn = 0; fling(e, F, e.x + e.face * 44, e.y - 68, Math.sign(p.x - e.x) || e.face, X); return true; }
    if (aim === 'shed') {
      X.change(e, F, true); e.returnAt = e.t + 420; e.peltIn = 0;
      const fy = F.floorAt(x, e.y - 20, e.y + 20);
      lay(e, x, fy == null ? e.y : fy, e.face, 150); F.spawnFx('dust', x, e.y - 1);
      return true;
    }
    if (aim === 'howl') { e.marks2 = { n: 3, at: e.t, list: [] }; e.howlAt = e.t + 420; F.sfx('groan'); F.shake(2); return true; }
    return aim === 'crack';
  },
  hit(e, dmg, a, F, X) {
    if (e.action === 'shed' && F.frame(e) < 6 && !breaks(a) && !(a && a.quiet)) return false;                   // he is already out from under the blow
    if (!dmg || !a || a.quiet || a.echo) return;
    if (e.changed) { e.hp -= Math.ceil(dmg * 0.25); return; }                                                  // bare: every blow tells
    if (free(e) && !breaks(a) && e.t >= (e.slipAt || 0) && !e.returnAt) { e.slipAt = e.t + 540; X.act(e, F, 'shed'); F.sfx('swing'); return false; }   // the blow takes the pelt
  },
  tick(e, F, k, X) {
    // the pelt on the ground is drawn home
    const h = e.husk;
    if (h && !h.out && e.t >= h.wake) { h.out = true; home(e, F, h, X); }
    // the call's three: a rune where he stands, and the pelt thirty ticks after
    const m = e.marks2;
    if (m) {
      if (m.n > 0 && e.t >= m.at) {
        const p = F.p, x = Math.round(p.x + F.clamp((p.vx || 0) * 12, -34, 34)), fy = F.floorAt(x, p.y - 24, p.y + 40);
        m.n--; m.at = e.t + 24;
        if (fy != null && Math.abs(fy - e.y) < 96) { F.rune(x, fy, 30, { w: 32 }); const b = { x, y: fy, at: e.t + 30 }; m.list.push(b); heave(e, F, b); }
      }
      for (const b of m.list) if (!b.done) { const n = e.t - b.at + 30; if (n >= 30) { b.done = true; rise(e, F, b, X); } else { b.fx.an.frames[0] = 'mark' + (((n / 6) | 0) & 1); if (n === 12 || n === 22) F.debris(b.x + (n === 12 ? -9 : 6), b.y - 6, 1, LEAF); } }
      if (!m.n && m.list.every((b) => b.done)) e.marks2 = null;
    }
    // the pelt is home: he puts it on
    if (e.changed && e.peltIn && e.t >= e.peltIn && (free(e) || F.done(e))) { const lies = e.husk?.out === 'home'; e.peltIn = 0; e.returnAt = 0; e.husk = null; X.change(e, F, false); X.act(e, F, lies ? 'take' : 'don'); return true; }
    if (e.action === 'take' && F.done(e)) { X.act(e, F, 'don'); e.at = F.an(e).dur[0]; return true; }          // (up off the ground with it, and over his head)
    // too near for his long arms: he springs back before he strikes (and farther, before he calls), where there is room for it
    const p = F.p; if (free(e) && !p.dead && e.cd <= 2 && Math.abs(p.x - e.x) < (ORDER[e.turn % 5] === 'howl' && e.t >= (e.howlAt || 0) ? 52 : 30) && Math.abs(p.y - e.y) < 60 && e.t >= (e.hopAt || 0) && F.seen(e)) { F.face(e); if (X.canMove(e, F, -34 * e.face)) { e.hopAt = e.t + 150; e.evade = Math.max(e.evade || 0, 60); X.act(e, F, 'dodge'); F.spawnFx('dust', e.x, e.y - 2); return true; } }
    // in the pelt he takes his time between two blows (a longer rest than the roster's, once to each)
    if (!e.changed && free(e) && e.cd > 30 && e.rest !== e.turn) { e.rest = e.turn; e.cd += 26; }
    if (e.changed && free(e) && e.cd > 15) e.cd = 15;   // out of the pelt he does not wait
  },
  // the empty pelt where it fell, until it is drawn home (its eye lights first)
  under(ctx, e, x, y, F) {
    const h = e.husk; if (!h || h.out === true) return;
    F.drawFrame(ctx, e, h.wake - e.t < 12 ? 'husk1' : 'husk0', x + h.x - e.x, y + h.y - 5 - e.y, h.face < 0, null);
  },
  // the call in the air: rings of cold breath going up from his mouth
  over(ctx, e, x, y, F) {
    if (e.action !== 'howl') return; const an = F.an(e), j = F.frame(e), m = an && an.cl && an.cl.maw && an.cl.maw[j]; if (!m || j < 5 || j > 10) return;
    let t0 = 0; for (let i = 0; i < 5; i++) t0 += an.dur[i]; const el = e.at - t0, ox = Math.round(x + e.face * m[0]), oy = Math.round(y + m[1]);
    for (let n = 0; n < 3; n++) {
      const r = (el - n * 8) * 1.5; if (r < 4 || r > 44) continue; ctx.fillStyle = r < 20 ? '#cae0e5' : r < 32 ? '#98a9c2' : '#6675a2';
      for (let a = -1.9; a <= -0.75; a += 0.23) { const px = ox + Math.round(Math.cos(a) * r) * e.face, py = oy + Math.round(Math.sin(a) * r); if (Math.abs(Math.cos(a)) > 0.7) ctx.fillRect(px, py - 1, 1, 3); else ctx.fillRect(px - 1, py, 3, 1); }
    }
  },
};
