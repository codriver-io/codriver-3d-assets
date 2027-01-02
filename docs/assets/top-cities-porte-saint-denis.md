# Porte Saint-Denis

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

Triumphal arch built in 1672 for Louis XIV on the site of a gate in the old city wall. One great arch stands between two tall obelisks hung with trophies, under a long battle relief and a deep bracketed cornice.

Architect: François Blondel (1672). Public domain.

- [Wikipedia: Porte Saint-Denis](https://fr.wikipedia.org/wiki/Porte_Saint-Denis)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Porte Saint Denis - Paris X (FR75) - 2023-06-14 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_Saint_Denis_-_Paris_X_(FR75)_-_2023-06-14_-_2.jpg)
- [Saint-Denis gate cropped.jpg — Unknown authorUnknown author — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Saint-Denis_gate_cropped.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.35271, 48.86978]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Height | 24.65 m to the cornice | LiDAR and published |
| Width | 23.8 m body, 27 m over the cornice | 24.65 m published; LiDAR |
| Arch | 8 m wide, 15.35 m high | published |
| Depth | 5 m body | published; LiDAR 7 m over the cornice |

Replaced provider ways: none.

## Modelling choices and limits

The road through the arch stays open in both directions of view, as in reality.

Trophies, figures and the battle scenes are simplified mounds, and the Latin inscription is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks porte-saint-denis`
- Focused test: `node --test src/peregrine/landmarks/top-cities/porte-saint-denis/porte-saint-denis.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids porte-saint-denis --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7452 | 6 | 112060 |
| far | 1372 | 6 | 30532 |

**Cityscape: verified. Full 3D world: verified.**
