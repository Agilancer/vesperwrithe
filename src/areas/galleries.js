// Local changes to rooms grown from the city and castle plans. Place them
// before the editor's overrides. All measurements are in world tiles.
import { TILE, T } from '../rooms.js';

export const hasGallery = (id) => !!galleries[id];
export function fitGallery(r) {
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
  // Reach the loggia from either the floating crystals or the eastern roof.
  magesrise_2(r, ledge, prop) {
    ledge(55, 58, 20, 'mrp_hover_stone_a');
    ledge(59, 64, 16, 'mrp_loggia_balcony');
    ledge(68, 71, 13, 'mrp_hover_stone_b');
    prop('bgobj/mrb_blasted_tower', 77, 23, 0.36);
    prop('extras/ex_loggia_colonnettes', 63.5, 23, 0.16);
    prop('sf_scroll_urn', 61, 16);
    prop('sf_staff_tub', 53, 23);
  },
  // A garden stair to the coach house. The treasure stays in view from the street.
  dukesrow_2(r, ledge, prop) {
    ledge(73, 77, 20, 'drp_hedge_planter');
    ledge(80, 86, 16, 'drp_balcony');
    ledge(89, 94, 13, 'drp_coach_eave');
    prop('bgobj/drb_coach_house', 89, 23, 0.38);
    prop('extras/ex_gilt_string', 75.5, 23);
    prop('sf_cone_vase', 81, 16);
    prop('sf_toppled_urn', 86, 23);
    const chest = r.ents.find(e => e.type === 'chest' && e.x === 92 * TILE + 8);
    if (chest) chest.y = 13 * TILE;
  },
  // A sentry's way back onto the archer gallery from the east.
  approach_5(r, ledge, prop) {
    ledge(43, 47, 18, 'app_pavise_deck');
    ledge(50, 54, 20, 'app_guard_pier');
    prop('bgobj/apb_retaining_arches', 37, 23, 0.46);
    prop('extras/ex_kerb_bollard', 52.5, 23, 0.15);
    prop('sf_shield_stake', 45, 18);
    prop('sf_banner_pole', 56, 23);
  },

  // Aqueduct. A high lock beam keeps the hatch below the sluice clear.
  aqueduct_33(r, ledge, prop) {
    ledge(10, 16, 18, 'mossy_corbel');
    ledge(18, 22, 14, 'lock_beam');
    ledge(25, 30, 17, 'sluice_sill');
    prop('bgobj/great_sluice', 20, 23, 0.4);
    prop('wooden_bucket', 26, 17);
    stand(r, 'grotesque', 25);
    const box = r.ents.find(e => e.type === 'chest');
    if (box) box.y = 18 * TILE;
  },
  aqueduct_36(r) { stand(r, 'grotesque', 28); },
  aqueduct_3e(r) { stand(r, 'bellhermit', 28); },

  // Ossuary. Descend around the rib cage and ascend by the lion
  // tomb. The last slab faces the hole once Grave Dive opens it.
  ossuary_3h(r, ledge, prop) {
    clearSteps(r, 26, 44);
    ledge(23, 30, 44, 'osp_sarcophagus_row');
    ledge(14, 20, 40, 'osp_bone_cornice');
    ledge(9, 14, 35, 'osp_loculus_lip');
    ledge(17, 22, 30, 'osp_pilgrim_landing');
    r.decoClear = (x, y) => y >= 34 && x >= 6 && x <= 22;
    prop('bgobj/osb_lion_sarcophagus', 11, 48, 0.13);
    prop('sf_bone_lamp', 29, 44);
  },
  ossuary_3m(r) { stand(r, 'mold', 13); },

  // Armoury. Work back up the flanks of a siege tower, past the
  // sword barrel and the archers' supply rail.
  armoury_40(r, ledge, prop) {
    clearSteps(r, 26, 44);
    ledge(11, 18, 43, 'ingots');
    ledge(20, 26, 39, 'platedeck');
    ledge(26, 31, 34, 'mailrail');
    ledge(16, 22, 29, 'lancebridge');
    prop('bgobj/siegetower', 26, 48, 0.4);
    prop('sword_barrel', 12.5, 43);
  },
  armoury_4d(r) { stand(r, 'chestmimic', 12); },

  // Conservatory. Cross a broken palm to the cistern before
  // doubling back along the pipes to the hatch.
  conservatory_4t(r, ledge, prop) {
    clearSteps(r, 5, 20);
    ledge(10, 15, 19, 'cvp_potting_bench');
    ledge(15, 21, 15, 'cvp_gallery_scroll');
    ledge(24, 30, 11, 'cvp_cistern_rim');
    ledge(15, 21, 7, 'cvp_pipe_catwalk');
    prop('bgobj/cvb_broken_palm', 11, 23, 0.57);
    prop('bgobj/cvb_water_tower', 28, 23, 0.4);
    stand(r, 'seedspitter', 27);
  },

  // Menagerie. The keeper ascends by the feed station and crosses
  // the top of the gate under the high perches.
  menagerie_58(r, ledge, prop) {
    clearSteps(r, 5, 20);
    ledge(24, 29, 19, 'mnp_feed_platform');
    ledge(16, 22, 14, 'mnp_cage_roof');
    ledge(10, 14, 10, 'mnp_perch_beam');
    ledge(16, 19, 7, 'mnp_keeper_gallery');
    r.decoClear = x => x >= 11 && x <= 27;
    prop('bgobj/mnb_elephant_arch', 19, 23, 0.38);
    prop('sf_snake_basket', 28, 19);
    stand(r, 'seedspitter', 13);
  },

  // Mirrors. A silver balcony faces the remains of a tall frame.
  mirrors_64(r, ledge, prop) {
    ledge(10, 14, 19, 'mip_glass_block_balcony');
    ledge(25, 30, 17, 'mip_fallen_frame');
    r.decoClear = (x, y, k) => x >= 9 && x <= 30 && k !== 'girandole';
    prop('bgobj/mib_pier_glasses', 20, 20, 0.38);
    prop('sf_scrying_bowl', 12, 19);
    stand(r, 'chestmimic', 27);
  },
  mirrors_5x(r) { stand(r, 'chestmimic', 49); },

  // Foundry. The sounding frame straddles the raised casting bed.
  foundry_6j(r, ledge, prop) {
    ledge(12, 17, 17, 'fop_charging_platform');
    ledge(21, 28, 13, 'fop_crane_runway');
    r.decoClear = (x, y) => x >= 11 && x <= 28 && y >= 10;
    prop('bgobj/fob_test_frame', 20, 21, 0.34);
    prop('sf_crucible_rack', 14, 17);
  },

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

  // Oubliette. Pass the cage lift and the broken ledge to the grate.
  oubliette_8v(r, ledge, prop) {
    clearSteps(r, 5, 20);
    ledge(21, 28, 19, 'drainsill');
    ledge(13, 18, 14, 'rubbleshelf');
    ledge(19, 25, 8, 'hatchleaf');
    r.decoClear = (x, y) => x >= 17 && x <= 27 && y >= 8;
    prop('bgobj/cage_lift', 22, 23, 0.38);
    prop('shelf_bowls', 15, 14);
    stand(r, 'mold', 66);
  },
  oubliette_8r(r) { stand(r, 'mold', 28); },

  // Keep. The herald's walk connects the two crown niches.
  keep_9b(r, ledge, prop) {
    ledge(13, 17, 19, 'lion_bench');
    ledge(28, 34, 11, 'minstrel_front');
    r.feats = r.feats.filter(f => f.k !== 'feat4' && !(f.k === 'feat1' && f.x === 14.5 * TILE));
    r.decoClear = (x, y, k) => k === 'pavise' && x >= 28 && x < 35;
    for (const x of [13.5, 17.5]) r.feats.push({ k: 'col', x: x * TILE, y0: 19 * TILE, y1: 23 * TILE });
    prop('bgobj/herald_stand', 31, 23, 0.34);
    prop('charter_rack', 33, 11);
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
