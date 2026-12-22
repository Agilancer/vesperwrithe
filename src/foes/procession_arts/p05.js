// The Iron Auctioneer (Black Procession 5, the Chainmarket): the moves he adds and what hangs on him. A pure module:
// nothing is imported (the castle builder reads the roster in node); every hook is handed F and the family's helpers X.
//   sold    the gavel on the block: a shock runs along the floor from it (jump it)
//   lot     the front cage thrown on its chain: it bursts where it lands and looses what was in it (a pale thing
//           that follows him until it is struck), then he hauls the cage home hand over hand (the `reel` clip): his
//           back is open all that while
//   ward    his guard: he hauls a cage in before him; a blow from the front rings on the bars and is answered with
//           the gavel. Strike him from behind, or bait the answer and punish it
//   bid     (the roster's) raises the price: the first bid calls one weight down, the second two, the third three
//   scales  (the roster's) weighs him: a hit throws him up and back
const OCHRE = ['#52280c', '#7e4414', '#a8661e', '#cc8e34', '#ecbe62'], RED = ['#480a1c', '#76122a', '#a41f30', '#cc3c3c', '#ec7058'];
const PARCH = ['#5e4c56', '#8a7a74', '#b6a68e', '#dcd0ae', '#f4ecd0'], INKED = ['#1f1628', '#3a2c3c', '#5e4c56', '#8a7a74', '#b6a68e'];
const CHAIN = ['#141828', '#232a40', '#3a4560', '#5d6c88', '#93a3b8'], LINK = ['#232a40', '#3a4560', '#5d6c88', '#93a3b8', '#c3d1e4'];
const BRASS = ['#3a2216', '#6a4418', '#a07024', '#d0a038', '#f4d470'];
const CAGE = ['p05_cage0', 'p05_cage1', 'p05_cage2', 'p05_cage3'], WISP = ['p05_wisp0', 'p05_wisp1', 'p05_wisp2'], SHOCK = ['p05_shock0', 'p05_shock1', 'p05_shock2'];
// the bill of sale: lines of a clerk's hand down it
const WRIT = [3, 6, 9, 12, 15, 18].flatMap((d, i) => (i & 1 ? [[d, 1, 1], [d, 2, 1]] : [[d, 1, 1], [d, 2, 1], [d, 3, 1]]));
const free = (e) => e.action === 'idle' || e.action === 'march';
const hookOf = (e, F) => { const an = F.an(e), h = an && an.cl && an.cl.hookF && an.cl.hookF[Math.min(F.frame(e), an.cl.hookF.length - 1)]; return h || [44, -62]; };

// the lot goes out on its chain: thrown to where he stands, it bursts on the floor, lies open, and is hauled home
function throwLot(e, F, x, y, X) {
  const p = F.p, T = 30, g = 0.2, tx = F.clamp(p.x + (p.vx || 0) * 10, e.x - 210, e.x + 210), vx = (tx - x) / T, vy = (e.y - 12 - y - 0.5 * g * T * T) / T;
  F.sfx('chainrun');
  e.lot = X.shoot(e, F, x, y, vx, vy, { frames: CAGE, dur: 3, g, r: 8, life: 400, parry: false, ghost: true, pierce: true, ph: 0,
    think(s) {
      if (e.dead || e.dying || s.t > 230) { s.dead = true; return; }
      if (s.ph === 0) {
        const fl = F.floorAt(s.x, s.y - 6, s.y + 12 + Math.max(0, s.vy)), wall = F.solid(s.x + s.vx * 2, s.y);
        if (wall) s.vx = 0;
        if (fl == null && s.t < 120) return;
        s.ph = 1; s.at = s.t; s.stuck = 9999; s.vx = s.vy = 0; s.g = 0; if (fl != null) s.y = fl - 1;
        F.sfx('clang'); F.shake(3); F.spawnFx('dust', s.x, s.y); F.debris(s.x, s.y - 10, 6, ['#232a40', '#5d6c88', '#d0a038', '#b6f8e0']);
        // what was in it gets out: it rises over the wreck (harmless while it does), then comes for him
        X.shoot(e, F, s.x, s.y - 14, 0, 0, { frames: WISP, dur: 4, r: 5, life: 190, ghost: true, parry: true, glow: 26, stuck: 22,
          think(w) {
            if (w.stuck) { w.y -= 1.1; w.flip = F.p.x < w.x; if (w.stuck <= 2) { w.stuck = 0; const v = F.leadAim(w.x, w.y, 1.7, 0.2, 30); w.vx = v[0]; w.vy = v[1]; w.home = 0.05; F.sfx('squeal'); } return; }
            w.flip = w.vx < 0;
          } });
        return;
      }
      const reel = e.action === 'reel' ? F.frame(e) : -1;
      if (s.ph === 1 && (reel >= 1 || s.t - s.at > 80)) { s.ph = 2; F.sfx('chainrun'); }
      if (s.ph === 2) {   // dragged home along the floor and up to its hook, there as the haul's last heave ends
        if (reel >= 6 || reel < 0) { s.dead = true; return; }
        const h = hookOf(e, F), dx = e.x + e.face * h[0] - s.x, dy = e.y + h[1] + 32 - s.y, d = Math.hypot(dx, dy), v = Math.min(d, Math.max(3, d / Math.max(1, 29 - (e.at || 0))));
        if (d > 0.5) { s.x += (dx / d) * v; s.y += (dy / d) * v; }
      }
    },
    draw(ctx, s, sx, sy) { F.drawFrame(ctx, e, s.ph ? 'p05_open' : CAGE[(s.t >> 2) & 3], sx, sy + (s.ph ? 1 : 0), s.ph ? e.face < 0 : s.vx < 0, null); },
    onEnd(s) { if (e.lot === s) e.lot = null; } });
}

