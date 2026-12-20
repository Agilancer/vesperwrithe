// Details are rasterized into the room's existing strips on entry. Geometry,
// light and wear use world coordinates, including across a 1024px seam.
import { finishes } from './finishes.js';
const mix=(x,y,k)=>{
  let n=Math.imul(x+13771,0x1e35a7bd)^Math.imul(y+455,0x1b873593)^k;
  n=Math.imul(n^(n>>>16),0x45d9f3b);
  return (n^(n>>>16))>>>0;
};
const key=r=>r.gen ? r.area||r.theme : r.id;
const ids=r=>[...r.id].reduce((n,c)=>Math.imul(n,31)+c.charCodeAt(0)|0,19);
const inlay={
  gate:['11111','10101','11111','10101','10101','10001'],
  scale:['00100','11111','10101','10101','01110','00100'],
  vent:['00100','01101','01011','11001','10001','01110'],
  frame:['10001','11011','01110','00100','01110','11011'],
  shield:['11111','10101','10101','10001','01010','00100'],
  bone:['01110','11111','01010','10101','01110','01010'],
  tide:['00100','01010','10001','10001','11001','01110'],
  star:['00100','00100','11111','01110','01010','10001'],
  rose:['00100','01010','10101','10101','01010','00100'],
  thorn:['10010','10100','01111','00100','11100','00100'],
  folio:['11111','10001','10101','10001','11111','00010'],
  bell:['00100','01110','01010','01010','11111','00100'],
  pipe:['01110','11011','10001','11011','01110','00100'],
  vault:['01110','11011','10001','10001','10101','10101'],
  grate:['10101','11111','10101','10101','11111','10101'],
  fern:['00100','10101','01110','10101','01110','00100'],
  horn:['10001','10001','11011','01110','00100','00100'],
  glass:['00100','01010','10101','10101','01010','00100'],
  cog:['10101','01110','11011','11011','01110','10101'],
  crown:['00100','10101','11111','01110','00000','11111'],
  eclipse:['01110','11000','11001','10001','01010','00100']
};
function workshop(g,r,sx,fn){
  const spec=finishes[key(r)]; if(!spec)return;
  const [mat,mark,ink,lo,mid,hi,gold]=spec,k=ids(r);
  g.save();g.translate(-sx,0);
  const fill=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
  const sign=(x,y,c)=>inlay[mark].forEach((row,j)=>{for(let i=0;i<5;i++)if(row[i]==='1')fill(x+i-2,y+j-3,1,1,c)});
  const stud=(x,y)=>{fill(x-2,y-2,5,6,ink);fill(x-1,y-2,3,4,mid);fill(x-1,y-2,2,2,hi)};
  const beam=(x,y,u,v,w,c)=>{
    const n=Math.max(Math.abs(x-u),Math.abs(y-v),1);
    for(let j=0;j<=n;j++)fill(Math.round(x+(u-x)*j/n),Math.round(y+(v-y)*j/n),w,w,c)
  };
  fn({g,fill,beam,sign,stud,k,mat,mark,ink,lo,mid,hi,gold});g.restore()
}

