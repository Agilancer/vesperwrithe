// The ghosts of the Gallowswood (atlas foe_wisps). Painted with the elements' kit; their edges are dithered where
// they are thin (dithering only for transparency, ART_BIBLE).
//   Will-o'-Wisp  a cold green flame that leads travellers off the road: it gutters out and comes back beside him
//   Wood Wraith   a tall shroud of mist and dead leaves crowned with antlers of twig; it drifts through the trunks,
//                 wails (a ring of sound) and fades to nothing
//   Hanged Shade  one of the gibbet's dead walking the wood with the broken rope still round its neck: it casts the
//                 noose end at him
import { fr, cycle, fade, bakeFamily, add, sub, vlerp, ray, perp, unit, loc, S, Cc, INK, WHITE, hash, bayer, bez, kin, beastHead, planes, HB0 } from './_elements.mjs';
import { heroAnim } from '../humanoid.mjs';
import { FOES_DEAD as D, ENV, ZOMBIE as Z, FOES_BEASTS as BE } from '../palette.mjs';

const EC = D.ecto, GH = D.ghost, GV = D.ghostV, HEMP = D.hemp, LEAF = BE.leaf, TWIG = BE.bark, AS = D.boneAsh;   // AS: the hanged man's grey, flesh and shirt alike

// ------------------------------------------------------------------------------------------------ Will-o'-Wisp
// a flame standing on nothing: a pale core, tongues licking up and back, a dithered halo
function wispDraw(k, p) {
  const c = [0, -10 + (p.y || 0)], s = p.s ?? 1, f = p.f || 0;
  k.part(() => {
    k.glow(c, 13*s, EC[2], .42*s);
    const q=(x,y)=>add(c,[(x+y*(p.lean||0)*.017)*s,y*s]);
    for(const side of [-1,1]){
      const sway=Math.sin(f*1.6+side)*2,short=side===1;
      k.tube([q(0,5),q(side*6,1),q(side*7,-4),q(side*4+sway,short?-6:-11),q(short?2+sway:-10+sway,short?-5:-14)],
       [2*s,2.5*s,2*s,1.6*s,.6],EC,{i:3,full:true});
    }
    const wind=Math.cos(f*1.4)*2;
    k.poly([q(-5,1),q(-3,-5),q(0,-8),q(wind-3,-13),q(3,-7),q(5,-1),q(3,3),q(0,6),q(-3,3)],EC,{i:3,full:true});
    k.ball(c,3.9*s,4*s,EC,{i:1,full:true});
    k.line(q(-3,-1),q(0,-3),EC[4]);k.line(q(0,-3),q(3,-1),EC[5]);
    k.tube([q(0,-2),q(0,0),q(0,3)],[s,3*s,s],EC,{i:5,full:true});
    k.dot(q(0,7+Math.sin(f)),EC[4],1,2);
  });
}
// ------------------------------------------------------------------------------------------------ Wood Wraith
// a shroud hanging from shoulders of mist; a skull face half hidden in a cowl of leaves; twig antlers; long hands
function wraithDraw(k, p) {
  const y = p.y || 0, sw = p.sw || 0, arm = p.arm || 0, hd = [2, -46 + y];
  k.F.g={neck:[1,y-39],hip:[-1,y-22],armN:{hand:[14,y-28]}};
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
    const mo = p.wail || 0; if (mo >= 1) k.ball(add(hd, [2.6, 4 + mo * 1.4]), 2.6, 1.6 + mo, Z.bone, { i: 2 });   // the jaw dropped off the skull as it wails
    k.dot(add(hd, [3, 3.4 + mo]), INK, mo >= 1 ? 3 : 2, 1 + mo * 2);
    for (const s of [-1, 1]) { const b = add(hd, [s * 2 - 1, -6]), t1 = add(b, [s * 5 - 2, -8]), t2 = add(t1, [s * 4, -4]); k.tube([b, t1, t2], [1.8, 1.3, 0.8], TWIG, { i: 4 }); for (const u of [0.4, 0.8]) { const q = vlerp(b, t1, u); k.tube([q, add(q, [s * 3 + (u > 0.5 ? -1 : 1), -3])], [1, 0.6], TWIG, { i: 5 }); } }
  }, { sep: INK });
}
// ------------------------------------------------------------------------------------------------ Hanged Shade
// A hanged man, and a man still: above the waist he is built as the hero is (tools/art/foes/_elements.mjs kin: his trunk
// and shoulders, his arms, a head pixelled on his skull, gone gaunt), in the shirt he was hanged in, the rope round his
// neck. Below the waist he thins away: the legs trail, toes down, and are not there at the ends. The noose's end is
// cast with the hero's own throw (humanoid.mjs heroAnim 'throw_stand').
const SHADE_HEAD = { shut: [
  '........12221...',
  '.......1222221..',
  '......122smmll..',
  '......12ssmmllL.',
  '......1assmrrrr.',
  '......1aslLsooo.',
  '......1aaslsoolL',
  '.......aaassall.',
  '.......aassqqql.',
  '.......aaasqqm..',
  '........aaassm..',
  '........aasms...'] };
