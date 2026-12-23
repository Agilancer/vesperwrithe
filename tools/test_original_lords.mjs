// Run from the game root with node tools/test_original_lords.mjs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../src/castle.js';   // first: the lords reach it by way of the gear, and it wants them whole when it lays the castle out
import {BOSSES} from '../src/bosses/index.js';
import {respond, defend, responses, drawResponse} from '../src/bosses/responses.js';
import {sampleWake, drawWake} from '../src/attack-art.js';
import {caldris} from '../src/foes/vigil.js';
import {principals} from '../src/foes/procession.js';
// Not original lords: the Capstan Bull (barbican) has no response, and the field duels (Caldris of the Red Vigil, the
// Black Procession's principals) are foe kinds raised to lords: they fight on their foe atlases with their own live
// cycle (init sets e.liveCycle, which respond() skips), not from a boss_<area> pack with a responses entry.
const duels = [caldris, ...principals].map(b => b.area);
const roster = Object.keys(BOSSES).filter(k => k !== 'barbican' && !duels.includes(k));
for (const k of ['barbican', ...duels]) assert(BOSSES[k] && !responses[k], k);
assert.deepEqual(Object.keys(responses).sort(),roster.sort());
const art=JSON.parse(fs.readFileSync('assets/art.json')).atlases;
const ctx={
  pixels:0,
  fillRect(...p){
    assert(p.every(Number.isInteger));
    assert.match(this.fillStyle,/^#[0-9a-f]{6}$/i);
    this.pixels++;
  }
};
const names=new Set();
function setup(area,face=1,late=false){
  const x=360,y=324,shots=[];
  const e={area,x,y,face,boss:true,t:320,anim:'idle',state:'idle',st:'fight',
    k:[{st:'idle'},{st:'walk'}],hz:[{st:'walk'}],hy:y-50,hpMax:100,hp:late?30:90,replyTurn:late?1:0};
  const F={p:{x:x+face*150,y,onGround:true},G:{foeShots:shots},dx:()=>F.p.x-e.x,seen:()=>true,
    st:()=>({atk:20}),sfx(){},debris(){},shoot(from,o){
      const b={from,t:0,vx:0,vy:0,...o};shots.push(b);return b
    }};
  const tick=()=>{e.t++;respond(e,F,[x-25,y-114,50,114]);drawResponse(ctx,e,1.25,-4.5)};
  return {e,F,tick,shots}
}
let projectiles=0;
for(const area of roster){
  const d=responses[area],pack=art['boss_'+area];
  assert(pack,area);
  const header=fs.readFileSync('assets/'+pack.src);
  const w=header.readUInt32BE(16),h=header.readUInt32BE(20);
  assert(w<=2048&&h<=2048,area);
  for(const f of Object.values(pack.frames))assert(f.x>=0&&f.y>=0&&f.x+f.w<=w&&f.y+f.h<=h,area);
  for(const face of [-1,1])for(const late of [false,true]){
    const {e,F,tick,shots}=setup(area,face,late);
    tick();
    const q=e.counterArt;
    assert.equal(q.type,late?d.last:d.first);
    names.add(q.type);
    assert(q.shots.length&&q.lead>=40);
    while(q.age<q.lead-1){tick();assert.equal(shots.length,0)}
    tick();assert(shots.length>0);
    while(e.counterArt)tick();
    assert.equal(shots.length,q.shots.length);
    for(const b of shots){
      assert(b.parry&&b.token===area&&b.dmg>0);
      projectiles++;
      for(b.t=1;b.t<=b.life+1;b.t++){
        b.think(b);b.x+=b.vx;b.y+=b.vy;
        assert(Number.isFinite(b.x+b.y));
        const n=ctx.pixels;
        b.draw(ctx,b,b.x-22.4,b.y-37.2);
        assert(ctx.pixels>n)
      }
      assert(b.dead);
    }
  }
  {
    const {e,F,tick}=setup(area);
    for(let t=0;t<9;t++)tick();
    F.p.onGround=d.block!=='air';
    const blow={cls:d.block==='heavy'?'heavy':'slash',projectile:d.block==='ranged'};
    assert(defend(e,blow,F),area);
    assert(!defend(e,blow,F),area);
  }
  {
    const {e,F,tick,shots}=setup(area);
    for(let t=0;t<9;t++)tick();
    F.p.x=e.x-60;
    F.p.onGround=true;
    assert(!defend(e,{cls:d.block==='heavy'?'slash':'heavy'},F),area);
    assert(e.counterArt.cancelled,area);
    for(let i=0;i<80;i++)tick();
    assert.equal(shots.length,0);
  }
  {
    const {e,tick}=setup(area);
    e.liveCycle=true;tick();assert(!e.counterArt);
    e.liveCycle=false;
    const s={from:e,r:4,t:0,vx:2,vy:3,x:300,y:140};
    for(let i=0;i<9;i++){
      sampleWake(s);s.t++;s.x+=s.vx;s.y+=s.vy;drawWake(ctx,s,0,0)
    }
    assert.equal(s.wakePoints.length,12);
  }
}
// Keep the visible ladle, wax layer and combat clock in sync when the
// windups are resampled. Exercise the real boss logic in both directions.
const chandler=art.boss_cinder.kinds.cinder;
for(const move of ['smash','fling']) {
  const clip=chandler[move];
  assert.deepEqual(clip.dur,chandler['wax_'+move].dur);
  for(const face of [-1,1]) for(const ph of [1,2]) {
    const {e,F}=setup('cinder',face);
    const sounds=[];
    Object.assign(F,{G:{rw:1280},anim(){},an:()=>clip,done:()=>false,shake(){},
      sfx:name=>sounds.push([name,e.at]),strike:()=>true,
      clamp:(n,min,max)=>Math.max(min,Math.min(n,max)),
      frame(){
        let t=e.at;
        return clip.dur.findIndex(d=>(t-=d)<0);
      },
    });
    BOSSES.cinder.init(e,F);
    Object.assign(e,{st:move,anim:move,face,ph});
    for(e.at=0;e.at<38;e.at++){
      BOSSES.cinder.think(e,F);
      assert.equal(e.globs.length,0);
    }
    BOSSES.cinder.think(e,F);
    const bowl=clip.bowl[F.frame()];
    if(move==='smash'){
      assert.deepEqual(sounds[0],['slam',38]);
      assert.deepEqual(bowl,[245,-26]);
      assert.equal(e.globs.length,4);
    }else{
      assert.deepEqual(sounds,[['vial',14],['swingHeavy',38]]);
      assert.deepEqual(bowl,[160,-280]);
      assert.equal(e.globs.length,ph===2?5:3);
      for(const g of e.globs) assert.deepEqual([g.x,g.y],[e.x+face*bowl[0],e.y+bowl[1]]);
    }
  }
}

const bull=setup('barbican');
bull.tick();assert(!bull.e.counterArt);
assert.equal(names.size,62);
console.log(roster.length+' original bosses, '+names.size+' specials, '+projectiles+' projectile paths, single-hit guards, interruptions and roster exclusions passed.');
