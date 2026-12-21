// The boss of the Frozen Observatory: The Starless Seer. An astronomer who looked for the dark between the stars until
// it looked back: a hooded nothing with one star left in it, adrift over the frost under a turning armillary.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/observatory.mjs -> atlas boss_observatory.
//
// The fight (every blow is shown before it lands):
//   Starfall  hands raised to the vault, the star in his hood flares: marks twinkle on the floor, then ice comets come
//             down slantwise onto them and burst into low shards.            Step off the marks; hop the shards.
//   Lancet    one arm out along a dotted sight line that follows him (it is Straker he is sighting), a flash at the
//             fingertip when it locks, then a beam of starlight down that line.   Leave the line after it locks.
//   Orrery    arms wide: ice moons wink into being round him and turn; then one by one each flashes and is flung.
//   Half his life gone, the star breaks in him: the outer ring snaps, icicles start to fall from the dome (a mark under
//   each, frost drifting down), everything comes quicker, the Lancet fires twice, the Orrery swings wide, and:
//   Eclipse   he rises over the middle of the room and folds his hands; a black star grows before him, the light goes
//             and it draws Straker in; then it bursts in two rings of shards. Run from it; the rings open up with distance.
// THE ASTROLABE (his own): a moon on its round about him in the Orrery, cut by Straker's blade from outside the ring (the
// moon between him and the Seer, he more than 64 px out, his feet on the floor), is knocked back into the Seer and
// shatters on the star in him: the other moons wink out and he sinks to the floor, open (75 ticks, then the house's
// window). In the Eclipse three moons hold the black star on its round; one knocked into it breaks the eclipse the same way.
// A man in under him, or hopping at him, cannot do it.
import { lean, struck } from './openings.js';
const TT = 16;
// a dither screen of the night, for the eclipse (drawn only in the browser)
const PATS = {};
function dimmer(ctx, level) {
  if (PATS[level]) return PATS[level]; const c = document.createElement('canvas'); c.width = c.height = 4; const x = c.getContext('2d'), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  x.fillStyle = '#04030c'; for (let i = 0; i < 16; i++) if (B[i] < level) x.fillRect(i & 3, i >> 2, 1, 1); return (PATS[level] = ctx.createPattern(c, 'repeat'));
}
const dirIndex = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / (Math.PI * 2)) * n) % n) + n) % n;
// a hurt box anywhere in the world (F.strike reads it from a fake actor standing at fromX)
const zap = (F, x, y, w, h, dmg, fromX) => F.strike({ x: fromX, y: 0, face: 1 }, [x - fromX, y, w, h], dmg);
const ATTACKS = [['starfall', 'lance', 'orrery'], ['starfall', 'lance', 'orrery', 'eclipse']];

