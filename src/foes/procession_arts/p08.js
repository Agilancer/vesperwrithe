// The Choir of Teeth (Black Procession 8): its moves at run time. The roster gives it three songs thrown from afar
// (descant: one note; hymn: three, one from each mouth; chord: five in a fan). It adds:
//   bite   when he stands under it: the three necks are drawn back like snakes and thrown out, the teeth shut on him
//   rest   its ward: struck twice in a breath it falls silent, the pipes shut over it like a visor and the heads are
//          drawn in; blows clang off while it holds. Then the visor lifts and every mouth hangs open for air: it is
//          open, and cannot rest again for a while
// Pure data and behaviour (nothing here imports the engine): F is the core's helpers, X the family's.
const CASS = ['#2a0613', '#4d0a1c', '#7a1124', '#a81d2b', '#d2433a'], GOLD = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868'], ROBE = ['#2e2632', '#5a4e54', '#8c7e78', '#bcae9c', '#e6dcc4'];
const NOTE = ['note0', 'note1', 'note2', 'note3'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const resting = (e) => e.action === 'rest' || e.action === 'rest2';
// a point the bake wrote for the key that is showing (its feet's space -> the room)
const spot = (e, F, name) => { const an = F.an(e), l = an && an.cl && an.cl[name], q = l && l[Math.min(F.frame(e), l.length - 1)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : [e.x + e.face * 16, e.y - 50]; };
export default {
  n: 8,
  drill: ['bite'],
  cloth: [
    // the cassock's torn tails and a tatter of the surplice between them
    { at: 'tailB', w: [6, 6, 5, 5, 4, 3], seg: 3, ramp: CASS, layer: 'back', g: 0.3, drag: 0.86, hold: 16 },
    { at: 'tailF', w: [5, 5, 4, 4, 3, 2], seg: 3, ramp: CASS, layer: 'front', g: 0.3, drag: 0.86, hold: 16 },
    { at: 'tailM', w: [4, 4, 3, 3, 2], seg: 3, ramp: ROBE, layer: 'front', g: 0.24, drag: 0.88, hold: 16 },
    // the hymnal's two markers
    { at: 'rib1', w: [2, 2, 2, 2, 2, 2, 2], seg: 3, ramp: CASS, fork: true, layer: 'front', g: 0.14, hold: 8 },
    { at: 'rib2', w: [1, 1, 1, 1, 1], seg: 3, ramp: GOLD, layer: 'front', g: 0.16, hold: 8 },
  ],
  init(e) { e.restCd = 90; e.hits = 0; e.hitAt = -999; },
  // up close the teeth; the bite is never tried from afar
  pick(e, F, k, aim, adx) {
    if (adx < 60) return aim === 'bite' || (e.turn & 1) ? 'bite' : aim;
    return aim === 'bite' ? (e.turn & 1 ? 'chord' : 'hymn') : aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'hymn') {
      // each note leaves its own mouth, and by its tenth tick has joined the fan as it is sung from the middle one (that is the fan he dodges)
      const ox = e.x + e.face * 18, oy = e.y - 60, [vx, vy] = F.leadAim(ox, oy, 2.75, 0.2, 28);
      for (let i = 0; i < 3; i++) {
        const [sx, sy] = spot(e, F, 'm' + i), a = (i - 1) * 0.24 * e.face, c = Math.cos(a), s = Math.sin(a), ux = vx * c - vy * s, uy = vx * s + vy * c;
        X.shoot(e, F, sx, sy, ux + (ox - sx) / 10, uy + (oy - sy) / 10, { frames: NOTE, think(q) { if (q.t === 10) { q.vx = ux; q.vy = uy; } } });
      }
      F.sfx('cast'); return true;
    }
    return false;
  },
  hit(e, dmg, a, F) {
    if (resting(e) && !(a && (a.quiet || a.pierce))) {
      const fr = F.frame(e);
      if (fr >= 1 && fr <= 7) { const [x, y] = spot(e, F, 'ward'); F.sfx('clang'); F.shake(2); F.spawnFx('hit_stab', x, y, { flip: e.face > 0 }); F.debris(x, y, 5, ['#5465a1', '#b2cadf', '#e1f9fb', '#f7d868']); return false; }
      return;
    }
    if (dmg > 0) { e.hits = e.t - e.hitAt < 110 ? e.hits + 1 : 1; e.hitAt = e.t; }
  },
  tick(e, F, k, X) {
    if (e.restCd > 0) e.restCd--;
    if (resting(e)) { if (F.frame(e) === 8 && !e.gasped) { e.gasped = 1; F.sfx('hiss'); } return false; }
    if (e.t - e.hitAt > 110) e.hits = 0;
    // struck twice in a breath: it falls silent
    if (free(e) && e.hits >= 2 && !e.restCd && !F.p.dead) { e.hits = 0; e.restCd = 330; e.gasped = 0; X.act(e, F, e.changed ? 'rest2' : 'rest'); F.sfx('creak'); return true; }
    return false;
  },
  landed(e, F) { if (e.action === 'bite') { F.sfx('knock'); F.shake(3); } },
};
