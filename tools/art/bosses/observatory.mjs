// The Starless Seer, boss of the Frozen Observatory. An astronomer who looked for the dark between the stars until it
// looked back. A tall shape adrift over the frost in a night-blue cope sewn with gold constellations, a stiff standing
// collar lined with ice and tipped with rime, wide bell sleeves, long pale spider hands; under the hood, where his face
// was, nothing but black, and in it the one cold star still burning. Armillary rings turn about his head; they are
// drawn apart from him (front and back halves) so they pass before and behind it. He floats: the hem frays into rime
// and a breath of frost hangs under him. About 150 px from hem to collar tips: nearly three of Straker.
//   node tools/art/bosses/observatory.mjs [outDir]   writes the contact sheet
import { Img, C, clamp, lerp, hash, bayer, Frame, ribbon, LIGHT, ikp, add, sub, len, tone, lit, unit, perp, mid, seg, rib, orb, plate, ring, glow, DIRS, tatter, dissolve, Pack } from './_kit4.mjs';
import { ENV as E, BOSSES_4 as B4 } from '../palette.mjs';

const ID = 'observatory', ROBE = B4.seerRobe, GOLD = E.gold, ICE = E.ice, SKIN = E.marble, VOID = [E.sky[0], E.sky[1], E.sky[2]], MOON = E.moon, WHITE = C('#ffffff');
const FW = 132, FH = 190, OX = 66, OY = 176;      // a frame: origin at the foot of the hem, where the game's e.y is

// ------------------------------------------------------------------------------------------------ hands
// drawn at the wrist w along the forearm u: palm and long fingers, each finger a line of skin with a lit side
function hand(L, w, u, style, far) {
  const n = perp(u), sk = far ? [SKIN[2], SKIN[3], SKIN[5]] : [SKIN[4], SKIN[6], SKIN[7]], P = (q, c) => L.px(Math.round(q[0]), Math.round(q[1]), c);
  const palm = add(w, u, 3.2); orb(L, palm[0], palm[1], 3.8, 3.4, far ? SKIN.slice(2, 6) : SKIN.slice(4, 8));
  // a finger: two pixels thick at the root, one at the tip; lit on the side the light falls
  const finger = (base, a, l, bend = 0) => { let d = [u[0] * Math.cos(a) - u[1] * Math.sin(a), u[0] * Math.sin(a) + u[1] * Math.cos(a)], q = base;
    for (let i = 0; i < l; i++) { if (i === Math.floor(l * 0.55) && bend) { const b = bend; d = [d[0] * Math.cos(b) - d[1] * Math.sin(b), d[0] * Math.sin(b) + d[1] * Math.cos(b)]; } q = add(q, d, 1); const side = perp(d), lt = side[0] * LIGHT[0] + side[1] * LIGHT[1] > 0 ? 1 : -1;
      P(q, i === l - 1 ? sk[1] : sk[2]); if (i < l - 2) P(add(q, side, -lt), sk[0]); } };
  const tip = add(w, u, 5.6);
  if (style === 'point') { finger(tip, 0, 10); finger(add(tip, n, -2), 0.5, 4, 1.4); finger(add(tip, n, -3.2), 0.7, 4, 1.5); finger(add(w, n, 3), -0.7, 4); }
  else if (style === 'up') { for (const [o, a, l] of [[-2.4, -0.45, 8], [-0.8, -0.85, 9], [0.8, -1.2, 9], [2.4, -1.55, 7]]) finger(add(tip, n, o), a, l); finger(add(w, n, -3), 0.6, 5); }
  else if (style === 'claw') { for (const [o, a] of [[-2.4, 0.35], [-0.8, 0.1], [0.8, -0.15], [2.4, -0.4]]) finger(add(tip, n, o), a, 8, 0.9); finger(add(w, n, 3), -0.9, 5, 0.6); }
  else { for (const [o, a, l] of [[-2.4, 0.28, 8], [-0.8, 0.08, 10], [0.8, -0.1, 9], [2.4, -0.3, 7]]) finger(add(tip, n, o), a, l, 0.25); finger(add(w, n, 3), -0.8, 5); }
}

