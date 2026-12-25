// A foe of its own kind, on foot or in the air: the small engine under the remade heads and the kinds after them (painted from clay,
// tools/art/foes/redo/_clay.mjs). It plays the clips, gives each key its blow and its sounds, says where the body is, and runs the
// guard; what the creature does with its days is the table B:
//   free(e, F)       what it does at liberty (idle, walk);  <state>(e, F) a state of its own; a state without one ends with its clip
//   ev(e, F, name, x, y) -> true   what a key of a clip lets go;  each(e, F) every tick;  init, die, draw(ctx, e, sx, sy, F)
//   size(e) -> [half width, height]  what it touches him with, if not its kind's w and h;  low(e) true: a flying kind that lies on the floor now
//   shell(e, F) true: killed now it leaves no body (a cocoon)
//   poise            the share of its life that blows must take before one shakes it, twice that in a move (a heavy one always does)
//   steady(e)        true: a blow that lands does not shake it now;  open(e, a) true: this blow goes through its guard though it is light
//   guard: { odds, r, cd: [lo, hi], hold }   swung at from r px in front it may guard; the clip is `guard`, a turned blow plays `jolt`
// A guard is held on its own clock and turns ONE light blow from the front; a heavy one, a mace, and any fire, frost or holy light go
// through it, and so does whatever comes from behind.
// A clip may carry tell: [key, kind, ticks, tip], go: { key: px a tick }, sfx: { key: name }. A pure module: F is the core's helpers.
export { glow } from '../_dead.js';   // the light a thing carries with it: one a foe, moved, never laid anew
export const FREE = { idle: 1, walk: 1 };
export const sgn = (v) => (v < 0 ? -1 : 1);
export const goes = (a) => a.cls === 'heavy' || !!a.el || /crush|mace/.test(`${a.cls} ${a.kind}`);
const sized = (e, a) => (e.suf ? a + e.suf : a);   // a kind of several sizes has its clips by size (e.suf behind each name: idle2)
export function play(e, F, anim, state = anim) { F.anim(e, sized(e, anim), true); e.state = state; e.fi = -1; e.hd = false; e.tm = 0; }
export function rest(e, F, cd) { F.anim(e, sized(e, 'idle')); e.state = 'idle'; e.fi = F.frame(e); e.hd = false; F.releaseToken(e); if (cd !== undefined) e.cd = cd; }
// again: the rest a NEW move takes from the moment it begins, so that a blow which breaks it off has bought him that time
export function begin(e, F, anim, kind = 'melee', ttl = 150, again = 0, state = anim) { if (!F.claimToken(e, 1, ttl, kind)) { e.cd = F.irnd(14, 26); return false; } F.face(e); play(e, F, anim, state); if (again) e.ncd = again; return true; }
export const set = (kind, name, n) => Array.from({ length: n }, (_, i) => `rd_${kind}_s_${name}_${i}`);   // the frames of a missile
export const ahead = (e, F) => sgn(F.dx(e)) === e.face;
export const slow = (e, F, k = 0.8) => { e.vx *= k; e.vy *= k; };   // it stops where it is
// hover at a point beside him (dx off on the side it is on, up above his feet), bobbing
export function hover(e, F, dx, up, a = 0.05, m = 1.2, face = true) { const p = F.p, s = sgn(e.x - p.x); F.fly(e, p.x + s * dx, p.y - up + Math.sin(e.t * 0.05) * 4, a, m); const w = Math.abs(e.vx) > 0.6 ? 'walk' : 'idle'; if (e.anim !== w) F.anim(e, w); if (face) F.face(e); }
// how far off him, up to R, a ghost may stand on side s without a wall or a shut gate between them: it goes through them, his blade does not
export const reach = (F, s, R, up = 20) => { let r = 16; while (r < R && !F.solid(F.p.x + s * (r + 10), F.p.y - up)) r += 6; return Math.min(r, R); };
export const puff = (e, F, frames, x, y, o = {}) => F.shoot(e, { x, y, r: -99, dmg: 0, ghost: true, pierce: true, frames, dur: 4, life: frames.length * (o.dur || 4) - 1, ...o });
function run(e, F, B) {
  const an = F.an(e); if (!an) return; const i = F.frame(e), n = an.frames.length;
  if (i !== e.fi) { let j = e.byWay && FREE[e.state] && (i + 1) % n === e.fi ? (i - 1 + n) % n : e.fi;   // (backing off, its walk runs backwards: a key at a time, not once round)
    for (let k = 0; k < n && j !== i; k++) { if (++j >= n) { if (!an.loop) break; j = 0; }
      const t = an.tell; if (t && t[0] === j && !e.dying) F.telegraph(e, t[1], t[2], { hold: false, tip: t[3], socket: true });
      const s = an.sfx && an.sfx[j]; if (s && F.seen(e, 20)) F.sfx(s);
      const v = an.ev && an.ev[j], p = an.pt && an.pt[j]; if (v && B.ev) B.ev(e, F, v, e.x + e.face * (p ? p[0] : 0), e.y + (p ? p[1] : -20)); }
    e.fi = i; }
  const g = an.go && an.go[i]; if (g && F.step(e, e.face * g)) e.bump = 1;
  if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i], Math.ceil(F.st(e).atk * (an.dmg || 1)))) e.hd = true;
}
function boxes(e, F, B) {
  Object.defineProperty(e, 'box', { configurable: true, set() {}, get() { if (e.dying) return null; const an = F.an(e), b = an && an.body && an.body[F.frame(e)]; if (!b) return null; const up = b[1] > -20 && b[1] + b[3] > -3 && (F.st(e).fly ? B.low && B.low(e) : e.ground !== false) ? b[1] + 20 : 0;   // on the floor it is never lower than his low slash comes down to
    return [e.face > 0 ? e.x + b[0] : e.x - b[0] - b[2], e.y + b[1] - up, b[2], b[3] + up]; } });
  Object.defineProperty(e, 'tbox', { configurable: true, set() {}, get() { const s = F.st(e), [w, h] = B.size ? B.size(e) : [s.w, s.h]; return [e.x - w, e.y - h, w * 2, h]; } });
}
export const own = (kind, B, stats = {}, more = {}) => ({
  kind, stats: { drill: 1, ...stats }, ...more,
  init(e, F) { e.byWay = true; boxes(e, F, B); e.cd = F.irnd(30, 80); e.ncd = F.irnd(180, 380); e.gcd = F.irnd(40, 120); e.kb = 0; rest(e, F); if (B.init) B.init(e, F); },
  think(e, F) {
    if (!F.an(e)) return; const air = F.st(e).fly; e.tm = (e.tm || 0) + 1; e.hs = 0;
    for (const c of ['ncd', 'gcd', 'cornered']) if (e[c] > 0) e[c]--;
    if (e.kb) { if (air) { e.vx = e.kb; e.vy *= 0.8; F.move(e); } else F.step(e, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (B.each) B.each(e, F); run(e, F, B); const s = e.state;
    if (s === 'hurt' || s === 'jolt') { if (F.done(e)) rest(e, F); return; }
    if (s === 'guard') { if (air) slow(e, F); if (F.done(e)) rest(e, F, Math.min(e.cd, 16)); return; }
    if (FREE[s]) {
      if (F.p.dead || !F.aware(e)) { if (e.anim !== sized(e, 'idle')) rest(e, F); if (air) slow(e, F, 0.9); return; }
      const a = F.p.atk, g = B.guard; if (g && a && a !== e.sawA && e.gcd <= 0 && (air || e.ground) && Math.abs(F.dx(e)) < g.r && Math.abs(F.dy(e)) < 60 && (!B.may || B.may(e, F))) { e.sawA = a; if (Math.random() < g.odds) { F.face(e); F.releaseToken(e); play(e, F, 'guard'); e.gcd = F.irnd(...(g.cd || [220, 320])); return; } }
      e.cd--; B.free(e, F); return;
    }
    if (B[s]) { B[s](e, F); return; } if (air) slow(e, F); if (F.done(e)) rest(e, F);
  },
  hit(e, dmg, a, F) {
    a = a || {}; if (B.hit) { const r = B.hit(e, dmg, a, F); if (r !== undefined) return r; }
    if (e.state === 'guard' && ahead(e, F) && !goes(a) && !(B.open && B.open(e, a))) { play(e, F, 'jolt'); e.kb = sgn(e.x - F.p.x) * 1.7; F.sfx(B.knell || B.ring || 'knock'); return false; }
    if (e.hp - dmg <= 0 || (B.steady && B.steady(e, a))) return true;
    if (B.poise && e.state !== 'guard' && e.state !== 'jolt' && a.cls !== 'heavy') { e.pz = (e.pz || 0) + dmg; if (e.pz < e.hpMax * B.poise * (FREE[e.state] ? 1 : 2)) return true; e.pz = 0; }   // a scratch does not shake it, and at its blow already, twice as much is needed
    e.tg = null; F.releaseToken(e); if (B.shaken) B.shaken(e, F); play(e, F, 'hurt'); e.kb = sgn(e.x - F.p.x) * (a.cls === 'heavy' ? 2.4 : 1.2); e.cd = Math.max(e.cd, 14); return true;
  },
  die(e, F) { if (B.shell && B.shell(e, F)) { F.releaseToken(e); return false; } F.releaseToken(e); e.tg = null; e.untargetable = false; e.vx = e.kb = 0; e.vy = F.st(e).fly ? 0 : e.vy; play(e, F, 'death'); F.sfx(B.fell || 'thud'); if (B.die) B.die(e, F); return true; },
  // whatever it was, it comes down to the floor to lie there
  dieThink(e, F) { run(e, F, B); const f = F.floorAt(e.x, e.y - 3, e.y + Math.max(1, e.vy) + 1); if (f !== null && e.vy >= 0) { if (e.vy > 2 && F.seen(e, 20)) { F.sfx(B.lands || 'thud'); const w = B.wide || 13; F.spawnFx('dust', e.x - w, f); F.spawnFx('dust', e.x + w, f); } e.y = f; e.vy = 0; e.lain = 1; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; if (e.at > 12 && !e.lain && !e.fell) e.at--; if (e.t > 9e5) e.fell = 1; } if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { if (B.under) B.under(ctx, e, sx, sy, F); F.drawAnim(ctx, e, sx, sy); if (B.draw) B.draw(ctx, e, sx, sy, F); },
});
