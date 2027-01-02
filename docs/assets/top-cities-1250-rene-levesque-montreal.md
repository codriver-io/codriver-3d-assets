# 1250, boulevard René-Lévesque

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Montréal, Canada, Montréal, Québec and Toronto batch 2026-12-31 (second set).

## Identity and evidence

Second-tallest office tower of Montréal (199 m, 1992): a stepped slab of pale granite with square windows, and in front of it a shallow curved sail of glass that hangs over a lower block and ends in a slatted blade at the top. A thin mast takes it to 226.5 m. A winter garden in a steel trellis stands at its foot.

Architect: Kohn Pedersen Fox Associates with Larose Petrucci & Associés, 1992. The rights decision is the owner's.

- [1250, boulevard René-Lévesque, Wikipédia](https://fr.wikipedia.org/wiki/1250,_boulevard_Ren%C3%A9-L%C3%A9vesque)
- [1250 René-Lévesque, Wikipedia](https://en.wikipedia.org/wiki/1250_Ren%C3%A9-L%C3%A9vesque)
- [OSM mapped outline (way 19911116)](https://www.openstreetmap.org/way/19911116)
- [NRCan High Resolution Digital Elevation Model (LiDAR), Open Government Licence – Canada: heights](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [1250RLevesque.jpg — Atilin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:1250RLevesque.jpg)
- [1250 René-Lévesque - 2022-06-30 - 01.jpg — Jeangagnon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:1250_Ren%C3%A9-L%C3%A9vesque_-_2022-06-30_-_01.jpg)
- [1250 René-Lévesque 08.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:1250_Ren%C3%A9-L%C3%A9vesque_08.jpg)
- [1250 René-Lévesque 17.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:1250_Ren%C3%A9-L%C3%A9vesque_17.jpg)
- [1250 René-Lévesque 26.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:1250_Ren%C3%A9-L%C3%A9vesque_26.jpg)
- [1250represent.JPG — Mtlfiredude — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:1250represent.JPG)
- [La Laurentienne 15.jpg — Jeangagnon — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:La_Laurentienne_15.jpg)
- Gouvernement du Québec orthophoto (comparison only)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.57038, 45.49732]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Slab | 55 × 24 m at the top, axis 123.1° | OSM building parts |
| Steps | 57, 136.8, 183, 187 m | NRCan LiDAR sections; OSM part heights 56, 140, 180, 189 m |
| Roof | 199 m | OSM and published height; LiDAR 199 m |
| Mast | 226.5 m | published height |
| Sail | front curve of 7 mapped points, 64 to 197 m over the lower block | OSM parts 1107865924 and 1107865941; LiDAR |
| Lower block | 24 × 46 m, 46 m high | OSM, LiDAR |
| Winter garden | 21.5 × 30 m, 23.8 m high | OSM, LiDAR |

Replaced provider ways: 19911116, 1107865923, 1107865924, 1107865925, 1107865930, 1107865931, 1107865932, 1107865933, 1107865934, 1107865935, 1107865936, 1107865937, 1107865938, 1107865939, 1107865940, 1107865941, 1107865942, 1107865943, 1107865944. 

## Modelling choices and limits

Every wall is a glass plane behind real piers and floor bands, 0.35 m deep, so the window grid has shadow without cutting thousands of openings. Far away the same planes are cut into cells and strips, never layered.

Window counts follow the photographed rhythm, not a survey. The forecourt steps, the entrance signs and the plant on the roofs are simplified or left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks 1250-rene-levesque-montreal`
- Focused test: `node --test src/peregrine/landmarks/top-cities/1250-rene-levesque-montreal/1250-rene-levesque-montreal.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids 1250-rene-levesque-montreal --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9,658 | 9 | 151,440 |
| far | 5,042 | 6 | 70,660 |

**Cityscape: passed in the local app, reviewed independently. Full 3D world: passed in the local app, reviewed independently.**
