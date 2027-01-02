# McGill Arts Building

Original procedural exterior, Montréal, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

The oldest building of McGill University, on the axis of the campus avenue: a grey limestone block of three storeys with a pediment and a Doric porch, low wings on both sides, and a brown octagonal lantern under a green copper dome with a tall flagpole.

- [Arts Building, McGill University, Wikipedia](https://en.wikipedia.org/wiki/Arts_Building,_McGill_University)
- [McGill University, Wikipédia](https://fr.wikipedia.org/wiki/Universit%C3%A9_McGill)
- [OSM mapped outline (way 21340756)](https://www.openstreetmap.org/way/21340756)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Arts Building, McGill University, Aug 31 2022.jpg — D. Benjamin Miller — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Arts_Building,_McGill_University,_Aug_31_2022.jpg)
- [Arts Building (Dawson Hall) - McGill University - Montreal, Canada - DSC07723.jpg — Daderot — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Arts_Building_%28Dawson_Hall%29_-_McGill_University_-_Montreal,_Canada_-_DSC07723.jpg)
- [Arts Building, McGill University.jpg — Guilhermeduartegarcia — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Arts_Building,_McGill_University.jpg)
- [Mcgill ArtsBuilding cropped.jpg — Mcgill_ArtsBuilding.jpg: Byron and Tamara derivative work: Chicoutimi (talk) — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Mcgill_ArtsBuilding_cropped.jpg)
- [Mcgill University (Arts Buildings, closeup).jpg — No machine-readable author provided. Gene.arboit assumed (based on copyright cla — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Mcgill_University_%28Arts_Buildings,_closeup%29.jpg)
- [Mcgill University Arts Building.jpg — No machine-readable author provided. Beltz~commonswiki assumed (based on copyrig — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Mcgill_University_Arts_Building.jpg)
- [McGill University, Winter.jpg — Guilhermeduartegarcia — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:McGill_University,_Winter.jpg)
- [Montreal (141556587).jpg — Jerome Bon from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Montreal_%28141556587%29.jpg)
- [Moyse Hall Theatre - panoramio.jpg — Jiaqian AirplaneFan — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Moyse_Hall_Theatre_-_panoramio.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5775, 45.505]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Centre block | 25.8 × 20 m, parapet 16.4 m | OSM part 1272859410, LiDAR |
| Wings | 22 m each side, 12.8 m high | OSM, LiDAR |
| West pavilion | 16 × 43 m, 14.2 m high | OSM, LiDAR |
| Dawson Hall | 16.4 × 26 m, 12.1 m high | OSM, LiDAR |
| Porch | 11.6 m wide, four columns | OSM column outlines, photographs |
| Lantern and dome | octagon 6 m across, dome top 29.2 m | OSM part 1272859409, LiDAR |
| Flagpole | 35.6 m | photographs against the dome |

Replaced provider ways: 21340756, 1329927172, 1329927168, 1272859409, 1272859410, 1272859411, 1272862873, 1272862874, 1272869498, 1272869499, 1272869500, 1272869501. 

## Modelling choices and limits

All windows are real openings near; far away the same openings are flush panes, so the rhythm of the façade stays.

The rear and the courtyards are plain, with window counts estimated. The porch steps, the urn in front, the lamps and the trees are left out, and the flag has no emblem.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks mcgill-arts-building`
- Focused test: `node --test src/peregrine/landmarks/top-cities/mcgill-arts-building/mcgill-arts-building.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids mcgill-arts-building --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9,791 | 9 | 142,916 |
| far | 2,119 | 8 | 36,408 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
