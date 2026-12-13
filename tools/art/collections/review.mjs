// Opt-in per collection. These passes all work at one texel per world pixel.
import {ENV as E,ZOMBIE as Z,ARMS} from '../palette.mjs'
import {box,rivet,idx,chainS,chainV,sack,rope,cloth} from '../deco/_craft.mjs'
import {ladder,crow} from '../bm_props.mjs'
const {deep:D,stone:S,iron:I,wood:W,bronze:B}=E
const ramps={...ARMS,...Z,...E}
const value=c=>((c&255)*.21+((c>>>8)&255)*.72+((c>>>16)&255)*.07)
export function distant(img,crypt){
  // Preserve material identity in midtones. Reserve true highlights for play.
  const map=new Map([[0,0]])
  for(const r of Object.values(ramps))if(Array.isArray(r))for(const [j,c] of r.entries()){
    let l=value(c),v=j
    while(v>0&&value(r[v])>Math.min(59,12+.63*l))v--
    map.set(c,crypt||value(r[v])>64?D[l<20?1:l<42?2:l<75?3:4]:r[v])
  }
  img.d=img.d.map(c=>map.get(c)??D[value(c)<40?2:value(c)<80?3:4])
}
export function reviewSurface(key,kind,x,y,l,c,g,grain,id){
 const u=x%32,z=y%32
 if(kind==='roof'&&['cloister','conservatory','menagerie'].includes(key)){
   // Rolled copper scallops, diamond glass or clipped slate with a broad heel.
   const shift=key==='conservatory'?8:16
   const half=key==='conservatory'?8:16
   const p=(x+shift*(y>>4))%(2*half),t=Math.abs(p-half)
   const h=key==='cloister'?Math.floor(t*t/40):key==='conservatory'?t:Math.max(0,t-11)
   const v=(y+h)%16
   c=key==='menagerie'?I:key==='conservatory'?E.glass:E.verdigris
   l=v===0||p===0?0:v===1||p===1?3:v>12?1:g>.61?3:2
   if(v===0||p===0)return [idx(c,0),D[0]]
   return [idx(c,l),v===1||p===1?D[3]:idx(c,0)]
 }
 if(key==='lab'&&kind==='ore'){c=ARMS.obsidian;if(id<0&&g>.55){c=ARMS.jade;l=2}}
 if(key==='ossuary'&&kind==='curtain'){
   let dx=(x+32*(y>>4))%64
   c=S;l=dx<3||y%16<2?0:y%16===2||dx===63?4:g<.35?1:grain>.64?3:2
 }
 if(key==='armoury'&&kind==='panels'){
   c=I;l=x%64<2||y%64<2?0:x%64===2||y%64===2?3:g<.32?1:2
   if(x%64<21&&z>=12&&z<18)l=z===12?3:1
   if((x%64===6||x%64===16)&&z===14)l=4
 }
 if(key==='keep'&&kind==='tiles'){c=E.hall;l=Math.min(3,l)}
 if(key==='approach'&&kind==='glass'){
   c=S;l=id<0?0:g>.6?1:2
   if(id<0&&grain>.49){c=E.carpet;l=1}
 }
 if(key==='woods3'&&kind==='thicket'){
   const band=(x+Math.round(12*g+3*Math.sin(y*Math.PI/16)))%32
   c=band<5?E.bark:E.water;l=band<2?0:band<5?2:g<.48?1:2
 }
 if(key==='woods4'&&kind==='thicket'){
   const d=(u+Math.round(4*Math.sin((y+(x>>5)*16)*Math.PI/32))+32)%32
   c=d<9?Z.ragB:E.bark;l=d<9?((d+y)%8<3?1:3):g>.51?2:1
   if((z+8*(x>>5))%32<5){c=W;l=(z+8*(x>>5))%32===0?3:1}
 }
 const p=idx(c,l)
 let f=idx(c,l-1)
 if(value(f)>40)f=D[value(f)>80?3:2]
 return [p,f]
}

