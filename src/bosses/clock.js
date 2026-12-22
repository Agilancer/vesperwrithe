// The boss of clock: The Pendulum Knight. Art: tools/art/bosses/clock.mjs -> atlas boss_clock.
// A boss module: see the contract at the top of src/bosses/index.js.
//
// A clockwork knight in blued steel, with a doll's cracked face, a dial for a breastplate and a pendulum for a weapon, a
// brass death's head for its bob and a blade like a new moon under it. Everything it does keeps time: its tells tick, and
// it moves in beats.
//   Low arc    it draws the pendulum back behind its heels and holds it, ticking: then swings it through the floor in
//              front of it. Jump the bob. And a pendulum comes back: it may hang there at the top of its arc a beat,
//              ticking, and return the way it went. Jump it again.
//   The drop   it lifts the pendulum over its helm and holds it there, ticking slower: then drops it on the floor before
//              it. Be out from under it.
//   Escapement it stands stock still a beat, then jerks a step forward with the bob thrust out before it; again, and
//              again. Count the beats and be gone on the last.
//   Gears      its free hand goes back with a gear in it: the gear is lobbed at him and rolls along whatever floor it lands
//              on until a wall breaks it. Jump it.
// The tower's two great pendulums hang still overhead. At half life the knight winds its spring - the dial's hands race
// - and the great pendulums let down and begin to swing, their bobs passing low through the floor of the hall: jump
// them as they come. It is quicker in everything after.
//   The hour   (after half life) the pendulum goes round before it like the hand of its own dial, a bell to every turn,
//              the knight coming on behind it: give ground, and take the long rest it needs when the third has struck.
//   A beat back a man inside the arc, it stands stock still a beat and jerks a step back off him, and the low arc comes
//              at once: follow it in under the bob, or jump it.
// THE DRIVING WEIGHT (its own): the clock's weight hangs on its chain from the lowest wheel. It runs down while the knight
// fights, a little with every tick of a move, until it hangs low before the wheels at a man's head, ticking; left there a
// few seconds it is wound back up into the dark. Strike it while it hangs low and the train jams, and the knight seizes
// wherever it stands, whatever it was doing: its dial spits sparks and every blow bites in full until the spring forces
// the train on (110 ticks, then the house's window).
import { lean, struck } from './openings.js';
const TELL = { sweep: 18, chop: 26, tick: 9, throw: 10 };

