// The shapes a flag's cloth takes, frame by frame, as whole-px shifts: numbers only (no pictures), shared by the game
// (src/flags.js builds each frame's pixels from them) and the checks (tools/check_flags.mjs; the bake of art baked
// whole, tools/art/cloth.mjs, stops on a cloth they find fault with).
//   hang  a banner from a bar. It swings about a lean downwind, so its hem is never left plumb: calm, from a px upwind to
//         two (a banner of 60 rows or more: three) downwind, crossing zero; in a gust the same a px further out. The hem
//         moves a px every frame (a swing has twice as many frames as the hem has px to go), and the wave that moves it
//         runs down the cloth from the bar: nothing in its top fifth, a px by two fifths down. A banner under 20 rows
//         has one jog in it, running from a third of the way down to the hem, frame by frame.
//   fly   a flag on a staff: its columns rise and fall in a wave from the hoist (still) to the fly. A flag under 30 px
//         long (and one that moves a px at most) has one step in it at a time, running from a third along to the fly,
//         lifting the fly one way, then the other (its wavelength twice its length).
//   string pennants on a line: the line ripples along its length, still at both ends
const TAU = Math.PI * 2;
const tri = (x) => { const u = x - Math.floor(x); return 1 - Math.abs(2 * u - 1); };   // 0 .. 1 .. 0 over a cycle

// A wave's whole-px shifts R[0..span] made fit to draw: never more than a px from the one before, and never a short
// stretch (under L) out of line with the cloth on both sides of it (a strip torn loose, a spike on an edge)
export function smooth(R, span, L) {
  for (let d = 1; d <= span; d++) R[d] = Math.max(R[d - 1] - 1, Math.min(R[d - 1] + 1, R[d]));
  for (let pass = 0, moved = true; moved && pass < 4; pass++) {
    moved = false;
    for (let a = 1; a <= span;) {
      let b = a; while (b < span && R[b + 1] === R[a]) b++;
      if (b < span && R[a - 1] === R[b + 1] && b - a + 1 < L) { for (let d = a; d <= b; d++) R[d] = R[a - 1]; moved = true; }
      a = b + 1;
    }
  }
}

// how a banner of span rows (bar to hem) swings: n frames a swing; lo..hi its hem calm, glo..ghi in a gust
export function hangSwing(span) {
  if (span < 20) { const s0 = Math.round(span / 3), n = Math.max(2, Math.min(8, span - s0 + 1)); return { short: true, n, s0, lo: 1, hi: 1, glo: 1, ghi: 2 }; }
  const hi = span >= 60 ? 3 : 2;
  return { short: false, n: 2 * (hi + 1), lo: -1, hi, glo: 0, ghi: hi + 1 };
}
// its rows' shifts in frame f (g: 1 in a gust), downwind positive, into R (span + 1 long)
export function hangRows(span, f, g, R = new Int32Array(span + 1), sw = hangSwing(span)) {
  const n = sw.n; f = ((f % n) + n) % n;
  if (sw.short) {
    const J = Math.round(sw.s0 + ((span - sw.s0) * f) / Math.max(1, n - 1));
    for (let d = 0; d <= span; d++) R[d] = (d >= J ? 1 : 0) + (g && d >= Math.max(J + 1, span - 1) ? 1 : 0);
    return R;
  }
  const lo = g ? sw.glo : sw.lo, hi = g ? sw.ghi : sw.hi, lam = Math.max(30, 2 * span), x = f / n;
  for (let d = 0; d <= span; d++) {
    const e = Math.max(0, Math.min(1, (d / span - 0.2) / 0.6)) ** 0.8;
    R[d] = Math.round(e * (lo + (hi - lo) * tri(x + (span - d) / lam)));
  }
  smooth(R, span, Math.max(3, Math.round(span / 10)));
  return R;
}

// a flag's columns (or a string's) in frame f of n: A the most it moves (g: 1 in a gust, a px more), lam its wavelength,
// ph its phase; end the last column of it that is more than a px thin (a thinner tail moves with it)
export const flyFrames = (kind, span, A) => (kind === 'fly' && (span < 30 || A <= 1) ? 2 * Math.min(6, span - Math.round(span / 3) + 1) : kind === 'fly' ? 12 : 10);
export function flyRows(kind, span, f, g, A, lam, ph, R = new Int32Array(span + 1), n = flyFrames(kind, span, A), end = span) {
  f = ((f % n) + n) % n;
  if (kind === 'fly' && (span < 30 || A <= 1)) {
    // one step at a time: it runs from a third along to the fly in half the frames, lifting the fly; then again, dropping it
    const h = n >> 1, k = f % h, s = f < h ? 1 : -1, s0 = Math.min(Math.round(span / 3), end), J = Math.round(s0 + ((end - s0) * k) / Math.max(1, h - 1));
    for (let d = 0; d <= span; d++) R[d] = d >= J ? s : 0;
    return R;
  }
  const th = (TAU * f) / n, Ag = A + g, k1 = TAU / lam;
  for (let d = 0; d <= span; d++) { const u = d / span, e = kind === 'string' ? Math.sin(Math.PI * u) : u ** 1.25; R[d] = Math.round(e * Ag * Math.sin(k1 * d - th + ph)); }
  smooth(R, span, 3);
  return R;
}

// What is wrong with a banner's swing (an empty list: nothing): a frame the same as the one before it, the cloth left
// still (as painted) for more than a frame, its hem held, its top fifth moving, nothing moving by two fifths down
export function hangFaults(span) {
  const sw = hangSwing(span), n = sw.n, out = [], top = Math.floor(span * 0.2), at40 = Math.round(span * 0.4);
  for (let g = 0; g < 2; g++) {
    const F = []; for (let f = 0; f < n; f++) F.push(hangRows(span, f, g, new Int32Array(span + 1), sw));
    const same = (a, b) => a.every((v, i) => v === b[i]), still = (a) => a.every((v) => v === 0);
    let moved40 = false;
    for (let f = 0; f < n; f++) {
      const a = F[f], b = F[(f + n - 1) % n];
      if (n > 1 && same(a, b)) out.push(`${g ? 'gust' : 'calm'} frame ${f} is the same as frame ${(f + n - 1) % n}`);
      if (still(a) && still(b)) out.push(`${g ? 'gust' : 'calm'} frames ${(f + n - 1) % n} and ${f} both hang as painted`);
      if (!sw.short && a[span] === b[span]) out.push(`${g ? "gust" : "calm"} hem held over frames ${(f + n - 1) % n} and ${f}`);
      for (let d = 0; d < top; d++) if (a[d]) { out.push(`${g ? 'gust' : 'calm'} frame ${f} moves row ${d}, in its top fifth`); break; }
      if (a[at40]) moved40 = true;
    }
    if (!moved40 && span >= 20) out.push(`${g ? 'gust' : 'calm'}: nothing moves at two fifths down (row ${at40})`);
    if (!sw.short && !g) { const h = F.map((a) => a[span]); if (Math.min(...h) >= 0 || Math.max(...h) <= 0) out.push(`calm: the hem never crosses plumb (${h.join(' ')})`); }
  }
  return out;
}

// The one fold of a cloth painted in one broad tone, in a frame whose rows shift by R: the lowest row where the shift
// steps (the step nearest the hem, above any tail that follows behind), skipping rows skip(d) says not to (a tail, the
// rows round a device); -1 for none. At most one a frame (tools/check_flags.mjs).
export function foldRow(R, span, skip = () => false) {
  for (let d = span; d >= 2; d--) if (R[d] !== R[d - 1] && !skip(d)) return d;
  return -1;
}
