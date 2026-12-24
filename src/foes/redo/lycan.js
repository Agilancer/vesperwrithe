// The Gallowswood Lycan, remade (painted by tools/art/foes/redo/lycans/lycan.mjs). What he always did he does still: he
// howls when he first sees you and the beasts about him take heart; he prowls at the edge of your reach and hops out of
// your blade; he rakes, bites and bursts on past you, feints, pounces, claws up after you when you leap over him, and
// waits on a bough and drops. And two things of his own:
//   slam   he rears to his full height with both hands spread over his head, held there; then he brings them both down
//          before him, a heavy blow. Run back out of it, or on past him: there is no harm in his legs. He does not rear at
//          a man with a wall at his back who could do neither. He stays down on his hands after it
//   guard  he drops on all fours with his hackles up, and light blows from in front slide off them. A heavy blow, fire, or
//          a blow from behind goes through, and it ends when it ends, however you beat on it
import { go, since, pose, rest, level, near, fresh, blow, through, hears, boxes, planted, drawTurning, footsies, toward, falling, kin, offPerch } from './_lycans.js';

const tok = (e, F) => F.claimToken(e, 1, 140);
const busy = (e, F) => { e.cd = Math.max(e.cd, F.irnd(14, 26)); footsies(e, F, 46, 96) || pose(e, F, 'idle'); };   // no turn to strike: footsies instead
function lurk(e, F) { go(e, F, 'lurk', 'crouch'); e.lurkN = F.irnd(18, 32); F.face(e); F.telegraph(e, 'glint', 14, { hold: false, tip: [10, -30, 12, 12] }); }
function rally(e, F) {
  for (const o of F.G.enemies) {
    if (o === e || o.dead || o.dying || !o.fam || !kin(o, F) || Math.abs(o.x - e.x) > 220 || Math.abs(o.y - e.y) > 80) continue;
    o.cd = Math.min(o.cd || 0, 8); o.rally = F.G.tick + 300; if (o.pack) o.pack.t = Math.min(o.pack.t, 6);
  }
  e.rally = F.G.tick + 300;
}
// in the air: the frame goes by whether he is rising, over the top, or coming down
const flying = (e, F) => { e.at = (e.vy < -1.2 ? 0 : e.vy < 0.9 ? 1 : e.vy < 2.6 ? 2 : 3) * 6; };
const guarding = (e) => e.state === 'guard', over = (e) => since(e) >= e.guardT;   // a guard ends by its own clock, not by the blows on it
// held on key i of the clip it is in
const holdAt = (e, F, i) => { const d = F.an(e).dur; let t = 0; for (let j = 0; j < i; j++) t += typeof d === 'number' ? d : d[j]; e.at = t; };
// a wall close behind the man, on the side away from him
const cornered = (e, F) => { const p = F.p, s = Math.sign(p.x - e.x) || e.face; for (let d = 8; d <= 48; d += 8) if (F.wallAt(p.x + s * d, p.y, 4, 30)) return true; return false; };
function guard(e, F) { F.face(e); go(e, F, 'guard', 'guardin'); e.guardT = F.irnd(56, 80); e.guardCd = e.guardT + F.irnd(170, 260); }

