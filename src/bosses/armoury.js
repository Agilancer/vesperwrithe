// The boss of armoury: The Twin Castellans.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/armoury.mjs -> atlas boss_armoury.
//
// Two knights, the castle's last wardens, hollow now and full of ash; one life between them (when one is struck the other
// feels it). They hold the armoury's long floor between its javelin racks; galleries step up both walls out of the reach
// of a spear, but not of a greatsword. Each is drawn from its own baked animations; the pair shares one entity.
//   THE ELDER (oxblood, a greatsword in both hands)
//     CLEAVE   he raises the blade high over his helm and holds it there; then it comes down in front of him to the floor
//     REAP     he draws the blade back low behind him; then cuts along the floor at the height of a man's knees (jump it)
//   THE YOUNGER (night blue, a tower shield and a spear)
//     He takes blows on his shield while he faces them: strike him from behind, or while he recovers from a lunge.
//     LUNGE    he crouches behind the shield and draws the spear back, the point glinting; then lunges a long way
// At half their life the Elder's coronet is struck crooked and they go at it harder: the Younger tears the javelin racks
// down and learns
//     JAVELINS he heaves a javelin back over his shoulder, then throws it in an arc where he stands
// and the Elder learns
//     THE WHEEL the blade drawn back, a growl; then he spins across the floor in a wheel of steel (be above it)
// They die together, kneeling, the embers in their visors going out, and the ash runs out of the plate and the plate
// falls in.
const TILE = 16;
const DUST = ['#48404a', '#6e6668', '#9a9290'], EMBER = ['#a85a14', '#e8a028', '#ffe070'], GLINT = '#f2f8ff';
const JAV = Array.from({ length: 16 }, (_, i) => ['jav_' + i]);
const idx = (dx, dy, n) => ((Math.round((Math.atan2(dx, dy) * n) / (Math.PI * 2)) % n) + n) % n;
const T2 = (e, n) => Math.round(n * (e.p2 ? 0.72 : 1));
const BLOCKS = { idle: 1, walk: 1, couch: 1, heave: 1 };

