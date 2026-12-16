// The Castle Approach background objects, part C (roster in part A): the fallen colossal head, the flame-horn banner pylon, the cliff-edge hoist crane.
import * as K from './_bgobj_kit.mjs';
import { obj, cage } from './_bgobj_a.mjs';
const { basalt, cyclo, mono, scree, pole, banner, streamer, horns, lantern, at, hash, vnoise, Dp, St, Ir, Bk, Wd, Cp, Br, BS, CY } = K;

const inPoly = (P, x, y) => { let c = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c; } return c; };
const g2 = (x, y, cx, cy, s) => Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * s * s));
const segD = (x, y, ax, ay, bx, by) => { const vx = bx - ax, vy = by - ay, t = Math.max(0, Math.min(1, ((x - ax) * vx + (y - ay) * vy) / (vx * vx + vy * vy))); return Math.hypot(x - ax - vx * t, y - ay - vy * t); };

// 8: the colossal head of an old lord, fallen from the gate and lying tipped back in the scree, his face turned up at the moon: carved as a relief (a height field
// shaded by the moon from the upper right, cut to a few flat steps of the basalt ramp): brow, a deep socket, the broken nose, a carved moustache and beard in locks,
// hair in ridges, an ear; the flame-horn crown on his brow, one horn snapped off and lying in the scree. A dark crack runs through. Not a figure: a ruin of stone.
export const fallenHead = obj(360, 260, (T, W, H) => { const yb = H - 2, ox = 150, oy = 236, a = -0.5, ca = Math.cos(a), sa = Math.sin(a);
  // the outline in the head's own frame (x toward the face, y down; origin under the jaw), the nose broken off flat
  const OUT = [[-62, -70], [-54, -100], [-34, -118], [0, -124], [34, -118], [56, -100], [66, -80], [72, -66], [66, -58], [74, -50], [92, -30], [95, -22], [84, -18], [76, -14], [84, -11], [82, -6], [76, -3], [80, 2], [88, 12], [90, 28], [83, 44], [68, 58], [46, 66], [20, 68], [-4, 60], [-24, 46], [-40, 31], [-56, 9], [-66, -20], [-68, -46]];
  const CROWN = [[-46, -104], [-30, -119], [4, -126], [36, -120], [58, -103], [62, -92], [52, -90], [32, -106], [2, -112], [-28, -106], [-42, -92]];
  const HORN = [[10, -120], [16, -140], [30, -162], [40, -170], [36, -156], [30, -142], [28, -124]], STUB = [[-30, -112], [-34, -126], [-30, -132], [-26, -127], [-24, -134], [-18, -124], [-16, -110]];
  const loc = (x, y) => { const dx = x - ox, dy = y - oy; return [dx * ca + dy * sa, -dx * sa + dy * ca]; };
  const part = (lx, ly) => inPoly(HORN, lx, ly) ? 'horn' : inPoly(STUB, lx, ly) ? 'horn' : inPoly(CROWN, lx, ly) ? 'crown' : inPoly(OUT, lx, ly) ? 'head' : null;
  // the relief: a dome plus the carved features, in px of depth
  const hf = (lx, ly, pt) => { if (pt === 'horn') return 30 + (lx - 20) * 0.2; if (pt === 'crown') { const k = Math.round((lx + 46) / 15), bx = -46 + k * 15, by = -96 - 14 * Math.sqrt(Math.max(0, 1 - ((bx - 6) / 60) ** 2)); return 52 + (Math.hypot(lx - bx, ly - by) < 3.6 ? 4 : 0); }
    const ex = (lx - 4) / 78, ey = (ly + 36) / 96, d = Math.min(1, ex * ex + ey * ey); let h = 54 * Math.sqrt(1 - d);
    h += 10 * Math.exp(-((ly + 68) ** 2) / 20) * (lx > 26 && lx < 74 ? 1 : 0);   // the brow ridge
    h -= 16 * g2(lx, ly, 54, -57, 7); h += 6 * g2(lx, ly, 55, -55, 3.5);           // the socket and the stone eye
    h += 12 * Math.exp(-(segD(lx, ly, 66, -56, 90, -28) ** 2) / 26);              // the nose ridge
    h += 5 * g2(lx, ly, 40, -36, 12) + 3 * g2(lx, ly, 72, -24, 4);               // the cheekbone and the nostril wing
    h -= 9 * Math.exp(-(segD(lx, ly, 60, -11, 82, -9) ** 2) / 3);              // the mouth
    if (ly > -18 && lx > 10) h += 4 * Math.abs(Math.sin((lx * 0.85 + ly * 0.42) / 7.5 * Math.PI));   // moustache and beard in locks
    if (lx < 18 && ly < 20 && !(lx > -16 && lx < 8 && ly > -58 && ly < -28)) h += 3.6 * Math.abs(Math.sin((ly * 0.95 - lx * 0.3) / 8 * Math.PI));   // the hair in ridges
    const er = Math.hypot(lx + 4, ly + 43); if (er < 12) h += er > 7 ? 4 : -3;   // the ear
    return h; };
  const HF = (x, y) => { const [lx, ly] = loc(x + 0.5, y + 0.5), pt = part(lx, ly); return pt ? hf(lx, ly, pt) : null; };
  const L = [0.52, -0.62, 0.58], Ln = Math.hypot(...L);
  for (let y = 0; y < yb; y++) for (let x = 0; x < W; x++) { const h = HF(x, y); if (h === null) continue; const [lx, ly] = loc(x + 0.5, y + 0.5), pt = part(lx, ly);
    const hl = HF(x - 1, y) ?? h - 3, hr = HF(x + 1, y) ?? h - 3, hu = HF(x, y - 1) ?? h - 3, hd = HF(x, y + 1) ?? h - 3, gx = (hr - hl) / 2, gy = (hd - hu) / 2, n = Math.hypot(gx, gy, 1);
    const s = (-gx * L[0] - gy * L[1] + L[2]) / (n * Ln); let v = pt === 'crown' || pt === 'horn' ? 1.4 + s * 3.2 : 1.1 + s * 3.6;
    if (vnoise(x / 6, y / 5, 3) > 0.74) v -= 0.6; if (hl - h > 4 || hu - h > 4) v = 0;   // a cut edge (the far side of a deep groove) in ink
    if (pt === 'head' && (segD(lx, ly, 62, -11, 82, -9) < 1 || segD(lx, ly, 44, -50, 62, -50) < 0.8 || segD(lx, ly, 74, -22, 80, -20) < 0.8)) v = 0;
    T.px(x, y, at(pt === 'head' ? BS : CY, Math.max(0, Math.min(5.4, v)))); }
  // the crack through the skull: a jagged line, a lit lip under it
  let cx2 = 112, cy2 = 96; for (let i = 0; i < 46; i++) { const c = T.get(cx2, cy2); if (c >>> 24) { T.px(cx2, cy2, Dp[0]); const c2 = T.get(cx2, cy2 + 1); if (c2 >>> 24 && c2 !== Dp[0]) T.px(cx2, cy2 + 1, at(BS, 4)); } cx2 += 1; cy2 += hash(i, 1, 4) > 0.55 ? 1 : 0; if (hash(i, 2, 4) > 0.8) cy2 -= 1; }
  // the scree he lies in (burying the back of the head and the beard's end), the snapped horn lying in it, a few great blocks
  const prof = (x) => yb - 10 - Math.round(52 * Math.max(0, 1 - Math.abs(x - 96) / 110) ** 1.3 + 14 * Math.max(0, 1 - Math.abs(x - 262) / 70) + 4 * Math.sin(x / 9));
  scree(T, 4, 356, yb, prof, { seed: 13, sz: 10, szy: 7, t: 2 });
  for (const [bx, by, rx, ry] of [[34, yb - 26, 18, 12], [318, yb - 20, 22, 13], [246, yb - 14, 12, 8]]) for (let y = by - ry; y <= by + ry; y++) for (let x = bx - rx; x <= bx + rx; x++) { const u = (x + 0.5 - bx) / rx, w = (y + 0.5 - by) / ry, d = u * u + w * w; if (d > 1) continue; const l = u * 0.6 - w * 0.8; T.px(x, y, at(BS, 2 + (l > 0.45 && d > 0.4 ? 1.6 : l > 0.1 ? 0.6 : l < -0.5 ? -1 : 0) + (vnoise(x / 5, y / 4, bx) > 0.7 ? -0.6 : 0))); }
  T.poly([[302, yb - 29], [309, yb - 39], [326, yb - 45], [335, yb - 37], [331, yb - 29]], (x, y) => at(CY, y < yb - 38 ? 3.4 : 2)); T.hline(303, 330, yb - 29, Dp[0]); });   // a chip of the crown resting on the boulder