// Masons' courses, with occasional headers and spalled arrises. The same
// block is drawn once per strip it intersects, from its original left end.
function courses(a,left,right,y,h,n,wall){
  const {fill,mat,ink,lo,mid,hi,k}=a;
  let x=left;
  const forge=mat==='iron'||mat==='brass',stone=mat==='tufa'||mat==='clinker';
  const base=forge?46:stone?19:31;
  while(x<right){
    const m=mix(x,y,n^k),w=Math.min(right-x,base+m%base);
    const notch=(m>>>7)%4,c=(m>>>14)%7;
    fill(x,y,w,h,ink);
    if(w>3){
      fill(x+1,y+1,w-2,h-2,lo);
      fill(x+1,y+1,w-3,h-4,c===1?mid+'62':c===2?ink+'45':mid+'23');
      fill(x+1,y+2,1,h-5,mid+'a0');
      fill(x+2,y+1,w-4,1,mid);
      if(w>10)fill(x+2+notch,y+1,Math.min(w-6,2+c*2),1,hi+'73');
      if(!forge&&w>14){
        if(c<3){fill(x+1,y+1,notch+2,2,ink);fill(x+2,y+3,notch+1,1,mid)}
        if(c===4||c===6)fill(x+w-6,y+h-4,6,3,ink);
        if(m%11===4){
          const b=x+5+(m>>>11)%(w-11);
          for(let z=1;z<h-1;z++){
            const p=b+Math.abs((z+notch)%8-4)-(z>>2);
            fill(p,y+z,1,1,ink);if(z%3)fill(p+1,y+z,1,1,mid)
          }
        }
        if((m&3)===2)fill(x+3,y+h-5,4+notch,2,ink+'66');
        if(mat==='marble'&&w>28){
          for(let p=0;p<5;p++)fill(x+6+3*p,y+4+p,4,1,hi+'27')
        }
      }else if(forge&&w>15){
        for(const u of [x+4,x+w-7]){fill(u,y+4,3,3,ink);fill(u,y+4,2,1,mid)}
        if(!wall&&c<3)fill(x+11,y+h-5,w-21,1,mid)
      }
    }
    x+=w;
  }
}
function timber(a,x,y,w,h,v){
  const {fill,ink,mid,hi}=a;
  fill(x,y+2,w,h-2,ink+'47');
  for(let j=0;j<3;j++){
    const m=mix(j,x,v),b=x+2+m%Math.max(1,w-17),len=Math.min(x+w-b-1,9+(m>>>9)%39);
    fill(b,y+4+3*j,len,1,j===1?hi+'5f':ink+'98')
  }
  if(w>36&&(v&3)===0){
    const b=x+7+v%(w-22);
    fill(b,y+6,10,3,ink);fill(b+2,y+5,6,5,ink);fill(b+3,y+6,5,1,mid);fill(b-5,y+9,7,1,hi+'90')
  }
}
// Wall pass precedes the altar, tapestries and foreground furniture.
export function lining(g,r,sx){
  workshop(g,r,sx,a=>{
    const {fill,k,mat,mark,ink,lo,mid,hi,gold,beam,sign}=a;
    const W=r.w*16,H=r.h*16;
    if(r.kit){
      // Preserve hand-painted facades. Stain under the eaves and in
      // sheltered corners, with framing only on expanses of plaster.
      for(const wall of r.walls||[]){
        if(wall.z)continue;
        const x=wall.x0*16,y=wall.y0*16,w=(wall.x1-wall.x0+1)*16,h=(wall.y1-wall.y0+1)*16;
        if(x+w<sx||x>sx+1024)continue;
        for(let i=0;i<5;i++)fill(x,y+3*i,w,3,ink+['71','55','3c','24','10'][i]);
        // A bed of repaired plaster and joists breaks the small repeated
        // wall swatch into bays. Preserve the original blackened patches.
        const plaster=/limewash|wattle|stucco|lath|plaster|render/.test(wall.k);
        const board=/batten|lap|board|timber|clap|oak|panel/.test(wall.k);
        g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
        if(plaster||board){
          for(let u=x;u<x+w;){
            const v=mix(u,y,k),edge=u+88+v%96;
            for(let z=y;z<y+h;z+=16){
              const m=mix(u,z,k),span=Math.min(edge-u,26+m%124);
              if(plaster){
                const lx=u+(m>>>11)%32;
                if((m%5)<3){
                  const p=ink+'c0',ww=span+12;
                  fill(lx-1,z-6,ww,25,p);fill(lx+5,z-10,ww-9,5,lo+'b6');
                  fill(lx-7,z+1,9,12,p);fill(lx+ww-3,z-3,9,15,p);
                  fill(lx+7,z+4,Math.min(38,ww-11),2,mid+'48')
                }else fill(lx,z,span,16,m%3===0?ink+'63':lo+'a4');
                fill(lx-6,z+4,14,10,lo+'91');fill(lx-10,z+6,7,4,mid+'24');
              }else if(m%5<3){
                g.globalAlpha=.57;timber(a,u,z,edge-u,16,m);g.globalAlpha=1
              }
            }
            u=edge
          }
        }else if(w>90&&h>120){
          // Old masonry shows through between later repairs.
          for(let z=y;z<y+h;){
            const v=mix(x,z,k),hh=15+v%12;
            g.globalAlpha=.19+(v%5)*.047;
            courses(a,x-(v%40),x+w,z,hh,v,true);z+=hh
          }
          g.globalAlpha=1
        }
        g.restore();
        if(/limewash|wattle|stucco|lath|plaster/.test(wall.k)){
          for(let u=x+18;u<x+w-10;u+=114+mix(u,3,k)%94){
            fill(u,y,13,h,ink);fill(u+2,y,8,h,lo);fill(u+2,y,1,h,mid);
            if(u+98<x+w&&h>114){
              const Y=y+14+(mix(u,y,k)%Math.min(110,h-105));
              beam(u+9,Y+76,u+85,Y,9,ink);beam(u+10,Y+76,u+86,Y,5,lo);
              beam(u+10,Y+76,u+86,Y,1,mid);
              fill(u+8,Y,90,10,ink);fill(u+8,Y+1,90,6,lo);fill(u+8,Y+2,90,1,mid);
              a.stud(u+85,Y+5)
            }
            for(let j=y+18;j<y+h-16;j+=98){
              fill(u-2,j,17,7,ink);fill(u-1,j,15,1,mid);a.stud(u+6,j+3)
            }
          }
        }
      }
      return;
    }
    // The wall colour underneath remains the mortar tone in each wing.
    g.globalAlpha=.68;
    for(let y=0;y<H;){
      const v=mix(18,y,k),h=[13,18,21,15,16][v%5];
      courses(a,-(v%35),Math.min(W,sx+1024+120),y,h,v,true);y+=h
    }
    g.globalAlpha=1;
    for(let u=0;u<W;u+=640){
      if(u+640<sx||u>sx+1024)continue;
      const seed=mix(u,18,k);
      const rise=65+seed%60;
      // Fan vaults spring off the same axes as the room's piers.
      const axis=r.inner?[212,428]:[64,576];
      for(let j=0;j<H;j+=400){
        if(j&&r.longStair)continue;
        for(const s of [-1,1]){
          const origin=u+(s===1?axis[0]:axis[1]),span=Math.floor((axis[1]-axis[0])/2);
          const height=r.inner?64:rise;
          for(let i=0;i<span;i++){
            const d=1-i/span,y=j+38+Math.floor(height*(1-Math.sqrt(1-d*d)));
            fill(origin+s*i,y-6,1,15,ink+'c8');fill(origin+s*i,y-3,1,5,mid+'65');
            fill(origin+s*i,y+3,1,2,lo);if(i%23===0)fill(origin+s*i,y-5,1,11,ink)
          }
          for(let b=0;b<4;b++)fill(origin-21+b*3,j+38+height+b*3,42-b*6,3,b%2?ink:mid);
        }
        const y=j+32;
        fill(u+311,y,19,21,ink);fill(u+314,y+1,13,17,lo);sign(u+320,y+10,mid);
      }
      // Recessed side piers end on a continuous footing.
      for(const dx of axis){
        const x=u+dx;
        fill(x-11,39,22,H-71,ink+'a0');fill(x-8,39,16,H-71,lo);
        fill(x-6,39,1,H-71,mid);fill(x+3,39,2,H-71,ink);
        for(let z=H-54;z>=63;z-=124){fill(x-12,z,24,7,ink);fill(x-11,z,22,2,mid)}
      }
      if(mark==='tide'||mark==='grate'||mark==='fern'||mark==='bone'){
        for(const x of [u+93,u+555])for(let j=-9;j<=9;j++){
          const n=mix(x+j,13,k),size=34+Math.floor((10-Math.abs(j))*(3+n%10));
          fill(x+j*3,34,3,size,ink+'81');
          if(mark==='fern')for(let z=43+j%5;z<size+34;z+=13+n%11){
            fill(x+j*3,z,5,2,'#365242');fill(x+j*3-1,z+2,4,2,'#233e31')
          }
        }
      }
    }
  })
}

