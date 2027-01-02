# Lille-Lesquin airport terminal

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Lesquin, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

Lille-Lesquin airport terminal: a long glass hall under a tilted metal roof with a round rooflight, a blade-like ridge and pointed west wing, a raked louvred east wing, and boarding walkways on the apron side.

Architect: Denis Sloan according to the PSS-archi database (not known whether living), 1996.

- [Aéroport de Lille-Lesquin](https://fr.wikipedia.org/wiki/A%C3%A9roport_de_Lille-Lesquin)
- [OSM mapped outline (way 756936446)](https://www.openstreetmap.org/way/756936446)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [LIL airport main terminal (2).jpg — Olivier Cleynen — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:LIL_airport_main_terminal_(2).jpg)
- [LIL airport main terminal (5).jpg — Olivier Cleynen — CC0; comparison only](https://commons.wikimedia.org/wiki/File:LIL_airport_main_terminal_(5).jpg)
- [Lille-Lesquin International Airport - Terminal - Outside - 3.jpg — Own work — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille-Lesquin_International_Airport_-_Terminal_-_Outside_-_3.jpg)
- [Aéroport de Lille-Lesquin La tour de controle.jpg — Serge Ottaviani — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:A%C3%A9roport_de_Lille-Lesquin_La_tour_de_controle.jpg)
- [Lille-Lesquin International Airport - Control tower - 2.jpg — Own work — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Lille-Lesquin_International_Airport_-_Control_tower_-_2.jpg)
- [Jielbeaumadier aeroport de lesquin 2010.jpg — Jiel Beaumadier (http://jiel.b.free.fr) — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Jielbeaumadier_aeroport_de_lesquin_2010.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [3.106, 50.571]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

| Element | Dimension | Evidence |
| --- | --- | --- |
| Main hall | about 158 x 55 m, roof 12 m (north) to 15.4 m (apron edge) | IGN LiDAR HD, aerial |
| Rooflight | 25.6 m across, 15.3 m | IGN LiDAR HD, aerial |
| East wing | rises from 11 m to 27 m over 68 m | IGN LiDAR HD |
| Blade and west wing | 18.6 m at the west end | IGN LiDAR HD; the pointed shape estimated from photographs |
| Canopy, glazing bays, walkways | canopy 12.1 m; bays 3.4 to 4.5 m | estimated from photographs and aerial |

Replaced provider objects: way/756936446, way/36703485, way/1160914256, way/1160914257. The model owns the terminal ways 756936446, 36703485, 1160914256 and 1160914257.

## Modelling choices and limits



No aircraft and no airline or company names. The control tower stands away from the terminal (no tower in the 270 m LiDAR tile) and is not modelled; the departures road deck is left to the map so a car there is not hidden; car parks are left out. Struts and glazing rhythm are approximate.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks aeroport-lille-lesquin`
- Focused test: `node --test src/peregrine/landmarks/top-cities/aeroport-lille-lesquin/aeroport-lille-lesquin.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids aeroport-lille-lesquin --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 3710 | 7 | 57860 |
| far | 1580 | 5 | 29968 |

**Cityscape: checked in the app on 2026-12-31 from afar, near, at street level and from above, day and night, with and without lane details. Full 3D world: checked from afar, near and at street level.**
