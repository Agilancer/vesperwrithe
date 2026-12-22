// The Apothecary's Mistake (Black Procession 31): his moves at run time. The roster gives him a gob lobbed from the raised
// arm (drip), a fan from the tap (spray) and a gush out of the open hand (jet). He adds:
//   haul     the slingshot: the great arm is let out along the floor behind him and held taut (the tell), then slung past
//            him along the ground; the hand takes hold of the floor, and the old man is hauled after it through the air.
//            Jump the hand and be out of the way of the rest of him, or be more than an arm's stretch off; he staggers
//            a good while after it, straightening his spectacles
//   swallow  (his guard) as he is swung at from the front, the arm holds up its open hand: a blow from before him goes INTO
//            it. The fist closes on the blade and holds it (gulp), then gives it all back in one shove, which does no
//            harm but leaves the arm emptied and hanging: that is the opening. A blow from behind him lands; so does one
//            that pierces. If nothing comes, he takes a spoonful of his own cure behind it. Once in his life it mends
//            him: only what he has lost since the hand went up, and never more than an eighth of him. Strike him while it is
//            at his lips and it is spilt
// Pure data and behaviour (nothing here imports the engine).
const JELLY = ['#2a3a10', '#465816', '#6a7c1c', '#94a426', '#ecf27e'], HIDE = ['#241024', '#391a2e', '#532a34', '#713f39', '#af8251'];
const BITS = ['#465816', '#94a426', '#c2cc3a', '#ecf27e'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const before = (e, p) => (p.x - e.x) * e.face > 0;

// the gob he lobs: up off the fingers, over, and down on the mark as its rune runs out; what it leaves dries where it fell
const FLIGHT = 37, FALL = 0.3;
function lob(e, F, x, y, tx, X) {
  X.shoot(e, F, x, y, (tx - x) / FLIGHT, (e.y - 5 - y - 0.5 * FALL * FLIGHT * FLIGHT) / FLIGHT, { r: 6, g: FALL, life: 58, frames: ['gob0', 'gob1', 'gob2'], dur: 5,
    onEnd(s) { const fy = F.floorAt(s.x, s.y - 14, s.y + 16); F.debris(s.x, s.y, 7, BITS); F.sfx('hiss'); if (fy != null) (e.pools ||= []).push({ x: Math.round(s.x), y: fy, t: e.t }); } });
}

export default {
  n: 31,
  drill: ['haul'],
  impacts: { haul: 6 },
  stats: { bits: BITS, fluid: 'bile' },
  cloth: [
    // the ends of his apron string at his back; the loose end of the strap round the glass; and a string of himself off the
    // underside of the great arm, a bead at its foot
    { at: 'tie', w: [2, 2, 2, 2, 2], seg: 3, ramp: HIDE, layer: 'back', g: 0.2, behind: 2 },
    { at: 'strap', w: [3, 3, 2, 2], seg: 3, ramp: HIDE, layer: 'back', g: 0.24 },
    { at: 'string', w: [3, 2, 1, 1, 1], seg: 3, ramp: JELLY, layer: 'back', g: 0.3, drag: 0.84, bob: { r: 2, ramp: JELLY } },
  ],
  init(e) { e.guardAt = e.t + 50; },
  die(e, F) { F.debris(e.x, e.y - 40, 8, BITS); },
  // the hand is slung at a man an arm's stretch off; the gush is for one close by; from further he lobs and sprays
  pick(e, F, k, aim, adx) {
    if (aim === 'drip' && e.cd > 0) return 'spray';   // the lob's blow is all overhead and has no near side: while he waits he closes in as for the spray
    if (aim === 'haul' && adx < 40) return 'jet';
    if (aim === 'haul' && adx > 96) return e.turn & 1 ? 'drip' : 'spray';
    if (aim === 'jet' && adx > 104) return e.turn & 1 ? 'spray' : 'drip';
    return aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'drip') { for (const tx of e.marks) lob(e, F, x, y, tx, X); F.sfx('squeal'); return true; }
    if (aim === 'jet') F.sfx('hiss');
    if (aim !== 'spray') return false;
    // the fan off the tap: five globs, the roster's own spread and speed, each turning over in its own time
    const [vx, vy] = F.leadAim(x, y, 2.75, 0.2, 28); F.sfx('hiss');
    for (let i = 0; i < 5; i++) { const a = (i - 2) * 0.24, c = Math.cos(a), s = Math.sin(a), f = [0, 1, 2].map((n) => 'shot' + ((n + i * 2) % 3)); X.shoot(e, F, x, y, vx * c - vy * s, vx * s + vy * c, { frames: f, dur: 4 + (i & 1), onEnd(q) { F.debris(q.x, q.y, 4, BITS); } }); }
    return true;
  },
  hit(e, dmg, a, F, X) {
    if (!a || a.quiet || a.pierce) return;
    const fr = F.frame(e), p = F.p;
    if (e.action === 'gulp' && fr < 4 && before(e, p)) return false;   // the hand has the blade: nothing more goes in from the front
    if (e.action === 'swallow') {
      if (fr >= 1 && fr <= 6 && before(e, p)) { F.sfx('thud'); F.debris(e.x + e.face * 38, e.y - 52, 7, BITS); X.act(e, F, 'gulp'); e.pinned = 20; return false; }
      if (dmg && fr >= 7 && fr <= 11 && !e.supped) { e.supped = true; F.debris(e.x + e.face * 14, e.y - 56, 5, BITS); X.act(e, F, 'hurt'); }   // it is spilt
    }
  },
  landed(e, F) {
    if (e.action === 'jet') F.p.vx = e.face * 3.4;                              // the gush carries him off his feet
    if (e.action === 'haul') { if (F.frame(e) === 6) e.pinned = 9; else F.p.vx = e.face * 3; }   // the hand has his ankle; or the old man has hit him
  },
  tick(e, F, k, X) {
    const p = F.p, fr = F.frame(e);
    if (e.pools) e.pools = e.pools.filter((q) => e.t - q.t < 52);
    if (e.action === 'gulp') {
      if (fr >= 4 && !e.spat) { e.spat = true; e.pinned = 0; F.sfx('swingHeavy'); F.shake(2); if (!p.dead && before(e, p) && Math.abs(p.x - e.x) < 92 && Math.abs(p.y - e.y) < 60) p.vx = e.face * 5; }
      return false;
    }
    if (e.action === 'swallow') {
      if (fr === 11 && !e.supped) { e.supped = true; const n = e.mended ? 0 : Math.min((e.guardHp ?? e.hp) - e.hp, Math.ceil(e.hpMax * 0.12)); if (n > 0) { e.mended = true; e.hp += n; F.number(e.x, e.y - k.h - 8, '+' + n, '#c2cc3a'); F.sfx('glint'); } }
      return false;
    }
    // he is swung at from close, in front: the hand goes up
    if (free(e) && e.t >= (e.guardAt || 0) && p.atk && !p.dead && Math.abs(p.x - e.x) < 74 && Math.abs(p.y - e.y) < 46 && before(e, p)) {
      e.guardAt = e.t + 260; e.guardHp = e.hp; e.spat = e.supped = false; e.evade = Math.max(e.evade || 0, 90); X.act(e, F, 'swallow'); F.sfx('glint'); return true;
    }
    return false;
  },
  // where a gob came down: a crown, a ring, a stain that dries
  under(ctx, e, x, y, F) {
    for (const q of e.pools || []) { const t = e.t - q.t; F.drawFrame(ctx, e, 'splat' + (t < 5 ? 0 : t < 11 ? 1 : t < 36 ? 2 : 3), x + q.x - e.x, y + q.y - e.y, false, null); }
  },
};
