// The False Door (Black Procession 16, the Castle Keep): what it does beside the roster's tongue, jaws and crawl.
//   shut    the disguise. Until he comes within a hundred and ten pixels, or strikes it, it is a door: plain boards, a dark
//           window, two stone jambs, a lantern. Then it wakes (thirty ticks: the lantern flares, the eyes light, the boards
//           break across and it yawns) and can hurt nobody until it has. Left alone for long enough it
//           shuts again (`close`), rooted or on its feet
//   rise    its second form, played and not cut: up off its sill on to its feet, after its first blow or the first that hurts it
//   trap    an arm down its own throat, to the elbow; and the floor under his feet begins to glow. The light goes where he
//           goes while the arm is feeling about, then it stops, a trapdoor opens there, and the hand comes up through it.
//           Keep walking, and be off the lid when it lifts; the door is wide open the while. (The light is glow0..11: a
//           crack in the floor under him and the shafts that stand up out of it behind him; the hand is only as wide as the lid)
//   ajar    (its guard) the leaf swings out of the way and the blow goes through a doorway with nothing in it. Then it has
//           to be slammed, on its own fingers: that is the opening. Not twice running, and a piercing blow is not fooled
// Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const RUG = ['#2a0613', '#7a1124', '#a81d2b', '#d2433a', '#ee7a55'], GILT = ['#3b2010', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'], IRON = ['#1c2034', '#525e7c', '#7e8ca8', '#b4c2d4', '#eaf2fa'];
const BITS = ['#8a5a30', '#653c22', '#6f758c', '#9198aa', '#8a5a55'], CHIPS = ['#8a5a30', '#b3824a', '#653c22'], BRICK = ['#683f48', '#8a5a55', '#b07e66'];
const NEAR = 110, FOLLOW = 30, UP = 45, DOWN = 58, GONE = 76, AGAIN = 260, SHUTS = 240;        // the trapdoor's ticks: the light follows; the hand is up; it goes down; the lid is to
const free = (e) => e.action === 'idle' || e.action === 'march';
const at = (e, F, name) => { const an = F.an(e), q = an && an.cl && an.cl[name]; return (q && q[F.frame(e)]) || null; };
// Velscour's V on the torn end of a hanging, gold on blood red: [along, across, tone]
const V = [[5, 1, 3], [6, 1, 3], [7, 2, 3], [8, 2, 3], [9, 3, 3], [10, 3, 3], [11, 4, 3], [5, 7, 2], [6, 7, 2], [7, 6, 2], [8, 6, 2], [9, 5, 2], [10, 5, 2], [11, 5, 2], [12, 4, 3]];

// the light in the cracks: it spreads for fifteen ticks, hunts for him, and burns white from the tick it stops till the lid is up
const glow = (t) => 'glow' + (t < 15 ? t / 3 | 0 : t <= FOLLOW ? 5 + (t >> 2) % 3 : t < UP + 2 ? 8 + (t >> 1) % 3 : 11);
// what it is made of, flung off it as it goes over: no flesh (the burst every foe gives is taken back first)
const TURNS = (n) => ({ frames: [0, 1, 2, 3].map((i) => n + i), rest: n + 0 }), PARTS = ['lump', 'brick', 'splinter', 'brick', 'splinter', 'lump', 'splinter', 'brick', 'splinter', 'lump', 'splinter'];
function shatter(e, F) {
  const G = F.G; if (!G.gibs) return; G.gibs = G.gibs.filter((g) => !(g.atlas === 'carnage' && !g.t && Math.abs(g.x - e.x) < 80));
  const d = Math.sign(e.x - F.p.x) || 1;
  PARTS.forEach((n, i) => { const s = i % 3 ? d : -d, vx = s * F.rnd(0.5, 3); G.gibs.push({ def: TURNS(n), atlas: e.atlas, fluid: 'oil', x: e.x + F.rnd(-14, 14), y: e.y - 18 - i * 5, vx, vy: -F.rnd(1.6, 4.2), a: i, spin: s * F.rnd(0.12, 0.26), radius: 5, t: 0, rest: 0, bounces: 0, flip: false }); });
}

