// The Oubliette: LARGE showpieces, part C (the top-up to nine). Four working machines of the pit-prison, each a different silhouette
// from the five of parts A and B and from each other. Light from the upper right; painted at true value (the rooms are dark).
//  lg_oubliette_mouth   158x124  the bottle-neck mouth of the oubliette: a round kerb collar stepping in course by course, its round
//                                grate thrown up on the back hinge (padlock hanging open), a swan-neck iron davit with a gin wheel,
//                                a spur-geared crab winch on the davit post (crank at the belt), and the lowering cradle on its chain
//  lg_drowning_cistern  208x112  the drowning cistern: a lead-lined stone tank chest-deep to him, the conduit standpipe with its cock
//                                pouring in, an iron ladder hooked over the rim, a depth gauge cut with tally marks, the lever pump a
//                                prisoner must work to keep his head above water (spout to a floor gutter and grate), and the gaol's
//                                alarm bell on a post with its bell lever and pull chain hanging within reach (the castle's device)
//  lg_cage_tripod       144x204  a gibbet cage over its marked flag in the pit-bottom: an oak tripod with an iron head, a gin wheel,
//                                the chain fall made off on a hook cleat and heaped, a pelican trip-hook with its trip cord belayed on
//                                the near leg, and the empty body-shaped cage of riveted flat bar, its door swung open
//  lg_labour_crank      124x96   the hard-labour crank: a riveted iron drum full of sand on a cast standard and a stone footing, the
//                                crank a man turns all day, the warder's brake screw on its yoke, the turn counter with its dial, a
//                                pail of sand, and the slate of the day's count on its post
import { Img, Shape, render, idx, hash, block, E, I, St, DP, Wd, Mo, Bn, Ru, Rg, Ea, MS, WA, BR, Dt, Lt, box, cyl, flat, ball, ringI, rod, over, done, ashlar, strap, rivets, rustD, glint, wet, moss, padlock, postV, beamH, oak, bigBell, chainV, chainS, links, hookJ, hollow, straw,
  hl, vl, rc, line, walk, incise, blob, hewn, rock, drumCourse, gear, ginWheel, flatBar, rv, thread, splash, slab, foot, LEAD, LIME, ROCK, HL } from './_extras_kit.mjs';