export default lean({
  area: 'observatory', id: 'observatory', name: 'The Starless Seer',
  hp: 150, atk: 5, def: 2, xp: 380, gold: [260, 420], w: 15, h: 110, fly: true, armour: true, touch: 0,
  weak: ['holy', 'fire'], resist: ['ice'], immune: [], bloodless: true,

  // A round dome room two screens each way: a dais under the great telescope in the middle, and a lattice of ice
  // ledges up the whole height of the dome, zigzagging from wall to middle and back, so he can be reached wherever he
  // hangs; globes and charts along the floor, rime hanging in the vault. Everything is placed relative to the room.
  arena(r, A) {
    const F0 = A.floor, W = A.W, m = W >> 1, col = (f) => Math.round(W * f), T = A.T;
    A.solid(m - 5, F0 - 2, m + 4, F0 - 1); A.set(m - 7, F0 - 1, T.UP); A.set(m - 6, F0 - 2, T.UP); A.solid(m - 6, F0 - 1, m - 6, F0 - 1); A.set(m + 5, F0 - 2, T.DOWN); A.set(m + 6, F0 - 1, T.DOWN); A.solid(m + 5, F0 - 1, m + 5, F0 - 1);
    const ledge = (f, up) => { if (F0 - up >= 6) { const c = col(f); A.plat(c - 3, c + 2, F0 - up); } };
    for (const [fs, up] of [[[0.12, 0.88], 5], [[0.25, 0.75], 9], [[0.38, 0.62], 13], [[0.5], 17], [[0.38, 0.62], 21], [[0.25, 0.75], 25], [[0.12, 0.88], 29], [[0.25, 0.75], 33], [[0.38, 0.62], 37], [[0.5], 41]]) for (const f of fs) ledge(f, up);
    A.feat('feat0', m, F0 - 2); A.feat('feat1', col(0.2), F0); A.feat('feat4', col(0.8), F0); A.feat('feat2', col(0.31), F0); A.feat('feat3', col(0.69), F0);
    A.feat('feat5', col(0.06) + 2, F0 - 12); A.feat('feat5', W - 3 - col(0.06), F0 - 12); if (F0 - 30 >= 12) { A.feat('feat5', col(0.06) + 2, F0 - 34); A.feat('feat5', W - 3 - col(0.06), F0 - 34); }
    A.feat('hang1', col(0.3), 2); A.feat('hang1', col(0.7), 2); A.feat('hang0', m, 2); A.feat('hang0', col(0.15), 2); A.feat('hang0', col(0.85), 2);
    A.ent('candle', 6, F0); A.ent('candle', W - 7, F0);
  },

  init(e, F) {
    e.fl = e.y; e.home = e.x; e.by = e.fl - 30; e.y = e.by; e.ph = 1; e.st = 'wait'; e.tm = 0; e.rt = 0; e.rs = 0.06; e.fx = []; e.marks = []; e.aim = null; e.beam = null;
    e.last = ''; e.n = 0; e.face = -1; e.dimv = 0; e.drops = []; e.vx = 0; e.vy = 0; F.anim(e, 'idle');
  },

  hit(e, dmg, a, F) { if (e.st === 'break' || e.st === 'intro') return false; },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, st = F.st(e), tm = ++e.tm, P2 = e.ph === 2, quick = P2 ? 0.78 : 1;
    e.rt += e.rs; tickFx(e, F);
    const go = (s) => { e.st = s; e.tm = 0; e.aim = e.beam = null; e.glint = 0; };
    // the hover: he keeps his chest about level with Straker's head, never sunk into the floor
    const bob = Math.sin(e.t * 0.045) * 3, glide = (tx, ty, sp) => { e.vx += Math.sign(tx - e.x) * Math.min(0.12, Math.abs(tx - e.x) * 0.01); e.vx = F.clamp(e.vx, -sp, sp); if (Math.abs(tx - e.x) < 4) e.vx *= 0.8; e.x += e.vx; e.by += F.clamp((ty - e.by) * 0.04, -1.6, 1.6); };
    const hoverY = () => F.clamp(p.y + 34, 190, e.fl - 26);
    e.y = e.by + bob; e.box = [e.x - 15, e.y - 112, 30, 104];
    if (P2 && e.st !== 'dying') icicles(e, F);
    switch (e.st) {
      case 'wait': go('intro'); F.anim(e, 'raise', true); e.harmless = true; F.sfx('cast'); break;
      case 'intro': e.rs = 0.06 + tm * 0.004; if (tm === 30) F.anim(e, 'raised'); if (tm > 30 && tm % 8 === 0) spark(e, e.x + F.rnd(-40, 40), e.y - 60 - F.rnd(0, 90), 0, -0.3, 30); if (tm > 80) { F.anim(e, 'release', true); e.harmless = false; e.rs = 0.08; go('drift'); e.dur = 18; } break;
      case 'drift': {
        if (!e.tx || tm === 1) { const side = p.x < e.x ? 1 : -1, room = side > 0 ? F.G.rw - 64 - p.x : p.x - 64; const s = room > 120 ? side : -side; e.tx = F.clamp(p.x + s * F.rnd(80, 130), 70, F.G.rw - 70); }
        F.face(e); glide(e.tx, hoverY(), P2 ? 2.4 : 1.8); F.anim(e, Math.abs(e.vx) > 0.6 ? 'drift' : 'idle');
        if (tm > (e.dur || 30) * quick) { const list = ATTACKS[e.ph - 1].filter((k) => k !== e.last && (k !== 'eclipse' || e.n >= 2)); const k = list[Math.floor(Math.random() * list.length)]; e.last = k; e.n = k === 'eclipse' ? 0 : e.n + 1; e.tx = 0; e.vx = 0; go(k); }
        break;
      }
      case 'starfall': starfall(e, F, tm, quick, go); break;
      case 'lance': lance(e, F, tm, quick, go); break;
      case 'orrery': orrery(e, F, tm, quick, go); break;
      case 'eclipse': eclipse(e, F, tm, go, glide); break;
      case 'stun': {   // a moon struck back into him: the star in him gutters and he sinks to the floor, open, then gathers himself
        if (tm === 1) { F.anim(e, 'break'); F.shake(7); F.freeze(5); F.sfx('door'); F.sfx('candle'); e.rs = 0.02; e.vx = 0; }
        e.by += F.clamp(e.fl - 8 - e.by, -2.4, 2.4); if (tm % 9 === 0) spark(e, e.x + F.rnd(-16, 16), e.y - 100 + F.rnd(-10, 10), F.rnd(-0.6, 0.6), -F.rnd(0.4, 1.2), 24);
        if (tm > STUN) { F.anim(e, 'release', true); e.rs = P2 ? 0.12 : 0.08; go('drift'); e.dur = 14; }
        break;
      }
      case 'break': {   // the star breaks in him: the outer ring snaps, and he comes on harder
        e.harmless = true; e.rs = 0.3; if (tm === 1) { F.anim(e, 'break'); F.shake(6); F.sfx('door'); }
        if (tm % 6 === 0) spark(e, e.x + F.rnd(-30, 30), e.y - 100 + F.rnd(-20, 20), F.rnd(-1.5, 1.5), F.rnd(-2, 0.5), 30);
        if (tm === 50) { e.ph = 2; F.shake(8); F.sfx('candle'); F.freeze(6); for (let i = 0; i < 14; i++) { const a = (i / 14) * Math.PI * 2; e.fx.push({ k: 'bit', x: e.x, y: e.y - 108, vx: Math.cos(a) * 2.6, vy: Math.sin(a) * 2.6 - 1, g: 0.12, t: 0, life: 50 }); } }
        if (tm > 100) { e.harmless = false; e.rs = 0.12; F.anim(e, 'release', true); go('drift'); e.dur = 14; }
        break;
      }
    }
    if (e.ph === 1 && e.hp < e.hpMax * 0.5 && e.st === 'drift') { killShots(e, F); go('break'); }
    e.dimv += ((e.st === 'eclipse' && e.tm > 30 && e.tm < 150 ? 8 : 0) - e.dimv) * 0.08;
  },

  draw(ctx, e, sx, sy, F) {
    const G = F.G, cx = e.x - sx, cy = e.y - sy;
    if (e.dimv > 0.6) { ctx.fillStyle = dimmer(ctx, Math.round(e.dimv)); ctx.fillRect(0, 0, G.ww || G.vw, G.wh || G.vh); }
    for (const m of e.marks) { const k = m.t < 10 ? 0 : (m.t >> 2) % 3 === 0 ? 3 : m.left < 24 ? 2 + ((m.t >> 1) & 1) : 1; F.drawFrame(ctx, e, 'mark' + k, m.x - cx, m.y - 4 - cy, false, null); }
    for (const d of e.drops) if (d.t < d.warn) { F.drawFrame(ctx, e, 'mark' + ((d.t >> 2) & 1 ? 1 : 3), d.x - cx, d.y - 3 - cy, false, null); F.drawFrame(ctx, e, 'crack' + (d.t > d.warn * 0.6 ? 1 : 0), d.x - cx, 32 - cy, false, null); }
    if (e.aim) drawAim(ctx, e, cx, cy, F);
    if (e.beam) drawBeam(ctx, e, cx, cy, F);
    if (e.st !== 'dying' || e.tm < 26) rings(ctx, e, sx, sy, F, -1);
    if (e.st === 'dying' && F.done(e)) F.drawFrame(ctx, e, 'heap', sx, e.fl - cy, e.face < 0, null); else F.drawAnim(ctx, e, sx, sy);
    if (e.st !== 'dying' || e.tm < 26) rings(ctx, e, sx, sy, F, 1);
    if (e.glint) { const h = hand(e, F); F.drawFrame(ctx, e, 'bead' + (e.glint > 1 ? 2 : (e.t >> 2) & 1), h[0] - cx, h[1] - cy, false, null); }
    if (e.vd) F.drawFrame(ctx, e, `void${e.vd.k}_${(e.t >> 3) & 1}`, e.vd.x - cx, e.vd.y - cy, false, null);
    if (e.ering) for (const m of e.ering) if (!m.gone) F.drawFrame(ctx, e, (m.back ? 'moon' : 'moonL') + ((e.t >> 3) & 1), m.x - cx, m.y - cy, false, null);
    for (const f of e.fx) {
      if (f.k === 'bit') { ctx.fillStyle = f.t & 4 ? '#f7d868' : '#a8721c'; ctx.fillRect(Math.round(f.x - cx), Math.round(f.y - cy), 2, 2); }
      else if (f.k === 'ring') { if (f.flat) F.drawFrame(ctx, e, 'ringFlat', f.x - cx, f.y - cy, false, null); else for (const h of 'bf') F.drawFrame(ctx, e, `ring${f.r}${h}${Math.floor(f.rt) % 12}`, f.x - cx, f.y - cy, false, null); }
      else F.drawFrame(ctx, e, 'mark' + (f.t > f.life - 8 ? 0 : f.big ? 2 : 1), f.x - cx, f.y - cy, false, null);
    }
  },

  die(e, F) {
    killShots(e, F); e.marks.length = 0; e.drops.length = 0; e.aim = e.beam = e.vd = null; e.glint = 0; e.dimv = 0;
    e.st = 'dying'; e.tm = 0; e.harmless = true; F.anim(e, 'die', true); F.shake(10); F.sfx('door');
    return true;
  },
  dieThink(e, F) {
    const tm = ++e.tm; e.rt += 0.4; tickFx(e, F); e.y += (e.fl - 6 - e.y) * 0.02;
    if (tm === 24) { const h = head(e, F); for (let r = 0; r < 2; r++) e.fx.push({ k: 'ring', r, x: h[0], y: h[1], vx: (r ? 1 : -1) * F.rnd(0.6, 1.2), vy: -2.2 - r, g: 0.18, rt: r * 4, t: 0, life: 900, bounce: 2 }); }
    if (tm < 70 && tm % 3 === 0) { const h = head(e, F); spark(e, h[0] + F.rnd(-26, 26), h[1] + F.rnd(-30, 40), (h[0] - e.x) * 0, F.rnd(-2.4, -0.4), 40, true); }
    if (tm === 64) { F.shake(12); F.sfx('candle'); F.sfx('squelch'); for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; spark(e, e.x + Math.cos(a) * 8, e.y - 60 + Math.sin(a) * 8, Math.cos(a) * 3, Math.sin(a) * 3, 40, i & 1); } }
    if (tm > 260) F.gone(e);
  },
}, { atk: (e) => e.st === 'starfall' || e.st === 'lance' || e.st === 'orrery' || e.st === 'eclipse' || e.st === 'break', reel: (e) => e.st === 'stun', hug: 0.1, hugN: 200, dmg: 0.13 });