const SHADE = {
  B: { ...HB0, wd: -0.5, k: 0.86 }, R: { skin: AS, arm: AS, hand: AS }, si: 2, sep: AS[0], legs: false, neckW: 4.2,
  head: beastHead(SHADE_HEAD, { 1: AS[0], 2: AS[1], a: AS[2], s: AS[3], m: AS[4], l: AS[4], L: AS[5], r: AS[1], o: INK, e: INK, q: INK }), hand: () => 'slack', handOff: 1.4,
  // the shirt: his planes on the parchment of it, torn off ragged at the waist
  torso: (c) => (c.u < 1.4 && ((c.x >> 1) & 1) ? 0 : c.u < 2.6 ? AS[0] : c.u > 14.4 && c.v > c.e && c.v < c.e + 1.8 ? AS[4] : planes(AS, c, 2)),
  // the legs, trailing behind and below, gone to nothing at the feet
  back: (k, g, p) => { const sw = p.sw || 0; for (const s of [-1, 1]) { const hp = add(g.hip, [s * 1.6, 0]), kn = add(hp, [-3 - sw * 1.4 + s, 11]), ft = add(kn, [-4 - sw * 2.4, 10]);
    k.tube([hp, kn, ft], [5.4, 4, 2], AS, { i: s > 0 ? 2 : 1, fn: (q, u, t, x, yy) => (u > 9 && bayer(x, yy) < (u - 9) / 11 ? 0 : undefined) }); } },
  // the rope: a turn round the neck, the knot under the ear, the long end down the back of him or run out to the casting hand
  over: (k, g, p) => { const nk = add(g.neck, g.up, 1.2), kn = add(add(nk, g.fr, -3.6), g.up, 1), h = g.armN.hand;
    // the noose, heavy on him: a thick turn of rope sagging to the breastbone, the hangman's knot big under the ear, and
    // what is left of the rope standing straight up from the knot to where it was cut, frayed, as if it still held him
    const top = add(kn, [-1 + (p.sw || 0) * 1.5, -19]);
    k.tube([kn, add(vlerp(kn, top, 0.5), [1, 0]), top], [1.8, 1.6, 1.6], HEMP, { i: 3 }); for (const d of [-1.6, 0, 1.6]) k.tube([top, add(top, [d, -3 - Math.abs(d) * -0.6])], [1, 0.8], HEMP, { i: 4 });
    k.tube([add(add(nk, g.fr, -4.4), g.up, 1.4), add(add(nk, g.fr, 0.5), g.up, -1.6), add(add(nk, g.fr, 5), g.up, -3.4)], [3.6, 4.2, 3.6], HEMP, { i: 3 }); k.ball(kn, 3.2, 3.6, HEMP, { i: 4 });
    if (p.rope === 'hand') { k.tube(bez(kn, add(kn, [-7, 12]), h, 6), [1.8, 1.8], HEMP, { i: 3 }); const lc = add(h, ray(p.ra ?? 80), 7), lp = []; for (let j = 0; j <= 10; j++) { const t = (j / 10) * Math.PI * 2; lp.push(add(lc, [Math.cos(t) * 4.6, Math.sin(t) * 5.6])); } k.tube([h, add(h, ray(p.ra ?? 80), 2)], [1.8, 1.8], HEMP, { i: 4 }); k.tube(lp, lp.map(() => 1.8), HEMP, { i: 4 }); }
    else if (p.rope !== 'gone') k.tube(bez(kn, add(kn, [-8 - (p.sw || 0) * 2, 6]), add(kn, [-7 - (p.sw || 0) * 4, 21]), 5), [2, 1.6], HEMP, { i: 3 }); k.mark('fire', h); },
  overSep: INK,
};
const TH = heroAnim('throw_stand').map((h) => h.pose);
// p: y (the bob), sw (how far the legs and the rope stream), loll (the head: 'down' when it hangs), th (a frame of the throw)
function hangedDraw(k, p) {
  const t = p.th === undefined ? null : TH[p.th], sw = p.sw || 0;
  kin(k, SHADE, { recast:p.recast,hip: [(t ? t.hip[0] * 0.5 : 0) - sw * 0.6, 25 + (p.y || 0)], lean: t ? t.lean * 0.7 : 5 + sw * 3, air: true, heroIK: true, fn: [3, 3, 0], ff: [-3, 3, 0], sw,
    an: [2 + sw * 6, 10], af: [10 + sw * 5, 14], ...(t ? { hn: t.hn } : p.hold ? { hn: [4, 9] } : {}), hd: p.loll > 1 ? 14 : p.loll < -1 ? -16 : 0, hx: p.loll > 1 ? 4 : p.loll < -1 ? -3 : 2, hy: p.loll > 1 ? 4 : 2, rope: p.rope, ra: p.ra });   // the neck is broken: the head hangs off the line of it, forward on the breast
}

