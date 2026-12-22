// The Horticulturist (Black Procession 14, the Conservatory): what he does beside the roster's shear, seed and uproot.
//   uproot  (repainted) the shears torn up out of the floor send a hand of roots under it to where the hero stood: the
//           earth runs along to the rune, and the hand comes up, opens and shuts (step off the rune)
//   briar   he rears with the boot flung up and stamps: a hedge of thorned cane comes up along the floor before him, one
//           loop after another (jump it as it comes, or be close in, where the boot is all there is)
//   hedge   (his guard) struck at while he stands or crawls, he shuts the trellis round himself, thorns out: blows are
//           turned, and one struck from close in pricks the hand that struck it. Wait for it to open: he is dazed then
//           and every blow bites deeper. Fire, or a thrust that pierces, goes through it.
//   turn    get behind him and the rose looks round first; he follows it a moment later: that moment is yours.
// Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const GREEN = ['#132020', '#1d3426', '#2b4c2c', '#456632', '#6e843a'], RED = ['#480a1c', '#76122a', '#a41f30', '#cc3c3c', '#ec7058'];
const free = (e) => e.action === 'idle' || e.action === 'march';

// petals: shaped clusters of three to five pixels, each a function of when it fell (nothing to step, nothing to keep)
const PETALS = [[[0, 0, 3, 1], [1, 1, 2, 1]], [[0, 0, 2, 1], [0, 1, 3, 1]], [[0, 0, 1, 2], [1, 1, 1, 2]], [[0, 0, 3, 1]]];
function shed(e, F, n, fly = 0) {
  const an = F.an(e), l = an && an.cl && an.cl.rose, at = l && l[Math.min(F.frame(e), l.length - 1)]; if (!at) return;
  const P = e.petals || (e.petals = []); if (P.length > 9) P.splice(0, P.length - 9);
  for (let i = 0; i < n; i++) P.push({ x: e.x + e.face * at[0] + (i - (n - 1) / 2) * 6, y: e.y + at[1] + 5 + (i % 2) * 3, t: F.G.tick + i * 3, vx: fly * e.face * (0.5 + i * 0.25), ph: i * 2.1 + e.t * 0.3, floor: e.y - 1, k: i % 3 });
}
// a loop of the hedge at b: up, stands, withers
function briar(e, F, b, X) {
  F.spawnFx('dust', b.x, b.y - 1); if (!b.i || b.i === 3) F.sfx('rise');
  X.shoot(e, F, b.x, b.y - 14, 0, 0, { r: 9, life: 46, ghost: true, parry: false, pierce: true,
    think(s) { if (e.dead) { s.dead = true; return; } if (s.t < 3 || s.t > 32) s.stuck = 3; else s.stuck = 0; },
    draw(ctx, s, x, y, F2) { const t = s.t; F2.drawFrame(ctx, e, 'cane' + (t < 3 ? 0 : t < 7 ? 1 : t > 38 ? 4 : t > 32 ? 1 : 2 + ((t >> 3) & 1)), x, y + 14, !!(b.i & 1), null); } });
}
// the hand of roots at (x, y): it breaks the floor, opens, shuts on what is there, and goes under
function claw(e, F, x, y, X) {
  F.spawnFx('dust', x, y - 1); F.sfx('thud'); F.shake(3); F.debris(x, y - 6, 6, ['#44291f', '#84603a', '#c6b896']);
  X.shoot(e, F, x, y - 18, 0, 0, { r: 12, life: 38, ghost: true, parry: false, pierce: true,
    think(s) { if (e.dead) { s.dead = true; return; } if (s.t < 3 || s.t > 25) s.stuck = 3; else s.stuck = 0; },
    draw(ctx, s, x2, y2, F2) { const t = s.t; F2.drawFrame(ctx, e, 'claw' + (t < 3 ? 0 : t < 10 ? 1 : t < 16 ? 2 : t < 29 ? 3 : 4), x2, y2 + 18, false, null); } });
}

