// The Coven: the castle's magicians. Witches on brooms, fire cultists, hexers, an alchemist with his flasks, an
// astrologer, a lich priest (who summons souls, never the dead: the dead only rise out of earth), scholars of rime and
// glyph, a thurifer, a stormcaller, a haemomancer, an illusionist, an apprentice and a crow augur. Painted by
// tools/art/foes/casters.mjs (atlas foe_casters). Pure behaviour: no imports.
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
  e.want = want;   // the choreography layer (src/foes.js): a ledge is hopped, a gap jumped, a drop taken; stopped, it works its footsies
  if (e.bump && e.state === 'walk') { if (F.navStep(e, e.face * 2) === 0) { e.bump = 0; return true; } play(e, F, 'idle'); e.wait = 12; }
  if (e.wait > 0) { e.wait--; F.weave(e, want - 18, want + 8); return false; }
  if (e.state === 'walk' ? adx > want - 4 : adx > want + 10) { F.face(e); if (e.state !== 'walk') play(e, F, 'walk'); return true; }
  if (e.state === 'walk') play(e, F, 'idle'); return false;
}
// turn away and walk a while (the crossbowman, the bannerman): back to idle at a wall, a drop or the end of it
function flee(e, F, t) { if (F.disengage(e, true)) return; e.face = -sgn(F.dx(e)); play(e, F, 'walk', 'flee'); e.fleeT = t; }
function fleeing(e, F) { if (e.bump || --e.fleeT <= 0) { F.face(e); rest(e, F, Math.min(e.cd, 12)); } }
const level = (e, F, up = 40, down = 24) => { const dy = F.dy(e); return dy > -up && dy < down; };
// dust where something heavy meets the floor
function slam(F, x, y, n = 4) { const f = F.floorAt(x, y - 16, y + 24) ?? y; F.spawnFx('dust', x, f); F.shake(n); F.sfx('thud'); F.debris(x, f - 2, 5, ['#30334c', '#495070', '#727ea0', '#5e5450']); }
// an angle-drawn missile: the frame painted at the angle it flies (kept when it sticks); s.set is its frame names
function drawAngled(ctx, s, sx, sy, F) { if (!s.stuck) s.ai = angIx(s.vx, s.vy, s.set.length); F.drawFrame(ctx, s, s.set[s.ai], sx, sy, false, null); }
// ==== end drill

const S = (n, k) => names('cs', n, k);
const HEX = S('hex', 4), CRAWL = S('crawl', 4), SIGIL = S('sigil', 3), PILLAR = S('pillar', 5), FLASK = S('flask', 6), SPLASH = S('splash', 4), STAR = S('star', 4), WISP = S('wisp', 4), LANCE = S('lance', 16), GLYPH = S('glyph', 4), SMOKE = S('smoke', 4), MARK = S('mark', 2), BOLT = S('bolt', 3), SPIKE = S('spike', 5), CROW = S('crow', 16), MOTE = S('mote', 4), SPARK = S('spark', 4);
// a burst that plays once and holds its last frame (s.frames, s.dur)
const drawHold = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.frames[Math.min(s.frames.length - 1, Math.floor(s.t / s.dur))], sx, sy, false, null);
const drawOne = (ctx, s, sx, sy, F) => F.drawFrame(ctx, s, s.one, sx, sy, false, null);
// a crow: drawn at the angle it flies, its wings up and down
const drawCrow = (ctx, s, sx, sy, F) => { const b = angIx(s.vx, s.vy, 8); F.drawFrame(ctx, s, CROW[b * 2 + ((s.t >> 2) & 1)], sx, sy, false, null); };
const standing = (p, x, y, w) => !p.dead && Math.abs(p.x - x) < w && Math.abs(p.y - y) < 10;
function floorRun(s, F) { const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null || F.wallAt(s.x + s.vx, s.y, 4, 20)) { s.dead = true; return; } s.y = f; if ((s.t & 7) === 0 && s.trail) F.spawnFx(s.trail, s.x, f); }
// the hexer's mark: a sigil under him (a tracking one creeps after him a while), then it sets, its rune lit, and the
// column comes out of it
function sigilRun(s, F) {
  if (s.track && s.t < 18) { const nx = s.x + F.clamp(F.p.x - s.x, -1.4, 1.4), f = F.floorAt(nx, s.y - 16, s.y + 16); if (f !== null) { s.x = nx; s.y = f; } }
  if (s.t === (s.track ? 18 : 14)) F.rune(s.x, s.y, s.track ? 22 : 26, { w: 14 });
  if (s.t === 40) { F.shoot(s.from, { x: s.x, y: s.y, r: -999, ghost: true, frames: PILLAR, dur: 4, draw: drawHold, life: 20, dmg: s.dmg, think: pillarRun }); F.sfx('cast'); s.dead = true; } }
