// The Red Seamstress (Black Procession 25, the Chain Market). She sews people, and wears them: a tall proud woman in a
// gown of many reds, every gore cut from somebody's coat (a soldier's scarlet, a velvet, a child's plaid, a rose damask,
// a bed's ticking) and run together in big white stitches; her own mouth opened to the ear and sewn shut; a reel of
// crimson thread worn for a crown. On her back, for a halo, a great embroidery hoop rayed with needles, and laced
// across it the skins she is making a face on: one eye done, and watching. She fences with a needle as long as a sword.
// Faces right, soles on y = 0. The head, the hands, the reel and the worked face are hand-pixelled grids; nothing is
// turned or scaled as a bitmap. The loose threads are runtime cloth (src/foes/procession_arts/p25.js).
import { stage, joint, sculpt, smear, arc, angOf, ikp, add, sub, dir, mix, dim, key, grid, clamp, lerp, hash, R, sin, cos, abs, min, max, floor, PI, PAL, LIGHT, Img, INK, ON } from './_stage.mjs';

const { ZOMBIE: ZB, FOES_GARRISON: G, FOES_DEAD: D, FOES_ELEMENTS: EL, BOSSES_3: B3, BOSSES_2: B2, ENV, GORE, PHOBOS, ARMS } = PAL;
const SCAR = PHOBOS.blood, VELV = G.wine, ROSE = B3.bloom, RUST = EL.crab, CARP = ENV.carpet;   // the reds
const SKIN = G.porcelain, HAIR = G.black, STEEL = G.steel, GOLD = G.brass, WOOD = ENV.lampstone, HIDE = D.parch, TAN = D.skinR, LEA = ENV.wood;
const THR = GORE.blood, WHITE = ARMS.ivory, LINEN = ARMS.linen;
const KEEP = new Set([THR[3], THR[4], STEEL[6], STEEL[5], WHITE[4], WHITE[3], SKIN[5]]);

// ---------------------------------------------------------------- hand-pixelled parts
const LEG = {
  W: SKIN[5], w: SKIN[4], v: SKIN[3], u: SKIN[2], t: SKIN[1],
  1: HAIR[0], 2: HAIR[1], 3: HAIR[2], 4: HAIR[3], 5: HAIR[4], 6: HAIR[5],
  k: INK, R: THR[3], r: THR[2], p: THR[4], d: SCAR[1], D: SCAR[2],
  L: SCAR[3], l: SCAR[4], y: GOLD[5], Y: GOLD[6], g: GOLD[4], G: GOLD[3], b: GOLD[2], B: GOLD[1],
  o: WOOD[2], O: WOOD[4], q: WOOD[5], Q: WOOD[7], c: STEEL[3], i: WHITE[4], j: WHITE[3], e: STEEL[4],
};
const rows = (s) => s.split('\n').map((r) => r.trim()).filter(Boolean);
const mk = (px, pal = LEG) => grid(rows(px), pal);
// her head, chin up. pivot: where the neck goes in; crown: where the reel stands
const HEAD = { pivot: [6, 12], crown: [6, 0], img: mk(`
  ...34455443.....
  ..2345665433....
  .23455654332w...
  .2344544332wWW..
  23444433vwWWWW..
  2344332vw111WW..
  .23322vvwkiRkWW.
  .2y22rvwwwttwWWW
  ..Yu2urdvwwwwvW.
  ...uuvwrdrdwwv..
  ...tuvvwwrwrdLL.
  ....uuvwwwwwrLl.
  .....uuvwwwwwW..
  .......uuvvww...`) };
// pitched forward over her work, and thrown back with the stitches straining
const HEADS = { level: HEAD,
  down: { pivot: [5, 11], img: mk(`
  .....3445543....
  ...23456654332..
  ..2345566543332.
  .23445544333222w
  .2344443332vvwwW
  .23443322vvwwWWW
  .2333222vww111WW
  ..2y22rvwwkiRkWw
  ..uYu2urdvwwwwWW
  ...tuuvwrdrwwtW.
  ....tuuvwwrdrwW.
  .....tuuvwwwrdL.
  .......tuuvwwLl.
  .........tuvww..`) },
  back: { pivot: [5, 13], img: mk(`
  ...2222........
  ..234432vwW....
  .2345543vwWW...
  .234554332w1W..
  23445543vw1iWW.
  2344543vvwwRkWWw
  2343322vwwwwwWWW
  .2322rvvwwwwtvL.
  .2y2uurdwwwwLL..
  ..Yguvwrkrkkk...
  ...tuvwwrkrkkL..
  ....tuvvwwrkLLl.
  .....tuvvwwwrWw.
  ......tuvvwwwW..
  .......tuuvvw...`) } };
HEADS.dead = { pivot: [5, 11], img: grid(rows(`
  .....3445543....
  ...23456654332..
  ..2345566543332.
  .23445544333222w
  .2344443332vvwwW
  .23443322vvwwWWW
  .2333222vwwwwwWW
  ..2y22rvwwttttWw
  ..uYu2urdvwwwwWW
  ...tuuvwrdrwwtW.
  ....tuuvwwrdrwW.
  .....tuuvwwwrdL.
  .......tuuvwwLl.
  .........tuvww..`), LEG) };
// the reel she wears: flanges of turned wood, the thread wound between
const REEL = { pivot: [6, 11], off: [12, 4], img: mk(`
  .oOqQQQqqO...
  oOOqqqQQqqOo.
  .booOOOOOoo..
  ..rRRRpppRR..
  ..rrRRRRRpR..
  ..drrRRRppR..
  ..rRRRpppRR..
  ..rrRRRRRpR..
  ..drrRRRppR..
  .oOOqqQQQqOo.
  oOOqqqQQqqOOo
  .boooOOOOoob.`) };
// the face she is working in red thread: one eye done, half a mouth, the rest in tailor's chalk
const FACE_PX = `
  ................rrRR.....
  ..c.cc.......rRRRRRRRr...
  .c....c....rRRrr...rRRr..
  .....................rr..
  ..cc.cc.....kkkkkkk......
  .c.....c..kkrRrRrRrkkk...
  c...c...ckkiiRRRRiikkkk..
  .c.....c.kiiRRkkiRiiik.k.
  ..cc.cc..kiiRRkkRRiik.k..
  ..........kkirRRrikk.....
  .........r..kkkkkkR......
  .........r...R...R...r...
  ........rr...R...R..r..r.
  ........r....R...R.r..r..
  .......rr........R...r...
  .......r.........R..r....
  ......rr..rr......R......
  .......rkkr..............
  .........................
  ....c.cc..rRr.rRRr.......
  ..cc.....RRRRRRRRRRRr....
  .c...cckkkkkrkkkkkkRRkr..
  .k..k...RpRRpRRpRRr..kk..
  ...c.cc..krRRRRRRr.......
  ............rrrr.........`;
// the reel end-on, as it rolls: a disc of turned wood, the thread's edge about it, one mark to show it turn
const DISC = [`
  ...RRRRR...
  ..RoOOOoR..
  .RoOqqqOoR.
  RoOqQQqOOoR
  RoOqQkkqOor
  RoOqkkkqOor
  RoOOqkqqOor
  roOBOqqOOor
  .roBBOOOor.
  ..rooooor..
  ...rrrrr...`, `
  ...RRRRR...
  ..RoOOOoR..
  .RBBqqqOoR.
  RoBqQQqOOoR
  RoOqQkkqOor
  RoOqkkkqOor
  RoOOqkqqOor
  roOOOqqOOor
  .roOOOOOor.
  ..rooooor..
  ...rrrrr...`, `
  ...RRRRR...
  ..RoOOOoR..
  .RoOqqqBBR.
  RoOqQQqOBoR
  RoOqQkkqOor
  RoOqkkkqOor
  RoOOqkqqOor
  roOOOqqOOor
  .roOOOOOor.
  ..rooooor..
  ...rrrrr...`].map((t) => mk(t));
const FACE = mk(FACE_PX.replace(/ rr/, '.rr'));
// the dead man's hands that hold her waist: grey-green, out of cuffs of dull brown stuff, frayed
const CLASP = mk(`
  LYvwwkww.
  LgwWWvkWw
  DYvwwkwvv
  dguvvkvu.`, { ...LEG, L: ZB.rag[3], D: ZB.rag[2], d: ZB.rag[1], Y: ZB.fleshC[4], g: ZB.fleshC[2], W: ZB.flesh[4], w: ZB.flesh[3], v: ZB.flesh[2], u: ZB.flesh[1] });
// the finished eye's moods, set into the face's own rows [first row, rows]
const MOODS = {
  narrow: [0, `
  ....................rrR..
  ..c.cc...........rRRRRr..
  .c....c......rrRRRRRrr...
  ...........rRRRRRr.......
  ..cc.cc..................
  .c.....c..kkk............
  c...c...c.krRkkkkkkkkkk..
  .c.....c.kkrRrRrRrRrkk.k.
  ..cc.cc..kiikRkkRkiik.k..
  ..........kkkrRRrkkk.....
  .........r..kkkkkkR......`],
  wide: [0, `
  ..c.cc.......rRRRRRRRr...
  .c....c....rRRrr...rRRr..
  .....................rr..
  ............kkkkkkk......
  ..cc.cc...kkriiiiirkkk...
  .c.....c.kkiiiRRRiiikkk..
  c...c...ckiiiRRkkRiiikkk.
  .c.....c.kiiiRkkiRiiik.k.
  ..cc.cc..kiiiRRkRRiik.k..
  .........kkiiiRRRiiikk...
  .........rkkkiiiiikkR....
  .........r..kkkkkkk..r...`],
  shut: [4, `
  ..cc.cc..................
  .c.....c.................
  c...c...c................
  .c.....c..r.........r....
  ..cc.cc...krr.....rrkk...
  ..........kkkrrrrrkkk....
  .........r.k.kkkkk.Rk....`],
};
const FACES = { open: FACE };
for (const [n, [at0, t]] of Object.entries(MOODS)) { const all = rows(FACE_PX.replace(/ rr/, '.rr')), put0 = rows(t); FACES[n] = mk(all.map((r, i) => put0[i - at0] ?? r).join('\n')); }
// ... and the same face as the hoop tips over on its back and lies there: one lid, one mouth, nothing else
const FALLEN = { half: mk(`
  ...rRRRRRRRr......
  ..................
  .kkkkkkkkkkkkkk...
  ..kiiRRkkRRiik....
  ....kkkkkkkkk.....
  ...r..............
  ...r..............
  ..rr..............
  ..................
  .rRRRRRRRRRRRr....
  kkkkkkkkkkkkkkk...
  ..RRRRRRRRRRR.....`), low: mk(`
  .kkkkkkkkkkkkk
  ..kiRRkkRRik..
  ...kkkkkkkkk..
  ..............
  rRRRRRRRRRRRRr
  .kkkkkkkkkkkk.`), shut: mk(`
  ..kk.......kk..
  ...kkkkkkkkk...
  ..k....k....k..
  .k.....k.....k.
  ...............
  .rRRRRRRRRRRRr.
  ..kkkkkkkkkkk..`) };
