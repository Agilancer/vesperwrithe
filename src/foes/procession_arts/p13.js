// The Glass Mother (Black Procession 13): her moves at run time. The roster gives her the flick of acid off her lance
// (acid), what she bears under the bell (birth) and the dart of glass (lance). She adds:
//   shatter  when he stands under her she turns the lance point down, lifts it high in her fist (the held tell) and
//            drives it into the floor before her, where its glass bursts: acid and shards over the ground in front of
//            her. Step back out of it, or be behind her: she is bowed over it a long while after
//   ward     as he swings at her from close she tips the bell jar up between them on her knee and stands the lance
//            before her: blows from the front ring off the glass while she holds, and one so turned is answered at
//            once with the shatter. From behind she is open, and she cannot ward again for a while
// Pure data and behaviour (nothing here imports the engine).
const CRAPE = ['#0e1029', '#181a3a', '#23264f', '#333967', '#4b5486'], WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'];
const free = (e) => e.action === 'idle' || e.action === 'march';
export default {
  n: 13,
  drill: ['shatter'],
  impacts: { shatter: 6 },
  cloth: [
    // the mourning veil off the back of the cloche, the two tails of the sash at her back
    { at: 'veil', w: [5, 6, 6, 6, 5, 5, 4, 3], seg: 3, ramp: CRAPE, layer: 'back', g: 0.2, drag: 0.88, behind: -8, hold: 20 },
    { at: 'sash', w: [3, 3, 3, 3, 2, 2], seg: 3, ramp: WINE, fork: true, layer: 'back', g: 0.24, drag: 0.88, behind: -6, hold: 14 },
  ],
  init(e) { e.wardCd = 40; },
  // the lance's point is for a man at arm's length; from afar she throws, and breeds when she has room
  pick(e, F, k, aim, adx) {
    if (adx < 58) return aim === 'birth' && (e.turn & 1) ? aim : 'shatter';
    if (aim === 'shatter') return e.turn & 1 ? 'acid' : 'lance';
    return aim;
  },
  hit(e, dmg, a, F) {
    if (e.action !== 'ward' || (a && (a.quiet || a.pierce))) return;
    const fr = F.frame(e);
    if (fr < 1 || fr > 5 || (F.p.x - e.x) * e.face <= 0) return;
    // rung off the bell: a chime, chips of glass, and the shatter is owed
    e.wardHit = 1; const x = e.x + e.face * 22, y = e.y - 26;
    F.sfx('clang'); F.shake(2); F.debris(x, y, 6, ['#3474a0', '#6cb0d0', '#b4e4ee', '#f4ffff']);
    return false;
  },
  tick(e, F, k, X) {
    const p = F.p;
    if (e.wardCd > 0) e.wardCd--;
    if (e.action === 'ward') {
      // a blow was turned: the bell is let down first (its seventh key played out), then the shatter
      if (e.wardHit && F.frame(e) >= 7) { e.wardHit = 0; F.claimToken(e, 1, 125, 'melee'); e.action = 'shatter'; e.turn++; X.play(e, F, 'shatter'); e.at = 8; return true; }   // (in at its third key: the lance turned over in front of her, then the held tell)
      return false;
    }
    // he swings at her from close: the bell comes up
    if (free(e) && !e.wardCd && p.atk && !p.dead && Math.abs(p.x - e.x) < 66 && Math.abs(p.y - e.y) < 44 && (p.x - e.x) * e.face > 0) {
      e.wardCd = 220; e.wardHit = 0; e.evade = Math.max(e.evade || 0, 70); X.act(e, F, 'ward'); F.sfx('glint'); return true;
    }
    return false;
  },
  landed(e, F) { if (e.action === 'shatter') { F.sfx('clang'); F.shake(3); } },
};
