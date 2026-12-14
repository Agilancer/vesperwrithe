// Bellmourn bgobj, batch D: the windmill, the dovecote, the lime-washed barn, the laden hay wagon, the bell tower base.
import * as K from './_bgobj_kit.mjs';
import { stack } from './_bgobj_house.mjs';
import * as P from './_bgobj_parts.mjs';
const { mk, at, hash, WASH, gableTri, roofEave, beamH, beamV, brace, shadow, slab, ashlar, win, Wd, Ir, Hl, Gr, Gl, Cp, St, Ea, Dp, Fl, Bz, Wx, Cd } = K;
const bar = (T, x0, y0, x1, y1, w, R, b) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0)) * 2; for (let i = 0; i <= n; i++) { const t = i / n, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let k = 0; k < w; k++) { for (let q = 0; q < w; q++) T.px(Math.round(x) + k - (w >> 1), Math.round(y) + q - (w >> 1), at(R, b + (k === w - 1 ? 0.8 : k === 0 ? -0.8 : 0))); } } };

// a spoked cartwheel: felloe ring, iron tyre, spokes drawn directly at their angles, hub
function wheel(T, cx, cy, r, n = 12) {
  for (let y = cy - r; y <= cy + r; y++) for (let x = cx - r; x <= cx + r; x++) { const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy); if (d > r) continue; const l = dx / d * 0.6 - dy / d * 0.75;
    if (d > r - 2) T.px(x, y, at(Ir, 3 + (l > 0.3 ? 1 : l < -0.3 ? -0.8 : 0))); else if (d > r - 6) T.px(x, y, at(Wd, 2.8 + (l > 0.3 ? 0.9 : l < -0.3 ? -0.8 : 0))); }
  for (let k = 0; k < n; k++) { const a = k * Math.PI * 2 / n + 0.2; for (let i = 5; i < r - 5; i++) { const x = Math.round(cx + Math.cos(a) * i), y = Math.round(cy + Math.sin(a) * i); T.px(x, y, at(Wd, 3.4)); T.px(x + 1, y, at(Wd, 2.4)); } }
  for (let y = cy - 6; y <= cy + 6; y++) for (let x = cx - 6; x <= cx + 6; x++) if (Math.hypot(x + 0.5 - cx, y + 0.5 - cy) <= 6) T.px(x, y, at(Wd, 3 + (x > cx ? 0.8 : -0.6)));
  for (let y = cy - 2; y <= cy + 2; y++) for (let x = cx - 2; x <= cx + 2; x++) T.px(x, y, at(Ir, 3.8)); }

