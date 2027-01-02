# Palais Brongniart

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The former Paris stock exchange (Alexandre-Théodore Brongniart, 1826): a Corinthian temple with columns on every side, widened to a cross in 1907, with an attic, glazed roofs and broad steps between seated statues.

Alexandre-Théodore Brongniart (1739–1813) and Éloi Labarre (1764–1833); wings by Jean-Baptiste Cavel, 1902–1907.

- [Palais Brongniart, Wikipedia (history, architects)](https://fr.wikipedia.org/wiki/Palais_Brongniart)
- [OSM mapped outline (54657155)](https://www.openstreetmap.org/way/54657155)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Palais Brongniart Paris.jpg — Pol at French Wikipedia — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Brongniart_Paris.jpg)
- [P1000579 Paris II Place de la Bourse reductwk.JPG — Mbzt — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:P1000579_Paris_II_Place_de_la_Bourse_reductwk.JPG)
- [Bourse Trade Palace in Paris, May 2012.jpg — Guillaume Speurt from Vilnius, Lithuania — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Bourse_Trade_Palace_in_Paris,_May_2012.jpg)
- [Palais Brongniart, Paris 001.jpg — couscouschocolat from Issy-Les-Moulineaux, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Brongniart,_Paris_001.jpg)
- [Bourse @ Paris (28821689620).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Bourse_@_Paris_(28821689620).jpg)
- [Bourse - panoramio (2).jpg — Gianluca Cogoli — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bourse_-_panoramio_(2).jpg)
- [Palais Brongniart Facade.jpg — Arthur Weidmann — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Brongniart_Facade.jpg)
- [Brongniart-2.jpg — Laurent Grassin — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Brongniart-2.jpg)
- [Palais Brongniart - Paris II (FR75) - 2024-12-07 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Brongniart_-_Paris_II_(FR75)_-_2024-12-07_-_3.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3414,48.86915]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | a cross of 71.5 × 50 m and 42.4 × 79.3 m | OSM way and LiDAR |
| Cornice | 16.1 m; attic 19.3 m | LiDAR |
| Lantern | 31.8 m | LiDAR |
| Columns | about 1.2 m thick, one every 3.7 m | photographs |

Replaced provider ways: 54657155. 

## Modelling choices and limits

The colonnade is real: free columns around a set-back wall, so light falls between them from every street.

Corinthian capitals are turned bells with a square slab. The name over the columns is left out. The railings and trees stay with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-brongniart`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-brongniart/palais-brongniart.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-brongniart --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 18738 | 11 | 266396 |
| far | 4030 | 6 | 59976 |

**Cityscape: verified. Full 3D world: verified.**
