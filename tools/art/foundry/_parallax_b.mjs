// The Foundry's parallax, part B (the roster is at the top of `_parallax_a.mjs`): the pattern shop, the tuning shed, the scrap yard; the bells on their
// gallows frame (near silhouette) and Velscour's bell tower far off (far silhouette: the Approach's one castle, imported read-only).
import * as P from './_parallax_kit.mjs';
import { Sil, castleSil, castleParts } from '../approach/_parallax_kit.mjs';
const { K, W, room, floorBand, doorway, silStrip, toSil, Tx, TIER, silFoot, MS, LIT, ell, night, cloudBank, at, cl, hash, hx, pn, pf, Dp, St, FB, TB, ML, LO, SA, BZ, VG, IR, OK, Fs, Sk, Cd, Rg } = P;

// ---- 6 the pattern shop: a wall of upright oak boarding --------------------------------------------------------------------------------------------------
// boards of uneven widths on two battens, a high window with its shutter propped, the pattern-maker's rack (shelves on posts with small wooden patterns of
// canons and a crown), a great wooden bell pattern on its stool, two strickle boards on pegs (unlike sizes), the bench with its vice and a heap of shavings
const patternShop = room(224, (c, H) => { const yf = H - 6;
  c.layer(0.42, (B) => { K.boards(B, 0, 0, W, yf, { b: 2.7, seed: 61, battens: [38, 146], foot: 10 });
    // the high window: a square opening in the boards, its frame, a mullion, the night beyond; the shutter propped out on a stay (its edge lit)
    const wx = 352, wy = 12, ww = 34, wh = 30; for (let y = wy; y < wy + wh; y++) for (let x = wx; x < wx + ww; x++) B.px(x, y, at(Sk, y < wy + 10 ? 2 : 3));
    K.block(B, wx - 4, wy - 4, wx + ww + 4, wy, OK, 2.6); K.block(B, wx - 4, wy + wh, wx + ww + 4, wy + wh + 5, OK, 2.8); for (const x of [wx - 4, wx + ww]) K.post(B, x, wy, x + 4, wy + wh, { b: 2.5 }); K.post(B, wx + 15, wy, wx + 18, wy + wh, { b: 2.4 });
    K.beam(B, wx + ww + 4, wy - 8, wx + ww + 32, wy - 3, { b: 2.9, checks: false }); K.rod(B, wx + ww + 30, wy - 3, wx + ww + 6, wy + 24, { b: 2 }); });
  c.layer(0.16, (B) => {
    // the rack: two posts, two shelves; on them a small wooden bell pattern, a crown of canons (loops on a block), a stack of moulding sweeps (thin boards)
    for (const x of [16, 118]) K.post(B, x, 56, x + 6, yf, { b: 2.3, seed: x }); for (const y of [74, 124]) { K.beam(B, 10, y, 130, y + 5, { b: 2.6, seed: y }); K.rod(B, 22, y + 5, 30, y + 14, { w: 2 }); K.rod(B, 118, y + 5, 110, y + 14, { w: 2 }); }
    K.bell(B, 46, 74, 24, { kind: 'wood', seed: 3 }); K.block(B, 80, 64, 104, 74, OK, 2.8); for (const [x, r] of [[84, 4], [92, 5], [100, 4]]) for (let a = 0; a <= 16; a++) { const t = Math.PI * a / 16; B.px(Math.round(x + Math.cos(t) * r), Math.round(64 - Math.sin(t) * r * 1.2), at(OK, a < 8 ? 3.6 : 2.6)); B.px(Math.round(x + Math.cos(t) * (r - 1)), Math.round(64 - Math.sin(t) * (r - 1) * 1.2), at(OK, 2)); }
    for (let k = 0; k < 4; k++) K.block(B, 30 + k * 2, 124 - 4 - k * 4, 100 - k * 5, 124 - k * 4, OK, 2.6 + (k & 1) * 0.5, { lt: 1 }); K.bell(B, 64, yf, 32, { kind: 'pattern', seed: 5 });
    // the great pattern on its stool: a turned wooden bell (the shape the mould is swept to), its spindle hole at the crown
    K.block(B, 170, yf - 12, 250, yf - 6, OK, 2.4); for (const x of [174, 242]) K.post(B, x, yf - 6, x + 4, yf, { b: 2 }); const g = K.bell(B, 210, yf - 12, 84, { kind: 'wood', seed: 9, canons: false }); B.rect(208, g.top - 2, 4, 3, Dp[0]);
    // two strickle boards hung on pegs, unlike in size: the long one for the great bell, a short one for a hand bell
    K.strickleBoard(B, 284, 168, 116, { k: 22 }); K.block(B, 283, 48, 291, 52, OK, 3); K.strickleBoard(B, 448, 108, 52, { k: 14, b: 2.4 }); K.block(B, 447, 52, 455, 56, OK, 3);
    // the bench: a thick top on splayed legs, a rail, the vice at its end, a plane and a gouge on it, shavings in a heap at its foot
    K.beam(B, 318, yf - 44, 470, yf - 36, { b: 2.8, seed: 9 }); for (const [x, s] of [[326, -1], [452, 1]]) K.strut(B, x + s * 6, yf, x, yf - 36, 5, { b: 2.4 }); K.beam(B, 330, yf - 16, 452, yf - 12, { b: 2.3 });
    K.block(B, 470, yf - 50, 482, yf - 30, IR, 2, { lt: 1.4 }); K.rod(B, 476, yf - 26, 476, yf - 10, { w: 2, b: 2.4 }); K.block(B, 352, yf - 49, 376, yf - 44, OK, 3.2); K.block(B, 366, yf - 52, 372, yf - 49, OK, 3.6); K.rod(B, 400, yf - 45, 424, yf - 46, { w: 2, b: 2.6 });
    K.sandHeap(B, 392, yf, 70, 9, { R: [Dp[0], OK[1], OK[2], OK[3], OK[4]], b: 2.4, seed: 4, pow: 0.9 }); });
  floorBand(c.T, yf, H, { R: OK, b: 2, seed: 12 });
});

