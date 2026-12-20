// Local pixel spaces. Transforms are applied to control points before
// rasterisation. Indexed grids are always stamped at integer coordinates.
import {Img,grid,clamp,lerp} from '../../px.mjs';
import {ribbon,band,ikp,vlerp} from '../../rig.mjs';
import {ENV,HERO,PHOBOS as P,FOES_DEAD as D,BOSSES_1,BOSSES_3,FOES_BEASTS,INK} from '../../palette.mjs';

export const {sin,cos,PI,round}=Math, tau=2*PI;
export {ikp,vlerp,lerp,clamp};
const six=r=>Array.from({length:6},(_,i)=>r[round(i*(r.length-1)/5)]);
export const R=Object.fromEntries(Object.entries({
  ...P,bone:D.bone,soul:D.soul,ghost:D.ghost,gown:D.gown,ivory:HERO.shirt,ice:ENV.ice.slice(1),
  gold:ENV.gold,brass:BOSSES_3.brass,rose:BOSSES_1.pink||D.gown,heat:FOES_BEASTS.ember,
  jade:[...HERO.coat.slice(0,4),D.soul[3],D.soul[4]],leaf:FOES_BEASTS.leaf,petal:FOES_BEASTS.petal,
  root:BOSSES_3.root,hide:BOSSES_3.hide,fur:FOES_BEASTS.wolf,porcelain:D.porcelain,
  moss:BOSSES_3.briar,gut:BOSSES_1.meat,cloud:ENV.cloud,amethyst:ENV.glassV,
  violet:[HERO.scarf[0],...HERO.scarf,D.ghostV.at(-1)],light:ENV.flame,steel:HERO.steel,ink:P.black
}).map(([k,r])=>[k,six(r)]));
export const K=INK,B=R.bone,G=R.gold,S=R.plate,H=R.heat,C=R.blood,J=R.soul;
export const add=([x,y],a,b)=>[x+a,y+b];
export const polar=(p,a,len)=>add(p,cos(a)*len,sin(a)*len);
const points=new Map();
function parse(data){
  if(typeof data!=='string')return data;
  if(!points.has(data)){
    const v=data.trim().split(/[ ,]+/).map(Number),a=[];
    if(v.length%2||v.some(isNaN))throw Error('bad path '+data);
    for(let i=0;i<v.length;i+=2)a.push(v.slice(i,i+2));
    points.set(data,a);
  }
  return points.get(data);
}
export function pen(img,origin,angle=0) {
  const u=cos(angle),v=sin(angle), p=([x,y])=>[origin[0]+x*u-y*v,origin[1]+x*v+y*u];
  function line(c,path){
    const pts=parse(path).map(p);
    for(let i=1;i<pts.length;i++)img.line(...pts[i-1],...pts[i],c);
  }
  function poly(c,path){img.poly(parse(path).map(p),c)}
  function brush(r,shade,width,path,edge=false){
    const pts=parse(path).map(p);
    if(edge)ribbon(img,pts,width.map(w=>w+1.7),()=>edge===true?K:edge);
    ribbon(img,pts,width,band(r,shade,{hi:.35,lo:.42}));
  }
  // The narrow crown of light follows the top-right edge of each custom
  // contour. Broad interior planes, seams and highlights are drawn afterward.
  function carve(r,path,tone=2,deep=K) {
    const pts=parse(path).map(p), xx=pts.map(a=>a[0]),yy=pts.map(a=>a[1]);
    const x0=Math.floor(Math.min(...xx))-2,y0=Math.floor(Math.min(...yy))-2;
    const m=new Img(Math.ceil(Math.max(...xx))-x0+3,Math.ceil(Math.max(...yy))-y0+3);
    m.poly(pts.map(([x,y])=>[x-x0,y-y0]),K);
    for(let y=1;y<m.h-1;y++)for(let x=1;x<m.w-1;x++){
      const a=(i,j)=>m.a(x+i,y+j);
      if(!a(0,0)){
        if(deep&&(a(1,0)||a(0,-1))&&img.a(x+x0,y+y0))img.px(x+x0,y+y0,deep);
        continue;
      }
      const level=!a(0,-1)&&a(-1,0)?2:!a(1,-1)?1:!a(-1,1)?-2:!a(-3,3)?-1:!a(2,-3)?1:0;
      img.px(x+x0,y+y0,r[clamp(tone+level,0,5)]);
    }
  }
  function stamp(x,y,mask,r=B,s=G,t=C,l=H) {
    const pal={'#':K,'*':l[5],'+':l[4],'!':l[3],w:B[5],o:B[3]};
    ['012345','abcdef','ABCDEF'].forEach((letters,i)=>[...letters].forEach((a,j)=>pal[a]=[r,s,t][i][j]));
    img.blit(grid(mask.split('/'),pal),...p([x,y]));
  }
  return {img,poly,brush,carve,line,stamp,at:(x,y,a=0)=>pen(img,p([x,y]),angle+a)};
}
// Rib, leaf or blade, drawn from base through ridge to tip.
export function barb(d,r,a,b,c,w,shade=3) {
  const dx=c[0]-a[0],dy=c[1]-a[1],len=Math.hypot(dx,dy)||1;
  const lo=add(b,dy*w/len,-dx*w/len),hi=add(b,-dy*w/len,dx*w/len);
  d.poly(r[shade-2],[a,hi,c,lo]); d.poly(r[shade],[a,lo,c,b]);
  d.line(r[shade+1],[lo,c]);
}
export function fire(d,x,y,t,r=H,n=1){
  const a=d.at(x,y);
  a.brush(r,2,[3*n,6*n,3*n,.6],[[0,0],[-1,-4*n],[1,-8*n],[sin(t)*3-1,-13*n]]);
  a.brush(r,4,[2*n,3*n,.8],[[0,0],[1,-3*n],[-sin(t)*2,-8*n]]);
}
export function cord(d,r,root,len,n,t,sw,width,shade=2,angle=1.57){
  let q=root,ps=[q],ws=[width];
  for(let i=1;i<=n;i++){
    q=polar(q,angle+sw*sin(t-i*.8),len/n); ps.push(q); ws.push(lerp(width,.7,i/n));
  }
  d.line(r[shade],ps);d.brush(r,shade,ws,ps);return q;
}
export function eye(d,x,y,r=H){
  d.stamp(x,y,'.###./#!+*#/#!+##/.##..',B,G,C,r);
}
export function medallion(d,x,y,r=J){
  d.stamp(x,y,'..de../.d##e./c#!*#d/b#!+#c/.b##c./..ba..',B,G,C,r);
}
export function tooth(d,x,y,h,col=B){
  d.poly(col[3],[[x,y],[x+3,y],[x+1,y+h]]);
  d.line(col[4],[[x+2,y],[x+1,y+h*.62]]);
}
export function finish(img){
  // Keep even the selective outline in the master palette.
  const a=Img.from(img);
  img.outline(K);
  for(let y=1;y<img.h-1;y++)for(let x=1;x<img.w-1;x++){
    if(a.a(x,y)||!img.a(x,y))continue;
    const c=a.get(x,y+1)||a.get(x-1,y);
    if(!c||a.a(x,y-1))continue;
    const red=c&255,g=c>>8&255,b=c>>16&255;
    if(red+g+b>270)img.px(x,y,red>b*1.25?R.leather[1]:g>red*1.2?R.jade[0]:S[1]);
  }
}
