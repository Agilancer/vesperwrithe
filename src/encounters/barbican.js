// The Barbican: who stands in its rooms, and what moves in them (src/encounters/index.js). The rooms are in the order he meets them.
// Its own machine is the arrow slit and the loose flag that looses it, taught on the gate tower's guard gallery and crossed on the floor over it; it borrows
// the hoist: the shot-hoist of the hoarding, the water-drawers' bucket in the cistern.
export default {
  barbican_1: { why: 'climb: the ward\'s yard: along the paving, spear and sword under the guardhouse arches and a shield past the ballista, or up over the wall by the stairs three bows and the hoarding hold; the shot-hoist by the brazier is the quick way up',
    foes: [['redspear', 38, 48], ['wallarcher', 58, 41], ['redsword', 72, 48], ['wallarcher', 86, 32], ['redspear', 111, 23], ['wallarcher', 121, 23], ['redsword', 123, 48], ['snatcher', 135, 48], ['redspear', 78, 48], ['redshield', 128, 48], ['redsword', 105, 23]],
    grid: (r, K) => { K.air(100, 23, 101, 23); if (r.scen) r.scen.gins = 1; },
    gins: [{ k: 'lift', x: 100, y: 47.7, w: 2, dx: 0, dy: -24.7, sp: 2, wait: 1, top: 17, skin: 'oak' }] },
  barbican_5: { why: 'climb: the gate tower, storey by storey, a guard at the foot of each flight and never on it: the first loose flag on the guards\' gallery with nobody by, the next behind him with a halberd before him; a watchman and a spear on the floor between; the reeve in the loft keeps the pay chest',
    foes: [['redhalberd', 26, 98], ['watchman', 14, 73], ['redhalberd', 14, 48], ['redbow', 31, 36], ['redspear', 21, 73]],
    grid: (r, K) => { const c = r.ents.find((e) => e.type === 'chest'); c.x = 34 * 16 + 8; c.y = 23 * 16; },
    gins: [{ k: 'darts', x: 0, y: 83, dir: 1, plate: [16, 85] }, { k: 'darts', x: 39, y: 46, dir: -1, plate: [22, 48] }] },
  barbican_e: { why: 'rest: the wayring under the corner turret', calm: 1, foes: [] },
  barbican_a: { why: 'ride: the drawers\' bucket up from the broken pier, over the black water, to the gallery the bow holds and the chest behind him; the sure road is past the watch at the stairhead and down the great stair, a guard on its landing',
    foes: [['snatcher', 18, 23], ['redspear', 25, 23], ['redsword', 29, 23], ['redspear', 50, 35], ['redbow', 73, 19]],
    grid: (r, K) => { K.plat(67, 78, 19, 'stone'); const c = r.ents.find((e) => e.type === 'chest'); c.x = 76 * 16 + 8; c.y = 19 * 16; c.far = true; },
    gins: [{ k: 'lift', x: 63, y: 31, w: 4, dx: 0, dy: -12, sp: 1.4, wait: 1, skin: 'oak' }] },
  barbican_2: { why: 'hold: the toll-keepers: one on the loft over the counter with his strongbox, one with knives among the ledgers under it', foes: [['redsword', 31, 13], ['knifeman', 22, 23]] },
  barbican_f: { why: 'rest: the keepers\' font', calm: 1, foes: [] },
  barbican_3: { why: 'rest: the wall-walk in the wind, a font, and the Bull behind the west door', calm: 1, foes: [] },
  barbican_b: { why: 'climb: two turns down round the counterweights: a spear on the upper landing, a thief on the lower, the side changing', foes: [['redspear', 35, 23], ['snatcher', 9, 36]] },
  barbican_h: { why: 'rest: walled up and forgotten', calm: 1, foes: [] },
  barbican_i: { why: 'rest: walled up and forgotten', calm: 1, foes: [] },
  barbican_9: { why: 'dodge: one knife-thrower at the dead end of the smugglers\' passage, the whole length of it his lane', foes: [['knifeman', 26, 23]] },
  barbican_c: { why: 'the Capstan Bull', calm: 1, foes: [] },
  barbican_g: { why: 'rest: the wayring at the smugglers\' end', calm: 1, foes: [] },
  barbican_4: { why: 'rest: the sally port\'s winch over its trap, and nobody at it: the way down to the Rookeries', calm: 1, foes: [] },
  barbican_d: { why: 'rest: what the Bull kept', calm: 1, foes: [] },
};