// Protect walkable edges, traps, disguises, slopes and boss art. Joinery
// lives below the hit surface, even where two strips meet inside a run.
export function masonry(g,r,sx){
  workshop(g,r,sx,a=>{
    const {k,fill,ink,lo,mid,hi,gold,mark,mat,stud,sign,beam}=a;
    const wood=mat==='oak',grove=mat==='root',W=r.w,H=r.h;
    const solid=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&r.g[y*W+x]===1&&!r.bm?.[y*W+x];
    const mass=(x,y)=>x>=0&&x<W&&y>=0&&y<H&&r.g[y*W+x]===1;
    for(let j=0;j<H;j++){
      const y=j*16;
      for(let i=0;i<W;){
        if(!solid(i,j)){i++;continue}
        const u=i;while(solid(i,j))i++;
        const x=u*16,w=(i-u)*16;
        if(x>=sx+1024||x+w<=sx)continue;
        let n=mix(u,j,k);
        // Reface deep wall bodies only, never the top or underside.
        let first=-1;
        for(let q=u;q<=i;q++){
          if(q<i&&mass(q,j-1)&&mass(q,j+1)){
            if(first<0)first=q;
          }else if(first>=0){
            const left=first*16+2,right=q*16-2;
            if(right-left>=24&&!grove){
              if(wood){for(let dx=left;dx<right;dx+=80)timber(a,dx,y,Math.min(80,right-dx),16,mix(dx,y,k))}
              else{
                g.globalAlpha=r.kit?.27:.94;
                courses(a,left,right,y,16,n,false);g.globalAlpha=1
              }
            }
            first=-1;
          }
        }
        for(let q=u;q<i;q++){
          const X=q*16,m=mix(q,j,k);
          if(!mass(q,j-1)&&j>0){
            if(grove){
              // Clusters follow the sod overhang. No extra pixels on the route.
              if(r.lipN&&m%5<2)for(let f=0;f<4;f++){
                const b=X+1+3*f,h=3+(m>>>f*4)%9;
                fill(b,y+5,1,h,ink);fill(b+1,y+4,1,h-1,lo);fill(b,y+5,1,2,gold+'a2')
              }
            }else{
              fill(X,y+6,16,3,ink+'62');
              if(m%4===0){fill(X+2,y+2,6,1,hi);fill(X+9,y+3,2,2,ink)}
              if(m%7===2){fill(X+4,y+5,4,3,ink);fill(X+6,y+8,6,1,mid)}
              if(wood&&m%3===2)timber(a,X,y,16,14,m);
              if(mark==='tide'||mark==='fern'||mark==='thorn'){
                if(m%7<3)for(let l=1;l<14;l+=3)fill(X+l,y+4,3,1+(m>>>l)%5,gold+'75')
              }
            }
          }
          if(grove)continue;
          if(!mass(q,j+1)&&j<H-1){
            fill(X,y+12,16,3,ink+'84');if(m%3===0)fill(X+1,y+11,6,1,mid)
          }
        }
        if(mark==='bone'&&r.kit&&r.skin?.floor==='by_grave_earth'&&w>95&&j>0){
          for(let b=x+12+n%46;b<x+w-58;b+=128+mix(b,j,k)%142){
            if(mass(b>>4,j-1)||mass((b+54)>>4,j-1))continue;
            for(let t=0;t<54;t++){
              const h=Math.max(1,Math.min(10,t>>1,(54-t)>>1))+(mix(t>>2,b,k)%3);
              fill(b+t,y+16-h,1,h,ink);
              fill(b+t,y+17-h,1,h-1,lo);
              if(t%17<10)fill(b+t,y+17-h,1,1,mid)
            }
          }
        }
        if(!grove&&w>=48){
          for(const v of [x+1,x+w-11]){
            if((v===x+1?u===0:i===W)||j===0||j===H-1)continue;
            const off=(j%2===0?2:0);
            if(mass(v>>4,j-1)&&mass(v>>4,j+1)){
              fill(v,y,10,16,ink);fill(v+1,y+1,8,14,lo);
              fill(v+1,y+1,7,1,hi);fill(v+off+3,y+2,1,11,mid)
            }
          }
        }
      }
    }
    if(r.id==='boneyards_f'){
      // A sunken capstone interrupts the third exposed fork under the crypt.
      for(let z=0;z<27;z++){
        const b=971-Math.min(z*3,28),w=47+Math.min(z*6,56);
        fill(b,773+z,w,1,ink);
        if(z>1)fill(b+3,773+z,w-6,1,z<6?mid:lo)
      }
      fill(966,779,68,2,mid);fill(977,777,27,1,hi);
      beam(998,776,990,785,2,ink);beam(990,785,995,795,2,ink);
      fill(958,791,22,2,ink);fill(1006,786,23,1,mid)
    }
    if(grove&&r.lipN&&r.edgeF!=='g'&&r.id!=='woods_crypt'){
      // Exposed root fans. Clip even their hairline tips to the earth.
      const char=r.fillF==='fillchar',rock=r.fillF==='fillrock';
      const dark='#100d18',bark=rock?'#242032':char?'#2a1c25':'#311e23',light=rock?'#484054':char?'#50303a':'#573735';
      g.save();g.beginPath();
      for(let j=0;j<H;j++)for(let i=0;i<W;i++)if(solid(i,j))g.rect(i*16,j*16,16,16);
      g.clip();
      const root=(x,y,dx,len,thick,seed)=>{
        const s=Math.sign(dx);
        let X=x,Y=y;
        for(let pass=0;pass<3;pass++)for(let t=0;t<=len;t++){
          const u=t/len,h=Math.floor(thick*(1-u)**1.4);
          X=Math.round(x+u*dx+Math.sin(5*u)*6*s);
          Y=Math.round(y+(len*.65)*u+Math.sin(u*9+seed)*u*6);
          if(!pass)fill(X-h,Y-h,h*2+3,h*2+4,dark);
          if(pass===1&&h){
            fill(X-h+1,Y-h+1,h*2+1,h*2+1,bark);
          }
          if(pass===2&&h){
            if(h>1&&(t+seed)%22<15)fill(X,Y-h+1,2,1,light);
            if(h>3)fill(X-s,Y+1,2,1,dark)
          }
          if(pass===2&&t===Math.floor(len*.44)&&thick>3)root(X,Y,-s*(14+seed%14),Math.floor(len*.7),3,seed+2);
        }
      };
      for(let i=3;i<W-2;i++){
        const x=i*16;
        if(x+120<sx||x-120>sx+1024)continue;
        for(let j=1;j<H-1;j++){
          if(!solid(i,j)||mass(i,j-1)||!mass(i,j+1))continue;
          const n=mix(i,j,k),b=x+4+n%9;
          if(n%13>1||!solid(i-1,j)||!solid(i+1,j))continue;
          root(b,j*16+9,-(32+n%47),50+n%52,6,n%18);
          root(b+2,j*16+10,19+n%76,48+(n>>8&31),5,n%23);
          if(n%2)root(b+5,j*16+12,-7+(n>>12&15),41+n%28,4,n%13);
        }
      }
      g.restore()
    }
    // Trace the inside corners and soffits against the collision contour.
    // Leave passage doors, hatch actuators and kick shafts untouched.
    if(r.ledges)for(let j=2;j<H-2;j++)for(let i=7;i<=32;i++){
      if(!solid(i,j))continue;
      const x=i*16,y=j*16;
      const shelf=!mass(i,j+1),base=!mass(i,j-1);
      if(shelf||base){
        fill(x,y+(base?3:0),16,base?13:16,ink);
        fill(x,y+(base?4:1),16,10,lo);
        fill(x,y+(base?4:9),16,2,mid);fill(x+1,y+(base?6:2),1,6,mid);
        if(shelf)fill(x,y+13,16,2,mid)
      }
      for(let s of [-1,1])if(!mass(i+s,j)){
        const X=s>0?x+4:x;
        fill(X,y,12,16,ink);fill(X+2,y+1,8,14,lo);fill(X+(s>0?8:2),y+1,2,14,mid);
        fill(X+2,y+1,8,1,hi);fill(X+5,y+3,2,9,mid);
      }
    }
    // Relieve broad solids beside the lifts with sunken blind arcades.
    // The contour and the metalwork depend on the function of the shaft.
    if(r.inner){
      for(const side of [-1,1]){
        const x=side<0?65:575, door=side===-1?'W':'E';
        for(let j=0;j<r.ch;j++){
          const doorHere=r.links.some(l=>l.dir===door&&l.j===j);
          const v=mix(x,j,k);
          if(j>0&&j<r.ch-1&&side===((j+k)%2===0?1:-1))continue;
          const top=400*j+44+(v%4)*13,foot=400*j+(doorHere?278:332+v%21);
          const industrial=['cog','vent','pipe','shield','grate'].includes(mark);
          const w=(industrial?37:40)+v%12;
          for(let i=-w;i<=w;i++){
            const d=Math.abs(i)/w,dy=industrial?Math.round(40*(1-Math.sqrt(1-d*d))):Math.round(d*d*36+30*d);
            const b=top+dy;
            fill(x+i,b,1,foot-b,ink);fill(x+i,b+2,1,3,mid);
            if(Math.abs(i)<w-6)fill(x+i,b+6,1,foot-b-12,lo);
            if(Math.abs(i)<w-13)fill(x+i,b+15,1,foot-b-28,ink);
            if(Math.abs(i)<w-17)fill(x+i,b+25,1,foot-b-40,lo+'65')
          }
          for(let i of [-1,1]){fill(x+i*(w-8),top+69,3,foot-top-76,mid);fill(x+i*(w-7),top+70,1,foot-top-77,hi+'85')}
          if(mark==='star'||mark==='glass'||mark==='fern'||mark==='bone'){
            for(let s of [-1,1]){
              const X=x+s*14;
              fill(X-11,top+79,23,foot-top-104,mid);
              fill(X-10,top+80,21,foot-top-106,ink);
              if(mark==='star'||mark==='glass'){
                fill(X-9,top+82,19,foot-top-110,mark==='glass'?'#384669':'#201732');
                for(let j=0;j<13;j++){
                  fill(X-8+j,top+107-j,2,mark==='glass'?15:2,hi);
                  fill(X+6-j,top+107-j,2,2,gold+'9a')
                }
                if(mark==='star'){
                  sign(X,top+101,gold);fill(X,top+88,1,27,gold)
                }else for(let t=0;t<17;t++)fill(X-8+t,foot-50-t,1,4,gold+'6d');
              }else if(mark==='bone'){
                for(let z=top+90;z<foot-38;z+=24){
                  fill(X-5,z-3,11,8,mid);fill(X-3,z+4,7,4,hi);
                  fill(X-4,z,3,3,ink);fill(X+1,z,3,3,ink)
                }
              }else for(let j=0;j<3;j++){
                const length=44+(v>>j*4&31),b=X-7+j*7;
                for(let t=0;t<length;t++){
                  const px=b+Math.round(2*Math.sin(.14*t));
                  fill(px,top+81+t,1,1,hi);
                  if(t%9===5)fill(px+(t%2?-4:0),top+80+t,5,3,'#4d6943')
                }
              }
            }
          }else if(v%3===1&&foot-top>190){
            // Counterweight travelling on a pair of chains in the dark recess.
            for(const s of [-1,1])for(let u=top+59;u<foot-28;u+=7){
              fill(x+s*12-2,u,5,6,mid);fill(x+s*12-1,u+1,3,4,ink);
              fill(x+s*12,u+4,1,5,hi)
            }
            const y=top+82+v%(foot-top-149);
            for(let row=0;row<4;row++){
              fill(x-22,y+11*row,45,12,ink);fill(x-20,y+11*row+1,41,9,mid);
              fill(x-19,y+11*row+2,40,7,lo);fill(x-16,y+11*row+1,9,1,hi)
            }
            for(let d of [-14,14]){fill(x+d-2,y,5,45,ink);fill(x+d-1,y+3,2,39,mid);stud(x+d,y+6)}
          }else if(industrial){
            for(let q of [-16,0,16]){
              const wide=mark==='vent'?9:4;
              fill(x+q-3,top+44,wide,foot-top-66,mid);
              fill(x+q-3,top+44,1,foot-top-66,hi);
            }
            for(let v=foot-46;v>top+60;v-=54){
              fill(x-32,v,64,10,ink);fill(x-32,v,64,2,mid);
              stud(x-24,v+4);stud(x+24,v+4)
            }
            if(mark==='vent')for(let q of [-15,1,17])fill(x+q,foot-38,2,14,gold);
          }else{
            for(let i of [-1,1]){
              fill(x+i*22,top+85,2,foot-top-103,mid);
              for(let z=0;z<22;z++)fill(x+i*z,top+63+z,2,4,mid)
            }
            fill(x-2,top+65,5,foot-top-84,lo);
            if(mark==='tide'||mark==='fern'||mark==='bone'){
              for(let i=-21;i<22;i+=3){
                const h=mix(i,top,k)%63;
                fill(x+i,foot-20-h,2,h,i%2?mid:lo)
              }
            }
            if(mark==='star'||mark==='glass'||mark==='eclipse'){
              for(let u=-2;u<=2;u++)fill(x-7+u,top+115+u,1,5-2*Math.abs(u),gold)
            }
          }
          fill(x-9,top+38,19,18,ink);fill(x-7,top+39,15,15,mid);fill(x-6,top+40,13,13,lo);sign(x,top+47,gold);
          for(let z=0;z<3;z++){fill(x-w-5+z*4,foot+z*4,2*w+10-8*z,4,ink);fill(x-w-5+z*4,foot+z*4,2*w+10-8*z,1,z?mid:hi)}
        }
      }
    }
  })
}

