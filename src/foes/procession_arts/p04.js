// The Gutter Bishop (Black Procession 4): what it does at run time. Pure (nothing imported): the roster reads its data,
// the controller (src/foes/procession.js) calls its hooks with F and its own helpers X.
//
// Its drill: the spout (an arcing jet of gutter water that walks out along the floor and leaves puddles), the plummet
// (up on its wings, a held hang, then down on him staff first), the crook (the crozier as a hook: a blow that drags
// him in to its feet) and the asperges (a rain called down in a line that closes on him from behind). Its guard: the
// petrify, a clip of its own: struck at, it wraps itself in its wings and turns to cold stone (blows ring off it; a
// crushing or piercing blow breaks the shell), then cracks and bursts out of it, and the wings throw him back.
const WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'], WINE_F = ['#280d28', '#280d28', '#4a153c', '#7a234d', '#ac3b55'];
const GOLD = ['#6e4312', '#a8721c', '#d9a633', '#f7d868', '#fff6c4'];
const IVORY = ['#5a5262', '#8e8692', '#bdb6b4', '#e2dccc', '#fcf8ea'], IVORY_F = ['#2e2838', '#5a5262', '#8e8692', '#bdb6b4', '#e2dccc'];
const CROSS = [[9, 1, 3], [10, 1, 3], [11, 0, 3], [11, 1, 4], [11, 2, 3], [12, 1, 3], [13, 1, 3], [14, 1, 2]];
const CHIPS = ['#48476e', '#8d7c8c', '#b0a19f', '#d6c7b4'], SPARKS = ['#dfe1dc', '#b8bec8', '#fff6c4', '#9198aa'], WATER = ['#3474a4', '#72b0d2', '#c4ecee'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const GOUT = ['gout0', 'gout1', 'gout2'], DROP = ['drop0', 'drop1', 'drop2'];

// what water does where it comes down: a crown of spray, then a puddle that lies a while and dries (neither harms)
function splash(e, F, X, x, y, big) {
  X.shoot(e, F, x, y, 0, 0, { frames: ['splash0', 'splash1', 'splash2', 'splash3'], dur: 3, stuck: 12, parry: false, r: 1, life: 30, flip: false, token: true });
  if ((e.pud = (e.pud || 0) + 1) % (big ? 1 : 2)) return;
  X.shoot(e, F, x, y, 0, 0, { frames: ['puddle0', 'puddle1'], dur: 11, stuck: 150, parry: false, r: 1, life: 200, flip: false, token: true, think(s) { if (s.stuck < 30) s.frames = ['puddle2']; } });
}
const lands = (e, F, X, big) => (s) => { const fl = F.floorAt(s.x, s.y - 12, s.y + 14); if (fl != null && fl - s.y < 16) { splash(e, F, X, s.x, fl, big); if (F.seen(e, 40)) F.sfx('step'); } };
// one gout of the jet: thrown so that the i-th comes down farther off than the last (the jet walks out along the floor)
function gout(e, F, X, x, y, i, reach) {
  const h = Math.max(12, e.y - y), g = 0.13, up = 1.15 + i * 0.07, t = (up + Math.sqrt(up * up + 2 * g * h)) / g, d = reach + i * 21;
  X.shoot(e, F, x, y, (e.face * d) / t, -up, { frames: GOUT, dur: 3, g, r: 5, life: 90, token: true, onEnd: lands(e, F, X, false) });
}

export default {
  n: 4,
  drill: ['crook', 'asperges'],
  ranged: ['asperges'],
  range: { spout: 214, asperges: 236 },
  impacts: { crook: 7 },
  stats: { bits: ['#48476e', '#8d7c8c', '#d6c7b4', '#7a234d'] },
  // the mitre's two lappets, the stole's two ends (a gold cross near each fringed tip), the cope's two tails
  cloth: [
    { at: 'copeF', w: [6, 6, 5, 5, 5, 4, 4, 4], seg: 3, ramp: WINE_F, alt: GOLD, hem: 2, layer: 'back', g: 0.22, drag: 0.9 },
    { at: 'copeN', w: [6, 6, 6, 6, 5, 5, 5, 4, 4], seg: 3, ramp: WINE, alt: GOLD, hem: 2, layer: 'front', g: 0.22, drag: 0.9, behind: -7 },
    { at: 'stoleF', w: [2, 2, 2, 2, 2, 2], seg: 3, ramp: WINE_F, alt: GOLD, hem: 2, layer: 'front', g: 0.2 },
    { at: 'stoleN', w: [3, 3, 3, 3, 3, 3, 3], seg: 3, ramp: WINE, alt: GOLD, hem: 2, fringe: 2, device: CROSS, layer: 'front', g: 0.2 },
    { at: 'lapF', w: [2, 2, 2, 2, 2], seg: 3, ramp: IVORY_F, alt: GOLD, hem: 2, layer: 'front', g: 0.15 },
    { at: 'lapN', w: [2, 2, 2, 2, 2, 2], seg: 3, ramp: IVORY, alt: GOLD, hem: 3, fringe: 2, layer: 'front', g: 0.15 },
  ],
  init(e) { e.stoneCd = 100; e.pud = 0; },
  // far off it uses the water, in the middle it leaps, close it hooks
  pick(e, F, k, aim, adx) {
    const n = e.turn | 0;
    if (adx > 124) return n % 2 ? 'asperges' : 'spout';
    if (adx > 76) return n % 3 === 2 ? 'spout' : 'plummet';
    return n % 2 ? 'plummet' : 'crook';
  },
  cast(e, F, k, key, aim, x, y, X) {
    const p = F.p;
    if (aim === 'spout') { e.jet = { n: 0, t: 0, reach: F.clamp(Math.abs(p.x - e.x) - 62, 34, 150) }; F.sfx('hiss'); return true; }
    if (aim === 'asperges') {
      // five columns 30 px apart, the first behind him, each a little later than the last: it closes on him
      const away = Math.sign(p.x - e.x) || e.face, x0 = p.x + F.clamp(p.vx * 10, -24, 24) + away * 58;
      e.rain = []; for (let i = 0; i < 5; i++) { const tx = x0 - away * i * 30, late = i * 8; if (Math.abs(tx - e.x) < 26) continue; F.rune(tx, e.y, late + 44, { w: 12 }); e.rain.push({ x: tx, at: e.t + late }); }
      F.sfx('cast'); return true;
    }
    if (aim === 'petrify') { F.shake(4); F.sfx('slam'); F.debris(e.x, e.y - 36, 12, CHIPS); F.spawnFx('dust', e.x + e.face * 22, e.y - 1); F.spawnFx('dust', e.x - e.face * 22, e.y - 1, { flip: true }); return true; }
    return aim === 'crook' || aim === 'plummet';
  },
  tick(e, F, k, X) {
    const p = F.p, a = F.an(e), j = F.frame(e);
    // the jet: a gout every other tick while its head is down and its jaw wide
    if (e.jet) {
      if (e.action !== 'spout') e.jet = null;
      else if (--e.jet.t <= 0 && a) { const m = a.muzzle[j] || a.muzzle[8]; if (m) gout(e, F, X, e.x + e.face * m[0], e.y + m[1], e.jet.n, e.jet.reach); e.jet.t = 2; if (++e.jet.n >= 7) e.jet = null; }
    }
    // the rain: each column falls when its time comes
    if (e.rain) { e.rain = e.rain.filter((q) => { if (e.t < q.at) return true; X.shoot(e, F, q.x, e.y - 150, 0, 1.5, { frames: DROP, dur: 3, g: 0.09, r: 5, ghost: true, life: 43, flip: false, token: true, onEnd: lands(e, F, X, true) }); return false; }); if (!e.rain.length) e.rain = null; }
    // the plummet: a mark on the floor where it will come down, as it hangs
    if (e.action === 'plummet' && j === 3 && e.marked !== e.turn) { e.marked = e.turn; F.rune(e.x + e.face * 58, e.y, 26, { w: 26 }); }
    // the guard: struck at from close by, it turns to stone (then it must wait before it can again)
    if (e.stoneCd > 0) e.stoneCd--;
    if (free(e) && !e.stoneCd && p.atk && !p.dead && Math.abs(p.x - e.x) < k.w + 50 && Math.abs(p.y - e.y) < 60) {
      F.face(e); X.act(e, F, 'petrify'); e.stoneCd = 320; e.evade = Math.max(e.evade || 0, 90); F.sfx('grind'); return true;
    }
  },
  hit(e, dmg, a, F, X) {
    if (e.action !== 'petrify') return;
    const j = F.frame(e); if (j < 1 || j > 8) return;
    if (a && (a.pierce || a.cls === 'crush')) {   // the shell breaks under a hammer, or a point that finds its seam
      F.debris(e.x, e.y - 34, 12, CHIPS); F.shake(4); F.sfx('slam'); e.action = 'hurt'; X.play(e, F, 'hurt'); e.stagger = e.t + 55; return;
    }
    if (!a || !a.quiet) { F.debris(e.x + (Math.sign(F.p.x - e.x) || 1) * 12, e.y - 36, 5, SPARKS); F.sfx('clang'); }
    return false;
  },
  landed(e, F) {
    const p = F.p;
    if (e.action === 'crook') { p.vx = -e.face * 4.4; F.sfx('chainrun'); }                                  // hooked: dragged to its feet
    else if (e.action === 'petrify') { p.vx = e.face * 5.4; p.vy = -3.6; p.onGround = false; }                // thrown back by the wings
    else if (e.action === 'spout') { p.vx = e.face * 3; }
  },
  die(e) { e.jet = null; e.rain = null; },
};
