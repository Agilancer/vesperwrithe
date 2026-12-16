// The Gallows Road's thieves (atlas foe_rogues; behaviour in src/foes/rogues.js): the men who took the woodcutters'
// camp. A footpad with a blackthorn cudgel, a hedge-knife who throws overhand from a belt of blades, a cutpurse who darts
// in, takes his gold and runs, and a poacher who kneels to aim his crossbow.
// They are men of Lord Straker's make (tools/art/foes/_folk.mjs man: his skeleton, his three-quarter view, heads pixelled
// on his skull) and they swing his swings: the cudgel is his one-handed cut (slash_stand), the knife his throw, the
// snatch his jab, the crossbow his kneeling shot, each slowed, with the wind-up held so it can be read.
import { FG, ENV, HERO, clamp, lerp, ribbon, dir, add, sub, R, perp, f, bakeFamily, angles, frames, contact, withAir, keepTones } from './_garrison.mjs';
import { man, drawMan, headOf, swing, lend, STANDM, breathe, stride, drape, cloakOf, planes, belt, bodyPt, rb, mix, band, drawWrap, heroAnim, snapA } from './_folk.mjs';
import { Atlas } from '../px.mjs';
import { ZOMBIE as Z } from '../palette.mjs';

const SK = HERO.skin, LE = HERO.leather, WD = ENV.wood, MO = FG.moss, ST = FG.steel, IR = ENV.iron, GD = ENV.gold;
const DK = FG.black, RAG = Z.ragB, HID = FG.hide, ASH = FG.ash, MU = FG.mustard;
const ix = (Rm, i) => Rm[clamp(i, 0, Rm.length - 1)], GLINT = HERO.smear[3], WINE = FG.wine;

