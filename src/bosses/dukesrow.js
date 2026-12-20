// Duke Ormolu, boss of Dukes' Row in the City State of Phobos (src/phobos.js): the duke who keeps his garden for
// Velscour while the city starves. A towering, corpulent noble in plum velvet heavy with gold, a gilt half-mask and a
// powdered periwig, who fights with the great gilt topiary shears he clips his hedges with. Beating him gives the Gilded
// Key. Art: tools/art/bosses/dukesrow.mjs -> boss_dukesrow (the duke, his topiary hounds, his ducats, his wig); the
// garden: arena_dukesrow (his mansion, the walls and yews, the fountain, the hounds' plinths, a terrace at each end
// whose top is a ledge and an urn on a plinth before each).
//   One (the wig on, the shears whole):
//     the Snip      close in, the shears come off his shoulder into both fists, levelled at the turf ahead and opened
//                   wide, held (the tell): the jaw is the danger; then they snap shut and bite the turf, and he stays
//                   bent over them (the punish). Step out of the jaw: back past its points, or in under the rivet.
//     the Whistle   fingers to his lips: a topiary hound on its plinth shakes its leaves (the tell), then leaps off at
//                   him and bounds after him (jump it, or cut it down); its plinth stands bare until the box grows back.
//     the Largesse  his fist into the purse at his hip (the tell), then a fistful of ducats flung high: a gold glint on
//                   the ground (or the ledge) marks where each will come down, well before it does.
//   Two (at half his life): he tears the wig off his bald pate and flings it away, and wrenches the shears open past
//     their stop until the rivet bursts: a long blade in each fist.
//     the Double Cut  both blades up over his shoulders behind his head (the tell), down together into the turf ahead,
//                     and left there a moment (the punish).
//     the Lunge       further off: the near blade drawn back level, up on his toes (the tell); then a great lunge, the
//                     point out level at a man's chest (jump it), and held at full stretch (the punish).
//     the Clash       the blades rung together over his head: two hounds come at once.
// A boss module: see the contract at the top of src/bosses/index.js.
import { zap, stepBits, drawBits, burst } from './_phobos.js';
import { lean } from './openings.js';

const T = 16, AT = 'arena_dukesrow';
const DMG = { snip: 1.3, cut: 1.25, lunge: 1.15, hound: 0.7, coin: 0.6 };
const GOLD = ['#a8721c', '#d9a633', '#f7d868', '#fff6c4'], LEAF = ['#10281e', '#1a3a26', '#285030', '#3c6a3a'], POWDER = ['#c5b59a', '#ebe1c2', '#fffaea'];
// the hounds' plinths (tile columns), the plinth's height (px): the arena lays the plinths there, he keeps the hounds
const PLINTHS = [27, 33, 47, 53], PH = 40;
// the Snip's jaw as the art opens it (frame space, facing right): the rivet, the two blades' angles (dir(): 0 down,
// 90 forward), the blades' reach from the rivet. Kept in step with poses() in tools/art/bosses/dukesrow.mjs (s2).
const JAW = { pv: [100, -106], lo: 40, hi: 104, len: 136 };
// the Lunge: the point is about LUNGE_TIP px out in front of him at full stretch; he drives LUNGE_MIN..LUNGE_MAX px, LUNGE_V a tick
const LUNGE_TIP = 300, LUNGE_MIN = 72, LUNGE_MAX = 280, LUNGE_V = 32;
const dirv = (a) => [Math.sin((a * Math.PI) / 180), Math.cos((a * Math.PI) / 180)];

