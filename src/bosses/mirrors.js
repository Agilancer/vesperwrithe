// The boss of mirrors: The Reflection. Art: tools/art/bosses/mirrors.mjs -> atlas boss_mirrors.
// A boss module: see the contract at the top of src/bosses/index.js.
//
// Lord Straker as the glass sees him, stepped out of it: his size, his coat, his scarf, a shadow sabre, red eyes. It is
// a mirror first: between its own attacks it stands where his reflection would stand across the middle of the gallery,
// running when he runs, jumping when he jumps, ducking when he ducks and stepping back when he dodges. Swing, and it
// swings a beat after him. So the way to hit it is to meet it in the middle and make it answer a swing he has stepped out of.
//   Lunge      it drops low with its eyes flaring, then dashes in and cuts. Jump it, or dodge back.
//   Shards     it raises a hand and splinters of mirror gather round it, closing in; then they fly at him one by one.
//              Cut them out of the air or keep moving.
//   The glass  it walks into one of the standing mirrors and is gone. Then one mirror lights with its shape in the glass,
//              and it bursts out along the floor at him. Be away from the lit mirror, or over it as it comes.
// At half life it screams and every mirror cracks. From then on it is quicker in all of it, and:
//   Two glasses  two mirrors light at once; the one with red eyes in it is the Reflection, the other an echo of it that
//              runs out all the same and cuts as hard. Watch both.
//   Plunge     it leaps over him and hangs at the top with the sabre pointing down, then drops on him; glass bursts along
//              the floor both ways where it lands. Step aside, then jump the glass.
const TELL = { lunge: 16, shards: 34, glass: 36, plunge: 18 };
const SP = 2.2;

