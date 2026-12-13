import {reviewSurface} from './review.mjs'
import {Img,hash,rng} from '../px.mjs'
import {Tex,courses,bond,cells,weather} from '../tiles.mjs'
import {ENV,ARMS,ZOMBIE} from '../palette.mjs'
import {idx} from '../env.mjs'
export const ramps={...ARMS,...ZOMBIE,...ENV}
export const seedOf=s=>[...s].reduce((n,c)=>(31*n+c.charCodeAt(0))>>>0,1)
const mod=(x,n)=>((x%n)+n)%n
function noise(x,y,w,h,s){
 const u=Math.floor(x/w),v=Math.floor(y/h),a=mod(x,w)/w,b=mod(y,h)/h
 const q=(i,j)=>hash(mod(u+i,128/w),mod(v+j,128/h),s)
 return (1-b)*((1-a)*q(0,0)+a*q(1,0))+b*((1-a)*q(0,1)+a*q(1,1))
}
export function materials(spec){
 const seed=seedOf(spec.motif),P=spec.profile.split(' ').map(Number)
 return spec.surfaces.split(' ').map((word,i)=>{
 const [kind,material]=word.split('/'),s=seed+941*i,r=rng(s),R=ramps[material]||ramps[spec.stone],A=ramps[spec.edge],D=ENV.deep
 const t=new Tex(128,128),img=new Img(128,128),far=new Img(128,128)
 const widths=(m)=>{let a=[],l=128;while(l>m*1.6){let w=Math.floor(m*(.65+r()*.7));a.push(w);l-=w}return [...a,l]}
 const rows=(hs,m)=>courses(t,hs.map(h=>[h,widths(m),r()*128|0]))
 const rock=(n,k)=>cells(t,n,k,{seed:s,jit:.92,k:n/k,gap:.86})
 switch(kind){
 case 'ashlar':rows([18,22,17,27,23,21],32+P[0]);break
 case 'flags':bond(t,32,32,0);break
 case 'brick':bond(t,8,16);break
 case 'tiles':bond(t,16,16,0);break
 case 'slate':rows(Array.from({length:16},(_,j)=>j%2?11:5),38);break
 case 'moss':case 'rubble':rock(9,12);break
 case 'cobbles':rock(13,15);break
 case 'bark':rock(13,4);break
 case 'shards':rock(6,9);break
 case 'slabs':rows([32,32,32,32],54);break
 case 'boards':case 'staves':courses(t,[[128,widths(16),5]],{jy:0});break
 case 'timber':rows([23,17,22,26,19,21],67);break
 case 'panels':case 'plate':bond(t,64,64,0);break
 case 'scales':case 'roof':bond(t,16,32);break
 case 'render':case 'salt':case 'seep':case 'frost':rows(Array(8).fill(16),31);break
 case 'roots':case 'loam':case 'ore':case 'bedrock':rock(4,5);break
 case 'books':courses(t,Array.from({length:4},()=>[32,widths(7),Math.floor(128*r())]));break
 default:rock(7,8)
 }
 weather(t,s+9,.24,.82)
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){
  let n=(w,h,z=0)=>noise(x,y,w,h,s+z),f=n(32,32),g=n(8,8,1),grain=n(4,2,7),q=.4*f+.35*g+.25*grain
  let X=x,Y=y
  if(kind==='scales'||kind==='roof'){let u=mod(x+16*Math.floor(y/16),32)-16;Y=mod(y+Math.floor(u*u/26),128);X=mod(x+(Math.floor(y/16)-Math.floor((y+Math.floor(u*u/26))/16))*16,128)}
  const id=t.get(X,Y),v=hash(id,13,s),top=t.get(X,Y-1)!==id,base=t.get(X,Y+1)!==id,right=t.get(X+1,Y)!==id,left=t.get(X-1,Y)!==id
  let c=R,l=id<0?0:2+(v<.18?-1:v>.82?1:0)+(top?1:right&&g>.42?1:0)-(base||left?1:0)+(q>.68?1:q<.29?-1:0)
  const u=x%64,z=y%64
  if(material==='marble'||kind==='bedrock'||kind==='ore'){
    let vein=noise(x+y+f*17+g*6,y,16,32,s+3)
    if(id>=0&&vein>.68){l=vein>.76?2:3;if(kind==='ore')c=A}
  }
  switch(kind){
   case 'panels':{let d=Math.min(u,z,63-u,63-z);if(d<10)l=[0,3,2,2,2,1,3,1,0,1][d];else l=1+(n(4,32)>.5?1:0);break}
   case 'plate':{let d=Math.hypot(Math.min(u,64-u)-5,Math.min(z,64-z)-5);if(d<2.6)l=d<1.7?4:0;else if(z<8)l=z===1?3:z<5?2:0;else if(n(4,16)>.72&&q>.51){c=ENV.earth;l=2}break}
   case 'staves':case 'boards':case 'timber':case 'bark':{
    let h=kind==='timber',a=h?y:x,b=h?x:y,dx=mod(a+s,32)-16,dy=mod(b+Math.floor(hash(a>>5,1,s)*128),128)-64,d=Math.hypot(dx,dy*.5)
    const p=noise(a+g*2+Math.sign(dx)*Math.max(0,7-d),b,2,32,s)
    if(id>=0)l=(h?top:right)?3:(h?base:left)?1:d<3?0:Math.floor(1+v*.82+p*1.7)
    if(kind==='staves'&&z<7){c=ENV.iron;l=z===0?3:z===6?0:2}
    break}
   case 'moss':case 'seep':case 'salt':case 'frost':{const wet=.49*q+.51*n(4,16,7)
    if(wet>.57||base&&wet>.51){c=kind==='moss'?ENV.grass:kind==='seep'?ENV.water:kind==='salt'?ENV.stone:ENV.ice;l=wet>.7?3:2}break}
   case 'render':if(q<.635){l=q>.61?1:g>.59?3:2}else c=ENV.earth;break
   case 'loam':case 'roots':l=Math.floor(1+q*2);if(g>.74&&grain>.54){c=ENV.stone;l=2}
    if(kind==='roots'){let k=mod(x+Math.round(5*Math.sin(y*Math.PI/32)+f*12),32);if(k<5){c=ENV.bark;l=[0,1,2,3,1][k]}}break
   case 'water':case 'ice':case 'lava':{let a=.39*f+.44*n(16,2,3)+.17*n(32,4,5);l=a>.72?4:a>.59?3:a>.39?2:1;if(kind==='ice'&&id<0)l=3;if(kind==='lava'&&id>=0&&a<.59){c=ENV.iron;l=1}break}
   case 'books':if(id>=0){c=[R,A,ENV.carpet,ENV.bark,ENV.hall][Math.floor(v*5)];if(y%32<4+Math.floor(v*9))l=0;else if([14,24].includes(y%32)){c=ENV.bronze;l=2}}if(y%32>=28){c=R;l=31-y%32}break
   case 'curtain':{let p=n(8,64)+n(4,32)*.3;l=p>.96?3:p>.69?2:p>.41?1:0;break}
   case 'glass':if(id<0){c=ENV.iron;l=1}else{c=v>.78?A:R;l=1+Math.floor(3*noise(x+y,y,16,64,s))}break
   case 'reeds':l=Math.floor(n(2,32)*3+n(8,64));if(z<4){c=ENV.wood;l=z===0?3:1}break
   case 'grille':l=z%32<5?[3,2,2,1,0][z%32]:[0,0,0,0,1,2,3,0][u%8];if(q<.34)l--;break
   case 'thicket':case 'leaves':{let k=n(8,4,2)*.55+q*.45;l=k>.69?3:k>.54?2:k>.36?1:0;break}
   case 'sand':l=1+Math.floor(2.6*(.35*n(16,4)+q*.65));break
  }
  if(l===3&&grain<.22)l--
  if(kind===spec.focus){
    const d=Math.min(u,z,63-u,63-z),m=Math.hypot(u-32,z-32),dx=Math.abs(u-32)
    switch(spec.revision){
    case 'verdigris-lead':c=v>.95?ENV.bronze:ENV.verdigris;break
    case 'soot-folds':c=ENV.bark;if(g<.36)l--;break
    case 'amber-lancet':c=dx<17&&z>dx+5?ENV.bronze:ENV.hall;l=id<0?0:1+Math.floor(3*q);break
    case 'dusty-folios':case 'parchment':c=[ENV.wood,ZOMBIE.ragB,ENV.hall][Math.floor(hash(y>>3,0,s)*3)];l=y%8===0||u<3?0:y%8===1?3:u<9?1:2;break
    case 'reagent-glass':c=ramps.jade;l=id<0?0:right?3:g>.5?2:1;break
    case 'mineral-line':c=z<42?ENV.stone:ENV.water;l=id<0?0:z===42?3:z>42?1:2;break
    case 'tomb-blocks':c=ramps.ivory;l=z%32<3||mod(x+16*(y>>5),32)<2?0:z%32===3?3:q>.61?2:1;if(l===0)c=D;break
    case 'burial-slabs':c=ZOMBIE.bone;l=z%16<3||mod(x+32*(y>>4),64)<3?0:z%16===3?2:1;if(l===0)c=D;break
    case 'studded-steel':c=ENV.iron;l=(y+Math.round((u%16-8)**2/8))%16<2?0:u%16===8&&z%16===5?4:2;break
    case 'hooked-leaves':if(mod(x+y+Math.round(3*g),16)<2&&q>.5)l=3;break
    case 'cage-mesh':c=ENV.iron;l=(x+y)%16<2||mod(x-y,16)<2?2:0;break
    case 'silver-tarnish':c=ramps.silver;l=id<0?0:g<.35?1:(x+y)%32<4?3:2;break
    case 'cooling-plates':c=id<0?ramps.ember:ENV.iron;l=id<0?3:1+(g>.62);break
    case 'brass-dial':c=ENV.bronze;l=m>28?1:m>26||m>20&&Math.cos(24*Math.atan2(z-32,u-32))>.74?3:2;break
    case 'meridian':c=Math.abs(m-25)<1?ENV.bronze:D;l=id<0?0:2;break
    case 'chipped-courses':if(top&&g<.52)l=0;break
    case 'oxblood-stone':if(!top)c=ENV.hall;break
    case 'upright-ribs':if(u%16<5)l=[0,1,2,3,1][u%16];break
    case 'portcullis':c=ENV.iron;l=u%16<4||z%16<4?u%16<3&&z%16<3?3:2:0;break
    case 'awning-stripes':if(u<17)c=ENV.bark;break
    case 'ember-soot':c=id<0&&g>.6?ramps.ember:ramps.ash;l=id<0?2:1;break
    case 'exposed-lath':if(g>.7&&z%16>7){c=ENV.wood;l=1}break
    case 'boot-scuffs':if(u%32<3&&z%8<2||grain>.85)l=3;break
    case 'bone-soil':if(v<.9)c=ENV.earth;break
    case 'dock-stain':if(z>40+g*9)c=ENV.grass;break
    case 'stitched-hide':c=ENV.earth;l=id<0?0:right&&y%5<3?4:2;break
    case 'cyan-spines':if(y%32===14)c=ENV.glass;break
    case 'gilt-bevel':if(d===6)c=ENV.bronze;break
    case 'wheel-ruts':if(Math.abs(dx-19)<4)l--;break
    case 'gate-brace':if((x+y)%64<7){c=ENV.iron;l=2}break
    case 'bronze-runoff':c=n(4,32)>.62?ENV.grass:ENV.bronze;break
    case 'muddy-gravel':if(dx>17+f*11)c=ENV.earth;break
    case 'gold-border':if(dx>26&&dx<31)c=ENV.bronze;break
    case 'bent-grain':c=ZOMBIE.ragB;l=mod(x+Math.round(7*f),8)<2?3:1;break
    case 'split-oak':if(Math.hypot(dx,(z-32)/2)<6)l=dx<4?0:3;break
    case 'forked-roots':case 'sett-pebbles':if(mod(x+y+Math.round(g*6),32)<3&&f>.38){c=ENV.bark;l=3}else if(g>.72){c=ENV.stone;l=2}break
    case 'twisted-rope':c=u%32<10?ZOMBIE.ragB:ENV.wood;l=u%32<10?(x+y)%6<2?1:3:1;break
    case 'yew-spray':c=ENV.leaf;l=mod(y+dx,8)<3&&g>.32?2:1;break
    case 'charred-thorn':c=grain>.78&&g>.62?ramps.ember:ramps.ash;l=mod(x+y,16)<3?0:2;break
    }
  }
  if(kind==='glass'&&c===ENV.glassG)c=ramps.jade
  if(c===ENV.gold||c===ENV.glassG||c===ENV.verdigris)l=Math.min(2,l)
  if(spec.review){const [near,back]=reviewSurface(spec.review,kind,x,y,l,c,g,grain,id);img.px(x,y,near);far.px(x,y,back);continue}
  img.px(x,y,idx(c,l));far.px(x,y,idx(c,Math.max(0,l-1)))
 }
 return {k:spec.motif+'-'+kind,a:img,far}
 })
}