function go(e, F, state, anim = state) { e.state = state; e.st = 0; e.hitDone = false; e.wasStrike = false; e.fired = false; F.anim(e, anim, true); }
const frameIn = (e, F, name) => { const an = F.an(e); return an && an[name] && an[name].includes(F.frame(e)); };
const pt = (e, F, key) => { const an = F.an(e), q = an && an.pt && an.pt[key] && an.pt[key][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
// a blade (half A or B): boxes along it from the rivet end to the point
function blade(e, F, half, dmg) {
  if (e.hitDone) return false; const a = pt(e, F, 'pv' + half), b = pt(e, F, 'tip' + half); if (!a || !b) return false;
  for (let k = 0; k <= 6; k++) { const x = a[0] + (b[0] - a[0]) * (k / 6), y = a[1] + (b[1] - a[1]) * (k / 6); if (zap(F, x - 11, y - 11, 22, 22, dmg, e.x)) { e.hitDone = true; return true; } }
  return false;
}
// the Snip's jaw: everything between the open blades when they shut
function jaw(e, F, dmg) {
  if (e.hitDone) return false; const lo = dirv(JAW.lo), hi = dirv(JAW.hi);
  for (let d = 4; d <= JAW.len; d += 8) {
    const lx = JAW.pv[0] + lo[0] * d, ly = Math.min(0, JAW.pv[1] + lo[1] * d), hx = JAW.pv[0] + hi[0] * d, hy = JAW.pv[1] + hi[1] * d, x = e.x + e.face * (lx + hx) / 2;
    if (zap(F, x - 8, e.y + hy, 16, ly - hy, dmg, e.x)) { e.hitDone = true; return true; }
  }
  return false;
}

export default lean({
  area: 'dukesrow', id: 'dukesrow', name: 'Duke Ormolu', outdoor: true,   // his garden lies under the night sky
  hp: 260, atk: 8, def: 1, xp: 430, gold: [90, 160], w: 34, h: 240, armour: true, touch: 0,
  weak: ['fire'], resist: ['dark'], immune: [],

  // The Ducal Gardens: his mansion across the back under its lead mansard, the garden walls and clipped yews either
  // side, the gilt fountain before the house, the plinths of his topiary hounds, a stone terrace at each end (its top is
  // a ledge) with an urn on a plinth before it (a step up to it).
  arena(r, A) {
    const W = A.W, F0 = A.floor;
    r.cellKind = Array.from({ length: r.cw }, () => 'garden');   // under the sky: none of the hall's columns, floor to vault
    A.plat(4, 12, F0 - 6); A.plat(W - 13, W - 5, F0 - 6); A.plat(17, 21, F0 - 3); A.plat(W - 22, W - 18, F0 - 3);
    const f = (k, x, y, o = {}) => (r.feats || (r.feats = [])).push({ k, x: x * T, y: y * T, atlas: AT, ...o });
    f('mansion', W / 2, F0, { tw: 36, th: 24 });
    for (const x of [6, 14, W - 14, W - 6]) f('wall', x, F0, { tw: 8, th: 8 });
    for (const x of [21, W - 21]) f('wall', x, F0, { tw: 6, th: 8 });
    for (const x of [15, 25, W - 25, W - 15]) f('yew', x, F0, { tw: 4, th: 10 });
    f('fountain', W / 2, F0, { tw: 14, th: 11 });
    for (const x of PLINTHS) f('plinth', x + 0.5, F0, { tw: 4, th: 3 });
    for (let x = 4; x < W - 4; x += 8) f('parterre', x + 4, F0);
    f('terrace', 8.5, F0, { tw: 9, th: 7 }); f('terrace', W - 8.5, F0, { tw: 9, th: 7, flip: true });
    f('urn', 19.5, F0, { tw: 5, th: 6 }); f('urn', W - 19.5, F0, { tw: 5, th: 6, flip: true });
    for (const x of [30, W - 31]) A.ent('brazier', x, F0);
  },

  init(e, F) {
    e.ph = 1; e.cd = 60; e.fy = e.y; e.n = 0; e.coins = []; e.bits = []; e.wig = null; e.rivet = null; e.dropped = null; e.heaps = [];
    e.hounds = PLINTHS.map((x) => ({ x: x * T + 8, st: 'sit', t: 0, stir: 0 }));
  },

  die(e, F) { return true; },
  // nothing bites while he tears the wig off and bursts the shears: the change is shown, not farmed
  hit(e, dmg, a, F) { if (e.state === 'rage') return false; },

  think(e, F) {
    const p = F.p, s = F.st(e), dx = p.x - e.x, ad = Math.abs(dx), rw = F.G.rw; e.st++;
    e.box = [e.x - 40, e.y - 236, 80, 236];
    tickWorld(e, F);
    if (e.state !== 'call' && e.state !== 'call2') for (const h of e.hounds) h.stir = 0;   // a whistle cut off (by the rage) leaves no hound stirring
    if (e.ph === 1 && e.state !== 'rage' && e.hp <= e.hpMax * 0.5 && e.ground && (e.state === 'idle' || e.state === 'walk' || e.st > 40)) { go(e, F, 'rage'); F.sfx('groan'); }
    const two = e.ph === 2, idleA = two ? 'idle2' : 'idle', walkA = two ? 'walk2' : 'walk', high = p.y < e.fy - 40;
    switch (e.state) {
      case 'idle': case 'walk': {
        F.face(e); if (e.cd > 0) e.cd--;
        if (e.cd <= 0 && e.ground) {
          const pick = (st, anim = st) => { e.n++; return go(e, F, st, anim); }, sitting = e.hounds.filter((h) => h.st === 'sit').length;
          // about every third move a whistle, but not like clockwork: one time in four the turn is swapped
          const callTurn = (e.n % 3 === 2) !== (F.rnd() < 0.25);
          if (callTurn && sitting && ad < (two ? 900 : 640)) return pick(two ? 'call2' : 'call');
          if (!two) {
            if (high && ad < 560) return pick(sitting && e.n % 2 ? 'call' : 'purse');
            if (ad < 220) return pick('snip');
            if (ad < 520 && e.n % 2 === 0) return pick('purse');
          } else {
            // on a ledge the blades cannot reach him: the hounds can, or the ducats
            if (high) return sitting ? pick('call2') : ad < 260 ? pick('cross') : pick('purse', 'purse2');
            if (ad < 210) return pick('cross');
            if (ad < 520 && !(ad >= 260 && F.rnd() < 0.3)) return pick('lunge');
            if (sitting && F.rnd() < 0.5) return pick('call2');
            return pick('purse', 'purse2');
          }
        }
        if (ad > (two ? 190 : 170)) { e.state = 'walk'; F.anim(e, walkA); if (!F.walk(e, two ? 1.3 : 0.9)) { e.state = 'idle'; F.anim(e, idleA); } }
        else { e.state = 'idle'; F.anim(e, idleA); }
        break;
      }
      case 'snip': {
        const strike = frameIn(e, F, 'hit');
        if (strike && !e.wasStrike) { F.sfx('swingHeavy'); jaw(e, F, Math.round(s.atk * DMG.snip)); }
        if (strike) blade(e, F, 'A', Math.round(s.atk * DMG.snip));
        if (!strike && e.wasStrike) { const t = pt(e, F, 'tipA') || [e.x + e.face * 190, e.y]; F.sfx('slam'); F.shake(6); F.spawnFx('dust', t[0], e.y); F.debris(t[0], e.y - 4, 8, LEAF); }
        e.wasStrike = strike;
        if (e.st === 14) F.sfx('creak');   // the blades open
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = 40; }
        break;
      }
      case 'call': case 'call2': {
        // the tell: the hound(s) chosen stir on their plinths, leaves falling, until the cue
        if (e.st === 1) { e.chosen = chooseHounds(e, F, two ? 2 : 1); for (const h of e.chosen) h.stir = 1; F.sfx('creak'); }
        if (e.st > 1 && e.st % 6 === 0) for (const h of e.chosen) F.debris(h.x, e.fy - PH - 20, 2, LEAF);
        if (frameIn(e, F, 'cue') && !e.fired) { e.fired = true; F.sfx(two ? 'slam' : 'cast'); if (two) F.shake(4); for (const h of e.chosen) leap(e, F, h); }
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = two ? 30 : 20; }
        break;
      }
      case 'purse': {   // the second phase throws quicker and fewer (purse2: both blades in one fist)
        if (e.st === 1) F.sfx('coin');
        if (frameIn(e, F, 'throw') && !e.fired) { e.fired = true; largesse(e, F, two ? 5 : 7, two ? 34 : 44); }
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = 34; }
        break;
      }
      case 'rage': {   // the wig torn off and flung; the shears wrenched open until the rivet bursts
        if (frameIn(e, F, 'wig') && !e.wig) { const h = pt(e, F, 'head') || [e.x, e.y - 230]; e.wig = { x: h[0], y: h[1] - 10, vx: -e.face * 3.4, vy: -5, t: 0, lie: false }; F.sfx('swing'); burst(e.bits, h[0], h[1] - 10, 10, POWDER, { sx: 3, sy: 3 }); }
        if (frameIn(e, F, 'pop') && !e.rivet) { const q = pt(e, F, 'head') || [e.x, e.y - 230]; e.rivet = { x: q[0] + e.face * 30, y: q[1] + 20, vx: e.face * 2.5, vy: -6, t: 0 }; F.sfx('slam'); F.sfx('hit'); F.shake(9); F.freeze(6); F.spawnFx('spark', q[0] + e.face * 30, q[1] + 20); burst(e.bits, q[0] + e.face * 30, q[1] + 20, 14, GOLD, { sx: 5, sy: 4 }); }
        if (F.done(e)) { e.ph = 2; go(e, F, 'idle2'); e.cd = 24; F.sfx('groan'); }
        break;
      }
      case 'cross': {
        const strike = frameIn(e, F, 'hit');
        if (strike) { if (!blade(e, F, 'A', Math.round(s.atk * DMG.cut))) { e.hitDone = false; blade(e, F, 'B', Math.round(s.atk * DMG.cut)); } if (!e.wasStrike) F.sfx('swingHeavy'); }
        if (!strike && e.wasStrike) { const t = pt(e, F, 'tipA') || [e.x + e.face * 200, e.y]; F.sfx('slam'); F.shake(8); F.spawnFx('dust', t[0], e.y); F.debris(t[0], e.y - 4, 10, LEAF); }
        e.wasStrike = strike;
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = 28; }
        break;
      }
      case 'lunge': {
        const strike = frameIn(e, F, 'hit');
        // too close for a drive: he steps back through the wind-up (as far as the wall lets him), so the lunge always
        // travels at least LUNGE_MIN and the travel is the tell, never a stab from where he stands
        if (e.st === 1) e.back = Math.max(0, LUNGE_MIN - (ad - LUNGE_TIP));
        if (!strike && !e.wasStrike && e.back > 0 && e.st < 30) { const v = Math.min(e.back, 6); e.face = -e.face; const ok = F.walk(e, v); e.face = -e.face; e.back = ok ? e.back - v : 0; }
        // the drive: far enough that the point (LUNGE_TIP on from him) just reaches where the hero stood, never less than
        // LUNGE_MIN nor more than LUNGE_MAX, and never past him or into the wall
        if (strike && !e.wasStrike) { F.sfx('stab'); F.sfx('dash'); e.go = Math.max(LUNGE_MIN, Math.min(LUNGE_MAX, ad - LUNGE_TIP)); }
        if (strike) { const v = Math.min(e.go, LUNGE_V); if (v > 0 && e.face * (p.x - e.x) > 60 && F.walk(e, v)) e.go -= v; else e.go = 0;
          blade(e, F, 'A', Math.round(s.atk * DMG.lunge)); if (e.st % 3 === 0) F.spawnFx('dust', e.x - e.face * 70, e.y); }
        if (e.st === 10) F.sfx('creak');
        e.wasStrike = strike;
        if (F.done(e)) { go(e, F, 'idle', idleA); e.cd = 30; }
        break;
      }
      default: go(e, F, 'idle', idleA);
    }
    e.x = Math.max(3 * T + 50, Math.min(rw - 3 * T - 50, e.x));
  },

  // he totters back, his blades falling from his fists into the turf, goes down on his knees and over on his face;
  // the ducats spill out of him
  dieThink(e, F) {
    e.st = (e.st || 0) + 1;
    if (e.state === 'death' && !e.fell) {
      e.fell = true; e.state = 'dying'; F.anim(e, 'death', true); e.st = 0; F.sfx('groan'); F.shake(8);
      for (const q of F.G.foeShots || []) if (q.from === e) q.dead = true;
      e.coins.length = 0; e.dropped = [{ x: e.x + e.face * 70, flip: e.face < 0 }, { x: e.x - e.face * 30, flip: e.face > 0 }];
      for (const d of e.dropped) { F.spawnFx('dust', d.x, e.fy); F.debris(d.x, e.fy - 4, 6, LEAF); }
    }
    e.box = [e.x - 40, e.y - 120, 80, 120];
    tickWorld(e, F); for (const h of e.hounds) h.stir = 0;
    if (e.st === 30 || e.st === 58) { F.sfx('thud'); F.shake(5); }
    if (e.st === 80) { F.sfx('slam'); F.shake(12); F.spawnFx('dust', e.x + e.face * 60, e.y); F.spawnFx('dust', e.x - e.face * 40, e.y); burst(e.bits, e.x + e.face * 30, e.y - 20, 26, GOLD, { sx: 6, sy: 5 }); for (const k of [-1, 1]) e.heaps.push({ x: e.x + e.face * 40 + k * 34, t: -9999 }); }
    if (e.state === 'dying' && F.done(e)) e.state = 'death';
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, at = (x, y) => [x - cx, y - cy];
    // the hounds on their plinths: sitting (stirring when called), gone (the bare frame), regrowing
    for (const h of e.hounds) {
      const k = h.st === 'sit' ? 'dk_hound0' : h.st === 'gone' ? 'dk_hound3' : 'dk_grow' + (h.t > 200 ? 1 : 0), jig = h.st === 'sit' && h.stir ? ((G.tick >> 1) & 1 ? 1 : -1) : 0;
      F.drawFrame(ctx, e, k, ...at(h.x + jig, e.fy - PH), h.x > G.rw / 2, null);
    }
    if (e.wig) F.drawFrame(ctx, e, e.wig.lie ? 'dk_wig2' : 'dk_wig' + ((e.wig.t >> 3) & 1), ...at(e.wig.x, e.wig.y), e.wig.vx < 0, null);
    for (const q of e.heaps) F.drawFrame(ctx, e, 'dk_heap', ...at(q.x, e.fy), false, null);
    // the glint where each ducat will land
    for (const c of e.coins) if (!c.landed && (c.t > -26 || (G.tick >> 2) & 1)) F.drawFrame(ctx, e, 'dk_glint' + (c.t > -20 ? 1 : 0), ...at(c.x, c.ly), false, null);
    if (e.dropped) for (const d of e.dropped) F.drawFrame(ctx, e, 'dk_stuck', ...at(d.x, e.fy + 22), d.flip, null);
    F.drawAnim(ctx, e, sx, sy);
    for (const c of e.coins) if (c.t >= 0 && !c.landed) F.drawFrame(ctx, e, 'dk_coin' + ((c.t >> 2) & 3), ...at(c.x, c.y), false, null);
    if (e.rivet) F.drawFrame(ctx, e, 'dk_rivet', ...at(e.rivet.x, e.rivet.y), false, null);
    drawBits(ctx, e.bits, e, sx, sy);
    for (const h of e.hounds) if (h.st === 'sit' && h.stir) houndMark(ctx, h, e, cx, cy, G);
  },
}, { atk: (e) => /^(snip|call2?|purse|cross|lunge)$/.test(e.state), reel: (e) => e.state === 'rage', hug: 0.11, hugN: 130 });

