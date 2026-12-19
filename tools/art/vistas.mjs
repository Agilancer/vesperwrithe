import { C as color } from './px.mjs';
// A separate, continuous far plane. Native-size masonry and individual
// trees grow from the sill, with silhouettes lit by each area's own ramp.
export function vista({box,poly,px,line,circle,wheel,pick,T,D,C,B,mix,ring},kind){
 const tone=(n)=>mix(D[0],T[3],n);
 for(let y=0;y<256;y++)box(0,y,1024,1,tone(.14+.60*Math.floor(y/22)/12));
 for(let i=0;i<160;i++)px(pick(1024),pick(212),T[pick(4)]);
 if(kind==='battlement'){
   const night=color('10132a'),haze=color('565c88'),ivory=color('fff6d2');
   for(let y=0;y<256;y++)box(0,y,1024,1,mix(night,haze,Math.floor(y/12)/22));
   for(let j=0;j<213;j++)px(pick(1024),pick(193),mix(haze,ivory,pick(6)*.14));
   for(let x of [824]){
     for(let j=6;j>=1;j--)circle(x,71,25+4*j,mix(night,haze,.8-j*.08));
     circle(x,71,26,ivory);
     for(let j=0;j<17;j++)circle(x+pick(29)-14,71+pick(26)-13,2+pick(4),mix(ivory,haze,.12));
     for(let j=0;j<7;j++)box(x-88+pick(125),88+pick(8),26+pick(48),1,haze)
   }
 }
 for(let x=0;x<=1024;x+=64){
   let h=kind==='battlement'?116+pick(63):75+pick(120);
   if(kind==='garden'){
     const root=x+pick(15);box(root,h,7,256-h,D[1]);
     for(let j=0;j<17;j++){
       let u=root+pick(52)-26,v=h+pick(50)-31;
       line(root,h+56,u,v,D[1]);circle(u,v,pick(14)+6,tone(.09+pick(4)*.07))
     }
   }else if(kind==='works'){
     box(x+6,h,18,256-h,D[1]);box(x+4,h,22,6,D[0]);
     wheel(x+27,h+34,18+pick(13),14,C)
   }else if(kind==='crypt'||kind==='water'){
     box(x,0,10,241,D[1]);box(x,0,64,58,D[1]);
     for(let j=0;j<54;j++)box(x+10+j,58,1,56-Math.round(Math.sqrt(27**2-(j-27)**2)*1.91),D[1]);
     for(let j=0;j<8;j++)box(x+pick(62),58,2,27+pick(56),D[1]);
     if(kind==='water')for(let j=0;j<6;j++)box(x+18+j*2,58,2,181,tone(.17+.13*pick(4)));
     else for(let j=0;j<7;j++){let u=x+pick(58);box(u,139+pick(65),10,98,D[0])}
   }else{
     box(x,h,39,256-h,D[1]);poly(D[1],x-2,h,x+19,h-50,x+41,h);
     for(let y=h+6;y<230;y+=18)for(let i=6;i<35;i+=10)box(x+i,y,3,8,pick(6)?D[0]:B[4])
   }
 }
 for(let y=213;y<256;y++){
   box(0,y,1024,1,tone(.21-(y-213)*.004));
   for(let j=0;j<13;j++)box(pick(1024),y,pick(29),1,mix(T[2],D[1],pick(5)/5));
 }
}
