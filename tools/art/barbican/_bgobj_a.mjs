// Barbican bgobj, part A: the gate-works' big stone faces: the gatehouse's inner face, the square guard tower, the drum tower's inner face,
// the two-storey guardhouse, the toll booth and the winch-house front. Flat side-on, moon upper right.
import { mk, St, Dp, Ir, Wd, Bk, Ea, Fl, Gd, Sk, Cp, at, hash, lit, ash, ashPoly, ashColor, string, plinth, soot, rust, merlons, corbels, machHead, slit, crossSlit, win, doorway, passage, portcullis, chain, wheel, ratchet, pawl, band, bracket, lantern, planks, post, beam, hipRoof, gable, slateColor, chimney, cinders, pole, streamer, ball, Img, vnoise } from './_bgobj_kit.mjs';

const clipTo = (T, src, x0, y0, inside) => { for (let y = 0; y < src.h; y++) for (let x = 0; x < src.w; x++) { const c = src.d[y * src.w + x]; if ((c >>> 24) && inside(x0 + x, y0 + y)) T.px(x0 + x, y0 + y, c); } };
// a pennant on a short pole, flying left
const flag = (T, x, ytop, len = 14, o = {}) => { pole(T, x, ytop, ytop + 52, 2); ball(T, x, ytop - 1, 2, Ir, 3.4); streamer(T, x, ytop + 3, len, 9, -1, o); };
// the slit rows of a wall: [cx, bottom y, kind]
const slits = (T, list, o = {}) => { for (const [cx, yb, k] of list) { if (k === 'x') crossSlit(T, cx, yb, 34, o); else slit(T, cx, yb, 32, { lit: k === 'lit', ...o }); soot(T, cx, yb + 2, 10, 26, 1.1); } };

