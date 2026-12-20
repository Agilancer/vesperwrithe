// The Row Warden of the Lantern Watch, boss of the Bone Yards in the City State of Phobos (src/phobos.js): a gaunt giant
// in the Watch's oxblood coat and hood, a grave-digger's spade his size, and the Watch's lantern on a crook over his
// shoulder, whose grave light calls the dead up out of the rows. Art: tools/art/bosses/boneyards.mjs -> boss_boneyards
// (the man, the hands, the markers, the clods); the yard: arena_boneyards (walls, yews, the rows, a mausoleum at each
// end whose roof is a ledge).
//   One (the lantern lit):
//     the Chop    close in, the spade goes up over his shoulder (the tell) and comes down edge first into the earth;
//                 a headstone it lands by breaks.
//     the Fling   further off, he digs the spade in and heaves: three clods of grave earth arc out at him.
//     the Call    he lifts the lantern; its light runs along the earth where hands will come up (the tell), then the
//                 hands claw up out of the earth there, and one of the risen dead climbs out with them.
//   Two (at half his life): he smashes the lantern on the ground, throws back his hood, and the grave light is in his
//     skull. Quicker; he leaps across the yard to chop, and the landing throws the earth up both ways (jump it).
// A boss module: see the contract at the top of src/bosses/index.js.
import { zap } from './_phobos.js';
import { lean } from './openings.js';

const T = 16, AT = 'arena_boneyards';
const DMG = { chop: 1.25, land: 1.3, clod: 0.6, hand: 0.7, wave: 0.7 };
const EARTH = ['#3b2a22', '#5a4030', '#7a5a40'], SOUL = ['#7ef0c8', '#c8fff0', '#3aa88a'];

function go(e, F, state, anim = state) { e.state = state; e.st = 0; e.hitDone = false; e.impT = undefined; e.wasStrike = false; F.anim(e, anim, true); }
const frameIn = (e, F, name) => { const an = F.an(e); return an && an[name] && an[name].includes(F.frame(e)); };
// the spade: boxes from his fist out past the blade's tip
function spade(e, F, dmg) {
  if (e.hitDone) return false; const an = F.an(e); if (!an || !an.pt || !an.pt.tip) return false;
  const i = F.frame(e), t = an.pt.tip[i], h = an.pt.hand[i]; if (!t || !h) return false;
  for (let k = 0; k <= 6; k++) { const q = 0.4 + (0.8 * k) / 6, x = h[0] + (t[0] - h[0]) * q, y = h[1] + (t[1] - h[1]) * q; if (F.strike(e, [x - 18, y - 18, 36, 36], dmg)) { e.hitDone = true; return true; } }
  return false;
}
const tip = (e, F) => { const an = F.an(e), i = F.frame(e), q = an && an.pt && an.pt.tip && an.pt.tip[i]; return q ? [e.x + e.face * q[0], e.y + Math.min(0, q[1])] : [e.x + e.face * 150, e.y]; };
// the earth thrown up along the floor from where the spade lands: a low run of dirt (jump it)
function upheave(e, F, x, dir) {
  const y = e.fy, rw = F.G.rw;
  F.shoot(e, { x, y: y - 9, vx: dir * 3.6, r: 9, life: 150, ghost: true, dmg: Math.round(F.st(e).atk * DMG.wave),
    think(s) { if (s.t % 4 === 0) F.spawnFx('dust', s.x, y, { front: false }); if (s.t % 8 === 0) F.debris(s.x, y - 4, 2, EARTH); if (s.x < 3 * T || s.x > rw - 3 * T) s.dead = true; },
    draw(ctx, s, sx, sy) { F.drawFrame(ctx, e, 'rw_clod' + ((s.t >> 2) & 1), sx, sy + 4, s.vx < 0, null); } });
}

