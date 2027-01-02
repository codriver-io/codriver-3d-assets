# Château des ducs de Wurtemberg

Original procedural exterior, Montbéliard, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The castle of the dukes of Württemberg at Montbéliard, on its rock above the town: the Tour Henriette (1424) in tawny stone and the white Tour Frédéric (1572), both under bell-shaped slate roofs with lanterns, the scrolled gable between them, and the long eighteenth-century wing under brown tiles on its ramparts.

**Architect:** No single architect is established; the Henriette tower dates from 1424 and the Frédéric tower from 1572 (French Wikipedia). The long wing is an eighteenth-century rebuild.

- [Château des ducs de Wurtemberg, Wikipedia](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Montb%C3%A9liard)
- [OSM mapped outline (way 32429283)](https://www.openstreetmap.org/way/32429283)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [2009-05-03 Montbeliard 103.JPG — Norbert Aepli, Switzerland (User:Noebu) — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:2009-05-03_Montbeliard_103.JPG)
- [2009-05-03 Montbeliard 111.JPG — Norbert Aepli, Switzerland (User:Noebu) — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:2009-05-03_Montbeliard_111.JPG)
- [2019 Château de Montbéliard (03).jpg — Chris06 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2019_Ch%C3%A2teau_de_Montb%C3%A9liard_(03).jpg)
- [2019 Château de Montbéliard (03).jpg — Chris06 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2019_Ch%C3%A2teau_de_Montb%C3%A9liard_(03).jpg)
- [2019 Château de Montbéliard (05).jpg — Chris06 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2019_Ch%C3%A2teau_de_Montb%C3%A9liard_(05).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [6.80101,47.5094]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Terraces | south 14 m, north court 16.5 m above the street (318.2 m) | LiDAR HD |
| Main wing | 45 × 16 m, ridge 38.6 m, eaves 31.5 m | OSM way 32429283; LiDAR |
| Tour Frédéric | about 10.6 m across, roof to 44.6 m | LiDAR HD |
| Tour Henriette | about 10.2 m across, finial about 50 m | LiDAR gives 38.9 m at its roof; raised from the photographs (estimate) |
| Façade bays | 5 + 4 under the pediment + 4, three storeys | photographs |

Replaced mapped objects: way 32429283. Replaces the castle way. The terraces and ramparts directly under it are added; the rest of the castle grounds to the west (Hôtel du Bailli, esplanade) is left to the base map.

## Modelling choices and limits

y = 0 is the street at the foot of the rock. In the terrain view a pad brings the ground under the castle down to that street, so the modelled rock and ramparts carry it; on the flat map they stand on the ground.

The rock is a simplified faceted mass. Heights of the Henriette roof and lantern and the window positions on the towers and the back are estimates.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-montbeliard`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-montbeliard/chateau-montbeliard.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-montbeliard --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10510 | 10 | 154884 |
| far | 3242 | 7 | 53024 |

**Cityscape: not tested. Full 3D world: not tested.**
