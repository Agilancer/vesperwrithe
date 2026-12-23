// The Unquiet Wake. Each pair has a separate lazy atlas. The painters bake
// body offsets, step lengths, cue positions and the exact live drawings.
const blood = ['#5e0818','#981020','#d42a2a','#c5b59a'];
const roster = [
  // kind, name, area, half width, height, hp, atk, reach, recovery, weak, fragments
  ['jawjack','Jawjack','undercroft',20,32,16,8,66,45,'crush','#7e8ca8'],
  ['gutspool','Gutspool','tanners',15,72,27,10,131,59,'fire','#a8605a'],
  ['waxvicar','The Wax Vicar','chapel',14,84,22,11,131,76,'ice','#ebe1c2'],
  ['tollhusk','Toll Husk','chapel',21,84,33,12,135,82,'storm','#dcbf6c'],
  ['hivesexton','Hive Sexton','boneyards',18,61,24,9,130,61,'fire','#b58d3e'],
  ['pallchoir','The Pall Choir','boneyards',27,105,49,14,101,77,'holy','#b58d3e'],
  ['brineclaw','Brineclaw','wharf',21,66,32,12,81,54,'storm','#5e7a84'],
  ['glasslung','Glass Lung','lab',16,68,23,10,137,70,'crush','#c3cf3f'],
  ['rednotary','The Red Notary','cloister',13,62,19,9,110,60,'holy','#a41f30'],
  ['rackwalker','Rackwalker','tanners',16,99,32,12,89,63,'fire','#b4c2d4']
];
// what each does besides its one long stroke (TURN in src/foes.js)
const turns={
  jawjack:{far:['leap','rush'],near:['twice','feint']},
  gutspool:{far:['rush'],near:['twice','held']},
  waxvicar:{far:['rush'],near:['held','twice']},
  tollhusk:{far:['charge'],near:['held','twice']},
  hivesexton:{far:['rush','leap'],near:['low','twice']},
  pallchoir:{far:['rush'],near:['held','twice']},
  brineclaw:{far:['charge','rush'],near:['low','guard']},
  glasslung:{far:['rush'],near:['held','feint']},
  rednotary:{far:['rush','leap'],near:['feint','behind']},
  rackwalker:{far:['leap'],near:['low','twice']}
};
export const wakeIds = roster.map(row => row[0]);
function rest(e,F,cd) {
  F.releaseToken(e);
  e.state='idle'; e.tg=null; e.box=null; e.harmless=false;
  e.cd=cd; F.anim(e,'idle');
}
function attack(e,F,k){
  if(F.done(e))return rest(e,F,k.cool);
  const a=F.an(e), i=F.frame(e);
  const [dx,h]=a.body[i], box=e.box??=[0,0,k.w*2,0];
  box[0]=e.x+e.face*dx-k.w; box[1]=e.y-h; box[3]=h;
  if(i===a.tell && !e.warned) {
    e.warned=true;
    F.telegraph(e,k.hp>=30?'heavy':'glint',a.hold,{tip:a.tip});
  }
  const slices=a.strikes[i];
  if(!slices)return;
  if(!e.fired){
    e.fired=true;
    F.sfx(k.voice);
    if(k.hp>=30)F.shake(2);
  }
  if(!e.connected)for(const b of slices)if(F.strike(e,b)){e.connected=true;break;}
}
const behaviour={
  init(e){
    e.home=e.x; e.cd=32;
    // Their long, committed attacks can be interrupted. Do not let the
    // generic armoured counter replace a drawn rake with an invisible one.
    e.esc=Infinity;
  },
  think(e,F){
    if(!F.an(e))return;
    const k=F.st(e);
    if(e.state==='cast')return attack(e,F,k);
    if(e.state==='hurt')return rest(e,F,18);
    if(e.cd>0)e.cd--;
    if(!e.ground)return;
    F.face(e);
    const dist=Math.abs(F.dx(e)), level=Math.abs(F.dy(e))<30;
    if(!F.p.dead && !e.cd && level && dist<=k.reach && F.seen(e)){
      if(F.claimToken(e,1,144,k.reach>105?'ranged':'melee')){
        e.state='cast';e.harmless=true;
        e.warned=e.connected=e.fired=false;
        F.anim(e,'cast',true); attack(e,F,k); return;
      }
      e.cd=12;
    }
    if(!F.p.dead && dist>k.w+21 && dist<312 && Math.abs(F.dy(e))<90 &&
       (e.x-e.home)*e.face<(e.did||e.hp<e.hpMax?260:100) && !F.queued(e,k.w+21)){
      if(e.anim!=='walk'||e.heading!==e.face){
        e.heading=e.face; e.state='walk'; e.stepIndex=0;
        F.anim(e,'walk',true); return;
      }
      const i=F.frame(e), clip=F.an(e);
      if(i===e.stepIndex)return;
      if(!F.step(e,e.face*clip.adv[i])){
        e.stepIndex=i;
        if(!e.mv && k.hp>=30 && clip.contact[i]!=null)F.spawnFx('dust',e.x+e.face*clip.contact[i],e.y-1);
        return;
      }
    }
    e.state='idle'; F.anim(e,'idle');
  },
  hit(e,dmg,a,F){
    if(dmg<=0)return;
    rest(e,F,18); e.state='hurt'; F.anim(e,'hurt',true);
  },
  die(e,F){
    rest(e,F,0); e.harmless=true; e.reel=0; e.vx=0;
    F.anim(e,'death',true); return true;
  },
  dieThink(e,F){
    const i=F.frame(e),k=F.st(e);
    if(i>=2&&!e.burst){
      e.burst=true; F.sfx('squelch');
      F.blood(e.x+e.face*5,e.y-k.h*.62,k.hp>30?18:10,e.face,1.25);
      F.debris(e.x,e.y-k.h*.58,7,k.bits);
    }
    if(i>=11&&!e.fallen){
      e.fallen=true; F.sfx('thud'); if(k.hp>=30)F.shake(3);
      F.blood(e.x+e.face*k.w,e.y-5,7,e.face);
    }
    if(F.done(e))F.gone(e);
  }
};
export const wakeFamilies=Array.from({length:5},(_,i)=>{
  const kinds={};
  for(const [id,name,area,w,h,hp,atk,reach,cool,weak,chip] of roster.slice(i*2,i*2+2)){
    kinds[id]={name,areas:[area],spawn:'place',w,h,hp,atk,reach,cool,
      def:hp>30?1:0,xp:Math.ceil(hp*.54),gold:[3,Math.ceil(hp*.36)],
      touch:.32,reel:12,turns:turns[id],weak:[weak],resist:['blood'],bits:[...blood,chip],
      voice:({tollhusk:'thud',rackwalker:'swingHeavy',brineclaw:'swingHeavy',waxvicar:'tell',pallchoir:'groan'})[id]||'squelch'};
  }
  return {id:'wake'+i,name:'The Unquiet Wake',kinds,...behaviour};
});
