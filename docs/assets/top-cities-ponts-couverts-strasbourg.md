# Ponts Couverts

Original procedural exterior, Strasbourg, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

Three square brick towers of the medieval city wall on the arms of the Ill, each about 27 m high with small openings under a steep tiled roof.

**Architect:** Medieval builders, 13th and 14th centuries (public domain).

- [Ponts Couverts, Wikipedia](https://fr.wikipedia.org/wiki/Ponts_couverts_de_Strasbourg)
- [OSM mapped outline (way 40217740)](https://www.openstreetmap.org/way/40217740)
- [OSM mapped outline (way 40217739)](https://www.openstreetmap.org/way/40217739)
- [OSM mapped outline (way 40217762)](https://www.openstreetmap.org/way/40217762)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Absolute ponts couverts 02.jpg — Jonathan Martz — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Absolute_ponts_couverts_02.jpg)
- [14-02-02-straszburg-RalfR-218.jpg — Ralf Roletschek — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:14-02-02-straszburg-RalfR-218.jpg)
- [Alsace Strasbourg Ponts Couverts 041990 - panoramio.jpg — rene boulay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Alsace_Strasbourg_Ponts_Couverts_041990_-_panoramio.jpg)
- [Impasse de la Grande Ecluse night view.jpg — Pedro J Pacheco — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Impasse_de_la_Grande_Ecluse_night_view.jpg)
- [20180914 Ponts Couverts Strasbourg 01.jpg — Flocci Nivis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20180914_Ponts_Couverts_Strasbourg_01.jpg)
- [20180914 Ponts Couverts Strasbourg 02.jpg — Flocci Nivis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20180914_Ponts_Couverts_Strasbourg_02.jpg)
- [20180914 Ponts Couverts Strasbourg 04.jpg — Flocci Nivis — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:20180914_Ponts_Couverts_Strasbourg_04.jpg)
- [Barrage Vauban August 2023 DT 11.jpg — Damien Marcellin Tournay — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Barrage_Vauban_August_2023_DT_11.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.739375,48.579816]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 8.7 × 8.6 m each | OSM ways 40217740, 40217739, 40217762 |
| Height | about 27 m | OSM height tag; LiDAR HD |
| Spacing | 57 and 52 m between centres | OSM outlines |

Replaced mapped objects: way 40217740, way 40217739, way 40217762. 

## Modelling choices and limits

Ivy and trees against the walls are left out.

The openings low on each wall are placed by eye. Colours estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks ponts-couverts-strasbourg`
- Focused test: `node --test src/peregrine/landmarks/top-cities/ponts-couverts-strasbourg/ponts-couverts-strasbourg.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids ponts-couverts-strasbourg --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 10,703 | 7 | 144,120 |
| far | 1,369 | 6 | 25,444 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
