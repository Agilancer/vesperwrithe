// The drowned chapel. The vanishing point and the centre of the rose are fixed to
// the Heartfont. The camera may crop the arcade, never the heart or the lettering.
// Run node tools/art/title.mjs assets/title to bake the whole set.
import { Img, clamp, fbm, vnoise, hash, bayer, lerp } from '../px.mjs';
import { ENV as E, HERO as H, GORE as G } from '../palette.mjs';
const { abs, min, max, sin, cos, sqrt, round, floor, hypot, atan2, PI } = Math;
const tau = 2 * PI, night = E.sky[0];
const steel = [night, E.iron[0], E.iron[1], E.iron[2], E.iron[3], E.iron[4], E.iron[5], H.steel[3], E.ice[6]];
const blue = [night, E.sky[1], E.water[0], E.sky[2], E.water[1], E.sky[3], E.water[2], E.ice[1], E.water[3], E.ice[2], E.ice[3], E.ice[4], E.ice[5], E.ice[6], E.moon[3]];
const brass = [night, E.bronze[0], E.bronze[1], E.bronze[2], E.bronze[3], E.bronze[4], E.bronze[5], E.bronze[6], E.gold[5]];
const ruby = [night, G.blood[0], E.carpet[1], G.blood[1], E.carpet[2], G.blood[2], G.blood[3], E.glassR[3], G.blood[4], H.skin[3], E.moon[3]];
const pick = (r,n) => r[clamp(round(n),0,r.length-1)];
const arc = (I,x,y,r,a,b,c) => {
  let u = x + r*cos(a), v = y + r*sin(a);
  const steps = Math.ceil(abs(b-a)*r);
  for(let i=1;i<=steps;i++) { const t=lerp(a,b,i/steps), X=x+r*cos(t), Y=y+r*sin(t); I.line(u,v,X,Y,c); u=X; v=Y; }
};
const ring = (I,x,y,r,c) => arc(I,x,y,r,0,tau,c);
const diamond = (I,x,y,w,h,c) => I.poly([[x,y-h],[x+w,y],[x,y+h],[x-w,y]],c);
const path = (I,pts,c) => pts.slice(1).forEach(([x,y],i)=>I.line(...pts[i],x,y,c));

// Ogee arches set into the long side of the choir, receding into the flooded nave.
function nave() {
  const W=832, Y=198, X=584, I=new Img(W,352);
  const bay=(x,y,w,top,light) => {
    const u=abs(x)/w, v=(y-top)/w, t=max(0,1.7-v);
    if (v<0 || u>1) return 0;
    const arch=hypot(u+0.84,t)-1.84;
    if(arch>0.08) return 0;
    if(arch>0.025) return 1.3;
    if(arch>-0.05 || u<0.055 || v>2 && abs((v*0.58)%1-0.5)<0.02) return -1;
    const rose=hypot(u,v-1.18);
    if(abs(rose-0.36)<0.06 || hypot(abs(u-0.47)+0.55,max(0,2.15-v))>0.98 && rose>0.38) return -0.65;
    return light*(0.35+0.5*vnoise(x/6,y/14,26)+0.38*(1-clamp(v/5)));
  };
  I.fill(0,0,W-1,I.h-1,(i,j)=>{
    const x=i-X, y=j-Y, X0=abs(x), d=hypot(x,y);
    const soot=fbm(i/36,j/40,16)-0.5, fog=fbm(i/65,j/13,91)-0.5;
    const dark=clamp((X0-95)/110), rim=clamp((148-X0)/48);
    let l=1.7+2.2*soot+1.1*clamp((y+90)/96)+2.4*rim;
    const ven=abs(((X0+3)%12)-6);
    if(X0<102) {
      l+=bay(((x+12+240)%24)-12,y,10,42-0.001*x*x,4.6);
      if(y<50) l+=bay(((x+18+252)%36)-18,y,15,-147,2);
      if(ven<1.5) l-=1;
    } else {
      const u=Math.log((X0-19)/76)*2.07, a=(u%1-0.5)*2;
      const w=(X0-19)/5, v=(y-97)*19/w+98;
      l+=bay(a*19,v,19,-37,3.3)*(1-dark*0.7);
      if(abs(a)>0.83) l+=(abs(a)<0.86?1.4:-1.8);
      if(v< -25) l-=1.3;
    }
    const shaft=sin(0.07*(x+0.68*y))+0.38*sin(0.18*(x+0.68*y));
    l+=clamp(1-abs(x+0.68*y+48)/99)*max(0,shaft+0.5)*1.4;
    l+=clamp(1-abs(y-87)/44)*(1.35+5*fog);
    l-=dark*(1.2+clamp(1-abs(y)/75));
    if(d<120) l+=2.6*clamp((117-d)/41);
    return pick(blue,l+0.35*(bayer(i,j)-0.5));
  });
  // Deeply rebated piers to either side. Each little shaft has a base, an
  // abacus and interrupted stripes of light on the rounding.
  for(const s of [-1,1]) for(const [u,w,top,foot] of [[102,6,-56,87],[153,10,-74,101],[255,16,-99,122],[369,27,-144,135],[561,40,-173,149]]) {
    const x=X+u*s, y=Y+top, h=foot-top;
    for(let i=-w;i<=w;i++) {
      const a=i/w;
      const v=(1-abs(a))*1.8+1.3*sin(3*PI*a)+0.8*sin(8*PI*a)-s*a+0.3;
      for(let j=-95;j<h+35;j++) {
        const m=j<0?1.5:0, seam=j>0 && (j%(2*w+7))<1;
        I.px(x+i,y+j,pick(blue,v+(u<180?1:0)+vnoise(x+i,j/15)*1.35-m-(seam?1.4:0)));
      }
    }
    for(const b of [0,h-13]) for(const [dy,ext,l] of [[0,4,1],[1,4,5],[2,4,1],[3,3,3],[4,2,1],[5,1,4],[8,1,1],[9,1,3],[11,1,1]]) {
      for(let i=-w-ext;i<=w+ext;i++) I.px(x+i,y+b+dy,pick(blue,l-2*hash(i>>2,b)-s*i/w));
    }
  }
  return I;
}