// 1: the gatehouse, inner face: a vaulted passage 79 x 108 with the portcullis raised (its teeth hang at the crown), a slot above, two slab towers to 220
export const gatehouse = () => mk(420, 330, (T, W, H) => { const cx = 210, yb = H - 6, PW = 79, PH = 108, tw = 82, cw = 148, tx0 = cx - cw / 2 - tw, tx1 = cx + cw / 2 + tw;
  const topT = yb - 190, topC = yb - 140;
  // the towers, with a batter: wider at the foot
  for (const [a, b, soots] of [[tx0, tx0 + tw, [[tx0 + 24, yb - 168, 12, 40], [tx0 + 58, yb - 120, 10, 30]]], [cx + cw / 2, tx1, [[cx + cw / 2 + 30, yb - 168, 12, 40], [cx + cw / 2 + 56, yb - 54, 10, 30]]]]) {
    ashPoly(T, [[a - 5, yb], [a, yb - 44], [a, topT + 9], [b, topT + 9], [b, yb - 44], [b + 5, yb]], { x0: a - 5, x1: b + 5, yb, seed: a % 7 + 2, soot: soots, base: 2.9 }); }
  ash(T, cx - cw / 2, topC + 9, cx + cw / 2, yb, { yb, seed: 3, base: 3.1, soot: [[cx - 54, topC + 12, 10, 30], [cx + 54, topC + 12, 10, 30]] });
  for (const [a, b, ybase] of [[tx0 - 2, tx0 + tw + 2, topT], [cx + cw / 2 - 2, tx1 + 2, topT], [cx - cw / 2 + tw / 2 - 40, cx + cw / 2 - 0, topC]]) {}
  machHead(T, tx0 + 2, tx0 + tw - 2, topT, { off: 3 }); machHead(T, cx + cw / 2 + 2, tx1 - 2, topT, { off: 3 }); machHead(T, cx - cw / 2, cx + cw / 2, topC, { off: 8, moff: 4 });
  plinth(T, tx0 - 7, tx0 + tw, yb, 9); plinth(T, cx + cw / 2, tx1 + 7, yb, 9); plinth(T, cx - cw / 2, cx + cw / 2, yb, 9);
  string(T, tx0 - 2, tx0 + tw + 2, yb - 112, 4); string(T, cx + cw / 2 - 2, tx1 + 2, yb - 112, 4); string(T, cx - cw / 2, cx + cw / 2, yb - 128, 4);
  slits(T, [[tx0 + 24, yb - 138, 'x'], [tx0 + 58, yb - 86, 'a'], [tx0 + 24, yb - 40, 'a'], [cx + cw / 2 + 30, yb - 138, 'a'], [cx + cw / 2 + 58, yb - 86, 'x'], [cx + cw / 2 + 58, yb - 40, 'a'], [cx - 52, yb - 100, 'a'], [cx + 52, yb - 100, 'a']]);
  win(T, tx1 - 52, yb - 165, 20, 28, { lit: true, bars: false, glaze: true });
  // the passage: vault in shadow, a far mouth lit by dusk, ribs
  const hw = PW / 2, spring = PH - hw; passage(T, cx, yb, PW, PH, { ring: 11, far: { h: 74, w: 42 }, depth: 1 });
  const inside = (x, y) => { const dy = yb - spring - y, e = dy <= 0 ? hw : (dy >= hw ? -1 : Math.sqrt(hw * hw - dy * dy)); return e > 0 && Math.abs(x + 0.5 - cx) < e - 1; };
  // vault ribs: arcs painted across the dark, every 40
  for (const [yy, d] of [[yb - PH + 18, 1.3], [yb - PH + 2, 1.1]]) for (let x = cx - hw + 2; x < cx + hw - 2; x++) { if (inside(x, yy + 1)) T.px(x, yy, at(Dp, 2.4 + (x > cx ? 0.5 : -0.2))); }
  // far end: a dusk-lit floor and a faint far wall
  for (let y = yb - 8; y < yb; y++) for (let x = cx - hw + 3; x < cx + hw - 3; x++) T.px(x, y, at(Ea, 1.4 + (y - yb + 8) / 8 * 1.1 + (x > cx ? 0.2 : 0)));
  // the grid, raised: only its lowest rows and teeth hang into the crown
  const G = new Img(PW, 120); portcullis(G, 0, 0, PW, 120, { rust: true }); clipTo(T, G, cx - hw, yb - PH + 28 - 120 + 14, (x, y) => inside(x, y) && y < yb - PH + 28 && y > yb - PH + 1 + 0);
  // the slot above the arch, with its chain eyes
  for (let y = yb - PH - 22; y < yb - PH - 8; y++) for (let x = cx - 6; x < cx + 6; x++) T.px(x, y, x < cx - 4 ? Dp[1] : x > cx + 4 ? Dp[3] : Dp[0]);
  for (const sx of [cx - 20, cx + 20]) { band(T, sx - 6, yb - PH - 18, sx + 6, yb - PH - 14, { rivets: 5 }); T.px(sx, yb - PH - 12, at(Ir, 3.5)); chain(T, sx, yb - PH - 12, yb - PH - 4); }
  soot(T, cx, yb - PH - 8, 12, 30, 1.0); rust(T, cx - 30, yb - PH - 10, 22, 2);
  // a torch bracket either side of the arch (unlit holders)
  for (const s of [-1, 1]) { const bx = cx + s * (hw + 22); bracket(T, bx, yb - 82, 8, 6, s); band(T, bx + s * 8 - 3, yb - 90, bx + s * 8 + 3, yb - 82, {}); }
  // pennants on the tower tops
  flag(T, tx0 + 46, topT - 64 - 16, 20, { ph: 0.3 }); flag(T, tx1 - 40, topT - 64 - 16, 20, { ph: 1.2 }); });

// 2: the square guard tower, 3 storeys of slits, a lit guard-room pane, a corbelled head, a doorway at the foot
export const guardTower = () => mk(220, 300, (T, W, H) => { const cx = 110, yb = H - 6, tw = 106, x0 = cx - tw / 2, x1 = cx + tw / 2, top = yb - 196;
  ashPoly(T, [[x0 - 5, yb], [x0, yb - 38], [x0, top + 9], [x1, top + 9], [x1, yb - 38], [x1 + 5, yb]], { x0: x0 - 5, x1: x1 + 5, yb, seed: 6, base: 2.9, soot: [[x0 + 20, yb - 135, 12, 44], [x1 - 22, yb - 90, 10, 40], [cx, yb - 190, 10, 30]] });
  plinth(T, x0 - 8, x1 + 8, yb, 9); machHead(T, x0 + 1, x1 - 1, top, { off: 5 });
  string(T, x0 - 1, x1 + 1, yb - 130, 4);
  doorway(T, cx, yb - 9 + 9, { w: 42, h: 72, head: 'round', jamb: 7, stoop: true });
  slits(T, [[x0 + 18, yb - 96, 'a'], [x1 - 18, yb - 96, 'a'], [cx, yb - 142, 'x'], [x0 + 18, yb - 142, 'a'], [x1 - 18, yb - 142, 'a']]);
  win(T, cx - 11, yb - 122, 22, 30, { lit: true, bars: false, glaze: true });
  // iron ring and a hooked bracket for a brazier, left unlit
  bracket(T, x0 + 3, yb - 90 - 4, 0, 0, 1); flag(T, x1 - 14, top - 62 - 6, 18, { ph: 0.6 }); });

