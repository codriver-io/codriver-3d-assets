# Temple Saint-Étienne

Original procedural exterior, Mulhouse, France, batch 2026-12-31 (Alsace, Belfort, Nancy, Réunion).

## Identity and evidence

Mulhouse’s Protestant main church on Place de la Réunion, 1859–1866, neo-Gothic in Vosges sandstone: a rose gable over three porches, four octagonal stair turrets with openwork spires and a 97 m tower behind the choir.

**Architect:** Jean-Baptiste Schacre, 1859–1866 (died 1876).

- [Temple Saint-Étienne, Wikipedia](https://fr.wikipedia.org/wiki/Temple_Saint-%C3%89tienne_de_Mulhouse)
- [OSM mapped outline (way 28706366)](https://www.openstreetmap.org/way/28706366)
- [OSM mapped outline (way 1161777287)](https://www.openstreetmap.org/way/1161777287)
- [OSM mapped outline (way 1161777288)](https://www.openstreetmap.org/way/1161777288)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Temple Saint-Étienne, Mulhouse - detail of front and spire.jpg — Pieter Smits from La Forge, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Temple_Saint-%C3%89tienne,_Mulhouse_-_detail_of_front_and_spire.jpg)
- [Temple Saint-Etienne, Mulhouse.jpg — Guiguilacagouille (talk · contribs) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Temple_Saint-Etienne,_Mulhouse.jpg)
- [Mulhouse - église St Etienne.jpg — Marianne Casamance — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Mulhouse_-_%C3%A9glise_St_Etienne.jpg)
- [Mulhouse Temple St. Étienne 4.JPG — Zairon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Mulhouse_Temple_St._%C3%89tienne_4.JPG)
- [Temple Saint-Étienne (Mulhouse) (2).jpg — Gzen92 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Temple_Saint-%C3%89tienne_(Mulhouse)_(2).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.33876,47.74718]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Tower | 97 m; square stage 46.6 m, octagon to 55.7 m | Published height; LiDAR HD 94.9 m, ground 239.2 m |
| Body | 25.1 × 46 m, aisles 21.4 m, ridge 33.4 m | OSM way 28706366; LiDAR |
| Turrets | about 46 m | LiDAR 43.7 m on one spire; photographs |

Replaced mapped objects: way 28706366, way 1161777287, way 1161777288, way 1161777289, way 1161777290, way 1161777291, way 1161777292, way 1161777293, way 1161777294, way 1161777295, way 1161777296, way 1161777297, way 1161777298, way 1161777299, way 1161777300, way 1161777301, way 1161777302, way 1161777303, way 1161777304, way 1161777305, way 1161777306, way 1161777307, way 1161777308, way 1161777309, way 1161777310, way 1161777311, way 1161777312, way 1161777313, way 1161777314, way 1161777315, way 1161777317, way 1161777320, way 1161777321, way 1161777322, way 1161777323, way 1161777324, way 1161777326, way 1161777327, way 1161777328, way 1161777329, way 1161777330, way 1161777331, way 1161777332, way 1161777333, way 1161777334, way 1161777335, way 1161777336, way 1161777337, way 1161777338, way 1161777339, way 1161777340, way 1161777341, way 1161777342, way 1161777343, way 1161777344, way 1161777345, way 1161777346, way 1161777347, way 1161777348, way 1161777349, way 1161777350, way 1161777351, way 1161777352, way 1161777353, way 1161777354, way 1161777355, way 1161777356, way 1161777357, way 1161777358, way 1161777359, way 1161777360, way 1161777361, way 1161777362, way 1161777363, way 1161777364, way 1161777365. The church and its front steps. The square and the carousel stay with the base map.

## Modelling choices and limits

The front steps rise 2.2 m to the doors, as measured. Crockets are simple knobs.

The tracery is reduced to bars; the porch reliefs, gargoyles and the stained glass are not drawn. Turret height is known from one spire and applied to all four.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks temple-saint-etienne-mulhouse`
- Focused test: `node --test src/peregrine/landmarks/top-cities/temple-saint-etienne-mulhouse/temple-saint-etienne-mulhouse.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids temple-saint-etienne-mulhouse --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9747 | 8 | 137776 |
| far | 2647 | 7 | 45840 |

**Cityscape: not tested. Full 3D world: not tested.**