export default {
  n: 5,
  drill: ['sold', 'lot'],
  ranged: ['sold', 'lot'],
  range: { sold: 150, lot: 200 },
  impacts: { sold: 6 },
  stats: { hp: 40, bits: ['#232a40', '#5d6c88', '#d0a038', '#f4d470'] },
  cloth: [
    { at: 'sash', w: [4, 4, 4, 3, 3, 3, 2], seg: 3, ramp: OCHRE, fork: true, layer: 'front', g: 0.2 },
    { at: 'bill', w: [5, 5, 5, 5, 5, 5, 5, 5], seg: 3, ramp: PARCH, alt: INKED, device: WRIT, layer: 'front', g: 0.16, bob: { r: 2, ramp: RED } },
    { at: 'poise', w: [2, 2, 2, 2, 2, 2], seg: 3, ramp: CHAIN, alt: LINK, bands: 2, g: 0.34, drag: 0.93, bob: { r: 3, ramp: BRASS } },
    { at: 'tagF', w: [2, 2, 2, 3, 3], seg: 2, ramp: PARCH, layer: 'front', g: 0.14, bob: { r: 2, ramp: RED } },
    { at: 'tagB', w: [2, 2, 2, 2, 2], seg: 3, ramp: CHAIN, alt: LINK, bands: 2, g: 0.3, bob: { r: 2, ramp: CHAIN } },
    { at: 'cord', w: [2, 2, 2, 2, 2, 1], seg: 3, ramp: RED, fringe: 3, layer: 'front', g: 0.2 },
  ],
  flame: { wicks: 'fl', size: 1, rate: 0.5, embers: 0.03, cap: 10 },
  init(e) { e.bids = 0; e.wardCd = 24; e.glows = [[e.x, e.y - 96, 0]]; },
  tick(e, F, k, X) {
    const p = F.p;
    if (e.wardCd > 0) e.wardCd--;
    if (e.lot && (e.lot.dead || !(F.G.foeShots || []).includes(e.lot))) e.lot = null;
    // the sale candle opens a little pool of light round its flame
    { const an = F.an(e), w = an && an.fl && an.fl[F.frame(e)] && an.fl[F.frame(e)][0], g = e.glows && e.glows[0]; if (g) { if (w) { g[0] = e.x + e.face * w[0]; g[1] = e.y + w[1]; g[2] = 30; } else g[2] = 0; } }
    // raising the price: the second bid marks two places, the third three
    if (e.action === 'bid') {
      if (!e.bidUp && e.key >= 3 && e.marks && e.marks.length) {
        e.bidUp = 1; const n = (e.bids || 0) % 3 + 1, x0 = e.marks[0];
        if (n > 1) {
          const an = F.an(e), lead = (an ? an.dur.slice(3, 6).reduce((a, b) => a + b, 0) : 30) + 38, side = Math.sign(p.vx) || e.face, more = n === 2 ? [x0 + 46 * side] : [x0 - 46, x0 + 46];
          more.forEach((u, i) => F.rune(u, e.y, lead + 8 * (i + 1), { w: 16 })); e.marks = [x0, ...more];
        }
      }
    } else e.bidUp = 0;
    // the cage is out on its chain: haul it home
    if (e.action === 'lot' && F.done(e)) { X.act(e, F, 'reel'); return true; }
    // the guard has turned a blow: the gavel answers
    if (e.action === 'ward' && F.done(e) && e.riposte) {
      e.riposte = 0;
      if (!p.dead && Math.abs(F.dx(e)) < 84) { F.face(e); X.act(e, F, 'hammer'); F.claimToken(e, 1, 125, 'melee'); return true; }
    }
    // he strikes from the front and close: the cage comes up between them
    if (free(e) && !e.wardCd && !p.dead && p.atk && Math.abs(F.dx(e)) < 86 && Math.abs(F.dy(e)) < 50 && F.seen(e)) {
      F.face(e); X.act(e, F, 'ward'); e.wardCd = 150; e.evade = Math.max(e.evade || 0, 60); e.riposte = 0; F.sfx('clank'); return true;
    }
  },
  pick(e, F, k, aim, adx) {
    if (aim === 'lot' && (adx < 64 || e.lot)) return e.turn & 1 ? 'hammer' : 'scales';   // too close to throw it past him
    if (aim === 'hammer' && adx > 150) return 'sold';                                       // far off: the block, not the long walk
    return aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'sold') {
      F.sfx('slam');
      X.shoot(e, F, x + e.face * 4, e.y - 8, e.face * 3.3, 0, { frames: SHOCK, dur: 3, r: 7, life: 66, parry: false });
      return true;
    }
    if (aim === 'lot') { throwLot(e, F, x, y, X); return true; }
    if (aim === 'bid') {
      const size = (e.bids = (e.bids || 0) % 3 + 1) - 1, r = 5, frames = ['p05_lot' + size + '_0', 'p05_lot' + size + '_1'];
      (e.marks || [F.p.x]).forEach((tx, i) => {
        let h = 154 + i * 22; while (h > 48 && F.solid(tx, e.y - h)) h -= 16;
        X.shoot(e, F, tx, e.y - h, 0, 2.6, { g: 0.08, life: 80, r, frames, dur: 3, parry: true,   // (whatever its size it strikes, and is struck, as the first)
          onEnd(s) { if (Math.abs(s.y - e.y) < 16) { F.sfx('thud'); F.spawnFx('dust', s.x, e.y - 1); F.shake(2 + size); } } });
      });
      F.sfx('toll');
      return true;
    }
    return false;
  },
  hit(e, dmg, a, F) {
    if (e.action !== 'ward') return;
    const fr = F.frame(e);
    if (fr < 1 || fr > 6 || (F.p.x - e.x) * e.face <= 0 || (a && a.pierce)) return;
    e.riposte = 1; F.sfx('clang'); F.debris(e.x + e.face * 24, e.y - 42, 4, ['#5d6c88', '#c3d1e4', '#f4d470', '#b6f8e0']);
    return false;
  },
  landed(e, F) {
    if (e.action === 'scales') { const p = F.p; p.vy = -5.2; p.vx = e.face * 3.4; p.onGround = false; }   // weighed, and found wanting
  },
  // the chain that runs from the beam's hook to the lot while it is out
  over(ctx, e, x, y, F) {
    const s = e.lot; if (!s || s.dead) return;
    const h = hookOf(e, F), ax = x + e.face * h[0], ay = y + h[1], bx = x + s.x - e.x, by = y + s.y - e.y - (s.ph ? 22 : 10);
    const d = Math.hypot(bx - ax, by - ay), n = Math.max(2, Math.round(d / 5)), sag = s.ph === 1 ? Math.min(14, d * 0.12) : 3;
    for (let i = 0; i <= n; i++) {
      const t = i / n, px = Math.round(ax + (bx - ax) * t), py = Math.round(ay + (by - ay) * t + Math.sin(t * Math.PI) * sag);
      if (i & 1) { ctx.fillStyle = '#3a4560'; ctx.fillRect(px - 1, py - 2, 2, 4); ctx.fillStyle = '#93a3b8'; ctx.fillRect(px - 1, py - 2, 1, 2); }
      else { ctx.fillStyle = '#232a40'; ctx.fillRect(px - 2, py - 1, 4, 3); ctx.fillStyle = '#5d6c88'; ctx.fillRect(px - 1, py - 1, 2, 1); }
    }
  },
  die(e, F) {
    if (e.lot) { e.lot.dead = true; e.lot = null; }
    if (e.glows) e.glows[0][2] = 0;
    F.debris(e.x, e.y - 50, 8, ['#56c8ac', '#b6f8e0', '#f2fff8', '#d0a038']);   // the lots go free
  },
};