// ------------------------------------------------------------------------------------------------ what they carry
// drawn at the angle the frame needs, the grip through the fist and the business end out of the thumb side
// (h = the grip in pixels, u = along the weapon, n = its back)
const W = {
  // a cudgel of blackthorn, leather round the grip, swelling to a knotted head
  cudgel: { reach: 27, thick: 0.44, sep: WD[0], draw(L, h, u, n) {
    rb(L, [add(h, u, -3.6), add(h, u, 3)], [2.2, 2.2], band(LE, 2, { hi: 0.2, lo: 0.2 }), { flat: true });
    rb(L, [add(h, u, 2.6), add(h, u, 12), add(h, u, 19), add(h, u, 24.6)], [2.4, 3, 5, 5.2], band(WD, 3, { hi: 0.3, lo: 0.3 }));
    for (const [d, s] of [[15, 1], [20.5, -1.2], [23.5, 1.3]]) { const q = add(add(h, u, d), n, s); L.rect(Math.floor(q[0]), Math.floor(q[1]), 2, 1, WD[1]); }
    const q = add(add(h, u, 22), n, 1.6); L.px(q[0], q[1], WD[5]); } },
  // a throwing knife: a leaf of steel on a bound grip
  // a throwing knife: a broad leaf of steel, nine pixels of it past the guard, on a bound grip. p.glint: the light
  // catches it as it goes up (the tell)
  knife: { reach: 12, thick: 0.5, draw(L, h, u, n, p) {
    rb(L, [add(h, u, -2.6), add(h, u, 2)], [1.8, 1.8], band(LE, 2, { hi: 0.2, lo: 0.2 }), { flat: true });
    rb(L, [add(h, u, 1.6), add(h, u, 3)], [4, 4], () => IR[3], { flat: true });
    rb(L, [add(h, u, 3), add(h, u, 8), add(h, u, 12.4)], [3.2, 3, 0.8], (s) => (s > 0.1 ? ST[5] : ST[3]), { flat: true });
    if (p && p.glint) { const q = add(h, u, 9.5), x = Math.floor(q[0]), y = Math.floor(q[1]); L.rect(x - 2, y, 5, 1, GLINT); L.rect(x, y - 2, 1, 5, GLINT); } } },
  // the cutpurse's sap: a short leather cosh, shot in the head, a loop at the grip
  sap: { reach: 12, thick: 0.5, sep: HID[0], draw(L, h, u, n) {
    rb(L, [add(h, u, -3), add(h, u, 2.6)], [2, 2], band(LE, 3, { hi: 0.2, lo: 0.2 }), { flat: true });
    rb(L, [add(h, u, 2.4), add(h, u, 6), add(h, u, 10), add(h, u, 12.4)], [2.4, 3.4, 4.8, 4.2], band(HID, 3, { hi: 0.3, lo: 0.3 }));
    const q = add(add(h, u, 7), n, 0); L.rect(Math.floor(q[0]), Math.floor(q[1]), 2, 1, HID[1]); } },
  // the poacher's crossbow: an ash stock, an iron prod across its nose, the string drawn back to the nut, a bolt in the groove
  xbow: { reach: 14, sep: WD[0], draw(L, h, u, n, p) {
    rb(L, [add(h, u, -9), add(h, u, -4), add(h, u, 12)], [3.4, 2.6, 2.4], band(WD, 3, { hi: 0.25, lo: 0.3 }), { flat: true });
    const nose = add(h, u, 11), arm = p.spent ? 7.4 : 6.4, bend = p.spent ? 1.4 : 3.2, str = p.spent ? add(h, u, 8.4) : add(h, u, 1.4);
    for (const s of [-1, 1]) { const tip = add(add(nose, n, s * arm), u, -bend); rb(L, [nose, add(add(nose, n, s * arm * 0.55), u, -bend * 0.3), tip], [2, 1.8, 1.2], () => IR[s > 0 ? 4 : 3], { flat: true }); L.line(Math.floor(tip[0]), Math.floor(tip[1]), Math.floor(str[0]), Math.floor(str[1]), ENV.wax[1]); }
    if (!p.spent) { rb(L, [add(str, n, 1.4), add(add(h, u, 14), n, 1.4)], [1, 1], () => WD[5], { flat: true }); const t = add(add(h, u, 14), n, 1.4); L.px(t[0], t[1], IR[5]); } } },
  // what the cutpurse came for
  purse: { reach: 4, knuckles: false, draw(L, h) { const c = add(h, [0.5, 3.4]); L.ellipse(c[0], c[1], 3, 3.4, (x, y, a, b) => (b < -0.6 ? LE[1] : a > 0.25 && b < 0.3 ? LE[4] : a < -0.5 || b > 0.6 ? LE[2] : LE[3])); L.rect(Math.floor(c[0]) - 1, Math.floor(c[1]) - 4, 2, 1, GD[4]); } },
};

// ------------------------------------------------------------------------------------------------ heads
// on the hero's skull (the legend is in _folk.mjs headOf): hood and mask, hood and a bare lean face, a boy in a cap,
// a bearded man under a wide brim
// Faces use the common 10,11 neck register. Each decoration is part of its own pitch family.
const HOODED = [
 '......ABCCCDD....',
 '....AABCCCDDDB...',
 '...ABBBCCCDDDBC..',
 '..AABCCDDDCCCCDC.',
 '..ABCCCTTCCCCDDDD',
 '...ABCTTTBAAmmrr.',
 '....ABCTAABslweL.',
 '....AABBBAXVVVWWX',
 '...ABBCCBAXXVVWW.',
 '..ABBCCCBBAAXVVW.',
 '..AABCCCDDCAAXV..',
 '...AAABCCCDDCBA..',
 '.....AABBCCCCD...'];
const COWLED = [
 '........BCD......',
 '......ABCCDD.....',
 '.....ABCCDDDC....',
 '....ABBCDTTTDC...',
 '...ABBCDTAABCDT..',
 '..AABCDTA11mmrr..',
 '..ABBCDT11mslweL.',
 '..ABBCDT12sslmlLl',
 '...ABCDTAassmmNm.',
 '...ABCDTA1asmMX..',
 '..ABBCCDT1aassm..',
 '..AABBCCDTAAAX...',
 '...AAABBCCDT.....'];
