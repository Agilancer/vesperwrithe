// Shared moves for the dead and the haunted (bones, spectres, heads, gaol, mimics). Like a family module it imports
// nothing and takes every engine helper through F, so the castle builder can read the families in node.
// The art meta these read is written by tools/art/foes/_dead.mjs (Pack): per animation hit [first, last] + box (a
// blow's live frames), fire + at (a missile's release frame and mouth), adv (root motion per frame), blink (ticks at
// the end of a death to blink out over); per family _fx: missiles and puffs, by time or by heading (angles).

// play an animation from its first frame (only when it changes, unless asked)
export function play(e, F, name, again = false) { if (e.anim !== name || again) { F.anim(e, name, true); e.fi = -1; e.fired = 0; e.struck = false; } }
// root motion: when the frame turns over, the body moves by what the frame that ended carried (planted feet stay put).
// Without root motion it walks at sp. False when the way is shut.
export function stride(e, F, mayDrop = false, sp = 0.5) {
  const a = F.an(e), i = F.frame(e); if (!a || !a.adv) return F.walk(e, sp, mayDrop);
  if (i === e.fi) return true; const prev = e.fi; e.fi = i; return prev < 0 || !a.adv[prev] ? true : F.walk(e, a.adv[prev], mayDrop);
}
// walk backwards (still facing him) with root motion
export function backstep(e, F, mayDrop = false) { const f = e.face; e.face = -f; const ok = stride(e, F, mayDrop); e.face = f; return ok; }
// the blow: live on the frames its animation marks (hit: [first, last], and hit2 for a second cut) with its box
export function blow(e, F, dmg) {
  const a = F.an(e); if (!a || !a.hit) return false; const i = F.frame(e);
  if (a.hit2 && i > a.hit[1] && i < a.hit2[0]) e.struck = false;   // between the cuts: the second may land too
  const live = (i >= a.hit[0] && i <= a.hit[1]) || (a.hit2 && i >= a.hit2[0] && i <= a.hit2[1]); if (!live) return false;
  if (!e.struck && F.strike(e, a.box, dmg)) e.struck = true; return true;
}
// [x, y] once, on the frame an animation lets its missile go (fire: frame; at: the mouth, from the feet)
export function loosed(e, F) { const a = F.an(e); if (!a || a.fire === undefined || e.fired) return null; if (F.frame(e) < a.fire) return null; e.fired = 1; const o = a.at || [8, -30]; return [e.x + e.face * o[0], e.y + o[1]]; }
// the frame index an animation is on, -1 if it has none
export const fr = (e, F) => (F.an(e) ? F.frame(e) : -1);
// this family's missiles and puffs: { frames, dur, angles? }
export const fxOf = (atlas, F, name) => F.an({ atlas, kind: '_fx', anim: name });
// the velocity that carries a lob from (x, y) to (tx, ty) in t ticks under gravity g
export const lob = (x, y, tx, ty, t, g) => [(tx - x) / t, (ty - y - 0.5 * g * t * t) / t];
// a thing in flight drawn from the family's fx: by heading (angles) or turning over with time
export function missile(e, F, name, o) { const s = F.shoot(e, o); s.fx = name; s.draw = drawShot; return s; }
export function drawShot(ctx, s, sx, sy, F) {
  const m = fxOf(s.atlas, F, s.fx); if (!m) return; const n = m.frames.length;
  const i = m.angles ? ((Math.round((Math.atan2(s.vy, s.vx) / (Math.PI * 2)) * n) % n) + n) % n : s.once ? Math.min(n - 1, Math.floor(s.t / m.dur)) : Math.floor(s.t / m.dur) % n;
  if (s.blink && s.life - s.t < s.blink && (s.t >> 1) & 1) return;
  F.drawFrame(ctx, s, m.frames[i], sx, sy, !m.angles && (s.flipX ?? s.vx < 0), null);
}
// a puff that harms nothing: plays its frames once where it is
export function puffAt(e, F, name, x, y, o = {}) { const m = fxOf(e.atlas, F, name); if (!m) return null; return missile(e, F, name, { x, y, r: -99, dmg: 0, ghost: true, life: m.frames.length * m.dur - 1, once: true, ...o }); }
// the hurt: a blow that does not fell it makes it reel through its hurt animation (armoured kinds stand it)
export function reel(e, F) { if (F.st(e).armour || !hasAnim(e, F, 'hurt')) return; play(e, F, 'hurt', true); e.state = 'hurt'; }
export const hasAnim = (e, F, name) => !!F.an({ atlas: e.atlas, kind: e.kind, anim: name });
// is he within r across and not too far above or below
export const near = (e, F, r, up = 60) => Math.abs(F.dx(e)) < r && Math.abs(F.dy(e)) < up;
// is he in front of it (the way it faces)
export const ahead = (e, F) => Math.sign(F.dx(e)) === e.face;
// draw the current animation; a death blinks out over its last `blink` ticks
export function drawBlink(ctx, e, sx, sy, F) {
  if (e.dying) { const a = F.an(e), b = (a && a.blink) || 30; if (F.len(e, e.anim) - e.at < b && (e.at >> 2) & 1) return; }
  F.drawAnim(ctx, e, sx, sy);
}
// his body box, into a reused array
const PB = [0, 0, 0, 0];
export function pbox(F) { const p = F.p, h = p.state === 'slide' ? 22 : p.state === 'crouch' ? 34 : 54; PB[0] = p.x - 6; PB[1] = p.y - h; PB[2] = 12; PB[3] = h; return PB; }
// a ground-hugging walk toward a band of distance [lo, hi] from him: true while it walks
export function keepAt(e, F, lo, hi, walkAnim = 'walk', idleAnim = 'idle', mayDrop = false) {
  const ad = Math.abs(F.dx(e)), want = ad > hi ? 1 : ad < lo ? -1 : 0;
  if (!want) { play(e, F, idleAnim); return false; }
  play(e, F, walkAnim); const ok = want > 0 ? stride(e, F, mayDrop) : backstep(e, F, mayDrop); if (!ok) play(e, F, idleAnim); return ok;
}
// a common family body: think by kind, reel when struck and still standing, die into a death animation
export function family(id, name, K, AI, o = {}) {
  return {
    id, name, kinds: K,
    init(e, F) { e.state = 'idle'; e.fi = -1; play(e, F, 'idle'); e.cd = F.irnd(30, 80); if (AI[e.kind] && AI[e.kind].init) AI[e.kind].init(e, F); },
    think(e, F) { const ai = AI[e.kind]; if (!ai) return; if (e.state === 'hurt') { if (F.done(e)) { e.state = 'idle'; play(e, F, 'idle'); } return; } (ai.think || ai)(e, F); },
    hit(e, dmg, a, F) { const ai = AI[e.kind]; if (ai && ai.hit) { const r = ai.hit(e, dmg, a, F); if (r !== undefined) return r; } if (e.hp - dmg > 0 && !(ai && ai.noReel && ai.noReel(e))) reel(e, F); },
    die(e, F) { const ai = AI[e.kind]; e.vx = 0; e.harmless = true; if (ai && ai.die) return ai.die(e, F); if (!hasAnim(e, F, 'death')) return false; play(e, F, 'death', true); F.sfx(o.deathSfx || 'thud'); return true; },
    dieThink(e, F) { const ai = AI[e.kind]; if (ai && ai.dieThink) { ai.dieThink(e, F); return; } if (F.done(e)) F.gone(e); },
    draw(ctx, e, sx, sy, F) { const ai = AI[e.kind]; if (ai && ai.draw) ai.draw(ctx, e, sx, sy, F); else drawBlink(ctx, e, sx, sy, F); },
  };
}
// a light that goes where it goes (a lantern, a lit mouth): one pool kept in the room's list, moved each tick, and out
// for good once its bearer is dead or gone (the room's lights never hear of that, so the pool asks)
export function glow(e, F, x, y, on = true, big = false) {
  let l = e.glow; if (!l) { l = e.glow = { x, y, a: 0.45, big, ent: { get broken() { return e.dead || e.dying || !e.glowOn; } } }; F.G.lights.push(l); }
  l.x = x; l.y = y; e.glowOn = on; return l;
}
// a ground foe waiting on its cooldown in a band [lo, hi] off him: it closes or gives ground, and in the band it paces
// short measures to and fro rather than stand. A way shut behind it (a wall, a drop) is remembered a while and it stands
// its ground facing him, instead of treading on the spot. 'walk' it moved, 'rest' it stands a breath, 'pinned' nowhere
// to give ground, 'blocked' the way on is shut. State 'pace' while it walks, 'idle' while it stands
export function pace(e, F, lo, hi, o = {}) {
  const ad = Math.abs(F.dx(e)); F.face(e); if (e.pin > 0) e.pin--; if (e.pinF > 0) e.pinF--;
  let want = ad > hi ? 1 : ad < lo ? -1 : 0;
  if (!want) {   // in the band: a measure in, a measure out, now and then a breath
    if (!(e.pcT > 0)) { e.pcT = F.irnd(o.tLo || 26, o.tHi || 46); e.pcD = Math.random() < (o.rest ?? 0.15) ? 0 : e.pcD > 0 ? -1 : 1; }
    e.pcT--; if ((ad > hi - 10 && e.pcD < 0) || (ad < lo + 10 && e.pcD > 0)) e.pcD = -e.pcD;   // a measure that would leave the band turns about
    want = e.pcD;
  }
  if (want < 0 && e.pin > 0) { e.state = 'idle'; play(e, F, 'idle'); return 'pinned'; }
  if (want > 0 && e.pinF > 0) { e.state = 'idle'; play(e, F, 'idle'); return 'blocked'; }
  if (!want) { e.state = 'idle'; play(e, F, 'idle'); return 'rest'; }
  e.state = 'pace'; walkOn(e, F);
  if (want > 0 ? stride(e, F) : backstep(e, F)) return 'walk';
  e.pcT = 0; e.state = 'idle'; play(e, F, 'idle'); if (want < 0) { e.pin = F.irnd(50, 80); return 'pinned'; } e.pinF = F.irnd(30, 50); return 'blocked';
}
// into the walk with the first step taken at once (root motion otherwise waits out the first frame standing)
export function walkOn(e, F, name = 'walk') { if (e.anim === name) return; play(e, F, name); const a = F.an(e); if (a && a.adv) e.fi = a.frames.length - 1; }
