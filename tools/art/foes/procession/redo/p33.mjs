// The Backward Man (Black Procession 33, the Hall of Mirrors). A tall, stiff, correct gentleman, put on backwards. It is
// his back that comes at you: the broad black frock coat, its centre seam, the half-belt and its two gold buttons, the
// two long tails swinging out before him to the calf. His knees break backward like a bird's, his toes point where he
// has been and his red heels where he is going. One arm is folded across his own back, palm out; the other holds up a
// tall gilt hand-mirror, and in the glass, right way round and warm and frightened, is the man himself. Only the head
// has been screwed right round on its wrung neck to look at you, hat straight, powdered, the smile put in upside down.
// Faces (that is: travels) right, soles on y = 0. Painted on the redo stage (_stage.mjs): head and hat, the glass, the
// hands and the shoes are hand-pixelled grids (their tilts are drawn or slid row by row, never turned); the coat is
// cut in snapped frames. The cravat's ends and the long under-tails are runtime cloth (src/foes/procession_arts/p33.js).
// The coat's long under-tails and the cravat's ends are runtime cloth (src/foes/procession_arts/p33.js): draw() only says
// where they hang. The bones, the head and the glass are rigid: the glass is always carried upright, whatever he does.
import { movement } from '../timing.mjs';
import { stage, joint, sculpt, smear, arc, angOf, ikp, add, sub, dir, len, at, mix, dim, grid, Img, R, sin, cos, abs, min, max, floor, INK, PAL } from './_stage.mjs';

// A blow's box may be less than what is painted, never more: cut to the band the answers to the first one leave free (top, low: heights
// over the floor; near, far: px from where it set out, its own steps counted in), so that what beat the old blow beats this one.
function cutTo(st, f, { top = -999, low = 0, near = -999, far = 999 }) {
  const go = Math.round((f.reach || 0) * Math.min(1, Math.max(0, (f.j - 4) / 4)));
  st.boxes.splice(0, st.boxes.length, ...st.boxes.map(([x, y, w, h]) => { const x0 = Math.max(x, near - go), y0 = Math.max(y, top); return [x0, y0, Math.min(x + w, far - go) - x0, Math.min(y + h, low) - y0]; }).filter((b) => b[2] > 0 && b[3] > 0));
}

const { BOSSES_4: B4, FOES_GARRISON: G, HERO, ENV, ARMS, PHOBOS } = PAL;
const COAT = [B4.obsidian[1], B4.obsidian[2], B4.obsidian[3], G.tails[3], G.tails[4], G.tails[5], B4.sable[5]], COATF = dim(COAT, 1);                 // plum-black broadcloth
const SILK = [B4.obsidian[1], B4.obsidian[2], B4.obsidian[3], B4.obsidian[4], B4.sable[4], B4.sable[5]];   // the hat: the same black, a cold sheen
const RED = ENV.carpet, GOLD = HERO.gold, LINEN = G.linen, SKIN = PHOBOS.bone, HAIR = HERO.hair;
const HOSE = [...ARMS.linen.slice(1), ARMS.ivory[4]], HOSEF = [ARMS.linen[1], ARMS.linen[1], ARMS.linen[2], ARMS.linen[3], ARMS.linen[4]];
const BREECH = PHOBOS.bone.slice(0, 5), BREECHF = [BREECH[0], BREECH[1], BREECH[1], BREECH[2], BREECH[3]], FLESH = HERO.skin;
const GL = ENV.glass, WINE = G.wine;
const KEEP = new Set([...GL, ...HERO.smear, RED[3], RED[4], RED[5], GOLD[4], INK, LINEN[4]]);
const HEEL = [RED[2], RED[3], RED[4], ARMS.ivory[4]];   // the smear of a red heel
const CHIP = HERO.smear;

// ---------------------------------------------------------------- hand-pixelled parts
const C = {
  k: INK, 0: SILK[0], 1: SILK[1], 2: SILK[2], 3: SILK[3], 4: SILK[4], 5: SILK[5],
  q: RED[1], r: RED[2], s: RED[3], t: RED[4], u: RED[5],
  h: HAIR[0], i: HAIR[1], j: HAIR[2], l: HAIR[3],
  a: SKIN[0], b: SKIN[1], c: SKIN[2], d: SKIN[3], e: SKIN[4], f: SKIN[5],
  v: GOLD[0], w: GOLD[1], x: GOLD[2], y: GOLD[3], z: GOLD[4],
  A: GL[0], B: GL[1], D: GL[2], E: GL[3], F: GL[4], H: GL[5],
  K: FLESH[0], L: FLESH[1], M: FLESH[2], N: FLESH[3], O: FLESH[4],
  W: LINEN[4], X: LINEN[3], Y: LINEN[2], Z: LINEN[1],
};
const WARM = { ...C, a: FLESH[0], b: FLESH[1], c: FLESH[2], d: FLESH[3], e: FLESH[3], f: FLESH[4] };            // the man he was: the same features, alive
const COLD = { ...C, K: SKIN[0], L: SKIN[1], M: SKIN[2], N: SKIN[3], O: SKIN[4] };                               // and the glass with the wrong one in it
const BARE = { ...C, W: FLESH[4], X: FLESH[3], Y: FLESH[2], Z: FLESH[1] };                                       // a glove's drawing as a bare hand
const lines = (s) => s.split('\n').map((q) => q.trim()).filter(Boolean);
const g = (s, pal = C) => grid(typeof s === 'string' ? lines(s) : s, pal);
// a drawing slid: its rows over one another (off) and its columns up or down (rise), in whole pixels: a lean without a turn
function slide(q, off, rise = () => 0, pal = C) {
  const w = max(...q.map((r) => r.length)), n = q.map((_, y) => off(y)), x0 = min(...n), W = w + max(...n) - x0, m = Array.from({ length: W }, (_, x) => rise(x + x0)), y0 = min(...m);
  const o = Array.from({ length: q.length + max(...m) - y0 }, () => Array(W).fill('.'));
  q.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (r[x] !== '.') { const X = x + n[y] - x0; o[y + m[X] - y0][X] = r[x]; } });   // the rows first, then the columns: no pixel lands on another
  return { img: grid(o.map((r) => r.join('')), pal), dx: -x0, dy: -y0 };
}
// ... and laid on its side: a quarter turn, pixel for pixel (left: its top goes to the left)
const quarter = (q, left) => { const h = q.length, w = max(...q.map((r) => r.length)), G2 = (x, y) => q[y][x] || '.'; return Array.from({ length: w }, (_, y) => Array.from({ length: h }, (_, x) => (left ? G2(w - 1 - y, x) : G2(y, h - 1 - x))).join('')); };

// ---- the head: the hat, the hair, the face three-quarters on. pivot: the base of the skull
const HAT_PX = lines(`
    ....345443322.....
    ...12455433221....
    ....2355433221....
    ....124543321.....
    ....qrtuttsrq.....
    ....qrrttsrrq.....
    .44.110000011.34..
    45432221111223345.
    .233333332222233..`);
const BROW = { stare: `
    ....hbbbbbbbbb....
    ....hbaaccaacd....
    ...hjbWkcdWkde....
    ...ijbWkcdWkdeff..
    ....jcbbddbbdcb...`, wild: `
    ....hbaabbbaab....
    ....hcccccddcd....
    ...hjbWWcdWWde....
    ...ijbkWcdkWdeff..
    ....jcbbddbbdcb...`, shut: `
    ....hbbbbbbbbb....
    ....hcccccdddd....
    ...hjcccdddcde....
    ...ijaaacdaaaeff..
    ....jccdddddddcb..`, down: `
    ....hbbbbbbbbb....
    ....hbccccddcd....
    ...hjaaacdaade....
    ...ijbWkcdWkdeff..
    ....jcbbddbbdcb...` };
const MOUTH = { smile: `
    ....bcdqqqqqdc....
    ....bcqWXWXqqc....
    ....bqqaaaaaqb....
    .....bcdeedcb.....
    ......bccccb......`, wide: `
    ....bcdqqqqqdc....
    ....bqWXWXWXqc....
    ....bqakrsrkaq....
    ....bqkkrrrkkq....
    ....bqaXWXWXaq....
    .....bqqqqqqb.....
    ......bcddcb......`, prim: `
    ....bcdddddddc....
    ....bcdqqqqddc....
    .....ccddeddc.....
    .....bcdeedcb.....
    ......bccccb......`, calm: `
    ....bcdddddddc....
    ....bcacdddacc....
    .....ccaaaacb.....
    .....bcdeedcb.....
    ......bccccb......`, gape: `
    ....bcddaaaddc....
    ....bcdakkkadc....
    .....cdakkkacb....
    .....bcdaaacb.....
    ......bccccb......` };
// the back of it: what you see while it spins
const NAPE = lines(`
    ....bhhhhhhhhh....
    ....bhiijjjiih....
    ...cchijlljjih....
    ...dchijljjjih....
    ...ddbhijjjjih....
    ....cchijjjih.....
    ....ccbhiiihb.....
    .....ccbhhhcb.....
    ......cbbbbc......
    ......bccccb......`);
// hair, where the hat was
const HAIR_PX = lines(`
    ......hhiiih......
    ....hhijjjjjih....
    ...hijjlljjjjih...
    ...hijlljjjjjih...
    ...hijjjjiijjih...`);
// thrown back: drawn as it lies, the brow flat along the skull, the eye rolled up, the jaw dropped open under it
const BACK_PX = lines(`
    .........332..........
    ......4443322.........
    ....455433221.........
    ..4455433221..........
    ..245543322rr....44...
    ...2454stsrrq..2334...
    ...124stsrrq01122333..
    ....1srrq0011122222...
    .4..rrq0011122222.....
    .44.q0111222bbbb......
    .4530112hbbccdde......
    .332222hcaaccaadef....
    ...22.hjbWkccWkdeff...
    ......ijbWkccWkdeb....
    ......hjcbbddbbdcb....
    .......jccddqqqqdb....
    .......bccqqWXWXqb....
    .......bccqakkkkaq....
    ........bcqakrrkaq....
    ........bccqkkkkqb....
    .........bccqqqqcb....
    ..........bccddcb.....
    ............bbbb......`);
// pitched forward: the hat's crown at you, the brim over the brows, the chin tucked in on the neck
const FORE_HAT = lines(`
    .......4433...........
    .......2544332........
    .......24544333221....
    .......q2454433221....
    .......rs245433221....
    .44....qrts2443321....
    .433221qrrtsr221......
    ..3322111qrrrq1.......
    ....33222111001100....
    ...hibb332221111112234
    ...hibccbbb332222222.4`), FORE_HAIR = lines(`
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......................
    ......hijjjjih........
    ....hijlljjjjjih......
    ...hijjljjijjjih......
    ...hiibiibcibbih......`);