// three quarters round: the eye, the line of the nose, the mouth
const FACE34 = mk(`
  ...rRRRRRr....
  ..rRr...rRr...
  ..............
  ...kkkkkkkk...
  .kkiiRRkkiikk.
  .kiiiRkkRiik..
  ..kkiRRRRkk...
  ....kkkkkk....
  ......r.......
  ......r.......
  .....rr.......
  .....r........
  ....rr........
  .....rkr......
  ..............
  ...rRRrRRr....
  ..RRRRRRRRR...
  .kkkkkkkkkkk..
  ..RpRRRRpRR...
  ....rRRRr.....`);
// the toe of a shoe that hangs, drawn after her along the floor
const TOE = { pivot: [2, 8], img: grid(rows(`
  .343.
  .343.
  .343.
  .3432
  .24432
  ..34432
  ...3443
  ....333
  .....22`), { 2: HAIR[1], 3: HAIR[2], 4: HAIR[4] }) };
const HANDS = {
  grip: { pivot: [2, 3], img: mk(`
    .vwW..
    vwWWWw
    uvwvWv
    .uvwvw
    ..uvv.`) },
  pinch: { pivot: [2, 6], tip: [4, 0], img: mk(`
    ...wW.
    W..wW.
    Wv.wWW
    .WvwWw
    .uwwW.
    .uvww.
    ..uvw.`) },
  open: { pivot: [2, 5], img: mk(`
    W..w...
    Ww.wW.w
    .WvwWwW
    vwWwWw.
    .vwWWwW
    ..uvvw.`) },
};
// a grid leaned over by whole rows and whole columns (every pixel kept, none made): a reel, a face on its hoop
function skew(img, [cx, cy], a) {
  if (!a) return img; const kk = Math.tan((a * PI) / 180), P = 8, m = new Img(img.w + 2 * P, img.h + 2 * P), o = new Img(m.w, m.h);
  for (let y = 0; y < img.h; y++) for (let x = 0; x < img.w; x++) { const c = img.get(x, y); if (c) m.px(x + P + R((y - cy) * kk), y + P, c); }
  for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) { const c = m.get(x, y); if (c) o.px(x, y - R((x - P - cx) * kk), c); }
  o.pad = P; return o;
}

export const plan = {
  classes: { needle: 'snap', mend: 'chant', reel: 'chant' },
  distances: { needle: 0, stitch: 0, mend: 0, reel: 0 },
  clips(make, k, clips) {
    // the throw and the haul: her own time (the tell is held 30 ticks; then the needle is out of her hands for a long while)
    if (clips.reel) [4, 4, 6, 18, 12, 3, 3, 3, 4, 11, 11, 11, 10, 8].forEach((d, j) => { clips.reel.frames[j].d = d; });
    make('ward', 10, [2, 2, 3, 7, 7, 7, 7, 3, 3, 5], (j) => ({ ward: j }));   // the hoop swung round before her
    make('turn', 3, [3, 3, 3], (j) => ({ turning: j }));                        // she goes about: the hoop swings edge-on, and out on the other side
    make('haul', 12, [4, 4, 4, 4, 4, 4, 4, 5, 6, 6, 6, 5], (j) => ({ haul: j }));   // the needle is through him: hand over hand (0-5 go round till he is in), then 6-11 she takes it back
  },
};

