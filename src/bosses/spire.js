// The boss of the Throne Spire: Velscour, the Dark Lord. The last fight. Art: tools/art/bosses/spire.mjs -> atlas boss_spire.
// He waits on his throne on the dais, the sword planted between his knees. When the gates fall he stands.
// THE LORD (his whole life down to half):
//   the Rift     he draws his cloak round him and is gone; he stands again beside the hero, the blade drawn back level
//                with a glint at its point, and drives it the length of two men (duck under it, or jump it).
//   the Pillars  he lifts the sword and drives its point into the flags: runes kindle under the hero and either side,
//                and pillars of violet fire go up out of them; a second ring follows where the hero stands then.
//   the Glass    his free hand up: shards of black glass gather in an arc over him, each turned on the hero, and fly
//                one by one (the hero's blade knocks them out of the air).
//   the Cut      close by, he lifts the sword over his shoulder, brings it down before him and back up (step away).
//   Below three quarters he gathers more glass and sets more pillars.
// THE UNBOUND (half his life, then a quarter): he kneels before his throne, the fire in him breaks out, the throne
// bursts, and he rises out of a column of violet fire behind the dais, a giant of black glass, its head and its two
// hands apart from its body. Its blows are all shown first:
//   the Fist     a hand rises over the hero and clenches (a rune under it), then falls; a crest of glass runs out both
//                ways along the floor (jump it). The fist lies on the floor a while after: strike it.
//   the Sweep    a hand goes to one end of the hall and drums its claws on the floor, then sweeps the length of it
//                (jump the hand).
//   the Gaze     his eyes kindle and a burning mark shows where it starts; the gaze then walks across the floor and
//                the ledges, a flame where it strikes (jump the flame).
//   After every third blow he sinks into his fire, his hands spread on the floor and his head low: strike his head.
// At a quarter he roars, the glass of him splits, and the hall changes: fire runs along both ends of the floor for the
// rest of the fight, stones of his tower fall burning slantwise on runes, both fists fall in turn, the gaze walks there
// and back, and everything is quicker. When he dies the glass cracks through, lights, and bursts; out of it the Lord
// falls to his knees on the dais and goes to ash, and his sword is left standing in the floor until it too is gone.
const TT = 16, ZB = { x: 0, y: 0, face: 1 };
const zap = (F, x, y, w, h, dmg, fromX) => { ZB.x = fromX; return F.strike(ZB, [x - fromX, y, w, h], dmg); };
const groundAt = (F, x, y0) => F.floorAt(x, y0, F.G.rh, false);
const surfAt = (F, x, y0) => F.floorAt(x, y0, F.G.rh, true);
const dirIndex = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / (Math.PI * 2)) * n) % n) + n) % n;
const ease = (t) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));
// the giant's measures (px): the waist above the dais top, the head above the waist, the shoulders, each hand's wrist
// above its lowest point (tools/art/bosses/spire.mjs: WRIST), where the hands hang at rest, how far he sinks to stoop
const WAIST = 70, HEADY = 134, SHX = 80, SHY = 88, WR = { open: 81, fist: 59, flat: 40 }, HOME = 150, STOOP = 96;
const NAMES = ['Velscour, the Dark Lord', 'Velscour Unbound'];
const LORD_ATTACKS = ['rift', 'pillars', 'glass', 'cut'];
const VIO = ['#2a0a3a', '#5a1470', '#8a2aa6', '#b85ad0', '#e09af0', '#fff0ff'];
// a dither screen over the world (drawn in the browser only): the hall darkening, and the flashes when he breaks
const PATS = {};
function screen(ctx, col, level) {
  const k = col + level; if (PATS[k]) return PATS[k]; const c = document.createElement('canvas'); c.width = c.height = 4; const x = c.getContext('2d'), B = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  x.fillStyle = col; for (let i = 0; i < 16; i++) if (B[i] < level) x.fillRect(i & 3, i >> 2, 1, 1); return (PATS[k] = ctx.createPattern(c, 'repeat'));
}

// the throne room: a two-step dais in the middle for the throne (and the fire he rises from), a lattice of ledges up
// both storeys that keeps clear of the middle, where the giant stands; statues of him either side of the dais,
// obelisks, candelabra, urns and orbs along the floor, lancet windows high in the walls, chandeliers and banners at
// the vault. Everything relative to the room.
export function layout(W, F0) { const m = W >> 1; return { m, dais: [m - 6, m + 5], edge: [4, Math.round(W * 0.15)] }; }

