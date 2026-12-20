// The boss of mirrors: The Reflection. Art: tools/art/bosses/mirrors.mjs -> atlas boss_mirrors.
// A boss module: see the contract at the top of src/bosses/index.js.
//
// Lord Straker as the glass sees him, stepped out of it: his size, his coat, his scarf, a shadow sabre, red eyes. It is
// a mirror first: between its own attacks it stands where his reflection would stand across the middle of the gallery,
// running when he runs, jumping when he jumps, ducking when he ducks and stepping back when he dodges. He meets it at the
// glass: a man on his feet cannot walk through it (he is held at its edge, on his side), only jump over it.
//   THE ANSWER (its own). It is glass: a blow bites a tenth (a grey number, a chip of silver, no flash). But a blow of his
//              own blade that meets the glass is given back to him: a glint runs up its sabre (the beat), and 20 ticks later
//              (15 from half life) it cuts with the same swing (standing, low, or in the air, as he swung) at the place where
//              he stood when his blade met it (it steps in to reach it). If that cut meets no one because he stepped back or
//              dashed out of it (a dash, or more than 16 px from where he stood), it is caught in the glass: its cut carries
//              it a step on, it reels with its arm flung wide, and for 72 ticks (58 from half life) his blade bites in full,
//              with the flash and the blood, and it resists nothing. A man still standing there takes the cut. A cut that
//              misses a man who stood his ground (out of its reach, or on a ledge it cannot reach), or a man in the air (a hop
//              is not a read), is no catch, nor is one that missed because something else had already struck him away. Only
//              his own swung blade is given back: a spell, a thrown or shot weapon or a familiar's blow never is, and while it
//              is caught they bite half.
//   Lunge      it drops low with a glint on the steel, 20 ticks, then runs in low along the floor and cuts at the end of its
//              run. Jump it as it comes: it cuts the air behind him.
//   Shards     it raises a hand and splinters of mirror gather in an arch over the place he stands, closing in for 36 ticks;
//              then they fly one by one (every 10 ticks, 8 from half life) straight in at that place and shatter there.
//              Walk out from under the arch, or stay and cut them out of the air.
//   The glass  it walks into one of the standing mirrors and is gone. Then the mirror nearest him lights with its shape in
//              the glass (36 ticks, 27 from half life), and it bursts out low along the floor at him, as far as the wall,
//              and cuts. Be away from the lit mirror, or jump it as it comes.
//   Plunge     (from half life, and at any time for a man up on a ledge) it runs in under him, leaps to hang 64 px over his
//              feet with the sabre pointing down (20 ticks, 15 from half life), then drops at him, steering for him and through
//              any ledge above his feet; it lands low, the blade back, a glint (12 ticks), and cuts round it from its own feet.
//              Step out from under it and out of the sabre's reach.
// Up to half life it stands where his reflection would stand across the middle of the gallery; at half life it raises its
// hand and every mirror cracks, and from then on it is out of the glass for good: it stalks him at a sword's length on its
// own side of him (holding still while the house's guard is up), its blow comes back sooner and stands caught less long,
// its moves come quicker, and:
//   Two glasses  two mirrors light at once; the one with red eyes in it is the Reflection, the other an echo of it that
//              runs out all the same and cuts as hard. Watch both.
// It does not hurt by touch. It starts nothing while a shard or an echo of its own is in the air, while a blow is being
// given back, or while the house's guard (Silver backing: it sets its feet, the pose `land`) is up. The guard rises only
// while it mirrors him and he stands off a sword's length (a man who hangs back is answered; one who plays the glass is
// not), and it waits two seconds after it has been caught. Its weakness (slash, holy) counts a quarter more (both at once
// three tenths), its resistance (dark) a fifth less, but not while it is caught.
// Numbers at the gallery's depth (16: hp 1855, atk 73) against the hero there (172 life, 27 armour): the cut it gives back
// 15, the lunge, the burst, the echo and the cut at the end of a run 18, a shard 10, the plunge 21, the cut round its
// landing 15, a token of the house's volley 13; no five of them end him. His practice sword (a slash) bites about 6 on
// the glass and about 57 on the caught Reflection (about three blows a catch), so the fight is about eleven catches.
const TELL = { lunge: 20, shards: 36, glass: 36, plunge: 20, cut: 12 };
const LAG = [20, 15];           // ticks from his blade meeting the glass to the cut it gives back (phase one, two)
const CAUGHT = [72, 58];        // ticks it stands caught (phase one, two)
const GLASS = 1 / 10, OPEN = 1, SOFT = 1 / 2;   // what a blow bites on the glass; his own blade on the caught Reflection; anything else on it
const WEAK = ['holy', 'slash'], RESIST = ['dark'];
const DMG = { copy: 0.58, cut: 0.62, lunge: 0.62, burst: 0.62, echo: 0.62, shard: 0.5, dive: 0.66, land: 0.58 };   // of its attack
const SILVER = ['#46628a', '#7896b4', '#b4d0e0', '#e6f4f4'];
const SP = 2.2;

