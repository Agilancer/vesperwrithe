// The Gatewarden (art: tools/art/bosses/hall.mjs, atlas boss_hall). The empty suit of gate-armour that kneels on the
// carpet of the Grand Entrance, between the chandeliers, the castle's bell on its tabard and on its tower shield. It
// stands when Straker walks onto the ground floor; it fights in the open there, and the hall's own dead stay out of it.
//   the shield   while it waits, walks or winds up, a blow from in front of it rings off the shield (a jumping blow at
//                the helm goes over it). Behind it, or while it is caught out after a blow, it takes every hit
//   slam         the bell-flail whirled round over the helm as it closes in (the tell), then brought over and down ahead
//                of it. The head lies on the carpet a long moment while it hauls the chain back: punish it then
//   sweep        it drops low with the head drawn back along the floor behind it, then whips it round low in front: jump
//   bash         it sets itself behind the shield, far hand forward, then runs at him behind it: get out of its way
// At half its life the soulfire roars up out of the helm and it tears the shield off its arm and flings it down. No more
// guard; it is quicker, it slams twice running, and it has a new blow:
//   toll         the bell-head raised straight up in both hands and driven down on the floor before it: a ripple of
//                soulfire runs along the floor both ways (jump it), and the blow shakes stones loose from the vault
//                (each one shows its shadow on the floor before it falls). Its slams shake them loose too.
// Dying: the soulfire gutters, it goes to its knees, the helm falls off and rolls, the plate comes down in a heap.
const T = 16, LO = 6 * T, HI = 57 * T;                  // the ground floor, clear of the road door and the great stair
const PLATE = ['#171a2a', '#262c42', '#3a4660', '#566886', '#8094b0'], STONE = ['#201224', '#321c30', '#4a2a3c', '#683f48'];
const GUARD = { wake: 1, roar: 1 };                      // nothing gets through while it stands up or howls
const BLOCK = { idle: 1, walk: 1, whirlUp: 1, whirl: 1, brace: 1, charge: 1, sweepUp: 1, sweepHold: 1 };   // the shield is up
const FAST = { walk: 1, whirlUp: 1, slam: 1, rip: 1, slamBack: 1, sweepUp: 1, sweep: 1, chargeEnd: 1, poundUp: 1, pound: 1 };

const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
const zoneOf = (F) => (F.G.room.zones || []).find((z) => z.x0 === 6 * T && z.y === 27 * T);
function go(e, F, state, cd) { e.state = state; F.anim(e, state, true); e.k = 0; e.fired = 0; e.lf = -1; if (cd !== undefined) e.cd = cd; }
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const segBox = (a, b, pad) => [Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.abs(b[0] - a[0]) + pad * 2, Math.abs(b[1] - a[1]) + pad * 2];
const dust = (F, x, y, n, cols = STONE) => { F.spawnFx('dust', x, y, { front: true }); if (n) F.debris(x, y - 4, n, cols); };

