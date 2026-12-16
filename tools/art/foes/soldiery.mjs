import { dress } from './_gateward.mjs';
import {dressWharf} from './_wharf.mjs';
import {ward} from './_ward.mjs';
import { dressMarket } from './_market.mjs';
// Velscour's soldiers in Phobos, in his liveries (atlas foe_soldiery; behaviour src/foes/soldiery.js). Palette swaps
// of one soldier, the owner's way: blood red in the city (spear, halberd, crossbow, shield, sword, the sergeant, the
// wall bowmen), the Lantern Watch in black and red, grey with gold for General Varkoth's Iron Ward in the Barracks, white
// with skulls for the Ossuary Guard of the Bone Yards, royal blue for the Rise Wardens, forest green for the Sluice
// Guard of the Wharf and the Steps. Royal blue and grey-with-gold are never in one district.
import { PH, ENV, HERO, Z, W, BUILD, hipH, headPal, bakeFamily, add, unit, ball, seg, band, metal, solid, glow } from './_phobos.mjs';
import * as M from './_moves.mjs';
import { bakePlated, unplated, keepTone } from './_plated.mjs';
import { ironhalberd } from './_ironhalberd.mjs';
import { kind as ironsword } from './_ironsword.mjs';
import { kind as redspear } from './_redspear.mjs';
import { kind as wallarcher } from './_wallarcher.mjs';
import { redshield } from './_redshield.mjs';
import { kind as redhalberd } from './_redhalberd.mjs';
import { kind as redsword } from './_redsword.mjs';
import { kind as redbow } from './_redbow.mjs';

const GOLD = ENV.gold;
// the five liveries: tabard ramp, trim pair, the device and its colours
export const LIVERY = {
  blood: { R: PH.blood, trim: [PH.blood[1], PH.blood[5]], device: 'v', devR: [GOLD[1], GOLD[3], GOLD[4]], plume: [PH.blood[3], PH.blood[4]] },
  gilt: { R: PH.grey, trim: [GOLD[2], GOLD[4]], device: 'v', devR: [GOLD[1], GOLD[3], GOLD[4]], plume: [GOLD[2], GOLD[4]], metal: PH.grey },
  bone: { R: PH.bone, trim: [PH.bone[1], PH.bone[5]], device: 'skull', devR: [PH.bone[0], PH.bone[1], PH.bone[2]], plume: [PH.bone[3], PH.bone[5]] },
  royal: { R: PH.royal, trim: [PH.royal[1], PH.bone[4]], device: 'v', devR: [PH.bone[1], PH.bone[3], PH.bone[5]], plume: [PH.royal[3], PH.royal[4]] },
  forest: { R: PH.forest, trim: [PH.forest[1], PH.bone[4]], device: 'v', devR: [PH.bone[1], PH.bone[3], PH.bone[4]], plume: [PH.forest[3], PH.forest[4]] },
  watch: { R: PH.rag, trim: [PH.blood[2], PH.blood[4]], device: 'eye', devR: [PH.blood[1], PH.blood[3], PH.blood[4]], plume: [PH.blood[3], PH.blood[4]] },
};

// one soldier of the line, in a livery, with a head and a weapon
export function soldier(o) {
  const lv = LIVERY[o.livery || 'blood'], b = { ...BUILD[o.build || 'man'], ...(o.b || {}) };
  const metalR = o.metal || lv.metal || PH.plate;
  return { b, skin: o.skin || HERO.skin, head: o.head || 'kettle', headPal: headPal({ metal: metalR, cloth: o.hood || PH.rag, acc: lv.plume, trim: o.trimR || GOLD, mask: o.mask }),
    torso: { R: o.torso || PH.hose, i: 2 }, arm: o.arm || metalR, armMetal: o.mailArms !== false, armI: 2, leg: PH.hose, legI: 2, boot: o.boot || PH.leather, bootTop: 0.45,
    tabard: { R: lv.R, len: o.tab ?? 11, trim: lv.trim, device: lv.device, devR: lv.devR, base: 0.52 }, belt: PH.leather, buckle: GOLD[4],
    glove: o.glove ?? PH.leather, pauldron: o.pauldron === false ? null : metalR, greave: o.greave ? metalR : null, kneeCop: !!o.greave,
    wpn: o.wpn, wpnF: o.wpnF, smearR: PH.smear, cloak: o.cloak, under: o.under, over: o.over, mid: o.mid, sep: o.sep, ...(o.more || {}) };
}

