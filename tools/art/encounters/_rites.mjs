import { P, G, B, S, K, PI, TAU, cos, sin, abs, max, min, add, lerp, mix, dist, arg, polar, snap, ease, local } from './_engrave.mjs';
import { centre } from './_score.mjs';
import { crystal } from './_geometry.mjs';
// Each contact chain describes a swept cutting surface. Use the actual
// centreline as the ridge of a rune, tooth, lancet, hook or feather.

function branches(g){
 const {p,hits,E,A,pen,poly,line,jewel,ring,rose,chain,spark}=g;
 const f=p.form,v=hits.map(centre);
 if(!v.length)return;
 let last=v.at(-1),o=mix(v[0],last,.5);
 const angle=p.i*.37;
 if(['sun','gear','flower','flail'].includes(f)){
   let r=hits[0][2]*.52,n=f==='gear'?12:f==='flower'?9:8;
   if(f==='flail')chain(g.muzzle,o,32,S,4);
   ring(o,r*.76,r*.76,G);
   for(let j=0;j<n;j++){
     let t=j*TAU/n+angle,a=polar(o,t,r*.37),b=polar(o,t+.3,r*1.09);
     if(f==='flail')crystal(g,a,b,6,S);
     else pen(a,b,r*.23,f==='flower'?P.rose:j%2?G:E,r*.15,f==='gear'?'wire':'leaf')
   }
   rose(o,r*.65,f==='flower'?P.wine:G,E,n);spark(o,12,E);return
 }
 if(f==='web'){
   for(let j=0;j<6;j++){
     let a=TAU*j/6+p.i*.11;
     line(S[5],o,polar(o,a,44));
     for(let r of [15,27,41])line(B[4],polar(o,a,r),polar(o,a+PI/6,r*.68),polar(o,a+PI/3,r))
   }
   rose(o,9,P.red,E);return
 }
 if(f==='moths'||f==='orbit'){
   for(let j=0;j<v.length;j+=2){
     let a=v[j],Q=local(a,angle+j);
     if(f==='moths')for(let s of [-1,1]){
       pen(a,Q(s*16,-11),5,P.pearl,3*s,'plate');pen(a,Q(s*12,9),4,E,-2*s,'leaf')
     }
     else pen(a,Q(26,9),5,P.violet,-8,'leaf');
     jewel(a,6,E);spark(a,7,E)
   }return
 }
 if(f==='bells'){
   for(let j of [-1,0,1])for(let i=0;i<3;i++)ring(add(o,-28+j*8,0),28+i,34,E,0,-1,1);
   return
 }
 if(f==='lightning'){
   for(let i=1;i<v.length;i++){
     let a=v[i-1],b=v[i];if(dist(a,b)>19)continue;
     for(let j=-3;j<=3;j++)line(E[j===0?5:abs(j)===1?4:2],add(a,j,0),add(b,j,0))
   }
   spark(last,13,E);return
 }
 if(['vein','tide','coil','chain'].includes(f)){
   if(f==='chain')chain(g.muzzle,v[0],18,S,4);
   else pen(g.muzzle,v[0],5,E,-18,'leaf')
 }
 let paths=[];
 for(let i=0;i<v.length;i++){
   const prev=v[i-1],q=v[i],floor=['press','ice','runes','lances','briar','eruption','ribs'].includes(f);
   if(!prev||dist(prev,q)>max(9,hits[i][2]*.84)||(floor&&q[1]>prev[1]+3))paths.push([]);
   paths.at(-1).push([q,hits[i][2]])
 }
 for(let [j,path] of paths.entries()){
   let [a,w]=path[0],b=path.at(-1)[0];
   if(dist(a,b)<3){jewel(a,w*.5,E);continue}
   let r=w*.51,Q=local(a,arg(a,b));
   if(f==='press'){
     pen(a,b,15,K,0,'wire');pen(a,b,8,G,0,'wire');
     pen(add(b,-16,1),add(b,16,1),5,G,0,'wire');jewel(b,5,E)
   }else if(['shards','ice','prisms','swords','lances','needles','crown','runes'].includes(f)){
     let C=f==='prisms'?P.rose:f==='crown'?P.violet:f==='runes'?G:P.frost;
     crystal(g,a,b,r*1.06,C);line(E[5],a,b);
     if(f==='swords'||f==='lances'||f==='runes'||f==='needles')pen(Q(3,-r*1.45),Q(3,r*1.45),2,G,0,'wire');
     if(f==='runes'||f==='crown')rose(b,6,G,E)
   }else{
     let C=['ribs','jaw','fangs','feathers','talons'].includes(f)?B:f==='horn'?G:f==='briar'?P.jade:E;
     let q=path[Math.floor(path.length/2)][0],bend=dist(q,mix(a,b,.5));
     if(sin(arg(a,q)-arg(a,b))<0)bend=-bend;
     pen(a,b,r,C,bend,f==='jaw'||f==='ribs'?'thorn':'plate');
     if(f==='eruption'||f==='briar'||f==='ribs')for(let i=0;i<3;i++){
       let v=mix(a,b,.25+.2*i);pen(v,add(v,i%2?12:-10,-12),4,i%2?C:E,-2,'thorn')
     }
     if(f==='talons'||f==='cleave')pen(a,add(b,-46,-38),5,E,-26,'leaf')
   }
   // Keep a continuous lit core even for the tightest hooks.
   if(path.length>1)line(E[4],...path.map(k=>k[0]))
 }
 if(['tide','coil','vein'].includes(f))rose(last,16,A,E,9,angle);
 if(f==='chain')jewel(v[0],6,G)
}

