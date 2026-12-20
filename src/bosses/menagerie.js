// The boss of menagerie: The Chimera. Art: tools/art/bosses/menagerie.mjs -> atlas boss_menagerie.
// A boss module: see the contract at the top of src/bosses/index.js.
//
// The thing the keepers bred and could not hold: lion before, goat behind, a fire-breathing goat's head on its back and a
// viper for a tail. It prowls the long hall keeping him at a lion's length; each of its three heads has its own blow.
//   Pounce     it sinks on its haunches, claws out, tail lashing, and growls: then springs at where he stands. Be gone
//              from there (run under its leap, or out of reach).
//   Fire       the goat's head rears back with fire in its throat, then spits a fan of fireballs at him. They burn
//              where they fall for a while. Cut them out of the air or get out of the fan.
//   Viper      if he is BEHIND it, the viper coils forward over its back and gapes at him, then strikes out behind:
//              low at a man on the floor (jump it or duck), or high at one on a ledge.
// At half life it rears and roars and both heads cry out; the old vault shakes. From then on:
//   Charge     it paws the floor and lowers its heads, then gallops the length of the hall into the far wall. Get up on a
//              ledge (they stand above its back) or over it. The wall it hits shakes stones out of the vault: dust
//              trickles where each will fall, then it falls.
//   Sweep      the goat hoses fire from the floor in front of it up over its head: be behind it or beyond its reach.
// and it is quicker in everything.
const TELL = { pounce: 26, breath: 24, tail: 18, charge: 34, sweep: 22 };

