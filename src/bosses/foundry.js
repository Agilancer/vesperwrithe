// The boss of foundry: The Forge Tyrant. Art: tools/art/bosses/foundry.mjs -> atlas boss_foundry.
// A boss module: see the contract at the top of src/bosses/index.js.
//
// A giant in blackened plate with a furnace for a heart and a forge hammer as long as a man. It is slow and it tramps
// after him; every blow is a big one, and each is shown by where the hammer goes first.
//   Slam       the hammer goes up over its head and stays there: then comes down on the floor before it, and a ripple of
//              fire runs out along the floor both ways from where it struck. Be out from under it, then jump the fire.
//   Sweep      the hammer is drawn back low behind it and held: then swung through at a man's knees. Jump it, or be
//              beyond its reach.
//   Furnace    it throws its arms wide and its head back, the grate in its breast flaring: then it belches embers in
//              arcs that fall round him and lie burning on the floor a while.
// The hall has two pits of molten iron in its floor (he cannot yet walk through fire): jump them.
// At half life it slams its hammer down and roars, and the vents in the floor wake. From then on it is quicker, and:
//   Quake      its slam wakes the vents: each nearest him glows and smokes, then fire roars up out of it. Off the grates.
const TELL = { slam: 22, sweep: 18, belch: 24, vent: 44 };
const PITS = [0.26, 0.74];            // fractions of the room's width: the molten pits (4 tiles wide)
const VENTS = [0.12, 0.38, 0.5, 0.62, 0.88];

