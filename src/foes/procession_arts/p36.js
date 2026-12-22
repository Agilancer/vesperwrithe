// The Starved Astronomer (Black Procession 36, the Frozen Observatory): what he does with the roster's lunar, stars and
// gravity, and the two things that are his own. A pure module: nothing is imported; every hook is handed F and X.
//   lunar     (the roster's) the beak to the zenith; the moon in the glass is flung down at him: jump it, or parry it
//   stars     (the roster's) five shaken off the chart; they lean after him, but not far: run under them
//   gravity   (the roster's) he bends double round his lit belly and a well opens where he stood: it draws, and it
//             lifts whoever is off the ground. Walk out of it along the floor
//   beak      his attack: he crouches with the neck folded back and the draws run in, then the whole neck and every draw
//             go out at the floor before him. Step in under the neck, or back; the beak is stuck in the stone a while
//   elsewhere his defence: struck at close by, he has seen it through the lens. He comes apart into the stars he is made
//             of and is put together on the other side of him (a ring on the floor says where), and there he reels: the
//             thing to do is turn and strike as he steps out
const GOWN = ['#2e142c', '#471b34', '#65263c', '#893a40', '#aa5a4a'], GLOW = ['#2c3a8a', '#4c7ad0', '#94c4f4', '#e8f8ff'];
const WELL = ['well0', 'well1', 'well2', 'well3'], MOON = ['moon0', 'moon1', 'moon2', 'moon3'], STAR = ['star0', 'star1', 'star2', 'star1'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const R0 = 64;   // how far the well reaches, and how long it stays: the roster's own numbers

// the chart in his fist: a stiff sheet of vellum on a rod, a pendulum with a foot that lags. It is left behind by the
// hand, thrown on when the hand stops (never far across his front), floats up behind him when he bends round his light, and
// folds down flat where there is no height for it to hang. The pictures are painted (sheet_<angle>_<foot>); here is only which one, and where
function sheet(ctx, e, x, y, F) {
  const an = F.an(e), L = an && an.cl && an.cl.chart, c = L && L[Math.min(F.frame(e), L.length - 1)];
  if (!c || e.anim === 'stars' || e.thin) { e.sheet = null; return; }
  const wx = e.x + e.face * c[0], t = F.G.tick, s = e.sheet || (e.sheet = { x: wx, t, a: -8 * e.face, w: 0, b: -8 * e.face });
  const n = Math.min(8, Math.max(0, t - s.t)), deep = (d) => 27 * Math.cos((d * Math.PI) / 180) + 10 * Math.sin((d * Math.PI) / 180);   // how far below the fist it reaches at an angle
  let least = 0; while (least < 80 && deep(least) > -c[1]) least += 5;
  const lift = e.action === 'gravity' && F.frame(e) >= 2 && F.frame(e) <= 5 ? -72 * e.face : 0, v = n ? Math.max(-6, Math.min(6, (wx - s.x) / n)) : 0;
  for (let i = 0; i < n; i++) { s.w = (s.w + (lift - s.a) * 0.05 - v * 1.5 + Math.sin((t + i) * 0.06) * 0.08) * 0.87; s.a += s.w; const g = s.a * e.face; if (g > 14 || g < -80) { s.a = (g > 14 ? 14 : -80) * e.face; s.w *= -0.3; } s.b += (s.a - s.b) * 0.2; }
  s.x = wx; s.t = t; if (Math.abs(s.a) < least) { s.a = -least * e.face; s.w *= 0.5; }
  const q = (d, k, m) => Math.max(-m, Math.min(m, Math.round(d / k))); let i = q(s.a * e.face, 15, 6); while (i > -6 && deep(Math.abs(i) * 15) > -c[1] && Math.abs(i) * 15 < least) i--;
  F.drawFrame(ctx, e, 'sheet_' + (i + 6) + '_' + (q((s.b - s.a) * e.face, 14, 1) + 1), x + e.face * c[0], y + Math.min(c[1], -Math.ceil(deep(Math.abs(i) * 15))), e.face < 0);
}

export default {
  n: 36,
  drill: ['beak'],
  impacts: { beak: 6 },
  stats: { bits: ['#8a7a74', '#dcd0ae', '#d0a038', '#94c4f4'] },
  cloth: [
    { at: 'ragA', w: [6, 6, 4, 2], seg: 3, ramp: GOWN, g: 0.2, behind: -4, when: (e) => !(e.action === 'elsewhere' && e.thin) },
    { at: 'ragB', w: [6, 6, 5, 3], seg: 2, ramp: GOWN, g: 0.2, behind: -2, fork: true, when: (e) => !(e.action === 'elsewhere' && e.thin) },
    { at: 'ragC', w: [5, 5, 3, 2], seg: 3, ramp: GOWN, g: 0.2, behind: 0, when: (e) => !(e.action === 'elsewhere' && e.thin) },
  ],
  init(e) { e.seeAt = e.t + 70; },
  die(e) { e.well = null; },
  pick(e, F, k, aim, adx) {
    if (aim === 'beak' && adx > 104) return e.turn & 1 ? 'lunar' : 'stars';   // out of the neck's reach
    if (aim === 'gravity' && (e.well || adx > 190)) return 'stars';
    if ((aim === 'lunar' || aim === 'stars') && adx < 84 && adx > 46 && !e.evade && e.t > (e.stabAt || 0)) return 'beak';
    return aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'lunar') { const [vx, vy] = F.leadAim(x, y, 4.2, 0.2, 28); F.sfx('shot'); F.shake(2); X.shoot(e, F, x, y, vx, vy, { frames: MOON, dur: 4, glow: 30 }); return true; }
    if (aim === 'stars') {
      const [vx, vy] = F.leadAim(x, y, 2.75, 0.2, 28); F.sfx('glint');
      for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.24, c = Math.cos(a), s = Math.sin(a); X.shoot(e, F, x - e.face * (i & 1) * 5, y + (i - 2) * 3, vx * c - vy * s, vx * s + vy * c, { frames: STAR, dur: 3, home: 0.028 }); }
      return true;
    }
    if (aim === 'gravity') { e.well = { x: (e.marks || [F.p.x])[0], y: e.y, age: 0 }; F.sfx('rise'); F.shake(3); return true; }
    if (aim === 'beak') { e.stabAt = e.t + 200; F.sfx('knock'); F.debris(e.x + e.face * 88, e.y - 4, 5, ['#7375aa', '#999cc6', '#94c4f4']); return true; }
    return false;
  },
  hit(e, dmg, a, F) { if (e.action === 'elsewhere' && F.frame(e) <= 5) return false; },   // there is nobody there to strike
  landed(e, F) { if (e.action === 'beak') { F.p.vx = e.face * 3; } },
  tick(e, F, k, X) {
    const p = F.p, w = e.well;
    // the well: it draws along the floor, and lifts what is off it
    if (w) { if (++w.age > 96) e.well = null; else if (!p.dead && Math.abs(w.x - p.x) <= R0 && Math.abs(p.y - w.y) <= 79) { p.vx += Math.sign(w.x - p.x) * 0.24; if (!p.onGround) p.vy = Math.max(-7, p.vy - 0.28); } }
    // bent double round it, everything loose on him rises toward the light in his belly
    if (e.action === 'gravity' && e.cloth && F.frame(e) >= 2 && F.frame(e) <= 6) for (const c of e.cloth) if (c.n) for (let i = 1; i < c.n.length; i++) c.n[i].py += 0.34;
    if (e.action === 'elsewhere') {
      const j = F.frame(e); e.thin = j >= 1 && j <= 5;
      if (j >= 4 && e.over != null) { const to = e.over; e.over = null; F.afterimage(e); if (X.canMove(e, F, to - e.x)) e.x = to; F.face(e); F.sfx('glint'); }
      return;
    }
    e.thin = false;
    if (!free(e) || p.dead || e.t < (e.seeAt || 0) || !p.atk || Math.abs(F.dx(e)) > 78 || Math.abs(F.dy(e)) > 50 || !F.seen(e)) return;
    // he strikes: which side of him is there room on? past him first, then farther back
    const s = Math.sign(p.x - e.x) || e.face, to = [p.x + s * 62, p.x + s * 46, e.x - s * 74, e.x - s * 50].map(Math.round).find((x) => X.canMove(e, F, x - e.x));
    if (to == null) return;
    F.face(e); X.act(e, F, 'elsewhere'); e.over = to; e.seeAt = e.t + 300; e.evade = Math.max(e.evade || 0, 90); F.sfx('tell'); F.rune(to, e.y, 24, { w: 24 });
    return true;
  },
  // the well, behind everybody: what is loose about it streams in, the dark moon hangs over the middle
  under(ctx, e, x, y, F) {
    const w = e.well; if (!w) return;
    const u = Math.round(x + w.x - e.x), v = Math.round(y + w.y - e.y), a = w.age, grow = Math.min(1, a / 10) * Math.min(1, (97 - a) / 12), r = Math.round(R0 * grow);
    for (let i = -r; i <= r; i += 4) { ctx.fillStyle = Math.abs(i) > r - 9 ? GLOW[2] : GLOW[1]; ctx.fillRect(u + i + (i < 0 ? 1 : -1) * ((a >> 1) & 3), v - 1, 2, 1); }
    for (const s of [-1, 1]) { ctx.fillStyle = GLOW[3]; ctx.fillRect(u + s * r - 1, v - 6, 2, 5); ctx.fillStyle = GLOW[1]; ctx.fillRect(u + s * r - 1, v - 10, 2, 4); }
    for (let i = 0; i < 12; i++) {   // motes: from the rim, along the floor, up into it
      const t = ((a + i * 11) % 36) / 36, s = i & 1 ? 1 : -1, px = u + Math.round(s * r * (1 - t) * (0.55 + (i % 5) * 0.11)), py = v - 3 - Math.round(t * t * 74 + (i % 4) * 5 * (1 - t));
      ctx.fillStyle = GLOW[t > 0.6 ? 3 : 2]; ctx.fillRect(px, py, t > 0.6 ? 2 : 3, 2);
    }
    if (grow > 0.4) F.drawFrame(ctx, e, WELL[(a >> 2) & 3], u, v - 84, false, null);
  },
  // the chart in his fist, and what gathers to him while he casts: to the glass (lunar), to his belly (gravity)
  over(ctx, e, x, y, F) {
    sheet(ctx, e, x, y, F);
    const g = e.action === 'gravity', j = F.frame(e); if (!(g || e.action === 'lunar') || j < 2 || j > 4) return;
    const an = F.an(e), q = an && an.cl && (g ? an.cl.orb : an.cl.lens), c = q && q[j]; if (!c) return;
    const cx = Math.round(x + e.face * c[0]), cy = Math.round(y + c[1]);
    for (let i = 0; i < 9; i++) { const t = ((e.at + i * 7) % 20) / 20, b = i * 2.4 + 0.4, d = (1 - t) * (g ? 40 : 30) + 9; ctx.fillStyle = GLOW[t > 0.5 ? 3 : 2]; ctx.fillRect(cx + Math.round(Math.cos(b) * d), cy + Math.round(Math.sin(b) * d * (g ? 0.8 : 1)), t > 0.5 ? 2 : 3, t > 0.5 ? 2 : 1); }
  },
};
