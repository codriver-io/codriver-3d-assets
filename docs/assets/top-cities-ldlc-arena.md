# LDLC Arena

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Décines-Charpieu, France, batch 2026-12-31 (second set: Lyon, Saint-Étienne, Vienne, Grenoble, Savoie and Clermont-Ferrand).

## Identity and evidence

The indoor arena beside the Groupama Stadium, opened in November 2023 with up to 16,000 places. The model shows the concrete box wrapped in two hanging screens of perforated metal, the open joint between them that widens towards the cut south-east corner, the glazed foyer, the raised hall roof with its field of solar panels and the lower practice hall on the north side.

Architect: Populous, opened in 2023. Recent architect.

- [Wikipedia: LDLC Arena](https://en.wikipedia.org/wiki/LDLC_Arena)
- [Populous: LDLC Arena](https://populous.com/project/ldlc-arena)
- [Tekla BIM awards: LDLC Arena (structure, stated maximum height 34 m)](https://tekla.com/bim-awards/ldlc-arena)
- [OSM mapped outline (1056671639)](https://www.openstreetmap.org/way/1056671639)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [LDLC Arena - Décines-Charpieu (FR69) - 2023-12-28 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:LDLC_Arena_-_D%C3%A9cines-Charpieu_%28FR69%29_-_2023-12-28_-_1.jpg)
- [LDLC Arena - Décines-Charpieu (FR69) - 2023-12-28 - 2.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:LDLC_Arena_-_D%C3%A9cines-Charpieu_%28FR69%29_-_2023-12-28_-_2.jpg)
- [Avenue Simone-Veil (Décines-Charpieu) en janvier 2024.jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Avenue_Simone-Veil_%28D%C3%A9cines-Charpieu%29_en_janvier_2024.jpg)
- [LDLC Arena (Lyon, FRA) 2023.jpg — Sebleouf — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:LDLC_Arena_%28Lyon,_FRA%29_2023.jpg)
- [LDLC Arena 2024.jpg — Pierre.berendes — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:LDLC_Arena_2024.jpg)
- [LDLC Arena - Décines-Charpieu (FR69) - 2025-02-07 - 1.jpg — Chabe01 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:LDLC_Arena_-_D%C3%A9cines-Charpieu_%28FR69%29_-_2025-02-07_-_1.jpg)
- [LDLC Arena en construction (août 2022).jpg — Sebleouf — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:LDLC_Arena_en_construction_%28ao%C3%BBt_2022%29.jpg)
- [LDLC Arena - Construction janvier 2023, vue 2.jpg — Sebleouf — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:LDLC_Arena_-_Construction_janvier_2023,_vue_2.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.9799, 45.76938]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Outline | main hall 107 × 98 m, practice hall 53 to 58 × 40 m | mapped outline, checked on the air photograph |
| Height of the screens | 24 m, lower screen 5.6 to 14.2 m | estimated: storeys and people in photographs, and shadow lengths in the air photograph against a neighbour of known height |
| Hall roof | 26.6 m with a 0.7 m kerb | estimated the same way; a structural note states a maximum of 34 m, probably from the sunken floor |
| Practice hall | 16.6 m | estimated from its shadow |
| Solar panels | about 85 × 41 m, north half of the roof | read from the air photograph; the owner states 5,500 m² in all |

Replaced provider ways: 1056671639. The single mapped outline of the arena with its practice hall.

## Modelling choices and limits

y=0 is the forecourt. IGN’s LiDAR was flown before the arena was built, so no height is measured directly.

All heights are estimates to about ±2 m, because the public height scan is older than the building. The air photograph shows the last weeks of the works. The perforation of the panels is suggested by two tones, not cut. The east stair, the service doors and the roof plant are simplified; the west and north sides are little photographed. The arena sign and the giant letters are left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks ldlc-arena`
- Focused test: `node --test src/peregrine/landmarks/top-cities/ldlc-arena/ldlc-arena.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids ldlc-arena --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 4,170 | 13 | 75,972 |
| far | 965 | 8 | 27,260 |

**Cityscape: tested in the local app by day and night, good. Full 3D world: tested in the local app by day, good.**
