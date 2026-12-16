// Castle Approach ledges, part B (held up): app_cyclopean_stepout | app_milestone_kerb | app_pavise_deck | app_arch_crown | app_thorn_rock_ledge
import { kind, oak, butt, jnet, face, seg, rh, bolt, hornsAt, wetTop, BAS, CYC, OAK, IR, RED, RIME, THORN, TURF } from './_plats_kit.mjs';

// a piecewise-linear profile [[x, y], ...] read at x (tile-local)
const prof = (P, x) => { for (let k = 0; k + 1 < P.length; k++) { const [ax, ay] = P[k], [bx, by] = P[k + 1]; if (x >= ax && x <= bx) return ay + (by - ay) * (bx === ax ? 0 : (x - ax) / (bx - ax)); } return P[P.length - 1][1]; };
// 3 x 5 roman numerals, incised
const GLYPH = { X: ['X.X', 'X.X', '.X.', 'X.X', 'X.X'], I: ['X', 'X', 'X', 'X', 'X'], V: ['X.X', 'X.X', 'X.X', 'X.X', '.X.'] };

export const ITEMS = [
  // 6. blocks of the cyclopean revetment built out as a step: great polygons fitted without mortar (two wandering bed joints, slanting
  // heads meeting them at their kinks), the dressed top lit, the lowest stones ending on a nearly level bed
  kind('app_cyclopean_stepout', 'Cyclopean block step-out', 38, (T, n, W, each) => {
    const NET = {
      m: [[[-1, 13], [4, 13], [8, 9], [13, 14], [17, 13]], [[-1, 26], [3, 26], [6, 29], [11, 24], [17, 26]], [[8, 9], [10, 1]], [[13, 14], [11, 24]], [[6, 29], [8, 37]]],
      a: [[[-1, 13], [3, 13], [9, 16], [17, 13]], [[-1, 26], [5, 23], [12, 27], [17, 26]], [[6, 1], [4, 8], [3, 13]], [[9, 16], [5, 23]], [[12, 27], [10, 37]]],
      c: [[[-1, 13], [5, 11], [11, 11], [17, 13]], [[-1, 26], [4, 26], [8, 30], [13, 25], [17, 26]], [[5, 11], [7, 1]], [[11, 11], [13, 25]], [[8, 30], [6, 37]]],
      w: [[[-1, 13], [6, 15], [17, 13]], [[-1, 26], [5, 26], [9, 22], [17, 26]], [[6, 15], [9, 22]], [[11, 1], [12, 13]]],
      e: [[[-1, 13], [4, 13], [10, 10], [17, 13]], [[-1, 26], [7, 28], [17, 26]], [[10, 10], [8, 1]], [[4, 13], [7, 28]]],
      s: [[[-1, 13], [8, 15], [17, 13]], [[-1, 26], [8, 24], [17, 26]], [[8, 15], [6, 24]]],
    };
    const FOOT = { m: [[0, 37], [5, 37], [9, 35], [16, 37]], a: [[0, 37], [8, 37], [12, 36], [16, 37]], c: [[0, 37], [4, 36], [10, 36], [16, 37]], w: [[0, 30], [4, 34], [9, 37], [16, 37]], e: [[0, 37], [7, 37], [12, 34], [16, 30]], s: [[0, 33], [4, 37], [12, 37], [16, 33]] };
    const END = { w: (y) => (y < 14 ? 0 : y < 27 ? 1 + ((y - 14) >> 2) : 4 + ((y - 27) >> 1)), e: (y) => (y < 14 ? 0 : y < 27 ? 1 + ((y - 14) >> 2) : 4 + ((y - 27) >> 1)) };
    each((x0, role) => {
      const clip = (i, y) => { if (y > prof(FOOT[role], i)) return false; const ew = role === 's' ? (y) => END.w(y) >> 1 : END.w; if ((role === 'w' || role === 's') && i < ew(y)) return false; if ((role === 'e' || role === 's') && 15 - i < ew(y)) return false; return true; };
      jnet(T, x0, 2, 38, NET[role], (x, y, d, nx, ny) => face(CYC, { jt: 1.3, lit: 1.2, sh: 1.0, base: 4.2, f: (xx, yy) => (yy > 26 ? -0.4 : yy > 13 ? -0.15 : 0.1) })(x, y, {}, d, nx, ny, false), clip);
      for (let i = 0; i < 16; i++) { const x = x0 + i; T.set(x, 0, CYC, 7.0); T.set(x, 1, CYC, 5.6); if (T.has(x, 2)) T.add(x, 2, -0.6);
        let fy = 37; while (fy > 2 && !T.has(x, fy)) fy--; T.add(x, fy, -1.0); }
    });
    for (let y = 2; y < 38; y++) { if (T.has(0, y)) T.add(0, y, -0.5); if (T.has(W - 1, y)) T.add(W - 1, y, 0.5); }
  }),

  // 7. the road's kerb on the switchback wall: long dressed kerbstones, a fascia course of warm ashlar, and in the middle a gabled
  // basalt milestone let into the wall with its worn numerals; a plain chamfered plinth course under it, straight along the bottom
  kind('app_milestone_kerb', 'Kerbed wall top with a milestone', 28, (T, n, W, each) => {
    const KJ = { m: 6, a: 13, w: 10, e: 4 };
    each((x0, role) => { const FJ = { m: 5, a: 11, w: 9, e: 7 }[role] ?? -9;
      for (let i = 0; i < 16; i++) { const x = x0 + i;
        [7.0, 5.6, 5.2, 5.0, 4.6, 2.8].forEach((v, j) => T.set(x, j, BAS, j > 0 && KJ[role] === i ? 1.4 : v + (j > 0 && KJ[role] === i + 1 ? 0.7 : 0)));
        T.set(x, 6, BAS, 1.2);
        for (let j = 0; j < 14; j++) { const fj = i === FJ; T.set(x, 7 + j, CYC, fj && j > 0 ? 1.5 : 4.2 + (j === 0 ? 1.0 : 0) + (i === FJ - 1 ? 0.6 : 0) - (j === 13 ? 1.2 : 0) + (j > 3 && j < 10 && (i === 3 || i === 12) && rh(role, i, 9) < 0.4 ? -0.5 : 0)); }
        T.set(x, 21, CYC, 1.3);
        [5.6, 4.8, 4.4, 4.2, 3.6, 2.2].forEach((v, j) => T.set(x, 22 + j, BAS, v + (i % 16 === 11 && j > 0 ? -2.8 : 0) + (i % 16 === 10 && j > 0 ? 0.6 : 0)));
      }
      // rain has run down the fascia from the kerb joints: soft dark streaks, fading
      for (const [sx, len] of [[KJ[role] ?? -9, 9], [3 + Math.floor(rh(role, 1, 10) * 3), 6]]) if (sx > 1 && sx < 13 && Math.abs(sx - FJ) > 1) for (let j = 0; j < len; j++) { T.add(x0 + sx, 8 + j, j < len - 3 ? -0.6 : -0.3); if (j < len - 4) T.add(x0 + sx + 1, 8 + j, -0.3); }
      if (role === 'c' || role === 's') {   // the milestone: a gabled head over a squared shaft, a lit east edge and slope, XII cut and worn
        for (let j = 0; j < 14; j++) { const half = j < 5 ? 1 + j : 6, a = 8 - half, b = 8 + half, slope = j < 5; for (let i = a; i < b; i++) {   // a true gable, 45 degrees
          const edgeR = i === b - 1, edgeL = i === a;
          T.set(x0 + i, 7 + j, BAS, 4.4 + (edgeR ? (slope ? 1.8 : 1.2) : 0) - (edgeL ? 1.0 : 0) + (j === 13 ? -1.2 : 0) + (slope && !edgeL && !edgeR ? 0.4 : 0)); } }
        let gx = x0 + 4; for (const ch of 'XII') { GLYPH[ch].forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] === 'X' && !(ch === 'X' && j === 4 && i === 0)) { T.set(gx + i, 13 + j, BAS, 1.6); } }); gx += GLYPH[ch][0].length + 1; }
        for (let i = 4; i < 12; i++) T.set(x0 + i, 19, BAS, 3.2);   // the cut rule under the figures
      }
    });
    for (let y = 1; y < 28; y++) { if (T.has(0, y)) T.add(0, y, -0.7); if (T.has(W - 1, y)) T.add(W - 1, y, 0.6); }
  }),

  // 8. a gallery deck with the garrison's pavises hung under it: the deck's joists come out of the wall through its band (squared sawn
  // ends, an iron strap round the band every 32 px); each pavise hangs on an iron strap clear of the deck, a tall shield with rounded
  // shoulders, a ridge down the middle lit on its right, red and blackened by turns, the flame horns on the middle one; flat bottoms
  kind('app_pavise_deck', 'Gallery deck hung with red and black pavises', 48, (T, n, W, each) => {
    wetTop(T, W);
    each((x0, role) => {
      for (let i = 0; i < 16; i++) for (let j = 0; j < 5; j++) { const u = i & 7, inJ = u >= 2 && u <= 6, q = rh(role, i >> 3, 15);
        T.set(x0 + i, 3 + j, OAK, !inJ ? 0.7 + (j === 0 ? 0.4 : 0) : 2.8 + (q - 0.5) * 0.6 + (j === 0 ? 0.9 : 0) + (u === 6 ? 0.6 : u === 2 ? -0.5 : 0) - (j === 4 ? 0.8 : 0)); }
      if (role === 'm' || role === 'w' || role === 'e' || role === 's') { const sx = x0 + (role === 'w' ? 12 : role === 'e' ? 1 : 7);   // the strap round the band
        T.rect(sx, 2, 2, 7, IR, (i, j) => 1.8 + (i ? 1.0 : 0) + (j === 0 ? 0.8 : 0) - (j === 6 ? 0.6 : 0)); bolt(T, sx, 5); }
      const red = role === 'm' || role === 'c' || role === 's' || role === 'e', R = red ? RED : BAS, base = red ? 3.4 : 2.4, TOP = 10;
      for (let i = 1; i < 15; i++) for (let y = TOP; y < 48; y++) { const top = y - TOP;
        if (top === 0 && (i < 3 || i > 12) || top === 1 && (i < 2 || i > 13)) continue;   // the rounded shoulders
        let v; if (i === 1 || top === 1 && i === 2) v = 1.6; else if (i === 14 || top === 1 && i === 13) v = 2.8;   // the iron-shod edges
        else { v = base + (i <= 6 ? -0.3 : 0) + (i === 7 ? -0.9 : 0) + (i === 8 ? 1.3 : 0) + (i >= 9 ? 0.3 : 0); if (top === 0) v = base + 1.4; if (y === 47) v = base - 1.4; if (y === 46) v -= 0.5; }
        T.set(x0 + i, y, i === 1 || i === 14 || (top === 1 && (i === 2 || i === 13)) ? IR : R, v); }
      if (red && (role === 'c' || role === 's')) hornsAt(T, x0 + 8, 17, 'm', (x, y, lit) => [BAS, lit ? 2.6 : 1.2]);
      if (!red) for (let y = TOP + 3; y < 45; y++) { T.set(x0 + 7, y, RED, 2.4); T.set(x0 + 8, y, RED, 3.8); }   // a red pale down the ridge of the black ones
      if (rh(role, 1, 13) < 0.5) for (let j = 0; j < 3; j++) for (let i = 0; i < 4 - j; i++) T.set(x0 + 3 + j + i, 41 + j, R, (red ? 2.2 : 1.6) + (j === 0 ? 0.6 : 0));   // scuffed where it stood on the ground
      T.rect(x0 + 7, 8, 2, 4, IR, (i, j) => 1.6 + (i ? 1.2 : 0) + (j === 0 ? 0.6 : 0));   // the strap it hangs by
    });
  }),

  // 9. the crown of a relieving arch: a coping course, a band of small coursed rubble, and the ring of voussoirs; flat (a jack arch) along
  // the run and turning down at both ends to an impost band on a corbel stepping into the wall; its underside is the open intrados
  kind('app_arch_crown', 'Relieving arch crown with its haunches', 44, (T, n, W, each) => {
    const CY = 43, RXI = 12, RYI = 22, RXE = 24, RYE = 33;
    // side: -1 the arch opens to the right of the tile's left line (a west haunch), +1 to the left of its right line (an east haunch)
    const haunch = (x0, side) => { for (let i = 0; i < 16; i++) for (let y = 4; y < 44; y++) {
      const dx = side < 0 ? 16 - (i + 0.5) : i + 0.5, dy = CY + 0.5 - (y + 0.5), qi = (dx / RXI) ** 2 + (dy / RYI) ** 2, qe = (dx / RXE) ** 2 + (dy / RYE) ** 2;
      if (qi < 1 && dy >= 0) { T.clear(x0 + i, y); continue; }
      if (qe <= 1) { const phi = Math.atan2(dy / ((RYI + RYE) / 2), dx / ((RXI + RXE) / 2)), k = phi / (Math.PI / 2) * 7, fk = k - Math.floor(k), r = Math.sqrt(qi);
        const joint = fk < 0.07 || fk > 0.93, lit = side < 0 ? fk > 0.8 : fk < 0.2;
        T.set(x0 + i, y, CYC, joint ? 1.4 : qe > 0.9 ? 2.0 : 4.4 + (lit ? 0.8 : 0) + (r < 1.07 ? -1.0 : 0) + (qe > 0.8 ? 0.6 : 0));
      } else rubble(x0 + i, y); } };
    const rubble = (x, y) => { const c = Math.floor((y - 4) / 4), j = (y - 4) % 4, xl = (x & 15), hj = [3, 11, 7, 14, 5, 10, 2, 12, 8, 4][c % 10];
      T.set(x, y, BAS, j === 3 ? 1.6 : xl === hj ? 1.6 : 3.6 + (j === 0 ? 0.9 : 0) + (xl === hj - 1 ? 0.6 : 0) + (c % 2 ? -0.3 : 0)); };
    each((x0, role) => {
      for (let i = 0; i < 16; i++) { const x = x0 + i; [7.0, 5.8, 5.2, 2.6].forEach((v, j) => T.set(x, j, BAS, v)); for (let y = 4; y < 10; y++) rubble(x, y);
        if (role === 'w' || role === 'e' || role === 's') continue;
        const vj = i % 8 === 0, key = role === 'c' && i >= 6 && i <= 10;
        for (let y = 10; y < 22; y++) T.set(x, y, CYC, y === 10 ? 2.0 : vj && !key ? 1.4 : 4.4 + (y === 11 ? 0.8 : 0) + (i % 8 === 7 ? 0.8 : 0) + (i % 8 === 1 ? -0.5 : 0) + (y === 21 ? -1.0 : 0)); }
      if (role === 'c') for (let y = 8; y < 23; y++) for (let i = 6; i <= 10; i++) T.set(x0 + i, y, CYC, i === 6 || i === 10 ? (y < 10 ? 1.6 : 1.4) : 5.0 + (i === 9 ? 0.8 : 0) + (y === 8 ? 1.0 : 0) - (y === 22 ? 1.2 : 0));   // the keystone
      if (role === 'w') haunch(x0, -1); if (role === 'e') haunch(x0, 1);
      if (role === 'w' || role === 'e') {   // the leg springs from an impost band, carried on a corbel stepping back into the wall
        const X = (i) => (role === 'w' ? x0 + i : x0 + 15 - i), out = role === 'w' ? 1 : -1;
        for (let y = 30; y < 44; y++) for (let i = 0; i < 16; i++) T.clear(X(i), y);
        for (let y = 30; y < 33; y++) for (let i = 0; i < 8; i++) T.set(X(i), y, CYC, [5.4, 4.4, 2.4][y - 30] + (i === 7 ? (out > 0 ? 0.6 : -0.6) : 0));
        [[33, 4, 6], [37, 4, 5], [41, 3, 4]].forEach(([y0, hh, w]) => { for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) T.set(X(i), y0 + j, CYC, 4.2 + (j === 0 ? 1.0 : 0) - (j === hh - 1 ? 1.2 : 0) + (i === w - 1 ? (out > 0 ? 0.8 : -0.8) : 0)); });
      }
      if (role === 's') { for (let i = 0; i < 16; i++) for (let y = 4; y < 44; y++) rubble(x0 + i, y);
        for (let y = 30; y < 33; y++) for (let i = 0; i < 16; i++) T.set(x0 + i, y, CYC, [5.4, 4.4, 2.4][y - 30] + (i === 15 ? 0.6 : 0));   // an impost band
        for (let y = 33; y < 44; y++) for (let i = 2; i < 14; i++) T.set(x0 + i, y, CYC, 4.2 + (i === 13 ? 0.8 : i === 2 ? -0.8 : 0) + ((y - 33) % 4 === 3 ? -2.6 : 0));
        for (let y = 33; y < 44; y++) for (const i of [0, 1, 14, 15]) T.clear(x0 + i, y); }
    });
  }),

  // 10. a shelf of the crag: basalt bedded in two layers with a few planar facets, gripped by the roots of a black thorn that grows out of
  // the rock face: one root runs the length of it, a side root dives into a crack; the thorns stand up off the roots, never down; the
  // rock's foot is flat
  kind('app_thorn_rock_ledge', 'Basalt ledge gripped by thorn roots', 27, (T, n, W, each) => {
    const FOOT = { m: [[0, 25], [5, 26], [11, 26], [16, 25]], a: [[0, 25], [8, 26], [16, 25]], c: [[0, 25], [6, 26], [10, 26], [16, 25]], w: [[0, 19], [3, 23], [7, 25], [16, 25]], e: [[0, 25], [9, 25], [13, 23], [16, 19]], s: [[0, 20], [4, 24], [12, 24], [16, 20]] };
    const CRACK = { m: [[[9, 3], [8, 9], [10, 13]], [[5, 17], [3, 24]]], a: [[[5, 2], [6, 10]], [[12, 14], [11, 22]]], c: [[[11, 3], [9, 10]], [[6, 15], [7, 23]]], w: [[[10, 3], [9, 11]]], e: [[[6, 4], [7, 12]], [[10, 15], [12, 22]]], s: [[[8, 3], [9, 12]]] };
    const ROOT = { m: [[0, 16], [4, 15], [8, 18], [12, 15], [16, 16]], a: [[0, 16], [6, 13], [11, 14], [16, 16]], c: [[0, 16], [5, 18], [10, 19], [16, 16]], w: [[0, 13], [5, 12], [10, 15], [16, 16]], e: [[0, 16], [6, 17], [11, 14], [16, 12]], s: [[0, 12], [6, 15], [10, 14], [16, 12]] };
    each((x0, role) => {
      const tp = role === 's' ? 0.2 : 0.4, end = (i, y) => (role === 'w' || role === 's') && i < Math.max(0, (y - 14) * tp) || (role === 'e' || role === 's') && 15 - i < Math.max(0, (y - 14) * tp);
      jnet(T, x0, 0, 27, [[[-1, 11], [17, 11]], ...CRACK[role]], (x, y, d, nx, ny) => face(BAS, { jt: 1.2, lit: 1.1, sh: 0.9, base: 4.0, f: (xx, yy) => (yy > 11 ? -0.5 : 0) + (yy > 20 ? -0.4 : 0) })(x, y, {}, d, nx, ny, false),
        (i, y) => y <= prof(FOOT[role], i) && !end(i, y));
      for (let i = 0; i < 16; i++) { const x = x0 + i; T.set(x, 0, BAS, 7.0); T.set(x, 1, BAS, 5.8); T.set(x, 2, BAS, 3.2); let fy = 26; while (fy > 2 && !T.has(x, fy)) fy--; T.add(x, fy, -1.0); }
      // the main root, 3 px, shadowed under, thorns up and to the right
      const root = (yAt, sd, a = 0, b = 16) => { for (let i = a; i < b; i++) { const y = Math.round(yAt(i)); if (!T.has(x0 + i, y + 2)) continue;
        T.set(x0 + i, y, THORN, 2.7); T.set(x0 + i, y + 1, THORN, 1.6); T.set(x0 + i, y + 2, THORN, 0.8); if (T.has(x0 + i, y + 3)) T.add(x0 + i, y + 3, -1.2);
        if ((i + sd) % 7 === 3 && i > 0 && i < 14) { T.set(x0 + i, y - 1, THORN, 2.4); T.set(x0 + i + 1, y - 2, THORN, 3.0); } } };
      root((i) => prof(ROOT[role], i), role.charCodeAt(0) & 3);
      // a side root down a crack, ending inside the rock (never below row h - 3)
      const cr = CRACK[role][CRACK[role].length - 1], [cx, cy] = cr[cr.length - 1], ry = Math.round(prof(ROOT[role], cx)) + 2;
      for (let y = ry; y <= Math.min(23, Math.round(prof(FOOT[role], cx)) - 3); y++) { const xx = x0 + cx; if (T.has(xx, y)) { T.set(xx, y, THORN, 1.4); T.set(xx + 1, y, THORN, 2.6); } }
    });
  }),
];
