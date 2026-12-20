// Roster
// par_curtain · Curtain walk · 512x216 · the west brattice overlooks a postern
// par_round · North turret · 512x240 · lead dome above the curtain
// par_return · Inner stair · 512x240 · a return to the higher ward
// par_wound · Herringbone breach · 512x184 · the facing has peeled away
// par_scorched · Last pass · 512x192 · scorch climbs over the crenels
// par_loft · Alarm tower · 512x248 · the long bell rope descends to the gate
// par_rear · Rear court · 512x216 · open gateway and hoist loft
// par_storeys · Inside the tower · 512x232 · guard stages over a well
// par_gallery · Brattice within · 512x168 · the shutters are raised over the drop
// par_bridge · Between towers · 512x202 · the high wall walk
// par_roost · The roost · 512x223 · the west tower has lost its cap
import { strip } from './_parallax_kit.mjs';

export const ITEMS = [
  strip(
    'par_curtain',
    'Curtain walk — the west brattice overlooks a postern',
    216,
    'room',
    ({ rubble, W, battlement, hoard, arch }) => {
      rubble(0, 92, W, 124);
      battlement(0, 88, W);
      hoard(28, 20, 5);
      arch(418, 147, 25, 69);
    },
  ),

  strip('par_round', 'North turret — lead dome above the curtain', 240, 'room', ({ rubble, W, battlement, tower, claw }) => {
    rubble(0, 159, W, 86);
    battlement(0, 160, W);
    tower(176, 108, 86, 90);
    tower(395, 163, 42, 65);
    claw(182, 163);
  }),

  strip('par_return', 'Inner stair — a return to the higher ward', 240, 'room', ({ rubble, W, T, arch, stair, box, S, post }) => {
    rubble(0, 0, W, T);
    arch(367, 28, 22, 74);
    stair(122, 239, 20);
    box(342, 99, 75, 11, S);
    post(405, 106, 12, 132, S);
    arch(62, 161, 22, 79);
  }),

  strip(
    'par_wound',
    'Herringbone breach — the facing has peeled away',
    184,
    'room',
    ({ rubble, W, T, each, hypot, dice, rod, S, turf }) => {
      rubble(0, 0, W, T);
      each(13, (i) =>
        each(14, (j) => {
          let x = 104 + 16 * i,
            y = 9 + j * 13;
          if (hypot(x - 189, y - 114) < dice(72, 113)) rod(x, y, x + 16, y + (i % 2 ? 9 : -9), 12, S, dice(1, 3));
        }),
      );
      turf(3, 182, 278, 17);
    },
  ),

  strip('par_scorched', 'Last pass — scorch climbs over the crenels', 192, 'room', ({ rubble, W, battlement, scorch, claw }) => {
    rubble(0, 55, W, 143);
    battlement(0, 53, W);
    scorch(279, 166, 86);
    claw(287, 78, 71);
    claw(95, 126, 40);
    scorch(43, 153, 32);
  }),

  strip('par_loft', 'Alarm tower — the long bell rope descends to the gate', 248, 'room', ({ tower, loft, rod, O, rubble }) => {
    tower(290, 109, 76, 0);
    loft(290, 25, 135, 20);
    rod(313, 98, 313, 245, 4, O);
    rubble(0, 181, 213, 71);
    rubble(366, 181, 146, 71);
  }),

  strip('par_rear', 'Rear court — open gateway and hoist loft', 216, 'room', ({ rubble, W, T, arch, hoard, tower }) => {
    rubble(0, 0, W, T);
    arch(214, 106, 57, 110);
    hoard(120, 6, 3);
    tower(428, 48, 51, 42);
  }),

  strip(
    'par_storeys',
    'Inside the tower — guard stages over a well',
    232,
    'room',
    ({ masonry, W, T, S, each, post, O, rod, box, shutter, I, stair }) => {
      masonry(0, 0, W, T, S, 1, 21);
      each(3, (i) => {
        let x = 34 + i * 159;
        post(x, 0, 9, T, O);
        rod(x, 128, x + 57, 79, 10, O);
        box(x - 20, 73, 142, 11, O);
        if (i !== 1) shutter(x + 49, 12, 45, 54);
      });
      each(11, (i) => {
        let x = 332 - i * 11;
        box(x, 143 - 7 * i, 14, 7, I);
        box(x, 150 - 7 * i, 12, 7, S);
      });
      box(225, 73, 44, 8, O);
      box(345, 148, 49, 9, O);
      stair(221, 231, 12);
      rod(343, 186, 384, 155, 8, O);
    },
  ),

  strip(
    'par_gallery',
    'Brattice within — the shutters are raised over the drop',
    168,
    'room',
    ({ each, plank, T, box, I, rect, Y, shutter, rod, O, W }) => {
      each(32, (i) => plank(i * 16 - 4, 0, 16, T));
      each(4, (i) => {
        let x = 22 + 128 * i;
        box(x, 24, 90, 63, I);
        rect(x + 4, 29, 81, 55, Y[2]);
        if (i % 3) shutter(x + 5, 29, 80, 55);
        rod(x, 92, x + 88, 158, 9, O);
      });
      box(0, 86, W, 12, O);
    },
  ),

  strip('par_bridge', 'Between towers — the high wall walk', 202, 'room', ({ rubble, W, battlement, tower, arch }) => {
    rubble(0, 104, W, 98);
    battlement(0, 104, W);
    tower(95, 56, 50, 45);
    tower(400, 82, 68, 0);
    arch(252, 149, 57, 53);
  }),

  strip(
    'par_roost',
    'The roost — the west tower has lost its cap',
    223,
    'room',
    ({ rubble, W, battlement, tower, nest, claw, turf }) => {
      rubble(0, 147, W, 76);
      battlement(0, 148, W);
      tower(313, 85, 93);
      nest(203, 93, 213, 67);
      claw(345, 114, 66);
      turf(67, 159, 62, 12);
    },
  ),
];
