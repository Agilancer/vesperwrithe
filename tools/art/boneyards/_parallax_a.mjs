// Bone Yards parallax, part A. ROSTER of the group (22: 14 opaque strips, 8 silhouettes; all 512 wide and seamless; far doorways 60..72, never under 56):
//  OPAQUE (sky or vault opaque, bottom row opaque: usable as r.par far layers and r.bands back walls)
//   par_grave_tiers      224  rows on rows of graves climbing three terraced flint kerbs, ground mist lying in each hollow, the moon over the top tier (moon: here and city_wall only)
//   par_charnel_fronts   256  two charnel houses end-on (undercroft doors, two-light windows, crosses) and the long bone-range between them, its grated lights
//   par_ash_yard         256  the Ashwardens' yard: two pyre houses of smoke-black flint, their square chimneys trailing pale ash smoke, bone-pale ash heaps
//   par_yew_walk         240  the yew walk: great spreading yews and upright Irish yews over a gravel path kerbed in flint, the chapel's bell-cote far behind
//   par_mausoleum_terrace 240 the terrace of the rich: temple, dome, pyramid and Egyptian mausolea with bronze door frames on a flint terrace wall, obelisks
//   par_city_wall        256  the city wall beyond the yards: flint laced with freestone, drum towers banded and wrapped, a gate on voussoirs, over the yards' coped boundary
//   par_mortuary_chapel  256  the flint mortuary chapel (the bgobj's build) among table tombs and graves, a yew behind its chancel
//   par_columbarium      240  the columbarium gallery: an open round-arched gallery over a storey of urn niches, eight bays round the wrap
//   par_digger_sheds     224  the grave-diggers' sheds of reused kerbs, clay spoil tips, an open grave shored with planks, ladders
//   par_watch_row        240  the Watch's row: round watch towers and square flint watch-lodges, crook lanterns at 96, a coped wall
//   par_dead_house       224  the dead-house and the bier-house side by side behind a yard wall with a cart arch
//   par_lychgate_wall    224  the flint boundary wall with a flushwork frieze, the lych-gate end-on in it (a dark passage between oak posts), yews over the coping
//   par_pyre_interior    256  inside a pyre house: soot-black flint, Flemish-bond hearth breasts and flues, arches on imposts, raised sills (dim embers), louvres, urns, rakes
//   par_charnel_shelves  256  inside the charnel: squared knapped flint, freestone piers and arches on imposts, oak racks of long bones and skull rows, a Watch lantern
//  SILHOUETTES (alpha sky above an opaque foot)
//   par_sil_yews         224  great yew domes and Irish yew columns against the moon, rimmed cold
//   par_sil_pyre_smoke   256  the pyre stacks and their pale smoke leaning on the wind over the yard roofs
//   par_sil_headboards   192  a ridge of crooked grave boards, leaning stones and iron crosses, a dead thorn
//   par_sil_lanterns     192  a far grave row at night: the Watch's crook lanterns, dim and warm, strung along it, a watch lodge with a lit slit
//   par_sil_castle       256  Castle Velscour (the city's one emblem, env.mjs farCastle) over the yards; the chapel's west gable, bell-cote and yews before it
//   par_sil_ruined_gable 240  a ruined chapel: the broken gable with an empty Y-traceried window, a stump of arcade, a yew grown in the nave
//   par_sil_elms         256  a stand of tall bare elms with the rooks' nests in their crowns over the boundary wall
//   par_sil_obelisks     224  the city of the dead: mausoleum roofs, domes, pyramids, obelisks, urns on pedestals, crosses
// Part A: the first five opaque strips.
import * as P from './_parallax_kit.mjs';
const { K, W, strip, far, graveRow, mist, pn, fb, at, hash, flint, flush, ashlar, band, quoins, slates, gable, yew, yewCol, chapel, mausoleum, obelisk, urn, pyreHouse, charnel, smoke, ashHeap, turf, mound, flight, doorway, sqWin, lancet, tableTomb,
  Dp, St, Lm, Ea, Gr, Lf, Wd, Ir, Sk, Cd, Mi, As, Bn, Dt, Fl, Hl } = P;

// a retaining wall of coursed flint round the whole wrap, coped with freestone, from y to yb (turf on top)
const kerbWall = (B, y, yb, sd) => { flint(B, 0, y, W, yb, { seed: sd, ref: yb, period: W, ch: 6 }); band(B, 0, W, y - 3, 3, { b: 1.4 }); };

