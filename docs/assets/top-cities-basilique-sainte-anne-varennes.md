# Basilique Sainte-Anne de Varennes

Original procedural exterior, Varennes, Canada, Montréal–Québec batch 2026-12-31.

## Identity and evidence

Grey stone parish church of 1884–1887 above the St Lawrence at Varennes, with two silver-clad spires, a rose window, apsed transepts and a round lantern dome over the crossing.

Architect and year: Henri-Maurice Perrault and Albert Mesnard, 1884–1887. Both died more than 70 years ago.

- [Basilique Sainte-Anne de Varennes (Wikipédia)](https://fr.wikipedia.org/wiki/Basilique_Sainte-Anne_de_Varennes)
- [OSM mapped outline (way 79095707)](https://www.openstreetmap.org/way/79095707)
- [NRCan High Resolution Digital Elevation Model, LiDAR surface and ground models (Open Government Licence – Canada): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Varennes (Québec)-Basilique Sainte-Anne-2023-09-23.jpg — Gaétan Veillette — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Varennes_(Qu%C3%A9bec)-Basilique_Sainte-Anne-2023-09-23.jpg)
- [Varennes (Québec)-Basilique et hôtel-de-ville-2023-09-23.jpg — Gaétan Veillette — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Varennes_(Qu%C3%A9bec)-Basilique_et_h%C3%B4tel-de-ville-2023-09-23.jpg)

Photographs and the Gouvernement du Québec aerial imagery are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-73.441651, 45.683379]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 24.6 m wide front, 70 m long, transepts 38 m | OSM way 79095707, transept width corrected on the LiDAR and the aerial |
| Nave | ridge 24 m, side walls 11 m | LiDAR |
| Towers | stone to 24 m, spires to about 49 m, crosses 51 m | photos 1 and 2 scaled on the LiDAR; highest LiDAR return 46.8 m |
| Dome | lantern top about 35 m | LiDAR 34 m; photo 2 |
| Rear chapel | ridge 15 m, two small apses 10 m | LiDAR; aerial |

Replaced provider objects: 79095707.

## Modelling choices and limits

The spires with their open bell stage, the rose window in its great arch, the silver roofs and the dome are what is seen from route 132 and from the river, so they are modelled in full.

The rear chapel and the choir are taken from the aerial and the LiDAR: no photo shows them. Statues are plain figures. Carved ornament is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-sainte-anne-varennes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-sainte-anne-varennes/basilique-sainte-anne-varennes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-sainte-anne-varennes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11151 | 7 | 152156 |
| far | 3042 | 5 | 46088 |

**Cityscape: verified (light and dark). Full 3D world: verified (light).**
