// Run from project root with Playwright and Chrome installed. Only test responses are instrumented.
const {chromium}=require('playwright');
const fs=require('node:fs'),path=require('node:path');
(async()=>{
 const browser=await chromium.launch({channel:'chrome',headless:true,args:['--autoplay-policy=no-user-gesture-required']});
 try {
 const page=await browser.newPage({viewport:{width:1280,height:720}});
 const errors=[];
 page.on('pageerror',e=>errors.push(e.stack));
 const origin='http://localhost:8642';
 await page.route(origin+'/**',route=>{
  const rel=new URL(route.request().url()).pathname.slice(1)||'index.html';
  const target=path.resolve(rel);
  if(!target.startsWith(process.cwd()+path.sep)||!fs.existsSync(target))return route.fulfill({status:404,body:''});
  if(rel==='src/main.js'||rel==='src/sfx-bank.js'||rel==='src/assets.js'){
   let body=fs.readFileSync(target,'utf8');
   if(rel==='src/assets.js')body=body.replace(/export function draw\([^)]*\) \{/,m=>m+'if(window.track)return;');
   else if(rel==='src/main.js')body=body.replace('window.__game = {','window.__game = { goRoom, testArena,');
   // Log the request before the Web Audio voice limit because these ticks run faster than real time.
   else body=body.replace('if (!layers) return false;', 'if (window.track) return window.track(key, !!layers); if (!layers) return false;');
   return route.fulfill({contentType:'text/javascript',body});
  }
  return route.fulfill({path:target});
 });
 await page.goto(origin+'/?play=new&arena=alpha');
 await page.waitForFunction(()=>window.__game?.G.player,null,{timeout:60000});
 const report=await page.evaluate(async()=>{
  const {G,ART,stop,goRoom,testArena}=window.__game;
  let seed=0x5254;
  Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
  stop();
  const {animAt,animLen,atlasMeta,lazyNames}=await import('/src/assets.js');
  const {activeFrame,foeAudio}=await import('/src/foe-sounds.js');
  const {KINDS,BOSSES,F,technique,updateFoes}=await import('/src/foes.js');
  const {ZOMBIES,WEAPONS}=await import('/src/state.js');
  const {makePlayer,updatePlayer}=await import('/src/player.js');
  const {held,pressed}=await import('/src/input.js');
  const {resetMagic,packOf}=await import('/src/magic.js');
  const {SPELLS}=await import('/src/spells.js');
  const {castSpell,updateSpells}=await import('/src/spellfx.js');
  const {records}=await (await fetch('/assets/sfx/cues.json')).json();
  // Hold all metadata resident. No art rendering or network waits between simulation steps.
  for(const k of lazyNames()) if(/^(foe|boss|arms|spell|orders|tech)/.test(k)||atlasMeta(k).kinds) ART.atlases[k]??=atlasMeta(k);
  let events=[],misses=new Set(),fail=[],weapons=0,melee=0,arts=0,spells=0;
  window.track=(key,found)=>{if(!found)misses.add(key);else events.push([key,G.tick]);return found};
  const count=key=>events.filter(([k])=>k===key);
  const [x,y]=G.room.start;
  G.boss=null;G.enemies=[];G.ents=[];G.save.eq.fam=null;G.save.eq.spell=null;
  const clear=()=>{events=[];G.tick+=10;G.fx=[];G.lights=[];G.freeze=0;};
  for(const [id,w] of Object.entries(WEAPONS)) for(const stance of ['stand','crouch','air','run']){
   clear();resetMagic();G.save.equip=id;
   const p=G.player=makePlayer(x,y);
   held.down=stance==='crouch';held.right=stance==='run';
   if(stance==='air'){p.onGround=false;p.y-=96;p.vy=-3}
   if(stance==='run'){p.runT=25;p.anim='run';p.at=7}
   const name=w.anim+'_'+(stance==='run'?'stand':stance),an=ART.atlases.hero.anims[name];
   const hit=w.cls==='whip'?atlasMeta(packOf(id)).hit[id][name]:ART.atlases.hero.tsets[w.tset].hit[name];
   let live,shot;
   for(let t=0;t<100;t++){
    G.tick++;pressed.attack=t===0;
    if(stance==='air'){p.y=y-96;p.vy=0;p.onGround=false}
    updatePlayer();
    if(!p.atk)break;
    if(hit[animAt(an,p.atk.t)[0]])live??=G.tick;
    if(G.shots.length)shot??=G.tick;
   }
   const released=count('weapon/'+id+'/release');
   if(!live||released.length!==1||released[0][1]!==live||(['shoot','throw'].includes(w.cls)&&shot!==live))fail.push([id,stance,live,released,shot]);
   weapons++;
  }
  held.right=held.down=pressed.attack=false;G.player=makePlayer(x,y);G.player.inv=1e7;
  for(const [kind,k] of Object.entries({...KINDS,...ZOMBIES})){
   const zombie=!!ZOMBIES[kind],atlas=zombie?'zombie':'foe_'+k.family;
   const pack=ART.atlases[atlas];
   const actor=()=>({kind,atlas,fam:k.family,x:x+130,y,hp:100,t:50,face:-1,state:'idle',anim:'idle',at:0});
   for(const [name,clip] of Object.entries(pack?.kinds?.[kind]||{})){
    if(zombie||(!clip.active&&clip.hit==null))continue;
    clear();const e=actor();e.anim=name;
    const hit=clip.active||clip.hit,expected=[];
    let prev=false;
    for(let t=0;t<animLen(clip);t++){
     G.tick++;e.at=t;const i=animAt(clip,t)[0];
     const live=typeof hit==='number'?hit===i:Array.isArray(hit)&&hit.length===2&&typeof hit[0]==='number'?i>=hit[0]&&i<=hit[1]:!!hit[i];
     if(live&&!prev)expected.push(G.tick);
     prev=live;
     if(live) F.strike(e,[0,-1,1,1],0);
     activeFrame(e,clip,i);
    }
    if(JSON.stringify(count('foe/'+kind+'/move_'+name).map(x=>x[1]))!==JSON.stringify(expected))fail.push([kind,name,expected,events.slice(0,2)]);
    melee++;
   }
   const list=zombie?pack.techniques[kind]:ART.atlases[pack?.orders]?.kinds[kind];
   for(const [name,clip] of Object.entries(list||{})){
    clear();const e=actor();
    e.tech={name,clip,frame:-1,tick:-1,anim:e.anim,state:e.state};
    let live;
    for(let t=0;t<animLen(clip);t++){
     G.tick++;if(clip.hit[animAt(clip,t)[0]])live??=G.tick;
     technique(e,k,zombie);
    }
    const r=count('foe/'+kind+'/tech_'+name);
    if(!live||r.length!==1||r[0][1]!==live)fail.push([kind,name,live,r]);
    arts++;
   }
  }
  for(const id of Object.keys(SPELLS)){
   clear();resetMagic();G.buffs={};G.save.eq.spell=id;
   const t=G.tick;castSpell(G.player,id,28);const c=G.casts[0];
   for(let j=0;j<260;j++){G.tick++;updateSpells()}
   if(count('spell/'+id+'/gather')[0]?.[1]!==t||count('spell/'+id+'/cast')[0]?.[1]!==t+c.w)fail.push([id,'cast',events.slice(0,3)]);
   spells++;
  }
  const sims={},coverage={},unheard={},notseen={};
  G.save.eq.spell=null;
  for(const [id,b] of Object.entries(BOSSES)){
   clear();
   const arena=testArena(id);
   if(!arena){fail.push([id,'missing arena']);continue}
   goRoom(arena.id);const e=G.boss,p=G.player;
   if(!e){fail.push([id,'no boss']);continue}
   p.inv=1e8;e.asleep=false;const states=new Set();
   for(let i=0;i<9000;i++){
    G.tick++;G.freeze=0;
    if(i%120===0)p.state=i%480===0?'dash':'idle';
    if(i%60===0){
     p.x=Math.max(56,Math.min(G.rw-56,e.x+(i%900<450?-1:1)*([46,125,202,326,480][Math.floor(i/60)%5])));
     G.cam.x=Math.max(0,p.x-G.ww/2);p.y=G.room.start[1]-(i%600<120?96:0);
     G.fx=[];G.lights=[];
    }
    if (e.ph===0 && id==='keep' && i>2100 && i%100===0 && e.tgt && !e.tgt.fall) {
     const dmg=e.tgt.hp;
     b.hit(e,dmg,{cls:'slash'},foeAudio(e,F));e.hp-=dmg;
    } else if(i===2900||i===4800){
     const target=Math.ceil(e.hpMax*(i===2900?.45:.21));
     if(e.hp>target && b.hit)b.hit(e,e.hp-target,{cls:'slash'},foeAudio(e,F));
     e.hp=target;
    }
    updateFoes(()=>{});for(const a of [e.st,e.state,e.anim])states.add(a);
   }
   const savedSeed=seed;
   // Exercise special branches explicitly. Prime the *preceding* pose, then
   // run the real boss script, frame advance, hitboxes and event handlers.
   const rehearse=(pose,fields,ticks,prepare=()=>{})=>{
    goRoom(arena.id);
    const q=G.boss;
    Object.assign(q,{asleep:false,state:pose,anim:pose,at:0,k:0,lf:-1,ground:true},fields);
    G.player.inv=1e6;prepare(q,G.player);
    for(let i=0;i<ticks;i++){G.tick++;G.freeze=0;updateFoes(()=>{})}
   };
   if(id==='road'){
    rehearse('hopAir',{k:7},8);
    rehearse('pitfall',{},55,q=>{q.pit={cx:q.x}});
    rehearse('chokeUp',{},175);
   }
   if(id==='hall')rehearse('reel',{shield:false,p2:true,anim:'reel2'},145);
   if(id==='chapel')rehearse('hover',{},130,q=>b.hit(q,1,{el:'fire'},foeAudio(q,F)));
   if(id==='menagerie')for(const hi of [false,true])rehearse('tailWind',{hi},110);
   if(id==='tanners')rehearse('idle',{cd:0,n:0},105,(q,target)=>{target.x=q.x-175;target.y=q.fy-94});
   seed=savedSeed;
   const prefix='boss/'+id+'/';
   const keys=Object.keys(records).filter(k=>k.startsWith(prefix+'move_'));
   const heard=new Set(events.map(a=>a[0]));
   const outside=keys.filter(k=>!heard.has(k)&&!states.has(k.split("move_")[1])).map(k=>k.split("move_")[1]);if(outside.length)notseen[id]=outside;
   const lost=keys.filter(k=>!heard.has(k)&&states.has(k.split('move_')[1])).map(k=>k.split('move_')[1]); if(lost.length)unheard[id]=lost;
   sims[id]=keys.filter(k=>heard.has(k)).length;
   if(!heard.has(prefix+'wake')||!sims[id])fail.push([id,'arena',events.slice(0,6)]);
   // Check every named state, including branches the random encounter didn't choose.
   for(const key of keys){
    const move=key.slice(prefix.length+5),unit={...e,hp:100,st:move,state:move,anim:move};
    clear();const f=foeAudio(unit,F);
    f.sfx('swing');f.strike(unit,[0,-1,1,1],0);
    if(count(key).length!==1)fail.push([key,'routing',events]);
   }
   coverage[id]=keys.length;
  }
  // The risen dead use their own attack clock with a held warning, a
  // faster combo and a transition from combo to slam.
  goRoom(testArena('alpha').id);
  const {updateEnemies}=await import('/src/enemies.js');
  G.boss=null;G.bossZone=null;G.ents=[];G.player.inv=1e8;
  let risen=0;
  for(const kind of Object.keys(ZOMBIES))for(const a of ['grab','slam','lunge','combo']){
   clear();
   const z={kind,zone:{x0:0,x1:G.rw,y:G.player.y},x:G.player.x+68,y:G.player.y,state:'attack',at:0,face:-1,hp:50,cd:0,flash:0,
     combo:a==='slam'?1:a==='combo'?2:0,lunge:a==='lunge',lsp:2,rate:a==='combo'?1.25:1};
   G.enemies=[z];
   const clip=ART.atlases.zombie.kinds[kind].attack;
   let expected;
   for(let i=0;i<140&&z.state==='attack';i++){
    G.tick++;
    if(animAt(clip,z.at)[0]===clip.active[0])expected??=G.tick;
    updateEnemies();
   }
   const r=count('foe/'+kind+'/move_'+a);
   if(!expected||r.length!==1||r[0][1]!==expected)fail.push([kind,a,expected,r]);
   risen++;
  }
  const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
  return {risen,weapons,melee,arts,spells,arenas:Object.keys(sims).length,named:sum(coverage),simulated:sum(sims),unheard,notseen,missing:[...misses].slice(0,2),failures:fail.length,examples:fail.slice(0,12)};
 });
 console.log(JSON.stringify(report));if(errors.length)console.error(errors[0]);
 if(errors.length||report.missing.length||report.failures||report.simulated!==report.named)process.exitCode=1;
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