// ---------------------------------------------------------------- the pose of a key
const IDLE = {
  chest: [0, 0, -1, -1, -1, -1, 0, 0], head: [0, 0, 0, -1, -1, -1, -1, 0], hoop: [0, 0, 0, 0, -1, -1, -1, 0], hoopx: [0, 0, 0, 0, 0, -1, -1, 0],
  farx: [0, 0, 1, 1, 2, 1, 1, 0], fary: [0, -1, -2, -4, -5, -4, -2, 0], near: [0, 0, 0, -1, -1, -1, 0, 0], turn: [0, 0, 1, 2, 3, 3, 3, 3],
};
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3];
// every move, key by key (14 keys: 0-2 the gather, 3-4 the held tell, 5 the release, 6-8 the blow, 9-13 the recovery).
// rx, ry: her waist (forward, down); lean (deg forward); near, far: the hands; ang, slip: the needle's lie and how far
// down it she grips; by: which hand has it; hx, hy, tilt: the hoop off its strap; out: how far its needles stand out
const F0 = [12, 0], N0 = [3, 0];
const MOVES = {
  // coiled low, the needle drawn back along her hip past the hoop; then the whole length of her behind the point
  needle: {
    rx: [-1, -5, -9, -12, -13, -4, 4, 5, 4, 3, 1, 0, 0, 0], ry: [1, 5, 11, 14, 15, 9, 6, 7, 7, 5, 3, 2, 1, 0], lean: [3, 10, 21, 27, 28, 30, 33, 35, 34, 26, 16, 8, 3, 0],
    near: [[18, -49], [4, -43], [-15, -35], [-26, -31], [-28, -30], [2, -39], [20, -43], [20, -42], [19, -42], [18, -43], [18, -46], [19, -49], [20, -51], [21, -51]],
    ang: [63.4, 76, 90, 90, 90, 90, 90, 90, 90, 90, 76, 63.4, 63.4, 63.4], slip: [0, 0, 0, 0, 0, 5, 10, 10, 10, 9, 5, 2, 0, 0],
    far: [[23, -60], [23, -56], [20, -48], [16, -44], [15, -43], [25, -46], [31, -45], [31, -44], [30, -44], [28, -46], [26, -52], [25, -58], [25, -62], [25, -63]],
    hx: [0, -3, -9, -13, -13, -12, -9, -5, -5, -4, -2, -1, 0, 0], hy: [0, 0, 0, -1, -1, 1, -1, 1, 0, 0, 0, 0, 0, 0], tilt: [0, -3, -6, -8, -8, 6, 9, -4, 3, 0, -3, 2, 0, 0],
    fF: [F0, F0, F0, F0, F0, [18, 4], [24, 0], [24, 0], [24, 0], [24, 0], [24, 0], [18, 3], F0, F0], tr: [0, 0, 1, 1, 1, 2, 6, 5, 3, 2, 1, 0, 0, 0],
    eye: ['open', 'narrow', 'narrow', 'narrow', 'narrow', 'narrow', 'narrow', 'narrow', 'narrow', 'open', 'open', 'open', 'open', 'open'],
  },
  // drawn up to her full height, the needle straight up in the far hand, the thread hauled taut below it, every needle of
  // the halo standing out; then it comes down over, and the ground under him is sewn
  stitch: {
    rx: [0, -1, -2, -3, -3, 0, 4, 5, 4, 3, 2, 1, 0, 0], ry: [2, 4, 1, -2, -3, 0, 5, 6, 6, 5, 3, 2, 1, 0], lean: [3, 8, 0, -7, -9, 4, 18, 21, 20, 15, 10, 6, 2, 0],
    near: [[20, -50], [19, -53], [20, -45], [19, -37], [18, -35], [17, -40], [10, -42], [8, -42], [8, -42], [12, -44], [17, -46], [20, -49], [21, -51], [21, -51]],
    far: [[23, -60], [20, -55], [21, -66], [22, -76], [22, -78], [23, -74], [17, -57], [17, -51], [17, -50], [21, -58], [23, -63], [22, -56], [24, -60], [25, -63]],
    ang: [63.4, 90, 135, 180, 180, 153.4, 104, 76, 76, 104, 90, 63.4, 63.4, 63.4], slip: [0, 4, 5, 5, 5, 6, 8, 8, 8, 8, 4, 0, 0, 0], by: 'nnffffffffnnnn',
    hx: [0, 0, 0, -1, -1, 2, 3, -1, 0, 0, 0, 0, 0, 0], hy: [0, 0, -1, -1, -1, 0, 1, 0, 0, 0, 0, 0, 0, 0], tilt: [0, 2, 3, 4, 4, -5, -8, 5, -3, 0, 0, 0, 0, 0],
    out: [0, 1, 4, 8, 9, 9, 2, -2, 0, 0, 0, 0, 0, 0], trem: [0, 0, 1, 2, 3, 0, 4, 5, 6, 0, 0, 0, 0, 0], tr: [0, 0, 0, 0, 0, 0, 4, 4, 2, 1, 0, 0, 0, 0],
    eye: ['open', 'open', 'narrow', 'wide', 'wide', 'narrow', 'narrow', 'narrow', 'narrow', 'open', 'open', 'open', 'open', 'open'],
  },
  // bent double over her own torn side, sewing it, the hoop riding up over her back; then the long stitch pulled through
  mend: {
    rx: [-1, -3, -6, -7, -7, -2, 1, 1, 1, 1, 0, 0, 0, 0], ry: [4, 10, 14, 15, 16, 7, -2, -3, -2, 0, 1, 1, 0, 0], lean: [12, 32, 50, 56, 58, 24, -6, -10, -8, -4, -1, 0, 0, 0],
    near: [[19, -46], [19, -36], [17, -27], [13, -24], [19, -28], [19, -46], [17, -59], [17, -61], [17, -60], [18, -57], [20, -54], [20, -52], [21, -51], [21, -51]],
    ang: [26.6, -26.6, -63.4, -63.4, -63.4, 135, 180, 180, 180, 153.4, 116.6, 90, 63.4, 63.4], slip: [0, 0, 4, 0, 6, 6, 8, 8, 8, 6, 3, 1, 0, 0],
    far: [[22, -56], [14, -36], [6, -26], [3, -23], [4, -23], [12, -36], [9, -42], [8, -41], [8, -41], [12, -46], [18, -54], [22, -59], [24, -62], [25, -63]],
    hx: [0, -4, -9, -12, -11, -6, -2, 2, 1, 0, 0, 0, 0, 0], hy: [0, 0, -1, -2, -1, 1, 2, -2, 0, 1, 0, 0, 0, 0], tilt: [0, -5, -9, -11, -9, 4, 8, -4, 3, 0, 0, 0, 0, 0],
    head: ['level', 'down', 'down', 'down', 'down', 'level', 'back', 'back', 'level', 'level', 'level', 'level', 'level', 'level'],
    eye: ['open', 'narrow', 'narrow', 'shut', 'narrow', 'open', 'wide', 'wide', 'open', 'open', 'open', 'open', 'open', 'open'], work: 'side',
  },
  // the needle laid in a sling of thread and drawn to the shoulder like an arrow; let go; and hauled in hand over hand
  reel: {
    rx: [0, -4, -9, -12, -13, 0, 4, 3, 2, 3, -4, 3, -4, 0], ry: [0, 2, 4, 5, 5, 4, 5, 5, 4, 6, 3, 6, 3, 1], lean: [0, -7, -14, -19, -20, 6, 16, 14, 11, 18, -11, 18, -11, 0],
    near: [[18, -52], [5, -50], [-9, -47], [-17, -46], [-18, -46], [-20, -55], [-20, -50], [-15, -44], [2, -44], [23, -50], [4, -44], [23, -50], [4, -44], [20, -51]],
    far: [[25, -61], [23, -54], [18, -45], [14, -41], [13, -41], [29, -45], [33, -48], [32, -49], [30, -50], [6, -43], [23, -55], [6, -43], [23, -55], [25, -62]],
    ang: [63.4, 76, 76, 76, 76, null, null, null, null, null, null, null, null, 63.4], slip: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    hx: [0, 0, -1, -1, -1, 4, 3, -2, 0, 2, -2, 2, -2, 0], hy: [0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0], tilt: [0, 3, 5, 6, 6, -8, -6, 4, 0, -4, 4, -4, 4, 0],
    fF: [F0, [15, 3], [18, 0], [18, 0], [18, 0], [18, 0], [18, 0], [18, 0], [18, 0], [18, 0], [18, 0], [18, 0], [15, 2], F0], trem: [0, 0, 0, 1, 2, 3, 4, 5, 0, 0, 0, 0, 0, 0],
    head: ['level', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'down', 'back', 'down', 'back', 'level'],
    eye: ['open', 'narrow', 'narrow', 'narrow', 'narrow', 'wide', 'wide', 'open', 'open', 'open', 'open', 'open', 'open', 'open'], work: 'sling',
    gone: [null, null, null, null, null, [46, -37]],   // the point, as it leaves her
  },
  // the hoop hauled round her on its strap and held before her: whoever strikes it strikes the face
  ward: {
    rx: [-1, -3, -2, -2, -2, -3, -2, 0, 0, 0], ry: [3, 6, 8, 9, 10, 10, 9, 6, 3, 1], lean: [6, -4, 4, 10, 11, 9, 10, 5, 2, 0],
    near: [[8, -46], [8, -46], [8, -44], [2, -40], [2, -39], [1, -39], [2, -39], [8, -42], [8, -46], [18, -50]],
    far: [[14, -60], [12, -60], [20, -58], [20, -58], [20, -57], [19, -57], [20, -57], [20, -58], [18, -58], [24, -62]],
    ang: [63.4, 26.6, -26.6, -45, -45, -45, -45, -26.6, 26.6, 63.4], slip: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    at: [null, [-6, -58, 'three'], [14, -49, 'edge'], [27, -41, 'full'], [27, -40, 'full'], [26, -40, 'full'], [27, -40, 'full'], [14, -49, 'edge'], [-4, -60, 'three'], null], tilt: [6, 0, 0, 4, 0, -3, 0, 0, 0, 3],
    eye: ['narrow', 'narrow', 'narrow', 'narrow', 'narrow', 'narrow', 'narrow', 'narrow', 'open', 'open'], trem: [0, 0, 0, 3, 0, 0, 0, 0, 0, 0],
  },
  // she goes about: gathered in, the needle up out of the way, the hoop swinging edge-on (the game turns her on the second)
  turn: {
    rx: [-1, 0, -1], ry: [2, 3, 2], lean: [3, 0, -3], near: [[18, -50], [18, -49], [18, -50]], ang: [135, 180, 135], slip: [4, 6, 4], far: [[20, -58], [13, -54], [20, -58]],
    at: [[-12, -65, 'three'], [-1, -66, 'edge'], [-13, -66, 'three']], tr: [7, 17, 9], front: [-3, -7, -3],
  },
  // hand over hand: reach, heave, heave, and the other hand; then he is in, and the needle is hers again
  haul: {
    rx: [4, 0, -4, 4, 0, -4, -1, 0, 0, 0, 0, 0], ry: [5, 5, 6, 5, 5, 6, 4, 4, 3, 2, 1, 0], lean: [17, 2, -13, 16, 1, -14, 2, 6, 5, 3, 1, 0],
    near: [[26, -44], [15, -44], [1, -43], [3, -42], [14, -46], [25, -48], [20, -45], [18, -42], [18, -43], [19, -45], [20, -49], [21, -51]],
    far: [[8, -40], [16, -47], [23, -52], [28, -44], [16, -46], [2, -45], [18, -52], [21, -56], [23, -59], [24, -61], [25, -62], [25, -63]],
    ang: [null, null, null, null, null, null, null, 18.4, 26.6, 45, 63.4, 63.4], slip: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    hx: [3, 0, -3, 3, 0, -3, 1, 0, 0, 0, 0, 0], hy: [0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0], tilt: [-6, 1, 7, -6, 1, 7, -3, 2, 0, 0, 0, 0], fF: [[18, 0], [18, 0], [18, 0], [18, 0], [18, 0], [18, 0], [18, 0], [18, 0], [15, 2], F0, F0, F0],
    head: ['down', 'level', 'back', 'down', 'level', 'back', 'level', 'level', 'level', 'level', 'level', 'level'], work: 'haul', eye: ['open', 'open', 'wide', 'open', 'open', 'wide', 'open', 'open', 'open', 'open', 'open', 'open'],
  },
  hurt: {
    rx: [-3, -7, -6, -3, -1], ry: [1, 2, 3, 2, 1], lean: [-10, -21, -17, -7, -2], near: [[19, -58], [20, -66], [21, -60], [21, -54], [21, -51]], ang: [76, 116.6, 104, 76, 63.4], slip: [0, 0, 0, 0, 0],
    far: [[20, -50], [12, -40], [16, -44], [22, -54], [25, -61]], hx: [4, -3, -3, 1, 0], hy: [0, 2, 0, 0, 0], tilt: [-7, 11, 6, -4, 0], trem: [1, 2, 3, 4, 0], tr: [2, 5, 4, 2, 0], front: [2, 6, 4, 1, 0],
    head: ['back', 'back', 'back', 'level', 'level'], eye: ['wide', 'wide', 'wide', 'wide', 'open'],
  },
  // back out of his reach in one long glide, the point left in his way, the gown blown forward of her
  dodge: {
    rx: [1, 2, -2, -4, -4, -2, 0, 0], ry: [4, 7, 0, -3, -3, 2, 5, 1], lean: [6, 12, 16, 18, 16, 6, 2, 0], near: [[19, -47], [18, -43], [19, -46], [20, -49], [20, -49], [20, -46], [20, -46], [21, -50]],
    ang: [45, 26.6, 26.6, 45, 45, 45, 45, 63.4], slip: [0, 0, 0, 0, 0, 0, 0, 0], far: [[22, -58], [12, -44], [-2, -40], [-4, -42], [-2, -42], [10, -48], [20, -56], [25, -62]],
    hx: [0, 2, 4, 3, 1, -3, -2, 0], hy: [0, 1, -1, -2, -1, 2, 1, 0], tilt: [0, -4, -9, -7, -3, 7, 4, 0], air: [0, 0, 3, 6, 6, 1, 0, 0], tr: [0, 2, 9, 13, 11, 6, 2, 0], front: [0, 1, 5, 8, 8, 5, 2, 0],
    toes: [null, null, [13, 3], [15, 5], [14, 4], null, null, null], eye: ['open', 'narrow', 'narrow', 'narrow', 'narrow', 'open', 'open', 'open'],
  },
  // every seam goes
  death: {
    rx: [-3, -4, -3, -1, 0, 1, 2, 2, 2, 2], ry: [0, -2, 6, 14, 21, 26, 28, 30, 29, 29], lean: [-14, -20, -8, 12, 34, 58, 78, 92, 95, 95],
    near: [[19, -60], [20, -72], [22, -62], [26, -46], [32, -28], [35, -14], [35, -5], [34, -3], [34, -3], [34, -3]], far: [[20, -50], [2, -36], [16, -40], [22, -36], [28, -22], [30, -10], [30, -5], [30, -4], [30, -4], [30, -4]],
    hand: 'open',
    hx: [4, -4, 0, 0, 0, 0, 0, 0, 0, 0], tilt: [-6, 10, 6, -5, 9, 4, 0, 0, 0, 0], head: ['back', 'back', 'back', 'level', 'down', 'down', 'down', 'dead', 'dead', 'dead'],
    at: [null, null, [-20, -61, 1], [-23, -49, 1], [-27, -27, 1], [-29, -26, 1], [-33, -19, 1], [-37, -11, 1], [-37, -10, 1], [-37, -10, 1]], ys: [1, 1, 1, 1, 1, 1, 0.68, 0.36, 0.32, 0.32],
    rip: [0, 0.12, 0.28, 0.45, 0.65, 0.85, 1, 1.05, 1.08, 1.08], heap: [0, 0, 0, 0.1, 0.35, 0.7, 1, 1, 1, 1], tr: [1, 3, 6, 9, 13, 18, 22, 22, 22, 22],
    eye: ['wide', 'wide', 'wide', 'wide', 'open', 'open', 'narrow', 'narrow', 'narrow', 'shut'], trem: [1, 2, 3, 4, 5, 6, 0, 0, 0, 0],
    // the needle as it falls [grip x, y, lie]; the reel [x, y, how it lies]
    drop: [[21, -60, 90], [27, -54, 63.4], [30, -40, 26.6], [28, -24, 45], [18, -10, 76], [12, -3, 90], [13, -3, 90], [13, -3, 90], [13, -3, 90], [13, -3, 90]],
    reel: [null, null, null, [17, -76, 0], [31, -58, 1], [41, -24, 2], [47, -6, 3], [54, -6, 4], [58, -6, 2], [59, -6, 3]],
  },
};
function pose(k, f) {
  const j = f.j % 8, I = IDLE, p = { root: [0, 0], chest: 0, head: 0, hoop: [0, 0], far: [25, -63], near: [21, -51], needle: 63.4, slip: 0, by: 'n', turn: 0, footN: [3, 0], footF: [12, 0], sway: 0, lean: 0, h: { eye: 'open' }, face: 'level', work: 'hand' };
  if (f.walk) {
    // she glides: the shoulders level, the hem a slow pendulum, its gores opening in turn, a shoe set down under it at each step
    const s = f.stride, q = (j + 4) % 8, w = f.a, lag = [0, -1, -1, -1, 0, 1, 1, 1][j];
    p.root = [0, 0]; p.chest = [0, 0, -1, -1, 0, 0, -1, -1][j]; p.head = [0, 0, 1, 0, 0, 0, 1, 0][j]; p.lean = [2, 3, 3, 2, 1, 0, 0, 1][j];
    p.hoop = [[1, 0, -1, -2, -2, -1, 1, 2][j], [0, 1, 0, 0, 0, 1, 0, 0][j]]; p.h.tilt = [-3, 0, 2, 4, 4, 2, 0, -3][j]; p.h.trem = [1, 0, 2, 0, 3, 0, 4, 0][j];
    p.footN = [9 + s * STEP[j], -LIFT[j] * 0.7]; p.footF = [9 + s * STEP[q], -LIFT[q] * 0.7]; p.hemF = 11;
    p.sway = R(5 * sin(w + 0.6)); p.front = R(3 * cos(w * 1 + 2.4)) - 1; p.wave = [0.1, w]; p.step = 2; p.tr = -2 * lag;
    p.far = [25 + [0, 0, 1, 1, 0, 0, -1, -1][j], -61 + [0, 1, 1, 0, 0, -1, -1, 0][j]]; p.near = [21 + [1, 1, 0, -1, -1, -1, 0, 1][j], -50 + [0, 0, 1, 1, 0, 0, 0, 0][j]]; p.turn = j >> 1;
    return p;
  }
  const M = MOVES[f.name.replace(/2$/, '')];
  if (M) {
    const i = f.j, g = (n, d) => (M[n] ? M[n][i] ?? d : d);
    Object.assign(p, { root: [g('rx', 0), g('ry', 0)], lean: g('lean', 0), near: g('near', p.near), far: g('far', p.far), needle: M.ang ? M.ang[i] : null, slip: g('slip', 0), by: g('by', 'n'), hoop: [g('hx', 0), g('hy', 0)], hat: g('at', null), face: g('head', 'level'),
      footF: [g('fF', F0)[0], -g('fF', F0)[1]], footN: [g('fN', N0)[0], -g('fN', N0)[1]], air: g('air', 0), tr: g('tr', 0), front: g('front', 0), rip: M.rip ? M.rip[i] : undefined, heap: g('heap', 0), work: M.work || 'hand', hand: M.hand, drop: g('drop', null), reel: g('reel', null), gone: g('gone', null), toes: g('toes', null), turn: i & 3 });
    p.h = { eye: g('eye', 'open'), tilt: g('tilt', 0), out: g('out', 0), trem: g('trem', 0), ys: g('ys', 1) }; p.bulge = max(0, p.root[1]) * 0.55;
    if (f.name === 'needle' && i >= 6 && i <= 8) p.bulge = 1;
    return p;
  }
  p.chest = I.chest[j]; p.head = I.head[j] - I.chest[j]; p.hoop = [I.hoopx[j], I.hoop[j]]; p.far = [25 + I.farx[j], -63 + I.fary[j]]; p.near = [21, -51 + I.near[j]]; p.turn = I.turn[j]; p.h.blink = f.name === 'idle' && j === 6;
  return p;
}

