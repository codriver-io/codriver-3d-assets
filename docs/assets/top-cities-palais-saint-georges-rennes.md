# Palais Saint-Georges

Original procedural exterior, Rennes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The former abbey of 1670 above its gardens: nineteen granite arches along the terrace, two rows of small windows, a slate mansard with alternating dormers, a carved central gable with a cross, and a tall-roofed pavilion at each end.

- [Palais Saint-Georges (Wikipédia)](https://fr.wikipedia.org/wiki/Palais_Saint-Georges)
- [OSM mapped outline (way 81172902)](https://www.openstreetmap.org/way/81172902)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Rennes - palais Saint-Georges 20260419-01.jpg — Pymouss — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_-_palais_Saint-Georges_20260419-01.jpg)
- [Rennes - palais Saint-Georges 20260419-04.jpg — Pymouss — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_-_palais_Saint-Georges_20260419-04.jpg)
- [Palais Saint-Georges, Rennes 01.jpg — John Samuel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Saint-Georges%2C_Rennes_01.jpg)
- [Palais Saint-Georges, Rennes 05.jpg — John Samuel — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Palais_Saint-Georges%2C_Rennes_05.jpg)
- [Rennes 121229-97 Palais Saint-Georges.jpg — Pymouss — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Rennes_121229-97_Palais_Saint-Georges.jpg)
- [PalaisStGeorgesRennes.jpg — Franquis — Public domain; comparison only](https://commons.wikimedia.org/wiki/File:PalaisStGeorgesRennes.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.67406, 48.11178]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole range | 87 m by 14 m | OSM way 81172902 |
| Main roof | 25.4 m above the garden | LiDAR 25.3 m |
| Pavilions | 26.8 and 26.4 m | LiDAR 26 to 27 m |
| Rear wings | 17 and 19.6 m | LiDAR 17 and 19.7 m |
| Low eastern wing | 13.6 m | LiDAR 13.7 m |

Replaced provider ways: 81172902.

## Modelling choices and limits

The court side is plain and its ground is drawn level with the garden, though it is about 2.4 m higher on site. Dormers of the court side are a regular suggestion.

The large iron letters of the abbess’s name are only suggested by small plain anchors. The gardens, hedges, fire station vehicles and the swimming bath are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks palais-saint-georges-rennes`
- Focused test: `node --test src/peregrine/landmarks/top-cities/palais-saint-georges-rennes/palais-saint-georges-rennes.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids palais-saint-georges-rennes --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 26250 | 9 | 328412 |
| far | 4315 | 6 | 53728 |

**Cityscape: verified. Full 3D world: verified.**
