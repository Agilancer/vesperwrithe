// Roadside carvings and votive objects. Coordinates local to the artwork;
// all additions are baked into the existing, lazily loaded district atlases.
import {Img,rng,hash,clamp,fbm} from './px.mjs';
import {ENV as E, PHOBOS as P} from './palette.mjs';
import {BK,IR,ST,GR,ASH,OL,MO,LF,RT,EA,CHAR,GROT,LICH,HEATH,OLV,BONE,THATCH,BIR,ROPE,EMB,branch,knot} from './woods_kit.mjs';
import {CLOTH,clothItem} from './cloth.mjs';
const {sin,cos,round:rd,abs,max,min,floor}=Math;
const B=E.bronze,M=E.marble,H=E.hall,W=E.wood,V=E.verdigris,red=E.carpet;
const ink=E.deep[0];
function path(im,c,...a){for(let i=2;i<a.length;i+=2)im.line(a[i-2],a[i-1],a[i],a[i+1],c)}
function shape(im,c,...a){im.poly(Array.from({length:a.length/2},(_,i)=>a.slice(i*2,i*2+2)),c)}
function hoop(im,x,y,r,c,t=1){
 for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){let d=Math.hypot(i,j);if(d<=r+.2&&d>=r-t+.25)im.px(x+i,y+j,c)}
}
function rosette(im,x,y,r,C){
 im.ellipse(x,y,r,r,C[0]);hoop(im,x,y,r-1,C[3]);hoop(im,x,y,r-3,C[1]);
 for(let j=0;j<8;j++){
   let a=Math.PI*.25*j,u=cos(a),v=sin(a);
   im.line(x+2*u,y+2*v,x+(r-2)*u,y+(r-2)*v,C[3]);
   let d=r*.58;im.ellipse(rd(x+d*u),rd(y+d*v),max(1,floor(r*.115)),max(1,floor(r*.115)),j%2?C[2]:C[4])
 }
 im.ellipse(x,y,2,2,C[4]);im.px(x+1,y-1,C[5])
}
function block(im,x,y,w,h,C,sd=0){
 im.rect(x,y,w,h,C[0]).rect(x+1,y+1,w-2,h-2,C[2]).rect(x+1,y,w-3,1,C[4]);
 im.rect(x+w-3,y+1,2,h-3,C[3]).rect(x+1,y+h-3,w-3,2,C[1]);
 for(let i=0;i<w/10;i++){let a=x+2+floor(hash(i,y,sd)*(w-5));im.rect(a,y,2,1,C[3]);if(i%3===0)im.rect(a-1,y+1,2,1,C[1])}
}
function ivy(im,x,y,len,sd,C=LICH){
 const r=rng(sd);let t=x;
 for(let i=0;i<len;i++){
   t+=sin(i*.37+sd)*.84;
   im.px(t,y+i,C[1]);if(i%3===0){
    let d=r()<.5?1:-1,b=t+d*(1+r()*3);
    im.line(t,y+i,b,y+i-1,C[1]).rect(b-2,y+i-2,5,3,C[0]).rect(b-1,y+i,3,3,C[1]).rect(b,y+i-2,3,2,C[2]).rect(b+1,y+i-2,2,1,C[3]);if(r()<.33)im.rect(b+1,y+i+2,2,2,H[4])}
 }
}
function pennant(im,x,y,w,h,sd,blue=false){
 const C=blue?[ink,E.water[1],E.water[2],E.water[3],E.ice[3]]:red;
 im.rect(x-5,y-3,w+10,3,BK[0]).rect(x-4,y-3,w+8,1,B[3]);
 if(CLOTH.bare)return;   // its bar stays; the cloth waves in the game (tools/art/cloth.mjs, src/flags.js)
 for(let i=0;i<w;i++){
  let n=h-abs(i-w/2)*1.1-floor(hash(i>>1,sd)*6)-(i===4||i===w-6?12:0);
  for(let j=0;j<n;j++){
   let a=x+i+rd(sin(j*.088+sd)*j*.06),v=sin(i*.42+j*.027+sd);
   let b=(i===2||i===w-3||j===4||j===floor(h-abs(i-w/2)*1.1)-10);
   im.px(a,y+j,b?B[v>.3?5:3]:i===0||i===w-1?ink:C[v>.68?3:v>-.36?2:1])
  }
 }
 let a=x+(w>>1),b=y+rd(h*.36);
 path(im,B[5],a,b-11,a-6,b,a,b+10,a+6,b,a,b-11);im.rect(a-1,b-5,3,11,B[4]).rect(a,b+7,1,12,B[5]);
 for(let k=0;k<3;k++)im.rect(a-5+k,b-4+k*3,11-k*2,1,B[5])
}
// The first Watch, in a winged mantle. Chisel planes step from the shadow
// beneath the cowl to the knuckles, then to the edge of the votive sword.
function watch(winged,ruin=false,drowned=false){
 const im=new Img(158,194),C=ruin?[ink,IR[1],IR[2],IR[3],IR[4],IR[5]]:[ink,M[0],M[1],M[2],M[3],M[4]];
 const poly=(i,...a)=>shape(im,C[i],...a),ln=(i,...a)=>path(im,C[i],...a);
 const c=79;
 if(winged){
 for(let s of [-1,1]){
  let p=(k,...a)=>poly(k,...a.map((v,i)=>i%2?v:c+v*s));
  p(0,12,73,27,45,48,34,69,9,68,34,61,60,50,82,39,111,15,134);
  p(2,15,76,25,52,47,39,65,21,56,63,40,91,23,113);
  for(let j=0;j<10;j++){
   let x=24+j*1.8,y=70-j*2,u=38+j*3.6,v=132-j*13.5+(s<0?4:0);
   if(ruin&&s<0&&j>6)continue;
   p(0,x,y,u-5,v+1,u,v,u-1,v+10,x-4,y+15);
   p(3,x,y,u-6,v+3,u-1,v,u-4,v+8,x-1,y+10);
   p(4,x+2,y,u-1,v-3,u,v,x+2,y+4);
  }
  for(let j=0;j<7;j++){
   let x=19+(j%3)*7,y=65+floor(j/3)*12-(j%3)*7;
   p(1,x,y,x+9,y-6,x+8,y+9,x+2,y+15,x-2,y+7);
   p(3,x,y,x+8,y-6,x+5,y+8,x+1,y+11);
   p(4,x,y,x+8,y-6,x+4,y,x,y+3)
  }
 }}
 if(!ruin){
  hoop(im,c,40,27,B[1],4);hoop(im,c,40,26,B[4]);hoop(im,c,40,23,B[3]);
  for(let j=-4;j<=4;j++){let a=j*.36;
   im.line(c+sin(a)*21,40-cos(a)*21,c+sin(a)*(j%2?30:36),40-cos(a)*(j%2?30:36),B[4]);
   im.ellipse(rd(c+sin(a)*26),rd(40-cos(a)*26),1,2,B[5])}
 }
 poly(0,76,21,89,27,96,49,105,57,112,83,104,97,107,132,116,154,108,161,47,163,40,157,53,134,57,101,46,86,51,62,63,50,65,32);
 poly(2,77,24,88,30,93,52,102,59,108,80,96,99,102,134,111,155,87,159,46,158,56,135,61,92,50,82,54,61,66,51,69,31);
 poly(3,77,24,87,30,93,54,85,63,74,58,65,53,69,32);
 poly(4,78,24,86,29,89,42,81,33,75,34,69,47,70,32);
 poly(0,75,33,83,36,89,54,79,66,66,52);
 poly(2,73,41,83,42,82,51,78,56,74,54,70,47);
 ln(4,76,44,74,48,77,48);ln(3,75,52,78,52,81,49);
 ln(5,70,44,75,32,82,35,88,48);ln(3,65,51,71,63,80,69,91,56);
 for(let j=0;j<6;j++){
   let x=56+j*8,u=47+j*11;
   poly(1,x,89,u,155,u+5,157,x+6,106);
   poly(j%2?4:3,x+3,96,u+4,149,u+9,154,x+8,120)
 }
 poly(3,54,62,65,53,67,68,77,79,69,92,56,85,49,79);
 poly(4,56,61,64,55,58,73,70,82,66,86,53,78);
 poly(3,95,55,103,61,108,84,99,93,79,86,83,77,95,72);
 poly(4,99,58,105,76,91,79,87,85,81,80,93,74);
 ln(5,57,60,64,55,67,68);ln(5,97,56,103,63,106,74,96,77);
 ln(1,52,80,64,94,76,85,92,93,106,85);
 im.rect(77,66,5,29,B[1]).rect(79,66,2,28,B[4]);
 for(let [x,y] of [[72,77],[77,83]])for(let i=0;i<3;i++)im.rect(x,y+i*2,8-i,2,C[2]).rect(x+1,y+i*2,6-i,1,C[5]);
 path(im,B[3],62,89,68,92,91,92,97,89);im.rect(65,93,29,2,B[4]);rosette(im,79,94,5,B);
 poly(1,74,97,84,97,81,146,78,153);poly(4,77,98,82,98,79,148);ln(5,81,100,80,133);
 block(im,43,159,72,6,C);block(im,48,165,62,22,C);block(im,39,187,80,7,C);
 for(let x of [55,103])im.rect(x,167,3,14,C[3]);
 rosette(im,79,175,9,C);ivy(im,50,155,30,8);ivy(im,105,161,13,31);
 if(ruin){ivy(im,67,35,43,11);ivy(im,59,56,40,19);path(im,C[0],99,99,96,110,99,116,93,127)}
 if(ruin&&winged){
  shape(im,0,0,0,55,0,51,53,45,49,41,61,36,58,28,74,12,68,0,74);
  path(im,C[4],29,74,36,58,42,62,45,50,51,54);
  path(im,ink,63,158,60,165,66,171,61,179,62,185,54,193);
  path(im,C[4],64,158,61,165,67,171,62,179);
  shape(im,0,38,182,46,185,54,194,38,194)
 }
 if(drowned){
  shape(im,0,33,0,124,0,124,67,100,66,95,58,87,66,81,62,77,67,65,60,60,70,36,63);
  path(im,C[4],61,70,66,61,77,68,83,63,88,67,95,59,100,67);
  path(im,ink,83,63,86,73,82,79,86,88);
  ivy(im,65,64,53,68,P.grave);
  for(let y=145;y<194;y++)for(let x=36;x<120;x++)if(im.a(x,y)&&y>151+rd(sin(x*.39)*3)){
    const v=C.indexOf(im.get(x,y));if(v>0)im.px(x,y,P.grave[v])
  }
  for(let x of [53,68,92,97])ivy(im,x,151+x%5,20,x,P.grave)
 }
 return [im,c,194]
}
function finial(im,x,y,h,C=ST){
 block(im,x-6,y,13,h,C);block(im,x-8,y-5,17,6,C);block(im,x-8,y+h-8,17,8,C);
 im.rect(x-3,y+3,7,h-14,C[1]).rect(x+3,y+3,1,h-14,C[4]);
 shape(im,C[0],x-6,y-5,x,y-35,x+7,y-5);shape(im,C[3],x,y-32,x+5,y-6,x,y-6);
 im.rect(x,y-38,1,9,C[4]).rect(x-2,y-33,5,1,C[4])
}
function arch(im,x,y,w,h,C){
 for(let s of [-1,1])for(let i=0;i<=w;i++){
   let j=rd((w-Math.sqrt((w-i)*(w+i*.32)))*1.35);
   let a=x+s*i;
   im.rect(a,y+j-6,1,9,C[0]).rect(a,y+j-5,1,4,C[3]).rect(a,y+j-1,1,2,C[1]).px(a,y+j-5,C[4]);
   if(i===w)im.rect(a-3,y+j-4,7,h-j+4,C[1]).rect(a,y+j-4,2,h-j+4,C[3])
 }
}
function shrine(){
 let im=new Img(224,230);
 for(let j=0;j<12;j++)for(let x=73-j%2*6;x<142;x+=13)block(im,x,103+j*6,13,6,ST);
 im.rect(79,107,3,67,ST[1]).rect(141,107,3,67,ST[1]);
 for(let s of [-1,1]){
  let x=112+s*66;
  finial(im,x,105,124);arch(im,x-s*17,129,16,98,ST);
  pennant(im,x-s*16-10,155,21,63,8+s,true);
  shape(im,ST[0],x-5,116,x+5,116,112+s*28,77,112+s*23,77);
  im.line(x,109,112+s*29,79,ST[4]);ivy(im,x+2,104,s===1?42:78,s+14)
 }
 for(let s of [-1,1])finial(im,112+s*34,92,138);
 shape(im,ST[0],69,103,89,72,112,17,135,72,155,103);
 for(let y=35;y<102;y++){
  let w=rd((y-28)*.55);
  for(let x=-w;x<=w;x++)im.px(x+112,y,ST[(x>0?2:1)+(y%6===0?1:0)+(abs(x)>w-3?1:0)])
 }
 im.rect(111,4,3,36,B[3]).rect(106,12,13,3,B[4]);rosette(im,112,75,17,B);
 block(im,67,101,91,8,ST);
 arch(im,112,122,31,108,ST);return [im,112,230]
}
function crypt(){
 const im=new Img(640,128);
 for(let [x,w] of [[10,74],[93,77],[175,65],[250,82],[347,100],[505,114]]){
  im.rect(x,0,w,128,ST[0]);let a=x+(w>>1),b=(w>>1)-6;
  arch(im,a,3,b,125,ST);finial(im,x+2,15,113,ST);
  for(let s of [-1,1]){let u=a+s*rd(b*.44);arch(im,u,40,rd(b*.37),88,[ink,ST[0],ST[1],ST[2],ST[3]]);
   im.rect(u-4,63,8,49,ST[1]);shape(im,ST[2],u-4,63,u,48,u+4,63);
   for(let i=0;i<4;i++)im.rect(u-4,68+i*13,8,2,ST[0])}
  rosette(im,a,28,12,x===175?B:ST);block(im,x,116,w,12,ST);ivy(im,x+6,2,27+x%55,x)}
 return [im,0,128]
}
// The den has a ribbed roof of exposed roots and luminous gill fungi,
// distinct from the chancel's dressed stone.
function den(){
 const im=new Img(448,160),r=rng(530);
 for(let j=0;j<19;j++){
   let x=rd(r()*436),h=rd(23+r()*112),d=rd(48-r()*96);
   branch(im,[[x,0],[x+9,19],[x+d*.52,33],[x+d,49],[x+d-12,h]],8+r()*11,1,{R:BK,b:1,seed:j*17});
 }
 for(let [x,y,n] of [[34,158,5],[152,159,3],[373,159,8],[286,158,4],[414,158,3]])for(let j=0;j<n;j++){
   let h=rd(6+r()*23),u=x+rd(r()*38)-19,v=y-h,w=rd(3+r()*6);
   im.line(u+3,y,u,v,P.drowned[2]).line(u+4,y,u+1,v,P.drowned[3]);im.ellipse(u,v,w,rd(w*.52),P.drowned[1]);
   im.ellipse(u,v-2,w-1,rd(w*.45),V[1]);im.rect(u-w+2,v-1,w+1,1,V[2]).rect(u,v-3,3,1,P.drowned[5])
 }
 return [im,0,160]
}
// A lateral leader, rooted behind a climbable bole. Its irregular fork and
// drooping tips never have a straight upper edge like the walkable limbs.
function leader(n,v){
 const im=new Img(160,216),x=17;
 const m=n===5?RT:BK,C=n===5?P.grave:n===3?E.leaf:GR;
 const forks=v===0?[[x,202],[42,162],[47,124],[86,87],[94,45],[127,27]]:v===1?
 [[x,195],[35,117],[31,90],[51,70],[72,27]]:[[x,199],[46,140],[83,126],[112,98],[123,59]];
 const o={R:m,b:n===5?1:2};
 branch(im,forks,28,2,o);
 const [a,b]=forks[2];
 branch(im,[[a,b],[a+29,b-10],[a+40,b-27],[a+66,b-35]],11,1,o);
 branch(im,[forks[3],[forks[3][0]-8,39],[forks[3][0]+4,17]],8,1,o);
 for(let [u,t] of [forks.at(-1),[a+66,b-35],[forks[3][0]+4,17]]){
  for(let j=0;j<4;j++)leaves(im,u-8+j*4,t+j*3,n*31+v*55+j,C);
  ivy(im,u,t+5,20+u%39,u,C)
 }
 return [im,x,201]
}
function roadCross(){
 const im=new Img(104,148);hoop(im,52,45,32,ST[0],9);hoop(im,52,45,30,M[3],5);hoop(im,52,45,29,M[4]);
 for(let j=0;j<16;j++){let a=j*Math.PI/8;im.ellipse(rd(52+28*cos(a)),rd(45+28*sin(a)),1,2,B[3])}
 block(im,46,3,13,131,M);block(im,11,39,83,13,M);
 for(let [x,y] of [[52,10],[17,45],[87,45],[52,91]])rosette(im,x,y,6,B);
 rosette(im,52,45,14,B);
 for(let j=0;j<3;j++)block(im,37-6*j,122+8*j,31+12*j,9,M);
 ivy(im,22,38,30,17);ivy(im,62,118,27,15);return [im,52,146]
}
function altar(){
 const im=new Img(222,166);
 for(let s of [-1,1]){
  let x=111+85*s;finial(im,x,61,104,GROT);pennant(im,x-12,75,25,72,41+s);
  path(im,B[2],x,56,x-s*12,67,x-s*25,68,x-s*36,62,x-s*46,44);
  for(let j=0;j<6;j++)im.rect(x-s*(8+j*4),65+rd(4*sin(j*.6)),2,4,B[4])
 }
 hoop(im,111,71,63,B[1],4);hoop(im,111,71,62,B[4]);hoop(im,111,71,56,B[3]);
 for(let k=0;k<18;k++){let a=Math.PI*(k-9)/12;
  let x=rd(111+59*sin(a)),y=rd(71-59*cos(a));im.ellipse(x,y,3,3,B[2]);hoop(im,x,y,3,B[4]);im.rect(x,y-1,1,3,B[5])}
 return [im,111,166]
}
function ossuary(open){
 const im=new Img(64,82);
 for(let j=0;j<9;j++)for(let x=-j%2*11;x<64;x+=22)block(im,x,j*10,22,10,ST);
 im.rect(11,16,42,64,ST[0]);arch(im,32,5,24,75,ST);
 if(open){
  for(let j=0;j<3;j++){
   for(let x of [21,32,43]){
    let y=32+j*17;im.ellipse(x,y,4,5,GROT[3]).rect(x-3,y+2,6,5,GROT[2]);
    im.rect(x-3,y,2,2,ink).rect(x+1,y,2,2,ink).rect(x,y+3,1,2,ink)
   }
   block(im,12,40+j*17,40,4,ST)
  }
 }else {rosette(im,32,29,13,ST);im.rect(30,41,5,32,ST[2]).rect(20,52,25,4,ST[3])}
 ivy(im,10,0,51,35);ivy(im,51,3,21,27);return [im,0,81]
}
export function relics(n){
 const limbs={leader0:leader(+n,0),leader1:leader(+n,1),leader2:leader(+n,2)};
 switch(+n){
 case 1:return {...limbs,cross:roadCross(),watch:watch(true)};
 case 2:return {...limbs,lostWatch:watch(true,true)};
 case 3:return {...limbs,riverWatch:watch(false,true)};
 case 4:return {...limbs,belfry:shrine()};
 case 5:return {...limbs,votive:ossuary(false),ossuary:ossuary(true),barrowWatch:watch(false,true,true)};
 case 6:return {wayHalo:altar(),lastWatch:watch(false)};
 default:return {}
 }
}
export function underwood(){return {reliquary:crypt(),foxden:den()}}

