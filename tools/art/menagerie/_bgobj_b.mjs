// The Menagerie's background landmarks, part B (the roster is at the top of `_bgobj_a.mjs`): the wagon shed, the feeding crane, the fresco hall's front, the
// serpent house. Each is built with the kit's one design of the thing it shows (`wagon`, `crane`, `frieze`, `tank`), the same the strips use.
import * as K from './_bgobj_kit.mjs';
import { slates } from './_bgobj_a.mjs';
const { Cv, at, hash, pn, grit, boulders, dressed, jointBox, quoins, arch, impost, archHole, rectHole, opening, bars, straw, beam, post, member, rope, chain, chainS, ringIron,
  clawSet, lantern, box, cylV, cylH, wheel, gnaw, outline, lit, Dp, Hl, Ir, Wd, St, Rb, Dt, Lt, Gl, Wt, Cp, Bz, GR, FS, SW, CY, FR } = K;

// a run of planks (vertical boards with a batten line, the joints dark, some boards sprung) x0..x1, y0..y1
function boards(T, x0, y0, x1, y1, o = {}) { const sd = o.seed ?? 4, b = o.b ?? 1.4; let x = x0, i = 0; while (x < x1) { const w = 7 + Math.floor(hash(i, 1, sd) * 5), bb = b + (hash(i, 2, sd) > 0.75 ? 0.5 : hash(i, 2, sd) < 0.2 ? -0.5 : 0);
    for (let y = y0; y < y1; y++) for (let xx = x; xx < Math.min(x1, x + w); xx++) { const u = (xx - x) / w; T.px(xx, y, xx === x ? at(Wd, bb - 1) : at(Wd, bb + (u > 0.75 ? 0.5 : 0) + (hash(xx, y >> 3, sd + i) > 0.93 ? -0.6 : 0))); }
    x += w; i++; }
  for (const by of o.battens ?? []) { for (let xx = x0; xx < x1; xx++) { T.px(xx, by, at(Wd, b + 1.2)); T.px(xx, by + 1, at(Wd, b + 0.4)); T.px(xx, by + 2, at(Wd, b + 0.4)); T.px(xx, by + 3, at(Wd, b - 1)); } } }
// a horse COLLAR hung on a peg: a stuffed leather ring (thick, banded), its iron hames up the sides
function collar(T, cx, cy, o = {}) { const rx = o.rx ?? 9, ry = o.ry ?? 12; T.ell(cx, cy, rx, ry, (x, y, u, v) => { const r = Math.hypot(u, v); if (r < 0.55) return 0; const l = (u * 0.6 - v * 0.8); return at(Lt, 2 + (r > 0.85 && l < 0 ? -1 : l > 0.3 && r < 0.85 ? 1 : 0)); });
  for (let k = -ry + 2; k < ry - 3; k++) { const xx = Math.round(rx * 0.92 * Math.sqrt(1 - (k / ry) ** 2)); T.px(cx - xx, cy + k, at(Ir, 2)); T.px(cx + xx - 1, cy + k, at(Ir, 3)); } T.rect(cx - 1, cy - ry - 2, 2, 3, at(Wd, 3)); }
// a COIL of rope on a peg (loops one over another, lit along the top of each)
function coil(T, cx, y, o = {}) { const n = o.n ?? 4, w = o.w ?? 10; for (let k = 0; k < n; k++) { const dx = (k - n / 2) * 1.2, h = 16 + k; for (let a = 0; a < 40; a++) { const th = a / 40 * Math.PI * 2, x = Math.round(cx + dx + Math.sin(th) * (w / 2)), yy = Math.round(y + 2 + (1 - Math.cos(th)) * h / 2); T.px(x, yy, at(Rb, Math.sin(th) > 0.3 ? 2.6 : 1.6)); } } T.rect(cx - 2, y - 1, 4, 3, at(Wd, 2)); }
// hanging straps of harness: a strap down from a peg, a buckle, a ring, its end
function harness(T, x, y, len, o = {}) { const sd = o.seed ?? 1; for (let k = 0; k < len; k++) { const xx = x + Math.round(Math.sin(k / 9 + sd) * 0.8); T.px(xx, y + k, at(Lt, 2)); T.px(xx + 1, y + k, at(Lt, 1)); }
  const by = y + Math.round(len * 0.4); T.rect(x - 1, by, 4, 3, at(Bz, 2)); T.px(x, by + 1, at(Lt, 1)); T.px(x + 1, by + 1, at(Lt, 1)); ringIron(T, x + 1, y + len + 2, 2, { b: 2 }); T.rect(x - 1, y - 2, 4, 2, at(Wd, 3)); }

