// The Stormcaller (the Coven), remade from scratch: painted by tools/art/foes/redo/casters/stormcaller.mjs. He keeps
// what he was: the hardest-hitting of the Coven, who holds his distance and calls one bolt down where he stands (its
// mark sparks there first), then three that walk the floor after him a step at a time. He adds:
//   stake   every third spell: a copper stake off his belt, held up behind him, and thrown to stick in the floor past
//           him; a sightline runs from the rod to it, and then the lightning leaps between them. Do not stand between
//           the rod and the stake: go under the line's far end, over it, or behind him
//   ground  as he is struck at from the front he drives the rod into the floor: while the ring crawls there, blows
//           from the front go to ground through the striker (he is shocked, the blow is lost). From behind he is
//           open, and when the ring is out he is slow to cast
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
import { begin, playing, open as spent, pays } from '../_beats.js';
const GREY = ['#222446', '#383c66', '#58608c', '#8890b4', '#c2cada'], HAIR = ['#383c66', '#58608c', '#8890b4', '#c2cada', '#c2cada'];
const SPARKS = ['#3e2c96', '#7c80ea', '#c0daff', '#ffffff'];
const names = (s, n) => Array.from({ length: n }, (_, i) => `rd_stormcaller_s_${s}_${i}`), MARK = names('mark', 3), BOLT = names('bolt', 3), STAKE = names('stake', 2), ARC = names('arc', 2);
const DONE = [['spent', 'idle', 58]];   // three spells said: it must get its breath, and that is the time to be at it
const FREE = { idle: 1, walk: 1, back: 1 };
function go(e, F, state) { e.state = state; F.anim(e, state, !FREE[state]); e.fi = -1; }
function rest(e, F, cd) { F.releaseToken(e); if (e.state !== 'idle') go(e, F, 'idle'); if (cd !== undefined) e.cd = cd; }
const muzzle = (e, F, i) => { const an = F.an(e), q = (an && an.pt && an.pt[i]) || [22, -60]; return [e.x + e.face * q[0], e.y + q[1]]; };
const drawHold = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.frames[Math.min(s.frames.length - 1, Math.floor(s.t / s.dur))], sx, sy, false, null);
// the mark sparks where he stood, and the bolt comes down on it
function markRun(s, F) { if (s.t === 6) F.rune(s.x, s.y, 28, { w: 12 }); if (s.t === 34) { F.shoot(s.from, { x: s.x, y: s.y, r: -999, ghost: true, frames: BOLT, dur: 4, draw: drawHold, life: 12, dmg: s.dmg, think: boltRun }); F.sfx('shot'); F.shake(3); s.dead = true; } }
function boltRun(s, F) { if (!s.hd && !F.p.dead && Math.abs(F.p.x - s.x) < 10 && F.p.y > s.y - 150 && F.p.y <= s.y + 4) { F.hurt(s.dmg, s.x); s.hd = true; } }
function callAt(e, F, x, y, k) { const f = F.floorAt(x, y - 30, y + 160); if (f === null || F.wallAt(x, f, 4, 20)) return null; F.sfx('tick'); return F.shoot(e, { x, y: f, r: -999, ghost: true, frames: MARK, dur: 4, life: 40, dmg: Math.round(F.st(e).atk * k), think: markRun }); }
// the stake: thrown in an arc, it sticks where it comes down, and a sightline runs to it from the rod
function stakeRun(s, F) {
  if (s.stuck) return; const f = s.vy > 0 ? F.floorAt(s.x, s.y - 8, s.y + 6) : null;
  if (f !== null) { s.y = f; s.vx = s.vy = 0; s.g = 0; s.stuck = true; const e = s.from, m = muzzle(e, F, 9); F.rune(m[0], m[1], 22, { to: [s.x, s.y - 8] }); F.sfx('knock'); F.debris(s.x, s.y - 4, 3, SPARKS); }
}
const drawStake = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, STAKE[s.stuck ? 1 : 0], sx, sy, s.vx < 0, null);
// the arc: one bolt drawn from the rod to the stake, kinked afresh every third tick
function kinks(len, ux, uy) { const n = Math.max(3, Math.ceil(len / 13)), P = [[0, 0]]; for (let i = 1; i <= n; i++) { const o = i === n ? 0 : (i & 1 ? 1 : -1) * (3 + Math.random() * 6); P.push([(ux * len * i) / n - uy * o, (uy * len * i) / n + ux * o]); } return P; }
function drawArc(ctx, s, sx, sy) { const P = s.pts; for (const [w, c] of [[4, '#7c80ea'], [2, '#ffffff']]) { ctx.fillStyle = c; for (let i = 0; i + 1 < P.length; i++) { const a = P[i], b = P[i + 1], n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]))); for (let k = 0; k <= n; k++) ctx.fillRect(Math.round(sx + a[0] + ((b[0] - a[0]) * k) / n) - (w >> 1), Math.round(sy + a[1] + ((b[1] - a[1]) * k) / n) - (w >> 1), w, w); } } }
export default {
  kind: 'stormcaller',
  stats: { bits: ['#181f4a', '#58608c', '#c27a47', '#c0daff'] },
  cloth: [
    // the feather cloak's two tails and two locks of his hair: the static lifts them
    { at: 'cloakF', w: [5, 5, 4, 4, 3], seg: 3, ramp: GREY.map((c, i) => GREY[Math.max(0, i - 1)]), layer: 'back', g: 0.2, lift: 0.1, drag: 0.87, behind: -3, hold: 14 },
    { at: 'cloakN', w: [6, 6, 5, 5, 4, 3], seg: 3, ramp: GREY, fringe: 3, layer: 'back', g: 0.2, lift: 0.12, drag: 0.87, behind: -5, hold: 14 },
    { at: 'hairA', w: [2, 2, 2, 1], seg: 3, ramp: HAIR, layer: 'back', g: 0.1, lift: 0.19, drag: 0.86, behind: 0, hold: 14 },
    { at: 'hairB', w: [2, 2, 2, 2, 1], seg: 3, ramp: HAIR, layer: 'back', g: 0.1, lift: 0.16, drag: 0.86, behind: -1, hold: 14 },
  ],
  init(e, F) { F.anim(e, 'idle'); e.state = 'idle'; e.cd = Math.round(F.irnd(24, 96) * 0.75); e.turn = 0; e.pz = 0; e.kb = 0; e.gCd = 0; e.q = []; e.fi = -1; },
  think(e, F) {
    if (playing(e, F)) { if (e.cd > 0) e.cd--; return; } if (e.state === 'idle' && e.anim !== 'idle') { F.anim(e, 'idle'); e.fi = -1; }
    const an = F.an(e); if (!an) return; const p = F.p, G = F.G, i = F.frame(e), key = i !== e.fi, s = e.state; e.fi = i;
    if (e.kb) { F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.gCd > 0) e.gCd--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    for (let k = e.q.length - 1; k >= 0; k--) if (--e.q[k][0] <= 0) { const fn = e.q[k][1]; e.q.splice(k, 1); fn(); }   // the bolts still to come
    if (FREE[s]) {
      if (p.dead || !F.aware(e)) { rest(e, F); return; }
      const adx = Math.abs(F.dx(e)), dy = F.dy(e);
      if (!e.gCd && p.atk && adx < 84 && Math.abs(dy) < 50 && (p.x - e.x) * e.face > 0) { F.releaseToken(e); go(e, F, 'ground'); e.gCd = 330; return; }   // his blade is coming: the ring
      if (adx > 230) { F.face(e); if (s !== 'walk') go(e, F, 'walk'); if (!F.walk(e, 0.7)) rest(e, F); return; }
      if (adx < 64 && e.cd > 16) { F.face(e); if (s !== 'back') go(e, F, 'back'); if (F.step(e, -e.face * 0.7)) rest(e, F); return; }
      if (s !== 'idle') go(e, F, 'idle'); F.face(e);
      if (e.cd > 0 || dy < -160 || dy > 60) return;
      if (G.tick - (G.covenAt ?? -999) < 22 && G.covenBy !== e) { e.cd = F.irnd(8, 16); return; }
      const stake = e.turn % 3 === 2 && Math.abs(dy) < 30 && adx > 70 && adx < 200;
      if (stake ? F.claimToken(e, 1, 170, 'ranged') : F.engage(e, 'cast')) { go(e, F, stake ? 'stake' : 'cast'); e.turn++; G.covenAt = G.tick; G.covenBy = e; e.cd = Math.round(F.irnd(80, 120) * 0.75); }
      else if (e.cd <= 0) e.cd = F.irnd(12, 24);
    } else if (s === 'cast') {
      if (i < 5) F.face(e);
      if (key && i === 3) F.telegraph(e, 'glint', 16, { hold: false });
      if (key && i === 6) {
        if ((e.pat = (e.pat || 0) ^ 1)) callAt(e, F, p.x, p.y, 1.2);
        else { const sg = p.x < e.x ? -1 : 1; let x = p.x - sg * 40; const y = p.y; for (let n = 0; n < 3; n++) e.q.push([1 + n * 13, () => { if (n) x += F.clamp(F.p.x - x, -40, 40); callAt(e, F, x, y, 1); }]); }
      }
      if (F.done(e)) rest(e, F);
    } else if (s === 'stake') {
      if (i < 5) F.face(e);
      if (key && i === 3) F.telegraph(e, 'heavy', 18, { hold: false });
      if (key && i === 6) { const [x, y] = muzzle(e, F, 6), tx = p.x + e.face * 36, T = 16; e.st = F.shoot(e, { x, y, vx: F.clamp((tx - x) / T, -9, 9), vy: -2.4, g: 0.3, r: -999, ghost: true, life: 110, draw: drawStake, think: stakeRun }); F.sfx('swing'); }
      if (key && i === 9) {
        const st = e.st; e.st = null;
        if (st && st.stuck && !st.dead) {
          const [x, y] = muzzle(e, F, 9), bx = st.x, by = st.y - 8, dx = bx - x, dy2 = by - y, len = Math.hypot(dx, dy2) || 1, u = F.clamp(((p.x - x) * dx + (p.y - 26 - y) * dy2) / (len * len), 0, 1);
          if (!p.dead && Math.hypot(p.x - (x + dx * u), p.y - 26 - (y + dy2 * u)) < 15) F.hurt(F.st(e).atk, e.x);
          F.shoot(e, { x, y, r: -999, ghost: true, life: 10, dmg: 0, pts: kinks(len, dx / len, dy2 / len), think(h) { if (h.t % 3 === 0) h.pts = kinks(len, dx / len, dy2 / len); }, draw: drawArc }); F.sfx('shot'); F.shake(3); F.debris(bx, by, 6, SPARKS); st.dead = true;
        }
      }
      if (F.done(e)) { rest(e, F); begin(e, F, DONE); }
    } else if (s === 'ground') {
      if (key && i === 1) { F.sfx('knock'); F.shake(1); F.spawnFx('dust', e.x + e.face * 16, e.y); }
      if (key && i === 2) F.sfx('tell'); if (key && i === 7) F.sfx('hiss');
      if (F.done(e)) rest(e, F, Math.max(e.cd, 36));
    } else if (F.done(e)) rest(e, F, Math.max(e.cd, 14));   // struck
  },
  hit(e, dmg, a, F) {
    const p = F.p; pays(e, F, dmg, a); if (spent(e)) return true;
    if (e.state === 'ground' && !(a && (a.quiet || a.pierce))) {
      const fr = F.frame(e);
      if (fr >= 2 && fr <= 6 && (p.x - e.x) * e.face > 0) { F.sfx('shot'); F.debris(e.x + e.face * 16, e.y - 30, 6, SPARKS); if (Math.abs(p.x - e.x) < 90) F.hurt(Math.max(1, Math.round(F.st(e).atk * 0.5)), e.x); return false; }   // to ground, through him
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !FREE[e.state] && e.state !== 'hurt', open = e.state === 'ground';
    if (open || (a && a.cls === 'heavy') || e.pz >= e.hpMax * 0.2 * (busy ? 2 : 1)) { e.pz = 0; F.releaseToken(e); e.tg = null; go(e, F, 'hurt'); e.kb = Math.sign(e.x - p.x || 1) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.box = null; e.q = []; if (e.st) e.st.dead = true; F.anim(e, 'death', true); e.vx = 0; return true; },
  dieThink(e, F) {
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) { F.drawAnim(ctx, e, sx, sy); },
};
