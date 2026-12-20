// The Chain Duke, boss of Chainmarket in the City State of Phobos (src/phobos.js). He rules the one big square from the
// foot of its gibbet tower: a gaunt giant in black iron under a blood-red ducal mantle, an iron coronet of V points,
// chains crossed over his breast, and in his fist a long chain with a barbed hook on its end. Art:
// tools/art/bosses/chainmarket.mjs (his mantle is its own layer; the chain is drawn here, link by link, from his fist).
// The arena is the square: a gallows frame over the middle, two posts and a long beam with iron cages hung under it,
// a stall at either end and a ledge between each stall and the arm, so he can be climbed past and struck at the head.
//   the Lash    he raises the chain arm up behind his head and holds it there (the tell), then whips the chain over
//               the top and down in front of him: its tip cracks down about twelve strides out. In close under his
//               arm the chain only passes over; beyond its end it falls short.
//   the Hook    he whirls the hook at his side, then hurls it straight at him, wherever he stands, and hauls it back.
//   the Fall    both fists go up over his head and come down on the paving: a shock runs out along the floor both
//               ways (jump it) and the gibbet shakes: the cages nearest him rattle, a mark shows on the stones under
//               each, and they drop.
// At half his life he roars and tears off his mantle; his eyes burn, the cages all come down at every Fall, and in
// place of the hook a gibbet cage swings on the end of his chain: heavier, and it breaks on the stones.
import { lean } from './openings.js';
import { zap, anchor, frameStart, makeChain, stepChain, nodeSpeed, drawChain, dirIndex, stepBits, drawBits, burst, shock, stepShock } from './_phobos.js';