export default {
  n: 14,
  drill: ['briar'],
  ranged: ['briar'],
  range: { briar: 168, uproot: 190, seed: 214 },
  impacts: { briar: 6 },
  stats: { bits: ['#44291f', '#c6b896', '#a41f30', '#456632'] },
  cloth: [
    { at: 'tendA', w: [2, 2, 2, 2, 2, 1, 1], seg: 3, ramp: GREEN, g: 0.19, hold: 46, bob: { r: 2, ramp: RED } },
    { at: 'tendB', w: [2, 2, 2, 1, 1], seg: 3, ramp: GREEN, g: 0.17, hold: 46 },
    // the two cut ends of the twine he is tied with, a hand apart down his back, a flat tone each
    { at: 'twine', w: [1, 1, 1, 1], seg: 3, ramp: ['#b38f5f', '#b38f5f', '#b38f5f', '#b38f5f', '#b38f5f'], g: 0.3, drag: 0.8, hold: 40, layer: 'front' },
    { at: 'twine2', w: [1, 1, 1, 1, 1], seg: 3, ramp: ['#8b644d', '#8b644d', '#8b644d', '#8b644d', '#8b644d'], g: 0.3, drag: 0.8, hold: 40, layer: 'front' },
  ],
  init(e) { e.briarAt = 0; e.hedgeAt = 0; e.petals = []; },
  die(e, F) { e.loops = null; e.claw = null; shed(e, F, 4, -0.6); },
  pick(e, F, k, aim, adx) {
    if (aim !== 'shear' && adx < 46) aim = 'shear';                                        // too close for the rose: the shears
    if (aim === 'shear' && adx > 104) aim = e.turn & 1 ? 'uproot' : 'briar';
    if (aim === 'briar' && (e.t < e.briarAt || e.loops)) aim = 'uproot';
    return aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'seed') { shed(e, F, 3, 1); F.sfx('shot'); return false; }                 // (the four hips are the roster's own)
    if (aim === 'uproot') {
      const m = e.marks && e.marks[0]; if (m === undefined) return true;
      const fy = F.floorAt(m, e.y - 24, e.y + 24);
      e.claw = fy == null ? null : { x: m, y: fy, from: e.x + e.face * 34, t0: e.t, at: e.t + 37 }; F.sfx('grind'); F.shake(3); F.spawnFx('dust', e.x + e.face * 33, e.y - 1);
      return true;
    }
    if (aim === 'briar') { if (e.loops) { e.loops.go = true; e.briarAt = e.t + 300; } return true; }
    return false;
  },
  hit(e, dmg, a, F, X) {
    if (e.action !== 'hedge') { if (dmg > 0 && e.t > (e.shedAt || 0)) { e.shedAt = e.t + 20; shed(e, F, 2, -0.7); } return; }
    const j = F.frame(e);
    if (j > 7) { if (dmg > 0) e.hp -= Math.ceil(dmg * 0.4); return; }                      // thrown open: every blow bites deeper
    if (!dmg || !a || a.pierce) return;
    if (a.el === 'fire') { const d = F.an(e).dur; let t = 0; for (let i = 0; i < 8; i++) t += d[i]; e.at = t; shed(e, F, 4, -0.5); return; }   // it burns: he throws it open
    F.sfx('creak'); shed(e, F, 1, -0.5);
    if (!a.quiet && !a.echo && !a.thrown && Math.abs(F.dx(e)) < 46 && F.p.onGround !== undefined) { F.p.vx = Math.sign(F.dx(e) || 1) * 2.6; if (!e.pricked) { e.pricked = 1; F.hurt(Math.max(1, Math.round(k14(F, e) * 0.35)), e.x); } }
    return false;
  },
  tick(e, F, k, X) {
    const p = F.p, dx = F.dx(e), adx = Math.abs(dx), done = !free(e) && F.done(e);
    if (F.G.tick % 173 === (e.home | 0) % 173 && free(e)) shed(e, F, 1);
    // the hand of roots on its way under the floor
    const c = e.claw;
    if (c) { if (e.t < c.at) { if ((e.t - c.t0) % 5 === 2) { const u = Math.min(1, (e.t - c.t0) / 32); F.spawnFx('dust', c.from + (c.x - c.from) * u, c.y - 1); } } else { e.claw = null; claw(e, F, c.x, c.y, X); } }
    // the hedge along the floor: its runes while he holds the boot up, its loops from the stamp on
    if (e.action === 'briar' && F.frame(e) === 3 && !e.loops) {
      const d = F.an(e).dur, lead = d[3] + d[4] + d[5]; e.loops = { list: [], go: false };
      for (let i = 0; i < 6; i++) { const x = Math.round(e.x + e.face * (46 + i * 22)), y = F.floorAt(x, e.y - 14, e.y + 14); if (y == null || F.solid(x, y - 10)) break; F.rune(x, y, lead + i * 5, { w: 18 }); e.loops.list.push({ x, y, i, at: e.t + lead + i * 5 }); }
    }
    if (e.loops) { for (const b of e.loops.list) if (!b.done && e.loops.go && e.t >= b.at) { b.done = true; briar(e, F, b, X); } if (!e.loops.list.some((b) => !b.done) || (e.action !== 'briar' && !e.loops.go)) e.loops = null; }
    // the rose looks round, and he after it
    if (e.action === 'turn') {
      if (!e.turned && F.frame(e) >= 3) { e.turned = true; e.face = -e.face; }
      if (F.done(e)) { e.action = 'idle'; X.play(e, F, 'idle'); e.cd = e.cdWas; return true; }
      return false;
    }
    if ((free(e) || done) && !p.dead && adx > 8 && Math.abs(F.dy(e)) < 110 && F.seen(e, 25) && Math.sign(dx) !== e.face) { e.cdWas = free(e) ? Math.max(8, e.cd) : 22; e.turned = false; X.act(e, F, 'turn'); return true; }
    // he shuts the trellis when he is struck at
    if (free(e) && p.atk && !p.dead && adx < 74 && Math.abs(F.dy(e)) < 60 && e.t >= e.hedgeAt) { e.hedgeAt = e.t + 400; e.evade = 60; e.pricked = 0; F.sfx('creak'); X.act(e, F, 'hedge'); return true; }
    return false;
  },
  over(ctx, e, x, y, F) {
    const P = e.petals; if (!P || !P.length) return; const now = F.G.tick;
    for (const q of P) {
      const t = now - q.t; if (t < 0 || t > 190) continue;
      const fall = Math.min(1, t / 26), air = q.y + 0.42 * t < q.floor, tt = air ? t : (q.floor - q.y) / 0.42, X0 = Math.round(x - e.x + q.x + q.vx * Math.min(tt, 34) + Math.sin(tt * 0.075 + q.ph) * 6 * fall), Y0 = Math.round(y - e.y + (air ? q.y + 0.42 * t : q.floor - 1));
      const shape = PETALS[air ? ((t >> 4) + q.k) % 3 : 3];
      if (!air && t > 150 && t & 4) continue;
      shape.forEach(([a, b, w, h], i) => { ctx.fillStyle = i ? '#a41f30' : air ? '#cc3c3c' : '#76122a'; ctx.fillRect(X0 + a, Y0 + b, w, h); });
    }
  },
};
const k14 = (F, e) => F.st(e).atk;
