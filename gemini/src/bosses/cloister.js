// The Marble Warden (art: tools/art/bosses/cloister.mjs, atlas boss_cloister). The knight-saint of the cloister garth,
// a marble statue on a plinth in the middle of the arena, praying over his greatsword, until the portcullis falls.
//   cleave   the sword raised high over his shoulder and held (the tell), then brought down into the floor ahead: a
//            run of marble splinters bursts up along the floor from where it struck (jump them). The blade sticks a
//            moment and he has to lever it free: punish him then
//   sweep    the sword drawn back level at his shoulder and held, then swung flat across at a standing man's chest:
//            crouch or slide under it (or be out of reach)
//   leap     down into a crouch, then up and over the cloister with the sword point-down; his shadow on the floor
//            shows where he will come down: be somewhere else. He is slow to get up again
// At half his life the stone splits along veins of gold and his eyes open. He is quicker, the splinters run both ways
// from a cleave and from where he lands, the arcade's vault sheds its voussoirs (each shows its shadow on the floor
// before it comes down), and he has a new throw:
//   nimbus   he takes the gilded nimbus from behind his head and sends it spinning flat across the cloister at chest
//            height; it comes back to his hand. Crouch or slide under it, both ways. He stands open while it is out
// Dying: he goes down on one knee on his sword, the nimbus drops, and the marble gives way.
// The arena: the cloister's arcade along the back wall, saints in it, and ledges climbing from both ends in steps of
// four rows, a pair more for every storey's worth of height (the middle of the floor is left open for his leap).
const T = 16, MARBLE = ['#25253e', '#393a56', '#6f758c', '#9198aa', '#b8bec8', '#dfe1dc'], GOLD = ['#a8721c', '#d9a633', '#f7d868'];
const GUARD = { wake: 1, crack: 1 };
const FAST = { walk: 1, cleaveUp: 1, cleave: 1, cleaveBack: 1, sweepUp: 1, sweep: 1, leapCrouch: 1, leapLand: 1, haloUp: 1, haloThrow: 1 };

const nm = (e, a) => (e.p2 && a !== 'statue' && a !== 'wake' ? a + '2' : a);
const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
function go(e, F, state, cd) { e.state = state; F.anim(e, nm(e, state), true); e.k = 0; e.fired = 0; e.lf = -1; if (cd !== undefined) e.cd = cd; }
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const segBox = (a, b, pad) => [Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.abs(b[0] - a[0]) + pad * 2, Math.abs(b[1] - a[1]) + pad * 2];
const dust = (F, x, y, n) => { F.spawnFx('dust', x, y, { front: true }); if (n) F.debris(x, y - 4, n, MARBLE); };
const bounds = (F) => [5 * T, F.G.rw - 5 * T];
// a dithered shadow on the floor (the hall's darkest violet), half-width hw
function shadow(ctx, x, y, hw) { ctx.fillStyle = '#0d0b18'; x = Math.round(x); y = Math.round(y); for (let j = 0; j < 3; j++) for (let i = -hw + j * 2; i < hw - j * 2; i++) if (((i + j) & 1) === 0) ctx.fillRect(x + i, y - 1 - j, 1, 1); }

