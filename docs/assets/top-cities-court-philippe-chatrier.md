# Court Philippe-Chatrier

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Paris, France, batch 2026-12-31 (paris-monuments).

## Identity and evidence

The centre court of Roland-Garros: a square stadium of white screens and steep stands round the clay court, rebuilt for 2019, with the eleven winged beams of the folding roof of 2020 parked over the north stand.

First stadium by Louis Faure-Dujarric, 1928; rebuilt 2018–2020, ACD Girardet & Associés and DVVD (Daniel Vaniche). Recent architects: rights to be decided by the owner.

- [Court Philippe-Chatrier, Wikipedia (dates, architects, roof)](https://fr.wikipedia.org/wiki/Court_Philippe-Chatrier)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [2007 court central Philippe Chatrier.jpg — Nawal from Paris, France — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:2007_court_central_Philippe_Chatrier.jpg)
- [ChatrierVide.JPG — Mamiejeanjean — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:ChatrierVide.JPG)
- [2017 Roland Garros Qualifying Tournament - 115.jpg — Shev123 — CC0; comparison only](https://commons.wikimedia.org/wiki/File:2017_Roland_Garros_Qualifying_Tournament_-_115.jpg)
- [Court Philippe-Chatrier 01.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Court_Philippe-Chatrier_01.jpg)
- [Court Philippe-Chatrier 06.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Court_Philippe-Chatrier_06.jpg)
- [Court Philippe-Chatrier 10.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Court_Philippe-Chatrier_10.jpg)
- [Court Philippe-Chatrier 15.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Court_Philippe-Chatrier_15.jpg)
- [Court Philippe-Chatrier 19.jpg — Rémih — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Court_Philippe-Chatrier_19.jpg)
- [Court Philippe Chatrier - Paris XVI (FR75) - 2024-02-18 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Court_Philippe_Chatrier_-_Paris_XVI_(FR75)_-_2024-02-18_-_1.jpg)
- [Court Philippe Chatrier - Paris XVI (FR75) - 2024-02-18 - 5.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Court_Philippe_Chatrier_-_Paris_XVI_(FR75)_-_2024-02-18_-_5.jpg)
- [Change of net (from doubles to singles) at the 2024 Summer Olympics (1).jpg — Like tears in rain — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Change_of_net_(from_doubles_to_singles)_at_the_2024_Summer_Olympics_(1).jpg)
- [Court Philippe-Chatrier at the 2024 Summer Olympics (3).jpg — Like tears in rain — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Court_Philippe-Chatrier_at_the_2024_Summer_Olympics_(3).jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.24925,48.8471]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Plan | about 106 × 107 m | LiDAR and aerial photograph |
| Rim | 24.3 m above the outside ground | LiDAR 24.3–25 |
| Parked roof | about 29.7 m | LiDAR 29.6–29.9 |
| Clay court | 22 × 44 m with its surround | aerial photograph |

Outer edge of the stadium and its roof set out on the IGN aerial photograph and LiDAR; OpenStreetMap maps it as many building parts: none. 

## Modelling choices and limits

Seats are stepped rows without single chairs. The roof is parked, as it is most of the year, which also shows the clay court from above.

No sponsor boards, club names or lettering. The clay is about two metres below the outside ground in life and is drawn just above it, so the map ground does not cover it. The roof is always shown open.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks court-philippe-chatrier`
- Focused test: `node --test src/peregrine/landmarks/top-cities/court-philippe-chatrier/court-philippe-chatrier.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids court-philippe-chatrier --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 8876 | 14 | 134764 |
| far | 916 | 8 | 25372 |

**Cityscape: verified. Full 3D world: verified.**
