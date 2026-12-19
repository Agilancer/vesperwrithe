// The boss of conservatory: Mother Nettle. Art: tools/art/bosses/conservatory.mjs -> atlas boss_conservatory.
// A boss module: see the contract at the top of src/bosses/index.js.
//
// She is rooted in the glasshouse's central bed and never moves; the fight is about reading her arms.
//   Low lash   the near arm swings back and DOWN with the vine coiled in the fist: the vine cracks out along the floor.
//              Jump it (or stand on a ledge).
//   High lash  (from half life) the arm goes UP over her hood: the vine cracks out level at a standing man's head. Crouch.
//   Root spikes  both arms rise and are driven into the bed: the earth heaves in a line running out to him and under his
//              feet, then thorned roots burst up where it heaved. Step off the heaving ground.
//   Seed volley  she rears and the bloom at her breast swells and opens: barbed seeds arc out and land round him. Cut them
//              out of the air; those that land split and walk at him as sprouts (one blow kills one).
// At half life she roars and the bramble bed overgrows the glasshouse floor from both walls: the thorns hurt whoever
// stands in them, so the fight moves onto the ledges, the grapple rings and the clear ground either side of her.
const FLOOR_TELL = 40;   // ticks the earth heaves before a spike breaks it

export default {
  area: 'conservatory', id: 'conservatory', name: 'Mother Nettle',
  hp: 200, atk: 13, def: 2, xp: 420, gold: [70, 130], w: 26, h: 112, touch: 0.4, armour: true,
  weak: ['fire', 'slash'], resist: ['earth', 'thrust'],

  // ---- the glasshouse: potting galleries climbing both walls of the dome in a stagger, a jump apart; a gallery each side
  // reaching in towards her bed, with a grapple ring above its end to swing over her and over the thorns; the bed itself
  // in the middle
  arena(r, A) {
    const F0 = A.floor, W = A.W, L = (x0, w, y) => { A.plat(x0, x0 + w, y); A.plat(W - 1 - x0 - w, W - 1 - x0, y); };
    const a = Math.round(W * 0.06), b = Math.round(W * 0.18);
    for (let i = 1; i <= 8 && F0 - 4 * i >= 8; i++) L(i % 2 ? a : b, 6, F0 - 4 * i);   // the climb up the glass
    const c = Math.round(W * 0.31); L(c, 5, F0 - 10);                                  // the galleries reaching in
    const g = Math.round(W * 0.4), up = F0 - 17; A.ring(g, up); A.ring(W - 1 - g, up);   // the rings, over the bed's edge
  },

  init(e, F) {
    e.state = 'wait'; e.cd = 70; e.face = -1; e.phase = 1; e.spikes = []; e.bramble = 0; e.hurtT = 0; e.last = []; e.vine = null;
    const r = F.G.room; e.x = Math.round(r.w * F.TILE / 2); e.floor = e.y;
    e.box = [e.x - 26, e.y - 132, 52, 112];
  },

  think(e, F) {
    const p = F.p, dx = F.dx(e), ad = Math.abs(dx), P2 = e.phase === 2, k = P2 ? 0.72 : 1;
    e.box[0] = e.x - 26; e.box[1] = e.y - 132;
    tickSpikes(e, F); tickBramble(e, F);
    if (e.hurtT > 0 && --e.hurtT === 0 && e.state === 'wait') F.anim(e, 'idle');
    e.t2 = (e.t2 || 0) + 1;
    // half life: the roar, and the bramble bed begins to grow
    if (e.phase === 1 && e.hp <= e.hpMax / 2 && (e.state === 'wait' || e.state === 'recover')) { e.phase = 2; go(e, F, 'roar'); F.sfx('groan'); F.shake(8); e.vine = null; return; }
    switch (e.state) {
      case 'wait': {
        if (e.hurtT <= 0) { F.face(e); F.anim(e, 'idle'); }
        if (--e.cd > 0) break;
        const opts = ad < 300 ? (P2 ? ['lashLo', 'lashHi', 'lashLo', 'plunge', 'bloom', 'lashHi'] : ['lashLo', 'lashLo', 'plunge', 'bloom']) : ['plunge', 'bloom', P2 ? 'lashHi' : 'bloom'];
        let pick = opts[F.irnd(0, opts.length - 1)];
        if (e.last.length >= 2 && e.last[0] === pick && e.last[1] === pick) pick = pick === 'plunge' ? 'bloom' : 'plunge';
        if (e.force) { pick = e.force; e.force = null; }   // a test can ask for one
        e.last.unshift(pick); e.last.length = 2; F.face(e);
        if (pick === 'lashLo' || pick === 'lashHi') { e.lo = pick === 'lashLo'; go(e, F, 'lashWind', e.lo ? 'lashLoWind' : 'lashHiWind'); F.cue('lash', .5); e.hold = Math.round(16 * k); }
        else if (pick === 'plunge') { go(e, F, 'plungeWind', 'plungeWind'); e.hold = Math.round(14 * k); }
        else { go(e, F, 'bloomWind', 'bloomWind'); e.hold = Math.round(12 * k); }
        break;
      }
      // the tell: the wind-up plays, then is held; the arm says which lash is coming
      case 'lashWind': if (F.done(e) && --e.hold <= 0) { go(e, F, 'lash', e.lo ? 'lashLo' : 'lashHi'); F.sfx('swingHeavy'); e.vine = { t: 0, lo: e.lo, hit: false }; } break;
      case 'lash': {
        const v = e.vine; if (v) { v.t++; const reach = vineReach(v.t); if (reach > 0) {
          const hd = anchor(e, F, 'hn'), x0 = e.x + hd[0] * e.face, y = e.floor, box = v.lo ? [y - 20, 20] : [y - 58, 20];   // it runs a hand off the floor (jump) or at a man's head (crouch)
          const bx = e.face > 0 ? x0 : x0 - reach; if (!v.hit && !p.dead && F.overlap(hb(p), [bx, box[0], reach, box[1]])) { F.hurt(F.st(e).atk, e.x); v.hit = true; }
          if (v.t === 9) { F.sfx('hit'); F.shake(3); } } }
        if (F.done(e)) { e.vine = null; recover(e, F, 26); }
        break;
      }
      case 'plungeWind': if (F.done(e) && --e.hold <= 0) { go(e, F, 'plunge', 'plunge'); } break;
      case 'plunge': {
        if (e.at === 4) { F.shake(6); F.sfx('thud'); spikeLine(e, F, P2); }
        if (F.done(e)) { F.anim(e, 'plungeHold'); e.state = 'plungeHold'; e.hold = FLOOR_TELL + 46; }
        break;
      }
      case 'plungeHold': if (--e.hold <= 0) { go(e, F, 'unplunge', 'unplunge'); } break;
      case 'unplunge': if (F.done(e)) recover(e, F, 30); break;
      case 'bloomWind': if (F.done(e) && --e.hold <= 0) { go(e, F, 'bloomSpit', 'bloomSpit'); F.sfx('cast'); seeds(e, F, P2 ? 5 : 3); } break;
      case 'bloomSpit': if (F.done(e)) recover(e, F, 34); break;
      case 'roar': {
        if (e.at % 12 === 0) F.shake(5);
        if (e.at === 14) { e.bramble = 1; F.sfx('rise'); }
        if (F.done(e)) recover(e, F, 30);
        break;
      }
      case 'recover': if (--e.hold <= 0) { e.state = 'wait'; e.cd = P2 ? F.irnd(26, 48) : F.irnd(44, 72); } break;
    }
  },

  hit(e, dmg, a, F) { if (e.state === 'wait' && e.hurtT <= 0) { e.hurtT = 9; F.anim(e, 'hurt', true); } },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy;   // the camera
    drawBramble(ctx, e, F, cx, cy);
    for (const s of e.spikes) F.drawFrame(ctx, e, 'spike_' + spikeFrame(s), s.x - cx, s.y - cy, s.flip, null);
    F.drawAnim(ctx, e, sx, sy);
    const v = e.vine; if (v && vineReach(v.t) > 0) { const hd = anchor(e, F, 'hn'); F.drawFrame(ctx, e, 'vine_' + (v.lo ? 'lo' : 'hi') + '_' + vineFrame(v.t), sx + hd[0] * e.face, sy + hd[1], e.face < 0, null); }
    if (e.dying && e.leaves) for (const l of e.leaves) F.drawFrame(ctx, e, 'leaf_' + ((l.t >> 3) & 3), l.x - cx, l.y - cy, l.vx < 0, null);
  },

  die(e, F) {
    e.state = 'death'; F.anim(e, 'death', true); e.vine = null; e.spikes.length = 0; e.dt = 0; e.leaves = [];
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    return true;
  },
  // her death: a shudder and a shriek, the leaves come off her as she sags over the root, the brambles wither with her
  dieThink(e, F) {
    e.dt++; e.at;
    if (e.dt < 14 && e.dt % 3 === 0) F.shake(7);
    if (e.dt % 5 === 0 && e.dt < 90) { const b = e.box; e.leaves.push({ x: e.x + F.rnd(-40, 40), y: e.y - F.rnd(40, 140), vx: F.rnd(-0.6, 0.6), vy: F.rnd(0.2, 0.6), t: F.irnd(0, 30) }); if (e.dt % 15 === 0) F.spawnFx('burst', e.x + F.rnd(-24, 24), b[1] + F.rnd(10, 90)); }
    if (e.dt === 30 || e.dt === 60) { F.sfx('squelch'); F.debris(e.x, e.y - 80, 14, ['#1a4a32', '#2c6a36', '#4e8c3c', '#c8466e']); }
    if (e.dt === 50) { F.shake(10); F.sfx('thud'); }
    for (const l of e.leaves) { l.t++; l.x += l.vx + Math.sin(l.t * 0.08) * 0.4; l.y += l.vy; }
    e.leaves = e.leaves.filter((l) => l.y < e.y);
    if (e.bramble > 0) e.bramble = Math.max(0, e.bramble - 0.012);
    if (F.done(e) && e.dt > 120) F.gone(e);
  },
};