function pillarRun(s, F) { if (!s.hd && s.t > 2 && s.t < 14 && !F.p.dead && Math.abs(F.p.x - s.x) < 10 && F.p.y > s.y - 64 && F.p.y - 54 < s.y) { F.hurt(s.dmg, s.x); s.hd = true; } }
// the alchemist's flask bursts where it lands and leaves a puddle that eats at him
function flaskEnd(s, F) { const f = F.floorAt(s.x, s.y - 16, s.y + 40); F.sfx('stab'); if (f === null) return; F.shoot(s.from, { x: s.x, y: f, r: -999, ghost: true, frames: SPLASH, dur: 5, draw: drawHold, life: 90, dmg: Math.ceil(s.dmg * 0.5), think: puddleRun }); }
function puddleRun(s, F) { if (s.t % 30 === 10 && standing(F.p, s.x, s.y, 16)) F.hurt(s.dmg, s.x); }
function smokeRun(s, F) { s.vy = -0.15; if (s.t % 30 === 15 && !F.p.dead && Math.abs(F.p.x - s.x) < 18 && Math.abs(F.p.y - 30 - s.y) < 24) F.hurt(s.dmg, s.x); }
// the stormcaller's mark sparks where he stood, and the bolt comes down on it
function markRun(s, F) { if (s.t === 6) F.rune(s.x, s.y, 28, { w: 12 }); if (s.t === 34) { F.shoot(s.from, { x: s.x, y: s.y, r: -999, ghost: true, frames: BOLT, dur: 4, life: 12, dmg: s.dmg, think: boltRun }); F.sfx('shot'); F.shake(3); s.dead = true; } }
function boltRun(s, F) { if (!s.hd && !F.p.dead && Math.abs(F.p.x - s.x) < 10 && F.p.y > s.y - 150 && F.p.y <= s.y + 4) { F.hurt(s.dmg, s.x); s.hd = true; } }
// blood spikes: a runner along the floor that raises a cluster every few steps
function spikeRunner(s, F) { const f = F.floorAt(s.x, s.y - 12, s.y + 12); if (f === null || F.wallAt(s.x + s.vx, s.y, 4, 20)) { s.dead = true; return; } s.y = f; if (s.t % 7 === 1) { F.shoot(s.from, { x: s.x, y: f, r: -999, ghost: true, frames: SPIKE, dur: 4, draw: drawHold, life: 20, dmg: s.dmg, think: spikeRun }); if (F.seen(s.from, 40)) F.sfx('stab'); } }
function spikeRun(s, F) { if (!s.hd && s.t > 3 && s.t < 14 && standing(F.p, s.x, s.y, 9)) { F.hurt(s.dmg, s.x); s.hd = true; } }
// a crow: up and out first, then it hunts him
function crowRun(s, F) { if (s.t === 20) s.home = 0.09; }
// something to do n ticks on (a held spell, the next of a volley): an unseen timer among his shots, void if he falls
function later(e, F, n, fn) { F.shoot(e, { x: e.x, y: e.y, r: -999, ghost: true, draw: () => {}, life: n + 2, think: (s) => { if (s.t === n) { s.dead = true; if (!e.dead && !e.dying) fn(); } } }); }
// the next of a caster's two spells: they take turns
const turn = (e) => (e.pat = (e.pat || 0) ^ 1);
// the astrologer's orb: it hangs at her hand (a sightline drawn to him) and then comes, turning about its own way
function orbRun(s, F) {
  if (s.t < 26) { s.vx = s.vy = 0; if (s.t === 1) F.rune(s.x, s.y, 25, { to: [F.p.x, F.p.y - 30] }); return; }
  if (s.t === 26) { [s.bx, s.by] = F.leadAim(s.x, s.y, 1.9, 0.4); s.a = 0; if (F.seen(s.from, 40)) F.sfx('cast'); }
  s.a += 0.16; const n = Math.hypot(s.bx, s.by) || 1; s.vx = s.bx - (s.by / n) * Math.sin(s.a) * 1.8; s.vy = s.by + (s.bx / n) * Math.sin(s.a) * 1.8;
}
// the cultist's ember lands and burns a while on the floor where it fell
function emberEnd(s, F) { const f = F.floorAt(s.x, s.y - 20, s.y + 30); if (f === null) return; F.spawnFx('fire', s.x, f); F.sfx('candle'); F.shoot(s.from, { x: s.x, y: f, r: -999, ghost: true, frames: CRAWL, dur: 4, life: 40, dmg: s.dmg, think: pyreRun }); }
function pyreRun(s, F) { s.vx = 0; if (!s.hd && s.t > 3 && standing(F.p, s.x, s.y, 12)) { F.hurt(s.dmg, s.x); s.hd = true; } if ((s.t & 7) === 0) F.spawnFx('flame', s.x, s.y); }
// the stormcaller's mark at x on the floor about y (none where there is no floor)
function callAt(e, F, x, y, k) { const f = F.floorAt(x, y - 30, y + 160); if (f === null || F.wallAt(x, f, 4, 20)) return null; F.sfx('tick'); return F.shoot(e, { x, y: f, r: -999, ghost: true, frames: MARK, dur: 4, life: 40, dmg: dmgOf(e, F, k), think: markRun }); }
function aimAt(x, y, F, sp, dy = -30) { const p = F.p, a = Math.atan2(p.y + dy - y, p.x - x); return [Math.cos(a) * sp, Math.sin(a) * sp]; }

