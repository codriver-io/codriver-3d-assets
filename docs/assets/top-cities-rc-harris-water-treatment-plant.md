# R.C. Harris Water Treatment Plant

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toronto, Canada, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Toronto's Art Deco 'Palace of Purification', opened in 1941 on the shore of Lake Ontario: the long filter building with its two entrance towers and glazed lantern, the service building with its tall tower and chimney, and the pumping station.

Architect: Thomas Canfield Pomphrey, opened 1941; year of death not found. The owner decides about rights before publication.

- [R. C. Harris Water Treatment Plant (Wikipedia)](https://en.wikipedia.org/wiki/R._C._Harris_Water_Treatment_Plant)
- [OSM mapped outline (way 43605775)](https://www.openstreetmap.org/way/43605775)
- [OSM mapped outline (way 43804200)](https://www.openstreetmap.org/way/43804200)
- [OSM mapped outline (way 43804449)](https://www.openstreetmap.org/way/43804449)
- [Natural Resources Canada HRDEM (1 m surface and terrain models) (Open Government Licence - Canada) and City of Toronto orthophotos (Open Government Licence - Toronto): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [R.C. Harris Water Treatment Plant Aerial view 2023.jpg — Canmenwalker — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:R.C._Harris_Water_Treatment_Plant_Aerial_view_2023.jpg)
- [R. C. Harris Water Treatment Plant, July 16 2025 (04).jpg — Dillan Payne — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:R._C._Harris_Water_Treatment_Plant%2C_July_16_2025_%2804%29.jpg)
- [RC Harris Water Treatment Plant - Filtration Building - South Elevation.jpg — Jamaps — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:RC_Harris_Water_Treatment_Plant_-_Filtration_Building_-_South_Elevation.jpg)
- [RC Harris Water Treatment Plant 2009.jpg — Richard Kang from Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:RC_Harris_Water_Treatment_Plant_2009.jpg)
- [Service south elev.jpg — Jamaps — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Service_south_elev.jpg)
- [Palace of purification.jpg — r h — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Palace_of_purification.jpg)
- [R.C. Harris Water Treatment Plant (9 of 14).jpg — Rob Campbell from Toronto, ON, Canada — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:R.C._Harris_Water_Treatment_Plant_%289_of_14%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.27882, 43.67322]. Rigid y=0 at the forecourt of the filter building; the service building and the pumping station are authored on the same plane and carry terrainOffsets of -12.6 m, their measured level below it, in Full 3D world only. Metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Filter building | 238 m long, 49 m wide, parapet 10.5 m above the forecourt | OSM parts; HRDEM 9.8 m roofs |
| Entrance block and towers | 14.6 m and 22.3 m | HRDEM 14.1 m and about 21.3 m averaged over the hips; elevation drawing, photograph 4 |
| Lantern | 19.8 m | elevation drawing, photograph 4 |
| Service tower and chimney | 29.2 m and 33 m | HRDEM 28 m and at least 32.2 m; elevation drawing, photograph 6 |
| Pumping station | 85 m by 27 m, ridge 14.7 m | OSM parts; HRDEM 14.7 m |
| Levels | shore buildings 12.6 m below the forecourt | HRDEM 90.6 m and 78.0 m |

Replaced provider outlines: 43605775, 43804200, 43804449. 

## Modelling choices and limits

On the flat map the three buildings share one ground plane, so the wings show about five metres of stone base that the hillside hides in reality. In Full 3D world the shore buildings move down to their measured level and the hill covers the base again.

The planted terrace and fountain below the forecourt are left out: they lie under the plane of the flat map. The north side of the filter building repeats the lake side, no photograph of it was found.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks rc-harris-water-treatment-plant`
- Focused test: `node --test src/peregrine/landmarks/top-cities/rc-harris-water-treatment-plant/rc-harris-water-treatment-plant.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids rc-harris-water-treatment-plant --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 21392 | 12 | 568816 |
| far | 5550 | 8 | 149892 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
