// The Lantern Watch and the Iron Ward of the Phobos line: what makes the watchman, the sergeant, the Iron Ward's
// swordsman and its poleaxe man their own men (identity pass, 19 December). _gatehouse.mjs builds the shared body
// and calls in here at a few marked places; every drawing is native, indexed, and set on the guard's own bones.
//
//   wardKit(id, stance)   null for any other kind. For these four: sets the kind's own guard (stance) and returns
//     ink(pal)            the extra letters these drawings use (below)
//     poses(A, pose, ready)  re-keys the body of clips that do not strike (idle carriage, hurt, call); never a live frame
//     mantle / fauld / breast / top   cloth and trim laid over the shared harness at that depth
//     crest               the kind's own crest in place of the shared plume
//     head                the kind's own weapon head in place of the shared one
//
// Letters beyond the shared ones (0..6 metal, a..f cloth, g..j brass, m..o leather, k ink, * slit):
//   A..F  gold, pit to glint        P..T  ochre (lamp light, hood lining)        p..t  the Watch's blood red
//   X Y Z skin under a brim, shadow to light
import {PHOBOS as P, HERO, INK} from '../palette.mjs';
import {ENV} from './_garrison.mjs';
const gold=ENV.gold, rad=Math.PI/180;
// drawings of weapon heads are written as they stand: point up, the striking face to the right
const stood=rows=>rows.map(q=>[...q].reverse().join('')).reverse();
const BILL=stood([
 '.........5..........',
 '.........56.........',
 '.........56.........',
 '........3456665.....',
 '........34555666....',
 '........344555566...',
 '........3445..566...',
 '.......23445..456...',
 '.......23445...45...',
 '..56...23445........',
 '..4565.234456.......',
 '...3444334456.......',
 '.....33234456.......',
 '.......234456.......',
 '.......234456.......',
 '.......23456........',
 '........2345........',
 '........ghih........',
 '........2334........']);
const POLL=stood([
 '......5.........',
 '......56........',
 '.....456........',
 '....ghiiih......',
 '.....3454.5666..',
 '.3...34544566654',
 '2444445543455543',
 '2333344432344432',
 '.2...33432233321',
 '.....2332.2222..',
 '....ghiihg......',
 '.....234........',
 '.....2h4........',
 '.....234........']);
const FLANGED=stood([
 '.....56......',
 '.....56......',
 '..345665432..',
 '.34566554321.',
 '.34565443321.',
 '.23454433221.',
 '..234332211..',
 '....ghiih....',
 '.....234.....']);
// the sergeant's brush: a stiff fore-and-aft comb, tallest at the back, a tail of hair down the nape
const BRUSH=[
 '......cdeedc...',
 '....cdeffeedc..',
 '...cdeefeeddcb.',
 '..cdeeddddddcb.',
 '.bcdedcbbbbcb..',
 '.bcdcb.........',
 'bcdcb..........',
 'bccb...........',
 '.bb............'];
// the Iron Ward's plume: a full fall of gilt horsehair with its own under-shadow
const PLUME=[
 '...........CDEEDC..',
 '........CDEFFEEDDC.',
 '.....CDEEFEDDDCCDDC',
 '...BCDEEDDCCBBBCCDD',
 '..BCDEDCCBB...ABCDD',
 '.BCDDCCBA......ABCE',
 '.CDDCBA..........hi',
 'BCDCBA',
 'BCCBA',
 '.BBA',
 '.A'];
