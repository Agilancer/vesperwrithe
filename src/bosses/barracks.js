// The boss of the Barracks Ward in the City State of Phobos: General Varkoth, who keeps the curfew. A huge man in
// blackened plate etched with gold, his visor wrought as a dead man's face, a red panache, a halberd, and the regiment's
// standard on his back (art: tools/art/bosses/barracks.mjs -> boss_barracks, and boss_barracks_rallied for his second
// phase and his end; the parade ground: arena_barracks).
//   The watch walks the wall walk with curfew lanterns: their light sweeps the ground, and if it finds him the watch
//     looses on the marked stones (keep out of the light or step off the marks).
//   One: the halberd chopped overhead into the flags ahead (step out of it); the same axe reaped wide across the flags at
//     his shins (jump it); the spike thrust in a long lunge; the call to the watch.
//   Two (at half his life): he plants the standard behind him and comes on rallied, faster, harder to hurt while it
//     stands (cut it down: three blows), goes from the reap straight into the chop, and leaps to chop; the lanterns sweep faster.
// A boss module: see the contract at the top of src/bosses/index.js.
import { lean } from './openings.js';
import { need } from '../assets.js';
const T = 16, AT = 'arena_barracks', A1 = 'boss_barracks', A2 = 'boss_barracks_rallied';
const DMG = { chop: 1.2, reap: 1.0, thrust: 1.0, land: 1.3, wave: 0.7, bolt: 0.5 };

function go(e, F, state, anim = state) { e.state = state; e.st = 0; e.hitDone = false; e.impT = undefined; e.wasStrike = false; F.anim(e, anim, true); }
// the halberd's head, from where his leading fist is to the end of the spike: boxes along it
function haft(e, F, dmg, from = 0.45) {
  if (e.hitDone) return false; const an = F.an(e); if (!an || !an.pt || !an.pt.tip) return false;
  const i = F.frame(e), t = an.pt.tip[i], h = an.pt.hand[i]; if (!t || !h) return false;
  // the tip point is the end of the spike; the axe is the last third
  const dx = t[0] - h[0], dy = t[1] - h[1];
  for (let k = 0; k <= 6; k++) { const q = from + ((0.97 - from) * k) / 6, x = h[0] + dx * q, y = h[1] + dy * q; if (F.strike(e, [x - 16, y - 16, 32, 32], dmg)) { e.hitDone = true; return true; } }
  return false;
}
const frameIn = (e, F, name) => { const an = F.an(e); return an && an[name] && an[name].includes(F.frame(e)); };
const head = (e, F) => { const an = F.an(e), i = F.frame(e), q = an && an.pt && an.pt.tip && an.pt.tip[i]; return q ? [e.x + e.face * q[0], e.y + q[1]] : [e.x + e.face * 140, e.y]; };
// the reap: everything the axe goes over, from his own feet to the end of the spike, no higher than a man's knees
function scythe(e, F, dmg) {
  if (e.hitDone) return false; const an = F.an(e), t = an && an.pt && an.pt.tip && an.pt.tip[F.frame(e)]; if (!t) return false;
  if (F.strike(e, [18, -30, Math.max(60, t[0] - 24), 30], dmg)) { e.hitDone = true; return true; } return false;
}
function quake(e, F, x, dir, sp = 3.8) {
  const y = e.fy, rw = F.G.rw;
  F.shoot(e, { x, y: y - 9, vx: dir * sp, r: 9, life: 160, ghost: true, dmg: Math.round(F.st(e).atk * DMG.wave),
    think(s) { if (s.t % 5 === 0) F.spawnFx('dust', s.x, y, { front: false }); if (s.t % 9 === 0) F.debris(s.x, y - 4, 2, ['#3a3a4a', '#5c5a6c', '#8a8696']); if (s.x < 3 * T + 10 || s.x > rw - 3 * T - 10) s.dead = true; },
    draw(ctx, s, sx, sy) { if (s.t % 4 < 2) F.drawFrame(ctx, e, 'vk_crack', sx, sy + 9, s.vx < 0, null); } });
}