export default {
  area: 'mirrors', id: 'mirrors', name: 'The Reflection',
  hp: 175, atk: 15, def: 2, xp: 500, gold: [90, 150], w: 7, h: 54, touch: 0,
  weak: WEAK, resist: RESIST,

  // ---- the gallery: ledges in mirrored pairs up both sides, one over the middle where the room is tall enough
  arena(r, A) {
    const F0 = A.floor, W = A.W, L = (x0, w, y) => { A.plat(x0, x0 + w, y); A.plat(W - 1 - x0 - w, W - 1 - x0, y); };
    L(Math.round(W * 0.2), 5, F0 - 4);
    L(Math.round(W * 0.32), 5, F0 - 8);
    if (F0 - 12 - 5 >= 1) A.plat(Math.round(W / 2) - 4, Math.round(W / 2) + 3, F0 - 12);
    if (F0 - 16 - 5 >= 1) L(Math.round(W * 0.32), 5, F0 - 16);   // the top pair, a jump up from the middle ledge
  },

  init(e, F) {
    const rw = F.G.rw; e.floor = e.y; e.face = -1; e.phase = 1; e.state = 'echo'; e.cd = 150; e.last = []; e.shots = 0;
    e.mirrors = [0.17, 0.39, 0.61, 0.83].map((f) => ({ x: Math.round(rw * f), y: e.y, state: 0, lit: 0, who: null }));
    e.tails = [0, 1].map(() => Array.from({ length: 6 }, () => ({ x: e.x, y: e.y - 40, px: e.x, py: e.y - 40 })));
    e.box = [e.x - 7, e.y - 54, 14, 54]; e.ring = []; e.bits = []; e.cp = null; e.caughtN = 0; e.chips = 0; e.pside = 0; e.rc = { x: e.x, y: e.y - 30 };
  },

  // the glass bites a tenth; caught, his own blade bites in full (anything else half). His weapon counts in a narrow spread
  incoming(e, raw, a) {
    if (!raw) return 0;
    let m = 1;   // (no weapon kind is in its tables: the blow's class and element are all the core weighed)
    for (const t of [a.cls, a.el]) if (t) m *= WEAK.includes(t) ? 1.5 : RESIST.includes(t) ? 0.5 : 1;
    const want = m >= 2 ? 1.3 : m > 1 ? 1.25 : m < 1 ? (open(e) ? 1 : 0.8) : 1;   // the narrow spread (the core gave it m); caught, it resists nothing
    return Math.max(1, Math.round(raw * (want / m) * (open(e) ? (own(a) ? OPEN : SOFT) : GLASS)));
  },
  hit(e, dmg, a, F) {
    if (open(e)) return true;   // caught: it bites (incoming), with the flash
    if (own(a)) beat(e, F, a);   // his own blade on the glass: it will give it back
    if (e.hp <= dmg) return true;
    // the glass: a grey number where the blade met it, a chip of silver, no flash
    e.flash = 0; e.hp -= dmg; e.chips++;
    if (!a.quiet) { const b = e.box, hx = F.clamp(F.p.x + F.p.face * 20, b[0] + 2, b[0] + b[2] - 2), hy = F.clamp(F.p.y - 36, b[1] + 6, b[1] + b[3] - 4); F.number(hx, hy - 6, dmg, '#8f98b5'); F.debris(hx, hy, 2, SILVER); }
    return false;
  },

  think(e, F) {
    const p = F.p, dx = F.dx(e), ad = Math.abs(dx), P2 = e.phase === 2, k = P2 ? 0.75 : 1, G = F.G, sab = sabre(F, e);
    setBox(e); tails(e, F); glassEdge(e, F); unwedge(F);
    for (const m of e.mirrors) if (m.lit > 0) m.lit--;
    if (e.cp) watch(e, F);
    if (e.cd > 0 && /^(echo|slash|caught)$/.test(e.state)) e.cd--;
    // half life: it raises its hand and the mirrors crack
    if (e.phase === 1 && e.hp <= e.hpMax / 2 && !e.hidden && e.ground && (e.state === 'echo' || e.state === 'recover') && !e.cp) {
      e.phase = 2; go(e, F, 'scream', 'cast'); e.hold = 50; F.sfx('groan'); F.shake(8); e.ring.length = 0;
      for (const m of e.mirrors) { m.state = 2; F.debris(m.x, m.y - 50, 6, ['#7896b4', '#b4d0e0', '#e6f4f4']); }
      F.sfx('hit'); return;
    }
    switch (e.state) {
      // ---- the mirror: where his reflection would stand; while it gives a blow back, where it can reach the place he stood
      case 'echo': {
        const sp = e.cp ? 3 : P2 ? 2.6 : SP;
        // phase one: across the middle from him; phase two (out of the glass for good): at a sword's length on its own side of him
        let tx = P2 ? (e.counterArt ? e.x : stalk(e, F)) : F.clamp(G.rw - p.x, 60, G.rw - 60);   // (it holds still while the house's guard and volley are up)
        if (e.cp) { const s = Math.sign(e.cp.x - e.x) || e.face; tx = Math.abs(e.cp.x - e.x) > 48 ? e.cp.x - s * 44 : e.x; }
        const d = tx - e.x;
        if (p.state === 'dash' && e.ground && !e.dashT && !e.cp) { e.dashT = 14; e.rv = F.dx(e) > 0 ? -5 : 5; F.anim(e, 'dash', true); }
        if (e.dashT > 0) { e.dashT--; const nx = e.x + e.rv; if (nx > 40 && nx < G.rw - 40 && !F.wallAt(nx, e.y, 7, 40)) e.x = nx; e.rv *= 0.9; }
        else if (e.ground) {
          if (Math.abs(d) > (e.cp ? 2 : 6)) { e.face = Math.sign(d); F.walk(e, Math.min(Math.abs(d), sp)); F.anim(e, 'run'); }
          else { F.face(e); F.anim(e, p.state === 'crouch' && !e.cp ? 'crouch' : 'idle'); }
          if (e.cp) e.face = Math.sign(e.cp.x - e.x) || e.face;
        } else { e.vx = F.clamp(d * 0.08, -sp, sp); F.anim(e, e.vy < -1 ? 'jump' : e.vy < 1.5 ? 'apex' : 'fall'); }
        // he jumps: it jumps
        if (e.pg && !p.onGround && p.vy < -2 && e.ground) e.jq = 5;
        e.pg = p.onGround;
        if (e.jq > 0 && --e.jq === 0 && e.ground) { F.jump(e, 5.8, 0); F.sfx('jump'); }
        // the blow given back: phase one, the same swing where it stands, a beat late; phase two, through the glass after him
        if (e.cp && ++e.cp.t >= LAG[P2 ? 1 : 0]) { e.face = Math.sign(e.cp.x - e.x) || e.face; slash(e, F, 0, !e.ground ? 'air' : e.cp.st === 'crouch' ? 'crouch' : 'stand'); break; }
        if (e.cd <= 0 && e.ground && !e.dashT && !e.cp && !busy(e, F)) pick(e, F, ad, P2, k);
        break;
      }
      case 'slash': {
        const an = e.anim, i = F.frame(e), h0 = sab.hit[an] && sab.hit[an][i], h = h0 && e.cutK === 'land' && !e.cp ? [0, h0[1], h0[0] + h0[2], h0[3]] : h0;   // (the cut round its landing reaches from its own feet)
        if (h && !e.hitOnce && F.strike(e, h, blow(e, F, e.cp ? 'copy' : e.cutK))) { e.hitOnce = true; if (e.cp) e.cp.touched = true; }
        if (h && e.cp && !p.onGround) e.cp.air = true;   // (a man in the air has not stepped out of it)
        if (i === 2 && !e.swished) { e.swished = true; F.sfx('swing'); }
        if (F.done(e) || (an === 'slash_air' && e.ground && e.at > 4)) { if (e.cp) settle(e, F); else back(e, F, e.after || 0); }
        break;
      }
      // ---- caught in the glass: its cut met no one; it reels, open
      case 'caught': if (e.at < 10) { const nx = e.x + e.face * 2.4; if (nx > 30 && nx < G.rw - 30 && !F.wallAt(nx, e.y, 7, 40)) e.x = nx; }   // its cut carries it on a step into the place he stood
        if (--e.hold <= 0) { e.replyAt = Math.max(e.replyAt || 0, e.t + 120); back(e, F, 0); if (e.cd <= 0 && !busy(e, F)) pick(e, F, ad, P2, k); } break;
      // ---- the lunge: low and still (the tell), then the run and the cut at the end of it
      case 'lungeWind': F.face(e); if (--e.hold <= 0) { go(e, F, 'lunge', 'dash'); e.rv = e.face * 6.2; e.lt = 0; e.hitOnce = false; F.sfx('dash'); } break;
      case 'lunge': {
        e.lt++; const nx = e.x + e.rv; if (nx > 30 && nx < G.rw - 30 && !F.wallAt(nx, e.y, 7, 40)) e.x = nx; e.rv *= 0.95;   // (its own speed: the core stops e.vx on the floor)
        if (e.lt % 3 === 0) F.spawnFx('dust', e.x - e.face * 6, e.y, { front: false });
        const ahead = (p.x - e.x) * e.face, close = ahead > 0 && ahead < 30 && p.onGround && Math.abs(p.y - e.y) < 20;
        if (e.lt >= 16 || close || nx <= 30 || nx >= G.rw - 30) { e.rv = 0; slash(e, F, P2 ? 16 : 24, 'stand', 'lunge'); }
        break;
      }
      // ---- the shards: an arch of them gathering over him (the tell), then loosed at him one at a time
      case 'shards': {
        e.hold--;
        for (const s of e.ring) s.r = Math.max(28, s.r - 1.1);
        // one at a time, each straight in at the place he stood (where the arch closes), and shattering there
        if (e.hold <= 0 && --e.loose <= 0 && e.ring.length) {
          e.loose = P2 ? 8 : 10;
          const s = e.ring.shift(), sx = e.rc.x + Math.cos(s.a) * s.r, sy = e.rc.y + Math.sin(s.a) * s.r, v = P2 ? 4.2 : 3.6;
          F.shoot(e, { x: sx, y: sy, vx: -Math.cos(s.a) * v, vy: -Math.sin(s.a) * v, r: 4, dmg: blow(e, F, 'shard'), parry: true, ghost: true, life: Math.ceil(s.r / v) + 2, draw: drawShard, onEnd: (q, F2) => F2.spawnFx('spark', q.x, q.y) });
          F.sfx('shot');
        }
        if (e.hold <= 0 && !e.ring.length) back(e, F, 20);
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
        const seen = (o) => o.x > G.cam.x + 24 && o.x < G.cam.x + G.ww - 24, em = by.slice(1).find(seen);
        if (P2 && em) { e.echoM = em; em.lit = m.lit; em.who = 'echo'; } else e.echoM = null;
        go(e, F, 'emerge'); e.hold = m.lit;
      } break;
      case 'emerge': if (--e.hold <= 0) {
        const m = e.out; e.hidden = false; e.harmless = false; e.x = m.x; e.y = m.y; e.face = Math.sign(p.x - m.x) || 1;
        go(e, F, 'burst', 'dash'); e.rv = e.face * 6.4; e.lt = 0; e.hitOnce = false; F.sfx('dash'); F.shake(4); F.spawnFx('burst', m.x, m.y - 40);
        if (e.echoM) echo(e, F, e.echoM);
      } break;
      case 'burst': {
        e.lt++; const nx = e.x + e.rv; if (nx > 20 && nx < G.rw - 20) e.x = nx;
        if (!e.hitOnce && F.strike(e, [-12, -44, 24, 44], blow(e, F, 'burst'))) e.hitOnce = true;
        if (e.lt % 3 === 0) F.spawnFx('dust', e.x - e.face * 6, e.y, { front: false });
        const ahead = (p.x - e.x) * e.face;
        if (e.lt >= 34 || nx <= 20 || nx >= G.rw - 20 || (ahead > 0 && ahead < 30 && p.onGround)) { e.rv = 0; const hit = e.hitOnce; slash(e, F, P2 ? 14 : 24, 'stand', 'cut'); e.hitOnce = hit; }
        break;
      }
      // ---- the plunge (from half life, or a man up a ledge): up over him, hanging with the blade down (the tell), down on him, and the cut round it
      // ---- the plunge: it runs in under him, leaps, hangs over him with the sabre down, drops, and cuts round its landing
      case 'approach': { const d = p.x - e.x; e.face = Math.sign(d) || e.face; if (Math.abs(d) > 40 && --e.hold > 0 && e.ground) { F.walk(e, Math.min(Math.abs(d), 4)); F.anim(e, 'run'); } else if (e.ground) leap(e, F); break; }
      case 'rise': F.anim(e, e.vy < -1 ? 'jump' : 'apex'); if (e.vy >= -0.5) { go(e, F, 'hover', 'apex'); e.hang = true; e.vy = 0; e.vx = 0; e.hold = Math.round(TELL.plunge * k); F.sfx('swingHeavy'); } break;
      case 'hover': { e.x += F.clamp(p.x - e.x, -0.6, 0.6); if (--e.hold <= 0) { go(e, F, 'dive', 'fall'); e.hang = false; e.vy = 9; e.hitOnce = false; } break; }
      case 'dive': {   // at him, not at his ledge: it steers for him and drops through any floor above his feet
        e.vx = F.clamp((p.x - e.x) * 0.2, -3, 3); if (e.y < p.y - 6) e.dropT = G.tick + 2;
        if (!e.hitOnce && F.strike(e, [-9, -54, 18, 76], blow(e, F, 'dive'))) e.hitOnce = true;
        if (e.ground) { e.vx = 0; e.dropT = 0; go(e, F, 'landCut', 'slash_crouch'); e.hold = TELL.cut; F.shake(8); F.sfx('thud'); F.face(e); F.telegraph(e, 'glint', TELL.cut, { hold: false, tip: [0, -32, 56, 16] }); F.debris(e.x, e.y - 4, 6, SILVER); }
        break;
      }
      case 'landCut': if (--e.hold > 0) { e.at = 0; F.face(e); } else slash(e, F, 26, 'crouch', 'land'); break;
      case 'scream': if (--e.hold <= 0) back(e, F, 20); break;
      case 'recover': F.face(e); F.anim(e, 'idle'); if (--e.hold <= 0) back(e, F, 0); break;
    }
  },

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
    // the arch of shards over him (world-fixed where he stood)
    for (const s of e.ring) { const k = ((Math.round((s.a + Math.PI / 2) / (Math.PI / 8)) % 16) + 16) % 16; F.drawFrame(ctx, e, 'shard_' + k, e.rc.x + Math.cos(s.a) * s.r - cx, e.rc.y + Math.sin(s.a) * s.r - cy, false, null); }
    if (e.hidden) return;
    if (e.crack !== undefined) { F.drawFrame(ctx, e, 'crack_' + e.crack, sx, sy, e.face < 0, null); return; }
    drawTails(ctx, e, cx, cy, meta);
    F.drawAnim(ctx, e, sx, sy);
    // the sabre: its smear, and the blade at the angle the frame holds it
    const sab = meta && meta.sabre, an = F.an(e), i = F.frame(e); if (!sab || !an) return;
    const tr = sab.trails[e.anim] && sab.trails[e.anim][i]; if (tr) F.drawFrame(ctx, e, tr, sx, sy, e.face < 0, null);
    let wa = an.wm ? an.wm[i] : -1; if (e.state === 'hover' || e.state === 'dive') wa = sab.down;
    if (wa >= 0 && an.hd) F.drawFrame(ctx, e, sab.frames[wa], sx + an.hd[i][0] * e.face, sy + an.hd[i][1], e.face < 0);
  },

  die(e, F) {
    e.state = 'death'; e.dt = 0; e.hidden = false; e.hang = false; e.ring.length = 0; e.cp = null; F.anim(e, 'hurt', true);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    return true;
  },
  // its death: it reels, cracks run through it and widen, and it bursts into glass; every mirror in the gallery bursts with it
  dieThink(e, F) {
    e.dt++; tails(e, F); unwedge(F);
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
const own = (a) => !a.quiet && !a.soft && !a.echo && !a.fam && !a.projectile && a.cls !== 'throw' && a.cls !== 'shoot';   // his own swung blade
const open = (e) => e.state === 'caught';
function go(e, F, state, anim) { e.state = state; if (anim) F.anim(e, anim, true); }
function back(e, F, n) { if (n > 0) { e.state = 'recover'; e.hold = n; return; } e.state = 'echo'; }
// a blow's weight (of its attack)
const blow = (e, F, k) => Math.round(F.st(e).atk * (DMG[k] || DMG.cut));
// the atlas-wide data (the sabre, the mirrors' glass, the scarf ramp), kept under the boss's kind as '_meta'
const atlasMeta = (F, e) => e.meta || (e.meta = F.an({ atlas: e.atlas, kind: e.kind, anim: '_meta' }) || null);
const sabre = (F, e) => (atlasMeta(F, e) || {}).sabre || { hit: {}, trails: {}, frames: [], down: 30 };
function setBox(e) {
  if (e.hidden) { e.box[0] = -9999; e.box[1] = -9999; e.box[2] = 1; e.box[3] = 1; return; }
  const h = e.anim === 'crouch' || e.anim === 'slash_crouch' ? 34 : 54; e.box[0] = e.x - 7; e.box[1] = e.y - h; e.box[2] = 14; e.box[3] = h;
}
function slash(e, F, after = 0, st = 'stand', k = 'cut') { go(e, F, 'slash', 'slash_' + st); e.hitOnce = false; e.swished = false; e.after = after; e.cutK = k; }
// his own blade has met the glass: the beat. It will give the blow back (a glint runs up its sabre)
function beat(e, F, a) {
  if (e.cp || e.state !== 'echo' || e.hidden || e.cd <= 0 || busy(e, F)) return;   // (about to start a move of its own, the house's guard or volley up, or a shard of its own in the air: it gives nothing back)
  const p = F.p; e.cp = { atk: a, x: p.x, y: p.y, st: a.stance || 'stand', t: 0, hp: F.G.save.hp, touched: false, hurt: false }; e.jq = 0;
  e.beats = (e.beats || 0) + 1;
  F.telegraph(e, 'glint', LAG[e.phase === 2 ? 1 : 0], { hold: false, tip: [15, -40, 44, 16] });
}
// while it gives a blow back: was he struck away by anything in the meantime (then a miss is no catch)?
// and did he step out of it (a dash, or more than 16 px from where he stood)? A man who stood his ground is no catch
function watch(e, F) {
  const p = F.p, c = e.cp; if (p.state === 'hurt' || p.state === 'flinch' || F.G.save.hp < c.hp) c.hurt = true;
  if (p.state === 'dash') c.dashed = true; c.far = Math.max(c.far || 0, Math.abs(p.x - c.x));
}
// the blow given back is over: if it met no one, it is caught
function settle(e, F) {
  const c = e.cp; e.cp = null;
  if (c.touched || c.hurt || c.air || F.p.dead || !(c.dashed || c.far > 16)) { back(e, F, e.phase === 2 ? 14 : 8); return; }
  go(e, F, 'caught', 'hurt'); e.hold = CAUGHT[e.phase === 2 ? 1 : 0]; e.caughtN++; e.flash = 0;
  F.sfx('hit'); F.shake(3); F.debris(e.x - e.face * 4, e.y - 40, 8, SILVER);
}
// phase two: it keeps at a sword's length from him on its own side, following when he draws off (it does not give ground)
function stalk(e, F) {
  const p = F.p, s = Math.sign(e.x - p.x) || -p.face, d = Math.abs(e.x - p.x);
  return F.clamp(d > 52 ? p.x + s * 40 : e.x, 40, F.G.rw - 40);
}
// one thing at a time: none of its own shards or echoes in the air, no guard of the house's up
const busy = (e, F) => !!e.counterArt || e.ring.length > 0 || (F.G.foeShots || []).some((s) => s.from === e && !s.dead && !s.token);
function pick(e, F, ad, P2, k) {
  const p = F.p, up = p.onGround ? e.floor - p.y : 0;   // how far up a ledge he stands (a man in the air is read from the floor)
  const opts = up > 30 ? ['shards', 'plunge']
    : P2 ? (ad < 200 ? ['plunge', 'lunge', 'glass', 'shards'] : ['glass', 'shards', 'glass', 'plunge'])
    : ad < 220 ? ['lunge', 'shards', 'glass'] : ['shards', 'glass', 'glass'];
  let c = opts[F.irnd(0, opts.length - 1)]; if (e.last[0] === c && opts.length > 1) c = opts[(opts.indexOf(c) + 1) % opts.length];
  if (e.force) { c = e.force; e.force = null; }   // a test can ask for one
  e.last.unshift(c); e.last.length = 2; F.face(e); e.cd = P2 ? F.irnd(60, 100) : F.irnd(90, 140);   // (the gap after it: counted while it mirrors him, gives a blow back or stands caught)
  if (c === 'lunge') { go(e, F, 'lungeWind', 'crouch'); e.hold = TELL.lunge; F.telegraph(e, 'glint', e.hold, { hold: false, tip: [12, -24, 30, 16] }); }
  else if (c === 'shards') {
    go(e, F, 'shards', 'cast'); e.hold = TELL.shards; e.loose = 0; const n = P2 ? 8 : 6;
    e.rc = { x: F.clamp(p.x, 70, F.G.rw - 70), y: p.y - 30 };
    e.ring = Array.from({ length: n }, (_, i) => ({ a: Math.PI * (1.08 + (0.84 * i) / (n - 1)), r: 68 })); F.sfx('cast');
  }
  else if (c === 'glass') { const m = [...e.mirrors].filter((q) => q.state < 4).sort((a, b) => Math.abs(a.x - e.x) - Math.abs(b.x - e.x))[0]; e.inside = m; go(e, F, 'toGlass'); }
  else { if (Math.abs(p.x - e.x) > 90) { go(e, F, 'approach', 'run'); e.hold = 200; } else leap(e, F); }   // the plunge: from under him
}
// the plunge's leap: it tops out over him (over the ledge he stands on, if he stands on one)
function leap(e, F) {
  const p = F.p, v = F.clamp(Math.sqrt(0.5 * Math.max(0, e.y - p.y + 64)), 7.4, 12.6);   // (to 64 px over his feet, from where it stands)
  F.jump(e, v, F.clamp((p.x - e.x) / (v / 0.25), -4, 4)); go(e, F, 'rise', 'jump'); F.sfx('jump');
}
// an echo of it running out of the second glass: it cuts as hard, and is gone at the end of its run
function echo(e, F, m) {
  const p = F.p, d = Math.sign(p.x - m.x) || 1;
  F.spawnFx('burst', m.x, m.y - 40);
  F.shoot(e, { x: m.x, y: m.y - 27, vx: d * 6.4, vy: 0, r: 14, dmg: blow(e, F, 'echo'), ghost: true, pierce: true, life: 30, d,
    think: (s) => { s.vx *= 0.985; },
    draw: (ctx, s, sx, sy, F2) => F2.drawFrame(ctx, s, 'p_dash_1', sx, sy + 27, s.d < 0, null),
    onEnd: (s, F2) => F2.spawnFx('burst', s.x, s.y) });
}
function drawShard(ctx, s, sx, sy, F) { const a = Math.round(Math.atan2(s.vy, s.vx) / (Math.PI / 8)); F.drawFrame(ctx, s, 'shard_' + (((a % 16) + 16) % 16), sx, sy, false, null); }
// the glass between them: a man on his feet is held at its edge, on his own side (a jump carries him over it)
function glassEdge(e, F) {
  const p = F.p, d = p.x - e.x; if (e.hidden || p.dead || /^(lunge|burst|dive|rise|hover|toGlass|inside|emerge)$/.test(e.state)) { e.pside = 0; return; }
  if (!p.onGround || Math.abs(p.y - e.y) > 20) { if (d) e.pside = Math.sign(d); return; }
  if (Math.abs(d) >= 16) { e.pside = Math.sign(d); return; }
  const s = e.pside || Math.sign(d) || -e.face, nx = e.x + s * 16; if (!F.wallAt(nx, p.y, 6, 22)) p.x = nx;
}
// knock-back can push the lowest pixels of him into stone: put him clear while it lives
function unwedge(F) { const p = F.p; if (p.dead || !F.wallAt(p.x, p.y, 6, 22)) return; for (let d = 1; d <= 40; d++) for (const s of [-1, 1]) if (!F.wallAt(p.x + s * d, p.y, 6, 22)) { p.x += s * d; return; } }

// ---- the scarf: two tails from the knot at its throat, hard pixels, trailing behind it
function tails(e, F) {
  const an = F.an(e); if (!an || !an.sc) return; const i = F.frame(e), sc = an.sc[i] || [0, -44];
  const ax = e.x + sc[0] * e.face, ay = e.y + sc[1], wind = -e.face * 0.35 - (e.vx || (e.dashT > 0 || /^(lunge|burst)$/.test(e.state) ? e.rv : 0) || 0) * 0.25;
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
