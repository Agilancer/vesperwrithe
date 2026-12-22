// The Marble Warden (art: tools/art/bosses/cloister.mjs, atlas boss_cloister). The knight-saint of the cloister garth,
// a marble statue on a plinth in the middle of the arena, praying over his greatsword, until the portcullis falls; then he
// strides to the plinth's edge and steps down onto bent knees. He is the first lord most come to, and he teaches the
// castle's language one word at a time; every word has its answer.
//   stone    he is a mass of marble: a man on his feet cannot walk or dash through him (he is put back out to the side he
//            came from); only a slide goes under the knee or between the feet. A blow that does not find him off balance
//            glances: a quarter of it, a spark, a grey number, a short stop, the blade thrown back. Every opening is marked
//            by one cue, dust out of his seams: the stuck cleave, the end of each swing (sweep, reap, thrust, landing), the
//            reel, the stoop, the long wait for the nimbus, the rise from a spent vow
//   cleave   the sword heaved up past his shoulder and cocked back high over his head, the face clear under the arms
//            (held: the tell), then brought over into the floor ahead: a run of marble splinters bursts up along the
//            floor away from him (jump them). The blade bites and sticks in a lip of broken flags, and he has to lever it
//            free: punish him then
//   sweep    the hips turn away and the sword goes back past his hip, then is held LEVEL at his shoulder: it is swung
//            flat across at a standing man's chest and carried on over (crouch or slide under it, or be out of reach)
//   reap     the same turn, but the sword is trailed LOW, its point riding on the floor behind him, and he sinks: it is
//            swung across at the shins (jump it). The sweep and the reap share their first beat: read the held blade.
//            Both start from the blade held behind him, so both cut a man standing at his back as well (on purpose:
//            the blade drawn back behind him is the warning)
//   leap     down into a crouch, up and over: rising with the sword over his head, the grip turned over at the top,
//            falling point-down; his shadow on the floor shows where he will come down: be somewhere else. The point goes
//            into the flags and he is slow to haul it out
//   stamp    a man at his feet: he lifts the foot high (held: the tell) and brings the whole of him down on it, and the marble
//            splinters run out both ways along the floor (jump as it falls)
//   the vow  the house's Marble vow is his vigil. He sets the point in the floor before his knee, kneels behind the sword
//            with both hands on its pommel and is the statue again, the vow's seal over his hands. From in front a blow
//            rings off the stone (the seal takes the first) and is answered: he comes up off the knee drawing the sword
//            back (riposteUp, 8 ticks), holds it (12, cracked 10) and drives it out the length of three men at a standing
//            man's chest (crouch or slide under it). From BEHIND (slide under him to get there) a blow breaks the vow and
//            him: he is thrown forward over the sword, open for a long moment. Left alone the vow is spent: its special
//            flies (.9 of his blow, src/bosses/responses.js: Broken halo, two gilt rays flung at him that come back; Stone
//            litany, three shards rise out of the floor where he stands and to both sides of it, marked first; a blade
//            knocks either out of the air), and he rises. He swears it no sooner than eight seconds after the last vow
//            ended (VOW), or six (PRESSED) when struck three times in quick succession
// At three fifths of his life (CRACK) the stone splits along veins of gold (a held rupture: the seams run wider over two
// beats, then the stone is split through and his eyes open); he always cracks before he falls. (The house layer switches
// its own lead at half his life, src/bosses/responses.js: from three fifths down to half, cracked, his vow's volley
// still gets the whole lord's longer warning, 49 ticks rather than 41.) He is quicker, the sweep is followed at once by the reap (high, then low),
// his first move cracked is the nimbus, and:
//   nimbus   he takes the corona (a gilt wheel of blades, the garth's candles alight on it) from behind his head and sends it spinning flat across the cloister at chest
//            height; it comes back to his hand. Crouch or slide under it, both ways. A blow that meets it in the air
//            strikes it down: it lies ringing on the flags, and he, bare-headed, reels and strides to it and stoops for it,
//            cutting down (sweep or reap) whoever stands between; a blow on it where it lies knocks it skidding further off
//            (once). Left on the flags too long (BARE) it rises and flies back to him. Until it is back every blow bites
//            half as deep again, and he cannot swear the vow
//   bowl     the same reach for the nimbus, but he sinks and draws it down behind his heel, and bowls it burning along the floor
//            and back (jump it, both ways): high or low is read in where he holds it. Everything else about it is the throw's
//   mending  cracked, a vow left to be spent also runs gold into his seams: he takes back a twentieth of his life (shown).
//            Break it from behind, or take his nimbus first
// Dying: he goes down on one knee on his planted sword, the nimbus drops from behind his head and rings on the flags, and
// the marble gives way (his fluid is silver: the burst and the chips; the nimbus breaks to gilt).
// The arena: the cloister's arcade along the back wall, saints in it, and ledges climbing from both ends in steps of
// four rows, a pair more for every storey's worth of height (the middle of the floor is left open for his leap).
const T = 16, MARBLE = ['#25253e', '#393a56', '#6f758c', '#9198aa', '#b8bec8', '#dfe1dc'], GOLD = ['#a8721c', '#d9a633', '#f7d868'];
const GUARD = { wake: 1, crack: 1 }, VIGIL = { vigilDown: 1, vigil: 1 };
const FAST = { walk: 1, cleaveUp: 1, cleave: 1, cleaveBack: 1, sweepUp: 1, sweep: 1, reapUp: 1, reap: 1, leapCrouch: 1, leapLand: 1, haloUp: 1, haloThrow: 1, bowlUp: 1, bowl: 1, stampUp: 1, stamp: 1, vigilDown: 1, vigilUp: 1, riposte: 1, stoop: 1 };
// the vow comes back no sooner than VOW ticks after the last one ended (whatever its end), and no sooner than PRESSED when
// three blows in quick succession bring it on; bare-headed for BARE ticks, the nimbus rises off the flags and comes back to him
const VOW = 480, PRESSED = 360, BARE = 150, SILVER = ['#2e3650', '#7c8ca8', '#b2c0d4', '#ffffff'];
// how long each tell is held, whole and cracked (ticks), and how long he rests after each move
const HOLD = { cleave: [26, 14], sweep: [20, 11], reap: [20, 11], riposte: [12, 10], stamp: [15, 9] };   // the answer also rises for 8 first (riposteUp)
const REST = { cleave: [24, 12], sweep: [26, 14], reap: [26, 14], leap: [30, 16], riposte: [30, 18], vow: [20, 12], stamp: [24, 12] };
const MEND = 0.05;   // of his whole life, when a cracked vow is spent
const CRACK = 0.6;   // the stone splits when he is down to this share of his life (so most of the fight is the cracked one)
// he is stone: a blow bites in full only while he is off balance (OPEN, or from the frame AFTER says on in a move, or
// bare-headed); at any other time it glances off the marble and does a fraction (GLANCE)
const OPEN = { cleaveStuck: 1, stagger: 1, reel: 1, stoop: 1, haloWait: 1 }, AFTER = { leapLand: 1, sweep: 2, reap: 2, riposte: 2, vigilUp: 0, stamp: 1 }, UNTIL = { cleaveBack: 1 }, GLANCE = 0.25;
const open = (e) => e.bare || OPEN[e.state] || (AFTER[e.state] !== undefined && (e.fr ?? 0) >= AFTER[e.state]) || (UNTIL[e.state] !== undefined && (e.fr ?? 0) <= UNTIL[e.state]);

