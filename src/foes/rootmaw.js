// The Rootmaw at the Low Road. The hole is fixed, the head moves, and links slide
// through the mouth of the tunnel at constant spacing. All distances are pixels.
const SHIELDS = [2,0,1,0,2,1,0];
const REST = 148, STEP = 14, BACK = 22, PLATES = 21;
const unit = x => Math.max(0,Math.min(1,x));
const ease = x => { const t = unit(x); return t*t*(3-2*t); };
const mix = (a,b,t) => a+(b-a)*ease(t);
const target = (e,F) => F.clamp(F.p.x-e.hole-14,34,205);
const active = e => !e.untargetable && !e.dying;
// Can a lunge along the floor get to him? Up on the bank, in the willow or beyond the last plate, it cannot.
const inReach = (e,F) => F.p.x>e.hole+8 && F.p.x<e.hole+246 && F.p.y>e.y-74;

function phase(e,state) {
  e.state = state; e.tm = 0;
  e.start = e.x-e.hole; e.fromH = e.height;
}
function rest(e,dead) {
  e.x = e.hole+REST; e.height = 11; e.lift = 0; e.jaw = 0;
  e.dying = dead; e.untargetable = true; e.box = null;
  e.deck = { left: 10-REST, right: 10, height: BACK };
  phase(e,dead ? 'corpse' : 'dormant');
}
export function initRootmaw(e,F) {
  e.hole = e.x; e.face = 1; e.hang = true; e.anchored = true;
  rest(e,!!F.G.save.rootmawSlain);
  if(e.dying) e.hp = 0;
}
function stoodOn(e,p) {
  if(p.dead || !p.onGround || p.dropT>0 || p.x<e.hole+10 || p.x>e.hole+REST+10) return false;
  // A walking approach can step up from either end. Landings already use player.backAt.
  if(p.y===e.y) {
    if(e.dying && (p.state==='slide' || p.state==='crouch')) return false;
    p.y-=BACK;
  }
  return p.y===e.y-BACK;
}
function spit(e,F) {
  const x=e.x+19, y=e.y-e.height, p=F.p, g=.12;
  const ticks=F.clamp(Math.round(Math.abs(p.x-x)/4),24,53);
  const dx=F.clamp(p.x-x,-240,270);
  F.shoot(e,{x,y,vx:dx/ticks,vy:(p.y-23-y)/ticks-g*(ticks+1)/2,g,r:5,life:94,parry:true,
    dmg:Math.ceil(F.st(e).atk*.7),frames:['rm_glob'],
    think(s) { if(s.t%3===0) F.debris(s.x,s.y,1,['#94a426','#ecf27e']); },
    onEnd(s) { F.debris(s.x,s.y,7,['#465816','#94a426','#ecf27e']); }});
  F.sfx('spitjet');
}
export function thinkRootmaw(e,F) {
  const p=F.p, t=++e.tm, angry=e.hp<e.hpMax*.5;
  const pose=(length,h,lift=1,jaw=0)=>{
    e.x=e.hole+length; e.height=h; e.lift=lift; e.jaw=Math.round(jaw);
  };
  switch(e.state) {
    case 'dormant':
      if(!stoodOn(e,p)) return;
      e.untargetable=false; phase(e,'wake');
      F.shake(3); F.sfx('roots'); F.G.banner={text:'THE ROOTMAW',t:0};
      break;
    case 'wake':
      pose(REST-8*ease(t/35),mix(11,43,t/34),ease(t/24),3*ease(t/30));
      if(t===6) F.sfx('skitter');
      if(t<=14 && e.deck) {
        const riding = p.onGround && p.y===e.y-e.deck.height && p.x>=e.hole+10 && p.x<=e.x+12;
        e.deck.height=BACK+Math.round(11*e.lift);
        if(riding) {
          p.y=e.y-e.deck.height;
          if(t===14) { p.onGround=false; p.vy=-3.8; if(!p.atk) p.state='jump'; }
        }
        if(t===14) e.deck=null;
      }
      if(t>=48) phase(e,'coil');
      break;
    case 'coil': {
      // Pull back and open the jaws before committing. The last 16 ticks are dodge time.
      // He is spat at where no lunge would find him. How long it holds the coil is never twice the same.
      if(t===1) {
        if(!inReach(e,F) && !e.spat) { phase(e,'venom'); break; }
        e.held=(angry?36:44)+F.irnd(-4,10); F.sfx('pincers');
      }
      const n=e.held;
      if(t<=n-16) e.aim=target(e,F);
      pose(mix(e.start,Math.max(24,e.aim-80),t/n),mix(e.fromH,38,t/n)+Math.sin(t*.3)*2,1,3*ease(t/18));
      if(t>=n) phase(e,'lunge');
      break;
    }
    case 'lunge': {
      e.spat=false;
      pose(mix(e.start,e.aim+8,t/12),mix(e.fromH,18,t/10),1,3-3*ease((t-7)/5));
      if(t===1) F.sfx('centipede');
      if(t>=4 && t<=15 && !e.bit) e.bit=F.strike(e,[-12,-e.height-10,39,22]);
      if(t===12) { F.shake(3); F.spawnFx('dust',e.x+14,e.y); }
      if(t>=18) { e.bit=false; phase(e,'winded'); }
      break;
    }
    case 'winded':
      pose(e.start,18+2*Math.sin(t*.14),.58);
      if(t>=(angry?32:48)) {
        // Hurt, it may coil and come a second time before it spits. Never a third.
        const again=angry && !e.twice && inReach(e,F) && Math.random()<.6;
        e.twice=again; phase(e,again?'coil':'venom');
      }
      break;
    case 'venom':
      pose(mix(e.start,92,t/32),mix(e.fromH,49,t/32)+2*Math.sin(t*.15),1,3*ease(t/22));
      e.spat=true;
      if(t===12) F.sfx('skitter');
      if(t===40 || t===60 || (angry && t===80)) spit(e,F);
      if(t>=(angry?103:87)) phase(e,'retreat');
      break;
    case 'retreat':
      pose(mix(e.start,-42,t/36),mix(e.fromH,12,t/19),1-ease(t/21));
      e.untargetable=e.x<e.hole+6;
      if(t>=36) phase(e,'buried');
      break;
    case 'buried':
      if(t===12 || t===27) { F.spawnFx('dust',e.hole+5,e.y); F.sfx('skitter'); }
      if(t>=40) { e.aim=target(e,F); phase(e,'burst'); F.sfx('centipede'); }
      break;
    case 'burst':
      pose(mix(-42,e.aim,t/24),mix(11,24,(t-9)/14),ease((t-8)/14),3*ease((t-6)/8));
      e.untargetable=e.x<e.hole+6;
      if(t>=10 && t<=26 && !e.untargetable && !e.bit) e.bit=F.strike(e,[-9,-e.height-10,34,21]);
      if(t>=28) { e.bit=false; phase(e,'recover'); }
      break;
    case 'recover':
      pose(e.start,mix(24,30,t/44),1,3-3*ease(t/10));
      if(t>=(angry?34:46)) phase(e,'coil');
      break;
  }
  // The shell and the head both take damage. Nothing inside the tunnel can be hit.
  e.box = [e.hole+3,e.y-e.height-12,Math.max(0,e.x-e.hole+14),e.height+11];
}
export function killRootmaw(e,F) {
  e.deck=null; phase(e,'death'); e.fromLift=e.lift; e.untargetable=true; e.flash=0;
  F.G.foeShots=F.G.foeShots.filter(s=>s.from!==e);
  F.G.save.rootmawSlain=true; F.storeSave();
  F.sfx('branch'); F.debris(e.x,e.y-e.height,14,F.st(e).bits); F.shake(4);
  return true;
}
export function fallRootmaw(e,F) {
  if(e.state==='corpse') {
    // Respect a deliberate drop through the shell even after dropT runs out.
    // The player needs room to start a slide under the bank.
    const p=F.p;
    if(p.x<e.x+e.deck.left || p.x>e.x+e.deck.right || p.y<=e.y-BACK) e.under=false;
    else if(p.dropT>0) e.under=true;
    if(!e.under) stoodOn(e,p);
    return;
  }
  const t=++e.tm;
  e.x=e.hole+mix(e.start,REST,t/38);
  e.height=mix(e.fromH,11,t/38)+Math.sin(Math.PI*unit(t/38))*15;
  e.lift=e.fromLift*(1-ease((t-8)/32));
  e.jaw=Math.round(3*(1-ease(t/30)));
  if(t===38) { F.sfx('shellFall'); F.shake(4); F.spawnFx('dust',e.x,e.y); }
  if(t>=48) { rest(e,true); stoodOn(e,F.p); }
}