export default {
  area: 'mirrors', id: 'mirrors', name: 'The Reflection',
  hp: 170, atk: 15, def: 2, xp: 500, gold: [90, 150], w: 7, h: 54, touch: 0.3,
  weak: ['light', 'slash'], resist: ['dark'],

  // ---- the gallery: ledges in mirrored pairs up both sides, one over the middle where the room is tall enough
  arena(r, A) {
    const F0 = A.floor, W = A.W, L = (x0, w, y) => { A.plat(x0, x0 + w, y); A.plat(W - 1 - x0 - w, W - 1 - x0, y); };
    L(Math.round(W * 0.2), 5, F0 - 4);
    L(Math.round(W * 0.32), 5, F0 - 8);
    if (F0 - 12 - 5 >= 1) A.plat(Math.round(W / 2) - 4, Math.round(W / 2) + 3, F0 - 12);
    if (F0 - 16 - 5 >= 1) L(Math.round(W * 0.32), 5, F0 - 16);   // the top pair, a jump up from the middle ledge
  },

  init(e, F) {
    const rw = F.G.rw; e.floor = e.y; e.face = -1; e.phase = 1; e.state = 'echo'; e.cd = 150; e.last = []; e.shots = 0; e.hurtT = 0;
    e.mirrors = [0.17, 0.39, 0.61, 0.83].map((f) => ({ x: Math.round(rw * f), y: e.y, state: 0, lit: 0, who: null }));
    e.tails = [0, 1].map(() => Array.from({ length: 6 }, () => ({ x: e.x, y: e.y - 40, px: e.x, py: e.y - 40 })));
    e.box = [e.x - 7, e.y - 54, 14, 54]; e.ring = []; e.bits = [];
  },

  think(e, F) {
    const p = F.p, dx = F.dx(e), ad = Math.abs(dx), P2 = e.phase === 2, k = P2 ? 0.75 : 1, G = F.G, sab = sabre(F, e);
    setBox(e); tails(e, F);
    if (e.hurtT > 0) e.hurtT--;
    for (const m of e.mirrors) if (m.lit > 0) m.lit--;
    // half life: it screams and the mirrors crack
    if (e.phase === 1 && e.hp <= e.hpMax / 2 && !e.hidden && e.ground && (e.state === 'echo' || e.state === 'recover')) {
      e.phase = 2; go(e, F, 'scream', 'hurt'); e.hold = 50; F.sfx('groan'); F.shake(8);
      for (const m of e.mirrors) { m.state = 2; F.debris(m.x, m.y - 50, 6, ['#7896b4', '#b4d0e0', '#e6f4f4']); }
      F.sfx('hit'); return;
    }
    switch (e.state) {
      // ---- the mirror: where his reflection would stand, doing what he does a beat after him
      case 'echo': {
        const tx = F.clamp(G.rw - p.x, 60, G.rw - 60), d = tx - e.x, sp = P2 ? 2.6 : SP;
        if (p.state === 'dash' && e.ground && !e.dashT) { F.cue('dash'); e.dashT = 14; e.vx = F.dx(e) > 0 ? -5 : 5; F.anim(e, 'dash', true); }
        if (e.dashT > 0) { e.dashT--; const nx = e.x + e.vx; if (nx > 40 && nx < G.rw - 40) e.x = nx; e.vx *= 0.9; if (!e.dashT) e.vx = 0; }
        else if (e.ground) {
          if (Math.abs(d) > 6) { e.face = Math.sign(d); F.walk(e, Math.min(Math.abs(d), sp)); F.anim(e, 'run'); }
          else { F.face(e); F.anim(e, p.state === 'crouch' ? 'crouch' : e.hurtT > 0 ? 'hurt' : 'idle'); }
        } else { e.vx = F.clamp(d * 0.08, -sp, sp); F.anim(e, e.vy < -1 ? 'jump' : e.vy < 1.5 ? 'apex' : 'fall'); }
        // he jumps: it jumps; he swings: it swings a beat later
        if (e.pg && !p.onGround && p.vy < -2 && e.ground) e.jq = 5;
        e.pg = p.onGround;
        if (e.jq > 0 && --e.jq === 0 && e.ground) { F.jump(e, 5.8, 0); F.sfx('jump'); }
        if (p.atk && p.atk !== e.seen) { e.seen = p.atk; e.sq = P2 ? 9 : 13; }
        if (e.sq > 0 && --e.sq === 0) { F.face(e); slash(e, F); break; }
        if (--e.cd <= 0 && e.ground && !e.dashT) pick(e, F, ad, P2, k);
        break;
      }
      case 'slash': {
        const an = e.anim, i = F.frame(e), h = sab.hit[an] && sab.hit[an][i];
        if (h && !e.hitOnce && !p.dead) { const x = e.face > 0 ? e.x + h[0] : e.x - h[0] - h[2]; if (F.overlap(hb(p), [x, e.y + h[1], h[2], h[3]])) { F.hurt(F.st(e).atk, e.x); e.hitOnce = true; } }
        if (i === 2 && !e.swished) { e.swished = true; F.sfx('swing'); }
        if (F.done(e) || (an === 'slash_air' && e.ground && e.at > 4)) back(e, F, e.after || 0);
        break;
      }
      // ---- the lunge: low and still (the tell), then the dash and the cut
      case 'lungeWind': F.face(e); if (--e.hold <= 0) { go(e, F, 'lunge', 'dash'); e.vx = e.face * 6; e.lt = 0; F.sfx('dash'); } break;
      case 'lunge': {
        e.lt++; const nx = e.x + e.vx; if (nx > 40 && nx < G.rw - 40 && !F.wallAt(nx, e.y, 7, 40)) e.x = nx; e.vx *= 0.94;
        if (e.lt % 3 === 0) F.spawnFx('dust', e.x - e.face * 6, e.y, { front: false });
        if (e.lt >= 12 || ad < 30) { e.vx = 0; slash(e, F, P2 ? 16 : 26); }
        break;
      }
      // ---- the shards: gathering round it (the tell), then loosed at him one at a time
      case 'shards': {
        const n = e.ring.length; e.hold--;
        e.ring.forEach((s, i) => { s.r = Math.max(22, s.r - 0.6); s.a += 0.05; });
        if (e.hold <= 0 && e.at % (P2 ? 4 : 6) === 0 && n) {
          const s = e.ring.shift(), sx = e.x + Math.cos(s.a) * s.r, sy = e.y - 34 + Math.sin(s.a) * s.r * 0.7, a = Math.atan2(p.y - 30 - sy, p.x - sx), v = P2 ? 4.4 : 3.8;
          F.shoot(e, { x: sx, y: sy, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 5, dmg: Math.round(F.st(e).atk * 0.7), parry: true, life: 160, draw: drawShard, onEnd: (q, F2) => F2.spawnFx('spark', q.x, q.y) });
          F.sfx('shot');
        }
        if (e.hold <= 0 && !e.ring.length) back(e, F, 24);
        break;
      }
      // ---- the glass: it walks into a mirror, and is gone
      case 'toGlass': {
        const m = e.inside, d = m.x - e.x; e.face = Math.sign(d) || e.face;
        if (Math.abs(d) > 3) { const moved = F.walk(e, Math.min(Math.abs(d), SP * 1.4)); F.anim(e, 'run'); if (!moved) e.x += Math.sign(d) * Math.min(Math.abs(d), SP); }
        else { e.hidden = true; e.harmless = true; F.sfx('cast'); F.spawnFx('burst', e.x, e.y - 30); go(e, F, 'inside'); e.hold = 26; }
        break;
      }
      case 'inside': if (--e.hold <= 0) {
        // the mirror nearest him lights with its shape; from half life a second lights with an echo
        const by = [...e.mirrors].filter((m) => m.state < 4).sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x)), m = by[0];
        e.out = m; m.lit = Math.round(TELL.glass * k); m.who = 'real'; F.sfx('rise');
        // the echo's glass: the next nearest that is on his screen (one out of sight is a cut he never sees coming)
        const G = F.G, seen = (o) => o.x > G.cam.x + 24 && o.x < G.cam.x + G.ww - 24, em = by.slice(1).find(seen);
        if (P2 && em) { e.echoM = em; em.lit = m.lit; em.who = 'echo'; } else e.echoM = null;
        go(e, F, 'emerge'); e.hold = m.lit;
      } break;
      case 'emerge': if (--e.hold <= 0) {
        const m = e.out; e.hidden = false; e.harmless = false; e.x = m.x; e.y = m.y; e.face = Math.sign(p.x - m.x) || 1;
        go(e, F, 'burst', 'dash'); e.vx = e.face * 6.4; e.lt = 0; e.hitOnce = false; F.sfx('dash'); F.shake(4); F.spawnFx('burst', m.x, m.y - 40);
        if (e.echoM) echo(e, F, e.echoM);
      } break;
      case 'burst': {
        e.lt++; const nx = e.x + e.vx; if (nx > 40 && nx < G.rw - 40) e.x = nx;
        if (!e.hitOnce && !p.dead && F.overlap(hb(p), [e.x - 12, e.y - 50, 24, 50])) { F.hurt(F.st(e).atk, e.x); e.hitOnce = true; }
        if (e.lt % 3 === 0) F.spawnFx('dust', e.x - e.face * 6, e.y, { front: false });
        if (e.lt >= 26 || nx <= 40 || nx >= G.rw - 40) { e.vx = 0; slash(e, F, P2 ? 14 : 24); }
        break;
      }
      // ---- the plunge (half life on): up over him, hanging with the blade down (the tell), then down on him
      case 'rise': F.anim(e, e.vy < -1 ? 'jump' : 'apex'); if (e.vy >= -0.5) { go(e, F, 'hover', 'apex'); e.hang = true; e.vy = 0; e.vx = 0; e.hold = Math.round(TELL.plunge * k); F.sfx('swingHeavy'); } break;
      case 'hover': { e.x += F.clamp(p.x - e.x, -0.8, 0.8); if (--e.hold <= 0) { go(e, F, 'dive', 'fall'); e.hang = false; e.vy = 9; e.hitOnce = false; } break; }
      case 'dive': {
        if (!e.hitOnce && !p.dead && F.overlap(hb(p), [e.x - 9, e.y - 54, 18, 76])) { F.hurt(Math.round(F.st(e).atk * 1.2), e.x); e.hitOnce = true; }
        if (e.ground) { go(e, F, 'landed', 'land'); F.shake(8); F.sfx('thud'); for (const s of [-1, 1]) F.shoot(e, { x: e.x + s * 10, y: e.y - 5, vx: s * 3.6, vy: 0, r: 5, dmg: Math.round(F.st(e).atk * 0.6), ghost: true, life: 70, k: s > 0 ? 0 : 8, draw: (ctx, q, sx, sy, F2) => F2.drawFrame(ctx, q, 'shard_' + q.k, sx, sy, false, null) }); }
        break;
      }
      case 'landed': if (F.done(e)) back(e, F, 26); break;
      case 'scream': if (--e.hold <= 0) back(e, F, 20); break;
      case 'recover': F.face(e); F.anim(e, 'idle'); if (--e.hold <= 0) back(e, F, 0); break;
    }
  },

  hit(e, dmg, a, F) { if (e.state === 'echo' && e.hurtT <= 0) e.hurtT = 10; },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, meta = atlasMeta(F, e);
    // the mirrors, and what is in them
    for (const m of e.mirrors) {
      const lit = m.lit > 0 && (m.lit > 8 || (m.lit & 2)), x = m.x - cx, y = m.y - cy;
      F.drawFrame(ctx, e, 'mirror_' + (m.state === 4 ? 4 : m.state + (lit ? 1 : 0)), x, y, false, null);
      if (lit && meta) {
        const g = meta.glass; ctx.save(); ctx.beginPath(); ctx.rect(Math.round(x + g.x), Math.round(y + g.y), g.w, g.h); ctx.clip();
        F.drawFrame(ctx, e, 'r_' + (m.who === 'echo' ? 'idle_6' : 'crouch_0'), x, y - 10, F.p.x < m.x, null);
        ctx.restore();
      }
      if (m.state === 4) F.drawFrame(ctx, e, 'strewn_' + (m.x & 1), x, y, false, null);
    }
    for (const b of e.bits) F.drawFrame(ctx, e, 'shard_' + b.k, b.x - cx, b.y - cy, false, null);
    if (e.hidden) return;
    if (e.crack !== undefined) { F.drawFrame(ctx, e, 'crack_' + e.crack, sx, sy, e.face < 0, null); return; }
    drawTails(ctx, e, cx, cy, meta);
    F.drawAnim(ctx, e, sx, sy);
    // the sabre: its smear, and the blade at the angle the frame holds it
    const sab = meta && meta.sabre, an = F.an(e), i = F.frame(e); if (!sab || !an) return;
    const tr = sab.trails[e.anim] && sab.trails[e.anim][i]; if (tr) F.drawFrame(ctx, e, tr, sx, sy, e.face < 0, null);
    let wa = an.wm ? an.wm[i] : -1; if (e.state === 'hover' || e.state === 'dive') wa = sab.down;
    if (wa >= 0 && an.hd) F.drawFrame(ctx, e, sab.frames[wa], sx + an.hd[i][0] * e.face, sy + an.hd[i][1], e.face < 0);
    for (const s of e.ring) { const k = ((Math.round((s.a + Math.PI / 2) / (Math.PI / 8)) % 16) + 16) % 16; F.drawFrame(ctx, e, 'shard_' + k, sx + Math.cos(s.a) * s.r, sy - 34 + Math.sin(s.a) * s.r * 0.7, false, null); }
  },

  die(e, F) {
    e.state = 'death'; e.dt = 0; e.hidden = false; e.hang = false; e.ring.length = 0; F.anim(e, 'hurt', true);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    return true;
  },
  // its death: it reels, cracks run through it and widen, and it bursts into glass; every mirror in the gallery bursts with it
  dieThink(e, F) {
    e.dt++; tails(e, F);
    if (e.dt < 14 && e.dt % 3 === 0) F.shake(6);
    if (e.dt === 2) F.sfx('groan');
    if (e.dt >= 24 && e.dt < 84) { const c = Math.min(3, Math.floor((e.dt - 24) / 15)); if (c !== e.crack) { e.crack = c; F.sfx('hit'); F.shake(3 + c * 2); } }
    if (e.dt === 84) {
      e.hidden = true; F.shake(12); F.sfx('die'); F.spawnFx('burst_big', e.x, e.y - 28);
      for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; e.bits.push({ x: e.x, y: e.y - 28, vx: Math.cos(a) * F.rnd(1.5, 4), vy: Math.sin(a) * F.rnd(1.5, 4) - 1.5, k: F.irnd(0, 15) }); }
    }
    if (e.dt >= 90 && e.dt < 150 && e.dt % 12 === 6) { const m = e.mirrors[((e.dt - 90) / 12) | 0]; if (m) { m.state = 4; F.sfx('hit'); F.debris(m.x, m.y - 50, 12, ['#46628a', '#7896b4', '#b4d0e0', '#e6f4f4']); } }
    for (const b of e.bits) { b.vy += 0.18; b.x += b.vx; b.y += b.vy; if (b.y > e.floor - 2) { b.y = e.floor - 2; b.vx *= 0.6; b.vy *= -0.3; } }
    if (e.dt > 170) F.gone(e);
  },
};