// ---- 7 the tuning shed: oak framing with wattle panels, the daub fallen from most of them (half timber) --------------------------------------------------------------------------------
// posts at unequal bays, rails, braces where each bay needs one; the line shaft along the top on its hangers; the tuning lathe with a bell clamped mouth up
// and its belt up to the shaft; a bell waiting on a sand bed, the jib crane that swings bells onto the table, the turnings swept into a heap
const tuningShed = room(240, (c, H) => { const yf = H - 6;
  c.layer(0.3, (B) => { const posts = [0, 86, 196, 268, 384, 470], rails = [52, 148];
    // the panels: wattle (hazel withies woven between upright sails), the daub that once covered it fallen away but for patches
    for (let y = 0; y < yf; y++) for (let x = 0; x < W; x++) { const sail = x % 9, row = Math.floor(y / 4), ry = y % 4, over = ((Math.floor(x / 9) + row) & 1) === 0; let t;
      if (sail === 0) t = 1.6; else { t = 2.6 + (over ? 0.5 : -0.4) + (ry === 0 ? 0.9 : ry === 3 ? -0.9 : 0) + (hx(Math.floor(x / 9), row, 23) - 0.5) * 0.5; if (!over && (sail === 1 || sail === 8)) t -= 0.6; }
      B.px(x, y, at(K.Bk, t)); }
    for (let y = 0; y < yf; y++) for (let x = 0; x < W; x++) { const d = pn(x, y, 32, 24, 35) * 0.7 + pn(x, y, 8, 8, 36) * 0.3; if (d > 0.6) B.px(x, y, at(LO, 3 + (d > 0.63 ? 0 : -1.2) + (pf(x, y, 37) - 0.5) * 0.6)); }
    for (const y of rails) K.beam(B, 0, y, W, y + 8, { b: 2.2, seed: y });
    posts.forEach((x, i) => { K.post(B, x, 0, x + 10, yf, { b: 2.2, seed: x }); for (const y of rails) K.block(B, x + 3, y + 3, x + 7, y + 5, OK, 3.2); });
    // braces: each bay its own (one long down to the left, one short pair at a door head, one none)
    K.strut(B, 96, rails[1], 186, rails[0] + 8, 6, { b: 2.1 }); K.strut(B, 278, rails[0] + 8, 320, 2, 6, { b: 2.1 }); K.strut(B, 374, rails[1], 330, rails[0] + 8, 6, { b: 2.1 });
    K.vent(B, 432, 10, 24, 34, { night: Sk[3] }); });
  c.layer(0.14, (B) => {
    K.lineShaft(B, 0, W, 34, { hangers: [60, 238, 418], drums: [[268, 16, 12], [90, 10, 8], [452, 8, 6]] });
    const l = K.lathe(B, 248, yf, { h: 50, belt: 41, seed: 7 });
    // the jib crane that swings a bell onto the table: an oak post in iron collars, the jib out over the lathe on its raking brace, the crab chain down
    K.post(B, 150, 58, 160, yf, { b: 2.3 }); for (const y of [58, yf - 8]) K.block(B, 147, y, 163, y + 4, IR, 2.2); K.beam(B, 160, 70, 262, 78, { b: 2.5, seed: 4 }); K.strut(B, 160, 138, 232, 78, 6, { b: 2.3 });
    // the crab runs under the jib on two wheels; the chain falls double to a sheave block and a great hook; the hand chain hangs in a loop beside the post
    K.block(B, 226, 78, 250, 85, IR, 2.4, { lt: 1.4 }); for (const wx of [231, 245]) K.pulley(B, wx, 78, 3, { b: 2.6 });
    K.chainV(B, 232, 85, 108); K.chainV(B, 244, 85, 108); K.block(B, 229, 107, 248, 116, IR, 2.3, { lt: 1.4 }); K.pulley(B, 238, 111, 3, { b: 2.8 });
    for (let y = 116; y < 126; y++) { B.px(237, y, at(IR, 2.4)); B.px(238, y, at(IR, 3.4)); }
    for (const [x, y, t] of [[236, 126, 2.2], [237, 126, 2.6], [238, 126, 3.4], [239, 126, 3], [235, 127, 2], [236, 127, 2.2], [239, 127, 2.6], [240, 127, 3.2], [234, 128, 2], [235, 128, 2.2], [240, 128, 2.6], [241, 128, 3.2], [234, 129, 1.8], [235, 129, 2], [240, 129, 2.4], [241, 129, 3], [235, 130, 2], [236, 130, 2.2], [239, 130, 2.6], [240, 130, 3], [236, 131, 1.8], [237, 131, 2], [238, 131, 2.2], [239, 131, 2.4], [241, 127, 3.4], [241, 126, 3.6], [240, 125, 3.4], [241, 125, 3.6]]) B.px(x, y, at(IR, t));
    K.chainV(B, 252, 85, 152, { b: 1.8 }); K.chainV(B, 256, 85, 148, { b: 2.2 }); for (let x = 252; x <= 256; x++) B.px(x, x < 254 ? 152 : 150, at(IR, 2));
    // a bell waiting on its bed of sand, mouth down, beside the lathe (an old one: furred), and the turnings
    K.sandHeap(B, 412, yf, 72, 6, { seed: 6, pow: 0.5 }); K.bell(B, 412, yf - 4, 56, { kind: 'old', seed: 11, b: 2 });
    for (let k = 0; k < 26; k++) { const x = 290 + Math.round(hash(k, 1, 4) * 40), y = yf - 1 - Math.round(hash(k, 2, 4) * 4), r = 2 + Math.round(hash(k, 3, 4) * 2); for (let a = 0; a < 10; a++) B.px(Math.round(x + Math.cos(a * 0.7) * r), Math.round(y - Math.abs(Math.sin(a * 0.7)) * r * 0.7), at(BZ, a < 4 ? 4.2 : 2.6)); } });
  floorBand(c.T, yf, H, { R: SA, b: 1.9, seed: 15 });
});