export default {
  area: 'foundry', id: 'foundry', name: 'The Forge Tyrant',
  hp: 240, atk: 16, def: 5, xp: 560, gold: [100, 170], w: 30, h: 140, touch: 0.4, armour: true,
  weak: ['ice', 'crush'], resist: ['fire', 'slash'],
  flame: { anchor: 'gr', rate: 0.5, embers: 0.12, size: 3, cap: 24, at: [[0, -5, 6], [0, -9, 4, 2]] },   // the grate in its breast (src/flames.js)

  // ---- the casting floor: two pits of molten iron, a ledge over each and a higher one beside it; over the middle of
  // the hall the gantries climb in two more tiers, a jump apart
  arena(r, A) {
    const F0 = A.floor, W = A.W, L = (x0, w, y) => { A.plat(x0, x0 + w, y); A.plat(W - 1 - x0 - w, W - 1 - x0, y); };
    const x0 = Math.round(W * PITS[0]) - 2;
    for (const x of [x0, W - 4 - x0]) { A.air(x, F0, x + 3, F0); A.liquid('lava', x, F0, x + 3, F0); }
    L(x0 - 1, 5, F0 - 4);                       // a ledge over each pit
    L(x0 + 7, 5, F0 - 8);                       // and a higher one beside it, inwards
    L(x0 + 16, 5, F0 - 12);                     // the gantries
    if (F0 - 16 - 5 >= 1) { const m = Math.round(W / 2); A.plat(m - 6, m + 5, F0 - 16); }
  },

  init(e, F) {
    const rw = F.G.rw; e.state = 'wait'; e.cd = 60; e.face = -1; e.phase = 1; e.last = []; e.slag = []; e.hurtT = 0; e.floor = e.y;
    e.vents = VENTS.map((f) => ({ x: Math.round(rw * f), y: e.y, t: 0, on: false }));
    e.box = [e.x - 30, e.y - 140, 60, 140];
  },

  think(e, F) {
    const p = F.p, dx = F.dx(e), ad = Math.abs(dx), P2 = e.phase === 2, k = P2 ? 0.75 : 1;
    setBox(e); tickSlag(e, F); tickVents(e, F);
    if (e.hurtT > 0) e.hurtT--;
    if (e.phase === 1 && e.hp <= e.hpMax / 2 && (e.state === 'wait' || e.state === 'recover')) { e.phase = 2; go(e, F, 'roar', 'roar'); F.sfx('groan'); return; }
    switch (e.state) {
      case 'wait': {
        F.face(e);
        if (ad > 120 && e.hurtT <= 0) { const moved = F.walk(e, P2 ? 1.1 : 0.8); F.anim(e, moved ? 'walk' : 'idle'); if (moved && e.t % 18 === 0) { F.sfx('step'); F.shake(2); F.spawnFx('spark', e.x + e.face * 60, e.y - 4); } }
        else if (e.hurtT <= 0) F.anim(e, 'idle');
        if (--e.cd > 0) break;
        const opts = ad < 140 ? ['slam', 'sweep', 'sweep', 'belch'] : ad < 260 ? ['slam', 'belch', 'slam'] : ['belch', 'belch', 'slam'];
        let c = opts[F.irnd(0, opts.length - 1)]; if (e.last[0] === c && e.last[1] === c) c = c === 'belch' ? 'slam' : 'belch';
        if (e.force) { c = e.force; e.force = null; }   // a test can ask for one
        e.last.unshift(c); e.last.length = 2;
        if (c === 'slam') go(e, F, 'slamWind', 'slamWind'); else if (c === 'sweep') go(e, F, 'sweepWind', 'sweepWind'); else go(e, F, 'belchWind', 'belchWind');
        break;
      }
      // the slam: up and held (the tell), then down; fire runs out along the floor both ways
      case 'slamWind': if (F.done(e)) { go(e, F, 'slamHold', 'slamHold'); e.hold = Math.round(TELL.slam * k); F.sfx('swingHeavy'); } break;
      case 'slamHold': if (--e.hold <= 0) { go(e, F, 'slam', 'slam'); e.struck = false; } break;
      case 'slam': {
        if (!e.struck && F.frame(e) === 1) {
          e.struck = true; const h = anchor(e, F, 'hh'), hx = e.x + h[0] * e.face;
          F.shake(10); F.sfx('thud'); F.debris(hx, e.y - 6, 8, ['#36303c', '#5a1410', '#c4420e', '#ec7a1a']);
          if (!p.dead && F.overlap(hb(p), [hx - 26, e.y - 44, 52, 44])) F.hurt(Math.round(F.st(e).atk * 1.3), hx);
          for (const s of [-1, 1]) wave(e, F, hx, s, P2 ? 3.8 : 3);
          if (P2) wakeVents(e, F);
        }
        if (F.done(e)) recover(e, F, P2 ? 26 : 40);
        break;
      }
      // the sweep: drawn back low and held (the tell), then through at his knees
      case 'sweepWind': if (F.done(e)) { go(e, F, 'sweepHold', 'sweepHold'); e.hold = Math.round(TELL.sweep * k); F.sfx('swing'); } break;
      case 'sweepHold': if (--e.hold <= 0) { go(e, F, 'sweep', 'sweep'); e.hitOnce = false; F.sfx('swingHeavy'); } break;
      case 'sweep': {
        if (F.frame(e) === 1 && !e.hitOnce && !p.dead) { const x0 = e.face > 0 ? e.x : e.x - 134; if (F.overlap(hb(p), [x0, e.y - 50, 134, 40])) { F.hurt(F.st(e).atk, e.x); e.hitOnce = true; } }
        if (F.done(e)) recover(e, F, P2 ? 22 : 34);
        break;
      }
      // the furnace: arms wide and the grate flaring (the tell), then the embers
      case 'belchWind': if (F.done(e)) { go(e, F, 'belchHold', 'belchHold'); e.hold = Math.round(TELL.belch * k); F.sfx('cast'); } break;
      case 'belchHold': if (e.at % 6 === 0) { const g = anchor(e, F, 'gr'); F.spawnFx('spark', e.x + g[0] * e.face, e.y + g[1]); } if (--e.hold <= 0) { go(e, F, 'belch', 'belch'); e.spat = false; } break;
      case 'belch': if (!e.spat && F.frame(e) === 1) { e.spat = true; embers(e, F, P2 ? 7 : 5); F.sfx('shot'); F.shake(4); } if (F.done(e)) recover(e, F, P2 ? 26 : 40); break;
      case 'roar': {
        if (e.at === 6) { F.shake(10); F.sfx('thud'); }
        if (e.at % 9 === 0 && e.at < 42) { F.shake(5); const g = anchor(e, F, 'gr'); F.spawnFx('spark', e.x + g[0] * e.face, e.y + g[1]); }
        if (e.at === 20) wakeVents(e, F, true);
        if (F.done(e)) recover(e, F, 30);
        break;
      }
      case 'recover': if (--e.hold <= 0) { e.state = 'wait'; e.cd = P2 ? F.irnd(20, 44) : F.irnd(40, 70); } break;
    }
  },

  hit(e, dmg, a, F) { if (e.state === 'wait' && e.hurtT <= 0) { e.hurtT = 10; F.anim(e, 'hurt', true); } },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy;   // the camera
    for (const v of e.vents) { const hot = v.on && (v.t > 12 || (v.t & 2)); F.drawFrame(ctx, e, 'vent_' + (hot ? 1 : 0), v.x - cx, v.y - cy, false, null); if (v.on && v.t < 0) F.drawFrame(ctx, e, 'plume_' + plumeFrame(-v.t), v.x - cx, v.y - cy, (e.t >> 3) & 1, null); }
    for (const q of e.slag) F.drawFrame(ctx, e, 'slag_' + (q.t < 70 ? 0 : q.t < 110 ? 1 : 2), q.x - cx, q.y - cy, false, null);
    F.drawAnim(ctx, e, sx, sy);
  },

  die(e, F) {
    e.state = 'death'; F.anim(e, 'death', true); e.dt = 0;
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    for (const v of e.vents) { v.on = false; v.t = 0; }
    return true;
  },
  // its death: it rears and roars, drops the hammer, sinks to its knees, and its fire goes out in bursts of sparks
  dieThink(e, F) {
    e.dt++; tickSlag(e, F);
    if (e.dt < 16 && e.dt % 4 === 0) F.shake(8);
    if (e.dt === 2) F.sfx('groan');
    if (e.dt === 22) { F.shake(10); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 40, e.y - 4); }
    if (e.dt === 38) { F.shake(12); F.sfx('thud'); F.spawnFx('dust', e.x - 30, e.y - 4); F.spawnFx('dust', e.x + 30, e.y - 4); }
    if (e.dt > 30 && e.dt < 100 && e.dt % 7 === 0) { const g = anchor(e, F, 'gr'); F.spawnFx(e.dt % 14 ? 'spark' : 'burst', e.x + g[0] * e.face + F.rnd(-10, 10), e.y + g[1] + F.rnd(-10, 10)); }
    if (e.dt === 64) { F.spawnFx('burst_big', e.x, e.y - 70); F.debris(e.x, e.y - 70, 18, ['#12121e', '#30364c', '#5a1410', '#ec7a1a']); F.sfx('hit'); }
    if (F.done(e) && e.dt > 110) { e.slag.length = 0; F.gone(e); }
  },
};

