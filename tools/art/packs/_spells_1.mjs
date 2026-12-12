// Spell painters, part one: fire, ice, storm, holy. Each P[id](add) adds frames: add(part, img, ox, oy).
import { E, H, Z, GORE, INK, Img, clamp, lerp, hash, rad, fbm, R, L, Heat, heat, loopN, clean, outline, pad, facets, rim, rockPts, flame, FIRE_CUTS, fireImg, smoke, zig, strokes, stormImg, STORM_CUTS, shard, steps, ghost, withGhosts, crescent, bell, seedOf, cloudImg } from './_spellkit.mjs';
export const P = {};

// ---- EMBER: a coal in the palm, a comet of fire, a splash and a scorch
P.ember = (add) => {
  for (let i = 0; i < 3; i++) { const hf = heat(14, 18), k = [0.55, 0.8, 1][i]; hf.blob(7, 13, 4 * k, 3 * k, 1); flame(hf, 7, 14, 3.4 * k, 12 * k, i / 3, 5); add('hand', fireImg(hf), 7, 13); }
  for (let i = 0; i < 4; i++) {   // the comet: a white-hot head, the tail streaming behind (to the left: the game mirrors it)
    const hf = heat(30, 16), t = i / 4; hf.blob(23, 8, 5.2, 5, 1.15, 0.8);
    hf.stamp((x, y) => { const u = (23 - x) / 20; if (u < 0 || u > 1.1) return 0; const wob = (loopN(u * 2, 3, t, 0, 1, 9) - 0.5) * 5 * u, hw = 4.6 * Math.pow(1 - clamp(u), 0.8); const v = 1 - Math.abs(y - 8 - wob) / Math.max(0.5, hw); return v * (1 - u * 0.6) - (loopN(x / 4, y / 4, t, 4, 0, 2) - 0.45) * 0.8 * u; }, 0, 0, 24, 16);
    withGhosts(add, 'ball', fireImg(hf), 23, 8, E.carpet[1]);
  }
  for (let i = 0; i < 6; i++) {   // the splash: a white knot, a ball of fire with tongues, then broken tongues, then smoke
    const hf = heat(40, 40), t = i / 6, c = 20;
    if (i === 0) hf.blob(c, c, 7, 7, 1.3, 0.7);
    if (i >= 1 && i <= 3) { const r = [10, 13, 14][i - 1]; hf.blob(c, c + 1, r, r * 0.9, [1.1, 0.85, 0.55][i - 1], 0.9); for (let k = 0; k < 7; k++) { const a = rad(k * 51 + i * 17 - 90), L2 = r + [6, 9, 10][i - 1]; hf.capsule(c, c, c + Math.cos(a) * L2, c + Math.sin(a) * L2 - i * 2, 3.2, 0.8, [1, 0.8, 0.6][i - 1]); } }
    if (i >= 3) for (let k = 0; k < 4; k++) flame(hf, 12 + k * 5.5, 30 - i, 2.6, 12 - (i - 3) * 3, t, k * 3 + 1, { lick: 1.3 });
    if (i >= 3) hf.sub((x, y) => (i - 3) * 0.18 + (fbm(x / 3, y / 3, i, 2) > 0.62 ? 0.4 : 0));
    const img = fireImg(hf, i < 4);
    if (i >= 4) { const sm = heat(40, 40); smoke(sm, c - 2, c - 6 - (i - 4) * 4, 8 + (i - 4) * 2, t, 3); smoke(sm, c + 6, c - 2 - (i - 4) * 4, 6, t, 5); const si = clean(sm.img(R.smoke, i === 5 ? [0.3, 0.5, 0.7, 0.9] : [0.12, 0.35, 0.6, 0.85])); si.blit(img, 0, 0); add('burst', si, c, c); }
    else add('burst', img, c, c);
  }
  scorch(add, 'scorch', 24, 6, 31);
};
// a scorch on the floor: glowing, charred, then fading in dithered steps. w x h (a flat ellipse); origin at its middle
export function scorch(add, part, w, h, seed, hot = R.coal, char = R.char) {
  const cx = (w + 2) / 2, cy = (h + 2) / 2;
  const mark = (glow) => clean(new Img(w + 2, h + 2).fill(0, 0, w + 1, h + 1, (x, y) => {
    const d = Math.hypot((x + 0.5 - cx) / (w / 2), (y + 0.5 - cy) / (h / 2)), n = fbm(x / 3.2, y / 1.6, seed, 2); if (d + (n - 0.5) * 0.6 > 1) return 0;
    if (glow && n > 0.58 && d < 0.8) return hot[n > 0.68 ? 4 : 3];
    if (glow && n > 0.5 && d < 0.5) return hot[2];
    return d < 0.55 ? char[0] : char[1];
  }));
  const [a, b2, c] = steps(mark(false)); for (const img of [mark(true), a, b2, c]) add(part, img, Math.round(cx), Math.round(cy));
}

