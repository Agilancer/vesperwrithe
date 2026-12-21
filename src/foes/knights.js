// The Iron Garrison: the castle's sworn armours. No one is inside; the oath that bound them walks them, a cold light in
// the visor slits, and they still drill and fight as a garrison does. Painted by
// tools/art/foes/knights.mjs (atlas foe_knights). Every animation is played through `run` below: the frames carry
// their own root motion (adv), events at a point of the body (ev / pt) and the boxes their blows hurt in (hit), so a
// halberd reaches exactly as far as it is drawn. Pure behaviour: no imports (the castle builder reads this in node).
// ==== drill: the same in the garrison's four families (knights, servants, constructs, casters); each module carries its
// own copy because a family module imports nothing
const TAU = Math.PI * 2;
const names = (pre, s, n) => Array.from({ length: n }, (_, i) => `${pre}_s_${s}_${i}`);
const angIx = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / TAU) * n) % n) + n) % n;
const sgn = (v) => (v < 0 ? -1 : 1);
// a point on his screen (the world view: G.ww x G.wh)
const onScreen = (F, x, y, m = 0) => { const G = F.G, c = G.cam, w = G.ww, h = G.wh; return x > c.x - m && x < c.x + w + m && y > c.y - m && y < c.y + h + m; };

// ------------------------------------------------------------------------------------------ the drill every kind shares
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return false; e.anim = anim; e.at = 0; e.state = state; e.fi = -1; e.hd = false; e.bump = 0; return true; }
const rest = (e, F, cd) => { play(e, F, 'idle'); if (cd !== undefined) e.cd = cd; };
// a step along the floor: 0 it moved, 1 a wall (or the room's end), 2 the floor ends
function stepBy(e, F, dx) { return F.step(e, dx); }   // the footing every family shares (src/foes.js)
// the playing animation from the frame it was on to the one it is on now: the steps the frames take, their events
// (at their point of the body, in the world) and their blows
const FREE = { run: 1, whirl: 1 };   // animations whose travel the behaviour drives itself
function run(e, F, B) {
  const an = F.an(e); if (!an) return; const i = F.frame(e), n = an.frames.length;
  if (i !== e.fi) {
    let j = e.fi;
    for (let k = 0; k < n && j !== i; k++) {
      if (j >= 0 && an.adv && !FREE[e.anim]) { const r = stepBy(e, F, e.face * an.adv[j]); if (r) e.bump = r; }
      j++; if (j >= n) { if (!an.loop) break; j = 0; }
      if (an.ev && an.ev[j] && B && B.ev) { const p = an.pt && an.pt[j]; B.ev(e, F, an.ev[j], p ? e.x + e.face * p[0] : e.x, p ? e.y + p[1] : e.y - 30); }
      if (an.hit && an.hit[j] && !(j > 0 && an.hit[j - 1]) && F.seen(e, 40)) F.sfx(B && B.heavy ? 'swingHeavy' : 'swing');
    }
    e.fi = i;
  }
  if (an.hit && an.hit[i] && !e.hd && F.strike(e, an.hit[i], dmgOf(e, F))) e.hd = true;
}
// the garrison's families (its great armours, the Sworn, march and rally with it)
const GARRISON = { knights: 1, sworn: 1 };
const dmgOf = (e, F, k = 1) => Math.round(F.st(e).atk * k * (e.rally > 0 ? 1.25 : 1));
// the frame's start time in an animation (to hold a frame while something lasts)
function startOf(an, i) { if (typeof an.dur === 'number') return an.dur * i; let t = 0; for (let k = 0; k < i; k++) t += an.dur[k]; return t; }
function hold(e, F, i) { const an = F.an(e); if (an && F.frame(e) >= i) { e.at = startOf(an, i) + 1; e.fi = i; } }
function seek(e, F, i) { const an = F.an(e); if (an) e.at = startOf(an, i); }
// how far forward a blow of an animation reaches from his feet (its boxes plus the ground it covers), per kind
const RCH = {};
function reach(e, F, anim) {
  const key = e.kind + ':' + anim; if (RCH[key] !== undefined) return RCH[key];
  const a0 = e.anim; e.anim = anim; const an = F.an(e); e.anim = a0; if (!an) return 40;
  let r = 0, go = 0; for (let i = 0; i < an.frames.length; i++) { if (an.hit && an.hit[i]) r = Math.max(r, go + an.hit[i][0] + an.hit[i][2]); if (an.adv) go += an.adv[i]; }
  return (RCH[key] = r || 40);
}
// he knows you are there: near, roughly level, or on his screen; he forgets you when you are far gone
function aware(e, F) {
  return F.aware(e);   // (src/foes.js: one wake test for every family)
}
// walk toward him until `want` px off (with a little slack so he does not dither); true while walking
function close(e, F, want) {
  const adx = Math.abs(F.dx(e)); want = behindShield(e, F, want);
  e.want = want;   // the choreography layer (src/foes.js): a ledge is hopped, a gap jumped, a drop taken; stopped, it works its footsies
  if (e.bump && e.state === 'walk') { if (F.navStep(e, e.face * 2) === 0) { e.bump = 0; return true; } play(e, F, 'idle'); e.wait = 12; }
  if (e.wait > 0) { e.wait--; F.weave(e, want - 18, want + 8); return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') play(e, F, 'walk'); return true; }
  if (e.state === 'walk') play(e, F, 'idle'); return false;
}
// the shield-march: a Bulwark marching in on him leads the line, and the rest of the garrison on that floor keep a pace
// behind its shield (at its flank) until it has closed and engaged; a want for one who should hang back
function behindShield(e, F, want) {
  if (!GARRISON[e.fam] || e.kind === 'shieldknight') return want; const s = sgn(F.dx(e)); let lead = null;
  for (const o of F.G.enemies) if (o !== e && o.kind === 'shieldknight' && !o.dead && !o.dying && o.marchT > (F.G.tick || 0) - 20 && Math.abs(o.y - e.y) < 24 && sgn(F.p.x - o.x) === s && Math.abs(o.x - e.x) < 170) { if (!lead || Math.abs(F.p.x - o.x) < Math.abs(F.p.x - lead.x)) lead = o; }
  return lead ? Math.max(want, Math.abs(F.p.x - lead.x) + 26) : want;
}
// turn away and walk a while (the crossbowman, the bannerman): back to idle at a wall, a drop or the end of it
function flee(e, F, t) { if (F.disengage(e, false)) return; e.face = -sgn(F.dx(e)); play(e, F, 'walk', 'flee'); e.fleeT = t; }
function fleeing(e, F) { if (e.bump || --e.fleeT <= 0) { F.face(e); rest(e, F, Math.min(e.cd, 12)); } }
const level = (e, F, up = 40, down = 24) => { const dy = F.dy(e); return dy > -up && dy < down; };
// dust where something heavy meets the floor
function slam(F, x, y, n = 4) { const f = F.floorAt(x, y - 16, y + 24) ?? y; F.spawnFx('dust', x, f); F.shake(n); F.sfx('thud'); F.debris(x, f - 2, 5, ['#30334c', '#495070', '#727ea0', '#5e5450']); }
// an angle-drawn missile: the frame painted at the angle it flies (kept when it sticks); s.set is its frame names
function drawAngled(ctx, s, sx, sy, F) { if (!s.stuck) s.ai = angIx(s.vx, s.vy, s.set.length); F.drawFrame(ctx, s, s.set[s.ai], sx, sy, false, null); }
// ==== end drill
// ---- the kits' own helpers (this module only)
// an animation begun without the drill's gate (the token is already held, or claimed by hand)
function force(e, anim, state = anim) { e.anim = anim; e.at = 0; e.state = state; e.fi = -1; e.hd = false; e.bump = 0; }
// the tell on the frame the painter built for it (its `ev:'tell'`), held with its crimson flash or its glint, so the
// automatic one never lands on a frame in between; an anti-air's is a short glint as it starts (n ticks)
function tellAt(e, F, kind = 'heavy', n = kind === 'heavy' ? 20 : 10) {
  const an = F.an(e); let h = null; if (an && an.hit) for (let i = 0; i < an.frames.length && !h; i++) h = an.hit[i] || null;
  F.telegraph(e, kind, n, { tip: h });
}
// a tell that stands in for the automatic one on this frame (src/foes.js holds a marked windup by itself: not twice)
function tell(e, F, k, n, tip) { F.telegraph(e, k, n, { tip }); e.tgA = e.anim; e.tgAt = e.at; e.tgDone = true; }
// a slow turn: in a recovery he answers a man behind him only after n ticks of it; true while he still has his back to him
function slowTurn(e, F, n) { if (sgn(F.dx(e)) === e.face) { e.behind = 0; return false; } if (++e.behind < n) return true; e.face = -e.face; e.behind = 0; return false; }
// the floor shock a heavy blow sends on from where it lands (it runs along the floor and stops where the floor does)
function shock(e, F, x, y, k = 0.6, life = 56) { const f = F.floorAt(x, y - 20, y + 30); if (f !== null) F.shoot(e, { x, y: f, vx: e.face * 2.4, r: 7, frames: QUAKE, dur: 4, flip: e.face < 0, think: quakeRun, ghost: true, life, dmg: dmgOf(e, F, k) }); }

// ------------------------------------------------------------------------------------------ missiles
const AXE = names('kn', 'axe', 8), BOLT = names('kn', 'bolt', 16), JAV = names('kn', 'jav', 16), QUAKE = names('kn', 'quake', 6), TOLL = names('kn', 'toll', 5);
// a thrown axe turns end over end the way it flies; one that bites the floor stands in it, haft up
function drawAxe(ctx, s, sx, sy, F) { const i = s.stuck ? 1 : Math.floor(s.t / 3) % 8; F.drawFrame(ctx, s, AXE[i], sx, sy, s.face < 0, null); }
function axeLob(s, F) { if (!s.stuck && s.vy > 0 && F.solid(s.x, s.y + s.vy + 4)) { const f = F.floorAt(s.x, s.y - 4, s.y + 16); if (f !== null) { s.stuck = s.stick; s.y = f - 1; s.vx = s.vy = 0; F.sfx('stab'); F.spawnFx('dust', s.x, f); } } }
// the skimming axe: out, a check, and home to his hand (he catches it); if he falls it drops where it is
function axeBoom(s, F) {
  const e = s.from; if (s.lost) return;
  if (!e || e.dead || e.dying || e.state === 'down') { s.lost = true; s.g = 0.2; s.stick = 90; s.vx *= 0.5; s.think = axeLob; return; }
  s.vx -= s.face * 0.115; if (s.vx * s.face < -4.4) s.vx = -s.face * 4.4;
  if (s.vx * s.face < 0) {
    const ty = e.y - 30; s.vy = F.clamp(s.vy + (ty - s.y) * 0.01, -1.2, 1.2) * 0.9;
    if (Math.abs(s.x - e.x) < 8 + Math.abs(s.vx) && Math.abs(s.y - ty) < 22) {
      s.dead = true; e.axe = null; F.sfx('tick');
      if (e.state === 'idle' || e.state === 'walk' || e.state === 'wait') { e.face = s.face; play(e, F, 'catch'); }
    } else if ((s.x - e.x) * s.face < -60) { s.lost = true; s.g = 0.2; s.stick = 90; s.think = axeLob; e.axe = null; }
  }
  if ((s.t & 7) === 0 && onScreen(F, s.x, s.y)) F.sfx('swing');
}
// a wave through the floor: it runs along it, and stops where the floor does
function quakeRun(s, F) {
  const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null || F.wallAt(s.x + s.vx, s.y, 4, 20)) { s.dead = true; F.spawnFx('dust', s.x, s.y); return; } s.y = f;
  if (s.t % 6 === 0) F.debris(s.x, f - 4, 2, ['#495070', '#727ea0', '#a8b6d0']);
}
// the bell's toll: a dome of sound swelling from where it struck; it hurts where its edge passes him
function tollRing(s, F) {
  const p = F.p, r = 6 + (s.t / 5) * 7, ry = r * 0.62, dx = Math.abs(p.x - s.x);
  if (!s.hd && !p.dead && dx > r - 9 && dx < r + 7 && p.y > s.y - ry - 4 && p.y - 54 < s.y) { F.hurt(s.dmg, s.x); s.hd = true; }
  if (s.t >= 25) s.dead = true;
}