const B = {};
// The coven keeps a beat: each caster has its own cadence (CAD: how long it lets a spell rest, and where in the beat it
// starts), no two let go in the same breath (a spell from one holds the others a moment), and between spells they
// shift: a few steps to the middle of the band, or the hop-back cast (castBack: down, thrown back off both feet and the
// spell let go in the air) that gives ground and casts in one
const CAD = { cultist: 0.9, hexer: 1.05, alchemist: 1, astrologer: 0.8, lichpriest: 1.1, rimescholar: 0.95, scribe: 0.85, stormcaller: 0.75, haemomancer: 1, illusionist: 1, apprentice: 0.8, augur: 0.9 };
const BACK = { cultist: 1, hexer: 1, alchemist: 1, astrologer: 1, lichpriest: 1, rimescholar: 1, scribe: 1, stormcaller: 1, haemomancer: 1, illusionist: 1, apprentice: 1, augur: 1 };
const cadCd = (e, F, o) => Math.round(F.irnd(o.cd0 ?? 80, o.cd1 ?? 120) * (CAD[e.kind] || 1));
// floor and no wall a hop behind it
const roomBehind = (e, F, d = 30) => { const x = e.x - e.face * d; return F.floorAt(x, e.y - 20, e.y + 24) !== null && !F.wallAt(x, e.y, 6, 36, 20); };
// the spell (or the hop-back cast) begun: true if it began
function letGo(e, F, anim, o) {
  const G = F.G, now = G.tick || 0;
  if (now - (G.covenAt ?? -999) < 22 && G.covenBy !== e) return false;   // another of the coven just cast: wait a breath
  if (!play(e, F, anim)) return false;
  G.covenAt = now; G.covenBy = e; e.cd = cadCd(e, F, o); return true;
}
// keep him in a band: too close, a hop back and a parting spell (now and then); too far, come on; in the band, cast,
// and between spells it shifts to its own distance rather than stand
function band(e, F, near, far, cast = 'cast', o = {}) {
  if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
  if (e.drT > 0) { drift(e, F, near, far); return; }
  if (adx < near && !(e.dg > 0)) { escape(e, F, cast, o); return; }
  if (adx > far) { close(e, F, far - 30); return; } e.want = 0; if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
  if (e.cd <= 0 && level(e, F, o.up ?? 90, o.down ?? 60)) {
    // the inner half of the band, room behind, and the last spell was cast standing: give ground with this one
    const back = BACK[e.kind] && !e.wasBack && adx < (near + far) / 2 + 10 && roomBehind(e, F);
    if (letGo(e, F, back ? 'castBack' : cast, o)) { e.wasBack = back; return; }
    e.cd = F.irnd(10, 24); e.drCd = 0; drift(e, F, near, far);   // no turn yet (the tokens, the beat): shift, and try again soon
  }
  else if (e.cd > 0) drift(e, F, near, far);
}
// crowded: a hop back from him casting as it goes (castBack), or a hop back and, landed, a spell at once (a ward bursts
// off him when there is no room behind; a walk off when not even that). On a fair cooldown, so rushing him down works
// once the hop is baited
function escape(e, F, cast, o) {
  e.dg = o.fleeCd ?? 150;
  if (BACK[e.kind] && level(e, F, o.up ?? 90, o.down ?? 60) && roomBehind(e, F, 40)) { F.face(e); if (letGo(e, F, 'castBack', o)) { e.wasBack = true; F.trail(e, 10); return; } }
  if (F.disengage(e, true)) { if (e.mv && e.mv.k !== 'ward') e.mv.after = (q) => { F.face(q); q.cd = 0; if (level(q, F, o.up ?? 90, o.down ?? 60)) letGo(q, F, cast, o); }; return; }
  flee(e, F, o.flee ?? 36);
}
// between spells: a few steps to the middle of its band (or a turn about the floor there), then it faces him again
function drift(e, F, near, far) {
  if (e.drT > 0) { if (--e.drT <= 0 || e.bump) { e.drT = 0; e.bump = 0; F.face(e); play(e, F, 'idle'); e.drCd = F.irnd(16, 36); } return; }
  if (e.drCd > 0) { e.drCd--; return; } if (e.cd < 24) return;
  const adx = Math.abs(F.dx(e)), mid = (near + far) / 2, s = sgn(F.dx(e));
  e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; play(e, F, 'walk'); e.drT = F.irnd(24, 40);
}
B.witch = { poise: 0.2, fly: true,
  free(e, F) { if (e.state !== 'walk') play(e, F, 'walk'); if (!aware(e, F)) { e.vx *= 0.95; e.vy *= 0.95; F.move(e); return; } const p = F.p, side = e.x < p.x ? -1 : 1;
    F.fly(e, p.x + side * 90, p.y - 60 + Math.sin(e.t * 0.04) * 12, 0.08, 1.7); F.face(e);
    if (e.cd <= 0 && Math.abs(F.dx(e)) < 200) { play(e, F, 'cast'); e.cd = F.irnd(80, 120); } },
  cast(e, F) { e.vx *= 0.92; e.vy *= 0.92; F.move(e); F.face(e); if (F.done(e)) rest(e, F); },
  ev(e, F, n, x, y) { if (n === 'hex') { const [vx, vy] = aimAt(x, y, F, 2.2); F.shoot(e, { x, y, vx, vy, r: 4, home: 0.05, parry: true, frames: HEX, dur: 3, life: 160 }); F.sfx('cast'); } else if (n === 'shriek') F.sfx('groan'); else if (n === 'thud') F.sfx('thud'); },
};
// the cultist: a flame that crawls the floor at him, and then an ember thrown up in an arc onto where he stands (its rune
// burning there till it lands)
B.cultist = { poise: 0.2, free: (e, F) => band(e, F, 50, 170, 'cast', { up: 30, down: 30 }), flee: fleeing,
  ev(e, F, n, x, y) { if (n === 'fire' && !turn(e)) { const p = F.p, tx = p.x, ty = F.floorAt(p.x, p.y - 8, p.y + 120) ?? p.y, T = F.clamp(Math.abs(tx - x) / 2.4, 26, 50), g = 0.16;
      F.rune(tx, ty, Math.round(T), { w: 18 }); F.shoot(e, { x, y, vx: (tx - x) / T, vy: (ty - 4 - y - 0.5 * g * T * T) / T, g, r: 5, parry: true, frames: CRAWL, dur: 4, life: 140, onEnd: emberEnd }); F.sfx('candle'); }
    else if (n === 'fire') { const f = F.floorAt(x, y - 20, y + 20) ?? e.y; F.shoot(e, { x: x + e.face * 6, y: f, vx: e.face * 2.2, r: 6, ghost: true, frames: CRAWL, dur: 4, life: 90, think: floorRun, trail: 'flame' }); F.sfx('candle'); F.spawnFx('fire', x, f); } },
};
// the hexer: a sigil that creeps after him and sets; then two either side of him that shut off both ways out (stand fast)
B.hexer = { poise: 0.2, free: (e, F) => band(e, F, 60, 200, 'cast', { up: 140 }), flee: fleeing,
  ev(e, F, n) { if (n !== 'mark') return; const p = F.p, two = !turn(e);
    for (const d of two ? [-46, 46] : [0]) { const x = p.x + d, f = F.floorAt(x, p.y - 8, p.y + 160); if (f === null || F.wallAt(x, f, 4, 20)) continue; F.shoot(e, { x, y: f, r: -999, ghost: true, frames: SIGIL, dur: 6, life: 60, dmg: dmgOf(e, F), think: sigilRun, track: !two }); }
    F.sfx('cast'); },
};
B.alchemist = { poise: 0.2, free: (e, F) => band(e, F, 60, 190, 'cast'), flee: fleeing,
  ev(e, F, n, x, y) { if (n === 'flask') { const dx = F.p.x - x, T = F.clamp(Math.abs(dx) / 2.8, 14, 70), vy = F.clamp((F.p.y - 10 - y - 0.07 * T * T) / T, -5.5, 0); F.shoot(e, { x, y, vx: Math.sign(dx || e.face) * 2.8, vy, g: 0.14, r: 4, frames: FLASK, dur: 3, life: 200, onEnd: flaskEnd }); F.sfx('swing'); } else if (n === 'smash') F.debris(x, y, 6, ['#3a6a2a', '#6aa040', '#b0e070']); },
};
// the astrologer: a fan of three stars; then one orb held at her hand that comes on late, turning as it comes
B.astrologer = { poise: 0.2, free: (e, F) => band(e, F, 60, 210, 'cast', { up: 160 }), flee: fleeing,
  ev(e, F, n, x, y) { if (n === 'stars' && !turn(e)) { F.shoot(e, { x, y, r: 5, parry: true, frames: STAR, dur: 3, life: 200, think: orbRun }); F.sfx('tick'); }
    else if (n === 'stars') { const a0 = Math.atan2(F.p.y - 30 - y, F.p.x - x); for (const d of [-0.35, 0, 0.35]) F.shoot(e, { x, y, vx: Math.cos(a0 + d) * 2.6, vy: Math.sin(a0 + d) * 2.6, r: 4, home: 0.035, parry: true, frames: STAR, dur: 3, life: 150 }); F.sfx('cast'); } },
};
// the lich priest steps out of the air beside you and back into it somewhere else; his wisps follow you
B.lichpriest = { poise: 0.3,
  free(e, F) { if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
    if (adx < 60 && e.cd2 <= 0) { play(e, F, 'vanish'); e.box = [-9999, -9999, 0, 0]; e.harmless = true; e.cd2 = 200; F.sfx('cast'); return; }
    band(e, F, 0, 200, 'cast', { up: 120, cd0: 90, cd1: 130 }); },
  vanish(e, F) { if (F.done(e)) { const p = F.p; for (const d of [140, -140, 100, -100]) { const x = p.x + d, f = F.floorAt(x, p.y - 40, p.y + 40); if (f !== null && x > 20 && x < F.G.rw - 20 && !F.wallAt(x, f, 8, 40)) { e.x = x; e.y = f; break; } } F.face(e); play(e, F, 'appear'); } },
  appear(e, F) { if (F.done(e)) { e.box = null; e.harmless = false; rest(e, F, 20); } },
  ev(e, F, n, x, y) { if (n === 'wisps') { for (const d of [-1, 1]) F.shoot(e, { x, y: y - 6 * d, vx: e.face * 1.2, vy: d * 1.4, r: 4, home: 0.06, frames: WISP, dur: 4, life: 220, parry: true }); F.sfx('groan'); } else if (n === 'wail') F.sfx('groan'); },
};
// the rime scholar: a sightline, then one lance thrown where he is going; then three in a fan, one after another
const lance = (e, F, x, y, vx, vy) => { F.shoot(e, { x, y, vx, vy, r: 4, stick: 30, parry: true, set: LANCE, draw: drawAngled, life: 120 }); F.sfx('stab'); };
B.rimescholar = { poise: 0.2, free: (e, F) => band(e, F, 60, 220, 'cast', { up: 120 }), flee: fleeing,
  ev(e, F, n, x, y) { if (n !== 'lance') return;
    if (turn(e)) { F.rune(x, y, 18, { to: [F.p.x, F.p.y - 30] }); later(e, F, 18, () => { const [vx, vy] = F.leadAim(x, y, 5.2, 0.6); lance(e, F, x, y, vx, vy); }); return; }
    const [vx, vy] = aimAt(x, y, F, 4.6); [-0.24, 0, 0.24].forEach((a, i) => later(e, F, 1 + i * 9, () => lance(e, F, x, y, vx * Math.cos(a) - vy * Math.sin(a), vx * Math.sin(a) + vy * Math.cos(a)))); },
};
B.scribe = { poise: 0.2, free: (e, F) => band(e, F, 60, 200, 'cast'), flee: fleeing,
  ev(e, F, n, x, y) { if (n === 'glyph') { const [vx, vy] = aimAt(x, y, F, 2.8); F.shoot(e, { x: x + e.face * 6, y, vx, vy, r: 4, parry: true, one: GLYPH[(e.t >> 3) & 3], draw: drawOne, life: 140 }); F.sfx('tick'); } },
};
B.thurifer = { poise: 0.2,
  free(e, F) { if (!aware(e, F)) return; if (close(e, F, reach(e, F, 'cast') - 6)) return; F.face(e); if (e.cd <= 0 && level(e, F, 40)) { play(e, F, 'cast'); e.cd = F.irnd(60, 90); } },
  ev(e, F, n, x, y) { if (n === 'smoke') { F.shoot(e, { x, y, r: -999, ghost: true, frames: SMOKE, dur: 18, draw: drawHold, life: 72, dmg: dmgOf(e, F, 0.4), think: smokeRun }); } },
};
// the stormcaller: one bolt called down where he stands; then three that walk the floor after him, a step at a time
B.stormcaller = { poise: 0.2, free: (e, F) => band(e, F, 60, 230, 'cast', { up: 160 }), flee: fleeing,
  ev(e, F, n) { if (n !== 'call') return; const p = F.p;
    if (turn(e)) { callAt(e, F, p.x, p.y, 1.2); return; }
    const s = sgn(p.x - e.x); let x = p.x - s * 40, y = p.y;
    for (let i = 0; i < 3; i++) later(e, F, 1 + i * 13, () => { if (i) x += F.clamp(F.p.x - x, -40, 40); callAt(e, F, x, y, 1); }); },
};
B.haemomancer = { poise: 0.2, free: (e, F) => band(e, F, 50, 170, 'cast', { up: 30, down: 30 }), flee: fleeing,
  ev(e, F, n, x, y) { if (n === 'cut') { F.blood(x, y, 3, e.face, 0.6); F.sfx('stab'); } else if (n === 'spikes') { const f = F.floorAt(x, y - 30, y + 30) ?? e.y; F.shoot(e, { x: x + e.face * 14, y: f, vx: e.face * 2.6, r: -999, ghost: true, frames: SPIKE, draw: () => {}, life: 60, dmg: dmgOf(e, F), think: spikeRunner }); } },
};
// the illusionist: two more of him (they cast harmless light and burst when struck)
B.illusionist = { poise: 0.2,
  free(e, F) { if (!e.decoy && e.cd2 <= 0 && aware(e, F) && Math.abs(F.dx(e)) < 200) { F.face(e); play(e, F, 'split'); e.cd2 = 600; return; } band(e, F, 70, 200, 'cast', { flee: 30, fleeCd: 120 }); },
  flee: fleeing,
  ev(e, F, n, x, y) {
    if (n === 'split') { for (const d of [-50, 50]) { const xx = e.x + d, f = F.floorAt(xx, e.y - 30, e.y + 30); if (f === null || F.wallAt(xx, f, 8, 40)) continue; const o = F.spawn('illusionist', xx, f, { lv: e.lv, decoy: true, harmless: true }); if (o) { o.ground = true; o.cd = F.irnd(20, 60); o.cd2 = 9999; F.spawnFx('burst', xx, f - 26); } } F.sfx('cast'); }
    else if (n === 'mote') { const [vx, vy] = aimAt(x, y, F, 2.6); F.shoot(e, { x, y, vx, vy, r: e.decoy ? -999 : 4, home: 0.03, frames: MOTE, dur: 3, life: 130, parry: !e.decoy, dmg: e.decoy ? 0 : dmgOf(e, F) }); F.sfx('cast'); }
  },
};
B.apprentice = { poise: 0.1, free: (e, F) => band(e, F, 90, 180, 'cast', { flee: 50, fleeCd: 80, cd0: 70, cd1: 110 }), flee: fleeing,
  ev(e, F, n, x, y) { if (n === 'spark') { const [vx, vy] = aimAt(x, y, F, 3); F.shoot(e, { x, y, vx, vy, r: 3, parry: true, frames: SPARK, dur: 3, life: 100 }); F.sfx('tick'); } },
};
B.augur = { poise: 0.2, free: (e, F) => band(e, F, 60, 200, 'cast', { up: 140 }), flee: fleeing,
  ev(e, F, n, x, y) { if (n === 'crows') { for (const d of [-1.2, 0, 1.2]) F.shoot(e, { x, y, vx: e.face * 1.6 + d, vy: -2.4, r: 4, think: crowRun, draw: drawCrow, life: 200, parry: true }); F.sfx('jump'); } else if (n === 'feathers') F.debris(x, y, 8, ['#08070f', '#13121f', '#30334c']); },
};

