// The Marrow Mason (Black Procession 9): his moves at run time. The roster gives him the mallet brought down on the
// floor (mallet), a skull set in the ground that claws up as a Barrow Crawler (build) and the trowel driven through
// like a push-knife (knuckle). He adds:
//   chisel  down on his haunches he sets his chisel to the floor and strikes it once: the floor splits away from him
//           and a line of bone spikes stands up along it, one after another (runes mark the line; jump it)
//   dice    knucklebones rattled by his ear and cast low: three of them skip along the floor (his blade knocks one down)
//   wall    his ward: as he is swung at from the front he lays three courses of skull and thigh-bone with three
//           strokes of the trowel. While it stands between them a blow from the front is turned on it, and each blow
//           knocks a course off; three and it is down. It falls by itself in time, or when he walks away from it.
// Pure data and behaviour (nothing here imports the engine): F is the core's helpers, X the family's.
const HOOD = ['#1b0b20', '#2e142c', '#471b34', '#65263c', '#893a40'], LEATHER = ['#140a0c', '#26141a', '#3c2020', '#583026', '#7a4630'];
const HEMP = ['#22121f', '#402531', '#644040', '#8b644d', '#b38f5f'], BRASS = ['#3b2010', '#6e4312', '#a8721c', '#d9a633', '#f7d868'], DUSTY = ['#603d68', '#97758c', '#cab19f', '#f0dfbc', '#fffcdf'];
const BITS = ['#603d68', '#97758c', '#cab19f', '#f0dfbc'], KB = ['kb0', 'kb1', 'kb2', 'kb3'];
const SPIKES = [['spa0', 'spa1', 'spa2', 'spa2', 'spa2', 'spa3', 'spa4'], ['spb0', 'spb1', 'spb2', 'spb2', 'spb2', 'spb3', 'spb4']];
const free = (e) => e.action === 'idle' || e.action === 'march';
const WALL_AT = 42;
function wallDown(e, F, loud) {
  const w = e.wall; if (!w) return; e.wall = null;
  if (w.lvl > 0) { F.debris(w.x, w.y - 8 * w.lvl, 6 + 4 * w.lvl, BITS); F.spawnFx('dust', w.x, w.y - 1); F.sfx(loud ? 'slam' : 'knock'); }
}
export default {
  n: 9,
  drill: ['chisel', 'dice'],
  ranged: ['chisel', 'dice'],
  range: { chisel: 176, dice: 150, build: 190 },
  impacts: { chisel: 7 },
  stats: { bits: ['#471b34', '#97758c', '#cab19f', '#f0dfbc'] },
  cloth: [
    // the hood's long tail, grey with dust at its end
    { at: 'hood', w: [3, 3, 3, 2, 2, 2, 2], seg: 3, ramp: HOOD, alt: DUSTY, hem: 2, layer: 'back', g: 0.22, drag: 0.88, behind: -6, hold: 30 },
    // the apron's strings, tied behind
    { at: 'str', w: [2, 2, 2, 1, 1, 1], seg: 3, ramp: LEATHER, layer: 'back', g: 0.2, behind: -10, hold: 30 },
    { at: 'str', w: [2, 2, 1, 1], seg: 3, ramp: LEATHER, layer: 'back', g: 0.26, behind: -10, hold: 30 },
    // its torn tail, below the hem
    { at: 'tail', w: [5, 5, 4, 4, 3], seg: 3, ramp: LEATHER, alt: DUSTY, hem: 1, layer: 'front', g: 0.3, drag: 0.86, hold: 18 },
    // the plumb line at his belt
    { at: 'plumb', w: [1, 1, 1, 1, 1, 1, 1], seg: 3, ramp: HEMP, bob: { r: 2, ramp: BRASS }, layer: 'front', g: 0.34, drag: 0.92, hold: 24 },
  ],
  init(e) { e.wallCd = 60; e.wall = null; },
  // what suits the ground between them: the line of spikes and the dice from afar, a crawler when he has few, the
  // trowel and the mallet up close; from behind his wall he throws over it
  pick(e, F, k, aim, adx) {
    const kids = F.G.enemies.filter((o) => o.maker === e && !o.dead && !o.dying).length, odd = e.turn & 1, build = aim === 'build' && kids < 2;
    if (e.wall && adx > 54) return build ? 'build' : 'dice';
    if (adx > 122) return build ? 'build' : odd ? 'chisel' : 'dice';
    if (adx > 72) return build ? 'build' : odd ? 'dice' : 'chisel';
    return aim === 'knuckle' || (odd && aim !== 'mallet') ? 'knuckle' : 'mallet';
  },
  cast(e, F, k, key, aim, x, y, X) {
    const atk = F.st(e).atk;
    if (aim === 'dice') {
      for (let i = 0; i < 3; i++) X.shoot(e, F, x, y, e.face * (1.9 + i * 0.75), -0.7 - i * 0.55, { frames: KB, dur: 3, g: 0.13, bounce: 3, r: 4, life: 130, parry: true, dmg: Math.max(1, Math.ceil(atk * 0.6)),
        onEnd(s) { F.debris(s.x, s.y, 3, BITS); } });
      F.sfx('coin'); return true;
    }
    if (aim === 'chisel') {
      // the split runs along the floor away from him: a spike every few ticks, until the floor ends
      const x0 = e.x + e.face * 44, y0 = e.y, face = e.face;
      F.sfx('clang');
      X.shoot(e, F, e.x, -150, 0, 0, { frames: null, token: true, draw() {}, r: 0, dmg: 0, parry: false, ghost: true, life: 62,
        think(s) {
          if (s.t % 5 !== 1) return;
          const i = (s.t / 5) | 0, sx = x0 + face * i * 13, fy = F.floorAt(sx, y0 - 10, y0 + 10);
          if (fy === null || F.wallAt(sx, fy, 4, 14)) { s.dead = true; return; }
          X.shoot(e, F, sx, fy - 9, 0, 0, { frames: SPIKES[i & 1], dur: 3, r: 8, life: 20, ghost: true, parry: false, token: true, flip: face < 0, dmg: Math.max(1, Math.ceil(atk * 0.8)) });
          F.debris(sx, fy - 4, 3, BITS); if (i % 2 === 0) F.sfx('knock');
        } });
      return true;
    }
    return false;
  },
  hit(e, dmg, a, F) {
    const w = e.wall, p = F.p; if (!w || w.lvl < 1 || (a && (a.quiet || a.pierce))) return;
    if ((p.x - w.x) * w.face <= 0 || (e.x - w.x) * w.face >= 0) return;   // only a blow that must cross it
    w.hp--; w.flash = 5; F.sfx('clang'); F.shake(2); F.spawnFx('hit_stab', w.x, w.y - 8 * w.lvl, { flip: w.face > 0 }); F.debris(w.x, w.y - 10 * w.lvl, 7, BITS);
    if (w.hp <= 0) wallDown(e, F, true); else w.lvl = Math.min(w.lvl, w.hp);
    return false;
  },
  tick(e, F, k, X) {
    const p = F.p, w = e.wall;
    if (e.wallCd > 0) e.wallCd--;
    if (w) {
      w.t++; if (w.flash > 0) w.flash--;
      if (e.action === 'wall') { const fr = F.frame(e), b = fr >= 5 ? 3 : fr >= 3 ? 2 : fr >= 1 ? 1 : 0; if (b > w.built) { w.built = b; w.lvl = Math.min(b, w.hp); F.sfx('knock'); F.debris(w.x, w.y - 9 * b, 3, BITS); } }
      else if (w.t > 330 || Math.abs(e.x + w.face * WALL_AT - w.x) > 30 || e.face !== w.face) wallDown(e, F, false);
      else if (e.action === 'march' && (w.x - e.x) * w.face < 32) wallDown(e, F, true);   // he shoulders through it
    }
    // the chisel is set: the line it will split is marked on the floor
    if (e.action === 'chisel') { if (F.frame(e) === 3 && !e.chR) { e.chR = 1; for (const d of [56, 96, 136, 176]) { const x = e.x + e.face * d; if (F.floorAt(x, e.y - 10, e.y + 10) !== null) F.rune(x, e.y, 46, { w: 34 }); } F.sfx('tell'); } } else e.chR = 0;
    // he is swung at from the front, close: the wall goes up
    if (free(e) && !e.wallCd && !w && p.atk && !p.dead && Math.abs(p.x - e.x) < 96 && Math.abs(p.y - e.y) < 44 && (p.x - e.x) * e.face > 0) {
      const x = e.x + e.face * WALL_AT, fy = F.floorAt(x, e.y - 4, e.y + 4);
      if (fy === e.y && !F.wallAt(x, fy, 13, 30)) {
        e.wallCd = 430; e.evade = Math.max(e.evade || 0, 130); e.wall = { x, y: fy, face: e.face, built: 0, lvl: 0, hp: 3, t: 0, flash: 0 };
        X.act(e, F, 'wall'); F.sfx('grind'); return true;
      }
    }
    return false;
  },
  landed(e, F) { if (e.action === 'mallet') F.shake(5); },
  over(ctx, e, x, y, F) {
    const w = e.wall; if (!w) return;
    F.drawFrame(ctx, e, 'wall' + w.lvl, x + w.x - e.x, y + w.y - e.y, w.face < 0, w.flash > 0 ? 'hit1' : null);
  },
  die(e, F) { wallDown(e, F, true); },
};