// ------------------------------------------------------------------------------------------ the kinds' own drill
const B = {};
// Step into hooking distance. Once the haft lifts, slipping inside the
// long blade is safe. At close range the knight draws the hook back instead. Slip behind him and the haft's iron
// butt comes back at you without his turning; from further off he flings the rot off his blade, and it comes down on you.
const SPORE = names('pw', 'spore', 4);
B.pestwarden = {
  poise: 0.26, heavy: true,
  ev(e, F, n, x, y) {
    if (n === 'tell') return tellAt(e, F);
    if (n === 'thud') slam(F, x, y, 4);
    if (n === 'blight') { F.sfx('swingHeavy'); for (const off of [-34, 0, 34]) lob(e, F, x, y, { g: 0.17, off, v: 3, r: 6, frames: SPORE, dur: 4, life: 150, dmg: dmgOf(e, F, 0.55), onEnd: puff }); }
  },
  free(e, F) {
    if (!aware(e, F)) return;
    const dx = F.dx(e), adx = Math.abs(dx);
    if (e.cd <= 0 && dx * e.face < 0 && adx < 72 && level(e, F, 36)) { if (play(e, F, 'ferrule')) { e.cd = 70; e.rotted = false; return; } }
    // (a blight, then a blow of the blade before another)
    if (e.cd <= 0 && !e.rotted && adx > 130 && adx < 260) { F.face(e); if (play(e, F, 'blight')) { e.cd = 160; e.rotted = true; return; } }
    if (close(e, F, 99)) return;
    F.face(e);
    if (e.cd > 0 || !level(e, F, 36)) return;
    const inside = adx < 78;
    if (play(e, F, inside ? 'sickle' : 'harvest')) { e.cd = inside ? 114 : 146; e.rotted = false; }
  },
};
// The Twin Regent commits to a high and low crossing cut up close. At
// distance he leads with the sword in the far hand and leaves the other back. Close in he may instead walk four cuts
// into you, sun and moon in turn; from further off he leaps and brings both blades down, and the floor breaks both ways.
const RQUAKE = names('rg', 'quake', 6);
B.twinregent = {
  poise: 0.28, heavy: true,
  ev(e, F, n, x, y) {
    if (n === 'tell') return tellAt(e, F);
    if (n === 'cut') { e.hd = false; if (F.seen(e, 40)) F.sfx('swingHeavy'); return; }   // each cut of the flurry its own blow
    if (n !== 'quake') return; slam(F, x, y, 6);
    const f = F.floorAt(x, y - 20, y + 30); if (f === null) return;
    for (const d of [-1, 1]) F.shoot(e, { x: x + d * 6, y: f, vx: d * 2.6, r: 7, frames: RQUAKE, dur: 4, flip: d < 0, think: quakeRun, ghost: true, life: 60, dmg: dmgOf(e, F, 0.6) });
  },
  free(e, F) {
    if (!aware(e, F)) return;
    const dx = Math.abs(F.dx(e));
    // (a leap, then a blow on his feet before another)
    if (e.cd <= 0 && !e.leapt && dx > 100 && dx < 170 && level(e, F, 42)) { F.face(e); if (play(e, F, 'leap')) { e.cd = 150; e.leapt = true; return; } }
    if (close(e, F, 84)) return;
    F.face(e);
    if (e.cd > 0 || !level(e, F, 42)) return;
    const cross = Math.abs(F.dx(e)) < 64, anim = cross ? ((e.cuts = (e.cuts || 0) + 1) % 2 ? 'flurry' : 'cleave') : 'thrust';
    if (play(e, F, anim)) { e.cd = anim === 'flurry' ? 132 : cross ? 121 : 108; e.leapt = false; }
  },
};
// Both swings commit to the facing chosen on the first wind-up frame. At the edge of his reach he lunges behind the
// axe's spike; further out he stands the axe on its butt and rings the bell, and the toll runs out along the floor.
B.knellwarden = {
  ev(e, F, n, x, y) {
    if (n === 'tell') return tellAt(e, F);
    if (n === 'thud') slam(F, x, y, 4);
    if (n === 'toll') { const f = F.floorAt(x, y - 20, y + 30) ?? y; slam(F, x, f, 5); F.sfx('candle'); F.shoot(e, { x, y: f, r: -999, ghost: true, frames: STOLL, dur: 5, dmg: dmgOf(e, F, 0.8), think: tollRing, life: 30 }); }
  },
  poise: 0.31, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return;
    const dx = Math.abs(F.dx(e));
    if (e.cd <= 0 && dx > 76 && dx < 170 && level(e, F, 36)) {
      F.face(e); const k = dx < reach(e, F, 'lunge') + 4 && (e.knells || 0) % 2 ? 'lunge' : 'knell';
      if (play(e, F, k)) { e.knells = (e.knells || 0) + 1; e.cd = k === 'knell' ? 140 : 112; return; }
    }
    if (close(e, F, 66)) return;
    F.face(e);
    if (e.cd > 0 || !level(e, F, 36)) return;
    const hook = Math.abs(F.dx(e)) < 44;
    if (play(e, F, hook ? 'sweep' : 'chop')) e.cd = hook ? 93 : 126;
  },
};
// He can turn a light cut on the march, but committing to either blow opens his guard. From a distance he runs the
// pavise at you (it turns any light blow from the front: meet it with a heavy one, or be out of its line); a man over
// his head close in is skewered. He runs at you once between blows of the lance.
B.vesperguard = {
  poise: 0.33, heavy: true,
  guard(e, dmg, a, F) {
    const charging = e.state === 'charge' && F.frame(e) >= 2 && F.frame(e) <= 7;
    if (!charging && e.state !== 'idle' && e.state !== 'walk' && e.state !== 'block') return true;
    if (F.dx(e) * e.face <= 0 || a.cls === 'heavy' || a.kind === 'crush' || a.el) return true;
    if (charging) { F.sfx('tick'); return false; }
    if (e.state !== 'block') play(e, F, 'block');
    e.kb = -e.face * 0.8;
    return false;
  },
  ev(e, F, n, x, y) { if (n === 'tell') return tellAt(e, F); if (n === 'step') { F.spawnFx('dust', x, y); if (F.seen(e, 40)) F.sfx('thud'); } },
  free(e, F) {
    if (!aware(e, F)) return;
    const dx = Math.abs(F.dx(e)), dy = F.dy(e);
    if (e.cd <= 0 && dx < reach(e, F, 'skewer') + 4 && dy < -34 && dy > -130 && F.claimToken(e, 1, 90)) { F.face(e); force(e, 'skewer'); tellAt(e, F, 'glint', 4); e.cd = 96; return; }
    if (e.cd <= 0 && !e.ran && dx > 60 && dx < reach(e, F, 'charge') && level(e, F, 30)) { F.face(e); if (play(e, F, 'charge')) { e.cd = 150; e.ran = true; return; } }
    if (close(e, F, 101)) return;
    F.face(e);
    if (e.cd > 0 || !level(e, F, 32)) return;
    const bash = Math.abs(F.dx(e)) < 48;
    if (play(e, F, bash ? 'bash' : 'thrust')) { e.cd = bash ? 86 : 114; e.ran = false; }
  },
};
// The Vowblade commits to his facing on the wind-up. A thrown sword flies
// straight after release and can be knocked away by a timed countercut. Every third throw empties the reliquary on his
// back: the three blades fly together, high, level and low. A man over his head close in gets the rising cut.
const VOW = names('sw', 'vow', 12), STOLL = names('sw', 'toll', 5);
function vowShot(e, F, x, y, vy) {
  F.shoot(e, { x: x + e.face * 9, y, vx: e.face * 4, vy, r: 12, parry: true, life: 116,
    frames: e.face > 0 ? VOW : VOW.map((_, i) => VOW[(18 - i) % 12]), dur: 2 });
}
B.vowblade = {
  poise: 0.32, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return;
    const dx = Math.abs(F.dx(e)), dy = F.dy(e);
    if (e.cd <= 0 && dx < reach(e, F, 'rise') + 4 && dy < -30 && dy > -120 && F.claimToken(e, 1, 90)) { F.face(e); force(e, 'rise'); tellAt(e, F, 'glint', 4); e.cd = 84; return; }
    if (dx > 265 || e.cd > 0) { close(e, F, 48); return; }
    F.face(e);
    const melee = dx < 58 && level(e, F, 35);
    if (melee) { if (play(e, F, 'poke')) e.cd = 78; return; }
    const fan = (e.vows = (e.vows || 0) + 1) % 3 === 0 && dx > 90;
    if (play(e, F, fan ? 'fan' : 'throw')) e.cd = fan ? 168 : 132; else e.vows--;
  },
  ev(e, F, n, x, y) {
    if (n === 'tell') return tellAt(e, F);
    if (n !== 'cast' && n !== 'fan') return;
    const time = Math.max(12, Math.abs(F.p.x - x) / 4), vy = F.clamp((F.p.y - 30 - y) / time, -3, 3);
    if (n === 'cast') vowShot(e, F, x, y, vy);
    else for (const k of [-1, 0, 1]) vowShot(e, F, x, y + k * 6, F.clamp(vy + k * 1.15, -3.2, 3.2));
    F.sfx('swingHeavy');
  },
};
// Axe Knight: two axes on the belt and one in the hand. High throws come down end over end and bite the floor; low
// ones skim at the shins, check, and come home to be caught. He will not throw low again until it is back.
B.axeknight = {
  poise: 0.18,
  free(e, F) {
    if (!aware(e, F)) return; const dx = F.dx(e), adx = Math.abs(dx), dy = F.dy(e);
    if (e.axe && e.axe.dead) e.axe = null;
    // in at arm's length: the axe in his hand comes back across at him, haft and pommel first
    if (adx < 36 && level(e, F, 40) && e.t >= (e.swT || 0) && F.claimToken(e, 1, 90)) { F.face(e); force(e, 'throwLo', 'pommel'); e.at = 3; e.dl = 0; e.swT = e.t + 80; return; }
    if (adx > 230 || (e.axe && adx > 120)) { close(e, F, e.axe ? 110 : 200); return; }
    if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd > 0 || adx < 36) return;
    // the scissors: one high, end over end, and the low one under it before it lands (jump the one, then the other)
    if (!e.axe && dy > -30 && adx > 70 && adx < 170 && Math.random() < 0.45) { if (play(e, F, 'throwHi', 'scissors')) tell(e, F, 'heavy', 16, [6, -70, 10, 10]); return; }
    if (!e.axe && dy > -30 && adx < 170 && Math.random() < 0.6) play(e, F, 'throwLo'); else play(e, F, 'throwHi');
  },
  // the high throw let go, the low one follows at once
  scissors(e, F) { if (F.frame(e) >= 6) { if (!e.axe) force(e, 'throwLo', 'scis2'); else rest(e, F); } },
  // the back-swing: a short arc at his chest on the throw's own swing (nothing leaves the hand), then a step off to throw
  pommel(e, F) {
    const i = F.frame(e);
    if (i === 1 && !e.dl) { e.dl = 1; tell(e, F, 'glint', 6, [4, -50, 30, 30]); }
    if (i >= 3 && i <= 4 && !e.hd && F.strike(e, [2, -52, 36, 36], dmgOf(e, F))) e.hd = true;
    if (F.done(e)) { rest(e, F, Math.min(e.cd, 24)); if (F.hopBack(e, 0.9)) e.mv.after = (q) => { q.cd = Math.min(q.cd, 16); }; }
  },
  ev(e, F, n, x, y) {
    const dx = F.dx(e), adx = Math.abs(dx);
    if (e.state === 'pommel') { if (n === 'throwLo') F.sfx('swingHeavy'); return; }
    if (n === 'throwHi') {   // a scissors lob hangs longer, so it comes down after the low one has gone under him
      const g = 0.165, T = e.state === 'scissors' ? 64 : 56, vx = e.face * F.clamp(adx / T, 1.4, 3.8), vy = -0.5 * g * T;
      F.shoot(e, { x, y, vx, vy, g, r: 6, stick: 110, parry: true, face: e.face, draw: drawAxe, think: axeLob, life: 260 }); F.sfx('swingHeavy'); e.cd = F.irnd(50, 90);
      const lx = x + vx * T, f = F.floorAt(lx, e.y - 60, e.y + 80); if (f !== null) F.rune(lx, f, T, { w: 20 });
    }
    else if (n === 'throwLo') { e.axe = F.shoot(e, { x, y: Math.max(y, e.y - 22), vx: e.face * 4.6, vy: 0, r: 6, parry: true, face: e.face, draw: drawAxe, think: axeBoom, life: 220 }); F.sfx('swingHeavy'); e.cd = F.irnd(e.state === 'scis2' ? 80 : 60, e.state === 'scis2' ? 120 : 100); }
  },
};
// Bulwark Knight: a heater shield he keeps square to you. Blows from the front ring off it (only a heavy blow, a crushing
// one or a spell gets through); he answers a few with a shield bash. Get behind him, or strike after he cuts.
B.shieldknight = {
  poise: 0.22,
  guard(e, dmg, a, F) {
    const front = sgn(F.p.x - e.x) === e.face, up = e.state === 'idle' || e.state === 'walk' || e.state === 'block';
    if (!front || a.cls === 'heavy' || a.el || a.kind === 'crush') return true;
    if (e.state === 'gbreak' && F.frame(e) < 1) return false;   // the shield is up in the counter's tell too: get clear of it
    if (!up) return true;
    play(e, F, 'block'); e.blocks = (e.blocks || 0) + 1; e.kb = -e.face * 1.2; if (e.blocks >= 2) { e.blocks = 0; e.counter = true; e.cd = 0; } return false;
  },
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.counter && e.cd <= 0 && adx < 48 && level(e, F, 50)) { counter(e, F, 'bashBreak'); return; }
    // on his cooldown he does not stand: he marches in behind the shield, square to you, until he is on you
    const march = e.cd > 0 && adx > 30 && adx < 170 && level(e, F, 50);
    if (march) e.marchT = F.G.tick || 0;
    if (close(e, F, march ? 30 : reach(e, F, 'cut') - 4)) { if (march) { e.want = 0; if (e.t % 16 === 0 && F.seen(e, 0)) F.sfx('step'); } return; } F.face(e);
    if (e.cd > 0 || !level(e, F, 50)) return;
    if (e.bashNext || adx < 26) { e.bashNext = false; e.blocks = 0; play(e, F, 'bash'); e.cd = F.irnd(40, 70); }
    else { play(e, F, 'cut'); e.cd = F.irnd(50, 80); }
  },
  block(e, F) { if (F.done(e)) { if (e.counter && Math.abs(F.dx(e)) < 48) counter(e, F, 'bashBreak'); else rest(e, F, Math.min(e.cd, 20)); } },
  // the guard-break: the shield driven into him after a long crimson tell, then the blade over the rim, then he is slow
  // to come round (get behind him)
  gbreak(e, F) { const i = F.frame(e); if (i >= 1 && i <= 2) { if (!e.sp) { e.sp = 3; F.trail(e, 10); } stepBy(e, F, e.face * e.sp); e.sp *= 0.85; } if (F.done(e)) force(e, 'cut', 'chop'); },
  chop(e, F) { if (F.done(e)) { force(e, 'idle', 'recover'); e.rt = 0; e.behind = 0; } },
  recover,
};
// the shield's answer after two blows rung off it: a guard-break bash with a long tell
function counter(e, F, anim) { F.face(e); if (!play(e, F, anim, 'gbreak')) { if (e.state === 'block') rest(e, F); return; } e.counter = false; e.sp = 0; tell(e, F, 'heavy', 28, [8, -46, 16, 36]); e.cd = F.irnd(70, 100); }
// after the counter: he stands open, and turns to a man behind him only slowly
function recover(e, F) { slowTurn(e, F, 26); if (++e.rt > 36) rest(e, F, Math.max(e.cd, 20)); }
// Halberdier: a quick poke and then the long lunge (thrustLong: the whole body thrown after the point) at the man in front, a high sweep for the man in the air. He keeps his distance.
B.halberdier = {
  poise: 0.18,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), dy = F.dy(e), th = reach(e, F, 'thrust'), sw = reach(e, F, 'sweep');
    // the man in the air: the high sweep, on its own short wait so a jump at him is always answered
    if (!F.p.onGround && dy < -20 && dy > -120 && adx < sw + 16 && e.t >= (e.aaT || 0)) { F.face(e); if (play(e, F, 'sweep')) { e.aaT = e.t + 80; e.cd = Math.max(e.cd, 40); } return; }
    // inside the pole's length: he gives ground, braced, and the point comes at once
    if (adx < 24 && level(e, F, 40) && e.t >= (e.brT || 0)) { e.brT = e.t + 70; if (F.hopBack(e, 0.85)) { e.mv.after = (q) => { q.cd = Math.min(q.cd, 4); }; return; } F.face(e); if (play(e, F, 'sweep')) e.cd = F.irnd(50, 80); return; }
    if (close(e, F, th - 8)) return; F.face(e);
    if (e.cd > 0) return;
    if (dy < -36 && adx < sw + 10) { play(e, F, 'sweep'); e.cd = F.irnd(50, 80); }
    else if (adx < th + 12 && dy > -36 && dy < 24) { if (adx < 30) play(e, F, 'sweep'); else if (play(e, F, 'thrust', 'poke')) e.at = 9; e.cd = F.irnd(55, 85); }
  },
  // the thrust as two: a quick poke, drawn back, then a held breath and the long lunge
  poke(e, F) { if (F.frame(e) < 4) return; F.face(e); if (level(e, F, 40) && Math.abs(F.dx(e)) < reach(e, F, 'thrust') + 30) { force(e, 'thrustLong', 'lunge'); e.sp = 0; } else rest(e, F); },
  lunge(e, F) { lunging(e, F, 1, 2, 4, [12, -40, 66, 14]); },
};
// a lunge on a thrust's frames: the tell on the windup frame `w` (a held breath of its own length), a slide on the live ones
function lunging(e, F, w, h0, h1, tip) {
  const i = F.frame(e);
  if (i === w && !e.sp && !e.tg) { tell(e, F, 'glint', F.irnd(14, 24), tip); e.sp = -1; }
  if (i >= h0 && i <= h1) { if (e.sp <= 0) { e.sp = 3.4; F.trail(e, 12); F.sfx('dash'); } stepBy(e, F, e.face * e.sp); e.sp *= 0.88; }
  if (F.done(e)) rest(e, F, Math.max(e.cd, F.irnd(40, 65)));   // the long recovery is his to punish
}
// Great Knight: a greatsword in both hands and the plate to carry it. Nothing short of a heavy blow stops a swing.
B.greatknight = {
  poise: 0.3, firm: true, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), dy = F.dy(e);
    if (close(e, F, reach(e, F, 'cleave') - 10)) { if (e.state === 'walk' && adx > e.want + 40) e.at += 0.7; return; }   // far off he marches: the same planted steps, quicker
    F.face(e);
    if (e.cd > 0) return;
    if (dy < -30 && adx < reach(e, F, 'rise')) { play(e, F, 'rise'); e.cd = F.irnd(60, 90); }
    else if (dy > -40 && dy < 30) { if (play(e, F, 'cleave')) e.dl = 0; e.cd = F.irnd(70, 100); }
  },
  // the sword up over his head, held a while you cannot count (a glint at the blade), then the crimson tell and down
  cleave(e, F) { if (F.frame(e) === 1 && !e.dl) { e.dl = 1; if (Math.random() < 0.65) F.telegraph(e, 'glint', F.irnd(8, 30), { tip: [-40, -117, 69, 53] }); } if (F.done(e)) force(e, 'winded'); },
  rise(e, F) { if (F.done(e)) force(e, 'winded'); },
  // after either blow he leans on the sword and heaves, then lifts it slowly to the carry: open the whole while, and he
  // turns to a man behind him late
  winded(e, F) { slowTurn(e, F, 30); if (F.done(e)) rest(e, F); },
  // the blade bites the floor and the shock runs on from it
  ev(e, F, n, x, y) { if (n === 'thud') { slam(F, x, y, 5); if (e.anim === 'cleave') shock(e, F, x, y); } },
};
// Lancer: he levels the lance, runs, and does not stop until he is past you or the wall stops him (which stuns him).
B.lancer = {
  poise: 0.2,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx > 300 || !level(e, F, 30, 20)) { close(e, F, 200); return; }
    if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd <= 0 && adx > 50) { if (!F.claimToken(e, 1, 260)) { e.cd = F.irnd(14, 26); return; } play(e, F, 'ready'); F.sfx('step'); e.second = false; e.over = false; }
    else if (e.cd <= 0 && e.t < (e.cornT || 0) && F.claimToken(e, 1, 260)) { play(e, F, 'ready'); e.second = false; e.over = false; }   // his back to a wall: he charges through
    else if (e.cd <= 0) { e.face = -sgn(F.dx(e)); play(e, F, 'walk', 'flee'); e.fleeT = 36; }
  },
  flee(e, F) { if (e.bump) e.cornT = e.t + 60; fleeing(e, F); },
  ready(e, F) { if (F.done(e)) { play(e, F, 'run'); e.sp = 1.2; e.runT = 0; F.sfx('dash'); } },
  run(e, F) {
    e.sp = Math.min(3.6, e.sp + 0.14); e.runT++;
    if (!F.p.onGround && Math.abs(F.dx(e)) < 48) e.over = true;   // he went over the lance
    const r = stepBy(e, F, e.face * e.sp);
    if (r === 1) {   // into the wall: he reels, dazed, open to anything (the blows bite deeper while it lasts)
      force(e, 'hurt', 'daze'); e.stun = 48; stepBy(e, F, -e.face * 4); F.shake(5); F.sfx('thud'); F.spawnFx('burst', e.x + e.face * 30, e.y - 40, { flip: e.face < 0 }); F.spawnFx('spark', e.x, e.y - F.st(e).h - 6); e.cd = 70; return;
    }
    const past = (F.p.x - e.x) * e.face < -60;
    if (past && e.over && !e.second) { force(e, 'skid', 'brake'); F.spawnFx('dust', e.x, e.y); F.sfx('land'); return; }   // jumped: he brakes to come back
    if (r === 2 || e.runT > (e.second ? 80 : 150) || past) { play(e, F, 'skid'); F.spawnFx('dust', e.x, e.y); e.cd = F.irnd(60, 90); }
    if (e.runT % 8 === 0 && F.seen(e, 0)) F.sfx('step');
  },
  skid(e, F) { if (F.done(e)) { F.face(e); rest(e, F); } },
  // the turn on his heel: the lance levelled again (a glint at its point), and a second, shorter run back at him
  brake(e, F) { if (F.done(e)) { F.face(e); force(e, 'ready', 'turn'); seek(e, F, 2); tell(e, F, 'glint', 12, [11, -43, 64, 17]); } },
  turn(e, F) { if (F.done(e)) { force(e, 'run'); e.sp = 2; e.runT = 0; e.second = true; F.sfx('dash'); F.trail(e, 18); } },
  daze(e, F) { if ((e.t & 15) === 0) F.spawnFx('spark', e.x + F.rnd(-6, 6), e.y - F.st(e).h - 4); if (F.done(e)) rest(e, F, F.irnd(40, 60)); },
};
// Flail Knight: the ball goes round his head, faster, and he walks in under it; then it comes over and down.
B.flailknight = {
  poise: 0.2, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (close(e, F, 110)) return; F.face(e);
    if (e.cd <= 0 && adx < 150 && level(e, F, 60)) { if (F.claimToken(e, 1, 240)) { play(e, F, 'windup'); e.wt = 0; } else e.cd = F.irnd(14, 26); }
  },
  windup(e, F) { if (F.done(e)) play(e, F, 'whirl'); },
  whirl(e, F) {
    const adx = Math.abs(F.dx(e)); e.wt++; if (e.at % 12 === 1 && F.seen(e, 0)) F.sfx('swing');
    F.strike(e, [-26, -100, 52, 30], dmgOf(e, F, 0.8));   // the ball going round overhead
    if (adx > reach(e, F, 'lash') - 12) { F.face(e); if (stepBy(e, F, e.face * 0.8)) e.wt += 2; }
    if (adx < reach(e, F, 'lash') - 6 || e.wt > 110) {   // the ball hung over his head a while you cannot count, then the crimson tell and down
      F.face(e); play(e, F, 'lash'); e.cd = F.irnd(70, 110); if (Math.random() < 0.6) F.telegraph(e, 'glint', F.irnd(8, 28), { tip: [-4, -96, 30, 30] });
    }
  },
  // the ball lands at the far end of the lash's last blow box, on the floor he stands on (the event point is
  // up at the chain, off the floor search); the shock runs on from it
  ev(e, F, n) { if (n === 'slam') { slam(F, e.x + e.face * 46, e.y, 3); shock(e, F, e.x + e.face * 52, e.y, 0.5, 44); } },
};
// Arbalest Knight: a crossbow spanned with a lever. He aims level, low-high or high (to the angle you are at), looses,
// and spans again. Too close and he walks off to make room.
B.crossbowman = {
  poise: 0.15,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx < 80 && e.cd2 <= 0) { flee(e, F, 44); e.cd2 = 160; return; }
    if (adx > 280) { close(e, F, 240); return; } if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd > 0) return;
    const el = (Math.atan2(e.y - 34 - (F.p.y - 30), adx) * 180) / Math.PI;
    play(e, F, el < 11 ? 'aim0' : el < 33 ? 'aim1' : 'aim2'); e.aim = el < 11 ? 0 : el < 33 ? 22 : 44;
  },
  flee: fleeing,
  aim0: aimed, aim1: aimed, aim2: aimed,
  span(e, F) { if (F.done(e)) rest(e, F, F.irnd(20, 50)); },
  ev(e, F, n, x, y) {
    if (n !== 'fire') return; const p = F.p, a0 = e.aim, el = F.clamp((Math.atan2(y - (p.y - 30), Math.abs(p.x - x)) * 180) / Math.PI, a0 - 14, a0 + 14), r = (el * Math.PI) / 180;
    F.shoot(e, { x, y, vx: e.face * Math.cos(r) * 5.4, vy: -Math.sin(r) * 5.4, r: 4, stick: 50, parry: true, set: BOLT, draw: drawAngled, life: 150 }); F.sfx('shot');
  },
};
function aimed(e, F) { if (F.done(e)) play(e, F, 'span'); }
// The Hollow Champion: an empty suit of tourney plate with a cold light inside. A duellist: he backsteps your swing,
// lunges, and leaps to cut down from above. Cut down once, he falls to pieces and pulls himself together again,
// unless the heap is struck before the light can gather it.
B.hollowchamp = {
  poise: 0.25,
  free(e, F) {
    if (!aware(e, F)) return; const dx = F.dx(e), adx = Math.abs(dx), lr = reach(e, F, 'lunge');
    if (F.p.atk && adx < 56 && e.cd2 <= 0 && Math.random() < 0.5) { F.face(e); play(e, F, 'back'); e.cd2 = 80; e.cd = Math.min(e.cd, 8); return; }
    if (e.cd <= 0 && adx > 80 && adx < 170 && level(e, F, 80, 40)) { F.face(e); play(e, F, 'leap'); e.cd = F.irnd(70, 110); return; }
    if (close(e, F, lr - 6)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 40)) { play(e, F, 'lunge'); e.cd = F.irnd(50, 80); }
  },
  back(e, F) { if (F.done(e)) rest(e, F); },
  leap(e, F) {
    const i = F.frame(e);
    if (i >= 2 && i < 5) { if (!e.ground && e.vy < 0) hold(e, F, 2); else if (!e.ground && i >= 4) hold(e, F, 4); else if (e.ground && i >= 2 && e.t - e.jt > 4) { if (i < 5) seek(e, F, 5); } }
    if (F.done(e)) rest(e, F);
  },
  down(e, F) {   // in pieces: after a while the light pulls the plate back up
    if (e.box) { e.box[0] = e.x - 20; e.box[1] = e.y - 26; }
    if (F.frame(e) >= 10) { play(e, F, 'reform', 'reform'); F.sfx('rise'); }
  },
  reform(e, F) { if (F.done(e)) { e.box = null; e.harmless = false; e.hp = Math.round(e.hpMax * 0.6); F.face(e); rest(e, F, 10); } },
  ev(e, F, n, x, y) {
    if (n === 'jump') { const dx = F.dx(e); F.jump(e, 5.3, F.clamp(dx / 42, -3.4, 3.4)); e.jt = e.t; F.sfx('jump'); }
    else if (n === 'land') { F.spawnFx('dust', x, e.y); F.sfx('land'); if (e.anim === 'leap') F.shake(3); }
    else if (n === 'clang') { F.sfx('tick'); F.spawnFx('spark', x, y); }
    else if (n === 'heap') F.sfx('thud');
  },
};
// Headsman: a heading axe as long as a man. One overhead chop that bites the floor, and a long wrench to free it.
B.executioner = {
  poise: 0.35, firm: true, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return;
    if (close(e, F, reach(e, F, 'chop') - 10)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 50)) { play(e, F, 'chop'); e.cd = 90; }
  },
  chop(e, F) { if (F.done(e)) play(e, F, 'wrench'); },
  wrench(e, F) { if (F.done(e)) rest(e, F, F.irnd(30, 50)); },
  // the bite's point is up the haft, above the floor search: the dust goes up from the floor under it
  ev(e, F, n, x) { if (n === 'bite') { slam(F, x, e.y, 6); F.freeze(3); } else if (n === 'free') F.sfx('swing'); },
};
// Banner Knight: the garrison's colours on a belled pole. He keeps behind the line and rallies it (knights near him fight
// harder and recover sooner for a while); alone, he jabs with the pole's spike.
B.bannerknight = {
  poise: 0.18,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.cd2 <= 0 && allies(e, F)) { F.face(e); play(e, F, 'rally'); e.cd2 = 420; return; }
    if (adx < reach(e, F, 'jab') && e.cd <= 0 && level(e, F, 40)) { F.face(e); play(e, F, 'jab'); e.cd = F.irnd(50, 80); return; }
    if (adx < 70 && e.cd2 > 0 && Math.random() < 0.02) { flee(e, F, 40); return; }
    close(e, F, e.cd2 > 0 && allies(e, F) ? 130 : reach(e, F, 'jab') - 6); if (e.state === 'idle') F.face(e);
  },
  flee: fleeing,
  ev(e, F, n, x, y) {
    if (n !== 'rally') return; F.sfx('cast'); F.spawnFx('spark', x, y);
    for (const o of F.G.enemies) if (o !== e && GARRISON[o.fam] && !o.dead && !o.dying && Math.abs(o.x - e.x) < 190 && Math.abs(o.y - e.y) < 80) { o.rally = 420; o.cd = Math.min(o.cd, 10); F.spawnFx('spark', o.x, o.y - F.st(o).h - 6); }
  },
};
function allies(e, F) { for (const o of F.G.enemies) if (o !== e && GARRISON[o.fam] && o.kind !== 'bannerknight' && !o.dead && !o.dying && !(o.rally > 0) && Math.abs(o.x - e.x) < 190 && Math.abs(o.y - e.y) < 80) return true; return false; }
// Bell Warden: a bell on a maul's haft. He swings it down onto the floor and the toll swells out as a dome of sound.
B.bellwarden = {
  poise: 0.28, firm: true, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (close(e, F, 70)) return; F.face(e);
    if (e.cd <= 0 && adx < 96 && level(e, F, 60)) { play(e, F, 'toll'); e.cd = F.irnd(80, 120); }
  },
  ev(e, F, n, x, y) {
    if (n !== 'toll') return; const f = F.floorAt(x, y - 20, y + 30) ?? y; F.shake(4); F.sfx('thud'); F.sfx('candle');
    F.shoot(e, { x, y: f, r: -999, ghost: true, frames: TOLL, dur: 5, dmg: dmgOf(e, F, 0.8), think: tollRing, life: 30 });
  },
};
// Squire: a small harness, a short sword and a buckler. Quick in, a stab, and a hop back out of reach.
B.squire = {
  poise: 0,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (close(e, F, reach(e, F, 'stab') - 2)) return; F.face(e);
    if (e.cd <= 0 && level(e, F, 36) && adx < reach(e, F, 'stab') + 6) { play(e, F, 'stab'); e.cd = F.irnd(40, 70); }
  },
  stab(e, F) { if (F.done(e)) play(e, F, 'hop'); },
  ev(e, F, n, x) { if (n === 'land') F.spawnFx('dust', x, e.y); },
};
// Hammer Knight: a war hammer brought down so hard the floor carries it to you. Jump the wave.
B.hammerknight = {
  poise: 0.3, firm: true, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (close(e, F, 90)) return; F.face(e);
    if (e.cd <= 0 && adx < 180 && level(e, F, 50)) { play(e, F, 'pound'); e.cd = F.irnd(90, 130); }
  },
  ev(e, F, n, x, y) {
    if (n !== 'quake') return; const f = F.floorAt(x, y - 20, y + 30); slam(F, x, f ?? y, 6);
    if (f !== null) F.shoot(e, { x, y: f, vx: e.face * 2.8, r: 8, frames: QUAKE, dur: 4, flip: e.face < 0, think: quakeRun, ghost: true, life: 80, dmg: dmgOf(e, F, 0.8) });
  },
};
// Javelineer: a quiver of javelins thrown in long arcs (they stand where they land), and a jab for anyone close.
B.javelineer = {
  poise: 0.15,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), pr = reach(e, F, 'poke');
    if (adx < pr + 2 && e.cd <= 0 && level(e, F, 30)) { F.face(e); play(e, F, 'poke'); e.cd = F.irnd(30, 50); return; }
    if (adx > 250) { close(e, F, 220); return; } if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd <= 0 && adx > 60) { play(e, F, 'throw'); e.cd = F.irnd(80, 120); }
  },
  ev(e, F, n, x, y) {
    if (n !== 'throw') return; const p = F.p, g = 0.12, vxs = 3.6, dx = p.x - x, T = F.clamp(Math.abs(dx) / vxs, 12, 90), ty = p.y - 26;
    const vy = F.clamp((ty - y - 0.5 * g * T * T) / T, -6, 1.5);
    F.shoot(e, { x, y, vx: sgn(dx) * vxs, vy, g, r: 4, stick: 120, parry: true, set: JAV, draw: drawAngled, life: 220 }); F.sfx('swingHeavy');
  },
};

