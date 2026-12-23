// The first of his five bodies: VELSCOUR, THE DARK LORD. He does not walk: he is gone, and he is there. Every working of his
// begins in a column of night that opens where he means to stand (a seam of light first: the tell, and his bats fly to it).
//   the Flames   he gathers, the cloak shut; it flies open, red, and three flames take light in his palm and come at you level:
//                one over your head and one at your breast together, then one at your shins. Duck, then hop; or cut them out
//                of the air. With half his life gone, twice
//   the Suns     a black sun low along the floor (jump it) and one at the height of a man's head (duck it), in either order:
//                it swells over his palm and drops to its height as it leaves him, and keeps to the floor down the steps
//   the Reap     he stands up out of the night at your back and the edge of the cloak goes round along the floor: jump
//   the Dive     he hangs over you, follows, folds, and falls claws first: be elsewhere. His claws stick in the floor, black
//                glass comes up either side of him, and while he hauls at them he is wide open
// THE CLOAK: shut, it turns the blade (a third lands, in grey). Open, he is only a man in armour.
import { go, seq, span, zap, ground, pick, low, night, NIGHT_OPEN, bats, raise, chips, dust, fx, motes, clip, share, A1 } from './kit.js';
const { sin, cos, PI, abs, sign, max, min } = Math;
const FL1 = [[0, 9], [1, 24], [2, 9], [3, 26], [4, 10]], FL2 = [[0, 5], [1, 14], [2, 9], [3, 26], [4, 10]], SUN = [[0, 10], [1, 28], [2, 8], [3, 14], [1, 14], [2, 8], [3, 24]], REAP = [[0, 12], [1, 26], [2, 6], [3, 20], [4, 12]], LAND = [[3, 8], [4, 62], [5, 14]], HAUL = [4, 6, 7, 6];
// what he throws leaves his palm and drops to its height over the floor, then goes level, and down any step it comes to. h: that
// height; the floor is the one the man stands on, if that is the higher
const palm = (e, F, c, i) => { const m = clip(e, F, c, A1), q = m && m.hF ? m.hF[i] : [70, -120]; return [e.x + e.face * q[0], e.y + (e.oy || 0) + q[1]]; };
const lane = (e, F, h, v) => { const base = F.floorAt(F.p.x, F.p.y - 6, e.fl + 6, true) ?? e.fl; return (s) => { const y = min(base, ground(e, F, s.x)) - h; s.y += F.clamp(y - s.y, -v, v); }; };
const flame = (e, F, k, h) => { const [x, y] = palm(e, F, 'flames', 2); F.shoot(e, { x, y, vx: e.face * 2.7, vy: 0, r: 7, dmg: share(e, F, 0.3), life: 220, atlas: A1, frames: [0, 1, 2, 3].map((i) => 'flame_' + k + i), dur: 4, flip: e.face < 0, parry: true, think: lane(e, F, h, 5), onEnd: (s) => fx(e, 'burst', s.x, s.y, { life: 14 }) }); };
const sun = (e, F, high) => { const [x, y] = palm(e, F, 'orbs', 2); F.shoot(e, { x, y, vx: e.face * 2.5, vy: 0, r: 14, dmg: share(e, F, 0.42), life: 260, ghost: true, atlas: A1, frames: [0, 1, 2, 3, 4, 5].map((i) => 'orb' + i), dur: 4, flip: e.face < 0, think: lane(e, F, high ? 58 : 17, 7) }); };
const wide = (e, F, x) => F.clamp(x, 84, F.G.rw - 84);

