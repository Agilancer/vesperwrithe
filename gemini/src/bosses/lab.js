// The boss of lab: The Homunculus Choir.
// A boss module: see the contract at the top of src/bosses/index.js. Art: tools/art/bosses/lab.mjs -> atlas boss_lab.
//
// A cucurbit of green glass the size of a cart walks the laboratory on three brass legs; three homunculi curl in its
// liquor and sing through the horn on its helm. Its body (the glass) is what a blade can hurt; the legs are brass.
//   THE NOTE      they press to the glass with their mouths wide and the horn swings down at the boards and kindles;
//                 then a ring of sound runs along the floor (jump it), and a second behind it
//   THE SPIT      the liquor boils and the beak lifts and swells; it lobs globs of the liquor that burn where they land
//                 and leave puddles that go on burning for a while
//   THE STAMP     near it, one leg lifts high and follows you, trembling; then it comes down. The body sinks low while
//                 the foot is set, and the glass is in reach.
// At half its life the glass cracks and they shriek. It moves and sings faster, it leaks (a trail of burning drips
// wherever it walks), the note runs both ways, and they learn
//   THE CHORUS    arms up, eyes lit; rings glow on the boards under you and beside you, then pillars of sound go up
// It dies with the cracks running all over it: the legs fold, the glass bursts, the three slide out onto the boards.
const TILE = 16;
// the rig, as tools/art/bosses/lab.mjs draws it
const THIGH = 58, SHIN = 66, NA = 32, STEP = 360 / NA, RB = 46, RV = 41, ANKLE = 10;
const HIPS = { front: [34, 24], back: [-34, 24], mid: [4, 30] }, REST = { front: 72, back: -72, mid: 18 };
const name = (s, n) => Array.from({ length: n }, (_, i) => s + i);
const TH = name('thigh_', NA), SH = name('shin_', NA), THF = name('thighF_', NA), SHF = name('shinF_', NA);
const GLOB = name('glob_', 16).map((n) => [n]), WAVE = name('wave_', 3), SHARD = name('shard_', 8), PUD = name('pud_', 3), PIL = name('pillar_', 4);
const idx = (dx, dy, n) => ((Math.round((Math.atan2(dx, dy) * n) / (Math.PI * 2)) % n) + n) % n;   // dir(): 0 down, n/4 forward
const T2 = (e, n) => Math.round(n * (e.p2 ? 0.72 : 1));
const hitBox = (F, e, b, dmg) => F.strike(e, e.face > 0 ? [b[0] - e.x, b[1] - e.y, b[2], b[3]] : [e.x - b[0] - b[2], b[1] - e.y, b[2], b[3]], dmg);
const LIQ = ['#2a6a34', '#4c923c', '#8cbc4c', '#d0e888'], GLASS = ['#3a7a86', '#76b2b0', '#c8ecdc'];

