// The Sump Glutton is a floor-bound guard of the drain. All moving contacts are
// baked on the same drawings as the claws and the falling curtain of bile.
const bits = ['#5e0818', '#981020', '#d42a2a', '#466656', '#93a67e', '#c5b59a'];
const kind = {
  name: 'Sump Glutton', areas: ['undercroft'], spawn: 'place',
  w: 32, h: 105, hp: 54, atk: 13, def: 1, xp: 28, gold: [8, 16],
  weak: ['fire'], resist: ['blood'], touch: 0.38, reel: 12, bits
};
function reset(e, F, cooldown) {
  F.releaseToken(e);
  e.tg = null;
  e.box = null; e.harmless = false;
  e.cd = cooldown;
  e.state = 'idle';
  F.anim(e, 'idle');
}
function attack(e, F) {
  if (F.done(e)) return reset(e, F, e.state === 'spit' ? 72 : 54);
  const clip = F.an(e), i = F.frame(e);
  const [shift, h] = clip.body[i];
  const box = e.box ??= [0, 0, 2 * kind.w, 0];
  box[0] = e.x + e.face * shift - kind.w;
  box[1] = e.y - h; box[3] = h;
  if (i === clip.tell && !e.warned) {
    e.warned = true;
    F.telegraph(e, 'heavy', 16, {tip: clip.tip});
  }
  const boxes = clip.strikes[i];
  if (!boxes) return;
  if (!e.loosed) {
    e.loosed = true;
    F.sfx(e.state === 'spit' ? 'squelch' : 'swingHeavy');
    F.shake(2);
  }
  if (!e.landedBlow) {
    for (const b of boxes) {
      if (F.strike(e, b)) { e.landedBlow = true; break; }
    }
  }
}
export default {
  id: 'glutton', name: 'The Sump', kinds: { sumpglutton: kind },
  init(e) {
    e.home = e.x;
    e.noNav = true; // too large for the stair wells
    e.esc = Infinity; // never substitute the core's undrawn escape sweep
    e.cd = 32;
  },
  think(e, F) {
    if (!F.an(e)) return;
    if (e.state === 'swipe' || e.state === 'spit') return attack(e, F);
    if (e.state === 'hurt') return reset(e, F, 20);
    const d = Math.abs(F.dx(e)), level = Math.abs(F.dy(e)) <= 36;
    if (e.cd > 0) e.cd--;
    if (!level || F.p.dead || !e.ground) { e.state = 'idle'; F.anim(e,'idle'); return; }
    F.face(e);
    if (!e.cd && d <= 153 && F.seen(e)) {
      const move = d <= 87 ? 'swipe' : 'spit';
      if (F.engage(e, move)) {
        e.state = move;
        e.warned = e.loosed = e.landedBlow = false;
        F.anim(e, move, true);
        e.harmless = true; // no touch damage through the committed windup
        attack(e,F);
        F.sfx('groan');
        return;
      }
    }
    // Move only on changes of the planted drawing. Turning starts a new gait.
    if (d > 65 && d < 345 && (e.x - e.home) * e.face < 96 && !F.queued(e, kind.w + 23)) {
      if (e.anim !== 'walk' || e.heading !== e.face) {
        e.state = 'walk'; e.heading = e.face; e.stepIndex = 0;
        F.anim(e, 'walk', true); return;
      }
      const i = F.frame(e);
      if (i === e.stepIndex) return;
      const gait = F.an(e), dx = e.face * gait.adv[i];
      if (!F.wallAt(e.x + dx, e.y, kind.w, kind.h + 20) && !F.step(e, dx)) {
        e.stepIndex = i;
        if (gait.contact[i] != null) F.spawnFx('dust', e.x + e.face * gait.contact[i], e.y - 1);
        return;
      }
    }
    e.state = 'idle'; F.anim(e, 'idle');
  },
  hit(e, dmg, a, F) {
    if (dmg <= 0) return;
    F.releaseToken(e);
    e.tg = null;
    e.state = 'hurt'; e.box = null; e.harmless = false;
    F.anim(e,'hurt',true);
    F.blood(e.x + 10 * e.face, e.y - 49, a.cls === 'heavy' ? 9 : 4, e.face, 1.2);
  },
  die(e, F) {
    F.releaseToken(e);
    e.box = null; e.tg = null; e.reel = 0; e.vx = 0; e.harmless = true;
    F.anim(e,'death',true);
    return true;
  },
  dieThink(e, F) {
    const i = F.frame(e);
    if (i >= 2 && !e.ruptured) {
      e.ruptured = true;
      F.sfx('squelch');
      F.blood(e.x + e.face * 12, e.y - 46, 22, e.face, 1.5);
      F.debris(e.x, e.y - 45, 12, bits);
    }
    if (i >= 12 && !e.fallen) {
      e.fallen = true; F.sfx('thud'); F.shake(5);
      F.blood(e.x + e.face * 34, e.y - 5, 12, e.face);
    }
    if (F.done(e)) F.gone(e);
  }
};
