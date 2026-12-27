// The faces of Bellmourn, pixelled by hand at the scale of Lord Straker's own head (tools/art/straker/heads.mjs): ten to
// twelve columns of head, the brow on row 4, the eye on row 5 (white at column 12, pupil at 13), the nose's tip proud on
// row 6, the mouth on row 8, the neck's middle under column 10. A head that stands higher (a hat, a turban, a dome) has
// `rise` more rows over that; one with something far out behind it (a plume) has `dx` more columns there. Each faces right.
//
// a s m l L skin, dark to light;  1 .. 5 hair;  U u v V beard;  A .. E hat or hood;  T t its band or rim, lit and shaded;
// V W X a veil (in a veiled head);  r brow;  w e the eye (white, pupil);  N M the mouth (corner, front);  j the lip under
// it;  J K a jewel;  p a warm nose.
//
// Four holds of each: level, down (nodding), up (chin lifted), each slid from the same drawing by whole rows and whole
// columns (a head tips forward: its crown goes on, its face goes down), or drawn anew where that would not do (`down`,
// `up` in the entry). A jaw that drops (`wide`) is the mouth's row drawn twice, so the chin goes down with it.
// `faces` in an entry lays a few rows of its own over the drawing for one look (from a column and a row of it; `_` takes a
// pixel away, `.` leaves it): a look drawn so opens its own mouth. `more` holds whole heads turned another way.
import { C, grid } from '../px.mjs';