const FORE_EYES = { stare: `
    ...hjbaacdbb.333......
    ...ijbWkcdaab.........
    ...ijbWkcdWkd.........
    ....jcbbdebbee........
    ....bcdddeedeff.......`, down: `
    ...hjcccddddd.........
    ...ijcaaadaab.........
    ...ijbWkddkad.........
    ....jcbbdebbee........
    ....bcdddeedeff.......`, shut: `
    ...hjcccddddd.........
    ...ijcccddeddd........
    ...ijaaacdaaad........
    ....jcccdeedee........
    ....bcdddeedeff.......` };
const FORE_MOUTH = { smile: `
    ....cqqqddcbef........
    ...bqWXWqqdc..........
    ...qqaaXWqdb..........
    ....bcdaaqq...........
    .....bcccbq...........`, calm: `
    ....cddddddbef........
    ...bcdddddddc.........
    ...bcaadddcb..........
    ....bcdaacb...........
    .....bcccb............`, gape: `
    ....cddaaddbef........
    ...bcdakkaddc.........
    ...bcdakkadcb.........
    ....bcdaacb...........
    .....bcccb............` };
const HEADS = new Map();
function headOf(p) {
  const id = [p.head, p.brow, p.mouth, p.warm, p.bald].join(); if (HEADS.has(id)) return HEADS.get(id);
  const pal = p.warm ? WARM : C, face = [...lines(BROW[p.brow || 'stare']).slice(p.bald ? 1 : 0), ...lines(MOUTH[p.mouth || 'smile'])], q = p.head === 'away' ? [...HAT_PX, ...NAPE] : [...(p.bald ? HAIR_PX : HAT_PX), ...face], pv = p.bald ? 14 : 19;
  let r;
  if (p.head === 'back') { const b = BACK_PX.slice(); if (p.brow === 'shut') { b[11] = '.332222hccccdddddef...'; b[12] = '...22.hjcccccdddeff...'; b[13] = '......ijaaaccaaadeb...'; } r = { img: g(b, pal), pivot: [13, 20] }; }
  else if (p.head === 'fore') r = { img: g([...(p.bald ? FORE_HAIR : FORE_HAT), ...lines(FORE_EYES[p.brow] || FORE_EYES.stare), ...lines(FORE_MOUTH[p.mouth === 'prim' ? 'calm' : p.mouth] || FORE_MOUTH.smile)], pal), pivot: [5, 20] };
  else if (p.head === 'lie') r = { img: g(quarter(q, false), pal), pivot: [q.length - 1 - pv, 8] };   // on its cheek, the crown to the front
  else r = { img: g(q, pal), pivot: [8, pv] };
  HEADS.set(id, r); return r;
}
const HATIMG = g(HAT_PX), HATTIP = (() => { const s = slide(HAT_PX, (y) => floor((9 - y) / 2), (x) => floor(x / 3)); return s.img; })();

// ---- the hand-mirror, its handle down, and the man in it. pivot: where the hand has it
const FACES = {   // at rest his mouth is shut: he looks to you, he blinks, he pleads. The shout is a picture of its own (SHOUT)
  open: ['ONNKNKM', 'NKKNNNK', 'NWkNWkM', 'ONNLNNM', 'ONNLNMM', 'NNNNNML', 'MNKKKML', 'LMNMMLK', 'KLMLK'],
  shut: ['ONNNNNM', 'NKNNNKN', 'NLLNLLM', 'ONNLNNM', 'ONNLNMM', 'NNNNNML', 'MNKKKML', 'LMNMMLK', 'KLMLK'],
  plead: ['ONKNKNM', 'KKNNNKK', 'NWkNWkM', 'ONNLNNM', 'ONNLNMM', 'NNNNNML', 'MNNKKNL', 'LMNKMLK', 'KLMLK'],
};
// the warning: his face right up against the glass, and his palms on it
const SHOUT = lines(`
    .xyjjjjjjjjxxv.
    .xyjjlljjjjjyw.
    wxjjllljjjjjjxv
    wyjONNNKNKNMjxv
    wyONKKNNNKKMMxv
    wyONNNNNNNNNMxv
    wyNWkWNNNWkWMxv
    wyNWWWNLNWWWMxv
    wyONNNNLLNNMMxv
    wyNNNNKKKNNNMxv
    wxOKOKkkkKOKOxv
    .wyOOKkkkKOOxv.
    .wxOOKkkkKOOxv.
    .wxOOMKkKMOOxv.
    ..wxOKMMMKOxv..`);
const FRAME_TOP = lines(`
    ......zyx......
    ....vxyzyxv....
    ...xyxwxwxyw...
    ..xyyxxxxxyxw..
    .xyBDDEEEFHxxv.
    .xyDhjlljjhHyw.
    wxDhjllljjjhHxv`);
const FRAME_LOW = lines(`
    .wxZXWWYWWXZxv.
    ..wx2XWYWX2xv..
    ..wxx2WYW2xxv..
    ...vwxxxxxwv...
    .....vwyxv.....
    ......wyv......
    ......xzv......
    ......wyv......
    ......xyv......
    ......wyv......
    ......xyv......
    .....wyzxv.....
    .....vxxwv.....
    ......wv.......`);
function mirrorPx(who) {
  if (who === 'shout') return [...FRAME_TOP.slice(0, 4), ...SHOUT, ...FRAME_LOW.slice(2)];
  if (who === 'away') return [...FRAME_TOP, ...lines(`
    wyDNjjlljjjhFxv
    wyDNNKjjjjjjFxv
    wyNNKNNjLjjhExv
    wyMNLLNNLjjhExv
    wyNNNNNMLjjhExv
    wyBNNNNMKjhDExv
    wyBKKNNMKhhDExv
    wxBNNNMLKhBBDxv
    .wyBLMLKKBBBxv.
    .wxBBBLKLBBBxv.`), ...FRAME_LOW];
  if (who === 'none' || who === 'flare' || who === 'cracked') {
    const q = mirrorPx('open').map((r) => r.split('')), cr = [[8, 4], [8, 5], [7, 6], [7, 7], [8, 8], [7, 9], [7, 10], [6, 11], [5, 12], [5, 13], [4, 14], [8, 11], [9, 12], [10, 12], [11, 13], [6, 9], [5, 8], [4, 8], [3, 7], [7, 12], [8, 13], [8, 14], [9, 15], [9, 16]];
    for (let y = 4; y < 20; y++) { const a = q[y].findIndex((c) => !'.wxyzv'.includes(c)); let b = 14; while (b > 0 && '.wxyzv'.includes(q[y][b])) b--; if (a < 0) continue; for (let x = a; x <= b; x++) {
      const d = x + y * 0.7, core = abs(x - 7) + abs(y - 11) * 0.6; q[y][x] = who === 'flare' ? (core < 4 ? 'W' : core < 6 ? 'H' : 'F') : d < 8 ? 'B' : d < 11 ? 'D' : d < 12.6 ? 'F' : d < 13.6 ? 'E' : d < 17 ? 'D' : d < 18 ? 'E' : x > b - 1 ? 'E' : 'B'; } }
    if (who === 'cracked') for (const [x, y] of cr) { q[y][x] = 'k'; if (y % 3 === 0 && !'.wxyzvk'.includes(q[y][x + 1])) q[y][x + 1] = 'F'; }
    return q.map((r) => r.join(''));
  }
  const F = FACES[who === 'him' ? 'open' : who];
  return [...FRAME_TOP, `wyDjl${F[0] && 'ONNNM'}jjFxv`, `wyDj${F[0]}jFxv`, `wyDj${F[1]}jExv`, `wyDh${F[2]}hExv`, `wyDh${F[3]}hExv`, `wyBD${F[4]}DExv`, `wyBD${F[5]}DExv`, `wxBB${F[6]}BDxv`, `.wyB${F[7]}Bxv.`, `.wxBB${F[8]}BBxv.`, ...FRAME_LOW];
}
const MIRS = new Map();
function mir(who, lean) {
  const id = who + lean; if (!MIRS.has(id)) { const q = mirrorPx(who); let r;
    if (lean === 'flat') { const s = quarter(q, false); r = { img: g(s), pivot: [0, 14] }; }                                     // laid on the floor
    else if (lean === 'drop') { const s = slide(quarter(q, false), (y) => -floor(y / 5), (x) => floor(x / 4)); r = { img: s.img, pivot: [s.img.w >> 1, s.img.h >> 1] }; }
    else { const s = slide(q, (y) => R(((25 - y) * lean) / 25), abs(lean) > 5 ? (x) => R(((x - 7) * lean) / 26) : undefined, who === 'him' ? COLD : C); r = { img: s.img, pivot: [7 + s.dx, 25 + s.dy] }; }
    MIRS.set(id, r); }
  return MIRS.get(id);
}

// ---- the shoes: their toes point back; the red heel leads. pivot: the ankle. (flipped, once he has unwound)
const SHOE_PX = {
  flat: [[10, 0], `
    ........1234..
    ......zz2344..
    ....43yx33443.
    ..455433223321
    .455433211.stu
    34432210...stu
    1222110....rst
    000000.....qrs`],
  strike: [[10, 0], `
    .44.....1234..
    3554..zz2344..
    235543yx33443.
    .2355433223321
    ..12333211.stu
    ....11110..stu
    ...........rst
    ...........qrs`],
  toe: [[10, 0], `
    .......12344.s
    ......22344stu
    .....zz4332rst
    ....3yx321.qrs
    ...45432....q.
    ..45432.......
    .34322........
    .02210........`],
};
const SHOE = Object.fromEntries(Object.entries(SHOE_PX).map(([k, [pivot, px]]) => [k, { pivot, img: g(px) }]));
SHOE.laid = SHOE.flat;
SHOE.kick = { pivot: [0, 3], img: g(quarter(lines(SHOE_PX.flat[1]).map((r) => r.padEnd(14, '.')), true)) };   // driven out behind him: the sole and the red heel at you
// ---- the hands. FIST about the handle; PALM on the small of his back; OPEN pointing right; PLANT flat on the floor
const FIST_PX = `
    .XWWX.
    XWWXWZ
    XWXYYY
    YXYWWX
    ZYXYYZ
    .ZYYZ.`, FIST = { pivot: [1, 2], img: g(FIST_PX) }, FISTB = { pivot: [1, 2], img: g(FIST_PX, BARE) };
