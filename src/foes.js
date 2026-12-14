// Every foe that is not one of the risen dead, and every boss: families of kinds in src/foes/<family>.js (atlas
// foe_<family>, painted by tools/art/foes/<family>.mjs) and one boss per area in src/bosses/<area>.js (atlas
// boss_<area>, painted by tools/art/bosses/<area>.mjs). This core spawns them, scales them with depth, takes their
// hits, deals their blows, flies their missiles and draws them. A family module adds only how its kinds behave.
//
// FAMILY MODULE (src/foes/<family>.js):
//   export default {
//     id: 'bones', name: 'The Bone Host',            // its atlas is 'foe_' + id unless `atlas` is given
//     kinds: { bonesoldier: { name, areas: ['cloister', ...], hp, atk, def, xp, gold: [lo, hi], w, h, spawn, ... } },
//     init(e, F)                  once, when it appears (states, timers)
//     think(e, F)                 every tick it is alive, awake and not reeling from a blow
//     draw(ctx, e, sx, sy, F)     optional: the default draws e.anim of its kind (F.drawAnim)
//     die(e, F)                   optional: return true to stay and play out a death (set e.anim) until F.gone(e)
//   }
// A kind: unique id across every family. Stats are for depth 0 (the cloister; a Gravewalker there is hp 14, atk 7,
// xp 6); the core multiplies hp by (1 + 0.55 lv), atk by (1 + 0.24 lv), xp by (1 + 0.7 lv), gold by (1 + 0.4 lv),
// lv being the depth of the room it appears in (0 cloister .. 17 the spire; road and hall are 0).
//   w, h      half width and height of its body box, feet (or the bottom of a flier) at e.y
//   fly       true: no gravity (it moves itself);  ghost: true: walls do not stop it
//   spawn     'edge' walks in from beyond the screen along the floor | 'air' flies in from beyond the screen |
//             'wave' crosses the screen at his height in a wave (and keeps coming) | 'ceiling' hangs from the vault
//             above him until it drops | 'earth' claws up out of the ground (only where the ground is earth) |
//             'place' set in the room by the castle builder, never by a spawn zone
//   weak / resist   blow classes ('slash','crush','heavy','thrust','stab','whip','throw','shoot') and spell elements
//             ('fire','ice','storm','holy','dark','blood','wind','earth'): 1.5x / 0.5x.  immune: the same, 0x
//   armour    true: not knocked back by blows (it still flashes);  touch: contact damage as a fraction of atk (0.6)
//   rare      0..1 how seldom a zone picks it (default 0)
// Art meta: ART.atlases[atlas].kinds[kind][anim] = { frames: [...], dur: n | [...], loop } (as the risen dead's).
import { G, WEAPONS, rnd, irnd, clamp, overlap, pickOf } from './state.js';
import { ART, draw, animAt, animLen, twoTone, need } from './assets.js';
import { TILE } from './rooms.js';
import { floorAt, wallAt, solid, treadDy, sleeping } from './world.js';
import { hbox, attackBox, atkPower, hurtPlayer, gainXp } from './player.js';
import { spawnFx, number, impact, debris, blood } from './fx.js';
import { sfx } from './audio.js';
import { stat, gift, loot, onKill } from './magic.js';
import { FAMILIES, KINDS } from './foes/index.js';
import { BOSSES } from './bosses/index.js';
import { slabCatch } from './spellfx.js';

export { KINDS, BOSSES };
const famOf = (e) => (e.boss ? BOSSES[e.area] : FAMILIES[e.fam]);
export const atlasOf = (fam) => fam.atlas || (fam.boss ? 'boss_' + fam.area : 'foe_' + fam.id);
const kindOf = (e) => (e.boss ? BOSSES[e.area] : KINDS[e.kind]);
// a kind's numbers at a depth
const scaled = new Map();
export function fst(e) {
  const k = (e.boss ? '!' + e.area : e.kind) + ':' + (e.lv || 0); let st = scaled.get(k); if (st) return st; const b = kindOf(e), lv = e.lv || 0, hb = e.boss ? 0.6 : 0.55;
  st = { ...b, hp: Math.round(b.hp * (1 + hb * lv)), atk: Math.round(b.atk * (1 + 0.24 * lv)), xp: Math.round((b.xp || 5) * (1 + 0.7 * lv)), gold: (b.gold || [0, 3]).map((g) => Math.round(g * (1 + 0.4 * lv))), w: b.w || 8, h: b.h || 40 };
  scaled.set(k, st); return st;
}
export const box = (e) => { const st = fst(e); return e.box || [e.x - st.w, e.y - st.h, st.w * 2, st.h]; };