export default {
  area: 'lab', id: 'lab', name: 'The Homunculus Choir',
  hp: 190, atk: 12, def: 2, xp: 380, gold: [70, 130], w: 44, h: 80, weak: ['crush', 'heavy'], resist: ['fire'], fly: true, armour: true, touch: 0.4, bloodless: true,

  // Benches by the doors and shelves of glassware over them, climbing in two lanes on each side; a catwalk across the
  // vault, high over the Choir's helm, joins the top shelves. The floor between is its own: it walks there.
  arena(r, A) {
    const W = A.W, F0 = A.floor;
    for (const n of [4, 8, 12, 16]) { if (F0 - n < 5) break; const x0 = n % 8 === 4 ? 6 : 12; A.plat(x0, x0 + 4, F0 - n); A.plat(W - 1 - x0 - 4, W - 1 - x0, F0 - n); }
    if (F0 - 16 >= 5) A.plat(19, W - 20, F0 - 16);
    A.feat('feat1', 9, F0); A.feat('feat5', W - 10, F0); A.feat('feat0', 8, F0 - 4); A.feat('feat4', W - 9, F0 - 4); A.feat('feat2', 14, F0 - 8); A.feat('feat3', W - 15, F0 - 8);
    if (F0 - 16 >= 5) { A.feat('feat0', 26, F0 - 16); A.feat('feat2', W >> 1, F0 - 16); A.feat('feat4', W - 27, F0 - 16); }
  },

  init(e, F) {
    const G = F.G, floor = G.rh - 2 * TILE;
    e.hipH = Math.min(92, floor - 24 - 2 * TILE - 108); e.bx = e.x; e.base = e.by = floor - e.hipH - 24; e.sink = 0; e.face = -1; e.vx = 0;
    e.legs = {}; for (const k of ['front', 'back', 'mid']) e.legs[k] = { k, fx: e.bx + e.face * REST[k], fy: floor - ANKLE, up: 0, step: 0, from: 0, to: 0, lift: 0, far: k === 'mid' };
    e.fx = []; e.pud = []; e.state = 'walk'; e.cd = 90; e.pick = 0; e.scd = 0; e.mouth = null; e.box = [0, 0, 0, 0]; e.leak = 60; place(e);
  },

  think(e, F) {
    const p = F.p, G = F.G, floor = G.rh - 2 * TILE, M = e.mouth || (e.mouth = F.an({ atlas: e.atlas, kind: e.kind, anim: 'mouth' })) || { spit: [70, -100], song: [64, -40] };
    if (!e.p2 && e.hp < e.hpMax / 2 && (e.state === 'walk' || e.state === 'hurt')) { e.p2 = true; go(e, F, 'shriek'); e.n = 0; F.shake(8); F.sfx('groan'); F.debris(e.bx - 20, e.by - 20, 12, GLASS); }
    const dx = p.x - e.bx, ad = Math.abs(dx), sp = e.p2 ? 1.25 : 0.9, lo = 21 * TILE, hi = G.rw - 21 * TILE;
    let want = 0;
    switch (e.state) {
      case 'hurt': if (F.done(e)) go(e, F, 'walk'); break;
      case 'walk': {
        F.anim(e, 'idle'); if (ad > 20) e.face = Math.sign(dx);
        // it keeps a few strides off him to sing and spit; up close it stamps
        const keep = 170; want = ad > keep + 40 ? Math.sign(dx) : ad < keep - 60 && e.scd > 0 ? -Math.sign(dx) : 0;
        if (e.scd > 0) e.scd--;
        if (--e.cd <= 0) {
          const near = ad < 150 && e.scd <= 0, cyc = e.p2 ? ['sing', 'spit', 'chorus', 'spit', 'sing', 'chorus'] : ['sing', 'spit', 'spit', 'sing'];
          if (near) { e.state = 'lift'; e.leg = e.legs[Math.sign(dx) === e.face ? 'front' : 'back']; e.leg.step = 0; e.leg.up = 1; e.n = 0; e.scd = 240; F.sfx('groan'); }
          else { const k = cyc[e.pick++ % cyc.length]; go(e, F, k); e.n = 0; F.sfx(k === 'spit' ? 'squelch' : k === 'chorus' ? 'rise' : 'groan'); if (k === 'chorus') marks(e, F); }
        }
        break; }
      // ---- the note
      case 'sing': if (F.done(e)) { go(e, F, 'song'); e.n = 0; } break;
      case 'song': {
        const every = T2(e, 34), n = e.p2 ? 3 : 2;
        if (e.n % every === 0 && e.n < every * n) { const x = e.bx + e.face * M.song[0]; note(e, F, x, e.face); if (e.p2) note(e, F, e.bx - e.face * 40, -e.face); F.sfx('cast'); F.shake(3); }
        if (++e.n > every * n) rest(e, F, 60); break; }
      // ---- the spit
      case 'spit': if (F.done(e)) { go(e, F, 'spat'); e.n = 0; } break;
      case 'spat':
        if (e.at === 1) { const mx = e.bx + e.face * M.spit[0], my = e.by + M.spit[1], n = e.p2 ? 5 : 3;
          for (let i = 0; i < n; i++) { const tx = p.x + (i - (n - 1) / 2) * 46 + F.rnd(-6, 6), T = F.clamp(Math.abs(tx - mx) / 3.2, 40, 64), g = 0.16, ty = floor - 4;
            lob(e, F, mx, my, (tx - mx) / T, (ty - my - 0.5 * g * T * T) / T, g); }
          F.sfx('shot'); }
        if (F.done(e)) rest(e, F, 70); break;
      // ---- the stamp: the leg up and following him, then down
      case 'lift': {
        const L = e.leg, track = T2(e, 30), hold = 10; e.n++;
        const tx = F.clamp(p.x, e.bx - 130, e.bx + 130), ty = e.by + 6;
        if (e.n <= track) { L.fx += (tx - L.fx) * 0.12; L.fy += (ty - L.fy) * 0.15; L.fx += Math.sin(e.n * 1.3) * 0.8; }
        if (e.n === track) F.sfx('tick');
        if (e.n > track + hold) { e.state = 'stamp'; L.vy = 2; }
        break; }
      case 'stamp': {
        const L = e.leg; L.vy = Math.min(14, L.vy + 2.4); L.fy += L.vy; const gy = floor - ANKLE;
        hitBox(F, e, [L.fx - 18, L.fy - 6, 36, 22], Math.round(F.st(e).atk * 1.3));
        if (L.fy >= gy) { L.fy = gy; L.up = 0; e.state = 'set'; go(e, F, 'brace'); e.state = 'set'; e.n = 0; F.shake(9); F.sfx('thud'); F.spawnFx('dust', L.fx - 12, floor); F.spawnFx('dust', L.fx + 12, floor); F.debris(L.fx, floor - 2, 6, ['#45271a', '#653c22', '#8f662a']);
          hitBox(F, e, [L.fx - 34, floor - 16, 68, 16], Math.round(F.st(e).atk * 0.8)); }
        break; }
      case 'set': e.n++; e.sink = Math.min(26, e.sink + 2.5); if (e.n > T2(e, 50)) { e.sinkBack = true; rest(e, F, 40); } break;
      // ---- phase two
      case 'shriek': if (++e.n % 12 === 0) F.shake(4); if (e.n > 40) rest(e, F, 30); break;
      case 'chorus': {
        e.n++; const fuse = T2(e, 56);
        if (e.n === fuse) { F.shake(6); F.sfx('rise'); }
        for (const f of e.fx) if (f.k === 'mark' && e.n >= fuse && e.n < fuse + 34 && e.n >= fuse + 4) hitBox(F, e, [f.x - 13, f.y - 200, 26, 200], Math.round(F.st(e).atk * 1.1));
        if (e.n > fuse + 40) { e.fx = e.fx.filter((f) => f.k !== 'mark'); rest(e, F, 60); }
        break; }
    }
    if (e.sinkBack && e.sink > 0) { e.sink = Math.max(0, e.sink - 1); if (!e.sink) e.sinkBack = false; }
    // the body walks; the feet follow it a step at a time
    e.vx += (want * sp - e.vx) * 0.08; if (e.state !== 'walk') e.vx *= 0.8;
    e.bx = F.clamp(e.bx + e.vx, lo, hi);
    legs(e, F, floor);
    // the leak: drips from the crack that burn where they fall
    if (e.p2 && --e.leak <= 0) { e.leak = F.irnd(26, 44); e.fx.push({ k: 'drip', x: e.bx - e.face * 16 + F.rnd(-10, 10), y: e.by + RV - 6, vy: 0 }); }
    effects(e, F, floor);
    place(e);
  },

  hit(e, dmg, a, F) { if (e.state === 'shriek') return false; if (e.state === 'walk' && dmg >= 8 && F.rnd() < 0.3) { F.anim(e, 'hurt', true); e.state = 'hurt'; } },

  draw(ctx, e, sx, sy, F) {
    const cx = e.x - sx, cy = e.y - sy, G = F.G;
    for (const f of e.pud) F.drawFrame(ctx, e, PUD[f.i], f.x - cx, f.y - cy, false, null);
    for (const f of e.fx) if (f.k === 'mark') { const n = e.n, fuse = T2(e, 56); if (n < fuse) F.drawFrame(ctx, e, n % 10 < 5 ? 'mark_0' : 'mark_1', f.x - cx, f.y - cy, false, null);
      else { const t = n - fuse, k = t < 4 ? 0 : t < 32 ? 1 + ((t >> 2) & 1) : 3; F.drawFrame(ctx, e, PIL[k], f.x - cx, f.y - cy, false, null); } }
    const far = e.legs.mid; leg(ctx, e, F, far, cx, cy);
    if (!e.burst) {
      const x = Math.round(e.bx - cx), y = Math.round(e.by - cy);
      F.drawAnim(ctx, e, x, y);
      if (e.p2 || e.state === 'death') F.drawFrame(ctx, e, e.state === 'death' && e.dt > 14 ? 'crack_2' : 'crack_1', x, y, e.face < 0, null);
    } else F.drawFrame(ctx, e, 'wreck', Math.round(e.bx - cx), Math.round(G.rh - 2 * TILE - cy), e.face < 0, null);
    leg(ctx, e, F, e.legs.back, cx, cy); leg(ctx, e, F, e.legs.front, cx, cy);
    for (const f of e.fx) {
      if (f.k === 'drip') { ctx.fillStyle = LIQ[2]; ctx.fillRect(Math.round(f.x - cx), Math.round(f.y - cy), 2, 3); }
      else if (f.k === 'shard') F.drawFrame(ctx, e, SHARD[idx(f.vx, f.vy, 8)], f.x - cx, f.y - cy, false, null);
      else if (f.k === 'hom') F.drawFrame(ctx, e, 'hom_' + f.s, f.x - cx, f.y - cy, f.vx < 0, null);
    }
  },

  die(e, F) {
    e.state = 'death'; F.anim(e, 'death', true); e.dt = 0; e.vx = 0; e.fx = e.fx.filter((f) => f.k === 'drip');
    F.G.foeShots = (F.G.foeShots || []).filter((s) => s.from !== e); F.shake(10); F.sfx('die');
    return true;
  },
  dieThink(e, F) {
    const G = F.G, floor = G.rh - 2 * TILE; e.dt++;
    if (e.dt < 40) { if (e.dt % 6 === 0) { F.debris(e.bx + F.rnd(-30, 30), e.by + F.rnd(-30, 20), 4, GLASS); F.shake(3); } e.sink = Math.min(30, e.sink + 0.6); }
    if (e.dt === 40) {   // the glass goes
      e.burst = true; F.shake(16); F.sfx('squelch'); F.sfx('door'); F.spawnFx('burst_big', e.bx, e.by); F.spawnFx('burst_big', e.bx - 20, e.by + 10);
      for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; e.fx.push({ k: 'shard', x: e.bx + Math.cos(a) * 30, y: e.by + Math.sin(a) * 28, vx: Math.cos(a) * F.rnd(1.5, 4), vy: Math.sin(a) * F.rnd(1.5, 4) - 2, t: 0 }); }
      for (let i = 0; i < 3; i++) e.fx.push({ k: 'hom', x: e.bx + (i - 1) * 22, y: e.by + 10, vx: (i - 1) * 1.4 + F.rnd(-0.4, 0.4), vy: -2 - i * 0.4, s: 0, t: 0 });
      e.pud.push({ x: e.bx, y: floor, i: 1, t: 0, life: 400, harmless: true }, { x: e.bx - 30, y: floor, i: 0, t: 0, life: 400, harmless: true }, { x: e.bx + 34, y: floor, i: 2, t: 0, life: 400, harmless: true });
    }
    if (e.burst) e.sink = Math.min(e.hipH - 10, e.sink + 3);   // the legs fold under what is left
    legs(e, F, floor); effects(e, F, floor); place(e);
    if (e.dt > 200) F.gone(e);
  },
};