// a guard for each arm
const h0 = (b) => -hipH(b, 0.96);
export const ST = {
  spear: (b) => ({ hip: [0, h0(b)], lean: 4, fn: [5, 0], ff: [-6, 0], hn: [7, 9], w: 12, grip2: true, cape: 6 }),
  halberd: (b) => ({ hip: [0, h0(b)], lean: 3, fn: [5, 0], ff: [-6, 0], hn: [6, 7], w: 64, grip2: true, cape: 6 }),
  sword: (b) => ({ hip: [0, h0(b)], lean: 4, fn: [6, 0], ff: [-6, 0], hn: [6, 9], w: 48, hf: [-1, 15], handF: 'fist', cape: 6 }),
  shield: (b) => ({ hip: [0, h0(b)], lean: 5, fn: [6, 0], ff: [-6, 0], hn: [3, 10], w: 52, hf: [14, 7], wf: 90, cape: 6 }),
  crossbow: (b) => ({ hip: [0, h0(b)], lean: 4, fn: [5, 0], ff: [-6, 0], hn: [5, 11], w: 8, grip2: true, cape: 6 }),
  bow: (b) => ({ hip: [0, h0(b)], lean: 3, fn: [5, 0], ff: [-6, 0], hn: [4, 12], w: -60, hf: [8, 9], wf: 70, cape: 6 }),
  lantern: (b) => ({ hip: [0, h0(b)], lean: 5, fn: [5, 0], ff: [-6, 0], hn: [6, 9], w: 58, grip2: true, hf: [11, 2], cape: 6 }),
};

// the arms each soldier carries
const spear = () => W.pole({ head: 'spear', len: 34, back: 16, grip2: 12 });
const halberd = () => W.pole({ head: 'halberd', len: 36, back: 14, grip2: 12 });
const bill = () => W.pole({ head: 'bill', len: 35, back: 14, grip2: 12 });
const sword = (o) => W.sword({ len: 27, ...o });
const kite = (lv) => W.shield({ kind: 'kite', R: LIVERY[lv].R, rim: ENV.iron, device: LIVERY[lv].device, devR: LIVERY[lv].devR });

// the kit of moves for a soldier with this stance; extra: more anims
function kit(look, st, atk, extra = {}) {
  return { look, anims: { idle: M.idle(st), walk: M.walk(look.b, st, { stride: 13 }), attack: atk, hurt: M.hurt(st), death: M.death(look.b, st), ...extra } };
}

