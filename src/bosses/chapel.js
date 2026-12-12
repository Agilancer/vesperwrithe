// The Hollow Abbess (art: tools/art/bosses/chapel.mjs, atlas boss_chapel). The last abbess of the castle's chapel: an
// empty black habit floating a hand's breadth off the nave floor, a white wimple round a porcelain mask with its eyes
// shut, long porcelain hands, a gilt crozier with a spiked foot. She floats at prayer over the altar until the
// portcullis falls, then follows Straker up and down the tall nave.
//   sweep    she comes close, draws the crozier back high over her shoulder and holds it (the tell), then sweeps the
//            crook low along the floor or ledge he stands on: jump it
//   fan      a votive flame kindles in her raised palm (the tell), then she flings a fan of flames at him: stand in a gap
//            between them, or get above or below the fan
//   plunge   she rises into the vault over him turning the crozier spike-down, hangs there (her shadow on the floor
//            under her is the tell), and drops: be out from under her. The spike sticks in the stone a moment: punish
// At half her life the mask cracks and falls, and in the hood there is only a violet dark with a small bronze bell
// tolling in it. She is quicker, her fan is wider, the lancets shed their glass (each shard shows its shadow before it
// falls), and she has a new call:
//   toll     arms spread, the bell rings twice: two rings of violet motes swell out from her, each with a gap; find the
//            gap, or jump the low side of the ring as it passes
// Dying: the habit gives way and folds down empty on the floor; the bell drops out of it and rolls still.
// The arena: the nave, two storeys tall. Galleries climb both walls in a zigzag of ledges four rows apart, all the way
// up; the middle is left open (she floats there), with the altar on the floor, pews, candelabra, lancet windows high on
// the back wall and lamps hung from the vault where no ledge comes near them.
const T = 16, PORC = ['#6e6274', '#a89ea8', '#d8cfd0', '#fbf4ea'], HOLLOW = ['#4a1a5e', '#7a3088', '#b25ab4'], GLASS = ['#3a6ea8', '#9a2a3a', '#d8a83a', '#3a8a5a', '#e8f0f8'], BRONZE = ['#6b4421', '#b58d3e', '#dcbf6c'];
const GUARD = { pray: 1, wake: 1, crack: 1 };
const FAST = { drift: 1, sweepUp: 1, sweep: 1, fanUp: 1, fan: 1, pull: 1 };

const nm = (e, a) => (e.p2 && a !== 'toll' && a !== 'death' ? a + '2' : a);
const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
function go(e, F, state, cd) { e.state = state; F.anim(e, nm(e, state), true); e.k = 0; e.fired = 0; e.lf = -1; if (cd !== undefined) e.cd = cd; }
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const segBox = (a, b, pad) => [Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.abs(b[0] - a[0]) + pad * 2, Math.abs(b[1] - a[1]) + pad * 2];
const bounds = (F) => [5 * T, F.G.rw - 5 * T];
const HOVER = 14;   // how high her hem floats over what is under her
// the floor or ledge under x, from y down
const ground = (F, x, y) => { const f = F.floorAt(x, y, F.G.rh); return f === null ? F.G.rh - 2 * T : f; };
function shadow(ctx, x, y, hw) { ctx.fillStyle = '#0d0b18'; x = Math.round(x); y = Math.round(y); for (let j = 0; j < 3; j++) for (let i = -hw + j * 2; i < hw - j * 2; i++) if (((i + j) & 1) === 0) ctx.fillRect(x + i, y + j, 1, 1); }   // on the floor's lit top, where it shows

function body(e, F) {
  const h = pt(e, F, 'head'), w = pt(e, F, 'waist');
  if (!h || !w) { e.box = [e.x - 16, e.y - 130, 32, 130]; return; }
  const top = h[1] - 26, cx = (h[0] + w[0]) / 2;
  e.box = [cx - 17, top, 34, e.y - top];
}
// glide toward (tx, ty), at most m a tick, kept inside the nave
function glide(e, F, tx, ty, m) {
  const [lo, hi] = bounds(F), dx = tx - e.x, dy = ty - e.y, d = Math.hypot(dx, dy);
  if (d > 0.5) { const k = Math.min(1, m / d); e.x = F.clamp(e.x + dx * k, lo, hi); e.y = F.clamp(e.y + dy * k, 2 * T + 150, F.G.rh - 2 * T - HOVER); }
  return d;
}
// where she wants to float: beside him, at his height
function hoverAt(e, F, dist) { const p = F.p, side = Math.sign(e.x - p.x) || 1; return [p.x + side * dist, ground(F, p.x, p.y - 8) - HOVER]; }

