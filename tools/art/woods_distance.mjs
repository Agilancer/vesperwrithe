// Between Bellmourn and Phobos. All horizontal boundaries are periodic. World Y is
// measured from the top of a 360px view; sky strips below are cropped by depth.
import {Img, rng, hash, fbm, clamp, bayer} from './px.mjs';
import {ENV as E, PHOBOS as P} from './palette.mjs';
import {SKY, CL, ST, IR, CROW, CHAR, HEATH, GROT, ASH, MN, mod, EMB} from './woods_kit.mjs';
const {hall:H,ice:I,deep:D,pool:V}=E, {drowned:A,storm:S}=P;
const air=[null,
 [SKY[1],CL[0],SKY[3],SKY[4],CL[3],V[4],V[5],V[6]],
 [CROW[0],E.leaf[0],A[0],A[1],A[2],A[3],A[4],A[5]],
 [SKY[1],SKY[2],E.water[1],E.water[2],I[1],I[2],I[3],I[4]],
 [D[0],H[1],V[1],D[3],V[3],V[4],V[5],P.smear[1]],
 [CROW[0],A[0],CROW[2],A[1],A[2],A[3],A[4],A[5]],
 [CHAR[0],H[0],H[1],H[2],H[3],H[4],H[5],P.ember[5]]];