export default {
  area: 'armoury', id: 'armoury', name: 'The Twin Castellans',
  hp: 210, atk: 14, def: 3, xp: 640, gold: [100, 190], w: 22, h: 150, weak: ['crush', 'heavy'], resist: ['slash', 'shoot'], fly: true, armour: true, touch: 0.24, bloodless: true,

  // The long floor between the javelin racks, galleries stepping up both walls (a jump each), out of reach of a spear.
  arena(r, A) {
    const W = A.W, F0 = A.floor, M = (x0, x1, y) => { A.plat(x0, x1, y); A.plat(W - 1 - x1, W - 1 - x0, y); };
    M(6, 13, F0 - 4); M(12, 19, F0 - 8); M(18, 24, F0 - 12);
    A.feat('feat1', 9, F0 - 4); A.feat('feat3', W - 10, F0 - 4); A.feat('feat0', 21, F0 - 12); A.feat('feat2', W - 22, F0 - 12);
  },

  init(e, F) {
    const G = F.G;
    e.floor = G.rh - 2 * TILE; e.cx = G.rw / 2;
    e.k = [knight('e', e.cx - 110, e.floor, 1), knight('y', e.cx + 110, e.floor, -1)];
    e.racks = [Math.round(G.rw * 0.3), Math.round(G.rw * 0.7)]; e.torn = false; e.fx = []; e.box = [0, 0, 0, 0]; e.turn = 0; e.near = e.k[0]; e.cd = 60;
    e.tips = F.an({ atlas: e.atlas, kind: e.kind, anim: 'tips' });
    place(e, F);
  },

  // the Younger takes a blow on his shield while he faces it and is not committed to an attack
  hit(e, dmg, a, F) {
    const k = e.near; e.struck = k;
    if (k.who === 'y' && !e.p2Shake && BLOCKS[k.st] && Math.sign(F.p.x - k.x) === k.face) { k.clang = 10; F.spawnFx('spark', k.x + k.face * 30, k.y - 80); return false; }
  },

  think(e, F) {
    // Init can run before the lazy atlas has supplied its weapon sockets.
    e.tips ??= F.an({ atlas:e.atlas, kind:e.kind, anim:'tips' });
    const p = F.p, [E, Y] = e.k;
    if (!e.p2 && e.hp < e.hpMax / 2) { e.p2 = true; e.p2Shake = 60; F.shake(10); F.sfx('groan'); for (const k of e.k) set(k, 'hurt'); }
    if (e.p2Shake > 0 && --e.p2Shake === 0) tearRacks(e, F);
    for (const k of e.k) step(e, k, F);
    // the pair: one presses him while the other waits its turn, never both swinging at once
    const busy = e.k.some((k) => k.st !== 'idle' && k.st !== 'walk' && k.st !== 'hurt');
    if (!busy && !(e.counterArt&&!e.counterArt.cancelled&&e.counterArt.age<e.counterArt.lead+20) && --e.cd <= 0) {
      const who = e.k[e.turn++ % 2], d = Math.abs(p.x - who.x), high = p.y < e.floor - 40;
      if (who.who === 'e') { if (e.p2 && (e.turn % 3 === 0 || high) && d < 300) set(who, 'back', { wheel: true }); else if (d < 170 && !high) set(who, Math.random() < 0.5 ? 'raise' : 'back'); else if (d < 170) set(who, 'raise'); else who.want = true; }
      else { if (e.p2 && (high || d > 220 || e.turn % 4 === 1)) set(who, 'heave'); else if (d < 280 && !high) set(who, 'couch'); else who.want = true; }
      e.cd = T2(e, who.want ? 20 : 49 + F.irnd(0, 30));
    }
    effects(e, F);
    place(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy;
    for (const x of e.racks) F.drawFrame(ctx, e, e.torn ? 'rack_1' : 'rack_0', x - cx, e.floor - cy, false, null);
    // the one farther from him behind the one nearer
    const [a, b] = e.k[0] === e.near ? [e.k[1], e.k[0]] : [e.k[0], e.k[1]];
    for (const k of [a, b]) {
      if (k.gone) { F.drawFrame(ctx, e, k.who + '_fallen', k.x - cx, k.y - cy, k.face < 0, null); continue; }
      const an = F.an({ atlas: e.atlas, kind: e.kind, anim: k.who + '_' + k.anim }); if (!an) continue;
      const tint = k.clang > 0 ? null : e.struck === k ? undefined : null;
      F.drawFrame(ctx, e, an.frames[frameAt(an, k.at)], k.x - cx, k.y - cy, k.face < 0, tint);
      if (k.glint > 0) { const t = tip(e, k); ctx.fillStyle = GLINT; const gx = Math.round(t[0] - cx), gy = Math.round(t[1] - cy), r = (k.glint >> 1) % 3 + 2; ctx.fillRect(gx - r, gy, 2 * r + 1, 1); ctx.fillRect(gx, gy - r, 1, 2 * r + 1); }
      if (k.clang > 0) { ctx.fillStyle = GLINT; const gx = Math.round(k.x + k.face * 30 - cx), gy = Math.round(k.y - 86 - cy); ctx.fillRect(gx - 1, gy - 6, 2, 12); ctx.fillRect(gx - 6, gy - 1, 12, 2); }
    }
    for (const f of e.fx) { ctx.fillStyle = f.c; ctx.fillRect(Math.round(f.x - cx), Math.round(f.y - cy), 2, 2); }
  },

  die(e, F) { e.state = 'death'; e.dt = 0; const bn = F.G.banner; if (bn && bn.text.endsWith(' FALLS')) bn.text = bn.text.slice(0, -1);   // two of them: they fall
    for (const k of e.k) if (k !== e.near) F.scatter(e, k.box);
    F.G.foeShots = (F.G.foeShots || []).filter((s) => s.from !== e); for (const k of e.k) { set(k, 'death'); k.vx = 0; } F.shake(10); F.sfx('die'); return true; },
  dieThink(e, F) {
    e.dt++;
    for (const k of e.k) { k.at++; if (k.clang > 0) k.clang--;
      if (e.dt > 30 && e.dt < 130 && e.dt % 3 === 0) e.fx.push({ x: k.x + k.face * F.rnd(-14, 20), y: k.y - F.rnd(40, 110), vx: F.rnd(-0.4, 0.4), vy: F.rnd(0.2, 1), c: DUST[F.irnd(0, 2)], t: 0 });   // the ash running out of the joints
      if (e.dt === 140) { k.gone = true; F.debris(k.x, k.y - 20, 8, DUST); F.shake(6); F.sfx('thud'); } }
    effects(e, F);
    if (e.dt > 230) F.gone(e);
  },
};

function knight(who, x, y, face) { return { who, x, y, face, st: 'idle', anim: 'idle', at: 0, t: 0, vx: 0, clang: 0, glint: 0, want: false, box: [0, 0, 0, 0] }; }
function set(k, st, o = {}) { k.st = st; k.t = 0; k.at = 0; k.anim = st === 'heave2' ? 'heave' : st; k.wheel = !!o.wheel; k.want = false; }
function frameAt(an, t) { if (an.loop) { const L = an.dur.reduce((a, b) => a + b, 0); t %= L; } for (let i = 0; i < an.frames.length; i++) { if (t < an.dur[i]) return i; t -= an.dur[i]; } return an.frames.length - 1; }
const animLen = (an) => an.dur.reduce((a, b) => a + b, 0);
function tip(e, k) { const tp = e.tips?.[k.who + '_' + k.anim]; if (!tp) return [k.x, k.y - 100]; const A = tp[Math.min(tp.length - 1, k.fi || 0)]; return [k.x + A[0] * k.face, k.y + A[1]]; }
// strike with a box given relative to the knight, facing right
function hitRel(F, e, k, x0, y0, w, h, dmg) { absStrike(F, e, [k.face > 0 ? k.x + x0 : k.x - x0 - w, k.y + y0, w, h], dmg); }
function absStrike(F, e, b, dmg) { F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg); }