// the tower mill: a tapering brick-and-stone tower with a flat-headed door, small windows, a shingled cap, and four lattice sails
export function windmill() {
  return mk(300, 350, (T, W, H) => { const yb = H - 1, cx = W >> 1, hub = yb - 200, bw0 = 100, bw1 = 58, th = 188;
    // tower: width tapers from bw0 at the foot to bw1 at the cap
    T.poly([[cx - bw0 / 2, yb], [cx + bw0 / 2, yb], [cx + bw1 / 2, yb - th], [cx - bw1 / 2, yb - th]], (x, y) => { const f = (yb - y) / th, hw = bw0 / 2 + (bw1 / 2 - bw0 / 2) * f, u = (x - cx + hw) / (2 * hw), r = Math.floor((yb - y) / 5), ry = (yb - y) % 5, off = (r & 1) * 4, jx = Math.floor(x + off) % 8;
      let t = 3.5 + (hash(Math.floor((x + off) / 8), r, 4) < 0.2 ? -0.5 : hash(Math.floor((x + off) / 8), r, 5) > 0.8 ? 0.6 : 0) + (u < 0.1 ? -1.2 : u < 0.3 ? -0.5 : u > 0.9 ? 1.0 : u > 0.7 ? 0.5 : 0); if (ry === 4 || jx === 0) t -= 1.3; else if (ry === 0) t += 0.4; return at(Ea, t); });
    for (let y = yb - th; y < yb; y += 1) { const f = (yb - y) / th, hw = bw0 / 2 + (bw1 / 2 - bw0 / 2) * f; T.px(Math.round(cx - hw), y, at(Ea, 1.6)); }
    // stone plinth and string courses
    for (let y = yb - 14; y < yb; y++) { const hw = bw0 / 2 + 2; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) T.px(x, y, at(St, y === yb - 14 ? 5 : 3.4 + ((x + (y >> 3) * 5) % 14 === 0 ? -1.4 : 0) + (x > cx + hw - 12 ? 0.6 : 0))); }
    for (const yy of [yb - 100, yb - 160]) { const f = (yb - yy) / th, hw = bw0 / 2 + (bw1 / 2 - bw0 / 2) * f + 2; for (let x = Math.round(cx - hw); x < Math.round(cx + hw); x++) { T.px(x, yy, at(St, 4.8)); T.px(x, yy + 1, at(St, 3.4)); T.px(x, yy + 2, at(St, 1.6)); } }
    // door: flat head, dark, with a stoop
    K.stoneDoor(T, cx - 21, cx + 21, yb - 0, { oh: 72 }); win(T, cx, yb - 130, 18, 26, { lit: true, cols: 1, trans: 0, f: 2, head: 'stone' }); win(T, cx, yb - 178, 12, 18, { lit: false, cols: 1, trans: 0, f: 1, head: 'stone' });
    // cap: a shingled dome (boat shape) with a rim
    const cy = yb - th; for (let y = cy - 36; y <= cy + 4; y++) { const u = (cy + 4 - y) / 40, hw = Math.round(bw1 / 2 + 6 - Math.pow(u, 2.2) * (bw1 / 2 + 6)); for (let x = cx - hw; x < cx + hw; x++) { const r = Math.floor((cy + 4 - y) / 5), ry = (cy + 4 - y) % 5, t = 2.6 + ((x + (r & 1) * 3) % 6 === 0 ? -0.9 : 0) + ((x - cx) / hw > 0.5 ? 0.9 : (x - cx) / hw < -0.5 ? -0.7 : 0) + (ry === 4 ? -1.2 : ry === 0 ? 0.6 : 0); T.px(x, y, at(Wd, t)); } }
    for (let x = cx - bw1 / 2 - 8; x < cx + bw1 / 2 + 8; x++) { T.px(x, cy + 3, at(Wd, 3.6)); T.px(x, cy + 4, at(Wd, 1.4)); }
    // sails: two stocks crossing at 45 degrees, each carrying a lattice frame on one side; hub at the cap's front
    const hx = cx, hy = hub, L = 112; for (let k = 0; k < 4; k++) { const a = Math.PI / 4 + k * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), px = -s, py = c;
      // lattice frame: from r = 28 to 112, 24 wide, set to the trailing side
      const quad = [[hx + c * 26 + px * 3, hy + s * 26 + py * 3], [hx + c * L + px * 3, hy + s * L + py * 3], [hx + c * L + px * 27, hy + s * L + py * 27], [hx + c * 26 + px * 27, hy + s * 26 + py * 27]];
      T.poly(quad, (x, y) => at(Wd, 2.2)); const inner = [[hx + c * 30 + px * 6, hy + s * 30 + py * 6], [hx + c * (L - 4) + px * 6, hy + s * (L - 4) + py * 6], [hx + c * (L - 4) + px * 24, hy + s * (L - 4) + py * 24], [hx + c * 30 + px * 24, hy + s * 30 + py * 24]];
      T.poly(inner, (x, y) => at(Dp, 1.0));
      for (let r = 34; r < L - 4; r += 10) bar(T, hx + c * r + px * 4, hy + s * r + py * 4, hx + c * r + px * 26, hy + s * r + py * 26, 2, Wd, 2.4);
      for (const q of [3, 15, 26]) bar(T, hx + c * 26 + px * q, hy + s * 26 + py * q, hx + c * (L + 2) + px * q, hy + s * (L + 2) + py * q, q === 3 ? 4 : 2, Wd, q === 3 ? 3 : 2.4); }
    for (let y = hy - 7; y <= hy + 7; y++) for (let x = hx - 7; x <= hx + 7; x++) if (Math.hypot(x + 0.5 - hx, y + 0.5 - hy) <= 7) T.px(x, y, at(Ir, 3 + (x > hx ? 0.8 : -0.6))); }); }

