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
function play(e, F, anim, state = anim) { e.anim = anim; e.at = 0; e.state = state; e.fi = -1; e.hd = false; e.bump = 0; }
const rest = (e, F, cd) => { play(e, F, 'idle'); if (cd !== undefined) e.cd = cd; };
// a step along the floor: 0 it moved, 1 a wall (or the room's end), 2 the floor ends
function stepBy(e, F, dx) {
  if (!dx) return 0; const st = F.st(e), nx = e.x + dx, s = sgn(dx);
  if (nx < st.w + 2 || nx > F.G.rw - st.w - 2 || F.wallAt(nx, e.y, st.w, Math.min(40, st.h))) return 1;
  if (e.ground && F.floorAt(nx + s * st.w, e.y - 10, e.y + 12) === null) return 2;
  e.x = nx; if (e.ground) { const f = F.floorAt(e.x, e.y - 10, e.y + 12); if (f !== null) e.y = f; } return 0;
}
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
  if (F.p.dead) return (e.aw = false);
  const d = F.dist(e); if (e.aw) { if (d > 460) e.aw = false; return e.aw; }
  if ((d < 240 && Math.abs(F.dy(e)) < 110) || F.seen(e, -24)) e.aw = true; return e.aw;
}
// walk toward him until `want` px off (with a little slack so he does not dither); true while walking
function close(e, F, want) {
  const adx = Math.abs(F.dx(e));
  if (e.bump && e.state === 'walk') { play(e, F, 'idle'); e.wait = 40; }
  if (e.wait > 0) { e.wait--; return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') play(e, F, 'walk'); return true; }
  if (e.state === 'walk') play(e, F, 'idle'); return false;
}
// turn away and walk a while (the crossbowman, the bannerman): back to idle at a wall, a drop or the end of it
function flee(e, F, t) { e.face = -sgn(F.dx(e)); play(e, F, 'walk', 'flee'); e.fleeT = t; }
function fleeing(e, F) { if (e.bump || --e.fleeT <= 0) { F.face(e); rest(e, F, Math.min(e.cd, 12)); } }
const level = (e, F, up = 40, down = 24) => { const dy = F.dy(e); return dy > -up && dy < down; };
// dust where something heavy meets the floor
function slam(F, x, y, n = 4) { const f = F.floorAt(x, y - 16, y + 24) ?? y; F.spawnFx('dust', x, f); F.shake(n); F.sfx('thud'); F.debris(x, f - 2, 5, ['#30334c', '#495070', '#727ea0', '#5e5450']); }
// an angle-drawn missile: the frame painted at the angle it flies (kept when it sticks); s.set is its frame names
function drawAngled(ctx, s, sx, sy, F) { if (!s.stuck) s.ai = angIx(s.vx, s.vy, s.set.length); F.drawFrame(ctx, s, s.set[s.ai], sx, sy, false, null); }
// ==== end drill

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
// Axe Knight: two axes on the belt and one in the hand. High throws come down end over end and bite the floor; low
// ones skim at the shins, check, and come home to be caught. He will not throw low again until it is back.
B.axeknight = {
  poise: 0.18,
  free(e, F) {
    if (!aware(e, F)) return; const dx = F.dx(e), adx = Math.abs(dx), dy = F.dy(e);
    if (e.axe && e.axe.dead) e.axe = null;
    if (adx > 230 || (e.axe && adx > 120)) { close(e, F, e.axe ? 110 : 200); return; }
    if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd > 0 || adx < 30) return;
    if (!e.axe && dy > -30 && adx < 170 && Math.random() < 0.6) play(e, F, 'throwLo'); else play(e, F, 'throwHi');
  },
  ev(e, F, n, x, y) {
    const dx = F.dx(e), adx = Math.abs(dx);
    if (n === 'throwHi') { const vy = -4.6, T = 56, vx = e.face * F.clamp(adx / T, 1.4, 3.8); F.shoot(e, { x, y, vx, vy, g: 0.165, r: 6, stick: 110, parry: true, face: e.face, draw: drawAxe, think: axeLob, life: 260 }); F.sfx('swingHeavy'); e.cd = F.irnd(50, 90); }
    else if (n === 'throwLo') { e.axe = F.shoot(e, { x, y: Math.max(y, e.y - 22), vx: e.face * 4.6, vy: 0, r: 6, parry: true, face: e.face, draw: drawAxe, think: axeBoom, life: 220 }); F.sfx('swingHeavy'); e.cd = F.irnd(60, 100); }
  },
};
// Bulwark Knight: a heater shield he keeps square to you. Blows from the front ring off it (only a heavy blow, a crushing
// one or a spell gets through); he answers a few with a shield bash. Get behind him, or strike after he cuts.
B.shieldknight = {
  poise: 0.22,
  guard(e, dmg, a, F) {
    const front = sgn(F.p.x - e.x) === e.face, up = e.state === 'idle' || e.state === 'walk' || e.state === 'block';
    if (!front || !up || a.cls === 'heavy' || a.el || a.kind === 'crush') return true;
    play(e, F, 'block'); e.blocks = (e.blocks || 0) + 1; e.kb = -e.face * 1.2; if (e.blocks >= 3) { e.cd = 0; e.bashNext = true; } return false;
  },
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (close(e, F, reach(e, F, 'cut') - 4)) return; F.face(e);
    if (e.cd > 0 || !level(e, F, 50)) return;
    if (e.bashNext || adx < 26) { e.bashNext = false; e.blocks = 0; play(e, F, 'bash'); e.cd = F.irnd(40, 70); }
    else { play(e, F, 'cut'); e.cd = F.irnd(50, 80); }
  },
  block(e, F) { if (F.done(e)) rest(e, F, Math.min(e.cd, 20)); },
};
// Halberdier: a long thrust at the man in front, a high sweep for the man in the air. He keeps his distance.
B.halberdier = {
  poise: 0.18,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), dy = F.dy(e), th = reach(e, F, 'thrust');
    if (close(e, F, th - 8)) return; F.face(e);
    if (e.cd > 0) return;
    if (dy < -36 && adx < reach(e, F, 'sweep') + 10) { play(e, F, 'sweep'); e.cd = F.irnd(50, 80); }
    else if (adx < th + 2 && dy > -36 && dy < 24) { play(e, F, adx < 30 ? 'sweep' : 'thrust'); e.cd = F.irnd(45, 75); }
  },
};
// Great Knight: a greatsword in both hands and the plate to carry it. Nothing short of a heavy blow stops a swing.
B.greatknight = {
  poise: 0.3, firm: true, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e)), dy = F.dy(e);
    if (close(e, F, reach(e, F, 'cleave') - 10)) return; F.face(e);
    if (e.cd > 0) return;
    if (dy < -30 && adx < reach(e, F, 'rise')) { play(e, F, 'rise'); e.cd = F.irnd(60, 90); }
    else if (dy > -40 && dy < 30) { play(e, F, 'cleave'); e.cd = F.irnd(70, 100); }
  },
  ev(e, F, n, x, y) { if (n === 'thud') slam(F, x, y, 5); },
};
// Lancer: he levels the lance, runs, and does not stop until he is past you or the wall stops him (which stuns him).
B.lancer = {
  poise: 0.2,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx > 300 || !level(e, F, 30, 20)) { close(e, F, 200); return; }
    if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
    if (e.cd <= 0 && adx > 50) { play(e, F, 'ready'); F.sfx('step'); }
    else if (e.cd <= 0) { e.face = -sgn(F.dx(e)); play(e, F, 'walk', 'flee'); e.fleeT = 36; }
  },
  flee: fleeing,
  ready(e, F) { if (F.done(e)) { play(e, F, 'run'); e.sp = 1.2; e.runT = 0; F.sfx('dash'); } },
  run(e, F) {
    e.sp = Math.min(3.6, e.sp + 0.14); e.runT++;
    const r = stepBy(e, F, e.face * e.sp);
    if (r === 1) { play(e, F, 'skid'); e.stun = 60; F.shake(5); F.sfx('thud'); F.spawnFx('burst', e.x + e.face * 30, e.y - 40, { flip: e.face < 0 }); e.cd = 70; return; }
    if (r === 2 || e.runT > 150 || (F.p.x - e.x) * e.face < -60) { play(e, F, 'skid'); F.spawnFx('dust', e.x, e.y); e.cd = F.irnd(60, 90); }
    if (e.runT % 8 === 0 && F.seen(e, 0)) F.sfx('step');
  },
  skid(e, F) { if (F.done(e)) { F.face(e); rest(e, F); } },
};
// Flail Knight: the ball goes round his head, faster, and he walks in under it; then it comes over and down.
B.flailknight = {
  poise: 0.2, heavy: true,
  free(e, F) {
    if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (close(e, F, 110)) return; F.face(e);
    if (e.cd <= 0 && adx < 150 && level(e, F, 60)) { play(e, F, 'windup'); e.wt = 0; }
  },
  windup(e, F) { if (F.done(e)) play(e, F, 'whirl'); },
  whirl(e, F) {
    const adx = Math.abs(F.dx(e)); e.wt++; if (e.at % 12 === 1 && F.seen(e, 0)) F.sfx('swing');
    F.strike(e, [-26, -100, 52, 30], dmgOf(e, F, 0.8));   // the ball going round overhead
    if (adx > reach(e, F, 'lash') - 12) { F.face(e); if (stepBy(e, F, e.face * 0.8)) e.wt += 2; }
    if (adx < reach(e, F, 'lash') - 6 || e.wt > 110) { F.face(e); play(e, F, 'lash'); e.cd = F.irnd(70, 110); }
  },
  ev(e, F, n, x, y) { if (n === 'slam') slam(F, x, y, 3); },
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
  ev(e, F, n, x, y) { if (n === 'bite') { slam(F, x, y, 6); F.freeze(3); } else if (n === 'free') F.sfx('swing'); },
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
    for (const o of F.G.enemies) if (o !== e && o.fam === 'knights' && !o.dead && !o.dying && Math.abs(o.x - e.x) < 190 && Math.abs(o.y - e.y) < 80) { o.rally = 420; o.cd = Math.min(o.cd, 10); F.spawnFx('spark', o.x, o.y - F.st(o).h - 6); }
  },
};
function allies(e, F) { for (const o of F.G.enemies) if (o !== e && o.fam === 'knights' && o.kind !== 'bannerknight' && !o.dead && !o.dying && !(o.rally > 0) && Math.abs(o.x - e.x) < 190 && Math.abs(o.y - e.y) < 80) return true; return false; }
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
export default {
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
    if (IDLE[s]) { if (F.p.dead) { if (s === 'walk') rest(e, F); return; } b.free(e, F); }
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