// ---------------------------------------------------------------- painting
const tone = (Rp, v) => Rp[clamp(floor(v * Rp.length), 0, Rp.length - 1)];
const put = (L, x, y, c) => L.px(x + 140, y + 208, c);
const line = (L, a, b, c) => L.line(a[0] + 140, a[1] + 208, b[0] + 140, b[1] + 208, c);
// a slack thread a -> b, hanging `sag` px
function thread(L, a, b, sag, c = THR[3], c2 = THR[2]) {
  let q = a; const n = 8; for (let i = 1; i <= n; i++) { const t = i / n, p = [lerp(a[0], b[0], t), lerp(a[1], b[1], t) + sin(t * PI) * sag].map(R); line(L, q, p, i % 4 === 3 ? c2 : c); q = p; }
}

// ---- the hoop: two nested rings of turned wood, bound in tape, rayed with needles; the skins laced across it
// h: { tilt (deg, its top toward her back), sx, ys (seen edge-on, or lying back), flip, eye, out (how far its needles
// stand out), trem (they shake: the key's number) }
const RO = 26, RI = 21.5;
function ringPart(L, [cx, cy], h = {}) {
  const near = (an, a) => abs(((an - a - (h.tilt || 0) + 540) % 360) - 180), sx = h.sx || 1, ys = h.ys || 1;
  for (let y = -RO - 1; y <= RO; y++) for (let x = -RO - 1; x <= RO; x++) {
    const dx = (x + 0.5) / sx, dy = (y + 0.5) / ys, r = Math.hypot(dx, dy); if (r > RO + (ys < 1 ? 0.8 : 0) || r < RI - (sx < 1 ? (abs(dx) / r) * 3 : 0) - (ys < 1 ? 1.5 : 0)) continue;
    const lit = (dx * LIGHT[0] + dy * LIGHT[1]) / r, an = ((Math.atan2(dx, dy) * 180) / PI + 360) % 360;   // lit: does this side of the ring face the light
    // the outer hoop: a lit lip, the round of the wood, the dark where the two meet; the inner hoop, lit the other way about
    let i = r > 24.9 ? 4.4 + lit * 2.4 : r > 23.9 ? 4.6 + lit * 1.1 : r > 23 ? 1 : 3.6 - lit * 1.9, Rp = WOOD;
    const tape = [[196, 9], [236, 7], [284, 10], [334, 8], [18, 7]].find(([a, w]) => near(an, h.flip ? 360 - a : a) < w);
    if (tape && r > 23) { Rp = LINEN; i = (r > 24.9 ? 3 + lit * 1.2 : r > 23.9 ? 2.8 + lit : 1) - (near(an, h.flip ? 360 - tape[0] : tape[0]) > tape[1] - 2.4 ? 1 : 0); }
    put(L, cx + x, cy + y, Rp[clamp(R(i), 0, Rp.length - 1)]);
  }
}
const RAYS = [[153.43, 12], [180, 8], [206.57, 13], [225, 9], [243.43, 13], [270, 8], [296.57, 13], [135, 11]];
function rays(L, [cx, cy], h = {}) {
  RAYS.forEach(([a0, n0], q) => {
    const a = (h.flip ? 360 - a0 : a0) + (h.tilt || 0) + (h.trem ? [0, 4, -4, 3, -3, 4, 0, -4][(q * 3 + h.trem) % 8] : 0), n = n0 + (h.out || 0), sc = (v) => [v[0] * (h.sx || 1), v[1] * (h.ys || 1)];
    const u = dir(a), J = [-u[1], u[0]], P = (r) => { const v = sc([u[0] * r, u[1] * r]); return [cx + v[0], cy + v[1]]; }, a0p = P(RO - 2), a1 = P(RO + n), lit = J[0] * LIGHT[0] + J[1] * LIGHT[1] > 0 ? 1 : -1;
    line(L, a0p.map(R), a1.map(R), STEEL[5]);
    const b1 = P(RO + n * 0.62), o = abs(u[1]) >= abs(u[0]) ? [-lit * Math.sign(J[0]) || 1, 0] : [0, -lit * Math.sign(J[1]) || 1];
    line(L, add(a0p, o).map(R), add(b1, o).map(R), STEEL[3]);
    const e = a1.map(R); put(L, e[0], e[1], STEEL[6]);
    const c = P(RO + 1).map(R); for (const [x, y] of [[0, 0], [1, 0], [0, 1], [1, 1], [-1, 0], [0, -1]]) put(L, c[0] + x, c[1] + y, x + y > 0 ? GOLD[2] : GOLD[5]);
  });
}
// where the skins are laced: [angle, how far out]; between 285 and 5 they are not yet sewn home
const LACE = [[96, 19], [120, 19], [146, 19], [170, 19], [192, 19], [214, 19], [236, 19], [258, 18], [278, 15], [300, 11], [326, 12], [350, 15], [12, 18], [36, 19], [66, 19]];
// a point of the hoop, from its middle, once it has tilted (and lain back)
const turned = (h, x, y) => { const a = ((h.tilt || 0) * PI) / 180, c = cos(a), s0 = sin(a); return [x * c + y * s0, (-x * s0 + y * c) * (h.ys || 1)]; };
function skins(L, c, h = {}) {
  const tl = h.tilt || 0, ys = h.ys || 1, rot = (v) => [v[0], v[1] * ys];
  const pt = LACE.map(([a, r]) => { const v = rot([dir(a + tl)[0] * r, dir(a + tl)[1] * r]); return [c[0] + v[0], c[1] + v[1]]; }), poly = [];
  pt.forEach((q, i) => { const n = pt[(i + 1) % pt.length], m = mix(q, n, 0.5), d = sub(c, m), l = Math.hypot(...d) || 1; poly.push(q, add(m, [d[0] / l, d[1] / l], 0.6)); });
  const fp = poly.map((q) => [q[0] + 140, q[1] + 208]), co = cos((tl * PI) / 180), si = sin((tl * PI) / 180);
  sculpt(L, fp, HIDE, { bevel: ys < 1 ? 2 : 3, base: 0.62, contrast: 0.3, dome: 0.12, fn: (x, y, v) => {
    const sx = x - 140 - c[0], sy = (y - 208 - c[1]) / ys, wx = sx * co - sy * si, wy = sx * si + sy * co, seam = -9 + wy * 0.18;
    let q = v; for (let i = 0; i < pt.length; i++) { const u = dir(LACE[i][0]), s = wx * u[0] + wy * u[1], t = abs(-wx * u[1] + wy * u[0]); if (s > LACE[i][1] - 6 && t < 0.8) q -= 0.16; }
    if (wx < seam) return { c: tone(TAN, q + 0.1) };
    return { c: tone(HIDE, q) };
  } });
  for (let y = -17; y < 14; y++) { const [sx, sy] = tl || ys < 1 ? turned(h, -9 + y * 0.18, y).map(R) : [R(-9 + y * 0.18), y], m = ((y % 4) + 4) % 4; if (!L.a(c[0] + sx + 140, c[1] + sy + 208)) continue; put(L, c[0] + sx, c[1] + sy, TAN[1]); if (m === 0) { put(L, c[0] + sx - 1, c[1] + sy, WHITE[4]); put(L, c[0] + sx, c[1] + sy, WHITE[4]); put(L, c[0] + sx + 1, c[1] + sy, WHITE[4]); } }
  if (ys > 0.8) { const F = skew(FACES[h.eye || 'open'], [11, 15], tl), q = F.pad || 0; L.blit(F, c[0] - 11 - q + 140, c[1] - 15 - q + 208);
    if (h.blink) for (let x = 0; x < 14; x++) for (let y = 0; y < 6; y++) put(L, c[0] - 3 + x, c[1] - 11 + y, y === 5 && x > 1 && x < 12 ? THR[2] : HIDE[3]); }
  LACE.forEach(([a, r], i) => { if (ys < 0.5 && i % 2) return; const q = pt[i].map(R), loose = r < 17, s = loose ? 4 : 7; for (const d of loose || ys < 0.5 ? [0] : [-s, s]) { const v = rot([dir(a + tl + d)[0] * (RI - 0.5), dir(a + tl + d)[1] * (RI - 0.5)]); line(L, q, [c[0] + v[0], c[1] + v[1]].map(R), i & 1 ? THR[3] : THR[2]); } });
}
// edge-on: the two rims side by side with their brass clasp, the hide swelling out of them in profile, a needle up and one down
const PROFILE = [1, 2, 2, 2, 3, 3, 3, 2, 2, 2, 2, 3, 3, 4, 4, 3, 2, 2, 3, 3, 2, 3, 3, 2, 2, 3, 3, 2, 2, 1];
function hoopEdge(L, [cx, cy]) {
  for (const [x, y0, y1] of [[0, -38, -27], [-2, -34, -27], [0, 27, 33]]) for (let y = y0; y <= y1; y++) { put(L, cx + x, cy + y, STEEL[y === y0 && y < 0 || y === y1 && y > 0 ? 6 : 5]); if (y0 < 0 ? y > y0 + 4 : y < y1 - 3) put(L, cx + x - 1, cy + y, STEEL[3]); }
  PROFILE.forEach((w, i) => { for (let x = 0; x < w; x++) put(L, cx + 3 + x, cy - 15 + i, i === 20 || i === 21 ? THR[3] : HIDE[x === w - 1 ? (i < 19 ? 4 : 3) : 3]); });
  for (let y = -26; y <= 26; y++) for (let x = -3; x <= 2; x++) {
    if (abs(y) === 26 && (x === -3 || x === 2)) continue; const tape = [-19, -1, 16].some((q) => abs(y - q) < 3);
    put(L, cx + x, cy + y, tape ? LINEN[[1, 2, 2, 1, 3, 3][x + 3] - (abs(y % 3) === 1 && x > 0 ? 1 : 0)] : WOOD[[2, 3, 4, 1, 5, 6][x + 3]]);
  }
  for (let y = -28; y <= -24; y++) for (let x = -4; x <= 3; x++) if (!(y === -28 && (x < -2 || x > 1))) put(L, cx + x, cy + y, y === -26 && x > -3 && x < 2 ? GOLD[1] : GOLD[x > 1 ? 6 : x > -2 ? 5 : 3]);
}
// three quarters round: an oval, the rim that is nearest thick with its side showing, the hide a plain leaf in it
function hoopThree(L, [cx, cy]) {
  const ell = (x, y, rx, ry) => (x / rx) ** 2 + (y / ry) ** 2;
  for (let y = -27; y <= 26; y++) for (let x = -17; x <= 16; x++) {
    const X = x + 0.5, Y = y + 0.5; if (ell(X, Y, 16.4, 26.3) > 1) continue;
    const inn = ell(X + 1.6, Y, 11.4, 21.6), hide = ell(X + 1.4, Y, 9.3, 17.6), lit = (X * LIGHT[0] + Y * LIGHT[1]) / 24;
    if (inn < 1) { if (hide < 1) put(L, cx + x, cy + y, HIDE[hide > 0.8 ? (lit > 0.25 ? 4 : 2) : 3]); continue; }
    const side = X > 0 && ell(X, Y, 14.2, 25.6) > 1, k = ell(X + 0.6, Y, 13.4, 23.6);   // side: the thickness of the near rim
    const tape = X > 0 ? [-9, 14].some((q) => abs(y - q) < 2.6) : [-15, 8].some((q) => abs(y - q) < 2.6);
    put(L, cx + x, cy + y, tape ? LINEN[clamp(R((side ? 1 : 2.6) + lit), 0, 4)] : WOOD[clamp(R(side ? 2 : k > 1.12 ? 4.6 + lit * 2.4 : k > 0.96 ? 1 : 3.4 - lit * 1.6), 0, 7)]);
  }
  for (const [a, r0, r1] of [[52, 1, 1], [78, 1, 1], [104, 1, 1], [130, 1, 1], [230, 1, 1], [256, 1, 1], [282, 1, 1], [308, 1, 1]]) { const u = dir(a); line(L, [cx - 1.4 + u[0] * 9 * r0, cy + u[1] * 17 * r0].map(R), [cx - 1.6 + u[0] * 11 * r1, cy + u[1] * 21 * r1].map(R), THR[a > 180 ? 2 : 3]); }
  // all that shows of the tan half: two px of it down the far edge, and three of the big stitches
  for (let y = -15; y <= 14; y++) { let x = -11; while (x < 0 && ell(x + 1.9, y + 0.5, 9.3, 17.6) >= 1) x++; for (const i of [0, 1]) put(L, cx + x + i, cy + y, TAN[i ? 3 : 4]); if (y === -9 || y === 0 || y === 9) for (const i of [0, 1, 2]) put(L, cx + x + i, cy + y, WHITE[4]); }
  L.blit(FACE34, cx - 8 + 140, cy - 12 + 208);
}
// on its back: the hide one quiet tone, a few laces, the lid and the mouth
function lying(L, c, ys, lid) {
  const ry = 18 * ys; for (let y = -R(ry); y <= R(ry); y++) for (let x = -18; x <= 18; x++) { const q = (x + 0.5) ** 2 / 324 + (y + 0.5) ** 2 / (ry * ry); if (q > 1) continue; const seam = ys > 0.5 ? x + 8 - y * 0.18 : 9; put(L, c[0] + x, c[1] + y, abs(seam) < 0.6 ? (((y % 4) + 4) % 4 === 0 ? WHITE[3] : TAN[1]) : seam < 0 ? TAN[q > 0.82 && y > 0 ? 3 : 4] : HIDE[q > 0.82 ? (y < 0 ? 4 : 2) : 3]); }
  for (const a of ys > 0.5 ? [20, 60, 120, 160, 200, 240, 300, 340] : [60, 120, 240, 300]) { const u = dir(a); line(L, [c[0] + u[0] * 17, c[1] + u[1] * 17 * ys].map(R), [c[0] + u[0] * 22, c[1] + u[1] * 22 * ys].map(R), THR[a > 180 ? 2 : 3]); }
  const F = FALLEN[ys > 0.5 ? 'half' : lid]; L.blit(F, c[0] - (ys > 0.5 ? 8 : F.w >> 1) + 140, c[1] - (ys > 0.5 ? 7 : lid === 'shut' ? 4 : 3) + 208);
}
// the whole hoop on st, over what is there. h.view: edge | three | full (nothing: on its strap); h.flip: turned about, the face with it
function hoop(st, c, h, opt = {}) {
  if (h.view === 'edge') return st.part((L) => hoopEdge(L, c), opt);
  if (h.view === 'three') return st.part((L) => rays(L, c, { ...h, sx: 0.62, tilt: 0 }), opt).part((L) => hoopThree(L, c), opt);
  st.part((L) => rays(L, c, h), opt); st.part((L) => ringPart(L, c, h), opt);
  if (h.ys < 1) return st.part((L) => lying(L, c, h.ys, h.eye === 'shut' ? 'shut' : 'low'));
  if (!h.flip) return st.part((L) => skins(L, c, h));
  st.part((L) => { const M = new Img(L.w, L.h), m = [0, -100]; skins(M, m, { ...h, tilt: -(h.tilt || 0) }); for (let y = -24; y <= 24; y++) for (let x = -24; x <= 24; x++) { const v = M.get(m[0] + x + 140, m[1] + y + 208); if (v) put(L, c[0] - x, c[1] + y, v); } });
}
// the gown with nobody in it: one long low shape along the floor behind her, three gores of it, the seams open
function fallen(L, k) {
  const H = (x) => key([[-17, 0], [-13, 5], [-6, 9], [2, 11], [12, 13], [22, 12], [31, 12], [39, 9], [46, 6], [51, 0]], x) * k;
  for (let x = -17; x <= 50; x++) for (let y = -R(H(x)); y < 0; y++) {
    const d0 = x + 3 + y * 0.7, d1 = x - 17 + y * 0.5, g = d0 < 0 ? 0 : d1 < 0 ? 1 : 2, top = -y / (H(x) || 1), w = sin(y * 1.05 + x * 0.16 + g * 2);   // the folds run along it
    const v = clamp(0.42 + w * 0.3 + (top > 0.78 ? 0.24 : 0) - (y > -3 ? 0.16 : 0)), e = g === 0 ? d0 : g === 1 ? d1 : -9;
    const cl = g === 0 ? VELV[v < 0.34 ? 0 : v < 0.7 ? 1 : 2] : g === 1 ? (d0 > 3 && d0 < 8 ? GOLD[v < 0.3 ? 2 : v < 0.6 ? 4 : 5] : CLOTHS.scarlet(v + 0.1, 0, -20)) : CLOTHS.plaid(v + 0.04, x, y);
    put(L, x, y, e > -1.1 && e < 0 ? ((y + 12) % 5 === 1 ? WHITE[3] : INK) : cl);
  }
}

