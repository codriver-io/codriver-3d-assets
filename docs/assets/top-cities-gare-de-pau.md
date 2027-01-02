# Gare de Pau

Original procedural exterior, Pau, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The low station below the Boulevard des Pyrénées: a three-arched entrance pavilion with a clock pediment and balustrades, glazed street canopies on both sides, a long slate roof and a wide metal train shed.

**Architect:** Compagnie des chemins de fer du Midi, 19th century; no named architect found (public domain by age).

- [Gare de Pau, Wikipedia](https://fr.wikipedia.org/wiki/Gare_de_Pau)
- [OSM mapped outline (way 62911761)](https://www.openstreetmap.org/way/62911761)
- [OSM mapped outline (way 736989208)](https://www.openstreetmap.org/way/736989208)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Pau 05.jpg — Patrice Bon — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Pau_05.jpg)
- [Pau - 2011-08-21 - IMG 9099.jpg — Poudou99 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pau_-_2011-08-21_-_IMG_9099.jpg)
- [Pau - 2011-08-21 - IMG 9097.jpg — Poudou99 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pau_-_2011-08-21_-_IMG_9097.jpg)
- [Parking à vélos de la Gare SNCF de Pau, 2026-04-26.jpeg — ErnestoLaPomme — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Parking_%C3%A0_v%C3%A9los_de_la_Gare_SNCF_de_Pau,_2026-04-26.jpeg)
- [Vue d’ensemble du pôle multimodal de la Gare de Pau, 2026-05-05.jpeg — ErnestoLaPomme — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_d%E2%80%99ensemble_du_p%C3%B4le_multimodal_de_la_Gare_de_Pau,_2026-05-05.jpeg)
- [Paugare.jpg — Florent Pécassou — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paugare.jpg)
- [Gare-de-Pau-Pyrenees-Atlantiques-02-2018.jpg — Gunnar Klack — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare-de-Pau-Pyrenees-Atlantiques-02-2018.jpg)
- [Pau - 2011-08-21 - IMG 9125.jpg — Poudou99 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pau_-_2011-08-21_-_IMG_9125.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-0.369762,43.29164]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Building | 110.2 × 11.9 m, eaves 6.6 m, ridge 9.1 m | OSM outline; IGN LiDAR HD |
| Train shed | 110.2 × 23.9 m, eaves 8.1 m, ridge about 13.3 m, ventilator 14 m | OSM outline; LiDAR HD |
| Entrance pavilion | 12.2 m wide, cornice 6.9 m, pediment crest about 11.3 m | OSM part; LiDAR HD; proportion from the photograph |

Replaced mapped objects: way 62911761, way 736989208. 

## Modelling choices and limits

The station name, railway logo and advertising are left out.

The shed’s structure and gable glazing are read from two distant photographs; the end pavilions and platform side are inferred. Colours estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-pau`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-pau/gare-de-pau.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-pau --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4,407 | 14 | 82,628 |
| far | 1,157 | 6 | 25,732 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
