// The ghosts of the Gallowswood (atlas foe_wisps). Painted with the elements' kit; their edges are dithered where
// they are thin (dithering only for transparency, ART_BIBLE).
//   Will-o'-Wisp  a cold green flame that leads travellers off the road: it gutters out and comes back beside him
//   Wood Wraith   a tall shroud of mist and dead leaves crowned with antlers of twig; it drifts through the trunks,
//                 wails (a ring of sound) and fades to nothing
//   Hanged Shade  one of the gibbet's dead walking the wood with the broken rope still round its neck: it casts the
//                 noose end at him
import { fr, cycle, fade, bakeFamily, add, sub, vlerp, ray, perp, unit, loc, S, Cc, INK, WHITE, hash, bayer, bez } from './_elements.mjs';
import { FOES_DEAD as D, ENV, ZOMBIE as Z, FOES_BEASTS as BE } from '../palette.mjs';

const EC = D.ecto, GH = D.ghost, GV = D.ghostV, HEMP = D.hemp, LEAF = BE.leaf, TWIG = BE.bark;

// ------------------------------------------------------------------------------------------------ Will-o'-Wisp
// a flame standing on nothing: a pale core, tongues licking up and back, a dithered halo
function wispDraw(k, p) {
  const c = [0, -10 + (p.y || 0)], s = p.s ?? 1, f = p.f || 0;
  k.part(() => {
    k.glow(c, 9 * s, EC[2], 0.35 * s);
    for (let j = 0; j < 3; j++) { const a = -100 - j * 18 + Math.sin(f * 1.7 + j) * 12 - (p.lean || 0), b = add(c, [-1 + j, 1]), l = (7 + j * 2) * s; k.tube([b, add(b, ray(a), l * 0.5), add(b, ray(a - 10), l)], [4 * s - j * 0.6, 2.4 * s, 0.6], EC, { i: 3, full: true }); }
    k.ball(c, 3.6 * s, 4.2 * s, EC, { i: 4, hi: true, full: true });
    k.dot(add(c, [0.5, 0.5]), EC[5], 2, 3);
  });
}
// ------------------------------------------------------------------------------------------------ Wood Wraith
// a shroud hanging from shoulders of mist; a skull face half hidden in a cowl of leaves; twig antlers; long hands
function wraithDraw(k, p) {
  const y = p.y || 0, sw = p.sw || 0, arm = p.arm || 0, hd = [2, -46 + y];
  k.part(() => {   // the shroud: wide at the hem, torn into tongues that trail behind
    const hem = []; for (let j = 0; j <= 8; j++) { const t = j / 8, x = -12 + t * 20 - sw * 3 * (1 - t), yy = -4 + y + (j % 2 ? -3 : 2) + Math.sin(t * 6 + (p.f || 0)) * 1.5; hem.push([x, yy]); }
    k.poly([[-4, -40 + y], [7, -40 + y], [10 - sw, -22 + y], ...hem.reverse(), [-10 - sw * 2, -20 + y]], GH, { i: 2, fn: (x, yy, edge) => { const ty = (yy - k.F.oy - (-40 + y)) / 36; return ty > 0.55 && bayer(x, yy) < (ty - 0.55) * 2.2 ? 0 : undefined; } });
    for (const j of [0, 2]) k.line([-5 + j * 4, -36 + y], [-9 + j * 4 - sw * 2, -12 + y], GH[1]);
  });
  k.part(() => {   // the far arm under the shroud's edge, the near arm reaching
    const sh = [4, -36 + y], el = add(sh, ray(60 - arm * 60), 9), h = add(el, ray(40 - arm * 80), 9);
    k.tube([sh, el, h], [3.4, 2.6, 1.8], GH, { i: 3 });
    for (const d of [-1.4, 0, 1.4]) k.line(add(h, perp(unit(el, h)), d), add(add(h, unit(el, h), 4), perp(unit(el, h)), d * 1.4), GH[5]);
    k.mark('fire', add(h, unit(el, h), 4));
  }, { sep: GH[0] });
  k.part(() => {   // the cowl of dead leaves, the skull in it, the antlers
    k.ball(add(hd, [-1, 0]), 6.4, 7, GH, { i: 1 }); k.poly([add(hd, [-6, 2]), add(hd, [-9, 14]), add(hd, [-2, 9])], GH, { i: 1 }); for (let j = 0; j < 4; j++) k.dot(add(hd, [-5 + hash(j, 2, 3) * 6, -5 + hash(j, 5, 1) * 9]), LEAF[j % 2 ? 4 : 3], 2, 1);
    k.ball(add(hd, [2, 1]), 3.4, 4, Z.bone, { i: 2, hi: true }); k.dot(add(hd, [3.4, 0]), INK, 2, 2); k.dot(add(hd, [1, 0.4]), INK, 1, 2); k.px(add(hd, [3.6, 0]), EC[4]);
    const mo = p.wail || 0; k.dot(add(hd, [3, 3.4 + mo]), INK, 2, 1 + mo * 2);
    for (const s of [-1, 1]) { const b = add(hd, [s * 2 - 1, -6]), t1 = add(b, [s * 5 - 2, -8]), t2 = add(t1, [s * 4, -4]); k.tube([b, t1, t2], [1.8, 1.3, 0.8], TWIG, { i: 4 }); for (const u of [0.4, 0.8]) { const q = vlerp(b, t1, u); k.tube([q, add(q, [s * 3 + (u > 0.5 ? -1 : 1), -3])], [1, 0.6], TWIG, { i: 5 }); } }
  }, { sep: INK });
}
// ------------------------------------------------------------------------------------------------ Hanged Shade
// a thin grey-violet man in a shirt, feet trailing (it does not walk), head lolling, the rope round its neck
function hangedDraw(k, p) {
  const y = p.y || 0, sw = p.sw || 0, nk = [1, -40 + y], hd = add(nk, [1 + (p.loll || 0), -5]), cast = p.cast || 0;
  k.part(() => {   // legs, trailing, toes down, fading out
    for (const s of [-1, 1]) { const hp = [s * 1.5, -24 + y], kn = add(hp, [-2 - sw + s, 9]), ft = add(kn, [-3 - sw * 2, 9]); k.tube([hp, kn, ft], [3.4, 2.6, 1.6], GV, { i: s > 0 ? 2 : 1, fn: (q, u, t, x, yy) => (u > 12 && bayer(x, yy) < (u - 12) / 8 ? 0 : undefined) }); }
  }, { sep: GV[0] });
  k.part(() => {   // the shirt and the body in it
    k.poly([[-5, -40 + y], [5, -40 + y], [6, -24 + y], [3, -21 + y], [-2, -23 + y], [-6, -22 + y]], D.parch, { i: 2 }); k.line([-1, -38 + y], [0, -26 + y], D.parch[1]);
  }, { sep: GV[0] });
  k.part(() => {   // the head lolling to one side, the rope's knot under the ear, the rope's end in its hand
    k.ball(hd, 3.6, 4, GV, { i: 3, hi: true }); k.dot(add(hd, [1.6, -0.6]), EC[4], 1, 1); k.dot(add(hd, [2.4, 1.6]), INK, 2, 1); k.line(add(hd, [-3, -2]), add(hd, [1, -4]), GV[1]);
    k.tube([add(nk, [-3, 0]), add(nk, [3, -1])], [2, 2], HEMP, { i: 3, flat: true }); k.ball(add(nk, [-3, -1]), 1.6, 1.6, HEMP, { i: 4 });
    const sh = [3, -37 + y], ang = cast ? -60 + cast * 70 : 70, el = add(sh, ray(ang), 8), h = add(el, ray(ang + (cast ? -10 : 20)), 8);
    k.tube([sh, el, h], [2.6, 2, 1.6], GV, { i: 3 }); k.ball(h, 1.6, 1.6, GV, { i: 4 });
    const end = cast ? add(h, ray(ang - 20), 6) : add(h, [-1, 8]); k.tube(bez(add(nk, [-3, -1]), add(nk, [-8, 10]), h, 5), [1.4, 1.4], HEMP, { i: 3 }); k.tube([h, end], [1.4, 1], HEMP, { i: 4 });
    k.mark('fire', h);
  }, { sep: INK });
}

