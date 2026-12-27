// Run from the project root. No canvas or browser needed for the combat clock.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.location = {search: process.argv.includes('--vespers') ? '?lords=vespers' : ''};
globalThis.addEventListener = () => {};
globalThis.document = {addEventListener};
Object.defineProperty(globalThis,'localStorage',{value:{setItem(){},getItem(){return null;}}});
const {smite,spawnAt,clearFoe} = await import('../src/enemies.js');
const {ART,animLen} = await import('../src/assets.js');
const {KINDS,FAMILIES} = await import('../src/foes/index.js');
const {hitFoe,makeFoe,spawnBoss,updateFoes,BOSSES,F} = await import('../src/foes.js');
const {G,newSave,ZOMBIES} = await import('../src/state.js');
const {makePlayer,hurtPlayer} = await import('../src/player.js');
const {T} = await import('../src/rooms.js');
const {scatter,updateFx,dismember} = await import('../src/fx.js');
const {fluids} = await import('../src/blood.js');
ART.atlases = JSON.parse(readFileSync('assets/art.json')).atlases;
if (location.search) Object.assign(ART.atlases,JSON.parse(readFileSync('assets/encounters.json')));
const {pages,chunks,frames} = ART.atlases.carnage;
let seed = 417;
const random = () => (seed = (Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
Math.random = random;
function reset() {
  Object.assign(G,{save:newSave(),rw:1024,rh:448,room:{w:64,h:28,theme:'hall',liquids:[{kind:'water',x0:19,x1:33,y0:23,y1:25}],at:(x,y)=>y>=24?T.SOLID:0},
    lights:[],cam:{x:128,y:80},enemies:[],drops:[],gibs:[],fx:[],jets:[],parts:[],wallDecals:[],decals:[],nums:[],foeShots:[]});
  G.player = makePlayer(360,384);
}
function step(n) { for (let i=0;i<n;i++) updateFx(); }
// What lies under the ground or the water, or stands where no blade may touch it till it has woken, comes up by its own
// clock first, as it does in play, and is struck then (the Rootmaw waits to be found: he is struck where he lies).
function comeUp(e) {
  const under = () => e.untargetable || e.box?.[2] === 0;
  if (!under()) return;
  for (let i=0;i<600 && under();i++) { G.tick++; updateFoes(); step(1); }
  Object.assign(G,{drops:[],gibs:[],fx:[],jets:[],parts:[],wallDecals:[],decals:[],nums:[],foeShots:[]});
}
function check(fluid,id) {
  assert(G.gibs.length>=4 && G.gibs.every(g=>g.fluid===fluid),id+' pieces');
  const drops = G.parts.filter(p=>p.blood);
  assert(drops.length>=10 && drops.every(p=>p.fluid===fluid),id+' drops');
  assert(G.jets.length>=2 && G.jets.every(j=>j.fluid===fluid),id+' jets');
  assert(G.wallDecals.length && G.wallDecals.every(d=>d.fluid===fluid),id+' walls');
}
for (const fluid of Object.keys(fluids)) {
  for (const def of chunks[fluid]) for (const k of [...def.frames,def.rest]) assert(frames[k],k);
  if (fluid !== 'blood') for (const key of Object.keys(ART.atlases.props.frames)) {
    if (/^(burst|pool|drip|wallsplat)_/.test(key)) assert(frames[fluid+'_'+key],fluid+' '+key);
  }
  reset();
  scatter([390,335,20,49],1,fluid);
  check(fluid,fluid);
  step(150);
  assert(G.gibs.every(g=>g.rest && g.fy === 384),fluid);
  assert(G.decals.length && G.decals.every(d=>d.fluid===fluid),fluid);
  step(800);
  assert.equal(G.gibs.length+G.jets.length+G.parts.length+G.fx.length,0);
}
for (const [id,page] of Object.entries(pages)) {
  const a = ART.atlases[page], poses = a.kinds[id];
  assert(a.lazy);
  for (const name of ['waist','clutch','sweep','pat','torso','head']) {
    const an=poses[name];
    for (const key of an.frames) {
      const f=a.frames[key]; assert(f && f.w>3 && f.h>3,key);
    }
    if (an.rest) assert(a.frames[an.rest]);
    else {
      assert.equal(an.frames.length,an.wounds.length);
      assert(an.wounds.flat().every(Number.isFinite),id);
      assert(animLen(an)>=70 && animLen(an)<=110,id);
    }
  }
}
// Force the selection roll only in this test. The body and the fountain
// must use one clock, land once and stay down, in both facings.
for (const face of [-1,1]) for (const [i,name] of ['waist','clutch','sweep','pat'].entries()) {
  reset();
  const e = {kind:'greatknight',fam:'ironguard',x:400,y:384,face};
  const rolls = [0,[.1,.5,.7,.9][i]];
  Math.random = () => rolls.shift() ?? random();
  assert(dismember(e,-face,'oath'));
  Math.random = random;
  const an = ART.atlases[pages[e.kind]].kinds[e.kind][name];
  assert.equal(G.fx[0].an,an);
  step(35);
  assert(G.parts.length>35 && G.parts.every(p=>p.fluid==='oath'));
  step(120);
  assert.equal(G.fx.length,0);
  assert.equal(G.gibs.length,2);
  assert(G.gibs.every(g=>g.rest && g.fy===384));
}
for (const kind of Object.keys(ZOMBIES)) for (const cls of ['slash','heavy','thrust','stab','shoot','throw']) {
  reset();
  const z=spawnAt(kind,400,384,0);
  assert(smite(z,999,350,355,{cls}));
  assert.equal(G.save.kills,1);
  assert(G.gibs.length && G.parts.some(p=>p.blood),kind+' '+cls);
}
// Check the real lethal branch for every kind. Disable defensive intercepts
// here only, so even burrowed/guarded or multi-phase actors take the hit.
// Keep family death handlers live. Test actual intercepts separately below.
for (const [kind,st] of Object.entries(KINDS)) {
  reset();
  const e=makeFoe(kind,410,384,0,{alive:1},{placed:true});
  comeUp(e);
  const family=FAMILIES[st.family], hit=family.hit;
  e.counterArt=false; e.untargetable=false;
  try {
    family.hit=undefined;
    const atk = {dmg:9999,cls:'test',hits:new Set()};
    hitFoe(e,atk,G.player);
    hitFoe(e,atk,G.player);
    assert.equal(G.save.kills,1,kind);
    assert.equal(e.zone.alive,0,kind);
    assert(e.dead || e.dying,kind);
    if (st.gentle) assert.equal(G.gibs.length+G.jets.length+G.wallDecals.length,0,kind+' sheds');   // (he only sits down: nothing comes off him)
    else check(F.fluid(e),kind);
    if (st.family === 'constructs') checkTimeline(e,kind);
  } finally { family.hit=hit; }
}
function checkTimeline(e,id) {
  const fluid = F.fluid(e);
  let bursts=0;
  for (let i=0;i<360 && !e.dead;i++) {
    G.tick++;
    updateFoes();
    for (const f of G.fx) if (!f.t && /^burst/.test(f.name)) {
      assert.equal(f.fluid,fluid,id+' burst '+i);
      bursts++;
    }
    step(1);
  }
  if (!location.search && id==='aqueduct') assert(bursts>3,id+' bursts');   // (three with the blow that ends it, as any lord; and one of its own as the iron jaw tears off)
}
for (const [area,b] of Object.entries(BOSSES)) {
  reset();
  const e = spawnBoss(area,470,384,0), {hit,incoming}=b;
  e.asleep=false; comeUp(e);
  const twins = area==='armoury' && !location.search;
  if (twins) b.think(e,F);
  try {
    b.hit=b.incoming=undefined;
    let rewards=0;
    hitFoe(e,{dmg:9999,cls:'test'},G.player,()=>rewards++);
    assert.equal(rewards,1,area);
    if (b.gentle) assert.equal(G.gibs.length+G.jets.length+G.wallDecals.length,0,area+' sheds'); else check(F.fluid(e),area);   // (a chair: nothing comes off it)
    if (twins) for (const k of e.k) assert(G.gibs.some(g=>Math.abs(g.x-k.x)<18));
    checkTimeline(e,area);
  } finally { b.hit=hit; b.incoming=incoming; }
}
reset();
const champ=makeFoe('hollowchamp',400,384,0,null);
smite(champ,999,350,360,{cls:'heavy'});   // (he parries three light blows in ten: a heavy one never)
assert.equal(champ.state,'down');
assert.equal(G.gibs.length+G.save.kills,0);
champ.at=38;
assert(smite(champ,999,350,360));
assert(!champ.severed);
assert.equal(G.save.kills,1);
check('oath','champion');
reset();
const decoy=makeFoe('illusionist',400,384,0,null,{decoy:true});
smite(decoy,99,350,360);
assert(decoy.dead);   // a paper man: he bursts at a touch, and there is no blood in him
assert.equal(G.save.kills+G.gibs.length+G.jets.length,0);
reset();
G.save.hp=1;
hurtPlayer(12,320);
assert(G.player.dead);
check('blood','player');
reset();
for (let i=0;i<30;i++) clearFoe(makeFoe('rat',350+i*3,384,0,null));
step(20);
assert(G.parts.length<=520 && G.gibs.length<=70 && G.decals.length<=110 && G.wallDecals.length<=40);
console.log('PASS',Object.keys(KINDS).length,'kinds,',Object.keys(BOSSES).length,'boss deaths,',Object.keys(pages).length,'humanoids,',Object.keys(fluids).length,'fluids',location.search);