// ---- the Oathbound (atlas foe_oathbound): six more of the big sworn armours, the same drill, their own missiles
const OB_PYRE = names('ob', 'pyre', 4), OB_FROST = names('ob', 'frost', 6), OB_QUAKE = names('ob', 'quake', 6);
const OB_COAL = names('ob', 'coal', 3), OB_CLOD = names('ob', 'clod', 2), OB_ARROW = names('ob', 'arrow', 16);
// something that runs along the floor from where a blow lands, d the way it goes; it stops where the floor does
function runner(e, F, x, y, d, frames, k = 0.6, life = 56, v = 2.4) { const f = F.floorAt(x, y - 20, y + 30); if (f !== null) F.shoot(e, { x, y: f, vx: d * v, r: 7, frames, dur: 4, flip: d < 0, think: quakeRun, ghost: true, life, dmg: dmgOf(e, F, k) }); }
// a lob that comes down on him (or `off` px beside him) after about T ticks
function lob(e, F, x, y, o) { const p = F.p, g = o.g, tx = p.x + (o.off || 0), T = F.clamp(Math.abs(tx - x) / (o.v || 3.2), 14, 90), ty = p.y - (o.ty ?? 24);
  F.shoot(e, { x, y, vx: (tx - x) / T, vy: F.clamp((ty - y - 0.5 * g * T * T) / T, -7, 2), ...o }); }