export default lean({
  area: 'boneyards', id: 'boneyards', name: 'The Row Warden',
  hp: 600, atk: 8, def: 1, xp: 420, gold: [60, 110], w: 30, h: 214, armour: true, touch: 0,
  weak: ['holy'], resist: ['dark'], immune: [],

  // The yard of the rows: the city's bone-grey wall across the back with its yews, the rows of the dead under their
  // stones, a mausoleum at each end (their roofs are ledges), and two low tomb-lids to stand on in between.
  arena(r, A) {
    const W = A.W, F0 = A.floor;
    A.plat(4, 11, F0 - 6); A.plat(W - 12, W - 5, F0 - 6); A.plat(26, 32, F0 - 4); A.plat(W - 33, W - 27, F0 - 4);
    const f = (k, x, y, o = {}) => (r.feats || (r.feats = [])).push({ k, x: x * T, y: y * T, atlas: AT, ...o });
    for (let x = 0; x < W; x += 16) f('sky', x + 8, 26);
    f('keep', W * 0.58, 22);
    for (let x = 0; x < W; x += 10) f('wall', x + 5, F0);
    for (let x = 14; x < W - 14; x += 13) f('rows', x + 6, F0);
    f('tomb', 7.5, F0, { tw: 9, th: 7 }); f('tomb', W - 7.5, F0, { tw: 9, th: 7, flip: true });
    for (const x of [20, W - 21]) A.ent('candle', x, F0);
  },

  init(e, F) {
    e.ph = 1; e.cd = 60; e.leapCd = 120; e.fy = e.y; e.calls = []; e.adds = []; e.lamp = null; e.n = 0;
    const rw = F.G.rw; e.markers = [0.22, 0.36, 0.64, 0.78].map((k) => ({ x: Math.round(rw * k), broken: false }));
  },

  die(e, F) { return true; },

  think(e, F) {
    const p = F.p, s = F.st(e), dx = p.x - e.x, ad = Math.abs(dx), rw = F.G.rw; e.st++;
    e.box = [e.x - 32, e.y - 214, 64, 214];
    tickCalls(e, F);
    if (e.leapCd > 0) e.leapCd--;
    if (e.ph === 1 && e.state !== 'smash' && e.hp <= e.hpMax * 0.5 && e.ground && (e.state === 'idle' || e.state === 'walk' || e.st > 30)) go(e, F, 'smash');
    const two = e.ph === 2, idleA = two ? 'idle2' : 'idle', walkA = two ? 'walk2' : 'walk';
    switch (e.state) {
      case 'idle': case 'walk': {
        F.face(e); if (e.cd > 0) e.cd--;
        if (e.cd <= 0 && e.ground) {
          // the move counter turns only when he does something, so the Call comes every third move
          const pick = (st, an) => { e.n++; return go(e, F, st, an); }, high = p.y < e.fy - 50;
          if (e.n % 3 === 2 && !e.calls.length && ad < 520) return pick('call', two ? 'idle2' : 'call');
          if (high && ad < 460) return pick(two ? 'fling2' : 'fling');            // up on a ledge: the clods reach him there
          if (ad < 160) return pick(two ? 'chop2' : 'chop');
          if (two && ad > 240 && ad < 700 && e.leapCd <= 0) { e.leapCd = 240; return pick('leap'); }
          if (ad < 460) return pick(two ? 'fling2' : 'fling');
        }
        if (ad > 150) { e.state = 'walk'; F.anim(e, walkA); if (!F.walk(e, two ? 1.25 : 0.85)) { e.state = 'idle'; F.anim(e, idleA); } }
        else { e.state = 'idle'; F.anim(e, idleA); }
        break;
      }
      case 'chop': case 'chop2': {
        const strike = frameIn(e, F, 'hit');
        if (strike || (e.impT !== undefined && e.st - e.impT < 6)) spade(e, F, Math.round(s.atk * DMG.chop));
        if (strike && e.st % 2 === 0) F.sfx('swingHeavy');
        if (!strike && e.wasStrike) { e.impT = e.st; const [hx] = tip(e, F); F.shake(7); F.sfx('slam'); F.spawnFx('dust', hx, e.y); F.debris(hx, e.y - 4, 10, EARTH); breakNear(e, F, hx); if (two) upheave(e, F, hx, e.face); }
        e.wasStrike = strike;
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = two ? 28 : 44; }
        break;
      }
      case 'fling': case 'fling2': {
        if (frameIn(e, F, 'throw') && !e.thrown) {
          e.thrown = true; F.sfx('swingHeavy'); const n = two ? 5 : 3, ox = e.x + e.face * 60, oy = e.y - 120;
          for (let i = 0; i < n; i++) { const tx = Math.max(4 * T, Math.min(rw - 4 * T, p.x + (i - (n - 1) / 2) * 56)), K = 40 + i * 3;
            F.shoot(e, { x: ox, y: oy, vx: (tx - ox) / K, vy: (e.fy - oy) / K - 0.5 * 0.3 * K, g: 0.3, r: 7, life: 120, dmg: Math.round(s.atk * DMG.clod),
              think(q) { if (q.y >= e.fy - 4) { q.dead = true; F.spawnFx('dust', q.x, e.fy); F.debris(q.x, e.fy - 4, 4, EARTH); } },
              draw(ctx, q, sx, sy) { F.drawFrame(ctx, e, 'rw_clod' + ((q.t >> 3) & 1), sx, sy, false, null); } }); }
        }
        if (F.done(e)) { e.thrown = false; go(e, F, 'idle', idleA); e.cd = two ? 26 : 40; }
        break;
      }
      case 'call': {   // the lantern raised: the light runs along the earth where the hands will come
        // (in two the lantern is gone: the light in his skull calls them, quicker, four of them, and no risen man)
        if (e.st === 10) {
          F.sfx('cast'); const far = p.x > rw / 2 ? -1 : 1, xs = two ? [p.x, p.x - 70, p.x + 70, p.x + far * 150] : [p.x, p.x - 70, p.x + 70];
          xs.forEach((x, i) => e.calls.push({ x: Math.max(4 * T, Math.min(rw - 4 * T, x)), t: two ? -30 : -50, hit: false, risen: !two && i === 1 }));
        }
        if (two ? e.st > 34 : F.done(e)) { go(e, F, 'idle', idleA); e.cd = 30; }
        break;
      }
      case 'smash': {   // the lantern dashed on the earth; the hood back; the light in his skull
        if (e.st === 1) F.sfx('groan');
        if (e.st === 40) { e.lamp = { x: e.x + e.face * 50 }; F.sfx('slam'); F.shake(8); F.freeze(6); F.debris(e.lamp.x, e.fy - 8, 14, SOUL); e.calls.length = 0; crumble(e, F); }
        if (F.done(e)) { e.ph = 2; go(e, F, 'idle2'); e.cd = 24; F.sfx('groan'); }
        break;
      }
      case 'leap': {
        if (e.st === 1) F.sfx('groan');
        if (F.done(e)) { const tx = Math.max(6 * T, Math.min(rw - 6 * T, p.x - e.face * 80)); F.jump(e, 7.5, Math.max(-7.5, Math.min(7.5, (tx - e.x) / 56))); F.sfx('jump'); go(e, F, 'air'); }
        break;
      }
      case 'air': {
        if (e.ground && e.st > 4) { e.vx = 0; go(e, F, 'land'); F.shake(10); F.sfx('slam'); const [hx] = tip(e, F); F.spawnFx('burst_big', hx, e.y - 6); F.debris(hx, e.y - 4, 12, EARTH); breakNear(e, F, hx); upheave(e, F, hx, e.face); upheave(e, F, e.x - e.face * 30, -e.face); }
        break;
      }
      case 'land': {
        if (frameIn(e, F, 'hit')) spade(e, F, Math.round(s.atk * DMG.land));
        if (F.done(e)) { go(e, F, 'idle2'); e.cd = 30; }
        break;
      }
      default: go(e, F, 'idle', idleA);
    }
    e.x = Math.max(3 * T + 34, Math.min(rw - 3 * T - 34, e.x));
  },

  dieThink(e, F) {
    e.st = (e.st || 0) + 1; if (e.state === 'death' && !e.fell) { e.fell = true; e.state = 'dying'; F.anim(e, 'death', true); e.st = 0; e.calls = []; crumble(e, F); }
    e.box = [e.x - 34, e.y - 120, 68, 120];
    if (e.st === 30 || e.st === 60) { F.sfx('thud'); F.shake(5); }
    if (e.st === 76) { F.sfx('slam'); F.shake(12); F.spawnFx('dust', e.x + e.face * 60, e.y); F.debris(e.x, e.y - 10, 18, EARTH); }
    if (e.state === 'dying' && F.done(e)) e.state = 'death';
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G;
    for (const m of e.markers) F.drawFrame(ctx, e, m.broken ? 'rw_marker_broken' : 'rw_marker', m.x - cx, e.fy - cy, false, null);
    if (e.lamp) F.drawFrame(ctx, e, 'rw_lamp_down', e.lamp.x - cx, e.fy - cy, false, null);
    for (const c of e.calls) {
      if (c.t < 0) { if (c.t > -44 || (G.tick >> 2) & 1) F.drawFrame(ctx, e, 'rw_glow', c.x - cx, e.fy - cy, false, null); }
      else F.drawFrame(ctx, e, 'rw_hand' + Math.min(2, c.t >> 2), c.x - cx, e.fy - cy, false, null);
    }
    F.drawAnim(ctx, e, sx, sy);
  },
}, { atk: (e) => /^(chop2?|fling2?|call|leap|air|land)$/.test(e.state), hug: 0.10, hugN: 150 });