const nm = (e, a) => (e.bare && (a === 'idle' || a === 'walk') ? a + 'Bare' : a);   // bare-headed while the nimbus lies on the flags
const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
function go(e, F, state, cd) { e.state = state; F.anim(e, nm(e, state), true); e.k = 0; e.fired = 0; e.lf = -1; if (cd !== undefined) e.cd = cd; if (OPEN[state]) seams(e, F); }
const rest = (e, move) => REST[move][e.p2 ? 1 : 0];
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const segBox = (a, b, pad) => [Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.abs(b[0] - a[0]) + pad * 2, Math.abs(b[1] - a[1]) + pad * 2];
const dust = (F, x, y, n) => { F.spawnFx('dust', x, y, { front: true }); if (n) F.debris(x, y - 4, n, MARBLE); };
const bounds = (F) => [5 * T, F.G.rw - 5 * T];
// the one cue for every opening: a puff of dust out of his seams and a few chips (the frame AFTER names, or an OPEN state)
function seams(e, F) { const b = e.box || [e.x - 16, e.y - 124, 32, 124]; for (const k of [0.35, 0.62]) { F.spawnFx('dust', e.x - e.face * 6, b[1] + b[3] * k, { front: true }); } F.debris(e.x, b[1] + b[3] * 0.45, 3, MARBLE); F.sfx('step'); }
// he is a mass of stone: a man on his feet is put back out of it each tick (to the side he came from), only a slide goes
// under the knee or between the feet
function shove(e, F) {
  const p = F.p, b = e.box; if (!b || p.dead || e.dying || e.state === 'statue' || e.state === 'wake' || e.state === 'leapAir') { e.pside = 0; return; }
  const hw = 6, x0 = b[0] - hw, x1 = b[0] + b[2] + hw, inX = p.x > x0 && p.x < x1, inY = p.y > b[1] + 8 && p.y - 50 < e.y;
  if (!inX || !inY || p.state === 'slide') { if (!inX || p.state === 'slide') e.pside = Math.sign(p.x - (b[0] + b[2] / 2)) || -e.face; return; }
  let s = e.pside || Math.sign(p.x - (b[0] + b[2] / 2)) || -e.face; const need = s > 0 ? x1 - p.x : p.x - x0, v = Math.min(need, Math.max(2.6, Math.abs(p.vx || 0) + 1.4));
  const move = (d) => (p.onGround ? F.nudge(p, d) : !F.wallAt(p.x + d, p.y, 6, 40) && ((p.x += d), true));
  if (!move(s * v)) { s = -s; e.pside = s; move(s * Math.min(4, s > 0 ? x1 - p.x : p.x - x0)); }
  if (Math.sign(p.vx || 0) === -s) p.vx = 0;
}
// a blow the stone turned: he takes a quarter of it; the hero's blade is thrown back off the marble (a spark at the contact,
// a short stop, a small grey number, his feet pushed back a few pixels over four ticks)
function glance(e, dmg, F) {
  const p = F.p, s = Math.sign(p.x - e.x) || -e.face, b = e.box, x = s > 0 ? b[0] + b[2] : b[0], y = F.clamp(p.y - 30, b[1] + 6, b[1] + b[3] - 6);
  e.hp = Math.max(1, e.hp - dmg); if (!e.p2 && e.hp <= e.hpMax * CRACK) e.wantP2 = true;
  F.number(e.x, b[1] - 8, dmg, '#8f98b5'); F.spawnFx('spark', x, y, { front: true }); F.debris(x, y, 3, MARBLE); F.freeze(3); F.sfx('clank'); e.rb = { s, k: 0 };
}
function rebound(e, F) { const r = e.rb; if (!r) return; const d = [3, 2, 2, 1][r.k++]; if (d && F.p.onGround && F.p.state !== 'slide') F.nudge(F.p, r.s * d); if (r.k >= 4) e.rb = null; }
// a dithered shadow on the floor (the hall's darkest violet), half-width hw
function shadow(ctx, x, y, hw) { ctx.fillStyle = '#0d0b18'; x = Math.round(x); y = Math.round(y); for (let j = 0; j < 3; j++) for (let i = -hw + j * 2; i < hw - j * 2; i++) if (((i + j) & 1) === 0) ctx.fillRect(x + i, y - 1 - j, 1, 1); }

