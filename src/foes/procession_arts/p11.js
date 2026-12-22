// The Ink Widow (Black Procession 11): her moves at run time. The roster gives her the ink flicked off the pen
// (ink), the two forelegs stabbed down so a blot opens where he stands (blot) and the portrait held up, out of which
// its sitter steps (portrait). She adds:
//   flourish  when he closes with her a foreleg is drawn up and back till its long shaft lies level, the nib at him
//             like a foil (the held tell), and she goes through on it at the full length of the leg. A straight
//             thrust at chest height: step back out of it, jump it, or be behind her
//   cross     her ward: as he swings at her from the front the two forelegs are thrown up and crossed before her;
//             blows from the front ring off the shafts while they are up, and a blow so turned is answered at once
//             with the flourish. From behind she is open, and she cannot cross again for a while
// Pure data and behaviour (nothing here imports the engine): F is the core's helpers, X the family's.
const CRAPE = ['#1d173d', '#2d2253', '#5b457e', '#756793', '#756793'], INK = ['#291c56', '#402873', '#5d378d', '#7e4ca3', '#a170b1'];
const LEAD = 6;   // ticks in the first two keys of the flourish (3 and 3)
const free = (e) => e.action === 'idle' || e.action === 'march';
const spot = (e, F, name) => { const an = F.an(e), l = an && an.cl && an.cl[name], q = l && l[Math.min(F.frame(e), l.length - 1)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : [e.x + e.face * 16, e.y - 44]; };
export default {
  n: 11,
  drill: ['flourish'],
  range: { flourish: 78 },
  cloth: [
    // the crape itself is painted (its fall lies over the shoulder of the abdomen); from its hem hangs a weeper, the
    // mourner's long ribbon, live, between the abdomen and the skirts and never forward of her back; and the thread of
    // ink she spins, a drop on its end
    { at: 'veil', w: [3, 4, 4, 4, 3, 3], seg: 3, ramp: CRAPE, layer: 'front', g: 0.16, drag: 0.9, behind: -8, fork: true, when: (e) => !e.dying },
    { at: 'thread', w: [1, 1, 1, 1, 1, 1, 1], seg: 2, ramp: INK, bob: { r: 2, ramp: INK }, layer: 'back', g: 0.28, drag: 0.9, hold: 12, when: (e) => !e.dying },
  ],
  init(e) { e.crossCd = 40; },
  // close in, the foil; from afar she writes
  pick(e, F, k, aim, adx) {
    if (adx < 70) return aim === 'flourish' || (e.turn & 1) || aim === 'ink' ? 'flourish' : aim;
    return aim === 'flourish' ? (adx > 150 ? 'ink' : 'blot') : aim;
  },
  hit(e, dmg, a, F) {
    if (e.action !== 'cross' || (a && (a.quiet || a.pierce))) return;
    const fr = F.frame(e);
    if (fr < 1 || fr > 5 || (F.p.x - e.x) * e.face <= 0) return;
    // turned on the crossed shafts: a ring of steel, ink shaken off the nibs, and the foil is owed
    e.crossHit = 1; const [x, y] = spot(e, F, 'ward');
    F.sfx('clang'); F.shake(2); F.spawnFx('hit_stab', x, y, { flip: e.face > 0 }); F.debris(x, y, 6, ['#402873', '#7e4ca3', '#e1cfb1', '#b2cadf']);
    return false;
  },
  tick(e, F, k, X) {
    const p = F.p;
    if (e.crossCd > 0) e.crossCd--;
    if (e.action === 'flourish') { if (F.frame(e) === 5 && !e.flS) { e.flS = 1; F.sfx('swing'); } } else e.flS = 0;
    if (e.action === 'cross') {
      // the answer: the shafts come down out of the X for as long as the foil's first two keys last, and she goes on from
      // its third (the foreleg already on its way back), so it comes no sooner and no nib has to jump to the floor
      if (e.crossHit && F.frame(e) >= 6) {
        if (e.crossHit++ > LEAD) { e.crossHit = 0; F.claimToken(e, 1, 125, 'melee'); e.action = 'flourish'; e.turn++; X.play(e, F, 'flourish'); e.at = LEAD; return true; }
      }
      return false;
    }
    if (free(e) && !e.crossCd && p.atk && !p.dead && Math.abs(p.x - e.x) < 76 && Math.abs(p.y - e.y) < 44 && (p.x - e.x) * e.face > 0) {
      e.crossCd = 220; e.crossHit = 0; e.evade = Math.max(e.evade || 0, 70); X.act(e, F, 'cross'); F.sfx('clank'); return true;
    }
    return false;
  },
};