// ---- the gown: a cone of folds from the waist to the hem, pieced over with other people's cloth
const WARP = (u, t) => u + 0.02 * sin(t * 5 + u * 6);
const FOLDS = [0, 0.17, 0.38, 0.56, 0.78, 1.001];
// which cloth is at (u 0 back .. 1 front, t 0 waist .. 1 hem)
const PIECE = (u, t) => (u > 0.6 + t * 0.06 ? (t < 0.42 + (u - 0.6) * 0.25 ? 'plaid' : 'brick') : u > 0.25 + t * 0.03 ? (t < 0.5 - (u - 0.25) * 0.3 ? 'velvet' : 'scarlet') : t < 0.6 + u * 0.5 ? 'tick' : 'velvet');
const CLOTHS = {
  velvet: (v) => VELV[v < 0.3 ? 0 : v < 0.52 ? 1 : v < 0.74 ? 2 : 3],
  scarlet: (v, s, y) => (y > -10 && y < -4 ? tone(GOLD, v * 0.75 + (y === -7 ? 0.05 : 0.22) - (y === -5 ? 0.2 : 0)) : SCAR[v < 0.26 ? 1 : v < 0.46 ? 2 : v < 0.76 ? 3 : 4]),
  rose: (v, s, y) => { const m = (R(s) + (floor(y / 4) & 1) * 3) % 6 === 0 && ((y % 4) + 4) % 4 < 2; return ROSE[clamp((v < 0.3 ? 0 : v < 0.56 ? 1 : v < 0.84 ? 2 : 3) + (m ? 1 : 0), 0, 3)]; },
  plaid: (v, s, y) => { const a = ((R(s) % 7) + 7) % 7, b = ((y % 7) + 7) % 7; if (a === 5 || b === 5) return D.parch[clamp((v < 0.4 ? 1 : v < 0.72 ? 2 : 3) + (a === b ? 1 : 0), 0, 4)]; return CARP[clamp((v < 0.3 ? 1 : v < 0.56 ? 2 : v < 0.84 ? 3 : 4) - (a < 2 ? 1 : 0) - (b < 2 ? 1 : 0), 0, 5)]; },
  brick: (v, s, y) => {   // a flowered brocade: a small lit cross in a staggered row
    const r = floor(y / 5), a = (((R(s) + (r & 1) * 4) % 8) + 8) % 8 - 3, b = ((y % 5) + 5) % 5 - 2, m = abs(a) + abs(b);
    const i = v < 0.3 ? 1 : v < 0.62 ? 2 : 3; return RUST[m === 0 ? i + 1 : m === 1 ? min(4, i + 1) : i - (i === 3 && v < 0.74 ? 1 : 0)]; },
  tick: (v, s) => (((R(s) % 4) + 4) % 4 === 0 ? D.parch[v < 0.4 ? 1 : v < 0.7 ? 2 : 3] : RUST[v < 0.3 ? 0 : v < 0.55 ? 1 : v < 0.8 ? 2 : 3]),
};
// p: root (its waist), footN/footF, sway (the train's swing), and in the clips: bulge (she crouches: it spreads), front
// (how far its fore edge swings), tr (the train trails), air (off the floor), wave [how much, phase] (the gores opening
// in turn), rip (0..1: every stitch gone and the cloths parting), heap (0..1: nobody in it)
const PART = { tick: -13, velvet: -7, scarlet: 0, plaid: 10, brick: 18 };
function skirt(L, p) {
  const [rx, ry] = p.root, air = p.air || 0, top = R(-45 + ry), H = -air - top, fr = p.hemF ?? max(p.footN[0], p.footF[0]), sw = p.sway, bu = (p.bulge || 0), tr = p.tr || 0, sf = p.front || 0, hp = p.heap || 0;
  const mound = (t, w) => w * Math.sqrt(1 - (1 - min(1, t * 0.9 + 0.1)) ** 2);
  const L0 = (t) => key([[0, -2 + rx], [0.08, -8 + rx], [0.2, -12 + rx - bu * 0.4], [0.34, -14 + rx - bu * 0.8], [0.55, -17 + rx * 0.6 - sw * 0.4 - bu + tr * 0.4], [0.8, -22 - sw * 0.5 - bu * 0.8 + tr * 0.7], [0.93, -29 - sw * 0.5 + tr], [1, -36 - sw * 0.5 + tr]], t);
  const R0 = (t) => key([[0, 7 + rx], [0.12, 9 + rx], [0.3, 10 + rx + bu * 0.6 + sf * 0.2], [0.55, 12 + rx + bu + (fr - 12) * 0.35 + sf * 0.5], [0.8, 15 + bu * 0.8 + (fr - 12) * 0.7 + sf * 0.9], [1, 18 + (fr - 12) + sf]], t);
  const xl = (t) => (hp ? lerp(L0(t), 6 - mound(t, 25), hp) : L0(t)), xr = (t) => (hp ? lerp(R0(t), 6 + mound(t, 27), hp) : R0(t));
  const C = new Map(), rip = p.rip || 0, wv = p.wave;
  for (let y = top; y < -air; y++) {
    const t = (y - top) / (H - 1), a = xl(t), b = xr(t);
    for (let x = R(a); x < R(b); x++) {
      const u0 = (x + 0.5 - a) / (b - a), u = WARP(u0, t) + (wv ? wv[0] * t * 4 * u0 * (1 - u0) * sin(u0 * 7 + wv[1]) : 0);
      let g = 0; while (g < 4 && u > FOLDS[g + 1]) g++;
      const c = (u - FOLDS[g]) / (FOLDS[g + 1] - FOLDS[g]);
      if (!hp && !air && u0 > 0.4 && y > -2 - (p.step || 0) - (c < 0.22 || c > 0.88 ? 1 : 0) - (u0 > 0.55 ? 1 : 0)) continue;   // the front clears the floor, its hem scalloped by the folds
      if (air && y > -air - 1 - (c < 0.22 || c > 0.88 ? 2 : 0)) continue;
      // each fold swells toward the light and drops into the one behind it; the waist gathers tight, the train lies in shadow
      let v = c < 0.14 ? 0.16 : 0.42 + 0.42 * sin((c - 0.14) * 3.3) * (0.6 + 0.4 * t) + 0.12 * (u - 0.5) - (c > 0.9 ? 0.16 : 0);
      if (t < 0.07) v -= 0.2; else if (((g * 7) % 5) / 10 + 0.12 > t && c > 0.45 && c < 0.6) v -= 0.22;
      if (u < 0.2 && t > 0.7) v -= 0.06;
      if (hp > 0.3) v += 0.24 * sin(t * 9 + g * 2.1) * hp - (t > 0.8 ? 0.1 : 0) + (t < 0.3 ? 0.2 : 0);   // rumpled where it has fallen
      const q = PIECE(u, t); C.set(x + y * 4096, [q, CLOTHS[q](v, u * 34, y + air)]);
    }
  }
  const at = (n) => C.get(n)?.[0], out = new Map(), lay = (x, y, c, q) => { if (y < 0) out.set(x + (rip ? R(PART[q] * rip * (0.4 + 0.6 * ((y - top) / H))) : 0) + y * 4096, c); };
  for (const q of ['velvet', 'tick', 'brick', 'plaid', 'scarlet']) for (const [n, [w, c]] of C) if (w === q) { const y = R(n / 4096); lay(n - y * 4096, y, c, q); }
  // the soldier's buttons, and what has replaced them
  for (const [t, a, b] of [[0.6, GOLD[6], GOLD[3]], [0.7, STEEL[5], STEEL[3]], [0.8, WHITE[4], WHITE[2]]]) { if (hp > 0.3) break; const y = R(top + t * (H - 1)), x = R(lerp(xl(t), xr(t), 0.45)); for (const i of [0, 1]) { lay(x + i, y, a, 'scarlet'); lay(x + i, y + 1, b, 'scarlet'); lay(x + i, y + 2, SCAR[0], 'scarlet'); } }
  // the seams: a cut dark line, run together in big white stitches (once she is ripped, only the odd one hangs on)
  for (const [n, [q]] of C) {
    const y = R(n / 4096), x = n - y * 4096, f = at(n + 1), d = at(n + 4096), gone = p.rip !== undefined && ((y * 7 + x * 3) % 11) > (rip ? 1 : 5);
    if (f && f !== q) { lay(x, y, INK, q); if (((y % 5) + 5) % 5 < 3 && !gone) lay(x, y, WHITE[3], q); }
    else if (d && d !== q && at(n + 1) === q && at(n - 1) === q) { const m = ((x % 4) + 4) % 4; lay(x, y, INK, q); if (m < 1 && !gone && at(n + 2) === q && at(n - 2) === q) for (const e of [-1, 0, 1]) lay(x, y + e, WHITE[3], q); }
  }
  for (const [n, c] of out) { const y = R(n / 4096); put(L, n - y * 4096, y, c); }
}
const lift1 = (Rp) => Rp.map((_, i) => Rp[min(Rp.length - 1, i + 1)]);
function shoe(L, [x, y], far) {
  const c = far ? HAIR : lift1(HAIR), X = R(x), Y = R(y);
  for (let i = 0; i < 9; i++) for (let h = 0; h < (i < 4 ? 4 : i < 6 ? 3 : i < 8 ? 2 : 1); h++) put(L, X + i, Y - 1 - h, h === 0 ? INK : c[clamp((i > 2 && i < 7 ? 3 : 2) + (h > 1 ? 1 : 0), 0, 5)]);
}

