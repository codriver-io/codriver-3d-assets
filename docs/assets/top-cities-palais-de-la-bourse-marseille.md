# Palais de la Bourse

Original procedural exterior, La Canebière, Marseille, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

The exchange and chamber of commerce on La Canebière: a rusticated ground floor with five arches, a deep loggia of ten giant Corinthian columns, an attic with roundels and a clock under the city arms, and behind it a hipped zinc roof with the long glazed lantern of the great hall.

Architect: Pascal Coste, 1852–1860 (died 1879). 

- [Wikipedia: Palais de la Bourse (Marseille)](https://fr.wikipedia.org/wiki/Palais_de_la_Bourse_(Marseille))
- [OSM mapped outline (way 67700953)](https://www.openstreetmap.org/way/67700953)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Palais de la bourse à Marseille.JPG — Robert Valette — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_de_la_bourse_%C3%A0_Marseille.JPG)
- [Palais de la Bourse de Marseille-Pascal Coste-IMG 5982.JPG — Pascal Coste — CC BY-SA 2.0 fr; comparison only](https://commons.wikimedia.org/wiki/File:Palais_de_la_Bourse_de_Marseille-Pascal_Coste-IMG_5982.JPG)
- [Adolphe Terris - Palais de la Bourse de Marseille.jpg — Adolphe Terris — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Adolphe_Terris_-_Palais_de_la_Bourse_de_Marseille.jpg)
- [Bourse - panoramio.jpg — Mister No — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Bourse_-_panoramio.jpg)
- [Bourse Chambre Commerce - Marseille I (FR13) - 2023-07-22 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Bourse_Chambre_Commerce_-_Marseille_I_(FR13)_-_2023-07-22_-_1.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.37528,43.29611]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 48 × 65 m, centre brought forward 3.5 m over 32.6 m | IGN LiDAR HD, fitted box |
| Side attic, centre attic | 24.3 m and 26.4 m | LiDAR HD, scaled on a frontal photograph |
| Roof and lantern | 29.4 m and 33.2 m | LiDAR HD sections |
| Loggia | floor 12 m, ten columns 2.62 m apart | photograph scaled on the measured front |

Replaced provider ways: 67700953. 

## Modelling choices and limits

The loggia is a real recess 3.8 m deep. Columns have 12 sides near and 6 far.

The arms, the sea figures, the statues in the niches and the reliefs are plain silhouettes. The inscription, the names on the roundels, flags and railings are left out. The back and side fronts are set out as a regular order of arches and hooded windows; no close photograph of them was found.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-de-la-bourse-marseille`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-de-la-bourse-marseille/palais-de-la-bourse-marseille.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-de-la-bourse-marseille --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12,439 | 8 | 178,504 |
| far | 3,731 | 7 | 61,504 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
