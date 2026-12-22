// The Bat Cloud, remade: its little bats are painted by tools/art/foes/redo/bats/batswarm.mjs, and where each of them is
// at any moment is worked out here, by cloud(), so that what is painted and what is fought are one thing. It fights as it
// did (its numbers, its box, its flight and its beats are src/foes/bats.js's own): it drifts after him, draws in tight
// for twenty-six ticks round a black hollow, then pours over him; it hurts by its touch and by nothing else; and struck, it
// bursts wide and draws together again. New:
//   ring    seldom: it opens round the spot he stands on, a wide loose ring he may walk out of, its sparks lit and a mark
//           on the ground for thirty-four ticks; then it shuts on that spot. Step out of it, leap over it as it shuts, or
//           strike it once and it is broken. Then it is loose: every blow lands and it cannot hurt for three quarters
//           of a second
//   part    seldom, when he swings at it adrift: it opens above and below the blade, once, for a dozen ticks; and then it
//           is loose, as after the ring
// Its dark heart is never larger than the box that touches him; whatever is outside that is single bats with air between.
// Pure data and behaviour: nothing here imports the engine. F is the core's helpers (src/foes.js).
const { sin, cos, PI, floor, max, min, abs } = Math, lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => max(a, min(b, v));
const hash = (a, b) => { const s = sin(a * 127.1 + b * 311.7) * 43758.5453; return s - floor(s); };
// those at its edge, from the head back: [x, y, size, and x, y drawn in round the hollow]. The first are the near ones: they
// are what is left as it dies
const POST = [[19, -23, 'near', 9, -13], [6, -3, 'near', 6, 11], [-9, -28, 'near', -9, -11], [-17, -4, 'mid', -8, 8], [29, -12, 'mid', 17, -4], [19, -5, 'mid', 15, 6], [-22, -21, 'mid', -15, -2], [8, -34, 'far', 0, -16], [-31, -11, 'far', -20, 6], [-35, -20, 'far', -23, 1]];
// the heart of it: [x, y, half-width, half-height], and the same drawn in
const LOBE = [[6, -17, 8, 8], [0, -14, 11, 12], [-6, -14, 8, 8]], FIST = [[4, -14, 10, 12], [-1, -14, 11, 12], [-6, -13, 8, 8]];
// the loose ones that trail after it, and those in it: [round which place, how many, half-width, half-height]
const FLECKS = [[0, 8, 8, 10], [1, 11, 9, 13], [2, 7, 7, 10]], TAIL = [[-23, -19, 'far'], [-27, -9, 'far'], [-33, -15, 'far'], [27, -20, 'far']];
export const RINGS = [44, 37];
// t its own clock; life 0..1; burst, gather, rush, ring, shut, part 0..1; turn -1..1 the way it faces; vx how it goes
// -> { hearts: [x, y, rx, ry], bits: [{ set, i, x, y, flip }] } in the order they are drawn; x, y from its feet
export function cloud({ t = 0, life = 1, burst = 0, gather = 0, rush = 0, ring = 0, shut = 0, part = 0, turn = 1, vx = 0 } = {}) {
  const hearts = [], bits = [], w = (x) => sin(t * 0.07 + x * 0.055) * (2.5 + abs(x - 24) * 0.05) * (1 - gather), lean = vx * 0.1, whole = clamp(1 - burst * 1.7, 0, 1) * (1 - ring) * clamp(1 - part * 2, 0, 1) * (0.55 + 0.45 * life);
  // where a thing that would be at (x, y) is, when it is being thrown wide, drawn into the ring or let past the blade; k its own number
  const put = (x, y, k) => {
    const over = clamp(turn * 1.9 + (hash(k, 6) - 0.5) * 1.8, -1, 1), slack = 1 - abs(over);   // each crosses in its own time as it turns, the slack ones bellying up or down
    let X = x * over - (y + 14) * lean, Y = y + w(x) + slack * (y < -14 ? -5 : 5);
    if (rush) { X = lerp(X, x * turn * 1.05 + 4 * turn, rush); Y = lerp(Y, -14 + (y + 14) * 0.75 + w(x * 2), rush); }
    if (burst) { const a = k * 2.4 + t * 0.03, s = burst * (0.7 + hash(k, 9) * 0.6); X += cos(a) * 24 * s + X * burst * 0.35; Y += sin(a) * 15 * s + (Y + 14) * burst * 0.3; }
    if (part) Y += (hash(k, 4) < 0.5 ? -1 : 1) * part * (15 + hash(k, 3) * 7);
    if (ring) { const a = (k / 38) * PI * 14 + t * 0.055, r = 1 - shut * 0.8, j = 1 + (hash(k, 7) - 0.5) * 0.24 * (1 - shut); X = lerp(X, cos(a) * RINGS[0] * r * j, ring); Y = lerp(Y, min(8 + hash(k, 8) * 3, -14 + sin(a) * RINGS[1] * r * j), ring); }
    return [X, Y]; };
  if (whole > 0.12) LOBE.forEach((l, i) => { const [x, y, a, b] = l.map((v, j) => lerp(v, FIST[i][j], gather)); hearts.push([x * turn, y + w(x) * 0.6, a * whole, b * whole]); });
  // inside: no more than the shapes of bats, in the darks, all going round the one way
  let k = 10; const lit = gather > 0.7 || rush > 0.3 || ring > 0.6, dark = [];
  FLECKS.forEach(([l, n, rx, ry]) => { const L = LOBE[l].map((v, j) => lerp(v, FIST[l][j], gather)), tight = 1 - gather * 0.12; for (let i = 0; i < n; i++, k++) { if (hash(k, 1) > 0.3 + life * 0.75) continue; const a = t * 0.045 + (i / n) * PI * 2 + hash(l, i) * 0.9, r = i % 3 ? 0.96 : 0.45, [x, y] = put(L[0] + cos(a) * rx * r * tight, L[1] + sin(a) * ry * r * tight, k); dark.push({ set: 'dark' + (r < 0.6 ? 0 : sin(a) < -0.3 && i % 2 ? 2 : 1) + (i % 3 ? 'mid' : 'far'), i: (floor(t / 3) + i * 3 + l) & 3, x, y, q: r }); } });
  TAIL.forEach(([x0, y0, size], i) => { k++; if (hash(k, 1) > 0.2 + life) return; const [x, y] = put(x0 * (1 - gather * 0.6) + sin(t * 0.05 + i) * 2, y0, k); dark.push({ set: 'dark1' + size, i: (floor(t / 3) + i) & 3, x, y, q: 2 }); });
  dark.sort((a, b) => a.q - b.q).forEach((d) => bits.push(d));
  if (gather > 0.4) bits.push({ set: 'heart', i: gather > 0.75 ? 2 : 3, x: 5 * turn, y: -14, flip: false });   // the hollow it draws in round, toward him
  const n = max(1, Math.ceil(life * POST.length)), out = [];
  for (let i = 0; i < n; i++) { const [x0, y0, size, gx, gy] = POST[i], h = hash(i, 5) - 0.5, x = lerp(x0 + sin(t * 0.05 + i * 1.7) * 2.5, gx, gather), y = lerp(y0 + cos(t * 0.06 + i * 2.1) * 2, gy - 14, gather), [X, Y] = put(x, y, i * 3.8);
    out.push({ set: size + (lit ? 'L' : ''), i: size === 'near' && !lit && !burst && cos(t * 0.07 + x0 * 0.055) < -0.75 ? 4 : ((floor(t / 3 - x0 / 9 + h * 3) % 4) + 4) % 4, x: X, y: Y, flip: turn < 0, z: size === 'near' ? 2 : size === 'mid' ? 1 : 0 }); }
  bits.push(...out.sort((p, r) => p.z - r.z || p.y - r.y)); return { hearts, bits };
}
// the hearts are black rounds baked at six sizes
export const ROUND = [[13, 12], [11, 11], [9, 8], [7, 6], [5, 4], [3, 3]];
export const roundOf = (a, b) => { let k = 0, d = 1e9; ROUND.forEach(([x, y], i) => { const q = abs(x - a) + abs(y - b); if (q < d) { d = q; k = i; } }); return k; };

