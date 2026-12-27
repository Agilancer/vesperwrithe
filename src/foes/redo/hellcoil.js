// The Hellcoil, remade (painted by tools/art/foes/redo/portent6/hellcoil.mjs): the crypt under the chapel, got up and walking, and a road along the top of it 44 px up that a man can stand on and be carried. As it did, what it does goes by where he is: before
// its head it bites (one bite at once, the next held back till he has jumped); on its back the fire in it runs from tail to head under the plates (jump it as it passes); behind its tail it spits twice, high and then low; its galls hatch two gallwings, twice; and
// only a heavy blow, while it is at its ease, shakes it. New:
//   stoke, gore, pant, rouse   its jaw goes down to the flags and its fires are drawn up; it backs a step; and all of it comes at him at once, like a train. Get up on its back, or be a long way off. It is out of breath after, and what he gets to it then tells double
//   guard                      its forehead put down before it, and the horns with it. Its back is still its back
import { own, play, rest, set } from './_own.js';
import { pays, open } from '../_beats.js';
const S = (n, k) => set('hellcoil', n, k), PLATE = S('plate', 4), HEAT = S('heat', 4), SAC = S('sac', 4), LEGS = S('legs', 16), HOOK = S('hook', 4), RUIN = S('ruin', 15), GOB = S('gob', 3);
const deck = { left: -132, right: 132, height: 44 }, plates = [3, 0, 0, 2, 1, 0, 2, 1, 0, 0, 3], FIRE = 34, STEP = 5, RUN = 4.5, FAR = 27;   // ticks its last plates glow before the fire sets off, and ticks a plate; how fast it comes, and for how long
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const riding = (e, F) => { const p = F.p, dx = p.x - e.x; return p.onGround && p.y === e.y - deck.height && dx >= deck.left && dx <= deck.right; };
const carry = (e, F, v) => { const p = F.p; if (riding(e, F) && !F.wallAt(p.x + v, p.y, 9, 64)) p.x += v; e.x += v; e.phase = (e.phase + v + 32) % 16; };
const clear = (e, F, n) => { for (let i = 140; i <= 190 + n; i += 12) { const f = F.floorAt(e.x + i, e.y - 6, e.y + 6); if (f === null || Math.abs(f - e.y) > 2 || F.wallAt(e.x + i, e.y, 4, 40)) return false; } return true; };
const clearBack = (e, F) => !F.wallAt(e.x - 150, e.y, 4, 40) && F.floorAt(e.x - 146, e.y - 6, e.y + 6) !== null;
const go = (e, F, clip, state = clip, kind = 'melee', ttl = 170) => { if (!F.claimToken(e, 1, ttl, kind)) return false; play(e, F, clip, state); return true; };
const it = own('hellcoil', {
  ring: 'clang', guard: { odds: 0.26, r: 215, cd: [280, 400] }, may: (e, F) => F.p.x - e.x > 120 && F.p.y > e.y - 40, open: (e) => !e.fore,
  init(e, F) { Object.assign(e, { deck, home: e.x, dir: 1, phase: 0, face: 1, hang: true, broods: 0, incubate: 65, cd: 24, ncd: F.irnd(260, 420) }); },
  each(e, F) {
    e.face = 1; e.kb = 0; e.ground = true; e.liveCycle = true; e.fore = F.p.x - e.x > 120; if (F.p.dead || Math.abs(F.p.x - e.x) > 380) return;
    if (e.hatch) { if (--e.hatch === 16) { for (const side of [-1, 1]) { const x = e.x + 72 * side; F.spawn('gallwing', x, e.y - 26, { side, lv: e.lv, home: e.home }); F.debris(x, e.y - 30, 5, F.st(e).bits); } F.sfx('squelch'); e.broods++; e.incubate = 390; } }
    else if (e.broods < 2 && --e.incubate <= 0 && !F.G.enemies.some((o) => o.kind === 'gallwing' && !o.dead && !o.dying)) e.hatch = 48;
  },
  hit(e, dmg, a, F) { e.fore = F.p.x - e.x > 120; pays(e, F, dmg, a); if (open(e)) return true; },
  steady: (e, a) => e.state !== 'guard' && (a.cls !== 'heavy' || e.state !== 'idle'),   // plate: only a heavy blow shakes it, and never in the middle of a move
  free(e, F) {
    const p = F.p, dx = p.x - e.x; if (Math.abs(dx) > 380) return;
    if (e.cd <= 0) {
      const on = riding(e, F), behind = dx < -128 && dx > -290 && Math.abs(p.y - e.y) < 50;
      if (e.ncd <= 0 && dx > 178 && dx < 268 && p.onGround && Math.abs(p.y - e.y) < 12 && e.x - e.home < 50 && F.seen(e) && clear(e, F, 60) && go(e, F, 'stoke', 'stoke', 'melee', 260)) { e.ncd = F.irnd(520, 760); return; }
      if (dx > 121 && dx < 212 && p.y > e.y - 36 && go(e, F, 'bite')) { e.hold = (e.bites = (e.bites || 0) + 1) % 2 ? 0 : F.irnd(20, 34); F.telegraph(e, e.hold ? 'heavy' : 'glint', 27 + e.hold, { hold: false, tip: [170, -34] }); return; }
      if ((on || behind) && F.seen(e) && go(e, F, 'brood', on ? 'vent' : 'spit')) { e.ven = 0; e.fired = false; F.rune(e.x - (on ? 108 : 150), e.y - (on ? deck.height : 0), FIRE, { w: 26 }); F.sfx('tell'); return; }
    }
    if (e.t % 2) return; if (Math.abs(e.x - e.home) >= 66) e.dir = Math.sign(e.home - e.x); carry(e, F, e.dir);
  },
  bite(e, F) { if (e.hold > 0 && e.at >= 26) { e.at = 26; e.hold--; } if (F.done(e)) rest(e, F, F.irnd(130, 160)); },
  vent(e, F) { const n = ++e.ven - FIRE; if (n < 0) return; const i = -5 + Math.floor(n / STEP), x = 24 * i; if (i > 5) return rest(e, F, F.irnd(150, 185)); if (!e.fired) e.fired = F.strike(e, [x - 12, -62, 24, 20]); if (n % STEP === 0) { F.spawnFx('spark', e.x + x, e.y - 46); F.debris(e.x + x, e.y - 50, 3, ['#f08a22', '#e4bb68']); } },
  spit(e, F) { const n = ++e.ven - FIRE; if (n === 0 || n === 22) { F.shoot(e, { x: e.x - 140, y: e.y - (n ? 12 : 42), vx: -3, vy: 0, r: 4, frames: GOB, dur: 4, flip: true, parry: true, life: 120 }); F.sfx('swing'); } if (n >= 40) rest(e, F, F.irnd(150, 185)); },
  stoke(e, F) { if (e.tm > 40 && clearBack(e, F)) carry(e, F, -1.5); if (e.tm === 41) F.sfx('grind'); if (e.tm % 9 === 0) F.debris(e.x + 176, e.y - 4, 2, ['#f08a22', '#e4bb68']); if (F.done(e)) { F.sfx('dash'); F.shake(3); play(e, F, 'gore'); } },
  gore(e, F) {
    const stop = !clear(e, F, -4); if (!stop) carry(e, F, RUN); if (e.tm % 4 === 0) { F.spawnFx('dust', e.x - 120 + ((e.tm * 37) % 240), e.y); F.shake(1); }
    if (stop || e.tm >= FAR) { F.releaseToken(e); if (stop) { F.shake(5); F.sfx('slam'); } play(e, F, 'pant', 'spent'); }
  },
  spent(e, F) { if (e.tm > 80) play(e, F, 'rouse'); },
  rouse(e, F) { if (F.done(e)) rest(e, F, F.irnd(50, 80)); },
}, {}, {});
export default {
  ...it,
  staggered(e, F, on) { e.tg = null; F.releaseToken(e); if (on) play(e, F, 'pant', 'reel'); else rest(e, F, 40); },
  // its head goes first; and then every bay he could stand on, on the tick that it breaks. (The deck is a new one each time: they all share the one they came with.)
  die(e, F) { F.releaseToken(e); e.tg = null; e.deck = { ...deck, right: deck.right - 24 }; F.debris(e.x + 120, e.y - 22, 6, F.st(e).bits); play(e, F, 'death'); F.sfx('squelch'); return true; },
  dieThink(e, F) { if (e.at % 4 === 0 && e.at <= 40) { e.deck.right -= 24; F.debris(e.x + 120 - e.at * 6, e.y - 22, 6, F.st(e).bits); if (e.at % 12 === 0) F.sfx('slam'); } if (F.done(e)) { F.debris(e.x, e.y - 12, 8, F.st(e).bits); F.gone(e); } },
  draw(ctx, e, x, y, F) {
    const piece = (key, dx, dy = 0) => F.drawFrame(ctx, e, key, x + dx, y + dy), age = (i) => (e.dying ? e.at - 4 * (5 - i) : -1), ph = ((Math.floor(e.phase) % 16) + 16) % 16;
    // the fires draw up from the tail as the head rears; every window burns while the bite is held, and all the time it is coming
    const fr = e.state === 'bite' && !e.dying ? F.frame(e) : -1, hot = !e.dying && (e.state === 'gore' || e.state === 'stoke'), out = e.state === 'spent' || e.state === 'reel';
    piece(HOOK[ph >> 2], -130, clamp(age(-5), 0, 12));
    for (let i = -5; i <= 5; i++) {
      const a = age(i), dx = 24 * i; if (a >= 0) { piece(RUIN[(Math.abs(i) === 3 ? 4 : plates[i + 5]) * 3 + Math.min(2, Math.floor(a / 5))], dx); continue; }   // down it comes, and there it lies
      piece(LEGS[(ph + 3 * i + 16) % 16], dx); const gall = Math.abs(i) === 3, wide = gall && e.hatch ? Math.min(3, Math.floor(Math.min(48 - e.hatch, e.hatch) / 5)) : 0;
      const at = e.dying ? 99 : e.state === 'vent' && e.ven >= FIRE ? -5 + Math.floor((e.ven - FIRE) / STEP) : 99;
      const lit = e.dying || out ? false : hot ? e.state === 'gore' || i + 5 < e.tm / 3.4 : e.state === 'vent' || e.state === 'spit' ? (i <= -4 && e.ven < FIRE) || Math.abs(i - at) < 2 : fr === 2 || (fr === 1 && i > 0) || (fr === 0 && i > 3);
      piece(gall ? SAC[wide] : (lit ? HEAT : PLATE)[plates[i + 5]], dx);
    }
    F.drawAnim(ctx, e, x + 130, y);
  },
};