export default lean({
  area: 'clock', id: 'clock', name: 'The Pendulum Knight',
  hp: 385, atk: 8, def: 4, xp: 620, gold: [110, 180], w: 16, h: 126, touch: 0, armour: true,
  weak: ['storm', 'crush'], resist: ['thrust', 'slash'],

  // ---- the works of the tower: ledges climbing both walls in a stagger, four tiles apart, the middle left open for the
  // great pendulums; the top of the tower is left to their pivots and the wheels of the clock
  arena(r, A) {
    const F0 = A.floor, W = A.W;
    for (let i = 1; F0 - 4 * i >= 12; i++) {
      const y = F0 - 4 * i, x = i % 2 ? Math.round(W * 0.075) : Math.round(W * 0.16), w = 5;
      A.plat(x, x + w, y); A.plat(W - 1 - x - w, W - 1 - x, y);
    }
  },

  init(e, F) {
    const G = F.G, rw = G.rw; e.state = 'wait'; e.cd = 60; e.face = -1; e.phase = 1; e.last = []; e.hurtT = 0; e.floor = e.y;
    // the tower's great pendulums, stopped, their bobs hanging still over the hall (well over his head) until the knight
    // winds the clock; they swing together, so there is always room to stand between them
    const top = 2 * F.TILE, Lmax = e.y - 22 - top, L = Math.max(60, e.y - 300 - top);
    e.pends = [0.344, 0.656].map((f) => ({ x: Math.round(rw * f), y: top, L, Lmax, a: 0, amp: 0, ph: 0 }));
    // the wheels of the clock: three meshing in a column on the back wall between the middle pillars, each turning
    // against the next
    const mx = Math.round(rw / 2);
    e.wheels = [e.y - 444, e.y - 380, e.y - 316].map((y, i) => ({ x: mx, y: Math.round(y), dir: i % 2 ? 1 : -1, spin: 0, vx: 0, vy: 0 }));
    // the clock's driving weight on its chain from the lowest wheel: wound up into the dark
    e.wt = { x: mx, y0: Math.round(e.y - 316), L: WT_MIN, Lmax: 316 - 64, st: 'run', t: 0, sw: 0 };
    e.box = [e.x - 16, e.y - 126, 32, 126];
  },

  think(e, F) {
    const p = F.p, dx = F.dx(e), ad = Math.abs(dx), P2 = e.phase === 2, k = P2 ? 0.72 : 1;
    setBox(e); if (e.state !== 'jam') tickPends(e, F); tickWeight(e, F, P2);
    if (e.hurtT > 0) e.hurtT--;
    if (e.phase === 1 && e.hp <= e.hpMax / 2 && (e.state === 'wait' || e.state === 'recover')) { e.phase = 2; go(e, F, 'roar', 'roar'); F.sfx('groan'); return; }
    switch (e.state) {
      case 'wait': {
        F.face(e);
        if (ad > 110 && e.hurtT <= 0) { const moved = F.walk(e, P2 ? 1.4 : 1); F.anim(e, moved ? 'walk' : 'idle'); if (moved && e.t % 16 === 0) F.sfx('step'); }
        else if (e.hurtT <= 0) F.anim(e, 'idle');
        if (e.t % 30 === 0) F.sfx('tick');
        if (--e.cd > 0) break;
        const high = e.y - p.y > 48;
        if (!high && ad < 64 && Math.random() < 0.7) { go(e, F, 'backSet', 'tickSet'); e.hold = Math.round(TELL.tick * k); F.sfx('tick'); break; }   // a man inside the arc
        const opts = high ? ['throw', 'throw', 'tick'] : ad < 120 ? (P2 ? ['sweep', 'chop', 'round', 'sweep', 'tick'] : ['sweep', 'chop', 'sweep', 'tick']) : ad < 260 ? (P2 ? ['tick', 'throw', 'round', 'chop', 'sweep'] : ['tick', 'throw', 'chop', 'sweep']) : ['throw', 'tick', 'throw'];
        let c = opts[F.irnd(0, opts.length - 1)]; if (e.last[0] === c && e.last[1] === c) c = opts[(opts.indexOf(c) + 1) % opts.length];
        if (e.force) { c = e.force; e.force = null; }   // a test can ask for one
        e.last.unshift(c); e.last.length = 2;
        e.ebbed = false; e.bob = null; if (c === 'sweep') go(e, F, 'sweepWind', 'sweepWind'); else if (c === 'chop') go(e, F, 'chopWind', 'chopWind');
        else if (c === 'tick') { go(e, F, 'tickSet', 'tickSet'); e.beats = P2 ? 4 : 3; e.hold = Math.round(TELL.tick * k); F.sfx('tick'); }
        else if (c === 'round') { go(e, F, 'roundWind', 'roundWind'); F.sfx('tick'); }
        else go(e, F, 'throwWind', 'throwWind');
        break;
      }
      // the low arc: drawn back and held, ticking (the tell); then through the floor in front
      case 'sweepWind': if (F.done(e)) { go(e, F, 'sweepHold', 'sweepHold'); e.hold = Math.round(TELL.sweep * k); } break;
      case 'sweepHold': if (e.hold % 6 === 0) F.sfx('tick'); if (--e.hold <= 0) { go(e, F, 'sweep', 'sweep'); e.hitOnce = false; F.sfx('swingHeavy'); } break;
      case 'sweep': { const i = F.frame(e); if (i >= 1 && i <= 3) bobHit(e, F, 16, 1);
        if (i === 4 && e.at >= 19 && !e.ebbed) { e.ebbed = true; if (F.rnd(0, 1) < (P2 ? 0.6 : 0.35)) { go(e, F, 'ebb', 'ebb'); e.hitOnce = false; F.sfx('tick'); break; } }   // (chosen while the bob still hangs at the top, so it never drops and jumps back)
        if (F.done(e)) recover(e, F, P2 ? 20 : 32); break; }
      // the ebb: it hangs at the top of its arc a beat, ticking (the tell), and comes back the way it went
      case 'ebb': { const i = F.frame(e); if (i === 0 && e.at % 6 === 0) F.sfx('tick'); if (i >= 1 && i <= 3) { if (!e.back) { e.back = true; F.sfx('swingHeavy'); } bobHit(e, F, 16, 1); } if (F.done(e)) { e.back = false; recover(e, F, P2 ? 24 : 36); } break; }
      // the hour: round and round before it, a stroke of the bell to each turn, and it comes on behind it; then a long rest
      case 'roundWind': F.face(e); if (F.done(e)) { go(e, F, 'round', 'round'); e.turns = 0; e.hitOnce = false; } break;
      case 'round': {
        if (e.at % 24 === 1) { e.hitOnce = false; e.turns++; F.sfx('toll'); F.sfx('swingHeavy'); F.shake(3); }
        if (e.at < 72) { bobHit(e, F, 16, 0.9); F.walk(e, 1.3); } else recover(e, F, 46);
        break;
      }
      // a beat back: a man inside the arc, it stands stock still a beat and jerks a step back off him, the bob drawn
      // with it, and the low arc comes at once (follow it in under the bob, or jump it)
      case 'backSet': F.face(e); if (--e.hold <= 0) { go(e, F, 'back', 'walk'); e.hold = 10; F.sfx('dash'); } break;
      case 'back': { const nx = e.x - e.face * 4.2; if (!F.wallAt(nx - e.face * 16, e.y, 16, 40) && nx > 40 && nx < F.G.rw - 40) e.x = nx; if (e.hold % 3 === 0) F.spawnFx('dust', e.x + e.face * 10, e.y - 2);
        if (--e.hold <= 0) { go(e, F, 'sweepHold', 'sweepHold'); e.hold = Math.round(TELL.sweep * k * 0.5); } break; }
      // the jam: a blow on the driving weight while it hangs low catches the train, and the knight seizes where it stands,
      // its dial's hands stuck and spitting sparks: every blow of his bites in full until the spring forces the train on
      case 'jam': {
        F.anim(e, 'jam'); if (e.hold % 14 === 0) { F.spawnFx('spark', e.x + e.face * 4, e.y - 82); F.sfx('tick'); }
        if (e.hold % 4 === 0) e.x += (e.hold & 4 ? 1 : -1);
        if (--e.hold <= 0) { e.wt.st = 'wind'; F.sfx('rise'); recover(e, F, 12); }
        break;
      }
      // the drop: lifted and held, ticking slower (the tell); then dropped before it
      case 'chopWind': if (F.done(e)) { go(e, F, 'chopHold', 'chopHold'); e.hold = Math.round(TELL.chop * k); } break;
      case 'chopHold': if (e.hold % 9 === 0) F.sfx('tick'); if (--e.hold <= 0) { go(e, F, 'chop', 'chop'); e.hitOnce = false; e.struck = false; } break;
      case 'chop': {
        if (F.frame(e) === 1) { bobHit(e, F, 20, 1.2); if (!e.struck) { e.struck = true; const b = anchor(e, F, 'bob'); F.shake(8); F.sfx('thud'); F.spawnFx('dust', e.x + b[0] * e.face, e.y - 4); F.spawnFx('spark', e.x + b[0] * e.face, e.y - 12); } }
        if (F.done(e)) recover(e, F, P2 ? 22 : 36);
        break;
      }
      // the escapement: a beat stock still, then a jerk forward with the bob thrust out; so many beats
      case 'tickSet': F.face(e); if (--e.hold <= 0) { go(e, F, 'tickGo', 'tickGo'); e.hitOnce = false; F.sfx('dash'); } break;
      case 'tickGo': {
        if (e.at > 2 && e.at < 12) { const nx = e.x + e.face * (P2 ? 4 : 3.4); if (!F.wallAt(nx + e.face * 16, e.y, 16, 40) && nx > 40 && nx < F.G.rw - 40) e.x = nx; bobHit(e, F, 15, 1); }
        if (F.done(e)) { if (--e.beats > 0) { go(e, F, 'tickSet', 'tickSet'); e.hold = Math.round(TELL.tick * k); F.sfx('tick'); } else recover(e, F, P2 ? 30 : 38); }
        break;
      }
      // the gears: a gear in the free hand drawn back (the tell), then lobbed
      case 'throwWind': if (F.done(e)) { go(e, F, 'throw', 'throw'); e.thrown = false; } break;
      case 'throw': if (!e.thrown && e.at >= 3) { e.thrown = true; const n = P2 ? 2 : 1; for (let i = 0; i < n; i++) gearShot(e, F, i); F.sfx('swing'); } if (F.done(e)) recover(e, F, P2 ? 20 : 34); break;
      case 'roar': {
        if (e.at % 7 === 0) F.sfx('tick');
        if (e.at % 14 === 0) F.shake(4);
        if (e.at === 30) { F.sfx('rise'); for (const q of e.pends) q.wake = true; }
        if (F.done(e)) recover(e, F, 30);
        break;
      }
      case 'recover': if (--e.hold <= 0) { e.state = 'wait'; e.cd = P2 ? F.irnd(12, 24) : F.irnd(18, 32); } break;
    }
  },

  hit(e, dmg, a, F) { if (e.state === 'wait' && e.hurtT <= 0) { e.hurtT = 10; F.anim(e, 'hurt', true); } },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy;   // the camera
    for (const w of e.wheels) if (!w.broke) F.drawFrame(ctx, e, 'wheel_' + ((((w.fall ? w.spin : e.t >> 3) * w.dir) % 6) + 6) % 6, w.x - cx, w.y - cy, false, null);
    { const w = e.wt, b = wtAt(e); if (w.L > 8 && !e.dying) { rod(ctx, w.x - cx, w.y0 - cy, b[0] - cx, b[1] - cy); F.drawFrame(ctx, e, 'bob', b[0] - cx, b[1] - cy, false, null); } }
    for (const q of e.pends) {
      if (q.L < 24) continue;   // hauled up into the dark of the vault
      const b = bobAt(q), x0 = q.x - cx, y0 = q.y - cy, x1 = b[0] - cx, y1 = b[1] - cy;
      rod(ctx, x0, y0, x1, y1);
      F.drawFrame(ctx, e, 'pivot', x0, y0, false, null); F.drawFrame(ctx, e, 'bob', x1, y1, false, null);
    }
    F.drawAnim(ctx, e, sx, sy);
    if (e.bits) for (const g of e.bits) F.drawFrame(ctx, e, 'gear_' + (((Math.floor(g.t / 3) % 6) + 6) % 6), g.x - cx, g.y - cy, false, null);
  },

  die(e, F) {
    e.state = 'death'; F.anim(e, 'death', true); e.dt = 0; e.bits = [];
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    return true;
  },
  // its death: the spring breaks and the dial's hands spin; it drops the pendulum and sinks, gears bursting out of it;
  // the great pendulums swing down to stillness
  dieThink(e, F) {
    e.dt++; tickPends(e, F, true);
    if (e.dt < 16 && e.dt % 4 === 0) { F.shake(7); F.sfx('tick'); }
    if (e.dt === 18) { F.sfx('groan'); }
    if (e.dt === 26 || e.dt === 44) { F.shake(10); F.sfx('thud'); F.spawnFx('dust', e.x, e.y - 4); }
    if (e.dt > 30 && e.dt < 90 && e.dt % 6 === 0) { e.bits.push({ x: e.x + F.rnd(-10, 10), y: e.y - F.rnd(50, 80), vx: F.rnd(-2.6, 2.6), vy: F.rnd(-4, -1.5), t: 0 }); F.spawnFx('spark', e.x + F.rnd(-16, 16), e.y - F.rnd(40, 90)); }
    if (e.dt === 70) { F.spawnFx('burst_big', e.x, e.y - 70); F.debris(e.x, e.y - 60, 16, ['#141c36', '#2e467a', '#a07024', '#f4d470']); F.sfx('hit'); }
    for (const g of e.bits) { g.t++; g.vy += 0.2; g.x += g.vx; g.y += g.vy; if (g.y > e.floor - 10) { g.y = e.floor - 10; g.vy *= -0.4; g.vx *= 0.7; } }
    // the clock dies with it: its wheels come off the wall one by one, fall, bounce once and break on the floor; the
    // great pendulums swing down to stillness and are hauled up into the vault
    e.wheels.forEach((w, i) => {
      if (w.broke) return; if (!w.fall && e.dt === 20 + i * 12) { w.fall = true; w.vx = (i % 2 ? 1 : -1) * 0.6; F.sfx('tick'); F.spawnFx('spark', w.x, w.y); }
      if (!w.fall) return; w.vy += 0.3; w.x += w.vx; w.y += w.vy; if (e.t % 3 === 0) w.spin++;
      if (w.y > e.floor - 35) { w.y = e.floor - 35; F.shake(5); F.sfx('thud'); F.spawnFx('dust', w.x, e.floor - 4);
        if (w.bounced) { w.broke = true; F.spawnFx('burst', w.x, w.y); F.debris(w.x, w.y, 12, ['#3a2216', '#6a4418', '#a07024', '#f4d470']); } else { w.bounced = true; w.vy = -w.vy * 0.35; w.vx *= 2; } }
    });
    if (e.dt > 60) for (const q of e.pends) q.L = Math.max(0, q.L - 9);
    if (F.done(e) && e.dt > 120 && e.wheels.every((w) => w.broke)) F.gone(e);
  },
}, { atk: (e) => /^(sweep|ebb|round|chop|tick|throw|roar|back)/.test(e.state), reel: (e) => e.state === 'jam', hug: 0.1, hugN: 110, dmg: 0.13 });