// the needle: rigid, sixteen px of eye and forty-two of point about the grip (slip: she has it that much farther down)
const LONG = 42, BUTT = 16;
function needleOn(st, L, q, ang, slip = 0) {
  if (ang === 63.4 && !slip) {   // the lie she carries it at: cut by hand, two along to one down
    const n = LONG, u = dir(ang), pt = (s) => add(q, u, s);
    line(L, pt(0).map(R), pt(n).map(R), STEEL[5]); line(L, add(pt(0), [0, 1]).map(R), add(pt(n * 0.7), [0, 1]).map(R), STEEL[3]); line(L, add(pt(0), [0, -1]).map(R), add(pt(n * 0.3), [0, -1]).map(R), STEEL[6]);
    for (let y = -4; y <= 4; y++) for (let x = -20; x <= 0; x++) { const X = R(q[0]) + x, Y = R(q[1] + (x * u[1]) / u[0]) + y, s = (x * u[0] + (y + (x * u[1]) / u[0]) * u[1]); const eye = s > -14.5 && s < -5, up = eye ? -2 : -1; if (s < -16 || s > 1 || y < up || y > 1) continue; put(L, X, Y, eye && s > -13 && s < -6.5 && (y === -1 || y === 0) ? INK : y === up ? STEEL[6] : y === 1 ? STEEL[3] : STEEL[5]); }
    const e = pt(n).map(R); put(L, e[0], e[1], STEEL[6]); return;
  }
  const u = dir(ang), n = [-u[1], u[0]], O = [R(q[0]) + 140.5, R(q[1]) + 208.5], lit = n[0] * LIGHT[0] + n[1] * LIGHT[1] > 0 ? 1 : -1;
  for (let y = -62; y <= 62; y++) for (let x = -62; x <= 62; x++) {
    const s = x * u[0] + y * u[1] + slip, t = (x * n[0] + y * n[1]) * lit; if (s < -BUTT || s > LONG) continue;
    const eye = s > -14.5 && s < -5, w = eye ? 2.3 : s < -14.5 ? 1.2 : s < 16 ? 1.45 : s < 32 ? 1.05 : 0.6; if (abs(t) > w) continue;
    L.px(O[0] + x, O[1] + y, eye && s > -13 && s < -6.5 && abs(t) < 1.1 ? INK : s > 38 || t > 0.55 ? STEEL[6] : t < -0.55 ? STEEL[3] : STEEL[5]);
  }
}