export function wardKit(id,stance){
 if(!['watchman','sergeant','ironsword','ironhalberd'].includes(id))return null;
 const watch=id==='watchman',serg=id==='sergeant',sword=id==='ironsword',poll=id==='ironhalberd';
 // the sergeant carries his mace sloped on the shoulder, fist at the collar, not held out behind his back
 if(serg)stance.splice(0,4,1,5,1,8);
 const W={};
 W.ink=pal=>{
  [...'ABCDEF'].forEach((c,i)=>pal[c]=gold[i]);
  [...'PQRST'].forEach((c,i)=>pal[c]=P.ochre[i+1]);
  [...'pqrst'].forEach((c,i)=>pal[c]=P.blood[i+1]);
  [...'XYZ'].forEach((c,i)=>pal[c]=HERO.skin[i]);
 };
 W.poses=(A,pose,ready)=>{
  const each=(n,f)=>A[n]&&A[n].frames.forEach((fr,i)=>{if(!fr.hit)fr.p=f({...fr.p},i)||fr.p});
  if(serg){
   // the slope: the haft lies back over the shoulder and rocks with his breath and his step
   each('idle',(p,i)=>({...p,w:-146+(p.w-ready)}));
   each('walk',(p,i)=>({...p,w:-146+(p.w-ready)*.6,v:p.v-1}));
   // every drill still comes to rest in that guard
   for(const n of ['attack','reap','impale','rising','check'])if(A[n]&&!A[n].frames.at(-1).hit)A[n].frames.at(-1).p=A.idle.frames[0].p;
   // the whistle: chin up, chest out, the mace dropped to his side
   each('call',(p,i)=>i===1?{...p,h:9,v:9,w:-60,hd:[-1,0],tilt:-8}:i===2?{...p,h:8,v:10,w:-52,l:-3,hd:[-2,-1],tilt:-16,arch:-3}:i===3?{...p,hd:[-1,0],tilt:-6}:p);
  }
  if(watch){
   // the alarm: the lamp goes up and his head goes back to shout
   // struck, the bill is jarred forward off his shoulder; it never crosses his face
   each('hurt',(p,i)=>i===0?{...p,h:8,v:3,w:ready+10}:p);
   each('death',(p,i)=>i===0?{...p,h:8,v:2,w:ready+14}:p);
   each('alarm',(p,i)=>i===1?{...p,hd:[-1,0],tilt:-8}:i===2?{...p,hd:[-2,-1],tilt:-16}:i===3?{...p,hd:[-1,0],tilt:-5}:p);
  }
  if(poll){
   // struck, the two hands keep the haft: it is beaten down across his body, never thrown up like a wind-up
   each('hurt',(p,i)=>i===0?{...p,h:5,v:5,w:ready+22}:i===1?{...p,w:ready+12,v:7}:p);
   each('death',(p,i)=>i===0?{...p,h:5,v:3,w:ready+26}:p);
  }
 };
 // the Watch's cloak is lined in its red: the lining shows down the open edge, and the hem carries an ochre braid
 W.mantle=({stamp,sh,wind,oy,flat,r})=>{
  if(!watch||flat)return;
  const span=34;
  for(let j=3;j<span&&sh[1]+j<oy-2;j++){
   const t=j/span,flap=r((wind+4)*t*t),x=r(sh[0]-3-t*9)-flap;
   stamp([t>.9?'pppqqqpQRQ':t>.5?'pqqrqqppqqqp':'pqrrqqpqqrqp'],[x+14,r(sh[1])+j],0,0);
   if(t>.86&&t<=.9)stamp(['PQQPQQPQQPQPPQP'],[x,r(sh[1])+j],0,0);
   else if(t<.82)stamp([t<.3?'qr':'pq'],[x,r(sh[1])+j],0,0);
  }
 };
 // the Iron Ward's fauld is edged in gilt: one lit lip on the lowest lame
 W.fauld=({stamp,hip,wind,flat})=>{
  if(flat)return;
  if(poll)stamp(['ghhiihhhgg'],hip,-5,7,undefined,-wind*.2);
  if(sword)stamp(['ghhihhg'],hip,-4,7,undefined,-wind*.2);
 };
 W.breast=({stamp,fit,neck,hip,sh,flat,step,lean})=>{
  if(flat)return;
  // the Watch's open eye on the black tabard
  if(watch)fit(['.......','.......','.......','.qrrrq.','qrsksrq','.qrrrq.','.......','.......','.......','.......'],[neck[0]+4,neck[1]+1],[hip[0]+4,hip[1]]);
  // the sergeant's gilt cord from the collar across the breast
  if(serg)fit(['....hi.','...hih.','...ih..','..hih..','..ih...','.hi....','.......','.......','.......','.......'],[neck[0]+4,neck[1]+1],[hip[0]+4,hip[1]]);
 };
 if(serg)W.crest=({stamp,top,h,wind,r})=>{
  stamp(BRUSH,[top[0],top[1]+h-1],-8,-h-3,undefined,0);
 };
 if(sword)W.crest=({stamp,top,h,wind,r})=>{
  stamp(PLUME,[top[0],top[1]+h-1],-18-r(wind*.3),-h-4,undefined,-wind*.5);
 };
 W.head=({blade,reach})=>{
  if(watch)blade(BILL,reach-19,reach);
  if(poll)blade(POLL,reach-14,reach);
  if(serg)blade(FLANGED,reach-9,reach);
 };
 W.top=({L,stamp,sh,neck,hip,offN,oy,flat,wind,r,pal})=>{
  if(flat){
   // on the ground: the crest lies out past the crown, the Watch's lining shows where the cloak has fallen open
   if(serg)stamp(['.cdedc','cdeeddc','bccdcbb'],neck,11,-4);
   if(sword)stamp(['..CDEDC...','CDEEDDCCDC','.BCCBBBCDD'],neck,10,-3);
   if(watch)stamp(['...pqqrqp','.pqqrqqpqqp','pqqpp..ppqq'],hip,-18,-9);
   return;
  }
  if(serg){
   // rank on the shoulder: two gilt chevrons over the stud
   stamp(['ih...hi','hih.hih','.hihih.','..hih..','...g...'],sh,-5,1);
  }
  if(poll){
   // gilt along the lit lip of the leading pauldron
   stamp(['.......hi','.....hi','...hi','..hi','.hh','gh','g'],sh,-7,-3);
  }
  if(watch){
   // the cloak's clasp and its chain across the collar
   stamp(['.hi.','hjih','.hg.'],neck,-5,0);
   stamp(['h.h.h'],neck,-1,1);
   // lamp light: the plate that faces the lamp takes its ochre, hard-edged, two steps, nearest brightest
   const lx=r(offN[0]),ly=r(Math.min(oy-15,offN[1]+2))+7;
   const src=new Uint32Array(L.d),w=L.w,A=(x,y)=>src[y*w+x]>>>24;
   const cool=new Set([...P.plate,...P.black]),lampC=new Set([pal.u,pal.v,pal.w,pal.g,pal.h,pal.i,pal.j]);
   for(let y=ly-17;y<=ly+17;y++)for(let x=lx-17;x<=lx+17;x++){
    const c=src[y*w+x];if(!(c>>>24)||!cool.has(c))continue;
    const d=Math.hypot(x-lx,y-ly);if(d>17)continue;
    // lit only where the surface faces the lamp: the step toward it is open air or the lamp itself
    const sx=Math.sign(lx-x),sy=Math.sign(ly-y);
    const n1=sx?src[y*w+x+sx]:1,n2=sy?src[(y+sy)*w+x]:1;
    const open=n=>!(n>>>24)||lampC.has(n);
    if(!(sx&&open(n1))&&!(sy&&open(n2)))continue;
    L.d[y*w+x]=d<9?P.ochre[5]:d<13?P.ochre[4]:P.ochre[3];
   }
  }
 };
 return W;
}