// Keep geology independent of the lip, bank, roots, large cracks and dressed stone.
// One toroidal bed for the entire room. Slabs wrap both ways before being lit.
function strata(im,k,sd){
 const r=rng(sd),w=im.w,h=im.h,rock=k==='fillrock',char=k==='fillchar',wet=k==='fill2';
 const C=rock?[ink,GROT[0],GROT[1],GROT[2],GROT[3]]:char?[CHAR[0],CHAR[1],ASH[0],ASH[1],ASH[2]]:wet?[EA[0],EA[1],GROT[1],GROT[2],GROT[3]]:[EA[0],EA[1],EA[2],EA[3],E.bark[4]];
 const pick=n=>floor(r()*n);
 const p=(x,y,c)=>im.px((x+w)%w,(y+h)%h,c);
 for(let i=0;i<w*h/(rock?370:650);i++){
  const ox=pick(w),oy=pick(h),count=1+pick(5),d=r()>.45?1:-1;
  for(let j=0;j<count;j++){
   const a=ox+pick(58)-29,b=oy+pick(18)-9,l=5+pick(rock?42:wet?28:20),t=2+pick(rock?10:8);
   const cut=pick(5)+2,base=pick(6)>3?2:1;
   for(let x=0;x<l;x++){
    let q=floor(x*d*.13+sin(x*.22+i)*.8),u=min(x,l-x-1);
    let y0=b+q+max(0,cut-u),y1=b+q+t-max(0,rd((cut+2-u)*.45));
    for(let y=y0;y<=y1;y++){
      let v=y===y1?0:y===y0&&x>=cut&&x<l-3?base+1:y-y0<3&&x>l*.66?base+1:base;
      p(a+x,y,C[v])
    }
   }
  }
 }
}
// Warm rim and bark ribbons run with the grain. Ramps already describe each
// material; local hue changes are kept out of shared joins and anchor rows.
const groups=[BK,RT,EA,ST,GR,LF,LICH,MO,CHAR,ASH,IR,GROT,E.wood,E.bark,E.leaf,E.hall,ROPE,P.grave,P.plague,BIR];
const shade=new Map(groups.flatMap(g=>g.map((c,i)=>[c,[g,i]])));
function surface(im,sd,tree,leaf,ground){
 const {w,h}=im,copy=Img.from(im);
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   let c=copy.get(x,y),m=shade.get(c);if(!m||!m[1])continue;
   const [R,n]=m,bark=tree&&(R===BK||R===RT||R===CHAR||R===E.bark);
   let v=0;
   if(bark){
     let u=rd(x+.87*sin(y*.13+sd)+1.6*sin(y*.048+x*.11));
     let b=hash(u>>1,(y+rd(5*sin(x)))>>4,sd);
     if(b<.24&&n>1)v=-1;
     if(b>.78&&n>1)v=1;
     if(n===1&&copy.a(x+1,y)&&!copy.a(x+2,y)&&copy.a(x-3,y))v=1
   }else{
     let t=hash((x+((y>>2)%3)*2)>>2,y>>1,sd);
     if(leaf&&t>.71&&n>=2)v=1;
     else if(t>.88&&n>1)v=1;
     else if(t<.13&&n>1)v=-1;
     if(y>1&&!copy.a(x,y-2)&&copy.a(x,y+1)&&n>=2&&t>.37)v=1
   }
   if(ground&&(x<1||x===w-1||y===0||y===h-1))v=0;
   if(v)im.px(x,y,R[clamp(n+v,1,R.length-1)])
 }
}
function leaves(im,x,y,sd,C){
 const r=rng(sd);
 for(let j=0;j<9;j++){
   let a=x+rd((r()-.5)*20),b=y+rd((r()-.5)*11),d=r()>.48?-1:1;
   shape(im,C[0],a-4*d,b+2,a,b-4,a+7*d,b-4,a+3*d,b+3,a-d,b+4);
   shape(im,C[1],a-3*d,b+2,a,b-3,a+6*d,b-4,a+2*d,b+2);
   shape(im,C[2],a-d,b,a,b-3,a+6*d,b-4,a+2*d,b-1);
   im.rect(a+d,b-3,3,1,C[3])
 }
}
function woodcut(it,sd,st){
 let {img:im,name:k}=it,{w,h}=im,r=rng(sd),pick=n=>floor(r()*n);
 const moss=st===5?[E.leaf[0],P.grave[2],P.grave[3],P.grave[4]]:st===3?[E.leaf[0],E.leaf[2],V[0],V[1]]:st===1?[GR[0],GR[2],GR[3],GR[4]]:[E.leaf[0],E.leaf[1],E.leaf[2],GR[3]];
 if(/^(oak|hazel|hedge|willow[01]|alder|crown|cn|thorn|yew|birch)/.test(k)){
   const orig=Img.from(im);
   for(let i=0;i<w*h/80;i++){
    let x=pick(w-28)+14,y=pick(h-19)+9;
    if(orig.a(x,y)&&orig.a(x+2,y)&&!orig.a(x,y-6)&&orig.a(x-2,y+2)&&r()>.56){
     leaves(im,x,y,sd+i,moss);if(r()<.21&&h-y>45)ivy(im,x,y+3,18+pick(25),i+13,moss)
    }
   }
 }
 if(/^(oak|alder|yew|hangTree|tkB|rootplate|burnt|willow|stump|fbole|birch)/.test(k)){
  let cx=rd(it.ox);
  for(let j=0;j<max(1,h/38);j++){
   let y=pick(h-20)+8,x=cx+pick(16)-8;
   if(!im.a(x-5,y)||!im.a(x+5,y))continue;
   if(st===6){path(im,CHAR[0],x,y-8,x-2,y+1,x+1,y+8,x,y+15);if(/burnt1/.test(k))path(im,EMB[1],x+1,y-6,x,y,x+2,y+5)}
   else{
    knot(im,x,y,BK,2);path(im,BK[1],x-1,y-11,x-4,y-1,x-2,y+6,x,y+8);
    path(im,st===5?ASH[2]:BK[4],x+1,y-8,x+4,y-1,x+3,y+6)
   }
  }
  if(st!==6&&h>150&&!/^(birch|willow)/.test(k)){
   for(let i=0;i<6;i++){
    let y=h-18-pick(rd(h*.54)),x=cx;let s=i%2?-1:1;
    if(!im.a(cx,y)||!im.a(cx-4,y+3)||!im.a(cx+4,y+3))continue;
    while(im.a(x+s,y)&&abs(x-cx)<32)x+=s;
    if(abs(cx-x)>30||!im.a(x-s*3,y+5))continue;
    if(i<3){ivy(im,x,y,Math.min(h-y-2,12+pick(48)),i+sd,moss);continue}
    for(let j=0;j<3;j++){
     let b=y+j*6,u=x+s*(1+pick(3));
     if(!im.a(x-s,b)||!im.a(x-3*s,b)||!im.a(x-2*s,b+1))continue;
     im.rect(min(u,x-s*2),b-1,abs(u-x)+3,2,BK[1]);im.ellipse(u,b,7-j,3,BK[0]).ellipse(u,b-1,6-j,2,RT[2]).rect(u-4,b-2,8-j,1,RT[4]).rect(u-3,b,6,1,E.lampstone[4])
    }
   }
  }
 }
 if(/^tkM/.test(k)&&st!==6){
   let x=rd(it.ox)+(k==='tkM1'?-1:1)*rd(w*.33);
   if(k==='tkM0')ivy(im,x,5,11+sd%13,sd,moss);
   if(k==='tkM2')knot(im,rd(it.ox),12,BK,3)
 }
}
function windowPane(im,x,y,w,h,warm=true){
 const C=warm?E.fireplaster:P.drowned;
 im.rect(x-3,y-3,w+6,h+7,ink).rect(x-2,y-2,w+4,h+4,BK[4]).rect(x-1,y-1,w+2,h+2,ink);
 for(let i=0;i<w;i++)for(let j=0;j<h;j++){
   let b=((i+j)%10===0||(i-j)%10===0);
   im.px(x+i,y+j,b?B[1]:C[clamp(floor(j*3/h)+1,0,3)])
 }
 im.rect(x+(w>>1)-1,y,3,h,BK[1]).rect(x,y+8,w,2,BK[1]);block(im,x-5,y+h+2,w+10,5,BK)
}
function details(it,sd,st){
 let {name:k,img:im}=it,{w,h}=im;
 if(k==='lodge'){
  windowPane(im,48,124,29,27);windowPane(im,174,124,26,26);
  for(let x of [24,222]){pennant(im,x,102,16,53,x);ivy(im,x-6,89,41,12+x)}
  for(let x of [46,195]){
    shape(im,BK[0],x-24,66,x,26,x+24,66);
    shape(im,BK[2],x-19,63,x,31,x+19,63);
    path(im,BK[5],x-23,64,x,27,x+23,64);
    windowPane(im,x-7,45,14,15)
  }
  for(let x of [104,153])im.rect(x,109,3,64,BK[4]).rect(x+2,109,2,64,BK[1]);
  path(im,BK[4],86,92,128,40,170,92);path(im,BK[5],86,93,128,41,170,93);
  for(let x of [14,59,188,239])im.rect(x,94,4,4,B[3]).rect(x+1,94,2,1,B[5])
 }
 if(k==='mill'){
   arch(im,133,138,21,72,ST);rosette(im,81,74,16,ST);
   windowPane(im,52,130,13,27,false);windowPane(im,192,157,14,24,false);
   for(let [x,y,l] of [[46,13,80],[91,50,36],[158,108,47],[195,124,22],[229,152,52],[112,72,15],[86,170,28]])ivy(im,x,y,l,x+y);
   for(let x of [91,169]){block(im,x,138,16,71,ST);block(im,x-3,133,22,7,ST);block(im,x-2,195,20,15,ST)}
   path(im,BK[1],30,45,119,98,100,97,35,55);path(im,BK[4],30,44,119,97)
 }
 if(k==='millwheel'){
  let x=rd(it.ox),y=h-53;
  for(let i=0;i<14;i++){let a=i*Math.PI/7,b=rd(x+sin(a)*45),t=rd(y+cos(a)*45);
   im.line(x,y,b,t,BK[4]);im.rect(b-4,t-3,8,6,BK[1]).rect(b-3,t-3,7,2,BK[4])}
  hoop(im,x,y,46,BK[2],3);hoop(im,x,y,44,BK[5]);hoop(im,x,y,36,BK[4],2);
  rosette(im,x,y,10,B)
 }
 if(k==='shrine'){
  for(let x of [20,80]){im.rect(x-2,49,5,65,ST[1]).rect(x,49,2,65,ST[4]);block(im,x-6,42,13,6,ST)}
  path(im,V[2],53,53,58,56,61,80,65,88,64,91,39,91);
  im.rect(57,65,2,12,P.drowned[4]).rect(40,88,23,1,B[4]);
  rosette(im,51,25,8,ST);hoop(im,51,25,9,B[3])
 }
 if(k==='leanto'){
  for(let j=0;j<10;j++){let x=24+j*12,y=96-rd((x-12)*.64);path(im,ROPE[2],x,y,x+3,y-7,x+6,y-5);im.rect(x+2,y-7,4,2,ROPE[4])}
  pennant(im,121,29,19,53,28);im.rect(78,83,30,17,BK[1]);for(let i=0;i<4;i++)im.rect(79+i*7,84,5,15,BK[3]);im.line(78,99,106,83,BK[5])
 }
 if(k==='bender')pennant(im,29,19,16,46,28,true);
 if(k==='lookout'){pennant(im,59,15,20,45,8,true);im.line(2,64,40,21,BK[3]);im.line(3,64,41,21,BK[4])}
 if(k==='scarecrow'){pennant(im,35,37,18,59,7);im.rect(29,22,3,2,B[5]).rect(38,22,3,2,B[5])}
 if(k==='gibbet'||k==='gallows'){ivy(im,rd(it.ox)+2,16,78,14);hoop(im,rd(it.ox),22,7,B[3],2)}
 if(k==='cart'){pennant(im,49,5,26,37,2);im.rect(19,6,18,10,BK[3]);im.line(19,6,37,16,BK[5])}
 if(k==='burnhut')pennant(im,12,47,16,58,21);
 if(k==='pier6'){rosette(im,rd(it.ox),52,8,B);pennant(im,10,64,16,43,33,true)}
 if(k==='trili'||k==='portal'){
  rosette(im,rd(it.ox),11,10,st===6?B:ST);
  for(let x of [14,w-16]){ivy(im,x,9,36+x%34,x,st===6?P.ash:LICH);if(k==='trili')rosette(im,x,71,7,ST)}
 }
 if(/^men|^ringst|^milestone/.test(k)){
  const x=rd(w*.5),y=rd(h*.36),q=min(9,rd(w*.26));
  rosette(im,x,y,q,st===6?GROT:ST);
  path(im,ST[1],x-2,y+q,x-4,y+q+8,x,y+q+12,x-2,h-9);
  ivy(im,x+6,h-16,13,sd)
 }
 if(k==='tomb'){for(let x of [19,50,81])rosette(im,x,18,10,x===50?B:ST);ivy(im,7,3,30,88)}
 if(k==='lintel'){rosette(im,31,30,13,GROT);ivy(im,52,6,39,241)}
 if(k==='plinth')for(let x of [11,40,80,120,149])rosette(im,x,7,6,ST);
 
}
// what the new painters made (woods_soil, woods_grove, woods_lay) is finished as it comes
const FRESH=/^(fill|back|roof_|cut[EW]_|turf_|brow[EW]_|up|dn|p[lrm1]|tk|lm|lb|crown|oak|alder|willow|pollard|hangTree|thorn|birch|yew|burnt|stump|hazel|hedge|cn|rootplate|fbole|tf|rd|og|dg|cs\d|fn|ht|lr|lt|root|ec|es|er|bu\d|sk\d|rk\d|bank|cf[EW]|mistf|ub$|log)/;
export function finish(a,area){
 const st=Number(area)||0,later=[];
 for(let it of a.items){
  const {img:im,name:k}=it,{w,h}=im;
  if(FRESH.test(k)&&!(area==='woodsc'&&k==='back'))continue;
  if(/^(watch|lostWatch|riverWatch|lastWatch|barrowWatch|wayHalo|belfry|cross|reliquary|foxden)$/.test(k)||k.includes('~'))continue;   // (a relic's waving parts are as approved too: ./cloth.mjs)
  let sd=[...k].reduce((s,c)=>(s*31+c.charCodeAt(0))>>>0,st*13+111);
  if(k==='fill'&&area==='woodsc'){
    const wide=new Img(im.w,im.h*3);
    for(let y=0;y<wide.h;y+=im.h)for(let x=0;x<wide.w;x+=im.w)wide.blit(im,x,y);
    strata(wide,k,sd+73);it.img=wide;continue
  }
  if(/^fill|^back$/.test(k)){if(w>=128)strata(im,k,sd+(area==='woodsc'?73:0));continue}
  if(k==='ub'){
    // A periodic noise field for the earth behind exposed passages.
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      const u=x/w,v=y/h,f=(a,b)=>fbm(a/12,b/8,33,3);
      const n=(1-v)*((1-u)*f(x,y)+u*f(x-w,y))+v*((1-u)*f(x,y-h)+u*f(x-w,y-h));
      im.px(x,y,EA[n>.54?1:0])
    }
    continue
  }
  if(k==='mistf'){
    const prev=Img.from(im);im.d.fill(0);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      if(prev.a(x,y)&&hash(x>>4,y,sd)>.2)im.px(x,y+rd(1.8*sin(x/22)+sin(x/12)),prev.get(x,y))
    }
    continue
  }
  if(/^(ht|og|bones|stook)/.test(k)){
    const C=k==='bones'?BONE:k.startsWith('stook')?THATCH:OLV;
    const old=Img.from(im);
    for(let y=0;y<h;y++)for(let x=0;x<w;x++){
      if(!old.a(x,y))continue;
      let n=C.indexOf(old.get(x,y));
      if(n>0&&hash(x,y>>2,sd)>.63)im.px(x,y,C[clamp(n+(x>w/2?1:-1),0,C.length-1)]);
      if(y>0&&!old.a(x,y-1)&&old.a(x,y+1)&&hash(x,2,sd)>.52){
        if(k.startsWith('ht')){
          im.px(x,y-1,HEATH[4]).px(x,y,HEATH[3]);
          if(y>1&&x%3===0)im.px(x,y-2,HEATH[5])
        }else if(k.startsWith('og'))im.px(x,y-1,OLV[3]);
        else if(k==='bones')im.px(x,y,BONE[4]??BONE[3])
      }
    }
    if(k.startsWith('stook'))for(let x of [rd(it.ox)-5,rd(it.ox)+4]){
      const y=h-22;
      path(im,ROPE[1],x-2,y+1,x+2,y+2,x+3,y+6);
      path(im,ROPE[3],x-2,y,x+2,y+1,x+3,y+4)
    }
  }
  const tree=/^(tk|lb|oak|alder|yew|willow|birch|burnt|hangTree|stump|rootplate|thorn|hazel|hedge|cn|crown|pollard|fbole|bj|br)/.test(k);
  if(k.startsWith('shaft')){
    for(let i=0;i<im.d.length;i++)if(im.d[i]&&hash(i%w,rd(i/w),23)>.16)im.d[i]=0;
    continue
  }
  const leaf=tree||/^(bl|tf|fn|rd|ht|og|dg|rush|cs)/.test(k);
  surface(im,sd,tree,leaf,!st);
  if(tree)woodcut(it,sd,st);
  if(/^(lg|lp|fg)[LMR]|^(pk|eave)\d/.test(k)){
   let r=rng(sd);
   for(let j=0;j<h/4;j++){
    let x=1+floor(r()*7),y=2+floor(r()*(h-5));
    if(im.a(x,y)&&im.a(x+7,y))im.rect(x,y,6,1,j%2?BK[1]:BK[4]).rect(x+5,y+1,3,1,BK[2])
   }
   if(k.endsWith('M2'))knot(im,9,rd(h*.48),BK,3)
  }
  if(/^p[metlr1]/.test(k)&&w===16&&h===24){
   for(let x=1;x<15;x++)for(let y=0;y<17;y++)if(im.a(x,y)){
    if(y<=1&&hash(x>>2,y,sd)>.35)im.px(x,y,k.endsWith('f')?ASH[4]:BK[6]);
    if(im.a(x,y+4)&&hash(x>>2,1,sd)>.5)im.px(x,y+4,BK[1]);break}
  }
  if(/^eN|^up|^dn/.test(k)&&w===16&&h===24){
    for(let x=1;x<15;x++){
     let y=k.startsWith('up')?23-x:k.startsWith('dn')?8+x:8;
     if(y<h-1&&im.a(x,y)&&hash(x>>2,2,sd)>.39)im.px(x,y,/eN[fg]|[pn][fg]/.test(k)?ASH[4]:MO[5])
    }
  }
  // dressed twice, with its pennants' cloth and without, so the cloth can be cut out to wave (tools/art/cloth.mjs)
  const bare=Img.from(it.img);CLOTH.bare=true;try{details({...it,img:bare},sd,st)}finally{CLOTH.bare=false}
  details(it,sd,st);later.push(...clothItem(it,bare))
 }
 for(const [k,img,m] of later)a.add(k,img,m)
}