// ---- CINDERFALL: a burning stone the size of a cart comes down slantwise out of the sky, and its cinders with it
const FALL = [0.5, 0.866];   // the way it falls: forward and down
P.cinderrain = (add) => {
  for (let i = 0; i < 3; i++) {
    // the great stone: a tail of fire a hundred pixels long, a bow of white heat in front, the rock black with molten seams
    const W = 150, Hh = 120, hx = 116, hy = 88, t = i / 3, hf = heat(W, Hh);
    hf.stamp((x, y) => { const rx = x - hx, ry = y - hy, u = -(rx * FALL[0] + ry * FALL[1]) / 118, pe = rx * FALL[1] - ry * FALL[0]; if (u < -0.2 || u > 1.1) return 0;
      const wob = (loopN(u * 3, 1, t, 0, 1.2, 4) - 0.5) * 9 * u, hw = 21 * Math.pow(Math.max(0, 1 - u), 0.85) * (u < 0 ? Math.max(0, 1 + u * 6) : 1);
      return (1 - Math.abs(pe - wob) / Math.max(0.5, hw)) * (1.15 - u * 0.75) - (loopN(x / 6, y / 6, t, 3, 5, 6) - 0.45) * (0.4 + u * 1.1); }, 0, 0, W - 1, Hh - 1);
    for (let k = 0; k < 6; k++) { const u = 0.2 + k * 0.13, sd = k & 1 ? 1 : -1, bx = hx - FALL[0] * 118 * u + FALL[1] * sd * 15, by = hy - FALL[1] * 118 * u - FALL[0] * sd * 15; hf.capsule(bx, by, bx - FALL[0] * 16, by - FALL[1] * 16, 2.2, 0.6, 0.7); }
    hf.blob(hx + FALL[0] * 6, hy + FALL[1] * 6, 21, 21, 1.1, 0.5);
    const img = fireImg(hf), rock = pad(W, Hh), pts = rockPts(hx, hy, 14, 9, 0.22, 40 + i, i * 13);
    facets(rock, pts, [hx - 3, hy - 4], [R.char[0], R.char[1], E.earth[2], E.earth[3], E.earth[4]]);
    for (let k = 0; k < 4; k++) { const a = rad(k * 90 + i * 20 + 30), p = zig(hx, hy, hx + Math.cos(a) * 12, hy + Math.sin(a) * 12, 3, 2, k + i * 4); for (let j = 0; j + 1 < p.length; j++) rock.line(p[j][0], p[j][1], p[j + 1][0], p[j + 1][1], k & 1 ? E.flame[2] : E.flame[3]); }
    const lit = Img.from(rock); for (let y = 0; y < Hh; y++) for (let x = 0; x < W; x++) if (lit.a(x, y) && (x - hx) * FALL[0] + (y - hy) * FALL[1] > 7) rock.px(x, y, E.flame[(x + y) % 5 === 0 ? 3 : 2]);   // the face it falls on glows
    outline(rock, E.flame[0]); img.blit(rock, 0, 0); add('meteor', img, hx, hy);
  }
  for (let i = 0; i < 3; i++) {   // the lesser cinders
    const hf = heat(24, 32), hx = 16, hy = 24, t = i / 3;
    hf.stamp((x, y) => { const rx = x - hx, ry = y - hy, u = -(rx * FALL[0] + ry * FALL[1]) / 22, pe = rx * FALL[1] - ry * FALL[0]; if (u < 0 || u > 1.1) return 0; const wob = (loopN(u * 2, 1, t, 0, 1, 4) - 0.5) * 4 * u, hw = 4.4 * Math.pow(1 - clamp(u), 0.7); return (1 - Math.abs(pe - wob) / Math.max(0.5, hw)) * (1 - u * 0.5) - (loopN(x / 4, y / 4, t, 0, 4, 6) - 0.45) * 0.9 * u; }, 0, 0, 24, 32);
    const img = fireImg(hf), rock = pad(24, 32); facets(rock, rockPts(hx, hy, 3.8, 6, 0.25, 7 + i, i * 25), [hx - 1, hy - 1], [R.char[1], E.earth[3], E.flame[0], E.flame[1]]); outline(rock, E.flame[0]);
    img.blit(rock, 0, 0); add('cinder', img, hx, hy);
  }
  // the blast: a white dome, a fireball, a column that mushrooms, smoke that climbs and thins
  for (let i = 0; i < 8; i++) {
    const W = 180, Hh = 182, cx = 90, by = 176, hf = heat(W, Hh), t = i / 8;
    if (i === 0) { hf.blob(cx, by, 34, 26, 1.5, 0.5); for (let k = 0; k < 9; k++) { const a = rad(185 + k * 21); hf.capsule(cx, by - 6, cx + Math.cos(a) * 62, by - 6 + Math.sin(a) * 50, 4, 0.8, 1.1); } }
    else if (i <= 5) {
      const s = [0, 1, 0.95, 0.8, 0.62, 0.45][i], top = [0, 60, 96, 116, 126, 132][i], cap = [0, 30, 36, 40, 42, 40][i];
      hf.blob(cx, by - 2, 70 * s + 10, 16, 0.95 * s + 0.1, 0.7);                                         // the floor burning outwards
      for (let k = 0; k < 7; k++) flame(hf, cx - 60 + k * 20, by, 6 * s + 2, (24 + 16 * hash(k, i, 2)) * s, (t + k * 0.17) % 1, 90 + k, { lean: (k - 3) * 0.08 });
      hf.stamp((x, y) => { const u = (by - y) / top; if (u < 0 || u > 1) return 0; const hw = lerp(30, 12, Math.pow(u, 0.6)) * s + 4; return (1 - Math.abs(x - cx) / hw) * (1.05 - 0.4 * u) - (fbm(x / 7, y / 8 + i, 3, 3) - 0.45) * 0.9; }, cx - 40, by - top, cx + 40, by);
      for (let k = 0; k < 9; k++) { const a = rad(180 + k * 22.5), r = cap * (0.7 + 0.25 * hash(k, i, 9)); hf.blob(cx + Math.cos(a) * r * 1.3, by - top + 6 + Math.sin(a) * r * 0.75, cap * 0.62, cap * 0.55, 0.9 * s + 0.1, 1); }
      hf.blob(cx, by - top + 2, cap, cap * 0.8, s + 0.15, 0.9);
      hf.each((x, y, o) => (o > 0 ? o - (fbm(x / 7, y / 7, i * 5 + 1, 3) - 0.5) * 0.7 : o));                    // lumps, not rings
      if (i >= 4) hf.sub((x, y) => (fbm(x / 5, y / 5, i * 3, 2) > 0.6 ? 0.5 : 0.05 + (i - 4) * 0.12));
    }
    let img = fireImg(hf, i < 5);
    if (i >= 3) {   // smoke over and round the head
      const sm = heat(W, Hh), k2 = i - 3, top = [116, 126, 132, 134, 136][k2];
      for (let k = 0; k < 6; k++) smoke(sm, cx - 34 + k * 14 + (k & 1) * 3, by - top + 4 + (k % 3) * 7 - k2 * 4, 14 + k2 * 2.5, t, k * 7);
      if (k2 >= 2) for (let k = 0; k < 4; k++) smoke(sm, cx - 12 + k * 8, by - 40 - k * 22, 9 + k2, t, k * 5 + 3);
      if (k2 >= 2) sm.sub((x, y) => (fbm(x / 4, y / 4, i, 2) > 0.6 ? 0.5 : (k2 - 2) * 0.16));
      const si = clean(sm.img(R.smoke, [0.12, 0.34, 0.58, 0.84])); si.blit(img, 0, 0); img = si;
    }
    add('blast', img, cx, by);
  }
  for (let i = 0; i < 5; i++) {   // a cinder landing: fire thrown out low along the floor and up
    const hf = heat(40, 26), t = i / 5, by = 24, s = [1, 0.95, 0.8, 0.6, 0.4][i];
    if (i === 0) hf.blob(20, by - 2, 8, 4, 1.3, 0.7);
    if (i >= 1) { flame(hf, 20, by, 4 * s, 18 * s, t, 3); for (const sd of [-1, 1]) flame(hf, 20 + sd * (5 + i * 3.4), by, 3 * s, 11 * s, t, 5 + sd, { lean: sd * 0.4 }); hf.blob(20, by - 1, 6 + i * 3, 2.6, 0.7 * s); }
    if (i >= 3) hf.sub((x, y) => (fbm(x / 3, y / 3, i + 9, 2) > 0.6 ? 0.45 : 0.08 * (i - 2)));
    add('land', fireImg(hf), 20, by);
  }
  for (let i = 0; i < 4; i++) { const hf = heat(22, 22), t = i / 4; flame(hf, 8, 20, 3, 14, t, 11); flame(hf, 13, 20, 2.6, 10, t, 13); hf.blob(10, 19.5, 8, 2, 0.6); add('fire', fireImg(hf), 10, 20); }
  for (let i = 0; i < 4; i++) { const img = pad(10, 10); facets(img, rockPts(5, 5, 3.2, 5, 0.3, 60 + i, i * 40), [4, 4], [R.char[1], E.earth[2], E.earth[3], E.flame[1]]); outline(img, R.char[0]); add('rock', img, 5, 5); }
  scorch(add, 'crater', 70, 9, 77); scorch(add, 'scorch', 20, 4, 78);
};