// ---- 8 the scrap yard: a high rubble-stone yard wall under the night --------------------------------------------------------------------------------------
// the wall in uncoursed rubble with long through-stones, a stepped coping, two buttresses unlike; over it the night and a cloud bank; in the yard the bell
// breaker (its drop weight hoisted over a condemned bell), the heap of broken bells, a crib of bronze pigs
const scrapYard = room(224, (c, H) => { const yf = H - 8, top = 92;
  night(c.T, 0, top + 20, { top: 3, bot: 4.4, pow: 1.2 });
  // beyond the wall, the foundry's far roofs in the night's own blue: a long roof, a louvre lantern, a stack without smoke
  { const T = c.T, m = Sk[3], r = Sk[4]; T.poly([[120, top + 20], [230, top - 6], [356, top + 20]], m); T.rect(212, top - 16, 22, 12, m); T.rect(208, top - 19, 30, 3, m); T.rect(452, top - 44, 16, 64, m); T.rect(450, top - 47, 20, 4, m);
    for (let x = 230; x < 356; x++) { const y = Math.round(top - 6 + (x - 230) * 26 / 126); T.px(x, y, r); } T.hline(208, 237, top - 19, r); T.vline(467, top - 44, top + 20, r); T.vline(469, top - 47, top - 43, r); T.hline(450, 469, top - 47, r); }
  c.layer(0.36, (B) => {
    // the coping steps down from left to right (the yard slopes)
    const cop = (x) => (x < 190 ? top : x < 352 ? top + 10 : top + 18);
    for (let x = 0; x < W; x++) for (let y = cop(x) + 6; y < yf; y++) { const sx = Math.floor(x / 7 + pn(x, y, 32, 16, 4) * 3), sy = Math.floor((y + hx(sx, 0, 3) * 6) / 6), e = hx(sx * 13 + sy, sy, 5); let t = 2.4 + (e - 0.5) * 1.2;
      const lx = (x + Math.floor(hx(sy, 1, 6) * 7)) % 9, ly = (y + Math.floor(hx(sx, 2, 7) * 6)) % 6; if (ly === 0 || lx === 0) t = 1; else if (ly === 1) t += 0.8; if (e > 0.93) t = 1.6;
      B.px(x, y, at(St, t)); }
    for (let k = 0; k < 9; k++) { const x = Math.round(hash(k, 1, 7) * 480), y = 120 + Math.round(hash(k, 2, 7) * 70); K.block(B, x, y, x + 20 + Math.round(hash(k, 3, 7) * 12), y + 6, St, 2.8, { lt: 1 }); }
    for (let x = 0; x < W; x++) { const y = cop(x); for (let yy = y; yy < y + 6; yy++) B.px(x, yy, at(St, yy === y ? 4.4 : yy === y + 5 ? 1.2 : 3)); if ((x % 23) === 0) B.px(x, y + 2, at(St, 1.4)); }
    for (const [x0, w, h] of [[150, 26, 70], [430, 18, 104]]) { for (let y = yf - h; y < yf; y++) { const q = (y - (yf - h)) / h, ww = Math.round(w * (0.55 + 0.45 * q)); K.block(B, x0, y, x0 + ww, y + 1, St, 2.6, { top: false, bot: false, left: false }); B.px(x0 + ww - 1, y, at(St, 4)); } K.block(B, x0 - 2, yf - h - 4, x0 + Math.round(w * 0.6) + 2, yf - h, St, 3.2); } });
  c.layer(0.12, (B) => {
    K.breaker(B, 94, yf, 150, { lift: 0.62, bell: 34 });
    K.scrapHeap(B, 290, yf, 150, 34, { seed: 12, bell: 26, pigs: 2 });
    K.pigCrib(B, 400, yf, 3, 4, { seed: 5, R: K.Z.ragB, b: 1.5 }); K.pigCrib(B, 466, yf, 1, 2, { seed: 9, R: K.Z.ragB, b: 1.5 }); });  // the pigs tarnished dull, never orange
  floorBand(c.T, yf, H, { R: SA, b: 1.6, seed: 19 });
});