// the noose: a loop of rope flying at him (drawn at its frame, spinning)
const noose = { n: 4, dur: 3, cell: [32, 32, 16, 16], draw: (k, a, f) => { const pts = []; for (let j = 0; j <= 12; j++) { const t = (j / 12) * Math.PI * 2; pts.push([Math.cos(t) * 5 * (f % 2 ? 0.7 : 1), Math.sin(t) * 5 * (f % 2 ? 1 : 0.7)]); } k.tube(pts, pts.map(() => 1.6), HEMP, { i: 3 }); const t = (f / 4) * Math.PI * 2; k.tube([[Math.cos(t) * 5, Math.sin(t) * 5], [Math.cos(t) * 11, Math.sin(t) * 11]], [1.6, 1], HEMP, { i: 4 }); } };
// the wail: a ring of sound going out
const wail = { n: 4, dur: 4, cell: [48, 48, 24, 24], draw: (k, a, f) => { const r = 6 + f * 4; for (let j = 0; j < 24; j++) { if ((j + f) % 3 === 0) continue; const t = (j / 24) * Math.PI * 2; k.dot([Math.cos(t) * r, Math.sin(t) * r * 1.2], GH[f > 2 ? 3 : 4], 2, 1); } } };
const ember = { n: 4, dur: 3, cell: [16, 16, 8, 8], draw: (k, a, f) => { k.glow([0, 0], 4, EC[3], 0.5); k.ball([0, 0], 1.6 + (f % 2) * 0.4, 1.8, EC, { i: 4, full: true }); } };