// ---- PYRE: a sigil burnt into the floor under one of them, then a column of fire as tall as the room
P.pyre = (add) => {
  // the sigil: an ellipse seen at a low angle, two rings and runes between them, written on in four strokes
  for (let i = 0; i < 4; i++) {
    const w = 64, h = 14, img = new Img(w, h), cx = w / 2, cy = h / 2, done = [0.3, 0.65, 1, 1][i];
    img.fill(0, 0, w - 1, h - 1, (x, y) => {
      const dx = (x + 0.5 - cx) / 30, dy = (y + 0.5 - cy) / 6, d = Math.hypot(dx, dy), a = (Math.atan2(dy, dx) / (Math.PI * 2) + 1.25) % 1; if (a > done) return 0;
      const outer = Math.abs(d - 1) < 0.08 * (1 + 2 * Math.abs(dy)), inner = Math.abs(d - 0.74) < 0.07 * (1 + 2 * Math.abs(dy)), rune = d > 0.79 && d < 0.95 && ((a * 24) % 1) < 0.34 && hash(Math.floor(a * 24), Math.floor(d * 8), 3) > 0.3;
      if (!(outer || inner || rune)) return 0;
      const lit = i === 3 ? 4 : outer ? 2 : 3; return R.fire[lit - (dy > 0 ? 0 : 1)];
    });
    add('sigil', clean(img), cx, cy);
  }
  // the pillar: 0 the floor bursts, 1-2 the column climbs, 3-6 it roars (four frames, looped), 7-8 it breaks up and rises
  const W = 64, Ht = 182, by = Ht - 4;
  for (let i = 0; i < 9; i++) {
    const hf = heat(W, Ht), t = (i % 4) / 4, cx = W / 2;
    const top = [16, 70, 136, 164, 164, 164, 164, 164, 164][i], wid = [13, 13, 15, 16, 16.5, 16, 16.5, 16, 12][i];
    if (i === 0) { hf.blob(cx, by - 2, 22, 7, 1.2, 0.7); for (const k of [-13, -6, 2, 9, 15]) flame(hf, cx + k, by, 4.4, 16, t, k + 40); }
    else {
      // the core column: wide at the root, its edges licking, a white heart low down
      hf.stamp((x, y) => {
        const u = (by - y) / top; if (u < -0.1 || u > 1.1) return 0; const sway = (loopN(u * 2.4, 2, t, 0, 1.2, 21) - 0.5) * 8 * u;
        const prof = u < 0.06 ? 1.3 - u * 2.5 : 1 - 0.25 * u - (u > 0.8 ? (u - 0.8) * 3 : 0), hw = wid * prof;
        const n = loopN(x / 6, y / 10, t, 0, 4, 33, 3), v = (1 - Math.abs(x - cx - sway) / Math.max(0.6, hw)) * (1.05 - 0.3 * u) - (n - 0.45) * (0.8 + u * 0.4);
        return v;
      }, 0, 0, W - 1, by + 4);
      // billows that climb the column and roll at its head
      for (let k = 0; k < 7; k++) { const u = ((k / 7 + t) % 1), yy = by - top * (0.12 + u * 0.82), sd = hash(k, 3, i > 6 ? 1 : 0) - 0.5; if (yy > by - 10) continue; hf.blob(cx + sd * wid * 0.9, yy, wid * (0.55 + 0.35 * u), wid * (0.5 + 0.3 * u), 0.62 + 0.2 * (1 - u), 1.2); }
      if (top > 100) for (let k = 0; k < 5; k++) { const a = rad(200 + k * 35 + t * 40), r = wid * 0.95; hf.blob(cx + Math.cos(a) * r, by - top + 12 + Math.sin(a) * r * 0.6, wid * 0.55, wid * 0.5, 0.55, 1.1); }
      // tongues peeling off the flanks
      for (let k = 0; k < 5; k++) { const yy = by - top * (0.15 + k * 0.17), sd = k & 1 ? 1 : -1; if (yy > by - 6) continue; flame(hf, cx + sd * wid * 0.95, yy + 10, 3.8, 22, (t + k * 0.21) % 1, 50 + k, { lean: sd * 0.25 }); }
      hf.blob(cx, by, 26, 6, 1.05, 0.6);                                       // the floor ablaze round its foot
      if (i >= 7) { const cut = i === 7 ? 0.32 : 0.6; hf.sub((x, y) => { const u = (by - y) / top; return u < cut ? 1.4 : ((Math.floor((u * 9 + (i - 7) * 0.5)) % 3 === 0) ? 0.8 : 0.15) + (i - 7) * 0.25; }); }
    }
    add('pillar', fireImg(hf), cx, by);
  }
  for (let i = 0; i < 4; i++) { const hf = heat(26, 24); smoke(hf, 13, 13 - i, 6 + i * 1.6, i / 4, 9); if (i >= 2) hf.sub((x, y) => (fbm(x / 3, y / 3, i, 2) > 0.58 ? 0.5 : (i - 2) * 0.15)); add('smoke', clean(hf.img(R.smoke, [0.1, 0.32, 0.56, 0.82])), 13, 13); }
  scorch(add, 'scorch', 44, 6, 52);
};

// ---- RING OF COALS: coals wheel round him, a flat ring of fire bursts out, and two walls of fire run off along the floor
P.coalring = (add) => {
  for (let i = 0; i < 2; i++) { const img = pad(10, 12), hf = heat(10, 12); flame(hf, 5, 8, 2, 6 + i * 2, i / 2, 3); const f = fireImg(hf, false); facets(img, rockPts(5, 8.5, 2.6, 5, 0.2, i + 3, i * 30), [4.4, 8], [R.char[1], E.flame[0], E.flame[2], E.flame[3]]); outline(img, E.flame[0]); f.blit(img, 0, 0); add('coal', f, 5, 9); }
  for (let i = 0; i < 6; i++) {   // the ring, seen flat: thick and white at first, then wider, thinner and broken
    const rx = [12, 24, 38, 50, 60, 66][i], ry = rx * 0.26, th = [4.5, 4.5, 4, 3.4, 2.6, 2][i], W = Math.ceil(rx * 2 + 16), Hh = Math.ceil(ry * 2 + 30), cx = W / 2, cy = Hh - ry - 6, hf = heat(W, Hh);
    hf.ring(cx, cy, rx, ry, th, [1.2, 1.1, 1, 0.85, 0.7, 0.55][i], i < 3 ? null : (a) => hash(Math.floor((a + 4) * 3), i, 2) > 0.25);
    for (let k = 0; k < 14; k++) { const a = (k / 14) * Math.PI * 2 + i * 0.3, x = cx + Math.cos(a) * rx, y = cy + Math.sin(a) * ry; if (i < 5 && (k & 1 || i < 2)) flame(hf, x, y + 1, 4 - i * 0.35, [6, 12, 15, 13, 9, 6][i] * (0.75 + 0.5 * hash(k, i, 1)), (i / 6 + k * 0.13) % 1, k + 60); }
    if (i === 0) hf.blob(cx, cy, 14, 7, 1.2, 0.6);
    add('ring', fireImg(hf), Math.round(cx), Math.round(cy));
  }
  for (let i = 0; i < 4; i++) {   // the running wall: a roll of fire leaning the way it runs (right), the floor alight behind
    const hf = heat(36, 40), t = i / 4, by = 38;
    flame(hf, 22, by, 6, 30, t, 70, { lean: 0.35, taper: 0.9 }); flame(hf, 14, by, 4.4, 20, (t + 0.4) % 1, 71, { lean: 0.3 }); flame(hf, 7, by, 3, 11, (t + 0.7) % 1, 72, { lean: 0.2 });
    hf.blob(18, by - 1, 16, 3.2, 0.8);
    add('wall', fireImg(hf), 22, by);
  }
  scorch(add, 'scorch', 30, 5, 91);
};


// ================================================================ ICE
const ICE_CUTS = [0.1, 0.24, 0.4, 0.56, 0.72, 0.86, 0.95];
const frostImg = (hf, glow = true) => clean(hf.img(R.ice, ICE_CUTS, glow ? [E.ice[2], 0.001] : null));
// a cluster of crystals bursting from (cx, cy): n spikes of length len, each its own facets
function cluster(img, cx, cy, n, len, w, seed, o = {}) {
  const order = [];
  for (let k = 0; k < n; k++) { const a = rad((o.from ?? 0) + ((o.span ?? 360) * (k + 0.5 * hash(k, seed, 1))) / n), l = len * (0.6 + 0.5 * hash(k, seed, 2)); order.push([Math.sin(a), a, l]); }
  order.sort((p, q) => p[0] - q[0]);   // the ones pointing away first, so the near ones lie over them
  for (const [, a, l] of order) shard(img, cx, cy, cx + Math.cos(a) * l, cy + Math.sin(a) * l, w * (0.7 + 0.3 * (l / len)), R.ice, { lo: 1 });
  return img;
}