// ---- silhouettes -----------------------------------------------------------------------------------------------------------------------------------------
// (near) the gallows frame in the yard: a long beam on three posts at unequal spacing, each post braced its own way; four bells hung from it, every one a
// different size and set at its own drop, one still in its sling of rope; a ladder up the middle post, a barrow
const silGallows = silStrip(192, (B, H) => { const yf = H - 8, by = 28;
  for (const [x, w] of [[38, 10], [214, 12], [452, 10]]) K.post(B, x, by + 8, x + w, yf, { b: 2.4 });
  K.beam(B, 22, by, 474, by + 10, { b: 2.4, seed: 5 }); K.strut(B, 48, by + 54, 90, by + 10, 6, {}); K.strut(B, 214, by + 46, 176, by + 10, 6, {}); K.strut(B, 226, by + 46, 268, by + 10, 6, {}); K.strut(B, 452, by + 60, 400, by + 10, 6, {});
  for (const [x, s] of [[38, -1], [462, 1]]) K.strut(B, x + s * 34, yf, x + (s > 0 ? 0 : 10), yf - 70, 6, {});
  for (const [x, h, drop, kind] of [[104, 34, 30, 'bronze'], [156, 22, 52, 'old'], [306, 58, 14, 'bronze']]) { const ty = by + 10 + drop; K.strap(B, x - 2, by + 10, ty + 4, { w: 4 }); K.headstock(B, x, ty, Math.round(h * 0.9), { h: 6 }); K.bell(B, x, ty + 8 + h, h, { kind, seed: x }); }
  // the one in its sling: a rope from the beam to a ring, the cradle down round its waist
  { const x = 388, h = 30, yb = by + 98; K.cord(B, x, by + 10, x, yb - h - 12, { b: 2 }); ell(B, x, yb - h - 10, 3, 3, MS); K.bell(B, x, yb, h, { kind: 'old', seed: 7 }); for (const s of [-1, 1]) { K.cord(B, x, yb - h - 8, x + s * 15, yb - 10, { b: 2 }); } }
  for (let y = by + 20; y < yf; y += 9) B.rect(206, y, 22, 3, MS); for (const x of [204, 226]) B.rect(x, by + 14, 3, yf - by - 14, MS);
  B.poly([[360, yf], [372, yf - 14], [420, yf - 14], [426, yf - 6], [418, yf]], MS); B.rect(352, yf - 22, 30, 3, MS); ell(B, 418, yf - 6, 7, 7, MS);
  silFoot(B, H, 9, { seed: 8 });
}, { pal: P.TIERS.near3 });

