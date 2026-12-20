// The Wardwright, Magister of the Rise, boss of the Mages' Rise in the City State of Phobos (src/phobos.js): the mage
// who keeps the district's wards, and sold them to the Chain Duke (he wears the Duke's ochre sash and the Duke's chain
// of office with its padlock). A towering magister in violet who never touches the ground: he hovers over his glyph
// circle with his ward-stones going round him. Art: tools/art/bosses/magesrise.mjs -> boss_magesrise (the man, his
// hood and mask as their own layer hood_<anim>, the ward fire in two colours); the crown of the Rise: arena_magesrise
// (towers, the observatory, the loggia, and the floating stones that are its ledges).
//   One (masked; the Rise's cold fire):
//     the Seal     the staff swept up and back and held, the far palm turned out (the tell), then brought down to
//                  point: a seal opens on the ground under him (on his ledge if he is up on one), kindles, and breaks
//                  into a column of ward fire. Step off it.
//     the Volley   the staff drawn back while the far hand ranges the stones in a burning arc before him (the tell);
//                  the staff is driven out and the stones go at him one after another. They stick where they land
//                  and he stands unwarded until they come home (the opening).
//     the Lattice  the staff lifted high and held; the stones go up over the yard and let down dotted lines of
//                  light (the tell), then the staff comes down and the lines become beams floor to sky. Stand in a gap.
//     the Repulse  close in: he gathers, head bowed, and the glyphs close in round him (the tell), then he flings his
//                  arms wide and the ward breaks out of him in a ring. Spent after, sagging (the opening).
//   Two (at half his life): he clutches the mask, it cracks, he tears hood and mask away (the burned eye in his brow)
//     and rises higher; the fire goes rune violet, two more stones come up out of his circle. Three seals at once;
//     the lattice's beams walk; the repulse throws fire along the ground both ways (jump it); and the Eye: he lifts
//     higher still and the eye in his brow looks at him along a dotted line (the tell), stops (it flashes: move), and
//     burns down that line.
// A boss module: see the contract at the top of src/bosses/index.js.
import { zap, anchor, frameStart, shock, stepShock, stepBits, drawBits, burst } from './_phobos.js';

const T = 16, AT = 'arena_magesrise';
const DMG = { seal: 1.1, stone: 0.8, beam: 0.9, ring: 1.2, wave: 0.7, eye: 1.0 };
// the ward fire (tools/art/bosses/magesrise.mjs FIRE): the Rise's cold fire, and rune violet once the mask is off
const HUE = { c: ['#0c2c3c', '#145252', '#20806e', '#40b494', '#8ee8c4', '#e4fff0'], r: ['#3c1450', '#3a0e4a', '#7a2a8a', '#c25ac4', '#f0a6ee', '#fff0fc'] };
const BONUS = '#d09ac4';   // the bonus a blow takes while he is unwarded (FOES_BEASTS.violet[6], pale violet)
const SHARD = ['#6f758c', '#9198aa', '#b8bec8', '#dfe1dc'], PORC = ['#8d859b', '#c7bfcb', '#ede7e4'];
const LEDGES = [[6, 5], [-13, 5], [19, 9], [-26, 9]];   // [first column (from the east wall if < 0), rows over the floor]; each seven tiles long

// his stones are out of his ward (stuck in the ground or coming home after the volley): blows bite deeper
const unwarded = (e) => !e.dying && e.stones.some((s) => s.mode === 'stuck' || (s.mode === 'ret' && s.vol));
function go(e, F, state, anim = state) { e.state = state; e.st = 0; e.hitDone = false; F.anim(e, anim, true); }
const ck = (e) => (e.ph === 2 ? 'r' : 'c');
const at = (e, F, i) => e.at === frameStart(F, e, i);
// the ground under a man at x, y (a ledge he stands over, or the floor)
const groundAt = (F, x, y, fy) => { const g = F.floorAt(x, y - 2, fy); return g === null ? fy : g; };