// ---------------------------------------------------------------- pieces of the fight
function head(e, F) { const an = F.an(e), i = F.frame(e), h = an && an.head ? an.head[i] : [0, -118]; return [e.x + e.face * h[0], e.y + h[1]]; }
function hand(e, F) { const an = F.an(e), i = F.frame(e), h = an && an.hand ? an.hand[i] : [20, -80]; return [e.x + e.face * h[0], e.y + h[1]]; }
function spark(e, x, y, vx, vy, life, big) { e.fx.push({ k: 'spark', x, y, vx, vy, g: 0, t: 0, life, big }); }
function tickFx(e, F) {
  for (const f of e.fx) { f.t++; f.vy += f.g; f.x += f.vx; f.y += f.vy;
    if (f.k === 'ring' && !f.flat) { f.rt += 0.35; if (f.vy > 0 && F.solid(f.x, f.y + 6)) { if (f.bounce-- > 0) { f.vy = -f.vy * 0.4; f.vx *= 0.6; F.sfx('candle'); } else { f.flat = true; f.vx = f.vy = f.g = 0; f.y = Math.floor((f.y + 6) / TT) * TT - 1; } } } }
  e.fx = e.fx.filter((f) => f.t < f.life);
  for (const m of e.marks) { m.t++; m.left--; } e.marks = e.marks.filter((m) => m.left > -4);
}
function killShots(e, F) { for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; }
// a surface under x: solid floor only (comets and icicles break on stone and ice, not on the ledges' lips)
const groundAt = (F, x, y0) => F.floorAt(x, y0, F.G.rh, false);

