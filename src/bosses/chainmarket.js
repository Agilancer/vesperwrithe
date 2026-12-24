// The Chain Duke, boss of Chainmarket in the City State of Phobos (src/phobos.js). He rules the one big square from the
// foot of its gibbet tower: a gaunt giant in black iron under a blood-red ducal mantle, an iron coronet of V points,
// chains crossed over his breast, and in his fist a long chain with a barbed hook on its end. Art:
// tools/art/bosses/chainmarket.mjs (his mantle is its own layer; the chain is drawn here, link by link, from his fist).
// The arena is his strongroom: a gantry over the middle of it with the debtors' cages hung under its beam, a ledge to
// either side and a counter beyond each, so he can be climbed past and struck at the head. The room paints all of that
// (tools/art/phobos/dukeshall.mjs); the cages are drawn here, for they come down.
//   the Lash    he raises the chain arm up behind his head and holds it there (the tell), then whips the chain over
//               the top and down in front of him: its tip cracks down about twelve strides out. In close under his
//               arm the chain only passes over; beyond its end it falls short; between, every link of it strikes.
//   the Hook    he whirls the hook out behind his shoulder, then hurls it straight at him, wherever he stands, and hauls it back.
//   the Fall    both fists go up over his head and come down on the paving: a shock runs out along the floor both
//               ways (jump it) and the gantry shakes: the cages nearest him rattle, a mark shows on the stones under
//               each, and they drop.
//   the Toll Bar  he sinks into a long lunge with the chain drawn out low behind him and one finger pointing the way (the
//               tell), then cracks it out dead level across the road at the height of a man's breast, and it stands
//               there taut a moment: DUCK it. In his rage it drops and lies along the stones, he sinks over it with both
//               fists on it, and hauls it up taut again at the ankles: JUMP that one.
//   the Curtain  pressed at close quarters he puts his arm out level before him and lets the chain fall from it to the
//               stones in three folds: a light blow from beyond it rings off the links. Slip in past it (or behind him)
//               and he is bare; a heavy blow bursts it and he reels, open. It ends by its own clock.
// At half his life he roars and tears off his mantle; his eyes burn, the cages all come down at every Fall, and in
// place of the hook, flung up into the vault, a gibbet cage comes down on the end of his chain: heavier, and it breaks on the stones.
import { lean, own } from './openings.js';
import { zap, anchor, frameStart, makeChain, stepChain, nodeSpeed, drawChain, dirIndex, stepBits, drawBits, burst, shock, stepShock } from './_phobos.js';

const HEAD = [[-26, 14, -44, -8], [-20, 14, -8, 12]];   // his head and crown about the near eye: x from, to; y from, to
const TT = 16, NL = 20, SEG = 12, WAY = ['#9fb0c8', '#5d6c88', '#3a4560'], RAISE = 12, HOLD = 76, DROP = 18, IN = 46, FOLDS = [66, 52, 38], FIRE = ['#ffc23c', '#f47a18', '#fff3a8'], STONE = ['#24223f', '#353558', '#4c4f76', '#6a7095'], IRONC = ['#141828', '#3a4560', '#5d6c88'];
const CAGE_COLS = [30, 35, 45, 50];

