// The Red Vigil rebuilt after Caldris, the Red Vow: each knight its own helm, crest, device and harness, gilt
// where he is gilt. A helm is a silhouette pixelled by hand: '#' is a shell rounded under the one light, '=' a
// shell turned on an upright axis (a great helm's drum), '@' a second shell with its own rounding (a visor, a
// snout); digits are fixed tones, g/G/h/H/m the trim's ramp, k the ink of slits and breaths, c/e/E the sight.
import {FG, ENV, HERO, GD, LE, WD, ribbon} from '../_plate.mjs';
import {PHOBOS, FOES_BEASTS} from '../../palette.mjs';
import {sculpt, blade, guard, pommel, grip, haft, hole} from '../../bosses/_forge.mjs';
import {LIGHT} from '../../rig.mjs';
import {INK} from '../../palette.mjs';
const {steel:S,black:B,teal:T,brass:BR,oath:O}=FG,I=ENV.ice;
const A=[...T,HERO.coat[5],S[6]],F=ENV.flame,W=[...FG.porcelain,S[6]],FO=PHOBOS.forest,CU=FG.copper,WX=ENV.wax;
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
 ]),at:8} ,
 // Candlemas: a kettle hat for a candlestand, its face in the brim's shadow, the sight a flame
 7:{M:W,D:GD,flame:true,helm:shade([
  '.......######.......',
  '.....##########.....',
  '....############....',
  '...##############...',
  '...##############...',
  'hgggggggGGGGGGGGGGGH',
  '.h1112222333334444G.',
  '...%%%%%%%%%%%%%....',
  '...%%%%%%%%kkceEk...',
  '...%%%%%%%%%%%%%....',
  '...%%%%%%%k%k%%%....',
  '....%%%%%%%%%%%.....',
  '.....hgggGGGGg......'
 ],1,5),at:9},
 // Gilded Asp: a close helm with a serpent's head for a visor, its mouth a long seam, a fang at the corner
 8:{M:BR,D:FO,flame:true,helm:shade([
  '....#######..........',
  '..###########........',
  '.##############......',
  '################.....',
  '#################G...',
  '######hgggggGGGGGG...',
  '######@@@kkceEk@@@@G.',
  '######@@@@@@@@@@@@@@@G',
  '.#####kkkkkkkkkkkkkkk.',
  '.#####@@@@@@@@@HH@@G..',
  '..####@@@@@@@@@@@G....',
  '...###@@@@@@@@G.......',
  '....hhgggGGGGg........'
 ],1,6),at:7},
 // Keel Reaper: a sallet drawn into a shark's head, its tail long behind, gills cut under the sight
 9:{M:A,D:CU,helm:shade([
  '..........######......',
  '.......###########....',
  '.....##############...',
  '...#################..',
  '.###################..',
  '#####################.',
  '#hgg####hkkkkkkkceEk..',
  '.....###@@@@@@@@@@@@G.',
  '......##@@k@k@k@@@@@@G',
  '.......#@@k@k@k@@@@G..',
  '........@@@@@@@@@@....',
  '.........hggGGGGg.....'
 ],1,6),at:10} ,
 // Ash Mantle: a kiln for a helm, its stack on the crown, three louvres glowing across its face
 10:{M:PHOBOS.ash,D:PHOBOS.ember,C:FG.plume,flame:true,helm:shade([
  '......hggGGH........',
  '.......####.........',
  '.......####.........',
  '....##########......',
  '..##############....',
  '.################...',
  'hgggggggggGGGGGGGH..',
  '==================..',
  '=======eeeeeeeeEE...',
  '==================..',
  '=======eeeeeeeeEE...',
  '==================..',
  '=======eeeeeeeeEE...',
  '.=================..',
  '..===============...',
  '...hhgggGGGGGGGg....'
 ],1,5),at:8},
 // Chime Splitter: a bascinet with a hound's snout and an escapement slot; a gilt cog stands in its crown
 11:{M:FG.burnish,D:GD,C:FG.wine,flame:true,helm:shade([
  '.....########.......',
  '...############.....',
  '..##############....',
  '.################...',
  '.#################..',
  '######hgggkkkceEGG..',
  '######g@@@@@@@@@@@G.',
  '######g@@@k@k@k@@@@G',
  '.#####g@@@k@k@k@@@G.',
  '.#####g@@@@@@@@@@G..',
  '..####g@@@@@@@@G....',
  '...hhggGGGGGGg......'
 ],1,5),at:7},
 // Ivory Hart: a great helm drawn out into a stag's muzzle, the sight his eye, the nose dark at its tip
 12:{M:W,D:FG.brass,C:FG.moss,flame:true,helm:shade([
  '...######............',
  '.##########..........',
  '#############........',
  '##############.......',
  '###############G.....',
  '#######hggkceEk@@G...',
  '#######@@@@@@@@@@@@G.',
  '.######@@@@@@@@@@@@@@G',
  '.######@@@@@@@@@@@@kkG',
  '..#####@@@@@@@@@@@@G..',
  '...####@@@@@@@@@G.....',
  '....hhggGGGGGg........'
 ],1,5),at:7},
 // Veil Razor: a close helm with no face, only a mirror, a cold slit across it and the room's light in a bar down it
 13:{M:FOES_BEASTS.violet,D:W,C:FG.rose,helm:shade([
  '.....######.......',
  '...##########.....',
  '..############....',
  '.##############...',
  '.#######hgmGGH....',
  '#######hmGGHHGG...',
  '######hmGGHHmGGG..',
  '######gmGHHmmGGGm.',
  '######gkkkkkkkceE.',
  '.#####gmHHmmgggm..',
  '.#####hgHmmgggh...',
  '..####hhgmgghh....',
  '...####hhhhh......'
 ],1,5),at:7},
 // The Iron Abbot: a flat-topped great helm in a violet cowl hemmed in gilt, only its iron face out of the hood
 14:{M:PHOBOS.grey,D:GD,C:PHOBOS.violet,flame:true,helm:shade([
  '.....qrrsssst........',
  '...qqrrrssssstt......',
  '..qqrrrrsssssssst....',
  '.pqqrrrrrssssssssgg..',
  '.pqqrrprrrrsssssgG##.',
  'pqqrrrprrrrrrrrg####.',
  'pqqrrrprrrrrrrg#####.',
  'pqqrrrprrrrrrg######.',
  'pqqrrrprrrrrrghggGGGG',
  'pqqrrrprrrrrrgkkkceEk',
  'pqqrrprrrrrrrg######.',
  '.pqrrprrrrrrrg#k#k#k.',
  '.pqrrprrrrrrrg######.',
  '..pqqprrrrrrrhhggGGG.'
 ],1,5),at:9}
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
// a cell at a time in a crest's own frame (s forward, t down; turned with the helm when it lies on its side)
const cell=(L,J,s,t,c)=>{const [x,y]=J.at(s+.5,t+.5);L.px(Math.floor(x),Math.floor(y),c)};
// a candle standing on (x, y): three columns of wax lit from the front, a run of wax down its side, a wick and its flame
function candle(L,J,x,y,h,p,run){
  for(let t=y-h;t<y;t++){cell(L,J,x-1,t,WX[0]);cell(L,J,x,t,WX[1]);cell(L,J,x+1,t,WX[2])}
  cell(L,J,x,y-h,WX[2]);if(run)for(let t=y-h+2;t<y+Math.abs(run);t++)cell(L,J,x+2*Math.sign(run),t,WX[1]);
  // the flame: three wide and five tall, orange round a pale core, leaning back on the march; taller on the tell
  const tall=p?.lit?7:5,lean=(p?.wind??0)>3?-1:(p?.wind??0)<-3?1:0,top=y-h-1;
  cell(L,J,x,top,INK);
  for(let n=1;n<=tall;n++){const dx=n>tall-2?lean:0,tip=n===tall,base=n===1;
    cell(L,J,x+dx,top-n,tip||base?F[3]:p?.lit&&n<tall-1?F[5]:F[4]);
    if(!tip&&!base)for(const e of [-1,1])cell(L,J,x+dx+e,top-n,F[3]);}
}
// Candlemas's candles: one tall on the crown, one at each end of the brim, their wax running over its edge
BOLD[7].crest={at:[0,0],draw(L,J,p,lead=()=>0){
  candle(L,J,10+lead(0),0,9,p);candle(L,J,1+lead(5),5,5,p,-2);candle(L,J,18+lead(5),5,5,p,2);
}};
// the Asp's crest: a cobra reared from the back of his crown, its hood spread, its head over his brow
BOLD[8].crest={at:[3,1],draw(L,J,p){
  const sw=Math.max(-3,Math.min(4,(p?.wind??0)*.3));
  ribbon(L,J.pts([[0,2],[-4,-3],[-4-sw*.3,-9],[0-sw*.5,-14]]),[3.4,3.6,3,2.6],(q)=>FO[q<-.45?4:q>.45?1:2],{flat:true});
  plate(L,J,[[-4-sw,-12],[-6-sw,-18],[-3-sw,-24],[3-sw,-25],[7-sw,-20],[4-sw,-13]],FO,{bevel:1.4,base:.5});
  plate(L,J,[[-1-sw,-14],[-2-sw,-19],[1-sw,-22],[4-sw,-19],[2-sw,-14]],WX,{bevel:1,base:.6});
  plate(L,J,[[2-sw,-25],[10-sw,-24],[12-sw,-22],[4-sw,-20]],FO,{bevel:1,base:.6});
  plate(L,J,[[3-sw,-26],[8-sw,-25],[9-sw,-24],[3-sw,-24]],BR,{bevel:1,base:.7});
}};
// Keel Reaper's dorsal fin, swept back off his crown, its leading edge in copper
BOLD[9].crest={at:[13,1],draw(L,J,p){
  const sw=Math.max(-2,Math.min(3,(p?.wind??0)*.2));
  plate(L,J,[[-6,1],[-4,-3],[-5,-8],[-9-sw,-14],[-1,-11],[4,-5],[6,1]],A,{bevel:1.6,base:.5});
  plate(L,J,[[-9-sw,-14],[-1,-11],[4,-5],[6,1],[4,1],[2,-4],[-2,-9]],CU,{bevel:1,base:.62});
}};
// Candlemas's censer-mace: a pierced gilt censer on an iron haft, embers behind its lancets, white-hot on the tell
BOLD[7].weapon=(L,J,l,p)=>{
  const c=l-19,E=p.lit?F:GD;
  haft(L,J,-16,c-3,2.2,B,{bands:[-13,7,c-9,c-5],bandR:GD});grip(L,J,-12,4,2.1,LE,{wire:GD,pitch:5});pommel(L,J,-17,3.1,GD,{gem:F});
  // a collar, a round bowl, a bright rim, and a pointed lid pierced with three lancets, a finial on its crown
  plate(L,J,[[c-4,-3.5],[c,-4],[c,4],[c-4,3.5]],GD,{bevel:1,base:.62});
  plate(L,J,[[c,-4],[c+2,-7],[c+6,-7.5],[c+6,7.5],[c+2,7],[c,4]],E,{base:p.lit?.6:.44});
  plate(L,J,[[c+5.5,-9],[c+7.5,-9],[c+7.5,9],[c+5.5,9]],E,{bevel:1,base:p.lit?.85:.74});
  plate(L,J,[[c+7.5,-8],[c+12,-7.5],[c+16,-4.5],[c+19,0],[c+16,4.5],[c+12,7.5],[c+7.5,8]],E,{base:p.lit?.6:.5});
  for(const t of [-6,-1.5,3]){
    L.poly(J.pts([[c+8.5,t],[c+12.5,t],[c+14.5,t+1.5],[c+12.5,t+3],[c+8.5,t+3]]),INK);
    L.poly(J.pts([[c+9,t+.6],[c+12.5,t+.6],[c+13.7,t+1.5],[c+12.5,t+2.4],[c+9,t+2.4]]),p.lit?F[4]:F[3]);
    L.poly(J.pts([[c+9.5,t+1.1],[c+12.5,t+1.1],[c+12.5,t+1.9],[c+9.5,t+1.9]]),p.lit?F[5]:F[4]);
  }
  pommel(L,J,c+20.5,2.3,E);
};
// the Asp's blades: wavy as a serpent, a brass guard whose quillons curl toward the point, a green grip
BOLD[8].weapon=(L,J,l,p)=>{
  grip(L,J,-8,3,2,FO,{wire:BR,pitch:3});pommel(L,J,-10,2.8,BR,{kind:'pear'});
  // a kris: broad at the guard, three tight waves to the point, a dark spine, its lit edge bright
  const R=p.lit?F:S,wave=(s)=>Math.sin((s-6)*.36)*1.1*Math.min(1,(s-5)/6),hw=(s)=>s>l-8?2.7*(l+1-s)/9:2.7-(s-5)/(l-5)*.5,top=[],bot=[];
  for(let s=5;s<=l;s+=1){top.push([s,wave(s)-hw(s)]);bot.unshift([s,wave(s)+hw(s)])}
  plate(L,J,[...top,[l+1,wave(l+1)],...bot],R,{base:.7,contrast:.34,bevel:1.3});
  const lit=J.n[0]*LIGHT[0]+J.n[1]*LIGHT[1]>0?1:-1;
  for(let s=6;s<l-3;s++){cell(L,J,s,Math.floor(wave(s)),R[1]);cell(L,J,s,Math.floor(wave(s)+lit*(hw(s)-.6)),R[R.length-1])}
  guard(L,J,4,5,BR,{curl:2,w:2.4});
};
// Keel Reaper's anchor: an iron shank on the haft, its two arms swept back to the flukes, a bill past the crown
BOLD[9].weapon=(L,J,l,p)=>{
  const h=l-13,E=p.lit?F:S,st=h-6;
  haft(L,J,-16,st,2.2,B,{bands:[-13,7],bandR:CU});grip(L,J,-12,4,2.1,LE,{wire:CU,pitch:5});pommel(L,J,-17,3.1,CU);
  plate(L,J,[[st,-2.6],[l-4,-2.2],[l-4,2.2],[st,2.6]],B,{bevel:1,base:.5});
  // the arms: one thick crescent out of the crown, a broad fluke at each end barbed back toward the hand
  for(const d of [-1,1]){
    plate(L,J,[[l-2,0],[l-4,6*d],[l-8,10.5*d],[l-14,13*d],[l-15,9.5*d],[l-10,7*d],[l-7,2*d]],E,{base:.62,bevel:1.4});
    plate(L,J,[[l-11,8*d],[l-22,10.5*d],[l-14,17*d]],E,{base:.66,bevel:1.3});
  }
  blade(L,J,l-3,l+4,2.6,E);pommel(L,J,l-5,3.2,CU);
  const [u,v]=J.at(st-1);pommel(L,J,st-1,4.2,CU);hole(L,u,v,2,2);
};
Object.assign(BOLD[7],{stack:true,gem:PHOBOS.blood});
Object.assign(BOLD[8],{C:FO});
Object.assign(BOLD[9],{cloak:36,cape:{rag:3}});
// Ash Mantle's stack smokes: three puffs drifting back off it, each smaller and paler, a cinder in the first
BOLD[10].crest={at:[9,0],draw(L,J,p){
  const sw=Math.max(-3,Math.min(4,(p?.wind??0)*.35)),A2=PHOBOS.ash;
  for(const [s,t,r,R] of [[-2,-6,3.2,[A2[2],A2[3],A2[4]]],[-9-sw*.6,-12,2.6,[A2[3],A2[4],A2[5]]],[-15-sw,-16,2.1,[A2[4],A2[4],A2[5]]]]){
    const s0=Math.round(s);for(let ds=-3;ds<=3;ds++)for(let dt=-3;dt<=3;dt++){if(ds*ds+dt*dt>r*r)continue;const v=(ds*.6-dt*.8)/r;cell(L,J,s0+ds,t+dt,v>.3?R[2]:v<-.4?R[0]:R[1])}}
  const c=-2;cell(L,J,c,-6,F[3]);cell(L,J,c+1,-6,p?.lit?F[5]:F[4]);cell(L,J,c,-5,F[3]);cell(L,J,c+1,-5,F[3]);
}};
// a toothed wheel about (s, t): a gilt disc, square teeth as wide as their gaps, a dark hub
function cog(L,J,s0,t0,r,R,turn,n=14){
  pommel(L,J.sub(s0,t0),0,r,R);
  for(let k=0;k<n;k++){const a=(k/n)*Math.PI*2+turn*Math.PI/180,cs=Math.round(s0+Math.cos(a)*(r+1.3)-.5),ct=Math.round(t0+Math.sin(a)*(r+1.3)-.5),
    lit=Math.cos(a)*.6-Math.sin(a)*.8>0?R[R.length-2]:R[2];
    for(const [ds,dt] of [[0,0],[1,0],[0,1],[1,1]])cell(L,J,cs+ds,ct+dt,lit)}
  pommel(L,J.sub(s0,t0),0,2.8,R);for(const [ds,dt] of [[-1,-1],[0,-1],[-1,0],[0,0]])cell(L,J,s0+ds,t0+dt,INK);
}
// Chime Splitter's crest: a gilt cog half sunk in a slot of his crown, turning a tooth with each beat
BOLD[11].crest={at:[8,1],draw(L,J,p){cog(L,J,-1,-7,8,GD,Math.round((p?.wind??0)*.9)*360/14)}};
// Ivory Hart's antlers: two beams of bone swept back and up, three tines forward off each, the far one in shadow; an ear
const BO=PHOBOS.bone;
BOLD[12].crest={at:[6,1],draw(L,J,p){
  const sw=Math.max(-2,Math.min(3,(p?.wind??0)*.15));
  for(const [d,R] of [[-3,[BO[0],BO[0],BO[1],BO[2],BO[3]]],[0,BO]]){
    const o=(s,t)=>[s+d-sw*(t<-10?1:0),t];
    ribbon(L,J.pts([o(0,1),o(-4,-6),o(-6,-14),o(-4,-22),o(0,-28)]),[3.4,3,2.6,2.2,1],(q)=>R[q<-.45?4:q>.45?1:2],{flat:true});
    for(const [a,b,c] of [[o(-4,-6),o(3,-10),o(6,-15)],[o(-6,-14),o(1,-18),o(4,-23)],[o(-4,-22),o(2,-26),o(4,-30)]])
      ribbon(L,J.pts([a,b,c]),[2.4,1.8,.8],(q)=>R[q<-.45?4:q>.45?1:2],{flat:true});
  }
  plate(L,J,[[-6,2],[-11,-1],[-13,-4],[-8,-3],[-3,0]],W,{bevel:1.2,base:.55});
}};
// Ash Mantle's sledge: a forge hammer, an iron block on an ash haft strapped in iron, its face red-hot; white on the tell
BOLD[10].weapon=(L,J,l,p)=>{
  const h=l-8,E=p.lit?F:PHOBOS.ember,IR=PHOBOS.grey;
  haft(L,J,-16,h+4,2.4,WD,{bands:[-13,7,h-7,h-4],bandR:IR});grip(L,J,-12,4,2.2,LE,{wire:IR,pitch:5});pommel(L,J,-17,3.2,IR);
  plate(L,J,[[h-6,-11],[h+6,-11],[h+7,-9],[h+7,9],[h+6,11],[h-6,11],[h-7,9],[h-7,-9]],IR,{base:.5,bevel:1.6});
  plate(L,J,[[h-6,7],[h+6,7],[h+7,9],[h+7,13],[h-7,13],[h-7,9]],E,{base:p.lit?.7:.55,bevel:1.2});
  plate(L,J,[[h-4,-11],[h+4,-11],[h+2,-15],[h-2,-15]],IR,{bevel:1,base:.62});
  for(const t of [-6,0])plate(L,J,[[h-7,t],[h+7,t],[h+7,t+2],[h-7,t+2]],IR,{bevel:.8,base:.32});
};
// Chime Splitter's pendulum axe: a gilt bob with a dial for a face, a steel crescent hung on it, an iron rod
BOLD[11].weapon=(L,J,l,p)=>{
  const h=l-12,E=p.lit?F:S;
  haft(L,J,-16,h,2.1,B,{bands:[-13,7,h-6,h-3],bandR:GD});grip(L,J,-12,4,2.1,LE,{wire:GD,pitch:5});pommel(L,J,-17,3,GD);
  plate(L,J,[[h-2,5],[h+2,5],[h+3,12],[h-3,12]],S,{bevel:1,base:.5});
  plate(L,J,[[h-14,4],[h-12,12],[h-7,18],[h,21],[h+7,18],[h+12,12],[h+14,4],[h+8,9.5],[h,11],[h-8,9.5]],E,{base:.7,contrast:.34});
  plate(L,J,[[h-2,-8],[h+2,-8],[h+1,-13],[h-1,-13]],E,{bevel:1,base:.6});
  pommel(L,J,h,7.4,GD);const [u,v]=J.at(h);L.ellipse(u,v,4.6,4.6,p.lit?F[5]:W[5]);
  // the dial: ticks at twelve, three, six and nine; the minute hand long to twelve, the hour hand short to four
  const U=Math.round(u),V=Math.round(v);for(const [x,y] of [[0,-4],[4,0],[0,4],[-4,0]])L.px(U+x,V+y,INK);
  L.line(U,V,U,V-3,INK);L.line(U,V,U+2,V+1,INK);
  blade(L,J,l-2,l+4,2,E);
};
// Ivory Hart's blade: a broad steel longsword, its crossguard two antler tines curling toward the point, a brass pommel
BOLD[12].weapon=(L,J,l,p)=>{
  grip(L,J,-12,4,2.1,LE,{wire:FG.brass,pitch:4});pommel(L,J,-14,3.4,FG.brass,{kind:'pear',gem:FG.moss});
  blade(L,J,5,l,4.4,p.lit?F:S,{fuller:true,tip:13});
  for(const d of [-1,1]){
    ribbon(L,J.pts([[5,0],[4,d*5],[7,d*9],[12,d*11]]),[3,2.6,2,.8],(q)=>BO[q<-.45?4:q>.45?1:2],{flat:true});
    ribbon(L,J.pts([[4,d*5],[0,d*7],[-1,d*10]]),[2,1.4,.6],(q)=>BO[q<-.45?4:q>.45?1:2],{flat:true});
  }
  plate(L,J,[[2,-3],[7,-3],[7,3],[2,3]],FG.brass,{bevel:1,base:.6});
};
// Veil Razor's crest: a crescent moon standing on his crown in pale metal, a rose veil pinned under it and thrown back
const RO=FG.rose;
BOLD[13].crest={at:[6,1],draw(L,J,p){
  const w=Math.max(-6,Math.min(9,(p?.wind??0)*.7)),path=[[1,0],[-4,-1],[-10,2],[-15,8+w*.3],[-18,15+w*.7],[-19,21+w]];
  const lay=(pts,wd,fn)=>ribbon(L,J.pts(pts),wd,fn,{flat:true});
  lay(path.map(([a,b])=>[a-1,b+2]),[3,6,8,8,6,2],()=>RO[1]);
  lay(path,[3,6,8,7,5,1.5],(q)=>RO[q<-.4?3:q>.5?1:2]);
  lay(path.slice(1).map(([a,b],n)=>[a+1,b-2-n*.4]),[1,1.4,1.4,1,.6],()=>RO[4]);
  const arc=(r,a,c=[2,-5])=>[c[0]+Math.cos(a)*r,c[1]+Math.sin(a)*r],A0=[],A1=[];
  for(let n=0;n<=12;n++){const a=Math.PI*(.35+1.3*n/12);A0.push(arc(5,a));A1.unshift(arc(3.6,a,[3.6,-5.4]))}
  plate(L,J,[...A0,...A1],W,{bevel:1.1,base:.62});
}};
// the Abbot's cowl ends in a long tail down his back, swinging behind him
BOLD[14].crest={at:[3,2],draw(L,J,p){
  const C=BOLD[14].C,sw=Math.max(-4,Math.min(6,(p?.wind??0)*.45));
  ribbon(L,J.pts([[0,0],[-4,3],[-7,9],[-8-sw*.5,16],[-7-sw,23]]),[4.4,4,3.4,2.6,1.2],(q)=>C[q<-.45?4:q>.45?1:3],{flat:true});
  ribbon(L,J.pts([[-1,1],[-5,5],[-7,10],[-8-sw*.5,15]]),[.8,1,1,.6],()=>C[2],{flat:true});
}};
// Veil Razor's razors: two thin crescents ground on the inner curve, bright along that edge, rose grips
BOLD[13].weapon=(L,J,l,p)=>{
  const R=p.lit?[RO[2],RO[3],RO[4],RO[5],W[4],W[5]]:W;
  grip(L,J,-8,3,2,RO,{wire:W,pitch:3});pommel(L,J,-10,2.6,W);
  const c=(s)=>-9*Math.sin(Math.PI*(s-4)/(l-4)),hw=(s)=>2.1*Math.sin(Math.PI*Math.min(.92,(s-4)/(l-4)))**.7+.5,top=[],bot=[];
  for(let s=4;s<=l;s++){top.push([s,c(s)-hw(s)]);bot.unshift([s,c(s)+hw(s)])}
  plate(L,J,[[2,-2],...top,[l+1,.6],...bot,[2,2]],R,{base:.66,contrast:.36,bevel:1.2});
  for(let s=7;s<l-3;s++)cell(L,J,s,Math.floor(c(s)+hw(s)-.7),R[R.length-1]);
  guard(L,J,3,4,W,{curl:1,w:2});
};
// the Abbot's crozier: an iron staff carried up into a gilt crook that turns back on itself, its outer curve a steel
// blade; a knop where the crook springs; white-hot on the tell
BOLD[14].weapon=(L,J,l,p)=>{
  const cs=l-12,ct=-11,E=p.lit?F:GD,IR=PHOBOS.grey,rc=(d)=>11-4.6*(90-d)/305,at=(r,d)=>{const a=d*Math.PI/180;return [cs+Math.cos(a)*r,ct+Math.sin(a)*r]};
  haft(L,J,-16,cs,2.2,IR,{bands:[-13,7,cs-12,cs-9],bandR:GD});grip(L,J,-12,4,2.1,LE,{wire:GD,pitch:5});pommel(L,J,-17,3.1,GD);
  // the blade: a crescent ground along the crook's outer curve, from its front round over its crown
  const edge=[],root=[];for(let d=45;d>=-135;d-=9){edge.push(at(rc(d)+1.6+4.6*Math.sin(Math.PI*(45-d)/180)**.8,d));root.unshift(at(rc(d)+1.4,d))}
  plate(L,J,[...edge,...root],p.lit?F:IR,{base:.74,contrast:.34,bevel:1.2});
  // the crook: a gilt band that narrows as it winds in on itself, a knob at the end of the curl
  const out=[],inn=[];for(let d=90;d>=-215;d-=10){const w=2.3-.7*(90-d)/305;out.push(at(rc(d)+w,d));inn.unshift(at(rc(d)-w,d))}
  plate(L,J,[...out,...inn],E,{base:.6,bevel:1.3});
  pommel(L,J.sub(...at(rc(-215),-215)),0,2.2,E);
  pommel(L,J,cs-5,3.6,E);
};

Object.assign(BOLD[10],{stack:true,haute:true});
BOLD[11].gem=PHOBOS.blood;
Object.assign(BOLD[12],{cloak:46});
Object.assign(BOLD[13],{noGilt:true,sight:[FG.rose[3],FG.rose[5],W[5]]});
// Gibbet Key's sight burns, beside his brass (no oath-blue by gold)
BOLD[5].flame=true;
BOLD[14].gem=PHOBOS.blood;
for(const b of Object.values(BOLD))b.pal={...trim(b.D),k:INK,...(b.sight?{c:b.sight[0],e:b.sight[1],E:b.sight[2]}:b.flame?{c:F[2],e:F[3],E:F[4]}:{c:FG.oath[2],e:FG.oath[3],E:FG.oath[4]})};
// the Asp's helm trimmed in its own bright brass: the green is the serpent's and his cloth's
Object.assign(BOLD[8].pal,{h:BR[2],g:BR[3],m:BR[4],G:BR[5],H:BR[6]});
// the Abbot's cowl: his own violet, lit along its crown, deep in the shadow of its hood
{const C=BOLD[14].C;Object.assign(BOLD[14].pal,{p:C[1],q:C[2],r:C[3],s:C[4],t:C[5]})}