const CAPPED = [
 '...BCDD..........',
 '....ABCDCCCDD....',
 '....AABCCCCDDDC..',
 '.....ABCDDDDDDDB.',
 '.....ABTTTTTTTTTT',
 '.....1233smmsrr..',
 '.....12sllsmwel..',
 '....VX21asXVVWWW.',
 '...VWVX1asXXVVWW.',
 '....X..1asXXVVW..',
 '.......aaasXXV...',
 '.......aassml....'];
const BRIMMED = [
 '...D...............',
 '...CD...BCCDD......',
 '....CD.ABCCDDD.....',
 '.....DTABCBDDDC....',
 '.....ATTTTTTTTT....',
 '..ABBBCCDDDDDDDDDCB',
 '.....11233asmmrr...',
 '.....1122smlsweLl..',
 '.....11UuusmmllLLl.',
 '.....1UUuvvuuuvv...',
 '.....1UUuvvUNMuv...',
 '......UUuvuuuvvv...',
 '.......UUuuuvvv....',
 '........Uuuvv......'];
// Cloth and metal follow the spine even in the crouched reload and the fleeing stride.
function dressRoad(id,S){
 const foot=id==='footpad',knife=id==='hedgeknife',runner=id==='waylayer';
 const trim=foot?MU:knife?FG.wine:runner?FG.teal:FG.birch;
 const back=S.back, over=S.over;
 if(foot||id==='poacher')S.front=(L,T,g,p)=>{
  const {sh,el,hand}=g.armN, q=T(sh);
  const along=(a,b,t)=>T(add(a,sub(b,a),t));
  if(foot){
   for(let i=2;i>=0;i--){
    const c=along(sh,el,.24*i);
    rb(L,[add(c,[-5+i*.6,0]),add(c,[0,-2]),add(c,[4-i*.4,0])],[3,5,3],band(HID,3-i%2));
    L.line(...add(c,[-4,1]),...add(c,[2,1]),HID[1]);
    L.px(...add(c,[2,0]).map(R),HERO.gold[3]);
   }
   for(let j of [.25,.53,.78])rb(L,[along(el,hand,j-.06),along(el,hand,j+.068)],[4.7,4.5],band(FG.linen,2));
  }else{
   for(let i=0;i<6;i++){
    const a=add(q,[i*1.7-5,-3+Math.abs(i-3)*.55]);
    rb(L,[a,add(a,[-2,3]),add(a,[-3,6+i%3])],[3,3.6,.6],band(FG.birch,3-i%2));
   }
   const {knee,ankle}=g.legN;
   rb(L,[along(knee,ankle,.21),along(knee,ankle,.46)],[7.6,7],band(HID,3));
   rb(L,[along(knee,ankle,.22),along(knee,ankle,.32)],[8,8],band(FG.birch,2));
  }
 };
 S.back=(L,T,g,p,ctx)=>{
  if(back)back(L,T,g,p,ctx);
  if(Math.abs(p.lean||0)>60)return;
  const q=T(g.at(runner?13:16,-3)), drift=(p.ck||0)*.14;
  if(foot){
   const hem=T(g.at(-7,-7));
   for(let j=0;j<3;j++)rb(L,[q,add(hem,[-3-j*1.5,-6]),add(hem,[-9-j*1.8-drift,6-j*5])],[4,6,1],band(FG.teal,3-j));
  }
  if(runner||knife){
   for(let j=0;j<2;j++)rb(L,[q,add(q,[-8,j*2+1-drift]),add(q,[-17+j*4,6*j-drift*2])],[4,3,1],band(trim,3-j));
  }
 };
 S.over=(L,T,g,p,ctx)=>{
  if(over)over(L,T,g,p,ctx);
  const a=(y,x)=>T(g.at(y,x));
  const h=runner?13:16;
  rb(L,[a(h,-5),a(h-2,1),a(h-1,5)],[4,3,2],band(trim,2));
  if(!runner)for(let i=0;i<3;i++)rb(L,[a(h-2-i*1.8,-5),a(h-3-i*1.8,-2)],[2,1],band(foot?ST:trim,3-i%2));
  const [x,y]=a(h-2,3).map(R);L.rect(x-1,y-1,3,3,HERO.gold[1]);L.rect(x,y-1,2,2,HERO.gold[4]);
  if(runner||foot){
   rb(L,[a(4,-5),a(4,4)],[3,2],band(trim,2));
   rb(L,[a(4,-3),a(0,-6),a(-4,-5)],[4,3,1],band(LE,2));
  }
 };
}
// ------------------------------------------------------------------------------------------------ the kinds
const KINDS = {};
const def = (id, cfg, anims) => { const look = man({ weapons: W, ...cfg }); dressRoad(id,look); KINDS[id] = { look, anims: () => anims(look), draw: (p, o) => drawMan(look, p, o) }; };
const P = (base, o) => ({ ...base, ...o });
// struck: his flinch;  killed: thrown off his feet on to his back the way the hero falls, the weapon gone from his hand,
// he lies, and breaks up
const hurtOf = (all = {}) => ({ loop: false, frames: lend('flinch', { d: [3, 6, 6], all }) });
function fallOf(all = {}) {
  const A = { wn: null, handN: 'open', ...all }, a = lend('deathAir', { d: [4, 4, 5, 4, 4, 3], all: A }).slice(0, 5), b = lend('deathLand', { d: [3, 3, 4, 4, 5, 6, 30], all: { ...A, lie: 1 } });
  b[0].ev = 'thud'; b[0].pt = [-12, -3];
  const last = b[b.length - 1];
  return { loop: false, frames: [...a, ...b, ...[0.3, 0.55, 0.8].map((d) => f(5, last.p, { o: { dissolve: d } }))] };
}
// between two poses, a frame part of the way
const tw = (a, b, t, d) => f(d, mix(a, b, t));

