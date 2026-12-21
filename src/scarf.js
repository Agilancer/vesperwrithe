// The long scarf: how its two tails hang and move (a chain of verlet nodes behind his neck), and what a worn scarf is
// MADE to look like on them. No game state is read here: the hero (src/player.js) passes his own, and a tool passes a
// plain target with fillStyle and fillRect (tools/outfit/scarves.mjs draws every scarf without a browser).
import { DYES, LIVERY } from './kit.js';

export const INK = '#140d1f', SCARF = ['#24103f', '#3f1b6e', '#6a30a6', '#9a57d8', '#c995ff'];
// scarf: two tails from the knot, wide at the neck, tapering to a forked tip
export const TAIL_A = [5, 5, 5, 5, 5, 5, 4, 4, 4, 3, 3, 3, 3, 3], TAIL_B = [4, 4, 4, 4, 4, 4, 3, 3, 3, 3], SEG = 3;

// ---------------------------------------------------------------- how it moves (the hero's own: moved here to the letter)
// push the scarf tails: an impulse that grows towards the tips
export const kick = (p, vx, vy) => { for (const tail of [p.scarf, p.scarf2]) for (let i = 1; i < tail.length; i++) { const k = i / tail.length; tail[i].px -= vx * k; tail[i].py -= vy * k; } };
// he has turned round: the tails are not put behind him, they are thrown there. For a few ticks they may cross his
// shoulders (chain() lets them through while swingT runs), and an impulse that grows towards the tips whips them over.
export const SWING = 18;

// one scarf tail: verlet nodes on a fixed-length chain, blown by the wind, kept behind the line of the spine and below the bun
// (no node outruns 4 px a tick: it is cloth, not a lash)
export function chain(nodes, p, ax, ay, sx, wind, t, phase) {
  const n = nodes.length, sw = p.swingT > 0 ? 40 * (p.swingT / SWING) : 0, dmp = p.swingT > 0 ? 0.8 : 0.88; nodes[0].x = ax; nodes[0].y = ay;   // (thrown over on a turn it is heavier in the air, so it lands and stays)
  for (let i = 1; i < n; i++) { const q = nodes[i], k = i / n; let vx = (q.x - q.px) * dmp, vy = (q.y - q.py) * dmp; const sp = Math.hypot(vx, vy); if (sp > 4) { vx *= 4 / sp; vy *= 4 / sp; } q.px = q.x; q.py = q.y; q.x += vx + wind[0] * (0.06 + 0.03 * k) + Math.sin(t * 0.07 - i * 0.55 + phase) * 0.045 * (0.4 + k); q.y += vy + 0.17 + wind[1] * 0.08 + Math.cos(t * 0.07 - i * 0.55 + phase) * 0.03 * (0.4 + k); }
  for (let it = 0; it < 4; it++) for (let i = 1; i < n; i++) {
    const a = nodes[i - 1], b = nodes[i], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.001, f = (d - SEG) / d; b.x -= dx * f; b.y -= dy * f;
    const lx = (b.x - p.x) * p.face, lim = sx - Math.min(i, 3) * 0.7 + sw; if (lx > lim) b.x = p.x + lim * p.face;   // never across the face or chest (but over the shoulder as he turns)
    if (b.y < ay - 1 && (b.x - p.x) * p.face > sx - 11) b.y = ay - 1;                                                // never up over the bun
    if (p.swingT > 0 && b.y < ay - 5) b.y = ay - 5;                                                                  // and as it goes over on a turn, never higher than his ear: it crosses his shoulders, it does not stand up
    const fl = p.onGround ? p.y - 1 : p.y + 14; if (b.y > fl) b.y = fl;
  }
}

// hang both tails from the knot behind him and let them come to rest, so a room never opens on a tangle
export function settleScarf(p, ax, ay, sx) {
  for (const [tail, o] of [[p.scarf, 0], [p.scarf2, 1]]) tail.forEach((n, i) => { n.x = n.px = ax - p.face * (o + i * 1.2); n.y = n.py = ay + o * 2 + i * 2.7; });
  for (let k = 0; k < 70; k++) { chain(p.scarf, p, ax, ay, sx, [-p.face * 0.9, 0], k, 0); chain(p.scarf2, p, ax - p.face, ay + 2, sx - 1, [-p.face * 0.9, 0], k, 2.1); }
}

// ---------------------------------------------------------------- his own
// His own purple scarf is drawn as it always was (to the pixel): an ink edge, the mid purple cloth, the light only along
// the crest of the lit face and the dark beneath; where the curve turns over, the other (shaded) face shows. The tip is forked.
function drawOwn(ctx, nodes, widths, cx, cy, face, S) {
  const n = nodes.length;
  for (let pass = 0; pass < 2; pass++) for (let i = 0; i + 1 < n; i++) {
    const a = nodes[i], b = nodes[i + 1], dx = b.x - a.x, dy = b.y - a.y, len = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)))), steep = Math.abs(dy) > Math.abs(dx);
    const c = i > 0 ? (a.x - nodes[i - 1].x) * dy - (a.y - nodes[i - 1].y) * dx : 0, lit = c * face <= 0.6, last = i === n - 2;
    for (let k = 0; k < len; k++) {
      const t = k / len, x = Math.round(a.x + dx * t - cx), y = Math.round(a.y + dy * t - cy), w = Math.round(widths[i] + (widths[i + 1] - widths[i]) * t), h = w >> 1, fork = last && k >= len - 2 && w >= 3;
      if (pass === 0) { ctx.fillStyle = INK; if (steep) ctx.fillRect(x - h - 1, y - 1, w + 2, 3); else ctx.fillRect(x - 1, y - h - 1, 3, w + 2); continue; }
      const body = S[lit ? 2 : 1], crest = S[lit ? 3 : 1], under = S[lit ? 1 : 0];
      if (steep) { const front = face > 0 ? x - h + w - 1 : x - h, back = face > 0 ? x - h : x - h + w - 1; ctx.fillStyle = body; ctx.fillRect(x - h, y, w, 1); ctx.fillStyle = crest; ctx.fillRect(front, y, 1, 1); ctx.fillStyle = under; ctx.fillRect(back, y, 1, 1); if (fork) { ctx.fillStyle = INK; ctx.fillRect(x - h + (w >> 1), y, 1, 1); } }
      else { ctx.fillStyle = body; ctx.fillRect(x, y - h, 1, w); ctx.fillStyle = crest; ctx.fillRect(x, y - h, 1, 1); ctx.fillStyle = under; ctx.fillRect(x, y - h + w - 1, 1, 1); if (fork) { ctx.fillStyle = INK; ctx.fillRect(x, y - h + (w >> 1), 1, 1); } }
    }
  }
}