export function supports(g,r,sx){
  workshop(g,r,sx,a=>{
    const {k,fill,ink,lo,mid,hi,gold,mark,mat,stud,sign,beam}=a;
    const W=r.w,H=r.h;
    for(let j=1;j<H-1;j++)for(let i=0;i<W;i++){
      if(r.g[j*W+i]!==2||r.bm?.[j*W+i])continue;
      const u=i;while(i+1<W&&r.g[j*W+i+1]===2)i++;
      const x=u*16,y=j*16,w=(i+1-u)*16,n=mix(u,j,k);
      if(x>=sx+1024||x+w<=sx||j===H-2||j<=2||r.grandStair)continue;
      if(mat==='root'){
        if(!r.lipN)continue;
        // Knotted ivy tendrils that cling to the limb, never the sky.
        for(let b=x+11;b<x+w-5;b+=36+mix(b,j,n)%49){
          const v=mix(b,j,k);
          for(let t=0;t<8+v%26;t++){
            const X=b+Math.round(2*Math.sin(t*.19)),Y=y+4+t;
            fill(X,Y,2,1,ink);fill(X,Y,1,1,'#394933');
            if(t>5&&t%6===2){
              const l=X+(t%12<6?-4:1);
              fill(l,Y,5,3,ink);fill(l+1,Y,3,2,'#536032');fill(l+1,Y+2,2,2,'#30412e')
            }
          }
        }
        continue
      }
      if(!r.gen||w<38||r.longStair&&j===23&&w>192)continue;
      if(r.kit&&(r.stairLands||[]).some(([a,b,y])=>y===j&&a===u&&b===i))continue;   // a stair's landing: src/stairart.js carries it
      const kind=r.pl?.[u+','+j]||r.skin?.plat||'';
      // The weighing pans, hanging galleries and carved bowls already
      // carry their own loads. Do not nail a bracket through the prop.
      if(r.id==='chainmarket_e'&&u===54&&j===15)continue;
      if(/scale_pan|cradle|acanthus_corbels|tnp_louvre_balcony/.test(kind))continue;
      if(kind==='whp_fish_crates'&&j===H-5&&r.at(u,j+3)===1){
        fill(x,y+32,w,16,ink);fill(x,y+33,w,4,mid);fill(x,y+38,w,2,lo);
        for(let b=x+4;b<x+w-6;b+=21){fill(b,y+40,7,8,lo);fill(b,y+40,1,7,mid)}
      }
      if(/ringed_threshold|boat|barge|rope|lid|chain|cloud|crate|raft|hatch|hung|ladder|gunwale|canopy|shingle/.test(kind))continue;
      const studded=mat==='iron'||mat==='brass'||mat==='clinker';
      const wood=mat==='oak'||/timber|plank|joist|scaffold|board|beam/.test(kind);
      const post=r.poles?.some(q=>q.x>=x-4&&q.x<=x+w+4&&q.y1>=y-3&&q.y0<=y+3);
      const pair=w>=72||r.inner&&w>64;
      const brace=wood||studded||post;
      const drop=pair?Math.min(36,Math.floor(w/3)):18;
      const inset=r.id==='cinder_h'&&u===55&&j===15?31:11;
      const base=pair?x+inset:x+Math.floor(w/2);
      if(r.kit&&post&&w<=64)continue;
      // Bedded sockets along the rear wall. A beam nearly against a
      // second landing gets a shallow return, not a hanging spike.
      if([1,2].some(z=>r.at(u,j+z)===1||r.at(i,j+z)===1))continue;
      for(const s of pair?[1,-1]:[1]){
        const b=s===1?base:x+w-inset-1;
        if(brace){
          fill(b-3,y,7,drop+6,ink);fill(b-2,y,3,drop+3,mid);
          const run=pair?drop-4:14;
          beam(b-2,y+drop,b-2+run*s,y+4,5,ink);
          beam(b-1,y+drop,b-1+run*s,y+4,2,mid);
          if(!pair){beam(b-2,y+drop,b-2-run,y+4,5,ink);beam(b-1,y+drop,b-1-run,y+4,2,mid)}
          stud(b,y+drop);
        }else{
          const d=pair?10:13;
          for(let z=0;z<drop;z++){
            const half=Math.max(2,Math.floor(d*(1-Math.sqrt(z/drop))+.5));
            fill(b-half-1,y+5+z,half*2+3,1,ink);fill(b-half,y+5+z,half*2,1,lo);
            fill(b-half,y+5+z,2,1,mid)
          }
          for(let z of [8,drop]){fill(b-6,y+z,13,3,ink);fill(b-5,y+z,11,1,mid)}
          if(w>70)stud(b,y+13)
        }
      }
      if(!r.kit&&w>=60){
        fill(x+2,y+3,w-4,6,ink);fill(x+2,y+3,w-4,2,mid);fill(x+7,y+6,w-14,1,lo);
      }
    }
    // Gallowswood slopes are earth and roots. Keep the ivy above, but never add stair rails or posts.
    if(mat==='root')return;
    // Every flight of a grown room is a built stair (19 December 2026): an open one has a deep stringer under its
    // treads (lit along the top, a shaded soffit, a strap at every third step); all of them a capped rail on close-set
    // balusters behind the treads and a capped newel at foot and head. A flight that turns back over another starts
    // its rail a step in, so the two rails meet at the turn and do not cross. The stairs a finished hand-built room was
    // given in place of its ladders (r.newFlights, src/stairs.js) get the stringer alone, in the area's own tones.
    const flights=[];
    if(r.gen&&!r.kit&&!r.grandStair)for(let j=1;j<H-1;j++)for(let i=0;i<W;i++){
      const t=r.g[j*W+i];if(t!==3&&t!==4)continue;
      const d=t===3?1:-1;if(r.at(i-d,j+1)===t)continue;
      let n=0;while(r.at(i+d*n,j-n)===t)n++;
      if(n>=3)flights.push({i,j,d,n,rail:true});
    }
    else if(!r.kit)for(const f of r.newFlights||[])flights.push({i:f.x,j:f.y,d:f.d,n:f.n,rail:false});   // a hand-built room's flights are src/stairart.js's
    for(const {i,j,d,n,rail} of flights){
      const x0=d>0?i*16:i*16+15,y0=(j+1)*16,x1=x0+d*n*16;
      if(Math.max(x0,x1)<sx-48||Math.min(x0,x1)>sx+1072)continue;
      const open=r.at(i+d,j)!==1,turn=r.at(i,j+1)===3||r.at(i,j+1)===4,q0=turn?16:0;
      for(let q=0;q<n*16;q++){
        const X=x0+d*q,Y=y0-q;
        if(open){
          fill(X,Y+1,1,15,ink);fill(X,Y+3,1,2,hi);fill(X,Y+5,1,6,mid);fill(X,Y+11,1,3,lo);
          if(q%48>=22&&q%48<26){fill(X,Y+2,1,13,ink);if(q%48===23||q%48===24)fill(X,Y+4,1,8,gold)}
        }
        if(!rail||q<q0)continue;
        if(q%8>=3&&q%8<5){fill(X,Y-31,1,32,ink);if(q%8===3)fill(X,Y-30,1,30,q%16<8?mid:lo)}
        fill(X,Y-36,1,6,ink);fill(X,Y-35,1,2,q%32<4?gold:hi);fill(X,Y-33,1,2,mid);
      }
      // a newel where the flight meets a floor; none at the ragged end of a flight that has fallen away
      if(rail)for(const [X,Y,on] of [[x0+d*q0,y0-q0,r.at(i,j+1)!==0||r.at(i-d,j+1)!==0],[x1,y0-n*16,r.at(i+d*n,j-n+1)!==0]]){
        if(!on){for(let z=0;z<5;z++){fill(X-d*(2+z*2),Y+2+z*3,3,2,ink);fill(X-d*(2+z*2),Y+2+z*3,2,1,mid)}continue}
        fill(X-3,Y-42,7,42,ink);fill(X-2,Y-41,5,40,lo);fill(X-2,Y-41,2,40,mid);
        fill(X-4,Y-46,9,5,ink);fill(X-3,Y-45,7,2,gold);fill(X-4,Y-4,9,4,ink);fill(X-3,Y-3,7,1,mid);
      }
    }
  })
}

