// The boss of ossuary: The Bone Colossus.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/ossuary.mjs -> atlas boss_ossuary.
//
// The pit's dead, heaped at the bottom of the shaft, have stood up as one: a giant skeleton grown to the waist out of its
// own bone heap in the middle of the pit floor, its skull as high as the top galleries. Galleries climb the pit's walls
// in steps toward it, the highest a stride from its skull; the skull is where it is hurt, and its fists, when they lie
// where they fell. It is drawn from its pieces each tick: the torso, the skull and jaw, and each arm a chain of bone
// from the shoulder to the hand, set by reaching for where the hand must go.
//   THE SLAM      a fist goes up over where he stands and its shadow darkens the stone under it; then it comes down,
//                 the blow running out along the floor or the gallery both ways as a wave of bone dust (jump it). The
//                 fist lies where it fell for a breath: strike it
//   THE RAKE      an open hand comes down flat at the far end of his floor or gallery, fingers scraping; then it rakes
//                 along it toward the heap at the height of his knees (jump it, or be elsewhere)
//   THE BREATH    the fire in its sockets flares and the jaw drops slowly; it breathes out splinters of bone in fans
// At half its life it heaves itself higher out of the heap with a roar, and the heap spills across the floor; it moves
// faster, slams with both fists one after the other, and learns
//   THE DEAD      it drives both hands down into the heap and the earth of the pit floor cracks at his feet; the pit's
//                 dead claw up out of the earth there (only out of the earth: on a gallery he is above them)
// It dies with the fire going out: the jaw drops away, the arms come apart into their bones, the ribs give way and what
// is left goes down into its heap and the heap into the earth.
const TILE = 16;
const SH = 96, SHY = -266, NECKY = -300, LEANK = 0.06, HUM = 190, FORE = 176, PIECE = 30, REACH = HUM + FORE - 4;
const name = (s, n) => Array.from({ length: n }, (_, i) => s + i);
const BONE = name('bone_', 32), FOREP = name('fore_', 32), FIST = name('fist_', 16), CLAW = name('claw_', 16), SHARD = name('shard_', 16).map((n) => [n]), BIT = name('bit_', 8), GRAVE = name('grave_', 5);
const TORSO = [0, 1, 2].map((l) => [0, 1].map((b) => `torso_${l}_${b}`)), SKULL = [0, 1, 2].map((l) => [0, 1, 2, 3].map((f) => `skull_${l}_${f}`)), JAW = ['jaw_0', 'jaw_1', 'jaw_2'];
const DUST = ['#4a3e4a', '#726458', '#9c8c74', '#c6b896'], SHADE = '#07050c';
const idx = (dx, dy, n) => ((Math.round((Math.atan2(dx, dy) * n) / (Math.PI * 2)) % n) + n) % n;
const T2 = (e, n) => Math.round(n * (e.p2 ? 0.75 : 1));
const dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);