// ================================================================ the oubliette's mouth
function oublietteMouth() {
  const w = 156, h = 124, img = new Img(w, h), FY = 122, CX = 84, CT = FY - 33; // CT: the top of the coping
  // -- the davit: a forged swan neck on a square post, braced, set in a socket stone
  const PX = 136, AC = 123, AR = 18, AY = 37, NY = AY - AR, d = new Shape(w, h);
  d.rect(PX, AY, 5, FY - 8 - AY, 1); d.ring(AC, AY, AR - 5, AR, 1, -Math.PI / 2, 0); d.rect(96, NY, AC - 96 + 1, 5, 1);
  d.poly([[96, NY], [91, NY + 1], [89, NY + 5], [92, NY + 7], [96, NY + 5]], 1);                              // the drooping head
  render(img, d, { 1: box(I, 3, { hi: 2 }) });
  for (let y = AY + 6; y < FY - 10; y += 10) rv(img, PX + 2, y);
  flatBar(img, PX, 74, 111, NY + 5, 3, 3); rv(img, 113, NY + 6); rv(img, PX - 1, 72);                       // the brace into the neck
  ringI(img, 92, NY + 8, 0.8, 2.4, I, 3);                                                                     // the eye under the head
  // -- the gin wheel; the load fall drops from its near side over the middle of the mouth
  const SX = 90, SY = NY + 17, SR = 6;
  ginWheel(img, SX, SY, SR, NY + 9);
  // -- the crab winch on the post: a cast cheek bolted to it, the great wheel with the chain barrel on its shaft, the pinion and crank, a pawl
  const GX = 122, GYc = FY - 44;
  { const s = new Shape(w, h); s.poly([[PX + 1, GYc - 15], [PX + 1, GYc + 15], [GX - 3, GYc + 8], [GX - 7, GYc], [GX - 3, GYc - 8]], 1); render(img, s, { 1: box(I, 1, { hi: 2 }) }); }
  for (const [x, y] of [[PX - 1, GYc - 12], [PX - 1, GYc + 11]]) rv(img, x, y);
  gear(img, GX, GYc, 10, 14, { sp: 4, rim: 2, b: 3 });
  ringI(img, GX, GYc, 0, 6.2, I, 1); ringI(img, GX, GYc, 3.6, 6.2, I, 2);                                    // the chain barrel: its flange and the coil
  for (let k = 0; k < 12; k++) { const a = k / 12 * Math.PI * 2, x = Math.round(GX + Math.cos(a) * 4.8), y = Math.round(GYc + Math.sin(a) * 4.8); img.px(x, y, k % 2 ? I[4] : I[3]); }
  ringI(img, GX, GYc, 0, 2, I, 3); img.px(GX, GYc, I[0]);
  gear(img, PX + 2, GYc - 8, 4, 8, { sp: 0, rim: 2, hub: 1.6 });
  rod(img, PX + 2, GYc - 8, PX + 8, GYc + 5, I, 3, 3);                                                         // the crank arm
  { const s = new Shape(w, h); s.rect(PX + 6, GYc + 3, 6, 6, 1); render(img, s, { 1: { R: Wd, b: 3, mode: 'ball' } }); }   // its oak grip, end-on
  ringI(img, GX - 11, GYc - 10, 0, 1.6, I, 4); rod(img, GX - 11, GYc - 10, GX - 7, GYc - 8, I, 4, 2);            // the pawl in a tooth
  chainS(img, SX + SR, SY, GX - 5, GYc - 3, I, 1);                                                            // the hauling chain down to the barrel
  // -- the round kerb collar: three courses stepping in to the neck, then a heavy coping (iron cramps over its joints)
  drumCourse(img, CX, FY - 9, 44, 9, { b: 3, n: 7, off: 0, seed: 1 });
  drumCourse(img, CX, FY - 18, 39, 9, { b: 3, n: 7, off: 0.5, seed: 2 });
  drumCourse(img, CX, FY - 27, 34, 9, { b: 3, n: 6, off: 0, seed: 3 });
  const cj = drumCourse(img, CX, CT, 39, 6, { b: 4, n: 5, off: 0.5, seed: 4 });
  for (let x = CX - 38; x < CX + 38; x++) { img.px(x, CT + 5, St[1]); img.px(x, CT + 4, St[2]); }
  for (const x of cj) { block(img, x - 2, CT + 1, 5, 2, I, 2, { hi: 1 }); img.px(x - 2, CT + 1, I[1]); img.px(x + 2, CT + 1, I[1]); }
  incise(img, [[96, CT + 8, 96, CT + 13], [98, CT + 8, 98, CT + 13], [100, CT + 8, 100, CT + 13], [102, CT + 8, 102, CT + 13], [94, CT + 13, 104, CT + 8]], { c: St[5], s: St[1] });   // a count of days on the neck
  slab(img, PX - 6, FY - 8, 18, 8, 3); block(img, PX - 1, FY - 12, 7, 4, I, 3); rv(img, PX, FY - 11);      // the davit's socket stone and collar
  for (const [x, y, l] of [[56, CT + 6, 7], [70, FY - 26, 6], [108, FY - 17, 5], [116, CT + 6, 9], [52, FY - 17, 5], [98, FY - 8, 5]]) wet(img, x, y, l, St, 1);
  moss(img, CX + 30, FY - 18, 8, 7, 2); moss(img, CX - 36, CT, 6, 2, 2); moss(img, CX + 36, FY - 9, 6, 4, 2);
  // -- the round grate, lifted off its seat and stood against the kerb: a ring of flat bar, a riveted lattice, two lifting eyes, the hasp tongue
  const GR = 24, GCX = 30, GCY = FY - GR, g = new Shape(w, h);
  g.ring(GCX, GCY, GR - 3, GR, 1);
  for (let x = GCX - 17; x <= GCX + 15; x += 8) for (let y = GCY - GR; y < GCY + GR; y++) if (Math.hypot(x + 1 - GCX, y + 0.5 - GCY) < GR - 2) { g.set(x, y, 2); g.set(x + 1, y, 2); }
  for (let y = GCY - 17; y <= GCY + 15; y += 8) for (let x = GCX - GR; x < GCX + GR; x++) if (Math.hypot(x + 0.5 - GCX, y + 1 - GCY) < GR - 2) { g.set(x, y, 3); g.set(x, y + 1, 3); }
  for (const ex of [GCX - 9, GCX + 9]) { g.ring(ex, GCY - GR + 0.5, 1.2, 3.2, 4); }                           // lifting eyes for the davit's hook
  g.rect(GCX + GR - 1, GCY - 3, 6, 5, 4);                                                                      // the hasp tongue
  render(img, g, { 1: box(I, 3, { hi: 1 }), 2: box(I, 2, { hi: 1 }), 3: box(I, 3, { hi: 1 }), 4: box(I, 3, { hi: 1 }) });
  for (let x = GCX - 17; x <= GCX + 15; x += 8) for (let y = GCY - 17; y <= GCY + 15; y += 8) if (Math.hypot(x + 1 - GCX, y + 1 - GCY) < GR - 3) rv(img, x + 1, y);
  for (let a = -2.4; a < 0.2; a += 0.04) over(img, Math.round(GCX + Math.cos(a) * (GR - 0.6)), Math.round(GCY + Math.sin(a) * (GR - 0.6)), I[5]);  // the lit rim
  img.px(GCX + GR + 2, GCY - 1, I[0]); img.px(GCX + GR + 2, GCY, I[0]);                                       // the slot in the hasp
  rustD(img, [[GCX - 20, GCY + 6, 2, 3], [GCX + 9, GCY - 20, 3, 2], [GCX - 4, GCY + 18, 3, 2]]);
  // the padlock, open, lying on the coping where the gaoler set it down
  padlock(img, 52, CT - 8, 7, 8); img.px(58, CT - 7, 0);
  // -- the lowering cradle, hung over the mouth on the load fall
  const RX = SX - SR, RY = CT - 32;
  chainV(img, RX, SY, RY - 3, I);
  { const s = new Shape(w, h); s.ring(RX, RY, 1.2, 3.2, 1); s.ring(RX, RY + 13, 9, 11, 2, -Math.PI, 0); s.rect(RX - 11, RY + 13, 2, 9, 2); s.rect(RX + 9, RY + 13, 2, 9, 2);
    s.rect(RX - 13, RY + 22, 26, 3, 3); render(img, s, { 1: box(I, 3, { hi: 1 }), 2: box(I, 3, { hi: 1 }), 3: box(Wd, 3) });
    for (let x = RX - 12; x < RX + 13; x += 6) img.px(x, RY + 23, Wd[1]); rv(img, RX - 11, RY + 23); rv(img, RX + 9, RY + 23); rv(img, RX - 1, RY + 3);
    chainV(img, RX - 9, RY + 25, RY + 29, I); chainV(img, RX + 9, RY + 25, RY + 29, I); block(img, RX - 11, RY + 29, 23, 2, Wd, 3, { hi: 1 }); }
  foot(img, 4, 150, FY); foot(img, 4, 150, FY - 1);
  return done(img);
}