// ---------------------------------------------------------------- a worn scarf: its cloth as texels
// A worn scarf is not shaded a pixel at a time as it is drawn. Its look is MADE once, as its icon and its story are
// (src/kit.js): each tail's cloth is laid out flat, knot to tip, three rows to a link of the chain, a strip across the
// tail to a row, and every texel says which of the look's ramps it is in and how it takes the light:
//   the piece's CUT (its noun: a scarf forks, a stole is broad and square, a sash is narrow and tasselled, a muffler
//   short and thick, a rag torn, a pennon long and pointed, a tippet round-ended, a veil scalloped, a cord knotted) gives
//   the strip's width row by row, how much of the chain is drawn, and its end;
//   the PATTERN lays the second colour in bold forms (bars, great chevrons, a parted field, panels, lozenges);
//   the CLOTH is how it takes the light and what its edge does (silk's second lit row and sliding sheen, velvet's dark
//   pile, knit ribs, a torn end, fur's tufts, feather vanes, lace scallops, rune stitches, beads);
//   the TIER says how much is made of all that: plain and honest at the gate (the pattern only at the ends), whole by the
//   middle of the castle, thread of metal and worked ends after it, and at the end of the road a LIVING scarf (ends that
//   burn, drip or frost, stars that come and go, runes that light in turn) that sheds motes from its tips;
//   a piece of a SET is in its livery (src/kit.js LIVERY: dyed in the set's second tincture, worked in its cloth and
//   its metal) and carries the set's mark at its ends.
// Drawing a tail is then a walk along the chain reading rows: no pattern is worked out per tick. Nothing is random.
const GW = 14, GO = 4, EMPTY = 255, AUTO = 5, UP = 6, DOWN = 7;       // a tail's grid: 14 columns, the nominal strip from column 4; tones 0-4 are fixed steps
const RS = 0, RA = 1, RM = 2, RX = 3, RI = 5;                           // the ramps a texel may be in: dye, second colour, metal thread, the effect's, ink
const tex = (ramp, tone = AUTO) => (ramp << 5) | (tone << 2);
const LITT = [2, 3, 1], DIMT = [1, 1, 0];                               // the step an AUTO texel takes by its place across the strip (body, crest, underside), on the lit face and on the turned one
class Tail {
  constructor(widths, extra = 8) {
    const n = widths.length; this.base = (n - 1) * 3; this.rows = this.base + extra; this.E = this.base - 1; this.w = new Uint8Array(this.rows); this.c = new Uint8Array(this.rows * GW).fill(EMPTY);
    for (let r = 0; r < this.rows; r++) { const i = Math.min(n - 2, (r / 3) | 0), k = r - i * 3, w = r < this.base ? Math.round(widths[i] + ((widths[i + 1] - widths[i]) * k) / 3) : widths[n - 1]; this.w[r] = w; if (r < this.base) for (let j = 0; j < w; j++) this.c[r * GW + GO + j] = tex(RS); }
  }
  ok(r, j) { return r >= 0 && r < this.rows && j >= -GO && j < GW - GO; }
  get(r, j) { return this.ok(r, j) ? this.c[r * GW + GO + j] : EMPTY; }
  has(r, j) { return this.get(r, j) !== EMPTY; }
  put(r, j, v) { if (this.ok(r, j)) this.c[r * GW + GO + j] = v; }
  cut(r, j) { this.put(r, j, EMPTY); }
  dye(r, j, ramp) { const v = this.get(r, j); if (v !== EMPTY && v >> 5 !== RI) this.put(r, j, (ramp << 5) | (v & 31)); }           // the same cloth in another colour
  tone(r, j, t) { const v = this.get(r, j); if (v !== EMPTY && v >> 5 !== RI && ((v >> 2) & 7) >= AUTO) this.put(r, j, (v & 0xe0) | (t << 2)); }   // only what still takes the light by itself
  row(r, ramp) { for (let j = -GO; j < GW - GO; j++) this.dye(r, j, ramp); }
  tones(r, t) { for (let j = -GO; j < GW - GO; j++) this.tone(r, j, t); }
  rampAt(r, j) { const v = this.get(r, j); return v === EMPTY ? RS : v >> 5; }
  wipe(r) { if (r >= 0 && r < this.rows) this.c.fill(EMPTY, r * GW, (r + 1) * GW); }
  last() { let r = this.rows - 1; while (r > 0 && !this.c.subarray(r * GW, (r + 1) * GW).some((v) => v !== EMPTY)) r--; return r; }   // the last row with cloth in it
  // the first row of the broadest stretch of `len` rows a device can be worked on: as near the tip as the cloth is still
  // `wide` (below his shoulder, which hides the first rows), else the end itself
  spot(len, wide = 5) { for (let r = this.E - 2 - len + 1; r >= 7; r--) { let ok = true; for (let k = 0; k < len; k++) if (this.w[r + k] < wide) { ok = false; break; } if (ok) return r; } return wide > 3 ? this.spot(len, wide - 1) : Math.max(1, this.E - 2 - len + 1); }
  // set down flat for the painter: per row its first column, how many, where its texels start; the last two bits of a
  // texel say whether it is the strip's crest (1), its underside (2) or between
  bake() {
    const R = this.rows, lo = new Int8Array(R), n = new Uint8Array(R), off = new Uint16Array(R), out = []; let last = -1;
    for (let r = 0; r < R; r++) { let a = 99, b = -99; for (let j = -GO; j < GW - GO; j++) if (this.c[r * GW + GO + j] !== EMPTY) { if (a === 99) a = j; b = j; }
      if (a === 99) continue; last = r; lo[r] = a; n[r] = b - a + 1; off[r] = out.length;
      for (let j = a; j <= b; j++) { const v = this.c[r * GW + GO + j]; out.push(v === EMPTY ? EMPTY : (v & 0xfc) | (j === a ? 1 : j === b ? 2 : 0)); } }
    return { rows: last + 1, w: this.w, lo, n, off, tex: Uint8Array.from(out) };
  }
}

// ---- cuts: the strip's width at every node of the chain (a: the near tail, b: the far one, i: as its icon draws it) and how it ends
const rep = (w, n) => Array(n).fill(w);
const CUTS = {
  scarf: { a: TAIL_A, b: TAIL_B, i: rep(3, 12), end: 'fork' },
  muffler: { a: [6, 6, 6, 6, 6, 6, 6, 6, 5, 5], b: [5, 5, 5, 5, 5, 5, 5, 4], i: rep(4, 8), end: 'blunt' },
  sash: { a: rep(3, 14), b: rep(3, 10), i: rep(2, 11), end: 'tassel' },
  stole: { a: rep(5, 14), b: rep(4, 10), i: rep(3, 12), end: 'square' },
  rag: { a: [5, 5, 5, 5, 5, 4, 4, 4, 3, 3, 3], b: [4, 4, 4, 4, 3, 3, 3, 3], i: [3, 3, 3, 3, 3, 3, 3, 2], end: 'torn' },
  pennon: { a: [5, 5, 5, 5, 4, 4, 4, 3, 3, 3, 2, 2, 1, 1], b: [4, 4, 4, 3, 3, 3, 2, 2, 1, 1], i: [3, 3, 3, 3, 3, 2, 2, 2, 2, 1, 1, 1], end: 'point' },
  tippet: { a: [...rep(5, 11), 4], b: [...rep(4, 8), 3], i: rep(3, 10), end: 'round' },
  veil: { a: [5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 4, 4, 3, 2], b: [4, 4, 4, 4, 4, 4, 4, 3, 2, 2], i: [3, 3, 3, 3, 3, 3, 3, 3, 2, 2, 1, 1], end: 'point' },
  cord: { a: rep(2, 14), b: rep(2, 10), i: rep(2, 11), end: 'knot' },
};
// a piece's cut is its noun (the first forging named them before they had cuts: a Muffler was always short and thick)
const NOUN_CUT = [[/Muffler|Comforter/, 'muffler'], [/Sash|Cravat/, 'sash'], [/Stole|Pall/, 'stole'], [/Rag|Wrap|Tatters/, 'rag'], [/Pennon|Streamer/, 'pennon'], [/Tippet/, 'tippet'], [/Veil|Shawl/, 'veil'], [/Cord|Cincture/, 'cord']];
export const cutOf = (name) => { for (const [re, cut] of NOUN_CUT) if (re.test(name || '')) return cut; return 'scarf'; };

