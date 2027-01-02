# Aéroport Lyon-Saint-Exupéry

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lyon, France, batch 2026-12-31 (Lyon, Saint-Étienne, Grenoble and Savoie).

## Identity and evidence

Lyon's airport as a driver meets it: the great dark disc of Terminal 1 with its four sunk gardens and leaning glass, and the two white crescents of 1975, roofed like a quilt of small pyramids. The model joins them with the low links and the square block between the crescents, and leaves out aircraft, names and the rest of the airfield.

Architect: Guillaume Gillet, 1975 (crescents); Rogers Stirk Harbour + Partners with Chabanne, 2017 (Terminal 1 disc and fan)

- [Aéroport Lyon-Saint-Exupéry](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Lyon-Saint-Exup%C3%A9ry)
- [OSM mapped outline (5067020, 5067092, 119454890, 495201228, 495201230, 365534615)](https://www.openstreetmap.org/way/5067020)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Vue_aérienne_d'une_partie_de_l'aéroport_de_Lyon_Saint-Exupéry_et_de_la_gare_TGV_(septembre_2022).jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Vue_a%C3%A9rienne_d'une_partie_de_l'a%C3%A9roport_de_Lyon_Saint-Exup%C3%A9ry_et_de_la_gare_TGV_%28septembre_2022%29.jpg)
- [Lyon_saint-exupery_aeroport_airport.JPG — StéfanLD — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_saint-exupery_aeroport_airport.JPG)
- [Aéroport_Lyon_saint_Exupéry.jpg — Exilexi — CC BY 4.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_Lyon_saint_Exup%C3%A9ry.jpg)
- [Lyon_Saint-Exupéry_-_accès_aux_portes_R,_S,_U_du_terminal_2.jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Lyon_Saint-Exup%C3%A9ry_-_acc%C3%A8s_aux_portes_R%2C_S%2C_U_du_terminal_2.jpg)
- [Terminal_et_attente_à_Lyon_Saint-Exupéry_(janvier_2020).jpg — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Terminal_et_attente_%C3%A0_Lyon_Saint-Exup%C3%A9ry_%28janvier_2020%29.jpg)
- [LyonStExepuryNOV2018-1.jpg — Milliped — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:LyonStExepuryNOV2018-1.jpg)
- [LYS_AIRPORT_FROM_FLIGHT_LYS-BOD_A319_EASYJET_G-EZNC_(16080914857).jpg — Eric Salard — CC BY-SA 2.0; comparison only](https://commons.wikimedia.org/wiki/File:LYS_AIRPORT_FROM_FLIGHT_LYS-BOD_A319_EASYJET_G-EZNC_%2816080914857%29.jpg)
- [SaintExupery-2012.jpg — Cqui — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:SaintExupery-2012.jpg)
- [Le_tarmac_de_nuit_-_Terminal_2_(Lyon_Saint-Exupéry)_en_janvier_2022.JPG — Benoît Prieur — CC0; comparison only](https://commons.wikimedia.org/wiki/File:Le_tarmac_de_nuit_-_Terminal_2_%28Lyon_Saint-Exup%C3%A9ry%29_en_janvier_2022.JPG)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [5.0785, 45.719]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Disc of Terminal 1 | 177 m across the roof edge, roof at 16.7 m, hub at 17.8 m | LiDAR HD, orthophoto |
| Sunk gardens | four, 28 m deep in plan, floor at 12.9 m | LiDAR HD, orthophoto |
| Fan hall | roof arc of 154.7 m radius, 16.7 m high | LiDAR HD, mapped outline |
| Quilted roofs | two rows of pyramids, 16 on the south arm and 8 on the north, every 12 to 14 m, peaks 13.7 to 14.6 m, hollows 8.3 to 9.2 m | LiDAR HD, median of all bays |
| North arm, outer roof | rising from 10.7 to 12.85 m over 19.6 m | LiDAR HD |
| Square block | about 75 m square at 14.7 m, 54 m square at 22.3 m, core 23.8 m | LiDAR HD |
| Links | 10.05 m and 8.85 m | LiDAR HD |
| Façades | storey heights, struts, mullions | estimated from photographs |

Replaced provider ways: 5067020, 5067092, 119454890, 495201228, 495201230, 365534615. Terminal 1 (disc, fan, both links, south crescent), the square block, Terminal 2 (north crescent, north block and its two piers) and the fixed walkways.

## Modelling choices and limits

y=0 is the Terminal 1 forecourt, 238.8 m NGF. Every pyramid of a crescent uses the median measured bay. The TGV station's gallery ends on the north-west face of the square block and belongs to the station's own model.

The façades are estimated: strut count and seat, mullions, storey bands, the windows of the square block and of the north arm's apron side. The two piers behind the north block lie outside the LiDAR tile, so their 8.2 m height is carried on from the measured first 40 m. The raised departures road along the inside of the crescents (about 4.3 m up) and the separate curved canopy before Terminal 2 are left to the base map. Fixed walkways are plain boxes; moving bridges, aircraft, signs and the hotel towers are left out. The control tower is not modelled: it does not appear in the map data within reach of the terminals. The apron south of the disc is 1.5 to 2 m higher than the forecourt.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-lyon-saint-exupery`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-lyon-saint-exupery/aeroport-lyon-saint-exupery.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-lyon-saint-exupery --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 32130 | 13 | 426948 |
| far | 10890 | 8 | 157168 |

**Seen in the app on 2026-12-31. Cityscape: near, street and far by day, near at night. Full 3D world: near by day, on a public elevation set and not production's own. Not checked: a real car, MCU2 frame rate.**