export default lean({
  area: 'barracks', id: 'barracks', name: 'General Varkoth',
  hp: 310, atk: 12, def: 2, xp: 440, gold: [36, 70], w: 30, h: 196, armour: true, touch: 0,

  // The parade ground: the barracks block across the back, shuttered for the curfew, a lantern tower at each end, drill
  // posts and halberd racks; steps under the wall walk at either end. The watch's lanterns are his (src: think).
  arena(r, A) {
    const W = A.W, F0 = A.floor;
    A.plat(7, 14, F0 - 4); A.plat(12, 21, F0 - 8); A.plat(W - 15, W - 8, F0 - 4); A.plat(W - 22, W - 13, F0 - 8);
    const f = (k, x, y, o = {}) => (r.feats || (r.feats = [])).push({ k, x: x * T, y: y * T, atlas: AT, ...o });
    for (let x = 0; x < W; x += 16) f('sky', x + 8, 26);
    f('keep', W * 0.6, 24);
    for (let x = 6; x < W - 6; x += 15) f('block', x + 7.5, F0, { tw: 15, th: 26 });
    f('tower', 4, F0, { tw: 6, th: 36 }); f('tower', W - 4, F0, { tw: 6, th: 36, flip: true });
    for (const x of [30, W - 31]) f('rack', x, F0, { tw: 5, th: 8 });
    for (const x of [44, W - 45]) f('post', x, F0, { tw: 3, th: 6 });
    for (const x of [24, W / 2, W - 25]) A.ent('brazier', x, F0);
  },

  init(e, F) {
    e.ph = 1; e.cd = 70; e.leapCd = 140; e.alarm = 0; e.seen = 0; e.marks = []; e.std = null; e.fy = e.y; e.atlas = A1; e.reaps = 0; need(A2);
    // the two lanterns on the wall walk, walking their beats
    const rw = F.G.rw; e.lamps = [{ x: rw * 0.3, v: 0.9, x0: 5 * T, x1: rw * 0.55 }, { x: rw * 0.75, v: -0.9, x0: rw * 0.45, x1: rw - 5 * T }];
  },

  hit(e, dmg, a, F) {
    if (e.std && e.std.hp > 0) { e.hp += Math.ceil(dmg / 2); }   // rallied: the standard stands, he shrugs off half
  },

  die(e, F) { if (need(A2)) e.atlas = A2; return true; },

  think(e, F) {
    const p = F.p, s = F.st(e), dx = p.x - e.x, ad = Math.abs(dx), rw = F.G.rw; e.st++;
    e.box = [e.x - 34, e.y - 196, 68, 196];
    need(A2);   // (kept by him from the first blow: the rally does not wait for its picture)
    tickWatch(e, F);
    if (e.leapCd > 0) e.leapCd--;
    if (e.ph === 1 && e.state !== 'rally' && e.hp <= e.hpMax * 0.5 && need(A2) && e.ground && (e.state === 'idle' || e.state === 'walk' || e.st > 30) ) go(e, F, 'rally');
    const two = e.ph === 2, idleA = two ? 'idle2' : 'idle', walkA = two ? 'walk2' : 'walk';
    switch (e.state) {
      case 'idle': case 'walk': {
        F.face(e); if (e.cd > 0) e.cd--;
        if (e.cd <= 0 && e.ground) {
          if (e.alarm > 0 && ad > 100) { e.alarm = 0; return go(e, F, 'call', two ? 'call2' : 'call'); }
          if (ad < 150) { const low = p.onGround && e.reaps < 2 && F.rnd(0, 1) < (e.reaps ? 0.25 : 0.5); e.reaps = low ? e.reaps + 1 : 0; return go(e, F, (low ? 'reap' : 'chop') + (two ? '2' : '')); }
          if (ad < 250) return go(e, F, two ? 'thrust2' : 'thrust');
          if (two && ad < 560 && e.leapCd <= 0) { e.leapCd = 280; return go(e, F, 'leap'); }
        }
        if (ad > 140) { e.state = 'walk'; F.anim(e, walkA); if (!F.walk(e, two ? 1.3 : 0.95)) { e.state = 'idle'; F.anim(e, idleA); } }
        else { e.state = 'idle'; F.anim(e, idleA); }
        break;
      }
      case 'chop': case 'chop2': {
        const strike = frameIn(e, F, 'hit');
        if (strike || (e.impT !== undefined && e.st - e.impT < 6)) haft(e, F, Math.round(s.atk * DMG.chop));
        if (strike && e.st % 2 === 0) F.sfx('swingHeavy');
        if (!strike && e.wasStrike) { e.impT = e.st; const [hx] = head(e, F); F.shake(7); F.sfx('slam'); F.spawnFx('dust', hx, e.y); F.debris(hx, e.y - 4, 8, ['#3a3a4a', '#5c5a6c', '#8a8696']); if (two) quake(e, F, hx, e.face); }
        e.wasStrike = strike;
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = two ? 30 : 46; }
        break;
      }
      case 'reap': case 'reap2': {
        const strike = frameIn(e, F, 'hit');
        if (strike) { scythe(e, F, Math.round(s.atk * DMG.reap)); if (!e.wasStrike) { F.sfx('swingHeavy'); F.shake(3); } const [hx] = head(e, F); if (e.st % 2 === 0) { F.spawnFx('dust', hx, e.fy, { front: false }); F.debris(hx - e.face * 20, e.fy - 3, 2, ['#3a3a4a', '#5c5a6c', '#8a8696']); } }
        e.wasStrike = strike;
        // rallied, he does not stop there: the axe comes on round and over, if the man is still within it
        if (two && !strike && e.st > 40 && ad < 190 && e.chain === undefined) e.chain = F.rnd(0, 1) < 0.5;
        if (F.done(e) || (e.chain && e.st > 44)) { const on = e.chain; e.chain = undefined; if (on) { F.face(e); return go(e, F, 'chop2'); } go(e, F, 'idle', idleA); e.cd = two ? 28 : 44; }
        break;
      }
      case 'thrust': case 'thrust2': {
        const strike = frameIn(e, F, 'hit');
        if (strike) { haft(e, F, Math.round(s.atk * DMG.thrust), 0.7); if (!e.lunged) { e.lunged = true; F.sfx('stab'); } }
        // the lunge carries him forward on the thrust
        if (strike) F.walk(e, 3.2);
        if (F.done(e)) { e.lunged = false; go(e, F, 'idle', idleA); e.cd = two ? 26 : 40; }
        break;
      }
      case 'call': {
        if (e.st === 12) { F.sfx('tick'); markVolley(e, F, two ? 6 : 4); }
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = 26; }
        break;
      }
      case 'rally': {
        if (e.st === 32) { e.std = { x: Math.max(4 * T, Math.min(rw - 4 * T, e.x - e.face * 70)), hp: 3, hit: null, flash: 0 }; F.sfx('thud'); F.shake(5); F.spawnFx('dust', e.std.x, e.y); }
        if (e.st === 40) { e.ph = 2; F.sfx('groan'); F.shake(6); for (const l of e.lamps) l.v *= 1.6; }
        if (F.done(e) && need(A2)) { e.atlas = A2; go(e, F, 'idle', 'idle2'); e.cd = 30; }
        break;
      }
      case 'leap': {
        if (e.st === 1) F.sfx('groan');
        if (F.done(e)) { const tx = Math.max(6 * T, Math.min(rw - 6 * T, p.x - e.face * 70)); F.jump(e, 7, Math.max(-6, Math.min(6, (tx - e.x) / 56))); F.sfx('jump'); go(e, F, 'air'); }
        break;
      }
      case 'air': {
        if (e.ground && e.st > 4) { e.vx = 0; go(e, F, 'land'); F.shake(10); F.sfx('slam'); F.spawnFx('burst_big', e.x + e.face * 110, e.y - 6); quake(e, F, e.x + e.face * 130, e.face); quake(e, F, e.x - e.face * 30, -e.face, 3.2); }
        break;
      }
      case 'land': {
        if (frameIn(e, F, 'hit')) haft(e, F, Math.round(s.atk * DMG.land));
        if (F.done(e)) { go(e, F, 'idle', 'idle2'); e.cd = 34; }
        break;
      }
      case 'reel': {
        if (e.st > 70) { go(e, F, 'idle', idleA); e.cd = 20; }
        break;
      }
      default: go(e, F, 'idle', idleA);
    }
    // the standard: three blows cut it down, and the cut staggers him
    if (e.std && e.std.hp > 0) {
      const ab = F.atkBox(), sd = e.std; if (sd.flash > 0) sd.flash--;
      if (ab && F.p.atk && sd.hit !== F.p.atk && ab[0] < sd.x + 10 && ab[0] + ab[2] > sd.x - 10 && ab[1] < e.fy && ab[1] + ab[3] > e.fy - 190) {
        sd.hit = F.p.atk; sd.hp--; sd.flash = 6; F.sfx('hit'); F.spawnFx('spark', sd.x, F.p.y - 30); F.debris(sd.x, F.p.y - 30, 4, ['#3a0818', '#8e1c2c', '#653c22']);
        if (sd.hp <= 0) { F.sfx('slam'); F.shake(8); F.freeze(8); F.debris(sd.x, e.fy - 120, 18, ['#3a0818', '#8e1c2c', '#bc3438', '#653c22']); if (e.state === 'idle' || e.state === 'walk') { go(e, F, 'reel'); } for (const l of e.lamps) l.v /= 1.6; }
      }
    }
    e.x = Math.max(3 * T + 34, Math.min(rw - 3 * T - 34, e.x));
  },

  dieThink(e, F) {
    e.st = (e.st || 0) + 1; if (e.state === 'death' && !e.fell) { e.fell = true; e.state = 'dying'; F.anim(e, 'death', true); e.st = 0; e.marks = []; }
    e.box = [e.x - 34, e.y - 120, 68, 120];
    for (const l of e.lamps) { l.x += l.v * 0.4; if (l.x < l.x0 || l.x > l.x1) l.v = -l.v; }
    if (e.st === 28 || e.st === 64) { F.sfx('thud'); F.shake(5); }
    if (e.st === 74) { F.sfx('slam'); F.shake(12); F.spawnFx('dust', e.x + e.face * 60, e.y); F.spawnFx('dust', e.x - e.face * 40, e.y); F.debris(e.x, e.y - 10, 18, ['#2a0410', '#3a3a4a', '#5c5a6c']); }
    if (e.state === 'dying' && F.done(e)) e.state = 'death';
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy;
    if (e.std) F.drawFrame(ctx, e, e.std.hp > 0 ? 'vk_standard' + ((F.G.tick >> 3) % 6) : 'vk_standard_down', e.std.x - cx, e.fy - cy, false, e.std.flash ? 'hit1' : null);
    for (const m of e.marks) if (m.t > 0 && (m.t > 24 || (m.t >> 2) & 1)) F.drawFrame(ctx, e, 'vk_mark', m.x - cx, m.y - cy, false, null);
    // the lanterns' light: the beam from the eaves behind him, its pool on the flags
    for (const l of e.lamps) F.drawFrame(ctx, e, 'vk_beam', l.x - cx, e.fy - cy - 6, false, null);
    F.drawAnim(ctx, e, sx, sy);
    for (const l of e.lamps) F.drawFrame(ctx, e, 'vk_pool', l.x - cx, e.fy - cy, false, null);
  },
}, { atk: (e) => /^(chop2?|reap2?|thrust2?|call|rally|leap|air|land)$/.test(e.state), reel: (e) => e.state === 'reel', hug: 0.11, hugN: 130 });

