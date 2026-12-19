// From the game root, run with --write after baking the bank. Without it verify start markers.
import {readFileSync,writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {treatment} from '../../src/sfx-room.js';

const path = 'assets/sfx/cues.json';
const bank = JSON.parse(readFileSync(path));
const pcm = readFileSync('assets/sfx/voices.pcm');
const all = new Int16Array(pcm.buffer,pcm.byteOffset,pcm.length/2);
const cache = new Map(),lead = {};
const dry = k => {
  const [i,n] = bank.offsets[k];
  return Float32Array.from(all.subarray(i,i+n),v=>v/32768);
};
const clip = k => {
  if(!cache.has(k))cache.set(k,treatment(k,dry,bank.rate));
  return cache.get(k);
};
const ms = bank.rate/1000;
let tested=0,changed=0,worst=0;
for(const [take,table] of [bank.records,bank.alternates].entries()){
  for(const [key,layers] of Object.entries(table)){
    // Keep reversed windups, ambient sounds and pickup swells at their authored length.
    if(!/\/(move_\w+|tech_\w+|attack|heavy|release|impact|cast|hit|boom|projectile|hurt|warning|tell|action)$/.test(key) &&
       !/^world\/(step\w*|jump|land|block|parry|kick|plunge|dash|grapple|swing|critical|hurt|die)\/play$/.test(key))continue;
    const audio = new Float32Array(Math.ceil(Math.max(...layers.map(([id,,speed,t])=>t*ms+clip(id).length/speed))));
    for(const [id,gain,speed,t] of layers){
      const a=clip(id);
      for(let i=0;i*speed<a.length-1;i++){
        const j=Math.floor(i*speed);
        audio[t*ms+i]+=gain*(a[j]+(a[j+1]-a[j])*(i*speed-j));
      }
    }
    let peak=0;
    for(let i=0;i<audio.length;i++)peak=Math.max(peak,Math.abs(audio[i]));
    assert(peak>0,key);
    // A transient at -26 dB relative to peak must fall inside the first 60 Hz frame.
    const onset=audio.findIndex(x=>Math.abs(x)>=.05*peak);
    const skip=onset>ms*12 ? onset-8*ms : 0;
    if(skip){
      (lead[key]??=[0,0])[take]=skip;
      changed++;
    }
    worst=Math.max(worst,(onset-skip)/ms);
    assert((onset-skip)/bank.rate<1/60,key);
    tested++;
  }
}
if(process.argv.includes('--write')){
  bank.lead=lead;
  writeFileSync(path,JSON.stringify(bank));
}else assert.deepEqual(bank.lead,lead,'Run node tools/sfx/onsets.mjs --write');
console.log({tested,changed,worstOnsetMs:worst});
