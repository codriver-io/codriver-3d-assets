# Château de Sceaux

Original procedural exterior, Sceaux, France, paris-region-north batch 2026-12-31.

## Identity and evidence

The château of Sceaux, rebuilt in the 1850s in the Louis XIII manner: brick panels framed in pale stone, steep slate roofs, two forward pavilions under pointed hips, and a central pavilion with a lantern whose garden side breaks out in three faces.

- [Château de Sceaux (Wikipédia)](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Sceaux)
- [OSM mapped outline (way 86415529)](https://www.openstreetmap.org/way/86415529)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Château de Sceaux 2010.jpg — besopha — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Sceaux_2010.jpg)
- [Chateau Sceaux.jpg — Myrabella — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Chateau_Sceaux.jpg)
- [Château de Sceaux, Hauts-de-Seine (1).jpg — Ibex73 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Sceaux%2C_Hauts-de-Seine_%281%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3001, 48.7744]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| House | 42.2 × 18.8 m, axis 12.9° from north | OSM way 86415529 |
| Roof ridge | 22.6 m | LiDAR |
| Eaves | 13.2 m | LiDAR slope and photographs |
| Lantern | cap 28 m, finial 30.6 m | photographs, scaled on the LiDAR ridge |

Replaced provider ways: 86415529.

## Modelling choices and limits

Stone dressings stand 0.12 m proud of the brick. The entrance is on the east, garden side on the west.

Busts, trophies and window carving are plain blocks. The terrace steps down to the garden, the guard pavilions and the orangery are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-de-sceaux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-de-sceaux/chateau-de-sceaux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-de-sceaux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10120 | 7 | 146968 |
| far | 1960 | 5 | 33604 |

**Cityscape: verified. Full 3D world: verified.**