// ---------------------------------------------------------------- helpers
function go(e, F, state, anim) { e.state = state; if (anim) F.anim(e, anim, true); }
function recover(e, F, n) { e.state = 'recover'; e.hold = n; F.anim(e, 'idle'); }
const hb = (p) => [p.x - 6, p.y - (p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54), 12, p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54];
function anchor(e, F, k) { const an = F.an(e), i = F.frame(e); return (an && an.pt && an.pt[k] && an.pt[k][i]) || [20, -40]; }
function setBox(e) { const h = e.state === 'chop' || e.state === 'sweep' ? 110 : 126; e.box[0] = e.x - 16; e.box[1] = e.y - h; e.box[3] = h; }
// the bob of its pendulum, where the frame has it: a round blow
function bobHit(e, F, r, m) {
  const b = anchor(e, F, 'bob'), i = F.frame(e), P = e.bob && e.bob.s === e.state ? e.bob : { a: b, b, i, s: e.state }; if (P.i !== i) { P.a = P.b; P.b = b; P.i = i; } e.bob = P;   // the whole way it came since the last frame, not only where it is
  if (e.hitOnce || F.p.dead) return; const me = hb(F.p);
  for (let k = 0; k <= 4; k++) { const x = e.x + (P.a[0] + (b[0] - P.a[0]) * k / 4) * e.face, y = e.y + P.a[1] + (b[1] - P.a[1]) * k / 4;
    if (F.overlap(me, [x - r, y - r, r * 2, r * 2])) { F.hurt(Math.round(F.st(e).atk * m), x); e.hitOnce = true; return; } }
}