const ghostly = (draw) => (k, p) => draw(k, p);
export const KINDS = {
  willowisp: { name: "Will-o'-Wisp", cell: [48, 48, 24, 36], base: { y: 0, f: 0 }, draw: ghostly(wispDraw), finish: { clip: false },
    anims() {
      const fl = cycle(4, 4, (t, i) => ({ f: i, y: S(t) * 1.2, s: 1 + Cc(t) * 0.06 }));
      return {
        idle: { loop: true, frames: fl }, move: { loop: true, frames: cycle(4, 3, (t, i) => ({ f: i + 2, lean: 30, y: S(t) })) },
        // it flares up (the tell), then streaks at him
        attack: { frames: [fr(6, { s: 1.2, f: 1 }), fr(6, { s: 1.35, f: 2 }), fr(6, { s: 1.45, f: 3 }), fr(6, { s: 1.5, f: 0 })] },
        dash: { loop: true, frames: cycle(2, 3, (t, i) => ({ f: i, lean: 70, s: 1.2 })) },
        out: { frames: [fr(4, { s: 0.8 }, { o: { dissolve: 0.3 } }), fr(4, { s: 0.6 }, { o: { dissolve: 0.6 } }), fr(4, { s: 0.4 }, { o: { dissolve: 0.85 } })] },
        back: { frames: [fr(4, { s: 0.4 }, { o: { dissolve: 0.85 } }), fr(4, { s: 0.6 }, { o: { dissolve: 0.6 } }), fr(4, { s: 0.8 }, { o: { dissolve: 0.3 } })] },
        hurt: { frames: [fr(3, { s: 0.8, lean: -40 }), fr(6, { s: 0.9 })] },
        death: { frames: [fr(4, { s: 1.6, f: 1 }), ...fade(fr(4, { s: 1.2, f: 2 }), 4, 4)] },
      };
    },
    shots: { ember } },
  woodwraith: { name: 'Wood Wraith', cell: [64, 80, 30, 68], base: { y: 0, sw: 0, arm: 0, f: 0 }, draw: ghostly(wraithDraw), finish: { clip: false },
    anims() {
      const fl = cycle(6, 8, (t, i) => ({ y: S(t) * 1.5, sw: 0.5 + S(t) * 0.5, f: i, arm: 0.1 + S(t) * 0.1 }));
      return {
        idle: { loop: true, frames: fl }, move: { loop: true, frames: cycle(6, 6, (t, i) => ({ y: S(t) * 1.5, sw: 1.2 + S(t) * 0.4, f: i, arm: 0.2 })) },
        // the mouth opens wider and wider (the tell) and the wail goes out
        attack: { hit: 3, frames: [fr(8, { wail: 0.5, arm: 0.4 }), fr(10, { wail: 1, arm: 0.7, y: -1 }), fr(10, { wail: 1.5, arm: 0.9, y: -2 }), fr(6, { wail: 2, arm: 1, y: -2, sw: -0.4 }), fr(16, { wail: 2, arm: 1, y: -2, sw: -0.4 }), fr(8, { wail: 0.5, arm: 0.3 })] },
        // the reach: the long hand comes out of the shroud and rakes
        claw: { hit: [2, 3], box: [4, -44, 22, 30], frames: [fr(8, { arm: 0.8, sw: 0.4 }), fr(6, { arm: 1.1, sw: 0.6 }), fr(4, { arm: -0.2, sw: -0.6 }), fr(4, { arm: -0.5, sw: -0.8 }), fr(10, { arm: 0 })] },
        out: { frames: [0.25, 0.5, 0.75, 0.92].map((d) => fr(5, { sw: 0.6 }, { o: { dissolve: d } })) },
        back: { frames: [0.92, 0.75, 0.5, 0.25].map((d) => fr(5, { sw: 0.6 }, { o: { dissolve: d } })) },
        hurt: { frames: [fr(3, { sw: -1, y: -1, wail: 1 }), fr(8, { sw: 0.5 })] },
        death: { frames: [fr(5, { wail: 2, y: -3, arm: 1 }), ...fade(fr(5, { wail: 2, y: -4, arm: 1, sw: -1 }), 5, 5)] },
      };
    },
    shots: { wail } },
  gallowshade: { name: 'Hanged Shade', cell: [64, 72, 30, 64], base: { y: 0, sw: 0, loll: 2 }, draw: ghostly(hangedDraw), finish: { clip: false },
    anims() {
      return {
        idle: { loop: true, frames: cycle(4, 12, (t) => ({ y: S(t) * 1.2, sw: S(t) * 0.6, loll: 2 + S(t) * 0.6 })) },
        move: { loop: true, frames: cycle(4, 8, (t) => ({ y: S(t) * 1.2, sw: 1 + S(t) * 0.4, loll: 2.4 })) },
        // the noose end swung back, round, and cast
        attack: { hit: 3, frames: [fr(8, { cast: 0.1, loll: 1 }), fr(12, { cast: 0.4, loll: 0, y: -1 }), fr(4, { cast: 0.8, loll: -1 }), fr(4, { cast: 1.3, loll: -1, sw: -0.6 }), fr(14, { cast: 1.3, loll: 0 }), fr(8, { cast: 0 })] },
        hurt: { frames: [fr(3, { sw: -1, loll: -2 }), fr(8, { sw: 0.4 })] },
        death: { frames: [fr(6, { loll: 4, y: -2 }), ...fade(fr(5, { loll: 4, y: -3, sw: 1 }), 5, 5)] },
      };
    },
    shots: { noose } },
};

export function bake() { const { atlas, meta } = bakeFamily(KINDS); return { atlas, meta }; }