// ================================================================ the drowning cistern
function drowningCistern() {
  const w = 208, h = 112, img = new Img(w, h), FY = 110, T0 = 22, T1 = 140, TR = FY - 42; // the tank: x T0..T1, rim top TR (chest high to him)
  // -- the alarm bell's post (oak on a stone pad, iron cap), its long bracket arm and stay, the bell, the bell lever and the pull chain
  slab(img, 2, FY - 6, 18, 6, 3);
  postV(img, 7, 12, 8, FY - 6 - 12, Wd, 3, { grain: (i, j) => (hash(i >> 1, j >> 3, 7) > 0.8 ? -1 : 0) }); block(img, 6, 10, 10, 4, I, 3); rv(img, 8, 11);
  for (const y of [40, 70]) { block(img, 6, y, 10, 3, I, 2, { hi: 1 }); rv(img, 8, y + 1); }
  block(img, 14, 15, 42, 3, I, 3, { hi: 1 }); flatBar(img, 15, 38, 40, 17, 2, 2); rv(img, 16, 16); rv(img, 52, 16);
  const BX = 47, BY = 21;                                                                                      // the bell hangs from a yoke under the arm's end
  block(img, BX - 3, 18, 7, 3, I, 3, { hi: 1 }); ringI(img, BX, 19, 0, 1.4, I, 5);
  bigBell(img, BX, BY, 14, 7, BR, { b: 3 }); for (let y = BY + 14; y < BY + 17; y++) { img.px(BX, y, I[3]); img.px(BX + 1, y, I[2]); }  // the clapper's ball under the lip
  rod(img, BX + 1, 19, BX + 9, 15, I, 3, 2); ringI(img, BX + 10, 15, 0.6, 1.8, I, 4);                          // the bell lever
  chainV(img, BX + 10, 17, TR - 14, I); block(img, BX + 5, TR - 14, 11, 3, Wd, 3, { hi: 1 }); img.px(BX + 10, TR - 14, I[4]);  // the pull and its T-handle
  // -- the tank: dressed stone courses, quoins, a lead-lined coping, iron ties with S-plates
  ashlar(img, T0, TR + 5, T1 - T0, FY - TR - 5, { R: St, b: 3, ch: 9, bw: 24, seed: 61 });
  for (let y = TR + 5; y < FY; y++) { img.px(T0, y, St[1]); img.px(T1 - 1, y, St[5]); img.px(T1 - 2, y, St[4]); }
  slab(img, T0 - 3, TR, T1 - T0 + 6, 5, 4);
  for (let x = T0 - 2; x < T1 + 2; x++) { img.px(x, TR - 1, LEAD[2]); img.px(x, TR - 2, LEAD[1]); } for (let x = T0 + 6; x < T1 - 4; x += 19) img.px(x, TR - 2, LEAD[4]);  // the lead lining lapped over the rim
  for (const x of [T0 + 2, T1 - 6]) { block(img, x, TR + 6, 4, FY - TR - 10, I, 2, { hi: 1 }); for (let y = TR + 9; y < FY - 6; y += 11) rv(img, x + 1, y); }
  // where the water stands inside, the stone sweats: a darker band below a broken lime tide line
  for (let y = TR + 18; y < FY - 1; y++) for (let x = T0 + 1; x < T1 - 2; x++) { const c = img.get(x, y), k = St.indexOf(c); if (k > 1 && hash(x >> 2, y >> 2, 17) > 0.25) img.px(x, y, St[k - 1]); }
  for (let x = T0 + 2; x < T1 - 3; x++) if (hash(x >> 2, 3, 19) > 0.3) { img.px(x, TR + 17, LIME[(x >> 1) % 3 ? 1 : 2]); if (hash(x >> 1, 4, 19) > 0.7) img.px(x, TR + 18, LIME[0]); }
  // the depth gauge: an oak board on the tank face, cut in fives like a prisoner's count, a mark scored deep at the drowning line
  oak(img, 58, TR + 7, 7, FY - TR - 11, 3, { bs: 7, seed: 9 }); for (let y = TR + 7; y < FY - 4; y++) { img.px(58, y, Wd[1]); img.px(64, y, Wd[4]); }
  for (let k = 0; k < 6; k++) { const y = FY - 8 - k * 5; img.px(59, y, Wd[0]); img.px(60, y, Wd[0]); img.px(61, y, Wd[0]); if (k % 5 === 4) { img.px(62, y, Wd[0]); img.px(63, y, Wd[0]); } img.px(59, y + 1, Wd[5]); }
  for (let j = 0; j < 4; j++) { img.px(59 + j, TR + 9 + (j >> 1), Ru[1]); } rv(img, 61, TR + 8); rv(img, 61, FY - 6);
  incise(img, [[68, TR + 9, 68, TR + 14], [70, TR + 9, 70, TR + 14], [72, TR + 9, 72, TR + 14], [74, TR + 9, 74, TR + 14], [66, TR + 14, 76, TR + 9], [80, TR + 9, 80, TR + 14], [82, TR + 9, 82, TR + 14]], { c: St[5], s: St[1] });
  // -- the conduit standpipe: lead, up out of the floor in a stone box, a stopcock with its square key, a gooseneck pouring into the tank
  slab(img, 21, FY - 5, 11, 5, 3);
  { const s = new Shape(w, h); s.rect(24, TR - 14, 4, FY - 5 - (TR - 14), 1); s.ring(31, TR - 14, 3, 7, 1, -Math.PI, 0); s.rect(34, TR - 14, 4, 6, 1); s.rect(22, FY - 31, 8, 8, 2); s.rect(25, FY - 36, 2, 5, 3); s.rect(21, FY - 38, 10, 2, 3);
    render(img, s, { 1: { R: LEAD, b: 2, mode: 'cyl' }, 2: box(I, 3), 3: box(I, 3, { hi: 1 }) }); for (let y = TR - 12; y < FY - 6; y += 13) { hl(img, 23, y, 6, I[2]); hl(img, 23, y + 1, 6, I[1]); } rv(img, 23, FY - 29); }
  thread(img, 35, TR - 8, TR - 2);
  // -- the iron ladder hooked over the rim, standing out from the tank face
  for (const x of [96, 106]) { const s = new Shape(w, h); s.rect(x, TR - 5, 2, FY - TR + 5, 1); s.ring(x - 2, TR - 5, 1.5, 3.5, 1, -Math.PI, 0); render(img, s, { 1: box(I, 3, { hi: 1 }) }); }
  for (let y = TR + 4; y < FY - 2; y += 7) { hl(img, 98, y, 8, I[4]); hl(img, 98, y + 1, 8, I[1]); }
  foot(img, 95, 108, FY - 1);
  // -- the lever pump: an oak trunk banded with iron on a stone pad, its fork post, the long handle over the tank, the pump rod,
  //    the suction pipe over the rim into the water, the spout to the floor gutter
  const PX0 = 146, PX1 = 160, PT = FY - 50;
  slab(img, PX0 - 4, FY - 6, PX1 - PX0 + 8, 6, 3);
  oak(img, PX0, PT, PX1 - PX0, FY - 6 - PT, 2, { bs: 7, seed: 5 }); for (let y = PT; y < FY - 6; y++) { img.px(PX0, y, Wd[0]); img.px(PX0 + 1, y, Wd[1]); img.px(PX1 - 1, y, Wd[4]); }
  for (const y of [PT + 2, PT + 18, FY - 14]) { block(img, PX0 - 1, y, PX1 - PX0 + 2, 3, I, 2, { hi: 1 }); rv(img, PX0 + 2, y + 1); rv(img, PX1 - 4, y + 1); }
  block(img, PX0 - 1, PT - 3, PX1 - PX0 + 2, 4, I, 3);                                                         // the cap
  block(img, PX0 - 3, PT - 16, 4, 14, I, 3, { hi: 1 }); ringI(img, PX0 - 1, PT - 15, 0, 1.6, I, 5);             // the fork post, its pin at the top
  rod(img, PX0 - 1, PT - 15, 118, PT - 28, I, 3, 3); { const s = new Shape(w, h); s.rect(113, PT - 32, 7, 5, 1); render(img, s, { 1: { R: Wd, b: 3, mode: 'ball' } }); }  // the handle out over the tank, a wooden grip
  rod(img, PX0 - 1, PT - 15, PX0 + 7, PT - 11, I, 3, 3); block(img, PX0 + 6, PT - 11, 2, 9, I, 3, { hi: 0 });     // the short arm and the pump rod down into the cap
  { const s = new Shape(w, h); s.rect(T1 - 10, TR - 7, PX0 - (T1 - 10), 4, 1); s.rect(T1 - 10, TR - 7, 4, 7, 1); render(img, s, { 1: { R: LEAD, b: 2, mode: 'cylH' } }); block(img, PX0 - 3, TR - 8, 3, 6, I, 3); }   // suction pipe
  { const s = new Shape(w, h); s.poly([[PX1, FY - 33], [PX1 + 9, FY - 31], [PX1 + 9, FY - 27], [PX1, FY - 28]], 1); render(img, s, { 1: box(I, 3, { hi: 1 }) }); }   // the spout
  thread(img, PX1 + 7, FY - 27, FY - 6); splash(img, PX1 + 8, FY - 6);
  // -- the floor gutter: a stone channel to a grated drain at its end
  for (let x = PX1 + 2; x < w - 10; x++) { img.px(x, FY - 6, St[5]); img.px(x, FY - 5, x % 9 === 0 ? St[2] : St[4]); for (let y = FY - 4; y < FY; y++) img.px(x, y, St[y === FY - 1 ? 1 : 3]); }
  for (let x = PX1 + 4; x < w - 12; x++) img.px(x, FY - 7, (x >> 2) % 3 ? WA[2] : MS[1]);
  block(img, w - 11, FY - 10, 10, 10, St, 3); hollow(img, w - 9, FY - 7, 6, 5, 0, DP); for (const x of [w - 8, w - 6, w - 4]) vl(img, x, FY - 7, 5, I[3]);
  // -- damp and moss along the foot, wet below the rim, an overflow stain
  for (const [x, y, l] of [[44, TR + 5, 8], [88, TR + 5, 6], [120, TR + 5, 10], [132, TR + 5, 7], [30, FY - 20, 6]]) wet(img, x, y, l, St, 1);
  moss(img, T0 - 2, TR, 5, 3, 2); moss(img, T1 - 12, TR, 9, 6, 2); moss(img, 40, FY - 2, 8, 8, 2);
  foot(img, 0, w - 1, FY - 1);
  return done(img);
}