export function draw(k, f) {
  const st = stage(k, f), p = pose(k, f), rt = p.root, ch = [rt[0], rt[1] + p.chest];
  // the waist is the hinge: a point of the upright body, once she leans
  const la = (p.lean * PI) / 180, lc = cos(la), ls = sin(la), T = (x, y) => (p.lean ? [3 + (x - 3) * lc - (y + 43) * ls + ch[0], -43 + (x - 3) * ls + (y + 43) * lc + ch[1]] : [x + ch[0], y + ch[1]]);
  const hb = p.lean ? (() => { const q = T(-17, -67); return [q[0], q[1] - p.chest]; })() : [-17 + rt[0], -67 + rt[1]], hoopOn = !p.hat, h = { ...p.h };
  const hc = (p.hat ? [p.hat[0] + p.hoop[0], p.hat[1] + p.hoop[1]] : [hb[0] + p.hoop[0], hb[1] + p.hoop[1]]).map(R), warding = p.hat && f.ward !== undefined;
  if (p.hat && p.hat[2] !== 1) h.view = p.hat[2]; if (warding) h.flip = h.view === 'full';
  // the hoop
  if (!warding) hoop(st, hc, h);
  // the needle where she let it fall, the reel where it rolls, the thread it pays out
  if (p.drop) st.part((L) => needleOn(st, L, p.drop, p.drop[2]), { sep: INK });
  // the far arm: a velvet sleeve, a fall of lace, the hand that draws the thread
  const shF = T(7, -55), aF = ikp(shF, p.far, 13, 12, 1), farHand = p.hand || 'pinch', farN = p.by === 'f' && p.needle !== null;
  const far = [aF.end[0], aF.end[1]].map(R), tip = p.hand ? far : [far[0] + 2, far[1] - 6];
  st.part((L) => { st.limb(L, shF, aF.mid, 3.4, 2.6, VELV, { base: 0.36 }); st.limb(L, aF.mid, aF.end, 2.6, 1.9, VELV, { base: 0.42 });
    const c = joint(st.P(aF.end), angOf(aF.mid, aF.end)); sculpt(L, c.pts([[-4, -2], [0, -3.4], [0.5, -1], [-0.6, 0], [0.5, 1.2], [0, 3.4], [-4, 2]]), G.linen, { bevel: 1.5, base: 0.6 }); }, { sep: INK });
  if (p.toes) st.part((L) => { for (const [x, y] of [[p.toes[0], 0], [p.toes[0] - 9, 0]]) L.blit(TOE.img, x - TOE.pivot[0] + 140, y - TOE.pivot[1] - 1 + 208); });   // she is off the floor, but only just: the toes drag
  else if (!(p.heap >= 1)) st.part((L) => { shoe(L, p.footF, true); shoe(L, p.footN, false); });
  st.part((L) => (p.heap >= 1 ? fallen(L, [1.18, 1.06, 1, 1][f.j - 6] ?? 1) : skirt(L, p)), { sep: INK });
  // the bodice: velvet, a scarlet front with buttons that do not match, the hoop's straps
  st.part((L) => {
    const B = T;
    st.form(L, [B(2, -60), B(7, -60), B(10, -55), B(11, -51), B(9, -46), B(8, -43), B(-2, -43), B(-3, -47), B(-5, -52), B(-4, -57)], VELV, { bevel: 4, base: 0.42, contrast: 0.42 });
    st.form(L, [B(6, -60), B(9, -57), B(11, -53), B(10, -49), B(8, -44), B(4, -44), B(5, -51)], SCAR, { bevel: 2.5, base: 0.55, contrast: 0.4 });
    for (let y = -59; y < -43; y++) { const x = R(y < -51 ? 5 : lerp(5, 4, (y + 51) / 7)), q = T(x, y).map(R); put(L, q[0], q[1], ((y % 5) + 5) % 5 < (p.rip ? 1 : 3) ? WHITE[3] : SCAR[0]); }
    { const q = T(8, -57).map(R); for (const i of [0, 1]) { put(L, q[0] + i, q[1], GOLD[6]); put(L, q[0] + i, q[1] + 1, GOLD[4]); } }
    if (p.heap > 0.5) return;
    // her belt: a dead man's arms about her waist, the hands clasped
    const bt = -46 + ch[1]; for (let x = -3; x < 4; x++) for (let y = 0; y < 4; y++) put(L, x + ch[0], bt + y, ZB.rag[y === 0 ? 4 : y === 3 ? 1 : 3 - (x < 0 ? 1 : 0)]);
    L.blit(CLASP, ch[0] + 2 + 140, bt + 208);
    // the strap that holds the hoop
    if (hoopOn) for (let i = 0; i < 9; i++) for (let y = 0; y < 3; y++) put(L, -3 - i + ch[0], bt - 1 + y + R(i * 0.35), i === 3 || i === 5 ? GOLD[y ? 3 : 5] : i === 4 && y === 1 ? INK : i === 4 ? GOLD[4] : LEA[y === 0 ? 4 : y === 1 ? 3 : 1]);
  }, { sep: INK });
  // the head: level, pitched forward, thrown back; the neck stitched round
  const hq = T(6, -63), hd = [hq[0], hq[1] + p.head], hr = hd.map(R), HD = HEADS[p.face], bare = !!p.reel, up = p.face === 'back' ? -14 : p.face === 'down' || p.face === 'dead' ? 14 : 0;
  st.part((L) => { for (let y = -65; y < -57; y++) { const q = T(4, y), dx = p.lean ? R(q[0]) : 4 + ch[0], dy = p.lean ? R(q[1]) : y + ch[1]; for (let x = 0; x < 5; x++) { put(L, dx + x, dy, x < 1 ? SKIN[1] : x < 3 ? SKIN[2] : SKIN[3]); if (y === -60) put(L, dx + x, dy, x & 1 ? THR[2] : SCAR[1]); } } }, { sep: INK });
  const rl = [hr[0] - 1 + (up ? (up < 0 ? -3 : 4) : 0), hr[1] - 11 + (up > 0 ? 1 : up < 0 ? 0 : 0)];
  if (!bare) st.part((L) => { const I = skew(REEL.img, REEL.pivot, -up * 1.2), q = I.pad || 0; L.blit(I, rl[0] - REEL.pivot[0] - q + 140, rl[1] - REEL.pivot[1] - q + 208); }, { sep: INK, sepAll: true });
  st.part((L) => L.blit(HD.img, hr[0] - HD.pivot[0] + 140, hr[1] - HD.pivot[1] + 208), { sep: INK, sepAll: true });
  // the threads: reel -> far hand -> the needle's eye
  const held = p.needle !== null && !p.drop, hold = p.by === 'f' ? far : p.near, nu = held ? dir(p.needle) : [0, 0], eyeP = held ? add(hold, nu, -10 - p.slip).map(R) : null, pointP = held ? add(hold, nu, LONG - p.slip) : null;
  const rs = up ? [rl[0] + 5, rl[1] - 6] : [hd[0] + 4, hd[1] - 17];
  if (!bare && !warding && p.work !== 'side') st.part((L) => thread(L, rs, tip, f.name === 'hurt' ? 9 : 4));
  if (p.gone) st.part((L) => { needleOn(st, L, p.gone, 76, LONG); thread(L, far, [p.gone[0] - 50, p.gone[1] - 12], 4); }, { sep: INK });   // let go, and not yet clear of her
  if (farN) st.part((L) => { needleOn(st, L, far, p.needle, p.slip); }, { sep: INK });
  st.part((L) => { const H = HANDS[farN ? 'grip' : farHand]; L.blit(H.img, far[0] - H.pivot[0] + 140, far[1] - H.pivot[1] + (farN ? 0 : farHand === 'pinch' ? 0 : 0) + 208); }, { sep: INK });
  // the hoop hauled round before her
  if (warding) st.part((L) => needleOn(st, L, p.near, p.needle, p.slip), { sep: INK });
  if (warding) hoop(st, hc, h, { sep: INK });
  // the near arm: the soldier's sleeve, epaulette and cuff; the needle
  const shN = T(-1, -55), aN = ikp(shN, p.near, 13, 12, 1);
  st.part((L) => { st.limb(L, shN, aN.mid, 4.4, 3.2, SCAR, { belly: 0.25 }); st.limb(L, aN.mid, aN.end, 3, 2.2, SCAR, {}); const c = joint(st.P(aN.end), angOf(aN.mid, aN.end)); sculpt(L, c.pts([[-5, -3], [-1, -3], [-1, 3], [-5, 3]]), GOLD, { bevel: 1.5, base: 0.6 });
    // the epaulette and its bullion
    const [ex, ey] = shN.map(R); for (let x = -5; x < 5; x++) { const h1 = R(4.5 - (x * x) / 9); put(L, ex + x, ey - h1, GOLD[x > -1 ? 6 : 5]); put(L, ex + x, ey - h1 + 1, GOLD[x > -1 ? 5 : 4]); put(L, ex + x, ey - h1 + 2, GOLD[2]); if (x & 1) { put(L, ex + x, ey - h1 + 3, GOLD[5]); put(L, ex + x, ey - h1 + 4, GOLD[4]); } } }, { sep: INK });
  const near = [aN.end[0], aN.end[1]].map(R), mine = held && p.by !== 'f' && !warding;
  if (mine) st.part((L) => { needleOn(st, L, p.near, p.needle, p.slip); if (p.work === 'hand') thread(L, tip, eyeP, 0); }, { sep: INK });
  if (farN) st.part((L) => thread(L, eyeP, [near[0] + 1, near[1] - 2], 0));                                  // hauled taut between her hands
  if (p.work === 'side' && held) st.part((L) => thread(L, eyeP, T(5, -42).map(R), f.j > 5 ? 0 : 3));          // out of her own side
  if (p.work === 'sling' && f.j > 0 && f.j < 5) st.part((L) => { const a = [far[0] + 1, far[1] - 3], b = [near[0] + 1, near[1]]; thread(L, a, add(b, [0, -2]), 0); thread(L, add(a, [0, 5]), add(b, [0, 2]), 0); });
  st.part((L) => { const H = HANDS[p.hand === 'open' || (p.work === 'sling' && f.j > 4 && f.j < 9) ? 'open' : 'grip'], left = aN.end[0] < aN.mid[0] - 3; L.blit(H.img, near[0] - (left ? H.img.w - 1 - H.pivot[0] : H.pivot[0]) + 140, near[1] - (H === HANDS.grip ? 3 : H.pivot[1]) + 208, { flip: left }); }, { sep: INK });
  if (p.work === 'haul' && f.j < 6) st.part((L) => thread(L, [near[0] + 1, near[1]], [far[0] + 1, far[1] - 2], 2));   // the thread between her two hands
  if (p.reel) st.part((L) => { const [x, y, r] = p.reel, I = r < 2 ? skew(REEL.img, REEL.pivot, -r * 24 - 14) : DISC[(r - 2) % 3], q = I.pad || 0; if (f.j > 5) { for (let u = -14; u < x - 3; u++) put(L, u, -1 - (((u + 40) >> 3) % 3 === 1 ? 1 : 0), ((u + 40) >> 2) & 1 ? THR[3] : THR[2]); } else thread(L, [x - 3, y + 3], hd.map(R).map((v, i) => v + [4, -2][i]), 2); L.blit(I, x - 5 - q + 140, y - 5 - q + 208); }, { sep: INK });
  strike(st, k, f, p, { far, near, pointP, eyeP, T });
  if (pointP) { if (f.tip || !f.live) st.aim(pointP); } else st.aim([52, -36]);
  const top = min(-34, R(hd[1]) - 8), bx = R(rt[0] * 0.6), full = hoopOn, anch = { sash: T(-6, -45), far: p.work === 'haul' && near[0] > far[0] ? [near[0] + 2, near[1]] : tip, near };
  if (full || h.view === 'full') { anch.hoop = hc; anch.turn = [h.tilt || 0, h.flip ? 1 : 0]; if (h.eye === 'open' && !h.blink) anch.look = [1, 1]; }
  { const w = h.view === 'edge' ? 0.12 : h.view === 'three' ? 0.55 : h.flip ? -1 : 1, v = (a, r) => { const u = dir(a + (h.view === 'edge' || h.view === 'three' ? 0 : (h.tilt || 0) * w)); return [hc[0] + u[0] * r * w, hc[1] + u[1] * r * (h.ys || 1)]; }; anch.thA = v(306, RI); anch.thB = v(334, RI); }   // the loose laces go round with it
  if (held) anch.eye = eyeP;
  return st.done({ keep: (c) => KEEP.has(c), body: f.name === 'death' ? [-15, -R(max(14, 71 - rt[1] * 1.6)), 30, R(max(14, 71 - rt[1] * 1.6))] : [-15 + bx, top, h.view === 'full' ? 62 - bx : 30, -top], anch });   // (held before her, the hoop is what is struck)
}
// where each blow lies, and the steel light it leaves
const STREAK = [STEEL[3], STEEL[4], STEEL[5], STEEL[6]];
function strike(st, k, f, p, { far, near, pointP, T }) {
  if (!pointP) return; const j = f.j, back = (v, n) => add(v, dir(p.needle), -n), cut = (c, r, a0, a1, w, side) => st.under((L) => smear(L, arc(st.P(c), r, a0, a1, 14), w, STREAK, { side, hard: true }));
  if (f.name === 'needle' && j === 6) st.under((L) => smear(L, [0, 1, 2, 3, 4].map((i) => st.P(back(pointP, 40 - i * 9.8))), 4, STREAK, { side: -1, hard: true }));
  if (f.name === 'needle' && f.live) st.hit(back(pointP, 34), back(pointP, 4), 4);
  if (f.name === 'stitch' && f.live) { if (j === 6) cut([15, -56], 34, 166, 106, 5, 1); st.hit(back(pointP, 28), back(pointP, 5), 5); }
  if (f.name === 'mend' && f.live) { if (j === 6) st.under((L) => smear(L, [0, 1, 2, 3, 4].map((i) => st.P([pointP[0] + 1, pointP[1] + 44 - i * 10.8])), 4, STREAK, { side: 1, hard: true })); st.hit(back(pointP, 30), back(pointP, 5), 5); }
  st.aim(pointP);
}

