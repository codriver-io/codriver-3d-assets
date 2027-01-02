# Stade Percival-Molson

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Open football stadium of McGill University (1915, enlarged in 2010) on the flank of Mount Royal, home of the Alouettes: a long single slope of benches set into the hill and turned round the north end, and on the city side a low concrete tier under a steel upper deck, around a turf field inside a red running track.

Architect: Percy Erskine Nobbs, 1915. Nobbs died in 1964, less than 70 years ago; the upper stands are from 2010. The rights decision is the owner's.

- [Percival Molson Memorial Stadium, Wikipedia](https://en.wikipedia.org/wiki/Percival_Molson_Memorial_Stadium)
- [Stade Percival-Molson, Wikipédia](https://fr.wikipedia.org/wiki/Stade_Percival-Molson)
- [OSM mapped outline (way 165265805)](https://www.openstreetmap.org/way/165265805)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Percival Molson Memorial Stadium, Montreal, Quebec.jpg — Quintin Soloviev — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Percival_Molson_Memorial_Stadium,_Montreal,_Quebec.jpg)
- [Montreal 021.jpg — Frosty34 at English Wikipedia — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Montreal_021.jpg)
- [Montréal May 2024 (2).jpg — Raskuly — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Montr%C3%A9al_May_2024_%282%29.jpg)
- [Percival Molson Memorial Stadium - panoramio.jpg — Jiaqian AirplaneFan — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Percival_Molson_Memorial_Stadium_-_panoramio.jpg)
- [Percival-Molson Memorial Stadium, Montréal, Canada (Unsplash).jpg — Stephen Di Donato sdidonato — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Percival-Molson_Memorial_Stadium,_Montr%C3%A9al,_Canada_%28Unsplash%29.jpg)
- [Stade Percival-Molson 01.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Percival-Molson_01.jpg)
- [Stade Percival-Molson 03.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Stade_Percival-Molson_03.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.5806, 45.51]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Field | 100.5 × 64 m between the goal lines, long axis 9.7° | OSM pitch way 166433461 |
| Track | 74.4 m across | OSM ways 166433462, 1163714342 |
| West stand | slope from 1.2 to 22 m over 39 m | LiDAR sections every 15 m |
| East upper deck | front 9.8 m, back 23 m, 20.8 m deep | LiDAR sections |
| East lower tier | 1.3 to 5.8 m | LiDAR sections |
| North bleachers | up to 3.8 m | LiDAR |
| Light masts | 37 m | photographs scaled on the upper deck |

Replaced provider ways: 165265805. The university sports complex, the hospital and the houses beside it are not owned.

## Modelling choices and limits

y = 0 is the field. The stands are real steps: a pale bench face on each riser and a concrete tread behind it. The upper deck stands on raking beams and two rows of columns, so the lower tier stays in its shade.

Benches are drawn row by row but not seat by seat. The neighbouring hospital and sports buildings at the south and east, the scoreboard on their wall, the club crest on the turf and the temporary boxes are left out. On the flat map the back of the west stand shows as a tall wall that the hill hides in reality.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks stade-percival-molson-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/stade-percival-molson-montreal/stade-percival-molson-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids stade-percival-molson-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4,278 | 12 | 75,228 |
| far | 1,832 | 8 | 39,536 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