// ---- the gears: lobbed at him, then rolling along the floor they land on until a wall breaks them
function gearShot(e, F, i) {
  // an arc whose top clears his floor by a little (and never the tower's ceiling): up, then down onto him
  const p = F.p, h = anchor(e, F, 'fh'), x0 = e.x + h[0] * e.face, y0 = e.y + h[1], g = 0.2, ty = p.y - 10;
  const top = Math.max(3 * F.TILE, Math.min(y0, ty) - 50 - i * 24), up = y0 - top, down = ty - top;
  const T = Math.sqrt((2 * up) / g) + Math.sqrt((2 * Math.max(0, down)) / g);
  const tx = F.clamp(p.x + i * 34 * e.face, 40, F.G.rw - 40), vx = (tx - x0) / T, vy = -Math.sqrt(2 * g * up);
  F.shoot(e, { x: x0, y: y0, vx, vy, g, r: 9, dmg: Math.round(F.st(e).atk * 0.6), ghost: true, parry: true, life: 480, d: Math.sign(vx) || e.face,
    think: (s, F2) => {
      if (s.rolling) {
        const fl = F2.floorAt(s.x, s.y + 4, s.y + 16); if (fl === null) { s.rolling = false; s.g = g; return; }
        s.y = fl - 10; if (F2.solid(s.x + s.d * 11, s.y)) { s.dead = true; return; }
      } else if (s.vy > 0) { const fl = F2.floorAt(s.x, s.y - 4, s.y + 10 + s.vy); if (fl !== null) { s.rolling = true; s.y = fl - 10; s.vy = 0; s.g = 0; s.d = Math.sign(F2.p.x - s.x) || s.d; s.vx = s.d * 2.4; F2.sfx('land'); } }
      if (!s.rolling && F2.solid(s.x, s.y)) s.dead = true;
    },
    draw: (ctx, s, sx, sy, F2) => F2.drawFrame(ctx, s, 'gear_' + (((Math.floor(s.x / 3) * (s.vx < 0 ? -1 : 1)) % 6) + 6) % 6, sx, sy, false, null),
    onEnd: (s, F2) => { F2.spawnFx('spark', s.x, s.y); F2.debris(s.x, s.y, 5, ['#6a4418', '#a07024', '#f4d470']); } });
}

