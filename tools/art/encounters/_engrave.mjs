// Native pixel engraving. All sections of a swept contour are computed in
// world pixels. Nothing here transforms a painted bitmap.
import { Img, clamp } from '../px.mjs';
import { INK, HERO, ZOMBIE } from '../palette.mjs';
import { ramps } from './_inks.mjs';
export const {sin,cos,atan2,PI,round,abs,hypot,sqrt,max,min}=Math;
export const TAU=2*PI, I=INK, P={...ramps,skin:[ZOMBIE.rot[0],...HERO.skin],leather:[INK,...HERO.glove,HERO.skin[2]],
 ash:[INK,...ZOMBIE.fleshB],wine:[INK,...ZOMBIE.tabard,ZOMBIE.gut[3]],night:[INK,HERO.trouser[1],HERO.trouser[2],HERO.trouser[3],HERO.steel[2],HERO.steel[3]]};
export const G=P.gold,B=P.bone,S=P.steel,K=P.night;
export const add=([x,y],u,v)=>[x+u,y+v], lerp=(a,b,t)=>a+(b-a)*t,
 mix=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t)], dist=(a,b)=>hypot(a[0]-b[0],a[1]-b[1]),
 arg=(a,b)=>atan2(b[1]-a[1],b[0]-a[0]), polar=(a,t,r)=>add(a,r*cos(t),r*sin(t)),snap=a=>a.map(round);
export const ease=x=>clamp(x)**2*(3-2*clamp(x));
export const local=(p,t=0,s=1)=>{let c=s*cos(t),h=s*sin(t);return (x,y=0)=>add(p,x*c-y*h,x*h+y*c)};
const dim=new Map();

export function shade(C){if(!dim.has(C))dim.set(C,[I,C[0],C[1],C[2],C[3],C[4]]);return dim.get(C)}

