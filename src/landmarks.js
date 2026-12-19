// One pre-baked plate per district, at native scale. Keep only three in memory.
// Interiors use the existing wall as mortar and the existing floor as a footing.
import { commissions } from './districts.js';
const plates = new Map();
export function prepared(r) {
  const k = r.theme;
  if (!Object.hasOwn(commissions, k)) return true;
  let p = plates.get(k);
  if (p) { plates.delete(k); plates.set(k, p); return p.done; }
  const im = new Image();
  p = { im, done: false }; plates.set(k, p);
  im.onload = () => { p.done = true; };
  im.onerror = () => { p.im = null; p.done = true; };
  im.src = 'assets/landmarks/' + k + '.png';
  if (plates.size > 3) plates.delete(plates.keys().next().value);
  return false;
}
const open = r => r.outdoor || (r.par?.length && !r.fog && !r.walls?.length);
const phase = id => [...id].reduce((v,c) => (v*31 + c.charCodeAt(0)) >>> 0, 0);
export function skyline(g,r,w,h,cx,cy) {
  const p = plates.get(r.theme);
  if (!p?.done || !p.im || !open(r)) return;
  const x = Math.round(((r.mapX || 0)*640 + cx)*.275), y = h-284+Math.round((r.h*16-h-cy)*.275);
  for(let a = -((x%1024+1024)%1024); a<w; a+=1024) g.drawImage(p.im,0,0,1024,256,a,y,1024,256);
}
export function furnish(g,r,sx) {
  const p = plates.get(r.theme);
  if (!p?.done || !p.im) return;
  const strip = (x,y,a,w,h) => {
    if (x+w>sx && x<sx+1024) g.drawImage(p.im,a,256,w,h,x-sx,y,w,h);
  };
  const score = commissions[r.theme][5], seed = phase(r.id);
  g.save(); g.globalAlpha = r.kind==='secret' ? .68 : .87;
  for (let j=0;j<r.ch;j++) for(let i=0;i<r.cw;i++) {
    const x=640*i, y=400*j, q=seed+i*3+j*5, mode=r.theme==='barbican' ? ({2:3,4:2,5:0,6:0,7:3,8:1,9:0,a:3,b:0,c:i===0?1:3,d:0,e:5,f:2,g:3,h:0,i:5,j:5})[r.id.split('_')[1]] : +score[q%score.length];
    // Leave air above roofs and on the upper floors of shafts.
    if (open(r)) {
      continue;
    }
    const bottom = y+368, center = x+320;
    const low = r.kind==='save'||r.kind==='warp'||r.kind==='relic';
    if (j+1<r.ch) {
      strip(x+72,y+30,736,96,202); strip(x+472,y+30,832,96,202);
      if(mode===1)strip(center-80,y+28,320,160,256);
      continue;
    }
    const bay=(at,b)=>strip(at-80,bottom-256,b?480:320,160,256);
    const banner=(at,b)=>strip(at-48,y+42,b?832:736,96,202);
    const shrine=()=>strip(center-160,bottom-288,0,320,288);
    const pillar=at=>strip(at-32,bottom-288,640,64,288);
    if(mode===5) continue;
    if(low && mode===2) { bay(x+154,0); bay(x+486,0); banner(center,0); }
    else if(mode===1) { shrine(); pillar(x+122); pillar(x+518); }
    else if(mode===2) { bay(x+144,0); bay(center,1); bay(x+496,0); }
    else if(mode===3) { bay(x+208,1); bay(x+432,1); banner(center,0); }
    else if(mode===4) { banner(x+125,1); shrine(); banner(x+515,1); }
    else { pillar(x+140); pillar(x+500); banner(center,1); }
  }
  g.restore();
}