// ---- Gallows Footpad: hooded and masked, a leather jerkin over a moss shirt, a blackthorn cudgel. He comes on with it
// on his shoulder; it goes up and back over his head (the tell, held), whips over the top in one smear and is HELD out
// level at chest height at the full stretch of his arm (the hero's cut); then he hauls it back to his shoulder.
def('footpad', { B: { wd: 0.5, k: 1.06, shN: 5, shF: 5.6 }, skin: SK, glove: LE, legs: DK, ti: 3, boot: HID, bi: 2, bootKind: 'tall', sleeve: MO, si: 2, cuff: LE, wN: 'cudgel',
  head: headOf(HOODED, { skin: [SK[0], SK[1], SK[2], SK[3], SK[3]], hat: FG.teal, trim: HERO.gold[3], mask: HID.slice(1, 6), brow: HERO.hair[0] }), headSep: MO[0],   // the band of his face lit under the hood's edge, so the brow and the eye read
  torso: (c) => belt(c, HID, IR) || (c.u > 15 && c.v > c.e + 0.4 ? ix(MO, c.v > c.front - 1.2 ? 3 : 2) : Math.abs(c.v - (c.e - 0.4)) < 0.55 && c.u > 5 && c.u < 14.6 ? LE[0] : planes(LE, c, 2)),
  skirt: { R: LE, back: 5.8, front: 5.2, hem: 23, base: 2, folds: [[0.5, 0.46, 0.05, -1]] },
  over: (L, T, g) => { for (const u of [7, 9.6, 12.2]) { const q = T(bodyPt(g, u, lerp(2.5, 1.5, clamp((u - 5) / 11)) - 0.4)); L.rect(Math.round(q[0]) - 1, Math.round(q[1]), 3, 1, RAG[3]); } }, overSep: 0,
  cape: cloakOf(FG.teal, 32, { base: 2 }), capeSep: MO[0],
  collar: (L, T, g, p, c) => drawWrap(L, c.F, g, MO, { knot: false }), collarSep: MO[0] }, () => {
  const base = P(STANDM, { hn: [4.6, 2.6], w: 112, lean: 3 });   // the cudgel leaning on his shoulder
  const sw = swing('slash_stand', { d: [16, 4, 3, 3, 9, 6, 5, 4], hits: [2, 3], each: (i) => (i === 3 ? { hold: 1 } : null) });
  const cut = { loop: false, frames: [tw(base, sw[0].p, 0.55, 4), ...sw, tw(sw[sw.length - 1].p, base, 0.6, 5)] };
  cut.frames[3].ev = 'thud'; cut.frames[3].pt = 'tip';
  const walk = stride(base, { stride: 27, dur: 9, lift: 5, bob: 1, lean: 4, fx: (ph) => ({ w: 112 + Math.cos(ph * Math.PI * 4) * 3 }) });
  return { idle: drape(breathe(base)), walk: drape(walk, { rest: 10, k: 4 }), attack: drape(cut), hurt: drape(hurtOf()), death: drape(fallOf()) };
});