// ---------------------------------------------------------------- helpers
function go(e, F, state, anim) { e.state = state; if (anim) F.anim(e, anim, true); }
function recover(e, F, n) { e.state = 'recover'; e.hold = n; F.anim(e, 'idle'); }
const hb = (p) => [p.x - 6, p.y - (p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54), 12, p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54];
function anchor(e, F, k) { const an = F.an(e), i = F.frame(e); return (an && an[k] && an[k][i]) || [20, -90]; }
function setBox(e) { const low = e.state === 'slam' || e.state === 'sweep' || e.state === 'sweepHold'; const h = low ? 112 : 140; e.box[0] = e.x - 30 + e.face * 4; e.box[1] = e.y - h; e.box[3] = h; }
const plumeFrame = (t) => (t < 6 ? 0 : t < 12 ? 1 : t < 32 ? 2 : 3);

// ---- the ripple of fire a slam sends along the floor
function wave(e, F, x, s, v) {
  F.shoot(e, { x: x + s * 20, y: e.floor - 9, vx: s * v, vy: 0, r: 9, dmg: Math.round(F.st(e).atk * 0.7), ghost: true, life: 80,
    think: (q, F2) => { const f = F2.floorAt(q.x, e.floor - 20, e.floor + 4); if (f === null) q.dead = true; },   // it dies at a pit's edge
    draw: (ctx, q, sx, sy, F2) => F2.drawFrame(ctx, q, 'wave_' + ((q.t >> 2) & 3), sx, sy + 9, q.vx < 0, null) });
}
// ---- the embers: lobbed in arcs to fall round him; each leaves slag burning on the floor
function embers(e, F, n) {
  const p = F.p, g = anchor(e, F, 'gr'), x0 = e.x + g[0] * e.face, y0 = e.y + g[1], gr = 0.15;
  for (let i = 0; i < n; i++) {
    const tx = F.clamp(p.x + (i - (n - 1) / 2) * 40 + F.rnd(-8, 8), 40, F.G.rw - 40), T = 40 + i * 4 + F.rnd(0, 6), ty = e.floor - 4;
    F.shoot(e, { x: x0, y: y0, vx: (tx - x0) / T, vy: (ty - y0 - 0.5 * gr * T * T) / T, g: gr, r: 5, dmg: Math.round(F.st(e).atk * 0.7), parry: true, life: 220, draw: drawEmber,
      onEnd: (q, F2) => { F2.spawnFx('spark', q.x, q.y); if (q.t < q.life && !e.dead && !e.dying) { const f = F2.floorAt(q.x, q.y - 16, q.y + 16); if (f !== null && e.slag.length < 8) e.slag.push({ x: q.x, y: f, t: 0 }); } } });
  }
}
function drawEmber(ctx, q, sx, sy, F) { const a = Math.round(Math.atan2(q.vy, q.vx) / (Math.PI / 4)); F.drawFrame(ctx, q, 'ember_' + (((a % 8) + 8) % 8), sx, sy, false, null); }
function tickSlag(e, F) {
  const p = F.p;
  for (const q of e.slag) { q.t++; if (q.t < 110 && !p.dead && p.onGround && Math.abs(p.y - q.y) < 4 && Math.abs(p.x - q.x) < 14) F.hurt(Math.round(F.st(e).atk * 0.5), q.x); }
  e.slag = e.slag.filter((q) => q.t < 140);
}
// ---- the vents (half life on): those nearest him glow and smoke, then fire roars up out of them
function wakeVents(e, F, all) {
  const p = F.p, by = [...e.vents].sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x)), n = all ? e.vents.length : 2;
  by.slice(0, n).forEach((v, i) => { if (!v.on) { v.on = true; v.t = TELL.vent + i * 10; } });
}
function tickVents(e, F) {
  const p = F.p;
  for (const v of e.vents) {
    if (!v.on) continue; v.t--;
    if (v.t > 0 && v.t % 8 === 0) F.spawnFx('dust', v.x + F.rnd(-8, 8), v.y - 4);
    if (v.t === 0) { F.sfx('rise'); F.shake(4); }
    if (v.t < -2 && v.t > -34 && !p.dead && F.overlap(hb(p), [v.x - 12, v.y - 100, 24, 100])) F.hurt(Math.round(F.st(e).atk * 0.8), v.x);
    if (v.t <= -40) { v.on = false; v.t = 0; }
  }
}