// ================================================================ the gibbet cage on its tripod
// an oak pole from (x0, y0) to (x1, y1), w wide, banded across its width (lit on its upper-right side), knots in clusters
function pole(img, x0, y0, x1, y1, w, b, seed) { const L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; let nx = -uy, ny = ux; if (nx - ny < 0) { nx = -nx; ny = -ny; }
  for (let s = 0; s <= L * 2; s++) { const t = s / 2; for (let k = 0; k < w * 2; k++) { const o = k / 2 - (w - 1) / 2, x = Math.round(x0 + ux * t + nx * o), y = Math.round(y0 + uy * t + ny * o), u = (o + w / 2) / w;
    let tn = b + (u < 0.2 ? -1 : u > 0.75 ? 1 : 0) + (hash(Math.floor(t / 7), Math.floor(u * 3), seed) > 0.82 ? -1 : 0); img.px(x, y, idx(Wd, tn)); } } }
// the cage: a body-shaped lattice of flat bar, riveted. hw(y) the half-width of the head and trunk (rows y0..ys), then two leg sleeves
// (rows ys..y1) a step apart; straps at fixed fractions of the width (the back ones in shade, between the front ones); hoops at given
// rows; the door (rows d0..d1, the front of the chest) left out of the front and drawn swung open past square on its right-hand knuckles
function gibbetCage(img, cx, y0, ys, y1, hw, hoops, d0, d1) { const fr = [-0.97, -0.55, -0.17, 0.2, 0.58, 0.97], back = [-0.78, -0.36, 0, 0.38, 0.78];
  const strap = (f, y, x, lit) => img.px(x, y, lit ? I[f > 0.3 ? 4 : 3] : I[1]);
  for (let y = y0 + 2; y < ys; y++) { for (const f of back) strap(f, y, Math.round(cx + f * hw(y)), 0); for (const f of fr) { if (y >= d0 && y < d1 && Math.abs(f) < 0.9) continue; strap(f, y, Math.round(cx + f * hw(y)), 1); } }
  const leg = (lx, r) => { for (let y = ys; y < y1; y++) { const rr = r - (y - ys) * 0.04; for (const f of [-0.6, 0.15]) strap(f, y, Math.round(lx + f * rr), 0); for (const f of [-1, -0.2, 0.55, 1]) strap(f, y, Math.round(lx + f * rr), 1); }
    for (const y of [ys + 9, ys + 18, y1 - 2]) { const rr = r - (y - ys) * 0.04, x0 = Math.round(lx - rr), x1 = Math.round(lx + rr); for (let x = x0; x <= x1; x++) { img.px(x, y, I[x > lx ? 5 : 4]); img.px(x, y + 1, I[1]); } rv(img, x1 - 1, y); } };
  leg(cx - 5, 4.5); leg(cx + 5, 4.5);
  for (const y of hoops) { const x0 = Math.round(cx - hw(y)), x1 = Math.round(cx + hw(y)); for (let x = x0; x <= x1; x++) { img.px(x, y, I[x > cx + hw(y) * 0.3 ? 5 : 4]); img.px(x, y + 1, I[1]); } rv(img, x0, y); rv(img, x1 - 1, y); }
  for (const f of [-0.9, -0.45, 0, 0.45, 0.9]) for (let y = y0; y < y0 + 3; y++) img.px(Math.round(cx + f * hw(y)), y, I[3]);          // the head's dome, straps meeting in the crown
  // the door, open past square: a narrower panel (it is seen turned) that follows the chest, on two knuckles at the right-hand strap
  for (let y = d0; y < d1; y++) { const x0 = Math.round(cx + hw(y)), dw = Math.round(hw(y) * 0.62); img.px(x0 + dw, y, I[4]); img.px(x0 + Math.round(dw * 0.5), y, I[2]); }
  for (const y of [d0, Math.round((d0 + d1) / 2), d1 - 1]) { const x0 = Math.round(cx + hw(y)), dw = Math.round(hw(y) * 0.62); for (let x = x0; x <= x0 + dw; x++) img.px(x, y, I[y === d0 ? 5 : 4]); img.px(x0 + dw, y + 1, I[1]); }
  for (const y of [d0 + 3, d1 - 4]) { const x0 = Math.round(cx + hw(y)); img.px(x0 + 1, y, I[5]); img.px(x0 + 1, y + 1, I[5]); img.px(x0 + 2, y + 1, I[1]); }          // the knuckles
  { const y = d0 + 8, x = Math.round(cx + hw(y) + hw(y) * 0.62) + 1; img.px(x, y, I[4]); img.px(x + 1, y, I[4]); img.px(x, y + 1, I[1]); }       // the hasp tongue
}
function cageTripod() {
  const w = 144, h = 206, img = new Img(w, h), FY = 204, AX = 72, AY = 12;
  // -- the pit-bottom: rubble, the marked flag the cage is dropped on (lime-washed cross on its face), the legs' pads
  for (const [x, rw, rh, sd] of [[24, 6, 5, 1], [40, 4, 3, 3], [104, 5, 4, 4], [138, 6, 8, 5], [31, 3, 2, 6]]) rock(img, x, FY, rw, rh, sd);
  // -- the back leg (behind the cage), then the two near legs, in iron shoes on stone pads
  pole(img, AX + 2, AY + 6, 96, FY - 6, 5, 2, 3); block(img, 92, FY - 10, 8, 6, I, 2, { hi: 1 });
  // -- the cage and its fall: hung from the gin wheel by a pelican trip-hook, ready to drop
  const SX = 76, SY = AY + 16, SR = 6, LX = SX - SR, CY0 = 104, CY1 = 176;
  // rows: the head's dome to 12, the neck to 15, the shoulders out to 12 wide, the waist in, the hips, then the two legs
  const hw = (y) => { const v = y - CY0; return v < 10 ? 2.5 + Math.sin(v / 10 * Math.PI * 0.6) * 4 : v < 15 ? 5 : v < 21 ? 5 + (v - 15) * 1.3 : v < 38 ? 12.8 - (v - 21) * 0.2 : 9.4 + (v - 38) * 0.1; };
  gibbetCage(img, LX, CY0, CY0 + 44, CY1, hw, [CY0 + 4, CY0 + 13, CY0 + 21, CY0 + 31, CY0 + 43], CY0 + 22, CY0 + 40);
  block(img, LX - 8, CY1 - 1, 17, 3, I, 3, { hi: 1 }); rv(img, LX - 6, CY1); rv(img, LX + 5, CY1);                   // the stirrup plate at its foot
  ringI(img, LX, CY0 - 3, 1.3, 3.3, I, 3);                                                                       // the crown ring
  chainV(img, LX, SY, CY0 - 22, I);
  { const s = new Shape(w, h); s.rect(LX - 1, CY0 - 22, 3, 4, 1); s.poly([[LX - 1, CY0 - 18], [LX + 2, CY0 - 18], [LX + 3, CY0 - 10], [LX + 1, CY0 - 6], [LX - 1, CY0 - 9]], 2); s.ring(LX - 1, CY0 - 8, 1.2, 2.6, 2, 0, Math.PI);
    s.ring(LX + 1, CY0 - 13, 1.4, 3, 3); render(img, s, { 1: box(I, 3), 2: box(I, 3, { hi: 1 }), 3: box(I, 4, { hi: 1 }) }); }                    // the pelican hook, its tongue held shut by the slip ring
  // the trip cord from the slip ring down to a belaying pin on the near leg
  const legL = (y) => AX - 4 + (8 - (AX - 4)) * (y - AY) / (FY - 8 - AY);
  const BPY = FY - 62, BPX = Math.round(legL(BPY));
  walk(LX + 3, CY0 - 13, BPX + 6, BPY - 1, (x, y, i) => img.px(x, y, Rg[(i >> 1) % 2 ? 2 : 3]));
  // the near legs
  pole(img, AX - 4, AY + 2, 8, FY - 8, 6, 3, 1); pole(img, AX + 4, AY + 2, 132, FY - 8, 6, 3, 2);
  for (const x of [4, 126]) { block(img, x, FY - 12, 11, 6, I, 3, { hi: 1 }); rv(img, x + 2, FY - 10); slab(img, x - 3, FY - 6, 17, 6, 3); }
  block(img, BPX - 1, BPY - 2, 8, 3, I, 3, { hi: 1 }); { const s = new Shape(w, h); s.rect(BPX + 6, BPY - 4, 3, 7, 1); render(img, s, { 1: { R: Wd, b: 3, mode: 'cyl' } }); }   // the pin
  for (let j = 0; j < 4; j++) { img.px(BPX + 5 + (j % 2), BPY + j, Rg[2]); } for (let j = 0; j < 9; j++) img.px(BPX + 6, BPY + 3 + j, Rg[(j >> 1) % 2 ? 2 : 3]);
  // -- the iron head: a collar over the three pole tops, a pin, the clevis and the gin wheel
  { const s = new Shape(w, h); s.rect(AX - 8, AY - 4, 17, 8, 1); s.rect(AX - 2, AY - 9, 5, 6, 2); s.rect(AX + 2, AY + 4, 4, 5, 2); render(img, s, { 1: box(I, 3, { hi: 2 }), 2: box(I, 3, { hi: 1 }) }); }
  rv(img, AX - 6, AY - 2); rv(img, AX + 5, AY - 2); ringI(img, AX, AY - 9, 1, 3, I, 3);
  ginWheel(img, SX, SY, SR, AY + 5);
  // -- the hauling fall down the far leg to a hook cleat, the spare chain heaped at the foot
  const legR = (y) => AX + 4 + (132 - (AX + 4)) * (y - AY) / (FY - 8 - AY), CLY = FY - 56, CLX = Math.round(legR(CLY)) - 4;
  chainS(img, SX + SR, SY, CLX + 1, CLY - 2, I, 0);
  { const s = new Shape(w, h); s.rect(CLX - 1, CLY - 2, 6, 3, 1); s.ring(CLX + 1, CLY + 2, 1.2, 3, 1, 0, Math.PI); render(img, s, { 1: box(I, 3, { hi: 1 }) }); }
  chainS(img, CLX + 3, CLY + 2, CLX + 12, FY - 14, I, 2);
  for (const [x, y] of [[CLX + 6, FY - 9], [CLX + 10, FY - 11], [CLX + 14, FY - 9], [CLX + 8, FY - 7], [CLX + 12, FY - 7], [CLX + 16, FY - 7], [CLX + 4, FY - 7]]) { ringI(img, x, y, 0.6, 2.2, I, 3); }
  // -- the marked flag under the cage: a dressed slab, a cross of lime on its face
  slab(img, LX - 18, FY - 8, 37, 8, 3); for (const [dx, c] of [[0, LIME[3]], [1, LIME[2]]]) { line(img, LX - 6 + dx, FY - 6, LX + 4 + dx, FY - 2, c); line(img, LX - 6 + dx, FY - 2, LX + 4 + dx, FY - 6, c); } hl(img, LX - 7, FY - 1, 3, LIME[0]);
  moss(img, LX - 18, FY - 8, 6, 4, 2); moss(img, 120, FY - 6, 6, 3, 2); wet(img, LX + 12, FY - 7, 4, St, 1);
  foot(img, 0, w - 1, FY - 1);
  return done(img);
}

