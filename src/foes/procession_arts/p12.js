// The Bellows Butcher (Black Procession 12): his moves at run time. Everything he does runs on breath. The roster gives
// him the breath drawn in that drags the room to him (inhale), the cleaver brought down from behind his head (cleave)
// and the breath let go through the bronze snout (furnace). What is his own:
//   the hide  while the pleats stand open on the forge (the breath held, the blast not yet gone) a blow goes in between
//             his ribs and bites half as deep again, and fire comes out of the cut
//   spent     the furnace leaves nothing in him: he goes down on one knee, both hands on the haft, dark, for near a
//             second. That is the time to hit
//   brand     the blade laid flat before his own snout and blown white by two strokes of the bellows (the held tell);
//             he drops under it and it comes up from the floor to over his head. It reaches up, not far: back out of
//             it, or be behind him; a jump goes straight into it
//   slab      his ward: swung at from the front, he shuts the fire in and stands the cleaver up before him like a door.
//             Blows from the front ring off it; the first knocks the blade back on him (struck), and as it settles he
//             answers with the brand; from behind he is open,
//             and the door cannot be shut again for four seconds
// What runs off the blade falls, spits on the floor and cools there; his tread shakes it. (Pure: nothing is imported;
// F is the core's helpers, X the family's.)
const LINEN = ['#33283c', '#5f4f54', '#917f6e', '#c0af8e', '#e8dcb6'], IRON = ['#171a2a', '#262c42', '#566886', '#8094b0', '#bccbdc'];
const AIR = ['#4c4f76', '#6a7095', '#b9c4d6'];
const HEAT = ['#fff3a8', '#ffc23c', '#f47a18', '#c83a0c', '#7a1608', '#3a262a'], SPARK = ['#f47a18', '#ffc23c', '#fff3a8', '#c83a0c'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const spot = (e, F, name) => { const an = F.an(e), l = an && an.cl && an.cl[name], q = l && l[Math.min(F.frame(e), l.length - 1)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : [e.x + e.face * 20, e.y - 44]; };
// the pleats are open and the fire is behind them
const open = (e, F) => { const j = F.frame(e); return e.action === 'inhale' ? j >= 3 && j <= 10 : e.action === 'furnace' ? j >= 1 && j <= 5 : e.action === 'cleave' ? j >= 3 && j <= 5 : false; };
// a drop of the blade's edge: where it was at tick t0 and how it was flung; it lies where it lands and cools
function drop(e, F, x, y, vx, vy) {
  const L = e.drops || (e.drops = []), fy = F.floorAt(x + vx * 14, y - 2, y + 130); if (fy == null) return;
  const t = (-vy + Math.sqrt(vy * vy + 0.4 * Math.max(0, fy - y))) / 0.2; L.push({ x, y, vx, vy, fy, t0: F.G.tick, land: Math.max(1, Math.round(t)), n: (F.G.tick * 7 + L.length) % 3 }); if (L.length > 14) L.shift();
}

export default {
  n: 12,
  drill: ['brand'],
  range: { brand: 78, inhale: 150 },   // (the breath draws nobody from farther off: he walks in first)
  impacts: { cleave: 7 },
  stats: { bits: ['#7f3645', '#713f39', '#f47a18', '#ffc23c'] },
  cloth: [
    // the chain that hangs from his glove (the flaying hook at its end is drawn in `over`), and the apron's ties behind
    { at: 'hook', w: [1, 1, 1, 1], seg: 2, ramp: IRON, layer: 'front', g: 0.34, drag: 0.9, hold: 26 },
    { at: 'tie', w: [3, 3, 2, 2, 2, 2], seg: 3, ramp: LINEN, fork: true, layer: 'back', g: 0.2, drag: 0.88, hold: 10, behind: -8, when: (e) => !e.dying },
  ],
  flame: { wicks: 'fl', size: 1, rate: 0.34, embers: 0.05, cap: 10 },
  init(e) { e.slabCd = 40; },
  // the brand is never chosen from afar, where he draws breath or lets it go
  pick(e, F, k, aim, adx) { return aim === 'brand' && adx >= 78 ? (adx > 140 ? 'furnace' : 'inhale') : aim; },
  hit(e, dmg, a, F) {
    if (!dmg || (a && a.quiet)) return;
    if ((e.action === 'slab' || e.action === 'struck') && !(a && a.pierce)) {
      const j = F.frame(e);
      if ((e.action === 'slab' && (j < 1 || j > 5)) || (F.p.x - e.x) * e.face <= 0) return;
      // rung off the flat of the cleaver: the first one knocks it back on him (a later one only rings, or he would never
      // get to his answer)
      if (e.action === 'slab') e.slabHit = 1; const [x, y] = spot(e, F, 'ward'); F.sfx('clang'); F.shake(3); F.spawnFx('hit_stab', x, y, { flip: e.face > 0 }); F.debris(x, y, 6, SPARK);
      return false;
    }
    if (open(e, F) && !(a && a.echo)) { e.hp -= Math.ceil(dmg * 0.5); const [x, y] = spot(e, F, 'belly'); F.debris(x, y, 7, SPARK); F.sfx('hiss'); }   // in between the ribs
  },
  tick(e, F, k, X) {
    const p = F.p, j = F.frame(e), act = e.action, fresh = e.was !== act || e.wasJ !== j; e.was = act; e.wasJ = j;
    if (e.slabCd > 0) e.slabCd--;
    // the edge drips where he stands or walks; each stroke throws some
    const [dx, dy] = spot(e, F, 'drip');
    if ((free(e) || act === 'spent') && (e.t + (e.id || 0)) % 34 === 0 && F.seen(e, 20)) drop(e, F, dx, dy, 0, 0.4);
    if (fresh) {
      if (act === 'march' && (j === 0 || j === 4)) { const [x] = spot(e, F, j ? 'foot2' : 'foot'); F.spawnFx('dust', x, e.y - 1); if (Math.abs(p.x - e.x) < 190 && F.seen(e)) { F.shake(1); F.sfx('step'); } }
      else if (act === 'inhale') { if (j === 2) F.sfx('creak'); if (j === 5) F.sfx('hiss'); }
      else if (act === 'furnace') { if (j === 1) F.sfx('creak'); if (j === 6) { F.sfx('swingHeavy'); F.shake(3); } }
      else if (act === 'brand') { if (j === 2 || j === 4) { F.sfx('hiss'); const [x, y] = spot(e, F, 'ward'); F.debris(x, y, 3, SPARK); } if (j === 6) { F.sfx('swingHeavy'); for (let i = 0; i < 3; i++) drop(e, F, dx, dy, e.face * (0.5 + i * 0.7), -2.2 - i * 0.5); } }
      else if (act === 'cleave') { if (j === 2) F.sfx('creak'); if (j === 7) { F.sfx('slam'); F.debris(dx, e.y - 3, 9, [...SPARK, '#4c4f76']); for (let i = 0; i < 6; i++) drop(e, F, dx, e.y - 6, (i - 2.5) * 0.75, -2.4 - (i % 3) * 0.5); } }
      else if (act === 'spent' && j === 1) { F.sfx('groan'); F.sfx('step'); F.shake(2); const [x] = spot(e, F, 'foot'); F.spawnFx('dust', x, e.y - 1); }   // his knee comes down
    }
    // emptied: he hangs there until a coal takes again
    if (act === 'furnace' && F.done(e)) { F.releaseToken(e); X.act(e, F, 'spent'); return true; }
    if (act === 'spent' && F.done(e)) { e.action = 'idle'; X.play(e, F, 'idle'); e.cd = 14; return true; }
    if (act === 'slab' && e.slabHit) { e.slabHit = 0; X.act(e, F, 'struck'); return true; }
    if (act === 'struck' && F.done(e)) { F.claimToken(e, 1, 125, 'melee'); e.action = 'brand'; e.turn++; X.play(e, F, 'brand'); return true; }
    if (free(e) && !e.slabCd && p.atk && !p.dead && Math.abs(p.x - e.x) < 82 && Math.abs(p.y - e.y) < 44 && (p.x - e.x) * e.face > 0) {
      e.slabCd = 240; e.slabHit = 0; e.evade = Math.max(e.evade || 0, 70); X.act(e, F, 'slab'); F.sfx('clank'); return true;
    }
    return false;
  },
  landed(e, F) { if (e.action === 'cleave') { F.p.vy = -2.4; F.p.onGround = false; } },
  // the drops: falling, spitting where they land, cooling from white to a dead scale
  under(ctx, e, x, y, F) {
    const L = e.drops; if (!L) return; const now = F.G.tick;
    for (let i = L.length - 1; i >= 0; i--) {
      const d = L[i], t = now - d.t0, a = t - d.land; if (a > 170) { L.splice(i, 1); continue; }
      const q = Math.min(t, d.land), sx = Math.round(x + d.x + d.vx * q - e.x);
      if (a < 0) { const sy = Math.round(y + d.y + d.vy * t + 0.1 * t * t - e.y); ctx.fillStyle = HEAT[1]; ctx.fillRect(sx, sy, 2, 3); ctx.fillStyle = HEAT[2]; ctx.fillRect(sx, sy + 2, 2, 1); continue; }
      const sy = Math.round(y + d.fy - e.y), h = a < 8 ? 0 : a < 24 ? 1 : a < 50 ? 2 : a < 84 ? 3 : a < 124 ? 4 : 5, w = 3 + d.n;
      ctx.fillStyle = HEAT[Math.min(5, h + 1)]; ctx.fillRect(sx - (w >> 1), sy - 1, w + 1, 1); ctx.fillStyle = HEAT[h]; ctx.fillRect(sx - (w >> 1) + 1, sy - (a < 50 ? 2 : 1), Math.max(1, w - 2), a < 50 ? 2 : 1);
      if (a < 7) { ctx.fillStyle = HEAT[2]; ctx.fillRect(sx - 3 - (a >> 1), sy - 3 - (a >> 1), 1, 2); ctx.fillRect(sx + 4 + (a >> 1), sy - 3 - (a >> 1), 1, 2); }
    }
  },
  over(ctx, e, x, y, F) {
    // the hook at the end of its chain, tilted as the last links hang
    const c = e.cloth && e.cloth[0], n = c && c.n;
    if (n) {
      const a = n[n.length - 2], b = n[n.length - 1], t = Math.atan2((b.x - a.x) * e.face, Math.max(0.2, b.y - a.y)) * 57.3, low = b.y > e.y - 14;   // too near the floor to hang: it lies along it
      F.drawFrame(ctx, e, 'hook' + (low ? 5 : Math.max(0, Math.min(4, Math.round(t / 20) + 2))), Math.round(x + b.x - e.x), Math.round(low ? y - 3 : y + b.y - e.y), e.face < 0);
    }
    // the room drawn in: air in long strokes that bend to the snout from as far as it pulls, ash and sparks off the floor with it
    if (e.action !== 'inhale' || e.dying) return; const j = F.frame(e); if (j < 3 || j > 9) return;
    const [mx, my] = spot(e, F, 'bore'), ox = x + mx - e.x, oy = y + my - e.y, now = F.G.tick;
    for (let i = 0; i < 11; i++) {
      const u = ((now * 0.03 + i * 0.381) % 1), r = 150 * (1 - u) ** 1.5 + 6, g = i % 4 === 3, lane = [-0.34, 0.1, 0.42, 0.62, -0.12, 0.3, 0.52, 0.66, -0.24, 0.2, 0.46][i], hgt = (q) => lane * Math.min(1, q / 90) * 88 * (lane > 0 ? 1 : 0.7);
      if (g) { ctx.fillStyle = SPARK[(i + (now >> 2)) & 1]; ctx.fillRect(Math.round(ox + e.face * r), Math.round(oy + hgt(r)), 2, 1); ctx.fillRect(Math.round(ox + e.face * r), Math.round(oy + hgt(r)) - 1, 1, 1); continue; }
      // a stroke of air: a pale head, a long thin tail that bends with its lane
      const len = 7 + r * 0.16; for (let s = 0; s < len; s++) { const q = r + s; ctx.fillStyle = s < 3 ? AIR[2] : s < len * 0.5 ? AIR[1] : AIR[0]; ctx.fillRect(Math.round(ox + e.face * q), Math.round(oy + hgt(q)), 1, 1); }
    }
  },
  die(e, F) { const [x, y] = spot(e, F, 'belly'); F.debris(x, y, 14, SPARK); F.sfx('squeal'); F.shake(3); },
};
