# Cathédrale Notre-Dame-de-la-Seds de Toulon

Original procedural exterior, place de la Cathédrale, Toulon, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The cathedral of the old town, its long medieval nave hidden behind a pale baroque front with two pairs of giant columns, an octagonal window and a broken pediment, beside a tall square clock tower with an iron bell cage.

Architect: medieval church enlarged from 1654, front 1696–1701, tower 1737–1740 (historical). 

- [Wikipedia: Cathédrale Notre-Dame-de-la-Seds de Toulon](https://fr.wikipedia.org/wiki/Cath%C3%A9drale_Notre-Dame-de-la-Seds_de_Toulon)
- [OSM mapped outline (way 145372160)](https://www.openstreetmap.org/way/145372160)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Cathédrale Notre-Dame-de-la-Seds de Toulon-7976.jpg — Raimond Spekking — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame-de-la-Seds_de_Toulon-7976.jpg)
- [Cathédrale Notre-Dame-de-la-Seds de Toulon-7975.jpg — Raimond Spekking — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cath%C3%A9drale_Notre-Dame-de-la-Seds_de_Toulon-7975.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.93415,43.1216]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Church | 24.8 × 49.5 m, turned 18.5° | IGN LiDAR HD sections |
| Front | cornice 16.6 m, pediment 19.8 m | IGN LiDAR HD; pediment scaled on a photograph |
| Nave ridge, aisle eaves | 18.8 m, about 13 m | IGN LiDAR HD |
| Tower | 7.4 m square, platform 33.5 m, balustrade 34.6 m, iron cage to 39.7 m | IGN LiDAR HD (35.3 m), cage by photograph |
| Chapel dome | 7.4 m wide, 25 m | IGN LiDAR HD |

Replaced provider ways: 145372160. 

## Modelling choices and limits

The front is set out from one frontal photograph on the measured width. The long sides are built in on both flanks; the windows of those annexes are a plain regular pattern, not surveyed. No photograph shows the dome, which follows the height map and the aerial picture.

The pediment relief and the shells over the side windows are plain rounded shapes. The chapels and houses joined to the church are plain volumes at their measured heights.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cathedrale-de-toulon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cathedrale-de-toulon/cathedrale-de-toulon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cathedrale-de-toulon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5,866 | 10 | 91,552 |
| far | 2,354 | 8 | 41,000 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