export default {
  area: 'spire', id: 'spire', name: NAMES[0],
  hp: 300, atk: 18, def: 4, xp: 1200, gold: [700, 1000], w: 28, h: 120, fly: true, armour: true, touch: 0.4,
  weak: ['holy'], resist: ['dark'], immune: [], bloodless: true,

  arena(r, A) {
    const F0 = A.floor, W = A.W, m = W >> 1, col = (f) => Math.round(W * f), T = A.T;
    A.solid(m - 6, F0 - 2, m + 5, F0 - 1); A.set(m - 8, F0 - 1, T.UP); A.set(m - 7, F0 - 2, T.UP); A.solid(m - 7, F0 - 1, m - 7, F0 - 1); A.set(m + 6, F0 - 2, T.DOWN); A.set(m + 7, F0 - 1, T.DOWN); A.solid(m + 6, F0 - 1, m + 6, F0 - 1);
    const ledge = (f, up) => { if (F0 - up >= 6) { const c = col(f); A.plat(c - 3, c + 2, F0 - up); } };
    for (const [fs, up] of [[[0.12, 0.88], 5], [[0.25, 0.75], 9], [[0.38, 0.62], 13], [[0.25, 0.75], 17], [[0.38, 0.62], 21], [[0.5], 25], [[0.38, 0.62], 29], [[0.25, 0.75], 33], [[0.12, 0.88], 37], [[0.25, 0.75], 41]]) for (const f of fs) ledge(f, up);
    A.feat('feat2', col(0.31), F0); A.feat('feat2', col(0.69), F0); A.feat('feat3', m - 5, F0 - 2); A.feat('feat3', m + 4, F0 - 2);
    A.feat('feat1', col(0.21), F0); A.feat('feat1', col(0.79), F0); A.feat('feat4', col(0.4), F0); A.feat('feat4', col(0.6), F0); A.feat('feat5', col(0.07) + 2, F0); A.feat('feat5', W - 3 - col(0.07), F0);
    if (F0 - 24 >= 12) { A.feat('feat0', col(0.19), F0 - 22); A.feat('feat0', col(0.81), F0 - 22); A.feat('feat0', m, F0 - 30); }
    A.feat('hang0', col(0.3), 2); A.feat('hang0', col(0.7), 2); A.feat('hang1', col(0.16), 2); A.feat('hang1', col(0.84), 2); A.feat('hang1', col(0.44), 2); A.feat('hang1', col(0.56), 2);
    A.ent('candle', 6, F0); A.ent('candle', W - 7, F0);
  },

  init(e, F) {
    e.base = e.y; e.cx = e.x; e.top = groundAt(F, e.x, e.y - 80) ?? e.y; e.y = e.top;
    e.ph = 0; e.st = 'throne'; e.tm = 0; e.face = -1; e.fx = []; e.marks = []; e.waves = []; e.burns = []; e.sh = []; e.last = ''; e.n = 0;
    e.throne = true; e.sink = 300; e.sinkT = 0; e.hdx = 0; e.hdy = 0; e.hdyT = 0; e.fireY = 0; e.dim = 0; e.blaze = 0; e.beam = null; e.edgeK = 0; e.mt = 120;
    e.hands = [-1, 1].map((s) => ({ s, x: e.x + s * HOME, y: e.top + 90, k: 'open', st: 'home', vy: 0, t: 0 }));
    F.anim(e, 'seat');
  },

  hit(e, dmg, a, F) {
    if (e.st === 'kill') return;
    if (e.ph === 0) {
      if (e.st === 'throne' || e.st === 'wake' || e.hide) return false;
      if (e.hp - dmg <= e.hpMax * 0.5) { e.hp = Math.round(e.hpMax * 0.5) + dmg; e.st = 'trans'; e.tm = 0; e.ph = 1; }
      return;
    }
    if (e.st === 'trans' || e.st === 'crack' || e.pend) return false;
    if (e.ph === 2 && e.hp - dmg <= e.hpMax * 0.25) { e.hp = Math.round(e.hpMax * 0.25) + dmg; e.pend = true; }
  },

  think(e, F) {
    if (!F.an(e)) return;
    const tm = ++e.tm; tickFx(e, F);
    if (e.blaze > 0) e.blaze--;
    if (e.ph === 0) lord(e, F, tm);
    else if (e.st === 'trans') transform(e, F, tm);
    else colossus(e, F, tm);
    e.dim += (((e.st === 'trans' && tm < 300) ? 9 : 0) - e.dim) * 0.05;
  },

  draw(ctx, e, sx, sy, F) {
    const G = F.G, cx = e.x - sx, cy = e.y - sy, t = G.tick || e.t;
    if (e.dim > 0.6) { ctx.fillStyle = screen(ctx, '#04030c', Math.round(e.dim)); ctx.fillRect(0, 0, G.ww || G.vw, G.wh || G.vh); }
    if (e.edgeK > 0) drawEdges(ctx, e, cx, cy, F, t);
    if (e.ph > 0 && !e.shat && (e.st !== 'trans' || e.tm > 168)) drawGiant(ctx, e, cx, cy, F, t);
    else if (e.shat && e.fireY < 118) { clipTo(ctx, e.top - cy, F); F.drawFrame(ctx, e, 'fire' + ((t >> 2) & 3), e.cx - cx, e.top + e.fireY - cy, false, null); ctx.restore(); }
    if (e.throne) F.drawFrame(ctx, e, 'throne', e.cx - cx, e.top - cy, false, null);
    for (const m of e.marks) drawMark(ctx, e, m, cx, cy, F, t);
    for (const b of e.burns) F.drawFrame(ctx, e, 'burn' + (b.t < 10 ? 2 : b.t < 20 ? 1 : 0), b.x - cx, b.y - cy, false, null);
    if (e.sword) F.drawFrame(ctx, e, e.sword, e.sx - cx, e.top - cy, false, null);
    const lordShown = e.ph === 0 ? !e.hide : e.st === 'trans' ? e.tm < 170 && !e.hide : !!e.lordBack;
    if (lordShown) { F.drawAnim(ctx, e, sx, sy); const an = e.anim;
      if ((an === 'tellL' || an === 'tellC' || an === 'raise') && !e.hide) { const q = anchor(e, F, 'tip'); F.drawFrame(ctx, e, 'glint' + ((t >> 2) & 1), q[0] - cx, q[1] - cy, false, null); } }
    for (const s of e.sh) { const p = F.p, k = dirIndex(p.x - s.x, p.y - 30 - s.y, 16); F.drawFrame(ctx, e, s.t < 8 && (s.t & 2) ? 'glint1' : 'gs' + k, s.x - cx, s.y - cy, false, null); }
    for (const w of e.waves) F.drawFrame(ctx, e, 'crest' + ((w.t >> 2) & 1), w.x - cx, w.y - cy, w.dir < 0, null);
    if (e.beam) drawBeam(ctx, e, cx, cy, F, t);
    for (const f of e.fx) {
      if (f.k === 'chip') F.drawFrame(ctx, e, 'chip' + f.c, f.x - cx, f.y - cy, f.c & 1 ? true : false, null);
      else if (f.k === 'puff') F.drawFrame(ctx, e, `puff${f.r}_${(f.t >> 3) & 1}`, f.x - cx, f.y - cy, false, null);
      else { ctx.fillStyle = VIO[f.t & 4 ? 4 : 2]; ctx.fillRect(Math.round(f.x - cx), Math.round(f.y - cy), 2, 2); }
    }
    if (e.blaze > 0) { ctx.fillStyle = screen(ctx, e.blaze & 2 ? '#fff0ff' : '#e09af0', e.blaze > 4 ? 12 : 6); ctx.fillRect(0, 0, G.ww || G.vw, G.wh || G.vh); }
  },

  die(e, F) {
    killShots(e, F); e.marks.length = 0; e.waves.length = 0; e.sh.length = 0; e.beam = null; e.edgeK = 0;
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.hk = 'die'; F.shake(12); F.sfx('door'); F.sfx('groan');
    for (const h of e.hands) { h.st = 'fall'; h.k = 'flat'; }
    return true;
  },
  // the glass cracks through and lights, flashes, and bursts; the fire sinks; the Lord falls out of it onto the dais,
  // kneels, and goes to ash; the sword stands in the floor a while, and goes too
  dieThink(e, F) {
    const tm = ++e.tm; tickFx(e, F); if (e.blaze > 0) e.blaze--;
    e.dim += ((tm < 220 ? 7 : 0) - e.dim) * 0.04;
    const waist = e.top - WAIST + e.sink;
    if (!e.shat) {
      F.shake(3); for (const h of e.hands) { const g = groundAt(F, h.x, e.top - 40) ?? e.base; h.y += (g - h.y) * 0.08; }
      if (tm % 3 === 0) spark(e, e.cx + F.rnd(-80, 80), waist - F.rnd(0, 200), F.rnd(-1.5, 1.5), F.rnd(-3, -0.5), 40);
      if (tm === 40) F.sfx('groan');
      if (tm === 56 || tm === 68 || tm === 76) { e.blaze = 3; F.sfx('candle'); }
      if (tm === 84) {   // the glass bursts
        e.shat = true; e.blaze = 9; F.freeze(10); F.shake(20); F.sfx('thud'); F.sfx('candle'); F.sfx('squelch');
        F.debris(e.cx, waist - 80, 24, ['#06040a', '#2a1c3a', '#56406a', '#b85ad0', '#e09af0']);
        for (let i = 0; i < 56; i++) { const a = F.rnd(-Math.PI, 0), v = F.rnd(1.5, 6.5), bx = e.cx + F.rnd(-90, 90), by = waist - F.rnd(10, 200); e.fx.push({ k: 'chip', c: i & 3, x: bx, y: by, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 1, g: 0.22, t: 0, life: 80 + (i % 30), land: true }); }
        for (const h of e.hands) for (let i = 0; i < 8; i++) e.fx.push({ k: 'chip', c: i & 3, x: h.x + F.rnd(-30, 30), y: h.y - F.rnd(0, 30), vx: F.rnd(-3, 3), vy: F.rnd(-5, -1), g: 0.22, t: 0, life: 90, land: true });
      }
      return;
    }
    if (e.fireY < 120) e.fireY += 1.4;
    if (tm === 112) { e.lordBack = true; e.x = e.cx; e.y = e.top; e.face = F.p.x < e.x ? -1 : 1; F.anim(e, 'crumble', true); F.sfx('thud'); F.shake(6); e.sword = 'sword'; e.sx = e.x + e.face * 37;
      for (let i = 0; i < 6; i++) puff(e, F, e.x + F.rnd(-26, 26), e.y - F.rnd(10, 100), i & 1); }
    if (tm > 140 && tm < 200 && tm % 4 === 0) puff(e, F, e.x + F.rnd(-22, 22), e.y - F.rnd(10, 110), 0, -0.5);
    if (tm === 200) e.lordBack = false;
    if (tm === 230) e.sword = 'swordD0'; if (tm === 250) e.sword = 'swordD1'; if (tm === 270) e.sword = null;
    if (tm > 290) F.gone(e);
  },
};