// the dovecote: a square stone tower with rows of pigeonholes and alighting ledges, a slate pyramid with an open lantern for the birds
export function dovecote() {
  return mk(130, 250, (T, W, H) => { const yb = H - 1, cx = W >> 1, hw = 46, wt = yb - 136;
    ashlar(T, cx - hw, wt, cx + hw, yb, 3.5, { seed: 5, bh: 9, bw: 20 }); for (let y = wt; y < yb; y++) { T.px(cx - hw, y, at(St, 2)); T.px(cx + hw - 1, y, at(St, 5.2)); }
    K.stoneDoor(T, cx - 20, cx + 20, yb, { oh: 72 });
    for (const yy of [yb - 92, yb - 104]) for (let x = cx - hw; x < cx + hw; x++) { T.px(x, yy, at(St, yy === yb - 92 ? 5 : 4.6)); T.px(x, yy + 1, at(St, 2.4)); }
    for (let row = 0; row < 3; row++) { const y0 = yb - 106 - row * 12 - 12; for (let col = 0; col < 6; col++) { const hx = cx - hw + 7 + col * 14 + (row % 2 ? 7 : 0); if (hx + 8 > cx + hw - 4) continue; for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) if (j > 1 || (i > 0 && i < 6)) T.px(hx + i, y0 + j, at(Dp, 0.5 + (i === 0 ? -0.3 : 0))); for (let i = -1; i < 9; i++) { T.px(hx + i, y0 + 7, at(St, 5)); T.px(hx + i, y0 + 8, at(St, 2)); } } }
    for (let x = cx - hw - 3; x < cx + hw + 3; x++) { T.px(x, wt - 1, at(St, 5.3)); T.px(x, wt, at(St, 3.8)); T.px(x, wt + 1, at(St, 1.8)); }
    // lantern: four posts over an open space with dark inside, then the pyramid
    for (let y = wt - 24; y < wt - 1; y++) for (let x = cx - 14; x < cx + 14; x++) T.px(x, y, at(Dp, 0.8 + (y - wt + 24) / 23 * 0.5));
    for (const x of [cx - 16, cx - 2, cx + 12]) beamV(T, x, wt - 28, 4, wt - 1, 2.4); beamH(T, cx - 17, wt - 29, cx + 17, 5, 2.4);
    P.spire(T, cx, wt - 29, hw + 4, 34, 'slate'); }); }

// the lime-washed barn: a long eave front with a wide wagon door, vents, a pantile roof, a loft hatch
export function limeBarn() {
  return mk(330, 190, (T, W, H) => { const yb = H - 1, cx = W >> 1, wash = WASH.bone;
    const r = stack(T, cx, yb, [{ h: 110, plinth: 10, wash, bays: [{ k: 'blank', w: 56, brace: 1, studs: 0 }, { k: 'door', w: 92 }, { k: 'blank', w: 56, brace: -1, studs: 0 }, { k: 'blank', w: 56, brace: 1, studs: 0 }] }], { wash });
    // vents: three slits in each outer bay near the top
    const f = r.floors[0]; for (const vx of [f.x0 + 30, f.x1 - 30]) for (let k = -1; k <= 1; k++) for (let j = 0; j < 14; j++) for (let i = 0; i < 2; i++) T.px(vx + k * 8 + i, yb - 100 + j, at(Dp, 0.7 + (i === 0 ? -0.3 : 0)));
    roofEave(T, r.tx0 - 12, r.tx1 + 12, r.top + 1, r.top + 1 - 56, { kind: 'pan', cast: 7, hip: 28 });
    // hay hatch in the roof plane: a small dormer with plank doors
    P.boards(T, r.tx1 - 60, r.top - 42, r.tx1 - 38, r.top - 14, 2.3, { pw: 6 }); beamH(T, r.tx1 - 62, r.top - 44, r.tx1 - 36, 3, 2.4); beamV(T, r.tx1 - 62, r.top - 44, 3, r.top - 12, 2.2); beamV(T, r.tx1 - 39, r.top - 44, 3, r.top - 12, 2.5); }); }

