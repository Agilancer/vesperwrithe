// The Librarian's Hands (Black Procession 32, the Library stacks): what they do beside the roster's flick, clap and sigil.
//   silence  the book let fall on its chain, a finger held up, the flat of the other hand pressing the noise down, twice,
//            and a leaf that says what it wants: "Hush. Be still." Then the finger goes back to where the lips would be, and
//            a ring of silence goes out from it. It hurts whoever makes a sound as it passes: a step, a leap, a swing. It
//            parts round a man who stands still, and closes again behind him. Or be out of its reach.
//   ward     (its guard) the book held up open at him in both hands. Strike it then, from the front, and it shuts ON the
//            blow (`shut`): the swing is over, the red bookmark is whipped round his wrist, and he is held for half a second. Wait it out, or go round it;
//            and when it springs open again both hands are flung wide and every blow bites deeper.
// Pure: nothing imported; F is the foes' kit, X the Procession's helpers (src/foes/procession.js).
const GOWN = ['#1c1a2a', '#2e2c42', '#46465e', '#64667e', '#8c90a4'];     // black cloth, a grey light on it
const MARK = ['#4c0c24', '#801830', '#801830', '#b8383c', '#ea7a66'];     // the bookmarks: a red silk ...
const MARK2 = ['#6a4418', '#a07024', '#a07024', '#d0a038', '#f4d470'];    // ... and a gold cord
const REACH = 132, SPEED = 2;                                            // how far the silence goes, and how fast (px a tick)
const free = (e) => e.action === 'idle' || e.action === 'march';
const before = (e, F) => (F.p.x - e.x) * e.face > 0;
const loud = (p) => Math.abs(p.vx) > 0.4 || !p.onGround || !!p.atk;      // what the silence hears

// the ring of silence: out from (x, y); whoever makes a sound as it goes through him is hurt, once
function hush(e, F, k, x, y, X) {
  X.shoot(e, F, x, y, 0, 0, { r: -999, ghost: true, parry: false, pierce: true, life: REACH / SPEED,
    think(s) {
      s.vx = s.vy = 0; const p = F.p, r = s.t * SPEED, d = Math.hypot(p.x - s.x, p.y - 32 - s.y);
      if (s.spent || p.dead || Math.abs(d - r) > 6) return;
      if (loud(p)) { s.spent = true; F.hurt(k.atk, s.x); return; }
      if (!s.told && d - r < 0) { s.told = true; F.sfx('glint'); }                       // it has gone round him
    },
    draw(ctx, s, x, y) {
      // two rings of hard strokes, the outer one bright and two px thick, broken as it dies away; round a man who stands
      // still it opens, and its light runs round him instead
      const r = s.t * SPEED, p = F.p; if (r < 6) return; const late = r > REACH * 0.76, n = Math.min(56, 14 + (r >> 1)), X0 = x - s.x, Y0 = y - s.y;
      const d = Math.hypot(p.x - s.x, p.y - 32 - s.y), still = !s.spent && !p.dead && !loud(p) && Math.abs(d - r) < 34, u0 = p.x + X0, v0 = p.y - 32 + Y0;
      const stroke = (u, v, q, col, thin) => { const wide = Math.abs(q) > 0.86 ? 6 : Math.abs(q) > 0.5 ? 4 : 2, tall = wide === 6 ? 2 : wide === 4 ? 4 : 6, a = Math.max(1, wide - thin), b = Math.max(1, tall - thin); ctx.fillStyle = col; ctx.fillRect(Math.round(u - a / 2), Math.round(v - b / 2), a, b); };
      for (let i = 0; i < n; i++) {
        if (late && i % 3 === 0) continue; const a = (i / n) * Math.PI * 2, c = Math.cos(a), q = Math.sin(a), u = x + c * r, v = y + q * r;
        if (still && Math.abs(u - u0) < 24 && Math.abs(v - v0) < 42) continue;
        stroke(u, v, q, late ? '#6cb0d0' : i % 4 ? '#b4e4ee' : '#f4ffff', 0);
        if (r > 16 && i & 1) stroke(x + c * (r - 7), y + q * (r - 7), q, late ? '#1c3e6a' : '#3474a0', 1);
      }
      if (still) for (let i = 0; i < 22; i++) { const a = (i / 22) * Math.PI * 2, q = Math.sin(a); if (q > 0.86) continue; stroke(u0 + Math.cos(a) * 21, v0 + q * 39, q, i & 1 ? '#6cb0d0' : '#b4e4ee', 1); }
    } });
}