export const DEFS = (() => {
  const D = {};
  // ---- blood red, the city's own
  { const L = soldier({ head: 'coif', wpn: spear() }), st = ST.spear(L.b); D.redspear = kit(L, st, M.thrust(st, { hold: 12 })); }
  { const L = soldier({ head: 'sallet', wpn: halberd(), greave: true }), st = ST.halberd(L.b); D.redhalberd = kit(L, st, M.chop(st, { hold: 14 })); }
  { const L = soldier({ head: 'kettle', wpn: W.crossbow({ wood: ENV.wood }), mailArms: false, arm: PH.hose, pauldron: false }), st = ST.crossbow(L.b); L.wpn.grip2 = -10; D.redbow = kit(L, st, M.crossbow(L.b, st, { hold: 24 })); }
  { const L = soldier({ head: 'sallet', wpn: sword(), wpnF: W.shield({ kind: 'tower', R: PH.blood, rim: ENV.iron, device: 'v', devR: LIVERY.blood.devR }), build: 'big', greave: true }), st = ST.shield(L.b);
    D.redshield = kit(L, st, shieldBash(st), { block: { frames: [[6, { ...st, hf: [12, 4], lean: 8, hip: [1, st.hip[1] + 2], fn: [8, 0], ff: [-8, 0] }]], loop: true } }); }
  { const L = soldier({ head: 'kettle', wpn: sword(), greave: false }), st = ST.sword(L.b); D.redsword = kit(L, st, M.swing(st, { hold: 10 })); }
  { const L = soldier({ head: 'morion', wpn: W.mace({ len: 24, bright: HERO.steel }), wpnF: kite('blood'), build: 'big', greave: true }), st = { ...ST.shield(L.b), hn: [-7, 5], w: 126 };   // the mace carried up and back at the shoulder, its head clear of helm and shield
    D.sergeant = kit(L, st, M.swing(st, { hold: 10, heavy: true }), { call: whistle(st), hurt: M.hurt(st, { a: { hn: [-10, 2], w: 142 }, b: { hn: [-9, 4], w: 134 } }) }); }
  { const L = soldier({ head: 'kettle', wpn: W.bow(), wpnF: null, mailArms: false, arm: PH.hose, pauldron: false, tab: 8 }), st = ST.bow(L.b);
    L.wpnF = L.wpn; L.wpn = null; const rest = { ...st, hf: [7, 10], wf: 8 }; D.wallarcher = kit(L, rest, M.bow(st, { up: 22, hold: 20 })); }
  // ---- the Lantern Watch: curfew men, a lantern held high and a bill
  { const L = soldier({ livery: 'watch', head: 'hat', hood: PH.rag, mask: PH.rag, wpn: bill(), wpnF: W.lantern(), mailArms: false, arm: PH.rag, pauldron: false, tab: 14,
      cloak: { R: PH.rag, len: 32 } }), st = { ...ST.halberd(L.b), grip2: false, hn: [7, 8], hf: [12, 0], wf: 0 };
    D.watchman = kit(L, st, M.thrust({ ...st, hn: [7, 9], w: 14 }, { hold: 12 }), { alarm: alarm(st) }); }
  // ---- grey with gold: General Varkoth's Iron Ward
  { const L = soldier({ livery: 'gilt', head: 'sallet', wpn: halberd(), greave: true, build: 'knight' }), st = ST.halberd(L.b); D.ironhalberd = kit(L, st, M.chop(st, { hold: 13, heave: 1.2 })); }
  { const L = soldier({ livery: 'gilt', head: 'morion', wpn: sword({ len: 29 }), wpnF: kite('gilt'), greave: true, build: 'knight' }), st = ST.shield(L.b);
    D.ironsword = kit(L, st, M.swing(st, { hold: 9 }), { block: { frames: [[6, { ...st, hf: [12, 4], lean: 8, hip: [1, st.hip[1] + 2], fn: [8, 0], ff: [-8, 0] }]], loop: true } }); }
  // ---- white with skulls: the Ossuary Guard
  { const L = soldier({ livery: 'bone', head: 'coif', metal: PH.bone, wpn: spear(), greave: true }), st = ST.spear(L.b); D.boneguard = kit(L, st, M.thrust(st, { hold: 11 })); }
  // ---- royal blue: the Rise Wardens
  { const L = soldier({ livery: 'royal', head: 'sallet', metal: PH.plate, wpn: W.crossbow({ wood: ENV.bark }), mailArms: false, arm: PH.royal, pauldron: false }), st = ST.crossbow(L.b); L.wpn.grip2 = -10;
    D.risewarden = kit(L, st, M.crossbow(L.b, st, { hold: 20 })); }
  // ---- forest green: the Sluice Guard
  { const L = soldier({ livery: 'forest', head: 'kettle', wpn: bill(), greave: false }), st = ST.halberd(L.b); D.sluiceguard = kit(L, st, M.chop(st, { hold: 13 })); }
  for(const id of ['watchman','redhalberd','wallarcher','redsword']) dressGate(D[id].look,id);
  for (const id of ["redbow"]) dressMarket(D[id].look, id);
  for (const id of ["ironsword","redspear","ironhalberd","sergeant","boneguard"]) ward(D[id].look,id);
  for (const id of ["sluiceguard","risewarden"]) dressWharf(D[id].look,id);
  // the soldiers in mail and plate barely leave the floor (the kinds on the plate rig get theirs in their own files)
  M.traverse(D, [], { sergeant: { k: 0.7 }, watchman: { k: 0.85 }, boneguard: { k: 0.8 }, risewarden: { k: 0.85 }, sluiceguard: { k: 0.8 } });
  return D;
})();

