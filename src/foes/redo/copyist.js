// The Copyist (a new kind; painted by tools/art/foes/redo/copyist/copyist.mjs). He never leaves his stool. What you do he writes down, and two seconds
// after you have done it a man of ink does it over again, in the same place: he goes where you went and strikes where you struck.
//   the ink   to touch him hurts, and so does his blow; then he runs back into the floor, and the page is begun again (dip, its glint, and the pool where he will stand up)
//   jab       the nib, for whoever stands in his light;  flick: three blots, for whoever keeps his distance
//   the way   your own blows on him ring off his board and are worth a quarter. The ink's are not turned: he never sees that one coming. Strike at him, get
//             out of the way, and two seconds later you strike him again, with all your strength twice over. Then he sits with his own ink in his eyes, and the board is down
// The ink is nobody's friend: it cuts down any of his fellows who stand where you swung.
import { fresh, boxes } from './_lycans.js';
const LAG = 120, BLOTTED = 120, INKS = Object.assign([['#d42a2a', '#140d1f', 0, 0]], { id: 'ink', wet: [[-6, -61, 2, 5, '#3d6cc0'], [-4, -63, 3, 2, '#3d6cc0'], [-8, -47, 2, 6, '#3d6cc0'], [-7, -26, 2, 8, '#24408c']] }), DROP = ['#0d1330', '#16215a', '#24408c', '#3d6cc0'], { abs, sign, min, round } = Math;
const play = (e, F, anim, state = anim) => { e.state = state; e.st0 = e.t; e.seenF = -1; e.hd = false; F.anim(e, anim, true); }, since = (e) => e.t - (e.st0 || 0), hold = (e, F, a) => { if (e.anim !== a) F.anim(e, a, true); };
const spill = (F, x, y, n = 8) => { F.debris(x, y - 24, n, DROP); F.debris(x, y - 6, n >> 1, DROP); };
const free = (e, F, cd) => { F.releaseToken(e); e.tg = null; e.cd = cd; play(e, F, e.log ? 'write' : 'idle', 'sit'); };
function wipe(e, F) { const s = e.dark; if (s) spill(F, s.x, s.y); e.log = e.dark = null; e.done = null; }
// the ink's turn: what he did LAG ticks ago
function ink(e, F) {
  const p = F.p, L = e.log; if (!L) return; const [n, i] = F.figure(), a = F.atkBox(); L.push({ n, i, x: p.x, y: p.y, f: p.face, a: a && [...a], k: a ? p.atk : null, w: a && p.atk ? p.atk.cls : 0, s: p.state }); if (L.length > LAG) L.shift(); if (L.length < LAG) return;
  const s = e.dark = L[0]; if (!e.up) { e.up = 1; F.sfx('cast'); spill(F, s.x, s.y, 6); }
  if (s.a && s.k !== e.done) {   // a blow of his: on the Copyist, and on anyone else who is there
    if (F.overlap(s.a, e.box)) { e.done = s.k; const k = s.w === 'heavy' ? 3 : 2.2; e.own = 1; F.smite(e, round(F.power() * k), s.x, e.y - 46, { cls: 'heavy', light: true }); e.own = 0; if (!e.dying && !e.dead) { wipe(e, F); F.releaseToken(e); e.tg = null; play(e, F, 'blot'); F.sfx('squelch'); F.shake(4); F.freeze(6); } return; }
    for (const z of F.G.enemies) if (z !== e && !z.dead && !z.dying && z.fam && z.inkK !== s.k && F.overlap(s.a, F.boxOf(z))) { z.inkK = s.k; F.smite(z, F.power(), s.x, s.y - 30, { cls: s.w === 'heavy' ? 'heavy' : 'slash', light: true }); } }
  if (p.dead || p.inv > 0) return; const h = s.s === 'crouch' ? 32 : s.s === 'slide' ? 20 : 48, b = F.hbox();
  if (F.overlap(b, [s.x - 5, s.y - h, 10, h - 3]) || (s.a && F.overlap(b, s.a))) { F.hurt(F.st(e).atk, s.x === p.x ? s.x - s.f : s.x); wipe(e, F); e.up = 0; e.cd = min(e.cd, 30); if (e.state === 'sit') hold(e, F, 'idle'); e.wait = 40; }
}
export default {
  kind: 'copyist', name: 'Copyist',
  fresh: { name: 'Copyist', family: 'gaol', areas: ['stacks'], hp: 60, atk: 10, def: 2, xp: 34, gold: [12, 26], w: 9, h: 58, spawn: 'place', touch: 0, turns: false, rooted: true, agile: false, armour: true, bloodless: false },
  stats: {},
  init(e, F) { boxes(e, F); e.harmless = true; e.straight = true; e.anchored = true; e.cd = 60; e.wait = 0; play(e, F, 'write', 'rest'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, d = abs(F.dx(e)), lvl = abs(F.dy(e)) < 120, s = e.state; e.harmless = true; e.vx = 0; if (e.cd > 0) e.cd--; if (e.wait > 0) e.wait--;
    if (s === 'blot') { if (since(e) > BLOTTED) { e.up = 0; e.wait = 0; free(e, F, 40); hold(e, F, 'idle'); } return; }
    if (e.log && (d > 460 || !lvl)) { wipe(e, F); e.up = 0; }
    ink(e, F); if (e.state === 'blot' || e.dying) return;
    if (s === 'rest') { if (p.dead || !lvl || d > 250 || !F.seen(e)) return; F.face(e); free(e, F, 60); hold(e, F, 'idle'); e.wait = 10; return; }   // (he has been at somebody else's page)
    if (s === 'dip') { const i = fresh(e, F); if (i === 0) F.telegraph(e, 'glint', 28, { hold: false, tip: [6, -86] }); if (i === 2) { e.log = []; e.up = 0; F.sfx('orbChime'); F.teach('copyist', 'HIS INK DOES WHAT YOU DID, TWO SECONDS LATE. HIS BOARD TURNS YOUR BLOWS, BUT NOT THE INK\'S.'); } if (F.done(e)) free(e, F, 70); return; }
    if (s === 'jab') { const i = fresh(e, F), h = F.an(e).hit && F.an(e).hit[F.frame(e)]; if (i === 0) F.telegraph(e, 'glint', 22, { hold: false, tip: [-8, -44] }); if (i === 2) F.sfx('stab'); if (h && !e.hd && F.strike(e, h)) e.hd = true; if (F.done(e)) free(e, F, F.irnd(70, 100)); return; }
    if (s === 'flick') { const i = fresh(e, F); if (i === 0) F.telegraph(e, 'glint', 24, { hold: false, tip: [4, -84] });
      if (i === 2) { F.sfx('swing'); const D = clampD(d); for (const k of [-0.32, 0, 0.36]) { const T = 46, x = e.x + e.face * 20, to = e.x + e.face * D * (1 + k); F.shoot(e, { x, y: e.y - 54, vx: (to - x) / T, vy: -3, g: 0.16, r: 4, dmg: round(F.st(e).atk * 0.6), life: 130, stick: 46, parry: true, own: true, frames: ['blot'], draw: drop }); } }
      if (F.done(e)) free(e, F, F.irnd(110, 160)); return; }
    if (s === 'tut') { if (F.done(e)) free(e, F, min(e.cd, 24)); return; }
    if (s === 'turn') { if (F.done(e)) free(e, F, e.cd); return; }
    if (p.dead || !lvl || d > 460) { hold(e, F, 'write'); return; }
    if (sign(p.x - e.x) !== e.face && d > 6) { if (++e.bk > 14) { e.bk = 0; F.face(e); play(e, F, 'turn'); } return; } e.bk = 0;
    if (!e.log && !(e.wait > 0)) { play(e, F, 'dip'); return; }
    if (d < 40 && e.cd > 26) e.cd = 26; if (e.cd > 0) return;
    if (d < 40 && abs(F.dy(e)) < 34 && F.claimToken(e, 1, 70, 'melee')) { play(e, F, 'jab'); return; }
    if (d > 74 && d < 230 && abs(F.dy(e)) < 60 && F.claimToken(e, 1, 90, 'ranged')) { play(e, F, 'flick'); return; }
    e.cd = 12;
  },
  // your own blow: the board goes up, and a quarter of it comes through. (a burn, a venom, and what the ink does, are not a thing you can hold a board up to)
  hit(e, dmg, a, F) {
    if (!a || a.quiet || e.own || e.state === 'blot' || e.state === 'death') return true; const q = Math.max(1, round(dmg / 4)); if (e.hp - q <= 0) return true;
    e.hp -= q; F.number(e.x, e.y - 74, q, '#8f98b5'); if (/^(sit|rest|turn)$/.test(e.state) && F.G.tick > (e.tutT || 0)) { if (e.state === 'rest') e.wait = 20; e.tutT = F.G.tick + 74; F.face(e); play(e, F, 'tut'); } return false;   // (once in a while: he has work to do)
  },
  die(e, F) { wipe(e, F); F.anim(e, 'death', true); e.state = 'death'; e.vx = 0; e.seenF = -1; e.harmless = true; F.debris(e.x + e.face * 12, e.y - 40, 7, ['#f3e3c0', '#d8c094', '#a8875a']); return true; },
  dieThink(e, F) { if (fresh(e, F) === 2) { F.sfx('thud'); F.sfx('creak'); F.spawnFx('dust', e.x - e.face * 20, e.y); } if (F.done(e)) F.gone(e); },
  draw(ctx, e, sx, sy, F) {
    const ox = round(sx - e.x), oy = round(sy - e.y), s = e.dark, L = e.log, pool = (x, y, w) => { x = round(x) + ox; y = round(y) + oy; ctx.fillStyle = '#d42a2a'; ctx.fillRect(x - w, y - 1, w * 2, 3); ctx.fillRect(x - w + 3, y - 2, w * 2 - 6, 5); ctx.fillStyle = '#140d1f'; ctx.fillRect(x - w + 1, y - 1, w * 2 - 2, 2); ctx.fillStyle = '#3d6cc0'; ctx.fillRect(x - w + 4, y - 1, w, 1); };
    if (L && !s && L.length > LAG - 70) { const u = (L.length - LAG + 70) / 70, k = L[0], f = F.floorAt(k.x, k.y - 6, k.y + 120); if (f !== null) { pool(k.x, f, 5 + round(u * 11)); if (u > 0.5) { const h = round((u - 0.5) * 26); ctx.fillStyle = '#d42a2a'; ctx.fillRect(round(k.x) + ox - 5, f + oy - h - 1, 10, h); ctx.fillStyle = '#140d1f'; ctx.fillRect(round(k.x) + ox - 4, f + oy - h, 8, h); ctx.fillStyle = '#3d6cc0'; ctx.fillRect(round(k.x) + ox - 4, f + oy - h, 1, h); ctx.fillRect(round(k.x) + ox - 3, f + oy - h - 1, 6, 1); } } }
    F.drawAnim(ctx, e, sx, sy);
    if (s) { const f = F.floorAt(s.x, s.y - 6, s.y + 14); if (f !== null) pool(s.x, f, 11 + ((e.t >> 3) & 1)); F.shade(ctx, round(s.x) + ox, round(s.y) + oy, s.f, s.n, s.i, INKS); for (let j = 0; j < 3; j++) { const t = (e.t + j * 13) % 39; if (t < 22) { ctx.fillStyle = j & 1 ? '#24408c' : '#0d1330'; ctx.fillRect(round(s.x) + ox - 7 + j * 6, round(s.y) + oy - 34 + round(t * t * 0.07), 2, 3); } } }
  },
};
const clampD = (d) => Math.max(90, min(210, d));
const drop = (ctx, s, x, y, F) => { const f = s.stuck ? 2 : (s.t >> 3) & 1; F.drawFrame(ctx, { ...s.from, face: s.vx < 0 ? -1 : 1 }, `rd_copyist_s_blot_${f}`, x, y + (s.stuck ? 4 : 0)); };