// his body box follows the painted head and hips; kneeling, it takes in the sword before him, so the vow's seal (the
// house draws it at the box's front, two fifths down) sits over his hands on the pommel
function body(e, F) {
  const h = pt(e, F, 'head'), hp = pt(e, F, 'hip');
  if (!h || !hp) { e.box = [e.x - 16, e.y - 124, 32, e.y - (e.y - 124)]; return; }
  const top = Math.min(e.y - 10, h[1] - 20), cx = (h[0] + hp[0]) / 2;
  if (VIGIL[e.state]) { const g = pt(e, F, 'pommel'); if (g) { const front = g[0] + e.face * 4, back = cx - e.face * 16; e.box = [Math.min(front, back), top, Math.abs(front - back), e.y - top]; return; } }
  e.box = [cx - 16, top, 32, e.y - top];
}
// a run of marble splinters bursting up out of the floor, travelling from x in direction d
function splinters(e, F, x, d) {
  F.shoot(e, { x, y: e.y - 8, vx: d * 3.4, vy: 0, r: 8, life: 64, ghost: false, dmg: Math.round(F.st(e).atk * 0.8), frames: ['shard_0', 'shard_1', 'shard_2'], dur: 3, flip: d < 0,
    think: (s) => { if (s.t % 6 === 0) F.debris(s.x, e.y - 2, 1, MARBLE); }, draw: (ctx, s, sx, sy) => F.drawFrame(ctx, e, 'shard_' + (Math.floor(s.t / 3) % 3), sx, sy + 8, s.vx < 0, null) });
}
// the nimbus, thrown flat at the height of a man's head and chest, or (low) bowled along the floor; it slows, turns and comes
// back to his hand
function nimbus(e, F, low) {
  const h = pt(e, F, 'far') || [e.x + e.face * 50, e.y - 60], [lo, hi] = bounds(F);
  return F.shoot(e, { x: h[0], y: e.y - (low ? 23 : 57), vx: e.face * (low ? 5.5 : 4.6), vy: 0, r: low ? 13 : 11, life: 260, ghost: true, dmg: Math.round(F.st(e).atk * 0.9), frames: ['nimbus_0', 'nimbus_1', 'nimbus_2', 'nimbus_3'], dur: 3,
    ...(low ? { draw: (ctx, s, sx, sy) => F.drawFrame(ctx, e, 'wheel_' + ((Math.floor(s.x / 9) % 4) + 4) % 4, sx, sy, false, null) } : {}),
    think: (s) => { if (low && s.t % 3 === 0) F.debris(s.x - Math.sign(s.vx) * 8, e.y - 3, 1, GOLD); s.vx -= e.face * 0.075; if (s.x < lo - 30 || s.x > hi + 30) s.vx = -s.vx * 0.5; if (s.t % 12 === 0) F.sfx('swing');
      // a blow that meets it in the air strikes it down
      const ab = F.atkBox(); if (ab && s.t > 4 && F.overlap(ab, [s.x - 14, s.y - 20, 28, 40])) { s.dead = true; s.fell = true; e.nd = { x: F.clamp(s.x, lo, hi), y: e.y, t: 0, kicks: 0, vx: 0 }; F.sfx('deny'); F.sfx('coin'); F.shake(4); F.freeze(4); F.debris(s.x, s.y, 8, GOLD); F.spawnFx('dust', s.x, e.y, { front: true }); return; }
      if (s.t > 30 && Math.sign(s.vx) === -e.face && Math.abs(s.x - e.x) < 24) { s.dead = true; s.caught = true; } } });
}
// the nimbus where it lies: a blow knocks it skidding away from him (once); it rings as it slides. Left too long it rises
// off the flags by itself and flies back to him
function fallen(e, F) {
  const n = e.nd; if (!n) return; const [lo, hi] = bounds(F); n.t++;
  if (n.fly) { const tx = e.x - e.face * 4, ty = e.y - 100, dx = tx - n.x, dy = ty - n.y, d = Math.hypot(dx, dy), v = Math.min(d, 2 + n.t * 0.3);
    if (d < 8) { if (e.state !== 'idle' && e.state !== 'walk') return; e.nd = null; go(e, F, 'haloCatch'); F.sfx('coin'); return; }   // it waits over him while he finishes a blow
    n.x += (dx / d) * v; n.y += (dy / d) * v; if (n.t % 4 === 0) F.debris(n.x, n.y, 1, GOLD); return; }
  if (n.vx) { n.x += n.vx; n.vx *= 0.9; if (Math.abs(n.vx) < 0.2) n.vx = 0; if (n.x < lo || n.x > hi) { n.x = F.clamp(n.x, lo, hi); n.vx = 0; } if (n.t % 5 === 0) F.debris(n.x, n.y - 2, 1, GOLD); }
  const ab = F.atkBox(); if (ab && n.kicks < 1 && !n.vx && n.t > (n.hitT || 0) + 14 && F.overlap(ab, [n.x - 18, n.y - 12, 36, 14])) {
    const away = Math.sign(n.x - e.x) || -e.face; n.vx = away * 5.2; n.kicks++; n.hitT = n.t; F.sfx('coin'); F.sfx('hit'); F.shake(2); F.debris(n.x, n.y - 4, 5, GOLD);
    if (e.state === 'stoop') go(e, F, 'walk');   // snatched from under his hand: after it again
  }
}

