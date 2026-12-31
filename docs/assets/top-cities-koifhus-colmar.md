# Koïfhus (Ancienne Douane)

Original procedural exterior, Colmar, France, France batch 2026-12-30.

## Identity and evidence

Colmar’s customs house of 1480, the oldest public building in the town: a long hall under a steep hipped roof of green glazed lozenge tiles, with a stone balustrade, a continuous row of mullioned windows, arched portals and a clock turret; behind it a wing on passage arches with a flowered timber gallery, an outside stair, a half-timbered stair turret and a house with stepped gables.

- [Koïfhus, Colmar](https://fr.wikipedia.org/wiki/Ko%C3%AFfhus)
- [OSM mapped outline (way 47574025)](https://www.openstreetmap.org/way/47574025)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [FR Colmar 20080828 018.jpg — HNH — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:FR_Colmar_20080828_018.jpg)
- [Colmar - Koifhus - 2009-05-24 MG 4430.jpg — Poudou99 / aka Kootshisme — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Colmar_-_Koifhus_-_2009-05-24_MG_4430.jpg)
- [Colmar-Koifhus.jpg —  — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:Colmar-Koifhus.jpg)
- [Colmar Koifhus 3.jpg — Shadowgate from Novara, ITALY — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Colmar_Koifhus_3.jpg)
- [Colmar-Koifhus01.jpg — it:Utente:Civvi — CC BY 2.5; comparison only](https://commons.wikimedia.org/wiki/File:Colmar-Koifhus01.jpg)
- [Colmar (Haut-Rhin) - Place de l'Ancienne Douane - Koïfhus (ancienne douane) (façade est).jpg — Morio60 — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Colmar_(Haut-Rhin)_-_Place_de_l%27Ancienne_Douane_-_Ko%C3%AFfhus_(ancienne_douane)_(fa%C3%A7ade_est).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.35908, 48.07586]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main hall | 33.4 × 15.5 m, long axis 125.9° | OSM way 47574025 |
| Main ridge | 22 m | LiDAR 211.9 m on ground 189.9 m |
| Balustrade | 11.9 m | LiDAR |
| Clock turret with vane | 29 m | photographs scaled on the ridge |
| Wing ridge | 14.1 m | LiDAR |
| North house | ridge 16.6 m | LiDAR |

Replaced provider ways: 47574025. One mapped way holds the hall, the wing and the north house. The houses of the Grand-Rue around it are not owned.

## Modelling choices and limits

The lozenge pattern is geometry, thin strips 0.10 m proud of the tiles, and doubles its spacing in the far model. The balustrade is built baluster by baluster near and as a screen far away.

The carved arms over the portals, window grilles and the painted interior are left out. Window positions follow the photographed rhythm, not a survey. The passage under the wing is shown as deep dark arches, not as a walk-through.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks koifhus-colmar`
- Focused test: `node --test src/peregrine/landmarks/top-cities/koifhus-colmar/koifhus-colmar.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids koifhus-colmar --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8975 | 14 | 137328 |
| far | 2570 | 7 | 42760 |

**Cityscape: verified. Full 3D world: verified.**
