// The Hollow Abbess (art: tools/art/bosses/chapel.mjs, atlas boss_chapel). The last abbess of the castle's chapel: a
// black habit with no one in it, two and a half times his height, floating a hand's breadth off the nave floor; a
// porcelain mask with its eyes shut in a white wimple, porcelain hands afloat in the mouths of empty sleeves, a gilt
// crozier with a spiked foot. She floats at prayer until the portcullis falls, then keeps with Straker about the nave.
// THE HABIT IS EMPTY, and what is solid in it is all there is of her: a blow that lands on the mask (later the bell)
// bites half as deep again as one that only parts the cloth.
//   sweep    she comes close, heaves the crozier up over her shoulder in both hands and holds it (the tell), then
//            brings it over and down so that the crook skims the floor before her: jump it
//   wring    the crozier drawn back level across her and held (the tell): then the empty habit winds round on itself
//            and the crook goes flat round the whole of her at a standing man's chest, before her and then behind:
//            crouch or slide under it (a jump is caught)
//   fan      a votive flame kindles in her raised palm (the tell), and she flings a fan of flames at him: stand in a
//            gap between them, or get above or below the fan
//   plunge   she rises into the vault over him with the crozier turned spike-down, hangs there (her shadow on the
//            floor under her is the tell), and drops: be out from under her. The spike stands in the stone and she has
//            to wrench it out: punish her then
// KINDLING (her own): a votive flame that meets his blade is not put out. It leaps onto the steel and rides it for a
// few seconds, and the next blow he lands with it sets the empty wool alight: she burns, sinks to the floor and
// thrashes, beating at the hem with her sleeves, wide open until she has wrung the fire out. (A blow of fire does it
// too.) So her fan is the best opening in the fight for a man who will cut a flame out of it and carry it to her.
// At half her life the mask cracks under her hand and falls, and in the wimple there is only a violet dark with a
// bronze bell hanging in it. She is quicker, her fan is wider, and she has a new call:
//   toll     she bows until the bell swings clear of the hood, and hangs so (the tell); then she throws herself open
//            and it rings twice: two rings of violet motes swell out from her, each with a gap (find the gap, or jump
//            the low side of the ring as it passes), and the lancets shed some of their glass (each shard shows its
//            shadow first). THE BELL RUNG OUT OF TURN (her own): strike the bell while she is bowed and the note is
//            spoiled: no ring goes out, and she folds over the hood and hangs there, helpless, for a long moment
// Dying: the bell's cord parts and it falls out of the hood and rolls away; the dark goes out, and with nothing left
// to hold it up the habit pours down empty on the floor, the crozier across it.
// The arena: the apse of the chapel, a long open floor under the glass, one tribune gallery on its brackets at each
// end (src/areas/chapel.js clears the rest of what arena() lays).
const T = 16, PORC = ['#6e6274', '#a89ea8', '#d8cfd0', '#fbf4ea'], HOLLOW = ['#4a1a5e', '#7a3088', '#b25ab4'], GLASS = ['#24408c', '#3d6cc0', '#9c1830', '#c08a1c', '#c2e2ff'], BRONZE = ['#6b4421', '#b58d3e', '#dcbf6c'],
  WOOL = ['#1a182c', '#28263e', '#3a3854', '#52506c'], FIRE = ['#c83a0c', '#f47a18', '#ffc23c', '#fff3a8'];
const GUARD = { pray: 1, wake: 1, crack: 1 };
const FAST = { drift: 1, sweepUp: 1, sweep: 1, wringUp: 1, wring: 1, fanUp: 1, fan: 1, land: 1, pull: 1, tollUp: 1, toll: 1 };
const OPEN = { burn: 1, smother: 1, reel: 1 };   // helpless: the cloth does not hurt to touch
const HOVER = 14;    // how high her hem floats over what is under her
const LIT = 330;     // how long a caught flame rides his blade