export default lean({
  area: 'chainmarket', id: 'chainmarket', name: 'The Chain Duke', remains: true,
  hp: 600, atk: 10, def: 1, xp: 300, gold: [120, 220], w: 30, h: 196, armour: true, touch: 0,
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
    e.chain = makeChain(NL, SEG, e.x + 33, fl - 76); e.home = null; e.hook = null; e.endKind = 'hook';
    e.chain.n.forEach((q, i) => { const d = i * SEG; q.x = q.px = e.x + 33 + Math.max(0, d - 71); q.y = q.py = Math.min(fl - 5, fl - 76 + d); });   // it hangs from his fist and lies behind him on the stones
    e.cages = CAGE_COLS.map((c) => ({ x: (m / TT - 40 + c) * TT + 8, y0: (G.rh / TT - 2 - 12) * TT + 16, st: 'hang', t: (c * 37) % 90, y: 0, vy: 0 }));
    for (const c of e.cages) c.y = c.y0 + 10;
    e.shocks = []; e.bits = []; e.sparks = []; e.mantleObj = null; e.taut = null; e.way = []; e.press = 0; e.coilCd = 0; e.jar = 0; e.rings = 0;
    e.remains = !!(G.save && G.save.bosses && G.save.bosses[e.area]);
    if (e.remains) { e.st = 'remains'; e.harmless = true; F.anim(e, 'death'); e.at = 9999; e.ph = 2; e.endKind = 'cage'; e.mantleObj = { x: e.x - 80, y: fl, lie: true, flip: e.face > 0 }; for (const c of e.cages) { c.st = 'down'; c.t = -1e9; c.y = fl - 62; } e.chain.n.forEach((q, i) => { q.x = q.px = e.x + e.face * (40 - i * 11.5); q.y = q.py = i === NL - 1 ? fl - 57 : fl - 3; }); }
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
        if (tm === RAISE + HOLD) { F.anim(e, 'lower'); F.sfx('creak'); for (const q of e.chain.n) q.py = q.y - 7; }
        if (tm >= RAISE + HOLD + DROP) { e.coilCd = 300; go('idle', 'idle'); e.cd = 2; }
        break;
      case 'gather': if (F.done(e)) { go('idle', 'idle'); e.cd = P2 ? 2 : 6; } break;
      case 'reel': e.x -= e.face * Math.max(0, 1.6 - tm * 0.12); if (tm > 58) { go('idle', 'idle'); e.cd = 22; } break;
      case 'roar':
        if (tm === 14) { const q = tipOf(e); F.shake(10); F.sfx('groan'); F.sfx('slam'); fling(e); e.home = { x0: q.x, y0: q.y, x1: e.x - e.face * 70, y1: e.fl - 340, up: 0, n: 15, t: 0, p: 1 }; }   // the hook goes up into the dark of the vault
        if (tm === 30) { e.endKind = 'cage'; F.sfx('chest'); home(e, F, -84, 20, 41); e.home.fall = true; }   // and comes down with a cage on it
        if (F.done(e)) { e.ph = 2; e.harmless = false; go('idle', 'idle'); e.cd = 20; }
        break;
    }
    e.x = F.clamp(e.x, 60, F.G.rw - 60);
    stepWhip(e, F);
    if (e.st === 'lash') lashContact(e, F, P2);
    if (e.st === 'bar') barContact(e, F, P2);
    e.eye = anchor(e, F, 'head'); setBox(e);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, at = (x, y) => [x - cx, y - cy], G = F.G, fl = e.fl;
    const armY = fl - 12 * TT;
    // the cages, their marks and their chains
    for (const c of e.cages) drawCage(ctx, e, F, c, cx, cy, armY);
    if (e.mantleObj) { const o = e.mantleObj; if (o.lie) F.drawFrame(ctx, e, 'mantle_lie', ...at(o.x, o.y), o.flip, null); else if (o.heap) F.drawFrame(ctx, e, 'mantle_heap', ...at(o.x, o.y), o.flip, null); else F.drawFrame(ctx, e, 'mantle_fly' + (o.y > fl - 110 ? 0 : (o.t >> 3) % 3), ...at(o.x, o.y), o.flip, null); }
    const dead = e.st === 'dying' && e.tm > 60 || e.st === 'remains'; if (dead) { drawChain(ctx, F, e, chainView(e), sx, sy, 0, null); drawEnd(ctx, e, F, sx, sy); }
    // the body, the mantle and its wolf laid over it (until he tears them off), the chain from his fist, the burning eye
    F.drawAnim(ctx, e, sx, sy);
    if (e.ph === 1 && e.st !== 'dying' && !(e.st === 'roar' && e.tm >= 14)) F.drawAnim(ctx, e, sx, sy, 'mantle_' + e.anim);
    drawWay(ctx, e, cx, cy);
    if (!dead) { drawChain(ctx, F, e, { n: fromFist(e, F) }, sx, sy, 0, null); drawEnd(ctx, e, F, sx, sy);
      const h = anchor(e, F, 'head'), hx = Math.round(h[0] - cx), hy = Math.round(h[1] - cy), f = e.face; ctx.save(); ctx.beginPath(); for (const [x0, x1, y0, y1] of HEAD) ctx.rect(hx + (f > 0 ? x0 : -x1), hy + y0, x1 - x0, y1 - y0); ctx.clip(); F.drawAnim(ctx, e, sx, sy); ctx.restore(); }   // (it goes behind his head, never over his face)
    if (e.ph === 2 && e.st !== 'dying' && e.st !== 'remains') { const h = anchor(e, F, 'head'); F.drawFrame(ctx, e, 'eyes' + ((G.tick >> 3) & 1), h[0] - cx, h[1] - cy, e.face < 0, null); }
    for (const s of e.shocks) F.drawFrame(ctx, e, 'dust' + ((s.t >> 2) % 4), s.x - cx, s.y - cy, s.d < 0, null);
    for (const s of e.sparks) F.drawFrame(ctx, e, 'spark' + Math.min(2, s.t >> 2), s.x - cx, s.y - cy, s.flip, null);
    drawBits(ctx, e.bits, e, sx, sy);
  },

  die(e, F) {
    e.st = 'dying'; e.tm = 0; e.harmless = true; e.shocks.length = 0; e.hook = e.taut = e.spin = e.sweep = e.home = null; e.way.length = 0;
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
  // it goes where his head and breast go: forward over his lunges, down with him when he sinks, and never grows
  const h = e.eye || [e.x + e.face * 24, e.y - 172], r = Math.max(-24, Math.min(44, (h[0] - e.x) * e.face * 0.85 - 17)), t = Math.max(96, Math.min(196, e.y - h[1] + 26));
  e.box = [e.x - 28 + e.face * r, e.y - t, 56, t];
}
// the mantle leaves him
function fling(e) { e.mantleObj = { x: e.x - e.face * 10, y: e.y - 150, vx: -e.face * 2.4, vy: -4.5, t: 0, flip: e.face > 0 }; burst(e.bits, e.x, e.y - 160, 14, ['#7a1124', '#a81d2b', '#d2433a']); }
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
// The chain. The first link is in his fist, the last is the hook (or the cage). What he does not need is wound round his
// wrist, so it has no one length: it pays out from the fist as far as is asked of it and he gathers it in again a link a
// tick. Its end has weight: loose, the hook is dragged six px a tick at most and the cage three; `home` heaves it back
// over his shoulder before a blow, always to lie behind him.
const tipOf = (e) => e.chain.n[e.chain.n.length - 1];
function size(c, n, h) { const q = c.n; while (q.length < n) q.splice(1, 0, { x: h[0], y: h[1], px: h[0], py: h[1] }); while (q.length > Math.max(2, n)) q.splice(1, 1); }
function home(e, F, x, n, up) { const q = tipOf(e), cage = e.endKind === 'cage'; e.home = { x0: q.x, y0: q.y, x1: F.clamp(e.x + e.face * x, 24, F.G.rw - 24), y1: e.fl - (cage ? 57 : 5), up, n, t: 0, p: 1, lay: e.lay }; const w = (q.x - e.x) / ((q.x - e.home.x1) || 1); if (w > 0.1 && w < 0.95) e.home.p = Math.max(0.6, Math.min(3, Math.log(0.5) / Math.log(w))); e.lay = 0; }   // (highest where it goes over his crown)
// (before a blow: if the end lies too far forward he heaves it back, over his crown if it was out in front of him)
function drawBack(e, F, x, past, n) { const r = (tipOf(e).x - e.x) * e.face; if (r > past) home(e, F, x, n, r > 30 ? 236 : 26); }
// every link no more than its length from the next, from the end back to the fist and from the fist out
function tighten(n) {
  const S = SEG + 0.6, pull = (a, b) => { const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy); if (d > S) { b.x = a.x + dx * S / d; b.y = a.y + dy * S / d; } };
  for (let r = 0; r < 3; r++) { for (let i = n.length - 2; i > 0; i--) pull(n[i + 1], n[i]); for (let i = 1; i < n.length - 1; i++) pull(n[i - 1], n[i]); }
}
function put(q, x, y) { q.px = q.x; q.py = q.y; q.x = x; q.y = y; }
function stepWhip(e, F) {
  const hand = anchor(e, F, 'hand'), c = e.chain, n = c.n, G = F.G, f = e.face, cage = e.endKind === 'cage', rest = e.fl - (cage ? (e.lay ? 17 : 57) : 5); if (e.jar > 0) e.jar--; if (e.hook || e.spin || e.sweep) e.lay = 0;
  e.handPos = hand;
  if (e.hook) {   // flying out or hauled back: the links run straight from the fist to the hook, sagging a little
    const h = e.hook, d = Math.hypot(h.x - hand[0], h.y - hand[1]); size(c, Math.min(NL, Math.ceil(d / SEG) + 1), hand); const L = n.length - 1;
    for (let i = 0; i <= L; i++) { const t = i / L; put(n[i], hand[0] + (h.x - hand[0]) * t, hand[1] + (h.y - hand[1]) * t + Math.sin(t * Math.PI) * Math.min(18, d * 0.06)); }
    return;
  }
  if (e.taut) {   // the Toll Bar: paid out from the fist as fast as its end flies, dead straight, ringing as it stops; or jerked up off the stones where it lies
    const b = e.taut, k = Math.min(1, b.t / OUT), x1 = F.clamp(b.low ? b.x0 - f * 26 * k : e.x + f * TIP[Math.min(TIP.length - 1, b.t)], 24, G.rw - 24), y1 = b.low ? b.y0 + (b.y1 - b.y0) * k : hand[1] + (b.y1 - hand[1]) * k, ring = b.t >= OUT ? Math.max(0, 5 - (b.t - OUT) * 0.4) : 0;
    size(c, Math.max(3, Math.round(Math.hypot(x1 - hand[0], y1 - hand[1]) / SEG) + 1), hand); const L = n.length - 1;
    for (let i = 0; i <= L; i++) { const t = i / L, y = hand[1] + (y1 - hand[1]) * t + Math.sin(t * Math.PI * 3 + b.t * 1.9) * ring * Math.sin(t * Math.PI) * 0.6; put(n[i], hand[0] + (x1 - hand[0]) * t, b.low && i && i < L ? n[i].y + (y - n[i].y) * k : y); }
    return;
  }
  if (e.st === 'coil' && e.tm >= 6 && e.tm < RAISE + HOLD) {   // let fall from the arm: down to the stones, up over the wrist, down again, and the end of it by his foot
    const k = Math.min(1, (e.tm - 5) / (RAISE - 6)), H = e.fl - 5 - hand[1], len = Math.max(12, H * k), x = FOLDS.map((q) => e.x + f * q), sway = e.jar * Math.sin(e.jar * 1.3) * 0.5, go = Math.min(1, 0.34 + (e.tm - 6) * 0.11);
    const P = [[hand[0], hand[1]], [x[0], hand[1] + len], [x[1] + f * 3, hand[1] + len], [x[1], hand[1] - 5], [x[1] - f * 3, hand[1] + len], [x[2], hand[1] + len - 3], [x[2], hand[1] - 3], [x[2] - f * 2, cage ? Math.min(hand[1] + len, e.fl - 57) : hand[1] + len - 12]];
    const T = trace(P); size(c, T.length, hand); T.forEach((q, i) => { const d = Math.max(0, Math.min(1, (q.y - hand[1]) / H)), a = n[i], g = i ? go : 1; put(a, a.x + (q.x + f * sway * Math.sin(d * Math.PI) - a.x) * g, a.y + (q.y - a.y) * g); }); return;
  }
  if (e.spin) {   // whirled out behind his shoulder on a short length: the rest is wound in at his wrist
    const s = e.spin; if (!s.t) { const q = tipOf(e); s.x0 = q.x; s.y0 = q.y; } const u = Math.min(1, ++s.t / 11), w = u * u * (3 - 2 * u), x = s.x0 + (hand[0] + Math.cos(s.a) * 38 * f - s.x0) * w, y = s.y0 + (hand[1] + Math.sin(s.a) * 38 - s.y0) * w;
    size(c, Math.max(5, Math.round(Math.hypot(x - hand[0], y - hand[1]) / SEG) + 1), hand); const L = n.length - 1; for (let i = 0; i <= L; i++) { const t = i / L; put(n[i], hand[0] + (x - hand[0]) * t, hand[1] + (y - hand[1]) * t); }
    return;
  }
  const reach = (s, k, L, end) => { let x = hand[0], y = hand[1]; for (let i = 1; i <= L; i++) { const u = Math.max(0, Math.min(1, k * 1.55 - 0.55 * i / L)), a = s.a[i] + (end - s.a[i]) * u * u * (3 - 2 * u); x += Math.cos(a) * SEG * f; y += Math.sin(a) * SEG; } return [x, Math.min(rest, y)]; };
  if (e.sweep) {   // the Lash: the turn of the arm runs out along the links from the fist, so the end comes over last and fastest
    const s = e.sweep; if (!s.a) { size(c, NL, hand); s.a = n.map((q, i) => { if (!i) return 0; const p = n[i - 1], a = Math.atan2(q.y - p.y, (q.x - p.x) * f); return a < 0.6 ? a + Math.PI * 2 : a; }).map((a) => Math.min(a, 4.4)); }
    const L = NL - 1, end = Math.PI * 2 + Math.asin(Math.max(-0.4, Math.min(0.9, (rest - hand[1]) / (L * SEG)))); let x = hand[0], y = hand[1]; put(n[0], x, y);
    for (let i = 1; i <= L; i++) { const u = Math.max(0, Math.min(1, s.k * 1.55 - 0.55 * i / L)), a = s.a[i] + (end - s.a[i]) * u * u * (3 - 2 * u); x += Math.cos(a) * SEG * f; y += Math.sin(a) * SEG; put(n[i], x, Math.min(i === L ? rest : e.fl - 3, y)); }
    s.arc = []; for (let q = 0; q <= 14; q++) { const k = s.k - 0.36 * (1 - q / 14); if (k > 0.3) s.arc.push(reach(s, k, L, end)); }   // (where its end has just been)
    return;
  }
  const h = e.home; if (h) {   // (heaved home it is all but taut, swung over him like a hammer)
    const u = ++h.t / h.n, w = u * u * (3 - 2 * u), x = h.x0 + (h.x1 - h.x0) * w, y = h.y0 + (h.y1 - h.y0) * w - h.up * Math.sin(Math.PI * w ** h.p), d = Math.hypot(x - hand[0], y - hand[1]), need = Math.max(4, Math.round(d * 1.03 / SEG) + 1);
    size(c, Math.max(need, n.length - 2), hand); const L = n.length - 1, low = h.lay && w < 0.5 ? e.fl - 17 : rest, sag = Math.min(cage && h.up > 40 ? Math.max(16, 60 - h.t * 15) : 70, Math.sqrt(0.375 * d * Math.max(0, L * SEG - d)));   // (what is still to be wound in hangs in it; a cage draws it straight)
    for (let i = 0; i <= L; i++) { const t = i / L; put(n[i], hand[0] + (x - hand[0]) * t, Math.min(i === L ? low : e.fl - 3, hand[1] + (Math.min(y, low) - hand[1]) * t + sag * 4 * t * (1 - t))); }
    if (h.t >= h.n) { e.home = null; if (h.up > 40) { F.sfx(cage ? 'slam' : 'tick'); if (cage) { F.shake(3); burst(e.bits, h.x1, e.fl - 2, 6, STONE, { sx: 3, sy: 2 }); } } for (const q of n) { q.px = q.x; q.py = q.y; } }
    return;
  }
  // loose from his fist
  const dead = e.st === 'dying' || e.st === 'remains', q0 = tipOf(e), tx = q0.x, ty = q0.y;
  const far = Math.hypot(tx - hand[0], ty - hand[1]), want = dead ? NL : e.st === 'throw' ? n.length : Math.max(5, Math.min(NL, Math.ceil(Math.max(far, (rest - hand[1]) * 1.12) * 1.07 / SEG) + 1));   // (never so short that its end hangs clear of the stones)
  if (n.length !== want) size(c, n.length + (n.length > NL + 2 ? -2 : Math.sign(want - n.length)), hand);
  stepChain(c, hand[0], hand[1], { floor: e.fl - 3, x0: 20, x1: G.rw - 20, g: 0.5, damp: dead ? 0.9 : 0.93, iters: 12 });
  const q = tipOf(e), cap = dead ? 40 : cage ? 3 : 6;
  q.x = tx + F.clamp(q.x - tx, -cap, cap); if (q.y > rest) { q.y = rest; q.px = q.x + (q.px - q.x) * 0.5; }
  // (a cage that stands on the stones is dragged only when the chain comes up short; the slack of it moves nothing)
  if (cage && ty >= rest - 3 && Math.hypot(tx - hand[0], rest - hand[1]) < (n.length - 1) * SEG * 0.97) { q.x = q.px = tx; q.y = rest; }
  if (!dead) size(c, Math.max(n.length, Math.ceil(Math.hypot(q.x - hand[0], q.y - hand[1]) / SEG) + 1), hand);   // (his wrist pays out what the arm asks for)
  if (e.st === 'coil' && e.tm >= RAISE + HOLD) { const top = Math.min(e.fl - 5, hand[1] + 2 + Math.max(0, e.tm - RAISE - HOLD - 3) * 17); for (let i = 1; i < n.length - 1; i++) if (n[i].y < top && Math.abs(n[i].x - hand[0]) > i * SEG * 0.5) n[i].y = top; }
  if (e.st === 'roar' && e.tm < 14) for (let i = 1; i < Math.min(7, n.length - 1); i++) { n[i].x += (hand[0] + f * i - n[i].x) * 0.8; n[i].y += (hand[1] + i * SEG - n[i].y) * 0.8; }   // (his fist at his collar: it hangs down before him)
  tighten(n);
}
const chainView = (e) => ({ n: e.chain.n });
// the links as they are drawn: the first of them in the fist of the picture shown now (a clip may have turned its page since they were laid)
function fromFist(e, F) {
  const n = e.chain.n, h = anchor(e, F, 'hand'), dx = h[0] - n[0].x, dy = h[1] - n[0].y; if (Math.abs(dx) + Math.abs(dy) < 2) return n;
  const L = e.hook || e.taut || e.home || e.spin ? n.length - 1 : Math.min(n.length - 1, 9); return n.map((q, i) => (i >= L ? q : { ...q, x: q.x + dx * (1 - i / L), y: q.y + dy * (1 - i / L) }));
}
// the bent line P as a chain's points, a link's length apart
function trace(P) {
  const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = D[D.length - 1], n = Math.max(3, Math.round(L / SEG) + 1), out = [];
  for (let j = 0, i = 1; j < n; j++) { const d = L * j / (n - 1); while (i < P.length - 1 && D[i] < d) i++; const t = (d - D[i - 1]) / ((D[i] - D[i - 1]) || 1); out.push({ x: P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, y: P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t }); }
  return out;
}
// how the cage leans from its ring, in degrees off plumb (below 0 its pan is out to the right): it stands on its pan, lies on
// its side, or flies out along the line of the chain
function leanOf(e) {
  const n = e.chain.n, a = n[n.length - 2], b = tipOf(e); if (e.lay && !e.taut) return e.lay; if (e.taut) return -90 * e.face; if ((e.home && e.home.fall) || (b.y > e.fl - 60 && !e.hook && !e.home && !e.spin)) return 0;
  let ang = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI - 90; if (ang <= -180) ang += 360; if (e.sweep) return ang;
  // (heaved up it trails out along the line from his fist, no part of it in the stones, and swings plumb as it is set down)
  if ((e.home || e.spin) && e.handPos) { const m = e.home, w = m ? m.t / m.n : 0, up = e.fl - b.y; ang = Math.atan2(b.y - e.handPos[1], b.x - e.handPos[0]) * 180 / Math.PI - 90; if (ang <= -180) ang += 360; let t = Math.abs(ang); while (t < 90 && 57 * Math.cos(t * Math.PI / 180) + 17 * Math.sin(t * Math.PI / 180) > up + 1) t += 3; return (Math.sign(ang) || -e.face) * t * (w > 0.8 ? Math.max(0, 1 - w) / 0.2 : 1); }
  const h = e.hook, d = h && h.back && e.handPos ? Math.hypot(h.x - e.handPos[0], h.y - e.handPos[1]) : 99, most = h ? Math.min(90, Math.max(15, d - 10)) : 60; return Math.max(-most, Math.min(most, ang));   // (hauled in or loose it hangs, the nearer his fist the plumber)
}
// (every fifteen degrees to sixty painted both ways; past that every thirty, painted to the right and mirrored)
function cagePic(t) { if (Math.abs(t) < 67) return ['cage' + (Math.round(t / 15) + 4), false]; const a = Math.abs(t); return ['cage' + (a < 82 ? 9 : a < 105 ? 10 : a < 135 ? 11 : a < 165 ? 12 : 13), t > 0]; }
function drawEnd(ctx, e, F, sx, sy) {
  const n = e.chain.n, a = n[n.length - 2], b = tipOf(e), cx = e.x - sx, cy = e.y - sy;
  if (e.endKind === 'cage') { const [q, flip] = cagePic(leanOf(e)); F.drawFrame(ctx, e, q, b.x - cx, b.y - cy, flip, null); }
  else if (b.y > e.fl - 14 && !e.hook && !e.taut && !e.sweep && !e.spin) F.drawFrame(ctx, e, 'hook8', b.x - cx, Math.min(b.y, e.fl - 6) - cy, b.x > a.x, null);   // laid flat on the stones, its point up
  else F.drawFrame(ctx, e, 'hook' + dirIndex(b.x - a.x, b.y - a.y, 16), b.x - cx, b.y - cy, false, null);
}
// the end of the chain, as a thing that strikes: a small box round the hook, or round the cage where it is drawn, leaning
// from its ring. During a throw the hook moves before the links are solved: its place is where stepWhip will pin the end.
function endBox(e) {
  const b = e.hook || tipOf(e); if (e.endKind === 'hook') return [b.x - 10, b.y - 10, 20, 20];
  const a = leanOf(e) * Math.PI / 180, s = Math.abs(Math.sin(a)), x = b.x - Math.sin(a) * 30, y = b.y + Math.cos(a) * 30, w = 34 + s * 10, h = 56 - s * 14; return [x - w / 2, y - h / 2, w, h];
}