export default {
  area: 'cloister', id: 'cloister', name: 'The Marble Warden',
  hp: 380, atk: 11, def: 1, xp: 140, gold: [8, 16], w: 16, h: 124, armour: true, touch: 0, weak: ['crush'], resist: ['stab', 'thrust'], bloodless: true,

  arena(r, A) {
    const W = A.W, F0 = A.floor;
    // ledges climbing from both ends, four rows a step; as many steps as the height gives room for (a ledge needs four
    // clear rows over it)
    const steps = [[6, 11], [13, 18], [20, 25], [28, 33], [34, 39]];
    steps.forEach(([a, b], i) => { const y = F0 - 4 * (i + 1); if (y - 4 < 2 || b >= W / 2 - 2) return; A.plat(a, b, y); A.plat(W - 1 - b, W - 1 - a, y); });
    // the arcade: arches along the back wall with saints between them, cypresses by the middle, candles on the floor
    for (let x = 8; x < W - 8; x += 12) A.feat('feat0', x, F0);
    for (let x = 14; x < W - 14; x += 12) if (Math.abs(x - W / 2) > 6) A.feat('feat1', x, F0);
    A.feat('feat5', Math.round(W / 2) - 8, F0); A.feat('feat5', Math.round(W / 2) + 8, F0);
    for (const x of [5, 12, W - 13, W - 6]) A.ent('candle', x, F0);
  },

  init(e, F) { e.state = 'statue'; e.anim = 'statue'; e.face = -1; e.harmless = true; e.k = 0; e.p2 = false; e.last = []; e.px0 = e.x; e.py0 = e.y; e.age = 0; e.struck = 0; e.vowed = 0; e.wy = -33; e.vowEnd = -VOW + 300; },

  think(e, F) {
    const p = F.p, atk = F.st(e).atk;
    if (e.p2 && FAST[e.state]) e.at += 0.35;
    e.k++; if (e.cd > 0) e.cd--; if (++e.age % 80 === 0 && e.struck > 0) e.struck--;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.fr = fr;
    fallen(e, F); shove(e, F); rebound(e, F);
    e.replyAt = Math.max(e.replyAt || 0, e.vowEnd + VOW);   // the vow comes about every eight seconds, whatever became of the last
    if (first && AFTER[e.state] === fr) seams(e, F);        // the opening a move leaves: dust out of his seams
    if (e.bare) { e.bareT = (e.bareT || 0) + 1; if (e.bareT > BARE && e.nd && !e.nd.fly && !e.nd.vx && e.state !== 'stoop') { e.nd.fly = true; e.nd.t = 0; F.sfx('cast'); F.sfx('coin'); F.debris(e.nd.x, e.nd.y - 4, 5, GOLD); } }
    switch (e.state) {
      case 'statue': go(e, F, 'wake'); F.sfx('rise'); F.shake(2); break;
      case 'wake':   // he wakes, strides to the plinth's edge and steps down off it onto bent knees
        if (first && fr === 1) { F.sfx('groan'); dust(F, e.x, e.y - 30, 4); }
        if (fr === 2) { e.x += e.face * 2; if (first) F.sfx('step'); }
        if (fr === 3) { if (first) { e.k3 = e.k; e.down = 1; F.sfx('rise'); F.debris(e.px0 + e.face * 30, e.py0 - 34, 6, MARBLE); } e.x += e.face * 2.6; e.wy = -33 + 13 * Math.min(1, (e.k - e.k3) / 10); }
        if (first && fr === 4) { e.wy = 0; F.sfx('thud'); F.shake(6); dust(F, e.x - 20, e.y, 6); dust(F, e.x + 20, e.y, 6); }
        if (fin) { e.harmless = false; e.wy = 0; go(e, F, 'idle', 30); }
        break;
      case 'idle': F.face(e); if (sworn(e)) { go(e, F, 'vigilDown'); break; } if (e.bare && e.nd) { if (!e.nd.fly) go(e, F, 'walk'); break; } if (e.cd <= 0) choose(e, F); break;
      case 'walk': {
        if (e.bare && e.nd) {   // bare-headed: he strides to where the nimbus lies and stoops for it, and cuts down whoever stands in the way
          if (e.nd.fly) { go(e, F, 'idle', 0); break; }
          const dn = e.nd.x - e.x, pd = F.dx(e); if (Math.abs(dn) > 2) e.face = Math.sign(dn);
          if (e.cd <= 0 && Math.sign(pd) === Math.sign(dn) && Math.abs(pd) < Math.min(120, Math.abs(dn) + 16) && Math.abs(F.dy(e)) < 40) { e.face = Math.sign(pd); go(e, F, Math.random() < 0.5 ? 'sweepUp' : 'reapUp'); break; }
          if (Math.abs(dn) > 30 && e.k < 480) { F.walk(e, 1.1); e.at += 1.1 / 0.6 - 1 - (e.p2 ? 0.35 : 0); if (first && (fr === 0 || fr === 4)) F.sfx('step'); } else if (!e.nd.vx) go(e, F, 'stoop');
          break;
        }
        if (sworn(e)) { go(e, F, 'vigilDown'); break; }
        F.face(e); const [LO, HI] = bounds(F), d = Math.abs(F.dx(e)), sp = e.p2 ? 0.8 : 0.6, nx = e.x + e.face * sp;
        if (nx > LO && nx < HI) F.walk(e, sp);
        if (first && (fr === 0 || fr === 4)) F.sfx('step');
        if (d < 110 || e.k > 110 || nx <= LO || nx >= HI) go(e, F, 'idle', e.wantP2 ? 0 : 4);
        break;
      }
      // ---- the cleave
      case 'cleaveUp': if (fin) go(e, F, 'cleaveHold'); break;
      case 'cleaveHold': if (e.k > HOLD.cleave[e.p2 ? 1 : 0]) { go(e, F, 'cleave'); F.sfx('swingHeavy'); } break;
      case 'cleave': {
        const h = pt(e, F, 'hand'), t = pt(e, F, 'tip');
        if (fr <= 1 && h && t) strikeW(e, F, segBox(h, t, 8), Math.round(atk * 1.2));
        if (fr === 1 && first && t) { F.sfx('thud'); F.shake(6); dust(F, t[0], e.y, 8); splinters(e, F, t[0] + e.face * 10, e.face); }
        if (fin) go(e, F, 'cleaveStuck');
        break;
      }
      case 'cleaveStuck': if (e.k > (e.p2 ? 16 : 28)) { go(e, F, 'cleaveBack'); F.sfx('step'); } break;
      case 'cleaveBack': if (fin) go(e, F, 'idle', rest(e, 'cleave')); break;
      // ---- the sweep (high) and the reap (low): one opening, two holds
      case 'sweepUp': if (fin) go(e, F, 'sweepHold'); break;
      case 'sweepHold': if (e.k > HOLD.sweep[e.p2 ? 1 : 0]) { go(e, F, 'sweep'); F.sfx('swingHeavy'); } break;
      case 'sweep':
        if (fr === 0) F.strike(e, [-82, -64, 212, 22], atk);
        if (first && fr === 0) dust(F, e.x + e.face * 30, e.y, 0);
        if (fin) { if (e.p2 && !e.chain && Math.random() < 0.6) { e.chain = 1; go(e, F, 'reapUp'); } else { e.chain = 0; go(e, F, 'idle', rest(e, 'sweep')); } }
        break;
      case 'reapUp': if (fin) go(e, F, 'reapHold'); break;
      case 'reapHold': if (e.k > (e.chain ? 6 : HOLD.reap[e.p2 ? 1 : 0])) { go(e, F, 'reap'); F.sfx('swingHeavy'); } break;
      case 'reap':
        if (fr === 0) F.strike(e, [-78, -24, 206, 24], atk);
        if (first && fr === 0) { dust(F, e.x - e.face * 40, e.y, 3); dust(F, e.x + e.face * 60, e.y, 3); }
        if (fin) { e.chain = 0; go(e, F, 'idle', rest(e, 'reap')); }
        break;
      // ---- the leap
      case 'leapCrouch':
        if (fin) { const [LO, HI] = bounds(F); go(e, F, 'leapAir'); e.hang = true; e.lx0 = e.x; e.ly0 = e.y; e.ltx = F.clamp(p.x, LO, HI); e.ln = e.p2 ? 40 : 46; F.sfx('jump'); F.sfx('swingHeavy'); dust(F, e.x, e.y, 4); }
        break;
      case 'leapAir': {
        const t = Math.min(1, e.k / e.ln); e.x = e.lx0 + (e.ltx - e.lx0) * t; e.y = e.ly0 - 150 * 4 * t * (1 - t);
        { const an = F.an(e); if (an) e.at = Math.min(0.999, t) * an.dur.reduce((a, b) => a + b, 0); }   // the frames run off the arc: the spring, the rise, the grip turned over at the top, the fall
        if (Math.abs(e.ltx - e.lx0) > 4) e.face = Math.sign(e.ltx - e.lx0);
        if (t >= 1) { e.y = e.ly0; e.hang = false; go(e, F, 'leapLand'); F.sfx('thud'); F.sfx('door'); F.shake(8); dust(F, e.x - 24, e.y, 6); dust(F, e.x + 24, e.y, 6); }
        break;
      }
      case 'leapLand': if (fr === 0) F.strike(e, [-40, -112, 80, 112], Math.round(atk * 1.3)); if (fin) go(e, F, 'idle', rest(e, 'leap')); break;
      // ---- the stamp
      case 'stampUp': if (fin) go(e, F, 'stampHold'); break;
      case 'stampHold': if (e.k > HOLD.stamp[e.p2 ? 1 : 0]) { go(e, F, 'stamp'); F.sfx('swingHeavy'); } break;
      case 'stamp':
        if (first && fr === 0) { F.sfx('slam'); F.shake(7); dust(F, e.x + e.face * 18, e.y, 8); for (const d of [-1, 1]) splinters(e, F, e.x + d * 26, d); }
        if (fr === 0) F.strike(e, [-30, -18, 64, 18], Math.round(atk * 0.8));
        if (fin) go(e, F, 'idle', rest(e, 'stamp'));
        break;
      // ---- half his life: the stone cracks
      case 'crack':
        if (first && fr === 0) { F.sfx('gore'); F.shake(6); dust(F, e.x, e.y - 60, 8); }
        if (first && (fr === 1 || fr === 2)) { F.sfx('groan'); F.shake(3); F.debris(e.x, e.y - 70, 4, GOLD); }   // the seams open, wider
        if (first && fr === 3) { e.crk = true; F.sfx('cast'); F.shake(8); F.freeze(5); F.debris(e.x, e.y - 70, 12, GOLD); F.spawnFx('burst_big', e.x, e.y - 70); }   // split through: held
        if (fin) { e.wantP2 = false; e.p2first = true; go(e, F, 'idle', 10); }
        break;
      // ---- the nimbus
      case 'haloUp': if (fin) go(e, F, 'haloThrow'); break;
      case 'haloThrow': if (fr >= 1 && !e.fired) { e.fired = 1; e.halo = nimbus(e, F); F.sfx('shot'); } if (fin) go(e, F, 'haloWait'); break;
      case 'bowlUp': if (first && fr === 2) dust(F, e.x - e.face * 34, e.y, 2); if (fin) go(e, F, 'bowl'); break;
      case 'bowl': if (fr >= 1 && !e.fired) { e.fired = 1; e.halo = nimbus(e, F, true); F.sfx('shot'); F.sfx('wheel'); } if (fin) go(e, F, 'haloWait'); break;
      case 'haloWait':
        if (e.halo && e.halo.fell) { e.halo = null; e.bare = true; e.bareT = 0; go(e, F, 'reel'); F.sfx('groan'); break; }
        if (!e.halo || e.halo.dead || e.k > 240) { e.halo = null; go(e, F, 'haloCatch'); F.sfx('coin'); } break;
      case 'haloCatch': if (first && fr === 1) e.bare = false; if (fin) { e.bare = false; go(e, F, 'idle', 16); } break;
      case 'reel': if (fin) go(e, F, 'idle', 0); break;
      case 'stoop':
        if (first && fr === 1) { F.sfx('step'); dust(F, e.x + e.face * 40, e.y, 2); }
        if (first && fr === 2) { e.nd = null; F.sfx('coin'); }
        if (first && fr === 3) e.bare = false;
        if (fin) { e.bare = false; e.nd = null; go(e, F, 'idle', 14); }
        break;
      // ---- the vow (the vigil) and its answers
      case 'vigilDown':
        if (first && fr === 0) { e.replyAt = 1; e.vowEnd = -1e6; const L = e.last; L.unshift('vigilDown'); L.length = Math.min(L.length, 2); }   // the house's response may begin with the kneel: it is the vow
        if (first && fr === 1) { F.sfx('thud'); F.shake(3); dust(F, e.x + e.face * 22, e.y, 3); }
        if (fin) go(e, F, 'vigil');
        break;
      case 'vigil': vow(e, F); break;
      case 'vigilUp': if (first && fr === 0) e.vowEnd = e.t; if (fin) go(e, F, 'idle', rest(e, 'vow')); break;
      case 'riposteUp': if (first && fr === 0) { dust(F, e.x + e.face * 33, e.y, 3); F.debris(e.x + e.face * 33, e.y - 2, 4, MARBLE); } if (fin) go(e, F, 'riposteHold'); break;
      case 'riposteHold': if (e.k > HOLD.riposte[e.p2 ? 1 : 0]) { go(e, F, 'riposte'); F.sfx('swingHeavy'); } break;
      case 'riposte':
        if (fr === 0) F.strike(e, [14, -58, 140, 16], Math.round(atk * 1.2));
        if (first && fr === 0) { dust(F, e.x + e.face * 40, e.y, 4); F.shake(3); }
        if (fin) go(e, F, 'idle', rest(e, 'riposte'));
        break;
      case 'stagger': if (first && fr === 1) { F.sfx('thud'); F.shake(4); dust(F, e.x + e.face * 30, e.y, 5); } if (fin) go(e, F, 'idle', 10); break;
    }
    body(e, F);
  },

  // the stone turns a blow that does not find him off balance (see OPEN): it glances off and does a fraction
  incoming(e, raw) { e.glanced = !GUARD[e.state] && !VIGIL[e.state] && !open(e); return e.glanced ? Math.max(1, Math.round(raw * GLANCE)) : raw; },

  hit(e, dmg, a, F) {
    if (GUARD[e.state]) return false;
    if (e.glanced) { e.glanced = false; e.struck = (e.struck || 0) + 1; glance(e, dmg, F); return false; }   // the house then rings it off ('deny')
    if (VIGIL[e.state]) {   // the statue again: from in front the blow rings off and is answered; from behind it breaks him
      if (Math.sign(F.p.x - e.x) === e.face) { e.answer = true; F.debris(e.x + e.face * 20, e.y - 60, 3, MARBLE); return false; }
      breakVow(e, F); e.struck = 0;
    } else e.struck = (e.struck || 0) + 1;
    if (e.bare) e.hp -= Math.round(dmg * 0.5);   // without the nimbus every blow bites half as deep again
    if (!e.p2 && e.hp - dmg <= 0) e.hp = dmg + 1;              // he always cracks before he falls
    if (!e.p2 && e.hp - dmg <= e.hpMax * CRACK) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    e.hang = false; if (e.ly0 && e.state === 'leapAir') e.y = e.ly0;
    F.anim(e, 'death', true); e.harmless = true; e.lf = -1; e.nd = null; e.bare = false; e.crk = true; F.sfx('gore'); F.shake(8);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x - 16, e.y - 80, 32, 80];   // (a dying foe is not struck: the box only frames him)
    if (first && fr === 2) { F.sfx('thud'); F.shake(5); dust(F, e.x + e.face * 18, e.y, 6); }
    if (first && fr === 4) { const h = pt(e, F, 'halo') ; e.dn = { x: h ? h[0] : e.x - e.face * 4, y: h ? h[1] : e.y - 96, vy: 0, vx: -e.face * 0.5, t: 0, n: 0 }; F.sfx('coin'); }   // the nimbus drops from behind his head
    const n = e.dn; if (n && !n.lie) { n.t++; n.vy += 0.35; n.x += n.vx; n.y += n.vy; if (n.y >= e.y - 4) { n.y = e.y - 4; n.n++; F.sfx('coin'); F.debris(n.x, e.y - 2, 3, GOLD); if (n.n >= 2 || Math.abs(n.vy) < 1.5) { n.lie = true; n.y = e.y; } else n.vy = -n.vy * 0.4; } }   // and rings on the flags
    if (first && fr === 5) { F.sfx('gore'); F.shake(6); dust(F, e.x, e.y - 40, 8); }
    if (first && fr === 6) { F.shake(4); dust(F, e.x - 16, e.y - 20, 8); dust(F, e.x + 16, e.y - 20, 8); }
    if (F.done(e)) { for (let i = -2; i <= 2; i++) dust(F, e.x + i * 18, e.y - (2 - Math.abs(i)) * 20, 8); F.spawnFx('burst_big', e.x, e.y - 50); F.debris(e.x, e.y - 60, 10, MARBLE); F.debris(e.x, e.y - 50, 10, SILVER); if (e.dn) F.debris(e.dn.x, e.y - 4, 8, GOLD); F.sfx('thud'); F.shake(9); F.gone(e); }   // his own fluid is silver (the burst, src/blood.js): marble and silver go up, the nimbus breaks to gilt
  },

  draw(ctx, e, sx, sy, F) {
    const still = (n, x, y, flip = e.face < 0) => F.drawFrame(ctx, e, n, x, y, flip, null), px = sx + (e.px0 - e.x);
    if (e.state === 'leapAir') { const tx = sx + (e.ltx - e.x), k = Math.min(1, e.k / e.ln); shadow(ctx, tx, sy + (e.ly0 - e.y), Math.round(10 + k * 14)); }
    // the plinth he stood on; he stands on it until he steps down
    still(e.down || e.dying ? 'plinth_broken' : 'plinth', px, sy + (e.py0 - e.y), false);
    const oy = e.dying ? 0 : e.wy ?? -33;
    if (e.nd) { const n = e.nd; if (n.fly) still('nimbus_' + ((n.t >> 1) & 3), sx + (n.x - e.x), sy + (n.y - e.y), false); else still('nimbus_down', sx + (n.x - e.x), sy + (n.y - e.y), false); }
    if (e.dn) still(e.dn.lie ? 'nimbus_down' : 'nimbus_' + ((e.dn.t >> 1) & 3), sx + (e.dn.x - e.x), sy + (e.dn.y - e.y), false);
    F.drawAnim(ctx, e, sx, sy + oy);
    // cracked: the ichor in the seams and the open eyes, laid over the same frame (twice while a vow mends him: the gold runs)
    if (e.crk) { const an = F.an(e); if (an) { const k = an.frames[F.frame(e)] + 'k'; still(k, sx, sy + oy); if (e.state === 'vigil' && e.p2 && !e.bare && e.counterArt && !e.counterArt.cancelled && (e.t >> 2) & 1) { still(k, sx, sy + oy - 1); } } }
  },
};