const puff = (s, F) => F.spawnFx('dust', s.x, s.y);
// Rimeglaive: across a gap he vaults and comes down blade first, the frost running on from where it bites; near, the reap.
B.rimeglaive = {
  poise: 0.3, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.cd <= 0 && adx > 92 && adx < 190 && level(e, F, 40)) { F.face(e); if (play(e, F, 'vault')) e.cd = 150; return; }
    if (close(e, F, 74)) return;
    F.face(e);
    if (e.cd > 0 || !level(e, F, 36)) return;
    if (play(e, F, 'reap')) e.cd = 116;
  },
  ev(e, F, n, x, y) { if (n === 'thud') { slam(F, x, y, 4); runner(e, F, x, y, e.face, OB_FROST, 0.55, 46, 2.6); } },
};
// Pyrebrand: at a distance the rend, its fire running along the flags at him; near, the cleave from over his crown.
B.pyrebrand = {
  poise: 0.32, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx > 240 || e.cd > 0) { close(e, F, 64); return; }
    F.face(e);
    const melee = adx < 74 && level(e, F, 36);
    if (!melee && !level(e, F, 30, 30)) { close(e, F, 64); return; }
    if (play(e, F, melee ? 'cleave' : 'rend')) e.cd = melee ? 118 : 150;
  },
  ev(e, F, n, x, y) {
    if (n === 'cast') { runner(e, F, x, y, e.face, OB_PYRE, 0.6, 72, 2.8); F.sfx('swingHeavy'); }
    if (n === 'thud') slam(F, x, y, 4);
  },
};
// Cestus Knight: up close, the jab and the cross; a man above him gets the uppercut; every third time, the pound, which
// heaves the floor out on both sides of him.
B.cestusknight = {
  poise: 0.27,
  free(e, F) {
    if (!aware(e, F)) return;
    if (close(e, F, 44)) return;
    F.face(e);
    if (e.cd > 0 || !level(e, F, 64, 30)) return;
    if (F.dy(e) < -26) { if (F.claimToken(e, 1, 90)) { force(e, 'upper'); e.cd = 84; } return; }
    e.combo = (e.combo || 0) + 1;
    const pound = e.combo % 3 === 0;
    if (play(e, F, pound ? 'pound' : 'jab')) e.cd = pound ? 128 : 58;
  },
  ev(e, F, n, x, y) { if (n === 'thud') { slam(F, x, y, 5); for (const d of [1, -1]) runner(e, F, x, y, d, OB_QUAKE, 0.5, 44, 2.4); } },
};
// Censer Knight: he keeps the length of his chain; inside it the lash, out past it the sling and its burning coal.
B.censerknight = {
  poise: 0.3, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx > 250 || e.cd > 0) { close(e, F, 86); return; }
    F.face(e);
    if (adx < 104 && level(e, F, 40)) { if (play(e, F, 'lash')) e.cd = 128; }
    else if (play(e, F, 'sling')) e.cd = 140;
  },
  ev(e, F, n, x, y) {
    if (n === 'cast') { lob(e, F, x, y, { g: 0.14, r: 5, frames: OB_COAL, dur: 4, life: 200, parry: true, onEnd: puff }); F.sfx('swing'); }
    if (n === 'thud') slam(F, x, y, 2);
  },
};
// Barrow Knight: from a way off he drags the mattock through the dirt and the clods fly at you; near, the hook.
B.barrowknight = {
  poise: 0.32, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (e.cd <= 0 && adx > 90 && adx < 220 && level(e, F, 50, 30)) { F.face(e); if (play(e, F, 'dig')) e.cd = 140; return; }
    if (close(e, F, 62)) return;
    F.face(e);
    if (e.cd > 0 || !level(e, F, 36)) return;
    if (play(e, F, 'hook')) e.cd = 122;
  },
  ev(e, F, n, x, y) {
    if (n === 'thud') slam(F, x, y, 4);
    if (n === 'cast') for (const off of [-22, 0, 22]) lob(e, F, x, y, { off, g: 0.16, v: 3, r: 4, frames: OB_CLOD, dur: 6, life: 160, dmg: dmgOf(e, F, 0.6), onEnd: puff });
  },
};
// Greatbow Knight: a shaft straight at you, or three over a ledge and at long range; in his face, the kick, and a step back.
B.greatbow = {
  poise: 0.26,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx < 42 && e.cd2 <= 0 && level(e, F, 30)) { F.face(e); if (play(e, F, 'kick')) { e.cd2 = 90; e.cd = Math.max(e.cd, 24); } return; }
    if (adx > 300) { close(e, F, 220); return; }
    F.face(e);
    if (e.cd > 0) return;
    const high = F.dy(e) < -34 || adx > 170;
    if (play(e, F, high ? 'volley' : 'loose')) e.cd = high ? 150 : 108;
  },
  ev(e, F, n, x, y) {
    if (n !== 'cast') return;
    if (e.anim === 'volley') for (const off of [-26, 0, 26]) lob(e, F, x, y, { off, g: 0.16, v: 3.4, ty: 30, r: 4, stick: 40, parry: true, set: OB_ARROW, draw: drawAngled, life: 220 });
    else { const time = Math.max(10, Math.abs(F.p.x - x) / 6); F.shoot(e, { x, y, vx: e.face * 6, vy: F.clamp((F.p.y - 30 - y) / time, -1.5, 1.5), r: 4, stick: 40, parry: true, set: OB_ARROW, draw: drawAngled, life: 120 }); }
    F.sfx('swing');
  },
};

