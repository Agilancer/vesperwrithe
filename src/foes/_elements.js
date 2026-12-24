// Behaviour shared by the families of the elements and the deep (deep, drakes, demons, frost, sky). Pure like a family
// module: it imports nothing and gets every engine helper through F, so the castle builder can read the kinds in node.
//
// Conventions the five families keep:
//   e.state   'idle' 'move' 'attack' (or a kind's own) 'hurt';  play(e, F, anim) starts an animation from its first frame
//   an.hit    the frame(s) of an attack where the blow lands or the missile leaves; an.at where it leaves from (feet-relative,
//             facing right); an.box the blow's box [forward, up, w, h] (both baked into the atlas meta by the painters)
//   kind.shots { name: { n: frames, angles: true | false, dur } }: missiles baked as <kind>~<name><angle>_<frame>; angled ones
//             are drawn at nine angles from straight up to straight down and mirrored for the other half
export const play = (e, F, name) => { F.anim(e, name, true); e.fired = 0; };
export const go = (e, F, state, anim = state) => { e.state = state; e.st0 = e.t; play(e, F, anim); };
export const since = (e) => e.t - (e.st0 || 0);
const hitsOf = (an) => (an && an.hit !== undefined ? (Array.isArray(an.hit) ? an.hit : [an.hit]) : null);
// the hit frame just reached this tick (first time only): its number among the hit frames, else -1
export function once(e, F) {
  const hs = hitsOf(F.an(e)); if (!hs) return -1; const i = F.frame(e), j = hs.indexOf(i); if (j < 0 || (e.fired & (1 << i))) return -1;
  e.fired |= 1 << i; return j;
}
export const active = (e, F) => { const hs = hitsOf(F.an(e)); return !!hs && hs.includes(F.frame(e)); };
// where a missile leaves this frame, in the world
export function from(e, F, j = 0) {
  const an = F.an(e); let a = an && an.at; if (a && Array.isArray(a[0])) a = a[Math.min(j, a.length - 1)];
  return a ? [e.x + e.face * a[0], e.y + a[1]] : [e.x + e.face * 8, e.y - F.st(e).h * 0.6];
}
// the blow of an attack, every tick its active frames are showing (his invulnerability spaces the hurt out)
export function blow(e, F, dmg) { const an = F.an(e); if (an && an.box && active(e, F)) return F.strike(e, an.box, dmg); return false; }
export const speedOf = (e, F, d = 0.6) => { const an = F.an(e); return (an && an.speed) || d; };

