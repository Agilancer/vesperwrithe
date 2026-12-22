// The Funeral Acrobat (Black Procession 35, the clock tower): what he does beside the roster's juggle, bowl and trapeze.
//   the great skull  it is under him while he is in his first form, and has rolled just as far as he has gone. Bowled, it goes
//           out down the floor and comes back (struck, it is turned and comes home at a walk); while it is away he is in his
//           second form, bent over backward on hands and foot. The change is played, not cut: off it with a somersault and a
//           bow to somebody else (takebow), up on to it again when it has come home (takebow2)
//   cortege the introduction: on his feet on the skull, one leg a lantern's arm behind him, his face to the roof (the tell,
//           long); then the skull is kicked away down the floor and he dives after it and rides it home. Jump the skull and
//           he is on his hands in front of you; or stand off more than six paces. In his second form he takes hold of his own
//           ankles, rocks back, and comes as a wheel, once over and on past where you stood: jump it, or dash back
//           out of it before he is over the top (through it only while he is still rocking)
//   sleight (his guard) a blow that finds him idle or walking meets nobody: he has gone over backward and come down on his
//           other hand (second form: he is flat on the floor and it goes over him). He has to find his balance after it: that
//           is the opening. A piercing blow is not fooled
//   bowl, in the second form: he looks at you between his own knees and bowls one lantern through them along the floor
// Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const RED = ['#4d0a1c', '#7a1124', '#a81d2b', '#d2433a', '#ee7a55'], CRAPE = ['#2d3060', '#545b95', '#8a94bc', '#c2d1de', '#e6f9f5'];
const BITS = ['#9c8c74', '#e8dcbc', '#ffc23c', '#c83a0c'], HEMP = [['#d7b87d', '#b38f5f', '#8b644d'], ['#8b644d', '#8b644d', '#644040'], ['#b38f5f', '#8b644d', '#644040'], ['#644040', '#644040', '#402531']];
const INK = '#140d1f', R0 = 72 / (2 * Math.PI);
const free = (e) => e.action === 'idle' || e.action === 'march';
const spot = (e, F, at) => { const an = F.an(e), p = an && an.cl && an.cl[at] && an.cl[at][F.frame(e)]; return p || null; };
// the move he means to make next, in either form
const next = (e) => (e.changed ? ['juggle', 'cortege', 'bowl', 'trapeze'][e.n2 % 4] : ['juggle', 'bowl', 'trapeze', 'cortege'][e.n1 % 4]);
const turn = (px) => 'great' + ((Math.round(px / 3) % 24) + 24) % 24;
// where the skull under him is in the room (null: it is not under him)
const under = (e, F) => { const p = spot(e, F, 'great'); return p && p[1] < 50 ? e.x + e.face * p[0] : null; };
const ground = (F, x, y) => F.floorAt(x, y - 24, y + 28);