// Twelve paired lancets. Local coordinates in one sector give stone ribs of
// constant weight even on the diagonal. Solder seams cross the coloured glass.
function windowRose(on) {
  const I=new Img(244,244), C=122, step=tau/12;
  I.fill(0,0,243,243,(x,y)=>{
    const u=x-C,v=y-C,r=hypot(u,v), a=atan2(v,u)+2*PI+PI/2, f=(a+step/2)%step-step/2;
    const i=floor(a/step+0.5), p=r*cos(f), q=abs(r*sin(f)), b=step/2-abs(f);
    const stone=fbm(x/5,y/6,26), light=0.5-(0.2*u+0.5*v)/max(1,r);
    const tint=vnoise(floor(x/3),floor(y/3),82);
    if(r>117) return 0;
    if(r>88) {
      const z=r-88, j=floor(z), m=(a*24/PI)%1;
      const band=[1,3,8,5,1,2,3,6,3,1,2,3,3,4,4,3,2,1,4,5,3,2,2,3,1,1,2,3,2,1][j];
      const chisel=(m<0.044 || m>0.967) && z>7;
      if(z>9 && z<18 && abs(m-0.5)*2+abs(z-13.5)/4<0.9) return pick(on?brass:blue, (on?6:4)+sin(i)*1.4+2*stone);
      return pick(blue,band+2.5*(stone-0.55)+1.5*light-(chisel?2:0));
    }
    const rose=hypot(p-68,q), petal=hypot(p-68,q-7.2);
    const upper=hypot(q+23,max(0,p-59))-38;
    const lower=hypot(q+18,max(0,58-p))-32;
    const heart=hypot(r*cos(b)-80,r*sin(b));
    const foil=hypot(abs(p-68)-5.2,q);
    let distance=min(88-r,r*sin(b)-1.5,abs(r-38)-1.7);
    if(r>37) {
      distance=min(distance,abs(upper)-1.3,abs(lower)-1.2,abs(rose-13)-1.2);
      if(rose<13) distance=min(distance,abs(min(foil,petal)-5.5)-0.65);
      if(p<56) distance=min(distance,q-0.85,abs(hypot(q-6.6,max(p-49,0))-5.2)-0.6);
      if(heart<8) distance=abs(heart-5)-1.3;
      if(p>81 && q>6 && heart>8) distance=min(distance,abs(hypot(q-10,p-83)-3)-0.75);
    }
    if(distance<=0) return pick(blue,1+2*light+stone*2);
    if(distance<1.1) return pick(blue,5+light*3+stone);
    const seam=(r+sin(f*33)*1.5)%8<0.82 || (a*36/PI+0.13*sin(p/4))%1<0.05;
    let l=9.1+2.4*stone+tint+0.85*cos(i*5)+1.8*light-1.7*clamp((r-55)/34)-(seam?2.9:0);
    if(rose<4.4 || (p>77 && q<2.5) || heart<3.7) return pick(brass,l-4);
    if(on) return pick((r>76 || rose<13)?brass:ruby,l-3.4);
    return pick(blue,l);
  });
  return I;
}