// ================================================================ the hard-labour crank
function labourCrank() {
  const w = 124, h = 98, img = new Img(w, h), FY = 96, X0 = 36, X1 = 86, DY = FY - 46, DR = 13;   // the drum lies across the picture, axle at DY
  // -- the stone footing, coped
  ashlar(img, 22, FY - 12, 80, 12, { R: St, b: 3, ch: 6, bw: 22, seed: 71 }); slab(img, 20, FY - 13, 84, 3, 4);
  for (let y = FY - 10; y < FY; y++) { img.px(22, y, St[1]); img.px(101, y, St[5]); }
  // -- two cast A-standards, flanges bolted down, a bearing cap at each top
  for (const cx of [X0 - 5, X1 + 5]) { const s = new Shape(w, h); s.line(cx - 8, FY - 15, cx - 1, DY + 2, 1, 4); s.line(cx + 8, FY - 15, cx + 1, DY + 2, 1, 4); s.rect(cx - 12, FY - 17, 25, 4, 2); s.rect(cx - 5, FY - 30, 11, 3, 1); s.rect(cx - 4, DY - 4, 9, 8, 3);
    render(img, s, { 1: box(I, 2, { hi: 1 }), 2: box(I, 3, { hi: 1 }), 3: box(I, 3, { hi: 2 }) }); rv(img, cx - 10, FY - 16); rv(img, cx + 9, FY - 16); rv(img, cx - 3, DY - 3); rv(img, cx + 3, DY - 3); }
  // -- the drum: a riveted iron shell lying on its axle, rolled flanges at the ends, the sand port with its hasp
  { const s = new Shape(w, h); s.rect(X0, DY - DR, X1 - X0, 2 * DR, 1); s.rect(X0 - 1, DY - DR - 2, 4, 2 * DR + 4, 2); s.rect(X1 - 3, DY - DR - 2, 4, 2 * DR + 4, 2);
    render(img, s, { 1: { R: I, b: 2, mode: 'cylH', side: 0 }, 2: { R: I, b: 2, mode: 'cylH', side: 1 } }); }
  for (const x of [X0 + 16, X0 + 33]) for (let y = DY - DR + 1; y < DY + DR - 1; y++) { img.px(x, y, I[1]); if ((y - DY) % 4 === 0) rv(img, x + 1, y); }
  for (let x = X0 + 5; x < X1 - 4; x += 5) { rv(img, x, DY - DR + 2); rv(img, x, DY + DR - 3); }
  block(img, X0 + 20, DY - DR - 1, 11, 5, I, 3, { hi: 2 }); rv(img, X0 + 21, DY - DR); rv(img, X0 + 28, DY - DR); block(img, X0 + 30, DY - DR + 1, 3, 5, I, 4);   // the port, its hasp
  rustD(img, [[X0 + 8, DY + 6, 3, 3], [X1 - 12, DY + 3, 2, 3], [X0 + 24, DY + 9, 3, 2]]);
  // -- the brake: an arch yoke from bearing to bearing over the drum, the screw, an oak shoe on the shell, the T-handle
  { const s = new Shape(w, h), cx = (X0 + X1) / 2; s.ring(cx, DY + 2, 28, 31, 1, -Math.PI * 0.86, -Math.PI * 0.14); s.rect(cx - 4, DY - 31, 9, 5, 2);
    render(img, s, { 1: box(I, 3, { hi: 1 }), 2: box(I, 3, { hi: 2 }) }); }
  { const cx = Math.round((X0 + X1) / 2); for (let y = DY - 41; y < DY - DR - 3; y++) { if (y >= DY - 31 && y < DY - 26) continue; img.px(cx, y, I[(y >> 1) % 2 ? 4 : 2]); img.px(cx + 1, y, I[(y >> 1) % 2 ? 2 : 1]); }
    block(img, cx - 5, DY - DR - 4, 12, 4, Wd, 3, { hi: 1 });
    const s = new Shape(w, h); s.rect(cx - 8, DY - 43, 18, 3, 1); s.ell(cx - 8, DY - 41.5, 2, 2, 2); s.ell(cx + 10, DY - 41.5, 2, 2, 2); render(img, s, { 1: box(I, 3, { hi: 1 }), 2: ball(I, 3) }); }
  // -- the axle stubs through the bearings; the crank on the right: an arm straight down (it turns square to us) and the oak grip
  for (let x = X0 - 12; x < X1 + 14; x++) if (x < X0 - 1 || x > X1) { img.px(x, DY - 1, I[4]); img.px(x, DY, I[3]); img.px(x, DY + 1, I[1]); }
  block(img, X1 + 12, DY - 3, 5, 22, I, 3, { hi: 1 }); rv(img, X1 + 13, DY - 1);
  { const s = new Shape(w, h); s.rect(X1 + 16, DY + 14, 15, 5, 1); s.rect(X1 + 30, DY + 13, 2, 7, 2); render(img, s, { 1: { R: Wd, b: 3, mode: 'cylH' }, 2: box(I, 3) }); }
  for (let x = X1 + 19; x < X1 + 29; x += 3) over(img, x, DY + 15, Wd[5]);                                                                // polished by hands
  // -- the turn counter on the left standard: a cast box, a bone dial and its hand, worm-driven from the axle stub
  block(img, X0 - 26, DY - 15, 16, 16, I, 2, { hi: 2 }); rv(img, X0 - 25, DY - 14); rv(img, X0 - 13, DY - 14); rv(img, X0 - 25, DY - 2); rv(img, X0 - 13, DY - 2);
  { const s = new Shape(w, h); s.ell(X0 - 18, DY - 7, 5.2, 5.2, 1); render(img, s, { 1: { R: Bn, b: 2, mode: 'ball' } }); }
  for (const [x, y] of [[X0 - 18, DY - 12], [X0 - 13, DY - 7], [X0 - 18, DY - 3], [X0 - 23, DY - 7]]) img.px(x, y, DP[1]);
  line(img, X0 - 18, DY - 7, X0 - 16, DY - 10, DP[0]); block(img, X0 - 12, DY - 2, 4, 4, I, 3);
  // -- a pail of sand to fill the drum, a scoop in it
  { const s = new Shape(w, h); s.poly([[3, FY - 17], [17, FY - 17], [16, FY], [4, FY]], 1); render(img, s, { 1: box(Wd, 2, { hi: 1 }) }); for (let y = FY - 16; y < FY; y++) for (const x of [7, 11, 14]) over(img, x, y, Wd[1]); for (const y of [FY - 14, FY - 5]) { hl(img, 3, y, 14, I[3]); hl(img, 3, y + 1, 14, I[1]); } }
  for (let x = 4; x < 17; x++) { const t = Math.round(2 * Math.sin((x - 4) / 13 * Math.PI)); for (let j = 0; j <= t; j++) img.px(x, FY - 18 - j, Ea[j === t ? 5 : 4]); }
  rod(img, 12, FY - 20, 19, FY - 31, Wd, 3, 2); block(img, 9, FY - 22, 5, 3, I, 3);
  // -- the warder's slate, stood against the footing: chalked in fives
  block(img, 106, FY - 22, 15, 22, Wd, 3, { hi: 1 }); hollow(img, 108, FY - 20, 11, 18, 1, DP);
  for (const [x0, y0, n] of [[109, FY - 18, 5], [109, FY - 11, 5], [109, FY - 5, 2]]) { for (let k = 0; k < Math.min(n, 4); k++) vl(img, x0 + k * 2, y0, 4, St[5]); if (n === 5) line(img, x0 - 1, y0 + 3, x0 + 7, y0, St[6]); }
  foot(img, 0, w - 1, FY - 1);
  return done(img);
}

export const ITEMS = [
  { k: 'lg_oubliette_mouth', title: 'The oubliette\'s mouth: kerb, grate, davit and cradle', at: 'floor', paint: oublietteMouth },
  { k: 'lg_cage_tripod', title: 'Gibbet cage on its tripod over the marked flag', at: 'floor', paint: cageTripod },
  { k: 'lg_labour_crank', title: 'Hard-labour crank with its brake screw and counter', at: 'floor', paint: labourCrank },
  { k: 'lg_drowning_cistern', title: 'Drowning cistern with its pump and alarm bell', at: 'floor', paint: drowningCistern },
];
