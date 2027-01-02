# Chapelle de la Sorbonne

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The domed chapel of the Sorbonne (Jacques Lemercier, 1635–1642), built for Cardinal Richelieu: a two-storey front of columns and pilasters with a clock, a ribbed slate dome with a lantern, four small corner lanterns, and a temple porch on the college court.

Jacques Lemercier (about 1585–1654), built 1635–1642.

- [Chapelle de la Sorbonne, Wikipedia (dates, architect)](https://fr.wikipedia.org/wiki/Chapelle_de_la_Sorbonne)
- [OSM mapped outline (95860808)](https://www.openstreetmap.org/way/95860808)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Sorbona.jpg — Dieglop — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Sorbona.jpg)
- [Sorbonne-Ansicht.jpg — Barnos — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Sorbonne-Ansicht.jpg)
- [Paris, Sainte-Ursule de la Sorbonne -- 2014 -- 1658.jpg — Dietmar Rabich — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris,_Sainte-Ursule_de_la_Sorbonne_--_2014_--_1658.jpg)
- [Paris, Sainte-Ursule de la Sorbonne -- 2014 -- 1653.jpg — Dietmar Rabich — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris,_Sainte-Ursule_de_la_Sorbonne_--_2014_--_1653.jpg)
- [Paris, Sainte-Ursule de la Sorbonne -- 2014 -- 1660.jpg — Dietmar Rabich — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris,_Sainte-Ursule_de_la_Sorbonne_--_2014_--_1660.jpg)
- [Paris, Sainte-Ursule de la Sorbonne -- 2014 -- 1659.jpg — Dietmar Rabich — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Paris,_Sainte-Ursule_de_la_Sorbonne_--_2014_--_1659.jpg)
- [Façade chapelle Sorbonne, place de la Sorbonne, Paris 5e 2.jpg — Polymagou — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_chapelle_Sorbonne,_place_de_la_Sorbonne,_Paris_5e_2.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.34285,48.8485]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 53 × 33 m with the court porch | OSM way and LiDAR |
| Front | 22.8 m to the cornice, 25.8 m to the gable | LiDAR and photographs |
| Dome | 42 m, 17 m across | LiDAR |
| Cross | 52.1 m | LiDAR and photographs |

Replaced provider ways: 95860808. 

## Modelling choices and limits

The dome and the front on the square carry the detail; the sides that face college walls stay plain.

Capitals, coats of arms and the clock ornament are simplified. The college buildings that touch the chapel stay with the base map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks chapelle-de-la-sorbonne`
- Focused test: `node --test src/peregrine/landmarks/top-cities/chapelle-de-la-sorbonne/chapelle-de-la-sorbonne.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids chapelle-de-la-sorbonne --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8413 | 12 | 137312 |
| far | 2737 | 7 | 50136 |

**Cityscape: verified. Full 3D world: verified.**