// ---- patterns: where the second colour lies (o.rich 0: at the ends only; 1: the whole of it; 2 and up: metal thread in it)
const mid = (w) => (w - 1) / 2;
const each = (t, fn, r0 = 0) => { for (let r = Math.max(0, r0); r <= t.E; r++) { const w = t.w[r], e = t.E - r; for (let j = 0; j < w; j++) fn(r, j, w, e); } };
// a small device as rows of '#' ('o' a step lighter, 'x' ink): set down with its top on row r0, centred (or about column c)
const stamp = (t, r0, rows, ramp, tone = AUTO, c = null) => { rows.forEach((s, k) => { const r = r0 + k, w = t.w[r] || 3, x0 = Math.round((c ?? mid(w)) - (s.length - 1) / 2); [...s].forEach((ch, i) => { if (ch === '#') t.put(r, x0 + i, tex(ramp, tone)); else if (ch === 'o') t.put(r, x0 + i, tex(ramp, tone === AUTO ? UP : Math.min(4, tone + 1))); else if (ch === 'x') t.put(r, x0 + i, tex(RI)); }); }); };
const MEDAL = { 6: ['..##..', '.####.', '######', '.####.', '..##..'], 5: ['..#..', '.###.', '#####', '.###.', '..#..'], 4: ['.##.', '####', '####', '.##.'], 3: ['.#.', '###', '.#.'], 2: ['##', '##'], 1: ['#', '#'] };
// a worked band: a medallion between two lines, its top line on row r0 -> the row after its foot
const band = (t, r0, o, line = RA) => { const w = Math.min(6, t.w[r0 + 2] || 3), m = MEDAL[w], q = o.rich >= 2 ? RM : line; t.row(r0, q); stamp(t, r0 + 2, m, RA, UP); if (o.rich >= 2 && w >= 3) { const c = (m.length - 1) >> 1; t.put(r0 + 2 + c, Math.round(mid(t.w[r0 + 2 + c])), tex(RM, 4)); } t.row(r0 + 3 + m.length, q); return r0 + 4 + m.length; };
const DEVICES = [   // by the width of the cloth they are worked on (5, 4, 3)
  { 5: ['..#..', '.###.', '..#..', '..#..', '..#..'], 4: ['.##.', '####', '.##.', '.##.'], 3: ['.#.', '###', '.#.', '.#.'] },          // a cross
  { 5: ['..#..', '.###.', '.###.', '#####', '..#..'], 4: ['.##.', '.##.', '####', '.##.'], 3: ['.#.', '###', '###', '.#.'] },          // a bell
  { 5: ['.###.', '##...', '##...', '##...', '.###.'], 4: ['.###', '##..', '##..', '.###'], 3: ['.##', '#..', '.##'] },                // a crescent
  { 5: ['#...#', '.#.#.', '..#..', '.#.#.', '#...#'], 4: ['#..#', '.##.', '.##.', '#..#'], 3: ['#.#', '.#.', '#.#'] },                // a saltire
  { 5: ['.###.', '#.#.#', '#####', '.###.', '.#.#.'], 4: ['####', '#..#', '####', '.##.'], 3: ['###', '#.#', '###'] },                // a death's head
  { 5: ['#.#.#', '#####', '.###.', '.###.', '#####'], 4: ['#..#', '####', '.##.', '####'], 3: ['#.#', '###', '###'] },                // a tower
];
const PATTERN = {
  plain() {},
  // bars across it: two at each end at first, then all the way down, three rows on and five off
  stripes(t, o) { for (let r = 0; r <= t.E; r++) { const e = t.E - r; if (o.rich ? e % 8 >= 2 && e % 8 <= 4 : (e >= 3 && e <= 4) || (e >= 7 && e <= 8)) t.row(r, o.rich >= 2 && e % 8 === 3 ? RM : RA); } },
  // great chevrons pointing down the tail, two rows thick and eight apart
  chevrons(t, o) { each(t, (r, j, w, e) => { if (!o.rich && e > 13) return; const v = r + Math.floor(Math.abs(j - mid(w))); if (v % 8 < 2) t.dye(r, j, o.rich >= 2 && (v >> 3) & 1 ? RM : RA); }); },
  // checks: two to the width, three rows long
  checks(t, o) { each(t, (r, j, w, e) => { if (!o.rich && e > 8) return; if (((j < (w + 1) >> 1 ? 0 : 1) + ((r / 3) | 0)) & 1) t.dye(r, j, RA); }); },
  // a fringed end (the fringe itself is the end's: see ENDS), a bar above it
  fringe(t, o) { if (o.rich) { t.row(t.E - 9, RA); t.row(t.E - 10, RA); } },
  // spots: blocks of four down the middle
  dotted(t, o) { let k = 0; for (let r = t.E - 3; r >= 2; r -= 6, k++) { if (!o.rich && k > 2) break; const w = t.w[r], c = w >> 1, j0 = w >= 4 ? c - 1 + (w >= 5 && k & 1 ? 1 : 0) : c, ramp = o.rich >= 2 && k & 1 ? RM : RA; for (const rr of [r, r - 1]) { t.dye(rr, j0, ramp); if (w >= 4) t.dye(rr, j0 + 1, ramp); } } },
  // tied in knots, each bound round its middle in the second colour
  knotted(t, o) { knot(t, t.E - 8, RS, RA); if (o.rich && t.E > 30) knot(t, t.E - 21, RS, o.rich >= 2 ? RM : RA); },
  // embroidered: a medallion between two lines worked near the end, and from the middle of the castle another where the cloth is broad
  embroidery(t, o) { const w = Math.min(6, t.w[t.E - 5]), len = MEDAL[w].length + 4; band(t, t.E - 2 - len, o); if (o.rich && t.E > 30) { const r = t.spot(9); if (r + 9 < t.E - 2 - len - 2) band(t, r, o); } },
  // dip-dyed: the second colour comes in by bands that widen, then holds to the tip
  ombre(t, o) { const E = t.E; if (!o.rich) { for (let r = E - 6; r <= E; r++) t.row(r, RA); t.row(E - 9, RA); return; }
    let r = Math.round(E * 0.4), on = true; for (const n of [1, 3, 2, 2, 3, 1]) { if (on) for (let k = 0; k < n; k++) t.row(r + k, RA); r += n; on = !on; } for (; r <= E; r++) t.row(r, RA); },
  // parted down its length: the light edge one colour, the dark edge the other
  halved(t, o) { each(t, (r, j, w, e) => { if (!o.rich && e > 11) return; if (j >= (w + 1) >> 1) t.dye(r, j, RA); else if (o.rich >= 2 && j === ((w + 1) >> 1) - 1 && w >= 5) t.dye(r, j, RM); }); },
  // end panels of the second colour, a bar of the first across each
  banded(t, o) { each(t, (r, j, w, e) => { if ((e < 10 && e !== 6) || (o.rich && e === 12)) t.dye(r, j, o.rich >= 2 && e === 9 ? RM : RA); }); },
  // piped along both edges
  bordered(t, o) { each(t, (r, j, w, e) => { if (!o.rich && e > 11) return; if (j === 0 || j === w - 1) t.dye(r, j, RA); else if (o.rich >= 2 && w >= 5 && j === 1) t.dye(r, j, RM); }); },
  // twisted like a barber's pole: bars on the slant
  barber(t, o) { each(t, (r, j, w, e) => { if (!o.rich && e > 11) return; if ((r + j) % 6 < 3) t.dye(r, j, RA); }); if (o.rich >= 2) t.row(t.E - 2, RM); },
  // a chain of lozenges
  lozenges(t, o) { each(t, (r, j, w, e) => { if (!o.rich && e > 11) return; const d = Math.abs(j - mid(w)) + Math.abs((r % 6) - 2.5); if (d <= 0.6 + w * 0.4) t.dye(r, j, o.rich >= 2 && d <= 0.6 ? RM : RA); }); },
  // a line that wanders from edge to edge
  wave(t, o) { each(t, (r, j, w, e) => { if (!o.rich && e > 14) return; const c = mid(w) + Math.sin((r * 6.2832) / 10) * (w - 1) * 0.4; if (Math.abs(j - c) <= 0.85) t.dye(r, j, RA); }); },
  // blazoned: a panel of the second colour where the cloth is broad, a device on it, and the tip to match
  device(t, o) { const D = DEVICES[o.seed % DEVICES.length], r0 = t.spot(9), w = Math.max(3, Math.min(5, t.w[r0 + 4])), rows = D[w], q = o.rich >= 2 ? RM : RS;
    for (let r = r0; r < r0 + rows.length + 4; r++) t.row(r, RA); t.row(r0, q); t.row(r0 + rows.length + 3, q); stamp(t, r0 + 2, rows, q, o.rich >= 2 ? 4 : UP);
    if (r0 + rows.length + 4 < t.E - 5) { for (let r = t.E - 3; r <= t.E; r++) t.row(r, RA); if (o.rich) t.row(t.E - 5, RA); } },
  // only its tips dipped
  tipped(t, o) { for (let r = t.E - 4; r <= t.E; r++) t.row(r, RA); if (o.rich) t.row(t.E - 7, RA); if (o.rich >= 2) t.row(t.E - 5, RM); },
  // counterchanged: parted down its length, the colours changing sides
  counter(t, o) { each(t, (r, j, w, e) => { if (!o.rich && e > 17) return; if ((j >= (w + 1) >> 1) !== !!(((e / 9) | 0) & 1)) t.dye(r, j, RA); }); },
  // dagged like flames climbing from the tip
  flame(t, o) { const H = [6, 11, 7, 13, 8, 10]; each(t, (r, j, w, e) => { const h = H[j % 6] - (o.rich ? 0 : 3); if (e < h) t.dye(r, j, o.rich >= 2 && e < h - 6 ? RM : RA); }); },
  // blanket-stitched along the dark edge
  stitched(t, o) { each(t, (r, j, w, e) => { if (!o.rich && e > 13) return; if (j === w - 1 || (w >= 3 && j === w - 2 && r % 4 === 0)) t.dye(r, j, RA); }); if (o.rich >= 2) t.row(t.E - 2, RM); },
};
// which patterns run the whole length of the cloth (they show in the wrap at his neck too) and which already carry the metal thread
const ALONG = new Set(['stripes', 'chevrons', 'checks', 'barber', 'lozenges', 'wave', 'stitched']), THREADED = new Set(['stripes', 'chevrons', 'dotted', 'knotted', 'embroidery', 'halved', 'banded', 'bordered', 'barber', 'lozenges', 'device', 'tipped', 'flame', 'stitched', 'fringe']);
// three rows swollen by a pixel either side, pinched before and after, a band round the middle
function knot(t, r0, body, bandR) {
  for (const [dr, grow] of [[-1, 0], [0, 1], [1, 1], [2, 1], [3, 0]]) { const r = r0 + dr, w = t.w[r]; if (r < 1 || r > t.E) continue;
    if (!grow) { if (w > 3) { t.cut(r, 0); t.cut(r, w - 1); } t.tones(r, DOWN); continue; }
    const q = dr === 1 ? bandR : body; t.put(r, -1, tex(q)); t.put(r, w, tex(q)); if (dr === 1) t.row(r, bandR); }
}