export const lord = {
  name: 'Velscour, the Dark Lord', atlas: 'boss_spire', share: 0.2, tall: 200,
  enter(e, F) { e.P = ['idle', 0]; e.hide = false; e.oy = 0; e.y = ground(e, F, e.x); e.last = ''; go(e, 'rest'); e.rest = 34; e.n1 = 0; },
  scene(e, F) { e.oy = 0; e.hide = false; F.face(e); e.P = ['idle', (e.t >> 3) & 3]; },
  swell(e, t) { e.P = ['swell', t < 26 ? 0 : 1]; },
  felled(e, t) { e.oy = 0; e.hide = false; e.P = ['reel', t < 24 ? 0 : 1]; },
  open: (e) => (e.st === 'stuck' ? [e.x, e.y - 30] : null),
  rate(e) { return e.st === 'stuck' ? 1.5 : e.P[0] === 'idle' || (e.P[0] === 'flames' && e.P[1] < 2) ? 0.35 : 1; },
  think(e, F, tm) {
    const p = F.p, P = (c, i) => { e.P = [c, i]; }, rest = (n) => { go(e, 'rest'); e.rest = low(e) ? n * 0.7 : n; };
    switch (e.st) {
      case 'rest': F.face(e); P('idle', (e.t >> 3) & 3); if (tm > e.rest) go(e, 'vanish'); break;
      case 'vanish': {
        if (tm === 1) { night(e, e.x, e.y, 4); F.sfx('cast'); }
        if (tm === NIGHT_OPEN) { e.hide = true; e.n1++; e.next = e.n1 === 1 ? 'flames' : e.n1 === 3 ? 'dive' : p.y < e.fl - 60 ? pick(e, ['dive', 'flames', 'dive']) : pick(e, ['flames', 'suns', 'reap', 'dive']);
          const s = p.x < 210 ? 1 : p.x > F.G.rw - 210 ? -1 : e.next === 'reap' ? -p.face : F.rnd(-1, 1) < 0 ? -1 : 1, d = e.next === 'reap' ? 74 : e.next === 'dive' ? 0 : F.rnd(150, 200);
          e.nx = wide(e, F, p.x + s * d); if (e.next !== 'dive' && e.next !== 'reap' && abs(e.nx - e.x) < 110) e.nx = wide(e, F, p.x - s * d); bats(e, F, e.x, e.y - 90, e.nx, (e.next === 'dive' ? e.fl - 210 : e.fl - 90)); }
        if (tm === 30) { if (e.next === 'dive') { e.nx = wide(e, F, p.x); e.ny = e.fl - 168; } else e.ny = ground(e, F, e.nx); night(e, e.nx, e.ny + (e.next === 'dive' ? 40 : 0), 5); F.sfx('glint'); }
        if (tm === 30 + NIGHT_OPEN) { e.x = e.nx; e.y = e.next === 'dive' ? ground(e, F, e.x) : e.ny; e.oy = e.next === 'dive' ? e.ny - e.y : 0; F.face(e); e.hide = false; P('idle', 0); }
        if (tm >= 30 + NIGHT_OPEN + 6) go(e, e.next); break; }
      case 'flames': case 'flames2': { const L = e.st === 'flames' ? FL1 : FL2, [f, q, end] = seq(L, tm - 1); P('flames', f); if (f === 1 && q === 0) motesIn(e, F);
        if (f === 2 && q === 0) { F.sfx('fire'); F.shake(2); } e.lit = f === 2 ? 1 + q : f === 3 && q < 14 ? 6 : 0; if (f === 3 && q === 0) { F.sfx('swing'); flame(e, F, 'u', 84); flame(e, F, 'm', 47); } if (f === 3 && q === 14) { F.sfx('swing'); flame(e, F, 'd', 15); }
        if (end) { if (low(e) && e.st === 'flames') { go(e, 'flames2'); F.face(e); } else rest(22); } break; }
      case 'suns': { if (tm === 1) e.hi = F.rnd(-1, 1) > 0; const [f, q, end] = seq(SUN, tm - 1), second = tm > 60; P('orbs', f); if (f === 2 && q === 0) { F.sfx('cast'); F.shake(2); sun(e, F, second ? !e.hi : e.hi); } e.ripe = f === 1 && q >= SUN[tm > 60 ? 4 : 1][1] - 12 ? 1 + (q >> 1) % 6 : 0; if (end) rest(26); break; }
      case 'reap': { const [f, q, end] = seq(REAP, tm - 1); P('reap', f); if (tm === 13) F.telegraph(e, 'glint', 6, { hold: false }); if (f === 2 && q === 0) { F.sfx('swingHeavy'); dust(e, e.x + e.face * 90, e.y, false); }
        if (f === 2 && q < 5) zap(e, F, [e.face > 0 ? e.x - 6 : e.x - 124, e.y - 34, 130, 32], 0.45, e.x); if (end) rest(24); break; }
      case 'dive': {   // he hangs, and follows; the mark is where his claws will come down (they are out before him)
        if (tm < 26) { F.face(e); e.x = F.clamp(e.x + F.clamp(p.x - e.face * 46 - e.x, -2.6, 2.6), 60, F.G.rw - 60); const g = ground(e, F, e.x); e.oy += e.y - g; e.y = g; P('dive', tm < 12 ? 0 : 1); } else P('dive', 1);
        if (tm === 26) { F.rune(e.x + e.face * 46, F.floorAt(e.x + e.face * 46, e.y - 6, e.fl + 4, false) ?? e.y, 16, { w: 64 }); F.telegraph(e, 'heavy', 16, { hold: false }); }
        if (tm >= 42) { P('dive', 2); e.oy = min(0, e.oy + 13); zap(e, F, [e.x + e.face * 46 - 33, e.y + e.oy - 84, 66, 86], 0.5, e.x + e.face * 40); if (e.oy >= 0) { go(e, 'stuck'); F.sfx('slam'); F.shake(9); F.freeze(3); fx(e, 'ruin', e.x + e.face * 50, e.y, { s: 1 }); dust(e, e.x, e.y); chips(e, F, e.x + e.face * 48, e.y - 4, 7, 5, 'lump'); raise(e, F, e.x - e.face * 66, 'c', { warn: 16, life: 500 }); raise(e, F, e.x + e.face * 118, 'a', { warn: 16, life: 500 }); } } break; }
      case 'stuck': { const [f, q, end] = seq(LAND, tm - 1); P('dive', f === 4 ? HAUL[(q / 5 | 0) % 4] : f); if (f === 4 && q % 20 === 9) { F.sfx('clank'); chips(e, F, e.x + e.face * 50, e.y - 4, 2, 3, 'lump'); e.sh = 4; } if (e.sh > 0) e.sh--; if (end) rest(12); break; }
    }
    const bent = e.st === 'reap' && (e.P[1] === 2 || e.P[1] === 3); if (e.st !== 'flames' && e.st !== 'flames2') e.lit = 0; if (e.st !== 'suns') e.ripe = 0;
    e.box = e.hide ? [e.x - 1, e.y - 900, 1, 1] : bent ? [e.x + e.face * 30 - 25, e.y - 124, 50, 124] : [e.x - 17 + (e.st === 'stuck' ? e.face * 16 : 0), e.y + (e.oy || 0) - (e.st === 'stuck' ? 96 : e.st === 'dive' ? 176 : 142), 34, e.st === 'stuck' ? 96 : 142];
  },
  draw(e, B, F, tint) { if (e.hide) return; B.pose(clip(e, F, e.P[0], A1), e.P[1], e.x + (e.sh > 0 && e.sh & 1 ? 2 : 0), e.y + (e.oy || 0), e.face < 0, tint, A1);
    // what is in his palm before he lets it go
    if (e.lit) { const [x, y] = palm(e, F, 'flames', e.P[1]); B.put('flame_m' + ((e.t >> 2) & 3), x + e.face * 6, y, e.face < 0); if (e.lit > 4) B.put('flame_u' + ((e.t >> 2) + 1 & 3), x, y - 9, e.face < 0); } if (e.ripe) { const [x, y] = palm(e, F, 'orbs', 1); B.put('orb' + (e.ripe - 1), x, y - 12, e.face < 0); } },
  head: (e) => [e.x + e.face * 8, e.y + (e.oy || 0) - 150],
};
// the light goes in to him while he gathers
function motesIn(e, F) { for (let i = 0; i < 12; i++) { const a = F.rnd(0, PI * 2), r = F.rnd(50, 90), x0 = e.x + cos(a) * r, y0 = e.y - 90 + sin(a) * r; fx(e, 'mote', x0, y0, { x0, y0, to: [e.x + e.face * 10, e.y - 92], arc: 0, life: 18 + i }); } }
void abs; void sign; void max; void span;
