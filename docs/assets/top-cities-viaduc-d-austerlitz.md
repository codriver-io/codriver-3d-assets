# Viaduc d'Austerlitz

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

The single 140 m steel arch that has carried metro line 5 over the Seine since 1904, with no pier in the river. The arches pass through the deck to their hinges between four stone pylons, and the line curves away on the right bank.

Architect: Louis Biette (engineer) and Jean-Camille Formigé (architect), 1904. Public domain.

- [Wikipedia: Viaduc d'Austerlitz](https://fr.wikipedia.org/wiki/Viaduc_d%27Austerlitz)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Vue d'ensemble Viaduc d'Austerlitz.JPG — Inmediatic — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_d%27ensemble_Viaduc_d%27Austerlitz.JPG)
- [Viaduc d'Austerlitz Mars 2022.jpg — Arthur Weidmann — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Viaduc_d%27Austerlitz_Mars_2022.jpg)
- [Structures métalliques et décorations du viaduc d'Austerlitz.JPG — Cette photo a été prise par Brigitte ALLIOT . — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Structures_m%C3%A9talliques_et_d%C3%A9corations_du_viaduc_d%27Austerlitz.JPG)
- [Détail d'un pilier.JPG — Inmediatic — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:D%C3%A9tail_d%27un_pilier.JPG)
- [Viaduc d'Austerlitz in July 2022.jpg — DiscoA340 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Viaduc_d%27Austerlitz_in_July_2022.jpg)
- [Viaduc d'Austerlitz depuis Pont d'Austerlitz.jpg — Asno65 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Viaduc_d%27Austerlitz_depuis_Pont_d%27Austerlitz.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.36785, 48.84354]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Arch span | 140 m | published and mapped piers |
| Rail level | 6.7 m over the streets, 8.4 m at the station, 3.9 m at the north end | LiDAR |
| Crown of the arch | 22 m | photograph scaled on the 140 m span |
| Deck width | 8.3 m | aerial photograph |
| Pylons | 11.5 m high, 10 by 5 m | LiDAR |
| Bracing panels | 8.75 m | aerial photograph |
| Iron columns on land | five pairs | estimated |

Replaced provider ways: none.

## Modelling choices and limits

Heights are measured from the streets on both banks. The river and the quays lie lower, so from the water the real bridge looks about 5 m taller.

The cast ornaments are plain lattice and small raised shapes, the tablets are blank, and the number of iron columns under the land spans is estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks viaduc-d-austerlitz`
- Focused test: `node --test src/peregrine/landmarks/top-cities/viaduc-d-austerlitz/viaduc-d-austerlitz.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids viaduc-d-austerlitz --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 22398 | 6 | 311936 |
| far | 5478 | 4 | 87240 |

**Cityscape: verified; the base map still draws the metro tracks flat on the ground and water below. Full 3D world: verified, same remark.**