// ---- Hedge-Knife: lean, in a long ash-grey cloak with the hood up, a bandolier of knives across a black coat. He keeps
// his distance; the knife goes back behind his head (held), comes over, and leaves his hand (the hero's throw)
def('hedgeknife', { B: { wd: -0.4, k: 0.96 }, skin: SK, glove: LE, legs: LE, ti: 2, boot: DK, bi: 3, bootKind: 'tall', sleeve: DK, si: 3, cuff: FG.wine, wN: 'knife',
  head: headOf(COWLED, { skin: SK, hat: FG.nightblue, trim: HERO.gold[2], hair: HERO.hair, beard: HERO.stubble, brow: HERO.hair[0] }), headSep: ASH[0],
  torso: (c) => { const st = lerp(-5.5, 4.2, clamp((16.5 - c.u) / 11)); return belt(c, LE, GD) || (c.u > 5 && Math.abs(c.v - st) < 1.1 ? LE[c.v > st ? 4 : 3] : planes(DK, c, 3)); },
  skirt: { R: DK, back: 5.6, front: 5, hem: 21, base: 3, folds: [[0.5, 0.46, 0.05, -1]] },
  over: (L, T, g) => { for (const u of [14.2, 11.8, 9.4, 7]) { const v = lerp(-5.5, 4.2, clamp((16.5 - u) / 11)), q = T(bodyPt(g, u + 0.6, v + 0.2)); L.rect(Math.round(q[0]), Math.round(q[1]) - 1, 1, 3, ST[5]); L.rect(Math.round(q[0]), Math.round(q[1]) + 2, 1, 1, ST[3]); } }, overSep: 0,
  cape: cloakOf(FG.nightblue, 36, { base: 2, w0: 9, seed: 1 }), capeSep: ASH[0],
  collar: (L, T, g, p, c) => drawWrap(L, c.F, g, ASH.slice(0, 5), { knot: false }), collarSep: ASH[0] }, () => {
  const base = P(STANDM, { hn: [10.5, 6.5], w: 52, lean: 4, hf: [3, 12] });   // the knife held up and out in front of him, clear of his coat
  // the hand goes back (5), the knife stands up over his head with the light on it and is HELD there (13), comes over in
  // one smear (3) and leaves the hand with the arm at its full stretch, held (8): 21 ticks to the release, as before
  const th = swing('throw_stand', { d: [5, 13, 8, 6, 6, 5], each: (i) => (i === 1 ? { glint: 1 } : i === 2 ? { hn: [15.2, 3.4], hd: 2 } : i === 3 ? { hn: [13.6, 6.5] } : null) });
  const over = f(3, { ...th[2].p, wn: undefined, sm: { a: [96, 10], prev: th[1].p, thrust: false } });
  const cast = { loop: false, frames: [th[0], th[1], over, ...th.slice(2), tw(th[th.length - 1].p, base, 0.6, 6)] };
  cast.frames[3].ev = 'knife'; cast.frames[3].pt = 'hand'; delete cast.frames[3].hit;
  // a backward hop to open the distance again (his backdash)
  const D = lend('dash'), hop = { loop: false, frames: [f(4, D[0].p), f(10, P(D[1].p, { air: true })), f(4, D[3].p)] };
  const walk = stride(base, { stride: 24, dur: 9, lift: 4.5, bob: 0.8, lean: 3 });
  return { idle: drape(breathe(base)), walk: drape(walk, { rest: 10, k: 4 }), attack: drape(cast), hop: drape(hop), hurt: drape(hurtOf()), death: drape(fallOf()) };
});