// 9: the flame-horn banner pylon: two tall poles with iron bands and horn finials, a crossbar, a long blood-red banner hung from it with the great horns on it in
// black, a fringe at its foot, a pennant streaming from each pole top; guy ropes to anchor stones with iron rings
const bigHorns = (T, cx, y, w, h, c) => { for (const sg of [-1, 1]) { const pts = []; for (let i = 0; i <= 40; i++) { const t = i / 40, x = cx + sg * (4 + w * 0.5 * Math.sin(t * Math.PI * 0.75)), yy = y + h - h * t; pts.push([x, yy, 5.5 - t * 4]); }
    for (const [x, yy, r] of pts) for (let py = Math.floor(yy - r / 2); py <= yy + r / 2; py++) for (let px = Math.floor(x - r / 2); px <= x + r / 2; px++) T.px(px, py, c);
    const [tx, ty] = pts[40]; for (let k = 0; k < 6; k++) { T.px(tx - sg * k * 0.5, ty - k, c); T.px(tx + sg * (2 + k * 0.4), ty - k * 0.7 + 1, c); } }
  for (let py = y + h - 4; py < y + h + 6; py++) for (let px = cx - 7 + (py - y - h + 4) * 0.6; px <= cx + 7 - (py - y - h + 4) * 0.6; px++) T.px(px, py, c); };