export function refineBase(id,s,set){
 const A=ramps[s.edge]
 for(let [j,p] of set.ledges.entries()){
   const run=p.run
   p.run=function(n){
     const a=run.call(this,n)
     for(let x=0;x<a.w;x+=16){
       if(j===2&&id==='barbican'){
         a.rect(x,5,16,a.h-5,0)
         box(a,x+2,5,12,4,I,2);box(a,x+5,9,6,4,I,2);rivet(a,x+7,6,I,2)
       }
       if(j===3||j===8){
         for(let t of [0,1])for(let u=0;u<3;u++)
           a.line(x+1+t*13,4+u,x+8,11+u,idx(j===8?A:I,2-u%2))
         box(a,x+6,10,4,4,I,2)
       }
       if(id==='woods5'&&j===6)for(let u of [2,9])box(a,x+u,5,5,u===2?4:6,E.grass,2)
       a.rect(x,0,16,1,id==='woods5'?ARMS.jade[3]:S[5])
       a.rect(x,4,16,1,D[0])
     }
     return a
   }
 }
 for(let [j,p] of set.props.entries()){
  const a=p.paint()
  if(id==='cinder'&&j===6){
   a.clear(0)
   for(let y of [8,26,44]){
    for(let x=6;x<a.w-9;x+=11)box(a,x,y+3,10,9,ARMS.ash,1)
    box(a,1,y+12,a.w-2,5,I,2);a.rect(6,y+13,a.w-12,1,ARMS.ember[1])
   }
   for(let x of [1,a.w-5])box(a,x,1,4,a.h-1,I,1)
  }
  if(id==='bellmourn'&&j===18){
   for(let u=0;u<a.d.length;u++)if(value(a.d[u])>95)a.d[u]=Z.ragB[3]
   for(let x=6;x<a.w-16;x+=16){
     box(a,x,a.h-17,14,11,W,2);a.rect(x+6,a.h-17,2,10,Z.ragB[3])
   }
  }
  if(id==='woods_sett'&&j===16){
   for(let x=7;x<a.w-6;x+=9){a.line(x,a.h-4,x-5,a.h-17,W[2]);a.line(x,a.h-4,x+5,a.h-12,W[3])}
  }
  p.paint=()=>a
 }
}
export function refinements(a,id,s){
 const A=ramps[s.edge],C=ramps[s.cloth]
 const beam=(x,y,u,v,r=I)=>{for(let k=0;k<4;k++)a.line(x,y+k,u,v+k,idx(r,k===0?3:k===3?0:2))}
 const carving=(x,y)=>s.shape.forEach((row,j)=>{
   for(let u=0;u<9;u++)if(parseInt(row,16)&256>>u){
    a.rect(x-8+2*u,y+j*2,2,2,idx(A,2));a.rect(x-8+2*u,y+j*2,2,1,idx(A,3))
   }
 })
 function hanging(j,x,y,w,h){
   if(j%10===4){
     const top=a.bounds().y-7
     for(let u of [x+3,x+w-4]){
       chainV(a,u,top,y+3,I);rivet(a,u-1,top,I,3)
       beam(u,y+15,u<200?u+13:u-13,y+6)
     }
     box(a,x,top-4,w,5,W,2)
   }
   if(j%10===1){
     carving(200,y+33)
     for(let u of [x+3,x+w-5])rivet(a,u,y+34,B,3)
     if(id==='chainmarket'){
       a.rect(178,y+32,45,21,W[1]);beam(181,y+36,219,y+36,B)
       box(a,198,y+32,4,20,B,3)
       for(let u of [186,214]){for(let t of [-6,6])a.line(u,y+38,u+t,y+48,B[3]);box(a,u-6,y+48,13,3,B,3)}
     }
   }
   if(j%10===5){
     beam(200,y+4,200,y+28);rivet(a,199,y+28,B,3)
     if(id==='wharf'||j===15){
       rope(a,174,y+24,174,y+88,Z.ragB,3);rope(a,226,y+24,226,y+65,Z.ragB,3)
       for(let x=175;x<226;x++)a.px(x,y+29-Math.round(Math.sqrt(676-(x-200)**2)),Z.ragB[3])
       sack(a,226,y+82,15,19)
     }else if(j===25){for(let x of [176,222])chainV(a,x,y+28,y+73,I);box(a,173,y+70,54,6,I,2)}
     else if(j===35)for(let k=0;k<12;k++)box(a,198+Math.round(26*Math.cos(k*.524)),y+26+Math.round(26*Math.sin(k*.524)),6,6,A,2)
   }
   if(j===3&&id==='tanners'){
     a.rect(x-3,y+6,w+6,h+12,0)
     for(let u of [x,x+w-3])box(a,u,y,4,h+11,W,2)
     for(let v=0;v<h;v++){
       let m=Math.round((w/2-7)*(.91-.42*Math.sin(Math.PI*v/h)))
       a.rect(200-m,y+6+v,2*m,1,idx(E.earth,2+(v<3)))
       a.rect(200+m-2,y+6+v,2,1,Z.ragB[3])
     }
     for(let u of [x,x+w])for(let z of [y+5,y+h+5])rope(a,u,z,u+(u<200?12:-12),z,Z.ragB,3)
   }
   if(id==='woods6'&&j%10===0){
     for(let u=0;u<w;u+=2)a.rect(x+u,y+Math.round(h*Math.sin(Math.PI*u/w)),2,2,B[u%4?3:2])
     for(let u of [x,x+w])rivet(a,u,y+1,B,3)
   }
 }
 function scenery(j,x,y,w){
   if(j%10===0||j%10===6)for(let u of [x+3,x+w-6])beam(u,y+5,200,y+29,W)
   if(j===0&&id==='barracks'){for(let u of [x,x+w-6])box(a,u,y,6,39,W,2);box(a,x,y+32,w,6,I,2)}
   if(j===13&&id==='undercroft'){beam(x,y,x+29,y-49,W);sack(a,x+15,y,21,29);sack(a,x+w-11,y,16,20)}
   if(j===14&&id==='observatory'){
     a.ellipse(200,y-44,27,32,(x,z,u,v)=>u*u+v*v>.77?B[3]:u+v<-.4?E.ice[3]:E.mist[1])
     for(let u of [178,220])box(a,u,y-45,5,45,B,2)
   }
   if(id==='ramparts'&&j%10===9)for(let k=0;k<5;k++)for(let v=0;v<5-k;v++)box(a,x+v*15,y-12-k*12,14,12,S,2)
 }
 function bay(j,bg,l,m,z,w){
  if(id==='clock'){for(let d of [-12,12])beam(m+d,z+52,m+d,z+101,B)}
  if(id==='aqueduct'){box(a,l+6,293,w-12,27,S,2);a.rect(l+8,293,w-16,5,E.water[3]);for(let x of [l+9,l+w-14])box(a,x,291,6,29,I,2)}
  if(id==='rookeries'){for(let u of [m-16,m+16])chainV(a,u,z+27,274,I);box(a,m-35,274,70,6,W,2);crow(a,m+20,274)}
  if(id==='dukesrow'){cloth(a,m-14,z+31,28,50,C,2,{bottom:'point'});carving(m,z+42)}
  if(id==='phobos_gate'||id==='menagerie'){
   for(let u=l+6;u<l+w-6;u+=8)box(a,u,z+31,4,id==='menagerie'?286-z:73,I,2)
   for(let y of [z+34,id==='menagerie'?286:z+87])box(a,l,y,w,6,I,2)
  }
  if(id==='conservatory'){
   for(let u=0;u<4;u++){const q=Math.floor(w/4);a.rect(l+u*q,z+27,q-2,67,E.glass[1]);beam(l+u*q,z+92,l+(u+1)*q,z+28,ramps.verdigris)}
  }
  if(id==='stacks'||id==='library'||id==='undercroft'){
   for(let u of [l+2,l+w-7])box(a,u,z+20,6,300-z,W,2)
   if(id==='stacks'&&j%5===2){box(a,l,236,w,8,W,2);ladder(a,l+4,318,l+35,z+22)}
  }
  if(id==='mirrors'||id==='magesrise'){
   a.ellipse(m,z+49,27,32,(x,y,u,v)=>idx(id==='mirrors'?ARMS.silver:E.glassV,Math.abs(u+v)<.14?3:u>v?2:1))
   for(let k of [-14,0,14])beam(m+k,z+24,m+k,z+74,I)
   beam(m-25,z+48,m+25,z+48,I)
  }
 }
 return {hanging,scenery,bay,beam,carving}
}
