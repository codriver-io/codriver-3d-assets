# Cirque d'Hiver

Original procedural exterior, Paris, France, Paris and Nantes batch 2026-12-31.

## Identity and evidence

A twenty-sided circus building opened in 1852 beside Boulevard du Temple. Columns stand on every corner between painted friezes, two bronze riders guard the door, and a shallow ribbed roof carries a glazed lantern.

Architect: Jacques Ignace Hittorff (1852). Public domain.

- [Wikipedia: Cirque d'Hiver](https://fr.wikipedia.org/wiki/Cirque_d%27hiver_(Paris))
- [OSM mapped outline (way 63647577)](https://www.openstreetmap.org/way/63647577)
- [OSM mapped outline (way 1081618315)](https://www.openstreetmap.org/way/1081618315)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Paris (75011) Cirque d'hiver 01.JPG — GO69 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_(75011)_Cirque_d%27hiver_01.JPG)
- [Cirque d'hiver juin 2015.JPG — Thomon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cirque_d%27hiver_juin_2015.JPG)
- [Cirque d'hiver-Cavalier.JPG — FLLL — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cirque_d%27hiver-Cavalier.JPG)
- [Cirque d'hiver, Paris 11e, Southwest view 20140316 1.jpg — DXR — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Cirque_d%27hiver,_Paris_11e,_Southwest_view_20140316_1.jpg)
- [Paris - Cirque d'hiver 01.jpg — Coyau — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris_-_Cirque_d%27hiver_01.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3673, 48.8632]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main body | 20 sides, 41 m across | mapped outline and aerial photograph |
| Eaves | 16 m | LiDAR |
| Lantern roof | 27 m | LiDAR |
| Podium, windows and friezes | levels at 5, 8.8, 11 and 14 m | photographs scaled on the LiDAR eaves |
| Finial | 31 m | estimated from photograph |
| Service buildings | 10 m | LiDAR |

Replaced provider ways: 63647577, 1081618315.

## Modelling choices and limits

The service buildings behind are included, plainly, because the map draws them as one building with the circus.

The friezes are groups of small raised shapes, not copies of the carvings. The sign over the door is a blank tablet and the posters are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks cirque-d-hiver`
- Focused test: `node --test src/peregrine/landmarks/top-cities/cirque-d-hiver/cirque-d-hiver.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids cirque-d-hiver --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 16860 | 14 | 244548 |
| far | 2861 | 8 | 51940 |

**Cityscape: verified. Full 3D world: verified.**
