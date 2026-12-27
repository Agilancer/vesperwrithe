// The Ironsting, remade (painted by tools/art/foes/redo/carapace/ironsting.mjs): the laboratory's great scorpion, that they drew the venom off for years, and that has it
// back now in a flask. It keeps its old post and its old fight (src/foes/carapace.js): it opens both pincers and shuts them on whoever is between; him it has got it holds
// (jump twice to be out of it) while the tail thinks it over, and then stings; at one who stands off it levels the tail and spits. New:
//   pogo    it winds its tail up under itself like a bedspring, tries it, and comes for him on it, twice: walk out from under. The third time it comes down on its back, and
//           there it lies with all eight going, and takes double
//   guard   both pincers stood up shut before its face, like a gate: a light blow rings off them; a heavy one, a mace, ice, or one from behind does not
import { own, begin, play, rest, set, goes } from './_own.js';
import { pays, open } from '../_beats.js';
const K = 'ironsting', DART = set(K, 'venom', 16).map((f) => [f]), CLASP = set(K, 'clasp', 1)[0], PIERCE = set(K, 'pierce', 1)[0], GREEN = ['#52a43a', '#94d65a', '#d8fca0'], BRASS = ['#e4bc68', '#53a493', '#fce49a'];
const HELD = 72, POST = 127, T = 38, UP = 40;   // how far before it he is held; how far from its post it walks; a bounce: how long, how high
function release(e, F) { const p = F.p; if (e.holding && p.state === 'flinch' && !p.inv) { p.hurtT = 1; p.clasp = null; } e.holding = false; e.tg = null; F.releaseToken(e); }
const over = (e, F) => { release(e, F); play(e, F, 'recover'); };
// It has him: two ticks of a flinch at a time, never renewed over real damage or his mercy, so that he is free by himself should it stop. Two jumps, and he is out
function pin(e, F) {
  const p = F.p; if (p.dead || p.inv || !p.onGround || p.state !== 'flinch' || Math.abs(F.dy(e)) > 2 || Math.abs(F.dx(e) * e.face - HELD) > 34 || e.at > 42) { over(e, F); return false; }
  if (p.jumpBuf > 0) { p.jumpBuf = 0; F.sfx('knock'); if (++e.struggle >= 2) { over(e, F); p.jumpBuf = 5; return false; } }
  const x = p.x + F.clamp(e.x + HELD * e.face - p.x, -4, 4); if (F.wallAt(x, p.y, 6, 54) || F.floorAt(x, p.y - 1, p.y + 1) !== p.y) { over(e, F); return false; }
  p.x = x; p.vx = p.vy = 0; p.hurtT = 3; p.atkBuf = p.dashBuf = p.spellBuf = 0; p.clasp = e.clasp; return true;
}
function capture(e, F, b) {
  const p = F.p, dx = F.dx(e) * e.face; if (p.dead || p.inv || !p.onGround || /^(slide|dash|flinch|hurt)$/.test(p.state) || p.gone || Math.abs(F.dy(e)) > 2 || dx < b[0] - 6 || dx > b[0] + b[2] + 6) return;
  p.atk = p.over = null; p.jumpBuf = p.turnT = p.skidT = p.landT = 0; p.face = -e.face; p.state = p.anim = 'flinch'; p.at = 0;
  e.holding = true; e.struggle = 0; e.clasp = { atlas: e.atlas, frame: CLASP, x: e.x, y: e.y, flip: e.face < 0 }; play(e, F, 'sting'); e.hd = true; pin(e, F); F.sfx('thud');
}
const sound = (e, F, x) => F.floorAt(x, e.y0 - 2, e.y0 + 2) === e.y0 && F.floorAt(x - 22, e.y0 - 2, e.y0 + 2) === e.y0 && F.floorAt(x + 22, e.y0 - 2, e.y0 + 2) === e.y0 && !F.wallAt(x, e.y0, 30, 60);
// off the floor: on to where he stands now, as far as there is sound floor for it and not beyond its beat
function spring(e, F) {
  const s = Math.sign(F.p.x - e.x) || e.face, want = e.pent > 24 ? 76 : Math.min(92, Math.abs(F.p.x - e.x)); let n = 0; while (n < want && Math.abs(e.x + s * (n + 6) - e.home) <= POST + 30 && sound(e, F, e.x + s * (n + 6))) n += 6;
  play(e, F, 'hop'); F.face(e); e.x0 = e.x; e.x1 = e.x + s * Math.min(n, want); e.arc = 0; e.tgA = 'hop'; e.tgAt = 0; e.tgDone = true; F.sfx('jump'); F.trail(e, 10); F.spawnFx('dust', e.x, e.y0);
}
export default own(K, {
  guard: { odds: 0.4, r: 104, cd: [260, 380] }, wide: 40, fell: 'squelch', lands: 'slam', ring: 'clang',
  init(e) { e.home = e.x; e.hang = true; e.ground = true; e.pent = 0; e.cd = 24; e.y0 = e.y; },
  each(e) { e.harmless = open(e) || /^(topple|right)$/.test(e.state); e.straight = e.state === 'hop'; },
  steady: (e, a) => !(e.state === 'idle' || e.state === 'walk' || e.state === 'guard' || (a.cls === 'heavy' && e.state !== 'hop') || e.holding),
  open: (e, a) => a.el === 'ice',
  hit(e, dmg, a, F) { pays(e, F, dmg, a); if (open(e)) return true; if (e.state === 'guard' && F.dx(e) * e.face > 0 && !goes(a)) F.debris(e.x + e.face * 44, e.y - 40, 3, BRASS); },
  shaken(e, F) { release(e, F); e.cd = 20; e.y = e.y0; },
  die(e, F) { release(e, F); e.hang = false; },
  attack(e, F) { const an = F.an(e), i = F.frame(e); if (i < 2) F.face(e); if (an.hit[i]) { capture(e, F, an.hit[i]); if (e.holding) return; } if (F.done(e)) over(e, F); },
  sting(e, F) {
    if (e.holding && !pin(e, F)) return; const an = F.an(e), b = an.hit[F.frame(e)];
    if (b && e.clasp.frame === PIERCE) F.p.clasp = e.clasp;
    if (b && e.holding) { release(e, F); if (F.strike(e, b)) { e.clasp.frame = PIERCE; F.p.clasp = e.clasp; } F.sfx('stab'); F.shake(4); }
    if (F.done(e)) over(e, F);
  },
  ev(e, F, n, x, y) {
    const dx = F.p.x - x, dy = F.p.y - 29 - y, k = 4.1 / (Math.hypot(dx, dy) || 1);
    F.shoot(e, { x, y, vx: dx * k, vy: dy * k, frames: DART[(Math.round((Math.atan2(dy, dx) * 8) / Math.PI) + 16) % 16], r: 5, parry: true, life: 120, onEnd: (s) => F.debris(s.x, s.y, 4, GREEN) });
  },
  shoot(e, F) { if (F.frame(e) < 3) F.face(e); if (F.done(e)) over(e, F); },
  recover(e, F) { if (F.done(e)) rest(e, F, 40); },
  coil(e, F) { if (F.frame(e) < 4) F.face(e); if (F.done(e)) { e.bounces = 0; spring(e, F); } },
  hop(e, F) {
    const u = Math.min(1, ++e.arc / T); e.x = e.x0 + (e.x1 - e.x0) * u; e.y = e.y0 - 4 * UP * u * (1 - u); e.at = (u < 0.34 ? 0 : u < 0.56 ? 1 : 2) * 6;
    if (u < 1) return; e.y = e.y0; play(e, F, 'squash'); F.sfx('thud'); F.shake(3); F.spawnFx('dust', e.x - 26, e.y); F.spawnFx('dust', e.x + 26, e.y);
  },
  squash(e, F) { if (!F.done(e)) return; if (++e.bounces < 2) return spring(e, F); F.releaseToken(e); play(e, F, 'topple'); },
  topple(e, F) { e.pent = 0; if (F.frame(e) === 2 && e.fi === 2 && !e.fell2) { e.fell2 = 1; F.shake(4); F.spawnFx('dust', e.x - 30, e.y); F.spawnFx('dust', e.x + 30, e.y); } if (F.done(e)) { e.fell2 = 0; play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 104) play(e, F, 'right'); },
  right(e, F) { if (F.done(e)) rest(e, F, 40); },
  free(e, F) {
    const d = Math.abs(F.dx(e)), up = Math.abs(F.dy(e)); if (d > 355 || up > 115) { if (e.state !== 'idle') rest(e, F); return; } F.face(e);
    if (e.cd <= 0 && F.seen(e, 10)) {
      if ((e.ncd <= 0 || e.pent > 24) && (d > 40 || e.pent > 24) && d < 160 && up < 24 && Math.abs(F.p.x - e.home) < POST + 50 && sound(e, F, e.x) && ![70, 100, 130].some((h) => F.solid(e.x, e.y0 - h)) && begin(e, F, 'coil', 'melee', 260, F.irnd(560, 760))) return;
      const far = d > 109; if (d >= 43 && (far || up < 38) && begin(e, F, far ? 'shoot' : 'attack', far ? 'ranged' : 'melee')) { e.hd = true; return; }
    }
    const dir = d < 49 ? -1 : d > 87 ? 1 : 0, nx = e.x + e.face * dir; if (!dir || (Math.abs(nx - e.home) > POST && Math.abs(nx - e.home) > Math.abs(e.x - e.home)) || F.step(e, e.face * dir)) { e.pent = dir < 0 ? (e.pent || 0) + 1 : 0; if (e.state !== 'idle') { F.anim(e, 'idle'); e.state = 'idle'; } return; }
    e.pent = 0; if (e.state !== 'walk') { F.anim(e, 'walk'); e.state = 'walk'; }
  },
}, {}, {
  // thrown off its balance for good: over it goes
  staggered(e, F, on) { release(e, F); e.y = e.y0; if (on) { F.anim(e, 'spent', true); e.state = 'spent'; F.shake(3); } else { play(e, F, 'right'); } },
});
