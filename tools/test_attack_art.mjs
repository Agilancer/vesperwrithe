import assert from 'node:assert/strict';
import fs from 'node:fs';
import '../src/castle.js';   // before the lords: the gear's charts read the castle, and the castle the lords' arenas
import {BOSSES} from '../src/bosses/index.js';
import {duels} from '../src/bosses/duels.js';
import {KINDS} from '../src/foes/index.js';
import {traceStrike,traceLord,drawTraces,drawWake,heraldry,techniques} from '../src/attack-art.js';

const original=JSON.parse(fs.readFileSync('assets/art.json')).atlases;
const pages=JSON.parse(fs.readFileSync('assets/encounters.json'));
const brush={
 canvas:{width:1280,height:800},count:0,
 fillRect(...args){
  assert(args.every(Number.isInteger));
  assert.match(this.fillStyle,/^#[0-9a-f]{6}$/i);
  this.count++;
 }
};
function check(actor){
 const {t}=actor;
 assert(actor.inkHits?.length,actor.anim||actor.kind);
 for(const p of actor.inkHits){
  assert(p.primary&&p.accent,p.id);
  assert(Number.isFinite(p.x+p.y),p.id);
  assert.notEqual(p.shape,'spark',p.id)
 }
 brush.count=0;
 drawTraces(brush,actor,0,0);
 assert(brush.count>0,actor.anim||actor.kind);
 actor.t+=20;brush.count=0;
 drawTraces(brush,actor,0,0);
 assert.equal(brush.count,0);
 actor.t=t;
}
function projectile(actor){
 brush.count=0;
 drawWake(brush,{x:600,y:500,vx:4,vy:-2,t:10,from:actor},0,0);
 assert(brush.count>0,actor.kind);
}
let moves=0,orders=0;
const monster={x:600,y:500,face:1,t:60};
assert.equal(Object.keys(heraldry).length,31);
for(const [area,duel] of Object.entries(duels)){
 const clips=pages['boss_'+area].kinds[area];
 const boss={...monster,area,kind:BOSSES[area].id,boss:true};
 for(const anim of ['cleave','charge','cast','slam']){
  const e={...boss,anim};
  traceStrike(e,620,440,20,30);check(e)
 }
 projectile(boss);
 const stamps=new Set();
 for(const anim of ['sweep','drive','cast','signature',duel.id,duel.reply,duel.travel]){
  const e={...boss,kind:area,liveCycle:true,anim};
  const clip=clips[anim];
  for(const [frame,cell] of clip.cells.entries()){
   traceLord(e,cell,duel,frame);
   if(e.inkHits?.at(-1).start===e.t)check(e);
   e.t+=clip.dur[frame];
  }
  assert(e.inkHits?.length,area+' '+anim);
  assert(e.inkHits.length<=6);
  stamps.add(e.inkHits[0].motif);
  projectile(e);moves++
 }
 assert.equal(stamps.size,7,area)
}
for(const [kind,d] of Object.entries(KINDS)){
 const actor={...monster,kind,fam:d.family,anim:'attack'};
 traceStrike(actor,620,490,14,6);check(actor);projectile(actor)
}
for(const [name,page] of Object.entries(original)){
 const sheet=name==='zombie'?page.techniques:name.startsWith('arts_foe_')?page.kinds:null;
 if(!sheet)continue;
 for(const [kind,clips] of Object.entries(sheet))for(const name of Object.keys(clips)){
  const e={...monster,kind,fam:KINDS[kind]?.family,tech:{name}};
  traceStrike(e,620,450,21,12);
  check(e);
  assert.deepEqual([e.inkHits[0].index,e.inkHits[0].motif],techniques[name]);
  orders++
 }
}
const twin={...monster,liveCycle:true,anim:'sweep',area:'alpha'};
for(let i=0;i<5;i++){
 const hits=[[-180,-40,8,8],[170+i,-42,8,8]];
 if(i%2)hits.reverse();
 traceLord(twin,{hits,muzzle:[0,0]},duels.alpha,i);
 assert.equal(twin.inkHits.at(-1).x,774+i);
 twin.t+=4
}
const bull={...monster,boss:true,area:'barbican',kind:'barbican'};
traceStrike(bull,600,480,36,20);
assert(!bull.inkHits&&!pages.boss_barbican);
brush.count=0;
drawWake(brush,{from:bull,x:600,y:500,vx:6,vy:0,t:10},0,0);
assert.equal(brush.count,0);
console.log(Object.keys(KINDS).length,'kinds,',orders,'techniques,',moves,'Vespers attacks, original palettes, stable contacts, Bull excluded');
