// Native pixels. Run node tools/art/commissions.mjs <district> or omit the
// name to rebuild every plate. Every region gets one 1024 x 544 sheet.
import { existsSync } from 'node:fs';
import { vista } from './vistas.mjs';
import { mix, Img, rng, hash } from './px.mjs';
import { ENV as E, PHOBOS as P } from './palette.mjs';
import { commissions } from '../../src/districts.js';
import { statueKnight, stand } from './panels/_statue.mjs';
import { banner as veeBanner, seal as veeSeal, livery, LIVERY } from './heraldry.mjs';
import { sculpt, rampOf } from './panels/_atelier.mjs';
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
 // a star is a boss of its metal, modelled from its own outline in the one light (it was a flat polygon)
 const star=(x,y,n,rad,inset,c,a=0)=>{
   const vertices=[];
   for(let i=0;i<2*n;i++){const t=i*PI/n+a,r=i%2?inset:rad;vertices.push(x+r*sin(t),y-r*cos(t))}
   const rp=rampOf(c);
   if(!rp||rad<8)return poly(c,...vertices);
   sculpt(N,Array.from({length:2*n},(_,j)=>[R(vertices[j*2]),R(vertices[j*2+1])]),rp.R,{bevel:rad>30?3:2,base:(rp.i+.5)/rp.R.length,contrast:.34,dome:.16})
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
 // Velscour's V (tools/art/heraldry.mjs, docs/HERALDRY.md). Every device a plate bore (the moon in a star, the tower,
 // the crown) is now his seal: a moulded boss of bell bronze, the V raised on a field of the district's colour.
 const blue=T[2]!=null&&(T[2]>>16&255)>(T[2]&255)*1.8;   // a blue cloth never bears gold (that is Tessariel's): his V is steel on it
 const VM=blue?E.marble.slice(3,8):G.slice(1,6), FIELD=T.slice(0,min(T.length,5));
 function emblem(x,y,r=17){veeSeal(N,x,y,r,{R:B,field:FIELD,metal:VM,studs:r>=14?8:0})}
 // The hangings: his banner in the district's livery, and his black war banner, torn (stdA and stdB of the plate)
 function standard(x,tail){
   const img=new Img(96,202);
   const kind=seed%3, second=kind===1&&!blue?LIVERY.gold:LIVERY.war;   // the second hanging is cut, torn and coloured by district
   veeBanner(img,tail?{cx:48,top:8,w:[60,52,56][kind],len:[176,168,150][kind],livery:second,tail:['swallow','point','square'][kind],rag:[14,0,20][kind],seed:seed%97+3,lean:kind?.14:-.16,crown:true}
     :{cx:48,top:8,w:62,len:184,livery:livery(FIELD,VM),tail:'point',seed:seed%89+1,crown:true});
   img.outline(tail?second.ink:FIELD[0],{only:(i,j)=>j>3});
   N.blit(img,x-48,256)
 }
 // A statue knight of the garrison (tools/art/panels/_statue.mjs), his plinth's foot on (x, y): no two districts'
 // the same (what he is cut or cast from, his helm, crest and stance come of the district's name); s: his weapon hand
 const HELMS=['horned','horned','great','horned','horned'],CRESTS=['none','crown','plume','none'],STANCES=['spear','halberd','sword','rest'];
 function sentry(x,y,s,o={}){
   const lift=C.length>=7?C.slice(C.length-6>1?2:1):I.slice(0);   // cut from the district's stone, two steps clear of its wall
   const mats=[[lift,null],[I,null],[B,E.verdigris]],[Rm,age]=mats[seed%3];
   const st=statueKnight({H:166,R:Rm,age,helm:HELMS[(seed>>2)%5],crest:CRESTS[(seed>>5)%4],stance:STANCES[(seed>>7)%4],side:s,cape:(seed>>9)%2===0,
     plinth:{h:22,R:C.length>=6?C:I},seed:seed%251,weather:.3+(seed%5)*.12,...o});
   stand(N,st,x,y,{shadow:false});return st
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

