// The Sexton of the Vesper Road (art: tools/art/bosses/road.mjs, atlas boss_road). The road's gravedigger, dead and still
// digging. He waits under a fresh mound in the graveyard below the mausoleum, his spade stood in the earth beside it, and
// comes up out of it when Straker walks onto his ground. The first boss fight, for a new hero with 60 life and a
// shortsword: every blow is slow, and it is shown well before it lands.
//   chop    the spade carried up over his head and held there, then driven down blade-first ahead of him. It sticks in
//           the earth and he has to tug it free: step in under it or back off, then hit him while he tugs
//   sweep   he crouches with the spade drawn back low behind him, then scythes it flat along the ground: jump it
//   fling   blade into the earth at his feet, boot on its shoulder, a load of grave heaved at Straker: clods that come
//           down where he stands and either side of him. Move, or strike them out of the air
// At half his life he throws his head back and howls, stands the spade in the ground and rings the grave-bell from his
// belt. The graveyard wakes to it: the road's dead claw up out of the earth near Straker, one at a time (the road's own
// spawn zone, held shut until then). He is quicker after it, and he has a new way in:
//   dive    down into his ground; a hump of earth runs under Straker and stops; the ground shudders; he bursts up out of
//           it spade first. Keep moving when the hump stops
// Dying: he staggers, goes to his knees and the earth takes him back.
const T = 16, LO = 15 * T, HI = 43 * T;                 // his ground on the road, in px (the graveyard, all of it earth)
const EARTH = ['#2a1a14', '#45271a', '#653c22', '#8a5a30'];
const GUARD = { grave: 1, rise: 1, roar: 1, under: 1, tremble: 1 };
const FAST = { walk: 1, chopUp: 1, chopDown: 1, chopBack: 1, sweepUp: 1, sweep: 1, flingDig: 1, fling: 1, sink: 1, erupt: 1 };

const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
const zoneOf = (F) => (F.G.room.zones || []).find((z) => z.x0 === 14 * T && z.y === 16 * T);
function go(e, F, state, cd) { e.state = state; F.anim(e, state, true); e.k = 0; e.fired = 0; if (cd !== undefined) e.cd = cd; }
// a world box -> F.strike's [forward, up, w, h] from his feet
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const segBox = (a, b, pad) => [Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.abs(b[0] - a[0]) + pad * 2, Math.abs(b[1] - a[1]) + pad * 2];
function earth(F, x, y, n, big) { F.spawnFx('dust', x, y, { front: true }); F.debris(x, y - 4, n, EARTH); if (big) F.spawnFx('dust', x + F.rnd(-14, 14), y, { front: false }); }

// his body for blows and for touch: from the crown of his hat to his feet, following the head as he leans
function body(e, F) {
  const h = pt(e, F, 'head'), hp = pt(e, F, 'hip');
  if (!h || !hp) { e.box = [e.x - 15, e.y - 104, 30, 104]; return; }
  const top = Math.min(e.y - 8, h[1] - 20), cx = (h[0] + hp[0]) / 2;
  e.box = [cx - 15, top, 30, e.y - top];
}

// a load of grave earth, thrown to come down at (tx, ty) after n ticks; it tumbles as it flies (8 angles, never rotated)
function clod(e, F, x, y, tx, ty, n, bone) {
  const g = 0.18, vx = (tx - x) / n, vy = (ty - y) / n - 0.5 * g * n, nm = bone ? 'bone_' : 'clod_';
  F.shoot(e, { x, y, vx, vy, g, r: 6, life: 200, dmg: Math.round(F.st(e).atk * 0.7), parry: true, frames: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => nm + i), dur: 3,
    onEnd: (s) => { F.spawnFx('dust', s.x, s.y + 4, { front: true }); F.debris(s.x, s.y, 4, EARTH); } });
}