// ---- FROST SHARD: a star of frost in the palm, three long splinters of ice fanned out, each dragging a trail of frost
// mist and glitter; where one breaks, a burst of crystal and a white star, and rime crystals standing on the floor
P.frostshard = (add) => {
  for (let i = 0; i < 3; i++) { const img = pad(26, 26), r = [5, 8, 11][i]; for (let k = 0; k < 6; k++) { const a = rad(k * 60 + 30), l = k & 1 ? r * 0.7 : r; shard(img, 13, 13, 13 + Math.cos(a) * l, 13 + Math.sin(a) * l, 1.6 + i * 0.4, R.ice, { lo: 2, sh: 0.2 }); } outline(img, E.ice[1]); add('hand', img, 13, 13); }
  for (const deg of [-14, 0, 14]) for (let v = 0; v < 2; v++) {
    const W = 92, Hh = 40, img = pad(W, Hh), ca = Math.cos(rad(deg)), sa = Math.sin(rad(deg)), tx = 86, ty = 20, L2 = 36, bx = tx - ca * L2, by = ty - sa * L2;
    // the mist behind it: a dithered wake that widens and thins, glitter in it
    const hf = heat(W, Hh); for (let k = 0; k < 3; k++) { const off = (k - 1) * 3.2, l = 30 + k * 6 + v * 5; hf.capsule(bx - sa * off * 0.3, by + ca * off * 0.3, bx - ca * l - sa * off, by - sa * l + ca * off, 2.6, 4.5, 0.6, 0.5); }
    const trail = clean(hf.img([E.ice[3], E.ice[4], E.ice[5]], [0.14, 0.3, 0.46], [E.ice[2], 0.02]));
    trail.recolor((c, x, y) => (x < bx - 18 && (x + y) & 1 ? 0 : c));
    for (let k = 0; k < 4; k++) { const u = (k + 0.5 + v * 0.5) / 4.5, x = Math.round(bx - ca * u * 40 + (hash(k, v, deg) - 0.5) * 8), y = Math.round(by - sa * u * 40 + (hash(k, v + 3, deg) - 0.5) * 8); trail.hline(x - 1, x + 1, y, H.steel[4]); trail.vline(x, y - 1, y + 1, H.steel[4]); }
    const body = pad(W, Hh); shard(body, bx, by, tx, ty, 6.2, R.ice, { lo: 1, sh: 0.32 }); shard(body, bx + ca * 6 - sa * 4, by + sa * 6 + ca * 4, bx + ca * 20 - sa * 5, by + sa * 20 + ca * 5, 2.4, R.ice, { lo: 2 }); outline(body, E.ice[1], E.ice[3]);
    body.line(Math.round(bx + ca * 4), Math.round(by + sa * 4 - 2), Math.round(tx - ca * 6), Math.round(ty - sa * 6 - 1), H.steel[4]);
    trail.blit(body, 0, 0); withGhosts(add, 'shard', trail, tx, ty, E.ice[2]);
  }
  // the shatter: a white star, crystals flying out, a ring of frost, then glitter
  for (let i = 0; i < 6; i++) {
    const S2 = 80, c = 40, img = pad(S2, S2), hf = heat(S2, S2);
    if (i < 3) { const r = [10, 7, 4][i]; hf.capsule(c - r * 2.4, c, c + r * 2.4, c, 1.6, 1.6, 1.2, 0.7); hf.capsule(c, c - r * 2.4, c, c + r * 2.4, 1.6, 1.6, 1.2, 0.7); hf.blob(c, c, r, r, 1.2, 0.6); }
    if (i >= 1 && i < 5) hf.ring(c, c, 8 + i * 7, 8 + i * 7, 2 - i * 0.3, 0.6, (a) => hash(Math.floor((a + 4) * 5), i, 2) > 0.3);
    const fx = frostImg(hf);
    if (i < 5) for (let k = 0; k < 8; k++) { const a = rad(k * 45 + 12 + (k & 1) * 10), r = 6 + i * 6 + (k & 1) * 3, x = c + Math.cos(a) * r, y = c + Math.sin(a) * r + i * i * 0.5, s = [3.6, 3.4, 3, 2.4, 1.8][i]; shard(img, x - Math.cos(a) * s * 1.8, y - Math.sin(a) * s * 1.8, x + Math.cos(a) * s * 1.8, y + Math.sin(a) * s * 1.8, s * 0.7, R.ice, { lo: 2 }); }
    if (i === 0) cluster(img, c, c, 7, 11, 3, 3);
    if (i < 5) outline(img, E.ice[1]);
    fx.blit(img, 0, 0); if (i === 5) for (let k = 0; k < 8; k++) { const a = rad(k * 45 + 30), x = Math.round(c + Math.cos(a) * 34), y = Math.round(c + Math.sin(a) * 34 + 10); fx.rect(x, y, 2, 2, E.ice[k & 1 ? 4 : 5]); }
    add('shatter', fx, c, c);
  }
  // rime: crystals standing on the floor where it broke, fading in steps
  const rime = pad(40, 26); cluster(rime, 20, 24, 7, 18, 3, 8, { from: 200, span: 140 }); rime.recolor((c, x, y) => (y > 24 ? 0 : c)); outline(rime, E.ice[1]);
  for (const img of steps(rime)) add('rime', img, 20, 24);
};
const ghostCluster = (c) => { const img = pad(34, 34); for (let k = 0; k < 6; k++) { const a = rad(k * 60 + 50), x = c + Math.cos(a) * 15, y = c + Math.sin(a) * 15 + 7; img.rect(Math.round(x), Math.round(y), 2, 2, E.ice[k & 1 ? 4 : 5]); } return img; };