// ---- cloths: how it takes the light, and what its edges do
const RAG = [   // a torn end: [rows back from the end, side (0 the crest's, 1 the dark edge's), pixels gone]; then the thread left hanging [column from the crest, rows]
  { cuts: [[5, 1, 1], [4, 1, 1], [2, 0, 1], [1, 0, 1], [0, 0, 1], [0, 1, 1]], thread: [2, 3] },
  { cuts: [[6, 0, 1], [5, 0, 1], [3, 1, 1], [2, 1, 1], [1, 1, 2], [0, 1, 2]], thread: [0, 2] },
  { cuts: [[4, 0, 1], [3, 0, 1], [3, 1, 1], [1, 0, 1], [1, 1, 1], [0, 0, 2]], thread: [1, 4] },
];
function tear(t, seed) {
  const P = RAG[seed % RAG.length], E = t.E;
  for (const [de, side, n] of P.cuts) { const r = E - de, w = t.w[r]; let left = 0; for (let j = 0; j < w; j++) if (t.has(r, j)) left++; for (let k = 0; k < n && left > 1; k++, left--) { let j = side ? w - 1 : 0; while (!t.has(r, j) && j >= 0 && j < w) j += side ? -1 : 1; t.cut(r, j); } }
  let j = Math.min(t.w[E] - 1, P.thread[0]); while (j > 0 && !t.has(E, j)) j--; if (!t.has(E, j)) { j = 0; while (j < t.w[E] && !t.has(E, j)) j++; }
  const q = t.rampAt(E, j); for (let k = 1; k <= P.thread[1]; k++) t.put(E + k, j, tex(q, DOWN));
  const b = Math.round(E * 0.45), w = t.w[b]; if (w >= 4) { t.cut(b, w - 1); t.cut(b + 1, w - 1); }   // and a bite out of its edge half way down
}
const RUNES = [['#.#', '.#.', '.#.'], ['.#.', '###', '.#.'], ['##.', '.#.', '.##'], ['#.#', '###', '#.#'], ['.#.', '#.#', '.#.'], ['###', '.#.', '#.#']];
const CLOTH = {
  wool() {},
  // silk: the light lies two rows deep along the crest (the sheen that slides down it is the painter's: L.sheen)
  silk(t) { for (let r = 0; r <= t.E; r++) if (t.w[r] >= 4) t.tone(r, 1, UP); },
  // velvet: a dark pile between a bright crest and a deep edge
  velvet(t) { for (let r = 0; r <= t.E; r++) { const w = t.w[r]; for (let j = w >= 4 ? 2 : 1; j < w; j++) t.tone(r, j, DOWN); } },
  // knitted: ribs across it, two rows up and two down
  knit(t) { for (let r = 0; r <= t.E; r++) if ((r & 3) >= 2) t.tones(r, DOWN); },
  frayed(t, o) { tear(t, o.seed); },
  // beads sewn along the dark edge, two rows to a bead (the weight at the tip is the end's); a poor one has them only near its end
  beaded(t, o) { for (let r = 4; r < t.E - 4; r += 6) { const j = t.w[r] - 1; if ((!o.rich && r < t.E - 16) || !t.has(r, j) || !t.has(r + 1, j)) continue; t.put(r, j, tex(o.rich >= 2 ? RM : RA, 4)); t.put(r + 1, j, tex(o.rich >= 2 ? RM : RA, 2)); } },
  // rune stitches down the middle, a glyph every seven rows (o.glow: the one that is lit; -2: none ever is)
  runes(t, o) { let k = 0; for (let r = 4; r + 2 <= t.E - 3; r += 7, k++) stamp(t, r, RUNES[(o.seed + k) % RUNES.length], RA, o.glow === k ? 4 : o.glow === -2 ? 3 : 2); },
  // lace: scallops along the dark edge and slots let through the middle
  lace(t) { for (let r = 1; r <= t.E; r++) { const w = t.w[r]; if ((r & 3) < 2) { if (t.has(r, w - 1)) t.put(r, w, tex(t.rampAt(r, w - 1))); } else if (w >= 4 && r < t.E - 3 && r > 2) t.put(r, w >> 1, tex(RI)); } },
  // fur: tufts standing off both edges
  fur(t) { for (let r = 1; r <= t.E; r++) { const w = t.w[r]; if ((r & 3) < 2) { if (t.has(r, 0)) t.put(r, -1, tex(t.rampAt(r, 0), UP)); } else if (t.has(r, w - 1)) t.put(r, w, tex(t.rampAt(r, w - 1))); } },
  // feathers: vane after vane, each widening to its foot and cut in under it, a pale quill down the middle
  feather(t) { for (let r = 1; r <= t.E; r++) { const w = t.w[r], k = r % 5; if (k === 0) { if (w > 3) { t.cut(r, 0); t.cut(r, w - 1); } t.tones(r, DOWN); } else if (k >= 3) { if (t.has(r, 0)) t.put(r, -1, tex(t.rampAt(r, 0))); if (t.has(r, w - 1)) t.put(r, w, tex(t.rampAt(r, w - 1))); } if (k && w >= 3) t.tone(r, w >> 1, UP); } },
  // a cord: the lay of the rope turning down it
  cord(t) { for (let r = 0; r <= t.E; r++) { const k = r % 3; if (k === 0) t.tone(r, 0, UP); else if (k === 2) t.tone(r, t.w[r] - 1, DOWN); } },
};

// ---- ends: what the cut (or a fringed pattern, or a set's mark) makes of the tip
const comb = (t, r, ramp, tone = AUTO) => { const w = t.w[r], wide = w <= 3; t.wipe(r); for (let j = wide ? -1 : 0; j < (wide ? 4 : w); j += 2) t.put(r, j, tex(ramp, tone)); };   // teeth a pixel wide, a pixel apart (a narrow end flares to five)
const ENDS = {
  fork(t) { for (const r of [t.E - 1, t.E]) if (t.w[r] >= 3 && t.has(r, t.w[r] >> 1)) t.put(r, t.w[r] >> 1, tex(RI)); },
  blunt(t, o) { t.tones(t.E, DOWN); t.tones(t.E - 3, DOWN); if (o.rich >= 2) t.row(t.E - 1, RM); },
  square(t, o) { if (!o.rich) return; t.row(t.E - 2, o.rich >= 2 ? RM : t.rampAt(t.E, 1)); for (const r of [t.E - 1, t.E]) comb(t, r, t.rampAt(r, 0)); },
  fringe(t, o) { const n = 3 + Math.min(2, o.rich); t.row(t.E - n, RA); t.row(t.E - n - 1, o.rich >= 2 ? RM : RA); for (let r = t.E - n + 1; r <= t.E; r++) comb(t, r, RA); },
  tassel(t, o) { const E = t.E, q = o.rich >= 2 ? RM : RA; t.row(E, q); t.row(E - 1, q); t.tones(E, DOWN); for (let j = 0; j < t.w[E]; j++) t.put(E + 1, j, tex(RA)); for (let k = 2; k <= 4 + (o.rich ? 1 : 0); k++) for (let j = -1; j <= t.w[E]; j += 2) t.put(E + k, j, tex(RA)); },
  torn(t, o) { tear(t, o.seed + 1); },
  point() {},
  round(t) { const E = t.E, w = t.w[E]; if (w > 3) { t.cut(E, 0); t.cut(E, w - 1); } },
  knot(t) { knot(t, t.E - 3, RS, RA); for (const j of [0, 1]) t.put(t.E + 1, j, tex(RS, DOWN)); t.put(t.E + 2, 0, tex(RS, DOWN)); },
};
// what a tip is weighted with: a bead of four (beaded cloth), a relic's jewel
const bead = (t, ramp, r0) => { const c = Math.max(0, (t.w[Math.min(r0, t.rows - 1)] >> 1) - 1); t.put(r0, c, tex(RI)); t.put(r0, c + 1, tex(RI)); t.put(r0 + 1, c, tex(ramp, 4)); t.put(r0 + 1, c + 1, tex(ramp, 3)); t.put(r0 + 2, c, tex(ramp, 3)); t.put(r0 + 2, c + 1, tex(ramp, 1)); };
// a small flame standing off a tip (a candle's, a grave-light): two rows of the cloth's end alight and a point that leans with the phase
function tipFlame(t, ramp, ph) {
  const E = t.E, w = t.w[E], c = w >> 1, lean = [0, -1, 0, 1][ph & 3], tall = ph & 1 ? 3 : 2;
  for (let j = 0; j < w; j++) { t.put(E - 1, j, tex(ramp, j === c ? 3 : 2)); t.put(E, j, tex(ramp, j === c ? 4 : 3)); }
  if (w > 3) { t.cut(E, 0); t.cut(E, w - 1); }
  t.put(E + 1, c, tex(ramp, 4)); if (w > 2) t.put(E + 1, c + (lean || 1), tex(ramp, 3));
  for (let k = 2; k <= tall; k++) t.put(E + k, c + (k > 2 ? lean : 0), tex(ramp, k > 2 ? 2 : 3));
}

