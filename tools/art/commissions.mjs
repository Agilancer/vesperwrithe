// Native pixels. Run node tools/art/commissions.mjs <district> or omit the
// name to rebuild every plate. Every region gets one 1024 x 544 sheet.
import { existsSync } from 'node:fs';
import { vista } from './vistas.mjs';
import { mix, Img, rng, hash } from './px.mjs';
import { ENV as E, PHOBOS as P } from './palette.mjs';
import { commissions } from '../../src/districts.js';
const {sin,cos,PI,abs,min,max,round:R,floor}=Math;
const B=E.bronze, I=E.iron, G=E.gold, D=E.deep, W=E.wood;
// Plates whose pier and bay caps came out brighter than the floor he walks in their districts (each cell's lit top
// edges of 16 px or more against the walked tops, measured in rendered rooms with the pieces laid whole): their caps'
// lit rows stand a rung or two lower, so a piece on the wall never outshines the floor.
const LOWCAPS = new Map([['armoury', 1], ['barracks', 1], ['chainmarket', 1], ['conservatory', 1], ['oubliette', 2]]);   // rungs down
function plate(key,[stone,tint,horizon,device,sign],panel){
 const C=E[stone]||P[stone], T=E[tint]||P[tint], N=new Img(1024,544);
 const seed=[...key].reduce((a,b)=>a*33+b.charCodeAt(0)>>>0,47), rand=rng(seed),pick=n=>floor(rand()*n);
 const px=(x,y,c)=>N.px(R(x),R(y),c);
 const box=(x,y,w,h,c)=>N.rect(R(x),R(y),R(w),R(h),c);
 const line=(x,y,u,v,c)=>N.line(x,y,u,v,c);
 const poly=(c,...a)=>N.poly(Array.from({length:a.length/2},(_,j)=>[R(a[j*2]),R(a[j*2+1])]),c);
 const circle=(x,y,r,c)=>N.ellipse(R(x),R(y),r,r,c);
 const ring=(x,y,r,c,w=1)=>{
   for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
     const d=i*i+j*j;if(d<=(r+.4)**2&&d>(r+.4-w)**2)px(x+i,y+j,c)
   }
 };
 const star=(x,y,n,rad,inset,c,a=0)=>{
   const vertices=[];
   for(let i=0;i<2*n;i++){const t=i*PI/n+a,r=i%2?inset:rad;vertices.push(x+r*sin(t),y-r*cos(t))}
   poly(c,...vertices)
 };
 function skyline(){
  const roof=(x,y,w,h,style)=>{
   const l=x-w,r=x+w;
   box(l,y,2*w,256-y,D[1]); box(x,y,w,256-y,D[2]);
   for(let j=y+9;j<245;j+=22){
    box(l-1,j,2*w+2,2,D[0]);box(x,j-1,w,1,D[3]);
    for(let u=l+5;u<=r-5;u+=8){box(u,j+4,3,9,D[0]);if(pick(5)===0)box(u+1,j+5,1,5,pick(2)?B[4]:B[3])}
   }
   if(style===0){
    for(let a=l-2;a<r;a+=9)box(a,y-7,5,9,D[1]);
    box(l-3,y+2,2*w+6,5,D[0]);box(l-3,y+2,2*w+6,1,D[3]);
   }else{
    poly(D[1],l-5,y,x,y-h,r+5,y);poly(D[2],x,y-h,r+5,y,x+3,y);
    line(x,y-h,r+5,y,D[3]);line(x,y-h-12,x,y-h+6,D[0]);
    if(w>=17)poly(T[1],x,y-h-11,x+16,y-h-8,x+25,y-h-10,x+16,y-h-5,x,y-h-4)
   }
  };
  for(let x=20;x<1000;x+=16+pick(38))roof(x,157+pick(74),7+pick(10),22+pick(41),pick(2));
  // A pair of drum towers linked by the high gate. All turrets rise
  // out of the curtain wall, including the two behind the barbican.
  if(horizon==='watch'){
    const x=650;
    for(let a=x-110;a<=x+110;a++){
      const u=a-x,top=101+R(sin(u*.13)*2);
      box(a,top,1,256-top,D[2]); if(a%10<6)box(a,top-7,1,8,D[2]);
      if(abs(u)<27)box(a,143+R(abs(u)*.93),1,110,D[0]);
    }
    roof(x-80,63,21,35,0);roof(x+80,63,21,32,0);roof(x,69,26,47,1);
    for(let u of [-29,29])roof(x+u,77,9,36,1)
  }
  if(horizon==='eclipse'){
    star(511,98,38,92,70,T[1]);circle(511,98,69,T[3]);circle(507,97,65,D[0]);ring(511,98,78,B[2]);
  }
  let last;
  for(let x=42;x<996;x+=96+pick(118)){
   let y=89+pick(81),w=13+pick(17);
   if(last){
    const [a,b]=last;
    for(let i=a;i<=x;i++){const t=(i-a)/(x-a),j=b+(y-b)*t+65;
     box(i,j,1,10,D[1]);if(i%48<6)box(i,j,1,256-j,D[1]);
     if(i%6<3)box(i,j-4,1,5,D[1]);
     if(i%48>=6)box(i,j+10,1,16-R(Math.sqrt(21*21-(i%48-27)**2)*.75),D[1]);
     if(horizon==='watch')px(i,j-46+21*sin(t*PI),D[1]);
    }
   }
   roof(x,y,w,41+pick(32),pick(2));last=[x,y]
  }
  for(let x=0;x<1024;x++){let y=R(231+10*sin(x*PI/128)+6*sin(x*PI/32));box(x,y,1,256-y,D[0])}
 }
 skyline();
 function pier(x,y,h,w){
  const low=LOWCAPS.get(key)||0;   // two or more rungs down take the courses' lit lines down one as well
  box(x-w-2,y,2*w+5,h,D[0]);
  for(let i=-w;i<=w;i++){
   const sh=i< -w*.55?1:i>w*.87?2:i>w*.38?4:i<0?2:3;
   for(let j=0;j<h;j++){
    const k=(j+4)%27;
    px(x+i,y+j,C[k===0?0:k===1?max(1,min(sh+1,4)-(low>>1)):max(1,sh-(hash(i>>2,j>>3,seed)>.86?1:0))])
   }
  }
  for(let v of [y,y+8,y+h-18,y+h-10]){
   box(x-w-5,v,w*2+11,8,C[0]);box(x-w-4,v,w*2+9,4,C[3-low]);box(x-w,v,w+5,1,C[5-low]);box(x-w-3,v+5,w*2+7,1,C[2])
  }
 }
 function arch(x,y,w,h,glass){
  const rise=R(w*1.25),base=y+h;
  for(let i=-w;i<=w;i++){
   const tt=abs(i)/w,top=y+R(rise*(1-Math.sqrt(1-tt**1.36)));
   for(let j=top;j<=base;j++){
    const d=min(R((j-top)*(.86-tt*.53)),w-abs(i),base-j);
    let c=C[[0,0,2,3,4,2,1,0,2,3,2,1,0,0][d]??0];
    if(d===4&&i>0)c=C[5];
    if(d>1&&d<12&&j<y+rise&&R(Math.atan2(i,y+rise-j)*21)%6===0)c=C[1];
    if(d>=14){
      c=D[1];
      if(glass){
        const seam=abs(i)%22<2||(j-y)%64<3||((j+i)%22===0||(j-i)%22===0);
        const level=1+(hash(floor((i+j)/22),floor((j-i)/22),seed)>.52?1:0);
        c=seam?D[0]:j>base-32?D[1]:T[max(0,level-(j>base-74?1:0))];
      }else if(j%13===0)c=D[0];
    }
    px(x+i,j,c)
   }
  }
  for(let s of [-1,1])pier(x+s*(w-6),y+rise,base-y-rise+1,6);
  box(x-w-6,base-7,w*2+13,8,C[1]);box(x-w-6,base-7,w*2+13,2,C[4])
 }
 function wheel(x,y,r,n,metal=B){
  let A=metal;
  for(let t=0;t<n;t++){
   const a=t*2*PI/n,u=R(cos(a)*r),v=R(sin(a)*r);
   box(x+u-3,y+v-3,7,7,A[2]);box(x+u-2,y+v-2,4,3,A[4]);
   if(t%2===0){for(let i=-2;i<=2;i++)line(x+R(i*sin(a)),y-R(i*cos(a)),x+u+R(i*sin(a)),y+v-R(i*cos(a)),A[i===-2?4:i===2?0:2])}
  }
  for(let d=0;d<8;d++)ring(x,y,r-d,A[[0,4,3,2,3,1,4,0][d]]);
  circle(x,y,10,A[0]);circle(x,y,8,A[4]);circle(x,y,6,A[1]);circle(x+1,y-1,4,A[3])
 }
 function chain(x,y,h){
  for(let j=0;j<h;j++){let a=j%10;box(x-2,y+j,5,1,I[0]);px(x-1,y+j,I[a>1&&a<7?2:1]);px(x+1,y+j,I[a===2?5:3]);if(a===7||a===1)px(x,y+j,I[4])}
 }
 function emblem(x,y){
   if(panel) {
     star(x,y,5+seed%6,18,10,B[4],(seed%7)*PI/7);circle(x,y,9,T[1]);ring(x,y,9,B[5]);
     if(seed%2)star(x,y,4,8,3,T[4]);else{circle(x,y,6,B[4]);circle(x-3,y-2,5,T[1])}
   }else if(sign==='tower'){
    box(x-10,y-9,21,19,B[4]);box(x-13,y-13,27,6,B[5]);for(let i=-12;i<=12;i+=8)box(x+i,y-17,4,5,B[5]);
    box(x-3,y,7,11,T[0]);box(x-2,y-3,5,4,T[0]);for(let s of [-1,1])box(x+s*6,y-6,2,5,T[1]);
    poly(B[4],x-13,y+10,x+14,y+10,x,y+16);
   }else if(sign==='night'){
     star(x,y,9,20,12,B[4]);circle(x,y,12,B[5]);circle(x-3,y-1,11,D[0]);circle(x-4,y,3,T[4])
   }else if(sign==='crown'){
     poly(B[5],x-13,y+9,x-18,y-10,x-6,y,x,y-16,x+6,y,x+18,y-10,x+13,y+9);
     box(x-12,y+11,25,2,B[4]);circle(x,y+4,3,T[1])
   }else{star(x,y,8,18,7,B[4]);circle(x,y,6,T[1]);circle(x,y,3,B[5])}
 }
 function standard(x,tail){
   const y=267;
   box(x-44,y-3,89,6,I[0]);box(x-43,y-2,87,2,B[3]);for(let s of [-1,1])circle(x+s*43,y-1,4,B[5]);
   for(let i=-31;i<=31;i++){
    let end=tail?123+R(16*sin(i*.2))+pick(6):179-R(abs(i)*.97);
    for(let j=0;j<end;j++){
      let t=R(1.4+sin(i*.31+j*.009)*.75+sin(i*.12)*.58);
      let c=T[max(0,min(3,t))];
      if(abs(i)===31||end-j===1)c=D[0];else if(abs(i)===27||end-j===5)c=B[t+1];else if(abs(i)===24||j===17)c=B[3];
      if(j<4&&abs(i)%12<5)continue;px(x+i,y+j,c)
    }
   }
   ring(x,y+62,23,B[3]);ring(x,y+62,21,B[2]);emblem(x,y+62);
   for(let s of [-1,1])line(x+s*18,y+83,x,y+111,B[3])
 }
 function sentry(x,y,s){
   const z=(u,v)=>[x+s*u,y+v],shape=(c,...a)=>poly(c,...a.flatMap(([i,j])=>z(i,j)));
   // Greaves, divided surcoat and four plates of the hanging tassets.
   shape(T[0],[-43,3],[-37,-138],[12,-130],[37,0]);
   for(const d of [-1,1]){
     const u=x+13*d;
     box(u-8,y-66,17,66,I[0]);box(u-6,y-56,13,54,C[2]);box(u+1,y-54,4,49,C[4]);
     box(u-11,y-6,22,6,C[3]);box(u-8,y-3,18,2,C[1]);
     for(let i=0;i<3;i++)box(u-7,y-43+i*5,15,2,B[3])
   }
   shape(I[0],[-32,-145],[1,-151],[31,-134],[17,-81],[-20,-80]);
   shape(C[3],[-31,-141],[0,-150],[25,-135],[14,-94],[0,-85],[-19,-95]);
   shape(C[5],[0,-146],[20,-136],[11,-104],[1,-94]);
   shape(C[2],[-24,-135],[0,-124],[2,-94],[-16,-99]);
   for(let i=0;i<4;i++){const Y=y-87+i*7;box(x-21-i,Y,42+2*i,8,I[0]);box(x-19-i,Y+1,38+2*i,5,C[2]);box(x+i,Y+2,18,2,C[4])}
   shape(T[1],[-8,-90],[10,-89],[8,-38],[0,-26],[-8,-41]);line(x,y-84,x,y-37,B[4]);
   for(let d of [-1,1]){
     const u=x+27*d;circle(u,y-132,17,C[1]);circle(u+2,y-134,15,C[3]);circle(u+5,y-138,9,C[4]);
     for(let j=0;j<6;j++){box(u-9,y-123+j*6,19,8,I[0]);box(u-7,y-122+j*6,16,5,C[2]);box(u+2,y-121+j*6,5,3,C[4])}
     line(u-13,y-128,u+13,y-128,B[4])
   }
   // The visor turns towards the stair. The spear butt stands on the dais.
   circle(x,y-164,18,I[0]);circle(x,y-164,16,C[3]);circle(x+4,y-167,11,C[4]);
   shape(C[2],[-13,-166],[18,-165],[15,-143],[4,-137],[-12,-144]);
   shape(I[0],[-9,-164],[19,-167],[18,-159],[4,-156]);
   for(let i=0;i<4;i++)line(x+s*(2+i*3),y-154,x+s*(3+i*3),y-145,C[0]);
   shape(B[3],[-15,-168],[-22,-197],[-8,-183],[0,-203],[8,-182],[18,-194],[13,-170]);
   line(x-13,y-169,x+15,y-169,B[5]);circle(x,y-175,4,T[3]);
   const u=x+43*s; box(u-2,y-183,5,183,W[0]);box(u,y-183,2,182,B[3]);
   star(u,y-190,4,20,6,C[4]);line(u,y-214,u,y-174,B[5]);
   for(let i=0;i<4;i++){box(u-6,y-105+i*4,11,4,I[0]);box(u-4,y-105+i*4,9,2,C[4])}
   shape(I[1],[-49,-111],[-25,-118],[-4,-111],[-6,-65],[-27,-40],[-46,-65]);
   shape(B[4],[-47,-109],[-25,-115],[-6,-109],[-9,-66],[-27,-43],[-44,-65]);
   shape(T[1],[-44,-106],[-25,-112],[-9,-106],[-12,-66],[-27,-48],[-41,-67]);
   emblem(x-s*26,y-83)
 }
 function dais(){
   for(let j=0;j<3;j++){let x=65-j*9,y=514+j*10;box(x,y,320-2*x,10,C[0]);box(x+1,y,318-2*x,7,C[2]);box(x,y,320-2*x,1,C[4]);box(x+6,y+3,308-2*x,1,B[3])}
 }
 // Shared materials, lit on the right edge.
 const bar=(x,y,u,v,w,A=B)=>{
   const tall=abs(v-y)>abs(u-x);
   for(let i=-w;i<=w;i++){
     let a=tall?i:0,b=tall?0:i;
     line(R(x+a),R(y+b),R(u+a),R(v+b),A[abs(i)===w?0:i===(tall?w-1:1-w)?4:i<0?2:3])
   }
 };
 const post=(x,y,w,h,A=C)=>{
   box(x-w,y,w*2,h,A[0]);box(x-w+2,y+1,2*w-4,h-2,A[2]);box(x,y+1,w-2,h-2,A[3]);box(x+w-4,y+1,2,h-2,A[4]);
   for(let v of [y,y+h-8]){box(x-w-3,v,2*w+6,8,A[0]);box(x-w-2,v+1,w*2+4,5,A[2]);box(x-w-2,v+1,w*2+4,1,A[4])}
 };
 const oval=(x,y,w,h,c)=>N.ellipse(R(x),R(y),R(w),R(h),c);
 const both=f=>{for(let s of [-1,1])f(s,(d)=>160+s*d)};
 const jewel=(x,y,r,A=T)=>{
    circle(x,y,r+2,D[0]);circle(x,y,r+1,B[4]);circle(x,y,r,A[1]);circle(x+1,y-1,R(r*.68),A[3]);circle(x+2,y-2,R(r*.26),A[4]);
 };
 const spark=(x,y,w,h,A=T)=>{
   for(let i=0;i<w;i++)px(x+pick(w)-w/2,y+pick(h),A[2+pick(3)])
 };
 const kit={N,E,P,I,W,B,G,D,C,T,pick,box,line,poly,px,circle,star,ring,wheel,chain,pier,arch,emblem,sentry,dais,bar,post,oval,both,jewel,spark,mix};
 let annex;
 const far=()=>{
   if(commissions[key][9]){
     const foreground=N.d.slice(1024*256);
     vista(kit,commissions[key][9]);
     N.d.set(foreground,1024*256);
   }
   return N;
 };
 // A district whose painter is built with the atelier (panels/_atelier.mjs)
 // owns every cell of the lower half: none of the old flat kit is drawn.
 // Iron stair balusters. The Barbican has no grand stair.
 function balusters(){if(device!=='capstan')for(let s of [-1,1]){
   const x=s===1?936:968;
   for(let j=0;j<16;j++){
     const y=330+(s===1?j:15-j);
     box(x+j,y,1,10,I[0]);box(x+j,y+5,1,2,B[2]);
     box(x+j,y-38,1,4,I[1]);box(x+j,y-38,1,1,B[4]);
     if(j===1||j===2||j===14)box(x+j,y-34,1,34,I[j===1?3:2]);
   }
   poly(I[2],x+8,303,x+14,319,x+8,335,x+2,319);
   poly(I[1],x+8,308,x+12,319,x+8,330,x+4,319);
   circle(x+8,319,2,B[4])
 }}
 if(panel?.atelier){balusters();panel(kit);return far()}
 function centerpiece(){
   arch(160,266,127,277,false);
   if(panel)annex=panel(kit);
   if(device==='sentinel'){
     for(let j=-2;j<=2;j++)line(160+j*28,385+abs(j)*19,160+j*28,529,T[1]);
     circle(160,358,58,T[0]);star(160,358,24,76,45,B[2]);ring(160,358,50,B[4]);ring(160,358,45,B[3]);
     sentry(160,514,1);dais()
   }
   if(device==='eclipse'){
     // A ruptured sun behind a vacant throne. Blades form the seat's back.
     for(let i=0;i<28;i++){
       const a=i*PI/14,l=69+18*(i%2),u=160+R(l*cos(a)),v=380+R(l*sin(a));
       line(160,380,u,v,B[3]);circle(u,v,2,G[2]);
     }
     circle(160,380,61,T[1]);ring(160,380,63,B[4],2);
     star(160,380,17,60,38,T[3]);circle(160,380,40,G[3]);
     circle(155,377,39,D[0]);ring(155,377,33,T[1]);
     for(let s of [-1,1]){
       for(let i=0;i<5;i++){
         const x=160+s*(10+i*9),y=401+i*6;
         poly(I[3],x-5,y+63,x,y-20,x+6,y+65);
         line(x,y-19,x+2,y+52,I[5]);
         line(x-6,y+39,x+6,y+39,B[4])
       }
       box(160+s*42-7,450,15,65,B[2]);box(160+s*42-5,454,8,60,B[4]);
       star(160+s*42,444,4,13,5,B[5]);
       chain(160+85*s,375,85);circle(160+85*s,459,5,B[3])
     }
     box(126,448,69,65,T[0]);box(129,455,63,30,T[2]);box(124,487,73,7,B[4]);box(124,494,73,20,B[1]);
     for(let i=133;i<199;i+=11)box(i,496,3,17,B[3]);
     emblem(160,435);dais()
   }
   if(device==='capstan'){
     for(let i of [96,116,204,224])chain(i,337,201);
     for(let j=0;j<3;j++){
       const a=351+j*67;
       box(65,a,191,10,I[0]);box(65,a,191,2,I[3]);
       for(let i=66;i<250;i+=17)box(i,a+3,3,3,B[4])
     }
     wheel(155,397,78,24);wheel(218,471,32,12,I);wheel(116,486,24,12,I);
     circle(155,397,26,I[1]);ring(155,397,26,B[4],2);emblem(155,397)
   }
 }
 centerpiece();
 arch(400,291,66,252,true);arch(560,291,66,252,false);
 for(let x of [400,560]){
   for(let i=-1;i<=1;i++){
     const u=x+i*29;line(u-14,415,u,384,D[0]);line(u,384,u+14,415,D[0]);
     box(u-15,415,3,114,C[2]);box(u+13,415,3,114,C[2])
   }
   circle(x,362,24,D[1]);ring(x,362,24,C[4],2);ring(x,362,20,C[3]);if(x===560)emblem(x,362);else{star(x,362,8,19,8,C[4]);circle(x,362,6,T[2]);ring(x,362,5,B[4])}
 }
 for(let i=-1;i<=1;i++){chain(560+i*25,412-abs(i)*8,114);box(556+i*25,486,9,21,B[2]);box(558+i*25,488,4,16,B[3])}
 if(device==='eclipse'){
   star(400,383,18,48,34,B[3]);circle(400,383,35,T[2]);ring(400,383,34,B[4],2);
   circle(400,383,28,G[3]);circle(396,381,27,D[0]);ring(396,381,22,T[1]);
 }
 pier(672,256,288,19);
 if(panel) {
   for(const x of [400,560]){
     if(x===400&&seed%3===0)continue;
     for(let i=-1;i<=1;i++){
       const u=x+i*25,y=441+pick(46);
       chain(u,408,y-404);star(u,y,4,16,6,B[3]);jewel(u,y,4);
       if(seed%2)line(u,y+12,u,503,B[3]);
     }
   }
   for(let y of [299,481]){ring(672,y,15,B[2],3);jewel(672,y,6)}
 }
 balusters();
 standard(784,false);standard(880,true);
 if(annex)annex();
 return far();
}
for(const k of process.argv.length>2?process.argv.slice(2):Object.keys(commissions)){
 const spec=commissions[k];
 const file=new URL('./panels/'+k+'.mjs',import.meta.url);
 const panel=spec[3]==='studio'||existsSync(file)?(await import(file.href)).default:null;
 plate(k,spec,panel).save('assets/landmarks/'+k+'.png');
}