// ---------------------------------------------------------------- what flies, and what the runtime lays over her
export function props(atlas, k) {
  const inPal = new Set(); (function walk(o) { for (const v of Object.values(o)) { if (typeof v === 'number') inPal.add(v); else if (v && typeof v === 'object') walk(v); } })(PAL);
  const frame = (name, paint, oy = 0, plain = false) => { const st = stage(k, { live: 0 }); paint(st); let F = st.frame; if (!plain) F = st.done({ keep: (c) => KEEP.has(c) }).F; const I = F.img; for (let n = 0; n < I.d.length; n++) if (I.d[n] && !inPal.has(I.d[n])) I.d[n] = INK; atlas.add(name, I, { ox: F.ox, oy: F.oy + oy }); };
  // a needle out of the halo, its tail of thread snaking behind it; it lies the way it flies (level, falling, rising)
  const TAIL = [0, 1, 2, 1, 0, -1, -2, -1];
  for (const [nm, a] of [['shot', 90], ['pind', 63.4], ['pinu', 116.6]]) for (let i = 0; i < 3; i++) frame(nm + i, (st) => st.part((L) => {
    const u = dir(a), at0 = (s0, t = 0) => [u[0] * s0, -40 + u[1] * s0 + t].map(R); let q = at0(-9);
    for (let x = 2; x < 20; x += 2) { const b = at0(-9 - x, TAIL[((x >> 1) + i * 3) % 8] * min(1, x / 6)); line(L, q, b, x % 6 === 4 ? THR[2] : THR[3]); q = b; }
    for (let s0 = -9; s0 <= 11; s0 += 0.5) { const b = at0(s0); if (s0 < 6) put(L, b[0], b[1] + 1, STEEL[3]); if (s0 < -4) put(L, b[0], b[1] - 1, STEEL[6]); }
    for (let s0 = -9; s0 <= 11; s0 += 0.5) { const b = at0(s0); put(L, b[0], b[1], s0 > -8 && s0 < -5 ? INK : s0 < -4 ? STEEL[5] : STEEL[6]); }
  }), -40);
  // the long needle itself, let go: point first, a little down
  frame('harp0', (st) => st.part((L) => needleOn(st, L, [0, -60], 76, LONG)), -60);
  // the lid of the hoop's eye, shut hard (laid over the open one when a blow lands on it)
  frame('lid', (st) => { const t = rows(MOODS.shut[1]); st.part((L) => { for (let y = 0; y < 7; y++) for (let x = 8; x < 23; x++) { const c = t[y][x]; put(L, x - 11, y - 11 - 60, c && c !== '.' ? LEG[c] : x < 10 && (y < 2 || y > 5) ? 0 : HIDE[3]); } }); }, -60, true);
  // the ground sewn up: a puckered seam, the big stitches across it, a needle left standing in the last
  for (let i = 0; i < 4; i++) frame('seam' + i, (st) => st.part((L) => {
    const n = [3, 6, 9, 9][i], w = 5; for (let x = -23; x <= 23; x++) { const d = abs(x) > 19 ? 0 : abs(x) > 12 ? 1 : 2; for (let y = 0; y <= d; y++) put(L, x, -1 - y, y === d ? THR[2] : SCAR[y ? 0 : 1]); }
    for (let q = 0; q < n; q++) { const x = -21 + q * w; for (let y = 0; y < 6; y++) { const X = x + (y >> 1) - 1; put(L, X, -y, i === 3 ? THR[1] : THR[3]); put(L, X + 1, -y, i === 3 ? THR[0] : y > 3 ? THR[4] : THR[2]); } }
    if (i < 3) { const x = -21 + n * w - 4; for (let y = 0; y < 17; y++) { const X = x + 3 + (y >> 2); put(L, X, -y - 2, STEEL[6]); if (y > 5) put(L, X + 1, -y - 2, STEEL[y > 12 && y < 16 ? 5 : 3]); } }
  }));
}
