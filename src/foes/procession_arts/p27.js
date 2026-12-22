// The Escape Artist (Black Procession 27, the oubliettes): what he does beside the roster's butt, shackle and scramble.
//   slip    his guard, against a blow that finds him standing or walking. Bound, he takes a bow so deep that it goes
//           over him; freed, he hauls the cage door shut and it rings on the bars. Either way he is wide open after
//           (wait it out and strike him as he comes up). A piercing blow is not fooled.
//   escape  what turns the bound man into the free one (at three fifths of his life): a shoulder goes, the sleeves
//           tear, the door bangs open. Nothing touches him until he has finished showing off.
//   snare   (freed only) one finger picks you out, and the great lock comes along the floor on its chain, its shackle
//           sprung (jump it, or stand inside it). If it catches, the clip `haul` follows: the lock is shut on his ankle,
//           he cannot break his flinch, and he is brought in hand over hand to 40 px
// He is a glimmer in a dark room (the light about his cage, and one on the lock while it swings), and what he tore off
// him lies where it fell for as long as he does.
// The great lock and its chain are a rope of links worked here (hung from his ankle while he is bound, from his fist
// when he is not); in a swing the painter draws them, and the rope takes them up again from where the swing leaves them.
// Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const RAG = ['#5a5262', '#8e8692', '#c6a483', '#eed8aa', '#fff7d2'], TIP = ['#323a54', '#525e7c', '#7e8ca8', '#b4c2d4', '#eaf2fa'];
const BITS = ['#eed8aa', '#c6a483', '#7e8ca8', '#c18b4a'], SPARKS = ['#eaf2fa', '#ffe49a', '#b4c2d4', '#fff7d2'];
const INK = '#140d1f', IRON = ['#0e0f1c', '#323a54', '#525e7c', '#7e8ca8', '#b4c2d4'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const loose = (e, F) => e.changed && !(e.action === 'escape' && F.frame(e) < 11);
const spot = (e, F, at) => { const an = F.an(e), p = an && an.cl && an.cl[at] && an.cl[at][F.frame(e)]; return p ? [e.x + e.face * p[0], e.y + p[1]] : null; };

const toKey = (e, F, j) => { const d = F.an(e).dur; e.at = 0; for (let i = 0; i < j; i++) e.at += d[i]; };
const HOME = 40;                                                                   // px: how near he is brought
const ankle = (e, F) => [F.p.x + Math.sign(e.x - F.p.x) * 11, F.p.y - 11];          // the lock at his ankle, on the side he is pulled

// ---- the chain
const GAP = 3.7;
const line = (a, b, n) => Array.from({ length: n }, (_, i) => { const t = i / (n - 1), x = a[0] + (b[0] - a[0]) * t, y = a[1] + (b[1] - a[1]) * t; return { x, y, px: x, py: y }; });
function rope(e, F) {
  const H = spot(e, F, 'an'), K = spot(e, F, 'lk'), n = loose(e, F) ? 18 : 13; if (!H) return;
  let r = e.rope;
  if (!r || r.n.length !== n) { const q = r && r.n[r.n.length - 1]; r = e.rope = { n: line(H, q ? [q.x, q.y] : [H[0] - e.face * 23, e.y - 12], n), shown: true }; }
  if (K) { r.n = line(H, K, n); r.shown = false; return; }
  if (e.drag > 0) { r.n = line(H, ankle(e, F), n); r.shown = r.hook = true; return; }   // he has a man on the end of it
  r.shown = true; r.hook = false;
  const N = r.n, end = N[n - 1], fl = (x) => { const y = F.floorAt(x, e.y - 6, e.y + 60); return y == null ? e.y + 60 : y; }, endFloor = fl(end.x) - 11;
  for (let i = 1; i < n; i++) {
    const q = N[i], last = i === n - 1; let vx = q.x - q.px, vy = q.y - q.py; const s = Math.hypot(vx, vy); if (s > 7) { vx *= 7 / s; vy *= 7 / s; }
    const down = q.y >= (last ? endFloor : e.y - 2) - 0.5; q.px = q.x; q.py = q.y;
    q.x += vx * (down ? 0.45 : 0.985); q.y += vy * 0.985 + (last ? 0.34 : 0.26);
  }
  for (let it = 0; it < 12; it++) {
    N[0].x = H[0]; N[0].y = H[1];
    for (let i = 1; i < n; i++) {
      const a = N[i - 1], b = N[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001; if (d <= GAP) continue;
      const wa = i === 1 ? 0 : 1, wb = i === n - 1 ? 0.35 : 1, f = (d - GAP) / d / (wa + wb); a.x += dx * f * wa; a.y += dy * f * wa; b.x -= dx * f * wb; b.y -= dy * f * wb;
    }
    for (let i = 1; i < n; i++) { const q = N[i], m = i === n - 1 ? endFloor : e.y - 2; if (q.y > m) q.y = m; }
  }
  if (F.solid(end.x, end.y + 5) && !F.solid(end.px, end.py + 5)) end.x = end.px;   // it does not go through a wall
}
function drawRope(ctx, e, x, y, F) {
  const r = e.rope; if (!r || !r.shown) return; const N = r.n, X = (q) => Math.round(x + q.x - e.x), Y = (q) => Math.round(y + q.y - e.y);
  const box = (i) => { const q = N[i], a = N[Math.max(0, i - 1)], b = N[i + 1] || q, flat = Math.abs(b.x - a.x) > Math.abs(b.y - a.y); return i & 1 ? (flat ? [X(q) - 1, Y(q), 3, 1, flat] : [X(q), Y(q) - 1, 1, 3, flat]) : [X(q) - 1, Y(q) - 1, 3, 3, flat]; };
  ctx.fillStyle = INK; for (let i = 0; i < N.length - 1; i++) { const b = box(i); ctx.fillRect(b[0] - 1, b[1], b[2] + 2, b[3]); ctx.fillRect(b[0], b[1] - 1, b[2], b[3] + 2); }
  for (let i = 0; i < N.length - 1; i++) {
    const [u, v, w, h, flat] = box(i); ctx.fillStyle = IRON[2]; ctx.fillRect(u, v, w, h);
    if (i & 1) { ctx.fillStyle = IRON[4]; ctx.fillRect(u, v, 1, 1); ctx.fillStyle = IRON[1]; ctx.fillRect(flat ? u + 1 : u, flat ? v : v + 1, 1, 1); }
    else { ctx.fillStyle = IRON[3]; ctx.fillRect(u, v, 2, 1); ctx.fillRect(u, v + 1, 1, 1); ctx.fillStyle = IRON[4]; ctx.fillRect(u, v, 1, 1); ctx.fillStyle = IRON[0]; ctx.fillRect(u + 1, v + 1, 1, 1); ctx.fillStyle = IRON[1]; ctx.fillRect(u + 2, v + 2, 1, 1); }
  }
  const q = N[N.length - 1]; F.drawFrame(ctx, e, r.hook ? 'ghook' : 'glock', X(q), Y(q), false, null);
}

// the man on the hook: held in his flinch, on his feet, till the chain is in (or it is fast against something)
function reel(e, F) {
  const p = F.p, d = e.x - p.x; if (!(e.drag > 0)) return;
  e.drag--; e.fast = e.wasX != null && Math.abs(p.x - e.wasX) < 0.5 ? e.fast + 1 : 0; e.wasX = p.x;
  if (p.dead || Math.abs(d) <= HOME || e.fast > 6 || !e.drag) {
    e.drag = 0; if (!p.dead) { p.vx = 0; p.hurtT = Math.min(p.hurtT, 9); } toKey(e, F, 6); F.sfx('creak'); return;
  }
  if (p.state !== 'flinch') { p.state = 'flinch'; p.anim = 'flinch'; p.at = 0; if (p.vy < 0) p.vy = 0; const f = F.floorAt(p.x, p.y - 4, p.y + 8); if (f != null) { p.y = f; p.vy = 0; p.onGround = true; } }
  p.hurtT = 4; p.vx = Math.sign(d) * 4.2;
  if (F.frame(e) > 5) toKey(e, F, 2);
  if (e.drag % 12 === 0) F.sfx('chainrun'); if (e.drag % 6 === 0 && p.onGround) F.spawnFx('dust', p.x, p.y - 1);
}
// his light: about the cage, wider while he is at something; and one on the lock while it is in the air or on its way
function glow(e, F) {
  const T = free(e) ? 42 : 58, h = spot(e, F, 'eye') || [e.x, e.y - 40], j = F.frame(e), q = e.drag > 0 ? ankle(e, F) : spot(e, F, 'lk'); e.gleam = (e.gleam ?? T) + (T - (e.gleam ?? T)) * 0.16;
  e.glows = [[h[0], h[1] + 6, e.gleam]];
  if (e.changed && !q) { const f = spot(e, F, 'an'); if (f) e.glows.push([f[0], f[1] + 4, 30]); if (e.rope) { const l = e.rope.n[e.rope.n.length - 1]; e.glows.push([(f ? (f[0] + l.x) / 2 : l.x), (f ? (f[1] + l.y) / 2 : l.y), 24], [l.x, l.y + 4, 22]); } }   // freed: his raised fist too, and the chain down to its lock
  if (q) e.glows.push([q[0], q[1] + 6, e.action === 'shackle' || e.action === 'snare' ? 28 : 22]); else if (e.rope && e.rope.shown && !free(e)) { const l = e.rope.n[e.rope.n.length - 1]; e.glows.push([l.x, l.y + 6, 18]); }
}

// what is heard and felt on a key (once, as it comes)
function beat(e, F, j) {
  const a = e.action, dust = (dx) => F.spawnFx('dust', e.x + e.face * dx, e.y - 1), lk = () => spot(e, F, 'lk');
  if (a === 'shackle' && e.changed) { if (j === 3) F.sfx('chainrun'); if (j === 7) { const q = lk(); F.shake(5); F.sfx('slam'); if (q) { F.spawnFx('dust', q[0], e.y - 1); F.debris(q[0], e.y - 4, 5, SPARKS); } } }
  else if (a === 'shackle') { if (j === 2) F.sfx('chainrun'); if (j === 7) F.sfx('clank'); }
  else if (a === 'butt') { if (j === 3) F.sfx('creak'); if (j === 7) { F.sfx('thud'); F.shake(3); dust(12); } }
  else if (a === 'scramble') { if (j === 5) dust(-14); if (j === 8) { F.sfx('thud'); F.shake(2); dust(e.changed ? 30 : 16); } }
  else if (a === 'snare') { if (j === 3) F.sfx('glint'); if (j === 6) { F.sfx('chainrun'); dust(20); } if (j === 9) F.sfx('clank'); }
  else if (a === 'slip') { if (j === 1) F.sfx(e.changed ? 'clank' : 'creak'); if (j === 6 && e.changed) { F.sfx('clang'); } }
  else if (a === 'escape') {
    if (j === 2 || j === 3) F.sfx('creak');
    if (j === 4 || j === 5) { F.sfx('swingHeavy'); F.debris(e.x + e.face * (j === 4 ? -12 : 14), e.y - 40, 7, BITS); F.shake(j === 4 ? 4 : 3); }
    if (j === 7) { F.sfx('clang'); F.shake(3); }
    if (j === 8) F.sfx('groan'); if (j === 11) { F.sfx('chainrun'); dust(24); }
  }
}

export default {
  n: 27,
  drill: ['snare'],
  ranged: ['snare'],
  range: { snare: 112 },
  stats: { bits: BITS },
  // bound: the long ends of the sleeves, buckled behind him. Freed: what is left of each sleeve, at the elbow
  cloth: [
    { at: 'slA', when: (e) => !e.changed, w: [4, 5, 5, 4, 4, 4, 3], seg: 3, ramp: RAG, alt: TIP, hem: 2, g: 0.24, behind: -5 },
    { at: 'slB', when: (e) => !e.changed, w: [4, 4, 4, 4, 3], seg: 3, ramp: RAG, alt: TIP, hem: 2, g: 0.2, behind: -4 },
    { at: 'rgN', when: (e) => !!e.changed, w: [4, 4, 4, 3, 2], seg: 3, ramp: RAG, layer: 'front', g: 0.2, fork: true },
    { at: 'rgF', when: (e) => !!e.changed, w: [3, 3, 2, 2], seg: 3, ramp: RAG, layer: 'back', g: 0.2 },
  ],
  init(e) { e.slipAt = 0; e.drag = 0; e.shed = null; e.gleam = 24; e.rope = null; e.beatAt = ''; },
  die(e) { e.drag = 0; if (e.changed) e.rope = null; },   // (the painter has the chain now: it takes him)
  pick(e, F, k, aim, adx) {
    if (!e.changed) return aim === 'snare' ? 'shackle' : aim === 'butt' && adx > 60 ? 'scramble' : aim;   // his hands are tied
    if (aim === 'scramble' && adx < 40) aim = 'butt';                        // no room to spring
    if (aim === 'snare' && adx < 58) aim = 'shackle';                       // too near to throw it along the floor
    if (aim === 'shackle' && adx < 46) aim = 'butt';                         // and inside the swing of it
    return aim === 'butt' && adx > 64 ? 'snare' : aim;
  },
  hit(e, dmg, a, F, X) {
    const j = F.frame(e), sharp = a && (a.pierce || a.quiet || a.echo);
    if (e.action === 'escape' && j < 10) return false;
    if (e.action === 'slip' && j < 6 && !sharp) {
      if (e.changed) { const [x, y] = spot(e, F, 'eye') || [e.x, e.y - 34]; F.sfx('clang'); F.shake(2); F.spawnFx('hit_stab', x + e.face * 9, y, { flip: e.face > 0 }); F.debris(x + e.face * 9, y, 5, SPARKS); }
      return false;
    }
    if (dmg > 0 && dmg < e.hp && free(e) && !sharp && e.t >= e.slipAt) {
      e.slipAt = e.t + 420; X.act(e, F, e.changed ? 'slip2' : 'slip'); e.action = 'slip';
      if (e.changed) { F.sfx('clang'); F.debris(e.x + e.face * 20, e.y - 34, 5, SPARKS); }
      return false;
    }
  },
  landed(e, F, k, X) {
if (e.action === 'snare' && !F.p.dead) { X.act(e, F, 'haul'); e.drag = 60; e.fast = 0; e.wasX = null; rope(e, F); glow(e, F); F.sfx('clank'); F.shake(2); }   // it has him: `haul`
    if (e.action === 'shackle' && !e.changed) F.p.vx = e.face * 3.4;
  },
  tick(e, F, k, X) {
    const j = F.frame(e), key = e.anim + j;
    if (key !== e.beatAt) { e.beatAt = key; beat(e, F, j); }
    // the sleeves go on the fourth key: from there he is the other man
    if (e.action === 'escape' && j >= 4 && !e.changed) X.change(e, F, true);
    if (e.action === 'haul') reel(e, F); else e.drag = 0;
    rope(e, F);
    glow(e, F);
    if (e.action === 'escape' && j >= 8 && !e.shed)   // (under the painted ones from the moment they are down, so that nothing changes when the clip ends)
      e.shed = [['flapA', -37], ['skirt', 1], ['flapB', 37]].map(([n, x]) => [n, e.x + e.face * x, e.face < 0]);
    if (!e.changed && e.action !== 'escape' && e.hp / e.hpMax <= 0.6 && (free(e) || F.done(e))) { e.slipAt = e.t + 200; X.act(e, F, 'escape'); return true; }
    // on top of him he has no swing: he springs back for the chain
    const adx = Math.abs(F.dx(e));
    if (e.changed && free(e) && adx < 26 && !(e.evade > 0) && !F.p.dead && X.canMove(e, F, -34 * e.face)) { F.face(e); e.evade = 110; e.turn = 3; X.act(e, F, 'dodge2'); e.action = 'dodge'; return true; }
    if (e.changed && free(e) && e.cd > 20) e.cd = 20;   // out of his bonds he does not wait
  },
  under(ctx, e, x, y, F) {
    for (const [n, u, flip] of e.shed || []) F.drawFrame(ctx, e, n, Math.round(x + u - e.x), Math.round(y) - 1, flip, null);
    if (!e.rope && !e.dying) rope(e, F); if (!(e.drag > 0)) drawRope(ctx, e, x, y, F);
    const q = e.action === 'snare' && !e.dying && spot(e, F, 'lk'); if (q) F.drawFrame(ctx, e, 'ghook', Math.round(x + q[0] - e.x), Math.round(y + q[1] - e.y), false, null);   // (behind the painted one: ready for the tick it catches)
  },
  over(ctx, e, x, y, F) { if (e.drag > 0 && !e.dying) drawRope(ctx, e, x, y, F); },   // (over the hands that haul it, and the leg it holds)
};