// ---- the marks of the sets (src/kit.js LIVERY.mark), worked at each end. S is the set's second tincture (the scarf's
// own dye), A its cloth (the coat's colour) and M its metal.
const MARKS = {
  // the sexton's grave cross: iron, bright on a deep panel of the grave-grey
  cross(t, o) { const E = t.E, w = Math.min(5, t.w[E - 5]), rows = w >= 5 ? ['..#..', '.###.', '..#..', '..#..', '..#..'] : w === 4 ? ['.##.', '####', '.##.', '.##.'] : ['.#.', '###', '.#.', '.#.'], top = E - 2 - rows.length - 1;
    for (let r = top; r <= E - 1; r++) { t.row(r, RA); t.tones(r, DOWN); } t.row(top - 1, RM); t.row(E, RM); stamp(t, top + 1, rows, RM, 4); },
  // the vigil's flame: each tip is a candle's, the wick a band of the vigil's blue
  flame(t, o) { const E = t.E; t.row(E - 4, RM); t.row(E - 3, RA); t.row(E - 2, RA); tipFlame(t, RM, o.flick || 0); },
  // the rookery's feather: the end is one, a silver quill down a rook-black vane cut to a point
  feather(t, o) { const E = t.E, c0 = t.w[E] >> 1; t.row(E - 10, RM);
    for (let e = 9; e >= 0; e--) { const r = E - e, w = t.w[r], c = w >> 1, half = e > 7 ? 1 : e > 1 ? 2 : e; t.wipe(r); for (let j = c - half; j <= c + half; j++) t.put(r, j, tex(RA, e % 3 === 0 && j !== c ? DOWN : AUTO)); t.put(r, c, tex(RM, e % 3 === 0 ? 2 : 3)); if (e % 3 === 0 && half > 1) { t.cut(r, c - half); } }
    t.put(E + 1, c0, tex(RM, 3)); },
  // the founder's bell, hung from each tip by a link of its brass
  bell(t, o) { const E = t.E, c = t.w[E] >> 1; t.row(E - 3, RA); t.row(E - 2, RA); t.row(E, RM); t.put(E + 1, c, tex(RM, 1)); stamp(t, E + 2, ['.#.', '###', '###'], RM, 3, c); t.put(E + 2, c, tex(RM, 4)); t.put(E + 3, c - 1, tex(RM, 4)); t.put(E + 4, c + 1, tex(RM, 1)); t.put(E + 5, c + (o.flick & 1 ? 1 : 0), tex(RM, 1)); },
  // the pilgrim's shell: a scallop of brass, hinge uppermost, its ribs lit, under a band of the road's dun
  shell(t, o) { const E = t.E, w = Math.min(5, t.w[E - 3]), c = Math.round(mid(t.w[E - 3])); t.row(E - 8, RA); t.row(E - 7, RA); t.row(E, RA);
    const rows = w >= 5 ? ['..#..', '.###.', '#####', '#####'] : w === 4 ? ['.##.', '####', '####'] : ['.#.', '###', '###'], top = E - 1 - rows.length; stamp(t, top, rows, RM, 2);
    for (let k = 0; k < rows.length; k++) for (let j = -2; j <= 2; j += 2) if (t.has(top + k, c + j) && t.rampAt(top + k, c + j) === RM) t.put(top + k, c + j, tex(RM, 4)); },
  // the widow's rose, gold at its heart, on a band of her wine
  rose(t, o) { const E = t.E, w = t.w[E - 5], c = Math.round(mid(w)); for (let r = E - 8; r <= E - 2; r++) t.row(r, RA); t.row(E - 9, RM); t.row(E - 1, RM);
    stamp(t, E - 7, w >= 5 ? ['.###.', '#####', '#####', '#####', '.###.'] : ['.#.', '###', '###', '###', '.#.'], RA, 4); stamp(t, E - 6, ['.#.', '###', '.#.'], RA, 2, c); t.put(E - 5, c, tex(RM, 4)); },
  // the ossuary's ribs: three bars of bone, bowed where the cloth is broad
  rib(t, o) { const E = t.E; for (const e of [2, 5, 8]) { const r = E - e, w = t.w[r]; for (let j = 0; j < w; j++) t.put(r - (w >= 5 && j > 0 && j < w - 1 ? 1 : 0), j, tex(RA, j === 0 ? UP : AUTO)); } if (o.rich) t.row(E - 11, RM); },
  // the starless eclipse: a ring of starfire round the dark, on a panel of the void
  eclipse(t, o) { const E = t.E, w = Math.min(5, t.w[E - 4]); for (let r = E - 9; r <= E; r++) t.row(r, RA); t.row(E - 10, RM);
    if (w >= 5) { stamp(t, E - 7, ['.###.', '#...#', '#...#', '#...#', '.###.'], RM, 2); for (const [dr, j] of [[0, 1], [0, 2], [1, 0], [2, 0]]) t.put(E - 7 + dr, j, tex(RM, 4)); }
    else { stamp(t, E - 6, w === 4 ? ['####', '#..#', '#..#', '####'] : ['###', '#.#', '###'], RM, 2); t.put(E - 6, 0, tex(RM, 4)); t.put(E - 6, 1, tex(RM, 4)); t.put(E - 5, 0, tex(RM, 4)); } },
};

// ---- living looks: what the best of them do. cloth(t, o, ph) works the tail for one phase; a mote is what its tips shed
// kind: { n (phases), rate (ticks a phase), x (the effect's ramp: a master ramp, or [ramp, the five steps taken from it]),
//         cloth, mote: [shape, ramp ('x' the effect's, 's' the dye's, 'a' the second colour's, or a master ramp), step lo, hi,
//         how it flies], every: [ticks between motes when it is the whole show, when it is a touch of it], full / shed: what
//         the Outfit page says of it }
const FLY = {   // (face) -> [vx, vy, life lo, life hi, weight, dies on the floor]
  rise: (f) => [-f * (Math.random() * 0.4), -0.4 - Math.random() * 0.5, 18, 32, -0.014, true], fall: () => [Math.random() * 0.3 - 0.15, Math.random() * 0.3, 24, 40, 0.03, true],
  drop: () => [Math.random() * 0.2 - 0.1, 0.2 + Math.random() * 0.4, 14, 24, 0.1, true], hang: () => [Math.random() * 0.16 - 0.08, Math.random() * 0.17 - 0.12, 26, 44, 0, true],
  drift: (f) => [Math.random() * 0.24 - 0.12 - f * 0.08, -0.2 - Math.random() * 0.25, 26, 44, -0.005, true], glint: () => [0, -0.1, 7, 11, 0, true],
  blow: (f) => [-f * (0.1 + Math.random() * 0.4), Math.random() * 0.4 - 0.2, 34, 56, 0.012, true], snap: () => [Math.random() * 2.4 - 1.2, Math.random() * 1.8 - 1.2, 5, 9, 0, true],
};
const LICK = [5, 9, 6, 11, 5, 8];
// an end that burns: the cloth chars a row above the fire, the fire's edge licks up the tail and along it by the phase, a point stands off the tip
function burnEnd(t, o, ph) {
  const E = t.E, wE = t.w[E], c = wE >> 1, k = E < 30 ? 0.7 : 1;
  for (let r = E - 14; r <= E; r++) { if (r < 1) continue; const w = t.w[r], e = E - r; for (let j = 0; j < w; j++) { if (!t.has(r, j)) continue; const h = Math.round((LICK[(j + ph) % 6] + (j === w >> 1 ? 2 : 0)) * k); if (e < h) t.put(r, j, tex(RX, e < 2 ? 4 : e < 4 ? 3 : e < h - 2 ? 2 : 1)); else if (e <= h + 1) t.put(r, j, tex(t.rampAt(r, j), 0)); } }
  const lean = [0, -1, 0, 1][ph & 3]; if (wE > 3) { t.cut(E, 0); t.cut(E, wE - 1); }
  t.put(E + 1, c, tex(RX, 4)); if (wE > 2) t.put(E + 1, c + (lean || -1), tex(RX, 3)); t.put(E + 2, c + lean, tex(RX, 3)); if (ph & 1) t.put(E + 3, c + lean, tex(RX, 2));
}
// a drop that gathers at the tip and falls (the mote takes it from there); the end hangs wet and dark
function dropEnd(t, o, ph) {
  const E = t.E, c = Math.min(t.w[E] - 1, t.w[E] >> 1); for (let r = E - 6; r <= E; r++) t.tones(r, DOWN); t.row(E, RX); t.tones(E, 1);
  if (ph >= 1) t.put(E + 1, c, tex(RX, ph >= 3 ? 2 : 3)); if (ph >= 2) t.put(E + 2, c, tex(RX, ph >= 3 ? 3 : 4)); if (ph >= 3) { t.put(E + 3, c, tex(RX, 4)); if (t.w[E] > 2) { t.put(E + 2, c + 1, tex(RX, 2)); t.put(E + 3, c + 1, tex(RX, 3)); } } if (ph >= 4) t.put(E + 4, c, tex(RX, 4));
}
const RIME = [6, 11, 7, 13, 6, 10];
// stars worked into the cloth: each a bar of three that opens to a cross and closes, in its own time; never a lone pixel
const stars = (t, o, ph, stop = 3) => { let k = 0; for (let r = 5; r + 2 < t.E - stop; r += 7, k++) { const w = t.w[r], c = w >= 5 ? 1 + ((k * 2) % 3) : w >> 1, s = (ph + k * 3) % 8; if (s < 1 || s > 4) continue; const open = s === 2 || s === 3;
    t.put(r, c, tex(RX, open ? 3 : 2)); t.put(r + 1, c, tex(RX, open ? 4 : 3)); t.put(r + 2, c, tex(RX, open ? 3 : 2)); if (open && w >= 3) { t.put(r + 1, c - 1, tex(RX, s === 2 ? 3 : 2)); t.put(r + 1, c + 1, tex(RX, s === 2 ? 3 : 2)); } } };