import { lean } from './openings.js';
export default lean({
  area: 'magesrise', id: 'magesrise', name: 'The Wardwright', outdoor: true,
  hp: 400, atk: 8, def: 1, xp: 430, gold: [70, 120], w: 40, h: 240, armour: true, touch: 0,
  weak: ['dark'], resist: ['holy'], immune: [],

  // The crown of the Rise: a terrace under the sky, the loggia across its back with the night through its arches, a
  // tower at either end and the observatory between; the ledges are four ward-stones held floating in the air.
  arena(r, A) {
    const W = A.W, F0 = A.floor, f = (k, x, y, o = {}) => (r.feats || (r.feats = [])).push({ k, x: x * T, y: y * T, atlas: AT, ...o });
    r.cellKind = Array(r.cw).fill('open');   // no castle columns: the terrace stands open under the sky
    for (let x = 0; x < W; x += 16) f('sky', x + 8, F0);
    f('skyline', 20, F0); f('skyline', 60, F0, { flip: true });
    f('tower2', 17, F0); f('tower2', W - 17, F0, { flip: true });
    f('tower', 6, F0); f('tower', W - 6, F0, { flip: true });
    f('observatory', W / 2, F0);
    f('loggia', 20, F0); f('loggia', W - 20, F0, { flip: true });
    for (const [c, up] of LEDGES) {
      const x0 = c < 0 ? W + c : c, y = F0 - up; A.plat(x0, x0 + 6, y);
      for (let x = x0; x <= x0 + 6; x++) r.bm[y * W + x] = 5;   // the room painter leaves these alone: the stone is the ledge
      f('perch', x0 + 3.5, y);
    }
  },

  init(e, F) {
    e.ph = 1; e.cd = 60; e.fy = e.y; e.lift = 0; e.n = 0; e.last = ''; e.repCd = 0; e.face = -1;
    e.seals = []; e.ring = null; e.eye = null; e.mask = null; e.waves = []; e.bits = [];
    e.stones = []; for (let i = 0; i < 4; i++) addStone(e, i, 4);
    e.x0 = 5 * T + 50; e.x1 = F.G.rw - 5 * T - 50;
  },

  // the ward holds while he tears the mask away
  hit(e, dmg, a, F) { if (e.state === 'unmask') return false; if (unwarded(e) && dmg > 0) { const k = Math.ceil(dmg * 0.5); e.hp -= k; F.number(e.x + 14, (e.box ? e.box[1] : e.y - 240) - 22, '+' + k, BONUS); } },
  die(e, F) { e.seals = []; e.ring = null; e.eye = null; e.waves = []; return true; },

  think(e, F) {
    const p = F.p, dx = p.x - e.x, ad = Math.abs(dx), two = e.ph === 2; e.st++;
    if (e.repCd > 0) e.repCd--;
    tick(e, F);
    if (e.ph === 1 && e.state !== 'unmask' && e.hp <= e.hpMax * 0.5 && (e.state === 'idle' || e.state === 'glide' || e.st > 40)) { clearSpells(e); go(e, F, 'unmask'); F.sfx('groan'); }
    switch (e.state) {
      case 'idle': case 'glide': {
        F.face(e);
        const home = e.stones.every((s) => s.mode === 'orbit');
        if (e.cd > 0) e.cd--;
        if (e.cd <= 0 && home && !e.seals.length) {
          const high = p.y < e.fy - 40;
          if (ad < 160 && Math.abs(p.y - e.fy) < 150 && e.repCd <= 0) { e.repCd = 260; e.last = 'repulse'; return go(e, F, 'repulse'); }
          // weighted: after the volley the lattice (the stones are up), after the repulse the seal (he's backed off);
          // never the same twice; in the second part the eye about one time in four
          const w = { seal: e.last === 'repulse' ? 3 : 1, volley: 1, lattice: e.last === 'volley' ? 3 : high && !two ? 0 : 1 };
          if (e.last && w[e.last] !== undefined) w[e.last] = 0;
          const sum = w.seal + w.volley + w.lattice; if (two && e.last !== 'eye') w.eye = sum / 3;
          let r = Math.random() * Object.values(w).reduce((a, b) => a + b, 0), k = 'seal';
          for (const [n, v] of Object.entries(w)) { if (r < v) { k = n; break; } r -= v; }
          e.last = k; e.n++; F.sfx(k === 'eye' ? 'groan' : 'cast'); return go(e, F, k);
        }
        // he keeps his distance: a long reach of the yard from him, gliding, never walking
        const want = Math.max(e.x0, Math.min(e.x1, p.x - Math.sign(dx || 1) * 250)), d = want - e.x;
        if (Math.abs(d) > 24) { e.x += Math.sign(d) * Math.min(Math.abs(d), two ? 1.7 : 1.15); if (e.state !== 'glide') { e.state = 'glide'; F.anim(e, 'glide'); } }
        else if (e.state !== 'idle') { e.state = 'idle'; F.anim(e, 'idle'); }
        break;
      }
      case 'seal': {
        if (at(e, F, 4)) {   // the staff points: the seals open where he is
          F.sfx('tick'); const gx = Math.max(3 * T + 20, Math.min(F.G.rw - 3 * T - 20, p.x)), xs = two ? [gx, gx - 110, gx + 110] : [gx];
          xs.forEach((x, i) => { x = Math.max(3 * T + 20, Math.min(F.G.rw - 3 * T - 20, x)); e.seals.push({ x, y: groundAt(F, x, i ? e.fy - 30 : p.y, e.fy + 2), t: -i * 8, fire: two ? 38 : 36, hit: false }); });
        }
        if (F.done(e)) { go(e, F, 'idle'); e.cd = two ? 36 : 52; }
        break;
      }
      case 'volley': {
        const n = e.stones.length;
        if (e.st === 6) { F.sfx('vial'); e.stones.forEach((s, i) => { s.mode = 'stage'; s.hot = true; s.i = i; s.vol = true; }); }
        if (e.state === 'volley') e.stones.forEach((s, i) => { if (s.mode === 'stage') { s.tx = e.x + e.face * (70 + (i % 3) * 34); s.ty = e.y - e.lift - 250 + Math.floor(i / 3) * 40 + (i % 3) * 18; } });
        const t0 = frameStart(F, e, 3), gap = two ? 7 : 10; e.vt0 = t0; e.vgap = gap;
        for (let i = 0; i < n; i++) if (e.at === t0 + i * gap) {
          const s = e.stones[i], tx = p.x, ty = p.y - 28, d = Math.hypot(tx - s.x, ty - s.y) || 1, sp = two ? 8.5 : 7.5;
          Object.assign(s, { mode: 'fly', vx: ((tx - s.x) / d) * sp, vy: ((ty - s.y) / d) * sp, t: 0, hit: false }); F.sfx('shot');
        }
        if (F.done(e)) { go(e, F, 'idle'); e.cd = two ? 24 : 36; }
        break;
      }
      case 'lattice': {
        if (e.st === 8) {
          const n = e.stones.length, side = Math.sign(e.x - p.x) || 1, offs = two ? [-250, -125, 0, 125, 250, 375 * side] : [-130, 0, 130, 260 * side], top = e.fy - 300;   // low enough to be seen on a phone
          e.sweep = two ? (Math.random() < 0.5 ? -1 : 1) * 1.3 : 0;
          e.stones.forEach((s, i) => Object.assign(s, { mode: 'pil', tx: Math.max(3 * T + 14, Math.min(F.G.rw - 3 * T - 14, p.x + offs[i % offs.length])), ty: top + (i & 1) * 16, t: 0, hot: true }));
          F.sfx('vial');
        }
        const ig = frameStart(F, e, 3);
        if (e.at === ig) { F.sfx('slam'); F.shake(6); for (const s of e.stones) if (s.mode === 'pil') { s.on = 26; s.x = s.tx; s.y = s.ty; } }
        if (F.done(e)) { go(e, F, 'idle'); e.cd = two ? 30 : 44; }
        break;
      }
      case 'repulse': {
        if (at(e, F, 3)) { e.ring = { r: 36, t: 0, hit: false }; F.sfx('slam'); F.shake(8); F.freeze(4); if (two) shock(e.waves, e.x, e.fy, 4, 80, 18); }
        if (F.done(e)) { go(e, F, 'idle'); e.cd = 30; }
        break;
      }
      case 'eye': {
        const br = anchor(e, F, 'brow'); br[1] -= e.lift;
        if (e.st === 18) e.eye = { tx: p.x, ty: p.y - 28, t: 0, lock: 0, on: 0 };
        const E = e.eye;
        if (E) {
          E.t++; E.x = br[0]; E.y = br[1];
          if (E.t < 40) { E.tx += (p.x - E.tx) * 0.12; E.ty += (p.y - 28 - E.ty) * 0.12; }
          else if (E.t === 40) { E.lock = 1; F.sfx('tick'); }
          if (E.t === 62) { E.on = 1; F.sfx('cast'); F.shake(5); const d = Math.hypot(E.tx - E.x, E.ty - E.y) || 1; E.ux = (E.tx - E.x) / d; E.uy = (E.ty - E.y) / d; E.len = reach(F, E.x, E.y, E.ux, E.uy); }
          if (E.on && E.t < 86) { for (let k = 40; k < E.len; k += 14) if (zap(F, E.x + E.ux * k - 10, E.y + E.uy * k - 10, 20, 20, Math.round(F.st(e).atk * DMG.eye), E.x)) break; if (E.t % 4 === 0) F.spawnFx('spark', E.x + E.ux * E.len, E.y + E.uy * E.len); }
          if (E.t >= 86) e.eye = null;
        }
        if (F.done(e)) { e.eye = null; go(e, F, 'idle'); e.cd = 34; }
        break;
      }
      case 'unmask': {
        e.harmless = true;
        if (at(e, F, 2)) { F.sfx('hit'); F.shake(4); }
        if (at(e, F, 3)) {
          const h = anchor(e, F, 'head'); e.mask = { x: h[0] + e.face * 10, y: h[1] - e.lift, vx: -e.face * 1.6, vy: -3.2, down: false };
          e.ph = 2; F.sfx('groan'); F.shake(9); F.freeze(6); burst(e.bits, h[0], h[1] - e.lift, 14, HUE.r, { sx: 5, sy: 4 }); burst(e.bits, h[0], h[1] - e.lift, 6, PORC, { sx: 3, sy: 3 });
          for (let i = e.stones.length; i < 6; i++) { addStone(e, i, 6); const s = e.stones[i]; s.x = e.x + (i & 1 ? 70 : -70); s.y = e.fy; }
          e.stones.forEach((s, i) => { s.k = i; s.n = 6; });
        }
        if (F.done(e)) { e.harmless = false; go(e, F, 'idle'); e.cd = 30; }
        break;
      }
      default: go(e, F, 'idle');
    }
    e.x = Math.max(e.x0, Math.min(e.x1, e.x));
    e.box = [e.x - 44, e.y - e.lift - 250, 88, 238];
  },

  // the ward goes out of him: the stones drop and break, he comes down out of the air onto his knees, onto his face
  dieThink(e, F) {
    e.st = (e.st || 0) + 1;
    if (e.state === 'death' && !e.fell) { e.fell = true; e.state = 'dying'; F.anim(e, 'death', true); e.st = 0; for (const s of e.stones) Object.assign(s, { mode: 'fall', vy: -1 - Math.random() * 2, vx: (Math.random() - 0.5) * 2, hot: false }); F.sfx('groan'); }
    e.lift = Math.max(0, e.lift - 1.5); tickStones(e, F); tickMask(e); stepBits(e.bits, e.fy - 1);
    e.box = [e.x - 50, e.y - 90, 100, 90];
    if (e.st === 44) { F.sfx('thud'); F.shake(6); F.spawnFx('dust', e.x - 30, e.fy); F.spawnFx('dust', e.x + 30, e.fy); }
    if (e.st === 74) { F.sfx('slam'); F.shake(12); F.freeze(6); F.spawnFx('dust', e.x + e.face * 70, e.fy); F.debris(e.x + e.face * 60, e.fy - 6, 12, ['#08060c', '#221c28', '#a8721c']); }
    if (e.state === 'dying' && F.done(e)) e.state = 'death';
  },

  draw(ctx, e, sx, sy, F) {
    const G = F.G, c = ck(e), H = HUE[c], ox = sx - e.x, oy = sy - e.y, dying = !!e.dying, L = e.lift;
    // the glyph circle he hovers over (it gutters out when he falls)
    const bare = unwarded(e), deep = e.ph === 2 && !dying && e.hp <= e.hpMax * 0.25, pulse = deep && (G.tick % 48) < 24;
    if ((!dying && (!bare || (G.tick >> 2) & 1)) || (dying && e.st < 70 && (G.tick >> 1) & 1)) F.drawFrame(ctx, e, `${pulse ? 'gh' : 'gc'}_${c}${(G.tick >> 3) & 3}`, sx, e.fy + oy, false, null);
    if (e.mask && e.mask.down) F.drawFrame(ctx, e, 'mask_down', e.mask.x + ox, e.fy + oy, false, null);
    for (const q of e.seals) if (q.t >= 0 && q.t < q.fire) F.drawFrame(ctx, e, `sc_${c}${q.t < q.fire * 0.4 ? 0 : q.t < q.fire - 10 ? 1 : 2}${(G.tick >> 3) & 1}`, q.x + ox, q.y + oy, false, null);
    // the seal's column marked out before it breaks: the walls of what will burn, rising (above the floor, where a bar can't hide it)
    for (const q of e.seals) if (q.t >= q.fire * 0.4 && q.t < q.fire) { const k = (q.t - q.fire * 0.4) / (q.fire * 0.6), top = q.y - 150 * k, col = q.t > q.fire - 10 && (G.tick >> 1) & 1 ? H[5] : H[3]; for (const dx of [-18, 16]) dots(ctx, q.x + dx + ox, q.y + oy, q.x + dx + ox, top + oy, col, G.tick, 3); }
    // the repulse gathering: glyphs closing in on him
    if (e.state === 'repulse' && e.at < frameStart(F, e, 3)) { const k = e.at / frameStart(F, e, 3); ringPx(ctx, e.x + ox, e.y - L - 130 + oy, 200 - k * 150, k > 0.7 && (G.tick >> 1) & 1 ? H[5] : H[3], 4, (G.tick >> 2) & 1); }
    // the volley's aim: a dotted line from each gathered stone to him, brighter as its turn comes
    if (e.state === 'volley' && e.vt0 !== undefined) for (const s of e.stones) if (s.mode === 'stage' && e.st > 14) { const left = e.vt0 + s.i * e.vgap - e.at, px = F.p.x + ox, py = F.p.y - 28 + oy, hot = left <= 12; dots(ctx, s.x + ox, s.y + oy, px, py, hot && (G.tick >> 1) & 1 ? H[5] : H[3], G.tick, hot ? 3 : 2, H[5]); }
    // the eye's burning runs out from under his brow: laid down behind him, so the head stays over it
    if (e.eye && e.eye.on) { const E = e.eye, x1 = E.x + E.ux * E.len, y1 = E.y + E.uy * E.len; for (const [w, col] of [[16, H[2]], [11, H[3]], [7, H[4]], [3, H[5]]]) bar(ctx, E.x + ox, E.y + oy, x1 + ox, y1 + oy, w + ((G.tick >> 1) & 1) * (w > 10 ? 2 : 0), col); }
    // the stones behind him, the man, his hood and mask, the gem, the stones before him
    for (const s of e.stones) if (s.mode === 'orbit' && !s.front) stone(ctx, e, F, s, ox, oy, c);
    F.drawAnim(ctx, e, sx, sy - L);
    if (e.ph === 1 || e.state === 'unmask') F.drawAnim(ctx, e, sx, sy - L, 'hood_' + e.anim);
    if (!dying || e.st < 30) { const g = anchor(e, F, 'gem'), big = ['seal', 'volley', 'lattice', 'repulse', 'eye'].includes(e.state) ? 2 : 1; F.drawFrame(ctx, e, `gem_${c}${dying || bare ? 0 : big - ((G.tick >> 3) & 1)}`, g[0] + ox, g[1] - L + oy, false, null); }
    for (const s of e.stones) if (!(s.mode === 'orbit' && !s.front)) stone(ctx, e, F, s, ox, oy, c);
    // the seals breaking
    for (const q of e.seals) if (q.t >= q.fire) F.drawFrame(ctx, e, `sf_${c}${Math.min(3, q.t - q.fire < 3 ? 0 : q.t - q.fire < 14 ? 1 + ((G.tick >> 2) & 1) : 3)}`, q.x + ox, q.y + oy, false, null);
    // the lattice: dotted lines (the tell), then beams to the ground
    for (const s of e.stones) if (s.mode === 'pil') {
      const gy = e.fy;
      if (s.on > 0) { for (let y = s.y + 14; y < gy; y += 32) F.drawFrame(ctx, e, `bm_${c}${((y >> 5) + (G.tick >> 2)) & 1}`, s.x + ox, Math.min(y, gy - 32) + oy, false, null); F.drawFrame(ctx, e, `bh_${c}${(G.tick >> 2) & 1}`, s.x + ox, gy + oy, false, null); }
      else if (s.t > 14) { const fl = e.state === 'lattice' && e.at > frameStart(F, e, 3) - 12; dots(ctx, s.x + ox, s.y + 16 + oy, s.x + ox, gy + oy, fl && (G.tick >> 1) & 1 ? H[5] : H[3], G.tick, 3, fl ? H[4] : H[5]); F.drawFrame(ctx, e, `sc_${c}${fl ? 2 : 1}${(G.tick >> 3) & 1}`, s.x + ox, gy + oy, false, null); }
    }
    // the ring breaking out of him
    if (e.ring) { const R = e.ring; ringPx(ctx, e.x + ox, e.y - L - 130 + oy, R.r, H[4], 6, 0); ringPx(ctx, e.x + ox, e.y - L - 130 + oy, R.r - 7, H[5], 3, 0); ringPx(ctx, e.x + ox, e.y - L - 130 + oy, R.r - 15, H[2], 3, 1); }
    for (const w of e.waves) F.drawFrame(ctx, e, `bh_${c}${(w.t >> 2) & 1}`, w.x + ox, w.y + oy, false, null);
    // the eye: its line (tracking, then locked and flashing), then the burning
    if (e.eye) { const E = e.eye;
      if (!E.on) { if (E.lock) bar(ctx, E.x + ox, E.y + oy, E.tx + ox, E.ty + oy, 3, (G.tick >> 1) & 1 ? H[5] : H[3]); else if (E.t >= 30) bar(ctx, E.x + ox, E.y + oy, E.tx + ox, E.ty + oy, 2, H[4]); else dots(ctx, E.x + ox, E.y + oy, E.tx + ox, E.ty + oy, H[3], G.tick, 2, H[5]); }
      else F.drawFrame(ctx, e, `bh_${c}${(G.tick >> 2) & 1}`, E.x + E.ux * E.len + ox, E.y + E.uy * E.len + oy + 6, false, null);
      const ex = Math.round(E.x + ox), ey = Math.round(E.y + oy), big = E.on || (E.lock && (G.tick >> 1) & 1); ctx.fillStyle = H[4]; ctx.fillRect(ex - (big ? 5 : 3), ey - (big ? 5 : 3), big ? 10 : 6, big ? 10 : 6); ctx.fillStyle = H[5]; ctx.fillRect(ex - 2, ey - 2, 4, 4); }
    if (e.mask && !e.mask.down) F.drawFrame(ctx, e, 'mask', e.mask.x + ox, e.mask.y + oy, false, null);
    drawBits(ctx, e.bits, e, sx, sy);
  },
}, { atk: (e) => /^(seal|volley|lattice|repulse|eye)$/.test(e.state), reel: (e) => e.state === 'unmask', hug: 0.10, hugN: 150 });

