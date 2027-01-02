// The drowned chapel. Coordinates are in HUD pixels. Source plates are baked in
// tools/art/title/drowned.mjs. The pool samples the completed chapel BEFORE the
// bank, name and controls are drawn, so it can reflect the beating heart.
import { askPic, canvasOf, veil } from './assets.js';

const { round, floor, sin, cos, min, max, abs, PI } = Math;
const TAU = 2 * PI, night = '#04030c';
const clamp = v => max(0,min(1,v));
const ease = v => (v = clamp(v), v*v*(3-2*v));
const fract = v => v-floor(v);
const rand = i => fract(sin(i*127.1+13.8)*43758.5453);
const crimson = ['#2a0410','#5e0818','#981020','#d42a2a','#ff7a6a','#ffe3c6'];
const gold = ['#6b4421','#b58d3e','#dcbf6c','#fff6c4'];
const blue = ['#0c1632','#152850','#234474','#2e6c94','#5296b4','#8cc4d2','#cceeee'];
const names = ['nave','rose','ventricles','guard','ciborium','vespers','chains','brier_l','brier_r','moths','incense'];
let P, mirror;
export function loadScene() {
  const kit = P = {};
  for (const name of names) askPic('assets/title/'+name+'.png', im => {
    if (P === kit) kit[name] = im;
    else im.close?.();
  }, () => {});
}
export function dropScene() {
  for (const im of Object.values(P || {})) im.close?.();
  P = null;
  if (mirror) mirror.width = mirror.height = 0;
  mirror = null;
}

function dot(c,x,y,color,w=1,h=1) {
  c.fillStyle = color;
  c.fillRect(round(x),round(y),w,h);
}
function flare(c,x,y,l,colors=gold) {
  if(l<1) return;
  const n = colors.length-1;
  for(let i=0;i<l;i++) {
    const a = colors[max(1,n-floor(i*3/l))];
    dot(c,x-i,y,a,i*2+1);
    dot(c,x,y-i,a,1,i*2+1);
  }
  dot(c,x-1,y,colors[n],3); dot(c,x,y-1,colors[n],1,3);
}
function candle(c,x,y,h,t,i) {
  const w=3+(i%2), f=sin(t*0.18+i*5)+0.5*sin(t*0.39+i), a=round(f*0.72);
  dot(c,x-1,y,night,w+2,h);dot(c,x,y,'#8a5a55',w,h);dot(c,x,y,'#e4c690',w-1,h-2);
  dot(c,x,y,'#fff3a8',w-1,1);dot(c,x+1,y,'#efe4c4',1,round(h*0.42));
  dot(c,x+1,y-2,night,1,2);
  dot(c,x,y-5,'#c83a0c',3,4);dot(c,x+a+1,y-7+round(f),'#f47a18',1,4);
  dot(c,x,y-4,'#ffc23c',3,2);dot(c,x+1,y-5,'#fff3a8',1,4);
  if(f>0.5) dot(c,x-1,y-3,'#f47a18');
}

// A narrow travelling crest on the rose. A stroke of the bell lights all twelve
// sections. Three steady pairs remain lit, one pair for each selected journey.
function windowLight(c,X,Y,t,turn,slot,leave,still) {
  if (!P.vespers) return;
  const wax=turn<0?0:ease((turn-4)/30), wane=turn<0?0:ease((turn-36)/29);
  const wave=still || turn>=0 ? 0:fract((t+150)/435);
  c.save(); c.beginPath();
  for(let i=0;i<12;i++) {
    const centre=(i-3)*TAU/12;
    const selected=slot>=0 && (i===(slot*2+10)%12 || i===slot*2+4);
    const span=max(wax-(selected?0:wane),ease(leave/26),0.88*max(0,1-abs(wave*17-i-1)*0.66));
    if(span<=0) continue;
    const h=span*PI/12;
    c.moveTo(X,Y); c.arc(X,Y,97,centre-h,centre+h); c.closePath();
  }
  c.clip(); c.drawImage(P.vespers,X-122,Y-122); c.restore();
}

