// The Thirteenth Hour (Black Procession 15, under the Clock Tower): time is his body. The pendulum among his ribs swings
// through everything he does on one beat of its own (24 ticks a swing), and he moves only on it: a step to the tick, then
// stillness. When he is about to strike it stops at the top of its swing: silence is his tell. What he does:
//   minute    the long hand swept up to twelve, all of him drawn up after it, and the hour brought down (step back, or
//             get behind it: it is long and slow)
//   chime     both arms put out, the hands hung from them like weights, his coat thrown open on his ribs: a bell; it comes
//             down, and thirteen strokes burst along the floor before him (jump it, or stand off)
//   rewind    bent over backward, his own finger on the dial: the thirteen strokes run round him the wrong way (they cut
//             whoever stands against him), and then he goes back: his own last four seconds, backward and far faster, along
//             the way he came, the ghosts running ahead of him (wait for him where he was, not where he is). He does it as
//             soon as he has come far enough to have somewhere to go back to, never twice within two other blows
//   shears    (new) the long hand high and the short hand low, open on him; held; and shut, a step in (be out of the
//             blades, or strike the open ribs while he holds them): they go past each other, ring, and spring apart
//   unstruck  (his guard) a blow that struck him a moment ago has not: he reels, the strokes close on the dial, and the
//             wound is gone. Strike him again before they have closed and his hour jams: both blows stand, he folds on
//             himself with his blades on the floor and the dial out on its spring, and hangs so, open, two thirds of a second. He cannot do it again for ten seconds
// He starts a blow only on a tick. Dying he runs down: the swings come slower, the pendulum stops at the bottom, he folds,
// the dial rolls out of the cowl and falls flat, and the red stroke goes out last.
// Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const BEAT = 24, KEPT = 240;
const SIL = ['#0e1029', '#262c44', '#4a587a', '#8394b4', '#f4fbff'], STEEL = ['#8394b4', '#f4fbff', '#d0a038'], COAT = ['#0e1029', '#181a3a', '#23264f', '#333967', '#7282a8'];
const free = (e) => e.action === 'idle' || e.action === 'march';
const drills = new Set(['minute', 'chime', 'rewind', 'shears']);
const back = (e, F) => e.action === 'rewound' || (e.action === 'rewind' && F.frame(e) > 0 && F.frame(e) < 9) || (e.action === 'unstruck' && F.frame(e) < 6);
const startOf = (an, j) => { let t = 0; for (let i = 0; i < j; i++) t += an.dur[i]; return t; };
const phase = (e) => (((e.beat | 0) % (2 * BEAT)) + 2 * BEAT) % (2 * BEAT);
// a point the bake wrote for the key that is showing, from his feet
const spot = (e, F, name) => { const an = F.an(e), l = an && an.cl && an.cl[name]; return (l && l[F.frame(e)]) || null; };
const SWING = [3, -3, 3, -2, 1, 0], RUNS = [4, 6, 7, 8, 6, 5];   // the last swings: how far each goes, how long it takes

// what hangs from him: the winding key at the cuff of his sword arm (drawn at the end of its chain, below); rags of the coat
const CLOTH = [
  { at: 'c0', w: [1, 1, 1, 1], seg: 3, ramp: SIL, layer: 'back', g: 0.32, drag: 0.89, hold: 44 },
  { at: 'r0', w: [5, 4, 4, 3, 2, 1], seg: 3, ramp: COAT, layer: 'back', g: 0.24, drag: 0.82, windK: 0.7, behind: -9, hold: 44 },
  { at: 'r1', w: [4, 3, 3, 2, 1], seg: 3, ramp: COAT, layer: 'back', g: 0.24, drag: 0.82, windK: 0.7, hold: 44 },
];

// the box he can be struck in, for the ticks the controller does not see him through
function bodyBox(e, F) { const a = F.an(e); if (!a) return; const [x, y, w, h] = a.body[Math.min(F.frame(e), a.body.length - 1)]; e.box = [e.x + (e.face === 1 ? x : -x - w), e.y + y, w, h]; }
// his last four seconds, a tick at a time; and the place in them farthest from where he stands (the last time he was
// there), if it is far enough to be worth going back to
function remember(e) { const H = e.kept || (e.kept = []); H.push([e.x, e.face, e.anim, e.at]); if (H.length > KEPT) H.shift(); }
function whence(e) { const H = e.kept || []; let n = -1, d = 26; for (let i = H.length - 1; i >= 0; i--) { const q = Math.abs(H[i][0] - e.x); if (q > 160) break; if (q > d + 2) { d = q; n = i; } } return n; }
function windBack(e, F, X) {
  const H = e.kept || [], n = whence(e); if (n < 0 || !X.canMove(e, F, H[n][0] - e.x)) return false;
  F.releaseToken(e); e.action = 'rewound'; e.idx = H.length - 1; e.to = n; e.run = Math.max(4, Math.ceil((e.idx - n) / 32)); F.sfx('grind'); return true;
}

