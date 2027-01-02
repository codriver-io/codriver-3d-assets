# Château de Maisons-Laffitte

Original procedural exterior, Maisons-Laffitte, France, paris-region-north batch 2026-12-31.

## Identity and evidence

François Mansart’s château of Maisons (1640s), the model of the French classical country house: a long two-storey stone range with stacked orders, a frontispiece that steps in under a domed slate roof with a lantern, two end pavilions under tall cut-off roofs with pairs of stout chimneys, and low balustraded wings on the court side.

- [Château de Maisons (Wikipédia)](https://fr.wikipedia.org/wiki/Ch%C3%A2teau_de_Maisons)
- [OSM mapped outline (way 132448888)](https://www.openstreetmap.org/way/132448888)
- [OSM mapped outline (way 258393263)](https://www.openstreetmap.org/way/258393263)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Château de Maisons-Laffitte 001.jpg — Moonik — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Ch%C3%A2teau_de_Maisons-Laffitte_001.jpg)
- [ChateauDeMaisonsfacadeEtJardinCoteCour.JPG — O.Taris — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:ChateauDeMaisonsfacadeEtJardinCoteCour.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.1541, 48.9472]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| House | 68.5 × 25 m, long axis 38° from north | OSM way 132448888 |
| End pavilion roofs | 29.5 m, chimneys 33–34 m | LiDAR |
| Central range roof | 25.6 m | LiDAR |
| Lantern | 37.4 m | LiDAR 35 m on the drum, finial from photographs |
| Low court wings | 9.4 m, balustrade 10.5 m | LiDAR |

Replaced provider ways: 132448888, 258393263.

## Modelling choices and limits

The three stacked orders are pilasters 0.30 to 0.45 m proud of the wall. Roof platforms carry the iron cresting as a pierced lead rail in the near model only.

Capitals, triglyphs and carved reliefs are suggested by plain blocks. The dry moat, the garden terrace wall and the approach bridges are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chateau-de-maisons-laffitte`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chateau-de-maisons-laffitte/chateau-de-maisons-laffitte.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chateau-de-maisons-laffitte --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16636 | 7 | 233364 |
| far | 2846 | 5 | 45632 |

**Cityscape: verified. Full 3D world: verified.**