// 3: the drum tower, inner face: a cylinder in value bands, a door with a hooded head, stair-slits climbing with the stair inside, a corbelled crown
export const drumTowerInner = () => mk(200, 300, (T, W, H) => { const cx = 100, yb = H - 6, r = 66, top = yb - 190, cyl = { cx, r };
  ashPoly(T, [[cx - r - 5, yb], [cx - r, yb - 36], [cx - r, top + 9], [cx + r, top + 9], [cx + r, yb - 36], [cx + r + 5, yb]], { cyl: { cx, r: r + 2 }, yb, seed: 9, base: 2.9, ch: 11, bw: 34, soot: [[cx - 20, yb - 138, 12, 40], [cx + 24, yb - 120, 10, 42]] });
  // the corbelled crown projects past the drum on each side
  machHead(T, cx - r - 4, cx + r + 4, top, { off: 2, moff: 1 });
  string(T, cx - r - 1, cx + r + 1, yb - 92, 4); plinth(T, cx - r - 9, cx + r + 9, yb, 9);
  doorway(T, cx - 10, yb, { w: 42, h: 72, head: 'seg', jamb: 7, stoop: true });
  // stair-slits: one per flight, each a step higher and further right, climbing with the stair inside
  for (let k = 0; k < 5; k++) slit(T, cx - 40 + k * 20, yb - 100 - k * 13, 22, { nw: 10, sw: 5 });
  flag(T, cx + 40, top - 58 - 6, 16, { ph: 0.9 }); });

// 4: the two-storey guardhouse: stone ground storey (88) with a doorway and a barred window, a pale-oak plank upper storey (84), a hip roof
export const guardhouse = () => mk(260, 270, (T, W, H) => { const cx = 130, yb = H - 6, w = 188, x0 = cx - w / 2, x1 = cx + w / 2, s1 = yb - 90, s2 = s1 - 86;
  ash(T, x0, s1, x1, yb, { yb, seed: 4, base: 2.9, soot: [[x0 + 24, s1 + 8, 10, 40]] }); plinth(T, x0 - 3, x1 + 3, yb, 8);
  string(T, x0 - 4, x1 + 4, s1 - 2, 5);
  // upper storey: timber, a rail, posts at the corners and four bays
  planks(T, x0 + 2, s2, x1 - 2, s1 - 2, { pw: 9, seed: 6, base: 3 }); for (const px of [x0 + 2, cx - 24, cx + 38, x1 - 8]) post(T, px, s2, s1 - 2, 6, { base: 3.4 }); beam(T, x0 - 1, s2 - 3, x1 + 1, 6, { base: 3.4 }); beam(T, x0 + 2, s1 - 8, x1 - 2, 5, { base: 3.2 });
  doorway(T, x0 + 54, yb, { w: 42, h: 72, head: 'flat', jamb: 7 });
  win(T, cx + 22, yb - 74, 22, 32, { bars: true }); win(T, x1 - 40, yb - 74, 22, 32, { bars: true, lit: true });
  win(T, cx - 28, s2 + 22, 22, 30, { bars: true }); win(T, cx + 6, s2 + 22, 22, 30, { lit: true, bars: true }); win(T, cx + 44, s2 + 22, 22, 30, { bars: true, glaze: true });
  hipRoof(T, x0 - 4, x1 + 4, s2 - 3, 40, 40, {}); chimney(T, x1 - 56, s2 - 56, s2 - 30, 15); soot(T, x1 - 50, s2 - 40, 8, 20, 0.9);
  lantern(T, x0 + 28 + 0, yb - 100 + 0, {}); bracket(T, x0 + 20, yb - 106, 12, 8, 1); });