// the vow kept: the house's response for this lord (src/bosses/responses.js) is sworn as he kneels. A front blow the
// seal took (or the stone rang off) is answered with the thrust; a vow left alone is spent: its special flies and,
// cracked, it mends him; then he rises
function vow(e, F) {
  const q = e.counterArt;
  if (q && q.blocked && !q.cancelled) e.answer = true;
  if (q && !q.cancelled && e.p2 && !e.bare && e.k % 6 === 0) { const b = e.box; F.debris(b[0] + F.rnd(4, b[2] - 4), b[1] + F.rnd(30, b[3] - 20), 1, GOLD); }
  if (e.answer) { e.answer = false; if (q && !q.cancelled) q.cancelled = q.age; e.vowEnd = e.t; go(e, F, 'riposteUp'); F.sfx('rise'); return; }
  if (q && q.fired && !e.vowed) { e.vowed = 1; if (e.p2 && !e.bare) mend(e, F); }
  const spent = q ? q.fired && e.k > 8 && q.age > q.lead + 14 : e.k > (e.p2 ? 44 : 60);
  if (spent || (q && q.cancelled && q.age > q.cancelled + 4)) { e.vowed = 0; go(e, F, 'vigilUp'); }
}
// the house began the vow while he stood or walked (its own time): he kneels to it at once
const sworn = (e) => !e.bare && e.counterArt && !e.counterArt.cancelled && e.counterArt.age < 4;
function mend(e, F) {
  const d = Math.min(e.hpMax - e.hp, Math.round(e.hpMax * MEND)); if (d <= 0) return;
  e.hp += d; const b = e.box; F.number(e.x, b[1] - 10, '+' + d, '#f7d868', true); F.sfx('coin'); F.sfx('cast'); F.debris(e.x, b[1] + 40, 10, GOLD); F.spawnFx('burst', e.x, b[1] + 50);
}
function breakVow(e, F) {
  const q = e.counterArt; if (q && !q.cancelled) q.cancelled = q.age; e.vowEnd = e.t;
  go(e, F, 'stagger'); F.sfx('gore'); F.shake(5); F.debris(e.x - e.face * 10, e.y - 60, 6, MARBLE);
}

