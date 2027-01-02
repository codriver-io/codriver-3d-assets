# Grande halle de la Villette

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The former cattle market hall of La Villette (Jules de Mérindol, 1867), 241 m long: a cast-iron hall with long low slopes, a raised nave with glazed gables, saw-tooth roof lights and a clock over the entrance.

Jules de Mérindol (1815–1888), 1867; refurbished by Bernard Reichen and Philippe Robert, 1985. Recent part: rights to be decided by the owner.

- [Grande halle de la Villette, Wikipedia (dates, architects)](https://fr.wikipedia.org/wiki/Grande_halle_de_la_Villette)
- [OSM mapped outline (63971649)](https://www.openstreetmap.org/way/63971649)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [La Grande Halle April 21, 2007.jpg — Thomas Claveirole — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:La_Grande_Halle_April_21,_2007.jpg)
- [Grande halle de La Villette, Paris 25 August 2013.jpg — flightlog — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_halle_de_La_Villette,_Paris_25_August_2013.jpg)
- [Grande halle de la Villette, Paris 12 March 2016 002.jpg — Guilhem Vellut from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_halle_de_la_Villette,_Paris_12_March_2016_002.jpg)
- [Grande halle de La Villette 1 (26-09-2017).jpg — Remont — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_halle_de_La_Villette_1_(26-09-2017).jpg)
- [Grande Halle Villette Paris 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_Halle_Villette_Paris_1.jpg)
- [Grande Halle Villette Paris 4.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Grande_Halle_Villette_Paris_4.jpg)
- [Club France Grande Halle Villette - Paris XIX (FR75) - 2024-07-25 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Club_France_Grande_Halle_Villette_-_Paris_XIX_(FR75)_-_2024-07-25_-_2.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.3905,48.8911]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | 87 × 241 m | OSM way |
| Eaves | about 5.3 m | LiDAR |
| Nave ridge | 17.8 m, ridge light 19.3 m | LiDAR |
| Roof lights | level tops at about 11.4 m | LiDAR |

Replaced provider ways: 63971649. 

## Modelling choices and limits

The gable lattice is drawn as thin bars in front of one glass sheet; at a distance only the main lines are kept.

The red event lettering on the gable is left out. The interior and its stages are not modelled; the open bays end at a dark glazed wall.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks grande-halle-de-la-villette`
- Focused test: `node --test src/peregrine/landmarks/top-cities/grande-halle-de-la-villette/grande-halle-de-la-villette.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids grande-halle-de-la-villette --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5504 | 10 | 100648 |
| far | 928 | 7 | 26404 |

**Cityscape: verified. Full 3D world: verified.**