// 5: the toll booth: a roofed timber booth 86 wide, eave at 94, a window 44 wide over a counter at 36, a lit lantern on a bracket, the tally rack
export const tollBooth = () => mk(220, 190, (T, W, H) => { const cx = 110, yb = H - 6, w = 86, x0 = cx - w / 2 - 6, x1 = x0 + w, eave = yb - 94;
  cinders(T, x0 - 30, x1 + 36, yb, 5);
  for (const px of [x0 + 2, x1 - 8]) post(T, px, eave, yb - 3, 7, { base: 3.4 }); planks(T, x0 + 9, eave + 4, x1 - 8, yb - 36, { pw: 9, seed: 8 }); planks(T, x0 + 9, yb - 34, x1 - 8, yb - 3, { pw: 9, seed: 12, base: 2.8 });
  // the window: a 44 wide opening above the counter, the guard's shape inside is dark, with a shutter hung up
  for (let y = yb - 78; y < yb - 36; y++) for (let x = x0 + 14; x < x1 - 14; x++) T.px(x, y, at(Dp, 0.8 + (y - yb + 78) / 40 * 0.8 + (x > x1 - 18 ? 0.6 : 0)));
  beam(T, x0 + 12, yb - 82, x1 - 12, 5, { base: 3.4 }); beam(T, x0 - 4, yb - 40, x1 + 8, 6, { base: 3.6 }); for (let x = x0 - 4; x < x1 + 8; x++) T.px(x, yb - 34, at(Wd, 1));
  for (let k = 0; k < 4; k++) for (let y = yb - 78; y < yb - 42; y++) T.px(x0 + 14 + k * 10 + 5, y, at(Ir, 1.8));
  lantern(T, x0 + 26, yb - 48, {});
  // a low pitched roof: a hip with overhanging eave and the pale slats under
  hipRoof(T, x0 - 4, x1 + 4, eave + 3, 34, 26, {}); for (let x = x0 - 6; x < x1 + 6; x++) for (let y = eave + 3; y < eave + 7; y++) T.px(x, y, at(Wd, y === eave + 3 ? 4.4 : y === eave + 6 ? 0.8 : 2.6));
  lantern(T, x1 + 14, eave + 22, {}); for (let y = eave + 6; y < eave + 14; y++) T.px(x1 + 14, y, at(Ir, 2)); bracket(T, x1 + 2, eave + 12, 12, 3, 1);
  // tally rack: a post with notched staves on the right, and a toll chest bench
  post(T, x1 + 20, yb - 56, yb, 5); for (let k = 0; k < 5; k++) { beam(T, x1 + 14, yb - 52 + k * 8, x1 + 36, 3, { base: 2.4 }); for (let i = 0; i < 4; i++) T.px(x1 + 18 + i * 5, yb - 52 + k * 8 + 1, at(Wd, 0.6)); } });