// what is heard and felt on a key (once, as it comes)
function beat(e, F, j) {
  const a = e.action, dust = (dx) => F.spawnFx('dust', e.x + e.face * dx, e.y - 1);
  if (a === 'wake') { if (j === 1) F.sfx('candle'); if (j === 3) F.sfx('creak'); if (j === 5) { F.sfx('slam'); F.shake(3); F.debris(e.x, e.y - 30, 7, CHIPS); dust(-16); dust(16); } if (j === 6) F.sfx('groan'); }
  else if (a === 'rise') { if (j === 1) F.sfx('grind'); if (j === 3) { F.debris(e.x - e.face * 24, e.y - 30, 4, BRICK); dust(-18); dust(18); } if (j === 7) { F.sfx('thud'); F.shake(3); dust(12); } }
  else if (a === 'settle') { if (j === 2) { F.sfx(e.changed ? 'thud' : 'creak'); dust(-14); dust(14); } if (j === 5) F.sfx('knock'); }
  else if (a === 'march') { if (j === 0 || j === 4) { F.sfx('knock'); dust(j ? -12 : 14); } }
  else if (a === 'tongue') { if (j === 2) F.sfx('squeal'); if (j === 6) F.sfx('knock'); if (j === 10) { F.sfx('thud'); dust(38); } }
  else if (a === 'jaws') { if (j === 1) F.sfx('creak'); if (j === 6) { F.trail(e, 6); } if (j === 7) { F.sfx('slam'); F.debris(e.x + e.face * 34, e.y - 34, 5, CHIPS); } }
  else if (a === 'crawl') { if (j === 1) F.sfx('grind'); if (j === 7) { F.shake(2); dust(26); } }
  else if (a === 'trap') { if (j === 1) F.sfx('squeal'); if (j === 6) F.shake(2); if (j === 10) F.sfx('knock'); }
  else if (a === 'ajar') { if (j === 0) F.sfx('creak'); if (j === 5) { F.sfx('slam'); F.shake(4); F.debris(e.x, e.y - 40, 6, CHIPS); dust(-14); dust(14); } if (j === 7) F.sfx('groan'); }
}

// the trapdoor: the light under his feet, the lid, the hand
function trapdoor(e, F, k) {
  const z = e.hole, p = F.p; if (!z) return; z.t++;
  if (z.t <= FOLLOW && !p.dead) { const y = F.floorAt(p.x, p.y - 6, p.y + 70); if (y != null) { z.x = p.x; z.y = y; } }
  if (z.t === FOLLOW + 1) F.sfx('creak');
  if (z.t === UP) { F.sfx('thud'); F.shake(3); F.spawnFx('dust', z.x - 8, z.y - 1); F.spawnFx('dust', z.x + 8, z.y - 1); F.debris(z.x, z.y - 6, 5, CHIPS); }
  if (z.t >= UP && z.t < UP + 6 && !z.hit) { const u = (z.x - e.x) * e.face; if (F.strike(e, [u - 9, z.y - e.y - 40, 18, 40])) z.hit = true; }
  if (z.t === GONE - 6) F.sfx('knock');
  if (z.t >= GONE) e.hole = null;
}
const lid = (t) => (t <= FOLLOW ? -1 : t < 35 ? 0 : t < 39 ? 1 : t < 43 ? 2 : t < 66 ? 3 : t < 69 ? 2 : t < 72 ? 1 : 0), grab = (t) => (t < UP - 2 || t >= 66 ? -1 : t < UP ? 0 : t < UP + 6 ? 1 : t < DOWN ? 2 : 3);