// ------------------------------------------------------------------------------------------------ the figure
// pose: sway (hem px), lean (px the neck leans forward), hN / hF (near / far hand targets), sN / sF (hand styles), hx / hy
// (head offset), fl (collar flare 0..1), ph (hem phase), face ('calm' | 'wide' | 'shut'), dis (dissolve 0..1), sink (px)
const CONST = [[[-0.55, 22], [-0.2, 30], [0.15, 27], [0.45, 38], [0.1, 46]], [[-0.6, 58], [-0.3, 66], [0.05, 62], [0.35, 72], [0.6, 66]], [[-0.4, 84], [0, 90], [0.4, 86]], [[0.55, 16], [0.75, 26]]];
function seer(p) {
  const F = new Frame(FW, FH, OX, OY), T = (q) => F.P(q), sw = p.sway || 0, ln = p.lean || 0, dn = p.sink || 0;
  const hem = [sw, -1 + dn], waist = [sw * 0.5 + ln * 0.25, -46 + dn], chest = [sw * 0.15 + ln * 0.7, -82 + dn], neck = [ln, -104 + dn];
  const head = add(neck, [3 + (p.hx || 0), -12 + (p.hy || 0)]), shN = add(neck, [8, 5]), shF = add(neck, [-6, 6]);
  const armOf = (sh, tgt, bend) => { const r = ikp(sh, tgt, 24, 24, bend); return { sh, el: r.mid, wr: r.end }; };
  const aN = armOf(shN, p.hN || [14, -54], p.bN ?? 1), aF = armOf(shF, p.hF || [-12, -52], p.bF ?? 1);
  // a bell sleeve: tight at the shoulder, wide at the cuff, its lower edge hanging off the forearm in a drape
  const sleeve = (L, a, far) => { const u = unit(a.el, a.wr), up = clamp((-u[1] - 0.2) / 0.6), b = far ? -0.24 : 0;
    // raised high, the sleeve slides back down the arm and the bare forearm shows, thin and pale
    const cuff = up > 0 ? mid(a.el, a.wr, 0.85 - up * 0.65) : add(a.wr, u, 1), tot = len(sub(a.el, a.sh)) + len(sub(cuff, a.el));
    if (up > 0) seg(L, T(cuff), T(a.wr), 4, 3.4, far ? SKIN.slice(2, 6) : SKIN.slice(4, 8), 0);
    const dr = [mid(a.el, cuff, 0.3), add(cuff, [-u[0] * 9 - 2, 12 - up * 4]), add(cuff, [-u[0] * 11 - 4, 21 - up * 6])], dl = len(sub(dr[1], dr[0])) + len(sub(dr[2], dr[1]));
    ribbon(L, dr.map(T), [8, 9, 5], (s, uu, x, y, nx, ny) => (uu > dl - 2.2 ? GOLD[far ? 2 : 3] : tone(ROBE, lit(s, nx, ny) - 0.12 + b + Math.sin(s * 3) * 0.1)), { flat: true });
    ribbon(L, [T(a.sh), T(a.el), T(cuff)], [11, 11, 20 - up * 3], (s, uu, x, y, nx, ny) => { if (uu > tot - 2.4) return GOLD[far ? 2 : s > 0 ? 5 : 3]; if (uu > tot - 4) return ICE[far ? 2 : 4]; return tone(ROBE, lit(s, nx, ny) + Math.sin(s * 2.2 * Math.PI + uu * 0.12) * 0.14 + b, Math.abs(s) > 0.86 ? -1 : 0); }, { flat: true }); };
  // far arm, then the collar, the cope, the hood, the near arm
  F.part((L) => { sleeve(L, aF, true); hand(L, T(aF.wr), unit(aF.el, aF.wr), p.sF || 'open', true); });
  const fl = p.fl || 0;
  F.part((L) => {   // the standing collar: a great fan behind the head, ice-lined, gold-edged, its points rimed
    const c = add(head, [-5, 3]), R0 = 25 + fl * 5, pts = [];
    for (let a = 100; a <= 345; a += 7.5) { const r = (a * Math.PI) / 180, sc = R0 + (Math.round(a / 7.5) & 1 ? 0 : 3.2); pts.push(T(add(c, [Math.cos(r) * sc * 0.82, Math.sin(r) * sc]))); }
    pts.push(T(add(shN, [6, 0]))); pts.push(T(add(neck, [0, 10]))); pts.push(T(add(shF, [-6, 2])));
    const C0 = T(c); L.poly(pts, (x, y) => { const q = [x - C0[0], y - C0[1]], d = Math.hypot(q[0] / 0.82, q[1]), ang = Math.atan2(q[1], q[0]);
      if (d > R0 - 1) return GOLD[q[1] < -R0 * 0.5 ? 5 : q[0] > 0 ? 4 : 3]; if (d > R0 - 3.5) return ROBE[q[0] > 0 ? 3 : 2];
      const rib = Math.abs(((ang * 180) / Math.PI + 720) % 22.5 - 11.25) < 1.2; return rib ? ICE[2] : ICE[clamp(Math.round(2 + (d / R0) * 3.6 + (q[0] > 0 ? 1 : 0)), 1, 6)]; });
    for (const a of [-160, -128, -96, -64, -32]) { const r = (a * Math.PI) / 180, u = [Math.cos(r) * 0.82, Math.sin(r)], base = add(c, u, R0 + 2.4), l = 6 + fl * 4 + (a === -96 ? 3 : 0);
      ribbon(L, [T(base), T(add(base, u, l))], [3.2, 0.6], (s) => ICE[s > 0 ? 6 : 4], { flat: true }); }
  }, { sep: ROBE[0] });
  F.part((L) => {   // the cope, frayed below the knee into long tatters of rime
    const pts = [T(add(neck, [0, 2])), T(chest), T(waist), T(hem)], ws = [20, 30, 38, 48], tot = len(sub(chest, neck)) + len(sub(waist, chest)) + len(sub(hem, waist)) - 2;
    ribbon(L, pts, ws, (s, u, x, y, nx, ny) => {
      const hw = u < 22 ? lerp(10, 15, u / 22) : u < 60 ? lerp(15, 19, (u - 22) / 38) : lerp(19, 24, (u - 60) / 42), lx = s * hw;
      const strip = Math.floor((s + 1) * 2.7), sx = (s + 1) * 2.7 - strip, end = tot - [9, 0, 14, 4, 11, 2][strip] - Math.round(Math.sin(strip * 2.1 + (p.ph || 0) * 0.8) * 2) - tatter(x, 2, 5);
      if (u > tot - 30 && (sx < 0.09 || sx > 0.93)) return 0;                                                           // the slits between the tatters
      if (u > end) return 0;
      if (u > end - 6) return ICE[clamp(Math.round(3 + lit(s, nx, ny) * 2 - (u > end - 2 ? 1 : 0)), 1, 6)];               // rime at the ends
      if (u > tot - 34 && u < tot - 31) return GOLD[s > 0.2 ? 4 : 3];                                                      // the gold border above them
      if (s > 0.8 && u < tot - 31) return s > 0.9 ? GOLD[3] : ICE[3];                                                     // the open front, ice-lined
      for (const fig of CONST) { for (let i = 0; i < fig.length; i++) { const a = [fig[i][0] * hw, fig[i][1]];
        if (Math.abs(lx - a[0]) < 1.2 && Math.abs(u - a[1]) < 1.2) return GOLD[lx - a[0] > 0 || u - a[1] < 0 ? 5 : 4];
        if (i + 1 < fig.length) { const b = [fig[i + 1][0] * hw, fig[i + 1][1]], d = sub(b, a), t = clamp(((lx - a[0]) * d[0] + (u - a[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1])), q = add(a, d, t); if (Math.hypot(lx - q[0], u - q[1]) < 0.55 && t > 0.15 && t < 0.85) return GOLD[2]; } } }
      return tone(ROBE, lit(s, nx, ny) + Math.sin(s * 2.6 * Math.PI + u * 0.06 + sw * 0.25) * 0.16 - (u > tot - 31 ? 0.08 : 0), Math.abs(s) > 0.92 ? -1 : 0);
    }, { flat: true });
    // a short round cape over the shoulders, gold-studded at its edge
    rib(L, [T(add(neck, [-1, 1])), T(add(neck, [ln * 0.1 - 1, 16]))], [24, 34], ROBE, 0.08);
    for (let k = 0; k < 4; k++) { const q = T(add(neck, [-12 + k * 8, 17 + (k === 0 || k === 3 ? -2 : 0)])); L.rect(Math.round(q[0]) - 1, Math.round(q[1]), 2, 2, GOLD[3]); L.px(Math.round(q[0]), Math.round(q[1]), GOLD[5]); }
  }, { sep: ROBE[0], sepAll: true });
  F.part((L) => {   // the hood: a peaked cowl, and in its mouth nothing but the dark and the one star
    const c = T(head), H = (x, y) => [c[0] + x, c[1] + y], out = [H(-12, 11), H(-14, 0), H(-12, -9), H(-6, -16), H(1, -17), H(8, -13), H(12, -6), H(13, 4), H(9, 12)];
    L.poly(out, (x, y) => { const u = (x - c[0]) / 13, v = (y - c[1]) / 14, k = u * LIGHT[0] + v * LIGHT[1] + Math.sqrt(Math.max(0, 1 - u * u - v * v)) * LIGHT[2]; return tone(ROBE, (k + 0.3) / 1.4 - 0.08); });
    const wide = p.face === 'wide' ? 1 : p.face === 'shut' ? -1 : 0, mouth = [H(2, -10 - wide), H(9, -8 - wide), H(12 + wide, 1), H(10, 10), H(4, 11), H(1, 3)];
    L.poly(mouth, (x, y) => { const q = [x - c[0], y - c[1]]; return q[1] < -7 - wide || q[0] < 2.5 ? VOID[1] : VOID[0]; });
    for (const [x0, y0, x1, y1] of [[2, -11 - wide, 10, -9 - wide]]) L.line(c[0] + x0, c[1] + y0, c[0] + x1, c[1] + y1, ROBE[5]);
    const e = [Math.round(c[0] + 7), Math.round(c[1] - 1)];
    if (p.face !== 'shut') { L.rect(e[0] - 1, e[1], 3, 1, ICE[6]); L.rect(e[0], e[1] - 1, 1, 3, ICE[6]); L.px(e[0], e[1], WHITE); if (p.face === 'wide') { L.px(e[0] - 2, e[1], ICE[4]); L.px(e[0] + 2, e[1], ICE[4]); L.px(e[0], e[1] - 2, ICE[4]); L.px(e[0], e[1] + 2, ICE[4]); } }
    else { L.rect(e[0] - 1, e[1], 3, 1, ICE[3]); }
  }, { sep: ROBE[0], sepAll: true });
  F.part((L) => { sleeve(L, aN, false); hand(L, T(aN.wr), unit(aN.el, aN.wr), p.sN || 'open', false); }, { sep: ROBE[0], sepAll: true });
  F.finish();
  if (p.face === 'wide') glow(F.img, T(head)[0] + 7, T(head)[1] - 1, 7, [ICE[3], ICE[4]], { k: 0.5 });
  // the frost that hangs under him
  if (!p.noMist) glow(F.img, OX + sw, OY + dn - 2, 26, [ICE[1], ICE[2], ICE[3]], { ry: 6, k: 0.6, ph: p.ph || 0 });
  if (p.dis) dissolve(F.img, p.dis, 5);
  F.head = add(head, [0, 0]); F.hand = add(aN.wr, unit(aN.el, aN.wr), 8); F.handF = add(aF.wr, unit(aF.el, aF.wr), 6);
  return F;
}

// ------------------------------------------------------------------------------------------------ the poses
const REST = { hN: [15, -54], hF: [-13, -52], sN: 'open', sF: 'open' };
const S = (o) => ({ ...REST, ...o });
const bl = (a, b, t) => { const o = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) { const x = a[k] ?? b[k], y = b[k] ?? a[k]; o[k] = typeof x === 'number' && typeof y === 'number' ? lerp(x, y, t) : Array.isArray(x) ? x.map((v, i) => lerp(v, y[i], t)) : t < 0.5 ? x : y; } return o; };
const fr = (p, dur) => { const F = seer(p); return { F, dur, head: F.head, hand: F.hand, handF: F.handF }; };