// the watch: the lanterns walk; a man in a pool of their light for a moment raises the alarm, and the watch looses
function tickWatch(e, F) {
  const p = F.p;
  for (const l of e.lamps) { l.x += l.v; if (l.x < l.x0 || l.x > l.x1) { l.v = -l.v; l.x = Math.max(l.x0, Math.min(l.x1, l.x)); } }
  const lit = e.lamps.some((l) => Math.abs(l.x - p.x) < 52 && p.y > e.fy - 400);
  e.seen = lit ? e.seen + 1 : Math.max(0, e.seen - 2);
  if (e.seen > 24 && e.alarm <= 0 && !e.marks.length) { e.alarm = 1; e.seen = 0; F.sfx('tick'); markVolley(e, F, e.ph === 2 ? 4 : 3); }
  for (const m of e.marks) if (--m.t === 0) { F.sfx('shot'); loose(e, F, m); }
  e.marks = e.marks.filter((m) => m.t > -60);
}
function markVolley(e, F, n) {
  const p = F.p, rw = F.G.rw, sp = 44, x0 = p.x - ((n - 1) * sp) / 2 + F.rnd(-12, 12);
  for (let i = 0; i < n; i++) e.marks.push({ x: Math.max(4 * T, Math.min(rw - 4 * T, x0 + i * sp)), y: e.fy, t: 52 + i * 6 });
}
function loose(e, F, m) {
  const vx = -5, vy = 4, k = 110;
  F.shoot(e, { x: m.x - vx * k, y: m.y - vy * k, vx, vy, r: 4, life: k + 60, ghost: true, stick: 50, dmg: Math.round(F.st(e).atk * DMG.bolt), parry: true,
    think(s) { if (!s.stuck && s.y >= m.y - 2) { s.y = m.y - 2; s.stuck = 50; F.spawnFx('dust', s.x, m.y); } },
    draw(ctx, s, sx, sy) { F.drawFrame(ctx, e, 'vk_bolt', sx, sy, false, null); } });
}