// 6: THE WAGON SHED: an open timber shed under a stone-slate roof, its back wall of boards with the tack hung on it; a beast wagon parked, a second one behind
function wagonShed() { const W = 340, H = 206, T = new Cv(W, H), yb = H - 1, yP = 60, yF = yb - 5;
  // back wall (boards, dim: it is under the roof), a gritstone sill wall to knee height
  boards(T, 6, yP, W - 6, yF - 18, { seed: 7, b: 1.2, battens: [yP + 30, yF - 52] }); grit(T, 6, yF - 18, W - 6, yF, { ref: yF, b: 2, seed: 61, damp: 6, bmin: 18, bmax: 40 });
  for (let x = 6; x < W - 6; x++) for (let y = yP; y < yP + 10; y++) { const c = T.get(x, y); if (c >>> 24) T.px(x, y, lit(c, y < yP + 5 ? -2 : -1)); }
  // the tack on the back wall: pegs on a rail, a collar, harness, a coil of rope, a bridle; a feed scoop
  beam(T, 6, W - 6, yP + 44, 4, { b: 1.6, seed: 5 }); collar(T, 196, yP + 64); harness(T, 214, yP + 48, 44, { seed: 1 }); harness(T, 220, yP + 48, 30, { seed: 3 }); coil(T, 300, yP + 49, { n: 4 });
  harness(T, 92, yP + 48, 36, { seed: 5 }); collar(T, 76, yP + 62, { rx: 8, ry: 11 }); lantern(T, 168, yP + 46, {});
  // the floor in section: cobbles laid in earth, straw swept to the wall
  for (let y = yF; y <= yb; y++) for (let x = 0; x < W; x++) T.px(x, y, at(CY, y === yF ? 2 : 1));
  for (let x = 2; x < W - 4;) { const w = 5 + Math.floor(hash(x, 1, 3) * 4); for (let i = 0; i < w - 1; i++) { T.px(x + i, yF, at(GR, 3)); T.px(x + i, yF + 1, at(GR, i < w - 2 ? 2 : 1)); } x += w; }
  straw(T, 6, W - 6, yF, 6, { seed: 9, b: 1.8 });
  // the second wagon behind, at the right: its rear wheel and a shaft let down, the end of its body
  { const bx = 252; box(T, bx, yF - 104, 80, 70, Wd, 1.1); T.hline(bx, bx + 79, yF - 104, at(Wd, 2)); for (let y = yF - 96; y < yF - 40; y++) for (let x = bx + 10; x < bx + 60; x++) T.px(x, y, Dp[0]); K.bars(T, bx + 10, bx + 60, () => yF - 96, yF - 40, { pitch: 8, b: 1.4, seed: 4 });
    wheel(T, bx + 30, yF - 19, 19, { n: 12, seed: 8, ph: 0.4 }); member(T, bx + 70, yF - 30, bx + 100, yF - 1, 3, Wd, 1.6, { grain: true, seed: 2 }); }
  // the beast wagon, parked facing right
  K.wagon(T, 46, yF, { L: 118, seed: 3 });
  // the frame: posts on stone pads, knee braces, the wall plate; the roof of stone slates with its ridge
  const posts = [10, 150, 238, 326]; for (const px of posts) { dressed(T, px - 3, yF - 6, 16, 6, { b: 2.4 }); jointBox(T, px - 3, yF - 6, 16, 6); post(T, px, yP - 2, yF - 6, 10, { seed: px, b: 2.2 }); }
  for (const px of posts) for (const s of [-1, 1]) { const x0 = px + 5 + s * 4, ok = (s < 0 && px > 20) || (s > 0 && px < 320); if (ok) member(T, x0, yP + 34, x0 + s * 26, yP + 8, 4, Wd, 2, { grain: true, seed: px + s }); }
  beam(T, 0, W, yP - 4, 12, { b: 2.4, seed: 2 }); for (const px of posts) { T.rect(px + 2, yP + 1, 6, 2, at(Ir, 2)); T.px(px + 5, yP + 1, at(Ir, 4)); }
  slates(T, 0, W, yP - 5, 40, { seed: 4 }); for (let x = 0; x < W; x++) { T.px(x, yP - 47, at(St, 2)); T.px(x, yP - 46, at(St, 3)); for (let y = yP - 50; y < yP - 47; y++) if ((x >> 3) % 2 === 0 || y > yP - 49) T.px(x, y, at(St, y === yP - 50 ? 3 : 2)); }
  // the eave's shadow on the posts' heads, gnawing on the first post's foot
  gnaw(T, 150, 160, yF - 30, { seed: 3, dir: -1 });
  outline(T, {}); return T; }