// a ring frame: which ring (its radius, tilt and how thick), its turn, the near or far half
const RINGS = [{ r: 21, tilt: 64, w: 2 }, { r: 24, tilt: -38, w: 2 }];
function ringFrame(k, turn, half, o = {}) {
  const R = RINGS[k], img = new Img(64, 64); ring(img, 32, 32, R.r, R.tilt, turn, half > 0 ? GOLD : E.bronze.slice(2), { half, w: R.w, gap: o.gap, bias: half > 0 ? 0.05 : 0 });
  if (half > 0 && !o.gap) { const L2 = new Img(64, 64); ring(L2, 32, 32, R.r, R.tilt, turn, [GOLD[5], GOLD[5]], { half, w: 1, bias: 0.3 }); for (let i = 0; i < L2.d.length; i++) if (L2.d[i] && hash(i, 3) > 0.84) img.d[i] = L2.d[i]; }
  return img;
}

// ------------------------------------------------------------------------------------------------ missiles and motes
// an ice comet: a cut crystal head with a tail of star-dust behind it, one for every one of 16 headings, two flickers
function comet(u, f) {
  const img = new Img(48, 48), c = [24, 24], n = perp(u), at = (a, b) => add(add(c, u, a), n, b);
  const H = new Img(48, 48); H.poly([at(8, 0), at(2, 4.6), at(-5, 3), at(-6.5, -0.5), at(-3, -4.2), at(3, -4)], (x, y) => { const q = sub([x + 0.5, y + 0.5], c), s = q[0] * n[0] + q[1] * n[1], a = q[0] * u[0] + q[1] * u[1], k = s * (n[0] * LIGHT[0] + n[1] * LIGHT[1]) + a * 0.25; return Math.abs(s - a * 0.3) < 0.7 && a > -3 ? WHITE : ICE[clamp(Math.round(4.6 + k * 0.6), 3, 6)]; });
  H.outline(E.sky[1]); img.blit(H, 0, 0);
  for (let i = 0; i < 28; i++) { const t = i / 28, q = at(-6 - t * 18, Math.sin(t * 9 + f * 2) * 1.2), w = 3.4 * (1 - t) + 0.6;
    for (let dy = -w; dy <= w; dy += 1) { const z = add(q, n, dy), x = Math.round(z[0]), y = Math.round(z[1]); if (img.a(x, y)) continue; if (bayer(x + f * 2, y + f) < (1 - t) * (1 - Math.abs(dy) / (w + 0.5)) * 1.3) img.px(x, y, t < 0.25 ? ICE[6] : t < 0.55 ? ICE[5] : ICE[3]); } }
  return img;
}
function shard(u) { const img = new Img(20, 20), c = [10, 10], n = perp(u), at = (a, b) => add(add(c, u, a), n, b); const H = new Img(20, 20); H.poly([at(4.5, 0), at(-1, 1.6), at(-4, 0), at(-1, -1.6)], (x, y) => { const q = sub([x + 0.5, y + 0.5], c), s = q[0] * n[0] + q[1] * n[1]; return ICE[s * (n[0] * LIGHT[0] + n[1] * LIGHT[1]) > 0 ? 6 : 4]; }); H.outline(E.sky[1]); img.blit(H, 0, 0); return img; }
function moon(r, f) { const img = new Img(r * 2 + 8, r * 2 + 8), c = r + 4; orb(img, c, c, r, r, ICE, 0, (x, y, u, v, col) => { const cr = [[0.3, 0.2, 0.28], [-0.35, -0.1, 0.22], [0.05, 0.55, 0.2]]; for (const [a, b, rr] of cr) if (Math.hypot(u - a, v - b) < rr) return ICE[clamp(ICE.indexOf(col) - 1, 1, 6)]; return v < -0.55 + Math.sin(u * 6 + f) * 0.08 ? ICE[6] : col; }); img.outline(E.sky[1]); glow(img, c, c, r + 3.5, [ICE[2], ICE[3]], { k: 0.45, ph: f }); return img; }
function star(n, big) { const img = new Img(15, 15), c = 7; for (let i = -n; i <= n; i++) { const col = Math.abs(i) <= 1 ? WHITE : Math.abs(i) < n - 1 ? ICE[6] : ICE[4]; img.px(c + i, c, col); img.px(c, c + i, col); } if (big) { img.px(c - 1, c - 1, ICE[5]); img.px(c + 1, c + 1, ICE[5]); img.px(c - 1, c + 1, ICE[5]); img.px(c + 1, c - 1, ICE[5]); } return img; }
function bead(r) { const img = new Img(r * 2 + 6, r * 2 + 6), c = r + 3; img.ellipse(c, c, r, r, (x, y, u, v) => (u * u + v * v < 0.3 ? WHITE : ICE[6])); glow(img, c, c, r + 2.5, [ICE[3], ICE[5]], { k: 0.8 }); return img; }
// the black star: a disc of nothing with the corona burning round its rim
function blackStar(r, f) { const img = new Img(r * 2 + 16, r * 2 + 16), c = r + 8; img.ellipse(c, c, r + 1.5, r + 1.5, (x, y, u, v) => { const d = Math.hypot(u, v); return d > 0.86 ? (hash(Math.round(Math.atan2(v, u) * 6 + f * 2), 1) > 0.4 ? WHITE : ICE[6]) : VOID[d > 0.7 ? 1 : 0]; }); glow(img, c, c, r + 7, [ICE[2], ICE[4], ICE[5]], { k: 0.75, ph: f }); return img; }
function icicle(f) { const img = new Img(16, 40); img.poly([[3, 0], [13, 0], [11, 10], [9, 28 - f * 2], [8, 36], [7, 26], [5, 10]], (x, y) => ICE[x < 7 ? 3 : x < 10 ? 5 : 4] - 0); for (let y = 2; y < 30; y += 7) img.px(9, y, ICE[6]); img.outline(E.sky[1]); return img; }
function crack(f) { const img = new Img(28, 14); for (let i = 0; i < 6 + f * 3; i++) { const a = (i / (6 + f * 3)) * Math.PI, l = 4 + ((i * 7) % 5) + f * 2; for (let t = 0; t < l; t++) { const x = Math.round(14 + Math.cos(a) * t), y = Math.round(Math.sin(a) * t * 0.7); img.px(x, y, t < 2 ? WHITE : ICE[t < l / 2 ? 5 : 3]); } } return img; }
// the robe he leaves: an empty cope slumped on the floor, the rime of its hem spread round it
function heap() { const F = new Frame(90, 40, 45, 36), T = (q) => F.P(q); F.part((L) => { rib(L, [T([-30, -3]), T([-10, -9]), T([12, -8]), T([32, -3])], [6, 14, 13, 6], ROBE, 0.04); const c = T([4, -16]); orb(L, c[0], c[1], 7, 6, ROBE, 0); for (const [x, y] of [[-14, -9], [2, -12], [18, -8]]) { const q = T([x, y]); L.rect(Math.round(q[0]), Math.round(q[1]), 2, 2, E.gold[4]); } for (let x = -36; x < 38; x += 1) if (hash(x >> 1, 9) > 0.3) L.px(OX - OX + 45 + x, 35, ICE[x & 2 ? 4 : 3]); }); F.finish(); return F; }

