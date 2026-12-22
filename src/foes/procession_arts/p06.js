// The Pickpocket Saint (Black Procession 6, the Chainmarket): the moves he adds and what hangs on him. A pure module:
// nothing is imported (the castle builder reads the roster in node); every hook is handed F and the family's helpers X.
//   swipe   (the roster's) the snatch: he coils low, the taking hand drawn back by his heel, and it darts for the purse
//   alms    (the roster's) he leans back on one leg and pitches three crowns that fall short, on and past him and skip
//           on along the floor (his blade knocks one out of the air)
//   bless   the benediction: he stands up straight, two fingers raised, and the halo blazes. A man FACING it close by
//           is dazzled (he can barely walk for a moment; a dash or a turned back saves him) and the snatch follows
//   strew   bent double he has both arms in the reliquary; then he casts its irons underfoot: three caltrops that lie
//           where they fall for a while (jump them, or wait)
//   statue  his ward: he is a saint of stone, bowl held out; blows ring off it and a blow so turned is answered by the
//           one hand still flesh, out of the stone for the purse (the `filch` clip). Leave the stone alone and it passes
//   vanish  a pinch of incense: he is gone in the smoke and stands behind him
const HOOD = ['#2e142c', '#471b34', '#65263c', '#893a40', '#aa5a4a'], ROPE = ['#1e140e', '#3a2818', '#5c4426', '#806238', '#a8884e'], OCHRE = ['#52280c', '#7e4414', '#a8661e', '#cc8e34', '#ecbe62'];
const COIN = ['shot0', 'shot1', 'shot2', 'shot1'], CAL = ['p06_cal0', 'p06_cal1', 'p06_cal2', 'p06_cal1'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const smokeBits = ['#573a78', '#896ea8', '#c2b0d6', '#eee6f4'];
function steal(e, F) {
  const p = F.p, s = F.G.save;
  if (e.hoard || !(s.gold > 0)) return;
  e.escape = 90; e.hoard = Math.min(9, s.gold); s.gold -= e.hoard; F.sfx('coin'); F.number(p.x, p.y - 58, '-' + e.hoard, '#f7d564');
}
const shown = (e) => !(e.action === 'vanish' && e.key >= 3 && e.key <= 5);
const flesh = (e) => shown(e) && e.action !== 'statue' && e.action !== 'filch';   // (the hood's tail is stone with the rest of him)

export default {
  n: 6,
  drill: ['bless', 'strew'],
  ranged: ['bless', 'strew'],
  range: { alms: 200, bless: 104, strew: 132 },
  stats: { bits: ['#806238', '#76122a', '#e2dccc', '#d9a633'] },
  cloth: [
    // the hood's long tail, the cincture's two knotted ends, a purse that was someone else's
    { at: 'tail', w: [3, 3, 3, 2, 2, 2, 2, 1], seg: 3, ramp: HOOD, layer: 'back', g: 0.2, drag: 0.88, behind: -4, hold: 8, when: flesh },
    { at: 'rope', w: [2, 2, 2, 2, 2], seg: 3, ramp: ROPE, layer: 'front', g: 0.3, drag: 0.9, bob: { r: 2, ramp: ROPE }, hold: 14, when: shown },
    { at: 'rope', w: [2, 2, 2], seg: 3, ramp: ROPE, layer: 'front', g: 0.34, drag: 0.86, bob: { r: 2, ramp: ROPE }, hold: 14, when: shown },
    { at: 'purse', w: [1, 1, 1, 1], seg: 2, ramp: ROPE, layer: 'back', g: 0.34, drag: 0.9, bob: { r: 3, ramp: OCHRE }, hold: 6, when: shown },
  ],
  init(e) { e.statCd = 40; e.vanCd = 170; e.dazT = 0; },
  pick(e, F, k, aim, adx) {
    if (e.dazT > e.t || e.vanAim) { e.vanAim = 0; if (adx < 70) return 'swipe'; }
    if (aim === 'bless' && adx > 96) return e.turn & 1 ? 'alms' : 'strew';
    if (aim === 'strew' && adx < 30) return 'swipe';
    if (aim === 'swipe' && adx > 120) return e.turn & 1 ? 'strew' : 'alms';
    if (aim === 'alms' && adx < 44) return 'bless';
    return aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    const p = F.p, adx = Math.abs(p.x - e.x);
    if (aim === 'alms') {
      // three crowns: short of him (it lies where it falls), on him, past him (they skip twice)
      const T = 44, g = 0.14;
      for (let i = 0; i < 3; i++) {
        const d = Math.max(34, Math.min(250, Math.abs(p.x - x) - 26 + i * 26)), vx = e.face * Math.max(0.9, Math.min(4.6, d / T));
        X.shoot(e, F, x, y, vx, -2.2 - i * 0.25, { frames: COIN, dur: 3, g, bounce: i ? 2 : 0, r: 4, life: 150, parry: true, onEnd(s) { F.debris(s.x, s.y, 2, ['#d9a633', '#f7d868']); } });
      }
      F.sfx('coin');
      return true;
    }
    if (aim === 'bless') {
      F.sfx('toll'); F.shake(2);
      F.debris(x, y - 6, 8, ['#c8a038', '#f0d87a', '#fffadc']);
      // it blinds a man who is looking at it
      if (!p.dead && adx < 124 && Math.abs(p.y - e.y) < 60 && (e.x - p.x) * p.face > 0 && !(p.inv > 0) && p.state !== 'dash') {
        e.pinned = 46; e.dazT = e.t + 46; e.cdCut = 1; F.sfx('glint');
        F.debris(p.x, p.y - 56, 6, ['#f0d87a', '#fffadc', '#ffffff']);
      }
      return true;
    }
    if (aim === 'strew') {
      // the irons: thrown low to lie between them, one at his feet
      const T = 26, g = 0.16, fy = e.y;
      for (let i = 0; i < 3; i++) {
        const d = Math.max(26, Math.min(150, adx * (0.45 + i * 0.3) + (i - 1) * 6)), vx = e.face * d / T, vy = (fy - 3 - y - 0.5 * g * T * T) / T;
        F.rune(x + e.face * d, fy, T + 10, { w: 12 });
        X.shoot(e, F, x, y, vx, vy, { frames: CAL, dur: 3, g, r: 4, life: 330, parry: false, dmg: Math.max(1, Math.ceil(F.st(e).atk * 0.6)),
          think(s) {
            if (!s.lain) {
              if (s.vy <= 0) return;
              const fl = F.floorAt(s.x, s.y - 6, s.y + 6 + s.vy);
              if (fl == null) return;
              s.lain = 1; s.y = fl - 4; s.vx = s.vy = 0; s.g = 0; s.stuck = 210; F.sfx('clank'); return;
            }
            // lying there: it bites the foot that comes down on it
            const q = F.p;
            if (!q.dead && q.onGround && !(q.inv > 0) && Math.abs(q.x - s.x) < 9 && Math.abs(q.y - 4 - s.y) < 9) { F.hurt(s.dmg, s.x); s.stuck = 0; s.dead = true; }
          },
          draw(ctx, s, sx, sy) { F.drawFrame(ctx, e, s.lain ? 'p06_cal0' : CAL[(s.t >> 2) & 3], sx, sy - (s.lain ? 3 : 0), s.vx < 0, s.lain && s.stuck < 40 && (s.stuck >> 2) & 1 ? 'hit2' : null); } });
      }
      F.sfx('chainrun');
      return true;
    }
    return false;
  },
  hit(e, dmg, a, F) {
    if (e.action === 'vanish' && e.key >= 3 && e.key <= 5) return false;   // nothing there but smoke
    if (e.action !== 'statue' && e.action !== 'filch') return;
    const fr = F.frame(e);
    if (a && (a.pierce || a.quiet)) return;
    if (e.action === 'statue' ? fr < 1 || fr > 6 : fr > 5) return;
    // stone: the blow rings off it, and the hand is owed
    if (e.action === 'statue') e.riposte = 1;
    F.sfx('clang'); F.shake(2); F.spawnFx('hit_stab', e.x + e.face * 6, e.y - 34, { flip: e.face > 0 }); F.debris(e.x + e.face * 6, e.y - 34, 5, ['#636181', '#8d7c8c', '#d6c7b4', '#fff6c4']);
    return false;
  },
  tick(e, F, k, X) {
    const p = F.p, adx = Math.abs(p.x - e.x), ady = Math.abs(p.y - e.y);
    if (e.statCd > 0) e.statCd--;
    if (e.vanCd > 0) e.vanCd--;
    if (e.cdCut && free(e)) { e.cdCut = 0; e.cd = Math.min(e.cd || 0, 4); }   // dazzled, or come out of the smoke at his back: the hand comes at once
    if (e.action === 'statue') {
      if (e.riposte && F.frame(e) >= 3) {
        e.riposte = 0;
        if (!p.dead && adx < 50 && ady < 40 && (p.x - e.x) * e.face > 0) { X.act(e, F, 'filch'); F.claimToken(e, 1, 125, 'melee'); F.sfx('tell'); return true; }
      }
      return false;
    }
    if (e.action === 'vanish') {
      const fr = F.frame(e);
      if (fr >= 1 && !e.vanS) { e.vanS = 1; F.sfx('hiss'); F.spawnFx('dust', e.x + e.face * 12, e.y - 1); }
      if (fr >= 4 && e.vanS === 1) {
        e.vanS = 2;
        // behind him, if there is floor to stand on there; else where he was
        for (const d of [32, 24, 44]) { const tx = p.x - p.face * d; if (Math.abs(tx - e.x) < 260 && X.canMove(e, F, tx - e.x)) { F.debris(e.x, e.y - 30, 8, smokeBits); e.x = tx; break; } }
        F.face(e); F.debris(e.x, e.y - 30, 6, smokeBits);
      }
      if (F.done(e)) { e.vanAim = 1; e.cdCut = 1; }
      return false;
    }
    e.vanS = 0;
    if (!free(e) || p.dead || !F.seen(e)) return false;
    // he swings at the saint from the front and close: stone
    if (!e.statCd && p.atk && adx < 74 && ady < 44 && (p.x - e.x) * e.face > 0) {
      e.statCd = 250; e.riposte = 0; e.evade = Math.max(e.evade || 0, 80); X.act(e, F, 'statue'); F.sfx('grind'); return true;
    }
    // a way off, his turn nearly come: the incense
    if (!e.vanCd && !e.hoard && adx > 56 && adx < 200 && ady < 30 && (e.cd || 0) < 14 && !p.atk) {
      e.vanCd = 380; e.evade = Math.max(e.evade || 0, 60); X.act(e, F, 'vanish'); return true;
    }
    return false;
  },
  landed(e, F) {
    if (e.action === 'filch') steal(e, F);
  },
  // the dazzle: three motes of the halo's light about his head while it lasts
  over(ctx, e, x, y, F) {
    if (!(e.dazT > e.t)) return;
    const p = F.p, hx = Math.round(x + p.x - e.x), hy = Math.round(y + p.y - e.y) - 60;
    for (let i = 0; i < 3; i++) {
      const a = e.t * 0.2 + i * 2.094, u = hx + Math.round(Math.cos(a) * 9), v = hy + Math.round(Math.sin(a) * 3);
      ctx.fillStyle = i & 1 ? '#fffadc' : '#f0d87a'; ctx.fillRect(u - 1, v, 3, 1); ctx.fillRect(u, v - 1, 1, 3);
    }
  },
  die(e, F) {
    e.dazT = 0;
    F.debris(e.x, e.y - 40, 6, ['#d9a633', '#f7d868', '#fff6c4']);
  },
};
