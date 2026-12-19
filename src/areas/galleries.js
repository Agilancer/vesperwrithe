// Local changes to rooms grown from the city and castle plans. Place them
// before the editor's overrides. All measurements are in world tiles.
import { TILE } from '../rooms.js';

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
};
