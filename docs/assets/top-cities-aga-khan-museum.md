# Aga Khan Museum

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Toronto, Canada, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Fumihiko Maki's museum of 2014 in Toronto: a white granite box whose walls fold in at mid height and flare out again, a wedge cut before the faceted hexagon of the auditorium, a deep entrance under a thin metal wing and a glazed courtyard in the middle.

Architect: Fumihiko Maki (died 2024), with Moriyama & Teshima as architect of record, opened 2014. The owner decides about rights before publication.

- [Aga Khan Museum (Wikipedia)](https://en.wikipedia.org/wiki/Aga_Khan_Museum)
- [OSM mapped outline (way 229680078)](https://www.openstreetmap.org/way/229680078)
- [Natural Resources Canada HRDEM (1 m surface and terrain models) (Open Government Licence - Canada) and City of Toronto orthophotos (Open Government Licence - Toronto): heights and setting-out](https://open.canada.ca/data/en/dataset/957782bf-847c-4644-a757-e383c0057995)
- [Aga Khan Museum 2022.jpg — Canmenwalker — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aga_Khan_Museum_2022.jpg)
- [Aga Khan Museum in Toronto - Entrance.jpg — JohnOyston — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aga_Khan_Museum_in_Toronto_-_Entrance.jpg)
- [Aga Khan Museum in Toronto - Reflecting Pool.jpg — JohnOyston — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aga_Khan_Museum_in_Toronto_-_Reflecting_Pool.jpg)
- [Aga Khan Museum in Toronto- Exterior.jpg — JohnOyston — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aga_Khan_Museum_in_Toronto-_Exterior.jpg)
- [Aga Khan Museum Courtyard.jpg — Canmenwalker — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aga_Khan_Museum_Courtyard.jpg)
- [Aghakhan Museum in Canada by Mardetanha (30).jpg — Mardetanha — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Aghakhan_Museum_in_Canada_by_Mardetanha_%2830%29.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [-79.33222, 43.72528]. Rigid local ground plane y=0 at the forecourt; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Roof outline | 58.5 m by 84.8 m | OSM outline; HRDEM edge |
| Roof and edge | 12.5 m and 13 m | HRDEM 12.5 m and 13.0 m |
| Fold of the walls | 6.6 m up, 2.3 m behind the roof edge | photographs 1 and 4 |
| Auditorium | 19.8 m | HRDEM 19.7 m |
| Raised gallery and glass lantern | 15.35 m and 15.7 m | HRDEM 15.0 m on the edge, 15.3 m |
| Courtyard | 15 m square | HRDEM; orthophoto |

Replaced provider outlines: 229680078. 

## Modelling choices and limits

The stone is drawn with its horizontal joints only. The lettering is suggested with small strokes. The pools and gardens of the park are left to the base map.

The north-east and north-west fronts were not found on photographs; their openings are plain. The depth of the entrance recess is estimated.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aga-khan-museum`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aga-khan-museum/aga-khan-museum.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aga-khan-museum --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 1474 | 11 | 39568 |
| far | 488 | 5 | 16864 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