// A called hound's tell that no thumb can cover: a gold chevron high over it, out of the touch buttons' corner (in the
// top half of the view, inside the safe insets), pointing down at it; at the view's edge, pointing out, when it is
// beyond. Plain rows of the gold ramp, outlined in ink, bobbing and flashing as the hound stirs.
const INK = '#140d1f';
function houndMark(ctx, h, e, cx, cy, G) {
  const v = G.view || {}, k = v.k || 1, sl = ((G.safe && G.safe.l) || 0) / k + 10, sr = G.ww - ((G.safe && G.safe.r) || 0) / k - 10;
  const top = e.fy - PH - 64 - cy, hx = Math.round(h.x - cx), bob = (G.tick >> 3) & 1, col = (G.tick >> 2) & 1 ? GOLD[3] : GOLD[2];
  const y = Math.round(Math.max(36, Math.min(top - 14, G.wh * 0.4))) + bob * 2;
  const tri = (x, y, s, c, side) => { ctx.fillStyle = c; for (let r = 0; r < s; r++) { const w = (s - r) * 2 - 1; if (side) ctx.fillRect(x + side * r, y - (s - r) + 1, 1, w); else ctx.fillRect(x - (s - r) + 1, y + r, w, 1); } };
  if (hx < sl || hx > sr) { const side = hx < sl ? -1 : 1, x = side < 0 ? Math.round(sl) : Math.round(sr); tri(x - side, y, 9, INK, side); tri(x, y, 7, col, side); return; }
  tri(hx, y - 1, 9, INK, 0); tri(hx, y, 7, col, 0); ctx.fillStyle = INK; ctx.fillRect(hx - 2, y - 14, 4, 10); ctx.fillStyle = col; ctx.fillRect(hx - 1, y - 13, 2, 8);
  // lifted well clear of it: a dashed line down toward the hound
  ctx.fillStyle = GOLD[1]; for (let yy = y + 10; yy < top - 4; yy += 8) ctx.fillRect(hx - 1, yy, 2, 4);
}

