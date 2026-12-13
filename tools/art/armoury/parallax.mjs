// The Armoury's parallax strips: 30 seamless 512 px bands (20 opaque back-walls, 10 alpha silhouettes) that wrap left-right.
import * as A from './_parallax_a.mjs';
import * as B from './_parallax_b.mjs';
import * as C from './_parallax_c.mjs';
export const ITEMS = [
  { k: 'arms_bays', title: 'Blind arcade of arms-hall bays', paint: A.armsBays },
  { k: 'hammer_trusses', title: 'Hammer-beam trusses', paint: A.hammerTrusses },
  { k: 'slit_curtain', title: 'Arrow-slit curtain wall', paint: A.slitCurtain },
  { k: 'banner_gallery', title: 'Gallery of hung banners', paint: A.bannerGallery },
  { k: 'forge_row', title: 'Row of forges', paint: A.forgeRow },
  { k: 'shield_boards', title: 'Shield boards', paint: A.shieldBoards },
  { k: 'armour_niches', title: 'Armour stands in niches', paint: A.armourNiches },
  { k: 'barrack_rafters', title: 'Barrack rafters and lamps', paint: B.barrackRafters },
  { k: 'cask_vault', title: 'Vaulted cellar of casks and shot', paint: B.caskVault },
  { k: 'chain_pulleys', title: 'Chains and pulley beams', paint: B.chainPulleys },
  { k: 'stable_stalls', title: 'Row of horse stalls', paint: B.stableStalls },
  { k: 'parade_wall', title: 'Parade-yard crenelled wall', paint: B.paradeWall },
  { k: 'knight_frieze', title: 'Frieze of marching knights', paint: B.knightFrieze },
  { k: 'iron_grilles', title: 'Iron grilles over embers', paint: B.ironGrilles },
  { k: 'far_colonnade', title: 'Far colonnade of piers and arches', paint: C.farColonnade },
  { k: 'trophy_wall', title: 'Oak trophy wall', paint: C.trophyWall },
  { k: 'smithy_pegboard', title: 'Smithy tool wall', paint: C.smithyPegboard },
  { k: 'bow_racks', title: 'Bowyer racks', paint: C.bowRacks },
  { k: 'tapestries', title: 'Heraldic tapestries', paint: C.tapestries },
  { k: 'lancet_windows', title: 'Stained lancet windows', paint: C.lancets },
];