// ---------------------------------------------------------------- shared
function killShots(e, F) { for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true; }
function spark(e, x, y, vx, vy, life) { e.fx.push({ k: 'spark', x, y, vx, vy, g: 0, t: 0, life }); }
function puff(e, F, x, y, r, vy = -0.4) { e.fx.push({ k: 'puff', r, x, y, vx: F.rnd(-0.3, 0.3), vy, g: 0, t: 0, life: 34 }); }
function anchor(e, F, k) { const an = F.an(e), i = F.frame(e), h = an && an[k] ? an[k][i] : [0, -100]; return [e.x + e.face * h[0], e.y + h[1]]; }
function tickFx(e, F) {
  const st = F.st(e);
  for (const f of e.fx) { f.t++; f.vy += f.g; f.x += f.vx; f.y += f.vy; if (f.land && f.vy > 0 && F.solid(f.x, f.y + 2)) { f.vy *= -0.3; f.vx *= 0.5; f.y -= 2; if (Math.abs(f.vy) < 0.6) { f.vy = f.g = 0; f.vx = 0; } } }
  e.fx = e.fx.filter((f) => f.t < f.life);
  for (const b of e.burns) b.t++; e.burns = e.burns.filter((b) => b.t < 30);
  // the runes and the pillars out of them
  for (const m of e.marks) { m.t++;
    if (m.k === 'pillar') { if (m.t === m.warn) { F.sfx('cast'); F.shake(2); } if (m.t > m.warn + 3 && m.t < m.warn + 36) zap(F, m.x - 12, m.y - 130, 24, 130, st.atk, m.x); }
  }
  e.marks = e.marks.filter((m) => m.t < m.warn + (m.k === 'pillar' ? 44 : 4));
  // the crests running along the floor
  for (const w of e.waves) { w.t++; w.x += w.dir * (w.v || 3.6); const g = F.floorAt(w.x + w.dir * 12, w.y - 8, w.y + 8, false);
    if (g === null || Math.abs(g - w.y) > 2 || w.t > 140) w.dead = true; else zap(F, w.x - 12, w.y - 22, 24, 22, st.atk, w.x - w.dir * 20); }
  e.waves = e.waves.filter((w) => !w.dead);
}
function clipTo(ctx, y, F) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, F.G.ww || F.G.vw, Math.max(0, y)); ctx.clip(); }
function drawMark(ctx, e, m, cx, cy, F, t) {
  if (m.t < m.warn) { F.drawFrame(ctx, e, 'rune' + (m.t > m.warn - 14 ? (m.t >> 1) & 1 : (m.t >> 3) & 1), m.x - cx, m.y - 2 - cy, false, null); return; }
  if (m.k !== 'pillar') return; const k = m.t - m.warn; F.drawFrame(ctx, e, 'pillar' + (k < 5 ? 0 : k > 36 ? 3 : 1 + ((k >> 2) & 1)), m.x - cx, m.y - cy, (k >> 3) & 1 ? true : false, null);
}

