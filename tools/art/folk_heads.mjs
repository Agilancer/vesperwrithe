// Heads for the folk of Bellmourn, pixelled by hand on the hero's own skull (tools/art/hero.mjs HEADS.level): the head
// is ten columns by eleven rows, the brow on the fifth row, the eye on the sixth, the nose's tip a pixel proud on the
// seventh, the mouth on the ninth, the neck under column 10. Every townsman shares that build of face and differs in
// what makes him himself: hair, beard, hat, age. Faces right; the pivot is the neck point.
//
// a s m l L = the skin, dark to light;  1 2 3 4 5 = the hair;  U u v = beard or stubble;  A B C D = hat or hood;
// T = its trim;  V W = a veil;  r = brow;  w e = the eye (white, pupil);  N M = the mouth (corner, front).
import { C } from './px.mjs';
import { headSet } from './folkrig.mjs';

export const HEADS = {
  // Garrick Ironhand: black hair dragged back into a tail down the nape, a full black beard, a heavy brow
  garrick: { rows: [
    '........12343...',
    '.......1234543..',
    '......1234454mL.',
    '.....11233321lL.',
    '.....112233mrrr.',
    '....21122lLmweL.',
    '....2112sl2mllLl',
    '...321.12UUulvv.',
    '...32..1UUuuNMu.',
    '...21..1UUuuuuv.',
    '...1....UUUuuuv.',
    '.........UUuuv..'] },
  // Stevie the Stronger: a blonde mane to the shoulder, a clean square jaw
  stevie: { rows: [
    '........23454...',
    '......23455554..',
    '.....23455554mL.',
    '....234455443lL.',
    '....23345543mrr.',
    '....2334554lweL.',
    '....2234554mllLl',
    '....2234454mlll.',
    '....123344smNMl.',
    '....12334asmmml.',
    '.....1233aassmm.',
    '.....122asmms...'] },
  // Lily Belle the Veiled: a deep hood with a gilt rim, a veil from the bridge of the nose to the collarbone
  lily: { rows: [
    '.......ABCCB....',
    '.....ABCCDDDCB..',
    '....ABCCDDDDDCB.',
    '....ABCCCDTTTTT.',
    '...ABBCCCCAmmrr.',
    '...ABBCCCCAlweL.',
    '...ABBCCCCAmlLL.',
    '...ABBCCCCAWWWWW',
    '...ABBCCCCAVWWW.',
    '...ABBCCCCAVVWW.',
    '...AABCCCCAVVW..',
    '...AABBCCCCAVV..',
    '....AABBCCCC....'] },
  // Old Mother Wren: a grey bun low at the back, a hooked nose, a pointed chin
  wren: { rows: [
    '.........2343...',
    '...34..2344543..',
    '..3454.234454mL.',
    '..2343223444mlL.',
    '...22.12334mmrr.',
    '......123lL3weL.',
    '......12sl3mllLl',
    '......12asmslLLl',
    '.......asmmsNMl.',
    '.......aasmmmml.',
    '........aassmL..',
    '........asms....'] },
  // Zafir the Lapidary: a tall teal turban with a jewel at the front fold, a short black beard
  zafir: { top: 2, rows: [
    '........BCDC....',
    '......BCDDDDC...',
    '.....BCDCCDDDC..',
    '....BCDCCDDCDDC.',
    '....ACCDDCCDTDC.',
    '....ABCCBCCDDDC.',
    '......12smmlrrr.',
    '......12lLmlweL.',
    '......11slmmllLl',
    '......1UUuumlvv.',
    '.......UUuuuNMu.',
    '.......UUuuuuuv.',
    '........UUuuuuv.',
    '........asUuu...'] },
  // Jamie the Curator: a brown hood, a long grey beard down the chest
  jamie: { rows: [
    '.......ABCCB....',
    '.....ABCCDDDCB..',
    '....ABCCDDDDDCB.',
    '....ABCCCDDDDDC.',
    '...ABBCCCCBmmrr.',
    '...ABBCCCCBlweL.',
    '...ABBCCCCBmllLl',
    '...ABBCCCCUuuvv.',
    '...ABBCCCCUuNMv.',
    '...AABCCCCUuuvv.',
    '....ABBCCCUuuvv.',
    '....AABBCCCUuuv.',
    '...........Uuvv.',
    '...........Uuv..',
    '............uv..'] },
  // Fortunato: black curls, a waxed moustache
  fortunato: { rows: [
    '.......232.342..',
    '.....1234323443.',
    '....123443234mL.',
    '....2123223mllL.',
    '.....123223mmrr.',
    '....21.12lLmweL.',
    '.....2.11slmllLl',
    '......11amml233.',
    '.......asmmmNMl.',
    '.......aasmmmml.',
    '........aassmmm.',
    '........asmms...'] },
  // Malakor the Ash-Wanderer: bald, grey, gaunt: a sunk eye and a hollow cheek
  malakor: { rows: [
    '........smmll...',
    '.......smmlLLl..',
    '......smmmlLLLl.',
    '......ssmmmllLL.',
    '......assmmmrrr.',
    '......aslLsaweL.',
    '......aaslsmllLl',
    '......aaassalll.',
    '.......aasssNMl.',
    '.......aaassmml.',
    '........aaassml.',
    '........aasms...'] },
  // Bram Kettle: a bald crown over a grey fringe, a great grey moustache, a jowl
  bram: { rows: [
    '........smmll...',
    '.......smmlLLl..',
    '......3mmmlLLLl.',
    '.....34mmmmllLL.',
    '.....3443mmmmrr.',
    '.....344lL3lweL.',
    '.....2343slmllLl',
    '......23amml4554',
    '.......asmmmN34.',
    '.......assmmmml.',
    '.......asssmmml.',
    '........assmms..'] },
  // Jory Pell: a felt cap with a short peak, cropped brown hair, a stubbled chin
  jory: { rows: [
    '.......ABCCB....',
    '.....ABCCDDDCB..',
    '.....ABCCDDDDCB.',
    '....ABBCCCCCCDCB',
    '......12233mmrr.',
    '......12lL3lweL.',
    '......11sl3mllLl',
    '......11amUmlvv.',
    '.......aUummNMu.',
    '.......aUuuuuuv.',
    '........aUUuuuv.',
    '........asmms...'] },
  // Silas Crane: a tall hat with a ribbon, a long pale face under its brim
  silas: { top: 4, rows: [
    '......ABBCCCDC..',
    '......ABBCCCDC..',
    '......ABBCCCDC..',
    '......ABBCCCDC..',
    '......ABBCCCDC..',
    '......ATTTTTTT..',
    '....AABBCCCCDDCB',
    '......11233mmlL.',
    '......1122smmrr.',
    '......12lLsmweL.',
    '......11slsmllLl',
    '......1aassmlll.',
    '.......aassmNMl.',
    '.......aaassmml.',
    '........aassmml.',
    '........aasms...'] },
  // Dusty Bray: sandy hair that will not lie down, a young face
  dusty: { rows: [
    '........2343.4..',
    '......23455443..',
    '.....2345545543.',
    '.....23445443lL.',
    '.....2334433mrr.',
    '......23lL3lweL.',
    '......22sl3mllLl',
    '......2.asmmlll.',
    '.......asmmmNMl.',
    '.......aasmmmml.',
    '........aassmm..',
    '........asmms...'] },
  // Homunculus the Proud: a great bald dome, a heavy brow, a stubbled jaw on a thick neck
  homunculus: { rows: [
    '.......smmmll...',
    '......smmmlLLl..',
    '.....smmmmlLLLl.',
    '.....smmmmmllLL.',
    '.....ssmmmmmrrr.',
    '.....aslLmmlweL.',
    '.....aaslmmmllLl',
    '.....aasmUumlvv.',
    '......aaUuumNMu.',
    '......aaUuuuuuv.',
    '.......aUUuuuv..',
    '.......aasmms...'] },
};