// Hanging votive chains cast in alternating flat and turned links.
function chains() {
  const I=new Img(800,300), X=570,Y=194;
  const chain=(ax,ay,bx,by,sag,size) => {
    const count=round((hypot(ax-bx,ay-by)+0.8*sag)/(4.6*size));
    const point=t=>[X+lerp(ax,bx,t),Y+lerp(ay,by,t)+sag*4*t*(1-t)];
    for(let j=0;j<count;j++) {
      const [x,y]=point(j/count),[u,v]=point((j+1)/count),l=hypot(u-x,v-y);
      const dx=(u-x)/l,dy=(v-y)/l,w=size*(j%2?0.6:1.5),e=size*0.74;
      const pts=[[x-e*dx,y-e*dy],[x-w*dy,y+w*dx],[u-w*dy,v+w*dx],[u+e*dx,v+e*dy],[u+w*dy,v-w*dx],[x+w*dy,y-w*dx],[x-e*dx,y-e*dy]];
      for(let i=0;i<2;i++) path(I,pts.map(([a,b])=>[a,b+i]),night);
      path(I,pts.slice(3,6),steel[j%2?2:3]); if(j%3!==0) I.line(u,v-1,u+w*dy,v-w*dx,steel[4]);
    }
  };
  for(const s of [-1,1]) {
    chain(s*220,-193,s*70,31,37,1.2); chain(s*120,-192,s*109,-22,1,0.67);
    chain(s*257,-192,s*91,-76,63,0.78); chain(s*164,-78,s*163,33,0,0.7);
  }
  chain(-495,-176,-91,-153,89,1.0); chain(-472,-153,-223,-121,85,1.6);
  chain(-364,-68,-372,83,2,1.1); chain(-330,-190,-332,-39,3,0.8);
  return I;
}

