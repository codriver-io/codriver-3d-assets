# Porte d’Auguste

Original procedural exterior, boulevard Amiral-Courbet, Nîmes, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The Roman gate where the road from Italy entered Nîmes: a weathered limestone wall with two wide cart arches between two low doors with niches, a crumbled cornice, and behind it the paved court with its round basin and a bronze figure of Augustus.

Architect: Roman, 16–15 BC. 

- [Wikipedia: Porte d’Auguste](https://fr.wikipedia.org/wiki/Porte_d%27Auguste)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Porte d'Auguste in Nimes 01.jpg — Krzysztof Golik — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Porte_d%27Auguste_in_Nimes_01.jpg)
- [Nîmes Porte d'Auguste from the east.jpg — Ymblanter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:N%C3%AEmes_Porte_d%27Auguste_from_the_east.jpg)
- [Nîmes - la Porte d'Auguste.JPG — BUFO8 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:N%C3%AEmes_-_la_Porte_d%27Auguste.JPG)
- [Nîmes La porte Auguste.JPG — GeorgesdiMaio — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:N%C3%AEmes_La_porte_Auguste.JPG)
- [Nîmes - Porte d'Auguste - 04.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:N%C3%AEmes_-_Porte_d%27Auguste_-_04.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.36325,43.8394]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Wall | 21.4 m long, 1.8 m thick | BD ORTHO 20 cm |
| Cart arches, side doors | 3.95 m and 1.95 m wide | Published widths (about 4 m and 2 m), positions scaled on photographs |
| Top of the cornice | 7.2 m above the pavement | Scaled on photographs from the arch width; IGN LiDAR HD reads 7–8 m at the north end |
| Court | about 17 × 23 m | BD ORTHO 20 cm |

Replaced provider ways: none. 

## Modelling choices and limits

IGN LiDAR HD keeps only the north end of the thin wall, so the heights are scaled on two frontal photographs. The real court lies up to 1 m below the pavement; here it is level with it.

The emperor is a plain silhouette of a cast, not a copy. The worn inscription is not modelled and there is no lettering.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks porte-d-auguste-nimes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/porte-d-auguste-nimes/porte-d-auguste-nimes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids porte-d-auguste-nimes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 2,072 | 9 | 43,584 |
| far | 1,074 | 6 | 25,616 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
