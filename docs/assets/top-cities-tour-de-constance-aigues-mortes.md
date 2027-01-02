# Tour de Constance and ramparts

Original procedural exterior, place Anatole-France, Aigues-Mortes, Provence, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The round royal keep begun in 1242 with its lantern turret, and the whole crenellated wall of Aigues-Mortes: five twin-towered gates, five posterns and five round towers in golden limestone.

Architect: Royal builders: the tower from 1242 under Louis IX, the walls from 1272 with Guglielmo Boccanegra. 

- [Wikipedia: Remparts d'Aigues-Mortes](https://fr.wikipedia.org/wiki/Remparts_d%27Aigues-Mortes)
- [OSM mapped outline (way 257743667)](https://www.openstreetmap.org/way/257743667)
- [OSM mapped outline (way 257743668)](https://www.openstreetmap.org/way/257743668)
- [OSM mapped outline (way 277977967)](https://www.openstreetmap.org/way/277977967)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aigues Mortes - Tour de Constance.jpg — Ingo Mehling — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aigues_Mortes_-_Tour_de_Constance.jpg)
- [Aigues Mortes - Tour de Constance - 01.JPG — EmDee — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aigues_Mortes_-_Tour_de_Constance_-_01.JPG)
- [Aigues Mortes - Tour de Constance - 02.JPG — EmDee — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Aigues_Mortes_-_Tour_de_Constance_-_02.JPG)
- [Aigues-Mortes - Remparts - 05.jpg — Benjamin Smith — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aigues-Mortes_-_Remparts_-_05.jpg)
- [Aigues-Mortes - Remparts - 01.jpg — Benjamin Smith — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aigues-Mortes_-_Remparts_-_01.jpg)
- [Aigues-Mortes - Remparts - 08.jpg — Benjamin Smith — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aigues-Mortes_-_Remparts_-_08.jpg)
- [Aigues-Mortes - Remparts - 06.jpg — Benjamin Smith — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aigues-Mortes_-_Remparts_-_06.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.1925,43.5665]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tour de Constance | 23 m across, 30 m to the parapet | OpenStreetMap outline and IGN LiDAR HD |
| Lantern turret | 44.9 m to the vane | IGN LiDAR HD gives 43.4 m for the iron cage; the vane is added |
| Walls | 10.7 m to the crenels, 2.8 m thick | IGN LiDAR HD |
| Towers and gates | 17 to 22 m | IGN LiDAR HD |

Replaced provider ways: 257743667, 257743668, 277977967, 277977960, 277977971, 277977974, 277977955, 277977958, 277977964, 277977918, 277977909, 277977925, 277977921, 277977932, 277977928, 277977930, 277977912, 277977914, 136741704, 277977947, 277977938, 277977935, 277977941, 277977944. 

## Modelling choices and limits

Gate and postern shapes are shared templates placed on each mapped outline.

All 1.6 km of wall is modelled because the outline is a simple rectangle and the towers repeat. The gates are open so streets pass through. Blind arches, slits and crenels follow a regular rhythm; the stairs behind the wall and the governor's house are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tour-de-constance-aigues-mortes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tour-de-constance-aigues-mortes/tour-de-constance-aigues-mortes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tour-de-constance-aigues-mortes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16530 | 7 | 208976 |
| far | 7484 | 6 | 101324 |

**Cityscape: position, direction, ground contact and hidden map buildings checked in the app on 2026-12-31. Full 3D world: ground contact on the terrain checked in the app on 2026-12-31.**