// the great skull bowled: out along the floor, slower, and home
function bowl(e, F, X) {
  const d = Math.sign(F.p.x - e.x) || e.face, x0 = e.x + d * 13;
  e.changed = true; e.great = null; e.backAt = e.t + 236; e.out = true; F.sfx('grind'); F.shake(2); F.spawnFx('dust', x0, e.y - 1);
  X.shoot(e, F, x0, e.y - R0, d * 3.2, 0, { r: 10, life: 200, roll: e.roll || 0,
    think(s) {
      const fy = ground(F, s.x + s.vx * 2, e.y); if (fy == null) { s.back = true; s.vx = 0; } else s.y = fy - R0;
      if (s.t > 44 && !s.back) { s.vx *= 0.86; if (Math.abs(s.vx) < 0.4) s.back = true; }
      if (s.back) { s.vx = F.clamp(s.vx + (Math.sign(e.x - s.x) || 1) * 0.17, -4.4, 4.4); if (Math.abs(e.x - s.x) < 34) s.dead = true; }
      s.roll += s.vx; if (s.t % 9 === 0) F.spawnFx('dust', s.x, s.y + R0 - 1);
      if (e.dead) s.dead = true;
    },
    draw(ctx, s, x, y, F2) { F2.drawFrame(ctx, e, turn(s.roll), x, y + R0, false, null); },
    onEnd(s) { e.out = false; e.great = { x: s.x - s.vx, y: s.y + R0, vx: s.vx * 0.5, roll: s.roll, still: 0 }; if (Math.abs(e.x - s.x) > 40) F.sfx('knock'); } });
}
// lying by itself, or coming home
function roll(e, F) {
  const g = e.great; if (!g) return; const j = F.frame(e), up = e.action === 'takebow2';
  if (up) { g.vx = F.clamp(e.x - g.x, -4.4, 4.4); }
  else if (e.t >= e.backAt && !e.dying) { const d = e.x - g.x; g.vx = Math.abs(d) < 30 ? g.vx * 0.7 : F.clamp(g.vx + Math.sign(d) * 0.16, -3.2, 3.2); if (e.t > e.backAt + 170 && Math.abs(d) >= 30) { g.x = e.x - e.face * 28; g.vx = 0; F.spawnFx('dust', g.x, e.y - 1); } }
  else g.vx *= 0.9;
  if (Math.abs(g.vx) < 0.12) { g.vx = 0; g.still++; } else g.still = 0;
  const nx = g.x + g.vx, fy = ground(F, nx, e.y); if (fy == null || F.solid(nx + Math.sign(g.vx) * 10, fy - 8)) { if (!up) g.vx = 0; else g.x = nx; } else { g.x = nx; g.y = fy; g.roll += g.vx; }
  if (up && j >= 3) { e.changed = false; e.roll = g.roll; e.skx = e.x; e.great = null; F.sfx('thud'); F.spawnFx('dust', e.x, e.y - 1); e.n1 = Math.max(e.n1, 2); }
}
// a lantern along the floor, turning over as it goes
function lantern(e, F, x, X) {
  const d = Math.sign(F.p.x - e.x) || e.face;
  X.shoot(e, F, x, e.y - 5, d * 2.9, 0, { r: 5, life: 110, dur: 4, frames: ['shot0', 'shot1', 'shot2', 'shot3'], think(s) { const fy = ground(F, s.x + s.vx, e.y); if (fy == null) s.vy = 2; else s.y = fy - 5; }, onEnd(s) { F.debris(s.x, s.y, 6, BITS); F.sfx('knock'); } });
}
// what is heard and felt on a key (once, as it comes)
function beat(e, F, j) {
  const a = e.anim, dust = (dx) => F.spawnFx('dust', e.x + e.face * dx, e.y - 1);
  if (a === 'cortege') { if (j === 3) F.sfx('creak'); if (j === 6) { F.sfx('grind'); F.shake(3); dust(-4); } if (j === 7 || j === 8) dust(4); if (j === 10) F.sfx('knock'); }
  else if (a === 'cortege2') { if (j === 3) { F.sfx('creak'); e.tossAt = e.t; } if (j === 6) { F.sfx('swingHeavy'); dust(-8); } if (j === 8) dust(-6); if (j === 11) { F.sfx('thud'); dust(0); } }
  else if (a === 'trapeze' || a === 'trapeze2') { if (j === 1 || j === 3) F.sfx('creak'); if (j === 6) F.sfx('swingHeavy'); if (j === 11) F.sfx('knock'); }
  else if (a === 'bowl') { if (j === 3) F.sfx('creak'); if (j === 11) { F.sfx('knock'); dust(-3); } }
  else if (a === 'takebow') { if (j === 3) F.sfx('toll'); if (j === 9) dust(8); }
  else if (a === 'sleight') { if (j === 2) F.sfx('swing'); if (j === 6) { F.sfx('knock'); dust(0); } }
  else if (a === 'sleight2') { if (j === 2) { F.sfx('thud'); dust(-20); dust(16); } }
  else if (a === 'juggle' && j === 6) F.shake(1);
}