// a long banner HUNG from rings under a crossbar: the hoist edge straight under the bar, the fly bellying in the wind down its length in S-curves (both edges
// bending together, the light and shade turning with them), its pleats converging up into the ties (two or three to each ring, shallow sags between),
// a hem that waves, a fringe. Returns the belly S(q) so a device can follow it.
const hangBanner = (T, x0, y0, w, h, ties, o = {}) => { const R = o.R ?? Cp, d = o.dull ?? 0, amp = o.amp ?? 6, drift = o.drift ?? -8, nS = o.waves ?? 1.3;
  const S = (q) => amp * Math.pow(q, 1.1) * Math.sin(q * nS * Math.PI * 2) + drift * q * q, dS = (q) => (S(q + 0.004) - S(q - 0.004)) / 0.008 / h;
  const top = [], bot = []; ties.forEach((tx, i) => { const k = i === 0 || i === ties.length - 1 ? 1 : 2; for (let m = 0; m < k; m++) top.push(tx); }); top.forEach((_, j) => bot.push(x0 + (j + 0.5) * w / top.length));
  const ease = (q) => { const t = Math.min(1, q / 0.55); return t * t * (3 - 2 * t); }, hem = (i) => h - 4 + Math.round(2.4 * Math.sin(i / w * Math.PI * 3 + 0.7));
  for (let j = 0; j < h + 6; j++) { const q = j / h, off = S(q), e = ease(q), L = [x0, ...top.map((t, k) => t + (bot[k] - t) * e), x0 + w], bl = 0;
    for (let i = 0; i < w; i++) { const x = x0 + i, hy = hem(i); if (j > hy + 5) continue;
      if (j > hy) { if (i % 2 === 0 && j <= hy + 3 + ((i >> 1) % 3 === 0 ? 2 : 0)) T.px(Math.round(x + off + (j - hy) * 0.3), y0 + j, at(Br, j === hy + 1 ? 3 : 2)); continue; }
      let k = 0; while (k < L.length - 2 && x >= L[k + 1]) k++; const wd = L[k + 1] - L[k], t = wd < 1 ? 0.5 : (x + 0.5 - L[k]) / wd;
      const qs = dS(q + 0.035 * (t - 0.5) + 0.02 * Math.sin(k * 2.1)), bb = qs > 0.05 ? -1 : qs < -0.05 ? 1 : 0, tube = t < 0.09 || wd < 3 ? -1 : t < 0.46 ? 0 : t < 0.84 ? 1 : 0;
      let v = 2 - Math.round(d) + tube + bb;   // the FINAL step wanted (obj() darkens one step above the bottom two; pre-lifted below)
      if (j < 14 && wd > 14) { const sag = 2 + Math.round(5 * Math.sin(Math.PI * t)); if (j === sag || j === sag + 1) v -= 1; }   // the shallow sag between two ties
      if (i === 0 || j >= hy - 1) v -= 1; if (i === w - 1 || j === 0) v += 1; v = Math.max(0, Math.min(3 - Math.round(d), v)); T.px(Math.round(x + off), y0 + j, at(R, v <= 1 ? v : v + 1)); } }
  return S; };