const TT = 16, NL = 20, SEG = 12, ARM_Y = 11, FIRE = ['#ffc23c', '#f47a18', '#fff3a8'], STONE = ['#24223f', '#353558', '#4c4f76', '#6a7095'], IRONC = ['#141828', '#3a4560', '#5d6c88'];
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
    e.shocks = []; e.bits = []; e.sparks = []; e.mantleObj = null;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.mantleObj = { x: e.x - 80, y: fl, lie: true }; for (const c of e.cages) { c.st = 'down'; c.t = -1e9; c.y = fl - 62; } }
    else F.anim(e, 'idle');
    setBox(e);
  },

  hit(e, dmg, a, F) { if (e.st === 'roar' || e.st === 'intro') return false; },

  think(e, F) {
    if (!F.an(e)) return;
    const p = F.p, tm = ++e.tm, P2 = e.ph === 2, go = (s, anim) => { e.st = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
    tickWorld(e, F);
    const dx = p.x - e.x, ad = Math.abs(dx);
    switch (e.st) {
      case 'wait': go('intro', 'idle'); e.harmless = true; F.sfx('door'); break;
      case 'intro': if (tm === 20) { F.face(e); F.sfx('groan'); F.shake(4); } if (tm > 50) { e.harmless = false; go('idle', 'idle'); e.cd = 30; } break;
      case 'idle': case 'walk': {
        if (e.ph === 1 && e.hp < e.hpMax * 0.5) { go('roar', 'roar'); e.harmless = true; break; }
        if (e.st === 'idle') F.face(e);
        if (--e.cd > 0) { if (e.st === 'walk') walk(e, F); else F.anim(e, 'idle'); break; }
        // choose by how far he is
        let k;
        if (ad < 120) k = Math.random() < 0.6 ? 'slam' : 'lash';
        else if (ad < 270) k = Math.random() < 0.7 ? 'lash' : (Math.random() < 0.5 ? 'hook' : 'slam');
        else k = Math.random() < 0.55 ? 'hook' : 'walk';
        if (k === e.last && Math.random() < 0.6) k = k === 'lash' ? 'hook' : 'lash';
        if (ad < 100 && e.last !== 'stride' && Math.random() < 0.3) k = 'stride';   // too close for his chain: he turns and strides off to give it room
        if (p.y < e.y - 120 && Math.random() < 0.6) k = 'hook';       // he is up on the gibbet: reach him there
        e.last = k; F.face(e);
        if (k === 'walk') { go('walk', 'walk'); e.cd = 40 + F.irnd(0, 30); }
        else if (k === 'stride') { go('stride', 'walk'); e.face = dx > 0 ? -1 : 1; if ((e.face < 0 && e.x < 260) || (e.face > 0 && e.x > F.G.rw - 260)) e.face = -e.face; }
        else if (k === 'lash') { go('lash', 'lash'); e.hitOnce = false; F.sfx('creak'); }
        else if (k === 'hook') { go('throw', 'spin'); e.hitOnce = false; F.sfx('swing'); }
        else { go('slam', 'slam'); e.hitOnce = false; F.sfx('groan'); }
        break;
      }
      case 'stride':   // a few long strides away (his back to him), then round, and the chain comes over
        if (e.at % 6 === 0) { if (!F.walk(e, 5) || tm > 84) { F.face(e); go('lash', 'lash'); e.hitOnce = false; e.last = 'lash'; F.sfx('creak'); break; } if (e.at % 30 === 0) { F.sfx('thud'); F.shake(1); } }
        break;
      case 'lash': lash(e, F, tm, go, P2); break;
      case 'throw': hurl(e, F, tm, go, P2); break;
      case 'slam': slam(e, F, tm, go, P2); break;
      case 'roar':
        if (tm === 14) { F.shake(10); F.sfx('groan'); F.sfx('slam'); e.mantleObj = { x: e.x - e.face * 10, y: e.y - 150, vx: -e.face * 2.4, vy: -4.5, t: 0 }; burst(e.bits, e.x, e.y - 160, 14, ['#7a1124', '#a81d2b', '#d2433a']); }
        if (tm === 30) { e.endKind = 'cage'; F.sfx('chest'); }
        if (F.done(e)) { e.ph = 2; e.harmless = false; go('idle', 'idle'); e.cd = 20; }
        break;
    }
    e.x = F.clamp(e.x, 60, F.G.rw - 60);
    stepWhip(e, F);
    if(e.st==='lash')lashContact(e,F,P2);
    setBox(e);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, at = (x, y) => [x - cx, y - cy], G = F.G, rh = G.rh, fl = e.fl, m = e.m;
    // the gallows frame: two posts, the beam, braces; the stalls
    const armY = fl - 12 * TT;
    F.drawFrame(ctx, e, 'post', ...at(m - 180, fl), false, null); F.drawFrame(ctx, e, 'post', ...at(m + 180, fl), false, null);
    F.drawFrame(ctx, e, 'braceR', ...at(m - 172, armY + 64), false, null); F.drawFrame(ctx, e, 'braceL', ...at(m + 172, armY + 64), false, null);
    F.drawFrame(ctx, e, 'arm192', ...at(m - 12 * TT, armY), false, null); F.drawFrame(ctx, e, 'arm192', ...at(m, armY), false, null);
    F.drawFrame(ctx, e, 'stall', ...at(m - 24 * TT, fl), false, null); F.drawFrame(ctx, e, 'stall', ...at(m + 24 * TT, fl), true, null);
    // the cages, their marks and their chains
    for (const c of e.cages) drawCage(ctx, e, F, c, cx, cy, armY);
    if (e.mantleObj) { const o = e.mantleObj; if (o.lie) F.drawFrame(ctx, e, 'mantle_lie', ...at(o.x, o.y), e.face > 0, null); else F.drawFrame(ctx, e, 'mantle_fly' + ((o.t >> 3) % 3), ...at(o.x, o.y), false, null); }
    // the mantle behind him (until he tears it off), the body, the chain from his fist, the burning eyes
    if (e.ph === 1 && !(e.st === 'roar' && e.tm >= 14)) F.drawAnim(ctx, e, sx, sy, 'mantle_' + e.anim);
    F.drawAnim(ctx, e, sx, sy);
    if (!e.remains) {
      drawChain(ctx, F, e, chainView(e), sx, sy, 0, e.flash ? null : null);
      drawEnd(ctx, e, F, sx, sy);
      if (e.ph === 2 && e.st !== 'dying') { const h = anchor(e, F, 'head'); F.drawFrame(ctx, e, 'eyes' + ((G.tick >> 3) & 1), h[0] - cx, h[1] - cy, false, null); }
    }
    for (const s of e.shocks) F.drawFrame(ctx, e, 'dust' + ((s.t >> 2) % 4), s.x - cx, s.y - cy, s.d < 0, null);
    for (const s of e.sparks) F.drawFrame(ctx, e, 'spark' + Math.min(2, s.t >> 2), s.x - cx, s.y - cy, s.flip, null);
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) {
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.shocks.length = 0; e.hook = null; e.out = NL - 1;
    F.anim(e, 'death', true); F.shake(12); F.sfx('groan');
    return true;
  },
  // he is struck back, goes down on one knee, a hand on the stones, and falls on his face; the gibbet shakes and every
  // cage comes down round him, and the chain lies slack
  dieThink(e, F) {
    const tm = ++e.tm; tickWorld(e, F); stepWhip(e, F); setBox(e);
    if (tm === 40) { F.shake(6); F.sfx('thud'); }
    if (tm === 70) { F.shake(8); F.sfx('slam'); burst(e.bits, e.x + e.face * 60, e.y - 4, 16, STONE, { sx: 5, sy: 3 }); }
    if (tm === 104) { F.shake(14); F.sfx('slam'); F.sfx('gore'); burst(e.bits, e.x + e.face * 90, e.y - 4, 24, STONE, { sx: 6, sy: 3 }); }
    if (tm > 60 && tm % 14 === 0) { const c = e.cages.find((q) => q.st === 'hang'); if (c) { c.st = 'rattle'; c.t = 0; c.quick = true; } }
    if (tm === 200) { e.st = 'remains'; e.remains = true; }
    // he lies there: nothing more to do (the room keeps him until he is left)
  },
}, { hide: 0.06, atk: (e) => e.st === "lash" || e.st === "throw" || e.st === "slam" });

