// The Larder Butcher (art: tools/art/bosses/undercroft.mjs, atlas boss_undercroft). The castle's butcher, dead in his
// own cold larder and still at work: two and a half times Straker's height of bruised meat in a leather apron, a
// cleaver in one fist and a meat hook on a chain in the other. He stands in the middle of the larder honing the
// cleaver on a steel until the portcullis falls.
//   chop     the cleaver up over his head and held (the tell), then down in front of him into the floor. It bites
//            deep and he has to work it free: punish him then
//   hook     he whirls the hook round over his head on its chain (the tell), then throws it straight out at a standing
//            man's chest; the chain reels it back. Crouch or slide under it, both ways. He stands open while it is out
//   cask     he heaves a cask up from behind him over his head (the tell) and bowls it along the floor: jump it. If
//            Straker is up on the shelves he lobs it at him instead: be somewhere else when it comes down
// At half his life he roars, throws the hook down and draws a second cleaver from under his apron. He is quicker,
// his chop comes twice, stepping in after the first, the larder's rail shakes its hams loose (each shows its shadow on
// the floor before it falls), and he has a new throw:
//   cleaver  the spare sent spinning high across the larder to come down where Straker stood; its shadow shows where.
//            It sticks in the floor
// Dying: the cleaver drops from his fist, he sways, and goes over backwards like a felled ox.
// The arena: the larder's shelves climbing from both ends in steps of four rows (as many as the height gives room
// for), crates on them, casks, barrels, sacks and a great tun along the back wall, and hams hung from the vault over
// the open middle of the floor, where nothing stands under them but the floor itself.
const T = 16, MEAT = ['#4e1e2e', '#7c3a40', '#a8605a', '#cc8c7a'], WOOD = ['#2b1814', '#45271a', '#653c22', '#8a5a30'], IRON = ['#232a40', '#5d6c88', '#93a3b8'];
const GUARD = { hone: 1, wake: 1, berserk: 1 };
const FAST = { walk: 1, chopUp: 1, chopBack: 1, throwUp: 1, throw: 1 };
const STEPS = [[6, 11], [13, 18], [20, 25], [28, 33], [36, 41]];
const ZIG = [[6, 11], [15, 21], [7, 12], [17, 23], [9, 14]];   // the east racks, wall-out-wall-out-wall