// ---- Waylayer: a boy of the gang, quick and thin: a dark cap, a black kerchief tied over his nose and mouth, a wine neckcloth, a grey-green
// shirt, a leather sap in his fist. He runs at you bent low (the hero's run, on shorter legs); the sap goes back behind
// his head (held), comes over on to you (the hero's cut), his other hand has your purse, and he runs with it held high
const BOY = { k: 0.9, tk: 0.9, wd: -0.4, torso: 15.3, th: 13.4, sh: 13, ua: 7.7, fa: 6.9, shN: 4.2, shF: 4.7, shDrop: 2.2 }, bk = 0.9;
const boy = (p) => ({ ...p, hip: [p.hip[0] * bk, p.hip[1] * bk], fn: [p.fn[0] * bk, p.fn[1] * bk + 0.3, p.fn[2] || 0], ff: [p.ff[0] * bk, p.ff[1] * bk + 0.3, p.ff[2] || 0], ...(p.hn ? { hn: [p.hn[0] * bk, p.hn[1] * bk] } : {}), ...(p.hf ? { hf: [p.hf[0] * bk, p.hf[1] * bk] } : {}) });
def('waylayer', { B: BOY, skin: SK, glove: SK, legs: HID, ti: 2, boot: LE, bi: 2, bootKind: 'shoe', sleeve: FG.teal, si: 2, sleeveKind: 'rolled', cuff: ASH, wN: 'sap',
  head: headOf(CAPPED, { skin: SK, hat: WINE, trim: HERO.gold[3], mask: DK.slice(1, 6), hair: HERO.hair, brow: HERO.hair[1] }),
  torso: (c) => (c.u >= 3.4 && c.u < 4.6 ? ix(LE, c.v > 0 ? 4 : 2) : c.u < 3.4 ? HID[1] : c.u > 14.4 && c.v > c.e - 0.6 ? WINE[c.v > c.front - 1.4 ? 3 : 2] : planes(ASH, c, 2)) }, () => {
  const base = boy(P(STANDM, { lean: 8, hip: [-0.6, 30.2], an: [4, 62], af: [24, 50], handN: 'fist', w: -30 }));
  const R8 = heroAnim('run').filter((_, i) => i % 2 === 0).map((h) => boy({ ...h.pose, lean: h.pose.lean + 6 }));
  const run = { loop: true, frames: R8.map((p) => f(3, p)) };
  const flee = { loop: true, frames: R8.map((p, i) => f([3, 2, 3, 2, 3, 3, 2, 3][i], { ...p, af: undefined, hf: [7 * bk, -9 * bk + Math.sin((i / 8) * Math.PI * 4) * 1.2], handF: 'fist', wfn: 'purse', afFront: true, lean: p.lean - 4 })) };
  // on his shorter body, the smear's start with it
  const sb = (q) => { const p = boy(q.p); if (p.sm) p.sm = { ...p.sm, prev: boy(p.sm.prev) }; if (p.rm) p.rm = { ...p.rm, prev: boy(p.rm.prev), prev0: boy(p.rm.prev0) }; return { ...q, p }; };
  const sw = swing('slash_stand', { d: [10, 1, 3, 4, 2, 2, 2, 2], hits: [] }).map(sb);
  const jab = [sw[0], sw[2], sw[3], sw[5], sw[7]];
  jab[1] = { ...jab[1], hit: [4, -46, 20, 30], ev: 'grab', pt: 'hand', adv: 6 };
  [[2, [7, 3]], [3, [6, 1]], [4, [5, 3]]].forEach(([i, hf]) => { jab[i] = { ...jab[i], dur: [0, 0, 4, 2, 2][i], p: { ...jab[i].p, wfn: 'purse', handF: 'fist', afFront: true, hf } }; });
  const A = { wn: null, handN: 'open' }, sm = (an) => ({ ...an, frames: an.frames.map((q) => ({ ...q, p: boy(q.p) })) });
  return { idle: breathe(base), walk: run, run, flee, attack: { loop: false, frames: jab }, hurt: sm(hurtOf()), death: sm(fallOf(A)) };
});

