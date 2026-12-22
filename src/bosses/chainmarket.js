// The Chain Duke, boss of Chainmarket in the City State of Phobos (src/phobos.js). He rules the one big square from the
// foot of its gibbet tower: a gaunt giant in black iron under a blood-red ducal mantle, an iron coronet of V points,
// chains crossed over his breast, and in his fist a long chain with a barbed hook on its end. Art:
// tools/art/bosses/chainmarket.mjs (his mantle is its own layer; the chain is drawn here, link by link, from his fist).
// The arena is his strongroom: a gantry over the middle of it with the debtors' cages hung under its beam, a ledge to
// either side and a counter beyond each, so he can be climbed past and struck at the head. The room paints all of that
// (tools/art/phobos/dukeshall.mjs); the cages are drawn here, for they come down.
//   the Lash    he raises the chain arm up behind his head and holds it there (the tell), then whips the chain over
//               the top and down in front of him: its tip cracks down about twelve strides out. In close under his
//               arm the chain only passes over; beyond its end it falls short.
//   the Hook    he whirls the hook at his side, then hurls it straight at him, wherever he stands, and hauls it back.
//   the Fall    both fists go up over his head and come down on the paving: a shock runs out along the floor both
//               ways (jump it) and the gantry shakes: the cages nearest him rattle, a mark shows on the stones under
//               each, and they drop.
//   the Toll Bar  he sinks into a long lunge with the chain drawn out low behind him and one finger pointing the way (the
//               tell), then cracks it out dead level across the road at the height of a man's breast, and it stands
//               there taut a moment: DUCK it. In his rage he jerks it taut a second time, at the ankles: JUMP that one.
//   the Curtain  pressed at close quarters he puts his arm out level before him and lets the chain fall from it to the
//               stones in three folds: a light blow from beyond it rings off the links. Slip in past it (or behind him)
//               and he is bare; a heavy blow bursts it and he reels, open. It ends by its own clock.
// At half his life he roars and tears off his mantle; his eyes burn, the cages all come down at every Fall, and in
// place of the hook a gibbet cage swings on the end of his chain: heavier, and it breaks on the stones.
import { lean, own } from './openings.js';
import { zap, anchor, frameStart, makeChain, stepChain, nodeSpeed, drawChain, dirIndex, stepBits, drawBits, burst, shock, stepShock } from './_phobos.js';

const TT = 16, NL = 20, SEG = 12, WAY = ['#9fb0c8', '#5d6c88', '#3a4560'], RAISE = 12, HOLD = 76, DROP = 8, IN = 46, FOLDS = [66, 52, 38], FIRE = ['#ffc23c', '#f47a18', '#fff3a8'], STONE = ['#24223f', '#353558', '#4c4f76', '#6a7095'], IRONC = ['#141828', '#3a4560', '#5d6c88'];
const CAGE_COLS = [30, 35, 45, 50];