// o = { skin (ramp), hair, beard, hat, trim, veil (ramps), brow (colour), eye: [white, pupil], faces: extra faces }
export function makeHead(id, o) {
  const H = HEADS[id], K = o.skin, n = K.length, sk = [K[n - 5] ?? K[0], K[n - 4], K[n - 3], K[n - 2], K[n - 1]];
  const five = (R) => (R.length >= 6 ? R.slice(R.length - 5) : R), hr = five(o.hair || K), bd = o.beard || hr, ht = o.hat || hr, vl = o.veil || ht;
  const leg = { a: sk[0], s: sk[1], m: sk[2], l: sk[3], L: sk[4], 1: hr[0], 2: hr[1], 3: hr[2], 4: hr[3], 5: hr[4] ?? hr[3],
    U: bd[0], u: bd[1], v: bd[2], A: ht[0], B: ht[1], C: ht[2], D: ht[3], T: o.trim ?? ht[2], V: vl[vl.length - 3], W: vl[vl.length - 2], r: o.brow ?? hr[0] };
  const [ew, ep] = o.eye || [C('#f4f0ff'), C('#1b1024')];
  const faces = { n: { w: ew, e: ep, N: sk[3], M: sk[0] }, blink: { w: sk[1], e: sk[0], N: sk[3], M: sk[0] }, talk: { w: ew, e: ep, N: sk[0], M: C('#2a0d14') },
    atk: { w: sk[1], e: ep, N: sk[0], M: C('#fbfcff') }, hurt: { w: sk[0], e: sk[0], N: C('#7a2f38'), M: C('#2a0d14') }, dead: { w: sk[1], e: sk[0], N: sk[3], M: sk[0] }, ...(o.faces ? o.faces(sk) : {}) };
  const extra = H.top || 0, pivot = [10, 11 + extra];
  return headSet(H.rows, leg, faces, pivot, { top: 3 + extra, jaw: 8 + extra });
}
