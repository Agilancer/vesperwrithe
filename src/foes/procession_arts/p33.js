// The Backward Man (Black Procession 33): what he does at run time. The roster gives him the light out of the glass
// (reflection), the step into it (swap) and the backward fall (lunge). In every one of them the man in the glass shouts
// a warning first. He adds:
//   reflection  the glass goes up to the full stretch of his arm; then two splinters of light, one from it and, a beat
//               after, one from his image in the glass, on the far side of you. Slow: jump them, or strike them back
//   swap        he puts his heel into the glass and comes out of his image behind you, heel first. The image stands
//               where he will: walk away from it, or meet him there
//   lunge       arms out, eyes shut, and he falls at you spine first. Step back: he hangs over his stiff arm a long while
//   about       for once he turns his proper front to you, clutching his coat shut. There is nobody in it, only hands.
//               Stand off, or get behind him
//   ward        his guard: he puts the glass between him and the blow. A blow from the front rings off it, and a beat
//               after it is given back (riposte): a crescent low along the ground. Wait the glass out, go round him, or
//               jump what comes back; he is open when it has gone
// Pure data and behaviour (nothing here imports the engine): F is the core's helpers, X the family's.
const LINEN = ['#363a7a', '#676db2', '#9eaad4', '#ceddeb', '#f0ffff'], COAT = ['#1c1228', '#2a1c3a', '#3b395e', '#515071', '#6c6e86'], WINE = ['#280d28', '#4a153c', '#7a234d', '#ac3b55', '#d56c5f'];
const GLASS = ['#24408c', '#74a8e8', '#c2e2ff', '#f0ffff', '#d9a633'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const inFront = (e, p) => (p.x - e.x) * e.face > -4;
// a point the bake wrote for the key that is showing (its feet's space -> the room)
const spot = (e, F, name) => { const an = F.an(e), l = an && an.cl && an.cl[name], q = l && l[Math.min(F.frame(e), l.length - 1)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : [e.x + e.face * 26, e.y - 50]; };
const RAY = ['ray0', 'ray1', 'ray2', 'ray1'];
const ray = (e, F, X, x, y, speed) => { const [vx, vy] = F.leadAim(x, y, speed, 0.18, 28); return X.shoot(e, F, x, y, vx, vy, { frames: RAY, dur: 4, r: 5, life: 130, parry: true, onEnd(s) { F.debris(s.x, s.y, 4, GLASS); } }); };

export default {
  n: 33,
  echo: true,                                                          // (his image is drawn below, in the glass's own blues)
  drill: ['about'],
  range: { swap: 176, reflection: 222 },
  impacts: { lunge: 8 },
  stats: { bits: ['#24408c', '#74a8e8', '#c2e2ff', '#d9a633'], fluid: 'silver' },
  cloth: [
    // the cravat's two ends, tied at what is now his back and thrown over his shoulder; the long under-tails of the coat, wine at the hem
    { at: 'cravat', w: [3, 3, 4, 4, 4, 5, 5, 5, 4], seg: 3, ramp: LINEN, layer: 'back', g: 0.14, drag: 0.9, fork: true, hold: 16 },
    { at: 'cravatB', w: [3, 3, 4, 4, 4, 4, 3], seg: 3, ramp: LINEN, layer: 'back', g: 0.16, drag: 0.88, hold: 16 },
    { at: 'tailA', w: [6, 6, 6, 5, 4, 2], seg: 3, ramp: COAT, alt: WINE, hem: 3, layer: 'back', g: 0.22, drag: 0.88, hold: 30 },
    { at: 'tailB', w: [6, 6, 6, 5, 4, 2], seg: 3, ramp: COAT, alt: WINE, hem: 3, layer: 'back', g: 0.2, drag: 0.88, hold: 30 },
  ],
  init(e) { e.wardCd = 50; e.back2 = null; e.turned = 0; },
  // what suits the ground between them
  pick(e, F, k, aim, adx) {
    const t = e.turn % 4;
    if (adx > 92) return t & 1 ? 'swap' : 'reflection';
    if (adx > 56) return t === 1 ? 'swap' : t === 3 ? 'reflection' : 'lunge';
    return t === 0 || t === 3 ? 'about' : t === 1 ? 'lunge' : 'swap';
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'reflection') {
      F.sfx('glint'); F.debris(x, y, 5, GLASS); ray(e, F, X, x, y, 2.9);
      const ex = e.echoX; if (ex != null) e.back2 = { x: 2 * ex - x - (ex - e.x), y, at: e.t + 16 };   // ... and his image's, a beat after
      return true;
    }
    if (aim === 'swap') {
      const ex = e.echoX;
      if (ex != null && X.canMove(e, F, ex - e.x)) { F.afterimage(e); F.debris(e.x, e.y - 34, 10, GLASS); e.x = ex; F.face(e); F.debris(e.x, e.y - 34, 10, GLASS); F.sfx('glint'); }
      e.echoX = null;                                                      // he has arrived: there is nobody left to reflect
      return true;
    }
    return aim === 'lunge' || aim === 'about';
  },
  hit(e, dmg, a, F, X) {
    if (e.action !== 'ward' || !a || a.quiet || a.pierce) return;
    const fr = F.frame(e), p = F.p; if (fr < 1 || fr > 5 || !inFront(e, p)) return;
    // it rings off the glass, and the glass keeps it
    const [x, y] = spot(e, F, 'glass');
    F.sfx('clang'); F.shake(2); F.spawnFx('hit_stab', x, y, { flip: e.face > 0 }); F.debris(x, y, 6, GLASS); e.turned = 1;
    return false;
  },
  tick(e, F, k, X) {
    const p = F.p;
    if (e.wardCd > 0) e.wardCd--;
    // where his image stands: always on your far side, on a floor. In swap a kick's length off (he will come out of it
    // there); in reflection as far beyond you as he is before you, within reason
    const img = e.action === 'swap' || e.action === 'reflection';
    if (img && e.key >= 3 && e.echoX != null && !e.set33) {
      e.set33 = 1; const s = Math.sign(p.x - e.x) || e.face, far = F.clamp(Math.abs(p.x - e.x), 60, 104);
      for (const d of e.action === 'swap' ? [40, 32, 48] : [far, 76, 52, 36]) if (X.canMove(e, F, p.x + s * d - e.x)) { e.echoX = p.x + s * d; break; }
    } else if (!img) e.set33 = 0;
    if (e.back2) { const b = e.back2; if (e.dead || e.dying) e.back2 = null; else if (e.t >= b.at) { e.back2 = null; if (e.action === 'reflection') e.echoX = null; F.debris(b.x, b.y, 5, GLASS); F.sfx('shot'); ray(e, F, X, b.x, b.y, 2.9); } }
    if (e.action === 'lunge') { const fr = F.frame(e); if (fr >= 5 && fr <= 8 && e.t % 3 === 0) F.afterimage(e, 'ghost', 8); }
    if (e.action === 'about') { const fr = F.frame(e); if (fr === 3 && e.ab !== 1) { e.ab = 1; F.sfx('creak'); } else if (fr === 5 && e.ab === 1) { e.ab = 2; F.sfx('groan'); F.shake(2); } } else e.ab = 0;
    if (e.action === 'ward') {
      if (e.turned && F.frame(e) >= 1) { e.turned = 0; F.releaseToken(e); X.act(e, F, 'riposte'); return true; }
      return false;
    }
    if (e.action === 'riposte') {
      const fr = F.frame(e);
      if (fr === 2 && !e.rp) { e.rp = 1; const [x, y] = spot(e, F, 'glass'); F.telegraph(e, 'glint', 21, { hold: false }); F.debris(x, y, 3, GLASS); F.sfx('tell'); }
      if (fr >= 5 && e.rp === 1) {
        e.rp = 2; const [x, y] = spot(e, F, 'glass'); F.sfx('swingHeavy');
        X.shoot(e, F, x + e.face * 6, e.y - 15, e.face * 4.6, 0, { frames: ['back0', 'back1'], dur: 3, r: 9, life: 24, parry: true, pierce: true, onEnd(s) { F.debris(s.x, s.y, 6, GLASS); } });
      }
      return false;
    }
    e.rp = 0;
    // he swings at him from close: the glass comes across
    if (free(e) && !e.wardCd && p.atk && !p.dead && Math.abs(p.x - e.x) < 84 && Math.abs(p.y - e.y) < 46) {
      e.wardCd = 250; e.turned = 0; e.evade = Math.max(e.evade || 0, 70); F.face(e); X.act(e, F, 'ward'); F.sfx('glint'); return true;
    }
    return false;
  },
  // his image, on the far side of you: his own key of the moment, the other way round, and only in the two moves it is part of
  under(ctx, e, x, y, F) {
    if (e.echoX == null || (e.action !== 'swap' && e.action !== 'reflection')) return;
    const j = F.frame(e); if (j < 3 || j > (e.action === 'swap' ? 5 : 10)) return;
    F.drawFrame(ctx, e, 'image_' + e.action + '_' + j, x + e.echoX - e.x, y, e.face > 0, null);
  },
  die(e, F) { e.back2 = null; e.echoX = null; const [x, y] = spot(e, F, 'glass'); F.debris(x, y, 5, GLASS); },
};