// the fan of votive flames from her raised palm, aimed at him
function fan(e, F) {
  const p = F.p, h = pt(e, F, 'hand2') || [e.x + e.face * 40, e.y - 84], a0 = Math.atan2(p.y - 30 - h[1], p.x - h[0]);
  const n = e.p2 ? 7 : 5, step = e.p2 ? 0.2 : 0.24, sp = e.p2 ? 3.1 : 2.6;
  for (let i = 0; i < n; i++) {
    const a = a0 + (i - (n - 1) / 2) * step, k = ((Math.round((a * 180) / Math.PI / 22.5) % 16) + 16) % 16;
    F.shoot(e, { x: h[0], y: h[1], vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 5, life: 220, dmg: Math.round(F.st(e).atk * 0.7), parry: true,
      draw: (ctx, s, sx, sy) => F.drawFrame(ctx, e, 'flame_' + k, sx, sy, false, null) });
  }
}
// a ring of motes swelling out from the bell, with a gap in it
function ring(e, F, gapAt) {
  const h = pt(e, F, 'head') || [e.x, e.y - 110], n = 24, gap = 4;
  for (let i = 0; i < n; i++) {
    if (((i - gapAt + n) % n) < gap) continue;
    const a = (i / n) * Math.PI * 2;
    F.shoot(e, { x: h[0] + Math.cos(a) * 10, y: h[1] + Math.sin(a) * 10, vx: Math.cos(a) * 1.55, vy: Math.sin(a) * 1.55, r: 4, life: 230, ghost: true, dmg: Math.round(F.st(e).atk * 0.6),
      draw: (ctx, s, sx, sy) => F.drawFrame(ctx, e, 'mote_' + (Math.floor(s.t / 6) % 2), sx, sy, false, null) });
  }
}
// a shard of the lancets' glass over x: its shadow on the floor first, then it falls and breaks
function shard(e, F, x) {
  const top = Math.max(2 * T + 10, F.G.cam.y - 10), fy = ground(F, x, top + 20), i = F.irnd(0, 3);
  F.shoot(e, { x, y: top, vx: 0, vy: 0, g: 0, r: 7, life: 400, ghost: true, tell: 42, dmg: Math.round(F.st(e).atk * 0.6),
    think: (s) => { if (s.tell > 0) { s.tell--; s.vy = 0; s.y = top; if (!s.tell) { s.g = 0.3; F.sfx('candle'); } } else if (s.y >= fy - 6) s.dead = true; },
    onEnd: (s) => { F.debris(s.x, fy - 3, 6, GLASS); F.sfx('hit'); },
    draw: (ctx, s, sx, sy) => { const k = s.tell > 0 ? (42 - s.tell) / 42 : 1; shadow(ctx, sx, sy + (fy - s.y), Math.round(4 + k * 7)); if (s.tell <= 0) F.drawFrame(ctx, e, 'glass_' + ((i + Math.floor(s.t / 4)) % 4), sx, sy, false, null); } });
}