// the noose: a loop of rope flying at him (drawn at its frame, spinning)
const noose = { n: 4, dur: 3, cell: [32, 32, 16, 16], draw: (k, a, f) => { const pts = []; for (let j = 0; j <= 12; j++) { const t = (j / 12) * Math.PI * 2; pts.push([Math.cos(t) * 8.5 * (f % 2 ? 0.7 : 1), Math.sin(t) * 8.5 * (f % 2 ? 1 : 0.7)]); } k.tube(pts, pts.map(() => 2.2), HEMP, { i: 3 }); const t = (f / 4) * Math.PI * 2; k.tube([[Math.cos(t) * 7, Math.sin(t) * 7], [Math.cos(t) * 14, Math.sin(t) * 14]], [2.2, 1.4], HEMP, { i: 4 }); } };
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
  gallowshade: { name: 'Hanged Shade', cell: [128, 128, 64, 112], base: { y: 0, sw: 0, loll: 2 }, draw: ghostly(hangedDraw), finish: { clip: false },
    anims() {
      return {
        idle: { loop: true, frames: cycle(4, 12, (t) => ({ y: S(t) * 1.2, sw: S(t) * 0.3, loll: 2 })) },
        move: { loop: true, frames: cycle(4, 8, (t) => ({ y: S(t) * 1.2, sw: 1 + S(t) * 0.3, loll: 2.4 })) },
        // the rope's end taken in the hand, drawn back to the ear (the tell, held), brought over, and cast
        attack: { hit: 3, frames: [fr(8, { hold: 1, rope: 'hand', loll: 0, ra: 100 }), fr(12, { th: 0, rope: 'hand', ra: 170, loll: 0, y: -1 }), fr(4, { th: 1, rope: 'hand', ra: -120, loll: -2 }), fr(4, { th: 2, rope: 'gone', loll: 0, sw: -0.4 }), fr(14, { th: 3, rope: 'gone', loll: 0 }), fr(8, { th: 5, rope: 'gone', loll: 2 })] },
        hurt: { frames: [fr(3, { sw: -1, loll: -2 }), fr(8, { sw: 0.4 })] },
        death: { frames: [fr(6, { loll: -2, y: -2 }), ...fade(fr(5, { loll: -2, y: -3, sw: 1 }), 5, 5)] },
      };
    },
    shots: { noose } },
};

export function bake() { const { atlas, meta } = bakeFamily(KINDS); return { atlas, meta }; }
