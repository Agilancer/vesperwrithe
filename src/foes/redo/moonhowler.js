// The Moonhowler, remade (painted by tools/art/foes/redo/lycans/moonhowler.mjs). The eldest of the Gallowswood's wolves, with the manacle
// they once put on him still on his wrist. What he always did he does still: he throws his head back when he first sees you, and the howl
// is a ring along the ground (jump it) that brings the grey wolves out of the trees; he stalks you a length off; he springs with his
// claws out; he comes down on you twice over, and the second time the floor runs with it both ways; and close to he lifts both fists over
// his head and brings them down before him (step back from it, or roll on by). And two things of his own, both of them the chain's:
//   lash   he draws it out behind him, all nine links, and whips it round along the ground to a sword's length and more. It goes by at the
//          height of your shins: jump it, or be too far off. He is turned half about after it, and slow
//   guard  he puts the iron between you and his face. Light blows ring off it. A heavy blow, fire, or one from behind goes through. It ends
//          when it ends; and if you are still standing there he may answer with the chain, drawn back as plainly as ever
import { breaks } from './_insects.js';
import { go, since, pose, rest, level, near, fresh, blow, through, hears, boxes, planted, drawTurning, footsies, toward, falling, kin, offPerch } from './_lycans.js';

const tok = (e, F) => F.claimToken(e, 1, 140);
const busy = (e, F) => { e.cd = Math.max(e.cd, F.irnd(14, 26)); footsies(e, F, 62, 118, 0.6) || pose(e, F, 'idle'); };
const flying = (e) => { e.at = (e.vy < -1.4 ? 0 : e.vy < 0.9 ? 1 : e.vy < 3 ? 2 : 3) * 6; };
const guarding = (e) => e.state === 'guard', over = (e) => since(e) >= e.guardT;
const holdAt = (e, F, i) => { const d = F.an(e).dur; let t = 0; for (let j = 0; j < i; j++) t += typeof d === 'number' ? d : d[j]; e.at = t; };
const pierces = (e, a, F) => through(e, a, F) || a.el === 'holy';
function guard(e, F) { F.face(e); go(e, F, 'guard', 'guardin'); F.sfx('rattle'); e.guardT = F.irnd(50, 74); e.guardCd = e.guardT + F.irnd(190, 280); }
function howl(e, F) { F.face(e); go(e, F, 'howl'); e.howlT = F.G.tick + 420; F.telegraph(e, 'heavy', 26, { hold: false, tip: [30, -86, 10, 10], socket: true }); }
function smash(e, F) { F.face(e); go(e, F, 'attack'); F.telegraph(e, 'heavy', 28, { hold: false, tip: [-6, -130, 10, 10], socket: true }); }
function lash(e, F) {
  F.face(e); go(e, F, 'lash'); e.lashT = F.G.tick + F.irnd(150, 240); F.sfx('rattle'); F.telegraph(e, 'heavy', 33, { hold: false, tip: [-60, -36, 10, 10], socket: true });
  const x = e.x + e.face * 58, y = F.floorAt(x, e.y - 6, e.y + 8); if (y !== null) F.rune(x, y, 33, { w: 78 });   // how far along the ground it will come
}
function rally(e, F) {
  for (const o of F.G.enemies) {
    if (o === e || o.dead || o.dying || !o.fam || !kin(o, F) || Math.abs(o.x - e.x) > 220 || Math.abs(o.y - e.y) > 80) continue;
    o.cd = Math.min(o.cd || 0, 8); o.rally = F.G.tick + 300; if (o.pack) o.pack.t = Math.min(o.pack.t, 6);
  }
  e.rally = F.G.tick + 300;
}
const pups = (e) => (e.pups = (e.pups || []).filter((w) => !w.dead && !w.dying)).length;
// one or two grey wolves out of the trees, each on dry, solid ground just off the screen on its side of him: the nearest such place going
// outward, then inward. Two of his own alive at most; they run as a pack of their own (and bring no more with them)
function callWolves(e, F) {
  const T = F.TILE, wet = (x) => (F.G.room.liquids || []).some((l) => l.kind === 'water' && !l.wade && x >= l.x0 * T && x < (l.x1 + 1) * T);
  const n = Math.min(2 - pups(e), F.rnd() < 0.5 ? 1 : 2), P = e.wpack || (e.wpack = { m: [], t: 30, howled: true });
  for (let j = 0; j < n; j++) { const sd = (j ? -1 : 1) * (Math.sign(e.x - F.p.x) || 1); for (const k of [0.6, 0.7, 0.8, 0.95, 0.5, 0.4, 0.3]) { const x = F.p.x + sd * F.G.ww * k; if (x < 16 || x > F.G.rw - 16 || wet(x)) continue;
    const y = F.floorAt(x, F.p.y - 80, F.p.y + 80, false); if (y !== null) { const w = F.spawn('wolf', x, y, { lv: e.lv, pack: P, side: sd }); if (w) e.pups.push(w); break; } } }
}
// the ring of the howl: a wave along the ground from his feet out to a little past arm's length, in four hard steps. Where it meets a man
// who stands on that floor it hurts a little and shoves him back. A true ellipse on the ground's plane, of 2 x 2 dashes on the even grid
function ring(e, F) {
  const cx = e.x, cy = e.y, st = F.st(e), R = 96, N = 24, STEPS = 4, rAt = (t) => 16 + ((R - 16) * Math.min(STEPS - 1, Math.floor((t / N) * STEPS))) / (STEPS - 1), s = F.shoot(e, { x: cx, y: -150, ghost: true, pierce: true, life: N, r: 1, dmg: 0 });
  s.think = (q) => {
    q.x = cx; q.y = -150; const r = rAt(q.t), p = F.p, d = Math.abs(p.x - cx);
    if (!q.hit && !p.dead && Math.abs(p.y - cy) < 18 && Math.abs(d - r) < 13) { q.hit = true; q.away = Math.sign(p.x - cx) || -p.face; F.hurt(Math.ceil(st.atk * 0.35), cx); }
    if (q.hit && q.t < N && !p.dead) { const nx = p.x + q.away * 2.6; if (!F.solid(nx + q.away * 9, p.y - 12) && !F.solid(nx + q.away * 9, p.y - 44)) p.x = nx; }
  };
  s.draw = (ctx, q, sx, sy) => {
    const step = Math.min(STEPS - 1, Math.floor((q.t / N) * STEPS)), r = rAt(q.t), ry = Math.max(3, r * 0.16), X = sx - (q.x - cx), Y = sy - (q.y - cy) - 2, n = Math.round(r * 0.32) * 2, seen = new Set();
    for (let i = 0; i < n; i++) {
      if (step === STEPS - 1 && i % 3 === 1) continue;   // the last step breaks up in whole dashes
      const a = (i / n) * Math.PI * 2, x = Math.round((X + Math.cos(a) * r) / 2) * 2, y = Math.round((Y + Math.sin(a) * ry) / 2) * 2, k = x + ',' + y;
      if (seen.has(k)) continue; seen.add(k); ctx.fillStyle = Math.sin(a) > 0 ? (step < 2 ? '#fff7d6' : '#c9cbc4') : '#5e748e'; ctx.fillRect(x, y, 2, 2);
    }
  };
  F.spawnFx('dust', cx - 16, e.y); F.spawnFx('dust', cx + 16, e.y);
}
// a tremor: a run of dust and rubble along the floor, a hand high; it stops at a wall or where the floor ends
function tremor(e, F, s) {
  F.shoot(e, { x: e.x + s * 22, y: e.y - 5, vx: s * 3.2, g: 0, r: 6, life: 36, ghost: true, pierce: true, dmg: Math.ceil(F.st(e).atk * 0.6),
    think: (q) => { const f = F.floorAt(q.x, q.y - 16, q.y + 24); if (f === null || F.wallAt(q.x, f, 2, 24, 4)) { q.dead = true; return; } q.y = f - 5; if (q.t % 4 === 0) F.spawnFx('dust', q.x, f); },
    draw: (ctx, q, sx, sy) => { const X = Math.round(sx), Y = Math.round(sy) + 5; for (let i = 0; i < 3; i++) { const h = ((q.t + i * 2) % 6) < 3 ? 6 : 3; ctx.fillStyle = i === 1 ? '#857d84' : '#4a4450'; ctx.fillRect(X - s * i * 5 - 1, Y - h - i, 3, 2); } } });
}
const stay = (e, F) => { if (e.anim === 'crouch' && F.done(e)) F.anim(e, 'lurk', true); };