const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
function go(e, F, state, cd) { e.state = state; F.anim(e, state, true); e.k = 0; e.fired = 0; e.lf = -1; e.harmless = !!OPEN[state]; if (cd !== undefined) e.cd = cd; }
const bounds = (F) => [5 * T, F.G.rw - 5 * T];
// the floor or ledge under x, from y down
const ground = (F, x, y) => { const f = F.floorAt(x, y, F.G.rh); return f === null ? F.G.rh - 2 * T : f; };
function shadow(ctx, x, y, hw) { ctx.fillStyle = '#0d0b18'; x = Math.round(x); y = Math.round(y); for (let j = 0; j < 3; j++) for (let i = -hw + j * 2; i < hw - j * 2; i++) if (((i + j) & 1) === 0) ctx.fillRect(x + i, y + j, 1, 1); }   // on the floor's lit top, where it shows
const headBox = (h) => [h[0] - 17, h[1] - 19, 34, 38];

function body(e, F) {
  const h = pt(e, F, 'head'), w = pt(e, F, 'waist');
  if (!h || !w) { e.box = [e.x - 18, e.y - 150, 36, 150]; return; }
  // the trunk under the hood; bowed over, the box reaches out to the hood with her
  const top = Math.min(h[1] - 21, w[1] - 24), x0 = Math.min(h[0], w[0]), x1 = Math.max(h[0], w[0]), pad = Math.max(8, 18 - (x1 - x0) / 2);
  e.box = [x0 - pad, top, x1 - x0 + pad * 2, Math.max(24, e.y - top)];
}
// glide toward (tx, ty), at most m a tick, kept inside the nave
function glide(e, F, tx, ty, m) {
  const [lo, hi] = bounds(F), dx = tx - e.x, dy = ty - e.y, d = Math.hypot(dx, dy);
  if (d > 0.5) { const k = Math.min(1, m / d); e.x = F.clamp(e.x + dx * k, lo, hi); e.y = F.clamp(e.y + dy * k, 2 * T + 170, F.G.rh - 2 * T - 2); }
  return d;
}
// where she wants to float: beside him, at his height
function hoverAt(e, F, dist) { const p = F.p, side = Math.sign(e.x - p.x) || 1; return [p.x + side * dist, ground(F, p.x, p.y - 8) - HOVER]; }
// ease her hem to h over the floor under her (the blows that are measured from the floor need her there)
function settle(e, F, h = HOVER, m = 1.5) { const gy = ground(F, e.x, e.y - 6); e.y += F.clamp(gy - h - e.y, -m, m); return gy; }