export default {
  n: 32,
  drill: ['silence'],
  ranged: ['silence'],
  range: { silence: 116 },
  impacts: { clap: 6 },
  stats: { bits: ['#f0dfbc', '#cccdd6', '#2e2c42', '#d69d2e'], fluid: 'oil' },     // what runs out of them is ink
  cloth: [
    { at: 'mark', when: (e) => e.action !== 'shut', w: [2, 2, 2, 2, 2, 2], seg: 3, ramp: MARK, layer: 'front', g: 0.15, fork: true },
    { at: 'mark2', w: [1, 1, 1, 1], seg: 3, ramp: MARK2, layer: 'front', g: 0.2, bob: { r: 1, ramp: MARK2 } },
    { at: 'rag', w: [6, 5, 5, 4, 3, 2], seg: 3, ramp: GOWN, g: 0.13, fork: true },
    { at: 'rag2', w: [5, 5, 4, 3, 2], seg: 3, ramp: GOWN, g: 0.14, behind: -8 },
    { at: 'rag3', w: [4, 4, 3, 2], seg: 3, ramp: GOWN, g: 0.14, behind: 0, fork: true },
  ],
  init(e) { e.wardAt = e.t + 110; e.hushAt = e.t + 200; },
  pick(e, F, k, aim, adx) {
    if (aim === 'silence' && (e.t < (e.hushAt || 0) || adx > 112)) aim = ['flick', 'clap', 'sigil'][(e.turn >> 2) % 3];   // not again so soon
    return aim;
  },
  cast(e, F, k, key, aim, x, y, X) {
    if (aim === 'silence') { e.hushAt = e.t + 420; F.sfx('hiss'); hush(e, F, k, x, y, X); return true; }
    if (aim === 'clap') F.sfx('slam');
    return false;
  },
  hit(e, dmg, a, F, X) {
    const j = F.frame(e), p = F.p;
    if (!dmg || !a || a.quiet || a.echo) return;
    if (e.action === 'ward' && j >= 3 && j <= 5 && before(e, F) && !a.pierce) {                // it shuts on the blow
      X.act(e, F, 'shut'); e.hold = Math.abs(p.x - e.x) < 96 ? [p.x, p.y] : null; F.sfx('slam'); F.sfx('clank'); F.shake(3);
      F.debris(e.x + e.face * 30, e.y - 42, 5, ['#fff7d2', '#eed8aa', '#c6a483']); return false;
    }
    if (e.action === 'shut') { if (j < 5) return before(e, F) ? false : undefined; e.hp -= Math.ceil(dmg * 0.25); }     // sprung open: every blow bites deeper
  },
  tick(e, F, k, X) {
    const p = F.p, adx = Math.abs(p.x - e.x);
    if (e.action === 'shut') {
      const j = F.frame(e);
      if (j < 5 && e.hold && !p.dead && p.state !== 'hurt') {                                   // it has him by the wrist: his swing is over, and he stays where he is
        p.atk = null; p.atkBuf = p.dashBuf = 0; p.vx = 0; p.vy = Math.max(0, p.vy); p.x = e.hold[0]; if (p.state !== 'idle' && p.onGround) p.state = 'idle';
      } else if (j >= 5 && !e.sprung) { e.sprung = e.t; F.sfx('creak'); if (e.hold && adx < 80 && !p.dead) p.vx = e.face * 2.4; }
    } else e.hold = null;
    if (!free(e)) return;
    e.sprung = 0;
    if (e.t >= (e.wardAt || 0) && adx < 74 && adx > 16 && Math.abs(p.y - e.y) < 40 && !p.dead && F.seen(e)) { e.wardAt = e.t + 340; F.face(e); F.sfx('creak'); X.act(e, F, 'ward'); return true; }
  },
  over(ctx, e, x, y, F) {
    // what the silence asks, on a leaf hung over the raised finger (never turned about: it is to be read)
    if (e.action === 'silence') { const j = F.frame(e); if (j > 0 && j < 11) F.drawFrame(ctx, e, 'hush', Math.round(x + e.face * 26), Math.round(y - 88 - [0, -3, 1, 0, 0, 0, 0, 0, 0, 0, 3][j]), false, null); }
    // the bookmark round his wrist while the book has his blow; let go, it flies back
    if (e.action === 'shut' && e.hold) {
      const p = F.p, back = F.frame(e) < 5 ? 0 : Math.min(1, (e.t - e.sprung) / 7); if (back >= 1) return;
      // (he is drawn over it, so it is seen where it comes round him: a coil at his wrist, a turn about his waist on both sides)
      const pull = Math.abs(p.vx) > 0.1 || p.state === 'run', px = x + (p.x - e.x), py = y + (p.y - e.y), ax = x + e.face * 26, ay = y - 46, bx = px - e.face * 13, by = py - 33, ex = bx + (ax - bx) * back, ey = by + (ay - by) * back, sag = pull ? 1 : 6 + back * 8;
      const line = (w, h, off, c) => { ctx.fillStyle = c; for (let i = 0; i <= 26; i++) { const t = i / 26; ctx.fillRect(Math.round(ax + (ex - ax) * t) + off, Math.round(ay + (ey - ay) * t + Math.sin(t * Math.PI) * sag) + off, w, h); } };
      line(5, 6, -1, '#140d1f'); line(3, 4, 0, '#801830'); line(3, 2, 0, '#b8383c'); line(2, 1, 0, '#ea7a66');
      if (back) return;
      for (const [w, c] of [[4, '#140d1f'], [2, '#b8383c']]) for (let i = 0; i < 40; i++) { const a = (i / 40) * Math.PI * 2; ctx.fillStyle = c === '#b8383c' && Math.sin(a) > 0 ? '#ea7a66' : c; ctx.fillRect(Math.round(px + Math.cos(a) * 15 - w / 2), Math.round(py - 29 + Math.sin(a) * 4 - w / 2), w, w); }
      for (const [k, c] of [[-5, '#140d1f'], [-4, '#ea7a66'], [-3, '#b8383c'], [-2, '#4c0c24'], [-1, '#ea7a66'], [0, '#b8383c'], [1, '#4c0c24'], [2, '#ea7a66'], [3, '#b8383c'], [4, '#140d1f']]) { ctx.fillStyle = '#140d1f'; ctx.fillRect(Math.round(bx) - 6, Math.round(by) + k, 12, 1); ctx.fillStyle = c; ctx.fillRect(Math.round(bx) - 5, Math.round(by) + k, 10, 1); }
      const tx = Math.round(bx - e.face * 3), wave = (e.t >> 2) & 1; ctx.fillStyle = '#140d1f'; ctx.fillRect(tx - 1, Math.round(by) + 4, 4, 9); ctx.fillStyle = '#b8383c'; ctx.fillRect(tx, Math.round(by) + 4, 2, 4); ctx.fillRect(tx + (wave ? 1 : 0), Math.round(by) + 8, 2, 4);
    }
  },
};