export default lean({
  area: 'chainmarket', id: 'chainmarket', name: 'The Chain Duke', remains: true,
  hp: 700, atk: 8, def: 1, xp: 300, gold: [120, 220], w: 30, h: 196, armour: true, touch: 0,
  weak: ['holy'], resist: ['dark'], immune: [],

  // the square: the gibbet's arm across the top (a timber ledge 12 rows up), a ledge and a stall's awning on each side
  // to climb to it, and nothing in the way on the paving between the doors
  arena(r, A) {
    const F0 = A.floor, W = A.W, m = W >> 1;
    A.plat(m - 12, m + 11, F0 - 12);                       // the gibbet's arm
    A.plat(m - 28, m - 21, F0 - 4); A.plat(m + 20, m + 27, F0 - 4);   // the stalls' awnings
    A.plat(m - 19, m - 15, F0 - 8); A.plat(m + 14, m + 18, F0 - 8);   // the gabled halls' hoist ledges
    A.ent('candle', 8, F0); A.ent('candle', W - 9, F0);
  },

  init(e, F) {
    const G = F.G, m = G.rw / 2, fl = e.y;
    e.fl = fl; e.m = m; e.st = 'wait'; e.tm = 0; e.ph = 1; e.cd = 40; e.face = -1; e.last = '';
    e.chain = makeChain(NL, SEG, e.x - 30, fl - 60); e.out = NL - 1; e.hook = null; e.endKind = 'hook';
    e.cages = CAGE_COLS.map((c) => ({ x: (m / TT - 40 + c) * TT + 8, y0: (G.rh / TT - 2 - 12) * TT + 16, st: 'hang', t: (c * 37) % 90, y: 0, vy: 0 }));
    for (const c of e.cages) c.y = c.y0 + 10;
    e.shocks = []; e.bits = []; e.sparks = []; e.mantleObj = null; e.taut = null; e.way = []; e.press = 0; e.coilCd = 0; e.jar = 0; e.rings = 0;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.endKind = 'cage'; e.mantleObj = { x: e.x - 80, y: fl, lie: true }; for (const c of e.cages) { c.st = 'down'; c.t = -1e9; c.y = fl - 62; } e.chain.n.forEach((q, i) => { q.x = q.px = e.x + e.face * (40 - i * 11.5); q.y = q.py = i === NL - 1 ? fl - 57 : fl - 3; }); }
    else F.anim(e, 'idle');
    setBox(e);
  },

  hit(e, dmg, a, F) {
    if (e.st === 'roar' || e.st === 'intro') return false;
    const ahead = (F.p.x - e.x) * e.face;
    if (e.st === 'coil' && e.tm >= RAISE && e.tm < RAISE + HOLD && !a.quiet && ahead > IN) {   // the Curtain: from beyond it, light blows ring off the links
      const x = e.x + e.face * Math.min(FOLDS[0], ahead - 12), y = F.p.y - 30;
      if (a.cls !== 'heavy' || !own(a)) { e.jar = 14; e.rings = Math.abs(x - e.x); e.flash = 0; burst(e.bits, x, y, 5, FIRE, { sx: 4, sy: 3 }); return false; }
      e.st = 'reel'; e.tm = 0; e.rings = 0; F.anim(e, 'reel', true); e.openT = 66; e.coilCd = 420; F.shake(8); F.sfx('slam'); burst(e.bits, x, y, 18, IRONC, { sx: 6, sy: 5, life: 44 }); return;
    }
    e.rings = 0;
    if (own(a) && !(e.openT > 0)) e.press += 1;   // he is being pressed while he is shut: he will not stand it long
  },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, go = (s, anim) => { e.st = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
    tickWorld(e, F);
    const dx = p.x - e.x, ad = Math.abs(dx);
    switch (e.st) {
      case 'wait': go('intro', 'wake'); e.harmless = true; F.sfx('door'); break;
      case 'intro': if (tm === 20) { F.face(e); F.sfx('groan'); F.shake(4); } if (tm > 50) { e.harmless = false; go('idle', 'idle'); e.cd = 30; } break;
      case 'idle': case 'walk': {
        if (e.ph === 1 && e.hp < e.hpMax * 0.5) { go('roar', 'roar'); e.harmless = true; break; }
        if (e.st === 'idle') F.face(e);
        if (coils(e, F, ad)) { go('coil', 'coil'); F.face(e); e.press = 0; F.sfx('creak'); break; }
        if (--e.cd > 0) { if (e.st === 'walk') walk(e, F); else F.anim(e, 'idle'); break; }
        // choose by how far he is
        let k;
        const r = Math.random();
        if (ad < 120) k = r < 0.5 ? 'slam' : r < 0.84 ? 'lash' : 'bar';
        else if (ad < 290) k = r < 0.42 ? 'lash' : r < 0.72 ? 'bar' : r < 0.87 ? 'hook' : 'slam';
        else k = r < 0.55 ? 'hook' : 'walk';
        if (k === e.last && Math.random() < 0.6) k = k === 'lash' ? 'bar' : 'lash';
        if (ad < 100 && e.last !== 'stride' && Math.random() < 0.3) k = 'stride';   // too close for his chain: he turns and strides off to give it room
        if (p.y < e.y - 120 && Math.random() < 0.6) k = 'hook';       // he is up on the gibbet: reach him there
        e.last = k; F.face(e);
        if (k === 'walk') { go('walk', 'walk'); e.cd = 40 + F.irnd(0, 30); }
        else if (k === 'stride') { go('stride', 'walk'); e.face = dx > 0 ? -1 : 1; if ((e.face < 0 && e.x < 260) || (e.face > 0 && e.x > F.G.rw - 260)) e.face = -e.face; }
        else if (k === 'lash') { go('lash', 'lash'); e.hitOnce = false; F.sfx('creak'); }
        else if (k === 'hook') { go('throw', 'spin'); e.hitOnce = false; F.sfx('swing'); }
        else if (k === 'bar') { go('bar', 'bar'); e.hitOnce = false; F.sfx('creak'); }
        else { go('slam', 'slam'); e.hitOnce = false; F.sfx('groan'); }
        break;
      }
      case 'stride':   // a few long strides away (his back to him), then round, and the chain comes over
        if (e.at % 6 === 0) { if (!F.walk(e, 5) || tm > 84) { F.face(e); go('lash', 'lash'); e.hitOnce = false; e.last = 'lash'; F.sfx('creak'); break; } if (e.at % 36 === 0) { F.sfx('thud'); F.shake(1); } }
        break;
      case 'lash': lash(e, F, tm, go, P2); break;
      case 'throw': hurl(e, F, tm, go, P2); break;
      case 'slam': slam(e, F, tm, go, P2); break;
      case 'bar': bar(e, F, tm, go, P2); break;
      case 'coil':   // up, held, and down again by its own clock, whatever has struck it
        if (tm === 12) { F.anim(e, 'guard'); F.sfx('chest'); }
        if (tm === RAISE + HOLD) F.sfx('creak');
        if (tm >= RAISE + HOLD + DROP) { e.coilCd = 300; go('idle', 'idle'); e.cd = 4; }
        break;
      case 'reel': e.x -= e.face * Math.max(0, 1.6 - tm * 0.12); if (tm > 58) { go('idle', 'idle'); e.cd = 22; } break;
      case 'roar':
        if (tm === 14) { F.shake(10); F.sfx('groan'); F.sfx('slam'); fling(e); }
        if (tm === 30) { e.endKind = 'cage'; F.sfx('chest'); }
        if (F.done(e)) { e.ph = 2; e.harmless = false; go('idle', 'idle'); e.cd = 20; }
        break;
    }
    e.x = F.clamp(e.x, 60, F.G.rw - 60);
    stepWhip(e, F);
    if (e.st === 'lash') lashContact(e, F, P2);
    if (e.st === 'bar') barContact(e, F, P2);
    setBox(e);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, at = (x, y) => [x - cx, y - cy], G = F.G, fl = e.fl;
    const armY = fl - 12 * TT;
    // the cages, their marks and their chains
    for (const c of e.cages) drawCage(ctx, e, F, c, cx, cy, armY);
    if (e.mantleObj) { const o = e.mantleObj; if (o.lie) F.drawFrame(ctx, e, 'mantle_lie', ...at(o.x, o.y), e.face > 0, null); else F.drawFrame(ctx, e, 'mantle_fly' + ((o.t >> 3) % 3), ...at(o.x, o.y), false, null); }
    const dead = e.st === 'dying' && e.tm > 60 || e.st === 'remains'; if (dead) { drawChain(ctx, F, e, chainView(e), sx, sy, 0, null); drawEnd(ctx, e, F, sx, sy); }
    // the body, the mantle and its wolf laid over it (until he tears them off), the chain from his fist, the burning eye
    F.drawAnim(ctx, e, sx, sy);
    if (e.ph === 1 && e.st !== 'dying' && !(e.st === 'roar' && e.tm >= 14)) F.drawAnim(ctx, e, sx, sy, 'mantle_' + e.anim);
    drawWay(ctx, e, cx, cy);
    if (!dead) { drawChain(ctx, F, e, chainView(e), sx, sy, 0, null); drawEnd(ctx, e, F, sx, sy); }
    if (e.ph === 2 && e.st !== 'dying' && e.st !== 'remains') { const h = anchor(e, F, 'head'); F.drawFrame(ctx, e, 'eyes' + ((G.tick >> 3) & 1), h[0] - cx, h[1] - cy, e.face < 0, null); }
    for (const s of e.shocks) F.drawFrame(ctx, e, 'dust' + ((s.t >> 2) % 4), s.x - cx, s.y - cy, s.d < 0, null);
    for (const s of e.sparks) F.drawFrame(ctx, e, 'spark' + Math.min(2, s.t >> 2), s.x - cx, s.y - cy, s.flip, null);
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) {
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.shocks.length = 0; e.hook = e.taut = e.spin = e.sweep = null; e.way.length = 0; e.out = NL - 1;
    if (e.ph === 1) { e.ph = 2; fling(e); }   // (cut down in one stride past his rage: the mantle goes with the blow)
    F.anim(e, 'death', true); F.shake(12); F.sfx('groan');
    return true;
  },
  // he is struck back, goes down on one knee, a hand on the stones, and falls on his face; the gibbet shakes and every
  // cage comes down round him, and the chain lies slack
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F); stepWhip(e, F); setBox(e);
    if (tm === 40) { F.shake(6); F.sfx('thud'); }
    if (tm === 70) { F.shake(8); F.sfx('slam'); burst(e.bits, e.x + e.face * 60, e.y - 4, 16, STONE, { sx: 5, sy: 3 }); }
    if (tm === 104) { F.shake(14); F.sfx('slam'); F.sfx('thud'); burst(e.bits, e.x + e.face * 80, e.y - 4, 24, STONE, { sx: 6, sy: 3 }); }
    if (tm > 60 && tm % 14 === 0) { const c = e.cages.find((q) => q.st === 'hang'); if (c) { c.st = 'rattle'; c.t = 0; c.quick = true; } }
    if (tm === 200) { e.st = 'remains'; e.remains = true; }
    // he lies there: nothing more to do (the room keeps him until he is left)
  },
}, { hide: 0.06, atk: (e) => e.st === "lash" || e.st === "throw" || e.st === "slam" || e.st === "bar" });