// ---------------------------------------------------------------- the Lord
function lord(e, F, tm) {
  const p = F.p, st = F.st(e), d = Math.abs(F.dx(e)), go = (s) => { e.st = s; e.tm = 0; }, quick = e.hp < e.hpMax * 0.75, G = F.G;
  const settle = (dur) => { F.anim(e, 'idle'); go('walk'); e.dur = dur; };
  switch (e.st) {
    case 'throne': go('wake'); e.harmless = true; e.face = p.x < e.x ? -1 : 1; F.anim(e, 'seat'); break;
    case 'wake':   // he lifts his head, stands, and comes down off the dais with the sword planted before him
      if (tm === 24) { F.anim(e, 'rise', true); F.sfx('rise'); F.shake(3); }
      if (tm > 52 && tm < 92) { if (tm === 53) F.anim(e, 'walk'); const nx = e.x + e.face * 1.2, g = groundAt(F, nx, e.y - 40); if (g !== null && Math.abs(g - e.y) < 34) { e.x = nx; e.y = g; } }
      if (tm === 92) { F.anim(e, 'plant', true); F.shake(8); F.sfx('thud'); F.sfx('door'); for (let i = 0; i < 6; i++) puff(e, F, e.x + F.rnd(-30, 30), e.y - F.rnd(0, 20), i & 1, -0.3); }
      if (tm > 130) { e.harmless = false; settle(30); }
      break;
    case 'walk': {
      F.face(e); const want = 110;
      if (d > want + 20 || d < want - 50) { const dir = d > want ? e.face : -e.face, nx = e.x + dir * 1.15, g = groundAt(F, nx, e.y - 40);
        if (g !== null && Math.abs(g - e.y) < 34 && nx > 70 && nx < G.rw - 70 && !F.wallAt(nx, g, 12, 60)) { e.x = nx; e.y = g; F.anim(e, 'walk'); } else F.anim(e, 'idle'); }
      else F.anim(e, 'idle');
      if (tm > (e.dur || 50) * (quick ? 0.8 : 1)) { const opts = LORD_ATTACKS.filter((k) => k !== e.last && (k !== 'cut' || d < 150)); const k = d < 90 && e.last !== 'cut' ? 'cut' : opts[Math.floor(Math.random() * opts.length)]; e.last = k; go(k); }
      break;
    }
    case 'rift': rift(e, F, tm, st, settle); break;
    case 'pillars': pillars(e, F, tm, quick, settle); break;
    case 'glass': glass(e, F, tm, st, quick, settle); break;
    case 'cut': cut(e, F, tm, st, settle); break;
  }
  e.box = e.hide ? [e.x - 1, e.y - 2, 2, 2] : [e.x - 15, e.y - 122, 30, 122];
}
function rift(e, F, tm, st, settle) {
  const p = F.p, G = F.G;
  if (tm === 1) { F.anim(e, 'wrap', true); F.face(e); F.sfx('cast'); }
  if (tm === 12) { F.anim(e, 'fade', true); for (let i = 0; i < 5; i++) puff(e, F, e.x + F.rnd(-20, 20), e.y - F.rnd(10, 110), i & 1); }
  if (tm === 24) { e.hide = true; e.harmless = true; }
  if (tm === 40) {   // he stands again beside the hero, on whatever he stands on (or in the air level with him)
    let s = Math.random() < 0.5 ? 1 : -1; if (p.x + s * 150 < 70 || p.x + s * 150 > G.rw - 70) s = -s;
    e.x = F.clamp(p.x + s * 150, 70, G.rw - 70); const g = surfAt(F, e.x, p.y - 40); if (g !== null && Math.abs(g - p.y) < 20) { e.y = g; e.air = false; } else { e.y = p.y; e.air = true; }
    F.face(e); F.anim(e, 'appear', true); e.hide = false; F.sfx('cast'); for (let i = 0; i < 6; i++) puff(e, F, e.x + F.rnd(-20, 20), e.y - F.rnd(10, 110), i & 1);
  }
  if (tm === 52) F.anim(e, 'tellL');
  if (tm === 82) { F.anim(e, 'lunge'); F.sfx('dash'); F.sfx('swing'); e.lx = F.clamp(e.x + e.face * 190, 60, G.rw - 60); }
  if (tm > 82 && tm <= 100) {   // the thrust: the blade level at his hip, over a crouch and under a jump
    const nx = e.x + e.face * 11; if ((e.face > 0 ? nx < e.lx : nx > e.lx) && !F.wallAt(nx, e.y, 12, 60)) e.x = nx;
    zap(F, e.x + (e.face > 0 ? 14 : -90), e.y - 74, 76, 22, st.atk, e.x); if (tm % 3 === 0) spark(e, e.x - e.face * 20, e.y - 60 + F.rnd(-8, 8), -e.face * 2, F.rnd(-0.6, 0.6), 16);
  }
  if (tm === 101) { F.anim(e, e.air ? 'float' : 'idle'); e.harmless = false; }
  if (tm > 101) {   // the recovery (strike him now); down out of the air if he came there
    if (e.air) { const g = groundAt(F, e.x, e.y - 10); if (g !== null && g > e.y + 2) e.y += 2.4; else { e.air = false; if (g !== null) e.y = g; F.anim(e, 'idle'); } }
    if (tm > 136 && !e.air) settle(40);
  }
}
function pillars(e, F, tm, quick, settle) {
  const p = F.p, G = F.G;
  if (tm === 1) { F.anim(e, 'raise', true); F.face(e); F.sfx('rise'); }
  const ring = (offs) => { for (const dx of offs) { const x = F.clamp(p.x + dx, 50, G.rw - 50), y = surfAt(F, x, p.y - 50) ?? groundAt(F, x, 40); if (y !== null) e.marks.push({ k: 'pillar', x, y, t: 0, warn: 40 }); } F.sfx('tick'); };
  if (tm === 26) { F.anim(e, 'plant', true); F.shake(6); F.sfx('thud'); ring(quick ? [0, -100, 100, -200, 200] : [0, -110, 110]); }
  if (tm === 26 + 64) ring(quick ? [-50, 50, -150, 150] : [-55, 55]);
  if (tm > 26 + 64 + 90) settle(40);
}
function glass(e, F, tm, st, quick, settle) {
  const p = F.p, n = quick ? 9 : 7, gap = 5;
  if (tm === 1) { F.anim(e, 'cast', true); F.face(e); F.sfx('cast'); e.sh.length = 0; }
  if (tm > 4 && tm <= 4 + n * gap && (tm - 4) % gap === 0) { const i = (tm - 4) / gap - 1, a = Math.PI * (-0.92 + (i / (n - 1)) * 0.84); e.sh.push({ x: e.x + e.face * 10 + Math.cos(a) * 62, y: e.y - 124 + Math.sin(a) * 36, t: 0 }); F.sfx('tick'); }
  for (const s of e.sh) s.t++;
  const f0 = 4 + n * gap + 24;
  if (tm >= f0 && (tm - f0) % 8 === 0 && e.sh.length) { const s = e.sh.shift(), dx = p.x - s.x, dy = p.y - 30 - s.y, l = Math.hypot(dx, dy) || 1, k = dirIndex(dx, dy, 16);
    F.shoot(e, { x: s.x, y: s.y, vx: (dx / l) * 4.2, vy: (dy / l) * 4.2, r: 5, dmg: st.atk, life: 170, ghost: true, parry: true, frames: ['gs' + k], dur: 99 }); F.sfx('shot'); }
  if (tm > f0 + n * 8 + 30) settle(45);
}
function cut(e, F, tm, st, settle) {
  const p = F.p, d = Math.abs(F.dx(e));
  if (tm === 1) { F.anim(e, 'tellC'); F.face(e); F.sfx('rise'); }
  if (tm < 24 && d > 70) { const nx = e.x + e.face * 1.2, g = groundAt(F, nx, e.y - 40); if (g !== null && Math.abs(g - e.y) < 4) e.x = nx; }
  if (tm === 24) { F.anim(e, 'cut1', true); F.sfx('swingHeavy'); }
  if (tm > 25 && tm < 32) { zap(F, e.x + (e.face > 0 ? 6 : -104), e.y - 120, 98, 120, st.atk, e.x); const nx = e.x + e.face * 2, g = groundAt(F, nx, e.y - 40); if (g !== null && Math.abs(g - e.y) < 4) e.x = nx; }
  if (tm === 44) { F.anim(e, 'cut2', true); F.sfx('swingHeavy'); }
  if (tm > 46 && tm < 52) zap(F, e.x + (e.face > 0 ? 6 : -100), e.y - 134, 94, 134, st.atk, e.x);
  if (tm === 72) F.anim(e, 'idle');
  if (tm > 92) settle(40);
}