// a shield-bearer's bash: the shield brought up (the tell), a step and a shove with the whole body behind it
function shieldBash(st) {
  const h = st.hip;
  return { frames: [
    [5, { ...st, hip: [h[0] - 1, h[1] + 1], hf: [8, 5], lean: 2 }],
    [12, { ...st, hip: [h[0] - 3, h[1] + 2], lean: -2, hf: [6, 3], fn: [5, 0], ff: [-9, 0] }, { tell: 1 }],
    [3, { ...st, hip: [h[0] + 5, h[1] + 2], lean: 14, fn: [13, 0], ff: [-6, 0, 'tip'], hf: [15, 3], hn: [6, 10] }, { hit: [4, -46, 26, 44] }],
    [8, { ...st, hip: [h[0] + 7, h[1] + 2.5], lean: 16, fn: [14, 0], ff: [-5, 0, 'tip'], hf: [17, 4], hn: [7, 10] }, { hit: [6, -46, 26, 44] }],
    [8, { ...st, hip: [h[0] + 3, h[1] + 1], lean: 8, fn: [9, 0], hf: [11, 6] }],
    [5, { ...st }],
  ] };
}
// the sergeant: two fingers to his lips, the whistle that brings more of them
function whistle(st) {
  const h = st.hip, wh = { ...st, hn: [5, -9], hand: 'fist', w: 78, lean: (st.lean || 0) - 6, hip: [h[0] - 1, h[1] - 0.5] };
  return { frames: [[6, { ...st, hn: [5, -3], w: 84 }], [8, wh, { tell: 1 }], [24, { ...wh, nod: -1, fx: [{ k: 'ring', at: 'head', off: [7, 1], r: 4, R: PH.bone }] }, { call: 1 }], [8, { ...wh, fx: [{ k: 'ring', at: 'head', off: [9, 0], r: 6, R: PH.bone }] }], [6, st]] };
}
// the watchman lifts his lantern high and cries the alarm
function alarm(st) {
  const h = st.hip, hi = { ...st, hf: [5, -20], lean: (st.lean || 0) - 4, hip: [h[0], h[1] - 1] };
  return { frames: [[6, { ...st, hf: [9, -8] }], [10, hi, { tell: 1 }], [26, { ...hi, nod: -1, fx: [{ k: 'glow', at: 'handF', off: [0, 7], r: 9, R: ENV.flame.slice(0, 4) }] }, { call: 1 }], [8, { ...st, hf: [9, -8] }], [6, st]] };
}

// the soldiers' missiles: the bolt, the arrow (frames at eight angles, never turned as a bitmap)
dress(DEFS.redshield, 'redshield');

// the soldiers painted on the plate rig (see _plated.mjs): `PLATE.<id> = kind()`
export const PLATE = {};
PLATE.ironhalberd = ironhalberd();
PLATE.ironsword = ironsword();
PLATE.redspear = redspear();
PLATE.wallarcher = wallarcher();
PLATE.redshield = redshield();
PLATE.redhalberd = redhalberd();
PLATE.redsword = redsword();
PLATE.redbow = redbow();

export function bake() {
  return bakeFamily('so', unplated(DEFS, PLATE), (atlas, meta) => { bakePlated('so', PLATE, atlas, meta); meta.shots = missiles(atlas); keepTone(meta); }, 1536);
}
import { Img } from '../px.mjs';
import { ribbon } from '../rig.mjs';
function missiles(atlas) {
  const out = {};
  const shaft = (name, ln, head, fl) => { const fr = [];
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, u = [Math.cos(a), Math.sin(a)], L = new Img(40, 40), c = [20, 20];
      ribbon(L, [add(c, u, -ln / 2), add(c, u, ln / 2 - 3)], [1.3, 1.3], solid(ENV.wood[4]));
      ribbon(L, [add(c, u, ln / 2 - 4), add(c, u, ln / 2)], [2.4, 0.6], (s) => (s > 0 ? HERO.steel[4] : HERO.steel[2]));
      if (fl) ribbon(L, [add(c, u, -ln / 2), add(c, u, -ln / 2 + 3)], [2.6, 2.6], solid(fl));
      L.outline(Z.dirt[0]); atlas.add(`${name}_${i}`, L, { ox: 20, oy: 20 }); fr.push(`${name}_${i}`); }
    out[name] = fr; };
  shaft('bolt', 11, 1, PH.bone[3]); shaft('arrow', 17, 1, PH.blood[4]);
  return out;
}

