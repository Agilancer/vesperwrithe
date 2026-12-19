// Local animation on the world canvas. All anchors use room pixels.
// The simulation clock drives these effects, even through pause and step.
import { ART, animAt } from './assets.js';
import { heroAs, scarfLook } from './player.js';
import { coatShown, bootsShown } from './coatfx.js';
import { G } from './state.js';
import { accents } from './accents.js';

const tau=Math.PI*2, sin=Math.sin, cos=Math.cos, round=Math.round;
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
const motion=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)');
const discs=new Map();
let scratch;
function radiance(g,x,y,r,c,power){
  let disc=discs.get(c);
  if(!disc){
    disc=document.createElement('canvas');disc.width=disc.height=96;
    const d=disc.getContext('2d'),p=d.createRadialGradient(48,48,0,48,48,48);
    p.addColorStop(0,c);p.addColorStop(.46,c+'61');p.addColorStop(1,c+'00');
    d.fillStyle=p;d.fillRect(0,0,96,96);discs.set(c,disc);
  }
  g.save();g.globalCompositeOperation='lighter';g.globalAlpha*=power;
  g.drawImage(disc,round(x)-r,round(y)-r,r*2,r*2);g.restore()
}
function fill(g,x,y,w,h,c){g.fillStyle=c;g.fillRect(round(x),round(y),round(w),round(h))}
function flare(g,x,y,s,c){
  fill(g,x-s,y,2*s+1,1,c);fill(g,x,y-s,s>3?2:1,2*s+1,c);
  fill(g,x,y,1,1,'#fffae1')
}
// Small bounded source for heat refraction and broken reflections. Copy
// once, before warping. Never read the screen back into JavaScript.
function sample(g,x,y,w,h){
  if(!scratch){
    const c=document.createElement('canvas');c.width=1024;c.height=96;
    scratch=c.getContext('2d');scratch.imageSmoothingEnabled=false
  }
  scratch.clearRect(0,0,w,h);scratch.drawImage(g.canvas,x,y,w,h,0,0,w,h);
  return scratch.canvas
}
function heat(g,x,y,w,t){
  const b=sample(g,x-2,y-55,w+4,52);
  g.save();g.globalAlpha*=.52;
  for(let j=1;j<52;j+=3){
    const dx=round(sin(j*.25+t*.09)*(1+j/55));
    if(dx)g.drawImage(b,2+dx,j,w,3,x,y-55+j,w,3);
  }
  g.restore();
}
// Light is attached to the reflective surface. The gloss lags a passing
// camera and fades gradually over a curved bevel, never beyond its edge.
function sheen(g,x,y,rx,ry,t,c){
  const offset=(t+3*x+y)%356;
  const q=offset<0?offset+356:offset;
  if(q>119)return;
  const a=q/119;
  g.save();g.globalAlpha*=.42*sin(Math.PI*a);
  for(let j=-ry;j<=ry;j+=2){
    const p=j/ry,half=rx*Math.sqrt(Math.max(0,1-p*p));
    const u=(a*3-1.5)*rx-p*rx*.53;
    const l=clamp(u,-half,half),b=clamp(u+rx*.17,-half,half);
    if(b>l){fill(g,x+l,y+j,b-l,2,c+'ad');fill(g,x+l,y+j,1,2,c)}
    if(Math.abs(u-5)<half)fill(g,x+u-5,y+j,1,2,c+'bb')
  }
  g.restore()
}
function metal(g,x,y,r,t,c){
  const phase=(t+(x+y)*7)%248;
  if(phase<0||phase>84)return;
  const a=phase/84,rad=3.25+1.68*a;
  g.save();g.globalAlpha*=sin(Math.PI*a);
  for(let i=0;i<12;i++){
    const p=rad-i*.027;
    fill(g,x+r*cos(p),y+r*sin(p),2,1,i<4?'#fff5d9':c+'92')
  }
  const X=x+r*cos(rad),Y=y+r*sin(rad);
  radiance(g,X,Y,15,c,.32);
  if(a>.36&&a<.64)flare(g,X,Y,round(4*sin((a-.36)*11)),c);
  g.restore()
}
function plume(g,x,y,h,t,c,smoke=false){
  const period=smoke?154:106;
  for(let i=0;i<13;i++){
    const a=((t+i*43)%period+period)%period/period;
    const X=x+(sin(9*a+i*.21)+.7*sin(t*.043+i))*a*10+6*a*a;
    const Y=y-h*a,s=round(1+10*a);
    g.save();g.globalAlpha*=.27*(1-a)*Math.min(1,a*9);
    fill(g,X-s,Y-3,s*2+1,6,c);fill(g,X-s*.6,Y-5,s*1.3+1,10,c);
    fill(g,X-s+1,Y-4,s,1,c);g.restore();
  }
  if(!smoke)radiance(g,x,y-4,19,c,.08)
}
function cinders(g,x,y,w,t){
  heat(g,x-round(w/2),y,w,t);
  radiance(g,x,y-8,Math.max(38,w),'#ff6421',.24+sin(t*.15)*.048);
  for(let i=0;i<13;i++){
    const n=61+(i*17%52),p=(t+i*59)%n/n;
    const X=x+((i*37)%w)-w/2+sin(t*.072+i)*7*p;
    fill(g,X,y-p*(38+(i*19)%47),1,i%2+1,p<.4?'#ffdb6e':p<.72?'#dc572c':'#99323596')
  }
}
function spray(g,x,y,w,t,c){
  for(let i=0;i<12;i++){
    const a=(t+i*35)%(19+(i*13)%17)/(19+(i*13)%17);
    const dir=i%2?-1:1;
    fill(g,x+dir*(a*w+sin(i)*2),y-4*a*(1-a)*(3+i%7),i%3===0?2:1,1,c)
  }
}
function stream(g,x,y,h,t,c,width=3,cx=0){
  fill(g,x-1,y,width,h,c+'48');
  for(let i=0;i<6;i++){
    const a=(t+i*13+x+cx)%57/57;
    const v=round(h*a*a);
    fill(g,x-1+(i*7)%width,y+v,1,Math.min(h-v,2+6*a),c+'d9')
  }
  spray(g,x,y+h,width+5,t,c)
}
function ripples(g,x,y,w,t,c){
  for(let i=0;i<3;i++){
    const a=(t+i*33)%99/99,r=a*w;
    g.save();g.globalAlpha*=.8*(1-a);
    for(let s of [-1,1]){
      fill(g,x+s*r-(s<0?6:0),y+2*a,7,1,c);
      fill(g,x+s*r*.7-3,y+4*a,5,1,c)
    }
    g.restore()
  }
}
function water(g,x,y,width,h,t,cx,cy,lava){
  const left=Math.max(0,x),right=Math.min(G.ww,x+width);
  if(right<=left||y<0||y>=G.wh)return;
  g.save();
  if(lava){
    const w=Math.min(80,right-left);
    for(let i=x+6;i<x+width;i+=120){
      if(i<-80||i>G.ww)continue;
      cinders(g,i+round(w/2),y,w,t+i-x);
      fill(g,i,y+2,Math.min(w,x+width-i),1,'#f67332ae')
    }
    g.restore();return;
  }
  const depth=Math.max(0,Math.min(52,h-3,y,G.wh-y-2));
  if(depth>3){
    for(let origin=left;origin<right;origin+=960){
      const w=Math.min(960,right-origin);
      const im=sample(g,origin-4,y-depth,w+8,depth);
      g.save();g.translate(origin,y+2);g.scale(1,-1);
      for(let j=0;j<depth;j+=2){
        const dx=round(sin(.055*t+j*.47)*2+sin(j*.7-t*.09));
        g.globalAlpha=.38*(1-j/depth);
        g.drawImage(im,4+dx,Math.max(0,depth-2-j),w,2,0,-j-2,w,2)
      }
      g.restore()
    }
    const surface='#80d6ee';
    for(let j=0;j<8;j++){
      const pitch=73+4*j,drift=round(t*(j%2?.28:-.17));
      const offset=((drift+j*47+cx*-1)%pitch+pitch)%pitch;
      for(let i=offset;i<right;i+=pitch)if(i>=left){
        const v=sin(j*13+(i+cx)*.079+t*.041),u=3+j*4+round(v*2);
        if(u>=depth)continue;
        fill(g,i,y+u,Math.min(right-i,5+4*v),1,v>.8?surface+'85':surface+'40')
      }
    }
  }
  // Capillary waves at the interface. The trough stays tied to the
  // actual liquid height even as the camera crosses a strip boundary.
  for(let i=x+7;i<x+width-14;i+=29){
    if(i<-22||i>G.ww)continue;
    const a=t*.051+(i+cx)*.23;
    if(sin(a)<-.3)continue;
    const b=i+round(4*cos(a));
    fill(g,b,y+2+sin(a),9+5*sin(a),1,'#9bdfffbc');
    fill(g,b+3,y+5+sin(a*2),4,1,'#82c6ef9c')
  }
  const p=G.player;
  if(p&&p.x-cx>=left&&p.x-cx<right&&p.y>=y+cy-2&&p.y<=y+cy+h+48){
    g.beginPath();g.rect(left,y-16,right-left,16+h);g.clip();
    ripples(g,p.x-cx,y+1,27,t,'#b5e1f4');
    if(Math.abs(p.vx)>.5||Math.abs(p.vy)>1)spray(g,p.x-cx,y,18,t,'#d1f5f6')
  }
  g.restore()
}
function alembic(g,x,y,t,cx,cy){
  // The retort is behind the scales. Mask the iron suspension wire and
  // the near lip of the pan rather than painting over either of them.
  g.save();g.beginPath();g.arc(x,y,64,0,tau);g.clip();
  g.beginPath();g.rect(x-66,y-66,61,119);g.rect(x-3,y-66,69,131);g.clip();
  fill(g,x-66,y-65,132,131,'#112e20');
  for(let j=-65;j<=65;j+=2){
    const dy=round(sin(t*.066+j*.074)*2+sin(j*.13-t*.041));
    fill(g,x+j,y+dy,2,65-dy,'#398443');
    fill(g,x+j,y+dy,2,3,'#aff26a');
    fill(g,x+j,y+dy+3,2,14,'#66b83a')
  }
  for(let i=0;i<27;i++){
    const span=63+i*17%61,a=(t+61*i)%span/span;
    const X=x-50+(i*37)%99+3*sin(10*a+i),Y=y+(1-a)*(56-(i%3)*5)-2;
    const r=1+round(a*(1+i%3));
    fill(g,X-r+1,Y-r,2*r-1,2*r+1,'#226637');
    fill(g,X-r,Y-r+1,2*r+1,2*r-1,'#226637');
    if(r>2)fill(g,X+r-2,Y+r-1,2,1,'#86da50');
    fill(g,X-r+1,Y-r,2*r-1,1,'#cafc8e');fill(g,X-r,Y-r+1,1,r,'#92d35c');
    if(a>.92)fill(g,X-3,Y-2,7,1,'#d4ffa4')
  }
  for(let i=0;i<8;i++){
    const u=(i*31+t)%103/103;
    fill(g,x+sin(u*11+i)*14-10,y-5-52*u,2,2,'#86c86c91')
  }
  for(let j=-41;j<41;j++){
    const u=Math.sqrt(62*62-j*j);
    fill(g,x-u,y+j,2,1,'#cef78e96');
    if(j<-8)fill(g,x+u-6,y+j,3,1,'#ecffae5a')
  }
  sheen(g,x,y,61,61,t*1.5+3*cx+cy,'#e9ffd8');
  g.restore();
  radiance(g,x,y,106,'#64ff55',.15+.055*sin(t*.071))
}
// Small glass receivers use a cropped interior so the brass collar,
// condensation coil and the real rim stay in the original artwork.
function receiver(g,x,y,t,cx,cy){
  const time=t+x+cx+y+cy;
  g.save();g.beginPath();g.arc(x,y,38,0,tau);g.clip();
  fill(g,x-38,y-38,76,76,'#17351d');
  for(let j=-38;j<38;j+=2){
    const dy=round(1.3*sin(time*.06+j*.096)+sin(j*.17-time*.04));
    fill(g,x+j,y+dy,2,39-dy,'#31622f');
    fill(g,x+j,y+dy,2,12,'#497c23');
    fill(g,x+j,y+dy,2,2,'#a4de59')
  }
  for(let i=0;i<12;i++){
    const period=59+(i*29)%53;
    const p=(time+37*i)%period/period;
    const X=x-27+(i*31)%54+2*sin(7*p+i),Y=y+(1-p)*(32-i%5)-2;
    const r=1+round(p*(i%3));
    fill(g,X-r,Y-r+1,2*r+1,2*r-1,'#235120');
    fill(g,X-r+1,Y-r,2*r-1,1,'#cdff85');
    fill(g,X-r,Y-r+1,1,r,'#82d352');
    if(p>.9)fill(g,X-2,Y-1,5,1,'#ddfe9e')
  }
  for(let i=0;i<6;i++){
    const p=(time+41*i)%129/129;
    fill(g,x-15+i*5+3*sin(9*p+i),y-4-27*p,1+i%2,2,'#a7f38a91')
  }
  for(let j=-10;j<=10;j++){
    const span=round(6*Math.sqrt(1-j*j/106));
    fill(g,x+19-span+j*.13,y-18+j,2*span,1,'#cafa7194')
  }
  for(let j=-31;j<=31;j++){
    const edge=Math.sqrt(37*37-j*j);
    fill(g,x-edge,y+j,2,1,j<4?'#a7f77d8e':'#baf45255');
    fill(g,x+edge-4,y+j,5,1,'#0b262e59')
  }
  sheen(g,x,y,37,37,t+3*cx+cy,'#e6ffbf');
  g.restore();
  radiance(g,x,y+6,54,'#89f66a',.07+.035*sin(time*.07))
}
function mirror(g,x,y,t,cx,cy){
  const p=G.player;
  if(p&&!p.gone&&Math.abs(p.x-cx-x)<165){
    const a=ART.atlases.hero?.anims[p.pose?.anim||p.over||p.anim];
    if(a){
      g.save();g.beginPath();g.ellipse(x,y,74,98,0,0,tau);g.clip();
      const tick=p.pose?.t??p.atk?.t??(p.over&&p.over!=='castRun'?p.castAt:p.at);
      g.globalAlpha=.52;
      // Flip the context, so the reflection can reuse the exact dressed
      // frame and facing that the character will draw this tick.
      g.translate(2*x,0);g.scale(-1,1);
      heroAs(g,a.frames[animAt(a,tick||0)[0]],p.x-cx,p.y-cy-4,p.face<0,scarfLook(),coatShown(),bootsShown());
      g.restore()
    }
  }
  sheen(g,x,y,74,98,t*1.25+3*cx+cy,'#d6f8ff')
}
function drift(g,x,y,w,h,t,c,kind){
  const falling=kind==='petals'||kind==='snow';
  for(let i=0;i<18;i++){
    const a=(t+i*113)%(185+(i*19)%151)/(185+(i*19)%151);
    const u=x+(i*73%w)+sin(9*a+i)*12,v=y+(falling?a:1-a)*h;
    g.save();g.globalAlpha*=sin(Math.PI*a)*(.57+.28*sin(a*19+i));
    fill(g,u,v,kind==='petals'?3:1+i%2,1,c);
    if(kind==='petals')fill(g,u+sin(a*18)*2,v+1,2,1,c);
    else if(i%5===0)fill(g,u,v-1,1,3,c);
    g.restore()
  }
}
function landmark(g,entry,t,cx,cy,c){
  const [type,u,v,a,b,color=c]=entry,x=u-cx,y=v-cy;
  if(x+(a||110)+120<0||y+(b||128)+120<0||x>G.ww+160||y>G.wh+180)return;
  switch(type){
    case 'receiver':
      if(G.room.id==='lab_2c'){
        // The urn handle and the red jar are on the near shelf.
        g.save();g.beginPath();g.rect(0,0,G.ww,G.wh);
        g.rect(124-cx,325-cy,17,4);g.rect(124-cx,329-cy,19,3);
        g.rect(124-cx,332-cy,21,8);g.rect(458-cx,260-cy,30,12);
        g.clip('evenodd')
      }
      receiver(g,x,y,t,cx,cy);
      if(G.room.id==='lab_2c')g.restore();
      break;
    case 'retort':alembic(g,x,y,t,cx,cy);break;
    case 'mirror':mirror(g,x,y,t,cx,cy);break;
    case 'smoke':case 'steam':plume(g,x,y,a,t+u,color,type==='smoke');break;
    case 'coals':cinders(g,x,y,a,t+u);break;
    case 'glass':sheen(g,x,y,a,b,t+3*cx+cy,color);break;
    case 'pinion':
      // The clock dial lies in front of its two drive gears.
      g.save();g.beginPath();g.rect(0,0,G.ww,G.wh);
      g.moveTo(1065-cx,611-cy);g.arc(960-cx,611-cy,105,0,tau);g.clip('evenodd');
      metal(g,x,y,a,t+7*(cx+cy),color);g.restore();break;
    case 'rim':metal(g,x,y,a,t+7*(cx+cy),color);break;
    case 'pour':stream(g,x,y,a,t,color,b,cx);break;
    case 'eddy':ripples(g,x,y,a,t,color);break;
    case 'foam':spray(g,x,y,a,t,color);break;
    case 'pool':water(g,x,y,a,b,t,cx,cy,false);break;
    case 'flare':radiance(g,x,y,a,color,.17+.06*sin(t*.086));break;
    case 'drip':{
      const f=(t+u)%93/93;
      if(f<.68)fill(g,x,y+a*(f/.68)**2,1,4,color);
      else {const d=(f-.68)*40;fill(g,x-d,y+a,Math.max(1,d*.8),1,color);fill(g,x+d*.3,y+a,Math.max(1,d*.8),1,color)}
      break
    }
    case 'pointer':{
      const angle=Math.floor(t/60)*tau/60;
      for(let n=0;n<a;n++)fill(g,x+n*sin(angle),y-n*cos(angle),1,1,color);
      fill(g,x-2,y-2,5,5,color);break
    }
    case 'ray':{
      const length=round(a*.45),lean=sin(t*.014)*5;
      g.save();g.globalAlpha*=.055+.022*sin(t*.021+u);
      for(let j=0;j<a;j+=2)fill(g,x-j*.29+lean,y+j,b+round(j*.14),2,color);
      g.restore();drift(g,x-length*.44,y,b,a,t,color,'dust');break
    }
    default:drift(g,x,y,a,b,t,color,type)
  }
}

