// Relief details stamped across the torus. Even features centered on a corner stay whole.
import {Img,hash} from '../px.mjs'
import {ENV as E,ZOMBIE as Z} from '../palette.mjs'
import {idx, bellDevice} from '../env.mjs'
import {skull,skullS,bone,box,rivet} from '../deco/_craft.mjs'
const {stone:S,iron:I,deep:D,bronze:B,water:W}=E
const boneR=[D[0],S[2],S[3],S[4]]
export function relief(a,i){
 const px=(x,y,c)=>a.px((Math.round(x)+256)%128,(Math.round(y)+256)%128,c)
 function stamp(x,y,w,h,fn){
   const o=new Img(w,h);fn(o)
   for(let v=0;v<h;v++)for(let u=0;u<w;u++)if(o.get(u,v))px(u+x,v+y,o.get(u,v))
 }
 if(i===2||i===16){
   for(let x=1;x<127;x++)for(let y=1;y<127;y++){
    if(a.get(x,y)===I[2]&&a.get(x,y-1)===D[1]&&hash(x>>2,y>>2,1)>.68)px(x,y,S[3])
   }
 }
 if(i===4){
  // Translucent cracks, occluded by the boulders above them.
  const map=Array.from(a.d)
  for(let y=0;y<128;y++)for(let x=0;x<128;x++)if(map[y*128+x]===D[0]&&hash(x>>4,y>>4,9)>.53){
   const f=hash(x>>2,y>>2,17)
   if(map[((y+1)%128)*128+x]!==D[0]){px(x,y+1,E.mist[1]);px(x,y,f>.72?E.glass[2]:W[2])}
  }
 }
 if(i===5){
  // Strips of plaster have come off along old brick joints.
  for(let [x,y,w,h] of [[-9,27,32,11],[68,55,41,15],[30,91,23,9],[87,112,28,8],[35,8,12,4]]){
    for(let u=0;u<w;u++){
      const l=Math.floor(h*Math.sin(Math.PI*u/w)+hash(u>>2,y,1)*4)
      for(let v=0;v<l;v++){let j=y+v-(l>>1)
        const k=(x+u+((j>>3)%2)*9+128)%19
        px(x+u,j,v===l-1?S[3]:v===0||j%8===7||k===0?D[0]:j%8===0?E.earth[3]:E.earth[2])
      }
    }
  }
 }
 if(i===7){
   // The dead are mortared into the blind niches, not drawn on the stone.
   for(let y=-5;y<123;y+=32)for(let x=0;x<128;x+=32)stamp(x+(y%64<32?0:16),y,32,32,o=>{
     const f=hash(x,y,77)
     for(let u=0;u<30;u++){
       const z=u-14.5,t=16-Math.round(Math.sqrt(225-z*z))
       o.rect(1+u,t,1,29-t,S[2]);o.px(u+1,t,S[3])
       if(Math.abs(z)<11)o.rect(u+1,17-Math.round(Math.sqrt(121-z*z)),1,12+Math.round(Math.sqrt(121-z*z)),D[0])
     }
     for(let n=0;n<4;n++)bone(o,8,24+n,23,27-n,boneR)
     if(f<.7)skull(o,10+(f*5|0),14,boneR,f<.3)
     else {skullS(o,7,18,boneR);skullS(o,17,18,boneR)}
     box(o,1,28,30,3,S,2,{hi:1})
     box(o,13,2,6,6,S,2,{hi:1})
   })
 }
 if(i===9)for(let x=-32;x<96;x+=64)for(let y=-5;y<123;y+=64){
   for(let u=-32;u<32;u++)for(let v=-32;v<32;v++){
    const z=Math.hypot(u+.5,v+.5)
    if(v<0&&z<32&&z>19){
      const arc=(Math.atan2(v+.5,u+.5)+Math.PI)*17/Math.PI
      px(x+u,y+v,arc%1<.095?D[0]:z>30?S[3]:z<22?D[0]:idx(E.earth,2+(arc%1<.23?1:0)))
    }else if(Math.abs(u+.5)<20&&(v>=0||z<=20))px(x+u,y+v,(v%8===0||((u+32+(v>>3)*8)%16===0))?D[0]:D[1])
    else if(v>=0)px(x+u,y+v,v%10===9?D[0]:v%10===0?S[3]:Math.abs(u)<23?D[1]:S[2])
   }
   for(let u of [-26,26])stamp(x+u-6,y,12,6,o=>box(o,0,0,12,6,S,2,{hi:1}))
 }
 if(i===12)for(let x=0;x<128;x+=64)for(let y=0;y<128;y+=64)stamp(x,y,64,64,o=>{
    if(x&&y)return
    if(x){
      box(o,12,13,40,38,I,1);box(o,15,16,34,32,D,1)
      for(let j of [19,40]){box(o,10,j,11,5,I,2);rivet(o,12,j+1,I,2)}
      box(o,38,28,7,10,I,2);o.rect(41,31,1,5,D[0]);return
    }
    if(y){
      box(o,18,10,25,41,I,2,{hi:1})
      for(let j of [13,45])for(let k of [21,37])rivet(o,k,j,I,2)
      for(let k of [24,29,34])o.rect(k,19,2,19,I[1])
      return
    }
    for(let u=0;u<64;u++)for(let v=0;v<64;v++){
      const d=Math.hypot(u-32,v-32)
      if(d<16)o.px(u,v,d>15?D[0]:d>13?B[v<32?2:1]:d>12?I[0]:I[1])
    }
    for(let side of [-1,1])for(let j=0;j<5;j++){
      let x=32+side*(25-j*2),y=18+j*5
      o.line(x,y,32+side*13,26+j*2,B[2]).line(x,y+1,32+side*13,27+j*2,B[1])
    }
    for(let j=0;j<8;j++)rivet(o,31+Math.round(Math.cos(j*.785)*14),31+Math.round(Math.sin(j*.785)*14),B,1)
    bellDevice(o,32,26,B,2)
    o.rect(31,38,2,3,D[0])
 })
 if(i===14)for(let [x,y] of [[4,6],[83,74],[99,72]])stamp(x,y,14,16,o=>{
    for(let k=0;k<4;k++){let u=k*3
      o.rect(u+1,5,2,8-k%3,S[2]).rect(u,6,2,4,S[3]).rect(u,6,2,1,S[4])
    }
 })
 if(i===17||i===18){
   const rr=i===18?E.bark:E.iron
   function root(x,y,w,h,s){
    for(let j=0;j<h;j++){
      x+=Math.sin(j/7+s)*.67+Math.cos(j/14+s)*.6
      const r=Math.ceil(w*(1-j/h))
      for(let u=0;u<r;u++)px(x+u,y+j,idx(rr,u===r-1?3:u===0?0:2))
      if(j===Math.floor(h/3)&&w>2)root(x,y+j,w-2,h>>1,s+3)
    }
   }
   if(i===18)for(let p of [[6,91,5,67,8],[63,15,6,72,0],[103,42,4,85,5],[34,60,3,45,3]])root(...p)
 }
 if(i===19)for(let [x,y,r] of [[11,14,14],[89,58,19],[36,95,9]])for(let j of [r,r+7]){
    for(let u=-j;u<j;u++){
      let v=Math.round(Math.sqrt(j*j-u*u)*.23)
      if(Math.abs(u)>j*.47)px(x+u,y+v,W[3])
      if(u<4)px(x+u,y-v,E.mist[2])
    }
 }
}
