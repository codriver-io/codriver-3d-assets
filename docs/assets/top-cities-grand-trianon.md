# Grand Trianon

Original procedural exterior, Versailles, France, paris-region-north batch 2026-12-31.

## Identity and evidence

Louis XIV’s marble Trianon (Jules Hardouin-Mansart, 1687): single-storey ranges of arched windows between pink marble pilasters under a stone balustrade, two court wings joined by an open peristyle, the long gallery to the north and the plain two-storey wing of Trianon-sous-Bois.

- [Grand Trianon (Wikipédia)](https://fr.wikipedia.org/wiki/Grand_Trianon)
- [OSM mapped outline (relation 12426409)](https://www.openstreetmap.org/relation/12426409)
- [OSM mapped outline (relation 12426407)](https://www.openstreetmap.org/relation/12426407)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Grand Trianon - Château de Versailles.jpg — Epanorthose — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Trianon_-_Ch%C3%A2teau_de_Versailles.jpg)
- [Entrée du Grand Trianon - Versailles - P1180277-P1180288.jpg — Yves Tennevin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Entr%C3%A9e_du_Grand_Trianon_-_Versailles_-_P1180277-P1180288.jpg)
- [Grand Trianon - Versailles - P1180333-P1180344.jpg — Yves Tennevin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Trianon_-_Versailles_-_P1180333-P1180344.jpg)
- [Façade of the Grand Trianon.jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_of_the_Grand_Trianon.jpg)
- [Aile droite Trianon.jpg — Thomon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aile_droite_Trianon.jpg)
- [78-Versailles-grand-Trianon-jardins.jpg — JC Allin — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:78-Versailles-grand-Trianon-jardins.jpg)
- [Grand Trianon - Versailles (FR78) - 2025-07-26 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grand_Trianon_-_Versailles_%28FR78%29_-_2025-07-26_-_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.105, 48.8146]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Garden front | 145 m from the south pavilion to the gallery | OSM relation 12426409 |
| Balustrade | 9.1 m, cornice 8 m | LiDAR 8 to 9 m |
| Peristyle | 38.7 × 10.7 m | OSM |
| Trianon-sous-Bois | 64 × 14.6 m, 10.9 m high | OSM and LiDAR |
| Service court | 5.6 m | LiDAR 5 to 7 m |

Replaced provider ways: r12426409, 915504556, 915504554, 915504579, 915504557, 915504555, 194704666, 915504549, 915504550, 915504596, 915504595, 915504597, 915504598, 915504599, 915504600, 915504551, 915504601, 915504548, 915504602, 915504603, r12426407, 1192019882, 915504594, 915504589, 915504593, 915504592, 194704663, 915504595.

## Modelling choices and limits

The roofs behind the balustrade are drawn as low metal hips. The service court on the south is a plain low range on its mapped outline.

Capitals, carved trophies over the windows, the court railings and the ha-ha are left out. The peristyle’s inner row of columns is in the near model only.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks grand-trianon`
- Focused test: `node --test src/peregrine/landmarks/top-cities/grand-trianon/grand-trianon.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids grand-trianon --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 19876 | 6 | 258808 |
| far | 5780 | 5 | 75884 |

**Cityscape: verified. Full 3D world: verified.**
