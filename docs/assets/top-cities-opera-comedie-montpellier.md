# Opéra Comédie

Original procedural exterior, place de la Comédie, Montpellier, Marseille, Toulon, Riviera, Nîmes and Montpellier batch 2026-12-31.

## Identity and evidence

Opera house of 1888 that closes place de la Comédie: rusticated stone front with three tall arched windows between Corinthian columns, a crest with a clock and winged figures, corner pavilions, and behind them stepped zinc roofs over the hall and the stage.

Architect: Joseph Cassien-Bernard, 1888 (historical). 

- [Wikipedia: Opéra Comédie](https://fr.wikipedia.org/wiki/Op%C3%A9ra_Com%C3%A9die)
- [OSM mapped outline (way 273442755)](https://www.openstreetmap.org/way/273442755)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Théâtre Municipal Comédie - Montpellier (FR34) - 2021-07-12 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_Municipal_Com%C3%A9die_-_Montpellier_(FR34)_-_2021-07-12_-_1.jpg)
- [L'opéra Comédie à Montpellier.jpg — Andreas Sandberg — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:L%27op%C3%A9ra_Com%C3%A9die_%C3%A0_Montpellier.jpg)
- [Comédie (3).JPG — Olivier2000 — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Com%C3%A9die_(3).JPG)
- [Detailview of Fronton of La Comédie operabuilding Montpellier - panoramio.jpg — Henk Monster — CC BY 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Detailview_of_Fronton_of_La_Com%C3%A9die_operabuilding_Montpellier_-_panoramio.jpg)
- [L'Opéra Comédie en Montpellier.jpg — Greywood — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:L%27Op%C3%A9ra_Com%C3%A9die_en_Montpellier.jpg)
- [Montpellier (34) Opéra 209.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_(34)_Op%C3%A9ra_209.jpg)
- [Montpellier (34) Opéra 210.jpg — GFreihalter — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Montpellier_(34)_Op%C3%A9ra_210.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.878692,43.607802]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 74 m long, 33.6 m wide at the front and 46.4 m at the back, turned 41.5° | OpenStreetMap way 273442755; IGN LiDAR HD |
| Front cornice | 20.4 m, crest about 25.8 m | IGN LiDAR HD and frontal photograph |
| Foyer roof | 26 to 28.9 m | IGN LiDAR HD |
| Hall and stage | eaves 23.4–24 m, ridges 28.8 and 30.5 m, lantern 32.7 m | IGN LiDAR HD |
| Lower ring | cornice 17.4 m, roof to 20.3 m | IGN LiDAR HD |

Replaced provider ways: 273442755. 

## Modelling choices and limits

The two long sides repeat the bays photographed on the back; their number was estimated from the spacing.

Lettering, banners, flags, lamps and café terraces are left out; carved work is reduced to plain shapes. The street falls about 3 m from the square to the back: the model stands level at the square and the ground is brought up to it in the 3D world.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks opera-comedie-montpellier`
- Focused test: `node --test src/peregrine/landmarks/top-cities/opera-comedie-montpellier/opera-comedie-montpellier.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids opera-comedie-montpellier --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 12,305 | 9 | 178,712 |
| far | 3,358 | 7 | 55,492 |

**Cityscape: tested, pass: level on the ground, no map building through it. Full 3D world: tested, pass: level on its terrain pad, no map building through it.**