// ------------------------------------------------------------------------------------------ the kinds
// Depth-0 numbers. Empty plate does not bleed. `reel: 0` because the drill below decides when a blow staggers one
// (poise: a share of his life taken in a short while), not every blow.
const K = (name, areas, hp, atk, def, xp, gold, w, h, o = {}) => ({ name, areas, hp, atk, def, xp, gold, w, h, spawn: 'edge', reel: 0, touch: 0.25, bloodless: true, ...o });
const kinds = {
  axeknight: K('Axe Knight', ['armoury', 'ramparts', 'keep', 'foundry'], 24, 8, 1, 12, [2, 6], 9, 54, { weak: ['crush'] }),
  shieldknight: K('Bulwark Knight', ['cloister', 'armoury', 'keep', 'spire'], 24, 8, 2, 13, [2, 6], 10, 54, { weak: ['crush', 'storm'], resist: ['thrust'] }),
  halberdier: K('Halberdier', ['armoury', 'ramparts', 'keep'], 28, 10, 1, 14, [2, 7], 9, 56, { weak: ['crush'] }),
  greatknight: K('Great Knight', ['keep', 'spire', 'armoury'], 64, 15, 3, 34, [6, 14], 13, 72, { weak: ['crush', 'storm'], resist: ['slash', 'stab', 'thrust'], armour: true, rare: 0.3 }),
  lancer: K('Lancer', ['ramparts', 'keep', 'armoury'], 28, 12, 1, 15, [2, 7], 9, 56, { weak: ['crush', 'throw'] }),
  flailknight: K('Flail Knight', ['armoury', 'foundry', 'keep'], 34, 11, 2, 17, [3, 8], 10, 54, { weak: ['thrust', 'storm'] }),
  crossbowman: K('Arbalest Knight', ['ramparts', 'armoury', 'keep', 'spire'], 20, 9, 1, 13, [2, 6], 9, 54, { weak: ['slash', 'thrust'] }),
  hollowchamp: K('Hollow Champion', ['spire', 'keep'], 52, 13, 2, 40, [8, 16], 10, 56, { weak: ['holy'], resist: ['dark', 'blood'], bloodless: true, rare: 0.5 }),
  executioner: K('Executioner Knight', ['keep', 'foundry', 'armoury'], 56, 18, 2, 30, [5, 12], 11, 60, { weak: ['thrust', 'stab', 'fire'], armour: true, rare: 0.3 }),
  bannerknight: K('Banner Knight', ['armoury', 'ramparts', 'spire'], 26, 7, 1, 18, [3, 8], 9, 54, { weak: ['thrust', 'fire'], rare: 0.4 }),
  bellwarden: K('Bell Warden', ['clock', 'spire', 'keep'], 44, 12, 2, 24, [4, 10], 11, 60, { weak: ['storm'], resist: ['slash', 'wind'], armour: true }),
  squire: K('Squire', ['cloister', 'armoury'], 12, 5, 0, 6, [1, 4], 8, 46, { weak: ['slash'], touch: 0.3 }),
  hammerknight: K('Hammer Knight', ['foundry', 'armoury', 'keep'], 52, 14, 3, 28, [5, 12], 12, 64, { weak: ['storm', 'crush'], resist: ['slash', 'stab'], armour: true }),
  javelineer: K('Javelineer', ['ramparts', 'cloister', 'armoury'], 20, 8, 1, 12, [2, 6], 9, 54, { weak: ['slash'] }),
};