export default {
  area: 'road', id: 'road', name: 'The Sexton of the Vesper Road',
  hp: 120, atk: 9, def: 0, xp: 60, gold: [4, 8], w: 15, h: 100, armour: true, touch: 0.35, weak: ['holy'],
  field: { room: 'road', x0: 18, x1: 44, x: 31.5, y: 16 },

  init(e, F) { e.state = 'grave'; e.anim = 'rise'; e.gx = e.x; e.face = -1; e.harmless = true; e.k = 0; e.p2 = false; e.diveCd = 0; e.addCd = 0; e.last = []; },

  think(e, F) {
    const p = F.p, sp = e.p2 ? 1.3 : 1, z = zoneOf(F);
    // the road's dead stay under until the bell; after it, one at a time claws up near Straker
    if (z) { if (e.p2 && z.alive < 1 && --e.addCd <= 0) { z.timer = 0; e.addCd = 300; } else z.timer = Math.max(z.timer, 9999); }
    if (e.p2 && FAST[e.state]) e.at += 0.3;
    e.k++; if (e.cd > 0) e.cd--; if (e.diveCd > 0) e.diveCd--;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    switch (e.state) {
      case 'grave': go(e, F, 'rise'); F.sfx('rise'); F.shake(3); earth(F, e.gx, e.y, 8, true); break;
      case 'rise':
        if (first && fr <= 6) { earth(F, e.x + e.face * F.rnd(-20, 20), e.y, 4); F.shake(2); if (fr === 3 || fr === 6) F.sfx('rise'); }
        if (first && fr === 8) { F.sfx('groan'); F.shake(5); }
        if (fin) { e.harmless = false; go(e, F, 'idle', 30); }
        break;
      case 'idle': F.face(e); if (e.cd <= 0) choose(e, F); break;
      case 'walk': {
        F.face(e); const d = Math.abs(F.dx(e)), nx = e.x + e.face * 0.78 * sp;
        if (nx > LO && nx < HI) F.walk(e, 0.78 * sp);
        if ((fr === 0 || fr === 4) && first) F.sfx('step');
        if (d < 96 || e.k > 110 || nx <= LO || nx >= HI) go(e, F, 'idle', e.wantP2 ? 0 : 6);
        break;
      }
      // ---- the chop
      case 'chopUp': if (fin) { go(e, F, 'chopHold'); F.sfx('swingHeavy'); } break;
      case 'chopHold': if (e.k > (e.p2 ? 14 : 28)) go(e, F, 'chopDown'); break;
      case 'chopDown': {
        const h = pt(e, F, 'hand'), t = pt(e, F, 'tip'), dmg = F.st(e).atk;
        if (fr <= 1 && h && t) strikeW(e, F, segBox(h, t, 8), dmg);
        if (fr === 1 && first) { F.sfx('thud'); F.shake(5); earth(F, t ? t[0] : e.x, e.y, 7, true); }
        if (fin) go(e, F, 'chopStuck');
        break;
      }
      case 'chopStuck': if (e.k % 12 === 6) { const t = pt(e, F, 'tip'); if (t) F.debris(t[0], e.y - 2, 2, EARTH); } if (e.k > (e.p2 ? 26 : 46)) { go(e, F, 'chopBack'); F.sfx('step'); } break;
      case 'chopBack': if (first && fr === 0) earth(F, (pt(e, F, 'tip') || [e.x])[0], e.y, 5); if (fin) go(e, F, 'idle', e.p2 ? 20 : 36); break;
      // ---- the sweep
      case 'sweepUp': if (fin) go(e, F, 'sweepHold'); break;
      case 'sweepHold': if (e.k > (e.p2 ? 14 : 26)) { go(e, F, 'sweep'); F.sfx('swingHeavy'); } break;
      case 'sweep':
        if (fr === 0) F.strike(e, [-86, -24, 120, 24], F.st(e).atk);
        if (fr === 1) F.strike(e, [20, -26, 90, 26], F.st(e).atk);
        if (fr === 0 && first) F.debris(e.x + e.face * 40, e.y - 2, 4, EARTH);
        if (fin) go(e, F, 'idle', e.p2 ? 22 : 40);
        break;
      // ---- the fling
      case 'flingDig': if (first && fr >= 1) { const t = pt(e, F, 'tip'); earth(F, t ? t[0] : e.x, e.y, 3); F.sfx('step'); } if (fin) go(e, F, 'fling'); break;
      case 'fling':
        if (fr === 0 && first) F.sfx('swingHeavy');
        if (fr >= 2 && !e.fired) {
          e.fired = 1; const b = pt(e, F, 'blade') || [e.x, e.y - 90], tx = F.clamp(p.x, e.x - 300, e.x + 300);
          const offs = e.p2 ? [-72, -36, 0, 36, 72] : [-40, 0, 44];
          offs.forEach((o, i) => clod(e, F, b[0] + F.rnd(-4, 4), b[1] + F.rnd(-4, 4), tx + o + F.rnd(-6, 6), p.y - 20, 50 + i * 6 + F.irnd(0, 6), e.p2 && i % 2 === 1));
          F.sfx('shot'); F.debris(b[0], b[1], 6, EARTH);
        }
        if (fin) go(e, F, 'idle', e.p2 ? 24 : 44);
        break;
      // ---- half his life: the howl and the bell
      case 'roar': if (first && fr === 1) { F.sfx('groan'); F.sfx('rise'); F.shake(7); F.freeze(4); } if (fin) go(e, F, 'toll'); break;
      case 'toll': {
        const an = F.an(e);
        if (first && an && an.ring && an.ring.includes(fr)) { F.sfx('door'); F.sfx('candle'); F.shake(3); for (let i = 0; i < 3; i++) earth(F, F.clamp(p.x + F.rnd(-160, 160), LO, HI), e.y, 2); }
        if (fin) { e.p2 = true; e.wantP2 = false; e.addCd = 40; e.diveCd = 50; go(e, F, 'idle', 20); }
        break;
      }
      // ---- the dive
      case 'sink': if (first && fr === 2) { F.sfx('rise'); earth(F, e.x, e.y, 8, true); } if (fr >= 2) e.harmless = true; if (fin) { go(e, F, 'under'); e.box = [e.x, -999, 1, 1]; } break;
      case 'under': {
        e.box = [e.x, -999, 1, 1]; const d = p.x - e.x, nx = F.clamp(e.x + Math.sign(d) * Math.min(Math.abs(d), 1.7), LO, HI);
        if (Math.abs(d) > 1) e.face = Math.sign(d); e.x = nx;
        if (e.k % 9 === 0) { F.spawnFx('dust', e.x - e.face * 12, e.y, { front: true }); F.sfx('step'); }
        if (Math.abs(d) < 3 || e.k > 120 || nx <= LO || nx >= HI) { go(e, F, 'tremble'); e.anim = 'sink'; F.sfx('rise'); }
        break;
      }
      case 'tremble':
        e.box = [e.x, -999, 1, 1]; F.shake(1);
        if (e.k % 6 === 0) { F.spawnFx('dust', e.x + F.rnd(-16, 16), e.y, { front: true }); F.debris(e.x, e.y - 2, 2, EARTH); }
        if (e.k > 40) { go(e, F, 'erupt'); e.harmless = false; F.sfx('gore'); F.shake(7); earth(F, e.x, e.y, 14, true); earth(F, e.x - 18, e.y, 4); earth(F, e.x + 18, e.y, 4); }
        break;
      case 'erupt': {
        const dmg = Math.round(F.st(e).atk * 1.2);
        if (fr <= 1) F.strike(e, [-22, -150, 44, 150], dmg);
        else if (fr === 2) { const h = pt(e, F, 'hand'), t = pt(e, F, 'tip'); if (h && t) strikeW(e, F, segBox(h, t, 6), dmg); }
        if (fin) go(e, F, 'idle', 30);
        break;
      }
    }
    if (e.state !== 'under' && e.state !== 'tremble' && e.state !== 'grave') body(e, F);
  },

  hit(e, dmg, a, F) {
    if (GUARD[e.state] || (e.state === 'sink' && F.frame(e) >= 2)) return false;
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    F.anim(e, 'death', true); e.harmless = true; e.lf = -1; F.sfx('groan'); F.shake(8);
    const z = zoneOf(F); if (z) z.timer = 240;
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    if (first && fr === 1) F.sfx('thud');
    if (first && fr === 2) { F.sfx('thud'); F.shake(5); earth(F, e.x + e.face * 14, e.y, 6, true); }
    if (fr >= 5 && fr <= 7 && first) { F.sfx('rise'); F.shake(4); earth(F, e.x + e.face * F.rnd(-10, 30), e.y, 8, true); }
    if (fr === 8 && e.at % 8 === 0) F.debris(e.x + e.face * 30, e.y - 2, 2, EARTH);
    if (F.done(e)) { earth(F, e.x + e.face * 48, e.y, 10, true); earth(F, e.x, e.y, 8, true); F.sfx('thud'); F.shake(4); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    const gx = sx + (e.gx - e.x), still = (n, x, flip = false) => F.drawFrame(ctx, e, n, x, sy, flip, null);
    if (e.asleep || e.state === 'grave') { still('grave', gx); still('spade', sx + e.face * 30, e.face < 0); return; }
    if (e.state === 'under' || e.state === 'tremble') {
      still('grave_open', gx);
      const tr = e.state === 'tremble'; still('furrow_' + (tr ? 2 : (e.t >> 3) & 1), sx + (tr ? ((e.t >> 1) & 1) * 2 - 1 : 0), e.face < 0); return;
    }
    if (e.state !== 'rise') still('grave_open', gx);
    F.drawAnim(ctx, e, sx, sy);
    if (e.state === 'rise') still('grave_open', gx);
    // the eye burns once the bell has rung
    if ((e.p2 || e.state === 'roar' || e.state === 'toll') && !e.dying) {
      const an = F.an(e), q = an && an.pt && an.pt.eye && an.pt.eye[F.frame(e)]; if (!q) return;
      const x = Math.round(sx + e.face * q[0]) - (e.face < 0 ? 1 : 0), y = Math.round(sy + q[1]);
      ctx.fillStyle = '#4cb8b0'; ctx.fillRect(x - 1, y, 4, 1); ctx.fillStyle = (e.t >> 2) & 1 ? '#e8fff4' : '#9ae8d4'; ctx.fillRect(x, y, 2, 1);
    }
  },
};

function choose(e, F) {
  const p = F.p, dx = F.dx(e), d = Math.abs(dx), up = p.y < e.y - 30, r = Math.random();
  if (e.wantP2 && !e.p2) { go(e, F, 'roar'); return; }
  let pick;
  if (e.p2 && e.diveCd <= 0 && d > 50 && r < 0.5) pick = 'sink';
  else if (up) pick = d < 110 && r < 0.4 ? 'chopUp' : 'flingDig';
  else if (d < 64) pick = r < 0.65 ? 'sweepUp' : 'chopUp';
  else if (d < 124) pick = r < 0.6 ? 'chopUp' : 'sweepUp';
  else if (d < 240) pick = r < 0.5 ? 'flingDig' : 'walk';
  else pick = r < 0.35 ? 'flingDig' : 'walk';
  const L = e.last; if (pick !== 'walk' && L.length >= 2 && L[0] === pick && L[1] === pick) pick = pick === 'chopUp' ? 'sweepUp' : 'chopUp';
  if (pick !== 'walk') { L.unshift(pick); L.length = Math.min(L.length, 2); }
  if (pick === 'sink') e.diveCd = 380;
  if (pick === 'walk' && ((e.face < 0 && e.x <= LO + 2) || (e.face > 0 && e.x >= HI - 2))) pick = 'flingDig';
  go(e, F, pick);
}