// ---- the driving weight: it runs down while the knight fights (a little with every tick of a move) until it hangs low
// before the wheels, ticking, a man's head over the floor; left there it is wound back up into the dark. Struck while it
// hangs low (it answers from about a jump's height down), the train jams and so does the knight, whatever it is doing.
const WT_MIN = 40, WT_REACH = 92;
const wtAt = (e) => { const w = e.wt; return [w.x + Math.round(Math.sin(w.sw) * (w.st === 'low' ? 5 : 2)), w.y0 + w.L]; };
function tickWeight(e, F, P2) {
  const w = e.wt; w.sw += 0.05; e.cue = null;
  if (e.dying || e.state === 'death') return;
  const moving = /^(sweep|ebb|round|chop|tick|throw|back)/.test(e.state);
  if (w.st === 'run') { if (moving) { w.L = Math.min(w.Lmax, w.L + (P2 ? 1.8 : 1.4)); if (w.L >= w.Lmax) { w.st = 'low'; w.t = 0; F.sfx('tick'); } } }
  else if (w.st === 'low') { if (++w.t % 30 === 0) F.sfx('tick'); if (w.t > (P2 ? 150 : 190)) w.st = 'wind'; }
  else if (w.st === 'wind') { w.L = Math.max(WT_MIN, w.L - 3); if (w.L <= WT_MIN) w.st = 'run'; }
  if (w.st === 'jam' || w.st === 'wind' || w.L < w.Lmax - WT_REACH || e.state === 'roar' || e.state === 'jam') return;
  const b = wtAt(e); e.cue = b;
  if (struck(e, F, [b[0] - 16, b[1] - 16, 32, 32], 'wt')) {
    w.st = 'jam'; F.sfx('thud'); F.sfx('door'); F.shake(6); F.freeze(4); F.spawnFx('spark', b[0], b[1]); F.debris(b[0], b[1], 6, ['#6a4418', '#a07024', '#f4d470']);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    go(e, F, 'jam', 'jam'); e.back = false; e.hold = 110; e.hitOnce = true; e.cue = null;
  }
}

