// The Dust Devil, remade: two ribbons of grit, sand below and slate-blue above, wound round nothing at all; and near the top, where the ribbons part,
// something that looks out. Slates and straw off the battlements go round with it. Every key is the same two ribbons a little further round.
import { ball, egg, bar, slab, join, clay, STUFF, PAL, INK, stage, bakeTable, casts, S, TAU, lerp, clamp, turn3 } from '../small/_small.mjs';
const { FOES_ELEMENTS: FE, PHOBOS: P0 } = PAL, GA = FE.gale, CM = FE.cream, SL = P0.grey, HA = FE.gold, KD = FE.cream, RM = [GA, CM, SL, HA], C = Math.cos;
export const K = { w: 20, h: 60, back: -90 };
// p: x; sp how far round (turns); H its height; top, bot its width above and below; sw how far it sways, sv where in the sway; ln its lean (px at the head); wd a ribbon's width 0..0.5;
// ey 0..2; jw the mouth; ho the parting it looks out of 0..1; sk the skirt of sand; or how wide the slates go, up where; nb how many; tw its turns; heap 0..1 what it falls to; bits
export const paint = (st, f, p) => {
  const c = clay(st), X = p.x || 0, H = p.H ?? 54, top = p.top ?? 18, bot = p.bot ?? 2.6, sp = p.sp || 0, tw = p.tw ?? 2.4, n = 2, pitch = H / (tw * n), wd = p.wd ?? 0.31, ho = p.ho ?? 1, ey = p.ey ?? 1, heap = p.heap || 0;
  const cx = (h) => { const t = h / H; return (p.ln || 0) * t * t + S(t * 4.4 + (p.sv || 0)) * (p.sw ?? 1.6) * (0.3 + t); }, R = (h) => { const t = clamp(h / H, 0, 1); return lerp(bot, top, Math.pow(t, 1.1)) + S(t * 9 + sp * TAU) * 0.35; };
  const eh = H * (p.eh ?? 0.66), er = R(eh), E = [cx(eh) + er * 0.5, eh, er * 0.9 + 4], strand = (x, y, z) => ((Math.atan2(z, x - cx(-y)) / TAU + (-y * tw) / H + sp) * n + 30);
  if (H > 6 && heap < 1) {
    // two ribbons of it, a strand each side, slate-blue with cold air above and sand below; between them there is nothing, and through the nothing one sees the
    // far side of the same ribbons, in their own shadow
    const mixAt = (x, z, h) => h / H > (p.mix ?? 0.5) + S(Math.atan2(z, x) * 2 + sp * TAU * 2) * 0.05;
    c.body({ f: (x, y, z) => { const h = -y, r = Math.hypot(x - cx(h), z), q = strand(x, y, z), u = Math.abs(q - Math.floor(q) - 0.5), t = h / H, w = wd * (0.84 + 0.26 * S(q * 4.1 + 1)) * (t > 0.84 ? 1 - (t - 0.84) * 2.6 : 1), bulge = 1.5 * Math.sqrt(Math.max(0, 1 - (u / (w + 0.01)) ** 2)); return Math.max(Math.abs(r - R(h) - bulge * 0.4) - 0.9 - bulge * 0.5, (u - w) * pitch * 0.94, h - H, -h) * 0.58; }, at: [X, 0, 0], mid: [cx(H / 2), -H / 2, 0], r: H * 0.62 + top * 0.6, R: CM, d: 0, lo: 0, th: STUFF.matte, id: 4, ramps: RM,
      tone: ({ x, y, z }) => { const q = strand(x, y, z), u = q - Math.floor(q), back = z < 0, blue = mixAt(x - cx(-y), z, -y); if (back) return { R: blue ? GA : KD, d: blue ? -3 : -2, lo: 0 }; const str = u < 0.3 ? -1 : u > 0.68 ? 1 : Math.abs(u - 0.52) < 0.035 && S(q * 23) > 0.2 ? -1 : 0; return { R: blue ? GA : CM, d: str + 1, lo: 2 }; } });
    // where it looks out: a hood of shadow, with the ribbons drawn aside from it
    if (ho > 0.4) c.body({ f: egg([0, 0, 0], [6.4 * ho, 4.4 * ho, 2]), at: [X + E[0] - 1.4, -eh + 0.4 + (p.jw || 0) * 2, E[2] - 0.6], mid: [0, 0, 0], r: 8, R: GA, d: -3, lo: 0, cap: 0, th: STUFF.matte, id: 6, ramps: RM });
    // and what has come loose of them: a few long wisps out from the side of it, each a third of the way round
    for (let i = 0; i < (p.ws ?? 2); i++) { const h0 = H * (0.2 + i * 0.7), a0 = (i * 0.37 - sp) * TAU, R1 = R(h0) + 3 + i * 0.6; c.body({ f: (x, y, z) => { const dx = x - cx(h0), a = (((Math.atan2(z, dx) - a0) % TAU) + TAU * 1.5) % TAU - TAU / 2, k = 1 - Math.abs(a) / 1.35; if (k <= 0) return 1 + -k * 4; return Math.max(Math.abs(Math.hypot(dx, z) - R1) - 0.8, Math.abs(-y - h0 + a * 3.4) - 1.5 * Math.sqrt(k)) * 0.7; }, at: [X, 0, 0], mid: [cx(h0), -h0, 0], r: R1 + 5, R: i & 1 ? GA : CM, d: 1, lo: 2, th: STUFF.matte, id: 5 + i * 0.1, ramps: RM }); }
    // what looks out
    if (ey > 0 && ho > 0.4) for (const s of [0, 1]) { const a = [X + E[0] - 4.2 + s * 5.4, -eh - 0.4 + s * 0.2, 0], lit = ey > 1 ? GA[4] : GA[3]; c.body({ f: egg([0, 0, 0], [ey > 1 ? 1.9 : 1.6, ey > 1 ? 1.25 : 0.8, 1]), at: [a[0], a[1], E[2] + 1], M: turn3([0, s ? -16 : 12]), mid: [0, 0, 0], r: 3, R: GA, id: 8, d: 2, lo: 3, ramps: RM, tone: () => ({ c: lit }) }); }
    if (p.jw) c.body({ f: egg([0, 0, 0], [2.6, 1 + p.jw * 2.4, 1]), at: [X + E[0] - 1.4, -eh + 4 + p.jw * 1.6, E[2] + 1], mid: [0, 0, 0], r: 5, R: GA, id: 9, ramps: RM, tone: () => ({ c: INK }) });
  }
  // sand, along the floor under it
  const sk = p.sk ?? 9; if (sk > 0) c.body({ f: join(1.2, egg([0, -0.4, 0], [sk, 1.9 + heap * 4, 6]), egg([sk * 0.5, -0.4, 2], [sk * 0.42, 2.4 + heap * 2.6, 4]), egg([-sk * 0.52, -0.2, 3], [sk * 0.4, 1.9 + heap * 3.4, 4])), at: [X, 0, 0], mid: [0, 0, 0], r: sk + 4, R: CM, d: 0, lo: 2, th: STUFF.matte, id: 12, ramps: RM, tone: ({ x, y }) => (((x * 0.7 + y * 1.6 + S(x * 0.5) + 60) % 3.4) < 0.7 ? -1 : 0) });
  // slates and straws, going round
  const N = p.nb ?? 4; for (let i = 0; i < N; i++) { const a = (i / N + sp * (i & 1 ? 1 : 0.5) * 2) * TAU, h = H * ((p.up ?? 0.3) + (i % 3) * (p.uh ?? 0.24)), r = (R(clamp(h, 0, H)) + 3.4) * (p.or ?? 1), at = [X + cx(h) + C(a) * r, -h, S(a) * r]; stray(c, i, at, a * 57 + i * 40, 20 + i); }
  for (const [k, x, y, t] of p.bits || []) stray(c, k, [X + x, -y, 8], t, 40 + k);
  c.bake(); return { lies: p.lies, body: p.body || [X - Math.round(Math.min(17, top + 1)), -Math.min(54, H), Math.round(Math.min(17, top + 1)) * 2, Math.min(54, H)], keep: (q) => q === GA[4] };
};
const stray = (c, k, at, t, id) => (k & 1 ? c.body({ f: bar([-3.6, 0, 0], [3.6, 0.6, 0], 0.62, 0.4), at, turn: [0, t % 180, 0], mid: [0, 0, 0], r: 5, R: HA, d: -1, lo: 1, id, ramps: RM }) : c.body({ f: slab([[-3.4, -2.2], [3, -2], [3.4, 1.4], [0.6, 2.4], [-3, 1.8]], 0.8, 0.3), at, turn: [20, t % 360, 24], mid: [0, 0, 0], r: 5, R: SL, d: 0, lo: 2, th: STUFF.stone, id, ramps: RM, tone: ({ x }) => (x > 2.2 ? -1 : 0) }));
const go8 = (n, dur, g) => Array.from({ length: n }, (_, i) => [dur, { sp: i / n, sv: (i / n) * TAU, ...g(i / n, i) }]);
const TABLE = {
  idle: { loop: true, keys: go8(8, 4, () => ({})) },
  walk: { loop: true, speed: 0.9, keys: go8(8, 4, () => ({ ln: 5, sw: 2 })) },
  // drawn in to a thread, and still: it has picked its line
  thread: { loop: true, sfx: {}, keys: go8(4, 3, (t) => ({ H: 60, top: 6.4, bot: 2.4, sw: 0.6, ln: -5, ey: 2, ho: 0.62, eh: 0.8, sk: 5, tw: 3, nb: 2, or: 0.9 })) },
  spin: { loop: true, sfx: {}, keys: go8(6, 2, () => ({ H: 50, top: 16, bot: 8, ln: 9, sw: 1, ey: 2, jw: 0.5, sk: 15, nb: 5, or: 1.1, up: 0.16 })) },
  // it opens right out, and what is loose goes to it; then it claps shut
  gulp: { sfx: { 0: 'groan', 6: 'swingHeavy' }, hit: { 6: [-36, -46, 72, 46], 7: [-36, -46, 72, 46] }, keys: [...go8(6, 6, (t, i) => ({ H: 50 - i * 1.6, top: 18 + i * 1.4, bot: 8 + i, sw: 1, ey: 2, jw: 0.5 + i * 0.12, ho: 1.24, sk: 12 + i * 2, nb: 6, or: 1.5 - i * 0.05, up: 0.1, wd: 0.26 })), [4, { sp: 0.9, H: 56, top: 26, bot: 15, sw: 0, ey: 2, jw: 1, ho: 1.2, sk: 25, nb: 6, or: 1.24, up: 0.1, wd: 0.36 }], [4, { sp: 0.2, H: 52, top: 24, bot: 13, sw: 0, ey: 2, jw: 0.7, sk: 26, nb: 6, or: 1.3, up: 0.1, wd: 0.36 }], [8, { sp: 0.5, H: 46, top: 15, bot: 7, sw: 2, ey: 1, sk: 16 }]] },
  spent: { loop: true, sfx: {}, keys: go8(6, 6, (t) => ({ H: 35, top: 12, bot: 5.4, sw: 4.4, ey: 0.5, sk: 13, tw: 1.5, wd: 0.27, nb: 2, up: 0.2, or: 1 })) },
  // new: the slates go up to its head and round, and it stands on its toe under them; one goes along the floor, and then one at the height of his face
  fling: { tell: [1, 'heavy', 36, [0, -62, 10, 10]], sfx: { 0: 'groan', 2: 'grind', 4: 'grind', 7: 'dash', 10: 'dash' }, keys: [[6, { sp: 0, H: 54, top: 17, bot: 4, up: 0.5, uh: 0.16 }], ...[0, 1, 2, 3, 4, 5].map((i) => [6, { sp: i / 6, sv: i, H: 57, top: 20, bot: 2.6, sw: 0.8, ln: -7, ey: 2, jw: 0.4, eh: 0.6, up: 0.72, uh: 0.13, nb: 6, or: 1.16, sk: 6 }]), [4, { sp: 0.1, H: 50, top: 18, bot: 4, ln: 11, ey: 2, jw: 1, eh: 0.6, up: 0.6, uh: 0.13, nb: 4, sk: 9, cast: ['slate', 18, 12] }], [9, { sp: 0.3, H: 52, top: 18, bot: 3.4, ln: 7, ey: 2, jw: 0.5, eh: 0.6, up: 0.66, uh: 0.13, nb: 4, sk: 8 }], [9, { sp: 0.55, H: 56, top: 19, bot: 2.8, ln: -5, ey: 2, jw: 0.4, eh: 0.6, up: 0.72, uh: 0.13, nb: 3, sk: 6 }], [4, { sp: 0.75, H: 53, top: 18, bot: 4, ln: 10, ey: 2, jw: 1, eh: 0.6, up: 0.6, nb: 2, sk: 9, cast: ['slate', 20, 46] }], [10, { sp: 0.95, H: 50, top: 15, bot: 4.4, ln: 4, nb: 2 }]] },
  // squat and shut: hardly a gap between one ribbon and the next
  guard: { sfx: { 0: 'grind' }, keys: [[4, { sp: 0, H: 42, top: 15, bot: 9, ho: 0.6, wd: 0.4 }], ...[0, 1, 2, 3, 4, 5, 6].map((i) => [4, { sp: i / 7, H: 31 - (i & 1), top: 15.6, bot: 14, sw: 0, wd: 0.45, ho: 0, tw: 1.5, sk: 19, nb: 3, up: 0.2, or: 1 }]), [4, { sp: 0.9, H: 42, top: 15, bot: 9, ho: 0.6, wd: 0.4 }]] },
  jolt: { sfx: {}, keys: [[4, { x: -4, sp: 0.2, H: 28, top: 19, bot: 14, sw: 0, ln: -5, wd: 0.42, ho: 0, tw: 1.5, sk: 22, nb: 4, or: 1.4 }], [5, { x: -2, sp: 0.4, H: 31, top: 15.6, bot: 14, sw: 0, wd: 0.45, ho: 0, tw: 1.5, sk: 19, nb: 3, up: 0.2 }], [4, { sp: 0.6, H: 44, top: 15, bot: 8, ho: 0.7 }]] },
  hurt: { sfx: { 0: 'dash' }, keys: [[4, { x: -4, sp: 0.1, H: 50, top: 19, bot: 3.4, ln: -15, sw: 3, wd: 0.22, ey: 2, jw: 1, or: 1.6, nb: 5 }], [6, { x: -2, sp: 0.4, H: 45, top: 13, bot: 6, ln: 8, sw: 3.4, wd: 0.28, ey: 0.5 }]] },
  jump: { keys: [[4, { H: 42, top: 17, bot: 8, sk: 14 }], [6, { sp: 0.3, H: 60, top: 12, bot: 2.4, sk: 0, ln: 3 }], [6, { sp: 0.6, H: 56, top: 15, bot: 3, sk: 0, ln: -3 }]] },
  land: { sfx: { 0: 'step' }, keys: [[4, { sp: 0.2, H: 40, top: 18, bot: 9, sk: 17 }], [6, { sp: 0.5, H: 50 }]] },
  // it comes undone from the top; the last of it goes round once on the floor, and what it carried lies there in what it was
  death: { sfx: { 0: 'dash', 2: 'groan', 4: 'step' }, keys: [[5, { x: -2, sp: 0.1, H: 54, top: 22, bot: 4, ln: -10, sw: 3, wd: 0.2, ey: 2, jw: 1, or: 1.7, nb: 6 }], [5, { sp: 0.4, H: 38, top: 18, bot: 8, sw: 4, wd: 0.2, ey: 0.5, or: 1.4, nb: 6, sk: 15, tw: 1.5 }], [5, { sp: 0.7, H: 22, top: 18, bot: 12, sw: 3, wd: 0.22, ey: 0, ho: 0, nb: 5, sk: 18, tw: 1, heap: 0.4 }], [5, { sp: 0.9, H: 10, top: 18, bot: 16, sw: 1, wd: 0.24, ey: 0, ho: 0, nb: 3, or: 1, up: 0.5, uh: 0.2, sk: 20, tw: 0.7, heap: 0.7, lies: 1 }], [40, { heap: 1, H: 0, nb: 0, sk: 20, lies: 1, bits: [[0, -9, 6.4, 150], [1, 3, 8, 160], [0, 13, 4.6, 20], [1, -16, 3, 12], [0, 3, 3, 200]] }]] },
};
const slate = (i) => { const s = stage({ w: 8, h: 26, n: 4 }, { name: 'slate', j: i }), c = clay(s), o = s.P([0, -20]).map(Math.round); c.body({ f: slab([[-5, -2.8], [4, -3], [5.4, 0.6], [1, 3.2], [-4.4, 2.4]], 1.1, 0.4), at: [0, -20, 0], turn: [18, i * 90 + 8, 20], mid: [0, 0, 0], r: 7, R: SL, d: 1, lo: 2, th: STUFF.stone, id: 1, tone: ({ x, y }) => (x > 3.4 || Math.abs(x * 0.4 + y) < 0.4 ? -1 : 0) }); c.bake(); const L = s.frame.img; L.outline(INK); return { img: L, ox: o[0], oy: o[1] }; };
export const bakeKind = (only) => ({ ...bakeTable(K, paint, casts(TABLE), only), shots: { slate: [0, 1, 2, 3].map(slate) } });
void ball;