// ---------------------------------------------------------------- the helpers a family works with
export const F = {
  G, TILE, rnd, irnd, clamp, pickOf, overlap, floorAt, wallAt, solid, sfx, spawnFx, debris, blood, number,
  get p() { return G.player; },
  atkBox: () => attackBox(G.player),   // core: where his blade is this tick ([x, y, w, h] or null), for things a boss sets in its arena that he can break
  st: (e) => fst(e),
  dx: (e) => G.player.x - e.x, dy: (e) => G.player.y - e.y,
  dist: (e) => Math.hypot(G.player.x - e.x, G.player.y - e.y),
  face: (e) => { const d = G.player.x - e.x; if (Math.abs(d) > 2) e.face = Math.sign(d); },
  seen: (e, m = 0) => e.x > G.cam.x - m && e.x < G.cam.x + G.ww + m && e.y > G.cam.y - m && e.y - fst(e).h < G.cam.y + G.wh + m,
  // animation: set (restarts only when it changes), the frame index, finished?
  anim: (e, name, restart = false) => { if (e.anim !== name || restart) { e.anim = name; e.at = 0; } },
  an: (e) => { const A = ART.atlases[e.atlas]; return A && A.kinds && A.kinds[e.kind] && A.kinds[e.kind][e.anim]; },
  frame: (e) => { const an = F.an(e); return an ? animAt(an, e.at)[0] : 0; },
  done: (e) => { const an = F.an(e); return !an || e.at >= animLen(an); },
  len: (e, name) => { const A = ART.atlases[e.atlas], an = A && A.kinds && A.kinds[e.kind] && A.kinds[e.kind][name]; return an ? animLen(an) : 30; },
  // ground: walk a step if the way is clear (no wall, and ground ahead unless it may drop); true if it moved
  walk(e, sp, mayDrop = false) { const k = F.step(e, e.face * sp, mayDrop); return k === 0; },
  // one step along the ground by dx: 0 it moved, 1 a wall (or the room's end), 2 the ground ends. Footing for every
  // family: a kerb or a step of one tile is walked up, a bank of two rows is walked down, and a wide body is tested at
  // its middle, so nothing hangs on a root, a tread or the lip of a slope. Only a wall over 20 px or a real drop stops it.
  step(e, dx, mayDrop = false) {
    if (!dx) return 0; const st = fst(e), nx = e.x + dx, s = Math.sign(dx), hw = Math.min(st.w, 8);
    if (nx < st.w + 2 || nx > G.rw - st.w - 2 || wallAt(nx, e.y, hw, Math.min(40, st.h), 20)) return 1;
    if (!mayDrop && e.ground && floorAt(nx + s * hw, e.y - 20, e.y + 36) === null) return 2;
    e.x = nx; if (e.ground) { const f = floorAt(e.x, e.y - 20, e.y + 12); if (f !== null) e.y = f; else e.ground = false; } return 0;
  },
  // a jump: up, and along by its own vx while airborne (fall() moves it)
  jump: (e, vy, vx = 0) => { e.vy = -vy; e.vx = vx; e.ground = false; },
  // the air: steer toward (tx, ty) at accel a, speed capped at m (ghosts pass walls; others slide along them)
  fly(e, tx, ty, a = 0.08, m = 1.6) {
    const d = Math.hypot(tx - e.x, ty - e.y) || 1; e.vx = clamp(e.vx + ((tx - e.x) / d) * a, -m, m); e.vy = clamp(e.vy + ((ty - e.y) / d) * a, -m, m); F.move(e);
  },
  move(e) { const st = fst(e); if (st.ghost) { e.x += e.vx; e.y += e.vy; return; }
    if (!solid(e.x + e.vx + Math.sign(e.vx) * st.w, e.y - st.h / 2)) e.x += e.vx; else e.vx = -e.vx * 0.3;
    if (!solid(e.x, e.y + e.vy - (e.vy < 0 ? st.h : 0))) e.y += e.vy; else e.vy = -e.vy * 0.3; },
  // a blow: box [forward, up, w, h] from its feet, facing its way; hurts him if it touches. Returns true on a hit.
  strike(e, b, dmg) { const x = e.face > 0 ? e.x + b[0] : e.x - b[0] - b[2]; if (!G.player.dead && overlap(hbox(G.player), [x, e.y + b[1], b[2], b[3]])) { hurtPlayer(dmg ?? fst(e).atk, e.x); return true; } return false; },
  hurt: (dmg, fromX) => hurtPlayer(dmg, fromX),
  // a missile. o: x, y, vx, vy, g (gravity), life, dmg, r (radius), atlas + frames (names) + dur, flip, ghost (passes
  // walls), bounce (on floors, times), stick (stays where it lands, ticks), parry (his weapon knocks it out of the air),
  // spin (frames advance with time), home (turn rate toward him), think(s, F) per tick, onEnd(s, F) when it ends
  shoot(e, o) { const s = { t: 0, life: 180, dmg: fst(e).atk, r: 5, g: 0, vx: 0, vy: 0, atlas: e.atlas, dur: 4, from: e, ...o }; (G.foeShots || (G.foeShots = [])).push(s); return s; },
  // another foe of any family (a boss calling its adds): returns it
  spawn(kind, x, y, o = {}) { if (!KINDS[kind]) return null; const e = makeFoe(kind, x, y, o.lv ?? 0, o.zone || null, o); return e; },
  gone: (e) => { e.dead = true; },
  shake: (n) => { G.shake = Math.max(G.shake, n); },
  freeze: (n) => { G.freeze = Math.max(G.freeze, n); },
  light: (x, y, o = {}) => G.lights.push({ x, y, cy: y, ...o }),
  drawAnim(ctx, e, sx, sy, name = e.anim, tint) { const A = ART.atlases[e.atlas], an = A && A.kinds && A.kinds[e.kind] && A.kinds[e.kind][name]; if (!an) return; const [i] = animAt(an, e.at); draw(ctx, e.atlas, an.frames[i], sx, sy, e.face < 0, tint === undefined ? flashOf(e) : tint); },
  drawFrame: (ctx, e, name, sx, sy, flip = e.face < 0, tint) => draw(ctx, e.atlas, name, sx, sy, flip, tint === undefined ? flashOf(e) : tint),
};
const flashOf = (e) => (e.flash > 3 ? 'hit1' : e.flash ? 'hit2' : null);