// ---------------------------------------------------------------- moves
function setBox(e) {
  if (e.st === 'dying' || e.st === 'remains') { e.box = [e.x - 60, e.y - 40, 120, 40]; return; }
  const lean = e.anim === 'slam' && e.at > 30 && e.at < 56 ? 1 : 0;
  e.box = lean ? [e.x - 30 + e.face * 20, e.y - 120, 60, 120] : [e.x - 28, e.y - 196, 56, 196];
}
function walk(e, F) {
  F.anim(e, 'walk'); const an = F.an(e); if (!an) return;
  if (e.at % 6 === 0) { F.face(e); if (!F.walk(e, 5)) e.cd = 0; if (e.at % 30 === 0) { F.sfx('thud'); F.shake(1); } }
  if (Math.abs(F.p.x - e.x) < 170) e.cd = Math.min(e.cd, 4);
}
// the chain's end: where he holds it, and the shape it is in
function stepWhip(e, F) {
  const hand = e.remains ? [e.x + e.face * 96, e.y - 6] : anchor(e, F, 'hand'), c = e.chain, G = F.G;
  e.handPos = hand;
  if (e.hook) {   // flying out or hauled back: the links run straight from the fist to the hook, sagging a little
    const h = e.hook, d = Math.hypot(h.x - hand[0], h.y - hand[1]); e.out = Math.max(2, Math.min(NL - 1, Math.ceil(d / SEG)));
    for (let i = 0; i < NL; i++) { const t = Math.min(1, i / e.out), q = c.n[i]; q.px = q.x; q.py = q.y; q.x = hand[0] + (h.x - hand[0]) * t; q.y = hand[1] + (h.y - hand[1]) * t + Math.sin(t * Math.PI) * Math.min(18, d * 0.06); }
    return;
  }
  if (e.spin) {   // whirled at his side on a short length: the rest is coiled in his fist
    const a = e.spin.a, r = 34, tail = [hand[0] + Math.cos(a) * r * e.face, hand[1] + Math.sin(a) * r];
    e.out = 4; for (let i = 0; i < NL; i++) { const t = Math.min(1, i / 4), q = c.n[i]; q.px = q.x; q.py = q.y; q.x = hand[0] + (tail[0] - hand[0]) * t; q.y = hand[1] + (tail[1] - hand[1]) * t; }
    return;
  }
  e.out = NL - 1;
  stepChain(c, hand[0], hand[1], { floor: e.fl - 3, x0: 20, x1: G.rw - 20, g: 0.34, damp: 0.97 });
  // the lash: while the arm comes over, the links are drawn out along the arc it sweeps
  if (e.sweep) {
    const s = e.sweep, th = (-118 + (26 + 118) * Math.min(1, s.k)) * Math.PI / 180, ux = Math.cos(th) * e.face, uy = Math.sin(th);
    for (let i = 1; i < NL; i++) { const q = c.n[i], bend = (i / NL) * (i / NL) * (1 - s.k) * 0.6, tx = hand[0] + (ux - uy * bend * e.face * -1) * i * SEG, ty = Math.min(e.fl - 3, hand[1] + (uy + Math.abs(ux) * bend) * i * SEG); q.x += (tx - q.x) * 0.5; q.y += (ty - q.y) * 0.5; }
  }
}
const chainView = (e) => ({ n: e.chain.n.slice(0, e.out + 1) });
function drawEnd(ctx, e, F, sx, sy) {
  const n = e.chain.n, a = n[e.out - 1], b = n[e.out], cx = e.x - sx, cy = e.y - sy;
  if (e.endKind === 'hook') F.drawFrame(ctx, e, 'hook' + dirIndex(b.x - a.x, b.y - a.y, 16), b.x - cx, b.y - cy, false, null);
  else { const ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI - 90, k = Math.max(0, Math.min(8, Math.round(ang / 15) + 4)); F.drawFrame(ctx, e, 'cage' + k, b.x - cx, b.y - cy, false, null); }
}
// the end of the chain, as a thing that strikes: a small box round the hook, or the cage hanging under it
// During a throw the hook moves before the links are solved. Its current
// location is the point stepWhip pins to the end of the chain this tick.
const endBox = (e) => { const b = e.hook || e.chain.n[e.out]; return e.endKind === 'hook' ? [b.x - 10, b.y - 10, 20, 20] : [b.x - 18, b.y, 36, 60]; };