// ---- the tower's great pendulums: still overhead until half life; then they let down and swing low through the hall
const bobAt = (q) => [q.x + Math.sin(q.a) * q.L, q.y + Math.cos(q.a) * q.L];
function tickPends(e, F, dying) {
  const p = F.p;
  for (const q of e.pends) {
    if (dying) { q.amp *= 0.985; }
    else if (q.wake) { q.L = Math.min(q.Lmax, q.L + 4); if (q.L >= q.Lmax) q.amp = Math.min(0.18, q.amp + 0.0018); }
    q.ph += (Math.PI * 2) / 250; q.a = Math.sin(q.ph) * q.amp;
    if (!dying && q.amp > 0.05 && !p.dead) { const b = bobAt(q); if (F.overlap(hb(p), [b[0] - 15, b[1] - 15, 30, 30])) F.hurt(Math.round(F.st(e).atk * 0.8), b[0]); }
  }
}
// a pendulum's rod: a brass line two pixels wide, dark at both edges, lit on the right (the light is from the upper
// front); drawn as runs of rows at whatever angle it hangs, never as a rotated bitmap
function rod(ctx, x0, y0, x1, y1) {
  const n = Math.max(1, Math.round(y1 - y0)); let rx = Math.round(x0), ry = Math.round(y0), run = 0;
  const put = (x, y, h) => { ctx.fillStyle = '#1a0e10'; ctx.fillRect(x - 1, y, 4, h); ctx.fillStyle = '#a07024'; ctx.fillRect(x, y, 2, h); ctx.fillStyle = '#f4d470'; ctx.fillRect(x + 1, y, 1, h); };
  for (let i = 0; i <= n; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / n);
    if (x !== rx) { put(rx, ry, run); rx = x; ry = Math.round(y0) + i; run = 0; }
    run++;
  }
  put(rx, ry, run);
}