// 7: THE FEEDING CRANE on the pit's coping: the boulder parapet with its coping and iron rail, the crane stepped on it, its basket out over the pit
function feedingCrane() { const W = 300, H = 250, T = new Cv(W, H), yb = H - 1, yC = yb - 44;
  // the parapet: boulders in clay, the coping of dressed slabs over it, an iron rail on posts leaded into the coping
  boulders(T, 2, yC + 6, W - 2, yb + 1, { seed: 14, b: 2.6, claws: 0.3 }); for (let x = 2; x < W - 2;) { const w = 22 + Math.floor(hash(x, 1, 6) * 18), ww = Math.min(w, W - 2 - x); dressed(T, x, yC, ww, 7, { b: 3, seed: x }); jointBox(T, x, yC, ww, 7); x += w; }
  for (let x = 2; x < W - 2; x++) T.px(x, yC + 7, Dp[0]);
  // the crane (mast at the left, jib out to the right over the pit)
  K.crane(T, 62, yC, { dir: 1, h: 196, reach: 168, seed: 4, drop: 96 });
  // the rail (its posts at an irregular pitch; one bent out by a blow; a bucket and a cleaver block by the mast)
  const rp = [10, 46, 104, 148, 196, 238, 286]; for (const [i, x] of rp.entries()) { const lean = i === 4 ? 4 : 0; member(T, x, yC, x + lean, yC - 30, 3, Ir, 2.2, {}); T.rect(x - 2, yC - 1, 6, 2, at(Ir, 1)); }
  for (const yy of [yC - 30, yC - 16]) for (let i = 0; i + 1 < rp.length; i++) { const a = rp[i], b = rp[i + 1], la = i === 4 ? 4 : 0, lb = i + 1 === 4 ? 4 : 0, ya = yy + (i === 4 && yy === yC - 30 ? 0 : 0); member(T, a + la * (yC - yy) / 30, ya, b + lb * (yC - yy) / 30, yy, 2, Ir, 2.4, {}); }
  { const bx = 92; for (let y = yC - 14; y < yC; y++) { const q = (y - (yC - 14)) / 14, hw = 6 - q; for (let x = Math.round(bx - hw); x < bx + hw; x++) { const u = (x + 0.5 - bx) / hw; T.px(x, y, (y - (yC - 14)) % 6 === 2 ? at(Ir, 2) : at(Wd, 2 + (u > 0.4 ? 1 : u < -0.5 ? -1 : 0))); } } for (let k = 0; k < 10; k++) T.px(bx - 6 + Math.round(6 * (1 - Math.cos(k / 9 * Math.PI))), yC - 15 - Math.round(4 * Math.sin(k / 9 * Math.PI)), at(Ir, 3)); }
  box(T, 22, yC - 10, 20, 10, Wd, 2.2, {}); T.hline(22, 41, yC - 10, at(Wd, 3)); for (let k = 0; k < 7; k++) T.px(26 + k, yC - 10 - Math.round(k * 0.6), at(Ir, 3)); T.rect(25, yC - 12, 3, 2, at(Wd, 2));
  // claws scored up the coping's face where something once hung on it
  K.clawSet(T, 214, yC + 2, { n: 4, seed: 9 });
  outline(T, {}); return T; }

