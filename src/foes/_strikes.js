// The Procession's and the Vigil's bakes write a live frame as [beat, boxes]: which blow of the clip it belongs to, and what
// strikes. The core (src/foes.js) reads a live frame as its boxes alone. Here the two are parted, once for each kind as its
// clips arrive: clip.strikes[frame] the boxes, clip.beat[frame] the blow they belong to.
export function part(clips) {
  for (const n in clips) {
    const a = clips[n], S = a && a.strikes; if (!S || a.beat) continue; a.beat = {};
    for (const j in S) if (typeof S[j][0] === 'number') { a.beat[j] = S[j][0]; S[j] = S[j][1]; }
  }
}