// ---------------------------------------------------------------- missiles
const SHOTS = new Map(), HALFN = 9;
function framesOf(kind, name, spec) {
  const key = kind + '~' + name; let L = SHOTS.get(key); if (L) return L;
  L = []; for (let a = 0; a < (spec.angles ? HALFN : 1); a++) { const row = []; for (let f = 0; f < (spec.n || 1); f++) row.push(`${kind}~${name}${a}_${f}`); L.push(row); }
  SHOTS.set(key, L); return L;
}
// set an angled missile's frames from the way it is flying
export function aim(s) { const L = s.angles; if (!L) return; const a = (Math.atan2(s.vy, Math.abs(s.vx) || 0.0001) * 180) / Math.PI; s.frames = L[Math.max(0, Math.min(HALFN - 1, Math.round((a + 90) / 22.5)))]; s.flip = s.vx < 0; }
// a missile of the kind's own: o as F.shoot (x, y, vx, vy, g, r, dmg, life, stick, bounce, parry, home, ghost, think, onEnd)
export function missile(e, F, name, o) {
  const spec = F.st(e).shots[name], L = framesOf(e.kind, name, spec), s = F.shoot(e, { dur: spec.dur || 4, frames: L[0], flip: e.face < 0, ...o });
  if (spec.angles) { s.angles = L; const th = o.think; s.think = (q, FF) => { if (!q.stuck) aim(q); if (th) th(q, FF); }; aim(s); }
  return s;
}
// the vertical speed that carries a missile thrown at horizontal speed vx onto a point dx, dy away under gravity g
export function lob(dx, dy, vx, g) { const t = Math.max(8, Math.abs(dx / (vx || 1))); return (dy - 0.5 * g * t * t) / t; }
// a straight shot at him (or at a point) at speed v: [vx, vy]
export function at(e, F, x, y, v, tx = F.p.x, ty = F.p.y - 30) { const d = Math.hypot(tx - x, ty - y) || 1; return [((tx - x) / d) * v, ((ty - y) / d) * v]; }
// something that shows where it is but only hurts while `live` says so (a geyser, a strike from above): drawn at gx, gy
export function warned(e, F, name, gx, gy, o = {}) {
  const spec = F.st(e).shots[name], L = framesOf(e.kind, name, spec), dur = spec.dur || 4, n = spec.n || 1, live = o.live || [Math.floor(n / 2), n - 1];
  const s = F.shoot(e, { x: gx, y: -150, ghost: true, pierce: true, life: dur * n - 1, r: o.r || 10, frames: L[0], dur, gx, gy }); if (o.dmg !== undefined) s.dmg = o.dmg;
  s.think = (q) => { const f = Math.floor(q.t / dur); if (f >= live[0] && f <= live[1]) { q.x = q.gx; q.y = q.gy - (o.up ?? 20); } else { q.x = q.gx; q.y = -150; } };
  s.draw = (ctx, q, sx, sy, FF) => { const cx = q.x - sx, cy = q.y - sy, f = Math.min(n - 1, Math.floor(q.t / dur)); FF.drawFrame(ctx, q, L[0][f], q.gx - cx, q.gy - cy, !!o.flip, null); };
  return s;
}

// a picture that only shows (a beam, a flash): drawn at x, y through its frames and harming nothing (its hitbox is parked
// above the room). o.flip mirrors it; o.len (px ahead of x the way it faces) clips it, and may be changed as it plays
export function show(e, F, name, x, y, o = {}) {
  const spec = F.st(e).shots[name], L = framesOf(e.kind, name, spec), dur = spec.dur || 4, n = spec.n || 1, flip = !!o.flip;
  const s = F.shoot(e, { x, y: -150, ghost: true, pierce: true, dmg: 0, life: o.life ?? dur * n, r: 1, frames: L[0], dur, gx: x, gy: y }); s.dmg = 0; s.len = o.len;
  s.think = (q) => { q.x = q.gx; q.y = -150; };
  s.draw = (ctx, q, sx, sy, FF) => {
    const X = q.gx - (q.x - sx), Y = q.gy - (q.y - sy), f = Math.floor(q.t / dur) % n;
    if (q.len === undefined) { FF.drawFrame(ctx, q, L[0][f], X, Y, flip, null); return; }
    ctx.save(); ctx.beginPath(); ctx.rect(flip ? X - q.len : X - 8, Y - 40, q.len + 8, 80); ctx.clip(); FF.drawFrame(ctx, q, L[0][f], X, Y, flip, null); ctx.restore();
  };
  return s;
}

