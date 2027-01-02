# Basilique Sainte-Clotilde

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The first large neo-Gothic church of Paris (François-Christian Gau and Théodore Ballu, 1846–1857): three deep porches under steep gables, a rose, two openwork spires, flying-buttressed nave and a ring of chapels behind the choir.

François-Christian Gau (1790–1853) and Théodore Ballu (1817–1885), built 1846–1857.

- [Basilique Sainte-Clotilde de Paris, Wikipedia (dates, architects, height)](https://fr.wikipedia.org/wiki/Basilique_Sainte-Clotilde_de_Paris)
- [OSM mapped outline (64952290)](https://www.openstreetmap.org/way/64952290)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Basilique Sainte-Clotilde, Paris 6 March 2016.jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte-Clotilde,_Paris_6_March_2016.jpg)
- [Basilique Sainte-Clotilde @ Paris (30990807334).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte-Clotilde_@_Paris_(30990807334).jpg)
- [Basilique Sainte-Clotilde @ Paris (31021640003).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte-Clotilde_@_Paris_(31021640003).jpg)
- [Basilique Sainte-Clotilde @ Paris (31684060822).jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte-Clotilde_@_Paris_(31684060822).jpg)
- [Basilique Sainte-Clotilde - panoramio.jpg — Mister No — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte-Clotilde_-_panoramio.jpg)
- [Basilique Sainte-Clotilde, square Samuel Rousseau, Paris 29 April 2017.jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte-Clotilde,_square_Samuel_Rousseau,_Paris_29_April_2017.jpg)
- [Basilique Sainte-Clotilde Paris Gable portail central 26102018.jpg — Vassil — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte-Clotilde_Paris_Gable_portail_central_26102018.jpg)
- [Basilique Sainte-Clotilde Paris Portail Statues 2 26102018.jpg — Vassil — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte-Clotilde_Paris_Portail_Statues_2_26102018.jpg)
- [Basilique Sainte Clotilde - Paris VII (FR75) - 2024-08-07 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte_Clotilde_-_Paris_VII_(FR75)_-_2024-08-07_-_2.jpg)
- [Basilique Sainte Clotilde - Paris VII (FR75) - 2024-08-07 - 5.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte_Clotilde_-_Paris_VII_(FR75)_-_2024-08-07_-_5.jpg)
- [Basilique Sainte-Clotilde de Paris dernier.jpg — Weltenstuermer — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte-Clotilde_de_Paris_dernier.jpg)
- [Basilique Sainte-Clotilde - Portail - Juillet 2026 - 3.jpg — ZeusUpsistos — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Basilique_Sainte-Clotilde_-_Portail_-_Juillet_2026_-_3.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.31925,48.85845]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 100 × 40 m | OSM way and LiDAR |
| Spires | 66.7 m | LiDAR and photographs |
| Front | 28.2 m to the parapet | LiDAR |
| Nave ridge | about 37 m | LiDAR |

Replaced provider ways: 64952290. 

## Modelling choices and limits

The two tall spires on octagons with high openings are what set this church apart. In life the spires are pierced; here they are closed cones with their rings, and the octagon openings are dark recesses.

Tracery, crockets and the many statues are thinned to the ones that read from the square. The square and its trees stay with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks basilique-sainte-clotilde`
- Focused test: `node --test src/peregrine/landmarks/top-cities/basilique-sainte-clotilde/basilique-sainte-clotilde.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids basilique-sainte-clotilde --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 11319 | 7 | 155296 |
| far | 3285 | 3 | 45352 |

**Cityscape: verified. Full 3D world: verified.**