// ---------------------------------------------------------------- half his life: the Unbound
function transform(e, F, tm) {
  const p = F.p, G = F.G;
  e.harmless = true; e.box = [e.x - 15, e.y - 122, 30, 122];
  if (tm === 1) { killShots(e, F); e.marks.length = 0; e.sh.length = 0; e.hide = false; e.air = false; F.anim(e, 'hurt', true); F.shake(8); F.sfx('groan'); }
  if (tm === 22) { F.anim(e, 'wrap', true); F.sfx('cast'); }
  if (tm === 32) { F.anim(e, 'fade', true); for (let i = 0; i < 6; i++) puff(e, F, e.x + F.rnd(-20, 20), e.y - F.rnd(10, 110), i & 1); }
  if (tm === 44) e.hide = true;
  if (tm === 60) {   // kneeling before his throne
    e.x = e.cx + 34 * (p.x < e.cx ? -1 : 1); e.y = e.top; e.face = p.x < e.x ? -1 : 1; e.hide = false; F.anim(e, 'kneel'); F.sfx('cast');
    for (let i = 0; i < 6; i++) puff(e, F, e.x + F.rnd(-24, 24), e.y - F.rnd(10, 90), i & 1);
  }
  if (tm > 60 && tm < 150 && tm % 2 === 0) { const a = Math.random() * Math.PI * 2, r = 150; spark(e, e.x + Math.cos(a) * r, e.y - 60 + Math.sin(a) * r, -Math.cos(a) * 4, -Math.sin(a) * 4, 36); }
  if (tm > 60 && tm < 170) F.shake(Math.floor((tm - 60) / 30));
  if (tm === 90 || tm === 124) F.sfx('rise');
  if (tm === 140) { F.anim(e, 'burst'); F.sfx('door'); F.shake(10); }
  if (tm === 170) {   // the throne bursts and the Lord is gone into the fire
    e.blaze = 10; e.throne = false; F.freeze(8); F.shake(16); F.sfx('thud'); F.sfx('candle');
    F.debris(e.cx, e.top - 80, 30, ['#06040a', '#1c1228', '#3c2a50', '#6a2a74', '#d9a633']);
    for (let i = 0; i < 30; i++) { const a = F.rnd(-Math.PI, 0), v = F.rnd(2, 6); e.fx.push({ k: 'chip', c: i & 3, x: e.cx + F.rnd(-30, 30), y: e.top - F.rnd(20, 160), vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0.22, t: 0, life: 70 + (i % 20), land: true }); }
    e.x = e.cx; e.y = e.top; e.fireY = 118;
  }
  if (tm > 170) {   // up out of the fire
    const k = ease((tm - 170) / 110); e.sink = 300 * (1 - k); e.fireY = Math.max(0, 118 - (tm - 170) * 2.4);
    for (const h of e.hands) { h.k = 'open'; h.x = e.cx + h.s * (60 + 90 * k); h.y = e.top + 90 - 120 * ease((tm - 200) / 90); }
  }
  if (tm === 250) { e.hk = 'roar'; F.sfx('groan'); F.shake(12); }
  if (tm === 290) { e.hk = null; e.name = NAMES[1]; G.banner = { text: NAMES[1].toUpperCase(), t: 0 }; F.sfx('door'); }
  if (tm > 320) { e.ph = 2; e.st = 'cidle'; e.tm = 0; e.dur = 50; e.n = 0; e.sink = 0; for (const h of e.hands) h.st = 'home'; }
}