// where the end of the chain has just been, only while it flies: for the Lash a crescent along its arc, five px at its head
// dying to one; for the rest a thin hard streak
function drawWay(ctx, e, cx, cy) {
  const w = e.way, s = e.sweep, fast = (e.hook && !e.hook.back) || (e.taut && !e.taut.low && e.taut.t < OUT) || (e.spin && e.spin.t > 12), b = e.hook || tipOf(e);
  const stroke = (P, r0) => { const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const len = D[D.length - 1]; if (len < 8) return;
    for (let q = 0, i = 1; q <= len; q += 1.5) { while (i < P.length - 1 && D[i] < q) i++; const t = (q - D[i - 1]) / ((D[i] - D[i - 1]) || 1), u = q / len, r = Math.max(1, Math.round(r0 * u)), x = P[i - 1][0] + (P[i][0] - P[i - 1][0]) * t, y = P[i - 1][1] + (P[i][1] - P[i - 1][1]) * t; ctx.fillStyle = WAY[u > 0.66 ? 0 : u > 0.33 ? 1 : 2]; ctx.fillRect(Math.round(x - r / 2 - cx), Math.round(y - r / 2 - cy), r, r); } };
  if (s && s.arc && s.k < 1) { w.length = 0; if (s.arc.length > 2) stroke(s.arc, 5); return; }
  if (fast && e.st !== 'dying') { if (w.at !== e.tm) { w.at = e.tm; w.push([b.x, b.y]); if (w.length > 6) w.shift(); } } else if (w.length && w.at !== e.tm) { w.at = e.tm; w.splice(0, 2); }
  if (w.length > 1) stroke(w, 3);
}

