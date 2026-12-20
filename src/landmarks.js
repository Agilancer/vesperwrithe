import { finishes } from './finishes.js';
import { lining } from './craft.js';
// One pre-baked plate per district, at native scale. Keep only three in memory.
// Interiors use the existing wall as mortar and the existing floor as a footing.
import { stonework } from './stonework.js';
import { commissions } from './districts.js';
import { skyTile } from './flags.js';   // the pennants on the far towers wave (src/flags.js)
const plates = new Map();
export function prepared(r) {
  const k = r.theme;
  if (!Object.hasOwn(commissions, k)) return true;
  let p = plates.get(k);
  if (p) { plates.delete(k); plates.set(k, p); return p.done; }
  const im = new Image();
  p = { im, done: false }; plates.set(k, p);
  im.onload = () => { p.done = true; p.oneBay = sameBays(im); };
  im.onerror = () => { p.im = null; p.done = true; };
  im.src = 'assets/landmarks/' + k + '.png';
  if (plates.size > 3) plates.delete(plates.keys().next().value);
  return false;
}
// Whether a plate's two wall bays (x 320 and 480, 160 x 256 under its skyline) are one picture: under one pixel in fifty
// differs. furnish() then lays it once a room.
function sameBays(im) {
  try {
    const c = document.createElement('canvas'); c.width = 320; c.height = 256; const g = c.getContext('2d');
    g.drawImage(im, 320, 256, 320, 256, 0, 0, 320, 256); const d = new Uint32Array(g.getImageData(0, 0, 320, 256).data.buffer);
    let n = 0; for (let y = 0; y < 256; y++) for (let x = 0; x < 160; x++) if (d[y * 320 + x] !== d[y * 320 + x + 160]) n++;
    return n < 160 * 256 / 50;
  } catch (e) { return false; }
}
const open = r => r.outdoor || (r.par?.length && !r.fog && !r.walls?.length);
const phase = id => [...id].reduce((v,c) => (v*31 + c.charCodeAt(0)) >>> 0, 0);
export const exposed = r => ['ramparts_7v','ramparts_7y','ramparts_7z','ramparts_88','ramparts_8h'].includes(r.id);
export function skyline(g,r,w,h,cx,cy) {
  if (r.noPlate) return;   // the room editor has taken this room's landmark plate away (src/roomedits.js look.plate)
  const scene=commissions[r.theme]?.[10];
  if(scene)prepared(r);
  const p = plates.get(r.theme);
  if (!p?.done || !p.im) return;
  if(scene){
    if(scene[1]){
      // The road is shorter than the normal camera. Keep the base
        // of the skyline behind its low graveyard even in a tall view.
        const x=Math.round(cx*.18), foot=r.id==='road'?Math.max(h, r.h*16):scene[3];
      for(let a=-x%1024;a<w;a+=1024)skyTile(g,p.im,a,foot-256-Math.round(cy*.18));
    }
    return;
  }
  if(commissions[r.theme][9]){
    const outside=exposed(r);
    const y=outside?(r.id==='ramparts_7v'?h-346:h-300):r.h*16-cy-288;
    if(outside){g.fillStyle='#10132a';g.fillRect(0,0,w,h);g.fillStyle='#111125';g.fillRect(0,y+256,w,h-y-256)}
    if(y>h||y+256<0)return;
    const x=Math.round((r.mapX*640+cx)*.31);
    for(let a=-((x%1024+1024)%1024);a<w;a+=1024)skyTile(g,p.im,a,y);
    return;
  }
  if(!open(r))return;
  const x = Math.round(((r.mapX || 0)*640 + cx)*.275), y = h-284+Math.round((r.h*16-h-cy)*.275);
  for(let a = -((x%1024+1024)%1024); a<w; a+=1024) skyTile(g,p.im,a,y);
}
// The row of the view that the skyline drawn behind an open room stands under (all but an eighth of its width keeps below
// it), or Infinity where there is none: a designed room hangs its moon over it (src/areakit.js drawKitSky). It follows
// skyline()'s plain case, the one the city's districts take.
const roofs = new WeakMap();
export function skylineRoof(r,h,cy) {
  const c = commissions[r.theme], p = plates.get(r.theme);
  if (!c || c[10] || c[9] || !open(r) || !p?.done || !p.im) return Infinity;
  let t = roofs.get(p.im);
  if (t === undefined) {
    const cv = document.createElement('canvas'); cv.width = 1024; cv.height = 256; const g = cv.getContext('2d'); g.drawImage(p.im,0,0,1024,256,0,0,1024,256);
    let d; try { d = g.getImageData(0,0,1024,256).data; } catch (e) { d = null; }
    const top = []; for (let x = 0; d && x < 1024; x++) { let y = 0; while (y < 256 && !d[(y*1024 + x)*4 + 3]) y++; top.push(y); }
    t = d ? top.sort((a,b) => a-b)[128] : 0; roofs.set(p.im, t);
  }
  return h-284+Math.round((r.h*16-h-cy)*.275) + t;
}
// Hide small wall decorations that otherwise land on a mural or drape.
export function overlaps(r,x,y) {
  if (r.noPlate) return false;
  if (!commissions[r.theme] || open(r) || r.inner ) return false;
  const u = x%640, m = bayOf(r,Math.floor(x/640),Math.floor(y/400));
  if(y%400<60)return (m===0||m===3)&&Math.abs(u-320)<64;
  if(m===7||m===6)return Math.abs(u-320)<130;
  if (m===1 || m===4) return u>145 && u<495;
  if (m===2) return y%400>108 && u>70 && u<570;
  if (m===3) return u>134 && u<506 && y%400<330;
  return m===0 && Math.abs(u-320)<64;
}
function bayOf(r,i,j) {
  const score=commissions[r.theme][5], q=phase(r.id)+i*3+j*5;
  if(commissions[r.theme][3]==='studio'){
    const fit=commissions[r.theme][8]?.[r.id.split('_')[1]]?.[i];
    if(fit!=null)return +fit;
    if(r.inner&&!r.kit)return j===r.ch-1?6:5;
    const solo=commissions[r.theme][6];
    if(j===r.ch-1&&i===Math.floor(r.cw/2)&&r.id===r.theme+'_'+solo)return 1;
    if(r.kind==='boss')return i%2?3:2;
    if(r.kind==='save'||r.kind==='warp'||r.kind==='relic')return q%2?0:2;
    if(r.kind==='secret')return q%2?6:7;
    if(j<r.ch-1)return q%2?5:3;
    return +score[q%score.length];
  }
  if(r.theme==='spire'){
    if(r.kind==='secret'||r.kind==='relic') return 5;
    if(r.id==='spire_a3') return i===1?1:2;
    if(r.id==='spire_9s') return i===0?2:5;
    if(r.id==='spire_9n') return i===0?3:0;
  }
  if(r.theme==='keep') {
    if(r.id==='keep_9b'&&i===1)return 5;
    if(r.id==='keep_97')return 2;
    if(r.id==='keep_93'||r.id==='keep_9l')return i===0?1:3;
    if(r.id==='keep_9c')return [[3,0,3],[0,2,5]][j][i];
    if(r.kind==='secret')return 5;
  }
  const choice=+score[q%score.length];
  if(r.ch>1&&j<r.ch-1)return (q%3===0)?2:5;
  if(r.theme==='spire'&&(choice===1||choice===4))return 3;
  return (choice===1||choice===4) && (r.kind==='warp'||r.kind==='save'||r.kind==='relic'||i>0) ? 0:choice;
}
export function furnish(g,r,sx,opacity) {
  if (r.noPlate) return;
  const p = plates.get(r.theme);
  if (!p?.done || !p.im) return;
  const seed = phase(r.id);
  const strip = (x,y,a,w,h) => {
    if (a===0||a===320||a===480) { const k=x+','+y; if(!(r._plates||=[]).some(q=>q.k===k)) r._plates.push(Object.assign([x,y,x+w,y+h],{k})); }   // its shrine and window bays: src/stairart.js keeps spandrels and posts off them
    if (x+w>sx && x<sx+1024) g.drawImage(p.im,a,256,w,h,x-sx,y,w,h);
  };
  g.save(); g.globalAlpha = r.kind==='secret' ? .68 : .87;
  const high=r.theme==='spire';
  // Offset courses of dark ashlar. Vary joint positions and edge wear across
  // a whole room so the wall stays quiet behind the gilded rail and glass.
  const spec=commissions[r.theme],custom=spec[3]==='studio';
  const outside=exposed(r);
  if(outside){
    const base=r.h*16-(r.id==='ramparts_7v'?211:104);
    g.clearRect(0,0,1024,r.h*16);
    g.globalAlpha=1;
    g.fillStyle='#121022';g.fillRect(0,base,1024,104);
    for(let x=-32;x<1024;x+=32){
      for(let j=0;j<7;j++){
        const u=x+(j%2)*16;
        g.fillStyle=spec[7][(j+(x>>5))&3];g.fillRect(u,base+j*16,31,15)
      }
      g.fillStyle='#28273d';g.fillRect(x,base-18,18,20);
      g.fillStyle='#505172';g.fillRect(x-1,base-20,20,3);
      g.fillStyle='#333454';g.fillRect(x,base,32,3)
    }
  }else if((high||custom&&!r.kit)&&!open(r)){
    g.globalAlpha=1;
    g.fillStyle='#100d1f';g.fillRect(0,0,1024,r.h*16);
    if(finishes[r.theme]){g.fillStyle=spec[7]?.[0]||'#211a30';g.fillRect(0,0,1024,r.h*16)}
    else for(let row=0;row<r.h;row++){
      for(let x=-((row*27)%59);x<r.w*16;){
        const a=Math.imul((seed+x+row*32771)^421,2654435761)>>>0;
        const w=34+(a%31), y=row*16;
        if(x+w>sx&&x<sx+1024){
          g.fillStyle=custom?spec[7][a>>>30]:['#211a30','#231b31','#20192d','#241d34'][a>>>30];
          g.fillRect(x-sx,y,w-1,15);g.fillStyle=custom?spec[7][4]:'#302440';g.fillRect(x-sx+1,y,w-3,1);
          if(a%17===0){g.fillStyle='#191327';g.fillRect(x-sx+3,y+2,7,2)}
        }
        x+=w;
      }
    }
    g.globalAlpha=custom?.8:.87;
  }
  if(!r.kit&&!outside&&!open(r))lining(g,r,sx);
  if(custom&&!r.kit&&!outside)stonework(g,r,sx,p,seed,spec);
  const sill=(cx,y)=>{
    for(let n=0;n<6;n++){
      const w=76-n*10;
      g.fillStyle=n%2?'#171226':'#322948';g.fillRect(cx-w-sx,y+n*4,2*w,4);
    }
  };
  // The plate's pieces are laid whole (at part strength the lining shows through them and they leave the master
  // ramps); a secret room keeps its veil. A room shows each of the plate's wall bays once at most (a plate whose two
  // bays are one picture has one): lay(b) gives the bay to lay, the other one if b is already up, or -1 once both are.
  // A grand stair alternates its two bays floor by floor instead (a view holds a floor and a bit).
  const veil=r.kind==='secret'?.68:1; g.globalAlpha=veil;
  const one=p.oneBay, laid=new Set(), lay=b=>{const k=one?0:b;if(!laid.has(k)){laid.add(k);return b}if(one||laid.has(1-b))return -1;laid.add(1-b);return 1-b};
  for (let j=0;j<r.ch;j++) for(let i=0;i<r.cw;i++) {
    const x=640*i, y=400*j, mode=r.theme==='barbican' ? ({2:3,4:2,5:0,6:0,7:3,8:1,9:0,a:3,b:0,c:i===0?1:3,d:0,e:5,f:2,g:3,h:0,i:5,j:5})[r.id.split('_')[1]] : bayOf(r,i,j);
    if(mode===9||(outside&&mode!==1))continue;
    // Leave air above roofs and on the upper floors of shafts.
    if (open(r)) {
      continue;
    }
    const bottom = y+368, center = x+320;
    const low = r.kind==='save'||r.kind==='warp'||r.kind==='relic';
    if (r.grandStair) {
      if(j===0&&high){
        strip(center-80,bottom-256,320,160,256);sill(center,bottom);
      }else if(j===0) {
        // Corbelled niche. Its return dies into the wall behind the stairs.
        for(let n=0;n<9;n++){
          const w=190-18*n;g.fillStyle=n%2?'#211323':'#341f33';
          g.fillRect(center-sx-w/2,bottom+n*6,w,6);
        }
        strip(center-160,bottom-288,0,320,288);
      }
      else {strip(center-80,bottom-256,(j+(high?0:1))%2?480:320,160,256);if(high)sill(center,bottom);}
      if(!high||j===0)strip(x+60,y+30,j%2?832:736,96,202);
      else if(j%2)strip(x+56,y+10,832,96,202);
      if(j===0)strip(x+475,y+30,736,96,202);
      if(j>0) {
        const flip=r.grandStair==='W';
        const flight=(u,v,right)=>{
          const a=(flip?39-u:u)*16-sx, b=v*16;
          g.drawImage(p.im,(right!==flip)?968:936,288,16,70,a,b-42,16,70);
        };
        for(let n=0;n<12;n++) flight(9+n,j*25+22-n,true);
        for(let n=0;n<13;n++) flight(23-n,j*25+10-n,false);
      }
      continue;
    }
    if (r.inner&&!custom) {
      if ((seed+j)%3!==0){const top=y+72+(seed%3)*17,b=lay((seed+j)%2?0:1);if(b>=0){strip(center-80,top,b?480:320,160,256);if(high)sill(center,top+256);}}
      continue;
    }
    if (j+1<r.ch) {
      if(mode!==5){strip(x+72,y+30,736,96,202);strip(x+472,y+30,832,96,202)}
      continue;
    }
    const bay=(at,b)=>{
      const k=lay(b);if(k<0)return pillar(at);   // both bays are up: a pier stands in its place
      strip(at-80,bottom-256,k?480:320,160,256);
      if(!k&&!b&&spec[9]){   // only where this bay was asked for: one swapped in keeps its wall whole
        // A punched-through lancet. The brass frame and mullions travel
        // with the room while the far court slips past behind them.
        for(let u=-46;u<=46;u++){
          const height=104+Math.floor(22*Math.sqrt(1-((Math.abs(u)%31-15)/16)**2));
          if(Math.abs(u)%31<3)continue;
          g.clearRect(at+u-sx,bottom-height-15,1,height);
        }
      }
    };
    const banner=(at,b)=>{
      // Hang the standard in the adjacent bay, clear of the open stair.
      if(r.longStair&&at===center&&j===1&&Math.floor(r.longStair.x/40)===i)
        at+=r.longStair.d*(r.theme==='spire'?94:142);
      strip(at-48,y+42,b?832:736,96,202);
    };
    const shrine=()=>strip(center-160,bottom-288,0,320,288);
    const pillar=at=>{
      if(custom&&r.feats?.some(f=>f.k==='col'&&Math.abs(f.x-at)<64&&f.y1>y&&f.y0<bottom))return;
      strip(at-32,bottom-288,640,64,288);
    };
    if(custom){
      g.globalAlpha=opacity ?? veil;
      // Low counting rooms and half-height lofts need a short opening.
      const vent=['chainmarket_k','chainmarket_m','cinder_m','cinder_o'].includes(r.id);
      const loft=['rookeries_d','rookeries_f','rookeries_h'].includes(r.id);
      if(vent||loft){
        const at=loft?x+190:center, foot=loft?y+224:bottom;
        const metal=r.theme==='chainmarket';
        const h=loft?66:104;
        g.fillStyle='#100f19';g.fillRect(at-62-sx,foot-h,124,h);
        for(let dx=-53;dx<58;dx+=13){
          g.fillStyle=loft?'#432c29':metal?'#514457':'#692326';
          g.fillRect(at+dx-sx,foot-h+6,loft?11:6,h-9);
          g.fillStyle=metal?'#b48a51':loft?'#624035':'#d05a26';
          g.fillRect(at+dx-sx,foot-h+9,2,h-20);
        }
        for(let v of [foot-h,foot-8]){
          g.fillStyle='#201626';g.fillRect(at-68-sx,v,136,8);
          g.fillStyle=loft?'#5a3833':'#695460';g.fillRect(at-68-sx,v,136,2)
        }
        continue;
      }
      if(mode===12){bay(x+185,1);bay(x+455,1);continue}
      if(mode===10){
        for(let u of [188,446])strip(x+u-48,y+16,832,96,202);
        continue;
      }
      if(mode===11){
        // A single-height wall bay in a room under a floor hatch.
        const a=center-sx-70;
        g.fillStyle='#110f1a';g.fillRect(a,bottom-103,140,103);
        for(let n=0;n<8;n++){
          const u=a+5+n*17;
          g.fillStyle='#483744';g.fillRect(u,bottom-100,4,100);
          g.fillStyle='#847063';g.fillRect(u,bottom-99,1,98);
          if(r.theme==='tanners'){
            g.fillStyle=['#8c4541','#533755','#284758'][n%3];g.fillRect(u,bottom-94,14,56+(n*13)%27)
          }else if(r.theme==='boneyards'){
            for(let v=0;v<3;v++){
              const h=bottom-86+v*32;
              g.fillStyle='#807269';g.fillRect(u+5,h,11,10);g.fillRect(u+7,h+9,7,4);
              g.fillStyle='#100d19';g.fillRect(u+6,h+5,3,3);g.fillRect(u+12,h+5,3,3)
            }
          }
        }
        for(let i=0;i<3;i++){g.fillStyle='#453742';g.fillRect(a,bottom-104+i*48,140,6);g.fillStyle='#93745a';g.fillRect(a,bottom-104+i*48,140,1)}
        continue;
      }
      if(mode===1){shrine();if(!r.kit){pillar(x+78);pillar(x+562)}}
      if(mode===0){pillar(x+113);pillar(x+527);if(!r.kit)banner(center,1)}
      if(mode===2){bay(x+163,0);bay(x+477,0)}
      if(mode===3){banner(x+158,0);banner(x+482,1);bay(center,1)}
      if(mode===5){banner(center+(seed%2?140:-140),1)}
      if(mode===6){bay(center,0)}
      if(mode===7){bay(center,1)}
      if(mode===8){pillar(center);banner(x+144,0);banner(x+496,0)}
      continue;
    }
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

// These four original maps are painted as long strips. Draw the new objects
// between the existing backdrop and terrain so pickups stay in front.
export function thresholds(g,r,cx,cy){
  if (r.noPlate) return;
  const detail=commissions[r.theme]?.[10];
  if(!detail||!prepared(r))return;
  const p=plates.get(r.theme);if(!p.im)return;
  const [,,x,foot]=detail;
  const piece=(x,y,a=0,w=320)=>g.drawImage(p.im,a,256,w,288,Math.round(x-w/2-cx),Math.round(y-288-cy),w,288);
  piece(x,foot);
  if(r.id==='road'){piece(1334,224,320,160);piece(1538,224,320,160)}
  if(r.id==='phobos_gate'){
    // Short greaves for the statue beneath the gatehouse ceiling beam.
    const left=Math.round(1690-cx),base=Math.round(322-cy);
    g.drawImage(p.im,320,256,160,240,left,base-261,160,240);
    g.drawImage(p.im,320,523,160,21,left,base-21,160,21)
  }
  if(r.id==='hall'){piece(1350,264,320,160);piece(1635,264,320,160)}
  if(r.id==='library')piece(887,160,320,160);
}