// ---------------------------------------------------------------- moves
function setBox(e) {
  if (e.st === 'dying' || e.st === 'remains') { e.box = [e.x - 60, e.y - 40, 120, 40]; return; }
  const lean = e.anim === 'slam' && e.at > 30 && e.at < 56 ? 1 : 0;
  // in his lunges the body goes forward of his feet, and what he can be struck in goes with it
  if (e.anim === 'bar' && e.at > 36 && e.at < 64 || e.anim === 'bar2') { const low = e.anim === 'bar2' && e.at >= 26 && e.at < 48, out = e.anim === 'bar' || low; e.box = [e.x - 30 + e.face * (out ? 36 : 4), e.y - (low ? 122 : 154), 60, low ? 122 : 154]; return; }
  if (e.anim === 'lash' && e.at > 38 && e.at < 60 || e.anim === 'hurl') { e.box = [e.x - 28 + e.face * 26, e.y - 176, 56, 176]; return; }
  e.box = lean ? [e.x - 30 + e.face * 20, e.y - 120, 60, 120] : [e.x - 28, e.y - 196, 56, 196];
}
// the mantle leaves him
function fling(e) { e.mantleObj = { x: e.x - e.face * 10, y: e.y - 150, vx: -e.face * 2.4, vy: -4.5, t: 0 }; burst(e.bits, e.x, e.y - 160, 14, ['#7a1124', '#a81d2b', '#d2433a']); }
// is it time to wind the chain up his arm? He is shut, the man is before him within a blade's reach (a sword's blow
// meets him from 70 px off his box), and either swings now or has cut at him twice
function coils(e, F, ad) {
  if (e.coilCd > 0) { e.coilCd--; if (e.press > 0 && e.coilCd % 60 === 0) e.press--; return false; }
  const a = F.p.atk; if (e.openT > 0 || ad > 132 || F.p.y < e.y - 90) return false;
  if (e.press >= 2) return true; if (!a || a === e.sawAtk || !own(a)) return false; e.sawAtk = a; return Math.random() < 0.4;
}
function walk(e, F) {
  F.anim(e, 'walk'); const an = F.an(e); if (!an) return;
  if (e.at % 6 === 0) { F.face(e); if (!F.walk(e, 5)) e.cd = 0; if (e.at % 36 === 0) { F.sfx('thud'); F.shake(1); } }
  if (Math.abs(F.p.x - e.x) < 170) e.cd = Math.min(e.cd, 4);
}
// the chain's end: where he holds it, and the shape it is in
function stepWhip(e, F) {
  const hand = anchor(e, F, 'hand'), c = e.chain, G = F.G; if (e.jar > 0) e.jar--;
  e.handPos = hand;
  if (e.hook) {   // flying out or hauled back: the links run straight from the fist to the hook, sagging a little
    const h = e.hook, d = Math.hypot(h.x - hand[0], h.y - hand[1]); e.out = Math.max(2, Math.min(NL - 1, Math.ceil(d / SEG)));
    for (let i = 0; i < NL; i++) { const t = Math.min(1, i / e.out), q = c.n[i]; q.px = q.x; q.py = q.y; q.x = hand[0] + (h.x - hand[0]) * t; q.y = hand[1] + (h.y - hand[1]) * t + Math.sin(t * Math.PI) * Math.min(18, d * 0.06); }
    return;
  }
  if (e.taut) {   // the Toll Bar: drawn out from the fist to its end, dead straight, ringing as it stops
    const b = e.taut, L = (NL - 1) * SEG * b.k, x1 = Math.max(24, Math.min(G.rw - 24, hand[0] + e.face * L)), y1 = hand[1] + (b.y1 - hand[1]) * b.k, ring = b.k >= 1 ? Math.max(0, 5 - b.t * 0.4) : 0; e.out = NL - 1;
    for (let i = 0; i < NL; i++) { const t = i / (NL - 1), q = c.n[i]; q.px = q.x; q.py = q.y; q.x = hand[0] + (x1 - hand[0]) * t; q.y = hand[1] + (y1 - hand[1]) * t + Math.sin(t * Math.PI * 3 + b.t * 1.9) * ring * Math.sin(t * Math.PI) * 0.6; }
    return;
  }
  if (e.st === 'coil' && e.tm >= 6) {   // let fall from the arm: down to the stones, up over the wrist, down again, and the end of it by his foot
    const k = Math.min(1, (e.tm - 5) / (RAISE - 6), (RAISE + HOLD + DROP - e.tm) / DROP), H = e.fl - 5 - hand[1], len = Math.max(12, H * k), f = e.face, x = FOLDS.map((q) => e.x + f * q), sway = e.jar * Math.sin(e.jar * 1.3) * 0.5;
    const P = [[hand[0], hand[1]], [x[0], hand[1] + len], [x[1] + f * 3, hand[1] + len], [x[1], hand[1] - 5], [x[1] - f * 3, hand[1] + len], [x[2], hand[1] + len - 3], [x[2], hand[1] - 3], [x[2] - f * 2, e.endKind === 'cage' ? Math.min(hand[1] + len, e.fl - 57) : hand[1] + len - 12]];
    e.fall = trace(P); e.fall.forEach((q) => { const d = Math.max(0, Math.min(1, (q.y - hand[1]) / H)); q.x += f * sway * Math.sin(d * Math.PI); });
    e.out = NL - 1; for (let i = 0; i < NL; i++) { const q = c.n[i], t = e.fall[i]; q.px = q.x = t.x; q.py = q.y = t.y; } return;
  }
  e.fall = null;
  if (e.spin) {   // whirled at his side on a short length: the rest is coiled in his fist
    const a = e.spin.a, r = 34, tail = [hand[0] + Math.cos(a) * r * e.face, hand[1] + Math.sin(a) * r];
    e.out = 4; for (let i = 0; i < NL; i++) { const t = Math.min(1, i / 4), q = c.n[i]; q.px = q.x; q.py = q.y; q.x = hand[0] + (tail[0] - hand[0]) * t; q.y = hand[1] + (tail[1] - hand[1]) * t; }
    return;
  }
  e.out = NL - 1;
  const tip = c.n[NL - 1], heavy = e.endKind === 'cage' && !e.sweep && tip.y >= e.fl - 60, tx = tip.x, dead = e.st === 'dying' || e.st === 'remains';
  stepChain(c, hand[0], hand[1], { floor: e.fl - 3, x0: 20, x1: G.rw - 20, g: 0.34, damp: dead ? 0.9 : 0.97, iters: e.ph === 2 ? 20 : 12 });
  // the fist has it: no link hangs back from the one before it, however fast the arm goes
  for (let i = 1; i < NL; i++) { const a = c.n[i - 1], b = c.n[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d > SEG + 0.8) { const f = (SEG + 0.8) / d; b.x = a.x + dx * f; b.y = a.y + dy * f; } }
  // (a cage that stands on the stones is dragged only when the chain comes up short; the slack of it moves nothing)
  if (heavy && Math.hypot(tx - hand[0], tip.y - hand[1]) < (NL - 1) * SEG * 0.96) { tip.x = tx + Math.max(-0.6, Math.min(0.6, tip.x - tx)); tip.px = tip.x; }
  if (e.endKind === 'cage') {   // a cage stands on its pan: its ring is never lower than that, and the last links hang from it
    const n = c.n, q = n[NL - 1]; if (q.y > e.fl - 57) { q.y = e.fl - 57; q.px += (q.x - q.px) * 0.4; } for (let i = NL - 2; i > 0; i--) { const a = n[i], b = n[i + 1], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d <= SEG + 0.5) break; const f = (d - SEG) / d; a.x += dx * f; a.y += dy * f; }
  }
  // the lash: while the arm comes over, the links are drawn out along the arc it sweeps
  if (e.sweep) {
    const s = e.sweep, th = (-118 + (26 + 118) * Math.min(1, s.k)) * Math.PI / 180, ux = Math.cos(th) * e.face, uy = Math.sin(th);
    for (let i = 1; i < NL; i++) { const q = c.n[i], bend = (i / NL) * (i / NL) * (1 - s.k) * 0.6, tx = hand[0] + (ux - uy * bend * e.face * -1) * i * SEG, ty = Math.min(e.fl - 3, hand[1] + (uy + Math.abs(ux) * bend) * i * SEG); q.x += (tx - q.x) * 0.5; q.y += (ty - q.y) * 0.5; }
  }
}
const chainView = (e) => ({ n: e.fall || e.chain.n.slice(0, e.out + 1) });
// the bent line P as a chain's points, a link's length apart
function trace(P) {
  const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = D[D.length - 1], n = Math.max(NL, Math.round(L / SEG) + 1), out = [];
  for (let j = 0, i = 1; j < n; j++) { const d = L * j / (n - 1); while (i < P.length - 1 && D[i] < d) i++; const t = (d - D[i - 1]) / ((D[i] - D[i - 1]) || 1); out.push({ x: P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, y: P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t }); }
  return out;
}
function drawEnd(ctx, e, F, sx, sy) {
  const n = e.fall || e.chain.n, a = n[e.fall ? n.length - 2 : e.out - 1], b = n[e.fall ? n.length - 1 : e.out], cx = e.x - sx, cy = e.y - sy;
  if (e.endKind === 'hook') F.drawFrame(ctx, e, 'hook' + dirIndex(b.x - a.x, b.y - a.y, 16), b.x - cx, b.y - cy, false, null);
  else { const up = b.y > e.fl - 60 && !e.hook && !e.taut, ang = up ? 0 : e.taut ? e.face * (e.taut.low ? -60 : -30) : Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI - 90, k = Math.max(0, Math.min(8, Math.round(ang / 15) + 4)); F.drawFrame(ctx, e, 'cage' + k, b.x - cx, b.y - cy, false, null); }
}
// the end of the chain, as a thing that strikes: a small box round the hook, or the cage hanging under it
// During a throw the hook moves before the links are solved. Its current
// location is the point stepWhip pins to the end of the chain this tick.
const endBox = (e) => { const b = e.hook || e.chain.n[e.out]; return e.endKind === 'hook' ? [b.x - 10, b.y - 10, 20, 20] : [b.x - 18, b.y, 36, 60]; };