// the rings that turn about his head: the far halves before he is drawn, the near halves after
function rings(ctx, e, sx, sy, F, half) {
  const an = F.an(e); if (!an || !an.head) return; const h = an.head[F.frame(e)], x = sx + e.face * (h[0] - 2), y = sy + h[1] - 2, fl = e.face < 0, s = half > 0 ? 'f' : 'b';
  const a = Math.floor(e.rt) % 12, b = Math.floor(e.rt * 0.7 + 5) % 12;
  F.drawFrame(ctx, e, (e.ph === 2 ? 'ringx' : 'ring0') + s + a, x, y, fl, half > 0 ? undefined : null);
  F.drawFrame(ctx, e, 'ring1' + s + b, x, y, fl, half > 0 ? undefined : null);
}

// ---- Starfall
function starfall(e, F, tm, quick, go) {
  const p = F.p, st = F.st(e), P2 = e.ph === 2;
  if (tm === 1) { F.anim(e, 'raise', true); F.face(e); F.sfx('cast'); e.rs = 0.25; e.vol = 0; }
  const volleys = P2 ? 2 : 1, gap = Math.round(70 * quick), t0 = 26 + e.vol * gap;
  if (tm === 26) F.anim(e, 'raised');
  if (e.vol < volleys && tm === t0) {   // the marks: where he is looking, and round it
    const xs = P2 ? [0, -60, 60, -130, 130] : [0, -70, 70, -150]; const off = e.vol ? 32 : 0, dir = e.vol ? 1 : -1;
    e.volley = []; for (const dx of xs) { const x = F.clamp(p.x + dx + off, 40, F.G.rw - 40), y = groundAt(F, x, Math.max(40, p.y - 160)); if (y === null) continue; const m = { x, y, t: 0, left: 120 }; e.marks.push(m); e.volley.push({ m, dir }); }
    F.sfx('tick');
  }
  if (e.vol < volleys && tm === t0 + Math.round(34 * quick)) {   // the comets come down slantwise onto them
    e.volley.forEach((v, i) => { const a = ((90 + v.dir * 24) * Math.PI) / 180, ux = Math.cos(a), uy = Math.sin(a), d = 300, sp = 6.4, x = v.m.x - ux * d, y = v.m.y - uy * d, k = dirIndex(ux, uy, 16);
      v.m.left = Math.ceil(d / sp) + i * 5 + 2;
      const s = F.shoot(e, { x: x - ux * i * 30, y: y - uy * i * 30, vx: ux * sp, vy: uy * sp, r: 6, dmg: st.atk, frames: [`comet${k}_0`, `comet${k}_1`], dur: 4, life: 200, ghost: true, glow: 26,
        think: (s, F) => { if (s.t > 6 && s.y > s.ty - 6) { s.dead = true; } }, onEnd: (s, F) => burst(e, F, s.x, s.ty) });
      s.ty = v.m.y; });
    e.vol++; if (e.vol < volleys) F.sfx('cast');
  }
  if (tm === t0 + 40 && e.vol >= volleys) F.anim(e, 'release', true);
  if (tm > 26 + volleys * gap + 70) { e.rs = P2 ? 0.12 : 0.08; go('drift'); e.dur = 22; }
}
// a comet strikes: a puff of rime and three low shards skating out
function burst(e, F, x, y) {
  F.shake(3); F.sfx('candle'); F.sfx('thud'); F.debris(x, y - 2, 6, ['#cceeee', '#8cc4d2', '#5296b4', '#2e6c94']);
  for (const [vx, vy] of [[-2.2, -2.6], [2.2, -2.6], [0.4, -3.6]]) { const s = F.shoot(e, { x, y: y - 4, vx, vy, g: 0.2, r: 3, dmg: Math.round(F.st(e).atk * 0.6), life: 60, parry: true, frames: ['shard0'], dur: 99, think: (s) => { s.frames[0] = 'shard' + dirIndex(s.vx, s.vy, 32); } }); s.frames = ['shard0']; }
}

