// The Gatewarden (art: tools/art/bosses/hall.mjs, atlas boss_hall). The empty suit of gate-armour that kneels on the
// carpet of the Grand Entrance, between the chandeliers, the castle's bell on its tabard, on its tower shield and, in
// bronze, on the end of its flail. Nothing is in it but soulfire. It stands when Straker walks onto the ground floor;
// it fights in the open there, and the hall's own dead stay out of it.
//   the shield   while it waits, walks or winds up, a blow from in front rings off the shield (a jumping blow at the
//                helm goes over it). Behind it, or while it is caught out after a blow, it takes every hit
//   slam         the bell whirled round over the helm (the tell: the whirl itself strikes anyone above it, on a
//                chandelier or in the air), then brought over and down a long stride ahead. The bell lies on the
//                carpet a long moment while it hauls on the chain
//   sweep        it drops low with the bell drawn back along the carpet behind it, then whips it round low in front: jump
//   bash         it sets itself behind the shield, the bell laid behind it, then runs at him: get out of its way
//   THE KNELL    while the bell lies on the carpet before it (after a slam; after the toll) his blade can RING it:
//                the bell hums there (three gold marks over it). The empty suit rings with it: it shudders, the fire
//                is shaken out through the sight, and the armour is on its knee again, dark, as it knelt for a
//                hundred years. The fire hangs bare before it: every blow on the bare fire bites twice as deep, and
//                no shield turns it. Three blows, or a few seconds, and it pours back in and the suit stands
//                (nothing touches it while it shudders or rises)
// At half its life the fire roars up out of the helm, it tears the shield off its arm and HURLS it at him (it turns end
// over end and comes down where he stood: be elsewhere) and takes the flail in both hands. No more guard; it is
// quicker, it slams twice running, and:
//   toll         the haft in both hands, the bell hanging down its back, then over and straight down before it: a
//                surge of soulfire runs along the carpet both ways (jump it). The bell stands a moment where it struck
//   the knell, now   the fire shaken out of it does not hang dazed: it HUNTS. It draws off, sights along a line (the
//                line shows), and flings itself down it, high (duck it, or jump it) and low (jump it) in turn, three
//                times. A blade that meets it in flight strikes it down out of the air (twice as deep, as before);
//                struck three times it flees back into the suit
// Its numbers: hp 190 (160 before the knell gave him blows that bite double), the box 40 wide over the wider plate.
// No stones fall from the vault any more, and the whirl no longer slides it along the carpet.
// Dying: the fire gutters and goes up out of the helm, the helm drops off and rolls, the plate comes down in a heap.
const T = 16, LO = 6 * T, HI = 57 * T;                  // the ground floor, clear of the road door and the great stair
const PLATE = ['#171a2a', '#262c42', '#3a4660', '#566886', '#8094b0'], STONE = ['#201224', '#321c30', '#4a2a3c', '#683f48'];
const GILT = ['#a8721c', '#d9a633', '#f7d868'], SOUL = ['#1e7c86', '#4cb8b0', '#9ae8d4', '#e8fff4'];
const GUARD = { wake: 1, roar: 1, rise: 1, reel: 1 };    // nothing gets through while it stands up, howls, or the fire goes out of it and comes back
const BLOCK = { idle: 1, walk: 1, whirlUp: 1, whirl: 1, brace: 1, charge: 1, sweepUp: 1, sweepHold: 1 };   // the shield is up
const FAST = { walk: 1, whirlUp: 1, whirl: 1, slam: 1, rip: 1, slamBack: 1, sweepUp: 1, sweep: 1, poundUp: 1, pound: 1, rise: 1 };
const HOLLOW = { slack: 1, hollow: 1 };                  // the suit with the fire out of it

