// Offline contract checks for the close-range attack extensions.
// The three graveyard fighters share their tinted atlas with their regular clips.
import assert from 'node:assert/strict';
import fs from 'node:fs';
const data = JSON.parse(fs.readFileSync('assets/art.json', 'utf8')).atlases;
const roster = new Set();
let count = 0;
for (const [family, base] of Object.entries(data)) {
  if (!base.orders && !base.techniques) continue;
  const page = base.orders ? data[base.orders] : base;
  if (base.orders) assert(page?.lazy, family);
  for (const [id, moves] of Object.entries(base.techniques || page.kinds)) {
    assert(base.kinds[id] && !roster.has(id), id);
    roster.add(id);
    assert.equal(Object.keys(moves).length, id === 'walker' ? 4 : 3, id);
    for (const [name, clip] of Object.entries(moves)) {
      const tag = id + '/' + name;
      assert.equal(clip.frames.length, 9, tag);
      assert.equal(clip.frames.length, clip.dur.length, tag);
      assert(clip.dur.every(d => d > 0 && Number.isInteger(d)), tag);
      assert(clip.dur.slice(0, 4).reduce((a,b) => a+b) >= 19, tag);
      assert.deepEqual(Object.keys(clip.hit), ['4','5','6'], tag);
      for (const [i, key] of clip.frames.entries()) {
        const f = page.frames[key];
        assert(f && Number.isInteger(f.ox) && Number.isInteger(f.oy), tag);
        if (!clip.hit[i]) continue;
        const [x, y, w, h] = clip.hit[i];
        assert([x,y,w,h].every(Number.isInteger) && w > 0 && h > 0, tag);
        assert(x + f.ox >= 0 && y + f.oy >= 0 && x + w <= f.w - f.ox && y + h <= f.h - f.oy, tag);
      }
      count++;
    }
  }
}
assert(roster.size > 0);
console.log(roster.size, 'fighters,', count, 'close-range sequences checked');