function lash(e, F, tm, go, P2) {
  const t0 = frameStart(F, e, 3), t1 = frameStart(F, e, 5) + 6;
  if (tm === 4) F.sfx('creak');
  e.sweep = e.at >= t0 && e.at < t1 ? { k: (e.at - t0) / (t1 - t0 - 2) } : null;
  if (e.at === t0) F.sfx('swingHeavy');
  if (F.done(e)) { e.sweep = null; go('idle', 'idle'); e.cd = P2 ? 10 : 18; }
}
// Collision uses this tick's resolved chain, exactly as it will be drawn.
function lashContact(e,F,P2){
  const t0=frameStart(F,e,3),t1=frameStart(F,e,5)+6;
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
function hurl(e, F, tm, go, P2) {
  const p = F.p, hand = e.handPos || [e.x, e.y - 120];
  if (e.anim === 'spin') {
    e.spin = e.spin || { a: 0 }; e.spin.a += 0.33; if (tm % 19 === 0) F.sfx('swing');
    if (tm > (P2 ? 34 : 46)) {
      e.spin = null; F.anim(e, 'hurl', true); F.sfx('swingHeavy');
      const tx = p.x, ty = p.y - 30, d = Math.hypot(tx - hand[0], ty - hand[1]) || 1, sp = P2 ? 9 : 8;
      e.hook = { x: hand[0] + e.face * 30, y: hand[1], vx: (tx - hand[0]) / d * sp, vy: (ty - hand[1]) / d * sp, back: false, t: 0 };
    }
    return;
  }
  const h = e.hook; if (!h) { go('idle', 'idle'); return; }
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
  const t0 = frameStart(F, e, 3);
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