// blossoms worked down it that open and close
const blooms = (t, o, ph) => { let k = 0; for (let r = 8; r + 2 < t.E - 3; r += 10, k++) { const w = t.w[r], c = w >= 5 ? 1 + (k & 1) * 2 : w >> 1, open = (ph + k) & 1; stamp(t, r, open && w >= 3 ? ['.#.', '###', '.#.'] : ['#', '#', '#'], RX, 3, c); t.put(r + 1, c, tex(RX, 4)); } };
const FXS = {
  burn: { n: 4, rate: 5, x: ['ENV.flame', [0, 1, 2, 3, 4]], cloth: burnEnd, mote: ['diamond', 'x', 2, 3, 'rise'], every: [7, 22], full: 'ITS ENDS BURN', shed: 'EMBERS FROM ITS TIPS' },
  grave: { n: 4, rate: 6, x: ['GARRISON.hex', [1, 2, 3, 4, 5]], cloth: burnEnd, mote: ['wisp', 'x', 2, 3, 'drift'], every: [8, 22], full: 'GRAVE-FIRE EATS ITS ENDS', shed: 'GRAVE-LIGHT FROM ITS TIPS' },
  wight: { n: 4, rate: 6, x: ['ENV.verdigris+HERO.verdigris', [1, 3, 4, 5, 5]], cloth: (t, o, ph) => tipFlame(t, RX, ph), mote: ['wisp', 'x', 3, 4, 'drift'], every: [9, 24], full: 'A GRAVE-LIGHT AT EACH TIP', shed: 'GRAVE-LIGHT FROM ITS TIPS' },
  candle: { n: 4, rate: 6, x: 'ENV.glassG', cloth: (t, o, ph) => tipFlame(t, RM, ph), mote: ['diamond', 'x', 3, 4, 'rise'], every: [10, 26], full: 'ITS TIPS ARE CANDLE FLAMES', shed: 'CANDLE SPARKS FROM ITS TIPS' },
  bleed: { n: 6, rate: 8, x: ['ENV.blood+ARMS.crimson', [2, 4, 5, 7, 8]], cloth: dropEnd, mote: ['drop', 'x', 2, 3, 'drop'], every: [0, 30], drips: 5, full: 'IT DRIPS BLOOD', shed: 'A DROP OF BLOOD, NOW AND THEN' },
  drip: { n: 6, rate: 7, x: 'GARRISON.oath', cloth: dropEnd, mote: ['drop', 'x', 2, 3, 'drop'], every: [0, 30], drips: 5, sheen: [3, 60], full: 'THE TIDE RUNS DOWN IT AND DRIPS', shed: 'A DROP OF THE SEA, NOW AND THEN' },
  // rime: the end is frosted by a ragged line, icicles off the tip, a glint that moves about it
  frost: { n: 6, rate: 11, x: ['ENV.ice', [2, 3, 4, 5, 6]], cloth: (t, o, ph) => { const E = t.E, wE = t.w[E], k = E < 30 ? 0.7 : 1; each(t, (r, j, w, e) => { if (e < RIME[j % 6] * k) t.dye(r, j, RX); }, E - 14);
      t.put(E + 1, 0, tex(RX, 3)); t.put(E + 2, 0, tex(RX, 4)); if (wE > 2) { t.put(E + 1, wE - 1, tex(RX, 2)); t.put(E + 2, wE - 1, tex(RX, 3)); t.put(E + 3, wE - 1, tex(RX, 4)); if (wE > 3) t.put(E + 1, wE >> 1, tex(RX, 3)); }
      const g = [[E - 2, 0], [E - 6, Math.min(1, wE - 1)], [E - 4, Math.max(0, wE - 2)]][ph % 3]; if (ph !== 3) { t.put(g[0], g[1], tex(RX, 4)); t.put(g[0] - 1, g[1], tex(RX, 4)); if (ph < 3) t.put(g[0], g[1] + (g[1] ? -1 : 1), tex(RX, 4)); } }, mote: ['flake', 'x', 3, 4, 'fall'], every: [12, 30], full: 'RIME ON ITS ENDS, ICE AT ITS TIPS', shed: 'FROST FROM ITS TIPS' },
  stars: { n: 8, rate: 9, x: 'GARRISON.starfire', cloth: (t, o, ph) => stars(t, o, ph, o.mark ? 12 : 3), mote: ['cross', 'x', 3, 4, 'hang'], every: [12, 30], full: 'STARS COME AND GO IN IT', shed: 'A STAR FROM ITS TIPS, NOW AND THEN' },
  // a shroud: the end thins to two tendrils that sway
  ghost: { n: 4, rate: 9, x: 'GARRISON.oath', cloth: (t, o, ph) => { const E = t.E; for (let e = 0; e < 7; e++) { const r = E - e, w = t.w[r], a = ((e + ph) >> 1) & 1, b = w - 1 - (((e + ph + 1) >> 1) & 1), q = t.rampAt(r, 0), wide = e >= 4 && w >= 5; for (let j = -1; j <= w; j++) t.cut(r, j);
        t.put(r, a, tex(e < 3 ? RX : q, e < 3 ? 3 : AUTO)); if (wide) t.put(r, a + 1, tex(q)); if (b > a + (wide ? 1 : 0)) { t.put(r, b, tex(e < 3 ? RX : q, e < 3 ? 2 : AUTO)); if (wide && b - 1 > a + 1) t.put(r, b - 1, tex(q)); } }
      const a = ((ph + 3) >> 1) & 1; t.put(E + 1, a, tex(RX, 3)); t.put(E + 2, a, tex(RX, 2)); t.put(E + 3, a ^ 1, tex(RX, 2)); t.put(E + 4, a ^ 1, tex(RX, 1)); }, mote: ['wisp', 'x', 2, 3, 'drift'], every: [9, 24], full: 'ITS ENDS THIN TO MIST', shed: 'MIST FROM ITS TIPS' },
  gild: { n: 1, rate: 60, x: 'HERO.gold', cloth: (t) => { for (let r = 0; r <= t.E; r++) if (t.has(r, 0)) t.put(r, 0, tex(RX)); }, mote: ['glint', 'x', 3, 4, 'glint'], every: [12, 30], sheen: [2, 56], full: 'GOLD THAT CATCHES THE LIGHT', shed: 'GLINTS OF GOLD' },
  moon: { n: 1, rate: 60, x: 'ARMS.silver', cloth: (t) => { for (let r = 0; r <= t.E; r++) if (t.has(r, 0)) t.put(r, 0, tex(RX)); }, mote: ['glint', 'x', 3, 4, 'glint'], every: [13, 32], sheen: [2, 56], full: 'THE MOON RUNS DOWN ITS EDGE', shed: 'GLINTS OF SILVER' },
  petal: { n: 2, rate: 40, x: ['FOLK.pink', [1, 2, 3, 4, 5]], cloth: blooms, mote: ['petal', 'x', 2, 3, 'blow'], every: [10, 26], full: 'IT BLOOMS, AND SHEDS ITS PETALS', shed: 'A PETAL, NOW AND THEN' },
  // smoke: the hem smoulders under a charred edge
  smoke: { n: 4, rate: 9, x: ['ARMS.ember', [0, 1, 2, 3, 4]], cloth: (t, o, ph) => { const E = t.E; for (let r = E - 5; r <= E - 2; r++) t.tones(r, DOWN); t.tones(E - 2, 0); for (const r of [E - 1, E]) { t.row(r, RX); t.tones(r, [1, 2, 3, 2][(ph + (r === E ? 0 : 1)) & 3]); } }, mote: ['wisp', 'ARMS.ray', 1, 2, 'drift'], every: [9, 24], full: 'ITS HEM SMOULDERS', shed: 'SMOKE FROM ITS TIPS' },
  rune: { n: 1, rate: 8, x: 'GARRISON.starfire', cloth: () => {}, mote: ['glint', 'a', 3, 4, 'glint'], every: [12, 30], full: 'ITS RUNES LIGHT IN TURN', shed: 'ITS RUNES LIGHT IN TURN' },   // (the glyphs' turn is the cloth's: CLOTH.runes)
  feather: { n: 1, rate: 60, x: 'GARRISON.tails', cloth: () => {}, mote: ['feather', 's', 2, 3, 'blow'], every: [12, 28], full: 'IT SHEDS FEATHERS', shed: 'A FEATHER, NOW AND THEN' },
  // a spark that runs down the crest
  spark: { n: 12, rate: 3, x: 'GARRISON.storm', cloth: (t, o, ph) => { const r = ph * 4 + 1; if (ph > 9 || r + 2 > t.E - (o.mark ? 4 : 0)) return; for (const k of [0, 1, 2]) { if (t.has(r + k, 0)) t.put(r + k, 0, tex(RX, k === 1 ? 4 : 3)); if (k === 1 && t.w[r + k] > 2 && t.has(r + k, 1)) t.put(r + k, 1, tex(RX, 3)); } }, mote: ['cross', 'x', 3, 4, 'snap'], every: [7, 20], full: 'A SPARK RUNS DOWN IT', shed: 'SPARKS FROM ITS TIPS' },
  // moss: blooms that swell and fade
  spore: { n: 2, rate: 30, x: ['GARRISON.hex', [1, 2, 3, 4, 5]], cloth: (t, o, ph) => { let k = 0; for (let r = 7; r + 1 < t.E - 2; r += 9, k++) { const w = t.w[r], j = k & 1 ? Math.max(0, w - 2) : 0, big = (ph ^ k) & 1; for (const [dr, dj] of [[0, 0], [0, 1], [1, 0], [1, 1]]) if (t.has(r + dr, j + dj)) t.put(r + dr, j + dj, tex(RX, dr + dj === 0 ? 3 : 2)); if (big && t.has(r + 2, j)) { t.put(r + 2, j, tex(RX, 1)); if (t.has(r - 1, j + 1)) t.put(r - 1, j + 1, tex(RX, 2)); } } }, mote: ['flake', 'x', 2, 3, 'drift'], every: [11, 28], full: 'MOSS BLOOMS ON IT', shed: 'SPORES FROM ITS TIPS' },
  // rust: it is eaten in patches, and sheds them
  flake: { n: 1, rate: 60, x: 'ZOMBIE.rust', cloth: (t) => { let k = 0; for (let r = 9; r + 2 < t.E; r += 8, k++) { const w = t.w[r], j = k & 1 ? 0 : Math.max(0, w - 2); for (const [dr, dj] of [[0, 0], [1, 0], [1, 1], [2, 0]]) if (t.has(r + dr, j + dj)) t.put(r + dr, j + dj, tex(RX, dr === 1 ? 1 : 0)); } }, mote: ['flake', 'x', 2, 3, 'fall'], every: [10, 26], full: 'IT RUSTS, AND SHEDS ITS RUST', shed: 'FLAKES OF RUST' },
  bone: { n: 1, rate: 60, x: 'ARMS.ivory', cloth: () => {}, mote: ['flake', 'x', 3, 4, 'fall'], every: [10, 26], full: 'IT SHEDS BONE DUST', shed: 'BONE DUST, NOW AND THEN' },
  dust: { n: 1, rate: 60, x: 'ARMS.ash', cloth: () => {}, mote: ['puff', 'x', 2, 3, 'drift'], every: [12, 28], full: 'THE ROAD\'S DUST FALLS FROM IT', shed: 'A LITTLE OF THE ROAD\'S DUST' },
};
const SH = { cross: [[1, 0], [0, 1, 3], [1, 2]], diamond: [[1, 0], [0, 1, 3], [0, 2, 3], [1, 3]], flake: [[0, 0, 2], [1, 1, 2]], feather: [[2, 0, 2], [1, 1, 2], [0, 2, 2]], petal: [[0, 0, 2], [0, 1, 3], [1, 2, 2]],
  puff: [[1, 0, 2], [0, 1, 4], [1, 2, 3]], drop: [[0, 0, 2], [0, 1, 2], [0, 2, 2]], wisp: [[0, 0, 2], [1, 1, 2], [1, 2, 2], [0, 3, 2]], glint: [[1, 0], [1, 1], [0, 2, 3], [1, 3], [1, 4]] };   // every mote a shape of three to six pixels, never one (as src/coatfx.js)