// where the end of the chain has just been: a thin hard streak, five ticks long, only while it flies
function drawWay(ctx, e, cx, cy) {
  const w = e.way, fast = e.sweep || e.hook || (e.taut && e.taut.k < 1) || e.spin, b = e.hook || e.chain.n[e.out];
  if (fast && e.st !== 'dying') { if (w.at !== e.tm) { w.at = e.tm; w.push([b.x, b.y]); if (w.length > 6) w.shift(); } } else if (w.length && w.at !== e.tm) { w.at = e.tm; w.shift(); }
  for (let i = 0; i + 1 < w.length; i++) { const [x0, y0] = w[i], [x1, y1] = w[i + 1], d = Math.hypot(x1 - x0, y1 - y0), g = w.length - 2 - i, r = g < 1 ? 3 : g < 3 ? 2 : 1; if (d > 90) continue; ctx.fillStyle = WAY[Math.min(2, g >> 1)]; for (let q = 0; q <= d; q += 1.5) ctx.fillRect(Math.round(x0 + (x1 - x0) * q / d - cx), Math.round(y0 + (y1 - y0) * q / d - cy), r, r); }
}

function lash(e, F, tm, go, P2) {
  const t0 = frameStart(F, e, 4), t1 = frameStart(F, e, 6) + 6;
  if (tm === 4) F.sfx('creak');
  e.sweep = e.at >= t0 && e.at < t1 ? { k: (e.at - t0) / (t1 - t0 - 2) } : null;
  if (e.at === t0) F.sfx('swingHeavy');
  if (F.done(e)) { e.sweep = null; go('idle', 'idle'); e.cd = P2 ? 10 : 18; }
}
// Collision uses this tick's resolved chain, exactly as it will be drawn.
function lashContact(e,F,P2){
  const t0 = frameStart(F, e, 4), t1 = frameStart(F, e, 6) + 6;
  // everything moving fast along the chain strikes
  if (e.at >= t0 && e.at < t1 + 6 && !e.hitOnce) {
    const n = e.chain.n, dmg = Math.round(F.st(e).atk * (P2 ? 1.15 : 1));
    // a whip hurts with its tip: the last links and the end, which come down about twelve strides out in front. Closer
    // in, the chain only passes over; farther out, it falls short
    for (let i = NL - 5; i <= e.out; i++) { const q = n[i]; if ((q.x - e.x) * e.face > 54 && nodeSpeed(q) > 2.2 && zap(F, q.x - 10, q.y - 10, 20, 20, dmg, e.x)) { e.hitOnce = true; break; } }
    if (!e.hitOnce) { const b = endBox(e); if ((b[0] + b[2] / 2 - e.x) * e.face > 54 && zap(F, b[0], b[1], b[2], b[3], dmg, e.x)) e.hitOnce = true; }
  }
  if (e.at === t1 - 2) {   // it bites the paving
    const b = e.chain.n[e.out]; F.shake(P2 ? 7 : 4); F.sfx(P2 ? 'slam' : 'hit');
    e.sparks.push({ x: b.x, y: e.fl, t: 0, flip: e.face < 0 }); burst(e.bits, b.x, e.fl - 2, P2 ? 12 : 6, P2 ? STONE : FIRE, { sx: 3, sy: 2.5 });
    if (P2) { shock(e.shocks, b.x, e.fl, 3.5, 40, 14); }
  }
}
// the Toll Bar: frame 3 lets it go, it is out in four ticks, stands ten, and drops. `bar2` is the second, at the ankles.
const OUT = 4, STAND = 14;
function bar(e, F, tm, go, P2) {
  const low = e.anim === 'bar2', t0 = frameStart(F, e, low ? 2 : 3), t = e.at - t0;
  if (!low && e.at === 18) F.telegraph(e, 'glint', 8, { hold: false });
  if (low && e.at === 8) { F.telegraph(e, 'heavy', 14, { hold: false }); F.sfx('creak'); }
  if (t === 0) { F.sfx('swingHeavy'); e.hitOnce = false; e.taut = { k: 0, t: 0, low, y1: e.fl - (P2 ? (low ? 42 : 54) : 47) }; }
  if (e.taut) { e.taut.k = Math.min(1, (t + 1) / OUT); e.taut.t++; if (t === OUT) { F.shake(low ? 6 : 4); F.sfx('hit'); } if (t > OUT + STAND) e.taut = null; }
  if (F.done(e)) { e.taut = null; if (P2 && !low) { F.anim(e, 'bar2', true); return; } go('idle', 'idle'); e.cd = P2 ? 10 : 18; }
}
// what the drawn links cover, link by link, eight px to either side: standing he is struck, on one knee it goes over him
function barContact(e, F, P2) {
  const b = e.taut; if (!b || e.hitOnce || b.t > OUT + STAND - 3) return; const n = e.chain.n, dmg = Math.round(F.st(e).atk * (P2 ? 0.95 : 0.85));
  for (let i = 1; i < NL; i++) { const q = n[i]; if ((q.x - e.x) * e.face > 60 && zap(F, q.x - 7, Math.round(q.y) - 8, 14, 16, dmg, e.x)) { e.hitOnce = true; return; } }
  if (e.endKind === 'cage') { const q = n[NL - 1]; if (zap(F, q.x + (e.face > 0 ? 0 : -34), q.y, 34, 40, dmg, e.x)) e.hitOnce = true; }
}
function hurl(e, F, tm, go, P2) {
  const p = F.p, hand = e.handPos || [e.x, e.y - 120];
  if (e.anim === 'spin') {
    e.spin = e.spin || { a: 0 }; e.spin.a += 0.33; if (tm % 19 === 0) F.sfx('swing');
    if (tm > (P2 ? 34 : 46)) {
      e.spin = null; F.anim(e, 'hurl', true); F.sfx('swingHeavy');
    }
    return;
  }
  if (e.anim === 'hurl' && !e.hook && tm > 0 && e.at === frameStart(F, e, 1)) {   // it leaves his fist as the arm comes over, never through his own body
    const h0 = anchor(e, F, 'hand'), x = h0[0] + e.face * 14, y = h0[1], tx = p.x, ty = p.y - 30, d = Math.hypot(tx - x, ty - y) || 1, sp = P2 ? 9 : 8;
    e.hook = { x, y, vx: (tx - x) / d * sp, vy: (ty - y) / d * sp, back: false, t: 0 }; e.way.length = 0;
  }
  const h = e.hook; if (!h) { if (e.anim !== 'hurl' || e.at > 6) go('idle', 'idle'); return; }
  h.t++;
  if (!h.back) {
    h.x += h.vx; h.y += h.vy; const d = Math.hypot(h.x - hand[0], h.y - hand[1]);
    const b = endBox(e), dmg = Math.round(F.st(e).atk * (P2 ? 1.1 : 0.85));
    if (!e.hitOnce && zap(F, b[0], b[1], b[2], b[3], dmg, e.x)) { e.hitOnce = true; h.back = true; F.sfx('hit'); }
    if (F.solid(h.x, h.y) || h.y > e.fl - 4 || d > (NL - 1) * SEG) { h.back = true; F.sfx(F.solid(h.x, h.y) || h.y > e.fl - 4 ? 'hit' : 'tick'); e.sparks.push({ x: h.x, y: h.y + 8, t: 0, flip: h.vx < 0 }); if (P2) burst(e.bits, h.x, h.y, 10, STONE); }
    if (h.back) F.anim(e, 'haul', true);
  } else {
    const dx = hand[0] - h.x, dy = hand[1] - h.y, d = Math.hypot(dx, dy) || 1, sp = 9;
    if (d < sp + 2) { e.hook = null; go('idle', 'idle'); e.cd = P2 ? 8 : 16; return; }
    h.x += dx / d * sp; h.y += dy / d * sp;
    if (!e.hitOnce && P2) { const b = endBox(e); if (zap(F, b[0], b[1], b[2], b[3], Math.round(F.st(e).atk * 0.8), h.x)) e.hitOnce = true; }
  }
}
function slam(e, F, tm, go, P2) {
  const t0 = frameStart(F, e, 4);
  if (e.at === t0) {
    F.shake(P2 ? 12 : 9); F.sfx('slam'); const x = e.x + e.face * 72;
    shock(e.shocks, x, e.fl, P2 ? 4.5 : 3.8, 80, 18); burst(e.bits, x, e.fl - 2, 18, STONE, { sx: 5, sy: 3 });
    // the gibbet shakes: the cages nearest him (all of them, in his rage) rattle and drop
    const hang = e.cages.filter((c) => c.st === 'hang').sort((a, b) => Math.abs(a.x - F.p.x) - Math.abs(b.x - F.p.x));
    for (const c of hang.slice(0, P2 ? 4 : 2)) { c.st = 'rattle'; c.t = 0; }
  }
  if (e.at > t0 && e.at < t0 + 12 && !e.hitOnce && zap(F, e.x + (e.face > 0 ? 28 : -98), e.y - 44, 70, 44, Math.round(F.st(e).atk * 1.1), e.x)) e.hitOnce = true;
  if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 10 : 18; }
}

