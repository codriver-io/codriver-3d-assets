# Château de Pau

Original procedural exterior, Pau, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The birthplace of Henri IV on its spur over the Gave: slate-roofed Renaissance wings and towers round a long court, a white 19th-century tower with corbelled parapet, a three-arched portico, and the plain brick keep of Gaston Fébus.

**Architect:** Medieval and Renaissance builders; restored from 1838 by Alexis Lefranc, Auguste Ancelet and Hector Lefuel among others (public domain).

- [Château de Pau, Wikipedia](https://fr.wikipedia.org/wiki/Ch%25C3%25A2teau_de_Pau)
- [OSM mapped outline (way 62884273)](https://www.openstreetmap.org/way/62884273)
- [OSM mapped outline (way 62921372)](https://www.openstreetmap.org/way/62921372)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Château de Pau - Entrée.jpg — M. Platel — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Pau_-_Entr%C3%A9e.jpg)
- [Château de Pau, latérale.JPG — Inthenite — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Pau,_lat%C3%A9rale.JPG)
- [Château de Pau depuis gave.JPG — Flo641 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Pau_depuis_gave.JPG)
- [Château de Pau depuis gave 2.JPG — Flo641 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Pau_depuis_gave_2.JPG)
- [Château de Pau l'entrée.JPG — Claurin — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Pau_l%27entr%C3%A9e.JPG)
- [Castillo, Pau, Francia, 2023-01-06, DD 79.jpg — Diego Delso — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Castillo,_Pau,_Francia,_2023-01-06,_DD_79.jpg)
- [Castillo, Pau, Francia, 2023-01-06, DD 80.jpg — Diego Delso — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Castillo,_Pau,_Francia,_2023-01-06,_DD_80.jpg)
- [Castillo, Pau, Francia, 2023-01-06, DD 81.jpg — Diego Delso — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Castillo,_Pau,_Francia,_2023-01-06,_DD_81.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.375555,43.294792]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Court level | 203.5 m NGF; ground outside 5 to 11 m lower | IGN LiDAR HD ground model |
| Keep | 12.9 × 16.8 m; 31 m to the wall walk | OSM outline; LiDAR HD |
| Square tower | parapet 24 m, roof ridge 33.5 m | LiDAR HD |
| White tower | 7.4 m square; parapet 24 m, roof tip about 33 m | LiDAR HD (tip extrapolated from the slope) |
| South wing | 51 × 10 m; eaves 15.4 m, ridge 24.6 m | LiDAR HD |
| North wing | 51 × 12 m; eaves 11.8 m, ridge 20.4 m | LiDAR HD |
| Portico | 6.2 × 12.6 m, 8.3 m to the balustrade | OSM, LiDAR HD |

Replaced mapped objects: way 62884273, way 62921372. 

## Modelling choices and limits

The court is y = 0 and a terrain pad holds the whole site level. Walls reach 1 m below it. The spur and the moat outside the walls belong to the ground, not to the model.

The west range is simplified to three hipped blocks. Window and dormer counts on the river and north sides, chimneys and all colours are estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-de-pau`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-de-pau/chateau-de-pau.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-de-pau --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19,114 | 11 | 263,956 |
| far | 4,558 | 8 | 64,760 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