// 8: THE FRESCO HALL'S FRONT: a loggia of three round arches on piers, the painted beast frieze across its back wall (seen through the arches), a door in it
function frescoFront() { const W = 340, H = 238, T = new Cv(W, H), yb = H - 1, yF = yb - 8, ow = 78, pw = 20, x0 = 14, ys = yF - 142 + ow / 2, yAt = yF - 172;
  const bays = [0, 1, 2].map((i) => x0 + pw + i * (ow + pw) + ow / 2), holes = bays.map((cx) => archHole(cx, ys, ow / 2, yF)), inAny = (x, y) => holes.some((h) => h(x, y));
  // the front wall: dressed lampstone piers and spandrels, an attic of gritstone
  grit(T, x0, yAt, W - x0, yF, { ref: yF, R: FS, R2: FS, b: 2.7, seed: 31, ch: 10, bmin: 18, bmax: 34, mix: 0 });
  grit(T, x0 + 4, yAt - 26, W - x0 - 4, yAt, { ref: yAt, b: 2.8, seed: 32 });
  // the back wall through the arches: a dark gritstone dado, the FRIEZE band, the plaster above; the ceiling beams' ends; the door in the middle bay
  T.clip(inAny, () => { for (let y = yAt; y < yF; y++) for (let x = x0; x < W - x0; x++) T.px(x, y, at(FR, 1 + (pn(x, y, 64, 32, 3) > 0.7 ? -1 : 0)));
    grit(T, x0, yF - 58, W - x0, yF, { ref: yF, b: 1.4, seed: 33, mix: 0, bmin: 16, bmax: 36 });
    K.frieze(T, x0, W - x0, yF - 128, 66, { seed: 23, list: [['elephant', 34, 1, 0.92], ['lion', 104, 0, 0.95], ['camel', 160, 1, 0.9], ['ostrich', 214, 0], ['giraffe', 258, 1, 0.7], ['bear', 300, 0, 0.9]], palms: [66, 236], loss: 0.72 });
    for (let x = x0; x < W - x0; x += 23) { box(T, x, yAt + 2, 8, 9, Wd, 1.6); T.hline(x, x + 7, yAt + 11, Dp[0]); } });
  { const dx = bays[1] - 17, dw = 34, dy = yF - 62; dressed(T, dx - 5, dy - 6, dw + 10, 68, { b: 2.2, seed: 34 }); jointBox(T, dx - 5, dy - 6, dw + 10, 68); T.clip(inAny, () => { for (let y = dy; y < yF; y++) for (let x = dx; x < dx + dw; x++) T.px(x, y, Dp[0]); }); }
  // the shadow of the loggia's roof and its reveals on the inside of each arch, then the arches: voussoirs and imposts, keystones
  for (const [i, cx] of bays.entries()) { const h = holes[i]; T.map(cx - ow / 2, ys - ow / 2, cx + ow / 2, yF, (c, x, y) => { if (!h(x, y)) return 0; const d = y - (ys - ow / 2); return d < 26 ? lit(c, -2) : d < 44 ? lit(c, -1) : !h(x - 4, y) ? lit(c, -1) : 0; });
    opening(T, h, cx - ow / 2, ys - ow / 2, cx + ow / 2, yF, { fill: (x, y, e) => (e === 'soffit' ? Dp[0] : e === 'reveal' ? at(FS, 1.6) : 0) }); arch(T, cx, ys, ow / 2, ow / 2 + 12, { b: 2.9, vw: 10, key: 3, seed: 40 + i }); }
  for (let i = 0; i < 4; i++) impost(T, x0 + i * (ow + pw) - (i ? 0 : 0), ys, pw);
  // the steps of the loggia's floor (in section: two treads), an entablature over the arches, the cornice with dentils, the slate eave
  for (let y = yF; y <= yb; y++) for (let x = x0 - 6; x < W - x0 + 6; x++) { const d = y - yF; T.px(x, y, at(FS, d === 0 || d === 4 ? 3.4 : d < 4 ? 2.4 : 1.8)); } for (let x = x0 - 6; x < W - x0 + 6; x += 27 + (x % 5)) T.vline(x, yF, yb, at(FS, 1));
  for (let x = x0 - 4; x < W - x0 + 4; x++) { T.px(x, yAt - 1, at(FS, 3.4)); T.px(x, yAt, at(FS, 2.6)); T.px(x, yAt + 1, at(FS, 1.4)); }
  for (let x = x0 - 6; x < W - x0 + 6; x++) for (let y = yAt - 34; y < yAt - 26; y++) { const d = y - (yAt - 34); T.px(x, y, d === 0 ? at(FS, 3.6) : d < 3 ? at(FS, 2.6) : (x % 6 < 3 ? at(FS, 2.4) : Dp[0])); }
  slates(T, x0 - 8, W - x0 + 8, yAt - 34, 14, { seed: 8 });
  outline(T, {}); return T; }