// ---------------------------------------------------------------- helpers
function go(e, F, state, anim) { e.state = state; if (anim) F.anim(e, anim, true); }
function back(e, F, n) { if (n > 0) { e.state = 'recover'; e.hold = n; return; } e.state = 'echo'; e.cd = e.phase === 2 ? F.irnd(70, 120) : F.irnd(110, 170); e.sq = 0; }
const hb = (p) => [p.x - 6, p.y - (p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54), 12, p.state === 'crouch' || (p.atk && p.atk.stance === 'crouch') ? 34 : p.state === 'slide' ? 22 : 54];
// the atlas-wide data (the sabre, the mirrors' glass, the scarf ramp), kept under the boss's kind as '_meta'
const atlasMeta = (F, e) => e.meta || (e.meta = F.an({ atlas: e.atlas, kind: e.kind, anim: '_meta' }) || null);
const sabre = (F, e) => (atlasMeta(F, e) || {}).sabre || { hit: {}, trails: {}, frames: [], down: 30 };
function setBox(e) {
  if (e.hidden) { e.box[0] = -9999; e.box[1] = -9999; e.box[2] = 1; e.box[3] = 1; return; }
  const h = e.anim === 'crouch' || e.anim === 'slash_crouch' ? 34 : 54; e.box[0] = e.x - 7; e.box[1] = e.y - h; e.box[2] = 14; e.box[3] = h;
}
function slash(e, F, after = 0) { const st = !e.ground ? 'air' : e.anim === 'crouch' || F.p.state === 'crouch' ? 'crouch' : 'stand'; go(e, F, 'slash', 'slash_' + st); e.hitOnce = false; e.swished = false; e.after = after; }
function pick(e, F, ad, P2, k) {
  const opts = P2 ? (ad < 200 ? ['lunge', 'plunge', 'glass', 'shards'] : ['glass', 'shards', 'plunge', 'lunge']) : ad < 220 ? ['lunge', 'shards', 'glass'] : ['shards', 'glass', 'glass'];
  let c = opts[F.irnd(0, opts.length - 1)]; if (e.last[0] === c) c = opts[(opts.indexOf(c) + 1) % opts.length];
  if (e.force) { c = e.force; e.force = null; }   // a test can ask for one
  e.last.unshift(c); e.last.length = 2; F.face(e);
  if (c === 'lunge') { go(e, F, 'lungeWind', 'crouch'); e.hold = Math.round(TELL.lunge * k); F.sfx('swing'); }
  else if (c === 'shards') { go(e, F, 'shards', 'cast'); e.hold = Math.round(TELL.shards * k); const n = P2 ? 8 : 6; e.ring = Array.from({ length: n }, (_, i) => ({ a: (i / n) * Math.PI * 2, r: 46 })); F.sfx('cast'); }
  else if (c === 'glass') { const m = [...e.mirrors].filter((q) => q.state < 4).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; e.inside = m; go(e, F, 'toGlass'); }
  else { const p = F.p; F.jump(e, 7.4, F.clamp((p.x - e.x) / 30, -4, 4)); go(e, F, 'rise', 'jump'); F.sfx('jump'); }
}
// an echo of it running out of the second glass: it cuts as hard, and is gone at the end of its run
function echo(e, F, m) {
  const p = F.p, d = Math.sign(p.x - m.x) || 1;
  F.spawnFx('burst', m.x, m.y - 40);
  F.shoot(e, { x: m.x, y: m.y - 27, vx: d * 6.4, vy: 0, r: 14, dmg: F.st(e).atk, ghost: true, pierce: true, life: 30, d,
    think: (s) => { s.vx *= 0.985; },
    draw: (ctx, s, sx, sy, F2) => F2.drawFrame(ctx, s, 'p_dash_1', sx, sy + 27, s.d < 0, null),
    onEnd: (s, F2) => F2.spawnFx('burst', s.x, s.y) });
}
function drawShard(ctx, s, sx, sy, F) { const a = Math.round(Math.atan2(s.vy, s.vx) / (Math.PI / 8)); F.drawFrame(ctx, s, 'shard_' + (((a % 16) + 16) % 16), sx, sy, false, null); }

