// The Vaultweaver, remade (painted by tools/art/foes/redo/silk/vaultweaver.mjs): the seamstress of the undercroft's vaults, with a pincushion for a back. Her old round (src/foes/silk.js):
// she waits on the wall of her corner, goes up it and out along the vault till she is over him, lets down three cords, and comes down the one that shakes; down there the seams of the
// cushion give and her young come out, twice at the most; and up again. Cut at on her wall, she lets go of it and comes down there. She is not to be shaken by a blow, up there or down here. New, and both afoot:
//   net     when she has no young to let out she strings a cobweb between her fore feet and casts it where he stands: step out of its ring, or in under her hands. The end of it is round
//           her own feet, and it brings those: she pulls at it, and takes double, till she thinks of her shears
//   guard   she turns the pincushion on him with all the pins out: a light blow is a pin in the hand. A heavy one, a mace, fire, or one from behind goes in
import { own, play, set } from './_own.js';
import { pays, open } from '../_beats.js';
const K = 'vaultweaver', CORD = set(K, 'cord', 1)[0], KNOT = set(K, 'knot', 1)[0], NET = set(K, 'net', 5).map((f) => [f]), REACH = 80, YOUNG = 8, AIR = 30, WIDE = 30, SILK = ['#c6c2cc', '#eef0fa', '#8a8698'];
// her corner: the wall 80 px at her left hand, the vault over it, and how far along that there is a vault to walk on. `leash` (opt): no farther than that from the wall
function survey(e, F) {
  const wall = e.x - REACH; let roof = e.y - 32; while (roof > 0 && !F.solid(wall + 1, roof - 1)) roof--;
  const floor = F.floorAt(e.x, e.y, F.G.rh); let edge = e.x; while (edge < F.G.rw && F.solid(edge, roof - 1) && !F.wallAt(edge, floor, 1, floor - roof)) edge++;
  e.route = { home: e.x, start: e.y, roof, top: roof + REACH + 32, floor, end: Math.min(edge - REACH, e.leash ? e.x + e.leash : edge) };
}
// two pixels a tick, and a tick of the clip for every one of them, forward or back: a foot that is down stays where it is
function step(e, F, axis, goal) { const n = F.clamp(goal - e[axis], -2, 2); e[axis] += n; e.at = (e.at - 1 + Math.sign(n) + 16) % 16; return e[axis] === goal; }
const alive = (F) => F.G.enemies.some((o) => o.kind === 'thornling' && !o.dead);
function swarm(e, F) {
  e.broods++; F.sfx('squelch');
  for (let i = 0; i < YOUNG; i++) { const s = i % 2 ? 1 : -1, j = i >> 1; F.spawn('thornling', e.x + s * (11 + j * 4), e.y - 26 - j * 2, { lv: e.lv, vx: s * (1.1 + 0.48 * j), vy: -1.6 - 0.55 * j, face: s, cd: 30 + j * 15, delay: j * 6 }); }
}
function drop(e, F, kind, ticks) { e.web = true; e.hd = true; F.telegraph(e, kind, 30, { hold: false }); F.rune(e.x, e.route.floor, ticks, { w: 64 }); play(e, F, 'windup'); }
const stand = (e, F) => { F.releaseToken(e); play(e, F, 'stand'); }, up = (e, F) => { F.releaseToken(e); e.afoot = false; e.face = 1; e.web = true; play(e, F, 'hoist'); };
// over it goes, opening; and lies where it fell a little while
const cast = (s, F) => {
  if (s.t < AIR) { s.frames = NET[s.t < 6 ? 0 : s.t < 13 ? 1 : 2]; return; } if (s.down) return; s.down = true; s.vx = s.vy = s.g = 0; s.x = s.tx; s.y = s.fl - 5; s.frames = NET[4]; F.sfx('land'); F.spawnFx('dust', s.x - 20, s.fl); F.spawnFx('dust', s.x + 20, s.fl);
  const p = F.p; if (Math.abs(p.x - s.tx) < WIDE + 4 && p.y > s.fl - 26 && p.y < s.fl + 20) F.hurt(s.bite, s.x);
};
const base = own(K, {
  guard: { odds: 0, r: 0 }, ring: 'knock', steady: () => true,
  init(e, F) { e.face = 1; e.hang = true; e.ground = true; e.broods = 0; e.down = 0; e.gcd = 0; e.recoil = 0; survey(e, F); },
  each(e) { e.kb = 0; e.harmless = open(e); if (e.recoil > 0) e.recoil--; },
  hit(e, dmg, a, F) {
    pays(e, F, dmg, a); const s = e.state; if (s === 'land' || s === 'brood' || s === 'stand') e.recoil = 9;
    else if ((s === 'wall' || s === 'idle' || s === 'down') && Math.abs(F.dx(e)) < 76 && !(e.sprung > e.t)) { e.sprung = e.t + 420; drop(e, F, 'heavy', 42); }   // cut at on her wall, she comes down on him there
  },
  free(e, F) { const p = F.p, r = e.route; if (!p.dead && p.x > r.home - 110 && p.x < r.end + 240) play(e, F, 'wall'); },
  wall(e, F) { if (step(e, F, 'y', e.route.top)) play(e, F, 'corner'); },
  corner(e, F) { if (F.done(e)) play(e, F, 'ceiling'); },
  ceiling(e, F) {
    const p = F.p, r = e.route, c = F.clamp(Math.round(p.x), r.home + 48, r.end); if (!step(e, F, 'x', c) || p.dead || Math.abs(e.x - p.x) >= 88 || !F.engage(e, 'attack')) return;
    const n = (e.pick = ((e.pick ?? -1) + 2) % 3), lo = Math.max(c - 68, r.home + 48), hi = Math.min(c + 68, r.end);   // three cords about him; she goes along to one of them, and that one shakes
    e.cords = [lo, Math.round((lo + hi) / 2), hi]; e.goalX = e.cords[n]; F.telegraph(e, 'glint', 30, { hold: false }); F.sfx('tick'); play(e, F, 'ceiling', 'threads');
  },
  threads(e) { e.at = 0; if (e.tm >= 26) e.state = 'along'; },
  along(e, F) { if (step(e, F, 'x', e.goalX)) { e.cords = null; drop(e, F, 'glint', 50); } },
  windup(e, F) { if (F.done(e)) { play(e, F, 'attack'); F.sfx('swingHeavy'); } },
  attack(e, F) { const r = e.route; e.y = Math.min(r.floor, e.y + Math.min(13, 3 + e.tm)); if (e.y < r.floor) return; F.shake(4); F.spawnFx('dust', e.x - 30, e.y); F.spawnFx('dust', e.x + 30, e.y); F.releaseToken(e); e.afoot = true; e.web = false; F.face(e); play(e, F, 'land'); },
  land(e, F) {
    if (!F.done(e)) return; const d = Math.abs(F.dx(e)), able = e.broods < 2 && !alive(F); e.down++;
    if (able && (e.down & 1 || d > 200)) { e.out = false; return play(e, F, 'brood'); }
    if (!F.p.dead && d < 200 && Math.abs(F.p.y - e.y) < 40 && F.claimToken(e, 1, 260, 'ranged')) { F.face(e); e.mark = null; return play(e, F, 'net'); }
    if (able) { e.out = false; return play(e, F, 'brood'); } stand(e, F);
  },
  brood(e, F) { if (e.tm >= 18 && !e.out) { e.out = true; if (e.broods < 2 && !alive(F)) swarm(e, F); } if (F.done(e)) stand(e, F); },
  // a look at him before she goes up; and time to turn her back, once, if he swings
  stand(e, F) {
    F.face(e); const a = F.p.atk; if (a && a !== e.sawA && e.gcd <= 0 && Math.abs(F.dx(e)) < 96 && Math.abs(F.dy(e)) < 60) { e.sawA = a; if (Math.random() < 0.6) { e.gcd = 200; return play(e, F, 'guard'); } }
    if (e.tm > 44) up(e, F);
  },
  net(e, F) {
    const i = F.frame(e); if (i < 4) F.face(e); if (i === 4 && !e.mark) { const tx = F.clamp(F.p.x, e.x + (e.face > 0 ? 52 : -176), e.x + (e.face > 0 ? 176 : -52)); e.mark = tx; F.rune(tx, e.route.floor, 12 + AIR, { w: WIDE * 2 }); }
    if (F.done(e)) play(e, F, 'tangle');
  },
  ev(e, F, n, x, y) { const tx = e.mark ?? e.x + e.face * 100, fl = e.route.floor, g = 0.2; F.shoot(e, { x, y, tx, fl, g, vx: (tx - x) / AIR, vy: (fl - 8 - y) / AIR - g * (AIR + 1) / 2, r: -99, dmg: 0, bite: Math.ceil(F.st(e).atk * 0.9), ghost: true, pierce: true, own: 1, frames: NET[0], life: AIR + 26, think: cast, onEnd: (s) => F.debris(s.x, s.fl - 4, 5, SILK) }); },
  tangle(e, F) { if (F.done(e)) { F.releaseToken(e); play(e, F, 'spent'); } },
  spent(e, F) { if (e.tm > 104) play(e, F, 'snip'); },
  snip(e, F) { if (F.done(e)) up(e, F); },
  hoist(e, F) { e.y = Math.max(e.route.top, e.y - (e.tm % 12 < 8 ? 4 : 1)); if (e.y === e.route.top) play(e, F, 'grip'); },
  grip(e, F) { if (F.done(e)) { e.web = false; play(e, F, 'ceiling', 'return'); } },
  return(e, F) { if (step(e, F, 'x', e.route.home)) play(e, F, 'corner', 'uncorner'); },
  uncorner(e, F) { const n = F.len(e, 'corner'); e.at = Math.max(0, n - 1 - e.tm); if (e.tm >= n) play(e, F, 'wall', 'down'); },
  down(e, F) { if (step(e, F, 'y', e.route.start)) { e.state = 'idle'; F.anim(e, 'idle', true); } },
});
export default {
  ...base,
  // what ends afoot goes on afoot (the small engine would have her at rest on her wall)
  think(e, F) { base.think(e, F); if (e.afoot && e.state === 'idle') stand(e, F); },
  staggered(e, F, on) {
    e.cords = null; e.web = false; e.recoil = 0; F.releaseToken(e); if (!on) return e.afoot ? up(e, F) : play(e, F, 'down');
    if (e.y < e.route.floor) { e.y = e.route.floor; F.shake(4); F.sfx('slam'); F.spawnFx('dust', e.x - 30, e.y); F.spawnFx('dust', e.x + 30, e.y); } e.afoot = true; F.anim(e, 'daze', true); e.state = 'spent';
  },
  die(e, F) { e.web = false; e.cords = null; e.recoil = 0; e.tg = null; e.vy = 0; F.releaseToken(e); play(e, F, e.y < e.route.floor ? 'fall' : 'death'); return true; },
  dieThink(e, F) {
    if (e.anim === 'fall') { e.vy += 0.45; e.y = Math.min(e.route.floor, e.y + e.vy); if (e.y === e.route.floor) { play(e, F, 'death'); F.shake(3); F.sfx('slam'); } return; }
    if (F.done(e)) { F.debris(e.x, e.y - 10, 12, F.st(e).bits); F.gone(e); }
  },
  draw(ctx, e, x, y, F) {
    const r = e.route; if (e.cords) for (const cx of e.cords) { const q = cx === e.goalX && (e.t >> 2) & 1 ? 1 : 0; for (let v = r.roof; v < r.floor - 40; v += 12) F.drawFrame(ctx, e, CORD, x + cx - e.x + q, y + v - e.y, false, null); F.drawFrame(ctx, e, KNOT, x + cx - e.x, y + r.roof - e.y, false, null); }
    if (e.web) { for (let i = r.roof - e.y; i < -58; i += 12) F.drawFrame(ctx, e, CORD, x, y + i, false, null); F.drawFrame(ctx, e, KNOT, x, y + r.roof - e.y, false, null); }
    if (e.recoil > 0) F.drawAnim(ctx, { ...e, at: 9 - e.recoil }, x, y, 'hurt'); else F.drawAnim(ctx, e, x, y);
  },
};