export default {
  n: 35,
  drill: ['cortege'],
  range: { cortege: 98 },
  stats: { bits: BITS },
  // the ends of his crape: at the wrist of the hand that holds a lantern, at an ankle, and the tail of his sash
  cloth: [
    { at: 'wrF', w: [3, 3, 2, 2, 2, 1], seg: 3, ramp: CRAPE, layer: 'back', g: 0.16, drag: 0.9 },
    { at: 'anN', w: [2, 3, 2, 2, 2, 1], seg: 3, ramp: CRAPE, layer: 'back', g: 0.15, drag: 0.9 },
    { at: 'sash', w: [3, 3, 3, 3, 3, 2], seg: 3, ramp: RED, layer: 'front', fork: true, g: 0.18, drag: 0.88 },
  ],
  flame: { wicks: 'fl', size: 1, rate: 0.55, embers: 0.04, cap: 12, spread: 0.6 },
  init(e) { Object.assign(e, { roll: 0, skx: e.x, n1: 0, n2: 0, slipAt: e.t + 60, great: null, backAt: 0, beatAt: '', lastAct: '' }); },
  // too near for the parade, and no room to hop back for it (tick): the trapeze
  pick: (e, F, k, aim, adx) => (next(e) === 'cortege' && adx < 34 ? 'trapeze' : next(e)),
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'bowl') { if (e.changed) { lantern(e, F, x, X); F.sfx('swing'); } else bowl(e, F, X); return true; }
    if (aim !== 'juggle') return false;
    // the roster's own three, spread and lobbed as ever, each turning over in its own time
    const [vx, vy] = F.leadAim(x, y, 2.75, 0.2, 28);
    for (let i = 0; i < 3; i++) { const a = (i - 1) * 0.24, c = Math.cos(a), s = Math.sin(a), f = [0, 1, 2, 3].map((n) => 'shot' + ((n + i) % 4)); X.shoot(e, F, x, y, vx * c - vy * s, vx * s + vy * c, { frames: f, dur: 4, g: 0.07, bounce: 2, r: 6, onEnd(q) { F.debris(q.x, q.y, 6, BITS); F.sfx('knock'); } }); }
    return true;
  },
  hit(e, dmg, a, F, X) {
    if (e.action === 'sleight') return F.frame(e) < 6 && !(a && a.pierce) ? false : undefined;
    if (dmg > 0 && dmg < e.hp && free(e) && a && !a.pierce && !a.quiet && !a.echo && e.t >= e.slipAt) { e.slipAt = e.t + 440; F.afterimage(e); X.act(e, F, e.changed ? 'sleight2' : 'sleight'); e.action = 'sleight'; F.sfx('swing'); return false; }
  },
  landed(e, F) { if (e.action === 'cortege') F.p.vx = e.face * 3.4; },
  tick(e, F, k, X) {
    const j = F.frame(e), key = e.anim + j; if (key !== e.beatAt) { e.beatAt = key; beat(e, F, j); }
    if (e.action !== e.lastAct) { e.lastAct = e.action; if (k.drill.includes(e.action)) { if (e.changed) e.n2++; else e.n1++; e.turnAt = e.turn; } }
    else if (e.turn !== (e.turnAt ?? 0) && free(e)) { e.turnAt = e.turn; if (e.changed) e.n2++; else e.n1++; }   // the core has gone on to his next blow (the end of his beat, nobody in reach): so do these
    // the skull under him has rolled as far as it has gone
    const u = under(e, F); if (u !== null && !e.changed) { e.roll += u - e.skx; e.skx = u; }
    roll(e, F);
    if (e.action === 'sleight' && j < 6) e.turnT = 0;   // nothing rang: nobody was there
    if ((e.action === 'cortege' || e.action === 'sleight') && a0(e, F) && e.t % 2 === 0) F.afterimage(e);
    if (e.action === 'bowl' && e.changed && e.anim === 'bowl' && F.done(e)) { X.act(e, F, 'takebow'); return true; }   // off it, and his bow
    if (e.action === 'takebow' && F.done(e)) e.soon = true;
    if (e.soon && free(e)) { e.soon = false; e.cd = Math.min(e.cd, 12); }
    if (e.changed && free(e) && e.great && e.t >= e.backAt && Math.abs(e.x - e.great.x) < 34 && !F.p.dead) { X.act(e, F, 'takebow2'); return true; }   // it has come home: up
    // the parade wants room: with a man right under him he hops back first, and then comes
    if (free(e) && e.cd <= 1 && !e.evade && !F.p.dead && next(e) === 'cortege' && Math.abs(F.dx(e)) < 34 && Math.abs(F.dy(e)) < 64) { F.face(e); if (X.canMove(e, F, -34 * e.face)) { X.act(e, F, e.changed ? 'dodge2' : 'dodge'); e.action = 'dodge'; e.evade = 96; F.spawnFx('dust', e.x, e.y - 2); return true; } }
  },
  die(e, F) {
    // how far the skull may roll away from under him before a wall or a drop
    let n = 0; while (n < 66) { const x = e.x - e.face * (n + 14), fy = ground(F, x, e.y); if (fy == null || Math.abs(fy - e.y) > 3 || F.solid(x, e.y - 10)) break; n += 3; } e.rollMax = n;
  },
  under(ctx, e, x, y, F) {
    const g = e.great; if (g) { const st = e.dying ? 99 : g.still; F.drawFrame(ctx, e, st > 26 ? 'greatF' : st > 18 ? 'greatT' : turn(g.roll), x + g.x - e.x, y + g.y - e.y, false, null); }
    // the lights over his wheel are drawn live, under holes cut where the painter's stand: up 8 px and over the top
    if (spot(e, F, 'lt0')) { ctx.save(); ctx.beginPath(); ctx.rect(Math.round(x) - 400, Math.round(y) - 600, 800, 700); for (const n of [0, 1, 2]) { const q = spot(e, F, 'lt' + n); ctx.rect(Math.round(x + e.face * q[0]) - 8, Math.round(y + q[1]) - 19, 16, 22); } ctx.clip('evenodd'); e.cut = true; }
    const p = spot(e, F, 'great'); if (!p || p[1] > 50) return;
    // the skull is drawn live, under a hole cut in his picture where the painter's stands
    const j = F.frame(e), dead = e.anim === 'death', w = dead ? e.x + e.face * Math.max(p[0], -(e.rollMax ?? 66)) : e.x + e.face * p[0], X0 = Math.round(x + e.face * p[0]);
    F.drawFrame(ctx, e, dead && j >= 14 ? 'greatF' : dead && j === 13 ? 'greatT' : turn((e.roll || 0) + w - (e.skx ?? w)), x + w - e.x, y, false);
    ctx.save(); ctx.beginPath(); ctx.rect(X0 - 400, Math.round(y) - 600, 800, 700); const top = dead && j >= 7 ? 25 : 20; ctx.rect(X0 - 15, Math.round(y) - top, 30, top + 1); ctx.clip('evenodd'); e.cut = true;
  },
  over(ctx, e, x, y, F) {
    if (e.cut) { ctx.restore(); e.cut = false; }
    if (spot(e, F, 'lt0')) { const t = F.clamp(e.t - (e.tossAt ?? e.t), 0, 27), up = Math.round((t - 16) ** 2 / 32 - 8); for (const n of [0, 1, 2]) { const q = spot(e, F, 'lt' + n); F.drawFrame(ctx, e, 'lamp' + (((e.t >> 2) + n) % 4), x + e.face * q[0], y + q[1] + up); } }
    // his ropes go on up out of the picture into the dark
    const bN = spot(e, F, 'brN'); if (!bN) return; const X = (q) => x + e.face * q[0], Y = (q) => Math.round(y + q[1]);
    ['F', 'N'].forEach((s, near) => {
      const b = spot(e, F, 'br' + s), t = spot(e, F, 'tp' + s), a = b[1] < -149 ? b : t, x0 = X(a), y0 = Y(a), k = (0 - a[0]) / (430 + a[1]);   // both ropes make for one hook, a long way up
      const n = Math.min(240, y0 + 4); if (n <= 0) return;
      ctx.fillStyle = INK; for (let i = 0; i < n; i += 8) ctx.fillRect(Math.round(x0 + e.face * k * i) - 1, y0 - i - 8, 4, 8);
      for (let i = 1; i <= n; i += 2) { const q = (i >> 1) % 3, u = Math.round(x0 + e.face * k * i); ctx.fillStyle = HEMP[near ? 0 : 1][q]; ctx.fillRect(u, y0 - i - 1, 1, 2); ctx.fillStyle = HEMP[near ? 2 : 3][q]; ctx.fillRect(u + 1, y0 - i - 1, 1, 2); }
    });
  },
};
function a0(e, F) { const j = F.frame(e); return e.action === 'cortege' ? j >= 5 && j <= 8 : j >= 2 && j <= 5; }
