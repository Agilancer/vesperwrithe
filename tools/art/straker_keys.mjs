import {clamp,lerp} from './px.mjs';
const {round:R,sin,cos,PI}=Math;
const rest={h:32,lean:3,tw:.38,near:[-7,3,0],far:[8,3,0],a:[-26,51],b:[9,25],sweep:14,flare:-4,ripple:0,behind:true,fingersF:'open',look:1,breath:0,lift:0,x:0};
const smooth=t=>t*t*(3-2*t);
export const ease=(t,a,b)=>smooth(clamp((t-a)/(b-a)));
export const at=(t,keys,base=rest)=>{
 let i=0;while(i+1<keys.length-1&&t>=keys[i+1][0])i++;
 const a=keys[i],b=keys[i+1],p={...base,...a[1]},q={...base,...b[1]},k=clamp((t-a[0])/(b[0]-a[0])),s=lerp(k,smooth(k),a[2]??.36),out={};
 for(const j of new Set([...Object.keys(p),...Object.keys(q)])){
  const u=p[j],v=q[j];
  out[j]=j==='look'||j==='kn'||j==='kf'?(s<.5?u:v):Array.isArray(u)&&Array.isArray(v)?u.map((z,i)=>lerp(z,v[i],s)):Number.isFinite(u)&&Number.isFinite(v)?lerp(u,v,s):s<.5?u:v;
 }
 return out;
};
const load={h:27,lean:18,look:2,a:[-61,38],b:[-12,33],sweep:26,near:[-7,4,10]};
const reach={h:32.7,lean:-4,look:0,a:[-54,18],b:[55,70],sweep:24,near:[7,18,10],far:[-9,7,67],behind:false,fingersN:'open',flare:2};
const tuck={h:32,lean:7,look:1,a:[-77,35],b:[35,63],sweep:54,near:[8,20,10],far:[-10,11,66],behind:false,flare:6,fingersN:'open'};
const dive={h:32,lean:11,look:2,a:[-78,31],b:[55,26],sweep:104,near:[7,10,12],far:[-9,7,60],behind:false,fingersN:'open',fingersF:'reach',flare:8};
const drop={...dive,lean:14,look:2,a:[-88,35],b:[73,23],sweep:118,near:[4,6,7],far:[-7,6,36]};
const brace={...dive,lean:16,h:30,a:[-56,18],b:[42,42],sweep:100,near:[-5,3,0],far:[8,3,0],behind:true,flare:0};
const land={h:22.5,lean:31,look:3,a:[-27,54],b:[-13,69],sweep:72,near:[-7,5,25],far:[9,3,0]};
const settle={h:26,lean:17,look:2,a:[-17,46],b:[4,33],sweep:28};
const second={...tuck,lean:24,look:3,h:29,a:[28,102],b:[-10,140],near:[2,19,23],far:[-3,13,69],sweep:82};
const burst={...reach,h:33,lean:-12,look:0,a:[-118,28],b:[125,15],tw:1.15,near:[-10,8,72],far:[9,20,10],sweep:40,flare:24,behind:false,fingersF:'reach'};
const soar={...burst,lean:-5,a:[-70,14],b:[63,18],sweep:16,flare:12};
const glide={...burst,lean:1,look:1,a:[-83,19],b:[67,40],near:[-9,11,62],far:[8,17,8],sweep:53,flare:15};
export function flight(two){
 const out=[];let v=-5.5,y=0;
 do{
  const tick=out.length;if(two&&tick===26)v=-5.5*.92;
  v=Math.min(6.4,v+.215);y+=v;
  if(y<0)out.push({y,v});else break;
 }while(out.length<104);
 return out;
}
const arcs=[flight(false),flight(true)];
function jump(t,two){
 const arc=arcs[+two],z=t-12,L=arc.length;
 let seq=[[0,{}],[6,{}],[11,load],[12,{...load,h:29,near:[-7,4,12],far:[7,4,0]}],[16,{...reach,lean:6,near:[1,11,18],a:[-41,23],b:[36,58]}],[23,reach],[two?28:31,tuck]];
 if(two)seq.push([31,{...tuck,a:[-39,55],sweep:65}],[35,second,0],[38,{...second,lean:12,look:1,a:[-39,92],b:[53,72]},0],[42,burst],[48,soar],[55,glide],[62,{...glide,sweep:78,lean:6,look:2}],[70,{...dive,near:[-8,7,52],far:[7,10,5]}],[L+6,{...drop,near:[-8,6,32],far:[7,6,10]}]);
 else seq.push([38,{...tuck,lean:10,sweep:73,a:[-85,39]}],[46,dive],[L+4,drop],[L+8,{...drop,near:[-3,5,19],far:[6,5,5]}]);
 seq.push([L+11,brace],[L+12,{...land,h:26,lean:21,sweep:91,a:[-52,20],b:[31,45]}],[L+15,land],[L+20,settle],[L+25,{...rest,sweep:6}],[L+36,{}]);
 const p=at(t,seq);p.air=z>=0&&z<L;p.dy=arc[z]?.y||0;p.vy=arc[z]?.v||0;p.ripple=t*.18;p.flap=two?z-26:-99;p.landing=z-L;p.launch=z;
 if(z>=0&&z<5)p.behind=false;
 return p;
}
function toss(t){
 const loft={lean:-6,look:0,a:[27,99],b:[-10,16],sweep:22};
 const prep={h:28,lean:11,a:[8,41],b:[-17,31],sweep:22};
 const grip={h:31,lean:6,a:[52,52],b:[-14,25],sweep:20};
 const p=at(t,[[0,{}],[9,{a:[-37,67]}],[18,prep],[24,{...loft,a:[52,76],lift:1}],[34,loft],[48,{...loft,a:[19,76]}],[56,grip],[61,{...prep,a:[36,46],sweep:35}],[68,{...grip,lean:1,a:[41,87]}],[84,{...grip,lean:0,a:[38,95],sweep:10}],[98,{...prep,h:31,a:[1,34]}],[108,{}],[120,{}]]);
 p.drive=4.4*(ease(t,13,23)-ease(t,88,100));p.fingersN=t>=25&&t<56?'reach':null;p.over=t>=18&&t<=95;
 return p;
}
function guard(t){
 const open={lean:-8,h:31,a:[-58,73],b:[46,52],near:[-9,3,0],far:[10,3,0],sweep:10};
 const step={lean:14,h:28,a:[40,70],b:[-43,32],near:[-9,3,0],far:[13,3,0],sweep:40,look:2};
 const catchBolt={...step,h:27,lean:17,a:[65,38],b:[-73,22],sweep:64,tw:-.2};
 return {drive:3*(ease(t,29,38)-ease(t,61,73)),...at(t,[[0,{}],[10,{}],[21,open],[29,open],[36,step],[39,catchBolt],[42,{...catchBolt,h:25,lean:8,a:[44,68],sweep:77}],[49,{...catchBolt,lean:20,a:[82,32],sweep:57}],[63,{...step,lean:10,a:[70,48]}],[74,{...step,lean:2,h:30,a:[25,64]}],[92,{}],[108,{}]]),over:t>30&&t<75};
}
function heel(t){
 const lift={h:31,lean:-13,look:1,a:[-51,39],b:[26,104],near:[7,20,13],far:[0,5,14],behind:false,sweep:42};
 const ext={...lift,h:32,lean:-26,a:[-103,41],b:[-30,89],near:[30,36,47],far:[-11,12,67],sweep:71,tw:-.1};
 const cross={...ext,near:[23,52,20],a:[-77,24],b:[-7,64],sweep:105,look:0};
 const p=at(t,[[0,{}],[8,{}],[15,{...load,h:24,a:[37,80],far:[4,3,0]}],[21,lift],[25,{...ext,near:[23,19,80]}],[29,ext],[34,cross],[37,{...ext,near:[23,42,25]}],[41,{...lift,near:[15,27,37],sweep:87}],[46,{...dive,sweep:88}],[53,brace],[54,{...land,h:26,lean:22,a:[-50,24],b:[32,40]}],[57,land],[64,settle],[72,{}],[96,{}]]);
 p.air=t>=21&&t<=53;
 if(p.air)p.dy=-27*(1-((t-37)/17)**2);
 return p;
}
function murder(t){
 const lean={h:26,lean:36,look:2,a:[-97,29],b:[48,79],sweep:86,near:[-14,6,44],far:[12,3,0]};
 const out={h:24,lean:30,look:3,a:[34,38],b:[-55,37],sweep:109,near:[-16,6,48],far:[13,3,0]};
 let p=at(t,[[0,{}],[8,{}],[17,{...load,lean:10,a:[36,87]}],[25,lean],[44,{...lean,h:30,lean:44}],[55,out],[62,{...out,h:23,sweep:75}],[74,{...out,lean:9,h:29,sweep:30,near:[-10,3,0]}],[88,{}],[108,{}]]);
 p.dx=-54+108*ease(t,19,60);p.fade=ease(t,20,31)-ease(t,46,59);
 return p;
}
function oath(t){
 const kneel={h:17,lean:12,tw:.7,look:3,near:[-16,6.6,78],far:[16,3,0],a:[34,93],b:[-7,104],sweep:45,behind:false};
 const raise={...rest,lean:-6,look:0,a:[59,83],b:[10,89],near:[-9,3,0],far:[11,3,0],sweep:24};
 let p=at(t,[[0,{}],[9,{}],[23,raise],[30,{...raise,a:[70,70]}],[43,kneel],[50,{...kneel,lean:17,sweep:61}],[72,kneel],[95,{...kneel,lean:5,look:1,sweep:60}],[108,{...kneel,lean:6,look:1}],[125,{...raise,look:1}],[141,{}],[156,{}]]);
 const q=ease(t,10,23)-ease(t,125,141);
 p.lock=q;p.drive=3*q;p.over=true;
 if(t>=10&&t<=141){
  const v=ease(t,26,44)-ease(t,107,126);
  p.nHand=[12,-(47-15*v)];p.fHand=[13,-(42-14*v)];
  p.far=[8+8*(ease(t,12,28)-ease(t,119,135)),3+4*Math.max(0,1-Math.abs(t-20)/8,1-Math.abs(t-127)/8),0];
  p.fBend=-1;
 }
 return p;
}
export function pose(name,t){
 if(name==='jump'||name==='double')return jump(t,name==='double');
 const p=({catch:toss,guard,heel,murder,oath})[name](t);
 p.ripple=.14*t;p.breath??=0;
 return p;
}