const DO = {
  perch(e, F) {
    e.noNav = true; F.face(e); if (e.anim !== 'lurk') F.anim(e, 'lurk', true); const dx = Math.abs(F.dx(e)), dy = F.dy(e);
    if (!F.p.dead && dy > 40 && dy < 300 && dx < (e.perch.range || 64)) { e.perch = null; e.noNav = false; e.y += 4; e.ground = false; e.vy = 0.5; e.vx = e.face * F.clamp(dx / 30, 0.4, 2); go(e, F, 'air'); F.sfx('jump'); }
  },
  attack(e, F) {
    e.hyper = 3; e.harmless = true; const i = F.frame(e); if (i < 2) F.face(e); blow(e, F); const n = fresh(e, F);   // no harm in his legs: roll on past him
    if (n === 4) F.sfx('swingHeavy'); if (n === 5) { F.sfx('slam'); F.sfx('clank'); F.shake(4); for (const x of [44, 62]) F.spawnFx('dust', e.x + e.face * x, e.y); }
    if (F.done(e)) { rest(e, F, 44); F.releaseToken(e); }
  },
  lash(e, F) {
    const i = F.frame(e); if (i < 3) F.face(e); blow(e, F, Math.ceil(F.st(e).atk * 0.9)); const n = fresh(e, F);
    if (n === 5) { F.sfx('swingHeavy'); F.sfx('rattle'); } if (n === 7) F.spawnFx('dust', e.x + e.face * 84, e.y); if (F.done(e)) { rest(e, F, 48); F.releaseToken(e); }
  },
  crouch(e, F) { if (F.done(e)) { F.face(e); F.jump(e, 5.2, e.face * Math.min(3.6, Math.max(0.8, (Math.abs(F.dx(e)) - 20) / 41))); go(e, F, 'air'); F.sfx('jump'); } },
  air(e, F) { flying(e); if (e.vy > 0) blow(e, F); if (e.ground && since(e) > 4) { e.vx = 0; go(e, F, 'land', 'pland'); e.after = 50; F.sfx('land'); F.sfx('rattle'); } },
  land(e, F) { if (F.done(e)) rest(e, F, Math.max(e.cd, e.after || 50)); },
  howl(e, F) { if (fresh(e, F) === 3) { F.sfx('groan'); F.shake(3); e.did = F.G.tick; ring(e, F); callWolves(e, F); rally(e, F); } if (F.done(e)) rest(e, F, 60); },
  // the leap that comes twice: half the way to you, a crouch while the place is marked, and down on it with the floor running out from him
  slam(e, F) { F.face(e); stay(e, F); if (since(e) < 32) return; F.jump(e, 4, F.clamp(F.dx(e) * 0.5 / 32, -3, 3)); go(e, F, 'arc1', 'air'); F.sfx('jump'); },
  arc1(e, F) {
    flying(e); if (!e.ground || since(e) <= 4) return; e.vx = 0; go(e, F, 'arc1land', 'crouch'); holdAt(e, F, 1); F.sfx('land'); F.sfx('rattle'); F.spawnFx('dust', e.x, e.y); F.face(e); e.slamX = F.p.x;
    const fy = F.floorAt(F.p.x, F.p.y - 30, F.p.y + 60); if (fy !== null) F.rune(F.p.x, fy, 52, { w: 24 });
  },
  arc1land(e, F) { stay(e, F); if (since(e) < 12) return; F.face(e); F.jump(e, 5, F.clamp((e.slamX - e.x) / 40, -4, 4)); go(e, F, 'arc2', 'air'); F.sfx('jump'); F.trail(e, 6); },
  arc2(e, F) {
    flying(e); if (e.vy > 0) blow(e, F); if (!e.ground || since(e) <= 4) return;
    e.vx = 0; go(e, F, 'slamland', 'pland'); F.shake(5); F.sfx('slam'); F.sfx('clank'); F.spawnFx('dust', e.x - 18, e.y); F.spawnFx('dust', e.x + 18, e.y);
    F.strike(e, [-30, -26, 60, 26], Math.ceil(F.st(e).atk * 1.1)); tremor(e, F, 1); tremor(e, F, -1);
  },
  slamland(e, F) { if (e.anim === 'pland' && F.frame(e) >= 2) F.anim(e, 'lurk', true); if (since(e) >= 42) { rest(e, F, 70); F.releaseToken(e); } },   // down on his hands a long beat
  guard(e, F) {
    const a = e.anim; if (a === 'guardout') { if (F.done(e)) rest(e, F, Math.min(e.cd, 12)); return; }
    if (over(e)) { if (near(e, F, 96, 30) && F.rnd() < 0.55 && tok(e, F)) return lash(e, F); F.anim(e, 'guardout', true); } else if (a !== 'guard' && F.done(e)) F.anim(e, 'guard', true);
  },
  hurt(e, F) { if (!F.done(e) && since(e) <= 30) return; rest(e, F); if (!(e.guardCd > 0) && near(e, F, 90, 30) && F.rnd() < 0.4) guard(e, F); },
};
function hunt(e, F) {
  const now = F.pressed(e), dx = Math.abs(F.dx(e)), g = e.ground, T = F.G.tick;
  if (!e.howled && F.seen(e, -20) && level(e, F, 60) && g) { e.howled = true; if (!now) return howl(e, F); }
  if (g && !now && hears(e, F, 84, 0.4)) return guard(e, F);
  if (e.cd <= 0 && g && near(e, F, now ? 74 : 58, 36)) {
    if (!tok(e, F)) return busy(e, F); const r = F.rnd();
    if (!now && !(e.howlT > T) && r < 0.22) return howl(e, F);
    return r < 0.45 && dx > 30 && !(e.lashT > T) ? lash(e, F) : smash(e, F);
  }
  if (e.cd <= 0 && g && dx >= 58 && dx < 172 && level(e, F, 60) && F.seen(e)) {
    const r = F.rnd(); if (r < 0.2 && !(e.howlT > T) && pups(e) < 2) return howl(e, F);
    if (!tok(e, F)) return busy(e, F); F.face(e);
    if (dx < 98 && level(e, F, 20)) { if (!(e.lashT > T)) return lash(e, F); }
    if (dx > 76) { if (r < 0.62) { go(e, F, 'slam', 'crouch'); F.telegraph(e, 'heavy', 30, { hold: false, tip: [20, -56, 12, 12] }); return; } F.telegraph(e, 'glint', 16, { hold: false, tip: [24, -50, 12, 12] }); return go(e, F, 'crouch'); }
  }
  if (e.cd > 0 && g && dx < 140 && level(e, F, 50) && footsies(e, F, 62, 118, 0.6)) return;
  if (dx > 120) toward(e, F, 2.8, 34, 'run'); else toward(e, F, 0.7, e.cd > 0 && level(e, F, 40) ? 80 : 40);
}
function brain(e, F) {
  if (e.cd > 0) e.cd--; if (e.guardCd > 0) e.guardCd--; e.harmless = false;
  if (e.perch) DO.perch(e, F); else if (DO[e.state]) DO[e.state](e, F); else hunt(e, F);
}
export default {
  kind: 'moonhowler', stats: { w: 15, h: 84, stride: 0 },
  init(e, F) { e.esc = Infinity; e.cd = Math.round(F.rnd(30, 70)); boxes(e, F); go(e, F, 'idle'); },
  think(e, F) { if (F.an(e)) planted(e, F, brain); },
  hit(e, dmg, a, F) {
    if (guarding(e) && a && !a.quiet && e.anim !== 'guardout') { if (!pierces(e, a, F)) { F.sfx('clank'); if (!over(e)) F.anim(e, 'guardhit', true); return false; } e.guardCd = 260; }
    if (e.hp - dmg <= 0 || (a && a.quiet)) return;
    if (!e.ground || e.state === 'attack' && F.frame(e) >= 2 || e.state === 'lash' && F.frame(e) >= 5 && F.frame(e) < 9) return;   // his fists are up, or the chain is on its way: he does not start back
    if (/^(lash|slam|crouch|attack|howl)$/.test(e.state) && F.frame(e) < 9 && a && !breaks(a) && a.el !== 'fire' && a.el !== 'holy') return;   // nor does a light blade put him off what he has begun: a heavy one does, and fire
    // three light blows in a row and he has had enough: up go the fists
    e.mash = F.G.tick - (e.mashT ?? -99) < 45 ? (e.mash || 0) + 1 : 1; e.mashT = F.G.tick; const d = Math.abs(F.dx(e));
    if (e.mash >= 3 && !(e.ansT > F.G.tick) && d < 104) { e.mash = 0; e.ansT = F.G.tick + 200; F.claimToken(e, 1, 140); if (d < 66) smash(e, F); else lash(e, F); return; }
    if (!(a && a.cls === 'heavy') && (e.flT || 0) > F.G.tick) return; e.flT = F.G.tick + 50;   // too big to be kept reeling by a light blade
    e.tg = null; offPerch(e); go(e, F, 'hurt');
  },
  die(e, F) { go(e, F, 'death'); e.vx = 0; e.harmless = true; return true; },
  dieThink(e, F) { const i = fresh(e, F); if (i === 2) F.sfx('rattle'); if (i === 8) { F.sfx('thud'); F.sfx('clank'); F.spawnFx('dust', e.x, e.y); } falling(e, F); },
  draw: drawTurning('moonhowler'),
};