const PALM = { pivot: [0, 3], img: g(`
    ..WX...
    XWWWWWX
    WWXZZZ.
    XWWWWWW
    YXXXXXZ
    .ZWWWX.`) };
const OPEN_PX = `
    ..WX...
    XWWWWWW
    WWXYZZ.
    YXWWWWX
    .ZYXXY.`, OPEN = { pivot: [0, 2], img: g(OPEN_PX) };
const PLANT_PX = `
    .XWX..
    XWWWXX
    YWXWXW
    ZYXYZY`, PLANT = { pivot: [2, 0], img: g(PLANT_PX) }, PLANTB = { pivot: [2, 0], img: g(PLANT_PX, BARE) };
const UP_PX = `
    .W.W.X
    .WXWXW
    XWXWXW
    XWWWWY
    .XWWY.
    ..XY..`, UPH = { pivot: [2, 5], img: g(UP_PX, BARE) }, OPENB = { pivot: [0, 2], img: g(OPEN_PX, BARE) };
// the hands that come out of him: open, and closing
const GRASP = [g(`
    ..N.O.
    .NN.NO
    LMNNN.
    KMNNOO
    .LMN..
    ..LMO.`), g(`
    ..NNO.
    .NNNNO
    LMNLLN
    KMNOK.
    .LMNN.
    ......`)];

// the neck, wrung like a cloth
// between the collar and the chin there are always the same three folds: pulled long or pushed flat, like a bellows
const NECKS = new Map();
function neckOf(n, wring) {
  const id = n * 2 + wring; if (NECKS.has(id)) return NECKS.get(id);
  const q = [], flip = (r) => r.split('').reverse().join(''), fold = (y) => floor(((y + wring) * 3) / n);
  for (let y = 0; y < n + 3; y++) { const k = fold(y), r = fold(y + 1) !== k ? (fold(y - 1) !== k ? 'dbaaabd' : 'cbaaaab') : fold(y - 1) !== k ? 'bdeeedc' : 'bcdeddb'; q.push((k + wring) & 1 ? flip(r) : r); }
  const o = { pivot: [3, n], img: g(q) }; NECKS.set(id, o); return o;
}

// ---------------------------------------------------------------- the clips
const DEATH = [4, 5, 5, 5, 7, 9, 9, 5, 7, 5, 5, 6, 7, 8, 21];
export const plan = {
  stride: 3,
  classes: { swap: 'chant', about: 'heavy' },
  distances: { swap: 0, about: 0 },
  clips(make, k, clips) {
    make('ward', 9, [2, 2, 3, 6, 6, 5, 4, 4, 4], (j) => ({ ward: j }));                 // the glass put between him and the blow
    // within each held tell the shout has the longer share (the hold's own length is the cadence's)
    for (const m of ['reflection', 'swap', 'lunge', 'about']) { const q = clips[m].frames, n = q[3].d + q[4].d; q[3].d = 5; q[4].d = n - 5; }
    clips.lunge.frames[9].d = 14;                                                        // he hangs over his arm: the opening
    make('riposte', 10, [3, 4, 6, 15, 3, 3, 4, 5, 5, 5], (j) => ({ riposte: j }));      // ... and the blow given back, thirty-one ticks after
    make('death', DEATH.length, DEATH, (j) => ({ death: j / (DEATH.length - 1) }));     // he unwinds
  },
};
const STEP = [2, 1, 0, -1, -2, -1.4, 0.1, 1.5], LIFT = [0, 0, 0, 0, 0, 4, 6, 3];
const UA = 10, FA = 10, TH = 15.5, SK = 15;
const FN = -4, FF = 10;                                   // where his ankles stand
const HOME = [25, -43];                                   // where he carries the glass

// what a pose is made of. hip; lean (degrees, + toward where he goes: over backward); tw: the shoulders' counter-turn
// (px); sw: how broad the back is seen; hM: the hand with the glass, mL its slant (px over its height), mir: who is in
// it and what he is doing; hN: the free hand (null: folded on the small of his back), handN how it is held; fN, fF:
// [ankle x, lift, shoe]; tail, tailB: how far the hems swing; hang: the skirts' angle; head, brow, mouth; hq: the skull's
// base from the top of the neck; pin: ... or where it stays whatever the body does; turn: back, edge, front; kn: which
// way each knee breaks (1 the wrong way)
const base = () => ({ hip: [1, -33], lean: 2, tw: 0, sw: 1, br: 0, hM: HOME, mL: 2, mir: 'open', hN: null, handN: 'open', bM: 1, bN: 1, fN: [FN, 0, 'flat'], fF: [FF, 0, 'flat'], tail: 0, tailB: 0, hang: 0,
  head: 'level', brow: 'stare', mouth: 'smile', wring: 0, hq: [2, -5], turn: 'back', kn: 1, coat: 0, ss: 0, lag: 0, roll: 0, pool: 0 });
