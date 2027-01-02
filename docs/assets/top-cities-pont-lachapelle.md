# Pont Lachapelle

Original procedural exterior, Montréal / Laval, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Twin bridges of route 117 over the Rivière des Prairies between Montréal and Laval: a riveted steel cantilever truss of 1930 whose top chord rises to a peak over each river pier, and beside it three white-grey steel tied arches of 1976, the middle one 26 m above the river, both on the same long piers.

- [Pont Lachapelle, Wikipédia](https://fr.wikipedia.org/wiki/Pont_Lachapelle)
- [Lachapelle Bridge, Wikipedia](https://en.wikipedia.org/wiki/Lachapelle_Bridge)
- [OSM carriageways (ways 1594380969, 1594380968, 94780933, 5028806)](https://www.openstreetmap.org/way/1594380969)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Pont Lachapelle.JPG — Stéphane Batigne — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lachapelle.JPG)
- [Pont Lachapelle (Ahuntsic-Cartierville).jpg — Parcours riverain Montréal — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lachapelle_%28Ahuntsic-Cartierville%29.jpg)
- [Pont Lachapelle, structure d'amont.jpg — Laurent Bélanger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lachapelle,_structure_d'amont.jpg)
- [Pont Lachapelle, vu depuis l'est.jpg — Laurent Bélanger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lachapelle,_vu_depuis_l'est.jpg)
- [Pont Lachapelle, vu depuis l'Île Paton.jpg — Laurent Bélanger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lachapelle,_vu_depuis_l'%C3%8Ele_Paton.jpg)
- [Pont Lachapelle, écart entre les deux structures.jpg — Laurent Bélanger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lachapelle,_%C3%A9cart_entre_les_deux_structures.jpg)
- [Pont Lachapelle 01.JPG — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lachapelle_01.JPG)
- [Pont Lachapelle, structure d'aval.jpg — Laurent Bélanger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lachapelle,_structure_d'aval.jpg)
- [Pont Lachapelle, vu depuis l'ouest.jpg — Laurent Bélanger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lachapelle,_vu_depuis_l'ouest.jpg)
- [Pont Lachapelle, vu depuis Montréal.jpg — Laurent Bélanger — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Lachapelle,_vu_depuis_Montr%C3%A9al.jpg)
- [Vue de la voie nord du pont Lachapelle.JPG — Ralphw — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_de_la_voie_nord_du_pont_Lachapelle.JPG)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.72833, 45.53306]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Spans | 69 + 127 + 68 m | piers and end posts on the aerial picture |
| Old truss | planes 11.9 m apart, 0.5 m towards the middle of the bridge so that the third mapped lane stays clear, peaks 20.3 m, middle 14.1 m, 27 panels | LiDAR sections, aerial picture |
| Arches | planes 13.5 m apart, tops 16.8, 26 and 16.6 m | LiDAR |
| Road | 5.95 m over the river datum in the middle | LiDAR |
| Carriageways | 3 lanes each, 10.3 and 11 m wide; 14 m on the first downstream ramp | aerial picture; OSM lanes=3 |

No provider building is replaced. The bridge has no provider building.

## Modelling choices and limits

One profile carries both one-way carriageways, so the road fitting has two road edges with a 12 m gap. Every truss member is a closed bar that ends at a panel point; hangers end in the rib and in the tie.

Rivets, lattice faces and gusset plates are left out. The panel layout is read from the aerial picture; the exact member sizes are estimated from photographs. The access ramps on both banks are flat-map ramps, not the real street levels: the deck reaches 3.3 and 3.5 m at the two end piers, where LiDAR reads 4 m, so that the ramps can end before the side streets join. On the ramps the two carriageways follow the mapped lanes, which swing away from the bridge’s line at both ends.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks pont-lachapelle`
- Focused test: `node --test src/peregrine/landmarks/top-cities/pont-lachapelle/pont-lachapelle.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids pont-lachapelle --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18,908 | 8 | 608,364 |
| far | 8,160 | 8 | 281,820 |

**Cityscape: the road lies on the deck, with a ramp down to the flat street at each end. Full 3D world: each end takes the ground of its street, so the deck runs from one bank to the other, and the piers reach the river.**
