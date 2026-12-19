// Bellmourn ledges, part D: ten hung from the vault (the room draws the hangers up from the fittings at each end). `chain: true` says
// a ledge hangs; `hang` says on what, and the bake writes each kind's 4 x 16 stacking tile to hangers/<hang>.png:
//   chain (3, wrought-iron links: market awning, cargo deck, tackle block) | rod (4, iron tie-rods through a washer and nut: scaffold,
//   basket plank, fascia board, ringers' loft) | rope (3, taut hemp lashed to the deck: hay hoist, painter's cradle, sack sling).
// The keys keep their old `chain_` names (other code refers to them).
//  chain_market_awning | chain_cargo_deck | chain_basket_plank | chain_hay_hoist_deck | chain_scaffold_slung | chain_fascia_board | chain_painter_cradle | chain_sack_sling | chain_ringers_loft | chain_tackle_block
import { Img } from '../px.mjs';
import { mk, slab, fillR, rc, idx, hash, planks, post, nail, strap, cloth, rope, eyes, WD, BK, IR, HA, ST, DP, EA, GR, LF, CP, GL, BZ, WX, OLW } from './_plats_kit.mjs';
const OL = OLW;
const deck = (img, n, rows = [3.8, 3.4, 3, 2.2]) => slab(img, n, rows, WD, (x, y) => (x % 16 === 15 && y > 0 && y < rows.length - 1 ? -1.2 : 0));
const eyesBar = (img, W) => { for (const x of [2, W - 6]) { rc(img, x, 1, 4, 2, IR[3]); img.px(x, 1, IR[5]); img.px(x + 1, 1, IR[5]); rc(img, x + 1, 3, 2, 5, (i, j) => IR[i ? 2 : 4]); rc(img, x, 7, 4, 1, IR[2]); img.px(x, 7, IR[4]); } };   // a tie-rod's washer plate and nut over the deck, the rod down through it, a nut under
const eyesRope = (img, W) => { for (const x of [2, W - 6]) for (let y = 1; y < 8; y++) for (let i = 0; i < 4; i++) img.px(x + i, y, idx(WX, (y + i) % 2 ? 0 : 1)); };
const C = (k, t, h, fn, hang = 'chain') => mk(k, t, h, OL, fn, { chain: true, hang });
// the hangers, 4 x 16 tiles that stack upward from the fittings (moonlight from the left: the lit side on the left)
const hChain = () => { const img = new Img(4, 16), R = IR; for (let y = 0; y < 16; y += 8) { img.px(1, y, R[5]); img.px(2, y, R[4]); img.px(0, y + 1, R[5]); img.px(3, y + 1, R[2]); img.px(0, y + 2, R[4]); img.px(3, y + 2, R[2]); img.px(0, y + 3, R[4]); img.px(3, y + 3, R[1]); img.px(1, y + 4, R[3]); img.px(2, y + 4, R[2]); for (let j = 4; j < 8; j++) { img.px(1, y + j, R[4]); img.px(2, y + j, R[j === 4 ? 2 : 1]); } } return img; };
const hRod = () => { const img = new Img(4, 16); for (let y = 0; y < 16; y++) { img.px(1, y, IR[4]); img.px(2, y, IR[2]); } return img; };
const hRope = () => { const img = new Img(4, 16); for (let y = 0; y < 16; y++) { const tw = ((y >> 1) % 2) === 1; img.px(1, y, tw ? WX[1] : WX[0]); img.px(2, y, tw ? WX[0] : WD[4]); } return img; };
export const HANGERS = { chain: hChain, rod: hRod, rope: hRope };