const nm = (e, a) => (e.shield ? a : a + '2');           // every clip is keyed twice: with the shield, and without it
const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
const zoneOf = (F) => (F.G.room.zones || []).find((z) => z.x0 === 6 * T && z.y === 27 * T);
function go(e, F, state, cd) { e.state = state; F.anim(e, nm(e, state), true); e.k = 0; e.fired = 0; e.lf = -1; if (cd !== undefined) e.cd = cd; }
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const segBox = (a, b, pad) => [Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.abs(b[0] - a[0]) + pad * 2, Math.abs(b[1] - a[1]) + pad * 2];
const dust = (F, x, y, n, cols = STONE) => { F.spawnFx('dust', x, y, { front: true }); if (n) F.debris(x, y - 4, n, cols); };
// the bell lies on the carpet in these (state, frame)s: it can be rung
const lies = (e, fr) => (e.state === 'slam' && fr >= 3) || e.state === 'slamStuck' || (e.state === 'slamBack' && fr === 0) || (e.state === 'pound' && fr === 2);

function body(e, F) {
  const s = e.soul; if (s) { e.box = [s.x - 12, s.y - 38, 24, 38]; return; }
  const h = pt(e, F, 'helm'), hp = pt(e, F, 'hip');
  if (!h || !hp) { e.box = [e.x - 18, e.y - 140, 36, 140]; return; }
  const top = Math.min(e.y - 10, h[1] - 30), x0 = Math.min(h[0], hp[0]) - 16, x1 = Math.max(h[0], hp[0]) + 16, cx = (x0 + x1) / 2, hw = Math.max(20, (x1 - x0) / 2);   // from the hips to the helm, however far it leans
  e.box = [cx - hw, top, hw * 2, e.y - top];
}
// a surge of soulfire along the carpet from x, going dir
function ripple(e, F, x, dir) {
  F.shoot(e, { x, y: e.y - 1, vx: dir * 2.8, vy: 0, r: 7, life: 150, dmg: Math.round(F.st(e).atk * 0.7), frames: ['wave_0', 'wave_1', 'wave_2'], dur: 4, flip: dir < 0, ghost: true,
    think: (s) => { if (s.x < LO - 20 || s.x > HI + 20) s.dead = true; if (s.t % 12 === 0) F.debris(s.x, s.y - 6, 1, SOUL); } });
}
// the shield, torn off and hurled: it turns end over end and comes down where he stood
function hurl(e, F) {
  const p = F.p, h = pt(e, F, 'sh') || [e.x + e.face * 40, e.y - 96], fy = e.y, n = 44, tx = F.clamp(p.x, LO, HI);
  F.shoot(e, { x: h[0], y: h[1], vx: F.clamp((tx - h[0]) / n, -6.5, 6.5), vy: -3.4, g: 0.25, r: 15, life: 300, ghost: true, dmg: Math.round(F.st(e).atk * 1.1), face: e.face, shield: true,
    think: (s) => { if (s.t % 9 === 1) F.sfx('swing'); if (s.y >= fy - 12 && s.vy > 0) { s.dead = true; e.shx = F.clamp(s.x, LO, HI); e.shf = s.face; F.sfx('thud'); F.sfx('deny'); F.shake(5); dust(F, s.x, fy, 8, PLATE); } },
    draw: (ctx, s, sx, sy) => { const i = Math.floor(s.t / 3) % 8, hw = Math.round(8 + Math.min(1, s.t / n) * 12), gx = Math.round(sx + (tx - s.x)), gy = Math.round(sy + (fy - s.y));
      ctx.fillStyle = '#120a16'; for (let j = 0; j < 3; j++) for (let k = -hw + j * 2; k < hw - j * 2; k++) if (((k + j) & 1) === 0) ctx.fillRect(gx + k, gy - 1 - j, 1, 1);   // where it will come down
      F.drawFrame(ctx, e, 'shieldfly_' + i, sx, sy, s.face < 0, null); } });
}
// the bell rung under it: the fire is shaken out
function knell(e, F, q) {
  F.sfx('toll'); F.sfx('deny'); F.shake(6); F.freeze(6); F.debris(q[0], q[1], 8, GILT); F.spawnFx('spark', q[0], q[1] - 6);
  e.ring = { x: q[0], y: q[1], t: 0 }; e.second = 0; e.harmless = true; go(e, F, 'reel');
}
// the fire by itself. Dazed, it hangs before the kneeling suit; after the roar it hunts
function soulThink(e, F) {
  const s = e.soul, p = F.p, atk = F.st(e).atk; s.t++; s.k++;
  const to = (x, y, k) => { s.x += (x - s.x) * k; s.y += (y - s.y) * k; };
  if (s.hurt > 0) { s.hurt--; s.x = F.clamp(s.x + s.kx, LO, HI); s.kx *= 0.8; }
  if (s.t % 7 === 0) F.debris(s.x, s.y - 30, 1, SOUL);
  switch (s.mode) {
    case 'out': to(s.hx, s.hy, 0.14); if (s.k > 18) { s.mode = e.p2 ? 'aim' : 'hang'; s.k = 0; s.n = 0; } break;
    case 'hang':   // dazed: it hangs and gutters, and can be cut
      to(s.hx, s.hy + Math.sin(s.t * 0.13) * 3, 0.2);
      if (s.hits >= 3 || s.k > 150) { s.mode = 'back'; s.k = 0; }
      break;
    case 'aim': {  // it draws off to his far side or its own, sights along a line and holds
      if (s.k === 1) { s.low = s.n === 1; s.side = Math.sign(s.x - p.x) || -e.face; const ax = F.clamp(p.x + s.side * 120, LO + 10, HI - 10); s.ax = ax; s.ay = e.y - (s.low ? 2 : 38); s.side = Math.sign(ax - p.x) || s.side; }
      to(s.ax, s.ay, 0.16);
      if (s.k === 10) { s.dir = -s.side; s.tx = F.clamp(p.x + s.dir * 110, LO, HI); F.rune(s.ax, s.ay - 18, 20, { to: [s.tx, s.ay - 18] }); F.sfx('cast'); }
      if (s.k > 30) { s.mode = 'dart'; s.k = 0; F.cue('dart'); }
      break;
    }
    case 'dart':   // flung down the line: a blade that meets it strikes it down (the core's own blow on its box)
      s.x += s.dir * 6.4; if (s.k % 3 === 0) F.debris(s.x - s.dir * 14, s.y - 18, 1, SOUL);
      if (!s.hurt) strikeW(e, F, [s.x - 12, s.y - 30, 24, 24], atk);
      if ((s.x - s.tx) * s.dir >= 0 || s.x <= LO || s.x >= HI || s.k > 70) { s.mode = 'rest'; s.k = 0; }
      break;
    case 'rest':   // spent a moment: the opening to cut it
      to(s.x, e.y - 30 + Math.sin(s.t * 0.2) * 2, 0.2);
      if (s.k > 22) { s.n++; s.k = 0; s.mode = s.n >= 3 || s.hits >= 3 ? 'back' : 'aim'; }
      break;
    case 'back': { // it pours back into the helm
      const q = pt(e, F, 'eye') || [e.x, e.y - 70]; to(q[0], q[1] + 20, 0.18);
      if (s.k > 20) { e.soul = null; go(e, F, 'rise'); F.sfx('rise'); F.sfx('cast'); F.shake(3); }
      break;
    }
  }
}