// Blood rises in two counterwound streams. Each bead leaves the bowl slowly,
// then accelerates toward a different vessel. The nearer strand passes in front.
function blood(c,X,Y,lip,t,beat,near) {
  for (let i=0;i<(near?13:34);i++) {
    const s=i%2?1:-1, r=rand(i+23), u=fract(t/(105+42*r)+i*0.619+(near?0.3:0));
    const v=u*u*0.55+u*0.45;
    const d=(near?30:37)+r*14;
    const theta=PI*v;
    const x=X+s*(sin(theta)*d+(1-v)*(r-0.5)*45+v*13+sin(v*7+t/27+i)*2);
    const y=lip-(lip-Y+29)*v;
    const w=r>0.64?3:r>0.23?2:1, h=round((1+v*2+r*1.5)*(1+beat*0.3));
    dot(c,x-1,y+1,crimson[0],w+1,h); dot(c,x,y,crimson[near?3:2],w,h);
    dot(c,x,y,crimson[beat>0.55?5:4],1,max(1,h-2));
    if(w===3) dot(c,x+1,y-1,crimson[4],1,2);
  }
  if(!near) for(let i=0;i<9;i++) {
    const v=fract(t/48+i*0.111), x=X+sin(v*6+t/19)*3+8*v;
    dot(c,x-1,lip-(lip-Y-35)*v,crimson[2],3,3);
    dot(c,x,lip-(lip-Y-35)*v,crimson[4],1,2);
  }
}

function water(c,X,y,w,h,t,beat,stroke) {
  const depth=h-y;
  if(depth<=0) return;
  // One bounded scratch surface. Reading a canvas back into itself for every
  // scanline makes mobile browsers flush their drawing queue on every row.
  if(!mirror) mirror=canvasOf(w,h);
  if(mirror.width!==w || mirror.height!==h) { mirror.width=w; mirror.height=h; }
  const m=mirror.getContext('2d');
  m.drawImage(c.canvas,0,0);
  for(let j=0;j<depth;j++) {
    const a=j/depth, sy=max(0,y-1-round(j*2.36+sin(j*0.47-t*0.05)*3+sin(j*1.48+t/17)*1.8));
    const wave=sin(j*0.73+t/15)*2+sin(j*0.34-t/24)*3+sin(j*1.28+t/14)*2;
    const dx=round(wave*(0.48+1.15*a));
    dot(c,0,y+j,night,w);
    if(j%3!==1 && j%7!==3) c.drawImage(mirror,0,sy,w,1,dx,y+j,w,1);
  }
  veil(c,0,y,w,depth,night,3);
  for(let i=0;i<3;i++) veil(c,0,y+floor(depth*(0.26+0.26*i)),w,depth,night,4+i*3);
  for(let i=0;i<156;i++) {
    const d=rand(i*5), px=X+(rand(i+121)-0.5)*w*1.4, glint=sin(t*0.032+i*6.1);
    const j=round(d*depth+sin(i+t*0.018));
    const a=abs(px-X), hot=a<18+d*13, tone=hot?crimson:blue;
    const col=glint>0.48 ? tone[hot?2+round(beat*2):a<85?3:1] : night;
    dot(c,px+8*sin(i+t/46),y+j,col,2+floor(rand(i*34)*19));
  }
  // Concentric wave packets move out from the foot of the font.
  for(let i=0;i<3;i++) {
    const p=i===2?stroke/66:fract(t/135+i*0.5);
    if(p<0||p>=1) continue;
    const r=26+(i===2?260:96)*p;
    for(let j=0;j<72;j++) {
      if(sin(j*4+t/13)<-0.47) continue;
      const a=j*PI/72, k=sin(a)*p;
      dot(c,X+cos(a)*r,y+1+k*depth*0.71,(i===2?gold:blue)[i===2?round(3*(1-p)):round(4-2*p)],1+round(sin(a)*r*0.043));
    }
  }
}

function petals(c,X,Y,w,h,t,stroke) {
  for(let i=0;i<48;i++) {
    const r=rand(i), q=fract((t+1000*r)/(320+r*650)), x=round(w*rand(i+62)-q*65+24*sin(8*q+i)), y=round(q*h+6*sin(21*q+i));
    if (i%4) { dot(c,x,y,(i%3?gold:blue)[1+round(1+sin(i+t*0.044))],i%5===0?2:1); continue; }
    const v=sin(q*36+i), b=round(1+abs(v)*3), z=round(1+abs(cos(q*24))*2);
    dot(c,x,y,crimson[2],b,z); dot(c,x+1,y-1,crimson[3],b,1); dot(c,x+(v>0?b:0),y-2,crimson[4]);
  }
  if(stroke<0 || stroke>66) return;
  for(let i=0;i<82;i++) {
    const a=i*2.4, p=stroke/66, d=(1-(1-p)**3)*(56+rand(i+12)*144), x=X+d*cos(a), y=Y+d*sin(a)+p*p*55;
    if (p>0.5+rand(i)*0.5) continue;
    dot(c,x,y,(i%2?gold:crimson)[round(3-2*p)],1+round(3*(1-p)),2);
    dot(c,x,y-1,gold[3]);
  }
}