// ---- the scarf: two tails from the knot at its throat, hard pixels, trailing behind it
function tails(e, F) {
  const an = F.an(e); if (!an || !an.sc) return; const i = F.frame(e), sc = an.sc[i] || [0, -44];
  const ax = e.x + sc[0] * e.face, ay = e.y + sc[1], wind = -e.face * 0.35 - (e.vx || 0) * 0.25;
  e.tails.forEach((T, j) => {
    T[0].x = ax - e.face * j; T[0].y = ay + j * 2;
    for (let n = 1; n < T.length; n++) {
      const q = T[n], vx = (q.x - q.px) * 0.82, vy = (q.y - q.py) * 0.82; q.px = q.x; q.py = q.y; q.x += vx + wind + Math.sin(e.t * 0.12 + n + j * 2) * 0.12; q.y += vy + 0.22;
      const a = T[n - 1], dx = q.x - a.x, dy = q.y - a.y, d = Math.hypot(dx, dy) || 1, L = 3.6; if (d > L) { q.x = a.x + (dx / d) * L; q.y = a.y + (dy / d) * L; }
    }
  });
}
function drawTails(ctx, e, cx, cy, meta) {
  if (!meta || !meta.scarf) return; const S = meta.scarf, W = [[3, 3, 3, 2, 2, 1], [2, 2, 2, 2, 1, 1]];
  for (let pass = 0; pass < 2; pass++) e.tails.forEach((T, j) => {
    for (let n = 0; n < T.length; n++) { const w = W[j][n], x = Math.round(T[n].x - cx - w / 2), y = Math.round(T[n].y - cy - w / 2);
      if (pass === 0) { ctx.fillStyle = meta.ink; ctx.fillRect(x - 1, y - 1, w + 2, w + 2); }
      else { ctx.fillStyle = S[j ? 1 : 2]; ctx.fillRect(x, y, w, w); if (w > 1) { ctx.fillStyle = S[j ? 2 : 3]; ctx.fillRect(x, y, w, 1); } } }
  });
}