export function animateRoom(g,cx,cy){
  const r=G.room,profile=accents[r.area]||accents[r.theme]||accents[r.id];
  if(!profile||motion?.matches)return;
  const [color,rooms]=profile;
  g.save();g.imageSmoothingEnabled=false;
  const events=rooms[r.id];
  if(events)for(const fx of events)landmark(g,fx,G.tick,cx,cy,color);
  g.restore()
}

export function animateSurfaces(g,cx,cy,lights){
  const r=G.room,profile=accents[r.area]||accents[r.theme]||accents[r.id];
  if(!profile||motion?.matches)return;
  const t=G.tick;
  g.save();g.imageSmoothingEnabled=false;
  if(r.liquids)for(const l of r.liquids){
    water(g,l.x0*16-cx,l.y0*16-cy,(l.x1-l.x0+1)*16,(l.y1-l.y0+1)*16,t,cx,cy,l.kind==='lava')
  }
  // Only lit, nearby wicks. Broken props lose their light immediately.
  let count=0;
  for(const l of lights){
    if(l.draw||!Number.isFinite(l.cy)||l.x<cx-40||l.x>cx+G.ww+40||l.cy<cy-40||l.cy>cy+G.wh+40)continue;
    const phase=t+l.x*17+l.cy*3,X=l.x-cx,Y=l.cy-cy;
    const power=.087+.022*sin(phase*.12)+.017*sin(phase*.24);
    radiance(g,X,Y,l.big?54:33,'#ff8b37',power);
    if(phase%121<42){
      const p=phase%121;
      fill(g,X+sin(p*.14)*3,Y-p*.62,1,1,p<18?'#ffd576':'#e98c407d')
    }
    if(++count>=14)break
  }
  g.restore()
}