// ---- RIME LANCE: a spear of ice grows out of his hand a length at a time, flies, and bursts into crystal where it stops
function lance(len, fresh, glint) {
  const W = len + 8, Hh = 19, cy = 9, img = pad(W, Hh), x0 = 3, tip = x0 + len;
  const hw = (x) => { const u = x - x0; if (u < 0) return 0; const toTip = tip - x; return toTip < 13 ? 4.2 * (toTip / 13) : u < 3 ? 2.6 + u * 0.5 : 4.2; };
  img.fill(0, 0, W - 1, Hh - 1, (x, y) => {
    const px = x + 0.5, h = hw(px), dy = y + 0.5 - cy; if (h <= 0 || Math.abs(dy) > h) return 0;
    const seg = Math.floor((px - x0 + dy * 0.45) / 10), joint = ((px - x0 + dy * 0.45) % 10) < 1, newest = fresh && px > tip - 11;
    const ramp = newest ? R.frost : R.ice, k = ramp.length, f = dy / h;
    if (joint && Math.abs(f) < 0.85) return E.ice[1];
    let idx = f < -0.55 ? k - 2 : f < -0.15 ? k - 1 : f < 0.35 ? k - 3 : k - 4; if (seg & 1 && !newest) idx--;
    return ramp[clamp(idx, 0, k - 1)];
  });
  for (let j = 10; j < len - 10; j += 10) { const bx = x0 + j; shard(img, bx + 1, cy - 3.6, bx - 4, cy - 8.2, 1.2, R.ice, { lo: 2, sh: 0.3, back: 0 }); shard(img, bx + 2, cy + 3.6, bx - 2, cy + 7.6, 1.1, R.ice, { lo: 1, sh: 0.3, back: 0 }); }
  for (let x = x0 + 4; x < tip - 3; x++) if ((x - x0) % 10 > 2) img.px(x, cy - 2, H.steel[4]);   // the ridge catches the light
  outline(img, E.ice[0], E.ice[2]);
  if (glint) { for (let k = -3; k <= 3; k++) { img.px(tip - 4 + k, cy - 2, H.steel[4]); img.px(tip - 4, cy - 2 + k, H.steel[4]); } }
  return img;
}
P.rimelance = (add) => {
  [10, 20, 30, 40, 50, 60].forEach((l, i) => add('grow', lance(l, true, false), 3, 9));
  add('grow', lance(66, false, true), 3, 9);
  for (let v = 0; v < 2; v++) {   // in flight: the spear and a long rag of frost behind it; origin at the tip
    const L2 = 66, img = pad(L2 + 46, 19), hf = heat(L2 + 46, 19);
    for (let k = 0; k < 4; k++) { const yy = 9 + [-3, 3, -1, 1][k] + (v ? 1 : 0), x1 = 44 - [0, 4, 10, 14][k] - v * 3; hf.capsule(x1, yy, 2 + k * 5 + v * 2, yy + (k & 1 ? 1 : -1), 1.6, 0.6, 0.55); }
    const trail = clean(hf.img([E.ice[3], E.ice[4], E.ice[5]], [0.18, 0.4, 0.7], [E.ice[2], 0.02]));
    trail.blit(lance(L2, false, v === 1), 40, 0); withGhosts(add, 'fly', trail, 40 + 3 + L2, 9, E.ice[1]);
  }
  for (let i = 0; i < 6; i++) {   // the burst: crystals thrown out of the point it stopped at, then broken
    const img = pad(60, 60), c = 30, len = [8, 18, 24, 26, 26, 0][i];
    if (i < 3) { const hf = heat(60, 60); hf.blob(c, c, 10 + i * 6, 10 + i * 6, [1, 0.7, 0.5][i], 1); img.blit(frostImg(hf), 0, 0, { under: true }); }
    if (i < 4) { cluster(img, c, c, 9, len, [2.4, 3.6, 4, 3.6][i], 21); outline(img, E.ice[0], E.ice[2]); }
    else for (let k = 0; k < 9; k++) { const a = rad(k * 40 + 10), r = 18 + (i - 4) * 8 + hash(k, 3, 3) * 6, x = c + Math.cos(a) * r, y = c + Math.sin(a) * r + (i - 4) * 6; shard(img, x - 2, y - 2, x + 2, y + 1, 1.4, R.ice, { lo: 2 }); }
    if (i >= 4) outline(img, E.ice[1]);
    add('burst', img, c, c);
  }
  for (let i = 0; i < 3; i++) { const hf = heat(24, 16); hf.blob(12, 8, 7 + i * 2, 4 + i, 0.9 - i * 0.25, 1); hf.sub((x, y) => (fbm(x / 3, y / 3, i + 2, 2) > 0.55 ? 0.4 : 0)); add('mist', clean(hf.img([E.ice[3], E.ice[4]], [0.2, 0.5], [E.ice[2], 0.02])), 12, 8); }
  const rime = pad(30, 8); for (let k = 0; k < 7; k++) { const x = 3 + k * 4; shard(rime, x, 7, x + (k & 1 ? 1 : -1), 7 - (2 + (k * 7) % 4), 1.4, R.ice, { lo: 2 }); } outline(rime, E.ice[1]);
  for (const img of steps(rime)) add('rime', img, 15, 7);
};

// ---- HAILFALL: a cold cloud gathers over them, hail comes out of it hard, and the floor frosts over
P.hailfall = (add) => {
  const ramp = [E.sky[2], E.cloud[1], E.cloud[2], E.ice[2], E.ice[3], E.ice[4], E.ice[5]];
  for (let i = 0; i < 3; i++) add('gather', cloudImg(160, 44, i / 3, 5, ramp, { cut: (x, y) => (fbm(x / 6, y / 5, i, 2) > 0.36 + i * 0.12 ? 0.6 : 0.25 - i * 0.08) }), 80, 30);
  for (let i = 0; i < 4; i++) add('cloud', cloudImg(160, 44, i / 4, 5, ramp), 80, 30);
  for (let v = 0; v < 2; v++) { const img = pad(10, 16); const hf = heat(10, 16); hf.capsule(5, 1, 5, 10, 0.6, 1.6, 0.6); img.blit(clean(hf.img([E.ice[3], E.ice[4]], [0.15, 0.5])), 0, 0); facets(img, rockPts(5, 11, 3, 6, 0.15, 30 + v, v * 30), [4, 10], [E.ice[2], E.ice[3], E.ice[4], E.ice[5], E.ice[6]]); outline(img, E.ice[0], E.ice[1]); withGhosts(add, 'stone', img, 5, 11, E.ice[1]); }
  for (let i = 0; i < 4; i++) { const img = pad(22, 14); for (let k = 0; k < 5; k++) { const a = rad(200 + k * 35), r = 2 + i * 3, x = 11 + Math.cos(a) * r, y = 12 + Math.sin(a) * r * 0.8 + i * i * 0.4; img.rect(Math.round(x), Math.round(y), 2, 2, E.ice[k & 1 ? 5 : 4]); if (i < 2) img.px(Math.round(x), Math.round(y), H.steel[4]); } add('chips', img, 11, 12); }
  const frost = pad(30, 7); frost.fill(0, 0, 29, 6, (x, y) => { const d = Math.hypot((x + 0.5 - 15) / 14, (y + 0.5 - 4.5) / 2.6), n = fbm(x / 3, y / 2, 7, 2); if (d + (n - 0.5) * 0.5 > 1) return 0; return y < 3 ? E.ice[5] : n > 0.55 ? E.ice[6] : E.ice[4]; }); for (let k = 0; k < 5; k++) { const x = 4 + k * 5 + (k & 1); frost.px(x, 1, E.ice[6]); frost.px(x, 0, E.ice[5]); }
  for (const img of steps(clean(frost))) add('frost', img, 15, 5);
};