export function partD() {
  const K = [];
  // 31. a market awning hung from the vault of the hall: an oak board to walk on, a blue-and-cream valance scalloped under it
  K.push(C('chain_market_awning', 'Chain-hung awning board, blue and cream valance', 24, (img, n, W, T) => {
    deck(img, n); cloth(img, 0, W, 4, 17, HA, 6.4, GL, 1.6, 4, 8);
    for (let x = 0; x < W; x++) { const u = ((x % 8) - 3.5) / 4, d = Math.round(Math.sqrt(Math.max(0, 1 - u * u)) * 3), band = Math.floor(x / 4) % 2; for (let k = 0; k < d; k++) img.px(x, 17 + k, band ? idx(GL, 1.4 - k * 0.3) : idx(HA, 5.6 - k * 0.5)); }
    for (let x = 0; x < W; x++) img.px(x, 4, WD[1]); eyes(img, W, 1);
  }));
  // 32. a cargo deck: planks lashed on two bearers, iron corner straps, a rope net hanging under the bearers to keep the load from slipping
  K.push(C('chain_cargo_deck', 'Chain-hung cargo deck with a rope net', 18, (img, n, W, T) => {
    deck(img, n, [3.8, 3.2, 2.8]); fillR(img, 0, W, 3, [2.2, 1.6], WD);
    T((x0) => { for (const [cx, cy] of [[x0 + 3, 5], [x0 + 11, 5]]) { rc(img, cx - 1, 4, 3, 2, (i, j) => IR[j === 0 ? 4 : 2]); // an iron D-ring set in the bearer, a rope loop hanging from it
        for (let a = 0; a < 12; a++) { const t = Math.PI * (a / 11); const px = cx + Math.round(Math.cos(t) * 3), py = 6 + Math.round(Math.sin(t) * 6); img.px(px, py, idx(WX, a % 2)); img.px(px + (Math.cos(t) > 0 ? 1 : -1), py, idx(WX, 0)); } } });
    eyes(img, W, 1); T((x0) => { strap(img, x0 + 7, 0, 5, 2); });
  }));
  // 33. a plank with wicker baskets hung from it by loops of cord, each basket plaited in diagonals with a few trailing herbs
  K.push(C('chain_basket_plank', 'Rod-hung plank with hanging baskets', 30, (img, n, W, T) => {
    deck(img, n, [3.8, 3.4, 2.8, 1.6]);
    T((x0, role, t) => { for (const cx of [x0 + 4, x0 + 11]) for (let y = 4; y < 9; y++) img.px(cx, y, idx(WX, (y % 2) ? 0 : 1)); if (role === 'c' || role === 's' || role === 'm' || role === 'w' || role === 'e') { const bx = x0 + 2, by = 9; for (let j = 0; j < 12; j++) for (let i = 0; i < 12; i++) { const u = (i - 5.5) / 6, v = j / 11, w = Math.sqrt(Math.max(0, 1 - u * u * (1 - v * 0.2))); if (Math.abs(u) > 0.98 - v * 0.38 + (j < 2 ? 0.2 : 0)) continue; const diag = ((i + j) % 4 < 2); img.px(bx + i, by + j, idx(WD, 3 + (diag ? 0.6 : -0.5) + (i > 8 ? 0.7 : i < 3 ? -0.8 : 0) - (j === 11 ? 1 : 0) + (j < 2 ? 0.5 : 0))); }
        for (let k = 0; k < 4; k++) { img.px(bx + 2 + k * 2, by - 1 - (k % 2), idx(LF, 3)); img.px(bx + 3 + k * 2, by - 1 - (k % 2), idx(GR, 3)); } } });
    eyesBar(img, W);
  }, 'rod'));
  // 34. a hay-loft hoist deck: planks with an end board, loose straw hanging over the edge, a rope sling at each corner that meets the chain
  K.push(C('chain_hay_hoist_deck', 'Rope-hung hay hoist deck with straw', 24, (img, n, W, T) => {
    deck(img, n, [3.8, 3.4, 2.8, 2]);
    T((x0, role, t) => { for (let y = 3; y < 21; y++) { const v = (y - 3) / 17, hw = 7 * Math.sqrt(Math.max(0, 1 - Math.max(0, (v - 0.35) / 0.65) ** 2)); for (let i = 0; i < 16; i++) { const u = Math.abs(i - 7.5); if (u > hw + 0.4) continue; const g = hash((i >> 1) + t * 3, y >> 1, 4); img.px(x0 + i, y, idx(WD, 3.8 + (g < 0.3 ? -0.8 : g > 0.75 ? 0.7 : 0) + (i > 10 ? 0.6 : i < 4 ? -0.7 : 0) - (y > 17 ? 0.9 : 0))); } }
      for (const y of [8, 15]) for (let i = 1; i < 15; i++) { const v = (y - 3) / 17, hw = 7 * Math.sqrt(Math.max(0, 1 - Math.max(0, (v - 0.35) / 0.65) ** 2)); if (Math.abs(i - 7.5) <= hw) img.px(x0 + i, y, idx(WX, i % 2 ? 0 : 1)); } });
    eyesRope(img, W);
  }, 'rope'));
  // 35. a scaffold board slung from the vault: a board 3 thick on a round ledger pole, rope lashings in X's at each tile, the pole's end sawn square
  K.push(C('chain_scaffold_slung', 'Rod-slung scaffold board on a lashed pole', 18, (img, n, W, T) => {
    deck(img, n, [3.8, 3.4, 2.8]);
    for (let j = 0; j < 7; j++) for (let x = 0; x < W; x++) { const f = j / 6, t = f < 0.2 ? 2.4 : f < 0.5 ? 3.6 : f < 0.75 ? 2.6 : 1.4; img.px(x, 4 + j, idx(WD, t + (hash(x >> 3, j, 5) < 0.14 ? -0.5 : 0))); }
    T((x0) => { for (let k = 0; k < 7; k++) { img.px(x0 + 5 + (k >> 1), 3 + k, idx(WX, 0)); img.px(x0 + 10 - (k >> 1), 3 + k, idx(WX, 1)); } });
    eyesBar(img, W); for (let x = 0; x < W; x++) img.px(x, 11, WD[0]);
  }, 'rod'));
  // 36. a fascia board hung under the deck: dark green, lettered in cream blocks (the strokes of words you cannot quite read), edged with a bead
  K.push(C('chain_fascia_board', 'Rod-hung deck with a lettered fascia', 24, (img, n, W, T) => {
    deck(img, n, [3.8, 3.4, 2.8, 2]);
    rc(img, 0, 4, W, 16, (i, j) => idx(GR, 2.4 + (j === 0 ? 0.8 : j === 15 ? -1.4 : 0)));
    T((x0, role, t) => { const r = (k) => hash(t, k, 31); let x = x0 + 2; for (let l = 0; l < 3; l++) { const w = 2 + Math.floor(r(l) * 3); rc(img, x, 8, w, 8, (i, j) => idx(HA, 6.4 - (i === w - 1 ? 0 : 0.4))); if (r(l + 5) < 0.5) rc(img, x + 1, 10, Math.max(1, w - 2), 2, idx(GR, 2.4)); x += w + 2; if (x > x0 + 12) break; } });
    for (let x = 0; x < W; x++) { img.px(x, 4, idx(WD, 3.4)); img.px(x, 19, idx(WD, 1.6)); }
    eyesBar(img, W);
  }, 'rod'));
  // 37. a painters' cradle: a plank in rope stirrups, a pail of whitewash standing on it (its rim is under the board's lip: the pail hangs from a hook), brush marks, drips
  K.push(C('chain_painter_cradle', 'Rope-hung painter\'s cradle with a lime pail', 28, (img, n, W, T) => {
    deck(img, n, [3.8, 3.4, 2.8]);
    for (const x of [3, W - 5]) for (let y = 3; y < 14; y++) { img.px(x, y, idx(WX, y % 2 ? 0 : 1)); img.px(x + 1, y, idx(WX, 0)); }
    for (const x of [3, W - 5]) rc(img, x - 1, 12, 5, 3, (i, j) => idx(WD, j === 0 ? 3 : 1.4));
    T((x0, role) => { if (role === 'c' || role === 's') { const px = x0 + 3; img.px(px + 3, 3, IR[3]); for (let y = 3; y < 6; y++) img.px(px + 4, y, IR[3]); // the pail's bail from a hook
        rc(img, px, 7, 9, 3, (i, j) => idx(HA, j === 0 ? 7 : 5.8 - (i > 6 ? 0 : 0.3))); rc(img, px, 10, 9, 8, (i, j) => idx(WD, 2.8 + (i > 6 ? 1 : i < 2 ? -1 : 0) - (j === 7 ? 1 : 0))); for (const y of [11, 16]) rc(img, px, y, 9, 1, (i) => IR[i > 6 ? 4 : 2]); for (let k = 0; k < 6; k++) img.px(px + 6, 18 + k, idx(HA, k < 4 ? 6 : 5)); } });
    eyesRope(img, W);
  }, 'rope'));
  // 38. a sack sling: a rope net slung under a deck, bellied by sacks, the lumps of three sacks showing through it, the net knotted to the chain eyes
  K.push(C('chain_sack_sling', 'Rope-hung deck over a rope-slung load of sacks', 30, (img, n, W, T) => {
    deck(img, n, [3.8, 3.4, 2.8]);
    for (let y = 3; y < 28; y++) for (let x = 0; x < W; x++) { const sx = x % 16, v = (y - 14) / 13, hw = y < 14 ? 8 : 8 * Math.sqrt(Math.max(0, 1 - v * v)); if (Math.abs(sx - 7.5) > hw - 0.2) continue; img.px(x, y, idx(WX, 0 + (sx > 11 ? 0.9 : sx < 3 ? -0.6 : 0) + (y < 6 ? 0.8 : y > 23 ? -0.8 : 0) + (hash(x >> 2, y >> 2, 6) < 0.15 ? -0.5 : 0))); if ((x + y) % 5 === 0 || (x - y + 100) % 5 === 0) img.px(x, y, idx(WD, 1.6)); }
    T((x0) => { for (let y = 8; y < 18; y++) img.px(x0 + 7, y, WD[1]); });
    eyesRope(img, W);
  }, 'rope'));
  // 39. the ringers' loft: a little oak gallery hung in the tower, a panelled front with moulded rails, the bell ropes coming down through the floor, each with a blue-and-cream sally
  K.push(C('chain_ringers_loft', 'Rod-hung ringers\' gallery, panelled front and ropes', 36, (img, n, W, T) => {
    deck(img, n, [3.8, 3.4, 2.8, 2.2]);
    fillR(img, 0, W, 4, [4, 2.6, 1.6], WD); for (let y = 7; y < 28; y++) for (let x = 0; x < W; x++) img.px(x, y, idx(WD, 2.4 + (hash(x >> 3, y >> 3, 3) < 0.15 ? -0.5 : 0)));
    T((x0) => { for (const [px, pw] of [[1, 6], [9, 6]]) { rc(img, x0 + px, 9, pw, 15, (i, j) => idx(WD, (i === 0 || j === 0) ? 1 : (i === pw - 1 || j === 14) ? 3.8 : 2.2)); rc(img, x0 + px + 1, 10, pw - 2, 13, (i, j) => idx(WD, 2 + (i === pw - 3 ? 0.4 : 0))); } });
    fillR(img, 0, W, 24, [3.6, 2.4, 1.6, 1], WD);
    T((x0, role) => { if (role === 'c' || role === 's') { for (let y = 28; y < 36; y++) { img.px(x0 + 7, y, idx(WX, y % 2 ? 0 : 1)); img.px(x0 + 8, y, idx(WX, 0)); } for (let j = 0; j < 4; j++) for (let i = 0; i < 5; i++) img.px(x0 + 6 + i - 0, 30 + j, idx(j % 2 ? GL : HA, j % 2 ? 1.6 : 6)); } });
    eyesBar(img, W);
  }, 'rod'));
  // 40. a tackle deck: a board slung on chains with a wooden pulley block hung beneath it, its iron sheave and strap showing, the fall of rope running through
  K.push(C('chain_tackle_block', 'Chain-hung deck with a pulley block', 26, (img, n, W, T) => {
    deck(img, n, [3.8, 3.4, 2.8, 2]);
    T((x0, role) => { if (role === 'c' || role === 's' || role === 'm') { rc(img, x0 + 7, 4, 2, 4, IR[3]); rc(img, x0 + 4, 8, 8, 14, (i, j) => idx(WD, 3 + (i > 5 ? 1 : i < 2 ? -1 : 0) - (j > 11 ? 1 : 0) + (j < 2 ? 0.5 : 0)));
        for (let a = 0; a < 20; a++) { const t = (a / 20) * 6.2832; img.px(x0 + 8 + Math.round(Math.cos(t) * 2.6), 15 + Math.round(Math.sin(t) * 2.6), IR[a < 8 ? 5 : 3]); } img.px(x0 + 8, 15, IR[1]); rc(img, x0 + 3, 12, 1, 4, IR[3]); rc(img, x0 + 12, 12, 1, 4, IR[4]); for (let y = 22; y < 26; y++) { img.px(x0 + 5, y, idx(WX, y % 2 ? 0 : 1)); img.px(x0 + 11, y, idx(WX, y % 2 ? 1 : 0)); } } });
    eyes(img, W, 1);
  }));
  return K;
}