export const HEADS = {
  // Garrick Ironhand: black hair dragged back into a tail, a great black beard, a brow like a shelf
  garrick: { px: `
    .......233332....
    .....2344444332..
    ....23444333332..
    ....1233332221mm.
    ....122221mmrrrr.
    ...21121lLmmweL..
    ..321.11slmmllLl.
    ..432..1UsmmmVvl.
    ..332..1UuvVvuNMv
    ..21...1UUuvVvuuv
    ..1.....UUuuvvuv.
    ........1UUuuvu..
    .........1UUuu...` },
  // Stevie the Stronger: a great head of brown curls, off a high brow and down past the shoulder (each curl a lit shoulder of two or three
  // pixels, its body, and a dark hook of two where it goes under: never a row of single dots), a clear open face with a long lash, eyes between
  // green and hazel, a short nose and a full mouth whose corner is always on its way up. The curls and the eyes are the owner's: keep them
  stevie: { rise: 1, fold: 0, dx: 3, px: `
    .........555.44.....
    ........4443343344..
    ......5543111222433.
    .....444431233111l3.
    ....44311332311llLL.
    ...554312311222lbbL.
    ..444333231221lrweL.
    ..431113322233pllLLl
    ..43123311223applNl.
    .443323312211asmlKM.
    44333242223333asmll.
    43112443333221.asm..
    33122431122111.as...
    .2223331224433......
    .3322422233333......
    .33114333.2211......
    ..113.3311.21.......
    .....11.11..........`,
    faces: {   // a laugh from the boots up: her eyes shut on it, all her teeth
      laugh: [11, 6, `
        lrrrL.
        pllLLl
        pplltt
        smlDDt
        asmDR.
        .asmll
        ..asm.`],
      glad: [11, 6, `
        lrrrL.
        pllLLl
        pplNl.
        smlKM.`],
    },
    more: {
      // turned to us, chin down: she is looking at anything else; then, with her hair behind her ear, up at him
      away: { dx: 3, px: {
        n: `
          .......555444444333....
          ......4443331143111....
          ......431113123311444..
          ....554312333222244333.
          ...4443332222233243112.
          ...431122211lll2133122.
          ...43123311lllLl132223.
          ....332332lsslss3344333
          ...4433221mrrlrr2243112
          ...4311211ppllLp2133122
          ...33122111lllLl311222.
          ..442223333mlKKl2113322
          .4433233112smllm2112211
          .3322233122.asm.1112111
          .33114422222as.3333311.
          .31133322211...2212211.
          .33223311111...2112111.
          .3311.11.11.....11.11..
          ..11...................`,
        ear: `
          .......555444444333....
          ......4443331143111....
          ......431113123311444..
          ....554312333222244333.
          ...4443332222233243112.
          ...431122211lll2133122.
          ...43123311lllLl132223.
          ....332332lsslss3344333
          ...443322Lmrrlrr2243112
          ...431121lppllLp2133122
          ...3312211mlllLl311222.
          ..4422233331lKKN2113322
          .4433233112smllm2112211
          .3322233122.asm.1112111
          .33114422222as.3333311.
          .31133322211...2212211.
          .33223311111...2112111.
          .3311.11.11.....11.11..
          ..11...................`,
        smile: `
          .......555444444333....
          ......4443331143111....
          ......431113123311444..
          ....554312333222244333.
          ...4443332222233243112.
          ...431122211lll2133122.
          ...43123311rrsLrr32223.
          ....332332lgwlLgw344333
          ...443322LmmllLll243112
          ...431121lppllLp2133122
          ...3312211mNllLN311222.
          ..442223333mlKKl2113322
          .4433233112smllm2112211
          .3322233122.asm.1112111
          .33114422222as.3333311.
          .31133322211...2212211.
          .33223311111...2112111.
          .3311.11.11.....11.11..
          ..11...................` } },
      // thrown back, the throat bare: a laugh that has got away from her
      back: { dx: 3, px: { laugh: `
          ........555.444........
          .......44433433344.....
          .......431113112433....
          ....5544312331222lLL...
          ...44433332222l.sslL...
          ...4311133333llrrllLL..
          ...4312331122ppllllLLl.
          ...43323312211pplLtttL.
          ..443334221111smlDDDt..
          ..431124333111asmDDDR..
          ..331223112211.assmDRl.
          ...22233122111..assmll.
          ..443342223112...asm...
          ..3322433331122..s.....
          ..33113112312222.......
          ...1133122222211.......
          ......2223332211.......
          .......33222111........
          .......3311111.........` } },
    },
  },
  // Lily Belle the Veiled: a deep hood rimmed with silver, a veil from the bridge of the nose; from under the hood one lock of her hair, brown and
  // quite straight, and her eyes are a bright icy blue (the owner's: keep them; her face without the veil is in tools/art/family.mjs)
  lily: { rise: 1, veil: 1, px: `
    ......BCCCB......
    ....BCDDEEDDCB...
    ...BCDEEEDDDDDCT.
    ...BCDEEDDDDCCTT.
    ...BCDEDDDCCCT43.
    ...BCDDDCCCBt43srr
    ...BCDDDCCBBt3mweL
    ...BCDDCCCBBt3mlLL
    ...BCDDCCBBt43VWWX
    ...BCDCCCBBt43WWXX
    ...BCDCCBBBt43WWX.
    ...ABCCCBBAt43VWX.
    ...ABCCBBBAt43VWW.
    ....ABCCCBBt43VV..
    ....AABBCCBt43....
    .....AABBBBt42....
    ...........342....
    ............42....` },
  // Old Mother Wren: a bun low at the back, a hooked nose, a chin that comes up to meet it
  wren: { px: `
    .........23443...
    .......2345544...
    ..344.234554432..
    .34553.2344432lL.
    .34543.1223ssrrr.
    ..333..12lL3mweL.
    .......12sl2smllLl
    ........1asmsslLLl
    .........asmaNMsl.
    .........aasmjsm..
    ..........aassmlL.
    .........asmasmL..` },
  // Zafir the Lapidary: a tall teal turban, fold over fold, a jewel at its front; a short black beard, a good smile
  zafir: { rise: 5, px: `
    ........BCCB.....
    ......BCDEEDCB...
    ....BCDEEDDCAACB.
    ...BCDDDCCAACDEDC
    ...CDDCCAACDEEDDC
    ...CCBAACDEEDDJCB
    ...BAACDEDDCCJKTA
    ....ACDDCCBBATTA.
    .....AAABBBBBBB..
    ......12smmmrrrr.
    ......12lLmmweL..
    ......11slmmllLl.
    ......1UusmmmVvl.
    ......1UuvVvuNMv.
    .......UUuvVvuuv.
    ........UUuuuuv..
    ........asUuu....` },
  // Jamie the Curator: a scholar's brown hood, a white brow, a grey beard to the breastbone
  jamie: { rise: 1, px: `
    ........BCCB.....
    ......BCDDDDCB...
    .....BCDEEDDDDC..
    ....BCDEEDDCCCDC.
    ....BCDDDCCBBAmL.
    ...BCDDDCCBBAsrrr
    ...BCDDDCCBBAmweL
    ...BCDDCCBBAAsllLl
    ...BCDDCCBBAuvVvVV
    ...BCDCCBBAUuvvNMV
    ...BCDCCBBAUuvVjvv
    ...BCCCBBAAUuvvVvv
    ...ABCCBBAUuvVvvv.
    ....ABCCBAUuvvVvv.
    ....AABCCAUuvVvv..
    .....AAB..Uuvvv...
    ...........Uuvv...
    ............Uvv...
    ............uv....` },
  // Fortunato: black curls, a waxed moustache turned up at its end, a gold ring in his ear
  fortunato: { px: `
    ......232.2332...
    ....2343234443...
    ...234323443442..
    ...12322343mmlL..
    ....2321232mrrr..
    ...2321.2lLmweL..
    ...121.11sm2llLl.
    ....1..1Tsmm1222.
    .......aasmm2NMl.
    ........asmmmjl..
    ........aassU3L..
    ........asmmU2...` },
  // Malakor the Ash-Wanderer: bald and grey, the eye sunk deep and pale, the cheek hollow
  malakor: { px: `
    ........mmll.....
    ......smmmlLLl...
    .....ssmmmmlLLl..
    .....ssmmmmllLL..
    .....asmmmsarrrr.
    .....aslLsaaweL..
    .....aaslsssmlLl.
    ......aasaasmll..
    .......asaasNMl..
    .......aasssjml..
    ........aassmL...
    .........asms....` },
  // Bram Kettle: a bald crown over a grey fringe, a great moustache, a warm nose, a jowl
  bram: { px: `
    .......mmmll.....
    .....smmmlLLLl...
    .....smmmmlLLLl..
    ....344mmmmllLL..
    ....4554mmmmrrr..
    ....3454lLmlweL..
    ....2344slmmllpp.
    .....234asm45554.
    .....12asm4555543
    ......aasm44NM3..
    ......aassmmjml..
    .......aassmmm...
    .......asmmmms...` },
  // Jory Pell: a felt cap with a short peak, cropped brown hair, a stubbled chin, a wide eye
  jory: { rise: 2, px: `
    .......BCDDC.....
    .....BCDEEDDCB...
    ....BCDEDDDDDCC..
    ....BCDDDDCCCCC..
    ....ABCCCBBBBBBB.
    .....AAAABBCCCCDD
    ......12233mrrr..
    ......12lL3mweL..
    ......11sl3mllLl.
    ......11amummlvv.
    .......aUummNMu..
    .......aUuuujuv..
    ........aUUuuuv..
    ........asmms....` },
  // Silas Crane: a tall hat with a plum ribbon, a long pale face, the bones showing
  silas: { rise: 7, px: `
    .....BCCCDDDE....
    .....ABCCCDDE....
    .....ABCCCDDE....
    .....ABCCCDDE....
    .....ABCCCDDE....
    .....ABCCCDDE....
    .....tTTTTTTT....
    .....tTTTTTTT....
    ...ABBCCCCCDDDE..
    ....AAAAAAAAAAA..
    .....122assmllL..
    .....1122smmrrr..
    .....12lLsamweL..
    .....11slsammlLLl
    ......1aassamll..
    ......1.aassNMl..
    .......aaassjml..
    ........aassmlL..
    .........asms....` },
  // Dusty Bray: sandy hair that will not lie down, a round cheek, a boy's big eye
  dusty: { rise: 1, px: `
    ........4..34....
    .....3445455444..
    ....3455555544...
    ...34554555455L..
    ...2344433444lL..
    ...234332334rrl..
    ...2233lL33mweL..
    ....222sl3mmweLL.
    ....112asmmmlllL.
    ......aasmmlNMl..
    .......asmmmjmL..
    ........assmml...
    ........asmms....` },
  // (Homunculus keeps the head he always had: tools/art/folk_heads.mjs, set on his neck by tools/art/folk_smith.mjs)
};