const go = (e, s, F, anim) => { e.state = s; e.tm = 0; if (anim) F.anim(e, anim, true); };
const footOf = (F) => { const p = F.p; return F.floorAt(p.x, p.y - 4, p.y + 200) ?? p.y; };
const ease = (e, k, to, a) => { e[k] = (e[k] || 0) + (to - (e[k] || 0)) * a; if (abs(e[k] - to) < 0.01) e[k] = to; };
const N = (s) => 'rd_batswarm_s_' + s;

export default {
  kind: 'batswarm',
  init(e, F) { e.tm = 0; e.cd = F.irnd(40, 90); e.rad = 16; e.ringCd = F.irnd(150, 320); e.partCd = F.irnd(60, 160); e.seen = null; e.turn = 1; e.ph = F.irnd(0, 400); go(e, 'drift', F, 'fly'); },
  think(e, F) {
    if (!F.an(e)) return; const p = F.p, st = F.st(e), s = e.state; e.tm++; if (e.ringCd > 0) e.ringCd--; if (e.partCd > 0) e.partCd--;
    if (abs(e.vx) > 0.35) e.face = Math.sign(e.vx);
    ease(e, 'turn', e.face || 1, 0.1); ease(e, 'gather', s === 'gather' ? 1 : 0, s === 'gather' ? 0.13 : 0.2); ease(e, 'rush', s === 'rush' ? 1 : 0, 0.16); ease(e, 'ring', s === 'ring' ? 1 : 0, s === 'ring' ? 0.16 : 0.12); ease(e, 'part', s === 'part' ? 1 : 0, s === 'part' ? 0.4 : 0.1); ease(e, 'lvx', e.vx || 0, 0.1);
    if (s === 'drift') {
      e.rad += (16 - e.rad) * 0.05; F.fly(e, p.x, p.y - 30, 0.05, 0.9); F.anim(e, 'fly');
      if (p.atk && p.atk !== e.seen) { e.seen = p.atk; if (e.partCd <= 0 && F.dist(e) < 74 && F.rnd(0, 1) < 0.4) { e.partCd = F.irnd(320, 460); e.harmless = true; go(e, 'part', F, 'fly'); F.sfx('jump'); return; } }
      if (--e.cd <= 0 && F.dist(e) < 90) {
        if (e.ringCd <= 0 && F.rnd(0, 1) < 0.4) { e.ringCd = F.irnd(420, 640); e.qx = p.x; e.qf = footOf(F); e.harmless = true; e.shut = 0; F.rune(e.qx, e.qf, 34, { w: 26 }); F.telegraph(e, 'glint', 34, { hold: false }); go(e, 'ring', F, 'attack'); }
        else go(e, 'gather', F, 'attack');
      }
    }
    else if (s === 'gather') { e.rad += (5 - e.rad) * 0.12; e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (e.tm > 26) { go(e, 'rush', F, 'attack'); F.sfx('dash'); } }
    else if (s === 'rush') { e.rad += (11 - e.rad) * 0.1; F.fly(e, p.x, p.y - 28, 0.34, 2.7); if (e.tm > 50) { e.cd = F.irnd(80, 140); go(e, 'drift', F, 'fly'); } }
    else if (s === 'ring') {   // its middle on the spot he stood on, and there it stays
      e.rad += (16 - e.rad) * 0.1; e.vx = e.vy = 0; e.x += (e.qx - e.x) * 0.2; e.y += (e.qf - 13 - e.y) * 0.2;
      if (e.tm === 34) F.sfx('dash'); if (e.tm > 34) e.shut = min(1, e.shut + 0.25);
      if (e.tm >= 38) { F.strike(e, [-15, -31, 30, 34], st.atk); loosen(e, F); }
    }
    else if (s === 'part') { e.vx *= 0.9; e.vy *= 0.9; F.move(e); if (e.tm > 12) loosen(e, F); }
    else if (s === 'loose') {   // adrift over him; then off to a side of him as it draws together, and only from there can it hurt again
      e.rad += ((e.tm < 34 ? 31 : 16) - e.rad) * (e.tm < 34 ? 0.2 : 0.14);
      if (e.tm <= 30) F.fly(e, p.x, p.y - 40, 0.04, 0.6); else { if (e.tm === 31) e.off1 = Math.sign(e.x - p.x) || e.face || 1; F.fly(e, p.x + e.off1 * 60, p.y - 44, 0.3, 4); }
      if (e.tm > 46 && (abs(e.x - p.x) > 46 || e.tm > 80)) { e.harmless = false; e.cd = F.irnd(60, 110); go(e, 'drift', F, 'fly'); } }
    else go(e, 'drift', F, 'fly');
  },
  // a blow lands as it always did, and bursts it wide; and whatever it was about to do, the blow has broken it
  hit(e, dmg, a, F) { if (e.state === 'part' && a && !a.quiet && !a.pierce) return false; e.rad = 34; if (e.state === 'ring' || e.state === 'gather' || e.state === 'rush') loosen(e, F); },
  // each bat that is left falls by itself; the rest of it is off through the trees
  die(e, F) {
    const c = cloud(look(e)); e.harmless = true; e.m = c.bits.filter((b) => !/^(dark|heart)/.test(b.set)).map((b) => ({ dx: b.x, dy: b.y, vy: F.rnd(-1.5, 0), set: b.set.replace('L', ''), flip: b.flip, i: b.i }));
    e.off = c.bits.filter((b) => b.set.startsWith('dark')).map((b, i) => ({ ...b, vx: (b.x + (i & 1 ? 6 : -6)) * 0.06, vy: -0.5 - F.rnd(0, 1.2) })); F.anim(e, 'death', true); return true;
  },
  dieThink(e, F) {
    for (const m of e.m) { if (m.down) continue; m.vy += 0.2; m.dy += m.vy; const f = F.floorAt(e.x + m.dx, e.y + m.dy - 6, e.y + m.dy + 2); if (f !== null) { m.dy = f - e.y; m.vy = 0; m.down = true; } }
    for (const o of e.off) { o.x += o.vx; o.y += o.vy; } if (e.at > 70) F.gone(e);
  },
  draw(ctx, e, sx, sy, F) {
    if (e.m) { if (e.at < 26 && !e.dead && !e.melt) e.off.forEach((o, i) => { if (i % 3 >= (e.at / 9 | 0)) F.drawFrame(ctx, e, N(o.set) + '_' + ((o.i + (e.at / 3 | 0)) & 3), sx + Math.round(o.x), sy + Math.round(o.y), o.flip); });
      for (const m of e.m) F.drawFrame(ctx, e, m.down ? N('down') + '_' + (m.set === 'near' ? 0 : m.set === 'mid' ? 1 : 2) : N(m.set) + '_' + ((m.i + (e.at / 2 | 0)) & 3), sx + Math.round(m.dx), sy + Math.round(m.dy), m.flip); return; }
    const c = cloud(look(e)); for (const [x, y, a, b] of c.hearts) F.drawFrame(ctx, e, N('heart') + '_' + roundOf(a, b), sx + Math.round(x), sy + Math.round(y), false);
    for (const b of c.bits) { F.drawFrame(ctx, e, N(b.set) + '_' + b.i, sx + Math.round(b.x), sy + Math.round(b.y), b.flip); }
  },
};
function loosen(e, F) { e.harmless = true; e.rad = max(e.rad, 26); go(e, 'loose', F, 'fly'); }
function look(e) { return { t: e.t + (e.ph || 0), life: clamp(e.hp / e.hpMax, 0.05, 1), burst: clamp((e.rad - 16) / 18, 0, 1), gather: e.gather || 0, rush: e.rush || 0, ring: e.ring || 0, shut: e.state === 'ring' || e.ring > 0.3 ? e.shut || 0 : 0, part: e.part || 0, turn: e.turn ?? 1, vx: e.lvx || 0 }; }