// Gate patrol. Keep the stock head pivot, arm order and solved grips.
// Side profiles at rest. The nod follows the neck.
const gateHelms={
 watchman:[
 '......rrrR.......','.....rRrrr.......','....1123344......','....12333455.....',
 '...112333345.....','..12222333344....','..rRRRRRGGGGG....','12344455555554432',
 '....111000000....','....11200g0g0....','....11221001.....','....1222rrrR.....',
 '...112331rrr.....','...11223211......','...0111111.......'],
 redhalberd:[
 '...23345554....','..1233445544...', '..11233445554..','.112233344455..',
 '.1233344555555.','123344444333322','11222210000000.','11223320g0000..',
 '.12334334455554','..123341414143.','...1223131313..','....11233334...','.....112233....'],
 wallarcher:[
 '......rrR......','....rrRRRrr....','...rrRRRRRrr...','..rrRRRrrrRRr..',
 '..rRRrr11112Rr.','.rrRr11222223r.','.rRr1120000000.','.rRr1120g0023..',
 '.rrr112200011..','.rrr112233332..','..rrr1223332...','..rrr1122221...',
 '...rrRr1111....','...rrrRRrr.....'],
 redsword:[
 '......355......','.....33554.....','....2345544....','...234455544...',
 '..12334555443..','..12344555544..','.123344GGGGGGG.',
 '123444555554444','..12221000000..','..1232200g00...','..12332123344..',
 '...1223131313..','...112222233...','....1111222....']
};
function dressGate(look,id){
 const watch=id==='watchman',bow=id==='wallarcher',heavy=id==='redhalberd';
 const R=PH.blood,pal={...PH.plate,r:R[2],R:R[4],G:GOLD[3],g:GOLD[5]??GOLD[4]};
 const paint=(L,a,x,y,rows)=>rows.forEach((row,j)=>[...row].forEach((v,i)=>{
   if(v!=='.')L.px(Math.round(a[0])+x+i,Math.round(a[1])+y+j,pal[v]);
 }));
 look.under=(L,g,T,p)=>{
  const a=T(g.shN),drift=Math.round((p.cape||0)*.25);
  if(p.gone){
   const b=T(g.legN.root);
   if(bow){
    for(let j=0;j<3;j++)paint(L,a,1+j*3,-9+j,['..34','3455','12..']);
    seg(L,add(a,[-10,-3]),add(a,[4,-7]),4,3,band(PH.leather,2));
   }else if(!watch)seg(L,add(b,[-9,1]),a,5,6,band(R,2));
   return;
  }
  if(bow){
   for(let i=0;i<3;i++){
    const x=-8-i*2,y=-10+i*2;
    L.line(Math.round(a[0]+x),Math.round(a[1]+y),Math.round(a[0]+2),Math.round(a[1]+9),GOLD[2]);
    paint(L,a,x-2,y-2,['45.','345','.23']);
   }
  }else if(!watch){
   const b=T(g.legN.root);
   seg(L,a,add(b,[heavy?-7:-5,3]),9,10,band(R,2));
   for(let j=0;j<3;j++){
    const h=add(b,[-10+j*3,2]);
    seg(L,h,add(h,[-drift-3,7+(j%2)*4]),4,1,band(R,3-j%2));
   }
  }
 };
 look.mid=(L,g,T,p)=>{
  const a=T(g.top),nod=p.nod||0;
  const h=T(add(add(g.top,g.n,(p.hx||0)+nod*.6),[0,(p.hy||0)+nod*.5]));
  if(p.gone){
   paint(L,a,-3,-6,['rRr1.','rRr12','rRr13','rRr24','rrr2G','rrR3G','rrR2G','rrR23','rrR12','rrr11']);
   if(heavy)paint(L,h,-6,-10,['rrRRRRrrr','..rrRRRRRRr','......rrrRRr','.........rRr','..........G']);
   paint(L,h,-1,-6,bow?
    ['...rrrRRRrr','..rrRRRRRRRr','.rrRrrrRRRRrr','rRRr1111rrRRr','rrr1222221rRr','rrr12333221rr','rr112001111rr','...1210012rr','...121111rr','....1233rr']:
    ['.....122333...','...112334543..','..1223344554..','.123334445543.','1122223334554.','12233331123543','12343410012443','12343410012343','.1233310012332','..12331001222.','..12221..112..']);
   return;
  }
  paint(L,a,-7,-1,['.rrrRRRRRRrrr','rrRRrrrrrRRRRr','rrr123444321rr','..1234GGG4321','...1123G3211','.....11211']);
  if(heavy)paint(L,h,-15,-18,['....rrRRRRrrr','..rrRRRRRRRRRr','.rRRRrrrrrrrRRr','rRRrr.....rrrRr','rrr.........rrr','rr...........G','r............G']);
  if(bow)paint(L,h,-11,-15,['54....','354...','.345..','..344.','...334','....23']);
  paint(L,h,watch?-8:-7,watch?-13:-12,gateHelms[id]);
 };
 look.head=null;
 look.over=(L,g,T,p)=>{
  if(watch&&g.wF&&!p.gone&&!p.unlit){
   const c=T(g.wF.at),x=Math.round(c[0]),y=Math.round(c[1]);
   L.rect(x-2,y+4,4,6,ENV.flame[3]);
   L.rect(x-1,y+5,2,4,ENV.flame[5]??ENV.flame[4]);
   L.hline(x-2,x+2,y+10,GOLD[3]);L.px(x-2,y+2,GOLD[4]);
  }
  const a=T(g.shN);
  paint(L,a,-5,-5,bow||watch?
   ['..rrRRRr..','.rRRRrrRr.','rrRrrrGrrr','rrr1GGG1rr','.rrr1G1rr.','..rrrrrr..']:
   ['...34455...','..3455554..','.234444554.','12333334443','11222223332','1G1234444G1','.112233321.','..1234432..','...11111...']);
 };
}
