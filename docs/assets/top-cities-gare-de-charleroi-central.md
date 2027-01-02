# Charleroi-Central station

Original procedural exterior, Charleroi, Belgium, batch 2026-12-31 (Brussels to Charleroi, Toronto, Lisbon).

## Identity and evidence

Charleroi's 1874 station building facing the Sambre: the tall gabled stone centre with its great glazed arch, fan-shaped glazing and clock, giant pilasters and raking cornice, the two-storey wings under dark roofs, the mansard-roofed end pavilions, low end annexes and the platform canopy behind.

- [Charleroi-Central railway station (Wikipedia)](https://en.wikipedia.org/wiki/Charleroi-Central_railway_station)
- [OSM mapped outline (way 1416169820)](https://www.openstreetmap.org/way/1416169820)
- [Service public de Wallonie, LiDAR surface and terrain models 2021-2022 and orthophotos, CC BY 4.0: heights and setting-out](https://geoportail.wallonie.be/)
- [Gare de Charleroi-Sud - levé de soleil sur la façade - 01.jpg — Jmh2o — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_de_Charleroi-Sud_-_lev%C3%A9_de_soleil_sur_la_fa%C3%A7ade_-_01.jpg)
- [Gare du Sud de Charleroi - 2016-07-10 - 01.jpg — Jmh2o — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_du_Sud_de_Charleroi_-_2016-07-10_-_01.jpg)
- [Charleroi Sud dworzec.jpg — Andrzej Otrębski — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_Sud_dworzec.jpg)
- [Station Charleroi-Zuid Gebouw.jpg — Japplemedia — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Station_Charleroi-Zuid_Gebouw.jpg)
- [Charleroi Sud front entrance.jpg — Smiley.toerist — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Charleroi_Sud_front_entrance.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [4.438783, 50.404911]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Whole front | about 143 m, facing north | Mapped outline |
| Central pavilion | 21 m wide, eaves 16 m, apex 20.6 m | SPW Wallonia LiDAR 2021-2022 and photographs |
| Great arch | 13 m wide, 15.5 m high | Photograph proportion |
| Wings | about 31 m each, roof ridge 11.4 m | LiDAR |
| End pavilions | 16 m wide, 15.5 m high | LiDAR |
| End annexes | about 6 m | LiDAR |

Replaced provider outlines: 1416169820. The platform canopy is shown only along the building; train platforms stay with the map.

## Modelling choices and limits

Symmetrical neoclassical front after the photographs; heights from the LiDAR surface model; the arch glazing shown with its spokes, inner arch and clock.

The station lettering and railway logo are left out; the clock face is plain. Carved ornament is simplified, rear and side openings are schematic, and the flag poles, signs and bus station are omitted. The footbridge wing to the north-east is left to the map.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks gare-de-charleroi-central`
- Focused test: `node --test src/peregrine/landmarks/top-cities/gare-de-charleroi-central/gare-de-charleroi-central.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids gare-de-charleroi-central --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 5218 | 8 | 80240 |
| far | 1810 | 5 | 31256 |

**Cityscape: verified, near, far and street level. Full 3D world: verified, near, far and street level.**