// ---------------------------------------------------------------- appearing
export function makeFoe(kind, x, y, lv, zone, o = {}) {
  const fam = FAMILIES[KINDS[kind].family], e = { fam: fam.id, kind, atlas: atlasOf(fam), lv, zone, x, y, vx: 0, vy: 0, face: x < G.player.x ? 1 : -1, state: 'idle', anim: 'idle', at: 0, flash: 0, cd: irnd(30, 70), ground: false, t: 0, ...o };
  e.hp = e.hpMax = fst(e).hp; need(e.atlas); if (fam.init) fam.init(e, F); G.enemies.push(e); return e;
}
// a zone asks for one of its kinds: true if one came
export function spawnFoe(zone, kind) {
  const K = KINDS[kind], fam = FAMILIES[K.family]; if (!need(atlasOf(fam))) return false;
  const p = G.player, side = Math.random() < 0.62 ? p.face : -p.face, sp = K.spawn || 'edge', L = G.cam.x - 24, R = G.cam.x + G.ww + 24;
  if (sp === 'place') return false;
  for (const sd of [side, -side]) {
    let x = sd > 0 ? R : L, y;
    if (sp === 'edge' || sp === 'earth') {
      if (sp === 'earth') { if (zone.from === 'edge') return false; x = clamp(p.x + sd * rnd(50, 150), zone.x0 + 12, zone.x1 - 12); if (Math.abs(x - p.x) < 40) continue; }
      else if (x <= zone.x0 + 8 || x >= zone.x1 - 8) { x = sd > 0 ? zone.x1 - 10 : zone.x0 + 10; if (Math.abs(x - p.x) < 170) continue; }
      y = floorAt(x, zone.y - 20, zone.y + 20, false); if (y === null) continue;
    } else if (sp === 'air' || sp === 'wave') {
      y = sp === 'wave' ? p.y - rnd(24, 56) : zone.y - rnd(50, 150); if (y < 24 || solid(x, y)) continue;
    } else if (sp === 'ceiling') {
      x = clamp(p.x + sd * rnd(60, 170), zone.x0 + 12, zone.x1 - 12); let c = null; for (let yy = zone.y - 40; yy > zone.y - 360 && yy > 0; yy -= 4) if (solid(x, yy)) { c = yy + 4; break; }
      if (c === null) continue; y = c + K.h;
    }
    if (G.enemies.some((o) => Math.abs(o.x - x) < 20 && Math.abs(o.y - y) < 30)) continue;
    const e = makeFoe(kind, x, y, zone.lv || 0, zone, { spawned: sp });
    if (sp === 'earth') { spawnFx('mound', x, y + 1, { front: true }); sfx('rise'); }
    return true;
  }
  return false;
}
// things the castle builder set in a room: { type: 'foe', kind, x, y }
export function placeFoe(o, lv) { if (!KINDS[o.kind]) return null; need(atlasOf(FAMILIES[KINDS[o.kind].family])); return makeFoe(o.kind, o.x, o.y, lv, null, { placed: true, ...(o.opt || {}) }); }   // opt: what its family reads (a lycan's perch)
// the boss of an area: asleep until the arena shuts (or he walks into its field, for the road and the hall)
export function spawnBoss(area, x, y, lv) {
  const B = BOSSES[area]; if (!B || !B.think) return null; need(atlasOf(B));
  const e = { boss: true, area, fam: 'boss', kind: B.id, name: B.name, atlas: atlasOf(B), lv, x, y, vx: 0, vy: 0, face: -1, state: 'idle', anim: 'idle', at: 0, flash: 0, cd: 60, ground: false, t: 0, asleep: true, zone: null };
  e.hp = e.hpMax = fst(e).hp; e.tall = B.tall || fst(e).h + 30; if (B.init) B.init(e, F); G.enemies.push(e); return e;
}