export default {
  n: 15,
  drill: ['shears'],
  impacts: { chime: 6 },
  stats: { bits: ['#23264f', '#333967', '#8394b4', '#d0a038'], fluid: 'oil' },   // bone, cloth and clock oil: nothing red is left in him
  cloth: CLOTH,
  init(e) { e.beat = 0; e.undoAt = e.t + 45; e.kept = []; e.undo = null; e.since = 0; },
  // the hour is turned back as soon as he has come from somewhere, two other blows after the last time; far off he comes on
  pick(e, F, k, aim, adx) {
    if (e.since >= 2 && adx <= 96 && whence(e) >= 0) return 'rewind';
    if (aim === 'rewind') return 'minute';
    if (aim === 'chime' && adx > 118) return 'shears';
    return aim;
  },
  cast(e, F, k, key, aim) {
    if (aim === 'chime') F.sfx('toll');
    return true;
  },
  hit(e, dmg, a, F, X) {
    if (!(dmg > 0) || !a || a.quiet || a.echo) return;
    if (e.action === 'unstruck' && F.frame(e) < 6) {                      // struck while it is running back: it sticks
      e.undo = null; e.hs = 0; e.esc = F.G.tick + 60; X.act(e, F, 'jam'); F.sfx('clank'); F.shake(3); F.debris(e.x, e.y - 60, 7, STEEL); return;
    }
    if (!free(e) || e.t < e.undoAt || dmg >= e.hp || a.pierce) return;
    e.undo = { hp: e.hp }; e.undoAt = e.t + 600;                          // the blow lands: for now
  },
  tick(e, F, k, X) {
    // the spent pendulum comes down on the floor a key after the last of the blow, and is felt and heard as it lands
    if (e.action !== 'minute' || F.frame(e) < 9) e.rang = 0; else if (!e.rang) { e.rang = 1; F.shake(4); F.sfx('thud'); F.spawnFx('dust', e.x + e.face * 86, e.y - 1); }
    const j = F.frame(e), tell = drills.has(e.action) && j > 2 && j < 6, was = Math.floor(e.beat / BEAT);
    // the pendulum: on, always; backward while he is; run up to the top of its swing and held there before a blow
    if (e.action === 'rewound') e.beat -= 5; else if (back(e, F)) e.beat -= 3;
    else if (!tell) e.beat += 1; else if (e.beat % BEAT) e.beat = Math.min(Math.ceil(e.beat / BEAT) * BEAT, e.beat + 3);
    if (Math.floor(e.beat / BEAT) !== was && !tell && Math.abs(F.dx(e)) < 190) F.sfx('tick');
    const wrong = back(e, F); for (const s of CLOTH) s.lift = wrong ? s.g * 2.1 : 0;     // everything about him lifts
    // his own light: the dial like a moon in fog, brighter when the red stroke is alight; the brass a spark
    const T = tell || wrong ? 54 : 34; e.gleam = (e.gleam ?? T) + (T - (e.gleam ?? T)) * 0.16;
    const eye = spot(e, F, 'eye') || [10, -70], pv = spot(e, F, 'pv'); e.glows = [[e.x + e.face * eye[0], e.y + eye[1], e.gleam]]; if (pv) e.glows.push([e.x + e.face * pv[0], e.y + pv[1] + 14, 20]);
    if (tell && e.action !== 'rewind') { const u = F.an(e).cues[j]; if (u) e.glows.push([e.x + e.face * u[0], e.y + u[1], 20]); }
    if (drills.has(e.action) && e.told !== e.turn) { e.told = e.turn; e.since = e.action === 'rewind' ? 0 : e.since + 1; }
    // going back: his own keys, last first, along the way he came
    if (e.action === 'rewound') {
      e.idx = Math.max(e.to, e.idx - e.run); const h = e.kept[e.idx], f = F.floorAt(h[0], e.y - 2, e.y + 3);
      if (f == null || F.wallAt(h[0], e.y, k.w, k.h)) e.to = e.idx; else { e.x = h[0]; e.face = h[1]; e.anim = h[2]; e.at = h[3]; }
      bodyBox(e, F);
      if (e.idx <= e.to) { e.kept.length = 0; e.action = 'rewind'; e.anim = 'rewind'; e.at = startOf(F.an(e), 9); e.key = 9; F.face(e); F.sfx('knock'); F.spawnFx('dust', e.x, e.y - 1); }
      return true;
    }
    if (e.action === 'rewind') { if (j === 0) e.wound = false; if (j === 9 && !e.wound) { e.wound = true; if (windBack(e, F, X)) return true; } } else if (e.action !== 'unstruck') remember(e);
    // the blow that struck him has not
    if (e.undo && ((e.action === 'hurt' && j >= 3) || free(e))) { X.act(e, F, 'unstruck'); F.sfx('grind'); return true; }
    if (e.action === 'unstruck' && j >= 6 && e.undo) { const n = Math.min(e.hpMax, e.undo.hp) - e.hp; if (n > 0) { e.hp += n; F.number(e.x, e.y - 106, '+' + n, '#c0c1d3'); } e.undo = null; F.sfx('knock'); }
    // he stands and walks to the beat, and strikes only on it (the wait after a blow is cut or stretched to the nearest one)
    if (free(e)) {
      if (e.busy) { const r = BEAT - (((e.beat % BEAT) + BEAT) % BEAT); if (e.cd > 14) e.cd = r + (r < 20 ? BEAT : 0); e.busy = false; }
      e.at = phase(e); if (e.cd <= 1 && e.beat % BEAT && (e.did || !e.answered)) e.cd = 2;   // (struck before he has struck, he does not wait for the tick)
    } else e.busy = true;
    const at = e.action + j; if (at !== e.heard) { e.heard = at; if (at === 'minute2' || at === 'chime2' || at === 'shears2') F.sfx('creak'); else if (at === 'jam1' || at === 'jam3' || at === 'jam5') F.sfx('clank');
      else if (at === 'shears7') { F.sfx('clang'); F.shake(3); F.debris(e.x + e.face * 50, e.y - 48, 5, STEEL); } else if (at === 'minute8') F.debris(e.x + e.face * 78, e.y - 3, 6, STEEL); }
  },
  // his key hangs behind him, never lower than his soles; and when he goes back the ghosts run ahead of him: where he is
  // about to have been
  under(ctx, e, x, y, F) {
    if (free(e) && !e.dying) e.at = phase(e);
    if (e.cloth) CLOTH.forEach((s, i) => { const N = e.cloth[i] && e.cloth[i].n; if (N) N.forEach((q, j) => { q.y = Math.min(q.y, e.y - 2 - (s.w[j] >> 1)); }); });   // cloth lies ON the floor, its whole width
    const c = e.cloth && e.cloth[0], q = c && c.n && c.n[c.n.length - 1]; if (q) { const low = e.dying && q.y > e.y - 5; F.drawFrame(ctx, e, low ? 'wkeyl' : 'wkey', x + q.x - e.x, low ? y : Math.min(y - 8, y + q.y - e.y)); }
    if (e.action !== 'rewound' || e.dying || !e.kept) return;
    for (const n of [9, 6, 3].map((q) => q * e.run)) { const A = e.kept[e.idx - n]; if (!A || e.idx - n < e.to || Math.abs(A[0] - e.x) < 7) continue; const an = e.anim, t = e.at; e.anim = A[2]; e.at = A[3]; const fr = F.an(e), nm = fr && fr.frames[F.frame(e)]; e.anim = an; e.at = t; if (nm) F.drawFrame(ctx, e, nm, x + A[0] - e.x, y, A[1] < 0, 'ghost'); }
  },
  // what the bake leaves to the game: the pendulum, and the stump on the dial (shorter where the dial is seen aslant)
  over(ctx, e, x, y, F) {
    const j = F.frame(e), d = e.face, pv = spot(e, F, 'pv'), st = spot(e, F, 'st'), su = spot(e, F, 'su'); let dx = 3 * Math.cos((Math.PI * (e.beat || 0)) / BEAT), hr = Math.floor((e.beat || 0) / BEAT);
    if (e.dying) {
      let n = 0, r = e.at; while (n < 5 && r >= RUNS[n]) r -= RUNS[n++]; const t = r / RUNS[n], a = n ? SWING[n - 1] : 0, b = SWING[n]; dx = a + (b - a) * (0.5 - Math.cos(Math.PI * Math.min(1, t)) / 2); hr += Math.min(3, j >> 1);
      const eye = spot(e, F, 'eye'), lit = [30, 28, 26, 24, 22, 20, 20, 20, 20, 20, 20, 22, 26, 26, 16, 0][j] ?? 0; e.glows = eye ? [[e.x + d * eye[0], e.y + eye[1], lit]] : null;
      if (e.fell !== j) { e.fell = j; if (j < 5) F.sfx('tick'); else if (j === 7) F.sfx('knock'); else if (j === 12) F.sfx('clank'); else if (j === 14) F.sfx('toll'); }
    }
    if (pv) F.drawFrame(ctx, e, 'pn' + (Math.round(dx) + 3), x + d * pv[0], y + pv[1]);
    if (st || su) { const c = st || su; F.drawFrame(ctx, e, (st ? 'hr' : 'hs') + (((hr % 13) + 13) % 13), x + d * c[0], y + c[1]); }
  },
  die(e) { e.undo = null; for (const s of CLOTH) s.lift = 0; if (e.action === 'rewound') e.action = 'idle'; },
};