function step(e, k, F) {
  const p = F.p, atk = F.st(e).atk, other = e.k[0] === k ? e.k[1] : e.k[0], an = F.an({ atlas: e.atlas, kind: e.kind, anim: k.who + '_' + k.anim });
  k.t++; k.at++; if (k.clang > 0) k.clang--; if (k.glint > 0) k.glint--; if (an) k.fi = frameAt(an, k.at);
  const face = () => { if (Math.abs(p.x - k.x) > 8) k.face = Math.sign(p.x - k.x); };
  const fast = e.p2 ? 1.25 : 1;
  switch (k.st) {
    case 'idle': case 'walk': {
      face(); const want = k.who === 'e' ? 100 : 150, d = p.x - k.x, gap = Math.abs(d);
      let v = 0; if (k.want || gap > want + 40) v = Math.sign(d) * 1.1 * fast; else if (gap < want - 50) v = -Math.sign(d) * 0.8;
      if (Math.abs(other.x + v - k.x) < 70 && Math.sign(other.x - k.x) === Math.sign(v)) v = 0;   // they do not walk through each other
      k.x = F.clamp(k.x + v, 5 * TILE, F.G.rw - 5 * TILE); const st = v ? 'walk' : 'idle'; if (k.anim !== st) { k.anim = st; k.at = 0; } k.st = st;
      if (k.want && gap < (k.who === 'e' ? 150 : 260)) k.want = false;
      break; }
    case 'hurt': if (k.t >= 40) set(k, 'idle'); break;
    // ---- the Elder
    case 'raise': if (k.t < 18) { face(); k.x += k.face * 0.6; } if (k.t === 4) F.sfx('groan'); if (k.t >= T2(e, 42)) { set(k, 'cleave'); F.sfx('swingHeavy'); } break;
    case 'cleave': if (k.fi === 0) hitRel(F, e, k, 10, -230, 120, 140, Math.round(atk * 1.3)); if (k.fi === 1) hitRel(F, e, k, 20, -150, 120, 150, Math.round(atk * 1.3));
      if (k.fi === 2 && k.t === 9) { F.shake(8); F.sfx('thud'); F.debris(k.x + k.face * 125, k.y - 4, 8, DUST); }
      if (k.t >= 40) set(k, 'idle'); break;
    case 'back': if (k.t < 10) face(); if (k.t === 6) F.sfx('groan');
      if (k.t >= T2(e, k.wheel ? 40 : 34)) { if (k.wheel) { set(k, 'whirl'); k.wheel = true; k.vx = k.face * 3.6; k.end = F.clamp(p.x + k.face * 160, 5 * TILE, F.G.rw - 5 * TILE); } else set(k, 'reap'); F.sfx('swingHeavy'); } break;
    case 'reap': if (k.fi <= 1) hitRel(F, e, k, -10, -46, 160, 46, Math.round(atk * 1.1)); if (k.t % 4 === 0 && k.fi <= 1) F.debris(k.x + k.face * 120, k.y - 2, 1, DUST); if (k.t >= 32) set(k, 'idle'); break;
    case 'whirl': k.x = F.clamp(k.x + k.vx, 5 * TILE, F.G.rw - 5 * TILE); hitRel(F, e, k, -110, -96, 220, 96, Math.round(atk * 1.0)); if (k.t % 8 === 0) F.sfx('swing'); if (k.t % 5 === 0) F.debris(k.x, k.y - 2, 1, DUST);
      if ((k.vx > 0 ? k.x >= k.end : k.x <= k.end) || k.t > 120 || k.x <= 5 * TILE || k.x >= F.G.rw - 5 * TILE) set(k, 'hurt'); break;
    // ---- the Younger
    case 'couch': if (k.t < 12) face(); if (k.t === T2(e, 34) - 14) { k.glint = 14; F.sfx('cast'); } if (k.t >= T2(e, 34)) { set(k, 'lunge'); k.vx = k.face * 7.5; k.end = p.x + k.face * 40; F.sfx('swingHeavy'); } break;
    case 'lunge': if (k.t < 22) { k.x = F.clamp(k.x + k.vx, 5 * TILE, F.G.rw - 5 * TILE); k.vx *= 0.93; }
      if (k.t < 24) { const t = tip(e, k); absStrike(F, e, [t[0] - 17 - k.face * 9, t[1] - 12, 34, 24], atk); hitRel(F, e, k, -10, -70, 80, 70, Math.round(atk * 0.6)); }
      if (k.t >= T2(e, 60)) set(k, 'idle'); break;
    case 'heave': if (k.t < 20) face(); if (k.t === 6) F.sfx('groan'); if (k.t >= T2(e, 32)) { set(k, 'hurl'); throwJav(e, k, F); k.n = (k.n || 0) + 1; } break;
    case 'hurl': if (k.t >= T2(e, 24)) { if ((k.n || 0) < (e.p2 ? 3 : 1)) set(k, 'heave'); else { k.n = 0; set(k, 'idle'); } } break;
  }
  const b = k.box; b[0] = k.x - 24; b[1] = k.y - 150; b[2] = 48; b[3] = 150;
}
// a javelin thrown in an arc to where he stands (it sticks where it lands)
function throwJav(e, k, F) {
  const p = F.p, x = k.x + k.face * 30, y = k.y - 140, tx = p.x + (p.vx || 0) * 10, ty = p.y - 20, T = F.clamp(Math.abs(tx - x) / 6, 24, 50), g = 0.2;
  F.shoot(e, { x, y, vx: (tx - x) / T, vy: (ty - y) / T - 0.5 * g * T, g, r: 6, dmg: Math.round(F.st(e).atk * 0.9), life: 220, frames: JAV[0], dur: 99, stick: true, parry: true, think: (s) => { if (!s.stuck) s.frames = JAV[idx(s.vx, s.vy, 16)]; } });
  F.sfx('swing');
}
function tearRacks(e, F) { e.torn = true; F.shake(8); F.sfx('thud'); for (const x of e.racks) F.debris(x, e.floor - 60, 10, ['#3e1620', '#5c2226', '#844030']); }
function effects(e) { let dead = false; for (const f of e.fx) { f.t++; f.x += f.vx; f.y += f.vy; if (f.y > e.floor - 2) { f.y = e.floor - 2; f.vy = 0; f.vx = 0; } if (f.t > 90) f.dead = dead = true; } if (dead) e.fx = e.fx.filter((f) => !f.dead); }
// he strikes whichever is nearer him; that one is the boss's body for the blow, the touch and the numbers
function place(e, F) {
  const p = F.p, [A, B] = e.k, k = Math.abs(A.x - p.x) <= Math.abs(B.x - p.x) ? A : B; e.near = k;
  for (let i = 0; i < 4; i++) e.box[i] = k.box[i]; e.x = k.x; e.y = k.y; e.face = k.face;
  if (e.struck && e.flash <= 0) e.struck = null;
}
