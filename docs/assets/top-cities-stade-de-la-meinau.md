# Stade de la Meinau

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Strasbourg, France, batch 2026-12-31 set 2 (Bordeaux, Pau, Toulouse, Strasbourg, southern Belgium, Luxembourg).

## Identity and evidence

The home of Strasbourg football as renovated from 2023 to 2026: a tall south stand screened by white vertical blades cut from retired aircraft fuselages, and three lower stands under one hung roof behind a pale curved skin.

**Architect:** Renovation by Populous and Rey-de-Crécy, 2023 to 2026 (living architects: owner to decide on rights before publishing).

- [Stade de la Meinau, Wikipedia](https://fr.wikipedia.org/wiki/Stade_de_la_Meinau)
- [Populous: fuselage façade installed, October 2025](https://populous.com/article/environmental-world-first-for-stade-de-la-meinau-as-upcycled-aircraft-fuselages-are-installed-onto-stadium-facade)
- [Populous: Stade de la Meinau renovation](https://populous.com/showcases/strasbourg-stade-de-la-meinau-renovation)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Strasbourg StadeMeinau 08.JPG — © Ralph Hammann - Wikimedia Commons — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Strasbourg_StadeMeinau_08.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [7.75513,48.55991]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Three lower stands | roof 18.5 m outside to 19.9 m at the pitch edge, masts about 23 m | LiDAR HD |
| South stand | about 152 m long, from the building work seen on the aerial | IGN aerial |
| Blade front | 4,050 m² in 196 panels, so about 27 m high over that length | Populous; calculated |
| Pitch | 105 × 68 m | IGN aerial |

Replaced mapped objects: none. 

## Modelling choices and limits

Club colours on the seats are kept, crests, lettering and advertising are left out.

The height model and the aerial are older than the new south stand. Its height, roof slope and masts, and the pale skin round the other three stands, follow the architects’ published pictures and one 2025 photograph, not a survey. Whether the skin was finished as drawn could not be checked.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks stade-de-la-meinau`
- Focused test: `node --test src/peregrine/landmarks/top-cities/stade-de-la-meinau/stade-de-la-meinau.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids stade-de-la-meinau --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 9,174 | 14 | 139,856 |
| far | 2,078 | 8 | 42,312 |

**Cityscape: checked in the app, passed. Full 3D world: checked in the app, passed.**