function body(e, F) {
  const h = pt(e, F, 'helm'), hp = pt(e, F, 'hip');
  if (!h || !hp) { e.box = [e.x - 18, e.y - 140, 36, 140]; return; }
  const top = Math.min(e.y - 10, h[1] - 26), cx = (h[0] + hp[0]) / 2;
  e.box = [cx - 18, top, 36, e.y - top];
}
// a ripple of soulfire along the floor from x, going dir
function ripple(e, F, x, dir) {
  F.shoot(e, { x, y: e.y - 1, vx: dir * 2.6, vy: 0, r: 7, life: 170, dmg: Math.round(F.st(e).atk * 0.7), frames: ['wave_0', 'wave_1', 'wave_2'], dur: 4, flip: dir < 0,
    think: (s) => { if (s.t % 10 === 0) F.spawnFx('dust', s.x, s.y, { front: false }); } });
}
// a stone shaken out of the vault over x: its shadow on the floor first, then it falls
function stone(e, F, x) {
  const fy = e.y, top = Math.max(40, F.G.cam.y - 10), w = 0;
  F.shoot(e, { x, y: top, vx: 0, vy: 0, g: 0, r: 7, life: 400, ghost: true, tell: 34, fy, dmg: Math.round(F.st(e).atk * 0.8), w,
    think: (s) => { if (s.tell > 0) { s.tell--; s.vy = 0; s.y = top; if (s.tell % 8 === 0) F.debris(s.x, top + 6, 1, STONE); if (!s.tell) { s.g = 0.32; s.ghost = false; } } },
    onEnd: (s) => { if (s.y < fy - 30) return; F.debris(s.x, fy - 4, 6, STONE); F.spawnFx('dust', s.x, fy, { front: true }); F.sfx('thud'); F.shake(2); },
    draw: (ctx, s, sx, sy) => {
      // the shadow grows on the carpet as it comes down: a dither of the hall's darkest red
      const k = s.tell > 0 ? 0.35 + (34 - s.tell) / 34 * 0.3 : 0.65 + Math.min(0.35, (s.y - top) / (fy - top) * 0.35), hw = Math.round(5 + k * 9), fx = Math.round(sx), fyy = Math.round(sy + (fy - s.y));
      ctx.fillStyle = '#120a16'; for (let j = 0; j < 3; j++) for (let i = -hw + j * 2; i < hw - j * 2; i++) if (((i + j) & 1) === 0) ctx.fillRect(fx + i, fyy - 1 - j, 1, 1);
      if (s.tell <= 0) F.drawFrame(ctx, e, 'stone_' + (Math.floor(s.t / 4) % 8), sx, sy, false, null);
    } });
}