// ---- Lancet: track, lock, fire (twice in his second phase)
function lance(e, F, tm, quick, go) {
  const p = F.p, st = F.st(e), P2 = e.ph === 2, track = Math.round((P2 ? 38 : 50) * quick), lock = 16, fire = 24, rest = 26, shot = track + lock + fire;
  const n = P2 ? 2 : 1, k = Math.floor((tm - 1) / shot), t = (tm - 1) % shot;
  if (k >= n) { e.aim = e.beam = null; e.glint = 0; if (tm > n * shot + rest) { go('drift'); e.dur = 18; } return; }
  if (t === 0) { F.face(e); e.sight = { a: k ? e.sight.a : 20, lock: false }; F.sfx('tick'); }
  const S = e.sight, h = hand(e, F), want = (Math.atan2(p.y - 30 - h[1], (p.x - h[0]) * e.face) * 180) / Math.PI;
  if (t < track) { S.a += F.clamp(F.clamp(want, -30, 75) - S.a, -2.2, 2.2); e.glint = 1; }
  else if (t === track) { S.lock = true; e.glint = 2; F.sfx('cast'); }
  const ai = F.clamp(Math.round((S.a + 30) / 17.5), 0, 6); F.anim(e, 'aim' + ai, t === 0);
  // the line from his fingertip along the sight to the first wall
  const a = (S.a * Math.PI) / 180, ux = Math.cos(a) * e.face, uy = Math.sin(a); let x = h[0], y = h[1], L = 0;
  while (L < 900 && !F.solid(x, y) && x > 0 && x < F.G.rw && y > 0 && y < F.G.rh) { x += ux * 4; y += uy * 4; L += 4; }
  S.x0 = h[0]; S.y0 = h[1]; S.ux = ux; S.uy = uy; S.L = L;
  if (t < track + lock) { e.aim = S; e.beam = null; return; }
  if (t === track + lock) { F.sfx('shot'); F.shake(3); e.glint = 0; }
  e.aim = null; e.beam = { x0: h[0], y0: h[1], ux, uy, L, t: t - track - lock };
  if (e.beam.t < fire - 4) for (let d = 10; d < L; d += 8) if (zap(F, h[0] + ux * d - 5, h[1] + uy * d - 5, 10, 10, st.atk, h[0])) break;
  if (e.beam.t % 3 === 0) spark(e, h[0] + ux * L, h[1] + uy * L, F.rnd(-1.4, 1.4), F.rnd(-2, 0), 18);
  if (t === shot - 1) e.beam = null;
}
function drawAim(ctx, e, cx, cy, F) {
  const a = e.aim; if (!a.L) return; const blink = a.lock ? true : (e.t >> 3) & 1;
  ctx.fillStyle = a.lock ? '#cceeee' : blink ? '#5296b4' : '#2e6c94';
  for (let d = 12; d < a.L; d += a.lock ? 4 : 8) ctx.fillRect(Math.round(a.x0 + a.ux * d - cx) - (a.lock ? 1 : 0), Math.round(a.y0 + a.uy * d - cy), a.lock ? 2 : 2, 2);
}
function drawBeam(ctx, e, cx, cy, F) {
  const b = e.beam, k = b.t < 3 ? 2 : b.t > 18 ? 0 : 1 + ((b.t >> 1) & 1);
  for (let d = 8; d < b.L; d += k === 2 ? 5 : 6) F.drawFrame(ctx, e, 'bead' + Math.min(2, k), b.x0 + b.ux * d - cx, b.y0 + b.uy * d - cy, false, null);
}