// ---- Poacher: a wide felt hat, a beard, a hide jerkin, a quiver at his back, a crossbow. He drops to one knee and the
// stock comes up level (the tell, held: the hero's crouching shot); the bolt goes; he stands to span the bow again
def('poacher', { skin: SK, glove: LE, legs: DK, ti: 3, boot: LE, bi: 2, bootKind: 'tall', sleeve: MO, si: 2, cuff: HID, wN: 'xbow',
  head: headOf(BRIMMED, { skin: SK, hat: MO, trim: HERO.gold[3], hair: Z.hair.concat([HID[3], HID[4]]), beard: [HID[1], HID[2], HID[3]], brow: HID[1], top: 1 }), headSep: MO[0],
  torso: (c) => belt(c, LE, IR) || (c.u > 14.6 && c.v > c.e ? ix(MO, c.v > c.front - 1.2 ? 3 : 2) : c.u > 5 && Math.abs(c.v - lerp(4.4, -5.6, clamp((c.u - 5) / 11.5))) < 0.9 ? LE[2] : planes(HID, c, 2)),
  skirt: { R: HID, back: 5.6, front: 5.2, hem: 22, base: 2, folds: [[0.5, 0.46, 0.05, -1]] },
  back: (L, T, g, p) => { if (Math.abs(p.lean || 0) > 60) return; const a = bodyPt(g, 3.5, -6.6), b = bodyPt(g, 15.5, -9.4), n = perp([(b[0] - a[0]) / 12.3, (b[1] - a[1]) / 12.3]);
    rb(L, [T(a), T(b)], [5.4, 6], band(LE, 2, { hi: 0.3, lo: 0.3 }), { flat: true });
    for (const s of [-1.6, 0.4, 2.2]) { const q = add(b, n, s), t = add(q, sub(b, a), s===0.4?.44:.74); rb(L, [T(q), T(t)], [1, 1], () => WD[4], { flat: true }); rb(L, [T(add(q, sub(b, a), 0.32)), T(t)], [3, 1], () => FG.mustard[s > 0 ? 4 : 3], { flat: true }); } }, backSep: LE[0] }, () => {
  const two = (u) => ({ both: [u[0] * 7.5 - 0.5, u[1] * 7.5 + 1.5], handF: 'fist' }), uOf = (w) => [Math.cos((w * Math.PI) / 180), -Math.sin((w * Math.PI) / 180)];
  const base = P(STANDM, { hn: [7, 9.5], w: -12, lean: 3, ...two(uOf(-12)) });   // the bow carried out ahead of his belly, its prod clear of him
  const S = lend('shoot_crouch', { d: [7, 18, 3, 6, 12, 6], each: (i, q) => ({ ...two(uOf(q.w)), spent: i >= 2 ? 1 : 0, face: i < 3 ? 'atk' : 'n' }) });
  const cin = lend('crouchIn')[0], cout = lend('crouchOut')[1];
  const shoot = { loop: false, frames: [f(5, P(base, { hip: cin.p.hip, lean: cin.p.lean, fn: cin.p.fn, ff: cin.p.ff })), ...S, f(6, P(base, { hip: cout.p.hip, lean: cout.p.lean, fn: cout.p.fn, ff: cout.p.ff, spent: 1 }))] };
  shoot.frames[3].ev = 'bolt'; shoot.frames[3].pt = 'tip';
  // spanning it: the nose to the ground, a foot through the stirrup, both hands haul the string to the nut
  const dn = { hn: [7, 17], w: -76, spent: 1, lean: 22, hip: [-1.5, 28.6], hd: 10, ...two(uOf(-120)), both: [-1, -6] };
  const reload = { loop: false, frames: [f(8, P(base, { ...dn, lean: 14, hn: [6, 14], both: [0, -4] })), f(8, P(base, dn)), f(6, P(base, { ...dn, hn: [6, 14], both: [-1, -9], lean: 16, spent: 0, face: 'atk' })), f(8, P(base, { hn: [4.5, 12], w: -45, lean: 8, ...two(uOf(-45)) }))] };
  const walk = stride(base, { stride: 24, dur: 9, lift: 4.5, bob: 0.8, lean: 3 });
  return { idle: breathe(base), walk, attack: shoot, reload, hurt: hurtOf(), death: fallOf() };
});

