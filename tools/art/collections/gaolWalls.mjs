import {relief} from './gaolRelief.mjs'
// Continuous surface fields and wrapped construction joints, in native world pixels.
import {Img,hash,rng} from '../px.mjs'
import {ENV as E} from '../palette.mjs'
import {idx} from '../env.mjs'
import {Tex,bond,courses,coursedP,cells,weather} from '../tiles.mjs'
const {deep:D,stone:S,earth:B,iron:I,bark:K,grass:G,water:W}=E
const slate=[D[0],D[1],D[2],D[3],S[3],D[4]]
const grey=[I[0],D[1],S[1],I[2],I[3],I[4]]
const clay=[B[0],B[1],B[2],B[3],B[4],B[5]]
const moss=[I[0],G[0],G[1],G[2],G[3]]
const oak=[K[0],K[1],K[2],K[3],K[4]]
const iron=[I[0],I[1],I[2],I[3],I[4]]
const mod=(x,n)=>(x%n+n)%n
function field(x,y,w,h,s){
  let u=Math.floor(x/w),v=Math.floor(y/h)
  const H=(dx,dy)=>hash(mod(u+dx,128/w),mod(v+dy,128/h),s)
  const a=mod(x,w)/w,b=mod(y,h)/h
  return (1-b)*(H(0,0)*(1-a)+H(1,0)*a)+b*(H(0,1)*(1-a)+H(1,1)*a)
}
const names=['Quarry ashlar','Kiln brick','Dry fieldstone','Shale courses','Cyclopean basalt','Spalled limewash','Canal moss','Ossuary niches','Wet slate','Vault brick','Oak stockade','Split lagging','Bell foundry iron','Rusted lap iron','Prison grating','Flagstone paving','River sett','Fractured bedrock','Rootbound spoil','Flooded stone']
export function gaolWalls(){
 return names.map((name,i)=>{
 const t=new Tex(128,128),s=901+i*103,r=rng(s)
 let R=slate
 switch(i){
 case 0:courses(t,[[22,[40,51,37],7],[18,[63,32,33],-7],[24,[38,52,38],17],[18,[34,29,44,21],-9],[26,[43,55,30],21],[20,[51,35,42],-2]]);break
 case 1:bond(t,8,16);R=clay;break
 case 2:cells(t,9,12,{seed:s,jit:.92,k:.76,gap:.72});R=grey;break
 case 3:courses(t,Array.from({length:8},(_,j)=>[[5,[31,43,16,38],j*23],[11,[56,37,35],j*37+12]]).flat());R=grey;break
 case 4:cells(t,3,4,{seed:s,jit:.76,k:.8,gap:1.4});break
 case 5:coursedP(t,8,15,26,s);R=clay;break
 case 6:coursedP(t,16,20,42,s);R=grey;break
 case 7:bond(t,16,32);break
 case 8:cells(t,6,10,{seed:s,k:.6});R=iron;break
 case 9:courses(t,Array.from({length:2},(_,j)=>[[16,[39,55,34],j*64],...Array.from({length:6},(_,k)=>[8,[21,19,20,18,24,26],k*11+j*5])]).flat());break
 case 10:courses(t,[[128,[19,13,21,16,14,18,12,15],6]],{jy:0});R=oak;break
 case 11:courses(t,[[19,[78,50],22],[25,[60,68],-12],[17,[90,38],39],[21,[76,52],3],[26,[58,70],47],[20,[80,48],-5]]);R=oak;break
 case 12:bond(t,64,64,0);R=iron;break
 case 13:bond(t,32,64,32);R=iron;break
 case 14:bond(t,32,32);R=iron;break
 case 15:bond(t,32,32,0);R=grey;break
 case 16:cells(t,13,14,{seed:s,jit:.83,k:.95,gap:.62});R=grey;break
 case 17:cells(t,4,5,{seed:s,jit:1,k:1,gap:.38});break
 case 18:cells(t,12,14,{seed:s,jit:.97,k:.9});R=clay;break
 case 19:cells(t,5,7,{seed:s,k:.7});R=grey;break
 }
 if(i<10||i>=15)weather(t,s+5,.28,.9)
 const img=new Img(128,128)
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){
  const f=(w,h,z=0)=>field(x,y,w,h,s+z),big=f(32,32),mid=f(8,8,1),fine=f(4,2,2),patina=big*.44+mid*.33+fine*.23
  const a=t.get(x,y),top=t.get(x,y-1)!==a,foot=t.get(x,y+1)!==a,left=t.get(x-1,y)!==a,right=t.get(x+1,y)!==a
  const variation=hash(a,15,s),v=variation<.23?-1:variation>.78?1:0
  let c=R,b=2+v+(patina>.66?1:patina<.31?-1:0)
  if(a<0)b=0
  else{
    if(top)b+=mid>.39?2:1
    else if(right)b+=1
    if(foot||left)b--
    if(t.get(x,y+2)!==a&&mid<.33)b--
    b+=t.dt[t.i(x,y)]
  }
  if(i===2||i===16){
   if(a>=0&&(top||foot)&&(left||right))b=0
   else if(a>=0&&(t.get(x,y-2)!==a||t.get(x+2,y)!==a)&&fine>.48)b++
   if(variation>.8)c=slate
   if(a>=0)b=i===2?2+(variation>.72?1:0)-(foot||left?1:0)+(top&&mid>.6?1:0):2+(top&&mid>.56?1:0)-(foot?1:0)
   if(i===16&&a<0)b=1
  }
  if(i===3&&a>=0)b+=f(16,2,6)>.72?1:0
  if(i===4&&a>=0)b=Math.min(4,Math.max(1,b-(big<.6?1:0)+(f(16,4,4)>.7?1:0)))
  if(i===5){
    const q=.6*f(32,16,6)+.28*f(8,8,8)+.12*f(2,4,4)
    const chip=.54*f(16,8,11)+.25*f(4,4,4)+.21*mid+(a<0||foot?.05:0)
    if(chip<.695){c=grey;b=chip>.665?1:chip>.625?3:patina>.58?3:2}
    else b=Math.min(b,3)
  }
  if(i===6){
    const q=patina*.66+.34*f(4,16,4)
    if(q>.55||q>.45&&a<0){c=moss;b=q>.66?3:q>.53?2:1;if(foot)b--}
  }
  if(i===7&&a>=0){let z=.58*f(16,32,7)+.42*f(4,16,8)
    if(z>.62){c=grey;b=z>.74?4:3}else if(z>.54)b=Math.min(b,1)}
  if(i===8&&a>=0){b=Math.max(1,b-1);if(top&&mid>.67&&fine>.55)b=4;else b=Math.min(b,2);if(f(2,16,7)>.79)b=2}
  if(i===9&&y%64>=16)c=clay
  if(i===10||i===11){
    let u=i===10?x:y,z=i===10?y:x
    const grain=(u,z)=>field(u,z,2,32,s+9)
    const knot=i===10?[[14,42],[66,91],[98,8]]:[[29,31],[73,112],[105,51]]
    for(let [cx,cy] of knot){
      let du=mod(u-cx+64,128)-64,dv=mod(z-cy+64,128)-64
      let d=Math.hypot(du*1.3,dv*.57)
      if(d<9)u+=Math.sign(du)*(9-d)*.65
    }
    let g=grain(u+f(16,16)*2,z)
    b=a<0?0:1+(variation>.45?1:0)+(g>.63?1:g<.28?-1:0)
    if(a>=0){if(i===10?right:top)b=4;else if(i===10?left:foot)b=1}
    for(let [cx,cy] of knot){let d=Math.hypot((mod((i===10?x:y)-cx+64,128)-64)*1.3,(mod(z-cy+64,128)-64)*.57)
      if(d<5)b=d<2.9?0:d<4?3:1}
    if(i===11&&a>=0&&(t.get(x-4,y)!==a||t.get(x+4,y)!==a)&&y%5===1)b=0
  }
  if(i===12||i===13){
    const h=i===12?64:32,u=mod(x-(i===13?32*Math.floor(y/h):0),64),z=y%h
    b=a<0?0:top?3:foot?0:left?1:right?3:1+(variation>.48?1:0)+(patina>.66?1:0)
    if(i===12&&z<6||i===13&&z<8)b=z===0?3:z<5?2:0
    if(i===13){
      const dx=Math.abs(u%16-7),run=hash(x>>4,y>>5,s)*19
      if(z>=4&&z<7+run&&dx<1+(run+6-z)*.16+fine*2||z>6&&z<14&&mid>.62){c=clay;b=patina>.51?2:1}
    }
    let d=Math.hypot(Math.min(u,64-u)-6,Math.min(z,h-z)-5)
    if(i===13)d=Math.hypot((u%16)-7,z-3)
    if(d<2.4){c=iron;b=d>1.8?0:(i===13?z-3:Math.min(z,h-z)-5)<0?4:2}
  }
  if(i===14){let u=x%8,z=y%32;b=z<5?[3,2,2,1,0][z]:[0,0,0,0,1,2,3,0][u]
    if(z>4&&z<9)b=Math.max(0,b-1)
    if(z===2&&x%32<3)b=3
    if(z>=5&&b>0){if(f(4,16,11)<.38)b--;if(z>24&&mid>.5){c=moss;b=Math.min(2,b)}}
    if(z<4&&mid>.62)b=Math.max(0,b-1)}
  if(i===15&&a>=0){if(patina<.43||f(16,16,7)<.36)c=slate;if((x%32<2||x%32>29)&&(y%32<2||y%32>29))b=0}
  if(i===17){let m=field(x+y,y,16,8,s+3)
    b=a<0?0:top?3:Math.floor(1+2*patina+(m>.66?.7:0));if(left)b--}
  if(i===18&&variation<.77){b=Math.floor(.6+2.9*patina);c=oak}
  if(i===19){
    const l=f(16,2,9)*.5+f(32,8,4)*.5
    if(l>.38){c=W;b=l>.74?3:l>.58?2:1}
    else b=Math.min(b,3)
  }
  img.px(x,y,idx(c,Math.min(4,b)))
 }
 relief(img,i);return {k:name.toLowerCase().replaceAll(' ','-'),a:img}
 })
}

// Compress values for a second plane without interpolation or off-ramp colors.
export function farWall(a){
 const b=new Img(128,128)
 const all=[slate,grey,clay,moss,oak,iron,W,E.bronze,E.glass,E.mist,S]
 const colors=new Map()
 for(const ramp of all)ramp.forEach((c,i)=>colors.set(c,ramp[[0,0,1,2,2,3,3,4][i]]))
 a.d.forEach((c,i)=>b.d[i]=colors.get(c)??D[1])
 return b
}