// ---- Orrery: moons wink in and turn, then each is flung
function orrery(e, F, tm, quick, go) {
  const p = F.p, st = F.st(e), P2 = e.ph === 2, n = P2 ? 5 : 3, spin = 160, every = Math.round(24 * quick);
  if (tm === 1) { F.anim(e, 'spread', true); F.face(e); F.sfx('cast'); e.moons = [];
    for (let i = 0; i < n; i++) { const m = F.shoot(e, { x: e.x, y: e.y - 70, r: P2 ? 9 : 7, dmg: Math.round(st.atk * 0.8), life: 2000, ghost: true, pierce: true, frames: P2 ? ['moonL0', 'moonL1'] : ['moon0', 'moon1'], dur: 14, i, glow: 20 });
      m.think = (s, F) => { if (s.free) return; const k = Math.min(1, s.t / 40), R = (P2 ? 70 + Math.sin(s.t * 0.025) * 52 : 58) * k, ang = s.t * (P2 ? 0.03 : 0.035) + (s.i / n) * Math.PI * 2;
        s.x = e.x + Math.cos(ang) * R; s.y = e.y - 70 + Math.sin(ang) * R * 0.8; s.r = s.t > 30 ? (P2 ? 9 : 7) : -999; if (s.t < 30) s.frames = (s.t >> 1) & 1 ? ['mark1'] : P2 ? ['moonL0'] : ['moon0']; else if (!s.flash) s.frames = P2 ? ['moonL0', 'moonL1'] : ['moon0', 'moon1']; };
      e.moons.push(m); } }
  if (tm === 12) F.anim(e, 'spreadHold');
  // THE ASTROLABE: a moon on its round (or flashing, about to be flung), cut by his blade from outside the ring, is knocked
  // back into the Seer and shatters on the star in him: the rest wink out, and he sinks to the floor open
  e.cue = null;
  for (const m of e.moons) { if (m.free || m.dead || m.back || m.t < 30) continue; e.cue = e.cue || [m.x, m.y, Math.sign(m.x - e.x) || 1];
    if (outside(e, F, m) && struck(e, F, [m.x - 11, m.y - 11, 22, 22], 'moon' + m.i)) { m.back = true; m.free = true; m.ghost = true; m.dmg = 0; m.r = -999; F.sfx('glint'); F.freeze(3);
      m.think = (s, F) => { const tx = e.x, ty = e.y - 70, dx = tx - s.x, dy = ty - s.y, d = Math.hypot(dx, dy) || 1; s.vx = (dx / d) * 6.5; s.vy = (dy / d) * 6.5; if (d < 12) { s.dead = true; shatter(e, F, s.x, s.y); } }; } }
  if (tm > 30 && tm < spin) { F.face(e); e.x += F.clamp((e.home - e.x) * 0.004, -0.4, 0.4); }
  // each in turn: it flashes, then it flies at him
  const k = Math.floor((tm - spin) / every), t = (tm - spin) % every;
  if (tm >= spin && k < e.moons.length) { const m = e.moons[k];
    if (t === 0) { m.flash = true; m.frames = ['mark3', P2 ? 'moonL0' : 'moon0']; m.dur = 3; F.sfx('tick'); }
    if (t === every - 1) { const dx = p.x - m.x, dy = p.y - 28 - m.y, d = Math.hypot(dx, dy) || 1, sp = P2 ? 3.8 : 3.2; m.free = true; m.flash = false; m.vx = (dx / d) * sp; m.vy = (dy / d) * sp; m.home = 0.025; m.life = m.t + 220; m.ghost = false; m.pierce = false; m.frames = P2 ? ['moonL0', 'moonL1'] : ['moon0', 'moon1']; m.dur = 8; m.onEnd = (s, F) => { if (s.t < s.life) burst(e, F, s.x, s.y); }; F.sfx('dash'); } }
  if (tm === spin + n * every + 4) F.anim(e, 'release', true);
  e.cueSafe = !!e.cue;   // (for the bots: a moon to strike)
  if (tm > spin + n * every + 40) { e.moons = []; e.cue = e.cueSafe = null; go('drift'); e.dur = 22; }
}
const STUN = 75;
// he is outside the ring, striking the moon inward: the moon stands between him and the middle of its round, and he stands
// more than 64 px out from it, his feet on the floor (a man in under the Seer, or hopping at him, cannot knock one back)
const outside = (e, F, m, c) => { const p = F.p, cx = c ? c.x : e.x; return p.onGround && Math.sign(m.x - cx) === Math.sign(p.x - cx) && Math.abs(p.x - cx) > Math.max(Math.abs(m.x - cx) + 8, 64); };
// a moon home in him: the others wink out, the eclipse (if he was gathering it) dies, and he reels
function shatter(e, F, x, y) {
  burst(e, F, x, y); F.shake(6); F.sfx('door');
  for (const m of e.moons || []) if (!m.dead && !m.back) { m.dead = true; spark(e, m.x, m.y, 0, -0.6, 20); }
  e.moons = []; e.vd = null; e.ering = null; e.cue = e.cueSafe = null; e.aim = e.beam = null; e.glint = 0;
  e.st = 'stun'; e.tm = 0;
}

