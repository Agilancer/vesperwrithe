// The Red Vigil rebuilt after Caldris, the Red Vow: each knight its own helm, crest, device and harness, gilt
// where he is gilt. A helm is a silhouette pixelled by hand: '#' is a shell rounded under the one light, '=' a
// shell turned on an upright axis (a great helm's drum), '@' a second shell with its own rounding (a visor, a
// snout); digits are fixed tones, g/G/h/H/m the trim's ramp, k the ink of slits and breaths, c/e/E the sight.
import {FG, ENV, HERO, GD, LE, WD} from '../_plate.mjs';
import {sculpt, blade, guard, pommel, grip, haft, hole} from '../../bosses/_forge.mjs';
import {LIGHT} from '../../rig.mjs';
import {INK} from '../../palette.mjs';
const {steel:S,black:B,teal:T,brass:BR,oath:O}=FG,I=ENV.ice;
const A=[...T,HERO.coat[5],S[6]],F=ENV.flame,W=[...FG.porcelain,S[6]];
// a weapon's frame turned over, its two faces swapped
const flip=(J)=>({...J,n:[-J.n[0],-J.n[1]],at:(s,t=0)=>J.at(s,-t),pts:(l)=>l.map(([s,t])=>J.at(s,-t)),st:(x,y)=>{const [s,t]=J.st(x,y);return [s,-t]}});
const plate=(L,J,pts,M,o={})=>sculpt(L,J.pts(pts),M,{spec:true,bevel:2.2,base:.49,dome:.18,core:true,contrast:.52,...o});
// round every shell of a silhouette under the light: hard bands, no lone pixel
export function shade(rows,lo=1,hi=6){
  const h=rows.length,w=Math.max(...rows.map(r=>r.length)),at=(x,y)=>rows[y]?.[x]??'.';
  const out=rows.map(r=>[...r.padEnd(w,'.')]);
  // '%' is a shell in shadow (a face under a brim): two steps below the others at its brightest
  for(const ch of '#=@%'){
    const pts=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(at(x,y)===ch)pts.push([x,y]);
    if(!pts.length)continue;
    const x0=Math.min(...pts.map(p=>p[0])),x1=Math.max(...pts.map(p=>p[0]))+1,y0=Math.min(...pts.map(p=>p[1])),y1=Math.max(...pts.map(p=>p[1]))+1;
    const cx=(x0+x1)/2,cy=(y0+y1)/2,rx=(x1-x0)/2,ry=(y1-y0)/2;
    for(const [x,y] of pts){
      let nx=(x+.5-cx)/rx,ny=ch==='='?-.35:(y+.5-cy)/ry;const r2=Math.min(.97,nx*nx+ny*ny),s=Math.sqrt(r2/(nx*nx+ny*ny||1));
      nx*=s;ny*=s;const nz=Math.sqrt(1-r2),I=nx*LIGHT[0]+ny*LIGHT[1]+nz*LIGHT[2];
      const top=ch==='%'?hi-2:hi;out[y][x]=String(Math.max(lo,Math.min(top,lo+Math.floor(Math.max(0,(I+.6)/1.6)**1.5*(top-lo+1)))));
    }
  }
  // a tone standing alone among one other tone takes that tone
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const c=out[y][x];if(!/\d/.test(c)||/\d/.test(at(x,y)))continue;
    const n=[out[y-1]?.[x],out[y+1]?.[x],out[y][x-1],out[y][x+1]].filter(v=>v&&/\d/.test(v));
    if(n.length>=3&&n.every(v=>v===n[0])&&n[0]!==c)out[y][x]=n[0];
  }
  return out.map(r=>r.join(''));
}
const trim=(D)=>({h:D[1],g:D[2],m:D[3],G:D[4],H:D[D.length-1]});
export const BOLD={
 // Thorn Reeve: a barbute with a Y-cut face and a gilt brow band, the antlers of the wood out of it
 1:{M:A,D:GD,helm:shade([
  '......gGGg.......',
  '....##########...',
  '..#############..',
  '.###############.',
  'hgggggggGGGGGGGH.',
  '################.',
  '#######kkkkkceEk.',
  '#############kk..',
  '#############kk..',
  '.############kk..',
  '..###########kk..',
  '..##########kk...',
  '...hhgggGGGGkk...'
 ],1,5),at:7},
 // Sable Pike: a hounskull, its skull peaked at the back, its snout a raven's bill with the sight along its ridge;
 // his trim the Vigil's crimson, never gilt on his navy (the V and T rule)
 2:{M:[B[0],B[0],B[1],B[2],B[3],B[5],B[6]],D:FG.ember,helm:shade([
  '....###...............',
  '...######.............',
  '..########............',
  '..#########...........',
  '.###########..........',
  '.############.........',
  '##############........',
  '###############.......',
  '####hGkkkkkkkkkceE....',
  '####g@@@@@@@@@@@@@G...',
  '####g@@@@@@@@@@@@@@@@G',
  '.###g@@k@@k@@k@@@@@...',
  '.###g@@@k@@k@@@@@.....',
  '..##g@@@@@@@@@@.......',
  '..##g@@@@@@@@.........',
  '...hggGGGGGg..........'
 ]),at:6},
 // Ox of the Bell: a great helm, its drum flat-topped, a gilt cross over the sight and breaths
 3:{M:ENV.bronze,D:S,helm:shade([
  '.......#####......',
  '.....#########....',
  '...#############..',
  '..hggggggGGGGGGH..',
  '.================.',
  '==================',
  '==================',
  'hhggggggGGGGGGGGGH',
  '===kkkkkkkkkkceEkk',
  '============gG====',
  '=========k=kgG====',
  '=========k=kgG====',
  '=========k=kgG====',
  '============gG====',
  '.===========gG===.',
  '..==========gG==..',
  '...hhgggGGGGGGGG..'
 ]),at:8},
 // Vesperwing: an armet, its visor a sparrow's beak with the sight along its ridge, a gilt rondel at the nape
 4:{M:S,D:GD,helm:shade([
  '......#####.........',
  '....#########.......',
  '...###########......',
  '..#############.....',
  '..##############....',
  '.###############G...',
  '.####hGkkkkkkceE....',
  '.####g@@@@@@@@@@@G..',
  'gG###g@@@@@@@@@@@@@G',
  'GHg##g@@@@k@@k@@@...',
  'hGg##g@@@@@@@@@.....',
  '.h.##g@@@@@@@.......',
  '...##g@@@@@.........',
  '...hggGGGg..........'
 ],1,5),at:6},
 // Gibbet Key: a gaol's cage for a visor, barred over the sight, a brass ring at the crown to hang it by
 5:{M:FG.tails,D:BR,helm:shade([
  '.......hgGG.......',
  '......hgGGGH......',
  '.....hg....GH.....',
  '.....hg....GH.....',
  '.....hg....GH.....',
  '......hgGGGH......',
  '.......hgGG.......',
  '........gG........',
  '....#########.....',
  '..#############...',
  '.###############..',
  '.######hk5k5k5kG..',
  '#######gkekEkEk5..',
  '#######gk5k5k5k5..',
  '#######gk4k4k4k4..',
  '.######gk4k4k4k...',
  '.######gk3k3k3k...',
  '..#####gk3k3k.....',
  '...hhggGGGGGg.....'
 ]),at:8},
 // Rime Prior: a mitre of ice, one pointed arch, a frost-white orphrey down its front, set in a shadowed circlet
 6:{M:I,D:FG.porcelain,helm:shade([
  '........@@........',
  '.......@@@@.......',
  '......@@gG@@......',
  '.....@@@gG@@@.....',
  '.....@@@gG@@@.....',
  '....@@@@gG@@@@....',
  '....@@@@gG@@@@....',
  '...@@@@@gG@@@@@...',
  '...@@@@@gG@@@@@...',
  '..@@@@@@gG@@@@@@..',
  '.1112222222222211.',
  '.================.',
  '.=========kkkceEk.',
  '.================.',
  '..==============..',
  '..=============...',
  '...hggGGGGGGGg....'
 ]),at:8}
};
// Thorn Reeve's bill: a pale hooked blade, its spine grown with verdigris thorns, a leaf guard in gilt
BOLD[1].weapon=(L,J,l,p)=>{
  grip(L,J,-12,4,2.1,LE,{wire:GD,pitch:4});pommel(L,J,-14,3.2,GD,{kind:'pear'});
  for(const d of [14,25])plate(L,J,[[d,3],[d+11,11],[d+9,5],[d+8,3]],A,{bevel:1.1,base:.36});
  // the beak hooks back on itself: its point turns toward the hand, a clear barb past the edge
  plate(L,J,[[5,-3],[24,-4],[36,-5],[39,-7],[40,-10],[37,-14],[43,-13],[l,-8],[l,-2],[43,2],[33,4],[17,4],[6,3]],p.lit?F:S,{base:.7,contrast:.32});
  L.line(...J.at(8,0).map(Math.round),...J.at(33,-1).map(Math.round),S[1]);
  for(const s of [-1,1])plate(L,J,[[3,0],[5,s*4],[8,s*8],[6,s*3]],GD,{bevel:1.2});
  guard(L,J,4,4,GD,{curl:-1,w:2.6});
};
Object.assign(BOLD[1],{crest:{style:'thorn',at:[8,2],R:WD},cloak:40,cape:{rag:3,trim:null},pad:1.15});
Object.assign(BOLD[2],{crest:{style:'brush',at:[5,0]},stack:true,stackBase:.66,cape:{trim:null},noGilt:true});
BOLD[6].noGilt=true;
Object.assign(BOLD[3],{crest:{style:'ox',at:[9,4]}});
// the Ox's maul: a bronze bell for a head (crown, waist, flared lip, a gilt rim, the mouth dark and the clapper
// hanging), an iron hammer-face behind it; on the tell the bell goes white-hot
BOLD[3].weapon=(L,J0,l,p)=>{
  // lying dead the head is turned over, its bell above the floor
  const J=p.lying?flip(J0):J0,h=l-13,E=p.lit?F:GD,Rim=p.lit?F:GD;
  haft(L,J,-16,h+4,2.2,WD,{bands:[-13,7,h-4,h],bandR:S});grip(L,J,-12,4,2.1,LE,{wire:S,pitch:5});pommel(L,J,-17,3.1,S);
  plate(L,J,[[h-5,-7],[h-3,-12],[h+7,-11],[h+9,-2],[h+7,3],[h-6,3]],B);
  plate(L,J,[[h-5,-12],[h+7,-11],[h+7,-9],[h-4,-9]],S,{bevel:1});
  plate(L,J,[[h-3,1],[h+3,1],[h+5,4],[h+5,9],[h+7,12],[h+11,15],[h+12,17],[h-12,17],[h-11,15],[h-7,12],[h-5,9],[h-5,4]],E,{base:p.lit?.62:.4});
  plate(L,J,[[h-12,15],[h+12,15],[h+12,18],[h-12,18]],Rim,{bevel:1,base:p.lit?.85:.74});
  L.poly(J.pts([[h-11,18],[h+11,18],[h+8,21],[h-8,21]]),INK);
  plate(L,J,[[h-2,19],[h+2,19],[h+2,23],[h-2,23]],p.lit?W:S,{bevel:1});
};
Object.assign(BOLD[4],{crest:{style:'quill',at:[7,2]},bare:true});
Object.assign(BOLD[5],{stack:true,stackBase:.62});
// Gibbet Key's key: a brass bow, an iron bit with brass wards, its shaft iron banded in brass; white-hot on the tell
BOLD[5].weapon=(L,J,l,p)=>{
  const h=l-13,E=p.lit?F:BR;
  haft(L,J,-16,h+4,2.2,B,{bands:[-13,7,h-4,h],bandR:BR});grip(L,J,-12,4,2.1,LE,{wire:BR,pitch:5});pommel(L,J,-17,3.2,BR,{gem:O});
  blade(L,J,h,l,4,p.lit?F:B);
  plate(L,J,[[h-9,2],[h-9,19],[h-4,19],[h-4,13],[h,13],[h,20],[h+6,20],[h+4,1]],p.lit?F:B,{base:.62});
  plate(L,J,[[h-9,17],[h-4,17],[h-4,19],[h-9,19]],E,{bevel:1});plate(L,J,[[h,18],[h+6,18],[h+6,20],[h,20]],E,{bevel:1});
  pommel(L,J,h-5,9,E);const [u,v]=J.at(h-5);hole(L,u,v,5.4,5.4);
};
for(const b of Object.values(BOLD))b.pal={...trim(b.D),k:INK,c:FG.oath[2],e:FG.oath[3],E:FG.oath[4]};