// Hand-cut ventricular planes. Every key is rasterised again, including the
// mouths of the great vessels and the fine gold repairs across the glass.
function heart(k) {
  const I=new Img(100,110), x0=50, y0=54, pulse=k/7;
  const map=([x,y])=>[round(x0+x*(1+0.093*pulse)+pulse*y*0.032),round(y0+y*(1+0.043*pulse)-1.4*pulse)];
  const facet=(coords,v)=>I.poly(coords.map(map),pick(ruby,v+1.3*pulse));
  const line=(coords,v,r=ruby)=>path(I,coords.map(map),pick(r,v+0.87*pulse));
  const tube=(coords,w) => {
    for(let j=0;j<coords.length-1;j++) {
      const [ax,ay]=map(coords[j]), [bx,by]=map(coords[j+1]), len=hypot(bx-ax,by-ay);
      for(let n=0;n<=len*2;n++) {
        const x=lerp(ax,bx,n/(2*len)),y=lerp(ay,by,n/(2*len));
        I.ellipse(x,y,w,w,(i,h,u,v)=>pick(ruby,(u<-0.7?8:u<-0.2?5:u<0.4?3:u<0.68?4:2)+pulse));
      }
    }
    const [x,y]=map(coords.at(-1));
    I.ellipse(x,y,w+1,3.6,brass[2]).ellipse(x,y-1,w+1,3.2,brass[6]).ellipse(x,y-1,w-0.5,2,ruby[1]).hline(x-2,x+1,y-3,brass[8]);
  };
  tube([[-18,-8],[-20,-24],[-25,-32]],5);
  tube([[12,-9],[13,-22],[21,-30]],4);
  tube([[-8,-12],[-8,-26],[-3,-33],[4,-33],[10,-26],[10,-18]],7);
  for(const [x,y] of [[-5,-39],[2,-43],[9,-39]]) tube([[x,-28],[x+(x<0?-2:2),y]],3);
  const O=[[-30,-9],[-26,-17],[-17,-21],[-6,-19],[2,-15],[11,-21],[21,-20],[29,-13],[32,-2],[31,9],[26,22],[18,34],[11,41],[1,36],[-12,29],[-24,18],[-31,6]];
  const inner=[[-24,-5],[-16,-12],[-8,-12],[2,-6],[14,-13],[24,-8],[22,6],[17,23],[10,33],[-5,23],[-20,12]];
  const f=(a,b,c,v)=>facet([a,b,c],v);
  facet(O,2);
  for(const [j,p,v] of [[0,0,5],[1,1,7],[2,1,5],[3,2,3],[4,4,5],[5,4,7],[6,5,4],[7,5,6],[8,6,2],[9,6,4],[10,7,3],[11,8,6],[12,8,3],[13,9,3],[14,10,3],[15,10,2],[16,0,3]]) f(O[j],O[(j+1)%17],inner[p],v);
  for(const [j,p,v] of [[1,0,8],[3,1,4],[4,2,5],[4,3,4],[6,4,6],[8,5,4],[10,6,2],[11,7,4],[13,8,5],[14,9,2],[16,10,4]]) f(O[j],inner[p],inner[(p+1)%11],v);
  const A=[-8,4],B=[8,11];
  for(const [j,v] of [6,5,4,6,7,5,6,4,5,3,5].entries()) f(inner[j],inner[(j+1)%11],j<3||j>8?A:B,v);
  f(A,B,inner[3],7);f(A,B,inner[9],6);
  for(const [j,v] of [8,8,5,3,6,8,5,7,4,6,4,7,4,4,2,5,7].entries()) line([O[j],O[(j+1)%17]],v);
  line([inner[0],inner[1],inner[2]],8);line([inner[3],inner[4],inner[5]],8);
  line([inner[6],B,inner[7],inner[8]],7);line([inner[10],A,inner[1]],4);
  tube([[-2,-9],[-2,-17],[2,-23],[14,-28]],4.2);
  // The gold sutures follow the coronary branches.
  for(const P of [
    [[-28,-4],[-19,-5],[-10,-8],[-1,-7],[4,-1],[5,8],[11,17],[10,25],[13,33]],
    [[-3,-7],[8,-5],[13,-8],[22,-8],[29,-4]],[[4,-1],[13,1],[18,5],[25,6],[29,10]],
    [[13,1],[17,-2],[22,-2]],[[10,18],[16,16],[19,12],[25,11]],[[6,9],[3,16],[5,23],[4,27]],
    [[-10,-8],[-12,0],[-19,7],[-21,13]], [[-12,0],[-10,7],[-4,14],[-3,18]], [[-18,6],[-26,4]],
  ]) {
    line(P.map(([x,y])=>[x+1,y+1]),1); line(P,2);
    line(P.slice(0,3).map(([x,y])=>[x,y-1]),5.4,brass);
  }
  for(const [x,y,len] of [[-25,-12,5],[-18,-15,3],[14,-16,4],[26,-7,2],[-28,0,3],[19,26,2],[11,35,2]]) {
    const [a,b]=map([x,y]); I.line(a,b,a+len,b-len+1,ruby[9]).line(a,b+1,a+len-1,b-len+3,ruby[8]);
  }
  return I.outline(ruby[0]);
}

