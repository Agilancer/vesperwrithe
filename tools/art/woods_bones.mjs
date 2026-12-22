// The gibbet's two iron cages (tools/art/woods_built.mjs gibbet): the one with its tenant and the one that stands open.
// They are the owner's own, kept to the pixel from the first gibbet: the man's head fallen to his right shoulder, one
// hand still hooked round the bars, his shins and toes hanging clear of the lower hoop. Do not redraw them.
import { Img, hash } from './px.mjs';
import { BONE, IR, RAG, OL } from './woods_kit.mjs';
import { PACK } from './palette.mjs';
const DUN = PACK.dun, R = (img, x, y, w, h, c) => img.rect(Math.round(x), Math.round(y), Math.round(w), Math.round(h), c);
function chain(img, x, y0, y1, R = IR) { for (let y = y0; y < y1; y++) { const k = (y - y0) % 6; if (k < 4) { img.px(x, y, R[k === 0 ? 4 : 3]); img.px(x + 1, y, R[2]); } else { img.px(x, y, R[2]); } } }
const cage = (img, x, y, o = {}) => { for (let j = 0; j < 52; j++) { const hw = j < 8 ? 3 + j : j > 44 ? 11 - (j - 44) : 11; for (let i = -hw; i <= hw; i++) { const bar = Math.abs(i) === hw || i === -5 || i === 0 || i === 5, hoop = j === 8 || j === 26 || j === 44 || j === 51; if (bar || hoop) img.px(x + i, y + j, IR[i > 3 ? 4 : i < -3 ? 2 : 3]); } }
  if (o.bones) {
    // A keeper of the watch. His head has fallen to his right shoulder,
    // one gauntlet still hooked round the cage and the other hanging free.
    const P = (i, j, c) => img.px(x + i, y + j, c);
    const L = (a, b, u, v, c) => img.line(x + a, y + b, x + u, y + v, c);
    const bone = (a, b, u, v) => { L(a, b + 1, u, v + 1, BONE[0]); L(a, b, u, v, BONE[2]); P(u, v, BONE[3]); };
    for (let j = 7; j <= 49; j++) for (let i = -9; i <= 9; i++)
      if (j < 45 || Math.abs(i) < 54 - j) P(i, j, i === -5 || i === 4 ? IR[1] : IR[0]);
    // The knees catch on the broken lower hoop, shins and toes hang clear.
    img.poly([[-7,21],[5,22],[3,37],[6,46],[1,42],[0,52],[-3,43],[-7,49],[-5,35]].map(([i,j])=>[x+i,y+j]),RAG[1]);
    L(4,40,5,44,RAG[3]); L(-6,45,-5,37,RAG[2]);
    for (const [side,knee,ankle,end] of [[-1,-4,-6,67],[1,3,6,64]]) {
      bone(side*3,35,knee,49);
      bone(knee,49,knee+side,51);
      L(knee-side,52,ankle-side,end-1,BONE[1]);
      bone(knee,52,ankle,end);
      bone(ankle,end,ankle+side*3,end+2);
      bone(ankle+side*3,end+2,ankle+side*5,end+2);
      P(knee,50,BONE[3]); P(ankle-side,end,BONE[2]);
    }
    for (let j=19;j<=33;j++) R(img,x + Math.round((j-25)/6),y+j,2,1,BONE[j%3===1?0:1]);
    bone(-5,32,-2,35); bone(4,32,1,35); bone(-3,35,1,35);
    for (let j=0;j<4;j++) {
      const w=5-(j>>1), z=22+2*j;
      L(-w,z-1,-w+1,z+1,BONE[1]); bone(1-w,z+1,-1,z+2);
      bone(1,z+2,w,z); P(w,z-1,BONE[3]);
    }
    bone(-6,21,-1,22); bone(0,22,5,20);
    bone(-6,22,-8,29); bone(-8,29,-10,23);
    bone(6,20,7,29); bone(7,30,5,36);
    for(let j=0;j<3;j++) L(4+j,36,3+j,38+(j&1),BONE[1]);
    const skullRows=['...122332.','..12233332','.122223332','.112222232','.100021002','..00020001','..1110012.','...212122.','...10101..','....1212..'];
    skullRows.forEach((row,j)=>[...row].forEach((v,i)=>{if(v!=='.')P(i-7,10+j,v==='0'?IR[0]:BONE[+v])}));
    // Tarnished brass circlet, front hoops and knuckles above the iron.
    L(-7,13,2,10,DUN[3]); L(-7,12,-7,10,DUN[3]); L(-2,11,-3,8,DUN[4]); P(-2,11,DUN[4]);
    for(const i of [-8,8]){ L(i,9,i,43,IR[2]); L(i,10,i,19,IR[4]); L(i,44,i>0?4:-4,50,IR[3]); }
    for(const j of [8,31,44]) { L(-10,j,10,j,IR[2]); L(-10,j+1,10,j+1,IR[0]); for(const i of [-8,0,8]) P(i,j,IR[5]); }
    for(let j=0;j<3;j++)bone(-12,21+j*2,-10,21+j*2);
  }
  if (o.open) for (let j = 10; j < 46; j++) { img.px(x + 12 + ((j - 10) >> 3), y + j, IR[4]); if (j % 12 === 0) for (let i = 0; i < 5; i++) img.px(x + 12 + i, y + j, IR[3]); } };
// both on their chains, outlined, their heads on row 1: the tenant's hangs at x 13, the open one's at 38
export function cages() { const I = new Img(68, 98); chain(I, 13, 1, 27); cage(I, 14, 27, { bones: true }); chain(I, 38, 1, 11); cage(I, 39, 11, { open: true }); return glints(I.outline(OL)); }
// the moon's glints and the wear along the iron, where the first gibbet had them (its seed, and its place in that picture)
function glints(I) { const O = Img.from(I), SD = [...'gibbet'].reduce((s, c) => (s * 31 + c.charCodeAt(0)) >>> 0, 163);
  for (let y = 0; y < I.h; y++) for (let x = 0; x < I.w; x++) { const n = O.a(x, y) ? IR.indexOf(O.get(x, y)) : -1; if (n < 1) continue; const X = x - 1, Y = y + 19, t = hash((X + ((Y >> 2) % 3) * 2) >> 2, Y >> 1, SD); let v = n > 1 ? (t > 0.88 ? 1 : t < 0.13 ? -1 : 0) : 0; if (y > 1 && n > 1 && t > 0.37 && !O.a(x, y - 2) && O.a(x, y + 1)) v = 1; if (v) I.px(x, y, IR[Math.min(IR.length - 1, n + v)]); }
  return I; }