// ---------------------------------------------------------------- helpers
function go(e, F, state, anim) { e.state = state; if (anim) F.anim(e, anim, true); }
function recover(e, F, n) { e.state = 'recover'; e.hold = n; F.anim(e, 'idle'); }
const hb = (p) => [p.x - 6, p.y - (p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54), 12, p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54];
// a point carried in the art's meta for this frame (hand, bloom), relative to her feet, facing right
function anchor(e, F, k) { const an = F.an(e), i = F.frame(e); return (an && an[k] && an[k][i]) || [60, -40]; }
// the lash cracks out: px of vine past her hand at tick t of the strike, and the drawn frame
const VR = [0, 0, 60, 60, 60, 130, 130, 130, 200, 236, 236, 236, 236, 236, 236, 236, 150, 150, 150, 60, 60];
const vineReach = (t) => (t < VR.length ? VR[t] : 0);
const vineFrame = (t) => (t < 5 ? 0 : t < 8 ? 1 : t < 9 ? 2 : t < 13 ? 3 : t < 16 ? 4 : t < 19 ? 5 : 0);

// ---- the root spikes: the earth heaves where each will come, then it breaks
function spikeLine(e, F, both) {
  const p = F.p, G = F.G, dirs = both ? [-1, 1] : [Math.sign(p.x - e.x) || e.face];
  for (const d of dirs) for (let k = 0; k < 9; k++) { const x = e.x + d * (78 + k * 46); if (x < 40 || x > G.rw - 40) break; addSpike(e, F, x, k * 7); }
  addSpike(e, F, F.clamp(p.x, 40, G.rw - 40), 10);   // and one under his feet
}
function addSpike(e, F, x, delay) {
  if (e.spikes.some((s) => Math.abs(s.x - x) < 22)) return;
  const y = F.floorAt(x, e.floor - 8, e.floor + 8, false); if (y === null) return;
  e.spikes.push({ x, y, t: -delay, flip: Math.random() < 0.5, hit: false });
}
const spikeFrame = (s) => (s.t < FLOOR_TELL - 12 ? 0 : s.t < FLOOR_TELL ? 1 : s.t < FLOOR_TELL + 3 ? 2 : s.t < FLOOR_TELL + 6 ? 3 : s.t < FLOOR_TELL + 32 ? 4 : 5);
function tickSpikes(e, F) {
  const p = F.p;
  for (const s of e.spikes) {
    s.t++; if (s.t === FLOOR_TELL) { F.sfx('rise'); F.debris(s.x, s.y - 2, 6, ['#241720', '#35212a', '#4a2f31', '#63433a']); }
    if (s.t >= FLOOR_TELL + 2 && s.t < FLOOR_TELL + 32 && !s.hit && !p.dead && F.overlap(hb(p), [s.x - 8, s.y - 44, 16, 44])) { F.hurt(F.st(e).atk, s.x); s.hit = true; }
  }
  e.spikes = e.spikes.filter((s) => s.t < FLOOR_TELL + 40);
}