// ------------------------------------------------------------------------------------------ the family
const IDLE = { idle: 1, walk: 1 };
const knights = {
  id: 'knights', name: 'The Iron Garrison', kinds,
  init(e, F) { play(e, F, 'idle'); e.cd = F.irnd(30, 70); e.cd2 = 0; e.kb = 0; e.pz = 0; e.wait = 0; },
  think(e, F) {
    if (!F.an(e)) return;   // the atlas is still on its way
    const b = B[e.kind];
    if (e.kb) { stepBy(e, F, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd -= e.rally > 0 ? 2 : 1; if (e.cd2 > 0) e.cd2--;
    if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    if (e.rally > 0) { e.rally--; if ((e.t & 31) === 0) F.spawnFx('spark', e.x + F.rnd(-6, 6), e.y - F.st(e).h - 2); }
    run(e, F, b);
    const s = e.state;
    if (IDLE[s]) { if (F.p.dead) { if (s === 'walk') rest(e, F); return; } b.free(e, F); if (IDLE[e.state] && e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 18, e.want + 8); }
    else if (b[s]) b[s](e, F);
    else if (F.done(e)) rest(e, F);
  },
  // a blow lands (or does not): shields, the champion's falling apart, and whether it staggers him
  hit(e, dmg, a, F) {
    const b = B[e.kind];
    if (e.state === 'down' && F.frame(e) >= 6) {   // the plate lies in a heap: strike it and the light goes out
      e.hp = Math.min(e.hp, dmg); e.finish = true; F.sfx('thud'); F.spawnFx('spark', e.x, e.y - 8); return true;
    }
    if (e.state === 'down' || e.state === 'reform') return false;
    if (b.guard && !b.guard(e, dmg, a, F)) return false;
    if (e.state === 'daze') { e.hp -= Math.min(Math.ceil(dmg * 0.5), Math.max(0, e.hp - dmg - 1)); F.spawnFx('spark', e.x, e.y - 40); return true; }   // the lancer stunned at the wall: open
    if (e.kind === 'hollowchamp' && !e.reformed && e.hp - dmg <= 0) {   // he comes apart, the first time
      e.reformed = true; e.hp = dmg + 1; play(e, F, 'death', 'down'); e.box = [e.x - 20, e.y - 26, 40, 26]; e.harmless = true; e.vx = 0; return true;
    }
    if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !IDLE[e.state] && e.state !== 'hurt' && e.state !== 'block';
    const by = a.cls === 'heavy' ? (b.firm ? e.pz >= e.hpMax * b.poise : true) : e.pz >= e.hpMax * b.poise * (busy ? 2 : 1);
    if (by && e.ground) { e.pz = 0; play(e, F, 'hurt'); e.kb = sgn(e.x - F.p.x) * (a.cls === 'heavy' ? 3.2 : 2); e.cd = Math.max(e.cd, 14); }
    return true;
  },
  die(e, F) { play(e, F, 'death'); if (e.finish) seek(e, F, 10); e.vx = 0; e.box = null; e.rally = 0; return true; },
  dieThink(e, F) {
    run(e, F, B.hollowchamp);   // a helm that rings as it drops, a heap of plate
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + e.vy + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
};

// the Sworn: the garrison's three great armours, in an atlas of their own (tools/art/foes/sworn.mjs, foe_sworn)
export const sworn = {
  ...knights, id: 'sworn', name: 'The Sworn',
  kinds: {
    knellwarden: K('Knellwarden', ['barracks'], 68, 15, 3, 42, [9, 16], 17, 85, { spawn: 'place', weak: ['crush', 'storm'], armour: true, bits: ['#23283f', '#8094b2', '#c4783c', '#745a90'] }),
    vesperguard: K('Vesperguard', ['barracks'], 62, 13, 4, 38, [8, 15], 16, 83, { spawn: 'place', weak: ['crush', 'storm'], armour: true, bits: ['#30334c', '#727ea0', '#e4bc5e', '#3c8676'] }),
    vowblade: K('Vowblade Knight', ['barracks'], 54, 12, 3, 32, [7, 13], 15, 81, { spawn: 'place', weak: ['crush', 'storm'], armour: true, bits: ['#23283f', '#56668a', '#b6c8dc', '#d2b88c'] }),
  },
};

export default knights;
// Keep the same drill on a separate lazy atlas. The original garrison pack is full.
export const regents = {
  ...knights, id: 'regents', name: 'The Crown Guard',
  kinds: {
    twinregent: K('Twin Regent', ['barracks'], 88, 16, 4, 55, [12, 20], 23, 115, {
      spawn: 'place', armour: true, weak: ['crush', 'storm'], bits: ['#333967', '#b2cadf', '#e4bb68', '#ac3b55'],
    }),
  },
};

export const pestilence = {
  ...knights, id: 'pestilence', name: 'The Charnel Watch',
  kinds: {
    pestwarden: K('Pestwarden', ['barracks'], 105, 17, 4, 65, [16, 24], 28, 123, {
      spawn: 'place', armour: true, weak: ['crush', 'fire'], bits: ['#2a4240', '#6c8a68', '#a68a66', '#c2cc3a'],
    }),
  },
};

// The Oathbound: six more of the big sworn armours, on an atlas of their own (tools/art/foes/oathbound.mjs)
const OB = (name, areas, hp, atk, def, xp, gold, bits, o = {}) => K(name, areas, hp, atk, def, xp, gold, 16, 83, { spawn: 'place', armour: true, weak: ['crush', 'storm'], bits, ...o });
export const oathbound = {
  ...knights, id: 'oathbound', name: 'The Oathbound',
  kinds: {
    rimeglaive: OB('Rimeglaive', ['wharf', 'barracks'], 58, 13, 3, 36, [7, 14], ['#122a52', '#5296b4', '#cceeee', '#38348e'], { resist: ['ice'], weak: ['crush', 'fire'] }),
    pyrebrand: OB('Pyrebrand', ['cinder', 'barracks'], 56, 14, 3, 36, [7, 14], ['#120e1a', '#42384c', '#ec7a1a', '#a81d2b'], { resist: ['fire'], weak: ['crush', 'ice'], flame: { at: [[2, -86, 3, 1]], rate: 0.1, embers: 0.06, size: 1, cap: 8 } }),
    cestusknight: OB('Cestus Knight', ['chainmarket', 'barracks'], 60, 12, 4, 36, [7, 14], ['#46172f', '#c27a47', '#e1a667', '#2a7a6a'], { weak: ['thrust', 'storm'] }),
    censerknight: OB('Censer Knight', ['rookeries', 'barracks'], 52, 12, 3, 36, [7, 14], ['#393a56', '#b8bec8', '#c18b4a', '#58206c'], { weak: ['crush', 'dark'], resist: ['holy'] }),
    barrowknight: OB('Barrow Knight', ['boneyards', 'barracks'], 64, 15, 3, 40, [8, 15], ['#101a1a', '#16504e', '#56aa8e', '#423842'], { weak: ['holy', 'crush'], resist: ['dark'] }),
    greatbow: OB('Greatbow Knight', ['dukesrow', 'barracks'], 50, 12, 3, 36, [7, 14], ['#2b1919', '#8f662a', '#dcbf6c', '#3e7a38'], { weak: ['slash', 'storm'] }),
  },
};