export function effects(g){
 const {p,E,i,pen,line,jewel,ring,rose,spark}=g;
 const eye=g.eye||g.head;
 if(p.tell){spark(eye,9+3*cos(p.i*2),E);if(!p.cast)spark(g.muzzle,7,E)}
 if(p.cast){
   let a=g.muzzle;
   g.muzzle=mix(a,g.castPoint,p.snap);
   if(p.i>=5&&p.i<16){
     let q=p.i===12?g.castPoint:g.muzzle;
     if(p.i===12)g.muzzle=q;
     if(dist(a,q)>9){pen(a,q,4,E,5,'leaf');line(E[4],a,q)}
     for(let j=0;j<8;j++){
       let b=j*PI/4+p.i*.39,r=8+abs(12-p.i)*4;
       pen(polar(q,b,r),polar(q,b+.36,r+11),3,E,-3,'leaf')
     }
     ring(q,12,12,E);spark(q,p.i===12?19:9,E)
   }
 }
 if(p.special){
   if(p.h>4&&p.h<12)for(let j=0;j<p.count;j++){
     let x=lerp(p.near,p.far,j/(p.count-1));
     line(E[3],[x-6,-2],[x,-5],[x+6,-2]);line(E[5],[x-2,-2],[x+2,-2])
   }
   branches(g)
 }
 if(g.hits.length&&(p.name==="sweep"||p.name==="drive")){
   let v=g.hits.map(centre);
   for(let j=1;j<v.length;j++){
     let a=v[j-1],b=v[j];
     if(dist(a,b)<g.hits[j][2]*1.5)line(E[4],a,b)
   }
   if(p.i===13){
     let q=v.reduce((a,b)=>a[1]>b[1]?a:b);
     for(let j=0;j<7;j++){let t=-PI*(.12+j*.13);pen(polar(q,t,9),polar(q,t,18+7*(j%3)),2,E,1,'thorn')}
   }
 }
 if(p.rage){
   for(let j=0;j<18;j++){
     let q=[(j-9)*12,-(j*43+9*p.i)%141];pen(q,add(q,5*sin(j),-38*p.rage),3,E,3,'leaf')
   }
   spark(eye,15*p.rage,E)
 }
 if(p.hurt>.2)for(let j=0;j<5;j++){
   let a=add(eye,-10-j*4,-10+4*j);pen(a,add(a,-23*p.hurt,-9+j*3),2,E,0,'thorn')
 }
 if(p.death&&p.i>6)requiem(g)
}
// Break apart in clusters, retaining the material colour at the hot front.

function requiem(g){
 const {img,ox,oy,p,d,E,s,pen,jewel,poly}=g;
 const b=img.bounds(),z=ease((p.i-6)/11),feather=/wing|moth|bat|angel/.test(d.type),rock=/knight|brute|beast|mantis/.test(d.type),fire=d.light==='fire';
 for(let x=b.x;x<b.x+b.w;x++){
   let k=rock?Math.floor(x/10)*10:x;
   let v=b.y-13+(oy-b.y+45)*z+10*sin(k*.106)+5*cos(k*.23);
   for(let y=b.y;y<min(oy+1,v+5);y++){
     let idx=x+y*img.w;if(!img.d[idx])continue;
     img.d[idx]=y<v?0:E[max(0,5-Math.ceil(y-v))]
   }
 }
 for(let j=0;j<44;j++){
   let u=((j*47)%43)/43;
   if(u>z+.16||z-u>.48)continue;
   let t=z-u;
   let q=[(sin(j*17)*(.48+t)*d.H),min(-4,-(1-u)*d.H*.59+(rock?87:-96)*t+8*cos(j))];
   if(p.i===18&&j%7)continue;
   if(rock)crystal(g,q,add(q,7*sin(j),8),3,E);
   else if(feather)pen(q,add(q,14*cos(j),-14),3.6,j%2?E:P[d.shell],4,'leaf');
   else pen(q,add(q,5*cos(j),fire?-31:-13),3,E,fire?6:2,'thorn')
 }
}