// a headstone the spade lands by cracks in two
function breakNear(e, F, x) { for (const m of e.markers) if (!m.broken && Math.abs(m.x - x) < 46) { m.broken = true; F.sfx('thud'); F.debris(m.x, e.fy - 30, 10, ['#8a8696', '#c4c0cc', '#5c5a6c']); } }
// the called rows: the glow (a warning), then the hands claw up and grab, then sink; the middle one brings a risen man
function tickCalls(e, F) {
  for (const c of e.calls) {
    c.t++;
    if (c.t === 0) { F.spawnFx('mound', c.x, e.fy + 1, { front: true }); F.sfx('rise'); F.debris(c.x, e.fy - 4, 6, EARTH); }
    if (c.t >= 8 && c.t < 30 && !c.hit && zap(F, c.x - 14, e.fy - 44, 28, 44, Math.round(F.st(e).atk * DMG.hand), c.x)) c.hit = true;
    if (c.t === 20 && c.risen) { e.adds = e.adds.filter((a) => a && !a.dead); if (e.adds.length < 2) { const a = F.spawn('risen', c.x, e.fy, { lv: e.lv }); if (a) e.adds.push(a); } }
  }
  e.calls = e.calls.filter((c) => c.t < 60);
}
// the dead he called go back to dust when his lantern breaks and when he falls
function crumble(e, F) { for (const a of e.adds) if (a && !a.dead) { a.dead = true; F.spawnFx('dust', a.x, a.y); F.debris(a.x, a.y - 20, 8, ['#8a8696', '#c4c0cc', '#5c5a6c']); } e.adds = []; }