export default {
  area: 'ossuary', id: 'ossuary', name: 'The Bone Colossus',
  hp: 200, atk: 13, def: 2, xp: 560, gold: [90, 170], w: 48, h: 110, weak: ['crush', 'heavy'], resist: ['slash', 'thrust'], immune: ['dark'], fly: true, armour: true, touch: 0.4, bloodless: true,

  // Galleries climb the pit's walls in steps toward the middle, each a jump above the last, the highest a stride from the
  // skull; the heap and the Colossus stand between them on the earth of the pit floor.
  arena(r, A) {
    const W = A.W, F0 = A.floor, M = (x0, x1, y) => { A.plat(x0, x1, y); A.plat(W - 1 - x1, W - 1 - x0, y); };
    M(5, 12, F0 - 4); M(11, 18, F0 - 8); M(17, 24, F0 - 12); M(23, 30, F0 - 16); M(29, 35, F0 - 20);
    A.feat('feat2', 8, F0 - 4); A.feat('feat4', W - 9, F0 - 4); A.feat('feat1', 20, F0 - 12); A.feat('feat3', W - 21, F0 - 12); A.feat('feat0', 26, F0 - 16); A.feat('feat5', W - 27, F0 - 16);
  },

  init(e, F) {
    const G = F.G, r = G.room;
    e.floor = G.rh - 2 * TILE; e.cx = (r.w * TILE) / 2; e.sink = 30; e.lean = 0; e.look = 0; e.fire = 1; e.jaw = 0; e.wide = 0;
    e.arms = [-1, 1].map((s) => ({ s, w: [e.cx + s * 240, e.floor - 40], t: [e.cx + s * 240, e.floor - 40], el: [0, 0], sh: [0, 0], hand: CLAW, hd: 0, v: [0, 0] }));
    for (const a of e.arms) rest(e, a);
    // the galleries that pass in front of it: their painted boards are laid back over it
    e.plats = []; const c0 = Math.floor(e.cx / TILE) - 14, c1 = Math.floor(e.cx / TILE) + 14;
    for (let y = 0; y < r.h; y++) for (let x = c0; x <= c1; x++) if (r.at(x, y) === 2) { const q = e.plats[e.plats.length - 1]; if (q && q.y === y && q.x1 === x - 1) q.x1 = x; else e.plats.push({ x0: x, x1: x, y }); }
    e.state = 'idle'; e.cd = 70; e.pick = 0; e.fx = []; e.graves = []; e.box = [0, 0, 0, 0]; e.gy = e.floor; e.hand = null; place(e, F);
  },

  hit(e) { if (e.state === 'rise') return false; },

  think(e, F) {
    const p = F.p, atk = F.st(e).atk;
    if (p.onGround) e.gy = p.y;
    if (!e.p2 && e.hp < e.hpMax / 2 && e.state === 'idle') { e.p2 = true; e.state = 'rise'; e.at = 0; F.sfx('groan'); F.shake(10); }
    const A = e.arms, my = A[p.x < e.cx ? 0 : 1];
    e.look = p.x < e.cx - 110 ? -1 : p.x > e.cx + 110 ? 1 : 0;
    switch (e.state) {
      case 'idle': {
        e.fire = 1; e.jaw = Math.max(0, e.jaw - 1); e.lean = 0; for (const a of A) rest(e, a);
        if (--e.cd <= 0) {
          const cyc = e.p2 ? ['slam', 'breath', 'dead', 'rake', 'slam', 'dead', 'breath', 'rake'] : ['slam', 'rake', 'breath', 'slam', 'breath', 'rake'];
          const k = cyc[e.pick++ % cyc.length]; e.at = 0; e.arm = my; e.second = false;
          if (k === 'slam') { e.state = 'slamUp'; } else if (k === 'rake') aimRake(e, F); else if (k === 'breath') e.state = 'breathTell'; else aimDead(e, F);
        }
        break; }
      // ---- the slam: the fist up over him, its shadow on the stone, then down
      case 'slamUp': {
        const a = e.arm, T = T2(e, e.second ? 34 : 46); e.lean = a.s; a.hand = FIST; a.hd = 180;
        if (e.at <= T - 16) { e.sx = p.x; e.sy = e.gy; }                      // it follows him until the last moments
        const sy = surface(F, e.sx, e.sy), x = reachX(e, a, e.sx, sy - 66); e.sx = x; e.ssy = sy;
        a.t[0] = x; a.t[1] = Math.min(sy - 230, e.floor - 330); go(a, 7);
        if (e.at % 6 === 0) F.debris(a.w[0] + F.rnd(-30, 30), a.w[1] - 20, 1, DUST); if (e.at === 6) F.sfx('groan');
        if (e.at >= T) { e.state = 'smash'; e.at = 0; a.v[1] = 2; F.sfx('swingHeavy'); }
        break; }
      case 'smash': {
        const a = e.arm; a.hd = 0; a.v[1] = Math.min(18, a.v[1] + 1.8); a.w[0] += (e.sx - a.w[0]) * 0.3; a.w[1] += a.v[1]; a.t[0] = a.w[0]; a.t[1] = a.w[1];
        strike(F, e, [a.w[0] - 40, a.w[1], 80, 80], Math.round(atk * 1.3));
        if (a.w[1] + 66 >= e.ssy) { a.w[1] = a.t[1] = e.ssy - 66; e.state = 'down'; e.at = 0; e.hand = a; F.shake(11); F.sfx('thud'); F.debris(a.w[0], e.ssy - 4, 10, DUST);
          for (const d of [-1, 1]) F.shoot(e, { x: a.w[0] + d * 40, y: e.ssy - 9, vx: d * 3.4, vy: 0, r: 8, life: T2(e, 46), dmg: Math.round(atk * 0.7), ghost: true, draw: drawWave, think: waveThink }); }
        break; }
      case 'down': { const a = e.arm; if (e.at % 20 === 0) F.debris(a.w[0] + F.rnd(-30, 30), e.ssy - 4, 1, DUST);
        if (e.at >= T2(e, 58)) { e.hand = null; if (e.p2 && !e.second) { e.second = true; e.arm = A[e.arm === A[0] ? 1 : 0]; e.state = 'slamUp'; e.at = 0; } else back(e, F); }
        break; }
      // ---- the rake: an open hand flat at the far end of his ground, then along it
      case 'rakeTell': { const a = e.arm; a.hand = CLAW; a.hd = a.dir > 0 ? 90 : 270; a.t[0] = e.rx0; a.t[1] = e.ry - 22; go(a, 8); e.lean = a.s;
        if (e.at % 4 === 0) F.debris(a.w[0] + a.dir * F.rnd(40, 110), e.ry - 2, 1, DUST); if (e.at === 10) F.sfx('groan');
        if (e.at >= T2(e, 40)) { e.state = 'rake'; e.at = 0; F.sfx('swingHeavy'); } break; }
      case 'rake': { const a = e.arm, sp = e.p2 ? 10 : 8; a.t[0] = e.rx1; go(a, sp); const x0 = a.w[0], x1 = a.w[0] + a.dir * 118;
        strike(F, e, [Math.min(x0, x1), e.ry - 46, Math.abs(x1 - x0), 46], Math.round(atk * 1.1)); if (e.at % 3 === 0) F.debris(x1, e.ry - 2, 1, DUST);
        if (Math.abs(a.w[0] - e.rx1) < 2 || e.at > 70) back(e, F); break; }
      // ---- the breath of splinters
      case 'breathTell': e.fire = 2; e.jaw = Math.min(14, e.at * 0.35); if (e.at === 4) F.sfx('groan'); if (e.at % 5 === 0) F.debris(mouth(e, 0) + F.rnd(-10, 10), mouth(e, 1), 1, DUST);
        if (e.at >= T2(e, 42)) { e.state = 'breath'; e.at = 0; } break;
      case 'breath': { e.fire = 2; e.jaw = 14; const beat = T2(e, 18), n = e.p2 ? 7 : 5;
        if (e.at % beat === 1 && e.at < beat * 3) { const mx = mouth(e, 0), myy = mouth(e, 1), a0 = Math.atan2(p.x - mx, p.y - 30 - myy) + (e.at > beat ? (e.at > 2 * beat ? -0.1 : 0.1) : 0);
          for (let i = 0; i < n; i++) { const a = a0 + (i - (n - 1) / 2) * 0.17, vx = Math.sin(a) * 3.7, vy = Math.cos(a) * 3.7; F.shoot(e, { x: mx, y: myy, vx, vy, r: 5, dmg: Math.round(atk * 0.7), life: 220, frames: SHARD[idx(vx, vy, 16)], dur: 99, parry: true, onEnd: (s, F2) => F2.debris(s.x, s.y, 2, DUST) }); }
          F.sfx('shot'); }
        if (e.at >= beat * 3 + 10) back(e, F); break; }
      // ---- phase two: it heaves itself higher; the dead out of the earth
      case 'rise': e.fire = 2; e.jaw = Math.min(16, e.jaw + 1); e.wide = 1; for (const a of A) { a.t[0] = e.cx + a.s * 200; a.t[1] = e.floor - 30; go(a, 4); }
        if (e.at > 10 && e.at <= 90) e.sink = 30 - (e.at - 10) * 0.5; if (e.at % 8 === 0) { F.shake(5); spill(e, F, e.cx + F.rnd(-200, 200), e.floor - 30, 2); } if (e.at === 30) F.sfx('groan');
        if (e.at >= 110) back(e, F); break;
      case 'deadTell': for (const a of A) { a.hand = CLAW; a.hd = 0; a.t[0] = e.cx + a.s * 130; a.t[1] = e.floor - 26; go(a, 7); }
        if (e.at === 14) { F.shake(8); F.sfx('thud'); } if (e.at > 14 && e.at % 4 === 0) for (const g of e.graves) F.debris(g.x + F.rnd(-8, 8), e.floor - 2, 1, DUST);
        if (e.at >= T2(e, 50)) { e.state = 'dead'; e.at = 0; F.sfx('squelch'); } break;
      case 'dead': for (const g of e.graves) { g.t++; if (g.t > 6 && g.t < 46) strike(F, e, [g.x - 12, e.floor - 54, 24, 54], Math.round(atk * 0.9)); }
        if (e.at >= 60) { e.graves.length = 0; back(e, F); } break;
      case 'back': for (const a of A) { rest(e, a); go(a, 6); } e.jaw = Math.max(0, e.jaw - 1); if (e.at >= 24) { e.state = 'idle'; e.at = 0; e.cd = T2(e, 50 + F.irnd(0, 40)); } break;
    }
    for (const a of A) { if (e.state === 'idle') go(a, 3); pose(e, a); }
    effects(e, F);
    place(e, F);
  },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G, bx = e.cx - cx, by = e.floor + e.sink - cy, lean = e.lean, br = (e.t >> 5) & 1, A = e.arms;
    const clip = e.dying && e.down > 0; if (clip) { ctx.save(); ctx.beginPath(); ctx.rect(0, 0, ctx.canvas.width, Math.round(e.floor - cy) + 2); ctx.clip(); }
    const dn = e.down || 0;
    F.drawFrame(ctx, e, e.crumble ? `crumble_${e.crumble}` : TORSO[lean + 1][br], bx, by + dn, false);
    const nx = bx - lean * NECKY * LEANK, ny = by + NECKY + dn + (e.skullY || 0) + (br ? 1 : 0);
    if (!e.jawGone) F.drawFrame(ctx, e, JAW[e.look + 1], nx + e.look * 2, ny - 8 + Math.round(e.jaw), false);
    F.drawFrame(ctx, e, SKULL[e.look + 1][e.fire + 1], nx, ny, false);
    // the galleries in front of it: their boards laid back over the torso
    const art = G.art && G.art.img && G.art.img.tiles;
    if (art && !e.dying) for (const q of e.plats) { const x0 = q.x0 * TILE, w = (q.x1 - q.x0 + 1) * TILE, y0 = q.y * TILE, h = 22;
      for (let i = Math.floor(x0 / 1024); i <= Math.floor((x0 + w - 1) / 1024) && i < art.length; i++) { const a = Math.max(x0, i * 1024), b = Math.min(x0 + w, (i + 1) * 1024); ctx.drawImage(art[i], a - i * 1024, y0, b - a, h, Math.round(a - cx), Math.round(y0 - cy), b - a, h); } }
    F.drawFrame(ctx, e, e.wide ? 'heap_1' : 'heap_0', bx, e.floor + 4 - cy + Math.round(e.heapDown || 0), false);
    if (clip) ctx.restore();
    // the dead clawing up out of the earth, and the shadow of a fist that is coming down
    for (const g of e.graves) { const k = g.t < 0 ? 0 : g.t < 6 ? 1 : g.t < 12 ? 2 : g.t < 40 ? 3 : 4; if (g.t < 0 && (g.t & 4)) continue; F.drawFrame(ctx, e, GRAVE[k], g.x - cx, e.floor - cy, g.x < e.cx, null); }
    if (e.state === 'slamUp') { const w = 20 + Math.min(40, e.at), y = Math.round(e.ssy - cy) - 2; ctx.fillStyle = SHADE; for (let i = -w; i < w; i += 2) { const h = Math.abs(i) < w * 0.6 ? 2 : 1; if ((i >> 1) & 1 || Math.abs(i) < w * 0.5) ctx.fillRect(Math.round(e.sx - cx) + i, y - h + 1, 2, h); } }
    if (!e.armsGone) for (const a of A) drawArm(ctx, e, a, cx, cy, F);
    for (const f of e.fx) if (f.k === 'bit') F.drawFrame(ctx, e, BIT[f.h & 7], f.x - cx, f.y - cy, false, null);
    if (e.jawGone && e.jawf) F.drawFrame(ctx, e, JAW[1], e.jawf.x - cx, e.jawf.y - cy, false, null);
  },

  die(e, F) {
    e.state = 'death'; e.dt = 0; e.fire = 0; e.graves.length = 0; e.hand = null; F.G.foeShots = (F.G.foeShots || []).filter((s) => s.from !== e); F.shake(12); F.sfx('die');
    return true;
  },
  dieThink(e, F) {
    e.dt++; const d = e.dt;
    if (d === 20) { e.fire = -1; e.jawGone = true; e.jawf = { x: e.x + e.look * 2, y: e.floor + e.sink + NECKY + 4 + e.jaw, vy: -1 }; F.sfx('door'); }
    if (e.jawf) { const j = e.jawf; j.vy = Math.min(8, j.vy + 0.3); j.y = Math.min(e.floor - 4, j.y + j.vy); }
    if (d === 40) { e.armsGone = true; F.shake(10); F.sfx('thud'); for (const a of e.arms) breakArm(e, a, F); }
    if (d === 60 || d === 80 || d === 100) { e.crumble = (e.crumble || 0) + 1; F.shake(6); F.sfx('squelch'); for (let i = 0; i < 6; i++) loose(e, e.cx + F.rnd(-80, 80), e.floor + e.sink - F.rnd(150, 260), F); }
    if (d > 100) { e.skullY = Math.min(250, (e.skullY || 0) + Math.max(0, d - 100) * 0.12); }
    if (d > 130) { e.down = (e.down || 0) + 0.9; if (d > 170) e.heapDown = (e.heapDown || 0) + 0.6; if (d % 9 === 0) F.debris(e.cx + F.rnd(-180, 180), e.floor - 4, 3, DUST); if (d % 30 === 0) F.shake(4); }
    if (d > 200 && e.fx.length && d % 2 === 0) { const f = e.fx[F.irnd(0, e.fx.length - 1)]; f.dead = true; F.debris(f.x, f.y, 1, DUST); e.fx = e.fx.filter((q) => !q.dead); }   // the loose bones crumble to dust
    if (d < 40 && d % 6 === 0) F.debris(e.cx + F.rnd(-90, 90), e.floor + e.sink - F.rnd(60, 280), 2, DUST);
    for (const a of e.arms) { a.t[1] += 0; pose(e, a); }
    effects(e, F);
    if (d > 290) F.gone(e);
  },
};

