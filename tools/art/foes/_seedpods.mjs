// Opening wood: the reproductive structures carry the action. Pose values and timing are owned by plants.mjs.
import {FOES_BEASTS as P, INK} from '../palette.mjs';
import {ball,tube,add,dv,stamp,mid} from './_wild.mjs';
const at=(q,x,y)=>[q[0]+x,q[1]+y];
const ray=(q,a,r)=>add(q,dv(a),r);
const tri=(L,c,...v)=>L.poly(v,()=>c);
const gold=P.ember, bone=P.tusk;

export function drawThistle(F,p){
 const q=F.P([0,-16]), ph=p.ph||0, swell=p.sw||0;
 F.part(L=>{
  for(let i=0;i<10;i++){
   const a=i*36+Math.sin(ph+i)*7, r=(p.burst?13+p.burst*8:10+3*swell)+(i%2)*2;
   const end=ray(q,a,r),base=ray(q,a,r-3);
   tube(L,[ray(q,a,p.burst?r-6:2),base,end],[1,1.9,.6],P.silk);
   for(const s of [-1,1])L.line(...base,...ray(end,a+72*s,2),bone[2+i%2]);
  }
  if(p.burst)return;
  for(let i=0;i<7;i++){
   const a=i*360/7+ph*6,tip=ray(q,a,8+swell);
   tube(L,[q,ray(q,a,5+swell),tip],[3,4,1],P.violet,{bias:i<3?.05:-.08});
  }
  ball(L,q,5+swell,4+swell,P.stem);
  stamp(L,'..3443..\n.421124.\n30aeeg03\n.20aa02.\n..2112..',{...P.violet,a:gold[2],e:gold[4],g:gold[5]},[4,2],at(q,1,0));
 });
}
export function drawBramble(F,p){
 const spin=(p.spin||0)*360,s=p.sq||0,q=F.P([0,-11+3*s]);
 const pos=(a,r)=>{const [x,y]=dv(a+spin);return at(q,x*r*(1+.18*s),y*r*(1-.28*s));};
 F.part(L=>{
  ball(L,q,9+s,9-2*s,P.thorn,{bias:-.12});
  for(let j=0;j<3;j++){
   const a=j*120, path=[pos(a-125,8),pos(a-70,6),pos(a-25,7),pos(a,10),pos(a+46,7)];
   tube(L,path,[2,4,4,3,1],j===1?P.stem:P.root);
   for(let k=-2;k<=0;k++){
    const t=a+k*39,u=pos(t,8),v=pos(t+10,14+k%2);
    tri(L,bone[1],pos(t-16,7),pos(t+10,8),v);
    L.line(...u,...v,bone[3]);
   }
   const b=pos(a+12,7);
   ball(L,b,2.3,2.2,P.vamp,{bias:.14});
   ball(L,pos(a+30,7),1.5,1.6,P.vamp);
  }
  ball(L,q,4,4,P.stem,{bias:-.24});
  for(let j=0;j<3;j++)tube(L,[pos(j*120,3),pos(j*120+35,1)],[2.4,1],P.spore);
 });
}
export function drawPuff(F,p){
 const s=p.sw||0, r=8+4*s,h=7+5*s,q=F.P([0,-h]);
 F.part(L=>{
  for(let i=-2;i<=2;i++){
   const v=F.P([i*2,-1]);
   tube(L,[v,at(v,i*2,-3),at(v,i*4,-9+Math.abs(i))],[3,5,1],P.leaf);
  }
  if(p.burst){
   ball(L,F.P([0,-3]),9,3,P.spore);
   L.ellipse(...F.P([0,-5]),5,2,INK);return;
  }
  ball(L,q,r,h,P.spore,{pat:(x,y,u,v)=>v>.25? -2:Math.abs(u-.42)<.12?1:0});
  for(const side of [-1,1]){
   tube(L,[at(q,0,h-1),at(q,side*r*.7,h*.4),at(q,side*(r+.8),-h*.22)],[4,4,1],P.stem);
   ball(L,at(q,side*r*.62,-h*.28),2,1.5,P.quill);
   ball(L,at(q,side*3,-h*.55),1.4,1.4,P.quill);
  }
  const mouth=at(q,0,-h+1);
  ball(L,mouth,4+s,2.5+s,P.root);
  L.ellipse(...mouth,2+s,1+s,INK);
  if(s>.4)ball(L,at(mouth,1,-1),1+s,1+s,P.ember,{bias:.2});
  stamp(L,'1a2.1a2\n.11..1.',{...P.stem,a:P.ember[4]},[3,0],q);
 });
}
export function tickShell(L,c,rx,ry,s,wind){
 if(wind===1){c=at(c,-1,1);ry-=1;rx+=1;}
 if(wind===2)c=at(c,1,-2);
 const R=s>.4?P.vamp:P.beetle;
 ball(L,c,rx,ry,R,{bias:.09,pat:(x,y,u,v)=>Math.abs(v+u*.25)<.11?-1:0});
 for(let i=-1;i<=1;i++){
  const x=c[0]+rx*i*.43;
  tube(L,[[x-1,c[1]-ry*.64],[x+1,c[1]-ry*.25],[x,c[1]+ry*.28]],[1,2,1],i===0?P.vamp:P.centi);
 }
 const h=at(c,rx,ry*.12);
 ball(L,h,3,2.5,P.centi);
 for(const d of [-1,1])tube(L,[at(h,1,d),at(h,4,(wind?3:2)*d),at(h,wind?7:5,(wind?wind+1:1)*d)],[2,1.6,1],wind?gold:bone);
 L.rect(Math.round(h[0]),Math.round(h[1]-1),2,1,gold[4]);
}
export function mothWing(L,T,S,e,side,p,hind){
 const out=(a,l)=>T([S[0]+side*Math.cos(a*Math.PI/180)*l,S[1]-Math.sin(a*Math.PI/180)*l]);
 const top=out(e+6,26),b=out(e-17,23),c=out(e-31,13),h=e-36-(p.hb||0),q=T(S);
 const R=P.moth;
 if(hind){
 tri(L,R[2],q,out(h,16),out(h-18,19),out(h-40,15),out(h-56,8));
 tube(L,[out(h-14,12),out(h-22,21),out(h-36,25)],[6,3,.8],R);
 ball(L,out(h-21,14),3.7,3.5,P.violet);
 ball(L,out(h-21,14),1.7,1.6,P.silk);
 return;
 }
 tri(L,R[4],q,out(e+21,13),top,b,c);
 tri(L,R[2],q,out(e+12,13),out(e+3,23),out(e-12,20),out(e-25,12));
 for(const angle of [14,-3,-20])tube(L,[q,out(e+angle,11),out(e+angle,angle===-20?17:21)],[2,1.4,.6],R);
 tube(L,[q,out(e+21,13),top],[3,3,.8],P.silk);
 const eye=out(e-4,15);
 for(const [r,col] of [[5,R[6]],[4,P.violet[2]],[3,P.violet[4]],[2,INK]])L.ellipse(...eye,r,r,col);
 L.rect(Math.round(eye[0]),Math.round(eye[1]-2),2,1,bone[3]);
}
