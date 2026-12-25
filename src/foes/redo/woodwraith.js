// The Wood Wraith, remade (painted by tools/art/foes/redo/wisps/woodwraith.mjs). What he always did he does still: he drifts at you through
// trunk and bank alike; near to, the long arm goes back over his ear and rakes down; further off he draws himself in and wails, and it goes
// out before him in three rings (it has no back to it: get over him or behind him, or be too far off); and now and then he is leaves, and
// then he is behind you. And two things of his own:
//   rain   both hands up, and the leaves go round over him. Then three winged seeds come spinning down, one after another, each where the
//          ground is marked, the first where you stand. They can be cut out of the air
//   bole   at the sound of a blade he draws the cloak to his chin and is only a stump somebody hung up. Light blows cost him a few leaves
//          and nothing more. A heavy blow, fire or holy opens him; and he opens by himself soon enough, with the arm already going back
import { breaks } from './_insects.js';
import { go, since, rest, fresh, blow, near, boxes, planted, drawTurning } from './_lycans.js';
const KEY = [0, 1, 2, 3].map((i) => `rd_woodwraith_s_key_${i}`), AWAY = [-9999, -9999, 0, 0];
const brake = (e, k = 0.84) => { e.vx *= k; e.vy *= k; e.x += e.vx; e.y += e.vy; };
const opens = (a) => breaks(a) || (a && (a.el === 'fire' || a.el === 'holy'));
const free = (e, F, lo, hi) => { F.releaseToken(e); rest(e, F, F.irnd(lo, hi)); };
const hears = (e, F, d, c) => { const a = F.p.atk; if (!a || a === e.heard) return false; e.heard = a; return !(e.guardCd > 0) && near(e, F, d, 60) && F.rnd() < c; };
function claw(e, F) { F.face(e); go(e, F, 'claw'); F.telegraph(e, 'glint', 20, { hold: false, tip: [-40, -92, 12, 12], socket: true }); }
// the rings of it: three hard arcs, each going out from his mouth before him, as far as his voice goes; a man in one is hurt once by all of them
const REACH = 104, HALF = 0.72;
function ring(e, F) {
  const f = e.face, mx = e.x + f * 8, my = e.y - 50, st = F.st(e), rAt = (t, i) => 10 + (t - i * 6) * 4.6, s = F.shoot(e, { x: mx, y: my, r: -99, dmg: 0, ghost: true, pierce: true, life: 36 });
  s.think = (q) => {
    q.x = mx; q.y = my; const p = F.p; if (q.hit || p.dead) return;
    for (let i = 0; i < 3; i++) { const r = rAt(q.t, i); if (r < 10 || r > REACH) continue; for (const h of [14, 34, 54]) { const dx = (p.x - mx) * f, dy = p.y - h - my, d = Math.hypot(dx, dy); if (Math.abs(d - r) < 7 && dx > 0 && Math.abs(Math.atan2(dy, dx)) < HALF + 0.1) { q.hit = true; F.hurt(Math.ceil(st.atk * 0.8), mx); return; } } }
  };
  s.draw = (ctx, q, sx, sy) => {
    const X = Math.round(sx + mx - q.x), Y = Math.round(sy + my - q.y);
    for (let i = 0; i < 3; i++) { const r = Math.round(rAt(q.t, i)); if (r < 10 || r > REACH) continue; const old = r > REACH * 0.72, h = Math.round(Math.sin(HALF) * r);
      for (let y = -h; y <= h; y++) { if (old && ((y + 400) % 9) < 3) continue; const x0 = Math.round(Math.sqrt(r * r - y * y)), x1 = Math.round(Math.sqrt(r * r - (Math.abs(y) + 1) ** 2)), w = Math.max(2, x0 - x1 + 1), end = Math.abs(y) > h * 0.72 || old; ctx.fillStyle = end ? '#3b7458' : i === 0 ? '#c4cd74' : '#90b059'; ctx.fillRect(f > 0 ? X + x0 - w + 1 : X - x0, Y + y, w, 1); } }
  };
}
// a key let go over x: the ground there marked first, then down it comes, spinning, a little to one side and the other. It comes from under
// whatever roof there is, and stops where the ground is
function drop(F, x) { const y = F.floorAt(x, F.p.y - 40, F.p.y + 90); if (y === null) return null; let top = y - 40; while (top > y - 150 && top > 10 && !F.solid(x, top - 8)) top -= 8; return y - top < 60 ? null : [top, y]; }
function key(e, F, x, wait) {
  const D = drop(F, x); if (!D) return; const [top, y] = D;
  const n = Math.round((y - top) / 3.1); F.rune(x, y, wait + n, { w: 16 });
  F.shoot(e, { x, y: top, r: -99, ghost: true, parry: true, life: wait + n + 40, dmg: Math.ceil(F.st(e).atk * 0.9),
    think: (q) => { if (q.t < wait) { q.y = top; return; } q.r = 6; const t = q.t - wait; q.x = x + Math.sin(t * 0.17) * 3; q.y = top + t * 3.1; if (q.y >= y - 6) { q.dead = true; F.debris(q.x, y - 6, 5, ['#37733f', '#62984a', '#90b059']); F.spawnFx('dust', q.x, y); F.sfx('tick'); } },
    draw: (ctx, q, sx, sy) => { if (q.t >= wait - 6) F.drawFrame(ctx, q, KEY[Math.floor(q.t / 3) % 4], sx, sy, false, null); } });
}
const DO = {
  claw(e, F) {
    if (F.frame(e) < 2) F.face(e); brake(e); const n = fresh(e, F); if (n === 3) { F.sfx('swing'); e.vx = e.face * 2.6; }
    blow(e, F); if (F.done(e)) free(e, F, 40, 66);
  },
  wail(e, F) { brake(e); if (F.frame(e) < 2) F.face(e); if (fresh(e, F) === 3) { F.sfx('groan'); F.shake(2); ring(e, F); e.vx = -e.face * 0.9; } if (F.done(e)) free(e, F, 56, 90); },
  rain(e, F) {
    brake(e); if (F.frame(e) < 5) F.face(e);
    if (fresh(e, F) === 5) { F.sfx('swingHeavy'); const s = Math.sign(F.p.vx || 0) || e.face; [0, 46 * s, -46 * s].forEach((d, i) => key(e, F, F.clamp(F.p.x + d, 16, F.G.rw - 16), 10 + i * 13)); }
    if (F.done(e)) free(e, F, 60, 96);
  },
  out(e, F) {
    brake(e); if (fresh(e, F) === 0) F.sfx('tick'); if (F.frame(e) >= 2) e.gone = true; if (!F.done(e)) return;
    const p = F.p, s = -(Math.sign(p.vx || 0) || p.face || 1), d = F.irnd(56, 78), on = (x) => F.clamp(x, 26, F.G.rw - 26), x = on(p.x + s * d); e.x = Math.abs(x - p.x) < 48 ? on(p.x - s * d) : x; e.y = F.clamp(p.y - 6, 70, F.G.rh - 20); e.vx = e.vy = 0; F.face(e); go(e, F, 'back');
  },
  back(e, F) { if (F.frame(e) >= 3) e.gone = false; if (fresh(e, F) === 0) F.telegraph(e, 'glint', 20, { hold: false, tip: [14, -56, 12, 12] }); if (!F.done(e)) return; e.gone = false; if (near(e, F, 74, 50) && F.claimToken(e, 1, 120)) return claw(e, F); free(e, F, 20, 34); },
  bole(e, F) {
    brake(e, 0.9); const a = e.anim; if (a === 'boleout') { if (!F.done(e)) return; if (near(e, F, 66, 46) && F.claimToken(e, 1, 120)) return claw(e, F); return free(e, F, 18, 34); }
    if (since(e) >= e.boleT) F.anim(e, 'boleout', true); else if (a !== 'bole' && F.done(e)) F.anim(e, 'bole', true);
  },
  hurt(e, F) { brake(e, 0.86); if (F.done(e) || since(e) > 30) free(e, F, 26, 50); },
};
function drift(e, F) {
  const p = F.p; if (p.dead) return brake(e); const dx = Math.abs(F.dx(e)), T = F.G.tick; if (dx > 8) F.face(e);
  if (hears(e, F, 96, 0.4)) { go(e, F, 'bole', 'bolein'); F.sfx('knock'); F.debris(e.x + e.face * 6, e.y - 34, 5, ['#1a4f3a', '#37733f', '#62984a']); e.boleT = F.irnd(48, 70); e.guardCd = e.boleT + F.irnd(220, 320); return; }
  if (e.cd <= 0 && F.seen(e, -10)) {
    if (near(e, F, 60, 50)) { if (F.claimToken(e, 1, 120)) return claw(e, F); e.cd = F.irnd(14, 26); }
    else if (dx < 200 && Math.abs(F.dy(e)) < 90) {
      const r = F.rnd(); if (!(e.outT > T) && r < 0.3) { e.outT = T + F.irnd(300, 460); return go(e, F, 'out'); }
      if (!F.claimToken(e, 1, 130, 'ranged')) { e.cd = F.irnd(14, 30); return; }
      if (dx < 104 && Math.abs(F.dy(e)) < 44 && r < 0.72 && !(e.wailT > T)) { e.wailT = T + F.irnd(150, 240); F.face(e); go(e, F, 'wail'); F.telegraph(e, 'heavy', 26, { hold: false, tip: [16, -46, 10, 10] }); return; }
      if (!(e.rainT > T) && drop(F, p.x)) { e.rainT = T + F.irnd(240, 380); F.face(e); go(e, F, 'rain'); F.telegraph(e, 'glint', 30, { hold: false, tip: [-19, -96, 12, 12], socket: true }); return; }
      F.releaseToken(e);
    }
  }
  // he hangs a long arm's length off till it is his turn, at your height, up and down a little as he comes
  const side = Math.sign(e.x - p.x) || 1, off = e.cd > 0 ? 78 : 44; F.fly(e, p.x + side * off, p.y - 5 + Math.sin(e.t * 0.05) * 4, 0.04, dx > 150 ? 1.3 : 0.9);
  const on = Math.abs(e.vx) > (e.anim === 'move' ? 0.24 : 0.46) && Math.sign(e.vx) === e.face, want = on ? 'move' : 'idle';
  if (e.anim === 'start') { if (F.done(e)) F.anim(e, e.want, true); } else if (e.anim === want) e.sway = 0; else if ((e.sway = (e.sway || 0) + 1) > 8) { e.sway = 0; e.want = want; F.anim(e, 'start', true); }   // half way between hanging and going, either way
}
function brain(e, F) { if (e.cd > 0) e.cd--; if (e.guardCd > 0) e.guardCd--; if (DO[e.state]) DO[e.state](e, F); else drift(e, F); e.harmless = !!e.gone || e.state === 'bole'; }
const turning = drawTurning('woodwraith');
export default {
  kind: 'woodwraith', stats: { w: 9, h: 50, reel: 0 },
  init(e, F) {
    e.cd = F.irnd(40, 80); boxes(e, F); const own = Object.getOwnPropertyDescriptor(e, 'box').get; Object.defineProperty(e, 'box', { configurable: true, enumerable: true, set() {}, get() { return e.gone ? AWAY : own(); } });
    go(e, F, 'idle');
  },
  think(e, F) { if (F.an(e)) planted(e, F, brain); },
  hit(e, dmg, a, F) {
    if (e.gone) return false;
    if (e.state === 'bole' && a && !a.quiet && e.anim !== 'boleout') { if (!opens(a)) { F.debris(e.x + e.face * 12, e.y - 40, 4, ['#37733f', '#62984a', '#90b059']); F.anim(e, 'bolehit', true); e.vx = -e.face * 0.8; return false; } e.guardCd = 300; }
    if (e.hp - dmg <= 0 || (a && a.quiet)) return;
    if (/^(claw|wail)$/.test(e.state) && F.frame(e) >= 2 && !opens(a)) return;   // the arm is on its way, or the breath drawn: a light blade is too late to stop it
    if (!opens(a) && (e.flT || 0) > F.G.tick) return; e.flT = F.G.tick + 40; F.releaseToken(e); e.tg = null; e.vx = (Math.sign(e.x - F.p.x) || 1) * 1.8; go(e, F, 'hurt');
  },
  die(e, F) { F.releaseToken(e); e.tg = null; e.gone = false; go(e, F, 'death'); e.harmless = true; e.vx *= 0.3; e.vy = 0; return true; },
  // he comes down as he comes apart: by the time the last of the leaves are off him what is left is on the ground
  dieThink(e, F) { const i = fresh(e, F); if (i === 0) F.sfx('groan'); if (i === 6) F.spawnFx('dust', e.x, e.y); const f = F.floorAt(e.x, e.y - 4, e.y + 400); if (f !== null && e.y < f) { e.vy = Math.min(3.4, (e.vy || 0) + 0.16); e.y = Math.min(f, e.y + e.vy); if (F.frame(e) >= 5 && e.y < f) e.at--; } if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) { turning(ctx, e, sx, sy, F); },
};