// a laden hay wagon: a boarded bed at 36 on two spoked wheels, rave frames fore and aft, a great load of hay, the shafts down to the ground
export function hayWagon() {
  return mk(300, 160, (T, W, H) => { const yb = H - 1, bx0 = 70, bx1 = 230, by = yb - 36;
    // hay load: a heap with combed strokes
    T.poly([[bx0 - 6, by - 2], [bx0 + 6, by - 30], [bx0 + 30, by - 60], [bx0 + 70, by - 74], [bx0 + 110, by - 72], [bx1 - 24, by - 56], [bx1 - 6, by - 30], [bx1 + 8, by - 2]], (x, y) => { const k = Math.floor((x + y * 1.6) / 7), s = hash(k, y >> 3, 6); let t = 3.4 + (s < 0.25 ? -0.8 : s > 0.75 ? 0.8 : 0) + (y < by - 52 ? 0.6 : 0) + (((x + y * 1.6) % 7) === 0 ? -0.6 : 0); return at(Wd, t); });
    for (let x = bx0 + 6; x < bx1; x += 11) { const j = Math.round(hash(x, 5, 2) * 6); for (let k = 0; k < 6; k++) T.px(x + k, by - 5 - j - (k >> 1), at(Wd, 4.8)); }
    // raves: slatted frames
    for (const x of [bx0 - 2, bx1 - 4]) { beamV(T, x, by - 50, 5, by, 2.3); for (const dy of [14, 28, 42]) beamH(T, x - 3, by - dy, x + 8, 3, 2.4); }
    // bed and sides
    P.boards(T, bx0 - 8, by, bx1 + 10, by + 10, 2.5, { pw: 10 }); for (let x = bx0 - 8; x < bx1 + 10; x++) { T.px(x, by, at(Wd, 4.2)); T.px(x, by + 9, at(Wd, 1)); } beamH(T, bx0 - 10, by + 10, bx1 + 12, 5, 2.2);
    // axles and wheels (rear larger)
    for (const [wx, r] of [[bx0 + 24, 20], [bx1 - 28, 19]]) { for (let x = wx - 8; x < wx + 8; x++) T.px(x, by + 14, at(Wd, 2)); wheel(T, wx, yb - r, r, 12); }
    // shafts: two long poles from under the bed, sloping to the ground at the left, with a prop stick
    for (let i = 0; i < 70; i++) { const x = bx0 - 8 - i, y = by + 12 + Math.floor(i * 0.33); for (let k = 0; k < 4; k++) T.px(x, y + k, at(Wd, k === 0 ? 3.6 : k === 3 ? 1.4 : 2.5)); }
    for (let j = 0; j < 14; j++) { T.px(bx0 - 56, yb - 14 + j, at(Wd, 2.6)); T.px(bx0 - 55, yb - 14 + j, at(Wd, 1.8)); } }); }