const rowsOf = (px) => { const r = px.split('\n').map((s) => s.trim()).filter(Boolean), w = Math.max(...r.map((s) => s.length)) + 5; return r.map((s) => ('..' + s).padEnd(w, '.')); };
// tip a head by whole rows and whole columns: k > 0 nods, k < 0 lifts the chin. The crown slides back or on by rows; the
// face (its columns ahead of the neck, from a row over the brow down) moves a row, under a crown that keeps its outline.
// fold: the row over the brow at which the face parts from the crown (0: a row higher, for a brow finer than a row of ink; -1, -2: higher
// yet, so that a brim or a circlet goes with the crown in one piece); plumb: nothing under the head's middle slides, so a long beard hangs straight
function tip(rows, k, cx, cy, fold = 1, plumb = 0) {
  const h = rows.length, w = rows[0].length, pad = 3, H = h + pad * 2, brow = rows.findIndex((r) => r.includes('r')) - 1, at = (x, y) => (y >= 0 && y < h && x >= 0 && x < w ? rows[y][x] : '.'), out = [], d = Math.sign(k);
  for (let y = 0; y < H; y++) { let s = ''; const y0 = y - pad; for (let x = 0; x < w; x++) { const x1 = x - Math.round((plumb ? Math.max(0, cy - y0) : cy - y0) * k); let y1 = y0; if (x1 >= cx && y0 >= brow + (d > 0 ? fold : fold - 1)) y1 = d < 0 ? Math.min(y0 + 1, h - 1 + Math.max(0, y0 - h + 1)) : y0 - 1; s += at(x1, y1); } out.push(s); }
  return [out, pad];
}
// a jaw that drops by itself (`jaw` in an entry: the first column that goes down with it): the mouth opens two rows deep, and nothing behind it moves
const jawed = (rows, mr, c) => [...rows, '.'.repeat(rows[0].length)].map((r, y) => (y <= mr ? r : (rows[y] || '.'.repeat(r.length)).slice(0, c) + (y === mr + 1 ? rows[mr].replace(/N/g, 'j') : rows[y - 1]).slice(c)));
const five = (R) => (R.length >= 6 ? R.slice(R.length - 5) : R);
// o: { skin, hair, beard (4 steps), hat (5), trim [lit, shaded], veil [3], brow, eye [white, pupil], jewel [2], nose }
export function makeHead(id, o) {
  const H = HEADS[id], K = five(o.skin), hr = five(o.hair || K), bd = o.beard || hr, ht = o.hat ? five(o.hat) : hr, up = H.rise || 0;
  const leg = { a: K[0], s: K[1], m: K[2], l: K[3], L: K[4], 1: hr[0], 2: hr[1], 3: hr[2], 4: hr[3], 5: hr[4], U: bd[0], u: bd[1], v: bd[2], V: bd[3] ?? bd[2], A: ht[0], B: ht[1], C: ht[2], D: ht[3], E: ht[4], T: (o.trim || ht)[0], t: (o.trim || ht)[1], r: o.brow ?? hr[0], J: (o.jewel || ht)[0], K: (o.jewel || ht)[1], p: o.nose ?? K[2], j: o.lip ?? K[2], '#': C('#2a0d14'), '*': C('#f2e6d0'), ...(o.ink || {}) };
  if (H.veil) { leg.V = o.veil[0]; leg.W = o.veil[1]; leg.X = o.veil[2]; }
  const [ew, ep] = o.eye || [C('#f4f0ff'), C('#1b1024')], DK = C('#2a0d14'), tooth = C('#f2e6d0'), rest = { w: ew, e: ep, N: o.lipN ?? K[3], M: o.lipM ?? K[0] };
  if (o.legend) return { ...leg, ...rest };
  const faces = { n: rest, blink: { ...rest, w: K[1], e: K[0] }, talk: { ...rest, N: K[0], M: DK }, wide: { ...rest, N: DK, M: DK }, smile: { ...rest, N: K[0], M: tooth }, grin: { ...rest, w: K[1], e: ep, N: K[0], M: tooth }, laugh: { ...rest, w: K[1], e: K[0], N: DK, M: tooth }, strain: { ...rest, w: K[2], N: K[0], M: tooth }, squint: { ...rest, w: K[1] }, ...(o.faces ? o.faces(K) : {}) };
  const base = rowsOf(H.px), dx = H.dx || 0, cx = 12 + dx, cy = 11 + up, out = {}, mouth = base.findIndex((r) => r.includes('M'));
  for (const f of Object.keys(H.faces || {})) if (!faces[f]) faces[f] = rest;
  const laid = (rows, f) => { const P = H.faces && H.faces[f]; if (!P) return rows; const [x0, y1, px] = P, y0 = y1 + (rows === base ? 0 : rows.findIndex((r) => r.includes('M')) - mouth), g = rows.map((r) => [...r]); px.split('\n').map((s) => s.trim()).filter(Boolean).forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== '.' && g[y0 + j]) g[y0 + j][x0 + dx + 2 + i] = ch === '_' ? '.' : ch; })); return g.map((r) => r.join('')); };
  for (const [name, m] of Object.entries(H.more || {})) { out[name] = {}; for (const [f, px] of Object.entries(m.px)) out[name][f] = { im: grid(rowsOf(px), { ...leg, ...rest, ...(faces[f] || {}) }), px: 12 + (m.dx || 0), py: cy + (m.dy || 0) }; out[name].n = out[name].n || Object.values(out[name])[0]; }
  for (const [hold, k] of [['level', 0], ['down', 0.14], ['up', -0.12]]) { out[hold] = {};
    for (const [f, map] of Object.entries(faces)) {
      let rows = laid(H[hold] ? rowsOf(H[hold]) : base, f); const open = /wide|laugh/.test(f) && !(H.faces && H.faces[f]), mr = H[hold] ? rows.findIndex((r) => r.includes('M')) : mouth;
      if (open && mr >= 0 && H.jaw) rows = jawed(rows, mr, H.jaw + 2 + dx); else if (open && mr >= 0) rows = [...rows.slice(0, mr + 1), rows[mr].replace(/N/g, 'j').replace(/M/g, 'j'), ...rows.slice(mr + 1)];
      const [rs, pad] = k && !H[hold] ? tip(rows, k, cx, cy, H.fold, H.plumb) : [rows, 0]; const im = grid(rs, { ...leg, ...map }); out[hold][f] = { im, px: cx, py: cy + pad }; } }
  return out;
}
makeHead.legend = (id, o) => makeHead(id, { ...o, legend: true });   // the letters alone, for a head drawn whole elsewhere
export const holdOf = (hd) => (hd > 7 ? 'down' : hd < -6 ? 'up' : 'level');