const DO = {
  perch(e, F) {
    e.noNav = true; F.face(e); if (e.anim !== 'lurk') F.anim(e, 'lurk', true); const dx = Math.abs(F.dx(e)), dy = F.dy(e);
    if (!F.p.dead && dy > 40 && dy < 300 && dx < (e.perch.range || 64)) { e.perch = null; e.noNav = false; e.y += 4; e.ground = false; e.vy = 0.5; e.vx = e.face * F.clamp(dx / 30, 0.4, 2); go(e, F, 'air'); F.sfx('jump'); }
  },
  attack(e, F) { blow(e, F); const i = fresh(e, F), h = F.an(e).hit; if (h && h[i] && !h[i - 1]) F.sfx('swing'); if (F.done(e)) rest(e, F, 40); },
  crouch(e, F) { if (F.done(e)) { F.face(e); F.jump(e, 4.4, e.face * Math.min(3.2, Math.abs(F.dx(e)) / 30 + 0.8)); go(e, F, 'air'); F.sfx('jump'); } },
  air(e, F) { flying(e, F); if (e.vy > 0) blow(e, F); if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land', 'pland'); e.after = 50; F.sfx('land'); } },
  land(e, F) { if (F.done(e)) rest(e, F, Math.max(e.cd, e.after || 50)); },
  rake(e, F) {
    blow(e, F); const i = fresh(e, F); if (i === 3) F.sfx('swing');
    if (i === 7 && near(e, F, 80, 30)) { F.face(e); go(e, F, 'gather', 'crouch'); holdAt(e, F, 2); F.telegraph(e, 'glint', 28, { hold: false, tip: [14, -34, 12, 12] }); return; }   // out of the bite he does not stand up: one low coil, and on
    if (F.done(e)) rest(e, F, 40);
  },
  gather(e, F) {
    if (since(e) < 18) F.face(e); if (e.anim === 'crouch' && F.done(e)) F.anim(e, 'lurk', true); if (since(e) < 28) return;
    go(e, F, 'gather', 'dash');
    if (!F.lunge(e, 6.2, 24, { box: [-6, -52, 46, 48], dmg: Math.ceil(F.st(e).atk * 0.9), dec: 0.95 })) return rest(e, F, 30);
    F.sfx('dash'); e.mv.after = (q) => { go(q, F, 'land', 'pland'); q.after = 60; F.spawnFx('dust', q.x, q.y); };
  },
  feint(e, F) {
    F.face(e); F.anim(e, 'run'); if (!F.lunge(e, 2.8, 8)) return lurk(e, F);
    e.mv.after = (q) => { if (F.hopBack(q, 1.1)) q.mv.after = (r) => lurk(r, F); else lurk(q, F); };
  },
  lurk(e, F) {
    F.face(e); if (e.anim === 'crouch' && F.done(e)) F.anim(e, 'lurk', true); if (since(e) < e.lurkN) return;
    if (!tok(e, F)) return rest(e, F, Math.max(e.cd, F.irnd(14, 26)));
    const p = F.p, T = 35, tx = p.x + F.clamp((p.vx || 0) * T * 0.8, -90, 90), fy = F.floorAt(tx, p.y - 30, p.y + 120); if (fy !== null) F.rune(tx, fy, T, { w: 18 });
    F.jump(e, 4.4, F.clamp((tx - e.x) / T, -4, 4)); go(e, F, 'air'); F.sfx('jump'); F.trail(e, 9);
  },
  rise(e, F) {
    if (!e.rose) F.face(e);
    if (!e.rose && F.frame(e) >= 2 && e.ground) { e.rose = since(e); F.jump(e, 4.8, e.face * 0.8); F.sfx('swing'); F.trail(e, 6); }
    if (e.rose && F.frame(e) >= 4) holdAt(e, F, e.vy < -1.4 ? 4 : e.vy < 0.7 ? 5 : e.vy < 2.6 ? 6 : 7);   // the claws are past him: up, over the top, and down, by the way he goes
    blow(e, F); if (e.rose && e.ground && since(e) > e.rose + 4) { e.vx = 0; go(e, F, 'land'); e.after = 50; F.sfx('land'); F.spawnFx('dust', e.x, e.y); } else if (!e.rose && F.done(e)) rest(e, F, 30);
  },
  howl(e, F) { e.at++; if (fresh(e, F) === 3) { F.sfx('groan'); rally(e, F); } if (F.done(e)) rest(e, F, 10); },   // played at twice its pace
  slam(e, F) {
    e.hyper = 3; e.harmless = true; if (F.frame(e) < 2) F.face(e);   // no harm in his legs: a man may run on past him
    blow(e, F, Math.ceil(F.st(e).atk * 1.5)); const i = fresh(e, F);
    if (i === 5) F.sfx('swingHeavy'); if (i === 6) { F.sfx('slam'); F.shake(5); for (const x of [30, 52]) F.spawnFx('dust', e.x + e.face * x, e.y); }
    if (F.done(e)) { rest(e, F, 56); F.releaseToken(e); }
  },
  guard(e, F) {
    const a = e.anim; if (a === 'guardout') { if (F.done(e)) rest(e, F, Math.min(e.cd, 12)); return; }
    if (over(e)) F.anim(e, 'guardout', true); else if (a !== 'guard' && F.done(e)) F.anim(e, 'guard', true);
  },
  hurt(e, F) { if (!F.done(e) && since(e) <= 30) return; rest(e, F); if (!(e.guardCd > 0) && near(e, F, 80, 30) && F.rnd(0, 1) < 0.35) guard(e, F); },
};
function hunt(e, F) {
  const now = F.pressed(e);   // you are upon him and he has not struck: no howl, no feint, no hop; the claw
  if (!e.howled && !now && F.seen(e, -20) && level(e, F, 60)) { e.howled = true; if (Math.abs(F.dx(e)) >= (F.p.vx ? 200 : 90)) { F.face(e); return go(e, F, 'howl'); } }
  const dx = Math.abs(F.dx(e)), g = e.ground;
  if (g && e.cd <= 12 && F.dy(e) < -36 && dx < 56 && tok(e, F)) { F.face(e); e.rose = 0; return go(e, F, 'rise', 'upclaw'); }   // he jumps over its head
  if (g && !now && F.atkBox() && dx < 70 && level(e, F, 30) && !(e.baitT > F.G.tick) && F.hopBack(e, 1.1)) { e.baitT = F.G.tick + 150; e.mv.after = (q) => lurk(q, F); return; }
  if (g && !now && hears(e, F, 78, 0.45)) return guard(e, F);
  if (now && g && e.cd <= 0 && near(e, F, 84, 30)) { if (!tok(e, F)) return busy(e, F); F.face(e); return go(e, F, 'attack'); }
  if (e.cd <= 0 && g && near(e, F, 56, 30)) {
    if (!tok(e, F)) return busy(e, F); F.face(e);
    if (!(e.slamT > F.G.tick) && (dx <= 30 || !cornered(e, F)) && F.rnd(0, 1) < 0.5) { e.slamT = F.G.tick + F.irnd(260, 400); go(e, F, 'slam'); F.telegraph(e, 'heavy', 38, { hold: false, tip: [2, -112, 10, 10], socket: true }); return; }
    return F.rnd(0, 1) < 0.55 ? go(e, F, 'rake', 'bite') : go(e, F, 'attack', F.rnd(0, 1) < 0.33 ? 'bite' : 'attack');
  }
  if (e.cd <= 0 && g && dx >= 56 && dx < 140 && level(e, F, 40) && F.seen(e)) { if (!tok(e, F)) return busy(e, F); F.face(e); return dx < 110 && F.rnd(0, 1) < 0.5 ? go(e, F, 'feint', 'run') : go(e, F, 'crouch'); }
  if (e.cd > 0 && g && dx < 120 && level(e, F, 40) && footsies(e, F, 46, 96)) return;
  if (dx > 110) toward(e, F, e.rally > F.G.tick ? 3 : 2.6, 26, 'run'); else toward(e, F, F.an(e) && F.an(e).speed && e.anim === 'move' ? F.an(e).speed * 1.4 : 0.6, e.cd > 0 && level(e, F, 40) ? 64 : 26);
}
function brain(e, F) {
  if (e.cd > 0) e.cd--; if (e.guardCd > 0) e.guardCd--; e.harmless = false;
  if (e.perch) DO.perch(e, F); else if (DO[e.state]) DO[e.state](e, F); else hunt(e, F);
}
export default {
  kind: 'lycan', stats: { agile: true, stride: 57 },
  init(e, F) { e.cd = Math.round(F.rnd(40, 90)); boxes(e, F); go(e, F, 'idle'); },
  think(e, F) { if (F.an(e)) planted(e, F, brain); },
  hit(e, dmg, a, F) {
    if (guarding(e) && a && !a.quiet && e.anim !== 'guardout') { if (!through(e, a, F)) { if (!over(e)) F.anim(e, 'guardhit', true); return false; } e.guardCd = 240; }
    if (e.hp - dmg <= 0 || (a && a.quiet)) return;
    if (e.state === 'slam' && F.frame(e) >= 2 && (F.frame(e) >= 5 || !(a && a.cls === 'heavy'))) return;   // his hands are up, or he is down on them: he cannot start back
    e.tg = null; offPerch(e); go(e, F, 'hurt');
  },
  die(e, F) { go(e, F, 'death'); e.vx = 0; e.harmless = true; return true; },
  dieThink(e, F) { if (fresh(e, F) === 5) { F.sfx('thud'); F.spawnFx('dust', e.x, e.y); } falling(e, F); },
  draw: drawTurning('lycan'),
};