// ---------------------------------------------------------------- his garden: the hounds, the ducats, the wig
// the sitting hounds nearest him (he calls the one he can see best), n of them; two in the second phase from both sides
function chooseHounds(e, F, n) {
  const p = F.p, sit = e.hounds.filter((h) => h.st === 'sit').sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x));
  if (n === 1 || sit.length < 2) return sit.slice(0, 1);
  const L = sit.filter((h) => h.x < p.x), R = sit.filter((h) => h.x >= p.x);
  return L.length && R.length ? [L[0], R[0]] : sit.slice(0, 2);
}
// a hound off its plinth at him: it bounds after him three times, then goes to pieces; a blow cuts it down
function leap(e, F, h) {
  const p = F.p, s = F.st(e); h.st = 'gone'; h.t = 0; h.stir = 0; F.debris(h.x, e.fy - PH - 30, 8, LEAF);
  const sh = F.shoot(e, { x: h.x, y: e.fy - PH - 24, r: 16, life: 400, ghost: true, parry: true, dmg: Math.round(s.atk * DMG.hound), bounds: 0, g: 0.3, land: 0,
    think(q) {
      if (q.land > 0) { q.vx = 0; q.vy = 0; q.g = 0; if (--q.land === 0) { if (++q.bounds >= 3) { q.dead = true; return; } hop(q, F.p.x, F.p.y); } return; }
      q.g = 0.3; const feet = q.y + 24;
      if (q.vy > 0) { const f = F.floorAt(q.x, feet - 2, feet + q.vy + 2); if (f !== null) { q.y = f - 24; q.land = 14; F.sfx('thud'); F.spawnFx('dust', q.x, f); F.debris(q.x, f - 6, 3, LEAF); } }
      if (q.x < 3 * T + 10 || q.x > F.G.rw - 3 * T - 10) q.dead = true;
    },
    onEnd(q) { F.sfx('squelch'); F.debris(q.x, q.y, 14, LEAF); F.spawnFx('dust', q.x, q.y + 24); },
    draw(ctx, q, sx, sy) { F.drawFrame(ctx, e, q.land > 0 || q.vy > 1 ? 'dk_hound2' : 'dk_hound1', sx, sy + 24, q.vx < 0 || (q.vx === 0 && F.p.x < q.x), null); } });
  hop(sh, p.x, p.y);
}
// a bound toward (tx, ty): high enough to clear his head if he stands on a ledge, landing about where he is
function hop(q, tx, ty) {
  const feet = q.y + 24, rise = Math.max(70, feet - ty + 60), vy = -Math.sqrt(2 * 0.3 * rise), up = -vy / 0.3, fall = Math.sqrt((2 * Math.max(10, rise - Math.max(0, feet - ty))) / 0.3);
  q.vy = vy; q.vx = Math.max(-4.2, Math.min(4.2, (tx - q.x) / (up + fall)));
}
// a fistful of ducats flung high: each to come down on the ground (or the ledge) about him, its glint showing first
function largesse(e, F, n, lead) {
  const p = F.p, rw = F.G.rw, h = pt(e, F, 'head') || [e.x, e.y - 240];
  F.sfx('swingHeavy'); F.sfx('coin'); burst(e.bits, h[0] + e.face * 40, h[1] - 20, 14, GOLD, { sx: 4, sy: 7 });
  for (let i = 0; i < n; i++) {
    const off = (i - (n - 1) / 2) * 38 + F.rnd(-6, 6), x = Math.max(4 * T, Math.min(rw - 4 * T, p.x + off));
    const ly = F.floorAt(x, Math.min(p.y, e.fy) - 30, e.fy + 4) ?? e.fy;
    e.coins.push({ x, ly, y: ly - 520, t: -(lead + Math.abs(i - (n - 1) / 2) * 5) });
  }
}
function tickWorld(e, F) {
  const s = F.st(e), dmg = Math.round(s.atk * DMG.coin), fall = 36;
  for (const c of e.coins) {
    c.t++; if (c.landed) { c.landed++; continue; }
    if (c.t >= 0) { const k = Math.min(1, c.t / fall); c.y = c.ly - 520 * (1 - k * k); if (!e.dying && zap(F, c.x - 7, c.y - 7, 14, 14, dmg, c.x)) c.hit = true;
      if (c.t >= fall) { c.landed = 1; F.sfx('coin'); burst(e.bits, c.x, c.ly - 2, 4, GOLD, { sx: 3, sy: 2 }); if (!e.dying && !c.hit) zap(F, c.x - 10, c.ly - 20, 20, 20, dmg, c.x); if (Math.random() < 0.4) e.heaps.push({ x: c.x, t: 0 }); } }
  }
  e.coins = e.coins.filter((c) => !c.landed);
  for (const q of e.heaps) q.t++; e.heaps = e.heaps.filter((q) => q.t < 240);
  for (const h of e.hounds) { h.t++; if (h.st === 'gone' && h.t > 360) { h.st = 'grow'; h.t = 0; } else if (h.st === 'grow' && h.t > 360) { h.st = 'sit'; h.t = 0; } }
  if (e.wig && !e.wig.lie) { const w = e.wig; w.t++; w.vy += 0.3; w.x += w.vx; w.y += w.vy; if (w.y >= e.fy) { w.y = e.fy; w.lie = true; F.sfx('thud'); burst(e.bits, w.x, e.fy - 4, 8, POWDER, { sx: 3, sy: 2 }); } }
  if (e.rivet) { const r = e.rivet; r.t++; r.vy += 0.3; r.x += r.vx; r.y += r.vy; if (r.y >= e.fy - 4) { r.y = e.fy - 4; r.vy *= -0.4; r.vx *= 0.6; } if (r.t > 120) e.rivet = null; }
  stepBits(e.bits, e.fy - 1);
}