export default {
  area: 'chapel', id: 'chapel', name: 'The Hollow Abbess',
  hp: 240, atk: 11, def: 1, xp: 220, gold: [12, 22], w: 18, h: 130, fly: true, armour: true, touch: 0.3, weak: ['holy', 'crush'], resist: ['dark', 'thrust', 'stab'], bloodless: true,

  arena(r, A) {
    const W = A.W, F0 = A.floor;
    // the galleries: a zigzag of ledges up both walls, four rows apart, the top one well under the vault
    for (let i = 1; F0 - 4 * i >= 7; i++) { const y = F0 - 4 * i, [a, b] = i % 2 ? [5, 11] : [11, 17]; A.plat(a, b, y); A.plat(W - 1 - b, W - 1 - a, y); if (i % 3 === 0) { A.ent('candle', i % 2 ? 7 : 14, y); A.ent('candle', W - 1 - (i % 2 ? 7 : 14), y); } }
    // the nave: the altar in the middle, pews either side, candelabra, saints in niches and lancets high on the wall
    const m = Math.round(W / 2);
    A.feat('feat3', m, F0);
    for (const d of [8, 14, 20]) if (m - d > 20) { A.feat('feat1', m - d, F0); A.feat('feat1', m + d, F0); }
    A.feat('feat2', m - 5, F0); A.feat('feat2', m + 5, F0);
    for (let y = F0 - 14; y > 14; y -= 16) for (const d of [-9, 0, 9]) A.feat(d ? 'feat4' : 'feat0', m + d, y);
    if (A.H > 40) A.feat('feat5', m, 14);
    // lamps and banners from the vault, only over the open middle where no ledge puts a head near them
    for (let x = 22; x <= W - 23; x += 6) A.feat(x % 12 < 6 ? 'hang0' : 'hang1', x, 2);
    for (const x of [m - 3, m + 3]) A.ent('candle', x, F0);
  },

  init(e, F) { e.state = 'pray'; e.anim = 'pray'; e.y -= HOVER; e.face = F.p && F.p.x < e.x ? -1 : 1; e.k = 0; e.p2 = false; e.last = []; e.fall = 120; },

  think(e, F) {
    const p = F.p, atk = F.st(e).atk;
    if (e.p2 && FAST[e.state]) e.at += 0.35;
    e.k++; if (e.cd > 0) e.cd--;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    if (e.p2 && e.state !== 'crack' && --e.fall <= 0) { const n = F.irnd(2, 3); for (let i = 0; i < n; i++) shard(e, F, F.clamp(p.x + (i - (n - 1) / 2) * 56 + F.rnd(-14, 14), ...bounds(F))); e.fall = F.irnd(150, 220); }
    // the fallen mask, dropping to the floor and breaking there
    const M = e.mask; if (M) { M.vy += 0.22; M.x += M.vx; M.y += M.vy; if (M.y >= M.fy - 6) { F.debris(M.x, M.fy - 4, 8, PORC); F.sfx('hit'); e.mask = null; } }
    switch (e.state) {
      case 'pray': F.face(e); go(e, F, 'wake'); F.sfx('candle'); break;
      case 'wake': if (first && fr === 1) { F.sfx('groan'); F.shake(3); } if (fin) go(e, F, 'idle', 30); break;
      case 'idle': {
        F.face(e); const [tx, ty] = hoverAt(e, F, 120); glide(e, F, tx, ty, e.p2 ? 0.9 : 0.6);
        if (e.cd <= 0) choose(e, F);
        break;
      }
      case 'drift': {   // closing in for the sweep, or just keeping with him
        F.face(e); const [tx, ty] = hoverAt(e, F, e.near ? 66 : 120), d = glide(e, F, tx, ty, e.p2 ? 2.2 : 1.6);
        if (d < 6 || e.k > 110) { if (e.near) { e.near = 0; F.face(e); go(e, F, 'sweepUp'); } else go(e, F, 'idle', 10); }
        break;
      }
      // ---- the sweep
      case 'sweepUp': if (fin) go(e, F, 'sweepHold'); break;
      case 'sweepHold': if (e.k > (e.p2 ? 14 : 26)) { go(e, F, 'sweep'); F.sfx('swingHeavy'); } break;
      case 'sweep': {
        const h = pt(e, F, 'hand'), c = pt(e, F, 'crook');
        if (fr <= 1 && h && c) strikeW(e, F, segBox(h, c, 9), Math.round(atk * 1.1));
        if (fin) go(e, F, 'idle', e.p2 ? 20 : 34);
        break;
      }
      // ---- the fan of flames
      case 'fanUp': if (first && fr === 1) F.sfx('candle'); if (fin) go(e, F, 'fan'); break;
      case 'fan': if (fr >= 1 && !e.fired) { e.fired = 1; fan(e, F); F.sfx('cast'); } if (fin) go(e, F, 'idle', e.p2 ? 24 : 40); break;
      // ---- the plunge
      case 'rise': {
        const gy = ground(F, p.x, p.y - 8), d = glide(e, F, p.x, Math.max(2 * T + 150, gy - Math.min(130, F.G.wh * 0.4)), e.p2 ? 3.4 : 2.6);
        if (e.k % 14 === 1) F.sfx('swing');
        if (d < 4 || e.k > 70) { go(e, F, 'hang'); e.gy = ground(F, e.x, Math.max(e.y + 4, p.y - 40)); }   // his floor (she drops through any ledge over him)
        break;
      }
      case 'hang': if (e.k > (e.p2 ? 18 : 30)) { go(e, F, 'plunge'); F.sfx('swingHeavy'); e.vy = 3; } break;
      case 'plunge': {
        e.vy = Math.min(9, e.vy + 0.6); e.y += e.vy;
        F.strike(e, [-18, -60, 36, 92], Math.round(atk * 1.3));
        if (e.y >= e.gy - 2) { e.y = e.gy - 2; go(e, F, 'stuck'); F.sfx('thud'); F.sfx('door'); F.shake(7); F.spawnFx('dust', e.x, e.gy, { front: true }); F.debris(e.x, e.gy - 2, 8, ['#3a3650', '#5a5670']); }
        break;
      }
      case 'stuck': if (e.k > (e.p2 ? 24 : 42)) { go(e, F, 'pull'); F.sfx('step'); } break;
      case 'pull': if (e.k < 12) e.y -= 1.2; if (fin) go(e, F, 'idle', e.p2 ? 16 : 28); break;
      // ---- half her life: the mask cracks and falls
      case 'crack':
        if (first && fr === 0) { F.sfx('hit'); F.shake(3); }
        if (first && fr === 2) {
          const h = pt(e, F, 'head') || [e.x, e.y - 110], fy = ground(F, h[0], h[1]);
          F.sfx('gore'); F.sfx('door'); F.shake(6); F.freeze(6); F.debris(h[0] + e.face * 10, h[1] + 8, 6, PORC);
          e.mask = { x: h[0] + e.face * 12, y: h[1] + 10, vx: e.face * 0.8, vy: -1.6, fy, flip: e.face < 0 };
        }
        if (first && fr === 3) F.sfx('candle');
        if (fin) { e.wantP2 = false; go(e, F, 'toll'); e.fall = 140; }
        break;
      // ---- the toll (hollow only)
      case 'toll':
        if (first && (fr === 1 || fr === 3)) {   // the gap faces him on the first ring, and a little above or below him on the second
          const h = pt(e, F, 'head') || [e.x, e.y - 110], g = Math.atan2(F.p.y - 28 - h[1], F.p.x - h[0]), base = (g / (Math.PI * 2)) * 24, off = fr === 1 ? F.irnd(-1, 1) : (Math.random() < 0.5 ? -2 : 2);
          ring(e, F, ((Math.round(base - 1.5 + off) % 24) + 24) % 24); F.sfx('door'); F.shake(3);
        }
        if (fin) go(e, F, 'idle', 30);
        break;
    }
    body(e, F);
  },

  hit(e, dmg, a, F) {
    if (GUARD[e.state]) return false;
    if (!e.p2 && e.hp - dmg <= 0) e.hp = dmg + 1;              // the mask always falls before she does
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    F.anim(e, 'death', true); e.state = 'death'; e.harmless = true; e.lf = -1; F.sfx('groan'); F.shake(6);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    e.gy = ground(F, e.x, e.y - 4);
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    const rest = e.gy + 2 - [18, 15, 19, 30, 36][Math.min(4, fr)];   // how far each fold of the habit hangs under her (so the heap lies on the floor)
    e.y += F.clamp(rest - e.y, -2.2, 2.2);
    if (first && fr === 1) F.sfx('door');
    if (first && fr === 3) { F.sfx('thud'); F.shake(4); F.spawnFx('dust', e.x, e.y, { front: true }); F.debris(e.x + e.face * 10, e.y - 10, 5, BRONZE); F.sfx('coin'); }
    if (F.done(e)) { F.spawnFx('burst_big', e.x, e.y - 20); F.debris(e.x, e.y - 20, 12, HOLLOW); F.sfx('cast'); F.shake(6); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    // the shadow on the floor under her (the plunge's tell; a faint one otherwise)
    if (e.state === 'hang' || e.state === 'plunge') shadow(ctx, sx, sy + (e.gy - e.y), e.state === 'hang' ? 10 + Math.min(10, e.k >> 1) : 20);
    if (e.mask) F.drawFrame(ctx, e, 'mask', sx + (e.mask.x - e.x), sy + (e.mask.y - e.y), e.mask.flip, null);
    F.drawAnim(ctx, e, sx, sy);
  },
};

function choose(e, F) {
  const p = F.p, d = Math.abs(F.dx(e)), r = Math.random();
  if (e.wantP2 && !e.p2) { e.p2 = true; go(e, F, 'crack'); return; }
  let pick;
  if (d < 130) pick = r < 0.45 ? 'sweep' : r < 0.7 ? 'rise' : 'fanUp';
  else if (d < 260) pick = r < 0.45 ? 'fanUp' : r < 0.75 ? 'rise' : 'sweep';
  else pick = r < 0.5 ? 'fanUp' : 'rise';
  if (e.p2 && r > 0.7) pick = 'toll';
  const L = e.last; if (L[0] === pick && L[1] === pick) pick = pick === 'rise' ? 'fanUp' : 'rise';
  L.unshift(pick); L.length = Math.min(L.length, 2);
  if (pick === 'sweep') { e.near = 1; go(e, F, 'drift'); return; }
  go(e, F, pick);
}