export default {
  area: 'hall', id: 'hall', name: 'The Gatewarden',
  hp: 190, atk: 10, def: 0, xp: 90, gold: [6, 12], w: 20, h: 140, armour: true, touch: 0.4, weak: ['crush', 'storm'], bloodless: true, bits: PLATE,
  field: { room: 'hall', x0: 14, x1: 57, x: 32.5, y: 27 },

  init(e, F) { e.state = 'dormant'; e.anim = 'dormant'; e.face = -1; e.shield = true; e.harmless = true; e.k = 0; e.p2 = false; e.last = []; e.behind = 0; e.block = 0; e.soul = null; e.ring = null; },

  think(e, F) {
    const p = F.p, z = zoneOf(F), atk = F.st(e).atk;
    if (z) z.timer = Math.max(z.timer, 9999);            // the hall's dead keep out of it
    if (e.p2 && FAST[e.state]) e.at += 0.35;
    e.k++; if (e.cd > 0) e.cd--; if (e.block > 0) e.block--; if (e.ring && ++e.ring.t > 15) e.ring = null;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    // it turns to him only once he has been behind it a moment (so getting round it is worth something)
    const turn = () => { const s = Math.sign(p.x - e.x); if (s && s !== e.face) { if (++e.behind > (e.p2 ? 10 : 22)) { e.face = s; e.behind = 0; } } else e.behind = 0; };
    // the knell: his blade on the bell while it lies on the carpet
    if (lies(e, fr)) { const q = pt(e, F, 'fh'), ab = F.atkBox(); if (q && ab && F.overlap(ab, [q[0] - 16, e.y - 36, 32, 36])) { knell(e, F, q); body(e, F); return; } }
    switch (e.state) {
      case 'dormant': go(e, F, 'wake'); F.sfx('rise'); F.shake(3); break;
      case 'wake': if (first && fr === 1) F.sfx('cast'); if (first && fr === 3) { F.sfx('thud'); F.shake(4); dust(F, e.x, e.y, 0); } if (fin) { e.harmless = false; go(e, F, 'idle', 24); } break;
      case 'idle': turn(); if (e.cd <= 0) choose(e, F); break;
      case 'walk': {
        turn(); const d = Math.abs(F.dx(e)), sp = (e.p2 ? 0.81 : 0.6), nx = e.x + e.face * sp;
        if (nx > LO && nx < HI) F.walk(e, sp);
        if (first && (fr === 0 || fr === 4)) { F.sfx('step'); F.shake(1); }
        if (d < 140 || e.k > 120 || nx <= LO || nx >= HI) go(e, F, 'idle', e.wantP2 ? 0 : 4);
        break;
      }
      // ---- the whirl and the slam
      case 'whirlUp': if (fin) go(e, F, 'whirl'); break;
      case 'whirl': {
        turn(); if (e.k % 16 === 1) F.sfx('swing');
        if (e.k > (e.p2 ? 30 : 40)) { go(e, F, 'slam'); F.sfx('swingHeavy'); break; }
        const q = pt(e, F, 'fh'); if (q) strikeW(e, F, [q[0] - 13, q[1] - 12, 26, 24], atk);   // the whirling bell is no place to be
        break;
      }
      case 'rip': if (first && fr === 0) { F.sfx('swingHeavy'); dust(F, e.x + e.face * 120, e.y, 3); } if (fin) { go(e, F, 'slam'); e.second = 1; } break;
      case 'slam': {
        const h = pt(e, F, 'hand'), q = pt(e, F, 'fh'), dmg = Math.round(atk * 1.3);
        if (fr === 1 && h && q) strikeW(e, F, segBox(h, q, 10), dmg);
        if (fr === 2 && q) strikeW(e, F, [q[0] - 24, e.y - 44, 48, 44], dmg);
        if (fr === 2 && first && q) { F.sfx('thud'); F.sfx('door'); F.shake(7); F.freeze(2); dust(F, q[0], e.y, 8); F.debris(q[0], e.y - 6, 4, GILT); }
        if (fin) { if (e.p2 && !e.second) go(e, F, 'rip'); else { e.second = 0; go(e, F, 'slamStuck'); } }
        break;
      }
      case 'slamStuck': if (e.k > (e.p2 ? 34 : 56)) { go(e, F, 'slamBack'); F.sfx('step'); } break;
      case 'slamBack': if (first && fr === 0) dust(F, (pt(e, F, 'fh') || [e.x])[0], e.y, 2); if (fin) go(e, F, 'idle', e.p2 ? 12 : 24); break;
      // ---- the low sweep
      case 'sweepUp': if (fin) go(e, F, 'sweepHold'); break;
      case 'sweepHold': if (e.k > (e.p2 ? 14 : 24)) { go(e, F, 'sweep'); F.sfx('swingHeavy'); } break;
      case 'sweep':
        if (fr === 0) F.strike(e, [-90, -24, 208, 24], atk);
        if (fr === 1) { const h = pt(e, F, 'hand'), q = pt(e, F, 'fh'); if (h && q) strikeW(e, F, segBox(h, q, 8), atk); }
        if (first && fr === 0) dust(F, e.x + e.face * 40, e.y, 3);
        if (fin) go(e, F, 'idle', e.p2 ? 12 : 24);
        break;
      // ---- the shield bash
      case 'brace': if (e.k === 1) F.sfx('candle'); if (e.k > 30) { go(e, F, 'charge'); e.run = 0; F.sfx('dash'); } break;
      case 'charge': {
        const sp = 3.2, nx = e.x + e.face * sp; e.run += sp;
        if (nx > LO && nx < HI && !F.wallAt(nx, e.y, 18, 40)) e.x = nx; else e.run = 999;
        if (first && (fr & 1) === 0) { F.sfx('step'); F.shake(2); dust(F, e.x - e.face * 10, e.y, 0); }
        if (e.run > 150) { go(e, F, 'chargeEnd'); dust(F, e.x + e.face * 26, e.y, 4); F.sfx('step'); break; }
        const s = pt(e, F, 'sh'); if (s && strikeW(e, F, [s[0] - 20, e.y - 118, 40, 118], Math.round(atk * 1.1))) e.run = 999;
        break;
      }
      case 'chargeEnd': if (fin) go(e, F, 'idle', 18); break;
      // ---- half its life: the fire roars and it hurls the shield
      case 'roar':
        if (first && fr === 1) { F.sfx('cast'); F.sfx('groan'); F.shake(6); F.freeze(4); F.debris(e.x, e.y - 150, 8, SOUL); }
        if (first && fr === 3 && e.shield) { hurl(e, F); e.shield = false; F.sfx('swingHeavy'); F.shake(3); }
        if (fin) { e.shield = false; e.p2 = true; e.wantP2 = false; go(e, F, 'idle', 8); }
        break;
      // ---- the toll on the floor
      case 'poundUp': if (fin) go(e, F, 'poundHold'); break;
      case 'poundHold': if (e.k % 8 === 1) F.sfx('candle'); if (e.k > 18) { go(e, F, 'pound'); F.sfx('swingHeavy'); } break;
      case 'pound': {
        const h = pt(e, F, 'hand'), q = pt(e, F, 'fh'), dmg = Math.round(atk * 1.3);
        if (fr === 0 && h && q) strikeW(e, F, segBox(h, q, 10), dmg);
        if (fr === 1 && q) strikeW(e, F, [q[0] - 22, e.y - 46, 44, 46], dmg);
        if (fr === 1 && first && q) { F.sfx('toll'); F.sfx('thud'); F.shake(8); F.freeze(3); dust(F, q[0], e.y, 10); e.ring = { x: q[0], y: e.y - 14, t: 0 }; ripple(e, F, q[0] + 12, 1); ripple(e, F, q[0] - 12, -1); }
        if (fin) go(e, F, 'idle', 16);
        break;
      }
      // ---- the knell: the suit shudders, the fire leaves it, it kneels empty until the fire comes back
      case 'reel':
        if (first && fr === 1) { F.sfx('groan'); F.debris(e.x + e.face * 20, e.y - 120, 6, SOUL); }
        if (fin) { const q = pt(e, F, 'eye') || [e.x, e.y - 110]; e.soul = { x: q[0], y: q[1] + 20, hx: F.clamp(e.x + e.face * 80, LO, HI), hy: e.y - 26, mode: 'out', t: 0, k: 0, hits: 0, hurt: 0, kx: 0, n: 0 }; e.harmless = !e.p2; go(e, F, 'slack'); F.sfx('cast'); }
        break;
      case 'slack': if (first && fr === 2) { F.sfx('thud'); F.shake(4); dust(F, e.x, e.y, 4, PLATE); } if (fin) go(e, F, 'hollow'); break;
      case 'hollow': break;
      case 'rise': if (first && fr === 2) { F.sfx('step'); F.shake(2); } if (fin) { e.harmless = false; go(e, F, 'idle', e.p2 ? 6 : 12); } break;
    }
    if (e.soul) soulThink(e, F);
    body(e, F);
  },

  hit(e, dmg, a, F) {
    const p = F.p, s = e.soul;
    if (GUARD[e.state]) return false;
    if (s) {   // the bare fire: no plate, no shield; every blow bites twice as deep
      if (s.mode === 'back' || s.mode === 'out') return false;
      s.hits++; s.hurt = 10; s.kx = (Math.sign(s.x - p.x) || 1) * 3; F.debris(s.x, s.y - 20, 5, SOUL);
      if (s.mode === 'dart' || s.mode === 'aim') { s.mode = 'rest'; s.k = 0; F.freeze(4); F.shake(3); }
      if (!e.p2 && dmg < e.hpMax && e.hp - dmg * 2 <= 0) e.hp = dmg * 2 + 1;      // it always throws its shield before it falls
      e.hp -= dmg;
      if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
      return true;
    }
    if (HOLLOW[e.state]) return false;
    if (e.shield && BLOCK[e.state] && Math.sign(p.x - e.x) === e.face && p.y > e.y - 46) { e.block = 7; const q = pt(e, F, 'sh'); if (q) F.spawnFx('spark', q[0] + e.face * 14, q[1] - 10); return false; }
    if (!e.p2 && dmg < e.hpMax && e.hp - dmg <= 0) e.hp = dmg + 1;
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    const knelt = HOLLOW[e.state] || !!e.soul, s = e.soul;
    if (e.shield) { e.shield = false; e.shx = F.clamp(e.x + e.face * 46, LO, HI); e.shf = e.face; }
    e.soul = null; e.ring = null; F.anim(e, 'death2', true); e.harmless = true; e.lf = -1; F.sfx('groan'); F.shake(8);
    if (knelt) { const an = F.an(e); if (an) { e.at = an.dur.slice(0, 4).reduce((n, d) => n + d, 0); e.lf = 3; } if (s) { F.spawnFx('burst', s.x, s.y - 18); F.debris(s.x, s.y - 18, 10, SOUL); } }   // already on its knee: the fire dies where it hangs
    for (const q of F.G.foeShots || []) if (q.from === e) { if (q.shield && !q.dead) { e.shx = F.clamp(q.x, LO, HI); e.shf = q.face; } q.dead = true; }   // a shield still in the air comes down where it is
    const z = zoneOf(F); if (z) z.timer = 240;
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    if (first && fr === 1) { F.sfx('thud'); dust(F, e.x + e.face * 58, e.y, 3); }
    if (first && fr === 2) { F.sfx('thud'); F.shake(5); dust(F, e.x, e.y, 4, PLATE); }
    if (first && fr === 4) { const q = pt(e, F, 'eye') || [e.x, e.y - 60]; e.ash = { x: q[0], y: q[1] + 16, t: 0 }; F.sfx('cast'); }   // the fire goes up out of it
    if (first && fr === 5) { const q = pt(e, F, 'helm') || [e.x, e.y - 60]; e.hx = q[0] + e.face * 10; e.hy = q[1] - 10; e.hvx = e.face * 2.2; e.hvy = -1.6; e.hr = 0; F.sfx('hit'); }
    if (first && fr >= 6) { F.sfx('thud'); F.sfx('hit'); F.shake(fr === 6 ? 6 : 3); dust(F, e.x + e.face * (fr - 6) * 14, e.y, 6, PLATE); }
    if (e.ash) { const g = e.ash; g.t++; g.y -= 1.1; if (g.t % 4 === 0) F.debris(g.x, g.y - 20, 1, SOUL); if (g.t > 34) { F.debris(g.x, g.y - 16, 10, SOUL); e.ash = null; } }
    if (e.hx !== undefined) {   // the helm: it drops, bounces once and rolls
      e.hvy += 0.3; e.hy += e.hvy; if (e.hy >= e.y - 13) { e.hy = e.y - 13; if (e.hvy > 1.6) { e.hvy *= -0.4; F.sfx('hit'); } else e.hvy = 0; e.hvx *= 0.965; }
      if (Math.abs(e.hvx) > 0.06) { e.hx = F.clamp(e.hx + e.hvx, LO, HI); e.hr += Math.abs(e.hvx); }
    }
    if (F.done(e)) { for (let i = 0; i < 3; i++) dust(F, e.x + e.face * (i * 24 - 10), e.y, 8, PLATE); F.spawnFx('burst', e.x + e.face * 20, e.y - 16); F.debris(e.x + e.face * 20, e.y - 20, 8, GILT); F.sfx('squelch'); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    const still = (n, x, y, flip = e.face < 0, tint) => F.drawFrame(ctx, e, n, x, y, flip, tint), s = e.soul, t = e.t || 0;
    if (e.shx !== undefined) still('shield_down', sx + (e.shx - e.x), sy, e.shf < 0, null);
    // the suit: with the fire out of it, a blow on the fire does not light the plate
    F.drawAnim(ctx, e, sx, sy, e.anim, s || HOLLOW[e.state] ? null : undefined);
    // a blow has rung off the shield: it flashes
    if (e.shield && e.block > 0) { const an = F.an(e), q = an && an.pt && an.pt.grip && an.pt.grip[F.frame(e)]; if (q) still('shield', sx + e.face * q[0], sy + q[1], e.face < 0, e.block > 3 ? 'hit1' : 'hit2'); }
    // the bell lying on the carpet hums: it can be rung
    if (!e.dying && lies(e, F.frame(e))) { const an = F.an(e), q = an && an.pt && an.pt.fh && an.pt.fh[F.frame(e)]; if (q) { const bx = Math.round(sx + e.face * q[0]), by = Math.round(sy + q[1]) - 22; ctx.fillStyle = (t >> 2) & 1 ? '#f7d868' : '#fff6c4'; for (let i = -1; i <= 1; i++) { const h = 3 + ((t >> 2) + i + 3) % 3 * 2; ctx.fillRect(bx + i * 7, by - h - (i ? 0 : 3), 2, h); } } }
    // the rings of sound off a struck bell
    if (e.ring) { const r = e.ring; still('knell_' + Math.min(2, Math.floor(r.t / 5)), sx + (r.x - e.x), sy + (r.y - e.y), false, null); }
    // the fire out of the suit
    if (s) { const x = sx + (s.x - e.x), y = sy + (s.y - e.y);
      if (s.mode === 'dart') still('dart_' + ((t >> 2) & 1), x, y - 18, s.dir < 0);
      else if (s.mode === 'aim' && s.k > 10 && (t & 2)) still('soul_' + ((t >> 1) & 3), x - (s.dir || 0) * 3, y, s.dir < 0, 'hit1');   // drawn off and bright: about to fly
      else still('soul_' + ((t >> 3) & 3), x, y, (s.dir || e.face) < 0); }
    if (e.ash && (e.ash.t < 22 || (t & 2))) still('soul_' + ((t >> 2) & 3), sx + (e.ash.x - e.x), sy + (e.ash.y - e.y), false, null);   // it gutters as it goes
    if (e.hx !== undefined && e.dying) still('helm_' + (((Math.floor(e.hr / 9) * (e.hvx < 0 || e.face < 0 ? -1 : 1)) % 8 + 8) % 8), sx + (e.hx - e.x), sy + (e.hy - e.y), false, null);
  },
};

function choose(e, F) {
  const p = F.p, d = Math.abs(F.dx(e)), r = Math.random(), up = p.y < e.y - 60;
  if (e.wantP2 && !e.p2) { go(e, F, 'roar'); return; }
  let pick;
  if (up && d < 110) pick = 'whirlUp';                    // overhead, on a chandelier: the whirl reaches him
  else if (d < 86) pick = r < 0.55 ? 'sweepUp' : e.p2 ? 'poundUp' : 'whirlUp';
  else if (d < 180) pick = e.p2 ? (r < 0.45 ? 'whirlUp' : r < 0.8 ? 'poundUp' : 'sweepUp') : (r < 0.5 ? 'whirlUp' : r < 0.8 ? 'brace' : 'sweepUp');
  else if (d < 330) pick = e.p2 ? (r < 0.35 ? 'poundUp' : 'walk') : (r < 0.45 ? 'brace' : 'walk');
  else pick = 'walk';
  const L = e.last; if (pick !== 'walk' && L[0] === pick && L[1] === pick) pick = pick === 'whirlUp' ? 'sweepUp' : 'whirlUp';
  if (pick !== 'walk') { L.unshift(pick); L.length = Math.min(L.length, 2); }
  if (pick === 'walk' && ((e.face < 0 && e.x <= LO + 2) || (e.face > 0 && e.x >= HI - 2))) pick = 'whirlUp';
  go(e, F, pick);
}
