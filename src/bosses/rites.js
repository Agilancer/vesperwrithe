// New attack scores. S = arc, D = drive, C = targeted casting.
// Records contain only the world contract and the new phase sequences.
export const scores={
  cinder: [260, [90,160], null, null, ["CSD","DSC","CDDSS"], 35],
  road: [60, [4,8], {"room":"road","x0":18,"x1":44,"x":31.5,"y":23}, null, ["SCD","CDS","DSCSC"], 54],
  hall: [90, [6,12], {"room":"hall","x0":14,"x1":57,"x":32.5,"y":27}, null, ["SDC","CSC","CDSDC"], 44],
  alpha: [390, [85,150], {"room":"menagerie_5k","x0":1,"x1":35,"x":12,"y":23}, null, ["DSD","DCS","DSCDS"], 29],
  rookeries: [280, [90,170], null, null, ["CDS","SDC","DCDSC"], 37],
  chainmarket: [300, [120,220], null, null, ["DCS","CSS","CDCSD"], 42],
  wharf: [380, [100,180], null, true, ["CSD","DSC","SDCCD"], 39],
  tanners: [430, [60,110], null, true, ["SDC","DSS","DSCSD"], 34],
  boneyards: [420, [60,110], null, null, ["CDS","DCS","CDSSD"], 33],
  barracks: [440, [36,70], null, null, ["DSC","SSD","DDCSC"], 31],
  magesrise: [430, [70,120], null, true, ["CSD","CCS","SDCSC"], 36],
  dukesrow: [430, [90,160], null, true, ["DCD","CDS","CDCSD"], 30],
  approach: [520, [40,80], null, null, ["DSC","SCD","SDCDC"], 29],
  cloister: [140, [8,16], null, null, ["SCD","DCS","CSSDC"], 40],
  undercroft: [170, [10,18], null, null, ["SDC","CDS","SDCSD"], 38],
  chapel: [220, [12,22], null, null, ["CDS","CSC","CDSCD"], 34],
  stacks: [300, [60,110], null, null, ["CSD","DSC","CCSDC"], 31],
  lab: [380, [70,130], null, null, ["DCS","CSD","DDSCS"], 33],
  aqueduct: [460, [80,150], null, null, ["DSD","SDC","DCSCD"], 28],
  ossuary: [560, [90,170], null, null, ["SCD","SDC","CSDSC"], 37],
  armoury: [640, [100,190], null, null, ["SSD","DSC","SDSDC"], 28],
  conservatory: [420, [70,130], null, null, ["DCS","SCD","DCSDC"], 34],
  menagerie: [460, [80,140], null, null, ["DSD","DCS","DSDSC"], 31],
  mirrors: [500, [90,150], null, null, ["CDS","CSD","CSSDC"], 32],
  foundry: [560, [100,170], null, null, ["SCD","SDC","SDDSC"], 41],
  clock: [620, [110,180], null, null, ["DSD","SCD","CDDSC"], 30],
  observatory: [380, [260,420], null, null, ["CSD","DCC","CSCDC"], 32],
  ramparts: [420, [280,460], null, null, ["DSC","DDC","CDSDC"], 27],
  oubliette: [440, [300,480], null, null, ["CDS","DSC","SCDSC"], 31],
  keep: [480, [320,520], null, null, ["DSD","CDS","DSDCS"], 26],
  spire: [1200, [700,1000], null, null, ["SDC","DCSC","CSDCDS"], 24]
};
// Each spell is assembled in world coordinates at release. Delayed thorns
// mark a floor target, seeds launch from the baked muzzle of the release.
export function invoke(e,F,d,cell){
 const {G,clamp}=F,face=e.face,h=e.level, x=e.x+face*cell.muzzle[0],y=e.y+cell.muzzle[1],floor=e.home;
 const u=e.mark,tx=u[0],ty=u[1]-26,dir=tx>=x?1:-1;
 const pin=(pos,delay=0)=>e.magic.push({kind:1,x:clamp(pos,e.left-18,e.right+18),y:floor,t:-32-delay,end:22});
 const seed=(x,y,vx,vy,gravity=0,delay=0,bounce=0)=>e.magic.push({kind:0,x:clamp(x,10,G.rw-10),y,vx,vy,gravity,t:-delay-(Math.abs(x-tx)<54&&Math.abs(y-ty)<66?18:0),end:148,bounce});
 const fan=(count,spread,speed,angle=0)=>{let a=Math.atan2(ty-y,tx-x)+angle;for(let j=0;j<count;j++){let q=a+(j-(count-1)/2)*spread;seed(x,y,Math.cos(q)*speed,Math.sin(q)*speed)}};
 const rain=(n,gap,dt,drift=0)=>{for(let j=0;j<n;j++)seed(tx+gap*(j-(n-1)/2),floor-238,drift,2.5,.026,12+j*dt)};
 const wave=(n,step,span,offset=0)=>{for(let j=0;j<n;j++)pin(tx+(offset+j)*step*dir,j*span)};
 const skip=(speed,gap,n)=>{for(let j=0;j<n;j++)seed(x,y,dir*(speed+j*.64),-1.4,.14,j*gap,2)};
 const pair=(width,wait)=>{pin(tx-width,wait);pin(tx+width,wait)};
 const ring=(n,speed,tilt)=>{for(let j=0;j<n;j++){let a=j*6.283185/n+tilt;seed(x,y,Math.cos(a)*speed,Math.sin(a)*speed)}};
 // A sustained perch commits the caster to the marked ledge. Keep the
 // warning fixed as Straker drops away, so a last-second escape is safe.
 const camp=e.dislodge&&u[1]<floor-52&&Math.abs(tx-e.targetX)<24;
 switch(d.spell){
 case 'forge':skip(3.3,12,h);pin(tx,18);if(h===3)pair(86,41);break;
 case 'thicket':wave(1+h,56,16);break;
 case 'psalm':fan(1+h,.34,3.6);if(h>1)rain(h,116,18);break;
 case 'avalanche':rain(h+2,69,6,-dir*.8);if(h===3)skip(3,20,1);break;
 case 'pluck':rain(2+h,82,15);fan(h,.38,3.6);break;
 case 'tithe':if(camp)seed(tx,ty-86,0,1.8,.09,26);pair(88,0);pair(39,18);if(h>1)pin(tx,46);if(h===3)fan(3,.42,3);break;
 case 'ebb':for(let i=0;i<2+h;i++)seed(tx+dir*164,floor-(i%2?105:17),-dir*3.8,0,0,18+i*28);break;
 case 'split':fan(h,.37,4);wave(2+h,59,13,-1);break;
 case 'crypt':if(camp)seed(tx-108*dir,ty-45,dir*3,1.25,0,29);pin(tx);for(let j=1;j<=h;j++)pair(69*j,j*15);break;
 case 'march':for(let j=0;j<h+1;j++)seed(x,floor-[22,86,24,111][j],dir*4.1,0,0,j*23);break;
 case 'dream':ring(7+h*2,2.4,e.turn*.38);rain(h,130,10);break;
 case 'plume':fan(2+h,.5,3.5);if(h===3)pin(tx,38);break;
 case 'spiral':ring(6+h,3,face>0?e.turn*.57:Math.PI-e.turn*.57);skip(2.7,21,Math.min(2,h));break;
 case 'canon':rain(camp?3:2+h,98,19,camp?0:dir*1.2);pair(65,42);break;
 case 'siphon':for(let j=0;j<=h;j++)for(let f of [-1,1])seed(tx+f*176,camp&&j===1?ty:floor-20-66*(j%2),-f*3.5,0,0,10+j*24);break;
 case 'toll':ring(7,3.5,.21);for(let i=1;i<h;i++)pair(66*i,15*i);pin(tx);break;
 case 'script':wave(2+h,64,9,-2);fan(h,.39,3.3);break;
 case 'prism':if(camp)seed(tx-dir*82,ty-46,dir*2.7,0,.10,24);skip(2.6,6,1+h);if(h>1)pair(69,24);break;
 case 'flood':for(let i=0;i<h+1;i++)seed(x,floor-15,dir*4.4,-3-i*.93,.15,13*i,1);break;
 case 'charnel':rain(camp?5:3+h,64,8);wave(h,-74,14,0);break;
 case 'echo':fan(3,.48,4);for(let i=0;i<h;i++)seed(tx+dir*160,floor-[17,104,20][i],-dir*3.9,0,0,49+i*27);break;
 case 'pollen':ring(8,1.95,e.turn*.12);wave(h,83,18);break;
 case 'fault':for(let j=0;j<h+1;j++)pin(e.x+face*(65+j*61),j*9);pin(tx,27);break;
 case 'lace':for(let f of [-1,1])for(let i=0;i<1+h;i++)seed(tx+f*(97+i*46),floor-209,-f*2.3,2.85,0,9+i*10);break;
 case 'steam':skip(3,21,h);for(let j=0;j<h+1;j++)pin(x+dir*(80+j*77),j*19);break;
 case 'minute':for(let j=0;j<12;j++){let a=j*Math.PI/6;seed(tx+125*Math.cos(a),floor-119+105*Math.sin(a),-2.6*Math.cos(a),-2.3*Math.sin(a),0,38+j*(4-h))}break;
 case 'comet':rain(2+h,66,9,dir*2.6);ring(4+h,2.8,.52);break;
 case 'gale':fan(h+1,h===3?.49:.28,4.4);rain(h+1,96,14,-dir*2.1);break;
 case 'undertow':if(camp)seed(tx+dir*128,ty,-dir*3.5,0,0,30);wave(1+h,-61,16,-1);for(let f of [-1,1])seed(tx+f*188,floor-27,-f*3.1,-3,.12,26,2);break;
 case 'pack':pair(107,4);skip(3.5,19,h);pin(tx,44);break;
 case 'eclipse':ring(6+h,2.8,.34);pin(tx,46);if(h>=2)pair(97,16);if(h===3)rain(4,114,19);break;
 default:throw Error(d.area)
 }
}
export function magicStep(e,F){
 for(let m of e.magic){
  m.t++;
  if(m.t<0)continue;
  if(m.kind)m.box=[m.x-14,m.y-50,28,50];
  else {
   m.x+=m.vx;m.y+=m.vy;m.vy+=m.gravity;
   if(m.y>e.home-8&&m.vy>0){
    if(m.bounce>0){m.y=e.home-8;m.vy=-Math.min(5.3,m.vy*.83);m.bounce--}
    else m.end=m.t
   }
   m.box=[m.x-8,m.y-8,16,16]
  }
  if(m.t<m.end&&m.x>=0&&m.x<F.G.rw){let [x,y,w,h]=m.box;
   F.strike(e,[e.face>0?x-e.x:e.x-x-w,y-e.y,w,h],Math.max(1,Math.round(F.st(e).atk*.72)))}
 }
 e.magic=e.magic.filter(m=>m.t<m.end&&m.x>=0&&m.x<F.G.rw)
}