function colossus(e, F, tm) {
  const p = F.p, G = F.G, st = F.st(e), P3 = e.ph === 3, sp = P3 ? 1.3 : 1, go = (s) => { e.st = s; e.tm = 0; };
  e.harmless = true; e.x = e.cx; e.y = e.top;
  if (e.pend && e.st !== 'crack') { killShots(e, F); e.beam = null; e.marks.length = 0; for (const h of e.hands) h.st = 'home'; e.sinkT = 0; e.hdyT = 0; e.pend = false; go('crack'); tm = e.tm = 1; }
  e.sink += (e.sinkT - e.sink) * 0.06; e.hdy += (e.hdyT - e.hdy) * 0.08; e.hdx += (F.clamp((p.x - e.cx) * 0.04, -12, 12) - e.hdx) * 0.1;
  const waist = e.top - WAIST + e.sink, bob = Math.sin(e.t * 0.04) * 3;
  for (const h of e.hands) { h.t++;
    if (h.st === 'home') { h.k = 'open'; h.x += (e.cx + h.s * HOME - h.x) * 0.08; h.y += (waist + 30 + bob * h.s - h.y) * 0.08; }
  }
  if (P3) { meteors(e, F, st); if (e.edgeK < 1) e.edgeK += 0.02; }
  if (e.edgeK > 0) edges(e, F, st);
  switch (e.st) {
    case 'cidle':
      e.hk = null; if (tm > (e.dur || 50) / sp) { let k; if (e.n >= 3) { k = 'stoop'; e.n = 0; } else { const o = (P3 ? ['slam', 'sweep', 'beam', 'double'] : ['slam', 'sweep', 'beam']).filter((q) => q !== e.last); k = o[Math.floor(Math.random() * o.length)]; e.n++; } e.last = k; go(k); }
      break;
    case 'slam': case 'double': {
      const order = e.st === 'double' ? [p.x < e.cx ? 0 : 1, p.x < e.cx ? 1 : 0] : [p.x < e.cx ? 0 : 1], T = Math.round(46 / sp), each = T + 34;
      const i = Math.floor((tm - 1) / each), t = (tm - 1) % each + 1;
      if (i < order.length) slam(e, F, e.hands[order[i]], t, T, st, P3);
      for (const h of e.hands) if (h.st === 'rest' && ++h.rt > Math.round(80 / sp)) h.st = 'home';
      if (i >= order.length && e.hands.every((h) => h.st === 'home' || h.st === 'rest') && tm > order.length * each + Math.round(70 / sp)) { for (const h of e.hands) h.st = 'home'; go('cidle'); e.dur = 40; }
      break;
    }
    case 'sweep': sweep(e, F, tm, st, sp, go); break;
    case 'beam': gaze(e, F, tm, st, sp, P3, go, waist); break;
    case 'stoop':   // he sinks into his fire, hands spread on the floor, head low: the time to strike it
      if (tm === 1) { e.sinkT = STOOP; e.hdyT = 10; e.beam = null; e.hk = null; F.sfx('groan'); for (const h of e.hands) h.st = 'stoop'; }
      for (const h of e.hands) if (h.st === 'stoop') { const tx = e.cx + h.s * 140, g = groundAt(F, tx, e.top - 40) ?? e.base; h.k = 'flat'; h.x += (tx - h.x) * 0.1; h.y += (g - h.y) * 0.1; }
      if (tm % 6 === 0) spark(e, e.cx + e.hdx + F.rnd(-20, 20), waist - HEADY + e.hdy + 20, F.rnd(-0.5, 0.5), -1.2, 30);
      if (tm > Math.round(170 / sp)) { e.sinkT = 0; e.hdyT = 0; for (const h of e.hands) h.st = 'home'; go('cidle'); e.dur = 50; }
      break;
    case 'crack':   // a quarter left: he roars, the glass splits, fire runs along the ends of the hall
      if (tm === 1) { e.hk = 'roar'; e.blaze = 6; F.shake(10); F.sfx('door'); F.sfx('groan'); }
      if (tm === 30) { e.cracked = true; F.freeze(6); F.shake(14); F.sfx('candle'); for (let i = 0; i < 20; i++) { const a = F.rnd(-Math.PI, 0), v = F.rnd(2, 5); e.fx.push({ k: 'chip', c: i & 3, x: e.cx + F.rnd(-70, 70), y: waist - F.rnd(30, 180), vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 0.22, t: 0, life: 80, land: true }); } }
      if (tm === 40) e.edgeK = 0.02;
      if (tm > 90) { e.hk = null; e.ph = 3; go('cidle'); e.dur = 30; e.mt = 60; }
      break;
  }
  // what his blows find: a fist lying on the floor, else his head
  const rest = e.hands.find((h) => h.st === 'rest'), hx = e.cx + e.hdx, hy = waist - HEADY + e.hdy;
  e.box = rest ? [rest.x - 38, rest.y - 54, 76, 54] : [hx - 30, hy - 32, 60, 62];
}
function slam(e, F, h, t, T, st, P3) {
  const p = F.p, G = F.G;
  if (t === 1) { h.st = 'aim'; h.k = 'open'; F.sfx('rise'); h.tx = p.x; }
  if (h.st === 'aim') {
    if (t < T - 14) h.tx = F.clamp(p.x, 60, G.rw - 60);
    const g = surfAt(F, h.tx, Math.min(p.y, e.top) - 60) ?? e.base; h.gy = g;
    h.x += (h.tx - h.x) * 0.16; h.y += (g - 150 - h.y) * 0.16;
    if (t === T - 18) { h.k = 'fist'; F.sfx('tick'); e.marks.push({ k: 'rune', x: h.tx, y: g, t: 0, warn: 18 }); }
    if (t >= T) { h.st = 'drop'; F.cue('drop', .7); h.vy = 4; h.x = h.tx; }
    return;
  }
  if (h.st === 'drop') {
    h.vy += 1.3; h.y += h.vy;
    if (h.y >= h.gy) { h.y = h.gy; h.st = 'rest'; h.rt = 0; F.shake(P3 ? 12 : 10); F.freeze(3); F.sfx('thud'); zap(F, h.x - 44, h.gy - 60, 88, 60, st.atk, h.x);
      F.debris(h.x, h.gy - 4, 10, ['#06040a', '#2a1c3a', '#56406a', '#b85ad0']);
      if (F.floorAt(h.x, h.gy - 8, h.gy + 8, false) !== null) for (const dir of [-1, 1]) e.waves.push({ x: h.x + dir * 30, y: h.gy, dir, t: 0, v: P3 ? 4.2 : 3.6 }); }
  }
}
function sweep(e, F, tm, st, sp, go) {
  const p = F.p, G = F.G;
  if (tm === 1) { const dir = Math.random() < 0.5 ? 1 : -1; e.sw = { dir, x0: F.clamp(p.x - dir * 320, 60, G.rw - 60), x1: F.clamp(p.x + dir * 320, 60, G.rw - 60) }; e.sw.h = e.hands[e.sw.x0 < e.cx ? 0 : 1]; e.sw.h.st = 'sweep'; e.sw.h.k = 'flat'; F.sfx('tell'); }
  const S = e.sw, h = S.h;
  if (tm <= 30) { const g = groundAt(F, S.x0, e.top - 40) ?? e.base, k = tm / 30; h.x += (S.x0 - h.x) * k * 0.4; h.y += (g - h.y) * k * 0.4; if (tm === 30) { h.x = S.x0; h.y = g; F.sfx('thud'); F.shake(4); } return; }
  const tell = 30 + Math.round(40 / sp);
  if (tm < tell) { if (tm % 6 === 0) { F.sfx('step'); spark(e, h.x + F.rnd(-40, 40), h.y - 2, F.rnd(-1, 1), -1.5, 18); } h.k = (tm >> 2) & 1 ? 'flat' : 'open'; if (h.k === 'open') h.k = 'flat'; return; }
  if (tm === tell) F.cue('sweep');
  const nx = h.x + S.dir * 6.5 * sp, g = groundAt(F, nx, h.y - 40);
  const end = (S.dir > 0 ? nx >= S.x1 : nx <= S.x1) || g === null || Math.abs(g - h.y) > 36;
  if (!end) { h.x = nx; h.y = g; zap(F, h.x - 50, h.y - 36, 100, 36, st.atk, h.x); if (tm % 8 === 0) { F.sfx('step'); F.debris(h.x - S.dir * 30, h.y - 2, 3, ['#2a1c3a', '#b85ad0']); } }
  else { h.st = 'home'; go('cidle'); e.dur = 40; }
}
function gaze(e, F, tm, st, sp, P3, go, waist) {
  const p = F.p, G = F.G, tell = Math.round(48 / sp);
  if (tm === 1) { e.hk = 'glow'; F.sfx('rise'); const dir = Math.random() < 0.5 ? 1 : -1; e.gz = { dir, x0: F.clamp(p.x - dir * 220, 50, G.rw - 50), x1: F.clamp(p.x + dir * 260, 50, G.rw - 50), back: false };
    const y = surfAt(F, e.gz.x0, waist - HEADY + 40) ?? e.base; e.marks.push({ k: 'rune', x: e.gz.x0, y, t: 0, warn: tell }); }
  if (tm < tell) return;
  const Z = e.gz;
  if (tm === tell) { e.beam = { x: Z.x0, y: 0, t: 0 }; F.sfx('shot'); F.shake(3); }
  const b = e.beam; if (!b) return; b.t++;
  b.x += Z.dir * 3.4 * sp; b.y = surfAt(F, b.x, waist - HEADY + 40) ?? e.base;
  zap(F, b.x - 11, b.y - 32, 22, 32, st.atk, b.x); if (b.t % 3 === 0) e.burns.push({ x: b.x, y: b.y, t: 0 }); if (b.t % 6 === 0) spark(e, b.x, b.y - 4, F.rnd(-1.5, 1.5), F.rnd(-2.4, -0.6), 18);
  if (Z.dir > 0 ? b.x >= Z.x1 : b.x <= Z.x1) {
    if (P3 && !Z.back) { Z.back = true; Z.dir = -Z.dir; const x1 = Z.x0; Z.x0 = Z.x1; Z.x1 = x1; F.sfx('shot'); }
    else { e.beam = null; e.hk = null; go('cidle'); e.dur = 40; }
  }
}
// his last quarter: stones of the tower torn loose and falling burning slantwise onto runes
function meteors(e, F, st) {
  const p = F.p, G = F.G; if (e.st === 'crack' || e.st === 'stoop') return;
  if (--e.mt > 0) return; e.mt = 200 + Math.floor(Math.random() * 60);
  const dir = Math.random() < 0.5 ? 1 : -1;
  [-90, 0, 90].forEach((dx, i) => {
    const x = F.clamp(p.x + dx, 50, G.rw - 50), y = surfAt(F, x, Math.min(p.y, e.top) - 80) ?? e.base, warn = 50 + i * 10; e.marks.push({ k: 'rune', x, y, t: 0, warn });
    const ux = dir * 0.42, uy = 0.91, sp = 7, D = sp * warn, s = F.shoot(e, { x: x - ux * D, y: y - uy * D, vx: ux * sp, vy: uy * sp, r: 8, dmg: st.atk, life: 400, ghost: true, frames: ['meteor0', 'meteor1'], dur: 4, flip: dir < 0, glow: 20 });
    s.ty = y; s.think = (s) => { if (s.y >= s.ty - 6) s.dead = true; };
    s.onEnd = (s, F) => { if (s.y < s.ty - 30) return; F.shake(5); F.sfx('thud'); F.debris(s.x, s.ty - 4, 8, ['#06040a', '#2a1c3a', '#b85ad0', '#e09af0']); zap(F, s.x - 20, s.ty - 34, 40, 34, F.st(e).atk, s.x);
      for (const vx of [-2.4, 2.4]) { const q = F.shoot(e, { x: s.x, y: s.ty - 6, vx, vy: -2.6, g: 0.2, r: 4, dmg: Math.round(F.st(e).atk * 0.6), life: 60, parry: true, frames: ['gs0'], dur: 99 }); q.think = (q) => { q.frames[0] = 'gs' + dirIndex(q.vx, q.vy, 16); }; } };
  });
}
// fire along both ends of the hall's floor, from the crack to the end
function edges(e, F, st) {
  if (e.edgeK < 0.5) return; const [a, b] = layout(Math.round(F.G.rw / TT), 0).edge, x0 = a * TT, x1 = b * TT;
  zap(F, x0, e.base - 22, x1 - x0, 22, Math.round(st.atk * 0.7), x0); zap(F, F.G.rw - x1, e.base - 22, x1 - x0, 22, Math.round(st.atk * 0.7), F.G.rw - x1);
}
function drawEdges(ctx, e, cx, cy, F, t) {
  const [a, b] = layout(Math.round(F.G.rw / TT), 0).edge, x0 = a * TT, x1 = b * TT, n = Math.ceil((x1 - x0) / 32), k = e.edgeK < 0.5 ? 0 : 1;
  for (let i = 0; i < n; i++) for (const side of [0, 1]) { const x = side ? F.G.rw - x0 - 16 - i * 32 : x0 + 16 + i * 32; if (!k && (i + (t >> 3)) & 1) continue; F.drawFrame(ctx, e, 'edge' + ((t >> 2) + i + side) % 3, x - cx, e.base - cy, (i & 1) === 1, null); }
}

