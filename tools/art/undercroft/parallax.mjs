// The Undercroft: the parallax group (see index.mjs for the contract): 30 seamless 512 px strips of the vintner's cellars.
import * as A from './_parallax_a.mjs';
import * as B from './_parallax_b.mjs';
import * as C from './_parallax_c.mjs';
import * as D from './_parallax_d.mjs';
import * as F from './_parallax_e.mjs';
import * as G from './_parallax_f.mjs';
export const ITEMS = [
  { k: 'brick_arcade', title: 'Segmental brick arcade on stone piers', paint: A.brickArcade },
  { k: 'cask_cradles', title: 'Ranks of casks stacked in oak bays', paint: A.caskCradles },
  { k: 'bottle_bins', title: 'Brick-and-oak bottle bins', paint: A.bottleBins },
  { k: 'larder_shelves', title: 'The dairy larder: cheese, butter, crocks', paint: A.larderShelves },
  { k: 'smokehouse', title: 'The smokehouse: hams over embers', paint: A.smokehouse },
  { k: 'cooperage_loft', title: 'The cooperage loft: staves, hoops, a cask being raised', paint: B.cooperageLoft },
  { k: 'cistern_arches', title: 'Groin-vaulted cistern on columns in black water', paint: B.cisternArches },
  { k: 'pier_hall', title: 'Hall of piers in three depths', paint: B.pierHall },
  { k: 'vista_vaults', title: 'Three arched vistas down receding vaults', paint: B.vistaVaults },
  { k: 'hatch_light', title: 'Moonlight through the cellar hatch', paint: B.hatchLight },
  { k: 'pipework_wall', title: 'The racking room: bronze pipes, cocks and gauges', paint: B.pipeworkWall },
  { k: 'bin_doors', title: 'Vault doors in a thick brick wall', paint: C.binDoors },
  { k: 'areaway_grilles', title: 'Barred street-level lights, moonlight slanting in', paint: C.areawayGrilles },
  { k: 'fungus_beams', title: 'The mushroom cellar: rotted beams, bracket fungus, troughs', paint: C.fungusBeams },
  { k: 'carved_tuns', title: 'Three great tuns with carved heads', paint: C.carvedTuns },
  { k: 'sack_stacks', title: 'Stepped stacks of lying sacks', paint: C.sackStacks },
  { k: 'salt_vault', title: 'The salt store: heaped bins and rock-salt slabs', paint: C.saltVault },
  { k: 'root_ceiling', title: 'Earth ceiling hung with roots', paint: D.rootCeiling },
  { k: 'cobweb_beams', title: 'Oak beams with a web in every bay', paint: D.cobwebBeams },
  { k: 'gantry_pulleys', title: 'Two gantries: cask in a sling, a basket hoist', paint: D.gantryPulleys },
  { k: 'cask_silhouettes', title: 'Near-black ranks of casks and a tun', paint: D.caskSilhouettes },
  { k: 'hung_stores', title: 'Joists hung with onions, herbs, hams and apples', paint: D.hungStores },
  { k: 'lantern_ribs', title: 'Rib-vaulted ceiling with bosses and lanterns', paint: D.lanternRibs },
  { k: 'dray_row', title: 'A loaded dray, a handcart and a tun on a sledge', paint: F.drayRow },
  { k: 'demijohn_row', title: 'Wicker-cased demijohns on a slatted rack', paint: F.demijohnRow },
  { k: 'lime_stalactites', title: 'Lime straws and curtains under the brick vault', paint: F.limeStalactites },
  { k: 'vat_row', title: 'Open fermenting vats under their foaming must', paint: F.vatRow },
  { k: 'press_row', title: 'A screw press and a beam press with its stone', paint: F.pressRow },
  { k: 'spice_drawers', title: 'Oak drawer-cabinets with brass pulls', paint: F.spiceDrawers },
  { k: 'ice_store', title: 'The ice store: blocks in sawdust, tongs and hooks', paint: F.iceStore },
  { k: 'tasting_hall', title: 'The tasting counter: tankards, slates, a decanter', paint: G.tastingHall },
  { k: 'still_room', title: 'Copper pot-stills on brick furnaces', paint: G.stillRoom },
  { k: 'crate_wall', title: 'Stacked slatted crates of bottles in straw', paint: G.crateWall },
  { k: 'pickle_shelves', title: 'Shelves of preserving jars in coloured glass', paint: G.pickleShelves },
  { k: 'floor_clutter', title: 'Ladders, buckets and a barrow in silhouette', paint: G.floorClutter },
  { k: 'chain_hooks', title: 'Vault beam hung with chains, hooks and tackle', paint: G.chainHooks },
];
