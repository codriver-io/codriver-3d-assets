# Théâtre Graslin

Original procedural exterior, Nantes, France, rennes-nantes-caen batch 2026-12-31.

## Identity and evidence

The city theatre: eight tall Corinthian columns above a flight of steps, a dark glazed porch between two inscribed panels, and a stepped attic lined with eight statues, in front of a long plain block under a low slate roof.

**Architect:** Mathurin Crucy, opened in 1788 and rebuilt by him by 1813.

- [Théâtre Graslin (Wikipédia)](https://fr.wikipedia.org/wiki/Th%C3%A9%C3%A2tre_Graslin)
- [OSM mapped outline (way 28770310)](https://www.openstreetmap.org/way/28770310)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Théâtre Graslin - Place Graslin, Nantes.jpg — Selbymay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_Graslin_-_Place_Graslin%2C_Nantes.jpg)
- [Place Graslin et Théâtre Graslin a Nantes.jpg — This Photo was taken by Wolfgang Moroder. Feel free to use my photos, but please — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_Graslin_et_Th%C3%A9%C3%A2tre_Graslin_a_Nantes.jpg)
- [Théâtre Graslin à Nantes - Loire Atlantique.jpg — Olga.Mach — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_Graslin_%C3%A0_Nantes_-_Loire_Atlantique.jpg)
- [Théâtre Graslin (2).jpg — Avi1111 dr. avishai teicher — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_Graslin_%282%29.jpg)
- [Théâtre Graslin - Les huit muses.jpg — Selbymay — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_Graslin_-_Les_huit_muses.jpg)
- [Nantes - théâtre Graslin (03).JPG — Fab5669 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Nantes_-_th%C3%A9%C3%A2tre_Graslin_%2803%29.JPG)
- [Place Graslin 4 - 2014.JPG — Pj44300 — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Place_Graslin_4_-_2014.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-1.56222, 47.21365]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Overall | 32 by 69 m | OSM way 28770310 |
| Main cornice | 15.4 m | LiDAR 15 m |
| Attic | 19 m, statues 21.6 m | LiDAR 18 to 19 m, photographs |
| Side walls | 12.6 m | LiDAR 12.4 to 13.5 m |
| Roof ridge | 20 m, auditorium 22.2 m | LiDAR 20 to 22 m |

Replaced provider ways: 28770310.

## Modelling choices and limits

The flanks and the back are hidden by neighbouring streets in the photographs: their windows are a regular suggestion.

The inscriptions, banners, lamps, posters and the fountain of the square are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks theatre-graslin`
- Focused test: `node --test src/peregrine/landmarks/top-cities/theatre-graslin/theatre-graslin.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids theatre-graslin --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9321 | 9 | 131100 |
| far | 1625 | 4 | 26808 |

**Cityscape: verified. Full 3D world: verified.**
