# Tours Duo

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

Two leaning office towers completed in 2021 beside the railway and the ring road in the 13th arrondissement. The taller one, 180 m, is a glass prism cut through near the top; the other steps back in terraces under a slanted dark plate.

Architect: Ateliers Jean Nouvel (2021). Architect living: rights to be decided by the owner.

- [Wikipedia: Tours Duo](https://fr.wikipedia.org/wiki/Tours_Duo)
- [OSM mapped outline (way 1130750788)](https://www.openstreetmap.org/way/1130750788)
- [OSM mapped outline (way 942459281)](https://www.openstreetmap.org/way/942459281)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Tours Duo (29081365718).jpg — Arthur Weidmann — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Tours_Duo_(29081365718).jpg)
- [Tours Duo.jpg — Wozart — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Tours_Duo.jpg)
- [ToursDuo.jpg — Boubloub — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:ToursDuo.jpg)
- [Tour DUO 1.jpg — Wozart — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Tour_DUO_1.jpg)
- [Les tours Duo côté Seine.jpg — Wozart — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Les_tours_Duo_c%C3%B4t%C3%A9_Seine.jpg)
- [Tours Duo 2021 03 28.jpg — Ssirdeck — CC-BY-SA-4.0; comparison only](https://en.wikipedia.org/wiki/File:Tours_Duo_2021_03_28.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3832, 48.82503]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tall tower roof | 162 m at the north corner to 178 m at the south corner | LiDAR; 180 m published |
| Cut through the tall tower | 129 to 133 m | LiDAR and photographs |
| Second tower | terraces at 18, 28, 75, 96 and 110 m, plate 116 to 127 m | LiDAR; 122 m published |
| Floor lines | every 4 m | estimated from the published 39 floors |

Replaced provider ways: 1130750788, 942459281.

## Modelling choices and limits

Every corner of the tall tower was read on LiDAR at the ground, at the cut and at the roof, so it leans the way it does in reality.

Floors are drawn as lines rather than rooms, the restaurant and hotel floors are plain, and the low buildings between the towers are left to the map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks tours-duo`
- Focused test: `node --test src/peregrine/landmarks/top-cities/tours-duo/tours-duo.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids tours-duo --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9378 | 11 | 145488 |
| far | 2220 | 8 | 45224 |

**Cityscape: verified. Full 3D world: verified.**
