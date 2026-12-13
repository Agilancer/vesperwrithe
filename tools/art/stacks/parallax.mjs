// The Long Library: the parallax group (see index.mjs): 36 seamless 512 px strips (24 opaque back walls, 12 silhouettes with alpha above).
import * as A from './_parallax_a.mjs';
import * as B from './_parallax_b.mjs';
import * as C from './_parallax_c.mjs';
import * as D from './_parallax_d.mjs';
import * as F from './_parallax_e.mjs';
import * as G from './_parallax_f.mjs';
export const ITEMS = [
  { k: 'bay_ranks', title: 'Oak bookcase bays floor to frieze with brass shelf-mark plaques', paint: A.bayRanks },
  { k: 'gallery_tiers', title: 'Two storeys of cases, a gallery on oak posts, a turned balustrade', paint: A.galleryTiers },
  { k: 'rolling_ladders', title: 'Cases to the cornice, a brass rail and three rolling ladders', paint: A.rollingLadders },
  { k: 'brick_alcoves', title: 'Brick wall of round-arched shelved alcoves with bracket lamps', paint: A.brickAlcoves },
  { k: 'pigeonholes', title: 'Oak pigeonholes of scrolls, tied packets and brass tags', paint: A.pigeonholes },
  { k: 'card_wall', title: 'Catalogue cabinets of drawers with brass pulls and label cards', paint: A.cardWall },
  { k: 'map_wall', title: 'Maps on rods from a brass picture rail over map chests', paint: B.mapWall },
  { k: 'leather_panels', title: 'Tooled leather panels, gilt borders and a frieze of dummy book-backs', paint: B.leatherPanels },
  { k: 'carrels', title: 'Oak reading carrels with desks, lamps and chairs before the cases', paint: B.carrels },
  { k: 'clerestory', title: 'A band of stone lancets with moonlight on the cases below', paint: B.clerestory },
  { k: 'skylight_iron', title: 'Cast-iron columns and round-headed glazing on the night sky over the cases', paint: C.skylightIron },
  { k: 'globe_hall', title: 'Three great globes on turned stands before a green damask wall', paint: C.globeHall },
  { k: 'heaped_archive', title: 'Overflowing cases with floor piles, crates, bundles and a book trolley', paint: C.heapedArchive },
  { k: 'spiral_stairs', title: 'Iron spiral stairs with 16 px risers climbing through a gallery floor', paint: C.spiralStairs },
  { k: 'lamp_tables', title: 'Long reading tables with lamps of three makes, books, ink and a glass', paint: C.lampTables },
  { k: 'celestial_wall', title: 'A painted star-chart wall with zodiac discs over low shelving', paint: C.celestialWall },
  { k: 'type_cases', title: 'Compositor frames of type cases, shallow type drawers and drying sheets', paint: D.typeCases },
  { k: 'bindery', title: 'Bookbinder benches: hides on a rod, a sewing frame, a nipping press, a tool board', paint: D.bindery },
  { k: 'iron_tiers', title: 'Three storeys of cast-iron stacks on glass-block floors', paint: D.ironTiers },
  { k: 'record_vault', title: 'Brick vault bays of tied bundles and labelled boxes on stone shelves', paint: D.recordVault },
  { k: 'window_seats', title: 'Pointed windows with oak window seats and drawn velvet curtains between cases', paint: F.windowSeats },
  { k: 'nave_arcade', title: 'A round stone arcade of the nave: farther aisles of cases beyond, oculi above', paint: F.nave },
  { k: 'portrait_row', title: 'Oval portraits of librarians on cords, busts on brackets, low shelves', paint: F.portraitRow },
  { k: 'chained_press', title: 'Medieval presses: books chained to rods, slope desks with a chained volume', paint: F.chainedPress },
  { k: 'sil_ranks', title: 'Far bookcase tops of unlike height with ladders and a stray stack', paint: G.silRanks },
  { k: 'sil_gallery', title: 'A far gallery rail on posts, hung lamps and a flight of 16 px steps', paint: G.silGallery },
  { k: 'sil_chandeliers', title: 'Hoop chandeliers of candle cups on chains from an oak beam', paint: G.silChandeliers },
  { k: 'sil_domes', title: 'Far reading-room domes on drums with ribs, lit panes and lanterns', paint: G.silDomes },
  { k: 'sil_globes', title: 'Globes, an armillary, an orrery and a telescope on their stands', paint: G.silGlobes },
  { k: 'sil_bridges', title: 'Case towers joined by oak-arched footbridges with balustrades and lamps', paint: G.silBridges },
  { k: 'sil_heaps', title: 'Heaps and a leaning tower of books, a crate and a ladder', paint: G.silHeaps },
  { k: 'sil_lecterns', title: 'Lecterns, busts on columns and a tall-case clock', paint: G.silLecterns },
  { k: 'sil_spirals', title: 'Far spiral stairs and four-storey iron stack towers', paint: G.silSpirals },
  { k: 'sil_ribs', title: 'Pointed arch ribs of the aisles with tie beams and hung lamps', paint: G.silRibs },
  { k: 'sil_ladderways', title: 'Case ranks with rolling ladders on a rail and wheeled steps', paint: G.silLadderways },
  { k: 'sil_press', title: 'A screw press, rolled-map rack, bell on a bracket and a book wheel', paint: G.silPress },
];
