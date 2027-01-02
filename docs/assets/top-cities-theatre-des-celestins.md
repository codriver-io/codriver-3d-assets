# Théâtre des Célestins

Original procedural exterior, Lyon, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The Italian-style playhouse of 1877, rebuilt in 1881, that closes the place des Célestins. The model shows its front with three arched doors under bowed balconies, the giant columns and three arched windows, the tall attic with its segmental pediment under a dark domed roof, and behind it the stage house with stepped gables, green copper roof and two ventilation lanterns.

Architect: Gaspard André, 1877; rebuilt by him after a fire, 1881.

- [Wikipedia: Théâtre des Célestins](https://fr.wikipedia.org/wiki/Th%C3%A9%C3%A2tre_des_C%C3%A9lestins)
- [OSM mapped outline (82394457)](https://www.openstreetmap.org/way/82394457)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Lyon. Théâtre des Célestins.jpg — Tony Castle — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon._Th%C3%A9%C3%A2tre_des_C%C3%A9lestins.jpg)
- [Théâtre Célestins Lyon 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_C%C3%A9lestins_Lyon_1.jpg)
- [Le théatre des Célestins en 1884.jpg — Antoine Berthier-geoffray — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Le_th%C3%A9atre_des_C%C3%A9lestins_en_1884.jpg)
- [Théâtre Célestins - Lyon II (FR69) - 2025-08-20 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_C%C3%A9lestins_-_Lyon_II_%28FR69%29_-_2025-08-20_-_1.jpg)
- [Théâtre Célestins - Lyon II (FR69) - 2025-08-20 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_C%C3%A9lestins_-_Lyon_II_%28FR69%29_-_2025-08-20_-_2.jpg)
- [Lyon 2e - Place des Célestins - Théâtre des Célestins.jpg — Romainbehar — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_2e_-_Place_des_C%C3%A9lestins_-_Th%C3%A9%C3%A2tre_des_C%C3%A9lestins.jpg)
- [Théâtre des Célestins (Lyon, 2025).jpg — Corentin Eustacchi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_des_C%C3%A9lestins_%28Lyon,_2025%29.jpg)
- [Théâtre des Célestins (Lyon).jpg — Eagertourist — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Th%C3%A9%C3%A2tre_des_C%C3%A9lestins_%28Lyon%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.83132, 45.759984]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Footprint | 35 x 37.5 m | mapped outline, checked on the air photograph |
| Side wings | cornice 20.4 m, roof 22.4 m | measured on LiDAR |
| Domed roof | 25.4 to 30 m, 32.2 m at the ridge | measured on LiDAR |
| Stage house | eaves 29.9 m, ridge 34.7 m | measured on LiDAR |
| Lanterns | 38.6 and 36.7 m | measured on LiDAR (38 and 36.6 m read) |
| Doors, balconies, columns |  | scaled from a frontal photograph against the measured width |

Replaced provider ways: 82394457. The neighbouring houses against the back wall keep their own outlines.

## Modelling choices and limits

The model is centred on the main front, which looks east-south-east over the square.

The side fronts are hidden by trees and narrow streets in the photographs, so their seven bays and three storeys are assumed. Statues, masks and reliefs are reduced to rounded masses, the lightning rods and the lettering are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks theatre-des-celestins`
- Focused test: `node --test src/peregrine/landmarks/top-cities/theatre-des-celestins/theatre-des-celestins.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids theatre-des-celestins --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 7,633 | 12 | 122,760 |
| far | 2,187 | 8 | 43,280 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