// ---- WINTER'S BREATH: frost turns in his palm, then a white gale pours out of it in a widening cone
P.wintersbreath = (add) => {
  for (let i = 0; i < 4; i++) { const hf = heat(24, 24), c = 12; hf.each((x, y) => { const dx = x - c, dy = y - c, d = Math.hypot(dx, dy), a = Math.atan2(dy, dx); if (d > 11) return 0; return (Math.cos(a * 3 - d * 0.55 - (i / 4) * Math.PI * 2) * 0.5 + 0.5) * (1 - d / 11) * 1.4 - 0.2; }); hf.blob(c, c, 4, 4, 1, 0.8); add('swirl', frostImg(hf), c, c); }
  // the gale: a cone of mist in ordered dither (thick at his hand, thinning out), bright streaks curling through it,
  // and crystals carried along
  const BY = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  for (let i = 0; i < 4; i++) {
    const W = 160, Hh = 72, cy = 36, t = i / 4, img = pad(W, Hh), hw = (x) => 5 + 29 * Math.pow(x / W, 0.8);
    img.fill(0, 0, W - 1, Hh - 1, (x, y) => {
      const u = x / W, e = Math.abs(y - cy) / hw(x); if (e > 1) return 0;
      const n = loopN(x / 14, y / 9, t, 5, 0, 17), dens = (1 - e * e) * 1.05 + (n - 0.5) * 0.7 - u * 0.55;
      const b = BY[(y & 3) * 4 + (x & 3)] / 16; if (dens < b) return 0;
      return dens > 0.95 ? E.ice[6] : dens > 0.7 ? E.ice[5] : dens > 0.42 ? E.ice[4] : E.ice[3];
    });
    for (let k = 0; k < 6; k++) {
      const ph = k * 1.7, amp = 0.15 + 0.12 * (k % 3), x0 = ((k / 6 + t) % 1) * (W - 30), L = 22 + (k % 3) * 8;
      for (let x = Math.floor(x0); x < Math.min(W - 2, x0 + L); x++) { const y = Math.round(cy + Math.sin(x * 0.09 + ph - t * 6.28) * hw(x) * amp * 2.2), head = x > x0 + L - 6; img.rect(x, y, 1, 2, head ? H.steel[4] : x > x0 + L * 0.4 ? E.ice[6] : E.ice[5]); }
    }
    for (let k = 0; k < 5; k++) { const x = 20 + ((k * 31 + t * 140) % (W - 30)), y = cy + Math.sin(k * 2.3 + t * 6.28) * hw(x) * 0.6; shard(img, x - 3, y + 2, x + 3, y - 2, 1.4, R.ice, { lo: 3 }); }
    add('gale', img, 0, cy);
  }
  const frost = pad(44, 7); frost.fill(0, 0, 43, 6, (x, y) => { const d = Math.hypot((x + 0.5 - 22) / 21, (y + 0.5 - 4.5) / 2.6), n = fbm(x / 4, y / 2, 9, 2); if (d + (n - 0.5) * 0.5 > 1) return 0; return y < 3 ? E.ice[5] : n > 0.55 ? E.ice[6] : E.ice[4]; });
  for (let k = 0; k < 8; k++) shard(frost, 4 + k * 5, 4, 4 + k * 5 + (k & 1 ? 1 : -1), 0 + (k % 3), 1.1, R.ice, { lo: 3 });
  for (const img of steps(clean(frost))) add('frost', img, 22, 5);
  for (let i = 0; i < 3; i++) { const img = pad(10, 10); shard(img, 5 - 3, 5 + 2, 5 + 3, 5 - 2 - i, 1.6, R.ice, { lo: 2 }); outline(img, E.ice[1]); add('chip', img, 5, 5); }
};

// ================================================================ STORM
// ---- SPARK: a ball of crackling light, its afterimage, and the snap where it lands
P.spark = (add) => {
  for (let i = 0; i < 4; i++) { const hf = heat(24, 24), c = 12; hf.blob(c, c, 4.6, 4.6, 1.2, 0.6); for (let k = 0; k < 4; k++) { const a = rad(k * 90 + i * 37 + hash(k, i, 1) * 40), l = 8 + hash(k, i, 2) * 3; strokes(hf, zig(c, c, c + Math.cos(a) * l, c + Math.sin(a) * l, 3, 2.2, k + i * 7), 1.4, 0.7, 0.85); } withGhosts(add, 'ball', stormImg(hf), c, c, E.glass[2]); }
  for (let i = 0; i < 4; i++) { const hf = heat(36, 36), c = 18; if (i < 2) hf.blob(c, c, 7 - i * 2, 7 - i * 2, 1.3, 0.6); for (let k = 0; k < 6; k++) { const a = rad(k * 60 + i * 23), r0 = i * 3, l = [9, 14, 16, 16][i]; strokes(hf, zig(c + Math.cos(a) * r0, c + Math.sin(a) * r0, c + Math.cos(a) * l, c + Math.sin(a) * l, 3, 2, k * 3 + i), [1.8, 1.5, 1.1, 0.8][i], 0.6, [1.1, 0.9, 0.7, 0.5][i]); } add('hit', stormImg(hf), c, c); }
  scorchBlue(add, 'mark', 16, 4, 5);
};
function scorchBlue(add, part, w, h, seed) {
  const img = pad(w + 2, h + 2), cx = (w + 2) / 2, cy = (h + 2) / 2;
  img.fill(0, 0, w + 1, h + 1, (x, y) => { const d = Math.hypot((x + 0.5 - cx) / (w / 2), (y + 0.5 - cy) / (h / 2)), n = fbm(x / 3, y / 1.5, seed, 2); if (d + (n - 0.5) * 0.6 > 1) return 0; return d < 0.5 ? E.sky[0] : n > 0.6 ? E.glass[2] : INK; });
  const glow = Img.from(img); glow.recolor((c, x, y) => (c === INK && fbm(x / 2, y, seed + 1, 2) > 0.55 ? H.smear[0] : c));
  for (const im of [clean(glow), ...steps(clean(img))]) add(part, im, Math.round(cx), Math.round(cy));
}
// ---- CHAIN OF BELLS: the storm crawls over his hand; each one it strikes rings like a bell of light
P.bellchain = (add) => {
  for (let i = 0; i < 4; i++) { const hf = heat(26, 26), c = 13; hf.blob(c, c, 3, 3, 1.1, 0.6); for (let k = 0; k < 3; k++) { const a = rad(k * 120 + i * 50), b = a + rad(70 + i * 10); strokes(hf, zig(c + Math.cos(a) * 9, c + Math.sin(a) * 9, c + Math.cos(b) * 9, c + Math.sin(b) * 9, 4, 2.5, k + i * 5), 1.1, 1.1, 0.8); } add('charge', stormImg(hf), c, c); }
  for (let i = 0; i < 6; i++) {
    // a bell drawn in light over the one struck, swinging as it rings; the strokes of sound open out round it
    const W = 44, Hh = 48, img = pad(W, Hh), tilt = [0, -14, 10, -6, 3, 0][i];
    bell(img, 22, 8, 26, tilt, [E.glass[2], H.smear[0], H.smear[1], H.smear[2], H.smear[3]], { hollow: i > 0 });
    if (i === 0) { const hf = heat(W, Hh); hf.blob(22, 22, 16, 18, 1.1, 0.7); img.blit(stormImg(hf), 0, 0, { under: true }); }
    if (i >= 1 && i <= 4) { const hf = heat(W, Hh); for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) hf.ring(22 + sd * (2 + i * 2 + k * 5), 24, 6 + k * 4 + i, 10 + k * 4 + i, 1, 0.9 - k * 0.3, (a) => Math.cos(a) * sd > 0.55); clean(hf.img([H.smear[0], H.smear[1], H.smear[2]], [0.1, 0.4, 0.7])).blit(img, 0, 0, { under: true }); }
    if (i === 5) { const g = ghost(img, H.smear[0]); add('bell', g, 22, 8); continue; }
    add('bell', img, 22, 8);
  }
  scorchBlue(add, 'mark', 22, 5, 11);
};
// ---- STORMCALL: clouds close over the room; the sky's one bolt; the floor blown open where it lands
P.stormcall = (add) => {
  const ramp = [E.sky[0], E.sky[1], E.sky[2], E.cloud[1], E.cloud[2], E.cloud[3]];
  for (let i = 0; i < 4; i++) add('cloud', cloudImg(220, 54, i / 4, 13, ramp, { lumps: 12, cuts: [0.06, 0.2, 0.36, 0.52, 0.68, 0.84] }), 110, 20);
  // lit from inside by the bolt: the belly flares blue
  add('cloudlit', cloudImg(220, 54, 0, 13, [E.sky[1], E.cloud[2], E.glass[2], H.smear[0], H.smear[1], H.smear[2]], { lumps: 12, cuts: [0.06, 0.2, 0.36, 0.52, 0.68, 0.84] }), 110, 20);
  for (let i = 0; i < 8; i++) {
    const W = 130, Hh = 96, cx = 65, by = 92, hf = heat(W, Hh);
    if (i === 0) { hf.blob(cx, by, 30, 40, 1.4, 0.5); }
    if (i >= 1 && i <= 4) { const s = [0, 1, 0.85, 0.65, 0.45][i]; hf.blob(cx, by, 26 + i * 8, 22 + i * 4, 1.1 * s, 0.8); for (const sd of [-1, 1]) for (let k = 0; k < 2; k++) strokes(hf, zig(cx, by - 3 - k * 6, cx + sd * (30 + i * 9 + k * 8), by - 2 - hash(k, i, sd + 2) * 10, 6, 4, k * 4 + i + (sd > 0 ? 50 : 0)), 1.6 * s + 0.4, 0.6, s + 0.1); for (let k = 0; k < 5; k++) { const a = rad(200 + k * 35); strokes(hf, zig(cx, by - 8, cx + Math.cos(a) * (24 + i * 10), by - 8 + Math.sin(a) * (30 + i * 8), 4, 3, k + i * 9), 1.2 * s, 0.5, 0.9 * s); } }
    if (i >= 5) { for (let k = 0; k < 4; k++) { const x = cx - 30 + k * 20, h2 = 10 - (i - 5) * 3; if (h2 > 2) strokes(hf, zig(x, by, x + 3, by - h2, 3, 2, k + i), 0.9, 0.5, 0.7); } }
    let img = stormImg(hf, i < 5);
    if (i >= 3) { const sm = heat(W, Hh); for (let k = 0; k < 4; k++) smoke(sm, cx - 24 + k * 16, by - 18 - (i - 3) * 9 - (k & 1) * 6, 10 + (i - 3) * 2, i / 8, k * 3); if (i >= 6) sm.sub((x, y) => (fbm(x / 4, y / 4, i, 2) > 0.58 ? 0.5 : (i - 6) * 0.15)); const si = clean(sm.img(R.smoke, [0.12, 0.34, 0.58, 0.84])); si.blit(img, 0, 0); img = si; }
    add('strike', img, cx, by);
  }
  scorchBlue(add, 'crater', 46, 7, 19);
};
// ---- THUNDER RING: the storm crawls over his whole body, then goes out of him in rings
P.thunderring = (add) => {
  for (let i = 0; i < 4; i++) { const hf = heat(52, 72), cx = 26, cy = 40; for (let k = 0; k < 5; k++) { const a = rad(k * 72 + i * 41 + hash(k, i, 3) * 30), b = a + rad(80 + hash(k, i, 4) * 60); strokes(hf, zig(cx + Math.cos(a) * 15, cy + Math.sin(a) * 28, cx + Math.cos(b) * 15, cy + Math.sin(b) * 28, 5, 3, k * 11 + i), 1.1, 0.9, 0.85); } for (let k = 0; k < 3; k++) { const a = rad(k * 120 + i * 30 - 90); strokes(hf, zig(cx + Math.cos(a) * 14, cy + Math.sin(a) * 26, cx + Math.cos(a) * 22, cy + Math.sin(a) * 34, 3, 2, k + i * 3), 1, 0.5, 0.8); } add('aura', stormImg(hf), cx, 70); }
  for (let i = 0; i < 4; i++) { const hf = heat(70, 70), c = 35; hf.blob(c, c, 14 - i * 3, 14 - i * 3, 1.4 - i * 0.25, 0.5); for (let k = 0; k < 8; k++) { const a = rad(k * 45 + i * 11); strokes(hf, zig(c, c, c + Math.cos(a) * (18 + i * 5), c + Math.sin(a) * (18 + i * 5), 4, 3, k + i * 8), 1.6 - i * 0.3, 0.5, 1.1 - i * 0.2); } add('burst', stormImg(hf), c, c); }
  const ring = pad(110, 14); ring.fill(0, 0, 109, 13, (x, y) => { const d = Math.hypot((x + 0.5 - 55) / 52, (y + 0.5 - 7) / 6), n = fbm(x / 4, y / 2, 3, 2); if (Math.abs(d - 0.85 - (n - 0.5) * 0.2) > 0.13) return 0; return n > 0.62 ? E.glass[2] : INK; });
  const rg = Img.from(ring); rg.recolor((c, x, y) => (c === E.glass[2] || fbm(x / 3, y, 9, 2) > 0.6 ? H.smear[0] : c));
  for (const im of [clean(rg), ...steps(clean(ring))]) add('mark', im, 55, 7);
};