// ---------------------------------------------------------------- drawing the giant
function drawGiant(ctx, e, cx, cy, F, t) {
  const waist = e.top - WAIST + e.sink, hx = e.cx + e.hdx, hy = waist - HEADY + e.hdy, dying = e.st === 'dying', rising = e.st === 'trans';
  const rest = e.hands.find((h) => h.st === 'rest');
  clipTo(ctx, e.top - cy, F);
  F.drawFrame(ctx, e, dying ? 'td' : e.cracked ? 'tc' : 't' + ((t >> 4) & 1), e.cx - cx, waist - cy, false, null);
  F.drawFrame(ctx, e, 'fire' + ((t >> 2) & 3), e.cx - cx, e.top + e.fireY - cy, false, null);
  const c = e.cracked ? 'hc' : 'h', hk = dying ? 'hd' : e.hk === 'glow' ? c + 'g' : e.hk === 'roar' ? c + 'r' : c + ((t >> 4) & 1);
  F.drawFrame(ctx, e, hk, hx - cx, hy - cy, false, rest ? null : undefined);
  if (!rising) ctx.restore();
  for (const h of e.hands) {   // the arm: lumps of glass along a sagging curve from the shoulder to the wrist
    const ax = e.cx + h.s * SHX, ay = waist - SHY, wx = h.x, wy = h.y - WR[h.k], mx = (ax + wx) / 2 + h.s * 40, my = (ay + wy) / 2 + 34, L = Math.hypot(wx - ax, wy - ay), n = Math.max(5, Math.min(16, Math.round(L / 30)));
    for (let i = 1; i < n; i++) { const q = i / n, u = 1 - q, x = u * u * ax + 2 * u * q * mx + q * q * wx, y = u * u * ay + 2 * u * q * my + q * q * wy; F.drawFrame(ctx, e, 'lump' + (q < 0.3 ? 0 : q < 0.7 ? 1 : 2), x - cx, y - cy, false, null); }
    F.drawFrame(ctx, e, 'hand_' + h.k, h.x - cx, h.y - cy, h.s < 0, h === rest ? undefined : null);
  }
  if (rising) ctx.restore();
  if (e.st === 'slam' || e.st === 'double') for (const h of e.hands) if (h.st === 'aim' && h.k === 'fist' && (t & 4)) { ctx.fillStyle = VIO[4]; ctx.fillRect(Math.round(h.x - cx) - 1, Math.round(h.y - cy) + 4, 2, Math.max(0, Math.round(h.gy - h.y) - 8)); }
}
function drawBeam(ctx, e, cx, cy, F, t) {
  const b = e.beam, waist = e.top - WAIST + e.sink, hx = e.cx + e.hdx, hy = waist - HEADY + e.hdy - 6;
  for (const s of [-1, 1]) { const x0 = hx + s * 11, dx = b.x - x0, dy = b.y - 6 - hy, L = Math.hypot(dx, dy), k = b.t < 4 ? 2 : 1 + ((t >> 1) & 1);
    for (let d = 10; d < L; d += 7) F.drawFrame(ctx, e, 'bead' + (d > L - 30 ? 2 : k), x0 + (dx * d) / L - cx, hy + (dy * d) / L - cy, false, null); }
  F.drawFrame(ctx, e, 'burn' + ((t >> 2) % 3), b.x - cx, b.y - cy, false, null);
}
