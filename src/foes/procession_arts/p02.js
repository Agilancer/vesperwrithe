// The Skinwalker (Black Procession 2, the Gallowswood): what it does beside the roster's maul, pelt and bound.
//   howl    its head thrown back to the moon: three skins of its old kills bite up out of the earth under him, one
//           after another, each where he stands when its turn comes (a rune on the ground first: step off it)
//   flay    a rope of its own sinew cracked down the ground at him; it hooks him and drags him in (jump it, or be
//           inside its reach)
//   slough  (its guard) struck while it stands or walks in the pelt, the blow takes the pelt and not it: the skin is
//           left on the ground, wakes, crawls at him and then home; it is put on again (the clip `don`). Out of the
//           pelt it is quicker, and every blow bites deeper. A blow lands on it as ever while it is striking.
// The pelt it throws flies by itself and comes back (struck out of the air it falls, lies, and crawls home).
// Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const FUR = ['#222346', '#35345a', '#4e4a6e', '#786279', '#9a898f'];    // the pelt's hanging pieces: under, shade, body, crest, glint
const TIP = ['#4e4a6e', '#786279', '#9a898f', '#c5b6a7', '#cae0e5'];    // the silver of the tail's end
const RAW = ['#4e1e2e', '#8a2a36', '#cc8c7a', '#ecbca0', '#f0dfbc'];    // strips of its own skin: raw under, pale outside
const free = (e) => e.action === 'idle' || e.action === 'march';
// what hangs from it goes with its form: the strips of the other form are let go (src/foecloth.js hangs them again
// when their form's clips come back)
function dress(e, S) { const C = e.cloth; if (C && S) for (let i = 0; i < S.length; i++) if ((S[i].form === 2) !== !!e.changed) { C[i].n = null; C[i].last = null; } }

// the pelt in the air: out, a turn at him, and home to the hand
function fling(e, F, x, y, d, X) {
  X.shoot(e, F, x, y, d * 3.2, 0, { r: 8, frames: ['pelt0', 'pelt1', 'pelt2', 'pelt3'], dur: 4, life: 140, ghost: true,
    think(s) {
      if (e.dead || e.dying) { s.dead = s.lost = true; return; }
      if (s.t === 21) { const [vx, vy] = F.leadAim(s.x, s.y, 3.7, 0.25, 24); s.vx = vx; s.vy = vy; }
      if (s.t > 51) { const dx = e.x - s.x, dy = e.y - 46 - s.y, l = Math.hypot(dx, dy) || 1; s.vx = (dx * 4.4) / l; s.vy = (dy * 4.4) / l; if (l < 9) s.dead = s.home = true; }
      s.flip = s.vx < 0;
    },
    onEnd(s) {
      if (s.lost || e.dead || e.dying) return;
      if (s.home || s.t > 135) { e.peltIn = e.t + 2; return; }
      // struck out of the air: it falls where it was hit, lies stunned, and crawls home
      const fy = F.floorAt(s.x, s.y - 8, s.y + 120);
      if (fy == null) { e.peltIn = e.t + 40; return; }
      F.debris(s.x, s.y, 6, ['#35345a', '#786279', '#c5b6a7']); e.husk = { x: s.x, y: fy, wake: e.t + 46, face: s.vx < 0 ? -1 : 1, hunt: false };
    } });
}
// the skin on the ground: at him along the floor (if it hunts), then home; it cannot be struck, only jumped
function crawl(e, F, h, X) {
  const d = Math.sign((h.hunt ? F.p.x : e.x) - h.x) || 1, T = h.hunt ? 78 : 0;
  X.shoot(e, F, h.x, h.y - 5, d * 2.6, 0, { r: 6, frames: ['husk1', 'husk2', 'husk3', 'husk4'], dur: 4, life: 300, ghost: true, parry: false,
    think(s) {
      if (e.dead || e.dying) { s.dead = s.lost = true; return; }
      const fy = F.floorAt(s.x + s.vx * 3, s.y - 12, s.y + 26), wall = F.solid(s.x + Math.sign(s.vx) * 9, s.y - 3);
      if ((fy == null || wall) && s.t < T) s.t = T;                    // the floor ends, or a wall: it turns for home
      if (s.t >= T) { const dx = e.x - s.x; s.vx = (Math.sign(dx) || 1) * 3.1; if (Math.abs(dx) < 11 || s.t > T + 150) s.dead = true; }
      const f2 = F.floorAt(s.x + s.vx, s.y - 12, s.y + 26); if (f2 != null) s.y = f2 - 5;
      s.vy = 0; s.flip = s.vx < 0;
    },
    onEnd(s) { e.husk = null; if (!s.lost && !e.dead && !e.dying) e.peltIn = e.t + 2; } });
}
// one of the skins the howl wakes: jaws up out of the ground at (x, y), and under again
function bite(e, F, b, X) {
  F.spawnFx('dust', b.x, b.y - 1); F.sfx('rise');
  X.shoot(e, F, b.x, b.y - 4, 0, 0, { r: 9, life: 25, ghost: true, parry: false, pierce: true,   // (it bites once: he is not hurt twice in so short a time)
    think(s) { s.vx = s.vy = 0; s.y = b.y - [5, 10, 15, 17, 17, 14, 9][Math.min(6, s.t >> 2)]; },
    draw(ctx, s, x, y, F2) { F2.drawFrame(ctx, e, 'bite' + (s.t < 4 ? 0 : s.t < 9 ? 1 : s.t < 18 ? 2 : 3), x, y + (b.y - s.y), b.x > F2.p.x, null); } });
}