// ------------------------------------------------------------------------------------------------ what they throw
const knife = angles(16, (L, c, u) => { ribbon(L, [add(c, u, -6), add(c, u, -2)], [1.8, 1.8], () => LE[3], { flat: true }); ribbon(L, [add(c, u, -2), add(c, u, 3), add(c, u, 7)], [2.6, 2.4, 0.5], (s) => (s > 0.1 ? ST[5] : ST[3]), { flat: true }); }, 20);
const bolt = angles(16, (L, c, u) => { ribbon(L, [add(c, u, -6), add(c, u, 4)], [1, 1], () => WD[3], { flat: true }); ribbon(L, [add(c, u, 3), add(c, u, 6)], [2, 0.4], () => IR[4], { flat: true }); for (const s of [-1, 1]) L.px(R(add(add(c, u, -6), perp(u), s)[0]), R(add(add(c, u, -6), perp(u), s)[1]), MO[4]); }, 18);
const coins = frames(4, (L, c, i) => { L.ellipse(c[0], c[1], [3, 2, 1, 2][i], 3, (x, y, a, b) => ENV.gold[b < -0.3 ? 5 : a > 0.3 ? 2 : 4]); }, 10);

// ---- the air: the road's men jump and land on his own skeleton (tools/art/foes/_garrison.mjs airOf: a planted ankle stands
// 3 px up on it), the cloaks of the two that wear one swinging after them
for (const id of ['footpad', 'hedgeknife', 'waylayer', 'poacher']) KINDS[id] = withAir(KINDS[id], { ank: 3, tuck: id === 'waylayer' ? 1.2 : 1, strip: ['ck'], after: (an) => (id === 'footpad' || id === 'hedgeknife' ? drape(an, { rest: 10, k: 4 }) : an) });

export function bake() { return keepTones(bakeFamily('rg', KINDS, new Atlas(1024), { shots: { knife, bolt, coin: coins } })); }
if (process.argv[1] && process.argv[1].endsWith('rogues.mjs')) {
  const { preview, atlas } = bake(), out = process.env.OUT || '/tmp/', only = process.argv[2];
  contact(preview.filter((p) => !only || p.kind === only || p.kind.startsWith('~')), `${out}sheet_rogues${only ? '_' + only : ''}.png`, { scale: 3 });
  const b = atlas.build(); console.log('atlas', b.img.w, 'x', b.img.h, Object.keys(b.frames).length, 'frames');
}