let peg = -34;   // where the hanging's own peg is on this key: the cloth goes no further in than that
// ... and no further out than a heavy cloth swings, however the wall it is pegged to is thrown about: it never lies level
function plumb(e) {
  const N = e.cloth && e.cloth[0] && e.cloth[0].n; if (!N) return;
  for (let i = 1; i < N.length; i++) {
    const q = N[i], out = (N[0].x - q.x) * e.face, far = i * 1.7, low = N[0].y + i * 3.4, vx = Math.max(-0.7, Math.min(0.7, q.x - q.px));
    q.x = N[0].x - e.face * Math.max(0, Math.min(far, out)); q.px = q.x - vx; if (q.y < low) { q.y = low; q.py = low; }
  }
}

export default {
  n: 16,
  drill: ['trap'],
  ranged: ['trap'],
  range: { trap: 150 },
  impacts: { jaws: 7 },
  stats: { bits: BITS, fluid: 'oil' },                    // stone, boards and lamp oil: nothing red is left in it but the carpet
  // the torn end of a hanging on the wall it brought away with it; the lantern's chain (the lantern is hung on it below);
  // and the fringe of the carpet
  cloth: [
    { at: 'hang', w: [9, 10, 10, 9, 9, 8, 6], seg: 4, ramp: RUG, alt: GILT, device: V, fork: true, g: 0.3, drag: 0.84, windK: 0.5, when: (e) => { peg = e.peg ?? -34; return true; }, get behind() { return peg; } },
    { at: 'lamp', when: (e) => e.hung, layer: 'front', w: [1, 1, 1, 1], seg: 2, ramp: IRON, g: 0.34, drag: 0.93 },
    { at: 'tip', when: (e) => e.lick, layer: 'front', w: [6, 6, 6, 5], seg: 2, ramp: RUG, alt: GILT, hem: 4, fringe: 2, g: 0.16, drag: 0.86 },
  ],
  init(e, F) { e.action = 'shut'; F.anim(e, 'shut', true); e.state = 'shut'; e.ajarAt = 0; e.alone = 0; e.hole = null; e.rouse = 0; e.beatAt = ''; e.mark = 0; },
  die(e, F) { e.hole = null; e.lick = false; shatter(e, F); },
  tick(e, F, k, X) {
    const p = F.p, adx = Math.abs(F.dx(e)), dy = Math.abs(F.dy(e));
    // a blow let through leaves no mark on it: no white flash and no spark, so the leaf is seen swinging out of the way
    if (e.hush) { e.turnT = 0; if (e.hush[0] === F.G.tick) F.G.fx.length = Math.min(F.G.fx.length, e.hush[1]); e.hush = null; }
    const hang = at(e, F, 'hang'); if (hang) e.peg = hang[0]; plumb(e);
    // the disguise
    if (e.action === 'shut') {
      if (e.rouse || (adx < NEAR && dy < 70 && !p.dead && F.seen(e, 0))) { e.rouse = 0; F.face(e); X.act(e, F, 'wake'); }
      else { const [x, y, w, h] = F.an(e).body[F.frame(e)]; e.box = [e.x + (e.face === 1 ? x : -x - w), e.y + y, w, h]; e.hung = true; e.lick = false; return true; }
    }
    if (e.action === 'settle' && F.done(e)) { e.changed = false; e.turn = 0; X.act(e, F, 'shut'); return true; }
    // up on its feet: after its first blow, or the first that hurts it
    if (!e.changed && F.done(e) && (e.action === 'hurt' || k.drill.includes(e.action))) { X.act(e, F, 'wake2'); e.action = 'rise'; }
    if (e.action === 'rise' && F.done(e)) { X.change(e, F, true); X.play(e, F, 'idle2'); e.action = 'idle'; e.cd = 8; }
    const j = F.frame(e), an = F.an(e), key = e.anim + j; if (key !== e.beatAt) { e.beatAt = key; beat(e, F, j); }
    const lit = at(e, F, 'lit'); e.hung = !!(lit && lit[1]); e.lick = !!at(e, F, 'tip');
    // left by itself for long enough it is a door again
    if (free(e) && (adx > 185 || dy > 110 || p.dead)) { if (++e.alone > SHUTS && e.anim.startsWith('idle')) { e.alone = 0; X.act(e, F, e.changed ? 'close2' : 'close'); e.action = 'settle'; return true; } } else e.alone = 0;
    // it does not jump away from a blow it can let through
    if (free(e) && p.atk && e.t >= e.ajarAt && adx < 92 && (p.x - e.x) * e.face > -4) e.evade = Math.max(e.evade || 0, 20);
    // the floor under his feet
    if (e.action === 'trap' && j < 3 && !e.hole) { const y = F.floorAt(p.x, p.y - 6, p.y + 70) ?? e.y; e.hole = { x: p.x, y, t: 0, hit: false }; }
    trapdoor(e, F, k);
    // the glint sits on what strikes, and stays till it does
    const hot = at(e, F, 'hot'); if (e.tg && an.dur[5] && k.drill.includes(e.action)) { if (!e.tg.kept) { e.tg.kept = 1; e.tg.n += an.dur[5]; } if (e.action === 'trap' && e.hole) e.tg.tip = [(e.hole.x - e.x) * e.face - 2, Math.min(-4, e.hole.y - e.y - 7), 4, 4]; else if (hot) e.tg.tip = [hot[0] - 2, Math.min(-4, hot[1] - 2), 4, 4]; }
  },
  // (rooted, and he out of the tongue's reach: the hand. In under the arch: the teeth)
  pick(e, F, k, aim, adx) { return aim === 'trap' && adx < 44 ? 'jaws' : !e.changed && adx > 84 ? 'trap' : aim; },
  cast(e, F, k, key, aim) { return aim === 'trap'; },
  hit(e, dmg, a, F, X) {
    if (e.action === 'shut') { e.rouse = 1; return; }
    if (a && (a.quiet || a.pierce)) return;
    if (e.action === 'ajar' && F.frame(e) < 5) { e.hush = [F.G.tick, F.G.fx.length]; return false; }
    const soft = a && (a.echo || a.soft), front = (F.p.x - e.x) * e.face > -4;
    if (dmg > 0 && dmg < e.hp && free(e) && !soft && front && e.t >= e.ajarAt) { e.ajarAt = e.t + AGAIN; X.act(e, F, e.changed ? 'ajar2' : 'ajar'); e.action = 'ajar'; e.hush = [F.G.tick, F.G.fx.length]; return false; }
  },
  under(ctx, e, x, y, F) {
    // the lantern is hung live, under a hole cut where the painter's hangs
    const q = at(e, F, 'bulb'), l = at(e, F, 'lit'); e.cut = false; if (!q || !l || !l[1] || e.dying || !e.cloth || !e.cloth[1] || !e.cloth[1].n) return;
    const X0 = Math.round(x), Y0 = Math.round(y); ctx.save(); ctx.beginPath(); ctx.rect(X0 - 400, Y0 - 600, 800, 700); ctx.rect(e.face > 0 ? X0 + q[0] - 7 : X0 - q[0] - 8, Y0 + q[1] - 5, 15, 22); ctx.clip('evenodd'); e.cut = true;
  },
  over(ctx, e, x, y, F) {
    if (e.cut) { ctx.restore(); e.cut = false; const n = e.cloth[1].n, q = n[n.length - 1], l = at(e, F, 'lit'); F.drawFrame(ctx, e, 'lamp' + Math.min(2, l[0]), x + q.x - e.x, y + q.y - e.y + 40, e.face < 0); }
    if (e.dying && F.frame(e) === 7 && !e.down) { e.down = true; F.sfx('slam'); F.shake(4); for (const d of [-60, -30, 0]) F.spawnFx('dust', e.x + e.face * d, e.y - 1); }
    const z = e.hole; if (!z) return; const u = x + z.x - e.x, v = y + z.y - e.y, a = lid(z.t), g = grab(z.t);
    F.drawFrame(ctx, e, glow(z.t), u, v + 2, false, null); if (a >= 0) F.drawFrame(ctx, e, 'lid' + a, u, v, false, null); if (g >= 0) F.drawFrame(ctx, e, 'grab' + g, u, v, false, null);
  },
};