export function canvas(clearance=12){
 const ox=364,oy=436,img=new Img(770,436+clearance);
 function poly(c,...v){img.poly(v.map(([x,y])=>[ox+x+.5,oy+y+.5]),c)}
 function line(c,...v){for(let j=1;j<v.length;j++)img.line(ox+v[j-1][0],oy+v[j-1][1],ox+v[j][0],oy+v[j][1],c)}
 function dot(c,p,w=1,h=w){img.rect(ox+round(p[0])-(w>>1),oy+round(p[1])-(h>>1),w,h,c)}
 // A variable-width pen, with a lightly fluted, matt, faceted or
 // burnished surface. The normal along the stroke chooses the key edge.
 function pen(a,b,w,C,bend=0,cut='leaf',end=.06){
   const A=arg(a,b),L=dist(a,b)||.1,c=cos(A),s=sin(A);
   const f=(t,y=0)=>{let h=4*t*(1-t)*bend+y;return [a[0]+L*t*c-h*s,a[1]+L*t*s+h*c]};
   const n=min(22,max(5,Math.ceil(L/6+abs(bend)*.3))),m=cut==='plate',v=cut==='leaf',fold=cut==='fold',sharp=cut==='thorn',cord=cut==='wire';
   const light=s*.57-c*.82>0?1:-1;
   const section=(t,q)=>{
     let r=cord?1:sharp?(1-t)**.81:fold ? .44+.5*sin(t*2.4)+t*.1:v ? .13*(1-t)+sin(PI*t**.78)**.78*.94:m ? .52*(1-t)+.78*sin(PI*t**.72)**.58:.61*(1-t)+.58*sin(PI*t**.9)**.7;
     r=w*(r+end*t);let d=4*(1-2*t)*bend,k=light*q*r/hypot(L,d);
     return add(f(t),(-s*L-c*d)*k,(c*L-s*d)*k)
   };
   const band=(color,u,v,start=0,stop=1)=>{
     let pts=[],count=Math.ceil((stop-start)*n);
     for(let i=0;i<=count;i++){let t=lerp(start,stop,i/count);pts.push(section(t,typeof u==='function'?u(t):u))}
     for(let i=count;i>=0;i--){let t=lerp(start,stop,i/count);pts.push(section(t,typeof v==='function'?v(t):v))}
     poly(color,...pts)
   };
   band(C[0],-1,1);
   band(C[2],-.78,.96);
   band(C[3],t=>-.22+.27*t-.13*sin(t*6),.91,.03,.96);
   if(w>=3.2){
     band(C[1],-.85,t=>-.56+.11*cos(6*t),.09,.95);
     band(C[4],t=>.32+.32*t,.86,.04,m ? .51:.71);
     if(m||sharp||cord)band(C[5],t=>.61+t*.5,.86,.1,.37);
     if(m||fold)band(C[1],t=>.1-.28*t,t=>.12*sin(t*PI),.26,.96);
     if(m)band(C[4],-.78,-.66,.52,.84)
   }
   // Incised seams in the local tangent frame never slide as a joint turns.
   if(w>=8&&L>19){
     const seam=(q,C,t,u)=>line(C,section(t,q),section((t+u)/2,q),section(u,q));
     seam(-.61,C[0],.24,.66);seam(-.51,C[2],.24,.62);
     if(m||cord){
       for(const t of [.19,.78]){
         const low=section(t,-.55),mid=section(t+.045,.05),high=section(t,.72);
         line(C[1],low,mid,high);
         line(C[4],section(t+.068,.02),section(t+.022,.68));
         if(m&&w>11){jewel(mid,2,C);dot(C[5],add(mid,-1,-1),2,1)}
       }
       seam(.69,C[5],.35,.52);
     }else if(v||fold){
       for(const t of [.32,.48,.64]){
         line(C[2],section(t,-.02),section(t+.14,.49));
         line(C[4],section(t+.03,.01),section(t+.15,.46))
       }
     }
   }
   const rim=(color,side,t0,t1)=>{const vs=[];for(let i=0;i<=n;i++)vs.push(section(lerp(t0,t1,i/n),side));line(color,...vs)};
   rim(C[0],-1,0,1);
   rim(C[w<3?3:4],1,.04,.61);
   if(w>=6)rim(C[m?5:4],.97,.11,.31);
   if(w<2.3)line(C[3],a,f(.25),f(.5),f(.75),b);
   return f
 }
 function jewel(p,r,C=G,q=r){
   const [x,y]=snap(p);
   for(let v=-Math.floor(q);v<=q;v++)for(let u=-Math.floor(r);u<=r;u++){
     let a=u/r,b=v/q,d=a*a+b*b;if(d>1)continue;
     let l=-.48*a-.75*b+.25*sqrt(1-d);
     let k=d>.88?0:l<-.36?1:l<-.15?2:l<.45?3:l<.78?4:5;
     if(d>.62&&l<-.5)k=3;
     img.px(x+u+ox,y+v+oy,C[k])
   }
   if(r>=3)dot(C[5],[x-r*.28,y-q*.44],max(2,round(r*.44)),max(1,round(q*.2)))
 }
 function ring(p,w,h,C=G,a=0,start=0,end=TAU){
   let Q=local(p,a),N=Math.ceil((end-start)*max(w,h)*.69);
   for(let i=0;i<N;i++){
     const t=start+(end-start)*i/N,j=start+(end-start)*(i+1)/N;
     line(C[sin(t+a+.5)<-.5?4:sin(t+a+.5)<0?3:2],Q(w*cos(t),h*sin(t)),Q(w*cos(j),h*sin(j)))
   }
 }
 function rose(p,r,C=G,J=P.red,n=7,a=0){
   for(let j=0;j<n;j++){
     let t=j*TAU/n+a;let q=polar(p,t,r*.79);
     pen(p,q,r*.23,C,.08*r,'plate',.25)
   }
   jewel(p,r*.53,C);jewel(p,r*.33,J)
 }
 function chain(a,b,sag,C=G,r=3){
   const N=max(2,round((dist(a,b)+abs(sag)*.76)/(r*1.43)));
   let last=a;
   for(let j=1;j<=N;j++){
     let q=add(mix(a,b,j/N),0,sag*4*j*(N-j)/N/N);
     let m=mix(last,q,.5);
     if(j%2)ring(m,dist(last,q)/2+1,r*.68,C,arg(last,q));
     else{line(C[0],add(last,0,1),add(q,0,1));line(C[3],last,q)}
     last=q
   }
 }
 function spark(p,r,C){
   for(let i=0;i<4;i++){
    let A=local(p,i*PI/2);let R=i%2?r:r*.62;
    poly(C[3],A(0,-r*.22),A(R),A(0,r*.22));line(C[5],p,A(R*.86))
   }jewel(p,max(2,r*.18),P.sun)
 }
 return {img,ox,oy,poly,line,dot,pen,jewel,ring,chain,rose,spark}
}
// Pure geometric constraints. Each painter supplies its own endpoints,
// projected limb lengths, bend direction and attachment offsets.
export function clampTo(p,limit=-1){return [p[0],min(limit,p[1])]}
export function brace(a,b,r){
 const d=dist(a,b);
 return d<=r?b:mix(a,b,r/d)
}
// Constrain a rigid link to turn along the floor instead of passing through it.
export function groundArc(a,t,r,limit=-2){
 const angle=Math.asin(clamp((limit-a[1])/r,-1,1));
 return polar(a,sin(t)<=sin(angle)?t:cos(t)<0?PI-angle:angle,r)
}
export function hinge(a,b,l,m,side,pole){
 const d=max(.001,dist(a,b)),reach=l+m;
 const x=clamp((d*d+l*l-m*m)/(2*d*d),.12,.88);
 // A slight turn into depth eases the straight-arm singularity.
 const depth=sqrt(max(0,l*l-(d*x)**2));
 const r=depth*min(1,depth/(l*.23));
 let direction=arg(a,b)+side*PI/2;
 if(pole!==undefined){
   let dv=direction-pole;
   direction=pole+atan2(sin(dv),cos(dv))*ease(d/(reach*.52));
 }
 return polar(mix(a,b,x),direction,r)
}