export default {
  n: 2,
  drill: ['howl', 'flay'],
  ranged: ['howl'],
  range: { howl: 196 },
  impacts: { flay: 7, bound: 8 },
  stats: { bits: ['#4e1e2e', '#c05a5a', '#f0dfbc', '#786279'] },
  // in the pelt (form 1): its tail, a hind leg and the two forepaws knotted at the throat. Out of it (form 2): torn
  // strips of its own skin, at the nape, the elbow and the small of the back
  cloth: [
    { at: 'tail', form: 1, w: [5, 6, 6, 6, 5, 4, 3, 2], seg: 3, ramp: FUR, alt: TIP, hem: 6, g: 0.2, behind: -5 },
    { at: 'hind', form: 1, w: [3, 3, 2, 2, 3], seg: 3, ramp: FUR, g: 0.2, behind: -2, bob: { r: 2, ramp: FUR } },
    { at: 'pawA', form: 1, w: [2, 2, 2, 3], seg: 3, ramp: FUR, layer: 'front', bob: { r: 2, ramp: FUR } },
    { at: 'pawB', form: 1, w: [2, 2, 3], seg: 3, ramp: FUR, layer: 'front' },
    { at: 'sinA', form: 2, w: [3, 3, 2, 2, 2, 1], seg: 3, ramp: RAW, g: 0.13, fork: true },
    { at: 'sinB', form: 2, w: [2, 2, 2, 2, 1], seg: 3, ramp: RAW, g: 0.13, layer: 'front' },
    { at: 'sinC', form: 2, w: [3, 3, 3, 2, 2, 2, 1], seg: 3, ramp: RAW, g: 0.15, behind: -5, fork: true },
  ],
  init(e) { e.slipAt = e.t + 90; },
  die(e) { e.husk = null; e.marks2 = null; },
  pick(e, F, k, aim, adx) {
    if (aim === 'howl' && (adx < 50 || e.marks2 || e.t < (e.howlAt || 0))) aim = adx < 50 ? 'maul' : 'flay';
    if (aim === 'maul' && adx > 92) aim = e.turn & 1 ? 'flay' : 'bound';   // too far to claw: the rope, or the leap
    if (aim === 'flay' && adx < 30) aim = 'maul';
    if (aim === 'bound' && adx < 36) aim = 'maul';
    return aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    const p = F.p;
    if (aim === 'pelt') { X.change(e, F, true); dress(e, k.cloth); e.returnAt = e.t + 420; e.peltIn = 0; fling(e, F, x, y, Math.sign(p.x - e.x) || e.face, X); return true; }
    if (aim === 'slough') {
      X.change(e, F, true); dress(e, k.cloth); e.returnAt = e.t + 420; e.peltIn = 0;
      const fy = F.floorAt(x, e.y - 20, e.y + 20);
      e.husk = { x, y: fy == null ? e.y : fy, wake: e.t + 34, face: e.face, hunt: true }; F.spawnFx('dust', x, e.y - 1);
      return true;
    }
    if (aim === 'howl') { e.marks2 = { n: 3, at: e.t, list: [] }; e.howlAt = e.t + 420; F.sfx('groan'); F.shake(2); return true; }
    return false;
  },
  hit(e, dmg, a, F, X) {
    if (e.action === 'slough' && F.frame(e) < 6) return false;                   // it is already out from under the blow
    if (!dmg || !a || a.quiet || a.echo) return;
    if (e.changed) { e.hp -= Math.ceil(dmg * 0.25); return; }                    // skinless: every blow bites deeper
    if (free(e) && !a.pierce && e.t >= (e.slipAt || 0) && !e.returnAt) { e.slipAt = e.t + 540; X.act(e, F, 'slough'); return false; }   // the blow takes the pelt
  },
  landed(e, F) { if (e.action === 'flay') { F.p.vx = -e.face * 3.6; e.pinned = 10; } },   // hooked: it drags him in
  tick(e, F, k, X) {
    dress(e, k.cloth);
    // the skin on the ground wakes
    const h = e.husk;
    if (h && !h.out && e.t >= h.wake) { h.out = true; crawl(e, F, h, X); }
    // the howl's three: a rune where he stands, and the jaws thirty ticks after
    const m = e.marks2;
    if (m) {
      if (m.n > 0 && e.t >= m.at) {
        const p = F.p, x = Math.round(p.x + F.clamp((p.vx || 0) * 12, -34, 34)), fy = F.floorAt(x, p.y - 24, p.y + 40);
        m.n--; m.at = e.t + 24;
        if (fy != null && Math.abs(fy - e.y) < 96) { F.rune(x, fy, 30, { w: 22 }); m.list.push({ x, y: fy, at: e.t + 30 }); }
      }
      for (const b of m.list) if (!b.done && e.t >= b.at) { b.done = true; bite(e, F, b, X); }
      if (!m.n && m.list.every((b) => b.done)) e.marks2 = null;
    }
    // the pelt is home: it puts it on
    if (e.changed && e.peltIn && e.t >= e.peltIn && (free(e) || F.done(e))) { e.peltIn = 0; e.returnAt = 0; e.husk = null; X.change(e, F, false); dress(e, k.cloth); X.act(e, F, 'don'); return true; }
    if (e.changed && free(e) && e.cd > 15) e.cd = 15;   // out of the pelt it does not wait
  },
  // the empty skin where it fell, until it wakes (its eye lights first)
  under(ctx, e, x, y, F) {
    const h = e.husk; if (!h || h.out) return;
    F.drawFrame(ctx, e, h.wake - e.t < 12 ? 'husk1' : 'husk0', x + h.x - e.x, y + h.y - 5 - e.y, h.face < 0, null);
  },
  // the howl in the air: rings of cold breath going up from its mouth
  over(ctx, e, x, y, F) {
    if (e.action !== 'howl') return; const an = F.an(e), j = F.frame(e), m = an && an.cl && an.cl.maw && an.cl.maw[j]; if (!m || j < 5 || j > 10) return;
    let t0 = 0; for (let i = 0; i < 5; i++) t0 += an.dur[i]; const el = e.at - t0, ox = Math.round(x + e.face * m[0]), oy = Math.round(y + m[1]);
    for (let n = 0; n < 3; n++) {
      const r = (el - n * 8) * 1.5; if (r < 4 || r > 44) continue; ctx.fillStyle = r < 20 ? '#cae0e5' : r < 32 ? '#98a9c2' : '#6675a2';
      for (let a = -1.9; a <= -0.75; a += 0.23) { const px = ox + Math.round(Math.cos(a) * r) * e.face, py = oy + Math.round(Math.sin(a) * r); if (Math.abs(Math.cos(a)) > 0.7) ctx.fillRect(px, py - 1, 1, 3); else ctx.fillRect(px - 1, py, 3, 1); }
    }
  },
};