// the fan of votive flames from her raised palm, aimed at him. A flame that meets his blade leaps onto it
function fan(e, F) {
  const p = F.p, h = pt(e, F, 'hand2') || [e.x + e.face * 50, e.y - 100], a0 = Math.atan2(p.y - 30 - h[1], p.x - h[0]);
  const n = e.p2 ? 7 : 5, step = e.p2 ? 0.2 : 0.24, sp = e.p2 ? 3.1 : 2.6;
  for (let i = 0; i < n; i++) {
    const a = a0 + (i - (n - 1) / 2) * step, k = ((Math.round((a * 180) / Math.PI / 22.5) % 16) + 16) % 16;
    F.shoot(e, { x: h[0], y: h[1] - 8, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, r: 5, life: 220, dmg: Math.round(F.st(e).atk * 0.7), glow: 14,
      think: (s) => { const ab = F.atkBox(); if (ab && s.t > 2 && F.overlap(ab, [s.x - 8, s.y - 8, 16, 16])) { s.dead = true; e.lit = LIT; e.litAt = [s.x, s.y]; F.sfx('candle'); F.sfx('glint'); F.debris(s.x, s.y, 4, FIRE); F.freeze(3); } },
      draw: (ctx, s, sx, sy) => F.drawFrame(ctx, e, 'flame_' + k, sx, sy, false, null) });
  }
}
// a ring of motes swelling out from the bell, with a gap in it
function ring(e, F, gapAt) {
  const h = pt(e, F, 'head') || [e.x, e.y - 130], n = 24, gap = 4;
  for (let i = 0; i < n; i++) {
    if (((i - gapAt + n) % n) < gap) continue;
    const a = (i / n) * Math.PI * 2;
    F.shoot(e, { x: h[0] + Math.cos(a) * 10, y: h[1] + Math.sin(a) * 10, vx: Math.cos(a) * 1.55, vy: Math.sin(a) * 1.55, r: 4, life: 230, ghost: true, dmg: Math.round(F.st(e).atk * 0.6),
      draw: (ctx, s, sx, sy) => F.drawFrame(ctx, e, 'mote_' + (Math.floor(s.t / 6) % 2), sx, sy, false, null) });
  }
}
// a shard of the lancets' glass over x: its shadow on the floor first, then it falls and breaks
function shard(e, F, x) {
  const top = Math.max(2 * T + 10, F.G.cam.y - 10), fy = ground(F, x, top + 20), i = F.irnd(0, 3);
  F.shoot(e, { x, y: top, vx: 0, vy: 0, g: 0, r: 7, life: 400, ghost: true, tell: 42, dmg: Math.round(F.st(e).atk * 0.6),
    think: (s) => { if (s.tell > 0) { s.tell--; s.vy = 0; s.y = top; if (!s.tell) { s.g = 0.3; F.sfx('candle'); } } else if (s.y >= fy - 6) s.dead = true; },
    onEnd: (s) => { F.debris(s.x, fy - 3, 6, GLASS); F.sfx('hit'); },
    draw: (ctx, s, sx, sy) => { const k = s.tell > 0 ? (42 - s.tell) / 42 : 1; shadow(ctx, sx, sy + (fy - s.y), Math.round(4 + k * 7)); if (s.tell <= 0) F.drawFrame(ctx, e, 'glass_' + ((i + Math.floor(s.t / 4)) % 4), sx, sy, false, null); } });
}
// the wool catches: she burns, and can do nothing but beat at it
function ignite(e, F) {
  e.lit = 0; e.fire = 1; e.near = 0; e.hang = false; go(e, F, 'burn'); F.sfx('hiss'); F.sfx('groan'); F.shake(5); F.freeze(5);
  F.debris(e.x, e.y - 10, 10, FIRE); F.spawnFx('burst', e.x, e.y - 20);
}