// ---------------------------------------------------------------- being struck
const MULT = (K, tags) => { let m = 1; for (const t of tags) { if (!t) continue; if (K.immune && K.immune.includes(t)) return 0; if (K.weak && K.weak.includes(t)) m *= 1.5; if (K.resist && K.resist.includes(t)) m *= 0.5; } return m; };
// a: { cls, el, dmg, hits, soft, id, kind } ; p: where the blow came from ({ x, y, face })
export function hitFoe(e, a, p, onDown) {
  const st = fst(e), fam = famOf(e), crit = Math.random() * 100 < stat('lck') * 1.5 + gift('crit'), m =   // core: + gift('crit') (arms and harness)
    MULT(st, [a.cls, a.id && WEAPONS[a.id] ? WEAPONS[a.id].kind : a.kind, a.el]);
  const dmg = m === 0 ? 0 : Math.max(1, Math.round((((a.dmg ?? atkPower()) + irnd(0, 2)) * (crit ? 2 : 1) - (a.pierce ? 0 : st.def || 0)) * m));   // core: a.pierce (arms that go through armour)
  const dir = Math.sign(e.x - p.x) || p.face, b = box(e), hy = clamp(p.y - 30, b[1] + 6, b[1] + b[3] - 6);
  if (a.hits) a.hits.add(e); e.flash = 6;
  if (fam && fam.hit && fam.hit(e, dmg, a, F) === false) { impact(e.x - dir * 2, hy, 'stab', dir, false); sfx('deny'); return; }   // a guard, a shell, a parry
  e.hp -= dmg; if (a.onHit && dmg > 0) a.onHit(e, dmg, crit);   // core: the weapon's special (src/player.js)
  number(e.x, b[1] - 8, dmg || 'NO', crit ? '#ffd84a' : m > 1 ? '#ffb35a' : m < 1 ? '#8f98b5' : '#ffffff', crit);
  impact(e.x - dir * 2, hy, a.cls, dir, a.cls === 'heavy' || crit); if (st.bleeds !== false && !st.bloodless) blood(e.x, hy, a.cls === 'heavy' ? 10 : 5, dir, 1);
  if (!a.soft) { G.freeze = Math.max(G.freeze, a.cls === 'heavy' ? 6 : 3); G.shake = Math.max(G.shake, a.cls === 'heavy' ? 5 : 2); }
  if (e.hp <= 0) { kill(e, dir, onDown); return; }
  sfx(a.cls === 'heavy' ? 'squelch' : 'hit');
  if (!st.armour && !e.boss) { e.reel = st.reel ?? 10; e.vx = dir * (a.cls === 'heavy' ? 2.6 : 1.4); }
}
function kill(e, dir, onDown) {
  const st = fst(e), fam = famOf(e); e.hp = 0;
  if (e.zone) e.zone.alive--; G.save.kills++; gainXp(Math.round(st.xp * (1 + gift('xp') / 100))); onKill();
  const g = st.gold, gm = 1 + gift('gold') / 100, y = e.y - Math.min(30, st.h / 2);
  if (Math.random() < (e.boss ? 1 : 0.7)) for (let i = 0; i < (e.boss ? 8 : irnd(1, 3)); i++) drop('coin', e.x + rnd(-8, 8), y, { v: Math.round(irnd(g[0], g[1]) * gm) });
  if (Math.random() < 0.06) drop('vial', e.x, y);
  { const it = loot(e); if (it) drop('weapon', e.x, y, { item: it, vx: 0, vy: -3.2 }); }
  if (e.boss && onDown) onDown(e);
  if (fam && fam.die && fam.die(e, F)) { e.dying = true; e.state = 'death'; return; }
  e.dead = true; sfx('squelch'); const b = box(e); debris(e.x, b[1] + b[3] / 2, 10, st.bits || ['#2a2036', '#4c3e58', '#7a6c84', '#a89cac']); spawnFx('burst_big', e.x, b[1] + b[3] / 2);
}
let drop = () => {};
export const dropWith = (fn) => { drop = fn; };