// 9: THE SERPENT HOUSE: a squat house of gritstone with a glazed lantern along its roof, three tank windows in arched surrounds (the tanks behind the glass),
// iron grilles over the hot-water pipes at its foot, the stove's iron flue up its gable on brackets with a cowl, a low door at the end
function serpentHouse() { const W = 320, H = 214, T = new Cv(W, H), yb = H - 1, yE = yb - 120, x0 = 30, x1 = 296, yL = yE - 34;
  grit(T, x0, yE, x1, yb, { ref: yb, b: 2.8, seed: 51, damp: 12, rebuilt: 0.1 }); quoins(T, x0, yE, yb, 1, { seed: 5 }); quoins(T, x1, yE, yb, -1, { seed: 6 });
  for (let x = x0; x < x1; x++) { const y = yb - 30; T.px(x, y, at(FS, 3.4)); T.px(x, y + 1, at(FS, 2.4)); T.px(x, y + 2, Dp[0]); }
  // three tank windows (each its own width), round heads of dressed voussoirs, sills; the tanks seen through dull glass
  const tw = [[68, 52, 11], [144, 62, 12], [222, 50, 13]]; for (const [cx, w, sd] of tw) { const hw = w / 2, ys = yb - 96 + hw, top = ys - hw;
    K.tank(T, cx - hw, top - 2, w, yb - 40 - top + 2, { seed: sd, surround: false, low: 6 }); T.clip((x, y) => !archHole(cx, ys, hw, yb)(x, y) && y < ys, () => grit(T, cx - hw - 2, top - 4, cx + hw + 2, ys, { ref: yb, b: 2.8, seed: 51 }));
    arch(T, cx, ys, hw, hw + 9, { b: 2.8, vw: 9, key: 2, seed: sd }); dressed(T, cx - hw - 4, yb - 40, w + 8, 5, { b: 3, seed: sd }); T.hline(cx - hw - 4, cx + hw + 3, yb - 35, Dp[0]);
    for (let x = cx - hw + 6; x < cx + hw - 4; x += 10) { T.vline(x, top + 4, yb - 41, at(Ir, 1)); } }
  // the grilles at the foot (cast iron, a lattice of little squares, dark behind)
  for (const gx of [48, 126, 204, 260]) { for (let y = yb - 20; y < yb - 10; y++) for (let x = gx; x < gx + 18; x++) T.px(x, y, (x - gx) % 3 === 0 || (y - (yb - 20)) % 3 === 0 ? at(Ir, (x - gx) % 3 === 0 ? 2 : 3) : Dp[0]); T.hline(gx - 1, gx + 18, yb - 21, at(FS, 3)); }
  // the low door at the right end with its hood, unlit lantern
  { const dx = 260, dw = 22, dy = yb - 58; T.rect(dx, dy, dw, 58, (x, y) => at(Wd, 1.4 + ((x - dx) % 6 === 5 ? -1 : 0) + (y === dy + 10 || y === dy + 44 ? 1 : 0))); jointBox(T, dx - 3, dy - 3, dw + 6, 61, at(FS, 3)); for (let y = dy - 7; y < dy - 3; y++) T.hline(dx - 6, dx + dw + 5, y, at(St, y === dy - 7 ? 3 : 2)); lantern(T, dx + dw + 8, dy + 2, {}); }
  // eave and roof: a slate pitch seen at its edge, then the LANTERN: a glazed clerestory of dark panes between iron glazing bars, its own little slate roof
  slates(T, x0 - 6, x1 + 6, yE, 18, { seed: 5 });
  for (let y = yL; y < yE - 18; y++) for (let x = 80; x < 252; x++) { const gx = (x - 80) % 12, gy = (y - yL) % 8; T.px(x, y, gx === 0 ? at(Ir, 2) : gx === 11 ? at(Ir, 1) : gy === 0 ? at(Ir, 3) : at(Gl, 1 + ((x + (y - yL) * 2) % 37 < 3 ? 1 : 0) + (y < yL + 4 ? -0.6 : 0))); }
  for (let x = 74; x < 258; x++) { T.px(x, yL - 1, at(Ir, 3)); T.px(x, yL - 2, at(Ir, 2)); } for (let y = yL - 12; y < yL - 2; y++) { const q = (y - (yL - 12)) / 10; for (let x = Math.round(80 - q * 8); x < Math.round(252 + q * 8); x++) T.px(x, y, at(St, y === yL - 12 ? 3 : 2 - ((x + y) % 11 === 0 ? 1 : 0))); }
  // the flue: a cast-iron pipe up the left gable on brackets, past the eave, a cowl (a cold stove: no smoke)
  { const fx = 16; for (let y = yL - 30; y < yb - 50; y++) for (let i = 0; i < 6; i++) T.px(fx + i, y, at(Ir, 2 + (i === 4 ? 1 : i === 0 ? -1 : 0) + ((y - yL) % 26 === 0 ? 1 : 0))); for (const by of [yE + 10, yE + 50]) { T.hline(fx + 6, x0 - 1, by, at(Ir, 2)); T.hline(fx + 6, x0 - 1, by + 1, at(Ir, 1)); }
    for (let i = 0; i < 6; i++) { T.px(fx + i, yb - 50, at(Ir, 1)); } member(T, fx + 3, yb - 50, fx + 16, yb - 36, 6, Ir, 2, {}); T.rect(fx - 3, yL - 36, 12, 3, at(Ir, 3)); T.rect(fx - 1, yL - 33, 8, 3, at(Ir, 1)); T.rect(fx + 1, yL - 39, 4, 3, at(Ir, 2)); }
  outline(T, {}); return T; }

export const ITEMS = [
  { k: 'mnb_wagon_shed', title: 'the wagon shed: a beast wagon under a slate roof, a second behind, tack on the back wall', paint: wagonShed },
  { k: 'mnb_feeding_crane', title: 'the feeding crane on the pit coping, its meat basket out over the pit', paint: feedingCrane },
  { k: 'mnb_fresco_front', title: 'the fresco hall front: a loggia of three arches, the painted beast frieze inside', paint: frescoFront },
  { k: 'mnb_serpent_house', title: 'the serpent house: tank windows, a glazed lantern roof, the stove flue', paint: serpentHouse },
];