// ---------------------------------------------------------------- the stones
function addStone(e, i, n) { e.stones.push({ k: i, n, x: e.x, y: e.y - 150, mode: 'orbit', t: 0, hot: false, front: false }); }
function tickStones(e, F) {
  const p = F.p, G = F.G, rw = G.rw, two = e.ph === 2;
  for (const s of e.stones) {
    s.t++;
    switch (s.mode) {
      case 'orbit': case 'ret': {
        const a = G.tick * (two ? 0.035 : 0.025) + (s.k / s.n) * Math.PI * 2, tx = e.x + Math.cos(a) * 124, ty = e.y - e.lift - 150 + Math.sin(a) * 28 + Math.sin(G.tick * 0.05 + s.k) * 6;
        s.front = Math.sin(a) > 0 && Math.abs(s.x - e.x) > 74;   // passing before him they go behind: his shape stays whole
        if (s.mode === 'orbit') { s.x += (tx - s.x) * 0.25; s.y += (ty - s.y) * 0.25; break; }
        // coming home: straight at its place in the ring, faster than the ring turns, so it always arrives
        const d = Math.hypot(tx - s.x, ty - s.y), v = Math.min(d, 6 + d * 0.06);
        if (d <= 12) { s.mode = 'orbit'; s.hot = false; s.vol = false; s.x += (tx - s.x) * 0.25; s.y += (ty - s.y) * 0.25; }   // the last few px eased in, as the ring itself holds them
        else { const w = Math.min(v, d - 10); s.x += ((tx - s.x) / d) * w; s.y += ((ty - s.y) / d) * w; }
        break;
      }
      case 'stage': s.x += (s.tx - s.x) * 0.16; s.y += (s.ty - s.y) * 0.16; break;
      case 'fly': {
        s.x += s.vx; s.y += s.vy;
        if (!s.hit && zap(F, s.x - 12, s.y - 16, 24, 32, Math.round(F.st(e).atk * DMG.stone), s.x - s.vx * 4)) { s.hit = true; s.mode = 'ret'; s.hot = false; F.debris(s.x, s.y, 4, SHARD); }
        else if (F.solid(s.x + s.vx * 2, s.y + s.vy * 2 + 12) || s.y > e.fy - 10) { s.mode = 'stuck'; s.t = 0; s.hot = false; F.sfx('thud'); F.shake(2); F.debris(s.x, s.y + 12, 5, SHARD); F.spawnFx('dust', s.x, s.y + 14); }
        else if (s.x < 2 * T || s.x > rw - 2 * T || s.y < 0 || s.t > 160) s.mode = 'ret';
        break;
      }
      case 'stuck': if (s.t > (two ? 46 : 70)) { s.mode = 'ret'; F.sfx('vial'); } break;
      case 'pil': {
        if (s.on === undefined || s.on <= 0) { s.x += (s.tx - s.x) * 0.12; s.y += (s.ty - s.y) * 0.12; }
        if (s.on > 0) {
          s.on--; if (e.sweep) s.x = Math.max(3 * T, Math.min(rw - 3 * T, s.x + e.sweep));
          if (zap(F, s.x - 11, s.y, 22, e.fy - s.y, Math.round(F.st(e).atk * DMG.beam), s.x)) { /* one hurt is enough: his own mercy frames do the rest */ }
          if (s.on === 0) { s.mode = 'ret'; s.hot = false; s.on = undefined; }
        }
        break;
      }
      case 'fall': {
        s.vy += 0.3; s.x += s.vx; s.y += s.vy;
        if (s.y >= e.fy - 12) { s.mode = 'gone'; F.sfx('thud'); F.shake(3); F.debris(s.x, e.fy - 8, 10, SHARD); burst(e.bits, s.x, e.fy - 8, 6, HUE[ck(e)], { sx: 4, sy: 3 }); }
        break;
      }
    }
  }
}
function stone(ctx, e, F, s, ox, oy, c) {
  if (s.mode === 'gone') return;
  const deep = e.ph === 2 && !e.dying && e.hp <= e.hpMax * 0.25 && (F.G.tick % 48) < 24;   // near his end the stones burn hot, slowly pulsing
  const hot = (s.hot && (s.mode !== 'stage' || e.st > 14 || (F.G.tick >> 2) & 1)) || (deep && s.mode !== 'stuck');
  // the flash just before it goes: its own launch in the volley, the ignition in the lattice
  const soon = (s.mode === 'stage' && e.state === 'volley' && e.vt0 !== undefined && (e.vt0 + s.i * e.vgap) - e.at <= 8 && (e.vt0 + s.i * e.vgap) - e.at >= 0)
    || (s.mode === 'pil' && !(s.on > 0) && e.state === 'lattice' && frameStart(F, e, 3) - e.at <= 8 && frameStart(F, e, 3) - e.at >= 0);
  F.drawFrame(ctx, e, `ws_${c}${hot ? 1 : 0}`, s.x + ox, s.y + oy, false, soon && (F.G.tick >> 1) & 1 ? 'hit1' : null);
}

