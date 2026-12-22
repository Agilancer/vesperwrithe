// The Rat King (Black Procession 24, the Oubliette): there is no king in the robe, only the pile. What it does:
//   vermin   the pile draws itself up on its tails, sleeve over the crown, and comes down with a rope of rats that cracks
//            along the floor (step back out of it, or strike under the raised robe while it hangs there)
//   carpet   he goes down flat, crown and all, and the robe rolls out along the floor like a wave (jump it)
//   swarm    the robe flung wide, every head shrieking; three rats leave it, land and run at him, and each leaps once
//            when it is near (his blade kills one in the air or on the floor; or jump them)
//   snare    (new) the sceptre hauled back with its gin trap gaping, brought over, and the trap let fly along the floor
//            on its chain: it shuts at the end of it (jump it, or stand inside its reach). If it shuts on him the clip
//            `haul` follows: the trap stays on his ankle, he cannot break his flinch, and is hauled in to 60 px
//   scatter  (his guard) struck while he stands or walks, the pile bursts from under the blow, runs off along the floor
//            with the crown on and heaps itself up again a step away. A low blow catches it running and bites half as
//            deep again; he stands open when he has gathered, and cannot do it again for nine seconds
// Dying, the rats leave him: they run off both ways, the white one last seen of all, and the robe lies there with the
// crown on it. Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const IRON = ['#090a14', '#141828', '#3a4560', '#5d6c88', '#93a3b8'], BRASS = ['#44212c', '#995f3f', '#c18b4a', '#e4bb68', '#ffe49a'];
const SKIN = ['#4d2742', '#924362', '#be6c75', '#e2a18d', '#f8cba9'], ROBE = ['#1b0b20', '#2e142c', '#65263c', '#893a40', '#aa5a4a'], FUR = ['#5b3850', '#926d6b', '#c6a483', '#eed8aa', '#fff7d2'];
const RUN = { g: ['shot0', 'shot1', 'shot2', 'shot3'], b: ['shob0', 'shob1', 'shob2', 'shob3'] }, ALB = ['alb0', 'alb1', 'alb2', 'alb3'];
// a point the bake wrote for the key that is showing, in the room; and the clip set to the start of its key j
const spot = (e, F, name) => { const an = F.an(e), l = an && an.cl && an.cl[name], q = l && l[Math.min(F.frame(e), l.length - 1)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
const toKey = (e, F, j) => { const d = F.an(e).dur; e.at = 0; for (let i = 0; i < j; i++) e.at += d[i]; };
// the trap on his ankle: where it is in the room (once it has let go it swings toward the haft's end)
function ankle(e, F) {
  const p = F.p, on = [p.x + Math.sign(e.x - p.x) * 11, p.y]; if (e.drag > 0 || !e.loose) return on;
  const t = Math.min(1, (e.t - e.loose + 1) / 4); return [e.loosed[0] + (e.x + e.face * 62 - e.loosed[0]) * t, e.loosed[1] + (e.y - 25 - e.loosed[1]) * t];
}
// a chain in hard pixels between two points on the screen, hanging by `sag`: the links the bake draws (_forge.mjs chain)
function links(ctx, a, b, sag) {
  const n = Math.max(2, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 4)), at = (i) => { const t = i / n; return [Math.round(a[0] + (b[0] - a[0]) * t), Math.round(a[1] + (b[1] - a[1]) * t + Math.sin(t * Math.PI) * sag)]; };
  ctx.fillStyle = '#140d1f'; for (let i = 0; i <= n; i++) { const [x, y] = at(i); ctx.fillRect(x - 2, y - 2, 4, 4); }
  for (let i = 0; i <= n; i++) { const [x, y] = at(i); ctx.fillStyle = i & 1 ? '#3a4560' : '#5d6c88'; ctx.fillRect(x - 1, y - 1, 2, 2); if (i & 1) { ctx.fillStyle = '#93a3b8'; ctx.fillRect(x - 1, y - 1, 1, 1); } }
}
const free = (e) => e.action === 'idle' || e.action === 'march';

// one rat of the swarm: out of the robe in an arc, along the floor at him, one leap when it is close
function rat(e, F, X, i) {
  const d = e.face, x = e.x + d * (10 + i * 3), y = e.y - 34 + i * 6;
  X.shoot(e, F, x, y, d * (1.7 + i * 0.75), -3 + i * 0.35, { frames: i & 1 ? RUN.b : RUN.g, dur: 3, r: 6, g: 0.19, life: 170, ghost: true, parry: true, glow: 14, dmg: Math.max(1, Math.ceil(F.st(e).atk * 0.75)),
    think(s) {
      const f = s.vy >= 0 ? F.floorAt(s.x, s.y - 4, s.y + s.vy + 7) : null;
      if (f != null) {
        if (s.air !== 0) { s.air = 0; F.spawnFx('dust', s.x, f - 1); }
        s.y = f - 5; s.vy = 0; s.g = 0; s.vx = d * 2.35;
        const near = (F.p.x - s.x) * d;
        if (!s.leapt && near > 0 && near < 44) { s.leapt = true; s.vy = -2.7; s.g = 0.19; s.vx = d * 2.7; s.air = 1; F.sfx('squeal'); }
      } else { s.g = 0.19; if (s.air === 0) s.air = 1; }
      if (F.solid(s.x + Math.sign(s.vx) * 9, s.y - 2)) s.dead = true;
      s.flip = s.vx < 0;
    },
    onEnd(s) { if (s.t < 170) F.debris(s.x, s.y, 5, ['#35345a', '#786279', '#981020', '#be6c75']); } });
}
// a rat that only wants to be gone. `stuck` for ever: the core neither moves it nor lets it touch anyone
function leave(e, F, X, [wait, dx, dy, dir, v, kind]) {
  const d = dir * e.face, fr = kind === 'a' ? ALB : RUN[kind];
  X.shoot(e, F, e.x + dx * e.face, e.y + dy, 0, 0, { r: 1, life: 300, ghost: true, parry: false, dmg: 0, stuck: 1e6,
    think(s) {
      s.stuck = 1e6; if (s.t < wait) return;
      s.vy = Math.min(5, s.vy + 0.3); const f = F.floorAt(s.x, s.y - 8, s.y + s.vy + 1);
      if (f != null) { s.y = f; s.vy = 0; } else s.y += s.vy;
      s.x += d * v; if (F.solid(s.x + d * 6, s.y - 5)) s.dead = true;   // into the wall by some crack of its own
    },
    draw(ctx, s, x, y, F2) { if (s.t >= wait) F2.drawFrame(ctx, e, fr[(s.t >> (kind === 'a' ? 2 : 1)) & 3], x, y - (kind === 'a' ? 0 : 5), d < 0, null); } });
}

export default {
  n: 24,
  drill: ['snare'],
  range: { snare: 126, swarm: 214 },
  impacts: { snare: 8 },
  stats: { bits: ['#35345a', '#65263c', '#be6c75', '#eed8aa'] },
  cloth: [
    // the trap's chain, a torn strip of the robe, a tail out of the hole in its back and another out of the cuff
    { at: 'ch', when: (e) => e.action !== 'snare' && e.action !== 'haul', w: [2, 2, 1, 2, 2, 1, 2], seg: 3, ramp: IRON, bob: { r: 2, ramp: BRASS }, layer: 'back', g: 0.32, drag: 0.9, hold: 8 },
    { at: 'rb', w: [5, 5, 5, 4, 4, 3, 2], seg: 3, ramp: ROBE, alt: FUR, hem: 2, layer: 'back', g: 0.42, drag: 0.72, windK: 0.15, behind: -17, hold: 14 },
    { at: 'bt', w: [3, 3, 2, 2, 2, 2, 1, 1], seg: 3, ramp: SKIN, layer: 'back', g: 0.24, drag: 0.8, windK: 0.4, behind: -18, hold: 8 },
    { at: 'ct', w: [2, 2, 2, 2, 1, 1], seg: 3, ramp: SKIN, layer: 'front', g: 0.18, hold: 8 },
  ],
  init(e) { e.slipAt = e.t + 60; e.swTurn = -1; },
  // the trap and the swarm from afar, the wave and the rope of rats up close
  pick(e, F, k, aim, adx) {
    if (adx < 70) return aim === 'carpet' || aim === 'swarm' ? 'carpet' : 'vermin';
    if (adx < 130) return aim === 'vermin' ? 'snare' : aim;
    return e.swTurn === e.turn ? 'snare' : 'swarm';   // (it has just let them go: he comes on instead)
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim !== 'swarm') return false;
    rat(e, F, X, 0); e.rats = 2; e.ratAt = e.t + 5; e.swTurn = e.turn; return true;
  },
  hit(e, dmg, a, F, X) {
    if (e.action === 'scatter') {
      const j = F.frame(e); if (j < 2) return false;                          // it is already out from under the blow
      if (dmg > 0 && j < 9) e.hp -= Math.ceil(dmg * 0.5);                     // caught running: every blow finds a rat
      return;
    }
    if (!dmg || !a || a.quiet || a.echo || a.pierce || !free(e) || e.t < (e.slipAt || 0)) return;
    e.slipAt = e.t + 540; F.face(e); X.act(e, F, 'scatter'); F.sfx('squeal'); F.debris(e.x, e.y - 30, 8, F.st(e).bits); return false;
  },
  landed(e, F, k, X) {
    if (e.action !== 'snare' || F.p.dead) return;
    X.act(e, F, 'haul'); e.drag = 46; e.stuck = 0; e.loose = 0; e.wasX = null; F.sfx('clank');
  },
  tick(e, F, k, X) {
    // the spent rope of rats comes down on the floor a key after the last of the blow, and is felt and heard as it lands
    if (e.action !== 'vermin' || F.frame(e) < 9) e.fell = 0; else if (!e.fell) { e.fell = 1; F.shake(4); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 56, e.y - 1); }
    // so many red eyes: in a dark room he is a glimmer, and every tell of his is seen (the trap on its chain too)
    const act = !free(e), T = act ? 54 : 24; e.gleam = (e.gleam ?? T) + (T - (e.gleam ?? T)) * 0.16;
    e.glows = [[e.x + e.face * 4, e.y - 42, e.gleam]];
    if (e.action === 'snare' && F.frame(e) > 1) { const q = spot(e, F, 'tr'); if (q) e.glows.push([q[0], q[1], F.frame(e) < 6 ? 26 : 22]); }
    if (e.action === 'haul' && F.frame(e) < 7) { const q = ankle(e, F); e.glows.push([q[0], q[1] - 6, 22]); }
    if (e.action === 'haul') {
      const p = F.p, d = e.x - p.x;
      if (e.drag > 0) {   // the trap is shut on his ankle: he is held in his flinch, on his feet, till the chain is in
        e.drag--; e.stuck = e.wasX != null && Math.abs(p.x - e.wasX) < 0.5 ? e.stuck + 1 : 0; e.wasX = p.x;
        if (p.dead || Math.abs(d) <= 60 || e.stuck > 6 || !e.drag) {   // home, or fast against something: it lets go of him
          e.drag = 0; e.loose = e.t; e.loosed = [p.x + Math.sign(d) * 11, p.y]; if (!p.dead) { p.vx = 0; p.hurtT = Math.min(p.hurtT, 9); } toKey(e, F, 6); F.sfx('creak');
        } else {
          if (p.state !== 'flinch') { p.state = 'flinch'; p.anim = 'flinch'; p.at = 0; if (p.vy < 0) p.vy = 0; const f = F.floorAt(p.x, p.y - 4, p.y + 8); if (f != null) { p.y = f; p.vy = 0; p.onGround = true; } }
          p.hurtT = 4; p.vx = Math.sign(d) * 4.3;
          if (F.frame(e) > 5) toKey(e, F, 2);
          if (e.drag % 12 === 0) F.sfx('chainrun'); if (e.drag % 6 === 0 && p.onGround) F.spawnFx('dust', p.x, p.y - 1);
        }
      }
    }
    if (e.rats > 0 && e.action === 'swarm' && e.t >= e.ratAt) { rat(e, F, X, 3 - e.rats); e.rats--; e.ratAt = e.t + 5; }
    const at = e.action + F.frame(e);
    if (at !== e.heard) {
      e.heard = at;
      if (at === 'vermin3' || at === 'swarm3') F.sfx('squeal'); else if (at === 'snare2') F.sfx('creak'); else if (at === 'snare7') F.sfx('chainrun'); else if (at === 'snare8') F.sfx('clang');
      else if (at === 'carpet5' || at === 'scatter10') F.sfx('rise'); else if (at === 'carpet6' || at === 'carpet7') F.spawnFx('dust', e.x + e.face * 46, e.y - 1);
      else if (at === 'scatter1' || at === 'scatter9') F.spawnFx('dust', e.x, e.y - 1);
    }
  },
  // the trap and its chain while he is in it: at his ankle, wherever that is
  over(ctx, e, x, y, F) {
    if (e.action !== 'haul' || e.dying || F.frame(e) > 6) return; const h = spot(e, F, 'ht'), q = ankle(e, F); if (!h) return;
    const sx = (v) => Math.round(x + v - e.x), sy = (v) => Math.round(y + v - e.y), s = Math.sign(e.x - q[0]) || 1;
    links(ctx, [sx(h[0]), sy(h[1])], [sx(q[0]) + s * 8, sy(q[1]) - 3], e.drag > 0 ? 1 : 5); F.drawFrame(ctx, e, 'gin', sx(q[0]), sy(q[1]), e.face < 0, null);
  },
  // the rats leave him: [ticks after the blow, from where (x, y), which way, how fast, which]
  die(e, F, k, X) {
    e.drag = 0; e.rats = 0; F.sfx('squeal');
    for (const r of [[7, -16, -22, -1, 2.7, 'g'], [8, 20, -18, 1, 2.9, 'b'], [12, -24, -8, -1, 3.2, 'b'], [16, 24, -3, 1, 2.3, 'a'], [17, 26, -5, 1, 3.4, 'g'], [20, -26, -4, -1, 2.8, 'g'], [22, 28, -4, 1, 2.8, 'b'], [26, -28, -3, -1, 3.3, 'b'], [35, -30, -2, -1, 2.5, 'g']]) leave(e, F, X, r);
  },
};