function body(e, F) {
  const h = pt(e, F, 'head'), hp = pt(e, F, 'hip');
  if (!h || !hp) { e.box = [e.x - 16, e.y - 124, 32, 124]; return; }
  const top = Math.min(e.y - 10, h[1] - 18), cx = (h[0] + hp[0]) / 2;
  e.box = [cx - 16, top, 32, e.y - top];
}
// a run of marble splinters bursting up out of the floor, travelling from x in direction d
function splinters(e, F, x, d) {
  F.shoot(e, { x, y: e.y - 8, vx: d * 3.4, vy: 0, r: 8, life: 64, ghost: false, dmg: Math.round(F.st(e).atk * 0.8), frames: ['shard_0', 'shard_1', 'shard_2'], dur: 3, flip: d < 0,
    think: (s) => { if (s.t % 6 === 0) F.debris(s.x, e.y - 2, 1, MARBLE); }, draw: (ctx, s, sx, sy) => F.drawFrame(ctx, e, 'shard_' + (Math.floor(s.t / 3) % 3), sx, sy + 8, s.vx < 0, null) });
}
// a voussoir shaken out of the arcade over x: its shadow on the floor first, then it falls
function voussoir(e, F, x) {
  const fy = e.y, top = Math.max(2 * T + 8, F.G.cam.y - 10);
  F.shoot(e, { x, y: top, vx: 0, vy: 0, g: 0, r: 8, life: 400, ghost: true, tell: 36, dmg: Math.round(F.st(e).atk * 0.8),
    think: (s) => { if (s.tell > 0) { s.tell--; s.vy = 0; s.y = top; if (s.tell % 9 === 0) F.debris(s.x, top + 4, 1, MARBLE); if (!s.tell) { s.g = 0.32; s.ghost = false; F.sfx('candle'); } } },
    onEnd: (s) => { if (s.y < fy - 30) return; F.debris(s.x, fy - 4, 6, MARBLE); F.spawnFx('dust', s.x, fy, { front: true }); F.sfx('thud'); F.shake(2); },
    draw: (ctx, s, sx, sy) => { const k = s.tell > 0 ? (36 - s.tell) / 36 : 1; shadow(ctx, sx, sy + (fy - s.y), Math.round(5 + k * 8)); if (s.tell <= 0) F.drawFrame(ctx, e, 'block_' + (Math.floor(s.t / 4) % 8), sx, sy, false, null); } });
}
// the nimbus, thrown flat at chest height; it slows, turns and comes back to his hand
function nimbus(e, F) {
  const h = pt(e, F, 'hand') || [e.x + e.face * 50, e.y - 60], [lo, hi] = bounds(F);
  return F.shoot(e, { x: h[0], y: e.y - 52, vx: e.face * 4.6, vy: 0, r: 9, life: 260, ghost: true, dmg: Math.round(F.st(e).atk * 0.9), frames: ['nimbus_0', 'nimbus_1', 'nimbus_2', 'nimbus_3'], dur: 3,
    think: (s) => { s.vx -= e.face * 0.075; if (s.x < lo - 30 || s.x > hi + 30) s.vx = -s.vx * 0.5; if (s.t % 12 === 0) F.sfx('swing');
      if (s.t > 30 && Math.sign(s.vx) === -e.face && Math.abs(s.x - e.x) < 24) { s.dead = true; s.caught = true; } } });
}

