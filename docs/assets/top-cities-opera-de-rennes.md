# Opéra de Rennes

Original procedural exterior, Rennes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The opera house of 1836: a half-round front of two superimposed arcades with engaged columns and a statue-topped attic, a copper-roofed auditorium behind it, and two arcaded wings under slate.

- [Opéra de Rennes (Wikipédia)](https://fr.wikipedia.org/wiki/Op%C3%A9ra_de_Rennes)
- [OSM mapped outline (way 19609637)](https://www.openstreetmap.org/way/19609637)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Opera-de-Rennes-Juillet-2022.jpg — Erwan Corre — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Opera-de-Rennes-Juillet-2022.jpg)
- [Façade de l'opéra, Rennes, France.jpg — Édouard Hue (User:EdouardHue) — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_de_l'op%C3%A9ra%2C_Rennes%2C_France.jpg)
- [Opéra de Rennes.JPG — Odessa3 — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Op%C3%A9ra_de_Rennes.JPG)
- [Operarenneslarge.jpg — Unknown authorUnknown author — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Operarenneslarge.jpg)
- [Rennes - Rennes Opera house - 20220507171956.jpg — Ccangul — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_-_Rennes_Opera_house_-_20220507171956.jpg)
- [Rennes - galeries du Théâtre 20200920-03.jpg — Pymouss — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_-_galeries_du_Th%C3%A9%C3%A2tre_20200920-03.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.67859, 48.11136]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Half round | 15.9 m radius | OSM way 19609637 |
| Attic | 19.6 m | LiDAR 19.5 to 19.9 m |
| Stage roof | 30.9 m | LiDAR 30.8 to 31.4 m |
| Wings | 18.6 m eaves, 23.6 m roofs | LiDAR 18.3 and 23.6 m |

Replaced provider ways: 19609637.

## Modelling choices and limits

Seven bays and two blank ends on the half round, five arcades on each wing towards the square and seven on the side streets; ten statues, after the photographs. The two small light courts are open on the theatre side.

The word OPÉRA, flags, posters, terraces and parasols are left out. The neighbouring houses at the back of the block are not part of the model.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks opera-de-rennes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/opera-de-rennes/opera-de-rennes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids opera-de-rennes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 15427 | 10 | 196160 |
| far | 3815 | 7 | 54956 |

**Cityscape: verified. Full 3D world: verified.**