function go(e, F, s) { e.state = s; F.anim(e, s, true); }
function rest(e, F, n) { e.state = 'walk'; e.cd = T2(e, n + F.irnd(0, 40)); F.anim(e, 'idle'); }
function place(e) { e.by = e.base + e.sink; e.x = e.bx; e.y = e.by + RV; const b = e.box; b[0] = e.bx - RB + 4; b[1] = e.by - RV + 4; b[2] = 2 * RB - 8; b[3] = 2 * RV - 6; }

// the feet: each keeps its place on the boards until the body has gone too far past it, then steps (one at a time)
function legs(e, F, floor) {
  const gy = floor - ANKLE, any = Object.values(e.legs).some((L) => L.step > 0);
  for (const L of Object.values(e.legs)) {
    if (e.leg === L && (e.state === 'lift' || e.state === 'stamp')) continue;
    if (e.state === 'death') { const rx = e.bx + e.face * REST[L.k] * (e.burst ? 1.25 : 1); L.fx += (rx - L.fx) * 0.1; L.fy = gy; L.up = 0; L.step = 0; continue; }
    const rest = e.bx + e.face * REST[L.k];
    if (L.step > 0) {
      L.step++; const t = Math.min(1, L.step / 16); L.fx = L.from + (L.to - L.from) * t; L.fy = gy - Math.sin(t * Math.PI) * 20; L.up = 1;
      if (t >= 1) { L.step = 0; L.up = 0; L.fy = gy; F.sfx('step'); if (!L.far) F.debris(L.fx, floor - 2, 2, ['#45271a', '#653c22']); }
    } else if (!any && Math.abs(L.fx - rest) > 34) { L.step = 1; L.from = L.fx; L.to = rest + Math.sign(rest - L.fx) * 26; }
  }
}
function leg(ctx, e, F, L, cx, cy) {
  const hp = HIPS[L.k], hx = e.bx + e.face * hp[0], hy = e.by + hp[1], fx = L.fx, fy = L.fy;
  // the knee: above the line from hip to foot, out away from the body
  let dx = hx - fx, dy = hy - fy, d = Math.hypot(dx, dy); const dmax = THIGH + SHIN - 1, dmin = Math.abs(SHIN - THIGH) + 1;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; } else if (d < dmin) d = dmin;
  const a = Math.acos(F.clamp((SHIN * SHIN + d * d - THIGH * THIGH) / (2 * SHIN * d), -1, 1)), base = Math.atan2(dy, dx), out = Math.sign(fx - e.bx) || e.face;
  const k1 = [fx + SHIN * Math.cos(base + a), fy + SHIN * Math.sin(base + a)], k2 = [fx + SHIN * Math.cos(base - a), fy + SHIN * Math.sin(base - a)];
  const kn = (k1[1] - k2[1]) * 0.6 + (k2[0] - k1[0]) * out * 0.2 < 0 ? k1 : k2;
  // drawn from the foot up at the headings there are pictures for: the foot is always where it stands
  const i2 = idx(kn[0] - fx, kn[1] - fy, NA), kx = fx + SHIN * Math.sin(i2 * STEP * Math.PI / 180), ky = fy + SHIN * Math.cos(i2 * STEP * Math.PI / 180), i1 = idx(hx - kx, hy - ky, NA);
  const hx2 = kx + THIGH * Math.sin(i1 * STEP * Math.PI / 180), hy2 = ky + THIGH * Math.cos(i1 * STEP * Math.PI / 180), f = L.far ? 'F' : '';
  F.drawFrame(ctx, e, (L.far ? SHF : SH)[i2], fx - cx, fy - cy, false, null);
  F.drawFrame(ctx, e, (L.far ? THF : TH)[i1], kx - cx, ky - cy, false, null);
  F.drawFrame(ctx, e, 'knee' + f, kx - cx, ky - cy, false, null);
  if (!L.far) F.drawFrame(ctx, e, 'hip', hx2 - cx, hy2 - cy, false, null);
  F.drawFrame(ctx, e, (L.up ? 'footUp' : 'foot') + f, fx - cx, fy - cy, e.face < 0, null);
}
// the note: a ring of sound along the floor
function note(e, F, x, dirn) {
  const floor = F.G.rh - 2 * TILE;
  F.shoot(e, { x, y: floor - 16, vx: dirn * (e.p2 ? 3.6 : 3), vy: 0, r: 10, dmg: Math.round(F.st(e).atk * 0.9), life: 300,
    draw(ctx, s, sx, sy, F2) { F2.drawFrame(ctx, e, WAVE[(s.t >> 2) % 3], sx, sy + 16, s.vx < 0, null); } });
}
// a glob lobbed out of the beak: drawn at the heading it flies; it lands on any boards and leaves a burning puddle
function lob(e, F, x, y, vx, vy, g) {
  F.shoot(e, { x, y, vx, vy, g, r: 5, dmg: Math.round(F.st(e).atk * 0.7), life: 200, frames: GLOB[idx(vx, vy, 16)], dur: 99,
    think(s, F2) { s.frames = GLOB[idx(s.vx, s.vy, 16)]; if (s.vy > 0) { const f = F2.floorAt(s.x, s.y, s.y + s.vy + 1); if (f !== null) { s.y = f; s.dead = true; } } },
    onEnd(s, F2) { const f = F2.floorAt(s.x, s.y - 12, s.y + 24); F2.debris(s.x, s.y - 2, 5, LIQ); F2.sfx('squelch'); if (f !== null) e.pud.push({ x: s.x, y: f, i: F2.irnd(0, 2), t: 0, life: 170 }); } });
}
// the chorus: three rings on the boards round him, the pillars go up out of them
function marks(e, F) {
  const p = F.p, G = F.G, floor = G.rh - 2 * TILE, d = F.rnd(86, 104);
  for (const x of [p.x, p.x - d, p.x + d]) if (x > 6 * TILE && x < G.rw - 6 * TILE) e.fx.push({ k: 'mark', x, y: floor });
}
function effects(e, F, floor) {
  const p = F.p;
  for (const f of e.pud) { f.t++; if (!f.harmless && f.t > 6 && f.t < f.life - 20) hitBox(F, e, [f.x - 12 - f.i * 3, f.y - 5, 24 + f.i * 6, 5], Math.round(F.st(e).atk * 0.35)); if (f.t % 40 === 0 && f.t < f.life - 30) F.debris(f.x, f.y - 2, 1, LIQ); }
  if (e.pud.some((f) => f.t > f.life)) e.pud = e.pud.filter((f) => f.t <= f.life);
  let dead = false;
  for (const f of e.fx) {
    if (f.k === 'drip') { f.vy = Math.min(5, f.vy + 0.25); f.y += f.vy; if (f.y >= floor - 1) { f.dead = dead = true; e.pud.push({ x: f.x, y: floor, i: 2, t: 0, life: 110 }); } }
    else if (f.k === 'shard') { f.t++; f.vy += 0.2; f.x += f.vx; f.y += f.vy; if (f.y > floor - 3) { f.y = floor - 3; f.vx *= 0.6; f.vy *= -0.3; } if (f.t > 150) f.dead = dead = true; }
    else if (f.k === 'hom') { f.t++; if (f.y < floor) { f.vy += 0.22; f.x += f.vx; f.y = Math.min(floor, f.y + f.vy); if (f.y >= floor) { F.sfx('squelch'); f.s = 1; f.t = 0; } } else f.s = f.t < 40 ? 1 : f.t < 80 ? 2 : 3; }
  }
  if (dead) e.fx = e.fx.filter((f) => !f.dead);
}
