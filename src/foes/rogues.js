// Rogues of the Gallowswood road: footpads with cudgels, knife throwers in the hedges, the cutpurse who takes your
// gold and runs (kill him before he is off the screen and it falls where he dies), and poachers with crossbows.
// Painted by tools/art/foes/rogues.mjs (atlas foe_rogues). Pure behaviour: no imports.
// ==== drill: the same in the garrison's four families (knights, servants, constructs, casters); each module carries its
// own copy because a family module imports nothing
const TAU = Math.PI * 2;
const names = (pre, s, n) => Array.from({ length: n }, (_, i) => `${pre}_s_${s}_${i}`);
const angIx = (vx, vy, n) => ((Math.round((Math.atan2(vy, vx) / TAU) * n) % n) + n) % n;
const sgn = (v) => (v < 0 ? -1 : 1);
// a point on his screen (the world view: G.ww x G.wh)
const onScreen = (F, x, y, m = 0) => { const G = F.G, c = G.cam, w = G.ww, h = G.wh; return x > c.x - m && x < c.x + w + m && y > c.y - m && y < c.y + h + m; };

// ------------------------------------------------------------------------------------------ the drill every kind shares
function play(e, F, anim, state = anim) { if (!F.engage(e, anim)) return; e.anim = anim; e.at = 0; e.state = state; e.fi = -1; e.hd = false; e.bump = 0; }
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
  return F.aware(e);   // (src/foes.js: one wake test for every family)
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
function flee(e, F, t) { if (F.disengage(e, false)) return; e.face = -sgn(F.dx(e)); play(e, F, 'walk', 'flee'); e.fleeT = t; }
function fleeing(e, F) { if (e.bump || --e.fleeT <= 0) { F.face(e); rest(e, F, Math.min(e.cd, 12)); } }
const level = (e, F, up = 40, down = 24) => { const dy = F.dy(e); return dy > -up && dy < down; };
// dust where something heavy meets the floor
function slam(F, x, y, n = 4) { const f = F.floorAt(x, y - 16, y + 24) ?? y; F.spawnFx('dust', x, f); F.shake(n); F.sfx('thud'); F.debris(x, f - 2, 5, ['#30334c', '#495070', '#727ea0', '#5e5450']); }
// an angle-drawn missile: the frame painted at the angle it flies (kept when it sticks); s.set is its frame names
function drawAngled(ctx, s, sx, sy, F) { if (!s.stuck) s.ai = angIx(s.vx, s.vy, s.set.length); F.drawFrame(ctx, s, s.set[s.ai], sx, sy, false, null); }
// ==== end drill
const S = (n, k) => names('rg', n, k);
const KNIFE = S('knife', 16), BOLT = S('bolt', 16);
function aimAt(x, y, F, sp, dy = -30) { const p = F.p, a = Math.atan2(p.y + dy - y, p.x - x); return [Math.cos(a) * sp, Math.sin(a) * sp]; }
// keep him in a band: too close, `away` (a hop, a walk off); too far, come on; in the band, shoot, and between shots a
// few steps to his own distance
function band(e, F, near, far, away, o = {}) {
  if (!aware(e, F)) return; const adx = Math.abs(F.dx(e));
  if (adx < near && e.cd2 <= 0) { away(e, F); e.cd2 = o.awayCd ?? 120; return; }
  if (e.drT > 0) { if (--e.drT <= 0 || e.bump) { e.drT = 0; e.bump = 0; F.face(e); play(e, F, 'idle'); e.drCd = F.irnd(24, 48); } return; }
  if (adx > far) { close(e, F, far - 30); return; } e.want = 0; if (e.state === 'walk') play(e, F, 'idle'); F.face(e);
  if (e.cd <= 0 && level(e, F, o.up ?? 80, o.down ?? 50)) { play(e, F, 'attack'); e.cd = F.irnd(o.cd0 ?? 70, o.cd1 ?? 110); }
  else if (e.cd > 30 && !(e.drCd-- > 0)) { const s = sgn(F.dx(e)), mid = (near + far) / 2; e.face = adx < mid - 20 ? -s : adx > mid + 30 ? s : Math.random() < 0.5 ? s : -s; play(e, F, 'walk'); e.drT = F.irnd(24, 40); }
}
// how much the cutpurse takes: a tenth of the purse, at least a little, at most a fair haul
const haul = (gold) => Math.min(gold, Math.max(8, Math.min(120, Math.round(gold * 0.1))));