// the bell tower base: a square stone tower, a flat-headed door, a window, a string course, a belfry of two pointed bays with the great bell on its wheel
export function bellTower() {
  return mk(170, 300, (T, W, H) => { const yb = H - 1, cx = W >> 1, hw = 58, top = yb - 220;
    ashlar(T, cx - hw, top, cx + hw, yb, 3.5, { seed: 7, bh: 10, bw: 24 }); for (let y = top; y < yb; y++) { T.px(cx - hw, y, at(St, 2)); T.px(cx + hw - 1, y, at(St, 5.2)); T.px(cx + hw - 2, y, at(St, 4.6)); }
    P.buttress(T, cx - hw - 6, yb, 14, 140, { steps: 3 }); P.buttress(T, cx + hw - 8, yb, 14, 140, { steps: 3 });
    K.stoneDoor(T, cx - 20, cx + 20, yb, { oh: 72 });
    win(T, cx, yb - 130, 14, 36, { arch: 'pointed', lit: true, cols: 1, trans: 14, f: 2, sill: true });
    for (const yy of [yb - 160, yb - 84]) for (let x = cx - hw - 2; x < cx + hw + 2; x++) { T.px(x, yy, at(St, 5)); T.px(x, yy + 1, at(St, 3.6)); T.px(x, yy + 2, at(St, 1.6)); }
    // belfry stage: dark openings with the bell inside
    const by = top + 10; for (const sx of [-26, 26]) for (let y = by; y < by + 62; y++) for (let x = cx + sx - 14; x < cx + sx + 14; x++) { if (K.inShape(x, y, cx + sx - 14, by, 28, 62, 'pointed')) T.px(x, y, at(Dp, 0.7 + (y - by) / 62 * 0.5)); }
    for (const sx of [-26, 26]) for (let y = by - 2; y < by + 64; y++) for (let x = cx + sx - 18; x < cx + sx + 18; x++) { if (K.inShape(x, y, cx + sx - 14, by, 28, 62, 'pointed') || !K.inShape(x, y, cx + sx - 18, by - 3, 36, 68, 'pointed')) continue; T.px(x, y, at(St, 4.2 + (x > cx + sx ? 0.6 : -0.4))); }
    // the bell: headstock beam through both bays, the bell hung from it, a wheel with a rope tail
    beamH(T, cx - 40, by + 18, cx + 40, 5, 2.3); P.bell(T, cx - 26, by + 24, 38); for (let a = 0; a < 40; a++) { const an = Math.PI + a / 40 * Math.PI; for (const rr of [14, 15]) T.px(Math.round(cx + 26 + Math.cos(an) * rr * -1), Math.round(by + 34 - Math.sin(an) * rr * -1), at(Wd, 3)); }
    for (let j = 0; j < 36; j++) { T.px(cx + 26 + 14, by + 34 + j, at(Wd, 4.2)); T.px(cx + 26 + 15, by + 34 + j, at(Wd, 2.4)); }
    for (let x = cx - hw - 4; x < cx + hw + 4; x++) { T.px(x, top - 1, at(St, 5.3)); T.px(x, top, at(St, 4)); T.px(x, top + 1, at(St, 1.8)); }
    for (let x = cx - hw - 4; x < cx + hw + 4; x += 16) for (let j = 0; j < 14; j++) for (let i = 0; i < 10; i++) T.px(x + i, top - 2 - j, at(St, 3.6 + (i > 8 ? 1 : i === 0 ? -1 : 0) + (j === 13 ? 1.4 : 0))); }); }

export const D = [
  { k: 'windmill_tower', title: 'Tower windmill: tapering brick tower, shingled cap, four lattice sails', paint: windmill },
  { k: 'dovecote', title: 'Dovecote: stone tower of pigeonholes and ledges, open lantern, slate pyramid', paint: dovecote },
  { k: 'barn_lime', title: 'Lime-washed barn: wagon door, vents, pantile roof, hay hatch', paint: limeBarn },
  { k: 'hay_wagon', title: 'Laden hay wagon: spoked wheels, rave frames, a great load, shafts to the ground', paint: hayWagon },
  { k: 'bell_tower_base', title: 'Bell tower: stone base, door, string courses, belfry with the great bell on its wheel', paint: bellTower },
];