export default {
  area: 'hall', id: 'hall', name: 'The Gatewarden',
  hp: 160, atk: 10, def: 0, xp: 90, gold: [6, 12], w: 18, h: 140, armour: true, touch: 0.4, weak: ['crush', 'storm'], bloodless: true,
  field: { room: 'hall', x0: 14, x1: 57, x: 32.5, y: 27 },

  init(e, F) { e.state = 'dormant'; e.anim = 'dormant'; e.face = -1; e.shield = true; e.harmless = true; e.k = 0; e.p2 = false; e.last = []; e.behind = 0; e.block = 0; },

  think(e, F) {
    const p = F.p, z = zoneOf(F), atk = F.st(e).atk;
    if (z) z.timer = Math.max(z.timer, 9999);            // the hall's dead keep out of it
    if (e.p2 && FAST[e.state]) e.at += 0.35;
    e.k++; if (e.cd > 0) e.cd--; if (e.block > 0) e.block--;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    // it turns to him only once he has been behind it a moment (so getting round it is worth something)
    const turn = () => { const s = Math.sign(p.x - e.x); if (s && s !== e.face) { if (++e.behind > (e.p2 ? 10 : 22)) { e.face = s; e.behind = 0; } } else e.behind = 0; };
    switch (e.state) {
      case 'dormant': go(e, F, 'wake'); F.sfx('rise'); F.shake(3); break;
      case 'wake': if (first && fr === 1) F.sfx('cast'); if (first && fr === 3) { F.sfx('thud'); F.shake(4); dust(F, e.x, e.y, 0); } if (fin) { e.harmless = false; go(e, F, 'idle', 30); } break;
      case 'idle': turn(); if (e.cd <= 0) choose(e, F); break;
      case 'walk': {
        turn(); const d = Math.abs(F.dx(e)), sp = (e.p2 ? 0.8 : 0.6), nx = e.x + e.face * sp;
        if (nx > LO && nx < HI) F.walk(e, sp);
        if (first && (fr === 0 || fr === 4)) { F.sfx('step'); F.shake(1); }
        if (d < 130 || e.k > 120 || nx <= LO || nx >= HI) go(e, F, 'idle', e.wantP2 ? 0 : 4);
        break;
      }
      // ---- the whirl and the slam (it closes to slamming distance as it whirls)
      case 'whirlUp': if (fin) go(e, F, 'whirl'); break;
      case 'whirl': {
        turn(); if (e.k % 16 === 1) F.sfx('swing');
        const d = Math.abs(F.dx(e)), want = 112; if (Math.abs(d - want) > 8) { const s = d > want ? e.face : -e.face, nx = e.x + s * 0.7; if (nx > LO && nx < HI && !F.wallAt(nx, e.y, 18, 40)) e.x = nx; }
        if (e.k > (e.p2 ? 30 : 52)) { go(e, F, 'slam'); F.sfx('swingHeavy'); }
        break;
      }
      case 'rip': if (first && fr === 0) { F.sfx('swingHeavy'); dust(F, e.x + e.face * 116, e.y, 3); } if (fin) { go(e, F, 'slam'); e.second = 1; } break;
      case 'slam': {
        const h = pt(e, F, 'hand'), q = pt(e, F, 'fh'), dmg = Math.round(atk * 1.3);
        if (fr === 1 && h && q) strikeW(e, F, segBox(h, q, 10), dmg);
        if (fr === 2 && q) strikeW(e, F, [q[0] - 24, e.y - 44, 48, 44], dmg);
        if (fr === 2 && first && q) { F.sfx('thud'); F.sfx('door'); F.shake(7); dust(F, q[0], e.y, 8); if (e.p2) stone(e, F, F.clamp(p.x + F.rnd(-60, 60), LO, HI)); }
        if (fin) { if (e.p2 && !e.second) go(e, F, 'rip'); else { e.second = 0; go(e, F, 'slamStuck'); } }
        break;
      }
      case 'slamStuck': if (e.k > (e.p2 ? 30 : 54)) { go(e, F, 'slamBack'); F.sfx('step'); } break;
      case 'slamBack': if (first && fr === 0) dust(F, (pt(e, F, 'fh') || [e.x])[0], e.y, 2); if (fin) go(e, F, 'idle', e.p2 ? 16 : 34); break;
      // ---- the low sweep
      case 'sweepUp': if (fin) go(e, F, 'sweepHold'); break;
      case 'sweepHold': if (e.k > (e.p2 ? 12 : 26)) { go(e, F, 'sweep'); F.sfx('swingHeavy'); } break;
      case 'sweep':
        if (fr === 0) F.strike(e, [-84, -22, 214, 22], atk);
        if (fr === 1) { const h = pt(e, F, 'hand'), q = pt(e, F, 'fh'); if (h && q) strikeW(e, F, segBox(h, q, 8), atk); }
        if (fin) go(e, F, 'idle', e.p2 ? 18 : 36);
        break;
      // ---- the shield bash
      case 'brace': if (e.k === 1) F.sfx('candle'); if (e.k > 30) { go(e, F, 'charge'); e.run = 0; F.sfx('dash'); } break;
      case 'charge': {
        const sp = 3.2, nx = e.x + e.face * sp; e.run += sp;
        if (nx > LO && nx < HI && !F.wallAt(nx, e.y, 18, 40)) e.x = nx; else e.run = 999;
        if (first) { F.sfx('step'); F.shake(2); }
        const s = pt(e, F, 'sh'); if (s && strikeW(e, F, [s[0] - 22, e.y - 120, 44, 120], atk)) e.run = 999;
        if (e.run > 120) { go(e, F, 'chargeEnd'); dust(F, e.x + e.face * 20, e.y, 3); }
        break;
      }
      case 'chargeEnd': if (fin) go(e, F, 'idle', 26); break;
      // ---- half its life: the soulfire roars and it throws the shield down
      case 'roar':
        if (first && fr === 1) { F.sfx('cast'); F.sfx('groan'); F.shake(6); F.freeze(4); }
        if (first && fr === 3 && e.shield) { e.shield = false; e.shx = F.clamp(e.x - e.face * 70, LO, HI); F.sfx('thud'); F.sfx('deny'); F.shake(5); dust(F, e.shx, e.y, 8, PLATE); }
        if (fin) { e.p2 = true; e.wantP2 = false; go(e, F, 'idle', 10); }
        break;
      // ---- the toll on the floor
      case 'poundUp': if (fin) go(e, F, 'poundHold'); break;
      case 'poundHold': if (e.k % 8 === 1) F.sfx('candle'); if (e.k > 20) { go(e, F, 'pound'); F.sfx('swingHeavy'); } break;
      case 'pound': {
        const q = pt(e, F, 'fh');
        if (fr <= 1 && q) strikeW(e, F, [q[0] - 22, e.y - 48, 44, 48], Math.round(atk * 1.3));
        if (fr === 1 && first && q) {
          F.sfx('door'); F.sfx('thud'); F.shake(8); F.freeze(3); dust(F, q[0], e.y, 10);
          ripple(e, F, q[0] + 10, 1); ripple(e, F, q[0] - 10, -1);
          for (let i = 0; i < 2; i++) stone(e, F, F.clamp(p.x + (i ? 1 : -1) * F.rnd(30, 90), LO, HI));
        }
        if (fin) go(e, F, 'idle', 24);
        break;
      }
    }
    body(e, F);
  },

  hit(e, dmg, a, F) {
    const p = F.p;
    if (GUARD[e.state]) return false;
    if (e.shield && BLOCK[e.state] && Math.sign(p.x - e.x) === e.face && p.y > e.y - 46) { e.block = 8; const s = pt(e, F, 'sh'); if (s) F.spawnFx('spark', s[0], s[1] - 10); return false; }
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    F.anim(e, 'death', true); e.harmless = true; e.lf = -1; F.sfx('groan'); F.shake(8);
    if (e.shield) { e.shield = false; e.shx = F.clamp(e.x + e.face * 46, LO, HI); }
    const z = zoneOf(F); if (z) z.timer = 240;
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    if (first && fr === 2) { F.sfx('thud'); F.shake(5); dust(F, e.x, e.y, 4, PLATE); }
    if (first && fr === 3) F.sfx('cast');
    if (first && fr === 4) { e.hx = e.x + e.face * 30; e.hvx = e.face * 1.2; F.sfx('hit'); }
    if (first && fr >= 5) { F.sfx('thud'); F.sfx('hit'); F.shake(6); dust(F, e.x + e.face * 20, e.y, 10, PLATE); }
    if (e.hx !== undefined && Math.abs(e.hvx) > 0.05) { e.hx += e.hvx; e.hvx *= 0.96; }
    if (F.done(e)) { for (let i = 0; i < 3; i++) dust(F, e.x + e.face * (i * 24 - 10), e.y, 8, PLATE); F.spawnFx('burst', e.x + e.face * 20, e.y - 16); F.sfx('squelch'); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    const still = (n, x, y, flip = e.face < 0, tint = null) => F.drawFrame(ctx, e, n, x, y, flip, tint);
    if (e.shx !== undefined) still('shield_down', sx + (e.shx - e.x), sy, e.face > 0);
    if (e.shield) {   // on the far arm, behind him; it rings white when a blow glances off it
      const an = F.an(e), q = an && an.pt && an.pt.sh && an.pt.sh[F.frame(e)];
      if (q) still('shield', sx + e.face * q[0], sy + q[1], e.face < 0, e.block > 4 ? 'hit1' : e.block ? 'hit2' : undefined);
    }
    F.drawAnim(ctx, e, sx, sy);
    if (e.hx !== undefined && e.dying) still('helm', sx + (e.hx - e.x), sy, e.hvx < 0);
  },
};

function choose(e, F) {
  const p = F.p, d = Math.abs(F.dx(e)), r = Math.random();
  if (e.wantP2 && !e.p2) { go(e, F, 'roar'); return; }
  let pick;
  if (d < 86) pick = r < 0.6 ? 'sweepUp' : e.p2 ? 'poundUp' : 'whirlUp';
  else if (d < 180) pick = e.p2 ? (r < 0.45 ? 'whirlUp' : r < 0.8 ? 'poundUp' : 'sweepUp') : (r < 0.55 ? 'whirlUp' : r < 0.85 ? 'brace' : 'sweepUp');
  else if (d < 320) pick = e.p2 ? (r < 0.4 ? 'poundUp' : 'walk') : (r < 0.3 ? 'whirlUp' : 'walk');
  else pick = 'walk';
  const L = e.last; if (pick !== 'walk' && L[0] === pick && L[1] === pick) pick = pick === 'whirlUp' ? 'sweepUp' : 'whirlUp';
  if (pick !== 'walk') { L.unshift(pick); L.length = Math.min(L.length, 2); }
  if (pick === 'walk' && ((e.face < 0 && e.x <= LO + 2) || (e.face > 0 && e.x >= HI - 2))) pick = 'whirlUp';
  go(e, F, pick);
}
