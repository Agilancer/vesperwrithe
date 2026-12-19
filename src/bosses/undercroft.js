// The Larder Butcher (art: tools/art/bosses/undercroft.mjs, atlas boss_undercroft). The castle's butcher, dead in his
// own cold larder and still at work: twice Straker's height of bruised meat in a leather apron, a cleaver in one fist
// and a meat hook on a chain in the other. He stands in the middle of the larder honing the cleaver on a steel until
// the portcullis falls.
//   THE RAIL His hams hang in the fight: six of them on chains from the joists, over the open middle of the floor, just
//            above his head. A blade that meets one cuts it down (jump for it), and a ham that comes down on the
//            Butcher drives him to one knee, the toque over his eyes, for a long moment, and takes a sixteenth of his
//            life: bait him under one. What is cut down is gone, and he takes them down himself with the gaff
//   chop     he sinks, heaves the cleaver up and back over his head and holds it (the tell), then brings it down in
//            front of him through the planks. It bites deep and he has to work it free: punish him then
//   rake     he whirls the hook round over his head on its chain (the tell), throws it out OVER Straker to bite the
//            planks behind him, takes up the slack, and hauls it back along the floor: jump it as it comes. It drags
//            nothing but splinters to him; he stands open while he hauls
//   gaff     the hook swung round underarm at his side while he looks up (the tell), thrown up into the ham that hangs
//            nearest Straker; the chain stands taut a moment, then he tears the ham down off the rail at where Straker
//            stands (its shadow shows where). Cut the ham down first and he has hooked nothing; stand in under him so
//            that the nearest ham is the one over his own head, and he pulls it down on himself
//   cask     he stoops for a cask, heaves it up over his head (the tell) and bowls it along the floor: jump it. If
//            Straker is up on a gallery he lobs it at him instead: be somewhere else when it comes down
// At half his life he roars, hurls the hook down and draws a second cleaver from under his apron. The hook's moves are
// gone and the fight closes in:
//   jointing the near cleaver down, a stride and the far one down, a stride and both together: three chops that walk
//            fifty pixels up the larder, each raised before it falls, and the last turns on Straker if he has got
//            behind. Both blades stick at the end: punish him then, or give ground under a ham and bring it down on him
//   cleaver  the spare sent spinning high across the larder to come down where Straker will be (its shadow shows
//            where); it sticks in the floor, and he draws another. It goes up over his own head first: if he throws
//            from under a ham it cuts that one down, and it fells him as surely as one of Straker's would
// Dying: the cleavers drop, he goes down on his knees and over on his back like a felled ox, and comes apart at the joints.
// The arena: the larder (src/areas/undercroft.js lays its two galleries; the rail is this module's own).
const T = 16, MEAT = ['#4e1e2e', '#7c3a40', '#a8605a', '#cc8c7a'], WOOD = ['#2b1814', '#45271a', '#653c22', '#8a5a30'], IRON = ['#232a40', '#5d6c88', '#93a3b8'], SMOKED = ['#5a2c18', '#8a4a22', '#b86c2c', '#c05a5a', '#efe8d6'];
const GUARD = { hone: 1, wake: 1, berserk: 1 }, DOWN = { brained: 1, dazed: 1, getUp: 1 };
const FAST = { walk: 1, chopUp: 1, chopBack: 1, throwUp: 1, throw: 1 };
const TWO = { idle: 1, walk: 1, chopUp: 1, chopHold: 1, chopStuck: 1, chopBack: 1, flurry: 1, throwUp: 1, throw: 1, brained: 1, dazed: 1, getUp: 1 };
const STEPS = [[6, 11], [13, 18], [20, 25], [28, 33], [36, 41]];
const ZIG = [[6, 11], [15, 21], [7, 12], [17, 23], [9, 14]];   // the east racks, wall-out-wall-out-wall
const HIGH = [46, -128, 76, 48], LOW = [58, -104, 62, 104];   // a cleaver coming over, and the cut down into the planks
const HAMS = 6, GAP = 88, HANG = 148;                           // the rail: how many, how far apart, how high the middle of a ham hangs