// what a dye does when its scarf lives (a cloth or a set's mark may say otherwise)
const FX_OF = { wine: 'petal', blood: 'bleed', ember: 'burn', rust: 'flake', ochre: 'gild', moss: 'spore', sea: 'drip', night: 'stars', ash: 'smoke', linen: 'ghost', ivory: 'frost', grey: 'smoke', silver: 'moon', copper: 'spark', shroud: 'ghost',
  rag: 'dust', gold: 'gild', coat: 'drip', leather: 'burn', horn: 'smoke', ebony: 'stars', purple: 'stars', rose: 'petal', olive: 'spore', frost: 'frost', storm: 'spark', slate: 'moon', venom: 'grave', lichen: 'spore', heather: 'ghost' };
// the weave of each set's house: every scarf of a set is worked in its house's pattern, in a cloth that grows richer as the
// road deepens (early, in the middle, late), whatever its own parts said; and none is of a cut too narrow to carry the mark
const HOUSE = { sexton: ['stitched', 'wool', 'wool', 'velvet'], vigil: ['bordered', 'wool', 'silk', 'silk'], rookery: ['chevrons', 'wool', 'wool', 'feather'], founder: ['stripes', 'knit', 'wool', 'velvet'],
  pilgrim: ['plain', 'wool', 'wool', 'wool'], widow: ['plain', 'wool', 'lace', 'lace'], ossuary: ['dotted', 'wool', 'wool', 'beaded'], starless: ['plain', 'wool', 'velvet', 'velvet'] };
const BROAD = { pennon: 'scarf', veil: 'stole', cord: 'scarf', sash: 'scarf' };
const MARK_FX = { cross: 'wight', flame: 'candle', feather: 'feather', bell: 'spark', shell: 'dust', rose: 'petal', rib: 'bone', eclipse: 'stars' };
// a dye too dark to be seen on the castle's stone is worn a step or two up its ramp, its lights taken from a master ramp that carries on from it
const LIFT = { ebony: [1, 'GARRISON.tails'], 'ARMS.ebony': [1, 'GARRISON.tails'], night: [1, 'GARRISON.starfire'], 'ARMS.obsidian': [1, 'GARRISON.starfire'], leather: [1, 'ARMS.copper'], slate: [1, 'ARMS.silver'], 'FOLK.black': [2, 'GARRISON.tails'] };
const OLD_TIER = { mourning: 3, ravenmantle: 6, embercoat: 9, vespercloak: 12, pall: 15 };   // the scarves the road began with have no tier of their own

// ---------------------------------------------------------------- colours
const lum = (h) => 0.2126 * parseInt(h.slice(1, 3), 16) + 0.7152 * parseInt(h.slice(3, 5), 16) + 0.0722 * parseInt(h.slice(5, 7), 16);
const five = (R) => (R.length === 5 ? R : [0, 1, 2, 3, 4].map((n) => R[Math.round((n * (R.length - 1)) / 4)]));
const steps = (PAL, key) => { const d = DYES[key]; if (d) { const R = (PAL && PAL[d[0]] && PAL[d[0]][d[1]]) || []; return d[2] ? d[2].map((i) => R[i]).filter(Boolean) : R; }
  const R = String(key).split('+').flatMap((q) => { const [g, m] = q.split('.'); return (PAL && PAL[g] && PAL[g][m]) || []; }); return String(key).includes('+') ? [...R].sort((a, b) => lum(a) - lum(b)) : R; };
// a dye (a key of DYES) or a master ramp ('GROUP.name'; 'A+B' joins two, darkest first; [ramp, the steps taken]) as five steps, dark to light
export function rampAt(PAL, key) {
  const R = Array.isArray(key) ? key[1].map((i) => steps(PAL, key[0])[i]).filter(Boolean) : steps(PAL, key); if (!R.length) return SCARF;
  const F = five(R), up = LIFT[key]; if (!up) return F;
  const more = steps(PAL, up[1]).filter((h) => lum(h) > lum(F[4]) + 12); return [...F, ...more, F[4], F[4]].slice(up[0], up[0] + 5);
}
const darker = (R) => [R[0], R[0], R[1], R[2], R[3]];   // the far tail: every step one down
const rgbd = (a, b) => { const p = (h, i) => parseInt(h.slice(i, i + 2), 16); return Math.hypot(p(a, 1) - p(b, 1), p(a, 3) - p(b, 3), p(a, 5) - p(b, 5)); };
// the thread of metal a rich scarf is worked with: gold or silver, whichever stands further off both its colours
const threadFor = (PAL, S, A) => { const G = rampAt(PAL, 'HERO.gold'), V = rampAt(PAL, 'ARMS.silver'); return Math.min(rgbd(G[3], S[2]), rgbd(G[3], A[2])) >= Math.min(rgbd(V[3], S[2]), rgbd(V[3], A[2])) ? G : V; };
// the second colour must part from the first: where their middles are too near in value it is worn a step up its ramp, or down
const apart = (S, A) => (Math.abs(lum(A[2]) - lum(S[2])) >= 26 ? A : lum(A[3]) - lum(S[2]) >= lum(S[2]) - lum(A[1]) ? [A[1], A[2], A[3], A[4], A[4]] : darker(A));