// ------------------------------------------------------------------------------------------------ the arms
// where an arm's hand rests between blows: on the heap at its side, fingers down, swaying a little
function rest(e, a) { a.hand = CLAW; a.hd = a.s * 25; a.t[0] = e.cx + a.s * 236; a.t[1] = e.floor - 44 + Math.sin(e.t * 0.04 + a.s) * 4; }
// move the wrist toward its target at speed v
function go(a, v) { const dx = a.t[0] - a.w[0], dy = a.t[1] - a.w[1], d = Math.hypot(dx, dy); if (d <= v) { a.w[0] = a.t[0]; a.w[1] = a.t[1]; } else { a.w[0] += (dx / d) * v; a.w[1] += (dy / d) * v; } }
// the shoulder from the torso's lean; the wrist kept within reach; the elbow out to the side and up
function pose(e, a) {
  const by = e.floor + e.sink + (e.down || 0); a.sh[0] = e.cx + a.s * SH - e.lean * SHY * LEANK; a.sh[1] = by + SHY;
  let dx = a.w[0] - a.sh[0], dy = a.w[1] - a.sh[1], d = Math.hypot(dx, dy);
  if (d > REACH) { dx *= REACH / d; dy *= REACH / d; d = REACH; a.w[0] = a.sh[0] + dx; a.w[1] = a.sh[1] + dy; } else if (d < 60) {
      const bearing = d ? Math.atan2(dy, dx) : Math.PI / 2;
      dx = 60 * Math.cos(bearing); dy = 60 * Math.sin(bearing); d = 60;
      a.w[0] = a.sh[0] + dx; a.w[1] = a.sh[1] + dy;
    }
  const k = Math.acos(Math.max(-1, Math.min(1, (HUM * HUM + d * d - FORE * FORE) / (2 * HUM * d)))), b = Math.atan2(dy, dx);
  const x1 = a.sh[0] + HUM * Math.cos(b + k), y1 = a.sh[1] + HUM * Math.sin(b + k), x2 = a.sh[0] + HUM * Math.cos(b - k), y2 = a.sh[1] + HUM * Math.sin(b - k);
  const s1 = a.s * (x1 - a.sh[0]) - (y1 - a.sh[1]) * 0.6, s2 = a.s * (x2 - a.sh[0]) - (y2 - a.sh[1]) * 0.6;
  // The upper arm cannot flip to the opposite solution mid-stroke.
  // Pick the bend side at spawn and keep both bone lengths fixed.
  if (a.outward == null) a.outward = s1 >= s2;
  if (a.outward) { a.el[0] = x1; a.el[1] = y1; } else { a.el[0] = x2; a.el[1] = y2; }
}
// the farthest a hand can go along a line at height y, from that arm's shoulder
function reachX(e, a, x, y) { const shx = e.cx + a.s * SH, shy = e.floor + e.sink + SHY, dy = y - shy, m = Math.sqrt(Math.max(0, (REACH - 10) ** 2 - dy * dy)); return Math.max(shx - m, Math.min(shx + m, x)); }
function drawArm(ctx, e, a, cx, cy, F) {
  seg(ctx, e, F, a.sh, a.el, HUM, BONE, cx, cy); seg(ctx, e, F, a.el, a.w, FORE, FOREP, cx, cy);
  F.drawFrame(ctx, e, 'kshoulder', a.sh[0] - cx, a.sh[1] - cy, false); F.drawFrame(ctx, e, 'kelbow', a.el[0] - cx, a.el[1] - cy, false); F.drawFrame(ctx, e, 'kwrist', a.w[0] - cx, a.w[1] - cy, false);
  // the hand at its heading: the left arm's hands are the right's, mirrored
  const i = Math.round((((a.hd % 360) + 360) % 360) / 22.5) % 16, k = a.s > 0 ? i : (16 - i) % 16;
  F.drawFrame(ctx, e, a.hand[k], a.w[0] - cx, a.w[1] - cy, a.s < 0);
}
function seg(ctx, e, F, A, B, L, P, cx, cy) {
  const dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy) || 1, n = Math.max(1, Math.ceil(d / PIECE)), f = P[idx(dx, dy, 32)];
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n; F.drawFrame(ctx, e, f, A[0] + dx * t - cx, A[1] + dy * t - cy, false); }
}
function breakArm(e, a, F) {
  for (const [A, B] of [[a.sh, a.el], [a.el, a.w]]) for (let t = 0.1; t < 1; t += 0.2) loose(e, A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, F);
  for (let i = 0; i < 4; i++) loose(e, a.w[0] + F.rnd(-20, 20), a.w[1] + F.rnd(0, 40), F);
}
function loose(e, x, y, F) { e.fx.push({ k: 'bit', x, y, vx: F.rnd(-2, 2), vy: F.rnd(-3, 0), h: F.irnd(0, 7), t: 0 }); }

