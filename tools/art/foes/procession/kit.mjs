// Bone-local cutouts. Scan each row against a quarter-lit ridge, lift the
// upper rim and break up metal highlights on the crest of the left facet.
import {Frame,ikp,add,dir,clipBelow} from '../../rig.mjs';
import {joint,angOf,smear,arc,crumble,rim,drape,chain,blade,guard,pommel} from '../../bosses/_forge.mjs';
import {INK,HERO,ENV,FOES_GARRISON as M,ZOMBIE} from '../../palette.mjs';
export {INK,HERO,ENV,M,ZOMBIE,ikp,add,dir,angOf};
export const {round:R,sin,cos,PI,abs}=Math;
export const S=M.steel,K=M.black,G=HERO.gold,A=M.burnish,W=M.porcelain,B=ZOMBIE.bone,
 V=HERO.scarf,T=HERO.coat,O=M.oath,F=ENV.flame,C=[...M.wine,...M.plume.slice(-1),F[3]],
 H=M.hide,L=ZOMBIE.fleshB,J=ZOMBIE.flesh,P=HERO.skin,Y=M.linen;
export const at=([x,y],u,v)=>[x+u,y+v],along=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
export function studio(k,f){
 const large=k.elite,w=large?492:320,h=large?320:224;
 const frame=new Frame(w,h,large?222:140,h-16),l=frame.img,X=frame.ox,U=frame.oy,pt=q=>frame.P(q).map(R);
 const boxes=[];let tip=[0,-k.h*.62],body=[-k.w,-k.h,k.w*2,k.h];
 const dot=(q,c)=>l.px(...pt(q),c);
 const line=(a,b,c)=>l.line(...pt(a),...pt(b),c);
 const ink=(q,r,colour)=>l.poly(r.map(([x,y])=>pt(at(q,x,y))),colour);
 function cut(q,shape,r,angle=90,d=0,edge=INK){
   const j=joint(pt(q),angle,2),p=j.pts(shape),m=r.length-1;
   const ya=Math.floor(Math.min(...p.map(z=>z[1]))),yb=Math.ceil(Math.max(...p.map(z=>z[1])));
   if(edge)for(let i=0;i<p.length;i++)l.line(...p[i].map(R),...p[(i+1)%p.length].map(R),edge);
   let prev=[];
   for(let y=ya;y<yb;y++){
     const xs=[];
     for(let i=0;i<p.length;i++){
       const [x1,y1]=p[i],[x2,y2]=p[(i+1)%p.length];
       if((y1>y+.5)!==(y2>y+.5))xs.push(x1+(x2-x1)*(y+.5-y1)/(y2-y1));
     }
     xs.sort((a,b)=>a-b);
     for(let s=0;s<xs.length;s+=2){
       const a=R(xs[s]),b=R(xs[s+1])-1;
       for(let x=a;x<=b;x++){
         let u=(x-a+.35)/(b-a+1),v=(y-ya)/(yb-ya||1);
         let hi=prev[s]==null||x<prev[s]||x>=prev[s+1];
         const metal=r===S||r===K||r===G||r===A||r===W||r===O;
         let value=hi?.94:u<.13?.54:u<.36?(metal&&v<.4?.92:.73):u<.61?.54:u<.86?.36:.17;
         if(v>.8)value-=.18;
         if(b-a>=7&&x===b&&v>.32&&v<.8)value=.54;
         l.px(x,y,r[Math.min(m,Math.max(0,R(value*m+d)))]);
       }
     }
     prev=xs;
   }
   return j;
 }
 const stem=(a,b,u,v,r,d=0)=>{
   const n=Math.hypot(b[0]-a[0],b[1]-a[1]);
   return cut(a,[[-1,0],[.1,-.68*u],[.27*n,-u],[.87*n,-v],[n+.6,0],[.95*n,v],[.4*n,.9*u],[.12*n,.7*u]],r,angOf(a,b),d)
 };
 const gem=(q,n,r=G,d=0)=>cut(q,[[-n,0],[-.5*n,-.8*n],[.3*n,-n],[n,-.3*n],[.8*n,.65*n],[0,n],[-.8*n,.65*n]],r,90,d);
 const link=(a,b,r=A,sag=3)=>chain(l,pt(a),pt(b),r,{sag});
 const cloth=(a,b,c,e,r,folds=4,rag=2)=>drape(l,[pt(a),pt(b)],[pt(c),pt(e)],r,{folds,rag,phase:.1*f.bob});
 const sword=(p,a,n,u,r=S)=>{const j=joint(pt(p),a);blade(l,j,2,n,u,r,{fuller:true});guard(l,j,1,2*u+2,G,{curl:2,w:2});pommel(l,j,-4,2,G);return add(p,dir(a),n)};
 const trail=(p,r,a,b,thick=5,c=HERO.smear)=>{if(f.live)smear(l,arc(pt(p),r,a,b,12),thick,c)};
 function hit(a,b=a,r=6){
   tip=b;
   if(!f.live)return;
   const n=Math.min(9,Math.max(1,Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/(r*1.55))));
   for(let i=0;i<=n;i++){
     const [x,y]=along(a,b,i/n),top=R(y-r),bottom=Math.min(0,R(y+r));
     if(top<bottom)boxes.push([R(x-r),top,2*r,bottom-top]);
   }
 }
 function finish(b=body,t=tip,breakup=true){
   if(f.death>.22&&breakup)frame.img=crumble(l,(f.death-.22)/.78,U-1,{seed:91*k.n,cell:k.elite?19:k.n%4+8,spread:large?58:32});
   rim(frame.img,{cap:1,keep:c=>c===INK});frame.finish({selout:false});clipBelow(frame.img,U);
   return {F:frame,boxes,tip:t.map(R),body:b.map(R)};
 }
 return {l,pt,frame,dot,line,ink,cut,stem,gem,link,cloth,sword,trail,hit,finish,boxes};
}
