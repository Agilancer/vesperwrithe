// The lycans of the Gallowswood: men gone to wolves under the moon. They prowl upright and drop on to their hands to
// run him down; at a spring's length they crouch and leap with the claws out; close to, they sink back and rake a
// claw across him, or (the grey lycan) go in low and bite.
// The Moonhowler's howl brings the grey wolves out of the trees. A family module: see the contract at the top of
// src/foes.js. Art: tools/art/foes/lycans.mjs -> atlas foe_lycans.
import { family, go, since, once, blow, speedOf, toward, near } from './_elements.js';

const level = (e, F, d = 30) => Math.abs(F.dy(e)) < d;
const done = (e, F, cd, rest = 'idle') => { if (F.done(e)) { go(e, F, rest); e.cd = cd; } };
// the hunter's day: far off it runs on all fours, near it prowls upright; a wall or a drop stops it
function hunt(e, F, stop, fast = 2.6, far = 110) {
  const dx = Math.abs(F.dx(e));
  if (dx > far) { if (e.state !== 'run' || e.anim !== 'run') go(e, F, 'run'); if (!toward(e, F, fast, stop)) go(e, F, 'idle'); return; }
  if (toward(e, F, undefined, stop)) { if (e.state !== 'move' || e.anim !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle');
}
// the spring: a crouch (the tell), the leap at where he is, the claws out all the way down, the landing
function spring(e, F, vy, vmax) {
  if (e.state === 'crouch') { if (F.done(e)) { F.face(e); F.jump(e, vy, e.face * Math.min(vmax, Math.max(0.8, (Math.abs(F.dx(e)) - 8) / (vy * 8)))); go(e, F, 'air'); F.sfx('jump'); } return true; }
  if (e.state === 'air') { if (e.vy > 0) blow(e, F); if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land', 'pland'); F.sfx('land'); } return true; }
  if (e.state === 'land') { done(e, F, 50); return true; }
  return false;
}
function swipe(e, F) { if (e.state !== 'attack') return false; blow(e, F); if (once(e, F) === 0) F.sfx('swing'); done(e, F, 40); return true; }
// set on a bough to wait (a pack in the crowns, src/woods.js: placed with opt.perch): still, watching, till he passes
// under it; then it drops through the bough on to him, claws out, and the hunt goes on from where it lands
function perched(e, F) {
  if (!e.perch) return false;
  F.face(e); if (e.state !== 'idle') go(e, F, 'idle');
  const dx = Math.abs(F.dx(e)), dy = F.dy(e);
  if (!F.p.dead && dy > 40 && dy < 300 && dx < (e.perch.range || 64)) {
    e.perch = null; e.y += 4; e.ground = false; e.vy = 0.5; e.vx = e.face * F.clamp(dx / 30, 0.4, 2); go(e, F, 'air'); F.sfx('jump');
  }
  return true;
}
// the first sight of him: it throws its head back and howls (once), quick, and the beasts about it take heart: their
// next blow comes sooner and they run harder a while. Too close to howl, it skips it and hunts
function sighted(e, F) {
  if (e.howled || !F.seen(e, -20) || !level(e, F, 60)) return false; e.howled = true;
  if (Math.abs(F.dx(e)) < 90) return false; F.face(e); go(e, F, 'howl'); return true;
}
function howling(e, F, cd) { e.at++; if (once(e, F) === 0) { F.sfx('groan'); rally(e, F); } done(e, F, cd); }   // played at twice its pace
const KIN = /^(lycans|beasts)$/, kin = (o, F) => !!o.fam && (KIN.test(o.fam) || KIN.test(F.st(o).was || ''));   // the wolves, the hounds and the lycans, whichever family they now stand in
function rally(e, F) {
  for (const o of F.G.enemies) {
    if (o === e || o.dead || o.dying || !kin(o, F) || Math.abs(o.x - e.x) > 220 || Math.abs(o.y - e.y) > 80) continue;
    o.cd = Math.min(o.cd || 0, 8); o.rally = F.G.tick + 300; if (o.pack) o.pack.t = Math.min(o.pack.t, 6);
  }
  e.rally = F.G.tick + 300;
}
// on its cooldown, near him: it prowls to and fro at a length off, facing him, never stood still in his reach
function stalk(e, F, hold) {
  const p = F.p, o = F.G.enemies.find((o) => o !== e && !o.dead && !o.dying && o.ground !== false && Math.abs(o.y - e.y) < 20 && Math.abs(o.x - e.x) < 20);
  if (o) { e.wide = F.G.tick + 40; e.wideS = Math.abs(o.x - p.x) > Math.abs(e.x - p.x) ? -1 : 1; }   // a body at its shoulder: it keeps a stride inside or outside it
  if (e.wide > F.G.tick) hold = Math.max(40, hold + e.wideS * 28);
  const sway = Math.sin((e.t + (e.ph ?? (e.ph = F.irnd(0, 99)))) * 0.05) * 14, d = p.x + (Math.sign(e.x - p.x) || 1) * (hold + sway) - e.x;
  if (Math.abs(d) > 3) { e.face = Math.sign(d); const m = F.walk(e, speedOf(e, F)); F.face(e); if (m) { if (e.state !== 'move' || e.anim !== 'move') go(e, F, 'move'); return; } }
  F.face(e); if (e.state !== 'idle') go(e, F, 'idle');
}
const tok = (e, F) => F.claimToken(e, 1, 140);
const busy = (e, F) => { e.cd = Math.max(e.cd, F.irnd(14, 26)); return false; };   // no turn to strike: footsies instead
// ---- the lycan's predatory kit
// 1. low rake, then a cross-through lunge: it goes in low with its teeth, gathers, and bursts on past him to his back,
//    ghosts streaming off it, and comes up turning round (his moment to punish)
// 2. feint and pounce: a half-step in and a hop back out of his swing, a crouch held for a beat he cannot count, then
//    the leap on to the place he will land (marked on the floor while it flies)
// 3. rising claw: he jumps over its head and it crouches and claws up into the air after him
function kit(e, F) {
  switch (e.state) {
    case 'rake': blow(e, F); if (once(e, F) === 0) F.sfx('swing');
      if (F.done(e)) { if (Math.abs(F.dx(e)) < 80 && level(e, F, 30)) { go(e, F, 'gather', 'crouch'); F.face(e); F.telegraph(e, 'glint', 16, { tip: [12, -36, 12, 12] }); } else { go(e, F, 'idle'); e.cd = 40; } }
      return true;
    case 'gather': {
      F.face(e); F.anim(e, 'dash', true); const st = F.st(e);   // flat out along the floor, claws first (its own drawing)
      if (!F.lunge(e, 6.2, 24, { box: [-6, -52, 40, 48], dmg: Math.ceil(st.atk * 0.9), dec: 0.95, tint: 'ghostR' })) { go(e, F, 'idle'); e.cd = 30; return true; }
      F.sfx('dash'); e.mv.after = (q) => { go(q, F, 'land', 'pland'); q.cd = 60; F.spawnFx('dust', q.x, q.y); };
      return true;
    }
    case 'feint':   // the half-step in: a short burst at him, no claws
      F.face(e); F.anim(e, 'run'); if (!F.lunge(e, 2.8, 8)) return lurk(e, F), true;
      e.mv.after = (q) => { if (F.hopBack(q, 1.1)) q.mv.after = (r) => lurk(r, F); else lurk(q, F); };
      return true;
    case 'lurk':
      F.face(e);
      if (since(e) >= e.lurkN) {
        if (!tok(e, F)) { go(e, F, 'idle'); return busy(e, F), true; }
        const p = F.p, T = 35, tx = p.x + F.clamp((p.vx || 0) * T * 0.8, -90, 90), vx = F.clamp((tx - e.x) / T, -4, 4), fy = F.floorAt(tx, p.y - 30, p.y + 120);
        if (fy !== null) F.rune(tx, fy, T, { w: 18 });
        F.jump(e, 4.4, vx); go(e, F, 'air'); F.sfx('jump'); F.trail(e, 9);
      }
      return true;
    case 'aa':   // (an older state name) straight into the rising claw
      go(e, F, 'rise', 'upclaw'); e.rose = false; return true;
    case 'rise':   // its own drawing: sunk under him looking up, the claws cocked at the hip (the tell), then up through him
      if (!e.rose) F.face(e);
      if (!e.rose && F.frame(e) >= 1 && e.ground) { e.rose = true; F.jump(e, 4.8, e.face * 0.8); F.sfx('swing'); F.trail(e, 6, 'ghostR'); }
      blow(e, F); if (e.rose && e.ground && since(e) > 8 && F.done(e)) { go(e, F, 'land'); F.sfx('land'); } else if (!e.rose && F.done(e)) { go(e, F, 'idle'); e.cd = 30; }
      return true;
  }
  return false;
}
// hop clear of him and crouch, waiting a beat that is never the same twice
function lurk(e, F) { go(e, F, 'lurk', 'crouch'); e.lurkN = F.irnd(18, 32); F.face(e); F.telegraph(e, 'glint', 14, { hold: false, tip: [10, -30, 12, 12] }); }

// ---- the Moonhowler's own
// the howl, with its tell (the crimson flash and a low note) held before the head goes back
function howl(e, F) { F.face(e); go(e, F, 'howl'); e.howlT = F.G.tick + 420; F.telegraph(e, 'heavy', 22); }
const pups = (e) => (e.pups = (e.pups || []).filter((w) => !w.dead && !w.dying)).length;
// one or two grey wolves out of the trees, each on dry, solid ground just off the screen on its side of him (never a
// stepping stone or a river's bed): the nearest such place going outward, then inward. Two of its own alive at most;
// they run as a pack of their own (and bring no more with them)
function callWolves(e, F) {
  const T = F.TILE, wet = (x) => (F.G.room.liquids || []).some((l) => l.kind === 'water' && !l.wade && x >= l.x0 * T && x < (l.x1 + 1) * T);
  const n = Math.min(2 - pups(e), F.rnd() < 0.5 ? 1 : 2), P = e.wpack || (e.wpack = { m: [], t: 30, howled: true });
  for (let j = 0; j < n; j++) { const sd = (j ? -1 : 1) * (Math.sign(e.x - F.p.x) || 1); for (const k of [0.6, 0.7, 0.8, 0.95, 0.5, 0.4, 0.3]) { const x = F.p.x + sd * F.G.ww * k; if (x < 16 || x > F.G.rw - 16 || wet(x)) continue;
    const y = F.floorAt(x, F.p.y - 80, F.p.y + 80, false); if (y !== null) { const w = F.spawn('wolf', x, y, { lv: e.lv, pack: P, side: sd }); if (w) e.pups.push(w); break; } } }
}
// the ring of the howl: a wave along the ground from his feet out to a little past arm's length, in four hard steps.
// Where it meets him while he stands on that floor it hurts a little and shoves him back (a jump clears it). Drawn as
// a true ellipse on the ground's plane, of 2 x 2 dashes on the even grid (never a lone pixel): the near arc pale, the
// far arc a step darker behind his legs, and the last step breaking up
function shockwave(e, F) {
  const cx = e.x, cy = e.y, st = F.st(e), R = 96, N = 24, STEPS = 4;
  const rAt = (t) => 16 + (R - 16) * Math.min(STEPS - 1, Math.floor((t / N) * STEPS)) / (STEPS - 1);
  const s = F.shoot(e, { x: cx, y: -150, ghost: true, pierce: true, life: N, r: 1, dmg: 0 });
  s.think = (q) => {
    q.x = cx; q.y = -150; const r = 16 + (R - 16) * (q.t / N), p = F.p, d = Math.abs(p.x - cx);
    if (!q.hit && !p.dead && Math.abs(p.y - cy) < 18 && d < r + 6 && d > r - 18) { q.hit = true; q.away = Math.sign(p.x - cx) || -p.face; F.hurt(Math.ceil(st.atk * 0.35), cx); }
    if (q.hit && q.t < N && !p.dead) { const nx = p.x + q.away * 2.6; if (!F.solid(nx + q.away * 9, p.y - 12) && !F.solid(nx + q.away * 9, p.y - 44)) p.x = nx; }
  };
  s.draw = (ctx, q, sx, sy) => {
    const step = Math.min(STEPS - 1, Math.floor((q.t / N) * STEPS)), r = rAt(q.t), ry = Math.max(3, r * 0.16), X = sx - (q.x - cx), Y = sy - (q.y - cy) - 2;
    const n = Math.round(r * 0.32) * 2, seen = new Set();
    for (let i = 0; i < n; i++) {
      if (step === STEPS - 1 && i % 3 === 1) continue;   // the last step breaks up in whole dashes
      const a = (i / n) * Math.PI * 2, x = Math.round((X + Math.cos(a) * r) / 2) * 2, y = Math.round((Y + Math.sin(a) * ry) / 2) * 2, k = x + ',' + y;
      if (seen.has(k)) continue; seen.add(k);
      const near = Math.sin(a) > 0; ctx.fillStyle = near ? (step < 2 ? '#fff7d6' : '#c9cbc4') : '#5e748e'; ctx.fillRect(x, y, 2, 2);
    }
  };
  F.spawnFx('dust', cx - 16, e.y); F.spawnFx('dust', cx + 16, e.y);
}
// the double-arc leap slam: after its long crimson tell it springs half the way to him, lands, marks where he stands and
// springs again on to it; the landing hammers the floor and a tremor of dust runs out along it both ways (jump it).
// Then it stays down on its haunches a long beat
function leapSlam(e, F) {
  const p = F.p;
  switch (e.state) {
    case 'slam': { F.face(e); const vx = F.clamp(F.dx(e) * 0.5 / 32, -3, 3); F.jump(e, 4, vx); go(e, F, 'arc1', 'air'); F.sfx('jump'); return true; }
    case 'arc1': if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'arc1land', 'crouch'); F.sfx('land'); F.spawnFx('dust', e.x, e.y); F.face(e); e.slamX = p.x; const fy = F.floorAt(p.x, p.y - 30, p.y + 60); if (fy !== null) F.rune(p.x, fy, 50, { w: 24 }); } return true;
    case 'arc1land': if (since(e) >= 10) { F.face(e); F.jump(e, 5, F.clamp((e.slamX - e.x) / 40, -4, 4)); go(e, F, 'arc2', 'air'); F.sfx('jump'); F.trail(e, 6, 'ghostR'); } return true;
    case 'arc2': blow(e, F);
      if (e.ground && since(e) > 4) {
        e.vx = 0; go(e, F, 'slamland', 'pland'); F.shake(5); F.sfx('slam'); F.spawnFx('dust', e.x - 18, e.y); F.spawnFx('dust', e.x + 18, e.y);
        F.strike(e, [-30, -26, 60, 26], Math.ceil(F.st(e).atk * 1.1)); tremor(e, F, 1); tremor(e, F, -1);
      }
      return true;
    case 'slamland': if (since(e) >= 40) { go(e, F, 'idle'); e.cd = 70; } else if (F.done(e)) F.anim(e, 'crouch'); return true;
  }
  return false;
}
// a tremor: a run of dust and rubble along the floor, a hand high; it stops at a wall or where the floor ends
function tremor(e, F, s) {
  const st = F.st(e);
  F.shoot(e, { x: e.x + s * 22, y: e.y - 5, vx: s * 3.2, g: 0, r: 6, life: 36, ghost: true, pierce: true, dmg: Math.ceil(st.atk * 0.6),
    think: (q) => { const f = F.floorAt(q.x, q.y - 16, q.y + 24); if (f === null || F.wallAt(q.x, f, 2, 24, 4)) { q.dead = true; return; } q.y = f - 5; if (q.t % 4 === 0) F.spawnFx('dust', q.x, f); },
    draw: (ctx, q, sx, sy) => { const X = Math.round(sx), Y = Math.round(sy) + 5; for (let i = 0; i < 3; i++) { const h = ((q.t + i * 2) % 6) < 3 ? 6 : 3; ctx.fillStyle = i === 1 ? '#857d84' : '#4a4450'; ctx.fillRect(X - s * i * 5 - 1, Y - h - i, 3, 2); } } });
}

export default family('lycans', 'The Lycans', {
  lycan: {
    name: 'Gallowswood Lycan', areas: ['woods'], hp: 34, atk: 10, def: 1, xp: 16, gold: [2, 6], w: 11, h: 60, spawn: 'edge', touch: 0.5, weak: ['holy', 'fire', 'slash'], resist: ['dark'], reel: 4, style: 'agile',
    think(e, F) {
      if (perched(e, F) || swipe(e, F) || spring(e, F, 4.4, 3.2) || kit(e, F)) return;
      if (e.state === 'howl') { howling(e, F, 10); return; }
      if (sighted(e, F)) return;
      const dx = Math.abs(F.dx(e)), dy = F.dy(e), fast = e.rally > F.G.tick ? 3 : 2.6;
      // he jumps over its head: the rising claw
      if (e.ground && e.cd <= 12 && dy < -36 && dx < 56) { if (tok(e, F)) { F.face(e); e.rose = false; return go(e, F, 'rise', 'upclaw'); } }
      // he swings at it: it is not there (a hop back out of the blade) and crouches to pounce
      if (e.ground && F.atkBox() && dx < 70 && level(e, F, 30) && !(e.baitT > F.G.tick) && F.hopBack(e, 1.1)) { e.baitT = F.G.tick + 150; e.mv.after = (q) => lurk(q, F); return; }
      if (e.cd <= 0 && near(e, F, 56, 30)) {
        if (!tok(e, F)) return busy(e, F);
        F.face(e); return F.rnd() < 0.55 ? go(e, F, 'rake', 'bite') : go(e, F, 'attack', F.rnd() < 0.33 ? 'bite' : 'attack');
      }
      if (e.cd <= 0 && e.ground && dx >= 56 && dx < 140 && level(e, F, 40) && F.seen(e)) {
        if (!tok(e, F)) return busy(e, F);
        F.face(e); return dx < 110 && F.rnd() < 0.5 ? go(e, F, 'feint', 'run') : go(e, F, 'crouch');
      }
      // waiting on its next turn: footsies at the edge of his reach, never stood still in it
      if (e.cd > 0 && e.ground && dx < 120 && level(e, F, 40) && F.weave(e, 46, 96)) return;
      if (e.cd > 0 && dx < 120 && level(e, F, 40)) return stalk(e, F, 64);
      hunt(e, F, 26, fast);
    },
  },
  moonhowler: {
    name: 'Moonhowler', areas: ['woods'], hp: 56, atk: 13, def: 2, xp: 40, gold: [6, 14], w: 14, h: 74, spawn: 'edge', touch: 0.6, weak: ['holy', 'fire'], resist: ['dark', 'crush'], rare: 0.5, reel: 2, bits: ['#161837', '#2d355f', '#5e748e', '#c9cbc4'],
    think(e, F) {
      if (swipe(e, F) || spring(e, F, 5.2, 3.6) || leapSlam(e, F)) return;
      // the howl: a ring of sound bursts off it and drives him back, and it calls the wolves (two of its own at most)
      if (e.state === 'howl') { if (once(e, F) === 0) { F.sfx('groan'); F.shake(3); shockwave(e, F); callWolves(e, F); rally(e, F); } done(e, F, 60); return; }
      if (!e.howled && F.seen(e, -20) && level(e, F, 60)) { e.howled = true; return howl(e, F); }
      const dx = Math.abs(F.dx(e));
      if (e.cd <= 0 && near(e, F, 52, 36)) {
        if (!tok(e, F)) return busy(e, F);
        F.face(e); return !(e.howlT > F.G.tick) && F.rnd() < 0.3 ? howl(e, F) : go(e, F, 'attack');
      }
      if (e.cd <= 0 && e.ground && dx > 70 && dx < 170 && level(e, F, 60) && F.seen(e)) {
        F.face(e); const r = F.rnd();
        if (r < 0.25 && !(e.howlT > F.G.tick) && pups(e) < 2) return howl(e, F);
        if (!tok(e, F)) return busy(e, F);
        if (r < 0.65) { go(e, F, 'slam', 'crouch'); F.telegraph(e, 'heavy', 30); return; }
        return go(e, F, 'crouch');
      }
      if (e.cd > 0 && dx < 140 && level(e, F, 50)) return stalk(e, F, 80);
      hunt(e, F, 34, 2.8);
    },
  },
  lycanwhelp: {
    name: 'Lycan Whelp', areas: ['woods'], hp: 14, atk: 7, def: 0, xp: 7, gold: [1, 3], w: 10, h: 26, spawn: 'edge', touch: 0, weak: ['holy', 'fire', 'slash'], reel: 8,
    // The perch drop has a warning. One committed snap, then a chance to retaliate.
    think(e, F) {
      if (e.perch) {
        e.noNav = true;
        if (e.state === 'watch') {
          if (!F.done(e) || since(e) < 19) return;
          e.perch = null; e.noNav = false; e.y += 4; F.jump(e, -0.5, e.face * 0.7);
          go(e,F,'air'); F.sfx('jump'); return;
        }
        F.face(e);
        if (!F.p.dead && F.dy(e)>40 && F.dy(e)<300 && Math.abs(F.dx(e))<e.perch.range && tok(e,F)) {
          go(e,F,'watch','crouch'); F.sfx('tick');
        }
        return;
      }
      if (spring(e, F, 3.4, 2.6)) return;
      if (e.state === 'attack') {
        blow(e, F);
        if (once(e, F) === 0) F.sfx('stab');
        if (F.done(e)) { go(e,F,'rest','idle'); e.cd = 58; F.releaseToken(e); }
        return;
      }
      if (e.state === 'rest' && since(e) < 25) return;
      if (e.state === 'howl') { done(e, F, 20); return; }
      const dx = Math.abs(F.dx(e));
      if (e.cd <= 0 && near(e, F, 30, 20) && tok(e,F)) { F.face(e); return go(e, F, 'attack'); }
      if (e.cd > 20 && dx < 60) { F.face(e); if (e.state !== 'idle') go(e,F,'idle'); return; }
      if (toward(e, F, 1.6, 22)) { if (e.state !== 'move') go(e, F, 'move'); } else if (e.state !== 'idle') go(e, F, 'idle');
    },
  },
});