// ------------------------------------------------------------------------------------------------ aims and effects
function surface(F, x, y) { const f = F.floorAt(x, y - 8, y + 8); return f === null ? F.floorAt(x, y, 4000) ?? y : f; }
function aimRake(e, F) {
  const p = F.p, a = e.arms[p.x < e.cx ? 0 : 1], ry = e.gy, out = a.s;    // from outside him, inward toward the heap
  e.arm = a; a.dir = -out; e.ry = ry; e.rx0 = reachX(e, a, p.x + out * 150 - a.dir * 0, ry - 22); e.rx1 = reachX(e, a, p.x - out * 190, ry - 22);
  if (Math.abs(e.rx1 - e.rx0) < 120) e.rx1 = reachX(e, a, e.rx0 - out * 240, ry - 22);
  e.state = 'rakeTell';
}
function aimDead(e, F) {
  const p = F.p, W = F.G.rw; e.graves.length = 0;
  for (const o of [-84, -28, 28, 84]) { const x = Math.max(6 * TILE, Math.min(W - 6 * TILE, p.x + o)); e.graves.push({ x, t: -T2(e, 50) }); }
  e.state = 'deadTell';
}
function back(e) { e.state = 'back'; e.at = 0; e.lean = 0; }
const mouth = (e, k) => (k ? e.floor + e.sink + NECKY - 4 + e.jaw : e.cx - e.lean * NECKY * LEANK + e.look * 8);
function spill(e, F, x, y, n) { for (let i = 0; i < n; i++) loose(e, x + F.rnd(-10, 10), y, F); }
function strike(F, e, b, dmg) { F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg); }
// the wave of bone dust running out from a blow along the boards or the floor (it stops where they end)
function waveThink(s, F) { if (F.floorAt(s.x, s.y, s.y + 14) === null) s.dead = true; }
function drawWave(ctx, s, x, y) { const h = 6 + ((s.t >> 1) % 3) * 2; for (let i = 0; i < 4; i++) { ctx.fillStyle = DUST[(i + (s.t >> 2)) & 3]; ctx.fillRect(Math.round(x) - 8 + i * 4, Math.round(y) + 9 - h + ((i * 3 + s.t) % 4), 3, h); } }
function effects(e, F) {
  let dead = false;
  for (const f of e.fx) { f.t++; f.vy = Math.min(7, f.vy + 0.3); f.x += f.vx; f.y += f.vy; if (f.t % 6 === 0) f.h++; if (f.y >= e.floor - 3) { f.y = e.floor - 3; f.vy *= -0.35; f.vx *= 0.6; if (Math.abs(f.vy) < 0.6) { f.vy = 0; f.vx = 0; } } if (f.t > 260) f.dead = dead = true; }
  if (dead) e.fx = e.fx.filter((f) => !f.dead);
  for (const g of e.graves) if (g.t < 0) g.t++;
}
// what he can strike: the skull, or the fist lying where it fell if he is nearer to that; touching a fallen fist does no harm
function place(e, F) {
  const p = F.p, nx = e.cx - e.lean * NECKY * LEANK, ny = e.floor + e.sink + NECKY - 70, b = e.box;
  const h = e.hand, far = !h || dist(p.x, p.y - 27, nx, ny) < dist(p.x, p.y - 27, h.w[0], h.w[1] + 40);
  if (far) { b[0] = nx - 48; b[1] = ny - 52; b[2] = 96; b[3] = 104; e.harmless = false; } else { b[0] = h.w[0] - 42; b[1] = h.w[1] + 4; b[2] = 84; b[3] = 76; e.harmless = true; }
  e.x = b[0] + b[2] / 2; e.y = b[1] + b[3]; e.face = p.x < e.x ? -1 : 1;
}