export default {
  area: 'chapel', id: 'chapel', name: 'The Hollow Abbess',
  hp: 240, atk: 11, def: 1, xp: 220, gold: [12, 22], w: 18, h: 150, fly: true, armour: true, touch: 0.3, weak: ['holy', 'crush'], resist: ['dark', 'thrust', 'stab'], bloodless: true,
  bits: WOOL,

  arena(r, A) {
    const W = A.W, F0 = A.floor;
    // the galleries: a zigzag of ledges up both walls, four rows apart, the top one well under the vault
    for (let i = 1; F0 - 4 * i >= 7; i++) { const y = F0 - 4 * i, [a, b] = i % 2 ? [5, 11] : [11, 17]; A.plat(a, b, y); A.plat(W - 1 - b, W - 1 - a, y); if (i % 3 === 0) { A.ent('candle', i % 2 ? 7 : 14, y); A.ent('candle', W - 1 - (i % 2 ? 7 : 14), y); } }
    // the nave: the altar in the middle, pews either side, candelabra, saints in niches and lancets high on the wall
    const m = Math.round(W / 2);
    A.feat('feat3', m, F0);
    for (const d of [8, 14, 20]) if (m - d > 20) { A.feat('feat1', m - d, F0); A.feat('feat1', m + d, F0); }
    A.feat('feat2', m - 5, F0); A.feat('feat2', m + 5, F0);
    for (let y = F0 - 14; y > 14; y -= 16) for (const d of [-9, 0, 9]) A.feat(d ? 'feat4' : 'feat0', m + d, y);
    if (A.H > 40) A.feat('feat5', m, 14);
    // lamps and banners from the vault, only over the open middle where no ledge puts a head near them
    for (let x = 22; x <= W - 23; x += 6) A.feat(x % 12 < 6 ? 'hang0' : 'hang1', x, 2);
    for (const x of [m - 3, m + 3]) A.ent('candle', x, F0);
  },

  init(e, F) { e.state = 'pray'; e.anim = 'pray'; e.y -= HOVER; e.face = F.p && F.p.x < e.x ? -1 : 1; e.k = 0; e.p2 = false; e.hollow = false; e.last = []; e.lit = 0; e.fire = 0; e.tollCd = 0; e.flCd = 0; },

  think(e, F) {
    const p = F.p, atk = F.st(e).atk;
    if (e.p2 && FAST[e.state]) e.at += 0.35;
    e.k++; if (e.cd > 0) e.cd--; if (e.lit > 0) e.lit--; if (e.tollCd > 0) e.tollCd--; if (e.flCd > 0) e.flCd--;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    // the fallen mask, dropping to the floor and breaking there
    if (e.lit > 0 && e.k % 6 === 0) F.debris(p.x + p.face * 8, p.y - 36, 1, FIRE);   // sparks off the flame he carries
    const M = e.mask; if (M) { M.vy += 0.22; M.x += M.vx; M.y += M.vy; M.t++; if (M.y >= M.fy - 8) { F.debris(M.x, M.fy - 4, 10, PORC); F.sfx('hit'); F.sfx('candle'); e.mask = null; } }
    // struck at rest: the hood snaps back (her timers run on)
    if (e.flinch) { e.flinch = false; if (e.state === 'hover' || e.state === 'drift') { e.back = e.state; go(e, F, 'flinch'); } }
    switch (e.state) {
      case 'pray': F.face(e); go(e, F, 'wake'); F.sfx('candle'); break;
      case 'wake': if (first && fr === 1) { F.sfx('groan'); F.shake(3); } if (fin) go(e, F, 'hover', 30); break;
      case 'flinch': if (fin) { const b = e.back || 'hover'; go(e, F, b === 'drift' && e.near ? 'drift' : 'hover'); } break;
      case 'hover': {
        F.face(e); const [tx, ty] = hoverAt(e, F, 120); glide(e, F, tx, ty, e.p2 ? 0.9 : 0.6);
        if (e.cd <= 0) choose(e, F);
        break;
      }
      case 'drift': {   // closing in for the sweep or the wring
        F.face(e); const [tx, ty] = hoverAt(e, F, e.near === 'wring' ? 78 : 92), d = glide(e, F, tx, ty, e.p2 ? 2.3 : 1.7);
        if (d < 6 || e.k > 100) { const mv = e.near || 'sweep'; e.near = 0; F.face(e); go(e, F, mv + 'Up'); }
        break;
      }
      // ---- the sweep along the floor
      case 'sweepUp': e.fy = settle(e, F, HOVER, 4); if (fin) go(e, F, 'sweepHold'); break;
      case 'sweepHold': e.fy = settle(e, F, HOVER, 3); if (e.k > (e.p2 ? 13 : 24)) { go(e, F, 'sweep'); F.sfx('swingHeavy'); } break;
      case 'sweep':
        if (fr === 1) F.strike(e, [38, e.fy - 22 - e.y, 114, 24], Math.round(atk * 1.1));
        if (first && fr === 1) { const c = pt(e, F, 'crook'); if (c) { F.spawnFx('dust', c[0], e.fy, { front: true }); F.debris(c[0], e.fy - 3, 4, ['#3a3650', '#5a5670']); } F.sfx('thud'); F.shake(4); }
        if (fin) go(e, F, 'hover', e.p2 ? 16 : 26);
        break;
      // ---- the wring: flat round her at a standing man's chest, before her and then behind
      case 'wringUp': e.fy = settle(e, F, HOVER, 4); if (fin) go(e, F, 'wringHold'); break;
      case 'wringHold': e.fy = settle(e, F, HOVER, 3); if (e.k > (e.p2 ? 13 : 24)) { go(e, F, 'wring'); F.sfx('swingHeavy'); } break;
      case 'wring':
        if (fr === 0) F.strike(e, [22, e.fy - 64 - e.y, 128, 26], atk);
        if (fr === 1) F.strike(e, [-150, e.fy - 64 - e.y, 128, 26], atk);
        if (first && fr === 1) F.sfx('swing');
        if (fin) go(e, F, 'hover', e.p2 ? 18 : 28);
        break;
      // ---- the fan of flames
      case 'fanUp': if (first && fr === 1) F.sfx('candle'); if (fin) go(e, F, 'fan'); break;
      case 'fan': if (fr >= 1 && !e.fired) { e.fired = 1; fan(e, F); F.sfx('cast'); } if (fin) go(e, F, 'hover', e.p2 ? 22 : 32); break;
      // ---- the plunge
      case 'rise': {
        const gy = ground(F, p.x, p.y - 8), d = glide(e, F, p.x - e.face * 30, Math.max(2 * T + 170, gy - Math.min(130, F.G.wh * 0.4)), e.p2 ? 3.4 : 2.6);
        if (e.k % 14 === 1) F.sfx('swing');
        if (d < 4 || e.k > 70) { go(e, F, 'hang'); e.landY = ground(F, e.x, Math.max(e.y + 4, p.y - 40)); }   // his floor (she drops through any ledge over him)
        break;
      }
      case 'hang': if (e.k > (e.p2 ? 18 : 28)) { go(e, F, 'plunge'); F.sfx('swingHeavy'); e.vy = 3; F.trail(e, 30); } break;
      case 'plunge': {
        e.vy = Math.min(9, e.vy + 0.6); e.y += e.vy;
        F.strike(e, [6, -64, 46, 84], Math.round(atk * 1.3));
        if (e.y >= e.landY - 2) { e.y = e.landY - 2; go(e, F, 'land'); F.sfx('thud'); F.sfx('door'); F.shake(7); F.spawnFx('dust', e.x + e.face * 30, e.landY, { front: true }); F.debris(e.x + e.face * 30, e.landY - 2, 8, ['#3a3650', '#5a5670']); }
        break;
      }
      case 'land': if (fin) go(e, F, 'stuck'); break;
      case 'stuck': if (e.k > (e.p2 ? 20 : 34)) { go(e, F, 'pull'); F.sfx('step'); } break;
      case 'pull': if (e.k < 10) e.y -= 1.2; if (fin) go(e, F, 'hover', e.p2 ? 14 : 24); break;
      // ---- alight
      case 'burn': {
        const gy = ground(F, e.x, e.y - 6); e.y += F.clamp(gy - 3 - e.y, -1, 4);
        if (e.k % 10 === 0) { const d = Math.max(1, Math.round(e.hpMax * 0.006)); e.hp = Math.max(1, e.hp - d); F.number(e.x + F.rnd(-10, 10), e.y - 120, d, '#ffb35a', false); if (!e.p2 && e.hp <= e.hpMax / 2) e.wantP2 = true; }
        if (e.k % 5 === 0) F.debris(e.x + F.rnd(-26, 26), e.y - F.rnd(0, 50), 1, FIRE);
        if (e.k % 16 === 2) F.sfx('hiss');
        if (e.k > (e.p2 ? 64 : 84)) { go(e, F, 'smother'); F.sfx('hiss'); }
        break;
      }
      case 'smother': if (e.k > 6) e.fire = 0; if (e.k > 8 && e.k < 20) e.y -= 0.9; if (fin) go(e, F, 'hover', 10); break;
      // ---- half her life: the mask cracks and falls
      case 'crack':
        if (first && fr === 0) { F.sfx('hit'); F.shake(3); const h = pt(e, F, 'head'); if (h) F.debris(h[0] + e.face * 10, h[1], 3, PORC); }
        if (first && fr === 2) {
          const h = pt(e, F, 'head') || [e.x, e.y - 130], fy = ground(F, h[0], h[1]);
          F.sfx('gore'); F.sfx('door'); F.shake(6); F.freeze(6); F.debris(h[0] + e.face * 10, h[1] + 6, 6, PORC);
          e.hollow = true; e.mask = { x: h[0] + e.face * 12, y: h[1] + 4, vx: e.face * 0.9, vy: -1.8, fy, flip: e.face < 0, t: 0 };
        }
        if (first && fr === 3) F.sfx('toll');
        if (fin) { e.wantP2 = false; go(e, F, 'tollUp'); }
        break;
      // ---- the toll (hollow only)
      case 'tollUp': settle(e, F, 5, 1.2); if (first && fr === 1) F.sfx('creak'); if (fin) go(e, F, 'tollHold'); break;
      case 'tollHold': settle(e, F, 5, 1.2); if (e.k % 10 === 1) F.sfx('tick'); if (e.k > 26) { go(e, F, 'toll'); F.sfx('swingHeavy'); } break;
      case 'toll':
        if (e.k < 9) e.y -= 1;
        if (first && (fr === 1 || fr === 3)) {   // the gap faces him on the first ring, and a little above or below him on the second
          const h = pt(e, F, 'head') || [e.x, e.y - 130], g = Math.atan2(p.y - 28 - h[1], p.x - h[0]), base = (g / (Math.PI * 2)) * 24, off = fr === 1 ? F.irnd(-1, 1) : (Math.random() < 0.5 ? -2 : 2);
          ring(e, F, ((Math.round(base - 1.5 + off) % 24) + 24) % 24); F.sfx('toll'); F.sfx('door'); F.shake(3);
          if (fr === 1) { const n = F.irnd(2, 3); for (let i = 0; i < n; i++) shard(e, F, F.clamp(p.x + (i - (n - 1) / 2) * 60 + F.rnd(-14, 14), ...bounds(F))); }
        }
        if (fin) { e.tollCd = 260; go(e, F, 'hover', 26); }
        break;
      case 'reel': {   // the note spoiled
        const gy = ground(F, e.x, e.y - 6); e.y += F.clamp(gy - 4 - e.y, -1, 3);
        if (first && fr === 1) { F.sfx('clang'); F.shake(3); }
        if (e.k % 9 === 4 && fr < 3) F.debris(e.x + e.face * 60, e.y - 70, 1, HOLLOW);
        if (fin) { e.tollCd = 200; go(e, F, 'hover', 12); }
        break;
      }
    }
    body(e, F);
  },

  hit(e, dmg, a, F) {
    if (GUARD[e.state]) return false;
    const ab = F.atkBox(), h = pt(e, F, 'head'), solid = !!(ab && h && F.overlap(ab, headBox(h)));
    if (solid) {   // on the mask, or on the bell: half as deep again
      e.hp -= Math.round(dmg * 0.5);
      if (e.hollow) { F.sfx('clang'); F.debris(h[0], h[1], 2, BRONZE); } else { F.sfx('coin'); F.debris(h[0] + e.face * 8, h[1], 2, PORC); }
      if (e.state === 'tollUp' || e.state === 'tollHold') { go(e, F, 'reel'); F.sfx('toll'); F.sfx('deny'); F.shake(6); F.freeze(6); F.debris(h[0], h[1], 8, HOLLOW); }
    }
    // his blade carries her flame (or the blow is fire): the wool catches
    if (!OPEN[e.state] && ((e.lit > 0 && ab) || a.el === 'fire')) ignite(e, F);
    else if (!e.flCd && (e.state === 'hover' || e.state === 'drift')) { e.flinch = true; e.flCd = 50; }
    if (!e.p2 && e.hp - dmg <= 0) e.hp = dmg + 1;              // the mask always falls before she does
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    F.anim(e, 'death', true); e.state = 'death'; e.harmless = true; e.lf = -1; e.fire = 0; e.lit = 0; e.mask = null; e.hollow = true; F.sfx('toll'); F.sfx('groan'); F.shake(6);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    e.landY = ground(F, e.x, e.y - 4);
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    if (fr >= 1) e.y += F.clamp(e.landY - 1 - e.y, -2, 4);   // it comes down as it comes apart, and the heap lies on the floor
    if (first && fr === 1) {   // the cord parts: the bell falls out of the hood
      const h = pt(e, F, 'head') || [e.x, e.y - 130]; e.bell = { x: h[0] + e.face * 8, y: h[1] + 6, vx: e.face * 1.3, vy: -1.2, a: 0, t: 0 }; F.sfx('clank'); F.debris(h[0], h[1], 5, HOLLOW);
    }
    if (first && fr === 2) { F.sfx('hit'); for (const n of ['hand', 'hand2']) { const q = pt(e, F, n); if (q) F.debris(q[0], q[1], 5, PORC); } }   // the hands, with nothing to hold them, fall and break
    if (first && fr === 3) F.sfx('door');
    if (first && fr === 5) { F.sfx('thud'); F.shake(4); F.spawnFx('dust', e.x - 20, e.landY, { front: true }); F.spawnFx('dust', e.x + 24, e.landY, { front: true }); F.sfx('clank'); }
    const B = e.bell; if (B) { B.t++; if (!B.rest) { B.vy += 0.42; B.x += B.vx; B.y += B.vy; B.a += B.vx * 0.2; if (B.y >= e.landY - 7) { B.y = e.landY - 7; if (B.vy > 1.6) { B.vy *= -0.42; F.sfx('clang'); } else { B.vy = 0; B.vx *= 0.95; if (Math.abs(B.vx) < 0.12) B.rest = true; } } } }
    if (F.done(e)) { F.spawnFx('burst_big', e.x, e.y - 14); F.debris(e.x, e.y - 12, 12, HOLLOW); F.debris(e.x, e.y - 8, 8, WOOL); F.sfx('cast'); F.shake(6); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    // the shadow on the floor under her (the plunge's tell)
    if (e.state === 'hang' || e.state === 'plunge') shadow(ctx, sx + e.face * 30, sy + (e.landY - e.y), e.state === 'hang' ? 10 + Math.min(10, e.k >> 1) : 20);
    if (e.mask) F.drawFrame(ctx, e, 'mask_' + ((e.mask.t >> 3) & 3), sx + (e.mask.x - e.x), sy + (e.mask.y - e.y), e.mask.flip, null);
    F.drawAnim(ctx, e, sx, sy);
    // the mask gone: the dark in the wimple and the bell at its swing, laid over the same frame
    if (e.hollow) { const an = F.an(e); if (an && an.k) F.drawFrame(ctx, e, an.frames[F.frame(e)] + 'k', sx, sy); }
    if (e.bell) F.drawFrame(ctx, e, 'bell_' + (((Math.round(e.bell.a) % 8) + 8) % 8), sx + (e.bell.x - e.x), sy + (e.bell.y - e.y), false, null);
    // her flame, riding his blade
    if (e.lit > 0 && !e.dying && (e.lit > 60 || (e.lit >> 2) & 1)) {
      const p = F.p, ab = F.atkBox(), k = (e.lit >> 2) % 3, x = ab ? (p.face > 0 ? ab[0] + ab[2] - 5 : ab[0] + 5) : p.x + p.face * 10, y = ab ? ab[1] + ab[3] * 0.45 : p.y - 36;
      F.drawFrame(ctx, e, 'votive_' + k, sx + (x - e.x), sy + (y - e.y), false, null);
      if (ab) F.drawFrame(ctx, e, 'votive_' + ((k + 1) % 3), sx + (x - p.face * 11 - e.x), sy + (y + 3 - e.y), false, null);
    }
  },
};

function choose(e, F) {
  const p = F.p, d = Math.abs(F.dx(e)), r = Math.random();
  if (e.wantP2 && !e.p2) { e.p2 = true; go(e, F, 'crack'); return; }
  let pick;
  if (d < 140) pick = r < 0.3 ? 'sweep' : r < 0.58 ? 'wring' : r < 0.8 ? 'rise' : 'fanUp';
  else if (d < 270) pick = r < 0.4 ? 'fanUp' : r < 0.64 ? 'rise' : r < 0.83 ? 'sweep' : 'wring';
  else pick = r < 0.55 ? 'fanUp' : 'rise';
  if (p.y < e.y - 60 && pick !== 'fanUp') pick = 'rise';       // he is up on a gallery: she comes over him
  if (e.p2 && e.tollCd <= 0 && Math.random() < 0.6) pick = 'tollUp';
  const L = e.last; if (L[0] === pick && (L[1] === pick || pick === 'tollUp')) pick = pick === 'rise' ? 'fanUp' : 'rise';
  L.unshift(pick); L.length = Math.min(L.length, 2);
  if (pick === 'sweep' || pick === 'wring') { e.near = pick; go(e, F, 'drift'); return; }
  go(e, F, pick);
}
