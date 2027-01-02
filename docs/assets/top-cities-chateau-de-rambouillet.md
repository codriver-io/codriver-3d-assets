# Château de Rambouillet

Original procedural exterior, Rambouillet, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The château of Rambouillet as Napoleon left it: two ranges in an L after the third was pulled down, under grey slate mansards with brick chimney stacks, the squat battlemented tower of Francis I at the north end and three slim corner towers under pointed cones towards the gardens.

- [Château de Rambouillet (Wikipédia)](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Rambouillet)
- [OSM mapped outline (way 1071097840)](https://www.openstreetmap.org/way/1071097840)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Aerial view of the Château de Rambouillet.jpg — Ash Crow — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aerial_view_of_the_Ch%C3%A2teau_de_Rambouillet.jpg)
- [Château de Rambouillet 1.jpg — Kim from France/Francia — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Rambouillet_1.jpg)
- [Château de Rambouillet 2023 03.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Rambouillet_2023_03.jpg)
- [Château de Rambouillet rénové.jpg — Pierre Weyl — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Rambouillet_r%C3%A9nov%C3%A9.jpg)
- [Château de Rambouillet ext 1.JPG — Chatsam — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Rambouillet_ext_1.JPG)
- [Chateau de Rambouillet - View from the grids.jpg — Thibdx — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Chateau_de_Rambouillet_-_View_from_the_grids.jpg)
- [Château de Rambouillet-2022.jpg — Gi.bareau — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Rambouillet-2022.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [1.8175, 48.6454]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | L of 33 m and 48 m ranges, outer corners at four towers | OSM way 1071097840 |
| Slate roofs | 19 to 19.5 m on the platform, eaves near 12.4 m | LiDAR |
| Tower of Francis I | 13.2 m across, battlements 20.5 m | OSM and LiDAR |
| Chimneys | 21 to 23 m | LiDAR |
| South tower | wall 14.6 m, cone 23.6 m, finial 25.9 m | LiDAR for the wall; cone from photographs |

Replaced provider ways: 1071097840.

## Modelling choices and limits

The south-east front is pale plaster, the west front has brick window dressings, and the other faces are bare stone, as in the photographs. The iron balcony is a pierced rail in the near model only.

Shutters, climbing plants, the forecourt railings and the small gate lodge are left out; the carving over the garden windows is not modelled.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-de-rambouillet`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-de-rambouillet/chateau-de-rambouillet.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-de-rambouillet --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12343 | 9 | 168700 |
| far | 3330 | 7 | 49580 |

**Cityscape: verified. Full 3D world: verified.**