export default {
  area: 'menagerie', id: 'menagerie', name: 'The Chimera',
  hp: 220, atk: 14, def: 3, xp: 460, gold: [80, 140], w: 56, h: 96, touch: 0.4,
  weak: ['thrust', 'ice'], resist: ['fire'],

  // ---- the beast house: a long hall with viewing galleries in three tiers; the lowest stands above the beast's back
  // when it charges (a Raven Step up from the floor), the others a jump apart over the gaps between
  arena(r, A) {
    const F0 = A.floor, W = A.W, at = (f, w, y) => { const x = Math.round(W * f - w / 2); A.plat(x, x + w - 1, y); };
    for (const f of [0.14, 0.32, 0.5, 0.68, 0.86]) at(f, 6, F0 - 7);
    for (const f of [0.23, 0.41, 0.59, 0.77]) at(f, 6, F0 - 11);
    for (const f of [0.32, 0.68]) at(f, 6, F0 - 15);
  },

  init(e, F) {
    e.state = 'wait'; e.cd = 60; e.face = -1; e.phase = 1; e.last = []; e.patches = []; e.rocks = []; e.hurtT = 0;
    e.floor = e.y; e.box = [e.x - 56, e.y - 88, 112, 88];
  },

  think(e, F) {
    const p = F.p, dx = F.dx(e), ad = Math.abs(dx), P2 = e.phase === 2, k = P2 ? 0.75 : 1;
    setBox(e);
    tickPatches(e, F); tickRocks(e, F);
    if (e.hurtT > 0) e.hurtT--;
    // half life: it rears and roars, and the vault shakes
    if (e.phase === 1 && e.hp <= e.hpMax / 2 && e.ground && (e.state === 'wait' || e.state === 'recover')) {
      e.phase = 2; go(e, F, 'roar', 'roar'); F.sfx('groan'); F.face(e); return;
    }
    switch (e.state) {
      case 'wait': {
        F.face(e);
        // keep a lion's length from him: close in if he is far, back off a little if he is under its nose
        const want = ad > 230 ? 1 : ad < 90 ? -1 : 0, sp = P2 ? 1.6 : 1.2;
        if (want && e.hurtT <= 0) { const f0 = e.face; e.face = Math.sign(dx) * want || e.face; const moved = F.walk(e, sp); e.face = f0; F.anim(e, moved ? 'walk' : 'idle'); }
        else if (e.hurtT <= 0) F.anim(e, 'idle');
        if (--e.cd > 0) break;
        pick(e, F, dx, ad, P2, k);
        break;
      }
      // the pounce: crouched and growling (the tell), then the spring
      case 'crouch': if (F.done(e)) { go(e, F, 'crouchHold', 'crouchHold'); e.hold = Math.round(TELL.pounce * k); F.sfx('groan'); } break;
      case 'crouchHold': if (--e.hold <= 0) {
        const tx = F.clamp(p.x, 80, F.G.rw - 80), T = 52, vx = F.clamp((tx - e.x) / T, -5.2, 5.2);
        F.jump(e, 6.6, vx); go(e, F, 'leap', 'leap'); F.sfx('jump'); e.hitOnce = false; e.airT = 0;
      } break;
      case 'leap': {
        e.airT++; e.at = e.vy < -2.4 ? 0 : e.vy < 2.4 ? 4 : 12;   // rising, the stretch at the top, reaching down
        const paw=e.at===0?[64,-53,29,20]:e.at===4?[72,-43,32,23]:[74,-19,34,18];
        if (!e.hitOnce&&!p.dead) {
          if(F.overlap(hb(p),e.box)){F.hurt(F.st(e).atk,e.x);e.hitOnce=true}
          else if(F.strike(e,paw,F.st(e).atk))e.hitOnce=true
        }
        if (e.ground && e.airT > 4) { go(e, F, 'land', 'land'); F.shake(6); F.sfx('thud'); F.spawnFx('dust', e.x - 30, e.y - 4); F.spawnFx('dust', e.x + 30, e.y - 4); e.vx = 0; }
        break;
      }
      case 'land': if (F.done(e)) recover(e, F, P2 ? 22 : 34); break;
      // fire: the goat rears with fire in its throat (the tell), then spits a fan
      case 'breathWind': if (F.done(e)) { go(e, F, 'breathHold', 'breathHold'); e.hold = Math.round(TELL.breath * k); } break;
      case 'breathHold': glow(e, F); if (--e.hold <= 0) { if (e.sweep) { go(e, F, 'sweep', 'sweep'); F.sfx('cast'); } else { go(e, F, 'breath', 'breath'); e.spat = false; } } break;
      case 'breath': glow(e, F); if (!e.spat && F.frame(e) === 1) { e.spat = true; fan(e, F, P2 ? 5 : 3); F.sfx('cast'); } if (F.done(e)) recover(e, F, P2 ? 26 : 40); break;
      case 'sweep': glow(e, F); if (e.at % 2 === 0) stream(e, F); if (F.done(e)) recover(e, F, 34); break;
      // the viper: coiled and gaping (the tell), then the strike behind
      case 'tailWind': if (F.done(e)) { go(e, F, 'tailHold', 'tailHold'); e.hold = Math.round(TELL.tail * k); F.sfx('groan'); } break;
      case 'tailHold': if (--e.hold <= 0) { go(e, F, 'tail', e.hi ? 'tailHi' : 'tailLo'); e.hitOnce = false; F.sfx('stab'); } break;
      case 'tail': {
        const fr = F.frame(e);
        if (fr === 1 && !e.hitOnce && !p.dead) { const h = anchor(e, F, 'sh'), hx = e.x + h[0] * e.face, hy = e.y + h[1]; if (F.overlap(hb(p), [hx - 16, hy - 13, 32, 26])) { F.hurt(F.st(e).atk, hx); e.hitOnce = true; } }
        if (F.done(e)) recover(e, F, P2 ? 18 : 30);
        break;
      }
      // the charge (half life on): pawing the floor (the tell), the gallop, the skid into the wall
      case 'paw': if (e.at % 12 === 6) { F.sfx('step'); F.spawnFx('dust', e.x + e.face * 60, e.y - 3); } if (--e.hold <= 0) { go(e, F, 'run', 'run'); e.sp = 1.5; e.hitOnce = false; F.sfx('dash'); } break;
      case 'run': {
        e.sp = Math.min(5.6, e.sp + 0.3); const W = F.G.rw, lim = 56 + 8;
        e.x += e.face * e.sp; if (e.t % 8 === 0) { F.sfx('step'); F.spawnFx('dust', e.x - e.face * 50, e.y - 3); }
        if (!e.hitOnce && !p.dead && F.overlap(hb(p), e.box)) { F.hurt(Math.round(F.st(e).atk * 1.2), e.x); e.hitOnce = true; }
        if (e.x < lim + 40 || e.x > W - lim - 40) { go(e, F, 'skid', 'skid'); }
        break;
      }
      case 'skid': {
        const W = F.G.rw, lim = 56 + 8; e.sp = Math.max(0, e.sp - 0.35); e.x = F.clamp(e.x + e.face * e.sp, lim, W - lim);
        if (e.at % 3 === 0) F.spawnFx('dust', e.x + e.face * 56, e.y - 3);
        if (!e.slam && (e.x <= lim || e.x >= W - lim || e.sp <= 0)) { e.slam = true; F.shake(12); F.sfx('thud'); vault(e, F, 5); }
        if (F.done(e) && e.sp <= 0) { e.slam = false; recover(e, F, 40); }
        break;
      }
      case 'roar': {
        if (e.at % 10 === 0 && e.at < 50) F.shake(6);
        if (e.at === 20) vault(e, F, 4);
        if (F.done(e)) recover(e, F, 30);
        break;
      }
      case 'recover': if (--e.hold <= 0) { e.state = 'wait'; e.cd = P2 ? F.irnd(18, 40) : F.irnd(36, 64); F.anim(e, 'idle'); } break;
    }
  },

  hit(e, dmg, a, F) { if (e.state === 'wait' && e.hurtT <= 0) { e.hurtT = 12; F.anim(e, 'hurt', true); } },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy;   // the camera
    for (const q of e.patches) F.drawFrame(ctx, e, 'patch_' + ((q.t >> 3) % 3), q.x - cx, q.y - cy, (q.t >> 4) & 1, null);
    for (const r of e.rocks) if (r.t < 0) shadow(ctx, r.x - cx, r.y - cy, -r.t);
    F.drawAnim(ctx, e, sx, sy);
  },

  die(e, F) {
    e.state = 'death'; F.anim(e, 'death', true); e.dt = 0; e.vx = 0; e.rocks.length = 0;
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    return true;
  },
  // its death: all three heads cry out, it staggers, the forelegs fold and it goes down on the floor, and fades
  dieThink(e, F) {
    e.dt++; tickPatches(e, F);
    if (e.dt < 16 && e.dt % 4 === 0) F.shake(8);
    if (e.dt === 2) F.sfx('groan');
    if (e.dt === 28 || e.dt === 40) { F.shake(10); F.sfx('thud'); F.spawnFx('dust', e.x - 40, e.y - 4); F.spawnFx('dust', e.x + 40, e.y - 4); }
    if (e.dt > 40 && e.dt < 110 && e.dt % 12 === 0) F.spawnFx('burst', e.x + F.rnd(-70, 60), e.y - F.rnd(10, 50));
    if (e.dt === 70) F.debris(e.x, e.y - 30, 16, ['#583826', '#82582e', '#aaa098', '#2a5638']);
    if (F.done(e) && e.dt > 110) { e.patches.length = 0; F.gone(e); }
  },
};

