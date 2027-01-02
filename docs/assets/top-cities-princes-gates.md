# Princes’ Gates

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toronto, Canada, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

The monumental entrance of Exhibition Place in Toronto, opened in 1927: a great arch between detached columns with the Winged Victory above it, two colonnades of nine columns under a row of flags, and curved end pylons with fountains.

Architect: Chapman and Oxley, lead designer Alfred Chapman; sculptor Charles Duncan McKechnie; 1927 (years of death not checked). The owner decides about rights before publication.

- [Princes' Gates (Wikipedia)](https://en.wikipedia.org/wiki/Princes'_Gates)
- [OSM mapped outline (way 22952678)](https://www.openstreetmap.org/way/22952678)
- [Natural Resources Canada HRDEM (1 m surface and terrain models) (Open Government Licence - Canada) and City of Toronto orthophotos (Open Government Licence - Toronto): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Princes Gates in morning light Toronto Ontario- August 2026.jpg — Grishaplantman — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Princes_Gates_in_morning_light_Toronto_Ontario-_August_2026.jpg)
- [2020-09-12 Princes Gates 001.jpg — Thomas1313 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2020-09-12_Princes_Gates_001.jpg)
- [2020-09-12 Princes Gates 004.jpg — Thomas1313 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2020-09-12_Princes_Gates_004.jpg)
- [2020-09-12 Princes Gates 007.jpg — Thomas1313 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:2020-09-12_Princes_Gates_007.jpg)
- [Gate of Exhibition place from back side 03.jpg — Fabian Roudra Baroi — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gate_of_Exhibition_place_from_back_side_03.jpg)
- [ExhibitionPlacePrincesGates11.jpg — Raysonho @ Open Grid Scheduler / Grid Engine — CC0; comparison only](https://commons.wikimedia.org/wiki/File:ExhibitionPlacePrincesGates11.jpg)
- [Exhibition Place gates from the CNE, 2026.jpg — Chicken4War — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Exhibition_Place_gates_from_the_CNE%2C_2026.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.40944, 43.63472]. Rigid local ground plane y=0 at the plaza; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Length | 93 m tip to tip | OSM outline |
| Arch | 7 m wide, crown at 12.6 m | mapped parts; photograph 6 |
| Main cornice and attic | 15.2 m and 17.9 m | HRDEM 15.1 to 15.4 m and 17.9 m |
| Top of the statue | 25.5 m | photograph 6 scaled on the cornice; the elevation model catches 22.9 m of it |
| Colonnades | nine columns a side, 2.8 m apart, 10.6 m high | mapped columns; HRDEM 10.6 m |
| Pylons | cornice 11.3 m, attic 13 m, arms to 16 m | HRDEM 13.2 to 14.5 m; photograph 3 |

Replaced provider outlines: 22952678. 

## Modelling choices and limits

The inscription is drawn with plain strokes. The flags are all drawn as Canadian flags, as on photograph 2. The two halves are mirrored; the arms and the seated figures on the pylons differ a little in reality.

The top of the statue is scaled from a photograph, within about half a metre. The published 20 metres seems to leave the statue out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks princes-gates`
- Focused test: `node --test src/peregrine/landmarks/top-cities/princes-gates/princes-gates.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids princes-gates --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 21310 | 9 | 295936 |
| far | 7815 | 6 | 116204 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