// ---- the seed volley: barbed seeds thrown in arcs to fall round him; those that land become sprouts
function seeds(e, F, n) {
  const p = F.p, bl = anchor(e, F, 'bl'), x0 = e.x + bl[0] * e.face, y0 = e.y + bl[1], g = 0.16;
  for (let i = 0; i < n; i++) {
    const tx = F.clamp(p.x + (i - (n - 1) / 2) * 44 + F.rnd(-6, 6), 40, F.G.rw - 40), T = 46 + i * 5 + F.rnd(0, 6), ty = p.y - 6;
    const vx = (tx - x0) / T, vy = (ty - y0 - 0.5 * g * T * T) / T;
    F.shoot(e, { x: x0, y: y0, vx, vy, g, r: 4, dmg: Math.round(F.st(e).atk * 0.7), parry: true, stick: 34, life: 400, draw: drawSeed, think: (s) => { if (s.stuck) s.landed = true; }, onEnd: (s, F2) => { if (s.landed) sprout(e, F2, s.x, s.y); } });
  }
}
function drawSeed(ctx, s, sx, sy, F) { const a = Math.round(Math.atan2(s.vy, s.vx) / (Math.PI / 4)); F.drawFrame(ctx, s, 'seed_' + ((a % 8) + 8) % 8, sx, sy, false, null); }
function sprout(e, F, x, y) {
  if (e.dying || e.dead) return;
  const f = F.floorAt(x, y - 12, y + 16); if (f === null) return;
  if ((F.G.foeShots || []).filter((s) => s.sprout).length >= 4) return;
  F.spawnFx('burst', x, f - 6);
  F.shoot(e, { x, y: f - 8, vx: 0, vy: 0, r: 7, dmg: Math.round(F.st(e).atk * 0.6), parry: true, ghost: true, sprout: true, life: 720, dir: Math.sign(F.p.x - x) || 1,
    think: (s, F2) => {
      const p = F2.p; if (s.t % 40 === 0) s.dir = Math.sign(p.x - s.x) || s.dir;
      const nx = s.x + s.dir * 0.7, fl = F2.floorAt(nx, s.y - 4, s.y + 14); if (fl === null || F2.solid(nx + s.dir * 6, s.y - 4)) s.dir = -s.dir; else { s.x = nx; s.y = fl - 8; }
    },
    draw: (ctx, s, sx, sy, F2) => F2.drawFrame(ctx, s, 'sprout_' + ((s.t >> 3) & 3), sx, sy + 8, s.dir < 0, null),
    onEnd: (s, F2) => { F2.spawnFx('burst', s.x, s.y); F2.debris(s.x, s.y, 5, ['#2c6a36', '#4e8c3c', '#c8466e']); } });
}