// ---------------------------------------------------------------- every tick
export function updateFoes(onDown) {
  const p = G.player, ab = attackBox(p), pb = hbox(p);
  for (const e of G.enemies) {
    if (!e.fam || e.dead) continue;
    const fam = famOf(e); if (!fam) { e.dead = true; continue; }
    const st = fst(e); e.t++; if (e.flash > 0) e.flash--; e.at++;
    if (!ART.atlases[e.atlas]) need(e.atlas);
    if (e.asleep) {   // a boss in the open (road, hall) wakes when he walks into its ground; an arena's wakes when the portcullis falls
      const fb = e.boss && fam.field; if (fb && p.x > fb.x0 * TILE && p.x < fb.x1 * TILE && !p.dead) { e.asleep = false; e.at = 0; G.banner = { text: e.name.toUpperCase(), t: 0 }; sfx('door'); G.shake = Math.max(G.shake, 4); }
      continue;
    }
    if (!e.dying && sleeping(e, st.h / 2)) { e.at--; e.t--; continue; }   // out of the view: held as it stands
    if (e.dying) { if (fam.think && fam.dieThink) fam.dieThink(e, F); else if (F.done(e)) e.dead = true; continue; }
    if (ab && p.atk && !p.atk.hits.has(e) && overlap(ab, box(e))) { hitFoe(e, p.atk, p, onDown); if (e.dead || e.dying) continue; }
    if (e.stun > 0) { e.stun--; continue; } if (e.slow > 0 && (e.slow--, G.tick & 1)) continue;
    if (e.reel > 0) { e.reel--; if (!wallAt(e.x + e.vx, e.y, st.w, Math.min(30, st.h))) e.x += e.vx; e.vx *= 0.8; }
    else if (fam.think) fam.think(e, F);
    if (!st.fly && !e.hang) fall(e, st);
    if ((st.touch ?? 0.6) > 0 && !e.harmless && !p.dead && overlap(pb, box(e))) hurtPlayer(Math.ceil(st.atk * (st.touch ?? 0.6)), e.x);
    if (!e.boss && !e.placed && !e.slot && !e.scen && Math.abs(p.x - e.x) > 520) { e.dead = true; if (e.zone) e.zone.alive--; }
    if (e.slot && (e.x < -80 || e.x > G.rw + 80 || e.y < -240)) e.dead = true;   // flown out of the room
    if (e.y > G.rh + 80) { e.dead = true; if (e.zone) e.zone.alive--; }
  }
  updateShots(p, ab, pb);
}
// gravity and the floor, for everything that does not fly
function fall(e, st) {
  e.vy = Math.min(6, e.vy + 0.25);
  if (e.vx && !e.ground) { if (!wallAt(e.x + e.vx, e.y, st.w, Math.min(30, st.h))) e.x += e.vx; else e.vx = 0; }
  if (e.vy >= 0) { const f = floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { if (!e.ground && e.vy > 2) e.landed = true; e.y = f; e.vy = 0; e.ground = true; if (!e.reel) e.vx = 0; return; } }
  else if (solid(e.x, e.y - st.h + e.vy)) e.vy = 0;
  e.y += e.vy; e.ground = false;
}
function updateShots(p, ab, pb) {
  const S = G.foeShots; if (!S || !S.length) return;
  for (const s of S) {
    s.t++; if (s.think) s.think(s, F);
    if (s.home) { const a = Math.atan2(p.y - 30 - s.y, p.x - s.x), v = Math.hypot(s.vx, s.vy); s.vx += Math.cos(a) * s.home; s.vy += Math.sin(a) * s.home; const n = Math.hypot(s.vx, s.vy) || 1; s.vx *= v / n; s.vy *= v / n; }
    if (s.stuck) { if (--s.stuck <= 0) s.dead = true; } else { s.vy += s.g; s.x += s.vx; s.y += s.vy; }
    if (!s.ghost && !s.stuck && solid(s.x, s.y)) {
      if (s.bounce && s.vy > 0 && !solid(s.x, s.y - s.vy - 1)) { s.y -= s.vy; s.vy *= -0.55; s.bounce--; }
      else if (s.stick) { s.stuck = s.stick; s.x -= s.vx; s.y -= s.vy; } else s.dead = true;
    }
    if (!s.dead && !s.stuck && !s.ghost && slabCatch(s.x, s.y, s.r)) { s.dead = true; impact(s.x, s.y, 'stab', -Math.sign(s.vx) || 1, false); }
    if (!s.dead && !s.stuck && !p.dead && overlap(pb, [s.x - s.r, s.y - s.r, s.r * 2, s.r * 2])) { hurtPlayer(s.dmg, s.x - s.vx * 4); if (!s.pierce) s.dead = true; }
    if (!s.dead && s.parry && ab && p.atk && overlap(ab, [s.x - s.r, s.y - s.r, s.r * 2, s.r * 2])) { s.dead = true; impact(s.x, s.y, 'stab', p.face, false); sfx('hit'); }
    if (s.t > s.life || s.x < -60 || s.x > G.rw + 60 || s.y > G.rh + 60 || s.y < -200) s.dead = true;
    if (s.dead && s.onEnd) s.onEnd(s, F);
  }
  G.foeShots = S.filter((s) => !s.dead);
}