// ---------------------------------------------------------------- moving
export function toward(e, F, sp, stop = 0) { F.face(e); if (Math.abs(F.dx(e)) <= stop) return false; return F.walk(e, sp ?? speedOf(e, F)); }
// backs off from him: still facing him if it was, so its walk plays backward; either way at the pace it really moves
// (the feet keep their place on the floor instead of skating under a clip walked at another speed)
export function away(e, F, sp) {
  const f = e.face, dir = -Math.sign(F.dx(e) || 1), s = sp ?? speedOf(e, F); e.face = dir; const m = F.walk(e, s); e.face = f;
  paced(e, F, m ? (f === dir ? s : -s) : 0);
  return m;
}
// run a looping walk by `sp` px of ground a tick, backward when negative (the runtime has already stepped its clock one
// tick forward)
function paced(e, F, sp) {
  const an = F.an(e); if (!an || !an.loop || !an.speed) return;
  const len = typeof an.dur === 'number' ? an.dur * an.frames.length : an.dur.reduce((a, b) => a + b, 0);
  e.at = (((e.at - 1 + sp / an.speed) % len) + len) % len;
}
// pace back and forth, turning at walls and edges
export function pace(e, F, sp) { if (!F.walk(e, sp ?? speedOf(e, F))) e.face = -e.face; }
export const near = (e, F, dx, dy = 40) => Math.abs(F.dx(e)) < dx && Math.abs(F.dy(e)) < dy;
// hang in the air near a point, bobbing
export function hover(e, F, tx, ty, a = 0.07, m = 1.3) { F.fly(e, tx, ty + Math.sin(e.t * 0.06) * 6, a, m); }
export function brake(e, k = 0.9) { e.vx *= k; e.vy *= k; }

// ---------------------------------------------------------------- the life cycle every kind shares
// guard(e, a): true when this blow glances off (a shell, a raised shield, a body of stone shut away)
export function onHit(e, dmg, a, F, o = {}) {
  if (o.guard && o.guard(e, a)) return false;
  if (e.hp - dmg > 0 && !(o.stagger === false) && !(o.armoured && (e.state === 'attack' || e.state === o.busy))) { const n = o.hurt ? o.hurt(e) : 'hurt'; if (n) { e.state = 'hurt'; e.st0 = e.t; play(e, F, n); } }
}
export function onDie(e, F, anim = 'death') { e.state = 'death'; play(e, F, anim); e.vx = 0; e.hang = false; return true; }
// a body falls to the floor while it plays out its death (fliers drop out of the air), then it is gone
export function dying(e, F) {
  const st = F.st(e);
  if (!e.ground) { e.vy = Math.min(5, (e.vy || 0) + 0.22); const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null && e.vy >= 0) { e.y = f; e.vy = 0; e.ground = true; } else { e.y += e.vy; if (e.vx && !F.wallAt(e.x + e.vx, e.y, st.w, Math.min(30, st.h))) e.x += e.vx; e.vx *= 0.95; } }
  if (e.y > F.G.rh + 60 || F.done(e)) F.gone(e);
}
// back to the kind's resting state once a hurt has played out
export const recovered = (e, F) => e.state === 'hurt' && (F.done(e) || since(e) > 30);

// a family module made of kinds that each carry their own brain:
//   kind.init(e, F), kind.think(e, F), kind.hit(e, dmg, a, F) (false: glanced off), kind.die(e, F) (an anim name), kind.dieThink
export function family(id, name, kinds) {
  return {
    id, name, kinds,
    init(e, F) { const K = F.st(e); e.state = 'idle'; e.st0 = 0; e.cd = Math.round(F.rnd(40, 90)); if (e.spawned === 'ceiling') e.hang = true; play(e, F, K.first || 'idle'); if (K.init) K.init(e, F); },
    think(e, F) { const K = F.st(e); if (!F.an(e) && e.anim) return; if (e.cd > 0) e.cd--; if (recovered(e, F)) { e.state = 'idle'; play(e, F, K.rest || 'idle'); } if (e.state !== 'hurt') K.think(e, F); else if (K.hurtThink) K.hurtThink(e, F); },
    hit(e, dmg, a, F) { const K = F.st(e); if (K.hit) return K.hit(e, dmg, a, F); return onHit(e, dmg, a, F, { armoured: K.armour }); },
    die(e, F) { const K = F.st(e); const n = K.die ? K.die(e, F) : 'death'; return onDie(e, F, n || 'death'); },
    dieThink(e, F) { const K = F.st(e); if (K.dieThink) K.dieThink(e, F); dying(e, F); },
  };
}
// is a blow coming at its face? (the blow is struck from p.x, the side it is facing)
export const fromFront = (e, F) => Math.sign(F.p.x - e.x) === e.face;