// Wrought ribs. A cubic backbone, with a raised ridge, two bevels, and teeth
// cast along its outside edge. The root stays bolted to the same pin as it opens.
function rib(I,points,w,s,pal=steel,teeth=0) {
  const at=t=>{
    const b=1-t;
    return [0,1].map(i=>b**3*points[0][i]+3*b*b*t*points[1][i]+3*b*t*t*points[2][i]+t**3*points[3][i]);
  };
  const pt=(t,d=0)=>{
    const [u,v]=at(t), [a,b]=at(t+0.001), L=hypot(u-a,v-b)||1;
    return [116+s*(u+(b-v)*d/L),112+v-(a-u)*d/L];
  };
  for(let i=0;i<teeth;i++){
    const t=0.22+i*0.57/teeth, h=w*(1-t*0.57);
    const tip=pt(t+0.086,h*2.55);
    I.poly([pt(t-0.09),tip,pt(t+0.045)],pal[1]);path(I,[pt(t-0.075,h*0.6),tip],pal[5]);
  }
  for(let i=0;i<110;i++) {
    const t=i/110, h=w*sqrt(1-t)*(0.9+0.14*cos(t*13)), off=sin(t*15+w+s);
    for(const [m,n,l] of [[-1,1,0],[-0.82,0.8,2],[-0.45,0.72,3],[0.12,0.47,4],[0.64,0.78,6]]) {
      I.line(...pt(t,m*h),...pt(t,n*h),pick(pal,l+(l>2?off*0.87:0)));
    }
  }
}
function wings(k) {
  const I=new Img(232,224), a=k/16;
  for(const s of [-1,1]){
    const arm=(p,w,metal,n)=>rib(I,p,w,s,metal,n);
    arm([[2,80],[6,48],[66,54],[66,-5]],3,brass,5);
    for(let i=3;i>=0;i--) {
      const q=clamp((a*1.3-0.10*i)), b=q*q*(3-2*q);
      const ex=38-i*4+b*(62-i*5), ey=-71+i*23+b*(6+i*7);
      arm([[6,69],[34+i*4,49],[50+i*6+b*6,-23+i*14],[ex,ey]],6.4-i*0.35,steel,5-i);
      arm([[7,71],[24+i*4,54],[47+i*6+b*5,-22+i*14],[ex,ey]],1.8,brass,0);
    }
    arm([[4,67],[40,45],[63,37],[72,-31]],4.2,steel,4);
    arm([[4,69],[40,45],[61,35],[72,-31]],1.55,brass,0);
    for(const [dx,dy,r] of [[44,35,5],[51,26,3],[58,16,2]]) {
      const x=116+dx*s,y=112+dy;
      I.ellipse(x,y,r+1,r+1,night).ellipse(x,y,r,r,brass[4]).ellipse(x,y-1,r-1,r-1,brass[6]);
      if(r>2) diamond(I,x,y,r-2,r-1,ruby[5]);
    }
  }
  return I;
}

function font(){
  const I=new Img(186,86);
  for(const [y,r,h,pal] of [[65,87,9,steel],[60,80,6,steel],[54,66,6,brass],[47,56,8,steel],[38,31,10,steel],[29,36,9,brass],[24,47,6,steel],[17,53,8,brass],[13,57,6,steel]]) {
    for(let j=0;j<h;j++) for(let i=-r;i<=r;i++){
      const d=i/r, t=Math.asin(d), v=1+cos(10*t)+0.8*sin(17*t)+vnoise(i/3,j/5)*1.3;
      const l=(j===0?4.8:j===1?2.5:j===h-1?0:0.8)+v-1.6*abs(d);
      I.px(93+i,y+j-round(d*d*4),pick(pal,l));
    }
  }
  I.ellipse(93,11,57,6,brass[6]).ellipse(93,11,54,5,ruby[1]).ellipse(93,12,49,3,ruby[5]);
  I.ellipse(93,12,25,2,ruby[7]).ellipse(93,12,10,1,ruby[9]);
  for(let j=-4;j<=4;j++){
    const x=93+round(sin(j*0.34)*46),y=24-round(abs(j)*0.6);
    diamond(I,x,y,6,10,brass[1]); diamond(I,x,y-1,4,8,brass[6]);
    diamond(I,x,y,3,6,brass[2]);diamond(I,x,y-1,2,4,ruby[6]);
  }
  return I.outline(night);
}