// ---- the bramble bed (half life on): grows in from both walls; standing in it hurts
const BRAMBLE = [[0.07, 0.35], [0.65, 0.93]];   // fractions of the room's width
function tickBramble(e, F) {
  if (!e.bramble) return; e.bramble = Math.min(1, e.bramble + 1 / 150);
  const p = F.p, W = F.G.rw; if (p.dead || !p.onGround || p.y < e.floor - 2) return;
  for (const [a, b] of BRAMBLE) {
    const x0 = a * W, x1 = b * W, wall = a < 0.5 ? x0 : x1, reach = (x1 - x0) * e.bramble, lo = a < 0.5 ? x0 : x1 - reach, hi = a < 0.5 ? x0 + reach : x1;
    if (p.x > lo && p.x < hi) { F.hurt(Math.ceil(F.st(e).atk * 0.6), wall); return; }
  }
}
function drawBramble(ctx, e, F, cx, cy) {
  if (!e.bramble) return; const W = F.G.rw;
  for (const [a, b] of BRAMBLE) {
    const x0 = a * W, x1 = b * W, left = a < 0.5, reach = (x1 - x0) * e.bramble, n = Math.floor(reach / 32);
    for (let i = 0; i < n; i++) { const x = left ? x0 + i * 32 : x1 - (i + 1) * 32; if (x - cx < -40 || x - cx > F.G.ww + 8) continue; F.drawFrame(ctx, e, 'bramble_' + (i === 0 ? (left ? 3 : 2) : (i & 1)), x - cx, e.floor - cy, false, null); }
    if (reach < x1 - x0 - 1) { const x = left ? x0 + n * 32 : x1 - (n + 1) * 32; F.drawFrame(ctx, e, 'bramble_4', x - cx, e.floor - cy, !left, null); }
  }
}