const nm = (e, a) => (e.p2 && TWO[a] ? a + '2' : a);
const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
function go(e, F, state, cd) { e.state = state; F.anim(e, nm(e, state), true); e.k = 0; e.fired = 0; e.lf = -1; if (cd !== undefined) e.cd = cd; }
const dust = (F, x, y, n, c = WOOD) => { F.spawnFx('dust', x, y, { front: true }); if (n) F.debris(x, y - 4, n, c); };
const bounds = (F) => [5 * T, F.G.rw - 5 * T];
// a dithered shadow on the floor, half-width hw
function shadow(ctx, x, y, hw) { ctx.fillStyle = '#0d0b18'; x = Math.round(x); y = Math.round(y); for (let j = 0; j < 3; j++) for (let i = -hw + j * 2; i < hw - j * 2; i++) if (((i + j) & 1) === 0) ctx.fillRect(x + i, y + j, 1, 1); }   // on the floor's lit top, where it shows
// a chain of links along a line on the screen: a flat link, a link on edge, in turn
function chain(ctx, x0, y0, x1, y1) {
  const d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(d / 5));
  for (let i = 0; i <= n; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n);
    if (i & 1) { ctx.fillStyle = IRON[1]; ctx.fillRect(x - 1, y - 2, 2, 4); ctx.fillStyle = IRON[2]; ctx.fillRect(x - 1, y - 2, 1, 1); }
    else { ctx.fillStyle = IRON[0]; ctx.fillRect(x - 2, y - 1, 4, 3); ctx.fillStyle = IRON[2]; ctx.fillRect(x - 1, y - 1, 2, 1); }
  }
}
const hookFrame = (dx, dy) => 'hook_' + ((Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8);

function body(e, F) {
  const h = pt(e, F, 'head'), hp = pt(e, F, 'hip');
  if (!h || !hp) { e.box = [e.x - 22, e.y - 130, 44, 130]; return; }
  const top = Math.min(e.y - 20, h[1] - 16), cx = (h[0] + hp[0]) / 2;
  e.box = [cx - 25, top, 50, e.y - top];
}

// ---------------------------------------------------------------- the rail
// the hams, hung where the floor is open. Each is its own thing in the room (a missile that never flies), so they
// hang there before he wakes and after he is dead, and a blade that meets one cuts it down whenever it does
function rail(e, F) {
  const fy = F.floorAt(e.x, e.y - 40, e.y + 80) ?? e.y, mid = F.G.rw / 2; e.fy = fy; e.hams = [];
  for (let i = 0; i < HAMS; i++) {
    const x = Math.round(mid + (i - (HAMS - 1) / 2) * GAP), y = fy - HANG; let top = y - 60;
    for (let yy = y - 24; yy > 0; yy -= 4) if (F.solid(x, yy)) { top = yy + 4; break; } else top = yy;
    const h = { x, y, top, kind: i % 3 === 1 ? 1 : 0, st: 'hang', jerk: 0 }; e.hams.push(h);
    F.shoot(e, { x, y, r: -999, life: 1e9, ghost: true, rail: true,
      think: (s) => {
        s.x = x; s.y = y; s.vx = s.vy = 0; if (h.jerk > 0) h.jerk--;
        const ab = F.atkBox(); if (ab && h.st !== 'gone' && F.overlap(ab, [x - 14, y - 24, 28, 48])) { dropHam(e, F, h, false); F.sfx('hit'); F.debris(x, y - 24, 3, IRON); F.shake(2); }
      },
      // the chain to its joist, and the ham still on it (or the bare hook)
      draw: (ctx, s, sx, sy) => {
        const y1 = sy - 26, y0 = sy + (top - y), jx = h.jerk > 0 && h.st !== 'gone' ? ((h.jerk >> 1) & 1 ? 1 : -1) : 0;
        let yy = y1; while (yy - 48 >= y0 - 4) { yy -= 48; F.drawFrame(ctx, e, 'rail', sx, yy, false, null); } while (yy > y0) { yy -= 12; F.drawFrame(ctx, e, 'rail12', sx, yy, false, null); }
        if (h.st === 'gone') { F.drawFrame(ctx, e, 'railhook', sx, y1, false, null); return; }
        F.drawFrame(ctx, e, 'hang_' + h.kind, sx + jx, sy, false, null); if (h.st === 'hooked') F.drawFrame(ctx, e, 'hook_7', sx + jx - 4, sy + 2, false, null);
      } });
  }
}
const fallFrame = (s) => (s.kind ? 'rib_' : 'ham_') + (Math.floor(s.t / 5) % 8);
// a ham comes off its chain and falls where it hung. hurt: it can strike Straker (one he cut himself cannot); tell:
// it jerks on the chain that long first. One that meets the Butcher's head on the way fells him
function dropHam(e, F, h, hurt, tell = 0) {
  if (h.st === 'gone') return; h.st = 'gone';
  const fy = e.fy;
  F.shoot(e, { x: h.x, y: h.y, vx: 0, vy: 0, g: 0, r: hurt ? 10 : -999, life: 400, ghost: true, tell, kind: h.kind, dmg: Math.round(F.st(e).atk * 0.7),
    think: (s) => {
      if (s.tell > 0) { s.tell--; s.y = h.y; s.vy = 0; if (s.tell) return; F.sfx('swing'); }
      s.g = 0.34;
      const hd = pt(e, F, 'head');
      if (hd && !e.dying && !GUARD[e.state] && !DOWN[e.state] && s.x > Math.min(hd[0], e.x) - 26 && s.x < Math.max(hd[0], e.x) + 22 && s.y > hd[1] - 18 && s.y < hd[1] + 34) { s.dead = s.spent = true; brain(e, F, s); return; }
      if (s.y >= fy - 12) s.dead = true;
    },
    onEnd: (s) => { if (s.spent || s.y < fy - 40) return; F.debris(s.x, fy - 6, 7, SMOKED); F.spawnFx('dust', s.x, fy, { front: true }); F.sfx('squelch'); F.shake(2); },
    draw: (ctx, s, sx, sy) => {
      if (hurt) shadow(ctx, sx, sy + (fy - s.y), Math.round(7 + Math.min(1, s.t / 30) * 7));
      if (s.tell > 0) F.drawFrame(ctx, e, 'hang_' + s.kind, sx + ((s.tell >> 1) & 1 ? 1 : -1), sy, false, null); else F.drawFrame(ctx, e, fallFrame(s), sx, sy, false, null);
    } });
}
// the ham on his head
function brain(e, F, s) {
  const dmg = Math.max(1, Math.round(e.hpMax * 0.06));
  e.hp = Math.max(1, e.hp - dmg); if (!e.p2 && e.hp <= e.hpMax / 2) e.wantP2 = true;
  F.number(e.x, e.y - 150, dmg, '#ffb35a', true); F.sfx('squelch'); F.sfx('thud'); F.sfx('groan'); F.shake(7); F.freeze(5); F.debris(s.x, s.y, 10, SMOKED); e.flash = 6;
  unhook(e);
  e.harmless = true; go(e, F, 'brained');
}
// the ham that hangs nearest Straker, within the hook's reach
function nearestHam(e, F) {
  let best = null, bd = 1e9;
  for (const h of e.hams) { if (h.st !== 'hang') continue; const d = Math.abs(h.x - F.p.x), r = Math.abs(h.x - e.x); if (r > 300 || d > 200) continue; if (d < bd) { bd = d; best = h; } }
  return best;
}

// ---------------------------------------------------------------- what he throws
// the hook raked: out over Straker's head to bite the planks beyond him, then hauled back to the fist along the floor
function rake(e, F) {
  const p = F.p, d = e.face, [lo, hi] = bounds(F), fy = e.fy, h0 = pt(e, F, 'hand2') || [e.x + d * 46, e.y - 110], n = 38, g = 0.38;   // lofted: it clears a standing man's head by half his height
  let tx = p.x + d * 60; if ((tx - e.x) * d < 130) tx = e.x + d * 130; if ((tx - e.x) * d > 340) tx = e.x + d * 340; tx = F.clamp(tx, lo - 16, hi + 16);
  return F.shoot(e, { x: h0[0], y: h0[1], vx: (tx - h0[0]) / n, vy: (fy - 8 - h0[1] - (g * n * n) / 2) / n, g, r: 8, life: 700, ghost: true, pierce: true, ph: 0, k: 0, dmg: Math.round(F.st(e).atk * 0.9),
    think: (s) => {
      if (s.ph === 0) { if (s.vy > 0 && s.y >= fy - 8) { s.ph = 1; s.k = 0; s.y = fy - 8; s.vx = s.vy = s.g = 0; F.sfx('thud'); F.sfx('door'); F.shake(3); dust(F, s.x, fy, 5); } else if (s.t % 8 === 0) F.sfx('swing'); return; }
      s.k++; s.vy = 0;
      if (s.ph === 1) { if (s.k > 16) { s.ph = 2; s.k = 0; F.sfx('door'); } return; }
      s.vx = -d * Math.min(6.2, 2.2 + s.k * 0.4); if (s.k % 4 === 0) F.debris(s.x, fy - 3, 1, WOOD); if (s.k % 9 === 0) F.sfx('step');
      if ((s.x - (e.x + d * 40)) * d <= 0) s.dead = true;
    },
    draw: (ctx, s, sx, sy) => {
      const g2 = pt(e, F, 'hand2') || [e.x + d * 46, e.y - 80], hx = sx + (g2[0] - s.x), hy = sy + (g2[1] - s.y);
      if (s.ph === 0) { chain(ctx, hx, hy, sx - d * 3, sy); F.drawFrame(ctx, e, hookFrame(s.vx, s.vy), sx, sy, false, null); return; }
      const fx = hx + d * 30, fl = sy + 5; chain(ctx, hx, hy, fx, fl); if ((sx - fx) * d > 6) chain(ctx, fx + d * 5, fl, sx - d * 2, fl);
      F.drawFrame(ctx, e, s.ph === 1 ? 'hook_1' : 'hook_0', sx, sy + (s.ph === 1 ? 2 : -2), d < 0, null);
    } });
}
// the gaff: the hook up into a ham on the rail (0), the chain taut (1), the ham torn down at Straker (2), the hook reeled home (3)
function gaff(e, F, h) {
  const d = e.face, fy = e.fy, [lo, hi] = bounds(F), h0 = pt(e, F, 'hand2') || [e.x + d * 16, e.y - 146], n0 = 11, hand = () => pt(e, F, 'hand2') || [e.x + d * 16, e.y - 130];
  return F.shoot(e, { x: h0[0], y: h0[1], vx: (h.x - h0[0]) / n0, vy: (h.y + 4 - h0[1]) / n0, g: 0, r: -999, life: 700, ghost: true, ph: 0, k: 0, kind: h.kind, dmg: Math.round(F.st(e).atk * 0.9),
    think: (s) => {
      s.k++;
      if (s.ph === 0) { if (s.k >= n0) { if (h.st !== 'hang') { s.ph = 3; return; } s.ph = 1; s.k = 0; s.x = h.x; s.y = h.y + 4; s.vx = s.vy = 0; h.st = 'hooked'; h.jerk = 99; F.sfx('door'); F.sfx('squelch'); F.shake(2); } return; }
      if (s.ph === 1) {   // taut: he may yet be robbed of it
        if (h.st !== 'hooked') { s.ph = 3; s.empty = true; return; }
        if (s.pull && Math.abs(h.x - (e.x + d * 10)) < 34) { h.st = 'hang'; dropHam(e, F, h, true); s.ph = 3; F.sfx('swingHeavy'); F.debris(s.x, s.y - 20, 3, IRON); return; }   // it hung over his own head: he has pulled it down on himself
        if (s.pull) { const p = F.p, n = 30, g = 0.3; s.ph = 2; s.k = 0; h.st = 'gone'; s.tx = F.clamp(p.x + (p.vx || 0) * 8, lo, hi); s.ty = Math.min(fy, p.y) - 10; s.vx = (s.tx - s.x) / n; s.vy = (s.ty - s.y - (g * n * n) / 2) / n; s.g = g; s.r = 11; s.ham = true; F.sfx('swingHeavy'); F.debris(s.x, s.y - 20, 3, IRON); }
        return;
      }
      if (s.ph === 2) { if (s.vy > 0 && s.y >= s.ty) { s.ph = 3; s.ham = false; s.r = -999; s.g = 0; F.debris(s.x, s.y, 9, SMOKED); F.spawnFx('dust', s.x, s.y + 10, { front: true }); F.sfx('squelch'); F.sfx('thud'); F.shake(4); } return; }
      const q = hand(), dx = q[0] - s.x, dy = q[1] - s.y, l = Math.hypot(dx, dy) || 1, sp = Math.min(l, 9); s.g = 0; s.vx = (dx / l) * sp; s.vy = (dy / l) * sp; if (l < 12) s.dead = true;
    },
    draw: (ctx, s, sx, sy) => {
      const q = hand(), hx = sx + (q[0] - s.x), hy = sy + (q[1] - s.y);
      if (s.ph === 2) shadow(ctx, sx + (s.tx - s.x), sy + (s.ty + 10 - s.y), Math.round(6 + Math.min(1, s.k / 30) * 8));
      chain(ctx, hx, hy, sx, sy - (s.ph === 1 || s.ham ? 4 : 0));
      if (s.ph === 1) return;   // the hook is in the ham (the rail draws it)
      if (s.ham) F.drawFrame(ctx, e, fallFrame(s), sx, sy, false, null);
      F.drawFrame(ctx, e, hookFrame(s.ph === 3 ? -s.vx : s.vx, s.ph === 3 ? -s.vy : s.vy), sx, sy - (s.ham ? 6 : 0), false, null);
    } });
}
// a cask bowled along the floor (rolling) or lobbed up at a gallery; it bursts into staves where it ends
function cask(e, F, lob) {
  const p = F.p, d = e.face, x = e.x + d * 60, fy = e.fy;
  const burst = (s) => { F.debris(s.x, s.y, 10, WOOD); F.debris(s.x, s.y, 3, IRON); F.spawnFx('dust', s.x, s.y + 12, { front: true }); F.sfx('thud'); F.shake(3); };
  if (!lob) return F.shoot(e, { x, y: fy - 17, vx: d * 3.3, vy: 0, r: 14, life: 400, dmg: Math.round(F.st(e).atk), onEnd: burst,
    think: (s) => { if (s.t % 10 === 0) F.sfx('step'); if (s.t % 7 === 0) F.debris(s.x - d * 10, fy - 2, 1, ['#3a2a30']); },
    draw: (ctx, s, sx, sy) => { const i = Math.floor(Math.abs(s.x - x) / 13.4) % 8; F.drawFrame(ctx, e, 'cask_' + (d > 0 ? i : (8 - i) % 8), sx, sy, false, null); } });
  const n = 52, g = 0.24, y0 = e.y - 138, tx = F.clamp(p.x, ...bounds(F)), ty = p.y - 16;
  return F.shoot(e, { x: e.x + d * 10, y: y0, vx: (tx - e.x - d * 10) / n, vy: (ty - y0 - (g * n * n) / 2) / n, g, r: 12, life: 300, dmg: Math.round(F.st(e).atk * 0.9), onEnd: burst,
    draw: (ctx, s, sx, sy) => F.drawFrame(ctx, e, 'cask_' + (Math.floor(s.t / 4) % 8), sx, sy, false, null) });
}
// the spare cleaver, spinning high over the larder to come down where Straker will be; it sticks in the floor
function cleaver(e, F) {
  const p = F.p, [lo, hi] = bounds(F), h0 = pt(e, F, 'hand2') || [e.x + e.face * 40, e.y - 130], x0 = h0[0], y0 = Math.min(h0[1], e.y - 126), tx = F.clamp(p.x + (p.vx || 0) * 20, lo, hi), n = 54, g = 0.22, fy = e.fy;
  const vx = (tx - x0) / n, d = vx >= 0 ? 1 : -1;
  F.shoot(e, { x: x0, y: y0, vx, vy: (fy - 12 - y0 - (g * n * n) / 2) / n, g, r: 10, life: 260, stick: 70, dmg: Math.round(F.st(e).atk),
    think: (s) => {
      if (s.stuck) { if (!s.landed) { s.landed = 1; F.sfx('thud'); F.shake(3); dust(F, s.x, fy, 3, IRON); } return; }
      if (s.t % 9 === 0) F.sfx('swing');
    },
    draw: (ctx, s, sx, sy) => {
      if (!s.stuck) { shadow(ctx, sx + (tx - s.x), sy + (fy - s.y), Math.round(5 + Math.min(1, s.t / n) * 8)); const i = Math.floor(s.t / 3) % 8; F.drawFrame(ctx, e, 'cleaver_' + (d > 0 ? i : (8 - i) % 8), sx, sy, false, null); }
      else F.drawFrame(ctx, e, 'cleaver_2', sx, sy + 6, false, null);
    } });
}

export default {
  area: 'undercroft', id: 'undercroft', name: 'The Larder Butcher',
  remains: true,   // the rail hangs in the larder after him (init: beaten)
  hp: 220, atk: 10, def: 1, xp: 170, gold: [10, 18], w: 20, h: 130, armour: true, touch: 0.4, weak: ['fire', 'thrust'], resist: ['crush', 'ice'],
  bits: MEAT,

  arena(r, A) {
    const W = A.W, F0 = A.floor;
    // the shelves: ledges climbing from both ends four rows a step, as many as the height gives room for, the middle of
    // the floor left open. The west racks climb as a stair; the east racks zig-zag, out over the floor and back to the
    // wall and out again, so the two walls climb differently (and unlike any other arena's ledges)
    STEPS.forEach(([a, b], i) => { const y = F0 - 4 * (i + 1); if (y - 4 < 2) return;
      if (b < W / 2 - 5) { A.plat(a, b, y); A.feat('feat2', Math.round((a + b) / 2), y); }
      const [c, d] = ZIG[i]; if (d < W / 2 - 5) { A.plat(W - 1 - d, W - 1 - c, y); A.feat('feat2', W - 1 - Math.round((c + d) / 2), y); } });
    // the stores along the back wall: the great tun by each end, the bottle racks, casks, barrels, sacks and crates
    A.feat('feat5', 8, F0); A.feat('feat5', W - 9, F0);
    A.feat('feat3', 14, F0); A.feat('feat3', W - 15, F0);
    A.feat('feat0', 20, F0); A.feat('feat1', W - 21, F0);
    if (W > 50) { A.feat('feat1', 26, F0); A.feat('feat0', W - 27, F0); }
    A.feat('feat4', Math.round(W / 2) - 7, F0); A.feat('feat2', Math.round(W / 2) + 7, F0);
    // (the hams over the open middle are the fight's own now: this module hangs them, and they can be cut down)
    for (const x of [5, 11, W - 12, W - 6]) A.ent('candle', x, F0);
  },

  init(e, F) {
    e.state = 'hone'; e.anim = 'hone'; e.face = F.p && F.p.x < e.x ? -1 : 1; e.k = 0; e.p2 = false; e.last = []; rail(e, F);
    // beaten: the larder is as he left it, the rail hung again, and he is not there
    if (F.G.save && F.G.save.bosses && F.G.save.bosses[e.area]) { e.beaten = true; e.harmless = true; e.box = [e.x, -999, 1, 1]; }
  },

  think(e, F) {
    const p = F.p, atk = F.st(e).atk, [LO, HI] = bounds(F), hams = e.hams;
    if (e.p2 && FAST[e.state]) e.at += 0.35;
    e.k++; if (e.cd > 0) e.cd--;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    switch (e.state) {
      case 'hone': F.face(e); go(e, F, 'wake'); break;
      case 'wake':
        if (first && fr === 2) { F.sfx('groan'); F.shake(4); for (const h of hams) h.jerk = 30; }
        if (fin) go(e, F, 'idle', 16);
        break;
      case 'idle': F.face(e); if (e.cd <= 0) choose(e, F); break;
      case 'walk': {
        F.face(e); const d = Math.abs(F.dx(e)), sp = e.p2 ? 1.0 : 0.6, nx = e.x + e.face * sp;
        if (nx > LO && nx < HI) F.walk(e, sp);
        if (first && (fr === 0 || fr === 4)) { F.sfx('step'); F.shake(1); }
        if (d < 90 || e.k > (e.p2 ? 80 : 110) || nx <= LO || nx >= HI) go(e, F, 'idle', e.wantP2 ? 0 : 4);
        break;
      }
      // ---- the chop; berserk, the jointing
      case 'chopUp': if (fin) go(e, F, 'chopHold'); break;
      case 'chopHold': if (e.k > (e.p2 ? 12 : 26)) { go(e, F, e.p2 ? 'flurry' : 'chop'); F.sfx('swingHeavy'); } break;
      case 'chop': {
        if (fr === 0) F.strike(e, HIGH, Math.round(atk * 1.3)); else if (fr === 1) F.strike(e, LOW, Math.round(atk * 1.3));
        if (fr === 1 && first) bite(e, F, 'tip', 7);
        if (fin) go(e, F, 'chopStuck');
        break;
      }
      case 'flurry': {
        const an = F.an(e), adv = an && an.adv && an.adv[fr], last = fr >= 8, dmg = Math.round(atk * (last ? 1.4 : 1.1));
        if (first && fr === 6 && Math.sign(F.dx(e)) === -e.face && Math.abs(F.dx(e)) > 24) { e.face = -e.face; dust(F, e.x, e.y, 3); F.sfx('step'); }   // the last of the three turns on him if he has got behind
        if (first && adv) { const nx = F.clamp(e.x + e.face * adv, LO, HI); e.x = nx; if (fr === 2 || fr === 6) { F.sfx('step'); dust(F, e.x, e.y, 0); } }
        if (fr === 0 || fr === 4 || fr === 8) F.strike(e, HIGH, dmg); else if (fr === 1 || fr === 5 || fr === 9) F.strike(e, LOW, dmg);
        if (first && fr === 1) bite(e, F, 'tip', 5); if (first && fr === 5) bite(e, F, 'tip2', 5); if (first && fr === 9) { bite(e, F, 'tip', 8); bite(e, F, 'tip2', 0); }
        if (first && (fr === 3 || fr === 7)) F.sfx('swingHeavy');
        if (fin) go(e, F, 'chopStuck');
        break;
      }
      case 'chopStuck': if (e.k > (e.p2 ? 34 : 40)) { go(e, F, 'chopBack'); F.sfx('step'); dust(F, e.x + e.face * 96, e.y, 3); } break;
      case 'chopBack': if (fin) go(e, F, 'idle', e.p2 ? 12 : 26); break;
      // ---- the hook raked
      case 'hookSwing':
        if (e.k % 16 === 1) F.sfx('swing');
        if (e.k > 32) go(e, F, 'hookThrow');
        break;
      case 'hookThrow': if (fr >= 1 && !e.fired) { e.fired = 1; e.hook = rake(e, F); F.sfx('swingHeavy'); } if (fin) go(e, F, 'hookWait'); break;
      case 'hookWait': if (!e.hook || e.hook.dead || e.k > 200) endHook(e, F); else if (e.hook.ph === 2) go(e, F, 'hookHaul'); break;
      case 'hookHaul': if (first && fr === 1) F.sfx('step'); if (!e.hook || e.hook.dead || e.k > 200) endHook(e, F); break;
      case 'hookBack': if (fin) go(e, F, 'idle', 18); break;
      // ---- the gaff
      case 'gaffSwing':
        if (e.k % 16 === 1) F.sfx('swing');
        if (e.k > 28) { if (e.aim && e.aim.st === 'hang') go(e, F, 'gaffThrow'); else go(e, F, 'hookBack'); }
        break;
      case 'gaffThrow': if (!e.fired) { e.fired = 1; e.hook = gaff(e, F, e.aim); F.sfx('swingHeavy'); } if (fin) go(e, F, 'gaffWait'); break;
      case 'gaffWait':
        if (!e.hook || e.hook.dead || e.hook.ph === 3 || e.k > 120) { go(e, F, 'gaffHold'); break; }   // robbed of it
        if (e.hook.ph === 1 && e.hook.k > 12) { e.hook.pull = true; go(e, F, 'gaffYank'); F.sfx('groan'); }
        break;
      case 'gaffYank': if (fin) go(e, F, 'gaffHold'); break;
      case 'gaffHold': if (!e.hook || e.hook.dead || e.k > 200) endHook(e, F); break;
      // ---- the cask
      case 'caskLift': if (first && fr === 0) dust(F, e.x + e.face * 34, e.y, 3); if (first && fr === 2) F.sfx('groan'); if (fin) go(e, F, 'caskBowl'); break;
      case 'caskBowl': if (fr >= (e.lob ? 0 : 1) && !e.fired) { e.fired = 1; cask(e, F, e.lob); F.sfx('swingHeavy'); if (!e.lob) F.shake(3); } if (fin) go(e, F, 'idle', 22); break;
      // ---- the ham on his head
      case 'brained': if (first && fr === 1) { F.sfx('thud'); F.shake(5); dust(F, e.x + e.face * 20, e.y, 4); } if (fin) go(e, F, 'dazed'); break;
      case 'dazed': if (e.k > (e.p2 ? 70 : 90)) go(e, F, 'getUp'); break;
      case 'getUp': if (fin) { e.harmless = false; go(e, F, 'idle', 8); } break;
      // ---- half his life: berserk
      case 'berserk':
        if (first && fr === 1) { F.sfx('groan'); F.shake(8); F.freeze(5); for (const h of hams) h.jerk = 40; }
        if (first && fr === 2) { e.dropped = [e.x - e.face * 40, e.y]; F.sfx('door'); F.sfx('thud'); dust(F, e.dropped[0], e.y, 4, IRON); }
        if (first && fr === 4) F.sfx('swing');
        if (fin) { e.wantP2 = false; go(e, F, 'idle', 8); }
        break;
      // ---- berserk: the spare cleaver thrown
      case 'throwUp': if (fin) go(e, F, 'throw'); break;
      case 'throw':
        if (!e.fired) {   // the cleaver comes over his own head first: a ham that hangs there is the first it cuts
          e.fired = 1; cleaver(e, F); F.sfx('swingHeavy');
          for (const h of hams) if (h.st === 'hang' && Math.abs(h.x - e.x) < 18) { dropHam(e, F, h, true, 6); F.sfx('hit'); F.debris(h.x, h.y - 24, 2, IRON); }
        }
        if (first && fr === 3) F.sfx('swing'); if (fin) go(e, F, 'idle', 16); break;
    }
    body(e, F);
  },

  hit(e, dmg, a, F) {
    if (GUARD[e.state]) return false;
    if (!e.p2 && e.hp - dmg <= 0) e.hp = dmg + 1;              // he always goes berserk before he falls
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    const fl = e.fy ?? e.y;
    F.anim(e, 'death', true); e.state = 'death'; e.harmless = true; e.lf = -1; F.sfx('gore'); F.shake(6);
    for (const s of F.G.foeShots || []) if (s.from === e && !s.rail) s.dead = true;
    unhook(e); e.fl = fl; e.knife = [];
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    if (first && fr === 0) F.sfx('groan');
    if (first && fr === 1) { e.knife = [[e.x + e.face * 62, e.fl], [e.x - e.face * 46, e.fl]]; F.sfx('door'); F.sfx('thud'); for (const k of e.knife) dust(F, k[0], e.fl, 2, IRON); }   // the cleavers, let fall
    if (first && fr === 2) { F.sfx('thud'); F.shake(5); dust(F, e.x, e.y, 4); }
    if (first && fr === 5) { F.sfx('thud'); F.sfx('squelch'); F.shake(10); dust(F, e.x - e.face * 60, e.y, 8, MEAT); dust(F, e.x - e.face * 24, e.y, 6); for (const h of e.hams || []) h.jerk = 40; }
    if (first && fr >= 6) { F.sfx('squelch'); F.shake(3); F.debris(e.x - e.face * (30 + (fr - 6) * 14), e.y - 16, 6, MEAT); }
    if (F.done(e)) { for (let i = -2; i <= 2; i++) dust(F, e.x - e.face * 40 + i * 20, e.y, 6, MEAT); F.spawnFx('burst_big', e.x - e.face * 40, e.y - 20); F.sfx('gore'); F.shake(6); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    if (e.beaten) return;
    // the hook he hurled down, and the cleavers he dropped dying
    if (e.dropped) { const x = sx + (e.dropped[0] - e.x), y = sy; chain(ctx, x + 10, y - 3, x + 44, y - 3); F.drawFrame(ctx, e, 'hook_4', x, y - 7, false, null); }
    if (e.knife) e.knife.forEach((k, i) => F.drawFrame(ctx, e, 'cleaver_0', sx + (k[0] - e.x), sy + (k[1] - e.y) - 9, (e.face < 0) !== (i > 0), null));
    F.drawAnim(ctx, e, sx, sy);
  },
};

// a cleaver into the planks at one of his points
function bite(e, F, name, shake) { const t = pt(e, F, name) || [e.x + e.face * 100, e.y]; F.sfx('thud'); if (shake) { F.sfx('gore'); F.shake(shake); } dust(F, t[0], e.y, 7); }
// the hook is his again (and a ham it was left in hangs as it did)
function unhook(e) { if (e.hook) e.hook.dead = true; e.hook = null; for (const h of e.hams || []) if (h.st === 'hooked') h.st = 'hang'; }
function endHook(e, F) { unhook(e); go(e, F, 'hookBack'); F.sfx('door'); }

function choose(e, F) {
  const p = F.p, d = Math.abs(F.dx(e)), up = p.y < e.y - 56, r = Math.random();
  if (e.wantP2 && !e.p2) { e.p2 = true; go(e, F, 'berserk'); return; }
  let pick; e.lob = false;
  if (!e.p2) {
    const ham = nearestHam(e, F);
    if (up) pick = d < 80 && p.y > e.y - 110 ? 'chopUp' : r < 0.5 ? 'caskLift' : r < 0.85 ? 'gaffSwing' : 'walk';
    else if (d < 100) pick = r < 0.55 ? 'chopUp' : r < 0.78 ? 'gaffSwing' : 'hookSwing';
    else if (d < 240) pick = r < 0.34 ? 'hookSwing' : r < 0.62 ? 'caskLift' : r < 0.9 ? 'gaffSwing' : 'walk';
    else pick = r < 0.34 ? 'caskLift' : r < 0.6 ? 'hookSwing' : r < 0.78 ? 'gaffSwing' : 'walk';
    if (pick === 'gaffSwing' && !ham) pick = up || d >= 100 ? 'caskLift' : 'chopUp';
    if (pick === 'hookSwing' && up) pick = 'caskLift';
    e.lob = pick === 'caskLift' && up; e.aim = pick === 'gaffSwing' ? ham : null;
  } else {
    if (up) pick = d < 80 && p.y > e.y - 110 ? 'chopUp' : r < 0.65 ? 'throwUp' : 'walk';
    else if (d < 120) pick = r < 0.72 ? 'chopUp' : 'throwUp';
    else if (d < 240) pick = r < 0.45 ? 'chopUp' : r < 0.85 ? 'throwUp' : 'walk';
    else pick = r < 0.55 ? 'throwUp' : 'walk';
  }
  const L = e.last; if (pick !== 'walk' && L[0] === pick && L[1] === pick) pick = e.p2 ? (pick === 'chopUp' ? 'throwUp' : 'walk') : up ? 'walk' : pick === 'caskLift' ? 'hookSwing' : 'caskLift';
  if (pick === 'caskLift' && up) e.lob = true;
  if (pick !== 'walk') { L.unshift(pick); L.length = Math.min(L.length, 2); }
  go(e, F, pick);
}