// ---------------------------------------------------------------- the look of a scarf
const hashS = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
// what a piece's scarf does when it lives, from the piece alone: { kind, full } or null (the look's fx carries the rest)
export function scarfFxOf(id, it) {
  const q = it && it.look; if (!q || (q.dye === 'purple' && q.pattern === 'plain' && q.texture === 'wool' && !q.cut)) return null;
  const tier = it.tier ?? OLD_TIER[id] ?? 0, V = it.set && LIVERY[it.set], full = tier >= 15; if (!full && tier < 12 && !it.rare) return null;
  const kind = q.fx || (V ? MARK_FX[V.mark] : q.texture === 'runes' ? 'rune' : q.texture === 'feather' ? 'feather' : FX_OF[q.dye]) || 'stars'; return FXS[kind] ? { kind, full } : null;
}
// in a few words, for the Outfit page (as src/coat.js lookWords)
export const scarfWords = (id, it) => { const f = scarfFxOf(id, it); return !f ? '' : f.full ? FXS[f.kind].full : 'A TOUCH: ' + FXS[f.kind].shed; };
// one tail of a look at one phase, flat (which: 0 the near tail, 1 the far one, 2 the icon's)
function weave(L, which, ph) {
  const cut = CUTS[L.cut], t = new Tail(which === 2 ? cut.i : which ? cut.b : cut.a), o = { rich: L.rich, seed: L.seed + (which === 1 ? 1 : 0), far: which === 1, glow: L.runic ? ph - 1 : -2, mark: L.mark, flick: L.runic ? 0 : ph }, F = L.fx && L.fx.full ? FXS[L.fx.kind] : null;
  (PATTERN[L.pattern] || PATTERN.plain)(t, o);
  if (L.rich >= 1 && L.pattern !== 'fringe' && L.cut !== 'pennon' && L.cut !== 'cord' && L.cut !== 'veil') t.tones(t.E - 1, DOWN);   // a turned hem
  if (L.rich >= 2 && !L.mark && !THREADED.has(L.pattern) && L.cut !== 'sash' && L.cut !== 'muffler' && L.cut !== 'stole' && t.w[t.E - 3] > 1) t.row(t.E - 3, RM);   // a line of metal thread above it, where nothing else has worked one
  (CLOTH[L.texture] || CLOTH.wool)(t, o);
  // a set's scarf: its mark at the end, and above it the bars of its rank (one of the cloth's colour by the middle of the castle, one of metal after it, two at the end of the road)
  if (L.mark) { MARKS[L.mark](t, o); if (L.rich) t.row(t.E - 13, L.rich >= 2 ? RM : RA); if (L.rich >= 3) t.row(t.E - 15, RM); if (cut.end === 'torn') tear(t, o.seed + 1); }
  else { const end = L.pattern === 'fringe' ? 'fringe' : L.texture === 'frayed' ? null : cut.end; if (end) ENDS[end](t, o); }
  if (F) F.cloth(t, o, L.runic ? 0 : ph);
  // a weight at the tip: a bead of four on beaded cloth, a jewel on a relic (not where the tip burns, drips or carries a mark of its own)
  if ((L.texture === 'beaded' || L.rare) && !(F && /burn|grave|wight|candle|ghost|bleed|drip|frost/.test(L.fx.kind)) && L.mark !== 'bell' && L.mark !== 'flame' && L.mark !== 'feather') bead(t, L.rare ? RM : RA, Math.min(t.last() + 1, t.rows - 3));
  return t.bake();
}
const glyphsOf = (widths) => { let k = 0; for (let r = 4; r + 2 <= (widths.length - 1) * 3 - 4; r += 7) k++; return k; };
// the cloth wound at his neck (the hero's own five purple steps, dark to light: its underside, its lower fold, its body,
// its lit top, a glint): a scarf worked all along in a second colour shows a fold of it there, a set's a line of its metal
function wrapOf(L) {
  const { S, A, M } = L;
  if (L.set) return L.rich ? [S[0], M[2], S[2], S[3], M[4]] : S;
  if (!L.rich) return S;
  if (L.pattern === 'halved' || L.pattern === 'counter') return [A[1], A[2], S[2], S[3], S[4]];
  if (L.pattern === 'bordered') return [A[1], S[1], S[2], A[3], A[4]];
  return ALONG.has(L.pattern) ? [S[0], A[2], S[2], S[3], S[4]] : S;
}
// scarfLookOf(id, the piece, the palette of assets/art.json) -> the look the painter draws: { key, own (his own purple:
// nothing made), wrap (the five steps of the cloth wound at his neck), cut, tabs [near, far][phase] (icon: one tail, as
// the icon draws it), pal [near, far] (ramp * 5 + step -> colour), rate (ticks a phase), sheen ([ticks a row, rows in a
// pass] or null), fx (what it sheds, or null) }
export function scarfLookOf(id, it, PAL, icon = false) {
  const q = it && it.look, own = !q || (q.dye === 'purple' && q.pattern === 'plain' && q.texture === 'wool' && !q.cut);
  if (own) return { key: 'purple', own: true, S: SCARF, S2: darker(SCARF), wrap: SCARF, cut: 'scarf', fx: null };
  const tier = it.tier ?? OLD_TIER[id] ?? 0, V = it.set && LIVERY[it.set], seed = hashS(id);
  // a set's scarf is in its livery: dyed in the second tincture, worked in the cloth's colour as the coat wears it, and in the set's metal
  const S = rampAt(PAL, V ? V.second : q.dye), A = V ? five(steps(PAL, V.cloth)) : apart(S, rampAt(PAL, q.alt)), M = V ? rampAt(PAL, V.metal) : threadFor(PAL, S, A);
  const H = V && HOUSE[it.set], cut0 = CUTS[q.cut] ? q.cut : cutOf(it.name);
  const L = { key: id, own: false, S, A, M, tier, rich: tier < 5 ? 0 : tier < 10 ? 1 : tier < 15 ? 2 : 3, seed, rare: !!it.rare, set: it.set || null, mark: V ? V.mark : null, cut: V ? BROAD[cut0] || cut0 : cut0, pattern: H ? H[0] : q.pattern, texture: H ? H[tier < 6 ? 1 : tier < 12 ? 2 : 3] : q.texture, fx: null, sheen: null, rate: 60 };
  // what it does when it lives: the whole show from tier 15, a touch of it (its motes, and fewer) from 12 and on a relic
  const f = scarfFxOf(id, it), F = f && FXS[f.kind], full = !!f && f.full; let X = SCARF;
  if (F) { X = rampAt(PAL, V && f.kind !== 'wight' ? V.air[1] : F.x); const m = F.mote, mr = V ? rampAt(PAL, V.air[1]) : m[1] === 'x' ? X : m[1] === 's' ? S : m[1] === 'a' ? A : rampAt(PAL, m[1]);
    L.fx = { kind: f.kind, full, shape: SH[V ? V.air[0] : m[0]], cols: [mr[m[2]], mr[m[3]]], fly: FLY[m[4]], every: F.every[full ? 0 : 1], drips: full ? F.drips || 0 : 0 }; if (F.sheen && full) L.sheen = F.sheen; }
  if (L.texture === 'silk' && !L.sheen) L.sheen = [4, 64];   // silk: a band of light slides down it
  L.runic = L.texture === 'runes' && (!!f || L.rich >= 1);   // rune stitches that light in turn (they are only stitches at the gate)
  const ramps = [S, A, M, X, X, [INK, INK, INK, INK, INK]], n = L.runic ? glyphsOf(CUTS[L.cut].a) + 2 : full && F.n > 1 ? F.n : 1;
  L.pal = [ramps.flat(), ramps.map((R, i) => (i === 5 ? R : darker(R))).flat()]; L.rate = L.runic ? (full ? 7 : f ? 10 : 16) : n > 1 ? F.rate : 60;
  L.tabs = icon ? [Array.from({ length: n }, (_, ph) => weave(L, 2, ph))] : [0, 1].map((far) => Array.from({ length: n }, (_, ph) => weave(L, far, ph)));
  L.wrap = wrapOf(L); L.S2 = darker(S);
  return L;
}

// ---------------------------------------------------------------- drawing a tail
// One tail of the scarf worn (L from scarfLookOf; far: the shorter, darker tail behind) along its chain of nodes: an ink
// edge under everything (bare: none, for a picture that is outlined afterwards), then the cloth, row by row from the
// look's own table. A row past the last node hangs on from it the way the last link points. `tick` picks a living
// look's phase and where a sheen has slid to.
export function drawTail(ctx, nodes, cx, cy, face, L, far, tick, bare = false) {
  if (L.own) { drawOwn(ctx, nodes, far ? TAIL_B : TAIL_A, cx, cy, face, far ? L.S2 : L.S); return; }
  const tabs = L.tabs[far ? 1 : 0], T = tabs[tabs.length > 1 ? Math.floor(tick / L.rate) % tabs.length : 0], P = L.pal[far ? 1 : 0], n = nodes.length, R = T.rows, base = (n - 1) * 3, mir = face > 0;
  const sh = L.sheen ? (Math.floor(tick / L.sheen[0]) % L.sheen[1]) - 3 : -99;
  for (let pass = bare ? 1 : 0; pass < 2; pass++) for (let i = 0; i < n && i * 3 < R; i++) {
    const ext = i === n - 1, q = ext ? i - 1 : i, a = nodes[q], b = nodes[q + 1], dx = b.x - a.x, dy = b.y - a.y, len0 = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy)))), steep = Math.abs(dy) > Math.abs(dx);
    const c = q > 0 ? (a.x - nodes[q - 1].x) * dy - (a.y - nodes[q - 1].y) * dx : 0, lit = c * face <= 0.6, len = ext ? R - base : len0, ox = ext ? b.x : a.x, oy = ext ? b.y : a.y, sx = dx / len0, sy = dy / len0;
    for (let k = 0; k < len; k++) {
      const r = ext ? base + k : i * 3 + Math.max(0, 2 - (len - 1 - k)); if (r >= R) break; const m = T.n[r]; if (!m) continue;
      const x = Math.round(ox + sx * k - cx), y = Math.round(oy + sy * k - cy), w = T.w[r], h = w >> 1, lo = T.lo[r];
      if (pass === 0) { ctx.fillStyle = INK; if (steep) ctx.fillRect(x - h + (mir ? w - 1 - (lo + m) : lo - 1), y - 1, m + 2, 3); else ctx.fillRect(x - 1, y - h + lo - 1, 3, m + 2); continue; }
      const o = T.off[r], glint = lit && r >= sh && r < sh + 3; let run = null, rs = 0, rn = 0;
      for (let j = 0; j <= m; j++) {
        let col = null;
        if (j < m) { const v = T.tex[o + j]; if (v !== EMPTY) { let tn = (v >> 2) & 7; if (tn > 4) { const role = v & 3; tn = lit ? LITT[role] + (tn === UP ? 1 : tn === DOWN ? -1 : 0) : DIMT[role] - (tn === DOWN ? 1 : 0); if (glint && j < 2) tn++; tn = tn < 0 ? 0 : tn > 4 ? 4 : tn; } col = P[(v >> 5) * 5 + tn]; } }
        if (col === run) { rn++; continue; }
        if (run) { ctx.fillStyle = run; const j0 = lo + rs; if (steep) ctx.fillRect(x - h + (mir ? w - j0 - rn : j0), y, rn, 1); else ctx.fillRect(x, y - h + j0, 1, rn); }
        run = col; rs = j; rn = 1;
      }
    }
  }
}

// ---------------------------------------------------------------- what a living scarf sheds
// once a tick from the hero's update (never while he reels, a foe's tell is in sight or the air is kept quiet: the
// caller's to say): a mote from one tip or the other, in the look's own colours. `parts` is the game's (src/fx.js G.parts).
export function shedScarf(parts, L, near, far, face, tick, moving) {
  const F = L.fx; if (!F || !F.shape || parts.length >= 480) return;
  if (F.drips) { if (tick % L.rate || Math.floor(tick / L.rate) % L.tabs[0].length !== F.drips) return; }   // a drop falls as the one gathered at the tip lets go
  else if (!F.every || tick % (F.every * (moving ? 1 : 2))) return;
  const tail = F.drips || Math.floor(tick / F.every) & 1 ? near : far, T = L.tabs[tail === near ? 0 : 1][0], q = tail[Math.min(tail.length - 1, Math.ceil(T.rows / 3))], f = F.fly(face);
  parts.push({ x: q.x - 1, y: q.y - 1, vx: f[0], vy: f[1], c: F.cols[Math.random() < 0.5 ? 0 : 1], s: 2, sh: F.shape, life: f[2] + Math.floor(Math.random() * (f[3] - f[2] + 1)), g: f[4], soft: f[5] });
}