export function drawScene(c,{vw:w,vh:h,x:X,t,turn,slot,leave,still,closing=0}) {
  dot(c,0,0,night,w,h);
  if(!P) return;
  if(still) { t=115; turn=turn<0?-1:75; }
  const stroke=still || turn<5?-1:turn-5, pan=max(closing,ease(stroke/38));
  const Y=round(h*0.39)-round(5*pan), lip=Y+min(72,round(h*0.254)), pool=min(lip+44,round(h*0.79));
  const phase=t%83, pulse=(d,len)=>max(0,1-abs(phase-d)/len)**2;
  const beat=max(pulse(10,9),0.61*pulse(24,8),stroke>0?1-ease(stroke/23):0,ease(leave/25));
  const put=(n,x,y)=>{ if(P[n]) c.drawImage(P[n],round(x),round(y)); };
  put('nave',X-584,Y-198+round(pan*4));
  put('rose',X-122,Y-122);
  windowLight(c,X,Y,t,turn,slot,leave,still);
  if (P.incense) {
    for(let i=0;i<2;i++) {
      const dx=floor(t/(i?8:15)+192*i)%512;
      for(let x=-dx;x<w;x+=512) put('incense',x,pool-54+i*12);
    }
  }
  put('chains',X-570,Y-194-round(9*pan));
  const opening=still?(turn<0?0:1):max(closing,ease(stroke/37),0.12*(1+sin(t/45)),ease(leave/18));
  const index=round(16*opening);
  if(P.guard) c.drawImage(P.guard,index%6*232,floor(index/6)*224,232,224,X-116,lip-180,232,224);
  put('ciborium',X-93,lip-12);
  for(const s of [-1,1]) for(let j=0;j<5;j++) {
    const x=X+s*(61+j*7), y=pool-(j%3)*3, size=[16,27,19,11,14][j];
    dot(c,x-3,y-3,night,11,8); candle(c,x,y-size,size,t,j+s*11);
  }
  const y=Y+round(3*sin(t/41))-round(4*pan);
  blood(c,X,y,lip,t,beat,false);
  if(P.ventricles) c.drawImage(P.ventricles,100*round(7*beat),0,100,110,X-50,y-54,100,110);
  blood(c,X,y,lip,t,beat,true);
  flare(c,X-22,y-15,round(beat*6));
  flare(c,X+20,y+27,round(pulse(24,8)*4));
  if(stroke>0 && stroke<49) {
    for(let i=0;i<12;i++) {
      const a=i*PI/6, d=stroke*2.33;
      flare(c,X+d*cos(a),Y+d*sin(a),round(sin(stroke*PI/49)*4));
    }
  }
  water(c,X,pool,w,h,t,beat,stroke);
  const bank=round(11*pan), edge=max(0,round((270-h)*0.7));
  put('brier_l',-24-bank-edge*0.42,h-152+edge*0.23);
  put('brier_r',w-208+bank+edge*0.42,h-152+edge*0.23);
  petals(c,X,Y,w,h,t,stroke);
}

// A visitor from the cloister. The downstroke is a keyed sheet, with a slower
// cycle at rest. The bell scatters a clutch of smaller moths out of the rose.
export function drawMoths(c,t,turn,X,Y,lx,ly,still) {
  if(!P?.moths) return;
  // Keep the flight that was in progress at the bell. Never start another
  // cycle while the journey list is opening, even if the idle clock wraps.
  const phase=turn<0 ? t%700 : (t-turn)%700+turn;
  const v=ease(phase/197), go=max(ease((phase-450)/125),ease((turn-4)/75));
  const perchX=lx+14, perchY=ly-3, u=1-v;
  const x=perchX-u*(perchX+28)+u*65*sin(phase/41)+go*182;
  const y=perchY+u*(26+29*cos(t/26))-36*sin(v*PI)-go*(perchY+36);
  const rest=!go && v===1;
  if(!still && turn<98 && y>-18) {
    const k=rest?round(2+1.2*sin(t/27)):floor(t/1.75)%12;
    c.drawImage(P.moths,k*40,0,40,32,round(x)-20,round(y)-15,40,32);
  }
  if(turn<4 || turn>156 || still) return;
  for(let i=0;i<18;i++) {
    const f=(turn-4-24*rand(7*i))/(82+58*rand(i));
    if(f<0 || f>=1) continue;
    const a=i*2.4, q=f*(1.7-f*0.7);
    const px=X+round((22+q*225)*cos(a)+14*sin(16*f+i));
    const py=Y+round(28*sin(a)+q*67*sin(a)-238*q*q+9*cos(18*f+i));
    const span=round(2.5+2*sin(0.36*t+i)), tip=round(cos(0.36*t+i)*3);
    for(const s of [-1,1]) {
      dot(c,px+(s<0?-span:1),py+tip,blue[6],span,2);
      dot(c,px+s,py+round(tip*0.5),gold[3],1,2);
    }
    dot(c,px,py,night,1,3);
  }
}