// 6: the winch-house front: a stone ground storey with a doorway and a chain slot, the upper drum room opens in a great arched window onto the drum, ratchet and pawl
export const winchHouse = () => mk(300, 290, (T, W, H) => { const cx = 150, yb = H - 6, w = 210, x0 = cx - w / 2, x1 = cx + w / 2, s1 = yb - 94, s2 = s1 - 92;
  ash(T, x0, s1, x1, yb, { yb, seed: 21, base: 2.8, soot: [[cx - 62, s1 + 5, 10, 50], [x1 - 40, s1 + 5, 12, 40]] }); plinth(T, x0 - 3, x1 + 3, yb, 8); string(T, x0 - 4, x1 + 4, s1 - 3, 5);
  ash(T, x0 + 3, s2, x1 - 3, s1 - 3, { yb: s1 - 3, seed: 22, base: 3.0, ch: 11, bw: 30, soot: [[cx - 62, s2 + 40, 10, 30]] });
  // the great window: a round-headed opening 76 wide holding the drum, lit warm from inside
  const wx0 = cx - 44, wx1 = cx + 44, wy0 = s2 + 10, wy1 = s1 - 12, wr = 44;
  for (let y = wy0 - 10; y < wy1 + 6; y++) for (let x = wx0 - 8; x < wx1 + 8; x++) { const dxx = x + 0.5 - cx, cyy = wy0 + wr, dyy = cyy - (y + 0.5); const inO = dxx * dxx + (y < cyy ? dyy * dyy : 0) <= wr * wr && y >= wy0 && y < wy1;
    if (inO) { const q = (y - wy0) / (wy1 - wy0); T.px(x, y, at(Gd, 0.3 + q * 1.5 - (Math.abs(dxx) > 30 ? 0.5 : 0))); continue; }
    const ro = Math.hypot(dxx, y < cyy ? dyy : 0); if (ro <= wr + 8 && (y < wy1 + 4)) { const ang = Math.atan2(Math.max(dyy, 0), dxx), seam = Math.abs(ang * 7 / Math.PI - Math.round(ang * 7 / Math.PI)) < 0.07;
      T.px(x, y, at(St, 3.3 + (seam ? -1.8 : 0) + (dxx > 14 ? 0.6 : dxx < -14 ? -0.5 : 0) + (ro < wr + 1.5 ? -1.1 : 0))); } }
  // inside: the drum (a timber barrel 46 across) with 4 chain turns, the ratchet at its end, a crank with a spoked wheel
  const dcy = wy1 - 30; for (let y = dcy - 22; y <= dcy + 22; y++) for (let x = cx - 28; x <= cx + 14; x++) { const lx = x - (cx - 28); let t = 2.4 + (Math.floor((y - dcy + 22) / 6) % 2 ? -0.1 : 0.2) + (lx > 40 ? 0.8 : lx < 3 ? -0.9 : 0); if ((y - dcy + 22) % 11 === 0) t = 0.8; T.px(x, y, at(Wd, t - 0.7)); }
  for (const dy of [-16, -6, 4, 14]) for (let x = cx - 26; x <= cx + 12; x++) for (let j = 0; j < 4; j++) T.px(x, dcy + dy + j, at(Ir, 1.4 + (j === 0 ? 1.4 : 0) + (x % 7 < 3 ? 0.7 : 0)));
  band(T, cx - 38, dcy - 2, cx - 28, dcy + 2, {}); band(T, cx - 40, dcy + 2, cx - 36, dcy + 12, {}); ratchet(T, cx + 26, dcy, 12, 12); pawl(T, cx + 17, dcy - 22, cx + 27, dcy - 14);
  // the chain leaves the drum's foot through a slot in the sill and drops down the wall into the floor
  for (let y = s1 - 12; y < s1 - 2; y++) for (let x = cx - 8; x < cx + 8; x++) T.px(x, y, at(Dp, 0.4)); chain(T, cx, s1 - 8, yb - 12); rust(T, cx + 4, s1 + 4, 20, 2);
  doorway(T, x0 + 48, yb, { w: 42, h: 72, head: 'flat', jamb: 7 }); slit(T, x1 - 44, s1 - 28, 32, {}); slit(T, x1 - 44, yb - 22, 30, {}); slit(T, x0 + 26, s2 + 52, 32, {});
  // the roof: a hip over the drum room with a lifting beam projecting at the gable (the hoist)
  hipRoof(T, x0 - 3, x1 + 3, s2 - 2, 46, 70, {}); chimney(T, x1 - 50, s2 - 52, s2 - 20, 15); });

export const A = [
  { k: 'gatehouse_inner', title: 'Gatehouse inner face: the vaulted passage 79 x 108 with the portcullis raised, towers to 220', paint: gatehouse },
  { k: 'guard_tower_square', title: 'Square guard tower with slit rows, a lit pane and a hooded doorway', paint: guardTower },
  { k: 'drum_tower_inner', title: 'Drum tower inner face with a hooded door and stair-slits', paint: drumTowerInner },
  { k: 'guardhouse_two_storey', title: 'Two-storey guardhouse: stone below, oak above, hip roof, door and barred windows', paint: guardhouse },
  { k: 'tollbooth', title: 'Roofed timber toll booth with counter window, lantern and tally rack', paint: tollBooth },
  { k: 'winch_house_front', title: 'Winch-house front: great drum window with drum, ratchet and chain, a plain doorway', paint: winchHouse },
];