// Clusters of wild roses and thorn runners on the near bank.
function brier(s){
  const I=new Img(232,160);
  const rose=(x,y,r,n)=>{
    for(let i=0;i<9;i++) {
      const u=i*2.4+n,v=u+0.32;
      const a=x+r*0.78*cos(u),b=y+r*0.61*sin(u);
      const pts=[[a,b],[a+cos(u-0.6)*r,b+sin(u-0.6)*r],[a+cos(u+0.12)*r*1.62,b+sin(u+0.12)*r*1.42],[a+cos(v)*r,b+sin(v)*r]];
      I.poly(pts,steel[1]);path(I,pts.slice(0,3),steel[i%4===0?4:2]);
    }
    I.ellipse(x,y,r+1,0.8*r+1,night);
    for(let i=0;i<15;i++) {
      const a=i*2.4+n, d=r*(1-0.061*i), p=(da,b)=>[x+d*b*cos(a+da),y+d*b*0.83*sin(a+da)];
      const edge=[p(-1,0.42),p(-0.55,0.88),p(-0.13,1.05),p(0.19,0.94),p(0.53,1),p(0.87,0.61)];
      I.poly([...edge,[x,y]],pick(ruby,1+hash(i,n)*3));path(I,edge,pick(ruby,3+hash(i+7,n)*3-sin(a)));
      path(I,[p(-0.6,0.73),p(-0.33,0.88),p(0.17,0.76)],ruby[2]);
    }
  };
  for(let i=0;i<5;i++) rib(I,[[-122,54],[-100,-20],[-92+10*i,60],[-106+i*19,-58+hash(i,s)*72]],4,1,steel,8);
  for(let i=0;i<41;i++) {const x=hash(i,s)*190,y=159-(1-x/216)*(14+hash(i+52,s)*65); rose(round(x),round(y),3+floor(hash(i+5,s)*6),i);}
  for(const [x,y,r] of [[1,76,19],[24,111,12],[55,126,16],[91,137,10],[121,150,8],[14,150,20]]) rose(x,y,r,s);
  return s<0?I:I.flipX();
}
function sheet(n,cols,paint){
  const frame=paint(0),I=new Img(frame.w*cols,frame.h*Math.ceil(n/cols));
  for(let i=0;i<n;i++) I.blit(i?paint(i):frame,(i%cols)*frame.w,floor(i/cols)*frame.h);
  return I;
}
export function bakeDrowned() {
  return {moths:sheet(12,12,moth),incense:mist(),nave:nave(), rose:windowRose(false),vespers:windowRose(true),chains:chains(),ciborium:font(),
    ventricles:sheet(8,8,heart), guard:sheet(17,6,wings),brier_l:brier(-1),brier_r:brier(1)};
}

// A pale death's-head moth. Each downstroke changes the foreshortening of the
// two wings and trails the hind pair. It settles on the V before the bell rings.
function moth(frame) {
  const I=new Img(40,32), a=frame*tau/12;
  const angle=0.48+0.89*sin(a), X=20,Y=15;
  for(const s of [1,-1]) {
    const pt=([x,y],ang=angle)=>[round(X+s*x*cos(ang)),round(Y+y-0.35*x*sin(ang))];
    const pane=(coords,c,ang=angle)=>I.poly(coords.map(p=>pt(p,ang)),c);
    const back=0.57+0.77*sin(a-0.6);
    pane([[1,0],[10,-2],[12,4],[11,7],[9,8],[8,12],[6,9],[4,10],[1,4]],steel[5],back);
    pane([[2,1],[10,0],[10,6],[8,7],[6,6],[3,8]],E.ice[5],back);
    pane([[1,2],[1,-3],[6,-6],[15,-8],[17,-6],[16,-2],[14,1],[12,2],[10,4],[6,4]],steel[5]);
    pane([[1,2],[1,-3],[7,-6],[16,-7],[14,-1],[12,0],[9,3],[6,2]],angle>1?E.ice[5]:E.moon[2]);
    path(I,[[1,-2],[6,-6],[15,-8],[17,-6]].map(p=>pt(p)),E.moon[3]);
    path(I,[[2,-1],[8,-2],[14,-5]].map(p=>pt(p)),steel[6]);
    path(I,[[2,1],[6,0],[10,3]].map(p=>pt(p)),brass[5]);
    if (angle<1.1) {
      const [x,y]=pt([10,-2]); I.ellipse(x,y,2,2,steel[3]).px(x-1,y-1,brass[7]);
    }
    path(I,[[X,Y-2],[X+s*2,Y-6],[X+s*4,Y-7]],brass[6]);
  }
  I.ellipse(X,Y+2,2,5,brass[2]).ellipse(X,Y,2.5,3,brass[6]);
  I.rect(X-1,Y-3,2,2,steel[1]).rect(X-1,Y,2,1,brass[2]).rect(X-1,Y+3,2,1,brass[6]);
  return I.outline(night);
}
function mist() {
  const w=512,I=new Img(w,52);
  I.fill(0,0,w-1,51,(x,y)=>{
    const u=x/w;
    const n=lerp(fbm(x/78,y/7,204),fbm((x-w)/78,y/7,204),u);
    const v=n-abs(y-30)/52;
    if(v<0.28) return 0;
    return pick(blue,3+5*v);
  });
  return I;
}
