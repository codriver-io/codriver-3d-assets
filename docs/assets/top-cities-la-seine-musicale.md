# La Seine Musicale

> **Viewing only.** Shown for viewing only, not offered for download. Codriver grants no licence to copy or reuse this model. Rights in the building may belong to its architect. The same goes for the scripts that draw it. Map, elevation and other open data keep their own licences and credits, named below.

Original procedural exterior, Boulogne-Billancourt, batch 2026-12-31 (Paris region, Lille, Caen, Bucharest).

## Identity and evidence

The 2017 music centre on the point of the Île Seguin: a white podium shaped like a ship with a garden mound on its roof, the glass and timber egg of the auditorium and the travelling sail of solar cells beside it.

Architect: Shigeru Ban and Jean de Gastines (both living), 2017.

- [La Seine musicale](https://fr.wikipedia.org/wiki/La_Seine_musicale)
- [OSM mapped outline (way 547024399)](https://www.openstreetmap.org/way/547024399)
- [IGN LiDAR HD surface and ground models, BD ORTHO 20 cm (Licence Ouverte / Etalab 2.0): heights and setting-out](https://geoservices.ign.fr/lidarhd)
- [Auditorium de la Seine musicale.jpg — Thomon — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Auditorium_de_la_Seine_musicale.jpg)
- [Gare embarcadère de Sèvres.jpg — FR — CC BY-SA 3.0; comparison only](https://commons.wikimedia.org/wiki/File:Gare_embarcad%C3%A8re_de_S%C3%A8vres.jpg)
- [L'auditorium de la Seine Musicale (Boulogne-Billancourt) (40628039774).jpg — Jean-Pierre Dalbéra — CC BY 2.0; comparison only](https://commons.wikimedia.org/wiki/File:L'auditorium_de_la_Seine_Musicale_(Boulogne-Billancourt)_(40628039774).jpg)
- [La Seine musicale (84847).jpg — JackyM59 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_Seine_musicale_(84847).jpg)
- [La Seine musicale (cropped).jpg — JackyM59 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:La_Seine_musicale_(cropped).jpg)
- [Pont Renault (87117).jpg — JackyM59 — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:Pont_Renault_(87117).jpg)
- [Sèvres. Vue vers l'aval de la passerelle de la Seine musicale.jpg — VVVCFFrance — CC BY-SA 4.0; comparison only](https://commons.wikimedia.org/wiki/File:S%C3%A8vres._Vue_vers_l'aval_de_la_passerelle_de_la_Seine_musicale.jpg)

Photographs are for comparison only and stay in the ignored `tmp/`; none is traced or shipped.

## Frame and dimensions

Origin: [2.2300262, 48.8258271]. Rigid local ground plane y=0 at the footings; metres, +X east, +Y up, +Z south. Mapped rotation baked once. No sea level, DEM or Mercator scaling.

Terrain pad (Full 3D world): on the mapped outline; y=0 is the esplanade in front of the big hall (31.0 m in the app's ground; the survey has the built-up esplanade at 35.9 m, which the open terrain does not carry).

| Element | Dimension | Evidence |
| --- | --- | --- |
| Egg | 66 x 46 m in plan, 34.6 m above the esplanade | IGN LiDAR HD contours every 4 to 6 m |
| Solar sail | tip at 43.4 m, about 36 m wide at its foot | tip IGN LiDAR HD; width from LiDAR and photographs |
| Podium | 1.1, 6.3 and 18.2 m decks, mound at 25.2 m | IGN LiDAR HD |
| Large hall | 47 x 32 m, 21 m high with a sunken terrace at 18.9 m | IGN LiDAR HD, aerial |
| Giant screen | 37 x 11 m | estimated from photographs |
| Windows of the podium | strip pattern | suggested, not counted |

Replaced provider objects: way/547024399. The model owns the mapped outline of the building and the ground of the large hall.

## Modelling choices and limits



The sail moves with the sun; it stands here where the aerial survey caught it, on the south side. The timber lattice of the egg is a diamond grid with level rings, simpler than the real pattern of hexagons and triangles. Quays, footbridges, the pools round the egg and the furniture of the terraces stay with the map or are left out. The programme shown on the giant screen is left out.

## Reproduction and QA

- Build: `pnpm build:top-cities-landmarks la-seine-musicale`
- Focused test: `node --test src/peregrine/landmarks/top-cities/la-seine-musicale/la-seine-musicale.test.js`
- Depth: `node scripts/landmark-depth-layers.mjs --ids la-seine-musicale --check`

| LOD | Triangles | Draws | Bytes |
| --- | ---: | ---: | ---: |
| near | 6724 | 14 | 122200 |
| far | 2174 | 8 | 46496 |

**Cityscape light, dark and with lane details, and Full 3D world: checked in the app on 2026-12-31, the ground, the neighbours and the roads read correctly.**