// ------------------------------------------------------------------------------------------ the kinds (depth 0)
const K = (name, areas, hp, atk, def, xp, gold, w, h, o = {}) => ({ name, areas, hp, atk, def, xp, gold, w, h, spawn: 'edge', reel: 0, touch: 0.3, ...o });
const kinds = {
  witch: K('Broom Witch', ['chapel', 'stacks', 'observatory', 'ramparts'], 18, 8, 0, 12, [2, 7], 10, 40, { spawn: 'air', fly: true, weak: ['fire', 'thrust'] }),
  cultist: K('Ember Cultist', ['chapel', 'foundry', 'keep'], 20, 9, 0, 11, [2, 6], 8, 52, { weak: ['ice', 'holy'], resist: ['fire'] }),
  hexer: K('Hexer', ['stacks', 'chapel', 'mirrors'], 18, 10, 0, 13, [2, 7], 8, 52, { weak: ['holy', 'slash'], resist: ['dark'] }),
  alchemist: K('Alchemist', ['lab', 'foundry'], 20, 9, 0, 12, [3, 8], 8, 52, { weak: ['storm', 'slash'] }),
  astrologer: K('Astrologer', ['observatory', 'stacks', 'spire'], 18, 9, 0, 13, [3, 8], 8, 52, { weak: ['dark', 'slash'] }),
  lichpriest: K('Lich Priest', ['chapel', 'spire', 'keep'], 40, 13, 1, 30, [6, 14], 8, 56, { bloodless: true, weak: ['holy', 'fire', 'crush'], resist: ['dark', 'ice', 'blood'], rare: 0.4 }),
  rimescholar: K('Rime Scholar', ['observatory', 'stacks'], 20, 10, 0, 13, [2, 7], 8, 52, { weak: ['fire'], resist: ['ice'] }),
  scribe: K('Glyph Scribe', ['stacks', 'chapel', 'lab'], 16, 8, 0, 11, [2, 7], 8, 52, { weak: ['fire', 'slash'] }),
  thurifer: K('Thurifer', ['chapel', 'keep'], 24, 9, 1, 12, [2, 7], 8, 52, { weak: ['dark'], resist: ['holy'] }),
  stormcaller: K('Stormcaller', ['observatory', 'ramparts', 'spire'], 22, 12, 0, 15, [3, 9], 8, 52, { weak: ['earth', 'thrust'], immune: ['storm'] }),
  haemomancer: K('Haemomancer', ['chapel', 'lab', 'keep'], 24, 11, 0, 15, [3, 9], 8, 52, { weak: ['holy'], resist: ['blood'] }),
  illusionist: K('Illusionist', ['mirrors', 'stacks', 'observatory'], 20, 9, 0, 15, [3, 9], 8, 52, { weak: ['holy'], rare: 0.3 }),
  apprentice: K('Apprentice', ['lab', 'stacks', 'chapel'], 12, 6, 0, 6, [1, 4], 7, 46, { weak: ['slash'] }),
  augur: K('Crow Augur', ['observatory', 'chapel', 'ramparts'], 22, 10, 0, 14, [3, 8], 8, 52, { weak: ['fire', 'storm'] }),
};

