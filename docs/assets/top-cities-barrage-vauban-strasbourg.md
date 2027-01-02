# Barrage Vauban

Original procedural exterior, Strasbourg, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

The covered dam on the Ill built in 1690 by Jacques Tarade to Vauban’s plans, 127 m long, with thirteen arches, a cream front of paired windows towards the Ponts Couverts, a plain sandstone front upstream and the panoramic terrace of 1965–66 on top.

**Architect:** Jacques Tarade after Vauban, 1690 (both died before 1735).

- [Barrage Vauban, Wikipedia](https://fr.wikipedia.org/wiki/Barrage_Vauban)
- [OSM mapped outline (way 40217747)](https://www.openstreetmap.org/way/40217747)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Barrage vauban.jpg — Tael — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Barrage_vauban.jpg)
- [Extrémité de la Petite France (42664243021).jpg — Valentin R. from France — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Extr%C3%A9mit%C3%A9_de_la_Petite_France_(42664243021).jpg)
- [Barrage Vauban @ Strasbourg (44793977454).jpg — Guilhem Vellut from Annecy, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Barrage_Vauban_@_Strasbourg_(44793977454).jpg)
- [Barrage Vauban Strasbourg 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Barrage_Vauban_Strasbourg_2.jpg)
- [Barrage Vauban August 2023 DT 13.jpg — Damien Marcellin Tournay — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Barrage_Vauban_August_2023_DT_13.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.738,48.5796]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length and width | 126.6 × 13.8 m | OSM way 40217747 |
| Terrace | 12.3 m above the water; cornice about 10 m | LiDAR HD, water 137.8 m |
| Arches | 13, about 6.1–6.4 m wide at the mapped centres; three taller | OSM vertices; photographs 9 and 12 |

Replaced mapped objects: way 40217747. Only the dam. The quays, the footpath and the water stay with the base map.

## Modelling choices and limits

y = 0 is the water, so the dam stands right in the river. The banks are about 2.9 m higher, so on the flat map the end doors are drawn down to y = 0.

Heights of windows and arches come from photographs. Half-closed sluice walls inside a few arches and the terrace railings are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks barrage-vauban-strasbourg`
- Focused test: `node --test src/peregrine/landmarks/top-cities/barrage-vauban-strasbourg/barrage-vauban-strasbourg.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids barrage-vauban-strasbourg --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4306 | 9 | 69468 |
| far | 1036 | 6 | 21924 |

**Cityscape: not tested. Full 3D world: not tested.**