function choose(e, F) {
  const d = Math.abs(F.dx(e)), up = F.p.y < e.y - 40, r = Math.random(), L = e.last;
  if (e.wantP2 && !e.p2) { e.p2 = true; go(e, F, 'crack'); return; }
  if (e.p2first && !e.bare) { e.p2first = false; L.unshift('haloUp'); go(e, F, 'haloUp'); return; }   // cracked: the nimbus comes at once, at any range
  // the vow when pressed (three blows in quick succession), not twice running and not within six seconds of the last's end
  // (the house's response brings it on its own time besides: see sworn())
  if (!up && !e.bare && d < 150 && L[0] !== 'vigilDown' && e.struck >= 3 && e.t > e.vowEnd + PRESSED) { e.struck = 0; go(e, F, 'vigilDown'); return; }
  const low = Math.random() < (e.p2 ? 0.45 : 0.4) ? 'reapUp' : 'sweepUp';   // the same opening, high or low
  const hal = Math.random() < 0.5 ? 'haloUp' : 'bowlUp';   // (thrown flat, or bowled along the floor)
  let pick;
  if (!up && d < 66 && L[0] !== 'stampUp' && Math.random() < 0.36) pick = 'stampUp';
  else if (up) pick = r < 0.6 ? 'leapCrouch' : 'cleaveUp';
  else if (d < 90) pick = r < 0.5 ? low : r < 0.8 ? 'cleaveUp' : 'leapCrouch';
  else if (d < 170) pick = e.p2 && !e.bare ? (r < 0.35 ? hal : r < 0.65 ? 'cleaveUp' : low) : (r < 0.5 ? 'cleaveUp' : low);
  else pick = e.p2 && !e.bare ? (r < 0.4 ? hal : r < 0.75 ? 'leapCrouch' : 'walk') : (r < 0.45 ? 'leapCrouch' : 'walk');
  if (pick !== 'walk' && L[0] === pick && L[1] === pick) pick = pick === 'leapCrouch' ? 'cleaveUp' : 'leapCrouch';
  if (pick !== 'walk') { L.unshift(pick); L.length = Math.min(L.length, 2); }
  go(e, F, pick);
}