// (far) Velscour's bell tower far off: the castle on its crag (the Approach's design), the belfry opened in its tower, over the foundry's own back roofs
const silCastle = silStrip(256, (B, H) => { const S = new Sil(H), cx = 250, s = 0.7, yb = H - 70;
  for (let x = 0; x < W; x++) { const d = Math.abs(x - cx), top = d < 128 ? yb + Math.round(2 * pn(x, 0, 16, 1, 3)) : yb + Math.round((d - 128) * 0.5 + 10 * pn(x, 0, 32, 1, 4)); for (let y = top; y < H; y++) S.set(x, y, 1); }
  castleSil(S, cx, yb, s, { v: 1, vb: 2 });
  // the design's belfry is placed in unscaled numbers: taken out of the sky and opened in its tower at the same proportion (the Menagerie does the same)
  for (const p of castleParts(s)) if (p.bel) { const bx = cx + p.x, x0 = Math.round(bx - p.w / 2), yt = Math.round(yb - p.h), bw = Math.round(p.w * 0.5); S.rect(x0 - 2, yb - p.bel[0] - p.bel[1] - bw - 2, x0 + p.w + 2, yt - p.ch - 6 * s - 1, 0);
    const bby = Math.round(yb - p.bel[0] * s), bh = Math.round(p.bel[1] * s), bl = Math.round(bh * 0.55); S.rect(bx - bw / 2, bby - bh, bx + bw / 2, bby, 0); S.ell(bx, bby - bh, bw / 2, bw / 2, 0); S.rect(bx - bw / 2, bby - bh + 1, bx + bw / 2, bby - bh + 1 + Math.round(2 * s), 1);
    S.poly([[bx - bl * 0.45, bby - bh + 3 * s + bl], [bx - bl * 0.25, bby - bh + 3 * s], [bx + bl * 0.25, bby - bh + 3 * s], [bx + bl * 0.45, bby - bh + 3 * s + bl]], 1); }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const v = S.get(x, y); if (v === 1) B.px(x, y, MS); else if (v === 2) B.px(x, y, LIT); }
  // the foundry's own back roofs along the foot: a long ridge, a louvre lantern, the stub of a stack (no smoke this far)
  B.rect(0, H - 22, W, 22, MS); B.poly([[300, H - 22], [380, H - 38], [470, H - 22]], MS); B.rect(368, H - 46, 18, 9, MS); B.rect(364, H - 48, 26, 3, MS); B.rect(40, H - 58, 14, 40, MS); B.rect(38, H - 61, 18, 4, MS);
}, { pal: P.TIERS.castle, thicken: false, rim2: true, face: 8 });

export const ITEMS = [
  { k: 'par_pattern_shop', title: "The pattern shop: upright oak boarding on battens, a high propped shutter, the rack of small patterns, a great wooden bell pattern on its stool, two strickle boards on pegs, the bench and shavings", paint: patternShop },
  { k: 'par_tuning_shed', title: 'The tuning shed: oak framing in unequal bays with wattle panels and patches of daub, the line shaft, the tuning lathe with a bell clamped mouth up, a furred bell waiting on sand, the jib crane that lifts bells onto it', paint: tuningShed },
  { k: 'par_scrap_yard', title: 'The scrap yard: a rubble yard wall stepping down under the night, two unlike buttresses, the bell breaker over a condemned bell, the heap of broken bells, cribs of bronze pigs', paint: scrapYard },
  { k: 'par_sil_bell_gallows', title: 'Silhouette (near): bells of four sizes hung at their own drops from a long gallows beam on three braced posts, one in a rope sling, a ladder, a barrow', paint: silGallows },
  { k: 'par_sil_castle', title: "Silhouette (far): Castle Velscour on its crag with its bell tower open, over the foundry's back roofs (the Approach's castle)", paint: silCastle },
];