// ================================================================ HOLY
const HOLY_CUTS = [0.1, 0.24, 0.4, 0.56, 0.72, 0.88];
const holyImg = (hf, glow = true) => clean(hf.img(R.holy, HOLY_CUTS, glow ? [E.gold[1], 0.001] : null));
// ---- VESPER LIGHT: a slow star of evening light, its long rays turning, a ring about it, motes in its wake; where it
// finds them a great cross of light stands up and rings go out from it
P.vesperlight = (add) => {
  for (let i = 0; i < 6; i++) { const S2 = 56, c = 28, hf = heat(S2, S2), a0 = i * 15; hf.blob(c, c, 6.5, 6.5, 1.3, 0.6); hf.blob(c, c, 11, 11, 0.42, 1);
    for (let k = 0; k < 4; k++) { const a = rad(a0 + k * 90), l = k & 1 ? 17 : 24; hf.capsule(c, c, c + Math.cos(a) * l, c + Math.sin(a) * l, 2.4, 0.5, 0.95); }
    for (let k = 0; k < 4; k++) { const a = rad(a0 + 45 + k * 90); hf.capsule(c, c, c + Math.cos(a) * 11, c + Math.sin(a) * 11, 1.5, 0.4, 0.75); }
    hf.ring(c, c, 15, 15, 1.1, 0.5, (a) => ((a + rad(a0 * 2) + 10) % 1.57) < 1.1);
    withGhosts(add, 'orb', holyImg(hf), c, c, E.gold[1]); }
  for (let i = 0; i < 8; i++) { const W = 120, Hh = 150, c = 60, cy = 96, hf = heat(W, Hh), L2 = [16, 46, 80, 90, 88, 76, 58, 40][i], w = [4, 5, 4.5, 4, 3.2, 2.4, 1.6, 1.1][i], pk = [1.3, 1.3, 1.2, 1.05, 0.9, 0.75, 0.6, 0.48][i];
    hf.capsule(c, cy - L2, c, cy + L2 * 0.45, w, w, pk, 0.7); hf.capsule(c - L2 * 0.5, cy - 12, c + L2 * 0.5, cy - 12, w * 0.8, w * 0.8, pk, 0.7);
    if (i < 4) hf.blob(c, cy - 12, 14 - i * 3, 14 - i * 3, 1.2, 0.6);
    if (i >= 2) for (const [r, th] of [[10 + i * 7, 1.6], [i * 5, 1.1]]) if (r > 6) hf.ring(c, cy - 12, r, r * 0.9, th, 0.85 - i * 0.07, (a) => hash(Math.floor((a + 4) * 4), i, 3) > 0.25);
    const img = holyImg(hf, i < 6); if (i >= 6) img.recolor((col, x, y) => ((x + y) & 1 ? 0 : col)); add('flare', img, c, cy); }
  const mark = pad(40, 9); mark.fill(0, 0, 39, 8, (x, y) => { const d = Math.hypot((x + 0.5 - 20) / 19, (y + 0.5 - 4.5) / 4); return Math.abs(d - 0.82) < 0.14 ? (y < 4 ? E.gold[3] : E.gold[2]) : Math.abs(x + 0.5 - 20) < 1.2 && d < 0.6 ? E.gold[3] : 0; });
  for (const im of steps(clean(mark))) add('mark', im, 20, 5);
};
// ---- SANCTUS: the bell over him tolls; holy fire comes down out of the dark on every one of them in sight
function holyColumn(W, Hh, t, seed) {
  // seamless in height (it is laid end to end down the room) and in time
  const hf = heat(W, Hh), cx = W / 2;
  hf.each((x, y) => { const u = y / Hh, n = lerp(loopN(x / 6, y / 8, t, 0, -6, seed), loopN(x / 6, (y - Hh) / 8, t, 0, -6, seed), u), sway = (n - 0.5) * 5; const v = 1 - Math.abs(x - cx - sway) / (W * 0.36); return v * 1.15 - (n - 0.45) * 0.9; });
  return hf;
}
P.sanctus = (add) => {
  const gold = [E.bronze[2], E.bronze[4], E.gold[2], E.gold[3], E.gold[4], E.gold[5]];
  for (let i = 0; i < 7; i++) {
    const W = 64, Hh = 64, img = pad(W, Hh), tilt = [0, -16, -6, 8, 16, 0, 0][i];
    bell(img, 32, 6, 44, tilt, gold);
    const ca = Math.cos(rad(tilt)), sa = Math.sin(rad(tilt)); img.rect(Math.round(32 - sa * 40) - 2, Math.round(6 + ca * 40), 4, 4, E.bronze[3]);   // the clapper
    outline(img, INK, E.bronze[2]);
    if (i === 0) { const g = ghost(img, E.gold[3]); add('bell', g, 32, 6); continue; }
    if (i >= 3 && i <= 5) { const hf = heat(W, Hh); hf.ring(32, 44, 26 + (i - 3) * 4, 12 + (i - 3) * 2, 1.4, 1, (a) => Math.sin(a) > -0.2); holyImg(hf, false).blit(img, 0, 0, { under: true }); }
    if (i === 6) { add('bell', ghost(img, E.gold[2], true), 32, 6); continue; }
    add('bell', img, 32, 6);
  }
  for (let i = 0; i < 4; i++) add('col', holyImg(holyColumn(48, 48, i / 4, 41)), 24, 0);
  for (let i = 0; i < 4; i++) { const hf = heat(72, 40), c = 36; hf.blob(c, 30, 20, 12, 1.2, 0.6); for (let k = 0; k < 7; k++) { const a = rad(200 + k * 23.3 + i * 4); hf.capsule(c, 30, c + Math.cos(a) * 34, 30 + Math.sin(a) * 26, 2, 0.5, 0.75); } hf.ring(c, 30, 26 + i * 2, 8, 1.2, 0.7); add('head', holyImg(hf), c, 38); }
  for (let i = 0; i < 7; i++) {
    const W = 96, Hh = 70, cx = 48, by = 66, hf = heat(W, Hh), t = i / 7, s = [1.2, 1.1, 1, 0.9, 0.7, 0.5, 0.3][i];
    hf.blob(cx, by - 2, 30 + i * 4, 8, s, 0.7);
    for (let k = 0; k < 7; k++) { const x = cx - 30 + k * 10; flame(hf, x, by, 4.2 * s, (20 + 26 * hash(k, i, 1)) * s, (t + k * 0.21) % 1, 80 + k, { lean: (k - 3) * 0.06 }); }
    if (i < 2) hf.blob(cx, by - 12, 18, 18, 1.3, 0.6);
    if (i >= 4) hf.sub((x, y) => (fbm(x / 4, y / 4, i, 2) > 0.6 ? 0.5 : (i - 4) * 0.1));
    add('foot', holyImg(hf, i < 5), cx, by);
  }
  const mark = pad(48, 9); mark.fill(0, 0, 47, 8, (x, y) => { const d = Math.hypot((x + 0.5 - 24) / 23, (y + 0.5 - 4.5) / 4), a = Math.atan2(y + 0.5 - 4.5, x + 0.5 - 24); if (Math.abs(d - 0.86) < 0.12) return y < 4 ? E.gold[3] : E.gold[2]; if (d < 0.66 && Math.abs(Math.sin(a * 4)) > 0.93) return E.gold[2]; if (d < 0.7) return R.char[1]; return 0; });
  for (const im of steps(clean(mark))) add('mark', im, 24, 5);
};
// ---- BENEDICTION: a shaft of moonlight on him alone, feathers of light coming down it, a halo rising off the floor
P.benediction = (add) => {
  const moon = [E.gold[3], E.moon[0], E.moon[1], E.moon[2], E.moon[3]];
  for (let i = 0; i < 4; i++) { const hf = heat(36, 48), t = i / 4, cx = 18; hf.each((x, y) => { const u = y / 48, n = lerp(loopN(x / 5, y / 7, t, 0, -7, 9), loopN(x / 5, (y - 48) / 7, t, 0, -7, 9), u); return (1 - Math.abs(x - cx) / 12) * 1.1 - (n - 0.45) * 0.7; }); add('shaft', clean(hf.img(moon, [0.12, 0.3, 0.5, 0.7, 0.86], [E.gold[2], 0.001])), cx, 0); }
  for (let i = 0; i < 4; i++) { const img = pad(12, 12), a = rad(-60 + [0, 20, 40, 20][i]), c = 6; const hf = heat(12, 12); hf.capsule(c - Math.cos(a) * 4, c - Math.sin(a) * 4, c + Math.cos(a) * 4, c + Math.sin(a) * 4, 0.6, 2, 1, 0.7); img.blit(clean(hf.img(moon, [0.1, 0.3, 0.5, 0.7, 0.85])), 0, 0); add('feather', img, c, c); }
  for (let i = 0; i < 6; i++) { const hf = heat(64, 20), rx = 10 + i * 5, ry = 3 + i * 0.9; hf.ring(32, 10, rx, ry, [2.2, 2, 1.8, 1.5, 1.2, 1][i], [1.2, 1.1, 1, 0.85, 0.7, 0.55][i]); if (i < 2) hf.blob(32, 10, 12, 4, 1, 0.8); add('halo', holyImg(hf, false), 32, 10); }
};
// ---- HALO WARD: a shaft of light comes down on him and a great halo with it, which breaks into three that turn about him
P.haloward = (add) => {
  for (const w of [10, 8, 5.5, 2.4]) { const hf = heat(28, 28); hf.ring(14, 14, Math.max(1.2, w), 10, 1.6, 1.15); add('halo', holyImg(hf, false), 14, 14); }
  for (let i = 0; i < 6; i++) { const hf = heat(110, 30); hf.ring(55, 15, 48 - i * 5, 11 - i * 0.9, [2.8, 2.4, 2.2, 2, 1.8, 1.6][i], [1.35, 1.2, 1.1, 1, 0.9, 0.8][i]); add('big', holyImg(hf), 55, 15); }
  for (let i = 0; i < 4; i++) { const hf = heat(40, 40), c = 20; hf.blob(c, c, 7 - i * 1.5, 7 - i * 1.5, 1.3, 0.6); for (let k = 0; k < 4; k++) { const a = rad(45 + k * 90 + i * 10); hf.capsule(c, c, c + Math.cos(a) * (9 + i * 4), c + Math.sin(a) * (9 + i * 4), 2 - i * 0.4, 0.4, 1 - i * 0.2); } add('flash', holyImg(hf), c, c); }
  // the shaft that brings it down: light that pours down onto him, then thins away
  for (let i = 0; i < 5; i++) { const W = 60, Hh = 200, cx = 30, hf = heat(W, Hh), hw = [18, 22, 20, 14, 8][i];
    hf.each((x, y) => { const n = loopN(x / 6, y / 9, i / 5, 0, -6, 4); return (1 - Math.abs(x + 0.5 - cx) / hw) * (0.5 + 0.6 * (y / Hh)) * 1.2 - (n - 0.45) * 0.6; });
    const img = holyImg(hf, true); if (i >= 3) img.recolor((col, x, y) => ((x + y) & 1 ? 0 : col)); add('shaft', img, cx, Hh); }
};