const B = {};
// the footpad: walks up with the cudgel on his shoulder, raises it high behind his head (a long tell) and brings it
// down in front of him; the blow knocks dust out of the road. Near enough still, a second blow follows the first (raised
// again from the shoulder, its own tell); then a backstep hop out of reach, and he stalks in again
B.footpad = { poise: 0.35, heavy: true,
  free(e, F) { if (!aware(e, F)) return; if (close(e, F, reach(e, F, 'attack') - 4)) return; F.face(e); if (e.cd <= 0 && level(e, F, 36)) { play(e, F, 'attack'); e.n2 = 0; e.cd = F.irnd(50, 80); } },
  attack(e, F) { if (!F.done(e)) return; F.face(e);
    if (!e.n2 && Math.abs(F.dx(e)) < reach(e, F, 'attack') + 10 && level(e, F, 36) && Math.random() < 0.6) { e.n2 = 1; play(e, F, 'attack'); seek(e, F, 1); return; }
    rest(e, F); if (F.hopBack(e)) e.mv.after = (q) => { q.cd = Math.max(q.cd, 30); }; },
  ev(e, F, n, x, y) { if (n === 'thud') { const f = F.floorAt(x, y - 20, y + 30); if (f !== null) { F.spawnFx('dust', x, f); F.shake(2); } F.sfx('thud'); } },
};
// the hedge-knife: keeps his distance (a hop back when you crowd him, and a knife thrown as he lands, at where you are
// going) and throws overhand from behind his head
B.hedgeknife = { poise: 0.25,
  free: (e, F) => band(e, F, 70, 190, (e2, F2) => { F2.face(e2); play(e2, F2, 'hop'); F2.jump(e2, 3.2, -e2.face * 2.2); }),
  hop(e, F) { if (F.frame(e) >= 2 && !e.ground) hold(e, F, 2); if (e.ground && F.frame(e) >= 1 && e.vy >= 0) { e.vx = 0; if (F.done(e)) { F.face(e); rest(e, F, 0); e.part = 1; play(e, F, 'attack'); e.cd = F.irnd(70, 110); } } },
  ev(e, F, n, x, y) { if (n === 'knife') { const [vx, vy] = e.part ? F.leadAim(x, y, 4.4, 0.45, 26) : aimAt(x, y, F, 4.4, -26); e.part = 0; F.shoot(e, { x, y, vx, vy: vy - 0.6, g: 0.05, r: 4, stick: 40, parry: true, set: KNIFE, draw: drawAngled, life: 120 }); F.sfx('swing'); } },
};
// the cutpurse: runs at you bent low with his hand out; if the hand finds you he has your purse and is off with it
B.waylayer = { poise: 0.15,
  free(e, F) {
    if (e.loot) { play(e, F, 'flee', 'flee'); e.face = -sgn(F.dx(e)); return; }
    if (!aware(e, F)) { if (e.state !== 'idle') rest(e, F); return; }
    F.face(e); const adx = Math.abs(F.dx(e));
    if (adx < 34 && e.cd <= 0 && level(e, F, 30, 20)) { play(e, F, 'attack'); e.cd = F.irnd(40, 70); return; }
    if (e.anim !== 'run') play(e, F, 'run', 'walk');
    const r = stepBy(e, F, e.face * 2.3); if (r) { rest(e, F); e.wait = 30; }
  },
  attack(e, F) {
    if (e.hd && !e.loot) { const s = F.G.save, n = haul(s.gold); if (n > 0) { s.gold -= n; e.loot = n; F.number(e.x, e.y - 50, '-' + n, '#f7d564'); F.sfx('coin'); } }
    if (F.done(e)) { if (e.loot) { e.face = -sgn(F.dx(e)); play(e, F, 'flee', 'flee'); e.fleeT = 0; } else rest(e, F); }
  },
  // off with it: he runs from you; at a wall he turns and dodges past; once well off the screen he is gone, and so is it
  flee(e, F) {
    e.fleeT++; if (e.ground) { const r = stepBy(e, F, e.face * 2.7); if (r === 1 || r === 2) { if (r === 2) { F.jump(e, 4.2, e.face * 2.7); } else e.face = -e.face; } }
    if (e.fleeT > 60 && !F.seen(e, 80)) { e.loot = 0; F.gone(e); }
  },
};
// the poacher: kneels to shoot (the stock comes to his cheek and he holds it there), stands to span the bow again
// crowded, he hops back and kneels to loose a parting bolt as he lands (no room behind: he walks off)
B.poacher = { poise: 0.25,
  free: (e, F) => band(e, F, 60, 230, (e2, F2) => { if (F2.hopBack(e2, 1.1)) e2.mv.after = (q) => { F2.face(q); play(q, F2, 'attack'); q.cd = F2.irnd(90, 140); }; else flee(e2, F2, 40); }, { up: 70, down: 60, cd0: 90, cd1: 140, awayCd: 160 }), flee: fleeing,
  attack(e, F) { if (F.done(e)) play(e, F, 'reload'); },
  ev(e, F, n, x, y) { if (n === 'bolt') { const [vx, vy] = aimAt(x, y, F, 6, -24); F.shoot(e, { x, y, vx, vy, g: 0.02, r: 3, stick: 50, parry: true, set: BOLT, draw: drawAngled, life: 120 }); F.sfx('shot'); } },
};