const MOVES = {
  // the glass sent up to the full stretch of his arm; the light in it brought down on you
  reflection: {
    hip: [[1, -32], [0, -31], [0, -33], [1, -35], [1, -36], [3, -31], [4, -30], [2, -32], [0, -33], [0, -33], [0, -33], [1, -33], [1, -33], [1, -33]],
    lean: [0, -3, -5, -7, -8, 6, 10, 2, -3, -3, -1, 0, 2, 2], hM: [[23, -46], [20, -54], [16, -62], [13, -66], [13, -67], [27, -58], [29, -47], [26, -50], [24, -51], [24, -50], [24, -48], [25, -46], [25, -44], [25, -43]],
    mL: [2, 2, 1, 0, 0, 4, 6, 3, 0, 1, 2, 2, 2, 2], mir: ['open', 'open', 'plead', 'plead', 'shout', 'flare', 'flare', 'flare', 'shut', 'shut', 'open', 'open', 'open', 'open'],
    head: ['level', 'level', 'back', 'back', 'back', 'level', 'level', 'level', 'back', 'level', 'level', 'level', 'level', 'level'], mouth: ['smile', 'smile', 'smile', 'smile', 'smile', 'wide', 'wide', 'wide', 'smile', 'smile', 'smile', 'smile', 'smile', 'smile'],
    fN: [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0].map((u) => [FN, u * 2, u ? 'toe' : 'flat']), fF: [0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0].map((u) => [FF, u * 2, u ? 'toe' : 'flat']),
    tail: [0, 0, 1, 2, 2, -2, -6, -9, -6, -1, 2, 2, 1, 0], tailB: [0, 0, 1, 1, 2, 0, -4, -6, -6, -3, 0, 2, 1, 0], tw: [0, 1, 1, 2, 2, -1, -2, -1, 0, 0, 0, 0, 0, 0],
  },
  // the glass held low, and his heel put into it; out of the other glass, heel first
  swap: {
    hip: [[1, -32], [-1, -31], [-2, -30], [-3, -29], [-3, -28], [4, -30], [1, -32], [4, -33], [3, -33], [2, -33], [1, -32], [1, -33], [1, -33], [1, -33]],
    lean: [3, 6, 10, 13, 15, 26, -8, -20, -17, -12, -6, 0, 2, 2], hM: [[26, -37], [27, -28], [28, -20], [28, -17], [28, -16], [28, -18], [17, -58], [14, -62], [14, -61], [17, -58], [21, -51], [24, -46], [25, -44], [25, -43]],
    mL: [2, 3, 3, 3, 3, 4, 1, -1, -1, 0, 1, 2, 2, 2], mir: ['open', 'open', 'plead', 'plead', 'shout', 'him', 'flare', 'shut', 'shut', 'open', 'shut', 'open', 'open', 'open'],
    head: ['level', 'level', 'fore', 'fore', 'fore', 'level', 'level', 'level', 'level', 'back', 'level', 'level', 'level', 'level'], mouth: ['smile', 'smile', 'smile', 'smile', 'smile', 'wide', 'wide', 'wide', 'wide', 'smile', 'smile', 'smile', 'smile', 'smile'],
    fN: [[FN, 0, 'flat'], [FN, 2, 'toe'], [3, 9, 'toe'], [13, 16, 'strike'], [16, 17, 'strike'], [18, 15, 'strike'], [18, 20, 'strike'], [30, 25, 'kick'], [29, 24, 'kick'], [21, 17, 'strike'], [9, 8, 'strike'], [-1, 3, 'toe'], [FN, 0, 'flat'], [FN, 0, 'flat']],
    fF: [FF, FF - 2, 5, 3, 3, 3, 3, 3, 3, 3, 4, 7, FF, FF].map((x, j) => [x, j === 1 || j === 11 ? 2 : 0, 'flat']),
    tail: [0, 1, 2, 3, 3, 0, 8, -7, -8, -3, 2, 3, 1, 0], tailB: [0, 1, 1, 2, 2, 0, 5, -5, -6, -4, 0, 2, 1, 0], slat: [0, 0, 0, 0, 0, 2, 1, 0, 0, 0, 0, 0, 0, 0], tw: [0, 0, -1, -2, -2, 0, 2, 3, 2, 1, 0, 0, 0, 0],
  },
  // arms out, eyes shut, like a man who trusts you; then off his toes and backward at you through the air, spine first,
  // rolling as he goes, so that the free glove whips over from behind and catches him. There he hangs between his heels
  // and one stiff arm, his whole back to the ceiling, a long while; and puts himself back up over his heels
  lunge: {
    hip: [[1, -33], [0, -34], [1, -35], [0, -35], [-1, -35], [3, -35], [11, -35], [24, -30], [27, -23], [26, -22], [22, -21.5], [12, -29], [3, -31], [1, -33]],
    lean: [0, -3, -5, -7, -8, 14, 33, 52, 66, 67, 53, 32, 13, 3], roll: [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
    hM: [[26, -46], [28, -50], [29, -52], [28, -54], [27, -55], [19, -64], [-5, -60], [9, -55], [20, -48], [20, -46], [12, -52], [5, -64], [26, -47], [25, -43]], mL: [2, 2, 2, 2, 1, -1, -5, -5, -4, -4, -4, -2, 2, 2],
    mir: ['open', 'open', 'plead', 'plead', 'shout', 'shut', 'shut', 'shut', 'shut', 'open', 'open', 'open', 'open', 'open'],
    hN: [[-16, -39], [-24, -46], [-27, -50], [-27, -52], [-28, -53], [-13, -58], [42, -54], [71, -35], [52, -5], [51, -5], [46, -5], [37, -18], [-8, -34], null], handN: ['open', 'out', 'out', 'out', 'out', 'out', 'open', 'open', 'plant', 'plant', 'plant', 'open', 'open', 'open'],
    head: ['level', 'level', 'back', 'back', 'back', 'back', 'level', 'level', 'level', 'fore', 'level', 'level', 'level', 'level'], brow: ['stare', 'shut', 'shut', 'shut', 'shut', 'shut', 'wild', 'wild', 'wild', 'shut', 'stare', 'stare', 'stare', 'stare'], mouth: ['smile', 'smile', 'smile', 'smile', 'smile', 'smile', 'wide', 'wide', 'wide', 'smile', 'smile', 'smile', 'smile', 'smile'],
    fN: [[FN, 0, 'flat'], [FN + 2, 2, 'toe'], [FN + 2, 0, 'flat'], [FN + 2, 0, 'strike'], [FN + 2, 0, 'strike'], [-10, 0, 'toe'], [-13, 4, 'strike'], [-6, 6, 'strike'], [FN, 0, 'strike'], [FN, 0, 'strike'], [FN, 0, 'strike'], [FN, 0, 'flat'], [FN, 0, 'flat'], [FN, 0, 'flat']],
    fF: [[FF, 0, 'flat'], [FF, 0, 'flat'], [FF - 3, 2, 'toe'], [FF - 5, 0, 'strike'], [FF - 5, 0, 'strike'], [-3, 0, 'toe'], [-6, 4, 'strike'], [1, 6, 'strike'], [3, 0, 'strike'], [3, 0, 'strike'], [3, 0, 'strike'], [3, 0, 'flat'], [8, 3, 'toe'], [FF, 0, 'flat']],
    tail: [0, 1, 2, 2, 3, -3, -8, -9, 2, 0, -3, -5, -2, 0], tailB: [0, 0, 1, 2, 2, -2, -6, -8, 1, 0, -2, -4, -3, 0], hang: [0, 0, 0, 0, 0, -6, -16, -26, 0, 0, 0, -12, -5, 0], pool: [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 0.8, 0, 0, 0],
  },
  // for once he turns his proper front to you
  about: {
    hip: [[1, -33], [1, -33], [1, -32], [0, -30], [0, -30], [-1, -33], [-3, -32], [-4, -32], [-3, -32], [-2, -32], [-1, -32], [0, -33], [1, -33], [1, -33]],
    lean: [0, 0, 2, 10, 12, -8, -14, -16, -13, -8, -3, 0, 2, 2], turn: ['back', 'edge', 'front', 'front', 'front', 'front', 'front', 'front', 'front', 'front', 'front', 'front', 'edge', 'back'],
    hM: [[22, -52], [18, -63], [-17, -62], [-27, -51], [-27, -50], [-28, -55], [-29, -57], [-29, -56], [-29, -55], [-28, -53], [-24, -56], [-14, -62], [18, -62], [25, -43]], mL: [2, 0, -1, -2, -2, -3, -4, -4, -3, -2, -1, 0, 1, 2],
    mir: ['open', 'open', 'plead', 'plead', 'shout', 'shut', 'shut', 'shut', 'away', 'away', 'open', 'open', 'open', 'open'],
    hN: [null, [6, -38], [6, -42], [5, -43], [5, -42], [15, -62], [14, -64], [14, -64], [15, -63], [16, -58], [12, -46], [6, -42], [4, -38], null], handN: ['open', 'fist', 'fist', 'fist', 'fist', 'open', 'open', 'open', 'open', 'open', 'open', 'fist', 'fist', 'open'],
    head: ['level', 'level', 'level', 'fore', 'fore', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level', 'level'], brow: ['stare', 'stare', 'shut', 'shut', 'shut', 'wild', 'wild', 'wild', 'wild', 'stare', 'stare', 'stare', 'stare', 'stare'], mouth: ['smile', 'prim', 'prim', 'prim', 'prim', 'wide', 'wide', 'wide', 'wide', 'wide', 'smile', 'prim', 'smile', 'smile'],
    coat: [0, 0, 1, 2, 3, 4, 5, 5, 5, 5, 5, 1, 0, 0], arms: [0, 0, 0, 0, 0, 0.34, 0.8, 1, 0.97, 0.7, 0.35, 0, 0, 0], tail: [0, 2, 0, -1, -1, 3, 5, 3, 1, 0, 0, 2, 2, 0], tailB: [0, 1, 0, -1, -1, 2, 4, 3, 1, 0, 0, 1, 1, 0],
  },
};

const MD = (q) => (q === 0 || q === 7 ? 'strike' : q === 4 || q === 5 || q === 6 ? 'toe' : 'flat');
function poseOf(f) {
  const { j, a } = f, p = base(), K = (v) => v[min(j, v.length - 1)], M = MOVES[f.name], set = (o) => { for (const [k, v] of Object.entries(o)) p[k] = K(v); };
  if (M) set(M);
  else if (f.walk) {
    // every joint the wrong way, and not a hair out of place above the collar: the head goes along a ruled line
    const pn = j, pf = (j + 4) % 8, s = f.stride;
    p.fN = [2 + s * STEP[pn], LIFT[pn], MD(pn)]; p.fF = [3 + s * STEP[pf], LIFT[pf], MD(pf)];
    // he comes down on each heel, his shoulders seesaw over it and his neck pays out like a bellows: only the head is ruled
    p.hip = [1, -33 + [4, 3, 1, 0, 4, 3, 1, 0][j]]; p.lean = 2; p.tw = R(cos(a) * 2); p.ss = R(cos(a - 0.5) * 2); p.pin = [4, -57]; p.wring = j & 1;
    p.hM = [HOME[0] - R(cos(a - 0.7) * 1.4), HOME[1] + [3, 4, 2, 0, 1, 3, 1, 0][j]]; p.mL = 2 + R(cos(a - 1.5) * 1.4); p.lag = [0, 2, 1, -1, 0, 2, 1, -1][j];
    p.tail = 1 + R(sin(a * 2 - 1.9) * 3); p.tailB = 1 + R(sin(a * 2 - 2.7) * 3); p.mir = ['open', 'open', 'open', 'plead', 'plead', 'open', 'shut', 'open'][j];
  } else if (f.ward !== undefined) set({
    // the glass whipped across between him and the blow, both hands to it, and him small behind it
    hip: [[0, -32], [-4, -29], [-5, -27], [-5, -27], [-5, -26], [-5, -27], [-3, -29], [0, -32], [1, -33]], lean: [0, -3, -4, -5, -4, -4, -3, 0, 2],
    hM: [[25, -40], [16, -34], [14, -31], [13, -31], [14, -30], [14, -31], [17, -35], [22, -40], [25, -43]], mL: [3, 3, 1, 1, 0, 1, 2, 2, 2], mir: ['open', 'plead', 'shut', 'shut', 'away', 'shut', 'plead', 'open', 'open'],
    hN: [[-10, -38], [3, -42], [1, -42], [0, -42], [1, -41], [0, -42], [-2, -38], [-6, -36], null], tw: [0, 2, 4, 4, 4, 4, 2, 0, 0], hq: [[2, -5], [-1, -4], [-3, -3], [-3, -3], [-3, -3], [-3, -3], [0, -4], [2, -5], [2, -5]],
    head: ['level', 'back', 'back', 'back', 'back', 'back', 'level', 'level', 'level'], brow: ['stare', 'wild', 'wild', 'stare', 'stare', 'stare', 'stare', 'stare', 'stare'], tail: [0, 3, 4, 2, 1, 1, 0, 0, 0], tailB: [0, 2, 3, 2, 1, 1, 0, 0, 0],
  });
  else if (f.riposte !== undefined) set({
    // struck: the glass rings white; he hugs it down against his hip with both hands, and gives the blow back
    hip: [[-6, -29], [-7, -27], [-8, -26], [-8, -26], [2, -29], [5, -27], [4, -28], [3, -31], [1, -33], [1, -33]], lean: [-12, -15, -18, -19, 10, 19, 16, 9, 4, 2],
    hM: [[12, -32], [7, -28], [5, -24], [5, -24], [24, -30], [29, -22], [29, -23], [28, -29], [27, -37], [25, -43]], mL: [-1, 2, 4, 4, 5, 7, 6, 4, 3, 2], mir: ['flare', 'flare', 'flare', 'shout', 'flare', 'flare', 'shut', 'shut', 'open', 'open'],
    hN: [[-4, -43], [-6, -38], [-7, -36], [-7, -36], [-14, -40], [-20, -44], [-18, -40], [-12, -36], null, null], handN: ['open', 'open', 'open', 'open', 'out', 'out', 'out', 'open', 'open', 'open'],
    head: ['back', 'fore', 'fore', 'fore', 'level', 'level', 'level', 'fore', 'level', 'level'], brow: ['stare', 'stare', 'stare', 'stare', 'wild', 'wild', 'stare', 'stare', 'stare', 'stare'], mouth: ['smile', 'smile', 'smile', 'smile', 'wide', 'wide', 'wide', 'smile', 'smile', 'smile'],
    tail: [6, 4, 1, 2, -5, -8, -5, 0, 2, 0], tailB: [4, 4, 1, 1, -3, -6, -5, -1, 1, 0], tw: [2, 3, 4, 4, -2, -3, -2, -1, 0, 0],
    fN: [[FN, 0, 'flat'], [FN, 0, 'flat'], [FN, 0, 'flat'], [FN, 0, 'flat'], [FN, 0, 'toe'], [FN, 0, 'toe'], [FN, 0, 'toe'], [FN, 0, 'flat'], [FN, 0, 'flat'], [FN, 0, 'flat']],
  });
  else if (f.name === 'hurt') set({
    // his head goes round like a top; the man in the glass cannot look
    hip: [[-2, -32], [-5, -30], [-4, -31], [-1, -32], [1, -33]], lean: [-12, -24, -16, -5, 1], tw: [2, 3, 1, 0, 0], head: ['back', 'away', 'away', 'fore', 'level'], brow: ['stare', 'wild', 'wild', 'shut', 'stare'], mouth: ['gape', 'gape', 'gape', 'prim', 'smile'], wring: [1, 0, 1, 0, 1],
    hM: [[21, -49], [15, -57], [16, -55], [21, -47], [24, -43]], mL: [-1, -4, -3, 0, 2], mir: ['away', 'away', 'away', 'away', 'shut'], hN: [[-15, -35], [-22, -47], [-22, -43], [-15, -34], null], handN: ['open', 'out', 'out', 'open', 'open'],
    fN: [[FN, 0, 'flat'], [FN - 3, 3, 'toe'], [FN - 5, 0, 'flat'], [FN - 3, 2, 'toe'], [FN, 0, 'flat']], fF: [[FF, 0, 'strike'], [FF, 0, 'strike'], [FF, 0, 'strike'], [FF, 0, 'flat'], [FF, 0, 'flat']], tail: [5, 9, 5, -1, -1], tailB: [3, 7, 5, 0, -1],
  });
  else if (f.name === 'dodge') {
    // away from you is forward, for him: he skips off on his toes, and the head follows when it is ready
    set({
      hip: [[1, -31], [0, -28], [-1, -36], [-2, -40], [-2, -40], [-2, -34], [0, -29], [1, -32]], lean: [2, 6, -10, -14, -10, -4, 4, 2], hq: [[2, -5], [2, -5], [8, -6], [11, -5], [8, -5], [2, -5], [1, -4], [2, -5]], head: ['level', 'level', 'back', 'back', 'level', 'level', 'fore', 'level'],
      hM: [[25, -42], [25, -38], [25, -48], [24, -54], [23, -53], [23, -47], [25, -40], [25, -42]], mL: [2, 3, 0, -3, -2, 0, 3, 2], mir: ['open', 'plead', 'shut', 'shut', 'shut', 'open', 'open', 'open'],
      fN: [[FN, 0, 'flat'], [FN, 0, 'flat'], [FN - 6, 6, 'toe'], [FN - 9, 12, 'toe'], [FN - 6, 10, 'toe'], [FN - 1, 2, 'toe'], [FN, 0, 'flat'], [FN, 0, 'flat']], fF: [[FF, 0, 'flat'], [FF, 0, 'toe'], [FF - 1, 8, 'toe'], [2, 14, 'toe'], [2, 13, 'toe'], [FF - 3, 4, 'toe'], [FF, 0, 'flat'], [FF, 0, 'flat']],
      tail: [0, -1, 5, 9, 8, 4, -3, 0], tailB: [0, 0, 4, 7, 7, 5, -2, -1], tw: [0, -1, 2, 2, 1, 0, -1, 0],
    });
  } else if (f.name === 'death') {
    // everything goes round the right way at last. He sees his own hands; he takes off his hat, and folds up like a man asleep
    set({
      hip: [[-2, -32], [-2, -33], [-1, -33], [0, -33], [0, -33], [0, -33], [0, -33], [-2, -27], [-4, -21], [-5, -18], [-7, -15], [-5, -18], [-6, -10], [-7, -9], [-7, -8.4]], lean: [-16, -8, -4, 0, 0, 2, 3, 6, 9, 16, 40, 74, 86, 87, 87],
      turn: ['back', 'edge', ...Array(13).fill('front')], kn: [1, 0.2, -0.5, ...Array(12).fill(-1)],
      head: ['back', 'away', 'away', 'level', 'level', 'fore', 'fore', 'fore', 'level', 'fore', 'fore', 'fore', 'lie', 'lie', 'lie'], hq: [[1, -5], [2, -4], [1, -3], [1, -2], [1, -2], [2, -2], [2, -2], [3, -2], [2, -2], [3, -2], [4, -1], [6, 3], [3, 0], [3, 0], [3, 0]],
      warm: [0, ...Array(14).fill(1)], bald: [0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 1, 1], brow: ['wild', 'wild', 'wild', 'shut', 'stare', 'down', 'down', 'down', 'stare', 'shut', 'shut', 'shut', 'shut', 'shut', 'shut'], mouth: ['gape', 'gape', 'gape', 'calm', 'gape', 'gape', 'calm', 'calm', 'calm', 'calm', 'calm', 'calm', 'calm', 'calm', 'calm'],
      hN: [[-18, -44], [-20, -40], [16, -32], [14, -29], [18, -35], [19, -50], [19, -51], [19, -40], [14, -52], [17, -27], [18, -14], [19, -5], [18, -4], [18, -4], [18, -4]], hF: [[22, -52], [18, -54], [-17, -36], [-9, -29], [-9, -30], [13, -47], [13, -48], [-9, -26], [-9, -21], [-6, -17], [10, -10], [14, -5], [13, -4], [13, -4], [13, -4]],
      handN: ['out', 'out', 'open', 'fist', 'open', 'up', 'up', 'up', 'fist', 'fist', 'plant', 'plant', 'plant', 'plant', 'plant'], handF: ['open', 'open', 'fist', 'fist', 'fist', 'up', 'up', 'fist', 'fist', 'fist', 'plant', 'plant', 'plant', 'plant', 'plant'], tail: [6, 4, 0, 0, 0, 0, 0, -1, -1, -2, -3, -2, 0, 0, 0], tailB: [4, 3, 0, 0, 0, 0, 0, -1, -1, -2, -3, -2, 0, 0, 0], hang: [0, 0, 0, 0, 0, 0, 0, 0, -4, -8, -22, -30, -30, -28, -26],
      fN: [[FN, 0, 'flat'], [FN, 1, 'toe'], [FN, 0, 'flat'], [FN, 0, 'flat'], [FN, 0, 'flat'], [FN, 0, 'flat'], [FN, 0, 'flat'], [FN - 2, 0, 'toe'], [FN - 6, 0, 'toe'], [FN - 9, 0, 'toe'], [FN - 14, -1, 'toe'], [FN - 23, -1, 'laid'], [FN - 34, -1, 'laid'], [FN - 35, -1, 'laid'], [FN - 35, -1, 'laid']],
      fF: [[FF, 0, 'strike'], [FF - 2, 1, 'toe'], [FF - 5, 0, 'flat'], [FF - 5, 0, 'flat'], [FF - 5, 0, 'flat'], [FF - 5, 0, 'flat'], [FF - 5, 0, 'flat'], [FF - 8, 0, 'toe'], [FF - 12, 0, 'toe'], [FF - 16, 0, 'toe'], [FF - 22, -1, 'toe'], [FF - 29, -1, 'laid'], [FF - 41, -1, 'laid'], [FF - 42, -1, 'laid'], [FF - 42, -1, 'laid']],
    });
    p.dead = j;
    p.glass = [[26, -42, 'away', -4], [30, -46, 'away', 7], [36, -26, 'shut', 'drop'], [36, 0, 'none', 'flat']][j] || [36, 0, 'cracked', 'flat'];
    p.hatAt = [null, null, null, null, null, null, null, null, null, [18, -33, 1], [28, -20, 1], [35, -8, 0]][j] || (j > 11 ? [36, -7, 0] : null);
  } else {
    // idle: he breathes; the neck eases round another fold and back; the man in the glass looks to you, and blinks
    const b = sin(a), b2 = sin(a - 0.8), b3 = sin(a - 1.7);
    p.br = R(b * 0.9); p.hip = [1 + R(sin(a - 0.4) * 0.8), -33]; p.hq = [2 + (j === 3 || j === 4 ? 1 : 0), -5 - R(b2 * 0.7)]; p.hM = [HOME[0], HOME[1] - R(b2 * 1.1)]; p.mL = 2 + R(b3 * 0.8);
    p.tail = R(b3 * 1.2); p.tailB = R(sin(a - 2.4) * 1.4); p.wring = j >= 3 && j <= 5 ? 1 : 0; p.mir = ['open', 'open', 'plead', 'plead', 'plead', 'open', 'shut', 'open'][j];
  }
  return p;
}

// ---------------------------------------------------------------- the skeleton
function solve(p) {
  const hip = p.hip, up = dir(180 - p.lean), across = [-up[1], up[0]], fr = (s, t) => add(add(hip, up, s), across, t), w = p.sw, front = p.turn === 'front' || p.roll > 0, ed = p.turn === 'edge' ? 0.4 : 1;
  const sN = at(fr(15, (-8.4 + p.tw) * w * ed), 0, -p.br + p.ss), sF = at(fr(15, (8.6 + p.tw) * w * ed), 0, -p.br - p.ss), nk = at(fr(19, 0.5), 0, -p.br), wst = fr(0, 0);
  const arm = (s, t, bend) => { const q = ikp(s, t, UA, FA, bend); return { s, e: q.mid, w: q.end }; };
  // which way a knee breaks: the wrong way (1), the right way (-1), or straight between the two
  const leg = (h, [x, lift, mode]) => { const a = [x, -7 - lift]; let q = ikp(h, a, TH, SK, p.kn < 0 ? -1 : 1); if (abs(p.kn) < 1) q = { mid: mix(mix(h, a, 0.51), q.mid, abs(p.kn)), end: a }; return { h, k: q.mid, a: q.end, mode, front: p.kn < 0 }; };
  // turned to face you his shoulders have changed places: the glass is on the other side of him
  const M = p.dead === undefined ? arm(front ? sN : sF, p.hM, front ? -1 : p.bM) : arm(front ? sN : sF, p.hF || p.hM, front ? 1 : 1);
  const N = p.hN ? arm(front ? sF : sN, p.hN, front ? 1 : p.bN) : arm(sN, at(wst, -7, -6 - p.br + p.lag), 1);
  const hq = p.pin ? p.pin : at(nk, p.hq[0], p.hq[1]);
  return { hip, wst, nk, up, fr, hq, aM: M, aN: N, lN: leg(at(hip, -3, 1), p.fN), lF: leg(at(hip, 3, 0), p.fF) };
}

// ---------------------------------------------------------------- the parts
// a leg: grey breeches to the knee, a red garter, a white stocking; the calf swells on the side away from the shin
function leg(st, G0, far) {
  const Rp = far ? HOSEF : HOSE, S = SHOE[G0.mode], z = G0.front ? -1 : 1, T = (q) => q.map(([s, t]) => [s, t * z]);
  st.part((L) => {
    const a = st.P(G0.k), b = st.P(G0.a), J = joint(a, angOf(a, b), 3);
    st.stamp(L, S.img, S.pivot, at(G0.a, G0.mode === 'kick' ? 1 : 0, G0.mode === 'kick' ? 0 : -1), G0.front && G0.mode !== 'laid');
    sculpt(L, J.pts(T([[-1, -2.5], [4, -3.5], [8, -3.1], [13, -1.9], [17, -1.7], [17, 1.6], [12, 1.7], [6, 2.4], [-1, 2.7]])), Rp, { bevel: 2, base: 0.62, contrast: 0.5, fn: (x, y, v) => { const [s, t] = J.st(x, y); return R(t * z) === 1 && s > 3 && s < 13 ? v - 0.2 : v; } });
    const c = st.P(G0.h), H = joint(c, angOf(c, a), 3), n = Math.hypot(a[0] - c[0], a[1] - c[1]);
    sculpt(L, H.pts(T([[-2, -3.6], [5, -3.8], [n, -2.9], [n + 1.5, -1], [n + 1.5, 1.6], [n - 1, 3], [6, 3.7], [-2, 3.6]])), far ? BREECHF : BREECH, { bevel: 2.6, base: 0.5, contrast: 0.55, fn: (x, y, v) => { const [s, t] = H.st(x, y); return (s > n - 6 && R(t * z + s * 0.5) % 4 === 0) || R(t * z) === -1 ? v - 0.22 : v; } });
    sculpt(L, J.pts(T([[0.5, -3.2], [2.8, -3.4], [2.8, 3], [0.5, 3.2]])), far ? dim(RED, 1) : RED, { bevel: 1.2, base: 0.5 });
    const q = J.at(1.5, 2 * z).map(R); L.rect(q[0] - 1, q[1], 2, 2, far ? GOLD[1] : GOLD[3]); if (!far) L.px(q[0] - 1, q[1], GOLD[4]);
  }, { sep: COAT[0], sepAll: true });
}
function sleeve(st, A, far) {
  const Rp = far ? COATF : COAT;
  st.part((L) => {
    st.limb(L, A.s, A.e, 3, 2.3, Rp, { base: 0.5, contrast: 0.6 });
    st.limb(L, A.e, A.w, 2.3, 2, Rp, { base: 0.52, contrast: 0.6, belly: 0.1 });
    // the turned cuff, a button on it, and the frill of the shirt
    const a = st.P(A.e), b = st.P(A.w), J = joint(a, angOf(a, b), 3), n = Math.hypot(a[0] - b[0], a[1] - b[1]);
    sculpt(L, J.pts([[n - 3.4, -2.7], [n - 0.4, -3], [n - 0.4, 3], [n - 3.4, 2.7]]), far ? COAT : COAT.slice(1), { bevel: 1.2, base: 0.55 });
    sculpt(L, J.pts([[n - 0.4, -2.6], [n + 1.6, -3], [n + 1.6, 3], [n - 0.4, 2.6]]), LINEN, { bevel: 1, base: 0.7 });
    const q = J.at(n - 2, 0).map(R); L.px(q[0], q[1], GOLD[3]);
  }, { sep: COAT[0] });
}
const TORSO = (br, tw) => [[-1, -5.8], [4, -5.2], [8, -6.8], [12, -9.4 + tw * 0.6], [15 + br, -10.4 + tw], [17 + br, -8.6 + tw], [18.2 + br, -3], [18.2 + br, 4], [17.2 + br, 9 + tw], [14.6, 10.6 + tw], [11, 9.4 + tw * 0.6], [7, 7], [4, 5.8], [-1, 6.4]];
const cutter = (L, J, M) => (pts, dx, c) => { for (let n = 0; n + 1 < pts.length; n++) for (let t = 0; t <= 1; t += 0.04) { const q = J.at(...mix(pts[n], pts[n + 1], t)).map(R); if (M.a(q[0] + dx, q[1])) L.px(q[0] + dx, q[1], c); } };
const button = (L, q) => { L.rect(q[0], q[1], 2, 2, GOLD[2]); L.px(q[0], q[1], GOLD[4]); L.px(q[0] + 1, q[1], GOLD[3]); L.px(q[0] + 1, q[1] + 1, GOLD[1]); };
// the back of a tailcoat, which cannot be taken for a front: two curved seams that run in from the armholes to the two
// gold buttons on the waist, the side pieces a tone down outside them, a thin plain seam between, and the vent opening
// at once below. The shoulder blades push two folds into the middle of it
const SEAMS = [[[1, -2.4], [3, -2.6], [7.5, -3.8], [11, -5.8], [13.6, -8.6]], [[1, 3.6], [3, 3.8], [7.5, 5], [11, 6.8], [13.6, 9.4]]];
const seamAt = (q, s) => { for (let i = 0; i + 1 < q.length; i++) if (s <= q[i + 1][0]) return q[i][1] + ((q[i + 1][1] - q[i][1]) * max(0, s - q[i][0])) / (q[i + 1][0] - q[i][0]); return q[q.length - 1][1]; };
function back(st, p, J) {
  const br = p.br, w = p.sw * (p.turn === 'edge' ? 0.62 : 1), tw = p.tw, W = (q) => q.map(([s, t]) => [s + (p.ss * t * s) / 144, t * w]);
  st.part((L) => {
    const M = sculpt(L, J.pts(W(TORSO(br, tw))), COAT, { bevel: 3.2, base: 0.54, contrast: 0.54, dome: 0.08, fn: (x, y, v) => { const [s, t0] = J.st(x, y), t = t0 / w - tw * (s / 18); return s < 14.4 && (t < seamAt(SEAMS[0], s) - 0.4 || t > seamAt(SEAMS[1], s) + 0.4) ? v - 0.17 : v; } });
    const line = cutter(L, J, M), m = 0.6 + tw * 0.7, T = (q) => W(q.map(([s, t]) => [s, t + tw * (s / 18)]));
    for (const [sg, o] of [[-1, 0], [1, 1.2]]) {   // the blades: a lit edge, the shadow of the cloth drawn from under it to the seam
      line(T([[14.4 + br, sg * 5.6 + o], [12.8, sg * 2.6 + o]]), 0, COAT[5]);
      line(T([[12.6, sg * 5 + o], [11, sg * 3 + o], [8.6, m]]), 0, COAT[2]); line(T([[11, sg * 4.2 + o], [9.4, sg * 2.4 + o], [7.2, m]]), 0, COAT[4]);
    }
    for (const q of SEAMS) { line(T(q), 1, COAT[4]); line(T(q), 0, COAT[0]); }
    line(W([[15 + br, m], [9, m + 0.2], [1.6, 0.6]]), 0, COAT[2]);                                  // the middle seam, no more than a crease
    line(W([[0.4, -5.6], [0.4, 6.2]]), 0, COAT[1]);                                                 // the waist
    for (const t of [-2.8, 3.2]) button(L, J.at(1, t * w).map(R));
  }, { sep: COAT[0] });
}
// its collar, turned down, and the shadow it throws on the back
function collar(st, p, J) {
  const w = p.sw, W = (q) => J.pts(q.map(([s, t]) => [s + p.br + (p.ss * t) / 9, (t + p.tw * 0.5) * w])), low = [[17, 6], [16, 3.6], [15.6, 0.6], [16, -2.4], [17, -5]];
  st.part((L) => {
    const M = sculpt(L, W([[18.2, -5.4], [19.6, -3.8], [20, 0.5], [19.6, 4.6], [18.2, 6.4], ...low]), COAT.slice(1), { bevel: 1.2, base: 0.62, contrast: 0.36 });
    // its lower edge catches the light, and lays one thin line of shade on the cloth under it: a fold turned down, never an opening
    const e = W(low), run = (dy, c, on) => { for (let n = 0; n + 1 < e.length; n++) for (let t = 0; t <= 1; t += 0.1) { const q = mix(e[n], e[n + 1], t).map(R); if (on || !M.a(q[0], q[1] + dy)) L.px(q[0], q[1] + dy, c); } };
    run(1, COAT[1], false); run(0, COAT[5], true); run(1, COAT[1], false);
  }, {});
}
// his proper front: the coat buttoned over wine satin and white linen (coat 1), clutched shut on something (2, 3), torn open on nobody (4, 5)
function front(st, p, J) {
  const br = p.br, w = p.sw, W = (q) => J.pts(q.map(([s, t]) => [s, t * w])), open = p.coat >= 4, bulge = p.coat === 2 ? 1.6 : p.coat === 3 ? 3.2 : 0;
  st.part((L) => {
    const T = TORSO(br, 0); if (bulge) { T[11] = [7, 7 + bulge]; T[12] = [4, 5.8 + (p.coat === 3 ? 0.6 : 2)]; T[10] = [11, 9.4 + (p.coat === 3 ? 2.4 : 0.4)]; }
    const M = sculpt(L, W(T), COAT, { bevel: 3.2, base: 0.48, contrast: 0.56, dome: 0.08 }), line = (a, dx, c) => cutter(L, J, M)(a.map(([s, t]) => [s, t * w]), dx, c);
    if (open) {
      // nobody in it: a hall of dark glass, and the lining flung wide on either side
      sculpt(L, W([[0, -7.6], [6, -8.6], [13, -9], [16.6, -4.4], [17.6, 1], [16.4, 7.4], [12, 10.6], [5, 10], [0, 8.6]]), WINE, { bevel: 2, base: 0.6 });
      const H = sculpt(L, W([[-0.6, -4.4], [6, -5.2], [12.6, -4.6], [16.4, 0.4], [13, 7], [6, 7.4], [-0.6, 5.4]]), [GL[0], GL[0], GL[0], GL[1]], { bevel: 2, base: 0.4 }), cut2 = cutter(L, J, H);
      for (const [q, c] of [[[[2, -4], [11, 1]], GL[2]], [[[1, 0], [9, 5]], GL[1]], [[[6, -4.4], [15, 0]], GL[3]], [[[3, -4], [6, -2]], GL[4]], [[[10, 2], [13, 4]], GL[4]]]) cut2(q.map(([s, t]) => [s, t * w]), 0, c);
    } else {
      sculpt(L, W([[-1, 0], [9, -0.6], [15, 0], [15.6, 6], [8, 7.4], [-1, 6.4]]), WINE, { bevel: 1.6, base: 0.56, contrast: 0.6 });
      sculpt(L, W([[10, 1.4], [18.6 + br, -1.4], [18.6 + br, 6], [11, 5]]), LINEN, { bevel: 1.4, base: 0.66 });
      line([[17, 2.4], [11, 3]], 0, LINEN[1]); line([[15.6, 0.6], [13, 1.4]], 0, LINEN[2]); line([[15, 4.4], [12.4, 4.4]], 0, LINEN[2]);
      for (const s of [1, 4.4, 7.8]) { const q = J.at(s, 3.6 * w).map(R); L.rect(q[0], q[1], 2, 1, GOLD[3]); L.px(q[0], q[1] + 1, GOLD[1]); }
      // the lapels
      sculpt(L, W([[18 + br, -4], [17, -1], [10, 1], [3, 0.6], [9, -3.4], [12, -5.6], [14, -4]]), COAT.slice(1), { bevel: 1.4, base: 0.6 });
      sculpt(L, W([[17.6 + br, 7.6], [16.4, 5.4], [10, 6], [4, 6.4], [9, 8.6]]), COAT, { bevel: 1.2, base: 0.6 });
      if (p.coat >= 2) { sculpt(L, W([[-1, -1], [12, -2], [15, 1], [11, 9.4 + bulge * 0.6], [5, 8 + bulge], [-1, 7]]), COAT, { bevel: 2.6, base: 0.5, contrast: 0.6 }); for (const [q, c] of [[[[2, -1], [7, 3], [6, 8]], 1], [[[12, -1], [8, 3], [9, 9]], 1], [[[3, -1], [8, 3]], 5], [[[11, 6], [8.6, 4]], 5]]) line(q, 0, COAT[c]); }
    }
  }, { sep: COAT[0] });
}
// a tail of the coat: cloth between its left and right edges (points down each), in broad planes counted in whole
// pixels in from its left edge (`from`) and its right (`to`), so a fold runs down it unbroken however it swings
function tail(L, l, r, from, to, broad) {
  const M = sculpt(L, [...l, ...r.slice().reverse()], COAT, { bevel: 1 }), b = M.bounds();
  const ex = (e, y) => { for (let i = 0; i + 1 < e.length; i++) if (y >= min(e[i][1], e[i + 1][1]) && y <= max(e[i][1], e[i + 1][1])) return e[i][0] + ((e[i + 1][0] - e[i][0]) * (y - e[i][1])) / (e[i + 1][1] - e[i][1] || 1); return e[y < e[0][1] ? 0 : e.length - 1][0]; };
  for (let y = b.y; y < b.y + b.h; y++) { const x0 = R(ex(l, y)), x1 = R(ex(r, y)); for (let x = b.x; x < b.x + b.w; x++) if (M.a(x, y)) { const n = x - x0, m = x1 - x; L.px(x, y, COAT[m < to.length ? to[max(0, m)] : from[max(0, n)] ?? broad]); } }
  return M;
}
// the skirts, parted at the back: they swing out before him (z -1: behind him, when he is the right way round)
function skirts(st, p, sk) {
  if (p.pool) return pooled(st, p, sk);
  const w = sk.wst, x = p.tail, x2 = p.tailB, z = p.turn === 'front' ? -1 : 1, h = p.hang, u = dir(h), v = [u[1], -u[0]], k = p.turn === 'edge' ? 0.5 : 1;
  const W = (a, b) => add(add(w, v, a * z * k), u, b), q = (l) => l.map(([a, b]) => st.P(W(a, b))), T = (L, l, r, f, t, b) => (z > 0 ? tail(L, q(l), q(r), f, t, b) : tail(L, q(r), q(l), t, f, b));
  st.part((L) => { sculpt(L, q([[-0.6, 0], [3, 0], [13 + x, 16], [5 + x2, 17]]), WINE, { bevel: 2, base: 0.46, contrast: 0.5 }); }, {});
  st.part((L) => {   // the far tail, flung out before him
    T(L, [[2.4, 0], [6.6 + x * 0.3, 8], [11 + x * 0.8, 15], [14 + x, 21]], [[6.6, 0], [11.4 + x * 0.3, 6], [16.6 + x * 0.8, 13], [20.4 + x, 18]], [0, 2, 3, 3, 1, 5, 4], [1, 2], 3);
    sculpt(L, q([[17 + x * 0.8, 12.6], [20.4 + x, 18], [14.6 + x, 20.8], [16.8 + x, 16.6]]), WINE, { bevel: 1.4, base: 0.62 });
  }, { sep: COAT[0] });
  st.part((L) => {   // the near one
    T(L, [[-5.6, 0], [-4.6 + x2 * 0.2, 5], [-0.6 + x2 * 0.6, 12], [2 + x2, 18]], [[-0.2, 0], [2.8 + x2 * 0.4, 9], [5.4 + x2 * 0.8, 15], [7 + x2, 21]], [5, 4, 3, 1, 4], [1, 2], 3);
    sculpt(L, q([[-4.6 + x2 * 0.2, 5], [-2 + x2 * 0.4, 8], [1.8 + x2 * 0.8, 14], [4 + x2, 19.4], [2 + x2, 18], [-0.6 + x2 * 0.6, 12]]), WINE, { bevel: 1.4, base: 0.62 });   // its front edge buttoned back on the lining
  }, { sep: COAT[0] });
  return { tailA: W(4.5 + x2, 15), tailB: W(16 + x, 14) };
}
// ... and when he hangs over the floor they fall straight, and fold up on the ground under him
function pooled(st, p, sk) {
  const w = sk.wst, H = -w[1] - 0.6, y = (b) => (b * H) / 22.4, q = (l) => l.map(([a, b]) => st.P(at(w, a, y(b)))), folds = (n) => (x, yy, v) => v + [0.16, 0, -0.2, 0.06][((x + (yy >> 3) * n) % 4 + 4) % 4];
  st.part((L) => { sculpt(L, q([[-4, 0], [6, 1], [10, 18], [8, 22.4], [-4, 22.4], [-3, 12]]), [WINE[0], WINE[0], WINE[1], WINE[2]], { bevel: 3, base: 0.5 }); }, {});
  st.part((L) => {
    sculpt(L, q([[1, 0], [7, 1], [10, 7], [10, 14], [15, 18.4], [20, 20.6], [19, 22.4], [2, 22.4], [5, 15], [4, 8]]), COAT, { bevel: 2, base: 0.4, contrast: 0.5, fn: folds(1) });
    sculpt(L, q([[11, 17.4], [16, 18.6], [19, 21], [18, 22.4], [13, 21.4]]), WINE, { bevel: 1.2, base: 0.55 });
  }, { sep: COAT[0] });
  st.part((L) => {
    sculpt(L, q([[-6, 0], [0.4, 0], [-1.6, 7], [-3, 13], [0, 18], [1, 22.4], [-17, 22.4], [-20, 20.6], [-15, 18.4], [-11, 14], [-9.6, 7]]), COAT, { bevel: 2.4, base: 0.5, contrast: 0.56, fn: folds(-1) });
    sculpt(L, q([[-11.4, 15], [-15, 18.4], [-20, 20.6], [-17, 22.4], [-12, 21.6], [-8, 17]]), WINE, { bevel: 1.4, base: 0.62 });
    const c = q([[-7, 19.2], [-0.4, 20.4]]).map((a) => a.map(R)); L.line(c[0][0], c[0][1], c[1][0], c[1][1], COAT[0]); L.line(c[0][0], c[0][1] - 1, c[1][0] - 1, c[1][1] - 1, COAT[5]);   // the fold where it breaks on the floor
  }, { sep: COAT[0] });
  return { tailA: at(w, -4, y(18)), tailB: at(w, 9, y(17)) };
}
// the neck: the drawn one where he stands; where the body has gone away from under the head, a rope of the same folds
function neck(st, p, sk) {
  const a = sk.nk, b = sk.hq, pal = p.warm ? FLESH : SKIN;
  if (!p.warm && abs(b[0] - a[0] - 2) <= 1.5 && a[1] - b[1] > 2 && a[1] - b[1] < 13 && abs(p.lean) < 30) { const N = neckOf(R(a[1] - b[1]), p.wring); st.part((L) => { st.stamp(L, N.img, N.pivot, a); }, { sep: COAT[0] }); return; }
  st.part((L) => {
    const A = st.P(at(a, 0, 1)), B = st.P(at(b, 0, 0)), J = joint(A, angOf(A, B), 5), n = Math.hypot(B[0] - A[0], B[1] - A[1]), l = [], r = [], wd = p.warm ? 2.7 : 2.6;
    for (let s = -2; s <= n + 2; s += 1) { const u = p.warm ? 0 : sin(s * 2.1) * 0.8; l.push([s, -wd - u]); r.push([s, wd - u]); }
    sculpt(L, J.pts([...l, ...r.reverse()]), pal, { bevel: 1.8, base: 0.62, contrast: 0.5, fn: (x, y, v) => { if (p.warm) return v; const [s, t] = J.st(x, y), k = ((s + t * 0.8) % 3.2 + 3.2) % 3.2; return k < 1 ? v - 0.5 : v; } });
  }, { sep: COAT[0] });
}
const stampAt = (st, H, q, flip) => st.part((L) => { st.stamp(L, H.img, H.pivot, q, flip); }, { sep: LINEN[0] });
function hand(st, A, kind, bare) {
  if (kind === 'plant') return stampAt(st, bare ? PLANTB : PLANT, at(A.w, 0, 0));
  if (kind === 'fist') return stampAt(st, bare ? FISTB : FIST, at(A.w, 1, 0), true);
  if (kind === 'up') return stampAt(st, UPH, A.w);
  return stampAt(st, bare ? OPENB : OPEN, A.w, kind === 'out');
}
// the hands that come out of the coat: [where each reaches (from the hollow), how it bows, near or far]
// each has its own root down the opening [s, t], an elbow and a hand (px from the root), and is the near one of a pair or the far
const REACH = [[[14, 2], [13, -13], [38, -14], 1], [[11.4, -0.6], [21, -10], [46, 0], 0], [[8.2, 3], [21, 8], [44, 3], 1], [[5.6, 0], [17, 12], [45, 13], 0], [[2.4, 1.6], [9, 13], [31, 17], 0]];
function grasping(st, p, sk) {
  const k = p.arms, Rf = dim(LINEN, 1), Kf = [FLESH[0], FLESH[0], FLESH[1], FLESH[2], FLESH[3]];
  for (const [n, [root, el, to, far]] of [...REACH.entries()].sort((a, b) => b[1][3] - a[1][3])) st.part((L) => {
    const o = sk.fr(root[0], root[1]), u = min(1, k * 1.25), m = at(o, el[0] * u, el[1] * u), e = at(o, to[0] * k, min(-5 - o[1], to[1] * k)), Rs = far ? Rf : LINEN, Rk = far ? Kf : FLESH, w = mix(m, e, 0.8), A = st.P(m), J = joint(A, angOf(A, st.P(e)), 5), q = Math.hypot(st.P(w)[0] - A[0], st.P(w)[1] - A[1]);
    st.limb(L, o, m, 2.6, 2.1, Rs, { base: 0.58, belly: 0.16, bevel: 1.8, contrast: 0.6 }); st.limb(L, m, w, 2.2, 1.5, Rs, { base: 0.6, belly: 0.14, bevel: 1.6, contrast: 0.6 });
    const f = J.at(1, 0).map(R); L.px(f[0], f[1], Rs[1]); L.px(f[0] - 1, f[1] + 1, Rs[1]);                                              // the crease at the elbow
    st.limb(L, w, e, 1.4, 1.3, Rk, { base: 0.56, belly: 0, bevel: 1.2 });
    sculpt(L, J.pts([[q - 1.4, -2.4], [q + 1, -2.7], [q + 1, 2.7], [q - 1.4, 2.4]]), Rs, { bevel: 1, base: 0.72 }); const c = J.at(q - 0.6, 1).map(R); L.px(c[0], c[1], GOLD[far ? 1 : 3]);   // his cuff, and the link in it
    st.stamp(L, GRASP[p.grip && n % 2 === (p.grip & 1) ? 1 : p.grip > 1 ? 1 : 0], [1, 3], e);
  }, { sep: INK, sepAll: true });
}
// broken up in the glass (n: how far gone): slanted slivers of him, each slid along its own cut, some of them only light
function slivers(img, n) {
  const src = img.d.slice(), w = img.w, h = img.h, at0 = (x, y) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : src[y * w + x]);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const c = y * 1.0 + x * 0.62 + 400, b = floor(c / 7), m = c - b * 7, d = [0, 4, -3, 7, -5][b % 5] * n * 0.62, q = at0(x - R(d), y + R(d * 0.62));
    img.d[y * w + x] = !q ? 0 : m < 1.1 ? (b & 1 ? GL[5] : GL[4]) : n > 1 && b % 5 === 2 ? GL[m < 2.4 ? 4 : m < 4.6 ? 2 : 3] : q;
  }
}