// ---------------------------------------------------------------- the square round him
function tickWorld(e, F) {
  const p = F.p, dmg = Math.round(F.st(e).atk * 0.6);
  stepShock(e.shocks, F, dmg, e.x, 24, F.G.rw - 24);
  for (const s of e.sparks) s.t++; e.sparks = e.sparks.filter((s) => s.t < 12);
  stepBits(e.bits, e.fl - 1);
  const mo = e.mantleObj; if (mo && !mo.lie) { mo.t++; mo.vy += 0.22; mo.x += mo.vx; mo.y += mo.vy; mo.vx *= 0.99; if (mo.y >= e.fl) { mo.y = e.fl; mo.lie = true; F.sfx('thud'); } }
  for (const c of e.cages) {
    c.t++;
    if (c.st === 'hang') c.y = c.y0 + 10;
    else if (c.st === 'rattle') { if (c.t % 6 === 0) { F.sfx('tick'); e.bits.push({ x: c.x + F.rnd(-12, 12), y: c.y0 + 4, vx: 0, vy: 0.5, g: 0.15, t: 0, life: 50, c: STONE[2], s: 2 }); } if (c.t > (c.quick ? 16 : 44)) { c.st = 'fall'; c.vy = 0; c.t = 0; } }
    else if (c.st === 'fall') {
      c.vy = Math.min(9, c.vy + 0.55); c.y += c.vy;
      if (!e.dying && zap(F, c.x - 17, c.y, 34, 58, Math.round(F.st(e).atk * 1.1), c.x)) {}
      if (c.y + 62 >= e.fl) { c.y = e.fl - 62; c.st = 'down'; c.t = 0; F.shake(5); F.sfx('slam'); burst(e.bits, c.x, e.fl - 3, 10, IRONC, { sx: 4, sy: 3 }); e.shocks.push({ x: c.x, y: e.fl, d: 1, sp: 0, t: 0, life: 14, h: 1 }); }
    } else if (c.st === 'down') { if (c.t > 420 && !e.dying && !e.remains) { c.st = 'rise'; c.t = 0; } }
    else if (c.st === 'rise') { c.y = c.y0 + 10 - Math.max(0, 60 - c.t) * 3; if (c.t >= 60) { c.st = 'hang'; c.t = 0; } }
  }
}
function drawCage(ctx, e, F, c, cx, cy, armY) {
  const G = F.G, top = armY + TT;
  if (c.st === 'down') { F.drawFrame(ctx, e, 'cage_broken', c.x - cx, e.fl - cy, false, null); return; }
  const sway = c.st === 'rattle' ? ((c.t >> 1) & 1 ? 1 : -1) : 0, ring = c.y, x = c.x + sway;
  // the chain from the arm down to the cage's ring (none once it has let go)
  if (c.st !== 'fall') for (let y = top; y < ring - 2; y += 6) F.drawFrame(ctx, e, `link${(y >> 2) & 1}_8`, x - cx, y + 3 - cy, false, null);
  const k = c.st === 'hang' ? 4 + Math.round(Math.sin((G.tick + c.t) * 0.03) * 0.6) : 4;
  F.drawFrame(ctx, e, 'cage' + k, x - cx, ring - cy, false, null);
  if (c.st === 'rattle' && (c.t >> 2) & 1) {   // the mark on the stones under it
    ctx.fillStyle = '#d42a2a'; for (let i = -16; i <= 16; i += 4) ctx.fillRect(Math.round(c.x + i - cx), Math.round(e.fl - 2 - cy), 2, 2);
  }
}
