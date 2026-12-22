// The night and the moons that stand over every land out of doors (src/areakit.js, src/moon.js). The Gallowswood's own
// country, its nights and its clouds are tools/art/woods_vista.mjs.
import {Img, rng, hash, fbm, clamp, bayer} from './px.mjs';
import {ENV as E, PHOBOS as P} from './palette.mjs';
import {SKY, CL, ST, IR, CROW, CHAR, HEATH, GROT, ASH, MN, mod, EMB} from './woods_kit.mjs';
const {hall:H,ice:I,deep:D,pool:V}=E, {drowned:A,storm:S}=P;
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
export const moons={woods_night:heavens,woods_moon:()=>moon(32,1),woods_moonV:()=>moon(39,5),woods_moonS:()=>moon(29,6),woods_moonL:()=>moon(48,3)};