export default {
  area: 'cloister', id: 'cloister', name: 'The Marble Warden',
  hp: 190, atk: 11, def: 1, xp: 140, gold: [8, 16], w: 16, h: 124, armour: true, touch: 0.4, weak: ['crush'], resist: ['stab', 'thrust'], bloodless: true,

  arena(r, A) {
    const W = A.W, F0 = A.floor;
    // ledges climbing from both ends, four rows a step; as many steps as the height gives room for (a ledge needs four
    // clear rows over it)
    const steps = [[6, 11], [13, 18], [20, 25], [28, 33], [34, 39]];
    steps.forEach(([a, b], i) => { const y = F0 - 4 * (i + 1); if (y - 4 < 2 || b >= W / 2 - 2) return; A.plat(a, b, y); A.plat(W - 1 - b, W - 1 - a, y); });
    // the arcade: arches along the back wall with saints between them, cypresses by the middle, candles on the floor
    for (let x = 8; x < W - 8; x += 12) A.feat('feat0', x, F0);
    for (let x = 14; x < W - 14; x += 12) if (Math.abs(x - W / 2) > 6) A.feat('feat1', x, F0);
    A.feat('feat5', Math.round(W / 2) - 8, F0); A.feat('feat5', Math.round(W / 2) + 8, F0);
    for (const x of [5, 12, W - 13, W - 6]) A.ent('candle', x, F0);
  },

  init(e, F) { e.state = 'statue'; e.anim = 'statue'; e.face = -1; e.harmless = true; e.k = 0; e.p2 = false; e.last = []; e.fall = 120; e.px0 = e.x; e.py0 = e.y; },

  think(e, F) {
    const p = F.p, atk = F.st(e).atk, [LO, HI] = bounds(F);
    if (e.p2 && FAST[e.state]) e.at += 0.35;
    e.k++; if (e.cd > 0) e.cd--;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    // once he has cracked, the arcade sheds its stones now and again near Straker
    if (e.p2 && e.state !== 'crack' && --e.fall <= 0) { voussoir(e, F, F.clamp(p.x + F.rnd(-70, 70), LO, HI)); e.fall = F.irnd(150, 230); }
    switch (e.state) {
      case 'statue': go(e, F, 'wake'); F.sfx('rise'); F.shake(2); break;
      case 'wake':
        if (first && fr === 1) { F.sfx('groan'); dust(F, e.x, e.y - 30, 4); }
        if (first && fr === 2) { F.sfx('thud'); F.shake(6); dust(F, e.x - 20, e.y, 6); dust(F, e.x + 20, e.y, 6); e.down = 1; }
        if (fin) { e.harmless = false; go(e, F, 'idle', 30); }
        break;
      case 'idle': F.face(e); if (e.cd <= 0) choose(e, F); break;
      case 'walk': {
        F.face(e); const d = Math.abs(F.dx(e)), sp = e.p2 ? 0.8 : 0.6, nx = e.x + e.face * sp;
        if (nx > LO && nx < HI) F.walk(e, sp);
        if (first && (fr === 0 || fr === 4)) F.sfx('step');
        if (d < 110 || e.k > 110 || nx <= LO || nx >= HI) go(e, F, 'idle', e.wantP2 ? 0 : 4);
        break;
      }
      // ---- the cleave
      case 'cleaveUp': if (fin) go(e, F, 'cleaveHold'); break;
      case 'cleaveHold': if (e.k > (e.p2 ? 14 : 28)) { go(e, F, 'cleave'); F.sfx('swingHeavy'); } break;
      case 'cleave': {
        const h = pt(e, F, 'hand'), t = pt(e, F, 'tip');
        if (fr <= 1 && h && t) strikeW(e, F, segBox(h, t, 8), Math.round(atk * 1.2));
        if (fr === 1 && first && t) { F.sfx('thud'); F.shake(6); dust(F, t[0], e.y, 8); splinters(e, F, t[0] + e.face * 10, e.face); if (e.p2) splinters(e, F, t[0] - e.face * 10, -e.face); }
        if (fin) go(e, F, 'cleaveStuck');
        break;
      }
      case 'cleaveStuck': if (e.k > (e.p2 ? 26 : 46)) { go(e, F, 'cleaveBack'); F.sfx('step'); } break;
      case 'cleaveBack': if (fin) go(e, F, 'idle', e.p2 ? 16 : 32); break;
      // ---- the sweep at chest height
      case 'sweepUp': if (fin) go(e, F, 'sweepHold'); break;
      case 'sweepHold': if (e.k > (e.p2 ? 14 : 28)) { go(e, F, 'sweep'); F.sfx('swingHeavy'); } break;
      case 'sweep': if (fr === 0) F.strike(e, [-92, -64, 222, 26], atk); if (fin) go(e, F, 'idle', e.p2 ? 18 : 34); break;
      // ---- the leap
      case 'leapCrouch':
        if (fin) { go(e, F, 'leapAir'); e.hang = true; e.lx0 = e.x; e.ly0 = e.y; e.ltx = F.clamp(p.x, LO, HI); e.ln = 46; F.sfx('jump'); F.sfx('swingHeavy'); dust(F, e.x, e.y, 4); }
        break;
      case 'leapAir': {
        const t = Math.min(1, e.k / e.ln); e.x = e.lx0 + (e.ltx - e.lx0) * t; e.y = e.ly0 - 150 * 4 * t * (1 - t);
        if (Math.abs(e.ltx - e.lx0) > 4) e.face = Math.sign(e.ltx - e.lx0);
        if (t >= 1) { e.y = e.ly0; e.hang = false; go(e, F, 'leapLand'); F.sfx('thud'); F.sfx('door'); F.shake(8); dust(F, e.x - 24, e.y, 6); dust(F, e.x + 24, e.y, 6); if (e.p2) { splinters(e, F, e.x + 30, 1); splinters(e, F, e.x - 30, -1); } }
        break;
      }
      case 'leapLand': if (fr === 0) F.strike(e, [-46, -110, 92, 110], Math.round(atk * 1.3)); if (fin) go(e, F, 'idle', e.p2 ? 18 : 34); break;
      // ---- half his life: the stone cracks
      case 'crack':
        if (first && fr === 0) { F.sfx('gore'); F.shake(6); dust(F, e.x, e.y - 60, 8); }
        if (first && fr === 2) { F.sfx('cast'); F.shake(8); F.freeze(5); for (let i = 0; i < 3; i++) voussoir(e, F, F.clamp(p.x + (i - 1) * 90 + F.rnd(-20, 20), LO, HI)); }
        if (fin) { e.wantP2 = false; go(e, F, 'idle', 10); e.fall = 160; }
        break;
      // ---- the nimbus
      case 'haloUp': if (fin) go(e, F, 'haloThrow'); break;
      case 'haloThrow': if (fr >= 1 && !e.fired) { e.fired = 1; e.halo = nimbus(e, F); F.sfx('shot'); } if (fin) go(e, F, 'haloWait'); break;
      case 'haloWait': if (!e.halo || e.halo.dead || e.k > 240) { e.halo = null; go(e, F, 'haloCatch'); F.sfx('coin'); } break;
      case 'haloCatch': if (fin) go(e, F, 'idle', 20); break;
    }
    body(e, F);
  },

  hit(e, dmg, a, F) {
    if (GUARD[e.state]) return false;
    if (!e.p2 && e.hp - dmg <= 0) e.hp = dmg + 1;              // he always cracks before he falls
    if (!e.p2 && e.hp - dmg <= e.hpMax / 2) e.wantP2 = true;
    return true;
  },

  die(e, F) {
    e.hang = false; if (e.ly0 && e.state === 'leapAir') e.y = e.ly0;
    F.anim(e, 'death2', true); e.harmless = true; e.lf = -1; F.sfx('gore'); F.shake(8);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    if (first && fr === 1) { F.sfx('thud'); F.shake(5); dust(F, e.x + e.face * 18, e.y, 6); }
    if (first && fr === 3) { F.sfx('coin'); e.nx = e.x - e.face * 10; }
    if (first && fr === 4) { F.sfx('gore'); F.shake(6); }
    if (F.done(e)) { for (let i = -2; i <= 2; i++) dust(F, e.x + i * 18, e.y - (2 - Math.abs(i)) * 20, 8); F.spawnFx('burst_big', e.x, e.y - 50); F.debris(e.x, e.y - 60, 12, GOLD); F.sfx('thud'); F.shake(9); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    const still = (n, x, y, flip = e.face < 0) => F.drawFrame(ctx, e, n, x, y, flip, null), px = sx + (e.px0 - e.x);
    if (e.state === 'leapAir') { const tx = sx + (e.ltx - e.x), k = Math.min(1, e.k / e.ln); shadow(ctx, tx, sy + (e.ly0 - e.y), Math.round(10 + k * 14)); }
    // the plinth he stood on; he stands on it until he steps down
    still(e.down || e.dying ? 'plinth_broken' : 'plinth', px, sy + (e.py0 - e.y), false);
    F.drawAnim(ctx, e, sx, sy + (e.down ? 0 : -33));
  },
};

function choose(e, F) {
  const d = Math.abs(F.dx(e)), up = F.p.y < e.y - 40, r = Math.random();
  if (e.wantP2 && !e.p2) { e.p2 = true; go(e, F, 'crack'); return; }
  let pick;
  if (up) pick = r < 0.6 ? 'leapCrouch' : 'cleaveUp';
  else if (d < 90) pick = r < 0.45 ? 'sweepUp' : r < 0.75 ? 'cleaveUp' : 'leapCrouch';
  else if (d < 170) pick = e.p2 ? (r < 0.35 ? 'haloUp' : r < 0.65 ? 'cleaveUp' : 'sweepUp') : (r < 0.5 ? 'cleaveUp' : 'sweepUp');
  else pick = e.p2 ? (r < 0.4 ? 'haloUp' : r < 0.75 ? 'leapCrouch' : 'walk') : (r < 0.45 ? 'leapCrouch' : 'walk');
  const L = e.last; if (pick !== 'walk' && L[0] === pick && L[1] === pick) pick = pick === 'leapCrouch' ? 'cleaveUp' : 'leapCrouch';
  if (pick !== 'walk') { L.unshift(pick); L.length = Math.min(L.length, 2); }
  go(e, F, pick);
}