const IDLE = { idle: 1, walk: 1 };
export default {
  id: 'casters', name: 'The Coven', kinds,
  init(e, F) { play(e, F, 'idle'); e.cd = Math.round(F.irnd(24, 96) * (CAD[e.kind] || 1)); e.cd2 = e.decoy ? 9999 : 0; e.kb = 0; e.pz = 0; e.wait = 0; },
  think(e, F) {
    if (!F.an(e)) return; const b = B[e.kind];
    if (e.decoy && (e.t > 480 || F.p.dead)) { F.spawnFx('burst', e.x, e.y - 26); F.gone(e); return; }
    if (e.kb) { stepBy(e, F, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0 && !e.decoy) e.cd2--; if (e.dg > 0) e.dg--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    run(e, F, b);
    const s = e.state;
    if (IDLE[s]) { if (F.p.dead && !b.fly) { if (s === 'walk') rest(e, F); return; } b.free(e, F); if (IDLE[e.state] && e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 18, e.want + 8); }
    else if (b[s]) b[s](e, F);
    else if (F.done(e)) rest(e, F);
    if (b.fly && s === 'hurt') { e.vx *= 0.9; e.vy *= 0.9; F.move(e); }
  },
  hit(e, dmg, a, F) {
    if (e.decoy) { F.spawnFx('burst', e.x, e.y - 26); F.sfx('candle'); F.gone(e); return false; }   // a decoy bursts like soap
    const b = B[e.kind]; if (e.state === 'vanish' || e.state === 'appear') return false; if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !IDLE[e.state] && e.state !== 'hurt', by = a.cls === 'heavy' || e.pz >= e.hpMax * b.poise * (busy ? 2 : 1);
    if (by && (e.ground || b.fly)) { e.pz = 0; play(e, F, 'hurt'); e.kb = b.fly ? 0 : Math.sign(e.x - F.p.x) * 2; if (b.fly) e.vx = Math.sign(e.x - F.p.x) * 2; e.cd = Math.max(e.cd, 14); e.box = null; e.harmless = false; }
    return true;
  },
  die(e, F) { play(e, F, 'death'); e.vx = 0; e.box = null; return true; },
  dieThink(e, F) {
    run(e, F, B[e.kind]);
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
};