// ---- Eclipse (second phase): rise over the middle, the black star, the pull, the two rings
function eclipse(e, F, tm, go, glide) {
  const p = F.p, st = F.st(e);
  // he rises to one side of Straker and above him, where the camera still holds the black star
  if (tm === 1) { F.anim(e, 'drift'); F.sfx('rise'); const s = p.x > F.G.rw / 2 ? -1 : 1; e.ex = F.clamp(p.x + s * 130, 90, F.G.rw - 90); e.ey = F.clamp(p.y - 24, 200, e.fl - 50); }
  if (tm < 40) { glide(e.ex, e.ey, 2.4); F.face(e); return; }
  if (tm === 40) { F.anim(e, 'gather', true); e.vd = { x: e.x + e.face * 26, y: e.y - 80, k: 0 }; F.sfx('rise'); e.ering = [0, 1, 2].map((i) => ({ i, x: e.vd.x, y: e.vd.y })); }
  // three moons hold the black star on its round; one cut out of it is knocked into the star and the eclipse breaks on him
  if (e.ering && tm > 40 && tm < 140) { e.cue = null; for (const m of e.ering) { if (m.back) continue; const a = tm * 0.04 + (m.i / 3) * Math.PI * 2, R = 40 + Math.min(1, (tm - 40) / 30) * 14; m.x = e.vd.x + Math.cos(a) * R; m.y = e.vd.y + Math.sin(a) * R * 0.8; e.cue = e.cue || [m.x, m.y, Math.sign(m.x - e.vd.x) || 1];
      if (tm > 56 && e.vd.k >= 1 && outside(e, F, m, e.vd) && struck(e, F, [m.x - 11, m.y - 11, 22, 22], 'emoon' + m.i)) { m.back = true; F.sfx('glint'); F.freeze(3); } }
    for (const m of e.ering) if (m.back) { const dx = e.vd.x - m.x, dy = e.vd.y - m.y, d = Math.hypot(dx, dy) || 1; m.x += (dx / d) * 6.5; m.y += (dy / d) * 6.5; if (d < 10) { shatter(e, F, m.x, m.y); return; } } }
  if (e.ering && tm > 40) e.cueSafe = !!e.cue;
  if (tm >= 140 && e.ering) { e.ering = null; e.cue = e.cueSafe = null; }
  if (tm < 140) { e.vd.x = e.x + e.face * 26; e.vd.y = e.y - 80; e.vd.k = Math.min(3, Math.floor((tm - 40) / 22));
    if (tm > 60 && tm < 130 && !p.dead && p.state !== 'dash') { const dx = e.vd.x - p.x, s = Math.sign(dx); if (Math.abs(dx) > 30 && !F.wallAt(p.x + s * 0.7, p.y, 6, 40)) p.x += s * 0.7; }
    if (tm % 2 === 0) { const a = Math.random() * Math.PI * 2, r = 120; spark(e, e.vd.x + Math.cos(a) * r, e.vd.y + Math.sin(a) * r, -Math.cos(a) * 3.4, -Math.sin(a) * 3.4, 34); }
    return; }
  if (tm === 140 || tm === 164) {   // the two rings of shards
    F.anim(e, 'nova', tm === 140); F.shake(7); F.sfx('candle'); F.sfx('shot');
    for (let i = 0; i < 16; i++) { const a = ((i + (tm === 164 ? 0.5 : 0)) / 16) * Math.PI * 2, ux = Math.cos(a), uy = Math.sin(a);
      F.shoot(e, { x: e.vd.x + ux * 12, y: e.vd.y + uy * 12, vx: ux * 2.9, vy: uy * 2.9, r: 4, dmg: Math.round(st.atk * 0.8), life: 230, parry: true, frames: ['shard' + dirIndex(ux, uy, 32)], dur: 99 }); } }
  if (tm > 164 && tm < 200) e.vd.k = Math.max(0, 3 - Math.floor((tm - 164) / 9));
  if (tm === 200) e.vd = null;
  if (tm > 230) { go('drift'); e.dur = 18; }
}