// 1: rows on rows of graves on three terraces, mist in each hollow
export const graveTiers = strip(224, { top: 0.7, bot: 4.2, moon: [418, 34, 10], stars: 46, wisps: [[58, 130, 40, 2], [26, 90, 250, 5]] }, (c, H) => {
  c.layer(0.6, (B) => { const yt = 116; turf(B, 0, W, yt, 132); graveRow(B, 0, W, yt, { seed: 7, s: 0.62 }); yewCol(B, 150, yt, 60, 18, { seed: 4 }); yew(B, 350, yt, { h: 66, w: 62, tw: 14, th: 9, seed: 3, limbs: [], n0: 18, n1: 16, n2: 10, n3: 10 }); kerbWall(B, yt + 2, 132, 3); });
  c.mist(132, 16, { k: 0.6, seed: 2 });
  c.layer(0.34, (B) => { const yt = 162; turf(B, 0, W, yt, 184); graveRow(B, 0, W, yt, { seed: 11, s: 0.8 }); kerbWall(B, yt + 2, 184, 5); flight(B, 300, 184, yt + 1, { rise: 6, run: 8 }); B.rect(300, yt - 1, 46, 3, Lm[1]); });
  c.mist(184, 18, { k: 0.5, seed: 6 });
  c.layer(0.08, (B) => { const yt = H - 8; turf(B, 0, W, yt, H); graveRow(B, 0, W, yt, { seed: 17, s: 1 }); K.tableTomb(B, 226, yt, 50, 34, { b: 0.7 }); B.map(196, yt - 36, 256, yt - 30, (cc) => K.lit(cc, -1)); K.ironCross(B, 460, yt, 40, { lean: -2 }); }); // the table tomb weathered dull, under the terraces in value
  c.mist(H - 6, 10, { k: 0.4, seed: 9 }); });

// 2: two charnel houses end-on and the long bone-range between them (barred undercroft lights, a side door)
export const charnelFronts = strip(256, { top: 0.6, bot: 4.0, stars: 36, wisps: [[50, 110, 380, 3]] }, (c, H) => {
  c.layer(0.55, (B) => { yewCol(B, 236, H - 80, 120, 28, { seed: 9 }); yew(B, 480, H - 70, { h: 130, w: 150, tw: 30, th: 34, seed: 12, limbs: [] }); });
  c.layer(0.3, (B) => { const yb = H - 6;
    charnel(B, 86, yb, { w: 132, h: 156, wh: 44, seed: 131, lean: false, lit: true });
    const rx0 = 160, rx1 = 336, yE = yb - 100; flint(B, rx0, yE, rx1, yb, { seed: 33, ref: yb }); quoins(B, rx1, yE, yb, 'r'); slates(B, rx0 - 4, rx1 + 4, yE - 26, yE, { seed: 34, moss: true });
    for (const gx of [186, 222, 258]) { sqWin(B, gx, yb - 26, 20, 14, {}); K.buttress(B, gx + 18, yE + 28, yb, { w: 10, stages: 1 }); } doorway(B, 304, yb, { kind: 'tudor', h: 70, w: 40 });
    for (const lx of [196, 248]) lancet(B, lx, yE + 18, 12, 36, { k: 0.9 });
    charnel(B, 408, yb, { w: 124, h: 160, wh: 44, seed: 141, lean: true });
    turf(B, 0, W, yb, H); for (const [x, s] of [[20, 1], [152, 0], [470, 2]]) K.headstone(B, x, yb, 14, 26, { shape: ['round', 'gothic', 'shoulder'][s], R: s === 1 ? Lm : Ir, b: s === 1 ? 1.2 : 2, lean: s - 1 }); });
  c.mist(H - 4, 14, { k: 0.45, seed: 3 }); });

// 3: the ash yard: two pyre houses, their chimneys smoking pale ash, heaps of bone-pale ash before them
export const ashYard = strip(256, { top: 0.6, bot: 3.8, stars: 26, wisps: [[40, 120, 60, 4]] }, (c, H) => { const yb = H - 6;
  c.layer(0.32, (B) => {
    const a = pyreHouse(B, 14, yb, { w: 200, h: 86, ch: 196, cw: 22, stack: 'l', seed: 41, arches: [[96, 32, 38, false], [146, 32, 38, false]], door: 186 }); smoke(B, a.cxs, a.cy - 10, 100, { drift: -1, r0: 4, r1: 12, seed: 2, b: 1.8 });
    const b = pyreHouse(B, 278, yb, { w: 190, h: 80, ch: 150, cw: 20, stack: 'r', seed: 51, arches: [[310, 30, 36, false], [356, 30, 36, false]], door: 410 }); smoke(B, b.cxs, b.cy - 10, 96, { drift: -1, r0: 4, r1: 12, seed: 7, b: 1.7 });
    turf(B, 0, W, yb, H, { flat: true });
    for (const [x, w, h] of [[230, 44, 14], [256, 26, 9], [494, 30, 10], [480, 18, 6]]) ashHeap(B, x, yb, w, h, { seed: x, b: 2.4 });
    for (const ax of [96, 146, 310, 356]) B.L.push((T) => { T.rect(ax - 5, yb - 20, 3, 2, Hl[3]); T.rect(ax + 1, yb - 21, 3, 2, Fl[0]); }); });
  c.mist(H - 4, 12, { k: 0.4, seed: 5, tone: As[1] }); });