const nm = (e, a) => (e.p2 && a !== 'hone' && a !== 'wake' && a !== 'berserk' && a !== 'death' && !a.endsWith('2') ? a + '2' : a);
const pt = (e, F, name) => { const an = F.an(e), q = an && an.pt && an.pt[name] && an.pt[name][F.frame(e)]; return q ? [e.x + e.face * q[0], e.y + q[1]] : null; };
function go(e, F, state, cd) { e.state = state; F.anim(e, nm(e, state), true); e.k = 0; e.fired = 0; e.lf = -1; if (cd !== undefined) e.cd = cd; }
const strikeW = (e, F, b, dmg) => F.strike(e, [e.face > 0 ? b[0] - e.x : e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const segBox = (a, b, pad) => [Math.min(a[0], b[0]) - pad, Math.min(a[1], b[1]) - pad, Math.abs(b[0] - a[0]) + pad * 2, Math.abs(b[1] - a[1]) + pad * 2];
const dust = (F, x, y, n, c = WOOD) => { F.spawnFx('dust', x, y, { front: true }); if (n) F.debris(x, y - 4, n, c); };
const bounds = (F) => [5 * T, F.G.rw - 5 * T];
// a dithered shadow on the floor, half-width hw
function shadow(ctx, x, y, hw) { ctx.fillStyle = '#0d0b18'; x = Math.round(x); y = Math.round(y); for (let j = 0; j < 3; j++) for (let i = -hw + j * 2; i < hw - j * 2; i++) if (((i + j) & 1) === 0) ctx.fillRect(x + i, y + j, 1, 1); }   // on the floor's lit top, where it shows
// a chain of links from (x0, y0) to (x1, y1) on the screen
function chain(ctx, x0, y0, x1, y1) {
  const d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(d / 3));
  for (let i = 0; i <= n; i++) { const x = Math.round(x0 + ((x1 - x0) * i) / n), y = Math.round(y0 + ((y1 - y0) * i) / n); ctx.fillStyle = i & 1 ? IRON[1] : IRON[2]; ctx.fillRect(x, y, 2, 1); ctx.fillStyle = IRON[0]; ctx.fillRect(x, y + 1, i & 1 ? 2 : 1, 1); }
}

function body(e, F) {
  const h = pt(e, F, 'head'), hp = pt(e, F, 'hip');
  if (!h || !hp) { e.box = [e.x - 22, e.y - 130, 44, 130]; return; }
  const top = Math.min(e.y - 20, h[1] - 22), cx = (h[0] + hp[0]) / 2;
  e.box = [cx - 22, top, 44, e.y - top];
}
// the hook on its chain: out flat at chest height, slowing, then reeled back to his fist
function hookOut(e, F) {
  const h = pt(e, F, 'hand2') || [e.x + e.face * 46, e.y - 52], [lo, hi] = bounds(F), d = e.face, fast = e.p2 ? 1.15 : 1;
  return F.shoot(e, { x: h[0], y: e.y - 52, vx: d * 6.2 * fast, vy: 0, r: 8, life: 240, ghost: true, pierce: true, dmg: Math.round(F.st(e).atk * 0.9),
    think: (s) => {
      if (!s.back) { s.vx -= d * 0.13 * fast; if (Math.sign(s.vx) !== d || s.x < lo - 20 || s.x > hi + 20) { s.back = true; F.sfx('door'); } }
      else { const g = pt(e, F, 'hand2') || [e.x + d * 46, e.y - 52], dx = g[0] - s.x; s.vx = Math.sign(dx) * Math.min(Math.abs(dx), 5.4 * fast); if (Math.abs(dx) < 8) s.dead = true; }
      if (s.t % 8 === 0) F.sfx('step');
    },
    draw: (ctx, s, sx, sy) => { const g = pt(e, F, 'hand2') || [e.x + d * 46, e.y - 52]; chain(ctx, sx + (g[0] - s.x), sy + (g[1] - s.y), sx - d * 4, sy); F.drawFrame(ctx, e, d > 0 ? 'hook_0' : 'hook_4', sx, sy, false, null); } });
}
// a cask bowled along the floor (rolling) or lobbed up at a ledge; it bursts into staves where it ends
function cask(e, F, lob) {
  const p = F.p, d = e.face, x = e.x + d * 52, fy = e.y;
  const burst = (s) => { F.debris(s.x, s.y, 10, WOOD); F.debris(s.x, s.y, 3, IRON); F.spawnFx('dust', s.x, s.y + 12, { front: true }); F.sfx('thud'); F.shake(3); };
  if (!lob) return F.shoot(e, { x, y: fy - 15, vx: d * (e.p2 ? 3.8 : 3.2), vy: 0, r: 13, life: 400, dmg: Math.round(F.st(e).atk), onEnd: burst,
    think: (s) => { if (s.t % 10 === 0) F.sfx('step'); if (s.t % 7 === 0) F.debris(s.x - d * 10, fy - 2, 1, ['#3a2a30']); },
    draw: (ctx, s, sx, sy) => { const i = Math.floor(Math.abs(s.x - x) / 11.8) % 8; F.drawFrame(ctx, e, 'cask_' + (d > 0 ? i : (8 - i) % 8), sx, sy, false, null); } });
  const n = 52, g = 0.24, y0 = e.y - 124, tx = F.clamp(p.x, ...bounds(F)), ty = p.y - 16;
  return F.shoot(e, { x: e.x + d * 10, y: y0, vx: (tx - e.x - d * 10) / n, vy: (ty - y0 - (g * n * n) / 2) / n, g, r: 12, life: 300, dmg: Math.round(F.st(e).atk * 0.9), onEnd: burst,
    draw: (ctx, s, sx, sy) => F.drawFrame(ctx, e, 'cask_' + (Math.floor(s.t / 4) % 8), sx, sy, false, null) });
}
// the spare cleaver, spinning high over the larder to come down where Straker stands; it sticks in the floor
function cleaver(e, F) {
  const p = F.p, [lo, hi] = bounds(F), x0 = e.x - e.face * 10, y0 = e.y - 150, tx = F.clamp(p.x + p.vx * 20, lo, hi), n = 54, g = 0.22, fy = e.y;
  const vx = (tx - x0) / n, d = vx >= 0 ? 1 : -1;
  F.shoot(e, { x: x0, y: y0, vx, vy: (fy - 12 - y0 - (g * n * n) / 2) / n, g, r: 10, life: 260, stick: 70, dmg: Math.round(F.st(e).atk),
    think: (s) => { if (s.t % 9 === 0 && !s.stuck) F.sfx('swing'); if (s.stuck && !s.landed) { s.landed = 1; F.sfx('thud'); F.shake(3); dust(F, s.x, fy, 3, IRON); } },
    draw: (ctx, s, sx, sy) => {
      if (!s.stuck) { shadow(ctx, sx + (tx - s.x), sy + (fy - s.y), Math.round(5 + Math.min(1, s.t / n) * 8)); const i = Math.floor(s.t / 3) % 8; F.drawFrame(ctx, e, 'cleaver_' + (d > 0 ? i : (8 - i) % 8), sx, sy, false, null); }
      else F.drawFrame(ctx, e, 'cleaver_2', sx, sy + 6, false, null);
    } });
}
// a ham shaken loose from the rail under the vault over x: its shadow on the floor first, then it falls
function ham(e, F, x) {
  const fy = e.y, top = Math.max(2 * T + 12, F.G.cam.y - 10);
  F.shoot(e, { x, y: top, vx: 0, vy: 0, g: 0, r: 9, life: 400, ghost: true, tell: 40, dmg: Math.round(F.st(e).atk * 0.7),
    think: (s) => { if (s.tell > 0) { s.tell--; s.vy = 0; s.y = top; if (!s.tell) { s.g = 0.3; s.ghost = false; F.sfx('swing'); } } },
    onEnd: (s) => { if (s.y < fy - 30) return; F.debris(s.x, fy - 4, 6, MEAT); F.spawnFx('dust', s.x, fy, { front: true }); F.sfx('squelch'); F.shake(2); },
    draw: (ctx, s, sx, sy) => { const k = s.tell > 0 ? (40 - s.tell) / 40 : 1; shadow(ctx, sx, sy + (fy - s.y), Math.round(5 + k * 8)); if (s.tell <= 0) F.drawFrame(ctx, e, 'ham_' + (Math.floor(s.t / 5) % 8), sx, sy, false, null); } });
}

export default {
  area: 'undercroft', id: 'undercroft', name: 'The Larder Butcher',
  hp: 220, atk: 10, def: 1, xp: 170, gold: [10, 18], w: 20, h: 130, armour: true, touch: 0.4, weak: ['fire', 'thrust'], resist: ['crush', 'ice'],

  arena(r, A) {
    const W = A.W, F0 = A.floor;
    // the shelves: ledges climbing from both ends four rows a step, as many as the height gives room for, the middle of
    // the floor left open. The west racks climb as a stair; the east racks zig-zag, out over the floor and back to the
    // wall and out again, so the two walls climb differently (and unlike any other arena's ledges)
    let edge = 4;
    STEPS.forEach(([a, b], i) => { const y = F0 - 4 * (i + 1); if (y - 4 < 2) return;
      if (b < W / 2 - 5) { A.plat(a, b, y); A.feat('feat2', Math.round((a + b) / 2), y); edge = Math.max(edge, b); }
      const [c, d] = ZIG[i]; if (d < W / 2 - 5) { A.plat(W - 1 - d, W - 1 - c, y); A.feat('feat2', W - 1 - Math.round((c + d) / 2), y); edge = Math.max(edge, d); } });
    // the stores along the back wall: the great tun by each end, the bottle racks, casks, barrels, sacks and crates
    A.feat('feat5', 8, F0); A.feat('feat5', W - 9, F0);
    A.feat('feat3', 14, F0); A.feat('feat3', W - 15, F0);
    A.feat('feat0', 20, F0); A.feat('feat1', W - 21, F0);
    if (W > 50) { A.feat('feat1', 26, F0); A.feat('feat0', W - 27, F0); }
    A.feat('feat4', Math.round(W / 2) - 7, F0); A.feat('feat2', Math.round(W / 2) + 7, F0);
    // the hams on the rail under the vault: only over the open middle, where no shelf puts a head up among them
    for (let x = edge + 3; x <= W - 1 - edge - 3; x += 3) A.feat((x - edge) % 2 ? 'hang1' : 'hang0', x, 2);
    for (const x of [5, 11, W - 12, W - 6]) A.ent('candle', x, F0);
  },

  init(e, F) { e.state = 'hone'; e.anim = 'hone'; e.face = F.p && F.p.x < e.x ? -1 : 1; e.k = 0; e.p2 = false; e.last = []; e.fall = 120; e.twice = 0; },

  think(e, F) {
    const p = F.p, atk = F.st(e).atk, [LO, HI] = bounds(F);
    if (e.p2 && FAST[e.state]) e.at += 0.35;
    e.k++; if (e.cd > 0) e.cd--;
    const fin = F.done(e), fr = F.frame(e), first = fr !== e.lf; e.lf = fr;
    // once he is berserk the rail sheds its hams now and again over Straker
    if (e.p2 && e.state !== 'berserk' && --e.fall <= 0) { ham(e, F, F.clamp(p.x + F.rnd(-60, 60), LO, HI)); e.fall = F.irnd(130, 210); }
    switch (e.state) {
      case 'hone': F.face(e); go(e, F, 'wake'); break;
      case 'wake':
        if (first && fr === 1) { F.sfx('groan'); F.shake(4); }
        if (fin) go(e, F, 'idle', 24);
        break;
      case 'idle': F.face(e); if (e.cd <= 0) choose(e, F); break;
      case 'walk': {
        F.face(e); const d = Math.abs(F.dx(e)), sp = e.p2 ? 1.0 : 0.6, nx = e.x + e.face * sp;
        if (nx > LO && nx < HI) F.walk(e, sp);
        if (first && (fr === 0 || fr === 4)) { F.sfx('step'); if (fr === 0) F.shake(1); }
        if (d < 90 || e.k > (e.p2 ? 80 : 110) || nx <= LO || nx >= HI) go(e, F, 'idle', e.wantP2 ? 0 : 4);
        break;
      }
      // ---- the chop (twice over in his berserk, stepping in after the first)
      case 'chopUp': if (fin) go(e, F, 'chopHold'); break;
      case 'chopHold': if (e.k > (e.p2 ? (e.twice ? 8 : 14) : 28)) { go(e, F, 'chop'); F.sfx('swingHeavy'); } break;
      case 'chop': {
        const h = pt(e, F, 'hand'), t = pt(e, F, 'tip');
        if (fr <= 1 && h && t) strikeW(e, F, segBox(h, t, 9), Math.round(atk * 1.3));
        if (fr === 1 && first && t) { F.sfx('thud'); F.sfx('gore'); F.shake(7); dust(F, t[0], e.y, 8); }
        if (fin) go(e, F, 'chopStuck');
        break;
      }
      case 'chopStuck': if (e.k > (e.p2 ? (e.twice ? 30 : 10) : 48)) { go(e, F, 'chopBack'); F.sfx('step'); } break;
      case 'chopBack':
        if (fin) {
          if (e.p2 && !e.twice && Math.abs(F.dx(e)) < 170) { e.twice = 1; F.face(e); const step = F.clamp(Math.abs(F.dx(e)) - 70, 0, 40); e.x = F.clamp(e.x + e.face * step, LO, HI); dust(F, e.x, e.y, 2); go(e, F, 'chopUp'); }
          else { e.twice = 0; go(e, F, 'idle', e.p2 ? 18 : 34); }
        }
        break;
      // ---- the hook
      case 'hookSwing':
        if (e.k % 16 === 1) F.sfx('swing');
        if (e.k > 40) go(e, F, 'hookThrow');
        break;
      case 'hookThrow': if (fr >= 1 && !e.fired) { e.fired = 1; e.hook = hookOut(e, F); F.sfx('swingHeavy'); } if (fin) go(e, F, 'hookWait'); break;
      case 'hookWait': if (!e.hook || e.hook.dead || e.k > 240) { if (e.hook) e.hook.dead = true; e.hook = null; go(e, F, 'hookBack'); F.sfx('door'); } break;
      case 'hookBack': if (fin) go(e, F, 'idle', 24); break;
      // ---- the cask
      case 'caskLift': if (first && fr === 1) { F.sfx('groan'); dust(F, e.x - e.face * 30, e.y, 3); } if (fin) go(e, F, 'caskBowl'); break;
      case 'caskBowl': if (fr >= 1 && !e.fired) { e.fired = 1; cask(e, F, e.lob); F.sfx('swingHeavy'); if (!e.lob) F.shake(3); } if (fin) go(e, F, 'idle', 30); break;
      // ---- half his life: berserk
      case 'berserk':
        if (first && fr === 1) { F.sfx('groan'); F.shake(8); F.freeze(5); }
        if (first && fr === 2) { e.dropped = [e.x - e.face * 64, e.y]; F.sfx('door'); dust(F, e.dropped[0], e.y, 3, IRON); }
        if (first && fr === 3) F.sfx('swing');
        if (fin) { e.wantP2 = false; go(e, F, 'idle', 10); e.fall = 90; for (let i = 0; i < 2; i++) ham(e, F, F.clamp(p.x + (i ? 1 : -1) * F.rnd(50, 90), LO, HI)); }
        break;
      // ---- berserk: the spare cleaver thrown
      case 'throwUp': if (fin) go(e, F, 'throw'); break;
      case 'throw': if (fr >= 1 && !e.fired) { e.fired = 1; cleaver(e, F); F.sfx('swingHeavy'); } if (fin) go(e, F, 'idle', 22); break;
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
    F.anim(e, 'death', true); e.state = 'death'; e.harmless = true; e.lf = -1; F.sfx('gore'); F.shake(6);
    for (const s of F.G.foeShots || []) if (s.from === e) s.dead = true;
    e.hook = null; e.knife = [e.x + e.face * 56, e.y];
    return true;
  },
  dieThink(e, F) {
    const fr = F.frame(e), first = fr !== e.lf; e.lf = fr; e.box = [e.x, -999, 1, 1];
    if (first && fr === 0) { F.sfx('groan'); F.sfx('door'); }
    if (first && fr === 3) { F.sfx('thud'); F.sfx('squelch'); F.shake(10); dust(F, e.x - e.face * 50, e.y, 8, MEAT); dust(F, e.x - e.face * 20, e.y, 6); }
    if (F.done(e)) { for (let i = -2; i <= 2; i++) dust(F, e.x - e.face * 30 + i * 18, e.y, 6, MEAT); F.spawnFx('burst_big', e.x - e.face * 30, e.y - 24); F.sfx('gore'); F.shake(6); F.gone(e); }
  },

  draw(ctx, e, sx, sy, F) {
    // the hook he threw down, and the cleaver he dropped dying
    if (e.dropped) { const x = sx + (e.dropped[0] - e.x), y = sy; chain(ctx, x + 6, y - 2, x + 36, y - 2); F.drawFrame(ctx, e, 'hook_4', x, y - 6, false, null); }
    if (e.knife) F.drawFrame(ctx, e, 'cleaver_0', sx + (e.knife[0] - e.x), sy - 6, e.face < 0, null);
    F.drawAnim(ctx, e, sx, sy);
  },
};

function choose(e, F) {
  const p = F.p, d = Math.abs(F.dx(e)), up = p.y < e.y - 56, r = Math.random();
  if (e.wantP2 && !e.p2) { e.p2 = true; e.twice = 0; go(e, F, 'berserk'); return; }
  let pick; e.lob = false;
  if (!e.p2) {
    if (up) { pick = d < 80 && p.y > e.y - 110 ? 'chopUp' : r < 0.7 ? 'caskLift' : 'walk'; e.lob = pick === 'caskLift'; }
    else if (d < 100) pick = r < 0.55 ? 'chopUp' : r < 0.8 ? 'hookSwing' : 'caskLift';
    else if (d < 230) pick = r < 0.45 ? 'hookSwing' : r < 0.8 ? 'caskLift' : 'walk';
    else pick = r < 0.5 ? 'caskLift' : 'walk';
  } else {
    if (up) pick = d < 80 && p.y > e.y - 110 ? 'chopUp' : r < 0.6 ? 'throwUp' : 'walk';
    else if (d < 110) pick = r < 0.75 ? 'chopUp' : 'throwUp';
    else if (d < 230) pick = r < 0.5 ? 'throwUp' : 'walk';
    else pick = r < 0.5 ? 'throwUp' : 'walk';
  }
  const L = e.last; if (pick !== 'walk' && L[0] === pick && L[1] === pick) pick = 'walk';
  if (pick !== 'walk') { L.unshift(pick); L.length = Math.min(L.length, 2); }
  go(e, F, pick);
}