export function drawRootmaw(ctx,e,x,y,F) {
  const collapsed=e.state==='corpse'||(e.dying&&e.tm>=38);
  const end=e.x-e.hole, form=collapsed?'dead':e.state==='dormant'?'sleep':e.state==='venom'&&e.tm>16?'acid':'live';
  const still=form==='sleep'||e.state==='corpse', clock=still?0:e.t;
  const mouth=Math.round(x-end), floor=Math.round(y), tunnel=33*16; // columns 4–36 in woods_4
  const frame=(key,dx,dy)=>F.drawFrame(ctx,e,'rm_'+key+(dx+end<-10?'_shade':''),x+dx,y+dy,false);
  const joints=[];
  // A fixed number of plates travels with the head, even when fully withdrawn.
  // The low ceiling keeps the rear legs folded, with just room for a crawling gait.
  const crawl=still ? 0 : e.dying ? 1-ease(e.tm/38) : e.state==='wake' ? e.lift : 1;
  for(let i=1; i<=PLATES; i++) {
    const dx=-i*STEP, d=end+dx;
    const open=ease(d/36), pulse=clock*.24-i*.84;
    const rise=open*e.lift, crouch=(1-open)*crawl;
    const h=11+rise*(11+2*Math.sin(pulse))+crouch*(2+1.5*Math.sin(pulse))
      +(e.height-11-11*e.lift)*ease(1-i/6)*ease(d/18);
    // Push off sequentially. A raised pair folds back under the throat.
    const stride=h>32 ? -1 : Math.round(Math.sin(pulse)*(rise+crouch));
    const leg=2*F.clamp(Math.round((h-2*Math.max(0,Math.cos(pulse))*(rise+crouch))/2),5,15);
    const folded=collapsed||(e.dying&&e.tm>16+Math.min(i,10)*2);
    joints.push({dx,h,stride,leg,i,folded});
  }
  // Clip to the two-tile passage under the bank and the open air beyond it.
  ctx.save(); ctx.beginPath();
  ctx.rect(mouth-tunnel,floor-32,tunnel,33);
  ctx.rect(mouth,floor-88,272,89);
  ctx.clip();
  frame('tail_'+form,-(PLATES+1)*STEP,-joints[PLATES-1].h);
  for(const j of joints) if(!j.folded) frame('leg_1_'+j.leg+'_'+(-j.stride),j.dx,-j.h);
  for(let n=joints.length-1;n>=0;n--) {
    const j=joints[n]; frame('plate_'+form+SHIELDS[(j.i-1)%SHIELDS.length],j.dx,-j.h);
  }
  if((e.state==='lunge'&&e.tm>=4&&e.tm<=10)||(e.state==='burst'&&e.tm>=12&&e.tm<=19))
    frame('rush',0,-e.height);
  // Fold the antennae under the low ceiling, including the turn in the dark.
  const head=end<0&&form==='live'&&!e.jaw?'tunnel':form;
  frame('head_'+head+(collapsed?0:e.jaw),0,-e.height);
  for(const j of joints) frame(j.folded?'claw':'leg_0_'+j.leg+'_'+j.stride,j.dx,-j.h);
  ctx.restore();
  if(active(e)) {
    const bx=Math.round(x-30), by=Math.round(y-e.height-33);
    ctx.fillStyle='#100c14'; ctx.fillRect(bx-1,by-1,62,5);
    ctx.fillStyle='#612034'; ctx.fillRect(bx,by,60,3);
    ctx.fillStyle='#f08d3a'; ctx.fillRect(bx,by,Math.ceil(60*e.hp/e.hpMax),2);
  }
}