// ---------------------------------------------------------------- helpers
function go(e, F, state, anim) { e.state = state; if (anim) F.anim(e, anim, true); }
function recover(e, F, n) { e.state = 'recover'; e.hold = n; F.anim(e, 'idle'); }
const hb = (p) => [p.x - 6, p.y - (p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54), 12, p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54];
function anchor(e, F, k) { const an = F.an(e), i = F.frame(e); return (an && an[k] && an[k][i]) || [0, -100]; }
// its body: the lion and the goat's haunch (not the tail or the goat's head up on its back), lower when it crouches or runs
function setBox(e) {
  const low = e.state === 'crouch' || e.state === 'crouchHold' || e.state === 'run' || e.state === 'paw' || e.state === 'skid' || e.state === 'land';
  const h = low ? 76 : 88; e.box[0] = e.x - 56 + e.face * 6; e.box[1] = e.y - h; e.box[2] = 112; e.box[3] = h;
}
function pick(e, F, dx, ad, P2, k) {
  const p = F.p, behind = dx * e.face < 0 && ad < 230, above = e.y - p.y > 40;
  let opts;
  if (behind) opts = ['tail', 'tail', P2 ? 'charge' : 'pounce'];
  else if (P2) opts = ad > 160 ? ['charge', 'pounce', 'breath', 'sweep'] : ['pounce', 'breath', 'sweep', 'sweep'];
  else opts = ad > 80 && ad < 330 ? ['pounce', 'breath', 'pounce', 'breath'] : ['breath', 'pounce'];
  let c = opts[F.irnd(0, opts.length - 1)];
  if (e.last[0] === c && e.last[1] === c) c = c === 'breath' ? 'pounce' : 'breath';
  if (e.force) { c = e.force; e.force = null; }   // a test can ask for one
  e.last.unshift(c); e.last.length = 2;
  if (c !== 'tail') F.face(e);
  if (c === 'pounce') go(e, F, 'crouch', 'crouch');
  else if (c === 'breath' || c === 'sweep') { e.sweep = c === 'sweep'; go(e, F, 'breathWind', 'breathWind'); }
  else if (c === 'tail') { e.hi = above; if (dx * e.face > 0) e.face = -e.face; e.face = -Math.sign(dx) || e.face; go(e, F, 'tailWind', 'tailWind'); }
  else { go(e, F, 'paw', 'paw'); e.hold = Math.round(TELL.charge * k); }
}
// the fire in the goat's throat: embers drift up out of its mouth
function glow(e, F) { if (e.t % 7 === 0) { const m = anchor(e, F, 'gm'); F.spawnFx('spark', e.x + m[0] * e.face, e.y + m[1]); } }