// 4: the yew walk: spreading yews and Irish yews along a gravel path kerbed in flint; the chapel's bell-cote far behind
export const yewWalk = strip(240, { top: 0.7, bot: 4.0, stars: 30, wisps: [[64, 140, 300, 6]] }, (c, H) => { const yb = H - 10;
  c.layer(0.62, (B) => { chapel(B, 330, yb - 34, { n: 2, bw: 44, nh: 90, rr: 26, porch: -1, seed: 22 }); });
  c.mist(yb - 34, 20, { k: 0.5, seed: 8 });
  c.layer(0.2, (B) => {
    yew(B, 70, yb, { h: 170, w: 170, tw: 40, th: 44, seed: 5, limbs: [[-0.6, 0.5, 8, 0.8], [0.5, 0.56, 7]] });
    for (const [x, h] of [[176, 140], [236, 150], [296, 136]]) yewCol(B, x, yb, h, 30, { seed: x });
    yew(B, 410, yb, { h: 190, w: 180, tw: 44, th: 50, seed: 8, hollow: { w: 12, h: 40 }, limbs: [[-0.55, 0.48, 8], [0.62, 0.5, 8, 0.82]] });
    for (let x = 0; x < W; x++) { for (let y = yb; y < H; y++) B.px(x, y, y === yb ? at(St, 3.2) : at(St, 2 - (y - yb) * 0.15 + (hash(x >> 1, y >> 1, 4) > 0.7 ? 0.8 : hash(x >> 1, y >> 1, 5) > 0.8 ? -0.8 : 0))); }
    for (let x = 0; x < W; x++) { const k = ((x % 11) + 11) % 11; for (let y = yb - 3; y < yb + 1; y++) B.px(x, y, k === 10 ? Lm[0] : at(St, (y === yb - 3 ? 2.6 : 1.4) + (k > 6 ? 0.6 : 0))); } });
  c.mist(H - 6, 12, { k: 0.35, seed: 4 }); });

// 5: the terrace of mausolea: a flint terrace wall round the wrap with steps, the houses of the rich on it, obelisks and urns between
export const mausoleumTerrace = strip(240, { top: 0.6, bot: 4.1, stars: 34, wisps: [[40, 90, 150, 9]] }, (c, H) => { const yt = H - 44;
  c.layer(0.3, (B) => {
    mausoleum(B, 70, yt, { kind: 'temple', w: 86, h: 98, dh: 62, dw: 36, seed: 81 }); obelisk(B, 140, yt, 124, { bw: 30, b: 2.6, R: St });
    mausoleum(B, 204, yt, { kind: 'dome', w: 74, h: 84, dh: 60, dw: 34, seed: 82 });
    for (const x of [254, 470]) { K.ashlar(B, x - 6, yt - 30, x + 6, yt, { ch: 6, bw: 12, b: 1.2 }); K.band(B, x - 8, x + 8, yt - 33, 3, { b: 1.5 }); urn(B, x, yt - 33, 0, 1.3); }
    mausoleum(B, 312, yt, { kind: 'pyramid', w: 70, h: 80, dh: 60, dw: 34, seed: 83 }); obelisk(B, 366, yt, 104, { bw: 26, b: 1.2 });
    mausoleum(B, 420, yt, { kind: 'egypt', w: 72, h: 86, dh: 62, dw: 34, seed: 84 });
    kerbWall(B, yt + 2, H, 9); flight(B, 2, H, yt + 1, { rise: 7, run: 8 }); });
  c.mist(H - 2, 14, { k: 0.4, seed: 12 }); });

export const ITEMS = [
  { k: 'par_grave_tiers', title: 'Graves on terraces, mist in the hollows', paint: graveTiers },
  { k: 'par_charnel_fronts', title: 'Charnel houses and the bone-range', paint: charnelFronts },
  { k: 'par_ash_yard', title: "The Ashwardens' ash yard and pyre houses", paint: ashYard },
  { k: 'par_yew_walk', title: 'The yew walk', paint: yewWalk },
  { k: 'par_mausoleum_terrace', title: 'The terrace of mausolea', paint: mausoleumTerrace },
];
