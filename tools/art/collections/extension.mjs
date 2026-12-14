// Optional ChatGPT collection additions. All coordinates are native world pixels.
import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {Img,Atlas,hash,rng} from '../px.mjs'
import {ramps as pal,seedOf} from './materials.mjs'
import {idx,box,rivet,chainV,chainS,cloth,skull,bakedFlame,crate,barrel,sack} from '../deco/_craft.mjs'
import {cutPlat,layPlat,chainTile} from '../plats.mjs'
import {lobe,branch,trunk,roots} from '../woods_kit.mjs'
const {deep:D,stone:S,wood:W,iron:I,bronze:B,leaf:L}=pal
// Distinct silhouettes at each of the three depth planes.
const districtStyle={
 oubliette:'pit',undercroft:'stores',armoury:'fort',lab:'still',clock:'dial',foundry:'stack',cinder:'stack',
 chapel:'spire',cloister:'arch',conservatory:'glass',menagerie:'cage',aqueduct:'sluice',ossuary:'vault',
 stacks:'books',library:'books',keep:'fort',spire:'spire',hall:'arch',ramparts:'fort',mirrors:'glass',
 observatory:'dome',magesrise:'dome',wharf:'mast',rookeries:'roost',dukesrow:'spire',barbican:'fort',
 phobos_gate:'fort',tanners:'stores',chainmarket:'mast',barracks:'fort',bellmourn:'spire',boneyards:'vault',
 approach:'fort'
}[process.argv[2]]||'wild'
const all=new Set([0,...Object.values(pal).flat()])
const mod=(x,n)=>(x%n+n)%n
const digest=a=>createHash('sha256').update(a.d).digest('hex')
const read=p=>JSON.parse(fs.readFileSync(p))
const round=Math.round
const [,,id,mode]=process.argv
const final=mode!=='draft'
const spec=read('tools/art/collections/'+id+'.json')
const {motif,family}=spec,seed=seedOf(motif),P=spec.profile.split(' ').map(Number)
const R=final&&id==='boneyards'?S:pal[spec.stone],A=pal[spec.edge],C=pal[spec.cloth]
const wild=family==='wild',works=family==='works',garden=family==='garden'
const base='assets/collections/'+id
const dest=final?base+'/extension/':'work/draft/'+id+'/'
const index=read(base+'/index.json'),baseSet=read(base+'.json')
const atlas=[],frames=[],items=[],proof=[],seen=new Set()
function place(k,a,ox,oy){
 let p=atlas.at(-1)
 if(!p||p.area+a.w*a.h>2400000){
   p=new Atlas(2048);p.area=0;atlas.push(p)
 }
 p.area+=(a.w+1)*(a.h+1)
 p.items.push({name:k,img:a,ox,oy,meta:{}})
}
function emit(group,name,a,at='floor',meta={}){
 const key=motif+'-'+name
 const sig=digest(a)
 assert(!seen.has(sig),key);seen.add(sig)
 assert(a.bounds()&&a.d.every(c=>all.has(c)&&(!c||c>>>24===255)),key)
 const ox=at.startsWith('repeat')?0:a.w>>1,oy=at==='ceiling'||at.startsWith('repeat')?0:at==='wall'?a.h>>1:a.h
 if(group!=='ledge')place(key,a,ox,oy)
 items.push({group,key,at,w:a.w,h:a.h,...meta})
 proof.push({group,key,a,sig})
}
function tight(a){const q=a.bounds();return a.crop(q.x,q.y,q.w,q.h)}
function seal(a,x,y,n=1,r=A,v=3){
 spec.shape.forEach((row,j)=>{for(let i=0;i<9;i++)if(parseInt(row,16)&256>>i){
   a.rect(x+(i-4)*n,y+(j-4)*n,n,n,idx(r,v-(j>5?1:0)))
 }})
}
function ring(a,x,y,r,t,c=B,b=3){
 a.ellipse(x,y,r,r,(u,v,p,q)=>p*p+q*q>=(1-t/r)**2?idx(c,b+(p-q>.6?1:p-q<-.6?-1:0)):0)
}
function beam(a,x,y,u,v,c=W,w=4){
 for(let k=0;k<w;k++)a.line(x,y+k,u,v+k,idx(c,k===0?3:k===w-1?0:2))
}
function dim(a,level){
 if(final&&['keep','chainmarket'].includes(id))level=Math.floor(level*.85)
 const lookup=new Map([[0,0]])
 for(const r of Object.values(pal))if(Array.isArray(r))for(let i=0;i<r.length;i++){
   const c=r[i],val=b=>((b&255)*2+(b>>8&255)*7+(b>>16&255))/10
   let j=i
   while(j&&val(r[j])>level)j--
   lookup.set(c,val(r[j])>level?D[1]:r[j])
 }
 a.d=a.d.map(c=>lookup.get(c)??D[1])
}
function pointed(a,x,y,w,h,r=R){
 for(let i=-w;i<=w;i++){
   const v=round(w-Math.sqrt(3*w*w-(Math.abs(i)+w)**2*.75))
   const top=Math.max(0,v+round(w*.5))
   a.rect(x+i,y+top,1,h-top,D[0])
   a.rect(x+i,y+top,1,5,idx(r,i%7===0?1:3))
 }
 for(const u of [x-w,x+w-4])box(a,u,y+round(w*1.5),5,h-round(w*1.5),r,2)
}
function roof(a,x,y,w,h,r=C){
 for(let k=0;k<h;k++){
   let t=round((h-k)*w/(2*h))
   if(family==='city')t=Math.floor(t/3)*3
   if(works)t=t>>1
   a.rect(x+t,y+k,w-2*t,1,idx(r,k%5===0?3:k%5===4?0:1+((k>>3)%2)))
 }
 box(a,x-2,y+h,w+4,5,W,2)
}
function pillar(a,x,y,h,w,r=R,j=0){
 box(a,x,y,w,h,r,2)
 for(let v=6;v<h-8;v+=11+P[j%8])a.rect(x,y+v,w,1,idx(r,0))
 for(let u of [0,h-7])box(a,x-3,y+u,w+6,7,r,2)
 for(let u of [8,h-11])box(a,x-1,y+u,w+2,3,A,1)
}
function plant(a,x,y,h,j){
 const z=y-h,bare=['woods4','woods6','woods_crypt'].includes(id)
 if(final&&id==='woods2'){
   trunk(a,x,z+11,y,15,{seed:seed+j})
   roots(a,x,y-2,34,{seed:j})
   for(let d of [-1,1]){
    branch(a,[[x,z+49],[x+d*29,z+21],[x+d*48,z+9]],12,3)
    lobe(a,x+d*32,z+14,36,22,j+seed+d,{R:L,b:1})
   }
   lobe(a,x,z,31,19,seed+j,{R:L,b:2});return
 }
 if(final&&bare){
   const n=id==='woods6'?3:1
   for(let u=0;u<n;u++){
     const l=x+u*12,t=z+P[u]*4
     branch(a,[[l,y],[l-10,t+36],[l+6,t-11]],id==='woods4'?18:9,2,{R:W})
     for(let d of [-1,1]){
       const w=id==='woods4'?44:id==='woods6'?17:28
       branch(a,[[l-9,t+37],[l+d*w,t+15],[l+d*(w+6),t-6]],6,2,{R:id==='woods6'?pal.ash:W})
       if(id==='woods_crypt')lobe(a,l+d*w,t+4,15,11,seed+j+d,{R:A,b:1})
     }
   }return
 }
 trunk(a,x,z+7,y,Math.max(4,h>>4),{seed:seed+j,style:id==='woods5'?'birch':'oak'})
 for(let k=0;k<5;k++){
  const u=x+(k%2?1:-1)*(8+P[(j+k)%8]*3),v=z+Math.floor(h*k*.12)
  branch(a,[[x,Math.min(y-2,v+23)],[u,v+4],[u+4,v-5]],5,1)
  if(final&&id==='woods5')for(let q=0;q<3;q++)lobe(a,u,v+8*q,10+6*q,7,seed+k+q,{R:L,b:1})
  if(!bare){
    if(id==='woods3')for(let t=-8;t<=8;t+=4)a.rect(u+t,v,2,Math.min(y-v,22+P[(k+j)%8]*4+(final?round(14*hash(t,k,j)):0)),L[1])
    lobe(a,u,v,id==='woods2'?28:14,9+P[k],seed+j+k,{R:garden?L:A,b:1})
  }
 }
}
// Local architectural fittings. Centre is (x,y), nominal clearance 64 x 72.
function fitting(a,x,y,j){
 const b=(u,v,w,h,r=I,t=2)=>box(a,x+u,y+v,w,h,r,t)
 const line=(u,v,s,t,r=W,w=3)=>beam(a,x+u,y+v,x+s,y+t,r,w)
 const chain=(u,v,t)=>chainV(a,x+u,y+v,y+t)
 const disc=(u,v,q,r=B)=>ring(a,x+u,y+v,q,3,r)
 const slats=(n,h)=>{for(let k=-n;k<=n;k++)b(k*6-1,-26,3,h);b(-n*6-3,-26,n*12+7,4);b(-n*6-3,h-31,n*12+7,4)}
 const spokes=(n,q,r)=>{for(let k=0;k<n;k++)line(0,0,round(q*Math.cos(k*6.283/n)),round(q*Math.sin(k*6.283/n)),r,2);disc(0,0,q,r);disc(0,0,5,r)}
 if(final){
   if(['oubliette','chapel','bellmourn','wharf','chainmarket','tanners','foundry'].includes(id))b(-31,-37,62,6,W)
   if(id==='undercroft'){b(-30,-2,60,4,W);for(let u of [-28,28])line(u,15,u/2,1)}
   if(id==='lab'){b(-24,28,48,6,I);b(-23,-28,4,58,I);b(-22,-18,24,4,B);line(0,-28,19,-21,B);b(18,-21,3,19,B)}
   if(id==='cloister'){b(-22,-23,44,47,D);b(-24,23,48,6,R)}
   if(id==='conservatory')for(let d of [-1,1])line(26*d,-30,-26*d,28,pal.verdigris)
   if(id==='aqueduct'){b(-28,25,56,10,S);b(-24,25,48,3,pal.water,3)}
   if(id==='hall'){b(-24,-33,48,6,B);for(let d of [-22,22])chain(d,-39,-29)}
   if(id==='spire'){line(0,-38,0,32,I,5);b(-2,-40,5,72,A)}
   if(id==='menagerie'){a.ellipse(x,y-23,25,11,(u,v,p,q)=>p*p+q*q>.64?I[3]:0);b(-29,27,59,8,I)}
   if(id==='tanners')for(let d of [-1,1]){b(28*d,-29,3,61,W);line(28*d,26,16*d,20,B,2)}
   if(id==='boneyards')for(let u of [-22,14]){b(u,-10+u%6,11,31,R);b(u-1,-11+u%6,13,4,S)}
   if(id==='dukesrow'){b(-30,28,60,6,B);for(let u=-27;u<=27;u+=9)b(u,13,3,15,I);b(-30,12,60,4,B)}
   if(id==='observatory'){for(let d of [-1,1])line(0,30,23*d,13,B,4);b(-13,29,26,4,B)}
   if(id==='mirrors'){for(let u of [-23,16])b(u,24,8,9,B);if(j%2)line(-14,22,17,-18,pal.silver,2)}
   if(id==='clock'){disc(18,18,11,B);b(15,15,6,6,I)}
   if(id==='wharf')chain(0,-32,-9)
   if(id==='phobos_gate'){a.ellipse(x,y-23,15,7,A[3]);a.ellipse(x,y-23,4,6,D[0])}
   if(id==='barracks'){
     for(let d of [-14,14]){
      cloth(a,x+d-12,y-26,24,50,C,2,{bottom:'swallow'})
      for(let q of [-10,10])for(let v of [-11,-2])line(d+q,v,d,v+6,S)
     }
     b(-30,-30,60,5,W);return
   }
   if(id==='foundry'){
     b(-26,-24,52,56,I);pointed(a,x,y-21,21,49,I)
     for(let u=-15;u<=15;u+=4)b(u,5+(u*u%11),4,16,pal.ember)
     for(let u=-16;u<=16;u+=8)b(u,-5,3,34,I)
     return
   }
   if(id==='magesrise'){
    for(let d of [-1,1])a.poly([[x,y-30],[x+18*d,y-4],[x,y+27]],idx(A,d>0?3:1))
    line(0,-29,0,26,B,1);b(-14,26,28,5,B);return
   }
 }
 switch(id){
 case 'oubliette':for(let u of [-16,16]){chain(u,-34,6);disc(u,12,9,I);b(u-5,2,10,5,B)}break
 case 'cloister':for(let [u,v] of [[0,-11],[-11,7],[11,7]])disc(u,v,12,R);b(-3,16,7,18,R);break
 case 'undercroft':for(let u of [-14,14])barrel(a,x+u,y+32,26,32);barrel(a,x,y,24,30);break
 case 'chapel':case 'bellmourn':{
   const n=id==='chapel'?1:3
   for(let k=0;k<n;k++){let u=(k-1)*18*(n===1?0:1),q=n===1?19:8,v=k%2?12:0
    chain(u,-34,v-12);for(let t=0;t<20;t++){let w=round(q*(.45+.55*(t/19)**3));b(u-w,v-12+t,w*2,2,B,t%7?2:3)}b(u-q-1,v+8,q*2+2,4,B);disc(u,v+14,4,B)
   }break}
 case 'stacks':case 'library':
   for(let v of [-12,10,32]){b(-29,v,58,4,W);for(let u=-25;u<24;u+=6){let h=10+Math.floor(hash(u,v,j)*9);b(u,v-h,5,h,[C,A,W][mod(u+v,3)]);b(u,v-5,5,2,B)}}
   if(final&&id==='library'){
     for(let d of [-1,1])a.poly([[x,y+6],[x+21*d,y],[x+21*d,y+14],[x,y+19]],idx(pal.ragB,d>0?3:2))
     b(-24,19,48,5,W)
   }
   if(id==='library'||final&&j%2)for(let u of [-25,-12])line(u,32,u+12,-32,W)
   break
 case 'lab':b(-5,-29,10,27,pal.glassG);a.ellipse(x,y+10,18,19,(u,v,p,q)=>p*p+q*q>.72?A[2]:q>-.2?pal.jade[2]:D[0]);b(-10,-32,20,5,B);break
 case 'aqueduct':case 'wharf':if(id==='aqueduct'){b(-24,-32,48,18,R);for(let k=-16;k<17;k++)a.rect(x+k,y-17,1,51,idx(pal.water,1+mod(k*k+j,3)))}else{chain(0,-32,-12);disc(0,-10,7);b(-2,-4,5,33);b(-15,0,31,4);for(let u of [-22,22])line(0,27,u,12,I,5)}break
 case 'ossuary':case 'boneyards':for(let k=0;k<(id==='ossuary'?3:1);k++){b(-26,29-19*k,52,4,final?S:R,final?3:2);for(let u=-20;u<20;u+=15)skull(a,x+u,y+16-19*k)}if(id==='boneyards'){b(-4,-28,8,42,R);b(-16,-18,32,7,R)}break
 case 'armoury':case 'barracks':for(let k=0;k<32;k++){let w=20-Math.max(0,k-14);a.rect(x-w,y+k-18,w*2,1,idx(C,k%8?2:3))}for(let u of [-19,19])line(u,-18,0,18,A);if(final){b(-21,-22,42,6,I);disc(0,-3,7,B)}seal(a,x,y-9);if(id==='barracks')for(let d of [-9,9])line(d,1,0,7,A);break
 case 'conservatory':for(let u of [-21,0,21]){line(0,29,u,-18,L);a.ellipse(x+u,y-18,7,12,idx(A,2))}b(-17,17,35,16,R);break
 case 'menagerie':slats(4,58);b(-9,1,19,15,W);seal(a,x,y+7);break
 case 'mirrors':case 'magesrise':a.ellipse(x,y,21,29,(u,v,p,q)=>idx(A,p*p+q*q>.81?3:Math.abs(p+q)<.12?2:1));if(id==='magesrise')for(let u of [-15,15])for(let v of [-20,20])line(u,0,0,v,B);else for(let u of [-18,18])b(u,-27,4,56,B);break
 case 'foundry':case 'clock':spokes(id==='clock'?12:6,22,A);if(id==='clock'){for(let k=0;k<12;k++)b(round(23*Math.cos(k*.524))-3,round(23*Math.sin(k*.524))-3,6,6,B)}else for(let u of [-24,24])chain(u,-32,20);break
 case 'observatory':spokes(8,25,B);a.ellipse(x,y,12,25,(u,v,p,q)=>p*p+q*q>.75?A[3]:0);line(-24,16,23,-18,B,6);break
 case 'ramparts':case 'barbican':case 'phobos_gate':if(id!=='ramparts')slats(id==='barbican'?3:4,id==='barbican'?38:58);for(let u=-26;u<=20;u+=14)b(u,-31,9,11,R);b(-28,-22,56,7,R);if(id==='phobos_gate')b(-3,-13,6,44,B);break
 case 'keep':case 'dukesrow':case 'hall':cloth(a,x-19,y-29,38,55,C,2,{bottom:id==='keep'?'swallow':'point'});b(-24,-33,48,5,B);if(id==='hall')spokes(12,18,B);else seal(a,x,y-9,3);break
 case 'spire':disc(0,-4,21,A);for(let u of [-22,22]){chain(u,-31,20);b(u-2,19,5,10,B)}break
 case 'chainmarket':case 'tanners':b(-29,-30,58,5,W);if(id==='tanners'){for(let k=0;k<46;k++){let w=round(20-9*Math.sin(Math.PI*k/46));a.rect(x-w,y-22+k,2*w,1,idx(C,k%6?2:3))}for(let u of [-18,18])chain(u,-28,-20)}else{chain(0,-25,-6);b(-25,-7,50,4,B);for(let u of [-17,17]){for(let d of [-8,8])line(u,-4,u+d,15,I,1);b(u-10,15,21,4,B)}}break
 case 'cinder':b(-25,-16,50,50,I);pointed(a,x,y-11,17,42,I);for(let k=-12;k<13;k+=3)b(k,21+k%5,3,7,A);break
 case 'rookeries':case 'road':b(-27,13,54,6,W);for(let u of (id==='road'?[0]:[-16,12])){a.ellipse(x+u,y+3,8,10,D[1]);a.ellipse(x+u+5,y-6,5,5,D[1]);b(u+8,-7,6,3,B);line(u-3,6,u-14,15,D)}break
 case 'approach':for(let u of [-18,0,18]){let t=u?-9:-24;b(u-6,t,13,32-t,R);roof(a,x+u-8,y+t-11,16,11)}break
 case 'woods1':for(let u=-24;u<=24;u+=6){line(0,32,u,-13,pal.grass,2);for(let k=0;k<6;k++)b(u+k%2*3-2,-27+k*3,3,4,B)}break
 case 'woods2':for(let k=0;k<4;k++){b(-25+4*k,22-12*k,50-8*k,12,W);disc(-19+4*k,28-12*k,6,W)}break
 case 'woods3':for(let u=-25;u<=25;u+=5){line(u,29,u+4,-8-P[mod(u,8)]*2,L);b(u+2,-16-P[mod(u,8)]*2,5,11,W)}break
 case 'woods4':b(-25,-31,8,64,W);b(-28,-33,55,6,W);line(-20,-6,1,-29);chain(12,-28,0);disc(12,9,11,W);break
 case 'woods5':case 'woods6':plant(a,x,y+32,47,j);if(id==='woods6')for(let u of [-15,15])line(0,28,u,-11,W);break
 case 'woods_sett':case 'woods_crypt':pointed(a,x,y-17,25,50,R);if(id==='woods_crypt')skull(a,x-6,y-12);else roots(a,x-20,y+31,18,{seed:j});break
 default:throw Error(id)
 }
}
// Render three periods and retain the middle one, including overhanging branches.
const stripTypes='skyline underpass ridge colonnade upperworks spans clerestory rampart orchard overhang procession skyline-ruin'.split(' ')
function strip(i){
 const k=i%12,z=i/12|0,H=[160,192,224][z],a=new Img(2048,H)
 const pitch=(final?[64,128,i%2?256:128]:[64,128,128])[z],r=hash(i,0,seed)
 const wall=[1,3,6,10].includes(k)&&!wild
 const ceiling=k===9
 for(let pass=-1;pass<=2;pass++){
  const q=rng(seed+371*i)
  for(let n=0;n<512/pitch;n++){
   const x=512+pass*512+pitch*n,m=x+(pitch>>1)
   const local=P[(i+n)%8],h=46+round(q()*48)+local*4+z*19
   const y=H-h,w=pitch-6
   const masonry=(x,y,w,h,r=R)=>{
    a.rect(x,y,w,h,idx(r,1))
    for(let v=0;v<h;v+=11)for(let u=-((v/11)%2)*11;u<w;u+=22){
     const l=Math.max(u,0),width=Math.min(w,u+22)-l
     if(width>1)box(a,x+l,y+v,width,Math.min(11,h-v),r,hash(u,v,n+seed)>.66?2:1)
    }
   }
   if(wall)masonry(x,0,pitch,H)
   if(final&&!ceiling){
     const axis=x+Math.floor(pitch*.28),v=H-50-local*8
     if(wild){
       if(z===1||k===4){
         for(let t=0;t<pitch;t++){
           const h0=round((20+local*6)*Math.sin(t*Math.PI/pitch)**2)+33
           a.rect(x+t,H-h0,1,h0,D[1])
         }
       }
       if(z===2&&k%2===0)for(let u of [x+29,x+94])plant(a,u,H-3,110+P[(n+u)%8]*9,mod(u,512)+i)
     }else if(!wall&&(z===1||k===4||k===11)){
       const top=40+P[(n+i)%8]*6
       masonry(axis-19,top,38,H-top)
       if(['dome','glass'].includes(districtStyle)){
         a.ellipse(axis,top,22,23,(u,v,p,q)=>q<=0?idx(C,p*p+q*q>.75?3:1):0)
         box(a,axis-24,top,48,6,B,2)
       }else if(['stack','still'].includes(districtStyle)){
         for(let l of [axis-15,axis+4]){box(a,l,top-36,11,39,I,1);box(a,l-3,top-36,17,5,B,2)}
       }else if(districtStyle==='fort'){
         for(let t=-20;t<20;t+=16)box(a,axis+t,top-9,9,12,R,2)
       }else roof(a,axis-21,top-33,42,33)
       for(let y0=top+8;y0<H-10;y0+=17)for(let t of [-10,5])a.rect(axis+t,y0,5,10,D[0])
     }
   }
   if(final&&wild&&k===11){
      for(let u=0;u<pitch;u+=32){
        const v=24+P[(n+u/32)%8]*8
        pillar(a,x+u,H-v,v,19,S,n)
        if(u===0)plant(a,x+u,H-1,h,n)
      }
   }else if(wild&&k!==9){
    if([0,2,4,8,11].includes(k)){
     plant(a,m,H-4,Math.min(H-22,h),n+i)
     if(z||k===8)plant(a,x+14,H-1,round(h*.63),n+4)
    }
    if(k===2||k===7||k===11){
     for(let u=0;u<pitch;u++){
      let t=round(19+(k===2?61:27)*(1-Math.cos(u*Math.PI*2/pitch))*.5*(final?.45+local*.08:1))
      if(final)t+=round(7*Math.sin(2*Math.PI*u/pitch*3)+6*hash(u>>2,n,i))
      a.rect(x+u,H-t,1,t,idx(final&&id==='woods6'?pal.ash:R,1+Math.floor(hash(u>>3,n,seed)*2)))
      a.rect(x+u,H-t,1,3,final&&id==='woods6'?pal.ash[2]:L[2])
     }
    }
    if([1,3,5,6,7,10].includes(k)){
     for(let u of [x+3,x+pitch-9])pillar(a,u,y+17,h-17,7,k===6?S:W,n)
     if(k===3||k===6)roof(a,x,y-4,pitch,24)
     else {if(final&&id!=='road')branch(a,[[x,y+13],[m,y+20],[x+pitch,y+13]],9,5,{R:W})
     else box(a,x,y+13,pitch,8,W,2);chainS(a,x,y+16,x+pitch,y+16,I,17)}
     if(k===5||k===7)for(let u=0;u<pitch;u+=12)box(a,x+u,H-31,5,31,W,1)
     if(final&&k===10){box(a,m-31,H-7,62,7,W,2);box(a,m-3,H-76,6,74,W,1)}
     if(k===10||k===6)fitting(a,m,H-35,i+n)
     else plant(a,x+8,H-4,h-12,n+i)
    }
   }else switch(k){
   case 0:case 4:case 11:{
    const t=works?12:Math.min(y-3,12+local*3)
    masonry(x+3,y,w,h)
    if(final)crest(a,m,y,w,n)
    if(k===0||k===11&&n%2)roof(a,x+1,y-t,w+4,t)
    else{box(a,x,y,pitch,6,I,2);for(let u=3;u<w;u+=17)box(a,x+u,y-10,10,12,R,2)}
    if(works||k===4){box(a,m-7,y-t,14,t+10,I,2);box(a,m-10,y-t,20,6,B,1)}
    for(let v=y+11;v<H-14;v+=26)for(let u=12;u<w-4;u+=18){
      a.rect(x+u,v,7,15,D[0])
      if(hash(u,v,i)>.6)a.rect(x+u+2,v+2,3,12,idx(C,2))
    }
    if(k===11)chainS(a,m,y+5,x+pitch,H-21,I,8)
    break}
   case 2:case 8:
    if(final&&!garden&&family!=='city'){
      if(k===2){
       pillar(a,m-10,y,h,21,R,n)
       box(a,m-17,y,35,10,R,2)
       if(n%2===0){chainS(a,m,y+5,x+pitch,H-45,I,18);box(a,x+pitch-4,H-50,9,50,I,2)}
       if(works)for(let v=y+20;v<H-42;v+=23)box(a,m-14,v,28,6,B,2)
      }else{
       box(a,m-5,H-104,10,104,W,2)
       box(a,m-31,H-104,62,7,R,2)
       fitting(a,m,H-64,i+n);box(a,m-30,H-33,60,6,R,2)
      }
    }else plant(a,m,H-4,Math.min(H-23,h),i+n);if(k===2)masonry(x,H-42,pitch,42);else{pillar(a,x,H-52,52,9);chainS(a,x,H-48,x+pitch,H-48,I,21)}break
   case 1:case 3:case 6:case 10:{
    let v=12+z*7,rad=Math.min(43,(pitch>>1)-9)
    if(final&&z&&n%3===1&&k!==6){
      for(let q=0;q<3;q++)pointed(a,m+(q-1)*32,v+26,13,H-v-38)
      box(a,m-48,v+12,96,9,R,2)
      seal(a,m,v+16,1,A,2)
    }else pointed(a,m,v,rad,H-v-12)
    pillar(a,x-5,0,H,10,R,n)
    if(k===1){for(let u=-rad+7;u<rad;u+=9)box(a,m+u,H-68,4,59,I,2);box(a,m-rad,H-54,rad*2,5,I,2)}
    if(k===10){cloth(a,m-19,9,38,48,C,2,{bottom:"point"});seal(a,m,28,2)}
    if(k===3||k===10){box(a,m-3,H-104,6,79,W,2);if(final){
      box(a,m-29,H-104,58,7,W,2)
      for(let d of [-1,1])beam(a,m+d*23,H-99,m+d*7,H-83,W)
      if(z===2)for(let d of [-1,1]){pillar(a,m+d*50-5,18,H-18,10,R,n);chainS(a,m-50,42,m+50,42,I,27)}
    }
    fitting(a,m,H-65,i+n);box(a,m-rad,H-32,2*rad,6,R,2)}
    if(k===6){let cy=H>>1;ring(a,m,cy,rad-3,4,A);for(let t=0;t<8;t++)a.line(m,cy,m+round((rad-5)*Math.cos(t*.785)),cy+round((rad-5)*Math.sin(t*.785)),idx(A,2));seal(a,m,cy,2)}
    box(a,x,H-12,pitch,12,R,1)
    break}
   case 5:case 7:{const t=H-(k===5?72:42)-z*18
    pillar(a,x-6,t,H-t,13,R,n);box(a,x,t,pitch,11,R,2)
    if(final&&id==='ramparts'){box(a,x-10,t+9,21,9,R,2);box(a,x-8,t+17,17,8,R,2)}
    if(k===5){beam(a,x,t+31,m,t+9);beam(a,m,t+9,x+pitch,t+31);chainS(a,x,t-22,x+pitch,t-22,I,16);box(a,x-2,t-25,5,26,I,2)}
    else for(let u=0;u<pitch;u+=16)if(!final||hash(u,n,seed)>.25)box(a,x+u,t-14,10,15,R,2)
    if(final&&z){box(a,m-6,t-35,13,H-t+35,R,2);box(a,m-9,t-35,19,5,B,2);if(z===2)cloth(a,m-11,t-31,22,42,C,2,{bottom:'point'})}
    break}
   case 9:box(a,x,0,pitch,13,W,2);chainS(a,x,8,x+pitch,8,I,22+local*4)
    if(final&&id==='woods6'){
      for(let u=0;u<pitch;u+=23)branch(a,[[x+u,3],[x+u+9,23],[x+u+3,25+P[u%8]*8]],7,1,{R:pal.ash})
    }else if(wild||garden)for(let u=0;u<pitch;u+=11){let v=13+round(q()*h*.45);a.rect(x+u,4,2,v,L[1]);lobe(a,x+u,v,10,13,i+u,{R:L,b:1})}
    else{chainV(a,m,8,56+local*4,I);if(final){box(a,m-17,52+local*4,34,5,W,2);rivet(a,m-1,53+local*4,B)}cloth(a,m-13,53+local*4,26,44,C,1,{bottom:'point'});seal(a,m,62+local*4)}
   }
   if(final){
    // Local attachment and wear pass.
    if(!ceiling){
      for(let t=0;t<pitch;t+=4){
       const v=2+round(q()*5)
       a.rect(x+t,H-v,4,v,idx(wild?L:R,q()>.5?1:2))
      }
    }else box(a,x-6,4,12,10,I,2)
    if(!ceiling&&id==='road'&&k%3===0){
     for(let u=0;u<pitch;u+=13)if(hash(u,n,i)>.25)box(a,x+u,H-29,5,29,W,2)
     box(a,x,H-21,pitch,5,W,2)
     if(n%2===0){box(a,m-4,H-76,8,76,W,2);fitting(a,m,H-88,i)}
    }
    if(!ceiling&&id==='woods1')for(let u=0;u<pitch;u+=8)if(hash(u,n,i)>.35){
      const v=H-12-P[(u+n)%8]*2
      a.line(x+u,H-1,x+u+3,v,L[2]);a.rect(x+u+2,v-5,3,8,B[2])
    }
    if(!ceiling&&z===2&&k!==7){
      const t=H-14-P[(n+3)%8]*2
      if(wild){
        for(let u=0;u<pitch;u+=13)lobe(a,x+u,H-4,12,4+P[(n+u)%8],seed+u,{R:id==='woods6'?pal.ash:L,b:1})
      }else{
        box(a,x,t,pitch,6,W,2)
        for(let u=0;u<pitch;u+=16)box(a,x+u,t+5,5,H-t-5,I,2)
      }
    }
    if(wall)for(let v=16;v<H-12;v+=33)box(a,x-7,v,14,4,B,2)
   }
  }
 }
 const out=a.crop(512,0,512,H)
 assert(digest(out)===digest(a.crop(1024,0,512,H)),"nonperiodic strip "+i)
 if(final&&id==='woods3'&&!ceiling)for(let x=0;x<512;x++)for(let y=H-13;y<H;y++)out.px(x,y,idx(pal.water,1+Math.floor(hash(x>>3,y,i)*3)))
 dim(out,final?[43,55,71][z]:86)
 return out
}
function crest(a,m,y,w,j){
 const hi=Math.max(4,y-36)
 switch(id){
 case 'foundry':case 'cinder':case 'lab':
   for(let d of [-1,1]){
    const t=Math.max(4,y-(d===1?33:51))
    box(a,m+d*17-6,t,12,y-t+3,I,1);box(a,m+d*17-8,t,16,6,B,1)
    for(let u=0;u<4;u++)a.rect(m+d*17-4+u*2,t+5,1,4+P[u],D[0])
   }break
 case 'bellmourn':case 'chapel':case 'spire':case 'magesrise':
   box(a,m-11,hi,22,y-hi,R,2);roof(a,m-14,Math.max(0,hi-22),28,Math.min(22,hi),C)
   a.rect(m-4,hi+6,8,16,D[0]);if(id==='bellmourn')ring(a,m,hi+13,5,2,B)
   break
 case 'approach':case 'barbican':case 'phobos_gate':case 'ramparts':
   for(let d of [-1,1]){const x=m+d*((w>>1)-10),t=Math.min(y-1,hi+P[(j+2)%8]);pillar(a,x-9,t,y-t+10,18,R,j);box(a,x-13,t,26,6,R,2)}
   break
 case 'wharf':case 'chainmarket':
   box(a,m-3,hi,6,y-hi+11,W,2);beam(a,m,hi,m+(w>>1),y,W)
   chainS(a,m-(w>>1),y,m,hi+3,I,7);break
 case 'rookeries':
   roof(a,m-21,hi,33,18,C);box(a,m-17,hi+18,24,Math.max(2,y-hi-15),W,2)
   a.ellipse(m-6,hi,6,7,I[2]);a.ellipse(m-1,hi-6,4,4,I[3]);break
 case 'observatory':
   a.ellipse(m,hi+18,26,20,(x,v,p,q)=>q<=0?idx(B,Math.abs(p)<.1?0:2):0)
   box(a,m-26,hi+17,52,Math.max(6,y-hi-16),R,1);break
 }
}
function landmark(j){
 const a=new Img(360,320),x=180,bottom=310,t=64+P[j]*4
 if(final&&wild){
   // Woodland landmarks grow out of the terrain instead of castle towers.
   const h=108+P[j]*10
   if(j===0||j===3)for(let u of [85,260])plant(a,u,310,h+34,u)
   if(j===1)for(let k=0;k<6;k++)plant(a,63+k*45,310,h+P[k]*8,k)
   if(j===2||j===4){
     for(let k=-126;k<=126;k++){
       const v=round(Math.sqrt(126*126-k*k)*(j===2?.83:1.25))
       a.rect(180+k,310-v,1,v,idx(R,1+Math.floor(hash(k>>3,j,seed)*2)))
       a.rect(180+k,310-v,1,6,idx(id==='woods6'?pal.ash:L,2))
     }
     pointed(a,180,224,37,86,W)
     if(id==='woods_sett')for(let d of [-1,1])roots(a,180+d*38,309,36,{seed:j+d,R:W})
     if(id==='woods_crypt'){box(a,126,217,108,14,S,3);box(a,173,238,14,60,I,1)}
     if(id==='woods4')beam(a,162,280,194,245,W)
     if(j===4){pillar(a,167,85,80,26,S,4);seal(a,180,109,2)}
   }
   if(j===0||j===1||j===3){
     for(let u of [115,232])pillar(a,u,190,120,14,W,j)
     if(j===3)roof(a,97,118,166,71)
     else {box(a,107,186,148,10,W,2);chainS(a,118,191,238,191,I,26)}
     for(let d of [-1,1])beam(a,180+58*d,225,180+25*d,194)
   }
   if(j===0||j===4)for(let u of [56,272]){pillar(a,u,244,66,22,S,j);seal(a,u+11,261,1)}
   fitting(a,180,275,j)
   for(let k=0;k<20;k++)lobe(a,45+k*14,309,13,5+P[k%8],seed+k,{R:id==='woods6'?pal.ash:L,b:1})
   a.outline(D[0]);dim(a,72);return tight(a)
 }
 const n=[1,2,3,2,1][j],w=[130,109,84,93,166][j]
 for(let k=0;k<n;k++){
   let m=x+round((k-(n-1)/2)*w),u=m-(w>>1),y=t+(j===1?k*45:j===2&&k!==1?54:0)
   if(wild||garden)plant(a,u,310,300-y,k+j)
   if(final&&['glass','dome'].includes(districtStyle)){
     const radius=w>>1
     a.ellipse(m,y,radius,45,(x,v,p,q)=>q<=0?idx(A,p*p+q*q>.84?3:Math.abs((x-m)%12)<2?0:1):0)
     box(a,m-4,y-54,8,12,B,2)
   }else if(final&&['stack','still','stores','mast','roost'].includes(districtStyle)){
     for(let q of [-24,18]){
      box(a,m+q,y-35,10,38,I,2);box(a,m+q-3,y-38,16,7,B,2)
     }
     if(['roost','mast'].includes(districtStyle))chainS(a,m-20,y-35,m+23,y-35,I,17)
     box(a,u,y-9,w,10,W,2)
   }else if(j===0||j===2||j===4)roof(a,u-4,y-43,w+8,42)
   else{box(a,u,y-10,w,11,R,2);for(let q=2;q<w;q+=19)box(a,u+q,y-24,12,16,R,2)}
   if(final){
     crest(a,m,y-4,w,k)
     if(id==='barbican'){
       for(let u=17;u<w-13;u+=9)box(a,m-(w>>1)+u,y+4,4,84,I,2)
       box(a,m-(w>>1)+13,y+72,w-26,7,I,2)
     }
     if(id==='chainmarket'||id==='barracks')roof(a,m-(w>>1),y+17,w,21)
   }
   if(j===4){ring(a,m,y+39,36,5,B);seal(a,m,y+39,4);box(a,u,y+76,w,10,R,2)}
   for(let q of [u,u+w-13])pillar(a,q,y,bottom-y,14,R,j)
   if(j!==4)pointed(a,m,y+6,Math.min(44,(w>>1)-13),bottom-y-6,R)
   if(j===3)for(let v=0;v<3;v++)box(a,u+12,y+34+v*32,w-24,6,I,1)
   const cy=j===4?y+125:j===1?y+81:bottom-74
   if(final){
     box(a,m-32,cy-40,64,8,W,2)
     for(let d of [-1,1])beam(a,m+d*29,cy-38,m+d*12,cy-24,I)
     if(works||districtStyle==='pit')for(let v of [u+17,u+w-21])chainV(a,v,y,cy+32,I)
     if(family==='royal')cloth(a,m-28,cy-37,56,76,C,1,{bottom:'point'})
   }
   box(a,m-3,cy-41,7,79,W,2);fitting(a,m,cy,j+k)
   box(a,u+8,cy+32,w-16,10,R,2)
   if(final){
     for(let d of [-1,1])beam(a,m+d*19,cy+41,m+d*((w>>1)-10),Math.min(307,cy+62),W,5)
     box(a,u,y-4,w,8,R,2)
     for(let l of [u+2,u+w-11])rivet(a,l,y-1,B,2)
   }
 }
 if(final&&id==='hall')roof(a,180-(w*n>>1),t-49,w*n,47)
 if(j===0||j===4)for(let d of [-1,1]){
   const l=x+d*((w>>1)+27)
   pillar(a,l-11,t+48,262-t,22,R,j);roof(a,l-14,t+9,28,39)
   chainS(a,Math.min(l,x+d*40),t+68,Math.max(l,x+d*40),t+68,I,20)
 }
 box(a,x-(n*w>>1)-42,308,w*n+84,10,R,2)
 a.outline(D[0]);dim(a,final?76:104)
 return tight(a)
}
const stoneNames='basket-bond broken-course check-inlay quarry-split tongue-groove hooked-slate fan-brick square-coffer fishbone rib-vault tesserae boss-plate rope-lath fluted-facing chip-bed seal-course'.split(' ')
function surface(i){
 const a=new Img(128,128),q=seed+i*511
 const R0=[R,S,R,R,W,C,R,W,W,S,A,I,W,R,R,R][i]
 for(let y=0;y<128;y++)for(let x=0;x<128;x++){
   const grain=hash(x>>1,y>>1,q),u=x%32,v=y%32
   let p=x,t=y,w=16,h=16,r=R0
   switch(i){
    case 0:if(((x>>5)+(y>>5))%2){p=y;t=x}w=32;h=8;break
    case 1:w=y%32<16?32:16;h=16;p+=y>>4&1?9:0;break
    case 2:if(((x>>4)+(y>>4))%2)r=C;break
    case 3:p+=round(3*Math.sin(y*Math.PI/16));t+=round(3*Math.cos(x*Math.PI/32));w=32;h=32;break
    case 4:w=16;h=128;t+=round(3*Math.sin(x*Math.PI/8));break
    case 5:p+=16*(y>>4);t+=round((p%32-16)**2/36);w=32;break
    case 6:t+=round(8*Math.cos(x*Math.PI/32));p+=8*(y>>3);h=8;break
    case 7:w=h=32;break
    case 8:t+=Math.abs(u-16);w=16;h=8;break
    case 9:p=x+y;t=x-y;w=h=32;break
    case 10:p=x+y;t=x-y;w=h=8;if((x+y>>4)%2)r=R;break
    case 11:w=h=64;break
    case 12:p+=round(3*Math.sin((y+x)*Math.PI/8));h=32;w=8;break
    case 13:w=8;h=64;t+=32*(x>>4);break
    case 14:w=8;h=8;p+=round(2*Math.sin(y*Math.PI/8));t+=round(2*Math.sin(x*Math.PI/8));break
    case 15:w=64;h=32;p+=32*(y>>5);break
   }
   let l=mod(p,w),m=mod(t,h),g=hash(mod(Math.floor(p/w),128/w),mod(Math.floor(t/h),128/h),q)
   let value=g>.75?3:g<.2?1:2
   if(r===W&&hash(x>>3,y,q)>.71)value--
   if(!l||!m)value=0
   else if(l===w-1||m===1)value=3
   else if((i===7||i===11)&&(l===4||m===4||l===w-4||m===h-4))value=1
   if(final&&l&&m){
    const chip=hash(x>>2,y>>1,q+19)
    if(chip>.86&&grain<.59)value--
    if(grain>.93&&chip<.35)value++
    if((i===10||i===2)&&value>=3)value=2
    if(i===11||i===9||i===7){
     if(l===2||m===h-2)value=1
     if((l===3||m===3)&&chip>.42)value=3
     if(hash(x>>3,y>>2,q+9)>.78&&grain>.42)value--
    }
   }
   if(final&&[2,10].includes(i)&&r!==R)r=(i===10?S:R)
   a.px(x,y,idx(r,value))
 }
 if(final)dim(a,['keep','mirrors','ossuary','boneyards'].includes(id)?70:96)
 if(i===11)for(let x of [5,57,69,121])for(let y of [5,57,69,121])rivet(a,x,y,B,2)
 if(i===15)for(let k of [1,3])seal(a,128,16+32*k,1,A,2)
 if(i===15)for(let k=0;k<4;k++)for(let t=0;t<2;t++)seal(a,mod(32+64*t-32*k,128),16+32*k,1,A,2)
 return a
}
const decks='dentil truss keystone slatted footbridge scallop staple architrave rail toothless corbel vent quarterfoil dovetail pendant coffer knot beam plinth collar'.split(' ')
function platform(j,chain){
 const h=24
 const mat=[R,W,I,C][j%4]
 const run=n=>{
  const w=n*16,a=new Img(w,h)
  for(let x=0;x<w;x+=16){
    box(a,x,0,16,6,mat,2)
    const mid=x+8
    const b=(u,y,s,t,r=mat)=>box(a,x+u,y,s,t,r,2)
    const bar=(u,y,v,z)=>beam(a,x+u,y,x+v,z,W,3)
    switch(j){
    case 0:for(let i=0;i<4;i++)b(i*4,6,3,5);break
    case 1:bar(0,5,8,15);bar(8,15,15,5);b(0,15,16,3,I);break
    case 2:b(1,6,14,4);b(4,10,8,5,A);break
    case 3:for(let i=0;i<3;i++)b(1,6+i*4,14-i*3,4,W);break
    case 4:b(1,6,4,10);b(10,6,4,10);b(0,13,16,4,I);break
    case 5:a.ellipse(mid,6,8,8,(u,v,p,q)=>idx(mat,p*p+q*q>.6?3:1));break
    case 6:b(0,6,16,4);for(let t of [2,11])b(t,3,3,11,I);b(2,12,12,3,I);break
    case 7:for(let t=0;t<8;t++){b(t,6,1,10-t);b(15-t,6,1,10-t)}break
    case 8:b(0,6,16,9,I);b(2,8,12,4,A);break
    case 9:b(0,6,16,3);b(6,9,4,4,B);break
    case 10:for(let t=0;t<4;t++)b(t*2,6+t*3,16-t*4,3);break
    case 11:b(0,6,16,12);for(let t=2;t<15;t+=4)b(t,8,2,8,D);break
    case 12:for(let t of [-4,4])ring(a,mid+t,10,4,2,A);break
    case 13:bar(0,6,15,15);bar(15,6,0,15);b(0,16,16,2);break
    case 14:b(6,6,4,5,I);ring(a,mid,14,5,2,B);break
    case 15:b(0,6,16,14);b(2,7,12,11,D);seal(a,mid,12,1,A);break
    case 16:b(0,6,16,4,W);ring(a,mid,9,6,2,I);break
    case 17:b(0,6,16,8,W);b(1,6,3,10,I);rivet(a,x+1,8,B);break
    case 18:b(2,6,12,5);b(0,11,16,4,A);b(3,15,10,4);break
    case 19:b(0,6,16,6);b(3,3,10,11,B);b(5,5,6,7,I);break
    }
    if(final){
      a.rect(x,0,16,1,S[5]).rect(x,5,16,1,D[0])
      const grain=seed+j*331
      for(let u=1;u<15;u++){
        const t=hash(u,j,grain)
        a.px(x+u,2,idx(A,t>.82?3:t>.54?2:1))
        if(t>.65)a.px(x+u,3,idx(mat,1))
      }
      if(j===12)b(0,6,16,2,I)
      if(x===0||x===w-16)for(let u of [3,w-5])rivet(a,u,2,I,2)
    }
  }
  if(chain)for(let u of [4,w-4]){box(a,u-3,1,6,7,I,2);rivet(a,u-1,3,B,3)}
  return a
 }
 const f=cutPlat({h,run})
 for(let n=1;n<=24;n++)assert(layPlat(f,n).d.slice(0,16*n).every(Boolean))
 const names={}
 for(let [k,v] of Object.entries(f)){const name=motif+'-'+decks[j]+'-'+k;place(name,v,0,0);names[k]=name}
 const a=new Img(96,chain?56:24)
 a.blit(layPlat(f,6),0,a.h-24)
 if(chain)for(let x of [2,90])for(let y of [0,16])a.blit(chainTile(I),x,y)
 emit('ledge',decks[j],a,'platform',{chain,frames:names,height:h,chainFrame:chain?motif+'-link':undefined})
}
function foreground(j){
 const a=new Img(160,144),p=14+P[j%8]*2,h=44+P[(j+1)%8]*6
 switch(j){
 case 0:pillar(a,16,4,136,p,R);chainS(a,18+p,18,116,0,I,32);break
 case 1:for(let u of [14,98])box(a,u,92,8,48,W,2);chainS(a,18,94,102,94,I,23);break
 case 2:for(let u=0;u<5;u++)box(a,18+u*17,102+u*6,20,38-u*6,R,2);break
 case 3:plant(a,74,140,100,j);break
 case 4:for(let u of [14,62,105]){box(a,u,4,7,26,I,2);chainV(a,u+3,29,65+u%23,I);ring(a,u+3,69+u%23,7,2,A)}box(a,8,4,111,6,W,2);break
 case 5:cloth(a,22,4,p+14,h,C,1,{bottom:'tatter'});box(a,18,4,p+22,6,I,2);seal(a,30+(p>>1),19);break
 case 6:for(let k=0;k<8;k++){const v=7+P[k]*2;box(a,12+12*k,140-v,13,v,R,1)}break
 case 7:for(let u of [24,74])box(a,u,140-h,7,h,W,2);beam(a,24,140-h,78,132);beam(a,74,140-h,24,132);break
 case 8:for(let k=0;k<4;k++)branch(a,[[72,140],[54+k*11,109],[26+k*27,89-P[k]*5]],10,1,{R:W});break
 case 9:barrel(a,72,140,39,h>>1);crate(a,27,108,39,32);break
 }
 if(final){
  if(j===9){
    if(wild)roots(a,54,139,32,{seed})
    else if(works)ring(a,30,114,16,4,I)
    else if(family==='royal')cloth(a,38,105,19,28,C,2,{bottom:'point'})
    else chainS(a,30,107,70,103,I,16)
  }
  if(j===4)for(let u of [14,62,105])chainV(a,u+3,27,65+u%23+P[u%8],B)
  if(j===7&&wild)for(let u of [24,74])lobe(a,u,140-h,14,9,seed+u,{R:L,b:1})
  if(j===3&&!wild&&!garden){a.clear();box(a,73,63,7,77,W,2);fitting(a,76,86,j)}
  const q=a.bounds()
  if(j!==4&&j!==5){
    for(let u=0;u<11;u++){
      let v=3+P[(j+u)%8],l=q.x+round(q.w*u/11)
      a.ellipse(l,138,v,2+Math.floor(4*hash(u,j,seed)),idx(R,u%3))
    }
    if(j===0)box(a,113,0,7,10,W,1)
    if(j===7)box(a,21,140-h,62,5,W,1)
  }
  else {
    box(a,q.x,2,q.w,5,R,1)
    for(let u=0;u<q.w-3;u+=7)box(a,q.x+u,6,3,2+P[(u+j)%8],B,1)
  }
 }
 a.outline(D[0]);dim(a,final?35:55)
 return tight(a)
}
function extra(g,j){
 const a=new Img(112,180),q=rng(seed+813*j),at=g==='column'?'floor':g==='light'&&j%2?'ceiling':'wall'
 const w=18+2*P[j%8]
 if(g==='decal'){
  const n=j%4
  switch(j>>2){
  case 0:{
    let x=51,y=42
    for(let k=0;k<9+n;k++){const u=x+round(16*q())-8,v=y+2+round(6*q());a.line(x,y,u,v,D[0]);if(final)a.line(x+1,y,u+1,v,idx(R,3));if(k%3===0)a.line(x,y,x+10+n,y+3,D[0]);x=u;y=v}break}
  case 1:for(let k=0;k<12;k++){
   const x=33+round(q()*37),y=60+round(q()*7)
   a.rect(x,y,2+round(q()*4),4+round(q()*(9+n*6)),idx(R,1))
   if(final)a.rect(x,y,1,3,idx(A,1))
  }break
  case 2:for(let k=0;k<4+n;k++){
    let x=40+round(q()*24),y=63+round(q()*21)
    a.ellipse(x,y,4+n,3,D[0]);if(final)a.line(x-3,y+3,x+3,y+3,idx(R,3))
   }break
  case 3:for(let k=0;k<6+n;k++){
    let x=34+round(q()*42),y=58+round(q()*15)
    a.line(x,y,x-3,y+12,idx(C,2));if(final)a.line(x+1,y,x-2,y+12,D[0])
   }break
  case 4:for(let k=0;k<4+n;k++)lobe(a,47+round(q()*21),66+round(q()*9),7+n,4,seed+k,{R:works?I:L,b:1})
    if(final)for(let k=0;k<6;k++)a.rect(48+round(q()*19),71,2,5+round(q()*9),idx(works?I:L,1))
    break
  case 5:seal(a,55,74,n%2+1,A,2);if(final)for(let t=0;t<7;t++)a.rect(45+round(q()*18),66+round(q()*16),2,1,idx(R,1))
    if(n>=2)ring(a,55,74,12+n,2,R)
    for(let k=0;k<(final?12:3);k++)a.rect(49+round(q()*12),68+round(q()*12),2,1,0)
   }
 }else if(g==='trim'){
  const h=7+j
  box(a,8,60,96,h,R,2)
  const pitch=[8,12,16,24][j%4]
  for(let x=8;x<104;x+=pitch){
    if(j<4)box(a,x+1,60+h,pitch-2,4+j,A,2)
    else if(j<8){beam(a,x,63,x+pitch/2,60+h,W);beam(a,x+pitch/2,60+h,x+pitch-1,63,W)}
    else if(j===8)rivet(a,x+3,66,B)
    else if(j===9)ring(a,x+6,68,5,2,A)
    else seal(a,x+pitch/2,69,j===11?2:1)
    if(final)a.rect(x,61,1,h-1,D[0])
  }
  if(final){
    a.rect(8,60,96,1,idx(A,3))
    for(let t=0;t<96;t+=3){
      const v=hash(t,j,seed)
      if(v>.6)a.rect(t+8,62,2,2,idx(C,2))
      if(v<.24)a.rect(t+8,60+h-2,2,1,idx(R,1))
    }
  }
 }else if(g==='column'){
   const h=84+j*15
   pillar(a,56-(w>>1),170-h,h,w,j%2?W:R,j)
   for(let u=0;u<=j;u++)box(a,55-(w>>1),186-h+u*19,w+2,4,I,2)
   if(final){box(a,50-(w>>1),164,w+12,6,R,2);seal(a,56,198-h,1,A)}
 }else{
   if(j%2)for(let u of [-14,14])chainV(a,56+u,8,57,I)
   else {box(a,30,39,7,38,I,2);beam(a,33,71,54,54,I)}
   box(a,29,54,54,6,B,2)
   if(j>=4)for(let x of [41,68])box(a,x,31,4,26,I,2)
   const n=1+(j>>1)
   for(let k=0;k<n;k++){let x=56+round((k-(n-1)/2)*14);box(a,x-5,48,10,7,B,2);bakedFlame(a,x,48,9+P[k])}
   if(final){
     const v=30-P[(j+2)%8],w0=10+n*7
     if(wild||garden)for(let d of [-1,1])branch(a,[[56+d*w0,58],[56+d*(w0+7),40],[56+d*w0,v]],4,1,{R:W})
     if(works)for(let u=56-w0;u<56+w0;u+=7)box(a,u,v,2,54-v,I,1)
     if(family==='royal')for(let u of [56-w0,56+w0])ring(a,u,29,6,2,B)
     if(j%2){
       for(let d of [-1,1])beam(a,56+d*14,8,56+d*w0,v,I,2)
     }else{
       beam(a,32,46,56,v,B)
       box(a,28,32,11,42,R,2)
     }
     for(let d of [-1,1])box(a,56+d*w0-1,v,3,54-v,B,2)
     box(a,53-w0,v,2*w0+7,5,I,2)
     for(let t=0;t<6;t++)a.rect(56-w0+t*2,v-t,2*w0+1-t*4,1,idx(A,1+(t%2)))
     for(let t=0;t<7;t++)box(a,56-w0+2*t,60+t,2*w0+1-4*t,2,B,1)
     seal(a,56,v-5,1,A,2);for(let k=0;k<7;k++)a.rect(40+k*5,60,3,2+Math.floor(hash(k,j,seed)*4),idx(B,2))
     for(let x of [33,76])rivet(a,x,56,B);if(j%2)box(a,38,6,36,5,I,2);else box(a,28,37,11,6,R,2)}
 }
 if(g!=='decal'&&g!=='trim')a.outline(D[0])
 return [tight(a),at]
}
for(let j=0;j<36;j++)emit('strip',stripTypes[j%12]+'-'+['far','middle','near'][j/12|0],strip(j),'repeat-x',{depth:[.24,.46,.68][j/12|0],edge:j%12===9?'ceiling':'floor'})
for(let j=0;j<16;j++)emit('surface',stoneNames[j],surface(j),'repeat-xy')
place(motif+'-link',chainTile(I),0,0)
const hung=10-baseSet.plats.filter(p=>p.chain).length
for(let j=0;j<20;j++)platform(j,j>=20-hung)
for(let j=0;j<5;j++)emit('background',['belfry','stepped-bays','triple-court','service-gallery','high-seal'][j],landmark(j),'floor',{depth:.75})
for(let j=0;j<10;j++)emit('front',['pier','swag','steps','sapling','drops','rag','rubble','braces','forks','freight'][j],foreground(j),[4,5].includes(j)?'ceiling':'floor',{layer:'front'})
if(id==='oubliette')for(let j=0;j<2;j++){
 const a=new Img(96,80)
 if(j){crate(a,12,44,45,31);sack(a,62,75,27,36);if(final){chainS(a,16,45,54,45,I,17);ring(a,34,66,5,2,I)}}
 else{for(let x of [14,72])box(a,x,18,7,58,W,2);box(a,10,21,73,9,I,2);fitting(a,46,55,0);if(final)box(a,9,71,75,6,W,2)}
 emit('floor',j?'confiscated-goods':'restraint-rack',tight(a.outline(D[0])))
}
for(let [g,count] of Object.entries({decal:24,trim:12,column:6,light:6}))for(let j=0;j<count;j++){
 const [a,at]=extra(g,j)
 emit(g,g+'-'+(j+1),a,at)
}
for(let [j,p] of atlas.entries()){
 const {img,frames:f}=p.build()
 assert(img.w<=2048&&img.h<=2048,[img.w,img.h])
 for(let {name,img:im} of p.items){
   const {x,y,w,h}=f[name]
   assert.deepEqual(im.d,img.crop(x,y,w,h).d)
 }
 img.save(dest+j+'.png');frames.push(f)
}
const groups=Object.fromEntries([...new Set(items.map(i=>i.group))].map(g=>[g,items.filter(i=>i.group===g).length]))
const counts={strips:groups.strip,surfaces:index.filter(i=>i.group==='walls').length+groups.surface,ledges:baseSet.plats.length+groups.ledge,chains:baseSet.plats.filter(i=>i.chain).length+items.filter(i=>i.chain).length,background:index.filter(i=>i.group==='LargeBackground').length+groups.background,showpieces:index.filter(i=>i.group==='LargeScenery').length}
for(let at of ['floor','wall','ceiling','front'])counts[at]=(groups[at]||0)+(at==='front'?0:baseSet.props.filter(i=>i.at===(at==='ceiling'?'ceil':at)).length+index.filter(i=>['Scenery','Hangings'].includes(i.group)&&i.at===at).length)
for(let [k,v] of Object.entries({strips:36,surfaces:36,ledges:40,chains:10,background:30,showpieces:12,floor:40,wall:20,ceiling:10,front:10}))assert(counts[k]>=v,k)
assert(items.length===(id==='oubliette'?137:135))
fs.writeFileSync(dest+'catalog.json',JSON.stringify({area:id,groups,counts,items,frames},null,1)+'\n')
const dir=final?'work/finished/':'work/initial/'
fs.mkdirSync(dir,{recursive:true})
const sigs=proof.map(p=>p.sig)
if(final&&fs.existsSync('work/initial/'+id+'.json')){
 const old=read('work/initial/'+id+'.json')
 const same=proof.filter((p,i)=>old[i]===p.sig)
 if(same.length)throw Error('Unchanged: '+same.map(p=>p.key))
}
fs.writeFileSync(dir+id+'.json',JSON.stringify(sigs))
let sheet=new Img(1536,2300).clear(0xff302b2a),x=0,y=0,h=0,last=''
for(let {group,a} of proof){
 let scale=group==='strip'?2:group==='background'?2:1
 let w=Math.ceil(a.w/scale),v=Math.ceil(a.h/scale)
 if(x+w>1536||group!==last){x=0;y+=h+5;h=0}
 h=Math.max(h,v);last=group
 for(let u=0;u<w;u++)for(let t=0;t<v;t++){let c=a.get(u*scale,t*scale);if(c)sheet.px(x+u,y+t,c)}
 x+=w+(group==='strip'?0:4)
}
sheet.crop(0,0,1536,y+h).save(dir+id+'.png')
console.log(id,items.length,atlas.length,y+h)