// ------------------------------------------------------------------------------------------------ bake
export function build() {
  const P = new Pack(ID), keys = ['head', 'hand', 'handF'];
  // idle: hovering, the cope breathing, hands drifting
  const idle = []; for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; idle.push(fr(S({ sway: Math.sin(a) * 3, hN: [15 + Math.sin(a), -54 + Math.cos(a) * 2], hF: [-13 - Math.sin(a), -52 + Math.cos(a + 1) * 2], ph: i, hy: Math.sin(a) * 0.6 }), 8)); }
  P.anim('idle', idle, true, keys);
  // drift: leaning into his way, sleeves trailing
  const drift = []; for (let i = 0; i < 4; i++) { const a = (i / 4) * Math.PI * 2; drift.push(fr(S({ sway: -6 + Math.sin(a) * 1.5, lean: 4, hN: [8 + Math.sin(a), -60], hF: [-20, -58 + Math.cos(a) * 2], ph: i * 2 }), 8)); }
  P.anim('drift', drift, true, keys);
  // starfall: the hands come up, palms to the vault, and hold there; then they are flung down
  const UP = S({ hN: [36, -146], hF: [-30, -142], sN: 'up', sF: 'up', fl: 1, hx: -2, hy: -2, lean: -3, face: 'wide' });
  P.anim('raise', [0.2, 0.45, 0.75, 1].map((t, i) => fr(bl(S({}), UP, t), i < 3 ? 6 : 8)), false, keys);
  P.anim('raised', [0, 1, 2, 3].map((i) => fr({ ...UP, hN: [36 + (i & 1), -146 - (i === 1 ? 2 : 0)], hF: [-30 - (i & 1), -142 + (i === 3 ? 2 : 0)], ph: i, sway: (i & 1) - 0.5 }, 6)), true, keys);
  const DOWN = S({ hN: [42, -86], hF: [30, -84], sN: 'open', sF: 'open', lean: 6, fl: 0.4 });
  P.anim('release', [fr(bl(UP, DOWN, 0.5), 3), fr(DOWN, 10), fr(bl(DOWN, S({}), 0.5), 8)], false, keys);
  // the lancet: his arm straight out along a sight line, seven headings from a little over level to steep down
  for (let k = 0; k < 7; k++) { const a = ((-30 + k * 17.5) * Math.PI) / 180, sh = [7, -96], q = [sh[0] + Math.cos(a) * 46, sh[1] + Math.sin(a) * 46];
    P.anim('aim' + k, [fr(S({ hN: q, sN: 'point', hF: [-8, -76], sF: 'claw', lean: 3, bN: -1 }), 6), fr(S({ hN: [q[0] - Math.cos(a) * 2, q[1] - Math.sin(a) * 2], sN: 'point', hF: [-8, -74], sF: 'claw', lean: 2, bN: -1, face: 'wide' }), 6)], false, keys); }
  // the orrery: arms wide, palms up, the moons turning round him
  const WIDE = S({ hN: [36, -98], hF: [-34, -96], sN: 'up', sF: 'up', fl: 0.6 });
  P.anim('spread', [fr(bl(S({}), WIDE, 0.5), 6), fr(WIDE, 6)], false, keys);
  P.anim('spreadHold', [0, 1, 2, 3].map((i) => fr({ ...WIDE, hN: [36, -98 + (i & 1) * 2], hF: [-34, -96 - (i & 1) * 2], ph: i, sway: Math.sin(i * 1.6) * 2 }, 7)), true, keys);
  // eclipse: the hands close over the breast, the head bows; then everything is thrown open
  const GATHER = S({ hN: [12, -84], hF: [8, -86], sN: 'claw', sF: 'claw', hy: 3, hx: 1, face: 'shut', fl: 0.2 });
  P.anim('gather', [fr(bl(S({}), GATHER, 0.5), 6), fr(GATHER, 8), fr({ ...GATHER, sway: 1, hy: 4 }, 8)], false, keys);
  const NOVA = S({ hN: [44, -70], hF: [-40, -66], sN: 'open', sF: 'open', hy: -3, hx: -2, face: 'wide', fl: 1, lean: -2 });
  P.anim('nova', [fr(bl(GATHER, NOVA, 0.6), 3), fr(NOVA, 12), fr(bl(NOVA, S({}), 0.5), 10)], false, keys);
  // the star breaks in him (half his life gone): hands to his hood, shaking
  const BREAK = S({ hN: [10, -120], hF: [-4, -122], sN: 'claw', sF: 'claw', lean: -5, hy: -3, hx: -1, face: 'wide', fl: 0.8 });
  P.anim('break', [0, 1, 2, 3].map((i) => fr({ ...BREAK, sway: i & 1 ? 2 : -2, hy: -3 + (i & 1), hN: [10 + (i & 1), -120] }, 5)), true, keys);
  // falling: the shake, then he comes apart into the cold
  const die = []; for (let i = 0; i < 4; i++) die.push(fr({ ...BREAK, sway: i & 1 ? 3 : -3, hy: -3 + (i & 1) * 2, face: 'wide' }, 5));
  for (let i = 0; i < 6; i++) die.push(fr({ ...bl(BREAK, S({ hN: [20, -40], hF: [-16, -38], hy: 6, lean: 8 }), i / 5), sink: i * 6, dis: 0.12 + i * 0.15, face: 'wide', noMist: i > 2 }, 8));
  P.anim('die', die, false, keys);
  P.frame('heap', heap(), 'heap');
  // the rings: each turned through twelve steps, near and far halves; the outer one also broken (his second phase)
  for (let k = 0; k < 2; k++) for (let i = 0; i < 12; i++) for (const h of [1, -1]) P.put(`ring${k}${h > 0 ? 'f' : 'b'}${i}`, ringFrame(k, i * 30, h), 32, 32, 'rings ' + k);
  for (let i = 0; i < 12; i++) for (const h of [1, -1]) P.put(`ringx${h > 0 ? 'f' : 'b'}${i}`, ringFrame(0, i * 30, h, { gap: [150, 250] }), 32, 32, 'broken ring');
  { const img = new Img(64, 64); ring(img, 32, 32, 21, 86, 0, GOLD, { w: 2 }); P.put('ringFlat', img, 32, 33, 'broken ring'); }
  // missiles at every heading they fly
  DIRS(16).forEach((u, i) => { for (let f = 0; f < 2; f++) P.put(`comet${i}_${f}`, comet(u, f), 24, 24, 'comet'); });
  DIRS(32).forEach((u, i) => P.put('shard' + i, shard(u), 10, 10, 'shard'));
  for (let f = 0; f < 2; f++) { const m = moon(7, f * 2); P.put('moon' + f, m, m.w >> 1, m.h >> 1, 'moons'); const M = moon(10, f * 2); P.put('moonL' + f, M, M.w >> 1, M.h >> 1, 'moons'); }
  [2, 3, 5, 6].forEach((n, i) => P.put('mark' + i, star(n, i > 1), 7, 7, 'marks'));
  [2, 3, 4].forEach((r, i) => { const b = bead(r); P.put('bead' + i, b, b.w >> 1, b.h >> 1, 'beam'); });
  [5, 9, 14, 19].forEach((r, i) => { for (let f = 0; f < 2; f++) { const b = blackStar(r, f); P.put(`void${i}_${f}`, b, b.w >> 1, b.h >> 1, 'black star'); } });
  for (let f = 0; f < 2; f++) P.put('icicle' + f, icicle(f), 8, 36, 'icicles');
  for (let f = 0; f < 2; f++) P.put('crack' + f, crack(f), 14, 0, 'icicles');
  return P;
}

if (process.argv[1] && process.argv[1].endsWith('observatory.mjs')) {
  const out = (process.argv[2] || '/tmp/claude-0/s/590596291414/scratchpad/bosses_4').replace(/\/$/, ''), P = build();
  console.log(ID, P.sheet(`${out}/sheet_${ID}.png`, 2));
}
export const bake = () => build().bake();