// ------------------------------------------------------------------------------------------ the kinds (depth 0)
const K = (name, hp, atk, def, xp, gold, w, h, o = {}) => ({ name, areas: ['woods'], hp, atk, def, xp, gold, w, h, spawn: 'edge', reel: 0, touch: 0.3, ...o });
const kinds = {
  footpad: K('Gallows Footpad', 26, 10, 0, 12, [2, 7], 8, 58, { weak: ['thrust', 'fire'], turns: { far: ['rush'], near: ['feint', 'behind'] } }),
  hedgeknife: K('Hedge-Knife', 18, 8, 0, 11, [2, 6], 8, 58, { weak: ['slash', 'fire'], turns: { far: ['leap', 'rush'], near: ['feint', 'behind'] } }),
  waylayer: K('Waylayer', 12, 4, 0, 8, [1, 4], 7, 50, { weak: ['slash', 'crush'], turns: { far: ['leap', 'rush'], near: ['twice'] } }),
  poacher: K('Poacher', 20, 10, 0, 13, [3, 8], 8, 58, { weak: ['slash', 'storm'], rare: 0.3 }),
};

const IDLE = { idle: 1, walk: 1 };
export default {
  id: 'rogues', name: 'Rogues of the Road', kinds,
  init(e, F) { play(e, F, 'idle'); e.cd = F.irnd(30, 70); e.cd2 = 0; e.kb = 0; e.pz = 0; e.wait = 0; e.loot = 0; e.fleeT = 0; },
  think(e, F) {
    if (!F.an(e)) return; const b = B[e.kind];
    if (e.kb) { stepBy(e, F, e.kb); e.kb = Math.abs(e.kb) < 0.3 ? 0 : e.kb * 0.8; }
    if (e.cd > 0) e.cd--; if (e.cd2 > 0) e.cd2--; if (e.pz > 0) e.pz = Math.max(0, e.pz - e.hpMax * 0.003);
    run(e, F, b);
    const s = e.state;
    if (IDLE[s]) { if (F.p.dead && !e.loot) { if (s === 'walk') rest(e, F); return; } b.free(e, F); if (IDLE[e.state] && e.cd > 0 && e.aw && e.want) F.weave(e, e.want - 18, e.want + 8); }
    else if (b[s]) b[s](e, F);
    else if (F.done(e)) { if (e.loot) play(e, F, 'flee', 'flee'); else rest(e, F); }
  },
  hit(e, dmg, a, F) {
    const b = B[e.kind]; if (e.hp - dmg <= 0) return true;
    e.pz += dmg; const busy = !IDLE[e.state] && e.state !== 'hurt' && e.state !== 'flee', by = a.cls === 'heavy' || e.pz >= e.hpMax * b.poise * (busy ? 2 : 1);
    if (by && e.ground) { e.pz = 0; play(e, F, 'hurt'); e.kb = Math.sign(e.x - F.p.x) * 2; e.cd = Math.max(e.cd, 14); }
    return true;
  },
  // he falls; what the cutpurse took spills out of the purse where he falls
  die(e, F) {
    if (e.loot) { let n = e.loot; e.loot = 0; const G = F.G; while (n > 0) { const v = Math.min(n, Math.max(5, Math.ceil(n / 4))); n -= v; G.drops.push({ type: 'coin', x: e.x + F.rnd(-6, 6), y: e.y - 30, vx: F.rnd(-1.6, 1.6), vy: F.rnd(-4, -2.4), t: 0, rest: false, v }); } F.sfx('coin'); }
    play(e, F, 'death'); e.vx = 0; e.box = null; return true;
  },
  dieThink(e, F) {
    run(e, F, B[e.kind]);
    if (e.vy >= 0) { const f = F.floorAt(e.x, e.y - 2, e.y + Math.max(1, e.vy) + 1); if (f !== null) { e.y = f; e.vy = 0; } else { e.vy = Math.min(6, e.vy + 0.25); e.y += e.vy; } } else { e.vy += 0.25; e.y += e.vy; }
    if (F.done(e)) F.gone(e);
  },
};