export function draw(k, f) {
  const st = stage(k, f), p = poseOf(f), sk = solve(p), J = joint(st.P(sk.hip), 180 - p.lean, 3), fr = p.turn === 'front', dead = p.dead !== undefined, bare = dead && p.dead > 1, laid = [];
  if (f.name === 'about') p.grip = f.j === 7 ? 1 : f.j >= 8 ? 2 : 0;
  const m = dead ? null : mir(p.mir, p.mL), gAt = at(sk.aM.w, 3, 1), glass = at(gAt, R(p.mL * 0.6), -14);
  const glassArm = () => {
    sleeve(st, sk.aM, !p.roll);
    if (dead) return hand(st, sk.aM, fr ? p.handF : 'open', bare);
    st.part((L) => { st.stamp(L, m.img, m.pivot, gAt); }, {});
    stampAt(st, FIST, sk.aM.w);
  };
  const freeArm = () => { sleeve(st, sk.aN, !!p.roll); if (!p.hN) stampAt(st, PALM, sk.aN.w); else hand(st, sk.aN, p.handN, bare); };
  let tails;
  if (dead && p.glass) { const [x, y, who, how] = p.glass, G1 = mir(who, how); st.part((L) => { st.stamp(L, G1.img, G1.pivot, [x, y]); }, {}); }
  if (fr) tails = skirts(st, p, sk);
  leg(st, sk.lF, true); leg(st, sk.lN, false);
  if (!fr) tails = skirts(st, p, sk);
  if (sk.lN.mode === 'kick' || (f.name === 'swap' && f.j > 1 && f.j < 11)) leg(st, sk.lN, false);   // the kicking leg goes over the skirts
  if (p.roll) freeArm(); else glassArm();
  if (fr) front(st, p, J); else back(st, p, J);
  if (p.arms) grasping(st, p, sk);
  if (!p.roll) freeArm();
  neck(st, p, sk);
  if (!fr) collar(st, p, J);
  if (p.roll) glassArm();
  const H = headOf(p);
  st.part((L) => { st.stamp(L, H.img, H.pivot, sk.hq); }, { sep: (p.warm ? FLESH : SKIN)[0] });
  if (p.hatAt) st.part((L) => { const [x, y, tip] = p.hatAt; st.stamp(L, tip ? HATTIP : HATIMG, [8, 0], [x, y]); }, { sep: SILK[0] });
  if (dead && (p.handN === 'up' || p.dead === 8)) { sleeve(st, sk.aN, false); hand(st, sk.aN, p.handN, true); }   // the hands before his face, and on the brim of his hat, go over it

  // ---- the blow: where it is drawn is where it lands
  st.aim(glass);
  if (f.name === 'swap' && f.live) {
    if (f.j === 6) st.hit(at(sk.lN.a, -6, 0), at(sk.lN.a, 3, 1), 6);
    else {
      const e = at(sk.lN.a, 7, 0);
      if (f.j === 7) { laid.push((L) => smear(L, arc(sk.lN.h, 33, 50, 88, 12).map(st.P), 4, HEEL, { hard: true })); const c = arc(sk.lN.h, 32, 52, 84, 2); st.hit(c[0], c[2], 5); }
      st.hit([sk.lN.k[0], sk.lN.k[1]], at(e, -5, -1), 7);
    }
  }
  if (f.name === 'reflection' && f.live) { st.hit(at(sk.aM.w, 2, -4), glass, 8); cutTo(st, f, { top: -62, near: 21, far: 41 }); }   // the light at arm's length is a blow like any other
  if (f.name === 'lunge' && f.live) {
    // what comes at you first is the white glove, flung over from behind him to catch him: its path about his shoulder
    const c = sk.aN.s, e = add(sk.aN.w, sub(sk.aN.w, sk.aN.e), 0.6), a1 = angOf(c, e), r = len(sub(e, c)), from = f.j === 6 ? 52 : 46;
    if (f.j < 8) { laid.push((L) => smear(L, arc(c, f.j === 6 ? r - 1 : r, a1 + from, a1 + (f.j === 6 ? -3 : 7), 14).map(st.P), 4, [LINEN[1], LINEN[2], LINEN[3], LINEN[4]], { hard: true })); const q = arc(c, r - 1, a1 + from * 0.7, a1 + 4, 2); st.hit(q[0], q[2], 5); }
    if (f.j === 8) st.part((L) => { for (const [x, y, w, h] of [[8, 2, 4, 2], [11, -2, 3, 2], [15, 3, 3, 2], [13, -6, 2, 2], [-8, 2, 4, 2]]) { const q = st.P(at(sk.aN.w, x, y)).map(R); L.rect(q[0], q[1], w, h, CHIP[1]); L.rect(q[0], q[1], w - 1, 1, CHIP[2]); } }, {});
    st.hit(sk.fr(4, 0), at(sk.hq, 5, -7), 8); if (f.j === 7) st.hit(at(c, 4, 4), at(e, 0, -2), 6);
    cutTo(st, f, { top: -62, low: -24, near: 33, far: 98 });   // (a slide goes under him, a jump over: neither the floor under his glove nor the arc over his hat is the blow)
  }
  if (f.name === 'about' && f.live) for (const [root, el, to] of REACH) { const o = sk.fr(root[0], root[1]), u = min(1, p.arms * 1.25); st.hit(at(o, el[0] * u, el[1] * u), at(o, to[0] * p.arms + 3, to[1] * p.arms), 4); }
  if (f.name === 'about') st.aim(f.live ? at(sk.fr(8, 1), 40, -2) : glass);
  if (p.slat) slivers(st.frame.img, p.slat);

  const xs = [sk.hip[0], sk.nk[0], sk.hq[0]], x0 = min(...xs) - 9, x1 = max(...xs) + 9, top = min(sk.hq[1] - (p.head === 'lie' ? 7 : 13), sk.nk[1]);
  const knot = fr ? at(sk.nk, 5, 3) : at(p.roll ? sk.aM.s : sk.aN.s, -3, -1);
  if (!fr) st.under((L) => { st.limb(L, at(sk.nk, -3, -1), knot, 1.8, 2, LINEN, { belly: 0, bevel: 1.4, base: 0.62 }); });
  const low = (q) => [q[0], min(-3, q[1])], lift = f.name === 'dodge' ? min(p.fN[1], p.fF[1]) : 0;
  const out = st.done({ body: [R(x0), R(top), R(x1 - x0), R(max(8, -top - lift))], anch: { cravat: knot, cravatB: at(knot, 3, 0), tailA: low(tails.tailA), tailB: low(tails.tailB), glass }, keep: (c) => KEEP.has(c) });
  for (const fn of laid) { const L = new Img(out.F.img.w, out.F.img.h); fn(L); out.F.img.blit(L, 0, 0, { under: true }); }   // the smears: laid under him when he is inked, so that they have no line about them
  return out;
}

