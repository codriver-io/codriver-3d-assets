# Gare de Saint-Étienne-Châteaucreux

Original procedural exterior, Saint-Étienne, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The main station of Saint-Étienne, whose iron frame filled with patterned brick was made to stand on ground weakened by coal mining. The model shows the central hall with its three great windows, the zigzag glazed canopy and the clock, the long banded wings with their two end pavilions, the tile roofs, and the canopies over the platforms.

Architect: Joseph-Antoine Bouvard, 1882–1884.

- [Wikipedia: Gare de Saint-Étienne-Châteaucreux](https://fr.wikipedia.org/wiki/Gare_de_Saint-%C3%89tienne-Ch%C3%A2teaucreux)
- [OSM mapped outline (63322681, 349169616, 530410467, 530410466, 1366646697)](https://www.openstreetmap.org/way/63322681)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Gare de Saint-Étienne-Châteaucreux.jpg — wikijoe — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Saint-%C3%89tienne-Ch%C3%A2teaucreux.jpg)
- [Gare de Saint-Étienne-Châteaucreux1.jpg — Wikijoe — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Saint-%C3%89tienne-Ch%C3%A2teaucreux1.jpg)
- [Gare de Saint-Étienne-Châteaucreux (2011).JPG — Florian Pépellin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Saint-%C3%89tienne-Ch%C3%A2teaucreux_%282011%29.JPG)
- [Gare de Saint-Etienne-Châteaucreux-2014.jpg — AirScott — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Saint-Etienne-Ch%C3%A2teaucreux-2014.jpg)
- [Saint-Étienne-Châteaucreux 2017 3.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-%C3%89tienne-Ch%C3%A2teaucreux_2017_3.jpg)
- [Saint-Étienne-Châteaucreux 2017 6.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-%C3%89tienne-Ch%C3%A2teaucreux_2017_6.jpg)
- [Gare de saint-etienne-chateaucreux 2017.jpg — AirScott — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_saint-etienne-chateaucreux_2017.jpg)
- [Saint-Étienne - Esplanade de France - Gare de Saint-Étienne Châteaucreux - Façade.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-%C3%89tienne_-_Esplanade_de_France_-_Gare_de_Saint-%C3%89tienne_Ch%C3%A2teaucreux_-_Fa%C3%A7ade.jpg)
- [Gare Saint Étienne Châteaucreux - Saint-Étienne (FR42) - 2025-06-29 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Saint_%C3%89tienne_Ch%C3%A2teaucreux_-_Saint-%C3%89tienne_%28FR42%29_-_2025-06-29_-_1.jpg)
- [Gare Saint Étienne Châteaucreux - Saint-Étienne (FR42) - 2025-06-29 - 11.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Saint_%C3%89tienne_Ch%C3%A2teaucreux_-_Saint-%C3%89tienne_%28FR42%29_-_2025-06-29_-_11.jpg)
- [Gare Saint Étienne Châteaucreux - Saint-Étienne (FR42) - 2025-06-29 - 3.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Saint_%C3%89tienne_Ch%C3%A2teaucreux_-_Saint-%C3%89tienne_%28FR42%29_-_2025-06-29_-_3.jpg)
- [Gare Saint Étienne Châteaucreux - Saint-Étienne (FR42) - 2025-06-29 - 6.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_Saint_%C3%89tienne_Ch%C3%A2teaucreux_-_Saint-%C3%89tienne_%28FR42%29_-_2025-06-29_-_6.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.399495, 45.443561]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Building | 120.4 m long, 33 m deep at the end pavilions | mapped outline |
| Central hall | 26.4 x 10.8 m, eaves 11.1 m, ridge 14.1 m | measured on LiDAR |
| Wings | eaves 6.6 m, ridge 10 m | measured on LiDAR |
| Platform canopies | 3.5 to 4.1 m high | measured on LiDAR |
| Windows, piers, canopy, clock |  | scaled from a frontal photograph set against the LiDAR heights |

Replaced provider ways: 63322681, 349169616, 530410467, 530410466, 1366646697. 

## Modelling choices and limits

The canopies over the platforms belong to the model; the tracks and platforms do not.

The coloured patterns of the brick panels are simplified to raised panels of one colour. The number of bays in the wings is partly counted and partly assumed. All lettering is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-saint-etienne-chateaucreux`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-saint-etienne-chateaucreux/gare-de-saint-etienne-chateaucreux.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-saint-etienne-chateaucreux --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19,554 | 11 | 266,008 |
| far | 2,916 | 8 | 48,588 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