function lash(e, F, tm, go, P2) {
  const t0 = frameStart(F, e, 4), t1 = frameStart(F, e, 6) + 6;
  if (tm === 1) drawBack(e, F, -96, -64, 16); if (tm === 4) F.sfx('creak');
  if (e.at >= t0 && e.at < t1) { e.sweep = e.sweep || {}; e.home = null; e.sweep.k = Math.min(1, (e.at - t0) / (t1 - t0 - 2)); } else if (e.sweep) { e.sweep = null; for (const q of e.chain.n) { q.px = q.x; q.py = q.y; } }
  if (e.at === t0) F.sfx('swingHeavy');
  if (F.done(e)) { e.sweep = null; go('idle', 'idle'); e.cd = P2 ? 3 : 10; }
}
// Collision uses this tick's resolved chain, exactly as it will be drawn.
function lashContact(e,F,P2){
  const t0 = frameStart(F, e, 4), t1 = frameStart(F, e, 6) + 6;
  // everything moving fast along the chain strikes
  if (e.at >= t0 && e.at < t1 + 6 && !e.hitOnce) {
    const n = e.chain.n, dmg = Math.round(F.st(e).atk * (P2 ? 1.15 : 1));
    // every link that comes down before him strikes once it is lower than a man's head. In close, under the arm, the
    // chain only passes over; past its end it falls short
    for (let i = 1; i < n.length; i++) { const q = n[i]; if ((q.x - e.x) * e.face > 54 && q.y > e.fl - 56 && nodeSpeed(q) > 2.2 && zap(F, q.x - 8, q.y - 8, 16, 16, dmg, e.x)) { e.hitOnce = true; break; } }
    if (!e.hitOnce) { const b = endBox(e); if ((b[0] + b[2] / 2 - e.x) * e.face > 54 && zap(F, b[0], b[1], b[2], b[3], dmg, e.x)) e.hitOnce = true; }
  }
  if (e.at === t1 - 2) {   // it bites the paving
    const b = tipOf(e); F.shake(P2 ? 7 : 4); F.sfx(P2 ? 'slam' : 'hit');
    e.sparks.push({ x: b.x, y: e.fl, t: 0, flip: e.face < 0 }); burst(e.bits, b.x, e.fl - 2, P2 ? 12 : 6, P2 ? STONE : FIRE, { sx: 3, sy: 2.5 });
    if (P2) { shock(e.shocks, b.x, e.fl, 3.5, 40, 14); }
  }
}
// the Toll Bar: frame 3 lets it go, it is out in five ticks, stands, and drops. In his rage it lies where it fell while he
// sinks over it with both fists on it (`bar2`), and he hauls it up taut a second time, at the ankles.
const OUT = 5, STAND = 13, TIP = [58, 126, 196, 262, 308, 330];
function bar(e, F, tm, go, P2) {
  const low = e.anim === 'bar2', t0 = frameStart(F, e, low ? 2 : 3), t = e.at - t0;
  if (!low && tm === 1) drawBack(e, F, e.endKind === 'cage' ? -240 : -272, -180, 18);
  if (!low && e.at === 18) F.telegraph(e, 'glint', 8, { hold: false });
  if (low && e.at === 8) { F.telegraph(e, 'heavy', 14, { hold: false }); F.sfx('creak'); }
  if (t === 0) { const q = tipOf(e); F.sfx('swingHeavy'); e.hitOnce = false; e.home = null; e.taut = { t: -1, low, x0: q.x, y0: q.y, y1: e.fl - (low ? 17 : P2 ? 56 : 50) }; }
  if (e.taut) { e.taut.t++; if (t === OUT) { F.shake(low ? 6 : 4); F.sfx('hit'); } if (t > OUT + STAND) { e.taut = null; for (const q of e.chain.n) { q.px = q.x; q.py = q.y; } if (P2 && !low) { e.lay = -90 * e.face; F.anim(e, 'bar2', true); return; } } }   // (the cage falls on its side out there, and is dragged on it)
  if (F.done(e)) { e.taut = null; go('idle', 'idle'); e.cd = P2 ? 16 : 12; }
}
// what the drawn links cover, link by link. The first bar is at a standing man's breast, and nothing of it strikes below 38 px: he
// ducks it. The second lies along the stones and is hauled up to his ankles: he jumps it
function barContact(e, F, P2) {
  const b = e.taut; if (!b || e.hitOnce || b.t > OUT + STAND - 3) return; const n = e.chain.n, dmg = Math.round(F.st(e).atk * (P2 ? 0.95 : 0.85)), strike = (x, y, w, h) => zap(F, x, y, w, b.low ? h : Math.max(4, Math.min(h, e.fl - 38 - y)), dmg, e.x);
  if (b.low && b.t < 2) return; for (let i = 1; i < n.length; i++) { const q = n[i]; if ((q.x - e.x) * e.face > 60 && strike(q.x - 7, Math.round(q.y) - (b.low ? 6 : 8), 14, b.low ? 12 : 16)) { e.hitOnce = true; return; } }   // (jerked up from the stones it strikes once it is off them)
  if (e.endKind === 'cage') { const q = endBox(e); if (strike(...q)) e.hitOnce = true; }
}
function hurl(e, F, tm, go, P2) {
  const p = F.p, hand = e.handPos || [e.x, e.y - 120];
  if (e.anim === 'spin') {
    e.spin = e.spin || { a: 0, t: 0 }; e.home = null; e.spin.a += 0.33; if (tm % 19 === 0) F.sfx('swing');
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
    if (h.back) h.bit = 0;   // (it has bitten: he stays in his lunge, is brought up short by it, and hauls)
  } else if (h.bit < 9) { if (++h.bit === 5) F.anim(e, 'bite', true); if (h.bit === 9) F.anim(e, 'haul', true); } else {
    const dx = hand[0] - h.x, dy = hand[1] - h.y, d = Math.hypot(dx, dy) || 1, sp = 10;
    if (d < sp + 2) { e.hook = null; go('gather', 'gather'); return; }
    h.x += dx / d * sp; h.y += dy / d * sp;
    if (!e.hitOnce && P2) { const b = endBox(e); if (zap(F, b[0], b[1], b[2], b[3], Math.round(F.st(e).atk * 0.8), h.x)) e.hitOnce = true; }
  }
}
function slam(e, F, tm, go, P2) {
  if (tm === 1) drawBack(e, F, -84, -40, 15);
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
  const mo = e.mantleObj;   // (its hem touches: it crumples there, and settles flat)
  if (mo && mo.heap) { if (++mo.heap > 7) { mo.heap = 0; mo.lie = true; } }
  else if (mo && !mo.lie) { mo.t++; mo.vy += 0.22; mo.x += mo.vx; mo.y += mo.vy; mo.vx *= 0.99; if (mo.y >= e.fl - 46) { mo.y = e.fl; mo.heap = 1; F.sfx('thud'); } }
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