// ---------------------------------------------------------------- drawing
export function drawFoes(ctx, cx, cy) {
  for (const e of G.enemies) {
    if (!e.fam || e.dead || !ART.atlases[e.atlas]) continue;
    const fam = famOf(e); twoTone(e.atlas, 'hit1', '#ffffff', '#ff7a6a', 50); twoTone(e.atlas, 'hit2', '#ff7a6a', '#981020', 50);
    e.td = (e.td || 0) + ((e.ground && !e.boss && e.x === e.lx ? treadDy(e.x, e.y) : 0) - (e.td || 0)) * 0.25; e.lx = e.x; const ty = Math.round(e.td);   // as the hero: along the ramp while it moves, onto the tread when it stands   // on a stair, standing on the painted tread
    if (fam.draw) fam.draw(ctx, e, e.x - cx, e.y + ty - cy, F); else F.drawAnim(ctx, e, e.x - cx, e.y + ty - cy);
  }
}
export function drawFoeShots(ctx, cx, cy) {
  for (const s of G.foeShots || []) {
    if (s.draw) { s.draw(ctx, s, s.x - cx, s.y - cy, F); continue; }
    if (!s.frames || !ART.atlases[s.atlas]) { ctx.fillStyle = s.color || '#ff7a6a'; ctx.fillRect(Math.round(s.x - cx) - 2, Math.round(s.y - cy) - 2, 4, 4); continue; }
    const i = Math.floor(s.t / s.dur) % s.frames.length; draw(ctx, s.atlas, s.frames[i], s.x - cx, s.y - cy, !!s.flip);
  }
}
// the kinds that may walk an area's rooms (for the castle builder)
export const kindsFor = (area) => Object.keys(KINDS).filter((k) => (KINDS[k].areas || []).includes(area) && KINDS[k].spawn !== 'place');
