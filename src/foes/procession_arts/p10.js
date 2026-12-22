// The Bookworm (Black Procession 10): its moves at run time. The roster gives it the thrown leaves (pages), the
// column brought over and down on the floor (coil) and the strike (devour). It adds:
//   papercut  it stands straight as a pillar, the grimoire open to the ceiling, and spins: leaves wind out round it
//             and cut whoever stands beside it, then fly on a little way. Step back out of the ring, or stay away
//   burrow    it goes over and down into the floor of books; a rune stands where it will come up, and it comes up
//             there, jaws first. Step off the rune: it stands tall and open for a long moment after
//   clasp     its ward: as he swings at it from close it coils tight and locks itself shut, the grimoire hung before
//             it like a shield. Blows clang off the boards while it holds; then the clasp springs and it is open
//             (and if a blow was turned and he still stands before it, it strikes at once)
// Pure data and behaviour (nothing here imports the engine): F is the core's helpers, X the family's.
const SILK = ['#2a0613', '#4d0a1c', '#7a1124', '#a81d2b', '#d2433a'], GILT = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868'], MOSS = ['#07151a', '#0d2b2b', '#19493b', '#2b6b4b', '#4b9357'];
const PARCH = ['#554037', '#8c7454', '#c2a878', '#eadaac', '#fff5da'];
const PAGE = ['page0', 'page1', 'page2', 'page3', 'page2', 'page1'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
// a point the bake wrote for the key that is showing (its feet's space -> the room)
const spot = (e, F, name) => { const an = F.an(e), l = an && an.cl && an.cl[name], q = l && l[Math.min(F.frame(e), l.length - 1)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : [e.x + e.face * 20, e.y - 50]; };
const shed = (F, x, y, n) => F.debris(x, y, n, PARCH);
// a leaf in the air: it flutters as it goes (the missile turns through its four faces)
function page(e, F, X, x, y, vx, vy, i, o = {}) {
  return X.shoot(e, F, x, y, vx, vy, { frames: PAGE, dur: 3, r: 5, life: 150, parry: true,
    think(s) { s.vy += Math.sin((s.t + i * 11) * 0.21) * 0.05; if (o.think) o.think(s); }, onEnd(s) { shed(F, s.x, s.y, 3); }, ...o.set });
}
export default {
  n: 10,
  drill: ['papercut', 'burrow'],
  range: { burrow: 196 },
  impacts: { coil: 7 },
  cloth: [
    // the long ribbon of its tongue, two bookmarks out of the books of its column, one off the tip of its tail
    { at: 'tongue', w: [2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 3], seg: 3, ramp: SILK, fork: true, layer: 'front', g: 0.16, drag: 0.88, hold: 14, when: (e) => e.bwS !== 1 && e.action !== 'clasp' },
    { at: 'r1', w: [2, 2, 2, 2, 2, 2, 3], seg: 3, ramp: GILT, fork: true, layer: 'front', g: 0.2, drag: 0.88, hold: 12, when: (e) => e.bwS !== 1 },
    { at: 'r2', w: [3, 3, 3, 3, 3, 3, 3, 3], seg: 3, ramp: SILK, alt: GILT, hem: 2, fork: true, layer: 'front', g: 0.22, drag: 0.88, hold: 12, when: (e) => e.bwS !== 1 },
    { at: 'tail', w: [2, 2, 2, 2, 2, 2, 2, 3], seg: 3, ramp: MOSS, fork: true, layer: 'back', g: 0.16, drag: 0.88, behind: -30, hold: 12, when: (e) => e.bwS !== 1 },
  ],
  init(e) { e.claspCd = 40; e.bwCd = 120; e.bwS = 0; },
  // what suits the ground between them: leaves or the burrow from afar, the strike in the middle, the column or
  // the whirl up close
  pick(e, F, k, aim, adx) {
    const t = e.turn % 3, odd = e.turn & 1, dig = !e.bwCd;
    if (adx > 96) return dig && t !== 1 ? 'burrow' : 'pages';
    if (adx > 56) return odd ? 'devour' : 'coil';
    return odd ? 'papercut' : aim === 'devour' ? 'devour' : 'coil';
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'pages') {
      // five leaves in a fan, the middle one at him
      const [vx, vy] = F.leadAim(x, y, 2.7, 0.2, 26);
      for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.2, c = Math.cos(a), s = Math.sin(a); page(e, F, X, x, y, vx * c - vy * s, vx * s + vy * c, i); }
      shed(F, x, y, 4); return true;
    }
    if (aim === 'papercut') {
      // the whirl lets go of six leaves that wind on outward a little way
      const cx = e.x - e.face * 8, cy = e.y - 38;
      for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
        page(e, F, X, cx + c * 34, cy + s * 14, c * 1.9, s * 0.5 - 0.3, i, { set: { life: 46 }, think(q) { const vx = q.vx, vy = q.vy; q.vx = vx * 0.995 - vy * 0.05; q.vy = vy * 0.995 + vx * 0.03; q.flip = q.vx < 0; } }); }
      return true;
    }
    return false;
  },
  hit(e, dmg, a, F) {
    // under the floor nothing reaches it
    if (e.action === 'burrow' && e.bwS === 1) return false;
    if (e.action !== 'clasp' || (a && (a.quiet || a.pierce))) return;
    const fr = F.frame(e); if (fr < 1 || fr > 5) return;
    // turned on the boards: a clang, sparks off the brass
    e.claspHit = 1; const [x, y] = spot(e, F, 'boss');
    F.sfx('clang'); F.shake(2); F.spawnFx('hit_stab', x, y, { flip: e.face > 0 }); F.debris(x, y, 6, ['#a07024', '#f4d470', '#fff4c0', '#eadaac']);
    return false;
  },
  tick(e, F, k, X) {
    const p = F.p;
    if (e.claspCd > 0) e.claspCd--;
    if (e.bwCd > 0) e.bwCd--;
    if (e.action === 'burrow') {
      const fr = F.frame(e), an = F.an(e);
      if (fr === 1 && !e.bwG) { e.bwG = 1; F.sfx('grind'); }
      if (fr >= 3 && !e.bwS) {
        // gone under: where he will be is marked, and that is where it comes up (if the floor runs that far)
        e.bwS = 1; e.bwCd = 420;
        let tx = clamp(Math.round(p.x + clamp(p.vx * 8, -24, 24)), e.x - 210, e.x + 210);
        if (!X.canMove(e, F, tx - e.x)) tx = X.canMove(e, F, e.face * 49) ? e.x + e.face * 49 : e.x;
        e.bwX = tx; F.rune(tx, e.y, an.dur[3] + an.dur[4] + an.dur[5] + 2, { w: 46 }); F.sfx('tell');
      }
      if (fr >= 6 && e.bwS === 1) { e.bwS = 2; e.x = e.bwX; F.face(e); F.shake(5); F.sfx('slam'); F.spawnFx('dust', e.x, e.y - 1); shed(F, e.x, e.y - 20, 10); }
    } else { e.bwS = 0; e.bwG = 0; }
    if (e.action === 'papercut') { const fr = F.frame(e); if (fr >= 5 && fr <= 8 && e.t % 3 === 0) { F.afterimage(e, 'ghost', 8); if (fr === 5 && !e.pcS) { e.pcS = 1; F.sfx('swingHeavy'); } } } else e.pcS = 0;
    if (e.action === 'devour') { const fr = F.frame(e); if (fr >= 5 && fr <= 7) F.afterimage(e, 'ghost', 8); if (fr === 7 && !e.dvS) { e.dvS = 1; F.sfx('clank'); } } else e.dvS = 0;
    if (e.action === 'clasp') {
      const fr = F.frame(e);
      if (fr === 2 && !e.clS) { e.clS = 1; F.sfx('clank'); }
      if (fr === 6 && e.clS === 1) { e.clS = 2; F.sfx('glint'); const [x, y] = spot(e, F, 'mouth'); shed(F, x, y, 4); }
      // a blow was turned and he still stands before it: out of the clasp straight into the strike
      if (e.claspHit && fr >= 7) { e.claspHit = 0; if (!p.dead && Math.abs(p.x - e.x) < 96 && (p.x - e.x) * e.face > 0 && F.claimToken(e, 1, 125, 'melee')) { e.action = 'devour'; e.turn++; X.play(e, F, 'devour'); return true; } }
      return false;
    }
    e.clS = 0;
    // he swings at it from close: it locks itself shut
    if (free(e) && !e.claspCd && p.atk && !p.dead && Math.abs(p.x - e.x) < 74 && Math.abs(p.y - e.y) < 46) {
      e.claspCd = 240; e.claspHit = 0; e.evade = Math.max(e.evade || 0, 80); F.face(e); X.act(e, F, 'clasp'); F.sfx('creak'); return true;
    }
    return false;
  },
  landed(e, F) { if (e.action === 'devour') F.shake(3); else if (e.action === 'burrow') F.shake(4); },
  die(e, F) { e.bwS = 0; shed(F, e.x, e.y - 44, 12); },
};