// ---------------------------------------------------------------- every tick: the stones, the seals, the ring, the mask
function tick(e, F) {
  const two = e.ph === 2;
  // he rises when the mask is off, and higher still when the eye looks
  const want = (two ? 22 : 0) + (e.state === 'eye' && e.at < frameStart(F, e, 3) ? 40 : 0); e.lift += (want - e.lift) * 0.08;
  e.lift = Math.min(e.lift, e.state === 'eye' ? 64 : 40);   // the box's foot never more than ~50 px off the floor: a jump from it always reaches him
  tickStones(e, F);
  for (const q of e.seals) {
    q.t++;
    if (q.t === q.fire) { F.sfx('cast'); F.shake(4); burst(e.bits, q.x, q.y - 4, 8, HUE[ck(e)], { sx: 3, sy: 5 }); }
    if (q.t >= q.fire && q.t < q.fire + 14 && !q.hit && zap(F, q.x - 18, q.y - 150, 36, 150, Math.round(F.st(e).atk * DMG.seal), q.x)) q.hit = true;
  }
  e.seals = e.seals.filter((q) => q.t < q.fire + 26);
  if (e.ring) { const R = e.ring; R.t++; R.r += 12; const cx = e.x, cy = e.y - e.lift - 130, p = F.p;
    if (!R.hit && Math.hypot(p.x - cx, (p.y - 28 - cy) / 0.9) < R.r && zap(F, p.x - 6, p.y - 40, 12, 30, Math.round(F.st(e).atk * DMG.ring), cx)) R.hit = true;
    if (R.r > 220) e.ring = null; }
  stepShock(e.waves, F, Math.round(F.st(e).atk * DMG.wave), e.x, 3 * T, F.G.rw - 3 * T);
  tickMask(e); stepBits(e.bits, e.fy - 1);
}
function tickMask(e) { const m = e.mask; if (!m || m.down) return; m.vy += 0.25; m.x += m.vx; m.y += m.vy; if (m.y >= e.fy - 8) { m.down = true; m.y = e.fy; } }
function clearSpells(e) { e.seals = []; e.ring = null; e.eye = null; for (const s of e.stones) if (s.mode !== 'orbit') { s.mode = 'ret'; s.hot = false; s.on = undefined; } }
// how far a line runs from (x, y) along (ux, uy) before it meets stone or leaves the room
function reach(F, x, y, ux, uy) { for (let k = 0; k < 1500; k += 6) { const px = x + ux * k, py = y + uy * k; if (px < 0 || px > F.G.rw || py < 0 || py > F.G.rh || F.solid(px, py)) return k; } return 1500; }