export const bannerPylon = obj(300, 356, (T, W, H) => { const yb = H - 4, cx = 150, top = yb - 300, pl = cx - 56, pr = cx + 52;
  for (const [ax, sd] of [[16, 1], [278, 2]]) { mono(T, ax - 10, yb - 14, ax + 10, yb, { R: CY, t: 2.2, seed: sd }); T.rect(ax - 2, yb - 18, 4, 4, Ir[2]); T.px(ax + 1, yb - 18, Ir[4]); }
  for (const [px, ax] of [[pl, 16], [pr + 4, 278]]) { T.seg(px, top + 14, ax, yb - 17, 1, Bk[2]); T.seg(px, top + 60, ax + (ax < cx ? 14 : -14), yb - 15, 1, Bk[1]); }
  for (const px of [pl, pr]) { mono(T, px - 8, yb - 12, px + 12, yb, { R: CY, t: 2.4, seed: px }); pole(T, px, top, yb - 12, { w: 5, band: 30, finial: 'horns' }); }
  // the crossbar and its iron straps; the banner on rings below it
  for (let x = pl - 10; x < pr + 15; x++) for (let j = 0; j < 5; j++) T.px(x, top + 22 + j, at(Bk, j === 0 ? 3.2 : j === 4 ? 0.8 : 2)); for (const px of [pl - 1, pr - 1]) T.rect(px, top + 21, 7, 7, Ir[2]);
  const bx0 = pl + 12, bw = pr - pl - 18, by = top + 31, ties = [bx0 + 1, bx0 + Math.round(bw / 3), bx0 + Math.round(bw * 2 / 3), bx0 + bw - 2];
  for (const tx of ties) { T.rect(tx - 1, top + 26, 3, 6, Ir[2]); T.px(tx + 1, top + 27, Ir[3]); T.px(tx, top + 28, Dp[0]); }
  const S = hangBanner(T, bx0, by, bw, 214, ties, { dull: 1, amp: 10, drift: -8 });   // a step duller than the cloth elsewhere: it must not be the brightest thing behind
  bigHorns(T, bx0 + bw / 2 - 3 + Math.round(S(0.3)), top + 60, 46, 46, Dp[0]);
  streamer(T, pl + 2, top - 4, 64, 10, { dir: -1, dull: 1.6, seed: 2, amp: 3 }); streamer(T, pr + 2, top - 4, 54, 10, { dir: -1, dull: 1.8, seed: 5, amp: 3 }); });

