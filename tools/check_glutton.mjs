// Run from the repository root with node tools/check_glutton.mjs
import fs from 'node:fs';
import assert from 'node:assert/strict';
import * as palette from './art/palette.mjs';
import { C } from './art/px.mjs';
import { bake, clips, paint } from './art/foes/glutton.mjs';
import family from '../src/foes/glutton.js';
const { atlas, meta } = bake(), { frames, img } = atlas.build();
const packed = JSON.parse(fs.readFileSync('assets/art.json','utf8')).atlases.foe_glutton;
assert.deepEqual(packed.frames, frames);
assert.deepEqual(packed.kinds, meta.kinds);
assert.equal(packed.lazy, true);
assert.equal(packed.src, 'packs/foe_glutton.png');
assert.ok(fs.readFileSync('assets/'+packed.src).equals(img.png()), 'atlas out of date or PNG encoder differs, rebake foe_glutton');
const colors = new Set(), used = new Set();
function collect(o) {
  if (typeof o === 'number') colors.add(o);
  else if (o && typeof o === 'object') Object.values(o).forEach(collect);
}
collect(palette);
for (const hex of family.kinds.sumpglutton.bits) assert.ok(colors.has(C(hex)),hex);
for (let j=0;j<img.d.length;j++) {
  const c = img.d[j];
  if (!c) continue;
  assert.equal(c>>>24,255);
  assert.ok(colors.has(c), 'foreign colour at '+j);
  used.add(c);
  const x = j%img.w, y = Math.floor(j/img.w);
  assert.ok(img.get(x-1,y)||img.get(x+1,y)||img.get(x,y-1)||img.get(x,y+1),'isolated pixel at '+[x,y]);
}
const kind = meta.kinds.sumpglutton;
let slots=0, peak=0, live=0, ink=0, area=0;
for (const [name,[poses,dur]] of Object.entries(clips)) {
  const clip=kind[name];
  if (Array.isArray(dur)) assert.equal(poses.length,dur.length);
  if (clip.strikes) {
    assert.ok(clip.tell < Number(Object.keys(clip.strikes)[0]));
    assert.equal(clip.body.length,poses.length);
  }
  for (const [i,p] of poses.entries()) {
    const key = clip.frames[i], f = frames[key];
    slots++;
    assert.equal(f.oy, f.h, 'sole anchor on '+key);
    assert.ok(f.ox>0 && f.ox<f.w);
    peak=Math.max(peak,f.oy);
    if (name==='walk') {
      const {g}=paint(p);
      assert.equal(clip.adv[i],2);
      for (const [leg,k,lane] of [[g.right,i,1],[g.left,(i+8)%16,-1]]) {
        const [x,y]=leg.ankle;
        // Compare contacts in world coordinates, including the wrap at 15 -> 0.
        if (k<8) assert.deepEqual([x+2*k,y],[9+lane,-5]);
        if (k===8) assert.deepEqual([x+2*k,y],[9+lane,-8]);
        if (k>8) assert.ok(y < -5,'swing clearance');
        if (k===0) {
          assert.equal(leg.pitch,'heel');
          assert.equal(clip.contact[i],x-3);
          const rear=leg===g.left ? g.right : g.left;
          assert.ok(x-rear.ankle[0]>=14,'feet do not pass');
        }
        const [hx,hy]=leg.hip,[kx,ky]=leg.knee;
        assert.ok((kx-hx)*(y-hy)-(ky-hy)*(x-hx)>0,'reversed knee '+key);
      }
    }
    if (name!=='spit' && name!=='swipe') continue;
    const contacts = clip.strikes[i];
    assert.equal(Boolean(contacts),Boolean(p.jet||p.cut),key+' active');
    if (!contacts) continue;
    live++;
    let filled=0, count=0;
    for(const [x,y,w,h] of contacts) {
      assert.ok([x,y,w,h].every(Number.isInteger) && w>0 && h>0 && y+h<=0,key+' geometry');
      for(let u=x;u<x+w;u++) for(let v=y;v<y+h;v++) {
        const c=img.get(f.x+f.ox+u,f.y+f.oy+v);
        if(name==='spit'?palette.FOES_DEAD_RAW.bile.includes(c):c) filled++;
        count++;
      }
    }
    assert.ok(filled/count>.8,key+' contact disconnected from art');
    if (name==='spit') {ink+=filled;area+=count;}
  }
}
assert.equal(live,16);
assert.ok(peak < 161,'overhead clearance at Sump drain');
console.log('Glutton checks passed', {frames:Object.keys(frames).length, slots, colors:used.size, peak, live, bileContactFraction:ink/area});