// ---------------------------------------------------------------- pixels drawn at the angle they run at (never a turned bitmap)
// a dotted line, marching from a to b
function dots(ctx, x0, y0, x1, y1, col, tick, s = 2, alt = col) {
  const d = Math.hypot(x1 - x0, y1 - y0), g = s * 4, n = Math.floor(d / g), ph = Math.floor(tick / g);
  for (let i = 0; i <= n; i++) { const k = (i * g + (tick % g)) / (d || 1); if (k > 1) break; ctx.fillStyle = (i + ph) & 1 ? alt : col; ctx.fillRect(Math.round(x0 + (x1 - x0) * k - s / 2), Math.round(y0 + (y1 - y0) * k - s / 2), s, s); }
}
// a beam w wide from a to b, laid down as square stamps along it
function bar(ctx, x0, y0, x1, y1, w, col) {
  const d = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(d / 3); ctx.fillStyle = col;
  for (let i = 0; i <= n; i++) { const k = i / (n || 1); ctx.fillRect(Math.round(x0 + (x1 - x0) * k - w / 2), Math.round(y0 + (y1 - y0) * k - w / 2), w, w); }
}
// a ring of squares round (cx, cy), r wide, a little flattened; skip: every other one (a broken ring)
function ringPx(ctx, cx, cy, r, col, s, skip) {
  if (r <= 0) return; const n = Math.max(12, Math.floor(r / 2.2)); ctx.fillStyle = col;
  for (let i = 0; i < n; i++) { if (skip && i & 1) continue; const a = (i / n) * Math.PI * 2; ctx.fillRect(Math.round(cx + Math.cos(a) * r - s / 2), Math.round(cy + Math.sin(a) * r * 0.9 - s / 2), s, s); }
}
