// The Powder Penitent (Black Procession 23, the Barracks): what it does beside the roster's cannon, grape and recoil.
//   powder  the keg swung round before him and upended: powder runs out along the floor to where he stood; the slow-match
//           lights it, the fire runs down the line and goes up in a column at its end (a rune marks it: hop the running
//           fire, and do not be standing at the end of the line)
//   yoke    (its guard) struck at from close by, he hauls the gun off his neck and sets it slantwise before him: a blow
//           from the front rings off the bronze. A crushing or a piercing blow goes through it, a blow from behind goes
//           round it, and when he lets it fall back on his neck he stands spent
// Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const RED = ['#480a1c', '#76122a', '#a41f30', '#cc3c3c', '#ec7058'], IRON = ['#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'];
const SPARKS = ['#fff3a8', '#ffc23c', '#f47a18', '#dcbf6c'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const RUN = ['run0', 'run1', 'run2', 'run3'], BURST = ['burst0', 'burst1', 'burst2', 'burst3', 'burst4'];

// where the powder will lie: along the floor from the keg to a little past where he stands, as far as the floor is whole
function lay(e, F) {
  const d = e.face, x0 = e.x + d * 60, want = F.clamp(Math.abs(F.p.x - e.x) + 4, 88, 196); let n = 60;
  while (n < want && F.floorAt(e.x + d * (n + 4), e.y - 3, e.y + 4) === e.y && !F.solid(e.x + d * (n + 6), e.y - 8)) n += 4;
  return n < 76 ? null : { x0, x1: e.x + d * n, d, y: e.y, at: e.t, lit: null, gone: 0 };
}
function goesUp(e, F, X, q) {
  F.shake(5); F.sfx('slam'); F.debris(q.x1, q.y - 10, 7, SPARKS); F.spawnFx('dust', q.x1 - 8, q.y - 1); F.spawnFx('dust', q.x1 + 8, q.y - 1, { flip: true });
  X.shoot(e, F, q.x1, q.y - 13, 0, 0, { r: 12, frames: BURST, dur: 3, life: 14, ghost: true, parry: false, pierce: true, flip: false });
}

export default {
  n: 23,
  drill: ['powder'],
  ranged: ['powder'],
  range: { powder: 200 },
  impacts: { cannon: 6, grape: 6, recoil: 8 },
  stats: { bits: ['#76122a', '#8f662a', '#a77569', '#5c524e'] },
  // a burnt rag of the hood at his nape; his beads, musket balls on a cord, from the girdle
  cloth: [
    { at: 'rag', w: [4, 4, 4, 3, 3, 2, 2, 1], seg: 3, ramp: RED, layer: 'back', g: 0.2, drag: 0.88, behind: 4, fork: true },
    { at: 'beads', w: [1, 2, 1, 2, 1, 2, 1], seg: 2, ramp: IRON, layer: 'front', g: 0.26, drag: 0.9, bob: { r: 2, ramp: IRON } },
  ],
  flame: { wicks: 'fl', size: 1, rate: 0.3, embers: 0.05, cap: 9 },
  init(e) { e.yokeAt = e.t + 60; e.line = null; },
  die(e) { e.line = null; },
  pick(e, F, k, aim, adx) {
    if (aim === 'powder' && (adx < 72 || e.line || !lay(e, F))) return adx < 64 ? 'recoil' : 'grape';
    return aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'grape') {
      // (the roster's own scatter, five balls in a fan, with their own picture)
      const [vx, vy] = F.leadAim(x, y, 2.75, 0.2, 28);
      for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.24, c = Math.cos(a), s = Math.sin(a); X.shoot(e, F, x, y, vx * c - vy * s, vx * s + vy * c, { frames: ['grape0', 'grape1', 'grape2'], dur: 3 }); }
      F.sfx('slam'); return true;
    }
    if (aim === 'cannon') { F.sfx('slam'); return false; }
    if (aim === 'powder') {
      const q = e.line; if (!q) return true;
      F.sfx('hiss'); q.lit = q.x0;
      X.shoot(e, F, q.x0, q.y - 6, q.d * 3.4, 0, { r: 6, frames: RUN, dur: 3, life: 120, ghost: true, parry: false, pierce: true,
        think(s) { s.vy = 0; q.lit = s.x; if ((q.x1 - s.x) * q.d <= 2) s.dead = true; if (s.t % 7 === 0) F.debris(s.x, s.y, 1, SPARKS); },
        onEnd() { q.gone = 1; if (e.line === q || !e.line) goesUp(e, F, X, q); } });
      return true;
    }
    return aim === 'recoil';
  },
  hit(e, dmg, a, F) {
    if (e.action !== 'yoke' || !dmg || !a || a.quiet || a.echo) return;
    const j = F.frame(e), front = (F.p.x - e.x) * e.face > 0;
    if (j < 1 || j > 5 || !front || a.pierce || a.cls === 'crush') return;
    F.sfx('clang'); F.shake(2); F.debris(e.x + e.face * 20, e.y - 42, 6, SPARKS); F.p.vx = e.face * 2.6;
    return false;                                                                       // it rings off the gun
  },
  tick(e, F, k, X) {
    const p = F.p, j = F.frame(e);
    // the powder: laid as he tips the keg, marked at its end, gone when the fire has run it
    if (e.action === 'powder' && j >= 3 && e.poured !== e.turn) {
      e.poured = e.turn; e.line = lay(e, F);
      if (e.line) { const q = e.line; F.sfx('hiss'); F.rune(q.x1, q.y, 27 + Math.round(Math.abs(q.x1 - q.x0) / 3.4), { w: 26 }); }
    }
    // so much bronze coming down on a stone floor
    if (j === 2 && (e.action === 'grape' || e.action === 'yoke') && e.fell !== e.turn + e.action) { e.fell = e.turn + e.action; F.shake(2); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * (e.action === 'grape' ? -29 : 4), e.y - 1); }
    const q = e.line;
    if (q && (q.gone ? ++q.gone > 40 : q.lit === null && e.action !== 'powder')) e.line = null;
    // the guard
    if (free(e) && p.atk && !p.dead && (p.x - e.x) * p.face < 0 && e.t >= (e.yokeAt || 0) && Math.abs(p.x - e.x) < k.w + 58 && Math.abs(p.y - e.y) < 60) {
      F.face(e); X.act(e, F, 'yoke'); e.yokeAt = e.t + 300; e.evade = Math.max(e.evade || 0, 100); F.sfx('chainrun'); return true;
    }
  },
  // the line of powder on the floor: black grains with a grey glint; behind the fire, scorched stone
  under(ctx, e, x, y, F) {
    const q = e.line; if (!q) return;
    const X0 = Math.round(x + q.x0 - e.x), Y = Math.round(y + q.y - e.y), L = Math.abs(q.x1 - q.x0), grown = Math.min(L, (e.t - q.at) * L / 24), burnt = q.gone ? L : q.lit === null ? 0 : Math.abs(q.lit - q.x0);
    for (let i = 0; i < grown; i += 3) {
      const u = X0 + (q.d > 0 ? i : -i - 3), h = (i * 7) % 11;
      if (i < burnt) { if (q.gone < 26 || h > 5) { ctx.fillStyle = '#2a2630'; ctx.fillRect(u, Y - 1, 3, 1); } if (!q.gone && burnt - i < 16) { ctx.fillStyle = burnt - i < 8 ? '#f47a18' : '#8e2a12'; ctx.fillRect(u, Y - 2, 3, 1); } continue; }
      ctx.fillStyle = '#16141a'; ctx.fillRect(u, Y - 2, 3, 2); if (h > 2) { ctx.fillStyle = h > 6 ? '#7e7680' : '#5e5660'; ctx.fillRect(u, Y - 3, 3, 1); }
      if (h > 7) { ctx.fillStyle = '#a8a0a4'; ctx.fillRect(u + 1, Y - 4, 2, 1); } else if (h < 3) { ctx.fillStyle = '#7e7680'; ctx.fillRect(u, Y - 2, 2, 1); }
    }
  },
};