// ---- the dome cracks (second phase): icicles let go of the vault, a mark under each and frost drifting down first
function icicles(e, F) {
  const p = F.p; e.ict = (e.ict || 90) - 1;
  if (e.ict <= 0 && e.st !== 'eclipse' && e.st !== 'break') { e.ict = 150 + Math.floor(Math.random() * 90);
    for (const dx of [F.rnd(-50, 50), F.rnd(70, 120) * (Math.random() < 0.5 ? -1 : 1)]) { const x = F.clamp(p.x + dx, 60, F.G.rw - 60), y = groundAt(F, x, 40); if (y !== null) e.drops.push({ x, y, t: 0, warn: 46 }); } }
  for (const d of e.drops) { d.t++;
    if (d.t < d.warn && d.t % 6 === 0) spark(e, d.x + F.rnd(-6, 6), Math.max(F.G.cam.y - 10, 40), 0, 2.2, 60);
    if (d.t === d.warn) { const s = F.shoot(e, { x: d.x, y: Math.max(40, F.G.cam.y - 30), vx: 0, vy: 1, g: 0.32, r: 5, dmg: F.st(e).atk, life: 200, frames: ['icicle0', 'icicle1'], dur: 6, ghost: true, glow: 14, think: (s) => { if (s.y > s.ty - 4) s.dead = true; }, onEnd: (s, F) => burst(e, F, s.x, s.ty) }); s.ty = d.y; } }
  e.drops = e.drops.filter((d) => d.t <= d.warn);
}