// ---- fire: a fan of fireballs spat at him; each burns a while where it falls
function fan(e, F, n) {
  const p = F.p, m = anchor(e, F, 'gm'), x0 = e.x + m[0] * e.face, y0 = e.y + m[1];
  const a0 = Math.atan2(p.y - 26 - y0, p.x - x0), sp = 3.4;
  for (let i = 0; i < n; i++) {
    const a = a0 + (i - (n - 1) / 2) * 0.2;
    F.shoot(e, { x: x0, y: y0, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, g: 0.03, r: 6, dmg: Math.round(F.st(e).atk * 0.8), parry: true, life: 200, draw: drawFire,
      onEnd: (s, F2) => { if (s.t < s.life && !s.parried) patch(e, F2, s.x, s.y); F2.spawnFx('spark', s.x, s.y); } });
  }
}
// the sweep: a hose of fire along the goat's heading, frame by frame from the floor up over its head
function stream(e, F) {
  const m = anchor(e, F, 'gm'), d = anchor(e, F, 'gd'), x0 = e.x + m[0] * e.face, y0 = e.y + m[1], sp = 4.2;
  F.shoot(e, { x: x0, y: y0, vx: d[0] * e.face * sp + F.rnd(-0.2, 0.2), vy: d[1] * sp + F.rnd(-0.2, 0.2), r: 6, dmg: Math.round(F.st(e).atk * 0.7), life: 48, draw: drawFire,
    onEnd: (s, F2) => { if (s.t < s.life) patch(e, F2, s.x, s.y); } });
}
function drawFire(ctx, s, sx, sy, F) { const a = Math.round(Math.atan2(s.vy, s.vx) / (Math.PI / 8)); F.drawFrame(ctx, s, 'fire_' + (((a % 16) + 16) % 16), sx, sy, false, null); }
function patch(e, F, x, y) {
  if (e.dead) return; const f = F.floorAt(x, y - 16, y + 20); if (f === null) return;
  if (e.patches.some((q) => Math.abs(q.x - x) < 20 && q.y === f)) return;
  e.patches.push({ x, y: f, t: 0 }); if (e.patches.length > 8) e.patches.shift();
}
function tickPatches(e, F) {
  const p = F.p;
  for (const q of e.patches) { q.t++; if (!p.dead && p.onGround && Math.abs(p.y - q.y) < 4 && Math.abs(p.x - q.x) < 16) F.hurt(Math.round(F.st(e).atk * 0.5), q.x); }
  e.patches = e.patches.filter((q) => q.t < 150);
}

// ---- the vault: stones shaken loose; dust trickles over each spot (and its shadow grows on the floor) before it falls
function vault(e, F, n) {
  const p = F.p, W = F.G.rw;
  const xs = [F.clamp(p.x + F.rnd(-12, 12), 70, W - 70)]; for (let i = 1; i < n; i++) xs.push(F.rnd(90, W - 90));
  // each falls on the first ledge or floor under it: its shadow lies there
  xs.forEach((x, i) => { const y = F.floorAt(x, 44, e.floor + 8); if (y !== null) e.rocks.push({ x, y, t: -46 - i * 8 }); });
}
function tickRocks(e, F) {
  const top = 36;
  for (const r of e.rocks) {
    r.t++;
    if (r.t < 0 && r.t % 6 === 0) F.spawnFx('dust', r.x + F.rnd(-4, 4), top + 4);
    if (r.t === 0) F.shoot(e, { x: r.x, y: top, vx: 0, vy: 1, g: 0.32, r: 8, dmg: Math.round(F.st(e).atk * 0.8), life: 120, k: F.irnd(0, 2), land: r.y, think: (s) => { if (s.y + s.vy + 6 >= s.land) s.dead = true; },
      draw: (ctx, s, sx, sy, F2) => F2.drawFrame(ctx, s, 'rock_' + s.k, sx, sy, false, null),
      onEnd: (s, F2) => { F2.debris(s.x, s.y - 4, 7, ['#2c2a3a', '#4a4658', '#6a6478']); F2.sfx('thud'); } });
  }
  e.rocks = e.rocks.filter((r) => r.t <= 0);
}
// the shadow of a stone about to fall: a dithered blot that grows as its time comes
function shadow(ctx, x, y, left) {
  const w = Math.round(6 + (46 - Math.min(46, left)) * 0.3); ctx.fillStyle = '#0b0914';
  for (let i = -w; i <= w; i += 2) ctx.fillRect(Math.round(x + i), Math.round(y - 1), 1, 1);
  for (let i = -w + 3; i <= w - 3; i += 2) ctx.fillRect(Math.round(x + i + 1), Math.round(y - 2), 1, 1);
}
