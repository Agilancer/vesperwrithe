// Local changes to rooms grown from the city and castle plans. Place them
// before the editor's overrides. All measurements are in world tiles.
import { TILE, T } from '../rooms.js';

export const hasGallery = (id) => !!galleries[id];
// The bays of a grown room's plate set by hand ([kind, centre column, row], as r.plateHand in src/plates.js), known
// before its stair is planned, so the stair keeps off them.
export const plateHands = {
};
// Decoration only. Keeping these out of galleries leaves hasGallery and the
// seeded ledges alone. The banner feet use floor rows, the chains use soffits.
const watchColours = {
  ramparts_7v: [['extras/ex_mast', 12, 15], ['spire:large/lg_banner', 48, 15]],
  ramparts_7y: [['scenery/sf_lanyard', 44, 23], ['scenery/sc_halyard', 50, 2, 'top']],
  ramparts_7z: [['scenery/sw_stump', 5.25, 9, 'top'], ['scenery/sf_lanyard', 13, 23]],
  ramparts_88: [['extras/ex_mast', 41, 23], ['scenery/sc_halyard', 63, 2, 'top']],
  ramparts_8h: [['scenery/sf_lanyard', 28, 20], ['extras/ex_mast', 92, 20]],
};

export function fitGallery(r) {
  for (const [ref, x, y, at] of watchColours[r.id] || []) {
    (r.props ??= []).push({ ref, x: x * TILE, y: y * TILE, ...(at ? { at } : {}) });
  }
  const design = galleries[r.id];
  if (!design) return;
  function ledge(left, right, row, kind) {
    r.plat(left, right, row);
    if (!kind) return;
    const span = { left, right, kind };
    (r.pl ??= {})[left + ',' + row] = kind;
    r.gallery ??= {};
    for (let x = left; x <= right; x++) r.gallery[row * r.w + x] = span;
  }
  function prop(name, x, y, dim = 0) {
    (r.props ??= []).push({ ref: name.includes('/') ? name : 'scenery/' + name, x: x * TILE, y: y * TILE, dim });
  }
  design(r, ledge, prop);
}

// Keep the original sentry and encounter data, changing only its footing.
function stand(r, kind, x, y = 23) {
  const foe = r.ents.find(e => e.type === 'foe' && e.kind === kind);
  if (foe) Object.assign(foe, { x: x * TILE + 8, y: y * TILE });
}

function clearSteps(r, first, last) {
  for (let y = first; y <= last; y += 3) for (let x = 15; x <= 24; x++) {
    if (r.at(x, y) === T.PLAT && !r.bm[y * r.w + x]) r.set(x, y, T.AIR);
  }
}

function furnish(r, k, x, y) {
  r.feats.push({ atlas: 'deco_' + r.theme, k, x: x * TILE, y: y * TILE, layer: 'over' });
}

const galleries = {

  // Clock. Climb from the winder up to the high escapement.
  clock_76(r, ledge) {
    ledge(9, 14, 17);
    ledge(17, 24, 12);
    ledge(27, 31, 16);
    r.decoClear = (x, y, k) => k === 'winder' || (k === 'wallClock' && x < 20);
    furnish(r, 'winder', 11, 17);
    furnish(r, 'bigGear', 21, 12);
    furnish(r, 'weights', 30, 16);
    stand(r, 'gargoyle', 23, 21);
  },
  clock_6r(r) { stand(r, 'gargoyle', 28); },

  // Observatory. A refractor is set against the east lancet.
  observatory_7o(r, ledge) {
    ledge(13, 19, 17);
    ledge(22, 29, 12);
    r.decoClear = (x, y, k) => k === 'planets' && x > 21;
    furnish(r, 'quadrant', 15, 17);
    furnish(r, 'books', 18, 17);
    furnish(r, 'refractor', 27, 12);
    furnish(r, 'armillary', 23, 21);
  },

  // Ramparts. The engine spans the piers between the two hatches.
  ramparts_7z(r, ledge) {
    ledge(27, 33, 19);
    ledge(35, 44, 14);
    ledge(47, 51, 18);
    r.feats.push({ k: 'col', x: 30 * TILE, y0: 19 * TILE, y1: 23 * TILE },
      { k: 'col', x: 49.5 * TILE, y0: 18 * TILE, y1: 23 * TILE });
    furnish(r, 'shot', 31, 19);
    furnish(r, 'catapult', 40, 14);
    furnish(r, 'spears', 50, 18);
  },


  // Spire. Take the high crossing above the bone pillar or stay on the aisle.
  spire_9x(r, ledge) {
    ledge(62, 67, 19);
    ledge(70, 78, 14);
    ledge(81, 85, 11);
    ledge(88, 92, 16);
    furnish(r, 'kneeler', 66, 19);
    furnish(r, 'boneThrone', 73, 14);
    furnish(r, 'urn', 84, 11);
    furnish(r, 'roses', 90, 16);
  },
};