// 10: a cliff-edge hoist crane (a great swape): a timber post braced on the basalt edge, a long beam pivoted on its head, the short end weighted with a box of
// stones, the long end out over the drop with the rope and an EMPTY iron cage hanging in the void; the hauling line down to a cleat; a lantern on the post
export const hoistCrane = obj(370, 330, (T, W, H) => { const yb = H - 2, ct = yb - 150, px = 120, ph = 120, pivY = ct - ph;
  basalt(T, 2, ct - 6, 196, yb, { seed: 91, wmin: 12, wmax: 18, jmin: 14, jmax: 30, mask: (x, y) => x < 190 - Math.round(10 * Math.abs(Math.sin((y - ct) / 23))), top: (i, x) => ct + (x > 150 ? Math.round((x - 150) * 1.3) : x < 34 ? Math.round((34 - x) * 0.9) : 0) + Math.floor(hash(i, 2, 91) * 7), vol: (x) => (x > 160 ? 1 : x < 30 ? -0.8 : 0) });
  // the post and its two raking braces, the pivot block
  for (let y = pivY; y < ct; y++) for (let i = 0; i < 7; i++) T.px(px + i, y, at(Wd, i === 0 ? 1 : i >= 5 ? 3 : 2)); for (let y = pivY + 20; y < ct - 8; y += 30) { T.hline(px - 1, px + 7, y, Ir[2]); T.hline(px - 1, px + 7, y + 1, Ir[1]); }
  T.seg(px - 34, ct - 1, px + 1, ct - 56, 4, (x, y, j) => at(Wd, j === 3 ? 2.8 : j === 0 ? 1.2 : 2)); T.seg(px + 40, ct - 1, px + 6, ct - 56, 4, (x, y, j) => at(Wd, j === 3 ? 3 : j === 0 ? 1.2 : 2.2));
  for (const bx of [px - 38, px + 36]) mono(T, bx, ct - 6, bx + 10, ct, { R: CY, t: 2.4, seed: bx });
  // the beam: from the counterweight end low at the back, through the pivot, up and out over the drop
  const b0 = [px - 70, pivY + 30], b1 = [px + 212, pivY - 48], beam = (t) => [b0[0] + (b1[0] - b0[0]) * t, b0[1] + (b1[1] - b0[1]) * t];
  T.seg(b0[0], b0[1], b1[0], b1[1], 6, (x, y, j) => at(Wd, j === 0 ? 3.2 : j >= 5 ? 1 : 2.2)); T.rect(px - 2, pivY - 5, 11, 10, Ir[1]); T.rect(px, pivY - 3, 7, 6, Ir[2]); T.px(px + 5, pivY - 2, Ir[4]);
  for (const t of [0.12, 0.5, 0.88]) { const [x, y] = beam(t); T.rect(Math.round(x) - 1, Math.round(y) - 3, 3, 8, Ir[2]); }
  // the counterweight: an iron-strapped box of stones hung from the back end
  const [cwx, cwy] = beam(0.02); T.vline(Math.round(cwx) + 2, Math.round(cwy) + 2, Math.round(cwy) + 10, Bk[3]); const kx = Math.round(cwx) - 11, ky = Math.round(cwy) + 18;
  for (const [sx, sy, r] of [[kx + 6, ky + 4, 5], [kx + 14, ky + 2, 6], [kx + 21, ky + 5, 4], [kx + 10, ky - 2, 4]]) for (let y = sy - r; y <= sy + r; y++) for (let x = sx - r; x <= sx + r; x++) { const u = (x + 0.5 - sx) / r, w = (y + 0.5 - sy) / (r * 0.75), d = u * u + w * w; if (d <= 1) T.px(x, y, at(CY, 2.2 + (u * 0.6 - w * 0.8 > 0.4 ? 1.3 : u * 0.6 - w * 0.8 < -0.4 ? -0.8 : 0))); }
  for (let y = ky + 6; y < ky + 26; y++) for (let x = kx; x < kx + 26; x++) T.px(x, y, at(Wd, (x - kx) % 9 === 0 ? 1 : x >= kx + 24 ? 2.8 : 1.9)); for (const yy of [ky + 6, ky + 25]) T.hline(kx, kx + 25, yy, Ir[2]); for (const xx of [kx + 1, kx + 23]) T.vline(xx, ky + 6, ky + 25, Ir[1]);
  T.seg(Math.round(cwx) + 2, ky - 8, kx + 1, ky + 6, 1, Bk[3]); T.seg(Math.round(cwx) + 2, ky - 8, kx + 24, ky + 6, 1, Bk[3]);
  // the long end: a sheave, the rope down into the void, the empty cage; the hauling line back to a cleat at the post's foot
  const [ex, ey] = beam(0.97), hx = Math.round(ex); for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) if (i * i + j * j <= 17) T.px(hx + i, Math.round(ey) + 6 + j, i * i + j * j < 4 ? Ir[1] : i > 0 ? Ir[3] : Ir[2]);
  for (let y = Math.round(ey) + 10; y < ct + 30; y++) T.px(hx + 4, y, (y & 3) ? Bk[3] : Bk[2]); cage(T, hx + 4, ct + 33, 40, 76);
  T.seg(hx - 4, Math.round(ey) + 8, px + 10, ct - 14, 1, Bk[2]); T.rect(px + 8, ct - 16, 6, 3, Ir[2]);
  lantern(T, px + 15, pivY + 40, { w: 7, h: 11, lit: 2.4, flames: T.flames }); for (let i = 0; i < 9; i++) T.px(px + 7 + i, pivY + 39, Ir[3]); T.L.push((T2) => T2.rect(px + 14, pivY + 45, 2, 4, Wd[3])); });

export const ITEMS = [
  { k: 'apb_fallen_head', title: 'The colossal head of an old lord fallen from the gate, tipped back in the scree with his face to the moon, the flame-horn crown broken', paint: fallenHead },
  { k: 'apb_banner_pylon', title: 'The flame-horn banner pylon: two tall banded poles and a crossbar, a long blood-red banner with the great black horns, pennants, guys to anchor stones', paint: bannerPylon },
  { k: 'apb_hoist_crane', title: 'A cliff-edge hoist crane: a great swape on a braced post, a box of stones on its short end, an empty iron cage hung over the drop from its long end', paint: hoistCrane },
];