// ---------------------------------------------------------------- what he throws
const shard = (px) => g(px);
export const IMAGE = { swap: [3, 4, 5], reflection: [3, 4, 5, 6, 7, 8, 9, 10] };
export function props(atlas, k) {
  const clips = movement(k, plan);
  for (const [c, keys] of Object.entries(IMAGE)) for (const j of keys) {
    const F = draw(k, clips[c].frames[j], clips[c].frames[j - 1]).F, im = F.img;
    for (let i = 0; i < im.d.length; i++) { const q = im.d[i]; if (!q) continue; const l = ((q & 255) * 0.3 + ((q >> 8) & 255) * 0.5 + ((q >> 16) & 255) * 0.2) / 255; im.d[i] = GL[l < 0.09 ? 0 : l < 0.2 ? 1 : l < 0.36 ? 2 : l < 0.58 ? 3 : l < 0.84 ? 4 : 5]; }
    atlas.add('image_' + c + '_' + j, im, { ox: F.ox, oy: F.oy });
  }
  // the light out of the glass: a long splinter with a face's worth of blue in it, turning
  const S = [`
    .....FH.......
    ..EFHWWHF.....
    DEFHWWWWWHFED.
    ..EFHWWHF.....
    .....FH.......`, `
    ......F.......
    ...EFHWHF.....
    BDEFHWWWWHFEDB
    ...EFHWHF.....
    ......F.......`, `
    ....F..H......
    ..DEFHWWHE....
    .EFHWWWWHFFED.
    ..DEFHWWHE....
    ....F..H......`];
  S.forEach((q, i) => { const im = shard(q); for (const n of ['shot', 'ray']) atlas.add(n + i, im, { ox: 7, oy: 2 }); });
  // the blow given back: a crescent, its edge first
  [`
    ..DF.......
    ....EFH....
    ......FHW..
    .......HWW.
    ........WWH
    ........WWW
    ........WWW
    ........WWH
    .......HWW.
    ......FHW..
    ....EFH....
    ..DF.......`, `
    .D.........
    ...EF......
    .....FHH...
    ......FWWH.
    .......HWWH
    .......FWWW
    .......FWWW
    .......HWWH
    ......FWWH.
    .....FHH...
    ...EF......
    .D.........`].forEach((q, i) => atlas.add('back' + i, shard(q), { ox: 6, oy: 6 }));
}