const TAU=2*Math.PI, {sin,cos,round:rd,abs,max,min,floor}=Math;
function field(w,h,sd) {
 const im=new Img(w,h),r=rng(sd),pick=n=>floor(r()*n);
 const px=(x,y,c)=>im.px(mod(rd(x),w),rd(y),c);
 function box(x,y,b,l,c){x=mod(rd(x),w);y=rd(y);im.rect(x,y,b,l,c);if(x+b>w)im.rect(0,y,b+x-w,l,c)}
 function poly(pts,c){im.poly(pts,c);for(let sign of [-1,1])if(pts.some(p=>sign<0?p[0]>w-1:p[0]<0))im.poly(pts.map(([x,y])=>[x+sign*w,y]),c)}
 function stroke(x,y,u,v,b,e,c){let d=Math.hypot(v-y,u-x)||1,dx=(v-y)/d,dy=(x-u)/d;
   if(b<=.7){for(let j=0;j<=d;j++)px(x+(u-x)*j/d,y+(v-y)*j/d,c);return}
   poly([[x-dx*b,y-dy*b],[x+dx*b,y+dy*b],[u+dx*e,v+dy*e],[u-dx*e,v-dy*e]],c)}
 // Irregular cloud banks and leaf pads built up in horizontal facets.
 function pad(x,y,a,b,c,q=0){let p=r()*6;
   for(let j=-b;j<=b;j++){let v=j/b,t=rd(a*Math.sqrt(max(0,1-v*v))*(.9+.1*sin(p+j*1.4)));
     if(t)box(x-t+q*v+sin(j*.5)*a*.07,y+j,t*2,1,c)}}
 const wave=(x,n=1,p=0)=>sin(x*TAU/w*n+p);
 return {im,px,box,r,pick,poly,stroke,pad,w,h,wave};
}
function heavens(){
 const {im,w,h,r,box,px,pick,wave,pad}=field(960,360,481);
 const C=[SKY[1],SKY[2],SKY[3],SKY[4],SKY[5],SKY[6],SKY[7],CL[4]];
 // Flat bands whose edges waver in 2 px steps (no checker, no 1 px scratches); then, along some of the edges, a wisp of
 // the paler band laid up into the darker one: two or three rows thick in its middle, tapering to a point at each end,
 // each its own length.
 const U=(x,y)=>y/33+.38*wave(x,2)+.18*wave(x,5,1.8)+.42;
 for(let x=0;x<w;x++)for(let y=0;y<h;y++)px(x,y,C[clamp(floor(U(x,y-(y&1))),0,7)]);
 for(let k=1;k<7;k++)for(let i=0;i<7;i++){const x0=pick(w),L=18+pick(64),th=2+(L>50?1:0),edge=floor((k-.42-.38*wave(x0,2)-.18*wave(x0,5,1.8))*33);
   for(let j=0;j<th;j++){const cut=floor(L*.5*(j/th))+(j?2:0);for(let i2=cut;i2<L-cut;i2++)px(x0+i2,edge-1-j-((i2*3/L|0)&1),C[k])}}
 for(let j=0;j<176;j++){let x=pick(w),y=pick(130);if(j%17===0){box(x-2,y,5,1,CL[3]);box(x,y-2,1,5,CL[4]);box(x,y,2,1,MN[1])}else px(x,y,C[4+pick(4)])}
 for(let j=0;j<27;j++){let x=pick(w),y=18+pick(165),v=clamp(floor(y/33),1,5);
   for(let k=0;k<9;k++){let a=x+pick(177),b=y-pick(12),l=12+pick(58);
    pad(a,b,l,2+pick(6),C[v-1],-14);box(a-l,b+3,l+pick(54),1,C[v]);if(k%2)box(a-l,b+5,l,1,C[v+1])}}
 return im
}
function moon(radius,st){
 const R=radius,b=R+51,im=new Img(b*2,b*2),D=st===6?[H[3],H[4],H[5],E.firestone[5],E.lampstone[6],E.creamH[3]]:st===5?[A[2],A[3],A[4],A[5],I[5],I[6]]:[SKY[5],SKY[6],CL[4],MN[0],MN[1],MN[2]];
 // The disc and its bright rim, two pixels wide, a true ring. The halo round them is not painted here: it is the night
 // under the moon lifted up its own ramp where the moon hangs (src/moon.js), two rungs out to nine pixels past the disc,
 // one rung out to thirty-one, so it is a step over whichever band of the night it lies on. The picture keeps its size
 // (51 px round the disc) and is clear past the rim.
 const RIM=st===6?E.firestone[5]:st===5?A[4]:MN[0];
 for(let y=-b;y<b;y++)for(let x=-b;x<b;x++){
   const u=Math.hypot(x+.5,y+.5)-R;
   if(u<=0){
    const m=fbm((x+22)/10,(y+77)/8,401,3)+.09*x/R;
    im.px(x+b,y+b,u>-.75?D[4]:m<.27?D[3]:m<.4?D[4]:m<.52||st===6?D[5]:MN[3]);
   }else if(u<2)im.px(x+b,y+b,RIM);
 }
 return im
}
// Last lit windows. The duchy's steep roofs, split finials, belfries and
// buttressed choir stand out above the ridges even when only a few pixels tall.
function spire(F,x,y,w,l,C,opt=0){
 const {box,poly,px,pick}=F,[shade,wall,rim,lamp]=C,b=y-l,h=opt===2?5:rd(w*(opt===1?3.1:1.7));
 box(x-w,b,w*2,l,shade);box(x+1,b,w-2,l,wall);box(x+w-1,b,1,l,rim);
 box(x-w-1,b-2,2*w+2,4,shade);box(x-w,b+3,w*2,1,wall);
 if(opt!==2){poly([[x-w-3,b-1],[x-w+1,b-h*.38],[x,b-h],[x+w-1,b-h*.38],[x+w+3,b-1]],shade);
 poly([[x,b-h],[x+w-1,b-h*.38],[x+w+3,b-1],[x+2,b-2]],wall);
 box(x,b-h-7,1,9,shade);if(opt)box(x-2,b-h-4,5,1,shade)}
 else for(let j=-w;j<w;j+=5)box(x+j,b-5,3,4,shade);
 for(let i=6;i<l-5;i+=10+pick(6))for(let j=-w+2;j<w-1;j+=4){
  let c=pick(6)===0?lamp:shade;box(x+j,b+i,2,4,c);px(x+j+1,b+i-1,c)}
 if(w>=7)for(let s of [-1,1]){box(x+s*w-1,b+10,3,l-10,shade);box(x+s*w-2,b+9,5,2,wall)}
}
function priory(F,x,y,C,n){
 const {poly,box,px}=F;
 for(let [dx,w,h,t] of [[-45,6,24,0],[-24,8,37,2],[18,9,48,1],[29,4,31,0],[42,6,22,1],[-12,5,47,1]])spire(F,x+dx,y,w,h+n,C,t);
 poly([[x-52,y],[x-52,y-17],[x-30,y-29],[x+16,y-29],[x+24,y-14],[x+24,y]],C[0]);
 for(let dx=-38;dx<=16;dx+=6){box(x+dx,y-15,2,6,dx%4?C[3]:C[1]);px(x+dx+1,y-16,C[2])}
 spire(F,x,y,9,54+n,C,1)
}
function pine(F,x,y,h,c,lit){
 let {box,r,pick,stroke}=F,lean=(r()-.5)*h*.12;
 stroke(x,y,x+lean,y-h,Math.max(1,h*.023),.4,c);
 for(let i=4;i<h*.91;i+=2+pick(4)){let u=i/h,dx=x+lean*(1-u);
  for(let s of [-1,1]){let l=s*(1+u*h*(.06+r()*.16)),t=y-h+i;
   stroke(dx,t-2,dx+l,t+abs(l)*.52,1+u*3,.3,c);
   if(l>4&&r()<.45)box(dx+l-3,t+abs(l)*.5-1,3,1,lit);
   if(abs(l)>4)box(dx+l,t+abs(l)*.5,2,2+pick(3),c)}}
}
// lift a painted pixel n steps up the strip's own value sequence (mist lightens what is under it; it never paints over it)
function lifter(F,C){const at=new Map(C.map((c,i)=>[c,i]));return (x,y,n)=>{const X=mod(rd(x),F.w),i=at.get(F.im.get(X,rd(y)));if(i!==undefined&&n>0)F.im.px(X,rd(y),C[Math.min(C.length-1,i+n)])}}
function ridge(st){
 const C=air[st],F=field(1024,326,st*89),{r,w,h,px,box,pick,wave,pad,im,poly}=F;
 const top=(x)=>164+wave(x,2,st)*19+wave(x,5,1)*7+wave(x,11)*4+wave(x,21,2)*2;
 // The far sky strip starts at y=98. Misted ridges fall away at their feet.
 for(let x=0;x<w;x++){
  let b=rd(top(x)+wave(x,36)*3+wave(x,76)*2-26);
  for(let y=b;y<h;y++)px(x,y,C[clamp(4+floor((y-b+wave(x,3)*10+8)/27),4,6)])
 }
 const lamps=st===6?E.fireplaster[2]:E.lampstone[5],cols=[C[3],C[4],C[5],lamps];
 const abbeys=[[],[161,794],[281],[555,943],[78,517,900],[236,834],[90,365,732,930]][st];
 for(let x of abbeys)priory(F,x,rd(top(x))+6,cols,st===6?12:0);
 for(let i=0;i<49;i++){let x=pick(w);if(st===2||st===5||st===3||r()<.33)continue;
   spire(F,x,rd(top(x))+7,3+pick(6),10+pick(19),cols,pick(3))}
 for(let x=0;x<w;x++){
  let y=rd(top(x));box(x,y,1,h,C[3]);if(st!==6&&r()<.24)pine(F,x,y+3,7+pick(20),C[3],C[4])}
 // a bank of mist lies along the ridge's flank: its top a wavering edge in 2 px steps, lit by the moon (two steps up), the
 // bank under it one step up, so the pines and the priories still show through it; nothing is painted over
 const lift=lifter(F,C);
 for(let x=0;x<w;x++){const yM=rd(top(x)+16+8*wave(x,3,st)+4*wave(x,7))&~1;for(let y=rd(top(x))+6;y<h;y++){const d=y-yM;if(d>=0)lift(x,y,d<3?2:1)}}
 for(let i=0;i<40;i++)pad(pick(w),182+pick(56),22+pick(85),1+pick(2),C[4],8);   // mist puffs of the bank's own value
 return im
}
function leaves(F,x,y,w,h,C){
 const {pick,r,pad,box}=F;
 pad(x,y,w,h,C[0],-2);
 for(let j=0;j<Math.max(9,w*.7);j++){
   let u=r()*2-1,b=y-h*Math.sqrt(1-u*u)+pick(8),a=x+u*w,m=4+pick(11);
   pad(a,b,m,3+pick(5),C[1],-3);
   if(j%3!==0){pad(a+3,b-3,m*.65,3,C[2],-2);box(a+m-2,b-6,3,2,C[3]);box(a+m+3,b-4,2,1,C[2])}
 }
}
// Limbs fork off a crooked spine. End twigs droop above the Sallowrun,
// break short in the burns, and spread into broad pads of oak elsewhere.
function tree(F,x,y,h,b,C,st,lean=0){
 const {r,pick,stroke,box,px}=F;let tips=[];
 function limb(x,y,a,L,B,n){
   let p=a,sd=r()<.5?-1:1;
   for(let i=0;i<5;i++){
    p+=((r()-.5)*.84+(i%2===0?sd:-sd)*.31)*(n===3?.45:1);
    const u=x+sin(p)*L/5,v=y-cos(p)*L/5,m=B*(1-.15*i),end=B*(.85-.15*i);
    stroke(x,y,u,v,m,end+.34,C[0]);
    if(m>1.8){stroke(x+m*.46,y,u+end*.46,v,m*.39,end*.36,C[1]);if(i%3!==1)stroke(x+m*.83,y,u+end*.83,v,m*.14,end*.12,C[2])}
    if(n>0&&i>=(n===3?1:2)&&(i!==3||n>=2)){
     let t=sd*(i%2===0?-1:1);limb(u,v,p+t*(.52+r()*.94),L*(.28+r()*.21),end*.47,n-1)}
    x=u;y=v
   }
   if(n<=1)tips.push([x,y])
 }
 limb(x,y,lean,h,b,3);
 if(st===4||st===6)return;
 for(let [u,v] of tips){
   if(r()<(st===5?.66:.3))continue;
   let m=max(5,rd(h*(.029+r()*.066)));leaves(F,u,v,m,rd(m*.48),C);
   if(st===3)for(let k=0;k<5;k++){
    let a=u+pick(m*2)-m,t=4+pick(rd(h*.33));for(let j=0;j<t;j+=2){
      a+=sin(j*.08)*.38;box(a,v+j,1,3,C[1]);if(pick(4))box(a+(k%2?-1:1),v+j,1,2,C[pick(3)])}}
 }
}
function bridge(F,x,y,n,w,h,C,ruin){
 const {box,px,pick}=F;
 for(let i=0;i<n;i++){
  if(i===ruin)continue;
  let a=x+i*w;
  for(let j=0;j<w;j++){
   let v=abs(2*j/w-1),q=rd(9+w*.56*(1-Math.sqrt(max(0,1-v*v*1.45))));
   if(v>.83)q=h;
   box(a+j,y,1,q,C[1]);box(a+j,y+q-3,1,3,C[0]);px(a+j,y+q-4,C[2]);
   if(v>.89)box(a+j,y+5,1,h,C[0]);
  }
  box(a,y-1,w,2,C[2]);box(a,y+2,w,2,C[0]);
  for(let j=0;j<w;j+=6)if(pick(8))box(a+j,y-5,3,4,C[1]);
  if(i===0||i===n-1||i===ruin+1)spire(F,a+3,y,6,18+pick(17),C,i===0?1:2)
 }
 box(x+n*w-4,y,8,h,C[0])
}
function wood(st,near){
 const C=air[st],F=field(near?1344:1152,(near?392:320)+(st===2||st===5?286:106),52*st+(near?9:3)),{w,h,im,r,pick,box,wave,pad,stroke}=F;
 const y=x=>rd(h-(near?48:82)+wave(x,3,1)*13+wave(x,7,st)*6+wave(x,16)*2);
 const B=near?[C[0],C[1],C[2],C[3]]:[C[2],C[3],C[4],C[5]];
 if(!near){
  for(let x=1;x<w;x+=3+pick(15))pine(F,x,y(x)+4,16+pick(57)+rd(14*wave(x,4)),C[3],C[4]);
  const M=[C[1],C[2],C[3],st===6?EMB[2]:E.lampstone[5]];
  if(st===1){for(let x of [65,293,361,787,1034])spire(F,x,y(x),10,36+pick(30),M,pick(2));bridge(F,354,289,5,43,92,M,3)}
  if(st===3){bridge(F,110,264,7,54,112,M,4);bridge(F,736,285,5,48,92,M,1)}
  if(st===2||st===5)for(let x of [81,408,766,1006])bridge(F,x,y(x)-93-pick(30),2+pick(2),36,170,M,1);
  if(st===4){priory(F,375,340,M,23);bridge(F,408,296,6,50,83,M,2);priory(F,932,347,M,0)}
  if(st===6){for(let x of [25,267,621,835]){priory(F,x,y(x)+5,M,pick(19));for(let j=0;j<3;j++)spire(F,x+pick(110),y(x)+4,6+pick(6),31+pick(46),M,2)}}
 }
 for(let x=0;x<w;x++)box(x,y(x),1,h,B[0]);
 if(near&&st===1)for(let x=0;x<w;x+=30+pick(89))pine(F,x,y(x)+2,26+pick(80),B[0],B[1]);
 const places=near?[[],[71,617,962],[86,360,556,921,1210],[152,741,1160],[60,573,1074],[125,380,941,1144],[37,426,650,945,1205]][st]:null;
 const stand=x=>{let ht=(near?[0,145,236,168,179,182,211]:[0,60,173,89,85,162,135])[st]+pick(near?74:52);
   tree(F,x,y(x)+7,ht,rd(ht*(near?.051:.033)),B,st,(r()-.5)*.51)};
 if(near)places.forEach(stand);else for(let x=28;x<w;x+=st===2||st===5?61+pick(89):126+pick(135))stand(x);
 for(let x=0;x<w;x+=8+pick(38)){
   let a=y(x),l=4+pick(27);
   if(st!==6&&st!==4)leaves(F,x,a,7+pick(26),3+pick(8),B);
   for(let j=0;j<8;j++){let b=x+pick(16);stroke(b,y(b)+1,b+pick(15)-7,y(b)-pick(l),1,.1,B[pick(2)])}}
 if(!near){
  for(let j=0;j<26;j++)pad(pick(w),h-78+pick(46),20+pick(86),1+pick(4),C[3],9);
  // the ground mist over the trees' feet: it lightens what stands in it (one step; two along its moonlit top), so the
  // trunks go down into it instead of ending over a flat field; its top a wavering edge in 2 px steps
  const lift=lifter(F,C);
  for(let x=0;x<w;x++){const yM=rd(h-97-wave(x,2)*10-wave(x,6)*6)&~1;for(let v=yM;v<h;v++)lift(x,v,v-yM<3?2:1)}
 }
 return im
}
// The road disappears among these outlying dead trees before the city.
export function endWood(){
 const F=field(960,260,839);
 for(const [x,y,h,l] of [[103,239,172,-.17],[328,246,198,.1],[412,243,109,-.15],[886,250,151,.22],[931,248,124,-.16]])
   tree(F,x,y,h,8,air[6],6,l);
 for(let x=0;x<F.w;x++)F.box(x,rd(219+10*F.wave(x,3)+4*F.wave(x,7)),1,F.h,air[6][0]);
 return F.im
}
export function country(){
 const o={woods_night:heavens(),woods_moon:moon(32,1),woods_moonV:moon(39,5),woods_moonS:moon(29,6),woods_moonL:moon(48,3)};
 for(let st=1;st<=6;st++){
  const k='woods_s'+st;
  for(let [d,im] of [['far',ridge(st)],['mid',wood(st,false)],['near',wood(st,true)]]){
   // Tight bounds above, unchanged foot. The room painter anchors on h.
   const top=im.bounds().y-1;
   if(top<0)throw new Error(k+d+' clips the skyline');
   // Both near strips occur only in one-storey (400 px) rooms. The
   // view is clamped to the room, so no camera can show higher rows.
   const start=d==='near'&&(st===2||st===6)?Math.max(top,im.h-400):top;
   o[k+d]=im.crop(0,start,im.w,im.h-start)
  }
 }
 const F=field(615,214,518);
 const C=[H[0],H[1],H[3],E.fireplaster[2]];
 for(let i=0;i<24;i++)spire(F,12+F.pick(589),155,4+F.pick(9),32+F.pick(70),C,F.pick(3));
 priory(F,372,157,C,53);priory(F,154,166,C,24);bridge(F,0,152,15,41,72,C,-1);
 o.woods_city=F.im;return o
}
